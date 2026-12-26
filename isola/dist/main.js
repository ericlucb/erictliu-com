import{a as xs,b as Uf,c as vc,d as ys,e as qf,f as Vf,g as Kf,h as Yf,k as jf}from"./chunk-UWC26VRV.js";import{A as A1,B as f1,D as u1,c as Rf,d as Hf,e as Nf,f as Ct,g as Pf,h as Gf,i as Ti,j as Of,k as Wf,l as Go,n as o1,o as n1,p as r1,q as a1,r as s1,s as i1,t as pr,u as Ln,v as c1,w as Fn,x as yc,y as l1,z as Ia}from"./chunk-5IDEKEF3.js";import{a as _f,b as zf,c as Lf,e as Ff,f as Ba,g as wc,h as d1,i as h1}from"./chunk-VV5C4MBI.js";import{$ as _1,A as x1,B as y1,C as bc,D as w1,E as E1,F as B1,G as Fi,J as I1,N as b1,O as C1,P as S1,R as M1,T as Q1,V as R1,X as Cc,Y as k1,Z as D1,_ as T1,a as he,aa as z1,b as lt,ba as L1,c as vs,ca as F1,d as Qf,ea as ba,f as dr,fa as Sc,ga as Hi,h as hr,ha as Mc,i as co,ia as H1,ja as N1,ka as Ni,l as xa,la as P1,m as mr,ma as Pi,n as wa,o as Ea,p as _i,q as sn,r as Ec,s as m1,t as Bc,u as Ic,v as zi,w as p1,x as g1,y as Li,z as v1}from"./chunk-3EDF73SJ.js";import{a as pc,b as fr,c as Et,d as Mf,e as ur,h as rn,i as Ri}from"./chunk-D4OUWQ7A.js";import{a as ya,b as kf,c as ki,d as Df,e as Tf}from"./chunk-RYY2Z4TM.js";import{a as Di,b as gc,c as Jf,d as xc,e as Xf,f as an,g as zn,h as $f,i as Zf,j as e1,k as t1}from"./chunk-MQHYO4NG.js";import{$a as gf,A as KA,Aa as $e,B as hs,Ba as ct,C as ko,Ca as He,Cb as Bf,D as Tn,Db as Mi,E as da,Ea as ff,Eb as If,F as cr,Fa as Lt,Fb as bf,G as YA,Ga as Bi,H as jA,Ha as Ii,I as JA,Ia as ro,Ib as Cf,J as XA,Ja as Ar,K as $A,Kb as Qi,L as ZA,La as uf,M as ef,Ma as bi,N as tf,Na as gs,Nb as hc,O as Ac,Oa as Co,Ob as Sf,P as of,Pa as df,Pb as mc,Qa as hf,Qb as qe,Ra as ga,Sa as mf,Ta as _n,V as ms,W as fc,X as bo,Xa as va,Y as nf,Z as rf,Za as pf,_ as af,a as _r,aa as ha,ab as vf,b as zr,ba as uc,c as FA,ca as sf,d as HA,da as Do,e as NA,ea as Se,eb as xf,fa as ma,g as nt,gb as dc,hb as yf,i as PA,ia as zt,ib as wf,ja as lr,jb as Ci,k as GA,ka as cf,la as Jt,m as OA,ma as te,mb as Si,na as mt,nb as Ef,o as WA,oa as io,p as UA,pa as Ei,q as qA,qa as Oe,r as VA,sa as pa,t as Lr,ta as rt,va as kt,w as nn,wa as ps,xa as Me,y as wi,ya as lf,z as Io,za as Af}from"./chunk-EZHWHZDA.js";import"./chunk-WOT6VMZA.js";var Ca=[7,17];function G1(e,o,n=!0){let t=e.geometry,a=t.attributes._flower_root,r=t.index;if(!a||!r)return null;let c=[],s=[],h=new Map,d=t.attributes.position,m=new te;for(let I=0;I<r.count;I+=3){let w=r.getX(I),x=Math.floor(a.getX(w)/12)*128+Math.floor(a.getZ(w)/12),E=h.get(x);E||(E={box:new mt,indices:[],ordinal:[],far:[],starts:[]},h.set(x,E));let y=o?.get(w);if(y){for(let v=0;v<y.length;v+=3)s.push(I),E.starts.push(I);E.far.push(...y),c.push(...y)}E.ordinal.push(I);for(let v=I;v<I+3;v++){let i=r.getX(v);E.box.expandByPoint(m.fromBufferAttribute(d,i)),E.indices.push(i)}}if(h.size<2)return null;let f=c.length?Uint32Array.from(s):null;f&&t.setIndex(new Me(new r.array.constructor(c),1));let u=e.matrixWorld.getMaxScaleOnAxis(),A=[];for(let[I,w]of h){let x=new ct;for(let[C,b]of Object.entries(t.attributes))x.setAttribute(C,b);let E=w.indices.length,y=new r.array.constructor(E+w.far.length);y.set(w.indices),y.set(w.far,E),x.setIndex(new Me(y,1)),x.setDrawRange(0,E),x.boundingBox=w.box,x.boundingSphere=w.box.getBoundingSphere(new io);let v=w.box.clone().applyMatrix4(e.matrixWorld).getSize(m);x.boundingSphere.radius=(v.length()*.5+.52)/u;let i=new He(x,e.material);i.name=e.name+"_field_"+I,i.position.copy(e.position),i.quaternion.copy(e.quaternion),i.scale.copy(e.scale),i.updateMatrix(),i.matrixAutoUpdate=!1,i.customDepthMaterial=e.customDepthMaterial,i.castShadow=e.castShadow,i.receiveShadow=e.receiveShadow,i.renderOrder=e.renderOrder,i.userData=e.userData,e.parent.add(i);let B=w.box.clone().applyMatrix4(e.matrixWorld);A.push({mesh:i,ordinal:Uint32Array.from(w.ordinal),offset:E,region:B,far:w.starts.length?Uint32Array.from(w.starts):null,small:!1})}t.boundingSphere||t.computeBoundingSphere();let l=t.boundingSphere.clone().applyMatrix4(e.matrixWorld);function p(I,w){let x=0,E=I.length;for(;x<E;){let y=x+E>>>1;I[y]<w?x=y+1:E=y}return x*3}function g(I){let w=n?t.drawRange.count:1/0,x=I.position.distanceTo(l.center)>l.radius+21;e.visible=x,x&&f&&t.setDrawRange(0,p(f,w));for(let E of A){let{mesh:y,ordinal:v,offset:i,region:B,far:C}=E;if(x){E.small=!!C,y.visible=!1;continue}let b=C?B.distanceToPoint(I.position):0;if(n&&C&&b>Ca[0]&&b<Ca[1]){let k=C[Math.min(C.length-1,Math.floor(C.length*(b-Ca[0])/(Ca[1]-Ca[0])))],T=p(v,k),_=p(C,k);E.small=!1,y.geometry.setDrawRange(T,i-T+_),y.visible=!0;continue}E.small=C&&b>(n?Ca[1]-.01:E.small?15:19);let S=p(E.small?C:v,w);y.geometry.setDrawRange(E.small?i:0,S),y.visible=S!==0}}return{meshes:A.map(I=>I.mesh),update:g}}var ws=2*Math.PI,{sin:cn,cos:Sa}=Math,Fr=e=>e-Math.floor(e),Ma=e=>Math.min(1,Math.max(0,e));function eg(e){let o=atob(e),n=new Uint8Array(o.length);for(let r=0;r<o.length;r++)n[r]=o.charCodeAt(r);let t=new Float32Array(n.buffer),a=[];for(let r=0;r<t.length;r+=8)a.push({x:t[r],y:t[r+1],z:t[r+2],n:t[r+3],dx:t[r+4],h:t[r+5],dz:t[r+6],yellow:t[r+7]<0?void 0:t[r+7]>0});return a}async function O1(e,o){let n=e.geometry;if(!n.userData.plants)return!1;let t=new Map,a=eg(n.userData.plants),r=new te,c=e.matrixWorld.clone().invert(),s=a.length*86,h=new Float32Array(s*3),d=new Float32Array(s*3),m=new Uint16Array(s*2),f=new Uint16Array(s),u=new Uint8Array(s),A=new Uint8Array(s),l=new Uint8Array(s),p=new Uint32Array(a.length*3*80),g=0,I=0,w=0;function x(y,v,i){p[I++]=y,p[I++]=v,p[I++]=i}for(let y of a){let Y=function(Ee,Ke,Je,Ye,X,me,be,Pe){let Te=g++;return r.set(Ee,Ke,Je).applyMatrix4(c),h[Te*3]=r.x,h[Te*3+1]=r.y,h[Te*3+2]=r.z,d[Te*3]=v,d[Te*3+1]=i,d[Te*3+2]=B,m[2*Te]=Math.round(65535*Ma(me)),m[2*Te+1]=Math.round(65535*Ma(be)),f[Te]=Math.round(65535*Ma(Ye)),u[Te]=X,l[Te]=re,A[Te]=Math.round(255*Ma(Pe/1.5)),Te},q=function(Ee,Ke,Je,Ye,X){let me=Y(Ee,Ke,Je,Ye,0,0,X,.74);Y(Ee,Ke,Je,Ye,0,1,X,1.08),N>=0&&(x(N,N+1,me),x(me,N+1,me+1)),(X===0||X===.61||X===.95||X===1)&&P.push(me),N=me},ce=function(Ee,Ke,Je,Ye,X,me,be,Pe){let Te=Sa(Ee),wt=cn(Ee),it=Ke*Te-Je*wt,Ht=Ke*wt+Je*Te,At=it*ie+Ye*oe;return Y(Z+K*(T*At-_*Ht),L+K*(Ye*ie-it*oe),F+K*(_*At+T*Ht),1,X,me,be,Pe)};w&&!(w%32)&&await o(),w++;let{x:v,y:i,z:B}=y,C=Fr(cn(21.92*v+43.17*B)*31415.926),b=Fr(C*23.47),S=Fr(C*137.16),k=Fr(C*317.13)*ws,T=Sa(k),_=cn(k),R=cn(1.13*v+.62*B)*cn(.84*B-.45*v),Q=C<.1+.15*Math.max(0,R)?3:C>.96+.1*Math.min(0,R)?4:y.yellow??b>.5?2:1,D=Q===4,M=Q===2,z=Q===3,H=y.n&&y.h/y.n>.13&&y.h/y.n<.65,$=.62*(H?y.h/y.n:.32+.1*b)*(.96+.28*(S-.42)+.068*R+(D?.19:M?-.04:z?-.08:0)),K=(.046+.018*b)*Ma($*3.8+.14)*(D?.66:z?.77:M?.87:1),re=Math.round(255*Ma($*2.45)),O=H?Math.min(.76,.57*$/Math.max(.001,Math.hypot(y.dx,y.dz)/y.n)):0,J=H?y.dx*O/y.n:.07*T,ee=H?y.dz*O/y.n:.07*_,ae=(D?.07:.022)+.012*b,Z=v+J+T*ae,L=i+$,F=B+ee+_*ae,V=g,U=[],P=[];t.set(V,U);let N=-1;for(let Ee of[0,.32,.61,.82]){let Ke=Ee*Ee,Je=Ee*(1.16-.16*Ee),Ye=D?.028*Ke:ae*Ke,X=v+J*Je+T*Ye,me=i+Ee*$,be=B+ee*Je+_*Ye;if(q(X,me,be,Ke,Ee),Ee===0||Ee>.7)continue;let Pe=k+(Ee<.5?2.56:-.42)+S*.8,Te=Sa(Pe),wt=cn(Pe),it=(Ee<.5?.096:.072)*(.71+.49*b),Ht=(Ae,Ve,G,j)=>Y(X+(Te*Ae-wt*Ve)*it,me+G*it,be+(wt*Ae+Te*Ve)*it,Ke,6,.5+Ve*1.98,Ae,j),At=Ht(0,0,0,.67),tt=Ht(.51,-.24,.37,.87),It=Ht(.52,0,.31,1.18),Nt=Ht(.55,.22,.4,.74),oo=Ht(1,0,.73+S*.19,1.21);U.push(At,tt,oo,At,oo,Nt),x(At,tt,It),x(At,It,Nt),x(tt,oo,It),x(It,oo,Nt)}D&&(q(Z-.073*T,L+.002,F-.073*_,.86,.91),q(Z-.046*T,L+.026,F-.046*_,.96,.95),q(Z-.022*T,L+.014,F-.022*_,.995,.98)),q(Z,L,F,1,1);for(let Ee=1;Ee<P.length;Ee++){let Ke=P[Ee-1],Je=P[Ee];U.push(Ke,Ke+1,Je,Je,Ke+1,Je+1)}let ne=D?1.85+.28*b:.108+.5*Fr(C*52.1),ie=Sa(ne),oe=cn(ne),ue=ce(0,0,0,-.145,7,.5,0,.68),we=g;for(let Ee=0;Ee<5;Ee++)ce(Ee*ws/5,.306,0,.066,7,Ee/4,1,.89+.19*cn(Ee*3+k));for(let Ee=0;Ee<5;Ee++)x(ue,we+Ee,we+(Ee+1)%5);let ve=D||M||z?5:8,pe=D?1.25:M?.71:z?.28:.31+.12*S,ye=ce(0,0,0,0,Q,.5,0,.73),ge=[];for(let Ee=0;Ee<ve;Ee++){let Ke=C*ws+ws*Ee/ve,Je=.91+.167*Fr(C*27+9.13*Ee),Ye=(z?.335:D?.548:M?.5:.271)*Je,X=pe*(.77+.47*Fr(Ee*4.31+17*C)),me=.99+.161*Sa(Ke+k-.45)+.103*cn(Ee*71.3+C),be=(tt,It,Nt,oo)=>ce(Ke,tt*Je,It*Ye,Nt,Q,.5+.5*It,tt,oo*me),Pe=be(.43,-.89,.39*X,.85),Te=be(.45,.91,.42*X,.98),wt=be(.748,-1,.8*X+.09,1.12),it=be(.787,.98,.82*X+.073,.96),Ht=be(.96,-.491,X+.032,1.18),At=be(1,.4,.906*X,1.02);if(ge.push(wt,At),M||D){let tt=be(.591,0,.34*X,.81);x(ye,Pe,tt),x(ye,tt,Te),x(Pe,wt,tt),x(wt,Ht,tt),x(tt,Ht,At),x(tt,At,it),x(tt,it,Te)}else x(ye,Pe,Te),x(Pe,wt,Ht),x(Pe,Ht,Te),x(Te,Ht,At),x(Te,At,it)}for(let Ee=0;Ee<ge.length;Ee++)U.push(ye,ge[Ee],ge[(Ee+1)%ge.length]);let Qe=ce(0,0,0,0,5,.5,.5,.48),ze=ce(0,0,0,D?.53:M?.302:.244,5,.5,.5,1.19),Le=g,ht=D?5:M?6:8,jt=D?.107:M?.163:.193+.022*b,Bt=D?.344:M?.192:.122;for(let Ee=0;Ee<ht;Ee++){let Ke=ws*Ee/ht;ce(Ke,jt,0,Bt+.025*(Ee%2),5,.5+.5*Sa(Ke),.5+.5*cn(Ke),.89+.137*cn(Ke))}for(let Ee=0;Ee<ht;Ee++){let Ke=Le+Ee,Je=Le+(Ee+1)%ht;x(ze,Ke,Je),x(Qe,Je,Ke)}}if(g>s||I>p.length)throw Error("Flower field exceeded its bounds");let E=(y,v,i,B=!1)=>n.setAttribute(y,new Me(v.subarray(0,g*i),i,B));return E("position",h,3),E("_flower_root",d,3),E("uv",m,2,!0),E("_flower_flex",f,1,!0),E("flowerForm",u,1),E("flowerWind",l,1,!0),E("flowerTone",A,1,!0),n.deleteAttribute("normal"),n.setIndex(new Me(g<=65535?Uint16Array.from(p.subarray(0,I)):p.subarray(0,I),1)),n.computeBoundingBox(),n.computeBoundingSphere(),t}var W1=`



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
`;var tg=.35,og=.7,Es={top:7.75,fall:.812,ridge:-3.52};function ng(e=0){let o=tg+e,[n,t]=Et.x,[a,r]=Et.z,c=Math.SQRT1_2,s=Math.hypot(1,Es.fall),h=[[1,0,0,t-o],[-1,0,0,-n-o],[0,0,1,r-o],[0,0,-1,-a-o],[0,-1,0,-.05]];for(let d of[1,-1])for(let m of[1,-1]){let f=d>0?t-o:n+o,u=m>0?r-o:a+o;h.push([d*c,0,m*c,c*(d*f+m*u-og)])}for(let d of[1,-1])h.push([0,1/s,d*Es.fall/s,(Es.top-1.3*e+d*Es.fall*Es.ridge)/s]);return h}var rg=.55;function Bs(e,o=0){let n=o?null:Bs(e,rg),t=new ma().setFromMatrix4(e),a=new te().setFromMatrixPosition(e),r=new te,c=ng(o).map(([w,x,E,y])=>(r.set(w,x,E).applyMatrix3(t),[r.x,r.y,r.z,y+r.dot(a)])),s=c.length,h=new Float64Array(s),d=Float64Array.from(c.flat()),m=e.clone().invert(),f=0,u=0,A=0;function l(w){if(r.copy(w).applyMatrix4(m),r.x>Et.x[0]-.1&&r.x<Et.x[1]+.1&&r.z>Et.z[0]-.1&&r.z<Et.z[1]+.1)return!1;n?.from(w),f=w.x,u=w.y,A=w.z;for(let x=0;x<s;x++)h[x]=c[x][0]*f+c[x][1]*u+c[x][2]*A-c[x][3];return!0}function p(w,x,E){let y=0,v=1;for(let i=0,B=0;i<s;i++,B+=4){let C=h[i],b=d[B]*w+d[B+1]*x+d[B+2]*E-d[B+3];if(C>0){if(b>=0)return!1;let S=C/(C-b);S>y&&(y=S)}else if(b>0){let S=C/(C-b);S<v&&(v=S)}if(y>=v)return!1}return!0}function g({min:w,max:x}){if(!p((w.x+x.x)/2,(w.y+x.y)/2,(w.z+x.z)/2))return!1;for(let E=0;E<8;E++)if(!p(E&1?x.x:w.x,E&2?x.y:w.y,E&4?x.z:w.z))return!1;return!0}function I({min:w,max:x}){for(let E=0,y=0;E<s;E++,y+=4)if(h[E]>0&&d[y]*(d[y]>0?w.x:x.x)+d[y+1]*(d[y+1]>0?w.y:x.y)+d[y+2]*(d[y+2]>0?w.z:x.z)-d[y+3]>=0)return!0;return!1}return{from:l,hides:g,apart:I,through:p,solid:!0,self:n}}var{cos:Gi,sin:Qa,abs:U1,PI:ag}=Math,Hn=-1.921;function q1(e,o,n){function s(m,f,u,A,l,p,g=.004){let I=he(...m),w=he(...f).sub(I),x=w.length();w.normalize();let E=(U1(w.y)>.92?he(0,0,1):he(0,1,0)).cross(w).normalize(),y=w.clone().cross(E),v=u/2,i=A/2,B=g,C=[[-v,-i+B],[-v+B,-i],[v-B,-i],[v,-i+B],[v,i-B],[v-B,i],[-v+B,i],[-v,i-B]],b=Qa(8*p)*.246,S=Gi(7*p)*.726,k=(_,R)=>{let[Q,D]=C[R%8],M=I.clone().addScaledVector(w,x*_).addScaledVector(E,Q).addScaledVector(y,D),z=M.z<.798?.63:1,H=.53+.29*(1+D/i)+.18*U1(Q)/v+.06*Gi(p);return o(M,l,z*H,x*(_-.5)+b,S+.73*D+.64*Q,-42,p)},T=e.mark().vertex;for(let _=0;_<8;_++)k(0,_),k(1,_);for(let _=0;_<8;_++){let R=T+_*2,Q=T+(_+1)%8*2;e.face(R,Q,R+1,Q+1,!1),_>0&&_<7&&(e.face(T,Q,R,void 0,!1),e.face(T+1,R+1,Q+1,void 0,!1))}for(let _=0;_<16;_+=4){let R=T+_,Q=T+(_+4)%16;e.farFace(R,Q,R+1,Q+1)}e.farFace(T,T+12,T+4,T+8),e.farFace(T+1,T+5,T+13,T+9)}function h(m,f,u,A){e.grid(3,8,(l,p)=>{let g=lt*l,I=A*(1-.93*p*p*p),w=he(m+I*Gi(g),f+I*Qa(g),u+A*(1.71*p-1.56*p*p)-.001);o(w,p===1?5650464:p>0?13215074:5390387,.95+.31*Qa(g))},!1)}let d=Hn;for(let m of[-1,1]){let f=d+m*.322;s([f,.239,.746],[f,.436,.746],.049,.093,6571570,2),s([f,.386,.738],[f,.386,1.062],.062,.034,7557691,5),s([f,.267,.77],[f,.379,.997],.041,.036,7557691,6),h(f,.252,.793,.007)}s([d-.482,.413,.888],[d+.482,.413,.888],.328,.028,7557691,4),s([d-.478,.504,.769],[d+.478,.504,.769],.031,.153,6571570,1);for(let m of[-1,1]){let f=d+m*.474;s([f,.497,.747],[f,.497,1.023],.036,.177,8476727,m+4),s([f,.59,.74],[f,.59,1.028],.058,.03,9727815,m+7)}s([d-.492,.459,1.038],[d+.492,.459,1.038],.038,.084,8476727,3),s([d-.492,.544,1.038],[d+.492,.544,1.038],.038,.084,8476727,6),s([d-.5,.421,1.042],[d+.5,.421,1.042],.049,.021,6767919,8),s([d-.512,.59,1.043],[d+.512,.59,1.043],.058,.03,9727815,7);for(let m of[-1,1])for(let f of[.461,.536])h(d+m*.466,f,1.057,.006);e.grid(5,21,(m,f)=>{let u=.562+.008*Qa(ag*f)+.004*Qa(27*m+4*f)+.003*Gi(28*f+m),A=he(d+(m-.5)*.932,u,1.026-.247*f);o(A,n(4732704,6309936,f),.64+.18*Qa(13*m+6*f),2*m-1,f,-85,0)},[3,2])}var{cos:je,sin:De,abs:Oi,PI:ho}=Math,sg=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],Qc=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],ig=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function Ra(e,o,n,t){return a=>{let r=1-a;return e.clone().multiplyScalar(r*r*r).addScaledVector(o,3*r*r*a).addScaledVector(n,3*r*a*a).addScaledVector(t,a*a*a)}}function V1(e,o=[]){let n=[],t=new rt,a=new rt,r=[{vertex:0,near:0,far:0}],c=(x,E,y)=>t.set(x).lerp(a.set(E),y),s=he(0,0,0),h=0,d=0;function m(x,E,y=1,v=0,i=0,B=0,C=0){let b=e.point(s.set(x.x+h,x.y-d,x.z),E,y);return n.push(Math.round(127*v),Math.round(127*i),B,Math.round(125*De(C*19.3))),b}function f(x,E,y,v,i){let B,C,b;e.grid(v,4,(S,k,T)=>{if(!T){B=x(k);let D=x(k+.001).sub(x(k-.001)).normalize();C=D.clone().cross(he(1,0,.47)).normalize(),b=D.cross(C)}let _=lt*S,R=E+(y-E)*k,Q=B.clone().addScaledVector(C,R*je(_)).addScaledVector(b,R*De(_));m(Q,c(4608817,9349972,k),.86+.26*je(_+.5),2*S-1,k,0,i)},[1,v>7?4:3])}function u(x,E,y,v,i,B,C=!1){let b=je(E),S=De(E),k=.59*De(B*7),T=De(B*3.4)>.26,_=C?T?5276754:9675598:T?7379288:10990417,R=C?4:y>.105?7:5,Q=C?2:4;e.grid(R,Q,(D,M)=>{let z=2*D-1,H=Oi(z),W=De(ho*(.005+.99*M)),$=.96+.046*De(M*27+B)+.043*De(M*35+z),K=C?1+.13*De(11*M+B)+.086*je(7*M):1,re=v*K*W**(C?.62:.86)*(.54+.97*M)*z*$,O=M*y,J=.218*y*De(B*4)*M*M,ee=k+.53*De(B*6+.7)*M+.128*De(7*M+B),ae=re*je(ee)+J,Z=i*M+y*(.26*De(M*ho*.97)-.095*M*M)+re*De(ee)+v*W*(.163*H+.132*De(M*8+B)*z),L=x.clone().add(he(b*O-S*ae,Z,S*O+b*ae));L.z=Math.max(.818,L.z);let F=T?1129520:1327920,Y=(.192+.73*M)*(.93+.15*De(B)),V=.61+.28*M+.23*je(E),U=(C?.98:1.06)*V*(1-.22*z+.14*H+.09*De(M*7+B))*(.58+.51*Math.min(1,Math.max(0,(L.y-.54)*6.9)));m(L,c(F,_,Y),U,z,M,42,B)},[Q,Math.ceil(R/2)])}function A(x,E,y){let[v,i,B,C,b,S,k,T,_,R]=x,Q=R>1,D=he(Hn+v,i,B),M=he(C,b,S).normalize(),z=he(0,1,0).cross(M).normalize(),H=M.clone().cross(z),W=L=>z.clone().multiplyScalar(je(L)).addScaledVector(H,De(L)),$=(L,F,Y)=>D.clone().addScaledVector(M,k*F).addScaledVector(W(L),k*Y),K=y*3.81,re=E.clone().lerp(D,.43).add(he(.03*De(y),.024,-.019*je(y*4))),O=Ra(E,re,$(0,-1.06,0),D);f(O,.0039,.0027,8,y);let J=Math.atan2(B-E.z,Hn+v-E.x);for(let L=0;L<(Q?1:3);L++){let F=.229+L*.176+.026*De(y),Y=.096+.021*je(y*7+L)-.017*L,V=J+(L%2?1:-1)*(1.14+.45*je(y+L));u(O(F),V,Y,Y*(.298-.022*L),.034-.005*L+.022*je(y*6+L),y+2.16*L)}for(let L=0;L<5;L++){let F=K+L*lt/5,Y=W(F-ho/2);e.grid(4,2,(V,U)=>{let P=2*V-1,N=-.195+.255*U+(Q?.56*U*U:-.082*U*U),q=.036+(Q?.388:.516)*De(U*1.78),ne=$(F,N,q).addScaledVector(Y,k*.15*P*(.04+De(U*ho)));m(ne,c(3167288,9083457,U),V===.5?1.14:.81,P,U,0,F)},!1)}let[ee,ae,Z]=sg[T];for(let L=0;L<_;L++){let F=K+2.49*L,Y=K+L*lt/_+.078*je(F*6),V=W(Y-ho/2),U=W(Y),P=.973+.064*je(F*3),N=(Q?.317:De(ho/_)*.99)*(.94+.14*De(F*7)),q=R+.11*De(F*4)+.103*(L%2),ne=.129*je(F*5);e.grid(Q?4:8,Q?4:8,(ie,oe)=>{let ce=2*ie-1,ue=Oi(ce),we=ce*ce,ve=N*(.049+De(ho*(.009+.958*oe))**.59)*(.61+.798*oe),pe=oe*oe*oe,ye=.045*(1-ue)**3,ge=.021*je(ce*6+F)+.011*De(ce*14+F*4)-ye,Qe=.038+P*oe+pe*(ge-.044*we),ze=.012+oe*(.14+q*oe)+pe*(ne+.063*De(ce*6+F)-.19)+we*ve*(.33+.14*je(F))+.119*ve*ce*(De(F*8)+.61)+.011*oe*De(9*ce+F*3);Q&&(Qe=.032+.38*De(2.55*oe),ze=.012+oe*1.04-.079*pe*we);let Le=D.clone().addScaledVector(U,k*Qe).addScaledVector(V,k*ve*ce).addScaledVector(M,k*ze),ht=oe<.5?c(ee,ae,Math.min(1,2.3*oe)):c(ae,Z,2*oe-1),jt=(.86+.052*oe+.081*je(Y))*(.96+.129*ce+.087*je(2*ho*ce+F)*oe-.172*ue**4);m(Le,ht,jt,ce,oe,85,F)},Q?[2,2]:[4,3])}if(Q){e.grid(3,8,(L,F)=>{let Y=$(L*lt,.788+.279*F,.245*je(ho*.5*F));m(Y,c(ee,ae,F),.69+.26*F)},[2,3]);return}e.grid(4,12,(L,F)=>{let Y=L*lt,V=$(Y,.026+.172*De(ho*.5*F),.186*je(ho*.5*F));m(V,c(9782044,T===0?16761134:16230950,F),.76+.42*F+.12*De(Y),2*L-1,F,127,K)},[3,2]);for(let L=0;L<15;L++){let F=K+L*lt/15+.066*De(L*7),Y=.029+.008*je(F*8),V=$(F,.145+.044*De(F*7),.234+.035*je(F*7+K)),U=$(F,.032,.14),P=W(F-ho/2),N=V.clone().addScaledVector(M,k*.034),q=V.clone().addScaledVector(M,-k*.034),ne=m(U.clone().addScaledVector(P,-k*.013),11883814),ie=m(U.clone().addScaledVector(P,k*.013),11883814),oe=m(V.clone().addScaledVector(P,-k*.013),16766055),ce=m(V.clone().addScaledVector(P,k*.013),16766055);e.face(ne,ie,oe,ce,!1);let ue=m(N,16772225,1.34),we=m(q,12938258),ve=L%3===1?16759848:16765510;for(let pe=0;pe<4;pe++)m(V.clone().addScaledVector(W(F+pe*ho/2),Y*k),ve,.98+.14*De(F+pe));for(let pe=0;pe<4;pe++){let ye=we+1+pe,ge=we+1+(pe+1)%4;e.face(ye,ge,ue,void 0,!1),e.face(ge,ye,we,void 0,!1)}}}function l(x,E,y){let[v,i,B]=E,C=Math.atan2(B,v),b=he(x.x+v,i,x.z+B),S=Ra(x,x.clone().add(he(.065*v,.104,.017)),b.clone().add(he(-.36*v,.027,-.26*B)),b);f(S,.004,.0021,5,y);for(let k=0;k<6;k++){let T=k*2.4+y,_=k>>1,R=.387+.227*_+.037*(k%2),Q=.113+.023*je(T)-.009*_,D=.052-.011*_+.038*De(4*T),M=C+(k%2?1:-1)*(.765+.481*je(T)+.26*_)+.298*De(y);u(S(R),M,Q,Q*(.287+.059*je(3*T)),D,T)}u(b,C+.132*De(y),.097+.028*De(y*8),.03,.016+.027*je(y),y)}function p(x){for(let{x:y,z:v,seed:i,shoots:B,heads:C,buds:b}of x){r.push(e.mark());let S=he(Hn+y,.541,v),k=Ra(S,he(S.x,.584,v+.011),he(S.x-.025*De(i),.617,v),he(S.x+.025*je(i),.655,v+.026));f(k,.0061,.0042,5,i);for(let T=0;T<B.length;T++){let _=i+T*.896,R=S.clone().add(he(.043*je(_*3),0,.048*De(_)));l(R,B[T],_)}for(let T=0;T<b.length;T++)A([...b[T],5,1.18],k(.46+T*.16),i+2.35+T);for(let T=0;T<C.length;T++)A(C[T],k(.52+.148*T),i+.91*T)}for(let y=0;y<8;y++){let v=y*2.48+(x===Qc?.9:1.8),i=he(Hn-.397+.112*y,.548,.969+.019*De(v)),B=i.clone().add(he(.026*je(v),.097+.025*De(v*23),.051)),C=Ra(i,i.clone().add(he(0,.059,.01)),B.clone().add(he(.021,0,-.03)),B);f(C,.0029,.0023,4,v);for(let b=0;b<5;b++){let S=v+b*2.379;u(C(.641+.089*b),1.57+2.49*je(S),.096+.022*De(S),.032,.017+.013*je(S*3),S,!0)}}r.push(e.mark());let E=x===Qc?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[y,v,i,B]of E){let C=he(Hn+y,.548,.951),b=he(C.x+.332*i,.623,1.094),S=Ra(C,C.clone().add(he(.014,.151,.061)),b.clone().add(he(-.005,.046,0)),b),k=he(C.x+i,v,1.104+.021*je(B)),T=Ra(b,b.clone().add(he(.017,.48*(v-.623),.021)),k.clone().add(he(.035*De(B),.031,.013)),k);f(S,.003,.0026,6,B),f(T,.0026,.0013,6,B);for(let R=0;R<3;R++){let Q=B+2.4*R;u(S(.31+.189*R),1.57+De(Q),.094+.019*De(Q),.033,.006+.026*je(Q),Q)}let _=Math.ceil((.66-v)*29);for(let R=0;R<=_;R++){let Q=R/_,D=T(Q),M=B+3.71*R,z=(.054+.014*je(M))*(1-.32*Q),H=R===_?.21*De(M):(R%2?1:-1)*(.794+.35*De(M)),W=-.143+.63*je(M*3);e.grid(5,4,($,K)=>{let re=2*$-1,O=re*.413*z*De(ho*(.005+.99*K))**.66*(1.36-.767*K),J=z*K-.29*Oi(O),ee=he(D.x+De(H)*J+je(H)*O,D.y-je(H)*J+De(H)*O,D.z+.28*z*De(ho*K)+.24*Oi(O)+W*O+.25*J),Z=R>=_-2?10795347:je(M)>.49?7442767:6133577;m(ee,c(1654311,Z,.36+.63*K),.834-.197*re+.127*De(M*7),re,K,42,M)},[4,3])}}q1(e,m,c)}p(Qc),h=5.838-Hn,d=.043,p(ig);let g=e.finish("Kitchen wildflowers"),I=g.geometry,w=new Int8Array(4*I.attributes.position.count);w.set(n,r[1].vertex*4);for(let x=0;x<o.length;x+=5)w.set([Math.round(127*o[x+1]),Math.round(127*Math.min(1,o[x+2])),o[x+3],Math.round(125*De(o[x+4]*19.3))],o[x]*4);return I.setAttribute("floret",new lf(w,4,!0)),cg(g,r,e.mark()),g}function cg(e,o,n){let t=e.geometry,a=t.attributes.position,r=he(0,0,0),c=new Oe,s=new ro;for(let y=0;y<o.length;y++){let v=o[y],i=(o[y+1]??n).vertex;v.box=new mt;for(let B=v.vertex;B<i;B++)v.box.expandByPoint(r.fromBufferAttribute(a,B));v.box.expandByScalar(.195),v.wide=v.box.clone().expandByScalar(.15)}let h=null;e.onBeforeShadow=()=>{let y=e.userData.lod;y.near===t.index&&!t.drawRange.start&&t.drawRange.count===1/0&&(h=t.index,t.setIndex(y.far))},e.onAfterShadow=()=>{h&&t.setIndex(h),h=null};let{near:d,far:m}=e.userData.lod,f=o[1].near-o[1].far,u=new Me(new d.array.constructor(m.count+f),1);u.array.set(d.array.subarray(0,o[1].near)),u.array.set(m.array.subarray(o[1].far),o[1].near);for(let y of[...o,n])y.mixed=y.far?y.far+f:0;let A=he(Hn,.705,.924),l=he(5.838,.662,.924),p=he(0,0,0),g=!1,I=!1,w=null,x=he(4.666,1.216,-8.097),E=(y,v)=>r.copy(y).applyMatrix4(e.matrixWorld).distanceToSquared(p)>v*v;e.onBeforeRender=(y,v,i)=>{if(t.drawRange.start||t.drawRange.count!==1/0||i.isArrayCamera||t.index!==d&&t.index!==m)return;let B=t.index===d?"near":"far";p.setFromMatrixPosition(i.matrixWorld),B==="near"&&E(A,6)&&E(l,6)&&(B=E(x,6)?"far":"mixed",t.setIndex(B==="far"?m:u),I=!0),c.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(e.matrixWorld),s.setFromProjectionMatrix(c);let C=0,b=o.length;w||=Bs(new Oe);let S=!e.userData.seenThrough?.()&&w.from(r.copy(p).applyMatrix4(c.copy(e.matrixWorld).invert())),k=_=>!s.intersectsBox(_.box)||S&&w.self.hides(_.wide);for(;C<b&&k(o[C]);)C++;for(;b>C+1&&k(o[b-1]);)b--;if(!C&&b===o.length)return;let T=(o[C]??n)[B];t.setDrawRange(T,(o[b]??n)[B]-T),g=!0},e.onAfterRender=()=>{I&&t.setIndex(d),I=!1,g&&t.setDrawRange(0,1/0),g=!1}}function K1(e){e.uniforms.uGardenBrush=rn(),e.uniforms.uTimber=dr(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=Ri+hr+`varying vec4 vFloret;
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
    }`)}var{sin:Ge,cos:Dt,abs:lg,PI:Hr}=Math,Is={x:1.466,y:2.511,z:-8.026,pitch:.36},Ag=[.12,.42,.68,.88,.99,1,.86,.4],fg=[.1,.42,.74,.93,.97,.78,.46,.02];function j1(e,o,n,t,a,r,c,s,h,d=!1){let m=d?Ag:fg,f=m.length-1;e.grid(f,4,(u,A,l,p)=>{let g=2*u-1,I=Math.abs(g),w=d?0:.05*Ge(A*23+h)+.04*Ge(A*37+g*2),x=m[p]*(1+w*I),E=A*A*A,y=d?A+E*(.05*I-.075*(1-I)**2+.02*Ge(g*7+h)):A-.03*I*A,v=d?(.52*g*g*x+A*A)*.64+E*(.1*Ge(g*4+h)-.16*I*I)+.06*Ge(h*3)*g:(.3*I*x+A*A)*.64+.1*I*Ge(A*15+h+g*2)*x,i=n.clone().addScaledVector(t,y).addScaledVector(a,g*x).addScaledVector(r,v);o(e.point(i,Wi(c,s,A),(d?.98+.05*g:1.04-.09*g-.05*I)*(.78+.3*A)),g,A,d?85:42,h)},[4,d?5:4])}var ug=new rt,dg=new rt,Wi=(e,o,n)=>ug.set(e).lerp(dg.set(o),Math.min(1,n*1.55)),Y1=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function hg(e,o,n,t,a,r,c,s,h,d){e.grid(Y1.length-1,2,(m,f,u,A)=>{let[l,p]=Y1[A],g=2*m-1,I=u===1?Math.max(0,l):l,w=.2*Ge(Hr*Math.max(0,l))-.17*l*l,x=n.clone().addScaledVector(a,c*I).addScaledVector(t,c*p*g).addScaledVector(r,c*(w-.24*p*Math.abs(g)));o(e.point(x,Wi(s,h,.18+.62*p*Math.abs(g)+.3*Math.max(0,l)),(u===1?1.26:.88+.14*g)*(.86+.12*Dt(d*5))),g,Math.max(0,l),42,d)},[2,3])}function mg(e,o,n,t,a,r,c,s=5){let h=t.clone().normalize(),d=he(0,1,0).cross(h).normalize(),m=h.clone().cross(d);for(let u=0;u<s;u++){let A=lt*u/s+c,l=a*(s===5?.54:.31),p=d.clone().multiplyScalar(Dt(A)).addScaledVector(m,Ge(A)).multiplyScalar(a*(1+.13*Ge(u*13+c))),g=m.clone().multiplyScalar(Dt(A)*l).addScaledVector(d,-Ge(A)*l);j1(e,o,n,p,g,h.clone().multiplyScalar(a*(.39+.26*Dt(5*u+c))),...r,c+u*2.4,!0)}let f=(u,A,l)=>n.clone().addScaledVector(h,a*A).addScaledVector(d,a*l*Dt(u)).addScaledVector(m,a*l*Ge(u));e.grid(3,8,(u,A)=>{let l=u*lt;o(e.point(f(l,.02+.17*Ge(Hr*.5*A),.19*Dt(Hr*.5*A)),Wi(10115614,15905340,A),.78+.36*A+.1*Ge(l)),2*u-1,A,127,c)},[2,3]);for(let u=0;u<11;u++){let A=u*lt/11+c,l=.17+.05*Ge(u*7),p=.27+.04*Dt(u*5+c),g=e.point(f(A,l-.03,p-.045),14257954,.9),I=e.point(f(A-.13,l+.02,p),16764764,1),w=e.point(f(A+.13,l+.02,p),15773754,1),x=e.point(f(A,l+.05,p+.045),16770442,1.1);e.face(g,I,w,x,!1)}}function J1(){let e=vs({lod:!0}),o=[],n=(c,s,h,d,m)=>o.push(c,s,h,d,m),t=[14268539,16773589],a=[12546915,15314325],r=1.09;e.grid(3,24,(c,s)=>{n(e.point(he(3.71+1.91*c,r+.007*Ge(Hr*s)+.0035*Ge(41*c+4*s)+.003*Dt(29*s+23*c),-8.178+.332*s),Wi(4140828,5915949,s),.62+.17*Ge(31*c+6*s)),2*c-1,s,-85,0)},[3,3]);for(let[c,s,h,d,m]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let f=he(c,1.137,-8.051+.034*Ge(d)),u=he(c,r-.004,f.z);for(let A=0;A<18;A++){let l=d+A*2.4,p=.095+.07*(.5+.5*Ge(A*4+d)),g=he(p*Ge(l)+h*.5,s*(.48+.48*Dt(A*3.7))+.055,p*Dt(l)-.042),I=f.clone().addScaledVector(g,.31);e.tube(u,I,.0038,.0024,6844732,4,!1);let w=.029+.012*(.5+.5*Ge(A*2.3+d));j1(e,n,I,g,he(w*Dt(l),.012*Ge(A),-w*Ge(l)),he(.002,-.105,-.029),A%3?4807993:4875079,A%3?9281112:9218677,l)}for(let A of m){let l=f.clone().add(he(h*.36+.055*Dt(A),.141,-.06+.033*Ge(A))),p=l.clone().add(he(.073*Ge(A)+h,s+.053*Dt(4*A),-.084+.063*Dt(A)));e.tube(u,l,.004,.003,7963731,5,!1),e.tube(l,p,.003,.002,9543773,5,!1),Qf(e,l,A,.017,.054,.083,5598023,10200425,.019);let g=d===3||d===5||d===7||d===15;mg(e,n,p,he(.72*Ge(A),.61+.44*Ge(3*A),-.87),.037+.011*Dt(7*A),g?a:t,A,g?5:8)}}for(let[c,s,h,d]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let m=u=>he(c+h*u+.024*Ge(u*6+c*4),1.205+.035*Ge(Hr*Math.min(1,u*5))-s*u,-8.185-.095*Math.min(1,u*5)-.012*Ge(u*7+c*9)),f=m(0);e.tube(he(c-.01,r-.004,-8.115),f,.0036,.0034,7039551,4,!1);for(let u=1;u<=d;u++){let A=u/d,l=m(A),p=u*2.4+c*31,g=u%2?1:-1;e.tube(f,l,.0034-.0016*A,.0032-.0018*A,7039551,4,!1);let I=(.066-.026*A)*(1+.16*Ge(p)),w=g*(.62+.34*Ge(p*1.7))*(1-.45*(u===d)),x=he(Dt(w),-Ge(w),.16*Ge(p*2.3)).normalize(),E=he(.25*g*Dt(p),.34+.16*Ge(p*3),-1).normalize(),y=E.clone().cross(x).normalize();y.y>0&&y.negate();let v=l.clone().addScaledVector(x,g*(.026-.012*A)).add(he(0,.006,-.012-.006*Ge(p)));hg(e,n,v,x,y,E,I,A>.8?6586943:u%2?2902581:4088640,A>.8?11846760:u%2?6061385:9415004,p),f=l}}return V1(e,o)}var Rc={x:[3.966,5.366],old:(e,o,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&o>.64&&o<.87&&n>-8.09&&n<-7.8};function X1(){let e=vs({lod:!0}),o=5260085,n=8743241;function t(c,s,h,d,m,f,u,A=0){let l=[];for(let g of[-1,1])for(let I of[-1,1])for(let w of[-1,1]){let x=I*m*.5,E=w*f*.5;l.push(he(c+g*d*.5,s+x*Dt(A)-E*Ge(A),h+E*Dt(A)+x*Ge(A)))}function p(g,I,w,x,E){let y=e.point(l[g],u,E),v=e.point(l[I],u,E);e.face(y,v,e.point(l[w],u,E),e.point(l[x],u,E))}p(0,2,4,6,1),p(1,5,3,7,.68),p(0,1,2,3,.61),p(4,6,5,7,.84),p(2,3,6,7,1.23),p(0,4,1,5,.45)}let a=[8685940,8292471,8555900,7898229,8884603];for(let c of[4.6655,-1.6345])for(let s of[-1,1]){let h=c+s*.857,d=2.815+.011*Ge(6*h);for(let m=0;m<5;m++){let f=m*13+h,u=h+(m-2)*.099,A=d+.009*Dt(f*4),l=1.277+.012*Ge(f*7);t(u,A+l*.5,-7.854,.097,l,.061,a[(m+(s===1?2:0))%5]);for(let p=0;p<7;p++){let g=u+.043*Ge(7*p+f),I=A+(p%2?1.276:0),w=(p%2?-1:1)*(.062+.057*Ge(3*p+f)),x=-7.8856,E=e.point(he(g-.008,I,x),11442037),y=e.point(he(g+.006,I,x),11836280);e.face(E,y,e.point(he(g+.003,I+w,x),9011560))}}for(let m of[.19,1.071]){let f=d+m;t(h,f,-7.901,.5,.079,.039,7633766),t(h,f+.038,-7.926,.5,.009,.009,10921346),t(h-s*.117,f,-7.926,.31,.028,.011,o),e.tube(he(h-s*.267,f-.038,-7.92),he(h-s*.267,f+.038,-7.92),.014,.014,o,7);for(let u of[0,.19])e.blob(h-s*u,f,-7.935,.01,.01,.005,10059869,0,4)}}let r=Is.x;for(let c of[-1,1]){let s=r+.643*c;t(s,2.33,-7.837,.063,.394,.081,6902584),t(s,2.449,-8.046,.058,.062,.47,8020550,-Is.pitch),t(s,2.321,-8.036,.064,.063,.428,n,.56)}for(let c=0;c<10;c++){let s=r+(c-4.5)*.165,h=.011*Dt(c*1.35)-.016*Ge(c*Hr/9);t(s,Is.y+h*.4,Is.z,.163,.044,.598+.016*Ge(c*3),[8744275,9599835,9008734][c%3],-Is.pitch)}t(r,2.373,-8.289,1.683,.079,.054,7757896),t(r,2.417,-8.302,1.695,.019,.058,10127725);for(let c of Rc.x){t(c,.706,-7.806,.062,.3,.052,6046258),t(c,.836,-7.964,.056,.04,.3,6703670);let s=7,h=.021,d=[];for(let m=0;m<=s;m++){let f=m/s*Hr/2,u=.232,A=.594+u*Ge(f),l=-7.826-.25*(1-Dt(f)),p=he(0,.25*Ge(f),u*Dt(f)).normalize(),g=.019+.007*lg(2*m/s-1);d.push([-1,1].map(I=>[-1,1].map(w=>he(c+w*h,A+I*g*p.y,l+I*g*p.z))))}for(let m=0;m<s;m++){let[f,u]=[d[m],d[m+1]],A=6440757,l=.62+.4*m/s,p=(g,I,w,x,E)=>e.face(e.point(g,A,E),e.point(I,A,E),e.point(w,A,E),e.point(x,A,E));p(f[0][0],f[0][1],u[0][0],u[0][1],1.25-l*.5),p(f[1][1],f[1][0],u[1][1],u[1][0],l),p(f[0][1],f[1][1],u[0][1],u[1][1],.88),p(f[1][0],f[0][0],u[1][0],u[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var Ui=1e-4,Nn=48;function $1(e,o,n=[]){let t=new Int16Array(e*4);for(let c=0;c<e;c++)t[c*4+3]=1;let a=new Int8Array(e).fill(-1),r=new Uint32Array(e);return o.forEach(({ids:c},s)=>c.forEach((h,d)=>{a[h]=s,r[h]=d})),o.forEach(({ids:c,at:s},h)=>{let d=c.map(s),m=0,f=0;for(let[v,i]of d)m=Math.max(m,v),f=Math.max(f,i);let u=new Float32Array(Nn).fill(-1),A=new Float32Array(Nn).fill(9),l=new Float32Array(Nn).fill(-9),p=(v,i)=>Math.min(Nn-1,Math.max(0,Math.floor(v/i*Nn))),g=(v,i)=>{let B=p(v,m),C=p(i,f);u[B]=Math.max(u[B],i),A[C]=Math.min(A[C],v),l[C]=Math.max(l[C],v)};for(let[v,i]of d)g(v,i);for(let v=0;v<n.length;v++){let i=n[v],B=n[v%3===2?v-2:v+1];if(i>B||a[i]!==h||a[B]!==h)continue;let[C,b]=d[r[i]],[S,k]=d[r[B]],T=Math.ceil(2*Nn*Math.max(Math.abs(S-C)/m,Math.abs(k-b)/f));for(let _=1;_<T;_++)g(C+(S-C)*_/T,b+(k-b)*_/T)}let I=v=>v.map((i,B)=>{let C=[v[B-1],i,v[B+1]].filter(b=>b!==void 0&&Math.abs(b-i)<.03);return C.reduce((b,S)=>b+S,0)/C.length}),w=I(u),x=I(A),E=I(l),y=(v,i,B)=>{let C=Math.min(Nn-1,Math.max(0,i/B*Nn-.5)),b=Math.floor(C),S=Math.min(Nn-1,b+1);return Math.abs(v[b]-v[S])>.05?v[p(i,B)]:v[b]+(v[S]-v[b])*(C-b)};d.forEach(([v,i],B)=>{let C=Math.max(0,Math.min(y(w,v,m)-i,v-y(x,i,f),y(E,i,f)-v)),b=c[B]*4;t[b]=v/Ui,t[b+1]=i/Ui,t[b+2]=C/Ui,t[b+3]=h+2})}),t}var pg=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${Rf}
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
`;function Z1(e){let o=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(t,a)=>{o?.call(e,t,a),t.vertexShader=`attribute vec4 aCloth; varying highp vec4 vCloth;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${Ui}, aCloth.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);`),t.fragmentShader=`varying highp vec4 vCloth;
`+pg+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-bare",e}var{sin:Nr,cos:ka,PI:nu,min:Pr,max:Ta,abs:Da,hypot:eu,asin:gg,floor:vg}=Math,kc=nu*2,Dc=(e,o,n)=>{let t=Pr(1,Ta(0,(n-e)/(o-e)));return t*t*(3-2*t)},Xt={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},xg=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],qi=e=>{let o=Pr(21.9999,Ta(0,(e+2.75)/.25)),n=vg(o),t=o-n,a=d=>xg[Pr(22,Ta(0,d))],[r,c,s,h]=[a(n-1),a(n),a(n+1),a(n+2)];return c+.5*t*(s-r+t*(2*r-5*c+4*s-h+t*(3*(c-s)+h-r)))},Tc=[[-2.43,.05,.03],[-2.076,-.07,-.02],[-1.765,.04,.05],[-1.256,-.09,.02],[-.844,.06,-.04],[-.378,-.03,.03],[-.187,.08,.02],[.529,-.05,-.04],[.859,.03,.04],[1.162,-.08,-.02],[1.467,.07,.03],[2.023,.02,-.05],[2.212,-.06,.03]],Pn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},yg=(e,o,n)=>{let t=e-Xt.mid[0],a=n-Xt.mid[1],r=t*Xt.along[0]+a*Xt.along[1];return[r,t*Xt.across[0]+a*Xt.across[1]-Xt.off,o-qi(r)]},Vi=(e,o,n)=>[Xt.mid[0]+e*Xt.along[0]+(o+Xt.off)*Xt.across[0],n+qi(e),Xt.mid[1]+e*Xt.along[1]+(o+Xt.off)*Xt.across[1]];function ru(e,o){let n=e.attributes.position,t=n.count,a=new Uint8Array(t),r=[];for(let c=0;c<t;c++){let[s,h,d]=yg(n.getX(c),n.getY(c),n.getZ(c));if(Da(s)>2.6||d<-.2||d>.075||Da(h)>.11)continue;let m=Tc[0];for(let g of Tc)Da(g[0]-s)<Da(m[0]-s)&&(m=g);let f=Da(s-m[0]),u=o(c),A=s>2.262||s<-2.475,l=(!u||A)&&eu(h,d)<(A?.024:.0175),p=!u&&f<.034&&d>.004;if(l||p){a[c]=1;let g=Pr(1,.0028/Ta(1e-4,eu(h,d))),I=f<(A?.3:.17)?m[0]+Math.sign(s-m[0])*Pr(f,.016):s;n.setXYZ(c,...Vi(I,h*g,d*g))}else{let g=(1-Dc(.013,.062,f))*(1-Dc(-.08,-.165,d));if(g>0){let I=Ta(-Pn.nip,Pr(Pn.nip,h*.16));n.setXYZ(c,...Vi(s,h+(I-h)*g,d))}}!u&&f<(Da(s)>2.45?.07:.3)&&r.push(c)}return n.needsUpdate=!0,{strays:r,gone:a,thin:c=>{let s=c.array,h=[];for(let d=0;d<s.length;d+=3)a[s[d]]&&a[s[d+1]]&&a[s[d+2]]||h.push(s[d],s[d+1],s[d+2]);return new Me(new s.constructor(h),1)}}}var tu=0,ou=1,wg=2,Eg=3;function Bg(){let e=xa(),o=Pn.r,n=c=>{let s=c?14:6;Tc.forEach(([m,f,u],A)=>{e.id=A;let l=1+.05*Nr(A*5.1),p=ka(f),g=Nr(f),I=ka(u),w=Nr(u);e.shift=([y,v,i])=>{let B=y*p-i*g,C=y*g+i*p;return Vi(m+B,v*I-C*w,v*w+C*I+qi(m)-qi(m+B))};let x=Pn.head*l,E=c?[[x,1e-4],[x-6e-4,.004],[x-.0024,.0073],[x-.0054,.0094],[x-.0086,.0098],[x-.0118,.0088],[x-.0142,.007],[x-.0162,.0064],[x-.0184,.0067],[x-.022,.008],[.019,o],[.015,o],[Pn.crotch,o]]:[[x,1e-4],[x-.004,.0088],[x-.01,.0096],[x-.016,.0064],[Pn.crotch,o]];e.net(E.length-1,s,(y,v,i,B)=>{let[C,b]=E[B],S=y*kc;e.put([b*ka(S),b*Nr(S),C],y,C,tu)}),c&&e.net(3,s,(y,v,i,B)=>{let C=y*kc,b=o+[2e-4,.001,.001,2e-4][B];e.put([b*ka(C),b*Nr(C),[.0108,.011,.0182,.0184][B]],y,B/3,wg)});for(let y of[-1,1]){let v=c?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],i=(B,C)=>{let b=Pn.crotch+(Pn.foot*l-Pn.crotch)*B,S=o*(1-.1*B)*(B>.9?Math.sqrt(Ta(.1,1-((B-.9)/.108)**2)):1),k=.004+.003*Dc(.55,1,B),T=gg(Pr(.94,.003/S)),_=T+(nu-2*T)*C;return[S*ka(_),y*(k+S*Nr(_)-.003),b]};e.net(v.length-1,c?10:4,(B,C,b,S)=>e.put(i(v[S],B),.5+y*(.05+.4*B),i(v[S],B)[2],tu)),e.net(v.length-1,1,(B,C,b,S)=>e.put(i(v[S],B),B,i(v[S],B)[2],ou)),c&&e.net(1,10,(B,C)=>{let b=i(1,B),S=i(1,.5);e.put(C?[0,(b[1]+S[1])/2,b[2]-8e-4]:b,B,C,ou)})}}),e.shift=m=>m,e.id=20;let h=c?150:40,d=c?9:4;e.net(h,d,(m,f)=>{let u=Xt.end*(2*f-1),A=m*kc;e.put(Vi(u,Xt.r*ka(A),Xt.r*Nr(A)),m,u,Eg)})};n(!0);let t=e.index.length;n(!1);let a=e.mesh("","",null,"","").geometry,r=a.index.array;return{geometry:a,near:new Me(r.slice(0,t),1),far:new Me(r.slice(t),1)}}var Ig=`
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
`;function au(e){let{geometry:o,near:n,far:t}=Bg(),a=new kt({side:nt,fog:!0});o.setIndex(n),o.computeBoundingSphere(),a.name="line-pegs",e(a);let r=a.onBeforeCompile,c=a.customProgramCacheKey.bind(a);a.onBeforeCompile=(h,d)=>{r.call(a,h,d),h.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),h.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+Ig+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},a.customProgramCacheKey=()=>c()+"|line-pegs";let s=new He(o,a);return s.name="The line and its pegs",s.castShadow=!0,s.receiveShadow=!1,s.userData.keepPainted=!0,s.userData.lod={near:n,far:t,on:"near"},s}var Ki=.5,gr=8;function bg(e,o,n){let[t,a,r]=o,c=Array.from({length:Math.ceil((n-a)/Ki)},()=>[]);for(let f=0;f<e.count;f++){let u=e.getY(f);if(u<=a||u>=n)continue;let A=e.getX(f),l=e.getZ(f);Math.hypot(A-t,l-r)<4&&c[Math.floor((u-a)/Ki)]?.push(A,l)}let s=[],h=t,d=r,m=1;return c.forEach((f,u)=>{for(let A=0;A<4;A++){let l=[];for(let I=0;I<f.length;I+=2)Math.hypot(f[I]-h,f[I+1]-d)<m*1.45+.08&&l.push(f[I],f[I+1]);if(l.length<16)return;let p=I=>{let w=l.filter((x,E)=>E%2===I).sort((x,E)=>x-E);return(w[Math.floor(w.length*.03)]+w[Math.floor(w.length*.97)])/2};h=p(0),d=p(1);let g=[];for(let I=0;I<l.length;I+=2)g.push(Math.hypot(l[I]-h,l[I+1]-d));m=g.sort((I,w)=>I-w)[g.length>>1]}s.push([h,a+(u+.5)*Ki,d,m])}),s}function su(e,o,n){let t=bg(e,o,n);if(t.length<4)return null;let[a,r]=[t[0],t[t.length-1]];t.unshift([a[0],a[1]-1,a[2],a[3]*1.15]),t.push([r[0],r[1]+Ki,r[2],r[3]*.8]);let c=[],s=[];return t.forEach(([h,d,m,f],u)=>{for(let A=0;A<gr;A++){let l=A/gr*Math.PI*2;if(c.push(h+f*Math.cos(l),d,m+f*Math.sin(l)),!u)continue;let p=(u-1)*gr+A,g=(u-1)*gr+(A+1)%gr;s.push(p,p+gr,g,g,p+gr,g+gr)}}),cu("Trunk shade",c,s)}function iu({garments:e,rest:o}){if(!e.length)return null;let n=[],t=[],a=new Set;for(let{patch:d,binding:m}of e){let{nx:f,ny:u}=d,A=n.length/3,l=new Set;for(let{id:p,keys:g,blend:I}of m)a.add(p),I>.3&&l.add(g[0]);n.push(...d.rest);for(let p=0;p<u-1;p++)for(let g=0;g<f-1;g++){let I=p*f+g;l.has(I)&&t.push(A+I,A+I+f,A+I+1,A+I+1,A+I+f,A+I+f+1)}}let r=o.length/3,c=[[],[]],s=1/0,h=-1/0;for(let d=0;d<r;d++)s=Math.min(s,o[d*3]),h=Math.max(h,o[d*3]);for(let d=0;d<r;d++){let m=o[d*3];!a.has(d)&&(m-s<.16||h-m<.16)&&c[m-s<.16?0:1].push(d)}for(let d of c){if(d.length<8)continue;let m=w=>{let x=d.map(E=>o[E*3+w]).sort((E,y)=>E-y);return[x[Math.floor(x.length*.05)],x[Math.floor(x.length*.95)],x[0],x[x.length-1]]},[f,u]=m(0),[,,A,l]=m(1),[p,g]=m(2),I=n.length/3;for(let w of[A,l])n.push(f,w,p,u,w,p,u,w,g,f,w,g);for(let w=0;w<4;w++){let x=(w+1)%4;t.push(I+w,I+w+4,I+x,I+x,I+w+4,I+x+4)}t.push(I+4,I+7,I+5,I+5,I+7,I+6)}return cu("Laundry shade",n,t)}function cu(e,o,n){let t=new ct;t.setAttribute("position",new $e(o,3)),t.setIndex(n);let a=new He(t,new kt({colorWrite:!1,depthWrite:!1,side:nt}));return a.name=e,a.castShadow=!0,a.userData.shadowStatic=!0,a}function lu(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var Au=`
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
`;var fu=`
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
`;function uu(e,o,n=0){let t=new Int32Array(o*o),a=t.length,r=0,c=0,s=0;for(;s<a;){for(;c<24;)r|=(e[n++]|0)<<24-c,c+=8;let h=r>>>28,d=s+16<a?s+16:a;for(r<<=4,c-=4;s<d;s++){let m=0,f;for(;c<24;)r|=(e[n++]|0)<<24-c,c+=8;for(;(f=Math.clz32(~r))>=c;)for(m+=c,r=c=0;c<24;)r|=(e[n++]|0)<<24-c,c+=8;for(m+=f,r=r<<f<<1,c-=f+1;c<24;)r|=(e[n++]|0)<<24-c,c+=8;let u=h?m<<h|r>>>32-h:m;r<<=h,c-=h;let A=s%o;t[s]=(u&1?-(u+1>>1):u>>1)+(s<o?A?t[s-1]:0:A?t[s-1]+t[s-o]-t[s-o-1]:t[s-o])}}return t}function du(e){let o=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,o)).trimEnd()),t=new Uint8Array(e,4+o),a=uu(t,n.island.N),r=uu(t,n.ground.N,n.island.bytes),c=({N:s,x0:h,z0:d,cw:m,ch:f},u)=>{let A=new Float32Array(a.length);for(let l=0;l<A.length;l++)A[l]=(a[l]+(u?u[l]:0))/n.scale;return{N:s,x0:h,z0:d,cw:m,ch:f,h:A}};return{island:c(n.island),ground:c(n.ground,r),profile:n.profile}}var _o={};_o.supported=!0;_o.ready=Promise.resolve();function To(e){if(!e)throw new Error("Assertion failed")}function Yi(e){return(e&1)!==0?~(e>>>1):e>>>1}_o.decodeVertexBuffer=(e,o,n,t,a)=>{To(t[0]===160||t[0]===161);let r=t[0]&15,c=Math.min(8192/n&-16,256),s=new Uint8Array(c*n),h=r===0?n:n+n/4,d=t.length-h,m=t.slice(d,d+n),f=r===0?null:t.slice(d+n,d+h),u=1,A=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let p=0;p<o;p+=c){let g=Math.min(o-p,c),I=(g+15&-16)>>>4,w=(I+3&-4)>>>2,x=u;u+=r===0?0:n/4,s.fill(0);for(let E=0;E<n;E++){let y=E*g,v=r===0?0:t[x+(E>>>2)]>>>((E&3)<<1)&3;if(v===2)continue;if(v===3){s.set(t.subarray(u,u+g),y),u+=g;continue}let i=u;u+=w;for(let B=0;B<I;B++){let C=t[i+(B>>>2)]>>>((B&3)<<1)&3,b=A[r===0?0:v+1][C],S=y+(B<<4);if(b!==0)if(b===1){let k=u;u+=2;for(let T=0;T<16;T++){let _=T&7,R=t[k+(T>>>3)]>>>_&1;R===1&&(R=t[u++]),s[S+T]=R}}else if(b===2){let k=u;u+=4;for(let T=0;T<16;T++){let _=6-((T&3)<<1),R=t[k+(T>>>2)]>>>_&3;R===3&&(R=t[u++]),s[S+T]=R}}else if(b===4){let k=u;u+=8;for(let T=0;T<16;T++){let _=4-((T&1)<<2),R=t[k+(T>>>1)]>>>_&15;R===15&&(R=t[u++]),s[S+T]=R}}else s.set(t.subarray(u,u+16),S),u+=16}}for(let E=0;E<g;E++){let y=p+E;for(let v=0;v<n;v+=4){let i=r===0?0:f[v>>>2]&3;if(To(i!==3),i===0)for(let B=v;B<v+4;B++){let C=Yi(s[B*g+E]),b=m[B]+C&255,S=y*n+B;e[S]=m[B]=b}else if(i===1)for(let B=v;B<v+4;B+=2){let C=Yi(s[B*g+E]+(s[(B+1)*g+E]<<8)),b=m[B]+(m[B+1]<<8);b=b+C&65535;let S=y*n+B;e[S]=m[B]=b&255,e[S+1]=m[B+1]=b>>>8}else if(i===2){let B=v,C=s[B*g+E]+(s[(B+1)*g+E]<<8)+(s[(B+2)*g+E]<<16)+(s[(B+3)*g+E]<<24),b=m[B]+(m[B+1]<<8)+(m[B+2]<<16)+(m[B+3]<<24),S=f[v>>>2]>>>4;b=b^(C>>>S|C<<32-S);let k=y*n+B;e[k]=m[B]=b&255,e[k+1]=m[B+1]=b>>>8&255,e[k+2]=m[B+2]=b>>>16&255,e[k+3]=m[B+3]=b>>>24}}}}let l=Math.max(h,r===0?32:24);if(To(u==t.length-l),a==="OCTAHEDRAL"){To(n===4||n===8);let p=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer),g=n===4?127:32767;for(let I=0;I<4*o;I+=4){let w=p[I+0],x=p[I+1],E=p[I+2];w/=E,x/=E;let y=1-Math.abs(w)-Math.abs(x),v=Math.max(-y,0);w-=w>=0?v:-v,x-=x>=0?v:-v;let i=g/Math.hypot(w,x,y);p[I+0]=Math.round(w*i),p[I+1]=Math.round(x*i),p[I+2]=Math.round(y*i)}}else if(a==="QUATERNION"){To(n===8);let p=new Int16Array(e.buffer);for(let g=0;g<4*o;g+=4){let I=p[g+3],w=I&3,x=Math.SQRT1_2/(I|3),E=p[g+0]*x,y=p[g+1]*x,v=p[g+2]*x,i=Math.sqrt(Math.max(0,1-E**2-y**2-v**2));p[g+(w+1)%4]=Math.round(E*32767),p[g+(w+2)%4]=Math.round(y*32767),p[g+(w+3)%4]=Math.round(v*32767),p[g+(w+0)%4]=Math.round(i*32767)}}else if(a==="EXPONENTIAL"){To((n&3)===0);let p=new Int32Array(e.buffer),g=new Float32Array(e.buffer);for(let I=0;I<n*o/4;I++){let w=p[I],x=w>>24,E=w<<8>>8;g[I]=2**x*E}}else if(a==="COLOR"){To(n===4||n===8);let p=(1<<n*2)-1,g=n===4?new Uint8Array(e.buffer):new Uint16Array(e.buffer,0,o*4),I=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer,0,o*4);for(let w=0;w<o*4;w+=4){let x=g[w+0],E=I[w+1],y=I[w+2],v=g[w+3],B=(1<<31-Math.clz32(v)+1)-1,C=x+E-y,b=x+y,S=x-E-y,k=v&B>>1;k=k<<1|k&1;let T=p/B;g[w+0]=Math.round(C*T),g[w+1]=Math.round(b*T),g[w+2]=Math.round(S*T),g[w+3]=Math.round(k*T)}}};function Wt(e,o){for(let n=e.length-1;n>0;n--)e[n]=e[n-1];e[0]=o}_o.decodeIndexBuffer=(e,o,n,t)=>{To(t[0]===225),To(o%3===0),To(n===2||n===4);let a;n===2?a=new Uint16Array(e.buffer):a=new Uint32Array(e.buffer);let r=o/3,c=1,s=c+r,h=t.length-16;function d(){let g=0;for(let I=0;;I+=7){let w=t[s++];if(g|=(w&127)<<I,w<128)return g}}let m=0,f=0,u=new Uint32Array(32),A=new Uint32Array(16);function l(g){return f+=Yi(g)}let p=0;for(let g=0;g<r;g++){let I=t[c++],w=I>>>4,x=I&15;if(w<15){let E=u[(w<<1)+0],y=u[(w<<1)+1],v=-1;if(x===0)v=m++,Wt(A,v);else if(x<13)v=A[x];else if(x===13)v=--f,Wt(A,v);else if(x===14)v=++f,Wt(A,v);else if(x===15){let i=d();v=l(i),Wt(A,v)}Wt(u,y),Wt(u,v),Wt(u,v),Wt(u,E),a[p++]=E,a[p++]=y,a[p++]=v}else{let E=-1,y=-1,v=-1;if(x<14){let i=t[h+x],B=i>>>4,C=i&15;E=m++,B===0?y=m++:y=A[B-1],C===0?v=m++:v=A[C-1],Wt(A,E),B===0&&Wt(A,y),C===0&&Wt(A,v)}else{let i=t[s++];i===0&&(m=0);let B=i>>>4,C=i&15;x===14?E=m++:E=l(d()),B===0?y=m++:B===15?y=l(d()):y=A[B-1],C===0?v=m++:C===15?v=l(d()):v=A[C-1],Wt(A,E),(B===0||B===15)&&Wt(A,y),(C===0||C===15)&&Wt(A,v)}Wt(u,E),Wt(u,y),Wt(u,y),Wt(u,v),Wt(u,v),Wt(u,E),a[p++]=E,a[p++]=y,a[p++]=v}}};_o.decodeIndexSequence=(e,o,n,t)=>{To(t[0]===209),To(n===2||n===4);let a;n===2?a=new Uint16Array(e.buffer):a=new Uint32Array(e.buffer);let r=1;function c(){let h=0;for(let d=0;;d+=7){let m=t[r++];if(h|=(m&127)<<d,m<128)return h}}let s=new Uint32Array(2);for(let h=0;h<o;h++){let d=c(),m=d&1,f=Yi(d>>>1);a[h]=s[m]+=f}};_o.decodeGltfBuffer=(e,o,n,t,a,r)=>{let c={ATTRIBUTES:_o.decodeVertexBuffer,TRIANGLES:_o.decodeIndexBuffer,INDICES:_o.decodeIndexSequence};To(c[a]!==void 0),c[a](e,o,n,t,r)};_o.decodeGltfBufferAsync=(e,o,n,t,a)=>{let r=new Uint8Array(e*o);return _o.decodeGltfBuffer(r,e,o,n,t,a),Promise.resolve(r)};function hu(e){let o=e?.polygon;if(!Array.isArray(o)||o.length<3||o.length>32||!o.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!Cg(e.center,o)||o.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function Cg(e,o){return o.every((n,t)=>{let a=o[(t+1)%o.length];return(a[0]-n[0])*(e[1]-n[1])-(a[1]-n[1])*(e[0]-n[0])>=-1e-7})}var mu=`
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
`;var Gn=.02,_a=9.8,pu=new te(.84,.24,.485).normalize(),Sg=`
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
  }`,Mg=`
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
  }`,gu=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,Qg=`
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
  }`,Rg=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying float vV;
  ${gu}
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
  }`,kg=`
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
  }`,Dg=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,Tg=`
  uniform float uAge, uOpacity; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,_g=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,zg=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${gu}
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
  }`;function vu({scene:e,camera:o,rand:n=Math.random}){let t=(P,N)=>P+(N-P)*n(),a=0,r=[0,1,2].map(()=>{let P={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uMap:{value:null},uSun:{value:pu},uSea:{value:Gn},uWet:{value:1}},N=new He(new ct,new Lt({uniforms:P,vertexShader:Sg,fragmentShader:Mg,side:nt,fog:!1}));return N.visible=!1,N.frustumCulled=!1,e.add(N),{mesh:N,u:P,leap:null}}),c=r[0].mesh,s=!1;function h(P){P.material.map&&(P.material.map.colorSpace=bo);for(let N of r)N.mesh.geometry=P.geometry,N.u.uMap.value=P.material.map;s=!0}let d=new Ef(1,1,1,48,8,!0),m=Array.from({length:6},()=>{let P={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:pu},uC:{value:new te}},N=new He(d,new Lt({uniforms:P,vertexShader:Qg,fragmentShader:Rg,transparent:!0,depthWrite:!1,side:nt,fog:!1}));return N.visible=!1,N.frustumCulled=!1,e.add(N),{mesh:N,u:P,t0:-1e9,life:1}}),f=new Si(.5,40).rotateX(-Math.PI/2),u=Array.from({length:6},()=>{let P={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new te}},N=new He(f,new Lt({uniforms:P,vertexShader:_g,fragmentShader:zg,transparent:!0,depthWrite:!1,fog:!1}));return N.visible=!1,N.frustumCulled=!1,N.renderOrder=-1,e.add(N),{mesh:N,u:P,t0:-1e9,life:1,r:.5}}),A=new Ar(1,1),l=Array.from({length:8},()=>{let P={uAge:{value:0},uOpacity:{value:.2}},N=new He(A,new Lt({uniforms:P,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:Tg,transparent:!0,depthWrite:!1,fog:!1}));return N.visible=!1,N.frustumCulled=!1,e.add(N),{mesh:N,u:P,t0:-1e9,life:1.3,p:new te,size:.4}}),p=160,g=new ct,I=new Float32Array(p*12),w=[];for(let P=0;P<p;P++){I.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],P*12);let N=P*4;w.push(N,N+1,N+2,N,N+2,N+3)}g.setAttribute("position",new Me(I,3)),g.setIndex(w),g.userData.dynamic=!0;let x=new Me(new Float32Array(p*12),3),E=new Me(new Float32Array(p*12),3),y=new Me(new Float32Array(p*4).fill(-1e9),1),v=new Me(new Float32Array(p*4),1);g.setAttribute("aP0",x),g.setAttribute("aV0",E),g.setAttribute("aT0",y),g.setAttribute("aSize",v);let i={uT:{value:0},uPx:{value:.001},uSea:{value:Gn}},B=new He(g,new Lt({uniforms:i,vertexShader:kg,fragmentShader:Dg,transparent:!0,depthWrite:!1,side:nt,fog:!1}));B.frustumCulled=!1,B.visible=!1,e.add(B);let C=0,b=-1;function S(P,N,q,ne=a){let ie=C;C=(C+1)%p;for(let oe=ie*4;oe<ie*4+4;oe++)x.setXYZ(oe,P.x,P.y,P.z),E.setXYZ(oe,N.x,N.y,N.z),y.setX(oe,ne),v.setX(oe,q);x.needsUpdate=E.needsUpdate=y.needsUpdate=v.needsUpdate=!0,b=Math.max(b,ne+1.7)}let k=null,T=0,_=[-1e9,-1e9,-1e9,-1e9];function R(P){k=P}let Q=P=>P.reduce((N,q)=>a-q.t0>q.life?q:a-N.t0>a-q.t0?N:q,P[0]),D=new te,M=new te;function z(P,N,q,ne,ie=0){let oe=q?1+.6*ie:.45,ce=q?.8:.4,ue=Q(m);ue.t0=a,ue.life=ce,ue.mesh.position.set(P,Gn-.01,N),ue.mesh.visible=!0,ue.u.uR0.value=q?.08:.04,ue.u.uR1.value=q?.15*oe:.08,ue.u.uH.value=q?t(.4,.52)*oe:t(.22,.3),ue.u.uSeed.value=n(),ue.u.uC.value.set(P,Gn,N);let we=Q(u);we.t0=a,we.life=q?3.2:2,we.r=q?.55*oe:.3,we.mesh.position.set(P,Gn+.004,N),we.mesh.visible=!0,we.u.uSeed.value=n(),we.u.uC.value.set(P,Gn,N);let ve=Math.round(q?t(22,34)*Math.min(oe,1.4):t(8,12)),pe=ue.u.uR1.value;for(let ye=0;ye<ve;ye++){let ge=t(0,Math.PI*2),Qe=t(55,80)*Math.PI/180,ze=q?t(1.5,3):t(1.1,2.2);D.set(P+Math.cos(ge)*pe*.8,Gn+t(.02,.12),N+Math.sin(ge)*pe*.8),M.set(Math.cos(ge)*Math.cos(Qe)*ze+ne.x*.15,Math.sin(Qe)*ze,Math.sin(ge)*Math.cos(Qe)*ze+ne.z*.15),S(D,M,t(.015,.03),a+(q?.06:0)+t(0,.05))}if(q)for(let ye=0;ye<3;ye++){let ge=Q(l);ge.t0=a+.05*ye,ge.life=t(1,1.5),ge.size=t(.35,.6)*oe,ge.p.set(P+t(-.15,.15),Gn+t(.1,.25),N+t(-.15,.15)),ge.u.uOpacity.value=t(.05,.1)}if(k){let ye=T;T=(T+1)%4,k[ye].set(P,N,0,q?1:.6),_[ye]=a}}let H=new Jt,W=new Jt,$=new Oe,K=new te(0,1,0),re=new te(0,0,1),O=new te,J=new te,ee=new te;function ae(P,N,q=t(0,Math.PI*2)){let ne=s&&r.find(Le=>!Le.leap);if(!ne)return!1;let ie=t(.5,.66),oe=t(.4,.75),ce=.55*ie,ue=oe+ce,we=Math.sqrt(2*ue/_a),ve=2*we,pe=_a*we,ye=t(1.7,2.6),ge=ye/ve,Qe=(pe-Math.sqrt(pe*pe-2*_a*ce))/_a,ze=n()<.55?t(.6,1):t(0,.3);return ne.leap={t0:a,L:ie,dur:ve,vy:pe,vh:ge,dir:new te(Math.cos(q),0,Math.sin(q)),x0:P,z0:N,depth:ce,tOut:Qe,tIn:ve-Qe,roll:(n()<.5?-1:1)*(.15+.75*ze),slap:ze,kick:n()<.5?-1:1,phase:t(0,6.28),crossed:0},ne.mesh.scale.setScalar(ie),ne.mesh.visible=!0,!0}let Z=[];function L(P){if(!s)return!1;let N=a,q=t(0,Math.PI*2),ne=null;for(let ie of P){let oe=ie===ne;ne=ie,oe||(q=t(0,Math.PI*2)),Z.push({at:N,x:ie.x+(oe?t(-1.6,1.6):0),z:ie.z+(oe?t(-1.6,1.6):0),a:q+t(-.5,.5)}),N+=oe?t(.25,1.1):t(.4,2.2)}return!0}function F(P,N,q){return q.set(P.x0+P.dir.x*P.vh*N,Gn-P.depth+P.vy*N-.5*_a*N*N,P.z0+P.dir.z*P.vh*N)}function Y(P,N){let q=P.leap,ne=a-q.t0,ie=P.u;if(ne>q.dur+.25){P.leap=null,P.mesh.visible=!1;return}F(q,ne,P.mesh.position);let oe=Math.max(0,ne-.05);J.set(q.dir.x*q.vh,q.vy-_a*oe,q.dir.z*q.vh),$.lookAt(J,O,K),H.setFromRotationMatrix($);let ce=Math.min(1,Math.max(0,(ne-q.tOut)/Math.max(q.tIn-q.tOut,.01)));H.multiply(W.setFromAxisAngle(re,q.roll*(ce*ce*(3-2*ce)))),P.mesh.quaternion.copy(H);let ue=ne-q.tOut,we=ne<q.tOut?1:Math.exp(-Math.max(0,ue)/.12);q.phase+=N*(ne<q.tOut?8:5)*6.2832,ie.uPhase.value=q.phase,ie.uAmp.value=.1*we+.012,ie.uFlex.value=q.kick*.5*(.15*V(.55,.95,ce)-.1*Math.exp(-Math.max(0,ue)/.1)*(ne>q.tOut?1:0)),ue>0&&ue<.22&&n()<Math.min(1,N*50)&&(P.mesh.localToWorld(ee.set(0,0,-.42)),S(ee,J.clone().multiplyScalar(.5).add(M.set(t(-.4,.4),t(-.2,.5),t(-.4,.4))),t(.025,.045))),q.crossed===0&&ne>=q.tOut&&(q.crossed=1,F(q,q.tOut,D),z(D.x,D.z,!1,J)),q.crossed===1&&ne>=q.tIn&&(q.crossed=2,F(q,q.tIn,D),z(D.x,D.z,!0,J,q.slap))}function V(P,N,q){let ne=Math.min(1,Math.max(0,(q-P)/(N-P)));return ne*ne*(3-2*ne)}function U(P){a+=P;for(let N=Z.length-1;N>=0;N--)if(a>=Z[N].at){let q=Z.splice(N,1)[0];ae(q.x,q.z,q.a)}for(let N of r)N.leap&&Y(N,P);for(let N of m){let q=(a-N.t0)/N.life;N.mesh.visible=q>=0&&q<=1,N.mesh.visible&&(N.u.uAge.value=q)}for(let N of u){let q=(a-N.t0)/N.life;N.mesh.visible=q>=0&&q<=1,N.mesh.visible&&(N.u.uAge.value=q,N.mesh.scale.setScalar(2*N.r*(.45+.55*(1-Math.pow(1-Math.min(1,q*3),2)))))}for(let N of l){let q=(a-N.t0)/N.life;N.mesh.visible=q>=0&&q<=1,N.mesh.visible&&(N.u.uAge.value=q,N.mesh.position.copy(N.p).y+=.12*q*N.life,N.mesh.quaternion.copy(o.quaternion),N.mesh.scale.setScalar(N.size*(.7+.6*q)))}if(B.visible=a<b,i.uT.value=a,B.visible&&(i.uPx.value=2*Math.tan(o.fov*Math.PI/360)/(globalThis.innerHeight||720)),k)for(let N=0;N<4;N++){let q=a-_[N];q>4.5?k[N].w=0:k[N].z=q}}return{fish:c,fishes:r.map(P=>P.mesh),setModel:h,setRipples:R,start:ae,school:L,update:U,splash:z,parts:{crowns:m,foams:u,mists:l,drops:B},get active(){return Z.length>0||r.some(P=>P.leap)},get ready(){return s}}}var{sin:za,cos:bs,PI:La,min:Gr,max:Or,hypot:Lg,abs:wu}=Math,_c=2*La,Fg=(e,o,n)=>e+(o-e)*n;var So=6,Fa=7,xu=[.9,1.02,1.08,1.04,.92,.66],Hg=.088,yu={full:[0,3,1,4,0,2,5,So,So,So,So,So,Fa,Fa],light:[0,3,1,4,2,So,So,So,Fa,Fa]},Ng=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],Pg=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],Gg=(e,o)=>{let n=e.length-1,t=Gr(n-1e-6,Or(0,o*n)),a=Math.floor(t),r=t-a,c=s=>e[Or(0,Gr(n,s))];return[0,1].map(s=>{let h=c(a-1)[s],d=c(a)[s],m=c(a+1)[s],f=c(a+2)[s];return .5*(2*d+(m-h)*r+(2*h-5*d+4*m-f)*r*r+(3*d-h-3*m+f)*r*r*r)})};function Og(e,o,n){let t=Gg(o?Pg:Ng,n),a=(s,h)=>Or(0,1-wu(n-s)/h),r=Or(0,Gr(1,(t[0]-.35)/.3)),c=1;return e===1&&(c+=o?.13*a(.5,.09):.1*a(.34,.07)-.05*a(.46,.12)),e>=2&&e<=4&&(c+=r*(o?.022*bs(n*_c*11)+(e===2?0:.1*a(.5,.06)):.016*bs(n*_c*14)+.055*a(.41,.05)-.045*a(.56,.1))),e===5&&(c-=o?.05:.03*a(.4,.2)),[t[0]*c,t[1]*c]}function Wg(e){let o={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},t=(c,s,h,d,m)=>(c.pos.push(...s),c.nor.push(...h),c.part.push(...d),c.ink.push(...m),c.pos.length/3-1);e.forEach((c,s)=>{let h=s*7%10/10,d=(f,u)=>f.forEach(([A,l,p,g,I],w)=>{let x=f[Or(0,w-1)],E=f[Gr(f.length-1,w+1)],y=-(E[1]-x[1])/(wu(E[0]-x[0])+1e-6);for(let v=0;v<u;v++){let i=v/u*_c,B=Lg(1,y),C=t(o,[l*bs(i),g+p*za(i),A],[bs(i)/B,za(i)/B,y/B],[s,0,h,c],I);if(w){let b=C-u,S=C-v+(v+1)%u;o.index.push(b,S-u,C,S-u,S,C)}}}),m=(f,u,A)=>f.forEach((l,p)=>{let g=t(o,[l[0]-u,l[1],l[2]],[0,1,0],[s,0,h,c],A);t(o,[l[0]+u,l[1]+u,l[2]],[0,1,0],[s,0,h,c],A),p&&o.index.push(g-2,g-1,g,g-1,g+1,g)});if(c<6){let f=Hg*xu[c],u=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][c],A=u.map(p=>p*.42),l=xu[c];d([[-.03,3e-4,3e-4,0,A],[-.0285,.0026,.0024,0,A],[-.024,.0033,.003,0,A],[-.0205,.0024,.0024,0,A],[-.016,.0044,.0044,4e-4,u],[-.008,.0054,.0052,6e-4,u],[-.001,.004,.004,0,u],[.004,.0032,.0031,0,A],[.014,.0036,.0034,-4e-4,A],[.026,.0026,.0025,-.0012,A],[.035,4e-4,4e-4,-.002,A]].map(([p,g,I,w,x])=>[p*l,g*l,I*l,w*l,x]),8);for(let p of[-1,1]){m([[p*.0014,.002,-.0275],[p*.007,.006,-.0385],[p*.012,.0085,-.048]].map(g=>g.map(I=>I*l)),42e-5*l,[.1,.075,.055]),m([[p*.0118,.0084,-.0476],[p*.013,.009,-.05]].map(g=>g.map(I=>I*l)),.0011*l,[.16,.1,.05]);for(let g of[-.016,-.009,-.003])m([[p*.003,-.003,g],[p*.009,-.004,g-.003],[p*.012,-.013,g-.001]].map(I=>I.map(w=>w*l)),4e-4*l,[.08,.06,.045])}for(let p of[-1,1])for(let g of[1,0]){let w=[.34,.72,1],x=g?5e-4:-.0085,E=t(o,[p*.0028*l,.0016,x*l],[0,1,0],[s,p*(1+g),0,c],[0,0,0]),y=w.map(v=>Array.from({length:27},(i,B)=>{let[C,b]=Og(c,g,B/26).map(k=>k*v),S=.055*za(Gr(1,C)*La)+(g?0:.01);return t(o,[p*(.0028*l+C*f),.0016+S*f,x*l-b*f],[-p*.16*bs(Gr(1,C)*La),1,0],[s,p*(1+g),v,c],[C,b,B/26])}));for(let v=0;v<26;v++){o.index.push(E,y[0][v],y[0][v+1]);for(let i of[0,1])o.index.push(y[i][v],y[i+1][v],y[i][v+1],y[i][v+1],y[i+1][v],y[i+1][v+1])}}}else if(c===So){let f=[.016,.014,.013],u=[.62,.37,.03],A=[.72,.68,.58];d([[-.018,3e-4,3e-4,-.001,f],[-.0172,.0034,.0032,-.001,f],[-.0135,.0043,.0042,-6e-4,f],[-.0112,.004,.004,0,u],[-.0085,.0068,.0066,8e-4,u],[-.0062,.0077,.0075,.001,f],[-.001,.0076,.0074,8e-4,f],[.0015,.0066,.0064,4e-4,u],[.004,.008,.0076,2e-4,u],[.0058,.0085,.0081,0,f],[.011,.0084,.0079,-8e-4,f],[.0128,.0078,.0074,-.0012,A],[.0168,.0052,.005,-.0024,A],[.019,4e-4,4e-4,-.0032,A]],10);for(let l of[-1,1]){m([[l*.0012,.0016,-.0168],[l*.0036,.0052,-.0205],[l*.0052,.0034,-.0238]],45e-5,f),[-.008,-.004,.001].forEach((p,g)=>m([[l*.0045,-.004,p],[l*.0085,-.0075,p+.001+.002*g],[l*.0075,-.0125,p+.003+.003*g]],g===2?.0013:7e-4,g===2?[.42,.22,.02]:f));for(let p of[0,1])a(s,l,p,p?.0125:.0185,p?.0052:.0068,[l*.0052,.0062,p?-.001:-.004],c,.28)}}else{let f=[.1,.3,.06],u=[.02,.2,.52],A=[.012,.022,.03],l=[.03,.16,.12],p=[[-.033,4e-4,4e-4,0,l],[-.032,.0048,.0036,0,l],[-.0285,.0062,.0046,0,l],[-.025,.005,.004,0,l],[-.0238,.0022,.0022,0,A],[-.0215,.0046,.0048,2e-4,f],[-.014,.0062,.0068,8e-4,f],[-.007,.0052,.0056,4e-4,f],[-.003,.0034,.0034,0,A]];for(let g=0;g<=18;g++){let I=g/18;p.push([I*.078,Fg(.0032,.0021,I**.6)*(1+.22*Or(0,I-.8)*5),.0024,-.0016*za(I*La*.9)-.004*I*I,g%2?u:g%4?[.016,.11,.3]:A])}p.push([.08,3e-4,3e-4,-.004,A]),d(p,8);for(let g of[-1,1]){m([[g*.001,-.004,.078],[g*.0026,-.0042,.0865]],9e-4,A);for(let I of[0,1])a(s,g,I,.064,I?.0185:.015,[g*.003,.0062,I?-.005:-.015],c,I?-.1:.1)}}});function a(c,s,h,d,m,f,u,A){let l=u===So?7:12,p=-1;for(let g=0;g<=l;g++){let I=g/l,w=m*(u===So?za(La*(.08+.88*I))**.7:Gr(1,.22+3.2*I)**.7*(1-Or(0,(I-.72)/.28)**2.2)**.5*(h?1-.25*I:.78+.22*I)),x=-A*d*I,E=[.38,-.62].map(y=>t(n,[f[0]+s*I*d,f[1]+.04*d*za(I*La),f[2]+x-y*w],[0,1,0],[c,s*(1+h),I,u],[I*d,y*w,y>0?0:1]));p>=0&&n.index.push(p,p+1,E[0],p+1,E[1],E[0]),p=E[0]}}let r=c=>{let s=new ct;for(let[h,d,m]of[["position",3,c.pos],["normal",3,c.nor],["part",4,c.part],["ink",3,c.ink]])s.setAttribute(h,new $e(m,d));return s.setIndex(c.index),s.boundingSphere=new io(new te,1e4),s};return{solid:r(o),clear:r(n)}}var Ug=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,Eu=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,qg=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,Vg=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Eu}
${qg}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),Kg=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Eu}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Bu({scene:e,phone:o=!1}){let n=o?yu.light:yu.full,t=n.length,a=Array.from({length:t},()=>new zt),r=Array.from({length:t},()=>new zt),c={value:0},{solid:s,clear:h}=Wg(n),d={flyAt:{value:a},flyHow:{value:r},flyClock:c},m=(p,g,I)=>{let w=new He(p,new Lt({uniforms:d,vertexShader:Ug(t),fragmentShader:g,side:nt,fog:!1,...I}));return w.frustumCulled=!1,w.visible=!1,w.matrixAutoUpdate=!1,e.add(w),w},f=m(s,Vg,{}),u=m(h,Kg,{transparent:!0,depthWrite:!1});f.name="insects",u.name="insect_wings",u.renderOrder=3;let A=p=>n.flatMap((g,I)=>(p==="butterfly"?g<6:g===p)?[I]:[]);function l(p,g,I,w,x,E,y,v,i=1){a[p].set(g,I,w,x),r[p].set(E,y,v,i)}return{mesh:f,wings:u,roll:n,of:A,pose:l,at:a,how:r,clock:c,held:!1,away:p=>{r[p].w=0},show(){f.visible=r.some(p=>p.w>0),u.visible=n.some((p,g)=>p>=So&&r[g].w>0)}}}var{sin:zo,cos:vr,PI:Lc,min:Yg,max:jg,abs:Fc,hypot:Iu,sqrt:Cu}=Math,Ha=2*Lc,Jg=(e,o,n)=>e+(o-e)*n,ji=[36,52],En=.02,Hc=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],Xg=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],$g=(e,o)=>{let n=e-Ct.centre[0],t=o-Ct.centre[1];return Fc(n*Ct.axis[0]+t*Ct.axis[1])<5.5&&Fc(t*Ct.axis[0]-n*Ct.axis[1])<2.4},bu=[-.72,-.17];function Su(e){let o=5190,n=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,t=[];for(let a of Hc){let r=[];for(let c=0;c<9e3&&r.length<a.pads;c++){let s=n()*Ha,h=a.r*Cu(n()),d=a.at[0]+vr(s)*h*1.25,m=a.at[1]+zo(s)*h,f=n()*Ha,u=n(),A=e(d,m);if(A==null||A<bu[0]||A>bu[1]||Xg.some(([p,g,I])=>Iu(d-p,m-g)<I)||$g(d,m))continue;let l=.085+.085*u**1.3;r.some(p=>Iu(p[0]-d,p[2]-m)<.98*(p[3]+l))||r.push([d,A,m,l,f,u])}t.push(...r)}return{pads:t}}function Mu(e,{level:o,time:n},t=!1){let a=Su(e).pads,r=[],c=[],s=[],h=[],d=t?16:22,m=(p,g,I)=>(r.push(...p),c.push(g[0],g[1]),s.push(...I),r.length/3-1);for(let[p,,g,I,w,x]of a){let E=x>.82?.02:.004,y=[0,.5,.86,1],v=r.length/3;y.forEach((i,B)=>{for(let C=0;C<=d;C++){let b=w+.2+(Ha-.4)*C/d,S=1+.03*zo(b*5+x*30)+.02*zo(b*9),k=I*i*(B?S:0),T=B?1:0;m([p+vr(b)*k*T,En+.007+E*i**4*(1+.5*zo(b*3+x*9))+.0025*i*i*zo(b*4+x*20),g+zo(b)*k*T],[p,g],[x*.9,(b-w)/Ha,i])}});for(let i=0;i<y.length-1;i++)for(let B=0;B<d;B++){let C=v+i*(d+1)+B;i&&h.push(C,C+1,C+d+1),h.push(C+1,C+d+2,C+d+1)}}let f=a.filter((p,g)=>g%4===1&&p[5]<.8);f.forEach(([p,,g,I,w,x],E)=>{let y=w+3,v=p+vr(y)*I*1.05,i=g+zo(y)*I*1.05,B=.07+.02*(x*7.3%1),C=E%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([S,k,T,_,R],Q)=>{for(let D=0;D<S;D++){let M=w+(D+Q*.37)/S*Ha,z=B*k,H=Jg(1.35,T,C),W=vr(M),$=zo(M),K=r.length/3;for(let re=0;re<=3;re++)for(let O=-1;O<=1;O++){let J=re/3,ee=_/.024*.3*B*zo(Lc*Yg(1,.12+J*.8))**.8*(re===3?.1:1)*O,ae=z*zo(H)*J+z*.22*J*J-z*.16*(1-Fc(O))*zo(Lc*J);m([v+W*(z*vr(H)*J+.006)-$*ee,En+.012+.004*Q+ae,i+$*(z*vr(H)*J+.006)+W*ee],[p,g],[R+x*.9,O,J])}for(let re=0;re<3;re++)for(let O=0;O<2;O++){let J=K+re*3+O;h.push(J,J+1,J+3,J+1,J+4,J+3)}}}),C===1)for(let S=0;S<14;S++){let k=S*2.4,T=.004+.016*Cu(S/14),_=vr(k),R=zo(k),Q=En+.03+.014*(1-S/20),D=r.length/3;m([v+_*T*.5-R*.002,En+.018,i+R*T*.5+_*.002],[p,g],[3,0,0]),m([v+_*T*.5+R*.002,En+.018,i+R*T*.5-_*.002],[p,g],[3,0,0]),m([v+_*T*1.3,Q,i+R*T*1.3],[p,g],[3,0,1]),h.push(D,D+1,D+2)}});let u=new ct;u.setAttribute("position",new $e(r,3)),u.setAttribute("floats",new $e(c,2)),u.setAttribute("made",new $e(s,3)),u.setIndex(h),u.computeVertexNormals();{let p=u.attributes.normal;for(let g=0;g<p.count;g++)p.getY(g)<0&&p.setXYZ(g,-p.getX(g),-p.getY(g),-p.getZ(g))}let A=new kt({side:nt});A.name="water_lilies",A.customProgramCacheKey=()=>"water-lilies",A.onBeforeCompile=p=>{Object.assign(p.uniforms,{lilyLevel:o,lilyTime:n}),p.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+p.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${En.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(En-.05).toFixed(3)}, floats.y), smoothstep(${ji[0].toFixed(1)}, ${ji[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),p.fragmentShader=`varying vec3 vLily;
`+p.fragmentShader.replace("#include <color_fragment>",Zg)};let l=new He(u,A);return l.name="water_lilies",l.userData.pads=a.length,l.userData.flowers=f.length,u.computeBoundingSphere(),l}var zc={toward:[-.866,-.5],run:1.02};function Qu(e,{level:o},n=!1){let t=n?9:14,a=[],r=[],c=[];for(let[m,,f,u,A]of Su(e).pads){let l=jg(.03,En-e(m,f)),p=l*zc.run;for(let[g,I,w,x,E,y]of[[-.012,-.008,1.02,1.2,0,.34],[zc.toward[0]*p,zc.toward[1]*p,.84,1.1+.35*l,l/1.33,.52*Math.exp(-l*.9)]]){let v=a.length/3,i=m+g,B=f+I,C=(b,S,k)=>{a.push(i+vr(S)*u*b,En+.0035,B+zo(S)*u*b),r.push(E,k)};C(0,0,y);for(let[b,S]of[[w*.82,y],[w*x,0]])for(let k=0;k<t;k++)C(b,A+k/t*Ha,S);for(let b=0;b<t;b++){let S=v+1+b,k=v+1+(b+1)%t;c.push(v,k,S,S,k,S+t,k,k+t,S+t)}}}let s=new ct;s.setAttribute("position",new $e(a,3)),s.setAttribute("shade",new $e(r,2)),s.setIndex(c),s.computeBoundingSphere();let h=new Lt({uniforms:{lilyLevel:o},transparent:!0,depthWrite:!1,fog:!1,side:nt,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${En.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(ji[0]*.7).toFixed(1)}, ${ji[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),d=new He(s,h);return d.name="lily_shade",d.renderOrder=2,d}var Zg=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var Cs=.02,Nc=new te(14,0,0),Na={c:new te(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function Ru(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let n=o;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Pa=(e,o,n)=>{let t=Math.min(1,Math.max(0,(n-e)/(o-e)));return t*t*(3-2*t)};function e3(e,o={},{side:n=nt,blending:t=PA}={}){return new Lt({uniforms:{uColor:{value:new rt},uColor2:{value:new rt},uAlpha:{value:1},uT:{value:0},...o},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:t,fog:!1})}function ku({scene:e,camera:o,groundY:n,still:t=!1,lightTier:a=!1,wind:r=null,seed:c=Math.random()*1e9|0}){let s=Ru(c),h=(G,j)=>G+(j-G)*s(),d=0,m=new te,f=new te;function u(G,j,se=.7){o.getWorldDirection(m),m.y=0,m.lengthSq()<1e-6&&m.set(0,0,-1),m.normalize();let fe=Math.atan2(m.x,m.z)+(s()-.5)*se,le=h(G,j);return new te(o.position.x+Math.sin(fe)*le,0,o.position.z+Math.cos(fe)*le)}let A=Bu({scene:e,phone:a}),l=A.of("butterfly").map(G=>({id:G,ph:s()*10,pos:new te,vel:new te,goal:null,rest:0,h:.85,yaw:s()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),p=[],g={x0:-14,x1:38,z0:-20,z1:18},I=()=>!1;function w(G,j,se){for(let fe=0;fe<30;fe++){let le=G?new te(G.x+h(-se,se),0,G.z+h(-se,se)):new te(h(g.x0,g.x1),0,h(g.z0,g.z1));if(!(G&&Math.hypot(le.x-G.x,le.z-G.z)<j)&&n(le.x,le.z)>.25&&!I(le.x,le.z))return le}return null}let x=!1,E=!1,y=h(15,35);function v(G){let j=l[0],se=G?new te(G.x,0,G.z):w(u(5,8,.3),0,1.5);return se?(j.pos.set(se.x,n(se.x,se.z)+j.h,se.z),j.goal=w(se,1,3),E=!0,!0):!1}let i=(G,j)=>(G[0]-j[0])**2+(G[1]-j[1])**2+(G[2]-j[2])**2;function B(G,j){let se=p.filter(fe=>fe[3]>1&&!l.some(le=>le!==G&&le.perch&&i(le.perch,fe)<.06));return se.length?(G.perch=j||se[Math.floor(s()*se.length)],G.sat=0,G.stay=h(9,26),!0):!1}function C(G,j,se,fe){let le=G.perch,Be=f.set(le[0]-G.pos.x,0,le[2]-G.pos.z),xe=Be.length(),Fe=le[1]+.012;if(G.sat){G.sat+=j,G.pos.lerp(f.set(le[0],Fe,le[2]),Math.min(1,j*5));let Ze=.16+1.3*Pa(-.1,.75,Math.sin(se*.55)+.35*Math.sin(se*1.9));G.open+=(Ze-G.open)*Math.min(1,j*3.2),(G.sat>G.stay||o.position.distanceToSquared(G.pos)<.12)&&(G.perch=null,G.rest=0,G.goal=w(G.pos,2,6)||w()||G.goal,G.vel.set(0,0,.6))}else{let Ze=Math.min(1.1,.25+xe*.9),vt=Math.atan2(Be.z,Be.x)+Math.min(1,xe)*(.8*Math.sin(se*.9)+.5*Math.sin(se*2.3));G.vel.lerp(f.set(Math.cos(vt)*Ze,0,Math.sin(vt)*Ze),Math.min(1,j*4)),xe<.25?(G.pos.x+=(le[0]-G.pos.x)*Math.min(1,j*3.5),G.pos.z+=(le[2]-G.pos.z)*Math.min(1,j*3.5)):G.pos.addScaledVector(G.vel,j);let Xe=Fe+Math.min(.7,xe*.6)+.06*Math.sin(se*3.1)*Math.min(1,xe);G.pos.y+=(Xe-G.pos.y)*Math.min(1,j*3),G.vel.lengthSq()>1e-4&&xe>.12&&(G.yaw=Math.atan2(-G.vel.x,-G.vel.z)),G.open=.22+1.02*(.5+.5*Math.sin(se*24)),xe<.02&&Math.abs(Fe-G.pos.y)<.02&&(G.sat=.001)}A.pose(G.id,G.pos.x,G.pos.y,G.pos.z,G.yaw,.03*Math.sin(se*1.3),G.sat?.22:.1,G.open,fe)}let b=A.of(So).map(G=>({id:G,from:null,to:null,t0:0,fly:1,hold:1,ph:s()*9,yaw:0}));function S(G){let j=G.to||p[Math.floor(s()*p.length)],se=null;for(let fe=0;fe<14;fe++){let le=p[Math.floor(s()*p.length)],Be=i(le,j);Be>.004&&!b.some(xe=>xe.to===le)&&(!se||Be<i(se,j)&&s()<.85)&&(se=le)}G.from=j,G.to=se||j,G.t0=d,G.fly=.7+Math.sqrt(i(G.from,G.to))/.85,G.hold=h(1.2,5)}function k(){if(!p.length||t&&!T){b.forEach(G=>A.away(G.id));return}for(let G of b){(!G.to||d-G.t0>G.fly+G.hold)&&S(G);let j=Math.min(1,(d-G.t0)/G.fly),se=Pa(0,1,j),fe=Math.sin(j*Math.PI),le=d*1.7+G.ph,Be=[0,1,2].map(Ze=>G.to[Ze]-G.from[Ze]),xe=j>=1,Fe=xe?.9*Math.sin(le*.8):0;if(j<.85&&Be[0]*Be[0]+Be[2]*Be[2]>1e-4){let Ze=Math.atan2(-Be[0],-Be[2]);G.yaw+=Math.atan2(Math.sin(Ze-G.yaw),Math.cos(Ze-G.yaw))*.12}A.pose(G.id,G.from[0]+Be[0]*se+.05*fe*Math.sin(le*3.1),G.from[1]+Be[1]*se+.012+fe*(.07+.05*Math.sin(le*2.3)),G.from[2]+Be[2]*se+.05*fe*Math.cos(le*2.7),G.yaw+Fe,.1*fe*Math.sin(le*3.1),xe?.35+.08*Math.sin(le*4):-.12,xe?0:1)}}let T=!1;function _(G){if(x||(x=!0,l.forEach(j=>{let se=w();se&&(j.pos.set(se.x,n(se.x,se.z)+.85,se.z),j.goal=w(se,2,8))})),t&&!E){l.forEach(j=>A.away(j.id));return}if(!t&&d>=y){let j=l[Math.floor(s()*l.length)],se=w(u(4,9,.5),0,1.5);se&&(j.goal=se),y=d+h(30,70)}l.forEach((j,se)=>{if(!j.goal)return;let fe=d+j.ph,le=!t||j===l[0]||j.stay>1e5?1:0;if(j.perch){C(j,G,fe,le);return}let Be=f.set(j.goal.x-j.pos.x,0,j.goal.z-j.pos.z),xe=Be.length();if(xe<.6&&(j.rest+=G,j.rest>h(.5,3))){if(p.length&&s()<.3&&B(j))return;j.goal=s()<.75?w(j.pos,2,7)||j.goal:w()||j.goal,j.rest=0}let Fe=Math.atan2(Be.z,Be.x)+1.1*Math.sin(fe*.9)+.6*Math.sin(fe*2.3+se),Ze=(xe<.6?.35:1.1)*(.75+.35*Math.sin(fe*3.1));if(j.vel.lerp(new te(Math.cos(Fe)*Ze,0,Math.sin(Fe)*Ze),Math.min(1,G*3)),I(j.pos.x,j.pos.z)){let Ot=w();Ot&&(j.pos.set(Ot.x,n(Ot.x,Ot.z)+j.h,Ot.z),j.goal=w(Ot,2,8)||Ot)}else I(j.pos.x+j.vel.x*G,j.pos.z+j.vel.z*G)?(j.vel.multiplyScalar(-.6),j.goal=w(j.pos,2,7)||w()||j.goal):j.pos.addScaledVector(j.vel,G);I(j.goal.x,j.goal.z)&&(j.goal=w(j.pos,2,7)||w()||j.goal);let vt=Math.sin(fe*24)*(Math.sin(fe*.7+se)>-.55?1:.12),Xe=n(j.pos.x,j.pos.z);!(Xe>.1)&&j.goal&&(j.goal=w(j.pos,0,4)||w()),j.pos.y+=(Math.max(Xe,.02)+j.h+.3*Math.sin(fe*.8+se)+.08*vt-j.pos.y)*Math.min(1,G*4),j.vel.lengthSq()>1e-6&&(j.yaw=Math.atan2(-j.vel.x,-j.vel.z)),j.open=.22+1.02*(.5+.5*vt),A.pose(j.id,j.pos.x,j.pos.y,j.pos.z,j.yaw,.15*Math.sin(fe*1.7),.12,j.open,le)})}let R=A.of(Fa).map(G=>({id:G,pos:new te,yaw:0,from:new te,to:new te,t0:0,hold:0})),Q=null,D=h(8,18);function M(){o.getWorldDirection(m);let G=Hc.filter(({at:[j,se]})=>{let fe=j-o.position.x,le=se-o.position.z,Be=Math.hypot(fe,le);return Be>2&&Be<24&&(fe*m.x+le*m.z)/Be>.3});if(G.length){let{at:[j,se]}=G[Math.floor(s()*G.length)];return new te(j,Cs,se)}for(let j=0;j<24;j++){let se=u(3,16,1.1),fe=n(se.x,se.z);if(fe>-.25&&fe<.18)return se.y=Math.max(fe,Cs),se}return null}function z(G){let j=G||M();if(!j)return!1;let se=s()<.6?1:2;return Q={t0:d,dur:h(26,48),c:j,n:se},R.forEach((fe,le)=>{fe.from.set(j.x+h(-1,1),j.y+h(.9,1.4),j.z+h(-1,1)),fe.to.copy(fe.from),fe.t0=d,fe.hold=h(.6,2),fe.pos.copy(fe.from),le>=se&&A.away(fe.id)}),!0}function H(){if(!Q){!t&&d>=D&&!z()&&(D=d+10);return}let G=d-Q.t0;if(G>Q.dur){Q=null,R.forEach(j=>A.away(j.id)),D=d+h(14,40);return}R.forEach((j,se)=>{if(se>=Q.n)return;let fe=(d-j.t0)/.45;if(fe>=1&&d-j.t0>.45+j.hold){j.from.copy(j.pos);let Fe=Q.c;j.to.set(Fe.x+h(-2.2,2.2),0,Fe.z+h(-2.2,2.2)),j.to.y=Math.max(n(j.to.x,j.to.z),Cs)+h(.85,1.5),G>Q.dur-2&&(j.to.y+=6),j.t0=d,j.hold=h(.5,2.2)}let le=Pa(0,1,Math.min(1,fe));j.pos.lerpVectors(j.from,j.to,le),j.pos.y+=.02*Math.sin(d*7+se);let Be=j.to.clone().sub(j.from);if(Be.lengthSq()>1e-6){let Fe=Math.atan2(-Be.x,-Be.z);j.yaw+=Math.atan2(Math.sin(Fe-j.yaw),Math.cos(Fe-j.yaw))*.2}let xe=fe>0&&fe<1?Math.sin(fe*Math.PI):0;A.pose(j.id,j.pos.x,j.pos.y,j.pos.z,j.yaw,.12*Math.sin(d*2.1+se)*(1-xe),-.3*xe,1,Math.max(0,Math.min(1,G/.8,(Q.dur-G)/.8)))})}let W=vu({scene:e,camera:o,rand:s}),$=h(4,7),K=new ro,re=new Oe,O=new te(10,Cs+.4,0),J=(G,j)=>{let se=n(G,j);return se===0||se<-.2},ee=[0,1,2,3,4,5,6,7].map(G=>[7*Math.cos(G*Math.PI/4),7*Math.sin(G*Math.PI/4)]),ae=[10.75,15.08],Z=G=>J(G.x,G.z)&&Math.hypot(G.x-ae[0],G.z-ae[1])>20&&ee.every(([j,se])=>n(G.x+j,G.z+se)<.05),L=G=>[0,1,2,3,4,5,6,7].some(j=>{let se=j*Math.PI/4;return[11,16,21].some(fe=>n(G.x+Math.cos(se)*fe,G.z+Math.sin(se)*fe)>.05)});function F(){for(let G=0;G<80;G++){let j=new te(h(-40,62),Cs+.4,h(-38,48)),se=j.distanceTo(o.position);if(K.containsPoint(j)&&se>8&&se<O.distanceTo(o.position)+4&&Z(j)&&L(j))return j}for(let G=0;G<24;G++){let j=u(12,40,.8);if(Z(j))return j}return null}function Y(G){o.updateMatrixWorld(),re.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),K.setFromProjectionMatrix(re);let j=G||F();if(!j)return!1;let se=s()<.35?1:s()<.55?2:3,fe=[j];for(let le=1;le<se;le++)fe.push(s()<.45?fe[le-1]:F()||fe[le-1]);return W.school(fe)}let V=!1;function U(G){if(V=G,G)for(let j of[...W.fishes,...Object.values(W.parts).flat().map(se=>se.mesh)])j&&(j.visible=!1)}function P(G){V||(W.update(G),!W.active&&!t&&d>=$&&($=d+(Y()?h(12,22):2)))}let N=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,q=Array.from({length:5},()=>{let G=e3(N),j=new He(new Ar(.13,.21),G);return j.visible=!1,e.add(j),{l:j,m:G,st:null}}),ne=h(4,10);function ie(G){let j=q.find(Be=>!Be.st);if(!j)return;let se=h(0,Math.PI*2),fe=Na.r*Math.sqrt(s()),le=G||new te(Na.c.x+Math.cos(se)*fe,h(Na.y0,Na.y1),Na.c.z+Math.sin(se)*fe);j.st={t0:d,p0:le.clone(),fall:h(.55,.85),sway:h(.25,.5),per:h(1.3,2.2),ph:h(0,6),spin:h(2,5),drift:new Se(h(.15,.45),h(-.15,.15)),landed:-1},j.m.uniforms.uColor.value.set(s()<.6?"#7d9a3c":s()<.5?"#b7a640":"#a7863a"),j.l.visible=!0,j.l.position.copy(le)}function oe(){!t&&d>=ne&&(o.position.distanceTo(Na.c)<70&&ie(),ne=d+h(6,16)),q.forEach(G=>{let j=G.st;if(!j)return;let se=d-j.t0;if(j.landed<0){let fe=j.p0.y-j.fall*se,le=j.p0.x+j.drift.x*se+j.sway*Math.sin(se*6.283/j.per+j.ph),Be=j.p0.z+j.drift.y*se+j.sway*.6*Math.cos(se*6.283/j.per+j.ph),xe=n(le,Be)+.03;G.l.position.set(le,Math.max(fe,xe),Be),G.l.rotation.set(se*j.spin,se*j.spin*.7+j.ph,.9*Math.sin(se*6.283/j.per+j.ph)),fe<=xe&&(j.landed=d,G.l.rotation.set(-Math.PI/2+h(-.3,.3),0,h(0,6)))}else{let fe=(d-j.landed)/6;G.m.uniforms.uAlpha.value=1-Pa(.5,1,fe),fe>1&&(G.st=null,G.l.visible=!1,G.m.uniforms.uAlpha.value=1)}})}let ce=1.45;function ue(){let G=[],j=[],se=[],fe=[],le=[],Be=Ue=>new rt(Ue),xe=Be("#f3f4f2"),Fe=Be("#a4adb5"),Ze=Be("#e9bd3c"),vt=Be("#1c1c1c");function Xe(Ue,bt,no,Pt){return G.push(Ue[0],Ue[1],Ue[2]),j.push(bt.r,bt.g,bt.b),se.push(no),fe.push(Pt[0],Pt[1],Pt[2]),G.length/3-1}function en(Ue,bt,no,Pt,_t,xn,Ro=12,yn=10,Aa=0){let yi=G.length/3;for(let wn=0;wn<=yn;wn++){let ot=wn/yn*Math.PI,uo=Math.cos(ot),ir=Math.sin(ot);for(let fa=0;fa<=Ro;fa++){let ds=fa/Ro*Math.PI*2,ua=ir*Math.cos(ds),on=ir*Math.sin(ds),X2=typeof xn=="function"?xn(ua,on,uo):xn,LA=1-Aa*Math.max(0,-uo);Xe([ua*Pt*LA,bt+on*_t*LA,Ue+uo*no],X2,-9,[ua/Pt,on/_t,uo/no].map(($2,xy,Z2)=>$2/Math.hypot(...Z2)))}}for(let wn=0;wn<yn;wn++)for(let ot=0;ot<Ro;ot++){let uo=yi+wn*(Ro+1)+ot,ir=uo+Ro+1;le.push(uo,ir,uo+1,uo+1,ir,ir+1)}}en(0,0,.26,.062,.06,(Ue,bt)=>bt>.35&&Math.abs(Ue)<.85?Fe:xe,12,10,.45),en(.265,.04,.06,.042,.045,(Ue,bt,no)=>no>.2&&bt>.25&&Math.abs(Ue)>.55&&Math.abs(Ue)<.85?vt:xe,8,6),en(.345,.03,.05,.012,.016,Ze,6,5);{let Ue=G.length/3,bt=[0,1,0];Xe([0,.012,-.18],xe,-9,bt),Xe([-.065,.006,-.33],xe,-9,bt),Xe([.065,.006,-.33],xe,-9,bt),Xe([0,.006,-.315],xe,-9,bt),le.push(Ue,Ue+1,Ue+3,Ue,Ue+3,Ue+2)}let Ot=ce/2,Bo=.36,us=Ue=>Ue<Bo?.06+.04*Ue/Bo:.1-.62*(Ue-Bo),xi=Ue=>Ue<Bo?-.12+.005*Ue/Bo:-.115-.3*(Ue-Bo);for(let Ue of[1,-1]){let bt=G.length/3,no=14;for(let Pt=0;Pt<=no;Pt++){let _t=.05+(Ot-.05)*Pt/no,xn=us(_t),Ro=xi(_t),yn=Math.max(0,(_t-(Ot-.16))/.16),Aa=Ro+(xn-Ro)*Math.pow(yn,1.5)*.92;Xe([Ue*_t,.03,xn],xe,Ue*_t,[0,1,0]),Xe([Ue*_t,.03,Aa],xe,Ue*_t,[0,1,0])}for(let Pt=0;Pt<no;Pt++){let _t=bt+2*Pt;le.push(_t,_t+1,_t+2,_t+1,_t+3,_t+2)}}for(let Ue=0;Ue<le.length;Ue+=3){let[bt,no,Pt]=[le[Ue],le[Ue+1],le[Ue+2]];if(se[bt]===-9)continue;let _t=G[no*3]-G[bt*3],xn=G[no*3+2]-G[bt*3+2],Ro=G[Pt*3]-G[bt*3],yn=G[Pt*3+2]-G[bt*3+2];xn*Ro-_t*yn<0&&(le[Ue+1]=Pt,le[Ue+2]=no)}let tn=new ct;return tn.setAttribute("position",new $e(G,3)),tn.setAttribute("color",new $e(j,3)),tn.setAttribute("span",new $e(se,1)),tn.setAttribute("normal",new $e(fe,3)),tn.setIndex(le),tn.boundingSphere=new io(new te,1),tn}let we=`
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
    }`,pe=ue(),ye=5,ge=new Lt({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new te(.84,.24,.485).normalize()}},vertexShader:we,fragmentShader:ve,side:nt,fog:!1}),Qe=new Co;Qe.visible=!1,e.add(Qe);let ze=Array.from({length:ye},()=>{let G=ge.clone(),j=new He(pe,G);return j.frustumCulled=!1,Qe.add(j),{g:j,m:G,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:s()*6.28}}),Le=null,ht=h(6,12),jt=new te,Bt=new te,Ee=new te,Ke=new te,Je=new te,Ye=new te,X=new Oe,me=new te(0,1,0),be=new Jt,Pe=new te(0,0,1);function Te(){o.getWorldDirection(m),m.y=0,m.lengthSq()<1e-6&&m.set(0,0,-1),m.normalize();let G=Nc.clone().sub(o.position).setY(0);G.lengthSq()<1&&G.copy(m),G.normalize();let j=new te(-G.z,0,G.x),se=Nc.clone().addScaledVector(G,h(80,110)).addScaledVector(j,h(-5,15)).setY(0),fe=s()<.35,le=Nc.clone().addScaledVector(j,fe?h(2,16):h(24,34)).addScaledVector(G,h(-8,8)).setY(0),Be=2+Math.floor(s()*(ye-2)),xe=se.distanceTo(le),Fe=j.clone().multiplyScalar(.12).addScaledVector(G,-1).normalize(),Ze=h(3.4,4.4),vt=h(5,9);Le={t0:d,n:Be,from:se,mid:le,L1:xe,on:Fe,speed:Ze,hold:vt,h0:h(12,16),h1:h(9,13),dur:vt+3+(xe+60)/Ze},ze.forEach((Xe,en)=>{Xe.g.visible=en<Be,Xe.r=h(5,10),Xe.w=(s()<.75?1:-1)*h(6.5,8.5)/Xe.r,Xe.ph=h(0,6.28),Xe.y=h(-2,2),Xe.bout=d+h(0,6),Xe.boutLen=h(1.6,3.2),Xe.off=[h(-6,6),h(-6,6)]}),Qe.visible=!0}function wt(G,j,se){let fe=j-Le.hold,le=.3*j+(fe<=0?0:fe<6?Le.speed*fe*fe/12:Le.speed*(fe-3)),Be=le<Le.L1?Le.from.clone().lerp(Le.mid,le/Le.L1):Le.mid.clone().addScaledVector(Le.on,le-Le.L1),xe=Math.min(1,le/Le.L1),Fe=Le.h0+(Le.h1-Le.h0)*xe*xe*(3-2*xe),Ze=G.ph+G.w*j;return se.set(Be.x+G.off[0]+G.r*Math.cos(Ze),Fe+G.y+.8*Math.sin(j*.4+G.ph),Be.z+G.off[1]+G.r*Math.sin(Ze))}function it(){if(!Le)if(!t&&d>=ht)Te();else return;let G=d-Le.t0;if(G>Le.dur){Le=null,Qe.visible=!1,ht=d+h(25,50);return}for(let j=0;j<Le.n;j++){let se=ze[j];wt(se,G,se.g.position),wt(se,G-.1,jt),wt(se,G+.1,Bt),Ye.subVectors(Bt,jt).multiplyScalar(5),Ee.copy(Bt).add(jt).addScaledVector(se.g.position,-2).multiplyScalar(100),X.lookAt(Ye,Je,me),se.g.quaternion.setFromRotationMatrix(X),Ke.setFromMatrixColumn(X,0),se.g.quaternion.multiply(be.setFromAxisAngle(Pe,-Math.atan2(Ee.dot(Ke),9.8))),se.g.scale.setScalar(Math.min(1.5,Math.max(1,se.g.position.distanceTo(o.position)/90))),d>se.bout+se.boutLen&&(se.bout=d+h(3,9),se.boutLen=h(1.4,3));let fe=Pa(se.bout,se.bout+.3,d)*(1-Pa(se.bout+se.boutLen-.3,se.bout+se.boutLen,d)),le=(d-se.bout)*2.6*6.283+se.flapPh,Be=Math.sin(le);se.m.uniforms.uArm.value=.13+.03*Math.sin(d*.7+j)+fe*.48*Be,se.m.uniforms.uHand.value=-.22+fe*(.3*Math.sin(le-.7)-.05)}}for(let G of[A.mesh,A.wings])G.userData.soon=!0;function Ht(G){W.setRipples(G)}let At=null,tt=!1;function It(){let G=o.position,j=(!t||tt)&&!V&&G.x>6&&G.x<39&&G.y<9&&Math.abs(G.z)<18;if(!At&&j){let se=Ru(361),fe=[];for(let Be=0;Be<(a?44:92);Be++){let xe=12+17*se(),Fe=15*se()-8,Ze=n(xe,Fe);Ze>.2&&fe.push(xe,Ze+.33,Fe)}if(!fe.length)return;let le=new ct;le.setAttribute("position",new $e(fe,3)),le.computeBoundingSphere(),le.boundingSphere.radius+=2.5,At=new xf(le,new Lt({uniforms:{seconds:{value:d}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),At.name="meadow_seeds",e.add(At)}At&&(At.visible=j,At.material.uniforms.seconds.value=d)}function Nt(G){A.held||(A.clock.value=d%512,_(G),k(),H(),A.show())}function oo(G){t||(d+=G),It(),Nt(G),P(t?0:G),oe(),it()}function Ae(G,j){G==="seeds"?(tt=!0,It()):G==="butterflies"?v(j&&new te(...j)):G==="bees"?T=!0:G==="settle"?l.forEach((se,fe)=>{let le=p.filter(Be=>Be[3]>1)[fe*9+3];le&&(E=!0,se.goal=new te(...le),se.pos.set(le[0],le[1]+.012,le[2]),se.yaw=fe*2.1,B(se,le),se.sat=.001,se.stay=1e6,se.pos.y=le[1])}):G==="dragonflies"?z(j&&new te(...j)):G==="fish"?Y(j&&new te(...j)):G==="leaf"?ie(j&&new te(...j)):G==="flock"&&Te()}function Ve(G){d+=G,It(),Nt(G),P(G),oe(),it()}return{update:oo,show:Ae,step:Ve,setRipples:Ht,setQuiet:U,setKeepOut(G){I=G},setPerches(G){p=G},insects:A,get t(){return d},leap:W,parts:{flies:l,darters:R,bees:b,fish:W.fish,leaves:q,flock:Qe}}}var Du=`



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
`;function Ji(e,o){let[n,t]=o.transition,a=Math.max(0,Math.min(1,(e-n)/(t-n)));return e*(1-o.reduction*a*a*(3-2*a))}function t3(e,o,n){let t=n.originalGround,a=Math.max(0,Math.min(t.N-1,(e-t.x0)/t.cw-.5)),r=Math.max(0,Math.min(t.N-1,(o-t.z0)/t.ch-.5)),c=Math.min(t.N-2,Math.floor(a)),s=Math.min(t.N-2,Math.floor(r)),h=a-c,d=r-s,m=t.h[s*t.N+c],f=t.h[s*t.N+c+1],u=t.h[(s+1)*t.N+c],A=t.h[(s+1)*t.N+c+1];return(m+(f-m)*h)*(1-d)+(u+(A-u)*h)*d}function Tu(e,o,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[r,c]of Object.entries(n.offsets)){let s=e.getObjectByName(r);if(!s)throw Error("Missing grounded landmark: "+r);let h=new o.Vector3(0,c,0);if(s.parent){let d=s.parent.matrixWorld.clone().invert();h.applyMatrix3(new o.Matrix3().setFromMatrix4(d))}s.position.add(h)}e.updateMatrixWorld(!0);let t=e.getObjectByName("WEB_island");if(!t)throw Error("Missing island");let a=new o.Vector3;t.traverse(r=>{if(!r.isMesh)return;let c=r.material.name==="WEB_island_mat",s=r.matrixWorld.clone().invert(),h=r.geometry.attributes.position;for(let d=0;d<h.count;d++){if(a.fromBufferAttribute(h,d).applyMatrix4(r.matrixWorld),c)a.y=Ji(a.y,n);else{let m=t3(a.x,a.z,n);a.y+=Ji(m,n)-m}a.applyMatrix4(s),h.setXYZ(d,a.x,a.y,a.z)}h.needsUpdate=!0,c&&r.geometry.computeVertexNormals(),r.geometry.computeBoundingBox(),r.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function _u(){let e=document.createElement("canvas");e.width=e.height=1152;let o=e.getContext("2d");o.scale(1.5,1.5);let n=366,t=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function a(s,h,d,m,f,u){o.beginPath(),o.moveTo(s,h),o.lineTo(d,m),o.lineWidth=f,o.strokeStyle=u,o.stroke()}function r(s,h,d,m,f){let u=Math.hypot(d-s,m-h),A=(t()-.5)*f*.79;o.save(),o.translate(s,h),o.rotate(Math.atan2(m-h,d-s));let l=g=>A*4*g*(1-g),p=47+t()*24;for(let g of[-1,1]){let I=g<0?1.21:.85,w=f*(.84+.26*t()),x=v=>w*Math.pow(Math.sin(Math.PI*Math.pow(v,.86)),.74)*(1.14-.28*v);o.beginPath(),o.moveTo(0,0);for(let v=1;v<=20;v++){let i=v/20;o.lineTo(i*u,l(i)+g*x(i)*(v%2?.95+t()*.05:1))}o.quadraticCurveTo(u*.5,A*2,-1,0);let E=o.createLinearGradient(0,0,u,0),y=(v,i,B)=>"rgb("+p*I*v+","+p*I*i+","+p*I*B+")";E.addColorStop(0,y(1.34,1.96,1.05)),E.addColorStop(.56,y(1.9,2.36,1.09)),E.addColorStop(1,y(2.55,2.78,1.23)),o.fillStyle=E,o.fill(),o.save(),o.clip();for(let v=0;v<17;v++){let i=t()*.8,B=g*f*t()*.8;a(i*u,l(i)+B,(i+.25)*u,l(i+.25)+B+g*f*.4,.8+t()*5,v%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let v=1;v<5;v++){let i=v*.15;o.beginPath(),o.moveTo(i*u,l(i)),o.quadraticCurveTo((i+.073)*u,l(i)+g*x(i)*.65,(i+.26)*u,l(i+.26)+g*x(i+.26)),o.lineWidth=.93,o.strokeStyle=g>0?"#9cb85699":"#e1df8899",o.stroke()}o.restore()}o.beginPath(),o.moveTo(-1,0),o.quadraticCurveTo(u*.5,A*2,u*.88,l(.88)),o.strokeStyle="#c6ca6b",o.lineWidth=1.65,o.stroke(),o.restore()}for(let s=0;s<16;s++){o.save(),o.translate(s%4*192,Math.floor(s/4)*192);let h=(t()-.5)*29,d=s%3===0?2:3,m=f=>96+h*Math.sin((186-f)*.018);for(let f=186;f>83;f-=4)a(m(f),f,m(f-4),f-4,2.9,"#826533");for(let f=0;f<d;f++)for(let u of f%2?[1,-1]:[-1,1]){let A=f/(d-1),l=166-66*A-t()*12,p=(1-.24*A)*(.86+.22*t());r(m(l),l,96+u*84*p,l-(18+26*t()+24*A)*p,(17+7*t())*(1-.16*A))}r(m(88),88,70+t()*52,6+t()*12,17+t()*7),o.restore()}let c=new Ci(e);return c.anisotropy=2,c.flipY=!1,c.colorSpace=bo,c.userData.bled=!0,c}var mo=512,o3={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},n3=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],zu=e=>e-mo*Math.round(e/mo);function r3(e,o){let{ground:n,tones:t,knots:a,cracks:r,worn:c=0,bare:s}=o3[o],h=756,d=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296,m=(A,l)=>A+(l-A)*d(),f=(A,l)=>{let p=l;for(let[g,I,w]of a){let x=zu(A-g)/(w*3.4),E=zu(l-I);p+=Math.sign(E||1)*w*1.05*Math.exp(-x*x)*Math.exp(-Math.abs(E)/(w*1.7))}return p},u=(A,l,p)=>{for(let g of[-mo,0,mo])for(let I of[-mo,0,mo])if(!(A.every(([w,x])=>w+g<-20||x+I<-20)||A.every(([w])=>w+g>mo+20)||A.every(([,w])=>w+I>mo+20))){e.beginPath(),A.forEach(([w,x],E)=>e.lineTo(w+g,x+I-l(E)/2));for(let w=A.length-1;w>=0;w--)e.lineTo(A[w][0]+g,A[w][1]+I+l(w)/2*p);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,mo,mo);for(let[A,l,p,g,I,w]of n3)for(let x=0;x<A;x++){let E=d()*mo,y=d()*mo,v=m(l,p),i=m(g,I),B=(d()-.5)*5,C=9;e.fillStyle=`rgba(${t[Math.floor(d()*t.length)]},${(w*m(.55,1)).toFixed(2)})`,u(Array.from({length:C+1},(b,S)=>{let k=E+(S/C-.5)*v;return[k,f(k,y+B*(S/C-.5))]}),b=>i*Math.sin(Math.PI*(.06+.88*b/C))**.6,1)}for(let A=0;A<c;A++){let l=d()*mo,p=d()*mo,g=m(40,120),I=m(3,14);for(let w=0;w<26;w++){let x=d()+d()-1,E=d()+d()-1,y=m(10,62)*(1-.5*Math.abs(E)),v=m(.5,1.7),i=l+x*g,B=p+E*I;e.fillStyle=`rgba(${s[Math.floor(d()*s.length)]},${m(.35,.8).toFixed(2)})`,u(Array.from({length:6},(C,b)=>[i+(b/5-.5)*y,B+(d()-.5)*.7]),C=>v*Math.sin(Math.PI*(.08+.84*C/5)),1)}}for(let[A,l,p]of a)for(let g=5;g>0;g--)e.fillStyle=g>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(A+g*.4,l,p*g*.22,p*g*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[A,l,p]of r){let g=0,I=26,w=Array.from({length:I+1},(E,y)=>{let v=A+(y/I-.5)*p;return d()<.34&&(g+=(d()-.5)*3.4),[v,f(v,l+g+(y/I-.5)*9)]}),x=w.map((E,y)=>Math.max(.35,Math.sin(Math.PI*y/I)*m(.8,2.5)));u(w,E=>x[E],1)}}var Pc={};function Lu(e){if(Pc[e])return Pc[e];let o=document.createElement("canvas");o.width=o.height=mo,r3(o.getContext("2d"),e);let n=Pc[e]=new Ci(o);return n.name="painted "+e,n.wrapS=n.wrapT=qA,n.colorSpace=bo,n}var Gc={full:-.095,phone:-.14},Fu=`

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
`;var{sin:Qt,cos:In,PI:Qs,min:Rs,max:Zi,abs:a3,exp:e0,hypot:s3}=Math,Wr=Qs*2,Oc=(e,o,n)=>e+(o-e)*n,$i=(e,o,n)=>{let t=Rs(1,Zi(0,(n-e)/(o-e)));return t*t*(3-2*t)},Wc=e=>e-Wr*Math.round(e/Wr),Hu=0,Nu=1,Xi=2,Ss=8,Ms=9,Uc=10,Wo=an.log.len/2,i3=[[-1.02,.07,.4],[.1,.026,.26],[.92,.04,.34],[-2.12,.05,.36]],Ga={x:-.21,long:.22,wide:.56},Oo={x:-.43,a:.98,r:.044,out:.036},c3=(e,o)=>e0(-(((e-Ga.x)/Ga.long)**4)-(o/Ga.wide)**4);function Bn(e,o){o=Wc(o);let n=Zi(0,e),t=Rs(Wo-e,Wo+e),a=Zi(0,-In(o)),r=c3(e,o),c=an.log.r+.01*n+.055*n*n+.026*a*a-.01*$i(-.35,-.72,e);for(let[h,d,m]of i3)c+=d*$i(.2,.76,e)**1.35*e0(-((Wc(o-h)/m)**2));c+=.011*In(o-.8)*(1-2.1*(e/Wo)**2),c+=(1-r)*(.0048*Qt(3*o+1.3+e*2.1)+.0036*Qt(5*o-e*3.4)+.0042*Qt(11*o+1.8*Qt(e*5.1+o)+e*2.3)*(.55+.45*Qt(e*6.3+o*3)))-.0065*r;let s=s3((e-Oo.x)*.9,Wc(o-Oo.a)*an.log.r)/.1;return c+=.03*e0(-s*s),c-.009*$i(.022,0,t)}var l3=[[-.345,-1.02,.15,.46,.026],[-.455,-1.6,.12,.36,.021],[-.25,-1.62,.095,.34,.019],[-.69,1.05,.034,.52,.017],[-.685,-1.4,.036,.55,.018],[-.515,1.62,.105,.3,.021],[-.35,1.8,.08,.22,.015],[.638,-.42,.078,.5,.024],[.628,-1.35,.082,.4,.021]];function Pu(e,o,n){let t=n?38:8,a=n?64:16;e.id=0,e.net(t,a,(r,c)=>{let s=2*c-1,h=Wo*(n?Math.sign(s)*(1-(1-a3(s))**1.25):s),d=Qs-r*Wr;e.put(o(h,d,Bn(h,d)),h,d,Hu)});for(let r of[-1,1])e.id=r<0?0:1,e.net(n?3:1,n?64:16,(c,s)=>{let h=c*Wr*r-Qs,d=Bn(r*Wo,h)*s;e.put(o(r*(Wo+.003*(1-s*s)),h,d),s,h,Nu)});{let r=n?16:6,c=Bn(Oo.x,Oo.a)-.04,s=new te(...o(Oo.x,Oo.a,c)),h=new te(...o(Oo.x-.03,Oo.a-.1,c+.1)).sub(s).normalize(),d=.04+Oo.out;e.id=2,e.turned(s.toArray(),h.toArray(),[[0,.062],[.03,.056],[.046,.05],[.06,.047],[d-.005,Oo.r],[d,Oo.r-.004]],Hu,r,u=>1+.05*Qt(3*u+1)+.03*Qt(5*u)),e.id=3;let[m,f]=A3(h);e.net(n?2:1,r,(u,A)=>{let l=u*Wr,p=(Oo.r-.004)*A*(1+.05*Qt(3*l+1)+.03*Qt(5*l)),g=s.clone().addScaledVector(h,d+.002*(1-A)).addScaledVector(m,In(l)*p).addScaledVector(f,Qt(l)*p);e.put(g.toArray(),A,l,Nu+.5)})}n&&l3.forEach(([r,c,s,h,d],m)=>{e.id=m;let f=5,u=20,A=g=>1+.13*Qt(3*g+m*2.1)+.09*Qt(5*g+m)+.05*Qt(8*g+m*1.7),l=(g,I)=>{let w=I*A(g),x=Zi(-Wo+.004,Rs(Wo-.004,r+s*w*In(g))),E=c+h*w*Qt(g),y=d*(1-I**2.4)*(.8+.12*Qt(x*61+m)+.12*Qt(E*15+x*23))-.004*I**4;return[x,E,y]};e.net(f,u,(g,I)=>{let[w,x,E]=l(-g*Wr,I);e.put(o(w,x,Bn(w,x)+E),1-I,co(m*7.7+g*u),Xi)});let p=Math.round(20+200*s);for(let g=0;g<p;g++){let I=(g+.6*co(g+m*31))/p*Wr,w=.72+.26*co(g*3.1+m),[x,E,y]=l(I,w),v=Bn(x,E)+y,i=.013+.014*co(g*5.3+m*3),B=.0034+.0022*co(g*9.1),C=new te(...o(x,E,v-.002)),b=new te(...o(x,E,v+.01)).sub(C).normalize(),S=new te(...o(x+.012*In(I),E+.05*Qt(I),v)).sub(C).normalize(),k=b.clone().cross(S).normalize(),T=C.clone().addScaledVector(S,i*.78).addScaledVector(b,i*.55);T.y-=i*.3;let _=e.count;e.put(C.clone().addScaledVector(k,B).toArray(),.3,co(g),Xi+.5),e.put(C.clone().addScaledVector(k,-B).toArray(),.3,co(g),Xi+.5),e.put(T.toArray(),.95,co(g),Xi+.5),e.index.push(_,_+1,_+2)}})}var A3=e=>{let o=new te(0,0,1).addScaledVector(e,-e.z).normalize();return[o,new te().crossVectors(e,o)]};function Gu(e,o,n){for(let a=0;a<7;a++){let r=-.55+2.7*(a/6)+.2*(co(a)-.5),c=.13+.08*co(a*3+1),s=.15+.07*co(a*5+2),h=[In(r),Qt(r)],d=10,m=u=>{let A=o[0]+h[0]*c*u,l=o[1]+h[1]*c*u;return new te(A,n(o[0],o[1])-.01+s*(1.62*u-1.02*u*u),l)};e.id=a;let f=new te(-h[1],0,h[0]);for(let u of[-1,1])for(let A=1;A<=d;A++){let l=.1+.88*A/d,p=m(l),g=m(Rs(1,l+.085)).sub(p),I=.056*Qt(Qs*Rs(1,.18+.82*l))**.7+.004,w=e.count,x=p.clone().addScaledVector(f,u*I).addScaledVector(g,.9);x.y-=I*.3;let E=.5+.5*co(A+a*11);e.put(p.toArray(),l,E*.55,Ms),e.put(p.clone().add(g).toArray(),l,E*.7,Ms),e.put(x.toArray(),l,E,Ms),u<0?e.index.push(w,w+1,w+2):e.index.push(w+1,w,w+2)}}}function Ou(e,o,n){o.forEach(([t,a,r,c,s,h],d)=>{for(let m=0;m<h;m++){let f=v=>co(d*17.3+m*5.9+v),u=t+.05*(f(1)-.5),A=a+.05*(f(2)-.5),l=Math.atan2(c,r)+2.3*(f(3)-.5),p=s*1.3*(.5+.62*f(4)),g=p*(.22+.55*f(5)),I=.0044+.0034*f(6),w=l+1.57+.8*(f(7)-.5),x=n(u,A)-.008,E=e.count,y=(v,i,B,C)=>e.put([u+In(l)*g*v+In(w)*I*B*C,x+p*i,A+Qt(l)*g*v+Qt(w)*I*B*C],i,f(8),Uc);e.id=d+m;for(let[v,i,B]of[[0,0,1],[.19,.5,1.05],[.62,.84,.72]])for(let C of[-1,1])y(v,i,B,C);y(1,1-.12*f(9),0,1),e.index.push(E,E+1,E+2,E+1,E+3,E+2,E+2,E+3,E+4,E+3,E+5,E+4,E+4,E+5,E+6)}})}function Wu(e,o,n){let t=new te(-Qt(o.rod.az),0,In(o.rod.az)),a=n?8:4;o.rests.forEach((r,c)=>{let s=new te(r.f,r.g+r.h,r.r),h=c?[-.055,.035]:[-.02,.03],d=r.h+.1,m=c?1:1.25,f=n?c?9:5:2,u=Array.from({length:f+1},(l,p)=>{let g=p/f,I=1-g,w=Qt(Qs*g)*d*.03;return[s.x+h[0]*I+w*Qt(g*6+c*2),s.y-.01-d*I,s.z+h[1]*I+w*In(g*5+c)]}),A=l=>1+(n?.16*e0(-(((l-.46)/.05)**2))+.22*$i(.86,1,l):0);e.id=10+c,e.cord(u,l=>Oc(.0148,.0112,l)*A(l),Ss,a);for(let[l,p,g]of[[-1,c?.105:.058,1],[1,c?.072:.074,1.12]]){let I=[[0,-.024],[.011,-.014],[.0205,.004],[.026,.4*p],[.03+.012*p*8,p]].map(([E,y])=>{let v=s.clone().addScaledVector(t,l*E*g*m);return v.y+=y,v.toArray()});e.id=12+c*2+(l>0?1:0),e.cord(n?I:[I[0],I[2],I[4]],E=>Oc(.0104,.0064,E),Ss,a);let w=new te(...I[4]),x=w.clone().sub(new te(...I[3])).normalize();n&&e.turned(w.toArray(),x.toArray(),[[-5e-4,.0066],[.0012,.005],[.0016,1e-4]],Ss+.5,a)}if(c&&n){let p=new te(...u[5]);e.id=17,e.cord([p.toArray(),[p.x-.012,p.y+.013,p.z-.016],[p.x-.02,p.y+.03,p.z-.025]],g=>Oc(.0075,.005,g),Ss,6),e.turned([p.x-.02,p.y+.03,p.z-.025],[-.3,.85,-.4],[[-5e-4,.0052],[.001,.004],[.0013,1e-4]],Ss+.5,6)}})}var Uu=`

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
      float ragged = cwNoise(q * vec2(16., 40.) + 5.), dx = (x - (${Ga.x.toFixed(3)})) / ${Ga.long.toFixed(3)}, da = a / ${Ga.wide.toFixed(3)};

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
`;var{sin:xr,cos:qc,tan:f3,max:Yc,min:Vc,abs:Kc,hypot:u3,atan2:d3}=Math,h3=(e,o,n)=>{let t=Vc(1,Yc(0,(n-e)/(o-e)));return t*t*(3-2*t)},lo={from:-.103,wide:.62,down:.255,turn:1.42,half:2.07},qu=(e,o)=>{let n=0;for(let t of[-.034,0,.034])for(let a of[-.15,0,.15])n=Yc(n,Bn(e+t,o+a)-.1*Kc(t)-.012*Kc(a));return n};function jc(e,o,n){let t=(n-.5)*2*lo.half+.03*qc(o*9),a=Kc(t),r=Math.sign(t),c=lo.from+lo.wide*o+.012*xr(n*5.2+o*3)*(1-.4*o),s=Vc(o,1-o)<.004||Vc(n,1-n)<.004?-.0055:0,h=o*6.2832,d=r>0?1.1:3.4,m=h3(.75,1.95,a),f=(.0022+.0165*m)*(.62*xr(h*3.35+d+.7*xr(h*1.3+d))+.38*xr(h*6.2+d*2+1.1*n)),u=.0046*xr(h*1.6+t*2.1)*xr(h*.9-t*1.7+1),A=.0105+.0125*m+f+u+s,l,p;if(a<=lo.turn){let g=qu(c,t)+A;l=g*xr(t),p=g*qc(t)}else{let g=qu(c,r*lo.turn),I=(a-lo.turn)*lo.down;l=r*g*xr(lo.turn)+r*A*(1+.5*m)+r*.05*I*I,p=g*qc(lo.turn)-I;let w=d3(l,p),x=Bn(c,w)+.005+Yc(0,A*.5),E=u3(l,p);E<x&&(l*=x/E,p>0&&(p*=x/E))}return he(l,p+e.axisY+c*f3(e.pitch),c)}var m3=he(.8,.55,.24).normalize(),Vu=e=>{let o=e.dot(m3)*.5+.5;return .56+.78*o*o*(3-2*o)},{sin:po,cos:Lo,PI:Ku}=Math,Jc=24,p3=5.5/Jc;function g3({net:e,log:o}){let n=he(Lo(e.up),po(e.up),0),t=he(0,po(o.pitch),Lo(o.pitch));t.addScaledVector(n,-t.dot(n)).normalize();let a=he(e.butt.f,e.butt.y,e.butt.r),r=s=>a.clone().addScaledVector(n,s),c=e.hoop*.5;return{axis:n,across:t,normal:n.clone().cross(t),on:r,r:c,center:r(e.handle+c)}}var v3=.33;function ks({axis:e,across:o,center:n,r:t},a,r){r=Math.max(0,r);let c=he(e.x,0,e.z).normalize(),s=Math.min(1,r*1.25),h=e.clone().lerp(c,s*s*(3-2*s)),d=t*(1-.1*r)*Math.sqrt(1-.972*r**3.2),m=n.clone().addScaledVector(h,d*Lo(a)).addScaledVector(o,d*po(a));return m.y-=v3*r**.92+.01*po(3*a+1)*r,m}function Yu(e,o){let n=g3(o),{axis:t,across:a,normal:r,on:c,r:s,center:h}=n,{handle:d}=o.net,m=[.31,.56,.83],f=p=>.0065*po(Ku*p)*po(3.1*p+.6),u=p=>{let g=po(p*127.1)*43758.5453;return g-Math.floor(g)};e.grid(10,21,(p,g)=>{let I=lt*p,w=Math.round(p*10)%10,x=m.reduce((B,C,b)=>B+.0032*Math.exp(-(((g-C)/.03)**2))*(.45+.55*Lo(I-b*2.2)),0),E=.0162-.0038*g+x,y=c((d+.02)*g).addScaledVector(a,E*Lo(I)+f(g)).addScaledVector(r,E*po(I)),v=.5*u(w*7.3)+.3*u(w*3.1+Math.floor(g*5+w*.37))+.2*u(w+Math.floor(g*13)*1.7),i=m.reduce((B,C,b)=>B+Math.exp(-(((g-C)/.022)**2))*Math.max(0,Lo(I-b*2.2))**3,0);e.point(y,11039807,(.74+.46*v)*(1-.52*Math.min(1,i))*(.86+.16*Math.min(1,Math.abs(g-.42)*3))*Vu(a.clone().multiplyScalar(Lo(I)).addScaledVector(r,po(I))))}),e.tube(c(-.004),c(.225),.0205,.019,6241831,12),e.tube(c(-.01),c(.004),.017,.0215,12159566,12);for(let p=0;p<5;p++)e.tube(c(.226+p*.0052),c(.2312+p*.0052),.0198,.0198,p%2?13214052:14333564,10,!1);for(let p of[-1,1])e.tube(c(d-.125).addScaledVector(a,p*.012),c(d+.012).addScaledVector(a,p*.026),.0085,.0115,11040069,8);for(let p=0;p<9;p++)e.tube(c(d-.108+p*.006),c(d-.1022+p*.006),.0225,.0228,p%2?13214052:14663044,10,!1);e.grid(48,8,(p,g)=>{let I=lt*g,w=-lt*p,x=s+.0125*Lo(w),E=h.clone().addScaledVector(t,x*Lo(I)).addScaledVector(a,x*po(I)).addScaledVector(r,.0125*po(w)),y=.5+.5*po(w*2+.7),v=u(Math.round(p*8)*5.1+Math.floor(g*9+p*3));e.point(E,11369029,(.76+.22*y+.2*v)*Vu(t.clone().multiplyScalar(Lo(w)*Lo(I)).addScaledVector(a,Lo(w)*po(I)).addScaledVector(r,po(w))))});let A=12;for(let p of[-1,1])for(let g=0;g<Jc;g++)e.grid(A,1,(I,w,x,E)=>{let y=lt*(g/Jc+p*p3*w),v=ks(n,y,w),i=ks(n,y+p*.04,Math.min(1,w+.02)).sub(ks(n,y,w-.02)).normalize(),B=he(v.x-h.x,.15,v.z-h.z).normalize(),C=i.clone().cross(B).normalize();v.addScaledVector(C,(I-.5)*.0044).addScaledVector(B,p*.001),E===0&&v.lerp(h.clone().addScaledVector(t,s*Lo(y)).addScaledVector(a,s*po(y)),.8),e.point(v,p>0?13216626:11242071,1-.34*w)},g%2?!1:[1,5]);let l=ks(n,0,1).add(ks(n,Ku,1)).multiplyScalar(.5);e.blob(l.x,l.y+.004,l.z,.046,.008,.046,11769184,0,8)}var{sin:Mo,cos:ln}=Math,Ds=-.23,ju=11102266,Ur=13933150,x3=6109732,On=14265176,y3=7027234;function Ju(e,o,n,t){let a=o.yaw+.27,r=o.f+.012,c=o.r-.095,s=n(r,c),h=(l,p,g)=>{let I=l*ln(a)-g*Mo(a),w=l*Mo(a)+g*ln(a);return he(r+I,s+p+I*Math.tan(o.tiltF)+w*Math.tan(o.tiltR),c+w)},d=(l,p)=>{let g=e.mark().vertex;p();for(let I=g;I<e.mark().vertex;I++)t[I]=[-1,l]},m=0;function f(l,p,g,I,w,x,E,{tilt:y=0,coat:v=null,far:i=!0}={}){let B=[],C=[I,w,x],b=C.indexOf(Math.max(I,w,x));v===null&&m++;for(let S of[-.5,.5])for(let k of[-.5,.5])for(let T of[-.5,.5])B.push(h(l+S*I*ln(y)-k*w*Mo(y),p+k*w*ln(y)+S*I*Mo(y),g+T*x));for(let[S,k,T,_,R]of[[0,1,2,3,.86],[6,7,4,5,1],[0,2,4,6,.9],[1,5,3,7,1.03],[2,3,6,7,1.12],[4,5,0,1,.66]])e.face(...[S,k,T,_].map(Q=>{let D=e.point(B[Q],E,R),M=[Q&4?.5:-.5,Q&2?.5:-.5,Q&1?.5:-.5].map((z,H)=>z*C[H]);return t[D]=v===null?[M[b]-20-m*.37%5,M[0]+M[1]+M[2]-M[b]+m*.119]:[-1,v],D}),i)}let u=(l,p)=>[.176-Mo(Ds)*l+ln(Ds)*p,.216+ln(Ds)*l+Mo(Ds)*p],A=(l,p,g,I,w,x,E,y)=>f(...u(l,p),g,w,I,x,E,{tilt:Ds,...y});f(0,.012,0,.3,.02,.508,x3),f(0,.15,0,.284,.01,.49,8015665);for(let l of[-1,1]){for(let p=0;p<2;p++)f(.151*l,.054+p*.1075,0,.02,.1055,.506,[10247989,ju][p]);f(0,.1075,.256*l,.29,.213,.02,10641976),f(.151*l,.2195,0,.027,.011,.536,Ur),f(0,.2195,.2565*l,.276,.011,.024,Ur);for(let p of[-1,1])for(let g=0;g<6;g++){let I=.0205+g*.0352;g%2?f(.1555*p,I,.2565*l,.0125,.0335,.0205,8145963,{far:!1}):f(.151*p,I,.261*l,.0208,.0335,.0125,8868911,{far:!1})}for(let p of[-1,1])d(2,()=>{f(.147*p,.0195,.2675*l,.034,.037,.003,On,{coat:2,far:!1}),f(.1625*p,.0195,.252*l,.003,.037,.034,On,{coat:2,far:!1})});f(.1625,.196,.165*l,.003,.036,.052,On,{coat:2,far:!1}),d(2,()=>e.tube(h(.1665,.2205,.165*l-.028),h(.1665,.2205,.165*l+.028),.0062,.0062,On,8))}A(.15,0,0,.262,.014,.492,ju);for(let l of[-1,1]){A(.15,0,.2555*l,.3,.03,.025,Ur);for(let p of[.014,.286])A(p,.0165,.2505*l,.034,.003,.039,On,{coat:2,far:!1})}A(.0115,0,0,.023,.03,.488,Ur),A(.2885,0,0,.023,.03,.488,Ur),d(3,()=>e.grid(12,6,(l,p)=>{let g=-l*lt,I=(p-.5)*.172,w=.0105+.03*Mo(Math.PI*p)**.55,x=.0062+.003*Mo(Math.PI*p)**2,[E,y]=u(.158+1.5*x*ln(g),w+x*Mo(g));e.point(h(E,y,I),y3,.92+.22*Mo(g))}));for(let l of[-1,1])A(.158,.01,.086*l,.03,.006,.024,On,{coat:2,far:!1});f(-.163,.186,0,.004,.046,.04,On,{coat:2}),d(2,()=>{e.tube(h(-.166,.176,0),h(-.173,.176,0),.0072,.006,On,8)}),A(.3,-.006,0,.026,.004,.034,On,{coat:2,far:!1}),f(-.012,.186,.018,.276,.062,.01,Ur),f(-.02,.18,.136,.01,.05,.226,Ur);for(let[l,p,g,I]of[[-.058,-.158,6261384,12946e3],[.058,-.09,11030586,12946e3]]){let w=e.mark().vertex;e.grid(9,14,(x,E,y,v)=>{let[i,B]=[[1e-4,.156],[.054,.156],[.055,.164],[.046,.172],[.044,.214],[.046,.236],[.055,.244],[.054,.253],[.011,.254],[1e-4,.25]][v],C=-x*lt;e.point(h(l+i*ln(C),B,p+i*Mo(C)),v===3||v===4||v===5?g:v===9?3810327:I,.94+.1*ln(C))}),e.tube(h(l+.046,.18,p),h(l+.066,.16,p+.012),.0012,.0012,15326392,4,!1)}[[-.085,12863791],[-.05,14721087],[.062,12863791]].forEach(([l,p],g)=>{let I=g===2?.03:.034,w=g===2?1.12:.92,x=[[.0012,0,9398850],[.004,.002,9398850],[.0045,.05,9398850],[.013,.062,16181448],[.0215,.08,16181448],[.0238,.098,16181448],[.0238,.101,p],[.0205,.12,p],[.011,.134,p],[.0036,.138,5913128],[.003,.172,5913128],[1e-4,.173,5913128]],E=e.mark().vertex;e.grid(x.length-1,10,(y,v,i,B)=>{let[C,b,S]=x[B],k=-y*lt;e.point(h(l+w*C*ln(k),.158+.0238*w+w*C*Mo(k),I+w*b+.012),S,.96+.06*Mo(k))});for(let y=E;y<e.mark().vertex;y++)t[y]=[-1,3]}),A(.17,-.009,.02,.105,.0035,.26,13217400,{coat:0,far:!1}),[[-.08,.185,11550764,15852221],[-.032,.15,4147765,14197322],[.02,.192,14260794,8079918],[.07,.152,4160902,15852221],[.118,.188,7155776,14271386]].forEach(([l,p,g,I],w)=>{let x=(E,y,v)=>{let[i,B]=u(p+E,-.0112-y);return h(i,B,l+v)};e.tube(x(-.017,.004,0),x(.016,.006,.002),.0032,.006,g,5,!1);for(let E=0;E<5;E++){let y=-.9+E*.45,v=e.point(x(.01,.004,0),I,.82);e.point(x(.012-.036*ln(y),.013+.005*(E%2),.038*Mo(y)),I,1.12),e.point(x(.002,.006,.012*(E<2?-1:1)),I,.95),e.face(v,v+1,v+2,void 0,!1)}})}var w3=`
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
`,xt={f:-1.21,r:-.865,halfF:.568,halfR:.824},E3={hat:[-1.435,-.37,.215],mug:[-.94,-.3,.075],kettle:[-1.405,-.89,.135],book:[-1.065,-.625,.105]},B3=[[-1.72,-.63,-1.22,-.6,.019,.034],[-1.2,-.12,-.72,-.52,.018,.036],[-1.66,-1.3,-1.46,-1.66,.02,.038],[-1.62,-.1,-1.17,-.33,.013,.032],[-.8,-.62,-.68,-1.02,.014,.03],[-1.7,-.8,-1.6,-1.22,.012,.034]],Xc=.235,qr=.0135;function $u(e,o,n,t){let a=vs({lod:!0}),{sin:r,cos:c,hypot:s,min:h,max:d,exp:m,PI:f}=Math,u=[],A=(U,P,N,q)=>{let ne=a.grid(U,P,N,q);return u.push([ne,U,P]),ne},l=(U,P)=>o(e.x+U,e.z+P),{hat:p,mug:g,kettle:I,book:w}=E3,x=(U,P,N)=>{let q=h(1,d(0,(N-U)/(P-U)));return q*q*(3-2*q)},E=[n.kit.f+.012,n.kit.r-.095],y=n.kit.yaw+.27,v=(U,P)=>{let N=0;for(let[ce,ue,we]of[p,g,I,w])N=d(N,1-x(we,we+.1,s(U-ce,P-ue)));let q=U-E[0],ne=P-E[1],ie=q*c(y)+ne*r(y),oe=ne*c(y)-q*r(y);return d(N,1-x(0,.09,s(d(0,Math.abs(ie)-.165),d(0,Math.abs(oe)-.27))))},i=(U,P)=>{let N=1-v(U,P),q=h(xt.halfF-Math.abs(U-xt.f),xt.halfR-Math.abs(P-xt.r)),ne=.0205+.0022*r(11*U+7*P)+.0016*r(17*P-9*U);for(let[ie,oe,ce,ue,we,ve]of B3){let pe=ce-ie,ye=ue-oe,ge=s(pe,ye),Qe=((U-ie)*pe+(P-oe)*ye)/(ge*ge),ze=((U-ie)*ye-(P-oe)*pe)/ge+.018*r(Qe*5+ie*9);Qe>-.15&&Qe<1.15&&(ne+=N*we*m(-ze*ze/(ve*ve*(ze>0?.6:1.5)))*r(f*h(1,d(0,(Qe+.15)/1.3)))**.8)}return l(U,P)+ne-.0095*(1-x(0,.055,q))};function B(U,P){let N=xt.f+xt.halfF*(2*P-1)+.03*(2*U-1)+.014*r(U*13+P*4),q=xt.r+xt.halfR*(2*U-1)-.03*(2*P-1)+.012*r(17*P+U*3),ne=0,ie=(Xc-2*xt.halfF*(1-P)-2*xt.halfR*(1-U))/Math.SQRT2;if(ie>0){let oe=h(f,ie/qr),ce=qr*r(oe)-d(0,ie-f*qr),ue=ie-ce;ne=qr*(1-c(oe))+.006*x(f*qr,.11,ie),N-=ue/Math.SQRT2,q-=ue/Math.SQRT2}return he(N,i(N,q)+ne,q)}let C=[],b=(U,P)=>{let N=a.mark().vertex;P();for(let q=N;q<a.mark().vertex;q++)C[q]=[-1,U]};a.grid(28,40,(U,P)=>{C[a.point(B(U,P),16048049,.97+.03*r(9*U+P*7))]=[U,P]});for(let U of[0,1])for(let P=0;P<49;P++){let N=(P+.5)/49,q=.026+.007*r(P*17);a.grid(2,1,(ne,ie)=>{let oe=B(N+(ne-.5)*.0085*(1-.45*ie)+.004*r(P*5)*ie,U+(2*U-1)*q*ie);oe.y-=.007*ie,a.point(oe,P%3?14796439:12878945,1-.23*ie)})}let S=[0,.012],k=[0,.007];for(let U=1;U<30;U++)S.push(.012+.976*U/30);S.push(.988,1);for(let U=1;U<28;U++)k.push(.007+.986*U/28);k.push(.993,1),a.grid(k.length-1,S.length-1,(U,P,N,q)=>{let ne=jc(n.log,S[N],k[q]);C[a.point(ne,16777215,1)]=[S[N]-3,k[q]]});for(let U of[0,1])for(let P=0;P<31;P++){let N=jc(n.log,.012+.976*(P+.5)/31,U),q=U?1:-1;a.grid(1,2,(ne,ie)=>{let oe=N.clone(),ce=ne*lt;oe.x+=q*(.003+.006*ie*r(P*7))+.0062*(1-.25*ie)*c(ce),oe.y+=.004-ie*(.05+.008*r(P*5)),oe.z+=.0072*(1-.25*ie)*r(ce)+.008*r(P*3)*ie,a.point(oe,P%4?15521448:6263440,1.04-.2*ie)})}let[T,_]=p,R=i(T,_),Q=(l(T+.18,_)-l(T-.18,_))/.36,D=(l(T,_+.18)-l(T,_-.18))/.36;function M(U,P,N){let q=P*c(U),ne=P*1.065*r(U);return he(T+q,R+N+q*Q+ne*D,_+ne)}A(16,40,(U,P,N,q)=>{let ne=lt*U,ie=.233*P*(1+.029*r(3*ne)+.016*c(5*ne)),oe=.01+P*P*(.022+.019*r(2*ne+.6)+.017*r(ne*3));a.point(M(ne,ie,oe),q===16?13080658:15779444,(q%2?.92:1)*(.88+.06*r(11*ne)+.13*P)*(1-.24*x(.8,.52,P)*x(.44,.52,P))),C[a.mark().vertex-1]=[.233*P-9,1.2*U]});let z=[[.119,.01],[.12,.028],[.116,.062],[.116,.062],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],H=0;A(z.length-1,36,(U,P,N,q)=>{let[ne,ie]=z[q],oe=-lt*U;!N&&q&&(H+=s(ne-z[q-1][0],ie-z[q-1][1]));let ce=a.point(M(oe,ne*(1+.027*r(3*oe)),ie+.003*c(2*oe)),q===1||q===2?9913399:15251816,.89+.085*r(oe*19)+.08*c(oe*5)+.1*P);q>2&&(C[ce]=[H-8.7,1.2*U])});for(let U of[-1,1])a.grid(7,2,(P,N)=>{let q=2.53+U*N*.42;a.point(M(q,.117+.021*(P-.5)+.062*N,.061-.017*N+.009*r(5*N)),11227201,.9+.17*r(N*4))});let[W,$]=g,K=i(W,$)-.002,re=[[1e-4,.001],[.046,0],[.0525,.005],[.0565,.03],[.06,.106],[.0625,.11],[.0625,.114],[.0605,.1165],[.0575,.1155],[.056,.11],[.0545,.093],[.052,.091],[1e-4,.091]];b(1,()=>{A(re.length-1,28,(U,P,N,q)=>{let[ne,ie]=re[q],oe=-lt*U;a.point(he(W+ne*c(oe),K+ie,$+ne*r(oe)),q>=11?9061660:q>=5&&q<=8?3431268:16773072,q<9?.96+.08*c(oe)+.04*r(oe):q<11?.7:.78+.16*c(oe))}),A(12,8,(U,P)=>{let N=P*3.5-.18,q=-U*lt,ne=.034+.0075*c(q);a.point(he(W+.0075*1.45*r(q),K+.058+ne*c(N),$+.054+ne*r(N)),16771013,.94+.08*c(q))})}),b3(a,w,i,C),Yu(a,n),Ju(a,n.kit,i,C),b(1,()=>C3(a,A,I[0],i(I[0],I[1])-.002,I[1]));let O=a.finish("Tea on the fishing bank"),J=O.geometry.attributes.normal,ee=new te,ae=new te;for(let[U,P,N]of u)for(let q=0;q<=P;q++){let ne=U+q*(N+1),ie=ne+N;ee.fromBufferAttribute(J,ne).add(ae.fromBufferAttribute(J,ie)).normalize(),J.setXYZ(ne,ee.x,ee.y,ee.z),J.setXYZ(ie,ee.x,ee.y,ee.z)}O.position.set(e.x,0,e.z),O.castShadow=!0;let Z=new Float32Array(O.geometry.attributes.position.count*2).fill(-1);C.forEach((U,P)=>Z.set(U,2*P)),O.geometry.setAttribute("blanket",new Me(Z,2));let L=O.material;t(L);let F=L.onBeforeCompile,Y=L.customProgramCacheKey.bind(L),V=(U,P,N)=>`near_=max(near_,1.-smoothstep(0.,${N.toFixed(3)},length(vBankAt-vec2(${U[0].toFixed(3)},${U[1].toFixed(3)}))-${P.toFixed(3)}));`;return L.onBeforeCompile=(U,P)=>{F.call(L,U,P),U.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+U.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket; vBankAt=position.xz; vBankN=normal; vBankEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;`),U.fragmentShader=`varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+w3+I3+U.fragmentShader.replace("#include <color_fragment>",`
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

        vec2 from_=vec2(1.-vBlanket.y,1.-vBlanket.x)*vec2(${(2*xt.halfF).toFixed(3)},${(2*xt.halfR).toFixed(3)}); float crease=${Xc.toFixed(3)}-from_.x-from_.y;
        float lining=smoothstep(${(qr*1.6*Math.SQRT2).toFixed(4)},${(qr*2.1*Math.SQRT2).toFixed(4)},crease);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.52,.33)*(.94+.10*slub(vBlanket*vec2(30.,21.))),lining*.86);
        diffuseColor.rgb*=1.-.50*step(crease,0.)*(1.-smoothstep(0.,.045,max(0.,max(from_.x,from_.y)-${(Xc-.012).toFixed(3)})));
        diffuseColor.rgb*=yarn(vBlanket*vec2(1.14,1.65),260.,.16);

        float hem=min(in_.x,in_.y), px=max(length(fwidth(vBlanket*vec2(1.65,1.14))),.0004);
        diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.0012+px,abs(hem-.021)))*(1.-smoothstep(.002,.008,px)); diffuseColor.rgb*=mix(1.07,1.,smoothstep(.018,.021+px,hem));

        float near_=0.; ${V(p,.205,.085)} ${V(g,.05,.05)} ${V(I,.1,.085)}
        { vec2 q=vBankAt-vec2(${E.map(N=>N.toFixed(3)).join(",")}); q=vec2((${c(y).toFixed(4)})*q.x+(${r(y).toFixed(4)})*q.y,(${c(y).toFixed(4)})*q.y-(${r(y).toFixed(4)})*q.x); near_=max(near_,1.-smoothstep(0.,.085,length(max(abs(q)-vec2(.158,.262),0.)))); }
        { vec2 q=vBankAt-vec2(${w[0].toFixed(3)},${w[1].toFixed(3)}); q=vec2((${c(Oa).toFixed(4)})*q.x+(${r(Oa).toFixed(4)})*q.y,(${c(Oa).toFixed(4)})*q.y-(${r(Oa).toFixed(4)})*q.x); near_=max(near_,.8*(1.-smoothstep(0.,.030,length(max(abs(q)-vec2(.075,.100),0.))))); }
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
      }`)},L.customProgramCacheKey=()=>Y()+"-blanket",O}var Xu=(2*lo.half-2*lo.turn)*lo.down+2*lo.turn*.262,I3=`

vec3 boxWood(vec3 base,vec2 m,float px){
  float broad=slub(vec2(m.x*5.,m.y*46.)), dab=slub(vec2(m.x*13.+7.,m.y*105.)), hair=slub(vec2(m.x*24.+3.,m.y*420.))*(1.-smoothstep(.0008,.0030,px));
  vec3 c=base*(1.+.52*broad+.30*dab+.26*hair); return mix(c,c*vec3(1.20,1.06,.80),smoothstep(0.,.38,broad)*.8); }

vec3 throwWool(vec2 at,vec3 n,vec3 eye){
  vec2 m=at*vec2(${lo.wide.toFixed(2)},${Xu.toFixed(3)}), px=max(fwidth(m),vec2(.0003)); float end=min(m.y,${Xu.toFixed(3)}-m.y)+.0022*slub(vec2(m.x*60.,3.)), side_=min(m.x,${lo.wide.toFixed(2)}-m.x);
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
`,Oa=.62;function b3(e,[o,n],t,a){let{sin:r,cos:c}=Math,s=c(Oa),h=r(Oa),d=(u,A,l)=>{let p=o+u*s-l*h,g=n+u*h+l*s;return he(p,t(o,n)+A,g)},m=(u,A)=>{let l=Math.abs(u);return[.08*u*(1-.03*l),A+.034*(1-l**1.7)-.004*l]},f=e.mark().vertex;e.grid(1,12,(u,A)=>{let[l,p]=m(2*u-1,.01);e.point(d(l,p,(A-.5)*.205),Math.abs(u-.5)<.07?5200950:6714431,.98+.1*(1-Math.abs(2*u-1)))});for(let u of[-1,1])e.grid(1,12,(A,l)=>{let[p,g]=m(u*(2*A-1),.01-.0032*l);e.point(d(p,g,u*.1025),5003312,.85)}),e.grid(1,12,(A,l)=>{let[p,g]=m(.94*u*(2*A-1),.0068-.0062*l);e.point(d(p,Math.max(8e-4,g-.012*l*(1-(2*A-1)**2)),u*.0985),15917757,1-.22*l)}),e.grid(1,1,(A,l)=>{let p=u*(.36+.3*A),[g,I]=m(p,.0106);e.point(d(g,I,u*(l-.5)*.12),14267754,1)});for(let u=f;u<e.mark().vertex;u++)a[u]=[-1,0];e.grid(5,1,(u,A)=>e.point(d(.01+(u-.5)*.007+.02*A*A,.014*(1-A)+.002,.1+.055*A),11026479,1.05-.2*A))}function C3(e,o,n,t,a){let{sin:r,cos:c}=Math,s=15785138,h=3693920,d=7619623,m=[[1e-4,.002,h],[.09,0,h],[.112,.006,h],[.117,.011,h],[.1235,.018,s],[.133,.04,s],[.139,.074,s],[.139,.107,s],[.1345,.142,s],[.124,.172,s],[.108,.191,s],[.099,.1965,s],[.1025,.2,h],[.1035,.205,h],[.1005,.21,h],[.09,.217,s],[.062,.229,s],[.03,.2345,s],[0,.235,s]];o(m.length-1,32,(f,u,A,l)=>{let[p,g,I]=m[l],w=-f*lt;e.point(he(n+p*c(w),t+g,a+p*r(w)),I,.97+.06*c(w)+.03*r(2*w))}),e.tube(he(n,t+.228,a),he(n,t+.256,a),.015,.019,d),e.blob(n,t+.261,a,.035,.015,.035,d),o(12,12,(f,u)=>{let A=f*lt,l=.052-.032*u+.006*u**12;e.point(he(n-.091-.144*u+.69*l*r(A),t+.073+.13*u-.021*r(lt*u)+.73*l*r(A),a+l*c(A)),u>.95?h:s,.98+.04*r(A))}),e.tube(he(n-.235,t+.203,a),he(n-.237,t+.205,a),.019,.019,3944484),o(28,8,(f,u)=>{let A=Math.PI*u,l=-lt*f,p=u>.33&&u<.67,g=p?.0155:.0055;e.point(he(n+c(l)*g,t+.15+(.209+g*r(l))*r(A),a+(.132+g*r(l))*c(A)),p?d:h,.95+.12*r(l))});for(let f of[-1,1])e.tube(he(n,t+.15,a+f*.131),he(n,t+.15,a+f*.143),.0115,.0095,h,8,!1)}var{sin:qt,cos:Ao,PI:Uo,min:o0,max:tl,abs:$c}=Math,bn=Uo*2,yr=(e,o,n)=>new te(e,o,n),n0=(e,o,n)=>e+(o-e)*n,t0=3,Zc=4,S3=5,Zu=6,el=7,ol={r:.24,rim:.375,lid:.05,stakes:28,rows:29},wr=e=>{let o=e/ol.rim;return n0(.176,.214,o)+.064*qt(Uo*o0(1,o**.8))**.9-.006};function M3(e){let o=[],n=(h,d)=>{let m=0;for(let f=1.2;f<2.2;f+=.1)m=tl(m,Bn(h,d*f)*qt(f));return d*m};for(let[h,d,m,f]of[[-.66,1,.11,8],[-.36,1,.085,6],[-.17,1,.065,5],[.3,1,.05,5],[.57,1,.075,6],[.7,1,.12,8],[-.66,-1,.16,9],[-.5,-1,.11,6],[-.27,-1,.15,9],[-.12,-1,.1,5],[.53,-1,.13,7],[.66,-1,.17,9]])o.push([n(h,d),h,d,.5*(co(h*9)-.5),m,f]);for(let[h,d]of[[-.15,.13],[.02,.09],[.15,.12]])o.push([h,Wo+.03,.2,1,d,6]);let{f:t,r:a,halfF:r,halfR:c}=xt,s=.022;for(let[h,d,m]of[[-.93,0,.13],[-.6,0,.1],[-.12,0,.14],[.33,0,.1],[.72,0,.13],[-.8,1,.12],[-.15,1,.1],[.45,1,.13],[-.7,2,.1],[-.05,2,.12],[.55,2,.09]])o.push(d===0?[t-r-s,a+h*c,1,.2,m,7]:d===1?[t+h*r,a-c-s,.2,1,m,7]:[t+h*r,a+c+s,.1,-1,m,6]);for(let[h,d]of[[.4,.13],[1,.09],[-.6,.12],[-1.5,.14],[-2.4,.11]])o.push([e.creel.f+.205*Ao(h),e.creel.r+.205*qt(h),Ao(h),qt(h),d,7]);return o}function Q3(e,o=()=>e.creel.y){let n=xa(),t=e.log.pitch,a=yr(0,qt(t),Ao(t)),r=yr(0,Ao(t),-qt(t)),c=yr(0,e.log.axisY,0),s=(v,i,B)=>{let C=c.clone().addScaledVector(a,v).addScaledVector(r,B*Ao(i));return C.x+=B*qt(i),[C.x,C.y,C.z]},h=e.creel,d=yr(Ao(h.yaw),Math.tan(h.tiltF),qt(h.yaw)).normalize(),m=yr(-qt(h.yaw),Math.tan(h.tiltR),Ao(h.yaw)).normalize(),f=m.clone().cross(d).normalize(),u=d.clone().cross(f).normalize(),A=u.clone().cross(f),l=(v,i,B)=>{let C=yr(h.f,h.y,h.r).addScaledVector(u,i*Ao(v)).addScaledVector(f,B).addScaledVector(A,i*qt(v));return[C.x,C.y,C.z]},p=Math.atan2(-A.x*.85-A.z*-.3,-u.x*.85-u.z*-.3),g=v=>{Pu(n,s,v),v&&(Gu(n,[.265,-.61],o),Ou(n,M3(e),o)),Wu(n,e,v);let{rim:i,stakes:B,rows:C}=ol;n.id=0,n.net(v?6:3,v?28:12,(S,k)=>{let T=n0(.004,i,k);n.put(l(-S*bn,wr(T)-.0085,T),S,k,v?S3:t0+.5)});let b=S=>i+.01+ol.lid*(1-(S/.222)**2);if(!v)n.net(3,12,(S,k)=>{let T=.226*(1-k);n.put(l(-S*bn,T,b(T)),S,k,t0+.5)});else{let S=(i-.016)/C,k=2,T=2,_=(D,M,z,H,W,$)=>{n.id=D,n.net(k,H,(K,re)=>{let O=K*bn,J=Ao(Uo*(B*K+D)),ee=(re-.5)*Uo,[ae,Z,L,F]=z,Y=$*J;n.put(l(-O,ae(Z)+(L?Y+.0052*Ao(ee):W*qt(ee)*.5),Z+(L?qt(ee)*W*.56:0)+(L?0:Y+.005*Ao(ee))),K*ae(Z)*bn,re,t0+.49*(.5+.5*J))})};for(let D=0;D<C;D++)_(D,0,[wr,.01+S*(D+.5),1,0],B*T,S,.0042);for(let D=0;D<B;D++){let M=-D/B*bn;n.id=D,n.cord(Array.from({length:6},(z,H)=>{let W=.004+(i-.004)*H/5;return l(M,wr(W),W)}),.004,Zc,4)}for(let[D,M,z,H]of[[wr(i)-.001,i+.001,.0068,15],[.224,i+.014,.0056,14]])for(let W=0;W<3;W++)n.id=40+W,n.cord(Array.from({length:57},($,K)=>{let re=K/56*bn,O=re*H+W*bn/3;return l(-re,D+z*.72*Ao(O),M+z*.72*qt(O))}),z*.78,Zc,3);for(let D=0;D<12;D++){let M=.216-D*.0172;n.id=60+D,n.net(2,B*T,(z,H)=>{let W=z*bn,$=Ao(Uo*(B*z+D)),K=(H-.5)*Uo,re=tl(.002,M+qt(K)*.0098);n.put(l(W,re,b(M)+.0034*$*o0(1,M/.06)+.0046*Ao(K)+(M-re)*.3),z*M*bn,H,t0+.49*(.5+.5*$))})}for(let D=0;D<2;D++)n.id=80+D,n.cord(Array.from({length:33},(M,z)=>{let H=z/32,W=.01+.056*qt(Uo*H)**.62,$=(H-.5)*.17,K=H*26+D*Uo,re=p+Uo/2,O=.0052*Ao(K),J=b($c($))-.008+W+.0052*qt(K);return l(re+Math.atan2(O,$),Math.hypot($,O),J)}),.0052,Zc,5);let R=(D,M,z,H)=>{n.id=H;let W=D.length-1,$=0,K=D.map(re=>yr(...re));n.net(W,5,(re,O,J,ee)=>{let ae=K[o0(W,ee+1)].clone().sub(K[tl(0,ee-1)]).normalize(),Z=yr(h.f,h.y+.2,h.r),L=K[ee].clone().sub(Z);L.addScaledVector(ae,-L.dot(ae)).normalize();let F=ae.clone().cross(L);!J&&ee&&($+=K[ee].distanceTo(K[ee-1]));let[Y,V]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][J],U=K[ee].clone().addScaledVector(F,Y*M).addScaledVector(L,V);n.put([U.x,U.y,U.z],$,Y,z)})},Q=[];for(let D=0;D<=26;D++){let M=n0(-.222,.222,D/26);Q.push(l(M<0?p+Uo:p,$c(M),b($c(M))+.0105))}for(let D of[-.017,0,.02,.045,.073,.099,.121]){let M=i-D;Q.push(l(p,wr(o0(M,i))+(D<.005?.015:.0118)+(D>.11?.003:0),M))}R(Q,.0135,Zu,0);{let D=i-.063,M=wr(D)+.015,z=.0205/M,H=[[-z,-.0125],[z,-.0125],[z,.0125],[-z,.0125],[-z,-.0125]];n.id=0,n.cord(H.map(([W,$])=>l(p+W,M,D+$)),.0021,el,6),n.cord([[-z*.1,.0125],[0,0],[z*.05,-.014]].map(([W,$])=>l(p+W,M+.0022,D+$)),.0014,el,5)}R(Array.from({length:41},(D,M)=>{let z=M/40,H=p+n0(-1.62,1.5,z),W=i-.017-.225*qt(Uo*z)**.75-.018*z;return l(H,wr(W)+.011+.006*qt(Uo*z),W)}),.0125,Zu,1);for(let[D,M]of[[p-1.62,i-.017],[p+1.5,i-.035]])n.id=1,n.cord(Array.from({length:17},(z,H)=>{let W=H/16*bn;return l(D+Ao(W)*.0165/.22,wr(M)+.0125,M+qt(W)*.0165)}),.0023,el,6)}};g(!0);let I=n.index.length;g(!1);let w=n.mesh("","",null,"","").geometry,x=w.attributes.made,E=w.attributes.normal;for(let v=0;v<x.count;v++)x.getZ(v)>=Ms&&E.setXYZ(v,.46,.8,.39);let y=w.index.array;return{geometry:w,near:new Me(y.slice(0,I),1),far:new Me(y.slice(I),1)}}var R3=` if (made.z > ${Uc-.5}) { float up_ = made.x * made.x, at_ = position.x * 2.1 + position.z * 1.3; transformed.xz += up_ * (vec2(.016, .010) * sin(uTuftTime * 1.3 - at_) + vec2(.006, -.005) * sin(uTuftTime * 4.1 + at_ * 5. + made.y * 6.28)); }
`;function ed(e,o,n,t,a={value:0}){let{geometry:r,near:c,far:s}=Q3(o,t),h=new kt({side:nt,fog:!0});r.setIndex(c),h.name="log-and-creel",n(h);let d=h.onBeforeCompile,m=h.customProgramCacheKey.bind(h);h.onBeforeCompile=(u,A)=>{d.call(h,u,A),u.uniforms.uTuftTime=a,u.vertexShader=`uniform float uTuftTime; attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+R3+" vCamp = vec4(made, own); vCampAt = position; vCampN = normal;"),u.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+k3+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},h.customProgramCacheKey=()=>m()+"|log-and-creel";let f=new He(r,h);return f.name="The log and the creel",f.position.set(e.x,0,e.z),f.castShadow=!0,f.receiveShadow=!1,f.userData.lod={near:c,far:s,on:"near"},f}var k3=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }
${Uu}vec3 campWood(vec3 p, vec3 n, vec4 m) {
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
`;var D3=e=>.8*Math.min(1,5/Math.max(e,.1)),at={x:42.45,z:-12.6},Cn={x0:at.x-4.5,x1:at.x+9.5,z0:at.z-12,z1:at.z+12},r0=an.log.len/2,ao={f:.42,r:.32,w:.28},Wa={f:2.6,r:.15,w:.45},Ts=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,T3=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${at.x.toFixed(3)}, ${at.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-r0).toFixed(3)}), vec2(0.0, ${r0.toFixed(3)})) - ${(an.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${Ts(zn.creel)}), dKit = length(q - ${Ts(zn.kit)});
  float dPath = stationSeg(q, vec2(${ao.f}, 0.0), vec2(${Wa.f}, ${Wa.r})) - ${Wa.w};
  vec2 rug = abs(q - ${Ts(xt)}) - vec2(${xt.halfF}, ${xt.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${ao.f}, ${-ao.r}), vec2(${ao.f}, ${ao.r})) - ${ao.w},
              min(dRug,min(dCreel - ${(an.creel.w/2+.02).toFixed(3)}, dKit - ${(an.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,Vr=(e,o,n,t,a,r)=>{let c=a-n,s=r-t,h=Math.max(0,Math.min(1,((e-n)*c+(o-t)*s)/(c*c+s*s)));return Math.hypot(e-n-c*h,o-t-s*h)};function a0(e,o){let n=e-at.x,t=o-at.z,a=Vr(n,t,0,-r0,0,r0)-an.log.r-.04,r=Math.hypot(n-zn.creel.f,t-zn.creel.r),c=Math.hypot(n-zn.kit.f,t-zn.kit.r),s=Math.max(Math.abs(n-xt.f)-xt.halfF,Math.abs(t-xt.r)-xt.halfR),h=Vr(n,t,ao.f,-ao.r,ao.f,ao.r)-ao.w;return{things:Math.min(a,r-an.creel.w/2-.02,s),feet:h,edge:Math.min(a-.75,Vr(n,t,ao.f,0,Wa.f,Wa.r)-Wa.w,r-.6,c-.8,s-.28,Vr(n,t,-2.55,.32,-.08,.58)-.24)}}function _3(e,o){let n=Vr(e,o,ao.f,-ao.r,ao.f,ao.r)-ao.w,t=Vr(e,o,-.21,.55,2.3,-.09)-.18,a=Vr(e,o,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,t,a)+.08)/.5)))}var z3="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",td="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",od="// STATION_ROOT_SCALE";function nd({scene:e,light:o,water:n=.02,time:t={value:0}}){let a=(y,v,i)=>new te(at.x+y,v,at.z+i),r=[],s=Math.ceil((Cn.x1-Cn.x0)/.5),h=Math.ceil((Cn.z1-Cn.z0)/.5),d=Array.from({length:s*h},()=>[]),m=(y,v)=>[Math.floor((y-Cn.x0)/.5),Math.floor((v-Cn.z0)/.5)];function f(y){let v=y.geometry.attributes.position,i=y.geometry.index;if(!v)return;y.updateWorldMatrix(!0,!1);let B=[new te,new te,new te],C=i?i.count:v.count;for(let b=0;b<C;b+=3){for(let H=0;H<3;H++)B[H].fromBufferAttribute(v,i?i.getX(b+H):b+H).applyMatrix4(y.matrixWorld);let S=Math.min(B[0].x,B[1].x,B[2].x),k=Math.max(B[0].x,B[1].x,B[2].x),T=Math.min(B[0].z,B[1].z,B[2].z),_=Math.max(B[0].z,B[1].z,B[2].z);if(k<Cn.x0||S>Cn.x1||_<Cn.z0||T>Cn.z1)continue;let R=r.length;r.push(B.map(H=>[H.x,H.y,H.z]));let[Q,D]=m(S,T),[M,z]=m(k,_);for(let H=Math.max(0,Q);H<=Math.min(s-1,M);H++)for(let W=Math.max(0,D);W<=Math.min(h-1,z);W++)d[W*s+H].push(R)}}function u(y,v,i=!1){let[B,C]=m(y,v);if(B<0||C<0||B>=s||C>=h)return i?n:null;let b=-1/0,S=1/0,k=n;for(let T of d[C*s+B]){let[_,R,Q]=r[T],D=(R[2]-Q[2])*(_[0]-Q[0])+(Q[0]-R[0])*(_[2]-Q[2]);if(Math.abs(D)>1e-12){let M=((R[2]-Q[2])*(y-Q[0])+(Q[0]-R[0])*(v-Q[2]))/D,z=((Q[2]-_[2])*(y-Q[0])+(_[0]-Q[0])*(v-Q[2]))/D,H=1-M-z;M>=-1e-6&&z>=-1e-6&&H>=-1e-6&&(b=Math.max(b,M*_[1]+z*R[1]+H*Q[1]))}if(i)for(let M of r[T]){let z=(M[0]-y)**2+(M[2]-v)**2;z<S&&(S=z,k=M[1])}}return b>-1/0?b:i?k:null}let A=(y,v)=>u(y,v,!0),l=(y,v=16777215)=>{let i=new kt({map:y,color:v,side:nt,fog:!0});return o(i),i},p=(y,v)=>{let i=[],B=[],C=[],b=[],S=new te,k=new ma;for(let Q of v)Q.updateMatrixWorld(!0),Q.traverse(D=>{if(!D.isMesh)return;let{position:M,normal:z,color:H}=D.geometry.attributes,W=i.length/3,$=D.material.color;k.getNormalMatrix(D.matrixWorld);for(let K=0;K<M.count;K++)i.push(...S.fromBufferAttribute(M,K).applyMatrix4(D.matrixWorld)),B.push(...S.fromBufferAttribute(z,K).applyMatrix3(k).normalize()),C.push($.r*(H?H.getX(K):1),$.g*(H?H.getY(K):1),$.b*(H?H.getZ(K):1));for(let K of D.geometry.index.array)b.push(W+K);D.geometry.dispose()});let T=new ct;T.setIndex(b),T.setAttribute("position",new $e(i,3)),T.setAttribute("normal",new $e(B,3)),T.setAttribute("color",new $e(C,3));let _=l(null);_.vertexColors=!0;let R=new He(T,_);return R.name=y,R},g=new Co;g.name="fishing_station";async function I(){if(!r.length)return console.warn("station: no turf sampled round the seat"),null;let y=$f((D,M)=>A(at.x+D,at.z+M),n);g.add(E.seat=ed(at,y,o,(D,M)=>A(at.x+D,at.z+M),t));let v=t1(E.finish);v.draw((D,M)=>{let z=y.rod.at(D);return M.set(at.x+z.f,z.y,at.z+z.r)});let i=[[.1,.03],...Zf.map(D=>[D,e1(D)+.004])].map(([D,M])=>{let z=y.rod.at(D);return a(z.f,z.y-M,z.r)}),B=new vf(new ct().setFromPoints([...i,...y.line.pts.map(D=>a(D.f,D.y,D.r))]),new gf({color:15920868,transparent:!0,opacity:.8,fog:!0})),C=a(y.line.pts[0].f,y.line.pts[0].y,y.line.pts[0].r),b=new te;B.onBeforeRender=(D,M,z)=>{B.material.opacity=D3(b.setFromMatrixPosition(z.matrixWorld).distanceTo(C))};let S=new He(Xf(12),new kt({color:16777215})),k=y.line.pts[1];S.scale.setScalar(xc),S.position.copy(a(k.f,k.y-Jf*xc,k.r));let T=v.group.children[0];v.group.remove(T);let _=p("rod_fittings",[v.group,S]);for(let D of[T,_])D.castShadow=!0;T.frustumCulled=!0,g.add(T,_,B),E.resting=[T,_,B];let R=[],Q=[];for(let D of r){let M=D.map(z=>_3(z[0]-at.x,z[2]-at.z));if(!(Math.max(...M)<.01&&!D.some(z=>Math.abs(z[0]-at.x)<2.2&&Math.abs(z[2]-at.z)<2.1)))for(let z=0;z<3;z++)R.push(D[z][0],D[z][1]+.012,D[z][2]),Q.push(M[z])}if(R.length){let D=new ct;D.setAttribute("position",new $e(R,3)),D.setAttribute("aWorn",new $e(Q,1)),D.computeVertexNormals();let M=new kt({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});o(M);let z=M.onBeforeCompile,H=M.customProgramCacheKey.bind(M);M.onBeforeCompile=($,K)=>{z.call(M,$,K),$.vertexShader=`attribute float aWorn; varying float vWorn, vWornUp; varying vec2 vWornXZ;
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
            vec2 matEdge = max(abs(q-${Ts(xt)}) - vec2(${xt.halfF},${xt.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${Ts(zn.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact) * smoothstep(.09,.19,vWornUp);      // (not on the sand, nor out under the water: a green haze had lain there, V785)`)},M.customProgramCacheKey=()=>H()+"|worn";let W=new He(D,M);W.renderOrder=1,g.add(W)}return E.picnic=$u(at,A,y,o),g.add(E.picnic),e.add(g),E.picnic.updateWorldMatrix(!0,!1),E.layout=y,console.info(`station: seat ${y.seat.y.toFixed(2)} m (${(y.seat.y-A(at.x,at.z)).toFixed(2)} over the turf), log pitched ${(y.log.pitch*57.3).toFixed(1)} deg, net at ${(y.net.up*57.3).toFixed(0)} deg, rod ${(y.rod.pitch*57.3).toFixed(0)} deg, ${r.length} turf triangles`),y}function w(y,v=()=>null){let i=0,B=(b,S)=>{if(!b||b.userData.station)return;b.userData.station=!0;let k=b.onBeforeCompile,T=b.customProgramCacheKey.bind(b);b.onBeforeCompile=(_,R)=>{k.call(b,_,R);for(let[Q,D]of S){if(!_.vertexShader.includes(Q)){console.warn("station: meadow anchor missing in",b.name||b.type,Q);continue}_.vertexShader=_.vertexShader.replace(Q,Q+D)}_.vertexShader=T3+_.vertexShader,S[0][0]===od&&_.fragmentShader?.includes("vEntryRest")&&(_.fragmentShader=_.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${at.x}, ${at.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},b.customProgramCacheKey=()=>T()+"|station",b.needsUpdate=!0,i++},C=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return y.traverse(b=>{if(!b.isMesh)return;let S=b.material?.name||"";if(/blade/i.test(S))for(let k of[b.material,v(b.material)])B(k,[[od,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[z3," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(S)&&(B(b.material,[[td,C]]),B(b.customDepthMaterial,[[td,C]]))}),i}let E={finish:{material:y=>new kt({...y,fog:!0}),light:o},sampleGround:f,build:I,clearMeadow:w,ground:A,turfAt:u,group:g,layout:null,resting:[],SEAT:at,footprint:{...at,rug:xt,creel:zn.creel}};return E}var rd=`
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
`;var{sin:ad,cos:nl,tan:L3,abs:F3,min:s0,max:H3}=Math,Rt=(e,o,n)=>new te(e,o,n),Ua=.3176,i0=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,o])=>({y:-.1575,z:e,w:o,t:.0605,l:1.0776})),sd=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,o)=>({...e,l:1.063-.004*o})),Wn={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},Er={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},Vt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Un={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},N3=90,P3=mr;function id(e=Rt(1,1,1),o=!1,n=()=>Vt.foot){let{piece:t,bolt:a,mesh:r}=wa(e,o,N3),c=Rt(1,0,0),s=Rt(0,nl(Ua),-ad(Ua));i0.forEach((f,u)=>t(1+u,Rt(-f.l+.004*u,f.y,f.z),Rt(f.l-.003*u,f.y,f.z),Rt(0,0,1),f.w,f.t,{r:.014,rows:26,dark:(A,l,p,g)=>{let I=g>.3?u<2:g<-.3?u>0:!1,w=(l+f.t)/(2*f.t);return(I?1-.72*s0(1,w*1.8):1)*(l>0?.72:1)}})),sd.forEach((f,u)=>t(4+u,Rt(-f.l,f.y,f.z),Rt(f.l,f.y,f.z),s,f.w,f.t,{r:.014,rows:u?26:46,dark:(A,l,p,g)=>g<-.3&&u<2?.62:g>.3&&u>0?.8:1}));for(let f of[-1,1]){let u=L3(Ua),A=l=>Rt(f*Wn.x,l,Wn.z0-u*1.013*l);t(f>0?7:8,A(Wn.y[0]),A(Wn.y[1]),c,Wn.w,Wn.t,{rows:14,r:.013,dark:(l,p,g,I,w)=>((Wn.y[0]+Wn.y[1])/2+g*nl(Ua)<-.1?.72:1)*(w<-.3||w>.3?1:.94)}),t(f>0?9:10,Rt(f*Er.x,Er.y,Er.z[0]),Rt(f*Er.x,Er.y,Er.z[1]),c,Er.w,Er.t,{rows:8,dark:()=>.62}),Vt.z.forEach(([l,p],g)=>{let I=y=>Rt(f*Vt.x,y,l+p*(Vt.from-y)),w=()=>{let y=Vt.foot;for(let v=0;v<4;v++)y=H3(Vt.foot-.6,s0(Vt.foot,n(f*Vt.x,l+p*(Vt.from-y))-.05));return y},x=w(),E=I(Vt.top).distanceTo(I(x))/2;t(11+g*2+(f>0?0:1),I(Vt.top),I(x),c,Vt.w,Vt.t,{rows:8,r:.013,dark:(y,v,i)=>.66+.34*s0(1,(i+E)/.1)})}),t(f>0?15:16,Rt(f*Un.x,Un.y,Un.z[0]),Rt(f*Un.x,Un.y,Un.z[1]),c,Un.w,Un.t,{rows:7,r:.01,caps:[0,0],dark:(l,p,g)=>.7+.3*s0(1,(.2875-F3(g)-.055)/.05)})}let h=0,d=Rt(0,ad(Ua),nl(Ua));for(let f of[-1,1]){for(let[u,A]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let l of A)a(Rt(f*(.872+.006*P3(h)),i0[u].y+i0[u].t-4e-4,i0[u].z+l),Rt(0,1,0),h++);sd.forEach((u,A)=>{for(let l of A<2?[-.055,.055]:[0])a(Rt(f*Wn.x,u.y,u.z).addScaledVector(s,l).addScaledVector(d,u.t-4e-4),d,h++)});for(let u of[-.288])for(let[A,l]of Vt.z)a(Rt(f*(Vt.x+Vt.w-4e-4),u,A+l*(Vt.from-u)),Rt(f,0,0),h++);for(let u of[-.119,.426])a(Rt(f*(Vt.x+Vt.w-4e-4),Un.y,u),Rt(f,0,0),h++)}let m=r();return m.computeBoundingSphere(),m.boundingBox=new mt(Rt(-1.081,-.841,-.567),Rt(1.08,.839,.564)).applyMatrix4(new Oe().makeScale(1/e.x,1/e.y,1/e.z)),m}var cd=Ea+`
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
`;function ld(e,o,n,t,a){e.onBeforeCompile=r=>{Object.assign(r.uniforms,{uBenchSun:o,uBenchLive:a,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),r.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),r.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+cd+t+r.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-v759"}var{abs:Kr,sin:qa,cos:Ad,pow:fd,max:_s}=Math;function ud(e){let o=0;for(let n=0;n<e.count;n++){if(Kr(e.getY(n))>.002)continue;let t=e.getX(n),a=e.getZ(n),r=Et.x[t<0?0:1],c=Et.z[a<0?0:1];Kr(t-r)>.17||Kr(a-c)>.13||(e.setX(n,r+(t<0?.082:-.082)),e.setZ(n,c+(a<0?.082:-.082)),o++)}return o&&(e.needsUpdate=!0),o}function dd(e,o,n){let c=[],s=[],h=[];function d(l,p,g,I,w){let x=l*e*.5,E=p*n*.5,y=Kr(x),v=Kr(E),i=.082,B=_s(0,y-e*.5+i),C=_s(0,v-n*.5+i),b=1-i/_s(i,Math.sqrt(B*B+C*C)),S=Math.exp(-10*(x-.034)*(x-.034)),k=fd(_s(0,p),6),T=($,K)=>_s(0,1-Kr(x-$)/K),_=k*(.023*T(-.49,.094)+.012*T(-.254,.042)+.027*T(.49,.061)+.009*T(.394,.092)),R=.0029*qa(17*x+7*E)+.002*qa(4*x-22*E+.7),Q=fd(Kr(l),6),D=o*.5-I+R-.007*S-.003*k-_*w,M=.0023*Ad(32*x+3*E)+.003*qa(12*x+7*E),z=x-l*(g+B*b)-l*Q*(.006+.008*Ad(14*E)+.002*qa(19*E+D*74)),H=E-p*(g+C*b)-k*(.006+.01*S+M+_*w*.69);c.push(z,D,H);let W=(.94+.027*qa(16*x+3*p)+.034*qa(3*x-8*E)+S*.106)*(1-.27*_/.024)*(1+.092*w);return s.push(.52*W,.437*W,.32*W),c.length/3-1}for(let l=0;l<=16;l++)for(let p=0;p<=36;p++){let g=d(2*p/36-1,2*l/16-1,.034,0,0);!p||!l||(p===1&&l===1||p===36&&l===16?h.push(g-37-1,g-1,g,g-37-1,g,g-37):h.push(g-37-1,g-1,g-37,g-37,g-1,g))}let m=[];for(let l=0;l<36;l++)m.push(l);for(let l=0;l<16;l++)m.push(l*37+36);for(let l=36;l>0;l--)m.push(592+l);for(let l=16;l>0;l--)m.push(l*37);let f=m;for(let[l,p,g]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,o,0]]){let I=m.map(w=>d(2*(w%37)/36-1,2*Math.floor(w/37)/16-1,l,p,g));for(let w=0;w<I.length;w++){let x=(w+1)%I.length;h.push(f[w],f[x],I[w],f[x],I[x],I[w])}f=I}let u=d(0,0,0,o,0);for(let l=0;l<f.length;l++)h.push(f[l],f[(l+1)%f.length],u);let A=new ct;return A.setAttribute("position",new $e(c,3)),A.setAttribute("color",new $e(s,3)),A.setIndex(h),A.computeVertexNormals(),A}function hd(e){let o=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=t=>{o(t),t.uniforms.uGardenBrush=rn(),t.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var md=`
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
}`;var G3=`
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
}`,O3=`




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
}`;function c0(e,o,n,t,a,r=null,c=!1){e.onBeforeCompile=s=>{Object.assign(s.uniforms,{uGardenSun:o,uGardenLive:a,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),c&&(s.uniforms.uTimber=dr(),s.vertexShader=`varying vec3 vPlank;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),s.fragmentShader=`uniform mat4 modelMatrix;
`+Ba+hr+md+O3+G3+`varying vec3 vPlank;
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
        }`)),c&&(s.uniforms.uGardenBrush=rn()),r&&(s.uniforms.uSillFlowerDetail={value:r},s.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      ${r?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!r+"-"+c}var W3=`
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
`;function pd(e,o,n,t){let a=e.onBeforeCompile,r=e.customProgramCacheKey.bind(e);e.onBeforeCompile=c=>{a(c),e.isMeshDepthMaterial||K1(c),Object.assign(c.uniforms,{uSillField:o.uTex,uSillFieldMin:o.uMin,uSillFieldSize:o.uSize,uSillTime:n,uSillWorldToLocal:{value:t}}),c.vertexShader=W3+c.vertexShader,c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),c.vertexShader=c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),c.vertexShader=c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>r()+"-sill-wind-v369g"}var Va=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }


float hwNear(){
  float d=1./gl_FragCoord.w;
  return .104*(1.-smoothstep(60.,65.,d))+.77*(1.-smoothstep(9.,44.,d));
}
`,Yr=16,An={rect:{value:Array.from({length:Yr},()=>new zt(0,0,-1,-1))},no:{value:new Float32Array(Yr)},span:{value:Array.from({length:4},()=>new Se(0,0))},kind:{value:new Float32Array(Yr)},n:0},zs=[];function gd(e,o=!1,n=-3.52,t=1.47){if(An.n>=Yr)return;let a=e.max.x-e.min.x,r=e.max.z-e.min.z,c={rect:null,wall:0,kind:o?1:0,no:An.n++};r<a?(c.rect=[e.min.x,e.min.y,e.max.x,e.max.y],c.wall=e.min.z>n?0:1):(c.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],c.wall=e.min.x<t?2:3),zs.push(c),zs.sort((s,h)=>s.wall-h.wall||s.no-h.no),zs.forEach((s,h)=>{An.rect.value[h].fromArray(s.rect),An.kind.value[h]=s.kind,An.no.value[h]=s.no}),An.span.value.forEach((s,h)=>s.set(zs.filter(d=>d.wall<h).length,zs.filter(d=>d.wall<=h).length))}var vd=`uniform vec4 uHwOpen[${Yr}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Yr}], uHwOpenKind[${Yr}];
`,xd=`{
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
}`,yd=`{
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
}`,wd=`{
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
}`,Ed=`{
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
}`;var Bd=Go.has("house");function Id(e,o,n,t,a,r,c=!1){let s=h=>new o.Color(...h.map(d=>d/255)).convertSRGBToLinear();e.onBeforeCompile=h=>{Object.assign(h.uniforms,{uChimneySun:n,uChimneyLive:r,uChimneyLit:{value:s(c?[103,106,98]:Bd?[152,120,92]:[169,155,128])},uChimneyShade:{value:s(c?[43,47,43]:Bd?[54,41,26]:[49,54,45])},uChimneyMedian:{value:s(c?[147,151,149]:[197,177,151])},uShMatrix:t.matrix,uShMap:t.map,uShSize:t.size,uShOn:t.on,uShLite:t.lite}),h.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),h.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+Va+a+h.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${c?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${c?"":Ed}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"weathered-chimney-v568-plain-"+c}var bd=`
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
`;var Fo={half:55,near:200,far:700},Cd={tan:.012,max:.5},l0=e=>e.toFixed(4),Ls="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",Md=`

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
 float shK=4096./uShSize.x,texM=${l0(2*Fo.half)}/uShSize.x,rFar=${l0(Cd.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${l0(Fo.far-Fo.near)}*${l0(Cd.tan)}/texM;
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
`,go=pr+Ri+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${Md}vec3 sceneShadeTint(float lit){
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
`,U3=`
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
`,q3=`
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
`,Sd="vec3(.97815,0.,.20791)",Fs=`
#ifdef SHADE_AT_POINTS
${pr}
uniform sampler2D uShMap; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${Md}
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
`;function qo(e,o,n,t,{wind:a=!1,turf:r=!1,glass:c=!1,roof:s=!1,bark:h=!1,soft:d=!1,stiff:m=!1,skim:f=!1,trim:u=!1,leafy:A=!1,low:l=!1,houseCentre:p=null,bank:g=null,ground:I=null}={}){let w=!!e.userData.glints,x=e.onBeforeCompile,E=e.customProgramCacheKey.bind(e);e.onBeforeCompile=y=>{x(y),(r||h||u)&&(y.uniforms.uGardenBrush=rn()),s&&(y.uniforms.uLimeTile=ya.lime),y.vertexShader=y.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(y.uniforms,{uSceneSun:o,uSceneLive:t,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),u&&(y.uniforms.uHouseCentre={value:p},y.uniforms.uTimber=dr()),r&&I&&Object.assign(y.uniforms,I.uniforms),r&&I&&g&&Object.assign(y.uniforms,{uSea:g.level,uBankTime:g.time});let v=f&&g;v&&Object.assign(y.uniforms,{uSkimSea:g.level,uSkimTime:g.time});let i=r&&I&&!a;y.vertexShader=(i?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+Ls+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(s?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(a?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+y.vertexShader.replace("#include <project_vertex>",`${s?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${a?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${s?".012":f?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${m?"+uSceneSun*.9":""},1.);`}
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
`+U3+q3+y.fragmentShader);let B=r&&I?`uniform mat4 uShMatrix;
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
   ${h?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${r||h||A||w?"":`shFaces=${s?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${s?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${r&&I?"apronShadow(vSceneGround)":f?"timberShadow()":h||m?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${r?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${r&&I?"earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${r&&I&&g?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${Sd})*sign(dot(sceneKey,${Sd}))*(1.-smoothstep(9.,18.,away))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*(1.-smoothstep(16.,40.,away))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:A?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${l?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      vec3 look=vSceneWorld-cameraPosition; float away=length(look), against=max(0.,dot(look/away,sceneKey));
      float through=against*against*against*sceneVisibility*(1.-smoothstep(9.,26.,away));
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${l?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${r?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${r?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${r&&I?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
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
    ${Go.has("house")?yd:"outgoingLight*=1.-.22*roofFar*(1.-smoothstep(.0,.13,fract(v/.95)));"}

    ${wd}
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
  `,S=c?"vec2 q = vGlassUv;":"#include <opaque_fragment>";y.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(u?hr+" uniform vec3 uHouseCentre;":"")+(s?" varying vec3 vRoofLocal, vSlopeNormal;"+_i+Va+ki+Df:"")+`
`+go+(r&&I?Ln:"")+(r&&I&&g?Of:"")+(v?bd:"")+B+C+y.fragmentShader.replace(S,b+S)},e.customProgramCacheKey=()=>E()+"-scene-light-v713-"+(s?"hw-":"")+(m?"stiff-":"")+(f?"skim-":"")+(A?"leafy-":"")+(l?"low-":"")+(w?"glints-":"")+[a,r,c,s,h,d,u,!!I,!!(r&&I&&g)].join("-"),e.needsUpdate=!0}function Qd(e,o=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(o)||/^WEB_Illustrated(Bark|Leaf)/.test(o)||/^WEB_petal_/.test(o)}var A0=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,Rd=go.slice(go.indexOf("vec3 sceneTurfTint("),go.indexOf("float sceneFacing("));function kd(e,o,n,t,a){let r=[],c=[],s=[],h=[],d=[-1,1],m=2477,f=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296;function u(A,l){let p=Hf(A,l),g=A1(A,l);if(p>.46||f()+.92*p>1.13*g-.28||Ia(A,l,n,t)<.63)return;let I=e(A-.18,l)-e(A+.18,l),w=e(A,l-.18)-e(A,l+.18),x=Math.atan2(w,I),E=x+.8*(f()-.5),y=Math.cos(x),v=Math.sin(x),i=.62+.25*g+.36*f(),B=new rt(6260064),C=new rt(13752944).lerp(new rt(10009956),f());for(let b=0;b<4;b++){let S=E+(b-1.5)*.69+.46*(f()-.5),k=Math.cos(S),T=Math.sin(S),_=(f()-.5)*.11,R=.039+.043*(b%2),Q=A-y*R-v*_,D=l-v*R+y*_,M=e(Q,D)-.017,z=i*(.094+.097*f()),H=i*(.154+.184*f()),W=i*(.009+.007*f()),$=(.95+.2*f())*z,K=Math.min(.57,Math.sqrt(2.2*$)),re=C.clone().multiplyScalar(.85+.32*f()),O=B.clone().lerp(re,.26),J=B.clone().lerp(re,.61),ee=r.length/3,ae=b%2?.6:-.6,Z=(L,F,Y,V,U)=>{let P=Y+ae*L*(1-U)*.28;r.push(Q+k*L-T*P,M+F+ae*Y,D+T*L+k*P);let N=Y<0?.89:1.06;c.push(V.r*N,V.g*N,V.b),s.push(Q,M,D,U*K)};for(let L of d)Z(0,0,L*W*.12,B,0);for(let L of d)Z(.23*H,.41*z,L*W*.89,O,.33);for(let L of d)Z(.56*H,.755*z,L*W*.53,J,.66);Z(H,$,0,re,1);for(let L=ee;L<ee+4;L+=2)h.push(L,L+2,L+1,L+1,L+2,L+3);h.push(ee+4,ee+6,ee+5)}}if(a){let{N:A,x0:l,z0:p,cw:g,ch:I,h:w}=a,x=.0225;for(let E=0;E<A-1;E++)for(let y=0;y<A-1;y++){let v=y+A*E,i=w[v],B=w[v+1],C=w[v+A],b=l+(y+.5)*g,S=p+(E+.5)*I;i<x!=B<x&&u(b+g*(x-i)/(B-i),S),i<x!=C<x&&u(b,S+I*(x-i)/(C-i))}}return Hs(r,c,s,h,o,"path_grass")}function Hs(e,o,n,t,a,r,c=null){let s=new ct;s.setAttribute("position",new $e(e,3)),s.setAttribute("color",new $e(o,3)),s.setAttribute("baseAndT",new $e(n,4)),s.setIndex(t);let h=new Float32Array(e.length);for(let f=1;f<h.length;f+=3)h[f]=1;s.setAttribute("normal",new Me(h,3));let d=new kt({side:nt,vertexColors:!0});d.customProgramCacheKey=()=>c?"verge-near-"+c:"verge",d.onBeforeCompile=f=>{f.fragmentShader&&(f.fragmentShader=f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
${c?`      transformed=mix(transformed,base,smoothstep(${c[0].toFixed(1)},${c[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let m=new He(s,d);return m.name=r,m}var{sin:qn,cos:jr,PI:Dd,hypot:V3,sqrt:K3}=Math,rl=2*Dd,Y3=[20,27],j3=[12,27],J3=[[0,.16,1,.06,.26],[0,.4,1,.02,.34],[0,.43,1,.1,.2],[0,.6,-1,.04,.32],[0,.73,1,.04,.28],[1,.16,-1,.04,.26],[1,.36,1,.04,.32],[1,.4,1,.12,.18],[1,.62,-1,.04,.3],[1,.8,1,.06,.26]];function X3([e,o,n,t]){let a=e?s1:a1,r=Math.min(a.length-2,Math.floor(o*(a.length-1))),c=a[r],s=a[r+1],h=V3(s[0]-c[0],s[1]-c[1])||1,d=n*(o1(o*18,e)*.92+.2+t);return[c[0]-(s[1]-c[1])/h*d,c[1]+(s[0]-c[0])/h*d]}var al=[[0,0],[.4,.34],[.47,.7],[.25,.98],[0,.84],[-.25,.98],[-.47,.7],[-.4,.34]];function Td(e,o,n=()=>!1,t=!1){let a=764,r=()=>{a=a+1831565813|0;let l=Math.imul(a^a>>>15,1|a);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296},c=[],s=[],h=[],d=[],m=(l,p,g,I,w,x)=>(c.push(l,p,g),s.push(...I),h.push(...w,x),c.length/3-1),f=0,u=0;for(let l of J3){let[p,g]=X3(l),I=l[4],w=Math.round(I*I*(t?520:1050));for(let x=0;x<w;x++){let E=K3((x+.5)/w),y=x*2.39996+.5*r(),v=1+.22*qn(3*y+p)+.12*qn(5*y+g),i=p+I*E*v*jr(y)*1.2,B=g+I*E*v*qn(y),C=e(i,B);if(C==null||C<.1||n(i,B,.06))continue;let b=E<.8&&r()<.035,S=(b?.17:.026+.105*(1-E*E))*(.8+.4*r()),k=[i,C,B],T=r()*rl,_=.86+.28*r(),R=r()<.1?1:0,Q=.035*jr(T),D=.035*qn(T),M=i+Q,z=C+S,H=B+D,W=m(i-.0022*qn(T),C-.01,B+.0022*jr(T),[.05,.11,.035],k,0),$=m(i+.0022*qn(T),C-.01,B-.0022*jr(T),[.05,.11,.035],k,0),K=m(M,z,H,[.17,.3,.09],k,.5);if(d.push(W,$,K),b){u++;let Z=.0125,L=3,F=7,Y=c.length/3;for(let V=0;V<=L;V++)for(let U=0;U<F;U++){let P=V/L*Dd*.92,N=U/F*rl+V*.45,q=Z*qn(P+.06)*(1+.2*((U+V)%2)),ne=V/L;m(M+q*jr(N),z+Z*(1-jr(P))-.004,H+q*qn(N),[.52+.28*ne,.42+.32*ne,.36+.26*ne],k,.5)}for(let V=0;V<L;V++)for(let U=0;U<F;U++){let P=Y+V*F+U,N=Y+V*F+(U+1)%F;d.push(P,N,P+F,N,N+F,P+F)}continue}f++;let re=(.036+.017*r())*(1-.18*E),O=.1+.22*r(),J=[.115*_,.285*_,.08*_],ee=[(.205+.07*R)*_,.425*_,(.11-.02*R)*_],ae=[.4*_,.56*_,.25*_];for(let Z=0;Z<3;Z++){let L=T+Z/3*rl+.12*(r()-.5),F=jr(L),Y=qn(L),V=(N,q,ne,ie)=>m(M+re*(F*q-Y*N),z+re*ne,H+re*(Y*q+F*N),ie,k,.5),U=c.length/3,P=V(0,.52,O*.52-.1,ae);for(let[N,q]of al)V(N,q,O*q+.22*Math.abs(N)-.16*q*q,q<.05?J:ee);for(let N=0;N<al.length;N++)d.push(P,U+1+N,U+1+(N+1)%al.length)}}}let A=Hs(c,s,h,d,o,"path_clover",t?j3:Y3);return A.userData.leaves=f,A.userData.heads=u,A}var Br={x:-7.86,z:-19.78,half:[.622,2.778]};function $3(e,o){let n=e-Br.x,t=o-Br.z;return Math.hypot(f0(0,Ir(.849*n+.529*t)-Br.half[0]),f0(0,Ir(.529*n-.849*t)-Br.half[1]))}function Z3(e,o,n){let t=$3(e,o),a=Jr(1,f0(0,(n-.036)/.014));if(t<.01||t>.72||!a)return 0;for(let[r,c]of i1)if((e-r)**2+(o-c)**2<.52**2)return 0;return a*(.8+.2*Jr(1,t/.45))}var{min:Jr,max:f0,abs:Ir,sin:Ns,cos:Ps,sqrt:sl,PI:il}=Math,ev=.62;function _d(e,o){return Ir(e-Fn.x)<Fn.w/2+.2&&o>0||Ir(e-1.466)<1.16&&o<-7?0:o>0&&Jr(Ir(e+1.921),Ir(e-5.838))<.62?.55:1}var cl=[new rt(6063680),new rt(10011234)],zd=[new rt(7310652),new rt(11979872)],tv=[new rt(6457918),new rt(9942611)],ov=[new rt(9075524),new rt(15519882)],nv=[28,44];function ll(e,o){let n=[],t=[],a=[],r=[],c=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function s(d,m,f,u,A,l,p,g,[I,w],x){let E=n.length/3,y=-A,v=u,i=.86+.28*c(),B=(S,k)=>{let T=g*S*S,_=p*k*(S<.01?.45:1),R=I.clone().lerp(w,S**1.2);n.push(d+u*T+y*_,m+l*S*(1-.13*S*g/l),f+A*T+v*_);let Q=i*(k<0?.9:1.05)*(.78+.22*Jr(1,S*2.4));t.push(R.r*Q,R.g*Q,R.b*Q),a.push(d,m,f,S*x)},C=o?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[S,k]of C)B(S,-k),B(S,k);B(1,0);let b=E+C.length*2-2;for(let S=E;S<b;S+=2)r.push(S,S+2,S+1,S+1,S+2,S+3);r.push(b,b+2,b+1)}return{rand:c,blade:s,sown:(d,m)=>{let f=Hs(n,t,a,r,d,m,o?nv:null),u=f.geometry.index;return f.userData.lod={near:u,far:new Me(new u.array.constructor(0),1),on:"near"},f}}}function Ld(e,o,n,t=!1,a=!1){let r=new Oe().fromArray(n).invert(),c=new te,s=new te,{rand:h,blade:d,sown:m}=ll(4127,t),{x:[f,u],z:[A,l]}=Et;for(let[p,g,I,w,x,E,y]of[[f,l,1,0,0,1,u-f],[f,A,1,0,0,-1,u-f],[f,A,0,1,-1,0,l-A],[u,A,0,1,1,0,l-A]])for(let v=-.04;v<y+.04;v+=.06+.085*h()){let i=.5+.5*Ns(v*2.1+p*3+g)*Ps(v*.83+g*2+1),B=.015+.1*h()*h(),C=p+I*v+x*B,b=g+w*v+E*B,S=_d(C,b),k=h()>.34+.8*i,T=h()<.13,_=h()<.1,R=h();if(!S)continue;c.set(C,0,b).applyMatrix4(r);let Q=e(c.x,c.z)+yc(c.x,e(c.x,c.z),c.z,n)-.03,D=k?.1+.07*h():S*(.17+.28*i*(.45+.55*h())),M=t||k?3:T?4:5;for(let z=0;z<M;z++){let H=((z+.5)/M-.5)*il*.92+(h()-.5)*.35,W=x*Ps(H)+I*Ns(H),$=E*Ps(H)+w*Ns(H);s.set(W,0,$).transformDirection(r);let K=_&&z===1,re=D*(K?1.45:.62+.55*h())*(T?.62:1),O=K?.0045:T?.03+.014*h():.014+.013*h();d(c.x+(h()-.5)*.05*s.z,Q,c.z-(h()-.5)*.05*s.x,s.x,s.z,re,O*(t?T?.8:1.25:1),re*(K?.22:T?.95:.34+.5*h()),K?ov:R+.3*h()>.58?zd:cl,Jr(.42,sl(f0(.02,re))*.62))}}for(let[p,g,I,w,x,E,y]of[[f,l,1,0,0,1,u-f],[f,A,1,0,0,-1,u-f],[f,A,0,1,-1,0,l-A],[u,A,0,1,1,0,l-A]]){let v=Math.round(y*(t?30:34));for(let i=0;i<v;i++){let B=-.5+(y+1)*h(),C=.1+ev*h(),b=p+I*B+x*C,S=g+w*B+E*C,k=2*il*h(),T=h(),_=h(),R=h();if(!_d(b,S)||E>0&&Ir(b-Fn.x)<Fn.w/2+.4+.5*C||E<0&&Ir(b-1.466)<1.3)continue;c.set(b,0,S).applyMatrix4(r);let Q=e(c.x,c.z),D=Q+yc(c.x,Q,c.z,n)-.03,M=(.13+.17*_)*(.7+.55*C);s.set(Ps(k),0,Ns(k)),d(c.x,D,c.z,s.x,s.z,M,(.015+.014*_)*(t?1.4:1),M*(.25+.45*R),T>.55?zd:cl,Jr(.42,sl(M)*.62))}}if(a)for(let p=0,g=t?2600:4200;p<g;p++){let I=(2*h()-1)*(Br.half[0]+.8),w=(2*h()-1)*(Br.half[1]+.8),x=Br.x+.849*I+.529*w,E=Br.z+.529*I-.849*w,y=2*il*h(),v=h(),i=h(),B=h(),C=e(x,E),b=Z3(x,E,C);if(!b)continue;let S=b*(.12+.15*i);d(x,C-.012,E,Ps(y),Ns(y),S,(.0075+.0075*i)*(t?1.5:1),S*(.25+.5*B),v>.5?tv:cl,Jr(.42,sl(S)*.62))}return m(o,"wall_grass")}var Hd=e=>[[8826192,13886588],[8102990,11850088]].map(([o,n])=>[new rt(o).multiplyScalar(1+.5*e),new rt(n).multiplyScalar(1+.7*e)]),rv=Hd(1),av=Hd(.12),{min:Fd,max:Al,sin:sv,cos:iv,sqrt:cv,PI:lv}=Math,Ka={f:[-3.1,3.2],r:[-3.2,2.6]};function Av(e,o,n){let{things:t,feet:a,edge:r}=a0(e,o),c=Fd(1,Al(0,(n-.07)/.1));return t<.015||r>.16||!c?0:c*(.66+.34*Fd(1,Al(0,(r+.3)/.55)))*(a<0?.55:1)}function Nd(e,o,n=!1){let{rand:t,blade:a,sown:r}=ll(7841,!0),c=n?12500:24e3;for(let s=0;s<c;s++){let h=at.x+Ka.f[0]+(Ka.f[1]-Ka.f[0])*t(),d=at.z+Ka.r[0]+(Ka.r[1]-Ka.r[0])*t(),m=2*lv*t(),f=t(),u=t(),A=t(),l=t(),p=e(h,d),g=p==null?0:Av(h,d,p);if(!g||l>1.1-4*Al(0,a0(h,d).edge))continue;let I=g*(.065+.065*u);a(h,p-.006,d,iv(m),sv(m),I,(.004+.0036*u)*(n?1.6:1),I*(.22+.55*A),(a0(h,d).edge<-.24+.16*l?rv:av)[f>.45?0:1],.3*cv(I))}return r(o,"camp_grass")}var Pd=`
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
`;var fv=Go.has("house"),Gd={front:4.24,rear:4.28};function Od(e,o,n,t,a,r,c){let s=d=>new o.Color(...d.map(m=>m/255)).convertSRGBToLinear(),h={uPlasterCenter:{value:new o.Vector3(...n.center)},uPlasterLit:{value:s(n.lit_srgb)},uFrontLit:{value:s(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:s(n.shade_srgb)},uRearShade:{value:s(n.rear_shade_srgb)},uPlasterMedian:{value:s(n.source_median_srgb)},uWearBounds:{value:new o.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:s([127,128,110])},uPlasterSun:t,uPlasterLive:c,uLimeTile:ya.lime,uShMatrix:a.matrix,uShMap:a.map,uShSize:a.size,uShOn:a.on,uShLite:a.lite,uHwOpen:An.rect,uHwOpenSpan:An.span,uHwOpenNo:An.no,uHwOpenKind:An.kind};e.onBeforeCompile=d=>{Object.assign(d.uniforms,h),d.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+_i+ki+Va+vd+Ba+Pd+r.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+d.fragmentShader.replace("#include <opaque_fragment>",`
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

      ${xd}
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
      ${fv?`{


        float far=smoothstep(30.,55.,max(1./gl_FragCoord.w,60.));


        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${Gd.rear},${Gd.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var uv={z:.958,top:4.55},dv={z:.99,top:4.538};function Wd({v:e,tri:o,grain:n}){let t=fr[0],a=(t.x[0]+t.x[1])/2,r=9794382,c=7096885,s=(u,A,l,p,g)=>{o(u,A,l,g),o(u,l,p,g)};function h(u,A,l,p,g,I,w,x,E,y,v=!1){let i=b=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([S,k])=>{let T=S*g/2,_=k*I/2,R=u(A+T,l+_,p+b);return R.uv=v?[_+l,T+A+b,.8]:[T+A,_+l+b,.8],R}),B=i(0),C=i(w);n(b=>b.uv),s(...C,x),s(...B.slice().reverse(),E);for(let b=0;b<4;b++){let S=(b+1)%4;s(B[b],B[S],C[S],C[b],b===2?y:E)}n(null)}function d(u,A){let l=-6.91+.558*A,p=4.218,g=.683*A,I=(B,C=0)=>{let b=.043-C;return[u(l-b,p+C,B),u(l+b,p+C,B),u(l+b,p+.144,B),u(l-b,p+.144,B)]},w=I(.01),x=I(.244),E=I(.25,.005);for(let B of[0,1,3]){let C=(B+1)%4;n(b=>[b.z+g,(B?b.y:b.x)+.59*g,.8]),s(w[B],w[C],x[C],x[B],c),s(x[B],x[C],E[C],E[B],r)}let y=.33*Math.sin(A*2.64);n(B=>{let C=B.x-a-l,b=C/.038+y;return[g+1.6*C,.37*g+.87*(B.y-p)-.016*b*b,.9]});let v=E[0],i=E[3];for(let B=1;B<=4;B++){let C=E[0].clone().lerp(E[1],B/4),b=E[3].clone().lerp(E[2],B/4);s(v,C,b,i,r),v=C,i=b}n(null)}function m(){let u=(A,l,p)=>e(a+A,l,t.hinge[1]+p);for(let A=0;A<23;A++)d(u,A);f(e,uv)}function f(u,{z:A,top:l}){let p=-5.355,g=0;for(;p<8.285;){let I=Math.min(.36+.13*(.5+.5*Math.sin(g*2.39)),8.285-p),w=l+.006*Math.sin(g*1.73),x=.004*Math.sin(g*3.1+.6);h(u,p+I/2,(w+l-.08)/2,A-.03+x,I+.001,w-l+.08,.03,[10324588,10982517,9732452][g%3],8219731,11574396),p+=I,g++}h(u,1.465,l-.041,A-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:m,rear:()=>f((u,A,l)=>e(2.93-u,A,-7.025-l),dv)}}function Ud(e){for(let o=0;o<e.count;o++){let n=e.getZ(o),t=e.getY(o),a=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;t>a&&t>4.3&&e.setY(o,a)}}var Vn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Ya={v:.508,height:.056,run:.42};function qd(e){let{position:o,uv:n}=e.attributes,t=e.index,a=new Set,r=new Set;for(let s=0;s<t.count;s+=3){let h=[t.getX(s),t.getX(s+1),t.getX(s+2)],d=h.every(m=>(o.getX(m)<-4.95||o.getX(m)>7.87)&&o.getY(m)>4.3&&n.getY(m)>.74&&n.getY(m)<.775);h.forEach(m=>(d?a:r).add(m))}let c=0;for(let s of a)if(!r.has(s)){let h=o.getX(s),d=o.getY(s),m=o.getZ(s),f=d+.8167*Math.abs(m+3.5125)-8.057,u=Math.min(1,Math.max(0,h<0?-4.98-h:h-7.91)/.4);n.setXY(s,m*Ya.run,Ya.v+Ya.height*Math.min(1,Math.max(0,u>.9?.5+f*3.2:u*.5))),c++}return{count:c,shared:a.size-c}}function Vd(e){let{position:o,uv:n}=e.attributes,t=e.index,a=u=>{let A=o.getX(u),l=o.getY(u),p=o.getZ(u);return(A<Vn.x[0]||A>Vn.x[1])&&l>Vn.y[0]&&l<Vn.y[1]&&p>Vn.z[0]&&p<Vn.z[1]},r=u=>o.getX(u)>7.89&&o.getY(u)>.004&&o.getY(u)<.09&&o.getZ(u)>-5.85&&o.getZ(u)<-4.57,c=u=>o.getX(u)>7.88&&o.getX(u)<7.915&&o.getZ(u)>.705&&o.getZ(u)<.74&&o.getY(u)>3.9&&o.getY(u)<4.74,s=new Set,h=new Set,d=0,m=0;for(let u=0;u<t.count;u+=3){let A=[t.getX(u),t.getX(u+1),t.getX(u+2)];if(A.every(r)){for(let p=1;p<3;p++)t.setX(u+p,A[0]);d++}if(A.every(c)){for(let p=1;p<3;p++)t.setX(u+p,A[0]);m++}let l=A.every(a)?s:h;A.forEach(p=>l.add(p))}let f=0;for(let u of s)if(!h.has(u)){let A=o.getX(u),l=o.getY(u),p=o.getZ(u);n.setXY(u,(A+p)*Ya.run,Ya.v+Ya.height*(l-Vn.y[0])/(Vn.y[1]-Vn.y[0])),f++}return{count:f,shared:s.size-f,planks:d,ribbons:m}}function Kd(e,o,n,t=[],a=!1){let r=(w,x,E)=>new e.Vector3(w,x,E),c=[],s=[],h=[],d=null;function m(w,x,E,y){let v=new e.Color(y);for(let i of[w,x,E])c.push(i.x,i.y,i.z),s.push(v.r,v.g,v.b),d?h.push(...d(i)):h.push(0,0,0)}function f(w,x,E,y){let v=x.clone().sub(w).normalize(),i=v.clone().cross(Math.abs(v.z)<.9?r(0,0,1):r(0,1,0)).normalize(),B=v.clone().cross(i),C=b=>i.clone().multiplyScalar(E*Math.cos(b*Math.PI/3)).addScaledVector(B,E*Math.sin(b*Math.PI/3));for(let b=0;b<6;b++){let S=C(b),k=C(b+1),T=w.clone().add(S),_=x.clone().add(S),R=w.clone().add(k),Q=x.clone().add(k);m(T,R,_,y),m(R,Q,_,y),m(x,_,Q,y)}}function u(w){let x=new e.BufferGeometry;x.setAttribute("position",new e.Float32BufferAttribute(c,3)),x.setAttribute("color",new e.Float32BufferAttribute(s,3)),x.computeVertexNormals(),x.computeBoundingBox(),x.computeBoundingSphere();let E=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});x.setAttribute("mill",new e.Float32BufferAttribute(h,3)),E.customProgramCacheKey=()=>"painted-sills",E.onBeforeCompile=v=>{v.uniforms.uTimber=dr(),v.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),v.fragmentShader=hr+`varying vec3 vMill;
`+v.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)},o(E);let y=new e.Mesh(x,E);return y.name=w,y.userData.doorHardware=!1,y.userData.houseWarp=!0,y.userData.keepPainted=!0,y.receiveShadow=!0,n.add(y),y}let A=w=>{let x=w.geometry.boundingBox;return x.max.x-x.min.x<x.max.z-x.min.z?"gable":x.min.z>-3.52?"front":"rear"},l=0;function p(w,x,E,{door:y,pair:v,wall:i,underEave:B,sunk:C=0}){let b=x/2,S=E/2,k=y?.092:.066,T=[4601385,11045210,7760717,11835493,5589042];function _(M,z,H,W,$,K,re,O=T){let J=$/2,ee=Math.min(.011,J*.42),ae=[[-J,K],[-J,re-ee],[-J+ee,re],[J-ee,re],[J,re-ee],[J,K]],Z=++l*.381;function L(V){return ae.map(([U,P])=>{let N=M?w(z+U,H+V,P):w(z+V,H+U,P);return N.boardUV=[V+Z,U+P*.46+Z*.37,1],N})}let F=L((M?-1:1)*W/2),Y=L((M?1:-1)*W/2);d=V=>V.boardUV;for(let V=0;V<5;V++)m(F[V],F[V+1],Y[V],O[V]),m(Y[V],F[V+1],Y[V+1],O[V]),V>0&&V<5&&(m(F[0],F[V],F[V+1],6047541),m(Y[0],Y[V],Y[V+1],7559744));d=null}let R=[3615524,7821113,5325358,8874305,4272676],Q=b+(y?.006:-.025),D=2*(Q+k);for(let M of[-1,1]){let z=M*(Q+k/2);_(!0,z,0,E,k,-.028,.053-C),_(!0,M*(Q+.008),0,E,.016,.049,.067,R);for(let H of[S-.072,.082-S])f(w(z,H,.05),w(z,H,.058),.007,5193004)}if(B)i==="front"?(_(!1,0,S+.028,D,.056,-.026,.065),l+=2,_(!1,0,S+.064,D+.056,.022,.008,.094,R)):(l+=3,_(!1,0,S+.069,D+.104,.022,.008,.118,R));else{if(_(!1,0,S+.031,D,.062,-.026,.064),_(!1,0,S+.069,D+.044,.018,-.019,.077,R),_(!1,0,S+.095,D+.106,.034,-.025,y?.16:.108),v&&_(!0,0,0,E,.082,-.012,.063),y||v)return;_(!1,0,S+.117,D+.119,.013,.008,.116,R)}for(let M of[-S*.685,S*.67]){let z=Q-.011;f(w(z,M-.042,.071),w(z,M+.042,.071),.012,5784622),f(w(z,M+.028,.071),w(z,M+.043,.071),.013,12095838)}if(i==="front"){_(!1,0,-S-.026,D,.055,-.026,.053);return}_(!1,0,-S-.063,D-.071,.072,-.032,.054,R),_(!1,0,-S-.015,D+.102,.049,-.036,.157),_(!1,0,-S-.047,D+.067,.017,.021,.135,R);for(let M of[-1,1]){let z=M*(b-.053),H=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],W=re=>H.map(([O,J])=>w(z+re*.025,O-S,J)),$=W(-1),K=W(1);for(let re=1;re<$.length;re++)m($[re-1],K[re-1],$[re],5323305),m(K[re],K[re-1],$[re],6769974),re>1&&(m($[0],$[re-1],$[re],5654063),m(K[0],K[re-1],K[re],8480330))}}let g=Wd({v:r,tri:m,grain:w=>{d=w}}),I={};for(let w of[...t].sort((x,E)=>A(x).localeCompare(A(E)))){let T=function(R,Q,D,M,z){let H=D*.5,W=[[-M,-.003],[-M,z-.005],[-M*.65,z],[M*.65,z],[M,z-.005],[M,-.003]],$=W.map(([O,J])=>R?k(Q+O,-H,J):k(-H,Q+O,J)),K=W.map(([O,J])=>R?k(Q+O,H,J):k(H,Q+O,J)),re=R?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let O=0;O<5;O++)m($[O],$[O+1],K[O],re[O]),m(K[O],$[O+1],K[O+1],re[O])},x=A(w),E=I[x]??={start:c.length/3,count:0};if(!E.count&&a&&x!=="gable"){x==="front"?g.porch():g.rear();let R=fr[x==="front"?0:1];p((Q,D,M)=>r((R.x[0]+R.x[1])/2+R.side*Q,(R.y[0]+R.y[1])/2+D,R.hinge[1]+R.side*M),R.x[1]-R.x[0],R.y[1]-R.y[0],{door:!0,sunk:x==="rear"?.035:0})}let y=w.geometry.boundingBox,v=y.getCenter(r()),i=y.getSize(r()),B=i.z>i.x,C=B?r(Math.sign(v.x-1.47),0,0):r(0,0,Math.sign(v.z+3.52)),b=r(0,1,0).cross(C),S=Math.max(i.x,i.z),k=(R,Q,D)=>v.clone().addScaledVector(b,R).addScaledVector(C,D).setY(v.y+Q);f(k(-.038,.005,.036),k(.022,.005,.036),.009,6705206),f(k(.018,.005,.036),k(.03,.028,.04),.01,11962696),T(!0,0,.94*i.y,.016*S,.026),T(!1,0,.91*S,.009*i.y,.02);for(let R of[-1,1])T(!0,R*.452*S,.94*i.y,.012*S,.022),T(!1,R*.462*i.y,.92*S,.008*i.y,.023);x==="rear"&&v.y<2.4&&v.x>3?v.x<4.666&&p((R,Q,D)=>k(R-S*.5,Q,D),2*S,i.y,{pair:!0}):p(k,S,i.y,{wall:x,underEave:!B&&v.y>2.4}),E.count=c.length/3-E.start}c.length&&(u("window_beads").userData.sashRanges=I)}var{sin:fn,cos:Xr,PI:Sn,min:ja,max:u0,hypot:Yd}=Math,fl=2*Sn,Xd=100,$d=200,hv={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},st=hv,ul={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},Zd=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function eh(e,o){let[n,t]=Zd(o),a=(d,m,f)=>[o.x[0]+d,o.y[0]+m,o.hinge[1]+o.side*f],r=[],c=e.count;e.shift=d=>{let m=a(...d);return r.push(m),m};function s(d,m){let f=e.index.length,u=a(...d);m();let A=0;for(let l=f;l<e.index.length;l+=3){let[p,g,I]=[0,1,2].map(w=>r[e.index[l+w]-c].map((x,E)=>x-u[E]));A+=p[0]*(g[1]*I[2]-g[2]*I[1])+p[1]*(g[2]*I[0]-g[0]*I[2])+p[2]*(g[0]*I[1]-g[1]*I[0])}if(A<0)for(let l=f;l<e.index.length;l+=3){let p=e.index[l+1];e.index[l+1]=e.index[l+2],e.index[l+2]=p}}function h(d,[m,f],u,A,{r:l=.005,id:p=1,kind:g=st.wood,edges:I=[g,g],rows:w=4,dip:x=0,ends:E=!0}={}){let y=(u[0]+u[1])/2,v=(u[1]-u[0])/2,i=(m+f)/2,B=(_,R)=>x&&R>y?x*u0(0,1-((_-i)/(.4*(f-m)))**2)**2:0,C=(_,R,Q)=>{let D=R-B(_,R);return d==="y"?[R,_,Q]:[_,D,Q]},b=l>0,S=b?[[[u[0]+l,A[1]],[u[1]-l,A[1]],g],[[u[1]-l,A[1]],[u[1],A[1]-l],st.arris],[[u[1],A[1]-l],[u[1],A[0]+l],I[1]],[[u[1],A[0]+l],[u[1]-l,A[0]],st.arris],[[u[1]-l,A[0]],[u[0]+l,A[0]],g],[[u[0]+l,A[0]],[u[0],A[0]+l],st.arris],[[u[0],A[0]+l],[u[0],A[1]-l],I[0]],[[u[0],A[1]-l],[u[0]+l,A[1]],st.arris]]:[[[u[0],A[1]],[u[1],A[1]],g],[[u[1],A[1]],[u[1],A[0]],I[1]],[[u[1],A[0]],[u[0],A[0]],g],[[u[0],A[0]],[u[0],A[1]],I[0]]],k=([_,R])=>[ja(u[1]-l,u0(u[0]+l,_)),ja(A[1]-l,u0(A[0]+l,R))],T=b?[[m,m+l,1,0],[m+l,f-l,w],[f-l,f,1,1]]:[[m,f,w]];e.id=p,s(C(i,y,(A[0]+A[1])/2),()=>{for(let[_,R,Q]of S)for(let[D,M,z,H]of T)e.net(z,1,(W,$)=>{let K=[_[0]+(R[0]-_[0])*W,_[1]+(R[1]-_[1])*W],re=D+(M-D)*$;(H===0&&$===0||H===1&&$===1)&&(K=k(K)),e.put(C(re,...K),re-i,K[0]-y,H===void 0?Q:st.arris)});if(E)for(let _ of[m,f])e.net(1,1,(R,Q)=>e.put(C(_,u[0]+l+R*2*(v-l),A[0]+l+Q*(A[1]-A[0]-2*l)),R*2*v,Q*(A[1]-A[0]),st.end));if(E){let _=e.index.length;for(let R=_-6;R<_;R+=3){let Q=e.index[R+1];e.index[R+1]=e.index[R+2],e.index[R+2]=Q}}})}return{W:n,H:t,at:a,solid:s,stock:h}}function jd(e,o,n){let{a:t,y:a,w:r,tall:c}=e,s=r+n;if(!c)return Array.from({length:o+1},(m,f)=>[t+s*Xr(f/o*fl),a+s*fn(f/o*fl)]);let h=Array.from({length:o-5},(m,f)=>[t+s*Xr(f/(o-6)*Sn),a+.04+s*fn(f/(o-6)*Sn)]),d=a-c-n;return[...h,h.at(-1),[t-s,d],[t-s,d],[t+s,d],[t+s,d],h[0]]}function mv(e,o,n){let t=ul[o.id],{W:a,H:r,solid:c,stock:s}=eh(e,o),h=-pc,d=0;t.planks.forEach((g,I)=>{let w=I===t.planks.length-1,x=w?a:d+g,E=.0011*fn(I*2.4+1);s("y",[.004,r],[d,x],[h-E,E],{r:n?.0058:0,id:I+1,edges:[I?st.dark:st.wood,w?st.wood:st.dark],rows:4}),d=x});for(let[g,I]of t.straps.entries()){s("a",[.046,a-.046],[I-t.ledge,I+t.ledge],[h-.03,h+.001],{r:n?.009:0,id:8+g,rows:4});let w=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],x=n?w:w.filter((E,y)=>[0,1,4,6,9,11,13].includes(y));if(e.id=20+g,c([.11,I,-.002],()=>{for(let E=0;E<(n?4:1);E++)e.net(x.length-1,1,(y,v,i,B)=>{let[C,b]=x[B],S=ja(.0042,b*.45),k=.0062-.0016*C/.23,T=n?[[-b,-.002],[-b+S,k],[0,k+(C>.176?.0036:.0012)],[b-S,k],[b,-.002]][E+i]:[i?b:-b,.005];e.put([C,I+T[0],T[1]],C,T[0],st.iron)})}),c([0,I,0],()=>e.turned([0,I,0],[0,1,0],n?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],st.iron,n?8:5)),n)for(let E of[.046,.118])c([E,I,.004],()=>e.turned([E,I,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],st.iron,7));if(n)for(let E=0;E<5;E++){let y=.105+E*(a-.21)/4;c([y,I,h-.029],()=>e.turned([y,I,h-.029],[0,0,-1],[[0,.008],[.0046,0]],st.iron,6))}}let{light:m}=t,f=n?m.tall?30:28:14;for(let[g,I]of[[.001,1],[h-.001,-1]]){e.id=30+I;let w=n?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],x=0,E=w.map(([B])=>jd(m,f,B));c([m.a,m.y,g],()=>e.net(w.length-1,E[0].length-1,(B,C,b,S)=>{b||(x=S?x+Yd(w[S][0]-w[S-1][0],w[S][1]-w[S-1][1]):0),e.put([...E[S][b],g+I*w[S][1]],B*(m.tall?1.05:.75),x,st.turned)}));let y=jd(m,f,.001),v=g+I*.003;c([m.a,m.y,g-I*.02],()=>{let B=e.put([m.a,m.y,v],0,0,st.pane),C=y.map(([b,S])=>e.put([b,S,v],b-m.a,S-m.y,st.pane));for(let b=1;b<C.length;b++)e.index.push(B,C[b-1],C[b])});let i=(B,C,b)=>s(B,C,[b-.0055,b+.0055],I>0?[v-.002,v+.0105]:[v-.0105,v+.002],{r:n?.003:0,id:40,kind:st.turned,rows:1,ends:!1});m.tall?(i("y",[m.y-m.tall,m.y+.04+m.w],m.a),i("a",[m.a-m.w,m.a+m.w],m.y+.012)):(i("y",[m.y-m.w,m.y+m.w],m.a),i("a",[m.a-m.w,m.a+m.w],m.y))}let[u,A]=t.hand;for(let[g,I]of[[.001,1],[h-.001,-1]]){e.id=50;let w=(x,E)=>1+(E<.45?(t.ring?.115:.05)*Xr((t.ring?4:6)*x):0);if(c([u,A,g],()=>e.turned([u,A,g],[0,0,I],n?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],st.iron,n?20:8,w)),n){let x=A-.118;c([u,x,g],()=>e.turned([u,x,g],[0,0,I],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],st.iron,18,E=>1/Yd(Xr(E)/.62,fn(E)/1.25)*1)),c([u,x,g],()=>e.turned([u,x+.006,g+I*.0046],[0,0,I],[[0,.0058],[2e-4,0]],st.dark,10)),c([u,x,g],()=>e.net(1,1,(E,y)=>e.put([u+(E-.5)*(.004+.004*(1-y)),x-.013+y*.018,g+I*.0048],0,0,st.dark)))}if(e.id=50+Xd,c([u,A,g+I*.019],()=>e.turned([u,A,g+I*.019],[0,0,I],n?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],st.iron,n?12:6)),t.ring){let E=n?20:10,y=Array.from({length:E+1},(v,i)=>{let B=i/E*fl+Sn/2;return[u+.046*Xr(B),A-.046+.006+.046*fn(B),g+I*(.03-.012*(1-fn(B)))]});c([u,A-.046,g+I*.03],()=>e.cord(y,v=>.0056+.0026*fn(Sn*v)**4,st.iron,n?6:4,null,[0,0,1]))}else{let x=n?15:6,E=Array.from({length:x+1},(y,v)=>{let i=v/x,B=u0(0,i-.8)/.2;return[u-.15*ja(i/.8,1)-.013*fn(B*Sn*.9),A+.01*fn(i*Sn)-.005*i-.016*(1-Xr(B*Sn*.9)),g+I*(.034+.01*fn(ja(1,i*2.2)*Sn/2))]});c([u-.07,A,g+I*.04],()=>e.cord(E,y=>y<.001||y>.999?4e-4:.0118-.0052*y+.0022*fn(Sn*ja(1,y/.8))**2,st.iron,n?8:5,y=>1+.16*Xr(2*y),[0,0,1]))}}let l=h-.003,p=A+.064;if(s("a",[a-.315,a-.031],[p-.0085,p+.0085],[l-.0085,l],{r:n?.0022:0,id:60+$d,kind:st.iron,rows:2}),e.id=61,n){c([a-.315,p,h],()=>e.turned([a-.305,p,h],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],st.iron,12));let g=a-.165;c([g,p+.012,h-.008],()=>e.cord([[g,p-.024,h+.002],[g,p-.024,h-.012],[g,p-.016,h-.0185],[g,p+.032,h-.0185],[g,p+.04,h-.012],[g,p+.04,h+.002]],.0048,st.iron,6,null,[1,0,0]))}}function pv(e,o,n){let t=ul[o.id],{W:a,solid:r,stock:c}=eh(e,o),s=-pc,h=t.hand[1]+.064;c("a",[-.055,a+.055],[-.052,-.0015],[-.118,o.side>0?.03:.034],{r:n?.008:.004,id:70,kind:st.sill,rows:n?16:6,dip:n?.0085:.006}),n&&(e.id=71,c("y",[h-.038,h+.034],[a-.0275,a-.024],[s-.036,s-.004],{r:.001,id:71,kind:st.iron,rows:1}),c("y",[h-.02,h-.009],[a-.04,a-.026],[s-.03,s-.003],{r:.002,id:71,kind:st.iron,rows:1}),r([a-.038,h,s-.016],()=>e.cord([[a-.036,h-.014,s-.016],[a-.043,h-.008,s-.016],[a-.046,h+.006,s-.016]],m=>.0045-.0015*m,st.iron,5,null,[0,0,1])));let d=wc[o.id];e.shift=m=>m,d1(e,d,o.side,n)}function th(e,o,n){let t=xa();o(t,e,!0);let a=t.index.length;o(t,e,!1);let r=t.geometry(),c=r.index.array,s=new Me(c.slice(0,a),1),h=new Me(c.slice(a),1);return r.setIndex(s),r.computeBoundingBox(),r.computeBoundingSphere(),{geometry:r,lod:{near:s,far:null,on:"near",fine:[{error:n,index:h}]}}}var gv=e=>th(e,mv,.006),vv=e=>th(e,pv,.006),xv=`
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
${h1}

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

`;function Jd(e,o,n,t){let a=ul[e.id],[r,c]=Zd(e),s=wc[e.id],h=(A,l,p,g)=>({value:new zt(A,l,p,g)}),d=new kt({name:n?"door "+e.id+" still":e.paint}),m={uDoorAt:h(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new Se(r,c)},uDoorLight:h(a.light.a,a.light.y,a.light.w,a.light.tall),uDoorHand:h(...a.hand,a.ring?1:0,a.ledge),uDoorStraps:{value:new Se(...a.straps)},uDoorPale:{value:new te(...a.pale)},uDoorDeep:{value:new te(...a.deep)},uDoorLamp:{value:new te(s.x,s.y,s.z)},uDoorMoves:t};d.onBeforeCompile=A=>{Object.assign(A.uniforms,m),A.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+A.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${Xd}.?0.:own<${$d}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorEye=(cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz)*mat3(modelMatrix);`),A.fragmentShader=Ba+xv+A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},d.customProgramCacheKey=()=>"the doors",o(d);let f=d.onBeforeCompile,u=d.customProgramCacheKey.bind(d);return d.onBeforeCompile=(A,l)=>{f(A,l),A.fragmentShader=A.fragmentShader.replace("#include <opaque_fragment>",`
      {
        float roomSide=(vDoor.w>69.5&&vDoor.w<70.5?1.-smoothstep(-.115,-.03,vDoorP.z):vDoor.w>79.?0.:1.-smoothstep(-.044,-.012,vDoorP.z))*(1.-smoothstep(.10,.75,uDoorMoves.x));
        vec3 room=diffuseColor.rgb*vec3(.985,.985,.945)*(.86+.26*drN.y+.10*abs(drN.z)-.10*drN.x);
        float sun=1.-roomSide, day=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;
        outgoingLight=mix(outgoingLight,room,roomSide);

        if(drShine>.01){ vec3 ray=reflect(-drE,drN); float strip=smoothstep(.10,.55,ray.y)*(1.-smoothstep(.62,.95,ray.y)), graze=pow(1.-clamp(abs(dot(drN,drE)),0.,1.),3.);
          vec3 spark=mix(vec3(.95,.62,.30),mix(vec3(.50,.62,.74),vec3(1.15,.92,.62),day),sun);
          outgoingLight+=drShine*spark*(.105*strip+.10*graze+.30*pow(max(0.,dot(ray,normalize(vec3(.169,.242,.955)))),18.)*mix(.35,1.,day)); }
        if(uDoorAt.w<0.)outgoingLight+=diffuseColor.rgb*porchLight(vec3(uDoorAt.xy+vDoorP.xy,uDoorAt.z-vDoorP.z),vec3(drN.xy,-drN.z),length(vDoorEye))*(vDoor.w>79.?.6:1.9)*sun*(1.-.8*uDoorMoves.x);
        if(drLit>.5)outgoingLight=diffuseColor.rgb*mix(1.,.86+.16*day,step(vDoor.w,79.));
      }
      #include <opaque_fragment>`)},d.customProgramCacheKey=()=>u()+"-doors",d}function oh(e,o,n,t){let a={value:new te},r=gv(o),c=vv(o);e.geometry.dispose(),e.geometry=r.geometry,e.material=Jd(o,n,!1,a);let s=new He(c.geometry,Jd(o,n,!0,a));s.name="IQ_door_"+o.id;for(let[h,d]of[[e,r.lod],[s,c.lod]])Object.assign(h.userData,{lod:d,houseWarp:!0,keepPainted:!0,basic:h.material,doorMoves:a.value,doorHardware:h!==e}),h.receiveShadow=!0;return e.userData.beside=s,t.add(s),[e,s]}var{sin:Gs,cos:d0,PI:dl,max:nh,sqrt:yv}=Math,Os=2*dl;function ah(e){let o=[],n=e()*Os,t=(r,c,s)=>{let h=yv(1-c*c);o.push([h*d0(r),c,h*Gs(r),s])};t(n,.93+.06*e(),.7+.14*e());let a=6+Math.floor(e()*2.99);for(let r=0;r<a;r++)t(n+(r+.7*(e()-.5))/a*Os,-.04+.3*e(),.76+.22*e());for(let r=0;r<4;r++)t(n+.6+(r+.8*(e()-.5))/4*Os,.46+.26*e(),.78+.13*e());for(let r=0;r<5;r++)t(e()*Os,.05+.8*e(),.9+.06*e());return o}function wv(e,o,n,t,a=20){let r=0,c=0,s=0;for(let[h,d,m,f]of e){let u=nh(0,(h*o+d*n+m*t)/f);r+=u**a,u>c?(s=c,c=u):u>s&&(s=u)}return[r**(-1/a),nh(0,1-(c-s)/c/.1)]}var rh=-.42;function sh(e,o,n,t,a,r){let c=(d,m,f)=>{let u=d0(m)*d0(d),A=Gs(m),l=d0(m)*Gs(d),[p,g]=wv(e,u,A,l),I=1+.012*Gs(9*u+5*A+e[0][3]*40)*Gs(7*l-8*A+e[1][3]*50);a(u*p*I,A*p*I,l*p*I,g,f)};for(let d=0;d<n;d++)for(let m=0;m<o;m++)c((m+d%2*.5)/o*Os,rh+(dl/2-rh)*d/n,d);c(0,dl/2,n);for(let d=0;d+1<n;d++)for(let m=0;m<o;m++){let f=(m+1)%o,u=t+d*o;d%2?r.push(u+m,u+o+m,u+o+f,u+m,u+o+f,u+f):r.push(u+m,u+o+m,u+f,u+f,u+o+m,u+o+f)}let s=t+(n-1)*o,h=t+n*o;for(let d=0;d<o;d++)r.push(s+d,h,s+(d+1)%o)}var ih=`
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
`;var{sin:hl,cos:ml,PI:Ev,hypot:pl,abs:gl}=Math,Ws=2*Ev,br=[10,-1],Ja={near:320,far:520,last:46,big:92},Bv=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],ch=9;function Iv(e,o){if(Bv.some(([a,r,c])=>pl(e-a,o-r)<c))return 0;let n=e-Ct.centre[0],t=o-Ct.centre[1];return gl(n*Ct.axis[0]+t*Ct.axis[1])<3.4&&gl(t*Ct.axis[0]-n*Ct.axis[1])<.95?0:1}function lh(e,o,n=()=>!1,t=!1,a=null){let r=7610,c=()=>{r=r+1831565813|0;let v=Math.imul(r^r>>>15,1|r);return v=v+Math.imul(v^v>>>7,61|v)^v,((v^v>>>14)>>>0)/4294967296},s=[],h=[],d=[],m=[],f=[],u=[],A=(v,i)=>{let B=e(v,i);return B??null},l=0,p=0;function g(v,i,B,C,b=.72,S=!1){let k=A(v,i),T=c()*.3,_=.62+.28*c(),R=.56+.34*c(),Q=(l*.618034+.21)%1,D=ah(c);if(k===null||k<o-.34||k>o+.3||n(v,i,B)||!Iv(v,i)||u.some(([O,J,ee])=>pl(v-O,i-J)<b*(B+ee)))return!1;if(u.push([v,i,B]),S)return l++,!0;let M=B>.115,z=B>.06,H=M?t?20:34:z?t?12:22:t?8:12,W=M?t?8:13:z?t?5:8:t?3:5,$=ml(C),K=hl(C),re=s.length/3;return sh(D,H,W,re,(O,J,ee,ae)=>{let Z=B*O,L=B*_*ee,F=v+$*Z-K*L,Y=i+K*Z+$*L,V=k-.1*B+B*R*(J+T*O*.5);s.push(F,V,Y),h.push(B),d.push(Q,ae),m.push(V-(A(F,Y)??k))},f),l++,M&&p++,!0}let I=v=>{let i=ml(v),B=hl(v),C=12,b=12;for(;b<60;){let S=A(br[0]+i*b,br[1]+B*b);if(S===null||S<o)break;C=b,b+=.4}if(b>=60)return null;for(let S=0;S<9;S++){let k=(C+b)/2,T=A(br[0]+i*k,br[1]+B*k);T!==null&&T>=o?C=k:b=k}return[br[0]+i*C,br[1]+B*C]},w=a?[-1,1].map(v=>Math.atan2(a.z+v*3.1-br[1],a.x+1.4-br[0])):[],x=v=>w.slice(0,2).some(i=>gl(Math.atan2(hl(v-i),ml(v-i)))<.26);for(let v=0;v<ch;v++){let i=(v+.5+.62*(c()-.5))/ch*Ws;(!a||!x(i))&&w.push(i)}for(let v of w){let i=I(v),B=I(v+.015);if(!i||!B)continue;let C=pl(B[0]-i[0],B[1]-i[1])||1,b=[(B[0]-i[0])/C,(B[1]-i[1])/C],S=[b[1],-b[0]],k=Math.atan2(b[1],b[0]),T=(Q,D)=>[i[0]+b[0]*Q+S[0]*D,i[1]+b[1]*Q+S[1]*D],_=.19+.09*c(),R=c()<.5?-1:1;if(g(...T(0,.1+.22*c()),_,k+.8*(c()-.5))){g(...T(R*_*(1.1+.3*c()),.04+.22*c()),_*(.62+.22*c()),k+1.4*(c()-.5)),g(...T(-R*_*(1.05+.4*c()),.2+.22*c()),_*(.4+.2*c()),c()*Ws),c()<.75&&g(...T(R*_*(1.9+.8*c()),.1+.4*c()),_*(.38+.22*c()),c()*Ws),c()<.6&&g(...T(-R*_*(2.6+1.6*c()),.28+.5*c()),_*(.45+.25*c()),c()*Ws);for(let Q=0;Q<9;Q++){let D=(c()+c()+c()-1.5)*1.5;g(...T(D,.02+.6*c()),.022+.042*c()*c()+.012*c(),c()*Ws,.9,t&&Q%2>0)}}}let E=new ct;for(let[v,i,B]of[["position",s,3],["girth",h,1],["worn",d,2],["foot",m,1]])E.setAttribute(v,new $e(i,B));E.setIndex(f),E.computeVertexNormals();let y=new He(E,new kt);return y.name="shore_stones",y.userData.stones=l,y.userData.boulders=p,y.userData.lain=u,bv(y.material,o),y}function bv(e,o){e.customProgramCacheKey=()=>"crag-v795",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth, foot; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal;
      { float away = distance(position, cameraPosition), last = mix(${(Ja.far/Ja.last).toFixed(2)}, ${(Ja.far/Ja.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${Ja.near}., ${Ja.far}., away * max(1. / girth, last)); }`),n.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+c1+ih+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = cragPaint(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), .62)), vCrag.xyz, vCragAt.y - (${o.toFixed(4)}), vCrag.w);`)}}function Ah(e,o){let n=e.index,t=e.attributes.position;if(!n)return 0;let a=new Map,r=[],c=new Int32Array(t.count);for(let x=0;x<t.count;x++){let E=[t.getX(x),t.getY(x),t.getZ(x)],y=E.map(v=>Math.round(v*1e4)).join();a.has(y)||(a.set(y,r.length),r.push(E)),c[x]=a.get(y)}let s=r.length,h=(x,E)=>x<E?x*s+E:E*s+x,d=new Map;for(let x=0;x<n.count;x+=3)for(let E=0;E<3;E++){let y=c[n.getX(x+E)],v=c[n.getX(x+(E+1)%3)];y!==v&&d.set(h(y,v),(d.get(h(y,v))||0)+1)}let m=[...d].filter(([,x])=>x===1).map(([x])=>[Math.floor(x/s),x%s]),f=[...new Set(m.flat())],u=new Map;for(let[x,E]of m){let y=r[x],v=r[E].map((C,b)=>C-y[b]),i=Math.hypot(...v);if(i<2*.004)continue;let B=[];for(let C of f){let b=[r[C][0]-y[0],r[C][1]-y[1],r[C][2]-y[2]],S=(b[0]*v[0]+b[1]*v[1]+b[2]*v[2])/i/i;S*i<.004||(1-S)*i<.004||Math.hypot(b[0]-S*v[0],b[1]-S*v[1],b[2]-S*v[2])<.001&&B.push(C)}B.length&&u.set(h(x,E),B)}if(!u.size)return 0;let A=[],l=[...c],p=[],g=x=>r[l[x]],I=x=>{for(let E=0;E<3;E++){let y=x[E],v=x[(E+1)%3],i=x[(E+2)%3],B=g(y),C=g(v),b=u.get(h(l[y],l[v]))||u.get(x.cut?.[E]);if(!b)continue;let S=C.map((W,$)=>W-B[$]),k=S[0]**2+S[1]**2+S[2]**2,T=W=>((r[W][0]-B[0])*S[0]+(r[W][1]-B[1])*S[1]+(r[W][2]-B[2])*S[2])/k,_=b.map(W=>[T(W),W]).filter(([W])=>W>1e-4&&W<1-1e-4).sort((W,$)=>W[0]-$[0]);if(!_.length)continue;let[R,Q]=_[_.length>>1],D=t.count+A.length,M=x.cut?.[E]??h(l[y],l[v]);A.push([y,v,R]),l.push(Q);let z=[y,D,i],H=[D,v,i];z.cut=[M,void 0,x.cut?.[(E+2)%3]],H.cut=[M,x.cut?.[(E+1)%3],void 0],I(z),I(H);return}p.push(x[0],x[1],x[2])};for(let x=0;x<n.count;x+=3)I([n.getX(x),n.getX(x+1),n.getX(x+2)]);let w=t.count+A.length;for(let[x,E]of Object.entries(e.attributes)){let y=E.itemSize,v=new o(new E.array.constructor(w*y),y,E.normalized);for(let i=0;i<t.count;i++)for(let B=0;B<y;B++)v.setComponent(i,B,E.getComponent(i,B));A.forEach(([i,B,C],b)=>{let S=t.count+b;for(let k=0;k<y;k++)v.setComponent(S,k,x==="position"?r[l[S]][k]:v.getComponent(i,k)*(1-C)+v.getComponent(B,k)*C)}),e.setAttribute(x,v)}return e.setIndex(new o(new(w>65535?Uint32Array:Uint16Array)(p),1)),A.length}function fh(e){let o=e.index,n=e.attributes.position;if(!o)return 0;let t=new Map,a=Int32Array.from({length:n.count},(m,f)=>f),r=m=>{for(;a[m]!==m;)m=a[m]=a[a[m]];return m};for(let m=0;m<n.count;m++){let f=[n.getX(m),n.getY(m),n.getZ(m)].map(u=>Math.round(u*1e3)).join();t.has(f)?a[r(m)]=r(t.get(f)):t.set(f,m)}for(let m=0;m<o.count;m+=3){let f=r(o.getX(m));a[r(o.getX(m+1))]=f,a[r(o.getX(m+2))]=f}let c=new Map;for(let m=0;m<o.count;m+=3){let f=r(o.getX(m)),u=c.get(f)||c.set(f,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(f);u.n++;for(let A=0;A<3;A++){let l=o.getX(m+A);[n.getX(l),n.getY(l),n.getZ(l)].forEach((p,g)=>{u.lo[g]=Math.min(u.lo[g],p),u.hi[g]=Math.max(u.hi[g],p)})}}let s=m=>{let f=c.get(m),[u,A,l]=f.hi.map((p,g)=>p-f.lo[g]);return f.n<=24&&u<.4&&l<.4&&u>.1&&l>.1&&A>4},h=[];for(let m=0;m<o.count;m+=3)s(r(o.getX(m)))||h.push(o.getX(m),o.getX(m+1),o.getX(m+2));let d=(o.count-h.length)/3;return d&&e.setIndex(new o.constructor(new o.array.constructor(h),1)),d}var uh={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var vl={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var h0={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Cr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var de={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var m0=new URLSearchParams(location.search).has("embed")&&window.parent!==window,dh=[],hh=e=>{dh.push(e)},$t=e=>{for(let o of dh)o(e);m0&&window.parent.postMessage({isola:"v1",...e},location.origin)},kv={opening:!1};function mh(e,o,n){return new Promise(t=>{let a=null,r=!1,c=()=>{clearTimeout(s),removeEventListener("message",h),t(a)},s=setTimeout(()=>{r||c()},2500);function h(d){d.origin!==location.origin||!d.data||(d.data.isola==="ack"?(r=!0,kv.opening=!!d.data.opening):d.data.isola==="go"&&(d.data.world instanceof Blob&&(a=d.data.world),c()))}addEventListener("message",h),$t({type:"hello",glb:e,build:o,bytes:n})})}function ph(e){let o=e.geometry,{position:n,uv:t}=o.attributes;if(t?.count!==288||n.count!==t.count)return null;let a=Array.from({length:32},()=>new te),r=new Uint8Array(32),c=new te,s=new Me(new Float32Array(t.count*3),3);for(let l=0;l<t.count;l++){let p=Math.round(31*t.getX(l));if(p<0||p>31)return null;t.getY(l)<.99&&(a[p].add(c.fromBufferAttribute(n,l).applyMatrix4(e.matrixWorld)),r[p]++)}if(r.some(l=>l!==8))return null;let h=new te(.006,0,.06),d=new Float32Array(32),m=new te,f=0,u=0,A=0;for(let l=0;l<a.length;l++){let p=Math.max(0,(l-2)/29),g=4*p*(1-p);a[l].multiplyScalar(1/r[l]).addScaledVector(h,Do.smoothstep(p,.9,1)),l&&(c.subVectors(a[l],a[l-1]),d[l]=d[l-1]+c.length(),c.normalize(),m.addScaledVector(c,p-u),f+=c.y*(g-A)),u=p,A=g}if(Math.abs(f)<.01)return null;for(let l=0;l<t.count;l++){let p=Math.round(31*t.getX(l));s.setXYZ(l,Math.max(0,(p-2)/29),d[p],t.getY(l))}return o.setAttribute("cord",s),{eye:a[2],sag:m.divideScalar(f),tie:h}}var gh=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,vh=`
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
`;var{sin:Xa,cos:p0,PI:Us,abs:Vo,min:Zt,max:Tt,hypot:qs,floor:yl,sign:Dv}=Math,pt=(e,o,n)=>new te(e,o,n),xh={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},Tv=1,_v=2,yh=3,zv=4,wh=5,Lv=6,Eh=7,Bh=8,Ih=9,bh=10,Fv=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],Hv={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},$a=e=>e<=0?0:e>=12?13:e+.5,Nv=[-1,...Array.from({length:11},(e,o)=>(o-5)*.19),1],Ch=(e,o,n,t,a)=>o+.5*a*(n-e+a*(2*e-5*o+4*n-t+a*(3*(o-n)+t-e))),Ks=(e,o)=>{if(e<0){let t=Ks(0,o),a=Ks(1,o);return t.map((r,c)=>2*r-a[c])}if(e>12){let t=Ks(12,o),a=Ks(11,o);return t.map((r,c)=>2*r-a[c])}if(e===0||e===12){let t=Hv[e?1:-1][o];return[t[0],.0175,t[1]]}let n=Fv[Vo(e-6)][o];return[Nv[e],n[0],n[1]]},Pv=Array.from({length:7},(e,o)=>Array.from({length:15},(n,t)=>Ks(t-1,o))),un=(e,o)=>{let n=Zt(12.99999,Tt(0,o*13)),t=Zt(11,Tt(0,n<1.5?0:yl(n-.5))),a=$a(t),r=$a(t+1),c=r-a,s=(n-a)/c,h=Pv[e],d=(m,f)=>{let u=m?$a(m)-$a(m-1):1.5,A=m<12?$a(m+1)-$a(m):1.5,l=(h[m+1][f]-h[m][f])/u,p=(h[m+2][f]-h[m+1][f])/A;return(l*A+p*u)/(u+A)};return[0,1,2].map(m=>{let f=h[t+1][m],u=h[t+2][m],A=d(t,m)*c,l=d(t+1,m)*c,p=s*s,g=p*s;return(2*g-3*p+1)*f+(g-2*p+s)*A+(3*p-2*g)*u+(g-p)*l})},Gv=(e,o)=>e<0?un(0,o).map((n,t)=>2*n-un(1,o)[t]):e>6?un(6,o).map((n,t)=>2*n-un(5,o)[t]):un(e,o),Kn=(e,o)=>{let n=Zt(5,yl(o)),t=o-n,a=[-1,0,1,2].map(r=>Gv(n+r,e));return[0,1,2].map(r=>Ch(a[0][r],a[1][r],a[2][r],a[3][r],t))},Ys=(e,o)=>{let t=Kn(Tt(0,e-.004),o),a=Kn(Zt(1,e+.004),o),r=Kn(e,Tt(0,o-.05)),c=Kn(e,Zt(6,o+.05)),s=pt(a[0]-t[0],a[2]-t[2],a[1]-t[1]);return pt(c[0]-r[0],c[2]-r[2],c[1]-r[1]).cross(s).normalize().multiplyScalar(-1)},xl=e=>{let o=0,n=1;for(let t=0;t<24;t++){let a=(o+n)/2;un(4,a)[0]<e?o=a:n=a}return(o+n)/2},$r=.027,g0=(e,o,n=$r)=>{let t=Kn(e,o),a=Ys(e,o);return pt(t[0]-a.x*n,t[2]-a.y*n,Tt(.004,t[1]-a.z*n))},Vs=e=>{let o=0,n=1;for(let t=0;t<24;t++){let a=(o+n)/2;un(6,a)[0]<e?o=a:n=a}return un(6,(o+n)/2)},Qo={x:.48,w:.05,y:.058,t:.0175};function Sh(e=!1){let{put:o,index:n,mesh:t}=wa(pt(1,1,1),e,900),[a,r]=xh.c,[c,s]=xh.axis,h=(w,x)=>x?pt(w.x*c-w.z*s,w.y,w.x*s+w.z*c):pt(a+w.x*c-w.z*s,.02+w.y,r+w.x*s+w.z*c),d=(w,x,E,y,v)=>v?n.push(w,E,x,w,y,E):n.push(w,x,E,w,E,y),m=(w,x)=>w*20+x,f=(w,x,E=0)=>{let y=Tt(0,Zt(1,(Vs(Tt(-1.2,Zt(1.2,w)))[2]-x)/.2)),v=x<Qo.y-.01?.3*Tt(0,1-Tt(0,Vo(Vo(w)-Qo.x)-Qo.w)/.07):0,i=.26*Tt(0,Zt(1,(Vo(w)-.8)/.25));return Tt(.25,1-.38*y-v-i*(.4+.6*y))},u=e?26:46,A=.0062;for(let w of[1,-1])for(let x=0;x<6;x++)for(let E of[0,1]){let y=e?[0,.5,1]:[0,.33,.67,1],v=[],i=E?[...y.map(B=>[B,-$r-A*.8*(1-B),0]),[1,-$r-A*.8,1]]:[[0,-.001,1],[0,A-.0014,1],...y.map(B=>[B+(B?0:.02),A*(1-B),0])];for(let[B,C,b]of i){let S=[];for(let k=0;k<=u;k++){let T=k/u,_=T,R=Zt(6,x+B),Q=Kn(_,R),D=Ys(_,R),M=Zt(1,Zt(_,1-_)*14),z=E?C:C*M,H=pt(Q[0]+D.x*z,Q[2]+D.y*z,Tt(E?.003:0,Q[1]+D.z*z)),W=pt(0,1,0).addScaledVector(D,-D.y).normalize(),$=E?b?W.clone():D.clone().multiplyScalar(-1):b?W.clone().multiplyScalar(-1).addScaledVector(D,.35):D.clone();$.normalize(),H.z*=w,$.z*=w;let K=Q[0],re=(B-.5)*2,O=qs(...un(x+1,_).map((J,ee)=>J-un(x,_)[ee]))/2;S.push(o(h(H),h($,1),[K,re*O,b?1:0,m(E?_v:Tv,x+(w<0?6:0))],[O,1,1.2,E?f(K,Q[2])*(b?.62:1):b?.5:1]))}v.push(S)}for(let B=0;B+1<v.length;B++){if(!E&&B===1)continue;let C=E&&B===v.length-2?w>0:w>0!=!!E;for(let b=0;b<u;b++)d(v[B][b],v[B+1][b],v[B+1][b+1],v[B][b+1],C)}}function l(w,x,E,y,v,{r:i=.004,caps:B=[1,1],shade:C=()=>1,h:b=null}={}){let S=e?1:2,k=4*(S+1),T=[],_=[];for(let H=0;H<=x;H++)_.push(E(H/x));let R=0,Q=_.map(([H,W],$)=>{let K=_[Tt(0,$-1)][0],re=_[Zt(x,$+1)][0],O=re.clone().sub(K).normalize(),J=W.clone().addScaledVector(O,-W.dot(O)).normalize();return[H,O,J,O.clone().cross(J)]}),D=_.reduce((H,W,$)=>H+($?W[0].distanceTo(_[$-1][0]):0),0),M=(H,W)=>{let[$,K,re,O]=Q[H],[J,ee]=b?b(H/x):[y,v],ae=[],Z=Zt(i,J*.8,ee*.8),L=W?Z*.45:0;for(let F=0;F<4;F++)for(let Y=0;Y<=S;Y++){let V=(F+Y/S)*Us/2,U=[1,-1,-1,1][F],P=[1,1,-1,-1][F],N=p0(V),q=Xa(V),ne=U*(J-Z-L)+N*Z,ie=P*(ee-Z-L)+q*Z,oe=$.clone().addScaledVector(re,ne).addScaledVector(O,ie),ce=re.clone().multiplyScalar(N).addScaledVector(O,q).addScaledVector(K,W*.8).normalize();ae.push(o(h(oe),h(ce,1),[R-D/2,ne,ie,w],[J,ee,D/2,C(oe,ce)]))}return ae},z=Zt(.0035,D/x*.3);for(let H=0;H<=x;H++)if(H&&(R+=_[H][0].distanceTo(_[H-1][0])),H===0&&B[0])T.push(M(0,-1)),Q[0][0]=Q[0][0].clone().addScaledVector(Q[0][1],z),T.push(M(0,0));else if(H===x&&B[1]){let W=Q[x][0].clone();Q[x][0]=W.clone().addScaledVector(Q[x][1],-z),T.push(M(x,0)),Q[x][0]=W,T.push(M(x,1))}else T.push(M(H,0));for(let H=0;H+1<T.length;H++)for(let W=0;W<k;W++)d(T[H][W],T[H][(W+1)%k],T[H+1][(W+1)%k],T[H+1][W]);for(let H of[0,1])if(B[H]){let W=T[H?T.length-1:0],[$,K]=Q[H?x:0],re=K.clone().multiplyScalar(H?1:-1),O=o(h($),h(re,1),[(H?1:-1)*D/2,0,0,w],[y,v,D/2,C($,re)]);for(let J=0;J<k;J++)H?n.push(O,W[J],W[(J+1)%k]):n.push(O,W[(J+1)%k],W[J])}}let p=pt(0,0,1),g=pt(0,1,0);{let w=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],x=w.length-1,E=i=>{let B=Zt(x-1e-6,i*x),C=yl(B),b=B-C,S=T=>w[Tt(0,Zt(x,T))];return[0,1].map(T=>Ch(S(C-1)[T],S(C)[T],S(C+1)[T],S(C+2)[T],b))},y=i=>.026+.012*Tt(0,Zt(1,(Vo(i)-.8)/.3)),v=i=>{let B=E(Tt(0,i-.01)),C=E(Zt(1,i+.01)),b=qs(C[0]-B[0],C[1]-B[1]);return[-(C[1]-B[1])/b,(C[0]-B[0])/b]};l(m(Eh,0),e?40:70,i=>{let B=E(i),C=v(i),b=y(B[0]);return[pt(B[0]+C[0]*b,B[1]+C[1]*b,0),p]},.0175,.03,{r:.006,h:i=>[.0175+.002*Tt(0,Vo(i-.5)*2-.93)/.07,y(E(i)[0])]});for(let i of[1,-1])l(m(Eh,i>0?1:2),9,B=>{let C=i>0?1:0,b=B*5.9+.05,S=Kn(C,b);return[pt(S[0]-i*(.04-.006*B),S[2]+.012*(1-B),0),p]},.023,.016,{r:.004,shade:B=>f(B.x,B.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((w,x)=>{let E=xl(w);l(m(yh,x),e?18:30,y=>{let v=y*2-1,i=Vo(v)*5.88,B=g0(E,i,$r+.0085);if(i<.9){let C=g0(E,.9,$r+.0085);B.y=Tt(B.y,C.y)}return B.z*=Dv(v)||1,Vo(v)<.02&&(B.z=0),[B,pt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:y=>f(y.x,y.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([w,x],E)=>{let y=v=>-.0585+.078*v*v+.002*Xa(E*2.1);l(m(zv,E),e?6:12,v=>{let i=(v*2-1)*x;return[pt(i+.008*Xa(E*3),y(i),w*(1-.1*(i/x)**2)),p]},.048,.0065,{r:.0035,shade:(v,i)=>f(v.x,v.y+.03)*(i.y<-.3?.5:1)*(1-.22*Tt(0,(Vo(v.z)-.2)/.06))})});for(let w of[1,-1])l(m(yh,w>0?10:11),e?10:18,x=>{let E=(x*2-1)*.74,y=xl(E),v=3,i=6;for(let C=0;C<18;C++){let b=(v+i)/2;Kn(y,b)[2]<.029?v=b:i=b}let B=g0(y,v,$r+.021);return B.y=.029,B.z*=w,[B,g]},.0125,.0065,{r:.003,shade:x=>f(x.x,x.y)});for(let w of[1,-1]){let x=xl(w*Qo.x),E=4,y=6;for(let i=0;i<18;i++){let B=(E+y)/2;Kn(x,B)[2]<Qo.y?E=B:y=B}let v=g0(x,E,$r+.004).z;l(m(Bh,w>0?1:0),12,i=>[pt(w*Qo.x,Qo.y+.003*p0((i-.5)*Us),(i*2-1)*v),pt(1,0,0)],Qo.w,Qo.t,{r:.006,shade:(i,B)=>(B.y<-.3?.42:1)*(1-.34*Tt(0,(Vo(i.z)-.28)/.13))});for(let i of[1,-1]){let B=Vs(w*Qo.x);l(m(Bh,2+(w>0?2:0)+(i>0?1:0)),6,C=>{let b=C*Us/2,S=B[2]-Qo.y-.012;return[pt(w*Qo.x,Qo.y+Qo.t+.004+S*(1-p0(b))*.92,i*(v-.004-.07*(1-Xa(b))+.01*C)),pt(1,0,0)]},.0095,.009,{r:.003,h:C=>[.0095,.007+.009*Xa(C*Us)],shade:()=>.86})}}for(let w of[1,-1]){let x=(E,y,v)=>{let i=E,B=un(6,i),C=Ys(i,5.9),b=qs(C.x,C.z)||1,S=pt(C.x/b,0,C.z/b);return pt(B[0]+S.x*y,B[2]+v,Tt(.012,B[1]+S.z*y)*w)};l(m(wh,w>0?0:1),e?30:54,E=>{let y=Ys(E,5.9),v=qs(y.x,y.z)||1;return[x(E,-.0145,.0275),pt(y.x/v,.12,w*y.z/v)]},.0295,.0265,{r:.007,shade:(E,y)=>{let v=y.z*w<-.3;return y.y<-.4?.5:v?.74:1}}),l(m(Lv,w>0?0:1),e?30:54,E=>{let y=Ys(E,5.8),v=qs(y.x,y.z)||1;return[x(E,.0065,-.0165),pt(0,1,0).addScaledVector(pt(y.x/v,0,w*y.z/v),-.12)]},.0125,.0085,{r:.006,shade:(E,y)=>y.y<-.4?.72:1})}for(let[w,x,E]of[[1,.945,1.225],[-1,.93,1.262]]){let y=e?5:9,v=e?4:8,i=b=>Tt(.003,Vs(w*b)[1]-.03),B=(b,S)=>Vs(w*b)[2]+.03+.008*(1-S*S),C=[];for(let b=0;b<=y;b++){let S=x+(E-x)*b/y,k=[];for(let T=0;T<=v;T++){let _=T/v*2-1,R=b===0?.035*(1-_*_):.035*(1-_*_)*(1-b/y)**2;k.push(o(h(pt(w*(S+R),B(S,_),_*i(S))),h(pt(0,1,.06*_).normalize(),1),[w*(S+R),_*i(S),0,m(Ih,w>0?0:1)],[i(S),1,1.3,1-.3*Tt(0,Vo(_)-.72)/.28]))}C.push(k)}for(let b=0;b<y;b++)for(let S=0;S<v;S++)d(C[b][S],C[b][S+1],C[b+1][S+1],C[b+1][S],w<0);l(m(Ih,w>0?2:3),e?6:12,b=>{let S=b*2-1;return[pt(w*(x+.035*(1-S*S)),B(x,S)-.01,S*(i(x)+.006)),g]},.0125,.007,{r:.004,shade:(b,S)=>S.y<-.3?.5:.95})}for(let w of[1,-1]){let E=Vs(.15),y=E[2]+.054,v=w*(E[1]-.016);l(m(wh,w>0?2:3),4,B=>[pt(.15+(B-.5)*.17,y+.0045,v),p],.023,.0085,{r:.005});let i=B=>{let C=(B-.5)*1.36*Us;return pt(.15+.024*Xa(C)*(1+.1*Vo(B-.5)*2),y+.052-.03*p0(C),v)};l(m(bh,0),e?9:16,B=>[i(B),p],.0052,.0046,{r:.0044}),l(m(bh,1),2,B=>[pt(.15,y+.008+.016*B,v),p],.0064,.0064,{r:.006})}return t()}var Mh=`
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
`;var gt={c:{value:new te(0,.02,0)},axis:{value:new Se(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function Qh(e,o={value:.02}){gt.level=o,e.then(n=>{gt.c.value.set(n.center[0],.02,n.center[1]);let t=0,a=[1,0];for(let r of n.polygon)for(let c of n.polygon){let s=c[0]-r[0],h=c[1]-r[1],d=s*s+h*h;d>t&&(t=d,a=[s,h])}gt.axis.value.set(a[0],a[1]).normalize(),gt.ready=!0}).catch(()=>{})}var Za=e=>2*Math.PI/e;function Rh(e,o=gt.level.value){gt.heave.value=o-.02+.02*Math.sin(e*Za(4.3))+.008*Math.sin(e*Za(3.1)+1.3),gt.roll.value=.021*Math.sin(e*Za(4.7)+.7)+.009*Math.sin(e*Za(3.3)),gt.pitch.value=.012*Math.sin(e*Za(3.9)+2)+.005*Math.sin(e*Za(5)+.4)}function kh(e,o,n){o.updateWorldMatrix(!0,!1);let t=n&&ph(o),a={value:o.matrixWorld.clone().invert()},r=e.onBeforeCompile;e.onBeforeCompile=c=>{r&&r.call(e,c),Object.assign(c.uniforms,{uBoatC:gt.c,uBoatAxis:gt.axis,uBoatHeave:gt.heave,uBoatRoll:gt.roll,uBoatPitch:gt.pitch,uBoatInv:a}),t&&Object.assign(c.uniforms,{uEye:{value:t.eye},uSag:{value:t.sag},uTie:{value:t.tie}}),n||(c.uniforms.uBoatSea=gt.level);let s=t?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";c.vertexShader=s+(t?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${t?gh:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),c.fragmentShader=s+(n?"":Ea+Mh)+c.fragmentShader.replace("#include <opaque_fragment>",(t?vh:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-"+(t?"mooring":n?"rope":"hull-v482")}var{sin:Yn,cos:v0,PI:Ov,abs:js,min:Dh,max:Th}=Math,Mn=(e,o,n)=>new te(e,o,n),wl=Ov*2,Jn={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Qn={t:.335,w:.083,y:[.118,.283]},jn={t:.372,w:.078,y:[.34,.418]},Sr={r:.086,top:.876,foot:-1.25},Zr={r:.097,top:.868,tie:.735},El={s:.092,t:.052,foot:-1.15},Ho={s:.128,w:.04,y:[.04,.116],t:.7},_h=200,Bl=150,Il=100,Wv=()=>{let e=[],[o,n]=Jn.s,t=29,a=o,r=Array.from({length:t},(h,d)=>.15+.062*mr(d+3)),c=Array.from({length:t-1},(h,d)=>.007+.01*mr(d+71)),s=(n-o-c.reduce((h,d)=>h+d,0))/r.reduce((h,d)=>h+d,0);return r.forEach((h,d)=>{e.push({s:a+h*s/2,w:h*s/2,k:d}),a+=h*s+(c[d]||0)}),e};function zh(e=!1){let{piece:o,bolt:n,put:t,index:a,mesh:r}=wa(Mn(1,1,1),e,_h),[c,s]=Ct.centre,[h,d]=Ct.axis,m=Mn(h,0,d),f=Mn(-d,0,h),u=Mn(0,1,0),A=(x,E,y)=>Mn(c+h*x-d*E,y,s+d*x+h*E),l=1;for(let x of[-1,1])o(l++,A(Jn.s[0]+.035,x*Qn.t,(Qn.y[0]+Qn.y[1])/2),A(Jn.s[1]-.04,x*Qn.t,(Qn.y[0]+Qn.y[1])/2),u,(Qn.y[1]-Qn.y[0])/2,Qn.w,{rows:14,r:.012,dark:(E,y)=>E>.02?.62:y*x>0?.8:.92});l=10;for(let{s:x,w:E,k:y}of Wv()){let v=C=>mr(y*7+C)-.5,i=Jn.top-Jn.thick/2+.004*v(1),B=Jn.t;o(l++,A(x+.006*v(2),-B+.02*v(3),i+.003*v(4)),A(x-.006*v(2),B+.02*v(5),i-.003*v(4)),m,E,Jn.thick/2,{rows:9,r:.009,dark:(C,b,S,k)=>js(S)>B-.014?.5:(js(k)>.5?.5:1)*(b>0?.55:1)*(1-.3*Th(0,Dh(1,(js(S)-.25)/.05)))})}l=50;for(let x of[-1,1]){let E=x<0?.42:-.36,y=(jn.y[0]+jn.y[1])/2;for(let[v,i]of[[Jn.s[0]-.012,E-.004],[E+.004,Jn.s[1]+.012]]){let B=mr(l*3)-.5;o(l++,A(v,x*jn.t+.006*B,y),A(i,x*jn.t-.006*B,y+.003*B),f,jn.w,(jn.y[1]-jn.y[0])/2,{rows:16,r:.013,dark:(b,S)=>S>.01?.66:1});let C=Math.round((i-v)/.85);for(let b=0;b<C;b++)n(A(v+(i-v)*(b+.5)/C+.05*(mr(l*5+b)-.5),x*jn.t,jn.y[1]-6e-4),u,l*9+b-450)}}l=60;for(let x of[-1,1])for(let E of[-1,1])o(l++,A(x*Ct.end[0],E*Ct.end[1],El.foot),A(x*Ct.end[0],E*Ct.end[1],Qn.y[0]+.004),m,El.s,El.t,{rows:6,r:.012,dark:(y,v,i)=>i>.52?.62:1});for(let x of[-1,1])o(l++,A(x*Ho.s,-Ho.t-.012*x,(Ho.y[0]+Ho.y[1])/2),A(x*Ho.s,Ho.t-.01*x,(Ho.y[0]+Ho.y[1])/2),m,Ho.w,(Ho.y[1]-Ho.y[0])/2,{rows:9,r:.01,dark:(E,y,v)=>js(v)<.44?.52:1});let p=60;for(let x of[-1,1])for(let E of[-1,1])n(A(x*(Ho.s+Ho.w-4e-4),E*Ct.middle,.078),m.clone().multiplyScalar(x),p++);l=Il;let g=[[.01,-.006],[-.008,.01]];[-1,1].forEach((x,E)=>o(l++,A(0,x*Ct.middle,Sr.foot),A(g[E][0],x*Ct.middle+g[E][1],Sr.top-.02*E),m,Sr.r,Sr.r,{round:!0,taper:.045,rows:14,r:.014,dark:(y,v,i)=>{let B=(Sr.foot+Sr.top)/2+i;return B<.42&&B>.1&&v*x<0?.74:1}}));let[I,w]=Ct.mooring;o(l++,A(I,w,Sr.foot),A(I-.004,w+.006,Zr.top),m,Zr.r,Zr.r,{round:!0,taper:.03,rows:14,r:.016,dark:(x,E,y)=>{let v=(Sr.foot+Zr.top)/2+y;return js(v-Zr.tie+.03)<.075?.66:1}});{let E=e?40:76,y=e?5:8,v=Zr.r*.985+.0135*.82,i=2.62,B=Math.atan2(.48-w,2.645-I),C=[],b=0,S=null,k=null;for(let R=0;R<=E;R++){let Q=R/E,D=B-Q*i*wl,M=Mn(I+v0(D)*(v+.004*Yn(Q*40)),w+Yn(D)*(v+.004*Yn(Q*40)),Zr.tie-.003-Q*i*.0135*1.92+.004*Yn(D*2+1));C.push(M)}{let R=C[E],Q=B-i*wl,D=Mn(v0(Q),Yn(Q),0),M=Mn(Yn(Q),-v0(Q),0);for(let z=1;z<=10;z++){let H=z/10;C.push(R.clone().addScaledVector(D,.016*Yn(H*2.4)).addScaledVector(M,.04*Yn(H*1.6)).add(Mn(0,0,-.19*H*(.45+.55*H))))}}let T=[];C.forEach((R,Q)=>{let D=A(R.x,R.y,R.z),M=C[Dh(Q+1,C.length-1)],z=C[Th(Q-1,0)],H=A(M.x,M.y,M.z).sub(A(z.x,z.y,z.z)).normalize(),W=Mn(0,0,0);k=(k||u.clone()).addScaledVector(H,-(k||u).dot(H)).normalize(),W.crossVectors(H,k),S&&(b+=D.distanceTo(S)),S=D;let $=Q===C.length-1,K=Q>C.length-3?1.22:1;for(let re=0;re<y;re++){let O=re/y*wl,J=k.clone().multiplyScalar(v0(O)).addScaledVector(W,Yn(O));T.push(t(D.clone().addScaledVector(J,.0135*($?.55:K)),J,[b,O,0,Bl],[.0135,.0135,1,Q<E?.86:1]))}});for(let R=0;R+1<C.length;R++)for(let Q=0;Q<y;Q++){let D=T[R*y+Q],M=T[R*y+(Q+1)%y],z=T[(R+1)*y+Q],H=T[(R+1)*y+(Q+1)%y];a.push(D,M,z,M,H,z)}let _=(C.length-1)*y;for(let R=1;R+1<y;R++)a.push(T[_],T[_+R+1],T[_+R])}return r()}var Uv=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${_h-.5}){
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
`;function Lh(e,o){let n=e.onBeforeCompile;e.onBeforeCompile=t=>{n.call(e,t),t.uniforms.uPierSea=o,t.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),t.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+Pf+Ea+Uv+t.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-v701"}function Fh(e,o){let{geometry:n}=e,{position:t,normal:a}=n.attributes;e.updateWorldMatrix(!0,!1);let r=e.matrixWorld.elements;if(Math.abs(r[1])+Math.abs(r[9])+Math.abs(r[4])+Math.abs(r[6])>.001||r[5]<=0)return;let c=1.538,s=.31,h=c+s,d=0;for(let m=0;m<t.count;m++){let f=t.getY(m)*r[5]+r[13];if(f>h||f<c-.002)continue;let u=t.getX(m)*r[0]+t.getZ(m)*r[8]+r[12],A=t.getX(m)*r[2]+t.getZ(m)*r[10]+r[14],l=c-o(u,A)+.045;if(!(l<=0||l>.61)){if(t.setY(m,t.getY(m)-l*(h-f)/(s*r[5])),a){let p=a.getX(m),g=a.getY(m)/(1+l/s),I=a.getZ(m),w=1/Math.max(1e-4,Math.sqrt(p*p+g*g+I*I));a.setXYZ(m,p*w,g*w,I*w)}d++}}return d&&(t.needsUpdate=!0,a&&(a.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),d}function Hh(e,o,n,t,a,r){let c=e.position,s=e._root3q,h=t.elements,d=c.array,m=s.array;if(!(d instanceof Int16Array&&c.normalized&&m instanceof Int16Array))return()=>null;let f=c.isInterleavedBufferAttribute?c.data.stride:c.itemSize,u=c.offset||0,A=n.x/32767,l=n.y/32767,p=n.z/32767,g=h[0]/32767,I=h[5]/32767,w=h[10]/32767,x=a<=2.04?[2.04]:[1,4,8];function E(y,v,i,B,C,b,S){for(let k=y;k<v;k++){let T=o[k],_=o[k+1];if(T===_)continue;let R=m[T*4+3]*(8/32767);if(!R)continue;let Q=h[12]+m[T*4]*g,D=h[13]+m[T*4+1]*I,M=h[14]+m[T*4+2]*w,z=(m[4*T]+32768>>11)*32+(m[4*T+2]+32768>>11),H=i[z];if(!H){H=new Float64Array(2+x.length*4);for(let ae=0;ae<H.length;ae+=2)H[ae]=1/0,H[ae+1]=-1/0;i[z]=H,H.number=B.push(H)-1}S[k-y]=H.number,C[0]=Math.min(C[0],Q),C[2]=Math.min(C[2],M),b[0]=Math.max(b[0],Q),b[2]=Math.max(b[2],M);let W=0,$=0,K=0,re=0,O=0,J=0;for(let ae=T*f+u,Z=_*f+u;ae<Z;ae+=f){let L=d[ae],F=d[ae+2];W=Math.min(W,L),$=Math.max($,L),K=Math.min(K,F),re=Math.max(re,F);let Y=d[ae+1];O=Math.min(O,Y),J=Math.max(J,Y)}let ee=l*Math.min(1,R);H[0]=Math.min(H[0],D+O*ee),H[1]=Math.max(H[1],D+J*ee);for(let ae=0;ae<x.length;ae++){let Z=Math.min(R,x[ae]),L=2+ae*4;H[L]=Math.min(H[L],Q+W*A*Z),H[L+1]=Math.max(H[L+1],Q+$*A*Z),H[L+2]=Math.min(H[L+2],M+K*p*Z),H[L+3]=Math.max(H[L+3],M+re*p*Z)}}}return(y,v)=>{let i=[],B=x.map(()=>[]),C=[1/0,0,1/0],b=[-1/0,0,-1/0],S=new Uint16Array(v-y);E(y,v,[],i,C,b,S);for(let k of i)for(let T=0;T<x.length;T++){let _=new mt,R=2+T*4;_.min.set(k[R]-.39,k[0]-.19,k[R+2]-.39),_.max.set(k[R+1]+.39,k[1]+.02,k[R+3]+.39),B[T].push(_)}return{min:C,max:b,groups:B,knobs:r,tileOf:S}}}var Nh={path_shale:.08,path_grass:.07,rod_fittings:.08},Js=[],bl=new io;function Ph(e){return Js.length=0,e.traverse(o=>{o.isMesh&&Nh[o.name]&&Js.push(o)}),Js}function qv(e,o,n){let t=e.geometry;return t.boundingSphere||t.computeBoundingSphere(),bl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),bl.center.distanceTo(o)-bl.radius>Nh[e.name]*n}function Gh(e,o,n,t=()=>null,a=()=>[],r=null,c=()=>null,s=()=>null){let h=new Oe,d=new ro,m=[],f=new Oe,u=new ro,A=new te,l=new Se,p=0,g=[];function I(B,C,b,S){let k=g[p-1]||={at:new Oe().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return C&&k.look&&k.at.equals(B)&&k.block===b&&k.bank===S&&(!b||b.solid)||(k.n++,k.at.copy(B),k.look=C,k.block=b,k.bank=S),k.n}let w=Fi(new Oe);function x(){for(;m.length;)m.pop().isolaOccluded=!1}function E(B,C=!1){if(r)for(let b of r.bodies)b.mesh.isolaRanges=!C&&B>0&&b.shown?.[B-1]||null;for(let b of o)b.mesh.isolaRanges=B>0&&b.runs?.[B-1]?.live?b.runs[B-1]:null}let y=e.onBeforeRender,v=e.onAfterShadows,i=e.onAfterRender;return e.onBeforeRender=function(B,C,b){y.apply(this,arguments),p++;let S=n.bladeView!==!1&&!n.lodRangeOff&&b.isPerspectiveCamera&&!b.isArrayCamera;S&&d.setFromProjectionMatrix(h.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse));let k=S&&n.houseHides!==!1?t(b):null,T=S&&n.bankHides!==!1?s(b):null,_=T?k?{hides:M=>T.hides(M)||k.hides(M)}:T:k,R=S&&r?c(b):null,Q=I(h,S,k,T);for(let M of o){let{mesh:z,c:H,width:W}=M;if(!H.cells)continue;let $=(M.runs||=[])[p-1]||={starts:new Int32Array(H.cells.first.length),counts:new Int32Array(H.cells.first.length),count:0,live:!1};if($.live=!n.lodRangeOff,!$.live||!z.visible||z.isolaOccluded)continue;let K=H.cells.groups[W];($.sight!==Q||$.boxes!==K||$.culled!==z.frustumCulled||!w1($.pass,M.pass))&&(E1(M,K,S&&z.frustumCulled?d:null,z.frustumCulled?_:null,$),$.sight=Q,$.boxes=K,$.culled=z.frustumCulled,$.pass=M.pass),!$.count&&S&&z.frustumCulled&&(z.isolaOccluded=!0,m.push(z))}let D=null;if(r)for(let M of r.bodies){let{mesh:z}=M,H=M.shown||=[];S&&M.frame&&M.frame!==D&&(D=M.frame,u.setFromProjectionMatrix(f.copy(M.frame).invert().premultiply(h)),B?.getDrawingBufferSize&&n.roomLevels!==!1?(A.setFromMatrixPosition(b.matrixWorld).applyMatrix4(M.frame),A.grain=I1.px/(.5*b.projectionMatrix.elements[5]*B.getDrawingBufferSize(l).y)):A.grain=0),S&&z.userData.early&&z.visible&&z.onBeforeRender(B,C,b);let W=S&&n.bodyRuns!==!1&&z.visible&&!z.isolaOccluded?r.pass(M,p-1,M.frame?u:d,M.indoors?R:M.house&&k?.solid?n.houseSelf===!1?null:k.self||null:k,M.frame?A:null,R||k&&!k.solid?0:Q):null;H[p-1]=W,W&&!W.count&&(z.isolaOccluded=!0,m.push(z))}if(S&&Js.length&&B?.getDrawingBufferSize&&n.faint!==!1){A.setFromMatrixPosition(b.matrixWorld);let M=.5*Math.abs(b.projectionMatrix.elements[5])*(B.getRenderTarget()?.height||B.getDrawingBufferSize(l).y);for(let z of Js)z.visible&&!z.isolaOccluded&&qv(z,A,M)&&(z.isolaOccluded=!0,m.push(z))}if(k?.solid)for(let{mesh:M,drift:z}of a())M.visible&&!M.isolaOccluded&&M.geometry.boundingBox&&k.hides(w.local(M,z))&&(M.isolaOccluded=!0,m.push(M));E(p,!0)},e.onAfterShadows=function(){x(),E(p),v&&v.apply(this,arguments)},e.onAfterRender=function(){i&&i.apply(this,arguments),p=Math.max(0,p-1),E(p)},()=>{x(),p=0,E(0)}}function x0(e){let o=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||o.some(([,d])=>d.isInterleavedBufferAttribute||d.isInstancedBufferAttribute||d.isGLBufferAttribute||!d.array||d.count!==n))return e;let t=o.map(([,d])=>({bytes:new Uint8Array(d.array.buffer,d.array.byteOffset,d.array.byteLength),size:d.itemSize*d.array.BYTES_PER_ELEMENT})),a=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),r=a.length-1,c=new(n>65535?Uint32Array:Uint16Array)(n),s=[],h=(d,m)=>{for(let{bytes:f,size:u}of t)for(let A=0,l=d*u,p=m*u;A<u;A++)if(f[l+A]!==f[p+A])return!1;return!0};for(let d=0;d<n;d++){let m=2166136261;for(let{bytes:u,size:A}of t)for(let l=d*A,p=l+A;l<p;l++)m=Math.imul(m^u[l],16777619);let f=(m^m>>>15)&r;for(;a[f]>=0&&!h(d,s[a[f]]);)f=f+1&r;a[f]<0&&(a[f]=s.length,s.push(d)),c[d]=a[f]}if(s.length>n*.9)return e;for(let[d,m]of o){let f=new m.array.constructor(s.length*m.itemSize);s.forEach((u,A)=>f.set(m.array.subarray(u*m.itemSize,(u+1)*m.itemSize),A*m.itemSize)),e.setAttribute(d,new Me(f,m.itemSize,m.normalized))}return e.setIndex(new Me(c,1)),e}var Xs=-3.52,Oh=.812,y0=.28,Vv=.015,{abs:Kv,floor:Wh,max:Yv,min:Uh,round:qh}=Math;function jv(e){let o=Et.x[0]+.12,n=Et.x[1]-.12,t=Uh(Xs-Et.z[0],Et.z[1]-Xs)-.12,a=qh((n-o)/y0),r=qh((t-.06)/y0),c=new te,s=[],h=[],d=[0,1].map(()=>new Float32Array((a+1)*(r+1)).fill(1/0));for(let[m,f]of e)for(let u=0;u<m.count;u++){c.fromBufferAttribute(m,u).applyMatrix4(f);let A=Kv(c.z-Xs),l=Wh((c.x-o)/y0),p=Wh((A-.06)/y0),g=c.y+Oh*A,I=d[c.z>Xs?1:0];for(let w of[l,l+1])for(let x of[p,p+1])w>=0&&w<=a&&x>=0&&x<=r&&(I[x*(a+1)+w]=Uh(I[x*(a+1)+w],g))}return d.forEach((m,f)=>{let u=s.length/3,A=0;for(let l of m)l<1/0&&(A=Yv(A,l));if(A)for(let l=0;l<=r;l++)for(let p=0;p<=a;p++){let g=m[l*(a+1)+p],I=.06+(t-.06)*l/r;if(s.push(o+(n-o)*p/a,(g<1/0?g:A-.25)-Oh*I-Vv,Xs+(f?I:-I)),p&&l){let w=u+l*(a+1)+p;h.push(w,w-1,w-a-1,w-1,w-a-2,w-a-1)}}}),{pos:s,index:h}}function Vh(e,o,n){let t=new Oe().copy(n.matrixWorld).invert(),a=[];e.traverse(d=>{let m=d.material?.name,f=d.isMesh&&d.geometry.attributes.position;f&&(m===o.materials.roofPaint1||m===o.materials.roofPaint2)&&(f.array||f.data?.array)&&(d.updateWorldMatrix(!0,!1),a.push([f,t.clone().multiply(d.matrixWorld)]))});let{pos:r,index:c}=jv(a);if(!c.length)return null;let s=new ct;s.setAttribute("position",new $e(r,3)),s.setAttribute("normal",new $e(r.map((d,m)=>m%3===1?1:0),3)),s.setIndex(c);let h=new He(s,new kt({color:3809557,side:nt}));return h.name="The boards under the tiles",h.userData.houseWarp=h.userData.keepPainted=!0,n.add(h),h}var Jv=({planes:e},{min:o,max:n})=>!!e&&e.every(({normal:{x:t,y:a,z:r},constant:c})=>t*(t>0?o.x:n.x)+a*(a>0?o.y:n.y)+r*(r>0?o.z:n.z)+c>=1e-6),Cl=128,Jh=2400,Kh=2;function Xv(e,o=Jh){let n=e.geometry,t=n?.attributes.position,a=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(a)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&t&&!t.isGLBufferAttribute&&(t.isInterleavedBufferAttribute?t.data.array:t.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:t.count)>=o*3)}var $v=new Oe;function Yh(e,o,n,t=e.geometry.attributes.position,a=null){let r=(a?$v.multiplyMatrices(a,e.matrixWorld):e.matrixWorld).elements,c=o?o.length:t.count,s=t.isInterleavedBufferAttribute?t.data.array:t.array,h=t.isInterleavedBufferAttribute?t.data.stride:t.itemSize,d=t.offset||0,m=t.normalized?s instanceof Int16Array?1/32767:s instanceof Uint16Array?1/65535:s instanceof Int8Array?1/127:1/255:1,f=[];for(let u=0;u<c;u+=Cl*3){let A=new mt,{min:l,max:p}=A;for(let g=u,I=Math.min(c,u+Cl*3);g<I;g++){let w=(o?o[g]:g)*h+d,x=s[w]*m,E=s[w+1]*m,y=s[w+2]*m,v=r[0]*x+r[4]*E+r[8]*y+r[12],i=r[1]*x+r[5]*E+r[9]*y+r[13],B=r[2]*x+r[6]*E+r[10]*y+r[14];v<l.x&&(l.x=v),v>p.x&&(p.x=v),i<l.y&&(l.y=i),i>p.y&&(p.y=i),B<l.z&&(l.z=B),B>p.z&&(p.z=B)}f.push(A.expandByScalar(n))}return f}function Xh(){let e=[],o=new WeakSet,n=[],t={};function a(f,u=.02,A=!1){if(o.has(f)||!Xv(f,A||f.userData.houseWarp?1:Jh))return null;o.add(f),f.updateWorldMatrix(!0,!1);let l=f.geometry,p=new Map,g=f.matrixWorld.clone(),I=A?.isMatrix4?n.find(x=>x.equals(A))||n[n.push(A.clone())-1]:null;for(let x of new Set([l.index,f.userData.lod?.near,f.userData.lod?.far,...(f.userData.lod?.fine||[]).map(E=>E.index)])){if(x===void 0||x&&!x.array)continue;let E=Yh(f,x?x.array:null,u,void 0,I),y=new mt;for(let v of E)y.union(v),I&&(v.room=!0,v.slack=Math.max(0,u-.02));p.set(x||t,{boxes:E,all:y,bytes:x?x.array.BYTES_PER_ELEMENT:1,count:x?x.count:l.attributes.position.count})}let w={mesh:f,g:l,at:g,levels:p,runs:[],stray:u,indoors:!!A,frame:I,house:!!f.userData.houseWarp,own:f.onBeforeRender!==pa.prototype.onBeforeRender&&!f.userData.early,most:Math.max(...[...p.values()].map(x=>x.boxes.length))};return e.push(w),w}function r(f,u=null){let A=e.find(I=>I.mesh===f),l=f.userData.lod,p=f.geometry.attributes.position;if(!A||!l||!A.at.equals(f.matrixWorld))return;let g=u?{array:u,itemSize:3,count:u.length/3}:p;if(g.isInterleavedBufferAttribute?g.data.array:g.array){for(let I of[l.near,l.far,...(l.fine||[]).map(w=>w.index)])if(I?.array&&!A.levels.has(I)){let w=Yh(f,I.array,A.stray,g,A.frame),x=new mt;for(let E of w)x.union(E),A.frame&&(E.room=!0,E.slack=Math.max(0,A.stray-.02));A.levels.set(I,{boxes:w,all:x,bytes:I.array.BYTES_PER_ELEMENT,count:I.count}),w.length>A.most&&(A.most=w.length,A.runs.length=0)}}}function c(f,u,{whole:A,ranges:l,boxes:p,levels:g},I){let w=e.find(y=>y.mesh===f);if(!w||!w.frame||w.own||!w.levels.has(f.geometry.index))return!1;let x=[],E=new mt;for(let y=0;y<p.length;y+=6){let v=new mt;v.min.fromArray(p,y),v.max.fromArray(p,y+3),v.expandByScalar(w.stray),v.room=!0,v.slack=Math.max(0,w.stray-.02),x.push(v),E.union(v)}return w.levels.set(u,{boxes:x,all:E,bytes:u.array.BYTES_PER_ELEMENT,count:A,ranges:l,levels:g,errors:I}),x.length>w.most&&(w.most=x.length,w.runs.length=0),f.geometry.setIndex(u),f.geometry.setDrawRange(0,A),!0}let s={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function h(f,u,A,l,p=null,g=0){let{mesh:I,g:w,at:x}=f,E=I.geometry===w?f.levels.get(w.index||t):null;if(!E||!I.frustumCulled||!x.equals(I.matrixWorld))return null;let{count:y}=E,v=f.runs[u]||={starts:new Int32Array(f.most),counts:new Int32Array(f.most),count:0,drawn:0},i=Math.max(0,w.drawRange.start),B=Math.min(y,i+w.drawRange.count),C=p?p.grain:0;return g&&v.sight===g&&v.level===E&&v.block===l&&v.grain===C&&v.from===i&&v.upto===B?v.said:(v.sight=g,v.level=E,v.block=l,v.grain=C,v.from=i,v.upto=B,v.said=d(f,E,v,A,l,p,i,B))}function d(f,u,A,l,p,g,I,w){let{boxes:x,bytes:E}=u;if(A.count=A.drawn=0,!l.intersectsBox(u.all))return A;let y=Jv(l,u.all);if(p?.apart?.(u.all)&&(p=null),f.own)return x.some(b=>(y||l.intersectsBox(b))&&!(p&&p.hides(b)))?null:s;if(u.ranges){let{ranges:b,levels:S,errors:k}=u,T=0,_=-1;for(let R=0;R<x.length;R++){let Q=x[R];if(!(y||l.intersectsBox(Q))||p&&p.hides(Q))continue;let D=0;if(g){let H=Math.max(Q.min.x-g.x,0,g.x-Q.max.x),W=Math.max(Q.min.y-g.y,0,g.y-Q.max.y),$=Math.max(Q.min.z-g.z,0,g.z-Q.max.z),K=Math.sqrt(H*H+W*W+$*$)*g.grain;for(;D<k.length&&k[D]<=K;)D++}let M=b[(R*S+D)*2],z=b[(R*S+D)*2+1];z&&(M===_?A.counts[T-1]+=z:(A.starts[T]=M*E,A.counts[T++]=z),_=M+z,A.drawn+=z)}return A.count=T,A}let v=Cl*3,i=0,B=-Kh-2,C=0;for(let b=Math.floor(I/v),S=Math.min(x.length,Math.ceil(w/v));b<S;b++){if(!(y||l.intersectsBox(x[b]))||p&&p.hides(x[b]))continue;let k=Math.max(I,b*v),T=Math.min(w,(b+1)*v);i&&b-B<=Kh+1?A.counts[i-1]+=T-C:(A.starts[i]=k*E,A.counts[i++]=T-k),B=b,C=T}A.count=i;for(let b=0;b<i;b++)A.drawn+=A.counts[b];return A}return{add:a,boxesNow:f=>e.find(A=>A.mesh===f&&!A.frame)?.levels.get(f.geometry.index||t)?.boxes||null,has:f=>e.some(u=>u.mesh===f),levelsOf:r,graded:c,pass:h,bodies:e}}var jh={"Kitchen wildflowers":.6,path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function $s(e,o){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(jh[e.name])return jh[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===o.materials.pier||n==="WEB_island_mat"?.15:0}var{abs:w0,atan2:E0,ceil:$h,cos:Sl,floor:Zs,max:ei,min:Zv,PI:Ml,sin:Ql,sqrt:Zh}=Math,B0=(e,o)=>Zh(e*e+o*o),No=300,es=.5,ex=84,Mr=$h(ex/es),tx=.06,ox=.1,Rl=.06,nx=0;function em(e,o=.02){let{N:n,x0:t,z0:a,cw:r,ch:c,h:s}=e,h=new Float32Array(No*Mr),d=new Float32Array(No),m=NaN,f=0,u=0,A=0,l=2*Ml/No,p=0,g=!0,I=0,w=new Float64Array(n*n).fill(-9);for(let b=0;b<n-1;b++)for(let S=0;S<n-1;S++){let k=b*n+S;w[k]=Zv(s[k],s[k+1],s[k+n],s[k+n+1])}let x=new Float64Array(Mr),E=new Float64Array(Mr),y=new Int32Array(No);function v(b){y[b]=I;let S=n-1,k=o+tx,T=Sl(A+b*l),_=Ql(A+b*l),R=-1/0,Q=g,D=0;for(let M=0,z=b*Mr;M<Mr;M++,z++){let H=x[M],W=Zs((m+T*H-t)/r-.5),$=Zs((u+_*H-a)/c-.5),K=W<0||$<0||W>=S||$>=S?-9:w[$*n+W];if(K<k)R=-1/0,Q=!1;else{let re=(K-ox-f)/E[M];re>R&&(R=re),Q&&(D=E[M])}h[z]=R}d[b]=D}function i(b){if(!(b.y<o-.2))return!1;if(w0(b.x-m)+w0(b.y-f)+w0(b.z-u)<Rl)return!0;m=b.x,f=b.y,u=b.z,I=++nx;let S=t+n*r,k=a+n*c;if(p=Zs(B0(ei(t-m,0,m-S),ei(a-u,0,u-k))/es)*es,g=p<4,A=-Ml,l=2*Ml/No,!g){let T=E0((a+k)/2-u,(t+S)/2-m),_=Sl(T),R=Ql(T),Q=0;for(let D of[t-m,S-m])for(let M of[a-u,k-u])Q=ei(Q,w0(E0(_*M-R*D,_*D+R*M)));A=T-Q,l=2*Q/(No-1)}for(let T=0;T<Mr;T++)x[T]=p+(T+.5)*es,E[T]=p+(T+1)*es;return!0}function B(b){return b.bank>>1!==I&&(b.bank=I*2+(C(b)?1:0)),(b.bank&1)===1}function C({min:b,max:S}){let k=ei(b.x-m,0,m-S.x),T=ei(b.z-u,0,u-S.z),_=B0(k,T)-Rl,R=Zs((_-p)/es)-2;if(R<0||R>=Mr)return!1;let Q=(b.x+S.x)/2-m,D=(b.z+S.z)/2-u,M=E0(D,Q),z=B0(S.x-b.x,S.z-b.z)/2,H=B0(Q,D);if(H<2*z)return!1;let W=z/Zh(H*H-z*z),$=H+z,K=(S.y-f+Rl)/_,re=g?M-A:E0(Ql(M-A-l*No/2),Sl(M-A-l*No/2))+l*No/2,O=Zs((re-W)/l)-1,J=$h((re+W)/l)+1;if(!g&&(O<0||J>=No))return!1;for(let ee=O;ee<=J;ee++){let ae=(ee%No+No)%No;if(y[ae]!==I&&v(ae),!(h[ae*Mr+R]>K)||d[ae]&&$>d[ae]-1)return!1}return!0}return{from:i,hides:B}}var tm=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],rx=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],ax=[7,4,9,9,4,11,4,0,11,11,0,13],I0=[tm,rx,ax];function om(e,o){let n=0,t=e.length*16;for(;n<t;){let a=n+t>>1;e[a>>4]>o?t=a:n=a+1}return n*3}function nm(e,o,n){let t=e.index.array,a=t.length/48;if(!a||a>65536||!Number.isInteger(a))return null;let r=new Uint32Array(a),c=new Float32Array(a);for(let u=0;u<a;u++){let A=u*48,l=t[A];for(let g=1;g<48;g++)if(t[A+g]!==l+tm[g])return null;let p=Math.min(4095,Math.max(0,o(l)*4096|0));r[u]=p<<16|u}r.sort();for(let u=0;u<a;u++)c[u]=o(t[(r[u]&65535)*48]);let s=om(c,n),h=s/48,d=[],m=0;for(let u of I0)d.push(m),m+=h*u.length;let f=new t.constructor(m);for(let u=0;u<h;u++){let A=t[(r[u]&65535)*48];I0.forEach((l,p)=>{for(let g=0;g<l.length;g++)f[d[p]+u*l.length+g]=A+l[g]})}return e.setIndex(new e.index.constructor(f,1)),{split:s,seeds:c,at:d}}function kl(e,{split:o,seeds:n,at:t},a,r,c){let s=om(n,a)/48,h=c?2:Math.min(2,Math.floor(r)),d=I0[h].length,m=h<2&&s*48===o?Math.floor(s*(r-h)):0;e.setDrawRange(t[h]+m*d,(s-m)*d+(m?m*I0[h+1].length:0))}function rm(e,o){let n=e.index.array,t=n.length/3,a=new Float32Array(t);for(let m=0;m<t;m++)a[m]=o(n[m*3]);let r=4096,c=new Uint32Array(r+1),s=m=>Math.min(r-1,Math.max(0,m*r|0));for(let m=0;m<t;m++)c[s(a[m])+1]++;for(let m=0;m<r;m++)c[m+1]+=c[m];let h=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),d=new Float32Array(t);for(let m=0;m<t;m++){let f=c[s(a[m])]++;h[f*3]=n[m*3],h[f*3+1]=n[m*3+1],h[f*3+2]=n[m*3+2],d[f]=a[m]}return e.setIndex(new Me(h,1)),d}var am=(e,o)=>{let n=0,t=e.length;for(;n<t;){let a=n+t>>1;e[a]>o?t=a:n=a+1}return n*3},ts=(e,o,n)=>{let t=Math.min(Math.max((n-e)/(o-e),0),1);return t*t*(3-2*t)};function sm({keep:e=.76,mirrorKeep:o=.76,scale:n=1,mirrorScale:t=1,far:a=null}){let r={uLeafKeep:{value:e},uLeafScale:{value:n}},c=null,s=null,h=e,d=n,m=null,f=0;function u(p,g,I=!1){let w=p.geometry.index.count;if(m=I?nm(p.geometry,g,e):null,s=m?null:rm(p.geometry,g),c=p,A(h,d),m){let x=null,E=p.geometry;p.onBeforeShadow=()=>{x={...E.drawRange},kl(E,m,h,1,!0)},p.onAfterShadow=()=>{x&&E.setDrawRange(x.start,x.count),x=null}}console.info(`leaf cards: ${w/3} triangles sorted by seed; the main pass draws ${(p.geometry.drawRange.count/w*100).toFixed(0)} %`)}function A(p,g,I=!1){r.uLeafKeep.value=p,r.uLeafScale.value=g,m?kl(c.geometry,m,p,f,I):c&&c.geometry.setDrawRange(0,am(s,p))}function l(p,g=0){if(f=a?ts(10,17,p)+ts(18,30,p):ts(Math.max(10,.017*g),Math.max(18,.034*g),p)+ts(Math.max(28,.049*g),Math.max(52,.096*g),p),a){let I=ts(a.from,a.to,p);h=e+(a.keep-e)*I,d=Math.min(Math.sqrt(.76/h),n)}return h}return{uniforms:r,attach:u,update:l,main:()=>A(h,d),mirror:()=>A(Math.min(o,h*(o/e)),a?d:t,!0),keep:e}}function im({near:e=1,far:o=.3,from:n=40,to:t=90}){let a=[];function r(s,h){let d=rm(s.geometry,h);s.geometry.computeBoundingSphere(),a.push({o:s,seeds:d})}function c(s){for(let{o:h,seeds:d}of a){let m=h.geometry.boundingSphere.center.clone().applyMatrix4(h.matrixWorld),f=Math.hypot(s.position.x-m.x,s.position.z-m.z)-h.geometry.boundingSphere.radius*h.getWorldScale(new te).x;h.geometry.setDrawRange(0,am(d,e+(o-e)*ts(n,t,f)))}}return{attach:r,update:c}}var cm=!1;function Xn(e){cm||(cm=!0,$t({type:"error",message:e}));let o=document.getElementById("loading");o||(o=document.createElement("div"),o.id="loading",document.body.appendChild(o)),o.style.opacity=1,o.classList.add("failed"),o.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),o.appendChild(n)}function lm(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function Am(e){addEventListener("error",()=>{lm()&&Xn("The island could not load.")}),addEventListener("unhandledrejection",()=>{lm()&&Xn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",o=>{o.preventDefault(),Xn("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function fm(e,o=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},o)}var St={uniform:{value:new te(0,0,-1)},reach:5.4,step:.6,on:!0,sync:!1,whole:!1},sx=4.5,ix=St.step.toFixed(2),cx=14,b0=8,Ko=36,dn=12,hm=e=>e!==0&&(e&1)===0,mm=(e,o)=>e?o?Math.max(2,e&-2):e|1:0,pm=(e,o,n)=>(e===4||e===6)&&o.length===(e-2)*3&&n.startsWith(o.join()+",");function gm(e,o,n,t,a,r){if(e.getY(o+n-1)===e.getY(o)&&e.getX(o+n-1)===e.getX(o))return 0;let c=t+Math.min(e.getY(o),e.getY(o+1))*r.y-a;if(!(c>.05&&c<.8))return 0;for(let s=o;s<o+2;s++)e.setY(s,e.getY(s)-(c+.02)/r.y);return c}function vm(e,o,n,t,a){let r=1/0,c=-1/0;for(let h=o;h<o+n;h++){let d=e.getY(h);d<r&&(r=d),d>c&&(c=d)}let s=t+r*a;return s>.03&&s<1&&(c-r)*a>.02?s+.02:0}function xm(e,o,n){let t=a=>Math.max(-32767,Math.min(32767,Math.round(a)));for(let a=0;a<o.length;a++){let r=3*(o[a]+n[a]-2),c=r+3,s=r-6,h=r-3,d=0,m=0;for(let u=0;u<3;u++){let A=e[r+u]+e[c+u]-e[s+u]-e[h+u],l=e[c+u]-e[r+u];d+=A*A/4,m+=l*l}let f=Math.min(.8,.9*Math.sqrt(m)/Math.max(1,Math.sqrt(d)));for(let u=0;u<3;u++){let A=(e[r+u]+e[c+u])/2,l=A+f*(A-(e[s+u]+e[h+u])/2),p=.03*(e[c+u]-e[r+u]);e[r+u]=t(l-p),e[c+u]=t(l+p)}}}var lx=.27,Ax=.23,Dl=.22;function ym(e,o,n,t){let a=0,r=[0,0,0,0];for(let c=n;c<t;){if(!hm(o[c*4+3])){c++;continue}let s=c*3;c+=b0;let h=0,d=0,m=!1,f=0,u=0,A=0,l=0,p=0,g=0;for(let y=0;y<4;y++){let v=s+y*6,i=e[v+3]-e[v],B=e[v+4]-e[v+1],C=e[v+5]-e[v+2],b=(e[v]+e[v+3])/2,S=(e[v+1]+e[v+4])/2,k=(e[v+2]+e[v+5])/2;r[y]=Math.sqrt(i*i+B*B+C*C),r[y]>d&&(d=r[y]),y&&(h+=Math.sqrt((b-l)**2+(S-p)**2+(k-g)**2),i*f+B*u+C*A<0&&(m=!0)),f=i,u=B,A=C,l=b,p=S,g=k}if(!h||!m&&d<=lx*h&&r[3]<=Dl*1.6*d)continue;a++;let I=Math.min(1,Ax*h/d),w=0,x=0,E=0;for(let y=0;y<4;y++){let v=s+y*6,i=(e[v+3]-e[v])*w+(e[v+4]-e[v+1])*x+(e[v+5]-e[v+2])*E<0?-1:1,B=i*.5*I*(y===3&&r[3]>Dl*d?Dl*d/r[3]:1);for(let C=0;C<3;C++){let b=(e[v+C]+e[v+C+3])/2,S=B*(e[v+C+3]-e[v+C]);e[v+C]=Math.round(b-S),e[v+C+3]=Math.round(b+S)}w=e[v+3]-e[v],x=e[v+4]-e[v+1],E=e[v+5]-e[v+2]}}return a}function fx(e,o,n,t){let a=n.length/4,r=0,c=f=>{for(let u=0;u<a;)hm(n[u*4+3])?((e[(u+6)*3+1]||e[(u+7)*3+1])&&f(u),u+=b0):u++};c(()=>r++);let s=new Int16Array(r*Ko),h=new Uint8Array(r*dn),d=new Float32Array(r),m=0;return c(f=>{let u=m*Ko,A=m*dn;for(let l=f;l<f+b0;l++)s[u++]=e[l*3],s[u++]=e[l*3+1],s[u++]=e[l*3+2],s[u++]=l-f&1?l-f===1?t[f]-32768:0:Math.round(o[l*4+3]*32767/255);for(let l=0;l<4;l++)s[u++]=n[f*4+l];for(let l=f;l<f+b0;l+=2)for(let p=0;p<3;p++)h[A++]=o[l*4+p]+o[l*4+4+p]+1>>1;d[m++]=t[f]/65535}),{count:r,shape:s,tint:h,own:d}}var wm="swA swB swC swD swE swF swG swH".split(" "),Em=`
  uniform vec3 uSward;
  #ifdef SWARD
  uniform vec3 uRootC, uRootH; attribute vec4 _root3q;
  attribute vec4 ${wm.join(", ")}, swT0, swT1, swT2;
  vec3 swPos, swTint; vec4 _height4; float _phase;
  #define position swPos
  #if SWARD < 8
  #define EASE .22
  #else
  #define EASE .66
  #endif


  void swardPoint() {
    float t = float(gl_VertexID >> 1) / float(SWARD), u = 1. - t, at = 3. * t, off = distance(cameraPosition.xz, uRootC.xz + uRootH.xz * _root3q.xz), far = sqrt(max(uSward.z, .01)) - ${ix}, away = smoothstep(EASE * far, far, off);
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
`,Bm=`
  #ifdef BLADE_NEAR
  { vec2 off = _root - uSward.xy; bool here = dot(off, off) < uSward.z && mod(floor(_root3q.w * 32767. + .5), 2.) < .5 && uMirror < .5;
    #ifdef SWARD
    here = !here;
    #endif
    if (here) transformed.xyz = vec3(0., -1.0e4, 0.); }
  #endif
`;function ux(e,o,n,t){let a=u=>{let A=Math.sin(n*917.3+u*78.2)*43758.5;return A-Math.floor(A)},r=1.5*(a(1)-.5),c=Math.cos(r)*(.78+.18*a(2)),s=Math.sin(r)*(.78+.18*a(2)),h=6.2832*a(3),d=.08+.11*a(4),m=.74+.24*a(5);for(let u=o;u<o+32;u+=4){let A=e[u],l=e[u+2];e[u]=c*A+s*l,e[u+1]*=m,e[u+2]=c*l-s*A}e[o+15]=32767;let f=(u,A)=>{e[o+u]=Math.max(-32767,Math.min(32767,e[o+u]+A/t[u-32]))};f(32,d*Math.cos(h)),f(33,-.012),f(34,d*Math.sin(h))}function dx(e,o,n){let t=.8+.09*(n*13.7%1);for(let a=o;a<o+dn;a++)e[a]=Math.round(e[a]*(a%3===(o+2)%3?Math.min(1,t+.07):t))}var ti=3,hn=12,Po=1.2,hx=.9,mx=(e,o)=>e*e+o*o<Po*Po?0:1+Math.min(hn-1,Math.floor((Math.atan2(o,e)/Math.PI+1)*hn/2)),$n=[2,3],px=e=>e<$n[0]?0:e<$n[1]?1:2,um=(e,o)=>e<0?0:e===0?Po:e>$n.length?o:$n[e-1],gx=(e,o,n=Po)=>[e,e+1].flatMap(t=>{let a=(t*2/hn-1)*Math.PI;return[n*Math.cos(Math.PI/hn),o/Math.cos(Math.PI/hn)].map(r=>[r*Math.cos(a),r*Math.sin(a)])}),vx=[[-Po,-Po],[-Po,Po],[Po,-Po],[Po,Po]],xx=[],yx=(e,o,n)=>{let t=xx[e]||=[],a=t.find(c=>c.reach===o&&c.from===n);if(a)return a.at;let r=gx(e,o,n);return t.push({reach:o,from:n,at:r}),r};function wx(e,o,n,t,a,r,c,s=Po){let h=o<0?vx:yx(o,a,s);for(let d=0;d<e.length;d++){let{normal:m,constant:f}=e[d],u=Math.max(m.y*r,m.y*c)+f+hx,A=!1;for(let l=0;l<4&&!A;l++)A=m.x*(n+h[l][0])+m.z*(t+h[l][1])+u>0;if(!A)return!1}return!0}var dm=(e,o,n,t,a)=>{for(let r=0;r<a;r++)e[o+r]=n[t+r]};function Im(e,o,{pairs:n=10,reach:t=St.reach,thick:a=!1,points:r=!1,sync:c=!1}={}){St.reach=t,St.sync=c;let s=e.getContext(),h=new Oe,d=new ro,m=new Map,f=new Se(1e6,1e6),u=null,A=null,l=0,p=[],g=[],I=[],w,x,E=!0,y=0,v=0,i=[];function B(_){let R=[],Q=new Me(new Float32Array(n*6),3);l=_;for(let M=2;M<n*2;M+=2)R.push(M-2,M-1,M,M-1,M+1,M);w=new hc(new Int16Array(_*Ko),Ko),x=new hc(new Uint8Array(_*dn),dn);for(let M of[w,x])M.setUsage(ha);let D=new Af(R,1);return Array.from({length:hn+1},()=>Array.from({length:$n.length+1},()=>{let M=new Qi;return M.setIndex(D),M.setAttribute("position",Q),M.boundingSphere=new io,C(M,0,0),M}))}function C(_,R,Q){let D=R*Ko,M=R*dn;_.instanceCount=Q,_.userData.from=R,_.userData.filled=v,wm.forEach((z,H)=>_.setAttribute(z,new _n(w,4,D+H*4,!0))),_.setAttribute("_root3q",new _n(w,4,D+32,!0));for(let z=0;z<3;z++)_.setAttribute("swT"+z,new _n(x,4,M+z*4,!0))}function b(_){return A||(A=_.clone(),A.onBeforeCompile=_.onBeforeCompile,Object.hasOwn(_,"customProgramCacheKey")&&(A.customProgramCacheKey=_.customProgramCacheKey),A.defines={..._.defines,SWARD:n-1,...r?{SHADE_AT_POINTS:1}:{}},A.name=(_.name||"blade")+" sward",A)}function S(_){let R=_.mesh.geometry,Q=R.attributes,D=Q.position.count,M=[Q.position,Q.color,Q._root3q,Q._phase].map(re=>e.isolaAttributes.get(re)?.buffer);if(M.some(re=>!re))return null;let z=[D*6,D*4,D*8,D*2],H=z.reduce((re,O)=>re+O),W=s.createBuffer(),$=0;s.bindBuffer(s.COPY_WRITE_BUFFER,W),s.bufferData(s.COPY_WRITE_BUFFER,H,s.STREAM_READ),M.forEach((re,O)=>{s.bindBuffer(s.COPY_READ_BUFFER,re),s.copyBufferSubData(s.COPY_READ_BUFFER,s.COPY_WRITE_BUFFER,0,$,z[O]),$+=z[O]}),s.bindBuffer(s.COPY_READ_BUFFER,null),s.bindBuffer(s.COPY_WRITE_BUFFER,null);let K=St.sync?null:s.fenceSync(s.SYNC_GPU_COMMANDS_COMPLETE,0);return s.flush(),{buffer:W,wait:K,n:D,total:H,seen:y,blades:null}}function k(_){if(_.blades)return!0;if(_.wait){let D=s.clientWaitSync(_.wait,0,0);if(D!==s.ALREADY_SIGNALED&&D!==s.CONDITION_SATISFIED)return!1;s.deleteSync(_.wait)}let R=new ArrayBuffer(_.total),Q=_.n;return s.bindBuffer(s.COPY_READ_BUFFER,_.buffer),s.getBufferSubData(s.COPY_READ_BUFFER,0,new Uint8Array(R)),s.bindBuffer(s.COPY_READ_BUFFER,null),s.deleteBuffer(_.buffer),_.buffer=_.wait=null,_.blades=fx(new Int16Array(R,0,Q*3),new Uint8Array(R,Q*6,Q*4),new Int16Array(R,Q*10,Q*4),new Uint16Array(R,Q*18,Q)),E=!0,!0}function T(_,R,Q){let D=o.c.value,M=o.h.value,z=[M.x/32767,M.y/32767,M.z/32767],H=St.reach*St.reach,W=Math.ceil(St.reach*3),$=Array.from({length:(hn+1)*W},()=>[]),K=0,re=0;if(Q.forEach(({blades:J},ee)=>{for(let ae=0;ae<J.count;ae++){let Z=ae*Ko+32,L=D.x+z[0]*J.shape[Z]-_,F=D.z+z[2]*J.shape[Z+2]-R,Y=L*L+F*F;if(Y>=H)continue;let V=Math.sqrt(Y);J.own[ae]<=Math.max(Li(Math.max(0,V-1)),Li(V),Li(V+1))+1e-4&&($[mx(L,F)*W+Math.floor(V*3)].push(ee*65536+ae),K+=a?2:1)}}),K>l){for(let J of i.flat())J.dispose();i=B(Math.ceil(K*1.35)),u.children.forEach((J,ee)=>{J.geometry=i[ee][0]})}let O=$n.length+1;v++,I=Array((hn+1)*O+1).fill(0),p=Array((hn+1)*O).fill(1e9),g=Array((hn+1)*O).fill(-1e9);for(let J=0;J<$.length;J++){let ee=J%W,ae=Math.floor(J/W)*O+px((ee+.5)/3);(ee===0||ee===$n[0]*3||ee===$n[1]*3)&&(I[ae]=re);for(let Z of $[J]){let L=Q[Z>>>16].blades,F=Z&65535,Y=D.y+z[1]*L.shape[F*Ko+33];Y<p[ae]&&(p[ae]=Y),Y>g[ae]&&(g[ae]=Y);for(let V=0;V<=+a;V++)dm(w.array,re*Ko,L.shape,F*Ko,Ko),dm(x.array,re*dn,L.tint,F*dn,dn),V&&(ux(w.array,re*Ko,L.own[F],z),dx(x.array,re*dn,L.own[F])),re++}}for(let[J,ee]of[[w,Ko],[x,dn]])J.clearUpdateRanges(),J.addUpdateRange(0,K*ee),J.needsUpdate=!0;I[(hn+1)*O]=K,f.set(_,R),E=!1}return{get mesh(){return u},held:m,state:St,material:b,update(_){let R=St.uniform.value,Q=sn[0];if(!Q?.near||!Q.mesh.parent)return;if(!u){u=new Co,u.name="near_sward",u.matrixAutoUpdate=!1,u.matrix.copy(Q.mesh.matrix),Q.mesh.parent.add(u),i=B(1024);for(let[ee]of i){let ae=new He(ee,b(Q.near));ae.name="near_sward",ae.renderOrder=-1,ae.castShadow=ae.frustumCulled=ae.matrixAutoUpdate=!1,ae.raycast=()=>{},ae.layers.set(ti),u.add(ae)}u.updateMatrixWorld(!0)}A.clippingPlanes!==Q.near.clippingPlanes&&(A.clippingPlanes=Q.near.clippingPlanes,A.clipIntersection=Q.near.clipIntersection,A.needsUpdate=!0),y++;let{x:D,y:M,z}=_.position,H=St.reach+St.step,W=[],$=St.on,K=!1,re=!1;if(St.on)for(let ee of sn){let{min:ae,max:Z}=ee.c,L=Math.max(ae[0]-D,0,D-Z[0]),F=Math.max(ae[1]-M,0,M-Z[1]),Y=Math.max(ae[2]-z,0,z-Z[2]),V=L*L+F*F+Y*Y;if(V>H*H){if(!St.sync&&V<(H+sx)**2){let P=m.get(ee);!P&&!re&&(P=S(ee))&&(re=!0,m.set(ee,P)),P&&(P.seen=y,k(P))}continue}K=!0;let U=m.get(ee);if(!U){if(U=S(ee),!U){$=!1;continue}m.set(ee,U)}U.seen=y,k(U)?W.push(U):$=!1}let O=Math.hypot(D-f.x,z-f.y);if($&&K&&(E||O>St.step)){T(D,z,W);for(let[ee,ae]of m)m.size>cx&&ae.seen!==y&&ae.blades&&m.delete(ee)}let J=St.on&&K&&Math.hypot(D-f.x,z-f.y)<1.2&&I.at(-1)>0;if(R.set(f.x,f.y,J?St.reach*St.reach:-1),u.visible=J,J){_.layers.enable(ti),_.updateMatrixWorld(),d.setFromProjectionMatrix(h.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse));let ee=$n.length+1;u.children.forEach((ae,Z)=>{let L=-1,F=0;for(let P=0,N=Z*ee;P<ee;P++,N++)I[N+1]>I[N]&&(St.whole||wx(d.planes,Z-1,f.x,f.y,um(P+1,St.reach),p[N]-.05,g[N],um(P,St.reach)))&&(L<0&&(L=P),F=P);if(ae.visible=L>=0,!ae.visible)return;let Y=i[Z][L],V=I[Z*ee+L],U=I[Z*ee+F+1]-V;(Y.userData.from!==V||Y.userData.filled!==v)&&C(Y,V,U),Y.instanceCount=U,ae.geometry=Y})}}}}var C0=8;function bm({groundY:e,every:o=.2,radius:n=.7,fade:t=1.5}){let a=Array.from({length:C0},()=>new zt(0,0,-1e4,0)),r={uPart:{value:a},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new zt(1,1,-1,-1)}},c=-1e9,s=NaN,h=NaN,d=()=>{for(let f of a)f.set(0,0,-1e4,0);c=-1e9};function m(f,u){if(r.uPartNow.value=u,Math.hypot(f.x-s,f.z-h)>2.5&&d(),s=f.x,h=f.z,f.y-e(f.x,f.z)>2.6)a[0].w=0;else{if(u-c>o&&a[0].w>0&&Math.hypot(f.x-a[1].x,f.z-a[1].y)>.05){for(let l=C0-1;l>1;l--)a[l].copy(a[l-1]);a[1].set(f.x,f.z,u,1),c=u}a[0].set(f.x,f.z,u,1)}let A=r.uPartBox.value;A.set(1e9,1e9,-1e9,-1e9);for(let l of a)l.w>0&&u-l.z<t&&(A.x=Math.min(A.x,l.x-n),A.y=Math.min(A.y,l.y-n),A.z=Math.max(A.z,l.x+n),A.w=Math.max(A.w,l.y+n))}return{uniforms:r,update:m,clear:d,on:r.uPartOn}}var S0=(e=.7,o=1.5)=>`
uniform vec4 uPart[${C0}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${C0-1}; i++) {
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
`;var Gt=1,Tl={desk:2.2,phone:4},Ex=(e,o="desk")=>Math.pow(Tl[o]/Math.max(e,Tl[o]),1.45),Bx={desk:[[2.4,6],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[3,4],[4.4,3],[5.8,3],[7.6,3],[10.5,2],[16,2]]},Cm={desk:2300,phone:760},Ix=e=>Bx[e].map(([o,n],t,a)=>{let r=t?a[t-1][0]:0;return{to:o,pairs:n,from:r,blades:Math.ceil(Cm[e]*Ex(r,e))}});function Sm(e,o,n,t=320){let a=new Uint16Array(t*t*2),r=ps.toHalfFloat;for(let s=0,h=0;s<t;s++)for(let d=0;d<t;d++){let m=e.x+(d+.5)/t*e.z,f=e.y+(s+.5)/t*e.w,u=o(m,f);a[h++]=r(u),a[h++]=r(u>-.06?Math.max(-.5,Math.min(1,n(m,f))):-.5)}let c=new va(a,t,t,cr,ko);return c.magFilter=c.minFilter=nn,c.generateMipmaps=!1,c.needsUpdate=!0,c.name="turf-map",c}var bx=`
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

  vec2 root=aSquare.xy+${Gt.toFixed(1)}*fract(aSquare.z+(float(n)+1.)*vec2(.7548776662,.5698402910));
  vec3 h=lots(ivec3(n,ivec2(aSquare.xy)));
  ivec2 cell=ivec2(floor(root/.21)); vec3 tuft=lots(ivec3(cell,7)); vec2 from=root-(vec2(cell)+.25+.5*tuft.xy)*.21;
  root-=from*(.50-.25*h.x);
  vec2 off=root-cameraPosition.xz; vec4 soil=texture2D(uTurf,(root-uGroundBox.xy)/uGroundBox.zw);
  float d=length(vec3(off,cameraPosition.y-soil.r)), share=pow(uFull/max(d,uFull),1.45);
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
  float swell=.5+.5*sin(.74*root.x+.48*root.y)*sin(.58*root.y-.32*root.x), hill=sceneTurfHill(root);
  float L=(.130+.17*h.y*h.y+.060*h.x)*(.62+.72*tuft.z)*(.80+.40*swell)*mix(.74,1.12,hill)*held*smoothstep(.0,.28,soil.g)*mix(.66,1.,smoothstep(.05,.36,soil.r))*mix(.55,1.,rim);

  #ifndef EASED
  L*=grow;
  #endif
  if(L<mix(.045,.012,smoothstep(.06,.14,soil.r)))return;
  #ifdef EASED
  float seen=smoothstep(0.,1.,grow); L*=min(1.,3.*grow)*(.55+.45*grow);
  #endif

  float a=6.2831853*h.z; vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+1.1*out_*smoothstep(.0,.07,length(from))+.001);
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
`,Cx=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.+.085*vAcross),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Sx=[],M0=[],Mx=(e,o)=>e.d-o.d;function Qx(e,o,n,t,a){for(let r=0;r<e.length;r++){let{normal:c,constant:s}=e[r];if(!(c.x*(o+(c.x>0?Gt+.2:-.2))+c.y*(c.y>0?a+.35:t)+c.z*(n+(c.z>0?Gt+.2:-.2))+s>0))return!1}return!0}function Rx(e,o,n,t,a,r){let c=n.at(-1).to,s=Math.floor((e.x-c)/Gt),h=Math.floor((e.x+c)/Gt),d=Math.floor((e.z-c)/Gt),m=Math.floor((e.z+c)/Gt),f=0;for(let u=s;u<=h;u++)for(let A=d;A<=m;A++){let l=u*Gt,p=A*Gt,g=Math.max(l-e.x,0,e.x-l-Gt),I=Math.max(p-e.z,0,e.z-p-Gt);if(g*g+I*I>c*c*1.0001)continue;let w=t(l,p),x=a(l,p);if(x<w)continue;let E=Math.max(w-e.y,0,e.y-x),y=Math.sqrt(g*g+E*E+I*I);if(y>=c||o&&!Qx(o,l,p,w,x))continue;let v=Sx[f]||={x:.5,z:.5,d:.5,level:0},i=0;for(;i<n.length&&!(y<n[i].to);)i++;v.x=l,v.z=p,v.d=y,v.level=i,M0[f++]=v}M0.length=f,M0.sort(Mx);for(let u=0;u<f;u++)r(M0[u]);return f}function Mm(e,o,n,t){o.uTurf.value=n;let a=Ix(e),r=new Co,c=new Oe,s=new ro,h=new Se;r.name="fine_turf";let d=new Lt({side:nt,defines:{SHADE_AT_POINTS:1,...e==="phone"?{EASED:1}:{}},vertexShader:pr+Ln+Ti+S0()+Fs+Rd+A0+bx,fragmentShader:Cx,uniforms:{...o,uMost:{value:Cm[e]},uReach:{value:a.at(-1).to},uFull:{value:Tl[e]},uPx:{value:.001}}});d.name="fine turf";let m=n.image.width,f=ps.fromHalfFloat,u=new Map,A=(v,i)=>Math.round(v/Gt)*4096+Math.round(i/Gt);{let v=n.image.data;for(let i=0;i<m;i++)for(let B=0;B<m;B++){let C=(i*m+B)*2,b=f(v[C]);if(f(v[C+1])<=0||b<.05)continue;let S=t.x+(B+.5)/m*t.z,k=t.y+(i+.5)/m*t.w,T=A(Math.floor(S/Gt)*Gt,Math.floor(k/Gt)*Gt),_=u.get(T);_?(_[0]=Math.min(_[0],b),_[1]=Math.max(_[1],b)):u.set(T,[b,b])}}let l=(v,i)=>u.get(A(v,i))?.[0]??1,p=(v,i)=>u.get(A(v,i))?.[1]??0,g=a.map((v,i)=>{let B=new Qi,C=a[i+1],b=e==="phone"?v.to+100*v.pairs+(C&&C.pairs<v.pairs?1e3*C.pairs:0):0,S=[],k=[],T=Math.ceil(Math.PI*((v.to/Gt+1.5)**2-Math.max(0,v.from/Gt-1)**2));for(let Q=0;Q<v.pairs;Q++){let D=Q/(v.pairs-1);S.push(D,-1,b,D,1,b),Q&&(k.push(Q*2-2,Q*2-1,Q*2),Q<v.pairs-1&&k.push(Q*2-1,Q*2+1,Q*2))}B.setAttribute("position",new $e(S,3)),B.setIndex(k);let _=new pf(new Float32Array(T*4),4,!1,v.blades);_.setUsage(ha),B.setAttribute("aSquare",_),B.instanceCount=0;let R=new He(B,d);return R.name="fine_turf",R.frustumCulled=R.castShadow=R.matrixAutoUpdate=!1,R.raycast=()=>{},R.renderOrder=-1,R.layers.set(ti),r.add(R),{m:R,g:B,squares:_,most:T,count:0,blades:v.blades}}),I=()=>{for(let v of g)v.m.visible=v.count>0,v.g.instanceCount=v.count*v.blades,v.count&&(v.squares.clearUpdateRanges(),v.squares.addUpdateRange(0,v.count*4),v.squares.needsUpdate=!0)},w=({x:v,z:i,level:B})=>{let C=g[B];if(C.count>=C.most)return;let b=Math.sin(v*12.9898+i*78.233)*43758.5453,S=C.squares.array,k=C.count++*4;S[k]=v,S[k+1]=i,S[k+2]=b-Math.floor(b),S[k+3]=C.blades},x=new Map,E=(v,i)=>{let B=A(v,i),C=x.get(B);return C||x.set(B,C=new mt(new te(v-.15,l(v,i)-.05,i-.15),new te(v+Gt+.15,p(v,i)+.5,i+Gt+.15))),C},y={group:r,levels:a,material:d,on:!0,squares:0,update(v,i){if(r.visible=y.on&&v.position.y<24,!!r.visible){v.layers.enable(ti),v.updateMatrixWorld(),s.setFromProjectionMatrix(c.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse)),i.getDrawingBufferSize(h),d.uniforms.uPx.value=2/(v.projectionMatrix.elements[5]*h.y);for(let B of g)B.count=0;y.squares=Rx(v.position,s.planes,a,l,p,w),I()}},cut(v){if(!(!v||!r.visible)){y.squares=0;for(let i of g){let B=i.squares.array,C=0;for(let b=0;b<i.count;b++){let S=b*4;v.hides(E(B[S],B[S+1]))||(C!==b&&B.copyWithin(C*4,S,S+4),C++)}i.count=C,y.squares+=C}I()}}};return y}var kx=2.823529411764706,Dx=2,Tx=130,_l=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function Qm(e,o,n=0,t=65536){let{nb:a,cnt:r,pat:c,root:s,phase:h,pos:d,hf:m,col:f}=e,u=new Uint32Array(a+1),A=new Map,l=new Map;for(let y=0;y<a;y++)u[y+1]=u[y]+r[y];let p=y=>c[y]*16+r[y],g=(y,v)=>(y+512)*1024+v+512,I=y=>[s[y*3]*1,s[y*3+2]*.68];for(let y=0;y<a;y++)if(h[y]<o){let[v,i]=I(y),B=g(Math.floor(v/256),Math.floor(i/256)),C=A.get(B);C||A.set(B,C=[]),C.push(y),C=l.get(p(y)),C||l.set(p(y),C=[]),C.push(y)}let w=new Float32Array(a);for(let y=0;y<a;y++)if(h[y]<o){let v=255;for(let i=u[y];i<u[y+1];i++)v=Math.min(v,m[i*4]);w[y]=v*kx}let x=(y,v,i)=>{let B=s[y*3+1]*.033,C=Math.floor(v/256),b=Math.floor(i/256),S=0,k=0;for(let T=C-1;T<=C+1;T++)for(let _=b-1;_<=b+1;_++)for(let R of A.get(g(T,_))||[]){if(w[R]>600)continue;let Q=s[R*3]*1-v,D=s[R*3+2]*.68-i,M=1/(Q*Q+D*D+900);S+=M*(s[R*3+1]*.033-w[R]),k+=M}return k?B-S/k:0},E=0;for(let y=0;y<a;y++){if(h[y]<o||h[y]>=t)continue;let[v,i]=I(y),B=_l(n+y),C=_l(n+y+1540483477),b=B*6.283185307179586,S=380+380*C,k=v+S*Math.cos(b),T=i+S*Math.sin(b),_=p(y),R=-1,Q=1/0,D=Math.floor(k/256),M=Math.floor(T/256),z=x(y,v,i);if(z>Tx)continue;for(let J=0;J<=3&&(J-1)*256<Q;J++)for(let ee=D-J;ee<=D+J;ee++)for(let ae=M-J;ae<=M+J;ae++)if(Math.max(Math.abs(ee-D),Math.abs(ae-M))===J)for(let Z of A.get(g(ee,ae))||[]){if(p(Z)!==_)continue;let L=Math.hypot(s[Z*3]*1-k,s[Z*3+2]*.68-T)+Dx*Math.abs(w[Z]-z);L<Q&&(Q=L,R=Z)}if(R<0){let J=l.get(_);if(!J)continue;R=J[Math.floor(C*J.length)]}let H=(_l(n+y+461845907)-.5)*.9,W=Math.cos(H),$=Math.sin(H),K=u[y]*4,re=u[R]*4,O=r[y]*4;for(let J=0;J<O;J+=4){let ee=d[re+J],ae=d[re+J+2];d[K+J]=Math.round(W*ee+$*ae),d[K+J+1]=d[re+J+1],d[K+J+2]=Math.round(W*ae-$*ee),m[K+J]=m[re+J],f[K+J]=f[re+J],f[K+J+1]=f[re+J+1],f[K+J+2]=f[re+J+2]}E++}return E}var Hl="ISOLA_meadow_codec",_x=843271497,Ll=11,Q0=1<<Ll,Rm=1<<23,R0=64,Fl=R0+88,zx=0,Lx=1,Fx=11,Hx=12,Nx=13,Px=14,Gx=24,_m=32,zm=_m+128,Lm=zm+64,Fm=Lm+48,km=Fm+8;var Dm=e=>e>>>1^-(e&1),Ox=255/720,Hm=8192,Nl=32768,Wx=e=>{let o=Math.imul(e^e>>>16^1013904242,73244475);return o=Math.imul(o^o>>>15,739982445),o^=o>>>14,(o>>>8)%65535};function k0(e,o,n){e[o]=n-.5,e[o+1]=n+.5}function T0(e,o,n,t){return Math.round((n-(e[o]+e[o+1])*.5)*t)}function D0(e,o,n,t,a){let r=T0(e,o,n,a),c=n-.5-r*t,s=n+.5-r*t,h=c>e[o]?c:e[o],d=s<e[o+1]?s:e[o+1];return h<d?(e[o]=h,e[o+1]=d,!0):(e[o]=c,e[o+1]=s,!1)}var Ux=(e,o)=>e>>o&1&&e>>o+1===0;function zl(e,o,n,t,a,r,c){let s=new Float64Array(2),h=!1;for(let d=0;d<n;d++){if(Ux(c,d))continue;if(!h){k0(s,0,e[(o+d)*4+t]),h=!0;continue}let m=e[(o+d)*4+t],f=T0(s,0,m,r),u=Math.round(f*a+s[0]),A=Math.round(f*a+s[1]);if(m!==u&&(m!==A||A===u)||!D0(s,0,m,a,r))return 0}return 1}function qx(e,o,n){let t=255;for(let r=0;r<n;r++)e[(o+r)*4]<t&&(t=e[(o+r)*4]);let a=0;for(let r=0;r<n;r++)e[(o+r)*4]===t&&(a|=1<<r);return a}function Vx(e,o,n,t){let{nb:a,cnt:r,pat:c,root:s}=n,h=0,d=0,m=0;for(let u=0;u<a;u++){let A=r[u]=e.res(zx,8,r[u]);c[u]=e.res(Lx+(A<9?A:9),0,c[u]),h=s[u*3]=e.res(Fx,h,s[u*3]),d=s[u*3+1]=e.res(Hx,d,s[u*3+1]),m=s[u*3+2]=e.res(Nx,m,s[u*3+2])}let f=new Uint32Array(a+1);for(let u=0;u<a;u++)f[u+1]=f[u]+r[u];Tm(e,n,t,f,!0),o&&Tm(o,n,t,f,!1)}function Tm(e,o,n,t,a){let{nb:r,cnt:c,pat:s,phase:h,pos:d,hf:m,col:f}=o,u=e.enc,A=n.w,l=n.cw,p=n.cs,g=[n.step[0],n.step[2],n.step[1]],I=g.map(b=>1/b),w=new Float64Array(24),x=new Float64Array(32),E=new Float64Array(6),y=new Float64Array(3),v=[];for(let b of Object.keys(A)){let S=new Float64Array(256);A[b].forEach((k,T)=>{k&&k.forEach((_,R)=>_.forEach((Q,D)=>{S[(T*4+R)*8+D]=Q}))}),v[b]=S}let i=128,B=128,C=128;for(let b=0;b<r;b++){if(h[b]<Hm!==a)continue;let S=t[b],k=c[b],T=s[b],_=T===0&&k===8?0:1,R=v[T],Q=l[T],D=e.res(Px+(k<9?k:9),3,u?qx(m,S,k):0),M=e.res(Gx+_,5,u?zl(d,S,k,0,g[0],I[0],D)|zl(d,S,k,1,g[1],I[1],D)<<1|zl(d,S,k,2,g[2],I[2],D)<<2:0),z=0,H=0,W=0,$=!1;for(let O=0;O<k;O++){let J=(S+O)*4,ee=D>>O&1,ae=ee&&D>>O+1===0,Z=_m+(_*8+(O<7?O:7))*8;if(ae)d[J]=e.res(Z+6,-z,d[J]),d[J+2]=e.res(Z+6,-W,d[J+2]),d[J+1]=e.res(Z+6,-H,d[J+1]);else{if(O===0)y[0]=0,y[1]=0,y[2]=0;else if(R){let V=w[0],U=w[1],P=w[2],N=O*32;for(let q=1;q<O;q++){let ne=x[q*4],ie=x[q*4+1],oe=x[q*4+2],ce=R[N+q-1],ue=R[N+8+q-1];V+=ce*ne-ue*oe,P+=ce*oe+ue*ne,U+=R[N+16+q-1]*ie+R[N+24+q-1]*x[q*4+3]}y[0]=V,y[1]=U,y[2]=P}else y[0]=w[(O-1)*3],y[1]=w[(O-1)*3+1],y[2]=w[(O-1)*3+2];for(let V=0;V<3;V++){let U=J+V;if($&&M>>V&1){let P=g[V],N=e.res(Z+3+V,T0(E,V*2,y[V],I[V]),u?T0(E,V*2,d[U],I[V]):0),q=N*P+E[V*2],ne=N*P+E[V*2+1],ie=Math.round(q),oe=Math.round(ne);if(ie===oe)d[U]=ie;else{let ce=(ie+.5-q)/(ne-q),ue=ce<0?0:ce>=1?7:Math.floor(ce*8);d[U]=ie+e.res(Fm+ue,0,d[U]-ie)}}else d[U]=e.res(Z+V,Math.round(y[V]),d[U])}}let L=d[J],F=d[J+1],Y=d[J+2];if(w[O*3]=L,w[O*3+1]=F,w[O*3+2]=Y,O){let V=L-w[0],U=Y-w[2];x[O*4]=V,x[O*4+1]=F-w[1],x[O*4+2]=U,x[O*4+3]=Math.sqrt(V*V+U*U)}ee&&(z+=L,H+=F,W+=Y),!ae&&($?(M&1&&D0(E,0,L,g[0],I[0]),M&2&&D0(E,2,F,g[1],I[1]),M&4&&D0(E,4,Y,g[2],I[2])):(k0(E,0,L),k0(E,2,F),k0(E,4,Y),$=!0))}let K=-1;for(let O=0;O<k;O++){let J=(S+O)*4,ee=D>>O&1,ae=zm+(_*8+(O<7?O:7))*4,Z;if(ee&&K>=0)Z=e.res(ae,K,m[J]);else{let L=-1,F=-1;for(let V=O-1;V>=0;V--){let U=m[(S+V)*4];if(U>0&&U<255){L=V;break}F<0&&(F=V)}let Y=L>=0?1:2;if(L<0&&(L=F),L>=0){let V=Math.round(m[(S+L)*4]+Ox*(w[O*3+1]-w[L*3+1]));V=V<0?0:V>255?255:V,Z=e.res(ae+Y,V,m[J])}else Z=e.res(ae+3,0,m[J])}m[J]=Z,ee&&K<0&&(K=Z)}let re=S*4;for(let O=0;O<k;O++){let J=(S+O)*4,ee=_*8+(O<7?O:7),ae=Lm+ee*3,Z=Q&&Q[O],L,F,Y;if(O===0)L=B,F=i,Y=C;else if(Z){let ne=f[re],ie=f[re+1],oe=f[re+2],ce=Z[0],ue=Z[1],we=Z[2];F=ne+ce[O-1],L=ie+ue[O-1],Y=oe+we[O-1];for(let ve=1;ve<O;ve++){let pe=re+ve*4;F+=ce[ve-1]*(f[pe]-ne),L+=ue[ve-1]*(f[pe+1]-ie),Y+=we[ve-1]*(f[pe+2]-oe)}}else F=f[J-4],L=f[J-3],Y=f[J-2];let V=e.res(ae+1,Math.round(L),f[J+1]),U=V-L,P=p[ee],N=e.res(ae,Math.round(F+P[0]*U),f[J]),q=e.res(ae+2,Math.round(Y+P[1]*U),f[J+2]);f[J]=N,f[J+1]=V,f[J+2]=q,O===0&&(i=N,B=V,C=q)}}}function Nm(e){let o=0,n=()=>{let c=0,s=0,h;do h=e[o++],c+=(h&127)*2**s,s+=7;while(h&128);return c},t=new Uint32Array(km*Fl),a=new Uint8Array(km*Q0),r=n();for(let c=0;c<r;c++){let s=n(),h=n(),d=0,m=0;for(let f=0;f<h;f++){d+=n();let u=n();t[s*Fl+d]=u|m<<16,a.fill(d,s*Q0+m,s*Q0+m+u),m+=u}}return{fc:t,lut:a}}var _0=class{constructor(o,n,t){this.enc=!1,this.fc=o.fc,this.lut=o.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=t,this.bp=0,this.acc=0,this.nacc=0}raw(o){for(;this.nacc<o;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<o)-1;return this.acc>>>=o,this.nacc-=o,n}res(o,n){let t=this.x,a=t&Q0-1,r=this.lut[o<<Ll|a],c=this.fc[o*Fl+r];if(t=(c&65535)*(t>>>Ll)+a-(c>>>16),t<Rm){let d=this.buf;do t=(t<<8|d[this.p++])>>>0;while(t<Rm)}if(this.x=t,r<R0)return n+Dm(r);let s=r-R0,h=s>>2;return n+Dm(((4|s&3)<<h|this.raw(h))+R0-4)}};function Pm(e){let o=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(o.buffer,o.byteOffset,o.byteLength);if(n.getUint32(0,!0)!==_x)throw new Error("meadow codec: not a packed meadow (or an older one)");let t=n.getUint32(4,!0),a=JSON.parse(new TextDecoder().decode(o.subarray(8,8+t)));return a.body=8+t,a}function Kx(e,o){return{nb:e,nv:o,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(o*4),hf:new Uint8Array(o*4),col:new Uint8Array(o*4)}}function Gm(e,o,n,t,a,r=!1){let c=Kx(n.nb,n.nv);for(let s=0;s<n.nb;s++)c.phase[s]=Wx(n.b0+s);return Vx(new _0(e,t.rans,t.bits),a?new _0(e,a.rans,a.bits):null,c,o),r&&!a&&Qm(c,Hm,n.b0,r===!0?65536:r),Yx(c)}var Om={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function Yx(e){let{nb:o}=e,n=new Int16Array(o*4),t=new Uint16Array(o*2),a=new Uint8Array(o*4),r=new Uint8Array(o*4);for(let c=0;c<o;c++)n[c*4]=e.root[c*3],n[c*4+1]=e.root[c*3+1],n[c*4+2]=e.root[c*3+2],t[c*2]=e.phase[c],a[c*4]=e.cnt[c],r[c*4]=e.pat[c];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:t.buffer,count:a.buffer,pattern:r.buffer}}function Pl(e,o,n,t){let a=o instanceof Uint8Array?o:new Uint8Array(o),r=e.body+e.tablesLength+t.a,c={rans:a.subarray(r,r+t.aRans),bits:a.subarray(r+t.aRans,r+t.aRans+t.aBits)},s=null;if(n){let h=n instanceof Uint8Array?n:new Uint8Array(n);s={rans:h.subarray(t.b,t.b+t.bRans),bits:h.subarray(t.b+t.bRans,t.b+t.bRans+t.bBits)}}return{a:c,b:s}}function Gl(e,o){return(o instanceof Uint8Array?o:new Uint8Array(o)).subarray(e.body,e.body+e.tablesLength)}function jx(e){let o={},n=[];for(let[t,[a,r,c]]of Object.entries(Om)){let s=a*r,h=c==="b",d=new Uint8Array((h?e.nb:e.nv)*s);n.push({name:t,dst:d,stride:s,blade:h}),o[t]=d.buffer}return{views:o,put(t,a){let r=e.segments[t];for(let{name:c,dst:s,stride:h,blade:d}of n)s.set(new Uint8Array(a[c]),(d?r.b0:r.v0)*h)}}}var Wm=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function Jx(e,o,{workerUrl:n,workers:t=4,twins:a=!1}={}){let r=Pm(e),c=r.segments,s=Math.min(c.length,t),h=jx(r),d=async()=>{let f=Nm(Gl(r,e));for(let[u,A]of c.entries()){await new Promise(g=>setTimeout(g,0));let{a:l,b:p}=Pl(r,e,o,A);h.put(u,Gm(f,r.params,A,l,p,a))}return{header:r,views:h.views}};if(!n||s<1||typeof Worker>"u")return d();let m=[];try{await new Promise((f,u)=>{let A=0,l=0,p=g=>{if(A>=c.length)return;let I=A++,{a:w,b:x}=Pl(r,e,o,c[I]),E={i:I,seg:c[I],params:r.params,twins:a,a:Wm(w),b:Wm(x)};g.tables||(E.tables=Gl(r,e).slice(),g.tables=!0),g.postMessage(E,[E.a.rans.buffer,E.a.bits.buffer,...E.b?[E.b.rans.buffer,E.b.bits.buffer]:[],...E.tables?[E.tables.buffer]:[]])};for(let g=0;g<s;g++){let I=new Worker(n,{type:"module"});I.onmessage=({data:w})=>{if(w.error){u(new Error("meadow worker: "+w.error));return}try{h.put(w.i,w.views)}catch(x){u(x);return}++l===c.length?f():p(I)},I.onerror=w=>u(w.error||new Error("meadow worker: "+(w.message||"failed to start"))),m.push(I),p(I)}})}catch(f){return console.warn("meadow: decoding on the main thread ("+f.message+")"),d()}finally{for(let f of m)f.terminate()}return{header:r,views:h.views}}var z0=class{constructor(o,n){this.name=Hl,this.parser=o,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(o){let n=this.parser.json.bufferViews[o].extensions?.[Hl];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(t=>{let a=performance.now();return Jx(t,this.opts.rest,this.opts).then(r=>(this.ms=performance.now()-a,r))})),this.decoded.then(t=>t.views[n.stream])):null}};async function Um(e,o,n,t){let a=new Uint32Array(e.count+1),r=new Uint16Array(e.count),c=0;for(let s=0;s<e.count;s++){s&&!(s&16383)&&await t();let h=e.getX(s);a[s+1]=a[s]+h,r[s]=Math.round(o.getX(s)*65535),(!n||r[s]<32768||r[s]===65535)&&(c+=h)}return{fileStart:a,bph:r,capacity:c}}async function qm(e,o,n,t,a=!1){let r=e.position,c=e.color,s=e._height4;if(Object.keys(e).length!==3||!r?.normalized||!c?.normalized||!s?.normalized||r.itemSize!==3||c.itemSize!==3||s.itemSize!==4||r.data?.stride!==4||c.data?.stride!==4||r.offset||c.offset||s.isInterleavedBufferAttribute||r.count!==c.count||r.count!==s.count||!(r.array instanceof Int16Array&&c.array instanceof Uint8Array&&s.array instanceof Uint8Array))return null;let h=r.array,d=c.array,m=s.array,f=o.length-1,u=o[f],A=a||u===r.count,l=A?h:new Int16Array(3*u),p=A?d:new Uint8Array(4*u);function g(I,w){let x=3*o[I],E=4*o[I];for(let y=I;y<w;y++){let v=4*o[y+1];for(let i=4*n[y];E<v;i+=4)l[x++]=h[i],l[x++]=h[i+1],l[x++]=h[i+2],p[E++]=d[i],p[E++]=d[i+1],p[E++]=d[i+2],p[E++]=m[i]}}for(let I=0;I<f;I+=8192)I&&await t(),g(I,Math.min(I+8192,f));return{position:new Me(l.subarray(0,3*u),3,!0),paint(I,w,x){let E=new mf(p.subarray(4*w,4*x),4);I.setAttribute("color",new _n(E,3,0,!0)),I.setAttribute("_height4",new _n(E,1,3,!0))}}}var Xx=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let o=this.workerCreator();o.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=o}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,o){let n=this.workersResolve[e];if(n&&n(o),this.queue.length){let{resolve:t,msg:a,transfer:r}=this.queue.shift();this.workersResolve[e]=t,this.workers[e].postMessage(a,r)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,o){return new Promise(n=>{let t=this._getIdleWorker();t!==-1?(this._initWorker(t),this.workerStatus|=1<<t,this.workersResolve[t]=n,this.workers[t].postMessage(e,o)):this.queue.push({resolve:n,msg:e,transfer:o})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},$x=0,Vm=2,Zx=1,Km=2,e5=0,t5=1,o5=10,n5=0,Jm=9,Xm=15,$m=16,Zm=22,ep=37,tp=43,op=76,np=83,rp=97,ap=100,sp=103,ip=109,cp=165,lp=166,r5=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},oi=class{constructor(e,o,n,t){this._dataView=new DataView(e.buffer,e.byteOffset+o,n),this._littleEndian=t,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_skip(e){return this._offset+=e,this}_scan(e,o=0){let n=this._offset,t=0;for(;this._dataView.getUint8(this._offset)!==o&&t<e;)t++,this._offset++;return t<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,t)}},n6=new Uint8Array([0]),vo=[171,75,84,88,32,50,48,187,13,10,26,10];function Ym(e){return typeof TextDecoder<"u"?new TextDecoder().decode(e):Buffer.from(e).toString("utf8")}function a5(e){let o=new Uint8Array(e.buffer,e.byteOffset,vo.length);if(o[0]!==vo[0]||o[1]!==vo[1]||o[2]!==vo[2]||o[3]!==vo[3]||o[4]!==vo[4]||o[5]!==vo[5]||o[6]!==vo[6]||o[7]!==vo[7]||o[8]!==vo[8]||o[9]!==vo[9]||o[10]!==vo[10]||o[11]!==vo[11])throw new Error("Missing KTX 2.0 identifier.");let n=new r5,t=17*Uint32Array.BYTES_PER_ELEMENT,a=new oi(e,vo.length,t,!0);n.vkFormat=a._nextUint32(),n.typeSize=a._nextUint32(),n.pixelWidth=a._nextUint32(),n.pixelHeight=a._nextUint32(),n.pixelDepth=a._nextUint32(),n.layerCount=a._nextUint32(),n.faceCount=a._nextUint32();let r=a._nextUint32();n.supercompressionScheme=a._nextUint32();let c=a._nextUint32(),s=a._nextUint32(),h=a._nextUint32(),d=a._nextUint32(),m=a._nextUint64(),f=a._nextUint64(),u=new oi(e,vo.length+t,3*r*8,!0);for(let D=0;D<r;D++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+u._nextUint64(),u._nextUint64()),uncompressedByteLength:u._nextUint64()});let A=new oi(e,c,s,!0),l={vendorId:A._skip(4)._nextUint16(),descriptorType:A._nextUint16(),versionNumber:A._nextUint16(),descriptorBlockSize:A._nextUint16(),colorModel:A._nextUint8(),colorPrimaries:A._nextUint8(),transferFunction:A._nextUint8(),flags:A._nextUint8(),texelBlockDimension:[A._nextUint8(),A._nextUint8(),A._nextUint8(),A._nextUint8()],bytesPlane:[A._nextUint8(),A._nextUint8(),A._nextUint8(),A._nextUint8(),A._nextUint8(),A._nextUint8(),A._nextUint8(),A._nextUint8()],samples:[]},p=(l.descriptorBlockSize/4-6)/4;for(let D=0;D<p;D++){let M={bitOffset:A._nextUint16(),bitLength:A._nextUint8(),channelType:A._nextUint8(),samplePosition:[A._nextUint8(),A._nextUint8(),A._nextUint8(),A._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&M.channelType?(M.sampleLower=A._nextInt32(),M.sampleUpper=A._nextInt32()):(M.sampleLower=A._nextUint32(),M.sampleUpper=A._nextUint32()),l.samples[D]=M}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(l);let g=new oi(e,h,d,!0);for(;g._offset<d;){let D=g._nextUint32(),M=g._scan(D),z=Ym(M),H=g._scan(D-M.byteLength);n.keyValue[z]=z.match(/^ktx/i)?Ym(H):H,g._offset%4&&g._skip(4-g._offset%4)}if(f<=0)return n;let I=new oi(e,m,f,!0),w=I._nextUint16(),x=I._nextUint16(),E=I._nextUint32(),y=I._nextUint32(),v=I._nextUint32(),i=I._nextUint32(),B=[];for(let D=0;D<r;D++)B.push({imageFlags:I._nextUint32(),rgbSliceByteOffset:I._nextUint32(),rgbSliceByteLength:I._nextUint32(),alphaSliceByteOffset:I._nextUint32(),alphaSliceByteLength:I._nextUint32()});let C=m+I._offset,b=C+E,S=b+y,k=S+v,T=new Uint8Array(e.buffer,e.byteOffset+C,E),_=new Uint8Array(e.buffer,e.byteOffset+b,y),R=new Uint8Array(e.buffer,e.byteOffset+S,v),Q=new Uint8Array(e.buffer,e.byteOffset+k,i);return n.globalData={endpointCount:w,selectorCount:x,imageDescs:B,endpointsData:T,selectorsData:_,tablesData:R,extendedData:Q},n}var Ol,Zn,jl,Wl={env:{emscripten_notify_memory_growth:function(e){jl=new Uint8Array(Zn.exports.memory.buffer)}}},s5=class{init(){return Ol||(Ol=typeof fetch<"u"?fetch("data:application/wasm;base64,"+jm).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,Wl)).then(this._init):WebAssembly.instantiate(Buffer.from(jm,"base64"),Wl).then(this._init),Ol)}_init(e){Zn=e.instance,Wl.env.emscripten_notify_memory_growth(0)}decode(e,o=0){if(!Zn)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,t=Zn.exports.malloc(n);jl.set(e,t),o=o||Number(Zn.exports.ZSTD_findDecompressedSize(t,n));let a=Zn.exports.malloc(o),r=Zn.exports.ZSTD_decompress(a,o,t,n),c=jl.slice(a,a+r);return Zn.exports.free(t),Zn.exports.free(a),c}},jm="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",Ul=new WeakMap,ql=0,Vl,ea=class ni extends Bf{constructor(o){super(o),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Xx,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(o){return this.transcoderPath=o,this}setWorkerLimit(o){return this.workerPool.setWorkerLimit(o),this}async detectSupportAsync(o){return this.workerConfig={astcSupported:await o.hasFeatureAsync("texture-compression-astc"),etc1Supported:await o.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await o.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await o.hasFeatureAsync("texture-compression-bc"),bptcSupported:await o.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await o.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(o){return o.isWebGPURenderer===!0?this.workerConfig={astcSupported:o.hasFeature("texture-compression-astc"),etc1Supported:o.hasFeature("texture-compression-etc1"),etc2Supported:o.hasFeature("texture-compression-etc2"),dxtSupported:o.hasFeature("texture-compression-bc"),bptcSupported:o.hasFeature("texture-compression-bptc"),pvrtcSupported:o.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:o.extensions.has("WEBGL_compressed_texture_astc"),etc1Supported:o.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:o.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:o.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:o.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:o.extensions.has("WEBGL_compressed_texture_pvrtc")||o.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let o=new Mi(this.manager);o.setPath(this.transcoderPath),o.setWithCredentials(this.withCredentials);let n=o.loadAsync("basis_transcoder.js"),t=new Mi(this.manager);t.setPath(this.transcoderPath),t.setResponseType("arraybuffer"),t.setWithCredentials(this.withCredentials);let a=t.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([n,a]).then(([r,c])=>{let s=ni.BasisWorker.toString(),h=["/* constants */","let _EngineFormat = "+JSON.stringify(ni.EngineFormat),"let _TranscoderFormat = "+JSON.stringify(ni.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(ni.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",s.substring(s.indexOf("{")+1,s.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([h])),this.transcoderBinary=c,this.workerPool.setWorkerCreator(()=>{let d=new Worker(this.workerSourceURL),m=this.transcoderBinary.slice(0);return d.postMessage({type:"init",config:this.workerConfig,transcoderBinary:m},[m]),d})}),ql>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),ql++}return this.transcoderPending}load(o,n,t,a){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new Mi(this.manager);r.setResponseType("arraybuffer"),r.setWithCredentials(this.withCredentials),r.load(o,c=>{if(Ul.has(c))return Ul.get(c).promise.then(n).catch(a);this._createTexture(c).then(s=>n?n(s):null).catch(a)},t,a)}_createTextureFrom(o,n){let{faces:t,width:a,height:r,format:c,type:s,error:h,dfdFlags:d}=o;if(s==="error")return Promise.reject(h);let m;if(n.faceCount===6)m=new wf(t,c,Io);else{let f=t[0].mipmaps;m=n.layerCount>1?new yf(f,a,r,n.layerCount,c,Io):new dc(f,a,r,c,Io)}return m.minFilter=t[0].mipmaps.length===1?nn:wi,m.magFilter=nn,m.generateMipmaps=!1,m.needsUpdate=!0,m.colorSpace=Ap(n),m.premultiplyAlpha=!!(d&Zx),m}async _createTexture(o,n={}){let t=a5(new Uint8Array(o));if(t.vkFormat!==n5)return c5(t);let a=n,r=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:o,taskConfig:a},[o])).then(c=>this._createTextureFrom(c.data,t));return Ul.set(o,{promise:r}),r}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),ql--,this}};ea.BasisFormat={ETC1S:0,UASTC_4x4:1};ea.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16};ea.EngineFormat={RGBAFormat:Tn,RGBA_ASTC_4x4_Format:tf,RGBA_BPTC_Format:of,RGBA_ETC2_EAC_Format:ef,RGBA_PVRTC_4BPPV1_Format:XA,RGBA_S3TC_DXT5_Format:jA,RGB_ETC1_Format:$A,RGB_ETC2_Format:ZA,RGB_PVRTC_4BPPV1_Format:JA,RGBA_S3TC_DXT1_Format:YA};ea.BasisWorker=function(){let e,o,n,t=_EngineFormat,a=_TranscoderFormat,r=_BasisFormat;self.addEventListener("message",function(l){let p=l.data;switch(p.type){case"init":e=p.config,c(p.transcoderBinary);break;case"transcode":o.then(()=>{try{let{faces:g,buffers:I,width:w,height:x,hasAlpha:E,format:y,dfdFlags:v}=s(p.buffer);self.postMessage({type:"transcode",id:p.id,faces:g,width:w,height:x,hasAlpha:E,format:y,dfdFlags:v},I)}catch(g){console.error(g),self.postMessage({type:"error",id:p.id,error:g.message})}});break}});function c(l){o=new Promise(p=>{n={wasmBinary:l,onRuntimeInitialized:p},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function s(l){let p=new n.KTX2File(new Uint8Array(l));function g(){p.close(),p.delete()}if(!p.isValid())throw g(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let I=p.isUASTC()?r.UASTC_4x4:r.ETC1S,w=p.getWidth(),x=p.getHeight(),E=p.getLayers()||1,y=p.getLevels(),v=p.getFaces(),i=p.getHasAlpha(),B=p.getDFDFlags(),{transcoderFormat:C,engineFormat:b}=f(I,w,x,i);if(!w||!x||!y)throw g(),new Error("THREE.KTX2Loader:	Invalid texture");if(!p.startTranscoding())throw g(),new Error("THREE.KTX2Loader: .startTranscoding failed");let S=[],k=[];for(let T=0;T<v;T++){let _=[];for(let R=0;R<y;R++){let Q=[],D,M;for(let H=0;H<E;H++){let W=p.getImageLevelInfo(R,H,T);T===0&&R===0&&H===0&&(W.origWidth%4!==0||W.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),y>1?(D=W.origWidth,M=W.origHeight):(D=W.width,M=W.height);let $=new Uint8Array(p.getImageTranscodedSizeInBytes(R,H,0,C));if(!p.transcodeImage($,R,H,T,C,0,-1,-1))throw g(),new Error("THREE.KTX2Loader: .transcodeImage failed.");Q.push($)}let z=A(Q);_.push({data:z,width:D,height:M}),k.push(z.buffer)}S.push({mipmaps:_,width:w,height:x,format:b})}return g(),{faces:S,buffers:k,width:w,height:x,hasAlpha:i,format:b,dfdFlags:B}}let h=[{if:"astcSupported",basisFormat:[r.UASTC_4x4],transcoderFormat:[a.ASTC_4x4,a.ASTC_4x4],engineFormat:[t.RGBA_ASTC_4x4_Format,t.RGBA_ASTC_4x4_Format],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[r.ETC1S,r.UASTC_4x4],transcoderFormat:[a.BC7_M5,a.BC7_M5],engineFormat:[t.RGBA_BPTC_Format,t.RGBA_BPTC_Format],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[r.ETC1S,r.UASTC_4x4],transcoderFormat:[a.BC1,a.BC3],engineFormat:[t.RGBA_S3TC_DXT1_Format,t.RGBA_S3TC_DXT5_Format],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[r.ETC1S,r.UASTC_4x4],transcoderFormat:[a.ETC1,a.ETC2],engineFormat:[t.RGB_ETC2_Format,t.RGBA_ETC2_EAC_Format],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[r.ETC1S,r.UASTC_4x4],transcoderFormat:[a.ETC1],engineFormat:[t.RGB_ETC1_Format],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[r.ETC1S,r.UASTC_4x4],transcoderFormat:[a.PVRTC1_4_RGB,a.PVRTC1_4_RGBA],engineFormat:[t.RGB_PVRTC_4BPPV1_Format,t.RGBA_PVRTC_4BPPV1_Format],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0}],d=h.sort(function(l,p){return l.priorityETC1S-p.priorityETC1S}),m=h.sort(function(l,p){return l.priorityUASTC-p.priorityUASTC});function f(l,p,g,I){let w,x,E=l===r.ETC1S?d:m;for(let y=0;y<E.length;y++){let v=E[y];if(e[v.if]&&v.basisFormat.includes(l)&&!(I&&v.transcoderFormat.length<2)&&!(v.needsPowerOfTwo&&!(u(p)&&u(g))))return w=v.transcoderFormat[I?1:0],x=v.engineFormat[I?1:0],{transcoderFormat:w,engineFormat:x}}return console.warn("THREE.KTX2Loader: No suitable compressed texture format found. Decoding to RGBA32."),w=a.RGBA32,x=t.RGBAFormat,{transcoderFormat:w,engineFormat:x}}function u(l){return l<=2?!0:(l&l-1)===0&&l!==0}function A(l){if(l.length===1)return l[0];let p=0;for(let w=0;w<l.length;w++){let x=l[w];p+=x.byteLength}let g=new Uint8Array(p),I=0;for(let w=0;w<l.length;w++){let x=l[w];g.set(x,I),I+=x.byteLength}return g}};var i5=new Set([Tn,cr,da]),Kl={[ip]:Tn,[rp]:Tn,[ep]:Tn,[tp]:Tn,[sp]:cr,[np]:cr,[$m]:cr,[Zm]:cr,[ap]:da,[op]:da,[Xm]:da,[Jm]:da,[lp]:Ac,[cp]:Ac},Yl={[ip]:hs,[rp]:ko,[ep]:Io,[tp]:Io,[sp]:hs,[np]:ko,[$m]:Io,[Zm]:Io,[ap]:hs,[op]:ko,[Xm]:Io,[Jm]:Io,[lp]:Io,[cp]:Io};async function c5(e){let{vkFormat:o}=e;if(Kl[o]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let n;e.supercompressionScheme===Vm&&(Vl||(Vl=new Promise(async r=>{let c=new s5;await c.init(),r(c)})),n=await Vl);let t=[];for(let r=0;r<e.levels.length;r++){let c=Math.max(1,e.pixelWidth>>r),s=Math.max(1,e.pixelHeight>>r),h=e.pixelDepth?Math.max(1,e.pixelDepth>>r):0,d=e.levels[r],m;if(e.supercompressionScheme===$x)m=d.levelData;else if(e.supercompressionScheme===Vm)m=n.decode(d.levelData,d.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let f;Yl[o]===hs?f=new Float32Array(m.buffer,m.byteOffset,m.byteLength/Float32Array.BYTES_PER_ELEMENT):Yl[o]===ko?f=new Uint16Array(m.buffer,m.byteOffset,m.byteLength/Uint16Array.BYTES_PER_ELEMENT):f=m,t.push({data:f,width:c,height:s,depth:h})}let a;if(i5.has(Kl[o]))a=e.pixelDepth===0?new va(t[0].data,e.pixelWidth,e.pixelHeight):new cf(t[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");a=new dc(t,e.pixelWidth,e.pixelHeight)}return a.mipmaps=t,a.type=Yl[o],a.format=Kl[o],a.colorSpace=Ap(e),a.needsUpdate=!0,Promise.resolve(a)}function Ap(e){let o=e.dataFormatDescriptor[0];return o.colorPrimaries===t5?o.transferFunction===Km?bo:nf:o.colorPrimaries===o5?o.transferFunction===Km?rf:af:o.colorPrimaries===e5?fc:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${o.colorPrimaries}"`),fc)}var Qr=e=>+(e/1048576).toFixed(1),L0="isola-visit";function fp(e){let o=e.isInterleavedBufferAttribute?e.data:e;return o.array?o.array.BYTES_PER_ELEMENT:o.userData&&o.userData.bpe||(e.normalized?2:4)}function l5(e){let o=new Set,n=0,t={};return e.traverse(a=>{if(!a.isMesh||!a.geometry)return;let r=a.geometry,c=0;for(let h of Object.values(r.attributes)){let d=h.isInterleavedBufferAttribute?h.data:h;o.has(d)||(o.add(d),c+=(h.isInterleavedBufferAttribute?d.stride*d.count:h.count*h.itemSize)*fp(h))}r.index&&!o.has(r.index)&&(o.add(r.index),c+=r.index.count*fp(r.index)),n+=c;let s=a.name.replace(/_c\d+(_c\d+)?$/,"")||a.material&&a.material.name||"?";t[s]=(t[s]||0)+c}),{bytes:n,by:t}}function A5(e,o=[]){let n=new Set,t=0,a=[],r=c=>{if(!c||!c.isTexture||c.isRenderTargetTexture||n.has(c)||!c.image)return;n.add(c);let s=c.image,h=s.width||0,d=s.height||0;if(!h||!d)return;let m=h*d*(c.isCompressedTexture?1:4)*(c.generateMipmaps||c.isCompressedTexture&&c.mipmaps&&c.mipmaps.length>1?4/3:1);t+=m,a.push({name:c.name||(s.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:h,h:d,mb:Qr(m)})};e.traverse(c=>{let s=c.material?[].concat(c.material):[];for(let h of s){for(let d of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])r(h[d]);if(h.uniforms)for(let d of Object.values(h.uniforms))r(d&&d.value)}});for(let c of o)r(c);return a.sort((c,s)=>s.mb-c.mb),{bytes:t,list:a}}function up(e){let{renderer:o,scene:n}=e,t=[],a=!1,r=null;try{let m=localStorage.getItem(L0);(m==="loading"||m==="ready")&&(r="died while "+m),localStorage.setItem(L0,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(L0,"left")}catch{}});let c=null,s=-1e9,h=(m=!0)=>{let f=performance.now();(m||!c||f-s>1e4)&&(c={geo:l5(n),tex:A5(n,e.extraTextures||[])},s=f);let{geo:u,tex:A}=c,l=(e.targets?e.targets():[]).map(v=>({...v,mb:Qr(v.w*v.h*v.bpp)})),p=+l.reduce((v,i)=>v+i.mb,0).toFixed(1),g=t.slice().sort((v,i)=>v-i),I=g.length?{median:+g[g.length>>1].toFixed(1),p90:+g[Math.floor(g.length*.9)].toFixed(1),n:g.length}:null,w=performance.memory?Qr(performance.memory.usedJSHeapSize):null,x=e.load?e.load():{},E=v=>x[v]===void 0?null:Math.round(x[v]-x.t0),y=o.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+o.getPixelRatio().toFixed(2),canvas:[y.width,y.height],css:[innerWidth,innerHeight],geometryMB:Qr(u.bytes),geometryBy:Object.fromEntries(Object.entries(u.by).sort((v,i)=>i[1]-v[1]).slice(0,12).map(([v,i])=>[v,Qr(i)])),texturesMB:Qr(A.bytes),textures:A.list.slice(0,12),targetsMB:p,targets:l,totalMB:+(Qr(u.bytes)+Qr(A.bytes)+p+(w||0)).toFixed(0),heapMB:w,frame:I,programs:(o.info.programs||[]).length,load:{fetched:E("fetched"),parsed:E("parsed"),meadow:E("meadow"),visited:E("visited"),ready:E("ready"),meadowFetched:E("meadowFetched"),meadowReady:E("meadowReady")},ready:a,lastVisit:r}};window.STATS=()=>h(!0);let d=null;if(e.overlay){d=document.createElement("pre"),d.id="stats",d.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(d);let m=()=>{let f=h(!1),u=f.tier||{};d.textContent=[`${f.build}  ${u.memory?"phone tier":"desktop tier"}${u.touch?" touch":""}  dpr ${f.dpr}  ${f.canvas[0]}x${f.canvas[1]}`,`gpu  geo ${f.geometryMB} + tex ${f.texturesMB} + targets ${f.targetsMB}${f.heapMB!=null?" + heap "+f.heapMB:""} = ${f.totalMB} MB`,`frame ${f.frame?f.frame.median+" ms (p90 "+f.frame.p90+")":"-"}  programs ${f.programs}${u.applied&&u.applied.length?"  ladder "+JSON.stringify(u.applied):""}`,`load  fetch ${f.load.fetched}  parse ${f.load.parsed}  build ${f.load.visited}  ready ${f.load.ready} ms  meadow ${f.load.meadowReady} ms`,f.lastVisit?`last visit: ${f.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(m,1e3),setTimeout(m,100)}return{frame(m){m>0&&m<500&&(t.push(m),t.length>240&&t.shift())},ready(){a=!0;try{localStorage.setItem(L0,"ready")}catch{}},snapshot:h}}function dp({camera:e,grid:o,eye:n=1.8,pad:t=1.3}){let a={grid:o,boxes:[],lines:[],trunk:null,eye:n,pad:t};function r(A){let p=A.geometry.attributes.position;A.updateWorldMatrix(!0,!1);let g=new te,I=new mt().setFromObject(A),w={N:112,x0:I.min.x,z0:I.min.z,cw:(I.max.x-I.min.x)/112,ch:(I.max.z-I.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let x=0;x<p.count;x++){g.fromBufferAttribute(p,x).applyMatrix4(A.matrixWorld);let E=Math.min(111,Math.max(0,Math.floor((g.x-w.x0)/w.cw))),v=Math.min(111,Math.max(0,Math.floor((g.z-w.z0)/w.ch)))*112+E;g.y>w.h[v]&&(w.h[v]=g.y)}for(let x=0;x<6;x++){let E=w.h.slice();for(let y=0;y<112;y++)for(let v=0;v<112;v++){let i=y*112+v;if(E[i]>-1e8)continue;let B=-1e9;for(let[C,b]of[[1,0],[-1,0],[0,1],[0,-1]]){let S=v+C,k=y+b;if(S<0||k<0||S>=112||k>=112)continue;let T=E[k*112+S];T>B&&(B=T)}B>-1e8&&(w.h[i]=B)}}for(let x=0;x<12544;x++)w.h[x]<-1e8&&(w.h[x]=0);a.grid=w}function c(A,l){let p=a.grid;if(!p)return 0;let g=(A-p.x0)/p.cw-.5,I=(l-p.z0)/p.ch-.5;if(g<-1||I<-1||g>p.N||I>p.N)return 0;let w=Math.min(p.N-2,Math.max(0,Math.floor(g))),x=Math.min(p.N-2,Math.max(0,Math.floor(I))),E=Math.min(1,Math.max(0,g-w)),y=Math.min(1,Math.max(0,I-x)),v=p.h,i=p.N,B=v[x*i+w]*(1-E)+v[x*i+w+1]*E,C=v[(x+1)*i+w]*(1-E)+v[(x+1)*i+w+1]*E;return B*(1-y)+C*y}let s=new te,h=new te;function d(A,l,p){A.updateWorldMatrix(!0,!1),A.geometry.computeBoundingBox();let g=new te;A.matrixWorld.decompose(new te,new Jt,g);let I=A.geometry.boundingBox.clone();I.min.x-=l/g.x,I.max.x+=l/g.x,I.min.y-=l/g.y,I.max.y+=l/g.y,I.min.z-=l/g.z,I.max.z+=l/g.z,a.boxes.push({mat:A.matrixWorld.clone(),inv:A.matrixWorld.clone().invert(),bb:I,tag:p})}function m(A,l){A.updateWorldMatrix(!0,!1);let p=A.geometry.attributes.position,g=new te,I=[],w=0,x=0,E=-1e9;for(let T=0;T<p.count;T+=Math.max(1,Math.floor(p.count/2e3)))g.fromBufferAttribute(p,T).applyMatrix4(A.matrixWorld),I.push([g.x,g.z]),w+=g.x,x+=g.z,E=Math.max(E,g.y);w/=I.length,x/=I.length;let y=0,v=0,i=0;for(let[T,_]of I)y+=(T-w)**2,v+=(T-w)*(_-x),i+=(_-x)**2;let B=.5*Math.atan2(2*v,y-i),C=Math.cos(B),b=Math.sin(B),S=1e9,k=-1e9;for(let[T,_]of I){let R=(T-w)*C+(_-x)*b;S=Math.min(S,R),k=Math.max(k,R)}a.lines.push({ax:w+C*S,az:x+b*S,bx:w+C*k,bz:x+b*k,r:l,top:E+l})}function f(A,l){let p=A.dot(l);p<0&&A.addScaledVector(l,-p)}function u(A){let l=e.position;for(let I of a.boxes){if(s.copy(l).applyMatrix4(I.inv),!I.bb.containsPoint(s))continue;let w=[s.x-I.bb.min.x,I.bb.max.x-s.x,1/0,I.bb.max.y-s.y,s.z-I.bb.min.z,I.bb.max.z-s.z],x=0;for(let E=1;E<6;E++)w[E]<w[x]&&(x=E);x===0?s.x=I.bb.min.x:x===1?s.x=I.bb.max.x:x===3?s.y=I.bb.max.y:x===4?s.z=I.bb.min.z:s.z=I.bb.max.z,l.copy(s.applyMatrix4(I.mat)),A&&(h.set(x===0?-1:x===1?1:0,x===3?1:0,x===4?-1:x===5?1:0).transformDirection(I.mat),f(A,h))}for(let I of a.lines){if(l.y>I.top)continue;let w=I.bx-I.ax,x=I.bz-I.az,E=w*w+x*x||1,y=Math.min(1,Math.max(0,((l.x-I.ax)*w+(l.z-I.az)*x)/E)),v=l.x-(I.ax+y*w),i=l.z-(I.az+y*x),B=Math.hypot(v,i);if(B<I.r){let C=I.r/Math.max(B,1e-4);l.x=I.ax+y*w+v*C,l.z=I.az+y*x+i*C,A&&B>1e-4&&f(A,h.set(v/B,0,i/B))}}let p=a.trunk;if(p&&l.y<p.top){let I=l.x-p.x,w=l.z-p.z,x=Math.hypot(I,w);if(x<p.r){let E=p.r/Math.max(x,1e-4);l.x=p.x+I*E,l.z=p.z+w*E,A&&x>1e-4&&f(A,h.set(I/x,0,w/x))}}let g=Math.max(1.2,c(l.x,l.z)+a.eye);l.y<g&&(l.y=g,A&&A.y<0&&(A.y=0))}return{COLLIDE:a,groundY:c,registerBox:d,registerLine:m,buildGroundGrid:r,collideCamera:u}}function hp({camera:e,controls:o,canvas:n,hud:t,stickEl:a,turnEl:r,collideCamera:c,fov0:s,touchFirst:h,onHeroKey:d,groundY:m=null,locked:f=()=>!1}){let u=t,A=0,l={on:!0,vel:new te,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:s};function p(){let M=new te;e.getWorldDirection(M),l.pitch=Math.asin(Do.clamp(M.y,-1,1)),l.yaw=Math.atan2(-M.x,-M.z),l.roll=0,l.vel.set(0,0,0),l.lookX=l.lookY=0}let g={f:0,r:0},I=!1;function w(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),I=!0,u.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let x=M=>{M.pointerId===l.dragId&&(l.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",M=>{if(!(f()||!l.on||M.button>1)&&(M.pointerType==="touch"&&w(),!l.drag)){l.drag=!0,l.dragId=M.pointerId,l.lastX=M.clientX,l.lastY=M.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(M.pointerId)}catch{}}}),addEventListener("pointermove",M=>{if(f()||!l.on||!l.drag||M.pointerId!==l.dragId)return;let z=M.pointerType==="touch"?.003:.0016,H=W=>Math.max(-150,Math.min(150,W));l.lookX-=H(M.clientX-l.lastX)*z,l.lookY-=H(M.clientY-l.lastY)*z,l.lastX=M.clientX,l.lastY=M.clientY}),addEventListener("pointerup",x),addEventListener("pointercancel",x),n.addEventListener("lostpointercapture",x),n.addEventListener("contextmenu",M=>{M.preventDefault(),l.drag&&x({pointerId:l.dragId})});let E=a.querySelector(".knob"),y={id:-1,cx:0,cy:0,R:40};function v(M){let z=M.clientX-y.cx,H=M.clientY-y.cy,W=Math.hypot(z,H),$=Math.min(W/y.R,1),K=W>0?z/W:0,re=W>0?H/W:0,O=$<.12?0:($-.12)/.88;g.r=K*O,g.f=-re*O,E.style.transform=`translate(${(K*$*y.R).toFixed(1)}px, ${(re*$*y.R).toFixed(1)}px)`}function i(M){M&&M.pointerId!==y.id||(y.id=-1,g.f=g.r=0,a.classList.remove("live"),E.style.transform="")}a.addEventListener("pointerdown",M=>{if(f()||y.id>=0)return;w();let z=a.getBoundingClientRect();y.cx=z.left+z.width/2,y.cy=z.top+z.height/2,y.id=M.pointerId,a.classList.add("live");try{a.setPointerCapture(M.pointerId)}catch{}v(M),M.preventDefault()}),a.addEventListener("pointermove",M=>{M.pointerId===y.id&&v(M)}),a.addEventListener("pointerup",i),a.addEventListener("pointercancel",i),a.addEventListener("lostpointercapture",i),h&&w();function B(M){if(f())return;let H=M>0&&Math.abs(l.lookX)+Math.abs(l.lookY)<1e-7&&!D()?1:1-Math.exp(-M*14),W=l.lookX*H,$=l.lookY*H;l.lookX-=W,l.lookY-=$,l.yaw+=W,l.pitch=Do.clamp(l.pitch+$,-1.25,1.25);let K=l.yaw,re=l.pitch,O=Math.cos(re),J=l.ground&&l.ground.update(e.position,M),ee=!!(J&&J.walk),ae=ee?T.set(-Math.sin(K),0,-Math.cos(K)):T.set(-Math.sin(K)*O,Math.sin(re),-Math.cos(K)*O),Z=_.set(Math.cos(K),0,-Math.sin(K)),L=R.set(0,0,0);S.w&&L.add(ae),S.s&&L.sub(ae),S.d&&L.add(Z),S.a&&L.sub(Z),(g.f||g.r)&&L.addScaledVector(ae,g.f).addScaledVector(Z,g.r);let F=L.lengthSq()>0,Y=m?m(e.position.x,e.position.z):0,V=Y>.15?1-Math.min(1,Math.max(0,(e.position.y-Y-6)/14)):0,U=J?J.speed:18,P=U+(Math.min(U,9)-U)*V;if(F){let q=L.length();L.multiplyScalar(P*Math.min(q,1)/q)}let N=F?4:6;if(F&&(A+=M,A>=.65&&u.classList.add("used")),l.vel.lerp(L,1-Math.exp(-M*N)),!F&&l.vel.lengthSq()<1e-4&&l.vel.set(0,0,0),e.position.addScaledVector(l.vel,M),ee)l.ground.constrain(e.position,l.vel,M);else{e.position.y<1.2&&(e.position.y=1.2,l.vel.y<0&&(l.vel.y=0));let q=e.position.x-14.5,ne=e.position.z,ie=Math.hypot(q,ne);ie>300&&(e.position.x=14.5+q*300/ie,e.position.z=ne*300/ie)}l.roll=0,e.rotation.set(re,K,0,"YXZ"),ee||c(l.vel),o.target.copy(e.position).addScaledVector(ae,60)}let C=new Set(["w","a","s","d"]);function b(M){return M instanceof Element&&!!M.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",M=>{if(f()||M.repeat||M.isComposing||M.metaKey||M.ctrlKey||M.altKey||b(M.target))return;let z=M.key.toLowerCase();if(z==="h"){l.ground?.guiding||d();return}C.has(z)&&(S[z]=!0,u.querySelector(`[data-key="${z}"]`).classList.add("held"),M.preventDefault())}),addEventListener("keyup",M=>{let z=M.key.toLowerCase();C.has(z)&&(S[z]=!1,u.querySelector(`[data-key="${z}"]`).classList.remove("held"))});let S={w:!1,a:!1,s:!1,d:!1};function k(){for(let M in S)S[M]=!1;u.querySelectorAll(".held").forEach(M=>M.classList.remove("held")),l.drag=!1,document.body.classList.remove("dragging"),l.lookX=l.lookY=0,l.vel.set(0,0,0),i()}addEventListener("blur",k),addEventListener("focusin",M=>{b(M.target)&&k()}),addEventListener("visibilitychange",()=>{document.hidden&&k()});let T=new te,_=new te,R=new te;function Q(M){if(f()||!(S.w||S.a||S.s||S.d)||(e.getWorldDirection(T),T.y=0,T.lengthSq()<1e-6))return;T.normalize(),_.set(-T.z,0,T.x);let z=Math.max(o.getDistance(),8)*.2*M;R.set(0,0,0),S.w&&R.addScaledVector(T,z),S.s&&R.addScaledVector(T,-z),S.d&&R.addScaledVector(_,z),S.a&&R.addScaledVector(_,-z),e.position.add(R),o.target.add(R);let H=o.target.x-14.5,W=o.target.z,$=Math.hypot(H,W);if($>260){let K=260/$,re=new te(H*(K-1),0,W*(K-1));o.target.add(re),e.position.add(re)}}function D(){return S.w||S.a||S.s||S.d||!!(g.f||g.r)||l.drag||l.vel.lengthSq()>1e-4||Math.abs(l.lookX)+Math.abs(l.lookY)>1e-4}return{FLY:l,MOVE:g,KEYS:S,syncFromCamera:p,fly:B,walk:Q,releaseMovement:k,enableTouch:w,active:D,get touchActive(){return I}}}function mp({renderer:e,q:o,touchFirst:n,dev:t,knobs:a,mirrorTarget:r,onDprChange:c,light:s=!1,hooks:h={}}){let d=n||o.get("tier")==="phone"||s;d&&(a.shadow=2048),t&&o.get("shadow")&&(a.shadow=+o.get("shadow"));let m=R=>Math.min(R,s?1:d?1.5:2),f=m(devicePixelRatio),u=()=>o.get("dpr")?Math.max(.5,Math.min(+o.get("dpr")||f,f)):f,A=u(),l=d?2e6:42e5,p=R=>{let Q=innerWidth*innerHeight*R*R;return Q>l?R*Math.sqrt(l/Q):R},g={on:!o.has("capture")&&o.get("tier")!=="full"&&!o.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:d?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},I=1/0;function w(){e.setDrawingBufferSize(innerWidth,innerHeight,p(A)),c()}function x(R){A=R,w()}let E,y=!1;function v(){clearTimeout(E),y=!1,E=setTimeout(()=>{y=innerWidth>0&&innerHeight>0},100)}function i(){return y?(y=!1,w(),!0):!1}function B(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{f=m(devicePixelRatio),A=Math.min(u(),I),v(),B()},{once:!0})}B();function C(R){let Q=[];if(R.dpr!==void 0){if(R.dpr>=A)return null;let D=I;I=R.dpr,x(Math.min(A,I)),Q.push(()=>{I=D,x(Math.min(u(),I))})}if(R.mirror){let D=r();if(!D)return null;let M=D.width;D.setSize(R.mirror,R.mirror),Q.push(()=>D.setSize(M,M))}if(R.shadow){let D=a.shadow;a.shadow=Math.min(a.shadow||4096,R.shadow),Q.push(()=>{a.shadow=D})}if(R.mirrorHalf){let D=a.mirrorHalf;a.mirrorHalf=!0,Q.push(()=>{a.mirrorHalf=D})}if(R.shadowHold){let D=a.shadowHold;a.shadowHold=!0,Q.push(()=>{a.shadowHold=D})}if(R.kuwHalf&&h.kuwHalf){let D=h.kuwHalf(!0);Q.push(()=>h.kuwHalf(D))}if(R.samples!==void 0&&h.samples){let D=h.samples(R.samples);Q.push(()=>h.samples(D))}if(R.bladeNear!==void 0&&h.bladeNear){let D=h.bladeNear(R.bladeNear);Q.push(()=>h.bladeNear(D))}return g.applied.push(R),console.info("tier: "+JSON.stringify(R)+" (late frames)"),()=>{for(let D of Q)D();g.applied.splice(g.applied.lastIndexOf(R),1),console.info("tier: back from "+JSON.stringify(R))}}let b=2e3,S=1e4;function k(R){return R.sort((Q,D)=>Q-D),R[Math.floor(R.length*.1)]}if(g.on&&typeof requestAnimationFrame=="function"){let R=[],Q=0,D=performance.now(),M=z=>{let H=z-D;D=z,H>0&&H<200&&(R.push(H),Q+=H),Q>=b&&R.length>=30&&(g.period=Math.min(g.period,k(R)),R.length=0,Q=0),!g.readyAt&&performance.now()-g.t0<6e4&&requestAnimationFrame(M)};requestAnimationFrame(z=>{D=z,requestAnimationFrame(M)})}function T(R,Q,D=20){if(R>=200||(g.dts.push(R),g.span+=R,g.span<b||g.dts.length<30))return;let M=g.dts;g.dts=[],g.span=0,g.period=Math.min(g.period,k(M));let z=Math.max(1.5*g.period,D),H=0;for(let $ of M)$>z&&H++;if(g.late=H/M.length,g.late>.2){if(g.calm=0,Q-g.lastDown<4e3&&g.lastStepUp<g.lastDown)return;for(;g.step<g.ladder.length;){let $=g.step++,K=C(g.ladder[$]);if(K){g.undo.push({i:$,undo:K}),g.lastDown=Q;break}}return}g.calm=g.late<.02?g.calm+b:0;let W=g.undo[g.undo.length-1];g.calm<S||!W||(g.ups[W.i]||0)>=2||(g.undo.pop(),W.undo(),g.step=W.i,g.ups[W.i]=(g.ups[W.i]||0)+1,g.calm=0,g.lastStepUp=Q)}return{memory:d,light:s,TIER:g,get dpr(){return A},fitDpr:p,applyDpr:x,tierApply:C,tierStep:T,wholeLadder:()=>{for(let R of g.ladder)C(R);g.step=g.ladder.length},requestResize:v,resizeForFrame:i,get resizePending(){return y}}}function Jl(e,o){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(o,n)}function pp(e){let n=new Uint8Array(131072),t=30263;function a(f,u){let A=new Float32Array(f*u);for(let l=0;l<A.length;l++)t=Math.imul(t,1664525)+1013904223>>>0,A[l]=t/4294967296-.5;return(l,p)=>{let g=l*f/256,I=p*u/256,w=Math.floor(g),x=Math.floor(I),E=g-w,y=I-x,v=i=>A[i*f+w]*(1-E)+A[i*f+(w+1)%f]*E;return v(x)*(1-y)+v((x+1)%u)*y}}let r=a(256,256),c=a(108,132),s=a(36,95),h=a(21,18),d=f=>Math.min(255,Math.max(0,Math.round(127.5+255*f)));for(let f=0;f<256;f++)for(let u=0;u<256;u++){let A=2*(f*256+u),l=s(u,f);n[A]=d(.54*r(u,f)+.67*c(u,f)+.38*l),n[A+1]=d(1.08*h(u,f)+.46*l)}let m=new e.DataTexture(n,256,256,e.RGFormat);return m.wrapS=m.wrapT=e.RepeatWrapping,m.minFilter=m.magFilter=e.LinearFilter,m.needsUpdate=!0,m}function gp({renderer:e,samples:o,halfKuwahara:n=!1}){let t=new lr(2,2,{minFilter:nn,magFilter:nn,colorSpace:bo,samples:o});t.depthTexture=new bi(2,2),t.depthTexture.type=KA;let a=new ga,r=new uf(-1,1,1,-1,0,1),c=new Lt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:pp(qe)},tDiffuse:{value:t.texture},tDepth:{value:t.depthTexture},tBox:{value:null},uRes:{value:new Se(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});a.add(new He(new Ar(2,2),c));let s=n,h,d;function m(){let b=s?nn:Lr,S={type:ko,minFilter:b,magFilter:b,depthBuffer:!1,generateMipmaps:!1};h?.dispose(),d?.dispose(),h=new lr(2,2,{...S,minFilter:Lr,magFilter:Lr}),d=new lr(2,2,S)}m();let f=new Lt({glslVersion:uc,uniforms:{tA:{value:null},uStep:{value:new Se}},vertexShader:`varying vec2 vUv;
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
      }`}),u=new Lt({glslVersion:uc,uniforms:{tA:{value:null},uStep:{value:new Se}},vertexShader:f.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),A=new ga,l=new ga;A.add(new He(new Ar(2,2),f)),l.add(new He(new Ar(2,2),u));let p=(()=>{let b=e.getContext();return!!(b.getExtension("EXT_color_buffer_float")||b.getExtension("EXT_color_buffer_half_float"))})();p||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function g(){let b=e.getPixelRatio(),S=Math.floor(innerWidth*b),k=Math.floor(innerHeight*b);t.setSize(S,k);let T=s?.5:1;h.setSize(Math.ceil(S*T),Math.ceil(k*T)),d.setSize(h.width,h.height),c.uniforms.tDepth.value=t.depthTexture,c.uniforms.uRes.value.set(S,k)}g();let I=null,w=b=>{I=b};function x(b,S,k){c.uniforms.uNear.value=S.near,c.uniforms.uFar.value=S.far,e.setRenderTarget(t),e.render(b,S);let T=I?I(t,S):t.texture;c.uniforms.tDiffuse.value=T;let _=p&&!k.kuwLoop&&c.uniforms.uRadius.value===4&&c.uniforms.uMix.value>.001;if(_){let D=f.uniforms;D.tA.value=T,D.uStep.value.set(1/t.width,0),e.setRenderTarget(h),e.render(A,r),u.uniforms.tA.value=h.texture,u.uniforms.uStep.value.set(0,1/h.height),e.setRenderTarget(d),e.render(l,r),c.uniforms.tBox.value=d.texture}let R=c.defines,Q=c.uniforms.uCel.value>.001?1:0;(R.FAST!==+_||R.CEL!==Q)&&(R.FAST=+_,R.CEL=Q,c.needsUpdate=!0),e.setRenderTarget(null),e.render(a,r)}async function E(b,S,k=null,T=[]){let _=e.getRenderTarget(),R=b.fog;try{e.setRenderTarget(t);let Q=k?e.compileAsync(y(k),S,b):e.compileAsync(b,S),D=null;try{b.fog=null,D=T.length&&e.compileAsync(y(T),S,b)}finally{b.fog=R}let M=p&&Promise.all([A,l].map(H=>e.compileAsync(H,r)));e.setRenderTarget(null),c.defines.FAST=+p;let z=e.compileAsync(a,r);await Promise.all([Q,D,M,z])}finally{e.setRenderTarget(_)}}let y=b=>({traverse:S=>b.forEach(S),traverseVisible(){}});function v(b,S,k){let T=e.getRenderTarget();try{e.setRenderTarget(t),e.compile(y([b]),k,S)}finally{e.setRenderTarget(T)}}function i(b){t.samples!==b&&(t.samples=b,t.dispose())}function B(b){s!==!!b&&(s=!!b,m(),g())}return{material:c,resize:g,render:x,setDay:w,prepare:E,prepareOne:v,targets:()=>[{name:"painterly "+t.samples+"x",w:t.width,h:t.height,bpp:8*(t.samples+1)},{name:"kuwahara",w:h.width,h:h.height,bpp:16}],setSamples:i,setKuwaharaHalf:B,get kuwaharaHalf(){return s},get samples(){return t.samples},get target(){return t}}}function F0(e,o,n){let t=Math.max(0,Math.min(1,(n-e)/(o-e)));return t*t*(3-2*t)}function vp(e,o){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let t=Math.max(n.x-o.x,0,o.x-n.x-n.z),a=Math.max(n.y-o.z,0,o.z-n.y-n.w),r=Math.hypot(t,a);return r<=8?1:1-F0(8,32,r)*(1-F0(.06,.16,(o.y-.02)/r))}function xp(e,o,n,t){let a=e?.tex?.image,r=e?.uniforms?.uGroundBox?.value;if(!a?.data||!r||o.y>10||o.y<.5)return n;let{width:c,height:s,data:h}=a,d=(o.x-r.x)*c/r.z-1,m=(o.z-r.y)*s/r.w-1;if(!(d>=-.5&&m>=-.5&&d<c-1&&m<s-1))return n;let f=Math.max(0,d),u=Math.max(0,m),A=Math.floor(f),l=Math.floor(u),p=f-A,g=u-l,I=4*(A+l*c)+3,w=I+4*c,x=h[I]+(h[I+4]-h[I])*p,E=h[w]+(h[w+4]-h[w])*p,y=8-(x+(E-x)*g)*(16/255),v=F0(2.9,6.3,y)*(1-F0(5.5,10,o.y));return n+(Math.min(t?.085:.13,n)-n)*v}var ri=class e extends He{constructor(o,n={}){super(o),this.isReflector=!0,this.type="Reflector",this.camera=new Bi;let t=this,a=n.color!==void 0?new rt(n.color):new rt(8355711),r=n.textureWidth||512,c=n.textureHeight||512,s=n.clipBias||0,h=n.shader||e.ReflectorShader,d=n.multisample!==void 0?n.multisample:4,m=new Ii,f=new te,u=new te,A=new te,l=new Oe,p=new te(0,0,-1),g=new zt,I=new te,w=new te,x=new zt,E=new Oe,y=new Oe,v=this.camera,i=new lr(r,c,{samples:d,type:ko}),B=new Oe;this.projectionInverse=B,n.soft&&(i.texture.generateMipmaps=!0,i.texture.minFilter=wi,i.depthTexture=new bi(r,c));let C=new Lt({name:h.name!==void 0?h.name:"unspecified",uniforms:ff.clone(h.uniforms),fragmentShader:h.fragmentShader,vertexShader:h.vertexShader});C.uniforms.tDiffuse.value=i.texture,C.uniforms.color.value=a,C.uniforms.textureMatrix.value=E,this.material=C,this.onBeforeRender=function(b,S,k){if(t.holdAll&&!t.holdDirection||(u.setFromMatrixPosition(t.matrixWorld),A.setFromMatrixPosition(k.matrixWorld),l.extractRotation(t.matrixWorld),f.set(0,0,1),f.applyMatrix4(l),I.subVectors(u,A),I.dot(f)>0))return;if(I.reflect(f).negate(),I.add(u),l.extractRotation(k.matrixWorld),p.set(0,0,-1),p.applyMatrix4(l),p.add(A),w.subVectors(u,p),w.reflect(f).negate(),w.add(u),v.position.copy(I),t.holdAll){v.updateMatrixWorld(),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(y),E.multiply(v.matrixWorldInverse),E.multiply(t.matrixWorld);return}if(v.up.set(0,1,0),v.up.applyMatrix4(l),v.up.reflect(f),v.lookAt(w),v.far=k.far,v.updateMatrixWorld(),v.projectionMatrix.copy(k.projectionMatrix),v.projectionMatrix.elements[8]*=-1,t.margin>1){let M=v.projectionMatrix.elements,z=t.margin;M[0]/=z,M[5]/=z,M[8]/=z,M[9]/=z}{let M=v.projectionMatrix.elements,z=M[14]/(M[10]-1),H=6e4;M[10]=-(H+z)/(H-z),M[14]=-2*H*z/(H-z)}y.copy(v.projectionMatrix),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(v.projectionMatrix),E.multiply(v.matrixWorldInverse),E.multiply(t.matrixWorld),m.setFromNormalAndCoplanarPoint(f,u),m.applyMatrix4(v.matrixWorldInverse),g.set(m.normal.x,m.normal.y,m.normal.z,m.constant);let T=v.projectionMatrix;if(x.x=(Math.sign(g.x)+T.elements[8])/T.elements[0],x.y=(Math.sign(g.y)+T.elements[9])/T.elements[5],x.z=-1,x.w=(1+T.elements[10])/T.elements[14],g.multiplyScalar(2/g.dot(x)),T.elements[2]=g.x,T.elements[6]=g.y,T.elements[10]=g.z+1-s,T.elements[14]=g.w,t.holdTexture)return;B.copy(T).invert(),t.visible=!1;let _=b.getRenderTarget(),R=b.xr.enabled,Q=b.shadowMap.autoUpdate;b.xr.enabled=!1,b.shadowMap.autoUpdate=!1,b.setRenderTarget(i),b.state.buffers.depth.setMask(!0),b.autoClear===!1&&b.clear(),b.render(S,v),b.xr.enabled=R,b.shadowMap.autoUpdate=Q,b.setRenderTarget(_);let D=k.viewport;D!==void 0&&b.state.viewport(D),t.visible=!0},this.getRenderTarget=function(){return i},this.dispose=function(){i.dispose(),t.material.dispose()}}};ri.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function yp(e){let o=null,n=!1,t=!1,a=!1,r=0,c=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(s){return s||(t=a=!1,r=0),o&&!n&&e.getQueryParameter(o,e.QUERY_RESULT_AVAILABLE)&&(a=t&&!e.getQueryParameter(o,e.QUERY_RESULT),e.deleteQuery(o),o=null),a},begin(s){o||s<r||!e.createQuery||e.isContextLost()||(o=e.createQuery(),o&&(t=n=!0,e.beginQuery(c,o),r=s+(a?75:240)))},end(){n&&(e.endQuery(c),n=!1)}}}function wp(e,o,n,t,a=!1){return e&&n>=0&&n<(o?330:a?125:t?63:32)}function Ep({renderer:e,camera:o,scene:n,memoryTier:t,time:a,shadow:r,boatWaterline:c,sun:s,dev:h=[],ground:d=null,mirror:{MIRROR:m,MIRROR_KEEP:f,LOD:u,knobs:A,applyBladeLod:l,skip:p=[],leaf:g=null,holdFrame:I=null,lods:w=null}}){let x=new ri(new Si(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:t&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});x.margin=t?1.12:1;{let Q=e.getContext();!Q.getExtension("EXT_color_buffer_float")&&!Q.getExtension("EXT_color_buffer_half_float")&&(x.getRenderTarget().texture.type=Io)}x.rotation.x=-Math.PI/2,x.position.set(14.5,.02,0);let E=x.material;E.uniforms.uTime=a,E.uniforms.uAway={value:0},Object.assign(E.uniforms,{uShMatrix:r.matrix,uShMap:r.map,uShSize:r.size,uShOn:r.on,uShLite:r.lite}),E.uniforms.uBoatPointCount={value:0},E.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new te)},E.uniforms.uBoatCenter={value:new Se},c.then(Q=>{f5(Q).forEach((D,M)=>E.uniforms.uBoatPlanes.value[M].set(...D)),E.uniforms.uBoatCenter.value.set(...Q.center),E.uniforms.uBoatPointCount.value=Q.polygon.length}).catch(Q=>console.error(Q));let y=x.getRenderTarget(),v=yp(e.getContext()),i=-1/0;Object.assign(E.uniforms,{tMirrorDepth:{value:y.depthTexture},uMirrorProjInv:{value:x.projectionInverse},uMirrorRad:{value:new Se(1,1)},uMirrorSize:{value:new Se(y.width,y.height)},uSoft:{value:new Se(.008,1)}}),E.uniforms.uSun=s;let B=Array.from({length:6},()=>new zt(0,0,0,0));E.uniforms.uRip={value:B},E.uniforms.uGlitter={value:new zt(.1,1.05,.14,.78)},Object.assign(E.uniforms,{uBoatAxis:gt.axis,uBoatHeave:gt.heave,uBoatRoll:gt.roll,uBoatPitch:gt.pitch}),E.uniforms.uCamF={value:new Se(0,-1)},E.uniforms.uVfov={value:Do.degToRad(o.fov)},E.uniforms.uCamPitch={value:0},d&&Object.assign(E.uniforms,d.uniforms,{uBedTile:ya.bed}),t&&(E.defines=Object.assign(E.defines||{},{CHEAP_WATER:""}));for(let Q of h)E.defines=Object.assign(E.defines||{},{["WDEV_"+Q.toUpperCase()]:""});x.updateMatrixWorld(!0),E.uniforms.uSeaWorldInverse={value:x.matrixWorld.clone().invert()},E.polygonOffset=!1,d&&(E.blending=GA,E.blendSrcAlpha=OA,E.blendDstAlpha=WA),E.vertexShader=`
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
      radius+=vec2(1.52/${(2*Fo.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,E.fragmentShader=`
    ${go}
    ${d?`#define WATER_GROUND
`+Ln+Tf:""}
    ${mu}
    ${Gf}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${Ls}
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
    }`;{let Q=x.onBeforeRender,D=new ro,M=new Oe,z=[];x.drawMirror=function(...W){if(A.noMirror)return;let $=A.mirrorHoldMode!=="texture";x.holdAll=b&&$,x.holdDirection=A.mirrorHoldMode==="direction",x.holdTexture=b&&!$;let K=()=>{Q.apply(this,W);let ee=x.camera.projectionMatrix.elements;E.uniforms.uMirrorRad.value.set(ee[0]/2,ee[5]/2),E.uniforms.uMirrorSize.value.set(y.width,y.height)};if(b){(!x.holdAll||x.holdDirection)&&K();return}S.copy(o.matrixWorld),k.copy(o.projectionMatrix),i=performance.now(),w&&w.mirror(),m.value=1;let re=r.lite.value;re&&A.mirrorPlain!==!1&&(r.lite.value=2);let O=f.value;A.mirrorKeep===void 0&&(f.value=xp(d,o.position,O,t));let J=A.mirrorKeep===void 0?vp(d,o.position):0;l(o,f.value,u.value>=.5,A.lodRangeOff,!0,J),g&&g.mirror();for(let ee of p)z.push(ee.visible),ee.visible=!1;try{K()}finally{m.value=0,r.lite.value=re,f.value=O;for(let ee=p.length-1;ee>=0;ee--)p[ee].visible=z.pop();g&&g.main(),w&&w.main(),l(o,1,u.value>=.5,A.lodRangeOff)}};let H=n.onAfterShadows;n.onAfterShadows=function(W,$,K){H&&H.apply(this,arguments),!(K!==o||!x.visible)&&(M.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),D.setFromProjectionMatrix(M),(!x.frustumCulled||D.intersectsObject(x))&&x.drawMirror(W,$,K))},x.onBeforeRender=function(W,$,K){K===o&&v.begin(performance.now())},x.onAfterRender=function(W,$,K){K===o&&v.end()}}x.renderOrder=1,n.add(x);let C=new te,b=!1,S=new Oe,k=new Oe,T=()=>A.mirrorHold!==void 0&&A.mirrorHold!==null?!!A.mirrorHold:(A.mirrorHalf!==void 0?A.mirrorHalf:t)&&!A.mirrorEveryFrame&&!!(I?I():(_++&1)===1),_=0;function R(Q,D,M=!1,z=null){let H=z?Math.hypot(Q.position.x-z.x,Q.position.z-z.z):1/0,W=M?0:Do.smoothstep(H,3.2,6.4);D.value=x.position.y=.02+W*(Nf(E.uniforms.uTime.value)-.02),x.updateMatrixWorld(),E.uniforms.uSeaWorldInverse.value.copy(x.matrixWorld).invert(),Q.updateWorldMatrix(!0,!1);let $=S.equals(Q.matrixWorld)&&k.equals(Q.projectionMatrix),K=v.update($),re=performance.now()-i;A.mirrorHold!=null||A.mirrorEveryFrame||A.mirrorHalf===!1?b=T()&&(A.mirrorHold!=null||$):b=wp($,K,re,t,T()),!(b&&A.mirrorHoldMode!=="texture")&&(Q.getWorldDirection(C),x.material.uniforms.uCamPitch.value=Math.min(Math.max(-C.y,0),1),x.material.uniforms.uVfov.value=Do.degToRad(Q.fov),C.y=0,C.lengthSq()>1e-6&&(C.normalize(),x.material.uniforms.uCamF.value.set(C.x,C.z)))}return{mesh:x,updateCamera:R,ripples:B}}function f5({polygon:e,center:o}){return e.map(([n,t],a)=>{let[r,c]=e[(a+1)%e.length],s=Math.hypot(r-n,c-t);if(!s)return[0,0,1];let h=(c-t)/s,d=(n-r)/s;return[h,d,h*(n-o[0])+d*(t-o[1])]})}var H0=.008333333333333333,Xl=e=>{let o=Math.sin(e*127.1+37.7)*43758.5453;return o-Math.floor(o)};function Bp(e,o,n,t){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:o,drag:n,stiffening:t}}function bp(){return{remainder:0,trunk:Bp(.29,.38,.45,1.8),branches:Array.from({length:6},(e,o)=>Bp(.53+.3*Xl(o),.3+.12*Xl(o+9),.95+.35*Xl(o+3),2.2))}}function Ip(e,o,n,t){let a=Math.hypot(...o),r=e.drag*a/(1+a*a/36),c=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let s=0;s<2;s++)e.a[s]=r*o[s]-c*e.d[s]-2*e.damping*e.w*e.v[s]-.24*(n?.[s]||0),e.v[s]+=e.a[s]*t,e.d[s]+=e.v[s]*t}function Cp(e,o,n,t){if(!(!Number.isFinite(o)||o<=0))for(e.remainder+=Math.min(o,.1);e.remainder+1e-10>=H0;)Ip(e.trunk,n,null,H0),e.branches.forEach((a,r)=>Ip(a,t[r],e.trunk.a,H0)),e.remainder-=H0}var ai={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.115,1.411,1.964],[2.037,1.334,1.479],[1.698,1.601,3.128],[1.271,1.77,2.013],[2.313,.917,1.503],[1.833,1.882,1.164]],right:[1,0,0],depth:[0,0,1]};function Sp({wind:e,collide:o}){let n={base:3,height:17,cx:24,cz:3,tmp:new Se,bbox:null,dynamics:bp(),uTrunk:{value:new Se},uBranch:{value:Array.from({length:6},()=>new Se)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Se},uWidth:{value:12},init(h){this.bbox?this.bbox.union(h):this.bbox=h.clone(),h=this.bbox,this.base=h.min.y,this.height=h.max.y-h.min.y,this.cx=(h.min.x+h.max.x)/2,this.cz=(h.min.z+h.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(h.max.x-h.min.x,h.max.z-h.min.z),o.trunk&&(o.trunk.top=this.base+.55*this.height)},step(h){let d=e();d.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let m=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let f=Array.from({length:6},(u,A)=>{let l=A*2.39996323;return d.at(this.cx+Math.cos(l)*this.uWidth.value*.3,this.base+this.height*(.42+A*.095),this.cz+Math.sin(l)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});Cp(this.dynamics,h,m,f),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((u,A)=>u.fromArray(this.dynamics.branches[A].d))}},t={centers:{value:ai.centers.map(h=>new te(h[0],h[1],h[2]))},radii:{value:ai.radii.map(h=>new te(...h))},right:{value:new te(...ai.right)},depth:{value:new te(...ai.depth)}},a=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function r(h){if(h&&h.isCompressedTexture){h.userData.bled=!0;return}if(!h||!h.image||h.userData.bled)return;let d=performance.now(),m=h.image.width,f=h.image.height,u=document.createElement("canvas");u.width=m,u.height=f;let A=u.getContext("2d",{willReadFrequently:!0});A.drawImage(h.image,0,0);let l=A.getImageData(0,0,m,f),p=l.data,g=m*f,I=new Float32Array(g),w=0,x=0,E=0,y=0;for(let b=0;b<g;b++){let S=p[b*4],k=p[b*4+1],T=p[b*4+2],_=(Math.max(S,k,T)-Math.min(S,k,T))/255,R=Math.min(Math.max((_-.05)/.07,0),1),Q=R*R*(3-2*R);I[b]=Q,Q>.95&&(w+=S,x+=k,E+=T,y++)}let v=w/Math.max(y,1),i=x/Math.max(y,1),B=E/Math.max(y,1),C=228;for(let b=0;b<g;b++){let S=I[b],k=b*4;if(S<.5)p[k]=v,p[k+1]=i,p[k+2]=B;else if(S<1)for(let T=0;T<3;T++)p[k+T]=Math.min(255,Math.max(0,(p[k+T]-(1-S)*C)/S));p[k+3]=Math.round(S*255)}A.putImageData(l,0,0),h.image=u,h.needsUpdate=!0,h.userData.bled=!0,console.info(`leaf atlas: ${y} leaf texels of ${g}, backdrop -> (${v|0},${i|0},${B|0}), ${(performance.now()-d).toFixed(0)} ms`)}return{Tree:n,TREE_VOLUME:t,LEAF_CUTOUT:a,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,bleedLeafAtlas:r,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function Mp({scene:e,oilSun:o,plasterLive:n,visibleSunOn:t,shadow:a,knobs:r}){let c=new Co,s={base:new te(-.84,-.242,-.485).normalize(),light:null,t:.5};{let u=new Cf("#ffedd2",.55);u.castShadow=!0,u.shadow.mapSize.set(4096,4096);let A=u.shadow.camera;A.left=-Fo.half,A.right=Fo.half,A.top=Fo.half,A.bottom=-Fo.half,A.near=Fo.near,A.far=Fo.far,u.shadow.bias=-8e-5,u.shadow.normalBias=.055;let l=new pa;l.position.set(8,2,0),c.add(l),u.target=l,c.add(u),c.add(new bf("#f4f2e8","#aeb492",.45)),s.light=u,h(.5)}function h(u){s.t=u;let A=(u-.5)*Math.PI*.85,l=s.base.clone().applyAxisAngle(new te(0,1,0),A);o.value.copy(l).negate(),s.light.position.copy(l.multiplyScalar(-420)).add(s.light.target.position)}function d(u){n.value=u?1:0,t.value=u?1:0,u?e.add(c):e.remove(c)}function m(){if(!s.light)return;let u=r.shadow||4096;if(u!==s.light.shadow.mapSize.x){s.light.shadow.mapSize.set(u,u),s.light.shadow.map&&(s.light.shadow.map.dispose(),s.light.shadow.map=null);let A=4096/u;s.light.shadow.bias=-8e-5*A,s.light.shadow.normalBias=.055*A}}function f(){s.light&&(s.light.shadow.map&&(a.map.value=s.light.shadow.map.texture,a.matrix.value.copy(s.light.shadow.matrix),a.size.value.copy(s.light.shadow.mapSize)),a.on.value=c.parent===e&&s.light.shadow.map?a.strength??1:0)}return{SUN:s,sunRig:c,placeSun:h,setLiveLight:d,updateShadowMapSize:m,updateShadowUniforms:f}}var N0=e=>e.userData.castIndex||e.geometry.index;function Qp({renderer:e,light:o,knobs:n}){let t=e.shadowMap,a=t.render,r=e.getContext(),c=new Co,s=new WeakSet,h=new WeakMap,d=[],m=[],f=[],u=[],A=[],l=[],p=null,g=!0,I=[],w=new io,x=new te,E=new Oe,y=new te,v=!0,i=null,B=2,C=.1,b=3;function S(O,J,ee,ae,Z=!1){let L=O.geometry;if(!L||O.isInstancedMesh||O.isBatchedMesh||O.isSkinnedMesh||O.morphTargetInfluences||(!L.boundingSphere&&L.attributes.position?.array&&L.computeBoundingSphere(),!L.boundingSphere||!isFinite(L.boundingSphere.radius)||!J.camera.isOrthographicCamera))return null;w.copy(L.boundingSphere).applyMatrix4(O.matrixWorld);let F=J.camera,Y=ee*F.zoom/(F.right-F.left),V=ae*F.zoom/(F.top-F.bottom),U=L.attributes._flower_root&&L.attributes.flowerWind?.normalized,P=U||Z&&!O.customDepthMaterial?.52:B+C*w.radius,N,q;if((U||Z)&&L.boundingBox&&!L.boundingBox.isEmpty()){E.multiplyMatrices(J.matrix,O.matrixWorld);let ue=E.elements;L.boundingBox.getCenter(x).applyMatrix4(E),L.boundingBox.getSize(y).multiplyScalar(.5),N=(Math.abs(ue[0])*y.x+Math.abs(ue[4])*y.y+Math.abs(ue[8])*y.z)*ee+P*Y,q=(Math.abs(ue[1])*y.x+Math.abs(ue[5])*y.y+Math.abs(ue[9])*y.z)*ae+P*V}else x.copy(w.center).applyMatrix4(J.matrix),N=(w.radius+P)*Y,q=(w.radius+P)*V;let ne=Math.max(0,Math.floor(x.x*ee-N)-b),ie=Math.min(ee,Math.ceil(x.x*ee+N)+b),oe=Math.max(0,Math.floor(x.y*ae-q)-b),ce=Math.min(ae,Math.ceil(x.y*ae+q)+b);return isFinite(ne+oe+ie+ce)?ie>ne&&ce>oe?[ne,oe,ie,ce]:[0,0,0,0]:null}let k=O=>(O[2]-O[0])*(O[3]-O[1]);function T(O,J){O[0]=Math.min(O[0],J[0]),O[1]=Math.min(O[1],J[1]),O[2]=Math.max(O[2],J[2]),O[3]=Math.max(O[3],J[3])}function _(O,J){if(!I.length)return 0;if(I.length===1)return k(I[0])/(O*J);let ee=I[0].slice(),ae=0;for(let Z of I)T(ee,Z),ae+=k(Z);return I.length>1&&k(ee)<=ae&&(I.length=1,I[0]=ee,ae=k(ee)),ae/(O*J)}let R={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},Q=()=>{},D=O=>!!(O.userData.shadowDynamic||O.customDepthMaterial&&!O.userData.shadowStatic||O.isSkinnedMesh||O.morphTargetInfluences||s.has(O));function M(O){d.length=m.length=u.length=A.length=0;let J=o.shadow;A.push(J.mapSize.x,J.mapSize.y);for(let ee of J.matrix.elements)A.push(ee);O.traverseVisible(ee=>{if(!ee.castShadow||!(ee.isMesh||ee.isLine||ee.isPoints))return;let ae=h.get(ee);if(ae&&!s.has(ee)&&!ee.matrixWorld.equals(ae.matrix)&&s.add(ee),D(ee)){u.push(ee);return}d.push(ee);let Z=ee.geometry,L=Array.isArray(ee.material)?ee.material:[ee.material];ae&&ae.index!==N0(ee)&&m.push(ee),A.push(ee,Z,Z.drawRange.start,Z.drawRange.count,ee.frustumCulled,ee.customDepthMaterial);for(let F of L)A.push(F,F.visible,F.side,F.shadowSide,F.alphaTest,F.map,F.alphaMap)}),R.staticCasters=d.length,R.dynamicCasters=u.length}let z=O=>O.isMesh&&!O.isInstancedMesh&&!O.isBatchedMesh&&!Array.isArray(O.material)&&!O.material.displacementMap&&(!O.customDepthMaterial||O.customDepthMaterial.userData.warped);function H(O,J,ee){let ae=null;for(let Z of m){let L=Z.userData.lod,F=h.get(Z).index,Y=N0(Z);if(!z(Z)||!L||!L.far||!(F===L.far&&Y===L.near||F===L.near&&Y===L.far))return null;let V=S(Z,O,J,ee,!0);if(!V||!k(V))return null;ae?T(ae,V):ae=V}return ae&&k(ae)<.5*J*ee?ae:null}let W=()=>{if(A.length!==l.length)return!0;for(let O=0;O<A.length;O++)if(A[O]!==l[O])return!0;return!1},$=(O,J)=>{let ee=new lr(O,J,{minFilter:Lr,magFilter:Lr});return ee.texture.name="sun.shadowCache",ee},K=(O,J)=>{let ee=e.info.render,ae=ee.triangles,Z=ee.calls;O(),J.tris=ee.triangles-ae,J.calls=ee.calls-Z};return t.render=function(O,J,ee){let ae=n.shadowCache===!1||this.type===HA;if(ae&&p&&(p.dispose(),p=null,l.length=0),ae||!this.enabled||!this.autoUpdate&&!this.needsUpdate||O.length!==1||O[0]!==o)return a.call(this,O,J,ee);let Z=o.shadow,L=Z.mapSize.x,F=Z.mapSize.y,Y=e.getRenderTarget(),V=e.getActiveCubeFace(),U=e.getActiveMipmapLevel();if(Z.map||(Z.map=$(L,F),Z.map.texture.name=o.name+".shadowMap",Z.camera.updateProjectionMatrix()),Z.updateMatrices(o),(!p||p.width!==L||p.height!==F)&&(p&&p.dispose(),p=$(L,F),g=!0,R.reason="size"),M(J),W()&&(g=!0,R.reason=R.reason||"casters"),g||m.length){let oe=g||n.shadowPartial===!1?null:H(Z,L,F);if(oe){let[ue,we,ve,pe]=oe;p.scissor.set(ue,we,ve-ue,pe-we),p.scissorTest=!0;for(let ye of d){let ge=z(ye)&&S(ye,Z,L,F,!0);ge&&(ge[0]>=ve||ge[1]>=pe||ge[2]<=ue||ge[3]<=we)&&f.push(ye)}}let ce=Z.map;Z.map=p;for(let ue of u)ue.castShadow=!1;for(let ue of f)ue.castShadow=!1;try{this.needsUpdate=!0,K(()=>a.call(this,O,J,ee),R.build)}finally{for(let ue of u)ue.castShadow=!0;for(let ue of f)ue.castShadow=!0;f.length=0,Z.map=ce,p.scissorTest=!1}for(let ue of d){let we=h.get(ue);we?(we.matrix.copy(ue.matrixWorld),we.index=N0(ue)):h.set(ue,{matrix:ue.matrixWorld.clone(),index:N0(ue)})}l.length=0;for(let ue of A)l.push(ue);g=!1,R.builds++,R.builtAt=performance.now(),R.lastReason=R.reason||"indices",R.reason="",oe?I.push(oe):v=!0}let P=v||n.shadowPartial===!1||Z.map!==i?1:_(L,F),N=P>.5;i=Z.map,R.copied=N?1:P,e.setRenderTarget(Z.map);let q=e.properties,ne=e.state;if(ne.setScissorTest(!1),ne.bindFramebuffer(r.READ_FRAMEBUFFER,q.get(p).__webglFramebuffer),ne.bindFramebuffer(r.DRAW_FRAMEBUFFER,q.get(Z.map).__webglFramebuffer),N)r.blitFramebuffer(0,0,L,F,0,0,L,F,r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT,r.NEAREST);else for(let oe of I)r.blitFramebuffer(oe[0],oe[1],oe[2],oe[3],oe[0],oe[1],oe[2],oe[3],r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT,r.NEAREST);ne.bindFramebuffer(r.READ_FRAMEBUFFER,null),ne.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),I.length=0,v=!1;for(let oe of u){let ce=S(oe,Z,L,F);if(!ce){v=!0;break}k(ce)&&I.push(ce)}c.children=u;let ie=e.clear;e.clear=Q;try{this.needsUpdate=!0,K(()=>a.call(this,O,c,ee),R.frame)}finally{e.clear=ie,c.children=[]}e.setRenderTarget(Y,V,U),this.needsUpdate=!1},{stats:R,invalidate:(O="invalidate")=>{g=!0,R.reason=O},get cache(){return p}}}function Rp(e,o,n){if(!n.bbox||o.x<=0||!e.isPerspectiveCamera)return!1;let t=e.projectionMatrix.elements;if(!(t[0]>0&&t[5]>0)||t[1]||t[4])return!1;e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements,r=a[0]/t[0],c=a[4]/t[5];if(!(-a[8]+r*t[8]+c*t[9]>Math.abs(r)+Math.abs(c)))return!1;let h=0;for(let m of n.uBranch.value)h=Math.max(h,m.length());let d=5+2*n.uTrunk.value.length()+4*h;return a[12]>n.bbox.max.x+d}var kp={type:"change"},$l={type:"start"},Dp={type:"end"},P0=new Ei,Tp=new Ii,d5=Math.cos(70*Do.DEG2RAD),G0=class extends sf{constructor(o,n){super(),this.object=o,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new te,this.cursor=new te,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_r.ROTATE,MIDDLE:_r.DOLLY,RIGHT:_r.PAN},this.touches={ONE:zr.ROTATE,TWO:zr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return s.phi},this.getAzimuthalAngle=function(){return s.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(X){X.addEventListener("keydown",Qe),this._domElementKeyEvents=X},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Qe),this._domElementKeyEvents=null},this.saveState=function(){t.target0.copy(t.target),t.position0.copy(t.object.position),t.zoom0=t.object.zoom},this.reset=function(){t.target.copy(t.target0),t.object.position.copy(t.position0),t.object.zoom=t.zoom0,t.object.updateProjectionMatrix(),t.dispatchEvent(kp),t.update(),r=a.NONE},this.update=(function(){let X=new te,me=new Jt().setFromUnitVectors(o.up,new te(0,1,0)),be=me.clone().invert(),Pe=new te,Te=new Jt,wt=new te,it=2*Math.PI;return function(At=null){let tt=t.object.position;X.copy(tt).sub(t.target),X.applyQuaternion(me),s.setFromVector3(X),t.autoRotate&&r===a.NONE&&k(b(At)),t.enableDamping?(s.theta+=h.theta*t.dampingFactor,s.phi+=h.phi*t.dampingFactor):(s.theta+=h.theta,s.phi+=h.phi);let It=t.minAzimuthAngle,Nt=t.maxAzimuthAngle;isFinite(It)&&isFinite(Nt)&&(It<-Math.PI?It+=it:It>Math.PI&&(It-=it),Nt<-Math.PI?Nt+=it:Nt>Math.PI&&(Nt-=it),It<=Nt?s.theta=Math.max(It,Math.min(Nt,s.theta)):s.theta=s.theta>(It+Nt)/2?Math.max(It,s.theta):Math.min(Nt,s.theta)),s.phi=Math.max(t.minPolarAngle,Math.min(t.maxPolarAngle,s.phi)),s.makeSafe(),t.enableDamping===!0?t.target.addScaledVector(m,t.dampingFactor):t.target.add(m),t.target.sub(t.cursor),t.target.clampLength(t.minTargetRadius,t.maxTargetRadius),t.target.add(t.cursor);let oo=!1;if(t.zoomToCursor&&v||t.object.isOrthographicCamera)s.radius=H(s.radius);else{let Ae=s.radius;s.radius=H(s.radius*d),oo=Ae!=s.radius}if(X.setFromSpherical(s),X.applyQuaternion(be),tt.copy(t.target).add(X),t.object.lookAt(t.target),t.enableDamping===!0?(h.theta*=1-t.dampingFactor,h.phi*=1-t.dampingFactor,m.multiplyScalar(1-t.dampingFactor)):(h.set(0,0,0),m.set(0,0,0)),t.zoomToCursor&&v){let Ae=null;if(t.object.isPerspectiveCamera){let Ve=X.length();Ae=H(Ve*d);let G=Ve-Ae;t.object.position.addScaledVector(E,G),t.object.updateMatrixWorld(),oo=!!G}else if(t.object.isOrthographicCamera){let Ve=new te(y.x,y.y,0);Ve.unproject(t.object);let G=t.object.zoom;t.object.zoom=Math.max(t.minZoom,Math.min(t.maxZoom,t.object.zoom/d)),t.object.updateProjectionMatrix(),oo=G!==t.object.zoom;let j=new te(y.x,y.y,0);j.unproject(t.object),t.object.position.sub(j).add(Ve),t.object.updateMatrixWorld(),Ae=X.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),t.zoomToCursor=!1;Ae!==null&&(this.screenSpacePanning?t.target.set(0,0,-1).transformDirection(t.object.matrix).multiplyScalar(Ae).add(t.object.position):(P0.origin.copy(t.object.position),P0.direction.set(0,0,-1).transformDirection(t.object.matrix),Math.abs(t.object.up.dot(P0.direction))<d5?o.lookAt(t.target):(Tp.setFromNormalAndCoplanarPoint(t.object.up,t.target),P0.intersectPlane(Tp,t.target))))}else if(t.object.isOrthographicCamera){let Ae=t.object.zoom;t.object.zoom=Math.max(t.minZoom,Math.min(t.maxZoom,t.object.zoom/d)),Ae!==t.object.zoom&&(t.object.updateProjectionMatrix(),oo=!0)}return d=1,v=!1,oo||Pe.distanceToSquared(t.object.position)>c||8*(1-Te.dot(t.object.quaternion))>c||wt.distanceToSquared(t.target)>c?(t.dispatchEvent(kp),Pe.copy(t.object.position),Te.copy(t.object.quaternion),wt.copy(t.target),!0):!1}})(),this.dispose=function(){t.domElement.removeEventListener("contextmenu",ht),t.domElement.removeEventListener("pointerdown",ie),t.domElement.removeEventListener("pointercancel",ce),t.domElement.removeEventListener("wheel",ve),t.domElement.removeEventListener("pointermove",oe),t.domElement.removeEventListener("pointerup",ce),t.domElement.getRootNode().removeEventListener("keydown",ye,{capture:!0}),t._domElementKeyEvents!==null&&(t._domElementKeyEvents.removeEventListener("keydown",Qe),t._domElementKeyEvents=null)};let t=this,a={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=a.NONE,c=1e-6,s=new mc,h=new mc,d=1,m=new te,f=new Se,u=new Se,A=new Se,l=new Se,p=new Se,g=new Se,I=new Se,w=new Se,x=new Se,E=new te,y=new Se,v=!1,i=[],B={},C=!1;function b(X){return X!==null?2*Math.PI/60*t.autoRotateSpeed*X:2*Math.PI/60/60*t.autoRotateSpeed}function S(X){let me=Math.abs(X*.01);return Math.pow(.95,t.zoomSpeed*me)}function k(X){h.theta-=X}function T(X){h.phi-=X}let _=(function(){let X=new te;return function(be,Pe){X.setFromMatrixColumn(Pe,0),X.multiplyScalar(-be),m.add(X)}})(),R=(function(){let X=new te;return function(be,Pe){t.screenSpacePanning===!0?X.setFromMatrixColumn(Pe,1):(X.setFromMatrixColumn(Pe,0),X.crossVectors(t.object.up,X)),X.multiplyScalar(be),m.add(X)}})(),Q=(function(){let X=new te;return function(be,Pe){let Te=t.domElement;if(t.object.isPerspectiveCamera){let wt=t.object.position;X.copy(wt).sub(t.target);let it=X.length();it*=Math.tan(t.object.fov/2*Math.PI/180),_(2*be*it/Te.clientHeight,t.object.matrix),R(2*Pe*it/Te.clientHeight,t.object.matrix)}else t.object.isOrthographicCamera?(_(be*(t.object.right-t.object.left)/t.object.zoom/Te.clientWidth,t.object.matrix),R(Pe*(t.object.top-t.object.bottom)/t.object.zoom/Te.clientHeight,t.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),t.enablePan=!1)}})();function D(X){t.object.isPerspectiveCamera||t.object.isOrthographicCamera?d/=X:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),t.enableZoom=!1)}function M(X){t.object.isPerspectiveCamera||t.object.isOrthographicCamera?d*=X:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),t.enableZoom=!1)}function z(X,me){if(!t.zoomToCursor)return;v=!0;let be=t.domElement.getBoundingClientRect(),Pe=X-be.left,Te=me-be.top,wt=be.width,it=be.height;y.x=Pe/wt*2-1,y.y=-(Te/it)*2+1,E.set(y.x,y.y,1).unproject(t.object).sub(t.object.position).normalize()}function H(X){return Math.max(t.minDistance,Math.min(t.maxDistance,X))}function W(X){f.set(X.clientX,X.clientY)}function $(X){z(X.clientX,X.clientX),I.set(X.clientX,X.clientY)}function K(X){l.set(X.clientX,X.clientY)}function re(X){u.set(X.clientX,X.clientY),A.subVectors(u,f).multiplyScalar(t.rotateSpeed);let me=t.domElement;k(2*Math.PI*A.x/me.clientHeight),T(2*Math.PI*A.y/me.clientHeight),f.copy(u),t.update()}function O(X){w.set(X.clientX,X.clientY),x.subVectors(w,I),x.y>0?D(S(x.y)):x.y<0&&M(S(x.y)),I.copy(w),t.update()}function J(X){p.set(X.clientX,X.clientY),g.subVectors(p,l).multiplyScalar(t.panSpeed),Q(g.x,g.y),l.copy(p),t.update()}function ee(X){z(X.clientX,X.clientY),X.deltaY<0?M(S(X.deltaY)):X.deltaY>0&&D(S(X.deltaY)),t.update()}function ae(X){let me=!1;switch(X.code){case t.keys.UP:X.ctrlKey||X.metaKey||X.shiftKey?T(2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):Q(0,t.keyPanSpeed),me=!0;break;case t.keys.BOTTOM:X.ctrlKey||X.metaKey||X.shiftKey?T(-2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):Q(0,-t.keyPanSpeed),me=!0;break;case t.keys.LEFT:X.ctrlKey||X.metaKey||X.shiftKey?k(2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):Q(t.keyPanSpeed,0),me=!0;break;case t.keys.RIGHT:X.ctrlKey||X.metaKey||X.shiftKey?k(-2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):Q(-t.keyPanSpeed,0),me=!0;break}me&&(X.preventDefault(),t.update())}function Z(X){if(i.length===1)f.set(X.pageX,X.pageY);else{let me=Je(X),be=.5*(X.pageX+me.x),Pe=.5*(X.pageY+me.y);f.set(be,Pe)}}function L(X){if(i.length===1)l.set(X.pageX,X.pageY);else{let me=Je(X),be=.5*(X.pageX+me.x),Pe=.5*(X.pageY+me.y);l.set(be,Pe)}}function F(X){let me=Je(X),be=X.pageX-me.x,Pe=X.pageY-me.y,Te=Math.sqrt(be*be+Pe*Pe);I.set(0,Te)}function Y(X){t.enableZoom&&F(X),t.enablePan&&L(X)}function V(X){t.enableZoom&&F(X),t.enableRotate&&Z(X)}function U(X){if(i.length==1)u.set(X.pageX,X.pageY);else{let be=Je(X),Pe=.5*(X.pageX+be.x),Te=.5*(X.pageY+be.y);u.set(Pe,Te)}A.subVectors(u,f).multiplyScalar(t.rotateSpeed);let me=t.domElement;k(2*Math.PI*A.x/me.clientHeight),T(2*Math.PI*A.y/me.clientHeight),f.copy(u)}function P(X){if(i.length===1)p.set(X.pageX,X.pageY);else{let me=Je(X),be=.5*(X.pageX+me.x),Pe=.5*(X.pageY+me.y);p.set(be,Pe)}g.subVectors(p,l).multiplyScalar(t.panSpeed),Q(g.x,g.y),l.copy(p)}function N(X){let me=Je(X),be=X.pageX-me.x,Pe=X.pageY-me.y,Te=Math.sqrt(be*be+Pe*Pe);w.set(0,Te),x.set(0,Math.pow(w.y/I.y,t.zoomSpeed)),D(x.y),I.copy(w);let wt=(X.pageX+me.x)*.5,it=(X.pageY+me.y)*.5;z(wt,it)}function q(X){t.enableZoom&&N(X),t.enablePan&&P(X)}function ne(X){t.enableZoom&&N(X),t.enableRotate&&U(X)}function ie(X){t.enabled!==!1&&(i.length===0&&(t.domElement.setPointerCapture(X.pointerId),t.domElement.addEventListener("pointermove",oe),t.domElement.addEventListener("pointerup",ce)),!Ee(X)&&(jt(X),X.pointerType==="touch"?ze(X):ue(X)))}function oe(X){t.enabled!==!1&&(X.pointerType==="touch"?Le(X):we(X))}function ce(X){switch(Bt(X),i.length){case 0:t.domElement.releasePointerCapture(X.pointerId),t.domElement.removeEventListener("pointermove",oe),t.domElement.removeEventListener("pointerup",ce),t.dispatchEvent(Dp),r=a.NONE;break;case 1:let me=i[0],be=B[me];ze({pointerId:me,pageX:be.x,pageY:be.y});break}}function ue(X){let me;switch(X.button){case 0:me=t.mouseButtons.LEFT;break;case 1:me=t.mouseButtons.MIDDLE;break;case 2:me=t.mouseButtons.RIGHT;break;default:me=-1}switch(me){case _r.DOLLY:if(t.enableZoom===!1)return;$(X),r=a.DOLLY;break;case _r.ROTATE:if(X.ctrlKey||X.metaKey||X.shiftKey){if(t.enablePan===!1)return;K(X),r=a.PAN}else{if(t.enableRotate===!1)return;W(X),r=a.ROTATE}break;case _r.PAN:if(X.ctrlKey||X.metaKey||X.shiftKey){if(t.enableRotate===!1)return;W(X),r=a.ROTATE}else{if(t.enablePan===!1)return;K(X),r=a.PAN}break;default:r=a.NONE}r!==a.NONE&&t.dispatchEvent($l)}function we(X){switch(r){case a.ROTATE:if(t.enableRotate===!1)return;re(X);break;case a.DOLLY:if(t.enableZoom===!1)return;O(X);break;case a.PAN:if(t.enablePan===!1)return;J(X);break}}function ve(X){t.enabled===!1||t.enableZoom===!1||r!==a.NONE||(X.preventDefault(),t.dispatchEvent($l),ee(pe(X)),t.dispatchEvent(Dp))}function pe(X){let me=X.deltaMode,be={clientX:X.clientX,clientY:X.clientY,deltaY:X.deltaY};switch(me){case 1:be.deltaY*=16;break;case 2:be.deltaY*=100;break}return X.ctrlKey&&!C&&(be.deltaY*=10),be}function ye(X){X.key==="Control"&&(C=!0,t.domElement.getRootNode().addEventListener("keyup",ge,{passive:!0,capture:!0}))}function ge(X){X.key==="Control"&&(C=!1,t.domElement.getRootNode().removeEventListener("keyup",ge,{passive:!0,capture:!0}))}function Qe(X){t.enabled===!1||t.enablePan===!1||ae(X)}function ze(X){switch(Ke(X),i.length){case 1:switch(t.touches.ONE){case zr.ROTATE:if(t.enableRotate===!1)return;Z(X),r=a.TOUCH_ROTATE;break;case zr.PAN:if(t.enablePan===!1)return;L(X),r=a.TOUCH_PAN;break;default:r=a.NONE}break;case 2:switch(t.touches.TWO){case zr.DOLLY_PAN:if(t.enableZoom===!1&&t.enablePan===!1)return;Y(X),r=a.TOUCH_DOLLY_PAN;break;case zr.DOLLY_ROTATE:if(t.enableZoom===!1&&t.enableRotate===!1)return;V(X),r=a.TOUCH_DOLLY_ROTATE;break;default:r=a.NONE}break;default:r=a.NONE}r!==a.NONE&&t.dispatchEvent($l)}function Le(X){switch(Ke(X),r){case a.TOUCH_ROTATE:if(t.enableRotate===!1)return;U(X),t.update();break;case a.TOUCH_PAN:if(t.enablePan===!1)return;P(X),t.update();break;case a.TOUCH_DOLLY_PAN:if(t.enableZoom===!1&&t.enablePan===!1)return;q(X),t.update();break;case a.TOUCH_DOLLY_ROTATE:if(t.enableZoom===!1&&t.enableRotate===!1)return;ne(X),t.update();break;default:r=a.NONE}}function ht(X){t.enabled!==!1&&X.preventDefault()}function jt(X){i.push(X.pointerId)}function Bt(X){delete B[X.pointerId];for(let me=0;me<i.length;me++)if(i[me]==X.pointerId){i.splice(me,1);return}}function Ee(X){for(let me=0;me<i.length;me++)if(i[me]==X.pointerId)return!0;return!1}function Ke(X){let me=B[X.pointerId];me===void 0&&(me=new Se,B[X.pointerId]=me),me.set(X.pageX,X.pageY)}function Je(X){let me=X.pointerId===i[0]?i[1]:i[0];return B[me]}t.domElement.addEventListener("contextmenu",ht),t.domElement.addEventListener("pointerdown",ie),t.domElement.addEventListener("pointercancel",ce),t.domElement.addEventListener("wheel",ve,{passive:!1}),t.domElement.getRootNode().addEventListener("keydown",ye,{passive:!0,capture:!0}),this.update()}};var h5=18/36;function O0(e){return 2*Math.atan(h5/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(O0(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Zl=-.135;function m5(e){let o=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(Zl+o*(-.2068-Zl))*n}var _p=.122,G6={w:3840,h:1600,ax:3840*(.5-Zl),ay:1600*(.5+_p)};function zp({canvas:e}){let o=new Bi(O0(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:_p,hold:1};function t(){o.setViewOffset(innerWidth,innerHeight,m5(innerWidth/innerHeight)*innerWidth*n.hold,-n.shift*innerHeight*n.hold,innerWidth,innerHeight)}t();let a=new te(3,4.45,120),r=new te(8,4.45,0);o.position.copy(a);let c=new G0(o,e);c.target.copy(r),c.enableDamping=!0,c.dampingFactor=.06,c.minDistance=6,c.maxDistance=320,c.maxPolarAngle=Math.PI*.495;let s=null,h=()=>{};function d(p){s=p.FLY,h=()=>p.syncFromCamera()}function m(p,g,I,w,x,E){return o.position.set(p,g,I),o.lookAt(w,x,E),h(),{eye:o.position.toArray(),yaw:s.yaw,pitch:s.pitch}}function f(p){if(s.on=p==="fly",s.on)c.update(),h(),c.enabled=!1;else{let I=new te;o.getWorldDirection(I),c.target.copy(o.position).addScaledVector(I,60),o.rotation.z=0,o.fov=s.fov0,t(),c.enabled=!0,c.update()}let g=document.getElementById("c-cam");g&&g.value!==p&&(g.value=p)}function u(){c.enabled=!1,o.position.copy(a),c.target.copy(r),o.up.set(0,1,0),o.lookAt(r),o.rotation.z=0,o.aspect=innerWidth/innerHeight,o.fov=s.fov0=O0(o.aspect),t(),o.updateProjectionMatrix(),s.on=!0,h();let p=document.getElementById("c-cam");p&&(p.value="fly")}let A=1.33;function l(){u(),o.position.lerpVectors(r,a,A),c.target.copy(r)}return{camera:o,controls:c,heroFov:O0,HORIZON:n,applyHorizon:t,HERO_POS:a,HERO_TARGET:r,DEFAULT_PULLBACK:A,LOOKAT:m,setCamMode:f,restoreHero:u,restoreDefault:l,bindFly:d}}var xo=.008333333333333333,p5=xo*xo,eA=Math.exp(-.7*xo),g5=28,si=class{constructor({nx:o,ny:n,positions:t,pins:a}){this.nx=o,this.ny=n,this.rest=Float64Array.from(t),this.x=Float64Array.from(t),this.previous=Float64Array.from(t),this.velocity=new Float64Array(t.length),this.inv=new Float64Array(t.length/3).fill(1);for(let d of a)this.inv[d]=0;this.pins=a;let r=[];this.accumulator=0,this.time=0;let c=(d,m,f)=>{let u=Math.hypot(...[0,1,2].map(A=>t[d*3+A]-t[m*3+A]));r.push({a:d,b:m,length:u,compliance:f})};for(let d=0;d<n;d++)for(let m=0;m<o;m++){let f=d*o+m;m+1<o&&c(f,f+1,1e-8),d+1<n&&c(f,f+o,1e-8),m+1<o&&d+1<n&&(c(f,f+o+1,5e-8),c(f+1,f+o,5e-8)),m+2<o&&c(f,f+2,2e-4),d+2<n&&c(f,f+2*o,2e-4)}let s=r.filter(d=>this.inv[d.a]+this.inv[d.b]>0),h=s.length;this.ends=new Int32Array(h*2),this.length=new Float64Array(h),this.alpha=new Float64Array(h),this.lambda=new Float64Array(h),this.share=new Float64Array(h),this.give=new Float64Array(h*2),s.forEach((d,m)=>{this.give[m*2]=this.inv[d.a],this.give[m*2+1]=this.inv[d.b],this.ends[m*2]=d.a*3,this.ends[m*2+1]=d.b*3,this.length[m]=d.length,this.alpha[m]=d.compliance/p5,this.share[m]=1/(this.inv[d.a]+this.inv[d.b]+this.alpha[m])}),this.taut=r.filter(d=>d.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let d=0;d<this.inv.length;d++){let m=a[0],f=1/0;for(let u of a){let A=Math.hypot(...[0,1,2].map(l=>t[d*3+l]-t[u*3+l]));A<f&&(f=A,m=u)}this.tetherPin[d]=m*3,this.tetherLength[d]=f*1.015}}step(o,n,t=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(o,.1)),.1);this.accumulator+1e-10>=xo;)this.substep(n,t),this.accumulator-=xo}substep(o,n){let{x:t,previous:a,velocity:r,inv:c,rest:s,nx:h,ny:d}=this,m=c.length;a.set(t),this.time+=xo;let f=this.time*2.6,u=this.time*4.3;for(let v=0,i=0,B=0;v<m;v++,++B===h&&(B=0,i++)){let C=v*3;if(!c[v]){t[C]=s[C],t[C+1]=s[C+1],t[C+2]=s[C+2],r[C]=r[C+1]=r[C+2]=0;continue}let b=B>0?C-3:C,S=B+1<h?C+3:C,k=i>0?C-3*h:C,T=i+1<d?C+3*h:C,_=a[S]-a[b],R=a[S+1]-a[b+1],Q=a[S+2]-a[b+2],D=a[T]-a[k],M=a[T+1]-a[k+1],z=a[T+2]-a[k+2],H=R*z-Q*M,W=Q*D-_*z,$=_*M-R*D,K=Math.sqrt(H*H+W*W+$*$)||1;H/=K,W/=K,$/=K;let re=o(a[C],a[C+1],a[C+2]),O=re[0],J=re[1],ee=O-r[C],ae=-r[C+1],Z=J-r[C+2],L=ee*H+ae*W+Z*$,F=Math.sqrt(O*O+J*J),Y=Math.max(0,Math.min(1,(3.5-F)/1.5)),V=1+3*Y*Y*(3-2*Y),U=s[C]*.72+s[C+2]*.61,P=Y*Math.min(1.3,F*1.35)*(.72*Math.sin(f+U+s[C+1]*.65)+.28*Math.sin(u+U*1.7-s[C+1]*1.2)),N=L+P,q=Math.max(-28,Math.min(28,1.05*V*N*Math.abs(N))),ne=(.06+.18*Math.min(10,Math.sqrt(ee*ee+ae*ae+Z*Z)))*(1+1.8*Y);r[C]=(r[C]+(q*H+ne*(ee-L*H))*xo)*eA,r[C+1]=(r[C+1]+(q*W+ne*(ae-L*W)-9.81)*xo)*eA,r[C+2]=(r[C+2]+(q*$+ne*(Z-L*$))*xo)*eA,t[C]+=r[C]*xo,t[C+1]+=r[C+1]*xo,t[C+2]+=r[C+2]*xo}let{ends:A,give:l,length:p,alpha:g,lambda:I,share:w,tetherPin:x,tetherLength:E}=this,y=p.length;I.fill(0);for(let v=0;v<g5;v++){for(let i=0;i<y;i++){let B=A[i*2],C=A[i*2+1],b=t[C]-t[B],S=t[C+1]-t[B+1],k=t[C+2]-t[B+2],T=Math.sqrt(b*b+S*S+k*k)||1e-9,_=(p[i]-T-g[i]*I[i])*w[i];I[i]+=_;let R=_/T,Q=l[i*2]*R,D=l[i*2+1]*R;t[B]-=Q*b,t[B+1]-=Q*S,t[B+2]-=Q*k,t[C]+=D*b,t[C+1]+=D*S,t[C+2]+=D*k}for(let i=0;i<m;i++)if(c[i]){let B=i*3,C=x[i],b=E[i],S=t[B]-s[C],k=t[B+1]-s[C+1],T=t[B+2]-s[C+2],_=S*S+k*k+T*T;if(_>b*b){let R=b/Math.sqrt(_);t[B]=s[C]+S*R,t[B+1]=s[C+1]+k*R,t[B+2]=s[C+2]+T*R}t[B+1]<n&&(t[B+1]=n)}}for(let v=0;v<m;v++)if(c[v]){let i=v*3;r[i]=(t[i]-a[i])/xo,r[i+1]=(t[i+1]-a[i+1])/xo,r[i+2]=(t[i+2]-a[i+2])/xo}}maxStretch(){return Math.max(...this.taut.map(o=>Math.hypot(...[0,1,2].map(n=>this.x[o.a*3+n]-this.x[o.b*3+n]))/o.length))}};function Lp(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),v5(e)}function v5(e){return(e.parent?e.parent.matrixWorld.clone().invert():new Oe).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new mt().setFromObject(e)}function Fp(e,o){let n=new Map,t=[],a=new Float64Array(e.length);for(let r=0;r<o.length;r+=3){let[c,s,h]=[o[r]*3,o[r+1]*3,o[r+2]*3],d=(f,u,A)=>e[f+A]-e[u+A],m=[0,1,2].map(f=>{let u=(f+1)%3,A=(f+2)%3;return d(h,s,u)*d(c,s,A)-d(h,s,A)*d(c,s,u)});for(let f of[c,s,h])for(let u=0;u<3;u++)a[f+u]+=m[u]}for(let r=0;r<a.length;r+=3){let c=1/(Math.hypot(a[r],a[r+1],a[r+2])||1);a[r]*=c,a[r+1]*=c,a[r+2]*=c}for(let r=0;r<e.length/3;r++){let c=Math.round(e[r*3]*2e4)+","+Math.round(e[r*3+1]*2e4)+","+Math.round(e[r*3+2]*2e4),s=n.get(c);if(!s){n.set(c,[[r]]);continue}let h=s.find(([d])=>a[d*3]*a[r*3]+a[d*3+1]*a[r*3+1]+a[d*3+2]*a[r*3+2]>.15);h?h.push(r):s.push([r])}for(let r of n.values())for(let c of r)c.length>1&&t.push(c.length,...c);return Int32Array.from(t)}function Hp(e,o){for(let n=0;n<o.length;n+=o[n]+1){let t=0,a=0,r=0,c=n+1+o[n];for(let h=n+1;h<c;h++){let d=o[h]*3;t+=e[d],a+=e[d+1],r+=e[d+2]}let s=1/(Math.sqrt(t*t+a*a+r*r)||1);t*=s,a*=s,r*=s;for(let h=n+1;h<c;h++){let d=o[h]*3;e[d]=t,e[d+1]=a,e[d+2]=r}}}function x5(e){return e.garments.map(({patch:o,binding:n})=>{let t=new Int32Array(n.length),a=new Int32Array(4*t.length),r=new Float64Array(a.length),c=new Float64Array(t.length);for(let s=0;s<t.length;s++){let h=n[s];t[s]=h.id,c[s]=h.blend,a.set(h.keys,s*4),r.set(h.weights,s*4)}return{nx:o.nx,ny:o.ny,positions:Array.from(o.rest),pins:Array.from(o.pins),ids:t,keys:a,weights:r,blend:c}})}var y5=1/30;function Np(e,o,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(t){let a=this.bind(t);for(;!a.next().done;);},async prepare(t,a){let r=this.bind(t),c=performance.now();for(;!r.next().done;)performance.now()-c<4||(await a(),c=performance.now())},*bind(t){let a=t.geometry,r=a.attributes.position,c=Float32Array.from(r.array),s=r.count;t.updateWorldMatrix(!0,!1);for(let R=0;R<s;R++)c[R*3+1]=-r.getZ(R),c[R*3+2]=r.getY(R);let h=t.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),d=new e.Vector3(1,0,0).transformDirection(h),m=new e.Vector3(d.z,0,-d.x),f=R=>.208+.12*R*R,u=new Uint8Array(s),A=Int32Array.from({length:s},(R,Q)=>Q),l=R=>{for(;A[R]!==R;)A[R]=A[A[R]],R=A[R];return R},p=(R,Q)=>{u[R]&&u[Q]&&(A[l(R)]=l(Q))},g=new Map;for(let R=0;R<s;R++){R%2048||(yield);let Q=c[R*3],D=c[R*3+2];if(u[R]=Math.abs(Q)<.858&&D<f(Q)-.012,!u[R])continue;let M=Q>.704?1:0,z=Math.round(Q*1e4),H=Math.round(c[R*3+1]*1e4),W=Math.round(D*1e4),$=Math.abs(z)<5e4&&Math.abs(H)<5e4&&Math.abs(W)<5e4?(((z+5e4)*100001+(H+5e4))*100001+(W+5e4))*2+M:`${z},${H},${W},${M}`;g.has($)?p(R,g.get($)):g.set($,R)}let I=a.index?.array||Uint32Array.from({length:s},(R,Q)=>Q);for(let R=0;R<I.length;R+=3)for(let Q=0;Q<3;Q++){!Q&&!(R%6144)&&(yield);let D=I[R+Q],M=I[R+(Q+1)%3];c[D*3]>.704==c[M*3]>.704&&p(D,M)}let w=new Map;for(let R=0;R<s;R++){if(R%4096||(yield),!u[R])continue;let Q=l(R);w.has(Q)||w.set(Q,[]),w.get(Q).push(R)}let x=[...w.values()].filter(R=>R.length>150),E=.004,y=.003,v=new Map,i=new Uint8Array(s),B=(R,Q,D)=>Math.abs(R)<5e4&&Math.abs(Q)<5e4&&Math.abs(D)<5e4?((R+5e4)*100001+(Q+5e4))*100001+(D+5e4):`${R},${Q},${D}`,C=0;for(let R=0;R<x.length;R++)for(let Q of x[R]){C++%1024||(yield),i[Q]=1;let D=B(Math.floor(c[Q*3]/E),Math.floor(c[Q*3+1]/E),Math.floor(c[Q*3+2]/E));v.has(D)||v.set(D,[]),v.get(D).push({id:Q,garment:R})}for(let R=0;R<s;R++)if(u[R]&&!i[R]){C++%384||(yield);let Q=c[R*3],D=c[R*3+1],M=c[R*3+2],z=Math.floor(Q/E),H=Math.floor(D/E),W=Math.floor(M/E),$=-1,K=y*y;for(let re=-1;re<=1;re++)for(let O=-1;O<=1;O++)for(let J=-1;J<=1;J++)for(let ee of v.get(B(z+re,H+O,W+J))||[]){let ae=ee.id*3,Z=Q-c[ae],L=D-c[ae+1],F=M-c[ae+2],Y=Z*Z+L*L+F*F;Y<K&&(K=Y,$=ee.garment)}$>=0&&x[$].push(R)}yield,Lp(t),a.computeBoundingSphere(),t.boundingSphere=a.boundingSphere.clone(),t.boundingSphere.radius+=3,t.frustumCulled=!0;let b=new Int8Array(s).fill(-1);x.forEach((R,Q)=>{for(let D of R)b[D]=Q});let S=this.line=ru(a,R=>b[R]>=0);a.index&&a.setIndex(S.thin(a.index)),this.position=a.attributes.position,this.normal=a.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let k=[];for(let R of x){let Q=1/0,D=-1/0,M=1/0;for(let ee of R)Q=Math.min(Q,c[ee*3]),D=Math.max(D,c[ee*3]),M=Math.min(M,c[ee*3+2]);let z=h.getMaxScaleOnAxis(),H=(D-Q)*z,W=Math.max(5,Math.ceil(H/.09)+1),$=Math.max(5,Math.ceil((f((Q+D)/2)-M)*z/.09)+1),K=[],re=new e.Vector3;for(let ee=0;ee<$;ee++)for(let ae=0;ae<W;ae++){let Z=Q+(D-Q)*ae/(W-1),L=ee/($-1);re.set(Z,0,f(Z)+(M-f(Z))*L).applyMatrix4(h),K.push(...re.toArray())}let O=new si({nx:W,ny:$,positions:K,pins:[0,W-1]}),J=[];for(let ee of R){C++%1024||(yield);let ae=c[ee*3],Z=c[ee*3+2],L=Math.max(0,Math.min(W-1.00001,(ae-Q)/(D-Q)*(W-1))),F=Math.max(0,Math.min($-1.00001,(f(ae)-Z)/(f(ae)-M)*($-1))),Y=Math.floor(L),V=Math.floor(F),U=L-Y,P=F-V,N=[V*W+Y,V*W+Y+1,(V+1)*W+Y,(V+1)*W+Y+1],q=[(1-U)*(1-P),U*(1-P),(1-U)*P,U*P],ne=(f(ae)-Z)*z,ie=Math.min(1,Math.max(0,(ne-.03)/.09));J.push({id:ee,keys:N,weights:q,blend:ie})}this.garments.push({patch:O,binding:J,normal:m}),k.push({ids:R,w:(D-Q)*z,x:(Q+D)/2,at:ee=>[(c[ee*3]-Q)*z,(f(c[ee*3])-c[ee*3+2])*z]})}yield;let T=$1(s,k.sort((R,Q)=>R.x-Q.x),a.index?.array),_=k.map(R=>{let Q=Math.ceil(R.w*100)+1,D=new Float64Array(Q),M=new Uint16Array(Q);for(let z of R.ids)if(T[z*4+1]<900){let W=Math.min(Q-1,Math.floor(T[z*4]/100));D[W]+=T[z*4+2],M[W]++}return z=>{let H=z*100-.5,W=Math.floor(H),$=K=>{for(let re=0;re<9;re++)for(let O of[K-re,K+re])if(O>=0&&O<Q&&M[O])return D[O]/M[O];return 0};return $(W)+($(W+1)-$(W))*(H-W)}});for(let R of S.strays){let Q=-1,D=null,M=.1;k.forEach((z,H)=>{let W=z.at(R),$=Math.max(-W[0],W[0]-z.w,0);($<M||$===M&&Q>=0&&z.w<k[Q].w)&&(M=$,Q=H,D=[Math.min(z.w,Math.max(0,W[0])),Math.max(0,W[1])])}),Q>=0&&(T[R*4]=D[0]*1e4,T[R*4+1]=D[1]*1e4,T[R*4+2]=_[Q](D[0]),T[R*4+3]=Q+2)}a.setAttribute("aCloth",new e.BufferAttribute(T,4)),this.mesh=t,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((R,Q)=>R+Q.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(t){let a;try{a=new Worker(t.url,{type:"module"})}catch(m){console.warn("cloth worker unavailable, solving on the main thread",m);return}let r=this.mesh.geometry,c=r.index?Int32Array.from(r.index.array):Int32Array.from({length:this.position.count},(m,f)=>f);a.onmessage=m=>{let f=m.data;if(f.type==="ready"){this.affected=f.affected,this.normal.array.set(f.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(f.type==="result"){let u=new Float32Array(f.data),A=u.length,l=this.from;if(!this.to)this.from=u.slice();else if(this.alpha===1)this.from=this.to;else{let I=this.from,w=this.to,x=this.alpha;for(let E=0;E<A;E++)I[E]+=(w[E]-I[E])*x;l=w}let p=performance.now(),g=this.lastResultAt?(p-this.lastResultAt)/1e3:0;this.lastResultAt=p,this.to=u,this.alpha=0,this.blendDt=Math.max(f.dt||0,Math.min(g,.25),.001),this.buffer=l?l.buffer:null,this.inFlight=!1,this.lastMaxStretch=f.maxStretch}},a.onerror=m=>{console.warn("cloth worker failed, solving on the main thread",m.message||m),this.worker=null,this.workerReady=!1,this.inFlight=!1};let s=Float32Array.from(this.rest),h=x5(this),d=[c.buffer,s.buffer];for(let m of h)d.push(m.keys.buffer,m.weights.buffer,m.blend.buffer,m.ids.buffer);a.postMessage({type:"init",rest:s,index:c,garments:h,dir:t.dir,top:t.top},d),this.worker=a,this.cfg=t},step(t){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+t,y5);let c=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(c&&this.ran>8)){let[s,h]=this.cfg.state(),d=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:s,adv:h,buffer:d},d?[d]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+t/this.blendDt),c)return;let s=this.from,h=this.to,d=this.alpha,m=this.position.array,f=this.normal.array,u=this.affected;for(let A=0;A<u.length;A++){let l=u[A]*3,p=A*6;m[l]=s[p]+(h[p]-s[p])*d,m[l+1]=s[p+1]+(h[p+1]-s[p+1])*d,m[l+2]=s[p+2]+(h[p+2]-s[p+2])*d;let g=s[p+3]+(h[p+3]-s[p+3])*d,I=s[p+4]+(h[p+4]-s[p+4])*d,w=s[p+5]+(h[p+5]-s[p+5])*d,x=Math.sqrt(g*g+I*I+w*w)||1;f[l]=g/x,f[l+1]=I/x,f[l+2]=w/x}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let a=this.position.array,r=this.normal.array;for(let{patch:c,binding:s}of this.garments){c.step(t,o);for(let{id:h,keys:d,weights:m,blend:f}of s)for(let u=0;u<3;u++){let A=0;for(let l=0;l<4;l++)A+=(c.x[d[l]*3+u]-c.rest[d[l]*3+u])*m[l];a[h*3+u]=this.rest[h*3+u]+A*f,r[h*3+u]=this.restNormal[h*3+u]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),Hp(this.normal.array,this.joined||=Fp(this.rest,this.mesh.geometry.index.array))}}}function Pp({islandTop:e,clothWorkerUrl:o,syncCloth:n,field:t=[160,80]}){let a={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new te(.9207,.3903,0)}},r=e;function c(w,x){let E=Math.sin(w*127.1+x*311.7)*43758.5453;return E-Math.floor(E)}let s=new Float64Array(256*6).fill(NaN);function h(w,x,E){s[w]=x,s[w+1]=E,s[w+2]=c(x,E),s[w+3]=c(x+1,E),s[w+4]=c(x,E+1),s[w+5]=c(x+1,E+1)}function d(w,x){let E=((x&15)*16+(w&15))*6;return(s[E]!==w||s[E+1]!==x)&&h(E,w,x),E+2}function m(w,x){let E=Math.floor(w),y=Math.floor(x),v=w-E,i=x-y;v=v*v*(3-2*v),i=i*i*(3-2*i);let B=d(E,y),C=s[B],b=s[B+1],S=s[B+2],k=s[B+3];return(C*(1-v)+b*v)*(1-i)+(S*(1-v)+k*v)*i}let f=ps.toHalfFloat;function u(){let w=0,x=0;for(;w===0;)w=Math.random();for(;x===0;)x=Math.random();return Math.sqrt(-2*Math.log(w))*Math.cos(2*Math.PI*x)}let A={x:NaN,y:NaN,z:NaN},l={dir:new Se(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(w){let E=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*w+E*Math.sqrt(w)*u(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*w,a.spd.value=this.U,a.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(w,x,E,y){return A.x=w,A.y=x,A.z=E,this.atPoint(A,y)},atPoint({x:w,y:x,z:E},y){let v=this.dir,i=w*v.x+E*v.y-this.adv,B=-w*v.y+E*v.x,C=m(i*.04,B*.1),b=m(i*.17+7.3,B*.24-3.1),S=.45+1*C+.35*(b-.5),k=.55+.45*Math.min(Math.max((x-r+.4)/5,0),1),T=this.U*S*k,_=(b-.5)*.45,R=Math.cos(_),Q=Math.sin(_);return y.x=T*(v.x*R-v.y*Q),y.y=T*(v.x*Q+v.y*R),y}},p={W:t[0],H:t[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new Se},uSize:{value:new Se(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(w){this.box=w;let x=this.W*this.H;this.d=new Float32Array(x*2),this.v=new Float32Array(x*2),this.w0=new Float32Array(x);for(let E=0;E<this.H;E++)for(let y=0;y<this.W;y++)this.w0[E*this.W+y]=2*Math.PI*(1.15+.09*(m(y*.11,E*.13)-.5));this.data=new Uint16Array(x*4),this.tex=new va(this.data,this.W,this.H,Tn,ko),this.tex.minFilter=this.tex.magFilter=nn,this.tex.wrapS=this.tex.wrapT=VA,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(w.min.x,w.min.z),this.uSize.value.set(w.max.x-w.min.x,w.max.z-w.min.z)},step(w){if(!this.box)return;let{W:x,H:E,d:y,v,w0:i,data:B}=this,C=this.uSize.value.x/x,b=this.uSize.value.y/E,S=this.uMin.value.x,k=this.uMin.value.y,T=.38,_=.7,R=.16,Q=3,D=l.dir.x,M=l.dir.y,z=l.adv,H=l.U,W=.55+.45*Math.min(Math.max((r+.4-r+.4)/5,0),1),$=NaN,K=NaN,re=0,O=0,J=0,ee=0,ae=NaN,Z=NaN,L=0,F=0,Y=0,V=0;for(let U=0;U<E;U++){let P=k+(U+.5)*b,N=P*M,q=P*D;for(let ne=0;ne<x;ne++){let ie=U*x+ne,oe=ie*2,ce=S+(ne+.5)*C,ue=ce*D+N-z,we=-ce*M+q,ve=ue*.04,pe=we*.1,ye=Math.floor(ve),ge=Math.floor(pe);if(ve-=ye,pe-=ge,ve=ve*ve*(3-2*ve),pe=pe*pe*(3-2*pe),ye!==$||ge!==K){$=ye,K=ge;let tt=d(ye,ge);re=s[tt],O=s[tt+1],J=s[tt+2],ee=s[tt+3]}let Qe=(re*(1-ve)+O*ve)*(1-pe)+(J*(1-ve)+ee*ve)*pe;if(ve=ue*.17+7.3,pe=we*.24-3.1,ye=Math.floor(ve),ge=Math.floor(pe),ve-=ye,pe-=ge,ve=ve*ve*(3-2*ve),pe=pe*pe*(3-2*pe),ye!==ae||ge!==Z){ae=ye,Z=ge;let tt=d(ye,ge);L=s[tt],F=s[tt+1],Y=s[tt+2],V=s[tt+3]}let ze=(L*(1-ve)+F*ve)*(1-pe)+(Y*(1-ve)+V*ve)*pe,Le=H*(.45+1*Qe+.35*(ze-.5))*W,ht=(ze-.5)*.45,jt=Math.cos(ht),Bt=Math.sin(ht),Ee=Le*(D*jt-M*Bt),Ke=Le*(D*Bt+M*jt),Je=Math.sqrt(Ee*Ee+Ke*Ke),Ye=i[ie],X=ne>0?oe-2:oe,me=ne<x-1?oe+2:oe,be=U>0?oe-2*x:oe,Pe=U<E-1?oe+2*x:oe,Te=y[X]+y[me]+y[be]+y[Pe]-4*y[oe],wt=y[X+1]+y[me+1]+y[be+1]+y[Pe+1]-4*y[oe+1],it=_*Je*Ee-Ye*Ye*y[oe]-2*T*Ye*v[oe]+Q*Te,Ht=_*Je*Ke-Ye*Ye*y[oe+1]-2*T*Ye*v[oe+1]+Q*wt;v[oe]+=it*w,v[oe+1]+=Ht*w,y[oe]+=v[oe]*w,y[oe+1]+=v[oe+1]*w;let At=Math.sqrt(y[oe]*y[oe]+y[oe+1]*y[oe+1]);At>R&&(y[oe]*=R/At,y[oe+1]*=R/At),B[ie*4]=f(y[oe]),B[ie*4+1]=f(y[oe+1]),B[ie*4+2]=f(Je)}}this.tex.needsUpdate=!0}},g=new Se,I=Np(qe,(w,x,E)=>(l.at(w,x,E,g),[g.x,g.y]),n?null:{url:o,dir:l.dir.toArray(),top:r,state:()=>[l.U,l.adv]});return{WIND:a,Wind:l,Grass:p,Cloth:I}}function Gp({onReport:e,onEnd:o}){let n=document.getElementById("loading"),t=n&&n.querySelector(".fill"),a=n&&n.querySelector(".pct"),r=-1,c=0,s=0,h=0,d="loading",m=A=>{if(!Number.isFinite(A))return;c=Math.max(c,Math.min(1,A));let l=c===1?100:Math.min(99,Math.round(c*100));l!==r&&(r=l,n?.report?.(l),t&&(t.style.transform="scaleX("+l/100+")"),a&&(a.textContent=l+"%"),n&&n.setAttribute("aria-valuenow",String(l)))},f=A=>{Number.isFinite(A)&&(s=Math.max(s,A),m(s))},u=A=>{clearInterval(h),h=setInterval(()=>{if(c>=A-5e-4){clearInterval(h);return}m(Math.max(s,c+(A-c)*.08))},120)};return m(.02),e(A=>{if(A.type==="progress"&&A.total)f(.02+.43*Math.min(1,A.loaded/A.total));else if(A.type==="stage"){let l={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[A.stage];l&&typeof A.frac=="number"?(clearInterval(h),f(l[0]+(l[1]-l[0])*Math.min(1,A.frac))):l&&(f(l[0]),u(A.stage==="warming"?.855:l[1]))}else A.type==="ready"&&(clearInterval(h),f(1))}),addEventListener("message",A=>{A.origin!==location.origin||A.source!==window.parent||!A.data||d==="done"||A.data.isola==="progress"&&typeof A.data.f=="number"&&f(Math.min(.99,A.data.f))}),{ready(){d!=="done"&&(d="done",clearInterval(h),o())},get state(){return d}}}var Op=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),w5=e=>Math.atan2(Math.sin(e),Math.cos(e)),E5=1.9;function Wp({camera:e,canvas:o,FLY:n,moving:t,groundY:a,trunk:r,onChange:c,enabled:s,lens:h=()=>{}}){let d={up:.79,ahead:-.02,reach:.09,wide:{fov:48,pitch:.02},tall:{fov:64,pitch:.035},open:40.2,near:.12,down:-1.15,high:.75},m=(L=innerWidth/innerHeight)=>{let F=Op((L-.5)/1.1),Y=d.tall,V=d.wide,U=Y.fov+(V.fov-Y.fov)*F,P=2*Math.atan(Math.tan(d.open*Math.PI/180)/L)*180/Math.PI;return{fov:Math.min(U,Math.max(32,P)),pitch:Y.pitch+(V.pitch-Y.pitch)*F}},f=0,u=L=>{L===f&&!L||(f=L,h(L,m().fov,d.near))},A=null,l=[],p="free",g=null,I=new Sf,w=new Se;function x(L){L.updateWorldMatrix(!0,!1);let F=L.geometry;F.boundingBox||F.computeBoundingBox();let Y=F.boundingBox.clone(),V=F.attributes.position,U=-1/0,P=new te,N=(Y.max.x-Y.min.x)*.2,q=(Y.min.z+Y.max.z)/2;if(V&&V.array)for(let ce=0;ce<V.count;ce++)P.fromBufferAttribute(V,ce),Math.abs(P.x)<N&&P.z>q&&P.y>U&&(U=P.y);Number.isFinite(U)||(U=Y.min.y+(Y.max.y-Y.min.y)*.4);let ne=L.matrixWorld.clone(),ie=new te(0,U,q+(Y.max.z-q)*.15).applyMatrix4(ne),oe=new te().setFromMatrixColumn(ne,2);oe.y=0,oe.normalize(),A={mat:ne,inv:ne.clone().invert(),bb:Y,seat:ie,fwd:oe}}function E(L,F=0){L.updateWorldMatrix(!0,!1);let Y=L.geometry;Y.boundingBox||Y.computeBoundingBox();let V=Y.boundingBox.clone();F&&V.expandByScalar(-F),l.push({inv:L.matrixWorld.clone().invert(),bb:V})}let y=new te,v=new te,i=new mt,B=new Ei,C=new te;function b(L,F,Y,V,U){if(y.copy(Y.origin).applyMatrix4(L),v.copy(Y.direction).transformDirection(L),i.copy(F),V){let P=new te().setFromMatrixColumn(U,0).length(),N=new te().setFromMatrixColumn(U,1).length(),q=new te().setFromMatrixColumn(U,2).length();i.min.x-=V/P,i.max.x+=V/P,i.min.y-=V/N,i.max.y+=V/N,i.min.z-=V/q,i.max.z+=V/q}return B.set(y,v),B.intersectBox(i,C)?C.applyMatrix4(L.clone().invert()).distanceTo(Y.origin):1/0}function S(L,F,Y){if(!A||!s())return!1;let V=o.getBoundingClientRect();w.set((L-V.left)/V.width*2-1,-((F-V.top)/V.height)*2+1),e.updateMatrixWorld(),I.setFromCamera(w,e);let U=I.ray,P=A.seat.distanceTo(U.origin),N=V.height/2/Math.tan(e.fov*Math.PI/360),q=Math.max(.05,(Y?14:4)*P/N),ne=b(A.inv,A.bb,U,q,A.mat);if(!Number.isFinite(ne))return!1;for(let ie of l)if(b(ie.inv,ie.bb,U,0,null)<ne-.3)return!1;if(r()){let ie=r(),oe=U.origin.x-ie.x,ce=U.origin.z-ie.z,ue=U.direction.x,we=U.direction.z,ve=ue*ue+we*we,pe=2*(oe*ue+ce*we),ye=oe*oe+ce*ce-.6*.6,ge=pe*pe-4*ve*ye;if(ve>1e-9&&ge>0){let Qe=(-pe-Math.sqrt(ge))/(2*ve);if(Qe>0&&Qe<ne-.3&&U.origin.y+U.direction.y*Qe<ie.top)return!1}}return!0}let k=(L,F,Y,V=new te)=>V.set(A.seat.x+A.fwd.x*Y-A.fwd.z*L,A.seat.y+F,A.seat.z+A.fwd.z*Y+A.fwd.x*L),T=()=>Math.atan2(-A.fwd.x,-A.fwd.z);function _(L,F,Y=new te){let V=Math.cos(F),U=d.reach;return k(0,d.up,d.ahead-U,Y),Y.x-=Math.sin(L)*V*U,Y.z-=Math.cos(L)*V*U,Y.y+=Math.sin(F)*U,Y}let R=()=>{let L=T(),{pitch:F}=m();return{pos:_(L,F),yaw:L,pitch:F}};function Q(){let L=new te;A.mat.decompose(new te,new Jt,L);let F=A.seat.clone().applyMatrix4(A.inv),Y=k(0,0,(A.bb.max.z-F.z)*L.z+E5+.35),V=r();if(V){let U=Y.x-V.x,P=Y.z-V.z,N=Math.hypot(U,P);if(N<V.r+.2){let q=(V.r+.2)/Math.max(N,.001);Y.x=V.x+U*q,Y.z=V.z+P*q}}return Y.y=Math.max(1.2,a(Y.x,Y.z)+1.8),{pos:Y,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}function D(L){for(let F=1;F<L.length;F++)L[F].yaw=L[F-1].yaw+w5(L[F].yaw-L[F-1].yaw);return Object.fromEntries([["x",F=>F.pos.x],["y",F=>F.pos.y],["z",F=>F.pos.z],["yaw",F=>F.yaw],["pitch",F=>F.pitch]].map(([F,Y])=>{let V={t:L.map(q=>q.t),v:L.map(Y),m:null},{t:U,v:P}=V,N=P.length-1;return V.m=P.map((q,ne)=>{if(!ne||ne===N)return 0;let ie=(P[ne]-P[ne-1])/(U[ne]-U[ne-1]),oe=(P[ne+1]-P[ne])/(U[ne+1]-U[ne]);return ie*oe<=0?0:3*(U[ne+1]-U[ne-1])/((2*U[ne+1]-U[ne]-U[ne-1])/ie+(U[ne+1]+U[ne]-2*U[ne-1])/oe)}),[F,V]}))}function M(L,F){let{t:Y,v:V,m:U}=L,P=0;for(;P<Y.length-2&&F>Y[P+1];)P++;let N=Y[P+1]-Y[P],q=Math.min(1,Math.max(0,(F-Y[P])/N)),ne=q*q*(3-2*q),ie=q*q*q;return V[P]+(V[P+1]-V[P])*ne+N*((ie-2*q*q+q)*U[P]+(ie-q*q)*U[P+1])}function z(L,F){g={lens:f,T:L.at(-1).t,line:L.at(-1).t>0?D(L):null,end:L.at(-1),t:0,next:F}}let H=()=>({t:0,pos:e.position.clone(),yaw:n.yaw,pitch:n.pitch});function W(){let L=H(),F=L.pos,Y=F.x-A.seat.x,V=F.z-A.seat.z,U=A.fwd,P=-Y*U.z+V*U.x,N=Y*U.x+V*U.z,q=R(),ne=[L],ie=Qe=>Math.atan2(Qe.x-A.seat.x,Qe.z-A.seat.z),oe=P<0?-1:1,ce=0,ue=r(),we=(Qe,ze,Le,ht)=>ne.push({t:ce+=Qe,pos:ze,yaw:Le,pitch:ht}),ve=()=>ne.at(-1).pos,pe=Qe=>Math.min(2.6,.35+Math.pow(ve().distanceTo(Qe),.62)*.42);if(N<.9&&!(Math.abs(P)<1.2&&N>.2)){if(ue){let ze=k(oe*1.95,0,-.1),Le=ze.x-F.x,ht=ze.z-F.z,jt=Math.min(1,Math.max(0,((ue.x-F.x)*Le+(ue.z-F.z)*ht)/(Le*Le+ht*ht||1)));Math.hypot(F.x+Le*jt-ue.x,F.z+ht*jt-ue.z)<1.1&&(oe=-oe)}if(Math.abs(P)<1.6||N<-.6){let ze=k(oe*1.95,1.02,-.15);we(pe(ze),ze,ie(ze),-.3)}let Qe=k(oe*1.15,1.03,.95);we(pe(Qe),Qe,q.yaw+oe*.85,-.42)}else{if(Math.abs(P)>1.4&&(oe=Math.sign(P)),N>1.9){let ze=k(Math.max(-2,Math.min(2,P*.45+oe*.5)),1.1,Math.max(1.5,Math.min(3,N*.4)));we(pe(ze),ze,ie(ze),-.36)}let Qe=k(oe*Math.min(.9,Math.abs(P)),1.03,1.05);we(pe(Qe),Qe,q.yaw+oe*1,-.4)}let ye=-.92,ge=_(q.yaw,ye);return ge.y-=.035,we(1.25,ge,q.yaw,ye),we(1.7,q.pos,q.yaw,q.pitch),ne}function $(L){!A||p==="in"||p==="seated"||(p="in",c(!0),z(L?[{t:0,...R()}]:W(),"seated"),L&&re(0))}function K(){if(p!=="seated"&&p!=="in")return;let L=H(),F=Q(),Y=p==="seated"||e.position.distanceTo(A.seat)<1.6;p="out",c(!1),z(Y?[L,{t:.55,pos:k(0,1,.75),yaw:L.yaw,pitch:Math.max(-.32,Math.min(L.pitch,F.pitch)-.1)},{t:1.35,...F}]:[L,{t:1,...F}],"free")}function re(L){if(p!=="free"){if((p==="seated"||p==="in")&&t()&&K(),n.vel.set(0,0,0),g){let F=g,Y=F.line;F.t=Math.min(F.T,F.t+L);let V=F.T>0?Op(F.t/F.T):1;Y?(e.position.set(M(Y.x,F.t),M(Y.y,F.t),M(Y.z,F.t)),n.yaw=M(Y.yaw,F.t),n.pitch=M(Y.pitch,F.t)):(e.position.copy(F.end.pos),n.yaw=F.end.yaw,n.pitch=F.end.pitch),n.lookX=n.lookY=0,u(F.lens+((F.next==="seated"?1:0)-F.lens)*V),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),F.t>=F.T&&(p=F.next,g=null);return}p==="seated"&&(u(1),n.pitch=Math.max(d.down,Math.min(d.high,n.pitch)),_(n.yaw,n.pitch,e.position),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let O=null,J=0,ee=0,ae=!1;o.addEventListener("pointerdown",L=>{L.isPrimary&&L.button===0&&(O={id:L.pointerId,x:L.clientX,y:L.clientY,t:performance.now()})}),addEventListener("pointerup",L=>{let F=O;if(O=null,!F||L.pointerId!==F.id)return;let Y=L.pointerType!=="mouse",V=Y?12:6;Math.hypot(L.clientX-F.x,L.clientY-F.y)>V||performance.now()-F.t>600||p==="free"&&S(L.clientX,L.clientY,Y)&&$(!1)}),o.addEventListener("pointermove",L=>{if(L.pointerType!=="mouse"||L.buttons){ae&&Z(!1);return}let F=L.clientX,Y=L.clientY,V=()=>{J=performance.now(),Z(p==="free"&&S(F,Y,!1))};clearTimeout(ee),performance.now()-J>60?V():ee=setTimeout(V,60)}),o.addEventListener("pointerleave",()=>Z(!1));function Z(L){L!==ae&&(ae=L,document.body.classList.toggle("over-bench",L))}return{addBench:x,addOccluder:E,tick:re,sit:$,stand:K,pose:R,headAt:_,holds:()=>p!=="free",release(){p!=="free"&&(p="free",g=null,u(0),c(!1))},refit(){f&&h(f,m().fov,d.near)},lens:m,get state(){return p},get info(){return A&&{seat:A.seat.toArray(),fwd:A.fwd.toArray(),ground:a(A.seat.x,A.seat.z)}},LOOK:d}}function Up(e,o){let n=e.matrixWorld.clone().invert(),t=new Oe,a=Fi(n),r=new ro,c=new mt,s=new te,h=new te,d=[],m=new WeakMap;function f(g){if(!g.isPerspectiveCamera||g.isArrayCamera||!e.visible)return 0;g.updateWorldMatrix(!0,!1),t.multiplyMatrices(n,g.matrixWorld),s.setFromMatrixPosition(t);let I=s.z>o.z[1]?1:s.z<o.z[0]?-1:0;if(!I||s.y<.2||s.y>3.2)return 0;let w=o.z[I>0?1:0];if(Math.abs(s.z-w)>5)return 0;t.multiply(g.projectionMatrixInverse);for(let x=0;x<4;x++)if(h.set(x&1?1:-1,x&2?1:-1,-1).applyMatrix4(t),(h.z-w)*I<.1||(h.sub(s),h.z*I>=0)||(h.multiplyScalar((w-.4*I-s.z)/h.z).add(s),!(h.x>o.x[0]+.6&&h.x<o.x[1]-.6&&h.y>-.35&&h.y<3.3)))return 0;return I}function u(g){g?.visible&&(g.visible=!1,d.push(g))}function A(g,I){if(!g.visible||g.castShadow||!g.geometry.boundingBox)return;let w=m.get(g);w||(g.updateWorldMatrix(!0,!1),w=g.geometry.boundingBox.clone().applyMatrix4(t.multiplyMatrices(n,g.matrixWorld)),m.set(g,w)),(I>0?w.max.z<o.z[1]-1.5:w.min.z>o.z[0]+1.5)&&u(g)}function l(g,I,w,x,E){let y=f(g);if(y){if(u(I),E){t.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse).multiply(e.matrixWorld),r.setFromProjectionMatrix(t);let v=o.z[y>0?1:0],i=(B,C)=>{!B.visible||!B.geometry.boundingBox||(c.copy(a.local(B,C)),y>0?c.min.z=Math.max(c.min.z,v-.45):c.max.z=Math.min(c.max.z,v+.45),(c.isEmpty()||!r.intersectsBox(c))&&a.omit(B))};for(let{mesh:B,drift:C}of E)i(B,C);for(let B of w)i(B.mesh,1.05);for(let B of x)for(let C of B.meshes)i(C,1.05);return}for(let v of w)A(v.mesh,y);for(let v of x)for(let i of v.meshes)A(i,y)}}function p(){for(a.end();d.length;)d.pop().visible=!0}return{covered:f,begin:l,end:p}}function qp({world:e,camera:o,FLY:n,CTL:t,HORIZON:a,applyHorizon:r,doorButton:c,doors:s,dev:h=!1}){let d={position:o.position.clone(),turn:o.quaternion.clone()},m=o.position.clone(),f=()=>new Promise(C=>{let b=setTimeout(C,120);requestAnimationFrame(()=>setTimeout(()=>{clearTimeout(b),C()},0))}),u=null,A=null,l=!1,p=!1,g=null,I=null,w=null,x=null,E=0,y=document.createElement("style");y.textContent=".brush-in :is(.seat-chip, #fps, #hud) { display: none !important; }";let v={load:()=>import("./brush-HCVMGRN4.js"),onLeave:null,get ready(){return!!A},get active(){return l},get busy(){return l&&(p||A.shown<1)},get world(){return A},want(){let C=E;return u||=(async()=>{let[b,S,k]=await Promise.all([v.load(),import("./ui-WAS7EXHB.js"),e()]);w=S.createMark,x=b.arrival;let T=await b.createBrush(k,f);return await T.prepare(),C!==E?(T.dispose(),!1):(A=T,!0)})().catch(b=>(console.warn("the painted island stays shut",b),h&&(window.BRUSH_ERR=String(b?.stack||b)),C===E&&(u=null),!1))},enter(C={}){return A?i(C):v.want().then(b=>b&&i(C))},leave(){!l||p||(p=!0,A.close(),I?.away(),c().hide(),t.releaseMovement())},forget(){return l?!1:(E++,A?.dispose(),A=null,u=null,!0)},draw(C){A.draw(C),p&&A.shown<=0&&B()},near(){o.getWorldDirection(m),!p&&s().some(b=>{let S=b.x-o.position.x,k=b.z-o.position.z,T=Math.hypot(S,k);return T<4.5&&Math.abs(o.position.y-b.y)<3&&S*m.x+k*m.z>.35*T})?c().show("back to the room",v.leave):c().hide()}};function i({onGone:C=null,eye:b,look:S}){if(l)return!1;A.under(!!C),g=C,y.isConnected||document.head.append(y),d.scroll=document.body.classList.contains("scroll-in"),document.body.classList.remove("scroll-in"),document.body.classList.add("brush-in"),Object.assign(d,{yaw:n.yaw,pitch:n.pitch,ground:n.ground,on:n.on,hold:a.hold,near:o.near,fov:o.fov}),d.position.copy(o.position),d.turn.copy(o.quaternion),t.releaseMovement(),n.on=!0,n.ground=null,a.hold=1,o.near=1.5,o.fov=n.fov0,r();let k=x(o.aspect);return o.position.set(...b||k.eye),o.lookAt(...S||k.look),t.syncFromCamera(),A.shown=0,A.open(),p=!1,l=!0,I=w({onBack:v.leave}),c().hide(),!0}function B(){let C=g?A.veil():null,b=g;g=null,A.under(!1),l=p=!1,I?.dispose(),I=null,document.body.classList.remove("brush-in"),d.scroll&&document.body.classList.add("scroll-in"),t.releaseMovement(),c().hide(),n.on=d.on,n.ground=d.ground,a.hold=d.hold,o.near=d.near,o.fov=d.fov,r(),o.position.copy(d.position),n.yaw=d.yaw,n.pitch=d.pitch,o.quaternion.copy(d.turn),o.updateMatrixWorld(),b?.({veil:C}),v.onLeave?.()}return v}var B5="6.0.21",I5="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function Vp(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var Xp=typeof window>"u";function b5(e,o){if(!o)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),t=/Version\/(\d+)/.exec(e),a=n?parseInt(n[1],10):void 0,r=t?parseInt(t[1],10):void 0;return a!==void 0&&r!==void 0?a>=7&&r>a?r:a:a??r}var er=(()=>{if(Xp)return;let{userAgent:e,platform:o,maxTouchPoints:n}=window.navigator,t=/(iphone|ipod|ipad)/i.test(e),a=o==="iPad"||o==="MacIntel"&&n>0,r=/android/i.test(e),c=b5(e,t||a);return{isIpad:a,isMobile:r||t||a,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:c}})(),Kp=34962;function C5(e,o,n){if(!n)return[o];let t="801621810",a="8016218135",r="80162181161",c=er?.isIpad?[["a7",r,12],["a8",a,15],["a8x",a,15],["a9",a,15],["a9x",a,15],["a10",a,15],["a10x",a,15],["a12",t,15],["a12x",t,15],["a12z",t,15],["a14",t,15],["a15",t,15],["a16",t,15],["a17 pro",t,15],["m1",t,15],["m2",t,15],["m3",t,15],["m4",t,15],["m5",t,15]]:[["a7",r,12],["a8",a,12],["a9",a,15],["a10",a,15],["a11",t,15],["a12",t,15],["a13",t,15],["a14",t,15],["a15",t,15],["a16",t,15],["a17 pro",t,15],["a18",t,15],["a18 pro",t,15],["a19",t,15],["a19 pro",t,15]];if(!(er?.iOSVersion!==void 0&&er.iOSVersion>=14)){let s=R5(e);if(s==="80162181255")c=c.filter(([,,h])=>h>=14);else{let h=c.filter(([,d])=>d===s);h.length&&(c=h)}}return c=Q5(c,er?.iOSVersion,!!er?.isIpad),c.map(([s])=>`apple ${s} gpu`)}var S5=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function M5(e,o){let n=S5.findLast(t=>e>=t.minIOS);return n?o?n.ipad:n.iphone:0}function Q5(e,o,n){if(!o)return e;let t=M5(o,n);return t?e.filter(([a])=>{if(a.startsWith("m"))return!0;let r=/^a(\d+)/.exec(a);return r?parseInt(r[1],10)>=t:!0}):e}function R5(e){let o=e.createShader(35633),n=e.createShader(35632),t=e.createProgram();if(!(n&&o&&t))return;e.shaderSource(o,`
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
  `),e.compileShader(o),e.compileShader(n),e.attachShader(t,o),e.attachShader(t,n),e.linkProgram(t),e.detachShader(t,o),e.detachShader(t,n),e.deleteShader(o),e.deleteShader(n),e.useProgram(t);let a=e.createBuffer();e.bindBuffer(Kp,a),e.bufferData(Kp,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let r=e.getAttribLocation(t,"aPosition");e.vertexAttribPointer(r,3,5126,!1,0,0),e.enableVertexAttribArray(r),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let c=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,c),e.deleteProgram(t),e.deleteBuffer(a),c.join("")}function k5(e,o,n){return o==="apple gpu"?C5(e,o,n):[o]}function ii(e){"@babel/helpers - typeof";return ii=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(o){return typeof o}:function(o){return o&&typeof Symbol=="function"&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},ii(e)}function D5(e,o){if(ii(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var t=n.call(e,o||"default");if(ii(t)!="object")return t;throw TypeError("@@toPrimitive must return a primitive value.")}return(o==="string"?String:Number)(e)}function T5(e){var o=D5(e,"string");return ii(o)=="symbol"?o:o+""}function _5(e,o,n){return(o=T5(o))in e?Object.defineProperty(e,o,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[o]=n,e}var Yp=class extends Error{constructor(...e){super(...e),_5(this,"name","OutdatedBenchmarksError")}};function z5(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var tA=[],jp=[];function L5(e,o){if(e===o)return 0;let n=e;e.length>o.length&&(e=o,o=n);let t=e.length,a=o.length;for(;t>0&&e.charCodeAt(t-1)===o.charCodeAt(a-1);)t--,a--;let r=0;for(;r<t&&e.charCodeAt(r)===o.charCodeAt(r);)r++;if(t-=r,a-=r,t===0)return a;let c,s=0,h,d,m=0,f=0;for(;m<t;)jp[m]=e.charCodeAt(r+m),tA[m]=++m;for(;f<a;)for(c=o.charCodeAt(r+f),h=f++,s=f,m=0;m<t;m++)d=c===jp[m]?h:h+1,h=tA[m],s=tA[m]=h>s?d>s?s+1:d:d>h?h+1:d;return s}function F5(e){return e.split(/[.,()[\]/\s]/g).sort().filter((o,n,t)=>n===0||o!==t[n-1]).join(" ")}function H5(e,o=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:o,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function N5(e){return e!=null}var $p=async({mobileTiers:e=[0,15,30,60],desktopTiers:o=[0,15,30,60],override:n={},glContext:t,failIfMajorPerformanceCaveat:a=!1,benchmarksURL:r=`https://unpkg.com/@pmndrs/detect-gpu@${B5}/dist/benchmarks`}={})=>{let c={},s=!1;if(Xp)return{tier:0,type:"SSR"};let{isIpad:h=!!er?.isIpad,isMobile:d=!!er?.isMobile,screenSize:m=window.screen,loadBenchmarks:f=async v=>{let[i,...B]=await fetch(`${r}/${v}`).then(C=>C.json());if(parseInt(i.split(".")[0],10)<4)throw new Yp("Detect GPU benchmark data is out of date. Please update to version 4x");return B}}=n,{renderer:u}=n,A=v=>{let i=d?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let B of i)if(v.includes(B))return B};async function l(v){let i=A(v);if(!i)return;let B=`${d?"m":"d"}-${i}${h?"-ipad":""}.json`,C=c[B]=c[B]??f(B),b;try{b=await C}catch(K){if(K instanceof Yp)throw K;s=!0;return}let S=z5(v),k=b.filter(([,K])=>K===S);k.length||(k=b.filter(([K])=>K.includes(v)));let T=k.length;if(T===0)return;let _=F5(v),[R,,,,Q]=T>1?k.map(K=>[K,L5(_,K[2])]).sort(([,K],[,re])=>K-re)[0][0]:k[0],D=Number.MAX_VALUE,M,{devicePixelRatio:z}=window,H=m.width*z*m.height*z;for(let K of Q){let[re,O]=K,J=re*O,ee=Math.abs(H-J);ee<D&&(D=ee,M=K)}if(!M)return;let[,,W,$]=M;return[D,W,R,$]}let p=(v,i,B,C,b)=>({device:b,fps:C,gpu:B,isMobile:d,tier:v,type:i}),g,I="";if(u)u=Vp(u),g=[u];else{let v=t||H5(er?.isSafari12,a);if(!v)return p(0,"WEBGL_UNSUPPORTED");let i=er?.isFirefox?null:v.getExtension("WEBGL_debug_renderer_info");if(u=i?v.getParameter(i.UNMASKED_RENDERER_WEBGL):v.getParameter(v.RENDERER),!u)return p(1,"FALLBACK");I=u,u=Vp(u),g=k5(v,u,d)}if(!d&&u==="apple gpu")return p(Jp(60,o),"BENCHMARK","apple m-series",60);let w=(await Promise.all(g.map(l))).filter(N5).sort(([v=Number.MAX_VALUE,i],[B=Number.MAX_VALUE,C])=>v===B?i-C:v-B);if(!w.length){let v=u.replace(/,/g,""),i=I5.find(B=>v.includes(B));return i?p(0,"BLOCKLISTED",i):s?p(1,"BENCHMARK_FETCH_FAILED",`${u} (${I})`):p(1,"FALLBACK",`${u} (${I})`)}let[,x,E,y]=w[0];return x===-1?p(0,"BLOCKLISTED",E,x,y):p(Jp(x,d?e:o),"BENCHMARK",E,x,y)};function Jp(e,o){for(let n=o.length-1;n>=0;n--)if(e>=o[n])return n;return 0}var oA=5e4,Zp=e=>e.isInterleavedBufferAttribute?e.data:e,nA=e=>{let o=e.getWorldScale(new te);return Math.max(o.x,o.y,o.z)||1};function e2(e,o){let n=new Set;for(let a of o){for(let r of Object.values(a.geometry.attributes))n.add(Zp(r));a.geometry.index&&n.add(a.geometry.index)}let t=[];return e.traverse(a=>{a.isMesh&&a.geometry&&Object.values(a.geometry.attributes).some(r=>n.has(Zp(r)))&&t.push(a)}),t}function t2(e,o,{workerUrl:n,ratio:t=.2,error:a=.03,far:r=null,farOnly:c=[],keep:s=new Set}){return new Promise((h,d)=>{let m;try{m=new Worker(n,{type:"module"})}catch(g){d(g);return}let f=[],u=performance.now(),A=0,l=(g,I,w,x)=>{let E=g.geometry,y=E.index,v=E.attributes.position;if(!y||!y.array||!v||E.groups.length)return;let i=v.count,B=new Float32Array(i*3);for(let b=0;b<i;b++)B[b*3]=v.getX(b),B[b*3+1]=v.getY(b),B[b*3+2]=v.getZ(b);let C=new Uint32Array(y.array);f.push({id:A,o:g,level:I,before:C.length/3,n:i}),m.postMessage({id:A++,index:C,positions:B,target:Math.max(3,Math.floor(C.length*w/3)*3),error:x/nA(g),lock:I==="near"},[C.buffer,B.buffer])};for(let g of e)l(g,"near",g.userData.lightenRatio||t,g.userData.lightenError||a),r&&l(g,"far",r.ratio,r.error);if(r)for(let g of c)l(g,"far",r.ratio,r.error);if(!f.length){m.terminate(),h([]);return}let p=new Map;m.onerror=g=>{m.terminate(),d(g.error||new Error(g.message))},m.onmessage=({data:{id:g,index:I}})=>{if(p.set(g,I),p.size<f.length)return;m.terminate();for(let E of o)E.geometry.dispose();let w=new Map;for(let E of f){let y=p.get(E.id),v=new Me(E.n<=65536?new Uint16Array(y):y,1),i=E.o.userData.lod||(E.o.userData.lod={near:E.o.geometry.index,far:null,on:"near"});E.level==="near"?(E.o.geometry.setIndex(v),i.near=v):i.far=v;let B=w.get(E.o)||w.set(E.o,[E.o.name,E.before,E.before,E.before]).get(E.o);B[E.level==="near"?2:3]=y.length/3}for(let E of o)s.has(E.geometry)||ba(E,new Set);let x=[...w.values()];x.forEach(E=>E.push(Math.round(performance.now()-u))),h(x)}})}function o2(e){return e.filter(o=>o.geometry.index&&o.geometry.index.array&&o.geometry.attributes.position&&!o.geometry.groups.length).map(o=>{let n=o.geometry.attributes.position,t=n.count,a=new Float32Array(t*3);for(let r=0;r<t;r++)a[r*3]=n.getX(r),a[r*3+1]=n.getY(r),a[r*3+2]=n.getZ(r);return{o,positions:a,index:new Uint32Array(o.geometry.index.array),n:t,scale:nA(o)}})}function n2(e,{workerUrl:o,ratio:n=.04,error:t=.4,fine:a=null}){return new Promise((r,c)=>{let s;try{s=new Worker(o,{type:"module"})}catch(u){c(u);return}let h=performance.now(),d=new Map,m=[];for(let u of e)if(u.before=u.index.length/3,m.push({j:u,ratio:n,error:t}),a)for(let A of a.errors)m.push({j:u,ratio:0,error:A,fine:!0});let f=m.length;if(!f){s.terminate(),r([]);return}s.onerror=u=>{s.terminate(),c(u.error||new Error(u.message))},s.onmessage=({data:{id:u,index:A}})=>{let{j:l,error:p,fine:g}=m[u],I=new Me(l.n<=65536?new Uint16Array(A):A,1),w=d.get(l)||d.set(l,[l.o.name,l.before,0]).get(l),x=l.o.userData.lod||(l.o.userData.lod={near:l.o.geometry.index,far:null,on:"near"});if(g?((w.fine||={})[p]=A.length/3,A.length<x.near.count/2&&((x.fine||=[]).push({error:p,index:I}),x.fine.sort((E,y)=>E.error-y.error))):(x.far=I,w[2]=A.length/3),--f===0){if(s.terminate(),a)for(let{o:y}of e){let{near:v,fine:i}=y.userData.lod;i&&G5(y,a.moving.includes(y)?i.at(-1).index:v)}let E=[...d.values()];E.forEach(y=>y.push(Math.round(performance.now()-h))),r(E)}},m.forEach(({j:u,ratio:A,error:l},p)=>{let g=m[p+1]?.j!==u,I=g?u.index:u.index.slice(),w=g?u.positions:u.positions.slice();s.postMessage({id:p,index:I,positions:w,target:Math.max(3,Math.floor(u.before*A)*3),error:l/u.scale,lock:!1},[I.buffer,w.buffer]),g&&(u.index=u.positions=null)})})}var P5=e=>{let o=e.getWorldScale(new te),n=Math.max(o.x,o.y,o.z);return n/Math.min(o.x,o.y,o.z)<1.01?null:o.toArray().map(t=>t/n)};function rA(e){return e.filter(o=>(o.userData.lod?.near||o.geometry.index)?.array&&o.geometry.attributes.position&&!o.geometry.groups.length).map(o=>{let n=o.geometry,t=n.attributes.position.count,a=r=>{let c=new Float32Array(t*r.itemSize);for(let s=0,h=0;s<t;s++)for(let d=0;d<r.itemSize;d++)c[h++]=r.getComponent(s,d);return c};return{o,n:t,index:new Uint32Array((o.userData.lod?.near||n.index).array),positions:a(n.attributes.position),scale:nA(o),stretch:P5(o),attributes:Object.keys(n.attributes).filter(r=>r!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(r)).map(r=>({name:r,size:n.attributes[r].itemSize,array:a(n.attributes[r])}))}})}function aA(e,o=3e3,n=()=>!1){let t=new Map,a=[];return e.traverse(r=>{r.isMesh&&t.set(r.geometry,(t.get(r.geometry)||0)+1)}),e.traverse(r=>{let c=r.geometry;!r.isMesh||!r.frustumCulled||/grass/.test(r.name)||r.isSkinnedMesh||r.isInstancedMesh||r.isBatchedMesh||c.isInstancedBufferGeometry||Array.isArray(r.material)||!c.index||(r.userData.lod?.near||c.index).count<o*3||c.groups.length||c.morphAttributes.position||c.drawRange.start||c.drawRange.count!==1/0||r.onBeforeRender!==pa.prototype.onBeforeRender||t.get(c)>1||c.userData.dynamic||r.userData.dynamic||r.userData.lod?.fine||Object.values(c.attributes).some(s=>s.isInstancedBufferAttribute||s.usage===ha)||n(r)||a.push(r)}),a}function r2(e,{workerUrl:o,errors:n=[.003,.006,.01,.02],each:t=()=>{}}){return new Promise((a,r)=>{if(!e.length){a([]);return}let c;try{c=new Worker(o,{type:"module"})}catch(f){r(f);return}let s=[],h=performance.now(),d=0,m=()=>{let{o:f,index:u,positions:A,attributes:l,scale:p,stretch:g}=e[d];c.postMessage({mesh:{index:u,positions:A,attributes:l,scale:p,stretch:g,errors:n,keep:f.userData.keepThin??.5}})};c.onerror=f=>{c.terminate(),r(f.error||new Error(f.message))},c.onmessage=({data:f})=>{let u=e[d],A=u.o.userData.lod||={near:u.o.geometry.index,far:null,on:"near"},l=A.near.count,p=[u.o.name,u.index.length/3,l/3];f.forEach((g,I)=>{g.length>l/1.5||(l=g.length,p.push(l/3),(A.fine||=[]).push({error:n[I],index:new Me(u.n<=65536?new Uint16Array(g):g,1)}))}),s.push(p),t(u),u.index=u.positions=u.attributes=null,++d<e.length?m():(c.terminate(),s.ms=Math.round(performance.now()-h),a(s))},m()})}function G5(e,o){let n=null;e.userData.castIndex=o,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(o)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function ta({at:e=80,back:o=65}){let n=[],t=new te,a=new te;function r(u){u.geometry.boundingSphere||u.geometry.computeBoundingSphere(),n.push(u)}let c=!1;function s(u){c=!1;for(let A of n){let l=A.userData.lod;if(!l||!l.far)continue;t.copy(A.geometry.boundingSphere.center).applyMatrix4(A.matrixWorld),A.getWorldScale(a);let p=t.distanceTo(u.position)-A.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z);l.on==="near"&&p>e?(A.geometry.setIndex(l.far),l.on="far",c=!0):l.on==="far"&&p<o&&(A.geometry.setIndex(l.near),l.on="near",c=!0)}}function h(u){return s(u),c}function d(){for(let u of n){let A=u.userData.lod;A&&A.far&&A.on==="near"&&u.geometry.setIndex(A.far)}}function m(){for(let u of n){let A=u.userData.lod;if(A&&A.far&&A.on==="near"){let l=A.drawn||A.near;u.geometry.index!==l&&u.geometry.setIndex(l)}}}function f(u,A,l=1/3){for(let p of n){let g=p.userData.lod;if(!g.fine)continue;t.copy(p.geometry.boundingSphere.center).applyMatrix4(p.matrixWorld),p.getWorldScale(a);let I=t.distanceTo(u.position)-p.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z),w=g.on==="far"?g.far:g.near;for(let{error:x,index:E}of g.fine)E.count<w.count&&I>(g.drawn===E?.9:1)*x*A/l&&(w=E);g.drawn=w,p.geometry.index!==w&&p.geometry.setIndex(w)}}return{add:r,update:h,meshes:n,mirror:d,main:m,eye:f}}var ar=typeof WebAssembly=="object"&&gc.supported,jo=ar?gc:_o;ar||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var Jo="v806",EA="v797",v2,O5=new Promise(e=>{v2=e}),et=new URLSearchParams(location.search).has("dev");et&&document.body.classList.add("dev");var x2=Promise.resolve(uh).then(hu),Ne=new URLSearchParams(location.search),sr=matchMedia("(hover: none) and (pointer: coarse)").matches,ft={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=ft;ft.slim=g1;var Re=(()=>{try{return new df({powerPreference:sr?"high-performance":"default",antialias:Ne.has("aa"),preserveDrawingBuffer:Ne.has("capture")})}catch(e){throw Xn("This browser could not start WebGL 2 for the island."),e}})();Re.debug.checkShaderErrors=et;var{WORLD_URL:y2,GLB_URL:w2,GLB_ABS:AA,GLB_BYTES:i2,MEADOW_URL:W5,MEADOW_ABS:E2,MEADOW_SOURCE:BA,MEADOW_REST_URL:U5,MEADOW_REST_ABS:B2}=N1(Ne,et,sr&&ar);window.WORLD_URL=y2;sr&&Jl(Re,4);kf(Re,{size:sr?512:1024});var ic=Gp({onReport:hh,onEnd:()=>{pn.readyAt||(pn.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),m0?1800:300)}}),q5=performance.now(),I2=(async()=>{let e=m0?await mh(AA,Jo,i2):null;return Ni({url:w2,abs:AA,blob:e,size:i2,cache:!y2&&!et&&!e?"background":!1},(o,n)=>$t({type:"progress",loaded:o,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),Xn("The island could not load."),null));Am(Re);Re.shadowMap.enabled=!0;Re.shadowMap.type=FA;var rr=!sr&&!Ne.get("tier")&&!Ne.has("capture")?await $p({glContext:Re.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,IA=!!(rr&&rr.type==="BENCHMARK"&&rr.tier<=1),V5=IA||!ar;ar||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");rr&&console.info(`gpu: ${rr.gpu||"?"} rank ${rr.tier} (${rr.type})${rr.fps?" (~"+rr.fps+" fps in the table)":""}${IA?" - the light tier":""}`);var b2=!1,vn=mp({renderer:Re,q:Ne,touchFirst:sr,dev:et,knobs:ft,mirrorTarget:()=>$o&&$o.getRenderTarget(),onDprChange:()=>{b2&&wo.resize()},light:V5,hooks:{samples:e=>{let o=wo.samples;return wo.setSamples(e),o},kuwHalf:e=>{let o=wo.kuwaharaHalf;return wo.setKuwaharaHalf(e),o},bladeNear:e=>{let o=rc.value;return rc.value=e,Ic({near:e,far:kA.value,from:hi.value.x,to:hi.value.y,feet:DA.value}),o}}}),Ie=vn.memory,pn=vn.TIER;Ie&&Jl(Re,4);window.TIER=pn;window.applyDpr=vn.applyDpr;Object.assign(Re.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});Re.setDrawingBufferSize(innerWidth,innerHeight,vn.fitDpr(vn.dpr));addEventListener("resize",vn.requestResize);Re.toneMapping=UA;Re.outputColorSpace=bo;document.getElementById("app").appendChild(Re.domElement);var ke=new ga;Ne.has("noorder")||M1(qe,Re,ke);var fA=null,fo=Xh(),C2=e=>{let o=window.HOUSE_WALK;return o?.ajar?o.windows?.glass(e)||null:ui?.from(e.position)?ui:null},K5=Gh(ke,sn,ft,C2,()=>mA,fo,e=>ft.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>fA?.from(e.position)?fA:null);ke.background=new rt("#8b95ab");ke.fog=new hf("#98a0b2",900,3400);var S2={value:null},gi={value:new te(.84,.242,.485).normalize()},bA={value:1},la=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+Jo)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);return du(await e.arrayBuffer())}).catch(e=>{throw Xn("The island could not load."),e});fA=em(la.island);var is={...la.profile,originalGround:la.ground},so=n1?r1(la.island,.02,{trunk:ys}):null,M2=is.offsets[de.nodes.house],_e={state:"idle",pending:!1,door:null,load:()=>{}},Kt={value:1};for(let e of Object.values(h0.views))for(let o of["eye","target"])e[o][1]+=M2;var ca=[],cc={value:new If().load("./interior-warm.webp?v="+EA)};Ie&&(cc.value.userData.halved=!0);ca.push(cc.value);cc.value.colorSpace=bo;var fs=Ne.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,Y5=!Ie&&(!fs||et||Ne.has("capture")),gn=Ff({scene:ke,build:EA,phone:Ie&&!(et&&Ne.get("phonesky")==="0"),visibleSun:gi,visibleSunOn:bA,billow:Y5,still:fs,halve:e=>{Ie?Hi(e,1024):et&&Ne.get("sky")==="half"&&Hi(e,1024)}});ca.push(gn.panoTex);gn.billowTex&&ca.push(gn.billowTex);S2.value=gn.panoTex;window.SKY=gn;var Q2=zp({canvas:Re.domElement}),{camera:Ce,controls:CA,heroFov:R2,HORIZON:lc,applyHorizon:vi,LOOKAT:SA,setCamMode:k2,restoreHero:MA,restoreDefault:D2}=Q2,QA=e=>(...o)=>(Zo.release(),e(...o));window.LOOKAT=QA(SA);window.restoreHero=QA(MA);window.restoreDefault=QA(D2);var{COLLIDE:Dn,groundY:Ft,registerBox:c2,registerLine:j5,buildGroundGrid:J5,collideCamera:T2}=dp({camera:Ce,grid:la.island}),oc=bm({groundY:Ft});window.COLLIDE=Dn;window.groundY=Ft;var Xo=hp({camera:Ce,controls:CA,groundY:Ft,locked:()=>_e.pending,canvas:Re.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),turnEl:document.getElementById("turn"),collideCamera:e=>{Zo.holds()||T2(e)},fov0:R2(innerWidth/innerHeight),touchFirst:sr,onHeroKey:()=>{Zo.release(),MA()}});Q2.bindFly(Xo);var{FLY:Eo,MOVE:uA,fly:dA,walk:_2}=Xo;await new Promise(e=>setTimeout(e,0));var sa=ku({scene:ke,camera:Ce,groundY:Ft,still:fs,lightTier:Ie,wind:()=>Yt.gust.value});window.LIFE=sa;await new Promise(e=>setTimeout(e,0));var z2=[],nc=null,sA=(e,...o)=>{nc?nc[e](...o):z2.push([e,o])},X5=()=>import("./songbird-M4JRDT4B.js").then(async({createSongbird:e})=>{let o=e({scene:ke,camera:Ce,groundY:Ft,obstacles:Dn,still:Ne.has("capture"),calm:fs&&!Ne.has("capture"),sunward:gi,visitor:()=>({seated:Zo.state==="seated"||Ut?.seated,indoors:!!window.HOUSE_WALK?.walking,free:ic.state==="done"}),hour:()=>Tr?.on&&Tr.turn>.21&&Tr.turn<.75?1:0});for(let[n,t]of z2)o[n](...t);o.root.visible=o.shade.visible=!1;for(let n of[o.root,o.shade])await Re.compileAsync(n,Ce,ke);window.SONGBIRD=nc=o}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=uA;var Zo=Wp({camera:Ce,canvas:Re.domElement,FLY:Eo,groundY:Ft,trunk:()=>Dn.trunk,moving:()=>Xo.KEYS.w||Xo.KEYS.a||Xo.KEYS.s||Xo.KEYS.d||!!(uA.f||uA.r),enabled:()=>ic.state==="done"&&Eo.on&&!_e.pending&&!Dr.active,lens:(e,o,n)=>{lc.hold=1-e,Ce.near=1.5+(n-1.5)*Math.min(1,e*2.4),Ce.fov=Eo.fov0+(o-Eo.fov0)*e,vi()},onChange:e=>{document.body.classList.toggle("seated",e),$5(e)}});et&&(window.OPENING=ic,window.SEAT=Zo);var Tr=null,l2=null;function $5(e){if(Tr)return Tr.sit(e);!e||!cs||(l2||=import("./hours-DY4LN4WB.js").then(({createHours:o})=>{let n=[];return ke.traverse(t=>{t.material?.name?.startsWith(de.prefixes.houseWindow)&&t.geometry.attributes.position.count===4&&n.push(t)}),o({renderer:Re,scene:ke,camera:Ce,sky:gn,sea:$o,sun:ia,oilSun:Mt,shadow:dt,post:wo,seat:Zo,groundY:Ft,panes:n,canvas:Re.domElement,life:sa,phone:Ie,touch:sr,still:fs})}).then(o=>{Tr=o,et&&(window.HOURS=o),o.sit(Zo.state==="in"||Zo.state==="seated")}).catch(o=>{l2=null,console.warn("the hours did not load",o)}))}var Dr=window.BRUSH=qp({camera:Ce,FLY:Eo,CTL:Xo,HORIZON:lc,applyHorizon:vi,doorButton:ur,doors:()=>_e.doors||[],dev:et,world:async()=>{let e=null;return ke.traverse(o=>{o.isMesh&&o.material?.name===de.materials.ground&&(e||=o)}),{renderer:Re,scene:ke,camera:Ce,post:wo,sky:gn,names:de,home:ke.getObjectByName(de.nodes.house),island:e,ground:so.uniforms,groundY:Ft,crown:await F2,decoder:jo,sea:$o,phone:Ie,still:fs,tree:ys}}}),ns=[],fi=[],yo=[],hA,mA=[],ui=null,W0=null,Rr=ta({at:38,back:32}),X0=ta({at:54,back:51}),$0=ta(Ie?{at:45,back:40}:{at:90,back:80}),Rn=Ie&&ar&&!Ne.has("fulldetail")?[]:null,ci=Ie&&ar&&!Ne.has("fulldetail"),ra=!Ie&&ar&&!(et&&Ne.get("mirrorlod")==="0")?[]:null,Z5=[.003,.01],pA=ra?ta({at:1/0,back:-1/0}):null,RA=Ie&&!Ne.has("fullmeadow"),Yo=[],$o=null,cs=null,L2=Ji(2.45,is),{WIND:Yt,Wind:ls,Grass:eo,Cloth:ut}=Pp({islandTop:L2,clothWorkerUrl:new URL("./cloth-worker.js?v="+Jo,import.meta.url).href,syncCloth:Ne.has("syncCloth"),field:Ie?[96,48]:[160,80]}),{Tree:to,TREE_VOLUME:U0,LEAF_CUTOUT:A2,BARK_DECL:ey,BARK_GIRTH:ty,bleedLeafAtlas:oy}=Sp({wind:()=>ls,collide:Dn}),F2=fetch("./crown.bin?v="+Jo).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),ny=fetch("./tree-foot.bin?v="+Jo).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),ry={value:new rt(.269,.1863,.1262)},f2=null,tr=null,As=sm(Ie?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),kA={value:Ie?.06:.25},hi={value:new Se(Ie?6:5,Ie?60:38)},rc={value:Ie?.25:1},H2={value:Ie?2.04:1e3},DA={value:Ie?.26:0};Ic({near:rc.value,far:kA.value,from:hi.value.x,to:hi.value.y,feet:DA.value});var TA=m1[Ie?"phone":"desk"],N2={value:new Se(...TA.bare)},P2={value:new zt(...TA.kin)};Bc(TA.bare);et&&(window.NEARGRASS={BARE:N2,KIN:P2,setBare:Bc});var Z0=Ie?im({near:.6,far:.3,from:40,to:90}):null,or=Ie?ta({at:80,back:65}):null,gA=Ie?ta({at:1/0,back:-1/0}):null,li=null;window.CROWN=tr;var kr={level:{value:.02}};Qh(x2,kr.level);var q0=new mt,Mt=gi,dt={map:{value:null},matrix:{value:new Oe},size:{value:new Se(2048,2048)},on:{value:0},lite:{value:Ie&&!Ne.has("fulldetail")&&!(et&&Ne.get("shlite")==="0")?1:0}},G2={value:0},ac={value:1},_A={value:Ie?.35:.25},mi={c:{value:new te},h:{value:new te(1,1,1)}},zA=Im(Re,mi,{pairs:Ie?7:10,reach:Ie?4.2:5.4,points:Ie,sync:Ne.has("capture")});St.on=!1;var rs=null;et&&(window.SWARD_AT=zA);var mn={c:{value:new zt(0,0,1,0)},half:{value:new Se(0,0)},hc:{value:new zt(0,0,1,0)},hh:{value:new Se(0,0)}};function ay(e,o){let n=[.6436,-.7654],t=[-.7654,-.6436],a=e.x+1.75,r=e.z+4.387,c=a*n[0]+r*n[1],s=a*t[0]+r*t[1],h=o.max.y-o.min.y,d=Math.min(1,Math.max(0,(e.y-o.min.y)/h)),m=(x,E,y)=>{let v=Math.min(1,Math.max(0,(y-x)/(E-x)));return v*v*(3-2*v)},f=c/6.87,u=s/4.63,A=x=>Math.min(1.2,Math.max(-1.2,x)),l=-.16*(1-f*f)*m(.45,1,d)+.045*Math.sin(f*5.1+1.3)*m(.4,.62,d),p=.055*d*(.6+.4*Math.sin(f*2.3+.7))*A(u),g=.04*d*(.6+.4*Math.sin(u*2.9+2.1))*A(f),I=t[0]*p+n[0]*g+.018*Math.sin(e.y*1.7+c*.9)*d,w=t[1]*p+n[1]*g+.018*Math.sin(e.y*1.3+s*1.1)*d;return new te(I,l,w)}var sy={value:Cr.points.slice(0,-1).map((e,o)=>new zt(...e,...Cr.points[o+1]))},iy=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${Ls}
  ${A0}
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
  const float ISLAND_TOP = ${L2.toFixed(2)};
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
`,u2=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,cy=`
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
  #endif`,ly=`
  { float near_=1.-smoothstep(24.,58.,length(cameraPosition.xz-vEntryRest)); vDeep=vec3(1.);
  if(near_>0.){ vec2 q=vEntryRest; float hill=sceneTurfHill(q), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vec3(1.),mix(vec3(.38,.51,.58),mix(vec3(.92,.96,.97),vec3(1.10,1.11,1.03),hill),open_),near_${Ie?"*mix(.22,1.,smoothstep(8.,22.,length(cameraPosition.xz-vEntryRest)))":""}); } }`,Ay="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function oa(e,o,n=!1,t=[1,1,1],a=!1,r=!1,c=!1,s=null){let[h,d,m]=t.map(f=>f.toFixed(4));e.onBeforeCompile=f=>{(o==="blade"||o==="tree")&&(f.uniforms.uGardenBrush=rn()),f.uniforms.uWt=Yt.t,o==="blade"&&(f.uniforms.uWindMean=Yt.spd,f.uniforms.uGustDir=Yt.gust,f.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+f.vertexShader),o==="tree"&&s&&Object.assign(f.uniforms,s),f.uniforms.uMirror=G2,f.uniforms.uLod=ac,f.uniforms.uLodFar=kA,f.uniforms.uLodNear=rc,f.uniforms.uLodFeet=DA,f.uniforms.uLodRamp=hi,f.uniforms.uWidenMax=H2,f.uniforms.uBare=N2,f.uniforms.uKin=P2,f.uniforms.uMirrorKeep=_A,f.uniforms.uMirrorScale=v1,f.uniforms.uStepC=mn.c,f.uniforms.uStepHalf=mn.half,f.uniforms.uHouseC=mn.hc,f.uniforms.uHouseHalf=mn.hh,so&&(o==="blade"||o==="petal")&&(Object.assign(f.uniforms,so.uniforms),f.vertexShader=pr+Ln+(o==="blade"?Ti:"")+f.vertexShader,f.fragmentShader=pr+Ln+f.fragmentShader),o==="tree"&&(f.vertexShader=f.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),o==="tree"&&n&&(f.vertexShader=rd+f.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),o==="tree"&&(f.vertexShader=Du+f.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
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
`+f.vertexShader),o==="blade"&&r&&c?(f.vertexShader=`#define HAS_ROOT
#define ROOT_REL
#ifndef SWARD
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#endif
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+f.vertexShader,f.uniforms.uRootC=mi.c,f.uniforms.uRootH=mi.h,f.vertexShader=f.vertexShader.replace("attribute float _height;",`#ifndef SWARD
attribute vec4 _height4;
#endif
#define _height (_height4.x)`).replace("#include <color_vertex>",`#ifdef SWARD
 swardPoint();
 vColor = swTint;
#else
#include <color_vertex>
#endif`),f.vertexShader=`#define SWARD_SCALE vec3(${h}, ${d}, ${m})
`+Em+f.vertexShader,f.uniforms.uSward=St.uniform):o==="blade"&&r&&(f.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+f.vertexShader),f.uniforms.uGrassLean=eo.uLean,f.uniforms.uGrassFlut=eo.uFlut,f.uniforms.uGrassTex=eo.uTex,f.uniforms.uGrassMin=eo.uMin,f.uniforms.uGrassSize=eo.uSize,f.uniforms.uTrunk=to.uTrunk,f.uniforms.uBranch=to.uBranch,o==="tree"&&(f.uniforms.uGustDir=Yt.gust),f.uniforms.uTreeBase=to.uBase,f.uniforms.uTreeH=to.uHeight,f.uniforms.uFlutter=to.uFlutter,f.uniforms.uTreeC=to.uCentre,f.uniforms.uTreeW=to.uWidth,f.uniforms.uLeafScale=As.uniforms.uLeafScale,f.uniforms.uShMatrix=dt.matrix,f.uniforms.uShMap=dt.map,f.uniforms.uShSize=dt.size,f.uniforms.uShOn=dt.on,f.uniforms.uShLite=dt.lite,(o==="blade"||o==="petal")&&(Object.assign(f.uniforms,oc.uniforms),f.vertexShader=`#define HAS_PART
`+S0()+f.vertexShader),o==="blade"&&(f.uniforms.uBladeSun=Mt,f.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+u2+Fs+f.vertexShader,f.fragmentShader=u2+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+f.fragmentShader),o!=="tree"&&(f.uniforms.uRearEntry=sy,f.uniforms.uRearEntryBounds={value:new zt(Math.min(...Cr.points.map(u=>u[0]))-.6,Math.min(...Cr.points.map(u=>u[1]))-.6,Math.max(...Cr.points.map(u=>u[0]))+.6,Math.max(...Cr.points.map(u=>u[1]))+.6)},f.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${o==="petal"&&so?`
        #ifdef LOOK_GROUND
        vec2 rootDelta=vEntryRest-uTreeFoot;
        if(dot(rootDelta,rootDelta)<2.62) discard;
        if(groundMask(vEntryRest).r>.004 && footTraffic(vEntryRest).g>.128) discard;
        #endif
        #ifdef LOOK_LAWN


        if(fract(sin(dot(floor(vEntryRest*8.),vec2(12.99,78.23)))*43758.55) < .64*smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest))) discard;
        #endif
        `:""}
        ${o==="petal"?`${W1}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),f.fragmentShader=go+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${cy}
         diffuseColor.rgb*=vDeep;
         ${Ay}
         `:""} {
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${o==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb, length(cameraPosition.xz - vEntryRest));":""} }`)),f.vertexShader=iy+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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
        bladeWidth*=(.773+.099*pasture);
        { float kin=smoothstep(uKin.z,uKin.w,length(cameraPosition.xz-_root)); gk*=mix(uKin.x,1.,kin); bladeWidth*=mix(uKin.y,1.,kin); }

        if(_root3.y<.135){ float off_=length(cameraPosition.xz-_root); if(off_<16.) gk*=mix(smoothstep(.02,.30,turfRim(_root,_root3.y,.5)),1.,smoothstep(9.,16.,off_)); }
        transformed *= gk < .02 ? vec3(0.) : vec3(bladeWidth,gk,bladeWidth);
        #endif
        // STATION_ROOT_SCALE
        #ifdef BLADE_NEAR

        vBladeAlong=length(transformed*vec3(${h}, ${d}, ${m}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${d};
        #endif
        transformed += _root3 / vec3(${h}, ${d}, ${m});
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
                   transformed+=right*(sign(uv.x-.5)*halfWidth)/vec3(${h},${d},${m});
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
                 ${o==="blade"?ly:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${Ec[0].toFixed(1)}, ${Ec[1].toFixed(1)}, lodDist)), uLod);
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


                 float grow = uMirror < .5 || fade>0. ? smoothstep(0., max(.0001,min(fade,${Ie?".36":".18"}*keep)), keep-r1) : 1.;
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
                 #ifdef ROOT_REL
                 ${Bm}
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
      }`)},(o==="blade"||o==="petal"&&r)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}function fy(e,o,n){let t=e.geometry,a=t.attributes._height,r=t.attributes.position;if(a&&!t.userData.bladeRestBaked){let s=e.matrixWorld.elements,h=r.count,d=[];for(let p=0;p<8;p++){let g=o[p],I=o[p+1];d.push(g&&I?[g[0],g[1],I[0],I[1]]:[0,0,0,0])}let m=(p,g,I)=>{let w=Math.min(Math.max((I-p)/(g-p),0),1);return w*w*(3-2*w)},f=1/n.y,u=performance.now(),A=r.array,l=a.array;for(let p=0;p<h;p++){let g=A[p*3],I=A[p*3+1],w=A[p*3+2],x=s[0]*g+s[4]*I+s[8]*w+s[12],E=s[2]*g+s[6]*I+s[10]*w+s[14],y=Math.min(Math.max(l[p],0),1),v=1e3;for(let[Q,D,M,z]of d){let H=M-Q,W=z-D,$=Math.min(Math.max(((x-Q)*H+(E-D)*W)/Math.max(H*H+W*W,1e-5),0),1),K=x-(Q+$*H),re=E-(D+$*W);v=Math.min(v,Math.hypot(K,re))}let i=1-m(.3,1.05,v),B=y*.72*.78*i;y*=1-.78*i;let C=x+1.75014,b=E+4.38657,S=C*.6436-b*.7654,k=-C*.7654-b*.6436,T=Math.max(Math.abs(S)-6.45,0),_=Math.max(Math.abs(k)-4.26,0),R=1-m(.25,2.4,Math.hypot(T,_));B+=y*.72*.43*R,y*=1-.43*R,A[p*3+1]=I-B*f,l[p]=y}r.needsUpdate=!0,a.needsUpdate=!0,t.userData.bladeRestBaked=!0,console.info(`blades: rest-pose corridor + foundation baked into ${h} verts in ${(performance.now()-u).toFixed(0)} ms`)}for(let s of["normal","uv","_flower_flex"])t.attributes[s]&&t.deleteAttribute(s);let c=t.attributes.color;if(c&&c.array instanceof Float32Array){let s=new Uint8Array(c.count*c.itemSize);for(let h=0;h<s.length;h++)s[h]=Math.round(Math.min(Math.max(c.array[h],0),1)*255);t.setAttribute("color",new Me(s,c.itemSize,!0))}}function uy(e){let o=e.geometry.userData.bladeChunks,n=e.geometry.index;if(!o||o.length<2||!n)return[e];let t=e.geometry,a=t.attributes.position,r=n.array,c=new te,s=o.map(d=>{let m=new ct;for(let[u,A]of Object.entries(t.attributes))m.setAttribute(u,A);m.setIndex(new Me(r.subarray(d.start,d.start+d.count),1));let f=new mt;if(t.userData.meadowRepack&&d.min&&d.max)f.min.set(...d.min).divide(e.scale),f.max.set(...d.max).divide(e.scale);else for(let u=d.start;u<d.start+d.count;u++)f.expandByPoint(c.fromBufferAttribute(a,r[u]));return m.boundingBox=f,m.boundingSphere=f.getBoundingSphere(new io),m.userData=t.userData,m});e.geometry=s[0],t.setIndex(null);for(let d of Object.keys(t.attributes))t.deleteAttribute(d);let h=[e];for(let d=1;d<s.length;d++){let m=new He(s[d],e.material);m.name=e.name+"_c"+d,m.userData=e.userData,m.castShadow=e.castShadow,m.receiveShadow=e.receiveShadow,e.parent.add(m),m.position.copy(e.position),m.quaternion.copy(e.quaternion),m.scale.copy(e.scale),ns.push(m),h.push(m)}return console.info(`blades: split into ${s.length} frustum-culled chunks`),h}var pi=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));jo.useWorkers?.(pi);var vA=1,dy=()=>{vA++===0&&jo.useWorkers?.(pi);let e=!0;return()=>{e&&--vA===0&&jo.useWorkers?.(0),e=!1}},O2=new MessageChannel,W2=[];O2.port1.onmessage=()=>W2.shift()();var nr=()=>new Promise(e=>{W2.push(e),O2.port2.postMessage(0)}),xA=0,kn=async e=>{performance.now()-xA<4||(e&&$t(e),await nr(),xA=performance.now())},We={t0:q5};if(et){let e=(o,n,t)=>{let a=o[n];a&&(o[n]=function(...r){let c=performance.now();We[t+"First"]||(We[t+"First"]=c),We[t+"N"]=(We[t+"N"]||0)+1;let s=a.apply(this,r);return s&&s.then?s.then(h=>(We[t+"Last"]=performance.now(),h)):s})};e(jo,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var as=new Di().setMeshoptDecoder(jo),di=/island_world_phone/.test(w2)?new ea().setWorkerLimit(pi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Re):null;di&&(as.setKTX2Loader(di),di.init());var yt=Ne.get("fish")!=="0"?nd({scene:ke,time:Yt.t,light:e=>qo(e,Mt,dt,Kt)}):null;yt&&yo.push(yt.group);var yA=[],iA=[],Ut=null,ec=await I2;I2=null;$t({type:"stage",stage:"decoding"});We.fetched=performance.now();var hy=et&&Ne.has("meadowrest")&&!BA&&!RA,U2=()=>Promise.all([Ni({url:W5,abs:E2,cache:"background"},()=>{}),hy?Ni({url:U5,abs:B2,cache:"background"},()=>{}):null]);async function d2([e,o],n){We.meadowFetched=performance.now();let t={rest:o,twins:o?0:RA?Nl:65536,workerUrl:new URL("./meadow-worker.js?v="+Jo,import.meta.url).href,workers:n},a=BA?as:new Di().register(r=>t.plugin=new z0(r,t));try{let r=await a.parseAsync(e,"./");return t.plugin&&(We.meadowDecode=Math.round(t.plugin.ms)),We.meadowParsed=performance.now(),r}finally{t.rest=null}}var V0,ss=ec&&U2();ss&&ss.catch(()=>{});ec&&as.parse(ec,"./",async e=>{ec=null,We.parsed=performance.now(),!BA&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Ne.has("interior")&&!navigator.connection?.saveData&&(V0=ss.then(i=>d2(i,1)),V0.catch(()=>{}),ss=null),await O5,$t({type:"stage",stage:"building",frac:0}),await nr();let o=e.scene;e=null,Tu(o,qe,is);let n=o.getObjectByName(de.nodes.house);n?.updateWorldMatrix(!0,!1);let t=n?.matrixWorld.clone().invert().elements,a={},r=new Map;{let i=[];o.traverse(B=>{B.isMesh&&B.userData.lodOf!==void 0&&i.push(B)});for(let B of i){let C=r.get(B.userData.lodOf)||{};C[B.userData.lodLevel]=B.geometry.index,r.set(B.userData.lodOf,C),B.removeFromParent()}i.length&&console.info(`phone levels: ${r.size} meshes baked in the file - no simplifier`)}let c=i=>{let B=i;for(;B.parent;)B=B.parent;return B},s=async i=>{if(!i.isMesh)return;let B=i.geometry.userData&&i.geometry.userData.quant;if(B&&!i.geometry.userData.dequantized){i.geometry.userData.dequantized=!0;let Z=performance.now();for(let[Y,V]of Object.entries(B)){let U=performance.now(),P=Y==="POSITION"?"position":Y==="TEXCOORD_0"?"uv":Y.startsWith("TEXCOORD_")?"uv"+Y.slice(9):Y.toLowerCase(),N=i.geometry.attributes[P];if(!N)continue;let q=N.isInterleavedBufferAttribute?N.data.array:N.array;if(!(q instanceof Int16Array))continue;let ne=N.itemSize,ie=N.count,oe=new Float32Array(ie*ne),ce=N.isInterleavedBufferAttribute?N.data.stride:ne,ue=N.isInterleavedBufferAttribute?N.offset:0,we=V.c,ve=V.h.map(pe=>pe/32767);for(let pe=0;pe<ie;pe+=16384){pe&&await kn();let ye=Math.min(ie,pe+16384);for(let ge=pe,Qe=ue+pe*ce;ge<ye;ge++,Qe+=ce)for(let ze=0;ze<ne;ze++){let Le=q[Qe+ze];oe[ge*ne+ze]=we[ze]+ve[ze]*(Le<-32767?-32767:Le)}}i.geometry.setAttribute(P,new Me(oe,ne)),et&&(We.dequantDetail=We.dequantDetail||[]).push([i.name,Y,+(performance.now()-U).toFixed(1),N.isInterleavedBufferAttribute?"IL":"BA"])}let L=i.material?.name;if(L===de.materials.houseRoofBoards&&ud(i.geometry.attributes.position),L===de.materials.houseRoofBoards&&(Vd(i.geometry),qd(i.geometry)),(L===de.materials.houseRoofBoards||L===de.materials.houseRoofEdgeTrim||L?.startsWith(de.prefixes.housePlaster))&&Ud(i.geometry.attributes.position),L?.startsWith(de.prefixes.housePlaster)){let Y=fh(i.geometry);et&&Y&&(We.posts=Y),Ah(i.geometry,Me)}let F=performance.now();i.geometry.boundingBox=null,i.geometry.boundingSphere=null,i.geometry.attributes._tree_id||i.geometry.computeBoundingSphere(),et&&(We.dequant=We.dequant||[]).push([i.name,Math.round(performance.now()-Z),"sphere",Math.round(performance.now()-F)])}if(i.material?.name?.endsWith(de.substrings.oil)){if(!tr){i.visible=!1;return}i.geometry=i.material.name.includes(de.substrings.leaf)?tr.leaf:tr.wood;for(let Z=i;Z&&Z!==o;Z=Z.parent)Z.position.set(0,0,0),Z.quaternion.identity(),Z.scale.set(1,1,1),Z.updateMatrix();i.updateWorldMatrix(!0,!1)}if(i.name.includes(de.substrings.clothes)){let Z=i.geometry.attributes.normal;if(Z&&!(Z.array instanceof Float32Array)){let L=new Float32Array(Z.count*3);for(let F=0;F<Z.count;F++)for(let Y=0;Y<3;Y++)L[F*3+Y]=Z.getComponent(F,Y);i.geometry.setAttribute("normal",new Me(L,3))}}if(i.name.includes(de.substrings.bench)){i.position.set(26.8,i.position.y,-2.3),i.updateWorldMatrix(!0,!1),i.geometry.dispose();let Z=i.matrixWorld.elements,L=i.scale;i.geometry=id(L,Ie,(F,Y)=>Ft(Z[0]*F/L.x+Z[8]*Y/L.z+Z[12],Z[2]*F/L.x+Z[10]*Y/L.z+Z[14])-Z[13])}i.name.includes(de.substrings.clothes)&&Fh(i,Ft),i.material?.name===de.materials.pier&&(i.geometry.dispose(),i.geometry=zh(Ie)),i.material?.name===de.materials.boat&&(i.geometry.dispose(),i.geometry=Sh(Ie));let C=i.material,b=C&&(C.emissiveMap||C.map)||null;b&&(b.colorSpace=bo,i.userData.uniformPlaster=!!C?.name?.startsWith(de.prefixes.housePlaster),C?.name?.startsWith(de.prefixes.housePart)&&(b.anisotropy=Math.min(8,Re.capabilities.getMaxAnisotropy()))),Go.has("warp")&&C?.name?.startsWith(de.prefixes.housePart)&&(i.userData.houseWarp=!0,i.updateWorldMatrix(!0,!1),i.geometry.boundingBox||i.geometry.computeBoundingBox(),q0.union(i.geometry.boundingBox.clone().applyMatrix4(i.matrixWorld))),i.geometry.attributes.color_1&&(i.geometry.setAttribute("color",i.geometry.attributes.color_1),i.geometry.deleteAttribute("color_1"));let S=!!i.geometry.attributes.color,k=!!C?.name?.includes(de.substrings.bark),T=!!C?.name?.includes(de.substrings.leaf),_=!!C?.name?.endsWith(de.substrings.oil)&&(k||T);_&&T&&(b=_u());let R=Object.keys(de.pictures).find(Z=>b?.name===de.pictures[Z]);R&&(b=Lu(R),b.anisotropy=Math.min(8,Re.capabilities.getMaxAnisotropy()));let Q=T,D=!Q&&C&&C.name&&C.name.includes(de.substrings.petal);if(i.name===de.nodes.water){cs=Ep({renderer:Re,camera:Ce,scene:ke,memoryTier:Ie,time:Yt.t,shadow:dt,boatWaterline:x2,sun:Mt,dev:et&&Ne.get("wdev")?Ne.get("wdev").split(","):[],ground:so,mirror:{MIRROR:G2,MIRROR_KEEP:_A,LOD:ac,knobs:ft,applyBladeLod:bc,skip:Yo,leaf:As,holdFrame:()=>(wA&1)===1,lods:or||pA}}),$o=cs.mesh,sa.setRipples(cs.ripples),i.visible=!1,i.userData.replaced=!0;return}let M=new kt({map:b,vertexColors:Q||k?S:S&&!b,side:nt,fog:!0});M.name=C?.name||"",C?.name===de.materials.pier&&Lh(M,kr.level),C?.userData.tint&&M.color.setRGB(...C.userData.tint);let z=C?.name===de.materials.housePaintRetint||C?.name===de.materials.houseRearDoor;if((z||C?.name?.startsWith(de.prefixes.houseWindow)&&i.geometry.attributes.position.count===4)&&(i.geometry.boundingBox||i.geometry.computeBoundingBox(),gd(i.geometry.boundingBox,z)),(C?.name===de.materials.boat||C?.name===de.materials.rope)&&kh(M,i,C.name===de.materials.rope),!b&&!S&&C&&M.color.copy(C.emissive&&C.emissive.getHex()?C.emissive:C.color),(D||Q)&&(i.renderOrder=1),Q&&(i.userData.treeCards=!0),k&&(i.userData.treeBark=!0),Q&&(M.alphaTest=.5,M.transparent=!1,b||console.warn("tree cards: no atlas texture in the GLB")),C?.name?.startsWith(de.prefixes.houseWindow)){i.geometry.boundingBox||i.geometry.computeBoundingBox();let Z=lu(i.geometry.boundingBox);i.geometry.attributes.position.count>4&&(M.polygonOffset=!0,M.polygonOffsetFactor=1,M.polygonOffsetUnits=0,i.renderOrder=.5),M.onBeforeCompile=L=>{L.uniforms.uWindowSky=S2,L.uniforms.uSkyShift=gn.shift,L.uniforms.uSkyNear=gn.near,L.uniforms.uVisibleSun=gi,L.uniforms.uVisibleSunOn=bA;let F=h0.materials[C.name]||{reflection:1,blur:1};L.uniforms.uGlazing={value:new Se(F.reflection,F.blur)},L.uniforms.uRoomPaint=cc,L.uniforms.uDrape={value:Z},L.uniforms.uRoomSettings={value:new Se(F.interior||0,F.roomVariation||0)},L.uniforms.uBlindOpening={value:F.blindOpening||0},L.uniforms.uFrontDaylight={value:F.frontDaylight||0},L.uniforms.uRoomSun=Mt,L.uniforms.uFrontGlazing={value:F.frontGlazing||0},L.uniforms.uSideCurtains={value:F.sideCurtains||0},L.uniforms.uGlazingLift={value:F.lift||0},L.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),L.fragmentShader=_f+zf+Lf+fu+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+L.fragmentShader.replace("#include <opaque_fragment>",`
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
          ${Go.has("house")?`{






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
            ${Au}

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
          #include <opaque_fragment>`)},M.customProgramCacheKey=()=>"painted-window-glass-v368b"}i.userData.uniformPlaster&&Od(M,qe,vl,Mt,dt,go,Kt);let H=!!C?.name?.startsWith(de.prefixes.houseChimney),W=!!C?.name?.startsWith(de.prefixes.houseFlashing);(H||W)&&Id(M,qe,Mt,dt,go,Kt,W);let $=i.name.includes(de.substrings.bench);$&&ld(M,Mt,dt,go,Kt);let K=!!C?.name?.startsWith(de.prefixes.houseGarden);if(K&&c0(M,Mt,dt,go,Kt,null,C.name===de.materials.doorStep),C?.name?.startsWith(de.materials.houseSillFlowers)&&(i.visible=!1,i.userData.replaced=!0),i.material=M,i.userData.basic=M,i.userData.oilTree=_,i.userData.keepPainted=K||$||H||W||i.userData.uniformPlaster||S&&!b||D||!_&&(k||T),ns.push(i),Qd(i.name,C?.name)){if(i.castShadow=!(Ie&&(k||i.name.includes(de.substrings.clothes))),i.receiveShadow=!0,Ie&&(k||i.name.includes(de.substrings.clothes))&&Yo.push(i),Ie&&k&&(i.userData.lightenRatio=.1,i.userData.lightenError=.06),Ie&&i.name.includes(de.substrings.clothes)&&(i.userData.lightenRatio=.3),i.name.includes(de.substrings.house)?(c2(i,Dn.pad,"house"),Zo.addOccluder(i)):i.name.includes(de.substrings.bench)&&c2(i,1.9),i.name.includes(de.substrings.bench)){let Z=new te(1,0,0).transformDirection(i.matrixWorld),L=new te(0,0,1).transformDirection(i.matrixWorld),F=i.geometry.boundingBox.getCenter(new te).applyMatrix4(i.matrixWorld),Y=i.geometry.attributes.position,V=new te,U=-1e9;for(let N=0;N<Y.count;N++)U=Math.max(U,V.fromBufferAttribute(Y,N).applyMatrix4(i.matrixWorld).y);let P=new Map;for(let N=0;N<Y.count;N++){if(V.fromBufferAttribute(Y,N).applyMatrix4(i.matrixWorld),V.y<U-.12)continue;let q=V.clone().sub(F).dot(Z),ne=Math.round(q/.05),ie=P.get(ne);(!ie||V.y>ie.y)&&P.set(ne,{a:ne*.05,y:V.y,f:V.clone().sub(F).dot(L)})}sA("setPerch",{c:F,along:Z,front:L,bins:[...P.values()].sort((N,q)=>N.a-q.a)})}else i.name.includes(de.substrings.clothes)&&j5(i,1.8);i.name.includes(de.substrings.bench)&&Zo.addBench(i)}else i.receiveShadow=!0;if(_&&T&&(i.receiveShadow=!0),i.name===de.nodes.meadow||i.parent?.name===de.nodes.meadow){let tt=function(Ae,Ve){let G=1/0,j=1/0,se=1/0,fe=-1/0,le=-1/0,Be=-1/0;for(let xe=Ae*3;xe<Ve*3;xe+=3){let Fe=X[xe],Ze=X[xe+1],vt=X[xe+2];G=Math.min(G,Fe),j=Math.min(j,Ze),se=Math.min(se,vt),fe=Math.max(fe,Fe),le=Math.max(le,Ze),Be=Math.max(Be,vt)}return{min:[G,j,se],max:[fe,le,Be]}},Z=c(i).getObjectByName(de.nodes.meadowTable),L=Z&&(Z.geometry||Z.children[0]?.geometry);if(!L){console.warn("meadow repack: no WEB_meadow_table");return}let F=i.geometry,Y=F.userData||{};$t({type:"stage",stage:"expanding"});let V=Y.patterns||[],U={root:L.attributes.position,col:L.attributes.color||null,ph:L.attributes._phase,cnt:L.attributes._count,pat:L.attributes._pattern},P=!!F.attributes.color,N=U.root.count,q=F.attributes.position.count,ne=performance.now();Z.updateWorldMatrix(!0,!1);let ie=(Z.geometry?Z:Z.children[0]).matrixWorld,oe=new te,ce=Uint16Array.from({length:N},(Ae,Ve)=>U.pat.getX(Ve)),ue=V.map(Ae=>Ae.join()===zi),we=V.map(Ae=>Ae.length/3),ve=V.map(Ae=>Ae.join()===zi?p1:Ae),pe=f1(F,i.scale,t,so,yt?.footprint),ye=RA,{fileStart:ge,bph:Qe,capacity:ze}=await Um(U.cnt,U.ph,ye,kn),Le=new Int16Array(ze*4),ht=P?null:new Uint8Array(ze*3),jt=new Uint16Array(ze),Bt=0,Ee=V.map(Ae=>pm(Math.max(...Ae)+1,Ae,zi)),Ke=[],Je=[],Ye=new Uint32Array(N+1),X=new Float32Array(N*3);for(let Ae=0;Ae<N;Ae++){(Ae&16383)===0&&Ae&&await kn({type:"stage",stage:"expanding",frac:.6*Ae/N});let Ve=Math.round(U.root.getX(Ae)*32767),G=Math.round(U.root.getY(Ae)*32767),j=Math.round(U.root.getZ(Ae)*32767);oe.set(Ve,G,j).divideScalar(32767).applyMatrix4(ie),X[Ae*3]=oe.x,X[Ae*3+1]=oe.y,X[Ae*3+2]=oe.z;let se=ge[Ae+1]-ge[Ae],fe=Qe[Ae];if(Ye[Ae]=Bt,Qe[Ae]=fe===65535?0:fe,ye&&Qe[Ae]>=Nl)continue;let le=pe(oe.x,oe.y,oe.z,ge[Ae],se,Qe[Ae]/65535),Be=le?se:ye?0:se&1;if(!Be)continue;let xe=le?l1(oe.x,oe.y,oe.z,t,Ft,F.attributes.position,ge[Ae],i.scale):0;le&&!Ee[ce[Ae]]&&(xe-=vm(F.attributes.position,ge[Ae],se,oe.y+xe-Ft(oe.x,oe.z),i.scale.y));let Fe=G+Math.round(xe*(32767/ie.elements[5]));le&&Ee[ce[Ae]]&&(Ke.push(Bt),Je.push(se),gm(F.attributes.position,ge[Ae],se,oe.y,Ft(oe.x,oe.z),i.scale));let Ze=mm(le,se===8&&ue[ce[Ae]]);for(let vt=0;vt<Be;vt++){let Xe=(Bt+vt)*4;Le[Xe]=Ve,Le[Xe+1]=Fe,Le[Xe+2]=j,Le[Xe+3]=Ze,jt[Bt+vt]=fe}if(ht){let vt=Math.round(U.col.getX(Ae)*255),Xe=Math.round(U.col.getY(Ae)*255),en=Math.round(U.col.getZ(Ae)*255);for(let Ot=0;Ot<Be;Ot++)ht[(Bt+Ot)*3]=vt,ht[(Bt+Ot)*3+1]=Xe,ht[(Bt+Ot)*3+2]=en}Bt+=Be}Ye[N]=Bt,ge[N]!==q&&console.warn("meadow repack: vertex count mismatch",ge[N],q);let me=Ae=>Ye[Ae+1]>Ye[Ae]&&Le[Ye[Ae]*4+3]!==0;{let Ae=new te,Ve=new Jt,G=new te;ie.decompose(Ae,Ve,G),Math.abs(Ve.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),mi.c.value.copy(Ae),mi.h.value.copy(G)}F.attributes._height&&!F.attributes._height4&&(F.setAttribute("_height4",F.attributes._height),F.deleteAttribute("_height"));let be={},Pe=Ae=>{let Ve=Ae.isInterleavedBufferAttribute?Ae.data.array:Ae.array,G=Ae.itemSize,j=Ae.isInterleavedBufferAttribute?Ae.data.stride:G,se=Ae.isInterleavedBufferAttribute?Ae.offset:0,fe=new Ve.constructor(Bt*G);for(let le=0;le<N;le++){let Be=Ye[le+1]-Ye[le];if(!Be)continue;let xe=Ye[le]*G,Fe=ge[le]*j+se;for(let Ze=0;Ze<Be;Ze++,xe+=G,Fe+=j)for(let vt=0;vt<G;vt++)fe[xe+vt]=Ve[Fe+vt]}return new Me(fe,G,Ae.normalized)},Te=await qm(F.attributes,Ye,ge,kn,!ye);if(Te){be.position=Te.position,xm(Te.position.array,Ke,Je);for(let Ae=0;Ae<N;Ae+=32768)ym(Te.position.array,Le,Ye[Ae],Ye[Math.min(N,Ae+32768)]),await kn()}else for(let[Ae,Ve]of Object.entries(F.attributes))be[Ae]=Bt<q?Pe(Ve):Ve;ye&&await kn(),be._root3q=new Me(Le.subarray(0,Bt*4),4,!0),be._phase=new Me(jt.subarray(0,Bt),1,!0),ht&&(be.color=new Me(ht.subarray(0,Bt*3),3,!0));let wt=(Ae,Ve,G)=>Ae.isInterleavedBufferAttribute?new _n(Ae.data,Ae.itemSize,Ae.offset+Ve*Ae.data.stride,Ae.normalized):new Me(Ae.array.subarray(Ve*Ae.itemSize,G*Ae.itemSize),Ae.itemSize,Ae.normalized),it=L.userData||{},Ht=Hh(be,Ye,i.scale,ie,H2.value,ft),At=it.bladeChunks&&it.bladeChunks.length?it.bladeChunks:[{bladeStart:0,bladeCount:N}],It=[];for(let Ae=0;Ae<At.length;Ae++){let Ve=At[Ae],G=Ve.bladeStart+Ve.bladeCount,{min:j,max:se}=tt(Ve.bladeStart,G),fe=Ve.max?[0,1,2].map(Fe=>Math.max(Ve.max[Fe]-se[Fe],j[Fe]-Ve.min[Fe],0)):[1,1,1],le=Math.ceil(Ve.bladeCount/4),Be=ye?Ye:ge,xe=Ve.bladeStart;for(;xe<G;){let Fe=xe,Ze=0;for(;Fe<G&&Fe-xe<le;){let ot=Be[Fe+1]-Be[Fe];if(Ze+ot>65535)break;Ze+=ot,Fe++}Fe===xe&&(Fe=xe+1);let vt=1048576,Xe=Ht(xe,Fe),{tileOf:en}=Xe,Ot=new Float64Array(Fe-xe),Bo=0,us=0,xi=0;for(let ot=xe;ot<Fe;ot++)me(ot)&&(Ot[Bo++]=(en[ot-xe]*65536+Qe[ot])*vt+(ot-xe),us+=we[ce[ot]]||0,xi+=ve[ce[ot]]?.length||0);Ot.subarray(0,Bo).sort();let tn=new Uint16Array(us*3+xi),Ue=new Float32Array(Bo),bt=new Uint32Array(Bo),no=new Uint32Array(Bo),Pt=us*3,_t=Ye[xe],xn=Ye[Fe],Ro=0,yn=0,Aa=Pt;Xe.first=new Uint32Array(Xe.groups[0].length+1).fill(Bo),delete Xe.tileOf;for(let ot=0;ot<Bo;ot++){let uo=xe+Ot[ot]%vt,ir=Qe[uo];for(;yn<=en[uo-xe];)Xe.first[yn++]=ot;let fa=V[ce[uo]],ds=Ye[uo]-_t;for(let on=0;on<fa.length;on++)tn[Ro++]=ds+fa[on];Ue[ot]=Math.fround(ir/65535),bt[ot]=Ro;let ua=ve[ce[uo]];for(let on=0;on<ua.length;on++)tn[Aa++]=ds+ua[on];no[ot]=Aa}let{min:yi,max:wn}=tt(xe,Fe);for(let ot=0;ot<3;ot++)yi[ot]-=fe[ot],wn[ot]+=fe[ot];It.push({vA:_t,vB:xn,index:tn,min:yi,max:wn,lodR1:Ue,lodEnd:bt,slimEnd:no,whole:Pt,cells:Xe}),xe=Fe}await kn({type:"stage",stage:"expanding",frac:.6+.4*(Ae+1)/At.length})}Z.removeFromParent(),L.dispose(),We.meadow=performance.now(),console.info(`meadow repack: ${N} blades, ${Bt+" of "+q+(ye?" verts (phone: half the blades)":" verts")}, ${V.length} patterns, ${It.length} sub-chunks (uint16) expanded in ${(performance.now()-ne).toFixed(0)} ms`),i.updateWorldMatrix(!0,!1);let Nt=new te;i.matrixWorld.decompose(new te,new Jt,Nt),M.vertexColors=!0,M.needsUpdate=!0,oa(M,"blade",!0,Nt.toArray(),!0,!0,!0);let oo=[];It.forEach((Ae,Ve)=>{let G=new ct;for(let[fe,le]of Object.entries(be))G.setAttribute(fe,wt(le,Ae.vA,Ae.vB));Te&&Te.paint(G,Ae.vA,Ae.vB),G.setIndex(new Me(Ae.index,1)),Ae.index=null;let j=new mt;j.min.set(...Ae.min).divide(i.scale),j.max.set(...Ae.max).divide(i.scale),G.boundingBox=j,G.boundingSphere=j.getBoundingSphere(new io),G.userData=F.userData;let se;Ve===0?(se=i,i.geometry=G):(se=new He(G,i.material),se.name=i.name+"_c"+Ve,se.userData=i.userData,se.castShadow=i.castShadow,se.receiveShadow=i.receiveShadow,i.parent.add(se),se.position.copy(i.position),se.quaternion.copy(i.quaternion),se.scale.copy(i.scale),ns.push(se)),oo.push(se),sn.push({mesh:se,c:Ae})}),F.dispose(),console.info(`blades: ${oo.length} frustum-culled sub-chunks`),i.userData.keepPainted=!0,i.userData.shadowRole={material:C?.name,cast:!1,receive:!0,response:"meadow"};return}if(i.name===de.nodes.meadowTable||i.parent?.name===de.nodes.meadowTable){i.visible=!1;return}let re=(C?.name||"").startsWith(de.prefixes.housePart);if(S&&!b&&!K&&!re){i.updateWorldMatrix(!0,!1);let Z=new te;i.matrixWorld.decompose(new te,new Jt,Z),fy(i,Cr.points,Z),oa(M,"blade",!!i.geometry.attributes._height,Z.toArray(),!!i.geometry.attributes._phase,!!i.geometry.attributes._root),i.geometry.attributes._root||console.warn("meadow: no _root attribute - blade LOD inactive (run scripts/optimize_glb.sh)"),uy(i),i.geometry.attributes._phase||console.warn("meadow: no _phase attribute in the GLB - blades fall back to a patch-scale pseudo-random (re-export for per-blade wind)")}else if(D){i.updateWorldMatrix(!0,!1);let Z=new te;i.matrixWorld.decompose(new te,new Jt,Z);let L=await O1(i,kn);if(L){if(M.map=null,M.transparent=!1,oa(M,"petal",!0,Z.toArray(),!1,!0),Z0){let Y=i.geometry.attributes._flower_root;Z0.attach(i,V=>{let U=Math.sin(Y.getX(V)*12.9898+Y.getZ(V)*78.233)*43758.5453;return U-Math.floor(U)})}i.castShadow=!1;let F=G1(i,L,!!Z0);F&&(fi.push(F),ns.push(...F.meshes)),Ie&&Yo.push(i,...F?.meshes||[])}else M.alphaTest=.5,M.forceSinglePass=!0}else if(i.parent&&i.parent.name===de.nodes.island&&b&&!D){if(so){let Z=u1(i,t,la.island,kr.level.value);qo(Z.material,Mt,dt,Kt,{leafy:!0,low:!0}),ke.add(Z),yo.push(Z)}yt&&yt.sampleGround(i),Dn.grid||setTimeout(()=>{Dn.grid||J5(i)},1500)}else if(i.name===de.nodes.tree||k){to.init(tr.box),yA.push(i),Dn.trunk={x:ys[0]+.2,z:ys[2]+.03,r:2.1,top:to.base+.55*to.height};let Z=vc(i.geometry);oa(M,"tree",!1,[1,1,1],!1,!1,!1,Z);let L=new gs({depthPacking:ms,side:nt});oa(L,"tree",!1,[1,1,1],!1,!1,!1,Z),L.customProgramCacheKey=()=>"wood-depth-v755";{let F=M.onBeforeCompile;M.onBeforeCompile=Y=>{F(Y),Y.uniforms.uBarkFlat=ry,Y.vertexShader=ey+Y.vertexShader.replace("#include <project_vertex>",ty+"#include <project_vertex>"),Y.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+Y.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}i.customDepthMaterial=L}else if(Q){yA.push(i);let Z=vc(i.geometry);oa(M,"tree",xs(i.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,Z),_&&T&&oy(b);let L=M.onBeforeCompile;if(M.onBeforeCompile=F=>{if(L&&L(F),_){F.uniforms.uOilSun=Mt,F.uniforms.uOilLive=Kt,F.uniforms.uCanopyC=U0.centers,F.uniforms.uCanopyR=U0.radii,F.uniforms.uCanopyRight=U0.right,F.uniforms.uCanopyDepth=U0.depth;let Y=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
            `,V=Ie?`#define SHADE_AT_POINTS
varying vec3 vCanopy;
`:"",U=`uniform vec3 uOilSun; uniform float uOilLive;
`+(V&&V+Y+Fs),P=xs(i.geometry,"_leaf_seed");F.vertexShader=U+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vCrest;
`+F.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${xs(i.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${P?"_leaf_seed":"0.5"};
             vClump = treeRow(4).w;
             vCrest = treeGust(_leaf_pivot,0.);
             ${V&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2?crownThin(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),F.fragmentShader=go+(V&&V+`varying float vShade;
`||Y)+Fu+`const float NEAR_LEVEL=${(Ie?Gc.phone:Gc.full).toFixed(3)}; uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vCrest;
            `+F.fragmentShader.replace("#include <map_fragment>",A2).replace("#include <opaque_fragment>",`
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
              #include <opaque_fragment>`)}F.fragmentShader=F.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},_){let F=new gs({depthPacking:ms,map:b,alphaTest:.5,side:nt});oa(F,"tree",xs(i.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,Z);let Y=F.onBeforeCompile;F.onBeforeCompile=V=>{Y(V),V.fragmentShader=V.fragmentShader.replace("#include <map_fragment>",A2)},F.customProgramCacheKey=()=>"leaf-depth-v223-"+i.name,i.customDepthMaterial=F}M.customProgramCacheKey=()=>"treecards-"+i.name,console.log(`tree cards: ${i.geometry.attributes.position.count} verts, tint ${S?"COLOR_0":"none"}, canopy ${to.height.toFixed(1)} m x ${to.uWidth.value.toFixed(1)} m`)}else i.name.includes(de.substrings.clothes)&&(i.userData.shadowDynamic=!0,Z1(M),ut.pending=i);let O=S&&!b&&!K&&!(C?.name||"").startsWith(de.prefixes.housePart)||D,J=i.userData.uniformPlaster||H||W||$||K||Q||O;J||qo(M,Mt,dt,Kt,{wind:i.name===de.nodes.tree||k,turf:i.parent?.name===de.nodes.island,glass:!!C?.name?.startsWith(de.prefixes.houseWindow),roof:C?.name===de.materials.roofPaint1||C?.name===de.materials.roofPaint2,bark:k,soft:i.name.includes(de.substrings.clothes),stiff:Ie&&i.name.includes(de.substrings.clothes),skim:C?.name===de.materials.boat||C?.name===de.materials.pier,trim:C?.name===de.materials.houseRoofEdgeTrim,houseCentre:new te(...vl.center),ground:i.parent?.name===de.nodes.island?so:null,bank:{level:kr.level,time:Yt.t}}),i.userData.keepPainted=!0,i.userData.shadowRole={material:C?.name,cast:i.castShadow,receive:i.receiveShadow,response:Q?"translucent canopy":O?"meadow":J?"authored sun/fill":"shared sun/fill"};let ee=i.geometry.userData.lod&&r.get(i.geometry.userData.lod.id),ae=i.userData.uniformPlaster?"walls":C?.name===de.materials.roofPaint1?"roof":null;if(ae){a[ae]=i;let Z=i.geometry.attributes.position;for(let L of new Set([i.geometry.index,ee?.near,ee?.far]))L?.array&&C1(L.array,F=>Z.getZ(F)+3.52)}b1(a.roof,a.walls),C?.name===de.materials.ground&&M.side===nt&&(M.side=NA,M.shadowSide=nt,S1(i,M,qe)),ee&&or?ee.near?i.userData.lodPending={near:ee.near,far:ee.far||null}:ee.far&&(i.userData.lod={near:i.geometry.index,far:ee.far,on:"near"},or.add(i)):Rn&&!ee&&!O&&!Q&&!D&&i.geometry.index&&i.geometry.index.count>=oA*3&&Rn.push(i),ra&&!O&&!Q&&!D&&i.geometry.index&&i.geometry.index.count>=oA*3&&ra.push(i)},h=await F2;h&&await jo.ready,tr=h&&jf(Yf(jo,h),{keep:Ie?As.keep:1,phone:Ie});let d=[];o.traverse(i=>{i.isMesh&&d.push(i)});let m=[],f=performance.now();for(let i=0;i<d.length;i++){let B=d[i];performance.now()-f>4&&($t({type:"stage",stage:"building",frac:i/d.length}),await nr(),f=performance.now()),xA=performance.now();let C=performance.now();await s(B),et&&m.push([B.name,Math.round(performance.now()-C)])}et&&(We.visits=m.sort((i,B)=>B[1]-i[1]).slice(0,8)),We.visited=performance.now(),ke.add(o),yo.push(o),_e.doors=(()=>{let i=o.getObjectByName(de.nodes.house);return i?fr.map(B=>i.localToWorld(new te(...B.at))):[]})(),n&&(_e.view=Up(n,Et)),_e.door=_e.doors[0]||null;{let i=o.getObjectByName(de.nodes.house);if(i){i.updateWorldMatrix(!0,!1);let B=i.matrixWorld.clone().invert(),C=new te;sa.setKeepOut((b,S)=>(C.set(b,i.matrixWorld.elements[13],S).applyMatrix4(B),C.x>-5.3&&C.x<8.32&&C.z>-8.18&&C.z<1.16))}}let u,A=!1;_e.prefetch=()=>{if(A||Ne.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;A=!0;let i=H1(ci);u=caches.open("isola-world").then(async B=>{if(await B.match(i))return null;let C=await fetch(i,{priority:"low"});if(!C.ok)return null;let b=0,S=ci?2309096:2246376,T=await(C.body&&typeof TransformStream=="function"?new Response(C.body.pipeThrough(new TransformStream({transform(_,R){b+=_.byteLength,_e.state==="loading"&&(_e.progress=Math.max(_e.progress||0,.55*Math.min(b/S,1))),R.enqueue(_)}}))):C).blob();return T.size!==(ci?2309096:2246376)?null:(B.put(i,new Response(T)).catch(()=>{}),T)}).catch(()=>null),u.then(()=>setTimeout(()=>{u=null},15e3))},_e.load=async()=>{if(_e.state!=="idle"||Ne.has("nohouse"))return;_e.state="loading",_e.t0=performance.now();let i=_e.T={};_e.progress=0;let B=u;u=null;let C,b=as;try{if(C=dy(),ci){let k=new ea().setWorkerLimit(pi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Re);b=new Di().setMeshoptDecoder(jo).setKTX2Loader(k)}let{loadInterior:S}=await import("./interior-2B3I6QYG.js");await S({approaching:B,yieldTask:nr,THREE:qe,scene:ke,loader:b,phone:ci,still:fo,levelsWorker:Ne.has("nolevels")?null:new URL("./simplify-worker.js?v="+Jo,import.meta.url).href,onProgress:k=>{_e.T===i&&_e.state==="loading"&&(_e.progress=Math.max(_e.progress,k))},root:o,collide:Dn,memoryTier:Ie,marks:i,lookat:SA,pose:Ne.get("interior"),renderer:Re,camera:Ce,fly:Eo,clipAlso:[de.nodes.meadow,de.nodes.island],roof:{box:q0,names:de}}),_e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-_e.t0)} ms`),_e.pending&&(ur().show("100%",null),window.HOUSE_WALK.enter())}catch(S){_e.state="failed",ur().hide(),console.error("the house failed to load",S)}finally{_e.pending&&(_e.pending=!1,Xo.releaseMovement()),C?.(),b!==as&&b.ktx2Loader.dispose()}},(Ne.has("interior")||et&&Ne.has("scroll"))&&_e.load();let l=()=>{--vA===0&&jo.useWorkers?.(0),di&&di.dispose()},p=async()=>{let i=C=>$t({type:"stage",stage:"warming",frac:C}),B;for(let C=0;C<2;C++)try{i(.035),B=await(V0||(ss||U2()).then(b=>d2(b,pi)));break}catch(b){console.warn("meadow load",b),await Promise.allSettled([Pi(E2),Pi(B2)])}finally{V0=ss=null}if(l(),!B){fm("The meadow could not load.");return}{i(.09);let C=B.scene;B=null,C.userData.terrainProfile!==is.version&&console.warn("meadow: terrain profile "+C.userData.terrainProfile+" vs the core's "+is.version);let b=[];C.traverse(S=>{S.isMesh&&b.push(S)});for(let S of b)await kn(),await s(S);if(i(.19),yt&&yt.clearMeadow(C,x1),ba(C,new Set),sn.length&&!Ne.has("capture")){C.updateMatrixWorld(!0);let S=sn[0].mesh,k=[...y1(),zA.material(S.material)].filter(T=>T!==S.material).map(T=>Q1(S,T));await Cc(qe,Re,ke,C,k,"meadow",null,T=>i(.19+.19*T)).catch(T=>console.warn("meadow staging",T))}ke.add(C),yo.push(C),We.meadowReady=performance.now(),P1().then(S=>{S&&console.info(`cache: ${S} old world file${S>1?"s":""} removed`)})}};{let i=null,B=null;if(o.traverse(b=>{b.isMesh&&b.userData.treeBark&&(i=b),b.isMesh&&b.userData.treeCards&&(B=b)}),B&&tr){let b=Uf(B.geometry,"_leaf_seed");As.attach(B,S=>b.getX(S),!0)}i&&tr&&(i.userData.lod={near:i.geometry.index,far:tr.far,on:"near"},Rr.add(i));let C=i&&await ny;if(C&&(await jo.ready,f2=Kf(i,Vf(jo,C),Ie)),i&&!i.castShadow){let b=su(i.geometry.attributes.position,[31.38,qf+.5,-3.01],10.5);b&&(ke.add(b),Yo.push(b))}}We.twigs=performance.now(),await nr();let g=Wf(o,de);if(g){if(Go.has("warp"))for(let i of g.spots)i.add(ay(i,q0));sA("setRoof",g.spots,g.yaw)}o.traverse(i=>{i.isMesh&&i.material?.name===de.materials.chimneyFlue&&i.material.color.setHex(1971729)});{let i=o.getObjectByName(de.nodes.house),B=null;if(o.traverse(C=>{C.isMesh&&C.material?.name===de.materials.doorStep&&(B=C)}),i){i.updateWorldMatrix(!0,!1);let C,b,S=[];i.traverse(K=>{K.material?.name?.startsWith(de.prefixes.houseWindow)&&K.geometry.attributes.position.count===4&&S.push(K),K.material?.name===de.materials.houseRearDoor&&(C=K),K.material?.name===de.materials.housePaintRetint&&(b=K)}),Vh(o,de,i);let k=J1(),T=W0=X1(),_=new ma().setFromMatrix4(i.matrixWorld).invert();for(let K of[k,T])c0(K.material,Mt,dt,go,Kt,null,K===T),K.userData.houseWarp=!0,K.castShadow=!0,K.userData.keepPainted=!0,i.add(K),Rr.add(K);k.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,k.geometry.boundingSphere.radius+=.09,k.customDepthMaterial=new gs({depthPacking:ms,side:nt});for(let K of[k.material,k.customDepthMaterial])pd(K,eo,Yt.t,_);let R=K=>qo(K,Mt,dt,Kt);Kd(qe,R,i,S,!0);{let K=i.getObjectByName("window_beads");K&&x0(K.geometry)}[b,C].forEach((K,re)=>{if(K)for(let O of oh(K,fr[re],R,i))gA?.add(O)});let{w:Q,d:D}=Fn,M=i.localToWorld(new te(Fn.x,0,Fn.z)),z=new te(1,0,0).transformDirection(i.matrixWorld),H=new te(0,0,1).transformDirection(i.matrixWorld),W=new Se(z.x,z.z).normalize();mn.c.value.set(M.x,M.z,W.x,W.y),mn.half.value.set(Q/2+.06,D/2+.06),so&&(so.uniforms.uStoneFrame.value.copy(mn.c.value),so.uniforms.uStoneHalf.value.set(Q/2,D/2));let $=i.localToWorld(new te((Et.x[0]+Et.x[1])/2,0,(Et.z[0]+Et.z[1])/2));if(mn.hc.value.set($.x,$.z,W.x,W.y),mn.hh.value.set((Et.x[1]-Et.x[0])/2-.42,(Et.z[1]-Et.z[0])/2-.42),so&&(so.uniforms.uHomeFrame.value.copy(mn.hc.value),so.uniforms.uHomeHalf.value.copy(mn.hh.value)),B){B.updateWorldMatrix(!0,!1);let K=B.geometry.index?B.geometry.toNonIndexed():B.geometry.clone(),re=i.matrixWorld.clone().invert().multiply(B.matrixWorld),O=K.attributes.position,J=new te,ee=new te,ae=[],Z=-1e9,L=1e9;for(let Y=0;Y<O.count;Y+=3){if([0,1,2].every(N=>(J.fromBufferAttribute(O,Y+N).applyMatrix4(re),Rc.old(J.x,J.y,J.z))))continue;let V=0,U=0;for(let N=0;N<3;N++)J.fromBufferAttribute(O,Y+N).applyMatrix4(re),V+=J.x/3,U+=J.z/3;if(!(V>1.3&&V<3.16&&U>.62&&U<1.56)){ae.push(Y);continue}for(let N=0;N<3;N++)ee.fromBufferAttribute(O,Y+N).applyMatrix4(B.matrixWorld),Z=Math.max(Z,ee.y),L=Math.min(L,ee.y)}if(Z>-1e8){let Y=new ct;for(let[q,ne]of Object.entries(K.attributes)){let ie=new ne.array.constructor(ae.length*3*ne.itemSize);ae.forEach((oe,ce)=>ie.set(ne.array.subarray(oe*ne.itemSize,(oe+3)*ne.itemSize),ce*3*ne.itemSize)),Y.setAttribute(q,new Me(ie,ne.itemSize,ne.normalized))}B.geometry.dispose(),B.geometry=Y,L-=.23;let V=Z-L,U=dd(Q,V,D);U.applyMatrix4(new Oe().makeBasis(z,new te(0,1,0),H).setPosition(M.x,L+V/2,M.z)),U.applyMatrix4(B.matrixWorld.clone().invert());let P=B.material.clone();c0(P,Mt,dt,go,Kt),hd(P);let N=new He(U,P);N.name="IQ_door_step_stone",N.castShadow=B.castShadow,N.receiveShadow=B.receiveShadow,N.userData={...B.userData},N.position.copy(B.position),N.quaternion.copy(B.quaternion),N.scale.copy(B.scale),B.parent.add(N)}let F=fr.find(Y=>Y.tint&&Y.frame===de.materials.doorStep);if(F){let Y=B.geometry.index?B.geometry.toNonIndexed():B.geometry,V=Y.attributes.position,U=i.matrixWorld.clone().invert().multiply(B.matrixWorld),P=new te,N=[],q=[];for(let ne=0;ne<V.count;ne+=3){let ie=0,oe=0,ce=0,ue=1e9;for(let ve=0;ve<3;ve++)P.fromBufferAttribute(V,ne+ve).applyMatrix4(U),ie+=P.x/3,oe+=P.y/3,ce+=P.z/3,ue=Math.min(ue,P.y);(ie>F.x[0]-.08&&ie<F.x[1]+.08&&ce>F.hinge[1]-.105&&ce<F.hinge[1]+.035&&ue>F.y[0]-.025&&oe>F.y[0]+.01?q:N).push(ne)}if(q.length){let ne=we=>{let ve=new ct;for(let[pe,ye]of Object.entries(Y.attributes)){let ge=new ye.array.constructor(we.length*3*ye.itemSize);we.forEach((Qe,ze)=>ge.set(ye.array.subarray(Qe*ye.itemSize,(Qe+3)*ye.itemSize),ze*3*ye.itemSize)),ve.setAttribute(pe,new Me(ge,ye.itemSize,ye.normalized))}return ve},ie=ne(N),oe=ne(q);for(let we of[ie,oe])we.computeBoundingSphere(),we.computeBoundingBox();Y!==B.geometry&&Y.dispose(),B.geometry.dispose(),B.geometry=ie;let ce=B.material.clone();ce.onBeforeCompile=B.material.onBeforeCompile,ce.customProgramCacheKey=B.material.customProgramCacheKey,ce.color.multiply(new rt(...F.tint)),ce.name=B.material.name+"_frame";let ue=new He(oe,ce);ue.name="IQ_rear_door_frame",ue.castShadow=B.castShadow,ue.receiveShadow=B.receiveShadow,ue.userData={...B.userData},ue.position.copy(B.position),ue.quaternion.copy(B.quaternion),ue.scale.copy(B.scale),B.parent.add(ue),x0(oe)}}x0(B.geometry)}}}console.info("shadow-audit-v166 "+JSON.stringify(ns.map(i=>({name:i.name,...i.userData.shadowRole,movingDepth:!!i.customDepthMaterial}))));{let i=o.getObjectByName(de.nodes.island),B=new mt().setFromObject(i||o);eo.init(B)}if(window.S=ke,window.RENDERER=Re,window.CAM=Ce,window.CTRL=CA,window.PHYS={Wind:ls,Grass:eo,Tree:to,Cloth:ut,Part:oc},Y2(!0),We.halve0=performance.now(),Ie){let i=[];Sc(ke,B=>i.push(B),ca);for(let B of i)Hi(B,1024)&&await kn()}We.halve=performance.now();let I=Rn&&Rn.length?e2(ke,Rn):[],w=ra&&ra.length?o2(ra):null,x=i=>!!i.material?.name?.includes(de.substrings.bark),E=i=>!!i.userData.sashRanges||(i.name===de.nodes.island||i.parent?.name===de.nodes.island)&&!i.userData.lod?.far||!!i.geometry.attributes._leaf_pivot||!!i.geometry.attributes._root3q||i===ut.mesh||i===ut.pending;if(or&&ar&&!Ne.has("fulldetail")){li=rA(aA(ke,1500,E));for(let{o:i}of li)(x(i)||i.name===de.nodes.island||i.parent?.name===de.nodes.island)&&(i.userData.keepThin=0)}hA=B1(ns,de),mA=[...hA,...fi.flatMap(i=>i.meshes).map(i=>({mesh:i,drift:.95}))],W0&&(W0.geometry.computeBoundingBox(),mA.push({mesh:W0,drift:.35}));{let i=o.getObjectByName(de.nodes.house);i&&(i.updateWorldMatrix(!0,!1),ui=Bs(i.matrixWorld))}ke.traverse(i=>{let B=$s(i,de);B&&fo.add(i,B)});let y=ba(ke,new Set([(ut.mesh||ut.pending)&&(ut.mesh||ut.pending).geometry,...I.map(i=>i.geometry)]));if(console.info(`memory: ${(y/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),We.release=performance.now(),Go.has("warp")){let i=q0,B={uHB0:{value:i.min.clone()},uHB1:{value:i.max.clone()}},C=S=>{Object.assign(S.uniforms,B);let k=/uniform mat4 uShMatrix/.test(S.vertexShader)&&/vShCoord\s*=/.test(S.vertexShader);S.vertexShader=`uniform vec3 uHB0, uHB1;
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
            transformed += inverse(mat3(modelMatrix)) * d;${k?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},b=S=>{if(S.userData.warped)return;S.userData.warped=!0;let k=S.onBeforeCompile,T=S.customProgramCacheKey.bind(S);S.onBeforeCompile=(_,R)=>{k&&k(_,R),C(_)},S.customProgramCacheKey=()=>T()+"-warp",S.needsUpdate=!0};ke.traverse(S=>{if(!(!S.isMesh||!S.userData.houseWarp)){for(let k of Array.isArray(S.material)?S.material:[S.material])b(k);S.castShadow&&(S.customDepthMaterial?b(S.customDepthMaterial):(S.customDepthMaterial=new gs({depthPacking:ms}),b(S.customDepthMaterial),S.userData.shadowStatic=!0))}})}let v=f2;if(v&&(ke.add(v),yo.push(v),fo.add(v,1),Rr.add(v)),so&&Go.has("grass")){let i=kd(Ft,eo,t,yt?.footprint,la.island);qo(i.material,Mt,dt,Kt,{leafy:!0}),ke.add(i),yo.push(i),fo.add(i,$s(i,de));{let b=Td(Ft,eo,(S,k,T)=>Ia(S,k,t,yt?.footprint)<T,Ie);qo(b.material,Mt,dt,Kt,{turf:!0}),ke.add(b),yo.push(b),fo.add(b,.2),Yo.push(b)}if(Ne.get("turf")!=="0"){let b=so.uniforms.uGroundBox.value;rs=Mm(Ie?"phone":"desk",{...so.uniforms,...oc.uniforms,uGardenBrush:rn(),uTurfSun:Mt,uWt:Yt.t,uWindMean:Yt.spd,uGustDir:Yt.gust,uGrassLean:eo.uLean,uGrassFlut:eo.uFlut,uGrassTex:eo.uTex,uGrassMin:eo.uMin,uGrassSize:eo.uSize,uShMatrix:dt.matrix,uShMap:dt.map,uShSize:dt.size,uShOn:dt.on,uShLite:dt.lite},Sm(b,Ft,(S,k)=>Ia(S,k,t,yt?.footprint)),b),ke.add(rs.group),yo.push(rs.group),et&&(window.TURF=rs)}let B=t&&Ld(Ft,eo,t,Ie,!0);B&&(qo(B.material,Mt,dt,Kt,{turf:!0}),ke.add(B),yo.push(B),$0.add(B),fo.add(B,$s(B,de)));let C=yt&&Nd((b,S)=>yt?.ground(b,S)??Ft(b,S),eo,Ie);C&&(qo(C.material,Mt,dt,Kt,{turf:!0}),ke.add(C),yo.push(C),$0.add(C),fo.add(C,$s(C,de)),Ie&&Yo.push(C));{let b=lh(Ft,kr.level.value,(S,k,T)=>Ia(S,k,t,yt?.footprint)<T,Ie,yt?.SEAT);qo(b.material,Mt,dt,Kt),ke.add(b),yo.push(b),fo.add(b,.05),Ie&&Yo.push(b)}{let b=Mu(Ft,{level:kr.level,time:Yt.t},Ie);qo(b.material,Mt,dt,Kt,{leafy:!0}),ke.add(b),yo.push(b),b.userData.lod={near:b.geometry.index,far:new Me(new b.geometry.index.array.constructor(0),1),on:"near"},X0.add(b),Yo.push(b);let S=Qu(Ft,{level:kr.level},Ie);S.userData.lod={near:S.geometry.index,far:b.userData.lod.far,on:"near"},ke.add(S),yo.push(S),X0.add(S),Yo.push(S)}}(async()=>{$t({type:"stage",stage:"warming"});let i=Promise.resolve(null);yt&&(i=yt.build().catch(Q=>(console.error("station failed",Q),null)));try{await p()}catch(Q){console.error("meadow",Q),Xn("The meadow could not load.");return}let B=await i;yt&&B&&(Rr.add(yt.picnic),Rr.add(yt.seat)),await nr(),Rr.update(Ce),$0.update(Ce),X0.update(Ce);let C=T1(qe,ke,Ce,{hides:ui?.from(Ce.position)?(Q,D)=>!D.userData.houseWarp&&ui.hides(Q):null,boxes:Q=>fo.boxesNow(Q)});try{await wo.prepare(ke,Ce,C.now,_1(Re,ke,ia.light))}catch(Q){console.warn("compileAsync",Q)}We.compiled=performance.now();let b=[];if(Sc(ke,Q=>{!Q.isDataTexture&&!Q.isVideoTexture&&!Q.isCubeTexture&&Q.version&&Q.image?.width&&Q.image?.height&&Q.image.complete!==!1&&b.push(Q)}),await k1(Re,b,Q=>$t({type:"stage",stage:"warming",frac:.415+.15*Q})),We.uploaded=performance.now(),We.programs=await L1(Re,nr),We.bindings=performance.now(),!Ne.has("capture")){let Q=d.filter(D=>D.visible&&!D.isSkinnedMesh&&!D.geometry.userData.dynamic&&!Array.isArray(D.material)&&D.geometry.attributes.position?.count>=16e3);if(Q.length){let D=M=>$t({type:"stage",stage:"warming",frac:.565+.185*M});await Cc(qe,Re,ke,new Co,Q,"island",null,D).catch(M=>console.warn("island staging",M))}}We.staged=performance.now(),$t({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(Q=>requestAnimationFrame(Q));let S=performance.now();sc(),We.warm=[Math.round(performance.now()-S)],$t({type:"stage",stage:"warming",frac:.94});let k=D1(Re.getContext());if(ut.pending){let Q=ut.pending;await ut.prepare(Q,nr),ut.pending=null;let D=au(z=>qo(z,Mt,dt,Kt));if(await wo.prepare(ke,Ce,[D]),ke.add(D),yo.push(D),Rr.add(D),Ie&&(D.castShadow=!1,Yo.push(D)),!Q.castShadow){let z=iu(ut);z&&(ke.add(z),Yo.push(z))}let M=Q.userData.lodPending;if(M&&or){Q.userData.lodPending=null;for(let z of["near","far"])M[z]&&(M[z]=ut.line.thin(M[z]));Q.userData.lod={near:M.near,far:M.far,on:"near"},Q.geometry.setIndex(M.near),or.add(Q)}}await k,$t({type:"stage",stage:"warming",frac:1}),await nr(),We.warmed=performance.now(),Mc(ke,Re,ca),setTimeout(()=>Mc(ke,Re,ca),15e3),We.ready=performance.now(),et&&Ne.has("brush")&&Dr.enter(),setTimeout(()=>z1(Re,C.later,Q=>wo.prepareOne(Q,ke,Ce)).then(Q=>{We.allPrograms=[Q,performance.now()]},Q=>console.warn("later shaders",Q)),250),!Ne.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let Q=document.querySelector("meta[name=rooms]")?.getAttribute("content");Q&&!Ne.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:Q,fetchPriority:"low"}))},4e3),yt&&yt.layout&&sA("setCamp",yt.SEAT,yt.layout),X5(),yt&&B&&import("./host-ZPN5BDJS.js").then(({createSeat:Q})=>{Ut=Q({renderer:Re,camera:Ce,scene:ke,station:yt,sea:$o,pano:gn.panoTex,lens:(D,M,z)=>{lc.hold=1-D,Ce.near=1.5+(z-1.5)*D,Ce.fov=Eo.fov0+(M-Eo.fov0)*D,vi()},onChange:D=>{sa.setQuiet(D),D?Xo.releaseMovement():Xo.syncFromCamera()}}),et&&(window.FISHSEAT=Ut),Ut&&Ne.get("fish")==="seat"&&Ut.sit()}).catch(Q=>console.warn("the fishing seat did not load",Q)),yt&&et&&(window.STATION=yt);let T=(Q,D)=>Math.round(We[D]-We[Q]);console.info(`load: fetch ${T("t0","fetched")} ms, parse ${T("fetched","parsed")} ms, build ${T("parsed","visited")} ms, finish ${T("visited","ready")} ms (warm-up included)`),window.T_LOAD=We;let _=document.getElementById("loading");if(_.style.opacity=0,setTimeout(()=>_.remove(),700),$t({type:"ready"}),V2.ready(),or&&!Ne.has("fulldetail")&&Ph(ke),ic.ready(),et&&Ne.get("off")){let Q=new Set(Ne.get("off").split(","));if(Q.has("post")&&K2(!1),Q.has("mirror")&&(ft.noMirror=!0),Q.has("shadow")&&(Re.shadowMap.enabled=!1),Q.has("meadow"))for(let{mesh:D}of sn)D.visible=!1;Q.has("tree")&&ke.traverse(D=>{D.isMesh&&D.geometry.attributes._tree_id&&(D.visible=!1)}),Q.has("water")&&$o&&($o.visible=!1),console.info("off: "+[...Q].join(", "))}if(as.loadAsync("./fish.glb?v="+EA).then(Q=>{let D=null;Q.scene.traverse(M=>{M.isMesh&&!D&&(D=M)}),D&&sa.leap.setModel(D)}).catch(Q=>console.warn("fish.glb did not load; no fish leaps",Q)),w){for(let Q of w)fo.has(Q.o)&&(Q.corners=Q.positions.slice());We.lightenPending=!0,n2(w,{workerUrl:new URL("./simplify-worker.js?v="+Jo,import.meta.url).href,ratio:.04,error:.4,fine:{errors:Z5,moving:ra.filter(Q=>Q.customDepthMaterial?.customProgramCacheKey?.()==="wood-depth-v346"||Q===ut.mesh||Q===ut.pending)}}).then(Q=>{We.mirrorFar=Q;for(let D of w)D.o.userData.lod&&pA.add(D.o),D.corners&&(fo.levelsOf(D.o,D.corners),D.corners=null);console.info("mirror levels (desktop): "+Q.map(D=>`${D[0]} ${D[1]} -> ${D[2]}`).join("; ")+` in ${Q[0]?Q[0][3]:0} ms`)},Q=>console.warn("mirror levels failed; the mirror keeps every triangle",Q)).finally(()=>{We.lightenPending=!1})}let R=()=>{if(!li)return;let Q=aA(ke,1500,M=>E(M)||li.some(z=>z.o===M)).filter(M=>M.geometry.attributes.position.array),D=ut.mesh?.userData.lod?[ut.mesh]:[];r2([...li,...rA([...Q,...D])],{workerUrl:new URL("./simplify-worker.js?v="+Jo,import.meta.url).href,each:M=>{M.o.userData.lod.fine&&gA.add(M.o),fo.has(M.o)&&fo.levelsOf(M.o,M.positions)}}).then(M=>{We.eyeLevels=M,console.info("eye levels (phone): "+M.map(z=>z.join(" ")).join("; ")+` in ${M.ms} ms`)},M=>console.warn("no eye levels; the near ones stay",M))};if(Rn?.length||R(),Rn&&Rn.length){We.lightenPending=!0;let Q=(ut.mesh||ut.pending)&&(ut.mesh||ut.pending).geometry;t2(Rn,I,{workerUrl:new URL("./simplify-worker.js?v="+Jo,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([Q])}).then(D=>{We.lightened=D;for(let M of Rn)M.userData.lod&&(or.add(M),fo.levelsOf(M));console.info("lightened (phone): "+D.map(M=>`${M[0]} ${M[1]} -> ${M[2]} near / ${M[3]} far tris`).join("; ")+` in ${D[0]?D[0][4]:0} ms`)},D=>{console.warn("lightening failed; the phone keeps every triangle",D),ba(ke,new Set([(ut.mesh||ut.pending)&&(ut.mesh||ut.pending).geometry]))}).finally(()=>{We.lightenPending=!1,We.lighten=performance.now(),R()})}if(pn.readyAt||(pn.readyAt=performance.now()),Ie){let Q=new ro,D=new Oe,M=new io;ut.seen=()=>{let z=ut.mesh;return!z||z.castShadow||!z.visible?!!z&&z.castShadow:(z.geometry.boundingSphere||z.geometry.computeBoundingSphere(),M.copy(z.geometry.boundingSphere).applyMatrix4(z.matrixWorld),M.radius+=1,D.multiplyMatrices(Ce.projectionMatrix,Ce.matrixWorldInverse),Q.setFromProjectionMatrix(D),Q.intersectsSphere(M))}}Ne.get("tier")==="phone"&&vn.wholeLadder()})()},e=>{Pi(AA),console.error("island_world.glb failed to parse",e),Xn("The island could not load.")});var q2=!0,wo=gp({renderer:Re,samples:et&&+Ne.get("msaa")||(Ie&&!IA?4:2),halfKuwahara:!1});b2=!0;R1(wo.target);et&&(window.POST=wo);var V2=up({renderer:Re,scene:ke,extraTextures:ca,build:Jo,overlay:Ne.has("stats"),tier:()=>({memory:Ie,touch:document.body.classList.contains("touch"),applied:pn.applied,ladderOn:pn.on}),load:()=>We,targets:()=>{let e=Re.domElement,o=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(o.push(...wo.targets()),$o){let n=$o.getRenderTarget();o.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return ia.light&&ia.light.shadow.map&&o.push({name:"shadow",w:ia.light.shadow.mapSize.x,h:ia.light.shadow.mapSize.y,bpp:8}),tc.cache&&o.push({name:"shadow cache",w:tc.cache.width,h:tc.cache.height,bpp:8}),o}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(Yt.on=!1);D2();function K2(e){q2=e}var{SUN:ia,placeSun:my,setLiveLight:Y2,updateShadowMapSize:py,updateShadowUniforms:gy}=Mp({scene:ke,oilSun:Mt,plasterLive:Kt,visibleSunOn:bA,shadow:dt,knobs:ft}),tc=Qp({renderer:Re,light:ia.light,knobs:ft});et&&(window.SHADOW_CACHE=tc);{let e=Re.shadowMap,o=e.render,n=to,t=new Se,a=n.uBranch.value.map(()=>new Se);e.render=function(...r){if(!(Ie&&ft.shadowHold&&ft.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return o.apply(this,r);let c=n.uFlutter.value,s=[gt.heave.value,gt.roll.value,gt.pitch.value];t.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((h,d)=>{a[d].copy(h),h.set(0,0)}),n.uFlutter.value=0,gt.heave.value=gt.roll.value=gt.pitch.value=0;try{return o.apply(this,r)}finally{n.uTrunk.value.copy(t),n.uBranch.value.forEach((h,d)=>h.copy(a[d])),n.uFlutter.value=c,[gt.heave.value,gt.roll.value,gt.pitch.value]=s}}}if(et){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:te,MathUtils:Do,camera:Ce,FLY:Eo,setCamMode:k2,restoreHero:MA,LOOKAT:SA,HOME_DROP:M2,postMat:wo.material,Wind:ls,WIND:Yt,placeSun:my,HORIZON:lc,applyHorizon:vi,COLLIDE:Dn,groundY:Ft,windowVariants:h0,TERRAIN_PROFILE:is,setPainterly:K2,setLiveLight:Y2,VISIBLE_SUN:gi,BUILD:Jo})}var vy=document.getElementById("fps"),K0=0,cA=performance.now(),aa=performance.now(),na=0,Ai=0,os=sr;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{aa=performance.now()},{passive:!0});var h2=0,Y0=performance.now(),lA=new te;function j2(){if(!_e.door||_e.state==="ready"||_e.pending||Ne.has("nohouse"))return;Ce.getWorldDirection(lA);let e=!1;for(let o of _e.doors){let n=o.x-Ce.position.x,t=o.z-Ce.position.z,a=Math.hypot(n,t);a>30||Math.abs(Ce.position.y-o.y)>3||(_e.state==="idle"&&a<20&&_e.prefetch(),a<4.5&&n*lA.x+t*lA.z>.35*a&&(e=!0))}_e.byDoor=e,e?ur().show(_e.state==="failed"?"try again":Mf.in,()=>{Eo.on||k2("fly"),Xo.releaseMovement(),_e.pending=!0,ur().show("0%",null),_e.state==="failed"&&(_e.state="idle"),_e.load()}):ur().hide()}var j0=F1(Re.getContext()),m2={position:new te,rotation:new Jt,projection:new Oe,w:0,h:0,remember(){this.position.copy(Ce.position),this.rotation.copy(Ce.quaternion),this.projection.copy(Ce.projectionMatrix),this.w=Re.domElement.width,this.h=Re.domElement.height},unchanged(){return this.w===Re.domElement.width&&this.h===Re.domElement.height&&this.position.distanceToSquared(Ce.position)<1e-8&&1-Math.abs(this.rotation.dot(Ce.quaternion))<1e-10&&this.projection.equals(Ce.projectionMatrix)}};Re.setAnimationLoop(e=>{if(!We.ready)return;let o=window.SCROLL;if(o?.busy&&!o.open&&(aa=performance.now(),o.inside)){Ai=na=0,Y0=aa,o.frame(e);return}let n=j0.ready(),t=performance.now(),a=_e.pending&&_e.state==="loading";if(a&&(ur().show(Math.min(99,Math.round(100*_e.progress))+"%",null),(!n||!vn.resizePending)&&m2.unchanged()&&(j0.slow||_e.view?.covered(Ce)))){Ai=na=0,Y0=t;return}(Xo.active()||Tr?.busy||Dr.busy||Ut&&Ut.moving)&&(aa=t);let r=!(Ut&&Ut.busy)&&t-aa>(os?2e4:2e3),c=ft.dragFps!==!1&&t-aa<400,h=r&&window.HOUSE_WALK?.cat?.inAction()?os?1e3/30:1e3/60:os?1e3/20:1e3/30,d=a?1e3/12:r?h:os&&!c?1e3/30:0;if(et&&(window.__rest={idle:r,minInterval:d,sinceInput:Math.round(t-aa),touch:os}),e>0||(e=t),d||(na=0),d){if(e<na-4)return;na=e-na>d?e+d:na+d}let m=performance.now(),f=Ai?e-Ai:m-Y0;Ai=e;let u=f/1e3,A=Math.min(u,r?1/15:1/30),l=Math.min(u,.1);if(pn.on&&pn.readyAt&&m-pn.readyAt>3e3&&!r&&!a&&vn.tierStep(f,m,os?40:20),pn.readyAt&&V2.frame(f),Y0=m,Dr.active){Yt.on&&(ls.step(A),ut.step(A)),Dr.busy||dA(l),Dr.near(),n&&(K0++,sc(e));return}Yt.on&&(h2+=A,ls.step(A),eo.step(A),to.step(A),ut.step(A)),Yt.t.value=h2,gn.update(l),sa.update(l),nc?.update(l),n&&J2(),Ut&&Ut.busy?Ut.tick(l):(Eo.on?dA(l):_2(l),j2(),Zo.tick(l)),Tr?.tick(l),oc.update(Ce.position,m/1e3),m-cA>=500&&(vy.textContent=`${Math.round(K0*1e3/(m-cA))} fps \xB7 wind ${ls.U.toFixed(1)} m/s`,K0=0,cA=m),!Eo.on&&!(Ut&&Ut.busy)&&(CA.update(),T2(null)),Ut&&Ut.near(Ce.position),n&&(K0++,sc(e),o?.busy&&o.after(A),_e.state==="loading"||_e.state==="idle"&&_e.byDoor?(m2.remember(),j0.submitted()):j0.clear())});var J0=!0,p2=-1,g2=0,wA=0;function J2(){vn.resizeForFrame()&&(Ce.aspect=innerWidth/innerHeight,Eo.fov0=R2(Ce.aspect),Ut?.busy||(Ce.fov=Eo.fov0),vi(),Zo.refit())}function sc(e=performance.now()){if(vn.resizePending&&J2(),Dr.active)return Dr.draw(e);window.HOUSE_WALK?.cat?.advance(e),wA++;let o=.5*Re.domElement.height*Math.abs(Ce.projectionMatrix.elements[5]),n=As.update(Math.hypot(Ce.position.x-to.cx,Ce.position.z-to.cz),o);if(As.main(),Ie){Z0.update(Ce);let s=or.update(Ce),h=performance.now();(ft.shadowHold&&ft.shadowEveryFrame!==!0?s||Math.abs(n-p2)>.05||h-g2>4e3:ft.shadowEveryFrame!==!1||(wA&1)===1)&&(J0=!0,p2=n,g2=h),Re.shadowMap.autoUpdate=!1,Re.shadowMap.needsUpdate=J0,J0=!1}Rr.update(Ce)&&(J0=!0),ft.eyeLevel!==!1&&(pA||gA)?.eye(Ce,o,ft.eyePx),$0.update(Ce),X0.update(Ce);for(let s of fi)s.update(Ce);cs&&cs.updateCamera(Ce,kr.level,Ut?.busy,Ut&&yt.SEAT),py(),gy(),Rh(Yt.t.value),ac.value=ft.lodOff?0:1,ft.mirrorKeep!==void 0&&(_A.value=ft.mirrorKeep),bc(Ce,1,ac.value>=.5,ft.lodRangeOff),zA.update(Ce),rs?.update(Ce,Re);let t=window.HOUSE_WALK,a=(t?t.byClosedWall:_e.byDoor)&&ft.doorView!==!1&&_e.view,r=ft.roomView!==!1&&t?.windows,c=Ut?.seated&&!Ie&&Re.shadowMap.autoUpdate&&ft.bankShadows!==!1&&Rp(Ce,Mt.value,to);try{if(c)for(let h of yA)h.castShadow&&(iA.push(h),h.castShadow=!1);let s=ft.sightLines===!1?null:hA;a&&a.begin(Ce,$o,sn,fi,s),r&&r.begin(Ce,t.doors,Re.shadowMap,yo,$o,sn,fi,ft.roomInMirror?null:Yo,ft.roomRanges!==!1,s,_e.view,ft.storeys!==!1?t.storeys:null),ft.turfCut!==!1&&rs?.cut(C2(Ce)),q2?wo.render(ke,Ce,ft):Re.render(ke,Ce)}finally{for(;iA.length;)iA.pop().castShadow=!0;K5(),r&&r.end(),a&&a.end()}}window.RENDER_ONCE=sc;et&&(window.BODIES=fo);window.STEP=e=>{Eo.on?dA(e):_2(e),j2()};window.HOUSE=_e;v2();
