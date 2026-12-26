import{$ as zA,A as Ra,B as ka,C as ji,D as on,E as Xc,F as $c,G as Ji,H as BA,I as IA,J as Xi,K as CA,L as SA,M as MA,N as Zc,O as QA,P as RA,Q as kA,R as $i,U as TA,Z as DA,a as Un,b as pt,ba as el,c as hA,ca as _A,d as qr,da as LA,ea as FA,fa as HA,g as pe,ga as NA,h as ut,ha as PA,i as zs,ia as GA,j as mA,ka as Ta,l as In,la as tl,ma as Zi,n as Cn,na as ol,o as yo,oa as OA,p as Er,pa as WA,q as ho,qa as e0,ra as UA,sa as t0,t as Vi,u as Sn,v as pA,w as Ki,x as gA,y as vA,z as br}from"./chunk-C2CK6PAR.js";import{a as Yi,b as jc,c as xA,d as Jc,e as yA,f as wA,g as EA,h as bA}from"./chunk-3RQDP7K3.js";import{$ as Uc,A as zo,Aa as Qe,B as _o,Bb as fA,C as Ba,Ca as $1,Cb as Ui,D as bn,Da as kt,Db as Ds,E as L1,Ea as Ni,Eb as AA,F as F1,Fa as Pi,G as H1,Ga as io,H as N1,Ha as Bn,Hb as uA,I as P1,J as G1,Ja as Z1,Jb as qi,K as O1,Ka as Gi,L as W1,La as Ts,M as Oc,Ma as qt,Mb as Kc,N as U1,Na as eA,Nb as dA,Oa as tA,Ob as Yc,Pa as Ma,Pb as qe,Qa as oA,Ra as Wn,T as Rs,U as Wc,V as uo,Va as qo,W as q1,X as V1,Xa as nA,Y as K1,Za as rA,_ as Ia,_a as aA,a as Gr,aa as Y1,b as Or,ba as Ct,c as S1,ca as Te,cb as sA,d as M1,da as Ca,e as Q1,eb as qc,f as Gc,fb as iA,g as ot,ga as bt,gb as cA,ha as wr,hb as Oi,i as R1,ia as j1,ib as lA,ja as jt,k as k1,ka as Z,kb as Wi,l as T1,la as ct,lb as Ur,m as D1,ma as Jt,mb as Vc,n as z1,na as Hi,o as Qs,oa as je,p as ba,qa as Sa,qb as Qa,r as On,ra as lt,ta as St,u as Yt,ua as ks,va as Be,w as Fi,wa as J1,x as Ao,xa as X1,y as _1,ya as Ye,z as Wr,za as et}from"./chunk-Y3J2SMRY.js";import"./chunk-WOT6VMZA.js";function qA(e,o,n=!0){let t=e.geometry,a=t.attributes._flower_root,r=t.index;if(!a||!r)return null;let A=[],f=[],m=new Map,u=t.attributes.position,d=new Z;for(let I=0;I<r.count;I+=3){let w=r.getX(I),x=Math.floor(a.getX(w)/12)*128+Math.floor(a.getZ(w)/12),b=m.get(x);b||(b={box:new ct,indices:[],ordinal:[],far:[],starts:[]},m.set(x,b));let E=o?.get(w);if(E){for(let g=0;g<E.length;g+=3)f.push(I),b.starts.push(I);b.far.push(...E),A.push(...E)}b.ordinal.push(I);for(let g=I;g<I+3;g++){let l=r.getX(g);b.box.expandByPoint(d.fromBufferAttribute(u,l)),b.indices.push(l)}}if(m.size<2)return null;let i=A.length?Uint32Array.from(f):null;i&&t.setIndex(new Be(new r.array.constructor(A),1));let s=e.matrixWorld.getMaxScaleOnAxis(),h=[];for(let[I,w]of m){let x=new et;for(let[B,C]of Object.entries(t.attributes))x.setAttribute(B,C);let b=w.indices.length,E=new r.array.constructor(b+w.far.length);E.set(w.indices),E.set(w.far,b),x.setIndex(new Be(E,1)),x.setDrawRange(0,b),x.boundingBox=w.box,x.boundingSphere=w.box.getBoundingSphere(new Jt);let g=w.box.clone().applyMatrix4(e.matrixWorld).getSize(d);x.boundingSphere.radius=(g.length()*.5+.52)/s;let l=new Qe(x,e.material);l.name=e.name+"_field_"+I,l.position.copy(e.position),l.quaternion.copy(e.quaternion),l.scale.copy(e.scale),l.updateMatrix(),l.matrixAutoUpdate=!1,l.customDepthMaterial=e.customDepthMaterial,l.castShadow=e.castShadow,l.receiveShadow=e.receiveShadow,l.renderOrder=e.renderOrder,l.userData=e.userData,e.parent.add(l);let y=w.box.clone().applyMatrix4(e.matrixWorld);h.push({mesh:l,ordinal:Uint32Array.from(w.ordinal),offset:b,region:y,far:w.starts.length?Uint32Array.from(w.starts):null,small:!1})}t.boundingSphere||t.computeBoundingSphere();let c=t.boundingSphere.clone().applyMatrix4(e.matrixWorld);function p(I,w){let x=0,b=I.length;for(;x<b;){let E=x+b>>>1;I[E]<w?x=E+1:b=E}return x*3}function v(I){let w=n?t.drawRange.count:1/0,x=I.position.distanceTo(c.center)>c.radius+21;e.visible=x,x&&i&&t.setDrawRange(0,p(i,w));for(let b of h){let{mesh:E,ordinal:g,offset:l,region:y,far:B}=b;if(x){b.small=!!B,E.visible=!1;continue}b.small=B&&y.distanceToPoint(I.position)>(n?b.small?10:13:b.small?15:19);let C=p(b.small?B:g,w);E.geometry.setDrawRange(b.small?l:0,C),E.visible=C!==0}}return{meshes:h.map(I=>I.mesh),update:v}}var _s=2*Math.PI,{sin:nn,cos:Da}=Math,Vr=e=>e-Math.floor(e),za=e=>Math.min(1,Math.max(0,e));function Lg(e){let o=atob(e),n=new Uint8Array(o.length);for(let r=0;r<o.length;r++)n[r]=o.charCodeAt(r);let t=new Float32Array(n.buffer),a=[];for(let r=0;r<t.length;r+=8)a.push({x:t[r],y:t[r+1],z:t[r+2],n:t[r+3],dx:t[r+4],h:t[r+5],dz:t[r+6],yellow:t[r+7]<0?void 0:t[r+7]>0});return a}async function VA(e,o){let n=e.geometry;if(!n.userData.plants)return!1;let t=new Map,a=Lg(n.userData.plants),r=new Z,A=e.matrixWorld.clone().invert(),f=a.length*86,m=new Float32Array(f*3),u=new Float32Array(f*3),d=new Uint16Array(f*2),i=new Uint16Array(f),s=new Uint8Array(f),h=new Uint8Array(f),c=new Uint8Array(f),p=new Uint32Array(a.length*3*80),v=0,I=0,w=0;function x(E,g,l){p[I++]=E,p[I++]=g,p[I++]=l}for(let E of a){let oe=function(ye,Ve,Ce,Le,X,ge,Ie,Ge){let ke=v++;return r.set(ye,Ve,Ce).applyMatrix4(A),m[ke*3]=r.x,m[ke*3+1]=r.y,m[ke*3+2]=r.z,u[ke*3]=g,u[ke*3+1]=l,u[ke*3+2]=y,d[2*ke]=Math.round(65535*za(ge)),d[2*ke+1]=Math.round(65535*za(Ie)),i[ke]=Math.round(65535*za(Le)),s[ke]=X,c[ke]=L,h[ke]=Math.round(255*za(Ge/1.5)),ke},Y=function(ye,Ve,Ce,Le,X){let ge=oe(ye,Ve,Ce,Le,0,0,X,.74);oe(ye,Ve,Ce,Le,0,1,X,1.08),K>=0&&(x(K,K+1,ge),x(ge,K+1,ge+1)),(X===0||X===.61||X===.95||X===1)&&J.push(ge),K=ge},fe=function(ye,Ve,Ce,Le,X,ge,Ie,Ge){let ke=Da(ye),ft=nn(ye),nt=Ve*ke-Ce*ft,It=Ve*ft+Ce*ke,At=nt*ie+Le*re;return oe(q+G*(k*At-z*It),N+G*(Le*ie-nt*re),U+G*(z*At+k*It),1,X,ge,Ie,Ge)};w&&!(w%32)&&await o(),w++;let{x:g,y:l,z:y}=E,B=Vr(nn(21.92*g+43.17*y)*31415.926),C=Vr(B*23.47),S=Vr(B*137.16),Q=Vr(B*317.13)*_s,k=Da(Q),z=nn(Q),T=nn(1.13*g+.62*y)*nn(.84*y-.45*g),R=B<.1+.15*Math.max(0,T)?3:B>.96+.1*Math.min(0,T)?4:E.yellow??C>.5?2:1,D=R===4,M=R===2,_=R===3,O=E.n&&E.h/E.n>.13&&E.h/E.n<.65,H=(O?E.h/E.n:.32+.1*C)*(.96+.28*(S-.42)+.068*T+(D?.19:M?-.04:_?-.08:0)),G=(.046+.018*C)*za(H*3.8+.14)*(D?.66:_?.77:M?.87:1),L=Math.round(255*za(H*2.45)),P=O?Math.min(.76,.57*H/Math.max(.001,Math.hypot(E.dx,E.dz)/E.n)):0,W=O?E.dx*P/E.n:.07*k,V=O?E.dz*P/E.n:.07*z,ee=(D?.07:.022)+.012*C,q=g+W+k*ee,N=l+H,U=y+V+z*ee,ne=v,te=[],J=[];t.set(ne,te);let K=-1;for(let ye of[0,.32,.61,.82]){let Ve=ye*ye,Ce=ye*(1.16-.16*ye),Le=D?.028*Ve:ee*Ve,X=g+W*Ce+k*Le,ge=l+ye*H,Ie=y+V*Ce+z*Le;if(Y(X,ge,Ie,Ve,ye),ye===0||ye>.7)continue;let Ge=Q+(ye<.5?2.56:-.42)+S*.8,ke=Da(Ge),ft=nn(Ge),nt=(ye<.5?.096:.072)*(.71+.49*C),It=(de,Ze,j,$)=>oe(X+(ke*de-ft*Ze)*nt,ge+j*nt,Ie+(ft*de+ke*Ze)*nt,Ve,6,.5+Ze*1.98,de,$),At=It(0,0,0,.67),st=It(.51,-.24,.37,.87),Mt=It(.52,0,.31,1.18),Pt=It(.55,.22,.4,.74),ao=It(1,0,.73+S*.19,1.21);te.push(At,st,ao,At,ao,Pt),x(At,st,Mt),x(At,Mt,Pt),x(st,ao,Mt),x(Mt,ao,Pt)}D&&(Y(q-.073*k,N+.002,U-.073*z,.86,.91),Y(q-.046*k,N+.026,U-.046*z,.96,.95),Y(q-.022*k,N+.014,U-.022*z,.995,.98)),Y(q,N,U,1,1);for(let ye=1;ye<J.length;ye++){let Ve=J[ye-1],Ce=J[ye];te.push(Ve,Ve+1,Ce,Ce,Ve+1,Ce+1)}let se=D?1.85+.28*C:.108+.5*Vr(B*52.1),ie=Da(se),re=nn(se),Ae=fe(0,0,0,-.145,7,.5,0,.68),we=v;for(let ye=0;ye<5;ye++)fe(ye*_s/5,.306,0,.066,7,ye/4,1,.89+.19*nn(ye*3+Q));for(let ye=0;ye<5;ye++)x(Ae,we+ye,we+(ye+1)%5);let Ee=D||M||_?5:8,ve=D?1.25:M?.71:_?.28:.31+.12*S,Re=fe(0,0,0,0,R,.5,0,.73),be=[];for(let ye=0;ye<Ee;ye++){let Ve=B*_s+_s*ye/Ee,Ce=.91+.167*Vr(B*27+9.13*ye),Le=(_?.335:D?.548:M?.5:.271)*Ce,X=ve*(.77+.47*Vr(ye*4.31+17*B)),ge=.99+.161*Da(Ve+Q-.45)+.103*nn(ye*71.3+B),Ie=(st,Mt,Pt,ao)=>fe(Ve,st*Ce,Mt*Le,Pt,R,.5+.5*Mt,st,ao*ge),Ge=Ie(.43,-.89,.39*X,.85),ke=Ie(.45,.91,.42*X,.98),ft=Ie(.748,-1,.8*X+.09,1.12),nt=Ie(.787,.98,.82*X+.073,.96),It=Ie(.96,-.491,X+.032,1.18),At=Ie(1,.4,.906*X,1.02);if(be.push(ft,At),M||D){let st=Ie(.591,0,.34*X,.81);x(Re,Ge,st),x(Re,st,ke),x(Ge,ft,st),x(ft,It,st),x(st,It,At),x(st,At,nt),x(st,nt,ke)}else x(Re,Ge,ke),x(Ge,ft,It),x(Ge,It,ke),x(ke,It,At),x(ke,At,nt)}for(let ye=0;ye<be.length;ye++)te.push(Re,be[ye],be[(ye+1)%be.length]);let ce=fe(0,0,0,0,5,.5,.5,.48),le=fe(0,0,0,D?.53:M?.302:.244,5,.5,.5,1.19),xe=v,De=D?5:M?6:8,_e=D?.107:M?.163:.193+.022*C,Pe=D?.344:M?.192:.122;for(let ye=0;ye<De;ye++){let Ve=_s*ye/De;fe(Ve,_e,0,Pe+.025*(ye%2),5,.5+.5*Da(Ve),.5+.5*nn(Ve),.89+.137*nn(Ve))}for(let ye=0;ye<De;ye++){let Ve=xe+ye,Ce=xe+(ye+1)%De;x(le,Ve,Ce),x(ce,Ce,Ve)}}if(v>f||I>p.length)throw Error("Flower field exceeded its bounds");let b=(E,g,l,y=!1)=>n.setAttribute(E,new Be(g.subarray(0,v*l),l,y));return b("position",m,3),b("_flower_root",u,3),b("uv",d,2,!0),b("_flower_flex",i,1,!0),b("flowerForm",s,1),b("flowerWind",c,1,!0),b("flowerTone",h,1,!0),n.deleteAttribute("normal"),n.setIndex(new Be(v<=65535?Uint16Array.from(p.subarray(0,I)):p.subarray(0,I),1)),n.computeBoundingBox(),n.computeBoundingSphere(),t}var KA=`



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
`;var Fg=.35,Hg=.7,Ls={top:7.75,fall:.812,ridge:-3.52};function Ng(e=0){let o=Fg+e,[n,t]=pt.x,[a,r]=pt.z,A=Math.SQRT1_2,f=Math.hypot(1,Ls.fall),m=[[1,0,0,t-o],[-1,0,0,-n-o],[0,0,1,r-o],[0,0,-1,-a-o],[0,-1,0,-.05]];for(let u of[1,-1])for(let d of[1,-1]){let i=u>0?t-o:n+o,s=d>0?r-o:a+o;m.push([u*A,0,d*A,A*(u*i+d*s-Hg)])}for(let u of[1,-1])m.push([0,1/f,u*Ls.fall/f,(Ls.top-1.3*e+u*Ls.fall*Ls.ridge)/f]);return m}var Pg=.55;function Fs(e,o=0){let n=o?null:Fs(e,Pg),t=new Ca().setFromMatrix4(e),a=new Z().setFromMatrixPosition(e),r=new Z,A=Ng(o).map(([w,x,b,E])=>(r.set(w,x,b).applyMatrix3(t),[r.x,r.y,r.z,E+r.dot(a)])),f=A.length,m=new Float64Array(f),u=Float64Array.from(A.flat()),d=e.clone().invert(),i=0,s=0,h=0;function c(w){if(r.copy(w).applyMatrix4(d),r.x>pt.x[0]-.1&&r.x<pt.x[1]+.1&&r.z>pt.z[0]-.1&&r.z<pt.z[1]+.1)return!1;n?.from(w),i=w.x,s=w.y,h=w.z;for(let x=0;x<f;x++)m[x]=A[x][0]*i+A[x][1]*s+A[x][2]*h-A[x][3];return!0}function p(w,x,b){let E=0,g=1;for(let l=0,y=0;l<f;l++,y+=4){let B=m[l],C=u[y]*w+u[y+1]*x+u[y+2]*b-u[y+3];if(B>0){if(C>=0)return!1;let S=B/(B-C);S>E&&(E=S)}else if(C>0){let S=B/(B-C);S<g&&(g=S)}if(E>=g)return!1}return!0}function v({min:w,max:x}){if(!p((w.x+x.x)/2,(w.y+x.y)/2,(w.z+x.z)/2))return!1;for(let b=0;b<8;b++)if(!p(b&1?x.x:w.x,b&2?x.y:w.y,b&4?x.z:w.z))return!1;return!0}function I({min:w,max:x}){for(let b=0,E=0;b<f;b++,E+=4)if(m[b]>0&&u[E]*(u[E]>0?w.x:x.x)+u[E+1]*(u[E+1]>0?w.y:x.y)+u[E+2]*(u[E+2]>0?w.z:x.z)-u[E+3]>=0)return!0;return!1}return{from:c,hides:v,apart:I,through:p,solid:!0,self:n}}var{cos:o0,sin:_a,abs:YA,PI:Gg}=Math,qn=-1.921;function jA(e,o,n){function f(d,i,s,h,c,p,v=.004){let I=pe(...d),w=pe(...i).sub(I),x=w.length();w.normalize();let b=(YA(w.y)>.92?pe(0,0,1):pe(0,1,0)).cross(w).normalize(),E=w.clone().cross(b),g=s/2,l=h/2,y=v,B=[[-g,-l+y],[-g+y,-l],[g-y,-l],[g,-l+y],[g,l-y],[g-y,l],[-g+y,l],[-g,l-y]],C=_a(8*p)*.246,S=o0(7*p)*.726,Q=(z,T)=>{let[R,D]=B[T%8],M=I.clone().addScaledVector(w,x*z).addScaledVector(b,R).addScaledVector(E,D),_=M.z<.798?.63:1,O=.53+.29*(1+D/l)+.18*YA(R)/g+.06*o0(p);return o(M,c,_*O,x*(z-.5)+C,S+.73*D+.64*R,-42,p)},k=e.mark().vertex;for(let z=0;z<8;z++)Q(0,z),Q(1,z);for(let z=0;z<8;z++){let T=k+z*2,R=k+(z+1)%8*2;e.face(T,R,T+1,R+1,!1),z>0&&z<7&&(e.face(k,R,T,void 0,!1),e.face(k+1,T+1,R+1,void 0,!1))}for(let z=0;z<16;z+=4){let T=k+z,R=k+(z+4)%16;e.farFace(T,R,T+1,R+1)}e.farFace(k,k+12,k+4,k+8),e.farFace(k+1,k+5,k+13,k+9)}function m(d,i,s,h){e.grid(3,8,(c,p)=>{let v=ut*c,I=h*(1-.93*p*p*p),w=pe(d+I*o0(v),i+I*_a(v),s+h*(1.71*p-1.56*p*p)-.001);o(w,p===1?5650464:p>0?13215074:5390387,.95+.31*_a(v))},!1)}let u=qn;for(let d of[-1,1]){let i=u+d*.322;f([i,.239,.746],[i,.436,.746],.049,.093,6571570,2),f([i,.386,.738],[i,.386,1.062],.062,.034,7557691,5),f([i,.267,.77],[i,.379,.997],.041,.036,7557691,6),m(i,.252,.793,.007)}f([u-.482,.413,.888],[u+.482,.413,.888],.328,.028,7557691,4),f([u-.478,.504,.769],[u+.478,.504,.769],.031,.153,6571570,1);for(let d of[-1,1]){let i=u+d*.474;f([i,.497,.747],[i,.497,1.023],.036,.177,8476727,d+4),f([i,.59,.74],[i,.59,1.028],.058,.03,9727815,d+7)}f([u-.492,.459,1.038],[u+.492,.459,1.038],.038,.084,8476727,3),f([u-.492,.544,1.038],[u+.492,.544,1.038],.038,.084,8476727,6),f([u-.5,.421,1.042],[u+.5,.421,1.042],.049,.021,6767919,8),f([u-.512,.59,1.043],[u+.512,.59,1.043],.058,.03,9727815,7);for(let d of[-1,1])for(let i of[.461,.536])m(u+d*.466,i,1.057,.006);e.grid(5,21,(d,i)=>{let s=.562+.008*_a(Gg*i)+.004*_a(27*d+4*i)+.003*o0(28*i+d),h=pe(u+(d-.5)*.932,s,1.026-.247*i);o(h,n(4732704,6309936,i),.64+.18*_a(13*d+6*i),2*d-1,i,-85,0)},[3,2])}var{cos:tt,sin:He,abs:n0,PI:wo}=Math,Og=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],nl=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],Wg=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function La(e,o,n,t){return a=>{let r=1-a;return e.clone().multiplyScalar(r*r*r).addScaledVector(o,3*r*r*a).addScaledVector(n,3*r*a*a).addScaledVector(t,a*a*a)}}function JA(e,o=[]){let n=[],t=new lt,a=new lt,r=[{vertex:0,near:0,far:0}],A=(x,b,E)=>t.set(x).lerp(a.set(b),E),f=pe(0,0,0),m=0,u=0;function d(x,b,E=1,g=0,l=0,y=0,B=0){let C=e.point(f.set(x.x+m,x.y-u,x.z),b,E);return n.push(Math.round(127*g),Math.round(127*l),y,Math.round(125*He(B*19.3))),C}function i(x,b,E,g,l){let y,B,C;e.grid(g,4,(S,Q,k)=>{if(!k){y=x(Q);let D=x(Q+.001).sub(x(Q-.001)).normalize();B=D.clone().cross(pe(1,0,.47)).normalize(),C=D.cross(B)}let z=ut*S,T=b+(E-b)*Q,R=y.clone().addScaledVector(B,T*tt(z)).addScaledVector(C,T*He(z));d(R,A(4608817,9349972,Q),.86+.26*tt(z+.5),2*S-1,Q,0,l)},[1,g>7?4:3])}function s(x,b,E,g,l,y,B=!1){let C=tt(b),S=He(b),Q=.59*He(y*7),k=He(y*3.4)>.26,z=B?k?5276754:9675598:k?7379288:10990417,T=B?4:E>.105?7:5,R=B?2:4;e.grid(T,R,(D,M)=>{let _=2*D-1,O=n0(_),F=He(wo*(.005+.99*M)),H=.96+.046*He(M*27+y)+.043*He(M*35+_),G=B?1+.13*He(11*M+y)+.086*tt(7*M):1,L=g*G*F**(B?.62:.86)*(.54+.97*M)*_*H,P=M*E,W=.218*E*He(y*4)*M*M,V=Q+.53*He(y*6+.7)*M+.128*He(7*M+y),ee=L*tt(V)+W,q=l*M+E*(.26*He(M*wo*.97)-.095*M*M)+L*He(V)+g*F*(.163*O+.132*He(M*8+y)*_),N=x.clone().add(pe(C*P-S*ee,q,S*P+C*ee));N.z=Math.max(.818,N.z);let U=k?1129520:1327920,oe=(.192+.73*M)*(.93+.15*He(y)),ne=.61+.28*M+.23*tt(b),te=(B?.98:1.06)*ne*(1-.22*_+.14*O+.09*He(M*7+y))*(.58+.51*Math.min(1,Math.max(0,(N.y-.54)*6.9)));d(N,A(U,z,oe),te,_,M,42,y)},[R,Math.ceil(T/2)])}function h(x,b,E){let[g,l,y,B,C,S,Q,k,z,T]=x,R=T>1,D=pe(qn+g,l,y),M=pe(B,C,S).normalize(),_=pe(0,1,0).cross(M).normalize(),O=M.clone().cross(_),F=N=>_.clone().multiplyScalar(tt(N)).addScaledVector(O,He(N)),H=(N,U,oe)=>D.clone().addScaledVector(M,Q*U).addScaledVector(F(N),Q*oe),G=E*3.81,L=b.clone().lerp(D,.43).add(pe(.03*He(E),.024,-.019*tt(E*4))),P=La(b,L,H(0,-1.06,0),D);i(P,.0039,.0027,8,E);let W=Math.atan2(y-b.z,qn+g-b.x);for(let N=0;N<(R?1:3);N++){let U=.229+N*.176+.026*He(E),oe=.096+.021*tt(E*7+N)-.017*N,ne=W+(N%2?1:-1)*(1.14+.45*tt(E+N));s(P(U),ne,oe,oe*(.298-.022*N),.034-.005*N+.022*tt(E*6+N),E+2.16*N)}for(let N=0;N<5;N++){let U=G+N*ut/5,oe=F(U-wo/2);e.grid(4,2,(ne,te)=>{let J=2*ne-1,K=-.195+.255*te+(R?.56*te*te:-.082*te*te),Y=.036+(R?.388:.516)*He(te*1.78),se=H(U,K,Y).addScaledVector(oe,Q*.15*J*(.04+He(te*wo)));d(se,A(3167288,9083457,te),ne===.5?1.14:.81,J,te,0,U)},!1)}let[V,ee,q]=Og[k];for(let N=0;N<z;N++){let U=G+2.49*N,oe=G+N*ut/z+.078*tt(U*6),ne=F(oe-wo/2),te=F(oe),J=.973+.064*tt(U*3),K=(R?.317:He(wo/z)*.99)*(.94+.14*He(U*7)),Y=T+.11*He(U*4)+.103*(N%2),se=.129*tt(U*5);e.grid(R?4:8,R?4:8,(ie,re)=>{let fe=2*ie-1,Ae=n0(fe),we=fe*fe,Ee=K*(.049+He(wo*(.009+.958*re))**.59)*(.61+.798*re),ve=re*re*re,Re=.045*(1-Ae)**3,be=.021*tt(fe*6+U)+.011*He(fe*14+U*4)-Re,ce=.038+J*re+ve*(be-.044*we),le=.012+re*(.14+Y*re)+ve*(se+.063*He(fe*6+U)-.19)+we*Ee*(.33+.14*tt(U))+.119*Ee*fe*(He(U*8)+.61)+.011*re*He(9*fe+U*3);R&&(ce=.032+.38*He(2.55*re),le=.012+re*1.04-.079*ve*we);let xe=D.clone().addScaledVector(te,Q*ce).addScaledVector(ne,Q*Ee*fe).addScaledVector(M,Q*le),De=re<.5?A(V,ee,Math.min(1,2.3*re)):A(ee,q,2*re-1),_e=(.86+.052*re+.081*tt(oe))*(.96+.129*fe+.087*tt(2*wo*fe+U)*re-.172*Ae**4);d(xe,De,_e,fe,re,85,U)},R?[2,2]:[4,3])}if(R){e.grid(3,8,(N,U)=>{let oe=H(N*ut,.788+.279*U,.245*tt(wo*.5*U));d(oe,A(V,ee,U),.69+.26*U)},[2,3]);return}e.grid(4,12,(N,U)=>{let oe=N*ut,ne=H(oe,.026+.172*He(wo*.5*U),.186*tt(wo*.5*U));d(ne,A(9782044,k===0?16761134:16230950,U),.76+.42*U+.12*He(oe),2*N-1,U,127,G)},[3,2]);for(let N=0;N<15;N++){let U=G+N*ut/15+.066*He(N*7),oe=.029+.008*tt(U*8),ne=H(U,.145+.044*He(U*7),.234+.035*tt(U*7+G)),te=H(U,.032,.14),J=F(U-wo/2),K=ne.clone().addScaledVector(M,Q*.034),Y=ne.clone().addScaledVector(M,-Q*.034),se=d(te.clone().addScaledVector(J,-Q*.013),11883814),ie=d(te.clone().addScaledVector(J,Q*.013),11883814),re=d(ne.clone().addScaledVector(J,-Q*.013),16766055),fe=d(ne.clone().addScaledVector(J,Q*.013),16766055);e.face(se,ie,re,fe,!1);let Ae=d(K,16772225,1.34),we=d(Y,12938258),Ee=N%3===1?16759848:16765510;for(let ve=0;ve<4;ve++)d(ne.clone().addScaledVector(F(U+ve*wo/2),oe*Q),Ee,.98+.14*He(U+ve));for(let ve=0;ve<4;ve++){let Re=we+1+ve,be=we+1+(ve+1)%4;e.face(Re,be,Ae,void 0,!1),e.face(be,Re,we,void 0,!1)}}}function c(x,b,E){let[g,l,y]=b,B=Math.atan2(y,g),C=pe(x.x+g,l,x.z+y),S=La(x,x.clone().add(pe(.065*g,.104,.017)),C.clone().add(pe(-.36*g,.027,-.26*y)),C);i(S,.004,.0021,5,E);for(let Q=0;Q<6;Q++){let k=Q*2.4+E,z=Q>>1,T=.387+.227*z+.037*(Q%2),R=.113+.023*tt(k)-.009*z,D=.052-.011*z+.038*He(4*k),M=B+(Q%2?1:-1)*(.765+.481*tt(k)+.26*z)+.298*He(E);s(S(T),M,R,R*(.287+.059*tt(3*k)),D,k)}s(C,B+.132*He(E),.097+.028*He(E*8),.03,.016+.027*tt(E),E)}function p(x){for(let{x:E,z:g,seed:l,shoots:y,heads:B,buds:C}of x){r.push(e.mark());let S=pe(qn+E,.541,g),Q=La(S,pe(S.x,.584,g+.011),pe(S.x-.025*He(l),.617,g),pe(S.x+.025*tt(l),.655,g+.026));i(Q,.0061,.0042,5,l);for(let k=0;k<y.length;k++){let z=l+k*.896,T=S.clone().add(pe(.043*tt(z*3),0,.048*He(z)));c(T,y[k],z)}for(let k=0;k<C.length;k++)h([...C[k],5,1.18],Q(.46+k*.16),l+2.35+k);for(let k=0;k<B.length;k++)h(B[k],Q(.52+.148*k),l+.91*k)}for(let E=0;E<8;E++){let g=E*2.48+(x===nl?.9:1.8),l=pe(qn-.397+.112*E,.548,.969+.019*He(g)),y=l.clone().add(pe(.026*tt(g),.097+.025*He(g*23),.051)),B=La(l,l.clone().add(pe(0,.059,.01)),y.clone().add(pe(.021,0,-.03)),y);i(B,.0029,.0023,4,g);for(let C=0;C<5;C++){let S=g+C*2.379;s(B(.641+.089*C),1.57+2.49*tt(S),.096+.022*He(S),.032,.017+.013*tt(S*3),S,!0)}}r.push(e.mark());let b=x===nl?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[E,g,l,y]of b){let B=pe(qn+E,.548,.951),C=pe(B.x+.332*l,.623,1.094),S=La(B,B.clone().add(pe(.014,.151,.061)),C.clone().add(pe(-.005,.046,0)),C),Q=pe(B.x+l,g,1.104+.021*tt(y)),k=La(C,C.clone().add(pe(.017,.48*(g-.623),.021)),Q.clone().add(pe(.035*He(y),.031,.013)),Q);i(S,.003,.0026,6,y),i(k,.0026,.0013,6,y);for(let T=0;T<3;T++){let R=y+2.4*T;s(S(.31+.189*T),1.57+He(R),.094+.019*He(R),.033,.006+.026*tt(R),R)}let z=Math.ceil((.66-g)*29);for(let T=0;T<=z;T++){let R=T/z,D=k(R),M=y+3.71*T,_=(.054+.014*tt(M))*(1-.32*R),O=T===z?.21*He(M):(T%2?1:-1)*(.794+.35*He(M)),F=-.143+.63*tt(M*3);e.grid(5,4,(H,G)=>{let L=2*H-1,P=L*.413*_*He(wo*(.005+.99*G))**.66*(1.36-.767*G),W=_*G-.29*n0(P),V=pe(D.x+He(O)*W+tt(O)*P,D.y-tt(O)*W+He(O)*P,D.z+.28*_*He(wo*G)+.24*n0(P)+F*P+.25*W),q=T>=z-2?10795347:tt(M)>.49?7442767:6133577;d(V,A(1654311,q,.36+.63*G),.834-.197*L+.127*He(M*7),L,G,42,M)},[4,3])}}jA(e,d,A)}p(nl),m=5.838-qn,u=.043,p(Wg);let v=e.finish("Kitchen wildflowers"),I=v.geometry,w=new Int8Array(4*I.attributes.position.count);w.set(n,r[1].vertex*4);for(let x=0;x<o.length;x+=5)w.set([Math.round(127*o[x+1]),Math.round(127*Math.min(1,o[x+2])),o[x+3],Math.round(125*He(o[x+4]*19.3))],o[x]*4);return I.setAttribute("floret",new J1(w,4,!0)),Ug(v,r,e.mark()),v}function Ug(e,o,n){let t=e.geometry,a=t.attributes.position,r=pe(0,0,0),A=new je,f=new io;for(let E=0;E<o.length;E++){let g=o[E],l=(o[E+1]??n).vertex;g.box=new ct;for(let y=g.vertex;y<l;y++)g.box.expandByPoint(r.fromBufferAttribute(a,y));g.box.expandByScalar(.195),g.wide=g.box.clone().expandByScalar(.15)}let m=null;e.onBeforeShadow=()=>{let E=e.userData.lod;E.near===t.index&&!t.drawRange.start&&t.drawRange.count===1/0&&(m=t.index,t.setIndex(E.far))},e.onAfterShadow=()=>{m&&t.setIndex(m),m=null};let{near:u,far:d}=e.userData.lod,i=o[1].near-o[1].far,s=new Be(new u.array.constructor(d.count+i),1);s.array.set(u.array.subarray(0,o[1].near)),s.array.set(d.array.subarray(o[1].far),o[1].near);for(let E of[...o,n])E.mixed=E.far?E.far+i:0;let h=pe(qn,.705,.924),c=pe(5.838,.662,.924),p=pe(0,0,0),v=!1,I=!1,w=null,x=pe(4.666,1.216,-8.097),b=(E,g)=>r.copy(E).applyMatrix4(e.matrixWorld).distanceToSquared(p)>g*g;e.onBeforeRender=(E,g,l)=>{if(t.drawRange.start||t.drawRange.count!==1/0||l.isArrayCamera||t.index!==u&&t.index!==d)return;let y=t.index===u?"near":"far";p.setFromMatrixPosition(l.matrixWorld),y==="near"&&b(h,6)&&b(c,6)&&(y=b(x,6)?"far":"mixed",t.setIndex(y==="far"?d:s),I=!0),A.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse).multiply(e.matrixWorld),f.setFromProjectionMatrix(A);let B=0,C=o.length;w||=Fs(new je);let S=w.from(r.copy(p).applyMatrix4(A.copy(e.matrixWorld).invert())),Q=z=>!f.intersectsBox(z.box)||S&&w.self.hides(z.wide);for(;B<C&&Q(o[B]);)B++;for(;C>B+1&&Q(o[C-1]);)C--;if(!B&&C===o.length)return;let k=(o[B]??n)[y];t.setDrawRange(k,(o[C]??n)[y]-k),v=!0},e.onAfterRender=()=>{I&&t.setIndex(u),I=!1,v&&t.setDrawRange(0,1/0),v=!1}}function XA(e){e.uniforms.uGardenBrush=yo(),e.uniforms.uTimber=In(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=Er+Cn+`varying vec4 vFloret;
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
    }`)}var{sin:Ke,cos:Rt,abs:qg,PI:Br}=Math,Hs={x:1.466,y:2.511,z:-8.026,pitch:.36},Vg=[.12,.42,.68,.88,.99,1,.86,.4],Kg=[.1,.42,.74,.93,.97,.78,.46,.02];function ZA(e,o,n,t,a,r,A,f,m,u=!1){let d=u?Vg:Kg,i=d.length-1;e.grid(i,4,(s,h,c,p)=>{let v=2*s-1,I=Math.abs(v),w=u?0:.05*Ke(h*23+m)+.04*Ke(h*37+v*2),x=d[p]*(1+w*I),b=h*h*h,E=u?h+b*(.05*I-.075*(1-I)**2+.02*Ke(v*7+m)):h-.03*I*h,g=u?(.52*v*v*x+h*h)*.64+b*(.1*Ke(v*4+m)-.16*I*I)+.06*Ke(m*3)*v:(.3*I*x+h*h)*.64+.1*I*Ke(h*15+m+v*2)*x,l=n.clone().addScaledVector(t,E).addScaledVector(a,v*x).addScaledVector(r,g);o(e.point(l,r0(A,f,h),(u?.98+.05*v:1.04-.09*v-.05*I)*(.78+.3*h)),v,h,u?85:42,m)},[4,u?5:4])}var Yg=new lt,jg=new lt,r0=(e,o,n)=>Yg.set(e).lerp(jg.set(o),Math.min(1,n*1.55)),$A=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function Jg(e,o,n,t,a,r,A,f,m,u){e.grid($A.length-1,2,(d,i,s,h)=>{let[c,p]=$A[h],v=2*d-1,I=s===1?Math.max(0,c):c,w=.2*Ke(Br*Math.max(0,c))-.17*c*c,x=n.clone().addScaledVector(a,A*I).addScaledVector(t,A*p*v).addScaledVector(r,A*(w-.24*p*Math.abs(v)));o(e.point(x,r0(f,m,.18+.62*p*Math.abs(v)+.3*Math.max(0,c)),(s===1?1.26:.88+.14*v)*(.86+.12*Rt(u*5))),v,Math.max(0,c),42,u)},[2,3])}function Xg(e,o,n,t,a,r,A,f=5){let m=t.clone().normalize(),u=pe(0,1,0).cross(m).normalize(),d=m.clone().cross(u);for(let s=0;s<f;s++){let h=ut*s/f+A,c=a*(f===5?.54:.31),p=u.clone().multiplyScalar(Rt(h)).addScaledVector(d,Ke(h)).multiplyScalar(a*(1+.13*Ke(s*13+A))),v=d.clone().multiplyScalar(Rt(h)*c).addScaledVector(u,-Ke(h)*c);ZA(e,o,n,p,v,m.clone().multiplyScalar(a*(.39+.26*Rt(5*s+A))),...r,A+s*2.4,!0)}let i=(s,h,c)=>n.clone().addScaledVector(m,a*h).addScaledVector(u,a*c*Rt(s)).addScaledVector(d,a*c*Ke(s));e.grid(3,8,(s,h)=>{let c=s*ut;o(e.point(i(c,.02+.17*Ke(Br*.5*h),.19*Rt(Br*.5*h)),r0(10115614,15905340,h),.78+.36*h+.1*Ke(c)),2*s-1,h,127,A)},[2,3]);for(let s=0;s<11;s++){let h=s*ut/11+A,c=.17+.05*Ke(s*7),p=.27+.04*Rt(s*5+A),v=e.point(i(h,c-.03,p-.045),14257954,.9),I=e.point(i(h-.13,c+.02,p),16764764,1),w=e.point(i(h+.13,c+.02,p),15773754,1),x=e.point(i(h,c+.05,p+.045),16770442,1.1);e.face(v,I,w,x,!1)}}function eu(){let e=zs({lod:!0}),o=[],n=(A,f,m,u,d)=>o.push(A,f,m,u,d),t=[14268539,16773589],a=[12546915,15314325],r=1.09;e.grid(3,24,(A,f)=>{n(e.point(pe(3.71+1.91*A,r+.007*Ke(Br*f)+.0035*Ke(41*A+4*f)+.003*Rt(29*f+23*A),-8.178+.332*f),r0(4140828,5915949,f),.62+.17*Ke(31*A+6*f)),2*A-1,f,-85,0)},[3,3]);for(let[A,f,m,u,d]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let i=pe(A,1.137,-8.051+.034*Ke(u)),s=pe(A,r-.004,i.z);for(let h=0;h<18;h++){let c=u+h*2.4,p=.095+.07*(.5+.5*Ke(h*4+u)),v=pe(p*Ke(c)+m*.5,f*(.48+.48*Rt(h*3.7))+.055,p*Rt(c)-.042),I=i.clone().addScaledVector(v,.31);e.tube(s,I,.0038,.0024,6844732,4,!1);let w=.029+.012*(.5+.5*Ke(h*2.3+u));ZA(e,n,I,v,pe(w*Rt(c),.012*Ke(h),-w*Ke(c)),pe(.002,-.105,-.029),h%3?4807993:4875079,h%3?9281112:9218677,c)}for(let h of d){let c=i.clone().add(pe(m*.36+.055*Rt(h),.141,-.06+.033*Ke(h))),p=c.clone().add(pe(.073*Ke(h)+m,f+.053*Rt(4*h),-.084+.063*Rt(h)));e.tube(s,c,.004,.003,7963731,5,!1),e.tube(c,p,.003,.002,9543773,5,!1),mA(e,c,h,.017,.054,.083,5598023,10200425,.019);let v=u===3||u===5||u===7||u===15;Xg(e,n,p,pe(.72*Ke(h),.61+.44*Ke(3*h),-.87),.037+.011*Rt(7*h),v?a:t,h,v?5:8)}}for(let[A,f,m,u]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let d=s=>pe(A+m*s+.024*Ke(s*6+A*4),1.205+.035*Ke(Br*Math.min(1,s*5))-f*s,-8.185-.095*Math.min(1,s*5)-.012*Ke(s*7+A*9)),i=d(0);e.tube(pe(A-.01,r-.004,-8.115),i,.0036,.0034,7039551,4,!1);for(let s=1;s<=u;s++){let h=s/u,c=d(h),p=s*2.4+A*31,v=s%2?1:-1;e.tube(i,c,.0034-.0016*h,.0032-.0018*h,7039551,4,!1);let I=(.066-.026*h)*(1+.16*Ke(p)),w=v*(.62+.34*Ke(p*1.7))*(1-.45*(s===u)),x=pe(Rt(w),-Ke(w),.16*Ke(p*2.3)).normalize(),b=pe(.25*v*Rt(p),.34+.16*Ke(p*3),-1).normalize(),E=b.clone().cross(x).normalize();E.y>0&&E.negate();let g=c.clone().addScaledVector(x,v*(.026-.012*h)).add(pe(0,.006,-.012-.006*Ke(p)));Jg(e,n,g,x,E,b,I,h>.8?6586943:s%2?2902581:4088640,h>.8?11846760:s%2?6061385:9415004,p),i=c}}return JA(e,o)}var rl={x:[3.966,5.366],old:(e,o,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&o>.64&&o<.87&&n>-8.09&&n<-7.8};function tu(){let e=zs({lod:!0}),o=5260085,n=8743241;function t(d,i,s,h,c,p,v,I=0){let w=[];for(let b of[-1,1])for(let E of[-1,1])for(let g of[-1,1]){let l=E*c*.5,y=g*p*.5;w.push(pe(d+b*h*.5,i+l*Rt(I)-y*Ke(I),s+y*Rt(I)+l*Ke(I)))}function x(b,E,g,l,y){let B=e.point(w[b],v,y),C=e.point(w[E],v,y);e.face(B,C,e.point(w[g],v,y),e.point(w[l],v,y))}x(0,2,4,6,1),x(1,5,3,7,.68),x(0,1,2,3,.61),x(4,6,5,7,.84),x(2,3,6,7,1.23),x(0,4,1,5,.45)}let a=[8685940,8292471,8555900,7898229,8884603];for(let d of[4.6655,-1.6345])for(let i of[-1,1]){let s=d+i*.857,h=2.815+.011*Ke(6*s);for(let c=0;c<5;c++){let p=c*13+s,v=s+(c-2)*.099,I=h+.009*Rt(p*4),w=1.277+.012*Ke(p*7);t(v,I+w*.5,-7.854,.097,w,.061,a[(c+(i===1?2:0))%5]);for(let x=0;x<7;x++){let b=v+.043*Ke(7*x+p),E=I+(x%2?1.276:0),g=(x%2?-1:1)*(.062+.057*Ke(3*x+p)),l=-7.8856,y=e.point(pe(b-.008,E,l),11442037),B=e.point(pe(b+.006,E,l),11836280);e.face(y,B,e.point(pe(b+.003,E+g,l),9011560))}}for(let c of[.19,1.071]){let p=h+c;t(s,p,-7.901,.5,.079,.039,7633766),t(s,p+.038,-7.926,.5,.009,.009,10921346),t(s-i*.117,p,-7.926,.31,.028,.011,o),e.tube(pe(s-i*.267,p-.038,-7.92),pe(s-i*.267,p+.038,-7.92),.014,.014,o,7);for(let v of[0,.19])e.blob(s-i*v,p,-7.935,.01,.01,.005,10059869,0,4)}}let r=Hs.x;for(let d of[-1,1]){let i=r+.643*d;t(i,2.33,-7.837,.063,.394,.081,6902584),t(i,2.449,-8.046,.058,.062,.47,8020550,-Hs.pitch),t(i,2.321,-8.036,.064,.063,.428,n,.56)}for(let d=0;d<10;d++){let i=r+(d-4.5)*.165,s=.011*Rt(d*1.35)-.016*Ke(d*Br/9);t(i,Hs.y+s*.4,Hs.z,.163,.044,.598+.016*Ke(d*3),[8744275,9599835,9008734][d%3],-Hs.pitch)}t(r,2.373,-8.289,1.683,.079,.054,7757896),t(r,2.417,-8.302,1.695,.019,.058,10127725);for(let d of rl.x){t(d,.706,-7.806,.062,.3,.052,6046258),t(d,.836,-7.964,.056,.04,.3,6703670);let i=7,s=.021,h=[];for(let c=0;c<=i;c++){let p=c/i*Br/2,v=.232,I=.594+v*Ke(p),w=-7.826-.25*(1-Rt(p)),x=pe(0,.25*Ke(p),v*Rt(p)).normalize(),b=.019+.007*qg(2*c/i-1);h.push([-1,1].map(E=>[-1,1].map(g=>pe(d+g*s,I+E*b*x.y,w+E*b*x.z))))}for(let c=0;c<i;c++){let[p,v]=[h[c],h[c+1]],I=6440757,w=.62+.4*c/i,x=(b,E,g,l,y)=>e.face(e.point(b,I,y),e.point(E,I,y),e.point(g,I,y),e.point(l,I,y));x(p[0][0],p[0][1],v[0][0],v[0][1],1.25-w*.5),x(p[1][1],p[1][0],v[1][1],v[1][0],w),x(p[0][1],p[1][1],v[0][1],v[1][1],.88),x(p[1][0],p[0][0],v[1][0],v[0][0],.88)}}let A=2.377,f=-8.098,m={x:A,z:f,plate:e.mark().vertex};t(A,2.027,-7.824,.105,.239,.064,o),m.arm=e.mark().vertex,t(A,2.082,-7.962,.032,.034,.341,o),e.tube(pe(A,2.08,f),pe(A,1.961,f),.012,.012,o),m.hood=e.mark().vertex,e.tube(pe(A,1.89,f),pe(A,1.993,f),.167,.029,6969410,8),m.glass=e.mark().vertex,e.tube(pe(A,1.626,f),pe(A,1.895,f),.096,.126,14797206,8),m.cage=e.mark().vertex;for(let d=0;d<8;d++){let i=d*Br/4;e.tube(pe(A+.096*Rt(i),1.627,f+.096*Ke(i)),pe(A+.126*Rt(i),1.89,f+.126*Ke(i)),.009,.009,o,5)}m.foot=e.mark().vertex,e.tube(pe(A,1.581,f),pe(A,1.645,f),.048,.119,o,8),m.end=e.mark().vertex;let u=e.finish("Weathered shutters, rain board and lantern");return u.material.userData.lantern=m,u}var a0=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],ou=[3.215,3.375],$g=.112;var Mn=e=>e.toFixed(4),nu=({foot:e,lean:o})=>`vec2(${Mn(e[0])}, ${Mn(e[2])}) + vec2(${Mn(o[0])}, ${Mn(o[1])}) * (p.y - ${Mn(e[1])})`,ru=`
float wRound(vec2 p, float n) { vec2 i = floor(p), u = p - i; u = u * u * (3. - 2. * u); float a = mod(i.x, n), b = mod(i.x + 1., n); return mix(mix(wHash(vec2(a, i.y)), wHash(vec2(b, i.y)), u.x), mix(wHash(vec2(a, i.y + 1.)), wHash(vec2(b, i.y + 1.)), u.x), u.y); }
vec3 linePosts(vec3 c, vec3 calm, vec3 p, float near) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${nu(a0[1])} : ${nu(a0[0])}); float r = length(d), up = p.y - (second > .5 ? ${Mn(a0[1].ground)} : ${Mn(a0[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${Mn($g)} || p.y > 3.62) return c;
  float round_ = turn + .5, inLash = step(${Mn(ou[0])}, p.y) * step(p.y, ${Mn(ou[1])}) * smoothstep(.081, .085, r);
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
`;var s0=1e-4,Vn=48;function au(e,o,n=[]){let t=new Int16Array(e*4);for(let A=0;A<e;A++)t[A*4+3]=1;let a=new Int8Array(e).fill(-1),r=new Uint32Array(e);return o.forEach(({ids:A},f)=>A.forEach((m,u)=>{a[m]=f,r[m]=u})),o.forEach(({ids:A,at:f},m)=>{let u=A.map(f),d=0,i=0;for(let[g,l]of u)d=Math.max(d,g),i=Math.max(i,l);let s=new Float32Array(Vn).fill(-1),h=new Float32Array(Vn).fill(9),c=new Float32Array(Vn).fill(-9),p=(g,l)=>Math.min(Vn-1,Math.max(0,Math.floor(g/l*Vn))),v=(g,l)=>{let y=p(g,d),B=p(l,i);s[y]=Math.max(s[y],l),h[B]=Math.min(h[B],g),c[B]=Math.max(c[B],g)};for(let[g,l]of u)v(g,l);for(let g=0;g<n.length;g++){let l=n[g],y=n[g%3===2?g-2:g+1];if(l>y||a[l]!==m||a[y]!==m)continue;let[B,C]=u[r[l]],[S,Q]=u[r[y]],k=Math.ceil(2*Vn*Math.max(Math.abs(S-B)/d,Math.abs(Q-C)/i));for(let z=1;z<k;z++)v(B+(S-B)*z/k,C+(Q-C)*z/k)}let I=g=>g.map((l,y)=>{let B=[g[y-1],l,g[y+1]].filter(C=>C!==void 0&&Math.abs(C-l)<.03);return B.reduce((C,S)=>C+S,0)/B.length}),w=I(s),x=I(h),b=I(c),E=(g,l,y)=>{let B=Math.min(Vn-1,Math.max(0,l/y*Vn-.5)),C=Math.floor(B),S=Math.min(Vn-1,C+1);return Math.abs(g[C]-g[S])>.05?g[p(l,y)]:g[C]+(g[S]-g[C])*(B-C)};u.forEach(([g,l],y)=>{let B=Math.max(0,Math.min(E(w,g,d)-l,g-E(x,l,i),E(b,l,i)-g)),C=A[y]*4;t[C]=g/s0,t[C+1]=l/s0,t[C+2]=B/s0,t[C+3]=m+2})}),t}var Zg=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${ru}
vec3 washed(vec3 c, vec3 calm, vec4 q) {
  float near = 1. - smoothstep(9., 18., 1. / gl_FragCoord.w); if (near <= 0.) return c; if (q.w < 1.5) return linePosts(c, calm, q.xyz, near);
  vec2 p = q.xy; float hem = q.z, own = floor(q.w + .5), px = max(length(fwidth(p)), .00005), shirt = own < 3.5 || own > 5.5 && own < 6.5 ? 1. : 0.;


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
`;function su(e){let o=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(t,a)=>{o?.call(e,t,a),t.vertexShader=`attribute vec4 aCloth; attribute vec4 aDye; varying highp vec4 vCloth; varying vec4 vDye;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${s0}, aCloth.w); vDye = vec4(aDye.rgb * aDye.rgb, aDye.a);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);`),t.fragmentShader=`varying highp vec4 vCloth; varying vec4 vDye;
`+Zg+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(mix(vDye.rgb, diffuseColor.rgb, vDye.a), mix(vDye.rgb, diffuse * texture2D(map, vMapUv, 2.).rgb, vDye.a), vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:Kr,cos:Fa,PI:lu,min:Yr,max:jr,abs:Ha,hypot:al,asin:e3,floor:t3}=Math,sl=lu*2,Na=(e,o,n)=>{let t=Yr(1,jr(0,(n-e)/(o-e)));return t*t*(3-2*t)},Xt={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},o3=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],i0=e=>{let o=Yr(21.9999,jr(0,(e+2.75)/.25)),n=t3(o),t=o-n,a=u=>o3[Yr(22,jr(0,u))],[r,A,f,m]=[a(n-1),a(n),a(n+1),a(n+2)];return A+.5*t*(f-r+t*(2*r-5*A+4*f-m+t*(3*(A-f)+m-r)))},Ir=[[.6,.57,.49],[.68,.62,.52]],il=[[-2.43,.05,.03,[.609,.4,.052],[.6,.375,.048]],[-2.076,-.07,-.02,[.599,.405,.07],[.56,.35,.04]],[-1.765,.04,.05,...Ir],[-1.256,-.09,.02,...Ir],[-.844,.06,-.04,...Ir],[-.378,-.03,.03,...Ir],[-.187,.08,.02,...Ir],[.529,-.05,-.04,...Ir],[.859,.03,.04,[.349,.101,.094],[.539,.169,.141]],[1.162,-.08,-.02,[.389,.111,.109],[.557,.182,.148]],[1.467,.07,.03,...Ir],[2.023,.02,-.05,...Ir],[2.212,-.06,.03,[.68,.6,.47],[.8,.71,.55]]],Kn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},n3=(e,o,n)=>{let t=e-Xt.mid[0],a=n-Xt.mid[1],r=t*Xt.along[0]+a*Xt.along[1];return[r,t*Xt.across[0]+a*Xt.across[1]-Xt.off,o-i0(r)]},c0=(e,o,n)=>[Xt.mid[0]+e*Xt.along[0]+(o+Xt.off)*Xt.across[0],n+i0(e),Xt.mid[1]+e*Xt.along[1]+(o+Xt.off)*Xt.across[1]];function fu(e,o){let n=e.attributes.position,t=n.count,a=new Uint8Array(t),r=new Uint8Array(t*4).fill(255),A=[];for(let f=0;f<t;f++){let[m,u,d]=n3(n.getX(f),n.getY(f),n.getZ(f));if(Ha(m)>2.6||d<-.2||d>.075||Ha(u)>.11)continue;let i=il[0];for(let x of il)Ha(x[0]-m)<Ha(i[0]-m)&&(i=x);let s=Ha(m-i[0]),h=o(f),c=m>2.262||m<-2.475,p=(!h||c)&&al(u,d)<(c?.024:.0175),v=!h&&s<.034&&d>.004;if(p||v){a[f]=1;let x=Yr(1,.0028/jr(1e-4,al(u,d))),b=s<(c?.3:.17)?i[0]+Math.sign(m-i[0])*Yr(s,.016):m;n.setXYZ(f,...c0(b,u*x,d*x))}else{let x=(1-Na(.013,.062,s))*(1-Na(-.08,-.165,d));if(x>0){let b=jr(-Kn.nip,Yr(Kn.nip,u*.16));n.setXYZ(f,...c0(m,u+(b-u)*x,d))}}!h&&s<(Ha(m)>2.45?.07:.3)&&A.push(f);let I=jr((1-Na(.03,.046,s))*(1-Na(-.078,-.112,d)),a[f]?1:1-Na(.018,.03,al(u,d)));if(I<=0||s>.3)continue;let w=i[u>0?3:4];for(let x=0;x<3;x++)r[f*4+x]=255*Math.sqrt(w[x]);r[f*4+3]=255*(1-I)}return e.setAttribute("aDye",new Be(r,4,!0)),n.needsUpdate=!0,{strays:A,gone:a,thin:f=>{let m=f.array,u=[];for(let d=0;d<m.length;d+=3)a[m[d]]&&a[m[d+1]]&&a[m[d+2]]||u.push(m[d],m[d+1],m[d+2]);return new Be(new m.constructor(u),1)}}}var iu=0,cu=1,r3=2,a3=3;function s3(){let e=Vi(),o=Kn.r,n=A=>{let f=A?14:6;il.forEach(([d,i,s],h)=>{e.id=h;let c=1+.05*Kr(h*5.1),p=Fa(i),v=Kr(i),I=Fa(s),w=Kr(s);e.shift=([E,g,l])=>{let y=E*p-l*v,B=E*v+l*p;return c0(d+y,g*I-B*w,g*w+B*I+i0(d)-i0(d+y))};let x=Kn.head*c,b=A?[[x,1e-4],[x-6e-4,.004],[x-.0024,.0073],[x-.0054,.0094],[x-.0086,.0098],[x-.0118,.0088],[x-.0142,.007],[x-.0162,.0064],[x-.0184,.0067],[x-.022,.008],[.019,o],[.015,o],[Kn.crotch,o]]:[[x,1e-4],[x-.004,.0088],[x-.01,.0096],[x-.016,.0064],[Kn.crotch,o]];e.net(b.length-1,f,(E,g,l,y)=>{let[B,C]=b[y],S=E*sl;e.put([C*Fa(S),C*Kr(S),B],E,B,iu)}),A&&e.net(3,f,(E,g,l,y)=>{let B=E*sl,C=o+[2e-4,.001,.001,2e-4][y];e.put([C*Fa(B),C*Kr(B),[.0108,.011,.0182,.0184][y]],E,y/3,r3)});for(let E of[-1,1]){let g=A?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],l=(y,B)=>{let C=Kn.crotch+(Kn.foot*c-Kn.crotch)*y,S=o*(1-.1*y)*(y>.9?Math.sqrt(jr(.1,1-((y-.9)/.108)**2)):1),Q=.004+.003*Na(.55,1,y),k=e3(Yr(.94,.003/S)),z=k+(lu-2*k)*B;return[S*Fa(z),E*(Q+S*Kr(z)-.003),C]};e.net(g.length-1,A?10:4,(y,B,C,S)=>e.put(l(g[S],y),.5+E*(.05+.4*y),l(g[S],y)[2],iu)),e.net(g.length-1,1,(y,B,C,S)=>e.put(l(g[S],y),y,l(g[S],y)[2],cu)),A&&e.net(1,10,(y,B)=>{let C=l(1,y),S=l(1,.5);e.put(B?[0,(C[1]+S[1])/2,C[2]-8e-4]:C,y,B,cu)})}}),e.shift=d=>d,e.id=20;let m=A?150:40,u=A?9:4;e.net(m,u,(d,i)=>{let s=Xt.end*(2*i-1),h=d*sl;e.put(c0(s,Xt.r*Fa(h),Xt.r*Kr(h)),d,s,a3)})};n(!0);let t=e.index.length;n(!1);let a=e.mesh("","",null,"","").geometry,r=a.index.array;return{geometry:a,near:new Be(r.slice(0,t),1),far:new Be(r.slice(t),1)}}var i3=`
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
`;function Au(e){let{geometry:o,near:n,far:t}=s3(),a=new St({side:ot,fog:!0});o.setIndex(n),o.computeBoundingSphere(),a.name="line-pegs",e(a);let r=a.onBeforeCompile,A=a.customProgramCacheKey.bind(a);a.onBeforeCompile=(m,u)=>{r.call(a,m,u),m.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),m.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+i3+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},a.customProgramCacheKey=()=>A()+"|line-pegs";let f=new Qe(o,a);return f.name="The line and its pegs",f.castShadow=!0,f.receiveShadow=!1,f.userData.keepPainted=!0,f.userData.lod={near:n,far:t,on:"near"},f}var l0=.5,Cr=8;function c3(e,o,n){let[t,a,r]=o,A=Array.from({length:Math.ceil((n-a)/l0)},()=>[]);for(let i=0;i<e.count;i++){let s=e.getY(i);if(s<=a||s>=n)continue;let h=e.getX(i),c=e.getZ(i);Math.hypot(h-t,c-r)<4&&A[Math.floor((s-a)/l0)]?.push(h,c)}let f=[],m=t,u=r,d=1;return A.forEach((i,s)=>{for(let h=0;h<4;h++){let c=[];for(let I=0;I<i.length;I+=2)Math.hypot(i[I]-m,i[I+1]-u)<d*1.45+.08&&c.push(i[I],i[I+1]);if(c.length<16)return;let p=I=>{let w=c.filter((x,b)=>b%2===I).sort((x,b)=>x-b);return(w[Math.floor(w.length*.03)]+w[Math.floor(w.length*.97)])/2};m=p(0),u=p(1);let v=[];for(let I=0;I<c.length;I+=2)v.push(Math.hypot(c[I]-m,c[I+1]-u));d=v.sort((I,w)=>I-w)[v.length>>1]}f.push([m,a+(s+.5)*l0,u,d])}),f}function uu(e,o,n){let t=c3(e,o,n);if(t.length<4)return null;let[a,r]=[t[0],t[t.length-1]];t.unshift([a[0],a[1]-1,a[2],a[3]*1.15]),t.push([r[0],r[1]+l0,r[2],r[3]*.8]);let A=[],f=[];return t.forEach(([m,u,d,i],s)=>{for(let h=0;h<Cr;h++){let c=h/Cr*Math.PI*2;if(A.push(m+i*Math.cos(c),u,d+i*Math.sin(c)),!s)continue;let p=(s-1)*Cr+h,v=(s-1)*Cr+(h+1)%Cr;f.push(p,p+Cr,v,v,p+Cr,v+Cr)}}),hu("Trunk shade",A,f)}function du({garments:e,rest:o}){if(!e.length)return null;let n=[],t=[],a=new Set;for(let{patch:u,binding:d}of e){let{nx:i,ny:s}=u,h=n.length/3,c=new Set;for(let{id:p,keys:v,blend:I}of d)a.add(p),I>.3&&c.add(v[0]);n.push(...u.rest);for(let p=0;p<s-1;p++)for(let v=0;v<i-1;v++){let I=p*i+v;c.has(I)&&t.push(h+I,h+I+i,h+I+1,h+I+1,h+I+i,h+I+i+1)}}let r=o.length/3,A=[[],[]],f=1/0,m=-1/0;for(let u=0;u<r;u++)f=Math.min(f,o[u*3]),m=Math.max(m,o[u*3]);for(let u=0;u<r;u++){let d=o[u*3];!a.has(u)&&(d-f<.16||m-d<.16)&&A[d-f<.16?0:1].push(u)}for(let u of A){if(u.length<8)continue;let d=w=>{let x=u.map(b=>o[b*3+w]).sort((b,E)=>b-E);return[x[Math.floor(x.length*.05)],x[Math.floor(x.length*.95)],x[0],x[x.length-1]]},[i,s]=d(0),[,,h,c]=d(1),[p,v]=d(2),I=n.length/3;for(let w of[h,c])n.push(i,w,p,s,w,p,s,w,v,i,w,v);for(let w=0;w<4;w++){let x=(w+1)%4;t.push(I+w,I+w+4,I+x,I+x,I+w+4,I+x+4)}t.push(I+4,I+7,I+5,I+5,I+7,I+6)}return hu("Laundry shade",n,t)}function hu(e,o,n){let t=new et;t.setAttribute("position",new Ye(o,3)),t.setIndex(n);let a=new Qe(t,new St({colorWrite:!1,depthWrite:!1,side:ot}));return a.name=e,a.castShadow=!0,a.userData.shadowStatic=!0,a}function mu(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var pu=`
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
`;var gu=`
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
`;var Fo={};Fo.supported=!0;Fo.ready=Promise.resolve();function Lo(e){if(!e)throw new Error("Assertion failed")}function f0(e){return(e&1)!==0?~(e>>>1):e>>>1}Fo.decodeVertexBuffer=(e,o,n,t,a)=>{Lo(t[0]===160||t[0]===161);let r=t[0]&15,A=Math.min(8192/n&-16,256),f=new Uint8Array(A*n),m=r===0?n:n+n/4,u=t.length-m,d=t.slice(u,u+n),i=r===0?null:t.slice(u+n,u+m),s=1,h=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let p=0;p<o;p+=A){let v=Math.min(o-p,A),I=(v+15&-16)>>>4,w=(I+3&-4)>>>2,x=s;s+=r===0?0:n/4,f.fill(0);for(let b=0;b<n;b++){let E=b*v,g=r===0?0:t[x+(b>>>2)]>>>((b&3)<<1)&3;if(g===2)continue;if(g===3){f.set(t.subarray(s,s+v),E),s+=v;continue}let l=s;s+=w;for(let y=0;y<I;y++){let B=t[l+(y>>>2)]>>>((y&3)<<1)&3,C=h[r===0?0:g+1][B],S=E+(y<<4);if(C!==0)if(C===1){let Q=s;s+=2;for(let k=0;k<16;k++){let z=k&7,T=t[Q+(k>>>3)]>>>z&1;T===1&&(T=t[s++]),f[S+k]=T}}else if(C===2){let Q=s;s+=4;for(let k=0;k<16;k++){let z=6-((k&3)<<1),T=t[Q+(k>>>2)]>>>z&3;T===3&&(T=t[s++]),f[S+k]=T}}else if(C===4){let Q=s;s+=8;for(let k=0;k<16;k++){let z=4-((k&1)<<2),T=t[Q+(k>>>1)]>>>z&15;T===15&&(T=t[s++]),f[S+k]=T}}else f.set(t.subarray(s,s+16),S),s+=16}}for(let b=0;b<v;b++){let E=p+b;for(let g=0;g<n;g+=4){let l=r===0?0:i[g>>>2]&3;if(Lo(l!==3),l===0)for(let y=g;y<g+4;y++){let B=f0(f[y*v+b]),C=d[y]+B&255,S=E*n+y;e[S]=d[y]=C}else if(l===1)for(let y=g;y<g+4;y+=2){let B=f0(f[y*v+b]+(f[(y+1)*v+b]<<8)),C=d[y]+(d[y+1]<<8);C=C+B&65535;let S=E*n+y;e[S]=d[y]=C&255,e[S+1]=d[y+1]=C>>>8}else if(l===2){let y=g,B=f[y*v+b]+(f[(y+1)*v+b]<<8)+(f[(y+2)*v+b]<<16)+(f[(y+3)*v+b]<<24),C=d[y]+(d[y+1]<<8)+(d[y+2]<<16)+(d[y+3]<<24),S=i[g>>>2]>>>4;C=C^(B>>>S|B<<32-S);let Q=E*n+y;e[Q]=d[y]=C&255,e[Q+1]=d[y+1]=C>>>8&255,e[Q+2]=d[y+2]=C>>>16&255,e[Q+3]=d[y+3]=C>>>24}}}}let c=Math.max(m,r===0?32:24);if(Lo(s==t.length-c),a==="OCTAHEDRAL"){Lo(n===4||n===8);let p=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer),v=n===4?127:32767;for(let I=0;I<4*o;I+=4){let w=p[I+0],x=p[I+1],b=p[I+2];w/=b,x/=b;let E=1-Math.abs(w)-Math.abs(x),g=Math.max(-E,0);w-=w>=0?g:-g,x-=x>=0?g:-g;let l=v/Math.hypot(w,x,E);p[I+0]=Math.round(w*l),p[I+1]=Math.round(x*l),p[I+2]=Math.round(E*l)}}else if(a==="QUATERNION"){Lo(n===8);let p=new Int16Array(e.buffer);for(let v=0;v<4*o;v+=4){let I=p[v+3],w=I&3,x=Math.SQRT1_2/(I|3),b=p[v+0]*x,E=p[v+1]*x,g=p[v+2]*x,l=Math.sqrt(Math.max(0,1-b**2-E**2-g**2));p[v+(w+1)%4]=Math.round(b*32767),p[v+(w+2)%4]=Math.round(E*32767),p[v+(w+3)%4]=Math.round(g*32767),p[v+(w+0)%4]=Math.round(l*32767)}}else if(a==="EXPONENTIAL"){Lo((n&3)===0);let p=new Int32Array(e.buffer),v=new Float32Array(e.buffer);for(let I=0;I<n*o/4;I++){let w=p[I],x=w>>24,b=w<<8>>8;v[I]=2**x*b}}else if(a==="COLOR"){Lo(n===4||n===8);let p=(1<<n*2)-1,v=n===4?new Uint8Array(e.buffer):new Uint16Array(e.buffer,0,o*4),I=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer,0,o*4);for(let w=0;w<o*4;w+=4){let x=v[w+0],b=I[w+1],E=I[w+2],g=v[w+3],y=(1<<31-Math.clz32(g)+1)-1,B=x+b-E,C=x+E,S=x-b-E,Q=g&y>>1;Q=Q<<1|Q&1;let k=p/y;v[w+0]=Math.round(B*k),v[w+1]=Math.round(C*k),v[w+2]=Math.round(S*k),v[w+3]=Math.round(Q*k)}}};function Ut(e,o){for(let n=e.length-1;n>0;n--)e[n]=e[n-1];e[0]=o}Fo.decodeIndexBuffer=(e,o,n,t)=>{Lo(t[0]===225),Lo(o%3===0),Lo(n===2||n===4);let a;n===2?a=new Uint16Array(e.buffer):a=new Uint32Array(e.buffer);let r=o/3,A=1,f=A+r,m=t.length-16;function u(){let v=0;for(let I=0;;I+=7){let w=t[f++];if(v|=(w&127)<<I,w<128)return v}}let d=0,i=0,s=new Uint32Array(32),h=new Uint32Array(16);function c(v){return i+=f0(v)}let p=0;for(let v=0;v<r;v++){let I=t[A++],w=I>>>4,x=I&15;if(w<15){let b=s[(w<<1)+0],E=s[(w<<1)+1],g=-1;if(x===0)g=d++,Ut(h,g);else if(x<13)g=h[x];else if(x===13)g=--i,Ut(h,g);else if(x===14)g=++i,Ut(h,g);else if(x===15){let l=u();g=c(l),Ut(h,g)}Ut(s,E),Ut(s,g),Ut(s,g),Ut(s,b),a[p++]=b,a[p++]=E,a[p++]=g}else{let b=-1,E=-1,g=-1;if(x<14){let l=t[m+x],y=l>>>4,B=l&15;b=d++,y===0?E=d++:E=h[y-1],B===0?g=d++:g=h[B-1],Ut(h,b),y===0&&Ut(h,E),B===0&&Ut(h,g)}else{let l=t[f++];l===0&&(d=0);let y=l>>>4,B=l&15;x===14?b=d++:b=c(u()),y===0?E=d++:y===15?E=c(u()):E=h[y-1],B===0?g=d++:B===15?g=c(u()):g=h[B-1],Ut(h,b),(y===0||y===15)&&Ut(h,E),(B===0||B===15)&&Ut(h,g)}Ut(s,b),Ut(s,E),Ut(s,E),Ut(s,g),Ut(s,g),Ut(s,b),a[p++]=b,a[p++]=E,a[p++]=g}}};Fo.decodeIndexSequence=(e,o,n,t)=>{Lo(t[0]===209),Lo(n===2||n===4);let a;n===2?a=new Uint16Array(e.buffer):a=new Uint32Array(e.buffer);let r=1;function A(){let m=0;for(let u=0;;u+=7){let d=t[r++];if(m|=(d&127)<<u,d<128)return m}}let f=new Uint32Array(2);for(let m=0;m<o;m++){let u=A(),d=u&1,i=f0(u>>>1);a[m]=f[d]+=i}};Fo.decodeGltfBuffer=(e,o,n,t,a,r)=>{let A={ATTRIBUTES:Fo.decodeVertexBuffer,TRIANGLES:Fo.decodeIndexBuffer,INDICES:Fo.decodeIndexSequence};Lo(A[a]!==void 0),A[a](e,o,n,t,r)};Fo.decodeGltfBufferAsync=(e,o,n,t,a)=>{let r=new Uint8Array(e*o);return Fo.decodeGltfBuffer(r,e,o,n,t,a),Promise.resolve(r)};function vu(e){let o=e?.polygon;if(!Array.isArray(o)||o.length<3||o.length>32||!o.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!l3(e.center,o)||o.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function l3(e,o){return o.every((n,t)=>{let a=o[(t+1)%o.length];return(a[0]-n[0])*(e[1]-n[1])-(a[1]-n[1])*(e[0]-n[0])>=-1e-7})}var xu=`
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
`;var A0=`
uniform vec3 uVisibleSun;
uniform float uVisibleSunOn;
vec3 paintedSun(vec3 direction, vec3 sky, float shift) {
 vec3 ray=normalize(direction), sun=normalize(uVisibleSun);
 float r=length(ray-sun);
 float aa=clamp(.74*fwidth(r),.00048,.005);
 if (r>.69 || uVisibleSunOn<.5) return sky;
 float clearSky=smoothstep(.018,.152,sky.b-sky.r)
               *smoothstep(.89,1.13,sky.b/max(sky.g,.001));
 float edge=1.-smoothstep(.0184-aa,.0184+aa,r);
 float halo=.19*exp(-r*r/.0048)+.25*exp(-r*r/.00105)+.046*exp(-r*r/.033);
 float elev=sun.y-ray.y;


 float beside=dot(ray,normalize(vec3(sun.z,0.,-sun.x)))+.03*sin(ray.y*17.+shift*40.), low=smoothstep(-.10,.24,elev);
 float air=exp(-beside*beside/mix(.018,.115,low)-elev*elev/mix(.012,.085,step(0.,elev)))*(.90+.10*sin(ray.y*52.+3.*beside))*smoothstep(.0,.05,ray.y);
 vec3 ivory=vec3(1.,.938,.721)-smoothstep(.011,.019,r)*vec3(.025,.073,.133);
 vec3 wash=mix(sky,ivory,edge*clearSky);
 wash+=vec3(1.,.735,.43)*halo*clearSky*(1.-.79*edge);
 wash=mix(wash,mix(vec3(.98,.90,.70),vec3(1.,.80,.49),smoothstep(.05,.30,r)),(cameraPosition.y<0.?.025:.25+.13*exp(-r*r/.011))*air*(.16+.84*clearSky)*(1.-edge));
 return mix(sky,wash,uVisibleSunOn);
}
`;var Ns={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var A3=1.5,yu=[378,137],wu=[.85,.15],u3=2.35,d3=[31,47,71],u0=e=>e.toFixed(5),h3="float skyRate(float v){ float r = "+u0(Ns.rateStops[0][1])+`;
`+Ns.rateStops.slice(1).map(([e,o],n)=>{let[t]=Ns.rateStops[n];return` r = mix(r, ${u0(o)}, clamp((v - ${u0(t)}) / ${u0(e-t)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,cl=`uniform float uSkyShift, uSkyNear;
`+h3+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,ll=`vec3 skyJoin(vec3 c, vec2 p){
  float u = fract(p.x), v = p.y;
  float left = (1. - smoothstep(.394, .420, u)) * smoothstep(.29, .40, u) * smoothstep(.36, .42, v) * mix(.6, 1., smoothstep(.48, .57, v)) * (1. - smoothstep(.61, .72, v));
  float right = smoothstep(.630, .654, u) * (1. - smoothstep(.65, .76, u)) * smoothstep(.30, .525, v) * clamp((.655 - v) / .11, 0., 1.);
  float air = smoothstep(.05, .25, c.b - c.r);
  return c * (1. - air * (left * vec3(.10, .19, .21) + right * vec3(.48, .33, .25)));
}
`,d0=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],Eu=e=>`vec3(${[e>>16,e>>8&255,e&255].map(o=>o.toFixed(1)).join(",")})`,m3=`uniform sampler2D uAirTile; uniform float uAirDrift; uniform vec3 uVisibleSun; varying vec3 vDomeDirection;
vec3 highSky(vec3 c){
  vec3 d = normalize(vDomeDirection); float up = smoothstep(.36, .60, d.y);
  vec2 q = d.xz / (max(d.y, 0.) + .22); q = vec2(.891 * q.x + .454 * q.y, .891 * q.y - .454 * q.x);
  vec3 wide = texture2D(uAirTile, q * .29 + vec2(.13 + uAirDrift, .37)).rgb, near_ = texture2D(uAirTile, q * .83 + vec2(.61 + uAirDrift * 1.7, .08)).rgb;
  float stroke = (wide.g - .5) * 1.3 + (near_.g - .5) * .9, sun = smoothstep(.1, .95, dot(d, uVisibleSun));
  c *= 1. + up * stroke * vec3(.30, .17, .10);
  float fine = texture2D(uAirTile, q * vec2(1.3, 2.1) + vec2(.27 + uAirDrift * 1.7, .44)).g;
  float ice = up * clamp(wide.r * smoothstep(.22, .78, .55 * near_.g + .45 * fine) * 1.25 + .10 * wide.b, 0., 1.);
  return c + ice * mix(vec3(62., 62., 46.), vec3(96., 76., 48.), sun);
}
`,p3=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${Eu(d0[0][1])};
  ${d0.slice(1).map(([e,o],n)=>`c = mix(c, ${Eu(o)}, clamp((t - ${d0[n][0].toFixed(2)}) / ${(e-d0[n][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`,h0=[.16,.72];function bu({scene:e,build:o,phone:n=!1,halve:t,visibleSun:a,visibleSunOn:r,billow:A=!0,still:f=!1}){let m=new Qe(new Qa(2900,48,32),new St({side:Gc,fog:!1,depthWrite:!1}));m.material.defines={USE_UV:""};let u={value:0};m.material.onBeforeCompile=M=>{M.uniforms.uAirTile=Sn.air,M.uniforms.uAirDrift=u,M.uniforms.uVisibleSun=a,M.vertexShader=`varying vec3 vDomeDirection;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),M.fragmentShader=m3+p3+M.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);`)},m.material.customProgramCacheKey=()=>"sky-dome",m.renderOrder=2,e.add(m);let d=new Ds().load((n?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+o,M=>{t&&!n&&t(M),y.visible=!0});n&&(d.userData.halved=!0),d.colorSpace=uo,d.wrapS=Qs;let i={value:0},s={value:0},h={value:new Z},c=null;A&&(c=new Ds().load("./sky_billow.png?v="+o),c.wrapS=Qs,c.wrapT=ba,c.minFilter=Yt,c.generateMipmaps=!1);let p=2500,v=Math.tan(28.74*Math.PI/180),I=Math.tan(-12.196*Math.PI/180),w=p*.747*(v-I),x=M=>new St({map:d,side:Gc,fog:!1,depthWrite:!1,transparent:M}),b=x(!0),E=x(!1);b.onBeforeCompile=E.onBeforeCompile=M=>{M.uniforms.uVisibleSun=a,M.uniforms.uVisibleSunOn=r,M.uniforms.uSkyShift=i,M.uniforms.uSkyNear=s,c&&(M.uniforms.uSkyBillow=h,M.uniforms.uSkyBillowMap={value:c}),M.vertexShader=`varying vec3 vSkyDirection;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),M.fragmentShader=A0+`varying vec3 vSkyDirection;
`+cl+ll+(c?`#define SKY_BILLOW
uniform vec3 uSkyBillow; uniform sampler2D uSkyBillowMap;
`:"")+M.fragmentShader,M.fragmentShader=M.fragmentShader.replace("#include <map_fragment>",`{ float hv = 0.717; float v = vMapUv.y;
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
         vec4 sampledDiffuseColor = texture2D(map,suv);


         vec3 c=sampledDiffuseColor.rgb;
         vec3 soft=texture2D(map,suv,1.55).rgb;
         float clouds=smoothstep(-.25,.06,c.r-c.b)*smoothstep(.27,.37,vv);
         c+=clamp(c-soft,-.085,.085)*.62*clouds;
         sampledDiffuseColor.rgb=paintedSun(vSkyDirection,cloudWash(skyJoin(c,suv),vv),uSkyShift);
         diffuseColor *= sampledDiffuseColor; }`),M.fragmentShader=M.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
       diffuseColor.a *= 1.0 - smoothstep(${h0[1]}, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, ${h0[0].toFixed(2)}, vMapUv.y);   // bottom seam too`)};let g=new Qe(new Ur(p,p,w,96,3,!0),b),l=g.geometry,y=new Qe(l.clone(),E);for(let M of[l,y.geometry]){let{position:_,uv:O}=M.attributes,F=97,H=[];[h0[1],h0[0]].forEach((G,L)=>{for(let P=(L+1)*F;P<(L+2)*F;P++)_.setY(P,(G-.5)*w),O.setY(P,G)});for(let G of M===l?[0,2]:[1])for(let L=0;L<F-1;L++){let P=G*F+L,W=P+F;H.push(P,W,P+1,W,W+1,P+1)}M.setIndex(H)}y.renderOrder=3,y.visible=!!d.version,g.add(y),g.position.y=p*.747*I+w/2,g.renderOrder=-2,g.onBeforeRender=y.onBeforeRender=(M,_,O)=>{let F=O.matrixWorld.elements;s.value=1-Ct.smoothstep(Math.hypot(F[12]-14,F[14]),45,100)},e.add(g);let B=m.geometry.index.array,C=m.geometry.parameters.widthSegments*6,S=13.5*C,Q=B.slice(S,S+2*C);B.copyWithin(S,S+2*C),B.set(Q.subarray(C),B.length-2*C),B.set(Q.subarray(0,C),B.length-C),m.material.onBeforeRender=(M,_,O,F)=>{let H=O.matrixWorld.elements,G=0;if(d.version&&g.visible&&b.visible&&b.opacity===1&&g.layers.test(O.layers)&&O.isPerspectiveCamera&&O.near<5&&H[12]**2+H[14]**2<1e6&&H[13]>-100&&H[13]<500){let L=O.projectionMatrix.elements;G=H[13]<0||L[2]||L[6]?1:2}F.setDrawRange(0,F.index.count-C*G)};let k=0,z=Math.PI*2,T=u3*Ns.billowPeak/Math.sqrt(1.5);function R(M){k=M;let _=wu[0]*Math.sin(z*k/yu[0])+wu[1]*Math.sin(z*k/yu[1]);i.value=A3/360*_,u.value=k/9e3,h.value.set(...d3.map(O=>T*Math.sin(z*k/O)))}function D(M){f||R(k+M)}return{panoTex:d,billowTex:c,dome:m,band:g,mid:y,shift:i,near:s,update:D,setTime:R,get t(){return k}}}var Yn=.02,Pa=9.8,Bu=new Z(.84,.24,.485).normalize(),g3=`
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
  }`,v3=`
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
  }`,Iu=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,x3=`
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
  }`,y3=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying float vV;
  ${Iu}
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
  }`,w3=`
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
  }`,E3=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,b3=`
  uniform float uAge, uOpacity; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,B3=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,I3=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${Iu}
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
  }`;function Cu({scene:e,camera:o,rand:n=Math.random}){let t=(J,K)=>J+(K-J)*n(),a=0,r=[0,1,2].map(()=>{let J={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uMap:{value:null},uSun:{value:Bu},uSea:{value:Yn},uWet:{value:1}},K=new Qe(new et,new kt({uniforms:J,vertexShader:g3,fragmentShader:v3,side:ot,fog:!1}));return K.visible=!1,K.frustumCulled=!1,e.add(K),{mesh:K,u:J,leap:null}}),A=r[0].mesh,f=!1;function m(J){J.material.map&&(J.material.map.colorSpace=uo);for(let K of r)K.mesh.geometry=J.geometry,K.u.uMap.value=J.material.map;f=!0}let u=new Ur(1,1,1,48,8,!0),d=Array.from({length:6},()=>{let J={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:Bu},uC:{value:new Z}},K=new Qe(u,new kt({uniforms:J,vertexShader:x3,fragmentShader:y3,transparent:!0,depthWrite:!1,side:ot,fog:!1}));return K.visible=!1,K.frustumCulled=!1,e.add(K),{mesh:K,u:J,t0:-1e9,life:1}}),i=new Wi(.5,40).rotateX(-Math.PI/2),s=Array.from({length:6},()=>{let J={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new Z}},K=new Qe(i,new kt({uniforms:J,vertexShader:B3,fragmentShader:I3,transparent:!0,depthWrite:!1,fog:!1}));return K.visible=!1,K.frustumCulled=!1,K.renderOrder=-1,e.add(K),{mesh:K,u:J,t0:-1e9,life:1,r:.5}}),h=new Bn(1,1),c=Array.from({length:8},()=>{let J={uAge:{value:0},uOpacity:{value:.2}},K=new Qe(h,new kt({uniforms:J,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:b3,transparent:!0,depthWrite:!1,fog:!1}));return K.visible=!1,K.frustumCulled=!1,e.add(K),{mesh:K,u:J,t0:-1e9,life:1.3,p:new Z,size:.4}}),p=160,v=new et,I=new Float32Array(p*12),w=[];for(let J=0;J<p;J++){I.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],J*12);let K=J*4;w.push(K,K+1,K+2,K,K+2,K+3)}v.setAttribute("position",new Be(I,3)),v.setIndex(w),v.userData.dynamic=!0;let x=new Be(new Float32Array(p*12),3),b=new Be(new Float32Array(p*12),3),E=new Be(new Float32Array(p*4).fill(-1e9),1),g=new Be(new Float32Array(p*4),1);v.setAttribute("aP0",x),v.setAttribute("aV0",b),v.setAttribute("aT0",E),v.setAttribute("aSize",g);let l={uT:{value:0},uPx:{value:.001},uSea:{value:Yn}},y=new Qe(v,new kt({uniforms:l,vertexShader:w3,fragmentShader:E3,transparent:!0,depthWrite:!1,side:ot,fog:!1}));y.frustumCulled=!1,y.visible=!1,e.add(y);let B=0,C=-1;function S(J,K,Y,se=a){let ie=B;B=(B+1)%p;for(let re=ie*4;re<ie*4+4;re++)x.setXYZ(re,J.x,J.y,J.z),b.setXYZ(re,K.x,K.y,K.z),E.setX(re,se),g.setX(re,Y);x.needsUpdate=b.needsUpdate=E.needsUpdate=g.needsUpdate=!0,C=Math.max(C,se+1.7)}let Q=null,k=0,z=[-1e9,-1e9,-1e9,-1e9];function T(J){Q=J}let R=J=>J.reduce((K,Y)=>a-Y.t0>Y.life?Y:a-K.t0>a-Y.t0?K:Y,J[0]),D=new Z,M=new Z;function _(J,K,Y,se,ie=0){let re=Y?1+.6*ie:.45,fe=Y?.8:.4,Ae=R(d);Ae.t0=a,Ae.life=fe,Ae.mesh.position.set(J,Yn-.01,K),Ae.mesh.visible=!0,Ae.u.uR0.value=Y?.08:.04,Ae.u.uR1.value=Y?.15*re:.08,Ae.u.uH.value=Y?t(.4,.52)*re:t(.22,.3),Ae.u.uSeed.value=n(),Ae.u.uC.value.set(J,Yn,K);let we=R(s);we.t0=a,we.life=Y?3.2:2,we.r=Y?.55*re:.3,we.mesh.position.set(J,Yn+.004,K),we.mesh.visible=!0,we.u.uSeed.value=n(),we.u.uC.value.set(J,Yn,K);let Ee=Math.round(Y?t(22,34)*Math.min(re,1.4):t(8,12)),ve=Ae.u.uR1.value;for(let Re=0;Re<Ee;Re++){let be=t(0,Math.PI*2),ce=t(55,80)*Math.PI/180,le=Y?t(1.5,3):t(1.1,2.2);D.set(J+Math.cos(be)*ve*.8,Yn+t(.02,.12),K+Math.sin(be)*ve*.8),M.set(Math.cos(be)*Math.cos(ce)*le+se.x*.15,Math.sin(ce)*le,Math.sin(be)*Math.cos(ce)*le+se.z*.15),S(D,M,t(.015,.03),a+(Y?.06:0)+t(0,.05))}if(Y)for(let Re=0;Re<3;Re++){let be=R(c);be.t0=a+.05*Re,be.life=t(1,1.5),be.size=t(.35,.6)*re,be.p.set(J+t(-.15,.15),Yn+t(.1,.25),K+t(-.15,.15)),be.u.uOpacity.value=t(.05,.1)}if(Q){let Re=k;k=(k+1)%4,Q[Re].set(J,K,0,Y?1:.6),z[Re]=a}}let O=new jt,F=new jt,H=new je,G=new Z(0,1,0),L=new Z(0,0,1),P=new Z,W=new Z,V=new Z;function ee(J,K,Y=t(0,Math.PI*2)){let se=f&&r.find(xe=>!xe.leap);if(!se)return!1;let ie=t(.5,.66),re=t(.4,.75),fe=.55*ie,Ae=re+fe,we=Math.sqrt(2*Ae/Pa),Ee=2*we,ve=Pa*we,Re=t(1.7,2.6),be=Re/Ee,ce=(ve-Math.sqrt(ve*ve-2*Pa*fe))/Pa,le=n()<.55?t(.6,1):t(0,.3);return se.leap={t0:a,L:ie,dur:Ee,vy:ve,vh:be,dir:new Z(Math.cos(Y),0,Math.sin(Y)),x0:J,z0:K,depth:fe,tOut:ce,tIn:Ee-ce,roll:(n()<.5?-1:1)*(.15+.75*le),slap:le,kick:n()<.5?-1:1,phase:t(0,6.28),crossed:0},se.mesh.scale.setScalar(ie),se.mesh.visible=!0,!0}let q=[];function N(J){if(!f)return!1;let K=a,Y=t(0,Math.PI*2),se=null;for(let ie of J){let re=ie===se;se=ie,re||(Y=t(0,Math.PI*2)),q.push({at:K,x:ie.x+(re?t(-1.6,1.6):0),z:ie.z+(re?t(-1.6,1.6):0),a:Y+t(-.5,.5)}),K+=re?t(.25,1.1):t(.4,2.2)}return!0}function U(J,K,Y){return Y.set(J.x0+J.dir.x*J.vh*K,Yn-J.depth+J.vy*K-.5*Pa*K*K,J.z0+J.dir.z*J.vh*K)}function oe(J,K){let Y=J.leap,se=a-Y.t0,ie=J.u;if(se>Y.dur+.25){J.leap=null,J.mesh.visible=!1;return}U(Y,se,J.mesh.position);let re=Math.max(0,se-.05);W.set(Y.dir.x*Y.vh,Y.vy-Pa*re,Y.dir.z*Y.vh),H.lookAt(W,P,G),O.setFromRotationMatrix(H);let fe=Math.min(1,Math.max(0,(se-Y.tOut)/Math.max(Y.tIn-Y.tOut,.01)));O.multiply(F.setFromAxisAngle(L,Y.roll*(fe*fe*(3-2*fe)))),J.mesh.quaternion.copy(O);let Ae=se-Y.tOut,we=se<Y.tOut?1:Math.exp(-Math.max(0,Ae)/.12);Y.phase+=K*(se<Y.tOut?8:5)*6.2832,ie.uPhase.value=Y.phase,ie.uAmp.value=.1*we+.012,ie.uFlex.value=Y.kick*.5*(.15*ne(.55,.95,fe)-.1*Math.exp(-Math.max(0,Ae)/.1)*(se>Y.tOut?1:0)),Ae>0&&Ae<.22&&n()<Math.min(1,K*50)&&(J.mesh.localToWorld(V.set(0,0,-.42)),S(V,W.clone().multiplyScalar(.5).add(M.set(t(-.4,.4),t(-.2,.5),t(-.4,.4))),t(.025,.045))),Y.crossed===0&&se>=Y.tOut&&(Y.crossed=1,U(Y,Y.tOut,D),_(D.x,D.z,!1,W)),Y.crossed===1&&se>=Y.tIn&&(Y.crossed=2,U(Y,Y.tIn,D),_(D.x,D.z,!0,W,Y.slap))}function ne(J,K,Y){let se=Math.min(1,Math.max(0,(Y-J)/(K-J)));return se*se*(3-2*se)}function te(J){a+=J;for(let K=q.length-1;K>=0;K--)if(a>=q[K].at){let Y=q.splice(K,1)[0];ee(Y.x,Y.z,Y.a)}for(let K of r)K.leap&&oe(K,J);for(let K of d){let Y=(a-K.t0)/K.life;K.mesh.visible=Y>=0&&Y<=1,K.mesh.visible&&(K.u.uAge.value=Y)}for(let K of s){let Y=(a-K.t0)/K.life;K.mesh.visible=Y>=0&&Y<=1,K.mesh.visible&&(K.u.uAge.value=Y,K.mesh.scale.setScalar(2*K.r*(.45+.55*(1-Math.pow(1-Math.min(1,Y*3),2)))))}for(let K of c){let Y=(a-K.t0)/K.life;K.mesh.visible=Y>=0&&Y<=1,K.mesh.visible&&(K.u.uAge.value=Y,K.mesh.position.copy(K.p).y+=.12*Y*K.life,K.mesh.quaternion.copy(o.quaternion),K.mesh.scale.setScalar(K.size*(.7+.6*Y)))}if(y.visible=a<C,l.uT.value=a,y.visible&&(l.uPx.value=2*Math.tan(o.fov*Math.PI/360)/(globalThis.innerHeight||720)),Q)for(let K=0;K<4;K++){let Y=a-z[K];Y>4.5?Q[K].w=0:Q[K].z=Y}}return{fish:A,fishes:r.map(J=>J.mesh),setModel:m,setRipples:T,start:ee,school:N,update:te,splash:_,parts:{crowns:d,foams:s,mists:c,drops:y},get active(){return q.length>0||r.some(J=>J.leap)},get ready(){return f}}}var{sin:Ga,cos:Ps,PI:Oa,min:Jr,max:Xr,hypot:C3,abs:Qu}=Math,fl=2*Oa,S3=(e,o,n)=>e+(o-e)*n;var Mo=6,Wa=7,Su=[.9,1.02,1.08,1.04,.92,.66],M3=.088,Mu={full:[0,3,1,4,0,2,5,Mo,Mo,Mo,Mo,Mo,Wa,Wa],light:[0,3,1,4,2,Mo,Mo,Mo,Wa,Wa]},Q3=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],R3=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],k3=(e,o)=>{let n=e.length-1,t=Jr(n-1e-6,Xr(0,o*n)),a=Math.floor(t),r=t-a,A=f=>e[Xr(0,Jr(n,f))];return[0,1].map(f=>{let m=A(a-1)[f],u=A(a)[f],d=A(a+1)[f],i=A(a+2)[f];return .5*(2*u+(d-m)*r+(2*m-5*u+4*d-i)*r*r+(3*u-m-3*d+i)*r*r*r)})};function T3(e,o,n){let t=k3(o?R3:Q3,n),a=(f,m)=>Xr(0,1-Qu(n-f)/m),r=Xr(0,Jr(1,(t[0]-.35)/.3)),A=1;return e===1&&(A+=o?.13*a(.5,.09):.1*a(.34,.07)-.05*a(.46,.12)),e>=2&&e<=4&&(A+=r*(o?.022*Ps(n*fl*11)+(e===2?0:.1*a(.5,.06)):.016*Ps(n*fl*14)+.055*a(.41,.05)-.045*a(.56,.1))),e===5&&(A-=o?.05:.03*a(.4,.2)),[t[0]*A,t[1]*A]}function D3(e){let o={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},t=(A,f,m,u,d)=>(A.pos.push(...f),A.nor.push(...m),A.part.push(...u),A.ink.push(...d),A.pos.length/3-1);e.forEach((A,f)=>{let m=f*7%10/10,u=(i,s)=>i.forEach(([h,c,p,v,I],w)=>{let x=i[Xr(0,w-1)],b=i[Jr(i.length-1,w+1)],E=-(b[1]-x[1])/(Qu(b[0]-x[0])+1e-6);for(let g=0;g<s;g++){let l=g/s*fl,y=C3(1,E),B=t(o,[c*Ps(l),v+p*Ga(l),h],[Ps(l)/y,Ga(l)/y,E/y],[f,0,m,A],I);if(w){let C=B-s,S=B-g+(g+1)%s;o.index.push(C,S-s,B,S-s,S,B)}}}),d=(i,s,h)=>i.forEach((c,p)=>{let v=t(o,[c[0]-s,c[1],c[2]],[0,1,0],[f,0,m,A],h);t(o,[c[0]+s,c[1]+s,c[2]],[0,1,0],[f,0,m,A],h),p&&o.index.push(v-2,v-1,v,v-1,v+1,v)});if(A<6){let i=M3*Su[A],s=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][A],h=s.map(p=>p*.42),c=Su[A];u([[-.03,3e-4,3e-4,0,h],[-.0285,.0026,.0024,0,h],[-.024,.0033,.003,0,h],[-.0205,.0024,.0024,0,h],[-.016,.0044,.0044,4e-4,s],[-.008,.0054,.0052,6e-4,s],[-.001,.004,.004,0,s],[.004,.0032,.0031,0,h],[.014,.0036,.0034,-4e-4,h],[.026,.0026,.0025,-.0012,h],[.035,4e-4,4e-4,-.002,h]].map(([p,v,I,w,x])=>[p*c,v*c,I*c,w*c,x]),8);for(let p of[-1,1]){d([[p*.0014,.002,-.0275],[p*.007,.006,-.0385],[p*.012,.0085,-.048]].map(v=>v.map(I=>I*c)),42e-5*c,[.1,.075,.055]),d([[p*.0118,.0084,-.0476],[p*.013,.009,-.05]].map(v=>v.map(I=>I*c)),.0011*c,[.16,.1,.05]);for(let v of[-.016,-.009,-.003])d([[p*.003,-.003,v],[p*.009,-.004,v-.003],[p*.012,-.013,v-.001]].map(I=>I.map(w=>w*c)),4e-4*c,[.08,.06,.045])}for(let p of[-1,1])for(let v of[1,0]){let w=[.34,.72,1],x=v?5e-4:-.0085,b=t(o,[p*.0028*c,.0016,x*c],[0,1,0],[f,p*(1+v),0,A],[0,0,0]),E=w.map(g=>Array.from({length:27},(l,y)=>{let[B,C]=T3(A,v,y/26).map(Q=>Q*g),S=.055*Ga(Jr(1,B)*Oa)+(v?0:.01);return t(o,[p*(.0028*c+B*i),.0016+S*i,x*c-C*i],[-p*.16*Ps(Jr(1,B)*Oa),1,0],[f,p*(1+v),g,A],[B,C,y/26])}));for(let g=0;g<26;g++){o.index.push(b,E[0][g],E[0][g+1]);for(let l of[0,1])o.index.push(E[l][g],E[l+1][g],E[l][g+1],E[l][g+1],E[l+1][g],E[l+1][g+1])}}}else if(A===Mo){let i=[.016,.014,.013],s=[.62,.37,.03],h=[.72,.68,.58];u([[-.018,3e-4,3e-4,-.001,i],[-.0172,.0034,.0032,-.001,i],[-.0135,.0043,.0042,-6e-4,i],[-.0112,.004,.004,0,s],[-.0085,.0068,.0066,8e-4,s],[-.0062,.0077,.0075,.001,i],[-.001,.0076,.0074,8e-4,i],[.0015,.0066,.0064,4e-4,s],[.004,.008,.0076,2e-4,s],[.0058,.0085,.0081,0,i],[.011,.0084,.0079,-8e-4,i],[.0128,.0078,.0074,-.0012,h],[.0168,.0052,.005,-.0024,h],[.019,4e-4,4e-4,-.0032,h]],10);for(let c of[-1,1]){d([[c*.0012,.0016,-.0168],[c*.0036,.0052,-.0205],[c*.0052,.0034,-.0238]],45e-5,i),[-.008,-.004,.001].forEach((p,v)=>d([[c*.0045,-.004,p],[c*.0085,-.0075,p+.001+.002*v],[c*.0075,-.0125,p+.003+.003*v]],v===2?.0013:7e-4,v===2?[.42,.22,.02]:i));for(let p of[0,1])a(f,c,p,p?.0125:.0185,p?.0052:.0068,[c*.0052,.0062,p?-.001:-.004],A,.28)}}else{let i=[.1,.3,.06],s=[.02,.2,.52],h=[.012,.022,.03],c=[.03,.16,.12],p=[[-.033,4e-4,4e-4,0,c],[-.032,.0048,.0036,0,c],[-.0285,.0062,.0046,0,c],[-.025,.005,.004,0,c],[-.0238,.0022,.0022,0,h],[-.0215,.0046,.0048,2e-4,i],[-.014,.0062,.0068,8e-4,i],[-.007,.0052,.0056,4e-4,i],[-.003,.0034,.0034,0,h]];for(let v=0;v<=18;v++){let I=v/18;p.push([I*.078,S3(.0032,.0021,I**.6)*(1+.22*Xr(0,I-.8)*5),.0024,-.0016*Ga(I*Oa*.9)-.004*I*I,v%2?s:v%4?[.016,.11,.3]:h])}p.push([.08,3e-4,3e-4,-.004,h]),u(p,8);for(let v of[-1,1]){d([[v*.001,-.004,.078],[v*.0026,-.0042,.0865]],9e-4,h);for(let I of[0,1])a(f,v,I,.064,I?.0185:.015,[v*.003,.0062,I?-.005:-.015],A,I?-.1:.1)}}});function a(A,f,m,u,d,i,s,h){let c=s===Mo?7:12,p=-1;for(let v=0;v<=c;v++){let I=v/c,w=d*(s===Mo?Ga(Oa*(.08+.88*I))**.7:Jr(1,.22+3.2*I)**.7*(1-Xr(0,(I-.72)/.28)**2.2)**.5*(m?1-.25*I:.78+.22*I)),x=-h*u*I,b=[.38,-.62].map(E=>t(n,[i[0]+f*I*u,i[1]+.04*u*Ga(I*Oa),i[2]+x-E*w],[0,1,0],[A,f*(1+m),I,s],[I*u,E*w,E>0?0:1]));p>=0&&n.index.push(p,p+1,b[0],p+1,b[1],b[0]),p=b[0]}}let r=A=>{let f=new et;for(let[m,u,d]of[["position",3,A.pos],["normal",3,A.nor],["part",4,A.part],["ink",3,A.ink]])f.setAttribute(m,new Ye(d,u));return f.setIndex(A.index),f.boundingSphere=new Jt(new Z,1e4),f};return{solid:r(o),clear:r(n)}}var z3=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,Ru=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,_3=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,L3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Ru}
${_3}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),F3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Ru}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function ku({scene:e,phone:o=!1}){let n=o?Mu.light:Mu.full,t=n.length,a=Array.from({length:t},()=>new bt),r=Array.from({length:t},()=>new bt),A={value:0},{solid:f,clear:m}=D3(n),u={flyAt:{value:a},flyHow:{value:r},flyClock:A},d=(p,v,I)=>{let w=new Qe(p,new kt({uniforms:u,vertexShader:z3(t),fragmentShader:v,side:ot,fog:!1,...I}));return w.frustumCulled=!1,w.visible=!1,w.matrixAutoUpdate=!1,e.add(w),w},i=d(f,L3,{}),s=d(m,F3,{transparent:!0,depthWrite:!1});i.name="insects",s.name="insect_wings",s.renderOrder=3;let h=p=>n.flatMap((v,I)=>(p==="butterfly"?v<6:v===p)?[I]:[]);function c(p,v,I,w,x,b,E,g,l=1){a[p].set(v,I,w,x),r[p].set(b,E,g,l)}return{mesh:i,wings:s,roll:n,of:h,pose:c,at:a,how:r,clock:A,held:!1,away:p=>{r[p].w=0},show(){i.visible=r.some(p=>p.w>0),s.visible=n.some((p,v)=>p>=Mo&&r[v].w>0)}}}var H3=e=>Math.min(1,Math.max(0,e));function Vo(e){let o=H3(e);return o*o*(3-2*o)}function Tu(e,o,n,t,a=.02){let r=n-a;if(!e||r<-.05||r>.055)return n;let A=(o-e.x0)/e.cw-.5,f=(t-e.z0)/e.ch-.5,m=Math.floor(A),u=Math.floor(f),d=e.N;if(m<2||m>=d-3||u<2||u>=d-3)return n;let i=A-m,s=f-u,h=0;for(let p=0,v=m-2+d*(u-2);p<6;p++,v+=d){let I=p===0?1-s:p===1?4-3*s:p===2?6-2*s:p===3?4+2*s:p===4?1+3*s:s,w=e.h;h+=I*((1-i)*w[v]+(4-3*i)*w[v+1]+(6-2*i)*w[v+2]+(4+2*i)*w[v+3]+(1+3*i)*w[v+4]+i*w[v+5])}let c=h/256-n;return n+Math.max(-.011,Math.min(.011,c))*Vo((.054-r)/.035)*Vo((r+.05)/.031)*Vo((.036-Math.abs(c))/.02)}function m0(e,o){let n=Math.sqrt(Math.min((e-10.75)**2+(o-15.08)**2,(e+8.9)**2+(o+18.1)**2)),t=.57*Math.sin(.63*e+.42*o)+.43*Math.sin(1.37*o-.89*e+1.6);return 1-Vo((n-1.16)/1.81)*(1-.68*Vo((t-.22)/.69))}function Du(e,o){let n=Vo((o-13.55)/1.67),t=10.6-.29*Vo((o-11.45)/2.75)+.06*n;return Math.abs(e-t)-(.27+.13*n)}function zu(e,o){return Math.max(11.85-o,o-15.66,Du(e,o))}function N3(e,o){let n=e<10.45?1.7:4.4,t=Vo((o-12.2)/.9);return Du(e,o)+t*(.085*Math.sin(2.7*o+n)+.045*Math.sin(6.1*o+2.3*n))-.4*Vo((o-14.05)/1.05)}function _u(e,o){return Vo((o-11.65)/1.3)*Vo((15.7-o)/.45)*(1-Vo(N3(e,o)/.31))}function Lu(e){return .02+.0027*Math.sin(.89*e)+.00125*Math.sin(1.53*e+.52)+55e-5*Math.sin(.49*e+2.2)}var dt={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},Al=`
const vec2 pierCentre=vec2(${dt.centre}), pierAxis=vec2(${dt.axis});
vec2 pierFrame(vec2 p){
  return vec2(dot(pierAxis,p),dot(vec2(-pierAxis.y,pierAxis.x),p));
}
vec2 pierFoot(vec2 q){
  float pair=step(1.26,abs(q.x));
  return vec2(abs(q.x)-${dt.end[0]}*pair,abs(q.y)-mix(${dt.middle},${dt.end[1]},pair));
}
float mooringFoot(vec2 q){
  return length((q-vec2(${dt.mooring}))*.76);
}
`,ul=Al+`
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
`,Fu=`
${ul}
uniform float uSea, uBankTime;
float sandCove(vec2 q){
  float radius=min(length(q-vec2(10.75,15.08)),length(q+vec2(8.9,18.1)));
  float bare=.57*sin(.63*q.x+.42*q.y)+.43*sin(1.37*q.y-.89*q.x+1.6);
  return 1.-smoothstep(1.16,2.97,radius)*(1.-.68*smoothstep(.22,.91,bare));
}
vec3 paintBank(vec3 c,vec3 p,float px){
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
`;var{sin:Ho,cos:Sr,PI:hl,min:P3,max:G3,abs:ml,hypot:Hu,sqrt:Pu}=Math,Ua=2*hl,O3=(e,o,n)=>e+(o-e)*n,p0=[36,52],Qn=.02,pl=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],W3=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],U3=(e,o)=>{let n=e-dt.centre[0],t=o-dt.centre[1];return ml(n*dt.axis[0]+t*dt.axis[1])<5.5&&ml(t*dt.axis[0]-n*dt.axis[1])<2.4},Nu=[-.72,-.17];function Gu(e){let o=5190,n=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,t=[];for(let a of pl){let r=[];for(let A=0;A<9e3&&r.length<a.pads;A++){let f=n()*Ua,m=a.r*Pu(n()),u=a.at[0]+Sr(f)*m*1.25,d=a.at[1]+Ho(f)*m,i=n()*Ua,s=n(),h=e(u,d);if(h==null||h<Nu[0]||h>Nu[1]||W3.some(([p,v,I])=>Hu(u-p,d-v)<I)||U3(u,d))continue;let c=.085+.085*s**1.3;r.some(p=>Hu(p[0]-u,p[2]-d)<.98*(p[3]+c))||r.push([u,h,d,c,i,s])}t.push(...r)}return{pads:t}}function Ou(e,{level:o,time:n},t=!1){let a=Gu(e).pads,r=[],A=[],f=[],m=[],u=t?16:22,d=(p,v,I)=>(r.push(...p),A.push(v[0],v[1]),f.push(...I),r.length/3-1);for(let[p,,v,I,w,x]of a){let b=x>.82?.02:.004,E=[0,.5,.86,1],g=r.length/3;E.forEach((l,y)=>{for(let B=0;B<=u;B++){let C=w+.2+(Ua-.4)*B/u,S=1+.03*Ho(C*5+x*30)+.02*Ho(C*9),Q=I*l*(y?S:0),k=y?1:0;d([p+Sr(C)*Q*k,Qn+.007+b*l**4*(1+.5*Ho(C*3+x*9))+.0025*l*l*Ho(C*4+x*20),v+Ho(C)*Q*k],[p,v],[x*.9,(C-w)/Ua,l])}});for(let l=0;l<E.length-1;l++)for(let y=0;y<u;y++){let B=g+l*(u+1)+y;l&&m.push(B,B+1,B+u+1),m.push(B+1,B+u+2,B+u+1)}}let i=a.filter((p,v)=>v%4===1&&p[5]<.8);i.forEach(([p,,v,I,w,x],b)=>{let E=w+3,g=p+Sr(E)*I*1.05,l=v+Ho(E)*I*1.05,y=.07+.02*(x*7.3%1),B=b%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([S,Q,k,z,T],R)=>{for(let D=0;D<S;D++){let M=w+(D+R*.37)/S*Ua,_=y*Q,O=O3(1.35,k,B),F=Sr(M),H=Ho(M),G=r.length/3;for(let L=0;L<=3;L++)for(let P=-1;P<=1;P++){let W=L/3,V=z/.024*.3*y*Ho(hl*P3(1,.12+W*.8))**.8*(L===3?.1:1)*P,ee=_*Ho(O)*W+_*.22*W*W-_*.16*(1-ml(P))*Ho(hl*W);d([g+F*(_*Sr(O)*W+.006)-H*V,Qn+.012+.004*R+ee,l+H*(_*Sr(O)*W+.006)+F*V],[p,v],[T+x*.9,P,W])}for(let L=0;L<3;L++)for(let P=0;P<2;P++){let W=G+L*3+P;m.push(W,W+1,W+3,W+1,W+4,W+3)}}}),B===1)for(let S=0;S<14;S++){let Q=S*2.4,k=.004+.016*Pu(S/14),z=Sr(Q),T=Ho(Q),R=Qn+.03+.014*(1-S/20),D=r.length/3;d([g+z*k*.5-T*.002,Qn+.018,l+T*k*.5+z*.002],[p,v],[3,0,0]),d([g+z*k*.5+T*.002,Qn+.018,l+T*k*.5-z*.002],[p,v],[3,0,0]),d([g+z*k*1.3,R,l+T*k*1.3],[p,v],[3,0,1]),m.push(D,D+1,D+2)}});let s=new et;s.setAttribute("position",new Ye(r,3)),s.setAttribute("floats",new Ye(A,2)),s.setAttribute("made",new Ye(f,3)),s.setIndex(m),s.computeVertexNormals();{let p=s.attributes.normal;for(let v=0;v<p.count;v++)p.getY(v)<0&&p.setXYZ(v,-p.getX(v),-p.getY(v),-p.getZ(v))}let h=new St({side:ot});h.name="water_lilies",h.customProgramCacheKey=()=>"water-lilies",h.onBeforeCompile=p=>{Object.assign(p.uniforms,{lilyLevel:o,lilyTime:n}),p.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+p.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${Qn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(Qn-.05).toFixed(3)}, floats.y), smoothstep(${p0[0].toFixed(1)}, ${p0[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),p.fragmentShader=`varying vec3 vLily;
`+p.fragmentShader.replace("#include <color_fragment>",q3)};let c=new Qe(s,h);return c.name="water_lilies",c.userData.pads=a.length,c.userData.flowers=i.length,s.computeBoundingSphere(),c}var dl={toward:[-.866,-.5],run:1.02};function Wu(e,{level:o},n=!1){let t=n?9:14,a=[],r=[],A=[];for(let[d,,i,s,h]of Gu(e).pads){let c=G3(.03,Qn-e(d,i)),p=c*dl.run;for(let[v,I,w,x,b,E]of[[-.012,-.008,1.02,1.2,0,.34],[dl.toward[0]*p,dl.toward[1]*p,.84,1.1+.35*c,c/1.33,.52*Math.exp(-c*.9)]]){let g=a.length/3,l=d+v,y=i+I,B=(C,S,Q)=>{a.push(l+Sr(S)*s*C,Qn+.0035,y+Ho(S)*s*C),r.push(b,Q)};B(0,0,E);for(let[C,S]of[[w*.82,E],[w*x,0]])for(let Q=0;Q<t;Q++)B(C,h+Q/t*Ua,S);for(let C=0;C<t;C++){let S=g+1+C,Q=g+1+(C+1)%t;A.push(g,Q,S,S,Q,S+t,Q,Q+t,S+t)}}}let f=new et;f.setAttribute("position",new Ye(a,3)),f.setAttribute("shade",new Ye(r,2)),f.setIndex(A),f.computeBoundingSphere();let m=new kt({uniforms:{lilyLevel:o},transparent:!0,depthWrite:!1,fog:!1,side:ot,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${Qn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(p0[0]*.7).toFixed(1)}, ${p0[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),u=new Qe(f,m);return u.name="lily_shade",u.renderOrder=2,u}var q3=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var Gs=.02,gl=new Z(14,0,0),qa={c:new Z(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function Uu(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let n=o;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Va=(e,o,n)=>{let t=Math.min(1,Math.max(0,(n-e)/(o-e)));return t*t*(3-2*t)};function V3(e,o={},{side:n=ot,blending:t=R1}={}){return new kt({uniforms:{uColor:{value:new lt},uColor2:{value:new lt},uAlpha:{value:1},uT:{value:0},...o},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:t,fog:!1})}function qu({scene:e,camera:o,groundY:n,still:t=!1,lightTier:a=!1,wind:r=null,seed:A=Math.random()*1e9|0}){let f=Uu(A),m=(j,$)=>j+($-j)*f(),u=0,d=new Z,i=new Z;function s(j,$,ae=.7){o.getWorldDirection(d),d.y=0,d.lengthSq()<1e-6&&d.set(0,0,-1),d.normalize();let he=Math.atan2(d.x,d.z)+(f()-.5)*ae,ue=m(j,$);return new Z(o.position.x+Math.sin(he)*ue,0,o.position.z+Math.cos(he)*ue)}let h=ku({scene:e,phone:a}),c=h.of("butterfly").map(j=>({id:j,ph:f()*10,pos:new Z,vel:new Z,goal:null,rest:0,h:.85,yaw:f()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),p=[],v={x0:-14,x1:38,z0:-20,z1:18},I=()=>!1;function w(j,$,ae){for(let he=0;he<30;he++){let ue=j?new Z(j.x+m(-ae,ae),0,j.z+m(-ae,ae)):new Z(m(v.x0,v.x1),0,m(v.z0,v.z1));if(!(j&&Math.hypot(ue.x-j.x,ue.z-j.z)<$)&&n(ue.x,ue.z)>.25&&!I(ue.x,ue.z))return ue}return null}let x=!1,b=!1,E=m(15,35);function g(j){let $=c[0],ae=j?new Z(j.x,0,j.z):w(s(5,8,.3),0,1.5);return ae?($.pos.set(ae.x,n(ae.x,ae.z)+$.h,ae.z),$.goal=w(ae,1,3),b=!0,!0):!1}let l=(j,$)=>(j[0]-$[0])**2+(j[1]-$[1])**2+(j[2]-$[2])**2;function y(j,$){let ae=p.filter(he=>he[3]>1&&!c.some(ue=>ue!==j&&ue.perch&&l(ue.perch,he)<.06));return ae.length?(j.perch=$||ae[Math.floor(f()*ae.length)],j.sat=0,j.stay=m(9,26),!0):!1}function B(j,$,ae,he){let ue=j.perch,Me=i.set(ue[0]-j.pos.x,0,ue[2]-j.pos.z),Se=Me.length(),Oe=ue[1]+.012;if(j.sat){j.sat+=$,j.pos.lerp(i.set(ue[0],Oe,ue[2]),Math.min(1,$*5));let at=.16+1.3*Va(-.1,.75,Math.sin(ae*.55)+.35*Math.sin(ae*1.9));j.open+=(at-j.open)*Math.min(1,$*3.2),(j.sat>j.stay||o.position.distanceToSquared(j.pos)<.12)&&(j.perch=null,j.rest=0,j.goal=w(j.pos,2,6)||w()||j.goal,j.vel.set(0,0,.6))}else{let at=Math.min(1.1,.25+Se*.9),yt=Math.atan2(Me.z,Me.x)+Math.min(1,Se)*(.8*Math.sin(ae*.9)+.5*Math.sin(ae*2.3));j.vel.lerp(i.set(Math.cos(yt)*at,0,Math.sin(yt)*at),Math.min(1,$*4)),Se<.25?(j.pos.x+=(ue[0]-j.pos.x)*Math.min(1,$*3.5),j.pos.z+=(ue[2]-j.pos.z)*Math.min(1,$*3.5)):j.pos.addScaledVector(j.vel,$);let rt=Oe+Math.min(.7,Se*.6)+.06*Math.sin(ae*3.1)*Math.min(1,Se);j.pos.y+=(rt-j.pos.y)*Math.min(1,$*3),j.vel.lengthSq()>1e-4&&Se>.12&&(j.yaw=Math.atan2(-j.vel.x,-j.vel.z)),j.open=.22+1.02*(.5+.5*Math.sin(ae*24)),Se<.02&&Math.abs(Oe-j.pos.y)<.02&&(j.sat=.001)}h.pose(j.id,j.pos.x,j.pos.y,j.pos.z,j.yaw,.03*Math.sin(ae*1.3),j.sat?.22:.1,j.open,he)}let C=h.of(Mo).map(j=>({id:j,from:null,to:null,t0:0,fly:1,hold:1,ph:f()*9,yaw:0}));function S(j){let $=j.to||p[Math.floor(f()*p.length)],ae=null;for(let he=0;he<14;he++){let ue=p[Math.floor(f()*p.length)],Me=l(ue,$);Me>.004&&!C.some(Se=>Se.to===ue)&&(!ae||Me<l(ae,$)&&f()<.85)&&(ae=ue)}j.from=$,j.to=ae||$,j.t0=u,j.fly=.7+Math.sqrt(l(j.from,j.to))/.85,j.hold=m(1.2,5)}function Q(){if(!p.length||t&&!k){C.forEach(j=>h.away(j.id));return}for(let j of C){(!j.to||u-j.t0>j.fly+j.hold)&&S(j);let $=Math.min(1,(u-j.t0)/j.fly),ae=Va(0,1,$),he=Math.sin($*Math.PI),ue=u*1.7+j.ph,Me=[0,1,2].map(at=>j.to[at]-j.from[at]),Se=$>=1,Oe=Se?.9*Math.sin(ue*.8):0;if($<.85&&Me[0]*Me[0]+Me[2]*Me[2]>1e-4){let at=Math.atan2(-Me[0],-Me[2]);j.yaw+=Math.atan2(Math.sin(at-j.yaw),Math.cos(at-j.yaw))*.12}h.pose(j.id,j.from[0]+Me[0]*ae+.05*he*Math.sin(ue*3.1),j.from[1]+Me[1]*ae+.012+he*(.07+.05*Math.sin(ue*2.3)),j.from[2]+Me[2]*ae+.05*he*Math.cos(ue*2.7),j.yaw+Oe,.1*he*Math.sin(ue*3.1),Se?.35+.08*Math.sin(ue*4):-.12,Se?0:1)}}let k=!1;function z(j){if(x||(x=!0,c.forEach($=>{let ae=w();ae&&($.pos.set(ae.x,n(ae.x,ae.z)+.85,ae.z),$.goal=w(ae,2,8))})),t&&!b){c.forEach($=>h.away($.id));return}if(!t&&u>=E){let $=c[Math.floor(f()*c.length)],ae=w(s(4,9,.5),0,1.5);ae&&($.goal=ae),E=u+m(30,70)}c.forEach(($,ae)=>{if(!$.goal)return;let he=u+$.ph,ue=!t||$===c[0]||$.stay>1e5?1:0;if($.perch){B($,j,he,ue);return}let Me=i.set($.goal.x-$.pos.x,0,$.goal.z-$.pos.z),Se=Me.length();if(Se<.6&&($.rest+=j,$.rest>m(.5,3))){if(p.length&&f()<.3&&y($))return;$.goal=f()<.75?w($.pos,2,7)||$.goal:w()||$.goal,$.rest=0}let Oe=Math.atan2(Me.z,Me.x)+1.1*Math.sin(he*.9)+.6*Math.sin(he*2.3+ae),at=(Se<.6?.35:1.1)*(.75+.35*Math.sin(he*3.1));if($.vel.lerp(new Z(Math.cos(Oe)*at,0,Math.sin(Oe)*at),Math.min(1,j*3)),I($.pos.x,$.pos.z)){let Wt=w();Wt&&($.pos.set(Wt.x,n(Wt.x,Wt.z)+$.h,Wt.z),$.goal=w(Wt,2,8)||Wt)}else I($.pos.x+$.vel.x*j,$.pos.z+$.vel.z*j)?($.vel.multiplyScalar(-.6),$.goal=w($.pos,2,7)||w()||$.goal):$.pos.addScaledVector($.vel,j);I($.goal.x,$.goal.z)&&($.goal=w($.pos,2,7)||w()||$.goal);let yt=Math.sin(he*24)*(Math.sin(he*.7+ae)>-.55?1:.12),rt=n($.pos.x,$.pos.z);!(rt>.1)&&$.goal&&($.goal=w($.pos,0,4)||w()),$.pos.y+=(Math.max(rt,.02)+$.h+.3*Math.sin(he*.8+ae)+.08*yt-$.pos.y)*Math.min(1,j*4),$.vel.lengthSq()>1e-6&&($.yaw=Math.atan2(-$.vel.x,-$.vel.z)),$.open=.22+1.02*(.5+.5*yt),h.pose($.id,$.pos.x,$.pos.y,$.pos.z,$.yaw,.15*Math.sin(he*1.7),.12,$.open,ue)})}let T=h.of(Wa).map(j=>({id:j,pos:new Z,yaw:0,from:new Z,to:new Z,t0:0,hold:0})),R=null,D=m(8,18);function M(){o.getWorldDirection(d);let j=pl.filter(({at:[$,ae]})=>{let he=$-o.position.x,ue=ae-o.position.z,Me=Math.hypot(he,ue);return Me>2&&Me<24&&(he*d.x+ue*d.z)/Me>.3});if(j.length){let{at:[$,ae]}=j[Math.floor(f()*j.length)];return new Z($,Gs,ae)}for(let $=0;$<24;$++){let ae=s(3,16,1.1),he=n(ae.x,ae.z);if(he>-.25&&he<.18)return ae.y=Math.max(he,Gs),ae}return null}function _(j){let $=j||M();if(!$)return!1;let ae=f()<.6?1:2;return R={t0:u,dur:m(26,48),c:$,n:ae},T.forEach((he,ue)=>{he.from.set($.x+m(-1,1),$.y+m(.9,1.4),$.z+m(-1,1)),he.to.copy(he.from),he.t0=u,he.hold=m(.6,2),he.pos.copy(he.from),ue>=ae&&h.away(he.id)}),!0}function O(){if(!R){!t&&u>=D&&!_()&&(D=u+10);return}let j=u-R.t0;if(j>R.dur){R=null,T.forEach($=>h.away($.id)),D=u+m(14,40);return}T.forEach(($,ae)=>{if(ae>=R.n)return;let he=(u-$.t0)/.45;if(he>=1&&u-$.t0>.45+$.hold){$.from.copy($.pos);let Oe=R.c;$.to.set(Oe.x+m(-2.2,2.2),0,Oe.z+m(-2.2,2.2)),$.to.y=Math.max(n($.to.x,$.to.z),Gs)+m(.85,1.5),j>R.dur-2&&($.to.y+=6),$.t0=u,$.hold=m(.5,2.2)}let ue=Va(0,1,Math.min(1,he));$.pos.lerpVectors($.from,$.to,ue),$.pos.y+=.02*Math.sin(u*7+ae);let Me=$.to.clone().sub($.from);if(Me.lengthSq()>1e-6){let Oe=Math.atan2(-Me.x,-Me.z);$.yaw+=Math.atan2(Math.sin(Oe-$.yaw),Math.cos(Oe-$.yaw))*.2}let Se=he>0&&he<1?Math.sin(he*Math.PI):0;h.pose($.id,$.pos.x,$.pos.y,$.pos.z,$.yaw,.12*Math.sin(u*2.1+ae)*(1-Se),-.3*Se,1,Math.max(0,Math.min(1,j/.8,(R.dur-j)/.8)))})}let F=Cu({scene:e,camera:o,rand:f}),H=m(4,7),G=new io,L=new je,P=new Z(10,Gs+.4,0),W=(j,$)=>{let ae=n(j,$);return ae===0||ae<-.2},V=[0,1,2,3,4,5,6,7].map(j=>[7*Math.cos(j*Math.PI/4),7*Math.sin(j*Math.PI/4)]),ee=[10.75,15.08],q=j=>W(j.x,j.z)&&Math.hypot(j.x-ee[0],j.z-ee[1])>20&&V.every(([$,ae])=>n(j.x+$,j.z+ae)<.05),N=j=>[0,1,2,3,4,5,6,7].some($=>{let ae=$*Math.PI/4;return[11,16,21].some(he=>n(j.x+Math.cos(ae)*he,j.z+Math.sin(ae)*he)>.05)});function U(){for(let j=0;j<80;j++){let $=new Z(m(-40,62),Gs+.4,m(-38,48)),ae=$.distanceTo(o.position);if(G.containsPoint($)&&ae>8&&ae<P.distanceTo(o.position)+4&&q($)&&N($))return $}for(let j=0;j<24;j++){let $=s(12,40,.8);if(q($))return $}return null}function oe(j){o.updateMatrixWorld(),L.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),G.setFromProjectionMatrix(L);let $=j||U();if(!$)return!1;let ae=f()<.35?1:f()<.55?2:3,he=[$];for(let ue=1;ue<ae;ue++)he.push(f()<.45?he[ue-1]:U()||he[ue-1]);return F.school(he)}let ne=!1;function te(j){if(ne=j,j)for(let $ of[...F.fishes,...Object.values(F.parts).flat().map(ae=>ae.mesh)])$&&($.visible=!1)}function J(j){ne||(F.update(j),!F.active&&!t&&u>=H&&(H=u+(oe()?m(12,22):2)))}let K=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,Y=Array.from({length:5},()=>{let j=V3(K),$=new Qe(new Bn(.13,.21),j);return $.visible=!1,e.add($),{l:$,m:j,st:null}}),se=m(4,10);function ie(j){let $=Y.find(Me=>!Me.st);if(!$)return;let ae=m(0,Math.PI*2),he=qa.r*Math.sqrt(f()),ue=j||new Z(qa.c.x+Math.cos(ae)*he,m(qa.y0,qa.y1),qa.c.z+Math.sin(ae)*he);$.st={t0:u,p0:ue.clone(),fall:m(.55,.85),sway:m(.25,.5),per:m(1.3,2.2),ph:m(0,6),spin:m(2,5),drift:new Te(m(.15,.45),m(-.15,.15)),landed:-1},$.m.uniforms.uColor.value.set(f()<.6?"#7d9a3c":f()<.5?"#b7a640":"#a7863a"),$.l.visible=!0,$.l.position.copy(ue)}function re(){!t&&u>=se&&(o.position.distanceTo(qa.c)<70&&ie(),se=u+m(6,16)),Y.forEach(j=>{let $=j.st;if(!$)return;let ae=u-$.t0;if($.landed<0){let he=$.p0.y-$.fall*ae,ue=$.p0.x+$.drift.x*ae+$.sway*Math.sin(ae*6.283/$.per+$.ph),Me=$.p0.z+$.drift.y*ae+$.sway*.6*Math.cos(ae*6.283/$.per+$.ph),Se=n(ue,Me)+.03;j.l.position.set(ue,Math.max(he,Se),Me),j.l.rotation.set(ae*$.spin,ae*$.spin*.7+$.ph,.9*Math.sin(ae*6.283/$.per+$.ph)),he<=Se&&($.landed=u,j.l.rotation.set(-Math.PI/2+m(-.3,.3),0,m(0,6)))}else{let he=(u-$.landed)/6;j.m.uniforms.uAlpha.value=1-Va(.5,1,he),he>1&&(j.st=null,j.l.visible=!1,j.m.uniforms.uAlpha.value=1)}})}let fe=1.45;function Ae(){let j=[],$=[],ae=[],he=[],ue=[],Me=$e=>new lt($e),Se=Me("#f3f4f2"),Oe=Me("#a4adb5"),at=Me("#e9bd3c"),yt=Me("#1c1c1c");function rt($e,Qt,so,Gt){return j.push($e[0],$e[1],$e[2]),$.push(Qt.r,Qt.g,Qt.b),ae.push(so),he.push(Gt[0],Gt[1],Gt[2]),j.length/3-1}function Zo($e,Qt,so,Gt,Ht,yn,Do=12,wn=10,ya=0){let Li=j.length/3;for(let En=0;En<=wn;En++){let it=En/wn*Math.PI,xo=Math.cos(it),yr=Math.sin(it);for(let wa=0;wa<=Do;wa++){let Ms=wa/Do*Math.PI*2,Ea=yr*Math.cos(Ms),tn=yr*Math.sin(Ms),Dg=typeof yn=="function"?yn(Ea,tn,xo):yn,C1=1-ya*Math.max(0,-xo);rt([Ea*Gt*C1,Qt+tn*Ht*C1,$e+xo*so],Dg,-9,[Ea/Gt,tn/Ht,xo/so].map((zg,w4,_g)=>zg/Math.hypot(..._g)))}}for(let En=0;En<wn;En++)for(let it=0;it<Do;it++){let xo=Li+En*(Do+1)+it,yr=xo+Do+1;ue.push(xo,yr,xo+1,xo+1,yr,yr+1)}}Zo(0,0,.26,.062,.06,($e,Qt)=>Qt>.35&&Math.abs($e)<.85?Oe:Se,12,10,.45),Zo(.265,.04,.06,.042,.045,($e,Qt,so)=>so>.2&&Qt>.25&&Math.abs($e)>.55&&Math.abs($e)<.85?yt:Se,8,6),Zo(.345,.03,.05,.012,.016,at,6,5);{let $e=j.length/3,Qt=[0,1,0];rt([0,.012,-.18],Se,-9,Qt),rt([-.065,.006,-.33],Se,-9,Qt),rt([.065,.006,-.33],Se,-9,Qt),rt([0,.006,-.315],Se,-9,Qt),ue.push($e,$e+1,$e+3,$e,$e+3,$e+2)}let Wt=fe/2,So=.36,Ss=$e=>$e<So?.06+.04*$e/So:.1-.62*($e-So),_i=$e=>$e<So?-.12+.005*$e/So:-.115-.3*($e-So);for(let $e of[1,-1]){let Qt=j.length/3,so=14;for(let Gt=0;Gt<=so;Gt++){let Ht=.05+(Wt-.05)*Gt/so,yn=Ss(Ht),Do=_i(Ht),wn=Math.max(0,(Ht-(Wt-.16))/.16),ya=Do+(yn-Do)*Math.pow(wn,1.5)*.92;rt([$e*Ht,.03,yn],Se,$e*Ht,[0,1,0]),rt([$e*Ht,.03,ya],Se,$e*Ht,[0,1,0])}for(let Gt=0;Gt<so;Gt++){let Ht=Qt+2*Gt;ue.push(Ht,Ht+1,Ht+2,Ht+1,Ht+3,Ht+2)}}for(let $e=0;$e<ue.length;$e+=3){let[Qt,so,Gt]=[ue[$e],ue[$e+1],ue[$e+2]];if(ae[Qt]===-9)continue;let Ht=j[so*3]-j[Qt*3],yn=j[so*3+2]-j[Qt*3+2],Do=j[Gt*3]-j[Qt*3],wn=j[Gt*3+2]-j[Qt*3+2];yn*Do-Ht*wn<0&&(ue[$e+1]=Gt,ue[$e+2]=so)}let en=new et;return en.setAttribute("position",new Ye(j,3)),en.setAttribute("color",new Ye($,3)),en.setAttribute("span",new Ye(ae,1)),en.setAttribute("normal",new Ye(he,3)),en.setIndex(ue),en.boundingSphere=new Jt(new Z,1),en}let we=`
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
    }`,ve=Ae(),Re=5,be=new kt({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new Z(.84,.24,.485).normalize()}},vertexShader:we,fragmentShader:Ee,side:ot,fog:!1}),ce=new qt;ce.visible=!1,e.add(ce);let le=Array.from({length:Re},()=>{let j=be.clone(),$=new Qe(ve,j);return $.frustumCulled=!1,ce.add($),{g:$,m:j,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:f()*6.28}}),xe=null,De=m(6,12),_e=new Z,Pe=new Z,ye=new Z,Ve=new Z,Ce=new Z,Le=new Z,X=new je,ge=new Z(0,1,0),Ie=new jt,Ge=new Z(0,0,1);function ke(){o.getWorldDirection(d),d.y=0,d.lengthSq()<1e-6&&d.set(0,0,-1),d.normalize();let j=gl.clone().sub(o.position).setY(0);j.lengthSq()<1&&j.copy(d),j.normalize();let $=new Z(-j.z,0,j.x),ae=gl.clone().addScaledVector(j,m(80,110)).addScaledVector($,m(-5,15)).setY(0),he=f()<.35,ue=gl.clone().addScaledVector($,he?m(2,16):m(24,34)).addScaledVector(j,m(-8,8)).setY(0),Me=2+Math.floor(f()*(Re-2)),Se=ae.distanceTo(ue),Oe=$.clone().multiplyScalar(.12).addScaledVector(j,-1).normalize(),at=m(3.4,4.4),yt=m(5,9);xe={t0:u,n:Me,from:ae,mid:ue,L1:Se,on:Oe,speed:at,hold:yt,h0:m(12,16),h1:m(9,13),dur:yt+3+(Se+60)/at},le.forEach((rt,Zo)=>{rt.g.visible=Zo<Me,rt.r=m(5,10),rt.w=(f()<.75?1:-1)*m(6.5,8.5)/rt.r,rt.ph=m(0,6.28),rt.y=m(-2,2),rt.bout=u+m(0,6),rt.boutLen=m(1.6,3.2),rt.off=[m(-6,6),m(-6,6)]}),ce.visible=!0}function ft(j,$,ae){let he=$-xe.hold,ue=.3*$+(he<=0?0:he<6?xe.speed*he*he/12:xe.speed*(he-3)),Me=ue<xe.L1?xe.from.clone().lerp(xe.mid,ue/xe.L1):xe.mid.clone().addScaledVector(xe.on,ue-xe.L1),Se=Math.min(1,ue/xe.L1),Oe=xe.h0+(xe.h1-xe.h0)*Se*Se*(3-2*Se),at=j.ph+j.w*$;return ae.set(Me.x+j.off[0]+j.r*Math.cos(at),Oe+j.y+.8*Math.sin($*.4+j.ph),Me.z+j.off[1]+j.r*Math.sin(at))}function nt(){if(!xe)if(!t&&u>=De)ke();else return;let j=u-xe.t0;if(j>xe.dur){xe=null,ce.visible=!1,De=u+m(25,50);return}for(let $=0;$<xe.n;$++){let ae=le[$];ft(ae,j,ae.g.position),ft(ae,j-.1,_e),ft(ae,j+.1,Pe),Le.subVectors(Pe,_e).multiplyScalar(5),ye.copy(Pe).add(_e).addScaledVector(ae.g.position,-2).multiplyScalar(100),X.lookAt(Le,Ce,ge),ae.g.quaternion.setFromRotationMatrix(X),Ve.setFromMatrixColumn(X,0),ae.g.quaternion.multiply(Ie.setFromAxisAngle(Ge,-Math.atan2(ye.dot(Ve),9.8))),ae.g.scale.setScalar(Math.min(1.5,Math.max(1,ae.g.position.distanceTo(o.position)/90))),u>ae.bout+ae.boutLen&&(ae.bout=u+m(3,9),ae.boutLen=m(1.4,3));let he=Va(ae.bout,ae.bout+.3,u)*(1-Va(ae.bout+ae.boutLen-.3,ae.bout+ae.boutLen,u)),ue=(u-ae.bout)*2.6*6.283+ae.flapPh,Me=Math.sin(ue);ae.m.uniforms.uArm.value=.13+.03*Math.sin(u*.7+$)+he*.48*Me,ae.m.uniforms.uHand.value=-.22+he*(.3*Math.sin(ue-.7)-.05)}}for(let j of[h.mesh,h.wings])j.userData.soon=!0;function It(j){F.setRipples(j)}let At=null,st=!1;function Mt(){let j=o.position,$=(!t||st)&&!ne&&j.x>6&&j.x<39&&j.y<9&&Math.abs(j.z)<18;if(!At&&$){let ae=Uu(361),he=[];for(let Me=0;Me<(a?44:92);Me++){let Se=12+17*ae(),Oe=15*ae()-8,at=n(Se,Oe);at>.2&&he.push(Se,at+.33,Oe)}if(!he.length)return;let ue=new et;ue.setAttribute("position",new Ye(he,3)),ue.computeBoundingSphere(),ue.boundingSphere.radius+=2.5,At=new sA(ue,new kt({uniforms:{seconds:{value:u}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),At.name="meadow_seeds",e.add(At)}At&&(At.visible=$,At.material.uniforms.seconds.value=u)}function Pt(j){h.held||(h.clock.value=u%512,z(j),Q(),O(),h.show())}function ao(j){t||(u+=j),Mt(),Pt(j),J(t?0:j),re(),nt()}function de(j,$){j==="seeds"?(st=!0,Mt()):j==="butterflies"?g($&&new Z(...$)):j==="bees"?k=!0:j==="settle"?c.forEach((ae,he)=>{let ue=p.filter(Me=>Me[3]>1)[he*9+3];ue&&(b=!0,ae.goal=new Z(...ue),ae.pos.set(ue[0],ue[1]+.012,ue[2]),ae.yaw=he*2.1,y(ae,ue),ae.sat=.001,ae.stay=1e6,ae.pos.y=ue[1])}):j==="dragonflies"?_($&&new Z(...$)):j==="fish"?oe($&&new Z(...$)):j==="leaf"?ie($&&new Z(...$)):j==="flock"&&ke()}function Ze(j){u+=j,Mt(),Pt(j),J(j),re(),nt()}return{update:ao,show:de,step:Ze,setRipples:It,setQuiet:te,setKeepOut(j){I=j},setPerches(j){p=j},insects:h,get t(){return u},leap:F,parts:{flies:c,darters:T,bees:C,fish:F.fish,leaves:Y,flock:ce}}}function vl(e,o){if(!o)return!1;let{x:n,y:t,z:a}=e.position,r=o(n,a);return r>.04&&t-r>.8&&t-r<4.4}var Os=new Z;function K3(e,o,n){let{x:t,y:a,z:r}=e;if(a<Math.max(.04,n(t,r))+.68)return!1;if(!o)return!0;let A=o.trunk;if(A&&Math.hypot(t-A.x,r-A.z)<(a>A.top-3?6.8:A.r+.35))return!1;for(let f of o.lines){let m=f.bx-f.ax,u=f.bz-f.az,d=Ct.clamp(((t-f.ax)*m+(r-f.az)*u)/(m*m+u*u||1),0,1);if(Math.hypot(t-f.ax-m*d,r-f.az-u*d)<f.r+.35)return!1}for(let{inv:f,bb:m}of o.boxes)if(Os.copy(e).applyMatrix4(f),Os.x>m.min.x&&Os.x<m.max.x&&Os.z>m.min.z&&Os.z<m.max.z)return!1;return!0}function Vu(e,o,n,t,a){if(!vl(e,o))return null;let r=e.position,A=e.getWorldDirection(new Z);if(Math.abs(A.y)>.78)return null;let f=Ct.clamp(A.y*2.6,-.66,.52);A.setY(0).normalize();let m=new Z(-A.z,0,A.x),u=[[-9,9,2.2],[-4,6,.82],[-1.4,4,.18],[.32,3.2,-.15],[2.45,1.7,.13],[3,-.4,.69],[1.7,-2.6,.94],[-1.6,-2.8,.51],[-3,.2,-.04],[-2.3,2.6,-.4],[.15,3.8,.03],[2.5,4.6,.88],[5.7,6.5,2.1],[13,15,4.6]],d=[[-8,.5,2.1],[-5,3.4,.85],...u.slice(2,12),[5.4,4.6,2.1],[9,1,3.8]],i=[[-6,8,1.7],[-2.3,5.2,.54],[0,3.3,-.08],[2.8,3.5,.21],[3.6,5,.91],[2.4,6.4,.69],[.15,5.6,-.4],[-2.8,5.2,.15],[-8,10,3.3]];for(let s of[u,d,i])for(let h of[t,-t]){let c=s.map(([b,E,g])=>r.clone().addScaledVector(A,E*a).addScaledVector(m,b*h*a).setY(r.y+f+g)),p=new lA(c),v=p.getLength(),I=Math.ceil(v/.22),w=!0,x=new Z;for(let b=0;b<=I;b++)if(p.getPointAt(b/I,x),x.distanceTo(r)<2.25||!K3(x,n,o)){w=!1;break}if(w)return{curve:p,length:v,kind:s===i?"skim":"orbit"}}return null}function Ku(e,o){let n=[],t=[],a=new Z,r=s=>.6436*(s.x+1.75)-.7654*(s.z+4.387),A=-1/0;if(e.traverse(s=>{if(!s.isMesh||!s.geometry.attributes.position?.array)return;let h=s.material?.name||"";if(h===o.materials.roofPaint1||h===o.materials.roofPaint2){s.updateWorldMatrix(!0,!1);let c=s.geometry.attributes.position,p=s.matrixWorld,v=p.elements,I=v[1]===0&&v[9]===0;if(n.push({p:c,world:p,upright:I}),I)for(let w=0;w<c.count;w++)A=Math.max(A,c.getY(w)*v[5]+v[13]);else for(let w=0;w<c.count;w++)A=Math.max(A,a.fromBufferAttribute(c,w).applyMatrix4(p).y)}else h.startsWith(o.prefixes.houseChimney)&&(s.updateWorldMatrix(!0,!1),t.push(r(new ct().setFromObject(s).getCenter(a))))}),!Number.isFinite(A))return null;let f=[],m=[],u=A-.08,d=1/0,i=-1/0;for(let{p:s,world:h,upright:c}of n){let p=h.elements;for(let v=0;v<s.count;v++){if(c&&s.getY(v)*p[5]+p[13]<=u||(a.fromBufferAttribute(s,v).applyMatrix4(h),a.y<=u))continue;let I=r(a);f.push({x:a.x,y:a.y,z:a.z,a:I}),d=Math.min(d,I),i=Math.max(i,I)}}for(let s=d+.8;s<=i-.8;s+=.3){if(t.some(v=>Math.abs(v-s)<1))continue;let h=new Z,c=0,p=-1/0;for(let v of f)Math.abs(v.a-s)>=.06||(h.add(v),p=Math.max(p,v.y),c++);c&&m.push(h.divideScalar(c).setY(p))}return{spots:m,yaw:Math.atan2(.7654,.6436)}}var Y3=new Z(.84,.24,.485).normalize(),$r=1.9,Rn=(e,o,n)=>e+(o-e)*n,Bt=(e,o,n)=>{let t=Math.min(1,Math.max(0,(n-e)/(o-e)));return t*t*(3-2*t)},j3=`varying vec3 vN, vL, vW; varying vec2 vUv;
  void main(){ vL = position; vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,J3=`uniform vec3 uKey, uCol, uCol2; uniform int uMode; uniform float uBlink; varying vec3 vN, vL, vW; varying vec2 vUv;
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
  }`;function jn(e,o=0,n=e){return new kt({uniforms:{uKey:{value:Y3},uCol:{value:new lt(e)},uCol2:{value:new lt(n)},uMode:{value:o},uBlink:{value:0}},vertexShader:j3,fragmentShader:J3,side:ot})}function X3(){let e=[[0,-10,0,15],[9,-12,4,25],[16,-13,11,33],[23,-14,20,37],[29,-16,30,39],[35,-18,40,40],[41,-20,50,40],[47,-22,61,39],[53,-23,73,38],[59,-24,85,35],[65,-24,97,32],[72,-23,109,28],[79,-21,121,22],[88,-18,129,15],[97,-14,133,8],[106,-9,127,0],[113,-5,113,-5]],o=[0,.065,.22,.44,.68,.86,1,.86,.68,.44,.22,.065],n=[],t=[],a=[],r=o.length;for(let f=0;f<e.length-1;f++){let m=e[f],u=e[f+1],d=u[2]-m[2],i=u[3]-m[3],s=Math.hypot(d,i);for(let h of[0,.21,.54,.82,1]){let c=m[0]+h*(u[0]-m[0]),p=m[1]+h*(u[1]-m[1]),v=Math.sin(h*Math.PI),I=Bt(6,14,f),w=(1-v)*(.75+3.5*I),x=m[2]+h*d+w*i/s,b=m[3]+h*i-w*d/s,E=Math.min(1,(f+h)/2,(16-f-h)/1.5);for(let g=0;g<r;g++){let l=o[g],y=g<=r/2,B=Math.sin(Math.PI*l),C=(y?1:-1)*5.2*Math.sqrt(B)*(1-l)**2,S=4.4*B+C+v*(.58+I*.41)*l,Q=3.2*Math.sin(c*.042)-.034*c,k=Bt(.82,1,l)*(.5-h)*(.04+.21*I),z=n.length/3;if(n.push((c+(x-c)*l+d*k)*.001,(Q+E*S)*.001,(p+(b-p)*l+i*k)*.001),t.push(f+h,l),h>0){let T=g===r-1?z-g:z+1;a.push(z-r,T-r,z,z,T-r,T)}}}}let A=new et;return A.setAttribute("position",new Ye(n,3)),A.setAttribute("uv",new Ye(t,2)),A.setIndex(a),A.computeVertexNormals(),A.boundingSphere=new Jt(new Z,.16),A}var $3=`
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
  }`;function Z3(){let e=new Bn(1,1,16,5),o=e.attributes.position,n=e.attributes.uv;for(let t=0;t<o.count;t++){let a=2*n.getX(t)-1,r=n.getY(t),A=.051+.009*Math.abs(a)-.002*Math.cos(8*Math.PI*a);o.setXYZ(t,a*(.011+.011*r),.004*a*a-.003*r*(1-r),r*A)}return e.computeVertexNormals(),e}function ev(){let e=[],o=[],n=[];for(let a of[-1,1])for(let r=0;r<=20;r++){let A=r/20,f=Math.sqrt(1-(2*A-1)**2)*(1.22-.71*A);for(let m=0;m<=10;m++){let u=m/5-1,d=-.032+.105*A,i=u*f*.68+.21-.24*A,s=Math.max(.035*Math.sqrt(Math.max(0,1-(d/.062)**2)),.028-.021*A*A)+.0048*f*(1-u*u);e.push(a*s*Math.cos(i),s*Math.sin(i),d),o.push(A,m/10);let h=o.length/2-1;r&&m&&n.push(h-12,h-1,h,h-12,h,h-11)}}let t=new et;return t.setAttribute("position",new Ye(e,3)),t.setAttribute("uv",new Ye(o,2)),t.setIndex(n),t.computeVertexNormals(),t}function Yu({scene:e,camera:o,groundY:n,obstacles:t,visitsAllowed:a=()=>!0,still:r=!1,seed:A=Math.random()*1e9|0}){let f=A>>>0,m=()=>{f=f+1831565813>>>0;let ce=f;return ce=Math.imul(ce^ce>>>15,ce|1),ce^=ce+Math.imul(ce^ce>>>7,ce|61),((ce^ce>>>14)>>>0)/4294967296},u=(ce,le)=>ce+(le-ce)*m(),d="#f4b410",i="#ffe39b",s=new qt,h=new qt,c=new qt,p=new qt;s.add(h);let v=new Qe(new Qa(1,28,20),jn(d,1,i));v.scale.set(.034,.034,.062),h.add(v),h.position.set(0,.05,0),c.position.set(0,.028,-.048),h.add(c);let I=new Qe(new Qa(1,24,18),jn(d,2));I.scale.set(.028,.027,.03),c.add(I);let w=new Qe(new Vc(.0095,.02,16),jn("#e9ab88",6));w.rotation.x=-Math.PI/2,w.position.set(0,-.003,-.036),c.add(w);let x=[];for(let ce of[-1,1]){let le=new Qe(new Qa(.0063,18,14),jn("#0b0908",5));le.position.set(ce*.0205,.004,-.0148),c.add(le),x.push(le)}let b=new Qe(ev(),jn(d,7));h.add(b);let E=X3(),g=jn(d,3),l=new bt;g.uniforms.uPose={value:l},g.vertexShader=$3;let y=[-1,1].map(ce=>{let le=new Qe(E,g);return le.position.set(ce*.016,.011,-.015),le.scale.x=ce,h.add(le),le});p.position.set(0,.008,.05),h.add(p),p.add(new Qe(Z3(),jn("#111",4)));let B=jn("#a98478"),C=new Ur(.0013,.0022,1,6).translate(0,.5,0).rotateX(-Math.PI/2),S=jn("#2a2220"),Q=[-1,1].map(ce=>{let le=new Qe(new Ur(.0024,.0028,.032,6),B);le.position.set(ce*.012,.016,.002),s.add(le);for(let[xe,De]of[[-.42,.017],[0,.02],[.42,.017],[Math.PI,.013]]){let _e=new Qe(C,B);_e.scale.set(1,1,De),_e.position.set(0,-.0145,0),_e.rotation.set(0,xe+ce*.08,0,"YXZ");let Pe=new Qe(new Vc(.0011,.004,5).rotateX(-Math.PI/2-.35),S);Pe.position.set(0,-2e-4,-1),Pe.scale.set(1,1,1/De),_e.add(Pe),le.add(_e)}return le});s.scale.setScalar($r),s.visible=!1,e.add(s);function k(ce,le,xe=0){let De=le*ce,_e=Bt(-.28,.92,xe)*ce;l.set(ce,De,(-.13-.46*xe-.17*le)*ce,_e);for(let Pe of y)Pe.visible=ce>.002;b.scale.x=1-.32*Bt(.04,.61,ce),b.visible=ce<.65}let z=null,T=[],R=0;function D(ce){z={...ce,p:ce.c.clone()}}function M(ce,le){T=ce.map(xe=>xe.clone().setY(xe.y+_)),R=le}let _=(.0022-.0015)*$r+3e-4;function O(ce){let le=z.bins.reduce((De,_e)=>Math.abs(_e.a-ce)<Math.abs(De.a-ce)?_e:De,z.bins[0]),xe=Math.max(...z.bins.filter(De=>Math.abs(De.a-le.a)<=.07).map(De=>De.y));return z.c.clone().addScaledVector(z.along,le.a).addScaledVector(z.front,le.f).setY(xe+_)}let F=()=>{let ce=z.bins.map(le=>le.a);return[Math.min(...ce)+.15,Math.max(...ce)-.15]},H=0,G="away",L={},P=u(18,35),W=!1,V=new Z,ee=new Z,q=(ce,le,xe,De,_e)=>_e.set(0,0,0).addScaledVector(ce,(1-De)*(1-De)).addScaledVector(le,2*De*(1-De)).addScaledVector(xe,De*De),N=()=>Math.atan2(-z.front.x,-z.front.z);function U(ce,le,xe,De,_e){let Pe=le.clone().lerp(ce,.45);Pe.y=Math.max(le.y,ce.y)+1,G="in",L={t0:H,fromYaw:L.yaw,look:L.look,tilt:L.tilt,dur:_e,from:ce.clone(),ctrl:Pe,spot:le,yaw:xe,where:De,crouch:De==="roof"?.22:0},s.visible=!0}function oe(){if(!z)return!1;let[ce,le]=F(),xe=O(u(ce,le)),De=z.front.clone().applyAxisAngle(new Z(0,1,0),u(-1.2,1.2)),_e=xe.clone().addScaledVector(De,u(14,20));return _e.y+=u(3,6),U(_e,xe,N()+u(-.6,.6),"bench",u(2.6,3.4)),!0}function ne(ce,le,xe){G="perch",L={t0:H,dur:xe==="roof"?u(120,240):u(9,16),spot:ce.clone(),yaw:le,where:xe,hop:null,nextAct:H+u(.4,1),look:0,lookTo:0,tailK:0,tilt:0,tiltTo:0}}function te(){let ce=T[Math.floor(m()*T.length)].clone();U(L.spot,ce,R+(m()<.5?0:Math.PI)+u(-.4,.4),"roof",u(2.4,3))}function J(){let ce=L.spot.clone().sub(o.position).setY(0).normalize().applyAxisAngle(new Z(0,1,0),u(-.8,.8)),le=L.spot.clone().addScaledVector(ce,u(24,32));le.y+=u(5,9);let xe=L.spot.clone().lerp(le,.35);xe.y=L.spot.y+.6,G="out",L={t0:H,fromYaw:L.yaw,look:L.look,tilt:L.tilt,dur:u(2.8,3.6),from:L.spot.clone(),ctrl:xe,to:le,crouch:.22}}function K(ce){let le=ce/L.crouch;h.rotation.z=0;let De=Math.atan2(L.from.x-L.ctrl.x,L.from.z-L.ctrl.z)-L.fromYaw;s.rotation.y=L.fromYaw+Math.atan2(Math.sin(De),Math.cos(De))*Bt(0,1,le),s.position.copy(L.from);for(let _e of Q)_e.visible=!0;s.position.y-=.02*Math.sin(le*Math.PI),h.rotation.set(.42-.35*le,0,0),c.rotation.set(-.38*(1-le),L.look*(1-le),L.tilt*(1-le)),p.rotation.set(-.05+.1*le,0,0),k(.55*le,.65*le)}function Y(ce,le,xe,De){let _e=(ce+.12)%.62,Pe=ce*Math.PI*2*5/.62+.82,ye=Bt(0,.12,_e)*(1-Bt(.414,.55,_e)),Ve=L.crouch?1-Bt(0,.065,ce):0,Ce=De?Bt(.825,.91,le):0,Le=De?Bt(.94,1,le):0,X=(ce-.825*L.dur)*30,ge=Rn(Rn(Math.sin(Pe),.65,Ve),.56+.43*Math.sin(X),Ce),Ie=Rn(Math.cos(Pe),.43*Math.cos(X),Ce)*(1-Ve),Ge=Rn(Rn(ye,.55,Ve),1,Ce)*(1-Le),ke=G==="visit"?Bt(.18,.235,le)*(1-Bt(.28,.335,le)):0;k(Rn(Ge,.94,ke),Rn(ge,.21,ke),Ie*(1-ke));let ft=.05*Math.sin(2*Math.PI*_e/.62-.78);if(s.position.y+=ft*(1-Ce)*Bt(0,.1,ce),xe.lengthSq()>1e-10&&(s.rotation.y=Math.atan2(-xe.x,-xe.z)),Ce){let It=L.yaw-s.rotation.y;s.rotation.y+=Math.atan2(Math.sin(It),Math.cos(It))*Bt(.845,.984,le)}let nt=Rn(.05-.13*(1-ye),.86-.44*Le,Ce);h.rotation.set(nt,0,0),p.rotation.set(Rn(.05,.33-.38*Le,Ce),0,0),p.scale.x=1+.43*Ce*(1-Le);for(let It of Q)It.visible=De&&le>.902;c.rotation.set((-.65+.27*Le)*Ce,0,0)}let se=7,ie=0,re=new Z,fe=new Z,Ae=new Z;function we(){let ce=Vu(o,n,t,m()<.5?1:-1,u(.93,1.13));return ce?(G="visit",L={...ce,t0:H,dur:ce.length/u(4.7,5.7),dodge:0},s.visible=!0,!0):!1}function Ee(ce,le){let xe=Math.min(1,ce/L.dur),De=L.curve,_e=xe+.034*Math.sin(4*Math.PI*xe);De.getPointAt(_e,s.position),De.getPointAt(Math.max(0,_e-.018),re),De.getPointAt(Math.min(1,_e+.018),fe),ee.subVectors(fe,re).normalize(),re.subVectors(s.position,re).normalize(),fe.sub(s.position).normalize();let Pe=Ct.clamp(2.3*(re.z*fe.x-re.x*fe.z),-.8,.8),ye=Math.hypot(o.position.x-s.position.x,o.position.z-s.position.z),Ve=(1-Bt(.9,2.3,ye))*Math.max(0,o.position.y+1.7-s.position.y);L.dodge+=(Math.min(2.6,Ve)-L.dodge)*(1-Math.exp(-le*9)),s.position.y+=L.dodge,Y(ce,xe,ee,!1);let Ce=Pe*Bt(0,.08,xe)*(1-Bt(.88,1,xe));h.rotation.z=Ce,h.rotation.x+=Math.asin(Ct.clamp(ee.y,-.65,.65))*.81,p.rotation.y=.27*Ce,p.scale.x=1+.42*Math.abs(Ce);let Le=(1-Bt(3,6,ye))*Bt(0,.7,ce);Ae.subVectors(o.position,s.position).normalize(),c.rotation.y=.76*Le*(ee.z*Ae.x-ee.x*Ae.z),c.rotation.z=-Ce*.71,c.rotation.x=-.22*ee.y+Le*.33*Ae.y,s.scale.setScalar($r*Bt(0,.075,xe)*(1-Bt(.9,1,xe))),xe>=1&&(s.visible=!1,s.scale.setScalar($r),G="away",P=H+u(8,17),se=H+u(50,90))}function ve(ce){if(r||(H+=ce),r&&!W){s.visible=!1;return}if(G==="away"){if(!r&&z&&H>=se&&H>=ie&&a()&&(ie=H+3,we())){Ee(0,0);return}!r&&H>=P&&!oe()&&(P=H+10);return}let le=H-L.t0,xe=(le+.13*Math.sin(.83*le))%4.7,De=G==="perch"?Bt(2.33,2.4,xe)*(1-Bt(2.4,2.51,xe)):0;I.material.uniforms.uBlink.value=De;for(let _e of x)_e.scale.y=1-.85*De;if(G==="visit"){Ee(le,ce);return}if(G==="in"){if(le<L.crouch){K(le);return}let _e=Math.min(1,(le-L.crouch)/L.dur),Pe=1-Math.pow(1-_e,1.6);q(L.from,L.ctrl,L.spot,Pe,V),q(L.from,L.ctrl,L.spot,Math.min(1,Pe+.02),ee),ee.sub(V),s.position.copy(V),Y(le-L.crouch,_e,ee,!0),_e>=1&&ne(L.spot,L.yaw,L.where);return}if(G==="perch"){if(p.scale.x=1,Q.forEach(Ce=>{Ce.visible=!0}),H>=L.nextAct){let Ce=m();if(Ce<.45)L.lookTo=u(-1,1);else if(Ce<.62)L.tiltTo=u(-.45,.45);else if(Ce<.85&&!L.hop)if(L.where==="bench"){let Le=L.spot.clone().sub(z.c).dot(z.along)+u(.1,.22)*(m()<.5?-1:1),[X,ge]=F();Le>X&&Le<ge&&(L.hop={t0:H,from:L.spot.clone(),to:O(Le),turn:m()<.3?Math.PI*(m()<.5?1:-1)*.5:0})}else L.hop={t0:H,from:L.spot.clone(),to:L.spot.clone(),turn:Math.PI*(m()<.5?1:-1)*u(.3,1)};else L.tailK=1;L.nextAct=H+u(.35,1.4)}L.look+=(L.lookTo-L.look)*Math.min(1,ce*14),L.tilt+=(L.tiltTo-L.tilt)*Math.min(1,ce*10),L.tailK=Math.max(0,L.tailK-ce*5);let _e=0,Pe=0;if(L.hop){let Ce=(H-L.hop.t0)/.24;Ce>=1?(L.spot.copy(L.hop.to),L.yaw+=L.hop.turn,L.hop=null):(s.position.lerpVectors(L.hop.from,L.hop.to,Ce),_e=.05*Math.sin(Ce*Math.PI),Pe=.35*Math.sin(Ce*Math.PI),s.rotation.y=L.yaw+L.hop.turn*Ce)}if(L.hop||(s.position.copy(L.spot),s.rotation.y=L.yaw),s.position.y+=_e,h.position.y=.05+.003*Math.sin(H*2.2),k(Pe,.3*Pe),h.rotation.set(.42+.03*Math.sin(H*2.2),0,0),c.rotation.set(-.38+.05*Math.sin(H*1.3),L.look,L.tilt),p.rotation.set(-.05-.45*Math.sin(L.tailK*Math.PI),0,0),!L.hop){let Ce=le%8.4,Le=(ft,nt)=>1-Bt(0,nt,Math.abs(Ce-ft)),X=Le(1.28,.19)+.81*Le(1.69,.16),ge=Bt(1.9,2.24,Ce)*(1-Bt(3.23,3.61,Ce)),Ie=Le(5.28,.45),Ge=ge*(1-Bt(3,14,o.position.distanceTo(L.spot)));Ae.subVectors(o.position,s.position).normalize();let ke=Math.atan2(-Ae.x,-Ae.z)-L.yaw;h.rotation.x-=.91*X,h.position.y-=.01*X,c.rotation.x-=.36*X,c.rotation.y=Rn(c.rotation.y,Ct.clamp(Math.atan2(Math.sin(ke),Math.cos(ke)),-1,1),Ge),c.rotation.z+=.32*ge,p.rotation.x-=.31*X,h.rotation.z=.095*Ie*Math.sin(Ce*41),Ie&&k(Ie*(.27+.095*Math.sin(Ce*38)),.44)}let ye=o.position.distanceTo(L.spot)<(L.where==="roof"?9:3.2),Ve=L.where==="roof"&&le>14&&H>se&&a()&&vl(o,n);!r&&!L.hop&&(le>L.dur||ye||Ve)&&(L.where==="bench"&&T.length?te():J());return}if(G==="out"){if(le<L.crouch){K(le);return}let _e=Math.min(1,(le-L.crouch)/L.dur),Pe=Math.pow(_e,1.3);q(L.from,L.ctrl,L.to,Pe,V),q(L.from,L.ctrl,L.to,Math.min(1,Pe+.02),ee),ee.sub(V),s.position.copy(V),Y(le-L.crouch,_e,ee,!1),s.scale.setScalar($r*Math.min(1,(1-_e)*6)),_e>=1&&(G="away",s.visible=!1,s.scale.setScalar($r),P=H+u(45,110),ie=H+5)}}function Re(ce="perch",le=0){if(W=!0,s.visible=!0,s.scale.setScalar($r),ce==="visit")return we()?(L.t0=H-le*L.dur,ve(0),!0):(s.visible=!1,G="away",!1);z&&(ce==="in"?(oe(),L.t0=H-le*L.dur):ce==="roof"&&T.length?(ne(T[Math.floor(T.length/2)],R,"roof"),L.dur=1e9):ce==="toroof"?(ne(O(0),N()-.5,"bench"),te(),L.t0=H-le*(L.dur+L.crouch)):(ne(O(0),N()-.5,"bench"),L.dur=1e9),ve(0))}function be(ce){H+=ce,ve(0)}return{update:ve,show:Re,step:be,setPerch:D,setRoof:M,root:s,get state(){return G},get where(){return G==="away"?void 0:L.where||L.kind},get roofSpots(){return T}}}var ju=`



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
`;function g0(e,o){let[n,t]=o.transition,a=Math.max(0,Math.min(1,(e-n)/(t-n)));return e*(1-o.reduction*a*a*(3-2*a))}function tv(e,o,n){let t=n.originalGround,a=Math.max(0,Math.min(t.N-1,(e-t.x0)/t.cw-.5)),r=Math.max(0,Math.min(t.N-1,(o-t.z0)/t.ch-.5)),A=Math.min(t.N-2,Math.floor(a)),f=Math.min(t.N-2,Math.floor(r)),m=a-A,u=r-f,d=t.h[f*t.N+A],i=t.h[f*t.N+A+1],s=t.h[(f+1)*t.N+A],h=t.h[(f+1)*t.N+A+1];return(d+(i-d)*m)*(1-u)+(s+(h-s)*m)*u}function Ju(e,o,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[r,A]of Object.entries(n.offsets)){let f=e.getObjectByName(r);if(!f)throw Error("Missing grounded landmark: "+r);let m=new o.Vector3(0,A,0);if(f.parent){let u=f.parent.matrixWorld.clone().invert();m.applyMatrix3(new o.Matrix3().setFromMatrix4(u))}f.position.add(m)}e.updateMatrixWorld(!0);let t=e.getObjectByName("WEB_island");if(!t)throw Error("Missing island");let a=new o.Vector3;t.traverse(r=>{if(!r.isMesh)return;let A=r.material.name==="WEB_island_mat",f=r.matrixWorld.clone().invert(),m=r.geometry.attributes.position;for(let u=0;u<m.count;u++){if(a.fromBufferAttribute(m,u).applyMatrix4(r.matrixWorld),A)a.y=g0(a.y,n);else{let d=tv(a.x,a.z,n);a.y+=g0(d,n)-d}a.applyMatrix4(f),m.setXYZ(u,a.x,a.y,a.z)}m.needsUpdate=!0,A&&r.geometry.computeVertexNormals(),r.geometry.computeBoundingBox(),r.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function Xu(){let e=document.createElement("canvas");e.width=e.height=1152;let o=e.getContext("2d");o.scale(1.5,1.5);let n=366,t=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function a(f,m,u,d,i,s){o.beginPath(),o.moveTo(f,m),o.lineTo(u,d),o.lineWidth=i,o.strokeStyle=s,o.stroke()}function r(f,m,u,d,i){let s=Math.hypot(u-f,d-m),h=(t()-.5)*i*.79;o.save(),o.translate(f,m),o.rotate(Math.atan2(d-m,u-f));let c=v=>h*4*v*(1-v),p=47+t()*24;for(let v of[-1,1]){let I=v<0?1.21:.85,w=i*(.84+.26*t()),x=g=>w*Math.pow(Math.sin(Math.PI*g),.69)*(1.19-.46*g);o.beginPath(),o.moveTo(0,0);for(let g=1;g<=20;g++){let l=g/20;o.lineTo(l*s,c(l)+v*x(l)*(g%2?.91+t()*.075:1))}o.quadraticCurveTo(s*.5,h*2,-1,0);let b=o.createLinearGradient(0,0,s,0),E=(g,l,y)=>"rgb("+p*I*g+","+p*I*l+","+p*I*y+")";b.addColorStop(0,E(1.34,1.96,1.05)),b.addColorStop(.56,E(1.9,2.36,1.09)),b.addColorStop(1,E(2.55,2.78,1.23)),o.fillStyle=b,o.fill(),o.save(),o.clip();for(let g=0;g<17;g++){let l=t()*.8,y=v*i*t()*.8;a(l*s,c(l)+y,(l+.25)*s,c(l+.25)+y+v*i*.4,.8+t()*5,g%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let g=1;g<5;g++){let l=g*.15;o.beginPath(),o.moveTo(l*s,c(l)),o.quadraticCurveTo((l+.073)*s,c(l)+v*x(l)*.65,(l+.26)*s,c(l+.26)+v*x(l+.26)),o.lineWidth=.93,o.strokeStyle=v>0?"#9cb85699":"#e1df8899",o.stroke()}o.restore()}o.beginPath(),o.moveTo(-1,0),o.quadraticCurveTo(s*.5,h*2,s*.88,c(.88)),o.strokeStyle="#c6ca6b",o.lineWidth=1.65,o.stroke(),o.restore()}for(let f=0;f<16;f++){o.save(),o.translate(f%4*192,Math.floor(f/4)*192);let m=(t()-.5)*29,u=f%3===0?2:3,d=i=>96+m*Math.sin((186-i)*.018);for(let i=186;i>83;i-=4)a(d(i),i,d(i-4),i-4,2.9,"#826533");for(let i=0;i<u;i++)for(let s of[-1,1]){let h=163-65*i/(u-1)-t()*16;r(d(h),h,96+s*(70+t()*14-10*i),h-18-t()*30-10*i,15+t()*8)}r(d(87),87,67+t()*58,7+t()*9,18+t()*8),o.restore()}let A=new Oi(e);return A.anisotropy=2,A.flipY=!1,A.colorSpace=uo,A.userData.bled=!0,A}var Eo=512,ov={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},nv=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],$u=e=>e-Eo*Math.round(e/Eo);function rv(e,o){let{ground:n,tones:t,knots:a,cracks:r,worn:A=0,bare:f}=ov[o],m=756,u=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296,d=(h,c)=>h+(c-h)*u(),i=(h,c)=>{let p=c;for(let[v,I,w]of a){let x=$u(h-v)/(w*3.4),b=$u(c-I);p+=Math.sign(b||1)*w*1.05*Math.exp(-x*x)*Math.exp(-Math.abs(b)/(w*1.7))}return p},s=(h,c,p)=>{for(let v of[-Eo,0,Eo])for(let I of[-Eo,0,Eo])if(!(h.every(([w,x])=>w+v<-20||x+I<-20)||h.every(([w])=>w+v>Eo+20)||h.every(([,w])=>w+I>Eo+20))){e.beginPath(),h.forEach(([w,x],b)=>e.lineTo(w+v,x+I-c(b)/2));for(let w=h.length-1;w>=0;w--)e.lineTo(h[w][0]+v,h[w][1]+I+c(w)/2*p);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,Eo,Eo);for(let[h,c,p,v,I,w]of nv)for(let x=0;x<h;x++){let b=u()*Eo,E=u()*Eo,g=d(c,p),l=d(v,I),y=(u()-.5)*5,B=9;e.fillStyle=`rgba(${t[Math.floor(u()*t.length)]},${(w*d(.55,1)).toFixed(2)})`,s(Array.from({length:B+1},(C,S)=>{let Q=b+(S/B-.5)*g;return[Q,i(Q,E+y*(S/B-.5))]}),C=>l*Math.sin(Math.PI*(.06+.88*C/B))**.6,1)}for(let h=0;h<A;h++){let c=u()*Eo,p=u()*Eo,v=d(40,120),I=d(3,14);for(let w=0;w<26;w++){let x=u()+u()-1,b=u()+u()-1,E=d(10,62)*(1-.5*Math.abs(b)),g=d(.5,1.7),l=c+x*v,y=p+b*I;e.fillStyle=`rgba(${f[Math.floor(u()*f.length)]},${d(.35,.8).toFixed(2)})`,s(Array.from({length:6},(B,C)=>[l+(C/5-.5)*E,y+(u()-.5)*.7]),B=>g*Math.sin(Math.PI*(.08+.84*B/5)),1)}}for(let[h,c,p]of a)for(let v=5;v>0;v--)e.fillStyle=v>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(h+v*.4,c,p*v*.22,p*v*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[h,c,p]of r){let v=0,I=26,w=Array.from({length:I+1},(b,E)=>{let g=h+(E/I-.5)*p;return u()<.34&&(v+=(u()-.5)*3.4),[g,i(g,c+v+(E/I-.5)*9)]}),x=w.map((b,E)=>Math.max(.35,Math.sin(Math.PI*E/I)*d(.8,2.5)));s(w,b=>x[b],1)}}var xl={};function Zu(e){if(xl[e])return xl[e];let o=document.createElement("canvas");o.width=o.height=Eo,rv(o.getContext("2d"),e);let n=xl[e]=new Oi(o);return n.name="painted "+e,n.wrapS=n.wrapT=Qs,n.colorSpace=uo,n}var ed=`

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
`;var yl={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},wl=new Map,Ws=(e,o)=>!!(e.attributes[o]||e.userData.treeRows&&o in yl);function td(e,o){let n=e.attributes[o],t=e.userData.treeRows;if(n)return n;if(!t||!(o in yl))return null;let a=yl[o],{rows:r,ids:A}=t,f=(m,u)=>r[A.getX(m)*20+a+u];return{count:A.count,getX:m=>f(m,0),getY:m=>f(m,1),getZ:m=>f(m,2)}}function od(e,o,n){if(wl.get(o)?.rows!==n){let a=Math.ceil(n.length/4/1024),r=new Float32Array(1024*a*4);r.set(n);let A=new qo(r,1024,a,_o,Wr);A.magFilter=A.minFilter=On,A.needsUpdate=!0,wl.set(o,{rows:n,uniforms:{uTreeTab:{value:A},uTreeTabW:{value:1024}}})}e.userData.treeTable=o,e.userData.treeRows={rows:n,ids:e.attributes._tree_id}}var El=e=>e.userData.treeRows?wl.get(e.userData.treeTable).uniforms:null;var Jn=[29.507,1.114,-3.097],nd=6.75,bl=[.96,.94,.87],Bl=e=>{let o=Math.min(1,Math.max(0,(e-5.2)/1.6));return 1-.62*o*o*(3-2*o)},av=[["position",Uint16Array,4,8],["normal",Int8Array,4,4]];function rd(e,o){let n=new DataView(o).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(new Uint8Array(o,4,n))),a=([i,s])=>new Uint8Array(o,4+n+i,s),r={count:t.count,levels:[]};av.forEach(([i,s,,h],c)=>{let p=new Uint8Array(t.count*h);e.decodeVertexBuffer(p,t.count,h,a(t.streams[c])),r[i]=new s(p.buffer)});for(let i of t.levels){let s=new Uint8Array(i[2]*2);e.decodeIndexBuffer(s,i[2],2,a(i)),r.levels.push({index:new Uint16Array(s.buffer),error:i[3]})}let[A,f]=t.box,m=r.position,u=new Float32Array(t.count*3),d=new Float32Array(t.count);for(let i=0;i<t.count;i++){for(let s=0;s<3;s++)u[i*3+s]=A[s]+m[i*4+s]/65535*f[s];d[i]=m[i*4+3]/65535}return{...r,position:u,sky:d}}function ad(e,o,n){let t=new et,a=new Float32Array(o.count*2),r=new Uint8Array(o.count*4);for(let d=0;d<o.count;d++){let[i,s,h]=[o.position[d*3],o.position[d*3+1],o.position[d*3+2]],c=.095*(s-1.1)+.85*Math.max(0,s-5);a[d*2]=.62*(i-c)-.74*(h-.12*Math.max(0,s-5)),a[d*2+1]=.16*s;for(let p=0;p<3;p++)r[d*4+p]=Math.min(255,Math.round(bl[p]*Bl(s)*(.42+.62*o.sky[d])*255));r[d*4+3]=255}t.setAttribute("position",new Be(o.position,3)),t.setAttribute("normal",new Be(o.normal,4,!0)),t.setAttribute("uv",new Be(a,2)),t.setAttribute("color",new Be(r,4,!0)),t.setAttribute("_tree_id",new Be(new Float32Array(o.count),1));let[A,f,m]=o.levels.map(d=>new Be(d.index,1));t.setIndex(n?f:A),t.computeBoundingSphere(),t.boundingSphere.radius+=1;let u=new Qe(t,e.material);return u.name="The foot of the tree",u.customDepthMaterial=e.customDepthMaterial,u.castShadow=u.receiveShadow=!0,Object.assign(u.userData,{treeBark:!0,keepPainted:!0,lod:{near:n?f:A,far:m,on:"near"},castIndex:n?m:f}),u}var{sin:Us,cos:y0,min:E0,max:w0,abs:Ml,hypot:Ql,PI:sd,exp:sv,log:Qw,floor:v0,round:ld}=Math,Rl=(e,o=0,n=1)=>E0(n,w0(o,e)),Ka=(e,o,n)=>e+(o-e)*n,Il=1/2048,Cl=[8,12],id=[.4,.6],iv=e=>()=>{e=e+1831565813|0;let o=Math.imul(e^e>>>15,1|e);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296},qs=(e,o)=>[e[1]*o[2]-e[2]*o[1],e[2]*o[0]-e[0]*o[2],e[0]*o[1]-e[1]*o[0]],Sl=(e,o)=>e[0]*o[0]+e[1]*o[1]+e[2]*o[2],Xn=e=>{let o=Ql(e[0],e[1],e[2])||1;return[e[0]/o,e[1]/o,e[2]/o]};function fd(e,o){let n=new DataView(o).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(new Uint8Array(o,4,n))),a=new Uint8Array(t.points*8),r=new Uint8Array(t.chains*8);e.decodeVertexBuffer(a,t.points,8,new Uint8Array(o,4+n,t.a)),e.decodeVertexBuffer(r,t.chains,8,new Uint8Array(o,4+n+t.a,t.b));let A=new Int16Array(a.buffer),f=new Uint16Array(r.buffer),m=[],u=0;for(let d=0;d<t.chains;d++){let i=[];for(let s=0;s<f[d*4];s++,u++)i.push([A[u*4]*Il+Jn[0]+1.5,A[u*4+1]*Il+Jn[1]+9,A[u*4+2]*Il+Jn[2],.001*sv(A[u*4+3]/4096)]);m.push({P:i,row:f[d*4+1],leafy:f[d*4+2]===1,lobe:f[d*4+3]})}return{lobes:t.lobes,rows:t.rows,chains:m}}var x0=Xn([.84,.242,.485]);function cv(e,o,n,t){let a=iv(n*7919+17),r=e.P,A=r.length,f=r[A-1],m=Cl[0]+v0(a()*(Cl[1]-Cl[0]+1)),u=Xn([(f[0]-o[0])/o[3]**2,(f[1]-o[1])/o[4]**2,(f[2]-o[2])/o[5]**2]),d=a()*6.28;for(let i=0;i<m;i++){let s=i===m-1,h=s?1:Ka(.3,1,(i+.3+.5*a())/m),c=E0(h*(A-1),A-1.001),p=v0(c),v=r[p],I=r[p+1],w=[0,1,2].map(Q=>Ka(v[Q],I[Q],c-p)),x=Xn([I[0]-v[0],I[1]-v[1],I[2]-v[2]]),b=Xn(qs(x,Ml(x[1])<.9?[0,1,0]:[1,0,0])),E=qs(b,x),g=d+i*2.39996,l=s?.15:Ka(1.15,.7,h),y=Xn([0,1,2].map(Q=>x[Q]*.9+(b[Q]*y0(g)+E[Q]*Us(g))*l+u[Q]*.55+(Q===1?-.22:0)+(a()-.5)*.25)),B=[0,1,2].map(Q=>u[Q]*.62+x0[Q]*.3+(Q===1?.62:0)+(a()-.5)*.85),C=Sl(B,y),S=Xn(B.map((Q,k)=>Q-y[k]*C));t({at:w,axis:y,normal:S,long:Ka(id[0],id[1],a())*(s?1.08:1),cell:v0(a()*16),seed:a(),bend:Ka(.1,.42,a()),fold:Ka(.1,.34,a()),out:u})}}var lv=.58,cd=Xn([x0[0],x0[1]+.75,x0[2]]),fv=(e,o)=>{let n=9;for(let t of o)n=E0(n,Ql((e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]));return Rl((.9-n)/.34)},Av=(e,o,n)=>{let t=[(e[0]-o[0])/o[3],(e[1]-o[1])/o[4],(e[2]-o[2])/o[5]],a=n?[0,1,2].map(r=>(e[r]-n[r])/lv):[0,0,0];return Rl(Sl(t,cd)*.52+Sl(a,cd)*.86,-1,1)},uv=[[0,14,13],[2,1,12],[4,3,11],[6,5,10],[7,8,9]],dv=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0];function hv({chains:e,lobes:o,rows:n},t=1){let a=[];e.forEach((h,c)=>{h.leafy&&cv(h,o[h.lobe],c,p=>{p.seed<=t&&a.push({...p,row:h.row,lobe:o[h.lobe]})})});let r=new Map;for(let h of a){let c=r.get(h.row)||[0,0,0,0];for(let p=0;p<3;p++)c[p]+=h.at[p];c[3]++,r.set(h.row,c)}for(let h of r.values())for(let c=0;c<3;c++)h[c]/=h[3];let A=a.length,f=new Float32Array(A*45),m=new Int8Array(A*60),u=new Uint16Array(A*30),d=new Uint16Array(A*15),i=new Uint32Array(A*48),s=new Float32Array((n.length+A)*20);return n.forEach((h,c)=>s.set(h,c*20)),a.forEach((h,c)=>{let{at:p,axis:v,normal:I,long:w,cell:x,bend:b,fold:E}=h,g=qs(v,I),l=n.length+c,y=l*20;s.set(n[h.row],y),s.set(p,y+12),s.set(v,y+15),s[y+18]=h.seed,s[y+19]=w0(-1,Av(p,h.lobe,r.get(h.row))-.95*fv(p,o));let B=w*.46,C=x%4/4,S=v0(x/4)/4;for(let Q=0;Q<5;Q++){let k=Q/4,z=b*k,T=y0(z),R=Us(z),D=B*(1-.12*k);for(let M=0;M<3;M++){let _=c*15+uv[Q][M],O=M-1,F=Ml(O)*E;for(let H=0;H<3;H++)f[_*3+H]=p[H]+w*k*(v[H]*T-I[H]*R*.55)+g[H]*O*D*y0(E)+I[H]*F*D*.8,m[_*4+H]=ld(Rl((I[H]*T+v[H]*R)*.92-g[H]*O*E,-1,1)*127);u[_*2]=(C+.004+.121*M)*65535,u[_*2+1]=(S+.246-.242*k)*65535,d[_]=l}}for(let Q=0;Q<48;Q++)i[c*48+Q]=c*15+dv[Q]}),{n:A,position:f,normal:m,uv:u,id:d,index:i,table:s}}function mv({chains:e},o=!1){let n=[],t=[],a=[],r=[],A=[],f=[],m=[],u=[],d=0;for(let i of e){let s=i.P[0][3],h=o?s>.1?9:s>.045?6:s>.016?4:3:s>.1?14:s>.045?9:s>.016?6:3,c=o&&i.leafy?[i.P[0],i.P.at(-1)]:i.P,p=c.length,v=null,I=0;for(let w=0;w<p;w++){let x=c[w0(0,w-1)],b=c[E0(p-1,w+1)],E=Xn([b[0]-x[0],b[1]-x[1],b[2]-x[2]]);v||(v=Ml(E[1])<.9?[0,1,0]:[1,0,0]);let g=Xn(qs(E,v)),l=qs(g,E);v=l,w&&(I+=Ql(c[w][0]-c[w-1][0],c[w][1]-c[w-1][1],c[w][2]-c[w-1][2]));for(let y=0;y<=h;y++){let B=y/h*2*sd,C=y0(B),S=Us(B),Q=c[w][3]*(s>.045?1+.07*Us(3*B+I*1.7)+.05*Us(5*B-I*2.3):1);for(let k=0;k<3;k++){let z=g[k]*C+l[k]*S;n.push(c[w][k]+z*Q),t.push(ld(z*127))}t.push(0),a.push(y/h*2*sd*w0(.05,s)*.97,I*.16),r.push(i.row),A.push(c[w][3]),f.push(36+C*s,9.6+I*1.05+i.row*1.3,S*s)}if(w)for(let y=0;y<h;y++){let B=d+(w-1)*(h+1)+y,C=B+h+1,S=[B,B+1,C,C,B+1,C+1];m.push(...S),s>.02&&u.push(...S)}}d+=p*(h+1)}return{position:Float32Array.from(n),normal:Int8Array.from(t),uv:Float32Array.from(a),id:Uint16Array.from(r),girth:Float32Array.from(A),grain:Float32Array.from(f),near:Uint32Array.from(m),far:Uint32Array.from(u)}}function Ad(e,{keep:o,phone:n}){let t=hv(e,o),a=mv(e,n),r=new et,A=new et,f=(m,u,d,i,s=!1)=>m.setAttribute(u,new Be(d,i,s));f(r,"position",a.position,3),f(r,"normal",a.normal,4,!0),f(r,"uv",a.uv,2),f(r,"_tree_id",a.id,1),f(r,"_girth",a.girth,1),f(r,"color",Uint8Array.from({length:a.girth.length*4},(m,u)=>u%4===3?255:bl[u%4]*255*Bl(a.position[(u>>2)*3+1])),4,!0),f(r,"_grain",a.grain,3),r.setIndex(new Be(a.near,1)),f(A,"position",t.position,3),f(A,"normal",t.normal,4,!0),f(A,"uv",t.uv,2,!0),f(A,"_tree_id",t.id,1),A.setIndex(new Be(t.index,1));for(let m of[r,A])od(m,"crown",t.table),m.computeBoundingBox(),m.computeBoundingSphere();return{wood:r,leaf:A,far:new Be(a.far,1),box:new ct(new Z(...Jn)).union(r.boundingBox).union(A.boundingBox),sprays:t.n}}var co={log:{len:1.44,r:.24,axisUp:.27,sink:.05},creel:{w:.5,d:.47},kit:{w:.62,d:.8},net:{hoop:.52,handle:.95,handleR:.014,rests:.62},rod:{len:2.6,butt:.12,rest:.62,hang:.32}},rn={creel:{f:-.05,r:-(co.log.len/2+.4),yaw:.5},kit:{f:-1.05,r:-1.05,yaw:-.55}},kl=(e,o,n)=>Math.max(o,Math.min(n,e));function ud(e,o,n,t,a,r,A=.09){let f=Math.cos(t),m=Math.sin(t),u=[];for(let[p,v]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let I=p*r/2,w=v*a/2;u.push({lf:I,lr:w,g:e(o+I*f-w*m,n+I*m+w*f)})}let d=(u[1].g+u[2].g-(u[0].g+u[3].g))/(2*r),i=(u[2].g+u[3].g-(u[0].g+u[1].g))/(2*a),s=kl(Math.atan(d),-A,A),h=kl(Math.atan(i),-A,A),c=-1/0;for(let p of u)c=Math.max(c,p.g-(p.lf*Math.tan(s)+p.lr*Math.tan(h)));return{f:o,r:n,y:c,yaw:t,tiltF:s,tiltR:h}}function dd(e,o=.02){let n=co.log,t={},a=(i,s)=>{let h=-1/0;for(let c=0;c<=8;c++){let p=i+(s-i)*c/8;h=Math.max(h,e(0,p))}return h},r=a(-n.len/2,0),A=a(0,n.len/2),f=r+n.axisUp-n.sink,m=A+n.axisUp-n.sink,u=Math.atan2(m-f,n.len/2),d=(f+m)/2;t.log={f:0,r:0,y:d-n.axisUp,pitch:u,axisY:d},t.seat={f:0,r:0,y:d+n.r},t.creel=ud(e,rn.creel.f,rn.creel.r,rn.creel.yaw,co.creel.w,co.creel.d),t.kit=ud(e,rn.kit.f,rn.kit.r,rn.kit.yaw,co.kit.w,co.kit.d);{let i=co.net,s=-(n.len/2-i.hoop/2+.13),h=n.r+i.handleR,c=i.rests,p=Math.hypot(c,h),v=c,I=e(-v,s),w=d-I;for(let g=0;g<6;g++)v=Math.sqrt(Math.max(.01,p*p-w*w)),I=e(-v,s),w=d-I;let x=Math.atan2(w,v),b=Math.asin(kl(h/p,-1,1)),E=x+b;t.net={butt:{f:-v,r:s,y:I},up:E,toward:1,hoop:i.hoop,handle:i.handle,reach:c,contact:{f:-v+c*Math.cos(E),y:I+c*Math.sin(E)}}}{let i=co.rod,s=.62,h={f:.35,r:s},c={f:1.4,r:s+.28},p=e(h.f,h.r),v=e(c.f,c.r),I={f:h.f-.05,r:h.r-.01,y:p+i.butt},w={f:c.f,r:c.r,y:v+i.rest},x=Math.hypot(w.f-I.f,w.r-I.r),b=w.y-I.y,E=Math.atan2(b,x),g=Math.atan2(w.r-I.r,w.f-I.f),l=Math.hypot(x,b)/i.len,y=C=>{let S=C*i.len,Q=Math.max(0,C-l),k=.06*Q*Q/(1-l)**2;return{f:I.f+Math.cos(E)*Math.cos(g)*S,r:I.r+Math.cos(E)*Math.sin(g)*S,y:I.y+Math.sin(E)*S-k}};t.rod={butt:I,pitch:E,az:g,atRest:l,len:i.len,at:y,tip:y(1)},t.rests=[h,c].map((C,S)=>{let Q=Math.hypot(C.f-I.f,C.r-I.r)/Math.cos(E)/i.len,k=y(Q),z=S?v:p;return{f:k.f,r:k.r,g:z,u:Q,h:k.y-z-(S?.0105:.0155)}});let B=t.rod.tip;t.float={f:B.f,r:B.r,y:B.y-i.hang},t.line={pts:[B,{f:B.f,r:B.r,y:t.float.y+.14}]}}return t}var{sin:Tt,cos:Tn,PI:Ys,min:js,max:I0,abs:pv,exp:C0,hypot:gv}=Math,Zr=Ys*2,Tl=(e,o,n)=>e+(o-e)*n,B0=(e,o,n)=>{let t=js(1,I0(0,(n-e)/(o-e)));return t*t*(3-2*t)},Dl=e=>e-Zr*Math.round(e/Zr),hd=0,md=1,b0=2,Vs=8,Ks=9,vv=10,Yo=co.log.len/2,xv=[[-1.02,.07,.4],[.1,.026,.26],[.92,.04,.34],[-2.12,.05,.36]],Ya={x:-.21,long:.22,wide:.56},Ko={x:-.43,a:.98,r:.044,out:.036},yv=(e,o)=>C0(-(((e-Ya.x)/Ya.long)**4)-(o/Ya.wide)**4);function kn(e,o){o=Dl(o);let n=I0(0,e),t=js(Yo-e,Yo+e),a=I0(0,-Tn(o)),r=yv(e,o),A=co.log.r+.01*n+.055*n*n+.026*a*a-.01*B0(-.35,-.72,e);for(let[m,u,d]of xv)A+=u*B0(.2,.76,e)**1.35*C0(-((Dl(o-m)/d)**2));A+=.011*Tn(o-.8)*(1-2.1*(e/Yo)**2),A+=(1-r)*(.0048*Tt(3*o+1.3+e*2.1)+.0036*Tt(5*o-e*3.4)+.0042*Tt(11*o+1.8*Tt(e*5.1+o)+e*2.3)*(.55+.45*Tt(e*6.3+o*3)))-.0065*r;let f=gv((e-Ko.x)*.9,Dl(o-Ko.a)*co.log.r)/.1;return A+=.03*C0(-f*f),A-.009*B0(.022,0,t)}var wv=[[-.345,-1.02,.15,.46,.026],[-.455,-1.6,.12,.36,.021],[-.25,-1.62,.095,.34,.019],[-.69,1.05,.034,.52,.017],[-.685,-1.4,.036,.55,.018],[-.515,1.62,.105,.3,.021],[-.35,1.8,.08,.22,.015],[.638,-.42,.078,.5,.024],[.628,-1.35,.082,.4,.021]];function pd(e,o,n){let t=n?38:8,a=n?64:16;e.id=0,e.net(t,a,(r,A)=>{let f=2*A-1,m=Yo*(n?Math.sign(f)*(1-(1-pv(f))**1.25):f),u=Ys-r*Zr;e.put(o(m,u,kn(m,u)),m,u,hd)});for(let r of[-1,1])e.id=r<0?0:1,e.net(n?3:1,n?64:16,(A,f)=>{let m=A*Zr*r-Ys,u=kn(r*Yo,m)*f;e.put(o(r*(Yo+.003*(1-f*f)),m,u),f,m,md)});{let r=n?16:6,A=kn(Ko.x,Ko.a)-.04,f=new Z(...o(Ko.x,Ko.a,A)),m=new Z(...o(Ko.x-.03,Ko.a-.1,A+.1)).sub(f).normalize(),u=.04+Ko.out;e.id=2,e.turned(f.toArray(),m.toArray(),[[0,.062],[.03,.056],[.046,.05],[.06,.047],[u-.005,Ko.r],[u,Ko.r-.004]],hd,r,s=>1+.05*Tt(3*s+1)+.03*Tt(5*s)),e.id=3;let[d,i]=Ev(m);e.net(n?2:1,r,(s,h)=>{let c=s*Zr,p=(Ko.r-.004)*h*(1+.05*Tt(3*c+1)+.03*Tt(5*c)),v=f.clone().addScaledVector(m,u+.002*(1-h)).addScaledVector(d,Tn(c)*p).addScaledVector(i,Tt(c)*p);e.put(v.toArray(),h,c,md+.5)})}n&&wv.forEach(([r,A,f,m,u],d)=>{e.id=d;let i=5,s=20,h=v=>1+.13*Tt(3*v+d*2.1)+.09*Tt(5*v+d)+.05*Tt(8*v+d*1.7),c=(v,I)=>{let w=I*h(v),x=I0(-Yo+.004,js(Yo-.004,r+f*w*Tn(v))),b=A+m*w*Tt(v),E=u*(1-I**2.4)*(.8+.12*Tt(x*61+d)+.12*Tt(b*15+x*23))-.004*I**4;return[x,b,E]};e.net(i,s,(v,I)=>{let[w,x,b]=c(-v*Zr,I);e.put(o(w,x,kn(w,x)+b),1-I,ho(d*7.7+v*s),b0)});let p=Math.round(20+200*f);for(let v=0;v<p;v++){let I=(v+.6*ho(v+d*31))/p*Zr,w=.72+.26*ho(v*3.1+d),[x,b,E]=c(I,w),g=kn(x,b)+E,l=.013+.014*ho(v*5.3+d*3),y=.0034+.0022*ho(v*9.1),B=new Z(...o(x,b,g-.002)),C=new Z(...o(x,b,g+.01)).sub(B).normalize(),S=new Z(...o(x+.012*Tn(I),b+.05*Tt(I),g)).sub(B).normalize(),Q=C.clone().cross(S).normalize(),k=B.clone().addScaledVector(S,l*.78).addScaledVector(C,l*.55);k.y-=l*.3;let z=e.count;e.put(B.clone().addScaledVector(Q,y).toArray(),.3,ho(v),b0+.5),e.put(B.clone().addScaledVector(Q,-y).toArray(),.3,ho(v),b0+.5),e.put(k.toArray(),.95,ho(v),b0+.5),e.index.push(z,z+1,z+2)}})}var Ev=e=>{let o=new Z(0,0,1).addScaledVector(e,-e.z).normalize();return[o,new Z().crossVectors(e,o)]};function gd(e,o,n){for(let a=0;a<7;a++){let r=-.55+2.7*(a/6)+.2*(ho(a)-.5),A=.13+.08*ho(a*3+1),f=.15+.07*ho(a*5+2),m=[Tn(r),Tt(r)],u=10,d=s=>{let h=o[0]+m[0]*A*s,c=o[1]+m[1]*A*s;return new Z(h,n(o[0],o[1])-.01+f*(1.62*s-1.02*s*s),c)};e.id=a;let i=new Z(-m[1],0,m[0]);for(let s of[-1,1])for(let h=1;h<=u;h++){let c=.1+.88*h/u,p=d(c),v=d(js(1,c+.085)).sub(p),I=.056*Tt(Ys*js(1,.18+.82*c))**.7+.004,w=e.count,x=p.clone().addScaledVector(i,s*I).addScaledVector(v,.9);x.y-=I*.3;let b=.5+.5*ho(h+a*11);e.put(p.toArray(),c,b*.55,Ks),e.put(p.clone().add(v).toArray(),c,b*.7,Ks),e.put(x.toArray(),c,b,Ks),s<0?e.index.push(w,w+1,w+2):e.index.push(w+1,w,w+2)}}}function vd(e,o,n){o.forEach(([t,a,r,A,f,m],u)=>{for(let d=0;d<m;d++){let i=g=>ho(u*17.3+d*5.9+g),s=t+.05*(i(1)-.5),h=a+.05*(i(2)-.5),c=Math.atan2(A,r)+2.3*(i(3)-.5),p=f*1.3*(.5+.62*i(4)),v=p*(.22+.55*i(5)),I=.0044+.0034*i(6),w=c+1.57+.8*(i(7)-.5),x=n(s,h)-.008,b=e.count,E=(g,l,y,B)=>e.put([s+Tn(c)*v*g+Tn(w)*I*y*B,x+p*l,h+Tt(c)*v*g+Tt(w)*I*y*B],l,i(8),vv);e.id=u+d;for(let[g,l,y]of[[0,0,1],[.19,.5,1.05],[.62,.84,.72]])for(let B of[-1,1])E(g,l,y,B);E(1,1-.12*i(9),0,1),e.index.push(b,b+1,b+2,b+1,b+3,b+2,b+2,b+3,b+4,b+3,b+5,b+4,b+4,b+5,b+6)}})}function xd(e,o,n){let t=new Z(-Tt(o.rod.az),0,Tn(o.rod.az)),a=n?8:4;o.rests.forEach((r,A)=>{let f=new Z(r.f,r.g+r.h,r.r),m=A?[-.055,.035]:[-.02,.03],u=r.h+.1,d=A?1:1.25,i=n?A?9:5:2,s=Array.from({length:i+1},(c,p)=>{let v=p/i,I=1-v,w=Tt(Ys*v)*u*.03;return[f.x+m[0]*I+w*Tt(v*6+A*2),f.y-.01-u*I,f.z+m[1]*I+w*Tn(v*5+A)]}),h=c=>1+(n?.16*C0(-(((c-.46)/.05)**2))+.22*B0(.86,1,c):0);e.id=10+A,e.cord(s,c=>Tl(.0148,.0112,c)*h(c),Vs,a);for(let[c,p,v]of[[-1,A?.105:.058,1],[1,A?.072:.074,1.12]]){let I=[[0,-.024],[.011,-.014],[.0205,.004],[.026,.4*p],[.03+.012*p*8,p]].map(([b,E])=>{let g=f.clone().addScaledVector(t,c*b*v*d);return g.y+=E,g.toArray()});e.id=12+A*2+(c>0?1:0),e.cord(n?I:[I[0],I[2],I[4]],b=>Tl(.0104,.0064,b),Vs,a);let w=new Z(...I[4]),x=w.clone().sub(new Z(...I[3])).normalize();n&&e.turned(w.toArray(),x.toArray(),[[-5e-4,.0066],[.0012,.005],[.0016,1e-4]],Vs+.5,a)}if(A&&n){let p=new Z(...s[5]);e.id=17,e.cord([p.toArray(),[p.x-.012,p.y+.013,p.z-.016],[p.x-.02,p.y+.03,p.z-.025]],v=>Tl(.0075,.005,v),Vs,6),e.turned([p.x-.02,p.y+.03,p.z-.025],[-.3,.85,-.4],[[-5e-4,.0052],[.001,.004],[.0013,1e-4]],Vs+.5,6)}})}var yd=`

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
      float ragged = cwNoise(q * vec2(16., 40.) + 5.), dx = (x - (${Ya.x.toFixed(3)})) / ${Ya.long.toFixed(3)}, da = a / ${Ya.wide.toFixed(3)};

      float damp = smoothstep(.25, -.75, n.x) * smoothstep(-.75, .25, n.y) + .55 * smoothstep(.62, .74, abs(x)); c = mix(c, vec3(.150, .178, .048), .50 * damp * smoothstep(.40, .72, cwNoise(q * vec2(7., 13.) + 11.) + .16 * (ragged - .5)));

      float rub = 1. - smoothstep(.12, 1.25, pow(dx * dx + da * da, 1.5) + .75 * (ragged - .5) + .35 * (cwBark(q) - .8)), grain = cwNoise(q * vec2(4., 88.)); vec3 wood = mix(vec3(.330, .208, .116), vec3(.560, .395, .228), .25 + .45 * grain + .35 * smoothstep(.55, 1., n.y)); c = mix(c, wood, rub * .86);

      float beside = min(abs(x + .100), abs(x - .522)); c *= 1. - .34 * (1. - smoothstep(0., .030, beside)) * smoothstep(-.75, -.35, n.y);
      c *= 1. - .35 * smoothstep(${(Yo-.012).toFixed(3)}, ${Yo.toFixed(3)}, abs(x));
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
`;var{sin:Mr,cos:zl,tan:bv,max:Fl,min:_l,abs:Ll,hypot:Bv,atan2:Iv}=Math,Cv=(e,o,n)=>{let t=_l(1,Fl(0,(n-e)/(o-e)));return t*t*(3-2*t)},mo={from:-.103,wide:.62,down:.255,turn:1.42,half:2.07},wd=(e,o)=>{let n=0;for(let t of[-.034,0,.034])for(let a of[-.15,0,.15])n=Fl(n,kn(e+t,o+a)-.1*Ll(t)-.012*Ll(a));return n};function Hl(e,o,n){let t=(n-.5)*2*mo.half+.03*zl(o*9),a=Ll(t),r=Math.sign(t),A=mo.from+mo.wide*o+.012*Mr(n*5.2+o*3)*(1-.4*o),f=_l(o,1-o)<.004||_l(n,1-n)<.004?-.0055:0,m=o*6.2832,u=r>0?1.1:3.4,d=Cv(.75,1.95,a),i=(.0022+.0165*d)*(.62*Mr(m*3.35+u+.7*Mr(m*1.3+u))+.38*Mr(m*6.2+u*2+1.1*n)),s=.0046*Mr(m*1.6+t*2.1)*Mr(m*.9-t*1.7+1),h=.0105+.0125*d+i+s+f,c,p;if(a<=mo.turn){let v=wd(A,t)+h;c=v*Mr(t),p=v*zl(t)}else{let v=wd(A,r*mo.turn),I=(a-mo.turn)*mo.down;c=r*v*Mr(mo.turn)+r*h*(1+.5*d)+r*.05*I*I,p=v*zl(mo.turn)-I;let w=Iv(c,p),x=kn(A,w)+.005+Fl(0,h*.5),b=Bv(c,p);b<x&&(c*=x/b,p>0&&(p*=x/b))}return pe(c,p+e.axisY+A*bv(e.pitch),A)}var{sin:$n,cos:ja,PI:Sv}=Math,Nl=24,Mv=5.5/Nl;function Qv({net:e,log:o}){let n=pe(ja(e.up),$n(e.up),0),t=pe(0,$n(o.pitch),ja(o.pitch));t.addScaledVector(n,-t.dot(n)).normalize();let a=pe(e.butt.f,e.butt.y,e.butt.r),r=f=>a.clone().addScaledVector(n,f),A=e.hoop*.5;return{axis:n,across:t,normal:n.clone().cross(t),on:r,r:A,center:r(e.handle+A)}}var Rv=.33;function Js({axis:e,across:o,center:n,r:t},a,r){r=Math.max(0,r);let A=pe(e.x,0,e.z).normalize(),f=Math.min(1,r*1.25),m=e.clone().lerp(A,f*f*(3-2*f)),u=t*(1-.1*r)*Math.sqrt(1-.972*r**3.2),d=n.clone().addScaledVector(m,u*ja(a)).addScaledVector(o,u*$n(a));return d.y-=Rv*r**.92+.01*$n(3*a+1)*r,d}function Ed(e,o){let n=Qv(o),{axis:t,across:a,normal:r,on:A,r:f,center:m}=n,{handle:u}=o.net;e.tube(A(0),A(u+.02),.0165,.0125,10119740,12),e.tube(A(-.004),A(.225),.0205,.019,6241831,12),e.tube(A(-.01),A(.004),.017,.0215,12159566,12);for(let s=0;s<5;s++)e.tube(A(.226+s*.0052),A(.2312+s*.0052),.0198,.0198,s%2?13214052:14333564,10,!1);for(let s of[-1,1])e.tube(A(u-.125).addScaledVector(a,s*.012),A(u+.012).addScaledVector(a,s*.026),.0085,.0115,11040069,8);for(let s=0;s<9;s++)e.tube(A(u-.108+s*.006),A(u-.1022+s*.006),.0225,.0228,s%2?13214052:14663044,10,!1);e.grid(48,8,(s,h)=>{let c=ut*h,p=-ut*s,v=f+.0125*ja(p),I=m.clone().addScaledVector(t,v*ja(c)).addScaledVector(a,v*$n(c)).addScaledVector(r,.0125*$n(p));e.point(I,11040069,.95+.1*$n(9*c)*$n(4*c+1))});let d=12;for(let s of[-1,1])for(let h=0;h<Nl;h++)e.grid(d,1,(c,p,v,I)=>{let w=ut*(h/Nl+s*Mv*p),x=Js(n,w,p),b=Js(n,w+s*.04,Math.min(1,p+.02)).sub(Js(n,w,p-.02)).normalize(),E=pe(x.x-m.x,.15,x.z-m.z).normalize(),g=b.clone().cross(E).normalize();x.addScaledVector(g,(c-.5)*.0044).addScaledVector(E,s*.001),I===0&&x.lerp(m.clone().addScaledVector(t,f*ja(w)).addScaledVector(a,f*$n(w)),.8),e.point(x,s>0?13216626:11242071,1-.34*p)},h%2?!1:[1,5]);let i=Js(n,0,1).add(Js(n,Sv,1)).multiplyScalar(.5);e.blob(i.x,i.y+.004,i.z,.046,.008,.046,11769184,0,8)}var{sin:Qo,cos:an}=Math,Xs=-.23,bd=11102266,ea=13933150,kv=6109732,Zn=14265176,Tv=7027234;function Bd(e,o,n,t){let a=o.yaw+.27,r=o.f+.012,A=o.r-.095,f=n(r,A),m=(c,p,v)=>{let I=c*an(a)-v*Qo(a),w=c*Qo(a)+v*an(a);return pe(r+I,f+p+I*Math.tan(o.tiltF)+w*Math.tan(o.tiltR),A+w)},u=(c,p)=>{let v=e.mark().vertex;p();for(let I=v;I<e.mark().vertex;I++)t[I]=[-1,c]},d=0;function i(c,p,v,I,w,x,b,{tilt:E=0,coat:g=null,far:l=!0}={}){let y=[],B=[I,w,x],C=B.indexOf(Math.max(I,w,x));g===null&&d++;for(let S of[-.5,.5])for(let Q of[-.5,.5])for(let k of[-.5,.5])y.push(m(c+S*I*an(E)-Q*w*Qo(E),p+Q*w*an(E)+S*I*Qo(E),v+k*x));for(let[S,Q,k,z,T]of[[0,1,2,3,.86],[6,7,4,5,1],[0,2,4,6,.9],[1,5,3,7,1.03],[2,3,6,7,1.12],[4,5,0,1,.66]])e.face(...[S,Q,k,z].map(R=>{let D=e.point(y[R],b,T),M=[R&4?.5:-.5,R&2?.5:-.5,R&1?.5:-.5].map((_,O)=>_*B[O]);return t[D]=g===null?[M[C]-20-d*.37%5,M[0]+M[1]+M[2]-M[C]+d*.119]:[-1,g],D}),l)}let s=(c,p)=>[.176-Qo(Xs)*c+an(Xs)*p,.216+an(Xs)*c+Qo(Xs)*p],h=(c,p,v,I,w,x,b,E)=>i(...s(c,p),v,w,I,x,b,{tilt:Xs,...E});i(0,.012,0,.3,.02,.508,kv),i(0,.15,0,.284,.01,.49,8015665);for(let c of[-1,1]){for(let p=0;p<2;p++)i(.151*c,.054+p*.1075,0,.02,.1055,.506,[10247989,bd][p]);i(0,.1075,.256*c,.29,.213,.02,10641976),i(.151*c,.2195,0,.027,.011,.536,ea),i(0,.2195,.2565*c,.276,.011,.024,ea);for(let p of[-1,1])for(let v=0;v<6;v++){let I=.0205+v*.0352;v%2?i(.1555*p,I,.2565*c,.0125,.0335,.0205,8145963,{far:!1}):i(.151*p,I,.261*c,.0208,.0335,.0125,8868911,{far:!1})}for(let p of[-1,1])u(2,()=>{i(.147*p,.0195,.2675*c,.034,.037,.003,Zn,{coat:2,far:!1}),i(.1625*p,.0195,.252*c,.003,.037,.034,Zn,{coat:2,far:!1})});i(.1625,.196,.165*c,.003,.036,.052,Zn,{coat:2,far:!1}),u(2,()=>e.tube(m(.1665,.2205,.165*c-.028),m(.1665,.2205,.165*c+.028),.0062,.0062,Zn,8))}h(.15,0,0,.262,.014,.492,bd);for(let c of[-1,1]){h(.15,0,.2555*c,.3,.03,.025,ea);for(let p of[.014,.286])h(p,.0165,.2505*c,.034,.003,.039,Zn,{coat:2,far:!1})}h(.0115,0,0,.023,.03,.488,ea),h(.2885,0,0,.023,.03,.488,ea),u(3,()=>e.grid(12,6,(c,p)=>{let v=-c*ut,I=(p-.5)*.172,w=.0105+.03*Qo(Math.PI*p)**.55,x=.0062+.003*Qo(Math.PI*p)**2,[b,E]=s(.158+1.5*x*an(v),w+x*Qo(v));e.point(m(b,E,I),Tv,.92+.22*Qo(v))}));for(let c of[-1,1])h(.158,.01,.086*c,.03,.006,.024,Zn,{coat:2,far:!1});i(-.163,.186,0,.004,.046,.04,Zn,{coat:2}),u(2,()=>{e.tube(m(-.166,.176,0),m(-.173,.176,0),.0072,.006,Zn,8)}),h(.3,-.006,0,.026,.004,.034,Zn,{coat:2,far:!1}),i(-.012,.186,.018,.276,.062,.01,ea),i(-.02,.18,.136,.01,.05,.226,ea);for(let[c,p,v,I]of[[-.058,-.158,6261384,12946e3],[.058,-.09,11030586,12946e3]]){let w=e.mark().vertex;e.grid(9,14,(x,b,E,g)=>{let[l,y]=[[1e-4,.156],[.054,.156],[.055,.164],[.046,.172],[.044,.214],[.046,.236],[.055,.244],[.054,.253],[.011,.254],[1e-4,.25]][g],B=-x*ut;e.point(m(c+l*an(B),y,p+l*Qo(B)),g===3||g===4||g===5?v:g===9?3810327:I,.94+.1*an(B))}),e.tube(m(c+.046,.18,p),m(c+.066,.16,p+.012),.0012,.0012,15326392,4,!1)}[[-.085,12863791],[-.05,14721087],[.062,12863791]].forEach(([c,p],v)=>{let I=v===2?.03:.034,w=v===2?1.12:.92,x=[[.0012,0,9398850],[.004,.002,9398850],[.0045,.05,9398850],[.013,.062,16181448],[.0215,.08,16181448],[.0238,.098,16181448],[.0238,.101,p],[.0205,.12,p],[.011,.134,p],[.0036,.138,5913128],[.003,.172,5913128],[1e-4,.173,5913128]],b=e.mark().vertex;e.grid(x.length-1,10,(E,g,l,y)=>{let[B,C,S]=x[y],Q=-E*ut;e.point(m(c+w*B*an(Q),.158+.0238*w+w*B*Qo(Q),I+w*C+.012),S,.96+.06*Qo(Q))});for(let E=b;E<e.mark().vertex;E++)t[E]=[-1,3]}),h(.17,-.009,.02,.105,.0035,.26,13217400,{coat:0,far:!1}),[[-.08,.185,11550764,15852221],[-.032,.15,4147765,14197322],[.02,.192,14260794,8079918],[.07,.152,4160902,15852221],[.118,.188,7155776,14271386]].forEach(([c,p,v,I],w)=>{let x=(b,E,g)=>{let[l,y]=s(p+b,-.0112-E);return m(l,y,c+g)};e.tube(x(-.017,.004,0),x(.016,.006,.002),.0032,.006,v,5,!1);for(let b=0;b<5;b++){let E=-.9+b*.45,g=e.point(x(.01,.004,0),I,.82);e.point(x(.012-.036*an(E),.013+.005*(b%2),.038*Qo(E)),I,1.12),e.point(x(.002,.006,.012*(b<2?-1:1)),I,.95),e.face(g,g+1,g+2,void 0,!1)}})}var Dv=`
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
`,Dt={f:-1.21,r:-.865,halfF:.568,halfR:.824},zv={hat:[-1.435,-.37,.215],mug:[-.94,-.3,.075],kettle:[-1.405,-.89,.135],book:[-1.065,-.625,.105]},_v=[[-1.72,-.63,-1.22,-.6,.019,.034],[-1.2,-.12,-.72,-.52,.018,.036],[-1.66,-1.3,-1.46,-1.66,.02,.038],[-1.62,-.1,-1.17,-.33,.013,.032],[-.8,-.62,-.68,-1.02,.014,.03],[-1.7,-.8,-1.6,-1.22,.012,.034]],Pl=.235,ta=.0135;function Cd(e,o,n,t){let a=zs({lod:!0}),{sin:r,cos:A,hypot:f,min:m,max:u,exp:d,PI:i}=Math,s=[],h=(te,J,K,Y)=>{let se=a.grid(te,J,K,Y);return s.push([se,te,J]),se},c=(te,J)=>o(e.x+te,e.z+J),{hat:p,mug:v,kettle:I,book:w}=zv,x=(te,J,K)=>{let Y=m(1,u(0,(K-te)/(J-te)));return Y*Y*(3-2*Y)},b=[n.kit.f+.012,n.kit.r-.095],E=n.kit.yaw+.27,g=(te,J)=>{let K=0;for(let[fe,Ae,we]of[p,v,I,w])K=u(K,1-x(we,we+.1,f(te-fe,J-Ae)));let Y=te-b[0],se=J-b[1],ie=Y*A(E)+se*r(E),re=se*A(E)-Y*r(E);return u(K,1-x(0,.09,f(u(0,Math.abs(ie)-.165),u(0,Math.abs(re)-.27))))},l=(te,J)=>{let K=1-g(te,J),Y=m(Dt.halfF-Math.abs(te-Dt.f),Dt.halfR-Math.abs(J-Dt.r)),se=.0205+.0022*r(11*te+7*J)+.0016*r(17*J-9*te);for(let[ie,re,fe,Ae,we,Ee]of _v){let ve=fe-ie,Re=Ae-re,be=f(ve,Re),ce=((te-ie)*ve+(J-re)*Re)/(be*be),le=((te-ie)*Re-(J-re)*ve)/be+.018*r(ce*5+ie*9);ce>-.15&&ce<1.15&&(se+=K*we*d(-le*le/(Ee*Ee*(le>0?.6:1.5)))*r(i*m(1,u(0,(ce+.15)/1.3)))**.8)}return c(te,J)+se-.0095*(1-x(0,.055,Y))};function y(te,J){let K=Dt.f+Dt.halfF*(2*J-1)+.03*(2*te-1)+.014*r(te*13+J*4),Y=Dt.r+Dt.halfR*(2*te-1)-.03*(2*J-1)+.012*r(17*J+te*3),se=0,ie=(Pl-2*Dt.halfF*(1-J)-2*Dt.halfR*(1-te))/Math.SQRT2;if(ie>0){let re=m(i,ie/ta),fe=ta*r(re)-u(0,ie-i*ta),Ae=ie-fe;se=ta*(1-A(re))+.006*x(i*ta,.11,ie),K-=Ae/Math.SQRT2,Y-=Ae/Math.SQRT2}return pe(K,l(K,Y)+se,Y)}let B=[],C=(te,J)=>{let K=a.mark().vertex;J();for(let Y=K;Y<a.mark().vertex;Y++)B[Y]=[-1,te]};a.grid(28,40,(te,J)=>{B[a.point(y(te,J),16048049,.97+.03*r(9*te+J*7))]=[te,J]});for(let te of[0,1])for(let J=0;J<49;J++){let K=(J+.5)/49,Y=.026+.007*r(J*17);a.grid(2,1,(se,ie)=>{let re=y(K+(se-.5)*.0085*(1-.45*ie)+.004*r(J*5)*ie,te+(2*te-1)*Y*ie);re.y-=.007*ie,a.point(re,J%3?14796439:12878945,1-.23*ie)})}let S=[0,.012],Q=[0,.007];for(let te=1;te<30;te++)S.push(.012+.976*te/30);S.push(.988,1);for(let te=1;te<28;te++)Q.push(.007+.986*te/28);Q.push(.993,1),a.grid(Q.length-1,S.length-1,(te,J,K,Y)=>{let se=Hl(n.log,S[K],Q[Y]);B[a.point(se,16777215,1)]=[S[K]-3,Q[Y]]});for(let te of[0,1])for(let J=0;J<31;J++){let K=Hl(n.log,.012+.976*(J+.5)/31,te),Y=te?1:-1;a.grid(1,2,(se,ie)=>{let re=K.clone(),fe=se*ut;re.x+=Y*(.003+.006*ie*r(J*7))+.0062*(1-.25*ie)*A(fe),re.y+=.004-ie*(.05+.008*r(J*5)),re.z+=.0072*(1-.25*ie)*r(fe)+.008*r(J*3)*ie,a.point(re,J%4?15521448:6263440,1.04-.2*ie)})}let[k,z]=p,T=l(k,z),R=(c(k+.18,z)-c(k-.18,z))/.36,D=(c(k,z+.18)-c(k,z-.18))/.36;function M(te,J,K){let Y=J*A(te),se=J*1.065*r(te);return pe(k+Y,T+K+Y*R+se*D,z+se)}h(16,40,(te,J,K,Y)=>{let se=ut*te,ie=.233*J*(1+.029*r(3*se)+.016*A(5*se)),re=.01+J*J*(.022+.019*r(2*se+.6)+.017*r(se*3));a.point(M(se,ie,re),Y===16?13080658:15779444,(Y%2?.92:1)*(.88+.06*r(11*se)+.13*J)*(1-.24*x(.8,.52,J)*x(.44,.52,J))),B[a.mark().vertex-1]=[.233*J-9,1.2*te]});let _=[[.119,.01],[.12,.028],[.116,.062],[.116,.062],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],O=0;h(_.length-1,36,(te,J,K,Y)=>{let[se,ie]=_[Y],re=-ut*te;!K&&Y&&(O+=f(se-_[Y-1][0],ie-_[Y-1][1]));let fe=a.point(M(re,se*(1+.027*r(3*re)),ie+.003*A(2*re)),Y===1||Y===2?9913399:15251816,.89+.085*r(re*19)+.08*A(re*5)+.1*J);Y>2&&(B[fe]=[O-8.7,1.2*te])});for(let te of[-1,1])a.grid(7,2,(J,K)=>{let Y=2.53+te*K*.42;a.point(M(Y,.117+.021*(J-.5)+.062*K,.061-.017*K+.009*r(5*K)),11227201,.9+.17*r(K*4))});let[F,H]=v,G=l(F,H)-.002,L=[[1e-4,.001],[.046,0],[.0525,.005],[.0565,.03],[.06,.106],[.0625,.11],[.0625,.114],[.0605,.1165],[.0575,.1155],[.056,.11],[.0545,.093],[.052,.091],[1e-4,.091]];C(1,()=>{h(L.length-1,28,(te,J,K,Y)=>{let[se,ie]=L[Y],re=-ut*te;a.point(pe(F+se*A(re),G+ie,H+se*r(re)),Y>=11?9061660:Y>=5&&Y<=8?3431268:16773072,Y<9?.96+.08*A(re)+.04*r(re):Y<11?.7:.78+.16*A(re))}),h(12,8,(te,J)=>{let K=J*3.5-.18,Y=-te*ut,se=.034+.0075*A(Y);a.point(pe(F+.0075*1.45*r(Y),G+.058+se*A(K),H+.054+se*r(K)),16771013,.94+.08*A(Y))})}),Fv(a,w,l,B),Ed(a,n),Bd(a,n.kit,l,B),C(1,()=>Hv(a,h,I[0],l(I[0],I[1])-.002,I[1]));let P=a.finish("Tea on the fishing bank"),W=P.geometry.attributes.normal,V=new Z,ee=new Z;for(let[te,J,K]of s)for(let Y=0;Y<=J;Y++){let se=te+Y*(K+1),ie=se+K;V.fromBufferAttribute(W,se).add(ee.fromBufferAttribute(W,ie)).normalize(),W.setXYZ(se,V.x,V.y,V.z),W.setXYZ(ie,V.x,V.y,V.z)}P.position.set(e.x,0,e.z),P.castShadow=!0;let q=new Float32Array(P.geometry.attributes.position.count*2).fill(-1);B.forEach((te,J)=>q.set(te,2*J)),P.geometry.setAttribute("blanket",new Be(q,2));let N=P.material;t(N);let U=N.onBeforeCompile,oe=N.customProgramCacheKey.bind(N),ne=(te,J,K)=>`near_=max(near_,1.-smoothstep(0.,${K.toFixed(3)},length(vBankAt-vec2(${te[0].toFixed(3)},${te[1].toFixed(3)}))-${J.toFixed(3)}));`;return N.onBeforeCompile=(te,J)=>{U.call(N,te,J),te.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+te.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket; vBankAt=position.xz; vBankN=normal; vBankEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;`),te.fragmentShader=`varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+Dv+Lv+te.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 thread=vBlanket*vec2(8.,5.5);
      float blur=max(.016,length(fwidth(thread))*.37);
      if(vBlanket.x>=0.){
        vec2 k=abs(fract(thread)-.5), in_=min(vBlanket,1.-vBlanket)*vec2(${(2*Dt.halfR).toFixed(3)},${(2*Dt.halfF).toFixed(3)});
        vec2 band=1.-smoothstep(.155-blur,.155+blur,k);
        vec2 pin=1.-smoothstep(.014,.014+blur,abs(k-.253));
        vec3 dye=vec3(.85,.324,.248);
        vec3 weave=mix(vec3(1.),dye,.87*band.x)*mix(vec3(1.),dye,.87*band.y);
        weave*=1.-.43*max(pin.x,pin.y);
        diffuseColor.rgb*=mix(weave,vec3(.85,.60,.54),smoothstep(.09,.42,blur));

        vec2 from_=vec2(1.-vBlanket.y,1.-vBlanket.x)*vec2(${(2*Dt.halfF).toFixed(3)},${(2*Dt.halfR).toFixed(3)}); float crease=${Pl.toFixed(3)}-from_.x-from_.y;
        float lining=smoothstep(${(ta*1.6*Math.SQRT2).toFixed(4)},${(ta*2.1*Math.SQRT2).toFixed(4)},crease);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.52,.33)*(.94+.10*slub(vBlanket*vec2(30.,21.))),lining*.86);
        diffuseColor.rgb*=1.-.50*step(crease,0.)*(1.-smoothstep(0.,.045,max(0.,max(from_.x,from_.y)-${(Pl-.012).toFixed(3)})));
        diffuseColor.rgb*=yarn(vBlanket*vec2(1.14,1.65),260.,.16);

        float hem=min(in_.x,in_.y), px=max(length(fwidth(vBlanket*vec2(1.65,1.14))),.0004);
        diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.0012+px,abs(hem-.021)))*(1.-smoothstep(.002,.008,px)); diffuseColor.rgb*=mix(1.07,1.,smoothstep(.018,.021+px,hem));

        float near_=0.; ${ne(p,.205,.085)} ${ne(v,.05,.05)} ${ne(I,.1,.085)}
        { vec2 q=vBankAt-vec2(${b.map(K=>K.toFixed(3)).join(",")}); q=vec2((${A(E).toFixed(4)})*q.x+(${r(E).toFixed(4)})*q.y,(${A(E).toFixed(4)})*q.y-(${r(E).toFixed(4)})*q.x); near_=max(near_,1.-smoothstep(0.,.085,length(max(abs(q)-vec2(.158,.262),0.)))); }
        { vec2 q=vBankAt-vec2(${w[0].toFixed(3)},${w[1].toFixed(3)}); q=vec2((${A(Ja).toFixed(4)})*q.x+(${r(Ja).toFixed(4)})*q.y,(${A(Ja).toFixed(4)})*q.y-(${r(Ja).toFixed(4)})*q.x); near_=max(near_,.8*(1.-smoothstep(0.,.030,length(max(abs(q)-vec2(.075,.100),0.))))); }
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
      }`)},N.customProgramCacheKey=()=>oe()+"-blanket",P}var Id=(2*mo.half-2*mo.turn)*mo.down+2*mo.turn*.262,Lv=`

vec3 boxWood(vec3 base,vec2 m,float px){
  float broad=slub(vec2(m.x*5.,m.y*46.)), dab=slub(vec2(m.x*13.+7.,m.y*105.)), hair=slub(vec2(m.x*24.+3.,m.y*420.))*(1.-smoothstep(.0008,.0030,px));
  vec3 c=base*(1.+.52*broad+.30*dab+.26*hair); return mix(c,c*vec3(1.20,1.06,.80),smoothstep(0.,.38,broad)*.8); }

vec3 throwWool(vec2 at,vec3 n,vec3 eye){
  vec2 m=at*vec2(${mo.wide.toFixed(2)},${Id.toFixed(3)}), px=max(fwidth(m),vec2(.0003)); float end=min(m.y,${Id.toFixed(3)}-m.y)+.0022*slub(vec2(m.x*60.,3.)), side_=min(m.x,${mo.wide.toFixed(2)}-m.x);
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
`,Ja=.62;function Fv(e,[o,n],t,a){let{sin:r,cos:A}=Math,f=A(Ja),m=r(Ja),u=(s,h,c)=>{let p=o+s*f-c*m,v=n+s*m+c*f;return pe(p,t(o,n)+h,v)},d=(s,h)=>{let c=Math.abs(s);return[.08*s*(1-.03*c),h+.034*(1-c**1.7)-.004*c]},i=e.mark().vertex;e.grid(1,12,(s,h)=>{let[c,p]=d(2*s-1,.01);e.point(u(c,p,(h-.5)*.205),Math.abs(s-.5)<.07?5200950:6714431,.98+.1*(1-Math.abs(2*s-1)))});for(let s of[-1,1])e.grid(1,12,(h,c)=>{let[p,v]=d(s*(2*h-1),.01-.0032*c);e.point(u(p,v,s*.1025),5003312,.85)}),e.grid(1,12,(h,c)=>{let[p,v]=d(.94*s*(2*h-1),.0068-.0062*c);e.point(u(p,Math.max(8e-4,v-.012*c*(1-(2*h-1)**2)),s*.0985),15917757,1-.22*c)}),e.grid(1,1,(h,c)=>{let p=s*(.36+.3*h),[v,I]=d(p,.0106);e.point(u(v,I,s*(c-.5)*.12),14267754,1)});for(let s=i;s<e.mark().vertex;s++)a[s]=[-1,0];e.grid(5,1,(s,h)=>e.point(u(.01+(s-.5)*.007+.02*h*h,.014*(1-h)+.002,.1+.055*h),11026479,1.05-.2*h))}function Hv(e,o,n,t,a){let{sin:r,cos:A}=Math,f=15785138,m=3693920,u=7619623,d=[[1e-4,.002,m],[.09,0,m],[.112,.006,m],[.117,.011,m],[.1235,.018,f],[.133,.04,f],[.139,.074,f],[.139,.107,f],[.1345,.142,f],[.124,.172,f],[.108,.191,f],[.099,.1965,f],[.1025,.2,m],[.1035,.205,m],[.1005,.21,m],[.09,.217,f],[.062,.229,f],[.03,.2345,f],[0,.235,f]];o(d.length-1,32,(i,s,h,c)=>{let[p,v,I]=d[c],w=-i*ut;e.point(pe(n+p*A(w),t+v,a+p*r(w)),I,.97+.06*A(w)+.03*r(2*w))}),e.tube(pe(n,t+.228,a),pe(n,t+.256,a),.015,.019,u),e.blob(n,t+.261,a,.035,.015,.035,u),o(12,12,(i,s)=>{let h=i*ut,c=.052-.032*s+.006*s**12;e.point(pe(n-.091-.144*s+.69*c*r(h),t+.073+.13*s-.021*r(ut*s)+.73*c*r(h),a+c*A(h)),s>.95?m:f,.98+.04*r(h))}),e.tube(pe(n-.235,t+.203,a),pe(n-.237,t+.205,a),.019,.019,3944484),o(28,8,(i,s)=>{let h=Math.PI*s,c=-ut*i,p=s>.33&&s<.67,v=p?.0155:.0055;e.point(pe(n+A(c)*v,t+.15+(.209+v*r(c))*r(h),a+(.132+v*r(c))*A(h)),p?u:m,.95+.12*r(c))});for(let i of[-1,1])e.tube(pe(n,t+.15,a+i*.131),pe(n,t+.15,a+i*.143),.0115,.0095,m,8,!1)}var{sin:Vt,cos:po,PI:jo,min:M0,max:Ul,abs:Gl}=Math,Dn=jo*2,Qr=(e,o,n)=>new Z(e,o,n),Q0=(e,o,n)=>e+(o-e)*n,S0=3,Ol=4,Nv=5,Sd=6,Wl=7,ql={r:.24,rim:.375,lid:.05,stakes:28,rows:29},Rr=e=>{let o=e/ql.rim;return Q0(.176,.214,o)+.064*Vt(jo*M0(1,o**.8))**.9-.006};function Pv(e){let o=[],n=(m,u)=>{let d=0;for(let i=1.2;i<2.2;i+=.1)d=Ul(d,kn(m,u*i)*Vt(i));return u*d};for(let[m,u,d,i]of[[-.66,1,.11,8],[-.36,1,.085,6],[-.17,1,.065,5],[.3,1,.05,5],[.57,1,.075,6],[.7,1,.12,8],[-.66,-1,.16,9],[-.5,-1,.11,6],[-.27,-1,.15,9],[-.12,-1,.1,5],[.53,-1,.13,7],[.66,-1,.17,9]])o.push([n(m,u),m,u,.5*(ho(m*9)-.5),d,i]);for(let[m,u]of[[-.15,.13],[.02,.09],[.15,.12]])o.push([m,Yo+.03,.2,1,u,6]);let{f:t,r:a,halfF:r,halfR:A}=Dt,f=.022;for(let[m,u,d]of[[-.93,0,.13],[-.6,0,.1],[-.12,0,.14],[.33,0,.1],[.72,0,.13],[-.8,1,.12],[-.15,1,.1],[.45,1,.13],[-.7,2,.1],[-.05,2,.12],[.55,2,.09]])o.push(u===0?[t-r-f,a+m*A,1,.2,d,7]:u===1?[t+m*r,a-A-f,.2,1,d,7]:[t+m*r,a+A+f,.1,-1,d,6]);for(let[m,u]of[[.4,.13],[1,.09],[-.6,.12],[-1.5,.14],[-2.4,.11]])o.push([e.creel.f+.205*po(m),e.creel.r+.205*Vt(m),po(m),Vt(m),u,7]);return o}function Gv(e,o=()=>e.creel.y){let n=Vi(),t=e.log.pitch,a=Qr(0,Vt(t),po(t)),r=Qr(0,po(t),-Vt(t)),A=Qr(0,e.log.axisY,0),f=(g,l,y)=>{let B=A.clone().addScaledVector(a,g).addScaledVector(r,y*po(l));return B.x+=y*Vt(l),[B.x,B.y,B.z]},m=e.creel,u=Qr(po(m.yaw),Math.tan(m.tiltF),Vt(m.yaw)).normalize(),d=Qr(-Vt(m.yaw),Math.tan(m.tiltR),po(m.yaw)).normalize(),i=d.clone().cross(u).normalize(),s=u.clone().cross(i).normalize(),h=s.clone().cross(i),c=(g,l,y)=>{let B=Qr(m.f,m.y,m.r).addScaledVector(s,l*po(g)).addScaledVector(i,y).addScaledVector(h,l*Vt(g));return[B.x,B.y,B.z]},p=Math.atan2(-h.x*.85-h.z*-.3,-s.x*.85-s.z*-.3),v=g=>{pd(n,f,g),g&&(gd(n,[.265,-.61],o),vd(n,Pv(e),o)),xd(n,e,g);let{rim:l,stakes:y,rows:B}=ql;n.id=0,n.net(g?6:3,g?28:12,(S,Q)=>{let k=Q0(.004,l,Q);n.put(c(-S*Dn,Rr(k)-.0085,k),S,Q,g?Nv:S0+.5)});let C=S=>l+.01+ql.lid*(1-(S/.222)**2);if(!g)n.net(3,12,(S,Q)=>{let k=.226*(1-Q);n.put(c(-S*Dn,k,C(k)),S,Q,S0+.5)});else{let S=(l-.016)/B,Q=2,k=2,z=(D,M,_,O,F,H)=>{n.id=D,n.net(Q,O,(G,L)=>{let P=G*Dn,W=po(jo*(y*G+D)),V=(L-.5)*jo,[ee,q,N,U]=_,oe=H*W;n.put(c(-P,ee(q)+(N?oe+.0052*po(V):F*Vt(V)*.5),q+(N?Vt(V)*F*.56:0)+(N?0:oe+.005*po(V))),G*ee(q)*Dn,L,S0+.49*(.5+.5*W))})};for(let D=0;D<B;D++)z(D,0,[Rr,.01+S*(D+.5),1,0],y*k,S,.0042);for(let D=0;D<y;D++){let M=-D/y*Dn;n.id=D,n.cord(Array.from({length:6},(_,O)=>{let F=.004+(l-.004)*O/5;return c(M,Rr(F),F)}),.004,Ol,4)}for(let[D,M,_,O]of[[Rr(l)-.001,l+.001,.0068,15],[.224,l+.014,.0056,14]])for(let F=0;F<3;F++)n.id=40+F,n.cord(Array.from({length:57},(H,G)=>{let L=G/56*Dn,P=L*O+F*Dn/3;return c(-L,D+_*.72*po(P),M+_*.72*Vt(P))}),_*.78,Ol,3);for(let D=0;D<12;D++){let M=.216-D*.0172;n.id=60+D,n.net(2,y*k,(_,O)=>{let F=_*Dn,H=po(jo*(y*_+D)),G=(O-.5)*jo,L=Ul(.002,M+Vt(G)*.0098);n.put(c(F,L,C(M)+.0034*H*M0(1,M/.06)+.0046*po(G)+(M-L)*.3),_*M*Dn,O,S0+.49*(.5+.5*H))})}for(let D=0;D<2;D++)n.id=80+D,n.cord(Array.from({length:33},(M,_)=>{let O=_/32,F=.01+.056*Vt(jo*O)**.62,H=(O-.5)*.17,G=O*26+D*jo,L=p+jo/2,P=.0052*po(G),W=C(Gl(H))-.008+F+.0052*Vt(G);return c(L+Math.atan2(P,H),Math.hypot(H,P),W)}),.0052,Ol,5);let T=(D,M,_,O)=>{n.id=O;let F=D.length-1,H=0,G=D.map(L=>Qr(...L));n.net(F,5,(L,P,W,V)=>{let ee=G[M0(F,V+1)].clone().sub(G[Ul(0,V-1)]).normalize(),q=Qr(m.f,m.y+.2,m.r),N=G[V].clone().sub(q);N.addScaledVector(ee,-N.dot(ee)).normalize();let U=ee.clone().cross(N);!W&&V&&(H+=G[V].distanceTo(G[V-1]));let[oe,ne]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][W],te=G[V].clone().addScaledVector(U,oe*M).addScaledVector(N,ne);n.put([te.x,te.y,te.z],H,oe,_)})},R=[];for(let D=0;D<=26;D++){let M=Q0(-.222,.222,D/26);R.push(c(M<0?p+jo:p,Gl(M),C(Gl(M))+.0105))}for(let D of[-.017,0,.02,.045,.073,.099,.121]){let M=l-D;R.push(c(p,Rr(M0(M,l))+(D<.005?.015:.0118)+(D>.11?.003:0),M))}T(R,.0135,Sd,0);{let D=l-.063,M=Rr(D)+.015,_=.0205/M,O=[[-_,-.0125],[_,-.0125],[_,.0125],[-_,.0125],[-_,-.0125]];n.id=0,n.cord(O.map(([F,H])=>c(p+F,M,D+H)),.0021,Wl,6),n.cord([[-_*.1,.0125],[0,0],[_*.05,-.014]].map(([F,H])=>c(p+F,M+.0022,D+H)),.0014,Wl,5)}T(Array.from({length:41},(D,M)=>{let _=M/40,O=p+Q0(-1.62,1.5,_),F=l-.017-.225*Vt(jo*_)**.75-.018*_;return c(O,Rr(F)+.011+.006*Vt(jo*_),F)}),.0125,Sd,1);for(let[D,M]of[[p-1.62,l-.017],[p+1.5,l-.035]])n.id=1,n.cord(Array.from({length:17},(_,O)=>{let F=O/16*Dn;return c(D+po(F)*.0165/.22,Rr(M)+.0125,M+Vt(F)*.0165)}),.0023,Wl,6)}};v(!0);let I=n.index.length;v(!1);let w=n.mesh("","",null,"","").geometry,x=w.attributes.made,b=w.attributes.normal;for(let g=0;g<x.count;g++)x.getZ(g)>=Ks&&b.setXYZ(g,.46,.8,.39);let E=w.index.array;return{geometry:w,near:new Be(E.slice(0,I),1),far:new Be(E.slice(I),1)}}function Md(e,o,n,t){let{geometry:a,near:r,far:A}=Gv(o,t),f=new St({side:ot,fog:!0});a.setIndex(r),f.name="log-and-creel",n(f);let m=f.onBeforeCompile,u=f.customProgramCacheKey.bind(f);f.onBeforeCompile=(i,s)=>{m.call(f,i,s),i.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCamp = vec4(made, own); vCampAt = position; vCampN = normal;`),i.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+Ov+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},f.customProgramCacheKey=()=>u()+"|log-and-creel";let d=new Qe(a,f);return d.name="The log and the creel",d.position.set(e.x,0,e.z),d.castShadow=!0,d.receiveShadow=!1,d.userData.lod={near:r,far:A,on:"near"},d}var Ov=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }
${yd}vec3 campWood(vec3 p, vec3 n, vec4 m) {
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
`;var Wv=e=>.8*Math.min(1,5/Math.max(e,.1)),wt={x:42.45,z:-12.6},zn={x0:wt.x-4.5,x1:wt.x+9.5,z0:wt.z-12,z1:wt.z+12},Qd=co.log.len/2,sn={f:.42,r:.32,w:.28},Vl={f:2.6,r:.15,w:.45},$s=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,Uv=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${wt.x.toFixed(3)}, ${wt.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-Qd).toFixed(3)}), vec2(0.0, ${Qd.toFixed(3)})) - ${(co.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${$s(rn.creel)}), dKit = length(q - ${$s(rn.kit)});
  float dPath = stationSeg(q, vec2(${sn.f}, 0.0), vec2(${Vl.f}, ${Vl.r})) - ${Vl.w};
  vec2 rug = abs(q - ${$s(Dt)}) - vec2(${Dt.halfF}, ${Dt.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${sn.f}, ${-sn.r}), vec2(${sn.f}, ${sn.r})) - ${sn.w},
              min(dRug,min(dCreel - ${(co.creel.w/2+.02).toFixed(3)}, dKit - ${(co.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,Kl=(e,o,n,t,a,r)=>{let A=a-n,f=r-t,m=Math.max(0,Math.min(1,((e-n)*A+(o-t)*f)/(A*A+f*f)));return Math.hypot(e-n-A*m,o-t-f*m)};function qv(e,o){let n=Kl(e,o,sn.f,-sn.r,sn.f,sn.r)-sn.w,t=Kl(e,o,-.21,.55,2.3,-.09)-.18,a=Kl(e,o,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,t,a)+.08)/.5)))}var Vv="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",Rd="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",kd="// STATION_ROOT_SCALE";function Td({scene:e,light:o,water:n=.02,time:t={value:0}}){let a=(b,E,g)=>new Z(wt.x+b,E,wt.z+g),r=[],f=Math.ceil((zn.x1-zn.x0)/.5),m=Math.ceil((zn.z1-zn.z0)/.5),u=Array.from({length:f*m},()=>[]),d=(b,E)=>[Math.floor((b-zn.x0)/.5),Math.floor((E-zn.z0)/.5)];function i(b){let E=b.geometry.attributes.position,g=b.geometry.index;if(!E)return;b.updateWorldMatrix(!0,!1);let l=[new Z,new Z,new Z],y=g?g.count:E.count;for(let B=0;B<y;B+=3){for(let _=0;_<3;_++)l[_].fromBufferAttribute(E,g?g.getX(B+_):B+_).applyMatrix4(b.matrixWorld);let C=Math.min(l[0].x,l[1].x,l[2].x),S=Math.max(l[0].x,l[1].x,l[2].x),Q=Math.min(l[0].z,l[1].z,l[2].z),k=Math.max(l[0].z,l[1].z,l[2].z);if(S<zn.x0||C>zn.x1||k<zn.z0||Q>zn.z1)continue;let z=r.length;r.push(l.map(_=>[_.x,_.y,_.z]));let[T,R]=d(C,Q),[D,M]=d(S,k);for(let _=Math.max(0,T);_<=Math.min(f-1,D);_++)for(let O=Math.max(0,R);O<=Math.min(m-1,M);O++)u[O*f+_].push(z)}}function s(b,E,g=!1){let[l,y]=d(b,E);if(l<0||y<0||l>=f||y>=m)return g?n:null;let B=-1/0,C=1/0,S=n;for(let Q of u[y*f+l]){let[k,z,T]=r[Q],R=(z[2]-T[2])*(k[0]-T[0])+(T[0]-z[0])*(k[2]-T[2]);if(Math.abs(R)>1e-12){let D=((z[2]-T[2])*(b-T[0])+(T[0]-z[0])*(E-T[2]))/R,M=((T[2]-k[2])*(b-T[0])+(k[0]-T[0])*(E-T[2]))/R,_=1-D-M;D>=-1e-6&&M>=-1e-6&&_>=-1e-6&&(B=Math.max(B,D*k[1]+M*z[1]+_*T[1]))}if(g)for(let D of r[Q]){let M=(D[0]-b)**2+(D[2]-E)**2;M<C&&(C=M,S=D[1])}}return B>-1/0?B:g?S:null}let h=(b,E)=>s(b,E,!0),c=(b,E=16777215)=>{let g=new St({map:b,color:E,side:ot,fog:!0});return o(g),g},p=(b,E)=>{let g=[],l=[],y=[],B=[],C=new Z,S=new Ca;for(let T of E)T.updateMatrixWorld(!0),T.traverse(R=>{if(!R.isMesh)return;let{position:D,normal:M,color:_}=R.geometry.attributes,O=g.length/3,F=R.material.color;S.getNormalMatrix(R.matrixWorld);for(let H=0;H<D.count;H++)g.push(...C.fromBufferAttribute(D,H).applyMatrix4(R.matrixWorld)),l.push(...C.fromBufferAttribute(M,H).applyMatrix3(S).normalize()),y.push(F.r*(_?_.getX(H):1),F.g*(_?_.getY(H):1),F.b*(_?_.getZ(H):1));for(let H of R.geometry.index.array)B.push(O+H);R.geometry.dispose()});let Q=new et;Q.setIndex(B),Q.setAttribute("position",new Ye(g,3)),Q.setAttribute("normal",new Ye(l,3)),Q.setAttribute("color",new Ye(y,3));let k=c(null);k.vertexColors=!0;let z=new Qe(Q,k);return z.name=b,z},v=new qt;v.name="fishing_station";async function I(){if(!r.length)return console.warn("station: no turf sampled round the seat"),null;let b=dd((R,D)=>h(wt.x+R,wt.z+D),n);v.add(x.seat=Md(wt,b,o,(R,D)=>h(wt.x+R,wt.z+D)));let E=bA({material:R=>new St({...R,fog:!0}),light:o});E.draw((R,D)=>{let M=b.rod.at(R);return D.set(wt.x+M.f,M.y,wt.z+M.r)});let g=[[.1,.03],...wA.map(R=>[R,EA(R)+.004])].map(([R,D])=>{let M=b.rod.at(R);return a(M.f,M.y-D,M.r)}),l=new aA(new et().setFromPoints([...g,...b.line.pts.map(R=>a(R.f,R.y,R.r))]),new rA({color:15920868,transparent:!0,opacity:.8,fog:!0})),y=a(b.line.pts[0].f,b.line.pts[0].y,b.line.pts[0].r),B=new Z;l.onBeforeRender=(R,D,M)=>{l.material.opacity=Wv(B.setFromMatrixPosition(M.matrixWorld).distanceTo(y))};let C=new Qe(yA(12),new St({color:16777215})),S=b.line.pts[1];C.scale.setScalar(Jc),C.position.copy(a(S.f,S.y-xA*Jc,S.r));let Q=E.group.children[0];E.group.remove(Q);let k=p("rod_fittings",[E.group,C]);for(let R of[Q,k])R.castShadow=!0;Q.frustumCulled=!0,v.add(Q,k,l),x.resting=[Q,k,l];let z=[],T=[];for(let R of r){let D=R.map(M=>qv(M[0]-wt.x,M[2]-wt.z));if(!(Math.max(...D)<.01&&!R.some(M=>Math.abs(M[0]-wt.x)<2.2&&Math.abs(M[2]-wt.z)<2.1)))for(let M=0;M<3;M++)z.push(R[M][0],R[M][1]+.012,R[M][2]),T.push(D[M])}if(z.length){let R=new et;R.setAttribute("position",new Ye(z,3)),R.setAttribute("aWorn",new Ye(T,1)),R.computeVertexNormals();let D=new St({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});o(D);let M=D.onBeforeCompile,_=D.customProgramCacheKey.bind(D);D.onBeforeCompile=(F,H)=>{M.call(D,F,H),F.vertexShader=`attribute float aWorn; varying float vWorn; varying vec2 vWornXZ;
`+F.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz;`),F.fragmentShader=`varying float vWorn; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+F.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${wt.x},${wt.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${$s(Dt)}) - vec2(${Dt.halfF},${Dt.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${$s(rn.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact);`)},D.customProgramCacheKey=()=>_()+"|worn";let O=new Qe(R,D);O.renderOrder=1,v.add(O)}return x.picnic=Cd(wt,h,b,o),v.add(x.picnic),e.add(v),x.picnic.updateWorldMatrix(!0,!1),x.layout=b,console.info(`station: seat ${b.seat.y.toFixed(2)} m (${(b.seat.y-h(wt.x,wt.z)).toFixed(2)} over the turf), log pitched ${(b.log.pitch*57.3).toFixed(1)} deg, net at ${(b.net.up*57.3).toFixed(0)} deg, rod ${(b.rod.pitch*57.3).toFixed(0)} deg, ${r.length} turf triangles`),b}function w(b,E=()=>null){let g=0,l=(B,C)=>{if(!B||B.userData.station)return;B.userData.station=!0;let S=B.onBeforeCompile,Q=B.customProgramCacheKey.bind(B);B.onBeforeCompile=(k,z)=>{S.call(B,k,z);for(let[T,R]of C){if(!k.vertexShader.includes(T)){console.warn("station: meadow anchor missing in",B.name||B.type,T);continue}k.vertexShader=k.vertexShader.replace(T,T+R)}k.vertexShader=Uv+k.vertexShader,C[0][0]===kd&&k.fragmentShader?.includes("vEntryRest")&&(k.fragmentShader=k.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${wt.x}, ${wt.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},B.customProgramCacheKey=()=>Q()+"|station",B.needsUpdate=!0,g++},y=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return b.traverse(B=>{if(!B.isMesh)return;let C=B.material?.name||"";if(/blade/i.test(C))for(let S of[B.material,E(B.material)])l(S,[[kd,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[Vv," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(C)&&(l(B.material,[[Rd,y]]),l(B.customDepthMaterial,[[Rd,y]]))}),g}let x={sampleGround:i,build:I,clearMeadow:w,ground:h,turfAt:s,group:v,layout:null,resting:[],SEAT:wt,footprint:{...wt,rug:Dt,creel:rn.creel}};return x}var Dd=`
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
`;var{sin:zd,cos:Yl,tan:Kv,abs:Yv,min:R0,max:jv}=Math,zt=(e,o,n)=>new Z(e,o,n),Xa=.3176,k0=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,o])=>({y:-.1575,z:e,w:o,t:.0605,l:1.0776})),_d=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,o)=>({...e,l:1.063-.004*o})),er={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},kr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},Kt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},tr={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},Jv=90,Xv=br;function Ld(e=zt(1,1,1),o=!1,n=()=>Kt.foot){let{piece:t,bolt:a,mesh:r}=Ra(e,o,Jv),A=zt(1,0,0),f=zt(0,Yl(Xa),-zd(Xa));k0.forEach((i,s)=>t(1+s,zt(-i.l+.004*s,i.y,i.z),zt(i.l-.003*s,i.y,i.z),zt(0,0,1),i.w,i.t,{r:.014,rows:26,dark:(h,c,p,v)=>{let I=v>.3?s<2:v<-.3?s>0:!1,w=(c+i.t)/(2*i.t);return(I?1-.72*R0(1,w*1.8):1)*(c>0?.72:1)}})),_d.forEach((i,s)=>t(4+s,zt(-i.l,i.y,i.z),zt(i.l,i.y,i.z),f,i.w,i.t,{r:.014,rows:s?26:46,dark:(h,c,p,v)=>v<-.3&&s<2?.62:v>.3&&s>0?.8:1}));for(let i of[-1,1]){let s=Kv(Xa),h=c=>zt(i*er.x,c,er.z0-s*1.013*c);t(i>0?7:8,h(er.y[0]),h(er.y[1]),A,er.w,er.t,{rows:14,r:.013,dark:(c,p,v,I,w)=>((er.y[0]+er.y[1])/2+v*Yl(Xa)<-.1?.72:1)*(w<-.3||w>.3?1:.94)}),t(i>0?9:10,zt(i*kr.x,kr.y,kr.z[0]),zt(i*kr.x,kr.y,kr.z[1]),A,kr.w,kr.t,{rows:8,dark:()=>.62}),Kt.z.forEach(([c,p],v)=>{let I=E=>zt(i*Kt.x,E,c+p*(Kt.from-E)),w=()=>{let E=Kt.foot;for(let g=0;g<4;g++)E=jv(Kt.foot-.6,R0(Kt.foot,n(i*Kt.x,c+p*(Kt.from-E))-.05));return E},x=w(),b=I(Kt.top).distanceTo(I(x))/2;t(11+v*2+(i>0?0:1),I(Kt.top),I(x),A,Kt.w,Kt.t,{rows:8,r:.013,dark:(E,g,l)=>.66+.34*R0(1,(l+b)/.1)})}),t(i>0?15:16,zt(i*tr.x,tr.y,tr.z[0]),zt(i*tr.x,tr.y,tr.z[1]),A,tr.w,tr.t,{rows:7,r:.01,caps:[0,0],dark:(c,p,v)=>.7+.3*R0(1,(.2875-Yv(v)-.055)/.05)})}let m=0,u=zt(0,zd(Xa),Yl(Xa));for(let i of[-1,1]){for(let[s,h]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let c of h)a(zt(i*(.872+.006*Xv(m)),k0[s].y+k0[s].t-4e-4,k0[s].z+c),zt(0,1,0),m++);_d.forEach((s,h)=>{for(let c of h<2?[-.055,.055]:[0])a(zt(i*er.x,s.y,s.z).addScaledVector(f,c).addScaledVector(u,s.t-4e-4),u,m++)});for(let s of[-.288])for(let[h,c]of Kt.z)a(zt(i*(Kt.x+Kt.w-4e-4),s,h+c*(Kt.from-s)),zt(i,0,0),m++);for(let s of[-.119,.426])a(zt(i*(Kt.x+Kt.w-4e-4),tr.y,s),zt(i,0,0),m++)}let d=r();return d.computeBoundingSphere(),d.boundingBox=new ct(zt(-1.081,-.841,-.567),zt(1.08,.839,.564)).applyMatrix4(new je().makeScale(1/e.x,1/e.y,1/e.z)),d}var Fd=ka+`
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
`;function Hd(e,o,n,t,a){e.onBeforeCompile=r=>{Object.assign(r.uniforms,{uBenchSun:o,uBenchLive:a,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),r.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),r.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Fd+t+r.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-v759"}function T0(e,o,n){let{x:t,z:a,plate:r,arm:A,hood:f,glass:m,cage:u,foot:d,end:i}=o;e.userData.lantern=o;let s=e.onBeforeCompile,h=e.customProgramCacheKey.bind(e),c="-lantern-v647-"+JSON.stringify(o),p=Math.tan(Math.PI/(n?6:8)).toFixed(7);e.customProgramCacheKey=()=>h()+c,e.onBeforeCompile=(v,I)=>{s(v,I),v.uniforms.uGardenBrush=yo(),v.vertexShader=`varying vec4 vLantern;
`+v.vertexShader.replace("#include <project_vertex>",`
      vLantern=vec4(0.);
      if(gl_VertexID>=${r} && gl_VertexID<${i}){
        float part=gl_VertexID<${A}?1.:gl_VertexID<${f}?2.:gl_VertexID<${m}?3.:
                   gl_VertexID<${u}?4.:gl_VertexID<${d}?5.:6.;
        vec3 eye=cameraPosition-${n?"vSceneWorld":"gardenWorld"};
        vLantern=vec4(eye*mat3(modelMatrix),part);
        ${n?"vMill=position;":""}
      }
      #include <project_vertex>`),v.fragmentShader=`varying vec4 vLantern;
`+v.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)}}var $v=[2.377,1.745,-8.098],Zv=e=>e.toFixed(3),$a=`
vec3 porchLight(vec3 p,vec3 n,float away){
  vec3 to=vec3(${$v.map(Zv).join(",")})-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away));
}
`;var{abs:oa,sin:Za,cos:Nd,pow:Pd,max:Zs}=Math;function Gd(e){let o=0;for(let n=0;n<e.count;n++){if(oa(e.getY(n))>.002)continue;let t=e.getX(n),a=e.getZ(n),r=pt.x[t<0?0:1],A=pt.z[a<0?0:1];oa(t-r)>.17||oa(a-A)>.13||(e.setX(n,r+(t<0?.082:-.082)),e.setZ(n,A+(a<0?.082:-.082)),o++)}return o&&(e.needsUpdate=!0),o}function Od(e,o,n){let A=[],f=[],m=[];function u(c,p,v,I,w){let x=c*e*.5,b=p*n*.5,E=oa(x),g=oa(b),l=.082,y=Zs(0,E-e*.5+l),B=Zs(0,g-n*.5+l),C=1-l/Zs(l,Math.sqrt(y*y+B*B)),S=Math.exp(-10*(x-.034)*(x-.034)),Q=Pd(Zs(0,p),6),k=(H,G)=>Zs(0,1-oa(x-H)/G),z=Q*(.023*k(-.49,.094)+.012*k(-.254,.042)+.027*k(.49,.061)+.009*k(.394,.092)),T=.0029*Za(17*x+7*b)+.002*Za(4*x-22*b+.7),R=Pd(oa(c),6),D=o*.5-I+T-.007*S-.003*Q-z*w,M=.0023*Nd(32*x+3*b)+.003*Za(12*x+7*b),_=x-c*(v+y*C)-c*R*(.006+.008*Nd(14*b)+.002*Za(19*b+D*74)),O=b-p*(v+B*C)-Q*(.006+.01*S+M+z*w*.69);A.push(_,D,O);let F=(.94+.027*Za(16*x+3*p)+.034*Za(3*x-8*b)+S*.106)*(1-.27*z/.024)*(1+.092*w);return f.push(.52*F,.437*F,.32*F),A.length/3-1}for(let c=0;c<=16;c++)for(let p=0;p<=36;p++){let v=u(2*p/36-1,2*c/16-1,.034,0,0);!p||!c||(p===1&&c===1||p===36&&c===16?m.push(v-37-1,v-1,v,v-37-1,v,v-37):m.push(v-37-1,v-1,v-37,v-37,v-1,v))}let d=[];for(let c=0;c<36;c++)d.push(c);for(let c=0;c<16;c++)d.push(c*37+36);for(let c=36;c>0;c--)d.push(592+c);for(let c=16;c>0;c--)d.push(c*37);let i=d;for(let[c,p,v]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,o,0]]){let I=d.map(w=>u(2*(w%37)/36-1,2*Math.floor(w/37)/16-1,c,p,v));for(let w=0;w<I.length;w++){let x=(w+1)%I.length;m.push(i[w],i[x],I[w],i[x],I[x],I[w])}i=I}let s=u(0,0,0,o,0);for(let c=0;c<i.length;c++)m.push(i[c],i[(c+1)%i.length],s);let h=new et;return h.setAttribute("position",new Ye(A,3)),h.setAttribute("color",new Ye(f,3)),h.setIndex(m),h.computeVertexNormals(),h}function Wd(e){let o=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=t=>{o(t),t.uniforms.uGardenBrush=yo(),t.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var Ud=`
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
}`;var ex=`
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
}`,tx=`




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
}`;function D0(e,o,n,t,a,r=null,A=!1){let f=A&&e.userData?.lantern;e.onBeforeCompile=m=>{Object.assign(m.uniforms,{uGardenSun:o,uGardenLive:a,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),A&&(m.uniforms.uTimber=In(),m.vertexShader=`varying vec3 vPlank;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),m.fragmentShader=`uniform mat4 modelMatrix;
`+$a+Cn+Ud+tx+ex+`varying vec3 vPlank;
`+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vPlank.z< -7.766&&vPlank.z> -8.72&&abs(vPlank.x-1.466)<.951&&vPlank.y<.254){
          diffuseColor.rgb=stepOak(vPlank,diffuseColor.rgb);
        }else if(vPlank.z < -7.5 && vPlank.y>.26${f?" && vLantern.w<.5":""}){
          vec2 cut, along=rearGrain(vPlank,cut);
          #ifdef USE_MAP
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))diffuseColor.rgb=wornOak(diffuseColor.rgb,texture2D(map,vMapUv,3.1).rgb*diffuse,vMapUv,vPlank,vGardenNormal);
          else
          #endif
          diffuseColor.rgb=timberFinish(diffuseColor.rgb,along,cut.x)*cut.y;
        }`)),A&&(m.uniforms.uGardenBrush=yo()),r&&(m.uniforms.uSillFlowerDetail={value:r},m.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),m.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+m.fragmentShader),m.vertexShader=m.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),m.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+m.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),m.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+t+m.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uGardenSun,uGardenLive));
      float facing=sceneFacing(vGardenNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uGardenLive);
      outgoingLight=diffuseColor.rgb*(.72+.60*facing*visibility)*sceneShadowContrast(facing*visibility);
      ${A?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${r?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!r+"-"+A,f&&T0(e,f,!1)}var ox=`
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
`;function qd(e,o,n,t){let a=e.onBeforeCompile,r=e.customProgramCacheKey.bind(e);e.onBeforeCompile=A=>{a(A),e.isMeshDepthMaterial||XA(A),Object.assign(A.uniforms,{uSillField:o.uTex,uSillFieldMin:o.uMin,uSillFieldSize:o.uSize,uSillTime:n,uSillWorldToLocal:{value:t}}),A.vertexShader=ox+A.vertexShader,A.vertexShader=A.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),A.vertexShader=A.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),A.vertexShader=A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>r()+"-sill-wind-v369g"}var nx=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],rx=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),go=new Set(nx.filter(e=>!rx.has(e))),Vd=[...go].map(e=>{let o="LOOK_"+e.toUpperCase();return`#ifndef ${o}
#define ${o}
#endif
`}).join("");var ra=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }


float hwNear(){
  float d=1./gl_FragCoord.w;
  return .104*(1.-smoothstep(60.,65.,d))+.77*(1.-smoothstep(9.,44.,d));
}
`,na=16,cn={rect:{value:Array.from({length:na},()=>new bt(0,0,-1,-1))},no:{value:new Float32Array(na)},span:{value:Array.from({length:4},()=>new Te(0,0))},kind:{value:new Float32Array(na)},n:0},ei=[];function Kd(e,o=!1,n=-3.52,t=1.47){if(cn.n>=na)return;let a=e.max.x-e.min.x,r=e.max.z-e.min.z,A={rect:null,wall:0,kind:o?1:0,no:cn.n++};r<a?(A.rect=[e.min.x,e.min.y,e.max.x,e.max.y],A.wall=e.min.z>n?0:1):(A.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],A.wall=e.min.x<t?2:3),ei.push(A),ei.sort((f,m)=>f.wall-m.wall||f.no-m.no),ei.forEach((f,m)=>{cn.rect.value[m].fromArray(f.rect),cn.kind.value[m]=f.kind,cn.no.value[m]=f.no}),cn.span.value.forEach((f,m)=>f.set(ei.filter(u=>u.wall<m).length,ei.filter(u=>u.wall<=m).length))}var Yd=`uniform vec4 uHwOpen[${na}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${na}], uHwOpenKind[${na}];
`,jd=`{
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
}`,Jd=`{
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
  vec3 baseTile=sampledDiffuseColor.rgb;
  vec3 wash=softPic(map,vMapUv,5.).rgb;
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
}`,Xd=`{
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
}`,$d=`{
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
}`,ax=`
vec3 oiledPlank(vec3 c,float mean,vec2 p,float id,float fine){
  float art=clamp(dot(c,vec3(.2126,.7152,.0722))/mean,.30,1.45), shift=17.*id;
  float sway=.010*sin(p.y*2.3+id*1.9)+.006*hwNoise(vec2(p.y*3.1,id*5.));
  float figure=hwNoise(vec2((p.x+sway)*46.+shift,p.y*.9+id*3.)), pores=hwNoise(vec2((p.x+sway)*620.+shift,p.y*9.)), wash=hwNoise(vec2(p.x*9.+shift,p.y*1.7+id));
  vec3 oak=mix(vec3(.300,.098,.022),vec3(.640,.270,.072),clamp(.62+.30*(figure-.5)+.26*(wash-.5)+.26*(hwNoise(vec2(id*7.3,2.1))-.5),0.,1.));
  oak*=1.-.12*fine*smoothstep(.62,.92,pores);
  return oak*1.4*mix(1.,art,.34);
}
`,sx=`{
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
}`;function Zd(e,o){let n=new Te(o.x[1]-o.x[0],o.side*(o.y[1]-o.y[0])),t=`
  if(vDoorEye.z*uDoorSize.y>0.)diffuseColor.rgb*=1.+3.4*porchLight(vec3(${o.x[0].toFixed(3)}+vMapUv.x*uDoorSize.x,${o.y[1].toFixed(3)}-vMapUv.y*abs(uDoorSize.y),-7.700),vec3(0.,0.,-1.),1./gl_FragCoord.w);`;e.onBeforeCompile=a=>{a.uniforms.uTimber=In(),a.uniforms.uDoorSize={value:n},a.vertexShader=`varying vec3 vDoorEye;
`+a.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 fromLeaf=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
      vDoorEye=vec3(dot(fromLeaf,normalize(modelMatrix[0].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[1].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[2].xyz)));`),a.fragmentShader=`varying vec3 vDoorEye; uniform vec2 uDoorSize;
`+(o.side<0?$a:"")+Cn+ra+ax+a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+sx+(o.side<0?t:""))},e.customProgramCacheKey=()=>"door-light-v647-"+o.side}var eh=go.has("house");function th(e,o,n,t,a,r,A=!1){let f=m=>new o.Color(...m.map(u=>u/255)).convertSRGBToLinear();e.onBeforeCompile=m=>{Object.assign(m.uniforms,{uChimneySun:n,uChimneyLive:r,uChimneyLit:{value:f(A?[103,106,98]:eh?[152,120,92]:[169,155,128])},uChimneyShade:{value:f(A?[43,47,43]:eh?[54,41,26]:[49,54,45])},uChimneyMedian:{value:f(A?[147,151,149]:[197,177,151])},uShMatrix:t.matrix,uShMap:t.map,uShSize:t.size,uShOn:t.on,uShLite:t.lite}),m.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),m.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+ra+a+m.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${A?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${A?"":$d}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"weathered-chimney-v568-plain-"+A}var oh=`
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
`;var No=.05,or=800,es=720,ts=-12,ti=-20,{smoothstep:nh}=Ct;function z0(e,o){return(o===2?.1:.16)*Math.sin(.38*e+o*2.1)+.05*Math.sin(e*1.05+.7)}function os(e,o){return o===1?.34+.07*Math.sin(e*.5+1):o===2?.68+.09*Math.sin(.45*e+2):.52+.1*Math.sin(.42*e+.4)}function rh(e){let o=367,n=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,t=new Float32Array(or*es*2);function a(u,d,i,s,h){let c=(u-ts)/No-.5,p=(d-ti)/No-.5;for(let v=Math.max(0,Math.ceil(p-11));v<=Math.min(es-1,p+11);v++)for(let I=Math.max(0,Math.ceil(c-11));I<=Math.min(or-1,c+11);I++){let w=(I-c)*No,x=(v-p)*No,b=w*i+x*s,E=x*i-w*s,g=1-b*b*20-E*E*64,l=1-b*b*3.45-E*E*5.4,y=2*(v*or+I);g>0&&(t[y]+=h*g*g),l>0&&(t[y+1]+=h*l*l)}}for(let[u,d]of e.entries()){let i=0,s=d.slice(1).map(([p,v],I)=>{let[w,x]=d[I],b=p-w,E=v-x,g=Math.hypot(b,E);return i+=g,{x:w,z:x,u:b/g,v:E/g,start:i-g,end:i}}),h=[132,48,138][u],c=[4.3,3.1,1.35][u];for(let p=0;p<h;p++){let v=p%9===0,I=(n()+n()+n()-1.5)*.78+(v?(p%2?1:-1)*1.13:0),w=6.283*n(),x=.51+.21*n(),b=p%2?1:-1,E=0,g=i-n()**2*c;for(let l=n()*x;l<g;l+=x+.11*(n()-.5)){for(;l>s[E].end;)E++;let y=s[E],B=l-y.start,C=u===1?0:1-nh(l,.15,2.2),S=os(l,u)+.3*C,Q=I+.19*Math.sin(w+l*1.12)+.13*(n()-.5),k=z0(l,u)+S*Q+b*(.068+.042*n()),z=y.x+B*y.u-k*y.v,T=y.z+B*y.v+k*y.u;a(z,T,y.u,y.v,(v?.72:1)*(1-nh(l,g-.85,g))),b=-b}}}let r=new Uint8Array(t.length);for(let u=0;u<t.length;u+=2)t[u+1]&&(r[u]=Math.round(255*(1-Math.exp(-.154*t[u]))),r[u+1]=Math.round(255*(1-Math.exp(-.027*t[u+1]))));for(let u=Math.floor((11-ti)/No);u<es;u++){let d=ti+(u+.5)*No;for(let i=Math.floor((9-ts)/No);i<(12-ts)/No;i++){let s=ts+(i+.5)*No,h=_u(s,d);if(!h)continue;let c=2*(u*or+i);r[c]=Math.max(r[c],Math.round(255*.73*h)),r[c+1]=Math.max(r[c+1],Math.round(255*.84*Math.sqrt(h)))}}t=null;let A=new qo(r,or,es,bn);A.minFilter=A.magFilter=Yt,A.needsUpdate=!0;let f=new bt(ts,ti,No*or,No*es);function m(u,d,i=0){let s=(u-ts)/No-.5,h=(d-ti)/No-.5,c=Math.floor(s),p=Math.floor(h);if(c<0||p<0||c>=or-1||p>=es-1)return 0;let v=(p*or+c)*2+i,I=v+2*or;return((r[v]*(1-s+c)+r[v+2]*(s-c))*(1-h+p)+(r[I]*(1-s+c)+r[I+2]*(s-c))*(h-p))/255}return{texture:A,frame:f,sample:m}}var ah=go.has("ground"),sh=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],ih=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],ch=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function ix(e,{N:o,x0:n,z0:t,cw:a,ch:r}){let f=7.839999999999999;for(let m of[sh,ch,ih])for(let u=1;u<m.length;u++){let[d,i]=m[u-1],[s,h]=m[u],c=s-d,p=h-i,v=c*c+p*p,I=Math.max(0,Math.floor((Math.min(d,s)-2.8-n)/a)),w=Math.min(o-1,Math.ceil((Math.max(d,s)+2.8-n)/a)),x=Math.max(0,Math.floor((Math.min(i,h)-2.8-t)/r)),b=Math.min(o-1,Math.ceil((Math.max(i,h)+2.8-t)/r));for(let E=x;E<=b;E++){let g=t+E*r-i;for(let l=I;l<=w;l++){let y=n+l*a-d,B=Math.max(0,Math.min(1,(y*c+g*p)/v)),C=y-B*c,S=g-B*p,Q=C*C+S*S;if(Q>=f)continue;let k=(E*o+l)*4;e[k]=Math.max(e[k],Math.round(255*(1-ns(1.6,2.8,Math.sqrt(Q)))))}}}}var ns=(e,o,n)=>{let t=Math.min(Math.max((n-e)/(o-e),0),1);return t*t*(3-2*t)};function cx(e,o){let n=Math.sin(e*127.1+o*311.7)*43758.5453;return n-Math.floor(n)}function jl(e,o,n,t=0,a=0){let{N:r,x0:A,z0:f,cw:m,ch:u}=e;function d(c,p,v,I){let w=new Int32Array(r),x=new Float64Array(r),b=Math.floor(c*v+I);for(let E=0;E<r;E++){let g=(c+E*p)*v+I,l=Math.floor(g),y=g-l;w[E]=l-b,x[E]=y*y*(3-2*y)}return{first:b,index:w,weight:x,n:w[r-1]+2}}let i=d(A,m,o,t),s=d(f,u,n,a),h=new Float64Array(i.n*s.n);for(let c=0;c<s.n;c++)for(let p=0;p<i.n;p++)h[p+c*i.n]=cx(i.first+p,s.first+c);return(c,p)=>{let v=i.index[c]+s.index[p]*i.n,I=i.weight[c],w=s.weight[p],x=h[v]*(1-I)+h[v+1]*I,b=h[v+i.n]*(1-I)+h[v+i.n+1]*I;return x*(1-w)+b*w}}function lx({N:e,cw:o,ch:n,h:t},a,r,A){let f=(o+n)*.25,m=Math.max(o,n);for(let u=0,d=0;u<e;u++)for(let i=0;i<e;i++,d++){let s=A[d]-r[d],h=Math.abs(s),c=s-Math.sign(s)*Math.min(f,h*.5);if(h<2*m&&i>0&&i<e-1&&u>0&&u<e-1){let p=(t[d+1]-t[d-1])/(2*o),v=(t[d+e]-t[d-e])/(2*n),I=Math.sqrt(p*p+v*v);if(I>.001){let w=Math.max(-h,Math.min(h,(a-t[d])/I));c+=(w-c)*(1-ns(m,2*m,h))}}A[d]=Math.max(-8,Math.min(8,c))}return A}function lh(e,o=.02,n={}){let{N:t,x0:a,z0:r,cw:A,ch:f,h:m}=e,u=Math.hypot(A,f),d=E=>{let g=new Float32Array(t*t);for(let l=0;l<t*t;l++)g[l]=E(l)?1e9:0;for(let l=0;l<t;l++)for(let y=0;y<t;y++){let B=l*t+y;if(!g[B])continue;let C=g[B];y>0&&(C=Math.min(C,g[B-1]+A)),l>0&&(C=Math.min(C,g[B-t]+f),y>0&&(C=Math.min(C,g[B-t-1]+u)),y<t-1&&(C=Math.min(C,g[B-t+1]+u))),g[B]=C}for(let l=t-1;l>=0;l--)for(let y=t-1;y>=0;y--){let B=l*t+y;if(!g[B])continue;let C=g[B];y<t-1&&(C=Math.min(C,g[B+1]+A)),l<t-1&&(C=Math.min(C,g[B+t]+f),y<t-1&&(C=Math.min(C,g[B+t+1]+u)),y>0&&(C=Math.min(C,g[B+t-1]+u))),g[B]=C}return g},i=d(E=>m[E]>o),s=d(E=>!(m[E]>o)),h=lx(e,o,i,s),c=new Uint8Array(t*t*4);ix(c,e);let p=jl(e,.075,.15,1.3,2.1),v=jl(e,.17,.3,5,9),I=go.has("band")?jl(e,.3,.3):null;for(let E=0;E<t;E++)for(let g=0;g<t;g++){let l=E*t+g,y=a+g*A,B=r+E*f,C=Math.max(g-1,0),S=Math.min(g+1,t-1),Q=Math.max(E-1,0),k=Math.min(E+1,t-1),z=(m[E*t+S]-m[E*t+C])/((S-C)*A),T=(m[k*t+g]-m[Q*t+g])/((k-Q)*f),R=Math.sqrt(z*z+1+T*T),D=(-z*.84+.242-T*.485)/R,M=Math.min(Math.max(1+.85*(D/.242-1),.75),1.3),_=.62*(p(g,E)-.5)+.38*(v(g,E)-.5);if(_=Math.tanh(4*_)*.5,M*=1+.3*_,I){let V=Math.hypot(15.3,5.4),ee=((y-11.5)*15.3+(B- -7.7)*5.4)/(V*V),q=-5.4/V,N=15.3/V,U=(y-11.5)*q+(B- -7.7)*N+2.5*(I(g,E)-.5),oe=ns(-1,1.5,U)*(1-ns(4,14,U))*ns(-.1,.1,ee)*(1-ns(.92,1.12,ee));M*=1-.52*oe}let O=Math.min(1,Math.max(0,.5+(M-1)/.84));c[l*4+1]=Math.round(Math.min(i[l]/6,1)*255),c[l*4+2]=Math.round(O*255),c[l*4+3]=Math.round((.5+h[l]/16)*255)}let w=new qo(c,t,t,_o,Ao);w.magFilter=Yt,w.minFilter=Yt,w.generateMipmaps=!1,w.wrapS=w.wrapT=ba,w.flipY=!1,w.needsUpdate=!0;let x=new bt(a-.5*A,r-.5*f,t*A,t*f),b=rh([rs,as,_0]);return{tex:w,wear:b,uniforms:{uTurf:{value:null},uBedTile:Sn.bed,uTread:{value:b.texture},uTreadFrame:{value:b.frame},uTreeFoot:{value:new Te(n.trunk?.[0]??-1e3,n.trunk?.[2]??-1e3)},uStoneFrame:{value:new bt},uStoneHalf:{value:new Te},uHomeFrame:{value:new bt},uHomeHalf:{value:new Te},uGround:{value:w},uGroundBox:{value:x}}}}function Jl(e){let o=[];for(let n=0;n+1<e.length;n++){let t=e[Math.max(n-1,0)],a=e[n],r=e[n+1],A=e[Math.min(n+2,e.length-1)],f=Math.max(1,Math.ceil(Math.hypot(r[0]-a[0],r[1]-a[1])/.8));for(let m=0;m<f;m++){let u=m/f,d=u*u,i=d*u;o.push([0,1].map(s=>.5*(2*a[s]+(-t[s]+r[s])*u+(2*t[s]-5*a[s]+4*r[s]-A[s])*d+(-t[s]+3*a[s]-3*r[s]+A[s])*i)))}}return o.push(e[e.length-1]),o}var Xl=e=>e.slice(1).reduce((o,n,t)=>o+Math.hypot(n[0]-e[t][0],n[1]-e[t][1]),0),rs=Jl(sh),as=Jl(ch),_0=Jl(ih),HE=Xl(rs),NE=Xl(as),PE=Xl(_0),Tr=Vd,nr=Er+`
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
    laid*=1.+clamp(5.5*(dirtSkin(q-ray*.022)-dirtSkin(q+ray*.022)),-.13,.13)*(1.-smoothstep(.0,.16,abs(skin-.50)));
    e=mix(e,laid,.88*calm*smoothstep(.25,.75,soil));
    float dent=gpNoise((xz+ray*.05)*5.3)-gpNoise((xz-ray*.05)*5.3)+.6*(gpNoise((xz+ray*.03)*11.7+3.)-gpNoise((xz-ray*.03)*11.7+3.));
    e*=1.+nearDirt*soil*clamp(-.42*dent*dust,-.20,.20);
  }
  e*=mix(vec3(1.),vec3(.58,.60,.72),.80*lip);

  float across=smoothstep(50.,105.,length(cameraPosition.xz-xz));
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
`;var Po={half:55,near:200,far:700},fh={tan:.012,max:.5},L0=e=>e.toFixed(4),oi="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",uh=`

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
 return v/float(taps);
}
#ifdef LOOK_SOFT




float sceneSoft(vec3 c,vec2 slope){
 float shK=4096./uShSize.x,texM=${L0(2*Po.half)}/uShSize.x,rFar=${L0(fh.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${L0(Po.far-Po.near)}*${L0(fh.tan)}/texM;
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
`,bo=Tr+Er+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${uh}vec3 sceneShadeTint(float lit){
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
 if(uShOn<.5)return 1.;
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
 if(uShOn<.5)return 1.;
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
`,fx=`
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
`,Ax=`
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
vec3 barkPaint(vec3 p, vec3 sun, float px, float lit) {
  float sway = mossNoise(p * vec3(1.9, .75, 1.9)); vec3 q = barkWay(p) + vec3(.09, 0., -.07) * (sway - .5);
  float near = 1. - smoothstep(.004, .020, px), hair = near > 0. ? mix(.5, mossNoise(q * vec3(76., 5.5, 76.) + 3.), near) : .5, soft = .013 + 6. * px;
  float face = barkFace(q), h = face + .07 * (hair - .5) + .10 * (sway - .5), cleft = 1. - smoothstep(.400 - soft, .400 + soft, h), plate = smoothstep(.560 - 2. * soft, .560 + 2. * soft, h);
  float crack = px > .032 ? 0. : (1. - smoothstep(.245 - 1.6 * soft, .245 + 1.6 * soft, mossNoise(q * vec3(24., .80, 24.) + 29.) + .10 * (hair - .5))) * (1. - smoothstep(.010, .032, px));
  vec3 c = mix(vec3(.238, .158, .104), vec3(.352, .246, .160), plate); c = mix(c, vec3(.112, .071, .055), max(cleft * .84, crack * .74));
  if (px < .030) { float lip = face - barkFace(q + vec3(sun.x, 0., sun.z) * .009); c *= 1. + clamp(2.4 * lip, -.24, .26) * (1. - smoothstep(.006, .030, px)) * (.45 + .55 * lit); }
  return barkNear(c * mix(vec3(.94, .97, 1.07), vec3(1.06, 1.01, .93), smoothstep(.3, .7, sway)) * (1. + .15 * (hair - .5)), p, q, sun, px, lit);
}
`,Ah="vec3(.97815,0.,.20791)",ni=`
#ifdef SHADE_AT_POINTS
${Tr}
uniform sampler2D uShMap; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${uh}
float pointShadeFast(vec3 c){ return uShOn<.5||min(min(c.x,c.y),c.z)<0.||max(max(c.x,c.y),c.z)>1.?1.:scenePcf(c,vec2(0.),1.); }
float pointShade(vec3 c){
 if(uShOn<.5||min(min(c.x,c.y),c.z)<0.||max(max(c.x,c.y),c.z)>1.)return 1.;
 #ifdef LOOK_SOFT
 return sceneSoft(c,vec2(0.));
 #else
 return scenePcf(c,vec2(0.),1.);
 #endif
}
#endif
`;function ln(e,o,n,t,{wind:a=!1,turf:r=!1,glass:A=!1,roof:f=!1,bark:m=!1,soft:u=!1,stiff:d=!1,skim:i=!1,trim:s=!1,leafy:h=!1,houseCentre:c=null,bank:p=null,ground:v=null}={}){let I=!!e.userData.glints,w=e.onBeforeCompile,x=e.customProgramCacheKey.bind(e);e.onBeforeCompile=b=>{w(b),(r||m||s)&&(b.uniforms.uGardenBrush=yo()),f&&(b.uniforms.uLimeTile=Sn.lime),b.vertexShader=b.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(b.uniforms,{uSceneSun:o,uSceneLive:t,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s&&(b.uniforms.uHouseCentre={value:c},b.uniforms.uTimber=In()),r&&v&&Object.assign(b.uniforms,v.uniforms),r&&v&&p&&Object.assign(b.uniforms,{uSea:p.level,uBankTime:p.time});let E=i&&p;E&&Object.assign(b.uniforms,{uSkimSea:p.level,uSkimTime:p.time});let g=r&&v&&!a;b.vertexShader=(g?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+oi+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(f?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(a?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+b.vertexShader.replace("#include <project_vertex>",`${f?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${a?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${f?".012":i?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${d?"+uSceneSun*.9":""},1.);`}
   ${g?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(d||i)&&(b.vertexShader=`uniform vec3 uSceneSun;
`+b.vertexShader),m&&(b.vertexShader=`varying vec3 vWoodRest;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),b.fragmentShader=`varying vec3 vWoodRest;
`+fx+Ax+b.fragmentShader);let l=r&&v?`uniform mat4 uShMatrix;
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
      if(plane.z>0.&&uShOn>.5){
        vec3 c=vShCoord.xyz/vShCoord.w; float crisp=scenePcf(c,plane.xy,1.);
        return plane.z>.999?crisp:mix(meadowShadow(plane),crisp,plane.z);
      }
      return meadowShadow(plane);
    }
    if(uShOn<.5)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    float closeTap=sceneBilinear(c.xy,c,vec2(0.),1.);
    if(r2<2.2)return closeTap;
    return mix(closeTap,meadowShadow(),smoothstep(2.2,7.,r2));
  }
`:"",y=i?`uniform mat4 uShMatrix;
  float timberShadow(){
    if(uShOn<.5||shFaces<=0.)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    vec2 slope=abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.);
    return scenePcf(c,slope,1.6);
  }
`:"",B=`
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${m?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${r||m||h||I?"":`shFaces=${f?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${f?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${r&&v?"apronShadow(vSceneGround)":i?"timberShadow()":m||d?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${r?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${r&&v?"outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${r&&v&&p?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
   ${m?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;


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

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${Ah})*sign(dot(sceneKey,${Ah}))*(1.-smoothstep(9.,18.,away))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*(1.-smoothstep(16.,40.,away))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:h?`{
      float up=sceneFacing(vSceneNormal,sceneKey);
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      vec3 look=vSceneWorld-cameraPosition; float away=length(look), against=max(0.,dot(look/away,sceneKey));
      float through=against*against*against*sceneVisibility*(1.-smoothstep(9.,26.,away));
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22)),uSceneLive); }`:`outgoingLight *= mix(1.,${r?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${r?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);`}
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
   ${f?`{


    float distRoof=length(cameraPosition-vSceneWorld);
    float roofFar=smoothstep(17.,78.,distRoof);
    float u=vRoofLocal.x, v=vRoofLocal.y*1.56;
    float facingRoof=sceneFacing(vSceneNormal,sceneKey);
    float oldLight=sceneSurfaceLight(facingRoof,sceneVisibility);
    float face=sceneFacing(vSlopeNormal,sceneKey);
    float planeLight=sceneSurfaceLight(face,sceneVisibility);


    float planarShare=mix(.22,.99,roofFar)*uSceneLive;
    outgoingLight*=mix(1.,planeLight/max(oldLight,.01),planarShare);
    ${go.has("house")?Jd:"outgoingLight*=1.-.22*roofFar*(1.-smoothstep(.0,.13,fract(v/.95)));"}

    ${Xd}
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
   ${E?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,C=A?"vec2 q = vGlassUv;":"#include <opaque_fragment>";b.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(s?Cn+" uniform vec3 uHouseCentre;":"")+(f?" varying vec3 vRoofLocal, vSlopeNormal;"+ji+ra+Ki+gA:"")+`
`+bo+(r&&v?nr:"")+(r&&v&&p?Fu:"")+(E?oh:"")+l+y+b.fragmentShader.replace(C,B+C)},e.customProgramCacheKey=()=>x()+"-scene-light-v713-"+(f?"hw-":"")+(d?"stiff-":"")+(i?"skim-":"")+(h?"leafy-":"")+(I?"glints-":"")+[a,r,A,f,m,u,s,!!v,!!(r&&v&&p)].join("-"),e.needsUpdate=!0}function dh(e,o=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(o)||/^WEB_Illustrated(Bark|Leaf)/.test(o)||/^WEB_petal_/.test(o)}var hh=bo.slice(bo.indexOf("vec3 sceneTurfTint("),bo.indexOf("float sceneFacing("));var{sin:ss,cos:is,PI:$l,abs:mh,max:ri,sqrt:ph}=Math,ux=2*$l,dx=(e,o=.04)=>.5*(e+ph(e*e+o));function gh({lobes:e,deep:o,lean:n=0,off:t,big:a}){let r=a?[0,1,2,3].map(A=>{let f=e[0]+A*1.62+.5*ss(e[1]+A*2),m=A?.16+.34*mh(ss(e[2]+A*1.7)):.93,u=ph(1-m*m);return[u*is(f),m,u*ss(f),(A?.84:.93)+.08*ss(e[1]*3+A*2.3)]}):[];return(A,f)=>{let m=is(f),u=ss(f),d=a?.86:.92,i=ri(0,m)**d,s=1+o[0]*.7*is(2*A+e[0])+.5*o[1]*is(3*A+e[1]+u)+(a?o[2]*.5*is(5*A+e[2]+2*u):0),h=i*is(A)*s+t[0]*.6*ri(0,u)*(1-ri(0,u)**3),c=Math.sign(u)*mh(u)**d,p=i*ss(A)*s+t[1]*.6*ri(0,u)*(1-ri(0,u)**3);for(let[v,I,w,x]of r){let b=dx(h*v+c*I+p*w-x)*.8;h-=v*b,c-=I*b,p-=w*b}return[h,c*(1+n*h*.55),p]}}function vh(e,o,n,t,a,r,A=1){let f=(d,i,s)=>a(...e(d,i),s);for(let d=0;d<n;d++)for(let i=0;i<o;i++)f((i+d%2*.5)/o*ux,-.34+($l/2+.34)*(d/n)**A,d);f(0,$l/2,n);for(let d=0;d+1<n;d++)for(let i=0;i<o;i++){let s=(i+1)%o,h=t+d*o;d%2?r.push(h+i,h+o+i,h+o+s,h+i,h+o+s,h+s):r.push(h+i,h+o+i,h+s,h+s,h+o+i,h+o+s)}let m=t+(n-1)*o,u=t+n*o;for(let d=0;d<o;d++)r.push(m+d,u,m+(d+1)%o)}var F0=`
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
`;var{abs:cs,min:$t,max:aa,sqrt:xh}=Math,_n={x:2.229,z:1.014,w:1.4,d:.62},H0=_n;function Ro(e,o,n,t){let a=aa(cs(e)-n,0),r=aa(cs(o)-t,0);return xh(a*a+r*r)}function hx(e,o){let{x:[n,t],z:[a,r]}=pt,A=Ro(e-(n+t)*.5,o-(a+r)*.5,(t-n)*.5,(r-a)*.5),f=Ro(e-H0.x,o-H0.z,H0.w*.5+.045,H0.d*.5+.048),m=Ro(e-1.466,o+8.19,.94,.54),u=.048+Ro(e-1.466,o+8.708,1.036,.298),d=$t(cs(e+1.921),cs(e-5.838)),i=.074+Ro(d,o-.927,.524,.208);return $t(A,f,m,u,i)}function ls(e,o,n,t){if(!t||e<-9||e>-2||n<-11||n>-5)return 0;let a=t[0]*e+t[8]*n+t[12]-1.466,r=t[2]*e+t[10]*n+t[14]+8.38,A=$t(1,Ro(a,r,1.04,.485)/.53);return $t(0,.026-(o+t[13]))*(1-A*A*(3-2*A))}function yh(e,o,n,t,a,r,A,f){if(o>=.6)return ls(e,o,n,t);let m=a(e,n);if(m>=.25)return 0;let u=m-o,d=$t(1,(.25-m)/.1),i=d*d*(3-2*d);if(r){let s=1-.54*i;for(let h=A;h<A+2;h++){let c=r.getX(h),p=r.getZ(h),v=r.getY(h);(c*f.x)**2+(p*f.z)**2>.11**2||r.setXYZ(h,c*s,v+$t(0,-.016/f.y-v)*i,p*s)}}return(u-aa(.012,$t(.023,u)))*i}function sa(e,o,n,t){let a=1/0;if(n&&e>-16&&e<14&&o>-19&&o<14&&(a=hx(n[0]*e+n[8]*o+n[12],n[2]*e+n[10]*o+n[14])),o>6&&o<22&&e>4&&e<17&&(a=$t(a,.96*aa(0,zu(e,o)))),o<-10&&e<0&&e>-17){let r=e+7.86,A=o+19.78;a=$t(a,Ro(.849*r+.529*A,.529*r-.849*A,.622,2.778))}if(e>18&&e<35&&o>-10&&o<6){let r=e-26.71,A=o+2.185,f=cs(.788*r+.6157*A),m=cs(.6157*r-.788*A);a=$t(a,Ro(f-.882,m-.338,.112,.111),.249+Ro(f,m,.954,.37))}if(e>2&&e<21&&o>-15&&o<0&&(a=$t(a,Ro(e-8.956,o+8.255,.109,.105),Ro(e-14.102,o+7.162,.109,.105))),t&&e>34){let r=e-t.x,A=o-t.z;a=$t(a,Ro(r,A,.27,.75),Ro(r-t.rug.f,A-t.rug.r,t.rug.halfF+.03,t.rug.halfR+.03),Ro(r-t.creel.f,A-t.creel.r,.34,.34))}return a}function Zl(e,o){return .5+.31*Math.sin(2.32*e+2.83*o+.41*Math.sin(1.1*o-.3*e))+.19*Math.sin(4.17*e-5.16*o)}function wh(e,o,n,t,a){let r=e.attributes.position,A=e.attributes._height??e.attributes._height4,f=t?.tex?.image,m=t?.uniforms.uGroundBox.value,u=f?.data,d=f?.width,i=f?.height,s=o.x,h=o.z;return(c,p,v,I,w,x=0)=>{let b=sa(c,v,n,a),E=1/0;if(u&&p<.6){let k=(c-m.x)*d/m.z-1,z=(v-m.y)*i/m.w-1,T=Math.floor(k),R=Math.floor(z),D=k-T,M=z-R;if(T>=0&&T<d-1&&R>=0&&R<i-1){let _=4*(T+R*d)+3,O=_+4*d,F=u[_]+(u[_+4]-u[_])*D,H=u[O]+(u[O+4]-u[O])*D,G=8-(F+(H-F)*M)*(16/255);if(G<2.3){if(G<.044)return 0;let L=m0(c,v),P=Zl(c,v),W=.075+.403*L-(.6-.36*L)*P,V=G-W;if(V<.133)return 0;b=$t(b,V*(.85+.15*$t(1,V/.75))),E=.22+.205*P+.54*G}else b=$t(b,G)}}if(b<.035)return 0;if(b>5.84||(b-.39)*x>.68)return 32767;let g=0,l=0;for(let k=I;k<I+w;k++){let z=r.getX(k)*s,T=r.getZ(k)*h;g=aa(g,z*z+T*T),l=aa(l,A.getX(k))}let y=xh(g),B=.367*l,C=b-.022,S=y+B,Q=C<S?C/S:(C-B)/aa(1e-4,y);return E<1/0&&(l>E&&(Q=$t(Q,E/l)),l*$t(1,Q)<.115)||Q<.081?0:$t(32767,Math.floor(Q*(32767/8)))}}var{smoothstep:ia}=Ct,ef=[];for(let[e,o]of[rs,as,_0].entries()){let n=0;for(let t=1;t<o.length;t++){let[a,r]=o[t-1],A=o[t][0]-a,f=o[t][1]-r,m=Math.hypot(A,f);ef.push({x:a,z:r,along:n,route:e,len:m,u:A/m,v:f/m}),n+=m}}function bh(e,o){let n=o===1?1:ia(e,1.14,2.4),t=o===0?ia(e,13,16):o===1?ia(e,14,16):ia(e,10,12);return n*(1-t)}function mx(e,o){let n=2,t,a,r;for(let i of ef){let s=e-i.x,h=o-i.z;if(Math.abs(s)>2||Math.abs(h)>2)continue;let c=s*i.u+h*i.v,p=h*i.u-s*i.v,v=Math.max(0,Math.min(c,i.len)),I=(c-v)**2+p*p;I>=n||(n=I,t=i,a=v,r=p)}if(!t)return 0;let A=t.route,f=t.along+a,m=Math.abs((r<0?-1:1)*Math.sqrt(n)-z0(f,A))/os(f,A),u=1-ia(m,.22,1.13),d=ia(m,.75,1.16)*(1-ia(m,1.16,1.86));return bh(f,A)*(-.072*u+d*(.023+.012*Math.sin(f*4.3)))}function px(e,o,n,t){e.updateWorldMatrix(!0,!1);let a=e.geometry,r=a.attributes.position,A=a.index.array,f=e.matrixWorld,m=new Z(0,1,0).transformDirection(f),u=new Z().setFromMatrixScale(f);if(m.y<.999)throw Error("Expected upright island");let d=new Float32Array(r.count*3),i=new Uint8Array(r.count),s=new Z,h=new Map;for(let c=0;c<r.count;c++){if(s.fromBufferAttribute(r,c).applyMatrix4(f),s.y<.09&&s.y>-.04){let p=Tu(n,s.x,s.y,s.z,t);p!==s.y&&(r.setY(c,r.getY(c)+(p-s.y)/u.y),s.y=p)}if(s.x>-12&&s.x<28&&s.z>-19&&s.z<16&&s.y>.14){let p=mx(s.x,s.z)+ls(s.x,s.y,s.z,o);p!==0&&(r.setY(c,r.getY(c)+p/u.y),s.y+=p,i[c]=1)}n&&s.y<.17&&s.y>-.058&&(s.z>13&&s.z<18&&s.x>8&&s.x<14||s.z<-16&&s.z>-21&&s.x>-11&&s.x<-6)&&(i[c]=1),s.toArray(d,c*3)}r.needsUpdate=!0;for(let c=0;c<A.length;c+=3){if(!(i[A[c]]||i[A[c+1]]||i[A[c+2]]))continue;let p=3*A[c],v=3*A[c+1],I=3*A[c+2],w=d[p],x=d[p+2],b=d[v]-w,E=d[v+2]-x,g=d[I]-w,l=d[I+2]-x,y=b*l-E*g;if(Math.abs(y)<1e-7)continue;let B={i:p,j:v,l:I,x:w,z:x,u:b,v:E,a:g,b:l,det:y};for(let C=Math.floor(w+Math.min(0,b,g));C<=w+Math.max(0,b,g);C++)for(let S=Math.floor(x+Math.min(0,E,l));S<=x+Math.max(0,E,l);S++){let Q=128*C+S;h.has(Q)||h.set(Q,[]),h.get(Q).push(B)}}return(c,p)=>{for(let v of h.get(Math.floor(c)*128+Math.floor(p))||[]){let I=c-v.x,w=p-v.z,x=(I*v.b-w*v.a)/v.det,b=(w*v.u-I*v.v)/v.det;if(x>=-1e-5&&b>=-1e-5&&x+b<=1.00001){let E=d[v.i+1],g=d[v.j+1]-E,l=d[v.l+1]-E;return{y:E+x*g+b*l,sx:(g*v.b-l*v.v)/v.det,sz:(l*v.u-g*v.a)/v.det}}}}}function Eh([e,o,n],t){let a=Math.atan2(n,e),r=1+.075*Math.cos(3*a+t)+.035*Math.cos(5*a+2.3*t);return[e*r,o>0?o**.34*(1+.1*Math.sin(2.1*e+t)*Math.cos(1.7*n-t)):o,n*r]}function gx(e,o=.022){let n=0;for(let t of[.12,.35,.7])for(let a=0;a<16;a++)n=Math.max(n,e(a/16*2*Math.PI,t)+.007);return Math.min(o,n)}function Bh(e,o,n,t){let a=px(e,o,n,t),r=1366,A=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,f=[],m=[],u=[],d=[],i=[],s=new lt,h=0;function c(x,b,E,g,l,y,B,C=!1){let S=a(x,b);if(!S||Math.abs(S.sx)+Math.abs(S.sz)>.65)return;s.set(B);let Q=Math.cos(l),k=Math.sin(l);for(let G=0,L=1+5*(E>.12?9:6);G<L;G++)A();let z=Math.imul(Math.round(x*991),73856093)^Math.imul(Math.round(b*991),19349663)|1,T=()=>(z=Math.imul(z,1664525)+1013904223>>>0)/4294967296,R=E>.12,D=R?22:E>=.049?13:7,M=R?6:E>=.049?4:2,_=f.length/3,O=++h*.618034%1,F=gh({lobes:[T()*6.28,T()*6.28,T()*6.28],deep:[.05+.09*T(),.03+.05*T(),.04*T()],lean:(T()-.5)*.5,off:[(T()-.5)*.3,(T()-.5)*.3],big:R}),H=6.28*O;C&&(S.y+=gx((G,L)=>{let[P,W,V]=Eh(F(G,L),H),ee=Q*E*P-k*g*V,q=k*E*P+Q*g*V,N=a(x+ee,b+q);return N?N.y-(S.y+S.sx*ee+S.sz*q+y*W):-1})),vh(C?(G,L)=>Eh(F(G,L),H):F,D,M,_,(G,L,P,W)=>{let V=Q*E*G-k*g*P,ee=k*E*G+Q*g*P,q=S.y+S.sx*V+S.sz*ee,N=W===0?a(x+V,b+ee):null;f.push(x+V,N?Math.min(N.y,q)-.012-.05*E:q+y*L,b+ee),m.push(s.r,s.g,s.b),d.push(C?-E:E),i.push(O,C?1-Math.max(0,Math.cos(-.34+(Math.PI/2+.34)*(W/M)**.62)):L)},u,C?.62:1)}let p=[11310198,12493958,12034437,9865077,14401427,11702640];for(let x of ef){let b=A()*x.len,E=x.along+b,g=x.route;if(bh(E,g)<.78||A()<.25)continue;let l=A()<.5?-1:1,y=z0(E,g)+l*os(E,g)*(.62+A()*.51),B=x.x+x.u*b-x.v*y,C=x.z+x.v*b+x.u*y,S=Math.atan2(x.v,x.u),Q=A()<.39?.122+A()*.1:.052+A()*.05;c(B,C,Q*1.12,Q*(.8+.26*A()),S+A()*2-1,.009+.055*Q,p[Math.floor(A()*5)],!0)}let v=new et;v.setAttribute("position",new Ye(f,3)),v.setAttribute("color",new Ye(m,3)),v.setAttribute("girth",new Ye(d,1)),v.setAttribute("worn",new Ye(i,2)),v.setIndex(u),v.computeVertexNormals();let I=new Qe(v,new St({vertexColors:!0,side:ot}));I.name="path_shale";let w=I.material;return w.customProgramCacheKey=()=>"worn-path-v761",w.onBeforeCompile=x=>{x.uniforms.uGardenBrush=yo(),x.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn,vWornAt,vWornN;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vWorn=vec3(worn,girth);vWornAt=position;vWornN=normal;`),x.fragmentShader=Er+`varying vec3 vWorn,vWornAt,vWornN;
`+F0+x.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(v)*vec3(1.16,1.,.76),.45)*k,.74*up); }`)},I}function Ih(e,o,n,t,a){let r=[],A=[],f=[],m=[],u=[-1,1],d=2477,i=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296;function s(h,c){let p=m0(h,c),v=Zl(h,c);if(p>.46||i()+.92*p>1.13*v-.28||sa(h,c,n,t)<.63)return;let I=e(h-.18,c)-e(h+.18,c),w=e(h,c-.18)-e(h,c+.18),x=Math.atan2(w,I),b=x+.8*(i()-.5),E=Math.cos(x),g=Math.sin(x),l=.62+.25*v+.36*i(),y=new lt(6260064),B=new lt(13752944).lerp(new lt(10009956),i());for(let C=0;C<4;C++){let S=b+(C-1.5)*.69+.46*(i()-.5),Q=Math.cos(S),k=Math.sin(S),z=(i()-.5)*.11,T=.039+.043*(C%2),R=h-E*T-g*z,D=c-g*T+E*z,M=e(R,D)-.017,_=l*(.094+.097*i()),O=l*(.154+.184*i()),F=l*(.009+.007*i()),H=(.95+.2*i())*_,G=Math.min(.57,Math.sqrt(2.2*H)),L=B.clone().multiplyScalar(.85+.32*i()),P=y.clone().lerp(L,.26),W=y.clone().lerp(L,.61),V=r.length/3,ee=C%2?.6:-.6,q=(N,U,oe,ne,te)=>{let J=oe+ee*N*(1-te)*.28;r.push(R+Q*N-k*J,M+U+ee*oe,D+k*N+Q*J);let K=oe<0?.89:1.06;A.push(ne.r*K,ne.g*K,ne.b),f.push(R,M,D,te*G)};for(let N of u)q(0,0,N*F*.12,y,0);for(let N of u)q(.23*O,.41*_,N*F*.89,P,.33);for(let N of u)q(.56*O,.755*_,N*F*.53,W,.66);q(O,H,0,L,1);for(let N=V;N<V+4;N+=2)m.push(N,N+2,N+1,N+1,N+2,N+3);m.push(V+4,V+6,V+5)}}if(a){let{N:h,x0:c,z0:p,cw:v,ch:I,h:w}=a,x=.0225;for(let b=0;b<h-1;b++)for(let E=0;E<h-1;E++){let g=E+h*b,l=w[g],y=w[g+1],B=w[g+h],C=c+(E+.5)*v,S=p+(b+.5)*I;l<x!=y<x&&s(C+v*(x-l)/(y-l),S),l<x!=B<x&&s(C,S+I*(x-l)/(B-l))}}return ai(r,A,f,m,o,"path_grass")}function ai(e,o,n,t,a,r,A=null){let f=new et;f.setAttribute("position",new Ye(e,3)),f.setAttribute("color",new Ye(o,3)),f.setAttribute("baseAndT",new Ye(n,4)),f.setIndex(t);let m=new Float32Array(e.length);for(let i=1;i<m.length;i+=3)m[i]=1;f.setAttribute("normal",new Be(m,3));let u=new St({side:ot,vertexColors:!0});u.customProgramCacheKey=()=>A?"verge-near":"verge",u.onBeforeCompile=i=>{i.fragmentShader&&(i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);`)),Object.assign(i.uniforms,{field:a.uTex,fieldMin:a.uMin,fieldSize:a.uSize,lean:a.uLean}),i.vertexShader=`attribute vec4 baseAndT;
      uniform sampler2D field;
      uniform vec2 fieldMin,fieldSize;
      uniform float lean;
    `+i.vertexShader.replace("#include <begin_vertex>",`
      vec3 base=baseAndT.xyz;
      float reach=baseAndT.w;

      vec2 bow=texture2D(field,(base.xz-fieldMin)/fieldSize).rg*lean;
      bow*=inversesqrt(1.+dot(bow,bow)/.032);
      vec3 transformed=position;
      transformed.xz+=bow*reach*reach;
${A?`      transformed=mix(transformed,base,smoothstep(${A[0].toFixed(1)},${A[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let d=new Qe(f,u);return d.name=r,d}var{sin:rr,cos:ca,PI:Ch,hypot:vx,sqrt:xx}=Math,tf=2*Ch,yx=[20,27],wx=[[0,.16,1,.06,.26],[0,.4,1,.02,.34],[0,.43,1,.1,.2],[0,.6,-1,.04,.32],[0,.73,1,.04,.28],[1,.16,-1,.04,.26],[1,.36,1,.04,.32],[1,.4,1,.12,.18],[1,.62,-1,.04,.3],[1,.8,1,.06,.26]];function Ex([e,o,n,t]){let a=e?as:rs,r=Math.min(a.length-2,Math.floor(o*(a.length-1))),A=a[r],f=a[r+1],m=vx(f[0]-A[0],f[1]-A[1])||1,u=n*(os(o*18,e)*.92+.2+t);return[A[0]-(f[1]-A[1])/m*u,A[1]+(f[0]-A[0])/m*u]}var of=[[0,0],[.4,.34],[.47,.7],[.25,.98],[0,.84],[-.25,.98],[-.47,.7],[-.4,.34]];function Sh(e,o,n=()=>!1,t=!1){let a=764,r=()=>{a=a+1831565813|0;let c=Math.imul(a^a>>>15,1|a);return c=c+Math.imul(c^c>>>7,61|c)^c,((c^c>>>14)>>>0)/4294967296},A=[],f=[],m=[],u=[],d=(c,p,v,I,w,x)=>(A.push(c,p,v),f.push(...I),m.push(...w,x),A.length/3-1),i=0,s=0;for(let c of wx){let[p,v]=Ex(c),I=c[4],w=Math.round(I*I*(t?520:1050));for(let x=0;x<w;x++){let b=xx((x+.5)/w),E=x*2.39996+.5*r(),g=1+.22*rr(3*E+p)+.12*rr(5*E+v),l=p+I*b*g*ca(E)*1.2,y=v+I*b*g*rr(E),B=e(l,y);if(B==null||B<.1||n(l,y,.06))continue;let C=b<.8&&r()<.035,S=(C?.17:.026+.105*(1-b*b))*(.8+.4*r()),Q=[l,B,y],k=r()*tf,z=.86+.28*r(),T=r()<.1?1:0,R=.035*ca(k),D=.035*rr(k),M=l+R,_=B+S,O=y+D,F=d(l-.0022*rr(k),B-.01,y+.0022*ca(k),[.05,.11,.035],Q,0),H=d(l+.0022*rr(k),B-.01,y-.0022*ca(k),[.05,.11,.035],Q,0),G=d(M,_,O,[.17,.3,.09],Q,.5);if(u.push(F,H,G),C){s++;let q=.0125,N=3,U=7,oe=A.length/3;for(let ne=0;ne<=N;ne++)for(let te=0;te<U;te++){let J=ne/N*Ch*.92,K=te/U*tf+ne*.45,Y=q*rr(J+.06)*(1+.2*((te+ne)%2)),se=ne/N;d(M+Y*ca(K),_+q*(1-ca(J))-.004,O+Y*rr(K),[.52+.28*se,.42+.32*se,.36+.26*se],Q,.5)}for(let ne=0;ne<N;ne++)for(let te=0;te<U;te++){let J=oe+ne*U+te,K=oe+ne*U+(te+1)%U;u.push(J,K,J+U,K,K+U,J+U)}continue}i++;let L=(.036+.017*r())*(1-.18*b),P=.1+.22*r(),W=[.115*z,.285*z,.08*z],V=[(.205+.07*T)*z,.425*z,(.11-.02*T)*z],ee=[.4*z,.56*z,.25*z];for(let q=0;q<3;q++){let N=k+q/3*tf+.12*(r()-.5),U=ca(N),oe=rr(N),ne=(K,Y,se,ie)=>d(M+L*(U*Y-oe*K),_+L*se,O+L*(oe*Y+U*K),ie,Q,.5),te=A.length/3,J=ne(0,.52,P*.52-.1,ee);for(let[K,Y]of of)ne(K,Y,P*Y+.22*Math.abs(K)-.16*Y*Y,Y<.05?W:V);for(let K=0;K<of.length;K++)u.push(J,te+1+K,te+1+(K+1)%of.length)}}}let h=ai(A,f,m,u,o,"path_clover",yx);return h.userData.leaves=i,h.userData.heads=s,h}var{min:G0,max:bx,abs:fs,sin:N0,cos:P0,sqrt:Mh,PI:Qh}=Math,Bx=.62;function Rh(e,o){return fs(e-_n.x)<_n.w/2+.2&&o>0||fs(e-1.466)<1.16&&o<-7?0:o>0&&G0(fs(e+1.921),fs(e-5.838))<.62?.55:1}function kh(e,o,n,t=!1){let a=[],r=[],A=[],f=[],m=new je().fromArray(n).invert(),u=4127,d=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,i=new Z,s=new Z,h=[new lt(6063680),new lt(10011234)],c=[new lt(7310652),new lt(11979872)],p=[new lt(9075524),new lt(15519882)];function v(l,y,B,C,S,Q,k,z,[T,R],D){let M=a.length/3,_=-S,O=C,F=.86+.28*d(),H=(P,W)=>{let V=z*P*P,ee=k*W*(P<.01?.45:1),q=T.clone().lerp(R,P**1.2);a.push(l+C*V+_*ee,y+Q*P*(1-.13*P*z/Q),B+S*V+O*ee);let N=F*(W<0?.9:1.05)*(.78+.22*G0(1,P*2.4));r.push(q.r*N,q.g*N,q.b*N),A.push(l,y,B,P*D)},G=t?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[P,W]of G)H(P,-W),H(P,W);H(1,0);let L=M+G.length*2-2;for(let P=M;P<L;P+=2)f.push(P,P+2,P+1,P+1,P+2,P+3);f.push(L,L+2,L+1)}let{x:[I,w],z:[x,b]}=pt;for(let[l,y,B,C,S,Q,k]of[[I,b,1,0,0,1,w-I],[I,x,1,0,0,-1,w-I],[I,x,0,1,-1,0,b-x],[w,x,0,1,1,0,b-x]])for(let z=-.04;z<k+.04;z+=.06+.085*d()){let T=.5+.5*N0(z*2.1+l*3+y)*P0(z*.83+y*2+1),R=.015+.1*d()*d(),D=l+B*z+S*R,M=y+C*z+Q*R,_=Rh(D,M),O=d()>.34+.8*T,F=d()<.13,H=d()<.1,G=d();if(!_)continue;i.set(D,0,M).applyMatrix4(m);let L=e(i.x,i.z)+ls(i.x,e(i.x,i.z),i.z,n)-.03,P=O?.1+.07*d():_*(.17+.28*T*(.45+.55*d())),W=t||O?3:F?4:5;for(let V=0;V<W;V++){let ee=((V+.5)/W-.5)*Qh*.92+(d()-.5)*.35,q=S*P0(ee)+B*N0(ee),N=Q*P0(ee)+C*N0(ee);s.set(q,0,N).transformDirection(m);let U=H&&V===1,oe=P*(U?1.45:.62+.55*d())*(F?.62:1),ne=U?.0045:F?.03+.014*d():.014+.013*d();v(i.x+(d()-.5)*.05*s.z,L,i.z-(d()-.5)*.05*s.x,s.x,s.z,oe,ne*(t?F?.8:1.25:1),oe*(U?.22:F?.95:.34+.5*d()),U?p:G+.3*d()>.58?c:h,G0(.42,Mh(bx(.02,oe))*.62))}}for(let[l,y,B,C,S,Q,k]of[[I,b,1,0,0,1,w-I],[I,x,1,0,0,-1,w-I],[I,x,0,1,-1,0,b-x],[w,x,0,1,1,0,b-x]]){let z=Math.round(k*(t?30:34));for(let T=0;T<z;T++){let R=-.5+(k+1)*d(),D=.1+Bx*d(),M=l+B*R+S*D,_=y+C*R+Q*D,O=2*Qh*d(),F=d(),H=d(),G=d();if(!Rh(M,_)||Q>0&&fs(M-_n.x)<_n.w/2+.4+.5*D||Q<0&&fs(M-1.466)<1.3)continue;i.set(M,0,_).applyMatrix4(m);let L=e(i.x,i.z),P=L+ls(i.x,L,i.z,n)-.03,W=(.13+.17*H)*(.7+.55*D);s.set(P0(O),0,N0(O)),v(i.x,P,i.z,s.x,s.z,W,(.015+.014*H)*(t?1.4:1),W*(.25+.45*G),F>.55?c:h,G0(.42,Mh(W)*.62))}}let E=ai(a,r,A,f,o,"wall_grass"),g=E.geometry.index;return E.userData.lod={near:g,far:new Be(new g.array.constructor(0),1),on:"near"},E}var Th=`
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
`;var Ix=go.has("house"),Dh={front:4.24,rear:4.28};function zh(e,o,n,t,a,r,A){let f=u=>new o.Color(...u.map(d=>d/255)).convertSRGBToLinear(),m={uPlasterCenter:{value:new o.Vector3(...n.center)},uPlasterLit:{value:f(n.lit_srgb)},uFrontLit:{value:f(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:f(n.shade_srgb)},uRearShade:{value:f(n.rear_shade_srgb)},uPlasterMedian:{value:f(n.source_median_srgb)},uWearBounds:{value:new o.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:f([127,128,110])},uPlasterSun:t,uPlasterLive:A,uLimeTile:Sn.lime,uShMatrix:a.matrix,uShMap:a.map,uShSize:a.size,uShOn:a.on,uShLite:a.lite,uHwOpen:cn.rect,uHwOpenSpan:cn.span,uHwOpenNo:cn.no,uHwOpenKind:cn.kind};e.onBeforeCompile=u=>{Object.assign(u.uniforms,m),u.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+ji+Ki+ra+Yd+$a+Th+r.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+u.fragmentShader.replace("#include <opaque_fragment>",`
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

      ${jd}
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
      ${Ix?`{


        float far=smoothstep(30.,55.,max(1./gl_FragCoord.w,60.));


        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${Dh.rear},${Dh.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var Cx={z:.958,top:4.55},Sx={z:.99,top:4.538};function _h({v:e,tri:o,rod:n,grain:t,mark:a}){let r=Un[0],A=(r.x[0]+r.x[1])/2,f=9794382,m=7096885,u=5850422,d=12161886,i=(v,I,w,x,b)=>{o(v,I,w,b),o(v,w,x,b)};function s(v,I,w,x,b,E,g,l,y,B,C=!1){let S=z=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([T,R])=>{let D=T*b/2,M=R*E/2,_=v(I+D,w+M,x+z);return _.uv=C?[M+w,D+I+z,.8]:[D+I,M+w+z,.8],_}),Q=S(0),k=S(g);t(z=>z.uv),i(...k,l),i(...Q.slice().reverse(),y);for(let z=0;z<4;z++){let T=(z+1)%4;i(Q[z],Q[T],k[T],k[z],z===2?B:y)}t(null)}function h(v,I){let w=-6.91+.558*I,x=4.218,b=.683*I,E=(Q,k=0)=>{let z=.043-k;return[v(w-z,x+k,Q),v(w+z,x+k,Q),v(w+z,x+.144,Q),v(w-z,x+.144,Q)]},g=E(.01),l=E(.244),y=E(.25,.005);for(let Q of[0,1,3]){let k=(Q+1)%4;t(z=>[z.z+b,(Q?z.y:z.x)+.59*b,.8]),i(g[Q],g[k],l[k],l[Q],m),i(l[Q],l[k],y[k],y[Q],f)}let B=.33*Math.sin(I*2.64);t(Q=>{let k=Q.x-A-w,z=k/.038+B;return[b+1.6*k,.37*b+.87*(Q.y-x)-.016*z*z,.9]});let C=y[0],S=y[3];for(let Q=1;Q<=4;Q++){let k=y[0].clone().lerp(y[1],Q/4),z=y[3].clone().lerp(y[2],Q/4);i(C,k,z,S,f),C=k,S=z}t(null)}function c(){let v=(g,l,y)=>e(A+g,l,r.hinge[1]+y),w={x:A+-1.11,z:r.hinge[1]+.235,plate:a()};s(v,-1.11,1.58,.031,.094,.224,.052,u,4470061,d),w.arm=a(),n(v(-1.11,1.65,.054),v(-1.11,1.7,.235),.015,u),n(v(-1.11,1.7,.235),v(-1.11,1.636,.235),.012,d);let x=(g,l,y)=>v(-1.11+y*Math.cos(g*Math.PI/3),l,.235+y*Math.sin(g*Math.PI/3)),b=[[1.274,.005],[1.315,.083],[1.335,.094],[1.55,.115],[1.568,.141],[1.636,.034],[1.656,.023]];function E(g,l){for(let y=g;y<l;y++){let[B,C]=b[y],[S,Q]=b[y+1];for(let k=0;k<6;k++)i(x(k,B,C),x(k,S,Q),x(k+1,S,Q),x(k+1,B,C),[u,d,k%2?16764800:16770722,u,7823428,d][y])}}w.hood=a(),E(3,6),w.glass=a(),E(2,3),w.cage=a();for(let g=0;g<6;g++)n(x(g,1.33,.095),x(g,1.556,.122),.007,u);w.foot=a(),E(0,2),w.end=a();for(let g=0;g<23;g++)h(v,g);return p(e,Cx),w}function p(v,{z:I,top:w}){let x=-5.355,b=0;for(;x<8.285;){let E=Math.min(.36+.13*(.5+.5*Math.sin(b*2.39)),8.285-x),g=w+.006*Math.sin(b*1.73),l=.004*Math.sin(b*3.1+.6);s(v,x+E/2,(g+w-.08)/2,I-.03+l,E+.001,g-w+.08,.03,[10324588,10982517,9732452][b%3],8219731,11574396),x+=E,b++}s(v,1.465,w-.041,I-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:c,rear:()=>p((v,I,w)=>e(2.93-v,I,-7.025-w),Sx)}}function Lh(e){for(let o=0;o<e.count;o++){let n=e.getZ(o),t=e.getY(o),a=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;t>a&&t>4.3&&e.setY(o,a)}}var ar={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},As={v:.508,height:.056,run:.42};function Fh(e){let{position:o,uv:n}=e.attributes,t=e.index,a=new Set,r=new Set;for(let f=0;f<t.count;f+=3){let m=[t.getX(f),t.getX(f+1),t.getX(f+2)],u=m.every(d=>(o.getX(d)<-4.95||o.getX(d)>7.87)&&o.getY(d)>4.3&&n.getY(d)>.74&&n.getY(d)<.775);m.forEach(d=>(u?a:r).add(d))}let A=0;for(let f of a)if(!r.has(f)){let m=o.getX(f),u=o.getY(f),d=o.getZ(f),i=u+.8167*Math.abs(d+3.5125)-8.057,s=Math.min(1,Math.max(0,m<0?-4.98-m:m-7.91)/.4);n.setXY(f,d*As.run,As.v+As.height*Math.min(1,Math.max(0,s>.9?.5+i*3.2:s*.5))),A++}return{count:A,shared:a.size-A}}function Hh(e){let{position:o,uv:n}=e.attributes,t=e.index,a=s=>{let h=o.getX(s),c=o.getY(s),p=o.getZ(s);return(h<ar.x[0]||h>ar.x[1])&&c>ar.y[0]&&c<ar.y[1]&&p>ar.z[0]&&p<ar.z[1]},r=s=>o.getX(s)>7.89&&o.getY(s)>.004&&o.getY(s)<.09&&o.getZ(s)>-5.85&&o.getZ(s)<-4.57,A=s=>o.getX(s)>7.88&&o.getX(s)<7.915&&o.getZ(s)>.705&&o.getZ(s)<.74&&o.getY(s)>3.9&&o.getY(s)<4.74,f=new Set,m=new Set,u=0,d=0;for(let s=0;s<t.count;s+=3){let h=[t.getX(s),t.getX(s+1),t.getX(s+2)];if(h.every(r)){for(let p=1;p<3;p++)t.setX(s+p,h[0]);u++}if(h.every(A)){for(let p=1;p<3;p++)t.setX(s+p,h[0]);d++}let c=h.every(a)?f:m;h.forEach(p=>c.add(p))}let i=0;for(let s of f)if(!m.has(s)){let h=o.getX(s),c=o.getY(s),p=o.getZ(s);n.setXY(s,(h+p)*As.run,As.v+As.height*(c-ar.y[0])/(ar.y[1]-ar.y[0])),i++}return{count:i,shared:f.size-i,planks:u,ribbons:d}}function Nh(e,o,n,t,a,r=[]){let A=(g,l,y)=>new e.Vector3(g,l,y),f=[],m=[],u=[],d=[],i=null,s,h=null;function c(g,l,y,B){let C=new e.Color(B),S=f.length/3;h?.all&&h.push(S,S+1,S+2);for(let Q of[g,l,y]){Q.formNormal&&d.push([f.length/3,Q.formNormal]),f.push(Q.x,Q.y,Q.z);let k=Q.formTint||C;m.push(k.r,k.g,k.b),i?u.push(...i(Q)):u.push(0,0,0)}}function p(g,l,y,B){let C=l.clone().sub(g).normalize(),S=C.clone().cross(Math.abs(C.z)<.9?A(0,0,1):A(0,1,0)).normalize(),Q=C.clone().cross(S),k=z=>S.clone().multiplyScalar(y*Math.cos(z*Math.PI/3)).addScaledVector(Q,y*Math.sin(z*Math.PI/3));for(let z=0;z<6;z++){let T=k(z),R=k(z+1),D=g.clone().add(T),M=l.clone().add(T),_=g.clone().add(R),O=l.clone().add(R);c(D,_,M,B),c(_,O,M,B),c(l,M,O,B)}}function v(g,l){let y=new e.BufferGeometry;y.setAttribute("position",new e.Float32BufferAttribute(f,3)),y.setAttribute("color",new e.Float32BufferAttribute(m,3)),y.computeVertexNormals(),y.computeBoundingBox(),y.computeBoundingSphere();for(let[S,Q]of d)y.attributes.normal.setXYZ(S,Q.x,Q.y,Q.z);d.length=0;let B=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});if(g===a&&(y.setAttribute("mill",new e.Float32BufferAttribute(u,3)),B.customProgramCacheKey=()=>"painted-sills",B.onBeforeCompile=S=>{S.uniforms.uTimber=In(),S.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),S.fragmentShader=Cn+`varying vec3 vMill;
`+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          ${s?"if(vLantern.w<.5) ":""}diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)}),g!==a&&(B.userData.glints=!0),n(B),g===a&&s&&T0(B,s,!0),g!==a){let S=B.onBeforeCompile,Q=B.customProgramCacheKey.bind(B);B.onBeforeCompile=(k,z)=>{S(k,z),k.fragmentShader=k.fragmentShader.replace("#include <opaque_fragment>",`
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
          #include <opaque_fragment>`)},B.customProgramCacheKey=()=>Q()+"-lever-catch"}let C=new e.Mesh(y,B);return C.name=l,C.userData.doorHardware=g!==a,C.userData.houseWarp=!0,C.userData.keepPainted=!0,C.receiveShadow=!0,g.add(C),h&&(C.userData.broad=h),h=null,f.length=m.length=u.length=0,C}for(let[g,l]of[t,o].entries()){if(!l)continue;let y=Un[g],B=y.x[1]-y.x[0],C=y.y[1]-y.y[0];h=[];let S=(Q,k,z)=>A(y.x[0]+B*Q,y.y[1]-C*k,z);for(let Q of[!1,!0]){let O=function(G,L){let P,W=[];G.forEach(([ee,q,N,U,oe],ne)=>{let te=G[Math.max(0,ne-1)],J=G[Math.min(G.length-1,ne+1)],K=Math.atan2(te[0]-J[0],J[2]-te[2]),Y=A(J[0]-te[0],J[1]-te[1],k*(J[2]-te[2])),se=(J[3]-te[3])/Math.max(1e-4,Y.length());Y.normalize();let ie=[],re=Q?12947025:12883546;function fe(Ae){let we=Math.max(0,Math.cos(Ae-1.07));return new e.Color(re).multiplyScalar(oe*(.6+.31*Math.sin(Ae)+.66*we**16+.26*Math.cos(3*Ae+.5)**8))}for(let Ae=0;Ae<L;Ae++){let we=Ae*2*Math.PI/L,Ee=U*Math.cos(we),ve=U*Math.sin(we),Re=A(M.x+ee+Ee*Math.cos(K),M.y+q+ve,z+k*(N+Ee*Math.sin(K)));if(ne>=9){let be=A(Math.cos(we)*Math.cos(K),Math.sin(we),k*Math.cos(we)*Math.sin(K));Re.formNormal=be.addScaledVector(Y,-be.dot(Y)-se).normalize(),Re.formTint=fe(we)}ie.push(Re)}if(W.push([]),P)for(let Ae=0;Ae<L;Ae++){let we=f.length/3;ne===1&&(W[0][Ae]=we),W[ne][Ae]=we+1;let Ee=(Ae+1)%L,ve=ne>9?re:fe((Ae+.5)*2*Math.PI/L);U>0&&c(P[Ae],ie[Ae],ie[Ee],ve),c(P[Ae],ie[Ee],P[Ee],ve)}P=ie});let V=[1,9,13,15,17,20,G.length-1];for(let ee=1;ee<V.length;ee++)for(let q=0;q<L;q+=6){let N=W[V[ee-1]],U=W[V[ee]],oe=(q+6)%L;h.push(N[q],U[q],U[oe],N[q],U[oe],N[oe])}},k=Q?-y.side:y.side,z=Q?y.inner:y.hinge[1],T=(G,L,P)=>S(G,L,z+k*P),R=Q?9856308:10975296,D=Q?4599331:6899249,M=T(.823,.454,0),_=(G,L,P)=>{let[W,V]=[[-1,-.81],[-.68,-1],[.68,-1],[1,-.81],[1,.81],[.68,1],[-.68,1],[-1,.81]][G%8];return A(M.x+W*(.023-L),M.y+V*(.074-L)-.009,z+k*P)};h.all=!0;for(let G=0;G<8;G++){let L=_(G,0,.001),P=_(G+1,0,.001),W=_(G,.003,.005),V=_(G+1,.003,.005);c(L,P,W,R),c(W,P,V,G<3?D:R),c(W,V,T(.823,.454,.005),D)}h.all=!1,O([[0,0,0,.032,.32],[0,0,.006,.032,.37],[0,0,.009,.029,1.24],[0,0,.01,.026,.57],[0,0,.012,.025,1.15],[0,0,.014,.019,.68],[0,0,.017,.016,.45],[0,0,.021,.017,1.16],[0,0,.023,.013,.69],[0,0,.046,.012,.74],[-.003,0,.054,.012,.86],[-.009,.001,.061,.012,1],[-.018,.002,.064,.011,.87],[-.026,.003,.065,.013,1.22],[-.029,.003,.065,.013,.59],[-.034,.003,.065,.011,.86],[-.06,.001,.065,.012,1.08],[-.088,-.005,.065,.014,1],[-.106,-.007,.064,.014,.91],[-.117,-.006,.061,.013,.79],[-.124,-.004,.056,.011,1.1],[-.128,-.003,.05,.008,.79],[-.129,-.003,.046,0,.47]],24);for(let G of[.454-.052/C,.454+.069/C])p(T(.823,G,0),T(.823,G,.008),.005,R),p(T(.82,G-6e-4,.0082),T(.826,G+6e-4,.0082),72e-5,D);let F=.454+.044/C;p(T(.823,F,.005),T(.823,F,.006),.0058,2431252),c(T(.823,F,.006),T(.818,F+.007,.006),T(.828,F+.007,.006),2431252),h.all=!0;let H=[T(.5,.151,.009),T(.555,.198,.009),T(.5,.245,.009),T(.445,.198,.009)];for(let G=0;G<4;G++)p(H[G],H[(G+1)%4],.008,G<2?D:R);h.all=!1}h.all=!0;for(let Q of[.17,.83]){let k=(T,R,D)=>S(T,Q+R/C,y.hinge[1]+y.side*D),z=[[.011,-.034],[.083,-.034],[.235,-.014],[.253,-.024],[.284,0],[.253,.024],[.235,.014],[.083,.034],[.011,.034]];for(let T=0;T<z.length;T++){let R=z[T],D=z[(T+1)%z.length];c(k(.063,0,.017),k(...R,.014),k(...D,.014),T<4?6047028:5455405),c(k(...R,0),k(...D,0),k(...D,.014),3155234),c(k(...R,0),k(...D,.014),k(...R,.014),T<4?9729101:3155234)}h.all=!1;for(let T of[.061,.137,.25]){p(k(T,0,.014),k(T,0,.019),.011,5322530),p(k(T,0,.019),k(T,0,.023),.009,11700563),p(k(T,0,.023),k(T,0,.024),.0068,14858102);let R=.0028*Math.sin(38*T);p(k(T-.004,-R,.0241),k(T+.004,R,.0241),96e-5,5255716)}h.all=!0,p(k(.018,-.059,.016),k(.018,.059,.016),.015,4469796)}v(l,y.id+"_lever")}let I=g=>{let l=g.geometry.boundingBox;return l.max.x-l.min.x<l.max.z-l.min.z?"gable":l.min.z>-3.52?"front":"rear"},w=0;function x(g,l,y,{door:B,pair:C,wall:S,underEave:Q,sunk:k=0}){let z=l/2,T=y/2,R=B?.092:.066,D=[4601385,11045210,7760717,11835493,5589042];function M(H,G,L,P,W,V,ee,q=D){let N=W/2,U=Math.min(.011,N*.42),oe=[[-N,V],[-N,ee-U],[-N+U,ee],[N-U,ee],[N,ee-U],[N,V]],ne=++w*.381;function te(Y){return oe.map(([se,ie])=>{let re=H?g(G+se,L+Y,ie):g(G+Y,L+se,ie);return re.boardUV=[Y+ne,se+ie*.46+ne*.37,1],re})}let J=te((H?-1:1)*P/2),K=te((H?1:-1)*P/2);i=Y=>Y.boardUV;for(let Y=0;Y<5;Y++)c(J[Y],J[Y+1],K[Y],q[Y]),c(K[Y],J[Y+1],K[Y+1],q[Y]),Y>0&&Y<5&&(c(J[0],J[Y],J[Y+1],6047541),c(K[0],K[Y],K[Y+1],7559744));i=null}let _=[3615524,7821113,5325358,8874305,4272676],O=z+(B?.006:-.025),F=2*(O+R);for(let H of[-1,1]){let G=H*(O+R/2);M(!0,G,0,y,R,-.028,.053-k),M(!0,H*(O+.008),0,y,.016,.049,.067,_);for(let L of[T-.072,.082-T])p(g(G,L,.05),g(G,L,.058),.007,5193004)}if(Q)S==="front"?(M(!1,0,T+.028,F,.056,-.026,.065),w+=2,M(!1,0,T+.064,F+.056,.022,.008,.094,_)):(w+=3,M(!1,0,T+.069,F+.104,.022,.008,.118,_));else{if(M(!1,0,T+.031,F,.062,-.026,.064),M(!1,0,T+.069,F+.044,.018,-.019,.077,_),M(!1,0,T+.095,F+.106,.034,-.025,B?.16:.108),C&&M(!0,0,0,y,.082,-.012,.063),B||C)return;M(!1,0,T+.117,F+.119,.013,.008,.116,_)}for(let H of[-T*.685,T*.67]){let G=O-.011;p(g(G,H-.042,.071),g(G,H+.042,.071),.012,5784622),p(g(G,H+.028,.071),g(G,H+.043,.071),.013,12095838)}if(S==="front"){M(!1,0,-T-.026,F,.055,-.026,.053);return}M(!1,0,-T-.063,F-.071,.072,-.032,.054,_),M(!1,0,-T-.015,F+.102,.049,-.036,.157),M(!1,0,-T-.047,F+.067,.017,.021,.135,_);for(let H of[-1,1]){let G=H*(z-.053),L=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],P=ee=>L.map(([q,N])=>g(G+ee*.025,q-T,N)),W=P(-1),V=P(1);for(let ee=1;ee<W.length;ee++)c(W[ee-1],V[ee-1],W[ee],5323305),c(V[ee],V[ee-1],W[ee],6769974),ee>1&&(c(W[0],W[ee-1],W[ee],5654063),c(V[0],V[ee-1],V[ee],8480330))}}let b=_h({v:A,tri:c,rod:p,grain:g=>{i=g},mark:()=>f.length/3}),E={};for(let g of[...r].sort((l,y)=>I(l).localeCompare(I(y)))){let D=function(_,O,F,H,G){let L=F*.5,P=[[-H,-.003],[-H,G-.005],[-H*.65,G],[H*.65,G],[H,G-.005],[H,-.003]],W=P.map(([q,N])=>_?R(O+q,-L,N):R(-L,O+q,N)),V=P.map(([q,N])=>_?R(O+q,L,N):R(L,O+q,N)),ee=_?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let q=0;q<5;q++)c(W[q],W[q+1],V[q],ee[q]),c(V[q],W[q+1],V[q+1],ee[q])},l=I(g),y=E[l]??={start:f.length/3,count:0};if(!y.count&&(l==="front"&&t||l==="rear"&&o)){l==="front"?s=b.porch():b.rear();let _=Un[l==="front"?0:1];x((O,F,H)=>A((_.x[0]+_.x[1])/2+_.side*O,(_.y[0]+_.y[1])/2+F,_.hinge[1]+_.side*H),_.x[1]-_.x[0],_.y[1]-_.y[0],{door:!0,sunk:l==="rear"?.035:0})}let B=g.geometry.boundingBox,C=B.getCenter(A()),S=B.getSize(A()),Q=S.z>S.x,k=Q?A(Math.sign(C.x-1.47),0,0):A(0,0,Math.sign(C.z+3.52)),z=A(0,1,0).cross(k),T=Math.max(S.x,S.z),R=(_,O,F)=>C.clone().addScaledVector(z,_).addScaledVector(k,F).setY(C.y+O);p(R(-.038,.005,.036),R(.022,.005,.036),.009,6705206),p(R(.018,.005,.036),R(.03,.028,.04),.01,11962696),D(!0,0,.94*S.y,.016*T,.026),D(!1,0,.91*T,.009*S.y,.02);for(let _ of[-1,1])D(!0,_*.452*T,.94*S.y,.012*T,.022),D(!1,_*.462*S.y,.92*T,.008*S.y,.023);l==="rear"&&C.y<2.4&&C.x>3?C.x<4.666&&x((_,O,F)=>R(_-T*.5,O,F),2*T,S.y,{pair:!0}):x(R,T,S.y,{wall:l,underEave:!Q&&C.y>2.4}),y.count=f.length/3-y.start}f.length&&(v(a,"window_beads").userData.sashRanges=E)}var{sin:si,cos:O0,PI:nf,max:Ph,sqrt:Mx}=Math,W0=2*nf;function Oh(e){let o=[],n=e()*W0,t=(r,A,f)=>{let m=Mx(1-A*A);o.push([m*O0(r),A,m*si(r),f])};t(n,.9+.08*e(),.66+.16*e());let a=5+(e()<.5?1:0);for(let r=0;r<a;r++)t(n+(r+.55*(e()-.5))/a*W0,-.06+.3*e(),.74+.24*e());for(let r=0;r<3;r++)t(n+.6+(r+.7*(e()-.5))/3*W0,.48+.24*e(),.78+.15*e());return o}function Qx(e,o,n,t,a=12){let r=0,A=0,f=0;for(let[m,u,d,i]of e){let s=Ph(0,(m*o+u*n+d*t)/i);r+=s**a,s>A?(f=A,A=s):s>f&&(f=s)}return[r**(-1/a),Ph(0,1-(A-f)/A/.16)]}var Gh=-.42;function Wh(e,o,n,t,a,r){let A=(u,d,i)=>{let s=O0(d)*O0(u),h=si(d),c=O0(d)*si(u),[p,v]=Qx(e,s,h,c),I=1+.018*si(9*s+5*h+e[0][3]*40)*si(7*c-8*h+e[1][3]*50);a(s*p*I,h*p*I,c*p*I,v,i)};for(let u=0;u<n;u++)for(let d=0;d<o;d++)A((d+u%2*.5)/o*W0,Gh+(nf/2-Gh)*u/n,u);A(0,nf/2,n);for(let u=0;u+1<n;u++)for(let d=0;d<o;d++){let i=(d+1)%o,s=t+u*o;u%2?r.push(s+d,s+o+d,s+o+i,s+d,s+o+i,s+i):r.push(s+d,s+o+d,s+i,s+i,s+o+d,s+o+i)}let f=t+(n-1)*o,m=t+n*o;for(let u=0;u<o;u++)r.push(f+u,m,f+(u+1)%o)}var Uh=`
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
`;var{sin:rf,cos:af,PI:Rx,hypot:sf,abs:cf}=Math,U0=2*Rx,Dr=[10,-1],us={near:320,far:520,last:46,big:92},kx=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],qh=9;function Tx(e,o){if(kx.some(([a,r,A])=>sf(e-a,o-r)<A))return 0;let n=e-dt.centre[0],t=o-dt.centre[1];return cf(n*dt.axis[0]+t*dt.axis[1])<3.4&&cf(t*dt.axis[0]-n*dt.axis[1])<.95?0:1}function Vh(e,o,n=()=>!1,t=!1,a=null){let r=7610,A=()=>{r=r+1831565813|0;let g=Math.imul(r^r>>>15,1|r);return g=g+Math.imul(g^g>>>7,61|g)^g,((g^g>>>14)>>>0)/4294967296},f=[],m=[],u=[],d=[],i=[],s=[],h=(g,l)=>{let y=e(g,l);return y??null},c=0,p=0;function v(g,l,y,B,C=.72){let S=h(g,l),Q=A()*.24,k=.66+.22*A(),z=.62+.3*A(),T=(c*.618034+.21)%1,R=Oh(A);if(S===null||S<o-.34||S>o+.3||n(g,l,y)||!Tx(g,l)||s.some(([G,L,P])=>sf(g-G,l-L)<C*(y+P)))return!1;s.push([g,l,y]);let D=y>.16,M=D?t?22:36:t?10:14,_=D?t?9:14:t?4:6,O=af(B),F=rf(B),H=f.length/3;return Wh(R,M,_,H,(G,L,P,W)=>{let V=y*G,ee=y*k*P,q=g+O*V-F*ee,N=l+F*V+O*ee,U=S-.1*y+y*z*(L+Q*G*.5);f.push(q,U,N),m.push(y),u.push(T,W),d.push(U-(h(q,N)??S))},i),c++,D&&p++,!0}let I=g=>{let l=af(g),y=rf(g),B=12,C=12;for(;C<60;){let S=h(Dr[0]+l*C,Dr[1]+y*C);if(S===null||S<o)break;B=C,C+=.4}if(C>=60)return null;for(let S=0;S<9;S++){let Q=(B+C)/2,k=h(Dr[0]+l*Q,Dr[1]+y*Q);k!==null&&k>=o?B=Q:C=Q}return[Dr[0]+l*B,Dr[1]+y*B]},w=a?[-1,1].map(g=>Math.atan2(a.z+g*3.1-Dr[1],a.x+1.4-Dr[0])):[],x=g=>w.slice(0,2).some(l=>cf(Math.atan2(rf(g-l),af(g-l)))<.26);for(let g=0;g<qh;g++){let l=(g+.5+.62*(A()-.5))/qh*U0;(!a||!x(l))&&w.push(l)}for(let g of w){let l=I(g),y=I(g+.015);if(!l||!y)continue;let B=sf(y[0]-l[0],y[1]-l[1])||1,C=[(y[0]-l[0])/B,(y[1]-l[1])/B],S=[C[1],-C[0]],Q=Math.atan2(C[1],C[0]),k=(R,D)=>[l[0]+C[0]*R+S[0]*D,l[1]+C[1]*R+S[1]*D],z=.46+.34*A(),T=A()<.5?-1:1;if(v(...k(0,.1+.16*A()),z,Q+.7*(A()-.5))){v(...k(T*z*(1.12+.2*A()),.02+.3*A()),z*(.5+.16*A()),Q+1.2*(A()-.5)),A()<.7&&v(...k(-T*z*(1.18+.25*A()),.28+.25*A()),z*(.3+.16*A()),A()*U0),A()<.55&&v(...k(T*z*(1.9+.3*A()),.3+.35*A()),z*(.24+.12*A()),A()*U0);for(let R=0,D=t?2:4;R<D;R++)v(...k((A()-.5)*z*3.4,.3+z*(.5+.7*A())),.045+.07*A(),A()*U0,.95)}}let b=new et;for(let[g,l,y]of[["position",f,3],["girth",m,1],["worn",u,2],["foot",d,1]])b.setAttribute(g,new Ye(l,y));b.setIndex(i),b.computeVertexNormals();let E=new Qe(b,new St);return E.name="shore_stones",E.userData.stones=c,E.userData.boulders=p,E.userData.lain=s,Dx(E.material,o),E}function Dx(e,o){e.customProgramCacheKey=()=>"crag-v761",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth, foot; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal;
      { float away = distance(position, cameraPosition), last = mix(${(us.far/us.last).toFixed(2)}, ${(us.far/us.big).toFixed(2)}, smoothstep(.16, .30, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${us.near}., ${us.far}., away * max(1. / girth, last)); }`),n.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+F0+Uh+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = cragPaint(vCragAt, normalize(vCragN), vCrag.xyz, vCragAt.y - (${o.toFixed(4)}), vCrag.w);`)}}function Kh(e,o){let n=e.index,t=e.attributes.position;if(!n)return 0;let a=new Map,r=[],A=new Int32Array(t.count);for(let x=0;x<t.count;x++){let b=[t.getX(x),t.getY(x),t.getZ(x)],E=b.map(g=>Math.round(g*1e4)).join();a.has(E)||(a.set(E,r.length),r.push(b)),A[x]=a.get(E)}let f=r.length,m=(x,b)=>x<b?x*f+b:b*f+x,u=new Map;for(let x=0;x<n.count;x+=3)for(let b=0;b<3;b++){let E=A[n.getX(x+b)],g=A[n.getX(x+(b+1)%3)];E!==g&&u.set(m(E,g),(u.get(m(E,g))||0)+1)}let d=[...u].filter(([,x])=>x===1).map(([x])=>[Math.floor(x/f),x%f]),i=[...new Set(d.flat())],s=new Map;for(let[x,b]of d){let E=r[x],g=r[b].map((B,C)=>B-E[C]),l=Math.hypot(...g);if(l<2*.004)continue;let y=[];for(let B of i){let C=[r[B][0]-E[0],r[B][1]-E[1],r[B][2]-E[2]],S=(C[0]*g[0]+C[1]*g[1]+C[2]*g[2])/l/l;S*l<.004||(1-S)*l<.004||Math.hypot(C[0]-S*g[0],C[1]-S*g[1],C[2]-S*g[2])<.001&&y.push(B)}y.length&&s.set(m(x,b),y)}if(!s.size)return 0;let h=[],c=[...A],p=[],v=x=>r[c[x]],I=x=>{for(let b=0;b<3;b++){let E=x[b],g=x[(b+1)%3],l=x[(b+2)%3],y=v(E),B=v(g),C=s.get(m(c[E],c[g]))||s.get(x.cut?.[b]);if(!C)continue;let S=B.map((F,H)=>F-y[H]),Q=S[0]**2+S[1]**2+S[2]**2,k=F=>((r[F][0]-y[0])*S[0]+(r[F][1]-y[1])*S[1]+(r[F][2]-y[2])*S[2])/Q,z=C.map(F=>[k(F),F]).filter(([F])=>F>1e-4&&F<1-1e-4).sort((F,H)=>F[0]-H[0]);if(!z.length)continue;let[T,R]=z[z.length>>1],D=t.count+h.length,M=x.cut?.[b]??m(c[E],c[g]);h.push([E,g,T]),c.push(R);let _=[E,D,l],O=[D,g,l];_.cut=[M,void 0,x.cut?.[(b+2)%3]],O.cut=[M,x.cut?.[(b+1)%3],void 0],I(_),I(O);return}p.push(x[0],x[1],x[2])};for(let x=0;x<n.count;x+=3)I([n.getX(x),n.getX(x+1),n.getX(x+2)]);let w=t.count+h.length;for(let[x,b]of Object.entries(e.attributes)){let E=b.itemSize,g=new o(new b.array.constructor(w*E),E,b.normalized);for(let l=0;l<t.count;l++)for(let y=0;y<E;y++)g.setComponent(l,y,b.getComponent(l,y));h.forEach(([l,y,B],C)=>{let S=t.count+C;for(let Q=0;Q<E;Q++)g.setComponent(S,Q,x==="position"?r[c[S]][Q]:g.getComponent(l,Q)*(1-B)+g.getComponent(y,Q)*B)}),e.setAttribute(x,g)}return e.setIndex(new o(new(w>65535?Uint32Array:Uint16Array)(p),1)),h.length}function Yh(e){let o=e.index,n=e.attributes.position;if(!o)return 0;let t=new Map,a=Int32Array.from({length:n.count},(d,i)=>i),r=d=>{for(;a[d]!==d;)d=a[d]=a[a[d]];return d};for(let d=0;d<n.count;d++){let i=[n.getX(d),n.getY(d),n.getZ(d)].map(s=>Math.round(s*1e3)).join();t.has(i)?a[r(d)]=r(t.get(i)):t.set(i,d)}for(let d=0;d<o.count;d+=3){let i=r(o.getX(d));a[r(o.getX(d+1))]=i,a[r(o.getX(d+2))]=i}let A=new Map;for(let d=0;d<o.count;d+=3){let i=r(o.getX(d)),s=A.get(i)||A.set(i,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(i);s.n++;for(let h=0;h<3;h++){let c=o.getX(d+h);[n.getX(c),n.getY(c),n.getZ(c)].forEach((p,v)=>{s.lo[v]=Math.min(s.lo[v],p),s.hi[v]=Math.max(s.hi[v],p)})}}let f=d=>{let i=A.get(d),[s,h,c]=i.hi.map((p,v)=>p-i.lo[v]);return i.n<=24&&s<.4&&c<.4&&s>.1&&c>.1&&h>4},m=[];for(let d=0;d<o.count;d+=3)f(r(o.getX(d)))||m.push(o.getX(d),o.getX(d+1),o.getX(d+2));let u=(o.count-m.length)/3;return u&&e.setIndex(new o.constructor(new o.array.constructor(m),1)),u}var jh={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var lf={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var q0={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var zr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var me={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var V0=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Jh=[],Xh=e=>{Jh.push(e)},Zt=e=>{for(let o of Jh)o(e);V0&&window.parent.postMessage({isola:"v1",...e},location.origin)},Nx={opening:!1};function $h(e,o,n){return new Promise(t=>{let a=null,r=!1,A=()=>{clearTimeout(f),removeEventListener("message",m),t(a)},f=setTimeout(()=>{r||A()},2500);function m(u){u.origin!==location.origin||!u.data||(u.data.isola==="ack"?(r=!0,Nx.opening=!!u.data.opening):u.data.isola==="go"&&(u.data.world instanceof Blob&&(a=u.data.world),A()))}addEventListener("message",m),Zt({type:"hello",glb:e,build:o,bytes:n})})}function Zh(e){let o=e.geometry,{position:n,uv:t}=o.attributes;if(t?.count!==288||n.count!==t.count)return null;let a=Array.from({length:32},()=>new Z),r=new Uint8Array(32),A=new Z,f=new Be(new Float32Array(t.count*3),3);for(let c=0;c<t.count;c++){let p=Math.round(31*t.getX(c));if(p<0||p>31)return null;t.getY(c)<.99&&(a[p].add(A.fromBufferAttribute(n,c).applyMatrix4(e.matrixWorld)),r[p]++)}if(r.some(c=>c!==8))return null;let m=new Z(.006,0,.06),u=new Float32Array(32),d=new Z,i=0,s=0,h=0;for(let c=0;c<a.length;c++){let p=Math.max(0,(c-2)/29),v=4*p*(1-p);a[c].multiplyScalar(1/r[c]).addScaledVector(m,Ct.smoothstep(p,.9,1)),c&&(A.subVectors(a[c],a[c-1]),u[c]=u[c-1]+A.length(),A.normalize(),d.addScaledVector(A,p-s),i+=A.y*(v-h)),s=p,h=v}if(Math.abs(i)<.01)return null;for(let c=0;c<t.count;c++){let p=Math.round(31*t.getX(c));f.setXYZ(c,Math.max(0,(p-2)/29),u[p],t.getY(c))}return o.setAttribute("cord",f),{eye:a[2],sag:d.divideScalar(i),tie:m}}var em=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,tm=`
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
`;var{sin:ds,cos:K0,PI:ii,abs:Jo,min:eo,max:Lt,hypot:ci,floor:Af,sign:Px}=Math,gt=(e,o,n)=>new Z(e,o,n),om={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},Gx=1,Ox=2,nm=3,Wx=4,rm=5,Ux=6,am=7,sm=8,im=9,cm=10,qx=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],Vx={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},hs=e=>e<=0?0:e>=12?13:e+.5,Kx=[-1,...Array.from({length:11},(e,o)=>(o-5)*.19),1],lm=(e,o,n,t,a)=>o+.5*a*(n-e+a*(2*e-5*o+4*n-t+a*(3*(o-n)+t-e))),fi=(e,o)=>{if(e<0){let t=fi(0,o),a=fi(1,o);return t.map((r,A)=>2*r-a[A])}if(e>12){let t=fi(12,o),a=fi(11,o);return t.map((r,A)=>2*r-a[A])}if(e===0||e===12){let t=Vx[e?1:-1][o];return[t[0],.0175,t[1]]}let n=qx[Jo(e-6)][o];return[Kx[e],n[0],n[1]]},Yx=Array.from({length:7},(e,o)=>Array.from({length:15},(n,t)=>fi(t-1,o))),fn=(e,o)=>{let n=eo(12.99999,Lt(0,o*13)),t=eo(11,Lt(0,n<1.5?0:Af(n-.5))),a=hs(t),r=hs(t+1),A=r-a,f=(n-a)/A,m=Yx[e],u=(d,i)=>{let s=d?hs(d)-hs(d-1):1.5,h=d<12?hs(d+1)-hs(d):1.5,c=(m[d+1][i]-m[d][i])/s,p=(m[d+2][i]-m[d+1][i])/h;return(c*h+p*s)/(s+h)};return[0,1,2].map(d=>{let i=m[t+1][d],s=m[t+2][d],h=u(t,d)*A,c=u(t+1,d)*A,p=f*f,v=p*f;return(2*v-3*p+1)*i+(v-2*p+f)*h+(3*p-2*v)*s+(v-p)*c})},jx=(e,o)=>e<0?fn(0,o).map((n,t)=>2*n-fn(1,o)[t]):e>6?fn(6,o).map((n,t)=>2*n-fn(5,o)[t]):fn(e,o),sr=(e,o)=>{let n=eo(5,Af(o)),t=o-n,a=[-1,0,1,2].map(r=>jx(n+r,e));return[0,1,2].map(r=>lm(a[0][r],a[1][r],a[2][r],a[3][r],t))},Ai=(e,o)=>{let t=sr(Lt(0,e-.004),o),a=sr(eo(1,e+.004),o),r=sr(e,Lt(0,o-.05)),A=sr(e,eo(6,o+.05)),f=gt(a[0]-t[0],a[2]-t[2],a[1]-t[1]);return gt(A[0]-r[0],A[2]-r[2],A[1]-r[1]).cross(f).normalize().multiplyScalar(-1)},ff=e=>{let o=0,n=1;for(let t=0;t<24;t++){let a=(o+n)/2;fn(4,a)[0]<e?o=a:n=a}return(o+n)/2},la=.027,Y0=(e,o,n=la)=>{let t=sr(e,o),a=Ai(e,o);return gt(t[0]-a.x*n,t[2]-a.y*n,Lt(.004,t[1]-a.z*n))},li=e=>{let o=0,n=1;for(let t=0;t<24;t++){let a=(o+n)/2;fn(6,a)[0]<e?o=a:n=a}return fn(6,(o+n)/2)},ko={x:.48,w:.05,y:.058,t:.0175};function fm(e=!1){let{put:o,index:n,mesh:t}=Ra(gt(1,1,1),e,900),[a,r]=om.c,[A,f]=om.axis,m=(w,x)=>x?gt(w.x*A-w.z*f,w.y,w.x*f+w.z*A):gt(a+w.x*A-w.z*f,.02+w.y,r+w.x*f+w.z*A),u=(w,x,b,E,g)=>g?n.push(w,b,x,w,E,b):n.push(w,x,b,w,b,E),d=(w,x)=>w*20+x,i=(w,x,b=0)=>{let E=Lt(0,eo(1,(li(Lt(-1.2,eo(1.2,w)))[2]-x)/.2)),g=x<ko.y-.01?.3*Lt(0,1-Lt(0,Jo(Jo(w)-ko.x)-ko.w)/.07):0,l=.26*Lt(0,eo(1,(Jo(w)-.8)/.25));return Lt(.25,1-.38*E-g-l*(.4+.6*E))},s=e?26:46,h=.0062;for(let w of[1,-1])for(let x=0;x<6;x++)for(let b of[0,1]){let E=e?[0,.5,1]:[0,.33,.67,1],g=[],l=b?[...E.map(y=>[y,-la-h*.8*(1-y),0]),[1,-la-h*.8,1]]:[[0,-.001,1],[0,h-.0014,1],...E.map(y=>[y+(y?0:.02),h*(1-y),0])];for(let[y,B,C]of l){let S=[];for(let Q=0;Q<=s;Q++){let k=Q/s,z=k,T=eo(6,x+y),R=sr(z,T),D=Ai(z,T),M=eo(1,eo(z,1-z)*14),_=b?B:B*M,O=gt(R[0]+D.x*_,R[2]+D.y*_,Lt(b?.003:0,R[1]+D.z*_)),F=gt(0,1,0).addScaledVector(D,-D.y).normalize(),H=b?C?F.clone():D.clone().multiplyScalar(-1):C?F.clone().multiplyScalar(-1).addScaledVector(D,.35):D.clone();H.normalize(),O.z*=w,H.z*=w;let G=R[0],L=(y-.5)*2,P=ci(...fn(x+1,z).map((W,V)=>W-fn(x,z)[V]))/2;S.push(o(m(O),m(H,1),[G,L*P,C?1:0,d(b?Ox:Gx,x+(w<0?6:0))],[P,1,1.2,b?i(G,R[2])*(C?.62:1):C?.5:1]))}g.push(S)}for(let y=0;y+1<g.length;y++){if(!b&&y===1)continue;let B=b&&y===g.length-2?w>0:w>0!=!!b;for(let C=0;C<s;C++)u(g[y][C],g[y+1][C],g[y+1][C+1],g[y][C+1],B)}}function c(w,x,b,E,g,{r:l=.004,caps:y=[1,1],shade:B=()=>1,h:C=null}={}){let S=e?1:2,Q=4*(S+1),k=[],z=[];for(let O=0;O<=x;O++)z.push(b(O/x));let T=0,R=z.map(([O,F],H)=>{let G=z[Lt(0,H-1)][0],L=z[eo(x,H+1)][0],P=L.clone().sub(G).normalize(),W=F.clone().addScaledVector(P,-F.dot(P)).normalize();return[O,P,W,P.clone().cross(W)]}),D=z.reduce((O,F,H)=>O+(H?F[0].distanceTo(z[H-1][0]):0),0),M=(O,F)=>{let[H,G,L,P]=R[O],[W,V]=C?C(O/x):[E,g],ee=[],q=eo(l,W*.8,V*.8),N=F?q*.45:0;for(let U=0;U<4;U++)for(let oe=0;oe<=S;oe++){let ne=(U+oe/S)*ii/2,te=[1,-1,-1,1][U],J=[1,1,-1,-1][U],K=K0(ne),Y=ds(ne),se=te*(W-q-N)+K*q,ie=J*(V-q-N)+Y*q,re=H.clone().addScaledVector(L,se).addScaledVector(P,ie),fe=L.clone().multiplyScalar(K).addScaledVector(P,Y).addScaledVector(G,F*.8).normalize();ee.push(o(m(re),m(fe,1),[T-D/2,se,ie,w],[W,V,D/2,B(re,fe)]))}return ee},_=eo(.0035,D/x*.3);for(let O=0;O<=x;O++)if(O&&(T+=z[O][0].distanceTo(z[O-1][0])),O===0&&y[0])k.push(M(0,-1)),R[0][0]=R[0][0].clone().addScaledVector(R[0][1],_),k.push(M(0,0));else if(O===x&&y[1]){let F=R[x][0].clone();R[x][0]=F.clone().addScaledVector(R[x][1],-_),k.push(M(x,0)),R[x][0]=F,k.push(M(x,1))}else k.push(M(O,0));for(let O=0;O+1<k.length;O++)for(let F=0;F<Q;F++)u(k[O][F],k[O][(F+1)%Q],k[O+1][(F+1)%Q],k[O+1][F]);for(let O of[0,1])if(y[O]){let F=k[O?k.length-1:0],[H,G]=R[O?x:0],L=G.clone().multiplyScalar(O?1:-1),P=o(m(H),m(L,1),[(O?1:-1)*D/2,0,0,w],[E,g,D/2,B(H,L)]);for(let W=0;W<Q;W++)O?n.push(P,F[W],F[(W+1)%Q]):n.push(P,F[(W+1)%Q],F[W])}}let p=gt(0,0,1),v=gt(0,1,0);{let w=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],x=w.length-1,b=l=>{let y=eo(x-1e-6,l*x),B=Af(y),C=y-B,S=k=>w[Lt(0,eo(x,k))];return[0,1].map(k=>lm(S(B-1)[k],S(B)[k],S(B+1)[k],S(B+2)[k],C))},E=l=>.026+.012*Lt(0,eo(1,(Jo(l)-.8)/.3)),g=l=>{let y=b(Lt(0,l-.01)),B=b(eo(1,l+.01)),C=ci(B[0]-y[0],B[1]-y[1]);return[-(B[1]-y[1])/C,(B[0]-y[0])/C]};c(d(am,0),e?40:70,l=>{let y=b(l),B=g(l),C=E(y[0]);return[gt(y[0]+B[0]*C,y[1]+B[1]*C,0),p]},.0175,.03,{r:.006,h:l=>[.0175+.002*Lt(0,Jo(l-.5)*2-.93)/.07,E(b(l)[0])]});for(let l of[1,-1])c(d(am,l>0?1:2),9,y=>{let B=l>0?1:0,C=y*5.9+.05,S=sr(B,C);return[gt(S[0]-l*(.04-.006*y),S[2]+.012*(1-y),0),p]},.023,.016,{r:.004,shade:y=>i(y.x,y.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((w,x)=>{let b=ff(w);c(d(nm,x),e?18:30,E=>{let g=E*2-1,l=Jo(g)*5.88,y=Y0(b,l,la+.0085);if(l<.9){let B=Y0(b,.9,la+.0085);y.y=Lt(y.y,B.y)}return y.z*=Px(g)||1,Jo(g)<.02&&(y.z=0),[y,gt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:E=>i(E.x,E.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([w,x],b)=>{let E=g=>-.0585+.078*g*g+.002*ds(b*2.1);c(d(Wx,b),e?6:12,g=>{let l=(g*2-1)*x;return[gt(l+.008*ds(b*3),E(l),w*(1-.1*(l/x)**2)),p]},.048,.0065,{r:.0035,shade:(g,l)=>i(g.x,g.y+.03)*(l.y<-.3?.5:1)*(1-.22*Lt(0,(Jo(g.z)-.2)/.06))})});for(let w of[1,-1])c(d(nm,w>0?10:11),e?10:18,x=>{let b=(x*2-1)*.74,E=ff(b),g=3,l=6;for(let B=0;B<18;B++){let C=(g+l)/2;sr(E,C)[2]<.029?g=C:l=C}let y=Y0(E,g,la+.021);return y.y=.029,y.z*=w,[y,v]},.0125,.0065,{r:.003,shade:x=>i(x.x,x.y)});for(let w of[1,-1]){let x=ff(w*ko.x),b=4,E=6;for(let l=0;l<18;l++){let y=(b+E)/2;sr(x,y)[2]<ko.y?b=y:E=y}let g=Y0(x,b,la+.004).z;c(d(sm,w>0?1:0),12,l=>[gt(w*ko.x,ko.y+.003*K0((l-.5)*ii),(l*2-1)*g),gt(1,0,0)],ko.w,ko.t,{r:.006,shade:(l,y)=>(y.y<-.3?.42:1)*(1-.34*Lt(0,(Jo(l.z)-.28)/.13))});for(let l of[1,-1]){let y=li(w*ko.x);c(d(sm,2+(w>0?2:0)+(l>0?1:0)),6,B=>{let C=B*ii/2,S=y[2]-ko.y-.012;return[gt(w*ko.x,ko.y+ko.t+.004+S*(1-K0(C))*.92,l*(g-.004-.07*(1-ds(C))+.01*B)),gt(1,0,0)]},.0095,.009,{r:.003,h:B=>[.0095,.007+.009*ds(B*ii)],shade:()=>.86})}}for(let w of[1,-1]){let x=(b,E,g)=>{let l=b,y=fn(6,l),B=Ai(l,5.9),C=ci(B.x,B.z)||1,S=gt(B.x/C,0,B.z/C);return gt(y[0]+S.x*E,y[2]+g,Lt(.012,y[1]+S.z*E)*w)};c(d(rm,w>0?0:1),e?30:54,b=>{let E=Ai(b,5.9),g=ci(E.x,E.z)||1;return[x(b,-.0145,.0275),gt(E.x/g,.12,w*E.z/g)]},.0295,.0265,{r:.007,shade:(b,E)=>{let g=E.z*w<-.3;return E.y<-.4?.5:g?.74:1}}),c(d(Ux,w>0?0:1),e?30:54,b=>{let E=Ai(b,5.8),g=ci(E.x,E.z)||1;return[x(b,.0065,-.0165),gt(0,1,0).addScaledVector(gt(E.x/g,0,w*E.z/g),-.12)]},.0125,.0085,{r:.006,shade:(b,E)=>E.y<-.4?.72:1})}for(let[w,x,b]of[[1,.945,1.225],[-1,.93,1.262]]){let E=e?5:9,g=e?4:8,l=C=>Lt(.003,li(w*C)[1]-.03),y=(C,S)=>li(w*C)[2]+.03+.008*(1-S*S),B=[];for(let C=0;C<=E;C++){let S=x+(b-x)*C/E,Q=[];for(let k=0;k<=g;k++){let z=k/g*2-1,T=C===0?.035*(1-z*z):.035*(1-z*z)*(1-C/E)**2;Q.push(o(m(gt(w*(S+T),y(S,z),z*l(S))),m(gt(0,1,.06*z).normalize(),1),[w*(S+T),z*l(S),0,d(im,w>0?0:1)],[l(S),1,1.3,1-.3*Lt(0,Jo(z)-.72)/.28]))}B.push(Q)}for(let C=0;C<E;C++)for(let S=0;S<g;S++)u(B[C][S],B[C][S+1],B[C+1][S+1],B[C+1][S],w<0);c(d(im,w>0?2:3),e?6:12,C=>{let S=C*2-1;return[gt(w*(x+.035*(1-S*S)),y(x,S)-.01,S*(l(x)+.006)),v]},.0125,.007,{r:.004,shade:(C,S)=>S.y<-.3?.5:.95})}for(let w of[1,-1]){let b=li(.15),E=b[2]+.054,g=w*(b[1]-.016);c(d(rm,w>0?2:3),4,y=>[gt(.15+(y-.5)*.17,E+.0045,g),p],.023,.0085,{r:.005});let l=y=>{let B=(y-.5)*1.36*ii;return gt(.15+.024*ds(B)*(1+.1*Jo(y-.5)*2),E+.052-.03*K0(B),g)};c(d(cm,0),e?9:16,y=>[l(y),p],.0052,.0046,{r:.0044}),c(d(cm,1),2,y=>[gt(.15,E+.008+.016*y,g),p],.0064,.0064,{r:.006})}return t()}var Am=`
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
`;var vt={c:{value:new Z(0,.02,0)},axis:{value:new Te(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function um(e,o={value:.02}){vt.level=o,e.then(n=>{vt.c.value.set(n.center[0],.02,n.center[1]);let t=0,a=[1,0];for(let r of n.polygon)for(let A of n.polygon){let f=A[0]-r[0],m=A[1]-r[1],u=f*f+m*m;u>t&&(t=u,a=[f,m])}vt.axis.value.set(a[0],a[1]).normalize(),vt.ready=!0}).catch(()=>{})}var ms=e=>2*Math.PI/e;function dm(e,o=vt.level.value){vt.heave.value=o-.02+.02*Math.sin(e*ms(4.3))+.008*Math.sin(e*ms(3.1)+1.3),vt.roll.value=.021*Math.sin(e*ms(4.7)+.7)+.009*Math.sin(e*ms(3.3)),vt.pitch.value=.012*Math.sin(e*ms(3.9)+2)+.005*Math.sin(e*ms(5)+.4)}function hm(e,o,n){o.updateWorldMatrix(!0,!1);let t=n&&Zh(o),a={value:o.matrixWorld.clone().invert()},r=e.onBeforeCompile;e.onBeforeCompile=A=>{r&&r.call(e,A),Object.assign(A.uniforms,{uBoatC:vt.c,uBoatAxis:vt.axis,uBoatHeave:vt.heave,uBoatRoll:vt.roll,uBoatPitch:vt.pitch,uBoatInv:a}),t&&Object.assign(A.uniforms,{uEye:{value:t.eye},uSag:{value:t.sag},uTie:{value:t.tie}}),n||(A.uniforms.uBoatSea=vt.level);let f=t?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";A.vertexShader=f+(t?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${t?em:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),A.fragmentShader=f+(n?"":ka+Am)+A.fragmentShader.replace("#include <opaque_fragment>",(t?tm:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-"+(t?"mooring":n?"rope":"hull-v482")}var{sin:ir,cos:j0,PI:Jx,abs:ui,min:mm,max:pm}=Math,Ln=(e,o,n)=>new Z(e,o,n),uf=Jx*2,lr={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Fn={t:.335,w:.083,y:[.118,.283]},cr={t:.372,w:.078,y:[.34,.418]},_r={r:.086,top:.876,foot:-1.25},fa={r:.097,top:.868,tie:.735},df={s:.092,t:.052,foot:-1.15},Go={s:.128,w:.04,y:[.04,.116],t:.7},gm=200,hf=150,mf=100,Xx=()=>{let e=[],[o,n]=lr.s,t=29,a=o,r=Array.from({length:t},(m,u)=>.15+.062*br(u+3)),A=Array.from({length:t-1},(m,u)=>.007+.01*br(u+71)),f=(n-o-A.reduce((m,u)=>m+u,0))/r.reduce((m,u)=>m+u,0);return r.forEach((m,u)=>{e.push({s:a+m*f/2,w:m*f/2,k:u}),a+=m*f+(A[u]||0)}),e};function vm(e=!1){let{piece:o,bolt:n,put:t,index:a,mesh:r}=Ra(Ln(1,1,1),e,gm),[A,f]=dt.centre,[m,u]=dt.axis,d=Ln(m,0,u),i=Ln(-u,0,m),s=Ln(0,1,0),h=(x,b,E)=>Ln(A+m*x-u*b,E,f+u*x+m*b),c=1;for(let x of[-1,1])o(c++,h(lr.s[0]+.035,x*Fn.t,(Fn.y[0]+Fn.y[1])/2),h(lr.s[1]-.04,x*Fn.t,(Fn.y[0]+Fn.y[1])/2),s,(Fn.y[1]-Fn.y[0])/2,Fn.w,{rows:14,r:.012,dark:(b,E)=>b>.02?.62:E*x>0?.8:.92});c=10;for(let{s:x,w:b,k:E}of Xx()){let g=B=>br(E*7+B)-.5,l=lr.top-lr.thick/2+.004*g(1),y=lr.t;o(c++,h(x+.006*g(2),-y+.02*g(3),l+.003*g(4)),h(x-.006*g(2),y+.02*g(5),l-.003*g(4)),d,b,lr.thick/2,{rows:9,r:.009,dark:(B,C,S,Q)=>ui(S)>y-.014?.5:(ui(Q)>.5?.5:1)*(C>0?.55:1)*(1-.3*pm(0,mm(1,(ui(S)-.25)/.05)))})}c=50;for(let x of[-1,1]){let b=x<0?.42:-.36,E=(cr.y[0]+cr.y[1])/2;for(let[g,l]of[[lr.s[0]-.012,b-.004],[b+.004,lr.s[1]+.012]]){let y=br(c*3)-.5;o(c++,h(g,x*cr.t+.006*y,E),h(l,x*cr.t-.006*y,E+.003*y),i,cr.w,(cr.y[1]-cr.y[0])/2,{rows:16,r:.013,dark:(C,S)=>S>.01?.66:1});let B=Math.round((l-g)/.85);for(let C=0;C<B;C++)n(h(g+(l-g)*(C+.5)/B+.05*(br(c*5+C)-.5),x*cr.t,cr.y[1]-6e-4),s,c*9+C-450)}}c=60;for(let x of[-1,1])for(let b of[-1,1])o(c++,h(x*dt.end[0],b*dt.end[1],df.foot),h(x*dt.end[0],b*dt.end[1],Fn.y[0]+.004),d,df.s,df.t,{rows:6,r:.012,dark:(E,g,l)=>l>.52?.62:1});for(let x of[-1,1])o(c++,h(x*Go.s,-Go.t-.012*x,(Go.y[0]+Go.y[1])/2),h(x*Go.s,Go.t-.01*x,(Go.y[0]+Go.y[1])/2),d,Go.w,(Go.y[1]-Go.y[0])/2,{rows:9,r:.01,dark:(b,E,g)=>ui(g)<.44?.52:1});let p=60;for(let x of[-1,1])for(let b of[-1,1])n(h(x*(Go.s+Go.w-4e-4),b*dt.middle,.078),d.clone().multiplyScalar(x),p++);c=mf;let v=[[.01,-.006],[-.008,.01]];[-1,1].forEach((x,b)=>o(c++,h(0,x*dt.middle,_r.foot),h(v[b][0],x*dt.middle+v[b][1],_r.top-.02*b),d,_r.r,_r.r,{round:!0,taper:.045,rows:14,r:.014,dark:(E,g,l)=>{let y=(_r.foot+_r.top)/2+l;return y<.42&&y>.1&&g*x<0?.74:1}}));let[I,w]=dt.mooring;o(c++,h(I,w,_r.foot),h(I-.004,w+.006,fa.top),d,fa.r,fa.r,{round:!0,taper:.03,rows:14,r:.016,dark:(x,b,E)=>{let g=(_r.foot+fa.top)/2+E;return ui(g-fa.tie+.03)<.075?.66:1}});{let b=e?40:76,E=e?5:8,g=fa.r*.985+.0135*.82,l=2.62,y=Math.atan2(.48-w,2.645-I),B=[],C=0,S=null,Q=null;for(let T=0;T<=b;T++){let R=T/b,D=y-R*l*uf,M=Ln(I+j0(D)*(g+.004*ir(R*40)),w+ir(D)*(g+.004*ir(R*40)),fa.tie-.003-R*l*.0135*1.92+.004*ir(D*2+1));B.push(M)}{let T=B[b],R=y-l*uf,D=Ln(j0(R),ir(R),0),M=Ln(ir(R),-j0(R),0);for(let _=1;_<=10;_++){let O=_/10;B.push(T.clone().addScaledVector(D,.016*ir(O*2.4)).addScaledVector(M,.04*ir(O*1.6)).add(Ln(0,0,-.19*O*(.45+.55*O))))}}let k=[];B.forEach((T,R)=>{let D=h(T.x,T.y,T.z),M=B[mm(R+1,B.length-1)],_=B[pm(R-1,0)],O=h(M.x,M.y,M.z).sub(h(_.x,_.y,_.z)).normalize(),F=Ln(0,0,0);Q=(Q||s.clone()).addScaledVector(O,-(Q||s).dot(O)).normalize(),F.crossVectors(O,Q),S&&(C+=D.distanceTo(S)),S=D;let H=R===B.length-1,G=R>B.length-3?1.22:1;for(let L=0;L<E;L++){let P=L/E*uf,W=Q.clone().multiplyScalar(j0(P)).addScaledVector(F,ir(P));k.push(t(D.clone().addScaledVector(W,.0135*(H?.55:G)),W,[C,P,0,hf],[.0135,.0135,1,R<b?.86:1]))}});for(let T=0;T+1<B.length;T++)for(let R=0;R<E;R++){let D=k[T*E+R],M=k[T*E+(R+1)%E],_=k[(T+1)*E+R],O=k[(T+1)*E+(R+1)%E];a.push(D,M,_,M,O,_)}let z=(B.length-1)*E;for(let T=1;T+1<E;T++)a.push(k[z],k[z+T+1],k[z+T])}return r()}var $x=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${gm-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.20-.30*smoothstep(.0,.020,o.y)); return c*(1.-.66*rim);
  }
  if(id>${hf-.5}&&id<${hf+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${mf-.5}&&id<${mf+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
`;function xm(e,o){let n=e.onBeforeCompile;e.onBeforeCompile=t=>{n.call(e,t),t.uniforms.uPierSea=o,t.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),t.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+Al+ka+$x+t.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-v701"}function ym(e,o){let{geometry:n}=e,{position:t,normal:a}=n.attributes;e.updateWorldMatrix(!0,!1);let r=e.matrixWorld.elements;if(Math.abs(r[1])+Math.abs(r[9])+Math.abs(r[4])+Math.abs(r[6])>.001||r[5]<=0)return;let A=1.538,f=.31,m=A+f,u=0;for(let d=0;d<t.count;d++){let i=t.getY(d)*r[5]+r[13];if(i>m||i<A-.002)continue;let s=t.getX(d)*r[0]+t.getZ(d)*r[8]+r[12],h=t.getX(d)*r[2]+t.getZ(d)*r[10]+r[14],c=A-o(s,h)+.045;if(!(c<=0||c>.61)){if(t.setY(d,t.getY(d)-c*(m-i)/(f*r[5])),a){let p=a.getX(d),v=a.getY(d)/(1+c/f),I=a.getZ(d),w=1/Math.max(1e-4,Math.sqrt(p*p+v*v+I*I));a.setXYZ(d,p*w,v*w,I*w)}u++}}return u&&(t.needsUpdate=!0,a&&(a.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),u}function wm(e,o,n,t,a,r){let A=e.position,f=e._root3q,m=t.elements,u=A.array,d=f.array;if(!(u instanceof Int16Array&&A.normalized&&d instanceof Int16Array))return()=>null;let i=A.isInterleavedBufferAttribute?A.data.stride:A.itemSize,s=A.offset||0,h=n.x/32767,c=n.y/32767,p=n.z/32767,v=m[0]/32767,I=m[5]/32767,w=m[10]/32767,x=a<=2.04?[2.04]:[1,4,8];function b(E,g,l,y,B,C,S){for(let Q=E;Q<g;Q++){let k=o[Q],z=o[Q+1];if(k===z)continue;let T=d[k*4+3]*(8/32767);if(!T)continue;let R=m[12]+d[k*4]*v,D=m[13]+d[k*4+1]*I,M=m[14]+d[k*4+2]*w,_=(d[4*k]+32768>>11)*32+(d[4*k+2]+32768>>11),O=l[_];if(!O){O=new Float64Array(2+x.length*4);for(let ee=0;ee<O.length;ee+=2)O[ee]=1/0,O[ee+1]=-1/0;l[_]=O,O.number=y.push(O)-1}S[Q-E]=O.number,B[0]=Math.min(B[0],R),B[2]=Math.min(B[2],M),C[0]=Math.max(C[0],R),C[2]=Math.max(C[2],M);let F=0,H=0,G=0,L=0,P=0,W=0;for(let ee=k*i+s,q=z*i+s;ee<q;ee+=i){let N=u[ee],U=u[ee+2];F=Math.min(F,N),H=Math.max(H,N),G=Math.min(G,U),L=Math.max(L,U);let oe=u[ee+1];P=Math.min(P,oe),W=Math.max(W,oe)}let V=c*Math.min(1,T);O[0]=Math.min(O[0],D+P*V),O[1]=Math.max(O[1],D+W*V);for(let ee=0;ee<x.length;ee++){let q=Math.min(T,x[ee]),N=2+ee*4;O[N]=Math.min(O[N],R+F*h*q),O[N+1]=Math.max(O[N+1],R+H*h*q),O[N+2]=Math.min(O[N+2],M+G*p*q),O[N+3]=Math.max(O[N+3],M+L*p*q)}}}return(E,g)=>{let l=[],y=x.map(()=>[]),B=[1/0,0,1/0],C=[-1/0,0,-1/0],S=new Uint16Array(g-E);b(E,g,[],l,B,C,S);for(let Q of l)for(let k=0;k<x.length;k++){let z=new ct,T=2+k*4;z.min.set(Q[T]-.39,Q[0]-.19,Q[T+2]-.39),z.max.set(Q[T+1]+.39,Q[1]+.02,Q[T+3]+.39),y[k].push(z)}return{min:B,max:C,groups:y,knobs:r,tileOf:S}}}var Em={path_shale:.08,path_grass:.07,rod_fittings:.08},di=[],pf=new Jt;function bm(e){return di.length=0,e.traverse(o=>{o.isMesh&&Em[o.name]&&di.push(o)}),di}function Zx(e,o,n){let t=e.geometry;return t.boundingSphere||t.computeBoundingSphere(),pf.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),pf.center.distanceTo(o)-pf.radius>Em[e.name]*n}function Bm(e,o,n,t=()=>null,a=()=>[],r=null,A=()=>null,f=()=>null){let m=new je,u=new io,d=[],i=new je,s=new io,h=new Z,c=new Te,p=0,v=[];function I(y,B,C,S){let Q=v[p-1]||={at:new je().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return B&&Q.look&&Q.at.equals(y)&&Q.block===C&&Q.bank===S&&(!C||C.solid)||(Q.n++,Q.at.copy(y),Q.look=B,Q.block=C,Q.bank=S),Q.n}let w=$i(new je);function x(){for(;d.length;)d.pop().isolaOccluded=!1}function b(y,B=!1){if(r)for(let C of r.bodies)C.mesh.isolaRanges=!B&&y>0&&C.shown?.[y-1]||null;for(let C of o)C.mesh.isolaRanges=y>0&&C.runs?.[y-1]?.live?C.runs[y-1]:null}let E=e.onBeforeRender,g=e.onAfterShadows,l=e.onAfterRender;return e.onBeforeRender=function(y,B,C){E.apply(this,arguments),p++;let S=n.bladeView!==!1&&!n.lodRangeOff&&C.isPerspectiveCamera&&!C.isArrayCamera;S&&u.setFromProjectionMatrix(m.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse));let Q=S&&n.houseHides!==!1?t(C):null,k=S&&n.bankHides!==!1?f(C):null,z=k?Q?{hides:M=>k.hides(M)||Q.hides(M)}:k:Q,T=S&&r?A(C):null,R=I(m,S,Q,k);for(let M of o){let{mesh:_,c:O,width:F}=M;if(!O.cells)continue;let H=(M.runs||=[])[p-1]||={starts:new Int32Array(O.cells.first.length),counts:new Int32Array(O.cells.first.length),count:0,live:!1};if(H.live=!n.lodRangeOff,!H.live||!_.visible||_.isolaOccluded)continue;let G=O.cells.groups[F];(H.sight!==R||H.boxes!==G||H.culled!==_.frustumCulled||!QA(H.pass,M.pass))&&(RA(M,G,S&&_.frustumCulled?u:null,_.frustumCulled?z:null,H),H.sight=R,H.boxes=G,H.culled=_.frustumCulled,H.pass=M.pass),!H.count&&S&&_.frustumCulled&&(_.isolaOccluded=!0,d.push(_))}let D=null;if(r)for(let M of r.bodies){let{mesh:_}=M,O=M.shown||=[];S&&M.frame&&M.frame!==D&&(D=M.frame,s.setFromProjectionMatrix(i.copy(M.frame).invert().premultiply(m)),y?.getDrawingBufferSize&&n.roomLevels!==!1?(h.setFromMatrixPosition(C.matrixWorld).applyMatrix4(M.frame),h.grain=TA.px/(.5*C.projectionMatrix.elements[5]*y.getDrawingBufferSize(c).y)):h.grain=0),S&&_.userData.early&&_.visible&&_.onBeforeRender(y,B,C);let F=S&&n.bodyRuns!==!1&&_.visible&&!_.isolaOccluded?r.pass(M,p-1,M.frame?s:u,M.indoors?T:M.house&&Q?.solid?n.houseSelf===!1?null:Q.self||null:Q,M.frame?h:null,T||Q&&!Q.solid?0:R):null;O[p-1]=F,F&&!F.count&&(_.isolaOccluded=!0,d.push(_))}if(S&&di.length&&y?.getDrawingBufferSize&&n.faint!==!1){h.setFromMatrixPosition(C.matrixWorld);let M=.5*Math.abs(C.projectionMatrix.elements[5])*(y.getRenderTarget()?.height||y.getDrawingBufferSize(c).y);for(let _ of di)_.visible&&!_.isolaOccluded&&Zx(_,h,M)&&(_.isolaOccluded=!0,d.push(_))}if(Q?.solid)for(let{mesh:M,drift:_}of a())M.visible&&!M.isolaOccluded&&M.geometry.boundingBox&&Q.hides(w.local(M,_))&&(M.isolaOccluded=!0,d.push(M));b(p,!0)},e.onAfterShadows=function(){x(),b(p),g&&g.apply(this,arguments)},e.onAfterRender=function(){l&&l.apply(this,arguments),p=Math.max(0,p-1),b(p)},()=>{x(),p=0,b(0)}}function J0(e){let o=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||o.some(([,u])=>u.isInterleavedBufferAttribute||u.isInstancedBufferAttribute||u.isGLBufferAttribute||!u.array||u.count!==n))return e;let t=o.map(([,u])=>({bytes:new Uint8Array(u.array.buffer,u.array.byteOffset,u.array.byteLength),size:u.itemSize*u.array.BYTES_PER_ELEMENT})),a=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),r=a.length-1,A=new(n>65535?Uint32Array:Uint16Array)(n),f=[],m=(u,d)=>{for(let{bytes:i,size:s}of t)for(let h=0,c=u*s,p=d*s;h<s;h++)if(i[c+h]!==i[p+h])return!1;return!0};for(let u=0;u<n;u++){let d=2166136261;for(let{bytes:s,size:h}of t)for(let c=u*h,p=c+h;c<p;c++)d=Math.imul(d^s[c],16777619);let i=(d^d>>>15)&r;for(;a[i]>=0&&!m(u,f[a[i]]);)i=i+1&r;a[i]<0&&(a[i]=f.length,f.push(u)),A[u]=a[i]}if(f.length>n*.9)return e;for(let[u,d]of o){let i=new d.array.constructor(f.length*d.itemSize);f.forEach((s,h)=>i.set(d.array.subarray(s*d.itemSize,(s+1)*d.itemSize),h*d.itemSize)),e.setAttribute(u,new Be(i,d.itemSize,d.normalized))}return e.setIndex(new Be(A,1)),e}var hi=-3.52,Im=.812,X0=.28,e5=.015,{abs:t5,floor:Cm,max:o5,min:Sm,round:Mm}=Math;function n5(e){let o=pt.x[0]+.12,n=pt.x[1]-.12,t=Sm(hi-pt.z[0],pt.z[1]-hi)-.12,a=Mm((n-o)/X0),r=Mm((t-.06)/X0),A=new Z,f=[],m=[],u=[0,1].map(()=>new Float32Array((a+1)*(r+1)).fill(1/0));for(let[d,i]of e)for(let s=0;s<d.count;s++){A.fromBufferAttribute(d,s).applyMatrix4(i);let h=t5(A.z-hi),c=Cm((A.x-o)/X0),p=Cm((h-.06)/X0),v=A.y+Im*h,I=u[A.z>hi?1:0];for(let w of[c,c+1])for(let x of[p,p+1])w>=0&&w<=a&&x>=0&&x<=r&&(I[x*(a+1)+w]=Sm(I[x*(a+1)+w],v))}return u.forEach((d,i)=>{let s=f.length/3,h=0;for(let c of d)c<1/0&&(h=o5(h,c));if(h)for(let c=0;c<=r;c++)for(let p=0;p<=a;p++){let v=d[c*(a+1)+p],I=.06+(t-.06)*c/r;if(f.push(o+(n-o)*p/a,(v<1/0?v:h-.25)-Im*I-e5,hi+(i?I:-I)),p&&c){let w=s+c*(a+1)+p;m.push(w,w-1,w-a-1,w-1,w-a-2,w-a-1)}}}),{pos:f,index:m}}function Qm(e,o,n){let t=new je().copy(n.matrixWorld).invert(),a=[];e.traverse(u=>{let d=u.material?.name,i=u.isMesh&&u.geometry.attributes.position;i&&(d===o.materials.roofPaint1||d===o.materials.roofPaint2)&&(i.array||i.data?.array)&&(u.updateWorldMatrix(!0,!1),a.push([i,t.clone().multiply(u.matrixWorld)]))});let{pos:r,index:A}=n5(a);if(!A.length)return null;let f=new et;f.setAttribute("position",new Ye(r,3)),f.setAttribute("normal",new Ye(r.map((u,d)=>d%3===1?1:0),3)),f.setIndex(A);let m=new Qe(f,new St({color:3809557,side:ot}));return m.name="The boards under the tiles",m.userData.houseWarp=m.userData.keepPainted=!0,n.add(m),m}var r5=({planes:e},{min:o,max:n})=>!!e&&e.every(({normal:{x:t,y:a,z:r},constant:A})=>t*(t>0?o.x:n.x)+a*(a>0?o.y:n.y)+r*(r>0?o.z:n.z)+A>=1e-6),gf=128,Dm=2400,Rm=2;function a5(e,o=Dm){let n=e.geometry,t=n?.attributes.position,a=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(a)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&t&&!t.isGLBufferAttribute&&(t.isInterleavedBufferAttribute?t.data.array:t.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:t.count)>=o*3)}var s5=new je;function km(e,o,n,t=e.geometry.attributes.position,a=null){let r=(a?s5.multiplyMatrices(a,e.matrixWorld):e.matrixWorld).elements,A=o?o.length:t.count,f=t.isInterleavedBufferAttribute?t.data.array:t.array,m=t.isInterleavedBufferAttribute?t.data.stride:t.itemSize,u=t.offset||0,d=t.normalized?f instanceof Int16Array?1/32767:f instanceof Uint16Array?1/65535:f instanceof Int8Array?1/127:1/255:1,i=[];for(let s=0;s<A;s+=gf*3){let h=new ct,{min:c,max:p}=h;for(let v=s,I=Math.min(A,s+gf*3);v<I;v++){let w=(o?o[v]:v)*m+u,x=f[w]*d,b=f[w+1]*d,E=f[w+2]*d,g=r[0]*x+r[4]*b+r[8]*E+r[12],l=r[1]*x+r[5]*b+r[9]*E+r[13],y=r[2]*x+r[6]*b+r[10]*E+r[14];g<c.x&&(c.x=g),g>p.x&&(p.x=g),l<c.y&&(c.y=l),l>p.y&&(p.y=l),y<c.z&&(c.z=y),y>p.z&&(p.z=y)}i.push(h.expandByScalar(n))}return i}function zm(){let e=[],o=new WeakSet,n=[],t={};function a(i,s=.02,h=!1){if(o.has(i)||!a5(i,h||i.userData.houseWarp?1:Dm))return null;o.add(i),i.updateWorldMatrix(!0,!1);let c=i.geometry,p=new Map,v=i.matrixWorld.clone(),I=h?.isMatrix4?n.find(x=>x.equals(h))||n[n.push(h.clone())-1]:null;for(let x of new Set([c.index,i.userData.lod?.near,i.userData.lod?.far,...(i.userData.lod?.fine||[]).map(b=>b.index)])){if(x===void 0||x&&!x.array)continue;let b=km(i,x?x.array:null,s,void 0,I),E=new ct;for(let g of b)E.union(g),I&&(g.room=!0,g.slack=Math.max(0,s-.02));p.set(x||t,{boxes:b,all:E,bytes:x?x.array.BYTES_PER_ELEMENT:1,count:x?x.count:c.attributes.position.count})}let w={mesh:i,g:c,at:v,levels:p,runs:[],stray:s,indoors:!!h,frame:I,house:!!i.userData.houseWarp,own:i.onBeforeRender!==Sa.prototype.onBeforeRender&&!i.userData.early,most:Math.max(...[...p.values()].map(x=>x.boxes.length))};return e.push(w),w}function r(i,s=null){let h=e.find(I=>I.mesh===i),c=i.userData.lod,p=i.geometry.attributes.position;if(!h||!c||!h.at.equals(i.matrixWorld))return;let v=s?{array:s,itemSize:3,count:s.length/3}:p;if(v.isInterleavedBufferAttribute?v.data.array:v.array){for(let I of[c.near,c.far,...(c.fine||[]).map(w=>w.index)])if(I?.array&&!h.levels.has(I)){let w=km(i,I.array,h.stray,v,h.frame),x=new ct;for(let b of w)x.union(b),h.frame&&(b.room=!0,b.slack=Math.max(0,h.stray-.02));h.levels.set(I,{boxes:w,all:x,bytes:I.array.BYTES_PER_ELEMENT,count:I.count}),w.length>h.most&&(h.most=w.length,h.runs.length=0)}}}function A(i,s,{whole:h,ranges:c,boxes:p,levels:v},I){let w=e.find(E=>E.mesh===i);if(!w||!w.frame||w.own||!w.levels.has(i.geometry.index))return!1;let x=[],b=new ct;for(let E=0;E<p.length;E+=6){let g=new ct;g.min.fromArray(p,E),g.max.fromArray(p,E+3),g.expandByScalar(w.stray),g.room=!0,g.slack=Math.max(0,w.stray-.02),x.push(g),b.union(g)}return w.levels.set(s,{boxes:x,all:b,bytes:s.array.BYTES_PER_ELEMENT,count:h,ranges:c,levels:v,errors:I}),x.length>w.most&&(w.most=x.length,w.runs.length=0),i.geometry.setIndex(s),i.geometry.setDrawRange(0,h),!0}let f={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function m(i,s,h,c,p=null,v=0){let{mesh:I,g:w,at:x}=i,b=I.geometry===w?i.levels.get(w.index||t):null;if(!b||!I.frustumCulled||!x.equals(I.matrixWorld))return null;let{count:E}=b,g=i.runs[s]||={starts:new Int32Array(i.most),counts:new Int32Array(i.most),count:0,drawn:0},l=Math.max(0,w.drawRange.start),y=Math.min(E,l+w.drawRange.count),B=p?p.grain:0;return v&&g.sight===v&&g.level===b&&g.block===c&&g.grain===B&&g.from===l&&g.upto===y?g.said:(g.sight=v,g.level=b,g.block=c,g.grain=B,g.from=l,g.upto=y,g.said=u(i,b,g,h,c,p,l,y))}function u(i,s,h,c,p,v,I,w){let{boxes:x,bytes:b}=s;if(h.count=h.drawn=0,!c.intersectsBox(s.all))return h;let E=r5(c,s.all);if(p?.apart?.(s.all)&&(p=null),i.own)return x.some(C=>(E||c.intersectsBox(C))&&!(p&&p.hides(C)))?null:f;if(s.ranges){let{ranges:C,levels:S,errors:Q}=s,k=0,z=-1;for(let T=0;T<x.length;T++){let R=x[T];if(!(E||c.intersectsBox(R))||p&&p.hides(R))continue;let D=0;if(v){let O=Math.max(R.min.x-v.x,0,v.x-R.max.x),F=Math.max(R.min.y-v.y,0,v.y-R.max.y),H=Math.max(R.min.z-v.z,0,v.z-R.max.z),G=Math.sqrt(O*O+F*F+H*H)*v.grain;for(;D<Q.length&&Q[D]<=G;)D++}let M=C[(T*S+D)*2],_=C[(T*S+D)*2+1];_&&(M===z?h.counts[k-1]+=_:(h.starts[k]=M*b,h.counts[k++]=_),z=M+_,h.drawn+=_)}return h.count=k,h}let g=gf*3,l=0,y=-Rm-2,B=0;for(let C=Math.floor(I/g),S=Math.min(x.length,Math.ceil(w/g));C<S;C++){if(!(E||c.intersectsBox(x[C]))||p&&p.hides(x[C]))continue;let Q=Math.max(I,C*g),k=Math.min(w,(C+1)*g);l&&C-y<=Rm+1?h.counts[l-1]+=k-B:(h.starts[l]=Q*b,h.counts[l++]=k-Q),y=C,B=k}h.count=l;for(let C=0;C<l;C++)h.drawn+=h.counts[C];return h}return{add:a,boxesNow:i=>e.find(h=>h.mesh===i&&!h.frame)?.levels.get(i.geometry.index||t)?.boxes||null,has:i=>e.some(s=>s.mesh===i),levelsOf:r,graded:A,pass:m,bodies:e}}var Tm={"Kitchen wildflowers":.6,path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function $0(e,o){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(Tm[e.name])return Tm[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===o.materials.pier||n==="WEB_island_mat"?.15:0}var i5=(e,o,n)=>Math.hypot(e.x-o.x,e.y-o.y,e.z-o.z)+2*n,vf=new Map,_m=(e,o)=>{e&&o&&e!==o&&vf.set(e,o)};function Lm(e,o){let n=[],t=0;for(let a=0;a<e.length;a+=3){let r=e[a],A=e[a+1],f=e[a+2];o(r)+o(A)+o(f)>=0?(e[t++]=r,e[t++]=A,e[t++]=f):n.push(r,A,f)}return e.set(n,t),t}function Fm(e,o,{FrontSide:n,DoubleSide:t}){let a=e.onBeforeRender,r=e.onAfterRender;o.userData.under=t,e.userData.early=!0,e.onBeforeRender=function(A,f,m,...u){a.call(this,A,f,m,...u),o.side=m.matrixWorld.elements[13]<0?t:n},e.onAfterRender=function(...A){o.side=n,r.apply(this,A)}}function Hm(e,o,n){let t=new e.Vector3,a=new e.Vector3,r=new Map,A=n.onBeforeRender;n.onBeforeRender=function(u,d,i,s){A.call(this,u,d,i,s),t.setFromMatrixPosition(i.matrixWorld),r.clear()};let f=u=>{let d=r.get(u);if(d===void 0){let i=u.boundingSphere||u.geometry.boundingSphere;d=i?i5(t,a.copy(i.center).applyMatrix4(u.matrixWorld),i.radius*u.matrixWorld.getMaxScaleOnAxis()):1/0,vf.has(u)&&(d=Math.max(d,f(vf.get(u))*1.0001+.001)),r.set(u,d)}return d},m=(u,d)=>{if(u.groupOrder!==d.groupOrder)return u.groupOrder-d.groupOrder;if(u.renderOrder!==d.renderOrder)return u.renderOrder-d.renderOrder;let i=f(u.object),s=f(d.object);return i===s?u.material.id-d.material.id||u.id-d.id:i<s?-1:1};return o.setOpaqueSort(m),m}var{abs:Z0,atan2:ec,ceil:Nm,cos:xf,floor:mi,max:ps,min:c5,PI:yf,sin:wf,sqrt:Pm}=Math,tc=(e,o)=>Pm(e*e+o*o),Oo=300,Lr=.5,l5=84,pi=Nm(l5/Lr),f5=.06,A5=.1,Ef=.06,u5=0;function Gm(e,o=.02){let{N:n,x0:t,z0:a,cw:r,ch:A,h:f}=e,m=new Float32Array(Oo*pi),u=new Float32Array(Oo),d=NaN,i=0,s=0,h=0,c=2*yf/Oo,p=0,v=!0,I=0,w=(g,l)=>{let y=mi((g-t)/r-.5),B=mi((l-a)/A-.5);if(y<0||B<0||y>=n-1||B>=n-1)return-9;let C=B*n+y;return c5(f[C],f[C+1],f[C+n],f[C+n+1])};function x(g){if(!(g.y<o-.2))return!1;if(Z0(g.x-d)+Z0(g.y-i)+Z0(g.z-s)<Ef)return!0;d=g.x,i=g.y,s=g.z,I=++u5;let l=t+n*r,y=a+n*A;if(p=mi(tc(ps(t-d,0,d-l),ps(a-s,0,s-y))/Lr)*Lr,v=p<4,h=-yf,c=2*yf/Oo,!v){let B=ec((a+y)/2-s,(t+l)/2-d),C=xf(B),S=wf(B),Q=0;for(let k of[t-d,l-d])for(let z of[a-s,y-s])Q=ps(Q,Z0(ec(C*z-S*k,C*k+S*z)));h=B-Q,c=2*Q/(Oo-1)}for(let B=0;B<Oo;B++){let C=xf(h+B*c),S=wf(h+B*c),Q=-1/0,k=!0;u[B]=0;for(let z=0,T=B*pi;z<pi;z++,T++){let R=w(d+C*(p+(z+.5)*Lr),s+S*(p+(z+.5)*Lr));R<o+f5?(Q=-1/0,k=!1):(Q=ps(Q,(R-A5-i)/(p+(z+1)*Lr)),k&&v&&(u[B]=p+(z+1)*Lr)),m[T]=Q}}return!0}function b(g){return g.bank>>1!==I&&(g.bank=I*2+(E(g)?1:0)),(g.bank&1)===1}function E({min:g,max:l}){let y=ps(g.x-d,0,d-l.x),B=ps(g.z-s,0,s-l.z),C=tc(y,B)-Ef,S=mi((C-p)/Lr)-2;if(S<0||S>=pi)return!1;let Q=(g.x+l.x)/2-d,k=(g.z+l.z)/2-s,z=ec(k,Q),T=tc(l.x-g.x,l.z-g.z)/2,R=tc(Q,k);if(R<2*T)return!1;let D=T/Pm(R*R-T*T),M=R+T,_=(l.y-i+Ef)/C,O=v?z-h:ec(wf(z-h-c*Oo/2),xf(z-h-c*Oo/2))+c*Oo/2,F=mi((O-D)/c)-1,H=Nm((O+D)/c)+1;if(!v&&(F<0||H>=Oo))return!1;for(let G=F;G<=H;G++){let L=(G%Oo+Oo)%Oo;if(!(m[L*pi+S]>_)||u[L]&&M>u[L]-1)return!1}return!0}return{from:x,hides:b}}var Om=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],d5=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],h5=[7,4,9,9,4,11,4,0,11,11,0,13],oc=[Om,d5,h5];function Wm(e,o){let n=0,t=e.length*16;for(;n<t;){let a=n+t>>1;e[a>>4]>o?t=a:n=a+1}return n*3}function Um(e,o,n){let t=e.index.array,a=t.length/48;if(!a||a>65536||!Number.isInteger(a))return null;let r=new Uint32Array(a),A=new Float32Array(a);for(let s=0;s<a;s++){let h=s*48,c=t[h];for(let v=1;v<48;v++)if(t[h+v]!==c+Om[v])return null;let p=Math.min(4095,Math.max(0,o(c)*4096|0));r[s]=p<<16|s}r.sort();for(let s=0;s<a;s++)A[s]=o(t[(r[s]&65535)*48]);let f=Wm(A,n),m=f/48,u=[],d=0;for(let s of oc)u.push(d),d+=m*s.length;let i=new t.constructor(d);for(let s=0;s<m;s++){let h=t[(r[s]&65535)*48];oc.forEach((c,p)=>{for(let v=0;v<c.length;v++)i[u[p]+s*c.length+v]=h+c[v]})}return e.setIndex(new e.index.constructor(i,1)),{split:f,seeds:A,at:u}}function bf(e,{split:o,seeds:n,at:t},a,r,A){let f=Wm(n,a)/48,m=A?2:Math.min(2,Math.floor(r)),u=oc[m].length,d=m<2&&f*48===o?Math.floor(f*(r-m)):0;e.setDrawRange(t[m]+d*u,(f-d)*u+(d?d*oc[m+1].length:0))}function qm(e,o){let n=e.index.array,t=n.length/3,a=new Float32Array(t);for(let d=0;d<t;d++)a[d]=o(n[d*3]);let r=4096,A=new Uint32Array(r+1),f=d=>Math.min(r-1,Math.max(0,d*r|0));for(let d=0;d<t;d++)A[f(a[d])+1]++;for(let d=0;d<r;d++)A[d+1]+=A[d];let m=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),u=new Float32Array(t);for(let d=0;d<t;d++){let i=A[f(a[d])]++;m[i*3]=n[d*3],m[i*3+1]=n[d*3+1],m[i*3+2]=n[d*3+2],u[i]=a[d]}return e.setIndex(new Be(m,1)),u}var Vm=(e,o)=>{let n=0,t=e.length;for(;n<t;){let a=n+t>>1;e[a]>o?t=a:n=a+1}return n*3},gs=(e,o,n)=>{let t=Math.min(Math.max((n-e)/(o-e),0),1);return t*t*(3-2*t)};function Km({keep:e=.76,mirrorKeep:o=.76,scale:n=1,mirrorScale:t=1,far:a=null}){let r={uLeafKeep:{value:e},uLeafScale:{value:n}},A=null,f=null,m=e,u=n,d=null,i=0;function s(p,v,I=!1){let w=p.geometry.index.count;if(d=I?Um(p.geometry,v,e):null,f=d?null:qm(p.geometry,v),A=p,h(m,u),d){let x=null,b=p.geometry;p.onBeforeShadow=()=>{x={...b.drawRange},bf(b,d,m,1,!0)},p.onAfterShadow=()=>{x&&b.setDrawRange(x.start,x.count),x=null}}console.info(`leaf cards: ${w/3} triangles sorted by seed; the main pass draws ${(p.geometry.drawRange.count/w*100).toFixed(0)} %`)}function h(p,v,I=!1){r.uLeafKeep.value=p,r.uLeafScale.value=v,d?bf(A.geometry,d,p,i,I):A&&A.geometry.setDrawRange(0,Vm(f,p))}function c(p,v=0){if(i=a?gs(10,17,p)+gs(18,30,p):gs(Math.max(10,.017*v),Math.max(18,.034*v),p)+gs(Math.max(28,.049*v),Math.max(52,.096*v),p),a){let I=gs(a.from,a.to,p);m=e+(a.keep-e)*I,u=Math.min(Math.sqrt(.76/m),n)}return m}return{uniforms:r,attach:s,update:c,main:()=>h(m,u),mirror:()=>h(Math.min(o,m*(o/e)),a?u:t,!0),keep:e}}function Ym({near:e=1,far:o=.3,from:n=40,to:t=90}){let a=[];function r(f,m){let u=qm(f.geometry,m);f.geometry.computeBoundingSphere(),a.push({o:f,seeds:u})}function A(f){for(let{o:m,seeds:u}of a){let d=m.geometry.boundingSphere.center.clone().applyMatrix4(m.matrixWorld),i=Math.hypot(f.position.x-d.x,f.position.z-d.z)-m.geometry.boundingSphere.radius*m.getWorldScale(new Z).x;m.geometry.setDrawRange(0,Vm(u,e+(o-e)*gs(n,t,i)))}}return{attach:r,update:A}}var jm=!1;function fr(e){jm||(jm=!0,Zt({type:"error",message:e}));let o=document.getElementById("loading");o||(o=document.createElement("div"),o.id="loading",document.body.appendChild(o)),o.style.opacity=1,o.classList.add("failed"),o.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),o.appendChild(n)}function Jm(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function Xm(e){addEventListener("error",()=>{Jm()&&fr("The island could not load.")}),addEventListener("unhandledrejection",()=>{Jm()&&fr("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",o=>{o.preventDefault(),fr("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function $m(e,o=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},o)}var _t={uniform:{value:new Z(0,0,-1)},reach:5.4,step:.6,on:!0,sync:!1,whole:!1},m5=_t.step.toFixed(2),p5=10,nc=8,Xo=36,An=12,ep=e=>e!==0&&(e&1)===0,tp=(e,o)=>e?o?Math.max(2,e&-2):e|1:0,op=(e,o,n)=>(e===4||e===6)&&o.length===(e-2)*3&&n.startsWith(o.join()+",");function np(e,o,n,t,a,r){if(e.getY(o+n-1)===e.getY(o)&&e.getX(o+n-1)===e.getX(o))return 0;let A=t+Math.min(e.getY(o),e.getY(o+1))*r.y-a;if(!(A>.05&&A<.8))return 0;for(let f=o;f<o+2;f++)e.setY(f,e.getY(f)-(A+.02)/r.y);return A}function rp(e,o,n){let t=a=>Math.max(-32767,Math.min(32767,Math.round(a)));for(let a=0;a<o.length;a++){let r=3*(o[a]+n[a]-2),A=r+3,f=r-6,m=r-3,u=0,d=0;for(let s=0;s<3;s++){let h=e[r+s]+e[A+s]-e[f+s]-e[m+s],c=e[A+s]-e[r+s];u+=h*h/4,d+=c*c}let i=Math.min(.8,.9*Math.sqrt(d)/Math.max(1,Math.sqrt(u)));for(let s=0;s<3;s++){let h=(e[r+s]+e[A+s])/2,c=h+i*(h-(e[f+s]+e[m+s])/2),p=.03*(e[A+s]-e[r+s]);e[r+s]=t(c-p),e[A+s]=t(c+p)}}}var g5=.27,v5=.23,Bf=.22;function ap(e,o,n,t){let a=0,r=[0,0,0,0];for(let A=n;A<t;){if(!ep(o[A*4+3])){A++;continue}let f=A*3;A+=nc;let m=0,u=0,d=!1,i=0,s=0,h=0,c=0,p=0,v=0;for(let E=0;E<4;E++){let g=f+E*6,l=e[g+3]-e[g],y=e[g+4]-e[g+1],B=e[g+5]-e[g+2],C=(e[g]+e[g+3])/2,S=(e[g+1]+e[g+4])/2,Q=(e[g+2]+e[g+5])/2;r[E]=Math.sqrt(l*l+y*y+B*B),r[E]>u&&(u=r[E]),E&&(m+=Math.sqrt((C-c)**2+(S-p)**2+(Q-v)**2),l*i+y*s+B*h<0&&(d=!0)),i=l,s=y,h=B,c=C,p=S,v=Q}if(!m||!d&&u<=g5*m&&r[3]<=Bf*1.6*u)continue;a++;let I=Math.min(1,v5*m/u),w=0,x=0,b=0;for(let E=0;E<4;E++){let g=f+E*6,l=(e[g+3]-e[g])*w+(e[g+4]-e[g+1])*x+(e[g+5]-e[g+2])*b<0?-1:1,y=l*.5*I*(E===3&&r[3]>Bf*u?Bf*u/r[3]:1);for(let B=0;B<3;B++){let C=(e[g+B]+e[g+B+3])/2,S=y*(e[g+B+3]-e[g+B]);e[g+B]=Math.round(C-S),e[g+B+3]=Math.round(C+S)}w=e[g+3]-e[g],x=e[g+4]-e[g+1],b=e[g+5]-e[g+2]}}return a}function x5(e,o,n,t){let a=n.length/4,r=0,A=i=>{for(let s=0;s<a;)ep(n[s*4+3])?((e[(s+6)*3+1]||e[(s+7)*3+1])&&i(s),s+=nc):s++};A(()=>r++);let f=new Int16Array(r*Xo),m=new Uint8Array(r*An),u=new Float32Array(r),d=0;return A(i=>{let s=d*Xo,h=d*An;for(let c=i;c<i+nc;c++)f[s++]=e[c*3],f[s++]=e[c*3+1],f[s++]=e[c*3+2],f[s++]=c-i&1?c-i===1?t[i]-32768:0:Math.round(o[c*4+3]*32767/255);for(let c=0;c<4;c++)f[s++]=n[i*4+c];for(let c=i;c<i+nc;c+=2)for(let p=0;p<3;p++)m[h++]=o[c*4+p]+o[c*4+4+p]+1>>1;u[d++]=t[i]/65535}),{count:r,shape:f,tint:m,own:u}}var sp="swA swB swC swD swE swF swG swH".split(" "),ip=`
  uniform vec3 uSward;
  #ifdef SWARD
  uniform vec3 uRootC, uRootH; attribute vec4 _root3q;
  attribute vec4 ${sp.join(", ")}, swT0, swT1, swT2;
  vec3 swPos, swTint; vec4 _height4; float _phase;
  #define position swPos


  void swardPoint() {
    float t = float(gl_VertexID >> 1) / float(SWARD), u = 1. - t, at = 3. * t, off = distance(cameraPosition.xz, uRootC.xz + uRootH.xz * _root3q.xz), far = sqrt(max(uSward.z, .01)) - ${m5}, away = smoothstep(.66 * far, far, off);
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
`,cp=`
  #ifdef BLADE_NEAR
  { vec2 off = _root - uSward.xy; bool here = dot(off, off) < uSward.z && mod(floor(_root3q.w * 32767. + .5), 2.) < .5 && uMirror < .5;
    #ifdef SWARD
    here = !here;
    #endif
    if (here) transformed.xyz = vec3(0., -1.0e4, 0.); }
  #endif
`;function y5(e,o,n,t){let a=s=>{let h=Math.sin(n*917.3+s*78.2)*43758.5;return h-Math.floor(h)},r=1.5*(a(1)-.5),A=Math.cos(r)*(.78+.18*a(2)),f=Math.sin(r)*(.78+.18*a(2)),m=6.2832*a(3),u=.08+.11*a(4),d=.74+.24*a(5);for(let s=o;s<o+32;s+=4){let h=e[s],c=e[s+2];e[s]=A*h+f*c,e[s+1]*=d,e[s+2]=A*c-f*h}e[o+15]=32767;let i=(s,h)=>{e[o+s]=Math.max(-32767,Math.min(32767,e[o+s]+h/t[s-32]))};i(32,u*Math.cos(m)),i(33,-.012),i(34,u*Math.sin(m))}function w5(e,o,n){let t=.8+.09*(n*13.7%1);for(let a=o;a<o+An;a++)e[a]=Math.round(e[a]*(a%3===(o+2)%3?Math.min(1,t+.07):t))}var gi=3,un=12,Wo=1.2,E5=.9,b5=(e,o)=>e*e+o*o<Wo*Wo?0:1+Math.min(un-1,Math.floor((Math.atan2(o,e)/Math.PI+1)*un/2)),Ar=[2,3],B5=e=>e<Ar[0]?0:e<Ar[1]?1:2,Zm=(e,o)=>e<0?0:e===0?Wo:e>Ar.length?o:Ar[e-1],I5=(e,o,n=Wo)=>[e,e+1].flatMap(t=>{let a=(t*2/un-1)*Math.PI;return[n*Math.cos(Math.PI/un),o/Math.cos(Math.PI/un)].map(r=>[r*Math.cos(a),r*Math.sin(a)])}),C5=[[-Wo,-Wo],[-Wo,Wo],[Wo,-Wo],[Wo,Wo]];function S5(e,o,n,t,a,r,A,f=Wo){let m=o<0?C5:I5(o,a,f);return e.every(({normal:u,constant:d})=>m.some(([i,s])=>u.x*(n+i)+u.z*(t+s)+Math.max(u.y*r,u.y*A)+d>-E5))}function lp(e,o,{pairs:n=10,reach:t=_t.reach,thick:a=!1,points:r=!1,sync:A=!1}={}){_t.reach=t,_t.sync=A;let f=e.getContext(),m=new je,u=new io,d=new Map,i=new Te(1e6,1e6),s=null,h=null,c=0,p=[],v=[],I=[],w,x,b=!0,E=0,g=0,l=[];function y(z){let T=[],R=new Be(new Float32Array(n*6),3);c=z;for(let M=2;M<n*2;M+=2)T.push(M-2,M-1,M,M-1,M+1,M);w=new Kc(new Int16Array(z*Xo),Xo),x=new Kc(new Uint8Array(z*An),An);for(let M of[w,x])M.setUsage(Ia);let D=new X1(T,1);return Array.from({length:un+1},()=>Array.from({length:Ar.length+1},()=>{let M=new qi;return M.setIndex(D),M.setAttribute("position",R),M.boundingSphere=new Jt,B(M,0,0),M}))}function B(z,T,R){let D=T*Xo,M=T*An;z.instanceCount=R,z.userData.from=T,z.userData.filled=g,sp.forEach((_,O)=>z.setAttribute(_,new Wn(w,4,D+O*4,!0))),z.setAttribute("_root3q",new Wn(w,4,D+32,!0));for(let _=0;_<3;_++)z.setAttribute("swT"+_,new Wn(x,4,M+_*4,!0))}function C(z){return h||(h=z.clone(),h.onBeforeCompile=z.onBeforeCompile,Object.hasOwn(z,"customProgramCacheKey")&&(h.customProgramCacheKey=z.customProgramCacheKey),h.defines={...z.defines,SWARD:n-1,...r?{SHADE_AT_POINTS:1}:{}},h.name=(z.name||"blade")+" sward",h)}function S(z){let T=z.mesh.geometry,R=T.attributes,D=R.position.count,M=[R.position,R.color,R._root3q,R._phase].map(L=>e.isolaAttributes.get(L)?.buffer);if(M.some(L=>!L))return null;let _=[D*6,D*4,D*8,D*2],O=_.reduce((L,P)=>L+P),F=f.createBuffer(),H=0;f.bindBuffer(f.COPY_WRITE_BUFFER,F),f.bufferData(f.COPY_WRITE_BUFFER,O,f.STREAM_READ),M.forEach((L,P)=>{f.bindBuffer(f.COPY_READ_BUFFER,L),f.copyBufferSubData(f.COPY_READ_BUFFER,f.COPY_WRITE_BUFFER,0,H,_[P]),H+=_[P]}),f.bindBuffer(f.COPY_READ_BUFFER,null),f.bindBuffer(f.COPY_WRITE_BUFFER,null);let G=_t.sync?null:f.fenceSync(f.SYNC_GPU_COMMANDS_COMPLETE,0);return f.flush(),{buffer:F,wait:G,n:D,total:O,seen:E,blades:null}}function Q(z){if(z.blades)return!0;if(z.wait){let D=f.clientWaitSync(z.wait,0,0);if(D!==f.ALREADY_SIGNALED&&D!==f.CONDITION_SATISFIED)return!1;f.deleteSync(z.wait)}let T=new ArrayBuffer(z.total),R=z.n;return f.bindBuffer(f.COPY_READ_BUFFER,z.buffer),f.getBufferSubData(f.COPY_READ_BUFFER,0,new Uint8Array(T)),f.bindBuffer(f.COPY_READ_BUFFER,null),f.deleteBuffer(z.buffer),z.buffer=z.wait=null,z.blades=x5(new Int16Array(T,0,R*3),new Uint8Array(T,R*6,R*4),new Int16Array(T,R*10,R*4),new Uint16Array(T,R*18,R)),b=!0,!0}function k(z,T,R){let D=o.c.value,M=o.h.value,_=[M.x/32767,M.y/32767,M.z/32767],O=_t.reach*_t.reach,F=Math.ceil(_t.reach*3),H=Array.from({length:(un+1)*F},()=>[]),G=0,L=0;if(R.forEach(({blades:W},V)=>{for(let ee=0;ee<W.count;ee++){let q=ee*Xo+32,N=D.x+_[0]*W.shape[q]-z,U=D.z+_[2]*W.shape[q+2]-T,oe=N*N+U*U;if(oe>=O)continue;let ne=Math.sqrt(oe);W.own[ee]<=Math.max(Xi(Math.max(0,ne-1)),Xi(ne),Xi(ne+1))+1e-4&&(H[b5(N,U)*F+Math.floor(ne*3)].push(V*65536+ee),G+=a?2:1)}}),G>c){for(let W of l.flat())W.dispose();l=y(Math.ceil(G*1.35)),s.children.forEach((W,V)=>{W.geometry=l[V][0]})}let P=Ar.length+1;g++,I=Array((un+1)*P+1).fill(0),p=Array((un+1)*P).fill(1e9),v=Array((un+1)*P).fill(-1e9);for(let W=0;W<H.length;W++){let V=W%F,ee=Math.floor(W/F)*P+B5((V+.5)/3);(V===0||V===Ar[0]*3||V===Ar[1]*3)&&(I[ee]=L);for(let q of H[W]){let N=R[q>>>16].blades,U=q&65535,oe=D.y+_[1]*N.shape[U*Xo+33];oe<p[ee]&&(p[ee]=oe),oe>v[ee]&&(v[ee]=oe);for(let ne=0;ne<=+a;ne++)w.array.set(N.shape.subarray(U*Xo,(U+1)*Xo),L*Xo),x.array.set(N.tint.subarray(U*An,(U+1)*An),L*An),ne&&(y5(w.array,L*Xo,N.own[U],_),w5(x.array,L*An,N.own[U])),L++}}for(let[W,V]of[[w,Xo],[x,An]])W.clearUpdateRanges(),W.addUpdateRange(0,G*V),W.needsUpdate=!0;I[(un+1)*P]=G,i.set(z,T),b=!1}return{get mesh(){return s},held:d,state:_t,material:C,update(z){let T=_t.uniform.value,R=on[0];if(!R?.near||!R.mesh.parent)return;if(!s){s=new qt,s.name="near_sward",s.matrixAutoUpdate=!1,s.matrix.copy(R.mesh.matrix),R.mesh.parent.add(s),l=y(1024);for(let[W]of l){let V=new Qe(W,C(R.near));V.name="near_sward",V.renderOrder=-1,V.castShadow=V.frustumCulled=V.matrixAutoUpdate=!1,V.raycast=()=>{},V.layers.set(gi),s.add(V)}s.updateMatrixWorld(!0)}h.clippingPlanes!==R.near.clippingPlanes&&(h.clippingPlanes=R.near.clippingPlanes,h.clipIntersection=R.near.clipIntersection,h.needsUpdate=!0),E++;let{x:D,y:M,z:_}=z.position,O=_t.reach+_t.step,F=[],H=_t.on,G=!1;if(_t.on)for(let W of on){let{min:V,max:ee}=W.c,q=Math.max(V[0]-D,0,D-ee[0]),N=Math.max(V[1]-M,0,M-ee[1]),U=Math.max(V[2]-_,0,_-ee[2]);if(q*q+N*N+U*U>O*O)continue;G=!0;let oe=d.get(W);if(!oe){if(oe=S(W),!oe){H=!1;continue}d.set(W,oe)}oe.seen=E,Q(oe)?F.push(oe):H=!1}let L=Math.hypot(D-i.x,_-i.y);if(H&&G&&(b||L>_t.step)){k(D,_,F);for(let[W,V]of d)d.size>p5&&V.seen!==E&&V.blades&&d.delete(W)}let P=_t.on&&G&&Math.hypot(D-i.x,_-i.y)<1.2&&I.at(-1)>0;if(T.set(i.x,i.y,P?_t.reach*_t.reach:-1),s.visible=P,P){z.layers.enable(gi),z.updateMatrixWorld(),u.setFromProjectionMatrix(m.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse));let W=Ar.length+1;s.children.forEach((V,ee)=>{let q=-1,N=0;for(let te=0,J=ee*W;te<W;te++,J++)I[J+1]>I[J]&&(_t.whole||S5(u.planes,ee-1,i.x,i.y,Zm(te+1,_t.reach),p[J]-.05,v[J],Zm(te,_t.reach)))&&(q<0&&(q=te),N=te);if(V.visible=q>=0,!V.visible)return;let U=l[ee][q],oe=I[ee*W+q],ne=I[ee*W+N+1]-oe;(U.userData.from!==oe||U.userData.filled!==g)&&B(U,oe,ne),U.instanceCount=ne,V.geometry=U})}}}}var rc=8;function fp({groundY:e,every:o=.2,radius:n=.7,fade:t=1.5}){let a=Array.from({length:rc},()=>new bt(0,0,-1e4,0)),r={uPart:{value:a},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new bt(1,1,-1,-1)}},A=-1e9,f=NaN,m=NaN,u=()=>{for(let i of a)i.set(0,0,-1e4,0);A=-1e9};function d(i,s){if(r.uPartNow.value=s,Math.hypot(i.x-f,i.z-m)>2.5&&u(),f=i.x,m=i.z,i.y-e(i.x,i.z)>2.6)a[0].w=0;else{if(s-A>o&&a[0].w>0&&Math.hypot(i.x-a[1].x,i.z-a[1].y)>.05){for(let c=rc-1;c>1;c--)a[c].copy(a[c-1]);a[1].set(i.x,i.z,s,1),A=s}a[0].set(i.x,i.z,s,1)}let h=r.uPartBox.value;h.set(1e9,1e9,-1e9,-1e9);for(let c of a)c.w>0&&s-c.z<t&&(h.x=Math.min(h.x,c.x-n),h.y=Math.min(h.y,c.y-n),h.z=Math.max(h.z,c.x+n),h.w=Math.max(h.w,c.y+n))}return{uniforms:r,update:d,clear:u,on:r.uPartOn}}var ac=(e=.7,o=1.5)=>`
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
`;var Ot=1,sc=2.2,M5=e=>Math.pow(sc/Math.max(e,sc),1.45),Q5={desk:[[2.4,6],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[2.4,4],[3.6,4],[5.2,3],[7.5,3],[10.5,2],[15,2]]},Ap={desk:1800,phone:1e3},R5=e=>Q5[e].map(([o,n],t,a)=>{let r=t?a[t-1][0]:0;return{to:o,pairs:n,from:r,blades:Math.ceil(Ap[e]*M5(r))}});function up(e,o,n,t=320){let a=new Uint16Array(t*t*2),r=ks.toHalfFloat;for(let f=0,m=0;f<t;f++)for(let u=0;u<t;u++){let d=e.x+(u+.5)/t*e.z,i=e.y+(f+.5)/t*e.w,s=o(d,i);a[m++]=r(s),a[m++]=r(s>.02?Math.max(-.5,Math.min(1,n(d,i))):-.5)}let A=new qo(a,t,t,bn,zo);return A.magFilter=A.minFilter=Yt,A.generateMipmaps=!1,A.needsUpdate=!0,A.name="turf-map",A}var k5=`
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
  float d=length(vec3(off,cameraPosition.y-soil.r)), share=pow(${sc.toFixed(1)}/max(d,${sc.toFixed(1)}),1.45);
  float grow=clamp((share-rank)/(.30*share),0.,1.)*(1.-smoothstep(.62,1.,d/uReach));
  if(grow<=0.||soil.g<=.01)return;
  float sink, slim, held=groundBladeScale(root,d,sink,slim);

  vec2 trod=footTraffic(root); float worn=dot(trod,vec2(.69,.31)), tough=.55*tuft.y+.45*h.x;
  if(worn>.002){ if(worn>.215+.24*tough*tough*tough+.09*tough)return; held=mix(1.,.46,smoothstep(.02,.36,worn))*(.72+.56*tuft.y); sink=-.05*smoothstep(.23,.69,worn); }
  float swell=.5+.5*sin(.74*root.x+.48*root.y)*sin(.58*root.y-.32*root.x);
  float L=(.130+.17*h.y*h.y+.060*h.x)*(.62+.72*tuft.z)*(.80+.40*swell)*held*grow*smoothstep(.0,.28,soil.g)*mix(.66,1.,smoothstep(.05,.36,soil.r))*smoothstep(.008+.034*tuft.y,.030+.045*tuft.y,soil.r);
  if(L<.012)return;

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
  vC=c*sceneTurfLight(lit)*sceneTurfTint(lit);
}
`,T5=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.+.085*vAcross),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function D5(e,o,n,t,a,r){let A=n.at(-1).to,f=Math.floor((e.x-A)/Ot),m=Math.floor((e.x+A)/Ot),u=Math.floor((e.z-A)/Ot),d=Math.floor((e.z+A)/Ot),i=[];for(let s=f;s<=m;s++)for(let h=u;h<=d;h++){let c=s*Ot,p=h*Ot,v=t(c,p),I=a(c,p);if(I<v)continue;let w=Math.max(c-e.x,0,e.x-c-Ot),x=Math.max(p-e.z,0,e.z-p-Ot),b=Math.max(v-e.y,0,e.y-I),E=Math.hypot(w,b,x);E>=A||o&&!o.every(({normal:g,constant:l})=>g.x*(c+(g.x>0?Ot+.2:-.2))+g.y*(g.y>0?I+.35:v)+g.z*(p+(g.z>0?Ot+.2:-.2))+l>0)||i.push({x:c,z:p,d:E,level:n.findIndex(g=>E<g.to)})}i.sort((s,h)=>s.d-h.d);for(let s of i)r(s);return i.length}function dp(e,o,n,t){o.uTurf.value=n;let a=R5(e),r=new qt,A=new je,f=new io,m=new Te;r.name="fine_turf";let u=new kt({side:ot,defines:{SHADE_AT_POINTS:1},vertexShader:Tr+nr+ac()+ni+hh+k5,fragmentShader:T5,uniforms:{...o,uMost:{value:Ap[e]},uReach:{value:a.at(-1).to},uPx:{value:.001}}});u.name="fine turf";let d=n.image.width,i=ks.fromHalfFloat,s=new Map,h=(E,g)=>Math.round(E/Ot)*4096+Math.round(g/Ot);{let E=n.image.data;for(let g=0;g<d;g++)for(let l=0;l<d;l++){let y=(g*d+l)*2,B=i(E[y]);if(i(E[y+1])<=0||B<.05)continue;let C=t.x+(l+.5)/d*t.z,S=t.y+(g+.5)/d*t.w,Q=h(Math.floor(C/Ot)*Ot,Math.floor(S/Ot)*Ot),k=s.get(Q);k?(k[0]=Math.min(k[0],B),k[1]=Math.max(k[1],B)):s.set(Q,[B,B])}}let c=(E,g)=>s.get(h(E,g))?.[0]??1,p=(E,g)=>s.get(h(E,g))?.[1]??0,v=a.map(E=>{let g=new qi,l=[],y=[],B=Math.ceil(Math.PI*((E.to/Ot+1.5)**2-Math.max(0,E.from/Ot-1)**2));for(let Q=0;Q<E.pairs;Q++){let k=Q/(E.pairs-1);l.push(k,-1,0,k,1,0),Q&&(y.push(Q*2-2,Q*2-1,Q*2),Q<E.pairs-1&&y.push(Q*2-1,Q*2+1,Q*2))}g.setAttribute("position",new Ye(l,3)),g.setIndex(y);let C=new nA(new Float32Array(B*4),4,!1,E.blades);C.setUsage(Ia),g.setAttribute("aSquare",C),g.instanceCount=0;let S=new Qe(g,u);return S.name="fine_turf",S.frustumCulled=S.castShadow=S.matrixAutoUpdate=!1,S.raycast=()=>{},S.renderOrder=-1,S.layers.set(gi),r.add(S),{m:S,g,squares:C,most:B,count:0,blades:E.blades}}),I=()=>{for(let E of v)E.m.visible=E.count>0,E.g.instanceCount=E.count*E.blades,E.count&&(E.squares.clearUpdateRanges(),E.squares.addUpdateRange(0,E.count*4),E.squares.needsUpdate=!0)},w=new Map,x=(E,g)=>{let l=h(E,g),y=w.get(l);return y||w.set(l,y=new ct(new Z(E-.15,c(E,g)-.05,g-.15),new Z(E+Ot+.15,p(E,g)+.5,g+Ot+.15))),y},b={group:r,levels:a,material:u,on:!0,squares:0,update(E,g){if(r.visible=b.on&&E.position.y<24,!!r.visible){E.layers.enable(gi),E.updateMatrixWorld(),f.setFromProjectionMatrix(A.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse)),g.getDrawingBufferSize(m),u.uniforms.uPx.value=2/(E.projectionMatrix.elements[5]*m.y);for(let l of v)l.count=0;b.squares=D5(E.position,f.planes,a,c,p,({x:l,z:y,level:B})=>{let C=v[B];if(C.count>=C.most)return;let S=Math.sin(l*12.9898+y*78.233)*43758.5453;C.squares.array.set([l,y,S-Math.floor(S),C.blades],C.count++*4)}),I()}},cut(E){if(!(!E||!r.visible)){b.squares=0;for(let g of v){let l=g.squares.array,y=0;for(let B=0;B<g.count;B++){let C=B*4;E.hides(x(l[C],l[C+1]))||(y!==B&&l.copyWithin(y*4,C,C+4),y++)}g.count=y,b.squares+=y}I()}}};return b}var z5=2.823529411764706,_5=2,L5=130,If=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function hp(e,o,n=0,t=65536){let{nb:a,cnt:r,pat:A,root:f,phase:m,pos:u,hf:d,col:i}=e,s=new Uint32Array(a+1),h=new Map,c=new Map;for(let E=0;E<a;E++)s[E+1]=s[E]+r[E];let p=E=>A[E]*16+r[E],v=(E,g)=>(E+512)*1024+g+512,I=E=>[f[E*3]*1,f[E*3+2]*.68];for(let E=0;E<a;E++)if(m[E]<o){let[g,l]=I(E),y=v(Math.floor(g/256),Math.floor(l/256)),B=h.get(y);B||h.set(y,B=[]),B.push(E),B=c.get(p(E)),B||c.set(p(E),B=[]),B.push(E)}let w=new Float32Array(a);for(let E=0;E<a;E++)if(m[E]<o){let g=255;for(let l=s[E];l<s[E+1];l++)g=Math.min(g,d[l*4]);w[E]=g*z5}let x=(E,g,l)=>{let y=f[E*3+1]*.033,B=Math.floor(g/256),C=Math.floor(l/256),S=0,Q=0;for(let k=B-1;k<=B+1;k++)for(let z=C-1;z<=C+1;z++)for(let T of h.get(v(k,z))||[]){if(w[T]>600)continue;let R=f[T*3]*1-g,D=f[T*3+2]*.68-l,M=1/(R*R+D*D+900);S+=M*(f[T*3+1]*.033-w[T]),Q+=M}return Q?y-S/Q:0},b=0;for(let E=0;E<a;E++){if(m[E]<o||m[E]>=t)continue;let[g,l]=I(E),y=If(n+E),B=If(n+E+1540483477),C=y*6.283185307179586,S=380+380*B,Q=g+S*Math.cos(C),k=l+S*Math.sin(C),z=p(E),T=-1,R=1/0,D=Math.floor(Q/256),M=Math.floor(k/256),_=x(E,g,l);if(_>L5)continue;for(let W=0;W<=3&&(W-1)*256<R;W++)for(let V=D-W;V<=D+W;V++)for(let ee=M-W;ee<=M+W;ee++)if(Math.max(Math.abs(V-D),Math.abs(ee-M))===W)for(let q of h.get(v(V,ee))||[]){if(p(q)!==z)continue;let N=Math.hypot(f[q*3]*1-Q,f[q*3+2]*.68-k)+_5*Math.abs(w[q]-_);N<R&&(R=N,T=q)}if(T<0){let W=c.get(z);if(!W)continue;T=W[Math.floor(B*W.length)]}let O=(If(n+E+461845907)-.5)*.9,F=Math.cos(O),H=Math.sin(O),G=s[E]*4,L=s[T]*4,P=r[E]*4;for(let W=0;W<P;W+=4){let V=u[L+W],ee=u[L+W+2];u[G+W]=Math.round(F*V+H*ee),u[G+W+1]=u[L+W+1],u[G+W+2]=Math.round(F*ee-H*V),d[G+W]=d[L+W],i[G+W]=i[L+W],i[G+W+1]=i[L+W+1],i[G+W+2]=i[L+W+2]}b++}return b}var Qf="ISOLA_meadow_codec",F5=843271497,Sf=11,ic=1<<Sf,mp=1<<23,cc=64,Mf=cc+88,H5=0,N5=1,P5=11,G5=12,O5=13,W5=14,U5=24,xp=32,yp=xp+128,wp=yp+64,Ep=wp+48,pp=Ep+8;var gp=e=>e>>>1^-(e&1),q5=255/720,bp=8192,Rf=32768,V5=e=>{let o=Math.imul(e^e>>>16^1013904242,73244475);return o=Math.imul(o^o>>>15,739982445),o^=o>>>14,(o>>>8)%65535};function lc(e,o,n){e[o]=n-.5,e[o+1]=n+.5}function Ac(e,o,n,t){return Math.round((n-(e[o]+e[o+1])*.5)*t)}function fc(e,o,n,t,a){let r=Ac(e,o,n,a),A=n-.5-r*t,f=n+.5-r*t,m=A>e[o]?A:e[o],u=f<e[o+1]?f:e[o+1];return m<u?(e[o]=m,e[o+1]=u,!0):(e[o]=A,e[o+1]=f,!1)}var K5=(e,o)=>e>>o&1&&e>>o+1===0;function Cf(e,o,n,t,a,r,A){let f=new Float64Array(2),m=!1;for(let u=0;u<n;u++){if(K5(A,u))continue;if(!m){lc(f,0,e[(o+u)*4+t]),m=!0;continue}let d=e[(o+u)*4+t],i=Ac(f,0,d,r),s=Math.round(i*a+f[0]),h=Math.round(i*a+f[1]);if(d!==s&&(d!==h||h===s)||!fc(f,0,d,a,r))return 0}return 1}function Y5(e,o,n){let t=255;for(let r=0;r<n;r++)e[(o+r)*4]<t&&(t=e[(o+r)*4]);let a=0;for(let r=0;r<n;r++)e[(o+r)*4]===t&&(a|=1<<r);return a}function j5(e,o,n,t){let{nb:a,cnt:r,pat:A,root:f}=n,m=0,u=0,d=0;for(let s=0;s<a;s++){let h=r[s]=e.res(H5,8,r[s]);A[s]=e.res(N5+(h<9?h:9),0,A[s]),m=f[s*3]=e.res(P5,m,f[s*3]),u=f[s*3+1]=e.res(G5,u,f[s*3+1]),d=f[s*3+2]=e.res(O5,d,f[s*3+2])}let i=new Uint32Array(a+1);for(let s=0;s<a;s++)i[s+1]=i[s]+r[s];vp(e,n,t,i,!0),o&&vp(o,n,t,i,!1)}function vp(e,o,n,t,a){let{nb:r,cnt:A,pat:f,phase:m,pos:u,hf:d,col:i}=o,s=e.enc,h=n.w,c=n.cw,p=n.cs,v=[n.step[0],n.step[2],n.step[1]],I=v.map(C=>1/C),w=new Float64Array(24),x=new Float64Array(32),b=new Float64Array(6),E=new Float64Array(3),g=[];for(let C of Object.keys(h)){let S=new Float64Array(256);h[C].forEach((Q,k)=>{Q&&Q.forEach((z,T)=>z.forEach((R,D)=>{S[(k*4+T)*8+D]=R}))}),g[C]=S}let l=128,y=128,B=128;for(let C=0;C<r;C++){if(m[C]<bp!==a)continue;let S=t[C],Q=A[C],k=f[C],z=k===0&&Q===8?0:1,T=g[k],R=c[k],D=e.res(W5+(Q<9?Q:9),3,s?Y5(d,S,Q):0),M=e.res(U5+z,5,s?Cf(u,S,Q,0,v[0],I[0],D)|Cf(u,S,Q,1,v[1],I[1],D)<<1|Cf(u,S,Q,2,v[2],I[2],D)<<2:0),_=0,O=0,F=0,H=!1;for(let P=0;P<Q;P++){let W=(S+P)*4,V=D>>P&1,ee=V&&D>>P+1===0,q=xp+(z*8+(P<7?P:7))*8;if(ee)u[W]=e.res(q+6,-_,u[W]),u[W+2]=e.res(q+6,-F,u[W+2]),u[W+1]=e.res(q+6,-O,u[W+1]);else{if(P===0)E[0]=0,E[1]=0,E[2]=0;else if(T){let ne=w[0],te=w[1],J=w[2],K=P*32;for(let Y=1;Y<P;Y++){let se=x[Y*4],ie=x[Y*4+1],re=x[Y*4+2],fe=T[K+Y-1],Ae=T[K+8+Y-1];ne+=fe*se-Ae*re,J+=fe*re+Ae*se,te+=T[K+16+Y-1]*ie+T[K+24+Y-1]*x[Y*4+3]}E[0]=ne,E[1]=te,E[2]=J}else E[0]=w[(P-1)*3],E[1]=w[(P-1)*3+1],E[2]=w[(P-1)*3+2];for(let ne=0;ne<3;ne++){let te=W+ne;if(H&&M>>ne&1){let J=v[ne],K=e.res(q+3+ne,Ac(b,ne*2,E[ne],I[ne]),s?Ac(b,ne*2,u[te],I[ne]):0),Y=K*J+b[ne*2],se=K*J+b[ne*2+1],ie=Math.round(Y),re=Math.round(se);if(ie===re)u[te]=ie;else{let fe=(ie+.5-Y)/(se-Y),Ae=fe<0?0:fe>=1?7:Math.floor(fe*8);u[te]=ie+e.res(Ep+Ae,0,u[te]-ie)}}else u[te]=e.res(q+ne,Math.round(E[ne]),u[te])}}let N=u[W],U=u[W+1],oe=u[W+2];if(w[P*3]=N,w[P*3+1]=U,w[P*3+2]=oe,P){let ne=N-w[0],te=oe-w[2];x[P*4]=ne,x[P*4+1]=U-w[1],x[P*4+2]=te,x[P*4+3]=Math.sqrt(ne*ne+te*te)}V&&(_+=N,O+=U,F+=oe),!ee&&(H?(M&1&&fc(b,0,N,v[0],I[0]),M&2&&fc(b,2,U,v[1],I[1]),M&4&&fc(b,4,oe,v[2],I[2])):(lc(b,0,N),lc(b,2,U),lc(b,4,oe),H=!0))}let G=-1;for(let P=0;P<Q;P++){let W=(S+P)*4,V=D>>P&1,ee=yp+(z*8+(P<7?P:7))*4,q;if(V&&G>=0)q=e.res(ee,G,d[W]);else{let N=-1,U=-1;for(let ne=P-1;ne>=0;ne--){let te=d[(S+ne)*4];if(te>0&&te<255){N=ne;break}U<0&&(U=ne)}let oe=N>=0?1:2;if(N<0&&(N=U),N>=0){let ne=Math.round(d[(S+N)*4]+q5*(w[P*3+1]-w[N*3+1]));ne=ne<0?0:ne>255?255:ne,q=e.res(ee+oe,ne,d[W])}else q=e.res(ee+3,0,d[W])}d[W]=q,V&&G<0&&(G=q)}let L=S*4;for(let P=0;P<Q;P++){let W=(S+P)*4,V=z*8+(P<7?P:7),ee=wp+V*3,q=R&&R[P],N,U,oe;if(P===0)N=y,U=l,oe=B;else if(q){let se=i[L],ie=i[L+1],re=i[L+2],fe=q[0],Ae=q[1],we=q[2];U=se+fe[P-1],N=ie+Ae[P-1],oe=re+we[P-1];for(let Ee=1;Ee<P;Ee++){let ve=L+Ee*4;U+=fe[Ee-1]*(i[ve]-se),N+=Ae[Ee-1]*(i[ve+1]-ie),oe+=we[Ee-1]*(i[ve+2]-re)}}else U=i[W-4],N=i[W-3],oe=i[W-2];let ne=e.res(ee+1,Math.round(N),i[W+1]),te=ne-N,J=p[V],K=e.res(ee,Math.round(U+J[0]*te),i[W]),Y=e.res(ee+2,Math.round(oe+J[1]*te),i[W+2]);i[W]=K,i[W+1]=ne,i[W+2]=Y,P===0&&(l=K,y=ne,B=Y)}}}function Bp(e){let o=0,n=()=>{let A=0,f=0,m;do m=e[o++],A+=(m&127)*2**f,f+=7;while(m&128);return A},t=new Uint32Array(pp*Mf),a=new Uint8Array(pp*ic),r=n();for(let A=0;A<r;A++){let f=n(),m=n(),u=0,d=0;for(let i=0;i<m;i++){u+=n();let s=n();t[f*Mf+u]=s|d<<16,a.fill(u,f*ic+d,f*ic+d+s),d+=s}}return{fc:t,lut:a}}var uc=class{constructor(o,n,t){this.enc=!1,this.fc=o.fc,this.lut=o.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=t,this.bp=0,this.acc=0,this.nacc=0}raw(o){for(;this.nacc<o;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<o)-1;return this.acc>>>=o,this.nacc-=o,n}res(o,n){let t=this.x,a=t&ic-1,r=this.lut[o<<Sf|a],A=this.fc[o*Mf+r];if(t=(A&65535)*(t>>>Sf)+a-(A>>>16),t<mp){let u=this.buf;do t=(t<<8|u[this.p++])>>>0;while(t<mp)}if(this.x=t,r<cc)return n+gp(r);let f=r-cc,m=f>>2;return n+gp(((4|f&3)<<m|this.raw(m))+cc-4)}};function Ip(e){let o=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(o.buffer,o.byteOffset,o.byteLength);if(n.getUint32(0,!0)!==F5)throw new Error("meadow codec: not a packed meadow (or an older one)");let t=n.getUint32(4,!0),a=JSON.parse(new TextDecoder().decode(o.subarray(8,8+t)));return a.body=8+t,a}function J5(e,o){return{nb:e,nv:o,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(o*4),hf:new Uint8Array(o*4),col:new Uint8Array(o*4)}}function Cp(e,o,n,t,a,r=!1){let A=J5(n.nb,n.nv);for(let f=0;f<n.nb;f++)A.phase[f]=V5(n.b0+f);return j5(new uc(e,t.rans,t.bits),a?new uc(e,a.rans,a.bits):null,A,o),r&&!a&&hp(A,bp,n.b0,r===!0?65536:r),X5(A)}var Sp={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function X5(e){let{nb:o}=e,n=new Int16Array(o*4),t=new Uint16Array(o*2),a=new Uint8Array(o*4),r=new Uint8Array(o*4);for(let A=0;A<o;A++)n[A*4]=e.root[A*3],n[A*4+1]=e.root[A*3+1],n[A*4+2]=e.root[A*3+2],t[A*2]=e.phase[A],a[A*4]=e.cnt[A],r[A*4]=e.pat[A];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:t.buffer,count:a.buffer,pattern:r.buffer}}function kf(e,o,n,t){let a=o instanceof Uint8Array?o:new Uint8Array(o),r=e.body+e.tablesLength+t.a,A={rans:a.subarray(r,r+t.aRans),bits:a.subarray(r+t.aRans,r+t.aRans+t.aBits)},f=null;if(n){let m=n instanceof Uint8Array?n:new Uint8Array(n);f={rans:m.subarray(t.b,t.b+t.bRans),bits:m.subarray(t.b+t.bRans,t.b+t.bRans+t.bBits)}}return{a:A,b:f}}function Tf(e,o){return(o instanceof Uint8Array?o:new Uint8Array(o)).subarray(e.body,e.body+e.tablesLength)}function $5(e){let o={},n=[];for(let[t,[a,r,A]]of Object.entries(Sp)){let f=a*r,m=A==="b",u=new Uint8Array((m?e.nb:e.nv)*f);n.push({name:t,dst:u,stride:f,blade:m}),o[t]=u.buffer}return{views:o,put(t,a){let r=e.segments[t];for(let{name:A,dst:f,stride:m,blade:u}of n)f.set(new Uint8Array(a[A]),(u?r.b0:r.v0)*m)}}}var Mp=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function Z5(e,o,{workerUrl:n,workers:t=4,twins:a=!1}={}){let r=Ip(e),A=r.segments,f=Math.min(A.length,t),m=$5(r),u=async()=>{let i=Bp(Tf(r,e));for(let[s,h]of A.entries()){await new Promise(v=>setTimeout(v,0));let{a:c,b:p}=kf(r,e,o,h);m.put(s,Cp(i,r.params,h,c,p,a))}return{header:r,views:m.views}};if(!n||f<1||typeof Worker>"u")return u();let d=[];try{await new Promise((i,s)=>{let h=0,c=0,p=v=>{if(h>=A.length)return;let I=h++,{a:w,b:x}=kf(r,e,o,A[I]),b={i:I,seg:A[I],params:r.params,twins:a,a:Mp(w),b:Mp(x)};v.tables||(b.tables=Tf(r,e).slice(),v.tables=!0),v.postMessage(b,[b.a.rans.buffer,b.a.bits.buffer,...b.b?[b.b.rans.buffer,b.b.bits.buffer]:[],...b.tables?[b.tables.buffer]:[]])};for(let v=0;v<f;v++){let I=new Worker(n,{type:"module"});I.onmessage=({data:w})=>{if(w.error){s(new Error("meadow worker: "+w.error));return}try{m.put(w.i,w.views)}catch(x){s(x);return}++c===A.length?i():p(I)},I.onerror=w=>s(w.error||new Error("meadow worker: "+(w.message||"failed to start"))),d.push(I),p(I)}})}catch(i){return console.warn("meadow: decoding on the main thread ("+i.message+")"),u()}finally{for(let i of d)i.terminate()}return{header:r,views:m.views}}var dc=class{constructor(o,n){this.name=Qf,this.parser=o,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(o){let n=this.parser.json.bufferViews[o].extensions?.[Qf];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(t=>{let a=performance.now();return Z5(t,this.opts.rest,this.opts).then(r=>(this.ms=performance.now()-a,r))})),this.decoded.then(t=>t.views[n.stream])):null}};async function Qp(e,o,n,t){let a=new Uint32Array(e.count+1),r=new Uint16Array(e.count),A=0;for(let f=0;f<e.count;f++){f&&!(f&16383)&&await t();let m=e.getX(f);a[f+1]=a[f]+m,r[f]=Math.round(o.getX(f)*65535),(!n||r[f]<32768||r[f]===65535)&&(A+=m)}return{fileStart:a,bph:r,capacity:A}}async function Rp(e,o,n,t,a=!1){let r=e.position,A=e.color,f=e._height4;if(Object.keys(e).length!==3||!r?.normalized||!A?.normalized||!f?.normalized||r.itemSize!==3||A.itemSize!==3||f.itemSize!==4||r.data?.stride!==4||A.data?.stride!==4||r.offset||A.offset||f.isInterleavedBufferAttribute||r.count!==A.count||r.count!==f.count||!(r.array instanceof Int16Array&&A.array instanceof Uint8Array&&f.array instanceof Uint8Array))return null;let m=r.array,u=A.array,d=f.array,i=o.length-1,s=o[i],h=a||s===r.count,c=h?m:new Int16Array(3*s),p=h?u:new Uint8Array(4*s);function v(I,w){let x=3*o[I],b=4*o[I];for(let E=I;E<w;E++){let g=4*o[E+1];for(let l=4*n[E];b<g;l+=4)c[x++]=m[l],c[x++]=m[l+1],c[x++]=m[l+2],p[b++]=u[l],p[b++]=u[l+1],p[b++]=u[l+2],p[b++]=d[l]}}for(let I=0;I<i;I+=8192)I&&await t(),v(I,Math.min(I+8192,i));return{position:new Be(c.subarray(0,3*s),3,!0),paint(I,w,x){let b=new oA(p.subarray(4*w,4*x),4);I.setAttribute("color",new Wn(b,3,0,!0)),I.setAttribute("_height4",new Wn(b,1,3,!0))}}}var ey=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let o=this.workerCreator();o.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=o}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,o){let n=this.workersResolve[e];if(n&&n(o),this.queue.length){let{resolve:t,msg:a,transfer:r}=this.queue.shift();this.workersResolve[e]=t,this.workers[e].postMessage(a,r)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,o){return new Promise(n=>{let t=this._getIdleWorker();t!==-1?(this._initWorker(t),this.workerStatus|=1<<t,this.workersResolve[t]=n,this.workers[t].postMessage(e,o)):this.queue.push({resolve:n,msg:e,transfer:o})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},ty=0,kp=2,oy=1,Tp=2,ny=0,ry=1,ay=10,sy=0,_p=9,Lp=15,Fp=16,Hp=22,Np=37,Pp=43,Gp=76,Op=83,Wp=97,Up=100,qp=103,Vp=109,Kp=165,Yp=166,iy=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},vi=class{constructor(e,o,n,t){this._dataView=new DataView(e.buffer,e.byteOffset+o,n),this._littleEndian=t,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_skip(e){return this._offset+=e,this}_scan(e,o=0){let n=this._offset,t=0;for(;this._dataView.getUint8(this._offset)!==o&&t<e;)t++,this._offset++;return t<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,t)}},Wb=new Uint8Array([0]),Bo=[171,75,84,88,32,50,48,187,13,10,26,10];function Dp(e){return typeof TextDecoder<"u"?new TextDecoder().decode(e):Buffer.from(e).toString("utf8")}function cy(e){let o=new Uint8Array(e.buffer,e.byteOffset,Bo.length);if(o[0]!==Bo[0]||o[1]!==Bo[1]||o[2]!==Bo[2]||o[3]!==Bo[3]||o[4]!==Bo[4]||o[5]!==Bo[5]||o[6]!==Bo[6]||o[7]!==Bo[7]||o[8]!==Bo[8]||o[9]!==Bo[9]||o[10]!==Bo[10]||o[11]!==Bo[11])throw new Error("Missing KTX 2.0 identifier.");let n=new iy,t=17*Uint32Array.BYTES_PER_ELEMENT,a=new vi(e,Bo.length,t,!0);n.vkFormat=a._nextUint32(),n.typeSize=a._nextUint32(),n.pixelWidth=a._nextUint32(),n.pixelHeight=a._nextUint32(),n.pixelDepth=a._nextUint32(),n.layerCount=a._nextUint32(),n.faceCount=a._nextUint32();let r=a._nextUint32();n.supercompressionScheme=a._nextUint32();let A=a._nextUint32(),f=a._nextUint32(),m=a._nextUint32(),u=a._nextUint32(),d=a._nextUint64(),i=a._nextUint64(),s=new vi(e,Bo.length+t,3*r*8,!0);for(let D=0;D<r;D++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+s._nextUint64(),s._nextUint64()),uncompressedByteLength:s._nextUint64()});let h=new vi(e,A,f,!0),c={vendorId:h._skip(4)._nextUint16(),descriptorType:h._nextUint16(),versionNumber:h._nextUint16(),descriptorBlockSize:h._nextUint16(),colorModel:h._nextUint8(),colorPrimaries:h._nextUint8(),transferFunction:h._nextUint8(),flags:h._nextUint8(),texelBlockDimension:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],bytesPlane:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],samples:[]},p=(c.descriptorBlockSize/4-6)/4;for(let D=0;D<p;D++){let M={bitOffset:h._nextUint16(),bitLength:h._nextUint8(),channelType:h._nextUint8(),samplePosition:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&M.channelType?(M.sampleLower=h._nextInt32(),M.sampleUpper=h._nextInt32()):(M.sampleLower=h._nextUint32(),M.sampleUpper=h._nextUint32()),c.samples[D]=M}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(c);let v=new vi(e,m,u,!0);for(;v._offset<u;){let D=v._nextUint32(),M=v._scan(D),_=Dp(M),O=v._scan(D-M.byteLength);n.keyValue[_]=_.match(/^ktx/i)?Dp(O):O,v._offset%4&&v._skip(4-v._offset%4)}if(i<=0)return n;let I=new vi(e,d,i,!0),w=I._nextUint16(),x=I._nextUint16(),b=I._nextUint32(),E=I._nextUint32(),g=I._nextUint32(),l=I._nextUint32(),y=[];for(let D=0;D<r;D++)y.push({imageFlags:I._nextUint32(),rgbSliceByteOffset:I._nextUint32(),rgbSliceByteLength:I._nextUint32(),alphaSliceByteOffset:I._nextUint32(),alphaSliceByteLength:I._nextUint32()});let B=d+I._offset,C=B+b,S=C+E,Q=S+g,k=new Uint8Array(e.buffer,e.byteOffset+B,b),z=new Uint8Array(e.buffer,e.byteOffset+C,E),T=new Uint8Array(e.buffer,e.byteOffset+S,g),R=new Uint8Array(e.buffer,e.byteOffset+Q,l);return n.globalData={endpointCount:w,selectorCount:x,imageDescs:y,endpointsData:k,selectorsData:z,tablesData:T,extendedData:R},n}var Df,ur,Pf,zf={env:{emscripten_notify_memory_growth:function(e){Pf=new Uint8Array(ur.exports.memory.buffer)}}},ly=class{init(){return Df||(Df=typeof fetch<"u"?fetch("data:application/wasm;base64,"+zp).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,zf)).then(this._init):WebAssembly.instantiate(Buffer.from(zp,"base64"),zf).then(this._init),Df)}_init(e){ur=e.instance,zf.env.emscripten_notify_memory_growth(0)}decode(e,o=0){if(!ur)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,t=ur.exports.malloc(n);Pf.set(e,t),o=o||Number(ur.exports.ZSTD_findDecompressedSize(t,n));let a=ur.exports.malloc(o),r=ur.exports.ZSTD_decompress(a,o,t,n),A=Pf.slice(a,a+r);return ur.exports.free(t),ur.exports.free(a),A}},zp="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",_f=new WeakMap,Lf=0,Ff,Aa=class xi extends fA{constructor(o){super(o),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new ey,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(o){return this.transcoderPath=o,this}setWorkerLimit(o){return this.workerPool.setWorkerLimit(o),this}async detectSupportAsync(o){return this.workerConfig={astcSupported:await o.hasFeatureAsync("texture-compression-astc"),etc1Supported:await o.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await o.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await o.hasFeatureAsync("texture-compression-bc"),bptcSupported:await o.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await o.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(o){return o.isWebGPURenderer===!0?this.workerConfig={astcSupported:o.hasFeature("texture-compression-astc"),etc1Supported:o.hasFeature("texture-compression-etc1"),etc2Supported:o.hasFeature("texture-compression-etc2"),dxtSupported:o.hasFeature("texture-compression-bc"),bptcSupported:o.hasFeature("texture-compression-bptc"),pvrtcSupported:o.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:o.extensions.has("WEBGL_compressed_texture_astc"),etc1Supported:o.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:o.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:o.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:o.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:o.extensions.has("WEBGL_compressed_texture_pvrtc")||o.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let o=new Ui(this.manager);o.setPath(this.transcoderPath),o.setWithCredentials(this.withCredentials);let n=o.loadAsync("basis_transcoder.js"),t=new Ui(this.manager);t.setPath(this.transcoderPath),t.setResponseType("arraybuffer"),t.setWithCredentials(this.withCredentials);let a=t.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([n,a]).then(([r,A])=>{let f=xi.BasisWorker.toString(),m=["/* constants */","let _EngineFormat = "+JSON.stringify(xi.EngineFormat),"let _TranscoderFormat = "+JSON.stringify(xi.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(xi.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",f.substring(f.indexOf("{")+1,f.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([m])),this.transcoderBinary=A,this.workerPool.setWorkerCreator(()=>{let u=new Worker(this.workerSourceURL),d=this.transcoderBinary.slice(0);return u.postMessage({type:"init",config:this.workerConfig,transcoderBinary:d},[d]),u})}),Lf>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Lf++}return this.transcoderPending}load(o,n,t,a){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new Ui(this.manager);r.setResponseType("arraybuffer"),r.setWithCredentials(this.withCredentials),r.load(o,A=>{if(_f.has(A))return _f.get(A).promise.then(n).catch(a);this._createTexture(A).then(f=>n?n(f):null).catch(a)},t,a)}_createTextureFrom(o,n){let{faces:t,width:a,height:r,format:A,type:f,error:m,dfdFlags:u}=o;if(f==="error")return Promise.reject(m);let d;if(n.faceCount===6)d=new cA(t,A,Ao);else{let i=t[0].mipmaps;d=n.layerCount>1?new iA(i,a,r,n.layerCount,A,Ao):new qc(i,a,r,A,Ao)}return d.minFilter=t[0].mipmaps.length===1?Yt:Fi,d.magFilter=Yt,d.generateMipmaps=!1,d.needsUpdate=!0,d.colorSpace=jp(n),d.premultiplyAlpha=!!(u&oy),d}async _createTexture(o,n={}){let t=cy(new Uint8Array(o));if(t.vkFormat!==sy)return Ay(t);let a=n,r=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:o,taskConfig:a},[o])).then(A=>this._createTextureFrom(A.data,t));return _f.set(o,{promise:r}),r}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Lf--,this}};Aa.BasisFormat={ETC1S:0,UASTC_4x4:1};Aa.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16};Aa.EngineFormat={RGBAFormat:_o,RGBA_ASTC_4x4_Format:W1,RGBA_BPTC_Format:U1,RGBA_ETC2_EAC_Format:O1,RGBA_PVRTC_4BPPV1_Format:N1,RGBA_S3TC_DXT5_Format:F1,RGB_ETC1_Format:P1,RGB_ETC2_Format:G1,RGB_PVRTC_4BPPV1_Format:H1,RGBA_S3TC_DXT1_Format:L1};Aa.BasisWorker=function(){let e,o,n,t=_EngineFormat,a=_TranscoderFormat,r=_BasisFormat;self.addEventListener("message",function(c){let p=c.data;switch(p.type){case"init":e=p.config,A(p.transcoderBinary);break;case"transcode":o.then(()=>{try{let{faces:v,buffers:I,width:w,height:x,hasAlpha:b,format:E,dfdFlags:g}=f(p.buffer);self.postMessage({type:"transcode",id:p.id,faces:v,width:w,height:x,hasAlpha:b,format:E,dfdFlags:g},I)}catch(v){console.error(v),self.postMessage({type:"error",id:p.id,error:v.message})}});break}});function A(c){o=new Promise(p=>{n={wasmBinary:c,onRuntimeInitialized:p},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function f(c){let p=new n.KTX2File(new Uint8Array(c));function v(){p.close(),p.delete()}if(!p.isValid())throw v(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let I=p.isUASTC()?r.UASTC_4x4:r.ETC1S,w=p.getWidth(),x=p.getHeight(),b=p.getLayers()||1,E=p.getLevels(),g=p.getFaces(),l=p.getHasAlpha(),y=p.getDFDFlags(),{transcoderFormat:B,engineFormat:C}=i(I,w,x,l);if(!w||!x||!E)throw v(),new Error("THREE.KTX2Loader:	Invalid texture");if(!p.startTranscoding())throw v(),new Error("THREE.KTX2Loader: .startTranscoding failed");let S=[],Q=[];for(let k=0;k<g;k++){let z=[];for(let T=0;T<E;T++){let R=[],D,M;for(let O=0;O<b;O++){let F=p.getImageLevelInfo(T,O,k);k===0&&T===0&&O===0&&(F.origWidth%4!==0||F.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),E>1?(D=F.origWidth,M=F.origHeight):(D=F.width,M=F.height);let H=new Uint8Array(p.getImageTranscodedSizeInBytes(T,O,0,B));if(!p.transcodeImage(H,T,O,k,B,0,-1,-1))throw v(),new Error("THREE.KTX2Loader: .transcodeImage failed.");R.push(H)}let _=h(R);z.push({data:_,width:D,height:M}),Q.push(_.buffer)}S.push({mipmaps:z,width:w,height:x,format:C})}return v(),{faces:S,buffers:Q,width:w,height:x,hasAlpha:l,format:C,dfdFlags:y}}let m=[{if:"astcSupported",basisFormat:[r.UASTC_4x4],transcoderFormat:[a.ASTC_4x4,a.ASTC_4x4],engineFormat:[t.RGBA_ASTC_4x4_Format,t.RGBA_ASTC_4x4_Format],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[r.ETC1S,r.UASTC_4x4],transcoderFormat:[a.BC7_M5,a.BC7_M5],engineFormat:[t.RGBA_BPTC_Format,t.RGBA_BPTC_Format],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[r.ETC1S,r.UASTC_4x4],transcoderFormat:[a.BC1,a.BC3],engineFormat:[t.RGBA_S3TC_DXT1_Format,t.RGBA_S3TC_DXT5_Format],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[r.ETC1S,r.UASTC_4x4],transcoderFormat:[a.ETC1,a.ETC2],engineFormat:[t.RGB_ETC2_Format,t.RGBA_ETC2_EAC_Format],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[r.ETC1S,r.UASTC_4x4],transcoderFormat:[a.ETC1],engineFormat:[t.RGB_ETC1_Format],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[r.ETC1S,r.UASTC_4x4],transcoderFormat:[a.PVRTC1_4_RGB,a.PVRTC1_4_RGBA],engineFormat:[t.RGB_PVRTC_4BPPV1_Format,t.RGBA_PVRTC_4BPPV1_Format],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0}],u=m.sort(function(c,p){return c.priorityETC1S-p.priorityETC1S}),d=m.sort(function(c,p){return c.priorityUASTC-p.priorityUASTC});function i(c,p,v,I){let w,x,b=c===r.ETC1S?u:d;for(let E=0;E<b.length;E++){let g=b[E];if(e[g.if]&&g.basisFormat.includes(c)&&!(I&&g.transcoderFormat.length<2)&&!(g.needsPowerOfTwo&&!(s(p)&&s(v))))return w=g.transcoderFormat[I?1:0],x=g.engineFormat[I?1:0],{transcoderFormat:w,engineFormat:x}}return console.warn("THREE.KTX2Loader: No suitable compressed texture format found. Decoding to RGBA32."),w=a.RGBA32,x=t.RGBAFormat,{transcoderFormat:w,engineFormat:x}}function s(c){return c<=2?!0:(c&c-1)===0&&c!==0}function h(c){if(c.length===1)return c[0];let p=0;for(let w=0;w<c.length;w++){let x=c[w];p+=x.byteLength}let v=new Uint8Array(p),I=0;for(let w=0;w<c.length;w++){let x=c[w];v.set(x,I),I+=x.byteLength}return v}};var fy=new Set([_o,bn,Ba]),Hf={[Vp]:_o,[Wp]:_o,[Np]:_o,[Pp]:_o,[qp]:bn,[Op]:bn,[Fp]:bn,[Hp]:bn,[Up]:Ba,[Gp]:Ba,[Lp]:Ba,[_p]:Ba,[Yp]:Oc,[Kp]:Oc},Nf={[Vp]:Wr,[Wp]:zo,[Np]:Ao,[Pp]:Ao,[qp]:Wr,[Op]:zo,[Fp]:Ao,[Hp]:Ao,[Up]:Wr,[Gp]:zo,[Lp]:Ao,[_p]:Ao,[Yp]:Ao,[Kp]:Ao};async function Ay(e){let{vkFormat:o}=e;if(Hf[o]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let n;e.supercompressionScheme===kp&&(Ff||(Ff=new Promise(async r=>{let A=new ly;await A.init(),r(A)})),n=await Ff);let t=[];for(let r=0;r<e.levels.length;r++){let A=Math.max(1,e.pixelWidth>>r),f=Math.max(1,e.pixelHeight>>r),m=e.pixelDepth?Math.max(1,e.pixelDepth>>r):0,u=e.levels[r],d;if(e.supercompressionScheme===ty)d=u.levelData;else if(e.supercompressionScheme===kp)d=n.decode(u.levelData,u.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let i;Nf[o]===Wr?i=new Float32Array(d.buffer,d.byteOffset,d.byteLength/Float32Array.BYTES_PER_ELEMENT):Nf[o]===zo?i=new Uint16Array(d.buffer,d.byteOffset,d.byteLength/Uint16Array.BYTES_PER_ELEMENT):i=d,t.push({data:i,width:A,height:f,depth:m})}let a;if(fy.has(Hf[o]))a=e.pixelDepth===0?new qo(t[0].data,e.pixelWidth,e.pixelHeight):new j1(t[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");a=new qc(t,e.pixelWidth,e.pixelHeight)}return a.mipmaps=t,a.type=Nf[o],a.format=Hf[o],a.colorSpace=jp(e),a.needsUpdate=!0,Promise.resolve(a)}function jp(e){let o=e.dataFormatDescriptor[0];return o.colorPrimaries===ry?o.transferFunction===Tp?uo:q1:o.colorPrimaries===ay?o.transferFunction===Tp?V1:K1:o.colorPrimaries===ny?Wc:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${o.colorPrimaries}"`),Wc)}var Fr=e=>+(e/1048576).toFixed(1),hc="isola-visit";function Jp(e){let o=e.isInterleavedBufferAttribute?e.data:e;return o.array?o.array.BYTES_PER_ELEMENT:o.userData&&o.userData.bpe||(e.normalized?2:4)}function uy(e){let o=new Set,n=0,t={};return e.traverse(a=>{if(!a.isMesh||!a.geometry)return;let r=a.geometry,A=0;for(let m of Object.values(r.attributes)){let u=m.isInterleavedBufferAttribute?m.data:m;o.has(u)||(o.add(u),A+=(m.isInterleavedBufferAttribute?u.stride*u.count:m.count*m.itemSize)*Jp(m))}r.index&&!o.has(r.index)&&(o.add(r.index),A+=r.index.count*Jp(r.index)),n+=A;let f=a.name.replace(/_c\d+(_c\d+)?$/,"")||a.material&&a.material.name||"?";t[f]=(t[f]||0)+A}),{bytes:n,by:t}}function dy(e,o=[]){let n=new Set,t=0,a=[],r=A=>{if(!A||!A.isTexture||A.isRenderTargetTexture||n.has(A)||!A.image)return;n.add(A);let f=A.image,m=f.width||0,u=f.height||0;if(!m||!u)return;let d=m*u*(A.isCompressedTexture?1:4)*(A.generateMipmaps||A.isCompressedTexture&&A.mipmaps&&A.mipmaps.length>1?4/3:1);t+=d,a.push({name:A.name||(f.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:m,h:u,mb:Fr(d)})};e.traverse(A=>{let f=A.material?[].concat(A.material):[];for(let m of f){for(let u of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])r(m[u]);if(m.uniforms)for(let u of Object.values(m.uniforms))r(u&&u.value)}});for(let A of o)r(A);return a.sort((A,f)=>f.mb-A.mb),{bytes:t,list:a}}function Xp(e){let{renderer:o,scene:n}=e,t=[],a=!1,r=null;try{let d=localStorage.getItem(hc);(d==="loading"||d==="ready")&&(r="died while "+d),localStorage.setItem(hc,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(hc,"left")}catch{}});let A=null,f=-1e9,m=(d=!0)=>{let i=performance.now();(d||!A||i-f>1e4)&&(A={geo:uy(n),tex:dy(n,e.extraTextures||[])},f=i);let{geo:s,tex:h}=A,c=(e.targets?e.targets():[]).map(g=>({...g,mb:Fr(g.w*g.h*g.bpp)})),p=+c.reduce((g,l)=>g+l.mb,0).toFixed(1),v=t.slice().sort((g,l)=>g-l),I=v.length?{median:+v[v.length>>1].toFixed(1),p90:+v[Math.floor(v.length*.9)].toFixed(1),n:v.length}:null,w=performance.memory?Fr(performance.memory.usedJSHeapSize):null,x=e.load?e.load():{},b=g=>x[g]===void 0?null:Math.round(x[g]-x.t0),E=o.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+o.getPixelRatio().toFixed(2),canvas:[E.width,E.height],css:[innerWidth,innerHeight],geometryMB:Fr(s.bytes),geometryBy:Object.fromEntries(Object.entries(s.by).sort((g,l)=>l[1]-g[1]).slice(0,12).map(([g,l])=>[g,Fr(l)])),texturesMB:Fr(h.bytes),textures:h.list.slice(0,12),targetsMB:p,targets:c,totalMB:+(Fr(s.bytes)+Fr(h.bytes)+p+(w||0)).toFixed(0),heapMB:w,frame:I,programs:(o.info.programs||[]).length,load:{fetched:b("fetched"),parsed:b("parsed"),meadow:b("meadow"),visited:b("visited"),ready:b("ready"),meadowFetched:b("meadowFetched"),meadowReady:b("meadowReady")},ready:a,lastVisit:r}};window.STATS=()=>m(!0);let u=null;if(e.overlay){u=document.createElement("pre"),u.id="stats",u.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(u);let d=()=>{let i=m(!1),s=i.tier||{};u.textContent=[`${i.build}  ${s.memory?"phone tier":"desktop tier"}${s.touch?" touch":""}  dpr ${i.dpr}  ${i.canvas[0]}x${i.canvas[1]}`,`gpu  geo ${i.geometryMB} + tex ${i.texturesMB} + targets ${i.targetsMB}${i.heapMB!=null?" + heap "+i.heapMB:""} = ${i.totalMB} MB`,`frame ${i.frame?i.frame.median+" ms (p90 "+i.frame.p90+")":"-"}  programs ${i.programs}${s.applied&&s.applied.length?"  ladder "+JSON.stringify(s.applied):""}`,`load  fetch ${i.load.fetched}  parse ${i.load.parsed}  build ${i.load.visited}  ready ${i.load.ready} ms  meadow ${i.load.meadowReady} ms`,i.lastVisit?`last visit: ${i.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(d,1e3),setTimeout(d,100)}return{frame(d){d>0&&d<500&&(t.push(d),t.length>240&&t.shift())},ready(){a=!0;try{localStorage.setItem(hc,"ready")}catch{}},snapshot:m}}function $p({camera:e,grid:o,eye:n=1.8,pad:t=1.3}){let a={grid:o,boxes:[],lines:[],trunk:null,eye:n,pad:t};function r(h){let p=h.geometry.attributes.position;h.updateWorldMatrix(!0,!1);let v=new Z,I=new ct().setFromObject(h),w={N:112,x0:I.min.x,z0:I.min.z,cw:(I.max.x-I.min.x)/112,ch:(I.max.z-I.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let x=0;x<p.count;x++){v.fromBufferAttribute(p,x).applyMatrix4(h.matrixWorld);let b=Math.min(111,Math.max(0,Math.floor((v.x-w.x0)/w.cw))),g=Math.min(111,Math.max(0,Math.floor((v.z-w.z0)/w.ch)))*112+b;v.y>w.h[g]&&(w.h[g]=v.y)}for(let x=0;x<6;x++){let b=w.h.slice();for(let E=0;E<112;E++)for(let g=0;g<112;g++){let l=E*112+g;if(b[l]>-1e8)continue;let y=-1e9;for(let[B,C]of[[1,0],[-1,0],[0,1],[0,-1]]){let S=g+B,Q=E+C;if(S<0||Q<0||S>=112||Q>=112)continue;let k=b[Q*112+S];k>y&&(y=k)}y>-1e8&&(w.h[l]=y)}}for(let x=0;x<12544;x++)w.h[x]<-1e8&&(w.h[x]=0);a.grid=w}function A(h,c){let p=a.grid;if(!p)return 0;let v=(h-p.x0)/p.cw-.5,I=(c-p.z0)/p.ch-.5;if(v<-1||I<-1||v>p.N||I>p.N)return 0;let w=Math.min(p.N-2,Math.max(0,Math.floor(v))),x=Math.min(p.N-2,Math.max(0,Math.floor(I))),b=Math.min(1,Math.max(0,v-w)),E=Math.min(1,Math.max(0,I-x)),g=p.h,l=p.N,y=g[x*l+w]*(1-b)+g[x*l+w+1]*b,B=g[(x+1)*l+w]*(1-b)+g[(x+1)*l+w+1]*b;return y*(1-E)+B*E}let f=new Z,m=new Z;function u(h,c,p){h.updateWorldMatrix(!0,!1),h.geometry.computeBoundingBox();let v=new Z;h.matrixWorld.decompose(new Z,new jt,v);let I=h.geometry.boundingBox.clone();I.min.x-=c/v.x,I.max.x+=c/v.x,I.min.y-=c/v.y,I.max.y+=c/v.y,I.min.z-=c/v.z,I.max.z+=c/v.z,a.boxes.push({mat:h.matrixWorld.clone(),inv:h.matrixWorld.clone().invert(),bb:I,tag:p})}function d(h,c){h.updateWorldMatrix(!0,!1);let p=h.geometry.attributes.position,v=new Z,I=[],w=0,x=0,b=-1e9;for(let k=0;k<p.count;k+=Math.max(1,Math.floor(p.count/2e3)))v.fromBufferAttribute(p,k).applyMatrix4(h.matrixWorld),I.push([v.x,v.z]),w+=v.x,x+=v.z,b=Math.max(b,v.y);w/=I.length,x/=I.length;let E=0,g=0,l=0;for(let[k,z]of I)E+=(k-w)**2,g+=(k-w)*(z-x),l+=(z-x)**2;let y=.5*Math.atan2(2*g,E-l),B=Math.cos(y),C=Math.sin(y),S=1e9,Q=-1e9;for(let[k,z]of I){let T=(k-w)*B+(z-x)*C;S=Math.min(S,T),Q=Math.max(Q,T)}a.lines.push({ax:w+B*S,az:x+C*S,bx:w+B*Q,bz:x+C*Q,r:c,top:b+c})}function i(h,c){let p=h.dot(c);p<0&&h.addScaledVector(c,-p)}function s(h){let c=e.position;for(let I of a.boxes){if(f.copy(c).applyMatrix4(I.inv),!I.bb.containsPoint(f))continue;let w=[f.x-I.bb.min.x,I.bb.max.x-f.x,1/0,I.bb.max.y-f.y,f.z-I.bb.min.z,I.bb.max.z-f.z],x=0;for(let b=1;b<6;b++)w[b]<w[x]&&(x=b);x===0?f.x=I.bb.min.x:x===1?f.x=I.bb.max.x:x===3?f.y=I.bb.max.y:x===4?f.z=I.bb.min.z:f.z=I.bb.max.z,c.copy(f.applyMatrix4(I.mat)),h&&(m.set(x===0?-1:x===1?1:0,x===3?1:0,x===4?-1:x===5?1:0).transformDirection(I.mat),i(h,m))}for(let I of a.lines){if(c.y>I.top)continue;let w=I.bx-I.ax,x=I.bz-I.az,b=w*w+x*x||1,E=Math.min(1,Math.max(0,((c.x-I.ax)*w+(c.z-I.az)*x)/b)),g=c.x-(I.ax+E*w),l=c.z-(I.az+E*x),y=Math.hypot(g,l);if(y<I.r){let B=I.r/Math.max(y,1e-4);c.x=I.ax+E*w+g*B,c.z=I.az+E*x+l*B,h&&y>1e-4&&i(h,m.set(g/y,0,l/y))}}let p=a.trunk;if(p&&c.y<p.top){let I=c.x-p.x,w=c.z-p.z,x=Math.hypot(I,w);if(x<p.r){let b=p.r/Math.max(x,1e-4);c.x=p.x+I*b,c.z=p.z+w*b,h&&x>1e-4&&i(h,m.set(I/x,0,w/x))}}let v=Math.max(1.2,A(c.x,c.z)+a.eye);c.y<v&&(c.y=v,h&&h.y<0&&(h.y=0))}return{COLLIDE:a,groundY:A,registerBox:u,registerLine:d,buildGroundGrid:r,collideCamera:s}}function Zp({camera:e,controls:o,canvas:n,hud:t,stickEl:a,turnEl:r,collideCamera:A,fov0:f,touchFirst:m,onHeroKey:u,groundY:d=null,locked:i=()=>!1}){let s=t,h=0,c={on:!0,vel:new Z,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:f};function p(){let M=new Z;e.getWorldDirection(M),c.pitch=Math.asin(Ct.clamp(M.y,-1,1)),c.yaw=Math.atan2(-M.x,-M.z),c.roll=0,c.vel.set(0,0,0),c.lookX=c.lookY=0}let v={f:0,r:0},I=!1;function w(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),I=!0,s.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let x=M=>{M.pointerId===c.dragId&&(c.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",M=>{if(!(i()||!c.on||M.button>1)&&(M.pointerType==="touch"&&w(),!c.drag)){c.drag=!0,c.dragId=M.pointerId,c.lastX=M.clientX,c.lastY=M.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(M.pointerId)}catch{}}}),addEventListener("pointermove",M=>{if(i()||!c.on||!c.drag||M.pointerId!==c.dragId)return;let _=M.pointerType==="touch"?.003:.0016,O=F=>Math.max(-150,Math.min(150,F));c.lookX-=O(M.clientX-c.lastX)*_,c.lookY-=O(M.clientY-c.lastY)*_,c.lastX=M.clientX,c.lastY=M.clientY}),addEventListener("pointerup",x),addEventListener("pointercancel",x),n.addEventListener("lostpointercapture",x),n.addEventListener("contextmenu",M=>{M.preventDefault(),c.drag&&x({pointerId:c.dragId})});let b=a.querySelector(".knob"),E={id:-1,cx:0,cy:0,R:40};function g(M){let _=M.clientX-E.cx,O=M.clientY-E.cy,F=Math.hypot(_,O),H=Math.min(F/E.R,1),G=F>0?_/F:0,L=F>0?O/F:0,P=H<.12?0:(H-.12)/.88;v.r=G*P,v.f=-L*P,b.style.transform=`translate(${(G*H*E.R).toFixed(1)}px, ${(L*H*E.R).toFixed(1)}px)`}function l(M){M&&M.pointerId!==E.id||(E.id=-1,v.f=v.r=0,a.classList.remove("live"),b.style.transform="")}a.addEventListener("pointerdown",M=>{if(i()||E.id>=0)return;w();let _=a.getBoundingClientRect();E.cx=_.left+_.width/2,E.cy=_.top+_.height/2,E.id=M.pointerId,a.classList.add("live");try{a.setPointerCapture(M.pointerId)}catch{}g(M),M.preventDefault()}),a.addEventListener("pointermove",M=>{M.pointerId===E.id&&g(M)}),a.addEventListener("pointerup",l),a.addEventListener("pointercancel",l),a.addEventListener("lostpointercapture",l),m&&w();function y(M){if(i())return;let O=M>0&&Math.abs(c.lookX)+Math.abs(c.lookY)<1e-7&&!D()?1:1-Math.exp(-M*14),F=c.lookX*O,H=c.lookY*O;c.lookX-=F,c.lookY-=H,c.yaw+=F,c.pitch=Ct.clamp(c.pitch+H,-1.25,1.25);let G=c.yaw,L=c.pitch,P=Math.cos(L),W=c.ground&&c.ground.update(e.position,M),V=!!(W&&W.walk),ee=V?k.set(-Math.sin(G),0,-Math.cos(G)):k.set(-Math.sin(G)*P,Math.sin(L),-Math.cos(G)*P),q=z.set(Math.cos(G),0,-Math.sin(G)),N=T.set(0,0,0);S.w&&N.add(ee),S.s&&N.sub(ee),S.d&&N.add(q),S.a&&N.sub(q),(v.f||v.r)&&N.addScaledVector(ee,v.f).addScaledVector(q,v.r);let U=N.lengthSq()>0,oe=d?d(e.position.x,e.position.z):0,ne=oe>.15?1-Math.min(1,Math.max(0,(e.position.y-oe-6)/14)):0,te=W?W.speed:18,J=te+(Math.min(te,9)-te)*ne;if(U){let Y=N.length();N.multiplyScalar(J*Math.min(Y,1)/Y)}let K=U?4:6;if(U&&(h+=M,h>=.65&&s.classList.add("used")),c.vel.lerp(N,1-Math.exp(-M*K)),!U&&c.vel.lengthSq()<1e-4&&c.vel.set(0,0,0),e.position.addScaledVector(c.vel,M),V)c.ground.constrain(e.position,c.vel,M);else{e.position.y<1.2&&(e.position.y=1.2,c.vel.y<0&&(c.vel.y=0));let Y=e.position.x-14.5,se=e.position.z,ie=Math.hypot(Y,se);ie>300&&(e.position.x=14.5+Y*300/ie,e.position.z=se*300/ie)}c.roll=0,e.rotation.set(L,G,0,"YXZ"),V||A(c.vel),o.target.copy(e.position).addScaledVector(ee,60)}let B=new Set(["w","a","s","d"]);function C(M){return M instanceof Element&&!!M.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",M=>{if(i()||M.repeat||M.isComposing||M.metaKey||M.ctrlKey||M.altKey||C(M.target))return;let _=M.key.toLowerCase();if(_==="h"){c.ground?.guiding||u();return}B.has(_)&&(S[_]=!0,s.querySelector(`[data-key="${_}"]`).classList.add("held"),M.preventDefault())}),addEventListener("keyup",M=>{let _=M.key.toLowerCase();B.has(_)&&(S[_]=!1,s.querySelector(`[data-key="${_}"]`).classList.remove("held"))});let S={w:!1,a:!1,s:!1,d:!1};function Q(){for(let M in S)S[M]=!1;s.querySelectorAll(".held").forEach(M=>M.classList.remove("held")),c.drag=!1,document.body.classList.remove("dragging"),c.lookX=c.lookY=0,c.vel.set(0,0,0),l()}addEventListener("blur",Q),addEventListener("focusin",M=>{C(M.target)&&Q()}),addEventListener("visibilitychange",()=>{document.hidden&&Q()});let k=new Z,z=new Z,T=new Z;function R(M){if(i()||!(S.w||S.a||S.s||S.d)||(e.getWorldDirection(k),k.y=0,k.lengthSq()<1e-6))return;k.normalize(),z.set(-k.z,0,k.x);let _=Math.max(o.getDistance(),8)*.2*M;T.set(0,0,0),S.w&&T.addScaledVector(k,_),S.s&&T.addScaledVector(k,-_),S.d&&T.addScaledVector(z,_),S.a&&T.addScaledVector(z,-_),e.position.add(T),o.target.add(T);let O=o.target.x-14.5,F=o.target.z,H=Math.hypot(O,F);if(H>260){let G=260/H,L=new Z(O*(G-1),0,F*(G-1));o.target.add(L),e.position.add(L)}}function D(){return S.w||S.a||S.s||S.d||!!(v.f||v.r)||c.drag||c.vel.lengthSq()>1e-4||Math.abs(c.lookX)+Math.abs(c.lookY)>1e-4}return{FLY:c,MOVE:v,KEYS:S,syncFromCamera:p,fly:y,walk:R,releaseMovement:Q,enableTouch:w,active:D,get touchActive(){return I}}}function e2({renderer:e,q:o,touchFirst:n,dev:t,knobs:a,mirrorTarget:r,onDprChange:A,light:f=!1,hooks:m={}}){let u=n||o.get("tier")==="phone"||f;u&&(a.shadow=2048),t&&o.get("shadow")&&(a.shadow=+o.get("shadow"));let d=T=>Math.min(T,f?1:u?1.5:2),i=d(devicePixelRatio),s=()=>o.get("dpr")?Math.max(.5,Math.min(+o.get("dpr")||i,i)):i,h=s(),c=u?2e6:42e5,p=T=>{let R=innerWidth*innerHeight*T*T;return R>c?T*Math.sqrt(c/R):T},v={on:!o.has("capture")&&o.get("tier")!=="full"&&!o.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:u?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},I=1/0;function w(){e.setDrawingBufferSize(innerWidth,innerHeight,p(h)),A()}function x(T){h=T,w()}let b,E=!1;function g(){clearTimeout(b),E=!1,b=setTimeout(()=>{E=innerWidth>0&&innerHeight>0},100)}function l(){return E?(E=!1,w(),!0):!1}function y(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{i=d(devicePixelRatio),h=Math.min(s(),I),g(),y()},{once:!0})}y();function B(T){let R=[];if(T.dpr!==void 0){if(T.dpr>=h)return null;let D=I;I=T.dpr,x(Math.min(h,I)),R.push(()=>{I=D,x(Math.min(s(),I))})}if(T.mirror){let D=r();if(!D)return null;let M=D.width;D.setSize(T.mirror,T.mirror),R.push(()=>D.setSize(M,M))}if(T.shadow){let D=a.shadow;a.shadow=Math.min(a.shadow||4096,T.shadow),R.push(()=>{a.shadow=D})}if(T.mirrorHalf){let D=a.mirrorHalf;a.mirrorHalf=!0,R.push(()=>{a.mirrorHalf=D})}if(T.shadowHold){let D=a.shadowHold;a.shadowHold=!0,R.push(()=>{a.shadowHold=D})}if(T.kuwHalf&&m.kuwHalf){let D=m.kuwHalf(!0);R.push(()=>m.kuwHalf(D))}if(T.samples!==void 0&&m.samples){let D=m.samples(T.samples);R.push(()=>m.samples(D))}if(T.bladeNear!==void 0&&m.bladeNear){let D=m.bladeNear(T.bladeNear);R.push(()=>m.bladeNear(D))}return v.applied.push(T),console.info("tier: "+JSON.stringify(T)+" (late frames)"),()=>{for(let D of R)D();v.applied.splice(v.applied.lastIndexOf(T),1),console.info("tier: back from "+JSON.stringify(T))}}let C=2e3,S=1e4;function Q(T){return T.sort((R,D)=>R-D),T[Math.floor(T.length*.1)]}if(v.on&&typeof requestAnimationFrame=="function"){let T=[],R=0,D=performance.now(),M=_=>{let O=_-D;D=_,O>0&&O<200&&(T.push(O),R+=O),R>=C&&T.length>=30&&(v.period=Math.min(v.period,Q(T)),T.length=0,R=0),!v.readyAt&&performance.now()-v.t0<6e4&&requestAnimationFrame(M)};requestAnimationFrame(_=>{D=_,requestAnimationFrame(M)})}function k(T,R,D=20){if(T>=200||(v.dts.push(T),v.span+=T,v.span<C||v.dts.length<30))return;let M=v.dts;v.dts=[],v.span=0,v.period=Math.min(v.period,Q(M));let _=Math.max(1.5*v.period,D),O=0;for(let H of M)H>_&&O++;if(v.late=O/M.length,v.late>.2){if(v.calm=0,R-v.lastDown<4e3&&v.lastStepUp<v.lastDown)return;for(;v.step<v.ladder.length;){let H=v.step++,G=B(v.ladder[H]);if(G){v.undo.push({i:H,undo:G}),v.lastDown=R;break}}return}v.calm=v.late<.02?v.calm+C:0;let F=v.undo[v.undo.length-1];v.calm<S||!F||(v.ups[F.i]||0)>=2||(v.undo.pop(),F.undo(),v.step=F.i,v.ups[F.i]=(v.ups[F.i]||0)+1,v.calm=0,v.lastStepUp=R)}return{memory:u,light:f,TIER:v,get dpr(){return h},fitDpr:p,applyDpr:x,tierApply:B,tierStep:k,wholeLadder:()=>{for(let T of v.ladder)B(T);v.step=v.ladder.length},requestResize:g,resizeForFrame:l,get resizePending(){return E}}}function Gf(e,o){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(o,n)}function t2(e){let n=new Uint8Array(131072),t=30263;function a(i,s){let h=new Float32Array(i*s);for(let c=0;c<h.length;c++)t=Math.imul(t,1664525)+1013904223>>>0,h[c]=t/4294967296-.5;return(c,p)=>{let v=c*i/256,I=p*s/256,w=Math.floor(v),x=Math.floor(I),b=v-w,E=I-x,g=l=>h[l*i+w]*(1-b)+h[l*i+(w+1)%i]*b;return g(x)*(1-E)+g((x+1)%s)*E}}let r=a(256,256),A=a(108,132),f=a(36,95),m=a(21,18),u=i=>Math.min(255,Math.max(0,Math.round(127.5+255*i)));for(let i=0;i<256;i++)for(let s=0;s<256;s++){let h=2*(i*256+s),c=f(s,i);n[h]=u(.54*r(s,i)+.67*A(s,i)+.38*c),n[h+1]=u(1.08*m(s,i)+.46*c)}let d=new e.DataTexture(n,256,256,e.RGFormat);return d.wrapS=d.wrapT=e.RepeatWrapping,d.minFilter=d.magFilter=e.LinearFilter,d.needsUpdate=!0,d}function o2({renderer:e,samples:o,halfKuwahara:n=!1}){let t=new wr(2,2,{minFilter:Yt,magFilter:Yt,colorSpace:uo,samples:o});t.depthTexture=new Gi(2,2),t.depthTexture.type=_1;let a=new Ma,r=new Z1(-1,1,1,-1,0,1),A=new kt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:t2(qe)},tDiffuse:{value:t.texture},tDepth:{value:t.depthTexture},tBox:{value:null},uRes:{value:new Te(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});a.add(new Qe(new Bn(2,2),A));let f=n,m,u;function d(){let y=f?Yt:On,B={type:zo,minFilter:y,magFilter:y,depthBuffer:!1,generateMipmaps:!1};m?.dispose(),u?.dispose(),m=new wr(2,2,{...B,minFilter:On,magFilter:On}),u=new wr(2,2,B)}d();let i=new kt({glslVersion:Uc,uniforms:{tA:{value:null},uStep:{value:new Te}},vertexShader:`varying vec2 vUv;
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
      }`}),s=new kt({glslVersion:Uc,uniforms:{tA:{value:null},uStep:{value:new Te}},vertexShader:i.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),h=new Ma,c=new Ma;h.add(new Qe(new Bn(2,2),i)),c.add(new Qe(new Bn(2,2),s));let p=(()=>{let y=e.getContext();return!!(y.getExtension("EXT_color_buffer_float")||y.getExtension("EXT_color_buffer_half_float"))})();p||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function v(){let y=e.getPixelRatio(),B=Math.floor(innerWidth*y),C=Math.floor(innerHeight*y);t.setSize(B,C);let S=f?.5:1;m.setSize(Math.ceil(B*S),Math.ceil(C*S)),u.setSize(m.width,m.height),A.uniforms.tDepth.value=t.depthTexture,A.uniforms.uRes.value.set(B,C)}v();function I(y,B,C){A.uniforms.uNear.value=B.near,A.uniforms.uFar.value=B.far,e.setRenderTarget(t),e.render(y,B);let S=p&&!C.kuwLoop&&A.uniforms.uRadius.value===4&&A.uniforms.uMix.value>.001;if(S){let z=i.uniforms;z.tA.value=t.texture,z.uStep.value.set(1/t.width,0),e.setRenderTarget(m),e.render(h,r),s.uniforms.tA.value=m.texture,s.uniforms.uStep.value.set(0,1/m.height),e.setRenderTarget(u),e.render(c,r),A.uniforms.tBox.value=u.texture}let Q=A.defines,k=A.uniforms.uCel.value>.001?1:0;(Q.FAST!==+S||Q.CEL!==k)&&(Q.FAST=+S,Q.CEL=k,A.needsUpdate=!0),e.setRenderTarget(null),e.render(a,r)}async function w(y,B,C=null,S=[]){let Q=e.getRenderTarget(),k=y.fog;try{e.setRenderTarget(t);let z=C?e.compileAsync(x(C),B,y):e.compileAsync(y,B),T=null;try{y.fog=null,T=S.length&&e.compileAsync(x(S),B,y)}finally{y.fog=k}let R=p&&Promise.all([h,c].map(M=>e.compileAsync(M,r)));e.setRenderTarget(null),A.defines.FAST=+p;let D=e.compileAsync(a,r);await Promise.all([z,T,R,D])}finally{e.setRenderTarget(Q)}}let x=y=>({traverse:B=>y.forEach(B),traverseVisible(){}});function b(y,B,C){let S=e.getRenderTarget();try{e.setRenderTarget(t),e.compile(x([y]),C,B)}finally{e.setRenderTarget(S)}}function E(y){t.samples!==y&&(t.samples=y,t.dispose())}function g(y){f!==!!y&&(f=!!y,d(),v())}return{material:A,resize:v,render:I,prepare:w,prepareOne:b,targets:()=>[{name:"painterly "+t.samples+"x",w:t.width,h:t.height,bpp:8*(t.samples+1)},{name:"kuwahara",w:m.width,h:m.height,bpp:16}],setSamples:E,setKuwaharaHalf:g,get kuwaharaHalf(){return f},get samples(){return t.samples},get target(){return t}}}function mc(e,o,n){let t=Math.max(0,Math.min(1,(n-e)/(o-e)));return t*t*(3-2*t)}function n2(e,o){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let t=Math.max(n.x-o.x,0,o.x-n.x-n.z),a=Math.max(n.y-o.z,0,o.z-n.y-n.w),r=Math.hypot(t,a);return r<=8?1:1-mc(8,32,r)*(1-mc(.06,.16,(o.y-.02)/r))}function r2(e,o,n,t){let a=e?.tex?.image,r=e?.uniforms?.uGroundBox?.value;if(!a?.data||!r||o.y>10||o.y<.5)return n;let{width:A,height:f,data:m}=a,u=(o.x-r.x)*A/r.z-1,d=(o.z-r.y)*f/r.w-1;if(!(u>=-.5&&d>=-.5&&u<A-1&&d<f-1))return n;let i=Math.max(0,u),s=Math.max(0,d),h=Math.floor(i),c=Math.floor(s),p=i-h,v=s-c,I=4*(h+c*A)+3,w=I+4*A,x=m[I]+(m[I+4]-m[I])*p,b=m[w]+(m[w+4]-m[w])*p,E=8-(x+(b-x)*v)*(16/255),g=mc(2.9,6.3,E)*(1-mc(5.5,10,o.y));return n+(Math.min(t?.085:.13,n)-n)*g}var yi=class e extends Qe{constructor(o,n={}){super(o),this.isReflector=!0,this.type="Reflector",this.camera=new Ni;let t=this,a=n.color!==void 0?new lt(n.color):new lt(8355711),r=n.textureWidth||512,A=n.textureHeight||512,f=n.clipBias||0,m=n.shader||e.ReflectorShader,u=n.multisample!==void 0?n.multisample:4,d=new Pi,i=new Z,s=new Z,h=new Z,c=new je,p=new Z(0,0,-1),v=new bt,I=new Z,w=new Z,x=new bt,b=new je,E=new je,g=this.camera,l=new wr(r,A,{samples:u,type:zo}),y=new je;this.projectionInverse=y,n.soft&&(l.texture.generateMipmaps=!0,l.texture.minFilter=Fi,l.depthTexture=new Gi(r,A));let B=new kt({name:m.name!==void 0?m.name:"unspecified",uniforms:$1.clone(m.uniforms),fragmentShader:m.fragmentShader,vertexShader:m.vertexShader});B.uniforms.tDiffuse.value=l.texture,B.uniforms.color.value=a,B.uniforms.textureMatrix.value=b,this.material=B,this.onBeforeRender=function(C,S,Q){if(t.holdAll&&!t.holdDirection||(s.setFromMatrixPosition(t.matrixWorld),h.setFromMatrixPosition(Q.matrixWorld),c.extractRotation(t.matrixWorld),i.set(0,0,1),i.applyMatrix4(c),I.subVectors(s,h),I.dot(i)>0))return;if(I.reflect(i).negate(),I.add(s),c.extractRotation(Q.matrixWorld),p.set(0,0,-1),p.applyMatrix4(c),p.add(h),w.subVectors(s,p),w.reflect(i).negate(),w.add(s),g.position.copy(I),t.holdAll){g.updateMatrixWorld(),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(E),b.multiply(g.matrixWorldInverse),b.multiply(t.matrixWorld);return}if(g.up.set(0,1,0),g.up.applyMatrix4(c),g.up.reflect(i),g.lookAt(w),g.far=Q.far,g.updateMatrixWorld(),g.projectionMatrix.copy(Q.projectionMatrix),g.projectionMatrix.elements[8]*=-1,t.margin>1){let M=g.projectionMatrix.elements,_=t.margin;M[0]/=_,M[5]/=_,M[8]/=_,M[9]/=_}{let M=g.projectionMatrix.elements,_=M[14]/(M[10]-1),O=6e4;M[10]=-(O+_)/(O-_),M[14]=-2*O*_/(O-_)}E.copy(g.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(g.projectionMatrix),b.multiply(g.matrixWorldInverse),b.multiply(t.matrixWorld),d.setFromNormalAndCoplanarPoint(i,s),d.applyMatrix4(g.matrixWorldInverse),v.set(d.normal.x,d.normal.y,d.normal.z,d.constant);let k=g.projectionMatrix;if(x.x=(Math.sign(v.x)+k.elements[8])/k.elements[0],x.y=(Math.sign(v.y)+k.elements[9])/k.elements[5],x.z=-1,x.w=(1+k.elements[10])/k.elements[14],v.multiplyScalar(2/v.dot(x)),k.elements[2]=v.x,k.elements[6]=v.y,k.elements[10]=v.z+1-f,k.elements[14]=v.w,t.holdTexture)return;y.copy(k).invert(),t.visible=!1;let z=C.getRenderTarget(),T=C.xr.enabled,R=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(l),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(S,g),C.xr.enabled=T,C.shadowMap.autoUpdate=R,C.setRenderTarget(z);let D=Q.viewport;D!==void 0&&C.state.viewport(D),t.visible=!0},this.getRenderTarget=function(){return l},this.dispose=function(){l.dispose(),t.material.dispose()}}};yi.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function a2(e){let o=null,n=!1,t=!1,a=!1,r=0,A=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(f){return f||(t=a=!1,r=0),o&&!n&&e.getQueryParameter(o,e.QUERY_RESULT_AVAILABLE)&&(a=t&&!e.getQueryParameter(o,e.QUERY_RESULT),e.deleteQuery(o),o=null),a},begin(f){o||f<r||!e.createQuery||e.isContextLost()||(o=e.createQuery(),o&&(t=n=!0,e.beginQuery(A,o),r=f+(a?75:240)))},end(){n&&(e.endQuery(A),n=!1)}}}function s2(e,o,n,t,a=!1){return e&&n>=0&&n<(o?330:a?125:t?63:32)}function i2({renderer:e,camera:o,scene:n,memoryTier:t,time:a,shadow:r,boatWaterline:A,sun:f,dev:m=[],ground:u=null,mirror:{MIRROR:d,MIRROR_KEEP:i,LOD:s,knobs:h,applyBladeLod:c,skip:p=[],leaf:v=null,holdFrame:I=null,lods:w=null}}){let x=new yi(new Wi(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:t&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});x.margin=t?1.12:1;{let R=e.getContext();!R.getExtension("EXT_color_buffer_float")&&!R.getExtension("EXT_color_buffer_half_float")&&(x.getRenderTarget().texture.type=Ao)}x.rotation.x=-Math.PI/2,x.position.set(14.5,.02,0);let b=x.material;b.uniforms.uTime=a,Object.assign(b.uniforms,{uShMatrix:r.matrix,uShMap:r.map,uShSize:r.size,uShOn:r.on,uShLite:r.lite}),b.uniforms.uBoatPointCount={value:0},b.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new Z)},b.uniforms.uBoatCenter={value:new Te},A.then(R=>{hy(R).forEach((D,M)=>b.uniforms.uBoatPlanes.value[M].set(...D)),b.uniforms.uBoatCenter.value.set(...R.center),b.uniforms.uBoatPointCount.value=R.polygon.length}).catch(R=>console.error(R));let E=x.getRenderTarget(),g=a2(e.getContext()),l=-1/0;Object.assign(b.uniforms,{tMirrorDepth:{value:E.depthTexture},uMirrorProjInv:{value:x.projectionInverse},uMirrorRad:{value:new Te(1,1)},uMirrorSize:{value:new Te(E.width,E.height)},uSoft:{value:new Te(.008,1)}}),b.uniforms.uSun=f;let y=Array.from({length:6},()=>new bt(0,0,0,0));b.uniforms.uRip={value:y},b.uniforms.uGlitter={value:new bt(.1,1.05,.14,.78)},Object.assign(b.uniforms,{uBoatAxis:vt.axis,uBoatHeave:vt.heave,uBoatRoll:vt.roll,uBoatPitch:vt.pitch}),b.uniforms.uCamF={value:new Te(0,-1)},b.uniforms.uVfov={value:Ct.degToRad(o.fov)},b.uniforms.uCamPitch={value:0},u&&Object.assign(b.uniforms,u.uniforms,{uBedTile:Sn.bed}),t&&(b.defines=Object.assign(b.defines||{},{CHEAP_WATER:""}));for(let R of m)b.defines=Object.assign(b.defines||{},{["WDEV_"+R.toUpperCase()]:""});x.updateMatrixWorld(!0),b.uniforms.uSeaWorldInverse={value:x.matrixWorld.clone().invert()},b.polygonOffset=!1,u&&(b.blending=k1,b.blendSrcAlpha=T1,b.blendDstAlpha=D1),b.vertexShader=`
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
      radius+=vec2(1.52/${(2*Po.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,b.fragmentShader=`
    ${bo}
    ${u?`#define WATER_GROUND
`+nr+vA:""}
    ${xu}
    ${ul}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${oi}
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



      float solid = 0.0;
      #ifndef WDEV_NOSOFT
      {
        vec2 sd = vec2(st.x, min(st.y, yTop));
        float z = texture2D(tMirrorDepth, sd).r;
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
          const float BOX = ${(2*Po.half).toFixed(1)};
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

      col = mix(col, vec3(0.600,0.570,0.540), smoothstep(1400.0, 2500.0, d));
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
    }`;{let R=x.onBeforeRender,D=new io,M=new je,_=[];x.drawMirror=function(...F){if(h.noMirror)return;let H=h.mirrorHoldMode!=="texture";x.holdAll=C&&H,x.holdDirection=h.mirrorHoldMode==="direction",x.holdTexture=C&&!H;let G=()=>{R.apply(this,F);let V=x.camera.projectionMatrix.elements;b.uniforms.uMirrorRad.value.set(V[0]/2,V[5]/2),b.uniforms.uMirrorSize.value.set(E.width,E.height)};if(C){(!x.holdAll||x.holdDirection)&&G();return}S.copy(o.matrixWorld),Q.copy(o.projectionMatrix),l=performance.now(),w&&w.mirror(),d.value=1;let L=r.lite.value;L&&h.mirrorPlain!==!1&&(r.lite.value=2);let P=i.value;h.mirrorKeep===void 0&&(i.value=r2(u,o.position,P,t));let W=h.mirrorKeep===void 0?n2(u,o.position):0;c(o,i.value,s.value>=.5,h.lodRangeOff,!0,W),v&&v.mirror();for(let V of p)_.push(V.visible),V.visible=!1;try{G()}finally{d.value=0,r.lite.value=L,i.value=P;for(let V=p.length-1;V>=0;V--)p[V].visible=_.pop();v&&v.main(),w&&w.main(),c(o,1,s.value>=.5,h.lodRangeOff)}};let O=n.onAfterShadows;n.onAfterShadows=function(F,H,G){O&&O.apply(this,arguments),!(G!==o||!x.visible)&&(M.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),D.setFromProjectionMatrix(M),(!x.frustumCulled||D.intersectsObject(x))&&x.drawMirror(F,H,G))},x.onBeforeRender=function(F,H,G){G===o&&g.begin(performance.now())},x.onAfterRender=function(F,H,G){G===o&&g.end()}}x.renderOrder=1,n.add(x);let B=new Z,C=!1,S=new je,Q=new je,k=()=>h.mirrorHold!==void 0&&h.mirrorHold!==null?!!h.mirrorHold:(h.mirrorHalf!==void 0?h.mirrorHalf:t)&&!h.mirrorEveryFrame&&!!(I?I():(z++&1)===1),z=0;function T(R,D,M=!1,_=null){let O=_?Math.hypot(R.position.x-_.x,R.position.z-_.z):1/0,F=M?0:Ct.smoothstep(O,3.2,6.4);D.value=x.position.y=.02+F*(Lu(b.uniforms.uTime.value)-.02),x.updateMatrixWorld(),b.uniforms.uSeaWorldInverse.value.copy(x.matrixWorld).invert(),R.updateWorldMatrix(!0,!1);let H=S.equals(R.matrixWorld)&&Q.equals(R.projectionMatrix),G=g.update(H),L=performance.now()-l;h.mirrorHold!=null||h.mirrorEveryFrame||h.mirrorHalf===!1?C=k()&&(h.mirrorHold!=null||H):C=s2(H,G,L,t,k()),!(C&&h.mirrorHoldMode!=="texture")&&(R.getWorldDirection(B),x.material.uniforms.uCamPitch.value=Math.min(Math.max(-B.y,0),1),x.material.uniforms.uVfov.value=Ct.degToRad(R.fov),B.y=0,B.lengthSq()>1e-6&&(B.normalize(),x.material.uniforms.uCamF.value.set(B.x,B.z)))}return{mesh:x,updateCamera:T,ripples:y}}function hy({polygon:e,center:o}){return e.map(([n,t],a)=>{let[r,A]=e[(a+1)%e.length],f=Math.hypot(r-n,A-t);if(!f)return[0,0,1];let m=(A-t)/f,u=(n-r)/f;return[m,u,m*(n-o[0])+u*(t-o[1])]})}var pc=.008333333333333333,Of=e=>{let o=Math.sin(e*127.1+37.7)*43758.5453;return o-Math.floor(o)};function c2(e,o,n,t){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:o,drag:n,stiffening:t}}function f2(){return{remainder:0,trunk:c2(.29,.38,.45,1.8),branches:Array.from({length:6},(e,o)=>c2(.53+.3*Of(o),.3+.12*Of(o+9),.95+.35*Of(o+3),2.2))}}function l2(e,o,n,t){let a=Math.hypot(...o),r=e.drag*a/(1+a*a/36),A=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let f=0;f<2;f++)e.a[f]=r*o[f]-A*e.d[f]-2*e.damping*e.w*e.v[f]-.24*(n?.[f]||0),e.v[f]+=e.a[f]*t,e.d[f]+=e.v[f]*t}function A2(e,o,n,t){if(!(!Number.isFinite(o)||o<=0))for(e.remainder+=Math.min(o,.1);e.remainder+1e-10>=pc;)l2(e.trunk,n,null,pc),e.branches.forEach((a,r)=>l2(a,t[r],e.trunk.a,pc)),e.remainder-=pc}var wi={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.115,1.411,1.964],[2.037,1.334,1.479],[1.698,1.601,3.128],[1.271,1.77,2.013],[2.313,.917,1.503],[1.833,1.882,1.164]],right:[1,0,0],depth:[0,0,1]};function u2({wind:e,collide:o}){let n={base:3,height:17,cx:24,cz:3,tmp:new Te,bbox:null,dynamics:f2(),uTrunk:{value:new Te},uBranch:{value:Array.from({length:6},()=>new Te)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Te},uWidth:{value:12},init(m){this.bbox?this.bbox.union(m):this.bbox=m.clone(),m=this.bbox,this.base=m.min.y,this.height=m.max.y-m.min.y,this.cx=(m.min.x+m.max.x)/2,this.cz=(m.min.z+m.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(m.max.x-m.min.x,m.max.z-m.min.z),o.trunk&&(o.trunk.top=this.base+.55*this.height)},step(m){let u=e();u.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let d=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let i=Array.from({length:6},(s,h)=>{let c=h*2.39996323;return u.at(this.cx+Math.cos(c)*this.uWidth.value*.3,this.base+this.height*(.42+h*.095),this.cz+Math.sin(c)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});A2(this.dynamics,m,d,i),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((s,h)=>s.fromArray(this.dynamics.branches[h].d))}},t={centers:{value:wi.centers.map(m=>new Z(m[0],m[1],m[2]))},radii:{value:wi.radii.map(m=>new Z(...m))},right:{value:new Z(...wi.right)},depth:{value:new Z(...wi.depth)}},a=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function r(m){if(m&&m.isCompressedTexture){m.userData.bled=!0;return}if(!m||!m.image||m.userData.bled)return;let u=performance.now(),d=m.image.width,i=m.image.height,s=document.createElement("canvas");s.width=d,s.height=i;let h=s.getContext("2d",{willReadFrequently:!0});h.drawImage(m.image,0,0);let c=h.getImageData(0,0,d,i),p=c.data,v=d*i,I=new Float32Array(v),w=0,x=0,b=0,E=0;for(let C=0;C<v;C++){let S=p[C*4],Q=p[C*4+1],k=p[C*4+2],z=(Math.max(S,Q,k)-Math.min(S,Q,k))/255,T=Math.min(Math.max((z-.05)/.07,0),1),R=T*T*(3-2*T);I[C]=R,R>.95&&(w+=S,x+=Q,b+=k,E++)}let g=w/Math.max(E,1),l=x/Math.max(E,1),y=b/Math.max(E,1),B=228;for(let C=0;C<v;C++){let S=I[C],Q=C*4;if(S<.5)p[Q]=g,p[Q+1]=l,p[Q+2]=y;else if(S<1)for(let k=0;k<3;k++)p[Q+k]=Math.min(255,Math.max(0,(p[Q+k]-(1-S)*B)/S));p[Q+3]=Math.round(S*255)}h.putImageData(c,0,0),m.image=s,m.needsUpdate=!0,m.userData.bled=!0,console.info(`leaf atlas: ${E} leaf texels of ${v}, backdrop -> (${g|0},${l|0},${y|0}), ${(performance.now()-u).toFixed(0)} ms`)}return{Tree:n,TREE_VOLUME:t,LEAF_CUTOUT:a,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,bleedLeafAtlas:r,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function d2({scene:e,oilSun:o,plasterLive:n,visibleSunOn:t,shadow:a,knobs:r}){let A=new qt,f={base:new Z(-.84,-.242,-.485).normalize(),light:null,t:.5};{let s=new uA("#ffedd2",.55);s.castShadow=!0,s.shadow.mapSize.set(4096,4096);let h=s.shadow.camera;h.left=-Po.half,h.right=Po.half,h.top=Po.half,h.bottom=-Po.half,h.near=Po.near,h.far=Po.far,s.shadow.bias=-8e-5,s.shadow.normalBias=.055;let c=new Sa;c.position.set(8,2,0),A.add(c),s.target=c,A.add(s),A.add(new AA("#f4f2e8","#aeb492",.45)),f.light=s,m(.5)}function m(s){f.t=s;let h=(s-.5)*Math.PI*.85,c=f.base.clone().applyAxisAngle(new Z(0,1,0),h);o.value.copy(c).negate(),f.light.position.copy(c.multiplyScalar(-420)).add(f.light.target.position)}function u(s){n.value=s?1:0,t.value=s?1:0,s?e.add(A):e.remove(A)}function d(){if(!f.light)return;let s=r.shadow||4096;if(s!==f.light.shadow.mapSize.x){f.light.shadow.mapSize.set(s,s),f.light.shadow.map&&(f.light.shadow.map.dispose(),f.light.shadow.map=null);let h=4096/s;f.light.shadow.bias=-8e-5*h,f.light.shadow.normalBias=.055*h}}function i(){f.light&&(f.light.shadow.map&&(a.map.value=f.light.shadow.map.texture,a.matrix.value.copy(f.light.shadow.matrix),a.size.value.copy(f.light.shadow.mapSize)),a.on.value=A.parent===e&&f.light.shadow.map?1:0)}return{SUN:f,sunRig:A,placeSun:m,setLiveLight:u,updateShadowMapSize:d,updateShadowUniforms:i}}var gc=e=>e.userData.castIndex||e.geometry.index;function h2({renderer:e,light:o,knobs:n}){let t=e.shadowMap,a=t.render,r=e.getContext(),A=new qt,f=new WeakSet,m=new WeakMap,u=[],d=[],i=[],s=[],h=[],c=[],p=null,v=!0,I=[],w=new Jt,x=new Z,b=new je,E=new Z,g=!0,l=null,y=2,B=.1,C=3;function S(P,W,V,ee,q=!1){let N=P.geometry;if(!N||P.isInstancedMesh||P.isBatchedMesh||P.isSkinnedMesh||P.morphTargetInfluences||(!N.boundingSphere&&N.attributes.position?.array&&N.computeBoundingSphere(),!N.boundingSphere||!isFinite(N.boundingSphere.radius)||!W.camera.isOrthographicCamera))return null;w.copy(N.boundingSphere).applyMatrix4(P.matrixWorld);let U=W.camera,oe=V*U.zoom/(U.right-U.left),ne=ee*U.zoom/(U.top-U.bottom),te=N.attributes._flower_root&&N.attributes.flowerWind?.normalized,J=te||q&&!P.customDepthMaterial?.52:y+B*w.radius,K,Y;if((te||q)&&N.boundingBox&&!N.boundingBox.isEmpty()){b.multiplyMatrices(W.matrix,P.matrixWorld);let Ae=b.elements;N.boundingBox.getCenter(x).applyMatrix4(b),N.boundingBox.getSize(E).multiplyScalar(.5),K=(Math.abs(Ae[0])*E.x+Math.abs(Ae[4])*E.y+Math.abs(Ae[8])*E.z)*V+J*oe,Y=(Math.abs(Ae[1])*E.x+Math.abs(Ae[5])*E.y+Math.abs(Ae[9])*E.z)*ee+J*ne}else x.copy(w.center).applyMatrix4(W.matrix),K=(w.radius+J)*oe,Y=(w.radius+J)*ne;let se=Math.max(0,Math.floor(x.x*V-K)-C),ie=Math.min(V,Math.ceil(x.x*V+K)+C),re=Math.max(0,Math.floor(x.y*ee-Y)-C),fe=Math.min(ee,Math.ceil(x.y*ee+Y)+C);return isFinite(se+re+ie+fe)?ie>se&&fe>re?[se,re,ie,fe]:[0,0,0,0]:null}let Q=P=>(P[2]-P[0])*(P[3]-P[1]);function k(P,W){P[0]=Math.min(P[0],W[0]),P[1]=Math.min(P[1],W[1]),P[2]=Math.max(P[2],W[2]),P[3]=Math.max(P[3],W[3])}function z(P,W){if(!I.length)return 0;if(I.length===1)return Q(I[0])/(P*W);let V=I[0].slice(),ee=0;for(let q of I)k(V,q),ee+=Q(q);return I.length>1&&Q(V)<=ee&&(I.length=1,I[0]=V,ee=Q(V)),ee/(P*W)}let T={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},R=()=>{},D=P=>!!(P.userData.shadowDynamic||P.customDepthMaterial&&!P.userData.shadowStatic||P.isSkinnedMesh||P.morphTargetInfluences||f.has(P));function M(P){u.length=d.length=s.length=h.length=0;let W=o.shadow;h.push(W.mapSize.x,W.mapSize.y);for(let V of W.matrix.elements)h.push(V);P.traverseVisible(V=>{if(!V.castShadow||!(V.isMesh||V.isLine||V.isPoints))return;let ee=m.get(V);if(ee&&!f.has(V)&&!V.matrixWorld.equals(ee.matrix)&&f.add(V),D(V)){s.push(V);return}u.push(V);let q=V.geometry,N=Array.isArray(V.material)?V.material:[V.material];ee&&ee.index!==gc(V)&&d.push(V),h.push(V,q,q.drawRange.start,q.drawRange.count,V.frustumCulled,V.customDepthMaterial);for(let U of N)h.push(U,U.visible,U.side,U.shadowSide,U.alphaTest,U.map,U.alphaMap)}),T.staticCasters=u.length,T.dynamicCasters=s.length}let _=P=>P.isMesh&&!P.isInstancedMesh&&!P.isBatchedMesh&&!Array.isArray(P.material)&&!P.material.displacementMap&&(!P.customDepthMaterial||P.customDepthMaterial.userData.warped);function O(P,W,V){let ee=null;for(let q of d){let N=q.userData.lod,U=m.get(q).index,oe=gc(q);if(!_(q)||!N||!N.far||!(U===N.far&&oe===N.near||U===N.near&&oe===N.far))return null;let ne=S(q,P,W,V,!0);if(!ne||!Q(ne))return null;ee?k(ee,ne):ee=ne}return ee&&Q(ee)<.5*W*V?ee:null}let F=()=>{if(h.length!==c.length)return!0;for(let P=0;P<h.length;P++)if(h[P]!==c[P])return!0;return!1},H=(P,W)=>{let V=new wr(P,W,{minFilter:On,magFilter:On});return V.texture.name="sun.shadowCache",V},G=(P,W)=>{let V=e.info.render,ee=V.triangles,q=V.calls;P(),W.tris=V.triangles-ee,W.calls=V.calls-q};return t.render=function(P,W,V){let ee=n.shadowCache===!1||this.type===M1;if(ee&&p&&(p.dispose(),p=null,c.length=0),ee||!this.enabled||!this.autoUpdate&&!this.needsUpdate||P.length!==1||P[0]!==o)return a.call(this,P,W,V);let q=o.shadow,N=q.mapSize.x,U=q.mapSize.y,oe=e.getRenderTarget(),ne=e.getActiveCubeFace(),te=e.getActiveMipmapLevel();if(q.map||(q.map=H(N,U),q.map.texture.name=o.name+".shadowMap",q.camera.updateProjectionMatrix()),q.updateMatrices(o),(!p||p.width!==N||p.height!==U)&&(p&&p.dispose(),p=H(N,U),v=!0,T.reason="size"),M(W),F()&&(v=!0,T.reason=T.reason||"casters"),v||d.length){let re=v||n.shadowPartial===!1?null:O(q,N,U);if(re){let[Ae,we,Ee,ve]=re;p.scissor.set(Ae,we,Ee-Ae,ve-we),p.scissorTest=!0;for(let Re of u){let be=_(Re)&&S(Re,q,N,U,!0);be&&(be[0]>=Ee||be[1]>=ve||be[2]<=Ae||be[3]<=we)&&i.push(Re)}}let fe=q.map;q.map=p;for(let Ae of s)Ae.castShadow=!1;for(let Ae of i)Ae.castShadow=!1;try{this.needsUpdate=!0,G(()=>a.call(this,P,W,V),T.build)}finally{for(let Ae of s)Ae.castShadow=!0;for(let Ae of i)Ae.castShadow=!0;i.length=0,q.map=fe,p.scissorTest=!1}for(let Ae of u){let we=m.get(Ae);we?(we.matrix.copy(Ae.matrixWorld),we.index=gc(Ae)):m.set(Ae,{matrix:Ae.matrixWorld.clone(),index:gc(Ae)})}c.length=0;for(let Ae of h)c.push(Ae);v=!1,T.builds++,T.builtAt=performance.now(),T.lastReason=T.reason||"indices",T.reason="",re?I.push(re):g=!0}let J=g||n.shadowPartial===!1||q.map!==l?1:z(N,U),K=J>.5;l=q.map,T.copied=K?1:J,e.setRenderTarget(q.map);let Y=e.properties,se=e.state;if(se.setScissorTest(!1),se.bindFramebuffer(r.READ_FRAMEBUFFER,Y.get(p).__webglFramebuffer),se.bindFramebuffer(r.DRAW_FRAMEBUFFER,Y.get(q.map).__webglFramebuffer),K)r.blitFramebuffer(0,0,N,U,0,0,N,U,r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT,r.NEAREST);else for(let re of I)r.blitFramebuffer(re[0],re[1],re[2],re[3],re[0],re[1],re[2],re[3],r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT,r.NEAREST);se.bindFramebuffer(r.READ_FRAMEBUFFER,null),se.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),I.length=0,g=!1;for(let re of s){let fe=S(re,q,N,U);if(!fe){g=!0;break}Q(fe)&&I.push(fe)}A.children=s;let ie=e.clear;e.clear=R;try{this.needsUpdate=!0,G(()=>a.call(this,P,A,V),T.frame)}finally{e.clear=ie,A.children=[]}e.setRenderTarget(oe,ne,te),this.needsUpdate=!1},{stats:T,invalidate:(P="invalidate")=>{v=!0,T.reason=P},get cache(){return p}}}function m2(e,o,n){if(!n.bbox||o.x<=0||!e.isPerspectiveCamera)return!1;let t=e.projectionMatrix.elements;if(!(t[0]>0&&t[5]>0)||t[1]||t[4])return!1;e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements,r=a[0]/t[0],A=a[4]/t[5];if(!(-a[8]+r*t[8]+A*t[9]>Math.abs(r)+Math.abs(A)))return!1;let m=0;for(let d of n.uBranch.value)m=Math.max(m,d.length());let u=5+2*n.uTrunk.value.length()+4*m;return a[12]>n.bbox.max.x+u}var p2={type:"change"},Wf={type:"start"},g2={type:"end"},vc=new Hi,v2=new Pi,py=Math.cos(70*Ct.DEG2RAD),xc=class extends Y1{constructor(o,n){super(),this.object=o,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new Z,this.cursor=new Z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Gr.ROTATE,MIDDLE:Gr.DOLLY,RIGHT:Gr.PAN},this.touches={ONE:Or.ROTATE,TWO:Or.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return f.phi},this.getAzimuthalAngle=function(){return f.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(X){X.addEventListener("keydown",ce),this._domElementKeyEvents=X},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",ce),this._domElementKeyEvents=null},this.saveState=function(){t.target0.copy(t.target),t.position0.copy(t.object.position),t.zoom0=t.object.zoom},this.reset=function(){t.target.copy(t.target0),t.object.position.copy(t.position0),t.object.zoom=t.zoom0,t.object.updateProjectionMatrix(),t.dispatchEvent(p2),t.update(),r=a.NONE},this.update=(function(){let X=new Z,ge=new jt().setFromUnitVectors(o.up,new Z(0,1,0)),Ie=ge.clone().invert(),Ge=new Z,ke=new jt,ft=new Z,nt=2*Math.PI;return function(At=null){let st=t.object.position;X.copy(st).sub(t.target),X.applyQuaternion(ge),f.setFromVector3(X),t.autoRotate&&r===a.NONE&&Q(C(At)),t.enableDamping?(f.theta+=m.theta*t.dampingFactor,f.phi+=m.phi*t.dampingFactor):(f.theta+=m.theta,f.phi+=m.phi);let Mt=t.minAzimuthAngle,Pt=t.maxAzimuthAngle;isFinite(Mt)&&isFinite(Pt)&&(Mt<-Math.PI?Mt+=nt:Mt>Math.PI&&(Mt-=nt),Pt<-Math.PI?Pt+=nt:Pt>Math.PI&&(Pt-=nt),Mt<=Pt?f.theta=Math.max(Mt,Math.min(Pt,f.theta)):f.theta=f.theta>(Mt+Pt)/2?Math.max(Mt,f.theta):Math.min(Pt,f.theta)),f.phi=Math.max(t.minPolarAngle,Math.min(t.maxPolarAngle,f.phi)),f.makeSafe(),t.enableDamping===!0?t.target.addScaledVector(d,t.dampingFactor):t.target.add(d),t.target.sub(t.cursor),t.target.clampLength(t.minTargetRadius,t.maxTargetRadius),t.target.add(t.cursor);let ao=!1;if(t.zoomToCursor&&g||t.object.isOrthographicCamera)f.radius=O(f.radius);else{let de=f.radius;f.radius=O(f.radius*u),ao=de!=f.radius}if(X.setFromSpherical(f),X.applyQuaternion(Ie),st.copy(t.target).add(X),t.object.lookAt(t.target),t.enableDamping===!0?(m.theta*=1-t.dampingFactor,m.phi*=1-t.dampingFactor,d.multiplyScalar(1-t.dampingFactor)):(m.set(0,0,0),d.set(0,0,0)),t.zoomToCursor&&g){let de=null;if(t.object.isPerspectiveCamera){let Ze=X.length();de=O(Ze*u);let j=Ze-de;t.object.position.addScaledVector(b,j),t.object.updateMatrixWorld(),ao=!!j}else if(t.object.isOrthographicCamera){let Ze=new Z(E.x,E.y,0);Ze.unproject(t.object);let j=t.object.zoom;t.object.zoom=Math.max(t.minZoom,Math.min(t.maxZoom,t.object.zoom/u)),t.object.updateProjectionMatrix(),ao=j!==t.object.zoom;let $=new Z(E.x,E.y,0);$.unproject(t.object),t.object.position.sub($).add(Ze),t.object.updateMatrixWorld(),de=X.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),t.zoomToCursor=!1;de!==null&&(this.screenSpacePanning?t.target.set(0,0,-1).transformDirection(t.object.matrix).multiplyScalar(de).add(t.object.position):(vc.origin.copy(t.object.position),vc.direction.set(0,0,-1).transformDirection(t.object.matrix),Math.abs(t.object.up.dot(vc.direction))<py?o.lookAt(t.target):(v2.setFromNormalAndCoplanarPoint(t.object.up,t.target),vc.intersectPlane(v2,t.target))))}else if(t.object.isOrthographicCamera){let de=t.object.zoom;t.object.zoom=Math.max(t.minZoom,Math.min(t.maxZoom,t.object.zoom/u)),de!==t.object.zoom&&(t.object.updateProjectionMatrix(),ao=!0)}return u=1,g=!1,ao||Ge.distanceToSquared(t.object.position)>A||8*(1-ke.dot(t.object.quaternion))>A||ft.distanceToSquared(t.target)>A?(t.dispatchEvent(p2),Ge.copy(t.object.position),ke.copy(t.object.quaternion),ft.copy(t.target),!0):!1}})(),this.dispose=function(){t.domElement.removeEventListener("contextmenu",De),t.domElement.removeEventListener("pointerdown",ie),t.domElement.removeEventListener("pointercancel",fe),t.domElement.removeEventListener("wheel",Ee),t.domElement.removeEventListener("pointermove",re),t.domElement.removeEventListener("pointerup",fe),t.domElement.getRootNode().removeEventListener("keydown",Re,{capture:!0}),t._domElementKeyEvents!==null&&(t._domElementKeyEvents.removeEventListener("keydown",ce),t._domElementKeyEvents=null)};let t=this,a={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=a.NONE,A=1e-6,f=new Yc,m=new Yc,u=1,d=new Z,i=new Te,s=new Te,h=new Te,c=new Te,p=new Te,v=new Te,I=new Te,w=new Te,x=new Te,b=new Z,E=new Te,g=!1,l=[],y={},B=!1;function C(X){return X!==null?2*Math.PI/60*t.autoRotateSpeed*X:2*Math.PI/60/60*t.autoRotateSpeed}function S(X){let ge=Math.abs(X*.01);return Math.pow(.95,t.zoomSpeed*ge)}function Q(X){m.theta-=X}function k(X){m.phi-=X}let z=(function(){let X=new Z;return function(Ie,Ge){X.setFromMatrixColumn(Ge,0),X.multiplyScalar(-Ie),d.add(X)}})(),T=(function(){let X=new Z;return function(Ie,Ge){t.screenSpacePanning===!0?X.setFromMatrixColumn(Ge,1):(X.setFromMatrixColumn(Ge,0),X.crossVectors(t.object.up,X)),X.multiplyScalar(Ie),d.add(X)}})(),R=(function(){let X=new Z;return function(Ie,Ge){let ke=t.domElement;if(t.object.isPerspectiveCamera){let ft=t.object.position;X.copy(ft).sub(t.target);let nt=X.length();nt*=Math.tan(t.object.fov/2*Math.PI/180),z(2*Ie*nt/ke.clientHeight,t.object.matrix),T(2*Ge*nt/ke.clientHeight,t.object.matrix)}else t.object.isOrthographicCamera?(z(Ie*(t.object.right-t.object.left)/t.object.zoom/ke.clientWidth,t.object.matrix),T(Ge*(t.object.top-t.object.bottom)/t.object.zoom/ke.clientHeight,t.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),t.enablePan=!1)}})();function D(X){t.object.isPerspectiveCamera||t.object.isOrthographicCamera?u/=X:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),t.enableZoom=!1)}function M(X){t.object.isPerspectiveCamera||t.object.isOrthographicCamera?u*=X:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),t.enableZoom=!1)}function _(X,ge){if(!t.zoomToCursor)return;g=!0;let Ie=t.domElement.getBoundingClientRect(),Ge=X-Ie.left,ke=ge-Ie.top,ft=Ie.width,nt=Ie.height;E.x=Ge/ft*2-1,E.y=-(ke/nt)*2+1,b.set(E.x,E.y,1).unproject(t.object).sub(t.object.position).normalize()}function O(X){return Math.max(t.minDistance,Math.min(t.maxDistance,X))}function F(X){i.set(X.clientX,X.clientY)}function H(X){_(X.clientX,X.clientX),I.set(X.clientX,X.clientY)}function G(X){c.set(X.clientX,X.clientY)}function L(X){s.set(X.clientX,X.clientY),h.subVectors(s,i).multiplyScalar(t.rotateSpeed);let ge=t.domElement;Q(2*Math.PI*h.x/ge.clientHeight),k(2*Math.PI*h.y/ge.clientHeight),i.copy(s),t.update()}function P(X){w.set(X.clientX,X.clientY),x.subVectors(w,I),x.y>0?D(S(x.y)):x.y<0&&M(S(x.y)),I.copy(w),t.update()}function W(X){p.set(X.clientX,X.clientY),v.subVectors(p,c).multiplyScalar(t.panSpeed),R(v.x,v.y),c.copy(p),t.update()}function V(X){_(X.clientX,X.clientY),X.deltaY<0?M(S(X.deltaY)):X.deltaY>0&&D(S(X.deltaY)),t.update()}function ee(X){let ge=!1;switch(X.code){case t.keys.UP:X.ctrlKey||X.metaKey||X.shiftKey?k(2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):R(0,t.keyPanSpeed),ge=!0;break;case t.keys.BOTTOM:X.ctrlKey||X.metaKey||X.shiftKey?k(-2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):R(0,-t.keyPanSpeed),ge=!0;break;case t.keys.LEFT:X.ctrlKey||X.metaKey||X.shiftKey?Q(2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):R(t.keyPanSpeed,0),ge=!0;break;case t.keys.RIGHT:X.ctrlKey||X.metaKey||X.shiftKey?Q(-2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):R(-t.keyPanSpeed,0),ge=!0;break}ge&&(X.preventDefault(),t.update())}function q(X){if(l.length===1)i.set(X.pageX,X.pageY);else{let ge=Ce(X),Ie=.5*(X.pageX+ge.x),Ge=.5*(X.pageY+ge.y);i.set(Ie,Ge)}}function N(X){if(l.length===1)c.set(X.pageX,X.pageY);else{let ge=Ce(X),Ie=.5*(X.pageX+ge.x),Ge=.5*(X.pageY+ge.y);c.set(Ie,Ge)}}function U(X){let ge=Ce(X),Ie=X.pageX-ge.x,Ge=X.pageY-ge.y,ke=Math.sqrt(Ie*Ie+Ge*Ge);I.set(0,ke)}function oe(X){t.enableZoom&&U(X),t.enablePan&&N(X)}function ne(X){t.enableZoom&&U(X),t.enableRotate&&q(X)}function te(X){if(l.length==1)s.set(X.pageX,X.pageY);else{let Ie=Ce(X),Ge=.5*(X.pageX+Ie.x),ke=.5*(X.pageY+Ie.y);s.set(Ge,ke)}h.subVectors(s,i).multiplyScalar(t.rotateSpeed);let ge=t.domElement;Q(2*Math.PI*h.x/ge.clientHeight),k(2*Math.PI*h.y/ge.clientHeight),i.copy(s)}function J(X){if(l.length===1)p.set(X.pageX,X.pageY);else{let ge=Ce(X),Ie=.5*(X.pageX+ge.x),Ge=.5*(X.pageY+ge.y);p.set(Ie,Ge)}v.subVectors(p,c).multiplyScalar(t.panSpeed),R(v.x,v.y),c.copy(p)}function K(X){let ge=Ce(X),Ie=X.pageX-ge.x,Ge=X.pageY-ge.y,ke=Math.sqrt(Ie*Ie+Ge*Ge);w.set(0,ke),x.set(0,Math.pow(w.y/I.y,t.zoomSpeed)),D(x.y),I.copy(w);let ft=(X.pageX+ge.x)*.5,nt=(X.pageY+ge.y)*.5;_(ft,nt)}function Y(X){t.enableZoom&&K(X),t.enablePan&&J(X)}function se(X){t.enableZoom&&K(X),t.enableRotate&&te(X)}function ie(X){t.enabled!==!1&&(l.length===0&&(t.domElement.setPointerCapture(X.pointerId),t.domElement.addEventListener("pointermove",re),t.domElement.addEventListener("pointerup",fe)),!ye(X)&&(_e(X),X.pointerType==="touch"?le(X):Ae(X)))}function re(X){t.enabled!==!1&&(X.pointerType==="touch"?xe(X):we(X))}function fe(X){switch(Pe(X),l.length){case 0:t.domElement.releasePointerCapture(X.pointerId),t.domElement.removeEventListener("pointermove",re),t.domElement.removeEventListener("pointerup",fe),t.dispatchEvent(g2),r=a.NONE;break;case 1:let ge=l[0],Ie=y[ge];le({pointerId:ge,pageX:Ie.x,pageY:Ie.y});break}}function Ae(X){let ge;switch(X.button){case 0:ge=t.mouseButtons.LEFT;break;case 1:ge=t.mouseButtons.MIDDLE;break;case 2:ge=t.mouseButtons.RIGHT;break;default:ge=-1}switch(ge){case Gr.DOLLY:if(t.enableZoom===!1)return;H(X),r=a.DOLLY;break;case Gr.ROTATE:if(X.ctrlKey||X.metaKey||X.shiftKey){if(t.enablePan===!1)return;G(X),r=a.PAN}else{if(t.enableRotate===!1)return;F(X),r=a.ROTATE}break;case Gr.PAN:if(X.ctrlKey||X.metaKey||X.shiftKey){if(t.enableRotate===!1)return;F(X),r=a.ROTATE}else{if(t.enablePan===!1)return;G(X),r=a.PAN}break;default:r=a.NONE}r!==a.NONE&&t.dispatchEvent(Wf)}function we(X){switch(r){case a.ROTATE:if(t.enableRotate===!1)return;L(X);break;case a.DOLLY:if(t.enableZoom===!1)return;P(X);break;case a.PAN:if(t.enablePan===!1)return;W(X);break}}function Ee(X){t.enabled===!1||t.enableZoom===!1||r!==a.NONE||(X.preventDefault(),t.dispatchEvent(Wf),V(ve(X)),t.dispatchEvent(g2))}function ve(X){let ge=X.deltaMode,Ie={clientX:X.clientX,clientY:X.clientY,deltaY:X.deltaY};switch(ge){case 1:Ie.deltaY*=16;break;case 2:Ie.deltaY*=100;break}return X.ctrlKey&&!B&&(Ie.deltaY*=10),Ie}function Re(X){X.key==="Control"&&(B=!0,t.domElement.getRootNode().addEventListener("keyup",be,{passive:!0,capture:!0}))}function be(X){X.key==="Control"&&(B=!1,t.domElement.getRootNode().removeEventListener("keyup",be,{passive:!0,capture:!0}))}function ce(X){t.enabled===!1||t.enablePan===!1||ee(X)}function le(X){switch(Ve(X),l.length){case 1:switch(t.touches.ONE){case Or.ROTATE:if(t.enableRotate===!1)return;q(X),r=a.TOUCH_ROTATE;break;case Or.PAN:if(t.enablePan===!1)return;N(X),r=a.TOUCH_PAN;break;default:r=a.NONE}break;case 2:switch(t.touches.TWO){case Or.DOLLY_PAN:if(t.enableZoom===!1&&t.enablePan===!1)return;oe(X),r=a.TOUCH_DOLLY_PAN;break;case Or.DOLLY_ROTATE:if(t.enableZoom===!1&&t.enableRotate===!1)return;ne(X),r=a.TOUCH_DOLLY_ROTATE;break;default:r=a.NONE}break;default:r=a.NONE}r!==a.NONE&&t.dispatchEvent(Wf)}function xe(X){switch(Ve(X),r){case a.TOUCH_ROTATE:if(t.enableRotate===!1)return;te(X),t.update();break;case a.TOUCH_PAN:if(t.enablePan===!1)return;J(X),t.update();break;case a.TOUCH_DOLLY_PAN:if(t.enableZoom===!1&&t.enablePan===!1)return;Y(X),t.update();break;case a.TOUCH_DOLLY_ROTATE:if(t.enableZoom===!1&&t.enableRotate===!1)return;se(X),t.update();break;default:r=a.NONE}}function De(X){t.enabled!==!1&&X.preventDefault()}function _e(X){l.push(X.pointerId)}function Pe(X){delete y[X.pointerId];for(let ge=0;ge<l.length;ge++)if(l[ge]==X.pointerId){l.splice(ge,1);return}}function ye(X){for(let ge=0;ge<l.length;ge++)if(l[ge]==X.pointerId)return!0;return!1}function Ve(X){let ge=y[X.pointerId];ge===void 0&&(ge=new Te,y[X.pointerId]=ge),ge.set(X.pageX,X.pageY)}function Ce(X){let ge=X.pointerId===l[0]?l[1]:l[0];return y[ge]}t.domElement.addEventListener("contextmenu",De),t.domElement.addEventListener("pointerdown",ie),t.domElement.addEventListener("pointercancel",fe),t.domElement.addEventListener("wheel",Ee,{passive:!1}),t.domElement.getRootNode().addEventListener("keydown",Re,{passive:!0,capture:!0}),this.update()}};var gy=18/36;function yc(e){return 2*Math.atan(gy/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(yc(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Uf=-.135;function vy(e){let o=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(Uf+o*(-.2068-Uf))*n}var x2=.122,S8={w:3840,h:1600,ax:3840*(.5-Uf),ay:1600*(.5+x2)};function y2({canvas:e}){let o=new Ni(yc(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:x2};function t(){o.setViewOffset(innerWidth,innerHeight,vy(innerWidth/innerHeight)*innerWidth,-n.shift*innerHeight,innerWidth,innerHeight)}t();let a=new Z(3,4.45,120),r=new Z(8,4.45,0);o.position.copy(a);let A=new xc(o,e);A.target.copy(r),A.enableDamping=!0,A.dampingFactor=.06,A.minDistance=6,A.maxDistance=320,A.maxPolarAngle=Math.PI*.495;let f=null,m=()=>{};function u(p){f=p.FLY,m=()=>p.syncFromCamera()}function d(p,v,I,w,x,b){return o.position.set(p,v,I),o.lookAt(w,x,b),m(),{eye:o.position.toArray(),yaw:f.yaw,pitch:f.pitch}}function i(p){if(f.on=p==="fly",f.on)A.update(),m(),A.enabled=!1;else{let I=new Z;o.getWorldDirection(I),A.target.copy(o.position).addScaledVector(I,60),o.rotation.z=0,o.fov=f.fov0,t(),A.enabled=!0,A.update()}let v=document.getElementById("c-cam");v&&v.value!==p&&(v.value=p)}function s(){A.enabled=!1,o.position.copy(a),A.target.copy(r),o.up.set(0,1,0),o.lookAt(r),o.rotation.z=0,o.aspect=innerWidth/innerHeight,o.fov=f.fov0=yc(o.aspect),t(),o.updateProjectionMatrix(),f.on=!0,m();let p=document.getElementById("c-cam");p&&(p.value="fly")}let h=1.33;function c(){s(),o.position.lerpVectors(r,a,h),A.target.copy(r)}return{camera:o,controls:A,heroFov:yc,HORIZON:n,applyHorizon:t,HERO_POS:a,HERO_TARGET:r,DEFAULT_PULLBACK:h,LOOKAT:d,setCamMode:i,restoreHero:s,restoreDefault:c,bindFly:u}}var Io=.008333333333333333,xy=Io*Io,qf=Math.exp(-.7*Io),yy=28,Ei=class{constructor({nx:o,ny:n,positions:t,pins:a}){this.nx=o,this.ny=n,this.rest=Float64Array.from(t),this.x=Float64Array.from(t),this.previous=Float64Array.from(t),this.velocity=new Float64Array(t.length),this.inv=new Float64Array(t.length/3).fill(1);for(let u of a)this.inv[u]=0;this.pins=a;let r=[];this.accumulator=0,this.time=0;let A=(u,d,i)=>{let s=Math.hypot(...[0,1,2].map(h=>t[u*3+h]-t[d*3+h]));r.push({a:u,b:d,length:s,compliance:i})};for(let u=0;u<n;u++)for(let d=0;d<o;d++){let i=u*o+d;d+1<o&&A(i,i+1,1e-8),u+1<n&&A(i,i+o,1e-8),d+1<o&&u+1<n&&(A(i,i+o+1,5e-8),A(i+1,i+o,5e-8)),d+2<o&&A(i,i+2,2e-4),u+2<n&&A(i,i+2*o,2e-4)}let f=r.filter(u=>this.inv[u.a]+this.inv[u.b]>0),m=f.length;this.ends=new Int32Array(m*2),this.length=new Float64Array(m),this.alpha=new Float64Array(m),this.lambda=new Float64Array(m),this.share=new Float64Array(m),this.give=new Float64Array(m*2),f.forEach((u,d)=>{this.give[d*2]=this.inv[u.a],this.give[d*2+1]=this.inv[u.b],this.ends[d*2]=u.a*3,this.ends[d*2+1]=u.b*3,this.length[d]=u.length,this.alpha[d]=u.compliance/xy,this.share[d]=1/(this.inv[u.a]+this.inv[u.b]+this.alpha[d])}),this.taut=r.filter(u=>u.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let u=0;u<this.inv.length;u++){let d=a[0],i=1/0;for(let s of a){let h=Math.hypot(...[0,1,2].map(c=>t[u*3+c]-t[s*3+c]));h<i&&(i=h,d=s)}this.tetherPin[u]=d*3,this.tetherLength[u]=i*1.015}}step(o,n,t=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(o,.1)),.1);this.accumulator+1e-10>=Io;)this.substep(n,t),this.accumulator-=Io}substep(o,n){let{x:t,previous:a,velocity:r,inv:A,rest:f,nx:m,ny:u}=this,d=A.length;a.set(t),this.time+=Io;let i=this.time*2.6,s=this.time*4.3;for(let g=0,l=0,y=0;g<d;g++,++y===m&&(y=0,l++)){let B=g*3;if(!A[g]){t[B]=f[B],t[B+1]=f[B+1],t[B+2]=f[B+2],r[B]=r[B+1]=r[B+2]=0;continue}let C=y>0?B-3:B,S=y+1<m?B+3:B,Q=l>0?B-3*m:B,k=l+1<u?B+3*m:B,z=a[S]-a[C],T=a[S+1]-a[C+1],R=a[S+2]-a[C+2],D=a[k]-a[Q],M=a[k+1]-a[Q+1],_=a[k+2]-a[Q+2],O=T*_-R*M,F=R*D-z*_,H=z*M-T*D,G=Math.sqrt(O*O+F*F+H*H)||1;O/=G,F/=G,H/=G;let L=o(a[B],a[B+1],a[B+2]),P=L[0],W=L[1],V=P-r[B],ee=-r[B+1],q=W-r[B+2],N=V*O+ee*F+q*H,U=Math.sqrt(P*P+W*W),oe=Math.max(0,Math.min(1,(3.5-U)/1.5)),ne=1+3*oe*oe*(3-2*oe),te=f[B]*.72+f[B+2]*.61,J=oe*Math.min(1.3,U*1.35)*(.72*Math.sin(i+te+f[B+1]*.65)+.28*Math.sin(s+te*1.7-f[B+1]*1.2)),K=N+J,Y=Math.max(-28,Math.min(28,1.05*ne*K*Math.abs(K))),se=(.06+.18*Math.min(10,Math.sqrt(V*V+ee*ee+q*q)))*(1+1.8*oe);r[B]=(r[B]+(Y*O+se*(V-N*O))*Io)*qf,r[B+1]=(r[B+1]+(Y*F+se*(ee-N*F)-9.81)*Io)*qf,r[B+2]=(r[B+2]+(Y*H+se*(q-N*H))*Io)*qf,t[B]+=r[B]*Io,t[B+1]+=r[B+1]*Io,t[B+2]+=r[B+2]*Io}let{ends:h,give:c,length:p,alpha:v,lambda:I,share:w,tetherPin:x,tetherLength:b}=this,E=p.length;I.fill(0);for(let g=0;g<yy;g++){for(let l=0;l<E;l++){let y=h[l*2],B=h[l*2+1],C=t[B]-t[y],S=t[B+1]-t[y+1],Q=t[B+2]-t[y+2],k=Math.sqrt(C*C+S*S+Q*Q)||1e-9,z=(p[l]-k-v[l]*I[l])*w[l];I[l]+=z;let T=z/k,R=c[l*2]*T,D=c[l*2+1]*T;t[y]-=R*C,t[y+1]-=R*S,t[y+2]-=R*Q,t[B]+=D*C,t[B+1]+=D*S,t[B+2]+=D*Q}for(let l=0;l<d;l++)if(A[l]){let y=l*3,B=x[l],C=b[l],S=t[y]-f[B],Q=t[y+1]-f[B+1],k=t[y+2]-f[B+2],z=S*S+Q*Q+k*k;if(z>C*C){let T=C/Math.sqrt(z);t[y]=f[B]+S*T,t[y+1]=f[B+1]+Q*T,t[y+2]=f[B+2]+k*T}t[y+1]<n&&(t[y+1]=n)}}for(let g=0;g<d;g++)if(A[g]){let l=g*3;r[l]=(t[l]-a[l])/Io,r[l+1]=(t[l+1]-a[l+1])/Io,r[l+2]=(t[l+2]-a[l+2])/Io}}maxStretch(){return Math.max(...this.taut.map(o=>Math.hypot(...[0,1,2].map(n=>this.x[o.a*3+n]-this.x[o.b*3+n]))/o.length))}};function w2(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),wy(e)}function wy(e){return(e.parent?e.parent.matrixWorld.clone().invert():new je).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new ct().setFromObject(e)}function E2(e,o){let n=new Map,t=[],a=new Float64Array(e.length);for(let r=0;r<o.length;r+=3){let[A,f,m]=[o[r]*3,o[r+1]*3,o[r+2]*3],u=(i,s,h)=>e[i+h]-e[s+h],d=[0,1,2].map(i=>{let s=(i+1)%3,h=(i+2)%3;return u(m,f,s)*u(A,f,h)-u(m,f,h)*u(A,f,s)});for(let i of[A,f,m])for(let s=0;s<3;s++)a[i+s]+=d[s]}for(let r=0;r<a.length;r+=3){let A=1/(Math.hypot(a[r],a[r+1],a[r+2])||1);a[r]*=A,a[r+1]*=A,a[r+2]*=A}for(let r=0;r<e.length/3;r++){let A=Math.round(e[r*3]*2e4)+","+Math.round(e[r*3+1]*2e4)+","+Math.round(e[r*3+2]*2e4),f=n.get(A);if(!f){n.set(A,[[r]]);continue}let m=f.find(([u])=>a[u*3]*a[r*3]+a[u*3+1]*a[r*3+1]+a[u*3+2]*a[r*3+2]>.15);m?m.push(r):f.push([r])}for(let r of n.values())for(let A of r)A.length>1&&t.push(A.length,...A);return Int32Array.from(t)}function b2(e,o){for(let n=0;n<o.length;n+=o[n]+1){let t=0,a=0,r=0,A=n+1+o[n];for(let m=n+1;m<A;m++){let u=o[m]*3;t+=e[u],a+=e[u+1],r+=e[u+2]}let f=1/(Math.sqrt(t*t+a*a+r*r)||1);t*=f,a*=f,r*=f;for(let m=n+1;m<A;m++){let u=o[m]*3;e[u]=t,e[u+1]=a,e[u+2]=r}}}function Ey(e){return e.garments.map(({patch:o,binding:n})=>{let t=new Int32Array(n.length),a=new Int32Array(4*t.length),r=new Float64Array(a.length),A=new Float64Array(t.length);for(let f=0;f<t.length;f++){let m=n[f];t[f]=m.id,A[f]=m.blend,a.set(m.keys,f*4),r.set(m.weights,f*4)}return{nx:o.nx,ny:o.ny,positions:Array.from(o.rest),pins:Array.from(o.pins),ids:t,keys:a,weights:r,blend:A}})}var by=1/30;function B2(e,o,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(t){let a=this.bind(t);for(;!a.next().done;);},async prepare(t,a){let r=this.bind(t),A=performance.now();for(;!r.next().done;)performance.now()-A<4||(await a(),A=performance.now())},*bind(t){let a=t.geometry,r=a.attributes.position,A=Float32Array.from(r.array),f=r.count;t.updateWorldMatrix(!0,!1);for(let T=0;T<f;T++)A[T*3+1]=-r.getZ(T),A[T*3+2]=r.getY(T);let m=t.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),u=new e.Vector3(1,0,0).transformDirection(m),d=new e.Vector3(u.z,0,-u.x),i=T=>.208+.12*T*T,s=new Uint8Array(f),h=Int32Array.from({length:f},(T,R)=>R),c=T=>{for(;h[T]!==T;)h[T]=h[h[T]],T=h[T];return T},p=(T,R)=>{s[T]&&s[R]&&(h[c(T)]=c(R))},v=new Map;for(let T=0;T<f;T++){T%2048||(yield);let R=A[T*3],D=A[T*3+2];if(s[T]=Math.abs(R)<.858&&D<i(R)-.012,!s[T])continue;let M=R>.704?1:0,_=Math.round(R*1e4),O=Math.round(A[T*3+1]*1e4),F=Math.round(D*1e4),H=Math.abs(_)<5e4&&Math.abs(O)<5e4&&Math.abs(F)<5e4?(((_+5e4)*100001+(O+5e4))*100001+(F+5e4))*2+M:`${_},${O},${F},${M}`;v.has(H)?p(T,v.get(H)):v.set(H,T)}let I=a.index?.array||Uint32Array.from({length:f},(T,R)=>R);for(let T=0;T<I.length;T+=3)for(let R=0;R<3;R++){!R&&!(T%6144)&&(yield);let D=I[T+R],M=I[T+(R+1)%3];A[D*3]>.704==A[M*3]>.704&&p(D,M)}let w=new Map;for(let T=0;T<f;T++){if(T%4096||(yield),!s[T])continue;let R=c(T);w.has(R)||w.set(R,[]),w.get(R).push(T)}let x=[...w.values()].filter(T=>T.length>150),b=.004,E=.003,g=new Map,l=new Uint8Array(f),y=(T,R,D)=>Math.abs(T)<5e4&&Math.abs(R)<5e4&&Math.abs(D)<5e4?((T+5e4)*100001+(R+5e4))*100001+(D+5e4):`${T},${R},${D}`,B=0;for(let T=0;T<x.length;T++)for(let R of x[T]){B++%1024||(yield),l[R]=1;let D=y(Math.floor(A[R*3]/b),Math.floor(A[R*3+1]/b),Math.floor(A[R*3+2]/b));g.has(D)||g.set(D,[]),g.get(D).push({id:R,garment:T})}for(let T=0;T<f;T++)if(s[T]&&!l[T]){B++%384||(yield);let R=A[T*3],D=A[T*3+1],M=A[T*3+2],_=Math.floor(R/b),O=Math.floor(D/b),F=Math.floor(M/b),H=-1,G=E*E;for(let L=-1;L<=1;L++)for(let P=-1;P<=1;P++)for(let W=-1;W<=1;W++)for(let V of g.get(y(_+L,O+P,F+W))||[]){let ee=V.id*3,q=R-A[ee],N=D-A[ee+1],U=M-A[ee+2],oe=q*q+N*N+U*U;oe<G&&(G=oe,H=V.garment)}H>=0&&x[H].push(T)}yield,w2(t),a.computeBoundingSphere(),t.boundingSphere=a.boundingSphere.clone(),t.boundingSphere.radius+=3,t.frustumCulled=!0;let C=new Int8Array(f).fill(-1);x.forEach((T,R)=>{for(let D of T)C[D]=R});let S=this.line=fu(a,T=>C[T]>=0);a.index&&a.setIndex(S.thin(a.index)),this.position=a.attributes.position,this.normal=a.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let Q=[];for(let T of x){let R=1/0,D=-1/0,M=1/0;for(let V of T)R=Math.min(R,A[V*3]),D=Math.max(D,A[V*3]),M=Math.min(M,A[V*3+2]);let _=m.getMaxScaleOnAxis(),O=(D-R)*_,F=Math.max(5,Math.ceil(O/.09)+1),H=Math.max(5,Math.ceil((i((R+D)/2)-M)*_/.09)+1),G=[],L=new e.Vector3;for(let V=0;V<H;V++)for(let ee=0;ee<F;ee++){let q=R+(D-R)*ee/(F-1),N=V/(H-1);L.set(q,0,i(q)+(M-i(q))*N).applyMatrix4(m),G.push(...L.toArray())}let P=new Ei({nx:F,ny:H,positions:G,pins:[0,F-1]}),W=[];for(let V of T){B++%1024||(yield);let ee=A[V*3],q=A[V*3+2],N=Math.max(0,Math.min(F-1.00001,(ee-R)/(D-R)*(F-1))),U=Math.max(0,Math.min(H-1.00001,(i(ee)-q)/(i(ee)-M)*(H-1))),oe=Math.floor(N),ne=Math.floor(U),te=N-oe,J=U-ne,K=[ne*F+oe,ne*F+oe+1,(ne+1)*F+oe,(ne+1)*F+oe+1],Y=[(1-te)*(1-J),te*(1-J),(1-te)*J,te*J],se=(i(ee)-q)*_,ie=Math.min(1,Math.max(0,(se-.03)/.09));W.push({id:V,keys:K,weights:Y,blend:ie})}this.garments.push({patch:P,binding:W,normal:d}),Q.push({ids:T,w:(D-R)*_,x:(R+D)/2,at:V=>[(A[V*3]-R)*_,(i(A[V*3])-A[V*3+2])*_]})}yield;let k=au(f,Q.sort((T,R)=>T.x-R.x),a.index?.array),z=Q.map(T=>{let R=Math.ceil(T.w*100)+1,D=new Float64Array(R),M=new Uint16Array(R);for(let _ of T.ids)if(k[_*4+1]<900){let F=Math.min(R-1,Math.floor(k[_*4]/100));D[F]+=k[_*4+2],M[F]++}return _=>{let O=_*100-.5,F=Math.floor(O),H=G=>{for(let L=0;L<9;L++)for(let P of[G-L,G+L])if(P>=0&&P<R&&M[P])return D[P]/M[P];return 0};return H(F)+(H(F+1)-H(F))*(O-F)}});for(let T of S.strays){let R=-1,D=null,M=.1;Q.forEach((_,O)=>{let F=_.at(T),H=Math.max(-F[0],F[0]-_.w,0);(H<M||H===M&&R>=0&&_.w<Q[R].w)&&(M=H,R=O,D=[Math.min(_.w,Math.max(0,F[0])),Math.max(0,F[1])])}),R>=0&&(k[T*4]=D[0]*1e4,k[T*4+1]=D[1]*1e4,k[T*4+2]=z[R](D[0]),k[T*4+3]=R+2)}a.setAttribute("aCloth",new e.BufferAttribute(k,4)),this.mesh=t,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((T,R)=>T+R.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(t){let a;try{a=new Worker(t.url,{type:"module"})}catch(d){console.warn("cloth worker unavailable, solving on the main thread",d);return}let r=this.mesh.geometry,A=r.index?Int32Array.from(r.index.array):Int32Array.from({length:this.position.count},(d,i)=>i);a.onmessage=d=>{let i=d.data;if(i.type==="ready"){this.affected=i.affected,this.normal.array.set(i.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(i.type==="result"){let s=new Float32Array(i.data),h=s.length,c=this.from;if(!this.to)this.from=s.slice();else if(this.alpha===1)this.from=this.to;else{let I=this.from,w=this.to,x=this.alpha;for(let b=0;b<h;b++)I[b]+=(w[b]-I[b])*x;c=w}let p=performance.now(),v=this.lastResultAt?(p-this.lastResultAt)/1e3:0;this.lastResultAt=p,this.to=s,this.alpha=0,this.blendDt=Math.max(i.dt||0,Math.min(v,.25),.001),this.buffer=c?c.buffer:null,this.inFlight=!1,this.lastMaxStretch=i.maxStretch}},a.onerror=d=>{console.warn("cloth worker failed, solving on the main thread",d.message||d),this.worker=null,this.workerReady=!1,this.inFlight=!1};let f=Float32Array.from(this.rest),m=Ey(this),u=[A.buffer,f.buffer];for(let d of m)u.push(d.keys.buffer,d.weights.buffer,d.blend.buffer,d.ids.buffer);a.postMessage({type:"init",rest:f,index:A,garments:m,dir:t.dir,top:t.top},u),this.worker=a,this.cfg=t},step(t){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+t,by);let A=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(A&&this.ran>8)){let[f,m]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:f,adv:m,buffer:u},u?[u]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+t/this.blendDt),A)return;let f=this.from,m=this.to,u=this.alpha,d=this.position.array,i=this.normal.array,s=this.affected;for(let h=0;h<s.length;h++){let c=s[h]*3,p=h*6;d[c]=f[p]+(m[p]-f[p])*u,d[c+1]=f[p+1]+(m[p+1]-f[p+1])*u,d[c+2]=f[p+2]+(m[p+2]-f[p+2])*u;let v=f[p+3]+(m[p+3]-f[p+3])*u,I=f[p+4]+(m[p+4]-f[p+4])*u,w=f[p+5]+(m[p+5]-f[p+5])*u,x=Math.sqrt(v*v+I*I+w*w)||1;i[c]=v/x,i[c+1]=I/x,i[c+2]=w/x}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let a=this.position.array,r=this.normal.array;for(let{patch:A,binding:f}of this.garments){A.step(t,o);for(let{id:m,keys:u,weights:d,blend:i}of f)for(let s=0;s<3;s++){let h=0;for(let c=0;c<4;c++)h+=(A.x[u[c]*3+s]-A.rest[u[c]*3+s])*d[c];a[m*3+s]=this.rest[m*3+s]+h*i,r[m*3+s]=this.restNormal[m*3+s]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),b2(this.normal.array,this.joined||=E2(this.rest,this.mesh.geometry.index.array))}}}function I2({islandTop:e,clothWorkerUrl:o,syncCloth:n,field:t=[160,80]}){let a={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new Z(.9207,.3903,0)}},r=e;function A(w,x){let b=Math.sin(w*127.1+x*311.7)*43758.5453;return b-Math.floor(b)}let f=new Float64Array(256*6).fill(NaN);function m(w,x,b){f[w]=x,f[w+1]=b,f[w+2]=A(x,b),f[w+3]=A(x+1,b),f[w+4]=A(x,b+1),f[w+5]=A(x+1,b+1)}function u(w,x){let b=((x&15)*16+(w&15))*6;return(f[b]!==w||f[b+1]!==x)&&m(b,w,x),b+2}function d(w,x){let b=Math.floor(w),E=Math.floor(x),g=w-b,l=x-E;g=g*g*(3-2*g),l=l*l*(3-2*l);let y=u(b,E),B=f[y],C=f[y+1],S=f[y+2],Q=f[y+3];return(B*(1-g)+C*g)*(1-l)+(S*(1-g)+Q*g)*l}let i=ks.toHalfFloat;function s(){let w=0,x=0;for(;w===0;)w=Math.random();for(;x===0;)x=Math.random();return Math.sqrt(-2*Math.log(w))*Math.cos(2*Math.PI*x)}let h={x:NaN,y:NaN,z:NaN},c={dir:new Te(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(w){let b=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*w+b*Math.sqrt(w)*s(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*w,a.spd.value=this.U,a.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(w,x,b,E){return h.x=w,h.y=x,h.z=b,this.atPoint(h,E)},atPoint({x:w,y:x,z:b},E){let g=this.dir,l=w*g.x+b*g.y-this.adv,y=-w*g.y+b*g.x,B=d(l*.04,y*.1),C=d(l*.17+7.3,y*.24-3.1),S=.45+1*B+.35*(C-.5),Q=.55+.45*Math.min(Math.max((x-r+.4)/5,0),1),k=this.U*S*Q,z=(C-.5)*.45,T=Math.cos(z),R=Math.sin(z);return E.x=k*(g.x*T-g.y*R),E.y=k*(g.x*R+g.y*T),E}},p={W:t[0],H:t[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new Te},uSize:{value:new Te(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(w){this.box=w;let x=this.W*this.H;this.d=new Float32Array(x*2),this.v=new Float32Array(x*2),this.w0=new Float32Array(x);for(let b=0;b<this.H;b++)for(let E=0;E<this.W;E++)this.w0[b*this.W+E]=2*Math.PI*(1.15+.09*(d(E*.11,b*.13)-.5));this.data=new Uint16Array(x*4),this.tex=new qo(this.data,this.W,this.H,_o,zo),this.tex.minFilter=this.tex.magFilter=Yt,this.tex.wrapS=this.tex.wrapT=ba,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(w.min.x,w.min.z),this.uSize.value.set(w.max.x-w.min.x,w.max.z-w.min.z)},step(w){if(!this.box)return;let{W:x,H:b,d:E,v:g,w0:l,data:y}=this,B=this.uSize.value.x/x,C=this.uSize.value.y/b,S=this.uMin.value.x,Q=this.uMin.value.y,k=.38,z=.7,T=.16,R=3,D=c.dir.x,M=c.dir.y,_=c.adv,O=c.U,F=.55+.45*Math.min(Math.max((r+.4-r+.4)/5,0),1),H=NaN,G=NaN,L=0,P=0,W=0,V=0,ee=NaN,q=NaN,N=0,U=0,oe=0,ne=0;for(let te=0;te<b;te++){let J=Q+(te+.5)*C,K=J*M,Y=J*D;for(let se=0;se<x;se++){let ie=te*x+se,re=ie*2,fe=S+(se+.5)*B,Ae=fe*D+K-_,we=-fe*M+Y,Ee=Ae*.04,ve=we*.1,Re=Math.floor(Ee),be=Math.floor(ve);if(Ee-=Re,ve-=be,Ee=Ee*Ee*(3-2*Ee),ve=ve*ve*(3-2*ve),Re!==H||be!==G){H=Re,G=be;let st=u(Re,be);L=f[st],P=f[st+1],W=f[st+2],V=f[st+3]}let ce=(L*(1-Ee)+P*Ee)*(1-ve)+(W*(1-Ee)+V*Ee)*ve;if(Ee=Ae*.17+7.3,ve=we*.24-3.1,Re=Math.floor(Ee),be=Math.floor(ve),Ee-=Re,ve-=be,Ee=Ee*Ee*(3-2*Ee),ve=ve*ve*(3-2*ve),Re!==ee||be!==q){ee=Re,q=be;let st=u(Re,be);N=f[st],U=f[st+1],oe=f[st+2],ne=f[st+3]}let le=(N*(1-Ee)+U*Ee)*(1-ve)+(oe*(1-Ee)+ne*Ee)*ve,xe=O*(.45+1*ce+.35*(le-.5))*F,De=(le-.5)*.45,_e=Math.cos(De),Pe=Math.sin(De),ye=xe*(D*_e-M*Pe),Ve=xe*(D*Pe+M*_e),Ce=Math.sqrt(ye*ye+Ve*Ve),Le=l[ie],X=se>0?re-2:re,ge=se<x-1?re+2:re,Ie=te>0?re-2*x:re,Ge=te<b-1?re+2*x:re,ke=E[X]+E[ge]+E[Ie]+E[Ge]-4*E[re],ft=E[X+1]+E[ge+1]+E[Ie+1]+E[Ge+1]-4*E[re+1],nt=z*Ce*ye-Le*Le*E[re]-2*k*Le*g[re]+R*ke,It=z*Ce*Ve-Le*Le*E[re+1]-2*k*Le*g[re+1]+R*ft;g[re]+=nt*w,g[re+1]+=It*w,E[re]+=g[re]*w,E[re+1]+=g[re+1]*w;let At=Math.sqrt(E[re]*E[re]+E[re+1]*E[re+1]);At>T&&(E[re]*=T/At,E[re+1]*=T/At),y[ie*4]=i(E[re]),y[ie*4+1]=i(E[re+1]),y[ie*4+2]=i(Ce)}}this.tex.needsUpdate=!0}},v=new Te,I=B2(qe,(w,x,b)=>(c.at(w,x,b,v),[v.x,v.y]),n?null:{url:o,dir:c.dir.toArray(),top:r,state:()=>[c.U,c.adv]});return{WIND:a,Wind:c,Grass:p,Cloth:I}}function C2({onReport:e,onEnd:o}){let n=document.getElementById("loading"),t=n&&n.querySelector(".fill"),a=n&&n.querySelector(".pct"),r=-1,A=0,f=0,m=0,u="loading",d=h=>{if(!Number.isFinite(h))return;A=Math.max(A,Math.min(1,h));let c=A===1?100:Math.min(99,Math.round(A*100));c!==r&&(r=c,n?.report?.(c),t&&(t.style.transform="scaleX("+c/100+")"),a&&(a.textContent=c+"%"),n&&n.setAttribute("aria-valuenow",String(c)))},i=h=>{Number.isFinite(h)&&(f=Math.max(f,h),d(f))},s=h=>{clearInterval(m),m=setInterval(()=>{if(A>=h-5e-4){clearInterval(m);return}d(Math.max(f,A+(h-A)*.08))},120)};return d(.02),e(h=>{if(h.type==="progress"&&h.total)i(.02+.43*Math.min(1,h.loaded/h.total));else if(h.type==="stage"){let c={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[h.stage];c&&typeof h.frac=="number"?(clearInterval(m),i(c[0]+(c[1]-c[0])*Math.min(1,h.frac))):c&&(i(c[0]),s(h.stage==="warming"?.855:c[1]))}else h.type==="ready"&&(clearInterval(m),i(1))}),addEventListener("message",h=>{h.origin!==location.origin||h.source!==window.parent||!h.data||u==="done"||h.data.isola==="progress"&&typeof h.data.f=="number"&&i(Math.min(.99,h.data.f))}),{ready(){u!=="done"&&(u="done",clearInterval(m),o())},get state(){return u}}}var By=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),S2=e=>Math.atan2(Math.sin(e),Math.cos(e)),M2=1.9;function Q2({camera:e,canvas:o,FLY:n,moving:t,groundY:a,trunk:r,onChange:A,enabled:f}){let m={eye:.62,yawOff:null,pitch:.035},u=()=>{if(m.yawOff!==null)return m.yawOff;let F=Math.min(1,Math.max(0,(innerWidth/innerHeight-1)/1.4));return-2.65+.3*F*F*(3-2*F)},d=null,i=[],s="free",h=null,c=new dA,p=new Te,v=new Z;function I(F){F.updateWorldMatrix(!0,!1);let H=F.geometry;H.boundingBox||H.computeBoundingBox();let G=H.boundingBox.clone(),L=H.attributes.position,P=-1/0,W=new Z,V=(G.max.x-G.min.x)*.2,ee=(G.min.z+G.max.z)/2;if(L&&L.array)for(let oe=0;oe<L.count;oe++)W.fromBufferAttribute(L,oe),Math.abs(W.x)<V&&W.z>ee&&W.y>P&&(P=W.y);Number.isFinite(P)||(P=G.min.y+(G.max.y-G.min.y)*.4);let q=F.matrixWorld.clone(),N=new Z(0,P,ee+(G.max.z-ee)*.15).applyMatrix4(q),U=new Z().setFromMatrixColumn(q,2);U.y=0,U.normalize(),d={mat:q,inv:q.clone().invert(),bb:G,seat:N,fwd:U}}function w(F,H=0){F.updateWorldMatrix(!0,!1);let G=F.geometry;G.boundingBox||G.computeBoundingBox();let L=G.boundingBox.clone();H&&L.expandByScalar(-H),i.push({inv:F.matrixWorld.clone().invert(),bb:L})}let x=new Z,b=new Z,E=new ct,g=new Hi,l=new Z;function y(F,H,G,L,P){if(x.copy(G.origin).applyMatrix4(F),b.copy(G.direction).transformDirection(F),E.copy(H),L){let W=new Z().setFromMatrixColumn(P,0).length(),V=new Z().setFromMatrixColumn(P,1).length(),ee=new Z().setFromMatrixColumn(P,2).length();E.min.x-=L/W,E.max.x+=L/W,E.min.y-=L/V,E.max.y+=L/V,E.min.z-=L/ee,E.max.z+=L/ee}return g.set(x,b),g.intersectBox(E,l)?l.applyMatrix4(F.clone().invert()).distanceTo(G.origin):1/0}function B(F,H,G){if(!d||!f())return!1;let L=o.getBoundingClientRect();p.set((F-L.left)/L.width*2-1,-((H-L.top)/L.height)*2+1),e.updateMatrixWorld(),c.setFromCamera(p,e);let P=c.ray,W=d.seat.distanceTo(P.origin),V=L.height/2/Math.tan(e.fov*Math.PI/360),ee=Math.max(.05,(G?14:4)*W/V),q=y(d.inv,d.bb,P,ee,d.mat);if(!Number.isFinite(q))return!1;for(let N of i)if(y(N.inv,N.bb,P,0,null)<q-.3)return!1;if(r()){let N=r(),U=P.origin.x-N.x,oe=P.origin.z-N.z,ne=P.direction.x,te=P.direction.z,J=ne*ne+te*te,K=2*(U*ne+oe*te),Y=U*U+oe*oe-.6*.6,se=K*K-4*J*Y;if(J>1e-9&&se>0){let ie=(-K-Math.sqrt(se))/(2*J);if(ie>0&&ie<q-.3&&P.origin.y+P.direction.y*ie<N.top)return!1}}return!0}function C(){return{pos:d.seat.clone().add(v.set(0,m.eye,0)),yaw:S2(Math.atan2(-d.fwd.x,-d.fwd.z)+u()),pitch:m.pitch}}function S(){let F=v.set(-Math.sin(n.yaw),0,-Math.cos(n.yaw)),H=d.seat.clone().applyMatrix4(d.inv),G=F.clone().transformDirection(d.inv),L=new Z;d.mat.decompose(new Z,new jt,L);let P=1/0;for(let ee of["x","z"])Math.abs(G[ee])>1e-6&&(P=Math.min(P,((G[ee]>0?d.bb.max[ee]+M2/L[ee]:d.bb.min[ee]-M2/L[ee])-H[ee])/G[ee]));let W=H.addScaledVector(G,P).applyMatrix4(d.mat).addScaledVector(F,.35),V=r();if(V){let ee=W.x-V.x,q=W.z-V.z,N=Math.hypot(ee,q);if(N<V.r+.2){let U=(V.r+.2)/Math.max(N,.001);W.x=V.x+ee*U,W.z=V.z+q*U}}return W.y=Math.max(1.2,a(W.x,W.z)+1.8),{pos:W,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}function Q(F,H,G){h={from:{pos:e.position.clone(),yaw:n.yaw,pitch:n.pitch},to:F,t:0,T:H,next:G,lift:G==="seated"?Math.min(3,e.position.distanceTo(F.pos)*.06):0}}function k(F){if(!d||s==="in"||s==="seated")return;let H=C(),G=e.position.distanceTo(H.pos);s="in",A(!0),Q(H,F?0:Math.min(4.2,1.5+G/45),"seated"),F&&T(0)}function z(){s!=="seated"&&s!=="in"||(s="out",A(!1),Q(S(),1,"free"))}function T(F){if(s!=="free"){if((s==="seated"||s==="in")&&t()&&z(),n.vel.set(0,0,0),h){h.t+=F;let H=h.T>0?By(h.t/h.T):1,G=h.from,L=h.to;e.position.lerpVectors(G.pos,L.pos,H),e.position.y+=h.lift*Math.sin(Math.PI*H),n.yaw=G.yaw+S2(L.yaw-G.yaw)*H,n.pitch=G.pitch+(L.pitch-G.pitch)*H,n.lookX=n.lookY=0,e.rotation.set(n.pitch,n.yaw,0,"YXZ"),H>=1&&(s=h.next,h=null);return}s==="seated"&&(e.position.copy(C().pos),n.pitch=Math.max(-.2,Math.min(.55,n.pitch)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let R=null,D=0,M=0,_=!1;o.addEventListener("pointerdown",F=>{F.isPrimary&&F.button===0&&(R={id:F.pointerId,x:F.clientX,y:F.clientY,t:performance.now()})}),addEventListener("pointerup",F=>{let H=R;if(R=null,!H||F.pointerId!==H.id)return;let G=F.pointerType!=="mouse",L=G?12:6;Math.hypot(F.clientX-H.x,F.clientY-H.y)>L||performance.now()-H.t>600||s==="free"&&B(F.clientX,F.clientY,G)&&k(!1)}),o.addEventListener("pointermove",F=>{if(F.pointerType!=="mouse"||F.buttons){_&&O(!1);return}let H=F.clientX,G=F.clientY,L=()=>{D=performance.now(),O(s==="free"&&B(H,G,!1))};clearTimeout(M),performance.now()-D>60?L():M=setTimeout(L,60)}),o.addEventListener("pointerleave",()=>O(!1));function O(F){F!==_&&(_=F,document.body.classList.toggle("over-bench",F))}return{addBench:I,addOccluder:w,tick:T,sit:k,stand:z,holds:()=>s!=="free",release(){s!=="free"&&(s="free",h=null,A(!1))},get state(){return s},get info(){return d&&{seat:d.seat.toArray(),fwd:d.fwd.toArray(),ground:a(d.seat.x,d.seat.z)}},LOOK:m}}function R2(e,o){let n=e.matrixWorld.clone().invert(),t=new je,a=$i(n),r=new io,A=new ct,f=new Z,m=new Z,u=[],d=new WeakMap;function i(v){if(!v.isPerspectiveCamera||v.isArrayCamera||!e.visible)return 0;v.updateWorldMatrix(!0,!1),t.multiplyMatrices(n,v.matrixWorld),f.setFromMatrixPosition(t);let I=f.z>o.z[1]?1:f.z<o.z[0]?-1:0;if(!I||f.y<.2||f.y>3.2)return 0;let w=o.z[I>0?1:0];if(Math.abs(f.z-w)>5)return 0;t.multiply(v.projectionMatrixInverse);for(let x=0;x<4;x++)if(m.set(x&1?1:-1,x&2?1:-1,-1).applyMatrix4(t),(m.z-w)*I<.1||(m.sub(f),m.z*I>=0)||(m.multiplyScalar((w-.4*I-f.z)/m.z).add(f),!(m.x>o.x[0]+.6&&m.x<o.x[1]-.6&&m.y>-.35&&m.y<3.3)))return 0;return I}function s(v){v?.visible&&(v.visible=!1,u.push(v))}function h(v,I){if(!v.visible||v.castShadow||!v.geometry.boundingBox)return;let w=d.get(v);w||(v.updateWorldMatrix(!0,!1),w=v.geometry.boundingBox.clone().applyMatrix4(t.multiplyMatrices(n,v.matrixWorld)),d.set(v,w)),(I>0?w.max.z<o.z[1]-1.5:w.min.z>o.z[0]+1.5)&&s(v)}function c(v,I,w,x,b){let E=i(v);if(E){if(s(I),b){t.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse).multiply(e.matrixWorld),r.setFromProjectionMatrix(t);let g=o.z[E>0?1:0],l=(y,B)=>{!y.visible||!y.geometry.boundingBox||(A.copy(a.local(y,B)),E>0?A.min.z=Math.max(A.min.z,g-.45):A.max.z=Math.min(A.max.z,g+.45),(A.isEmpty()||!r.intersectsBox(A))&&a.omit(y))};for(let{mesh:y,drift:B}of b)l(y,B);for(let y of w)l(y.mesh,1.05);for(let y of x)for(let B of y.meshes)l(B,1.05);return}for(let g of w)h(g.mesh,E);for(let g of x)for(let l of g.meshes)h(l,E)}}function p(){for(a.end();u.length;)u.pop().visible=!0}return{covered:i,begin:c,end:p}}var Iy="6.0.21",Cy="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function k2(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var L2=typeof window>"u";function Sy(e,o){if(!o)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),t=/Version\/(\d+)/.exec(e),a=n?parseInt(n[1],10):void 0,r=t?parseInt(t[1],10):void 0;return a!==void 0&&r!==void 0?a>=7&&r>a?r:a:a??r}var dr=(()=>{if(L2)return;let{userAgent:e,platform:o,maxTouchPoints:n}=window.navigator,t=/(iphone|ipod|ipad)/i.test(e),a=o==="iPad"||o==="MacIntel"&&n>0,r=/android/i.test(e),A=Sy(e,t||a);return{isIpad:a,isMobile:r||t||a,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:A}})(),T2=34962;function My(e,o,n){if(!n)return[o];let t="801621810",a="8016218135",r="80162181161",A=dr?.isIpad?[["a7",r,12],["a8",a,15],["a8x",a,15],["a9",a,15],["a9x",a,15],["a10",a,15],["a10x",a,15],["a12",t,15],["a12x",t,15],["a12z",t,15],["a14",t,15],["a15",t,15],["a16",t,15],["a17 pro",t,15],["m1",t,15],["m2",t,15],["m3",t,15],["m4",t,15],["m5",t,15]]:[["a7",r,12],["a8",a,12],["a9",a,15],["a10",a,15],["a11",t,15],["a12",t,15],["a13",t,15],["a14",t,15],["a15",t,15],["a16",t,15],["a17 pro",t,15],["a18",t,15],["a18 pro",t,15],["a19",t,15],["a19 pro",t,15]];if(!(dr?.iOSVersion!==void 0&&dr.iOSVersion>=14)){let f=Ty(e);if(f==="80162181255")A=A.filter(([,,m])=>m>=14);else{let m=A.filter(([,u])=>u===f);m.length&&(A=m)}}return A=ky(A,dr?.iOSVersion,!!dr?.isIpad),A.map(([f])=>`apple ${f} gpu`)}var Qy=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function Ry(e,o){let n=Qy.findLast(t=>e>=t.minIOS);return n?o?n.ipad:n.iphone:0}function ky(e,o,n){if(!o)return e;let t=Ry(o,n);return t?e.filter(([a])=>{if(a.startsWith("m"))return!0;let r=/^a(\d+)/.exec(a);return r?parseInt(r[1],10)>=t:!0}):e}function Ty(e){let o=e.createShader(35633),n=e.createShader(35632),t=e.createProgram();if(!(n&&o&&t))return;e.shaderSource(o,`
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
  `),e.compileShader(o),e.compileShader(n),e.attachShader(t,o),e.attachShader(t,n),e.linkProgram(t),e.detachShader(t,o),e.detachShader(t,n),e.deleteShader(o),e.deleteShader(n),e.useProgram(t);let a=e.createBuffer();e.bindBuffer(T2,a),e.bufferData(T2,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let r=e.getAttribLocation(t,"aPosition");e.vertexAttribPointer(r,3,5126,!1,0,0),e.enableVertexAttribArray(r),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let A=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,A),e.deleteProgram(t),e.deleteBuffer(a),A.join("")}function Dy(e,o,n){return o==="apple gpu"?My(e,o,n):[o]}function bi(e){"@babel/helpers - typeof";return bi=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(o){return typeof o}:function(o){return o&&typeof Symbol=="function"&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},bi(e)}function zy(e,o){if(bi(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var t=n.call(e,o||"default");if(bi(t)!="object")return t;throw TypeError("@@toPrimitive must return a primitive value.")}return(o==="string"?String:Number)(e)}function _y(e){var o=zy(e,"string");return bi(o)=="symbol"?o:o+""}function Ly(e,o,n){return(o=_y(o))in e?Object.defineProperty(e,o,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[o]=n,e}var D2=class extends Error{constructor(...e){super(...e),Ly(this,"name","OutdatedBenchmarksError")}};function Fy(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var Vf=[],z2=[];function Hy(e,o){if(e===o)return 0;let n=e;e.length>o.length&&(e=o,o=n);let t=e.length,a=o.length;for(;t>0&&e.charCodeAt(t-1)===o.charCodeAt(a-1);)t--,a--;let r=0;for(;r<t&&e.charCodeAt(r)===o.charCodeAt(r);)r++;if(t-=r,a-=r,t===0)return a;let A,f=0,m,u,d=0,i=0;for(;d<t;)z2[d]=e.charCodeAt(r+d),Vf[d]=++d;for(;i<a;)for(A=o.charCodeAt(r+i),m=i++,f=i,d=0;d<t;d++)u=A===z2[d]?m:m+1,m=Vf[d],f=Vf[d]=m>f?u>f?f+1:u:u>m?m+1:u;return f}function Ny(e){return e.split(/[.,()[\]/\s]/g).sort().filter((o,n,t)=>n===0||o!==t[n-1]).join(" ")}function Py(e,o=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:o,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function Gy(e){return e!=null}var F2=async({mobileTiers:e=[0,15,30,60],desktopTiers:o=[0,15,30,60],override:n={},glContext:t,failIfMajorPerformanceCaveat:a=!1,benchmarksURL:r=`https://unpkg.com/@pmndrs/detect-gpu@${Iy}/dist/benchmarks`}={})=>{let A={},f=!1;if(L2)return{tier:0,type:"SSR"};let{isIpad:m=!!dr?.isIpad,isMobile:u=!!dr?.isMobile,screenSize:d=window.screen,loadBenchmarks:i=async g=>{let[l,...y]=await fetch(`${r}/${g}`).then(B=>B.json());if(parseInt(l.split(".")[0],10)<4)throw new D2("Detect GPU benchmark data is out of date. Please update to version 4x");return y}}=n,{renderer:s}=n,h=g=>{let l=u?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let y of l)if(g.includes(y))return y};async function c(g){let l=h(g);if(!l)return;let y=`${u?"m":"d"}-${l}${m?"-ipad":""}.json`,B=A[y]=A[y]??i(y),C;try{C=await B}catch(G){if(G instanceof D2)throw G;f=!0;return}let S=Fy(g),Q=C.filter(([,G])=>G===S);Q.length||(Q=C.filter(([G])=>G.includes(g)));let k=Q.length;if(k===0)return;let z=Ny(g),[T,,,,R]=k>1?Q.map(G=>[G,Hy(z,G[2])]).sort(([,G],[,L])=>G-L)[0][0]:Q[0],D=Number.MAX_VALUE,M,{devicePixelRatio:_}=window,O=d.width*_*d.height*_;for(let G of R){let[L,P]=G,W=L*P,V=Math.abs(O-W);V<D&&(D=V,M=G)}if(!M)return;let[,,F,H]=M;return[D,F,T,H]}let p=(g,l,y,B,C)=>({device:C,fps:B,gpu:y,isMobile:u,tier:g,type:l}),v,I="";if(s)s=k2(s),v=[s];else{let g=t||Py(dr?.isSafari12,a);if(!g)return p(0,"WEBGL_UNSUPPORTED");let l=dr?.isFirefox?null:g.getExtension("WEBGL_debug_renderer_info");if(s=l?g.getParameter(l.UNMASKED_RENDERER_WEBGL):g.getParameter(g.RENDERER),!s)return p(1,"FALLBACK");I=s,s=k2(s),v=Dy(g,s,u)}if(!u&&s==="apple gpu")return p(_2(60,o),"BENCHMARK","apple m-series",60);let w=(await Promise.all(v.map(c))).filter(Gy).sort(([g=Number.MAX_VALUE,l],[y=Number.MAX_VALUE,B])=>g===y?l-B:g-y);if(!w.length){let g=s.replace(/,/g,""),l=Cy.find(y=>g.includes(y));return l?p(0,"BLOCKLISTED",l):f?p(1,"BENCHMARK_FETCH_FAILED",`${s} (${I})`):p(1,"FALLBACK",`${s} (${I})`)}let[,x,b,E]=w[0];return x===-1?p(0,"BLOCKLISTED",b,x,E):p(_2(x,u?e:o),"BENCHMARK",b,x,E)};function _2(e,o){for(let n=o.length-1;n>=0;n--)if(e>=o[n])return n;return 0}var Kf=5e4,H2=e=>e.isInterleavedBufferAttribute?e.data:e,Yf=e=>{let o=e.getWorldScale(new Z);return Math.max(o.x,o.y,o.z)||1};function N2(e,o){let n=new Set;for(let a of o){for(let r of Object.values(a.geometry.attributes))n.add(H2(r));a.geometry.index&&n.add(a.geometry.index)}let t=[];return e.traverse(a=>{a.isMesh&&a.geometry&&Object.values(a.geometry.attributes).some(r=>n.has(H2(r)))&&t.push(a)}),t}function P2(e,o,{workerUrl:n,ratio:t=.2,error:a=.03,far:r=null,farOnly:A=[],keep:f=new Set}){return new Promise((m,u)=>{let d;try{d=new Worker(n,{type:"module"})}catch(v){u(v);return}let i=[],s=performance.now(),h=0,c=(v,I,w,x)=>{let b=v.geometry,E=b.index,g=b.attributes.position;if(!E||!E.array||!g||b.groups.length)return;let l=g.count,y=new Float32Array(l*3);for(let C=0;C<l;C++)y[C*3]=g.getX(C),y[C*3+1]=g.getY(C),y[C*3+2]=g.getZ(C);let B=new Uint32Array(E.array);i.push({id:h,o:v,level:I,before:B.length/3,n:l}),d.postMessage({id:h++,index:B,positions:y,target:Math.max(3,Math.floor(B.length*w/3)*3),error:x/Yf(v),lock:I==="near"},[B.buffer,y.buffer])};for(let v of e)c(v,"near",v.userData.lightenRatio||t,v.userData.lightenError||a),r&&c(v,"far",r.ratio,r.error);if(r)for(let v of A)c(v,"far",r.ratio,r.error);if(!i.length){d.terminate(),m([]);return}let p=new Map;d.onerror=v=>{d.terminate(),u(v.error||new Error(v.message))},d.onmessage=({data:{id:v,index:I}})=>{if(p.set(v,I),p.size<i.length)return;d.terminate();for(let b of o)b.geometry.dispose();let w=new Map;for(let b of i){let E=p.get(b.id),g=new Be(b.n<=65536?new Uint16Array(E):E,1),l=b.o.userData.lod||(b.o.userData.lod={near:b.o.geometry.index,far:null,on:"near"});b.level==="near"?(b.o.geometry.setIndex(g),l.near=g):l.far=g;let y=w.get(b.o)||w.set(b.o,[b.o.name,b.before,b.before,b.before]).get(b.o);y[b.level==="near"?2:3]=E.length/3}for(let b of o)f.has(b.geometry)||Ta(b,new Set);let x=[...w.values()];x.forEach(b=>b.push(Math.round(performance.now()-s))),m(x)}})}function G2(e){return e.filter(o=>o.geometry.index&&o.geometry.index.array&&o.geometry.attributes.position&&!o.geometry.groups.length).map(o=>{let n=o.geometry.attributes.position,t=n.count,a=new Float32Array(t*3);for(let r=0;r<t;r++)a[r*3]=n.getX(r),a[r*3+1]=n.getY(r),a[r*3+2]=n.getZ(r);return{o,positions:a,index:new Uint32Array(o.geometry.index.array),n:t,scale:Yf(o)}})}function O2(e,{workerUrl:o,ratio:n=.04,error:t=.4,fine:a=null}){return new Promise((r,A)=>{let f;try{f=new Worker(o,{type:"module"})}catch(s){A(s);return}let m=performance.now(),u=new Map,d=[];for(let s of e)if(s.before=s.index.length/3,d.push({j:s,ratio:n,error:t}),a)for(let h of a.errors)d.push({j:s,ratio:0,error:h,fine:!0});let i=d.length;if(!i){f.terminate(),r([]);return}f.onerror=s=>{f.terminate(),A(s.error||new Error(s.message))},f.onmessage=({data:{id:s,index:h}})=>{let{j:c,error:p,fine:v}=d[s],I=new Be(c.n<=65536?new Uint16Array(h):h,1),w=u.get(c)||u.set(c,[c.o.name,c.before,0]).get(c),x=c.o.userData.lod||(c.o.userData.lod={near:c.o.geometry.index,far:null,on:"near"});if(v?((w.fine||={})[p]=h.length/3,h.length<x.near.count/2&&((x.fine||=[]).push({error:p,index:I}),x.fine.sort((b,E)=>b.error-E.error))):(x.far=I,w[2]=h.length/3),--i===0){if(f.terminate(),a)for(let{o:E}of e){let{near:g,fine:l}=E.userData.lod;l&&Wy(E,a.moving.includes(E)?l.at(-1).index:g)}let b=[...u.values()];b.forEach(E=>E.push(Math.round(performance.now()-m))),r(b)}},d.forEach(({j:s,ratio:h,error:c},p)=>{let v=d[p+1]?.j!==s,I=v?s.index:s.index.slice(),w=v?s.positions:s.positions.slice();f.postMessage({id:p,index:I,positions:w,target:Math.max(3,Math.floor(s.before*h)*3),error:c/s.scale,lock:!1},[I.buffer,w.buffer]),v&&(s.index=s.positions=null)})})}var Oy=e=>{let o=e.getWorldScale(new Z),n=Math.max(o.x,o.y,o.z);return n/Math.min(o.x,o.y,o.z)<1.01?null:o.toArray().map(t=>t/n)};function jf(e){return e.filter(o=>(o.userData.lod?.near||o.geometry.index)?.array&&o.geometry.attributes.position&&!o.geometry.groups.length).map(o=>{let n=o.geometry,t=n.attributes.position.count,a=r=>{let A=new Float32Array(t*r.itemSize);for(let f=0,m=0;f<t;f++)for(let u=0;u<r.itemSize;u++)A[m++]=r.getComponent(f,u);return A};return{o,n:t,index:new Uint32Array((o.userData.lod?.near||n.index).array),positions:a(n.attributes.position),scale:Yf(o),stretch:Oy(o),attributes:Object.keys(n.attributes).filter(r=>r!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(r)).map(r=>({name:r,size:n.attributes[r].itemSize,array:a(n.attributes[r])}))}})}function Jf(e,o=3e3,n=()=>!1){let t=new Map,a=[];return e.traverse(r=>{r.isMesh&&t.set(r.geometry,(t.get(r.geometry)||0)+1)}),e.traverse(r=>{let A=r.geometry;!r.isMesh||!r.frustumCulled||/grass/.test(r.name)||r.isSkinnedMesh||r.isInstancedMesh||r.isBatchedMesh||A.isInstancedBufferGeometry||Array.isArray(r.material)||!A.index||(r.userData.lod?.near||A.index).count<o*3||A.groups.length||A.morphAttributes.position||A.drawRange.start||A.drawRange.count!==1/0||r.onBeforeRender!==Sa.prototype.onBeforeRender||t.get(A)>1||A.userData.dynamic||r.userData.dynamic||r.userData.lod?.fine||Object.values(A.attributes).some(f=>f.isInstancedBufferAttribute||f.usage===Ia)||n(r)||a.push(r)}),a}function W2(e,{workerUrl:o,errors:n=[.003,.006,.01,.02],each:t=()=>{}}){return new Promise((a,r)=>{if(!e.length){a([]);return}let A;try{A=new Worker(o,{type:"module"})}catch(i){r(i);return}let f=[],m=performance.now(),u=0,d=()=>{let{o:i,index:s,positions:h,attributes:c,scale:p,stretch:v}=e[u];A.postMessage({mesh:{index:s,positions:h,attributes:c,scale:p,stretch:v,errors:n,keep:i.userData.keepThin??.5}})};A.onerror=i=>{A.terminate(),r(i.error||new Error(i.message))},A.onmessage=({data:i})=>{let s=e[u],h=s.o.userData.lod||={near:s.o.geometry.index,far:null,on:"near"},c=h.near.count,p=[s.o.name,s.index.length/3,c/3];i.forEach((v,I)=>{v.length>c/1.5||(c=v.length,p.push(c/3),(h.fine||=[]).push({error:n[I],index:new Be(s.n<=65536?new Uint16Array(v):v,1)}))}),f.push(p),t(s),s.index=s.positions=s.attributes=null,++u<e.length?d():(A.terminate(),f.ms=Math.round(performance.now()-m),a(f))},d()})}function Wy(e,o){let n=null;e.userData.castIndex=o,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(o)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function ua({at:e=80,back:o=65}){let n=[],t=new Z,a=new Z;function r(s){s.geometry.boundingSphere||s.geometry.computeBoundingSphere(),n.push(s)}let A=!1;function f(s){A=!1;for(let h of n){let c=h.userData.lod;if(!c||!c.far)continue;t.copy(h.geometry.boundingSphere.center).applyMatrix4(h.matrixWorld),h.getWorldScale(a);let p=t.distanceTo(s.position)-h.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z);c.on==="near"&&p>e?(h.geometry.setIndex(c.far),c.on="far",A=!0):c.on==="far"&&p<o&&(h.geometry.setIndex(c.near),c.on="near",A=!0)}}function m(s){return f(s),A}function u(){for(let s of n){let h=s.userData.lod;h&&h.far&&h.on==="near"&&s.geometry.setIndex(h.far)}}function d(){for(let s of n){let h=s.userData.lod;if(h&&h.far&&h.on==="near"){let c=h.drawn||h.near;s.geometry.index!==c&&s.geometry.setIndex(c)}}}function i(s,h,c=1/3){for(let p of n){let v=p.userData.lod;if(!v.fine)continue;t.copy(p.geometry.boundingSphere.center).applyMatrix4(p.matrixWorld),p.getWorldScale(a);let I=t.distanceTo(s.position)-p.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z),w=v.on==="far"?v.far:v.near;for(let{error:x,index:b}of v.fine)b.count<w.count&&I>(v.drawn===b?.9:1)*x*h/c&&(w=b);v.drawn=w,p.geometry.index!==w&&p.geometry.setIndex(w)}}return{add:r,update:m,meshes:n,mirror:u,main:d,eye:i}}var xr=typeof WebAssembly=="object"&&jc.supported,mn=xr?jc:Fo;xr||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var $o="v766",u1="v399",og,Uy=new Promise(e=>{og=e}),mt=new URLSearchParams(location.search).has("dev");mt&&document.body.classList.add("dev");var ng=Promise.resolve(jh).then(vu),Xe=new URLSearchParams(location.search),Pr=matchMedia("(hover: none) and (pointer: coarse)").matches,ht={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=ht;ht.slim=IA;var Ne=(()=>{try{return new eA({powerPreference:Pr?"high-performance":"default",antialias:Xe.has("aa"),preserveDrawingBuffer:Xe.has("capture")})}catch(e){throw fr("This browser could not start WebGL 2 for the island."),e}})();Ne.debug.checkShaderErrors=mt;var{WORLD_URL:rg,GLB_URL:ag,GLB_ABS:t1,GLB_BYTES:V2,MEADOW_URL:qy,MEADOW_ABS:sg,MEADOW_SOURCE:d1,MEADOW_REST_URL:Vy,MEADOW_REST_ABS:ig}=WA(Xe,mt,Pr&&xr);window.WORLD_URL=rg;Pr&&Gf(Ne,4);pA(Ne,{size:Pr?512:1024});var Fc=C2({onReport:Xh,onEnd:()=>{pn.readyAt||(pn.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),V0?1800:300)}}),Ky=performance.now(),cg=(async()=>{let e=V0?await $h(t1,$o,V2):null;return e0({url:ag,abs:t1,blob:e,size:V2,cache:!rg&&!mt&&!e?"background":!1},(o,n)=>Zt({type:"progress",loaded:o,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),fr("The island could not load."),null));Xm(Ne);Ne.shadowMap.enabled=!0;Ne.shadowMap.type=S1;var gr=!Pr&&!Xe.get("tier")&&!Xe.has("capture")?await F2({glContext:Ne.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,h1=!!(gr&&gr.type==="BENCHMARK"&&gr.tier<=1),Yy=h1||!xr;xr||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");gr&&console.info(`gpu: ${gr.gpu||"?"} rank ${gr.tier} (${gr.type})${gr.fps?" (~"+gr.fps+" fps in the table)":""}${h1?" - the light tier":""}`);var lg=!1,vn=e2({renderer:Ne,q:Xe,touchFirst:Pr,dev:mt,knobs:ht,mirrorTarget:()=>Gn&&Gn.getRenderTarget(),onDprChange:()=>{lg&&Uo.resize()},light:Yy,hooks:{samples:e=>{let o=Uo.samples;return Uo.setSamples(e),o},kuwHalf:e=>{let o=Uo.kuwaharaHalf;return Uo.setKuwaharaHalf(e),o},bladeNear:e=>{let o=_c.value;return _c.value=e,$c({near:e,far:w1.value,from:Ti.value.x,to:Ti.value.y,feet:E1.value}),o}}}),Fe=vn.memory,pn=vn.TIER;Fe&&Gf(Ne,4);window.TIER=pn;window.applyDpr=vn.applyDpr;Object.assign(Ne.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});Ne.setDrawingBufferSize(innerWidth,innerHeight,vn.fitDpr(vn.dpr));addEventListener("resize",vn.requestResize);Ne.toneMapping=z1;Ne.outputColorSpace=uo;document.getElementById("app").appendChild(Ne.domElement);var We=new Ma;Xe.has("noorder")||Hm(qe,Ne,We);var o1=null,Co=zm(),fg=e=>{let o=window.HOUSE_WALK;return o?.ajar?o.windows?.glass(e)||null:Mi?.from(e.position)?Mi:null},jy=Bm(We,on,ht,fg,()=>a1,Co,e=>ht.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>o1?.from(e.position)?o1:null);We.background=new lt("#8b95ab");We.fog=new tA("#98a0b2",900,3400);var Ag={value:null},Hc={value:new Z(.84,.242,.485).normalize()},m1={value:1},va=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+$o)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);let o=await e.arrayBuffer(),t=new DataView(o).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(o,4,t)).replace(/\0+$/,"")),r=(m,u)=>{let d=new Int16Array(o,u,m.count),i=new Float32Array(m.count);for(let s=0;s<m.count;s++)i[s]=d[s]/a.scale;return{N:m.N,x0:m.x0,z0:m.z0,cw:m.cw,ch:m.ch,h:i}},A=4+t,f=A+a.island.count*2;return{island:r(a.island,A),ground:r(a.ground,f),profile:a.profile}}).catch(e=>{throw fr("The island could not load."),e});o1=Gm(va.island);var Is={...va.profile,originalGround:va.ground},vo=ah?lh(va.island,.02,{trunk:Jn}):null,ug=Is.offsets[me.nodes.house],Ue={state:"idle",pending:!1,door:null,load:()=>{}},to={value:1};for(let e of Object.values(q0.views))for(let o of["eye","target"])e[o][1]+=ug;var ga=[],Nc={value:new Ds().load("./interior-warm.webp?v="+u1)};Fe&&(Nc.value.userData.halved=!0);ga.push(Nc.value);Nc.value.colorSpace=uo;var Pc=Xe.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,Jy=!Fe&&(!Pc||mt||Xe.has("capture")),vr=bu({scene:We,build:u1,phone:Fe&&!(mt&&Xe.get("phonesky")==="0"),visibleSun:Hc,visibleSunOn:m1,billow:Jy,still:Pc,halve:e=>{Fe?Zi(e,1024):mt&&Xe.get("sky")==="half"&&Zi(e,1024)}});ga.push(vr.panoTex);vr.billowTex&&ga.push(vr.billowTex);Ag.value=vr.panoTex;window.SKY=vr;var dg=y2({canvas:Ne.domElement}),{camera:ze,controls:p1,heroFov:hg,HORIZON:Xy,applyHorizon:mg,LOOKAT:g1,setCamMode:pg,restoreHero:v1,restoreDefault:gg}=dg,x1=e=>(...o)=>(xa.release(),e(...o));window.LOOKAT=x1(g1);window.restoreHero=x1(v1);window.restoreDefault=x1(gg);var{COLLIDE:Pn,groundY:oo,registerBox:K2,registerLine:$y,buildGroundGrid:Zy,collideCamera:vg}=$p({camera:ze,grid:va.island}),Dc=fp({groundY:oo});window.COLLIDE=Pn;window.groundY=oo;var gn=Zp({camera:ze,controls:p1,groundY:oo,locked:()=>Ue.pending,canvas:Ne.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),turnEl:document.getElementById("turn"),collideCamera:e=>{xa.holds()||vg(e)},fov0:hg(innerWidth/innerHeight),touchFirst:Pr,onHeroKey:()=>{xa.release(),v1()}});dg.bindFly(gn);var{FLY:xn,MOVE:n1,fly:xg,walk:yg}=gn;await new Promise(e=>setTimeout(e,0));var ys=qu({scene:We,camera:ze,groundY:oo,still:Pc,lightTier:Fe,wind:()=>fo.gust.value});window.LIFE=ys;await new Promise(e=>setTimeout(e,0));var zc=Yu({scene:We,camera:ze,groundY:oo,obstacles:Pn,still:Pc,visitsAllowed:()=>!window.HOUSE_WALK?.walking&&!no?.busy&&Fc.state==="done"});window.SONGBIRD=zc;window.MOVE=n1;var xa=Q2({camera:ze,canvas:Ne.domElement,FLY:xn,groundY:oo,trunk:()=>Pn.trunk,moving:()=>gn.KEYS.w||gn.KEYS.a||gn.KEYS.s||gn.KEYS.d||!!(n1.f||n1.r),enabled:()=>Fc.state==="done"&&xn.on&&!Ue.pending,onChange:e=>document.body.classList.toggle("seated",e)});mt&&(window.OPENING=Fc,window.SEAT=xa);var xs=[],Si=[],To=[],r1,a1=[],Mi=null,wc=null,Hr=ua({at:38,back:32}),Mc=ua({at:54,back:51}),s1=ua(Fe?{at:45,back:40}:{at:90,back:80}),Hn=Fe&&xr&&!Xe.has("fulldetail")?[]:null,Bi=Fe&&xr&&!Xe.has("fulldetail"),ma=!Fe&&xr&&!(mt&&Xe.get("mirrorlod")==="0")?[]:null,e4=[.003,.01],i1=ma?ua({at:1/0,back:-1/0}):null,y1=Fe&&!Xe.has("fullmeadow"),dn=[],Gn=null,Qi=null,wg=g0(2.45,Is),{WIND:fo,Wind:ki,Grass:lo,Cloth:xt}=I2({islandTop:wg,clothWorkerUrl:new URL("./cloth-worker.js?v="+$o,import.meta.url).href,syncCloth:Xe.has("syncCloth"),field:Fe?[96,48]:[160,80]}),{Tree:ro,TREE_VOLUME:Ec,LEAF_CUTOUT:Y2,BARK_DECL:t4,BARK_GIRTH:o4,bleedLeafAtlas:n4}=u2({wind:()=>ki,collide:Pn}),r4=fetch("./crown.bin?v="+$o).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),a4=fetch("./tree-foot.bin?v="+$o).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),s4={value:new lt(.269,.1863,.1262)},j2=null,hr=null,Cs=Km(Fe?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),w1={value:Fe?.06:.25},Ti={value:new Te(Fe?6:5,Fe?60:38)},_c={value:Fe?.24:1},Eg={value:Fe?2.04:1e3},E1={value:Fe?.3:0};$c({near:_c.value,far:w1.value,from:Ti.value.x,to:Ti.value.y,feet:E1.value});var Qc=Fe?Ym({near:.6,far:.3,from:40,to:90}):null,mr=Fe?ua({at:80,back:65}):null,Rc=Fe?ua({at:1/0,back:-1/0}):null,Ii=null;window.CROWN=hr;var Nr={level:{value:.02}};um(ng,Nr.level);var bc=new ct,Ft=Hc,Et={map:{value:null},matrix:{value:new je},size:{value:new Te(2048,2048)},on:{value:0},lite:{value:Fe&&!Xe.has("fulldetail")&&!(mt&&Xe.get("shlite")==="0")?1:0}},bg={value:0},Lc={value:1},b1={value:Fe?.35:.25},Di={c:{value:new Z},h:{value:new Z(1,1,1)}},B1=lp(Ne,Di,{pairs:Fe?7:10,reach:Fe?4.2:5.4,points:Fe,sync:Xe.has("capture")});Xe.get("sward")==="0"&&(_t.on=!1);var ws=null;mt&&(window.SWARD_AT=B1);var hn={c:{value:new bt(0,0,1,0)},half:{value:new Te(0,0)},hc:{value:new bt(0,0,1,0)},hh:{value:new Te(0,0)}};function i4(e,o){let n=[.6436,-.7654],t=[-.7654,-.6436],a=e.x+1.75,r=e.z+4.387,A=a*n[0]+r*n[1],f=a*t[0]+r*t[1],m=o.max.y-o.min.y,u=Math.min(1,Math.max(0,(e.y-o.min.y)/m)),d=(x,b,E)=>{let g=Math.min(1,Math.max(0,(E-x)/(b-x)));return g*g*(3-2*g)},i=A/6.87,s=f/4.63,h=x=>Math.min(1.2,Math.max(-1.2,x)),c=-.16*(1-i*i)*d(.45,1,u)+.045*Math.sin(i*5.1+1.3)*d(.4,.62,u),p=.055*u*(.6+.4*Math.sin(i*2.3+.7))*h(s),v=.04*u*(.6+.4*Math.sin(s*2.9+2.1))*h(i),I=t[0]*p+n[0]*v+.018*Math.sin(e.y*1.7+A*.9)*u,w=t[1]*p+n[1]*v+.018*Math.sin(e.y*1.3+f*1.1)*u;return new Z(I,c,w)}var c4={value:zr.points.slice(0,-1).map((e,o)=>new bt(...e,...zr.points[o+1]))},l4=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${oi}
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
  const float ISLAND_TOP = ${wg.toFixed(2)};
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
`,J2=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,f4=`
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
  #endif`,A4=`
  { float near_=1.-smoothstep(24.,58.,length(cameraPosition.xz-vEntryRest)); vDeep=vec3(1.);
  if(near_>0.){ vec2 q=vEntryRest; float hill=.5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vec3(1.),mix(vec3(.38,.51,.58),mix(vec3(.92,.96,.97),vec3(1.10,1.11,1.03),hill),open_),near_); } }`,u4="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function da(e,o,n=!1,t=[1,1,1],a=!1,r=!1,A=!1,f=null){let[m,u,d]=t.map(i=>i.toFixed(4));e.onBeforeCompile=i=>{(o==="blade"||o==="tree")&&(i.uniforms.uGardenBrush=yo()),i.uniforms.uWt=fo.t,o==="blade"&&(i.uniforms.uWindMean=fo.spd,i.uniforms.uGustDir=fo.gust,i.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+i.vertexShader),o==="tree"&&f&&Object.assign(i.uniforms,f),i.uniforms.uMirror=bg,i.uniforms.uLod=Lc,i.uniforms.uLodFar=w1,i.uniforms.uLodNear=_c,i.uniforms.uLodFeet=E1,i.uniforms.uLodRamp=Ti,i.uniforms.uWidenMax=Eg,i.uniforms.uMirrorKeep=b1,i.uniforms.uMirrorScale=CA,i.uniforms.uStepC=hn.c,i.uniforms.uStepHalf=hn.half,i.uniforms.uHouseC=hn.hc,i.uniforms.uHouseHalf=hn.hh,vo&&(o==="blade"||o==="petal")&&(Object.assign(i.uniforms,vo.uniforms),i.vertexShader=Tr+nr+i.vertexShader,i.fragmentShader=Tr+nr+i.fragmentShader),o==="tree"&&(i.vertexShader=i.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),o==="tree"&&n&&(i.vertexShader=Dd+i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),o==="tree"&&(i.vertexShader=ju+i.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*branchRotation(_bmeta,.55)*branchRotation(_smeta,.85)*objectNormal;
#include <defaultnormal_vertex>`)),o==="blade"&&n&&(i.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+i.vertexShader),o==="petal"&&n&&(i.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+i.vertexShader),o==="petal"&&r&&(i.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+i.fragmentShader.replace("#include <map_fragment>",""),i.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+i.vertexShader,i.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+i.vertexShader),o==="blade"&&a&&(i.vertexShader=`#define HAS_PHASE
#ifndef SWARD
attribute float _phase;
#endif
`+i.vertexShader),o==="blade"&&r&&A?(i.vertexShader=`#define HAS_ROOT
#define ROOT_REL
#ifndef SWARD
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#endif
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+i.vertexShader,i.uniforms.uRootC=Di.c,i.uniforms.uRootH=Di.h,i.vertexShader=i.vertexShader.replace("attribute float _height;",`#ifndef SWARD
attribute vec4 _height4;
#endif
#define _height (_height4.x)`).replace("#include <color_vertex>",`#ifdef SWARD
 swardPoint();
 vColor = swTint;
#else
#include <color_vertex>
#endif`),i.vertexShader=`#define SWARD_SCALE vec3(${m}, ${u}, ${d})
`+ip+i.vertexShader,i.uniforms.uSward=_t.uniform):o==="blade"&&r&&(i.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+i.vertexShader),i.uniforms.uGrassLean=lo.uLean,i.uniforms.uGrassFlut=lo.uFlut,i.uniforms.uGrassTex=lo.uTex,i.uniforms.uGrassMin=lo.uMin,i.uniforms.uGrassSize=lo.uSize,i.uniforms.uTrunk=ro.uTrunk,i.uniforms.uBranch=ro.uBranch,i.uniforms.uTreeBase=ro.uBase,i.uniforms.uTreeH=ro.uHeight,i.uniforms.uFlutter=ro.uFlutter,i.uniforms.uTreeC=ro.uCentre,i.uniforms.uTreeW=ro.uWidth,i.uniforms.uLeafScale=Cs.uniforms.uLeafScale,i.uniforms.uShMatrix=Et.matrix,i.uniforms.uShMap=Et.map,i.uniforms.uShSize=Et.size,i.uniforms.uShOn=Et.on,i.uniforms.uShLite=Et.lite,(o==="blade"||o==="petal")&&(Object.assign(i.uniforms,Dc.uniforms),i.vertexShader=`#define HAS_PART
`+ac()+i.vertexShader),o==="blade"&&(i.uniforms.uBladeSun=Ft,i.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+J2+ni+i.vertexShader,i.fragmentShader=J2+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+i.fragmentShader),o!=="tree"&&(i.uniforms.uRearEntry=c4,i.uniforms.uRearEntryBounds={value:new bt(Math.min(...zr.points.map(s=>s[0]))-.6,Math.min(...zr.points.map(s=>s[1]))-.6,Math.max(...zr.points.map(s=>s[0]))+.6,Math.max(...zr.points.map(s=>s[1]))+.6)},i.vertexShader=`uniform vec4 uRearEntry[8];
`+i.vertexShader,i.fragmentShader=`uniform vec4 uRearEntry[8]; uniform vec4 uRearEntryBounds; varying vec2 vEntryRest; varying float vBladeH;
`+i.fragmentShader.replace("#include <alphatest_fragment>",`


        if(all(greaterThan(vEntryRest,uRearEntryBounds.xy)) && all(lessThan(vEntryRest,uRearEntryBounds.zw))) {
        float entryDistance=1000.0;
        for(int i=0;i<8;i++) {
          vec2 a=uRearEntry[i].xy,b=uRearEntry[i].zw,v=b-a;
          float t=clamp(dot(vEntryRest-a,v)/max(dot(v,v),.00001),0.0,1.0);
          entryDistance=min(entryDistance,length(vEntryRest-(a+t*v)));
        }
        ${o==="petal"?"if(entryDistance<.46) discard;":""}
        }
        ${o==="petal"&&vo?`
        #ifdef LOOK_GROUND
        vec2 rootDelta=vEntryRest-uTreeFoot;
        if(dot(rootDelta,rootDelta)<2.62) discard;
        if(groundMask(vEntryRest).r>.004 && footTraffic(vEntryRest).g>.128) discard;
        #endif
        #ifdef LOOK_LAWN


        if(fract(sin(dot(floor(vEntryRest*8.),vec2(12.99,78.23)))*43758.55) < .64*smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest))) discard;
        #endif
        `:""}
        ${o==="petal"?`${KA}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),i.fragmentShader=bo+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${f4}
         diffuseColor.rgb*=vDeep;
         ${u4}
         `:""} {
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); }`)),i.vertexShader=l4+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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
        transformed *= gk < .02 ? vec3(0.) : vec3(bladeWidth,gk,bladeWidth);
        #endif
        // STATION_ROOT_SCALE
        #ifdef BLADE_NEAR

        vBladeAlong=length(transformed*vec3(${m}, ${u}, ${d}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${u};
        #endif
        transformed += _root3 / vec3(${m}, ${u}, ${d});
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
                   transformed+=right*(sign(uv.x-.5)*halfWidth)/vec3(${m},${u},${d});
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
                 vec2 dsp = dspW / vec2(${m}, ${d});`:`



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
                 ${o==="blade"?A4:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${Xc[0].toFixed(1)}, ${Xc[1].toFixed(1)}, lodDist)), uLod);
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
                 transformed.x += fromRoot.x / ${m};
                 transformed.z += fromRoot.y / ${d};
                 #ifdef ROOT_REL
                 ${cp}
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
                 vec2 dsp = dspW / vec2(${m}, ${d});`}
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
      }`)},(o==="blade"||o==="petal"&&r)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}function d4(e,o,n){let t=e.geometry,a=t.attributes._height,r=t.attributes.position;if(a&&!t.userData.bladeRestBaked){let f=e.matrixWorld.elements,m=r.count,u=[];for(let p=0;p<8;p++){let v=o[p],I=o[p+1];u.push(v&&I?[v[0],v[1],I[0],I[1]]:[0,0,0,0])}let d=(p,v,I)=>{let w=Math.min(Math.max((I-p)/(v-p),0),1);return w*w*(3-2*w)},i=1/n.y,s=performance.now(),h=r.array,c=a.array;for(let p=0;p<m;p++){let v=h[p*3],I=h[p*3+1],w=h[p*3+2],x=f[0]*v+f[4]*I+f[8]*w+f[12],b=f[2]*v+f[6]*I+f[10]*w+f[14],E=Math.min(Math.max(c[p],0),1),g=1e3;for(let[R,D,M,_]of u){let O=M-R,F=_-D,H=Math.min(Math.max(((x-R)*O+(b-D)*F)/Math.max(O*O+F*F,1e-5),0),1),G=x-(R+H*O),L=b-(D+H*F);g=Math.min(g,Math.hypot(G,L))}let l=1-d(.3,1.05,g),y=E*.72*.78*l;E*=1-.78*l;let B=x+1.75014,C=b+4.38657,S=B*.6436-C*.7654,Q=-B*.7654-C*.6436,k=Math.max(Math.abs(S)-6.45,0),z=Math.max(Math.abs(Q)-4.26,0),T=1-d(.25,2.4,Math.hypot(k,z));y+=E*.72*.43*T,E*=1-.43*T,h[p*3+1]=I-y*i,c[p]=E}r.needsUpdate=!0,a.needsUpdate=!0,t.userData.bladeRestBaked=!0,console.info(`blades: rest-pose corridor + foundation baked into ${m} verts in ${(performance.now()-s).toFixed(0)} ms`)}for(let f of["normal","uv","_flower_flex"])t.attributes[f]&&t.deleteAttribute(f);let A=t.attributes.color;if(A&&A.array instanceof Float32Array){let f=new Uint8Array(A.count*A.itemSize);for(let m=0;m<f.length;m++)f[m]=Math.round(Math.min(Math.max(A.array[m],0),1)*255);t.setAttribute("color",new Be(f,A.itemSize,!0))}}function h4(e){let o=e.geometry.userData.bladeChunks,n=e.geometry.index;if(!o||o.length<2||!n)return[e];let t=e.geometry,a=t.attributes.position,r=n.array,A=new Z,f=o.map(u=>{let d=new et;for(let[s,h]of Object.entries(t.attributes))d.setAttribute(s,h);d.setIndex(new Be(r.subarray(u.start,u.start+u.count),1));let i=new ct;if(t.userData.meadowRepack&&u.min&&u.max)i.min.set(...u.min).divide(e.scale),i.max.set(...u.max).divide(e.scale);else for(let s=u.start;s<u.start+u.count;s++)i.expandByPoint(A.fromBufferAttribute(a,r[s]));return d.boundingBox=i,d.boundingSphere=i.getBoundingSphere(new Jt),d.userData=t.userData,d});e.geometry=f[0],t.setIndex(null);for(let u of Object.keys(t.attributes))t.deleteAttribute(u);let m=[e];for(let u=1;u<f.length;u++){let d=new Qe(f[u],e.material);d.name=e.name+"_c"+u,d.userData=e.userData,d.castShadow=e.castShadow,d.receiveShadow=e.receiveShadow,e.parent.add(d),d.position.copy(e.position),d.quaternion.copy(e.quaternion),d.scale.copy(e.scale),xs.push(d),m.push(d)}return console.info(`blades: split into ${f.length} frustum-culled chunks`),m}var zi=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));mn.useWorkers?.(zi);var c1=1,m4=()=>{c1++===0&&mn.useWorkers?.(zi);let e=!0;return()=>{e&&--c1===0&&mn.useWorkers?.(0),e=!1}},Bg=new MessageChannel,Ig=[];Bg.port1.onmessage=()=>Ig.shift()();var pr=()=>new Promise(e=>{Ig.push(e),Bg.port2.postMessage(0)}),l1=0,Nn=async e=>{performance.now()-l1<4||(e&&Zt(e),await pr(),l1=performance.now())},Je={t0:Ky};if(mt){let e=(o,n,t)=>{let a=o[n];a&&(o[n]=function(...r){let A=performance.now();Je[t+"First"]||(Je[t+"First"]=A),Je[t+"N"]=(Je[t+"N"]||0)+1;let f=a.apply(this,r);return f&&f.then?f.then(m=>(Je[t+"Last"]=performance.now(),m)):f})};e(mn,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var Es=new Yi().setMeshoptDecoder(mn),Ri=/island_world_phone/.test(ag)?new Aa().setWorkerLimit(zi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Ne):null;Ri&&(Es.setKTX2Loader(Ri),Ri.init());var Nt=Xe.get("fish")!=="0"?Td({scene:We,time:fo.t,light:e=>ln(e,Ft,Et,to)}):null;Nt&&To.push(Nt.group);var f1=[],Xf=[],no=null,kc=await cg;cg=null;Zt({type:"stage",stage:"decoding"});Je.fetched=performance.now();var p4=mt&&Xe.has("meadowrest")&&!d1&&!y1,Cg=()=>Promise.all([e0({url:qy,abs:sg,cache:"background"},()=>{}),p4?e0({url:Vy,abs:ig,cache:"background"},()=>{}):null]);async function X2([e,o],n){Je.meadowFetched=performance.now();let t={rest:o,twins:o?0:y1?Rf:65536,workerUrl:new URL("./meadow-worker.js?v="+$o,import.meta.url).href,workers:n},a=d1?Es:new Yi().register(r=>t.plugin=new dc(r,t));try{let r=await a.parseAsync(e,"./");return t.plugin&&(Je.meadowDecode=Math.round(t.plugin.ms)),Je.meadowParsed=performance.now(),r}finally{t.rest=null}}var Bc,bs=kc&&Cg();bs&&bs.catch(()=>{});kc&&Es.parse(kc,"./",async e=>{kc=null,Je.parsed=performance.now(),!d1&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Xe.has("interior")&&!navigator.connection?.saveData&&(Bc=bs.then(l=>X2(l,1)),Bc.catch(()=>{}),bs=null),await Uy,Zt({type:"stage",stage:"building",frac:0}),await pr();let o=e.scene;e=null,Ju(o,qe,Is);let n=o.getObjectByName(me.nodes.house);n?.updateWorldMatrix(!0,!1);let t=n?.matrixWorld.clone().invert().elements,a={},r=new Map;{let l=[];o.traverse(y=>{y.isMesh&&y.userData.lodOf!==void 0&&l.push(y)});for(let y of l){let B=r.get(y.userData.lodOf)||{};B[y.userData.lodLevel]=y.geometry.index,r.set(y.userData.lodOf,B),y.removeFromParent()}l.length&&console.info(`phone levels: ${r.size} meshes baked in the file - no simplifier`)}let A=l=>{let y=l;for(;y.parent;)y=y.parent;return y},f=async l=>{if(!l.isMesh)return;let y=l.geometry.userData&&l.geometry.userData.quant;if(y&&!l.geometry.userData.dequantized){l.geometry.userData.dequantized=!0;let q=performance.now();for(let[oe,ne]of Object.entries(y)){let te=performance.now(),J=oe==="POSITION"?"position":oe==="TEXCOORD_0"?"uv":oe.startsWith("TEXCOORD_")?"uv"+oe.slice(9):oe.toLowerCase(),K=l.geometry.attributes[J];if(!K)continue;let Y=K.isInterleavedBufferAttribute?K.data.array:K.array;if(!(Y instanceof Int16Array))continue;let se=K.itemSize,ie=K.count,re=new Float32Array(ie*se),fe=K.isInterleavedBufferAttribute?K.data.stride:se,Ae=K.isInterleavedBufferAttribute?K.offset:0,we=ne.c,Ee=ne.h.map(ve=>ve/32767);for(let ve=0;ve<ie;ve+=16384){ve&&await Nn();let Re=Math.min(ie,ve+16384);for(let be=ve,ce=Ae+ve*fe;be<Re;be++,ce+=fe)for(let le=0;le<se;le++){let xe=Y[ce+le];re[be*se+le]=we[le]+Ee[le]*(xe<-32767?-32767:xe)}}l.geometry.setAttribute(J,new Be(re,se)),mt&&(Je.dequantDetail=Je.dequantDetail||[]).push([l.name,oe,+(performance.now()-te).toFixed(1),K.isInterleavedBufferAttribute?"IL":"BA"])}let N=l.material?.name;if(N===me.materials.houseRoofBoards&&Gd(l.geometry.attributes.position),N===me.materials.houseRoofBoards&&(Hh(l.geometry),Fh(l.geometry)),(N===me.materials.houseRoofBoards||N===me.materials.houseRoofEdgeTrim||N?.startsWith(me.prefixes.housePlaster))&&Lh(l.geometry.attributes.position),N?.startsWith(me.prefixes.housePlaster)){let oe=Yh(l.geometry);mt&&oe&&(Je.posts=oe),Kh(l.geometry,Be)}let U=performance.now();l.geometry.boundingBox=null,l.geometry.boundingSphere=null,l.geometry.attributes._tree_id||l.geometry.computeBoundingSphere(),mt&&(Je.dequant=Je.dequant||[]).push([l.name,Math.round(performance.now()-q),"sphere",Math.round(performance.now()-U)])}if(l.material?.name?.endsWith(me.substrings.oil)){if(!hr){l.visible=!1;return}l.geometry=l.material.name.includes(me.substrings.leaf)?hr.leaf:hr.wood;for(let q=l;q&&q!==o;q=q.parent)q.position.set(0,0,0),q.quaternion.identity(),q.scale.set(1,1,1),q.updateMatrix();l.updateWorldMatrix(!0,!1)}if(l.name.includes(me.substrings.clothes)){let q=l.geometry.attributes.normal;if(q&&!(q.array instanceof Float32Array)){let N=new Float32Array(q.count*3);for(let U=0;U<q.count;U++)for(let oe=0;oe<3;oe++)N[U*3+oe]=q.getComponent(U,oe);l.geometry.setAttribute("normal",new Be(N,3))}}if(l.name.includes(me.substrings.bench)){l.position.set(26.8,l.position.y,-2.3),l.updateWorldMatrix(!0,!1),l.geometry.dispose();let q=l.matrixWorld.elements,N=l.scale;l.geometry=Ld(N,Fe,(U,oe)=>oo(q[0]*U/N.x+q[8]*oe/N.z+q[12],q[2]*U/N.x+q[10]*oe/N.z+q[14])-q[13])}l.name.includes(me.substrings.clothes)&&ym(l,oo),l.material?.name===me.materials.pier&&(l.geometry.dispose(),l.geometry=vm(Fe)),l.material?.name===me.materials.boat&&(l.geometry.dispose(),l.geometry=fm(Fe));let B=l.material,C=B&&(B.emissiveMap||B.map)||null;C&&(C.colorSpace=uo,l.userData.uniformPlaster=!!B?.name?.startsWith(me.prefixes.housePlaster),B?.name?.startsWith(me.prefixes.housePart)&&(C.anisotropy=Math.min(8,Ne.capabilities.getMaxAnisotropy()))),go.has("warp")&&B?.name?.startsWith(me.prefixes.housePart)&&(l.userData.houseWarp=!0,l.updateWorldMatrix(!0,!1),l.geometry.boundingBox||l.geometry.computeBoundingBox(),bc.union(l.geometry.boundingBox.clone().applyMatrix4(l.matrixWorld))),l.geometry.attributes.color_1&&(l.geometry.setAttribute("color",l.geometry.attributes.color_1),l.geometry.deleteAttribute("color_1"));let S=!!l.geometry.attributes.color,Q=!!B?.name?.includes(me.substrings.bark),k=!!B?.name?.includes(me.substrings.leaf),z=!!B?.name?.endsWith(me.substrings.oil)&&(Q||k);z&&k&&(C=Xu());let T=Object.keys(me.pictures).find(q=>C?.name===me.pictures[q]);T&&(C=Zu(T),C.anisotropy=Math.min(8,Ne.capabilities.getMaxAnisotropy()));let R=k,D=!R&&B&&B.name&&B.name.includes(me.substrings.petal);if(l.name===me.nodes.water){Qi=i2({renderer:Ne,camera:ze,scene:We,memoryTier:Fe,time:fo.t,shadow:Et,boatWaterline:ng,sun:Ft,dev:mt&&Xe.get("wdev")?Xe.get("wdev").split(","):[],ground:vo,mirror:{MIRROR:bg,MIRROR_KEEP:b1,LOD:Lc,knobs:ht,applyBladeLod:Zc,skip:dn,leaf:Cs,holdFrame:()=>(A1&1)===1,lods:mr||i1}}),Gn=Qi.mesh,ys.setRipples(Qi.ripples),l.visible=!1,l.userData.replaced=!0;return}let M=new St({map:C,vertexColors:R||Q?S:S&&!C,side:ot,fog:!0});M.name=B?.name||"",B?.name===me.materials.pier&&xm(M,Nr.level),B?.name===me.materials.housePaintRetint&&M.color.setRGB(.86,.82,.76),B?.userData.tint&&M.color.setRGB(...B.userData.tint),B?.name===me.materials.houseRearDoor&&M.color.setRGB(4.5,2.9,1.9);let _=B?.name===me.materials.housePaintRetint||B?.name===me.materials.houseRearDoor;if((_||B?.name?.startsWith(me.prefixes.houseWindow)&&l.geometry.attributes.position.count===4)&&(l.geometry.boundingBox||l.geometry.computeBoundingBox(),Kd(l.geometry.boundingBox,_)),B?.name===me.materials.houseRearDoor){let q=l.geometry.attributes.uv;for(let N=0;N<q.count;N++)q.setX(N,1-q.getX(N));q.needsUpdate=!0}if(_&&Zd(M,Un[B.name===me.materials.houseRearDoor?1:0]),(B?.name===me.materials.boat||B?.name===me.materials.rope)&&hm(M,l,B.name===me.materials.rope),!C&&!S&&B&&M.color.copy(B.emissive&&B.emissive.getHex()?B.emissive:B.color),(D||R)&&(l.renderOrder=1),R&&(l.userData.treeCards=!0),Q&&(l.userData.treeBark=!0),R&&(M.alphaTest=.5,M.transparent=!1,C||console.warn("tree cards: no atlas texture in the GLB")),B?.name?.startsWith(me.prefixes.houseWindow)){l.geometry.boundingBox||l.geometry.computeBoundingBox();let q=mu(l.geometry.boundingBox);l.geometry.attributes.position.count>4&&(M.polygonOffset=!0,M.polygonOffsetFactor=1,M.polygonOffsetUnits=0,l.renderOrder=.5),M.onBeforeCompile=N=>{N.uniforms.uWindowSky=Ag,N.uniforms.uSkyShift=vr.shift,N.uniforms.uSkyNear=vr.near,N.uniforms.uVisibleSun=Hc,N.uniforms.uVisibleSunOn=m1;let U=q0.materials[B.name]||{reflection:1,blur:1};N.uniforms.uGlazing={value:new Te(U.reflection,U.blur)},N.uniforms.uRoomPaint=Nc,N.uniforms.uDrape={value:q},N.uniforms.uRoomSettings={value:new Te(U.interior||0,U.roomVariation||0)},N.uniforms.uBlindOpening={value:U.blindOpening||0},N.uniforms.uFrontDaylight={value:U.frontDaylight||0},N.uniforms.uRoomSun=Ft,N.uniforms.uFrontGlazing={value:U.frontGlazing||0},N.uniforms.uSideCurtains={value:U.sideCurtains||0},N.uniforms.uGlazingLift={value:U.lift||0},N.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+N.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),N.fragmentShader=A0+cl+ll+gu+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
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
            ${pu}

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
          #include <opaque_fragment>`)},M.customProgramCacheKey=()=>"painted-window-glass-v368b"}l.userData.uniformPlaster&&zh(M,qe,lf,Ft,Et,bo,to);let O=!!B?.name?.startsWith(me.prefixes.houseChimney),F=!!B?.name?.startsWith(me.prefixes.houseFlashing);(O||F)&&th(M,qe,Ft,Et,bo,to,F);let H=l.name.includes(me.substrings.bench);H&&Hd(M,Ft,Et,bo,to);let G=!!B?.name?.startsWith(me.prefixes.houseGarden);if(G&&D0(M,Ft,Et,bo,to,null,B.name===me.materials.doorStep),B?.name?.startsWith(me.materials.houseSillFlowers)&&(l.visible=!1,l.userData.replaced=!0),l.material=M,l.userData.basic=M,l.userData.oilTree=z,l.userData.keepPainted=G||H||O||F||l.userData.uniformPlaster||S&&!C||D||!z&&(Q||k),xs.push(l),dh(l.name,B?.name)){if(l.castShadow=!(Fe&&(Q||l.name.includes(me.substrings.clothes))),l.receiveShadow=!0,Fe&&(Q||l.name.includes(me.substrings.clothes))&&dn.push(l),Fe&&Q&&(l.userData.lightenRatio=.1,l.userData.lightenError=.06),Fe&&l.name.includes(me.substrings.clothes)&&(l.userData.lightenRatio=.3),l.name.includes(me.substrings.house)?(K2(l,Pn.pad,"house"),xa.addOccluder(l)):l.name.includes(me.substrings.bench)&&K2(l,1.9),l.name.includes(me.substrings.bench)){let q=new Z(1,0,0).transformDirection(l.matrixWorld),N=new Z(0,0,1).transformDirection(l.matrixWorld),U=l.geometry.boundingBox.getCenter(new Z).applyMatrix4(l.matrixWorld),oe=l.geometry.attributes.position,ne=new Z,te=-1e9;for(let K=0;K<oe.count;K++)te=Math.max(te,ne.fromBufferAttribute(oe,K).applyMatrix4(l.matrixWorld).y);let J=new Map;for(let K=0;K<oe.count;K++){if(ne.fromBufferAttribute(oe,K).applyMatrix4(l.matrixWorld),ne.y<te-.12)continue;let Y=ne.clone().sub(U).dot(q),se=Math.round(Y/.05),ie=J.get(se);(!ie||ne.y>ie.y)&&J.set(se,{a:se*.05,y:ne.y,f:ne.clone().sub(U).dot(N)})}zc.setPerch({c:U,along:q,front:N,bins:[...J.values()].sort((K,Y)=>K.a-Y.a)})}else l.name.includes(me.substrings.clothes)&&$y(l,1.8);l.name.includes(me.substrings.bench)&&xa.addBench(l)}else l.receiveShadow=!0;if(z&&k&&(l.receiveShadow=!0),l.name===me.nodes.meadow||l.parent?.name===me.nodes.meadow){let st=function(de,Ze){let j=1/0,$=1/0,ae=1/0,he=-1/0,ue=-1/0,Me=-1/0;for(let Se=de*3;Se<Ze*3;Se+=3){let Oe=X[Se],at=X[Se+1],yt=X[Se+2];j=Math.min(j,Oe),$=Math.min($,at),ae=Math.min(ae,yt),he=Math.max(he,Oe),ue=Math.max(ue,at),Me=Math.max(Me,yt)}return{min:[j,$,ae],max:[he,ue,Me]}},q=A(l).getObjectByName(me.nodes.meadowTable),N=q&&(q.geometry||q.children[0]?.geometry);if(!N){console.warn("meadow repack: no WEB_meadow_table");return}let U=l.geometry,oe=U.userData||{};Zt({type:"stage",stage:"expanding"});let ne=oe.patterns||[],te={root:N.attributes.position,col:N.attributes.color||null,ph:N.attributes._phase,cnt:N.attributes._count,pat:N.attributes._pattern},J=!!U.attributes.color,K=te.root.count,Y=U.attributes.position.count,se=performance.now();q.updateWorldMatrix(!0,!1);let ie=(q.geometry?q:q.children[0]).matrixWorld,re=new Z,fe=Uint16Array.from({length:K},(de,Ze)=>te.pat.getX(Ze)),Ae=ne.map(de=>de.join()===Ji),we=ne.map(de=>de.length/3),Ee=ne.map(de=>de.join()===Ji?BA:de),ve=wh(U,l.scale,t,vo,Nt?.footprint),Re=y1,{fileStart:be,bph:ce,capacity:le}=await Qp(te.cnt,te.ph,Re,Nn),xe=new Int16Array(le*4),De=J?null:new Uint8Array(le*3),_e=new Uint16Array(le),Pe=0,ye=ne.map(de=>op(Math.max(...de)+1,de,Ji)),Ve=[],Ce=[],Le=new Uint32Array(K+1),X=new Float32Array(K*3);for(let de=0;de<K;de++){(de&16383)===0&&de&&await Nn({type:"stage",stage:"expanding",frac:.6*de/K});let Ze=Math.round(te.root.getX(de)*32767),j=Math.round(te.root.getY(de)*32767),$=Math.round(te.root.getZ(de)*32767);re.set(Ze,j,$).divideScalar(32767).applyMatrix4(ie),X[de*3]=re.x,X[de*3+1]=re.y,X[de*3+2]=re.z;let ae=be[de+1]-be[de],he=ce[de];if(Le[de]=Pe,ce[de]=he===65535?0:he,Re&&ce[de]>=Rf)continue;let ue=ve(re.x,re.y,re.z,be[de],ae,ce[de]/65535),Me=ue?ae:Re?0:ae&1;if(!Me)continue;let Se=ue?yh(re.x,re.y,re.z,t,oo,U.attributes.position,be[de],l.scale):0,Oe=j+Math.round(Se*(32767/ie.elements[5]));ue&&ye[fe[de]]&&(Ve.push(Pe),Ce.push(ae),np(U.attributes.position,be[de],ae,re.y,oo(re.x,re.z),l.scale));let at=tp(ue,ae===8&&Ae[fe[de]]);for(let yt=0;yt<Me;yt++){let rt=(Pe+yt)*4;xe[rt]=Ze,xe[rt+1]=Oe,xe[rt+2]=$,xe[rt+3]=at,_e[Pe+yt]=he}if(De){let yt=Math.round(te.col.getX(de)*255),rt=Math.round(te.col.getY(de)*255),Zo=Math.round(te.col.getZ(de)*255);for(let Wt=0;Wt<Me;Wt++)De[(Pe+Wt)*3]=yt,De[(Pe+Wt)*3+1]=rt,De[(Pe+Wt)*3+2]=Zo}Pe+=Me}Le[K]=Pe,be[K]!==Y&&console.warn("meadow repack: vertex count mismatch",be[K],Y);let ge=de=>Le[de+1]>Le[de]&&xe[Le[de]*4+3]!==0;{let de=new Z,Ze=new jt,j=new Z;ie.decompose(de,Ze,j),Math.abs(Ze.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),Di.c.value.copy(de),Di.h.value.copy(j)}U.attributes._height&&!U.attributes._height4&&(U.setAttribute("_height4",U.attributes._height),U.deleteAttribute("_height"));let Ie={},Ge=de=>{let Ze=de.isInterleavedBufferAttribute?de.data.array:de.array,j=de.itemSize,$=de.isInterleavedBufferAttribute?de.data.stride:j,ae=de.isInterleavedBufferAttribute?de.offset:0,he=new Ze.constructor(Pe*j);for(let ue=0;ue<K;ue++){let Me=Le[ue+1]-Le[ue];if(!Me)continue;let Se=Le[ue]*j,Oe=be[ue]*$+ae;for(let at=0;at<Me;at++,Se+=j,Oe+=$)for(let yt=0;yt<j;yt++)he[Se+yt]=Ze[Oe+yt]}return new Be(he,j,de.normalized)},ke=await Rp(U.attributes,Le,be,Nn,!Re);if(ke){Ie.position=ke.position,rp(ke.position.array,Ve,Ce);for(let de=0;de<K;de+=32768)ap(ke.position.array,xe,Le[de],Le[Math.min(K,de+32768)]),await Nn()}else for(let[de,Ze]of Object.entries(U.attributes))Ie[de]=Pe<Y?Ge(Ze):Ze;Re&&await Nn(),Ie._root3q=new Be(xe.subarray(0,Pe*4),4,!0),Ie._phase=new Be(_e.subarray(0,Pe),1,!0),De&&(Ie.color=new Be(De.subarray(0,Pe*3),3,!0));let ft=(de,Ze,j)=>de.isInterleavedBufferAttribute?new Wn(de.data,de.itemSize,de.offset+Ze*de.data.stride,de.normalized):new Be(de.array.subarray(Ze*de.itemSize,j*de.itemSize),de.itemSize,de.normalized),nt=N.userData||{},It=wm(Ie,Le,l.scale,ie,Eg.value,ht),At=nt.bladeChunks&&nt.bladeChunks.length?nt.bladeChunks:[{bladeStart:0,bladeCount:K}],Mt=[];for(let de=0;de<At.length;de++){let Ze=At[de],j=Ze.bladeStart+Ze.bladeCount,{min:$,max:ae}=st(Ze.bladeStart,j),he=Ze.max?[0,1,2].map(Oe=>Math.max(Ze.max[Oe]-ae[Oe],$[Oe]-Ze.min[Oe],0)):[1,1,1],ue=Math.ceil(Ze.bladeCount/4),Me=Re?Le:be,Se=Ze.bladeStart;for(;Se<j;){let Oe=Se,at=0;for(;Oe<j&&Oe-Se<ue;){let it=Me[Oe+1]-Me[Oe];if(at+it>65535)break;at+=it,Oe++}Oe===Se&&(Oe=Se+1);let yt=1048576,rt=It(Se,Oe),{tileOf:Zo}=rt,Wt=new Float64Array(Oe-Se),So=0,Ss=0,_i=0;for(let it=Se;it<Oe;it++)ge(it)&&(Wt[So++]=(Zo[it-Se]*65536+ce[it])*yt+(it-Se),Ss+=we[fe[it]]||0,_i+=Ee[fe[it]]?.length||0);Wt.subarray(0,So).sort();let en=new Uint16Array(Ss*3+_i),$e=new Float32Array(So),Qt=new Uint32Array(So),so=new Uint32Array(So),Gt=Ss*3,Ht=Le[Se],yn=Le[Oe],Do=0,wn=0,ya=Gt;rt.first=new Uint32Array(rt.groups[0].length+1).fill(So),delete rt.tileOf;for(let it=0;it<So;it++){let xo=Se+Wt[it]%yt,yr=ce[xo];for(;wn<=Zo[xo-Se];)rt.first[wn++]=it;let wa=ne[fe[xo]],Ms=Le[xo]-Ht;for(let tn=0;tn<wa.length;tn++)en[Do++]=Ms+wa[tn];$e[it]=Math.fround(yr/65535),Qt[it]=Do;let Ea=Ee[fe[xo]];for(let tn=0;tn<Ea.length;tn++)en[ya++]=Ms+Ea[tn];so[it]=ya}let{min:Li,max:En}=st(Se,Oe);for(let it=0;it<3;it++)Li[it]-=he[it],En[it]+=he[it];Mt.push({vA:Ht,vB:yn,index:en,min:Li,max:En,lodR1:$e,lodEnd:Qt,slimEnd:so,whole:Gt,cells:rt}),Se=Oe}await Nn({type:"stage",stage:"expanding",frac:.6+.4*(de+1)/At.length})}q.removeFromParent(),N.dispose(),Je.meadow=performance.now(),console.info(`meadow repack: ${K} blades, ${Pe+" of "+Y+(Re?" verts (phone: half the blades)":" verts")}, ${ne.length} patterns, ${Mt.length} sub-chunks (uint16) expanded in ${(performance.now()-se).toFixed(0)} ms`),l.updateWorldMatrix(!0,!1);let Pt=new Z;l.matrixWorld.decompose(new Z,new jt,Pt),M.vertexColors=!0,M.needsUpdate=!0,da(M,"blade",!0,Pt.toArray(),!0,!0,!0);let ao=[];Mt.forEach((de,Ze)=>{let j=new et;for(let[he,ue]of Object.entries(Ie))j.setAttribute(he,ft(ue,de.vA,de.vB));ke&&ke.paint(j,de.vA,de.vB),j.setIndex(new Be(de.index,1)),de.index=null;let $=new ct;$.min.set(...de.min).divide(l.scale),$.max.set(...de.max).divide(l.scale),j.boundingBox=$,j.boundingSphere=$.getBoundingSphere(new Jt),j.userData=U.userData;let ae;Ze===0?(ae=l,l.geometry=j):(ae=new Qe(j,l.material),ae.name=l.name+"_c"+Ze,ae.userData=l.userData,ae.castShadow=l.castShadow,ae.receiveShadow=l.receiveShadow,l.parent.add(ae),ae.position.copy(l.position),ae.quaternion.copy(l.quaternion),ae.scale.copy(l.scale),xs.push(ae)),ao.push(ae),on.push({mesh:ae,c:de})}),U.dispose(),console.info(`blades: ${ao.length} frustum-culled sub-chunks`),l.userData.keepPainted=!0,l.userData.shadowRole={material:B?.name,cast:!1,receive:!0,response:"meadow"};return}if(l.name===me.nodes.meadowTable||l.parent?.name===me.nodes.meadowTable){l.visible=!1;return}let L=(B?.name||"").startsWith(me.prefixes.housePart);if(S&&!C&&!G&&!L){l.updateWorldMatrix(!0,!1);let q=new Z;l.matrixWorld.decompose(new Z,new jt,q),d4(l,zr.points,q),da(M,"blade",!!l.geometry.attributes._height,q.toArray(),!!l.geometry.attributes._phase,!!l.geometry.attributes._root),l.geometry.attributes._root||console.warn("meadow: no _root attribute - blade LOD inactive (run scripts/optimize_glb.sh)"),h4(l),l.geometry.attributes._phase||console.warn("meadow: no _phase attribute in the GLB - blades fall back to a patch-scale pseudo-random (re-export for per-blade wind)")}else if(D){l.updateWorldMatrix(!0,!1);let q=new Z;l.matrixWorld.decompose(new Z,new jt,q);let N=await VA(l,Nn);if(N){if(M.map=null,M.transparent=!1,da(M,"petal",!0,q.toArray(),!1,!0),Qc){let oe=l.geometry.attributes._flower_root;Qc.attach(l,ne=>{let te=Math.sin(oe.getX(ne)*12.9898+oe.getZ(ne)*78.233)*43758.5453;return te-Math.floor(te)})}l.castShadow=!1;let U=qA(l,N,!!Qc);U&&(Si.push(U),xs.push(...U.meshes)),Fe&&dn.push(l,...U?.meshes||[])}else M.alphaTest=.5,M.forceSinglePass=!0}else if(l.parent&&l.parent.name===me.nodes.island&&C&&!D){if(vo){let q=Bh(l,t,va.island,Nr.level.value);ln(q.material,Ft,Et,to,{leafy:!0}),We.add(q),To.push(q)}Nt&&Nt.sampleGround(l),Pn.grid||setTimeout(()=>{Pn.grid||Zy(l)},1500)}else if(l.name===me.nodes.tree||Q){ro.init(hr.box),f1.push(l),Pn.trunk={x:Jn[0]+.2,z:Jn[2]+.03,r:2.1,top:ro.base+.55*ro.height};let q=El(l.geometry);da(M,"tree",!1,[1,1,1],!1,!1,!1,q);let N=new Ts({depthPacking:Rs,side:ot});da(N,"tree",!1,[1,1,1],!1,!1,!1,q),N.customProgramCacheKey=()=>"wood-depth-v755";{let U=M.onBeforeCompile;M.onBeforeCompile=oe=>{U(oe),oe.uniforms.uBarkFlat=s4,oe.vertexShader=t4+oe.vertexShader.replace("#include <project_vertex>",o4+"#include <project_vertex>"),oe.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+oe.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}l.customDepthMaterial=N}else if(R){f1.push(l);let q=El(l.geometry);da(M,"tree",Ws(l.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,q),z&&k&&n4(C);let N=M.onBeforeCompile;if(M.onBeforeCompile=U=>{if(N&&N(U),z){U.uniforms.uOilSun=Ft,U.uniforms.uOilLive=to,U.uniforms.uCanopyC=Ec.centers,U.uniforms.uCanopyR=Ec.radii,U.uniforms.uCanopyRight=Ec.right,U.uniforms.uCanopyDepth=Ec.depth;let oe=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
            `,ne=Fe?`#define SHADE_AT_POINTS
varying vec3 vCanopy;
`:"",te=`uniform vec3 uOilSun; uniform float uOilLive;
`+(ne&&ne+oe+ni),J=Ws(l.geometry,"_leaf_seed");U.vertexShader=te+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump;
`+U.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${Ws(l.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${J?"_leaf_seed":"0.5"};
             vClump = treeRow(4).w;
             ${ne&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2?crownThin(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),U.fragmentShader=bo+(ne&&ne+`varying float vShade;
`||oe)+ed+`uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump;
            `+U.fragmentShader.replace("#include <map_fragment>",Y2).replace("#include <opaque_fragment>",`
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
              #include <opaque_fragment>`)}U.fragmentShader=U.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},z){let U=new Ts({depthPacking:Rs,map:C,alphaTest:.5,side:ot});da(U,"tree",Ws(l.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,q);let oe=U.onBeforeCompile;U.onBeforeCompile=ne=>{oe(ne),ne.fragmentShader=ne.fragmentShader.replace("#include <map_fragment>",Y2)},U.customProgramCacheKey=()=>"leaf-depth-v223-"+l.name,l.customDepthMaterial=U}M.customProgramCacheKey=()=>"treecards-"+l.name,console.log(`tree cards: ${l.geometry.attributes.position.count} verts, tint ${S?"COLOR_0":"none"}, canopy ${ro.height.toFixed(1)} m x ${ro.uWidth.value.toFixed(1)} m`)}else l.name.includes(me.substrings.clothes)&&(l.userData.shadowDynamic=!0,su(M),xt.pending=l);let P=S&&!C&&!G&&!(B?.name||"").startsWith(me.prefixes.housePart)||D,W=l.userData.uniformPlaster||O||F||H||G||R||P;W||ln(M,Ft,Et,to,{wind:l.name===me.nodes.tree||Q,turf:l.parent?.name===me.nodes.island,glass:!!B?.name?.startsWith(me.prefixes.houseWindow),roof:B?.name===me.materials.roofPaint1||B?.name===me.materials.roofPaint2,bark:Q,soft:l.name.includes(me.substrings.clothes),stiff:Fe&&l.name.includes(me.substrings.clothes),skim:B?.name===me.materials.boat||B?.name===me.materials.pier,trim:B?.name===me.materials.houseRoofEdgeTrim,houseCentre:new Z(...lf.center),ground:l.parent?.name===me.nodes.island?vo:null,bank:{level:Nr.level,time:fo.t}}),l.userData.keepPainted=!0,l.userData.shadowRole={material:B?.name,cast:l.castShadow,receive:l.receiveShadow,response:R?"translucent canopy":P?"meadow":W?"authored sun/fill":"shared sun/fill"};let V=l.geometry.userData.lod&&r.get(l.geometry.userData.lod.id),ee=l.userData.uniformPlaster?"walls":B?.name===me.materials.roofPaint1?"roof":null;if(ee){a[ee]=l;let q=l.geometry.attributes.position;for(let N of new Set([l.geometry.index,V?.near,V?.far]))N?.array&&Lm(N.array,U=>q.getZ(U)+3.52)}_m(a.roof,a.walls),B?.name===me.materials.ground&&M.side===ot&&(M.side=Q1,M.shadowSide=ot,Fm(l,M,qe)),V&&mr?V.near?l.userData.lodPending={near:V.near,far:V.far||null}:V.far&&(l.userData.lod={near:l.geometry.index,far:V.far,on:"near"},mr.add(l)):Hn&&!V&&!P&&!R&&!D&&l.geometry.index&&l.geometry.index.count>=Kf*3&&Hn.push(l),ma&&!P&&!R&&!D&&l.geometry.index&&l.geometry.index.count>=Kf*3&&ma.push(l)},m=await r4;m&&await mn.ready,hr=m&&Ad(fd(mn,m),{keep:Fe?Cs.keep:1,phone:Fe});let u=[];o.traverse(l=>{l.isMesh&&u.push(l)});let d=[],i=performance.now();for(let l=0;l<u.length;l++){let y=u[l];performance.now()-i>4&&(Zt({type:"stage",stage:"building",frac:l/u.length}),await pr(),i=performance.now()),l1=performance.now();let B=performance.now();await f(y),mt&&d.push([y.name,Math.round(performance.now()-B)])}mt&&(Je.visits=d.sort((l,y)=>y[1]-l[1]).slice(0,8)),Je.visited=performance.now(),We.add(o),To.push(o),Ue.doors=(()=>{let l=o.getObjectByName(me.nodes.house);return l?Un.map(y=>l.localToWorld(new Z(...y.at))):[]})(),n&&(Ue.view=R2(n,pt)),Ue.door=Ue.doors[0]||null;{let l=o.getObjectByName(me.nodes.house);if(l){l.updateWorldMatrix(!0,!1);let y=l.matrixWorld.clone().invert(),B=new Z;ys.setKeepOut((C,S)=>(B.set(C,l.matrixWorld.elements[13],S).applyMatrix4(y),B.x>-5.3&&B.x<8.32&&B.z>-8.18&&B.z<1.16))}}let s,h=!1;Ue.prefetch=()=>{if(h||Xe.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;h=!0;let l=OA(Bi);s=caches.open("isola-world").then(async y=>{if(await y.match(l))return null;let B=await fetch(l,{priority:"low"});if(!B.ok)return null;let C=0,S=Bi?2667608:2463164,k=await(B.body&&typeof TransformStream=="function"?new Response(B.body.pipeThrough(new TransformStream({transform(z,T){C+=z.byteLength,Ue.state==="loading"&&(Ue.progress=Math.max(Ue.progress||0,.55*Math.min(C/S,1))),T.enqueue(z)}}))):B).blob();return k.size!==(Bi?2667608:2463164)?null:(y.put(l,new Response(k)).catch(()=>{}),k)}).catch(()=>null),s.then(()=>setTimeout(()=>{s=null},15e3))},Ue.load=async()=>{if(Ue.state!=="idle"||Xe.has("nohouse"))return;Ue.state="loading",Ue.t0=performance.now();let l=Ue.T={};Ue.progress=0;let y=s;s=null;let B,C=Es;try{if(B=m4(),Bi){let Q=new Aa().setWorkerLimit(zi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Ne);C=new Yi().setMeshoptDecoder(mn).setKTX2Loader(Q)}let{loadInterior:S}=await import("./interior-46YQQI32.js");await S({approaching:y,yieldTask:pr,THREE:qe,scene:We,loader:C,phone:Bi,still:Co,levelsWorker:Xe.has("nolevels")?null:new URL("./simplify-worker.js?v="+$o,import.meta.url).href,onProgress:Q=>{Ue.T===l&&Ue.state==="loading"&&(Ue.progress=Math.max(Ue.progress,Q))},root:o,collide:Pn,memoryTier:Fe,marks:l,lookat:g1,pose:Xe.get("interior"),renderer:Ne,camera:ze,fly:xn,clipAlso:[me.nodes.meadow,me.nodes.island],roof:{box:bc,names:me}}),Ue.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-Ue.t0)} ms`),Ue.pending&&(qr().show("100%",null),window.HOUSE_WALK.enter())}catch(S){Ue.state="failed",qr().hide(),console.error("the house failed to load",S)}finally{Ue.pending&&(Ue.pending=!1,gn.releaseMovement()),B?.(),C!==Es&&C.ktx2Loader.dispose()}},(Xe.has("interior")||mt&&Xe.has("scroll"))&&Ue.load();let c=()=>{--c1===0&&mn.useWorkers?.(0),Ri&&Ri.dispose()},p=async()=>{let l=B=>Zt({type:"stage",stage:"warming",frac:B}),y;for(let B=0;B<2;B++)try{l(.035),y=await(Bc||(bs||Cg()).then(C=>X2(C,zi)));break}catch(C){console.warn("meadow load",C),await Promise.allSettled([t0(sg),t0(ig)])}finally{Bc=bs=null}if(c(),!y){$m("The meadow could not load.");return}{l(.09);let B=y.scene;y=null,B.userData.terrainProfile!==Is.version&&console.warn("meadow: terrain profile "+B.userData.terrainProfile+" vs the core's "+Is.version);let C=[];B.traverse(S=>{S.isMesh&&C.push(S)});for(let S of C)await Nn(),await f(S);if(l(.19),Nt&&Nt.clearMeadow(B,SA),Ta(B,new Set),on.length&&!Xe.has("capture")){B.updateMatrixWorld(!0);let S=on[0].mesh,Q=[...MA(),B1.material(S.material)].filter(k=>k!==S.material).map(k=>DA(S,k));await el(qe,Ne,We,B,Q,"meadow",null,k=>l(.19+.19*k)).catch(k=>console.warn("meadow staging",k))}We.add(B),To.push(B),Je.meadowReady=performance.now(),UA().then(S=>{S&&console.info(`cache: ${S} old world file${S>1?"s":""} removed`)})}};{let l=null,y=null;if(o.traverse(C=>{C.isMesh&&C.userData.treeBark&&(l=C),C.isMesh&&C.userData.treeCards&&(y=C)}),y&&hr){let C=td(y.geometry,"_leaf_seed");Cs.attach(y,S=>C.getX(S),!0)}l&&hr&&(l.userData.lod={near:l.geometry.index,far:hr.far,on:"near"},Hr.add(l));let B=l&&await a4;if(B&&(await mn.ready,j2=ad(l,rd(mn,B),Fe)),l&&!l.castShadow){let C=uu(l.geometry.attributes.position,[31.38,nd+.5,-3.01],10.5);C&&(We.add(C),dn.push(C))}}Je.twigs=performance.now(),await pr();let v=Ku(o,me);if(v){if(go.has("warp"))for(let l of v.spots)l.add(i4(l,bc));zc.setRoof(v.spots,v.yaw)}o.traverse(l=>{l.isMesh&&l.material?.name===me.materials.chimneyFlue&&l.material.color.setHex(1971729)});{let l=o.getObjectByName(me.nodes.house),y=null;if(o.traverse(B=>{B.isMesh&&B.material?.name===me.materials.doorStep&&(y=B)}),l){l.updateWorldMatrix(!0,!1);let B,C,S=[];l.traverse(H=>{H.material?.name?.startsWith(me.prefixes.houseWindow)&&H.geometry.attributes.position.count===4&&S.push(H),H.material?.name===me.materials.houseRearDoor&&(B=H),H.material?.name===me.materials.housePaintRetint&&(C=H)}),Qm(o,me,l);let Q=eu(),k=wc=tu(),z=new Ca().setFromMatrix4(l.matrixWorld).invert();for(let H of[Q,k])D0(H.material,Ft,Et,bo,to,null,H===k),H.userData.houseWarp=!0,H.castShadow=!0,H.userData.keepPainted=!0,l.add(H),Hr.add(H);Q.geometry.boundingSphere.radius+=.09,Q.customDepthMaterial=new Ts({depthPacking:Rs,side:ot});for(let H of[Q.material,Q.customDepthMaterial])qd(H,lo,fo.t,z);Nh(qe,B,H=>ln(H,Ft,Et,to),C,l,S),l.traverse(H=>{if(H.userData.doorHardware===void 0)return;J0(H.geometry);let{broad:G}=H.userData,L=H.geometry.index?.array;delete H.userData.broad,G&&L&&Rc&&(H.userData.lod={near:H.geometry.index,far:null,on:"near",fine:[{error:.004,index:new Be(Uint16Array.from(G,P=>L[P]),1)}]},Rc.add(H))});let{w:T,d:R}=_n,D=l.localToWorld(new Z(_n.x,0,_n.z)),M=new Z(1,0,0).transformDirection(l.matrixWorld),_=new Z(0,0,1).transformDirection(l.matrixWorld),O=new Te(M.x,M.z).normalize();hn.c.value.set(D.x,D.z,O.x,O.y),hn.half.value.set(T/2+.06,R/2+.06),vo&&(vo.uniforms.uStoneFrame.value.copy(hn.c.value),vo.uniforms.uStoneHalf.value.set(T/2,R/2));let F=l.localToWorld(new Z((pt.x[0]+pt.x[1])/2,0,(pt.z[0]+pt.z[1])/2));if(hn.hc.value.set(F.x,F.z,O.x,O.y),hn.hh.value.set((pt.x[1]-pt.x[0])/2-.42,(pt.z[1]-pt.z[0])/2-.42),vo&&(vo.uniforms.uHomeFrame.value.copy(hn.hc.value),vo.uniforms.uHomeHalf.value.copy(hn.hh.value)),y){y.updateWorldMatrix(!0,!1);let H=y.geometry.index?y.geometry.toNonIndexed():y.geometry.clone(),G=l.matrixWorld.clone().invert().multiply(y.matrixWorld),L=H.attributes.position,P=new Z,W=new Z,V=[],ee=-1e9,q=1e9;for(let U=0;U<L.count;U+=3){if([0,1,2].every(J=>(P.fromBufferAttribute(L,U+J).applyMatrix4(G),rl.old(P.x,P.y,P.z))))continue;let oe=0,ne=0;for(let J=0;J<3;J++)P.fromBufferAttribute(L,U+J).applyMatrix4(G),oe+=P.x/3,ne+=P.z/3;if(!(oe>1.3&&oe<3.16&&ne>.62&&ne<1.56)){V.push(U);continue}for(let J=0;J<3;J++)W.fromBufferAttribute(L,U+J).applyMatrix4(y.matrixWorld),ee=Math.max(ee,W.y),q=Math.min(q,W.y)}if(ee>-1e8){let U=new et;for(let[K,Y]of Object.entries(H.attributes)){let se=new Y.array.constructor(V.length*3*Y.itemSize);V.forEach((ie,re)=>se.set(Y.array.subarray(ie*Y.itemSize,(ie+3)*Y.itemSize),re*3*Y.itemSize)),U.setAttribute(K,new Be(se,Y.itemSize,Y.normalized))}y.geometry.dispose(),y.geometry=U,q-=.23;let oe=ee-q,ne=Od(T,oe,R);ne.applyMatrix4(new je().makeBasis(M,new Z(0,1,0),_).setPosition(D.x,q+oe/2,D.z)),ne.applyMatrix4(y.matrixWorld.clone().invert());let te=y.material.clone();D0(te,Ft,Et,bo,to),Wd(te);let J=new Qe(ne,te);J.name="IQ_door_step_stone",J.castShadow=y.castShadow,J.receiveShadow=y.receiveShadow,J.userData={...y.userData},J.position.copy(y.position),J.quaternion.copy(y.quaternion),J.scale.copy(y.scale),y.parent.add(J)}let N=Un.find(U=>U.tint&&U.frame===me.materials.doorStep);if(N){let U=y.geometry.index?y.geometry.toNonIndexed():y.geometry,oe=U.attributes.position,ne=l.matrixWorld.clone().invert().multiply(y.matrixWorld),te=new Z,J=[],K=[];for(let Y=0;Y<oe.count;Y+=3){let se=0,ie=0,re=0,fe=1e9;for(let we=0;we<3;we++)te.fromBufferAttribute(oe,Y+we).applyMatrix4(ne),se+=te.x/3,ie+=te.y/3,re+=te.z/3,fe=Math.min(fe,te.y);(se>N.x[0]-.08&&se<N.x[1]+.08&&re>N.hinge[1]-.105&&re<N.hinge[1]+.035&&fe>N.y[0]-.025&&ie>N.y[0]+.01?K:J).push(Y)}if(K.length){let Y=Ae=>{let we=new et;for(let[Ee,ve]of Object.entries(U.attributes)){let Re=new ve.array.constructor(Ae.length*3*ve.itemSize);Ae.forEach((be,ce)=>Re.set(ve.array.subarray(be*ve.itemSize,(be+3)*ve.itemSize),ce*3*ve.itemSize)),we.setAttribute(Ee,new Be(Re,ve.itemSize,ve.normalized))}return we},se=Y(J),ie=Y(K);for(let Ae of[se,ie])Ae.computeBoundingSphere(),Ae.computeBoundingBox();U!==y.geometry&&U.dispose(),y.geometry.dispose(),y.geometry=se;let re=y.material.clone();re.onBeforeCompile=y.material.onBeforeCompile,re.customProgramCacheKey=y.material.customProgramCacheKey,re.color.multiply(new lt(...N.tint)),re.name=y.material.name+"_frame";let fe=new Qe(ie,re);fe.name="IQ_rear_door_frame",fe.castShadow=y.castShadow,fe.receiveShadow=y.receiveShadow,fe.userData={...y.userData},fe.position.copy(y.position),fe.quaternion.copy(y.quaternion),fe.scale.copy(y.scale),y.parent.add(fe),J0(ie)}}J0(y.geometry)}}}console.info("shadow-audit-v166 "+JSON.stringify(xs.map(l=>({name:l.name,...l.userData.shadowRole,movingDepth:!!l.customDepthMaterial}))));{let l=o.getObjectByName(me.nodes.island),y=new ct().setFromObject(l||o);lo.init(y)}if(window.S=We,window.RENDERER=Ne,window.CAM=ze,window.CTRL=p1,window.PHYS={Wind:ki,Grass:lo,Tree:ro,Cloth:xt,Part:Dc},Rg(!0),Je.halve0=performance.now(),Fe){let l=[];tl(We,y=>l.push(y),ga);for(let y of l)Zi(y,1024)&&await Nn()}Je.halve=performance.now();let I=Hn&&Hn.length?N2(We,Hn):[],w=ma&&ma.length?G2(ma):null,x=l=>!!l.material?.name?.includes(me.substrings.bark),b=l=>!!l.userData.sashRanges||(l.name===me.nodes.island||l.parent?.name===me.nodes.island)&&!l.userData.lod?.far||!!l.geometry.attributes._leaf_pivot||!!l.geometry.attributes._root3q||l===xt.mesh||l===xt.pending;if(mr&&xr&&!Xe.has("fulldetail")){Ii=jf(Jf(We,1500,b));for(let{o:l}of Ii)(x(l)||l.name===me.nodes.island||l.parent?.name===me.nodes.island)&&(l.userData.keepThin=0)}r1=kA(xs,me),a1=[...r1,...Si.flatMap(l=>l.meshes).map(l=>({mesh:l,drift:.95}))],wc&&(wc.geometry.computeBoundingBox(),a1.push({mesh:wc,drift:.35}));{let l=o.getObjectByName(me.nodes.house);l&&(l.updateWorldMatrix(!0,!1),Mi=Fs(l.matrixWorld))}We.traverse(l=>{let y=$0(l,me);y&&Co.add(l,y)});let E=Ta(We,new Set([(xt.mesh||xt.pending)&&(xt.mesh||xt.pending).geometry,...I.map(l=>l.geometry)]));if(console.info(`memory: ${(E/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Je.release=performance.now(),go.has("warp")){let l=bc,y={uHB0:{value:l.min.clone()},uHB1:{value:l.max.clone()}},B=S=>{Object.assign(S.uniforms,y);let Q=/uniform mat4 uShMatrix/.test(S.vertexShader)&&/vShCoord\s*=/.test(S.vertexShader);S.vertexShader=`uniform vec3 uHB0, uHB1;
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
            transformed += inverse(mat3(modelMatrix)) * d;${Q?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},C=S=>{if(S.userData.warped)return;S.userData.warped=!0;let Q=S.onBeforeCompile,k=S.customProgramCacheKey.bind(S);S.onBeforeCompile=(z,T)=>{Q&&Q(z,T),B(z)},S.customProgramCacheKey=()=>k()+"-warp",S.needsUpdate=!0};We.traverse(S=>{if(!(!S.isMesh||!S.userData.houseWarp)){for(let Q of Array.isArray(S.material)?S.material:[S.material])C(Q);S.castShadow&&(S.customDepthMaterial?C(S.customDepthMaterial):(S.customDepthMaterial=new Ts({depthPacking:Rs}),C(S.customDepthMaterial),S.userData.shadowStatic=!0))}})}let g=j2;if(g&&(We.add(g),To.push(g),Co.add(g,1),Hr.add(g)),vo&&go.has("grass")){let l=Ih(oo,lo,t,Nt?.footprint,va.island);ln(l.material,Ft,Et,to,{leafy:!0}),We.add(l),To.push(l),Co.add(l,$0(l,me));{let B=Sh(oo,lo,(C,S,Q)=>sa(C,S,t,Nt?.footprint)<Q,Fe);ln(B.material,Ft,Et,to,{turf:!0}),We.add(B),To.push(B),Co.add(B,.2),dn.push(B)}if(Xe.get("turf")!=="0"){let B=vo.uniforms.uGroundBox.value;ws=dp(Fe?"phone":"desk",{...vo.uniforms,...Dc.uniforms,uGardenBrush:yo(),uTurfSun:Ft,uWt:fo.t,uWindMean:fo.spd,uGustDir:fo.gust,uGrassLean:lo.uLean,uGrassFlut:lo.uFlut,uGrassTex:lo.uTex,uGrassMin:lo.uMin,uGrassSize:lo.uSize,uShMatrix:Et.matrix,uShMap:Et.map,uShSize:Et.size,uShOn:Et.on,uShLite:Et.lite},up(B,oo,(C,S)=>sa(C,S,t,Nt?.footprint)),B),We.add(ws.group),To.push(ws.group),mt&&(window.TURF=ws)}let y=t&&kh(oo,lo,t,Fe);y&&(ln(y.material,Ft,Et,to,{turf:!0}),We.add(y),To.push(y),s1.add(y),Co.add(y,$0(y,me)));{let B=Vh(oo,Nr.level.value,(C,S,Q)=>sa(C,S,t,Nt?.footprint)<Q,Fe,Nt?.SEAT);ln(B.material,Ft,Et,to),We.add(B),To.push(B),Co.add(B,.05),Fe&&dn.push(B)}{let B=Ou(oo,{level:Nr.level,time:fo.t},Fe);ln(B.material,Ft,Et,to,{leafy:!0}),We.add(B),To.push(B),B.userData.lod={near:B.geometry.index,far:new Be(new B.geometry.index.array.constructor(0),1),on:"near"},Mc.add(B),dn.push(B);let C=Wu(oo,{level:Nr.level},Fe);C.userData.lod={near:C.geometry.index,far:B.userData.lod.far,on:"near"},We.add(C),To.push(C),Mc.add(C),dn.push(C)}}(async()=>{Zt({type:"stage",stage:"warming"});let l=Promise.resolve(null);Nt&&(l=Nt.build().catch(R=>(console.error("station failed",R),null)));try{await p()}catch(R){console.error("meadow",R),fr("The meadow could not load.");return}let y=await l;Nt&&y&&(Hr.add(Nt.picnic),Hr.add(Nt.seat)),await pr(),Hr.update(ze),s1.update(ze),Mc.update(ze);let B=FA(qe,We,ze,{hides:Mi?.from(ze.position)?(R,D)=>!D.userData.houseWarp&&Mi.hides(R):null,boxes:R=>Co.boxesNow(R)});try{await Uo.prepare(We,ze,B.now,HA(Ne,We,Bs.light))}catch(R){console.warn("compileAsync",R)}Je.compiled=performance.now();let C=[];if(tl(We,R=>{!R.isDataTexture&&!R.isVideoTexture&&!R.isCubeTexture&&R.version&&R.image?.width&&R.image?.height&&R.image.complete!==!1&&C.push(R)}),await _A(Ne,C,R=>Zt({type:"stage",stage:"warming",frac:.415+.15*R})),Je.uploaded=performance.now(),Je.programs=await PA(Ne,pr),Je.bindings=performance.now(),!Xe.has("capture")){let R=u.filter(D=>D.visible&&!D.isSkinnedMesh&&!D.geometry.userData.dynamic&&!Array.isArray(D.material)&&D.geometry.attributes.position?.count>=16e3);if(R.length){let D=M=>Zt({type:"stage",stage:"warming",frac:.565+.185*M});await el(qe,Ne,We,new qt,R,"island",null,D).catch(M=>console.warn("island staging",M))}}Je.staged=performance.now(),Zt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(R=>requestAnimationFrame(R));let S=performance.now();I1(),Je.warm=[Math.round(performance.now()-S)],Zt({type:"stage",stage:"warming",frac:.94});let Q=LA(Ne.getContext());if(xt.pending){let R=xt.pending;await xt.prepare(R,pr),xt.pending=null;let D=Au(_=>ln(_,Ft,Et,to));if(await Uo.prepare(We,ze,[D]),We.add(D),To.push(D),Hr.add(D),Fe&&(D.castShadow=!1,dn.push(D)),!R.castShadow){let _=du(xt);_&&(We.add(_),dn.push(_))}let M=R.userData.lodPending;if(M&&mr){R.userData.lodPending=null;for(let _ of["near","far"])M[_]&&(M[_]=xt.line.thin(M[_]));R.userData.lod={near:M.near,far:M.far,on:"near"},R.geometry.setIndex(M.near),mr.add(R)}}await Q,Zt({type:"stage",stage:"warming",frac:1}),await pr(),Je.warmed=performance.now(),ol(We,Ne,ga),setTimeout(()=>ol(We,Ne,ga),15e3),Je.ready=performance.now(),setTimeout(()=>NA(Ne,B.later,R=>Uo.prepareOne(R,We,ze)).then(R=>{Je.allPrograms=[R,performance.now()]},R=>console.warn("later shaders",R)),250),!Xe.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let R=document.querySelector("meta[name=rooms]")?.getAttribute("content");R&&!Xe.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:R,fetchPriority:"low"}))},4e3),Nt&&y&&import("./host-BIQ2M5JG.js").then(({createSeat:R})=>{no=R({renderer:Ne,camera:ze,scene:We,station:Nt,sea:Gn,pano:vr.panoTex,onChange:D=>{ys.setQuiet(D),D||(ze.fov=xn.fov0,ze.updateProjectionMatrix(),gn.releaseMovement(),gn.syncFromCamera())}}),mt&&(window.FISHSEAT=no),no&&Xe.get("fish")==="seat"&&no.sit()}).catch(R=>console.warn("the fishing seat did not load",R)),Nt&&mt&&(window.STATION=Nt);let k=(R,D)=>Math.round(Je[D]-Je[R]);console.info(`load: fetch ${k("t0","fetched")} ms, parse ${k("fetched","parsed")} ms, build ${k("parsed","visited")} ms, finish ${k("visited","ready")} ms (warm-up included)`),window.T_LOAD=Je;let z=document.getElementById("loading");if(z.style.opacity=0,setTimeout(()=>z.remove(),700),Zt({type:"ready"}),Mg.ready(),mr&&!Xe.has("fulldetail")&&bm(We),Fc.ready(),mt&&Xe.get("off")){let R=new Set(Xe.get("off").split(","));if(R.has("post")&&Qg(!1),R.has("mirror")&&(ht.noMirror=!0),R.has("shadow")&&(Ne.shadowMap.enabled=!1),R.has("meadow"))for(let{mesh:D}of on)D.visible=!1;R.has("tree")&&We.traverse(D=>{D.isMesh&&D.geometry.attributes._tree_id&&(D.visible=!1)}),R.has("water")&&Gn&&(Gn.visible=!1),console.info("off: "+[...R].join(", "))}if(Es.loadAsync("./fish.glb?v="+u1).then(R=>{let D=null;R.scene.traverse(M=>{M.isMesh&&!D&&(D=M)}),D&&ys.leap.setModel(D)}).catch(R=>console.warn("fish.glb did not load; no fish leaps",R)),w){for(let R of w)Co.has(R.o)&&(R.corners=R.positions.slice());Je.lightenPending=!0,O2(w,{workerUrl:new URL("./simplify-worker.js?v="+$o,import.meta.url).href,ratio:.04,error:.4,fine:{errors:e4,moving:ma.filter(R=>R.customDepthMaterial?.customProgramCacheKey?.()==="wood-depth-v346"||R===xt.mesh||R===xt.pending)}}).then(R=>{Je.mirrorFar=R;for(let D of w)D.o.userData.lod&&i1.add(D.o),D.corners&&(Co.levelsOf(D.o,D.corners),D.corners=null);console.info("mirror levels (desktop): "+R.map(D=>`${D[0]} ${D[1]} -> ${D[2]}`).join("; ")+` in ${R[0]?R[0][3]:0} ms`)},R=>console.warn("mirror levels failed; the mirror keeps every triangle",R)).finally(()=>{Je.lightenPending=!1})}let T=()=>{if(!Ii)return;let R=Jf(We,1500,M=>b(M)||Ii.some(_=>_.o===M)).filter(M=>M.geometry.attributes.position.array),D=xt.mesh?.userData.lod?[xt.mesh]:[];W2([...Ii,...jf([...R,...D])],{workerUrl:new URL("./simplify-worker.js?v="+$o,import.meta.url).href,each:M=>{M.o.userData.lod.fine&&Rc.add(M.o),Co.has(M.o)&&Co.levelsOf(M.o,M.positions)}}).then(M=>{Je.eyeLevels=M,console.info("eye levels (phone): "+M.map(_=>_.join(" ")).join("; ")+` in ${M.ms} ms`)},M=>console.warn("no eye levels; the near ones stay",M))};if(Hn?.length||T(),Hn&&Hn.length){Je.lightenPending=!0;let R=(xt.mesh||xt.pending)&&(xt.mesh||xt.pending).geometry;P2(Hn,I,{workerUrl:new URL("./simplify-worker.js?v="+$o,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([R])}).then(D=>{Je.lightened=D;for(let M of Hn)M.userData.lod&&(mr.add(M),Co.levelsOf(M));console.info("lightened (phone): "+D.map(M=>`${M[0]} ${M[1]} -> ${M[2]} near / ${M[3]} far tris`).join("; ")+` in ${D[0]?D[0][4]:0} ms`)},D=>{console.warn("lightening failed; the phone keeps every triangle",D),Ta(We,new Set([(xt.mesh||xt.pending)&&(xt.mesh||xt.pending).geometry]))}).finally(()=>{Je.lightenPending=!1,Je.lighten=performance.now(),T()})}if(pn.readyAt||(pn.readyAt=performance.now()),Fe){let R=new io,D=new je,M=new Jt;xt.seen=()=>{let _=xt.mesh;return!_||_.castShadow||!_.visible?!!_&&_.castShadow:(_.geometry.boundingSphere||_.geometry.computeBoundingSphere(),M.copy(_.geometry.boundingSphere).applyMatrix4(_.matrixWorld),M.radius+=1,D.multiplyMatrices(ze.projectionMatrix,ze.matrixWorldInverse),R.setFromProjectionMatrix(D),R.intersectsSphere(M))}}Xe.get("tier")==="phone"&&vn.wholeLadder()})()},e=>{t0(t1),console.error("island_world.glb failed to parse",e),fr("The island could not load.")});var Sg=!0,Uo=o2({renderer:Ne,samples:mt&&+Xe.get("msaa")||(Fe&&!h1?4:2),halfKuwahara:!1});lg=!0;zA(Uo.target);mt&&(window.POST=Uo);var Mg=Xp({renderer:Ne,scene:We,extraTextures:ga,build:$o,overlay:Xe.has("stats"),tier:()=>({memory:Fe,touch:document.body.classList.contains("touch"),applied:pn.applied,ladderOn:pn.on}),load:()=>Je,targets:()=>{let e=Ne.domElement,o=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(o.push(...Uo.targets()),Gn){let n=Gn.getRenderTarget();o.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return Bs.light&&Bs.light.shadow.map&&o.push({name:"shadow",w:Bs.light.shadow.mapSize.x,h:Bs.light.shadow.mapSize.y,bpp:8}),Tc.cache&&o.push({name:"shadow cache",w:Tc.cache.width,h:Tc.cache.height,bpp:8}),o}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(fo.on=!1);gg();function Qg(e){Sg=e}var{SUN:Bs,placeSun:g4,setLiveLight:Rg,updateShadowMapSize:v4,updateShadowUniforms:x4}=d2({scene:We,oilSun:Ft,plasterLive:to,visibleSunOn:m1,shadow:Et,knobs:ht}),Tc=h2({renderer:Ne,light:Bs.light,knobs:ht});mt&&(window.SHADOW_CACHE=Tc);{let e=Ne.shadowMap,o=e.render,n=ro,t=new Te,a=n.uBranch.value.map(()=>new Te);e.render=function(...r){if(!(Fe&&ht.shadowHold&&ht.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return o.apply(this,r);let A=n.uFlutter.value,f=[vt.heave.value,vt.roll.value,vt.pitch.value];t.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((m,u)=>{a[u].copy(m),m.set(0,0)}),n.uFlutter.value=0,vt.heave.value=vt.roll.value=vt.pitch.value=0;try{return o.apply(this,r)}finally{n.uTrunk.value.copy(t),n.uBranch.value.forEach((m,u)=>m.copy(a[u])),n.uFlutter.value=A,[vt.heave.value,vt.roll.value,vt.pitch.value]=f}}}if(mt){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:Z,MathUtils:Ct,camera:ze,FLY:xn,setCamMode:pg,restoreHero:v1,LOOKAT:g1,HOME_DROP:ug,postMat:Uo.material,Wind:ki,WIND:fo,placeSun:g4,HORIZON:Xy,applyHorizon:mg,COLLIDE:Pn,groundY:oo,windowVariants:q0,TERRAIN_PROFILE:Is,setPainterly:Qg,setLiveLight:Rg,VISIBLE_SUN:Hc,BUILD:$o})}var y4=document.getElementById("fps"),$f=0,Zf=performance.now(),pa=performance.now(),ha=0,Ci=0,vs=Pr;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{pa=performance.now()},{passive:!0});var $2=0,Ic=performance.now(),e1=new Z;function kg(){if(!Ue.door||Ue.state==="ready"||Ue.pending||Xe.has("nohouse"))return;ze.getWorldDirection(e1);let e=!1;for(let o of Ue.doors){let n=o.x-ze.position.x,t=o.z-ze.position.z,a=Math.hypot(n,t);a>30||Math.abs(ze.position.y-o.y)>3||(Ue.state==="idle"&&a<20&&Ue.prefetch(),a<4.5&&n*e1.x+t*e1.z>.35*a&&(e=!0))}Ue.byDoor=e,e?qr().show(Ue.state==="failed"?"try again":hA.in,()=>{xn.on||pg("fly"),gn.releaseMovement(),Ue.pending=!0,qr().show("0%",null),Ue.state==="failed"&&(Ue.state="idle"),Ue.load()}):qr().hide()}var Cc=GA(Ne.getContext()),Z2={position:new Z,rotation:new jt,projection:new je,w:0,h:0,remember(){this.position.copy(ze.position),this.rotation.copy(ze.quaternion),this.projection.copy(ze.projectionMatrix),this.w=Ne.domElement.width,this.h=Ne.domElement.height},unchanged(){return this.w===Ne.domElement.width&&this.h===Ne.domElement.height&&this.position.distanceToSquared(ze.position)<1e-8&&1-Math.abs(this.rotation.dot(ze.quaternion))<1e-10&&this.projection.equals(ze.projectionMatrix)}};Ne.setAnimationLoop(e=>{if(!Je.ready)return;let o=window.SCROLL;if(o?.busy&&(pa=performance.now(),o.inside)){Ci=ha=0,Ic=pa,o.frame(e);return}let n=Cc.ready(),t=performance.now(),a=Ue.pending&&Ue.state==="loading";if(a&&(qr().show(Math.min(99,Math.round(100*Ue.progress))+"%",null),(!n||!vn.resizePending)&&Z2.unchanged()&&(Cc.slow||Ue.view?.covered(ze)))){Ci=ha=0,Ic=t;return}gn.active()&&(pa=t);let r=!(no&&no.busy)&&t-pa>(vs?2e4:2e3),A=ht.dragFps!==!1&&t-pa<400,m=r&&window.HOUSE_WALK?.cat?.inAction()?vs?1e3/30:1e3/60:vs?1e3/20:1e3/30,u=a?1e3/12:r?m:vs&&!A?1e3/30:0;if(mt&&(window.__rest={idle:r,minInterval:u,sinceInput:Math.round(t-pa),touch:vs}),e>0||(e=t),u||(ha=0),u){if(e<ha-4)return;ha=e-ha>u?e+u:ha+u}let d=performance.now(),i=Ci?e-Ci:d-Ic;Ci=e;let s=i/1e3,h=Math.min(s,r?1/15:1/30),c=Math.min(s,.1);pn.on&&pn.readyAt&&d-pn.readyAt>3e3&&!r&&!a&&vn.tierStep(i,d,vs?40:20),pn.readyAt&&Mg.frame(i),Ic=d,fo.on&&($2+=h,ki.step(h),lo.step(h),ro.step(h),xt.step(h)),fo.t.value=$2,vr.update(c),ys.update(c),zc.update(c),n&&Tg(),no&&no.busy?no.tick(c):(xn.on?xg(c):yg(c),kg(),xa.tick(c)),Dc.update(ze.position,d/1e3),d-Zf>=500&&(y4.textContent=`${Math.round($f*1e3/(d-Zf))} fps \xB7 wind ${ki.U.toFixed(1)} m/s`,$f=0,Zf=d),!xn.on&&!(no&&no.busy)&&(p1.update(),vg(null)),no&&no.near(ze.position),n&&($f++,I1(e),o?.busy&&o.after(h),Ue.state==="loading"||Ue.state==="idle"&&Ue.byDoor?(Z2.remember(),Cc.submitted()):Cc.clear())});var Sc=!0,eg=-1,tg=0,A1=0;function Tg(){vn.resizeForFrame()&&(ze.aspect=innerWidth/innerHeight,xn.fov0=hg(ze.aspect),no?.busy||(ze.fov=xn.fov0),mg())}function I1(e=performance.now()){vn.resizePending&&Tg(),window.HOUSE_WALK?.cat?.advance(e),A1++;let o=.5*Ne.domElement.height*Math.abs(ze.projectionMatrix.elements[5]),n=Cs.update(Math.hypot(ze.position.x-ro.cx,ze.position.z-ro.cz),o);if(Cs.main(),Fe){Qc.update(ze);let f=mr.update(ze),m=performance.now();(ht.shadowHold&&ht.shadowEveryFrame!==!0?f||Math.abs(n-eg)>.05||m-tg>4e3:ht.shadowEveryFrame!==!1||(A1&1)===1)&&(Sc=!0,eg=n,tg=m),Ne.shadowMap.autoUpdate=!1,Ne.shadowMap.needsUpdate=Sc,Sc=!1}Hr.update(ze)&&(Sc=!0),ht.eyeLevel!==!1&&(i1||Rc)?.eye(ze,o,ht.eyePx),s1.update(ze),Mc.update(ze);for(let f of Si)f.update(ze);Qi&&Qi.updateCamera(ze,Nr.level,no?.busy,no&&Nt.SEAT),v4(),x4(),dm(fo.t.value),Lc.value=ht.lodOff?0:1,ht.mirrorKeep!==void 0&&(b1.value=ht.mirrorKeep),Zc(ze,1,Lc.value>=.5,ht.lodRangeOff),B1.update(ze),ws?.update(ze,Ne);let t=window.HOUSE_WALK,a=(t?t.byClosedWall:Ue.byDoor)&&ht.doorView!==!1&&Ue.view,r=ht.roomView!==!1&&t?.windows,A=no?.seated&&!Fe&&Ne.shadowMap.autoUpdate&&ht.bankShadows!==!1&&m2(ze,Ft.value,ro);try{if(A)for(let m of f1)m.castShadow&&(Xf.push(m),m.castShadow=!1);let f=ht.sightLines===!1?null:r1;a&&a.begin(ze,Gn,on,Si,f),r&&r.begin(ze,t.doors,Ne.shadowMap,To,Gn,on,Si,ht.roomInMirror?null:dn,ht.roomRanges!==!1,f,Ue.view,ht.storeys!==!1?t.storeys:null),ht.turfCut!==!1&&ws?.cut(fg(ze)),Sg?Uo.render(We,ze,ht):Ne.render(We,ze)}finally{for(;Xf.length;)Xf.pop().castShadow=!0;jy(),r&&r.end(),a&&a.end()}}window.RENDER_ONCE=I1;mt&&(window.BODIES=Co);window.STEP=e=>{xn.on?xg(e):yg(e),kg()};window.HOUSE=Ue;og();
