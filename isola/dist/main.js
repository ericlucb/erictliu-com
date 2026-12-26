import{$ as b1,A as el,B as tl,C as Xi,D as f1,E as A1,F as $i,G as u1,H as d1,I as h1,J as ol,K as m1,L as p1,M as Er,N as za,O as _a,P as Zi,Q as y1,R as ec,U as w1,Z as E1,a as Kn,b as vt,ba as rl,c as a1,ca as B1,d as Vr,da as I1,ea as C1,fa as S1,g as me,ga as M1,h as St,ha as Q1,i as Da,ia as R1,j as s1,ka as La,l as $o,la as al,ma as tc,n as Zo,na as sl,o as fo,oa as k1,p as Mn,pa as T1,qa as oc,ra as D1,sa as nc,t as Yi,u as Qn,v as i1,w as ji,x as c1,y as l1,z as cn}from"./chunk-L7JYQASE.js";import{a as Ji,b as Z0,c as g1,d as nl,e as v1,f as x1}from"./chunk-SPIK5QBZ.js";import{$ as Y0,A as zo,Aa as Ee,B as _o,Bb as t1,C as Ca,Ca as OA,Cb as Ki,D as Sn,Da as gt,Db as Ps,E as SA,Ea as Wi,Eb as o1,F as MA,Fa as Oi,G as QA,Ga as lo,H as RA,Ha as Lo,Hb as n1,I as kA,J as TA,Ja as UA,Jb as Ta,K as DA,Ka as Ui,L as zA,La as Ns,M as V0,Ma as Wt,Mb as X0,N as _A,Na as qA,Nb as r1,Oa as VA,Ob as $0,Pa as Ra,Pb as Ge,Qa as KA,Ra as Vn,T as Fs,U as K0,V as go,Va as Jo,W as LA,X as FA,Xa as YA,Y as HA,Za as jA,_ as Sa,_a as JA,a as Or,aa as NA,b as Ur,ba as Tt,c as gA,ca as Ce,cb as XA,d as vA,da as Ma,e as xA,eb as j0,f as q0,fb as $A,g as ot,ga as Ct,gb as ZA,ha as wr,hb as qi,i as yA,ia as PA,ib as e1,j as wA,ja as Zt,k as EA,ka as X,kb as Vi,l as bA,la as lt,lb as Xo,m as BA,ma as eo,mb as J0,n as IA,na as Gi,o as Ls,oa as Ye,p as Ia,qa as Qa,qb as ka,r as qn,ra as st,ta as pt,u as $t,ua as Hs,va as Be,w as Pi,wa as GA,x as po,xa as WA,y as CA,ya as Pe,z as qr,za as je}from"./chunk-Y3J2SMRY.js";import"./chunk-WOT6VMZA.js";function z1(e,t,n=!0){let o=e.geometry,r=o.attributes._flower_root,a=o.index;if(!r||!a)return null;let c=[],l=[],h=new Map,u=o.attributes.position,A=new X;for(let I=0;I<a.count;I+=3){let w=a.getX(I),x=Math.floor(r.getX(w)/12)*128+Math.floor(r.getZ(w)/12),b=h.get(x);b||(b={box:new lt,indices:[],ordinal:[],far:[],starts:[]},h.set(x,b));let E=t?.get(w);if(E){for(let v=0;v<E.length;v+=3)l.push(I),b.starts.push(I);b.far.push(...E),c.push(...E)}b.ordinal.push(I);for(let v=I;v<I+3;v++){let f=a.getX(v);b.box.expandByPoint(A.fromBufferAttribute(u,f)),b.indices.push(f)}}if(h.size<2)return null;let i=c.length?Uint32Array.from(l):null;i&&o.setIndex(new Be(new a.array.constructor(c),1));let s=e.matrixWorld.getMaxScaleOnAxis(),m=[];for(let[I,w]of h){let x=new je;for(let[B,C]of Object.entries(o.attributes))x.setAttribute(B,C);let b=w.indices.length,E=new a.array.constructor(b+w.far.length);E.set(w.indices),E.set(w.far,b),x.setIndex(new Be(E,1)),x.setDrawRange(0,b),x.boundingBox=w.box,x.boundingSphere=w.box.getBoundingSphere(new eo);let v=w.box.clone().applyMatrix4(e.matrixWorld).getSize(A);x.boundingSphere.radius=(v.length()*.5+.52)/s;let f=new Ee(x,e.material);f.name=e.name+"_field_"+I,f.position.copy(e.position),f.quaternion.copy(e.quaternion),f.scale.copy(e.scale),f.updateMatrix(),f.matrixAutoUpdate=!1,f.customDepthMaterial=e.customDepthMaterial,f.castShadow=e.castShadow,f.receiveShadow=e.receiveShadow,f.renderOrder=e.renderOrder,f.userData=e.userData,e.parent.add(f);let y=w.box.clone().applyMatrix4(e.matrixWorld);m.push({mesh:f,ordinal:Uint32Array.from(w.ordinal),offset:b,region:y,far:w.starts.length?Uint32Array.from(w.starts):null,small:!1})}o.boundingSphere||o.computeBoundingSphere();let d=o.boundingSphere.clone().applyMatrix4(e.matrixWorld);function g(I,w){let x=0,b=I.length;for(;x<b;){let E=x+b>>>1;I[E]<w?x=E+1:b=E}return x*3}function p(I){let w=n?o.drawRange.count:1/0,x=I.position.distanceTo(d.center)>d.radius+21;e.visible=x,x&&i&&o.setDrawRange(0,g(i,w));for(let b of m){let{mesh:E,ordinal:v,offset:f,region:y,far:B}=b;if(x){b.small=!!B,E.visible=!1;continue}b.small=B&&y.distanceToPoint(I.position)>(n?b.small?10:13:b.small?15:19);let C=g(b.small?B:v,w);E.geometry.setDrawRange(b.small?f:0,C),E.visible=C!==0}}return{meshes:m.map(I=>I.mesh),update:p}}var Gs=2*Math.PI,{sin:ln,cos:Fa}=Math,Kr=e=>e-Math.floor(e),Ha=e=>Math.min(1,Math.max(0,e));function Cg(e){let t=atob(e),n=new Uint8Array(t.length);for(let a=0;a<t.length;a++)n[a]=t.charCodeAt(a);let o=new Float32Array(n.buffer),r=[];for(let a=0;a<o.length;a+=8)r.push({x:o[a],y:o[a+1],z:o[a+2],n:o[a+3],dx:o[a+4],h:o[a+5],dz:o[a+6],yellow:o[a+7]<0?void 0:o[a+7]>0});return r}async function _1(e,t){let n=e.geometry;if(!n.userData.plants)return!1;let o=new Map,r=Cg(n.userData.plants),a=new X,c=e.matrixWorld.clone().invert(),l=r.length*86,h=new Float32Array(l*3),u=new Float32Array(l*3),A=new Uint16Array(l*2),i=new Uint16Array(l),s=new Uint8Array(l),m=new Uint8Array(l),d=new Uint8Array(l),g=new Uint32Array(r.length*3*80),p=0,I=0,w=0;function x(E,v,f){g[I++]=E,g[I++]=v,g[I++]=f}for(let E of r){let te=function(ve,He,Ie,qe,J,ue,Se,Ne){let De=p++;return a.set(ve,He,Ie).applyMatrix4(c),h[De*3]=a.x,h[De*3+1]=a.y,h[De*3+2]=a.z,u[De*3]=v,u[De*3+1]=f,u[De*3+2]=y,A[2*De]=Math.round(65535*Ha(ue)),A[2*De+1]=Math.round(65535*Ha(Se)),i[De]=Math.round(65535*Ha(qe)),s[De]=J,d[De]=N,m[De]=Math.round(255*Ha(Ne/1.5)),De},Z=function(ve,He,Ie,qe,J){let ue=te(ve,He,Ie,qe,0,0,J,.74);te(ve,He,Ie,qe,0,1,J,1.08),ee>=0&&(x(ee,ee+1,ue),x(ue,ee+1,ue+1)),(J===0||J===.61||J===.95||J===1)&&$.push(ue),ee=ue},ge=function(ve,He,Ie,qe,J,ue,Se,Ne){let De=Fa(ve),ct=ln(ve),it=He*De-Ie*ct,Ze=He*ct+Ie*De,Ft=it*ce+qe*re;return te(q+P*(R*Ft-z*Ze),W+P*(qe*ce-it*re),Y+P*(z*Ft+R*Ze),1,J,ue,Se,Ne)};w&&!(w%32)&&await t(),w++;let{x:v,y:f,z:y}=E,B=Kr(ln(21.92*v+43.17*y)*31415.926),C=Kr(B*23.47),S=Kr(B*137.16),Q=Kr(B*317.13)*Gs,R=Fa(Q),z=ln(Q),M=ln(1.13*v+.62*y)*ln(.84*y-.45*v),k=B<.1+.15*Math.max(0,M)?3:B>.96+.1*Math.min(0,M)?4:E.yellow??C>.5?2:1,D=k===4,T=k===2,H=k===3,L=E.n&&E.h/E.n>.13&&E.h/E.n<.65,F=(L?E.h/E.n:.32+.1*C)*(.96+.28*(S-.42)+.068*M+(D?.19:T?-.04:H?-.08:0)),P=(.046+.018*C)*Ha(F*3.8+.14)*(D?.66:H?.77:T?.87:1),N=Math.round(255*Ha(F*2.45)),G=L?Math.min(.76,.57*F/Math.max(.001,Math.hypot(E.dx,E.dz)/E.n)):0,O=L?E.dx*G/E.n:.07*R,V=L?E.dz*G/E.n:.07*z,U=(D?.07:.022)+.012*C,q=v+O+R*U,W=f+F,Y=y+V+z*U,oe=p,ae=[],$=[];o.set(oe,ae);let ee=-1;for(let ve of[0,.32,.61,.82]){let He=ve*ve,Ie=ve*(1.16-.16*ve),qe=D?.028*He:U*He,J=v+O*Ie+R*qe,ue=f+ve*F,Se=y+V*Ie+z*qe;if(Z(J,ue,Se,He,ve),ve===0||ve>.7)continue;let Ne=Q+(ve<.5?2.56:-.42)+S*.8,De=Fa(Ne),ct=ln(Ne),it=(ve<.5?.096:.072)*(.71+.49*C),Ze=(ft,et,At,Et)=>te(J+(De*ft-ct*et)*it,ue+At*it,Se+(ct*ft+De*et)*it,He,6,.5+et*1.98,ft,Et),Ft=Ze(0,0,0,.67),at=Ze(.51,-.24,.37,.87),le=Ze(.52,0,.31,1.18),Ke=Ze(.55,.22,.4,.74),Ue=Ze(1,0,.73+S*.19,1.21);ae.push(Ft,at,Ue,Ft,Ue,Ke),x(Ft,at,le),x(Ft,le,Ke),x(at,Ue,le),x(le,Ue,Ke)}D&&(Z(q-.073*R,W+.002,Y-.073*z,.86,.91),Z(q-.046*R,W+.026,Y-.046*z,.96,.95),Z(q-.022*R,W+.014,Y-.022*z,.995,.98)),Z(q,W,Y,1,1);for(let ve=1;ve<$.length;ve++){let He=$[ve-1],Ie=$[ve];ae.push(He,He+1,Ie,Ie,He+1,Ie+1)}let ie=D?1.85+.28*C:.108+.5*Kr(B*52.1),ce=Fa(ie),re=ln(ie),Ae=ge(0,0,0,-.145,7,.5,0,.68),be=p;for(let ve=0;ve<5;ve++)ge(ve*Gs/5,.306,0,.066,7,ve/4,1,.89+.19*ln(ve*3+Q));for(let ve=0;ve<5;ve++)x(Ae,be+ve,be+(ve+1)%5);let ye=D||T||H?5:8,we=D?1.25:T?.71:H?.28:.31+.12*S,Re=ge(0,0,0,0,k,.5,0,.73),Me=[];for(let ve=0;ve<ye;ve++){let He=B*Gs+Gs*ve/ye,Ie=.91+.167*Kr(B*27+9.13*ve),qe=(H?.335:D?.548:T?.5:.271)*Ie,J=we*(.77+.47*Kr(ve*4.31+17*B)),ue=.99+.161*Fa(He+Q-.45)+.103*ln(ve*71.3+B),Se=(at,le,Ke,Ue)=>ge(He,at*Ie,le*qe,Ke,k,.5+.5*le,at,Ue*ue),Ne=Se(.43,-.89,.39*J,.85),De=Se(.45,.91,.42*J,.98),ct=Se(.748,-1,.8*J+.09,1.12),it=Se(.787,.98,.82*J+.073,.96),Ze=Se(.96,-.491,J+.032,1.18),Ft=Se(1,.4,.906*J,1.02);if(Me.push(ct,Ft),T||D){let at=Se(.591,0,.34*J,.81);x(Re,Ne,at),x(Re,at,De),x(Ne,ct,at),x(ct,Ze,at),x(at,Ze,Ft),x(at,Ft,it),x(at,it,De)}else x(Re,Ne,De),x(Ne,ct,Ze),x(Ne,Ze,De),x(De,Ze,Ft),x(De,Ft,it)}for(let ve=0;ve<Me.length;ve++)ae.push(Re,Me[ve],Me[(ve+1)%Me.length]);let se=ge(0,0,0,0,5,.5,.5,.48),fe=ge(0,0,0,D?.53:T?.302:.244,5,.5,.5,1.19),xe=p,_e=D?5:T?6:8,ke=D?.107:T?.163:.193+.022*C,rt=D?.344:T?.192:.122;for(let ve=0;ve<_e;ve++){let He=Gs*ve/_e;ge(He,ke,0,rt+.025*(ve%2),5,.5+.5*Fa(He),.5+.5*ln(He),.89+.137*ln(He))}for(let ve=0;ve<_e;ve++){let He=xe+ve,Ie=xe+(ve+1)%_e;x(fe,He,Ie),x(se,Ie,He)}}if(p>l||I>g.length)throw Error("Flower field exceeded its bounds");let b=(E,v,f,y=!1)=>n.setAttribute(E,new Be(v.subarray(0,p*f),f,y));return b("position",h,3),b("_flower_root",u,3),b("uv",A,2,!0),b("_flower_flex",i,1,!0),b("flowerForm",s,1),b("flowerWind",d,1,!0),b("flowerTone",m,1,!0),n.deleteAttribute("normal"),n.setIndex(new Be(p<=65535?Uint16Array.from(g.subarray(0,I)):g.subarray(0,I),1)),n.computeBoundingBox(),n.computeBoundingSphere(),o}var L1=`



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
`;var Sg=.35,Mg=.7,Ws={top:7.75,fall:.812,ridge:-3.52};function Qg(e=0){let t=Sg+e,[n,o]=vt.x,[r,a]=vt.z,c=Math.SQRT1_2,l=Math.hypot(1,Ws.fall),h=[[1,0,0,o-t],[-1,0,0,-n-t],[0,0,1,a-t],[0,0,-1,-r-t],[0,-1,0,-.05]];for(let u of[1,-1])for(let A of[1,-1]){let i=u>0?o-t:n+t,s=A>0?a-t:r+t;h.push([u*c,0,A*c,c*(u*i+A*s-Mg)])}for(let u of[1,-1])h.push([0,1/l,u*Ws.fall/l,(Ws.top-1.3*e+u*Ws.fall*Ws.ridge)/l]);return h}var Rg=.55;function Os(e,t=0){let n=t?null:Os(e,Rg),o=new Ma().setFromMatrix4(e),r=new X().setFromMatrixPosition(e),a=new X,c=Qg(t).map(([w,x,b,E])=>(a.set(w,x,b).applyMatrix3(o),[a.x,a.y,a.z,E+a.dot(r)])),l=c.length,h=new Float64Array(l),u=Float64Array.from(c.flat()),A=e.clone().invert(),i=0,s=0,m=0;function d(w){if(a.copy(w).applyMatrix4(A),a.x>vt.x[0]-.1&&a.x<vt.x[1]+.1&&a.z>vt.z[0]-.1&&a.z<vt.z[1]+.1)return!1;n?.from(w),i=w.x,s=w.y,m=w.z;for(let x=0;x<l;x++)h[x]=c[x][0]*i+c[x][1]*s+c[x][2]*m-c[x][3];return!0}function g(w,x,b){let E=0,v=1;for(let f=0,y=0;f<l;f++,y+=4){let B=h[f],C=u[y]*w+u[y+1]*x+u[y+2]*b-u[y+3];if(B>0){if(C>=0)return!1;let S=B/(B-C);S>E&&(E=S)}else if(C>0){let S=B/(B-C);S<v&&(v=S)}if(E>=v)return!1}return!0}function p({min:w,max:x}){if(!g((w.x+x.x)/2,(w.y+x.y)/2,(w.z+x.z)/2))return!1;for(let b=0;b<8;b++)if(!g(b&1?x.x:w.x,b&2?x.y:w.y,b&4?x.z:w.z))return!1;return!0}function I({min:w,max:x}){for(let b=0,E=0;b<l;b++,E+=4)if(h[b]>0&&u[E]*(u[E]>0?w.x:x.x)+u[E+1]*(u[E+1]>0?w.y:x.y)+u[E+2]*(u[E+2]>0?w.z:x.z)-u[E+3]>=0)return!0;return!1}return{from:d,hides:p,apart:I,through:g,solid:!0,self:n}}var{cos:rc,sin:Na,abs:F1,PI:kg}=Math,Yn=-1.921;function H1(e,t,n){function l(A,i,s,m,d,g,p=.004){let I=me(...A),w=me(...i).sub(I),x=w.length();w.normalize();let b=(F1(w.y)>.92?me(0,0,1):me(0,1,0)).cross(w).normalize(),E=w.clone().cross(b),v=s/2,f=m/2,y=p,B=[[-v,-f+y],[-v+y,-f],[v-y,-f],[v,-f+y],[v,f-y],[v-y,f],[-v+y,f],[-v,f-y]],C=Na(8*g)*.246,S=rc(7*g)*.726,Q=(z,M)=>{let[k,D]=B[M%8],T=I.clone().addScaledVector(w,x*z).addScaledVector(b,k).addScaledVector(E,D),H=T.z<.798?.63:1,L=.53+.29*(1+D/f)+.18*F1(k)/v+.06*rc(g);return t(T,d,H*L,x*(z-.5)+C,S+.73*D+.64*k,-42,g)},R=e.mark().vertex;for(let z=0;z<8;z++)Q(0,z),Q(1,z);for(let z=0;z<8;z++){let M=R+z*2,k=R+(z+1)%8*2;e.face(M,k,M+1,k+1,!1),z>0&&z<7&&(e.face(R,k,M,void 0,!1),e.face(R+1,M+1,k+1,void 0,!1))}for(let z=0;z<16;z+=4){let M=R+z,k=R+(z+4)%16;e.farFace(M,k,M+1,k+1)}e.farFace(R,R+12,R+4,R+8),e.farFace(R+1,R+5,R+13,R+9)}function h(A,i,s,m){e.grid(3,8,(d,g)=>{let p=St*d,I=m*(1-.93*g*g*g),w=me(A+I*rc(p),i+I*Na(p),s+m*(1.71*g-1.56*g*g)-.001);t(w,g===1?5650464:g>0?13215074:5390387,.95+.31*Na(p))},!1)}let u=Yn;for(let A of[-1,1]){let i=u+A*.322;l([i,.239,.746],[i,.436,.746],.049,.093,6571570,2),l([i,.386,.738],[i,.386,1.062],.062,.034,7557691,5),l([i,.267,.77],[i,.379,.997],.041,.036,7557691,6),h(i,.252,.793,.007)}l([u-.482,.413,.888],[u+.482,.413,.888],.328,.028,7557691,4),l([u-.478,.504,.769],[u+.478,.504,.769],.031,.153,6571570,1);for(let A of[-1,1]){let i=u+A*.474;l([i,.497,.747],[i,.497,1.023],.036,.177,8476727,A+4),l([i,.59,.74],[i,.59,1.028],.058,.03,9727815,A+7)}l([u-.492,.459,1.038],[u+.492,.459,1.038],.038,.084,8476727,3),l([u-.492,.544,1.038],[u+.492,.544,1.038],.038,.084,8476727,6),l([u-.5,.421,1.042],[u+.5,.421,1.042],.049,.021,6767919,8),l([u-.512,.59,1.043],[u+.512,.59,1.043],.058,.03,9727815,7);for(let A of[-1,1])for(let i of[.461,.536])h(u+A*.466,i,1.057,.006);e.grid(5,21,(A,i)=>{let s=.562+.008*Na(kg*i)+.004*Na(27*A+4*i)+.003*rc(28*i+A),m=me(u+(A-.5)*.932,s,1.026-.247*i);t(m,n(4732704,6309936,i),.64+.18*Na(13*A+6*i),2*A-1,i,-85,0)},[3,2])}var{cos:nt,sin:ze,abs:ac,PI:Eo}=Math,Tg=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],il=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],Dg=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function Pa(e,t,n,o){return r=>{let a=1-r;return e.clone().multiplyScalar(a*a*a).addScaledVector(t,3*a*a*r).addScaledVector(n,3*a*r*r).addScaledVector(o,r*r*r)}}function N1(e,t=[]){let n=[],o=new st,r=new st,a=[{vertex:0,near:0,far:0}],c=(x,b,E)=>o.set(x).lerp(r.set(b),E),l=me(0,0,0),h=0,u=0;function A(x,b,E=1,v=0,f=0,y=0,B=0){let C=e.point(l.set(x.x+h,x.y-u,x.z),b,E);return n.push(Math.round(127*v),Math.round(127*f),y,Math.round(125*ze(B*19.3))),C}function i(x,b,E,v,f){let y,B,C;e.grid(v,4,(S,Q,R)=>{if(!R){y=x(Q);let D=x(Q+.001).sub(x(Q-.001)).normalize();B=D.clone().cross(me(1,0,.47)).normalize(),C=D.cross(B)}let z=St*S,M=b+(E-b)*Q,k=y.clone().addScaledVector(B,M*nt(z)).addScaledVector(C,M*ze(z));A(k,c(4608817,9349972,Q),.86+.26*nt(z+.5),2*S-1,Q,0,f)},[1,v>7?4:3])}function s(x,b,E,v,f,y,B=!1){let C=nt(b),S=ze(b),Q=.59*ze(y*7),R=ze(y*3.4)>.26,z=B?R?5276754:9675598:R?7379288:10990417,M=B?4:E>.105?7:5,k=B?2:4;e.grid(M,k,(D,T)=>{let H=2*D-1,L=ac(H),_=ze(Eo*(.005+.99*T)),F=.96+.046*ze(T*27+y)+.043*ze(T*35+H),P=B?1+.13*ze(11*T+y)+.086*nt(7*T):1,N=v*P*_**(B?.62:.86)*(.54+.97*T)*H*F,G=T*E,O=.218*E*ze(y*4)*T*T,V=Q+.53*ze(y*6+.7)*T+.128*ze(7*T+y),U=N*nt(V)+O,q=f*T+E*(.26*ze(T*Eo*.97)-.095*T*T)+N*ze(V)+v*_*(.163*L+.132*ze(T*8+y)*H),W=x.clone().add(me(C*G-S*U,q,S*G+C*U));W.z=Math.max(.818,W.z);let Y=R?1129520:1327920,te=(.192+.73*T)*(.93+.15*ze(y)),oe=.61+.28*T+.23*nt(b),ae=(B?.98:1.06)*oe*(1-.22*H+.14*L+.09*ze(T*7+y))*(.58+.51*Math.min(1,Math.max(0,(W.y-.54)*6.9)));A(W,c(Y,z,te),ae,H,T,42,y)},[k,Math.ceil(M/2)])}function m(x,b,E){let[v,f,y,B,C,S,Q,R,z,M]=x,k=M>1,D=me(Yn+v,f,y),T=me(B,C,S).normalize(),H=me(0,1,0).cross(T).normalize(),L=T.clone().cross(H),_=W=>H.clone().multiplyScalar(nt(W)).addScaledVector(L,ze(W)),F=(W,Y,te)=>D.clone().addScaledVector(T,Q*Y).addScaledVector(_(W),Q*te),P=E*3.81,N=b.clone().lerp(D,.43).add(me(.03*ze(E),.024,-.019*nt(E*4))),G=Pa(b,N,F(0,-1.06,0),D);i(G,.0039,.0027,8,E);let O=Math.atan2(y-b.z,Yn+v-b.x);for(let W=0;W<(k?1:3);W++){let Y=.229+W*.176+.026*ze(E),te=.096+.021*nt(E*7+W)-.017*W,oe=O+(W%2?1:-1)*(1.14+.45*nt(E+W));s(G(Y),oe,te,te*(.298-.022*W),.034-.005*W+.022*nt(E*6+W),E+2.16*W)}for(let W=0;W<5;W++){let Y=P+W*St/5,te=_(Y-Eo/2);e.grid(4,2,(oe,ae)=>{let $=2*oe-1,ee=-.195+.255*ae+(k?.56*ae*ae:-.082*ae*ae),Z=.036+(k?.388:.516)*ze(ae*1.78),ie=F(Y,ee,Z).addScaledVector(te,Q*.15*$*(.04+ze(ae*Eo)));A(ie,c(3167288,9083457,ae),oe===.5?1.14:.81,$,ae,0,Y)},!1)}let[V,U,q]=Tg[R];for(let W=0;W<z;W++){let Y=P+2.49*W,te=P+W*St/z+.078*nt(Y*6),oe=_(te-Eo/2),ae=_(te),$=.973+.064*nt(Y*3),ee=(k?.317:ze(Eo/z)*.99)*(.94+.14*ze(Y*7)),Z=M+.11*ze(Y*4)+.103*(W%2),ie=.129*nt(Y*5);e.grid(k?4:8,k?4:8,(ce,re)=>{let ge=2*ce-1,Ae=ac(ge),be=ge*ge,ye=ee*(.049+ze(Eo*(.009+.958*re))**.59)*(.61+.798*re),we=re*re*re,Re=.045*(1-Ae)**3,Me=.021*nt(ge*6+Y)+.011*ze(ge*14+Y*4)-Re,se=.038+$*re+we*(Me-.044*be),fe=.012+re*(.14+Z*re)+we*(ie+.063*ze(ge*6+Y)-.19)+be*ye*(.33+.14*nt(Y))+.119*ye*ge*(ze(Y*8)+.61)+.011*re*ze(9*ge+Y*3);k&&(se=.032+.38*ze(2.55*re),fe=.012+re*1.04-.079*we*be);let xe=D.clone().addScaledVector(ae,Q*se).addScaledVector(oe,Q*ye*ge).addScaledVector(T,Q*fe),_e=re<.5?c(V,U,Math.min(1,2.3*re)):c(U,q,2*re-1),ke=(.86+.052*re+.081*nt(te))*(.96+.129*ge+.087*nt(2*Eo*ge+Y)*re-.172*Ae**4);A(xe,_e,ke,ge,re,85,Y)},k?[2,2]:[4,3])}if(k){e.grid(3,8,(W,Y)=>{let te=F(W*St,.788+.279*Y,.245*nt(Eo*.5*Y));A(te,c(V,U,Y),.69+.26*Y)},[2,3]);return}e.grid(4,12,(W,Y)=>{let te=W*St,oe=F(te,.026+.172*ze(Eo*.5*Y),.186*nt(Eo*.5*Y));A(oe,c(9782044,R===0?16761134:16230950,Y),.76+.42*Y+.12*ze(te),2*W-1,Y,127,P)},[3,2]);for(let W=0;W<15;W++){let Y=P+W*St/15+.066*ze(W*7),te=.029+.008*nt(Y*8),oe=F(Y,.145+.044*ze(Y*7),.234+.035*nt(Y*7+P)),ae=F(Y,.032,.14),$=_(Y-Eo/2),ee=oe.clone().addScaledVector(T,Q*.034),Z=oe.clone().addScaledVector(T,-Q*.034),ie=A(ae.clone().addScaledVector($,-Q*.013),11883814),ce=A(ae.clone().addScaledVector($,Q*.013),11883814),re=A(oe.clone().addScaledVector($,-Q*.013),16766055),ge=A(oe.clone().addScaledVector($,Q*.013),16766055);e.face(ie,ce,re,ge,!1);let Ae=A(ee,16772225,1.34),be=A(Z,12938258),ye=W%3===1?16759848:16765510;for(let we=0;we<4;we++)A(oe.clone().addScaledVector(_(Y+we*Eo/2),te*Q),ye,.98+.14*ze(Y+we));for(let we=0;we<4;we++){let Re=be+1+we,Me=be+1+(we+1)%4;e.face(Re,Me,Ae,void 0,!1),e.face(Me,Re,be,void 0,!1)}}}function d(x,b,E){let[v,f,y]=b,B=Math.atan2(y,v),C=me(x.x+v,f,x.z+y),S=Pa(x,x.clone().add(me(.065*v,.104,.017)),C.clone().add(me(-.36*v,.027,-.26*y)),C);i(S,.004,.0021,5,E);for(let Q=0;Q<6;Q++){let R=Q*2.4+E,z=Q>>1,M=.387+.227*z+.037*(Q%2),k=.113+.023*nt(R)-.009*z,D=.052-.011*z+.038*ze(4*R),T=B+(Q%2?1:-1)*(.765+.481*nt(R)+.26*z)+.298*ze(E);s(S(M),T,k,k*(.287+.059*nt(3*R)),D,R)}s(C,B+.132*ze(E),.097+.028*ze(E*8),.03,.016+.027*nt(E),E)}function g(x){for(let{x:E,z:v,seed:f,shoots:y,heads:B,buds:C}of x){a.push(e.mark());let S=me(Yn+E,.541,v),Q=Pa(S,me(S.x,.584,v+.011),me(S.x-.025*ze(f),.617,v),me(S.x+.025*nt(f),.655,v+.026));i(Q,.0061,.0042,5,f);for(let R=0;R<y.length;R++){let z=f+R*.896,M=S.clone().add(me(.043*nt(z*3),0,.048*ze(z)));d(M,y[R],z)}for(let R=0;R<C.length;R++)m([...C[R],5,1.18],Q(.46+R*.16),f+2.35+R);for(let R=0;R<B.length;R++)m(B[R],Q(.52+.148*R),f+.91*R)}for(let E=0;E<8;E++){let v=E*2.48+(x===il?.9:1.8),f=me(Yn-.397+.112*E,.548,.969+.019*ze(v)),y=f.clone().add(me(.026*nt(v),.097+.025*ze(v*23),.051)),B=Pa(f,f.clone().add(me(0,.059,.01)),y.clone().add(me(.021,0,-.03)),y);i(B,.0029,.0023,4,v);for(let C=0;C<5;C++){let S=v+C*2.379;s(B(.641+.089*C),1.57+2.49*nt(S),.096+.022*ze(S),.032,.017+.013*nt(S*3),S,!0)}}a.push(e.mark());let b=x===il?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[E,v,f,y]of b){let B=me(Yn+E,.548,.951),C=me(B.x+.332*f,.623,1.094),S=Pa(B,B.clone().add(me(.014,.151,.061)),C.clone().add(me(-.005,.046,0)),C),Q=me(B.x+f,v,1.104+.021*nt(y)),R=Pa(C,C.clone().add(me(.017,.48*(v-.623),.021)),Q.clone().add(me(.035*ze(y),.031,.013)),Q);i(S,.003,.0026,6,y),i(R,.0026,.0013,6,y);for(let M=0;M<3;M++){let k=y+2.4*M;s(S(.31+.189*M),1.57+ze(k),.094+.019*ze(k),.033,.006+.026*nt(k),k)}let z=Math.ceil((.66-v)*29);for(let M=0;M<=z;M++){let k=M/z,D=R(k),T=y+3.71*M,H=(.054+.014*nt(T))*(1-.32*k),L=M===z?.21*ze(T):(M%2?1:-1)*(.794+.35*ze(T)),_=-.143+.63*nt(T*3);e.grid(5,4,(F,P)=>{let N=2*F-1,G=N*.413*H*ze(Eo*(.005+.99*P))**.66*(1.36-.767*P),O=H*P-.29*ac(G),V=me(D.x+ze(L)*O+nt(L)*G,D.y-nt(L)*O+ze(L)*G,D.z+.28*H*ze(Eo*P)+.24*ac(G)+_*G+.25*O),q=M>=z-2?10795347:nt(T)>.49?7442767:6133577;A(V,c(1654311,q,.36+.63*P),.834-.197*N+.127*ze(T*7),N,P,42,T)},[4,3])}}H1(e,A,c)}g(il),h=5.838-Yn,u=.043,g(Dg);let p=e.finish("Kitchen wildflowers"),I=p.geometry,w=new Int8Array(4*I.attributes.position.count);w.set(n,a[1].vertex*4);for(let x=0;x<t.length;x+=5)w.set([Math.round(127*t[x+1]),Math.round(127*Math.min(1,t[x+2])),t[x+3],Math.round(125*ze(t[x+4]*19.3))],t[x]*4);return I.setAttribute("floret",new GA(w,4,!0)),zg(p,a,e.mark()),p}function zg(e,t,n){let o=e.geometry,r=o.attributes.position,a=me(0,0,0),c=new Ye,l=new lo;for(let E=0;E<t.length;E++){let v=t[E],f=(t[E+1]??n).vertex;v.box=new lt;for(let y=v.vertex;y<f;y++)v.box.expandByPoint(a.fromBufferAttribute(r,y));v.box.expandByScalar(.195),v.wide=v.box.clone().expandByScalar(.15)}let h=null;e.onBeforeShadow=()=>{let E=e.userData.lod;E.near===o.index&&!o.drawRange.start&&o.drawRange.count===1/0&&(h=o.index,o.setIndex(E.far))},e.onAfterShadow=()=>{h&&o.setIndex(h),h=null};let{near:u,far:A}=e.userData.lod,i=t[1].near-t[1].far,s=new Be(new u.array.constructor(A.count+i),1);s.array.set(u.array.subarray(0,t[1].near)),s.array.set(A.array.subarray(t[1].far),t[1].near);for(let E of[...t,n])E.mixed=E.far?E.far+i:0;let m=me(Yn,.705,.924),d=me(5.838,.662,.924),g=me(0,0,0),p=!1,I=!1,w=null,x=me(4.666,1.216,-8.097),b=(E,v)=>a.copy(E).applyMatrix4(e.matrixWorld).distanceToSquared(g)>v*v;e.onBeforeRender=(E,v,f)=>{if(o.drawRange.start||o.drawRange.count!==1/0||f.isArrayCamera||o.index!==u&&o.index!==A)return;let y=o.index===u?"near":"far";g.setFromMatrixPosition(f.matrixWorld),y==="near"&&b(m,6)&&b(d,6)&&(y=b(x,6)?"far":"mixed",o.setIndex(y==="far"?A:s),I=!0),c.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse).multiply(e.matrixWorld),l.setFromProjectionMatrix(c);let B=0,C=t.length;w||=Os(new Ye);let S=w.from(a.copy(g).applyMatrix4(c.copy(e.matrixWorld).invert())),Q=z=>!l.intersectsBox(z.box)||S&&w.self.hides(z.wide);for(;B<C&&Q(t[B]);)B++;for(;C>B+1&&Q(t[C-1]);)C--;if(!B&&C===t.length)return;let R=(t[B]??n)[y];o.setDrawRange(R,(t[C]??n)[y]-R),p=!0},e.onAfterRender=()=>{I&&o.setIndex(u),I=!1,p&&o.setDrawRange(0,1/0),p=!1}}function P1(e){e.uniforms.uGardenBrush=fo(),e.uniforms.uTimber=$o(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=Mn+Zo+`varying vec4 vFloret;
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
    }`)}var{sin:Ve,cos:Lt,abs:_g,PI:br}=Math,Us={x:1.466,y:2.511,z:-8.026,pitch:.36},Lg=[.12,.42,.68,.88,.99,1,.86,.4],Fg=[.1,.42,.74,.93,.97,.78,.46,.02];function W1(e,t,n,o,r,a,c,l,h,u=!1){let A=u?Lg:Fg,i=A.length-1;e.grid(i,4,(s,m,d,g)=>{let p=2*s-1,I=Math.abs(p),w=u?0:.05*Ve(m*23+h)+.04*Ve(m*37+p*2),x=A[g]*(1+w*I),b=m*m*m,E=u?m+b*(.05*I-.075*(1-I)**2+.02*Ve(p*7+h)):m-.03*I*m,v=u?(.52*p*p*x+m*m)*.64+b*(.1*Ve(p*4+h)-.16*I*I)+.06*Ve(h*3)*p:(.3*I*x+m*m)*.64+.1*I*Ve(m*15+h+p*2)*x,f=n.clone().addScaledVector(o,E).addScaledVector(r,p*x).addScaledVector(a,v);t(e.point(f,sc(c,l,m),(u?.98+.05*p:1.04-.09*p-.05*I)*(.78+.3*m)),p,m,u?85:42,h)},[4,u?5:4])}var Hg=new st,Ng=new st,sc=(e,t,n)=>Hg.set(e).lerp(Ng.set(t),Math.min(1,n*1.55)),G1=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function Pg(e,t,n,o,r,a,c,l,h,u){e.grid(G1.length-1,2,(A,i,s,m)=>{let[d,g]=G1[m],p=2*A-1,I=s===1?Math.max(0,d):d,w=.2*Ve(br*Math.max(0,d))-.17*d*d,x=n.clone().addScaledVector(r,c*I).addScaledVector(o,c*g*p).addScaledVector(a,c*(w-.24*g*Math.abs(p)));t(e.point(x,sc(l,h,.18+.62*g*Math.abs(p)+.3*Math.max(0,d)),(s===1?1.26:.88+.14*p)*(.86+.12*Lt(u*5))),p,Math.max(0,d),42,u)},[2,3])}function Gg(e,t,n,o,r,a,c,l=5){let h=o.clone().normalize(),u=me(0,1,0).cross(h).normalize(),A=h.clone().cross(u);for(let s=0;s<l;s++){let m=St*s/l+c,d=r*(l===5?.54:.31),g=u.clone().multiplyScalar(Lt(m)).addScaledVector(A,Ve(m)).multiplyScalar(r*(1+.13*Ve(s*13+c))),p=A.clone().multiplyScalar(Lt(m)*d).addScaledVector(u,-Ve(m)*d);W1(e,t,n,g,p,h.clone().multiplyScalar(r*(.39+.26*Lt(5*s+c))),...a,c+s*2.4,!0)}let i=(s,m,d)=>n.clone().addScaledVector(h,r*m).addScaledVector(u,r*d*Lt(s)).addScaledVector(A,r*d*Ve(s));e.grid(3,8,(s,m)=>{let d=s*St;t(e.point(i(d,.02+.17*Ve(br*.5*m),.19*Lt(br*.5*m)),sc(10115614,15905340,m),.78+.36*m+.1*Ve(d)),2*s-1,m,127,c)},[2,3]);for(let s=0;s<11;s++){let m=s*St/11+c,d=.17+.05*Ve(s*7),g=.27+.04*Lt(s*5+c),p=e.point(i(m,d-.03,g-.045),14257954,.9),I=e.point(i(m-.13,d+.02,g),16764764,1),w=e.point(i(m+.13,d+.02,g),15773754,1),x=e.point(i(m,d+.05,g+.045),16770442,1.1);e.face(p,I,w,x,!1)}}function O1(){let e=Da({lod:!0}),t=[],n=(c,l,h,u,A)=>t.push(c,l,h,u,A),o=[14268539,16773589],r=[12546915,15314325],a=1.09;e.grid(3,24,(c,l)=>{n(e.point(me(3.71+1.91*c,a+.007*Ve(br*l)+.0035*Ve(41*c+4*l)+.003*Lt(29*l+23*c),-8.178+.332*l),sc(4140828,5915949,l),.62+.17*Ve(31*c+6*l)),2*c-1,l,-85,0)},[3,3]);for(let[c,l,h,u,A]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let i=me(c,1.137,-8.051+.034*Ve(u)),s=me(c,a-.004,i.z);for(let m=0;m<18;m++){let d=u+m*2.4,g=.095+.07*(.5+.5*Ve(m*4+u)),p=me(g*Ve(d)+h*.5,l*(.48+.48*Lt(m*3.7))+.055,g*Lt(d)-.042),I=i.clone().addScaledVector(p,.31);e.tube(s,I,.0038,.0024,6844732,4,!1);let w=.029+.012*(.5+.5*Ve(m*2.3+u));W1(e,n,I,p,me(w*Lt(d),.012*Ve(m),-w*Ve(d)),me(.002,-.105,-.029),m%3?4807993:4875079,m%3?9281112:9218677,d)}for(let m of A){let d=i.clone().add(me(h*.36+.055*Lt(m),.141,-.06+.033*Ve(m))),g=d.clone().add(me(.073*Ve(m)+h,l+.053*Lt(4*m),-.084+.063*Lt(m)));e.tube(s,d,.004,.003,7963731,5,!1),e.tube(d,g,.003,.002,9543773,5,!1),s1(e,d,m,.017,.054,.083,5598023,10200425,.019);let p=u===3||u===5||u===7||u===15;Gg(e,n,g,me(.72*Ve(m),.61+.44*Ve(3*m),-.87),.037+.011*Lt(7*m),p?r:o,m,p?5:8)}}for(let[c,l,h,u]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let A=s=>me(c+h*s+.024*Ve(s*6+c*4),1.205+.035*Ve(br*Math.min(1,s*5))-l*s,-8.185-.095*Math.min(1,s*5)-.012*Ve(s*7+c*9)),i=A(0);e.tube(me(c-.01,a-.004,-8.115),i,.0036,.0034,7039551,4,!1);for(let s=1;s<=u;s++){let m=s/u,d=A(m),g=s*2.4+c*31,p=s%2?1:-1;e.tube(i,d,.0034-.0016*m,.0032-.0018*m,7039551,4,!1);let I=(.066-.026*m)*(1+.16*Ve(g)),w=p*(.62+.34*Ve(g*1.7))*(1-.45*(s===u)),x=me(Lt(w),-Ve(w),.16*Ve(g*2.3)).normalize(),b=me(.25*p*Lt(g),.34+.16*Ve(g*3),-1).normalize(),E=b.clone().cross(x).normalize();E.y>0&&E.negate();let v=d.clone().addScaledVector(x,p*(.026-.012*m)).add(me(0,.006,-.012-.006*Ve(g)));Pg(e,n,v,x,E,b,I,m>.8?6586943:s%2?2902581:4088640,m>.8?11846760:s%2?6061385:9415004,g),i=d}}return N1(e,t)}var cl={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function U1(){let e=Da({lod:!0}),t=5260085,n=8743241;function o(A,i,s,m,d,g,p,I=0){let w=[];for(let b of[-1,1])for(let E of[-1,1])for(let v of[-1,1]){let f=E*d*.5,y=v*g*.5;w.push(me(A+b*m*.5,i+f*Lt(I)-y*Ve(I),s+y*Lt(I)+f*Ve(I)))}function x(b,E,v,f,y){let B=e.point(w[b],p,y),C=e.point(w[E],p,y);e.face(B,C,e.point(w[v],p,y),e.point(w[f],p,y))}x(0,2,4,6,1),x(1,5,3,7,.68),x(0,1,2,3,.61),x(4,6,5,7,.84),x(2,3,6,7,1.23),x(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let A of[4.6655,-1.6345])for(let i of[-1,1]){let s=A+i*.857,m=2.815+.011*Ve(6*s);for(let d=0;d<5;d++){let g=d*13+s,p=s+(d-2)*.099,I=m+.009*Lt(g*4),w=1.277+.012*Ve(g*7);o(p,I+w*.5,-7.854,.097,w,.061,r[(d+(i===1?2:0))%5]);for(let x=0;x<7;x++){let b=p+.043*Ve(7*x+g),E=I+(x%2?1.276:0),v=(x%2?-1:1)*(.062+.057*Ve(3*x+g)),f=-7.8856,y=e.point(me(b-.008,E,f),11442037),B=e.point(me(b+.006,E,f),11836280);e.face(y,B,e.point(me(b+.003,E+v,f),9011560))}}for(let d of[.19,1.071]){let g=m+d;o(s,g,-7.901,.5,.079,.039,7633766),o(s,g+.038,-7.926,.5,.009,.009,10921346),o(s-i*.117,g,-7.926,.31,.028,.011,t),e.tube(me(s-i*.267,g-.038,-7.92),me(s-i*.267,g+.038,-7.92),.014,.014,t,7);for(let p of[0,.19])e.blob(s-i*p,g,-7.935,.01,.01,.005,10059869,0,4)}}let a=Us.x;for(let A of[-1,1]){let i=a+.643*A;o(i,2.33,-7.837,.063,.394,.081,6902584),o(i,2.449,-8.046,.058,.062,.47,8020550,-Us.pitch),o(i,2.321,-8.036,.064,.063,.428,n,.56)}for(let A=0;A<10;A++){let i=a+(A-4.5)*.165,s=.011*Lt(A*1.35)-.016*Ve(A*br/9);o(i,Us.y+s*.4,Us.z,.163,.044,.598+.016*Ve(A*3),[8744275,9599835,9008734][A%3],-Us.pitch)}o(a,2.373,-8.289,1.683,.079,.054,7757896),o(a,2.417,-8.302,1.695,.019,.058,10127725);for(let A of cl.x){o(A,.706,-7.806,.062,.3,.052,6046258),o(A,.836,-7.964,.056,.04,.3,6703670);let i=7,s=.021,m=[];for(let d=0;d<=i;d++){let g=d/i*br/2,p=.232,I=.594+p*Ve(g),w=-7.826-.25*(1-Lt(g)),x=me(0,.25*Ve(g),p*Lt(g)).normalize(),b=.019+.007*_g(2*d/i-1);m.push([-1,1].map(E=>[-1,1].map(v=>me(A+v*s,I+E*b*x.y,w+E*b*x.z))))}for(let d=0;d<i;d++){let[g,p]=[m[d],m[d+1]],I=6440757,w=.62+.4*d/i,x=(b,E,v,f,y)=>e.face(e.point(b,I,y),e.point(E,I,y),e.point(v,I,y),e.point(f,I,y));x(g[0][0],g[0][1],p[0][0],p[0][1],1.25-w*.5),x(g[1][1],g[1][0],p[1][1],p[1][0],w),x(g[0][1],g[1][1],p[0][1],p[1][1],.88),x(g[1][0],g[0][0],p[1][0],p[0][0],.88)}}let c=2.377,l=-8.098,h={x:c,z:l,plate:e.mark().vertex};o(c,2.027,-7.824,.105,.239,.064,t),h.arm=e.mark().vertex,o(c,2.082,-7.962,.032,.034,.341,t),e.tube(me(c,2.08,l),me(c,1.961,l),.012,.012,t),h.hood=e.mark().vertex,e.tube(me(c,1.89,l),me(c,1.993,l),.167,.029,6969410,8),h.glass=e.mark().vertex,e.tube(me(c,1.626,l),me(c,1.895,l),.096,.126,14797206,8),h.cage=e.mark().vertex;for(let A=0;A<8;A++){let i=A*br/4;e.tube(me(c+.096*Lt(i),1.627,l+.096*Ve(i)),me(c+.126*Lt(i),1.89,l+.126*Ve(i)),.009,.009,t,5)}h.foot=e.mark().vertex,e.tube(me(c,1.581,l),me(c,1.645,l),.048,.119,t,8),h.end=e.mark().vertex;let u=e.finish("Weathered shutters, rain board and lantern");return u.material.userData.lantern=h,u}var ic=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],q1=[3.215,3.375],Wg=.112;var Rn=e=>e.toFixed(4),V1=({foot:e,lean:t})=>`vec2(${Rn(e[0])}, ${Rn(e[2])}) + vec2(${Rn(t[0])}, ${Rn(t[1])}) * (p.y - ${Rn(e[1])})`,K1=`
float wRound(vec2 p, float n) { vec2 i = floor(p), u = p - i; u = u * u * (3. - 2. * u); float a = mod(i.x, n), b = mod(i.x + 1., n); return mix(mix(wHash(vec2(a, i.y)), wHash(vec2(b, i.y)), u.x), mix(wHash(vec2(a, i.y + 1.)), wHash(vec2(b, i.y + 1.)), u.x), u.y); }
vec3 linePosts(vec3 c, vec3 calm, vec3 p, float near) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${V1(ic[1])} : ${V1(ic[0])}); float r = length(d), up = p.y - (second > .5 ? ${Rn(ic[1].ground)} : ${Rn(ic[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${Rn(Wg)} || p.y > 3.62) return c;
  float round_ = turn + .5, inLash = step(${Rn(q1[0])}, p.y) * step(p.y, ${Rn(q1[1])}) * smoothstep(.081, .085, r);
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
`;var cc=1e-4,jn=48;function Y1(e,t,n=[]){let o=new Int16Array(e*4);for(let c=0;c<e;c++)o[c*4+3]=1;let r=new Int8Array(e).fill(-1),a=new Uint32Array(e);return t.forEach(({ids:c},l)=>c.forEach((h,u)=>{r[h]=l,a[h]=u})),t.forEach(({ids:c,at:l},h)=>{let u=c.map(l),A=0,i=0;for(let[v,f]of u)A=Math.max(A,v),i=Math.max(i,f);let s=new Float32Array(jn).fill(-1),m=new Float32Array(jn).fill(9),d=new Float32Array(jn).fill(-9),g=(v,f)=>Math.min(jn-1,Math.max(0,Math.floor(v/f*jn))),p=(v,f)=>{let y=g(v,A),B=g(f,i);s[y]=Math.max(s[y],f),m[B]=Math.min(m[B],v),d[B]=Math.max(d[B],v)};for(let[v,f]of u)p(v,f);for(let v=0;v<n.length;v++){let f=n[v],y=n[v%3===2?v-2:v+1];if(f>y||r[f]!==h||r[y]!==h)continue;let[B,C]=u[a[f]],[S,Q]=u[a[y]],R=Math.ceil(2*jn*Math.max(Math.abs(S-B)/A,Math.abs(Q-C)/i));for(let z=1;z<R;z++)p(B+(S-B)*z/R,C+(Q-C)*z/R)}let I=v=>v.map((f,y)=>{let B=[v[y-1],f,v[y+1]].filter(C=>C!==void 0&&Math.abs(C-f)<.03);return B.reduce((C,S)=>C+S,0)/B.length}),w=I(s),x=I(m),b=I(d),E=(v,f,y)=>{let B=Math.min(jn-1,Math.max(0,f/y*jn-.5)),C=Math.floor(B),S=Math.min(jn-1,C+1);return Math.abs(v[C]-v[S])>.05?v[g(f,y)]:v[C]+(v[S]-v[C])*(B-C)};u.forEach(([v,f],y)=>{let B=Math.max(0,Math.min(E(w,v,A)-f,v-E(x,f,i),E(b,f,i)-v)),C=c[y]*4;o[C]=v/cc,o[C+1]=f/cc,o[C+2]=B/cc,o[C+3]=h+2})}),o}var Og=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${K1}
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
`;function j1(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,r)=>{t?.call(e,o,r),o.vertexShader=`attribute vec4 aCloth; attribute vec4 aDye; varying highp vec4 vCloth; varying vec4 vDye;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${cc}, aCloth.w); vDye = vec4(aDye.rgb * aDye.rgb, aDye.a);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);`),o.fragmentShader=`varying highp vec4 vCloth; varying vec4 vDye;
`+Og+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(mix(vDye.rgb, diffuseColor.rgb, vDye.a), mix(vDye.rgb, diffuse * texture2D(map, vMapUv, 2.).rgb, vDye.a), vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:Yr,cos:Ga,PI:$1,min:jr,max:Jr,abs:Wa,hypot:ll,asin:Ug,floor:qg}=Math,fl=$1*2,Oa=(e,t,n)=>{let o=jr(1,Jr(0,(n-e)/(t-e)));return o*o*(3-2*o)},to={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},Vg=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],lc=e=>{let t=jr(21.9999,Jr(0,(e+2.75)/.25)),n=qg(t),o=t-n,r=u=>Vg[jr(22,Jr(0,u))],[a,c,l,h]=[r(n-1),r(n),r(n+1),r(n+2)];return c+.5*o*(l-a+o*(2*a-5*c+4*l-h+o*(3*(c-l)+h-a)))},Br=[[.6,.57,.49],[.68,.62,.52]],Al=[[-2.43,.05,.03,[.609,.4,.052],[.6,.375,.048]],[-2.076,-.07,-.02,[.599,.405,.07],[.56,.35,.04]],[-1.765,.04,.05,...Br],[-1.256,-.09,.02,...Br],[-.844,.06,-.04,...Br],[-.378,-.03,.03,...Br],[-.187,.08,.02,...Br],[.529,-.05,-.04,...Br],[.859,.03,.04,[.349,.101,.094],[.539,.169,.141]],[1.162,-.08,-.02,[.389,.111,.109],[.557,.182,.148]],[1.467,.07,.03,...Br],[2.023,.02,-.05,...Br],[2.212,-.06,.03,[.68,.6,.47],[.8,.71,.55]]],Jn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},Kg=(e,t,n)=>{let o=e-to.mid[0],r=n-to.mid[1],a=o*to.along[0]+r*to.along[1];return[a,o*to.across[0]+r*to.across[1]-to.off,t-lc(a)]},fc=(e,t,n)=>[to.mid[0]+e*to.along[0]+(t+to.off)*to.across[0],n+lc(e),to.mid[1]+e*to.along[1]+(t+to.off)*to.across[1]];function Z1(e,t){let n=e.attributes.position,o=n.count,r=new Uint8Array(o),a=new Uint8Array(o*4).fill(255),c=[];for(let l=0;l<o;l++){let[h,u,A]=Kg(n.getX(l),n.getY(l),n.getZ(l));if(Wa(h)>2.6||A<-.2||A>.075||Wa(u)>.11)continue;let i=Al[0];for(let x of Al)Wa(x[0]-h)<Wa(i[0]-h)&&(i=x);let s=Wa(h-i[0]),m=t(l),d=h>2.262||h<-2.475,g=(!m||d)&&ll(u,A)<(d?.024:.0175),p=!m&&s<.034&&A>.004;if(g||p){r[l]=1;let x=jr(1,.0028/Jr(1e-4,ll(u,A))),b=s<(d?.3:.17)?i[0]+Math.sign(h-i[0])*jr(s,.016):h;n.setXYZ(l,...fc(b,u*x,A*x))}else{let x=(1-Oa(.013,.062,s))*(1-Oa(-.08,-.165,A));if(x>0){let b=Jr(-Jn.nip,jr(Jn.nip,u*.16));n.setXYZ(l,...fc(h,u+(b-u)*x,A))}}!m&&s<(Wa(h)>2.45?.07:.3)&&c.push(l);let I=Jr((1-Oa(.03,.046,s))*(1-Oa(-.078,-.112,A)),r[l]?1:1-Oa(.018,.03,ll(u,A)));if(I<=0||s>.3)continue;let w=i[u>0?3:4];for(let x=0;x<3;x++)a[l*4+x]=255*Math.sqrt(w[x]);a[l*4+3]=255*(1-I)}return e.setAttribute("aDye",new Be(a,4,!0)),n.needsUpdate=!0,{strays:c,gone:r,thin:l=>{let h=l.array,u=[];for(let A=0;A<h.length;A+=3)r[h[A]]&&r[h[A+1]]&&r[h[A+2]]||u.push(h[A],h[A+1],h[A+2]);return new Be(new h.constructor(u),1)}}}var J1=0,X1=1,Yg=2,jg=3;function Jg(){let e=Yi(),t=Jn.r,n=c=>{let l=c?14:6;Al.forEach(([A,i,s],m)=>{e.id=m;let d=1+.05*Yr(m*5.1),g=Ga(i),p=Yr(i),I=Ga(s),w=Yr(s);e.shift=([E,v,f])=>{let y=E*g-f*p,B=E*p+f*g;return fc(A+y,v*I-B*w,v*w+B*I+lc(A)-lc(A+y))};let x=Jn.head*d,b=c?[[x,1e-4],[x-6e-4,.004],[x-.0024,.0073],[x-.0054,.0094],[x-.0086,.0098],[x-.0118,.0088],[x-.0142,.007],[x-.0162,.0064],[x-.0184,.0067],[x-.022,.008],[.019,t],[.015,t],[Jn.crotch,t]]:[[x,1e-4],[x-.004,.0088],[x-.01,.0096],[x-.016,.0064],[Jn.crotch,t]];e.net(b.length-1,l,(E,v,f,y)=>{let[B,C]=b[y],S=E*fl;e.put([C*Ga(S),C*Yr(S),B],E,B,J1)}),c&&e.net(3,l,(E,v,f,y)=>{let B=E*fl,C=t+[2e-4,.001,.001,2e-4][y];e.put([C*Ga(B),C*Yr(B),[.0108,.011,.0182,.0184][y]],E,y/3,Yg)});for(let E of[-1,1]){let v=c?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],f=(y,B)=>{let C=Jn.crotch+(Jn.foot*d-Jn.crotch)*y,S=t*(1-.1*y)*(y>.9?Math.sqrt(Jr(.1,1-((y-.9)/.108)**2)):1),Q=.004+.003*Oa(.55,1,y),R=Ug(jr(.94,.003/S)),z=R+($1-2*R)*B;return[S*Ga(z),E*(Q+S*Yr(z)-.003),C]};e.net(v.length-1,c?10:4,(y,B,C,S)=>e.put(f(v[S],y),.5+E*(.05+.4*y),f(v[S],y)[2],J1)),e.net(v.length-1,1,(y,B,C,S)=>e.put(f(v[S],y),y,f(v[S],y)[2],X1)),c&&e.net(1,10,(y,B)=>{let C=f(1,y),S=f(1,.5);e.put(B?[0,(C[1]+S[1])/2,C[2]-8e-4]:C,y,B,X1)})}}),e.shift=A=>A,e.id=20;let h=c?150:40,u=c?9:4;e.net(h,u,(A,i)=>{let s=to.end*(2*i-1),m=A*fl;e.put(fc(s,to.r*Ga(m),to.r*Yr(m)),A,s,jg)})};n(!0);let o=e.index.length;n(!1);let r=e.mesh("","",null,"","").geometry,a=r.index.array;return{geometry:r,near:new Be(a.slice(0,o),1),far:new Be(a.slice(o),1)}}var Xg=`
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
`;function eu(e){let{geometry:t,near:n,far:o}=Jg(),r=new pt({side:ot,fog:!0});t.setIndex(n),t.computeBoundingSphere(),r.name="line-pegs",e(r);let a=r.onBeforeCompile,c=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(h,u)=>{a.call(r,h,u),h.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),h.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+Xg+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>c()+"|line-pegs";let l=new Ee(t,r);return l.name="The line and its pegs",l.castShadow=!0,l.receiveShadow=!1,l.userData.keepPainted=!0,l.userData.lod={near:n,far:o,on:"near"},l}var Ac=.5,Ir=8;function $g(e,t,n){let[o,r,a]=t,c=Array.from({length:Math.ceil((n-r)/Ac)},()=>[]);for(let i=0;i<e.count;i++){let s=e.getY(i);if(s<=r||s>=n)continue;let m=e.getX(i),d=e.getZ(i);Math.hypot(m-o,d-a)<4&&c[Math.floor((s-r)/Ac)]?.push(m,d)}let l=[],h=o,u=a,A=1;return c.forEach((i,s)=>{for(let m=0;m<4;m++){let d=[];for(let I=0;I<i.length;I+=2)Math.hypot(i[I]-h,i[I+1]-u)<A*1.45+.08&&d.push(i[I],i[I+1]);if(d.length<16)return;let g=I=>{let w=d.filter((x,b)=>b%2===I).sort((x,b)=>x-b);return(w[Math.floor(w.length*.03)]+w[Math.floor(w.length*.97)])/2};h=g(0),u=g(1);let p=[];for(let I=0;I<d.length;I+=2)p.push(Math.hypot(d[I]-h,d[I+1]-u));A=p.sort((I,w)=>I-w)[p.length>>1]}l.push([h,r+(s+.5)*Ac,u,A])}),l}function tu(e,t,n){let o=$g(e,t,n);if(o.length<4)return null;let[r,a]=[o[0],o[o.length-1]];o.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),o.push([a[0],a[1]+Ac,a[2],a[3]*.8]);let c=[],l=[];return o.forEach(([h,u,A,i],s)=>{for(let m=0;m<Ir;m++){let d=m/Ir*Math.PI*2;if(c.push(h+i*Math.cos(d),u,A+i*Math.sin(d)),!s)continue;let g=(s-1)*Ir+m,p=(s-1)*Ir+(m+1)%Ir;l.push(g,g+Ir,p,p,g+Ir,p+Ir)}}),nu("Trunk shade",c,l)}function ou({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],r=new Set;for(let{patch:u,binding:A}of e){let{nx:i,ny:s}=u,m=n.length/3,d=new Set;for(let{id:g,keys:p,blend:I}of A)r.add(g),I>.3&&d.add(p[0]);n.push(...u.rest);for(let g=0;g<s-1;g++)for(let p=0;p<i-1;p++){let I=g*i+p;d.has(I)&&o.push(m+I,m+I+i,m+I+1,m+I+1,m+I+i,m+I+i+1)}}let a=t.length/3,c=[[],[]],l=1/0,h=-1/0;for(let u=0;u<a;u++)l=Math.min(l,t[u*3]),h=Math.max(h,t[u*3]);for(let u=0;u<a;u++){let A=t[u*3];!r.has(u)&&(A-l<.16||h-A<.16)&&c[A-l<.16?0:1].push(u)}for(let u of c){if(u.length<8)continue;let A=w=>{let x=u.map(b=>t[b*3+w]).sort((b,E)=>b-E);return[x[Math.floor(x.length*.05)],x[Math.floor(x.length*.95)],x[0],x[x.length-1]]},[i,s]=A(0),[,,m,d]=A(1),[g,p]=A(2),I=n.length/3;for(let w of[m,d])n.push(i,w,g,s,w,g,s,w,p,i,w,p);for(let w=0;w<4;w++){let x=(w+1)%4;o.push(I+w,I+w+4,I+x,I+x,I+w+4,I+x+4)}o.push(I+4,I+7,I+5,I+5,I+7,I+6)}return nu("Laundry shade",n,o)}function nu(e,t,n){let o=new je;o.setAttribute("position",new Pe(t,3)),o.setIndex(n);let r=new Ee(o,new pt({colorWrite:!1,depthWrite:!1,side:ot}));return r.name=e,r.castShadow=!0,r.userData.shadowStatic=!0,r}function ru(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var au=`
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
`;var su=`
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
`;var Ho={};Ho.supported=!0;Ho.ready=Promise.resolve();function Fo(e){if(!e)throw new Error("Assertion failed")}function uc(e){return(e&1)!==0?~(e>>>1):e>>>1}Ho.decodeVertexBuffer=(e,t,n,o,r)=>{Fo(o[0]===160||o[0]===161);let a=o[0]&15,c=Math.min(8192/n&-16,256),l=new Uint8Array(c*n),h=a===0?n:n+n/4,u=o.length-h,A=o.slice(u,u+n),i=a===0?null:o.slice(u+n,u+h),s=1,m=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let g=0;g<t;g+=c){let p=Math.min(t-g,c),I=(p+15&-16)>>>4,w=(I+3&-4)>>>2,x=s;s+=a===0?0:n/4,l.fill(0);for(let b=0;b<n;b++){let E=b*p,v=a===0?0:o[x+(b>>>2)]>>>((b&3)<<1)&3;if(v===2)continue;if(v===3){l.set(o.subarray(s,s+p),E),s+=p;continue}let f=s;s+=w;for(let y=0;y<I;y++){let B=o[f+(y>>>2)]>>>((y&3)<<1)&3,C=m[a===0?0:v+1][B],S=E+(y<<4);if(C!==0)if(C===1){let Q=s;s+=2;for(let R=0;R<16;R++){let z=R&7,M=o[Q+(R>>>3)]>>>z&1;M===1&&(M=o[s++]),l[S+R]=M}}else if(C===2){let Q=s;s+=4;for(let R=0;R<16;R++){let z=6-((R&3)<<1),M=o[Q+(R>>>2)]>>>z&3;M===3&&(M=o[s++]),l[S+R]=M}}else if(C===4){let Q=s;s+=8;for(let R=0;R<16;R++){let z=4-((R&1)<<2),M=o[Q+(R>>>1)]>>>z&15;M===15&&(M=o[s++]),l[S+R]=M}}else l.set(o.subarray(s,s+16),S),s+=16}}for(let b=0;b<p;b++){let E=g+b;for(let v=0;v<n;v+=4){let f=a===0?0:i[v>>>2]&3;if(Fo(f!==3),f===0)for(let y=v;y<v+4;y++){let B=uc(l[y*p+b]),C=A[y]+B&255,S=E*n+y;e[S]=A[y]=C}else if(f===1)for(let y=v;y<v+4;y+=2){let B=uc(l[y*p+b]+(l[(y+1)*p+b]<<8)),C=A[y]+(A[y+1]<<8);C=C+B&65535;let S=E*n+y;e[S]=A[y]=C&255,e[S+1]=A[y+1]=C>>>8}else if(f===2){let y=v,B=l[y*p+b]+(l[(y+1)*p+b]<<8)+(l[(y+2)*p+b]<<16)+(l[(y+3)*p+b]<<24),C=A[y]+(A[y+1]<<8)+(A[y+2]<<16)+(A[y+3]<<24),S=i[v>>>2]>>>4;C=C^(B>>>S|B<<32-S);let Q=E*n+y;e[Q]=A[y]=C&255,e[Q+1]=A[y+1]=C>>>8&255,e[Q+2]=A[y+2]=C>>>16&255,e[Q+3]=A[y+3]=C>>>24}}}}let d=Math.max(h,a===0?32:24);if(Fo(s==o.length-d),r==="OCTAHEDRAL"){Fo(n===4||n===8);let g=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer),p=n===4?127:32767;for(let I=0;I<4*t;I+=4){let w=g[I+0],x=g[I+1],b=g[I+2];w/=b,x/=b;let E=1-Math.abs(w)-Math.abs(x),v=Math.max(-E,0);w-=w>=0?v:-v,x-=x>=0?v:-v;let f=p/Math.hypot(w,x,E);g[I+0]=Math.round(w*f),g[I+1]=Math.round(x*f),g[I+2]=Math.round(E*f)}}else if(r==="QUATERNION"){Fo(n===8);let g=new Int16Array(e.buffer);for(let p=0;p<4*t;p+=4){let I=g[p+3],w=I&3,x=Math.SQRT1_2/(I|3),b=g[p+0]*x,E=g[p+1]*x,v=g[p+2]*x,f=Math.sqrt(Math.max(0,1-b**2-E**2-v**2));g[p+(w+1)%4]=Math.round(b*32767),g[p+(w+2)%4]=Math.round(E*32767),g[p+(w+3)%4]=Math.round(v*32767),g[p+(w+0)%4]=Math.round(f*32767)}}else if(r==="EXPONENTIAL"){Fo((n&3)===0);let g=new Int32Array(e.buffer),p=new Float32Array(e.buffer);for(let I=0;I<n*t/4;I++){let w=g[I],x=w>>24,b=w<<8>>8;p[I]=2**x*b}}else if(r==="COLOR"){Fo(n===4||n===8);let g=(1<<n*2)-1,p=n===4?new Uint8Array(e.buffer):new Uint16Array(e.buffer,0,t*4),I=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer,0,t*4);for(let w=0;w<t*4;w+=4){let x=p[w+0],b=I[w+1],E=I[w+2],v=p[w+3],y=(1<<31-Math.clz32(v)+1)-1,B=x+b-E,C=x+E,S=x-b-E,Q=v&y>>1;Q=Q<<1|Q&1;let R=g/y;p[w+0]=Math.round(B*R),p[w+1]=Math.round(C*R),p[w+2]=Math.round(S*R),p[w+3]=Math.round(Q*R)}}};function Vt(e,t){for(let n=e.length-1;n>0;n--)e[n]=e[n-1];e[0]=t}Ho.decodeIndexBuffer=(e,t,n,o)=>{Fo(o[0]===225),Fo(t%3===0),Fo(n===2||n===4);let r;n===2?r=new Uint16Array(e.buffer):r=new Uint32Array(e.buffer);let a=t/3,c=1,l=c+a,h=o.length-16;function u(){let p=0;for(let I=0;;I+=7){let w=o[l++];if(p|=(w&127)<<I,w<128)return p}}let A=0,i=0,s=new Uint32Array(32),m=new Uint32Array(16);function d(p){return i+=uc(p)}let g=0;for(let p=0;p<a;p++){let I=o[c++],w=I>>>4,x=I&15;if(w<15){let b=s[(w<<1)+0],E=s[(w<<1)+1],v=-1;if(x===0)v=A++,Vt(m,v);else if(x<13)v=m[x];else if(x===13)v=--i,Vt(m,v);else if(x===14)v=++i,Vt(m,v);else if(x===15){let f=u();v=d(f),Vt(m,v)}Vt(s,E),Vt(s,v),Vt(s,v),Vt(s,b),r[g++]=b,r[g++]=E,r[g++]=v}else{let b=-1,E=-1,v=-1;if(x<14){let f=o[h+x],y=f>>>4,B=f&15;b=A++,y===0?E=A++:E=m[y-1],B===0?v=A++:v=m[B-1],Vt(m,b),y===0&&Vt(m,E),B===0&&Vt(m,v)}else{let f=o[l++];f===0&&(A=0);let y=f>>>4,B=f&15;x===14?b=A++:b=d(u()),y===0?E=A++:y===15?E=d(u()):E=m[y-1],B===0?v=A++:B===15?v=d(u()):v=m[B-1],Vt(m,b),(y===0||y===15)&&Vt(m,E),(B===0||B===15)&&Vt(m,v)}Vt(s,b),Vt(s,E),Vt(s,E),Vt(s,v),Vt(s,v),Vt(s,b),r[g++]=b,r[g++]=E,r[g++]=v}}};Ho.decodeIndexSequence=(e,t,n,o)=>{Fo(o[0]===209),Fo(n===2||n===4);let r;n===2?r=new Uint16Array(e.buffer):r=new Uint32Array(e.buffer);let a=1;function c(){let h=0;for(let u=0;;u+=7){let A=o[a++];if(h|=(A&127)<<u,A<128)return h}}let l=new Uint32Array(2);for(let h=0;h<t;h++){let u=c(),A=u&1,i=uc(u>>>1);r[h]=l[A]+=i}};Ho.decodeGltfBuffer=(e,t,n,o,r,a)=>{let c={ATTRIBUTES:Ho.decodeVertexBuffer,TRIANGLES:Ho.decodeIndexBuffer,INDICES:Ho.decodeIndexSequence};Fo(c[r]!==void 0),c[r](e,t,n,o,a)};Ho.decodeGltfBufferAsync=(e,t,n,o,r)=>{let a=new Uint8Array(e*t);return Ho.decodeGltfBuffer(a,e,t,n,o,r),Promise.resolve(a)};function iu(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!Zg(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function Zg(e,t){return t.every((n,o)=>{let r=t[(o+1)%t.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=-1e-7})}var cu=`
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
`;var dc=`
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
`;var qs={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var t3=1.5,lu=[378,137],fu=[.85,.15],o3=2.35,n3=[31,47,71],hc=e=>e.toFixed(5),r3="float skyRate(float v){ float r = "+hc(qs.rateStops[0][1])+`;
`+qs.rateStops.slice(1).map(([e,t],n)=>{let[o]=qs.rateStops[n];return` r = mix(r, ${hc(t)}, clamp((v - ${hc(o)}) / ${hc(e-o)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,ul=`uniform float uSkyShift, uSkyNear;
`+r3+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,dl=`vec3 skyJoin(vec3 c, vec2 p){
  float u = fract(p.x), v = p.y;
  float left = (1. - smoothstep(.394, .420, u)) * smoothstep(.29, .40, u) * smoothstep(.36, .42, v) * mix(.6, 1., smoothstep(.48, .57, v)) * (1. - smoothstep(.61, .72, v));
  float right = smoothstep(.630, .654, u) * (1. - smoothstep(.65, .76, u)) * smoothstep(.30, .525, v) * clamp((.655 - v) / .11, 0., 1.);
  float air = smoothstep(.05, .25, c.b - c.r);
  return c * (1. - air * (left * vec3(.10, .19, .21) + right * vec3(.48, .33, .25)));
}
`,mc=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],Au=e=>`vec3(${[e>>16,e>>8&255,e&255].map(t=>t.toFixed(1)).join(",")})`,a3=`uniform sampler2D uAirTile; uniform float uAirDrift; uniform vec3 uVisibleSun; varying vec3 vDomeDirection;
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
`,s3=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${Au(mc[0][1])};
  ${mc.slice(1).map(([e,t],n)=>`c = mix(c, ${Au(t)}, clamp((t - ${mc[n][0].toFixed(2)}) / ${(e-mc[n][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`,pc=[.16,.72];function uu({scene:e,build:t,phone:n=!1,halve:o,visibleSun:r,visibleSunOn:a,billow:c=!0,still:l=!1}){let h=new Ee(new ka(2900,48,32),new pt({side:q0,fog:!1,depthWrite:!1}));h.material.defines={USE_UV:""};let u={value:0};h.material.onBeforeCompile=T=>{T.uniforms.uAirTile=Qn.air,T.uniforms.uAirDrift=u,T.uniforms.uVisibleSun=r,T.vertexShader=`varying vec3 vDomeDirection;
`+T.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),T.fragmentShader=a3+s3+T.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);`)},h.material.customProgramCacheKey=()=>"sky-dome",h.renderOrder=2,e.add(h);let A=new Ps().load((n?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+t,T=>{o&&!n&&o(T),y.visible=!0});n&&(A.userData.halved=!0),A.colorSpace=go,A.wrapS=Ls;let i={value:0},s={value:0},m={value:new X},d=null;c&&(d=new Ps().load("./sky_billow.png?v="+t),d.wrapS=Ls,d.wrapT=Ia,d.minFilter=$t,d.generateMipmaps=!1);let g=2500,p=Math.tan(28.74*Math.PI/180),I=Math.tan(-12.196*Math.PI/180),w=g*.747*(p-I),x=T=>new pt({map:A,side:q0,fog:!1,depthWrite:!1,transparent:T}),b=x(!0),E=x(!1);b.onBeforeCompile=E.onBeforeCompile=T=>{T.uniforms.uVisibleSun=r,T.uniforms.uVisibleSunOn=a,T.uniforms.uSkyShift=i,T.uniforms.uSkyNear=s,d&&(T.uniforms.uSkyBillow=m,T.uniforms.uSkyBillowMap={value:d}),T.vertexShader=`varying vec3 vSkyDirection;
`+T.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),T.fragmentShader=dc+`varying vec3 vSkyDirection;
`+ul+dl+(d?`#define SKY_BILLOW
uniform vec3 uSkyBillow; uniform sampler2D uSkyBillowMap;
`:"")+T.fragmentShader,T.fragmentShader=T.fragmentShader.replace("#include <map_fragment>",`{ float hv = 0.717; float v = vMapUv.y;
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
         diffuseColor *= sampledDiffuseColor; }`),T.fragmentShader=T.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
       diffuseColor.a *= 1.0 - smoothstep(${pc[1]}, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, ${pc[0].toFixed(2)}, vMapUv.y);   // bottom seam too`)};let v=new Ee(new Xo(g,g,w,96,3,!0),b),f=v.geometry,y=new Ee(f.clone(),E);for(let T of[f,y.geometry]){let{position:H,uv:L}=T.attributes,_=97,F=[];[pc[1],pc[0]].forEach((P,N)=>{for(let G=(N+1)*_;G<(N+2)*_;G++)H.setY(G,(P-.5)*w),L.setY(G,P)});for(let P of T===f?[0,2]:[1])for(let N=0;N<_-1;N++){let G=P*_+N,O=G+_;F.push(G,O,G+1,O,O+1,G+1)}T.setIndex(F)}y.renderOrder=3,y.visible=!!A.version,v.add(y),v.position.y=g*.747*I+w/2,v.renderOrder=-2,v.onBeforeRender=y.onBeforeRender=(T,H,L)=>{let _=L.matrixWorld.elements;s.value=1-Tt.smoothstep(Math.hypot(_[12]-14,_[14]),45,100)},e.add(v);let B=h.geometry.index.array,C=h.geometry.parameters.widthSegments*6,S=13.5*C,Q=B.slice(S,S+2*C);B.copyWithin(S,S+2*C),B.set(Q.subarray(C),B.length-2*C),B.set(Q.subarray(0,C),B.length-C),h.material.onBeforeRender=(T,H,L,_)=>{let F=L.matrixWorld.elements,P=0;if(A.version&&v.visible&&b.visible&&b.opacity===1&&v.layers.test(L.layers)&&L.isPerspectiveCamera&&L.near<5&&F[12]**2+F[14]**2<1e6&&F[13]>-100&&F[13]<500){let N=L.projectionMatrix.elements;P=F[13]<0||N[2]||N[6]?1:2}_.setDrawRange(0,_.index.count-C*P)};let R=0,z=Math.PI*2,M=o3*qs.billowPeak/Math.sqrt(1.5);function k(T){R=T;let H=fu[0]*Math.sin(z*R/lu[0])+fu[1]*Math.sin(z*R/lu[1]);i.value=t3/360*H,u.value=R/9e3,m.value.set(...n3.map(L=>M*Math.sin(z*R/L)))}function D(T){l||k(R+T)}return{panoTex:A,billowTex:d,dome:h,band:v,mid:y,shift:i,near:s,update:D,setTime:k,get t(){return R}}}var Xn=.02,Ua=9.8,du=new X(.84,.24,.485).normalize(),i3=`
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
  }`,c3=`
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
  }`,hu=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,l3=`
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
  }`,f3=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying float vV;
  ${hu}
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
  }`,A3=`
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
  }`,u3=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,d3=`
  uniform float uAge, uOpacity; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,h3=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,m3=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${hu}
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
  }`;function mu({scene:e,camera:t,rand:n=Math.random}){let o=($,ee)=>$+(ee-$)*n(),r=0,a=[0,1,2].map(()=>{let $={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uMap:{value:null},uSun:{value:du},uSea:{value:Xn},uWet:{value:1}},ee=new Ee(new je,new gt({uniforms:$,vertexShader:i3,fragmentShader:c3,side:ot,fog:!1}));return ee.visible=!1,ee.frustumCulled=!1,e.add(ee),{mesh:ee,u:$,leap:null}}),c=a[0].mesh,l=!1;function h($){$.material.map&&($.material.map.colorSpace=go);for(let ee of a)ee.mesh.geometry=$.geometry,ee.u.uMap.value=$.material.map;l=!0}let u=new Xo(1,1,1,48,8,!0),A=Array.from({length:6},()=>{let $={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:du},uC:{value:new X}},ee=new Ee(u,new gt({uniforms:$,vertexShader:l3,fragmentShader:f3,transparent:!0,depthWrite:!1,side:ot,fog:!1}));return ee.visible=!1,ee.frustumCulled=!1,e.add(ee),{mesh:ee,u:$,t0:-1e9,life:1}}),i=new Vi(.5,40).rotateX(-Math.PI/2),s=Array.from({length:6},()=>{let $={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new X}},ee=new Ee(i,new gt({uniforms:$,vertexShader:h3,fragmentShader:m3,transparent:!0,depthWrite:!1,fog:!1}));return ee.visible=!1,ee.frustumCulled=!1,ee.renderOrder=-1,e.add(ee),{mesh:ee,u:$,t0:-1e9,life:1,r:.5}}),m=new Lo(1,1),d=Array.from({length:8},()=>{let $={uAge:{value:0},uOpacity:{value:.2}},ee=new Ee(m,new gt({uniforms:$,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:d3,transparent:!0,depthWrite:!1,fog:!1}));return ee.visible=!1,ee.frustumCulled=!1,e.add(ee),{mesh:ee,u:$,t0:-1e9,life:1.3,p:new X,size:.4}}),g=160,p=new je,I=new Float32Array(g*12),w=[];for(let $=0;$<g;$++){I.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],$*12);let ee=$*4;w.push(ee,ee+1,ee+2,ee,ee+2,ee+3)}p.setAttribute("position",new Be(I,3)),p.setIndex(w),p.userData.dynamic=!0;let x=new Be(new Float32Array(g*12),3),b=new Be(new Float32Array(g*12),3),E=new Be(new Float32Array(g*4).fill(-1e9),1),v=new Be(new Float32Array(g*4),1);p.setAttribute("aP0",x),p.setAttribute("aV0",b),p.setAttribute("aT0",E),p.setAttribute("aSize",v);let f={uT:{value:0},uPx:{value:.001},uSea:{value:Xn}},y=new Ee(p,new gt({uniforms:f,vertexShader:A3,fragmentShader:u3,transparent:!0,depthWrite:!1,side:ot,fog:!1}));y.frustumCulled=!1,y.visible=!1,e.add(y);let B=0,C=-1;function S($,ee,Z,ie=r){let ce=B;B=(B+1)%g;for(let re=ce*4;re<ce*4+4;re++)x.setXYZ(re,$.x,$.y,$.z),b.setXYZ(re,ee.x,ee.y,ee.z),E.setX(re,ie),v.setX(re,Z);x.needsUpdate=b.needsUpdate=E.needsUpdate=v.needsUpdate=!0,C=Math.max(C,ie+1.7)}let Q=null,R=0,z=[-1e9,-1e9,-1e9,-1e9];function M($){Q=$}let k=$=>$.reduce((ee,Z)=>r-Z.t0>Z.life?Z:r-ee.t0>r-Z.t0?ee:Z,$[0]),D=new X,T=new X;function H($,ee,Z,ie,ce=0){let re=Z?1+.6*ce:.45,ge=Z?.8:.4,Ae=k(A);Ae.t0=r,Ae.life=ge,Ae.mesh.position.set($,Xn-.01,ee),Ae.mesh.visible=!0,Ae.u.uR0.value=Z?.08:.04,Ae.u.uR1.value=Z?.15*re:.08,Ae.u.uH.value=Z?o(.4,.52)*re:o(.22,.3),Ae.u.uSeed.value=n(),Ae.u.uC.value.set($,Xn,ee);let be=k(s);be.t0=r,be.life=Z?3.2:2,be.r=Z?.55*re:.3,be.mesh.position.set($,Xn+.004,ee),be.mesh.visible=!0,be.u.uSeed.value=n(),be.u.uC.value.set($,Xn,ee);let ye=Math.round(Z?o(22,34)*Math.min(re,1.4):o(8,12)),we=Ae.u.uR1.value;for(let Re=0;Re<ye;Re++){let Me=o(0,Math.PI*2),se=o(55,80)*Math.PI/180,fe=Z?o(1.5,3):o(1.1,2.2);D.set($+Math.cos(Me)*we*.8,Xn+o(.02,.12),ee+Math.sin(Me)*we*.8),T.set(Math.cos(Me)*Math.cos(se)*fe+ie.x*.15,Math.sin(se)*fe,Math.sin(Me)*Math.cos(se)*fe+ie.z*.15),S(D,T,o(.015,.03),r+(Z?.06:0)+o(0,.05))}if(Z)for(let Re=0;Re<3;Re++){let Me=k(d);Me.t0=r+.05*Re,Me.life=o(1,1.5),Me.size=o(.35,.6)*re,Me.p.set($+o(-.15,.15),Xn+o(.1,.25),ee+o(-.15,.15)),Me.u.uOpacity.value=o(.05,.1)}if(Q){let Re=R;R=(R+1)%4,Q[Re].set($,ee,0,Z?1:.6),z[Re]=r}}let L=new Zt,_=new Zt,F=new Ye,P=new X(0,1,0),N=new X(0,0,1),G=new X,O=new X,V=new X;function U($,ee,Z=o(0,Math.PI*2)){let ie=l&&a.find(xe=>!xe.leap);if(!ie)return!1;let ce=o(.5,.66),re=o(.4,.75),ge=.55*ce,Ae=re+ge,be=Math.sqrt(2*Ae/Ua),ye=2*be,we=Ua*be,Re=o(1.7,2.6),Me=Re/ye,se=(we-Math.sqrt(we*we-2*Ua*ge))/Ua,fe=n()<.55?o(.6,1):o(0,.3);return ie.leap={t0:r,L:ce,dur:ye,vy:we,vh:Me,dir:new X(Math.cos(Z),0,Math.sin(Z)),x0:$,z0:ee,depth:ge,tOut:se,tIn:ye-se,roll:(n()<.5?-1:1)*(.15+.75*fe),slap:fe,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},ie.mesh.scale.setScalar(ce),ie.mesh.visible=!0,!0}let q=[];function W($){if(!l)return!1;let ee=r,Z=o(0,Math.PI*2),ie=null;for(let ce of $){let re=ce===ie;ie=ce,re||(Z=o(0,Math.PI*2)),q.push({at:ee,x:ce.x+(re?o(-1.6,1.6):0),z:ce.z+(re?o(-1.6,1.6):0),a:Z+o(-.5,.5)}),ee+=re?o(.25,1.1):o(.4,2.2)}return!0}function Y($,ee,Z){return Z.set($.x0+$.dir.x*$.vh*ee,Xn-$.depth+$.vy*ee-.5*Ua*ee*ee,$.z0+$.dir.z*$.vh*ee)}function te($,ee){let Z=$.leap,ie=r-Z.t0,ce=$.u;if(ie>Z.dur+.25){$.leap=null,$.mesh.visible=!1;return}Y(Z,ie,$.mesh.position);let re=Math.max(0,ie-.05);O.set(Z.dir.x*Z.vh,Z.vy-Ua*re,Z.dir.z*Z.vh),F.lookAt(O,G,P),L.setFromRotationMatrix(F);let ge=Math.min(1,Math.max(0,(ie-Z.tOut)/Math.max(Z.tIn-Z.tOut,.01)));L.multiply(_.setFromAxisAngle(N,Z.roll*(ge*ge*(3-2*ge)))),$.mesh.quaternion.copy(L);let Ae=ie-Z.tOut,be=ie<Z.tOut?1:Math.exp(-Math.max(0,Ae)/.12);Z.phase+=ee*(ie<Z.tOut?8:5)*6.2832,ce.uPhase.value=Z.phase,ce.uAmp.value=.1*be+.012,ce.uFlex.value=Z.kick*.5*(.15*oe(.55,.95,ge)-.1*Math.exp(-Math.max(0,Ae)/.1)*(ie>Z.tOut?1:0)),Ae>0&&Ae<.22&&n()<Math.min(1,ee*50)&&($.mesh.localToWorld(V.set(0,0,-.42)),S(V,O.clone().multiplyScalar(.5).add(T.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),Z.crossed===0&&ie>=Z.tOut&&(Z.crossed=1,Y(Z,Z.tOut,D),H(D.x,D.z,!1,O)),Z.crossed===1&&ie>=Z.tIn&&(Z.crossed=2,Y(Z,Z.tIn,D),H(D.x,D.z,!0,O,Z.slap))}function oe($,ee,Z){let ie=Math.min(1,Math.max(0,(Z-$)/(ee-$)));return ie*ie*(3-2*ie)}function ae($){r+=$;for(let ee=q.length-1;ee>=0;ee--)if(r>=q[ee].at){let Z=q.splice(ee,1)[0];U(Z.x,Z.z,Z.a)}for(let ee of a)ee.leap&&te(ee,$);for(let ee of A){let Z=(r-ee.t0)/ee.life;ee.mesh.visible=Z>=0&&Z<=1,ee.mesh.visible&&(ee.u.uAge.value=Z)}for(let ee of s){let Z=(r-ee.t0)/ee.life;ee.mesh.visible=Z>=0&&Z<=1,ee.mesh.visible&&(ee.u.uAge.value=Z,ee.mesh.scale.setScalar(2*ee.r*(.45+.55*(1-Math.pow(1-Math.min(1,Z*3),2)))))}for(let ee of d){let Z=(r-ee.t0)/ee.life;ee.mesh.visible=Z>=0&&Z<=1,ee.mesh.visible&&(ee.u.uAge.value=Z,ee.mesh.position.copy(ee.p).y+=.12*Z*ee.life,ee.mesh.quaternion.copy(t.quaternion),ee.mesh.scale.setScalar(ee.size*(.7+.6*Z)))}if(y.visible=r<C,f.uT.value=r,y.visible&&(f.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),Q)for(let ee=0;ee<4;ee++){let Z=r-z[ee];Z>4.5?Q[ee].w=0:Q[ee].z=Z}}return{fish:c,fishes:a.map($=>$.mesh),setModel:h,setRipples:M,start:U,school:W,update:ae,splash:H,parts:{crowns:A,foams:s,mists:d,drops:y},get active(){return q.length>0||a.some($=>$.leap)},get ready(){return l}}}var Ht={uniform:{value:new X(0,0,-1)},reach:5.4,step:.6,on:!0,sync:!1,whole:!1},p3=Ht.step.toFixed(2),g3=10,gc=8,en=36,fn=12,gu=e=>e!==0&&(e&1)===0,vu=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,xu=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function yu(e,t,n,o,r,a){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let c=o+Math.min(e.getY(t),e.getY(t+1))*a.y-r;if(!(c>.05&&c<.8))return 0;for(let l=t;l<t+2;l++)e.setY(l,e.getY(l)-(c+.02)/a.y);return c}function wu(e,t,n){let o=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let a=3*(t[r]+n[r]-2),c=a+3,l=a-6,h=a-3,u=0,A=0;for(let s=0;s<3;s++){let m=e[a+s]+e[c+s]-e[l+s]-e[h+s],d=e[c+s]-e[a+s];u+=m*m/4,A+=d*d}let i=Math.min(.8,.9*Math.sqrt(A)/Math.max(1,Math.sqrt(u)));for(let s=0;s<3;s++){let m=(e[a+s]+e[c+s])/2,d=m+i*(m-(e[l+s]+e[h+s])/2),g=.03*(e[c+s]-e[a+s]);e[a+s]=o(d-g),e[c+s]=o(d+g)}}}var v3=.27,x3=.23,hl=.22;function Eu(e,t,n,o){let r=0,a=[0,0,0,0];for(let c=n;c<o;){if(!gu(t[c*4+3])){c++;continue}let l=c*3;c+=gc;let h=0,u=0,A=!1,i=0,s=0,m=0,d=0,g=0,p=0;for(let E=0;E<4;E++){let v=l+E*6,f=e[v+3]-e[v],y=e[v+4]-e[v+1],B=e[v+5]-e[v+2],C=(e[v]+e[v+3])/2,S=(e[v+1]+e[v+4])/2,Q=(e[v+2]+e[v+5])/2;a[E]=Math.sqrt(f*f+y*y+B*B),a[E]>u&&(u=a[E]),E&&(h+=Math.sqrt((C-d)**2+(S-g)**2+(Q-p)**2),f*i+y*s+B*m<0&&(A=!0)),i=f,s=y,m=B,d=C,g=S,p=Q}if(!h||!A&&u<=v3*h&&a[3]<=hl*1.6*u)continue;r++;let I=Math.min(1,x3*h/u),w=0,x=0,b=0;for(let E=0;E<4;E++){let v=l+E*6,f=(e[v+3]-e[v])*w+(e[v+4]-e[v+1])*x+(e[v+5]-e[v+2])*b<0?-1:1,y=f*.5*I*(E===3&&a[3]>hl*u?hl*u/a[3]:1);for(let B=0;B<3;B++){let C=(e[v+B]+e[v+B+3])/2,S=y*(e[v+B+3]-e[v+B]);e[v+B]=Math.round(C-S),e[v+B+3]=Math.round(C+S)}w=e[v+3]-e[v],x=e[v+4]-e[v+1],b=e[v+5]-e[v+2]}}return r}function y3(e,t,n,o){let r=n.length/4,a=0,c=i=>{for(let s=0;s<r;)gu(n[s*4+3])?((e[(s+6)*3+1]||e[(s+7)*3+1])&&i(s),s+=gc):s++};c(()=>a++);let l=new Int16Array(a*en),h=new Uint8Array(a*fn),u=new Float32Array(a),A=0;return c(i=>{let s=A*en,m=A*fn;for(let d=i;d<i+gc;d++)l[s++]=e[d*3],l[s++]=e[d*3+1],l[s++]=e[d*3+2],l[s++]=d-i&1?d-i===1?o[i]-32768:0:Math.round(t[d*4+3]*32767/255);for(let d=0;d<4;d++)l[s++]=n[i*4+d];for(let d=i;d<i+gc;d+=2)for(let g=0;g<3;g++)h[m++]=t[d*4+g]+t[d*4+4+g]+1>>1;u[A++]=o[i]/65535}),{count:a,shape:l,tint:h,own:u}}var bu="swA swB swC swD swE swF swG swH".split(" "),Bu=`
  uniform vec3 uSward;
  #ifdef SWARD
  uniform vec3 uRootC, uRootH; attribute vec4 _root3q;
  attribute vec4 ${bu.join(", ")}, swT0, swT1, swT2;
  vec3 swPos, swTint; vec4 _height4; float _phase;
  #define position swPos


  void swardPoint() {
    float t = float(gl_VertexID >> 1) / float(SWARD), u = 1. - t, at = 3. * t, off = distance(cameraPosition.xz, uRootC.xz + uRootH.xz * _root3q.xz), far = sqrt(max(uSward.z, .01)) - ${p3}, away = smoothstep(.66 * far, far, off);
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
`,Iu=`
  #ifdef BLADE_NEAR
  { vec2 off = _root - uSward.xy; bool here = dot(off, off) < uSward.z && mod(floor(_root3q.w * 32767. + .5), 2.) < .5 && uMirror < .5;
    #ifdef SWARD
    here = !here;
    #endif
    if (here) transformed.xyz = vec3(0., -1.0e4, 0.); }
  #endif
`;function w3(e,t,n,o){let r=s=>{let m=Math.sin(n*917.3+s*78.2)*43758.5;return m-Math.floor(m)},a=1.5*(r(1)-.5),c=Math.cos(a)*(.78+.18*r(2)),l=Math.sin(a)*(.78+.18*r(2)),h=6.2832*r(3),u=.08+.11*r(4),A=.74+.24*r(5);for(let s=t;s<t+32;s+=4){let m=e[s],d=e[s+2];e[s]=c*m+l*d,e[s+1]*=A,e[s+2]=c*d-l*m}e[t+15]=32767;let i=(s,m)=>{e[t+s]=Math.max(-32767,Math.min(32767,e[t+s]+m/o[s-32]))};i(32,u*Math.cos(h)),i(33,-.012),i(34,u*Math.sin(h))}function E3(e,t,n){let o=.8+.09*(n*13.7%1);for(let r=t;r<t+fn;r++)e[r]=Math.round(e[r]*(r%3===(t+2)%3?Math.min(1,o+.07):o))}var Xr=3,An=12,No=1.2,b3=.9,B3=(e,t)=>e*e+t*t<No*No?0:1+Math.min(An-1,Math.floor((Math.atan2(t,e)/Math.PI+1)*An/2)),$n=[2,3],I3=e=>e<$n[0]?0:e<$n[1]?1:2,pu=(e,t)=>e<0?0:e===0?No:e>$n.length?t:$n[e-1],C3=(e,t,n=No)=>[e,e+1].flatMap(o=>{let r=(o*2/An-1)*Math.PI;return[n*Math.cos(Math.PI/An),t/Math.cos(Math.PI/An)].map(a=>[a*Math.cos(r),a*Math.sin(r)])}),S3=[[-No,-No],[-No,No],[No,-No],[No,No]];function M3(e,t,n,o,r,a,c,l=No){let h=t<0?S3:C3(t,r,l);return e.every(({normal:u,constant:A})=>h.some(([i,s])=>u.x*(n+i)+u.z*(o+s)+Math.max(u.y*a,u.y*c)+A>-b3))}function Cu(e,t,{pairs:n=10,reach:o=Ht.reach,thick:r=!1,points:a=!1,sync:c=!1}={}){Ht.reach=o,Ht.sync=c;let l=e.getContext(),h=new Ye,u=new lo,A=new Map,i=new Ce(1e6,1e6),s=null,m=null,d=0,g=[],p=[],I=[],w,x,b=!0,E=0,v=0,f=[];function y(z){let M=[],k=new Be(new Float32Array(n*6),3);d=z;for(let T=2;T<n*2;T+=2)M.push(T-2,T-1,T,T-1,T+1,T);w=new X0(new Int16Array(z*en),en),x=new X0(new Uint8Array(z*fn),fn);for(let T of[w,x])T.setUsage(Sa);let D=new WA(M,1);return Array.from({length:An+1},()=>Array.from({length:$n.length+1},()=>{let T=new Ta;return T.setIndex(D),T.setAttribute("position",k),T.boundingSphere=new eo,B(T,0,0),T}))}function B(z,M,k){let D=M*en,T=M*fn;z.instanceCount=k,z.userData.from=M,z.userData.filled=v,bu.forEach((H,L)=>z.setAttribute(H,new Vn(w,4,D+L*4,!0))),z.setAttribute("_root3q",new Vn(w,4,D+32,!0));for(let H=0;H<3;H++)z.setAttribute("swT"+H,new Vn(x,4,T+H*4,!0))}function C(z){return m||(m=z.clone(),m.onBeforeCompile=z.onBeforeCompile,Object.hasOwn(z,"customProgramCacheKey")&&(m.customProgramCacheKey=z.customProgramCacheKey),m.defines={...z.defines,SWARD:n-1,...a?{SHADE_AT_POINTS:1}:{}},m.name=(z.name||"blade")+" sward",m)}function S(z){let M=z.mesh.geometry,k=M.attributes,D=k.position.count,T=[k.position,k.color,k._root3q,k._phase].map(N=>e.isolaAttributes.get(N)?.buffer);if(T.some(N=>!N))return null;let H=[D*6,D*4,D*8,D*2],L=H.reduce((N,G)=>N+G),_=l.createBuffer(),F=0;l.bindBuffer(l.COPY_WRITE_BUFFER,_),l.bufferData(l.COPY_WRITE_BUFFER,L,l.STREAM_READ),T.forEach((N,G)=>{l.bindBuffer(l.COPY_READ_BUFFER,N),l.copyBufferSubData(l.COPY_READ_BUFFER,l.COPY_WRITE_BUFFER,0,F,H[G]),F+=H[G]}),l.bindBuffer(l.COPY_READ_BUFFER,null),l.bindBuffer(l.COPY_WRITE_BUFFER,null);let P=Ht.sync?null:l.fenceSync(l.SYNC_GPU_COMMANDS_COMPLETE,0);return l.flush(),{buffer:_,wait:P,n:D,total:L,seen:E,blades:null}}function Q(z){if(z.blades)return!0;if(z.wait){let D=l.clientWaitSync(z.wait,0,0);if(D!==l.ALREADY_SIGNALED&&D!==l.CONDITION_SATISFIED)return!1;l.deleteSync(z.wait)}let M=new ArrayBuffer(z.total),k=z.n;return l.bindBuffer(l.COPY_READ_BUFFER,z.buffer),l.getBufferSubData(l.COPY_READ_BUFFER,0,new Uint8Array(M)),l.bindBuffer(l.COPY_READ_BUFFER,null),l.deleteBuffer(z.buffer),z.buffer=z.wait=null,z.blades=y3(new Int16Array(M,0,k*3),new Uint8Array(M,k*6,k*4),new Int16Array(M,k*10,k*4),new Uint16Array(M,k*18,k)),b=!0,!0}function R(z,M,k){let D=t.c.value,T=t.h.value,H=[T.x/32767,T.y/32767,T.z/32767],L=Ht.reach*Ht.reach,_=Math.ceil(Ht.reach*3),F=Array.from({length:(An+1)*_},()=>[]),P=0,N=0;if(k.forEach(({blades:O},V)=>{for(let U=0;U<O.count;U++){let q=U*en+32,W=D.x+H[0]*O.shape[q]-z,Y=D.z+H[2]*O.shape[q+2]-M,te=W*W+Y*Y;if(te>=L)continue;let oe=Math.sqrt(te);O.own[U]<=Math.max($i(Math.max(0,oe-1)),$i(oe),$i(oe+1))+1e-4&&(F[B3(W,Y)*_+Math.floor(oe*3)].push(V*65536+U),P+=r?2:1)}}),P>d){for(let O of f.flat())O.dispose();f=y(Math.ceil(P*1.35)),s.children.forEach((O,V)=>{O.geometry=f[V][0]})}let G=$n.length+1;v++,I=Array((An+1)*G+1).fill(0),g=Array((An+1)*G).fill(1e9),p=Array((An+1)*G).fill(-1e9);for(let O=0;O<F.length;O++){let V=O%_,U=Math.floor(O/_)*G+I3((V+.5)/3);(V===0||V===$n[0]*3||V===$n[1]*3)&&(I[U]=N);for(let q of F[O]){let W=k[q>>>16].blades,Y=q&65535,te=D.y+H[1]*W.shape[Y*en+33];te<g[U]&&(g[U]=te),te>p[U]&&(p[U]=te);for(let oe=0;oe<=+r;oe++)w.array.set(W.shape.subarray(Y*en,(Y+1)*en),N*en),x.array.set(W.tint.subarray(Y*fn,(Y+1)*fn),N*fn),oe&&(w3(w.array,N*en,W.own[Y],H),E3(x.array,N*fn,W.own[Y])),N++}}for(let[O,V]of[[w,en],[x,fn]])O.clearUpdateRanges(),O.addUpdateRange(0,P*V),O.needsUpdate=!0;I[(An+1)*G]=P,i.set(z,M),b=!1}return{get mesh(){return s},held:A,state:Ht,material:C,update(z){let M=Ht.uniform.value,k=cn[0];if(!k?.near||!k.mesh.parent)return;if(!s){s=new Wt,s.name="near_sward",s.matrixAutoUpdate=!1,s.matrix.copy(k.mesh.matrix),k.mesh.parent.add(s),f=y(1024);for(let[O]of f){let V=new Ee(O,C(k.near));V.name="near_sward",V.renderOrder=-1,V.castShadow=V.frustumCulled=V.matrixAutoUpdate=!1,V.raycast=()=>{},V.layers.set(Xr),s.add(V)}s.updateMatrixWorld(!0)}m.clippingPlanes!==k.near.clippingPlanes&&(m.clippingPlanes=k.near.clippingPlanes,m.clipIntersection=k.near.clipIntersection,m.needsUpdate=!0),E++;let{x:D,y:T,z:H}=z.position,L=Ht.reach+Ht.step,_=[],F=Ht.on,P=!1;if(Ht.on)for(let O of cn){let{min:V,max:U}=O.c,q=Math.max(V[0]-D,0,D-U[0]),W=Math.max(V[1]-T,0,T-U[1]),Y=Math.max(V[2]-H,0,H-U[2]);if(q*q+W*W+Y*Y>L*L)continue;P=!0;let te=A.get(O);if(!te){if(te=S(O),!te){F=!1;continue}A.set(O,te)}te.seen=E,Q(te)?_.push(te):F=!1}let N=Math.hypot(D-i.x,H-i.y);if(F&&P&&(b||N>Ht.step)){R(D,H,_);for(let[O,V]of A)A.size>g3&&V.seen!==E&&V.blades&&A.delete(O)}let G=Ht.on&&P&&Math.hypot(D-i.x,H-i.y)<1.2&&I.at(-1)>0;if(M.set(i.x,i.y,G?Ht.reach*Ht.reach:-1),s.visible=G,G){z.layers.enable(Xr),z.updateMatrixWorld(),u.setFromProjectionMatrix(h.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse));let O=$n.length+1;s.children.forEach((V,U)=>{let q=-1,W=0;for(let ae=0,$=U*O;ae<O;ae++,$++)I[$+1]>I[$]&&(Ht.whole||M3(u.planes,U-1,i.x,i.y,pu(ae+1,Ht.reach),g[$]-.05,p[$],pu(ae,Ht.reach)))&&(q<0&&(q=ae),W=ae);if(V.visible=q>=0,!V.visible)return;let Y=f[U][q],te=I[U*O+q],oe=I[U*O+W+1]-te;(Y.userData.from!==te||Y.userData.filled!==v)&&B(Y,te,oe),Y.instanceCount=oe,V.geometry=Y})}}}}var Q3=34,qa=21,Su=2.5,Mu=2.4,R3=qa/Su+Mu;function Qu(e,t,n,o,r=0){let a=e.x-t.x*qa*.45,c=e.z-t.y*qa*.45,l=[];for(let h=0;h<=qa+.01;h+=qa/10)for(let u of[-1.3,0,1.3]){let A=a+t.x*h-t.y*u,i=c+t.y*h+t.x*u;if(o(A,i))return null;u===0&&l.push(Math.max(r,n(A,i)))}return l[0]<r+.2?null:{from:new Ce(a,c),ground:new X(l[0],Math.max(l[4],l[5],l[6]),l[10])}}function k3(){let e=[],t=[];[[0,.1,0],[.25,.34,.05],[.55,.48,.13],[.82,.4,.24],[1,.2,.34]].forEach(([r,a,c],l)=>{for(let h of[-1,0,1])e.push(h*a,r-.5-(h===0&&l===4?.13:0),c+(h?.1:0)*r);if(l)for(let h of[0,1]){let u=l*3+h,A=u-3;t.push(A,A+1,u,A+1,u+1,u)}});let o=new Ta;return o.setAttribute("position",new Pe(e,3)),o.setIndex(t),o.instanceCount=Q3,o}var T3=`
uniform vec2 uFrom, uWay; uniform vec3 uGround; uniform float uAge, uOwn; varying vec3 vPaint;
float lot(float a,float b){ return fract(sin(a*12.9898+b*78.233+uOwn*3.17)*43758.5453); }
void main(){
  float n=float(gl_InstanceID)+1., h1=lot(n,1.), h2=lot(n,2.), h3=lot(n,3.), h4=lot(n,4.);
  float age=uAge-${Mu.toFixed(1)}*h1*h1, s=${Su.toFixed(1)}*age, k=clamp(s/${qa.toFixed(1)},0.,1.);
  float size=(.052+.040*h2)*smoothstep(.0,.10,k)*(1.-smoothstep(.86,1.,k));
  gl_Position=vec4(2.,2.,2.,1.); vPaint=vec3(0.); if(size<=.0005)return;
  float ground=k<.5?mix(uGround.x,uGround.y,k*2.):mix(uGround.y,uGround.z,k*2.-1.);

  float turn=6.2831853*smoothstep(.30,.60,k), wide=.95;
  float along=s-wide*sin(turn), up=.20+1.35*smoothstep(.0,.42,k)+wide*(1.-cos(turn))*.62+.28*sin(.55*s+uOwn), side=.75*sin(.33*s+uOwn*2.);

  float a=6.2831853*h3+.9*age*(h4-.5), r=(.10+.85*sqrt(h2))*(.35+.65*k);
  side+=r*cos(a)+.10*sin(2.9*age+7.*h4); up+=.62*r*sin(a)+.07*sin(3.7*age+9.*h1);
  vec3 at=vec3(uFrom.x+uWay.x*along-uWay.y*side,ground+max(up,.05),uFrom.y+uWay.y*along+uWay.x*side);

  float p=6.28*h1+age*(1.6+2.2*h2), q=6.28*h4+age*(1.1+1.9*h3); vec3 v=position; v.z=abs(v.z);
  v.yz=mat2(cos(p),sin(p),-sin(p),cos(p))*v.yz; v.xz=mat2(cos(q),sin(q),-sin(q),cos(q))*v.xz;
  float lit=.5+.5*sin(p+1.1)*cos(q);
  vPaint=mix(vec3(.66,.130,.235),vec3(.84,.330,.40),smoothstep(.2,.8,h3)); vPaint=mix(vPaint,vec3(.90,.70,.64),step(.80,h1)); vPaint*=mix(vec3(.62,.62,.80),vec3(1.14,1.06,.96),lit)*(.86+.30*(position.y+.5));
  gl_Position=projectionMatrix*viewMatrix*vec4(at+v*size,1.);
}
`;function Ru(e){let t={uFrom:{value:new Ce},uWay:{value:new Ce(1,0)},uGround:{value:new X},uAge:{value:0},uOwn:{value:0}},n=new gt({uniforms:t,side:ot,vertexShader:T3,fragmentShader:`varying vec3 vPaint;
void main(){ gl_FragColor=vec4(vPaint,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),o=new Ee(k3(),n);o.name="petals on the wind",o.frustumCulled=o.castShadow=o.matrixAutoUpdate=o.visible=!1,o.layers.set(Xr),o.raycast=()=>{},e.add(o);let r=null;return{mesh:o,get flying(){return r!==null},start(a,c,l,h){t.uFrom.value.copy(c.from),t.uGround.value.copy(c.ground),t.uWay.value.copy(l),t.uOwn.value=h,r=a},update(a){if(r===null)return;let c=a-r;if(c>R3){r=null,o.visible=!1;return}o.visible=!0,t.uAge.value=c}}}var{sin:Va,cos:Vs,PI:Ka,min:$r,max:Zr,hypot:D3,abs:Du}=Math,ml=2*Ka,z3=(e,t,n)=>e+(t-e)*n;var Mo=6,Ya=7,ku=[.9,1.02,1.08,1.04,.92,.66],_3=.088,Tu={full:[0,3,1,4,0,2,5,Mo,Mo,Mo,Mo,Mo,Ya,Ya],light:[0,3,1,4,2,Mo,Mo,Mo,Ya,Ya]},L3=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],F3=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],H3=(e,t)=>{let n=e.length-1,o=$r(n-1e-6,Zr(0,t*n)),r=Math.floor(o),a=o-r,c=l=>e[Zr(0,$r(n,l))];return[0,1].map(l=>{let h=c(r-1)[l],u=c(r)[l],A=c(r+1)[l],i=c(r+2)[l];return .5*(2*u+(A-h)*a+(2*h-5*u+4*A-i)*a*a+(3*u-h-3*A+i)*a*a*a)})};function N3(e,t,n){let o=H3(t?F3:L3,n),r=(l,h)=>Zr(0,1-Du(n-l)/h),a=Zr(0,$r(1,(o[0]-.35)/.3)),c=1;return e===1&&(c+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(c+=a*(t?.022*Vs(n*ml*11)+(e===2?0:.1*r(.5,.06)):.016*Vs(n*ml*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(c-=t?.05:.03*r(.4,.2)),[o[0]*c,o[1]*c]}function P3(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(c,l,h,u,A)=>(c.pos.push(...l),c.nor.push(...h),c.part.push(...u),c.ink.push(...A),c.pos.length/3-1);e.forEach((c,l)=>{let h=l*7%10/10,u=(i,s)=>i.forEach(([m,d,g,p,I],w)=>{let x=i[Zr(0,w-1)],b=i[$r(i.length-1,w+1)],E=-(b[1]-x[1])/(Du(b[0]-x[0])+1e-6);for(let v=0;v<s;v++){let f=v/s*ml,y=D3(1,E),B=o(t,[d*Vs(f),p+g*Va(f),m],[Vs(f)/y,Va(f)/y,E/y],[l,0,h,c],I);if(w){let C=B-s,S=B-v+(v+1)%s;t.index.push(C,S-s,B,S-s,S,B)}}}),A=(i,s,m)=>i.forEach((d,g)=>{let p=o(t,[d[0]-s,d[1],d[2]],[0,1,0],[l,0,h,c],m);o(t,[d[0]+s,d[1]+s,d[2]],[0,1,0],[l,0,h,c],m),g&&t.index.push(p-2,p-1,p,p-1,p+1,p)});if(c<6){let i=_3*ku[c],s=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][c],m=s.map(g=>g*.42),d=ku[c];u([[-.03,3e-4,3e-4,0,m],[-.0285,.0026,.0024,0,m],[-.024,.0033,.003,0,m],[-.0205,.0024,.0024,0,m],[-.016,.0044,.0044,4e-4,s],[-.008,.0054,.0052,6e-4,s],[-.001,.004,.004,0,s],[.004,.0032,.0031,0,m],[.014,.0036,.0034,-4e-4,m],[.026,.0026,.0025,-.0012,m],[.035,4e-4,4e-4,-.002,m]].map(([g,p,I,w,x])=>[g*d,p*d,I*d,w*d,x]),8);for(let g of[-1,1]){A([[g*.0014,.002,-.0275],[g*.007,.006,-.0385],[g*.012,.0085,-.048]].map(p=>p.map(I=>I*d)),42e-5*d,[.1,.075,.055]),A([[g*.0118,.0084,-.0476],[g*.013,.009,-.05]].map(p=>p.map(I=>I*d)),.0011*d,[.16,.1,.05]);for(let p of[-.016,-.009,-.003])A([[g*.003,-.003,p],[g*.009,-.004,p-.003],[g*.012,-.013,p-.001]].map(I=>I.map(w=>w*d)),4e-4*d,[.08,.06,.045])}for(let g of[-1,1])for(let p of[1,0]){let w=[.34,.72,1],x=p?5e-4:-.0085,b=o(t,[g*.0028*d,.0016,x*d],[0,1,0],[l,g*(1+p),0,c],[0,0,0]),E=w.map(v=>Array.from({length:27},(f,y)=>{let[B,C]=N3(c,p,y/26).map(Q=>Q*v),S=.055*Va($r(1,B)*Ka)+(p?0:.01);return o(t,[g*(.0028*d+B*i),.0016+S*i,x*d-C*i],[-g*.16*Vs($r(1,B)*Ka),1,0],[l,g*(1+p),v,c],[B,C,y/26])}));for(let v=0;v<26;v++){t.index.push(b,E[0][v],E[0][v+1]);for(let f of[0,1])t.index.push(E[f][v],E[f+1][v],E[f][v+1],E[f][v+1],E[f+1][v],E[f+1][v+1])}}}else if(c===Mo){let i=[.016,.014,.013],s=[.62,.37,.03],m=[.72,.68,.58];u([[-.018,3e-4,3e-4,-.001,i],[-.0172,.0034,.0032,-.001,i],[-.0135,.0043,.0042,-6e-4,i],[-.0112,.004,.004,0,s],[-.0085,.0068,.0066,8e-4,s],[-.0062,.0077,.0075,.001,i],[-.001,.0076,.0074,8e-4,i],[.0015,.0066,.0064,4e-4,s],[.004,.008,.0076,2e-4,s],[.0058,.0085,.0081,0,i],[.011,.0084,.0079,-8e-4,i],[.0128,.0078,.0074,-.0012,m],[.0168,.0052,.005,-.0024,m],[.019,4e-4,4e-4,-.0032,m]],10);for(let d of[-1,1]){A([[d*.0012,.0016,-.0168],[d*.0036,.0052,-.0205],[d*.0052,.0034,-.0238]],45e-5,i),[-.008,-.004,.001].forEach((g,p)=>A([[d*.0045,-.004,g],[d*.0085,-.0075,g+.001+.002*p],[d*.0075,-.0125,g+.003+.003*p]],p===2?.0013:7e-4,p===2?[.42,.22,.02]:i));for(let g of[0,1])r(l,d,g,g?.0125:.0185,g?.0052:.0068,[d*.0052,.0062,g?-.001:-.004],c,.28)}}else{let i=[.1,.3,.06],s=[.02,.2,.52],m=[.012,.022,.03],d=[.03,.16,.12],g=[[-.033,4e-4,4e-4,0,d],[-.032,.0048,.0036,0,d],[-.0285,.0062,.0046,0,d],[-.025,.005,.004,0,d],[-.0238,.0022,.0022,0,m],[-.0215,.0046,.0048,2e-4,i],[-.014,.0062,.0068,8e-4,i],[-.007,.0052,.0056,4e-4,i],[-.003,.0034,.0034,0,m]];for(let p=0;p<=18;p++){let I=p/18;g.push([I*.078,z3(.0032,.0021,I**.6)*(1+.22*Zr(0,I-.8)*5),.0024,-.0016*Va(I*Ka*.9)-.004*I*I,p%2?s:p%4?[.016,.11,.3]:m])}g.push([.08,3e-4,3e-4,-.004,m]),u(g,8);for(let p of[-1,1]){A([[p*.001,-.004,.078],[p*.0026,-.0042,.0865]],9e-4,m);for(let I of[0,1])r(l,p,I,.064,I?.0185:.015,[p*.003,.0062,I?-.005:-.015],c,I?-.1:.1)}}});function r(c,l,h,u,A,i,s,m){let d=s===Mo?7:12,g=-1;for(let p=0;p<=d;p++){let I=p/d,w=A*(s===Mo?Va(Ka*(.08+.88*I))**.7:$r(1,.22+3.2*I)**.7*(1-Zr(0,(I-.72)/.28)**2.2)**.5*(h?1-.25*I:.78+.22*I)),x=-m*u*I,b=[.38,-.62].map(E=>o(n,[i[0]+l*I*u,i[1]+.04*u*Va(I*Ka),i[2]+x-E*w],[0,1,0],[c,l*(1+h),I,s],[I*u,E*w,E>0?0:1]));g>=0&&n.index.push(g,g+1,b[0],g+1,b[1],b[0]),g=b[0]}}let a=c=>{let l=new je;for(let[h,u,A]of[["position",3,c.pos],["normal",3,c.nor],["part",4,c.part],["ink",3,c.ink]])l.setAttribute(h,new Pe(A,u));return l.setIndex(c.index),l.boundingSphere=new eo(new X,1e4),l};return{solid:a(t),clear:a(n)}}var G3=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,zu=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,W3=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,O3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${zu}
${W3}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),U3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${zu}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function _u({scene:e,phone:t=!1}){let n=t?Tu.light:Tu.full,o=n.length,r=Array.from({length:o},()=>new Ct),a=Array.from({length:o},()=>new Ct),c={value:0},{solid:l,clear:h}=P3(n),u={flyAt:{value:r},flyHow:{value:a},flyClock:c},A=(g,p,I)=>{let w=new Ee(g,new gt({uniforms:u,vertexShader:G3(o),fragmentShader:p,side:ot,fog:!1,...I}));return w.frustumCulled=!1,w.visible=!1,w.matrixAutoUpdate=!1,e.add(w),w},i=A(l,O3,{}),s=A(h,U3,{transparent:!0,depthWrite:!1});i.name="insects",s.name="insect_wings",s.renderOrder=3;let m=g=>n.flatMap((p,I)=>(g==="butterfly"?p<6:p===g)?[I]:[]);function d(g,p,I,w,x,b,E,v,f=1){r[g].set(p,I,w,x),a[g].set(b,E,v,f)}return{mesh:i,wings:s,roll:n,of:m,pose:d,at:r,how:a,clock:c,held:!1,away:g=>{a[g].w=0},show(){i.visible=a.some(g=>g.w>0),s.visible=n.some((g,p)=>g>=Mo&&a[p].w>0)}}}var q3=e=>Math.min(1,Math.max(0,e));function tn(e){let t=q3(e);return t*t*(3-2*t)}function Lu(e,t,n,o,r=.02){let a=n-r;if(!e||a<-.05||a>.055)return n;let c=(t-e.x0)/e.cw-.5,l=(o-e.z0)/e.ch-.5,h=Math.floor(c),u=Math.floor(l),A=e.N;if(h<2||h>=A-3||u<2||u>=A-3)return n;let i=c-h,s=l-u,m=0;for(let g=0,p=h-2+A*(u-2);g<6;g++,p+=A){let I=g===0?1-s:g===1?4-3*s:g===2?6-2*s:g===3?4+2*s:g===4?1+3*s:s,w=e.h;m+=I*((1-i)*w[p]+(4-3*i)*w[p+1]+(6-2*i)*w[p+2]+(4+2*i)*w[p+3]+(1+3*i)*w[p+4]+i*w[p+5])}let d=m/256-n;return n+Math.max(-.011,Math.min(.011,d))*tn((.054-a)/.035)*tn((a+.05)/.031)*tn((.036-Math.abs(d))/.02)}function vc(e,t){let n=Math.sqrt(Math.min((e-10.75)**2+(t-15.08)**2,(e+8.9)**2+(t+18.1)**2)),o=.57*Math.sin(.63*e+.42*t)+.43*Math.sin(1.37*t-.89*e+1.6);return 1-tn((n-1.16)/1.81)*(1-.68*tn((o-.22)/.69))}function Fu(e,t){let n=tn((t-13.55)/1.67),o=10.6-.29*tn((t-11.45)/2.75)+.06*n;return Math.abs(e-o)-(.27+.13*n)}function Hu(e,t){return Math.max(11.85-t,t-15.66,Fu(e,t))}function V3(e,t){let n=e<10.45?1.7:4.4,o=tn((t-12.2)/.9);return Fu(e,t)+o*(.085*Math.sin(2.7*t+n)+.045*Math.sin(6.1*t+2.3*n))-.4*tn((t-14.05)/1.05)}function Nu(e,t){return tn((t-11.65)/1.3)*tn((15.7-t)/.45)*(1-tn(V3(e,t)/.31))}function Pu(e){return .02+.0027*Math.sin(.89*e)+.00125*Math.sin(1.53*e+.52)+55e-5*Math.sin(.49*e+2.2)}var ut={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},pl=`
const vec2 pierCentre=vec2(${ut.centre}), pierAxis=vec2(${ut.axis});
vec2 pierFrame(vec2 p){
  return vec2(dot(pierAxis,p),dot(vec2(-pierAxis.y,pierAxis.x),p));
}
vec2 pierFoot(vec2 q){
  float pair=step(1.26,abs(q.x));
  return vec2(abs(q.x)-${ut.end[0]}*pair,abs(q.y)-mix(${ut.middle},${ut.end[1]},pair));
}
float mooringFoot(vec2 q){
  return length((q-vec2(${ut.mooring}))*.76);
}
`,gl=pl+`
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
`,Gu=`
${gl}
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
`;var{sin:Po,cos:Cr,PI:xl,min:K3,max:Y3,abs:yl,hypot:Wu,sqrt:Uu}=Math,ja=2*xl,j3=(e,t,n)=>e+(t-e)*n,xc=[36,52],kn=.02,wl=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],J3=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],X3=(e,t)=>{let n=e-ut.centre[0],o=t-ut.centre[1];return yl(n*ut.axis[0]+o*ut.axis[1])<5.5&&yl(o*ut.axis[0]-n*ut.axis[1])<2.4},Ou=[-.72,-.17];function qu(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let r of wl){let a=[];for(let c=0;c<9e3&&a.length<r.pads;c++){let l=n()*ja,h=r.r*Uu(n()),u=r.at[0]+Cr(l)*h*1.25,A=r.at[1]+Po(l)*h,i=n()*ja,s=n(),m=e(u,A);if(m==null||m<Ou[0]||m>Ou[1]||J3.some(([g,p,I])=>Wu(u-g,A-p)<I)||X3(u,A))continue;let d=.085+.085*s**1.3;a.some(g=>Wu(g[0]-u,g[2]-A)<.98*(g[3]+d))||a.push([u,m,A,d,i,s])}o.push(...a)}return{pads:o}}function Vu(e,{level:t,time:n},o=!1){let r=qu(e).pads,a=[],c=[],l=[],h=[],u=o?16:22,A=(g,p,I)=>(a.push(...g),c.push(p[0],p[1]),l.push(...I),a.length/3-1);for(let[g,,p,I,w,x]of r){let b=x>.82?.02:.004,E=[0,.5,.86,1],v=a.length/3;E.forEach((f,y)=>{for(let B=0;B<=u;B++){let C=w+.2+(ja-.4)*B/u,S=1+.03*Po(C*5+x*30)+.02*Po(C*9),Q=I*f*(y?S:0),R=y?1:0;A([g+Cr(C)*Q*R,kn+.007+b*f**4*(1+.5*Po(C*3+x*9))+.0025*f*f*Po(C*4+x*20),p+Po(C)*Q*R],[g,p],[x*.9,(C-w)/ja,f])}});for(let f=0;f<E.length-1;f++)for(let y=0;y<u;y++){let B=v+f*(u+1)+y;f&&h.push(B,B+1,B+u+1),h.push(B+1,B+u+2,B+u+1)}}let i=r.filter((g,p)=>p%4===1&&g[5]<.8);i.forEach(([g,,p,I,w,x],b)=>{let E=w+3,v=g+Cr(E)*I*1.05,f=p+Po(E)*I*1.05,y=.07+.02*(x*7.3%1),B=b%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([S,Q,R,z,M],k)=>{for(let D=0;D<S;D++){let T=w+(D+k*.37)/S*ja,H=y*Q,L=j3(1.35,R,B),_=Cr(T),F=Po(T),P=a.length/3;for(let N=0;N<=3;N++)for(let G=-1;G<=1;G++){let O=N/3,V=z/.024*.3*y*Po(xl*K3(1,.12+O*.8))**.8*(N===3?.1:1)*G,U=H*Po(L)*O+H*.22*O*O-H*.16*(1-yl(G))*Po(xl*O);A([v+_*(H*Cr(L)*O+.006)-F*V,kn+.012+.004*k+U,f+F*(H*Cr(L)*O+.006)+_*V],[g,p],[M+x*.9,G,O])}for(let N=0;N<3;N++)for(let G=0;G<2;G++){let O=P+N*3+G;h.push(O,O+1,O+3,O+1,O+4,O+3)}}}),B===1)for(let S=0;S<14;S++){let Q=S*2.4,R=.004+.016*Uu(S/14),z=Cr(Q),M=Po(Q),k=kn+.03+.014*(1-S/20),D=a.length/3;A([v+z*R*.5-M*.002,kn+.018,f+M*R*.5+z*.002],[g,p],[3,0,0]),A([v+z*R*.5+M*.002,kn+.018,f+M*R*.5-z*.002],[g,p],[3,0,0]),A([v+z*R*1.3,k,f+M*R*1.3],[g,p],[3,0,1]),h.push(D,D+1,D+2)}});let s=new je;s.setAttribute("position",new Pe(a,3)),s.setAttribute("floats",new Pe(c,2)),s.setAttribute("made",new Pe(l,3)),s.setIndex(h),s.computeVertexNormals();{let g=s.attributes.normal;for(let p=0;p<g.count;p++)g.getY(p)<0&&g.setXYZ(p,-g.getX(p),-g.getY(p),-g.getZ(p))}let m=new pt({side:ot});m.name="water_lilies",m.customProgramCacheKey=()=>"water-lilies",m.onBeforeCompile=g=>{Object.assign(g.uniforms,{lilyLevel:t,lilyTime:n}),g.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+g.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${kn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(kn-.05).toFixed(3)}, floats.y), smoothstep(${xc[0].toFixed(1)}, ${xc[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),g.fragmentShader=`varying vec3 vLily;
`+g.fragmentShader.replace("#include <color_fragment>",$3)};let d=new Ee(s,m);return d.name="water_lilies",d.userData.pads=r.length,d.userData.flowers=i.length,s.computeBoundingSphere(),d}var vl={toward:[-.866,-.5],run:1.02};function Ku(e,{level:t},n=!1){let o=n?9:14,r=[],a=[],c=[];for(let[A,,i,s,m]of qu(e).pads){let d=Y3(.03,kn-e(A,i)),g=d*vl.run;for(let[p,I,w,x,b,E]of[[-.012,-.008,1.02,1.2,0,.34],[vl.toward[0]*g,vl.toward[1]*g,.84,1.1+.35*d,d/1.33,.52*Math.exp(-d*.9)]]){let v=r.length/3,f=A+p,y=i+I,B=(C,S,Q)=>{r.push(f+Cr(S)*s*C,kn+.0035,y+Po(S)*s*C),a.push(b,Q)};B(0,0,E);for(let[C,S]of[[w*.82,E],[w*x,0]])for(let Q=0;Q<o;Q++)B(C,m+Q/o*ja,S);for(let C=0;C<o;C++){let S=v+1+C,Q=v+1+(C+1)%o;c.push(v,Q,S,S,Q,S+o,Q,Q+o,S+o)}}}let l=new je;l.setAttribute("position",new Pe(r,3)),l.setAttribute("shade",new Pe(a,2)),l.setIndex(c),l.computeBoundingSphere();let h=new gt({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:ot,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${kn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(xc[0]*.7).toFixed(1)}, ${xc[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),u=new Ee(l,h);return u.name="lily_shade",u.renderOrder=2,u}var $3=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var Tn=.02,El=new X(14,0,0),Ja={c:new X(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function Yu(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Xa=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function yc(e,t={},{side:n=ot,blending:o=yA}={}){return new gt({uniforms:{uColor:{value:new st},uColor2:{value:new st},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function ju(e,t=null){let n=[],o=[],r=[],a=[];e.forEach((l,h)=>{let u=n.length/3,A=t&&new st(t[h]);for(let i of l.index.array)a.push(i+u);if(n.push(...l.attributes.position.array),o.push(...l.attributes.normal.array),A)for(let i=0;i<l.attributes.position.count;i++)r.push(A.r,A.g,A.b)});let c=new je;for(let[l,h]of[["position",n],["normal",o],...t?[["color",r]]:[]])c.setAttribute(l,new Pe(h,3));return c.setIndex(a),c}function Ju({scene:e,camera:t,groundY:n,still:o=!1,lightTier:r=!1,wind:a=null,seed:c=Math.random()*1e9|0}){let l=Yu(c),h=(K,j)=>K+(j-K)*l(),u=0,A=new X,i=new X;function s(K,j,ne=.7){t.getWorldDirection(A),A.y=0,A.lengthSq()<1e-6&&A.set(0,0,-1),A.normalize();let he=Math.atan2(A.x,A.z)+(l()-.5)*ne,de=h(K,j);return new X(t.position.x+Math.sin(he)*de,0,t.position.z+Math.cos(he)*de)}let m=_u({scene:e,phone:r}),d=m.of("butterfly").map(K=>({id:K,ph:l()*10,pos:new X,vel:new X,goal:null,rest:0,h:.85,yaw:l()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),g=[],p={x0:-14,x1:38,z0:-20,z1:18},I=()=>!1;function w(K,j,ne){for(let he=0;he<30;he++){let de=K?new X(K.x+h(-ne,ne),0,K.z+h(-ne,ne)):new X(h(p.x0,p.x1),0,h(p.z0,p.z1));if(!(K&&Math.hypot(de.x-K.x,de.z-K.z)<j)&&n(de.x,de.z)>.25&&!I(de.x,de.z))return de}return null}let x=!1,b=!1,E=h(15,35);function v(K){let j=d[0],ne=K?new X(K.x,0,K.z):w(s(5,8,.3),0,1.5);return ne?(j.pos.set(ne.x,n(ne.x,ne.z)+j.h,ne.z),j.goal=w(ne,1,3),b=!0,!0):!1}let f=(K,j)=>(K[0]-j[0])**2+(K[1]-j[1])**2+(K[2]-j[2])**2;function y(K,j){let ne=g.filter(he=>he[3]>1&&!d.some(de=>de!==K&&de.perch&&f(de.perch,he)<.06));return ne.length?(K.perch=j||ne[Math.floor(l()*ne.length)],K.sat=0,K.stay=h(9,26),!0):!1}function B(K,j,ne,he){let de=K.perch,Le=i.set(de[0]-K.pos.x,0,de[2]-K.pos.z),$e=Le.length(),zt=de[1]+.012;if(K.sat){K.sat+=j,K.pos.lerp(i.set(de[0],zt,de[2]),Math.min(1,j*5));let kt=.16+1.3*Xa(-.1,.75,Math.sin(ne*.55)+.35*Math.sin(ne*1.9));K.open+=(kt-K.open)*Math.min(1,j*3.2),(K.sat>K.stay||t.position.distanceToSquared(K.pos)<.12)&&(K.perch=null,K.rest=0,K.goal=w(K.pos,2,6)||w()||K.goal,K.vel.set(0,0,.6))}else{let kt=Math.min(1.1,.25+$e*.9),Co=Math.atan2(Le.z,Le.x)+Math.min(1,$e)*(.8*Math.sin(ne*.9)+.5*Math.sin(ne*2.3));K.vel.lerp(i.set(Math.cos(Co)*kt,0,Math.sin(Co)*kt),Math.min(1,j*4)),$e<.25?(K.pos.x+=(de[0]-K.pos.x)*Math.min(1,j*3.5),K.pos.z+=(de[2]-K.pos.z)*Math.min(1,j*3.5)):K.pos.addScaledVector(K.vel,j);let _t=zt+Math.min(.7,$e*.6)+.06*Math.sin(ne*3.1)*Math.min(1,$e);K.pos.y+=(_t-K.pos.y)*Math.min(1,j*3),K.vel.lengthSq()>1e-4&&$e>.12&&(K.yaw=Math.atan2(-K.vel.x,-K.vel.z)),K.open=.22+1.02*(.5+.5*Math.sin(ne*24)),$e<.02&&Math.abs(zt-K.pos.y)<.02&&(K.sat=.001)}m.pose(K.id,K.pos.x,K.pos.y,K.pos.z,K.yaw,.03*Math.sin(ne*1.3),K.sat?.22:.1,K.open,he)}let C=m.of(Mo).map(K=>({id:K,from:null,to:null,t0:0,fly:1,hold:1,ph:l()*9,yaw:0}));function S(K){let j=K.to||g[Math.floor(l()*g.length)],ne=null;for(let he=0;he<14;he++){let de=g[Math.floor(l()*g.length)],Le=f(de,j);Le>.004&&!C.some($e=>$e.to===de)&&(!ne||Le<f(ne,j)&&l()<.85)&&(ne=de)}K.from=j,K.to=ne||j,K.t0=u,K.fly=.7+Math.sqrt(f(K.from,K.to))/.85,K.hold=h(1.2,5)}function Q(){if(!g.length||o&&!R){C.forEach(K=>m.away(K.id));return}for(let K of C){(!K.to||u-K.t0>K.fly+K.hold)&&S(K);let j=Math.min(1,(u-K.t0)/K.fly),ne=Xa(0,1,j),he=Math.sin(j*Math.PI),de=u*1.7+K.ph,Le=[0,1,2].map(kt=>K.to[kt]-K.from[kt]),$e=j>=1,zt=$e?.9*Math.sin(de*.8):0;if(j<.85&&Le[0]*Le[0]+Le[2]*Le[2]>1e-4){let kt=Math.atan2(-Le[0],-Le[2]);K.yaw+=Math.atan2(Math.sin(kt-K.yaw),Math.cos(kt-K.yaw))*.12}m.pose(K.id,K.from[0]+Le[0]*ne+.05*he*Math.sin(de*3.1),K.from[1]+Le[1]*ne+.012+he*(.07+.05*Math.sin(de*2.3)),K.from[2]+Le[2]*ne+.05*he*Math.cos(de*2.7),K.yaw+zt,.1*he*Math.sin(de*3.1),$e?.35+.08*Math.sin(de*4):-.12,$e?0:1)}}let R=!1;function z(K){if(x||(x=!0,d.forEach(j=>{let ne=w();ne&&(j.pos.set(ne.x,n(ne.x,ne.z)+.85,ne.z),j.goal=w(ne,2,8))})),o&&!b){d.forEach(j=>m.away(j.id));return}if(!o&&u>=E){let j=d[Math.floor(l()*d.length)],ne=w(s(4,9,.5),0,1.5);ne&&(j.goal=ne),E=u+h(30,70)}d.forEach((j,ne)=>{if(!j.goal)return;let he=u+j.ph,de=!o||j===d[0]||j.stay>1e5?1:0;if(j.perch){B(j,K,he,de);return}let Le=i.set(j.goal.x-j.pos.x,0,j.goal.z-j.pos.z),$e=Le.length();if($e<.6&&(j.rest+=K,j.rest>h(.5,3))){if(g.length&&l()<.3&&y(j))return;j.goal=l()<.75?w(j.pos,2,7)||j.goal:w()||j.goal,j.rest=0}let zt=Math.atan2(Le.z,Le.x)+1.1*Math.sin(he*.9)+.6*Math.sin(he*2.3+ne),kt=($e<.6?.35:1.1)*(.75+.35*Math.sin(he*3.1));if(j.vel.lerp(new X(Math.cos(zt)*kt,0,Math.sin(zt)*kt),Math.min(1,K*3)),I(j.pos.x,j.pos.z)){let Yt=w();Yt&&(j.pos.set(Yt.x,n(Yt.x,Yt.z)+j.h,Yt.z),j.goal=w(Yt,2,8)||Yt)}else I(j.pos.x+j.vel.x*K,j.pos.z+j.vel.z*K)?(j.vel.multiplyScalar(-.6),j.goal=w(j.pos,2,7)||w()||j.goal):j.pos.addScaledVector(j.vel,K);I(j.goal.x,j.goal.z)&&(j.goal=w(j.pos,2,7)||w()||j.goal);let Co=Math.sin(he*24)*(Math.sin(he*.7+ne)>-.55?1:.12),_t=n(j.pos.x,j.pos.z);!(_t>.1)&&j.goal&&(j.goal=w(j.pos,0,4)||w()),j.pos.y+=(Math.max(_t,.02)+j.h+.3*Math.sin(he*.8+ne)+.08*Co-j.pos.y)*Math.min(1,K*4),j.vel.lengthSq()>1e-6&&(j.yaw=Math.atan2(-j.vel.x,-j.vel.z)),j.open=.22+1.02*(.5+.5*Co),m.pose(j.id,j.pos.x,j.pos.y,j.pos.z,j.yaw,.15*Math.sin(he*1.7),.12,j.open,de)})}let M=m.of(Ya).map(K=>({id:K,pos:new X,yaw:0,from:new X,to:new X,t0:0,hold:0})),k=null,D=h(8,18);function T(){t.getWorldDirection(A);let K=wl.filter(({at:[j,ne]})=>{let he=j-t.position.x,de=ne-t.position.z,Le=Math.hypot(he,de);return Le>2&&Le<24&&(he*A.x+de*A.z)/Le>.3});if(K.length){let{at:[j,ne]}=K[Math.floor(l()*K.length)];return new X(j,Tn,ne)}for(let j=0;j<24;j++){let ne=s(3,16,1.1),he=n(ne.x,ne.z);if(he>-.25&&he<.18)return ne.y=Math.max(he,Tn),ne}return null}function H(K){let j=K||T();if(!j)return!1;let ne=l()<.6?1:2;return k={t0:u,dur:h(26,48),c:j,n:ne},M.forEach((he,de)=>{he.from.set(j.x+h(-1,1),j.y+h(.9,1.4),j.z+h(-1,1)),he.to.copy(he.from),he.t0=u,he.hold=h(.6,2),he.pos.copy(he.from),de>=ne&&m.away(he.id)}),!0}function L(){if(!k){!o&&u>=D&&!H()&&(D=u+10);return}let K=u-k.t0;if(K>k.dur){k=null,M.forEach(j=>m.away(j.id)),D=u+h(14,40);return}M.forEach((j,ne)=>{if(ne>=k.n)return;let he=(u-j.t0)/.45;if(he>=1&&u-j.t0>.45+j.hold){j.from.copy(j.pos);let zt=k.c;j.to.set(zt.x+h(-2.2,2.2),0,zt.z+h(-2.2,2.2)),j.to.y=Math.max(n(j.to.x,j.to.z),Tn)+h(.85,1.5),K>k.dur-2&&(j.to.y+=6),j.t0=u,j.hold=h(.5,2.2)}let de=Xa(0,1,Math.min(1,he));j.pos.lerpVectors(j.from,j.to,de),j.pos.y+=.02*Math.sin(u*7+ne);let Le=j.to.clone().sub(j.from);if(Le.lengthSq()>1e-6){let zt=Math.atan2(-Le.x,-Le.z);j.yaw+=Math.atan2(Math.sin(zt-j.yaw),Math.cos(zt-j.yaw))*.2}let $e=he>0&&he<1?Math.sin(he*Math.PI):0;m.pose(j.id,j.pos.x,j.pos.y,j.pos.z,j.yaw,.12*Math.sin(u*2.1+ne)*(1-$e),-.3*$e,1,Math.max(0,Math.min(1,K/.8,(k.dur-K)/.8)))})}let _=mu({scene:e,camera:t,rand:l}),F=h(4,7),P=new lo,N=new Ye,G=new X(10,Tn+.4,0),O=(K,j)=>{let ne=n(K,j);return ne===0||ne<-.2},V=[0,1,2,3,4,5,6,7].map(K=>[7*Math.cos(K*Math.PI/4),7*Math.sin(K*Math.PI/4)]),U=[10.75,15.08],q=K=>O(K.x,K.z)&&Math.hypot(K.x-U[0],K.z-U[1])>20&&V.every(([j,ne])=>n(K.x+j,K.z+ne)<.05),W=K=>[0,1,2,3,4,5,6,7].some(j=>{let ne=j*Math.PI/4;return[11,16,21].some(he=>n(K.x+Math.cos(ne)*he,K.z+Math.sin(ne)*he)>.05)});function Y(){for(let K=0;K<80;K++){let j=new X(h(-40,62),Tn+.4,h(-38,48)),ne=j.distanceTo(t.position);if(P.containsPoint(j)&&ne>8&&ne<G.distanceTo(t.position)+4&&q(j)&&W(j))return j}for(let K=0;K<24;K++){let j=s(12,40,.8);if(q(j))return j}return null}function te(K){t.updateMatrixWorld(),N.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),P.setFromProjectionMatrix(N);let j=K||Y();if(!j)return!1;let ne=l()<.35?1:l()<.55?2:3,he=[j];for(let de=1;de<ne;de++)he.push(l()<.45?he[de-1]:Y()||he[de-1]);return _.school(he)}let oe=!1;function ae(K){if(oe=K,K)for(let j of[..._.fishes,...Object.values(_.parts).flat().map(ne=>ne.mesh)])j&&(j.visible=!1)}function $(K){oe||(_.update(K),!_.active&&!o&&u>=F&&(F=u+(te()?h(12,22):2)))}let ee=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,Z=Array.from({length:5},()=>{let K=yc(ee),j=new Ee(new Lo(.13,.21),K);return j.visible=!1,e.add(j),{l:j,m:K,st:null}}),ie=h(4,10);function ce(K){let j=Z.find(Le=>!Le.st);if(!j)return;let ne=h(0,Math.PI*2),he=Ja.r*Math.sqrt(l()),de=K||new X(Ja.c.x+Math.cos(ne)*he,h(Ja.y0,Ja.y1),Ja.c.z+Math.sin(ne)*he);j.st={t0:u,p0:de.clone(),fall:h(.55,.85),sway:h(.25,.5),per:h(1.3,2.2),ph:h(0,6),spin:h(2,5),drift:new Ce(h(.15,.45),h(-.15,.15)),landed:-1},j.m.uniforms.uColor.value.set(l()<.6?"#7d9a3c":l()<.5?"#b7a640":"#a7863a"),j.l.visible=!0,j.l.position.copy(de)}function re(){!o&&u>=ie&&(t.position.distanceTo(Ja.c)<70&&ce(),ie=u+h(6,16)),Z.forEach(K=>{let j=K.st;if(!j)return;let ne=u-j.t0;if(j.landed<0){let he=j.p0.y-j.fall*ne,de=j.p0.x+j.drift.x*ne+j.sway*Math.sin(ne*6.283/j.per+j.ph),Le=j.p0.z+j.drift.y*ne+j.sway*.6*Math.cos(ne*6.283/j.per+j.ph),$e=n(de,Le)+.03;K.l.position.set(de,Math.max(he,$e),Le),K.l.rotation.set(ne*j.spin,ne*j.spin*.7+j.ph,.9*Math.sin(ne*6.283/j.per+j.ph)),he<=$e&&(j.landed=u,K.l.rotation.set(-Math.PI/2+h(-.3,.3),0,h(0,6)))}else{let he=(u-j.landed)/6;K.m.uniforms.uAlpha.value=1-Xa(.5,1,he),he>1&&(K.st=null,K.l.visible=!1,K.m.uniforms.uAlpha.value=1)}})}let ge=1.45;function Ae(){let K=[],j=[],ne=[],he=[],de=[],Le=tt=>new st(tt),$e=Le("#f3f4f2"),zt=Le("#a4adb5"),kt=Le("#e9bd3c"),Co=Le("#1c1c1c");function _t(tt,Gt,So,Xt){return K.push(tt[0],tt[1],tt[2]),j.push(Gt.r,Gt.g,Gt.b),ne.push(So),he.push(Xt[0],Xt[1],Xt[2]),K.length/3-1}function co(tt,Gt,So,Xt,jt,yr,Cn=12,Gr=10,G0=0){let Eg=K.length/3;for(let Wr=0;Wr<=Gr;Wr++){let ba=Wr/Gr*Math.PI,Un=Math.cos(ba),Ba=Math.sin(ba);for(let W0=0;W0<=Cn;W0++){let mA=W0/Cn*Math.PI*2,O0=Ba*Math.cos(mA),U0=Ba*Math.sin(mA),bg=typeof yr=="function"?yr(O0,U0,Un):yr,pA=1-G0*Math.max(0,-Un);_t([O0*Xt*pA,Gt+U0*jt*pA,tt+Un*So],bg,-9,[O0/Xt,U0/jt,Un/So].map((Bg,jy,Ig)=>Bg/Math.hypot(...Ig)))}}for(let Wr=0;Wr<Gr;Wr++)for(let ba=0;ba<Cn;ba++){let Un=Eg+Wr*(Cn+1)+ba,Ba=Un+Cn+1;de.push(Un,Ba,Un+1,Un+1,Ba,Ba+1)}}co(0,0,.26,.062,.06,(tt,Gt)=>Gt>.35&&Math.abs(tt)<.85?zt:$e,12,10,.45),co(.265,.04,.06,.042,.045,(tt,Gt,So)=>So>.2&&Gt>.25&&Math.abs(tt)>.55&&Math.abs(tt)<.85?Co:$e,8,6),co(.345,.03,.05,.012,.016,kt,6,5);{let tt=K.length/3,Gt=[0,1,0];_t([0,.012,-.18],$e,-9,Gt),_t([-.065,.006,-.33],$e,-9,Gt),_t([.065,.006,-.33],$e,-9,Gt),_t([0,.006,-.315],$e,-9,Gt),de.push(tt,tt+1,tt+3,tt,tt+3,tt+2)}let Yt=ge/2,jo=.36,P0=tt=>tt<jo?.06+.04*tt/jo:.1-.62*(tt-jo),wg=tt=>tt<jo?-.12+.005*tt/jo:-.115-.3*(tt-jo);for(let tt of[1,-1]){let Gt=K.length/3,So=14;for(let Xt=0;Xt<=So;Xt++){let jt=.05+(Yt-.05)*Xt/So,yr=P0(jt),Cn=wg(jt),Gr=Math.max(0,(jt-(Yt-.16))/.16),G0=Cn+(yr-Cn)*Math.pow(Gr,1.5)*.92;_t([tt*jt,.03,yr],$e,tt*jt,[0,1,0]),_t([tt*jt,.03,G0],$e,tt*jt,[0,1,0])}for(let Xt=0;Xt<So;Xt++){let jt=Gt+2*Xt;de.push(jt,jt+1,jt+2,jt+1,jt+3,jt+2)}}for(let tt=0;tt<de.length;tt+=3){let[Gt,So,Xt]=[de[tt],de[tt+1],de[tt+2]];if(ne[Gt]===-9)continue;let jt=K[So*3]-K[Gt*3],yr=K[So*3+2]-K[Gt*3+2],Cn=K[Xt*3]-K[Gt*3],Gr=K[Xt*3+2]-K[Gt*3+2];yr*Cn-jt*Gr<0&&(de[tt+1]=Xt,de[tt+2]=So)}let Pr=new je;return Pr.setAttribute("position",new Pe(K,3)),Pr.setAttribute("color",new Pe(j,3)),Pr.setAttribute("span",new Pe(ne,1)),Pr.setAttribute("normal",new Pe(he,3)),Pr.setIndex(de),Pr.boundingSphere=new eo(new X,1),Pr}let be=`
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
        vWing = 1.; vSpan = s / ${(ge/2).toFixed(3)};
        float zl = s < WRIST ? 0.06 + 0.04 * s / WRIST : 0.10 - 0.62 * (s - WRIST);
        float zt = s < WRIST ? -0.12 + 0.005 * s / WRIST : -0.115 - 0.30 * (s - WRIST);
        vChord = clamp((zl - p.z) / max(zl - zt, 0.01), 0., 1.);
      }
      vN = normalize(mat3(modelMatrix) * n);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }`,ye=`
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
    }`,we=Ae(),Re=5,Me=new gt({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new X(.84,.24,.485).normalize()}},vertexShader:be,fragmentShader:ye,side:ot,fog:!1}),se=new Wt;se.visible=!1,e.add(se);let fe=Array.from({length:Re},()=>{let K=Me.clone(),j=new Ee(we,K);return j.frustumCulled=!1,se.add(j),{g:j,m:K,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:l()*6.28}}),xe=null,_e=h(6,12),ke=new X,rt=new X,ve=new X,He=new X,Ie=new X,qe=new X,J=new Ye,ue=new X(0,1,0),Se=new Zt,Ne=new X(0,0,1);function De(){t.getWorldDirection(A),A.y=0,A.lengthSq()<1e-6&&A.set(0,0,-1),A.normalize();let K=El.clone().sub(t.position).setY(0);K.lengthSq()<1&&K.copy(A),K.normalize();let j=new X(-K.z,0,K.x),ne=El.clone().addScaledVector(K,h(80,110)).addScaledVector(j,h(-5,15)).setY(0),he=l()<.35,de=El.clone().addScaledVector(j,he?h(2,16):h(24,34)).addScaledVector(K,h(-8,8)).setY(0),Le=2+Math.floor(l()*(Re-2)),$e=ne.distanceTo(de),zt=j.clone().multiplyScalar(.12).addScaledVector(K,-1).normalize(),kt=h(3.4,4.4),Co=h(5,9);xe={t0:u,n:Le,from:ne,mid:de,L1:$e,on:zt,speed:kt,hold:Co,h0:h(12,16),h1:h(9,13),dur:Co+3+($e+60)/kt},fe.forEach((_t,co)=>{_t.g.visible=co<Le,_t.r=h(5,10),_t.w=(l()<.75?1:-1)*h(6.5,8.5)/_t.r,_t.ph=h(0,6.28),_t.y=h(-2,2),_t.bout=u+h(0,6),_t.boutLen=h(1.6,3.2),_t.off=[h(-6,6),h(-6,6)]}),se.visible=!0}function ct(K,j,ne){let he=j-xe.hold,de=.3*j+(he<=0?0:he<6?xe.speed*he*he/12:xe.speed*(he-3)),Le=de<xe.L1?xe.from.clone().lerp(xe.mid,de/xe.L1):xe.mid.clone().addScaledVector(xe.on,de-xe.L1),$e=Math.min(1,de/xe.L1),zt=xe.h0+(xe.h1-xe.h0)*$e*$e*(3-2*$e),kt=K.ph+K.w*j;return ne.set(Le.x+K.off[0]+K.r*Math.cos(kt),zt+K.y+.8*Math.sin(j*.4+K.ph),Le.z+K.off[1]+K.r*Math.sin(kt))}function it(){if(!xe)if(!o&&u>=_e)De();else return;let K=u-xe.t0;if(K>xe.dur){xe=null,se.visible=!1,_e=u+h(25,50);return}for(let j=0;j<xe.n;j++){let ne=fe[j];ct(ne,K,ne.g.position),ct(ne,K-.1,ke),ct(ne,K+.1,rt),qe.subVectors(rt,ke).multiplyScalar(5),ve.copy(rt).add(ke).addScaledVector(ne.g.position,-2).multiplyScalar(100),J.lookAt(qe,Ie,ue),ne.g.quaternion.setFromRotationMatrix(J),He.setFromMatrixColumn(J,0),ne.g.quaternion.multiply(Se.setFromAxisAngle(Ne,-Math.atan2(ve.dot(He),9.8))),ne.g.scale.setScalar(Math.min(1.5,Math.max(1,ne.g.position.distanceTo(t.position)/90))),u>ne.bout+ne.boutLen&&(ne.bout=u+h(3,9),ne.boutLen=h(1.4,3));let he=Xa(ne.bout,ne.bout+.3,u)*(1-Xa(ne.bout+ne.boutLen-.3,ne.bout+ne.boutLen,u)),de=(u-ne.bout)*2.6*6.283+ne.flapPh,Le=Math.sin(de);ne.m.uniforms.uArm.value=.13+.03*Math.sin(u*.7+j)+he*.48*Le,ne.m.uniforms.uHand.value=-.22+he*(.3*Math.sin(de-.7)-.05)}}let Ze=new Wt,Ft=new gt({uniforms:{uSun:{value:new X(.84,.24,.48).normalize()}},vertexShader:"varying vec3 vN, vV; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 uSun; varying vec3 vN, vV;
      void main(){ vec3 n = normalize(vN); float f = pow(1. - abs(dot(n, vV)), 2.);
        float spec = pow(max(dot(reflect(-uSun, n), vV), 0.), 40.);
        vec3 c = mix(vec3(.18, .36, .26), vec3(.55, .78, .62), f) + vec3(1., .97, .9) * spec * 1.4;
        gl_FragColor = vec4(c, .55 + .4 * f + spec);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1}),at=(K,j,ne,he,de,Le=!1)=>new Xo(K,j,ne,he,1,Le).translate(0,de,0),le=ju([at(.038,.04,.17,14,0),at(.016,.038,.045,14,.1075,!0),at(.015,.016,.05,12,.155,!0)]),Ke=ju([at(.018,.018,.12,10,0),at(.0195,.0195,.008,10,0),at(.0135,.0125,.03,10,.185)],["#e8dcc0","#a8423a","#9a7350"]),Ue=new Wt;Ue.add(new Ee(Ke,new pt({vertexColors:!0})),new Ee(le,Ft)),Ue.rotation.z=Math.PI/2-.12,Ze.add(Ue);let et=yc(`
    vec2 q = abs(p - .5) * 2.;
    float s = max(1. - smoothstep(.0, .08, q.y) * 1. - q.x, 0.) + max(1. - smoothstep(.0, .08, q.x) - q.y, 0.);
    o.a = clamp(s + (1. - smoothstep(.0, .35, length(q))) * .8, 0., 1.);
    o.rgb = vec3(1., .98, .9);`,{},{blending:wA}),At=new Ee(new Lo(.4,.4),et);At.visible=!1,Ze.scale.setScalar(2.6),e.add(Ze,At),Ze.visible=!1;let Et=0,mo=`
    vec2 q = (p - .5) * 2.; float r = length(q * vec2(1., 2.6));
    float body = 1. - smoothstep(.30, .46, r);
    o.a = body * .34 * uAlpha; o.rgb = vec3(.10, .20, .17);`,bt=`
    vec2 q = (p - .5) * 2.; float r = length(q), an = atan(q.y, q.x);
    float rr = r + .006 * sin(an * 3. + uColor2.r * 30.) + .004 * sin(an * 5. - uColor2.r * 11.);
    float crest = exp(-pow((rr - .80) / .03, 2.)), trough = exp(-pow((rr - .73) / .04, 2.));
    o.a = (crest * .15 + trough * .12) * uAlpha * (1. - smoothstep(.92, 1., r));
    o.rgb = mix(vec3(.24, .31, .35), vec3(.86, .90, .92), crest / max(crest + trough, .001));`,mt=[0,1].map(()=>{let K=yc(bt);K.uniforms.uColor2.value.setRGB(l(),0,0);let j=new Ee(new Lo(1,1).rotateX(-Math.PI/2),K);return j.visible=!1,e.add(j),{r:j,m:K}}),Do=yc(mo),Dt=new Ee(new Lo(2.2,2.2).rotateX(-Math.PI/2),Do);Dt.visible=!1,e.add(Dt);for(let K of[...Ue.children,Dt,m.mesh,m.wings])K.userData.soon=!0;let qt=null,Bn=0,Yo=h(5,10),sn=[-1e9,-1e9],Hr=[new Ce,new Ce];function Hi(K){qt=K,_.setRipples(K)}let ya=new X(35,Tn,23);function Qs(K){if(o||(Et+=K),o&&!Ze.userData.shown){Ze.visible=!1,At.visible=!1,Dt.visible=!1,mt.forEach(co=>{co.r.visible=!1});return}let j=Et*.004,ne=ya.x+2*Math.sin(j*6.283)+.6*Math.sin(j*17.1),he=ya.z+1.2*Math.sin(j*12.566+.7)+.4*Math.cos(j*23.3),de=2*6.283*Math.cos(j*6.283),Le=1.2*12.566*Math.cos(j*12.566+.7);Ze.visible=!0;let $e=2*Math.PI/5.2,zt=2*Math.PI/2.3,kt=2*Math.PI/3.7;if(Ze.position.set(ne,Tn+.005+.01*Math.sin(u*$e)+.003*Math.sin(u*zt+1),he),Ze.rotation.set(.012*Math.sin(u*$e+1.4),Math.atan2(-Le,de)+.6*Math.sin(u*.05),.03*Math.sin(u*kt+.5)),Dt.visible=!0,Dt.position.set(ne,Tn+.006,he),Dt.rotation.y=Ze.rotation.y,Do.uniforms.uAlpha.value=1,u>=Yo&&(Bn=1-Bn,sn[Bn]=u,Yo=u+h(7,14),Hr[Bn].set(ne,he),qt&&qt[4+Bn].set(ne,he,.5,.25)),qt)for(let co of[0,1]){let Yt=u-sn[co];Yt>4?qt[4+co].w=0:qt[4+co].z=.5+Yt}for(let co of[0,1]){let Yt=u-sn[co],jo=mt[co];if(jo.r.visible=Yt>=0&&Yt<4,jo.r.visible){let P0=.45+.42*Yt;jo.r.position.set(Hr[co].x,Tn+.005,Hr[co].y),jo.r.scale.setScalar(P0/.8*2),jo.m.uniforms.uAlpha.value=.6*Math.min(1,Yt*3)*(1-Yt/4)}}let Co=Math.max(0,Math.sin(u*.9))**24,_t=t.position.distanceTo(Ze.position);At.visible=Co>.02&&_t<160,At.visible&&(At.position.copy(Ze.position).y+=.13,At.quaternion.copy(t.quaternion),At.scale.setScalar((.6+.4*Co)*Math.max(1,_t/25)),et.uniforms.uAlpha.value=Co)}let In=null,Rs=!1;function wa(){let K=t.position,j=(!o||Rs)&&!oe&&K.x>6&&K.x<39&&K.y<9&&Math.abs(K.z)<18;if(!In&&j){let ne=Yu(361),he=[];for(let Le=0;Le<(r?44:92);Le++){let $e=12+17*ne(),zt=15*ne()-8,kt=n($e,zt);kt>.2&&he.push($e,kt+.33,zt)}if(!he.length)return;let de=new je;de.setAttribute("position",new Pe(he,3)),de.computeBoundingSphere(),de.boundingSphere.radius+=2.5,In=new XA(de,new gt({uniforms:{seconds:{value:u}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),In.name="meadow_seeds",e.add(In)}In&&(In.visible=j,In.material.uniforms.seconds.value=u)}let ks=Ru(e),Ea=new Ce,Ts=h(9,16);function Ds(K){let j=a?.();j&&Math.hypot(j.x,j.y)>.001?Ea.set(j.x,j.y).normalize():Ea.set(.8,.6);for(let ne=0;ne<8;ne++){let he=Qu(K??s(3.5,6.5,.7),Ea,n,I,Tn);if(he)return ks.start(u,he,Ea,h(0,6)),!0;if(K)break}return!1}function zs(){if(!o&&u>=Ts){let K=t.position,j=!I(K.x,K.z)&&K.y<n(K.x,K.z)+7;Ts=u+(j&&Ds()?h(32,70):h(4,9))}ks.update(u)}function _s(K){m.held||(m.clock.value=u%512,z(K),Q(),L(),m.show())}function Ni(K){o||(u+=K),wa(),_s(K),$(o?0:K),re(),zs(),it(),Qs(K)}function Bt(K,j){K==="seeds"?(Rs=!0,wa()):K==="butterflies"?v(j&&new X(...j)):K==="bees"?R=!0:K==="settle"?d.forEach((ne,he)=>{let de=g.filter(Le=>Le[3]>1)[he*9+3];de&&(b=!0,ne.goal=new X(...de),ne.pos.set(de[0],de[1]+.012,de[2]),ne.yaw=he*2.1,y(ne,de),ne.sat=.001,ne.stay=1e6,ne.pos.y=de[1])}):K==="dragonflies"?H(j&&new X(...j)):K==="fish"?te(j&&new X(...j)):K==="leaf"?ce(j&&new X(...j)):K==="petals"?Ds(j&&new X(...j)):K==="flock"?De():K==="bottle"&&(Ze.userData.shown=!0,j&&(Et=j[0]*250))}function Nr(K){u+=K,wa(),_s(K),$(K),re(),zs(),it(),Qs(0)}return{update:Ni,show:Bt,step:Nr,setRipples:Hi,setQuiet:ae,setKeepOut(K){I=K},setPerches(K){g=K},insects:m,get t(){return u},leap:_,parts:{flies:d,darters:M,bees:C,fish:_.fish,leaves:Z,flock:se,bottle:Ze},get bottleAt(){return Ze.position.toArray().map(K=>+K.toFixed(2))}}}var un={at:[-3.785,10.4,-1.965],puffs:44,rise:4.3,drift:7.5,near:44,far:72,life:17},ea=e=>e.toFixed(3),Z3=`attribute vec2 how; uniform vec3 uFlow; uniform float uClock; varying vec2 vAt, vSun; varying vec3 vOwn;
void main() {
  float turn = uClock / ${ea(un.life)} + how.x, p = fract(turn), born = floor(turn) * 7.31 + how.y * 13.7, s = (exp(2.1 * p) - 1.) / ${ea(Math.exp(2.1)-1)}, a = uClock - p * ${ea(un.life)};

  vec2 way = uFlow.xy, across = vec2(-way.y, way.x);
  float up = ${ea(un.rise)} * (1. - exp(-2.1 * s)) / ${ea(1-Math.exp(-2.1))} * mix(1.25, 1., min(uFlow.z, 1.4)), off = ${ea(un.drift)} * uFlow.z * pow(s, 1.55), sway = s * (.62 * sin(a * .61) + .28 * sin(a * 1.13 + 1.7)), r = mix(.17, 1.02, pow(s, .74));
  vec3 c = vec3(${un.at.map(ea).join(", ")}) + vec3(way.x, 0., way.y) * (off + .30 * sway) + vec3(across.x, 0., across.y) * sway + vec3(0., up + .30 * s * sin(a * .47 + .6), 0.);
  vec4 e = viewMatrix * vec4(c, 1.); e.xy += position.xy * r; vAt = position.xy; vOwn = vec3(s, born, smoothstep(0., .05, p) * (1. - smoothstep(.34, .98, p)));
  vSun = (viewMatrix * vec4(.840, .242, .485, 0.)).xy; gl_Position = projectionMatrix * e;
}`,ev=`uniform float uShow; varying vec2 vAt, vSun; varying vec3 vOwn;
float sHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float sNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(sHash(i), sHash(i + vec2(1., 0.)), u.x), mix(sHash(i + vec2(0., 1.)), sHash(i + 1.), u.x), u.y); }
void main() {
  float d = length(vAt); if (d > 1.) discard;
  float n = sNoise(vAt * 1.5 + vOwn.y * vec2(3.1, 1.7) + 40.), torn = smoothstep(.05, .75, vOwn.x), a = 1. - smoothstep(.15, 1., d + (n - .5) * .9 * torn);
  a *= mix(1., smoothstep(.25, .75, n), .75 * torn) * (1. - smoothstep(.8, 1., d)) * vOwn.z * uShow * .32; if (a < .004) discard;
  gl_FragColor = vec4(mix(vec3(.50, .42, .47), vec3(1.02, .87, .68), smoothstep(-.60, .60, dot(vAt, vSun) + (n - .5) * .5)), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function tv(e=un.puffs){let t=[],n=[],o=[];for(let a=0;a<e;a++){let c=a*4;t.push(-1,-1,0,1,-1,0,1,1,0,-1,1,0);for(let l=0;l<4;l++)n.push(a/e,a*.618%1);o.push(c,c+1,c+2,c,c+2,c+3)}let r=new je;return r.setAttribute("position",new Pe(t,3)),r.setAttribute("how",new Pe(n,2)),r.setIndex(o),r}function Xu({scene:e,camera:t,wind:n,still:o=!1}){let r={uFlow:{value:new X(.92,.39,1)},uClock:{value:40},uShow:{value:0}},a=new X(...un.at),c=un.life*300,l=new Ee(tv(),new gt({uniforms:r,vertexShader:Z3,fragmentShader:ev,transparent:!0,depthWrite:!1,fog:!1}));l.name="chimney smoke",l.frustumCulled=!1,l.renderOrder=2,l.visible=!1,e.add(l);let h=r.uFlow.value,u={mesh:l,still:o,update:i},A=1;return u;function i(s){let m=t.position.distanceTo(a),d=u.still?0:1-Math.min(1,Math.max(0,(m-un.near)/(un.far-un.near)));if(l.visible=d>0,!l.visible)return;let g=n.gust.value,p=Math.hypot(g.x,g.y)||1;A+=(Math.min(1.6,n.on?n.spd.value/1.8:0)-A)*Math.min(1,s*.25),h.set(g.x/p,g.y/p,A),r.uClock.value+=s,r.uClock.value>c*2&&(r.uClock.value-=c),r.uShow.value=d*d*(3-2*d)}}function bl(e,t){if(!t)return!1;let{x:n,y:o,z:r}=e.position,a=t(n,r);return a>.04&&o-a>.8&&o-a<4.4}var Ks=new X;function ov(e,t,n){let{x:o,y:r,z:a}=e;if(r<Math.max(.04,n(o,a))+.68)return!1;if(!t)return!0;let c=t.trunk;if(c&&Math.hypot(o-c.x,a-c.z)<(r>c.top-3?6.8:c.r+.35))return!1;for(let l of t.lines){let h=l.bx-l.ax,u=l.bz-l.az,A=Tt.clamp(((o-l.ax)*h+(a-l.az)*u)/(h*h+u*u||1),0,1);if(Math.hypot(o-l.ax-h*A,a-l.az-u*A)<l.r+.35)return!1}for(let{inv:l,bb:h}of t.boxes)if(Ks.copy(e).applyMatrix4(l),Ks.x>h.min.x&&Ks.x<h.max.x&&Ks.z>h.min.z&&Ks.z<h.max.z)return!1;return!0}function $u(e,t,n,o,r){if(!bl(e,t))return null;let a=e.position,c=e.getWorldDirection(new X);if(Math.abs(c.y)>.78)return null;let l=Tt.clamp(c.y*2.6,-.66,.52);c.setY(0).normalize();let h=new X(-c.z,0,c.x),u=[[-9,9,2.2],[-4,6,.82],[-1.4,4,.18],[.32,3.2,-.15],[2.45,1.7,.13],[3,-.4,.69],[1.7,-2.6,.94],[-1.6,-2.8,.51],[-3,.2,-.04],[-2.3,2.6,-.4],[.15,3.8,.03],[2.5,4.6,.88],[5.7,6.5,2.1],[13,15,4.6]],A=[[-8,.5,2.1],[-5,3.4,.85],...u.slice(2,12),[5.4,4.6,2.1],[9,1,3.8]],i=[[-6,8,1.7],[-2.3,5.2,.54],[0,3.3,-.08],[2.8,3.5,.21],[3.6,5,.91],[2.4,6.4,.69],[.15,5.6,-.4],[-2.8,5.2,.15],[-8,10,3.3]];for(let s of[u,A,i])for(let m of[o,-o]){let d=s.map(([b,E,v])=>a.clone().addScaledVector(c,E*r).addScaledVector(h,b*m*r).setY(a.y+l+v)),g=new e1(d),p=g.getLength(),I=Math.ceil(p/.22),w=!0,x=new X;for(let b=0;b<=I;b++)if(g.getPointAt(b/I,x),x.distanceTo(a)<2.25||!ov(x,n,t)){w=!1;break}if(w)return{curve:g,length:p,kind:s===i?"skim":"orbit"}}return null}function Zu(e,t){let n=[],o=[],r=new X,a=s=>.6436*(s.x+1.75)-.7654*(s.z+4.387),c=-1/0;if(e.traverse(s=>{if(!s.isMesh||!s.geometry.attributes.position?.array)return;let m=s.material?.name||"";if(m===t.materials.roofPaint1||m===t.materials.roofPaint2){s.updateWorldMatrix(!0,!1);let d=s.geometry.attributes.position,g=s.matrixWorld,p=g.elements,I=p[1]===0&&p[9]===0;if(n.push({p:d,world:g,upright:I}),I)for(let w=0;w<d.count;w++)c=Math.max(c,d.getY(w)*p[5]+p[13]);else for(let w=0;w<d.count;w++)c=Math.max(c,r.fromBufferAttribute(d,w).applyMatrix4(g).y)}else m.startsWith(t.prefixes.houseChimney)&&(s.updateWorldMatrix(!0,!1),o.push(a(new lt().setFromObject(s).getCenter(r))))}),!Number.isFinite(c))return null;let l=[],h=[],u=c-.08,A=1/0,i=-1/0;for(let{p:s,world:m,upright:d}of n){let g=m.elements;for(let p=0;p<s.count;p++){if(d&&s.getY(p)*g[5]+g[13]<=u||(r.fromBufferAttribute(s,p).applyMatrix4(m),r.y<=u))continue;let I=a(r);l.push({x:r.x,y:r.y,z:r.z,a:I}),A=Math.min(A,I),i=Math.max(i,I)}}for(let s=A+.8;s<=i-.8;s+=.3){if(o.some(p=>Math.abs(p-s)<1))continue;let m=new X,d=0,g=-1/0;for(let p of l)Math.abs(p.a-s)>=.06||(m.add(p),g=Math.max(g,p.y),d++);d&&h.push(m.divideScalar(d).setY(g))}return{spots:h,yaw:Math.atan2(.7654,.6436)}}var nv=new X(.84,.24,.485).normalize(),ta=1.9,Dn=(e,t,n)=>e+(t-e)*n,Mt=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)},rv=`varying vec3 vN, vL, vW; varying vec2 vUv;
  void main(){ vL = position; vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,av=`uniform vec3 uKey, uCol, uCol2; uniform int uMode; uniform float uBlink; varying vec3 vN, vL, vW; varying vec2 vUv;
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
  }`;function Zn(e,t=0,n=e){return new gt({uniforms:{uKey:{value:nv},uCol:{value:new st(e)},uCol2:{value:new st(n)},uMode:{value:t},uBlink:{value:0}},vertexShader:rv,fragmentShader:av,side:ot})}function sv(){let e=[[0,-10,0,15],[9,-12,4,25],[16,-13,11,33],[23,-14,20,37],[29,-16,30,39],[35,-18,40,40],[41,-20,50,40],[47,-22,61,39],[53,-23,73,38],[59,-24,85,35],[65,-24,97,32],[72,-23,109,28],[79,-21,121,22],[88,-18,129,15],[97,-14,133,8],[106,-9,127,0],[113,-5,113,-5]],t=[0,.065,.22,.44,.68,.86,1,.86,.68,.44,.22,.065],n=[],o=[],r=[],a=t.length;for(let l=0;l<e.length-1;l++){let h=e[l],u=e[l+1],A=u[2]-h[2],i=u[3]-h[3],s=Math.hypot(A,i);for(let m of[0,.21,.54,.82,1]){let d=h[0]+m*(u[0]-h[0]),g=h[1]+m*(u[1]-h[1]),p=Math.sin(m*Math.PI),I=Mt(6,14,l),w=(1-p)*(.75+3.5*I),x=h[2]+m*A+w*i/s,b=h[3]+m*i-w*A/s,E=Math.min(1,(l+m)/2,(16-l-m)/1.5);for(let v=0;v<a;v++){let f=t[v],y=v<=a/2,B=Math.sin(Math.PI*f),C=(y?1:-1)*5.2*Math.sqrt(B)*(1-f)**2,S=4.4*B+C+p*(.58+I*.41)*f,Q=3.2*Math.sin(d*.042)-.034*d,R=Mt(.82,1,f)*(.5-m)*(.04+.21*I),z=n.length/3;if(n.push((d+(x-d)*f+A*R)*.001,(Q+E*S)*.001,(g+(b-g)*f+i*R)*.001),o.push(l+m,f),m>0){let M=v===a-1?z-v:z+1;r.push(z-a,M-a,z,z,M-a,M)}}}}let c=new je;return c.setAttribute("position",new Pe(n,3)),c.setAttribute("uv",new Pe(o,2)),c.setIndex(r),c.computeVertexNormals(),c.boundingSphere=new eo(new X,.16),c}var iv=`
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
  }`;function cv(){let e=new Lo(1,1,16,5),t=e.attributes.position,n=e.attributes.uv;for(let o=0;o<t.count;o++){let r=2*n.getX(o)-1,a=n.getY(o),c=.051+.009*Math.abs(r)-.002*Math.cos(8*Math.PI*r);t.setXYZ(o,r*(.011+.011*a),.004*r*r-.003*a*(1-a),a*c)}return e.computeVertexNormals(),e}function lv(){let e=[],t=[],n=[];for(let r of[-1,1])for(let a=0;a<=20;a++){let c=a/20,l=Math.sqrt(1-(2*c-1)**2)*(1.22-.71*c);for(let h=0;h<=10;h++){let u=h/5-1,A=-.032+.105*c,i=u*l*.68+.21-.24*c,s=Math.max(.035*Math.sqrt(Math.max(0,1-(A/.062)**2)),.028-.021*c*c)+.0048*l*(1-u*u);e.push(r*s*Math.cos(i),s*Math.sin(i),A),t.push(c,h/10);let m=t.length/2-1;a&&h&&n.push(m-12,m-1,m,m-12,m,m-11)}}let o=new je;return o.setAttribute("position",new Pe(e,3)),o.setAttribute("uv",new Pe(t,2)),o.setIndex(n),o.computeVertexNormals(),o}function ed({scene:e,camera:t,groundY:n,obstacles:o,visitsAllowed:r=()=>!0,still:a=!1,seed:c=Math.random()*1e9|0}){let l=c>>>0,h=()=>{l=l+1831565813>>>0;let se=l;return se=Math.imul(se^se>>>15,se|1),se^=se+Math.imul(se^se>>>7,se|61),((se^se>>>14)>>>0)/4294967296},u=(se,fe)=>se+(fe-se)*h(),A="#f4b410",i="#ffe39b",s=new Wt,m=new Wt,d=new Wt,g=new Wt;s.add(m);let p=new Ee(new ka(1,28,20),Zn(A,1,i));p.scale.set(.034,.034,.062),m.add(p),m.position.set(0,.05,0),d.position.set(0,.028,-.048),m.add(d);let I=new Ee(new ka(1,24,18),Zn(A,2));I.scale.set(.028,.027,.03),d.add(I);let w=new Ee(new J0(.0095,.02,16),Zn("#e9ab88",6));w.rotation.x=-Math.PI/2,w.position.set(0,-.003,-.036),d.add(w);let x=[];for(let se of[-1,1]){let fe=new Ee(new ka(.0063,18,14),Zn("#0b0908",5));fe.position.set(se*.0205,.004,-.0148),d.add(fe),x.push(fe)}let b=new Ee(lv(),Zn(A,7));m.add(b);let E=sv(),v=Zn(A,3),f=new Ct;v.uniforms.uPose={value:f},v.vertexShader=iv;let y=[-1,1].map(se=>{let fe=new Ee(E,v);return fe.position.set(se*.016,.011,-.015),fe.scale.x=se,m.add(fe),fe});g.position.set(0,.008,.05),m.add(g),g.add(new Ee(cv(),Zn("#111",4)));let B=Zn("#a98478"),C=new Xo(.0013,.0022,1,6).translate(0,.5,0).rotateX(-Math.PI/2),S=Zn("#2a2220"),Q=[-1,1].map(se=>{let fe=new Ee(new Xo(.0024,.0028,.032,6),B);fe.position.set(se*.012,.016,.002),s.add(fe);for(let[xe,_e]of[[-.42,.017],[0,.02],[.42,.017],[Math.PI,.013]]){let ke=new Ee(C,B);ke.scale.set(1,1,_e),ke.position.set(0,-.0145,0),ke.rotation.set(0,xe+se*.08,0,"YXZ");let rt=new Ee(new J0(.0011,.004,5).rotateX(-Math.PI/2-.35),S);rt.position.set(0,-2e-4,-1),rt.scale.set(1,1,1/_e),ke.add(rt),fe.add(ke)}return fe});s.scale.setScalar(ta),s.visible=!1,e.add(s);function R(se,fe,xe=0){let _e=fe*se,ke=Mt(-.28,.92,xe)*se;f.set(se,_e,(-.13-.46*xe-.17*fe)*se,ke);for(let rt of y)rt.visible=se>.002;b.scale.x=1-.32*Mt(.04,.61,se),b.visible=se<.65}let z=null,M=[],k=0;function D(se){z={...se,p:se.c.clone()}}function T(se,fe){M=se.map(xe=>xe.clone().setY(xe.y+H)),k=fe}let H=(.0022-.0015)*ta+3e-4;function L(se){let fe=z.bins.reduce((_e,ke)=>Math.abs(ke.a-se)<Math.abs(_e.a-se)?ke:_e,z.bins[0]),xe=Math.max(...z.bins.filter(_e=>Math.abs(_e.a-fe.a)<=.07).map(_e=>_e.y));return z.c.clone().addScaledVector(z.along,fe.a).addScaledVector(z.front,fe.f).setY(xe+H)}let _=()=>{let se=z.bins.map(fe=>fe.a);return[Math.min(...se)+.15,Math.max(...se)-.15]},F=0,P="away",N={},G=u(18,35),O=!1,V=new X,U=new X,q=(se,fe,xe,_e,ke)=>ke.set(0,0,0).addScaledVector(se,(1-_e)*(1-_e)).addScaledVector(fe,2*_e*(1-_e)).addScaledVector(xe,_e*_e),W=()=>Math.atan2(-z.front.x,-z.front.z);function Y(se,fe,xe,_e,ke){let rt=fe.clone().lerp(se,.45);rt.y=Math.max(fe.y,se.y)+1,P="in",N={t0:F,fromYaw:N.yaw,look:N.look,tilt:N.tilt,dur:ke,from:se.clone(),ctrl:rt,spot:fe,yaw:xe,where:_e,crouch:_e==="roof"?.22:0},s.visible=!0}function te(){if(!z)return!1;let[se,fe]=_(),xe=L(u(se,fe)),_e=z.front.clone().applyAxisAngle(new X(0,1,0),u(-1.2,1.2)),ke=xe.clone().addScaledVector(_e,u(14,20));return ke.y+=u(3,6),Y(ke,xe,W()+u(-.6,.6),"bench",u(2.6,3.4)),!0}function oe(se,fe,xe){P="perch",N={t0:F,dur:xe==="roof"?u(120,240):u(9,16),spot:se.clone(),yaw:fe,where:xe,hop:null,nextAct:F+u(.4,1),look:0,lookTo:0,tailK:0,tilt:0,tiltTo:0}}function ae(){let se=M[Math.floor(h()*M.length)].clone();Y(N.spot,se,k+(h()<.5?0:Math.PI)+u(-.4,.4),"roof",u(2.4,3))}function $(){let se=N.spot.clone().sub(t.position).setY(0).normalize().applyAxisAngle(new X(0,1,0),u(-.8,.8)),fe=N.spot.clone().addScaledVector(se,u(24,32));fe.y+=u(5,9);let xe=N.spot.clone().lerp(fe,.35);xe.y=N.spot.y+.6,P="out",N={t0:F,fromYaw:N.yaw,look:N.look,tilt:N.tilt,dur:u(2.8,3.6),from:N.spot.clone(),ctrl:xe,to:fe,crouch:.22}}function ee(se){let fe=se/N.crouch;m.rotation.z=0;let _e=Math.atan2(N.from.x-N.ctrl.x,N.from.z-N.ctrl.z)-N.fromYaw;s.rotation.y=N.fromYaw+Math.atan2(Math.sin(_e),Math.cos(_e))*Mt(0,1,fe),s.position.copy(N.from);for(let ke of Q)ke.visible=!0;s.position.y-=.02*Math.sin(fe*Math.PI),m.rotation.set(.42-.35*fe,0,0),d.rotation.set(-.38*(1-fe),N.look*(1-fe),N.tilt*(1-fe)),g.rotation.set(-.05+.1*fe,0,0),R(.55*fe,.65*fe)}function Z(se,fe,xe,_e){let ke=(se+.12)%.62,rt=se*Math.PI*2*5/.62+.82,ve=Mt(0,.12,ke)*(1-Mt(.414,.55,ke)),He=N.crouch?1-Mt(0,.065,se):0,Ie=_e?Mt(.825,.91,fe):0,qe=_e?Mt(.94,1,fe):0,J=(se-.825*N.dur)*30,ue=Dn(Dn(Math.sin(rt),.65,He),.56+.43*Math.sin(J),Ie),Se=Dn(Math.cos(rt),.43*Math.cos(J),Ie)*(1-He),Ne=Dn(Dn(ve,.55,He),1,Ie)*(1-qe),De=P==="visit"?Mt(.18,.235,fe)*(1-Mt(.28,.335,fe)):0;R(Dn(Ne,.94,De),Dn(ue,.21,De),Se*(1-De));let ct=.05*Math.sin(2*Math.PI*ke/.62-.78);if(s.position.y+=ct*(1-Ie)*Mt(0,.1,se),xe.lengthSq()>1e-10&&(s.rotation.y=Math.atan2(-xe.x,-xe.z)),Ie){let Ze=N.yaw-s.rotation.y;s.rotation.y+=Math.atan2(Math.sin(Ze),Math.cos(Ze))*Mt(.845,.984,fe)}let it=Dn(.05-.13*(1-ve),.86-.44*qe,Ie);m.rotation.set(it,0,0),g.rotation.set(Dn(.05,.33-.38*qe,Ie),0,0),g.scale.x=1+.43*Ie*(1-qe);for(let Ze of Q)Ze.visible=_e&&fe>.902;d.rotation.set((-.65+.27*qe)*Ie,0,0)}let ie=7,ce=0,re=new X,ge=new X,Ae=new X;function be(){let se=$u(t,n,o,h()<.5?1:-1,u(.93,1.13));return se?(P="visit",N={...se,t0:F,dur:se.length/u(4.7,5.7),dodge:0},s.visible=!0,!0):!1}function ye(se,fe){let xe=Math.min(1,se/N.dur),_e=N.curve,ke=xe+.034*Math.sin(4*Math.PI*xe);_e.getPointAt(ke,s.position),_e.getPointAt(Math.max(0,ke-.018),re),_e.getPointAt(Math.min(1,ke+.018),ge),U.subVectors(ge,re).normalize(),re.subVectors(s.position,re).normalize(),ge.sub(s.position).normalize();let rt=Tt.clamp(2.3*(re.z*ge.x-re.x*ge.z),-.8,.8),ve=Math.hypot(t.position.x-s.position.x,t.position.z-s.position.z),He=(1-Mt(.9,2.3,ve))*Math.max(0,t.position.y+1.7-s.position.y);N.dodge+=(Math.min(2.6,He)-N.dodge)*(1-Math.exp(-fe*9)),s.position.y+=N.dodge,Z(se,xe,U,!1);let Ie=rt*Mt(0,.08,xe)*(1-Mt(.88,1,xe));m.rotation.z=Ie,m.rotation.x+=Math.asin(Tt.clamp(U.y,-.65,.65))*.81,g.rotation.y=.27*Ie,g.scale.x=1+.42*Math.abs(Ie);let qe=(1-Mt(3,6,ve))*Mt(0,.7,se);Ae.subVectors(t.position,s.position).normalize(),d.rotation.y=.76*qe*(U.z*Ae.x-U.x*Ae.z),d.rotation.z=-Ie*.71,d.rotation.x=-.22*U.y+qe*.33*Ae.y,s.scale.setScalar(ta*Mt(0,.075,xe)*(1-Mt(.9,1,xe))),xe>=1&&(s.visible=!1,s.scale.setScalar(ta),P="away",G=F+u(8,17),ie=F+u(50,90))}function we(se){if(a||(F+=se),a&&!O){s.visible=!1;return}if(P==="away"){if(!a&&z&&F>=ie&&F>=ce&&r()&&(ce=F+3,be())){ye(0,0);return}!a&&F>=G&&!te()&&(G=F+10);return}let fe=F-N.t0,xe=(fe+.13*Math.sin(.83*fe))%4.7,_e=P==="perch"?Mt(2.33,2.4,xe)*(1-Mt(2.4,2.51,xe)):0;I.material.uniforms.uBlink.value=_e;for(let ke of x)ke.scale.y=1-.85*_e;if(P==="visit"){ye(fe,se);return}if(P==="in"){if(fe<N.crouch){ee(fe);return}let ke=Math.min(1,(fe-N.crouch)/N.dur),rt=1-Math.pow(1-ke,1.6);q(N.from,N.ctrl,N.spot,rt,V),q(N.from,N.ctrl,N.spot,Math.min(1,rt+.02),U),U.sub(V),s.position.copy(V),Z(fe-N.crouch,ke,U,!0),ke>=1&&oe(N.spot,N.yaw,N.where);return}if(P==="perch"){if(g.scale.x=1,Q.forEach(Ie=>{Ie.visible=!0}),F>=N.nextAct){let Ie=h();if(Ie<.45)N.lookTo=u(-1,1);else if(Ie<.62)N.tiltTo=u(-.45,.45);else if(Ie<.85&&!N.hop)if(N.where==="bench"){let qe=N.spot.clone().sub(z.c).dot(z.along)+u(.1,.22)*(h()<.5?-1:1),[J,ue]=_();qe>J&&qe<ue&&(N.hop={t0:F,from:N.spot.clone(),to:L(qe),turn:h()<.3?Math.PI*(h()<.5?1:-1)*.5:0})}else N.hop={t0:F,from:N.spot.clone(),to:N.spot.clone(),turn:Math.PI*(h()<.5?1:-1)*u(.3,1)};else N.tailK=1;N.nextAct=F+u(.35,1.4)}N.look+=(N.lookTo-N.look)*Math.min(1,se*14),N.tilt+=(N.tiltTo-N.tilt)*Math.min(1,se*10),N.tailK=Math.max(0,N.tailK-se*5);let ke=0,rt=0;if(N.hop){let Ie=(F-N.hop.t0)/.24;Ie>=1?(N.spot.copy(N.hop.to),N.yaw+=N.hop.turn,N.hop=null):(s.position.lerpVectors(N.hop.from,N.hop.to,Ie),ke=.05*Math.sin(Ie*Math.PI),rt=.35*Math.sin(Ie*Math.PI),s.rotation.y=N.yaw+N.hop.turn*Ie)}if(N.hop||(s.position.copy(N.spot),s.rotation.y=N.yaw),s.position.y+=ke,m.position.y=.05+.003*Math.sin(F*2.2),R(rt,.3*rt),m.rotation.set(.42+.03*Math.sin(F*2.2),0,0),d.rotation.set(-.38+.05*Math.sin(F*1.3),N.look,N.tilt),g.rotation.set(-.05-.45*Math.sin(N.tailK*Math.PI),0,0),!N.hop){let Ie=fe%8.4,qe=(ct,it)=>1-Mt(0,it,Math.abs(Ie-ct)),J=qe(1.28,.19)+.81*qe(1.69,.16),ue=Mt(1.9,2.24,Ie)*(1-Mt(3.23,3.61,Ie)),Se=qe(5.28,.45),Ne=ue*(1-Mt(3,14,t.position.distanceTo(N.spot)));Ae.subVectors(t.position,s.position).normalize();let De=Math.atan2(-Ae.x,-Ae.z)-N.yaw;m.rotation.x-=.91*J,m.position.y-=.01*J,d.rotation.x-=.36*J,d.rotation.y=Dn(d.rotation.y,Tt.clamp(Math.atan2(Math.sin(De),Math.cos(De)),-1,1),Ne),d.rotation.z+=.32*ue,g.rotation.x-=.31*J,m.rotation.z=.095*Se*Math.sin(Ie*41),Se&&R(Se*(.27+.095*Math.sin(Ie*38)),.44)}let ve=t.position.distanceTo(N.spot)<(N.where==="roof"?9:3.2),He=N.where==="roof"&&fe>14&&F>ie&&r()&&bl(t,n);!a&&!N.hop&&(fe>N.dur||ve||He)&&(N.where==="bench"&&M.length?ae():$());return}if(P==="out"){if(fe<N.crouch){ee(fe);return}let ke=Math.min(1,(fe-N.crouch)/N.dur),rt=Math.pow(ke,1.3);q(N.from,N.ctrl,N.to,rt,V),q(N.from,N.ctrl,N.to,Math.min(1,rt+.02),U),U.sub(V),s.position.copy(V),Z(fe-N.crouch,ke,U,!1),s.scale.setScalar(ta*Math.min(1,(1-ke)*6)),ke>=1&&(P="away",s.visible=!1,s.scale.setScalar(ta),G=F+u(45,110),ce=F+5)}}function Re(se="perch",fe=0){if(O=!0,s.visible=!0,s.scale.setScalar(ta),se==="visit")return be()?(N.t0=F-fe*N.dur,we(0),!0):(s.visible=!1,P="away",!1);z&&(se==="in"?(te(),N.t0=F-fe*N.dur):se==="roof"&&M.length?(oe(M[Math.floor(M.length/2)],k,"roof"),N.dur=1e9):se==="toroof"?(oe(L(0),W()-.5,"bench"),ae(),N.t0=F-fe*(N.dur+N.crouch)):(oe(L(0),W()-.5,"bench"),N.dur=1e9),we(0))}function Me(se){F+=se,we(0)}return{update:we,show:Re,step:Me,setPerch:D,setRoof:T,root:s,get state(){return P},get where(){return P==="away"?void 0:N.where||N.kind},get roofSpots(){return M}}}var td=`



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
`;function wc(e,t){let[n,o]=t.transition,r=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*r*r*(3-2*r))}function fv(e,t,n){let o=n.originalGround,r=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),a=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),c=Math.min(o.N-2,Math.floor(r)),l=Math.min(o.N-2,Math.floor(a)),h=r-c,u=a-l,A=o.h[l*o.N+c],i=o.h[l*o.N+c+1],s=o.h[(l+1)*o.N+c],m=o.h[(l+1)*o.N+c+1];return(A+(i-A)*h)*(1-u)+(s+(m-s)*h)*u}function od(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[a,c]of Object.entries(n.offsets)){let l=e.getObjectByName(a);if(!l)throw Error("Missing grounded landmark: "+a);let h=new t.Vector3(0,c,0);if(l.parent){let u=l.parent.matrixWorld.clone().invert();h.applyMatrix3(new t.Matrix3().setFromMatrix4(u))}l.position.add(h)}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let r=new t.Vector3;o.traverse(a=>{if(!a.isMesh)return;let c=a.material.name==="WEB_island_mat",l=a.matrixWorld.clone().invert(),h=a.geometry.attributes.position;for(let u=0;u<h.count;u++){if(r.fromBufferAttribute(h,u).applyMatrix4(a.matrixWorld),c)r.y=wc(r.y,n);else{let A=fv(r.x,r.z,n);r.y+=wc(A,n)-A}r.applyMatrix4(l),h.setXYZ(u,r.x,r.y,r.z)}h.needsUpdate=!0,c&&a.geometry.computeVertexNormals(),a.geometry.computeBoundingBox(),a.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function nd(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let n=366,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function r(l,h,u,A,i,s){t.beginPath(),t.moveTo(l,h),t.lineTo(u,A),t.lineWidth=i,t.strokeStyle=s,t.stroke()}function a(l,h,u,A,i){let s=Math.hypot(u-l,A-h),m=(o()-.5)*i*.79;t.save(),t.translate(l,h),t.rotate(Math.atan2(A-h,u-l));let d=p=>m*4*p*(1-p),g=47+o()*24;for(let p of[-1,1]){let I=p<0?1.21:.85,w=i*(.84+.26*o()),x=v=>w*Math.pow(Math.sin(Math.PI*v),.69)*(1.19-.46*v);t.beginPath(),t.moveTo(0,0);for(let v=1;v<=20;v++){let f=v/20;t.lineTo(f*s,d(f)+p*x(f)*(v%2?.91+o()*.075:1))}t.quadraticCurveTo(s*.5,m*2,-1,0);let b=t.createLinearGradient(0,0,s,0),E=(v,f,y)=>"rgb("+g*I*v+","+g*I*f+","+g*I*y+")";b.addColorStop(0,E(1.34,1.96,1.05)),b.addColorStop(.56,E(1.9,2.36,1.09)),b.addColorStop(1,E(2.55,2.78,1.23)),t.fillStyle=b,t.fill(),t.save(),t.clip();for(let v=0;v<17;v++){let f=o()*.8,y=p*i*o()*.8;r(f*s,d(f)+y,(f+.25)*s,d(f+.25)+y+p*i*.4,.8+o()*5,v%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let v=1;v<5;v++){let f=v*.15;t.beginPath(),t.moveTo(f*s,d(f)),t.quadraticCurveTo((f+.073)*s,d(f)+p*x(f)*.65,(f+.26)*s,d(f+.26)+p*x(f+.26)),t.lineWidth=.93,t.strokeStyle=p>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(s*.5,m*2,s*.88,d(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let l=0;l<16;l++){t.save(),t.translate(l%4*192,Math.floor(l/4)*192);let h=(o()-.5)*29,u=l%3===0?2:3,A=i=>96+h*Math.sin((186-i)*.018);for(let i=186;i>83;i-=4)r(A(i),i,A(i-4),i-4,2.9,"#826533");for(let i=0;i<u;i++)for(let s of[-1,1]){let m=163-65*i/(u-1)-o()*16;a(A(m),m,96+s*(70+o()*14-10*i),m-18-o()*30-10*i,15+o()*8)}a(A(87),87,67+o()*58,7+o()*9,18+o()*8),t.restore()}let c=new qi(e);return c.anisotropy=2,c.flipY=!1,c.colorSpace=go,c.userData.bled=!0,c}var Go=512,rd=[[104,98,15],[432,268,12],[72,384,10]],Av=[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]],uv=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],ad=["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],sd=e=>e-Go*Math.round(e/Go);function dv(e){let t=756,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=(c,l)=>c+(l-c)*n(),r=(c,l)=>{let h=l;for(let[u,A,i]of rd){let s=sd(c-u)/(i*3.4),m=sd(l-A);h+=Math.sign(m||1)*i*1.05*Math.exp(-s*s)*Math.exp(-Math.abs(m)/(i*1.7))}return h},a=(c,l,h)=>{for(let u of[-Go,0,Go])for(let A of[-Go,0,Go])if(!(c.every(([i,s])=>i+u<-20||s+A<-20)||c.every(([i])=>i+u>Go+20)||c.every(([,i])=>i+A>Go+20))){e.beginPath(),c.forEach(([i,s],m)=>e.lineTo(i+u,s+A-l(m)/2));for(let i=c.length-1;i>=0;i--)e.lineTo(c[i][0]+u,c[i][1]+A+l(i)/2*h);e.fill()}};e.fillStyle="rgb(92,79,70)",e.fillRect(0,0,Go,Go);for(let[c,l,h,u,A,i]of uv)for(let s=0;s<c;s++){let m=n()*Go,d=n()*Go,g=o(l,h),p=o(u,A),I=(n()-.5)*5,w=9;e.fillStyle=`rgba(${ad[Math.floor(n()*ad.length)]},${(i*o(.55,1)).toFixed(2)})`,a(Array.from({length:w+1},(x,b)=>{let E=m+(b/w-.5)*g;return[E,r(E,d+I*(b/w-.5))]}),x=>p*Math.sin(Math.PI*(.06+.88*x/w))**.6,1)}for(let[c,l,h]of rd)for(let u=5;u>0;u--)e.fillStyle=u>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(c+u*.4,l,h*u*.22,h*u*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[c,l,h]of Av){let u=0,A=26,i=Array.from({length:A+1},(m,d)=>{let g=c+(d/A-.5)*h;return n()<.34&&(u+=(n()-.5)*3.4),[g,r(g,l+u+(d/A-.5)*9)]}),s=i.map((m,d)=>Math.max(.35,Math.sin(Math.PI*d/A)*o(.8,2.5)));a(i,m=>s[m],1)}}var Bl=null;function id(){if(Bl)return Bl;let e=document.createElement("canvas");e.width=e.height=Go,dv(e.getContext("2d"));let t=Bl=new qi(e);return t.name="old oak",t.wrapS=t.wrapT=Ls,t.colorSpace=go,t}var cd=`

float crownWhole(vec3 p){
  float tower=smoothstep(11.7,12.9,p.y);
  return clamp(mix(.17*(p.x-30.7)+.06*(p.y-10.4),.24*(p.x-32.7)+.15*(p.y-13.7),tower)-.34*(1.-smoothstep(6.8,8.2,p.y)),-.70,.50);
}
vec3 paintedCrown(vec3 p,float side,float clump,float r){
  vec2 xy=vec2(p.x+.4*p.z,p.y);
  vec4 stroke=texture2D(uGardenBrush,vec2(dot(xy,vec2(.83,-.55))*.085,dot(xy,vec2(.55,.83))*.36));
  float lit=.66*clump+.18*side+crownWhole(p)-.06+.66*(stroke.r-.5)+.16*(r-.5);
  vec3 belly=mix(vec3(.019,.030,.017),vec3(.040,.082,.070),smoothstep(.38,.68,stroke.g+.12*(r-.5)));
  vec3 c=mix(belly,vec3(.085,.115,.028),smoothstep(-.52,-.08,lit));
  c=mix(c,vec3(.290,.300,.044),smoothstep(-.06,.26,lit));
  return mix(c,vec3(.500,.455,.056),smoothstep(.28,.78,lit));
}
`;var Il={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Cl=new Map,Ys=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in Il);function ld(e,t){let n=e.attributes[t],o=e.userData.treeRows;if(n)return n;if(!o||!(t in Il))return null;let r=Il[t],{rows:a,ids:c}=o,l=(h,u)=>a[c.getX(h)*20+r+u];return{count:c.count,getX:h=>l(h,0),getY:h=>l(h,1),getZ:h=>l(h,2)}}function fd(e,t,n){if(Cl.get(t)?.rows!==n){let r=Math.ceil(n.length/4/1024),a=new Float32Array(1024*r*4);a.set(n);let c=new Jo(a,1024,r,_o,qr);c.magFilter=c.minFilter=qn,c.needsUpdate=!0,Cl.set(t,{rows:n,uniforms:{uTreeTab:{value:c},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:n,ids:e.attributes._tree_id}}var Sl=e=>e.userData.treeRows?Cl.get(e.userData.treeTable).uniforms:null;var er=[29.507,1.114,-3.097],Ad=6.75,Ml=[.96,.94,.87],Ql=e=>{let t=Math.min(1,Math.max(0,(e-5.2)/1.6));return 1-.62*t*t*(3-2*t)},hv=[["position",Uint16Array,4,8],["normal",Int8Array,4,4]];function ud(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=([i,s])=>new Uint8Array(t,4+n+i,s),a={count:o.count,levels:[]};hv.forEach(([i,s,,m],d)=>{let g=new Uint8Array(o.count*m);e.decodeVertexBuffer(g,o.count,m,r(o.streams[d])),a[i]=new s(g.buffer)});for(let i of o.levels){let s=new Uint8Array(i[2]*2);e.decodeIndexBuffer(s,i[2],2,r(i)),a.levels.push({index:new Uint16Array(s.buffer),error:i[3]})}let[c,l]=o.box,h=a.position,u=new Float32Array(o.count*3),A=new Float32Array(o.count);for(let i=0;i<o.count;i++){for(let s=0;s<3;s++)u[i*3+s]=c[s]+h[i*4+s]/65535*l[s];A[i]=h[i*4+3]/65535}return{...a,position:u,sky:A}}function dd(e,t,n){let o=new je,r=new Float32Array(t.count*2),a=new Uint8Array(t.count*4);for(let A=0;A<t.count;A++){let[i,s,m]=[t.position[A*3],t.position[A*3+1],t.position[A*3+2]],d=.095*(s-1.1)+.85*Math.max(0,s-5);r[A*2]=.62*(i-d)-.74*(m-.12*Math.max(0,s-5)),r[A*2+1]=.16*s;for(let g=0;g<3;g++)a[A*4+g]=Math.min(255,Math.round(Ml[g]*Ql(s)*(.42+.62*t.sky[A])*255));a[A*4+3]=255}o.setAttribute("position",new Be(t.position,3)),o.setAttribute("normal",new Be(t.normal,4,!0)),o.setAttribute("uv",new Be(r,2)),o.setAttribute("color",new Be(a,4,!0)),o.setAttribute("_tree_id",new Be(new Float32Array(t.count),1));let[c,l,h]=t.levels.map(A=>new Be(A.index,1));o.setIndex(n?l:c),o.computeBoundingSphere(),o.boundingSphere.radius+=1;let u=new Ee(o,e.material);return u.name="The foot of the tree",u.customDepthMaterial=e.customDepthMaterial,u.castShadow=u.receiveShadow=!0,Object.assign(u.userData,{treeBark:!0,keepPainted:!0,lod:{near:n?l:c,far:h,on:"near"},castIndex:n?h:l}),u}var{sin:js,cos:Bc,min:Cc,max:Ic,abs:Dl,hypot:zl,PI:hd,exp:mv,log:lw,floor:Ec,round:gd}=Math,_l=(e,t=0,n=1)=>Cc(n,Ic(t,e)),$a=(e,t,n)=>e+(t-e)*n,Rl=1/2048,kl=[8,12],md=[.4,.6],pv=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Js=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Tl=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],tr=e=>{let t=zl(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function vd(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=new Uint8Array(o.points*8),a=new Uint8Array(o.chains*8);e.decodeVertexBuffer(r,o.points,8,new Uint8Array(t,4+n,o.a)),e.decodeVertexBuffer(a,o.chains,8,new Uint8Array(t,4+n+o.a,o.b));let c=new Int16Array(r.buffer),l=new Uint16Array(a.buffer),h=[],u=0;for(let A=0;A<o.chains;A++){let i=[];for(let s=0;s<l[A*4];s++,u++)i.push([c[u*4]*Rl+er[0]+1.5,c[u*4+1]*Rl+er[1]+9,c[u*4+2]*Rl+er[2],.001*mv(c[u*4+3]/4096)]);h.push({P:i,row:l[A*4+1],leafy:l[A*4+2]===1,lobe:l[A*4+3]})}return{lobes:o.lobes,rows:o.rows,chains:h}}var bc=tr([.84,.242,.485]);function gv(e,t,n,o){let r=pv(n*7919+17),a=e.P,c=a.length,l=a[c-1],h=kl[0]+Ec(r()*(kl[1]-kl[0]+1)),u=tr([(l[0]-t[0])/t[3]**2,(l[1]-t[1])/t[4]**2,(l[2]-t[2])/t[5]**2]),A=r()*6.28;for(let i=0;i<h;i++){let s=i===h-1,m=s?1:$a(.3,1,(i+.3+.5*r())/h),d=Cc(m*(c-1),c-1.001),g=Ec(d),p=a[g],I=a[g+1],w=[0,1,2].map(Q=>$a(p[Q],I[Q],d-g)),x=tr([I[0]-p[0],I[1]-p[1],I[2]-p[2]]),b=tr(Js(x,Dl(x[1])<.9?[0,1,0]:[1,0,0])),E=Js(b,x),v=A+i*2.39996,f=s?.15:$a(1.15,.7,m),y=tr([0,1,2].map(Q=>x[Q]*.9+(b[Q]*Bc(v)+E[Q]*js(v))*f+u[Q]*.55+(Q===1?-.22:0)+(r()-.5)*.25)),B=[0,1,2].map(Q=>u[Q]*.62+bc[Q]*.3+(Q===1?.62:0)+(r()-.5)*.85),C=Tl(B,y),S=tr(B.map((Q,R)=>Q-y[R]*C));o({at:w,axis:y,normal:S,long:$a(md[0],md[1],r())*(s?1.08:1),cell:Ec(r()*16),seed:r(),bend:$a(.1,.42,r()),fold:$a(.1,.34,r()),out:u})}}var vv=.58,pd=tr([bc[0],bc[1]+.75,bc[2]]),xv=(e,t)=>{let n=9;for(let o of t)n=Cc(n,zl((e[0]-o[0])/o[3],(e[1]-o[1])/o[4],(e[2]-o[2])/o[5]));return _l((.9-n)/.34)},yv=(e,t,n)=>{let o=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],r=n?[0,1,2].map(a=>(e[a]-n[a])/vv):[0,0,0];return _l(Tl(o,pd)*.52+Tl(r,pd)*.86,-1,1)},wv=[[0,14,13],[2,1,12],[4,3,11],[6,5,10],[7,8,9]],Ev=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0];function bv({chains:e,lobes:t,rows:n},o=1){let r=[];e.forEach((m,d)=>{m.leafy&&gv(m,t[m.lobe],d,g=>{g.seed<=o&&r.push({...g,row:m.row,lobe:t[m.lobe]})})});let a=new Map;for(let m of r){let d=a.get(m.row)||[0,0,0,0];for(let g=0;g<3;g++)d[g]+=m.at[g];d[3]++,a.set(m.row,d)}for(let m of a.values())for(let d=0;d<3;d++)m[d]/=m[3];let c=r.length,l=new Float32Array(c*45),h=new Int8Array(c*60),u=new Uint16Array(c*30),A=new Uint16Array(c*15),i=new Uint32Array(c*48),s=new Float32Array((n.length+c)*20);return n.forEach((m,d)=>s.set(m,d*20)),r.forEach((m,d)=>{let{at:g,axis:p,normal:I,long:w,cell:x,bend:b,fold:E}=m,v=Js(p,I),f=n.length+d,y=f*20;s.set(n[m.row],y),s.set(g,y+12),s.set(p,y+15),s[y+18]=m.seed,s[y+19]=Ic(-1,yv(g,m.lobe,a.get(m.row))-.95*xv(g,t));let B=w*.46,C=x%4/4,S=Ec(x/4)/4;for(let Q=0;Q<5;Q++){let R=Q/4,z=b*R,M=Bc(z),k=js(z),D=B*(1-.12*R);for(let T=0;T<3;T++){let H=d*15+wv[Q][T],L=T-1,_=Dl(L)*E;for(let F=0;F<3;F++)l[H*3+F]=g[F]+w*R*(p[F]*M-I[F]*k*.55)+v[F]*L*D*Bc(E)+I[F]*_*D*.8,h[H*4+F]=gd(_l((I[F]*M+p[F]*k)*.92-v[F]*L*E,-1,1)*127);u[H*2]=(C+.004+.121*T)*65535,u[H*2+1]=(S+.246-.242*R)*65535,A[H]=f}}for(let Q=0;Q<48;Q++)i[d*48+Q]=d*15+Ev[Q]}),{n:c,position:l,normal:h,uv:u,id:A,index:i,table:s}}function Bv({chains:e},t=!1){let n=[],o=[],r=[],a=[],c=[],l=[],h=[],u=[],A=0;for(let i of e){let s=i.P[0][3],m=t?s>.1?9:s>.045?6:s>.016?4:3:s>.1?14:s>.045?9:s>.016?6:3,d=t&&i.leafy?[i.P[0],i.P.at(-1)]:i.P,g=d.length,p=null,I=0;for(let w=0;w<g;w++){let x=d[Ic(0,w-1)],b=d[Cc(g-1,w+1)],E=tr([b[0]-x[0],b[1]-x[1],b[2]-x[2]]);p||(p=Dl(E[1])<.9?[0,1,0]:[1,0,0]);let v=tr(Js(E,p)),f=Js(v,E);p=f,w&&(I+=zl(d[w][0]-d[w-1][0],d[w][1]-d[w-1][1],d[w][2]-d[w-1][2]));for(let y=0;y<=m;y++){let B=y/m*2*hd,C=Bc(B),S=js(B),Q=d[w][3]*(s>.045?1+.07*js(3*B+I*1.7)+.05*js(5*B-I*2.3):1);for(let R=0;R<3;R++){let z=v[R]*C+f[R]*S;n.push(d[w][R]+z*Q),o.push(gd(z*127))}o.push(0),r.push(y/m*2*hd*Ic(.05,s)*.97,I*.16),a.push(i.row),c.push(d[w][3]),l.push(36+C*s,9.6+I*1.05+i.row*1.3,S*s)}if(w)for(let y=0;y<m;y++){let B=A+(w-1)*(m+1)+y,C=B+m+1,S=[B,B+1,C,C,B+1,C+1];h.push(...S),s>.02&&u.push(...S)}}A+=g*(m+1)}return{position:Float32Array.from(n),normal:Int8Array.from(o),uv:Float32Array.from(r),id:Uint16Array.from(a),girth:Float32Array.from(c),grain:Float32Array.from(l),near:Uint32Array.from(h),far:Uint32Array.from(u)}}function xd(e,{keep:t,phone:n}){let o=bv(e,t),r=Bv(e,n),a=new je,c=new je,l=(h,u,A,i,s=!1)=>h.setAttribute(u,new Be(A,i,s));l(a,"position",r.position,3),l(a,"normal",r.normal,4,!0),l(a,"uv",r.uv,2),l(a,"_tree_id",r.id,1),l(a,"_girth",r.girth,1),l(a,"color",Uint8Array.from({length:r.girth.length*4},(h,u)=>u%4===3?255:Ml[u%4]*255*Ql(r.position[(u>>2)*3+1])),4,!0),l(a,"_grain",r.grain,3),a.setIndex(new Be(r.near,1)),l(c,"position",o.position,3),l(c,"normal",o.normal,4,!0),l(c,"uv",o.uv,2,!0),l(c,"_tree_id",o.id,1),c.setIndex(new Be(o.index,1));for(let h of[a,c])fd(h,"crown",o.table),h.computeBoundingBox(),h.computeBoundingSphere();return{wood:a,leaf:c,far:new Be(r.far,1),box:new lt(new X(...er)).union(a.boundingBox).union(c.boundingBox),sprays:o.n}}var{sin:Za,cos:es,PI:Ll,abs:yd,max:Xs,sqrt:wd}=Math,Iv=2*Ll,Fl=(e,t=.04)=>.5*(e+wd(e*e+t));function Sc({lobes:e,deep:t,lean:n=0,off:o,big:r}){let a=r?[0,1,2,3].map(c=>{let l=e[0]+c*1.62+.5*Za(e[1]+c*2),h=c?.16+.34*yd(Za(e[2]+c*1.7)):.93,u=wd(1-h*h);return[u*es(l),h,u*Za(l),(c?.84:.93)+.08*Za(e[1]*3+c*2.3)]}):[];return(c,l)=>{let h=es(l),u=Za(l),A=r?.86:.92,i=Xs(0,h)**A,s=1+t[0]*.7*es(2*c+e[0])+.5*t[1]*es(3*c+e[1]+u)+(r?t[2]*.5*es(5*c+e[2]+2*u):0),m=i*es(c)*s+o[0]*.6*Xs(0,u)*(1-Xs(0,u)**3),d=Math.sign(u)*yd(u)**A,g=i*Za(c)*s+o[1]*.6*Xs(0,u)*(1-Xs(0,u)**3);for(let[p,I,w,x]of a){let b=Fl(m*p+d*I+g*w-x)*.8;m-=p*b,d-=I*b,g-=w*b}return[m,d*(1+n*m*.55),g]}}function Mc(e,t,n,o,r,a,c=1){let l=(A,i,s)=>r(...e(A,i),s);for(let A=0;A<n;A++)for(let i=0;i<t;i++)l((i+A%2*.5)/t*Iv,-.34+(Ll/2+.34)*(A/n)**c,A);l(0,Ll/2,n);for(let A=0;A+1<n;A++)for(let i=0;i<t;i++){let s=(i+1)%t,m=o+A*t;A%2?a.push(m+i,m+t+i,m+t+s,m+i,m+t+s,m+s):a.push(m+i,m+t+i,m+s,m+s,m+t+i,m+t+s)}let h=o+(n-1)*t,u=o+n*t;for(let A=0;A<t;A++)a.push(h+A,u,h+(A+1)%t)}var ts=`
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
`;var Cv=(e,t,n)=>Math.max(t,Math.min(n,e)),Qc=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function Ed(e,t,n,o,[r,a,c],l,h,u){let A=Math.max(r,c),i=A>.23?26:A>.1?16:8,s=A>.23?9:A>.1?6:4,m=[];for(let p=0;p<6;p++){let I=St*(p+.7*Qc(h,p))/5,w=p===5?.95:.08+.5*Qc(h,p+11),x=Math.sqrt(1-w*w);m.push([me(x*Math.cos(I),w,x*Math.sin(I)),p===5?.76+.1*Qc(h,31):.74+.16*Qc(h,p+23)+.36*(w-.08)])}let d=me(0,0,0);return{start:e.grid(s,i,(p,I)=>{let w=-p*St,x=-.52+I*(Math.PI/2+.52);d.set(Math.cos(x)*Math.cos(w),Math.sin(x),Math.cos(x)*Math.sin(w)),d.multiplyScalar(1+.045*Math.sin(2*w+h)+.03*Math.sin(3*w+2.3*h));for(let[E,v]of m)d.addScaledVector(E,-.86*Fl(d.dot(E)-v,.024));let b=me(t+d.x*r,n+d.y*a,o+d.z*c);e.point(b,l,.58+.42*Cv(u(b)/(.05+.24*A),0,1))}),cols:i,rows:s}}function bd(e,t){let n=e.attributes.normal,o=me(0,0,0),r=me(0,0,0),a=c=>{o.set(0,0,0);for(let l of c)o.add(r.fromBufferAttribute(n,l));o.normalize();for(let l of c)n.setXYZ(l,o.x,o.y,o.z)};for(let{start:c,cols:l,rows:h}of t){for(let u=0;u<h;u++)a([c+u*(l+1),c+u*(l+1)+l]);a(Array.from({length:l+1},(u,A)=>c+h*(l+1)+A))}}var Bd=Mn+`varying float vStone; uniform float bankTime;
`+ts,Id=e=>`
  if(vStone>.5){
    vec3 sn=normalize(vSceneNormal);
    vec4 wash=texture2D(uGardenBrush,vec2(vSceneWorld.x-vSceneWorld.z,vSceneWorld.y*1.5)*.93), grit=texture2D(uGardenBrush,vSceneWorld.xz*2.7);
    vec4 rock=wornRock(diffuseColor.rgb*1.12,vSceneWorld,sn,vec3(fract(floor((vStone-1.)*256.+.5)*.618034),1.,.17),${e.toFixed(3)});
    vec3 pig=rock.rgb;
    float over=vSceneWorld.y-${e.toFixed(3)}+.05*(wash.g-.5);

    float damp=1.-smoothstep(.03,.2,over);
    pig=mix(pig,vec3(.15,.17,.075),.34*damp*smoothstep(.35,.65,grit.g+.3*(wash.r-.5)));
    pig*=mix(vec3(1.),vec3(.44,.47,.52),rock.w);

    float lick=vSceneWorld.y-${e.toFixed(3)}-.007-.006*sin(1.5*bankTime+4.*(vSceneWorld.x+vSceneWorld.z));
    float fine=fwidth(vSceneWorld.y), thin=.009+.5*fine;
    pig=mix(pig,vec3(.50,.58,.57),(1.-smoothstep(.35*thin,thin,abs(lick)))
      *smoothstep(.34,.62,wash.r+.3*(grit.g-.5))*(1.-smoothstep(.72,.93,sn.y))*(1.-smoothstep(.006,.022,fine))*.30);
    diffuseColor.rgb=pig;
  }`,Cd=`
  if(vStone>.5){
    vec3 sn=normalize(vSceneNormal);
    float sun=sceneFacing(sn,sceneKey)*sceneVisibility;

    outgoingLight*=mix(vec3(.70,.76,.90),vec3(1.26,1.15,.98),smoothstep(.06,.72,.74*sun+.34*max(sn.y,0.)));
  }`;function Sd(e,t,n,o,r){let a=Da(),c=[],l=661,h=()=>(l=l*16807%2147483647)/2147483647,u=(p,I)=>t(e.x+p,e.z+I);function A(p,I,w){let x=u(p,I)-w*.18,b=[11377027,8685185,7240060,12431511,7895157,9668989],E=w*(.8+.6*h()),v=b[Math.floor(h()*6)];c.push(Ed(a,p,x,I,[w*1.15,w*.76,E],v,c.length,f=>f.y-u(f.x,f.z)))}for(let p of[-1,1]){for(let I=0;I<72;I++){let w=p*(.54+h()**.65*4.3),x=1.55+h()*2.2-.07*w*w,b=(.045+h()**3*.42)*Math.min(1,Math.abs(w)*.68),E=u(x,w)-n;I%3===0&&E<.05&&E>-.22&&A(x,w,b)}l=p<0?1887925979:1140348009}for(let p=0;p<48;p++){let I=-1.5+h()*3.6,w=(h()-.5)*1.6,x=.024+h()*.052;(I>-.45||w>.06)&&I>1.6&&u(I,w)-n<.05&&A(I,w,x)}let i=a.finish("East bank");bd(i.geometry,c),i.position.set(e.x,0,e.z);let s=i.material;o(s);let m=s.onBeforeCompile,d=s.customProgramCacheKey.bind(s),g=new Float32Array(i.geometry.attributes.position.count);return c.forEach(({start:p,cols:I,rows:w},x)=>g.fill(-1-x/256,p,p+(w+1)*(I+1))),i.geometry.setAttribute("laid",new Be(g,1)),s.onBeforeCompile=(p,I)=>{m.call(s,p,I),p.uniforms.bankTime=r,p.uniforms.uGardenBrush=fo(),p.fragmentShader=p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
      ${Id(n)}`),p.fragmentShader=Bd+p.fragmentShader,p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`
      ${Cd}
      float haze=smoothstep(32.,78.,distance(cameraPosition,vSceneWorld));
      outgoingLight=mix(outgoingLight,min(outgoingLight,vStone>.5?vec3(.150,.134,.130):vec3(.32,.33,.19)),haze);
      #include <opaque_fragment>`),p.vertexShader=`attribute float laid; varying float vStone;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vStone=max(0.,-laid);
      `)},s.customProgramCacheKey=()=>d()+"-stones",i}var Sv=`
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
`,on={f:-1.21,r:-.865,halfF:.568,halfR:.824};function Md(e,t,n,o){let r=Da({lod:!0}),{sin:a,cos:c,hypot:l}=Math,h=(L,_)=>t(e.x+L,e.z+_),u=[-1.435,-.37],A=[-.94,-.3],i=(L,_)=>h(L,_)+.024+.004*a(25*L+10*_)+.005*a(16*_-9*L)+.003*c(39*_+L);function s(L,_){let F=on.f+on.halfF*(2*_-1)+.03*(2*L-1)+.014*a(L*13+_*4),P=on.r+on.halfR*(2*L-1)-.03*(2*_-1)+.012*a(17*_+L*3);return me(F,i(F,P),P)}let m=[];r.grid(24,36,(L,_)=>{let F=s(L,_),P=F.x,N=F.z,G=(V,U,q)=>Math.max(0,Math.min(1,(q-l(P-V,N-U))/(.39*q))),O=.48*G(...u,.29)+.54*G(...A,.117)+.47*G(n.kit.f,n.kit.r-.095,.37)+.6*G(-1.405,-.89,.187);r.point(F,16048049,(1-O)*(.91+.07*a(24*P+N*12)+.04*a(22*N-5*P))),m.push(L,_)});for(let L of[0,1])for(let _=0;_<49;_++){let F=s((_+.5)/49,L),P=(2*L-1)*(.043+.013*a(_*17));r.grid(2,1,(N,G)=>{let O=F.x+G*P,V=F.z+(N-.5)*.017+.01*a(_)*G;r.point(me(O,i(O,V)-.012*G,V),_%3?14796439:12878945,1-.23*G)})}function d(L,_){let F=-.103+.62*L+.017*a(_*5.2+L*3),P=(_-.5)*4.14+.053*c(L*12),N=Math.max(0,Math.abs(P)-1.57),G=.008*a(25*L+_*4)+.004*c(53*L-_*9),O=.253+.117*F*F+G,V=.272+.148*F*F+G,U=a(Math.max(-1.57,Math.min(1.57,P)))*(O+.034*N),q=n.log.axisY+V*c(P)+F*Math.tan(n.log.pitch);return me(U,q,F)}let g=[],p=r.grid(36,32,(L,_,F,P)=>{let N=Math.min(P,36-P),G=Math.min(F,32-F),O=N===2||G===2?16771253:N===4?14722638:G<2||N<2?3761253:5344144;r.point(d(L,_),O,.81+.18*c((_-.5)*4.14)+.096*a(L*25+4*_)+.048*c(L*76))});for(let L=0;L<=36;L++)for(let _=0;_<=32;_++)g[p+L*33+_]=[_/32-3,L/36];for(let L of[0,1])for(let _=0;_<30;_++){let F=d((_+.5)/30,L);r.grid(2,1,(P,N)=>{r.point(F.clone().add(me(.008*N*c(_),-N*(.041+.01*a(_*5)),.012*(P-.5)+.008*a(_)*N)),_%3?15125917:8432293,.88-.2*N)})}let[I,w]=u,x=i(I,w),b=(h(I+.18,w)-h(I-.18,w))/.36,E=(h(I,w+.18)-h(I,w-.18))/.36;function v(L,_,F){let P=_*c(L),N=_*1.065*a(L);return me(I+P,x+F+P*b+N*E,w+N)}r.grid(16,40,(L,_,F,P)=>{let N=St*L,G=.233*_*(1+.029*a(3*N)+.016*c(5*N)),O=.016+_*_*(.023+.019*a(2*N+.6)+.017*a(N*3));r.point(v(N,G,O),P===16?13080658:15779444,(P%2?.84:1)*(.88+.08*a(11*N)+.13*_)),g[r.mark().vertex-1]=[.233*_-9,1.2*L]});let f=[[.119,.019],[.12,.032],[.116,.064],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],y=0;r.grid(f.length-1,36,(L,_,F,P)=>{let[N,G]=f[P],O=-St*L;!F&&P&&(y+=l(N-f[P-1][0],G-f[P-1][1]));let V=r.point(v(O,N*(1+.027*a(3*O)),G+.003*c(2*O)),P===1||P===2?9913399:15251816,.89+.085*a(O*19)+.08*c(O*5)+.1*_);P>2&&(g[V]=[y-8.7,1.2*L])});for(let L of[-1,1])r.grid(7,2,(_,F)=>{let P=2.53+L*F*.42;r.point(v(P,.115+.021*(_-.5)+.062*F,.061-.017*F+.009*a(5*F)),11227201,.9+.17*a(F*4))});let[B,C]=A,S=i(B,C)-.003,Q=[[.046,0],[.054,.009],[.06,.108],[.062,.111],[.061,.116],[.056,.116],[.055,.094],[.052,.091],[0,.091]];r.grid(Q.length-1,24,(L,_,F,P)=>{let[N,G]=Q[P],O=-St*L;r.point(me(B+N*c(O),S+G,C+N*a(O)),P>=7?9783584:P>=3&&P<=5?3431268:16773072,P<7?.94+.13*c(O)+.06*a(O):.72+.3*c(O))}),r.grid(12,7,(L,_)=>{let F=_*3.6-.24,P=L*St,N=.037+.009*c(P);r.point(me(B+.009*a(P),S+.057+N*c(F),C+.054+N*a(F)),16771013,.86+.16*c(P))}),Mv(r,n),Qv(r,n.kit,i,g);let R=-1.405,z=-.89;Rv(r,R,i(R,z)-.003,z);let M=r.finish("Tea on the fishing bank");M.position.set(e.x,0,e.z),M.castShadow=!0;let k=new Float32Array(M.geometry.attributes.position.count*2).fill(-1);k.set(m),g.forEach((L,_)=>k.set(L,2*_)),M.geometry.setAttribute("blanket",new Be(k,2));let D=M.material;o(D);let T=D.onBeforeCompile,H=D.customProgramCacheKey.bind(D);return D.onBeforeCompile=(L,_)=>{T.call(D,L,_),L.uniforms.uTimber=$o(),L.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket;`),L.fragmentShader=`varying vec2 vBlanket;
`+Zo+Sv+L.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 thread=vBlanket*vec2(8.,5.5);
      float blur=max(.016,length(fwidth(thread))*.37);
      if(vBlanket.x>=0.){
        vec2 k=abs(fract(thread)-.5);
        vec2 band=1.-smoothstep(.155-blur,.155+blur,k);
        vec2 pin=1.-smoothstep(.014,.014+blur,abs(k-.253));
        vec3 dye=vec3(.85,.324,.248);
        vec3 weave=mix(vec3(1.),dye,.87*band.x)*mix(vec3(1.),dye,.87*band.y);
        weave*=1.-.43*max(pin.x,pin.y);
        diffuseColor.rgb*=mix(weave,vec3(.85,.60,.54),smoothstep(.09,.42,blur));
        diffuseColor.rgb*=yarn(vBlanket*vec2(1.14,1.65),260.,.16);
      }else if(vBlanket.x<-10.){
        diffuseColor.rgb=timberFinish(diffuseColor.rgb,vBlanket,0.);
      }else if(vBlanket.x<-6.){

        vec2 p=(vBlanket+vec2(9.,0.))*vec2(111.,111.), w=max(fwidth(p),1e-4);
        float near_=1.-smoothstep(.22,.7,max(w.x,w.y)), row=fract(p.x)-.5;
        float strand=abs(fract(p.y*1.4+abs(row)*1.3+floor(p.x)*.37)-.5);
        diffuseColor.rgb*=1.+near_*(.30*(strand-.25)*2.-.34*smoothstep(.34,.5,abs(row))+.05)+.10*slub(vec2(p.x*.9,p.y*.22));
      }else if(vBlanket.x<-1.5){
        diffuseColor.rgb*=yarn((vBlanket+vec2(3.,0.))*vec2(.62,1.2),150.,.30);
      }`)},D.customProgramCacheKey=()=>H()+"-blanket",M}function Mv(e,{net:t,log:n}){let{sin:o,cos:r}=Math,a=me(r(t.up),o(t.up),0),c=me(0,o(n.pitch),r(n.pitch));c.addScaledVector(a,-c.dot(a)).normalize();let l=a.clone().cross(c),h=me(t.butt.f,t.butt.y,t.butt.r),u=s=>h.clone().addScaledVector(a,s);e.tube(h,u(t.handle+.045),.017,.012,9791547),e.tube(h,u(.23),.021,.02,6636586);for(let s of[.01,.215,.87,.925,.952])e.tube(u(s),u(s+.012),.022,.022,14265703);let A=t.hoop*.5,i=u(t.handle+A);e.grid(48,8,(s,m,d,g)=>{let p=St*m,I=St*s,w=A+.014*r(I),x=i.clone().addScaledVector(a,w*r(p)).addScaledVector(c,w*o(p)).addScaledVector(l,.014*o(I));e.point(x,g%4===0?15057795:10843200,.87+.21*o(I)+.08*r(3*I))});for(let s of[-1,1])for(let m=0;m<14;m++){let d=(m-6.5)/7,g=Math.sqrt(1-d*d);e.grid(16,1,(p,I)=>{let w=(2*I-1)*g,x=d+(p-.5)*.014,b=.218*(1-w*w-d*d),E=i.clone().addScaledVector(a,A*.7071*(w+x)).addScaledVector(c,A*.7071*(w-x)*s);E.y-=b,e.point(E,s===1?12098153:8874570,.94-.9*b)})}}function Qv(e,t,n,o){let{sin:r,cos:a}=Math,c=t.yaw+.27,l=t.f+.012,h=t.r-.095,u=n(l,h),A=(p,I,w)=>{let x=p*a(c)-w*r(c),b=p*r(c)+w*a(c);return me(l+x,u+I+x*Math.tan(t.tiltF)+b*Math.tan(t.tiltR),h+b)},i=0;function s(p,I,w,x,b,E,v,f=0){let y=[],B=[x,b,E],C=B.indexOf(Math.max(x,b,E)),S=v!==m&&++i;for(let Q of[-.5,.5])for(let R of[-.5,.5])for(let z of[-.5,.5])y.push(A(p+Q*x*a(f)-R*b*r(f),I+R*b*a(f)+Q*x*r(f),w+z*E));for(let[Q,R,z,M,k]of[[0,1,2,3,.82],[4,6,5,7,1],[0,2,4,6,.86],[1,5,3,7,1.05],[2,3,6,7,1.19],[0,4,1,5,.64]])e.face(...[Q,R,z,M].map(D=>{let T=e.point(y[D],v,k),H=[D&4?.5:-.5,D&2?.5:-.5,D&1?.5:-.5].map((L,_)=>L*B[_]);return S&&(o[T]=[H[C]-20-i*.37%5,H[0]+H[1]+H[2]-H[C]+i*.119]),T}))}let m=13542229,d=9852985,g=14064221;s(0,.078,0,.302,.16,.51,7357482),s(0,.164,0,.296,.013,.494,5321250);for(let p of[-1,1]){for(let I=0;I<3;I++)s(.15*p,.038+I*.07,0,.022,.068,.52,[9918519,11627583,11100219][I]);s(.15*p,.217,0,.025,.012,.524,g),s(0,.114,.255*p,.3,.212,.023,d),s(0,.217,.255*p,.3,.014,.025,g),s(.191,.362,p*.249,.041,.298,.028,g,-.23),s(-.163,.105,p*.218,.008,.193,.027,5850170);for(let I of[.038,.165])e.tube(A(-.166,I,p*.218),A(-.172,I,p*.218),.006,.006,m,6);s(.145,.22,.175*p,.038,.025,.056,m)}s(.202,.362,0,.024,.3,.518,d,-.23),s(.221,.508,0,.052,.02,.52,g,-.23),s(-.17,.169,0,.018,.061,.052,m),s(-.182,.173,0,.012,.023,.031,7755321),s(-.012,.2,.018,.276,.058,.013,g);for(let[p,I,w]of[[-.05,-.15,6585974],[.064,-.077,11765842]])for(let[x,b,E,v]of[[.171,.012,.059,g],[.183,.068,.048,w],[.251,.01,.059,g],[.261,.002,.013,5714463]])e.tube(A(p,x,I),A(p,x+b,I),E,E,v,12);for(let p=0;p<3;p++){let I=p*.075-.075;e.tube(A(I,.199,.056),A(I,.199,.216),.006,.006,g,5),e.tube(A(I,.199,.081),A(I,.199,.135),.009,.031,16178867),e.tube(A(I,.199,.135),A(I,.199,.173),.031,.008,p===1?14719551:12273200)}}function Rv(e,t,n,o){let{sin:r,cos:a}=Math,c=15785138,l=3693920,h=7619623,u=[[.09,0,l],[.117,.01,l],[.132,.036,c],[.139,.107,c],[.125,.172,c],[.096,.197,c],[.102,.201,l],[.101,.21,l],[.09,.216,c],[.062,.23,c],[0,.235,c]];e.grid(u.length-1,28,(A,i,s,m)=>{let[d,g,p]=u[m],I=-A*St;e.point(me(t+d*a(I),n+g,o+d*r(I)),p,.91+.16*a(I)+.07*r(2*I))}),e.tube(me(t,n+.228,o),me(t,n+.256,o),.015,.019,h),e.blob(t,n+.261,o,.035,.015,.035,h),e.grid(12,12,(A,i)=>{let s=A*St,m=.052-.032*i+.006*i**12;e.point(me(t-.091-.144*i+.69*m*r(s),n+.073+.13*i-.021*r(St*i)+.73*m*r(s),o+m*a(s)),i>.95?l:c,.92+.14*r(s))}),e.tube(me(t-.235,n+.203,o),me(t-.237,n+.205,o),.019,.019,3944484),e.grid(28,8,(A,i)=>{let s=Math.PI*i,m=St*A,d=i>.33&&i<.67,g=d?.017:.006;e.point(me(t+a(m)*g,n+.15+(.209+g*r(m))*r(s),o+(.132+g*r(m))*a(s)),d?h:l,.91+.22*r(m))})}var vo={log:{len:1.44,r:.24,axisUp:.27,sink:.05},creel:{w:.5,d:.47},kit:{w:.62,d:.8},net:{hoop:.52,handle:.95,handleR:.014,rests:.62},rod:{len:2.6,butt:.12,rest:.62,hang:.32}},dn={creel:{f:-.05,r:-(vo.log.len/2+.4),yaw:.5},kit:{f:-1.05,r:-1.05,yaw:-.55}},Hl=(e,t,n)=>Math.max(t,Math.min(n,e));function Qd(e,t,n,o,r,a,c=.09){let l=Math.cos(o),h=Math.sin(o),u=[];for(let[g,p]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let I=g*a/2,w=p*r/2;u.push({lf:I,lr:w,g:e(t+I*l-w*h,n+I*h+w*l)})}let A=(u[1].g+u[2].g-(u[0].g+u[3].g))/(2*a),i=(u[2].g+u[3].g-(u[0].g+u[1].g))/(2*r),s=Hl(Math.atan(A),-c,c),m=Hl(Math.atan(i),-c,c),d=-1/0;for(let g of u)d=Math.max(d,g.g-(g.lf*Math.tan(s)+g.lr*Math.tan(m)));return{f:t,r:n,y:d,yaw:o,tiltF:s,tiltR:m}}function Rd(e,t=.02){let n=vo.log,o={},r=(i,s)=>{let m=-1/0;for(let d=0;d<=8;d++){let g=i+(s-i)*d/8;m=Math.max(m,e(0,g))}return m},a=r(-n.len/2,0),c=r(0,n.len/2),l=a+n.axisUp-n.sink,h=c+n.axisUp-n.sink,u=Math.atan2(h-l,n.len/2),A=(l+h)/2;o.log={f:0,r:0,y:A-n.axisUp,pitch:u,axisY:A},o.seat={f:0,r:0,y:A+n.r},o.creel=Qd(e,dn.creel.f,dn.creel.r,dn.creel.yaw,vo.creel.w,vo.creel.d),o.kit=Qd(e,dn.kit.f,dn.kit.r,dn.kit.yaw,vo.kit.w,vo.kit.d);{let i=vo.net,s=-(n.len/2-i.hoop/2+.13),m=n.r+i.handleR,d=i.rests,g=Math.hypot(d,m),p=d,I=e(-p,s),w=A-I;for(let v=0;v<6;v++)p=Math.sqrt(Math.max(.01,g*g-w*w)),I=e(-p,s),w=A-I;let x=Math.atan2(w,p),b=Math.asin(Hl(m/g,-1,1)),E=x+b;o.net={butt:{f:-p,r:s,y:I},up:E,toward:1,hoop:i.hoop,handle:i.handle,reach:d,contact:{f:-p+d*Math.cos(E),y:I+d*Math.sin(E)}}}{let i=vo.rod,s=.62,m={f:.35,r:s},d={f:1.4,r:s+.28},g=e(m.f,m.r),p=e(d.f,d.r),I={f:m.f-.05,r:m.r-.01,y:g+i.butt},w={f:d.f,r:d.r,y:p+i.rest},x=Math.hypot(w.f-I.f,w.r-I.r),b=w.y-I.y,E=Math.atan2(b,x),v=Math.atan2(w.r-I.r,w.f-I.f),f=Math.hypot(x,b)/i.len,y=C=>{let S=C*i.len,Q=Math.max(0,C-f),R=.06*Q*Q/(1-f)**2;return{f:I.f+Math.cos(E)*Math.cos(v)*S,r:I.r+Math.cos(E)*Math.sin(v)*S,y:I.y+Math.sin(E)*S-R}};o.rod={butt:I,pitch:E,az:v,atRest:f,len:i.len,at:y,tip:y(1)},o.rests=[m,d].map((C,S)=>{let Q=Math.hypot(C.f-I.f,C.r-I.r)/Math.cos(E)/i.len,R=y(Q),z=S?p:g;return{f:R.f,r:R.r,g:z,u:Q,h:R.y-z-(S?.0105:.0155)}});let B=o.rod.tip;o.float={f:B.f,r:B.r,y:B.y-i.hang},o.line={pts:[B,{f:B.f,r:B.r,y:o.float.y+.14}]}}return o}var{sin:It,cos:Ao,PI:Qo,min:Zs,max:na,abs:ei}=Math,nn=Qo*2,zn=(e,t,n)=>new X(e,t,n),$s=(e,t,n)=>e+(t-e)*n,oa=(e,t,n)=>{let o=Zs(1,na(0,(n-e)/(t-e)));return o*o*(3-2*o)},kd=0,Td=1,Rc=3,Nl=4,kv=5,Dd=6,Pl=7,Mr=vo.log.len/2,Tv=vo.log.r,Dv=e=>-Mr+.03+.014*It(2*e+.6)+.008*It(5*e+2),zv=e=>Mr-.026+.01*It(4*e)+.006*It(9*e+1);function zd(e,t){let n=na(0,Ao(t)),o=na(0,-Ao(t)),r=na(0,e),a=oa(2.35,2.05,ei(t))*oa(-.2,-.12,e)*oa(.62,.56,e),c=1-.75*a,l=na(oa(-.012,.012,Dv(t)-e),oa(-.012,.012,e-zv(t)));return Tv+.01*r+.08*r*r+.014*n*oa(-.45,-.1,e)+.024*o*o-.01*l-.009*a*oa(.35,.9,ei(t))+c*(.005*It(3*t+1.3+e*2.1)+.003*It(5*t-e*3.4)+(1-l)*.005*It(t*23+2.2*It(e*7+t*2))*(.4+.6*It(e*11+t*5)**2))}var Gl={r:.24,rim:.375,lid:.05,stakes:28,rows:29},Sr=e=>{let t=e/Gl.rim;return $s(.176,.214,t)+.064*It(Qo*Zs(1,t**.8))**.9-.006};function _v(e){let t=Yi(),n=e.log.pitch,o=zn(0,It(n),Ao(n)),r=zn(0,Ao(n),-It(n)),a=zn(0,e.log.axisY,0),c=(x,b,E)=>{let v=a.clone().addScaledVector(o,x).addScaledVector(r,E*Ao(b));return v.x+=E*It(b),[v.x,v.y,v.z]},l=e.creel,h=zn(Ao(l.yaw),Math.tan(l.tiltF),It(l.yaw)).normalize(),u=zn(-It(l.yaw),Math.tan(l.tiltR),Ao(l.yaw)).normalize(),A=u.clone().cross(h).normalize(),i=h.clone().cross(A).normalize(),s=i.clone().cross(A),m=(x,b,E)=>{let v=zn(l.f,l.y,l.r).addScaledVector(i,b*Ao(x)).addScaledVector(A,E).addScaledVector(s,b*It(x));return[v.x,v.y,v.z]},d=Math.atan2(-s.x*.85-s.z*-.3,-i.x*.85-i.z*-.3),g=x=>{let b=(S,Q,R)=>{let z=t.count;return t.net(S,Q,R),z};t.id=0,b(x?40:8,x?68:16,(S,Q)=>{let R=$s(-Mr,Mr,Q),z=S*nn-Qo;t.put(c(R,z,zd(R,z)),R,z,kd)});for(let S of[-1,1])t.id=S<0?0:1,t.net(x?3:1,x?48:16,(Q,R)=>{let z=Q*nn*-S-Qo,M=zd(S*Mr,z)*R;t.put(c(S*(Mr+.0012*(1-R)*It(z*3)),z,M),M*It(z),M*Ao(z),Td)});{let S=[-.34,2.36,.19],Q=zn(...c(-.42,2.36,.6)).sub(zn(...c(...S))).normalize(),R=c(...S),z=x?16:6;t.id=2,t.turned(R,[Q.x,Q.y,Q.z],[[0,.06],[.045,.05],[.07,.041],[.11,.037],[.15,.036]],kd,z,M=>1+.05*It(3*M+1)),t.id=3,t.turned(R,[Q.x,Q.y,Q.z],[[.15,.036],[.1515,.018],[.151,2e-4]],Td+.5,z)}let{rim:f,stakes:y,rows:B}=Gl;t.id=0,t.net(x?6:3,x?28:12,(S,Q)=>{let R=$s(.004,f,Q);t.put(m(-S*nn,Sr(R)-.0085,R),S,Q,x?kv:Rc+.5)});let C=S=>f+.01+Gl.lid*(1-(S/.222)**2);if(!x)t.net(3,12,(S,Q)=>{let R=.226*(1-Q);t.put(m(-S*nn,R,C(R)),S,Q,Rc+.5)});else{let S=(f-.016)/B,Q=2,R=2,z=(D,T,H,L,_,F)=>{t.id=D,t.net(Q,L,(P,N)=>{let G=P*nn,O=Ao(Qo*(y*P+D)),V=(N-.5)*Qo,[U,q,W,Y]=H,te=F*O;t.put(m(-G,U(q)+(W?te+.0052*Ao(V):_*It(V)*.5),q+(W?It(V)*_*.56:0)+(W?0:te+.005*Ao(V))),P*U(q)*nn,N,Rc+.49*(.5+.5*O))})};for(let D=0;D<B;D++)z(D,0,[Sr,.01+S*(D+.5),1,0],y*R,S,.0042);for(let D=0;D<y;D++){let T=-D/y*nn;t.id=D,t.cord(Array.from({length:6},(H,L)=>{let _=.004+(f-.004)*L/5;return m(T,Sr(_),_)}),.004,Nl,4)}for(let[D,T,H,L]of[[Sr(f)-.001,f+.001,.0068,15],[.224,f+.014,.0056,14]])for(let _=0;_<3;_++)t.id=40+_,t.cord(Array.from({length:73},(F,P)=>{let N=P/72*nn,G=N*L+_*nn/3;return m(-N,D+H*.72*Ao(G),T+H*.72*It(G))}),H*.78,Nl,3);for(let D=0;D<12;D++){let T=.216-D*.0172;t.id=60+D,t.net(2,y*R,(H,L)=>{let _=H*nn,F=Ao(Qo*(y*H+D)),P=(L-.5)*Qo,N=na(.002,T+It(P)*.0098);t.put(m(-_,N,C(T)+.0034*F*Zs(1,T/.06)+.0046*Ao(P)+(T-N)*.3),H*T*nn,L,Rc+.49*(.5+.5*F))})}for(let D=0;D<2;D++)t.id=80+D,t.cord(Array.from({length:33},(T,H)=>{let L=H/32,_=.01+.056*It(Qo*L)**.62,F=(L-.5)*.17,P=L*26+D*Qo,N=d+Qo/2,G=.0052*Ao(P),O=C(ei(F))-.008+_+.0052*It(P);return m(N+Math.atan2(G,F),Math.hypot(F,G),O)}),.0052,Nl,5);let M=(D,T,H,L)=>{t.id=L;let _=D.length-1,F=0,P=D.map(N=>zn(...N));t.net(_,5,(N,G,O,V)=>{let U=P[Zs(_,V+1)].clone().sub(P[na(0,V-1)]).normalize(),q=zn(l.f,l.y+.2,l.r),W=P[V].clone().sub(q);W.addScaledVector(U,-W.dot(U)).normalize();let Y=U.clone().cross(W);!O&&V&&(F+=P[V].distanceTo(P[V-1]));let[te,oe]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][O],ae=P[V].clone().addScaledVector(Y,te*T).addScaledVector(W,oe);t.put([ae.x,ae.y,ae.z],F,te,H)})},k=[];for(let D=0;D<=26;D++){let T=$s(-.222,.222,D/26);k.push(m(T<0?d+Qo:d,ei(T),C(ei(T))+.0105))}for(let D of[-.017,0,.02,.045,.073,.099,.121]){let T=f-D;k.push(m(d,Sr(Zs(T,f))+(D<.005?.015:.0118)+(D>.11?.003:0),T))}M(k,.0135,Dd,0);{let D=f-.063,T=Sr(D)+.015,H=.0205/T,L=[[-H,-.0125],[H,-.0125],[H,.0125],[-H,.0125],[-H,-.0125]];t.id=0,t.cord(L.map(([_,F])=>m(d+_,T,D+F)),.0021,Pl,6),t.cord([[-H*.1,.0125],[0,0],[H*.05,-.014]].map(([_,F])=>m(d+_,T+.0022,D+F)),.0014,Pl,5)}M(Array.from({length:41},(D,T)=>{let H=T/40,L=d+$s(-1.62,1.5,H),_=f-.017-.225*It(Qo*H)**.75-.018*H;return m(L,Sr(_)+.011+.006*It(Qo*H),_)}),.0125,Dd,1);for(let[D,T]of[[d-1.62,f-.017],[d+1.5,f-.035]])t.id=1,t.cord(Array.from({length:17},(H,L)=>{let _=L/16*nn;return m(D+Ao(_)*.0165/.22,Sr(T)+.0125,T+It(_)*.0165)}),.0023,Pl,6)}};g(!0);let p=t.index.length;g(!1);let I=t.mesh("","",null,"","").geometry,w=I.index.array;return{geometry:I,near:new Be(w.slice(0,p),1),far:new Be(w.slice(p),1)}}function _d(e,t,n){let{geometry:o,near:r,far:a}=_v(t),c=new pt({side:ot,fog:!0});o.setIndex(r),c.name="log-and-creel",n(c);let l=c.onBeforeCompile,h=c.customProgramCacheKey.bind(c);c.onBeforeCompile=(A,i)=>{l.call(c,A,i),A.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCamp = vec4(made, own); vCampAt = position; vCampN = normal;`),A.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+Lv+A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},c.customProgramCacheKey=()=>h()+"|log-and-creel";let u=new Ee(o,c);return u.name="The log and the creel",u.position.set(e.x,0,e.z),u.castShadow=!0,u.receiveShadow=!1,u.userData.lod={near:r,far:a,on:"near"},u}var Lv=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }

float cwBark(vec2 q) { return .64 * cwNoise(q * vec2(2.3, 25.)) + .36 * cwNoise(q * vec2(5.2, 49.) + 11.); }
vec3 campWood(vec3 p, vec3 n, vec4 m) {
  float kind = floor(m.z + .001), part = m.z - kind, id = floor(m.w + .5), px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.0022, .0100, px); vec3 c;
  if (kind < .5) {
    float x = m.x, a = m.y, stub = step(1.5, id); if (stub > .5) { x = m.y + 3.; a = m.x * 1.2; } vec2 q = vec2(x, a * .245); float ragged = .030 * (cwNoise(q * vec2(26., 60.)) - .5);
    float to = -${(Mr-.03).toFixed(3)} + .014 * sin(2. * a + .6) + .008 * sin(5. * a + 2.), from_ = ${(Mr-.026).toFixed(3)} + .010 * sin(4. * a) + .006 * sin(9. * a + 1.), edge = max(to - x, x - from_) + ragged * .35; if (stub > .5) edge = -.2;
    float bare = smoothstep(-px, px, edge);
    float sway = cwNoise(q * vec2(3.1, 6.)), hair = mix(.5, cwNoise(q * vec2(14., 150.) + 3.), near), soft = .015 + 5. * px; vec2 w = q + vec2(0., .030 * (sway - .5));
    float h = cwBark(w) + .07 * (hair - .5) + .10 * (sway - .5), cleft = 1. - smoothstep(.390 - soft, .390 + soft, h), plate = smoothstep(.555 - 2. * soft, .555 + 2. * soft, h);
    c = mix(mix(vec3(.225, .147, .094), vec3(.350, .243, .152), plate), vec3(.104, .066, .048), cleft * .82);
    c *= 1. + clamp(1.7 * (cwBark(w) - cwBark(w + vec2(.485, .84 * cos(a) - .242 * sin(a)) * .006)), -.16, .24) * near; c *= mix(vec3(.94, .97, 1.07), vec3(1.07, 1.01, .92), smoothstep(.3, .7, sway)) * (1. + .13 * (hair - .5));
    float moss = smoothstep(.55, .63, cwNoise(q * vec2(6., 11.) + 11.) * .74 + .10 * cwNoise(q * vec2(30., 60.)) + .34 * smoothstep(.15, -.65, n.x) * smoothstep(-.7, .3, n.y)); c = mix(c, mix(vec3(.118, .168, .034), vec3(.205, .262, .056), smoothstep(.35, .65, cwNoise(q * vec2(40., 70.)))), moss * .86);

    float s = q.y, g1 = smoothstep(.25, .75, cwNoise(vec2(x * 3. + 4., s * 42.))), g2 = cwNoise(vec2(x * 9., s * 160.)); vec3 wood = mix(vec3(.440, .258, .118), vec3(.700, .480, .255), g1 * .65 + g2 * .35 * near + .17 * (1. - near)); wood = mix(wood, vec3(.580, .490, .360), .28 * smoothstep(.2, 1., n.y));
    float lane = s * 15. + .5 * cwNoise(vec2(x * 3.4, 2.)), cell = floor(lane), open_ = .0017 * smoothstep(.44, .80, cwNoise(vec2(x * 4.3 + cell * 7., cell))); wood *= 1. - .66 * step(.50, cwHash(vec2(cell, 6.))) * (1. - smoothstep(open_, open_ + .0009 + px, abs(fract(lane) - .5) / 15.)) * step(.0003, open_);
    wood *= 1. - .55 * smoothstep(.020, .0, edge); c = mix(c, wood, bare); return c * mix(.60, 1., smoothstep(-1.05, -.1, n.y));
  }
  if (kind < 1.5) {
    float r0 = part > .25 ? .0355 : .255; vec2 w = part > .25 ? vec2(cos(m.x * 6.2832), sin(m.x * 6.2832)) * max(0., .0365 - m.y) : m.xy; if (part > .25) w = p.xz * 0. + vec2(cos(m.x * 6.2832), sin(m.x * 6.2832)) * .018;
    vec2 q = w - vec2(.014, .010) * (r0 / .255); float r = length(q), t = atan(q.y, q.x), rr = r / r0, ring = r + .0045 * sin(3. * t + 1.) * rr + .0025 * sin(7. * t + r * 30.), turn = ring / .0165 + 1.2 * cwNoise(vec2(ring * 60., 1.));
    c = mix(vec3(.300, .170, .078), vec3(.600, .420, .230), smoothstep(.10, .80, rr)); c *= 1. - .30 * pow(.5 + .5 * sin(6.2832 * turn), 2.4) * (1. - smoothstep(.3, .9, fwidth(turn))); c *= .88 + .24 * cwNoise(w * 34.);
    c = mix(c, vec3(.560, .450, .310), .28 * smoothstep(.35, .75, cwNoise(w * 14. + id * 5.)));
    for (int k = 0; k < 3; k++) { float f = float(k), b = 2.0944 * (f + .7 * cwHash(vec2(f, id + 1.))), off = abs(mod(t - b + 3.1416 + .05 * (cwNoise(vec2(r * 26., f + id * 9.)) - .5), 6.2832) - 3.1416) * r, reach = .30 + .45 * cwHash(vec2(f, id + 7.)), wide = .0024 * smoothstep(reach, 1.05, rr); c *= 1. - .70 * (1. - smoothstep(wide, wide + .0007 + px, off)) * step(.0002, wide); }
    float bark = smoothstep(r0 - .013, r0 - .013 + px + .0006, length(w) + .0035 * sin(t * 13.)); if (part < .25) c = mix(c, id > .5 ? vec3(.180, .112, .062) * (.6 + .7 * cwNoise(w * 210.)) : c * .72, bark); return c;
  }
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
`;var Fv=e=>.8*Math.min(1,5/Math.max(e,.1)),Qt={x:42.45,z:-12.6},_n={x0:Qt.x-4.5,x1:Qt.x+9.5,z0:Qt.z-12,z1:Qt.z+12},Ld=vo.log.len/2,hn={f:.42,r:.32,w:.28},Wl={f:2.6,r:.15,w:.45},ti=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,Hv=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${Qt.x.toFixed(3)}, ${Qt.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-Ld).toFixed(3)}), vec2(0.0, ${Ld.toFixed(3)})) - ${(vo.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${ti(dn.creel)}), dKit = length(q - ${ti(dn.kit)});
  float dPath = stationSeg(q, vec2(${hn.f}, 0.0), vec2(${Wl.f}, ${Wl.r})) - ${Wl.w};
  vec2 rug = abs(q - ${ti(on)}) - vec2(${on.halfF}, ${on.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${hn.f}, ${-hn.r}), vec2(${hn.f}, ${hn.r})) - ${hn.w},
              min(dRug,min(dCreel - ${(vo.creel.w/2+.02).toFixed(3)}, dKit - ${(vo.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,Ol=(e,t,n,o,r,a)=>{let c=r-n,l=a-o,h=Math.max(0,Math.min(1,((e-n)*c+(t-o)*l)/(c*c+l*l)));return Math.hypot(e-n-c*h,t-o-l*h)};function Nv(e,t){let n=Ol(e,t,hn.f,-hn.r,hn.f,hn.r)-hn.w,o=Ol(e,t,-.21,.55,2.3,-.09)-.18,r=Ol(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,r)+.08)/.5)))}var Pv="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",Fd="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",Hd="// STATION_ROOT_SCALE";function Nd({scene:e,light:t,water:n=.02,time:o={value:0}}){let r=(b,E,v)=>new X(Qt.x+b,E,Qt.z+v),a=[],l=Math.ceil((_n.x1-_n.x0)/.5),h=Math.ceil((_n.z1-_n.z0)/.5),u=Array.from({length:l*h},()=>[]),A=(b,E)=>[Math.floor((b-_n.x0)/.5),Math.floor((E-_n.z0)/.5)];function i(b){let E=b.geometry.attributes.position,v=b.geometry.index;if(!E)return;b.updateWorldMatrix(!0,!1);let f=[new X,new X,new X],y=v?v.count:E.count;for(let B=0;B<y;B+=3){for(let H=0;H<3;H++)f[H].fromBufferAttribute(E,v?v.getX(B+H):B+H).applyMatrix4(b.matrixWorld);let C=Math.min(f[0].x,f[1].x,f[2].x),S=Math.max(f[0].x,f[1].x,f[2].x),Q=Math.min(f[0].z,f[1].z,f[2].z),R=Math.max(f[0].z,f[1].z,f[2].z);if(S<_n.x0||C>_n.x1||R<_n.z0||Q>_n.z1)continue;let z=a.length;a.push(f.map(H=>[H.x,H.y,H.z]));let[M,k]=A(C,Q),[D,T]=A(S,R);for(let H=Math.max(0,M);H<=Math.min(l-1,D);H++)for(let L=Math.max(0,k);L<=Math.min(h-1,T);L++)u[L*l+H].push(z)}}function s(b,E,v=!1){let[f,y]=A(b,E);if(f<0||y<0||f>=l||y>=h)return v?n:null;let B=-1/0,C=1/0,S=n;for(let Q of u[y*l+f]){let[R,z,M]=a[Q],k=(z[2]-M[2])*(R[0]-M[0])+(M[0]-z[0])*(R[2]-M[2]);if(Math.abs(k)>1e-12){let D=((z[2]-M[2])*(b-M[0])+(M[0]-z[0])*(E-M[2]))/k,T=((M[2]-R[2])*(b-M[0])+(R[0]-M[0])*(E-M[2]))/k,H=1-D-T;D>=-1e-6&&T>=-1e-6&&H>=-1e-6&&(B=Math.max(B,D*R[1]+T*z[1]+H*M[1]))}if(v)for(let D of a[Q]){let T=(D[0]-b)**2+(D[2]-E)**2;T<C&&(C=T,S=D[1])}}return B>-1/0?B:v?S:null}let m=(b,E)=>s(b,E,!0),d=(b,E=16777215)=>{let v=new pt({map:b,color:E,side:ot,fog:!0});return t(v),v},g=(b,E)=>{let v=[],f=[],y=[],B=[],C=new X,S=new Ma;for(let M of E)M.updateMatrixWorld(!0),M.traverse(k=>{if(!k.isMesh)return;let{position:D,normal:T,color:H}=k.geometry.attributes,L=v.length/3,_=k.material.color;S.getNormalMatrix(k.matrixWorld);for(let F=0;F<D.count;F++)v.push(...C.fromBufferAttribute(D,F).applyMatrix4(k.matrixWorld)),f.push(...C.fromBufferAttribute(T,F).applyMatrix3(S).normalize()),y.push(_.r*(H?H.getX(F):1),_.g*(H?H.getY(F):1),_.b*(H?H.getZ(F):1));for(let F of k.geometry.index.array)B.push(L+F);k.geometry.dispose()});let Q=new je;Q.setIndex(B),Q.setAttribute("position",new Pe(v,3)),Q.setAttribute("normal",new Pe(f,3)),Q.setAttribute("color",new Pe(y,3));let R=d(null);R.vertexColors=!0;let z=new Ee(Q,R);return z.name=b,z},p=new Wt;p.name="fishing_station";async function I(){if(!a.length)return console.warn("station: no turf sampled round the seat"),null;let b=Rd((L,_)=>m(Qt.x+L,Qt.z+_),n);p.add(x.seat=_d(Qt,b,t));let E=x1({material:L=>new pt({...L,fog:!0}),light:t});E.draw((L,_)=>{let F=b.rod.at(L);return _.set(Qt.x+F.f,F.y,Qt.z+F.r)});let v=new Wt,f=new pt({color:7230779}),y=b.rod.az,B=new X(-Math.sin(y),0,Math.cos(y));for(let L of b.rests){let _=r(L.f,L.g+L.h,L.r),F=new Ee(new Xo(.011,.014,L.h+.1,6),f);F.position.copy(_).add(new X(0,-(L.h+.1)/2,0)),v.add(F);for(let P of[-1,1]){let N=new X(0,1,0).addScaledVector(B,P*.75).normalize(),G=new Ee(new Xo(.006,.009,.07,5),f);G.position.copy(_).addScaledVector(N,.035),G.quaternion.setFromUnitVectors(new X(0,1,0),N),v.add(G)}}let C=new JA(new je().setFromPoints(b.line.pts.map(L=>r(L.f,L.y,L.r))),new jA({color:15920868,transparent:!0,opacity:.8,fog:!0})),S=r(b.line.pts[0].f,b.line.pts[0].y,b.line.pts[0].r),Q=new X;C.onBeforeRender=(L,_,F)=>{C.material.opacity=Fv(Q.setFromMatrixPosition(F.matrixWorld).distanceTo(S))};let R=new Ee(v1(12),new pt({color:16777215})),z=b.line.pts[1];R.scale.setScalar(nl),R.position.copy(r(z.f,z.y-g1*nl,z.r));let M=E.group.children[0];E.group.remove(M);let k=g("rod_fittings",[E.group,R]),D=g("rod_rests",[v]);for(let L of[M,k,D])L.castShadow=!0;M.frustumCulled=!0,p.add(M,k,D,C),x.resting=[M,k,C];let T=[],H=[];for(let L of a){let _=L.map(F=>Nv(F[0]-Qt.x,F[2]-Qt.z));if(!(Math.max(..._)<.01&&!L.some(F=>Math.abs(F[0]-Qt.x)<2.2&&Math.abs(F[2]-Qt.z)<2.1)))for(let F=0;F<3;F++)T.push(L[F][0],L[F][1]+.012,L[F][2]),H.push(_[F])}if(T.length){let L=new je;L.setAttribute("position",new Pe(T,3)),L.setAttribute("aWorn",new Pe(H,1)),L.computeVertexNormals();let _=new pt({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(_);let F=_.onBeforeCompile,P=_.customProgramCacheKey.bind(_);_.onBeforeCompile=(G,O)=>{F.call(_,G,O),G.vertexShader=`attribute float aWorn; varying float vWorn; varying vec2 vWornXZ;
`+G.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz;`),G.fragmentShader=`varying float vWorn; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+G.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${Qt.x},${Qt.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${ti(on)}) - vec2(${on.halfF},${on.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${ti(dn.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact);`)},_.customProgramCacheKey=()=>P()+"|worn";let N=new Ee(L,_);N.renderOrder=1,p.add(N)}return x.picnic=Md(Qt,m,b,t),p.add(Sd(Qt,m,n,t,o),x.picnic),e.add(p),x.picnic.updateWorldMatrix(!0,!1),x.layout=b,console.info(`station: seat ${b.seat.y.toFixed(2)} m (${(b.seat.y-m(Qt.x,Qt.z)).toFixed(2)} over the turf), log pitched ${(b.log.pitch*57.3).toFixed(1)} deg, net at ${(b.net.up*57.3).toFixed(0)} deg, rod ${(b.rod.pitch*57.3).toFixed(0)} deg, ${a.length} turf triangles`),b}function w(b,E=()=>null){let v=0,f=(B,C)=>{if(!B||B.userData.station)return;B.userData.station=!0;let S=B.onBeforeCompile,Q=B.customProgramCacheKey.bind(B);B.onBeforeCompile=(R,z)=>{S.call(B,R,z);for(let[M,k]of C){if(!R.vertexShader.includes(M)){console.warn("station: meadow anchor missing in",B.name||B.type,M);continue}R.vertexShader=R.vertexShader.replace(M,M+k)}R.vertexShader=Hv+R.vertexShader,C[0][0]===Hd&&R.fragmentShader?.includes("vEntryRest")&&(R.fragmentShader=R.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${Qt.x}, ${Qt.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},B.customProgramCacheKey=()=>Q()+"|station",B.needsUpdate=!0,v++},y=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return b.traverse(B=>{if(!B.isMesh)return;let C=B.material?.name||"";if(/blade/i.test(C))for(let S of[B.material,E(B.material)])f(S,[[Hd,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[Pv," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(C)&&(f(B.material,[[Fd,y]]),f(B.customDepthMaterial,[[Fd,y]]))}),v}let x={sampleGround:i,build:I,clearMeadow:w,ground:m,turfAt:s,group:p,layout:null,resting:[],SEAT:Qt,footprint:{...Qt,rug:on,creel:dn.creel}};return x}var Pd=`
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
`;var{sin:Gd,cos:Ul,tan:Gv,abs:Wv,min:kc,max:Ov}=Math,Nt=(e,t,n)=>new X(e,t,n),os=.3176,Tc=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),Wd=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),or={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},Qr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},Jt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},nr={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},Uv=90,qv=Er;function Od(e=Nt(1,1,1),t=!1,n=()=>Jt.foot){let{piece:o,bolt:r,mesh:a}=za(e,t,Uv),c=Nt(1,0,0),l=Nt(0,Ul(os),-Gd(os));Tc.forEach((i,s)=>o(1+s,Nt(-i.l+.004*s,i.y,i.z),Nt(i.l-.003*s,i.y,i.z),Nt(0,0,1),i.w,i.t,{r:.014,rows:26,dark:(m,d,g,p)=>{let I=p>.3?s<2:p<-.3?s>0:!1,w=(d+i.t)/(2*i.t);return(I?1-.72*kc(1,w*1.8):1)*(d>0?.72:1)}})),Wd.forEach((i,s)=>o(4+s,Nt(-i.l,i.y,i.z),Nt(i.l,i.y,i.z),l,i.w,i.t,{r:.014,rows:s?26:46,dark:(m,d,g,p)=>p<-.3&&s<2?.62:p>.3&&s>0?.8:1}));for(let i of[-1,1]){let s=Gv(os),m=d=>Nt(i*or.x,d,or.z0-s*1.013*d);o(i>0?7:8,m(or.y[0]),m(or.y[1]),c,or.w,or.t,{rows:14,r:.013,dark:(d,g,p,I,w)=>((or.y[0]+or.y[1])/2+p*Ul(os)<-.1?.72:1)*(w<-.3||w>.3?1:.94)}),o(i>0?9:10,Nt(i*Qr.x,Qr.y,Qr.z[0]),Nt(i*Qr.x,Qr.y,Qr.z[1]),c,Qr.w,Qr.t,{rows:8,dark:()=>.62}),Jt.z.forEach(([d,g],p)=>{let I=E=>Nt(i*Jt.x,E,d+g*(Jt.from-E)),w=()=>{let E=Jt.foot;for(let v=0;v<4;v++)E=Ov(Jt.foot-.6,kc(Jt.foot,n(i*Jt.x,d+g*(Jt.from-E))-.05));return E},x=w(),b=I(Jt.top).distanceTo(I(x))/2;o(11+p*2+(i>0?0:1),I(Jt.top),I(x),c,Jt.w,Jt.t,{rows:8,r:.013,dark:(E,v,f)=>.66+.34*kc(1,(f+b)/.1)})}),o(i>0?15:16,Nt(i*nr.x,nr.y,nr.z[0]),Nt(i*nr.x,nr.y,nr.z[1]),c,nr.w,nr.t,{rows:7,r:.01,caps:[0,0],dark:(d,g,p)=>.7+.3*kc(1,(.2875-Wv(p)-.055)/.05)})}let h=0,u=Nt(0,Gd(os),Ul(os));for(let i of[-1,1]){for(let[s,m]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let d of m)r(Nt(i*(.872+.006*qv(h)),Tc[s].y+Tc[s].t-4e-4,Tc[s].z+d),Nt(0,1,0),h++);Wd.forEach((s,m)=>{for(let d of m<2?[-.055,.055]:[0])r(Nt(i*or.x,s.y,s.z).addScaledVector(l,d).addScaledVector(u,s.t-4e-4),u,h++)});for(let s of[-.288])for(let[m,d]of Jt.z)r(Nt(i*(Jt.x+Jt.w-4e-4),s,m+d*(Jt.from-s)),Nt(i,0,0),h++);for(let s of[-.119,.426])r(Nt(i*(Jt.x+Jt.w-4e-4),nr.y,s),Nt(i,0,0),h++)}let A=a();return A.computeBoundingSphere(),A.boundingBox=new lt(Nt(-1.081,-.841,-.567),Nt(1.08,.839,.564)).applyMatrix4(new Ye().makeScale(1/e.x,1/e.y,1/e.z)),A}var Ud=_a+`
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
  vec3 c=mix(vec3(.101,.0725,.0285),vec3(.138,.094,.035),sun);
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
`;function qd(e,t,n,o,r){e.onBeforeCompile=a=>{Object.assign(a.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),a.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Ud+o+a.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-v480"}function Dc(e,t,n){let{x:o,z:r,plate:a,arm:c,hood:l,glass:h,cage:u,foot:A,end:i}=t;e.userData.lantern=t;let s=e.onBeforeCompile,m=e.customProgramCacheKey.bind(e),d="-lantern-v647-"+JSON.stringify(t),g=Math.tan(Math.PI/(n?6:8)).toFixed(7);e.customProgramCacheKey=()=>m()+d,e.onBeforeCompile=(p,I)=>{s(p,I),p.uniforms.uGardenBrush=fo(),p.vertexShader=`varying vec4 vLantern;
`+p.vertexShader.replace("#include <project_vertex>",`
      vLantern=vec4(0.);
      if(gl_VertexID>=${a} && gl_VertexID<${i}){
        float part=gl_VertexID<${c}?1.:gl_VertexID<${l}?2.:gl_VertexID<${h}?3.:
                   gl_VertexID<${u}?4.:gl_VertexID<${A}?5.:6.;
        vec3 eye=cameraPosition-${n?"vSceneWorld":"gardenWorld"};
        vLantern=vec4(eye*mat3(modelMatrix),part);
        ${n?"vMill=position;":""}
      }
      #include <project_vertex>`),p.fragmentShader=`varying vec4 vLantern;
`+p.fragmentShader.replace("#include <opaque_fragment>",`
      if(vLantern.w>.5){
        vec3 p=${n?"vMill":"vPlank"}-vec3(${o.toFixed(5)},${n?"1.335":"1.645"},${r.toFixed(5)});
        const float height=${n?".215":".245"};
        float sun=${n?"sceneFacing(vSceneNormal,sceneKey)*sceneVisibility":"facing*visibility"};
        vec3 eye=normalize(vLantern.xyz);


        vec3 facet=cross(dFdx(p),dFdy(p));
        vec3 n=facet*inversesqrt(max(1e-25,dot(facet,facet))), ray=reflect(-eye,n);
        vec2 axis=n.xz*inversesqrt(max(dot(n.xz,n.xz),1e-6));
        float across=dot(p.xz,vec2(-axis.y,axis.x));

        float halfWidth=abs(dot(axis,p.xz))*${g};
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
      #include <opaque_fragment>`)}}var Vv=[2.377,1.745,-8.098],Kv=e=>e.toFixed(3),ns=`
vec3 porchLight(vec3 p,vec3 n,float away){
  vec3 to=vec3(${Vv.map(Kv).join(",")})-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away));
}
`;var{abs:ra,sin:rs,cos:Vd,pow:Kd,max:oi}=Math;function Yd(e){let t=0;for(let n=0;n<e.count;n++){if(ra(e.getY(n))>.002)continue;let o=e.getX(n),r=e.getZ(n),a=vt.x[o<0?0:1],c=vt.z[r<0?0:1];ra(o-a)>.17||ra(r-c)>.13||(e.setX(n,a+(o<0?.082:-.082)),e.setZ(n,c+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function jd(e,t,n){let c=[],l=[],h=[];function u(d,g,p,I,w){let x=d*e*.5,b=g*n*.5,E=ra(x),v=ra(b),f=.082,y=oi(0,E-e*.5+f),B=oi(0,v-n*.5+f),C=1-f/oi(f,Math.sqrt(y*y+B*B)),S=Math.exp(-10*(x-.034)*(x-.034)),Q=Kd(oi(0,g),6),R=(F,P)=>oi(0,1-ra(x-F)/P),z=Q*(.023*R(-.49,.094)+.012*R(-.254,.042)+.027*R(.49,.061)+.009*R(.394,.092)),M=.0029*rs(17*x+7*b)+.002*rs(4*x-22*b+.7),k=Kd(ra(d),6),D=t*.5-I+M-.007*S-.003*Q-z*w,T=.0023*Vd(32*x+3*b)+.003*rs(12*x+7*b),H=x-d*(p+y*C)-d*k*(.006+.008*Vd(14*b)+.002*rs(19*b+D*74)),L=b-g*(p+B*C)-Q*(.006+.01*S+T+z*w*.69);c.push(H,D,L);let _=(.94+.027*rs(16*x+3*g)+.034*rs(3*x-8*b)+S*.106)*(1-.27*z/.024)*(1+.092*w);return l.push(.52*_,.437*_,.32*_),c.length/3-1}for(let d=0;d<=16;d++)for(let g=0;g<=36;g++){let p=u(2*g/36-1,2*d/16-1,.034,0,0);!g||!d||(g===1&&d===1||g===36&&d===16?h.push(p-37-1,p-1,p,p-37-1,p,p-37):h.push(p-37-1,p-1,p-37,p-37,p-1,p))}let A=[];for(let d=0;d<36;d++)A.push(d);for(let d=0;d<16;d++)A.push(d*37+36);for(let d=36;d>0;d--)A.push(592+d);for(let d=16;d>0;d--)A.push(d*37);let i=A;for(let[d,g,p]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let I=A.map(w=>u(2*(w%37)/36-1,2*Math.floor(w/37)/16-1,d,g,p));for(let w=0;w<I.length;w++){let x=(w+1)%I.length;h.push(i[w],i[x],I[w],i[x],I[x],I[w])}i=I}let s=u(0,0,0,t,0);for(let d=0;d<i.length;d++)h.push(i[d],i[(d+1)%i.length],s);let m=new je;return m.setAttribute("position",new Pe(c,3)),m.setAttribute("color",new Pe(l,3)),m.setIndex(h),m.computeVertexNormals(),m}function Jd(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=fo(),o.vertexShader=`varying vec3 vStone;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),o.fragmentShader=`varying vec3 vStone;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var Xd=`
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
}`;var Yv=`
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
}`,jv=`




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
}`;function zc(e,t,n,o,r,a=null,c=!1){let l=c&&e.userData?.lantern;e.onBeforeCompile=h=>{Object.assign(h.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),c&&(h.uniforms.uTimber=$o(),h.vertexShader=`varying vec3 vPlank;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),h.fragmentShader=`uniform mat4 modelMatrix;
`+ns+Zo+Xd+jv+Yv+`varying vec3 vPlank;
`+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vPlank.z< -7.766&&vPlank.z> -8.72&&abs(vPlank.x-1.466)<.951&&vPlank.y<.254){
          diffuseColor.rgb=stepOak(vPlank,diffuseColor.rgb);
        }else if(vPlank.z < -7.5 && vPlank.y>.26${l?" && vLantern.w<.5":""}){
          vec2 cut, along=rearGrain(vPlank,cut);
          #ifdef USE_MAP
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))diffuseColor.rgb=wornOak(diffuseColor.rgb,texture2D(map,vMapUv,3.1).rgb*diffuse,vMapUv,vPlank,vGardenNormal);
          else
          #endif
          diffuseColor.rgb=timberFinish(diffuseColor.rgb,along,cut.x)*cut.y;
        }`)),c&&(h.uniforms.uGardenBrush=fo()),a&&(h.uniforms.uSillFlowerDetail={value:a},h.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),h.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+h.fragmentShader),h.vertexShader=h.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),h.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+h.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),h.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+o+h.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!a+"-"+c,l&&Dc(e,l,!1)}var Jv=`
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
`;function $d(e,t,n,o){let r=e.onBeforeCompile,a=e.customProgramCacheKey.bind(e);e.onBeforeCompile=c=>{r(c),e.isMeshDepthMaterial||P1(c),Object.assign(c.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:n,uSillWorldToLocal:{value:o}}),c.vertexShader=Jv+c.vertexShader,c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),c.vertexShader=c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),c.vertexShader=c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>a()+"-sill-wind-v369g"}var Xv=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],$v=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),xo=new Set(Xv.filter(e=>!$v.has(e))),Zd=[...xo].map(e=>{let t="LOOK_"+e.toUpperCase();return`#ifndef ${t}
#define ${t}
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
`,aa=16,mn={rect:{value:Array.from({length:aa},()=>new Ct(0,0,-1,-1))},no:{value:new Float32Array(aa)},span:{value:Array.from({length:4},()=>new Ce(0,0))},kind:{value:new Float32Array(aa)},n:0},ni=[];function eh(e,t=!1,n=-3.52,o=1.47){if(mn.n>=aa)return;let r=e.max.x-e.min.x,a=e.max.z-e.min.z,c={rect:null,wall:0,kind:t?1:0,no:mn.n++};a<r?(c.rect=[e.min.x,e.min.y,e.max.x,e.max.y],c.wall=e.min.z>n?0:1):(c.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],c.wall=e.min.x<o?2:3),ni.push(c),ni.sort((l,h)=>l.wall-h.wall||l.no-h.no),ni.forEach((l,h)=>{mn.rect.value[h].fromArray(l.rect),mn.kind.value[h]=l.kind,mn.no.value[h]=l.no}),mn.span.value.forEach((l,h)=>l.set(ni.filter(u=>u.wall<h).length,ni.filter(u=>u.wall<=h).length))}var th=`uniform vec4 uHwOpen[${aa}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${aa}], uHwOpenKind[${aa}];
`,oh=`{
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
}`,nh=`{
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
}`,rh=`{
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
}`,ah=`{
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
}`,Zv=`
vec3 oiledPlank(vec3 c,float mean,vec2 p,float id,float fine){
  float art=clamp(dot(c,vec3(.2126,.7152,.0722))/mean,.30,1.45), shift=17.*id;
  float sway=.010*sin(p.y*2.3+id*1.9)+.006*hwNoise(vec2(p.y*3.1,id*5.));
  float figure=hwNoise(vec2((p.x+sway)*46.+shift,p.y*.9+id*3.)), pores=hwNoise(vec2((p.x+sway)*620.+shift,p.y*9.)), wash=hwNoise(vec2(p.x*9.+shift,p.y*1.7+id));
  vec3 oak=mix(vec3(.300,.098,.022),vec3(.640,.270,.072),clamp(.62+.30*(figure-.5)+.26*(wash-.5)+.26*(hwNoise(vec2(id*7.3,2.1))-.5),0.,1.));
  oak*=1.-.12*fine*smoothstep(.62,.92,pores);
  return oak*1.4*mix(1.,art,.34);
}
`,ex=`{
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
}`;function sh(e,t){let n=new Ce(t.x[1]-t.x[0],t.side*(t.y[1]-t.y[0])),o=`
  if(vDoorEye.z*uDoorSize.y>0.)diffuseColor.rgb*=1.+3.4*porchLight(vec3(${t.x[0].toFixed(3)}+vMapUv.x*uDoorSize.x,${t.y[1].toFixed(3)}-vMapUv.y*abs(uDoorSize.y),-7.700),vec3(0.,0.,-1.),1./gl_FragCoord.w);`;e.onBeforeCompile=r=>{r.uniforms.uTimber=$o(),r.uniforms.uDoorSize={value:n},r.vertexShader=`varying vec3 vDoorEye;
`+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 fromLeaf=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
      vDoorEye=vec3(dot(fromLeaf,normalize(modelMatrix[0].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[1].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[2].xyz)));`),r.fragmentShader=`varying vec3 vDoorEye; uniform vec2 uDoorSize;
`+(t.side<0?ns:"")+Zo+sa+Zv+r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+ex+(t.side<0?o:""))},e.customProgramCacheKey=()=>"door-light-v647-"+t.side}var ih=xo.has("house");function ch(e,t,n,o,r,a,c=!1){let l=h=>new t.Color(...h.map(u=>u/255)).convertSRGBToLinear();e.onBeforeCompile=h=>{Object.assign(h.uniforms,{uChimneySun:n,uChimneyLive:a,uChimneyLit:{value:l(c?[103,106,98]:ih?[152,120,92]:[169,155,128])},uChimneyShade:{value:l(c?[43,47,43]:ih?[54,41,26]:[49,54,45])},uChimneyMedian:{value:l(c?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),h.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),h.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+sa+r+h.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${c?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${c?"":ah}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"weathered-chimney-v568-plain-"+c}var lh=`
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
`;var Wo=.05,rr=800,as=720,ss=-12,ri=-20,{smoothstep:fh}=Tt;function ai(e,t){return(t===2?.1:.16)*Math.sin(.38*e+t*2.1)+.05*Math.sin(e*1.05+.7)}function si(e,t){return t===1?.34+.07*Math.sin(e*.5+1):t===2?.68+.09*Math.sin(.45*e+2):.52+.1*Math.sin(.42*e+.4)}function Ah(e){let t=367,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=new Float32Array(rr*as*2);function r(u,A,i,s,m){let d=(u-ss)/Wo-.5,g=(A-ri)/Wo-.5;for(let p=Math.max(0,Math.ceil(g-11));p<=Math.min(as-1,g+11);p++)for(let I=Math.max(0,Math.ceil(d-11));I<=Math.min(rr-1,d+11);I++){let w=(I-d)*Wo,x=(p-g)*Wo,b=w*i+x*s,E=x*i-w*s,v=1-b*b*20-E*E*64,f=1-b*b*3.45-E*E*5.4,y=2*(p*rr+I);v>0&&(o[y]+=m*v*v),f>0&&(o[y+1]+=m*f*f)}}for(let[u,A]of e.entries()){let i=0,s=A.slice(1).map(([g,p],I)=>{let[w,x]=A[I],b=g-w,E=p-x,v=Math.hypot(b,E);return i+=v,{x:w,z:x,u:b/v,v:E/v,start:i-v,end:i}}),m=[132,48,138][u],d=[4.3,3.1,1.35][u];for(let g=0;g<m;g++){let p=g%9===0,I=(n()+n()+n()-1.5)*.78+(p?(g%2?1:-1)*1.13:0),w=6.283*n(),x=.51+.21*n(),b=g%2?1:-1,E=0,v=i-n()**2*d;for(let f=n()*x;f<v;f+=x+.11*(n()-.5)){for(;f>s[E].end;)E++;let y=s[E],B=f-y.start,C=u===1?0:1-fh(f,.15,2.2),S=si(f,u)+.3*C,Q=I+.19*Math.sin(w+f*1.12)+.13*(n()-.5),R=ai(f,u)+S*Q+b*(.068+.042*n()),z=y.x+B*y.u-R*y.v,M=y.z+B*y.v+R*y.u;r(z,M,y.u,y.v,(p?.72:1)*(1-fh(f,v-.85,v))),b=-b}}}let a=new Uint8Array(o.length);for(let u=0;u<o.length;u+=2)o[u+1]&&(a[u]=Math.round(255*(1-Math.exp(-.154*o[u]))),a[u+1]=Math.round(255*(1-Math.exp(-.027*o[u+1]))));for(let u=Math.floor((11-ri)/Wo);u<as;u++){let A=ri+(u+.5)*Wo;for(let i=Math.floor((9-ss)/Wo);i<(12-ss)/Wo;i++){let s=ss+(i+.5)*Wo,m=Nu(s,A);if(!m)continue;let d=2*(u*rr+i);a[d]=Math.max(a[d],Math.round(255*.73*m)),a[d+1]=Math.max(a[d+1],Math.round(255*.84*Math.sqrt(m)))}}o=null;let c=new Jo(a,rr,as,Sn);c.minFilter=c.magFilter=$t,c.needsUpdate=!0;let l=new Ct(ss,ri,Wo*rr,Wo*as);function h(u,A,i=0){let s=(u-ss)/Wo-.5,m=(A-ri)/Wo-.5,d=Math.floor(s),g=Math.floor(m);if(d<0||g<0||d>=rr-1||g>=as-1)return 0;let p=(g*rr+d)*2+i,I=p+2*rr;return((a[p]*(1-s+d)+a[p+2]*(s-d))*(1-m+g)+(a[I]*(1-s+d)+a[I+2]*(s-d))*(m-g))/255}return{texture:c,frame:l,sample:h}}var uh=xo.has("ground"),dh=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],hh=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],mh=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function tx(e,{N:t,x0:n,z0:o,cw:r,ch:a}){let l=7.839999999999999;for(let h of[dh,mh,hh])for(let u=1;u<h.length;u++){let[A,i]=h[u-1],[s,m]=h[u],d=s-A,g=m-i,p=d*d+g*g,I=Math.max(0,Math.floor((Math.min(A,s)-2.8-n)/r)),w=Math.min(t-1,Math.ceil((Math.max(A,s)+2.8-n)/r)),x=Math.max(0,Math.floor((Math.min(i,m)-2.8-o)/a)),b=Math.min(t-1,Math.ceil((Math.max(i,m)+2.8-o)/a));for(let E=x;E<=b;E++){let v=o+E*a-i;for(let f=I;f<=w;f++){let y=n+f*r-A,B=Math.max(0,Math.min(1,(y*d+v*g)/p)),C=y-B*d,S=v-B*g,Q=C*C+S*S;if(Q>=l)continue;let R=(E*t+f)*4;e[R]=Math.max(e[R],Math.round(255*(1-is(1.6,2.8,Math.sqrt(Q)))))}}}}var is=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function ox(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function ql(e,t,n,o=0,r=0){let{N:a,x0:c,z0:l,cw:h,ch:u}=e;function A(d,g,p,I){let w=new Int32Array(a),x=new Float64Array(a),b=Math.floor(d*p+I);for(let E=0;E<a;E++){let v=(d+E*g)*p+I,f=Math.floor(v),y=v-f;w[E]=f-b,x[E]=y*y*(3-2*y)}return{first:b,index:w,weight:x,n:w[a-1]+2}}let i=A(c,h,t,o),s=A(l,u,n,r),m=new Float64Array(i.n*s.n);for(let d=0;d<s.n;d++)for(let g=0;g<i.n;g++)m[g+d*i.n]=ox(i.first+g,s.first+d);return(d,g)=>{let p=i.index[d]+s.index[g]*i.n,I=i.weight[d],w=s.weight[g],x=m[p]*(1-I)+m[p+1]*I,b=m[p+i.n]*(1-I)+m[p+i.n+1]*I;return x*(1-w)+b*w}}function nx({N:e,cw:t,ch:n,h:o},r,a,c){let l=(t+n)*.25,h=Math.max(t,n);for(let u=0,A=0;u<e;u++)for(let i=0;i<e;i++,A++){let s=c[A]-a[A],m=Math.abs(s),d=s-Math.sign(s)*Math.min(l,m*.5);if(m<2*h&&i>0&&i<e-1&&u>0&&u<e-1){let g=(o[A+1]-o[A-1])/(2*t),p=(o[A+e]-o[A-e])/(2*n),I=Math.sqrt(g*g+p*p);if(I>.001){let w=Math.max(-m,Math.min(m,(r-o[A])/I));d+=(w-d)*(1-is(h,2*h,m))}}c[A]=Math.max(-8,Math.min(8,d))}return c}function ph(e,t=.02,n={}){let{N:o,x0:r,z0:a,cw:c,ch:l,h}=e,u=Math.hypot(c,l),A=E=>{let v=new Float32Array(o*o);for(let f=0;f<o*o;f++)v[f]=E(f)?1e9:0;for(let f=0;f<o;f++)for(let y=0;y<o;y++){let B=f*o+y;if(!v[B])continue;let C=v[B];y>0&&(C=Math.min(C,v[B-1]+c)),f>0&&(C=Math.min(C,v[B-o]+l),y>0&&(C=Math.min(C,v[B-o-1]+u)),y<o-1&&(C=Math.min(C,v[B-o+1]+u))),v[B]=C}for(let f=o-1;f>=0;f--)for(let y=o-1;y>=0;y--){let B=f*o+y;if(!v[B])continue;let C=v[B];y<o-1&&(C=Math.min(C,v[B+1]+c)),f<o-1&&(C=Math.min(C,v[B+o]+l),y<o-1&&(C=Math.min(C,v[B+o+1]+u)),y>0&&(C=Math.min(C,v[B+o-1]+u))),v[B]=C}return v},i=A(E=>h[E]>t),s=A(E=>!(h[E]>t)),m=nx(e,t,i,s),d=new Uint8Array(o*o*4);tx(d,e);let g=ql(e,.075,.15,1.3,2.1),p=ql(e,.17,.3,5,9),I=xo.has("band")?ql(e,.3,.3):null;for(let E=0;E<o;E++)for(let v=0;v<o;v++){let f=E*o+v,y=r+v*c,B=a+E*l,C=Math.max(v-1,0),S=Math.min(v+1,o-1),Q=Math.max(E-1,0),R=Math.min(E+1,o-1),z=(h[E*o+S]-h[E*o+C])/((S-C)*c),M=(h[R*o+v]-h[Q*o+v])/((R-Q)*l),k=Math.sqrt(z*z+1+M*M),D=(-z*.84+.242-M*.485)/k,T=Math.min(Math.max(1+.85*(D/.242-1),.75),1.3),H=.62*(g(v,E)-.5)+.38*(p(v,E)-.5);if(H=Math.tanh(4*H)*.5,T*=1+.3*H,I){let V=Math.hypot(15.3,5.4),U=((y-11.5)*15.3+(B- -7.7)*5.4)/(V*V),q=-5.4/V,W=15.3/V,Y=(y-11.5)*q+(B- -7.7)*W+2.5*(I(v,E)-.5),te=is(-1,1.5,Y)*(1-is(4,14,Y))*is(-.1,.1,U)*(1-is(.92,1.12,U));T*=1-.52*te}let L=Math.min(1,Math.max(0,.5+(T-1)/.84));d[f*4+1]=Math.round(Math.min(i[f]/6,1)*255),d[f*4+2]=Math.round(L*255),d[f*4+3]=Math.round((.5+m[f]/16)*255)}let w=new Jo(d,o,o,_o,po);w.magFilter=$t,w.minFilter=$t,w.generateMipmaps=!1,w.wrapS=w.wrapT=Ia,w.flipY=!1,w.needsUpdate=!0;let x=new Ct(r-.5*c,a-.5*l,o*c,o*l),b=Ah([_c,Lc,Fc]);return{tex:w,wear:b,uniforms:{uTurf:{value:null},uBedTile:Qn.bed,uTread:{value:b.texture},uTreadFrame:{value:b.frame},uTreeFoot:{value:new Ce(n.trunk?.[0]??-1e3,n.trunk?.[2]??-1e3)},uStoneFrame:{value:new Ct},uStoneHalf:{value:new Ce},uHomeFrame:{value:new Ct},uHomeHalf:{value:new Ce},uGround:{value:w},uGroundBox:{value:x}}}}function Vl(e){let t=[];for(let n=0;n+1<e.length;n++){let o=e[Math.max(n-1,0)],r=e[n],a=e[n+1],c=e[Math.min(n+2,e.length-1)],l=Math.max(1,Math.ceil(Math.hypot(a[0]-r[0],a[1]-r[1])/.8));for(let h=0;h<l;h++){let u=h/l,A=u*u,i=A*u;t.push([0,1].map(s=>.5*(2*r[s]+(-o[s]+a[s])*u+(2*o[s]-5*r[s]+4*a[s]-c[s])*A+(-o[s]+3*r[s]-3*a[s]+c[s])*i)))}}return t.push(e[e.length-1]),t}var Kl=e=>e.slice(1).reduce((t,n,o)=>t+Math.hypot(n[0]-e[o][0],n[1]-e[o][1]),0),_c=Vl(dh),Lc=Vl(mh),Fc=Vl(hh),uE=Kl(_c),dE=Kl(Lc),hE=Kl(Fc),Rr=Zd,ar=Mn+`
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
`;var Oo={half:55,near:200,far:700},gh={tan:.012,max:.5},Hc=e=>e.toFixed(4),ii="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",xh=`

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
 float shK=4096./uShSize.x,texM=${Hc(2*Oo.half)}/uShSize.x,rFar=${Hc(gh.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${Hc(Oo.far-Oo.near)}*${Hc(gh.tan)}/texM;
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
`,bo=Rr+Mn+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${xh}vec3 sceneShadeTint(float lit){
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
`,rx=`
float mossHash(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float mossNoise(vec3 p) { vec3 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u);
  return mix(mix(mix(mossHash(i), mossHash(i + vec3(1., 0., 0.)), u.x), mix(mossHash(i + vec3(0., 1., 0.)), mossHash(i + vec3(1., 1., 0.)), u.x), u.y),
    mix(mix(mossHash(i + vec3(0., 0., 1.)), mossHash(i + vec3(1., 0., 1.)), u.x), mix(mossHash(i + vec3(0., 1., 1.)), mossHash(i + 1.), u.x), u.y), u.z); }
vec4 barkMoss(vec3 p, float shade, float low, float furrow, float foot) {
  float patches = mossNoise(p * vec3(3.1, 1.7, 3.1)); if (.66 * patches + .24 * (shade - .5) + .17 * low + .18 * (furrow - .5) < .33) return vec4(0.);
  float lobes = mossNoise(p * vec3(12., 8., 12.) + 7.), ragged = mossNoise(p * 38.);
  float bed = .66 * patches + .24 * lobes + .10 * ragged + .24 * (shade - .5) + .17 * low - .12 + .18 * (furrow - .5), on = smoothstep(.55, .70, bed) * .85;
  float fine = 1. - smoothstep(.002, .009, foot), tuft = fine > 0. ? mix(.5, mossNoise(p * 210.), fine) : .5, crown = smoothstep(.56, .86, bed + .10 * (lobes - .5));
  vec3 c = mix(vec3(.044, .058, .018), vec3(.190, .212, .056), clamp(.16 + .52 * crown + .62 * (tuft - .5), 0., 1.));
  return vec4(c * (.70 + .30 * smoothstep(.56, .68, bed)), on);
}
`,ax=`
vec3 barkWay(vec3 p) {
  vec2 out_ = p.xz - vec2(29.507, -3.097); float r = max(length(out_), .001), low = 1. - smoothstep(1.6, 2.9, p.y), fork = clamp(p.y - 5.15, 0., 4.);
  vec2 lean = vec2(.14 * p.y + .70 * fork, -.02 * p.y + .13 * fork), foot = .42 * out_ / r + vec2(29.507, -3.097), way = mix(p.xz, foot, low) - lean;
  return vec3(way.x, p.y * (1. + .22 * min(fork, 1.)) - 1.1 * low * max(r - .35, 0.), way.y);
}
float barkFace(vec3 q) { return .64 * mossNoise(q * vec3(15., .95, 15.)) + .36 * mossNoise(q * vec3(29., 2.1, 29.) + 11.); }


float barkPlate(vec3 q, vec3 spread, float out_) {
  float d = out_ < 1. ? abs(mossNoise(q * vec3(19., 1.35, 19.) + 41.) - .5) : 0.; return out_ > 0. ? mix(d, abs(mossNoise((q + spread) * vec3(19., 2.1, 19.) + 41.) - .5), out_) : d; }
vec3 barkNear(vec3 c, vec3 p, vec3 q, vec3 sun, float px, float lit) {
  float near = 1. - smoothstep(.0028, .0075, px); if (near <= 0.) return c;
  vec2 out_ = p.xz - vec2(29.507, -3.097); float r = max(length(out_), .001), root = smoothstep(.62, .98, r) * (1. - smoothstep(1.6, 2.9, p.y)); vec3 spread = vec3(out_.x, 0., out_.y) * (1.75 / r);
  vec3 bent = q + vec3(.016, 0., .016) * (mossNoise(q * vec3(31., 9., 31.)) - .5); float d = barkPlate(bent, spread, root), worn = mossNoise(q * vec3(9., 2.6, 9.) + 17.);
  float wide = mix(.018, .072, smoothstep(.25, .75, worn)) + .022 * root, seam = 1. - smoothstep(wide * .35, wide + 9. * px, d);
  float rise = smoothstep(0., .17, d) - smoothstep(0., .17, barkPlate(bent + vec3(sun.x, .12, sun.z) * .0075, spread, root));
  float check = 1. - smoothstep(.012, .034 + 9. * px, abs(mossNoise(q * vec3(23., 12.5, 23.) + 63.) - .5)); check *= smoothstep(.45, .70, worn) * smoothstep(.03, .10, d);
  c *= 1. + near * clamp((1.5 + .9 * root) * rise, -.30, .34) * (.45 + .55 * lit);
  return mix(c, c * vec3(.40, .35, .37), near * max(seam * .86, check * .50));
}
vec3 barkPaint(vec3 p, vec3 sun, float px, float lit) {
  float sway = mossNoise(p * vec3(1.9, .75, 1.9)); vec3 q = barkWay(p) + vec3(.09, 0., -.07) * (sway - .5);
  float near = 1. - smoothstep(.004, .020, px), hair = near > 0. ? mix(.5, mossNoise(q * vec3(76., 5.5, 76.) + 3.), near) : .5, soft = .013 + 6. * px;
  float face = barkFace(q), h = face + .07 * (hair - .5) + .10 * (sway - .5), cleft = 1. - smoothstep(.400 - soft, .400 + soft, h), plate = smoothstep(.560 - 2. * soft, .560 + 2. * soft, h);
  float crack = px > .032 ? 0. : (1. - smoothstep(.245 - 1.6 * soft, .245 + 1.6 * soft, mossNoise(q * vec3(24., .80, 24.) + 29.) + .10 * (hair - .5))) * (1. - smoothstep(.010, .032, px));
  vec3 c = mix(vec3(.238, .158, .104), vec3(.352, .246, .160), plate); c = mix(c, vec3(.112, .071, .055), max(cleft * .84, crack * .74));
  if (px < .030) { float lip = face - barkFace(q + vec3(sun.x, 0., sun.z) * .009); c *= 1. + clamp(1.7 * lip, -.16, .24) * (1. - smoothstep(.006, .030, px)) * (.45 + .55 * lit); }
  return barkNear(c * mix(vec3(.94, .97, 1.07), vec3(1.06, 1.01, .93), smoothstep(.3, .7, sway)) * (1. + .15 * (hair - .5)), p, q, sun, px, lit);
}
`,vh="vec3(.97815,0.,.20791)",ci=`
#ifdef SHADE_AT_POINTS
${Rr}
uniform sampler2D uShMap; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${xh}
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
`;function Ln(e,t,n,o,{wind:r=!1,turf:a=!1,glass:c=!1,roof:l=!1,bark:h=!1,soft:u=!1,stiff:A=!1,skim:i=!1,trim:s=!1,leafy:m=!1,houseCentre:d=null,bank:g=null,ground:p=null}={}){let I=!!e.userData.glints,w=e.onBeforeCompile,x=e.customProgramCacheKey.bind(e);e.onBeforeCompile=b=>{w(b),(a||h||s)&&(b.uniforms.uGardenBrush=fo()),l&&(b.uniforms.uLimeTile=Qn.lime),b.vertexShader=b.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(b.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s&&(b.uniforms.uHouseCentre={value:d},b.uniforms.uTimber=$o()),a&&p&&Object.assign(b.uniforms,p.uniforms),a&&p&&g&&Object.assign(b.uniforms,{uSea:g.level,uBankTime:g.time});let E=i&&g;E&&Object.assign(b.uniforms,{uSkimSea:g.level,uSkimTime:g.time});let v=a&&p&&!r;b.vertexShader=(v?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+ii+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(l?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+b.vertexShader.replace("#include <project_vertex>",`${l?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${l?".012":i?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${A?"+uSceneSun*.9":""},1.);`}
   ${v?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(A||i)&&(b.vertexShader=`uniform vec3 uSceneSun;
`+b.vertexShader),h&&(b.vertexShader=`varying vec3 vWoodRest;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),b.fragmentShader=`varying vec3 vWoodRest;
`+rx+ax+b.fragmentShader);let f=a&&p?`uniform mat4 uShMatrix;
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
   ${h?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${a||h||m||I?"":`shFaces=${l?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${l?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${a&&p?"apronShadow(vSceneGround)":i?"timberShadow()":h||A?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${a?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${a&&p?"outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${a&&p&&g?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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
      outgoingLight+=rim*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); }`:u?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;
      outgoingLight *= mix(1.,(.80+.28*f)*mix(.86,1.,smoothstep(0.,.85,f)),uSceneLive);

      vec3 look=vSceneWorld-cameraPosition; float away=length(look); look/=away; vec3 toEye=vSceneNormal/max(length(vSceneNormal),1e-4);
      if(dot(toEye,look)>0.)toEye=-toEye;

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${vh})*sign(dot(sceneKey,${vh}))*(1.-smoothstep(9.,18.,away))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*(1.-smoothstep(16.,40.,away))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:m?`{
      float up=sceneFacing(vSceneNormal,sceneKey);
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      vec3 look=vSceneWorld-cameraPosition; float away=length(look), against=max(0.,dot(look/away,sceneKey));
      float through=against*against*against*sceneVisibility*(1.-smoothstep(9.,26.,away));
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22)),uSceneLive); }`:`outgoingLight *= mix(1.,${a?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${a?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);`}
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
   ${l?`{


    float distRoof=length(cameraPosition-vSceneWorld);
    float roofFar=smoothstep(17.,78.,distRoof);
    float u=vRoofLocal.x, v=vRoofLocal.y*1.56;
    float facingRoof=sceneFacing(vSceneNormal,sceneKey);
    float oldLight=sceneSurfaceLight(facingRoof,sceneVisibility);
    float face=sceneFacing(vSlopeNormal,sceneKey);
    float planeLight=sceneSurfaceLight(face,sceneVisibility);


    float planarShare=mix(.22,.99,roofFar)*uSceneLive;
    outgoingLight*=mix(1.,planeLight/max(oldLight,.01),planarShare);
    ${xo.has("house")?nh:"outgoingLight*=1.-.22*roofFar*(1.-smoothstep(.0,.13,fract(v/.95)));"}

    ${rh}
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
  `,C=c?"vec2 q = vGlassUv;":"#include <opaque_fragment>";b.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(s?Zo+" uniform vec3 uHouseCentre;":"")+(l?" varying vec3 vRoofLocal, vSlopeNormal;"+Zi+sa+ji+c1:"")+`
`+bo+(a&&p?ar:"")+(a&&p&&g?Gu:"")+(E?lh:"")+f+y+b.fragmentShader.replace(C,B+C)},e.customProgramCacheKey=()=>x()+"-scene-light-v713-"+(l?"hw-":"")+(A?"stiff-":"")+(i?"skim-":"")+(m?"leafy-":"")+(I?"glints-":"")+[r,a,c,l,h,u,s,!!p,!!(a&&p&&g)].join("-"),e.needsUpdate=!0}function yh(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var wh=bo.slice(bo.indexOf("vec3 sceneTurfTint("),bo.indexOf("float sceneFacing("));var{abs:cs,min:oo,max:ia,sqrt:Eh}=Math,Fn={x:2.229,z:1.014,w:1.4,d:.62},Nc=Fn;function Ro(e,t,n,o){let r=ia(cs(e)-n,0),a=ia(cs(t)-o,0);return Eh(r*r+a*a)}function sx(e,t){let{x:[n,o],z:[r,a]}=vt,c=Ro(e-(n+o)*.5,t-(r+a)*.5,(o-n)*.5,(a-r)*.5),l=Ro(e-Nc.x,t-Nc.z,Nc.w*.5+.045,Nc.d*.5+.048),h=Ro(e-1.466,t+8.19,.94,.54),u=.048+Ro(e-1.466,t+8.708,1.036,.298),A=oo(cs(e+1.921),cs(e-5.838)),i=.074+Ro(A,t-.927,.524,.208);return oo(c,l,h,u,i)}function ls(e,t,n,o){if(!o||e<-9||e>-2||n<-11||n>-5)return 0;let r=o[0]*e+o[8]*n+o[12]-1.466,a=o[2]*e+o[10]*n+o[14]+8.38,c=oo(1,Ro(r,a,1.04,.485)/.53);return oo(0,.026-(t+o[13]))*(1-c*c*(3-2*c))}function bh(e,t,n,o,r,a,c,l){if(t>=.6)return ls(e,t,n,o);let h=r(e,n);if(h>=.25)return 0;let u=h-t,A=oo(1,(.25-h)/.1),i=A*A*(3-2*A);if(a){let s=1-.54*i;for(let m=c;m<c+2;m++){let d=a.getX(m),g=a.getZ(m),p=a.getY(m);(d*l.x)**2+(g*l.z)**2>.11**2||a.setXYZ(m,d*s,p+oo(0,-.016/l.y-p)*i,g*s)}}return(u-ia(.012,oo(.023,u)))*i}function fs(e,t,n,o){let r=1/0;if(n&&e>-16&&e<14&&t>-19&&t<14&&(r=sx(n[0]*e+n[8]*t+n[12],n[2]*e+n[10]*t+n[14])),t>6&&t<22&&e>4&&e<17&&(r=oo(r,.96*ia(0,Hu(e,t)))),t<-10&&e<0&&e>-17){let a=e+7.86,c=t+19.78;r=oo(r,Ro(.849*a+.529*c,.529*a-.849*c,.622,2.778))}if(e>18&&e<35&&t>-10&&t<6){let a=e-26.71,c=t+2.185,l=cs(.788*a+.6157*c),h=cs(.6157*a-.788*c);r=oo(r,Ro(l-.882,h-.338,.112,.111),.249+Ro(l,h,.954,.37))}if(e>2&&e<21&&t>-15&&t<0&&(r=oo(r,Ro(e-8.956,t+8.255,.109,.105),Ro(e-14.102,t+7.162,.109,.105))),o&&e>34){let a=e-o.x,c=t-o.z;r=oo(r,Ro(a,c,.27,.75),Ro(a-o.rug.f,c-o.rug.r,o.rug.halfF+.03,o.rug.halfR+.03),Ro(a-o.creel.f,c-o.creel.r,.34,.34))}return r}function Yl(e,t){return .5+.31*Math.sin(2.32*e+2.83*t+.41*Math.sin(1.1*t-.3*e))+.19*Math.sin(4.17*e-5.16*t)}function Bh(e,t,n,o,r){let a=e.attributes.position,c=e.attributes._height??e.attributes._height4,l=o?.tex?.image,h=o?.uniforms.uGroundBox.value,u=l?.data,A=l?.width,i=l?.height,s=t.x,m=t.z;return(d,g,p,I,w,x=0)=>{let b=fs(d,p,n,r),E=1/0;if(u&&g<.6){let R=(d-h.x)*A/h.z-1,z=(p-h.y)*i/h.w-1,M=Math.floor(R),k=Math.floor(z),D=R-M,T=z-k;if(M>=0&&M<A-1&&k>=0&&k<i-1){let H=4*(M+k*A)+3,L=H+4*A,_=u[H]+(u[H+4]-u[H])*D,F=u[L]+(u[L+4]-u[L])*D,P=8-(_+(F-_)*T)*(16/255);if(P<2.3){if(P<.044)return 0;let N=vc(d,p),G=Yl(d,p),O=.075+.403*N-(.6-.36*N)*G,V=P-O;if(V<.133)return 0;b=oo(b,V*(.85+.15*oo(1,V/.75))),E=.22+.205*G+.54*P}else b=oo(b,P)}}if(b<.035)return 0;if(b>5.84||(b-.39)*x>.68)return 32767;let v=0,f=0;for(let R=I;R<I+w;R++){let z=a.getX(R)*s,M=a.getZ(R)*m;v=ia(v,z*z+M*M),f=ia(f,c.getX(R))}let y=Eh(v),B=.367*f,C=b-.022,S=y+B,Q=C<S?C/S:(C-B)/ia(1e-4,y);return E<1/0&&(f>E&&(Q=oo(Q,E/f)),f*oo(1,Q)<.115)||Q<.081?0:oo(32767,Math.floor(Q*(32767/8)))}}var{smoothstep:ca}=Tt,Pc=[];for(let[e,t]of[_c,Lc,Fc].entries()){let n=0;for(let o=1;o<t.length;o++){let[r,a]=t[o-1],c=t[o][0]-r,l=t[o][1]-a,h=Math.hypot(c,l);Pc.push({x:r,z:a,along:n,route:e,len:h,u:c/h,v:l/h}),n+=h}}function Ch(e,t){let n=t===1?1:ca(e,1.14,2.4),o=t===0?ca(e,13,16):t===1?ca(e,14,16):ca(e,10,12);return n*(1-o)}function ix(e,t){let n=2,o,r,a;for(let i of Pc){let s=e-i.x,m=t-i.z;if(Math.abs(s)>2||Math.abs(m)>2)continue;let d=s*i.u+m*i.v,g=m*i.u-s*i.v,p=Math.max(0,Math.min(d,i.len)),I=(d-p)**2+g*g;I>=n||(n=I,o=i,r=p,a=g)}if(!o)return 0;let c=o.route,l=o.along+r,h=Math.abs((a<0?-1:1)*Math.sqrt(n)-ai(l,c))/si(l,c),u=1-ca(h,.22,1.13),A=ca(h,.75,1.16)*(1-ca(h,1.16,1.86));return Ch(l,c)*(-.072*u+A*(.023+.012*Math.sin(l*4.3)))}function cx(e,t,n,o){e.updateWorldMatrix(!0,!1);let r=e.geometry,a=r.attributes.position,c=r.index.array,l=e.matrixWorld,h=new X(0,1,0).transformDirection(l),u=new X().setFromMatrixScale(l);if(h.y<.999)throw Error("Expected upright island");let A=new Float32Array(a.count*3),i=new Uint8Array(a.count),s=new X,m=new Map;for(let d=0;d<a.count;d++){if(s.fromBufferAttribute(a,d).applyMatrix4(l),s.y<.09&&s.y>-.04){let g=Lu(n,s.x,s.y,s.z,o);g!==s.y&&(a.setY(d,a.getY(d)+(g-s.y)/u.y),s.y=g)}if(s.x>-12&&s.x<28&&s.z>-19&&s.z<16&&s.y>.14){let g=ix(s.x,s.z)+ls(s.x,s.y,s.z,t);g!==0&&(a.setY(d,a.getY(d)+g/u.y),s.y+=g,i[d]=1)}n&&s.y<.17&&s.y>-.058&&(s.z>13&&s.z<18&&s.x>8&&s.x<14||s.z<-16&&s.z>-21&&s.x>-11&&s.x<-6)&&(i[d]=1),s.toArray(A,d*3)}a.needsUpdate=!0;for(let d=0;d<c.length;d+=3){if(!(i[c[d]]||i[c[d+1]]||i[c[d+2]]))continue;let g=3*c[d],p=3*c[d+1],I=3*c[d+2],w=A[g],x=A[g+2],b=A[p]-w,E=A[p+2]-x,v=A[I]-w,f=A[I+2]-x,y=b*f-E*v;if(Math.abs(y)<1e-7)continue;let B={i:g,j:p,l:I,x:w,z:x,u:b,v:E,a:v,b:f,det:y};for(let C=Math.floor(w+Math.min(0,b,v));C<=w+Math.max(0,b,v);C++)for(let S=Math.floor(x+Math.min(0,E,f));S<=x+Math.max(0,E,f);S++){let Q=128*C+S;m.has(Q)||m.set(Q,[]),m.get(Q).push(B)}}return(d,g)=>{for(let p of m.get(Math.floor(d)*128+Math.floor(g))||[]){let I=d-p.x,w=g-p.z,x=(I*p.b-w*p.a)/p.det,b=(w*p.u-I*p.v)/p.det;if(x>=-1e-5&&b>=-1e-5&&x+b<=1.00001){let E=A[p.i+1],v=A[p.j+1]-E,f=A[p.l+1]-E;return{y:E+x*v+b*f,sx:(v*p.b-f*p.v)/p.det,sz:(f*p.u-v*p.a)/p.det}}}}}function Ih([e,t,n],o){let r=Math.atan2(n,e),a=1+.075*Math.cos(3*r+o)+.035*Math.cos(5*r+2.3*o);return[e*a,t>0?t**.34*(1+.1*Math.sin(2.1*e+o)*Math.cos(1.7*n-o)):t,n*a]}function lx(e,t=.022){let n=0;for(let o of[.12,.35,.7])for(let r=0;r<16;r++)n=Math.max(n,e(r/16*2*Math.PI,o)+.007);return Math.min(t,n)}function Sh(e,t,n,o){let r=cx(e,t,n,o),a=1366,c=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,l=[],h=[],u=[],A=[],i=[],s=new st,m=0;function d(y,B,C,S,Q,R,z,M=!1){let k=r(y,B);if(!k||Math.abs(k.sx)+Math.abs(k.sz)>.65)return;s.set(z);let D=Math.cos(Q),T=Math.sin(Q);for(let U=0,q=1+5*(C>.12?9:6);U<q;U++)c();let H=Math.imul(Math.round(y*991),73856093)^Math.imul(Math.round(B*991),19349663)|1,L=()=>(H=Math.imul(H,1664525)+1013904223>>>0)/4294967296,_=C>.12,F=_?22:C>=.049?13:7,P=_?6:C>=.049?4:2,N=l.length/3,G=++m*.618034%1,O=Sc({lobes:[L()*6.28,L()*6.28,L()*6.28],deep:[.05+.09*L(),.03+.05*L(),.04*L()],lean:(L()-.5)*.5,off:[(L()-.5)*.3,(L()-.5)*.3],big:_}),V=6.28*G;M&&(k.y+=lx((U,q)=>{let[W,Y,te]=Ih(O(U,q),V),oe=D*C*W-T*S*te,ae=T*C*W+D*S*te,$=r(y+oe,B+ae);return $?$.y-(k.y+k.sx*oe+k.sz*ae+R*Y):-1})),Mc(M?(U,q)=>Ih(O(U,q),V):O,F,P,N,(U,q,W,Y)=>{let te=D*C*U-T*S*W,oe=T*C*U+D*S*W,ae=k.y+k.sx*te+k.sz*oe,$=Y===0?r(y+te,B+oe):null;l.push(y+te,$?Math.min($.y,ae)-.012-.05*C:ae+R*q,B+oe),h.push(s.r,s.g,s.b),A.push(M?-C:C),i.push(G,M?1-Math.max(0,Math.cos(-.34+(Math.PI/2+.34)*(Y/P)**.62)):q)},u,M?.62:1)}let g=[11310198,12493958,12034437,9865077,14401427,11702640];for(let y of Pc){let B=c()*y.len,C=y.along+B,S=y.route;if(Ch(C,S)<.78||c()<.25)continue;let Q=c()<.5?-1:1,R=ai(C,S)+Q*si(C,S)*(.62+c()*.51),z=y.x+y.u*B-y.v*R,M=y.z+y.v*B+y.u*R,k=Math.atan2(y.v,y.u),D=c()<.39?.122+c()*.1:.052+c()*.05;d(z,M,D*1.12,D*(.8+.26*c()),k+c()*2-1,.009+.055*D,g[Math.floor(c()*5)],!0)}let p=u.length,I=l.length/3,w=0;if(n){let C=function(S,Q,R,z,M,k){let D=Math.cos(R),T=Math.sin(R);for(let H=0;H<M;H++){let L=H?z*(.09+.49*c()**2):z,_=H?(c()-.5)*k:0,F=H?(c()-.5)*(.34+.65*L):0,P=S+D*_-T*F,N=Q+T*_+D*F,G=r(P,N);if(!G||G.y<o-.23*L||G.y>o+.04||B.some(([U,q,W])=>(P-U)**2+(N-q)**2<(.88*(L+W))**2))continue;B.push([P,N,L]);let O=.002+L*(.21+.24*c()),V=y[Math.floor(c()*y.length)];d(P,N,L,L*(.55+.33*c()),R+.9*(c()-.5),O,V)}};a=941;let y=[8552050,9073496,6643286,9535601,11244652,12692878],B=[];C(9.49,15.72,-.89,.108,18,1.37),C(10.1,15.43,-.76,.037,10,.79),C(11.73,14.64,.34,.065,13,1),C(12.45,15.28,.79,.15,17,1.32),C(12.01,15.11,.66,.048,8,.66),C(-9.76,-17.37,-.7,.106,12,.92),C(-8.09,-18.62,-.58,.096,13,1.17),a=409,w=u.length;for(let S of Pc){if(S.route===1)continue;let Q=S.route===0?13.6:10.2,R=si(S.along,S.route);if(!(S.along<Q))for(let z=0;z<2;z++){let M=c()*S.len,k=z%2?1:-1,D=c()<.34,T=D?.085+.1*c():.026+.045*c(),H=ai(S.along+M,S.route)+k*R*(.66+.42*c()),L=S.x+S.u*M-S.v*H,_=S.z+S.v*M+S.u*H,F=r(L,_);if(!(!F||F.y<o+.012||B.some(([P,N,G])=>(L-P)**2+(_-N)**2<(T+G)**2))){B.push([L,_,T]),d(L,_,T,T*(.55+.3*c()),c()*6,.01+.17*T,g[Math.floor(c()*5)]);for(let P=0;P<1+(D?1:0);P++){let N=6.28*c(),G=T*1.3+.22*c(),O=.01+.022*c();d(L+G*Math.cos(N),_+G*Math.sin(N),O,O*(.55+.4*c()),c()*5,.005+.3*O,g[Math.floor(c()*6)])}}}}}let x=new je;x.setAttribute("position",new Pe(l,3)),x.setAttribute("color",new Pe(h,3)),x.setAttribute("girth",new Pe(A,1)),x.setAttribute("worn",new Pe(i,2)),x.setIndex(u),x.computeVertexNormals();let b=new Ee(x,new pt({vertexColors:!0,side:ot}));b.name="path_shale",b.userData.shingleTriangles=(u.length-p)/3,b.userData.landingTriangles=w?(u.length-w)/3:0;let E=u.length>p;E&&(b.userData.early=!0,b.onBeforeRender=(y,B,C)=>{let{x:S,y:Q,z:R}=C.position,z=(S-11)**2+(R-15)**2+Q*Q<36**2||(S+9)**2+(R+18)**2+Q*Q<36**2;x.setDrawRange(0,z?u.length:p)});let v=E?`
    if(gl_VertexID>=${I}){
      vec3 offset=position-cameraPosition;
      transformed.y-=.112*smoothstep(400.,1024.,dot(offset,offset));
    }`:"",f=b.material;return f.customProgramCacheKey=()=>"worn-path-"+I,f.onBeforeCompile=y=>{y.uniforms.uGardenBrush=fo(),y.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn,vWornAt,vWornN;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      ${v}
      vWorn=vec3(worn,girth);vWornAt=position;vWornN=normal;`),y.fragmentShader=Mn+`varying vec3 vWorn,vWornAt,vWornN;
`+ts+y.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec4 wash=texture2D(uGardenBrush,(vWornAt.xz+vWornAt.y*vec2(.83,.67))*1.8);
      vec3 rock=wornStone(diffuseColor.rgb,vWornAt,normalize(vWornN),cameraPosition,vWorn.z<0.?vec3(vWorn.x,.9,-vWorn.z):vWorn,${Number.isFinite(o)?o.toFixed(4):"-99."});

      float dust=(1.-smoothstep(-.02,.42,vWorn.y+.5*(wash.r-.5)))*smoothstep(.02,.07,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."}));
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

      diffuseColor.rgb=mix(rock,rock*(vWorn.z<0.?vec3(1.58,1.36,1.08):vec3(1.42,1.30,1.10))+vec3(.030,.024,.014)*step(0.,vWorn.z),smoothstep(.10,.40,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."})));

      { float v=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),up=smoothstep(.10,.40,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."})),k=vWorn.z<0.?1.:clamp(.46/max(v,.02),1.,5.);
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(v)*vec3(1.16,1.,.76),.45)*k,.74*up); }`)},b}function Mh(e,t,n,o,r){let a=[],c=[],l=[],h=[],u=[-1,1],A=2477,i=()=>(A=Math.imul(A,1664525)+1013904223>>>0)/4294967296;function s(m,d){let g=vc(m,d),p=Yl(m,d);if(g>.46||i()+.92*g>1.13*p-.28||fs(m,d,n,o)<.63)return;let I=e(m-.18,d)-e(m+.18,d),w=e(m,d-.18)-e(m,d+.18),x=Math.atan2(w,I),b=x+.8*(i()-.5),E=Math.cos(x),v=Math.sin(x),f=.62+.25*p+.36*i(),y=new st(6260064),B=new st(13752944).lerp(new st(10009956),i());for(let C=0;C<4;C++){let S=b+(C-1.5)*.69+.46*(i()-.5),Q=Math.cos(S),R=Math.sin(S),z=(i()-.5)*.11,M=.039+.043*(C%2),k=m-E*M-v*z,D=d-v*M+E*z,T=e(k,D)-.017,H=f*(.094+.097*i()),L=f*(.154+.184*i()),_=f*(.009+.007*i()),F=(.95+.2*i())*H,P=Math.min(.57,Math.sqrt(2.2*F)),N=B.clone().multiplyScalar(.85+.32*i()),G=y.clone().lerp(N,.26),O=y.clone().lerp(N,.61),V=a.length/3,U=C%2?.6:-.6,q=(W,Y,te,oe,ae)=>{let $=te+U*W*(1-ae)*.28;a.push(k+Q*W-R*$,T+Y+U*te,D+R*W+Q*$);let ee=te<0?.89:1.06;c.push(oe.r*ee,oe.g*ee,oe.b),l.push(k,T,D,ae*P)};for(let W of u)q(0,0,W*_*.12,y,0);for(let W of u)q(.23*L,.41*H,W*_*.89,G,.33);for(let W of u)q(.56*L,.755*H,W*_*.53,O,.66);q(L,F,0,N,1);for(let W=V;W<V+4;W+=2)h.push(W,W+2,W+1,W+1,W+2,W+3);h.push(V+4,V+6,V+5)}}if(r){let{N:m,x0:d,z0:g,cw:p,ch:I,h:w}=r,x=.0225;for(let b=0;b<m-1;b++)for(let E=0;E<m-1;E++){let v=E+m*b,f=w[v],y=w[v+1],B=w[v+m],C=d+(E+.5)*p,S=g+(b+.5)*I;f<x!=y<x&&s(C+p*(x-f)/(y-f),S),f<x!=B<x&&s(C,S+I*(x-f)/(B-f))}}return jl(a,c,l,h,t,"path_grass")}function jl(e,t,n,o,r,a,c=null){let l=new je;l.setAttribute("position",new Pe(e,3)),l.setAttribute("color",new Pe(t,3)),l.setAttribute("baseAndT",new Pe(n,4)),l.setIndex(o);let h=new Float32Array(e.length);for(let i=1;i<h.length;i+=3)h[i]=1;l.setAttribute("normal",new Be(h,3));let u=new pt({side:ot,vertexColors:!0});u.customProgramCacheKey=()=>c?"verge-near":"verge",u.onBeforeCompile=i=>{i.fragmentShader&&(i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);`)),Object.assign(i.uniforms,{field:r.uTex,fieldMin:r.uMin,fieldSize:r.uSize,lean:r.uLean}),i.vertexShader=`attribute vec4 baseAndT;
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
${c?`      transformed=mix(transformed,base,smoothstep(${c[0].toFixed(1)},${c[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let A=new Ee(l,u);return A.name=a,A}var{min:Oc,max:fx,abs:As,sin:Gc,cos:Wc,sqrt:Qh,PI:Rh}=Math,Ax=.62;function kh(e,t){return As(e-Fn.x)<Fn.w/2+.2&&t>0||As(e-1.466)<1.16&&t<-7?0:t>0&&Oc(As(e+1.921),As(e-5.838))<.62?.55:1}function Th(e,t,n,o=!1){let r=[],a=[],c=[],l=[],h=new Ye().fromArray(n).invert(),u=4127,A=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,i=new X,s=new X,m=[new st(6063680),new st(10011234)],d=[new st(7310652),new st(11979872)],g=[new st(9075524),new st(15519882)];function p(f,y,B,C,S,Q,R,z,[M,k],D){let T=r.length/3,H=-S,L=C,_=.86+.28*A(),F=(G,O)=>{let V=z*G*G,U=R*O*(G<.01?.45:1),q=M.clone().lerp(k,G**1.2);r.push(f+C*V+H*U,y+Q*G*(1-.13*G*z/Q),B+S*V+L*U);let W=_*(O<0?.9:1.05)*(.78+.22*Oc(1,G*2.4));a.push(q.r*W,q.g*W,q.b*W),c.push(f,y,B,G*D)},P=o?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[G,O]of P)F(G,-O),F(G,O);F(1,0);let N=T+P.length*2-2;for(let G=T;G<N;G+=2)l.push(G,G+2,G+1,G+1,G+2,G+3);l.push(N,N+2,N+1)}let{x:[I,w],z:[x,b]}=vt;for(let[f,y,B,C,S,Q,R]of[[I,b,1,0,0,1,w-I],[I,x,1,0,0,-1,w-I],[I,x,0,1,-1,0,b-x],[w,x,0,1,1,0,b-x]])for(let z=-.04;z<R+.04;z+=.06+.085*A()){let M=.5+.5*Gc(z*2.1+f*3+y)*Wc(z*.83+y*2+1),k=.015+.1*A()*A(),D=f+B*z+S*k,T=y+C*z+Q*k,H=kh(D,T),L=A()>.34+.8*M,_=A()<.13,F=A()<.1,P=A();if(!H)continue;i.set(D,0,T).applyMatrix4(h);let N=e(i.x,i.z)+ls(i.x,e(i.x,i.z),i.z,n)-.03,G=L?.1+.07*A():H*(.17+.28*M*(.45+.55*A())),O=o||L?3:_?4:5;for(let V=0;V<O;V++){let U=((V+.5)/O-.5)*Rh*.92+(A()-.5)*.35,q=S*Wc(U)+B*Gc(U),W=Q*Wc(U)+C*Gc(U);s.set(q,0,W).transformDirection(h);let Y=F&&V===1,te=G*(Y?1.45:.62+.55*A())*(_?.62:1),oe=Y?.0045:_?.03+.014*A():.014+.013*A();p(i.x+(A()-.5)*.05*s.z,N,i.z-(A()-.5)*.05*s.x,s.x,s.z,te,oe*(o?_?.8:1.25:1),te*(Y?.22:_?.95:.34+.5*A()),Y?g:P+.3*A()>.58?d:m,Oc(.42,Qh(fx(.02,te))*.62))}}for(let[f,y,B,C,S,Q,R]of[[I,b,1,0,0,1,w-I],[I,x,1,0,0,-1,w-I],[I,x,0,1,-1,0,b-x],[w,x,0,1,1,0,b-x]]){let z=Math.round(R*(o?30:34));for(let M=0;M<z;M++){let k=-.5+(R+1)*A(),D=.1+Ax*A(),T=f+B*k+S*D,H=y+C*k+Q*D,L=2*Rh*A(),_=A(),F=A(),P=A();if(!kh(T,H)||Q>0&&As(T-Fn.x)<Fn.w/2+.4+.5*D||Q<0&&As(T-1.466)<1.3)continue;i.set(T,0,H).applyMatrix4(h);let N=e(i.x,i.z),G=N+ls(i.x,N,i.z,n)-.03,O=(.13+.17*F)*(.7+.55*D);s.set(Wc(L),0,Gc(L)),p(i.x,G,i.z,s.x,s.z,O,(.015+.014*F)*(o?1.4:1),O*(.25+.45*P),_>.55?d:m,Oc(.42,Qh(O)*.62))}}let E=jl(r,a,c,l,t,"wall_grass"),v=E.geometry.index;return E.userData.lod={near:v,far:new Be(new v.array.constructor(0),1),on:"near"},E}var Dh=`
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
`;var ux=xo.has("house"),zh={front:4.24,rear:4.28};function _h(e,t,n,o,r,a,c){let l=u=>new t.Color(...u.map(A=>A/255)).convertSRGBToLinear(),h={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:l(n.lit_srgb)},uFrontLit:{value:l(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:l(n.shade_srgb)},uRearShade:{value:l(n.rear_shade_srgb)},uPlasterMedian:{value:l(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:l([127,128,110])},uPlasterSun:o,uPlasterLive:c,uLimeTile:Qn.lime,uShMatrix:r.matrix,uShMap:r.map,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:mn.rect,uHwOpenSpan:mn.span,uHwOpenNo:mn.no,uHwOpenKind:mn.kind};e.onBeforeCompile=u=>{Object.assign(u.uniforms,h),u.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+Zi+ji+sa+th+ns+Dh+a.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+u.fragmentShader.replace("#include <opaque_fragment>",`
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

      ${oh}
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
      ${ux?`{


        float far=smoothstep(30.,55.,max(1./gl_FragCoord.w,60.));


        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${zh.rear},${zh.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var dx={z:.958,top:4.55},hx={z:.99,top:4.538};function Lh({v:e,tri:t,rod:n,grain:o,mark:r}){let a=Kn[0],c=(a.x[0]+a.x[1])/2,l=9794382,h=7096885,u=5850422,A=12161886,i=(p,I,w,x,b)=>{t(p,I,w,b),t(p,w,x,b)};function s(p,I,w,x,b,E,v,f,y,B,C=!1){let S=z=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([M,k])=>{let D=M*b/2,T=k*E/2,H=p(I+D,w+T,x+z);return H.uv=C?[T+w,D+I+z,.8]:[D+I,T+w+z,.8],H}),Q=S(0),R=S(v);o(z=>z.uv),i(...R,f),i(...Q.slice().reverse(),y);for(let z=0;z<4;z++){let M=(z+1)%4;i(Q[z],Q[M],R[M],R[z],z===2?B:y)}o(null)}function m(p,I){let w=-6.91+.558*I,x=4.218,b=.683*I,E=(Q,R=0)=>{let z=.043-R;return[p(w-z,x+R,Q),p(w+z,x+R,Q),p(w+z,x+.144,Q),p(w-z,x+.144,Q)]},v=E(.01),f=E(.244),y=E(.25,.005);for(let Q of[0,1,3]){let R=(Q+1)%4;o(z=>[z.z+b,(Q?z.y:z.x)+.59*b,.8]),i(v[Q],v[R],f[R],f[Q],h),i(f[Q],f[R],y[R],y[Q],l)}let B=.33*Math.sin(I*2.64);o(Q=>{let R=Q.x-c-w,z=R/.038+B;return[b+1.6*R,.37*b+.87*(Q.y-x)-.016*z*z,.9]});let C=y[0],S=y[3];for(let Q=1;Q<=4;Q++){let R=y[0].clone().lerp(y[1],Q/4),z=y[3].clone().lerp(y[2],Q/4);i(C,R,z,S,l),C=R,S=z}o(null)}function d(){let p=(v,f,y)=>e(c+v,f,a.hinge[1]+y),w={x:c+-1.11,z:a.hinge[1]+.235,plate:r()};s(p,-1.11,1.58,.031,.094,.224,.052,u,4470061,A),w.arm=r(),n(p(-1.11,1.65,.054),p(-1.11,1.7,.235),.015,u),n(p(-1.11,1.7,.235),p(-1.11,1.636,.235),.012,A);let x=(v,f,y)=>p(-1.11+y*Math.cos(v*Math.PI/3),f,.235+y*Math.sin(v*Math.PI/3)),b=[[1.274,.005],[1.315,.083],[1.335,.094],[1.55,.115],[1.568,.141],[1.636,.034],[1.656,.023]];function E(v,f){for(let y=v;y<f;y++){let[B,C]=b[y],[S,Q]=b[y+1];for(let R=0;R<6;R++)i(x(R,B,C),x(R,S,Q),x(R+1,S,Q),x(R+1,B,C),[u,A,R%2?16764800:16770722,u,7823428,A][y])}}w.hood=r(),E(3,6),w.glass=r(),E(2,3),w.cage=r();for(let v=0;v<6;v++)n(x(v,1.33,.095),x(v,1.556,.122),.007,u);w.foot=r(),E(0,2),w.end=r();for(let v=0;v<23;v++)m(p,v);return g(e,dx),w}function g(p,{z:I,top:w}){let x=-5.355,b=0;for(;x<8.285;){let E=Math.min(.36+.13*(.5+.5*Math.sin(b*2.39)),8.285-x),v=w+.006*Math.sin(b*1.73),f=.004*Math.sin(b*3.1+.6);s(p,x+E/2,(v+w-.08)/2,I-.03+f,E+.001,v-w+.08,.03,[10324588,10982517,9732452][b%3],8219731,11574396),x+=E,b++}s(p,1.465,w-.041,I-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:d,rear:()=>g((p,I,w)=>e(2.93-p,I,-7.025-w),hx)}}function Fh(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),r=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>r&&o>4.3&&e.setY(t,r)}}var sr={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},us={v:.508,height:.056,run:.42};function Hh(e){let{position:t,uv:n}=e.attributes,o=e.index,r=new Set,a=new Set;for(let l=0;l<o.count;l+=3){let h=[o.getX(l),o.getX(l+1),o.getX(l+2)],u=h.every(A=>(t.getX(A)<-4.95||t.getX(A)>7.87)&&t.getY(A)>4.3&&n.getY(A)>.74&&n.getY(A)<.775);h.forEach(A=>(u?r:a).add(A))}let c=0;for(let l of r)if(!a.has(l)){let h=t.getX(l),u=t.getY(l),A=t.getZ(l),i=u+.8167*Math.abs(A+3.5125)-8.057,s=Math.min(1,Math.max(0,h<0?-4.98-h:h-7.91)/.4);n.setXY(l,A*us.run,us.v+us.height*Math.min(1,Math.max(0,s>.9?.5+i*3.2:s*.5))),c++}return{count:c,shared:r.size-c}}function Nh(e){let{position:t,uv:n}=e.attributes,o=e.index,r=s=>{let m=t.getX(s),d=t.getY(s),g=t.getZ(s);return(m<sr.x[0]||m>sr.x[1])&&d>sr.y[0]&&d<sr.y[1]&&g>sr.z[0]&&g<sr.z[1]},a=s=>t.getX(s)>7.89&&t.getY(s)>.004&&t.getY(s)<.09&&t.getZ(s)>-5.85&&t.getZ(s)<-4.57,c=s=>t.getX(s)>7.88&&t.getX(s)<7.915&&t.getZ(s)>.705&&t.getZ(s)<.74&&t.getY(s)>3.9&&t.getY(s)<4.74,l=new Set,h=new Set,u=0,A=0;for(let s=0;s<o.count;s+=3){let m=[o.getX(s),o.getX(s+1),o.getX(s+2)];if(m.every(a)){for(let g=1;g<3;g++)o.setX(s+g,m[0]);u++}if(m.every(c)){for(let g=1;g<3;g++)o.setX(s+g,m[0]);A++}let d=m.every(r)?l:h;m.forEach(g=>d.add(g))}let i=0;for(let s of l)if(!h.has(s)){let m=t.getX(s),d=t.getY(s),g=t.getZ(s);n.setXY(s,(m+g)*us.run,us.v+us.height*(d-sr.y[0])/(sr.y[1]-sr.y[0])),i++}return{count:i,shared:l.size-i,planks:u,ribbons:A}}function Ph(e,t,n,o,r,a=[]){let c=(v,f,y)=>new e.Vector3(v,f,y),l=[],h=[],u=[],A=[],i=null,s,m=null;function d(v,f,y,B){let C=new e.Color(B),S=l.length/3;m?.all&&m.push(S,S+1,S+2);for(let Q of[v,f,y]){Q.formNormal&&A.push([l.length/3,Q.formNormal]),l.push(Q.x,Q.y,Q.z);let R=Q.formTint||C;h.push(R.r,R.g,R.b),i?u.push(...i(Q)):u.push(0,0,0)}}function g(v,f,y,B){let C=f.clone().sub(v).normalize(),S=C.clone().cross(Math.abs(C.z)<.9?c(0,0,1):c(0,1,0)).normalize(),Q=C.clone().cross(S),R=z=>S.clone().multiplyScalar(y*Math.cos(z*Math.PI/3)).addScaledVector(Q,y*Math.sin(z*Math.PI/3));for(let z=0;z<6;z++){let M=R(z),k=R(z+1),D=v.clone().add(M),T=f.clone().add(M),H=v.clone().add(k),L=f.clone().add(k);d(D,H,T,B),d(H,L,T,B),d(f,T,L,B)}}function p(v,f){let y=new e.BufferGeometry;y.setAttribute("position",new e.Float32BufferAttribute(l,3)),y.setAttribute("color",new e.Float32BufferAttribute(h,3)),y.computeVertexNormals(),y.computeBoundingBox(),y.computeBoundingSphere();for(let[S,Q]of A)y.attributes.normal.setXYZ(S,Q.x,Q.y,Q.z);A.length=0;let B=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});if(v===r&&(y.setAttribute("mill",new e.Float32BufferAttribute(u,3)),B.customProgramCacheKey=()=>"painted-sills",B.onBeforeCompile=S=>{S.uniforms.uTimber=$o(),S.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),S.fragmentShader=Zo+`varying vec3 vMill;
`+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          ${s?"if(vLantern.w<.5) ":""}diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)}),v!==r&&(B.userData.glints=!0),n(B),v===r&&s&&Dc(B,s,!0),v!==r){let S=B.onBeforeCompile,Q=B.customProgramCacheKey.bind(B);B.onBeforeCompile=(R,z)=>{S(R,z),R.fragmentShader=R.fragmentShader.replace("#include <opaque_fragment>",`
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
          #include <opaque_fragment>`)},B.customProgramCacheKey=()=>Q()+"-lever-catch"}let C=new e.Mesh(y,B);return C.name=f,C.userData.doorHardware=v!==r,C.userData.houseWarp=!0,C.userData.keepPainted=!0,C.receiveShadow=!0,v.add(C),m&&(C.userData.broad=m),m=null,l.length=h.length=u.length=0,C}for(let[v,f]of[o,t].entries()){if(!f)continue;let y=Kn[v],B=y.x[1]-y.x[0],C=y.y[1]-y.y[0];m=[];let S=(Q,R,z)=>c(y.x[0]+B*Q,y.y[1]-C*R,z);for(let Q of[!1,!0]){let L=function(P,N){let G,O=[];P.forEach(([U,q,W,Y,te],oe)=>{let ae=P[Math.max(0,oe-1)],$=P[Math.min(P.length-1,oe+1)],ee=Math.atan2(ae[0]-$[0],$[2]-ae[2]),Z=c($[0]-ae[0],$[1]-ae[1],R*($[2]-ae[2])),ie=($[3]-ae[3])/Math.max(1e-4,Z.length());Z.normalize();let ce=[],re=Q?12947025:12883546;function ge(Ae){let be=Math.max(0,Math.cos(Ae-1.07));return new e.Color(re).multiplyScalar(te*(.6+.31*Math.sin(Ae)+.66*be**16+.26*Math.cos(3*Ae+.5)**8))}for(let Ae=0;Ae<N;Ae++){let be=Ae*2*Math.PI/N,ye=Y*Math.cos(be),we=Y*Math.sin(be),Re=c(T.x+U+ye*Math.cos(ee),T.y+q+we,z+R*(W+ye*Math.sin(ee)));if(oe>=9){let Me=c(Math.cos(be)*Math.cos(ee),Math.sin(be),R*Math.cos(be)*Math.sin(ee));Re.formNormal=Me.addScaledVector(Z,-Me.dot(Z)-ie).normalize(),Re.formTint=ge(be)}ce.push(Re)}if(O.push([]),G)for(let Ae=0;Ae<N;Ae++){let be=l.length/3;oe===1&&(O[0][Ae]=be),O[oe][Ae]=be+1;let ye=(Ae+1)%N,we=oe>9?re:ge((Ae+.5)*2*Math.PI/N);Y>0&&d(G[Ae],ce[Ae],ce[ye],we),d(G[Ae],ce[ye],G[ye],we)}G=ce});let V=[1,9,13,15,17,20,P.length-1];for(let U=1;U<V.length;U++)for(let q=0;q<N;q+=6){let W=O[V[U-1]],Y=O[V[U]],te=(q+6)%N;m.push(W[q],Y[q],Y[te],W[q],Y[te],W[te])}},R=Q?-y.side:y.side,z=Q?y.inner:y.hinge[1],M=(P,N,G)=>S(P,N,z+R*G),k=Q?9856308:10975296,D=Q?4599331:6899249,T=M(.823,.454,0),H=(P,N,G)=>{let[O,V]=[[-1,-.81],[-.68,-1],[.68,-1],[1,-.81],[1,.81],[.68,1],[-.68,1],[-1,.81]][P%8];return c(T.x+O*(.023-N),T.y+V*(.074-N)-.009,z+R*G)};m.all=!0;for(let P=0;P<8;P++){let N=H(P,0,.001),G=H(P+1,0,.001),O=H(P,.003,.005),V=H(P+1,.003,.005);d(N,G,O,k),d(O,G,V,P<3?D:k),d(O,V,M(.823,.454,.005),D)}m.all=!1,L([[0,0,0,.032,.32],[0,0,.006,.032,.37],[0,0,.009,.029,1.24],[0,0,.01,.026,.57],[0,0,.012,.025,1.15],[0,0,.014,.019,.68],[0,0,.017,.016,.45],[0,0,.021,.017,1.16],[0,0,.023,.013,.69],[0,0,.046,.012,.74],[-.003,0,.054,.012,.86],[-.009,.001,.061,.012,1],[-.018,.002,.064,.011,.87],[-.026,.003,.065,.013,1.22],[-.029,.003,.065,.013,.59],[-.034,.003,.065,.011,.86],[-.06,.001,.065,.012,1.08],[-.088,-.005,.065,.014,1],[-.106,-.007,.064,.014,.91],[-.117,-.006,.061,.013,.79],[-.124,-.004,.056,.011,1.1],[-.128,-.003,.05,.008,.79],[-.129,-.003,.046,0,.47]],24);for(let P of[.454-.052/C,.454+.069/C])g(M(.823,P,0),M(.823,P,.008),.005,k),g(M(.82,P-6e-4,.0082),M(.826,P+6e-4,.0082),72e-5,D);let _=.454+.044/C;g(M(.823,_,.005),M(.823,_,.006),.0058,2431252),d(M(.823,_,.006),M(.818,_+.007,.006),M(.828,_+.007,.006),2431252),m.all=!0;let F=[M(.5,.151,.009),M(.555,.198,.009),M(.5,.245,.009),M(.445,.198,.009)];for(let P=0;P<4;P++)g(F[P],F[(P+1)%4],.008,P<2?D:k);m.all=!1}m.all=!0;for(let Q of[.17,.83]){let R=(M,k,D)=>S(M,Q+k/C,y.hinge[1]+y.side*D),z=[[.011,-.034],[.083,-.034],[.235,-.014],[.253,-.024],[.284,0],[.253,.024],[.235,.014],[.083,.034],[.011,.034]];for(let M=0;M<z.length;M++){let k=z[M],D=z[(M+1)%z.length];d(R(.063,0,.017),R(...k,.014),R(...D,.014),M<4?6047028:5455405),d(R(...k,0),R(...D,0),R(...D,.014),3155234),d(R(...k,0),R(...D,.014),R(...k,.014),M<4?9729101:3155234)}m.all=!1;for(let M of[.061,.137,.25]){g(R(M,0,.014),R(M,0,.019),.011,5322530),g(R(M,0,.019),R(M,0,.023),.009,11700563),g(R(M,0,.023),R(M,0,.024),.0068,14858102);let k=.0028*Math.sin(38*M);g(R(M-.004,-k,.0241),R(M+.004,k,.0241),96e-5,5255716)}m.all=!0,g(R(.018,-.059,.016),R(.018,.059,.016),.015,4469796)}p(f,y.id+"_lever")}let I=v=>{let f=v.geometry.boundingBox;return f.max.x-f.min.x<f.max.z-f.min.z?"gable":f.min.z>-3.52?"front":"rear"},w=0;function x(v,f,y,{door:B,pair:C,wall:S,underEave:Q,sunk:R=0}){let z=f/2,M=y/2,k=B?.092:.066,D=[4601385,11045210,7760717,11835493,5589042];function T(F,P,N,G,O,V,U,q=D){let W=O/2,Y=Math.min(.011,W*.42),te=[[-W,V],[-W,U-Y],[-W+Y,U],[W-Y,U],[W,U-Y],[W,V]],oe=++w*.381;function ae(Z){return te.map(([ie,ce])=>{let re=F?v(P+ie,N+Z,ce):v(P+Z,N+ie,ce);return re.boardUV=[Z+oe,ie+ce*.46+oe*.37,1],re})}let $=ae((F?-1:1)*G/2),ee=ae((F?1:-1)*G/2);i=Z=>Z.boardUV;for(let Z=0;Z<5;Z++)d($[Z],$[Z+1],ee[Z],q[Z]),d(ee[Z],$[Z+1],ee[Z+1],q[Z]),Z>0&&Z<5&&(d($[0],$[Z],$[Z+1],6047541),d(ee[0],ee[Z],ee[Z+1],7559744));i=null}let H=[3615524,7821113,5325358,8874305,4272676],L=z+(B?.006:-.025),_=2*(L+k);for(let F of[-1,1]){let P=F*(L+k/2);T(!0,P,0,y,k,-.028,.053-R),T(!0,F*(L+.008),0,y,.016,.049,.067,H);for(let N of[M-.072,.082-M])g(v(P,N,.05),v(P,N,.058),.007,5193004)}if(Q)S==="front"?(T(!1,0,M+.028,_,.056,-.026,.065),w+=2,T(!1,0,M+.064,_+.056,.022,.008,.094,H)):(w+=3,T(!1,0,M+.069,_+.104,.022,.008,.118,H));else{if(T(!1,0,M+.031,_,.062,-.026,.064),T(!1,0,M+.069,_+.044,.018,-.019,.077,H),T(!1,0,M+.095,_+.106,.034,-.025,B?.16:.108),C&&T(!0,0,0,y,.082,-.012,.063),B||C)return;T(!1,0,M+.117,_+.119,.013,.008,.116,H)}for(let F of[-M*.685,M*.67]){let P=L-.011;g(v(P,F-.042,.071),v(P,F+.042,.071),.012,5784622),g(v(P,F+.028,.071),v(P,F+.043,.071),.013,12095838)}if(S==="front"){T(!1,0,-M-.026,_,.055,-.026,.053);return}T(!1,0,-M-.063,_-.071,.072,-.032,.054,H),T(!1,0,-M-.015,_+.102,.049,-.036,.157),T(!1,0,-M-.047,_+.067,.017,.021,.135,H);for(let F of[-1,1]){let P=F*(z-.053),N=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],G=U=>N.map(([q,W])=>v(P+U*.025,q-M,W)),O=G(-1),V=G(1);for(let U=1;U<O.length;U++)d(O[U-1],V[U-1],O[U],5323305),d(V[U],V[U-1],O[U],6769974),U>1&&(d(O[0],O[U-1],O[U],5654063),d(V[0],V[U-1],V[U],8480330))}}let b=Lh({v:c,tri:d,rod:g,grain:v=>{i=v},mark:()=>l.length/3}),E={};for(let v of[...a].sort((f,y)=>I(f).localeCompare(I(y)))){let D=function(H,L,_,F,P){let N=_*.5,G=[[-F,-.003],[-F,P-.005],[-F*.65,P],[F*.65,P],[F,P-.005],[F,-.003]],O=G.map(([q,W])=>H?k(L+q,-N,W):k(-N,L+q,W)),V=G.map(([q,W])=>H?k(L+q,N,W):k(N,L+q,W)),U=H?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let q=0;q<5;q++)d(O[q],O[q+1],V[q],U[q]),d(V[q],O[q+1],V[q+1],U[q])},f=I(v),y=E[f]??={start:l.length/3,count:0};if(!y.count&&(f==="front"&&o||f==="rear"&&t)){f==="front"?s=b.porch():b.rear();let H=Kn[f==="front"?0:1];x((L,_,F)=>c((H.x[0]+H.x[1])/2+H.side*L,(H.y[0]+H.y[1])/2+_,H.hinge[1]+H.side*F),H.x[1]-H.x[0],H.y[1]-H.y[0],{door:!0,sunk:f==="rear"?.035:0})}let B=v.geometry.boundingBox,C=B.getCenter(c()),S=B.getSize(c()),Q=S.z>S.x,R=Q?c(Math.sign(C.x-1.47),0,0):c(0,0,Math.sign(C.z+3.52)),z=c(0,1,0).cross(R),M=Math.max(S.x,S.z),k=(H,L,_)=>C.clone().addScaledVector(z,H).addScaledVector(R,_).setY(C.y+L);g(k(-.038,.005,.036),k(.022,.005,.036),.009,6705206),g(k(.018,.005,.036),k(.03,.028,.04),.01,11962696),D(!0,0,.94*S.y,.016*M,.026),D(!1,0,.91*M,.009*S.y,.02);for(let H of[-1,1])D(!0,H*.452*M,.94*S.y,.012*M,.022),D(!1,H*.462*S.y,.92*M,.008*S.y,.023);f==="rear"&&C.y<2.4&&C.x>3?C.x<4.666&&x((H,L,_)=>k(H-M*.5,L,_),2*M,S.y,{pair:!0}):x(k,M,S.y,{wall:f,underEave:!Q&&C.y>2.4}),y.count=l.length/3-y.start}l.length&&(p(r,"window_beads").userData.sashRanges=E)}var{sin:li,cos:Jl,PI:mx,hypot:Oh,abs:Gh,min:px,max:Uh,floor:Uc}=Math,ds=2*mx,hs=[10,-1],qc={near:320,far:520,last:46},gx=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],Wh=[12890517,11904138,13812648,11117204,12558983,10724766,11776938,11575175],vx=[28,14,7],xx=(e,t,n)=>{let o=px(1,Uh(0,(n-e)/(t-e)));return o*o*(3-2*o)};function yx(e,t){if(gx.some(([r,a,c])=>Oh(e-r,t-a)<c))return 0;let n=e-ut.centre[0],o=t-ut.centre[1];return Gh(n*ut.axis[0]+o*ut.axis[1])<3.4&&Gh(o*ut.axis[0]-n*ut.axis[1])<.95?0:xx(-.42,.55,.62*li(.41*e+.57*t+1.1)+.38*li(1.13*t-.74*e+2.3))}function qh(e,t,n=()=>!1,o=!1,r=()=>!1){let a=4580,c=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,l=[],h=[],u=[],A=[],i=[],s=new Map,m=new st,d=(f,y)=>Uc(f)*512+Uc(y),g=(f,y,B)=>{for(let C=-1;C<=1;C++)for(let S=-1;S<=1;S++)for(let[Q,R,z]of s.get(d(f+C,y+S))||[])if(Oh(f-Q,y-R)<.86*(B+z))return!0;return!1},p=0,I=0,w=0;function x(f,y,B){let C=e(f,y);if(C==null||C<t-.055-.3*B||C>t+.075||n(f,y,B)||g(f,y,B))return!1;let S=d(f,y);s.has(S)||s.set(S,[]),s.get(S).push([f,y,B]);let Q=B>.14,R=vx[Q?0:B>.045?1:2]-(o&&B>.045?Q?6:2:0),z=Q?o?6:9:B>.045?3:2,M=c()*ds,k=.6+.34*c(),D=B*(Q?.36+.3*c():.34+.3*c()),T=[c()*ds,c()*ds,c()*ds],H=[.04+.08*c(),.03+.05*c(),.05*c()],L=(c()-.5)*.7,_=[(c()-.5)*.34,(c()-.5)*.34],F=Jl(M),P=li(M),N=l.length/3,G=m.set(Wh[Uc(c()*Wh.length)]).multiplyScalar(.82+.3*c()).toArray(),O=(p+w)*.618034%1;return r(f,y,B)?(w++,!0):(Mc(Sc({lobes:T,deep:H,lean:L,off:_,big:Q}),R,z,N,(V,U,q)=>{let W=B*V,Y=B*k*q;l.push(f+F*W-P*Y,C+D*U,y+P*W+F*Y),h.push(...G),u.push(B),A.push(O,U)},i,Q?1:.9),p++,B>.14&&I++,!0)}let b=null;for(let f=0;f<ds;){let y=Jl(f),B=li(f),C=b===null?12:Uh(12,b-3),S=C;for(;S<60;){let H=e(hs[0]+y*S,hs[1]+B*S);if(H==null||H<t)break;C=S,S+=.4}if(S>=60){f+=.02,b=null;continue}for(let H=0;H<7;H++){let L=(C+S)/2,_=e(hs[0]+y*L,hs[1]+B*L);_!=null&&_>=t?C=L:S=L}b=C;let Q=hs[0]+y*C,R=hs[1]+B*C,z=yx(Q,R),M=.3+.34*c();if(f+=M/C,c()>.72*z)continue;let k=(H,L)=>[Q-B*H+y*L,R+y*H+B*L],D=c();if(z>.3&&D<.12){let H=.15+.19*c()**1.5,L=k(0,.1+.55*c());if(x(...L,H))for(let _=0;_<3;_++){let F=c()*ds,P=.03+.07*c()**2;x(L[0]+Jl(F)*(H+P)*1.02,L[1]+li(F)*(H+P)*1.02,P)}}let T=Uc((o?.5:1)*(1+3.4*z));for(let H=0;H<T;H++)x(...k((c()-.5)*.9,-.32+1.15*(c()+c())/2),(o?.03:.018)+.1*c()**2.4)}let E=new je;for(let[f,y,B]of[["position",l,3],["color",h,3],["girth",u,1],["worn",A,2]])E.setAttribute(f,new Pe(y,B));E.setIndex(i),E.computeVertexNormals();let v=new Ee(E,new pt({vertexColors:!0}));return v.name="shore_stones",v.userData.stones=p,v.userData.boulders=I,wx(v.material,t),v}function wx(e,t){e.customProgramCacheKey=()=>"worn-stones",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn, vWornAt, vWornN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vWorn = vec3(worn, girth); vWornAt = position; vWornN = normal;
      { float away = distance(position, cameraPosition); transformed.y -= (girth * .95 + .03) * smoothstep(${qc.near}., ${qc.far}., away * max(1. / girth, ${(qc.far/qc.last).toFixed(2)})); }`),n.fragmentShader=`varying vec3 vWorn, vWornAt, vWornN;
`+ts+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = wornStone(vColor.rgb, vWornAt, normalize(vWornN), cameraPosition, vWorn, ${t.toFixed(4)});`)}}function Vh(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let r=new Map,a=[],c=new Int32Array(o.count);for(let x=0;x<o.count;x++){let b=[o.getX(x),o.getY(x),o.getZ(x)],E=b.map(v=>Math.round(v*1e4)).join();r.has(E)||(r.set(E,a.length),a.push(b)),c[x]=r.get(E)}let l=a.length,h=(x,b)=>x<b?x*l+b:b*l+x,u=new Map;for(let x=0;x<n.count;x+=3)for(let b=0;b<3;b++){let E=c[n.getX(x+b)],v=c[n.getX(x+(b+1)%3)];E!==v&&u.set(h(E,v),(u.get(h(E,v))||0)+1)}let A=[...u].filter(([,x])=>x===1).map(([x])=>[Math.floor(x/l),x%l]),i=[...new Set(A.flat())],s=new Map;for(let[x,b]of A){let E=a[x],v=a[b].map((B,C)=>B-E[C]),f=Math.hypot(...v);if(f<2*.004)continue;let y=[];for(let B of i){let C=[a[B][0]-E[0],a[B][1]-E[1],a[B][2]-E[2]],S=(C[0]*v[0]+C[1]*v[1]+C[2]*v[2])/f/f;S*f<.004||(1-S)*f<.004||Math.hypot(C[0]-S*v[0],C[1]-S*v[1],C[2]-S*v[2])<.001&&y.push(B)}y.length&&s.set(h(x,b),y)}if(!s.size)return 0;let m=[],d=[...c],g=[],p=x=>a[d[x]],I=x=>{for(let b=0;b<3;b++){let E=x[b],v=x[(b+1)%3],f=x[(b+2)%3],y=p(E),B=p(v),C=s.get(h(d[E],d[v]))||s.get(x.cut?.[b]);if(!C)continue;let S=B.map((_,F)=>_-y[F]),Q=S[0]**2+S[1]**2+S[2]**2,R=_=>((a[_][0]-y[0])*S[0]+(a[_][1]-y[1])*S[1]+(a[_][2]-y[2])*S[2])/Q,z=C.map(_=>[R(_),_]).filter(([_])=>_>1e-4&&_<1-1e-4).sort((_,F)=>_[0]-F[0]);if(!z.length)continue;let[M,k]=z[z.length>>1],D=o.count+m.length,T=x.cut?.[b]??h(d[E],d[v]);m.push([E,v,M]),d.push(k);let H=[E,D,f],L=[D,v,f];H.cut=[T,void 0,x.cut?.[(b+2)%3]],L.cut=[T,x.cut?.[(b+1)%3],void 0],I(H),I(L);return}g.push(x[0],x[1],x[2])};for(let x=0;x<n.count;x+=3)I([n.getX(x),n.getX(x+1),n.getX(x+2)]);let w=o.count+m.length;for(let[x,b]of Object.entries(e.attributes)){let E=b.itemSize,v=new t(new b.array.constructor(w*E),E,b.normalized);for(let f=0;f<o.count;f++)for(let y=0;y<E;y++)v.setComponent(f,y,b.getComponent(f,y));m.forEach(([f,y,B],C)=>{let S=o.count+C;for(let Q=0;Q<E;Q++)v.setComponent(S,Q,x==="position"?a[d[S]][Q]:v.getComponent(f,Q)*(1-B)+v.getComponent(y,Q)*B)}),e.setAttribute(x,v)}return e.setIndex(new t(new(w>65535?Uint32Array:Uint16Array)(g),1)),m.length}function Kh(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,r=Int32Array.from({length:n.count},(A,i)=>i),a=A=>{for(;r[A]!==A;)A=r[A]=r[r[A]];return A};for(let A=0;A<n.count;A++){let i=[n.getX(A),n.getY(A),n.getZ(A)].map(s=>Math.round(s*1e3)).join();o.has(i)?r[a(A)]=a(o.get(i)):o.set(i,A)}for(let A=0;A<t.count;A+=3){let i=a(t.getX(A));r[a(t.getX(A+1))]=i,r[a(t.getX(A+2))]=i}let c=new Map;for(let A=0;A<t.count;A+=3){let i=a(t.getX(A)),s=c.get(i)||c.set(i,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(i);s.n++;for(let m=0;m<3;m++){let d=t.getX(A+m);[n.getX(d),n.getY(d),n.getZ(d)].forEach((g,p)=>{s.lo[p]=Math.min(s.lo[p],g),s.hi[p]=Math.max(s.hi[p],g)})}}let l=A=>{let i=c.get(A),[s,m,d]=i.hi.map((g,p)=>g-i.lo[p]);return i.n<=24&&s<.4&&d<.4&&s>.1&&d>.1&&m>4},h=[];for(let A=0;A<t.count;A+=3)l(a(t.getX(A)))||h.push(t.getX(A),t.getX(A+1),t.getX(A+2));let u=(t.count-h.length)/3;return u&&e.setIndex(new t.constructor(new t.array.constructor(h),1)),u}var Yh={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var Xl={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var Vc={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var kr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var pe={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var Kc=new URLSearchParams(location.search).has("embed")&&window.parent!==window,jh=[],Jh=e=>{jh.push(e)},no=e=>{for(let t of jh)t(e);Kc&&window.parent.postMessage({isola:"v1",...e},location.origin)},Sx={opening:!1};function Xh(e,t,n){return new Promise(o=>{let r=null,a=!1,c=()=>{clearTimeout(l),removeEventListener("message",h),o(r)},l=setTimeout(()=>{a||c()},2500);function h(u){u.origin!==location.origin||!u.data||(u.data.isola==="ack"?(a=!0,Sx.opening=!!u.data.opening):u.data.isola==="go"&&(u.data.world instanceof Blob&&(r=u.data.world),c()))}addEventListener("message",h),no({type:"hello",glb:e,build:t,bytes:n})})}function $h(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let r=Array.from({length:32},()=>new X),a=new Uint8Array(32),c=new X,l=new Be(new Float32Array(o.count*3),3);for(let d=0;d<o.count;d++){let g=Math.round(31*o.getX(d));if(g<0||g>31)return null;o.getY(d)<.99&&(r[g].add(c.fromBufferAttribute(n,d).applyMatrix4(e.matrixWorld)),a[g]++)}if(a.some(d=>d!==8))return null;let h=new X(.006,0,.06),u=new Float32Array(32),A=new X,i=0,s=0,m=0;for(let d=0;d<r.length;d++){let g=Math.max(0,(d-2)/29),p=4*g*(1-g);r[d].multiplyScalar(1/a[d]).addScaledVector(h,Tt.smoothstep(g,.9,1)),d&&(c.subVectors(r[d],r[d-1]),u[d]=u[d-1]+c.length(),c.normalize(),A.addScaledVector(c,g-s),i+=c.y*(p-m)),s=g,m=p}if(Math.abs(i)<.01)return null;for(let d=0;d<o.count;d++){let g=Math.round(31*o.getX(d));l.setXYZ(d,Math.max(0,(g-2)/29),u[g],o.getY(d))}return t.setAttribute("cord",l),{eye:r[2],sag:A.divideScalar(i),tie:h}}var Zh=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,em=`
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
`;var{sin:ms,cos:Yc,PI:fi,abs:rn,min:ro,max:Pt,hypot:Ai,floor:Zl,sign:Mx}=Math,xt=(e,t,n)=>new X(e,t,n),tm={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},Qx=1,Rx=2,om=3,kx=4,nm=5,Tx=6,rm=7,am=8,sm=9,im=10,Dx=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],zx={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},ps=e=>e<=0?0:e>=12?13:e+.5,_x=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],cm=(e,t,n,o,r)=>t+.5*r*(n-e+r*(2*e-5*t+4*n-o+r*(3*(t-n)+o-e))),di=(e,t)=>{if(e<0){let o=di(0,t),r=di(1,t);return o.map((a,c)=>2*a-r[c])}if(e>12){let o=di(12,t),r=di(11,t);return o.map((a,c)=>2*a-r[c])}if(e===0||e===12){let o=zx[e?1:-1][t];return[o[0],.0175,o[1]]}let n=Dx[rn(e-6)][t];return[_x[e],n[0],n[1]]},Lx=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>di(o-1,t))),pn=(e,t)=>{let n=ro(12.99999,Pt(0,t*13)),o=ro(11,Pt(0,n<1.5?0:Zl(n-.5))),r=ps(o),a=ps(o+1),c=a-r,l=(n-r)/c,h=Lx[e],u=(A,i)=>{let s=A?ps(A)-ps(A-1):1.5,m=A<12?ps(A+1)-ps(A):1.5,d=(h[A+1][i]-h[A][i])/s,g=(h[A+2][i]-h[A+1][i])/m;return(d*m+g*s)/(s+m)};return[0,1,2].map(A=>{let i=h[o+1][A],s=h[o+2][A],m=u(o,A)*c,d=u(o+1,A)*c,g=l*l,p=g*l;return(2*p-3*g+1)*i+(p-2*g+l)*m+(3*g-2*p)*s+(p-g)*d})},Fx=(e,t)=>e<0?pn(0,t).map((n,o)=>2*n-pn(1,t)[o]):e>6?pn(6,t).map((n,o)=>2*n-pn(5,t)[o]):pn(e,t),ir=(e,t)=>{let n=ro(5,Zl(t)),o=t-n,r=[-1,0,1,2].map(a=>Fx(n+a,e));return[0,1,2].map(a=>cm(r[0][a],r[1][a],r[2][a],r[3][a],o))},hi=(e,t)=>{let o=ir(Pt(0,e-.004),t),r=ir(ro(1,e+.004),t),a=ir(e,Pt(0,t-.05)),c=ir(e,ro(6,t+.05)),l=xt(r[0]-o[0],r[2]-o[2],r[1]-o[1]);return xt(c[0]-a[0],c[2]-a[2],c[1]-a[1]).cross(l).normalize().multiplyScalar(-1)},$l=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;pn(4,r)[0]<e?t=r:n=r}return(t+n)/2},la=.027,jc=(e,t,n=la)=>{let o=ir(e,t),r=hi(e,t);return xt(o[0]-r.x*n,o[2]-r.y*n,Pt(.004,o[1]-r.z*n))},ui=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;pn(6,r)[0]<e?t=r:n=r}return pn(6,(t+n)/2)},ko={x:.48,w:.05,y:.058,t:.0175};function lm(e=!1){let{put:t,index:n,mesh:o}=za(xt(1,1,1),e,900),[r,a]=tm.c,[c,l]=tm.axis,h=(w,x)=>x?xt(w.x*c-w.z*l,w.y,w.x*l+w.z*c):xt(r+w.x*c-w.z*l,.02+w.y,a+w.x*l+w.z*c),u=(w,x,b,E,v)=>v?n.push(w,b,x,w,E,b):n.push(w,x,b,w,b,E),A=(w,x)=>w*20+x,i=(w,x,b=0)=>{let E=Pt(0,ro(1,(ui(Pt(-1.2,ro(1.2,w)))[2]-x)/.2)),v=x<ko.y-.01?.3*Pt(0,1-Pt(0,rn(rn(w)-ko.x)-ko.w)/.07):0,f=.26*Pt(0,ro(1,(rn(w)-.8)/.25));return Pt(.25,1-.38*E-v-f*(.4+.6*E))},s=e?26:46,m=.0062;for(let w of[1,-1])for(let x=0;x<6;x++)for(let b of[0,1]){let E=e?[0,.5,1]:[0,.33,.67,1],v=[],f=b?[...E.map(y=>[y,-la-m*.8*(1-y),0]),[1,-la-m*.8,1]]:[[0,-.001,1],[0,m-.0014,1],...E.map(y=>[y+(y?0:.02),m*(1-y),0])];for(let[y,B,C]of f){let S=[];for(let Q=0;Q<=s;Q++){let R=Q/s,z=R,M=ro(6,x+y),k=ir(z,M),D=hi(z,M),T=ro(1,ro(z,1-z)*14),H=b?B:B*T,L=xt(k[0]+D.x*H,k[2]+D.y*H,Pt(b?.003:0,k[1]+D.z*H)),_=xt(0,1,0).addScaledVector(D,-D.y).normalize(),F=b?C?_.clone():D.clone().multiplyScalar(-1):C?_.clone().multiplyScalar(-1).addScaledVector(D,.35):D.clone();F.normalize(),L.z*=w,F.z*=w;let P=k[0],N=(y-.5)*2,G=Ai(...pn(x+1,z).map((O,V)=>O-pn(x,z)[V]))/2;S.push(t(h(L),h(F,1),[P,N*G,C?1:0,A(b?Rx:Qx,x+(w<0?6:0))],[G,1,1.2,b?i(P,k[2])*(C?.62:1):C?.5:1]))}v.push(S)}for(let y=0;y+1<v.length;y++){if(!b&&y===1)continue;let B=b&&y===v.length-2?w>0:w>0!=!!b;for(let C=0;C<s;C++)u(v[y][C],v[y+1][C],v[y+1][C+1],v[y][C+1],B)}}function d(w,x,b,E,v,{r:f=.004,caps:y=[1,1],shade:B=()=>1,h:C=null}={}){let S=e?1:2,Q=4*(S+1),R=[],z=[];for(let L=0;L<=x;L++)z.push(b(L/x));let M=0,k=z.map(([L,_],F)=>{let P=z[Pt(0,F-1)][0],N=z[ro(x,F+1)][0],G=N.clone().sub(P).normalize(),O=_.clone().addScaledVector(G,-_.dot(G)).normalize();return[L,G,O,G.clone().cross(O)]}),D=z.reduce((L,_,F)=>L+(F?_[0].distanceTo(z[F-1][0]):0),0),T=(L,_)=>{let[F,P,N,G]=k[L],[O,V]=C?C(L/x):[E,v],U=[],q=ro(f,O*.8,V*.8),W=_?q*.45:0;for(let Y=0;Y<4;Y++)for(let te=0;te<=S;te++){let oe=(Y+te/S)*fi/2,ae=[1,-1,-1,1][Y],$=[1,1,-1,-1][Y],ee=Yc(oe),Z=ms(oe),ie=ae*(O-q-W)+ee*q,ce=$*(V-q-W)+Z*q,re=F.clone().addScaledVector(N,ie).addScaledVector(G,ce),ge=N.clone().multiplyScalar(ee).addScaledVector(G,Z).addScaledVector(P,_*.8).normalize();U.push(t(h(re),h(ge,1),[M-D/2,ie,ce,w],[O,V,D/2,B(re,ge)]))}return U},H=ro(.0035,D/x*.3);for(let L=0;L<=x;L++)if(L&&(M+=z[L][0].distanceTo(z[L-1][0])),L===0&&y[0])R.push(T(0,-1)),k[0][0]=k[0][0].clone().addScaledVector(k[0][1],H),R.push(T(0,0));else if(L===x&&y[1]){let _=k[x][0].clone();k[x][0]=_.clone().addScaledVector(k[x][1],-H),R.push(T(x,0)),k[x][0]=_,R.push(T(x,1))}else R.push(T(L,0));for(let L=0;L+1<R.length;L++)for(let _=0;_<Q;_++)u(R[L][_],R[L][(_+1)%Q],R[L+1][(_+1)%Q],R[L+1][_]);for(let L of[0,1])if(y[L]){let _=R[L?R.length-1:0],[F,P]=k[L?x:0],N=P.clone().multiplyScalar(L?1:-1),G=t(h(F),h(N,1),[(L?1:-1)*D/2,0,0,w],[E,v,D/2,B(F,N)]);for(let O=0;O<Q;O++)L?n.push(G,_[O],_[(O+1)%Q]):n.push(G,_[(O+1)%Q],_[O])}}let g=xt(0,0,1),p=xt(0,1,0);{let w=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],x=w.length-1,b=f=>{let y=ro(x-1e-6,f*x),B=Zl(y),C=y-B,S=R=>w[Pt(0,ro(x,R))];return[0,1].map(R=>cm(S(B-1)[R],S(B)[R],S(B+1)[R],S(B+2)[R],C))},E=f=>.026+.012*Pt(0,ro(1,(rn(f)-.8)/.3)),v=f=>{let y=b(Pt(0,f-.01)),B=b(ro(1,f+.01)),C=Ai(B[0]-y[0],B[1]-y[1]);return[-(B[1]-y[1])/C,(B[0]-y[0])/C]};d(A(rm,0),e?40:70,f=>{let y=b(f),B=v(f),C=E(y[0]);return[xt(y[0]+B[0]*C,y[1]+B[1]*C,0),g]},.0175,.03,{r:.006,h:f=>[.0175+.002*Pt(0,rn(f-.5)*2-.93)/.07,E(b(f)[0])]});for(let f of[1,-1])d(A(rm,f>0?1:2),9,y=>{let B=f>0?1:0,C=y*5.9+.05,S=ir(B,C);return[xt(S[0]-f*(.04-.006*y),S[2]+.012*(1-y),0),g]},.023,.016,{r:.004,shade:y=>i(y.x,y.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((w,x)=>{let b=$l(w);d(A(om,x),e?18:30,E=>{let v=E*2-1,f=rn(v)*5.88,y=jc(b,f,la+.0085);if(f<.9){let B=jc(b,.9,la+.0085);y.y=Pt(y.y,B.y)}return y.z*=Mx(v)||1,rn(v)<.02&&(y.z=0),[y,xt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:E=>i(E.x,E.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([w,x],b)=>{let E=v=>-.0585+.078*v*v+.002*ms(b*2.1);d(A(kx,b),e?6:12,v=>{let f=(v*2-1)*x;return[xt(f+.008*ms(b*3),E(f),w*(1-.1*(f/x)**2)),g]},.048,.0065,{r:.0035,shade:(v,f)=>i(v.x,v.y+.03)*(f.y<-.3?.5:1)*(1-.22*Pt(0,(rn(v.z)-.2)/.06))})});for(let w of[1,-1])d(A(om,w>0?10:11),e?10:18,x=>{let b=(x*2-1)*.74,E=$l(b),v=3,f=6;for(let B=0;B<18;B++){let C=(v+f)/2;ir(E,C)[2]<.029?v=C:f=C}let y=jc(E,v,la+.021);return y.y=.029,y.z*=w,[y,p]},.0125,.0065,{r:.003,shade:x=>i(x.x,x.y)});for(let w of[1,-1]){let x=$l(w*ko.x),b=4,E=6;for(let f=0;f<18;f++){let y=(b+E)/2;ir(x,y)[2]<ko.y?b=y:E=y}let v=jc(x,b,la+.004).z;d(A(am,w>0?1:0),12,f=>[xt(w*ko.x,ko.y+.003*Yc((f-.5)*fi),(f*2-1)*v),xt(1,0,0)],ko.w,ko.t,{r:.006,shade:(f,y)=>(y.y<-.3?.42:1)*(1-.34*Pt(0,(rn(f.z)-.28)/.13))});for(let f of[1,-1]){let y=ui(w*ko.x);d(A(am,2+(w>0?2:0)+(f>0?1:0)),6,B=>{let C=B*fi/2,S=y[2]-ko.y-.012;return[xt(w*ko.x,ko.y+ko.t+.004+S*(1-Yc(C))*.92,f*(v-.004-.07*(1-ms(C))+.01*B)),xt(1,0,0)]},.0095,.009,{r:.003,h:B=>[.0095,.007+.009*ms(B*fi)],shade:()=>.86})}}for(let w of[1,-1]){let x=(b,E,v)=>{let f=b,y=pn(6,f),B=hi(f,5.9),C=Ai(B.x,B.z)||1,S=xt(B.x/C,0,B.z/C);return xt(y[0]+S.x*E,y[2]+v,Pt(.012,y[1]+S.z*E)*w)};d(A(nm,w>0?0:1),e?30:54,b=>{let E=hi(b,5.9),v=Ai(E.x,E.z)||1;return[x(b,-.0145,.0275),xt(E.x/v,.12,w*E.z/v)]},.0295,.0265,{r:.007,shade:(b,E)=>{let v=E.z*w<-.3;return E.y<-.4?.5:v?.74:1}}),d(A(Tx,w>0?0:1),e?30:54,b=>{let E=hi(b,5.8),v=Ai(E.x,E.z)||1;return[x(b,.0065,-.0165),xt(0,1,0).addScaledVector(xt(E.x/v,0,w*E.z/v),-.12)]},.0125,.0085,{r:.006,shade:(b,E)=>E.y<-.4?.72:1})}for(let[w,x,b]of[[1,.945,1.225],[-1,.93,1.262]]){let E=e?5:9,v=e?4:8,f=C=>Pt(.003,ui(w*C)[1]-.03),y=(C,S)=>ui(w*C)[2]+.03+.008*(1-S*S),B=[];for(let C=0;C<=E;C++){let S=x+(b-x)*C/E,Q=[];for(let R=0;R<=v;R++){let z=R/v*2-1,M=C===0?.035*(1-z*z):.035*(1-z*z)*(1-C/E)**2;Q.push(t(h(xt(w*(S+M),y(S,z),z*f(S))),h(xt(0,1,.06*z).normalize(),1),[w*(S+M),z*f(S),0,A(sm,w>0?0:1)],[f(S),1,1.3,1-.3*Pt(0,rn(z)-.72)/.28]))}B.push(Q)}for(let C=0;C<E;C++)for(let S=0;S<v;S++)u(B[C][S],B[C][S+1],B[C+1][S+1],B[C+1][S],w<0);d(A(sm,w>0?2:3),e?6:12,C=>{let S=C*2-1;return[xt(w*(x+.035*(1-S*S)),y(x,S)-.01,S*(f(x)+.006)),p]},.0125,.007,{r:.004,shade:(C,S)=>S.y<-.3?.5:.95})}for(let w of[1,-1]){let b=ui(.15),E=b[2]+.054,v=w*(b[1]-.016);d(A(nm,w>0?2:3),4,y=>[xt(.15+(y-.5)*.17,E+.0045,v),g],.023,.0085,{r:.005});let f=y=>{let B=(y-.5)*1.36*fi;return xt(.15+.024*ms(B)*(1+.1*rn(y-.5)*2),E+.052-.03*Yc(B),v)};d(A(im,0),e?9:16,y=>[f(y),g],.0052,.0046,{r:.0044}),d(A(im,1),2,y=>[xt(.15,E+.008+.016*y,v),g],.0064,.0064,{r:.006})}return o()}var fm=`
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
`;var yt={c:{value:new X(0,.02,0)},axis:{value:new Ce(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function Am(e,t={value:.02}){yt.level=t,e.then(n=>{yt.c.value.set(n.center[0],.02,n.center[1]);let o=0,r=[1,0];for(let a of n.polygon)for(let c of n.polygon){let l=c[0]-a[0],h=c[1]-a[1],u=l*l+h*h;u>o&&(o=u,r=[l,h])}yt.axis.value.set(r[0],r[1]).normalize(),yt.ready=!0}).catch(()=>{})}var gs=e=>2*Math.PI/e;function um(e,t=yt.level.value){yt.heave.value=t-.02+.02*Math.sin(e*gs(4.3))+.008*Math.sin(e*gs(3.1)+1.3),yt.roll.value=.021*Math.sin(e*gs(4.7)+.7)+.009*Math.sin(e*gs(3.3)),yt.pitch.value=.012*Math.sin(e*gs(3.9)+2)+.005*Math.sin(e*gs(5)+.4)}function dm(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&$h(t),r={value:t.matrixWorld.clone().invert()},a=e.onBeforeCompile;e.onBeforeCompile=c=>{a&&a.call(e,c),Object.assign(c.uniforms,{uBoatC:yt.c,uBoatAxis:yt.axis,uBoatHeave:yt.heave,uBoatRoll:yt.roll,uBoatPitch:yt.pitch,uBoatInv:r}),o&&Object.assign(c.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||(c.uniforms.uBoatSea=yt.level);let l=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";c.vertexShader=l+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?Zh:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),c.fragmentShader=l+(n?"":_a+fm)+c.fragmentShader.replace("#include <opaque_fragment>",(o?em:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-"+(o?"mooring":n?"rope":"hull-v482")}var{sin:cr,cos:Jc,PI:Hx,abs:mi,min:hm,max:mm}=Math,Hn=(e,t,n)=>new X(e,t,n),ef=Hx*2,fr={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Nn={t:.335,w:.083,y:[.118,.283]},lr={t:.372,w:.078,y:[.34,.418]},Tr={r:.086,top:.876,foot:-1.25},fa={r:.097,top:.868,tie:.735},tf={s:.092,t:.052,foot:-1.15},Uo={s:.128,w:.04,y:[.04,.116],t:.7},pm=200,of=150,nf=100,Nx=()=>{let e=[],[t,n]=fr.s,o=29,r=t,a=Array.from({length:o},(h,u)=>.15+.062*Er(u+3)),c=Array.from({length:o-1},(h,u)=>.007+.01*Er(u+71)),l=(n-t-c.reduce((h,u)=>h+u,0))/a.reduce((h,u)=>h+u,0);return a.forEach((h,u)=>{e.push({s:r+h*l/2,w:h*l/2,k:u}),r+=h*l+(c[u]||0)}),e};function gm(e=!1){let{piece:t,bolt:n,put:o,index:r,mesh:a}=za(Hn(1,1,1),e,pm),[c,l]=ut.centre,[h,u]=ut.axis,A=Hn(h,0,u),i=Hn(-u,0,h),s=Hn(0,1,0),m=(x,b,E)=>Hn(c+h*x-u*b,E,l+u*x+h*b),d=1;for(let x of[-1,1])t(d++,m(fr.s[0]+.035,x*Nn.t,(Nn.y[0]+Nn.y[1])/2),m(fr.s[1]-.04,x*Nn.t,(Nn.y[0]+Nn.y[1])/2),s,(Nn.y[1]-Nn.y[0])/2,Nn.w,{rows:14,r:.012,dark:(b,E)=>b>.02?.62:E*x>0?.8:.92});d=10;for(let{s:x,w:b,k:E}of Nx()){let v=B=>Er(E*7+B)-.5,f=fr.top-fr.thick/2+.004*v(1),y=fr.t;t(d++,m(x+.006*v(2),-y+.02*v(3),f+.003*v(4)),m(x-.006*v(2),y+.02*v(5),f-.003*v(4)),A,b,fr.thick/2,{rows:9,r:.009,dark:(B,C,S,Q)=>mi(S)>y-.014?.5:(mi(Q)>.5?.5:1)*(C>0?.55:1)*(1-.3*mm(0,hm(1,(mi(S)-.25)/.05)))})}d=50;for(let x of[-1,1]){let b=x<0?.42:-.36,E=(lr.y[0]+lr.y[1])/2;for(let[v,f]of[[fr.s[0]-.012,b-.004],[b+.004,fr.s[1]+.012]]){let y=Er(d*3)-.5;t(d++,m(v,x*lr.t+.006*y,E),m(f,x*lr.t-.006*y,E+.003*y),i,lr.w,(lr.y[1]-lr.y[0])/2,{rows:16,r:.013,dark:(C,S)=>S>.01?.66:1});let B=Math.round((f-v)/.85);for(let C=0;C<B;C++)n(m(v+(f-v)*(C+.5)/B+.05*(Er(d*5+C)-.5),x*lr.t,lr.y[1]-6e-4),s,d*9+C-450)}}d=60;for(let x of[-1,1])for(let b of[-1,1])t(d++,m(x*ut.end[0],b*ut.end[1],tf.foot),m(x*ut.end[0],b*ut.end[1],Nn.y[0]+.004),A,tf.s,tf.t,{rows:6,r:.012,dark:(E,v,f)=>f>.52?.62:1});for(let x of[-1,1])t(d++,m(x*Uo.s,-Uo.t-.012*x,(Uo.y[0]+Uo.y[1])/2),m(x*Uo.s,Uo.t-.01*x,(Uo.y[0]+Uo.y[1])/2),A,Uo.w,(Uo.y[1]-Uo.y[0])/2,{rows:9,r:.01,dark:(b,E,v)=>mi(v)<.44?.52:1});let g=60;for(let x of[-1,1])for(let b of[-1,1])n(m(x*(Uo.s+Uo.w-4e-4),b*ut.middle,.078),A.clone().multiplyScalar(x),g++);d=nf;let p=[[.01,-.006],[-.008,.01]];[-1,1].forEach((x,b)=>t(d++,m(0,x*ut.middle,Tr.foot),m(p[b][0],x*ut.middle+p[b][1],Tr.top-.02*b),A,Tr.r,Tr.r,{round:!0,taper:.045,rows:14,r:.014,dark:(E,v,f)=>{let y=(Tr.foot+Tr.top)/2+f;return y<.42&&y>.1&&v*x<0?.74:1}}));let[I,w]=ut.mooring;t(d++,m(I,w,Tr.foot),m(I-.004,w+.006,fa.top),A,fa.r,fa.r,{round:!0,taper:.03,rows:14,r:.016,dark:(x,b,E)=>{let v=(Tr.foot+fa.top)/2+E;return mi(v-fa.tie+.03)<.075?.66:1}});{let b=e?40:76,E=e?5:8,v=fa.r*.985+.0135*.82,f=2.62,y=Math.atan2(.48-w,2.645-I),B=[],C=0,S=null,Q=null;for(let M=0;M<=b;M++){let k=M/b,D=y-k*f*ef,T=Hn(I+Jc(D)*(v+.004*cr(k*40)),w+cr(D)*(v+.004*cr(k*40)),fa.tie-.003-k*f*.0135*1.92+.004*cr(D*2+1));B.push(T)}{let M=B[b],k=y-f*ef,D=Hn(Jc(k),cr(k),0),T=Hn(cr(k),-Jc(k),0);for(let H=1;H<=10;H++){let L=H/10;B.push(M.clone().addScaledVector(D,.016*cr(L*2.4)).addScaledVector(T,.04*cr(L*1.6)).add(Hn(0,0,-.19*L*(.45+.55*L))))}}let R=[];B.forEach((M,k)=>{let D=m(M.x,M.y,M.z),T=B[hm(k+1,B.length-1)],H=B[mm(k-1,0)],L=m(T.x,T.y,T.z).sub(m(H.x,H.y,H.z)).normalize(),_=Hn(0,0,0);Q=(Q||s.clone()).addScaledVector(L,-(Q||s).dot(L)).normalize(),_.crossVectors(L,Q),S&&(C+=D.distanceTo(S)),S=D;let F=k===B.length-1,P=k>B.length-3?1.22:1;for(let N=0;N<E;N++){let G=N/E*ef,O=Q.clone().multiplyScalar(Jc(G)).addScaledVector(_,cr(G));R.push(o(D.clone().addScaledVector(O,.0135*(F?.55:P)),O,[C,G,0,of],[.0135,.0135,1,k<b?.86:1]))}});for(let M=0;M+1<B.length;M++)for(let k=0;k<E;k++){let D=R[M*E+k],T=R[M*E+(k+1)%E],H=R[(M+1)*E+k],L=R[(M+1)*E+(k+1)%E];r.push(D,T,H,T,L,H)}let z=(B.length-1)*E;for(let M=1;M+1<E;M++)r.push(R[z],R[z+M+1],R[z+M])}return a()}var Px=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${pm-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.20-.30*smoothstep(.0,.020,o.y)); return c*(1.-.66*rim);
  }
  if(id>${of-.5}&&id<${of+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${nf-.5}&&id<${nf+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
`;function vm(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),o.uniforms.uPierSea=t,o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+pl+_a+Px+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-v701"}function xm(e,t){let{geometry:n}=e,{position:o,normal:r}=n.attributes;e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements;if(Math.abs(a[1])+Math.abs(a[9])+Math.abs(a[4])+Math.abs(a[6])>.001||a[5]<=0)return;let c=1.538,l=.31,h=c+l,u=0;for(let A=0;A<o.count;A++){let i=o.getY(A)*a[5]+a[13];if(i>h||i<c-.002)continue;let s=o.getX(A)*a[0]+o.getZ(A)*a[8]+a[12],m=o.getX(A)*a[2]+o.getZ(A)*a[10]+a[14],d=c-t(s,m)+.045;if(!(d<=0||d>.61)){if(o.setY(A,o.getY(A)-d*(h-i)/(l*a[5])),r){let g=r.getX(A),p=r.getY(A)/(1+d/l),I=r.getZ(A),w=1/Math.max(1e-4,Math.sqrt(g*g+p*p+I*I));r.setXYZ(A,g*w,p*w,I*w)}u++}}return u&&(o.needsUpdate=!0,r&&(r.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),u}function ym(e,t,n,o,r,a){let c=e.position,l=e._root3q,h=o.elements,u=c.array,A=l.array;if(!(u instanceof Int16Array&&c.normalized&&A instanceof Int16Array))return()=>null;let i=c.isInterleavedBufferAttribute?c.data.stride:c.itemSize,s=c.offset||0,m=n.x/32767,d=n.y/32767,g=n.z/32767,p=h[0]/32767,I=h[5]/32767,w=h[10]/32767,x=r<=2.04?[2.04]:[1,4,8];function b(E,v,f,y,B,C,S){for(let Q=E;Q<v;Q++){let R=t[Q],z=t[Q+1];if(R===z)continue;let M=A[R*4+3]*(8/32767);if(!M)continue;let k=h[12]+A[R*4]*p,D=h[13]+A[R*4+1]*I,T=h[14]+A[R*4+2]*w,H=(A[4*R]+32768>>11)*32+(A[4*R+2]+32768>>11),L=f[H];if(!L){L=new Float64Array(2+x.length*4);for(let U=0;U<L.length;U+=2)L[U]=1/0,L[U+1]=-1/0;f[H]=L,L.number=y.push(L)-1}S[Q-E]=L.number,B[0]=Math.min(B[0],k),B[2]=Math.min(B[2],T),C[0]=Math.max(C[0],k),C[2]=Math.max(C[2],T);let _=0,F=0,P=0,N=0,G=0,O=0;for(let U=R*i+s,q=z*i+s;U<q;U+=i){let W=u[U],Y=u[U+2];_=Math.min(_,W),F=Math.max(F,W),P=Math.min(P,Y),N=Math.max(N,Y);let te=u[U+1];G=Math.min(G,te),O=Math.max(O,te)}let V=d*Math.min(1,M);L[0]=Math.min(L[0],D+G*V),L[1]=Math.max(L[1],D+O*V);for(let U=0;U<x.length;U++){let q=Math.min(M,x[U]),W=2+U*4;L[W]=Math.min(L[W],k+_*m*q),L[W+1]=Math.max(L[W+1],k+F*m*q),L[W+2]=Math.min(L[W+2],T+P*g*q),L[W+3]=Math.max(L[W+3],T+N*g*q)}}}return(E,v)=>{let f=[],y=x.map(()=>[]),B=[1/0,0,1/0],C=[-1/0,0,-1/0],S=new Uint16Array(v-E);b(E,v,[],f,B,C,S);for(let Q of f)for(let R=0;R<x.length;R++){let z=new lt,M=2+R*4;z.min.set(Q[M]-.39,Q[0]-.19,Q[M+2]-.39),z.max.set(Q[M+1]+.39,Q[1]+.02,Q[M+3]+.39),y[R].push(z)}return{min:B,max:C,groups:y,knobs:a,tileOf:S}}}var wm={path_shale:.08,path_grass:.07,rod_fittings:.08},pi=[],rf=new eo;function Em(e){return pi.length=0,e.traverse(t=>{t.isMesh&&wm[t.name]&&pi.push(t)}),pi}function Gx(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),rf.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),rf.center.distanceTo(t)-rf.radius>wm[e.name]*n}function bm(e,t,n,o=()=>null,r=()=>[],a=null,c=()=>null,l=()=>null){let h=new Ye,u=new lo,A=[],i=new Ye,s=new lo,m=new X,d=new Ce,g=0,p=[];function I(y,B,C,S){let Q=p[g-1]||={at:new Ye().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return B&&Q.look&&Q.at.equals(y)&&Q.block===C&&Q.bank===S&&(!C||C.solid)||(Q.n++,Q.at.copy(y),Q.look=B,Q.block=C,Q.bank=S),Q.n}let w=ec(new Ye);function x(){for(;A.length;)A.pop().isolaOccluded=!1}function b(y,B=!1){if(a)for(let C of a.bodies)C.mesh.isolaRanges=!B&&y>0&&C.shown?.[y-1]||null;for(let C of t)C.mesh.isolaRanges=y>0&&C.runs?.[y-1]?.live?C.runs[y-1]:null}let E=e.onBeforeRender,v=e.onAfterShadows,f=e.onAfterRender;return e.onBeforeRender=function(y,B,C){E.apply(this,arguments),g++;let S=n.bladeView!==!1&&!n.lodRangeOff&&C.isPerspectiveCamera&&!C.isArrayCamera;S&&u.setFromProjectionMatrix(h.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse));let Q=S&&n.houseHides!==!1?o(C):null,R=S&&n.bankHides!==!1?l(C):null,z=R?Q?{hides:T=>R.hides(T)||Q.hides(T)}:R:Q,M=S&&a?c(C):null,k=I(h,S,Q,R);for(let T of t){let{mesh:H,c:L,width:_}=T;if(!L.cells)continue;let F=(T.runs||=[])[g-1]||={starts:new Int32Array(L.cells.first.length),counts:new Int32Array(L.cells.first.length),count:0,live:!1};if(F.live=!n.lodRangeOff,!F.live||!H.visible||H.isolaOccluded)continue;let P=L.cells.groups[_];(F.sight!==k||F.boxes!==P||F.culled!==H.frustumCulled||!m1(F.pass,T.pass))&&(p1(T,P,S&&H.frustumCulled?u:null,H.frustumCulled?z:null,F),F.sight=k,F.boxes=P,F.culled=H.frustumCulled,F.pass=T.pass),!F.count&&S&&H.frustumCulled&&(H.isolaOccluded=!0,A.push(H))}let D=null;if(a)for(let T of a.bodies){let{mesh:H}=T,L=T.shown||=[];S&&T.frame&&T.frame!==D&&(D=T.frame,s.setFromProjectionMatrix(i.copy(T.frame).invert().premultiply(h)),y?.getDrawingBufferSize&&n.roomLevels!==!1?(m.setFromMatrixPosition(C.matrixWorld).applyMatrix4(T.frame),m.grain=w1.px/(.5*C.projectionMatrix.elements[5]*y.getDrawingBufferSize(d).y)):m.grain=0),S&&H.userData.early&&H.visible&&H.onBeforeRender(y,B,C);let _=S&&n.bodyRuns!==!1&&H.visible&&!H.isolaOccluded?a.pass(T,g-1,T.frame?s:u,T.indoors?M:T.house&&Q?.solid?n.houseSelf===!1?null:Q.self||null:Q,T.frame?m:null,M||Q&&!Q.solid?0:k):null;L[g-1]=_,_&&!_.count&&(H.isolaOccluded=!0,A.push(H))}if(S&&pi.length&&y?.getDrawingBufferSize&&n.faint!==!1){m.setFromMatrixPosition(C.matrixWorld);let T=.5*Math.abs(C.projectionMatrix.elements[5])*(y.getRenderTarget()?.height||y.getDrawingBufferSize(d).y);for(let H of pi)H.visible&&!H.isolaOccluded&&Gx(H,m,T)&&(H.isolaOccluded=!0,A.push(H))}if(Q?.solid)for(let{mesh:T,drift:H}of r())T.visible&&!T.isolaOccluded&&T.geometry.boundingBox&&Q.hides(w.local(T,H))&&(T.isolaOccluded=!0,A.push(T));b(g,!0)},e.onAfterShadows=function(){x(),b(g),v&&v.apply(this,arguments)},e.onAfterRender=function(){f&&f.apply(this,arguments),g=Math.max(0,g-1),b(g)},()=>{x(),g=0,b(0)}}function Xc(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,u])=>u.isInterleavedBufferAttribute||u.isInstancedBufferAttribute||u.isGLBufferAttribute||!u.array||u.count!==n))return e;let o=t.map(([,u])=>({bytes:new Uint8Array(u.array.buffer,u.array.byteOffset,u.array.byteLength),size:u.itemSize*u.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),a=r.length-1,c=new(n>65535?Uint32Array:Uint16Array)(n),l=[],h=(u,A)=>{for(let{bytes:i,size:s}of o)for(let m=0,d=u*s,g=A*s;m<s;m++)if(i[d+m]!==i[g+m])return!1;return!0};for(let u=0;u<n;u++){let A=2166136261;for(let{bytes:s,size:m}of o)for(let d=u*m,g=d+m;d<g;d++)A=Math.imul(A^s[d],16777619);let i=(A^A>>>15)&a;for(;r[i]>=0&&!h(u,l[r[i]]);)i=i+1&a;r[i]<0&&(r[i]=l.length,l.push(u)),c[u]=r[i]}if(l.length>n*.9)return e;for(let[u,A]of t){let i=new A.array.constructor(l.length*A.itemSize);l.forEach((s,m)=>i.set(A.array.subarray(s*A.itemSize,(s+1)*A.itemSize),m*A.itemSize)),e.setAttribute(u,new Be(i,A.itemSize,A.normalized))}return e.setIndex(new Be(c,1)),e}var gi=-3.52,Bm=.812,$c=.28,Wx=.015,{abs:Ox,floor:Im,max:Ux,min:Cm,round:Sm}=Math;function qx(e){let t=vt.x[0]+.12,n=vt.x[1]-.12,o=Cm(gi-vt.z[0],vt.z[1]-gi)-.12,r=Sm((n-t)/$c),a=Sm((o-.06)/$c),c=new X,l=[],h=[],u=[0,1].map(()=>new Float32Array((r+1)*(a+1)).fill(1/0));for(let[A,i]of e)for(let s=0;s<A.count;s++){c.fromBufferAttribute(A,s).applyMatrix4(i);let m=Ox(c.z-gi),d=Im((c.x-t)/$c),g=Im((m-.06)/$c),p=c.y+Bm*m,I=u[c.z>gi?1:0];for(let w of[d,d+1])for(let x of[g,g+1])w>=0&&w<=r&&x>=0&&x<=a&&(I[x*(r+1)+w]=Cm(I[x*(r+1)+w],p))}return u.forEach((A,i)=>{let s=l.length/3,m=0;for(let d of A)d<1/0&&(m=Ux(m,d));if(m)for(let d=0;d<=a;d++)for(let g=0;g<=r;g++){let p=A[d*(r+1)+g],I=.06+(o-.06)*d/a;if(l.push(t+(n-t)*g/r,(p<1/0?p:m-.25)-Bm*I-Wx,gi+(i?I:-I)),g&&d){let w=s+d*(r+1)+g;h.push(w,w-1,w-r-1,w-1,w-r-2,w-r-1)}}}),{pos:l,index:h}}function Mm(e,t,n){let o=new Ye().copy(n.matrixWorld).invert(),r=[];e.traverse(u=>{let A=u.material?.name,i=u.isMesh&&u.geometry.attributes.position;i&&(A===t.materials.roofPaint1||A===t.materials.roofPaint2)&&(i.array||i.data?.array)&&(u.updateWorldMatrix(!0,!1),r.push([i,o.clone().multiply(u.matrixWorld)]))});let{pos:a,index:c}=qx(r);if(!c.length)return null;let l=new je;l.setAttribute("position",new Pe(a,3)),l.setAttribute("normal",new Pe(a.map((u,A)=>A%3===1?1:0),3)),l.setIndex(c);let h=new Ee(l,new pt({color:3809557,side:ot}));return h.name="The boards under the tiles",h.userData.houseWarp=h.userData.keepPainted=!0,n.add(h),h}var Vx=({planes:e},{min:t,max:n})=>!!e&&e.every(({normal:{x:o,y:r,z:a},constant:c})=>o*(o>0?t.x:n.x)+r*(r>0?t.y:n.y)+a*(a>0?t.z:n.z)+c>=1e-6),af=128,Tm=2400,Qm=2;function Kx(e,t=Tm){let n=e.geometry,o=n?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var Yx=new Ye;function Rm(e,t,n,o=e.geometry.attributes.position,r=null){let a=(r?Yx.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,c=t?t.length:o.count,l=o.isInterleavedBufferAttribute?o.data.array:o.array,h=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,u=o.offset||0,A=o.normalized?l instanceof Int16Array?1/32767:l instanceof Uint16Array?1/65535:l instanceof Int8Array?1/127:1/255:1,i=[];for(let s=0;s<c;s+=af*3){let m=new lt,{min:d,max:g}=m;for(let p=s,I=Math.min(c,s+af*3);p<I;p++){let w=(t?t[p]:p)*h+u,x=l[w]*A,b=l[w+1]*A,E=l[w+2]*A,v=a[0]*x+a[4]*b+a[8]*E+a[12],f=a[1]*x+a[5]*b+a[9]*E+a[13],y=a[2]*x+a[6]*b+a[10]*E+a[14];v<d.x&&(d.x=v),v>g.x&&(g.x=v),f<d.y&&(d.y=f),f>g.y&&(g.y=f),y<d.z&&(d.z=y),y>g.z&&(g.z=y)}i.push(m.expandByScalar(n))}return i}function Dm(){let e=[],t=new WeakSet,n=[],o={};function r(i,s=.02,m=!1){if(t.has(i)||!Kx(i,m||i.userData.houseWarp?1:Tm))return null;t.add(i),i.updateWorldMatrix(!0,!1);let d=i.geometry,g=new Map,p=i.matrixWorld.clone(),I=m?.isMatrix4?n.find(x=>x.equals(m))||n[n.push(m.clone())-1]:null;for(let x of new Set([d.index,i.userData.lod?.near,i.userData.lod?.far,...(i.userData.lod?.fine||[]).map(b=>b.index)])){if(x===void 0||x&&!x.array)continue;let b=Rm(i,x?x.array:null,s,void 0,I),E=new lt;for(let v of b)E.union(v),I&&(v.room=!0,v.slack=Math.max(0,s-.02));g.set(x||o,{boxes:b,all:E,bytes:x?x.array.BYTES_PER_ELEMENT:1,count:x?x.count:d.attributes.position.count})}let w={mesh:i,g:d,at:p,levels:g,runs:[],stray:s,indoors:!!m,frame:I,house:!!i.userData.houseWarp,own:i.onBeforeRender!==Qa.prototype.onBeforeRender&&!i.userData.early,most:Math.max(...[...g.values()].map(x=>x.boxes.length))};return e.push(w),w}function a(i,s=null){let m=e.find(I=>I.mesh===i),d=i.userData.lod,g=i.geometry.attributes.position;if(!m||!d||!m.at.equals(i.matrixWorld))return;let p=s?{array:s,itemSize:3,count:s.length/3}:g;if(p.isInterleavedBufferAttribute?p.data.array:p.array){for(let I of[d.near,d.far,...(d.fine||[]).map(w=>w.index)])if(I?.array&&!m.levels.has(I)){let w=Rm(i,I.array,m.stray,p,m.frame),x=new lt;for(let b of w)x.union(b),m.frame&&(b.room=!0,b.slack=Math.max(0,m.stray-.02));m.levels.set(I,{boxes:w,all:x,bytes:I.array.BYTES_PER_ELEMENT,count:I.count}),w.length>m.most&&(m.most=w.length,m.runs.length=0)}}}function c(i,s,{whole:m,ranges:d,boxes:g,levels:p},I){let w=e.find(E=>E.mesh===i);if(!w||!w.frame||w.own||!w.levels.has(i.geometry.index))return!1;let x=[],b=new lt;for(let E=0;E<g.length;E+=6){let v=new lt;v.min.fromArray(g,E),v.max.fromArray(g,E+3),v.expandByScalar(w.stray),v.room=!0,v.slack=Math.max(0,w.stray-.02),x.push(v),b.union(v)}return w.levels.set(s,{boxes:x,all:b,bytes:s.array.BYTES_PER_ELEMENT,count:m,ranges:d,levels:p,errors:I}),x.length>w.most&&(w.most=x.length,w.runs.length=0),i.geometry.setIndex(s),i.geometry.setDrawRange(0,m),!0}let l={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function h(i,s,m,d,g=null,p=0){let{mesh:I,g:w,at:x}=i,b=I.geometry===w?i.levels.get(w.index||o):null;if(!b||!I.frustumCulled||!x.equals(I.matrixWorld))return null;let{count:E}=b,v=i.runs[s]||={starts:new Int32Array(i.most),counts:new Int32Array(i.most),count:0,drawn:0},f=Math.max(0,w.drawRange.start),y=Math.min(E,f+w.drawRange.count),B=g?g.grain:0;return p&&v.sight===p&&v.level===b&&v.block===d&&v.grain===B&&v.from===f&&v.upto===y?v.said:(v.sight=p,v.level=b,v.block=d,v.grain=B,v.from=f,v.upto=y,v.said=u(i,b,v,m,d,g,f,y))}function u(i,s,m,d,g,p,I,w){let{boxes:x,bytes:b}=s;if(m.count=m.drawn=0,!d.intersectsBox(s.all))return m;let E=Vx(d,s.all);if(g?.apart?.(s.all)&&(g=null),i.own)return x.some(C=>(E||d.intersectsBox(C))&&!(g&&g.hides(C)))?null:l;if(s.ranges){let{ranges:C,levels:S,errors:Q}=s,R=0,z=-1;for(let M=0;M<x.length;M++){let k=x[M];if(!(E||d.intersectsBox(k))||g&&g.hides(k))continue;let D=0;if(p){let L=Math.max(k.min.x-p.x,0,p.x-k.max.x),_=Math.max(k.min.y-p.y,0,p.y-k.max.y),F=Math.max(k.min.z-p.z,0,p.z-k.max.z),P=Math.sqrt(L*L+_*_+F*F)*p.grain;for(;D<Q.length&&Q[D]<=P;)D++}let T=C[(M*S+D)*2],H=C[(M*S+D)*2+1];H&&(T===z?m.counts[R-1]+=H:(m.starts[R]=T*b,m.counts[R++]=H),z=T+H,m.drawn+=H)}return m.count=R,m}let v=af*3,f=0,y=-Qm-2,B=0;for(let C=Math.floor(I/v),S=Math.min(x.length,Math.ceil(w/v));C<S;C++){if(!(E||d.intersectsBox(x[C]))||g&&g.hides(x[C]))continue;let Q=Math.max(I,C*v),R=Math.min(w,(C+1)*v);f&&C-y<=Qm+1?m.counts[f-1]+=R-B:(m.starts[f]=Q*b,m.counts[f++]=R-Q),y=C,B=R}m.count=f;for(let C=0;C<f;C++)m.drawn+=m.counts[C];return m}return{add:r,boxesNow:i=>e.find(m=>m.mesh===i&&!m.frame)?.levels.get(i.geometry.index||o)?.boxes||null,has:i=>e.some(s=>s.mesh===i),levelsOf:a,graded:c,pass:h,bodies:e}}var km={"Kitchen wildflowers":.6,path_shale:.3,"East bank":.05,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Zc(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(km[e.name])return km[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===t.materials.pier||n==="WEB_island_mat"?.15:0}var jx=(e,t,n)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)+2*n,sf=new Map,zm=(e,t)=>{e&&t&&e!==t&&sf.set(e,t)};function _m(e,t){let n=[],o=0;for(let r=0;r<e.length;r+=3){let a=e[r],c=e[r+1],l=e[r+2];t(a)+t(c)+t(l)>=0?(e[o++]=a,e[o++]=c,e[o++]=l):n.push(a,c,l)}return e.set(n,o),o}function Lm(e,t,{FrontSide:n,DoubleSide:o}){let r=e.onBeforeRender,a=e.onAfterRender;t.userData.under=o,e.userData.early=!0,e.onBeforeRender=function(c,l,h,...u){r.call(this,c,l,h,...u),t.side=h.matrixWorld.elements[13]<0?o:n},e.onAfterRender=function(...c){t.side=n,a.apply(this,c)}}function Fm(e,t,n){let o=new e.Vector3,r=new e.Vector3,a=new Map,c=n.onBeforeRender;n.onBeforeRender=function(u,A,i,s){c.call(this,u,A,i,s),o.setFromMatrixPosition(i.matrixWorld),a.clear()};let l=u=>{let A=a.get(u);if(A===void 0){let i=u.boundingSphere||u.geometry.boundingSphere;A=i?jx(o,r.copy(i.center).applyMatrix4(u.matrixWorld),i.radius*u.matrixWorld.getMaxScaleOnAxis()):1/0,sf.has(u)&&(A=Math.max(A,l(sf.get(u))*1.0001+.001)),a.set(u,A)}return A},h=(u,A)=>{if(u.groupOrder!==A.groupOrder)return u.groupOrder-A.groupOrder;if(u.renderOrder!==A.renderOrder)return u.renderOrder-A.renderOrder;let i=l(u.object),s=l(A.object);return i===s?u.material.id-A.material.id||u.id-A.id:i<s?-1:1};return t.setOpaqueSort(h),h}var{abs:e0,atan2:t0,ceil:Hm,cos:cf,floor:vi,max:vs,min:Jx,PI:lf,sin:ff,sqrt:Nm}=Math,o0=(e,t)=>Nm(e*e+t*t),qo=300,Dr=.5,Xx=84,xi=Hm(Xx/Dr),$x=.06,Zx=.1,Af=.06,e5=0;function Pm(e,t=.02){let{N:n,x0:o,z0:r,cw:a,ch:c,h:l}=e,h=new Float32Array(qo*xi),u=new Float32Array(qo),A=NaN,i=0,s=0,m=0,d=2*lf/qo,g=0,p=!0,I=0,w=(v,f)=>{let y=vi((v-o)/a-.5),B=vi((f-r)/c-.5);if(y<0||B<0||y>=n-1||B>=n-1)return-9;let C=B*n+y;return Jx(l[C],l[C+1],l[C+n],l[C+n+1])};function x(v){if(!(v.y<t-.2))return!1;if(e0(v.x-A)+e0(v.y-i)+e0(v.z-s)<Af)return!0;A=v.x,i=v.y,s=v.z,I=++e5;let f=o+n*a,y=r+n*c;if(g=vi(o0(vs(o-A,0,A-f),vs(r-s,0,s-y))/Dr)*Dr,p=g<4,m=-lf,d=2*lf/qo,!p){let B=t0((r+y)/2-s,(o+f)/2-A),C=cf(B),S=ff(B),Q=0;for(let R of[o-A,f-A])for(let z of[r-s,y-s])Q=vs(Q,e0(t0(C*z-S*R,C*R+S*z)));m=B-Q,d=2*Q/(qo-1)}for(let B=0;B<qo;B++){let C=cf(m+B*d),S=ff(m+B*d),Q=-1/0,R=!0;u[B]=0;for(let z=0,M=B*xi;z<xi;z++,M++){let k=w(A+C*(g+(z+.5)*Dr),s+S*(g+(z+.5)*Dr));k<t+$x?(Q=-1/0,R=!1):(Q=vs(Q,(k-Zx-i)/(g+(z+1)*Dr)),R&&p&&(u[B]=g+(z+1)*Dr)),h[M]=Q}}return!0}function b(v){return v.bank>>1!==I&&(v.bank=I*2+(E(v)?1:0)),(v.bank&1)===1}function E({min:v,max:f}){let y=vs(v.x-A,0,A-f.x),B=vs(v.z-s,0,s-f.z),C=o0(y,B)-Af,S=vi((C-g)/Dr)-2;if(S<0||S>=xi)return!1;let Q=(v.x+f.x)/2-A,R=(v.z+f.z)/2-s,z=t0(R,Q),M=o0(f.x-v.x,f.z-v.z)/2,k=o0(Q,R);if(k<2*M)return!1;let D=M/Nm(k*k-M*M),T=k+M,H=(f.y-i+Af)/C,L=p?z-m:t0(ff(z-m-d*qo/2),cf(z-m-d*qo/2))+d*qo/2,_=vi((L-D)/d)-1,F=Hm((L+D)/d)+1;if(!p&&(_<0||F>=qo))return!1;for(let P=_;P<=F;P++){let N=(P%qo+qo)%qo;if(!(h[N*xi+S]>H)||u[N]&&T>u[N]-1)return!1}return!0}return{from:x,hides:b}}var Gm=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],t5=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],o5=[7,4,9,9,4,11,4,0,11,11,0,13],n0=[Gm,t5,o5];function Wm(e,t){let n=0,o=e.length*16;for(;n<o;){let r=n+o>>1;e[r>>4]>t?o=r:n=r+1}return n*3}function Om(e,t,n){let o=e.index.array,r=o.length/48;if(!r||r>65536||!Number.isInteger(r))return null;let a=new Uint32Array(r),c=new Float32Array(r);for(let s=0;s<r;s++){let m=s*48,d=o[m];for(let p=1;p<48;p++)if(o[m+p]!==d+Gm[p])return null;let g=Math.min(4095,Math.max(0,t(d)*4096|0));a[s]=g<<16|s}a.sort();for(let s=0;s<r;s++)c[s]=t(o[(a[s]&65535)*48]);let l=Wm(c,n),h=l/48,u=[],A=0;for(let s of n0)u.push(A),A+=h*s.length;let i=new o.constructor(A);for(let s=0;s<h;s++){let m=o[(a[s]&65535)*48];n0.forEach((d,g)=>{for(let p=0;p<d.length;p++)i[u[g]+s*d.length+p]=m+d[p]})}return e.setIndex(new e.index.constructor(i,1)),{split:l,seeds:c,at:u}}function uf(e,{split:t,seeds:n,at:o},r,a,c){let l=Wm(n,r)/48,h=c?2:Math.min(2,Math.floor(a)),u=n0[h].length,A=h<2&&l*48===t?Math.floor(l*(a-h)):0;e.setDrawRange(o[h]+A*u,(l-A)*u+(A?A*n0[h+1].length:0))}function Um(e,t){let n=e.index.array,o=n.length/3,r=new Float32Array(o);for(let A=0;A<o;A++)r[A]=t(n[A*3]);let a=4096,c=new Uint32Array(a+1),l=A=>Math.min(a-1,Math.max(0,A*a|0));for(let A=0;A<o;A++)c[l(r[A])+1]++;for(let A=0;A<a;A++)c[A+1]+=c[A];let h=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),u=new Float32Array(o);for(let A=0;A<o;A++){let i=c[l(r[A])]++;h[i*3]=n[A*3],h[i*3+1]=n[A*3+1],h[i*3+2]=n[A*3+2],u[i]=r[A]}return e.setIndex(new Be(h,1)),u}var qm=(e,t)=>{let n=0,o=e.length;for(;n<o;){let r=n+o>>1;e[r]>t?o=r:n=r+1}return n*3},xs=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function Vm({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:r=null}){let a={uLeafKeep:{value:e},uLeafScale:{value:n}},c=null,l=null,h=e,u=n,A=null,i=0;function s(g,p,I=!1){let w=g.geometry.index.count;if(A=I?Om(g.geometry,p,e):null,l=A?null:Um(g.geometry,p),c=g,m(h,u),A){let x=null,b=g.geometry;g.onBeforeShadow=()=>{x={...b.drawRange},uf(b,A,h,1,!0)},g.onAfterShadow=()=>{x&&b.setDrawRange(x.start,x.count),x=null}}console.info(`leaf cards: ${w/3} triangles sorted by seed; the main pass draws ${(g.geometry.drawRange.count/w*100).toFixed(0)} %`)}function m(g,p,I=!1){a.uLeafKeep.value=g,a.uLeafScale.value=p,A?uf(c.geometry,A,g,i,I):c&&c.geometry.setDrawRange(0,qm(l,g))}function d(g,p=0){if(i=r?xs(10,17,g)+xs(18,30,g):xs(Math.max(10,.017*p),Math.max(18,.034*p),g)+xs(Math.max(28,.049*p),Math.max(52,.096*p),g),r){let I=xs(r.from,r.to,g);h=e+(r.keep-e)*I,u=Math.min(Math.sqrt(.76/h),n)}return h}return{uniforms:a,attach:s,update:d,main:()=>m(h,u),mirror:()=>m(Math.min(t,h*(t/e)),r?u:o,!0),keep:e}}function Km({near:e=1,far:t=.3,from:n=40,to:o=90}){let r=[];function a(l,h){let u=Um(l.geometry,h);l.geometry.computeBoundingSphere(),r.push({o:l,seeds:u})}function c(l){for(let{o:h,seeds:u}of r){let A=h.geometry.boundingSphere.center.clone().applyMatrix4(h.matrixWorld),i=Math.hypot(l.position.x-A.x,l.position.z-A.z)-h.geometry.boundingSphere.radius*h.getWorldScale(new X).x;h.geometry.setDrawRange(0,qm(u,e+(t-e)*xs(n,o,i)))}}return{attach:a,update:c}}var Ym=!1;function Ar(e){Ym||(Ym=!0,no({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function jm(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function Jm(e){addEventListener("error",()=>{jm()&&Ar("The island could not load.")}),addEventListener("unhandledrejection",()=>{jm()&&Ar("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),Ar("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function Xm(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}var r0=8;function $m({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let r=Array.from({length:r0},()=>new Ct(0,0,-1e4,0)),a={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new Ct(1,1,-1,-1)}},c=-1e9,l=NaN,h=NaN,u=()=>{for(let i of r)i.set(0,0,-1e4,0);c=-1e9};function A(i,s){if(a.uPartNow.value=s,Math.hypot(i.x-l,i.z-h)>2.5&&u(),l=i.x,h=i.z,i.y-e(i.x,i.z)>2.6)r[0].w=0;else{if(s-c>t&&r[0].w>0&&Math.hypot(i.x-r[1].x,i.z-r[1].y)>.05){for(let d=r0-1;d>1;d--)r[d].copy(r[d-1]);r[1].set(i.x,i.z,s,1),c=s}r[0].set(i.x,i.z,s,1)}let m=a.uPartBox.value;m.set(1e9,1e9,-1e9,-1e9);for(let d of r)d.w>0&&s-d.z<o&&(m.x=Math.min(m.x,d.x-n),m.y=Math.min(m.y,d.y-n),m.z=Math.max(m.z,d.x+n),m.w=Math.max(m.w,d.y+n))}return{uniforms:a,update:A,clear:u,on:a.uPartOn}}var a0=(e=.7,t=1.5)=>`
uniform vec4 uPart[${r0}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${r0-1}; i++) {
    vec4 a = uPart[i], b = uPart[i + 1];
    if (a.w < .5) continue;
    if (b.w < .5) b = a;
    vec2 ab = b.xy - a.xy; float t = clamp(dot(xz - a.xy, ab) / max(dot(ab, ab), 1e-6), 0., 1.);
    vec2 d = xz - (a.xy + ab * t); float r = length(d);
    float w = (1. - smoothstep(.12, ${e.toFixed(2)}, r)) * (1. - smoothstep(0., ${t.toFixed(2)}, uPartNow - mix(a.z, b.z, t)));
    if (w > best) { best = w; push = (r > 1e-4 ? d / r : vec2(0.)) * w; }
  }
  return push;
}
`;var Ut=1,s0=2.2,n5=e=>Math.pow(s0/Math.max(e,s0),1.45),r5={desk:[[2.4,6],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[2.4,4],[3.6,4],[5.2,3],[7.5,3],[10.5,2],[15,2]]},Zm={desk:1800,phone:1e3},a5=e=>r5[e].map(([t,n],o,r)=>{let a=o?r[o-1][0]:0;return{to:t,pairs:n,from:a,blades:Math.ceil(Zm[e]*n5(a))}});function ep(e,t,n,o=320){let r=new Uint16Array(o*o*2),a=Hs.toHalfFloat;for(let l=0,h=0;l<o;l++)for(let u=0;u<o;u++){let A=e.x+(u+.5)/o*e.z,i=e.y+(l+.5)/o*e.w,s=t(A,i);r[h++]=a(s),r[h++]=a(s>.02?Math.max(-.5,Math.min(1,n(A,i))):-.5)}let c=new Jo(r,o,o,Sn,zo);return c.magFilter=c.minFilter=$t,c.generateMipmaps=!1,c.needsUpdate=!0,c.name="turf-map",c}var s5=`
uniform float uMost, uReach, uPx;
uniform sampler2D uGrassTex; uniform vec2 uGrassMin, uGrassSize; uniform float uGrassLean, uGrassFlut, uWt, uWindMean; uniform vec3 uGustDir, uTurfSun;
uniform mat4 uShMatrix; attribute vec4 aSquare; varying vec3 vC; varying float vAcross;
uvec3 stir(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; return v; }
vec3 lots(ivec3 p){ return vec3(stir(uvec3(p+ivec3(40000))))*(1./4294967295.); }
void main(){
  float t=position.x, side=position.y; int n=gl_InstanceID%int(aSquare.w); float rank=(float(n)+.5)/uMost;
  gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); vAcross=side;

  vec2 root=aSquare.xy+${Ut.toFixed(1)}*fract(aSquare.z+(float(n)+1.)*vec2(.7548776662,.5698402910));
  vec3 h=lots(ivec3(n,ivec2(aSquare.xy)));
  ivec2 cell=ivec2(floor(root/.21)); vec3 tuft=lots(ivec3(cell,7)); vec2 from=root-(vec2(cell)+.25+.5*tuft.xy)*.21;
  root-=from*(.50-.25*h.x);
  vec2 off=root-cameraPosition.xz; vec4 soil=texture2D(uTurf,(root-uGroundBox.xy)/uGroundBox.zw);
  float d=length(vec3(off,cameraPosition.y-soil.r)), share=pow(${s0.toFixed(1)}/max(d,${s0.toFixed(1)}),1.45);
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
  c*=mix(vec3(1.),mix(vec3(.20,.30,.33),vec3(1.60,1.50,1.10),deep),mix(.45,1.,thick)); c+=vec3(.100,.085,.016)*t*t*(.5+.5*h.y); c=mix(c,vec3(.56,.375,.165),.80*bare);
  vec3 sun=normalize(uTurfSun); float through=max(0.,dot(normalize(at-cameraPosition),sun));
  c*=1.+vec3(.62,.56,.06)*through*through*through*t;
  c*=1.+.16*t*dot(way,normalize(sun.xz)); c*=1.+gust*vec3(.62,.52,.30)*(.2+.8*t);
  vec4 s=uShMatrix*vec4(at,1.); float lit=pointShade(s.xyz/s.w);
  vC=c*sceneTurfLight(lit)*sceneTurfTint(lit);
}
`,i5=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.+.085*vAcross),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function c5(e,t,n,o,r,a){let c=n.at(-1).to,l=Math.floor((e.x-c)/Ut),h=Math.floor((e.x+c)/Ut),u=Math.floor((e.z-c)/Ut),A=Math.floor((e.z+c)/Ut),i=[];for(let s=l;s<=h;s++)for(let m=u;m<=A;m++){let d=s*Ut,g=m*Ut,p=o(d,g),I=r(d,g);if(I<p)continue;let w=Math.max(d-e.x,0,e.x-d-Ut),x=Math.max(g-e.z,0,e.z-g-Ut),b=Math.max(p-e.y,0,e.y-I),E=Math.hypot(w,b,x);E>=c||t&&!t.every(({normal:v,constant:f})=>v.x*(d+(v.x>0?Ut+.2:-.2))+v.y*(v.y>0?I+.35:p)+v.z*(g+(v.z>0?Ut+.2:-.2))+f>0)||i.push({x:d,z:g,d:E,level:n.findIndex(v=>E<v.to)})}i.sort((s,m)=>s.d-m.d);for(let s of i)a(s);return i.length}function tp(e,t,n,o){t.uTurf.value=n;let r=a5(e),a=new Wt,c=new Ye,l=new lo,h=new Ce;a.name="fine_turf";let u=new gt({side:ot,defines:{SHADE_AT_POINTS:1},vertexShader:Rr+ar+a0()+ci+wh+s5,fragmentShader:i5,uniforms:{...t,uMost:{value:Zm[e]},uReach:{value:r.at(-1).to},uPx:{value:.001}}});u.name="fine turf";let A=n.image.width,i=Hs.fromHalfFloat,s=new Map,m=(E,v)=>Math.round(E/Ut)*4096+Math.round(v/Ut);{let E=n.image.data;for(let v=0;v<A;v++)for(let f=0;f<A;f++){let y=(v*A+f)*2,B=i(E[y]);if(i(E[y+1])<=0||B<.05)continue;let C=o.x+(f+.5)/A*o.z,S=o.y+(v+.5)/A*o.w,Q=m(Math.floor(C/Ut)*Ut,Math.floor(S/Ut)*Ut),R=s.get(Q);R?(R[0]=Math.min(R[0],B),R[1]=Math.max(R[1],B)):s.set(Q,[B,B])}}let d=(E,v)=>s.get(m(E,v))?.[0]??1,g=(E,v)=>s.get(m(E,v))?.[1]??0,p=r.map(E=>{let v=new Ta,f=[],y=[],B=Math.ceil(Math.PI*((E.to/Ut+1.5)**2-Math.max(0,E.from/Ut-1)**2));for(let Q=0;Q<E.pairs;Q++){let R=Q/(E.pairs-1);f.push(R,-1,0,R,1,0),Q&&(y.push(Q*2-2,Q*2-1,Q*2),Q<E.pairs-1&&y.push(Q*2-1,Q*2+1,Q*2))}v.setAttribute("position",new Pe(f,3)),v.setIndex(y);let C=new YA(new Float32Array(B*4),4,!1,E.blades);C.setUsage(Sa),v.setAttribute("aSquare",C),v.instanceCount=0;let S=new Ee(v,u);return S.name="fine_turf",S.frustumCulled=S.castShadow=S.matrixAutoUpdate=!1,S.raycast=()=>{},S.renderOrder=-1,S.layers.set(Xr),a.add(S),{m:S,g:v,squares:C,most:B,count:0,blades:E.blades}}),I=()=>{for(let E of p)E.m.visible=E.count>0,E.g.instanceCount=E.count*E.blades,E.count&&(E.squares.clearUpdateRanges(),E.squares.addUpdateRange(0,E.count*4),E.squares.needsUpdate=!0)},w=new Map,x=(E,v)=>{let f=m(E,v),y=w.get(f);return y||w.set(f,y=new lt(new X(E-.15,d(E,v)-.05,v-.15),new X(E+Ut+.15,g(E,v)+.5,v+Ut+.15))),y},b={group:a,levels:r,material:u,on:!0,squares:0,update(E,v){if(a.visible=b.on&&E.position.y<24,!!a.visible){E.layers.enable(Xr),E.updateMatrixWorld(),l.setFromProjectionMatrix(c.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse)),v.getDrawingBufferSize(h),u.uniforms.uPx.value=2/(E.projectionMatrix.elements[5]*h.y);for(let f of p)f.count=0;b.squares=c5(E.position,l.planes,r,d,g,({x:f,z:y,level:B})=>{let C=p[B];if(C.count>=C.most)return;let S=Math.sin(f*12.9898+y*78.233)*43758.5453;C.squares.array.set([f,y,S-Math.floor(S),C.blades],C.count++*4)}),I()}},cut(E){if(!(!E||!a.visible)){b.squares=0;for(let v of p){let f=v.squares.array,y=0;for(let B=0;B<v.count;B++){let C=B*4;E.hides(x(f[C],f[C+1]))||(y!==B&&f.copyWithin(y*4,C,C+4),y++)}v.count=y,b.squares+=y}I()}}};return b}var l5=2.823529411764706,f5=2,A5=130,df=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function op(e,t,n=0,o=65536){let{nb:r,cnt:a,pat:c,root:l,phase:h,pos:u,hf:A,col:i}=e,s=new Uint32Array(r+1),m=new Map,d=new Map;for(let E=0;E<r;E++)s[E+1]=s[E]+a[E];let g=E=>c[E]*16+a[E],p=(E,v)=>(E+512)*1024+v+512,I=E=>[l[E*3]*1,l[E*3+2]*.68];for(let E=0;E<r;E++)if(h[E]<t){let[v,f]=I(E),y=p(Math.floor(v/256),Math.floor(f/256)),B=m.get(y);B||m.set(y,B=[]),B.push(E),B=d.get(g(E)),B||d.set(g(E),B=[]),B.push(E)}let w=new Float32Array(r);for(let E=0;E<r;E++)if(h[E]<t){let v=255;for(let f=s[E];f<s[E+1];f++)v=Math.min(v,A[f*4]);w[E]=v*l5}let x=(E,v,f)=>{let y=l[E*3+1]*.033,B=Math.floor(v/256),C=Math.floor(f/256),S=0,Q=0;for(let R=B-1;R<=B+1;R++)for(let z=C-1;z<=C+1;z++)for(let M of m.get(p(R,z))||[]){if(w[M]>600)continue;let k=l[M*3]*1-v,D=l[M*3+2]*.68-f,T=1/(k*k+D*D+900);S+=T*(l[M*3+1]*.033-w[M]),Q+=T}return Q?y-S/Q:0},b=0;for(let E=0;E<r;E++){if(h[E]<t||h[E]>=o)continue;let[v,f]=I(E),y=df(n+E),B=df(n+E+1540483477),C=y*6.283185307179586,S=380+380*B,Q=v+S*Math.cos(C),R=f+S*Math.sin(C),z=g(E),M=-1,k=1/0,D=Math.floor(Q/256),T=Math.floor(R/256),H=x(E,v,f);if(H>A5)continue;for(let O=0;O<=3&&(O-1)*256<k;O++)for(let V=D-O;V<=D+O;V++)for(let U=T-O;U<=T+O;U++)if(Math.max(Math.abs(V-D),Math.abs(U-T))===O)for(let q of m.get(p(V,U))||[]){if(g(q)!==z)continue;let W=Math.hypot(l[q*3]*1-Q,l[q*3+2]*.68-R)+f5*Math.abs(w[q]-H);W<k&&(k=W,M=q)}if(M<0){let O=d.get(z);if(!O)continue;M=O[Math.floor(B*O.length)]}let L=(df(n+E+461845907)-.5)*.9,_=Math.cos(L),F=Math.sin(L),P=s[E]*4,N=s[M]*4,G=a[E]*4;for(let O=0;O<G;O+=4){let V=u[N+O],U=u[N+O+2];u[P+O]=Math.round(_*V+F*U),u[P+O+1]=u[N+O+1],u[P+O+2]=Math.round(_*U-F*V),A[P+O]=A[N+O],i[P+O]=i[N+O],i[P+O+1]=i[N+O+1],i[P+O+2]=i[N+O+2]}b++}return b}var gf="ISOLA_meadow_codec",u5=843271497,mf=11,i0=1<<mf,np=1<<23,c0=64,pf=c0+88,d5=0,h5=1,m5=11,p5=12,g5=13,v5=14,x5=24,ip=32,cp=ip+128,lp=cp+64,fp=lp+48,rp=fp+8;var ap=e=>e>>>1^-(e&1),y5=255/720,Ap=8192,vf=32768,w5=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function l0(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function A0(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function f0(e,t,n,o,r){let a=A0(e,t,n,r),c=n-.5-a*o,l=n+.5-a*o,h=c>e[t]?c:e[t],u=l<e[t+1]?l:e[t+1];return h<u?(e[t]=h,e[t+1]=u,!0):(e[t]=c,e[t+1]=l,!1)}var E5=(e,t)=>e>>t&1&&e>>t+1===0;function hf(e,t,n,o,r,a,c){let l=new Float64Array(2),h=!1;for(let u=0;u<n;u++){if(E5(c,u))continue;if(!h){l0(l,0,e[(t+u)*4+o]),h=!0;continue}let A=e[(t+u)*4+o],i=A0(l,0,A,a),s=Math.round(i*r+l[0]),m=Math.round(i*r+l[1]);if(A!==s&&(A!==m||m===s)||!f0(l,0,A,r,a))return 0}return 1}function b5(e,t,n){let o=255;for(let a=0;a<n;a++)e[(t+a)*4]<o&&(o=e[(t+a)*4]);let r=0;for(let a=0;a<n;a++)e[(t+a)*4]===o&&(r|=1<<a);return r}function B5(e,t,n,o){let{nb:r,cnt:a,pat:c,root:l}=n,h=0,u=0,A=0;for(let s=0;s<r;s++){let m=a[s]=e.res(d5,8,a[s]);c[s]=e.res(h5+(m<9?m:9),0,c[s]),h=l[s*3]=e.res(m5,h,l[s*3]),u=l[s*3+1]=e.res(p5,u,l[s*3+1]),A=l[s*3+2]=e.res(g5,A,l[s*3+2])}let i=new Uint32Array(r+1);for(let s=0;s<r;s++)i[s+1]=i[s]+a[s];sp(e,n,o,i,!0),t&&sp(t,n,o,i,!1)}function sp(e,t,n,o,r){let{nb:a,cnt:c,pat:l,phase:h,pos:u,hf:A,col:i}=t,s=e.enc,m=n.w,d=n.cw,g=n.cs,p=[n.step[0],n.step[2],n.step[1]],I=p.map(C=>1/C),w=new Float64Array(24),x=new Float64Array(32),b=new Float64Array(6),E=new Float64Array(3),v=[];for(let C of Object.keys(m)){let S=new Float64Array(256);m[C].forEach((Q,R)=>{Q&&Q.forEach((z,M)=>z.forEach((k,D)=>{S[(R*4+M)*8+D]=k}))}),v[C]=S}let f=128,y=128,B=128;for(let C=0;C<a;C++){if(h[C]<Ap!==r)continue;let S=o[C],Q=c[C],R=l[C],z=R===0&&Q===8?0:1,M=v[R],k=d[R],D=e.res(v5+(Q<9?Q:9),3,s?b5(A,S,Q):0),T=e.res(x5+z,5,s?hf(u,S,Q,0,p[0],I[0],D)|hf(u,S,Q,1,p[1],I[1],D)<<1|hf(u,S,Q,2,p[2],I[2],D)<<2:0),H=0,L=0,_=0,F=!1;for(let G=0;G<Q;G++){let O=(S+G)*4,V=D>>G&1,U=V&&D>>G+1===0,q=ip+(z*8+(G<7?G:7))*8;if(U)u[O]=e.res(q+6,-H,u[O]),u[O+2]=e.res(q+6,-_,u[O+2]),u[O+1]=e.res(q+6,-L,u[O+1]);else{if(G===0)E[0]=0,E[1]=0,E[2]=0;else if(M){let oe=w[0],ae=w[1],$=w[2],ee=G*32;for(let Z=1;Z<G;Z++){let ie=x[Z*4],ce=x[Z*4+1],re=x[Z*4+2],ge=M[ee+Z-1],Ae=M[ee+8+Z-1];oe+=ge*ie-Ae*re,$+=ge*re+Ae*ie,ae+=M[ee+16+Z-1]*ce+M[ee+24+Z-1]*x[Z*4+3]}E[0]=oe,E[1]=ae,E[2]=$}else E[0]=w[(G-1)*3],E[1]=w[(G-1)*3+1],E[2]=w[(G-1)*3+2];for(let oe=0;oe<3;oe++){let ae=O+oe;if(F&&T>>oe&1){let $=p[oe],ee=e.res(q+3+oe,A0(b,oe*2,E[oe],I[oe]),s?A0(b,oe*2,u[ae],I[oe]):0),Z=ee*$+b[oe*2],ie=ee*$+b[oe*2+1],ce=Math.round(Z),re=Math.round(ie);if(ce===re)u[ae]=ce;else{let ge=(ce+.5-Z)/(ie-Z),Ae=ge<0?0:ge>=1?7:Math.floor(ge*8);u[ae]=ce+e.res(fp+Ae,0,u[ae]-ce)}}else u[ae]=e.res(q+oe,Math.round(E[oe]),u[ae])}}let W=u[O],Y=u[O+1],te=u[O+2];if(w[G*3]=W,w[G*3+1]=Y,w[G*3+2]=te,G){let oe=W-w[0],ae=te-w[2];x[G*4]=oe,x[G*4+1]=Y-w[1],x[G*4+2]=ae,x[G*4+3]=Math.sqrt(oe*oe+ae*ae)}V&&(H+=W,L+=Y,_+=te),!U&&(F?(T&1&&f0(b,0,W,p[0],I[0]),T&2&&f0(b,2,Y,p[1],I[1]),T&4&&f0(b,4,te,p[2],I[2])):(l0(b,0,W),l0(b,2,Y),l0(b,4,te),F=!0))}let P=-1;for(let G=0;G<Q;G++){let O=(S+G)*4,V=D>>G&1,U=cp+(z*8+(G<7?G:7))*4,q;if(V&&P>=0)q=e.res(U,P,A[O]);else{let W=-1,Y=-1;for(let oe=G-1;oe>=0;oe--){let ae=A[(S+oe)*4];if(ae>0&&ae<255){W=oe;break}Y<0&&(Y=oe)}let te=W>=0?1:2;if(W<0&&(W=Y),W>=0){let oe=Math.round(A[(S+W)*4]+y5*(w[G*3+1]-w[W*3+1]));oe=oe<0?0:oe>255?255:oe,q=e.res(U+te,oe,A[O])}else q=e.res(U+3,0,A[O])}A[O]=q,V&&P<0&&(P=q)}let N=S*4;for(let G=0;G<Q;G++){let O=(S+G)*4,V=z*8+(G<7?G:7),U=lp+V*3,q=k&&k[G],W,Y,te;if(G===0)W=y,Y=f,te=B;else if(q){let ie=i[N],ce=i[N+1],re=i[N+2],ge=q[0],Ae=q[1],be=q[2];Y=ie+ge[G-1],W=ce+Ae[G-1],te=re+be[G-1];for(let ye=1;ye<G;ye++){let we=N+ye*4;Y+=ge[ye-1]*(i[we]-ie),W+=Ae[ye-1]*(i[we+1]-ce),te+=be[ye-1]*(i[we+2]-re)}}else Y=i[O-4],W=i[O-3],te=i[O-2];let oe=e.res(U+1,Math.round(W),i[O+1]),ae=oe-W,$=g[V],ee=e.res(U,Math.round(Y+$[0]*ae),i[O]),Z=e.res(U+2,Math.round(te+$[1]*ae),i[O+2]);i[O]=ee,i[O+1]=oe,i[O+2]=Z,G===0&&(f=ee,y=oe,B=Z)}}}function up(e){let t=0,n=()=>{let c=0,l=0,h;do h=e[t++],c+=(h&127)*2**l,l+=7;while(h&128);return c},o=new Uint32Array(rp*pf),r=new Uint8Array(rp*i0),a=n();for(let c=0;c<a;c++){let l=n(),h=n(),u=0,A=0;for(let i=0;i<h;i++){u+=n();let s=n();o[l*pf+u]=s|A<<16,r.fill(u,l*i0+A,l*i0+A+s),A+=s}}return{fc:o,lut:r}}var u0=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,r=o&i0-1,a=this.lut[t<<mf|r],c=this.fc[t*pf+a];if(o=(c&65535)*(o>>>mf)+r-(c>>>16),o<np){let u=this.buf;do o=(o<<8|u[this.p++])>>>0;while(o<np)}if(this.x=o,a<c0)return n+ap(a);let l=a-c0,h=l>>2;return n+ap(((4|l&3)<<h|this.raw(h))+c0-4)}};function dp(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==u5)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return r.body=8+o,r}function I5(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function hp(e,t,n,o,r,a=!1){let c=I5(n.nb,n.nv);for(let l=0;l<n.nb;l++)c.phase[l]=w5(n.b0+l);return B5(new u0(e,o.rans,o.bits),r?new u0(e,r.rans,r.bits):null,c,t),a&&!r&&op(c,Ap,n.b0,a===!0?65536:a),C5(c)}var mp={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function C5(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),r=new Uint8Array(t*4),a=new Uint8Array(t*4);for(let c=0;c<t;c++)n[c*4]=e.root[c*3],n[c*4+1]=e.root[c*3+1],n[c*4+2]=e.root[c*3+2],o[c*2]=e.phase[c],r[c*4]=e.cnt[c],a[c*4]=e.pat[c];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:r.buffer,pattern:a.buffer}}function xf(e,t,n,o){let r=t instanceof Uint8Array?t:new Uint8Array(t),a=e.body+e.tablesLength+o.a,c={rans:r.subarray(a,a+o.aRans),bits:r.subarray(a+o.aRans,a+o.aRans+o.aBits)},l=null;if(n){let h=n instanceof Uint8Array?n:new Uint8Array(n);l={rans:h.subarray(o.b,o.b+o.bRans),bits:h.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a:c,b:l}}function yf(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}function S5(e){let t={},n=[];for(let[o,[r,a,c]]of Object.entries(mp)){let l=r*a,h=c==="b",u=new Uint8Array((h?e.nb:e.nv)*l);n.push({name:o,dst:u,stride:l,blade:h}),t[o]=u.buffer}return{views:t,put(o,r){let a=e.segments[o];for(let{name:c,dst:l,stride:h,blade:u}of n)l.set(new Uint8Array(r[c]),(u?a.b0:a.v0)*h)}}}var pp=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function M5(e,t,{workerUrl:n,workers:o=4,twins:r=!1}={}){let a=dp(e),c=a.segments,l=Math.min(c.length,o),h=S5(a),u=async()=>{let i=up(yf(a,e));for(let[s,m]of c.entries()){await new Promise(p=>setTimeout(p,0));let{a:d,b:g}=xf(a,e,t,m);h.put(s,hp(i,a.params,m,d,g,r))}return{header:a,views:h.views}};if(!n||l<1||typeof Worker>"u")return u();let A=[];try{await new Promise((i,s)=>{let m=0,d=0,g=p=>{if(m>=c.length)return;let I=m++,{a:w,b:x}=xf(a,e,t,c[I]),b={i:I,seg:c[I],params:a.params,twins:r,a:pp(w),b:pp(x)};p.tables||(b.tables=yf(a,e).slice(),p.tables=!0),p.postMessage(b,[b.a.rans.buffer,b.a.bits.buffer,...b.b?[b.b.rans.buffer,b.b.bits.buffer]:[],...b.tables?[b.tables.buffer]:[]])};for(let p=0;p<l;p++){let I=new Worker(n,{type:"module"});I.onmessage=({data:w})=>{if(w.error){s(new Error("meadow worker: "+w.error));return}try{h.put(w.i,w.views)}catch(x){s(x);return}++d===c.length?i():g(I)},I.onerror=w=>s(w.error||new Error("meadow worker: "+(w.message||"failed to start"))),A.push(I),g(I)}})}catch(i){return console.warn("meadow: decoding on the main thread ("+i.message+")"),u()}finally{for(let i of A)i.terminate()}return{header:a,views:h.views}}var d0=class{constructor(t,n){this.name=gf,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[gf];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let r=performance.now();return M5(o,this.opts.rest,this.opts).then(a=>(this.ms=performance.now()-r,a))})),this.decoded.then(o=>o.views[n.stream])):null}};async function gp(e,t,n,o){let r=new Uint32Array(e.count+1),a=new Uint16Array(e.count),c=0;for(let l=0;l<e.count;l++){l&&!(l&16383)&&await o();let h=e.getX(l);r[l+1]=r[l]+h,a[l]=Math.round(t.getX(l)*65535),(!n||a[l]<32768||a[l]===65535)&&(c+=h)}return{fileStart:r,bph:a,capacity:c}}async function vp(e,t,n,o,r=!1){let a=e.position,c=e.color,l=e._height4;if(Object.keys(e).length!==3||!a?.normalized||!c?.normalized||!l?.normalized||a.itemSize!==3||c.itemSize!==3||l.itemSize!==4||a.data?.stride!==4||c.data?.stride!==4||a.offset||c.offset||l.isInterleavedBufferAttribute||a.count!==c.count||a.count!==l.count||!(a.array instanceof Int16Array&&c.array instanceof Uint8Array&&l.array instanceof Uint8Array))return null;let h=a.array,u=c.array,A=l.array,i=t.length-1,s=t[i],m=r||s===a.count,d=m?h:new Int16Array(3*s),g=m?u:new Uint8Array(4*s);function p(I,w){let x=3*t[I],b=4*t[I];for(let E=I;E<w;E++){let v=4*t[E+1];for(let f=4*n[E];b<v;f+=4)d[x++]=h[f],d[x++]=h[f+1],d[x++]=h[f+2],g[b++]=u[f],g[b++]=u[f+1],g[b++]=u[f+2],g[b++]=A[f]}}for(let I=0;I<i;I+=8192)I&&await o(),p(I,Math.min(I+8192,i));return{position:new Be(d.subarray(0,3*s),3,!0),paint(I,w,x){let b=new KA(g.subarray(4*w,4*x),4);I.setAttribute("color",new Vn(b,3,0,!0)),I.setAttribute("_height4",new Vn(b,1,3,!0))}}}var Q5=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:o,msg:r,transfer:a}=this.queue.shift();this.workersResolve[e]=o,this.workers[e].postMessage(r,a)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let o=this._getIdleWorker();o!==-1?(this._initWorker(o),this.workerStatus|=1<<o,this.workersResolve[o]=n,this.workers[o].postMessage(e,t)):this.queue.push({resolve:n,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},R5=0,xp=2,k5=1,yp=2,T5=0,D5=1,z5=10,_5=0,bp=9,Bp=15,Ip=16,Cp=22,Sp=37,Mp=43,Qp=76,Rp=83,kp=97,Tp=100,Dp=103,zp=109,_p=165,Lp=166,L5=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},yi=class{constructor(e,t,n,o){this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=o,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,o=0;for(;this._dataView.getUint8(this._offset)!==t&&o<e;)o++,this._offset++;return o<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,o)}},cb=new Uint8Array([0]),Bo=[171,75,84,88,32,50,48,187,13,10,26,10];function wp(e){return typeof TextDecoder<"u"?new TextDecoder().decode(e):Buffer.from(e).toString("utf8")}function F5(e){let t=new Uint8Array(e.buffer,e.byteOffset,Bo.length);if(t[0]!==Bo[0]||t[1]!==Bo[1]||t[2]!==Bo[2]||t[3]!==Bo[3]||t[4]!==Bo[4]||t[5]!==Bo[5]||t[6]!==Bo[6]||t[7]!==Bo[7]||t[8]!==Bo[8]||t[9]!==Bo[9]||t[10]!==Bo[10]||t[11]!==Bo[11])throw new Error("Missing KTX 2.0 identifier.");let n=new L5,o=17*Uint32Array.BYTES_PER_ELEMENT,r=new yi(e,Bo.length,o,!0);n.vkFormat=r._nextUint32(),n.typeSize=r._nextUint32(),n.pixelWidth=r._nextUint32(),n.pixelHeight=r._nextUint32(),n.pixelDepth=r._nextUint32(),n.layerCount=r._nextUint32(),n.faceCount=r._nextUint32();let a=r._nextUint32();n.supercompressionScheme=r._nextUint32();let c=r._nextUint32(),l=r._nextUint32(),h=r._nextUint32(),u=r._nextUint32(),A=r._nextUint64(),i=r._nextUint64(),s=new yi(e,Bo.length+o,3*a*8,!0);for(let D=0;D<a;D++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+s._nextUint64(),s._nextUint64()),uncompressedByteLength:s._nextUint64()});let m=new yi(e,c,l,!0),d={vendorId:m._skip(4)._nextUint16(),descriptorType:m._nextUint16(),versionNumber:m._nextUint16(),descriptorBlockSize:m._nextUint16(),colorModel:m._nextUint8(),colorPrimaries:m._nextUint8(),transferFunction:m._nextUint8(),flags:m._nextUint8(),texelBlockDimension:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],bytesPlane:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],samples:[]},g=(d.descriptorBlockSize/4-6)/4;for(let D=0;D<g;D++){let T={bitOffset:m._nextUint16(),bitLength:m._nextUint8(),channelType:m._nextUint8(),samplePosition:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&T.channelType?(T.sampleLower=m._nextInt32(),T.sampleUpper=m._nextInt32()):(T.sampleLower=m._nextUint32(),T.sampleUpper=m._nextUint32()),d.samples[D]=T}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(d);let p=new yi(e,h,u,!0);for(;p._offset<u;){let D=p._nextUint32(),T=p._scan(D),H=wp(T),L=p._scan(D-T.byteLength);n.keyValue[H]=H.match(/^ktx/i)?wp(L):L,p._offset%4&&p._skip(4-p._offset%4)}if(i<=0)return n;let I=new yi(e,A,i,!0),w=I._nextUint16(),x=I._nextUint16(),b=I._nextUint32(),E=I._nextUint32(),v=I._nextUint32(),f=I._nextUint32(),y=[];for(let D=0;D<a;D++)y.push({imageFlags:I._nextUint32(),rgbSliceByteOffset:I._nextUint32(),rgbSliceByteLength:I._nextUint32(),alphaSliceByteOffset:I._nextUint32(),alphaSliceByteLength:I._nextUint32()});let B=A+I._offset,C=B+b,S=C+E,Q=S+v,R=new Uint8Array(e.buffer,e.byteOffset+B,b),z=new Uint8Array(e.buffer,e.byteOffset+C,E),M=new Uint8Array(e.buffer,e.byteOffset+S,v),k=new Uint8Array(e.buffer,e.byteOffset+Q,f);return n.globalData={endpointCount:w,selectorCount:x,imageDescs:y,endpointsData:R,selectorsData:z,tablesData:M,extendedData:k},n}var wf,ur,Mf,Ef={env:{emscripten_notify_memory_growth:function(e){Mf=new Uint8Array(ur.exports.memory.buffer)}}},H5=class{init(){return wf||(wf=typeof fetch<"u"?fetch("data:application/wasm;base64,"+Ep).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,Ef)).then(this._init):WebAssembly.instantiate(Buffer.from(Ep,"base64"),Ef).then(this._init),wf)}_init(e){ur=e.instance,Ef.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!ur)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,o=ur.exports.malloc(n);Mf.set(e,o),t=t||Number(ur.exports.ZSTD_findDecompressedSize(o,n));let r=ur.exports.malloc(t),a=ur.exports.ZSTD_decompress(r,t,o,n),c=Mf.slice(r,r+a);return ur.exports.free(o),ur.exports.free(r),c}},Ep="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",bf=new WeakMap,Bf=0,If,Aa=class wi extends t1{constructor(t){super(t),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Q5,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return this.workerConfig={astcSupported:await t.hasFeatureAsync("texture-compression-astc"),etc1Supported:await t.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await t.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await t.hasFeatureAsync("texture-compression-bc"),bptcSupported:await t.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await t.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-bc"),bptcSupported:t.hasFeature("texture-compression-bptc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let t=new Ki(this.manager);t.setPath(this.transcoderPath),t.setWithCredentials(this.withCredentials);let n=t.loadAsync("basis_transcoder.js"),o=new Ki(this.manager);o.setPath(this.transcoderPath),o.setResponseType("arraybuffer"),o.setWithCredentials(this.withCredentials);let r=o.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([n,r]).then(([a,c])=>{let l=wi.BasisWorker.toString(),h=["/* constants */","let _EngineFormat = "+JSON.stringify(wi.EngineFormat),"let _TranscoderFormat = "+JSON.stringify(wi.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(wi.BasisFormat),"/* basis_transcoder.js */",a,"/* worker */",l.substring(l.indexOf("{")+1,l.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([h])),this.transcoderBinary=c,this.workerPool.setWorkerCreator(()=>{let u=new Worker(this.workerSourceURL),A=this.transcoderBinary.slice(0);return u.postMessage({type:"init",config:this.workerConfig,transcoderBinary:A},[A]),u})}),Bf>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Bf++}return this.transcoderPending}load(t,n,o,r){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let a=new Ki(this.manager);a.setResponseType("arraybuffer"),a.setWithCredentials(this.withCredentials),a.load(t,c=>{if(bf.has(c))return bf.get(c).promise.then(n).catch(r);this._createTexture(c).then(l=>n?n(l):null).catch(r)},o,r)}_createTextureFrom(t,n){let{faces:o,width:r,height:a,format:c,type:l,error:h,dfdFlags:u}=t;if(l==="error")return Promise.reject(h);let A;if(n.faceCount===6)A=new ZA(o,c,po);else{let i=o[0].mipmaps;A=n.layerCount>1?new $A(i,r,a,n.layerCount,c,po):new j0(i,r,a,c,po)}return A.minFilter=o[0].mipmaps.length===1?$t:Pi,A.magFilter=$t,A.generateMipmaps=!1,A.needsUpdate=!0,A.colorSpace=Fp(n),A.premultiplyAlpha=!!(u&k5),A}async _createTexture(t,n={}){let o=F5(new Uint8Array(t));if(o.vkFormat!==_5)return P5(o);let r=n,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:r},[t])).then(c=>this._createTextureFrom(c.data,o));return bf.set(t,{promise:a}),a}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Bf--,this}};Aa.BasisFormat={ETC1S:0,UASTC_4x4:1};Aa.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16};Aa.EngineFormat={RGBAFormat:_o,RGBA_ASTC_4x4_Format:zA,RGBA_BPTC_Format:_A,RGBA_ETC2_EAC_Format:DA,RGBA_PVRTC_4BPPV1_Format:RA,RGBA_S3TC_DXT5_Format:MA,RGB_ETC1_Format:kA,RGB_ETC2_Format:TA,RGB_PVRTC_4BPPV1_Format:QA,RGBA_S3TC_DXT1_Format:SA};Aa.BasisWorker=function(){let e,t,n,o=_EngineFormat,r=_TranscoderFormat,a=_BasisFormat;self.addEventListener("message",function(d){let g=d.data;switch(g.type){case"init":e=g.config,c(g.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:p,buffers:I,width:w,height:x,hasAlpha:b,format:E,dfdFlags:v}=l(g.buffer);self.postMessage({type:"transcode",id:g.id,faces:p,width:w,height:x,hasAlpha:b,format:E,dfdFlags:v},I)}catch(p){console.error(p),self.postMessage({type:"error",id:g.id,error:p.message})}});break}});function c(d){t=new Promise(g=>{n={wasmBinary:d,onRuntimeInitialized:g},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function l(d){let g=new n.KTX2File(new Uint8Array(d));function p(){g.close(),g.delete()}if(!g.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let I=g.isUASTC()?a.UASTC_4x4:a.ETC1S,w=g.getWidth(),x=g.getHeight(),b=g.getLayers()||1,E=g.getLevels(),v=g.getFaces(),f=g.getHasAlpha(),y=g.getDFDFlags(),{transcoderFormat:B,engineFormat:C}=i(I,w,x,f);if(!w||!x||!E)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!g.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");let S=[],Q=[];for(let R=0;R<v;R++){let z=[];for(let M=0;M<E;M++){let k=[],D,T;for(let L=0;L<b;L++){let _=g.getImageLevelInfo(M,L,R);R===0&&M===0&&L===0&&(_.origWidth%4!==0||_.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),E>1?(D=_.origWidth,T=_.origHeight):(D=_.width,T=_.height);let F=new Uint8Array(g.getImageTranscodedSizeInBytes(M,L,0,B));if(!g.transcodeImage(F,M,L,R,B,0,-1,-1))throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");k.push(F)}let H=m(k);z.push({data:H,width:D,height:T}),Q.push(H.buffer)}S.push({mipmaps:z,width:w,height:x,format:C})}return p(),{faces:S,buffers:Q,width:w,height:x,hasAlpha:f,format:C,dfdFlags:y}}let h=[{if:"astcSupported",basisFormat:[a.UASTC_4x4],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[o.RGBA_ASTC_4x4_Format,o.RGBA_ASTC_4x4_Format],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[o.RGBA_BPTC_Format,o.RGBA_BPTC_Format],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.BC1,r.BC3],engineFormat:[o.RGBA_S3TC_DXT1_Format,o.RGBA_S3TC_DXT5_Format],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[o.RGB_ETC2_Format,o.RGBA_ETC2_EAC_Format],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.ETC1],engineFormat:[o.RGB_ETC1_Format],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[o.RGB_PVRTC_4BPPV1_Format,o.RGBA_PVRTC_4BPPV1_Format],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0}],u=h.sort(function(d,g){return d.priorityETC1S-g.priorityETC1S}),A=h.sort(function(d,g){return d.priorityUASTC-g.priorityUASTC});function i(d,g,p,I){let w,x,b=d===a.ETC1S?u:A;for(let E=0;E<b.length;E++){let v=b[E];if(e[v.if]&&v.basisFormat.includes(d)&&!(I&&v.transcoderFormat.length<2)&&!(v.needsPowerOfTwo&&!(s(g)&&s(p))))return w=v.transcoderFormat[I?1:0],x=v.engineFormat[I?1:0],{transcoderFormat:w,engineFormat:x}}return console.warn("THREE.KTX2Loader: No suitable compressed texture format found. Decoding to RGBA32."),w=r.RGBA32,x=o.RGBAFormat,{transcoderFormat:w,engineFormat:x}}function s(d){return d<=2?!0:(d&d-1)===0&&d!==0}function m(d){if(d.length===1)return d[0];let g=0;for(let w=0;w<d.length;w++){let x=d[w];g+=x.byteLength}let p=new Uint8Array(g),I=0;for(let w=0;w<d.length;w++){let x=d[w];p.set(x,I),I+=x.byteLength}return p}};var N5=new Set([_o,Sn,Ca]),Cf={[zp]:_o,[kp]:_o,[Sp]:_o,[Mp]:_o,[Dp]:Sn,[Rp]:Sn,[Ip]:Sn,[Cp]:Sn,[Tp]:Ca,[Qp]:Ca,[Bp]:Ca,[bp]:Ca,[Lp]:V0,[_p]:V0},Sf={[zp]:qr,[kp]:zo,[Sp]:po,[Mp]:po,[Dp]:qr,[Rp]:zo,[Ip]:po,[Cp]:po,[Tp]:qr,[Qp]:zo,[Bp]:po,[bp]:po,[Lp]:po,[_p]:po};async function P5(e){let{vkFormat:t}=e;if(Cf[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let n;e.supercompressionScheme===xp&&(If||(If=new Promise(async a=>{let c=new H5;await c.init(),a(c)})),n=await If);let o=[];for(let a=0;a<e.levels.length;a++){let c=Math.max(1,e.pixelWidth>>a),l=Math.max(1,e.pixelHeight>>a),h=e.pixelDepth?Math.max(1,e.pixelDepth>>a):0,u=e.levels[a],A;if(e.supercompressionScheme===R5)A=u.levelData;else if(e.supercompressionScheme===xp)A=n.decode(u.levelData,u.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let i;Sf[t]===qr?i=new Float32Array(A.buffer,A.byteOffset,A.byteLength/Float32Array.BYTES_PER_ELEMENT):Sf[t]===zo?i=new Uint16Array(A.buffer,A.byteOffset,A.byteLength/Uint16Array.BYTES_PER_ELEMENT):i=A,o.push({data:i,width:c,height:l,depth:h})}let r;if(N5.has(Cf[t]))r=e.pixelDepth===0?new Jo(o[0].data,e.pixelWidth,e.pixelHeight):new PA(o[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");r=new j0(o,e.pixelWidth,e.pixelHeight)}return r.mipmaps=o,r.type=Sf[t],r.format=Cf[t],r.colorSpace=Fp(e),r.needsUpdate=!0,Promise.resolve(r)}function Fp(e){let t=e.dataFormatDescriptor[0];return t.colorPrimaries===D5?t.transferFunction===yp?go:LA:t.colorPrimaries===z5?t.transferFunction===yp?FA:HA:t.colorPrimaries===T5?K0:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),K0)}var zr=e=>+(e/1048576).toFixed(1),h0="isola-visit";function Hp(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function G5(e){let t=new Set,n=0,o={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let a=r.geometry,c=0;for(let h of Object.values(a.attributes)){let u=h.isInterleavedBufferAttribute?h.data:h;t.has(u)||(t.add(u),c+=(h.isInterleavedBufferAttribute?u.stride*u.count:h.count*h.itemSize)*Hp(h))}a.index&&!t.has(a.index)&&(t.add(a.index),c+=a.index.count*Hp(a.index)),n+=c;let l=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";o[l]=(o[l]||0)+c}),{bytes:n,by:o}}function W5(e,t=[]){let n=new Set,o=0,r=[],a=c=>{if(!c||!c.isTexture||c.isRenderTargetTexture||n.has(c)||!c.image)return;n.add(c);let l=c.image,h=l.width||0,u=l.height||0;if(!h||!u)return;let A=h*u*(c.isCompressedTexture?1:4)*(c.generateMipmaps||c.isCompressedTexture&&c.mipmaps&&c.mipmaps.length>1?4/3:1);o+=A,r.push({name:c.name||(l.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:h,h:u,mb:zr(A)})};e.traverse(c=>{let l=c.material?[].concat(c.material):[];for(let h of l){for(let u of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])a(h[u]);if(h.uniforms)for(let u of Object.values(h.uniforms))a(u&&u.value)}});for(let c of t)a(c);return r.sort((c,l)=>l.mb-c.mb),{bytes:o,list:r}}function Np(e){let{renderer:t,scene:n}=e,o=[],r=!1,a=null;try{let A=localStorage.getItem(h0);(A==="loading"||A==="ready")&&(a="died while "+A),localStorage.setItem(h0,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(h0,"left")}catch{}});let c=null,l=-1e9,h=(A=!0)=>{let i=performance.now();(A||!c||i-l>1e4)&&(c={geo:G5(n),tex:W5(n,e.extraTextures||[])},l=i);let{geo:s,tex:m}=c,d=(e.targets?e.targets():[]).map(v=>({...v,mb:zr(v.w*v.h*v.bpp)})),g=+d.reduce((v,f)=>v+f.mb,0).toFixed(1),p=o.slice().sort((v,f)=>v-f),I=p.length?{median:+p[p.length>>1].toFixed(1),p90:+p[Math.floor(p.length*.9)].toFixed(1),n:p.length}:null,w=performance.memory?zr(performance.memory.usedJSHeapSize):null,x=e.load?e.load():{},b=v=>x[v]===void 0?null:Math.round(x[v]-x.t0),E=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[E.width,E.height],css:[innerWidth,innerHeight],geometryMB:zr(s.bytes),geometryBy:Object.fromEntries(Object.entries(s.by).sort((v,f)=>f[1]-v[1]).slice(0,12).map(([v,f])=>[v,zr(f)])),texturesMB:zr(m.bytes),textures:m.list.slice(0,12),targetsMB:g,targets:d,totalMB:+(zr(s.bytes)+zr(m.bytes)+g+(w||0)).toFixed(0),heapMB:w,frame:I,programs:(t.info.programs||[]).length,load:{fetched:b("fetched"),parsed:b("parsed"),meadow:b("meadow"),visited:b("visited"),ready:b("ready"),meadowFetched:b("meadowFetched"),meadowReady:b("meadowReady")},ready:r,lastVisit:a}};window.STATS=()=>h(!0);let u=null;if(e.overlay){u=document.createElement("pre"),u.id="stats",u.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(u);let A=()=>{let i=h(!1),s=i.tier||{};u.textContent=[`${i.build}  ${s.memory?"phone tier":"desktop tier"}${s.touch?" touch":""}  dpr ${i.dpr}  ${i.canvas[0]}x${i.canvas[1]}`,`gpu  geo ${i.geometryMB} + tex ${i.texturesMB} + targets ${i.targetsMB}${i.heapMB!=null?" + heap "+i.heapMB:""} = ${i.totalMB} MB`,`frame ${i.frame?i.frame.median+" ms (p90 "+i.frame.p90+")":"-"}  programs ${i.programs}${s.applied&&s.applied.length?"  ladder "+JSON.stringify(s.applied):""}`,`load  fetch ${i.load.fetched}  parse ${i.load.parsed}  build ${i.load.visited}  ready ${i.load.ready} ms  meadow ${i.load.meadowReady} ms`,i.lastVisit?`last visit: ${i.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(A,1e3),setTimeout(A,100)}return{frame(A){A>0&&A<500&&(o.push(A),o.length>240&&o.shift())},ready(){r=!0;try{localStorage.setItem(h0,"ready")}catch{}},snapshot:h}}function Pp({camera:e,grid:t,eye:n=1.8,pad:o=1.3}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o};function a(m){let g=m.geometry.attributes.position;m.updateWorldMatrix(!0,!1);let p=new X,I=new lt().setFromObject(m),w={N:112,x0:I.min.x,z0:I.min.z,cw:(I.max.x-I.min.x)/112,ch:(I.max.z-I.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let x=0;x<g.count;x++){p.fromBufferAttribute(g,x).applyMatrix4(m.matrixWorld);let b=Math.min(111,Math.max(0,Math.floor((p.x-w.x0)/w.cw))),v=Math.min(111,Math.max(0,Math.floor((p.z-w.z0)/w.ch)))*112+b;p.y>w.h[v]&&(w.h[v]=p.y)}for(let x=0;x<6;x++){let b=w.h.slice();for(let E=0;E<112;E++)for(let v=0;v<112;v++){let f=E*112+v;if(b[f]>-1e8)continue;let y=-1e9;for(let[B,C]of[[1,0],[-1,0],[0,1],[0,-1]]){let S=v+B,Q=E+C;if(S<0||Q<0||S>=112||Q>=112)continue;let R=b[Q*112+S];R>y&&(y=R)}y>-1e8&&(w.h[f]=y)}}for(let x=0;x<12544;x++)w.h[x]<-1e8&&(w.h[x]=0);r.grid=w}function c(m,d){let g=r.grid;if(!g)return 0;let p=(m-g.x0)/g.cw-.5,I=(d-g.z0)/g.ch-.5;if(p<-1||I<-1||p>g.N||I>g.N)return 0;let w=Math.min(g.N-2,Math.max(0,Math.floor(p))),x=Math.min(g.N-2,Math.max(0,Math.floor(I))),b=Math.min(1,Math.max(0,p-w)),E=Math.min(1,Math.max(0,I-x)),v=g.h,f=g.N,y=v[x*f+w]*(1-b)+v[x*f+w+1]*b,B=v[(x+1)*f+w]*(1-b)+v[(x+1)*f+w+1]*b;return y*(1-E)+B*E}let l=new X,h=new X;function u(m,d,g){m.updateWorldMatrix(!0,!1),m.geometry.computeBoundingBox();let p=new X;m.matrixWorld.decompose(new X,new Zt,p);let I=m.geometry.boundingBox.clone();I.min.x-=d/p.x,I.max.x+=d/p.x,I.min.y-=d/p.y,I.max.y+=d/p.y,I.min.z-=d/p.z,I.max.z+=d/p.z,r.boxes.push({mat:m.matrixWorld.clone(),inv:m.matrixWorld.clone().invert(),bb:I,tag:g})}function A(m,d){m.updateWorldMatrix(!0,!1);let g=m.geometry.attributes.position,p=new X,I=[],w=0,x=0,b=-1e9;for(let R=0;R<g.count;R+=Math.max(1,Math.floor(g.count/2e3)))p.fromBufferAttribute(g,R).applyMatrix4(m.matrixWorld),I.push([p.x,p.z]),w+=p.x,x+=p.z,b=Math.max(b,p.y);w/=I.length,x/=I.length;let E=0,v=0,f=0;for(let[R,z]of I)E+=(R-w)**2,v+=(R-w)*(z-x),f+=(z-x)**2;let y=.5*Math.atan2(2*v,E-f),B=Math.cos(y),C=Math.sin(y),S=1e9,Q=-1e9;for(let[R,z]of I){let M=(R-w)*B+(z-x)*C;S=Math.min(S,M),Q=Math.max(Q,M)}r.lines.push({ax:w+B*S,az:x+C*S,bx:w+B*Q,bz:x+C*Q,r:d,top:b+d})}function i(m,d){let g=m.dot(d);g<0&&m.addScaledVector(d,-g)}function s(m){let d=e.position;for(let I of r.boxes){if(l.copy(d).applyMatrix4(I.inv),!I.bb.containsPoint(l))continue;let w=[l.x-I.bb.min.x,I.bb.max.x-l.x,1/0,I.bb.max.y-l.y,l.z-I.bb.min.z,I.bb.max.z-l.z],x=0;for(let b=1;b<6;b++)w[b]<w[x]&&(x=b);x===0?l.x=I.bb.min.x:x===1?l.x=I.bb.max.x:x===3?l.y=I.bb.max.y:x===4?l.z=I.bb.min.z:l.z=I.bb.max.z,d.copy(l.applyMatrix4(I.mat)),m&&(h.set(x===0?-1:x===1?1:0,x===3?1:0,x===4?-1:x===5?1:0).transformDirection(I.mat),i(m,h))}for(let I of r.lines){if(d.y>I.top)continue;let w=I.bx-I.ax,x=I.bz-I.az,b=w*w+x*x||1,E=Math.min(1,Math.max(0,((d.x-I.ax)*w+(d.z-I.az)*x)/b)),v=d.x-(I.ax+E*w),f=d.z-(I.az+E*x),y=Math.hypot(v,f);if(y<I.r){let B=I.r/Math.max(y,1e-4);d.x=I.ax+E*w+v*B,d.z=I.az+E*x+f*B,m&&y>1e-4&&i(m,h.set(v/y,0,f/y))}}let g=r.trunk;if(g&&d.y<g.top){let I=d.x-g.x,w=d.z-g.z,x=Math.hypot(I,w);if(x<g.r){let b=g.r/Math.max(x,1e-4);d.x=g.x+I*b,d.z=g.z+w*b,m&&x>1e-4&&i(m,h.set(I/x,0,w/x))}}let p=Math.max(1.2,c(d.x,d.z)+r.eye);d.y<p&&(d.y=p,m&&m.y<0&&(m.y=0))}return{COLLIDE:r,groundY:c,registerBox:u,registerLine:A,buildGroundGrid:a,collideCamera:s}}function Gp({camera:e,controls:t,canvas:n,hud:o,stickEl:r,turnEl:a,collideCamera:c,fov0:l,touchFirst:h,onHeroKey:u,groundY:A=null,locked:i=()=>!1}){let s=o,m=0,d={on:!0,vel:new X,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:l};function g(){let T=new X;e.getWorldDirection(T),d.pitch=Math.asin(Tt.clamp(T.y,-1,1)),d.yaw=Math.atan2(-T.x,-T.z),d.roll=0,d.vel.set(0,0,0),d.lookX=d.lookY=0}let p={f:0,r:0},I=!1;function w(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),I=!0,s.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let x=T=>{T.pointerId===d.dragId&&(d.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",T=>{if(!(i()||!d.on||T.button>1)&&(T.pointerType==="touch"&&w(),!d.drag)){d.drag=!0,d.dragId=T.pointerId,d.lastX=T.clientX,d.lastY=T.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(T.pointerId)}catch{}}}),addEventListener("pointermove",T=>{if(i()||!d.on||!d.drag||T.pointerId!==d.dragId)return;let H=T.pointerType==="touch"?.003:.0016,L=_=>Math.max(-150,Math.min(150,_));d.lookX-=L(T.clientX-d.lastX)*H,d.lookY-=L(T.clientY-d.lastY)*H,d.lastX=T.clientX,d.lastY=T.clientY}),addEventListener("pointerup",x),addEventListener("pointercancel",x),n.addEventListener("lostpointercapture",x),n.addEventListener("contextmenu",T=>{T.preventDefault(),d.drag&&x({pointerId:d.dragId})});let b=r.querySelector(".knob"),E={id:-1,cx:0,cy:0,R:40};function v(T){let H=T.clientX-E.cx,L=T.clientY-E.cy,_=Math.hypot(H,L),F=Math.min(_/E.R,1),P=_>0?H/_:0,N=_>0?L/_:0,G=F<.12?0:(F-.12)/.88;p.r=P*G,p.f=-N*G,b.style.transform=`translate(${(P*F*E.R).toFixed(1)}px, ${(N*F*E.R).toFixed(1)}px)`}function f(T){T&&T.pointerId!==E.id||(E.id=-1,p.f=p.r=0,r.classList.remove("live"),b.style.transform="")}r.addEventListener("pointerdown",T=>{if(i()||E.id>=0)return;w();let H=r.getBoundingClientRect();E.cx=H.left+H.width/2,E.cy=H.top+H.height/2,E.id=T.pointerId,r.classList.add("live");try{r.setPointerCapture(T.pointerId)}catch{}v(T),T.preventDefault()}),r.addEventListener("pointermove",T=>{T.pointerId===E.id&&v(T)}),r.addEventListener("pointerup",f),r.addEventListener("pointercancel",f),r.addEventListener("lostpointercapture",f),h&&w();function y(T){if(i())return;let L=T>0&&Math.abs(d.lookX)+Math.abs(d.lookY)<1e-7&&!D()?1:1-Math.exp(-T*14),_=d.lookX*L,F=d.lookY*L;d.lookX-=_,d.lookY-=F,d.yaw+=_,d.pitch=Tt.clamp(d.pitch+F,-1.25,1.25);let P=d.yaw,N=d.pitch,G=Math.cos(N),O=d.ground&&d.ground.update(e.position,T),V=!!(O&&O.walk),U=V?R.set(-Math.sin(P),0,-Math.cos(P)):R.set(-Math.sin(P)*G,Math.sin(N),-Math.cos(P)*G),q=z.set(Math.cos(P),0,-Math.sin(P)),W=M.set(0,0,0);S.w&&W.add(U),S.s&&W.sub(U),S.d&&W.add(q),S.a&&W.sub(q),(p.f||p.r)&&W.addScaledVector(U,p.f).addScaledVector(q,p.r);let Y=W.lengthSq()>0,te=A?A(e.position.x,e.position.z):0,oe=te>.15?1-Math.min(1,Math.max(0,(e.position.y-te-6)/14)):0,ae=O?O.speed:18,$=ae+(Math.min(ae,9)-ae)*oe;if(Y){let Z=W.length();W.multiplyScalar($*Math.min(Z,1)/Z)}let ee=Y?4:6;if(Y&&(m+=T,m>=.65&&s.classList.add("used")),d.vel.lerp(W,1-Math.exp(-T*ee)),!Y&&d.vel.lengthSq()<1e-4&&d.vel.set(0,0,0),e.position.addScaledVector(d.vel,T),V)d.ground.constrain(e.position,d.vel,T);else{e.position.y<1.2&&(e.position.y=1.2,d.vel.y<0&&(d.vel.y=0));let Z=e.position.x-14.5,ie=e.position.z,ce=Math.hypot(Z,ie);ce>300&&(e.position.x=14.5+Z*300/ce,e.position.z=ie*300/ce)}d.roll=0,e.rotation.set(N,P,0,"YXZ"),V||c(d.vel),t.target.copy(e.position).addScaledVector(U,60)}let B=new Set(["w","a","s","d"]);function C(T){return T instanceof Element&&!!T.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",T=>{if(i()||T.repeat||T.isComposing||T.metaKey||T.ctrlKey||T.altKey||C(T.target))return;let H=T.key.toLowerCase();if(H==="h"){d.ground?.guiding||u();return}B.has(H)&&(S[H]=!0,s.querySelector(`[data-key="${H}"]`).classList.add("held"),T.preventDefault())}),addEventListener("keyup",T=>{let H=T.key.toLowerCase();B.has(H)&&(S[H]=!1,s.querySelector(`[data-key="${H}"]`).classList.remove("held"))});let S={w:!1,a:!1,s:!1,d:!1};function Q(){for(let T in S)S[T]=!1;s.querySelectorAll(".held").forEach(T=>T.classList.remove("held")),d.drag=!1,document.body.classList.remove("dragging"),d.lookX=d.lookY=0,d.vel.set(0,0,0),f()}addEventListener("blur",Q),addEventListener("focusin",T=>{C(T.target)&&Q()}),addEventListener("visibilitychange",()=>{document.hidden&&Q()});let R=new X,z=new X,M=new X;function k(T){if(i()||!(S.w||S.a||S.s||S.d)||(e.getWorldDirection(R),R.y=0,R.lengthSq()<1e-6))return;R.normalize(),z.set(-R.z,0,R.x);let H=Math.max(t.getDistance(),8)*.2*T;M.set(0,0,0),S.w&&M.addScaledVector(R,H),S.s&&M.addScaledVector(R,-H),S.d&&M.addScaledVector(z,H),S.a&&M.addScaledVector(z,-H),e.position.add(M),t.target.add(M);let L=t.target.x-14.5,_=t.target.z,F=Math.hypot(L,_);if(F>260){let P=260/F,N=new X(L*(P-1),0,_*(P-1));t.target.add(N),e.position.add(N)}}function D(){return S.w||S.a||S.s||S.d||!!(p.f||p.r)||d.drag||d.vel.lengthSq()>1e-4||Math.abs(d.lookX)+Math.abs(d.lookY)>1e-4}return{FLY:d,MOVE:p,KEYS:S,syncFromCamera:g,fly:y,walk:k,releaseMovement:Q,enableTouch:w,active:D,get touchActive(){return I}}}function Wp({renderer:e,q:t,touchFirst:n,dev:o,knobs:r,mirrorTarget:a,onDprChange:c,light:l=!1,hooks:h={}}){let u=n||t.get("tier")==="phone"||l;u&&(r.shadow=2048),o&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let A=M=>Math.min(M,l?1:u?1.5:2),i=A(devicePixelRatio),s=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||i,i)):i,m=s(),d=u?2e6:42e5,g=M=>{let k=innerWidth*innerHeight*M*M;return k>d?M*Math.sqrt(d/k):M},p={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:u?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},I=1/0;function w(){e.setDrawingBufferSize(innerWidth,innerHeight,g(m)),c()}function x(M){m=M,w()}let b,E=!1;function v(){clearTimeout(b),E=!1,b=setTimeout(()=>{E=innerWidth>0&&innerHeight>0},100)}function f(){return E?(E=!1,w(),!0):!1}function y(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{i=A(devicePixelRatio),m=Math.min(s(),I),v(),y()},{once:!0})}y();function B(M){let k=[];if(M.dpr!==void 0){if(M.dpr>=m)return null;let D=I;I=M.dpr,x(Math.min(m,I)),k.push(()=>{I=D,x(Math.min(s(),I))})}if(M.mirror){let D=a();if(!D)return null;let T=D.width;D.setSize(M.mirror,M.mirror),k.push(()=>D.setSize(T,T))}if(M.shadow){let D=r.shadow;r.shadow=Math.min(r.shadow||4096,M.shadow),k.push(()=>{r.shadow=D})}if(M.mirrorHalf){let D=r.mirrorHalf;r.mirrorHalf=!0,k.push(()=>{r.mirrorHalf=D})}if(M.shadowHold){let D=r.shadowHold;r.shadowHold=!0,k.push(()=>{r.shadowHold=D})}if(M.kuwHalf&&h.kuwHalf){let D=h.kuwHalf(!0);k.push(()=>h.kuwHalf(D))}if(M.samples!==void 0&&h.samples){let D=h.samples(M.samples);k.push(()=>h.samples(D))}if(M.bladeNear!==void 0&&h.bladeNear){let D=h.bladeNear(M.bladeNear);k.push(()=>h.bladeNear(D))}return p.applied.push(M),console.info("tier: "+JSON.stringify(M)+" (late frames)"),()=>{for(let D of k)D();p.applied.splice(p.applied.lastIndexOf(M),1),console.info("tier: back from "+JSON.stringify(M))}}let C=2e3,S=1e4;function Q(M){return M.sort((k,D)=>k-D),M[Math.floor(M.length*.1)]}if(p.on&&typeof requestAnimationFrame=="function"){let M=[],k=0,D=performance.now(),T=H=>{let L=H-D;D=H,L>0&&L<200&&(M.push(L),k+=L),k>=C&&M.length>=30&&(p.period=Math.min(p.period,Q(M)),M.length=0,k=0),!p.readyAt&&performance.now()-p.t0<6e4&&requestAnimationFrame(T)};requestAnimationFrame(H=>{D=H,requestAnimationFrame(T)})}function R(M,k,D=20){if(M>=200||(p.dts.push(M),p.span+=M,p.span<C||p.dts.length<30))return;let T=p.dts;p.dts=[],p.span=0,p.period=Math.min(p.period,Q(T));let H=Math.max(1.5*p.period,D),L=0;for(let F of T)F>H&&L++;if(p.late=L/T.length,p.late>.2){if(p.calm=0,k-p.lastDown<4e3&&p.lastStepUp<p.lastDown)return;for(;p.step<p.ladder.length;){let F=p.step++,P=B(p.ladder[F]);if(P){p.undo.push({i:F,undo:P}),p.lastDown=k;break}}return}p.calm=p.late<.02?p.calm+C:0;let _=p.undo[p.undo.length-1];p.calm<S||!_||(p.ups[_.i]||0)>=2||(p.undo.pop(),_.undo(),p.step=_.i,p.ups[_.i]=(p.ups[_.i]||0)+1,p.calm=0,p.lastStepUp=k)}return{memory:u,light:l,TIER:p,get dpr(){return m},fitDpr:g,applyDpr:x,tierApply:B,tierStep:R,wholeLadder:()=>{for(let M of p.ladder)B(M);p.step=p.ladder.length},requestResize:v,resizeForFrame:f,get resizePending(){return E}}}function Qf(e,t){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,n)}function Op(e){let n=new Uint8Array(131072),o=30263;function r(i,s){let m=new Float32Array(i*s);for(let d=0;d<m.length;d++)o=Math.imul(o,1664525)+1013904223>>>0,m[d]=o/4294967296-.5;return(d,g)=>{let p=d*i/256,I=g*s/256,w=Math.floor(p),x=Math.floor(I),b=p-w,E=I-x,v=f=>m[f*i+w]*(1-b)+m[f*i+(w+1)%i]*b;return v(x)*(1-E)+v((x+1)%s)*E}}let a=r(256,256),c=r(108,132),l=r(36,95),h=r(21,18),u=i=>Math.min(255,Math.max(0,Math.round(127.5+255*i)));for(let i=0;i<256;i++)for(let s=0;s<256;s++){let m=2*(i*256+s),d=l(s,i);n[m]=u(.54*a(s,i)+.67*c(s,i)+.38*d),n[m+1]=u(1.08*h(s,i)+.46*d)}let A=new e.DataTexture(n,256,256,e.RGFormat);return A.wrapS=A.wrapT=e.RepeatWrapping,A.minFilter=A.magFilter=e.LinearFilter,A.needsUpdate=!0,A}function Up({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new wr(2,2,{minFilter:$t,magFilter:$t,colorSpace:go,samples:t});o.depthTexture=new Ui(2,2),o.depthTexture.type=CA;let r=new Ra,a=new UA(-1,1,1,-1,0,1),c=new gt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:Op(Ge)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uRes:{value:new Ce(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new Ee(new Lo(2,2),c));let l=n,h,u;function A(){let y=l?$t:qn,B={type:zo,minFilter:y,magFilter:y,depthBuffer:!1,generateMipmaps:!1};h?.dispose(),u?.dispose(),h=new wr(2,2,{...B,minFilter:qn,magFilter:qn}),u=new wr(2,2,B)}A();let i=new gt({glslVersion:Y0,uniforms:{tA:{value:null},uStep:{value:new Ce}},vertexShader:`varying vec2 vUv;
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
      }`}),s=new gt({glslVersion:Y0,uniforms:{tA:{value:null},uStep:{value:new Ce}},vertexShader:i.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),m=new Ra,d=new Ra;m.add(new Ee(new Lo(2,2),i)),d.add(new Ee(new Lo(2,2),s));let g=(()=>{let y=e.getContext();return!!(y.getExtension("EXT_color_buffer_float")||y.getExtension("EXT_color_buffer_half_float"))})();g||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function p(){let y=e.getPixelRatio(),B=Math.floor(innerWidth*y),C=Math.floor(innerHeight*y);o.setSize(B,C);let S=l?.5:1;h.setSize(Math.ceil(B*S),Math.ceil(C*S)),u.setSize(h.width,h.height),c.uniforms.tDepth.value=o.depthTexture,c.uniforms.uRes.value.set(B,C)}p();function I(y,B,C){c.uniforms.uNear.value=B.near,c.uniforms.uFar.value=B.far,e.setRenderTarget(o),e.render(y,B);let S=g&&!C.kuwLoop&&c.uniforms.uRadius.value===4&&c.uniforms.uMix.value>.001;if(S){let z=i.uniforms;z.tA.value=o.texture,z.uStep.value.set(1/o.width,0),e.setRenderTarget(h),e.render(m,a),s.uniforms.tA.value=h.texture,s.uniforms.uStep.value.set(0,1/h.height),e.setRenderTarget(u),e.render(d,a),c.uniforms.tBox.value=u.texture}let Q=c.defines,R=c.uniforms.uCel.value>.001?1:0;(Q.FAST!==+S||Q.CEL!==R)&&(Q.FAST=+S,Q.CEL=R,c.needsUpdate=!0),e.setRenderTarget(null),e.render(r,a)}async function w(y,B,C=null,S=[]){let Q=e.getRenderTarget(),R=y.fog;try{e.setRenderTarget(o);let z=C?e.compileAsync(x(C),B,y):e.compileAsync(y,B),M=null;try{y.fog=null,M=S.length&&e.compileAsync(x(S),B,y)}finally{y.fog=R}let k=g&&Promise.all([m,d].map(T=>e.compileAsync(T,a)));e.setRenderTarget(null),c.defines.FAST=+g;let D=e.compileAsync(r,a);await Promise.all([z,M,k,D])}finally{e.setRenderTarget(Q)}}let x=y=>({traverse:B=>y.forEach(B),traverseVisible(){}});function b(y,B,C){let S=e.getRenderTarget();try{e.setRenderTarget(o),e.compile(x([y]),C,B)}finally{e.setRenderTarget(S)}}function E(y){o.samples!==y&&(o.samples=y,o.dispose())}function v(y){l!==!!y&&(l=!!y,A(),p())}return{material:c,resize:p,render:I,prepare:w,prepareOne:b,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:h.width,h:h.height,bpp:16}],setSamples:E,setKuwaharaHalf:v,get kuwaharaHalf(){return l},get samples(){return o.samples},get target(){return o}}}function m0(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function qp(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),r=Math.max(n.y-t.z,0,t.z-n.y-n.w),a=Math.hypot(o,r);return a<=8?1:1-m0(8,32,a)*(1-m0(.06,.16,(t.y-.02)/a))}function Vp(e,t,n,o){let r=e?.tex?.image,a=e?.uniforms?.uGroundBox?.value;if(!r?.data||!a||t.y>10||t.y<.5)return n;let{width:c,height:l,data:h}=r,u=(t.x-a.x)*c/a.z-1,A=(t.z-a.y)*l/a.w-1;if(!(u>=-.5&&A>=-.5&&u<c-1&&A<l-1))return n;let i=Math.max(0,u),s=Math.max(0,A),m=Math.floor(i),d=Math.floor(s),g=i-m,p=s-d,I=4*(m+d*c)+3,w=I+4*c,x=h[I]+(h[I+4]-h[I])*g,b=h[w]+(h[w+4]-h[w])*g,E=8-(x+(b-x)*p)*(16/255),v=m0(2.9,6.3,E)*(1-m0(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*v}var Ei=class e extends Ee{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Wi;let o=this,r=n.color!==void 0?new st(n.color):new st(8355711),a=n.textureWidth||512,c=n.textureHeight||512,l=n.clipBias||0,h=n.shader||e.ReflectorShader,u=n.multisample!==void 0?n.multisample:4,A=new Oi,i=new X,s=new X,m=new X,d=new Ye,g=new X(0,0,-1),p=new Ct,I=new X,w=new X,x=new Ct,b=new Ye,E=new Ye,v=this.camera,f=new wr(a,c,{samples:u,type:zo}),y=new Ye;this.projectionInverse=y,n.soft&&(f.texture.generateMipmaps=!0,f.texture.minFilter=Pi,f.depthTexture=new Ui(a,c));let B=new gt({name:h.name!==void 0?h.name:"unspecified",uniforms:OA.clone(h.uniforms),fragmentShader:h.fragmentShader,vertexShader:h.vertexShader});B.uniforms.tDiffuse.value=f.texture,B.uniforms.color.value=r,B.uniforms.textureMatrix.value=b,this.material=B,this.onBeforeRender=function(C,S,Q){if(o.holdAll&&!o.holdDirection||(s.setFromMatrixPosition(o.matrixWorld),m.setFromMatrixPosition(Q.matrixWorld),d.extractRotation(o.matrixWorld),i.set(0,0,1),i.applyMatrix4(d),I.subVectors(s,m),I.dot(i)>0))return;if(I.reflect(i).negate(),I.add(s),d.extractRotation(Q.matrixWorld),g.set(0,0,-1),g.applyMatrix4(d),g.add(m),w.subVectors(s,g),w.reflect(i).negate(),w.add(s),v.position.copy(I),o.holdAll){v.updateMatrixWorld(),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(E),b.multiply(v.matrixWorldInverse),b.multiply(o.matrixWorld);return}if(v.up.set(0,1,0),v.up.applyMatrix4(d),v.up.reflect(i),v.lookAt(w),v.far=Q.far,v.updateMatrixWorld(),v.projectionMatrix.copy(Q.projectionMatrix),v.projectionMatrix.elements[8]*=-1,o.margin>1){let T=v.projectionMatrix.elements,H=o.margin;T[0]/=H,T[5]/=H,T[8]/=H,T[9]/=H}{let T=v.projectionMatrix.elements,H=T[14]/(T[10]-1),L=6e4;T[10]=-(L+H)/(L-H),T[14]=-2*L*H/(L-H)}E.copy(v.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(v.projectionMatrix),b.multiply(v.matrixWorldInverse),b.multiply(o.matrixWorld),A.setFromNormalAndCoplanarPoint(i,s),A.applyMatrix4(v.matrixWorldInverse),p.set(A.normal.x,A.normal.y,A.normal.z,A.constant);let R=v.projectionMatrix;if(x.x=(Math.sign(p.x)+R.elements[8])/R.elements[0],x.y=(Math.sign(p.y)+R.elements[9])/R.elements[5],x.z=-1,x.w=(1+R.elements[10])/R.elements[14],p.multiplyScalar(2/p.dot(x)),R.elements[2]=p.x,R.elements[6]=p.y,R.elements[10]=p.z+1-l,R.elements[14]=p.w,o.holdTexture)return;y.copy(R).invert(),o.visible=!1;let z=C.getRenderTarget(),M=C.xr.enabled,k=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(f),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(S,v),C.xr.enabled=M,C.shadowMap.autoUpdate=k,C.setRenderTarget(z);let D=Q.viewport;D!==void 0&&C.state.viewport(D),o.visible=!0},this.getRenderTarget=function(){return f},this.dispose=function(){f.dispose(),o.material.dispose()}}};Ei.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Kp(e){let t=null,n=!1,o=!1,r=!1,a=0,c=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(l){return l||(o=r=!1,a=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(l){t||l<a||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(c,t),a=l+(r?75:240)))},end(){n&&(e.endQuery(c),n=!1)}}}function Yp(e,t,n,o,r=!1){return e&&n>=0&&n<(t?330:r?125:o?63:32)}function jp({renderer:e,camera:t,scene:n,memoryTier:o,time:r,shadow:a,boatWaterline:c,sun:l,dev:h=[],ground:u=null,mirror:{MIRROR:A,MIRROR_KEEP:i,LOD:s,knobs:m,applyBladeLod:d,skip:g=[],leaf:p=null,holdFrame:I=null,lods:w=null}}){let x=new Ei(new Vi(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});x.margin=o?1.12:1;{let k=e.getContext();!k.getExtension("EXT_color_buffer_float")&&!k.getExtension("EXT_color_buffer_half_float")&&(x.getRenderTarget().texture.type=po)}x.rotation.x=-Math.PI/2,x.position.set(14.5,.02,0);let b=x.material;b.uniforms.uTime=r,Object.assign(b.uniforms,{uShMatrix:a.matrix,uShMap:a.map,uShSize:a.size,uShOn:a.on,uShLite:a.lite}),b.uniforms.uBoatPointCount={value:0},b.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new X)},b.uniforms.uBoatCenter={value:new Ce},c.then(k=>{O5(k).forEach((D,T)=>b.uniforms.uBoatPlanes.value[T].set(...D)),b.uniforms.uBoatCenter.value.set(...k.center),b.uniforms.uBoatPointCount.value=k.polygon.length}).catch(k=>console.error(k));let E=x.getRenderTarget(),v=Kp(e.getContext()),f=-1/0;Object.assign(b.uniforms,{tMirrorDepth:{value:E.depthTexture},uMirrorProjInv:{value:x.projectionInverse},uMirrorRad:{value:new Ce(1,1)},uMirrorSize:{value:new Ce(E.width,E.height)},uSoft:{value:new Ce(.008,1)}}),b.uniforms.uSun=l;let y=Array.from({length:6},()=>new Ct(0,0,0,0));b.uniforms.uRip={value:y},b.uniforms.uGlitter={value:new Ct(.1,1.05,.14,.78)},Object.assign(b.uniforms,{uBoatAxis:yt.axis,uBoatHeave:yt.heave,uBoatRoll:yt.roll,uBoatPitch:yt.pitch}),b.uniforms.uCamF={value:new Ce(0,-1)},b.uniforms.uVfov={value:Tt.degToRad(t.fov)},b.uniforms.uCamPitch={value:0},u&&Object.assign(b.uniforms,u.uniforms,{uBedTile:Qn.bed}),o&&(b.defines=Object.assign(b.defines||{},{CHEAP_WATER:""}));for(let k of h)b.defines=Object.assign(b.defines||{},{["WDEV_"+k.toUpperCase()]:""});x.updateMatrixWorld(!0),b.uniforms.uSeaWorldInverse={value:x.matrixWorld.clone().invert()},b.polygonOffset=!1,u&&(b.blending=EA,b.blendSrcAlpha=bA,b.blendDstAlpha=BA),b.vertexShader=`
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
      radius+=vec2(1.52/${(2*Oo.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,b.fragmentShader=`
    ${bo}
    ${u?`#define WATER_GROUND
`+ar+l1:""}
    ${cu}
    ${gl}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${ii}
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
          const float BOX = ${(2*Oo.half).toFixed(1)};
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
        col += vec3(.80,.78,.70)*see*shallow*litSun*smoothstep(.25,.9,coast)*bedSpark(vWorld.xz,normalize(vec2(-toP.z,toP.x)+1e-5),uTime,planePx);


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
    }`;{let k=x.onBeforeRender,D=new lo,T=new Ye,H=[];x.drawMirror=function(..._){if(m.noMirror)return;let F=m.mirrorHoldMode!=="texture";x.holdAll=C&&F,x.holdDirection=m.mirrorHoldMode==="direction",x.holdTexture=C&&!F;let P=()=>{k.apply(this,_);let V=x.camera.projectionMatrix.elements;b.uniforms.uMirrorRad.value.set(V[0]/2,V[5]/2),b.uniforms.uMirrorSize.value.set(E.width,E.height)};if(C){(!x.holdAll||x.holdDirection)&&P();return}S.copy(t.matrixWorld),Q.copy(t.projectionMatrix),f=performance.now(),w&&w.mirror(),A.value=1;let N=a.lite.value;N&&m.mirrorPlain!==!1&&(a.lite.value=2);let G=i.value;m.mirrorKeep===void 0&&(i.value=Vp(u,t.position,G,o));let O=m.mirrorKeep===void 0?qp(u,t.position):0;d(t,i.value,s.value>=.5,m.lodRangeOff,!0,O),p&&p.mirror();for(let V of g)H.push(V.visible),V.visible=!1;try{P()}finally{A.value=0,a.lite.value=N,i.value=G;for(let V=g.length-1;V>=0;V--)g[V].visible=H.pop();p&&p.main(),w&&w.main(),d(t,1,s.value>=.5,m.lodRangeOff)}};let L=n.onAfterShadows;n.onAfterShadows=function(_,F,P){L&&L.apply(this,arguments),!(P!==t||!x.visible)&&(T.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),D.setFromProjectionMatrix(T),(!x.frustumCulled||D.intersectsObject(x))&&x.drawMirror(_,F,P))},x.onBeforeRender=function(_,F,P){P===t&&v.begin(performance.now())},x.onAfterRender=function(_,F,P){P===t&&v.end()}}x.renderOrder=1,n.add(x);let B=new X,C=!1,S=new Ye,Q=new Ye,R=()=>m.mirrorHold!==void 0&&m.mirrorHold!==null?!!m.mirrorHold:(m.mirrorHalf!==void 0?m.mirrorHalf:o)&&!m.mirrorEveryFrame&&!!(I?I():(z++&1)===1),z=0;function M(k,D,T=!1,H=null){let L=H?Math.hypot(k.position.x-H.x,k.position.z-H.z):1/0,_=T?0:Tt.smoothstep(L,3.2,6.4);D.value=x.position.y=.02+_*(Pu(b.uniforms.uTime.value)-.02),x.updateMatrixWorld(),b.uniforms.uSeaWorldInverse.value.copy(x.matrixWorld).invert(),k.updateWorldMatrix(!0,!1);let F=S.equals(k.matrixWorld)&&Q.equals(k.projectionMatrix),P=v.update(F),N=performance.now()-f;m.mirrorHold!=null||m.mirrorEveryFrame||m.mirrorHalf===!1?C=R()&&(m.mirrorHold!=null||F):C=Yp(F,P,N,o,R()),!(C&&m.mirrorHoldMode!=="texture")&&(k.getWorldDirection(B),x.material.uniforms.uCamPitch.value=Math.min(Math.max(-B.y,0),1),x.material.uniforms.uVfov.value=Tt.degToRad(k.fov),B.y=0,B.lengthSq()>1e-6&&(B.normalize(),x.material.uniforms.uCamF.value.set(B.x,B.z)))}return{mesh:x,updateCamera:M,ripples:y}}function O5({polygon:e,center:t}){return e.map(([n,o],r)=>{let[a,c]=e[(r+1)%e.length],l=Math.hypot(a-n,c-o);if(!l)return[0,0,1];let h=(c-o)/l,u=(n-a)/l;return[h,u,h*(n-t[0])+u*(o-t[1])]})}var p0=.008333333333333333,Rf=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function Jp(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function $p(){return{remainder:0,trunk:Jp(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>Jp(.53+.3*Rf(t),.3+.12*Rf(t+9),.95+.35*Rf(t+3),2.2))}}function Xp(e,t,n,o){let r=Math.hypot(...t),a=e.drag*r/(1+r*r/36),c=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let l=0;l<2;l++)e.a[l]=a*t[l]-c*e.d[l]-2*e.damping*e.w*e.v[l]-.24*(n?.[l]||0),e.v[l]+=e.a[l]*o,e.d[l]+=e.v[l]*o}function Zp(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=p0;)Xp(e.trunk,n,null,p0),e.branches.forEach((r,a)=>Xp(r,o[a],e.trunk.a,p0)),e.remainder-=p0}var bi={centers:[[28.757,8.939,-3.422],[29.857,11.639,-3.172],[30.457,10.414,-3.072],[32.557,10.289,-3.572],[31.907,8.514,-2.247],[33.357,14.064,-2.997]],radii:[[1.988,1.188,1.964],[2.134,1.237,1.479],[1.746,1.601,3.128],[1.164,1.77,2.013],[2.328,.825,1.503],[1.988,2.037,1.164]],right:[1,0,0],depth:[0,0,1]};function e2({wind:e,collide:t}){let n={base:3,height:17,cx:24,cz:3,tmp:new Ce,bbox:null,dynamics:$p(),uTrunk:{value:new Ce},uBranch:{value:Array.from({length:6},()=>new Ce)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Ce},uWidth:{value:12},init(h){this.bbox?this.bbox.union(h):this.bbox=h.clone(),h=this.bbox,this.base=h.min.y,this.height=h.max.y-h.min.y,this.cx=(h.min.x+h.max.x)/2,this.cz=(h.min.z+h.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(h.max.x-h.min.x,h.max.z-h.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(h){let u=e();u.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let A=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let i=Array.from({length:6},(s,m)=>{let d=m*2.39996323;return u.at(this.cx+Math.cos(d)*this.uWidth.value*.3,this.base+this.height*(.42+m*.095),this.cz+Math.sin(d)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});Zp(this.dynamics,h,A,i),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((s,m)=>s.fromArray(this.dynamics.branches[m].d))}},o={centers:{value:bi.centers.map(h=>new X(h[0],h[1],h[2]))},radii:{value:bi.radii.map(h=>new X(...h))},right:{value:new X(...bi.right)},depth:{value:new X(...bi.depth)}},r=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function a(h){if(h&&h.isCompressedTexture){h.userData.bled=!0;return}if(!h||!h.image||h.userData.bled)return;let u=performance.now(),A=h.image.width,i=h.image.height,s=document.createElement("canvas");s.width=A,s.height=i;let m=s.getContext("2d",{willReadFrequently:!0});m.drawImage(h.image,0,0);let d=m.getImageData(0,0,A,i),g=d.data,p=A*i,I=new Float32Array(p),w=0,x=0,b=0,E=0;for(let C=0;C<p;C++){let S=g[C*4],Q=g[C*4+1],R=g[C*4+2],z=(Math.max(S,Q,R)-Math.min(S,Q,R))/255,M=Math.min(Math.max((z-.05)/.07,0),1),k=M*M*(3-2*M);I[C]=k,k>.95&&(w+=S,x+=Q,b+=R,E++)}let v=w/Math.max(E,1),f=x/Math.max(E,1),y=b/Math.max(E,1),B=228;for(let C=0;C<p;C++){let S=I[C],Q=C*4;if(S<.5)g[Q]=v,g[Q+1]=f,g[Q+2]=y;else if(S<1)for(let R=0;R<3;R++)g[Q+R]=Math.min(255,Math.max(0,(g[Q+R]-(1-S)*B)/S));g[Q+3]=Math.round(S*255)}m.putImageData(d,0,0),h.image=s,h.needsUpdate=!0,h.userData.bled=!0,console.info(`leaf atlas: ${E} leaf texels of ${p}, backdrop -> (${v|0},${f|0},${y|0}), ${(performance.now()-u).toFixed(0)} ms`)}return{Tree:n,TREE_VOLUME:o,LEAF_CUTOUT:r,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,bleedLeafAtlas:a,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function t2({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:r,knobs:a}){let c=new Wt,l={base:new X(-.84,-.242,-.485).normalize(),light:null,t:.5};{let s=new n1("#ffedd2",.55);s.castShadow=!0,s.shadow.mapSize.set(4096,4096);let m=s.shadow.camera;m.left=-Oo.half,m.right=Oo.half,m.top=Oo.half,m.bottom=-Oo.half,m.near=Oo.near,m.far=Oo.far,s.shadow.bias=-8e-5,s.shadow.normalBias=.055;let d=new Qa;d.position.set(8,2,0),c.add(d),s.target=d,c.add(s),c.add(new o1("#f4f2e8","#aeb492",.45)),l.light=s,h(.5)}function h(s){l.t=s;let m=(s-.5)*Math.PI*.85,d=l.base.clone().applyAxisAngle(new X(0,1,0),m);t.value.copy(d).negate(),l.light.position.copy(d.multiplyScalar(-420)).add(l.light.target.position)}function u(s){n.value=s?1:0,o.value=s?1:0,s?e.add(c):e.remove(c)}function A(){if(!l.light)return;let s=a.shadow||4096;if(s!==l.light.shadow.mapSize.x){l.light.shadow.mapSize.set(s,s),l.light.shadow.map&&(l.light.shadow.map.dispose(),l.light.shadow.map=null);let m=4096/s;l.light.shadow.bias=-8e-5*m,l.light.shadow.normalBias=.055*m}}function i(){l.light&&(l.light.shadow.map&&(r.map.value=l.light.shadow.map.texture,r.matrix.value.copy(l.light.shadow.matrix),r.size.value.copy(l.light.shadow.mapSize)),r.on.value=c.parent===e&&l.light.shadow.map?1:0)}return{SUN:l,sunRig:c,placeSun:h,setLiveLight:u,updateShadowMapSize:A,updateShadowUniforms:i}}var g0=e=>e.userData.castIndex||e.geometry.index;function o2({renderer:e,light:t,knobs:n}){let o=e.shadowMap,r=o.render,a=e.getContext(),c=new Wt,l=new WeakSet,h=new WeakMap,u=[],A=[],i=[],s=[],m=[],d=[],g=null,p=!0,I=[],w=new eo,x=new X,b=new Ye,E=new X,v=!0,f=null,y=2,B=.1,C=3;function S(G,O,V,U,q=!1){let W=G.geometry;if(!W||G.isInstancedMesh||G.isBatchedMesh||G.isSkinnedMesh||G.morphTargetInfluences||(!W.boundingSphere&&W.attributes.position?.array&&W.computeBoundingSphere(),!W.boundingSphere||!isFinite(W.boundingSphere.radius)||!O.camera.isOrthographicCamera))return null;w.copy(W.boundingSphere).applyMatrix4(G.matrixWorld);let Y=O.camera,te=V*Y.zoom/(Y.right-Y.left),oe=U*Y.zoom/(Y.top-Y.bottom),ae=W.attributes._flower_root&&W.attributes.flowerWind?.normalized,$=ae||q&&!G.customDepthMaterial?.52:y+B*w.radius,ee,Z;if((ae||q)&&W.boundingBox&&!W.boundingBox.isEmpty()){b.multiplyMatrices(O.matrix,G.matrixWorld);let Ae=b.elements;W.boundingBox.getCenter(x).applyMatrix4(b),W.boundingBox.getSize(E).multiplyScalar(.5),ee=(Math.abs(Ae[0])*E.x+Math.abs(Ae[4])*E.y+Math.abs(Ae[8])*E.z)*V+$*te,Z=(Math.abs(Ae[1])*E.x+Math.abs(Ae[5])*E.y+Math.abs(Ae[9])*E.z)*U+$*oe}else x.copy(w.center).applyMatrix4(O.matrix),ee=(w.radius+$)*te,Z=(w.radius+$)*oe;let ie=Math.max(0,Math.floor(x.x*V-ee)-C),ce=Math.min(V,Math.ceil(x.x*V+ee)+C),re=Math.max(0,Math.floor(x.y*U-Z)-C),ge=Math.min(U,Math.ceil(x.y*U+Z)+C);return isFinite(ie+re+ce+ge)?ce>ie&&ge>re?[ie,re,ce,ge]:[0,0,0,0]:null}let Q=G=>(G[2]-G[0])*(G[3]-G[1]);function R(G,O){G[0]=Math.min(G[0],O[0]),G[1]=Math.min(G[1],O[1]),G[2]=Math.max(G[2],O[2]),G[3]=Math.max(G[3],O[3])}function z(G,O){if(!I.length)return 0;if(I.length===1)return Q(I[0])/(G*O);let V=I[0].slice(),U=0;for(let q of I)R(V,q),U+=Q(q);return I.length>1&&Q(V)<=U&&(I.length=1,I[0]=V,U=Q(V)),U/(G*O)}let M={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},k=()=>{},D=G=>!!(G.userData.shadowDynamic||G.customDepthMaterial&&!G.userData.shadowStatic||G.isSkinnedMesh||G.morphTargetInfluences||l.has(G));function T(G){u.length=A.length=s.length=m.length=0;let O=t.shadow;m.push(O.mapSize.x,O.mapSize.y);for(let V of O.matrix.elements)m.push(V);G.traverseVisible(V=>{if(!V.castShadow||!(V.isMesh||V.isLine||V.isPoints))return;let U=h.get(V);if(U&&!l.has(V)&&!V.matrixWorld.equals(U.matrix)&&l.add(V),D(V)){s.push(V);return}u.push(V);let q=V.geometry,W=Array.isArray(V.material)?V.material:[V.material];U&&U.index!==g0(V)&&A.push(V),m.push(V,q,q.drawRange.start,q.drawRange.count,V.frustumCulled,V.customDepthMaterial);for(let Y of W)m.push(Y,Y.visible,Y.side,Y.shadowSide,Y.alphaTest,Y.map,Y.alphaMap)}),M.staticCasters=u.length,M.dynamicCasters=s.length}let H=G=>G.isMesh&&!G.isInstancedMesh&&!G.isBatchedMesh&&!Array.isArray(G.material)&&!G.material.displacementMap&&(!G.customDepthMaterial||G.customDepthMaterial.userData.warped);function L(G,O,V){let U=null;for(let q of A){let W=q.userData.lod,Y=h.get(q).index,te=g0(q);if(!H(q)||!W||!W.far||!(Y===W.far&&te===W.near||Y===W.near&&te===W.far))return null;let oe=S(q,G,O,V,!0);if(!oe||!Q(oe))return null;U?R(U,oe):U=oe}return U&&Q(U)<.5*O*V?U:null}let _=()=>{if(m.length!==d.length)return!0;for(let G=0;G<m.length;G++)if(m[G]!==d[G])return!0;return!1},F=(G,O)=>{let V=new wr(G,O,{minFilter:qn,magFilter:qn});return V.texture.name="sun.shadowCache",V},P=(G,O)=>{let V=e.info.render,U=V.triangles,q=V.calls;G(),O.tris=V.triangles-U,O.calls=V.calls-q};return o.render=function(G,O,V){let U=n.shadowCache===!1||this.type===vA;if(U&&g&&(g.dispose(),g=null,d.length=0),U||!this.enabled||!this.autoUpdate&&!this.needsUpdate||G.length!==1||G[0]!==t)return r.call(this,G,O,V);let q=t.shadow,W=q.mapSize.x,Y=q.mapSize.y,te=e.getRenderTarget(),oe=e.getActiveCubeFace(),ae=e.getActiveMipmapLevel();if(q.map||(q.map=F(W,Y),q.map.texture.name=t.name+".shadowMap",q.camera.updateProjectionMatrix()),q.updateMatrices(t),(!g||g.width!==W||g.height!==Y)&&(g&&g.dispose(),g=F(W,Y),p=!0,M.reason="size"),T(O),_()&&(p=!0,M.reason=M.reason||"casters"),p||A.length){let re=p||n.shadowPartial===!1?null:L(q,W,Y);if(re){let[Ae,be,ye,we]=re;g.scissor.set(Ae,be,ye-Ae,we-be),g.scissorTest=!0;for(let Re of u){let Me=H(Re)&&S(Re,q,W,Y,!0);Me&&(Me[0]>=ye||Me[1]>=we||Me[2]<=Ae||Me[3]<=be)&&i.push(Re)}}let ge=q.map;q.map=g;for(let Ae of s)Ae.castShadow=!1;for(let Ae of i)Ae.castShadow=!1;try{this.needsUpdate=!0,P(()=>r.call(this,G,O,V),M.build)}finally{for(let Ae of s)Ae.castShadow=!0;for(let Ae of i)Ae.castShadow=!0;i.length=0,q.map=ge,g.scissorTest=!1}for(let Ae of u){let be=h.get(Ae);be?(be.matrix.copy(Ae.matrixWorld),be.index=g0(Ae)):h.set(Ae,{matrix:Ae.matrixWorld.clone(),index:g0(Ae)})}d.length=0;for(let Ae of m)d.push(Ae);p=!1,M.builds++,M.builtAt=performance.now(),M.lastReason=M.reason||"indices",M.reason="",re?I.push(re):v=!0}let $=v||n.shadowPartial===!1||q.map!==f?1:z(W,Y),ee=$>.5;f=q.map,M.copied=ee?1:$,e.setRenderTarget(q.map);let Z=e.properties,ie=e.state;if(ie.setScissorTest(!1),ie.bindFramebuffer(a.READ_FRAMEBUFFER,Z.get(g).__webglFramebuffer),ie.bindFramebuffer(a.DRAW_FRAMEBUFFER,Z.get(q.map).__webglFramebuffer),ee)a.blitFramebuffer(0,0,W,Y,0,0,W,Y,a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST);else for(let re of I)a.blitFramebuffer(re[0],re[1],re[2],re[3],re[0],re[1],re[2],re[3],a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST);ie.bindFramebuffer(a.READ_FRAMEBUFFER,null),ie.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),I.length=0,v=!1;for(let re of s){let ge=S(re,q,W,Y);if(!ge){v=!0;break}Q(ge)&&I.push(ge)}c.children=s;let ce=e.clear;e.clear=k;try{this.needsUpdate=!0,P(()=>r.call(this,G,c,V),M.frame)}finally{e.clear=ce,c.children=[]}e.setRenderTarget(te,oe,ae),this.needsUpdate=!1},{stats:M,invalidate:(G="invalidate")=>{p=!0,M.reason=G},get cache(){return g}}}function n2(e,t,n){if(!n.bbox||t.x<=0||!e.isPerspectiveCamera)return!1;let o=e.projectionMatrix.elements;if(!(o[0]>0&&o[5]>0)||o[1]||o[4])return!1;e.updateWorldMatrix(!0,!1);let r=e.matrixWorld.elements,a=r[0]/o[0],c=r[4]/o[5];if(!(-r[8]+a*o[8]+c*o[9]>Math.abs(a)+Math.abs(c)))return!1;let h=0;for(let A of n.uBranch.value)h=Math.max(h,A.length());let u=5+2*n.uTrunk.value.length()+4*h;return r[12]>n.bbox.max.x+u}var r2={type:"change"},kf={type:"start"},a2={type:"end"},v0=new Gi,s2=new Oi,q5=Math.cos(70*Tt.DEG2RAD),x0=class extends NA{constructor(t,n){super(),this.object=t,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Or.ROTATE,MIDDLE:Or.DOLLY,RIGHT:Or.PAN},this.touches={ONE:Ur.ROTATE,TWO:Ur.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return l.phi},this.getAzimuthalAngle=function(){return l.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(J){J.addEventListener("keydown",se),this._domElementKeyEvents=J},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",se),this._domElementKeyEvents=null},this.saveState=function(){o.target0.copy(o.target),o.position0.copy(o.object.position),o.zoom0=o.object.zoom},this.reset=function(){o.target.copy(o.target0),o.object.position.copy(o.position0),o.object.zoom=o.zoom0,o.object.updateProjectionMatrix(),o.dispatchEvent(r2),o.update(),a=r.NONE},this.update=(function(){let J=new X,ue=new Zt().setFromUnitVectors(t.up,new X(0,1,0)),Se=ue.clone().invert(),Ne=new X,De=new Zt,ct=new X,it=2*Math.PI;return function(Ft=null){let at=o.object.position;J.copy(at).sub(o.target),J.applyQuaternion(ue),l.setFromVector3(J),o.autoRotate&&a===r.NONE&&Q(C(Ft)),o.enableDamping?(l.theta+=h.theta*o.dampingFactor,l.phi+=h.phi*o.dampingFactor):(l.theta+=h.theta,l.phi+=h.phi);let le=o.minAzimuthAngle,Ke=o.maxAzimuthAngle;isFinite(le)&&isFinite(Ke)&&(le<-Math.PI?le+=it:le>Math.PI&&(le-=it),Ke<-Math.PI?Ke+=it:Ke>Math.PI&&(Ke-=it),le<=Ke?l.theta=Math.max(le,Math.min(Ke,l.theta)):l.theta=l.theta>(le+Ke)/2?Math.max(le,l.theta):Math.min(Ke,l.theta)),l.phi=Math.max(o.minPolarAngle,Math.min(o.maxPolarAngle,l.phi)),l.makeSafe(),o.enableDamping===!0?o.target.addScaledVector(A,o.dampingFactor):o.target.add(A),o.target.sub(o.cursor),o.target.clampLength(o.minTargetRadius,o.maxTargetRadius),o.target.add(o.cursor);let Ue=!1;if(o.zoomToCursor&&v||o.object.isOrthographicCamera)l.radius=L(l.radius);else{let ft=l.radius;l.radius=L(l.radius*u),Ue=ft!=l.radius}if(J.setFromSpherical(l),J.applyQuaternion(Se),at.copy(o.target).add(J),o.object.lookAt(o.target),o.enableDamping===!0?(h.theta*=1-o.dampingFactor,h.phi*=1-o.dampingFactor,A.multiplyScalar(1-o.dampingFactor)):(h.set(0,0,0),A.set(0,0,0)),o.zoomToCursor&&v){let ft=null;if(o.object.isPerspectiveCamera){let et=J.length();ft=L(et*u);let At=et-ft;o.object.position.addScaledVector(b,At),o.object.updateMatrixWorld(),Ue=!!At}else if(o.object.isOrthographicCamera){let et=new X(E.x,E.y,0);et.unproject(o.object);let At=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),o.object.updateProjectionMatrix(),Ue=At!==o.object.zoom;let Et=new X(E.x,E.y,0);Et.unproject(o.object),o.object.position.sub(Et).add(et),o.object.updateMatrixWorld(),ft=J.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),o.zoomToCursor=!1;ft!==null&&(this.screenSpacePanning?o.target.set(0,0,-1).transformDirection(o.object.matrix).multiplyScalar(ft).add(o.object.position):(v0.origin.copy(o.object.position),v0.direction.set(0,0,-1).transformDirection(o.object.matrix),Math.abs(o.object.up.dot(v0.direction))<q5?t.lookAt(o.target):(s2.setFromNormalAndCoplanarPoint(o.object.up,o.target),v0.intersectPlane(s2,o.target))))}else if(o.object.isOrthographicCamera){let ft=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),ft!==o.object.zoom&&(o.object.updateProjectionMatrix(),Ue=!0)}return u=1,v=!1,Ue||Ne.distanceToSquared(o.object.position)>c||8*(1-De.dot(o.object.quaternion))>c||ct.distanceToSquared(o.target)>c?(o.dispatchEvent(r2),Ne.copy(o.object.position),De.copy(o.object.quaternion),ct.copy(o.target),!0):!1}})(),this.dispose=function(){o.domElement.removeEventListener("contextmenu",_e),o.domElement.removeEventListener("pointerdown",ce),o.domElement.removeEventListener("pointercancel",ge),o.domElement.removeEventListener("wheel",ye),o.domElement.removeEventListener("pointermove",re),o.domElement.removeEventListener("pointerup",ge),o.domElement.getRootNode().removeEventListener("keydown",Re,{capture:!0}),o._domElementKeyEvents!==null&&(o._domElementKeyEvents.removeEventListener("keydown",se),o._domElementKeyEvents=null)};let o=this,r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},a=r.NONE,c=1e-6,l=new $0,h=new $0,u=1,A=new X,i=new Ce,s=new Ce,m=new Ce,d=new Ce,g=new Ce,p=new Ce,I=new Ce,w=new Ce,x=new Ce,b=new X,E=new Ce,v=!1,f=[],y={},B=!1;function C(J){return J!==null?2*Math.PI/60*o.autoRotateSpeed*J:2*Math.PI/60/60*o.autoRotateSpeed}function S(J){let ue=Math.abs(J*.01);return Math.pow(.95,o.zoomSpeed*ue)}function Q(J){h.theta-=J}function R(J){h.phi-=J}let z=(function(){let J=new X;return function(Se,Ne){J.setFromMatrixColumn(Ne,0),J.multiplyScalar(-Se),A.add(J)}})(),M=(function(){let J=new X;return function(Se,Ne){o.screenSpacePanning===!0?J.setFromMatrixColumn(Ne,1):(J.setFromMatrixColumn(Ne,0),J.crossVectors(o.object.up,J)),J.multiplyScalar(Se),A.add(J)}})(),k=(function(){let J=new X;return function(Se,Ne){let De=o.domElement;if(o.object.isPerspectiveCamera){let ct=o.object.position;J.copy(ct).sub(o.target);let it=J.length();it*=Math.tan(o.object.fov/2*Math.PI/180),z(2*Se*it/De.clientHeight,o.object.matrix),M(2*Ne*it/De.clientHeight,o.object.matrix)}else o.object.isOrthographicCamera?(z(Se*(o.object.right-o.object.left)/o.object.zoom/De.clientWidth,o.object.matrix),M(Ne*(o.object.top-o.object.bottom)/o.object.zoom/De.clientHeight,o.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),o.enablePan=!1)}})();function D(J){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u/=J:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function T(J){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u*=J:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function H(J,ue){if(!o.zoomToCursor)return;v=!0;let Se=o.domElement.getBoundingClientRect(),Ne=J-Se.left,De=ue-Se.top,ct=Se.width,it=Se.height;E.x=Ne/ct*2-1,E.y=-(De/it)*2+1,b.set(E.x,E.y,1).unproject(o.object).sub(o.object.position).normalize()}function L(J){return Math.max(o.minDistance,Math.min(o.maxDistance,J))}function _(J){i.set(J.clientX,J.clientY)}function F(J){H(J.clientX,J.clientX),I.set(J.clientX,J.clientY)}function P(J){d.set(J.clientX,J.clientY)}function N(J){s.set(J.clientX,J.clientY),m.subVectors(s,i).multiplyScalar(o.rotateSpeed);let ue=o.domElement;Q(2*Math.PI*m.x/ue.clientHeight),R(2*Math.PI*m.y/ue.clientHeight),i.copy(s),o.update()}function G(J){w.set(J.clientX,J.clientY),x.subVectors(w,I),x.y>0?D(S(x.y)):x.y<0&&T(S(x.y)),I.copy(w),o.update()}function O(J){g.set(J.clientX,J.clientY),p.subVectors(g,d).multiplyScalar(o.panSpeed),k(p.x,p.y),d.copy(g),o.update()}function V(J){H(J.clientX,J.clientY),J.deltaY<0?T(S(J.deltaY)):J.deltaY>0&&D(S(J.deltaY)),o.update()}function U(J){let ue=!1;switch(J.code){case o.keys.UP:J.ctrlKey||J.metaKey||J.shiftKey?R(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):k(0,o.keyPanSpeed),ue=!0;break;case o.keys.BOTTOM:J.ctrlKey||J.metaKey||J.shiftKey?R(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):k(0,-o.keyPanSpeed),ue=!0;break;case o.keys.LEFT:J.ctrlKey||J.metaKey||J.shiftKey?Q(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):k(o.keyPanSpeed,0),ue=!0;break;case o.keys.RIGHT:J.ctrlKey||J.metaKey||J.shiftKey?Q(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):k(-o.keyPanSpeed,0),ue=!0;break}ue&&(J.preventDefault(),o.update())}function q(J){if(f.length===1)i.set(J.pageX,J.pageY);else{let ue=Ie(J),Se=.5*(J.pageX+ue.x),Ne=.5*(J.pageY+ue.y);i.set(Se,Ne)}}function W(J){if(f.length===1)d.set(J.pageX,J.pageY);else{let ue=Ie(J),Se=.5*(J.pageX+ue.x),Ne=.5*(J.pageY+ue.y);d.set(Se,Ne)}}function Y(J){let ue=Ie(J),Se=J.pageX-ue.x,Ne=J.pageY-ue.y,De=Math.sqrt(Se*Se+Ne*Ne);I.set(0,De)}function te(J){o.enableZoom&&Y(J),o.enablePan&&W(J)}function oe(J){o.enableZoom&&Y(J),o.enableRotate&&q(J)}function ae(J){if(f.length==1)s.set(J.pageX,J.pageY);else{let Se=Ie(J),Ne=.5*(J.pageX+Se.x),De=.5*(J.pageY+Se.y);s.set(Ne,De)}m.subVectors(s,i).multiplyScalar(o.rotateSpeed);let ue=o.domElement;Q(2*Math.PI*m.x/ue.clientHeight),R(2*Math.PI*m.y/ue.clientHeight),i.copy(s)}function $(J){if(f.length===1)g.set(J.pageX,J.pageY);else{let ue=Ie(J),Se=.5*(J.pageX+ue.x),Ne=.5*(J.pageY+ue.y);g.set(Se,Ne)}p.subVectors(g,d).multiplyScalar(o.panSpeed),k(p.x,p.y),d.copy(g)}function ee(J){let ue=Ie(J),Se=J.pageX-ue.x,Ne=J.pageY-ue.y,De=Math.sqrt(Se*Se+Ne*Ne);w.set(0,De),x.set(0,Math.pow(w.y/I.y,o.zoomSpeed)),D(x.y),I.copy(w);let ct=(J.pageX+ue.x)*.5,it=(J.pageY+ue.y)*.5;H(ct,it)}function Z(J){o.enableZoom&&ee(J),o.enablePan&&$(J)}function ie(J){o.enableZoom&&ee(J),o.enableRotate&&ae(J)}function ce(J){o.enabled!==!1&&(f.length===0&&(o.domElement.setPointerCapture(J.pointerId),o.domElement.addEventListener("pointermove",re),o.domElement.addEventListener("pointerup",ge)),!ve(J)&&(ke(J),J.pointerType==="touch"?fe(J):Ae(J)))}function re(J){o.enabled!==!1&&(J.pointerType==="touch"?xe(J):be(J))}function ge(J){switch(rt(J),f.length){case 0:o.domElement.releasePointerCapture(J.pointerId),o.domElement.removeEventListener("pointermove",re),o.domElement.removeEventListener("pointerup",ge),o.dispatchEvent(a2),a=r.NONE;break;case 1:let ue=f[0],Se=y[ue];fe({pointerId:ue,pageX:Se.x,pageY:Se.y});break}}function Ae(J){let ue;switch(J.button){case 0:ue=o.mouseButtons.LEFT;break;case 1:ue=o.mouseButtons.MIDDLE;break;case 2:ue=o.mouseButtons.RIGHT;break;default:ue=-1}switch(ue){case Or.DOLLY:if(o.enableZoom===!1)return;F(J),a=r.DOLLY;break;case Or.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(o.enablePan===!1)return;P(J),a=r.PAN}else{if(o.enableRotate===!1)return;_(J),a=r.ROTATE}break;case Or.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(o.enableRotate===!1)return;_(J),a=r.ROTATE}else{if(o.enablePan===!1)return;P(J),a=r.PAN}break;default:a=r.NONE}a!==r.NONE&&o.dispatchEvent(kf)}function be(J){switch(a){case r.ROTATE:if(o.enableRotate===!1)return;N(J);break;case r.DOLLY:if(o.enableZoom===!1)return;G(J);break;case r.PAN:if(o.enablePan===!1)return;O(J);break}}function ye(J){o.enabled===!1||o.enableZoom===!1||a!==r.NONE||(J.preventDefault(),o.dispatchEvent(kf),V(we(J)),o.dispatchEvent(a2))}function we(J){let ue=J.deltaMode,Se={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(ue){case 1:Se.deltaY*=16;break;case 2:Se.deltaY*=100;break}return J.ctrlKey&&!B&&(Se.deltaY*=10),Se}function Re(J){J.key==="Control"&&(B=!0,o.domElement.getRootNode().addEventListener("keyup",Me,{passive:!0,capture:!0}))}function Me(J){J.key==="Control"&&(B=!1,o.domElement.getRootNode().removeEventListener("keyup",Me,{passive:!0,capture:!0}))}function se(J){o.enabled===!1||o.enablePan===!1||U(J)}function fe(J){switch(He(J),f.length){case 1:switch(o.touches.ONE){case Ur.ROTATE:if(o.enableRotate===!1)return;q(J),a=r.TOUCH_ROTATE;break;case Ur.PAN:if(o.enablePan===!1)return;W(J),a=r.TOUCH_PAN;break;default:a=r.NONE}break;case 2:switch(o.touches.TWO){case Ur.DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;te(J),a=r.TOUCH_DOLLY_PAN;break;case Ur.DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;oe(J),a=r.TOUCH_DOLLY_ROTATE;break;default:a=r.NONE}break;default:a=r.NONE}a!==r.NONE&&o.dispatchEvent(kf)}function xe(J){switch(He(J),a){case r.TOUCH_ROTATE:if(o.enableRotate===!1)return;ae(J),o.update();break;case r.TOUCH_PAN:if(o.enablePan===!1)return;$(J),o.update();break;case r.TOUCH_DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;Z(J),o.update();break;case r.TOUCH_DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;ie(J),o.update();break;default:a=r.NONE}}function _e(J){o.enabled!==!1&&J.preventDefault()}function ke(J){f.push(J.pointerId)}function rt(J){delete y[J.pointerId];for(let ue=0;ue<f.length;ue++)if(f[ue]==J.pointerId){f.splice(ue,1);return}}function ve(J){for(let ue=0;ue<f.length;ue++)if(f[ue]==J.pointerId)return!0;return!1}function He(J){let ue=y[J.pointerId];ue===void 0&&(ue=new Ce,y[J.pointerId]=ue),ue.set(J.pageX,J.pageY)}function Ie(J){let ue=J.pointerId===f[0]?f[1]:f[0];return y[ue]}o.domElement.addEventListener("contextmenu",_e),o.domElement.addEventListener("pointerdown",ce),o.domElement.addEventListener("pointercancel",ge),o.domElement.addEventListener("wheel",ye,{passive:!1}),o.domElement.getRootNode().addEventListener("keydown",Re,{passive:!0,capture:!0}),this.update()}};var V5=18/36;function y0(e){return 2*Math.atan(V5/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(y0(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Tf=-.135;function K5(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(Tf+t*(-.2068-Tf))*n}var i2=.122,Vb={w:3840,h:1600,ax:3840*(.5-Tf),ay:1600*(.5+i2)};function c2({canvas:e}){let t=new Wi(y0(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:i2};function o(){t.setViewOffset(innerWidth,innerHeight,K5(innerWidth/innerHeight)*innerWidth,-n.shift*innerHeight,innerWidth,innerHeight)}o();let r=new X(3,4.45,120),a=new X(8,4.45,0);t.position.copy(r);let c=new x0(t,e);c.target.copy(a),c.enableDamping=!0,c.dampingFactor=.06,c.minDistance=6,c.maxDistance=320,c.maxPolarAngle=Math.PI*.495;let l=null,h=()=>{};function u(g){l=g.FLY,h=()=>g.syncFromCamera()}function A(g,p,I,w,x,b){return t.position.set(g,p,I),t.lookAt(w,x,b),h(),{eye:t.position.toArray(),yaw:l.yaw,pitch:l.pitch}}function i(g){if(l.on=g==="fly",l.on)c.update(),h(),c.enabled=!1;else{let I=new X;t.getWorldDirection(I),c.target.copy(t.position).addScaledVector(I,60),t.rotation.z=0,t.fov=l.fov0,o(),c.enabled=!0,c.update()}let p=document.getElementById("c-cam");p&&p.value!==g&&(p.value=g)}function s(){c.enabled=!1,t.position.copy(r),c.target.copy(a),t.up.set(0,1,0),t.lookAt(a),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=l.fov0=y0(t.aspect),o(),t.updateProjectionMatrix(),l.on=!0,h();let g=document.getElementById("c-cam");g&&(g.value="fly")}let m=1.33;function d(){s(),t.position.lerpVectors(a,r,m),c.target.copy(a)}return{camera:t,controls:c,heroFov:y0,HORIZON:n,applyHorizon:o,HERO_POS:r,HERO_TARGET:a,DEFAULT_PULLBACK:m,LOOKAT:A,setCamMode:i,restoreHero:s,restoreDefault:d,bindFly:u}}var Io=.008333333333333333,Y5=Io*Io,Df=Math.exp(-.7*Io),j5=28,Bi=class{constructor({nx:t,ny:n,positions:o,pins:r}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let u of r)this.inv[u]=0;this.pins=r;let a=[];this.accumulator=0,this.time=0;let c=(u,A,i)=>{let s=Math.hypot(...[0,1,2].map(m=>o[u*3+m]-o[A*3+m]));a.push({a:u,b:A,length:s,compliance:i})};for(let u=0;u<n;u++)for(let A=0;A<t;A++){let i=u*t+A;A+1<t&&c(i,i+1,1e-8),u+1<n&&c(i,i+t,1e-8),A+1<t&&u+1<n&&(c(i,i+t+1,5e-8),c(i+1,i+t,5e-8)),A+2<t&&c(i,i+2,2e-4),u+2<n&&c(i,i+2*t,2e-4)}let l=a.filter(u=>this.inv[u.a]+this.inv[u.b]>0),h=l.length;this.ends=new Int32Array(h*2),this.length=new Float64Array(h),this.alpha=new Float64Array(h),this.lambda=new Float64Array(h),this.share=new Float64Array(h),this.give=new Float64Array(h*2),l.forEach((u,A)=>{this.give[A*2]=this.inv[u.a],this.give[A*2+1]=this.inv[u.b],this.ends[A*2]=u.a*3,this.ends[A*2+1]=u.b*3,this.length[A]=u.length,this.alpha[A]=u.compliance/Y5,this.share[A]=1/(this.inv[u.a]+this.inv[u.b]+this.alpha[A])}),this.taut=a.filter(u=>u.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let u=0;u<this.inv.length;u++){let A=r[0],i=1/0;for(let s of r){let m=Math.hypot(...[0,1,2].map(d=>o[u*3+d]-o[s*3+d]));m<i&&(i=m,A=s)}this.tetherPin[u]=A*3,this.tetherLength[u]=i*1.015}}step(t,n,o=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=Io;)this.substep(n,o),this.accumulator-=Io}substep(t,n){let{x:o,previous:r,velocity:a,inv:c,rest:l,nx:h,ny:u}=this,A=c.length;r.set(o),this.time+=Io;let i=this.time*2.6,s=this.time*4.3;for(let v=0,f=0,y=0;v<A;v++,++y===h&&(y=0,f++)){let B=v*3;if(!c[v]){o[B]=l[B],o[B+1]=l[B+1],o[B+2]=l[B+2],a[B]=a[B+1]=a[B+2]=0;continue}let C=y>0?B-3:B,S=y+1<h?B+3:B,Q=f>0?B-3*h:B,R=f+1<u?B+3*h:B,z=r[S]-r[C],M=r[S+1]-r[C+1],k=r[S+2]-r[C+2],D=r[R]-r[Q],T=r[R+1]-r[Q+1],H=r[R+2]-r[Q+2],L=M*H-k*T,_=k*D-z*H,F=z*T-M*D,P=Math.sqrt(L*L+_*_+F*F)||1;L/=P,_/=P,F/=P;let N=t(r[B],r[B+1],r[B+2]),G=N[0],O=N[1],V=G-a[B],U=-a[B+1],q=O-a[B+2],W=V*L+U*_+q*F,Y=Math.sqrt(G*G+O*O),te=Math.max(0,Math.min(1,(3.5-Y)/1.5)),oe=1+3*te*te*(3-2*te),ae=l[B]*.72+l[B+2]*.61,$=te*Math.min(1.3,Y*1.35)*(.72*Math.sin(i+ae+l[B+1]*.65)+.28*Math.sin(s+ae*1.7-l[B+1]*1.2)),ee=W+$,Z=Math.max(-28,Math.min(28,1.05*oe*ee*Math.abs(ee))),ie=(.06+.18*Math.min(10,Math.sqrt(V*V+U*U+q*q)))*(1+1.8*te);a[B]=(a[B]+(Z*L+ie*(V-W*L))*Io)*Df,a[B+1]=(a[B+1]+(Z*_+ie*(U-W*_)-9.81)*Io)*Df,a[B+2]=(a[B+2]+(Z*F+ie*(q-W*F))*Io)*Df,o[B]+=a[B]*Io,o[B+1]+=a[B+1]*Io,o[B+2]+=a[B+2]*Io}let{ends:m,give:d,length:g,alpha:p,lambda:I,share:w,tetherPin:x,tetherLength:b}=this,E=g.length;I.fill(0);for(let v=0;v<j5;v++){for(let f=0;f<E;f++){let y=m[f*2],B=m[f*2+1],C=o[B]-o[y],S=o[B+1]-o[y+1],Q=o[B+2]-o[y+2],R=Math.sqrt(C*C+S*S+Q*Q)||1e-9,z=(g[f]-R-p[f]*I[f])*w[f];I[f]+=z;let M=z/R,k=d[f*2]*M,D=d[f*2+1]*M;o[y]-=k*C,o[y+1]-=k*S,o[y+2]-=k*Q,o[B]+=D*C,o[B+1]+=D*S,o[B+2]+=D*Q}for(let f=0;f<A;f++)if(c[f]){let y=f*3,B=x[f],C=b[f],S=o[y]-l[B],Q=o[y+1]-l[B+1],R=o[y+2]-l[B+2],z=S*S+Q*Q+R*R;if(z>C*C){let M=C/Math.sqrt(z);o[y]=l[B]+S*M,o[y+1]=l[B+1]+Q*M,o[y+2]=l[B+2]+R*M}o[y+1]<n&&(o[y+1]=n)}}for(let v=0;v<A;v++)if(c[v]){let f=v*3;a[f]=(o[f]-r[f])/Io,a[f+1]=(o[f+1]-r[f+1])/Io,a[f+2]=(o[f+2]-r[f+2])/Io}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function l2(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),J5(e)}function J5(e){return(e.parent?e.parent.matrixWorld.clone().invert():new Ye).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new lt().setFromObject(e)}function f2(e,t){let n=new Map,o=[],r=new Float64Array(e.length);for(let a=0;a<t.length;a+=3){let[c,l,h]=[t[a]*3,t[a+1]*3,t[a+2]*3],u=(i,s,m)=>e[i+m]-e[s+m],A=[0,1,2].map(i=>{let s=(i+1)%3,m=(i+2)%3;return u(h,l,s)*u(c,l,m)-u(h,l,m)*u(c,l,s)});for(let i of[c,l,h])for(let s=0;s<3;s++)r[i+s]+=A[s]}for(let a=0;a<r.length;a+=3){let c=1/(Math.hypot(r[a],r[a+1],r[a+2])||1);r[a]*=c,r[a+1]*=c,r[a+2]*=c}for(let a=0;a<e.length/3;a++){let c=Math.round(e[a*3]*2e4)+","+Math.round(e[a*3+1]*2e4)+","+Math.round(e[a*3+2]*2e4),l=n.get(c);if(!l){n.set(c,[[a]]);continue}let h=l.find(([u])=>r[u*3]*r[a*3]+r[u*3+1]*r[a*3+1]+r[u*3+2]*r[a*3+2]>.15);h?h.push(a):l.push([a])}for(let a of n.values())for(let c of a)c.length>1&&o.push(c.length,...c);return Int32Array.from(o)}function A2(e,t){for(let n=0;n<t.length;n+=t[n]+1){let o=0,r=0,a=0,c=n+1+t[n];for(let h=n+1;h<c;h++){let u=t[h]*3;o+=e[u],r+=e[u+1],a+=e[u+2]}let l=1/(Math.sqrt(o*o+r*r+a*a)||1);o*=l,r*=l,a*=l;for(let h=n+1;h<c;h++){let u=t[h]*3;e[u]=o,e[u+1]=r,e[u+2]=a}}}function X5(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),r=new Int32Array(4*o.length),a=new Float64Array(r.length),c=new Float64Array(o.length);for(let l=0;l<o.length;l++){let h=n[l];o[l]=h.id,c[l]=h.blend,r.set(h.keys,l*4),a.set(h.weights,l*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:r,weights:a,blend:c}})}var $5=1/30;function u2(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let r=this.bind(o);for(;!r.next().done;);},async prepare(o,r){let a=this.bind(o),c=performance.now();for(;!a.next().done;)performance.now()-c<4||(await r(),c=performance.now())},*bind(o){let r=o.geometry,a=r.attributes.position,c=Float32Array.from(a.array),l=a.count;o.updateWorldMatrix(!0,!1);for(let M=0;M<l;M++)c[M*3+1]=-a.getZ(M),c[M*3+2]=a.getY(M);let h=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),u=new e.Vector3(1,0,0).transformDirection(h),A=new e.Vector3(u.z,0,-u.x),i=M=>.208+.12*M*M,s=new Uint8Array(l),m=Int32Array.from({length:l},(M,k)=>k),d=M=>{for(;m[M]!==M;)m[M]=m[m[M]],M=m[M];return M},g=(M,k)=>{s[M]&&s[k]&&(m[d(M)]=d(k))},p=new Map;for(let M=0;M<l;M++){M%2048||(yield);let k=c[M*3],D=c[M*3+2];if(s[M]=Math.abs(k)<.858&&D<i(k)-.012,!s[M])continue;let T=k>.704?1:0,H=Math.round(k*1e4),L=Math.round(c[M*3+1]*1e4),_=Math.round(D*1e4),F=Math.abs(H)<5e4&&Math.abs(L)<5e4&&Math.abs(_)<5e4?(((H+5e4)*100001+(L+5e4))*100001+(_+5e4))*2+T:`${H},${L},${_},${T}`;p.has(F)?g(M,p.get(F)):p.set(F,M)}let I=r.index?.array||Uint32Array.from({length:l},(M,k)=>k);for(let M=0;M<I.length;M+=3)for(let k=0;k<3;k++){!k&&!(M%6144)&&(yield);let D=I[M+k],T=I[M+(k+1)%3];c[D*3]>.704==c[T*3]>.704&&g(D,T)}let w=new Map;for(let M=0;M<l;M++){if(M%4096||(yield),!s[M])continue;let k=d(M);w.has(k)||w.set(k,[]),w.get(k).push(M)}let x=[...w.values()].filter(M=>M.length>150),b=.004,E=.003,v=new Map,f=new Uint8Array(l),y=(M,k,D)=>Math.abs(M)<5e4&&Math.abs(k)<5e4&&Math.abs(D)<5e4?((M+5e4)*100001+(k+5e4))*100001+(D+5e4):`${M},${k},${D}`,B=0;for(let M=0;M<x.length;M++)for(let k of x[M]){B++%1024||(yield),f[k]=1;let D=y(Math.floor(c[k*3]/b),Math.floor(c[k*3+1]/b),Math.floor(c[k*3+2]/b));v.has(D)||v.set(D,[]),v.get(D).push({id:k,garment:M})}for(let M=0;M<l;M++)if(s[M]&&!f[M]){B++%384||(yield);let k=c[M*3],D=c[M*3+1],T=c[M*3+2],H=Math.floor(k/b),L=Math.floor(D/b),_=Math.floor(T/b),F=-1,P=E*E;for(let N=-1;N<=1;N++)for(let G=-1;G<=1;G++)for(let O=-1;O<=1;O++)for(let V of v.get(y(H+N,L+G,_+O))||[]){let U=V.id*3,q=k-c[U],W=D-c[U+1],Y=T-c[U+2],te=q*q+W*W+Y*Y;te<P&&(P=te,F=V.garment)}F>=0&&x[F].push(M)}yield,l2(o),r.computeBoundingSphere(),o.boundingSphere=r.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let C=new Int8Array(l).fill(-1);x.forEach((M,k)=>{for(let D of M)C[D]=k});let S=this.line=Z1(r,M=>C[M]>=0);r.index&&r.setIndex(S.thin(r.index)),this.position=r.attributes.position,this.normal=r.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let Q=[];for(let M of x){let k=1/0,D=-1/0,T=1/0;for(let V of M)k=Math.min(k,c[V*3]),D=Math.max(D,c[V*3]),T=Math.min(T,c[V*3+2]);let H=h.getMaxScaleOnAxis(),L=(D-k)*H,_=Math.max(5,Math.ceil(L/.09)+1),F=Math.max(5,Math.ceil((i((k+D)/2)-T)*H/.09)+1),P=[],N=new e.Vector3;for(let V=0;V<F;V++)for(let U=0;U<_;U++){let q=k+(D-k)*U/(_-1),W=V/(F-1);N.set(q,0,i(q)+(T-i(q))*W).applyMatrix4(h),P.push(...N.toArray())}let G=new Bi({nx:_,ny:F,positions:P,pins:[0,_-1]}),O=[];for(let V of M){B++%1024||(yield);let U=c[V*3],q=c[V*3+2],W=Math.max(0,Math.min(_-1.00001,(U-k)/(D-k)*(_-1))),Y=Math.max(0,Math.min(F-1.00001,(i(U)-q)/(i(U)-T)*(F-1))),te=Math.floor(W),oe=Math.floor(Y),ae=W-te,$=Y-oe,ee=[oe*_+te,oe*_+te+1,(oe+1)*_+te,(oe+1)*_+te+1],Z=[(1-ae)*(1-$),ae*(1-$),(1-ae)*$,ae*$],ie=(i(U)-q)*H,ce=Math.min(1,Math.max(0,(ie-.03)/.09));O.push({id:V,keys:ee,weights:Z,blend:ce})}this.garments.push({patch:G,binding:O,normal:A}),Q.push({ids:M,w:(D-k)*H,x:(k+D)/2,at:V=>[(c[V*3]-k)*H,(i(c[V*3])-c[V*3+2])*H]})}yield;let R=Y1(l,Q.sort((M,k)=>M.x-k.x),r.index?.array),z=Q.map(M=>{let k=Math.ceil(M.w*100)+1,D=new Float64Array(k),T=new Uint16Array(k);for(let H of M.ids)if(R[H*4+1]<900){let _=Math.min(k-1,Math.floor(R[H*4]/100));D[_]+=R[H*4+2],T[_]++}return H=>{let L=H*100-.5,_=Math.floor(L),F=P=>{for(let N=0;N<9;N++)for(let G of[P-N,P+N])if(G>=0&&G<k&&T[G])return D[G]/T[G];return 0};return F(_)+(F(_+1)-F(_))*(L-_)}});for(let M of S.strays){let k=-1,D=null,T=.1;Q.forEach((H,L)=>{let _=H.at(M),F=Math.max(-_[0],_[0]-H.w,0);(F<T||F===T&&k>=0&&H.w<Q[k].w)&&(T=F,k=L,D=[Math.min(H.w,Math.max(0,_[0])),Math.max(0,_[1])])}),k>=0&&(R[M*4]=D[0]*1e4,R[M*4+1]=D[1]*1e4,R[M*4+2]=z[k](D[0]),R[M*4+3]=k+2)}r.setAttribute("aCloth",new e.BufferAttribute(R,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((M,k)=>M+k.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let r;try{r=new Worker(o.url,{type:"module"})}catch(A){console.warn("cloth worker unavailable, solving on the main thread",A);return}let a=this.mesh.geometry,c=a.index?Int32Array.from(a.index.array):Int32Array.from({length:this.position.count},(A,i)=>i);r.onmessage=A=>{let i=A.data;if(i.type==="ready"){this.affected=i.affected,this.normal.array.set(i.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(i.type==="result"){let s=new Float32Array(i.data),m=s.length,d=this.from;if(!this.to)this.from=s.slice();else if(this.alpha===1)this.from=this.to;else{let I=this.from,w=this.to,x=this.alpha;for(let b=0;b<m;b++)I[b]+=(w[b]-I[b])*x;d=w}let g=performance.now(),p=this.lastResultAt?(g-this.lastResultAt)/1e3:0;this.lastResultAt=g,this.to=s,this.alpha=0,this.blendDt=Math.max(i.dt||0,Math.min(p,.25),.001),this.buffer=d?d.buffer:null,this.inFlight=!1,this.lastMaxStretch=i.maxStretch}},r.onerror=A=>{console.warn("cloth worker failed, solving on the main thread",A.message||A),this.worker=null,this.workerReady=!1,this.inFlight=!1};let l=Float32Array.from(this.rest),h=X5(this),u=[c.buffer,l.buffer];for(let A of h)u.push(A.keys.buffer,A.weights.buffer,A.blend.buffer,A.ids.buffer);r.postMessage({type:"init",rest:l,index:c,garments:h,dir:o.dir,top:o.top},u),this.worker=r,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+o,$5);let c=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(c&&this.ran>8)){let[l,h]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:l,adv:h,buffer:u},u?[u]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),c)return;let l=this.from,h=this.to,u=this.alpha,A=this.position.array,i=this.normal.array,s=this.affected;for(let m=0;m<s.length;m++){let d=s[m]*3,g=m*6;A[d]=l[g]+(h[g]-l[g])*u,A[d+1]=l[g+1]+(h[g+1]-l[g+1])*u,A[d+2]=l[g+2]+(h[g+2]-l[g+2])*u;let p=l[g+3]+(h[g+3]-l[g+3])*u,I=l[g+4]+(h[g+4]-l[g+4])*u,w=l[g+5]+(h[g+5]-l[g+5])*u,x=Math.sqrt(p*p+I*I+w*w)||1;i[d]=p/x,i[d+1]=I/x,i[d+2]=w/x}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let r=this.position.array,a=this.normal.array;for(let{patch:c,binding:l}of this.garments){c.step(o,t);for(let{id:h,keys:u,weights:A,blend:i}of l)for(let s=0;s<3;s++){let m=0;for(let d=0;d<4;d++)m+=(c.x[u[d]*3+s]-c.rest[u[d]*3+s])*A[d];r[h*3+s]=this.rest[h*3+s]+m*i,a[h*3+s]=this.restNormal[h*3+s]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),A2(this.normal.array,this.joined||=f2(this.rest,this.mesh.geometry.index.array))}}}function d2({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new X(.9207,.3903,0)}},a=e;function c(w,x){let b=Math.sin(w*127.1+x*311.7)*43758.5453;return b-Math.floor(b)}let l=new Float64Array(256*6).fill(NaN);function h(w,x,b){l[w]=x,l[w+1]=b,l[w+2]=c(x,b),l[w+3]=c(x+1,b),l[w+4]=c(x,b+1),l[w+5]=c(x+1,b+1)}function u(w,x){let b=((x&15)*16+(w&15))*6;return(l[b]!==w||l[b+1]!==x)&&h(b,w,x),b+2}function A(w,x){let b=Math.floor(w),E=Math.floor(x),v=w-b,f=x-E;v=v*v*(3-2*v),f=f*f*(3-2*f);let y=u(b,E),B=l[y],C=l[y+1],S=l[y+2],Q=l[y+3];return(B*(1-v)+C*v)*(1-f)+(S*(1-v)+Q*v)*f}let i=Hs.toHalfFloat;function s(){let w=0,x=0;for(;w===0;)w=Math.random();for(;x===0;)x=Math.random();return Math.sqrt(-2*Math.log(w))*Math.cos(2*Math.PI*x)}let m={x:NaN,y:NaN,z:NaN},d={dir:new Ce(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(w){let b=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*w+b*Math.sqrt(w)*s(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*w,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(w,x,b,E){return m.x=w,m.y=x,m.z=b,this.atPoint(m,E)},atPoint({x:w,y:x,z:b},E){let v=this.dir,f=w*v.x+b*v.y-this.adv,y=-w*v.y+b*v.x,B=A(f*.04,y*.1),C=A(f*.17+7.3,y*.24-3.1),S=.45+1*B+.35*(C-.5),Q=.55+.45*Math.min(Math.max((x-a+.4)/5,0),1),R=this.U*S*Q,z=(C-.5)*.45,M=Math.cos(z),k=Math.sin(z);return E.x=R*(v.x*M-v.y*k),E.y=R*(v.x*k+v.y*M),E}},g={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new Ce},uSize:{value:new Ce(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(w){this.box=w;let x=this.W*this.H;this.d=new Float32Array(x*2),this.v=new Float32Array(x*2),this.w0=new Float32Array(x);for(let b=0;b<this.H;b++)for(let E=0;E<this.W;E++)this.w0[b*this.W+E]=2*Math.PI*(1.15+.09*(A(E*.11,b*.13)-.5));this.data=new Uint16Array(x*4),this.tex=new Jo(this.data,this.W,this.H,_o,zo),this.tex.minFilter=this.tex.magFilter=$t,this.tex.wrapS=this.tex.wrapT=Ia,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(w.min.x,w.min.z),this.uSize.value.set(w.max.x-w.min.x,w.max.z-w.min.z)},step(w){if(!this.box)return;let{W:x,H:b,d:E,v,w0:f,data:y}=this,B=this.uSize.value.x/x,C=this.uSize.value.y/b,S=this.uMin.value.x,Q=this.uMin.value.y,R=.38,z=.7,M=.16,k=3,D=d.dir.x,T=d.dir.y,H=d.adv,L=d.U,_=.55+.45*Math.min(Math.max((a+.4-a+.4)/5,0),1),F=NaN,P=NaN,N=0,G=0,O=0,V=0,U=NaN,q=NaN,W=0,Y=0,te=0,oe=0;for(let ae=0;ae<b;ae++){let $=Q+(ae+.5)*C,ee=$*T,Z=$*D;for(let ie=0;ie<x;ie++){let ce=ae*x+ie,re=ce*2,ge=S+(ie+.5)*B,Ae=ge*D+ee-H,be=-ge*T+Z,ye=Ae*.04,we=be*.1,Re=Math.floor(ye),Me=Math.floor(we);if(ye-=Re,we-=Me,ye=ye*ye*(3-2*ye),we=we*we*(3-2*we),Re!==F||Me!==P){F=Re,P=Me;let at=u(Re,Me);N=l[at],G=l[at+1],O=l[at+2],V=l[at+3]}let se=(N*(1-ye)+G*ye)*(1-we)+(O*(1-ye)+V*ye)*we;if(ye=Ae*.17+7.3,we=be*.24-3.1,Re=Math.floor(ye),Me=Math.floor(we),ye-=Re,we-=Me,ye=ye*ye*(3-2*ye),we=we*we*(3-2*we),Re!==U||Me!==q){U=Re,q=Me;let at=u(Re,Me);W=l[at],Y=l[at+1],te=l[at+2],oe=l[at+3]}let fe=(W*(1-ye)+Y*ye)*(1-we)+(te*(1-ye)+oe*ye)*we,xe=L*(.45+1*se+.35*(fe-.5))*_,_e=(fe-.5)*.45,ke=Math.cos(_e),rt=Math.sin(_e),ve=xe*(D*ke-T*rt),He=xe*(D*rt+T*ke),Ie=Math.sqrt(ve*ve+He*He),qe=f[ce],J=ie>0?re-2:re,ue=ie<x-1?re+2:re,Se=ae>0?re-2*x:re,Ne=ae<b-1?re+2*x:re,De=E[J]+E[ue]+E[Se]+E[Ne]-4*E[re],ct=E[J+1]+E[ue+1]+E[Se+1]+E[Ne+1]-4*E[re+1],it=z*Ie*ve-qe*qe*E[re]-2*R*qe*v[re]+k*De,Ze=z*Ie*He-qe*qe*E[re+1]-2*R*qe*v[re+1]+k*ct;v[re]+=it*w,v[re+1]+=Ze*w,E[re]+=v[re]*w,E[re+1]+=v[re+1]*w;let Ft=Math.sqrt(E[re]*E[re]+E[re+1]*E[re+1]);Ft>M&&(E[re]*=M/Ft,E[re+1]*=M/Ft),y[ce*4]=i(E[re]),y[ce*4+1]=i(E[re+1]),y[ce*4+2]=i(Ie)}}this.tex.needsUpdate=!0}},p=new Ce,I=u2(Ge,(w,x,b)=>(d.at(w,x,b,p),[p.x,p.y]),n?null:{url:t,dir:d.dir.toArray(),top:a,state:()=>[d.U,d.adv]});return{WIND:r,Wind:d,Grass:g,Cloth:I}}function h2({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),r=n&&n.querySelector(".pct"),a=-1,c=0,l=0,h=0,u="loading",A=m=>{if(!Number.isFinite(m))return;c=Math.max(c,Math.min(1,m));let d=c===1?100:Math.min(99,Math.round(c*100));d!==a&&(a=d,n?.report?.(d),o&&(o.style.transform="scaleX("+d/100+")"),r&&(r.textContent=d+"%"),n&&n.setAttribute("aria-valuenow",String(d)))},i=m=>{Number.isFinite(m)&&(l=Math.max(l,m),A(l))},s=m=>{clearInterval(h),h=setInterval(()=>{if(c>=m-5e-4){clearInterval(h);return}A(Math.max(l,c+(m-c)*.08))},120)};return A(.02),e(m=>{if(m.type==="progress"&&m.total)i(.02+.43*Math.min(1,m.loaded/m.total));else if(m.type==="stage"){let d={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[m.stage];d&&typeof m.frac=="number"?(clearInterval(h),i(d[0]+(d[1]-d[0])*Math.min(1,m.frac))):d&&(i(d[0]),s(m.stage==="warming"?.855:d[1]))}else m.type==="ready"&&(clearInterval(h),i(1))}),addEventListener("message",m=>{m.origin!==location.origin||m.source!==window.parent||!m.data||u==="done"||m.data.isola==="progress"&&typeof m.data.f=="number"&&i(Math.min(.99,m.data.f))}),{ready(){u!=="done"&&(u="done",clearInterval(h),t())},get state(){return u}}}var Z5=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),m2=e=>Math.atan2(Math.sin(e),Math.cos(e)),p2=1.9;function g2({camera:e,canvas:t,FLY:n,moving:o,groundY:r,trunk:a,onChange:c,enabled:l}){let h={eye:.62,yawOff:null,pitch:.035},u=()=>{if(h.yawOff!==null)return h.yawOff;let _=Math.min(1,Math.max(0,(innerWidth/innerHeight-1)/1.4));return-2.65+.3*_*_*(3-2*_)},A=null,i=[],s="free",m=null,d=new r1,g=new Ce,p=new X;function I(_){_.updateWorldMatrix(!0,!1);let F=_.geometry;F.boundingBox||F.computeBoundingBox();let P=F.boundingBox.clone(),N=F.attributes.position,G=-1/0,O=new X,V=(P.max.x-P.min.x)*.2,U=(P.min.z+P.max.z)/2;if(N&&N.array)for(let te=0;te<N.count;te++)O.fromBufferAttribute(N,te),Math.abs(O.x)<V&&O.z>U&&O.y>G&&(G=O.y);Number.isFinite(G)||(G=P.min.y+(P.max.y-P.min.y)*.4);let q=_.matrixWorld.clone(),W=new X(0,G,U+(P.max.z-U)*.15).applyMatrix4(q),Y=new X().setFromMatrixColumn(q,2);Y.y=0,Y.normalize(),A={mat:q,inv:q.clone().invert(),bb:P,seat:W,fwd:Y}}function w(_,F=0){_.updateWorldMatrix(!0,!1);let P=_.geometry;P.boundingBox||P.computeBoundingBox();let N=P.boundingBox.clone();F&&N.expandByScalar(-F),i.push({inv:_.matrixWorld.clone().invert(),bb:N})}let x=new X,b=new X,E=new lt,v=new Gi,f=new X;function y(_,F,P,N,G){if(x.copy(P.origin).applyMatrix4(_),b.copy(P.direction).transformDirection(_),E.copy(F),N){let O=new X().setFromMatrixColumn(G,0).length(),V=new X().setFromMatrixColumn(G,1).length(),U=new X().setFromMatrixColumn(G,2).length();E.min.x-=N/O,E.max.x+=N/O,E.min.y-=N/V,E.max.y+=N/V,E.min.z-=N/U,E.max.z+=N/U}return v.set(x,b),v.intersectBox(E,f)?f.applyMatrix4(_.clone().invert()).distanceTo(P.origin):1/0}function B(_,F,P){if(!A||!l())return!1;let N=t.getBoundingClientRect();g.set((_-N.left)/N.width*2-1,-((F-N.top)/N.height)*2+1),e.updateMatrixWorld(),d.setFromCamera(g,e);let G=d.ray,O=A.seat.distanceTo(G.origin),V=N.height/2/Math.tan(e.fov*Math.PI/360),U=Math.max(.05,(P?14:4)*O/V),q=y(A.inv,A.bb,G,U,A.mat);if(!Number.isFinite(q))return!1;for(let W of i)if(y(W.inv,W.bb,G,0,null)<q-.3)return!1;if(a()){let W=a(),Y=G.origin.x-W.x,te=G.origin.z-W.z,oe=G.direction.x,ae=G.direction.z,$=oe*oe+ae*ae,ee=2*(Y*oe+te*ae),Z=Y*Y+te*te-.6*.6,ie=ee*ee-4*$*Z;if($>1e-9&&ie>0){let ce=(-ee-Math.sqrt(ie))/(2*$);if(ce>0&&ce<q-.3&&G.origin.y+G.direction.y*ce<W.top)return!1}}return!0}function C(){return{pos:A.seat.clone().add(p.set(0,h.eye,0)),yaw:m2(Math.atan2(-A.fwd.x,-A.fwd.z)+u()),pitch:h.pitch}}function S(){let _=p.set(-Math.sin(n.yaw),0,-Math.cos(n.yaw)),F=A.seat.clone().applyMatrix4(A.inv),P=_.clone().transformDirection(A.inv),N=new X;A.mat.decompose(new X,new Zt,N);let G=1/0;for(let U of["x","z"])Math.abs(P[U])>1e-6&&(G=Math.min(G,((P[U]>0?A.bb.max[U]+p2/N[U]:A.bb.min[U]-p2/N[U])-F[U])/P[U]));let O=F.addScaledVector(P,G).applyMatrix4(A.mat).addScaledVector(_,.35),V=a();if(V){let U=O.x-V.x,q=O.z-V.z,W=Math.hypot(U,q);if(W<V.r+.2){let Y=(V.r+.2)/Math.max(W,.001);O.x=V.x+U*Y,O.z=V.z+q*Y}}return O.y=Math.max(1.2,r(O.x,O.z)+1.8),{pos:O,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}function Q(_,F,P){m={from:{pos:e.position.clone(),yaw:n.yaw,pitch:n.pitch},to:_,t:0,T:F,next:P,lift:P==="seated"?Math.min(3,e.position.distanceTo(_.pos)*.06):0}}function R(_){if(!A||s==="in"||s==="seated")return;let F=C(),P=e.position.distanceTo(F.pos);s="in",c(!0),Q(F,_?0:Math.min(4.2,1.5+P/45),"seated"),_&&M(0)}function z(){s!=="seated"&&s!=="in"||(s="out",c(!1),Q(S(),1,"free"))}function M(_){if(s!=="free"){if((s==="seated"||s==="in")&&o()&&z(),n.vel.set(0,0,0),m){m.t+=_;let F=m.T>0?Z5(m.t/m.T):1,P=m.from,N=m.to;e.position.lerpVectors(P.pos,N.pos,F),e.position.y+=m.lift*Math.sin(Math.PI*F),n.yaw=P.yaw+m2(N.yaw-P.yaw)*F,n.pitch=P.pitch+(N.pitch-P.pitch)*F,n.lookX=n.lookY=0,e.rotation.set(n.pitch,n.yaw,0,"YXZ"),F>=1&&(s=m.next,m=null);return}s==="seated"&&(e.position.copy(C().pos),n.pitch=Math.max(-.2,Math.min(.55,n.pitch)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let k=null,D=0,T=0,H=!1;t.addEventListener("pointerdown",_=>{_.isPrimary&&_.button===0&&(k={id:_.pointerId,x:_.clientX,y:_.clientY,t:performance.now()})}),addEventListener("pointerup",_=>{let F=k;if(k=null,!F||_.pointerId!==F.id)return;let P=_.pointerType!=="mouse",N=P?12:6;Math.hypot(_.clientX-F.x,_.clientY-F.y)>N||performance.now()-F.t>600||s==="free"&&B(_.clientX,_.clientY,P)&&R(!1)}),t.addEventListener("pointermove",_=>{if(_.pointerType!=="mouse"||_.buttons){H&&L(!1);return}let F=_.clientX,P=_.clientY,N=()=>{D=performance.now(),L(s==="free"&&B(F,P,!1))};clearTimeout(T),performance.now()-D>60?N():T=setTimeout(N,60)}),t.addEventListener("pointerleave",()=>L(!1));function L(_){_!==H&&(H=_,document.body.classList.toggle("over-bench",_))}return{addBench:I,addOccluder:w,tick:M,sit:R,stand:z,holds:()=>s!=="free",release(){s!=="free"&&(s="free",m=null,c(!1))},get state(){return s},get info(){return A&&{seat:A.seat.toArray(),fwd:A.fwd.toArray(),ground:r(A.seat.x,A.seat.z)}},LOOK:h}}function v2(e,t){let n=e.matrixWorld.clone().invert(),o=new Ye,r=ec(n),a=new lo,c=new lt,l=new X,h=new X,u=[],A=new WeakMap;function i(p){if(!p.isPerspectiveCamera||p.isArrayCamera||!e.visible)return 0;p.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,p.matrixWorld),l.setFromMatrixPosition(o);let I=l.z>t.z[1]?1:l.z<t.z[0]?-1:0;if(!I||l.y<.2||l.y>3.2)return 0;let w=t.z[I>0?1:0];if(Math.abs(l.z-w)>5)return 0;o.multiply(p.projectionMatrixInverse);for(let x=0;x<4;x++)if(h.set(x&1?1:-1,x&2?1:-1,-1).applyMatrix4(o),(h.z-w)*I<.1||(h.sub(l),h.z*I>=0)||(h.multiplyScalar((w-.4*I-l.z)/h.z).add(l),!(h.x>t.x[0]+.6&&h.x<t.x[1]-.6&&h.y>-.35&&h.y<3.3)))return 0;return I}function s(p){p?.visible&&(p.visible=!1,u.push(p))}function m(p,I){if(!p.visible||p.castShadow||!p.geometry.boundingBox)return;let w=A.get(p);w||(p.updateWorldMatrix(!0,!1),w=p.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,p.matrixWorld)),A.set(p,w)),(I>0?w.max.z<t.z[1]-1.5:w.min.z>t.z[0]+1.5)&&s(p)}function d(p,I,w,x,b){let E=i(p);if(E){if(s(I),b){o.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse).multiply(e.matrixWorld),a.setFromProjectionMatrix(o);let v=t.z[E>0?1:0],f=(y,B)=>{!y.visible||!y.geometry.boundingBox||(c.copy(r.local(y,B)),E>0?c.min.z=Math.max(c.min.z,v-.45):c.max.z=Math.min(c.max.z,v+.45),(c.isEmpty()||!a.intersectsBox(c))&&r.omit(y))};for(let{mesh:y,drift:B}of b)f(y,B);for(let y of w)f(y.mesh,1.05);for(let y of x)for(let B of y.meshes)f(B,1.05);return}for(let v of w)m(v.mesh,E);for(let v of x)for(let f of v.meshes)m(f,E)}}function g(){for(r.end();u.length;)u.pop().visible=!0}return{covered:i,begin:d,end:g}}var ey="6.0.21",ty="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function x2(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var B2=typeof window>"u";function oy(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),r=n?parseInt(n[1],10):void 0,a=o?parseInt(o[1],10):void 0;return r!==void 0&&a!==void 0?r>=7&&a>r?a:r:r??a}var dr=(()=>{if(B2)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),r=t==="iPad"||t==="MacIntel"&&n>0,a=/android/i.test(e),c=oy(e,o||r);return{isIpad:r,isMobile:a||o||r,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:c}})(),y2=34962;function ny(e,t,n){if(!n)return[t];let o="801621810",r="8016218135",a="80162181161",c=dr?.isIpad?[["a7",a,12],["a8",r,15],["a8x",r,15],["a9",r,15],["a9x",r,15],["a10",r,15],["a10x",r,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",a,12],["a8",r,12],["a9",r,15],["a10",r,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(dr?.iOSVersion!==void 0&&dr.iOSVersion>=14)){let l=iy(e);if(l==="80162181255")c=c.filter(([,,h])=>h>=14);else{let h=c.filter(([,u])=>u===l);h.length&&(c=h)}}return c=sy(c,dr?.iOSVersion,!!dr?.isIpad),c.map(([l])=>`apple ${l} gpu`)}var ry=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function ay(e,t){let n=ry.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function sy(e,t,n){if(!t)return e;let o=ay(t,n);return o?e.filter(([r])=>{if(r.startsWith("m"))return!0;let a=/^a(\d+)/.exec(r);return a?parseInt(a[1],10)>=o:!0}):e}function iy(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let r=e.createBuffer();e.bindBuffer(y2,r),e.bufferData(y2,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let a=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(a,3,5126,!1,0,0),e.enableVertexAttribArray(a),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let c=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,c),e.deleteProgram(o),e.deleteBuffer(r),c.join("")}function cy(e,t,n){return t==="apple gpu"?ny(e,t,n):[t]}function Ii(e){"@babel/helpers - typeof";return Ii=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Ii(e)}function ly(e,t){if(Ii(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(Ii(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function fy(e){var t=ly(e,"string");return Ii(t)=="symbol"?t:t+""}function Ay(e,t,n){return(t=fy(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var w2=class extends Error{constructor(...e){super(...e),Ay(this,"name","OutdatedBenchmarksError")}};function uy(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var zf=[],E2=[];function dy(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,r=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(r-1);)o--,r--;let a=0;for(;a<o&&e.charCodeAt(a)===t.charCodeAt(a);)a++;if(o-=a,r-=a,o===0)return r;let c,l=0,h,u,A=0,i=0;for(;A<o;)E2[A]=e.charCodeAt(a+A),zf[A]=++A;for(;i<r;)for(c=t.charCodeAt(a+i),h=i++,l=i,A=0;A<o;A++)u=c===E2[A]?h:h+1,h=zf[A],l=zf[A]=h>l?u>l?l+1:u:u>h?h+1:u;return l}function hy(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function my(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function py(e){return e!=null}var I2=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:r=!1,benchmarksURL:a=`https://unpkg.com/@pmndrs/detect-gpu@${ey}/dist/benchmarks`}={})=>{let c={},l=!1;if(B2)return{tier:0,type:"SSR"};let{isIpad:h=!!dr?.isIpad,isMobile:u=!!dr?.isMobile,screenSize:A=window.screen,loadBenchmarks:i=async v=>{let[f,...y]=await fetch(`${a}/${v}`).then(B=>B.json());if(parseInt(f.split(".")[0],10)<4)throw new w2("Detect GPU benchmark data is out of date. Please update to version 4x");return y}}=n,{renderer:s}=n,m=v=>{let f=u?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let y of f)if(v.includes(y))return y};async function d(v){let f=m(v);if(!f)return;let y=`${u?"m":"d"}-${f}${h?"-ipad":""}.json`,B=c[y]=c[y]??i(y),C;try{C=await B}catch(P){if(P instanceof w2)throw P;l=!0;return}let S=uy(v),Q=C.filter(([,P])=>P===S);Q.length||(Q=C.filter(([P])=>P.includes(v)));let R=Q.length;if(R===0)return;let z=hy(v),[M,,,,k]=R>1?Q.map(P=>[P,dy(z,P[2])]).sort(([,P],[,N])=>P-N)[0][0]:Q[0],D=Number.MAX_VALUE,T,{devicePixelRatio:H}=window,L=A.width*H*A.height*H;for(let P of k){let[N,G]=P,O=N*G,V=Math.abs(L-O);V<D&&(D=V,T=P)}if(!T)return;let[,,_,F]=T;return[D,_,M,F]}let g=(v,f,y,B,C)=>({device:C,fps:B,gpu:y,isMobile:u,tier:v,type:f}),p,I="";if(s)s=x2(s),p=[s];else{let v=o||my(dr?.isSafari12,r);if(!v)return g(0,"WEBGL_UNSUPPORTED");let f=dr?.isFirefox?null:v.getExtension("WEBGL_debug_renderer_info");if(s=f?v.getParameter(f.UNMASKED_RENDERER_WEBGL):v.getParameter(v.RENDERER),!s)return g(1,"FALLBACK");I=s,s=x2(s),p=cy(v,s,u)}if(!u&&s==="apple gpu")return g(b2(60,t),"BENCHMARK","apple m-series",60);let w=(await Promise.all(p.map(d))).filter(py).sort(([v=Number.MAX_VALUE,f],[y=Number.MAX_VALUE,B])=>v===y?f-B:v-y);if(!w.length){let v=s.replace(/,/g,""),f=ty.find(y=>v.includes(y));return f?g(0,"BLOCKLISTED",f):l?g(1,"BENCHMARK_FETCH_FAILED",`${s} (${I})`):g(1,"FALLBACK",`${s} (${I})`)}let[,x,b,E]=w[0];return x===-1?g(0,"BLOCKLISTED",b,x,E):g(b2(x,u?e:t),"BENCHMARK",b,x,E)};function b2(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var _f=5e4,C2=e=>e.isInterleavedBufferAttribute?e.data:e,Lf=e=>{let t=e.getWorldScale(new X);return Math.max(t.x,t.y,t.z)||1};function S2(e,t){let n=new Set;for(let r of t){for(let a of Object.values(r.geometry.attributes))n.add(C2(a));r.geometry.index&&n.add(r.geometry.index)}let o=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(a=>n.has(C2(a)))&&o.push(r)}),o}function M2(e,t,{workerUrl:n,ratio:o=.2,error:r=.03,far:a=null,farOnly:c=[],keep:l=new Set}){return new Promise((h,u)=>{let A;try{A=new Worker(n,{type:"module"})}catch(p){u(p);return}let i=[],s=performance.now(),m=0,d=(p,I,w,x)=>{let b=p.geometry,E=b.index,v=b.attributes.position;if(!E||!E.array||!v||b.groups.length)return;let f=v.count,y=new Float32Array(f*3);for(let C=0;C<f;C++)y[C*3]=v.getX(C),y[C*3+1]=v.getY(C),y[C*3+2]=v.getZ(C);let B=new Uint32Array(E.array);i.push({id:m,o:p,level:I,before:B.length/3,n:f}),A.postMessage({id:m++,index:B,positions:y,target:Math.max(3,Math.floor(B.length*w/3)*3),error:x/Lf(p),lock:I==="near"},[B.buffer,y.buffer])};for(let p of e)d(p,"near",p.userData.lightenRatio||o,p.userData.lightenError||r),a&&d(p,"far",a.ratio,a.error);if(a)for(let p of c)d(p,"far",a.ratio,a.error);if(!i.length){A.terminate(),h([]);return}let g=new Map;A.onerror=p=>{A.terminate(),u(p.error||new Error(p.message))},A.onmessage=({data:{id:p,index:I}})=>{if(g.set(p,I),g.size<i.length)return;A.terminate();for(let b of t)b.geometry.dispose();let w=new Map;for(let b of i){let E=g.get(b.id),v=new Be(b.n<=65536?new Uint16Array(E):E,1),f=b.o.userData.lod||(b.o.userData.lod={near:b.o.geometry.index,far:null,on:"near"});b.level==="near"?(b.o.geometry.setIndex(v),f.near=v):f.far=v;let y=w.get(b.o)||w.set(b.o,[b.o.name,b.before,b.before,b.before]).get(b.o);y[b.level==="near"?2:3]=E.length/3}for(let b of t)l.has(b.geometry)||La(b,new Set);let x=[...w.values()];x.forEach(b=>b.push(Math.round(performance.now()-s))),h(x)}})}function Q2(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,r=new Float32Array(o*3);for(let a=0;a<o;a++)r[a*3]=n.getX(a),r[a*3+1]=n.getY(a),r[a*3+2]=n.getZ(a);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n:o,scale:Lf(t)}})}function R2(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:r=null}){return new Promise((a,c)=>{let l;try{l=new Worker(t,{type:"module"})}catch(s){c(s);return}let h=performance.now(),u=new Map,A=[];for(let s of e)if(s.before=s.index.length/3,A.push({j:s,ratio:n,error:o}),r)for(let m of r.errors)A.push({j:s,ratio:0,error:m,fine:!0});let i=A.length;if(!i){l.terminate(),a([]);return}l.onerror=s=>{l.terminate(),c(s.error||new Error(s.message))},l.onmessage=({data:{id:s,index:m}})=>{let{j:d,error:g,fine:p}=A[s],I=new Be(d.n<=65536?new Uint16Array(m):m,1),w=u.get(d)||u.set(d,[d.o.name,d.before,0]).get(d),x=d.o.userData.lod||(d.o.userData.lod={near:d.o.geometry.index,far:null,on:"near"});if(p?((w.fine||={})[g]=m.length/3,m.length<x.near.count/2&&((x.fine||=[]).push({error:g,index:I}),x.fine.sort((b,E)=>b.error-E.error))):(x.far=I,w[2]=m.length/3),--i===0){if(l.terminate(),r)for(let{o:E}of e){let{near:v,fine:f}=E.userData.lod;f&&vy(E,r.moving.includes(E)?f.at(-1).index:v)}let b=[...u.values()];b.forEach(E=>E.push(Math.round(performance.now()-h))),a(b)}},A.forEach(({j:s,ratio:m,error:d},g)=>{let p=A[g+1]?.j!==s,I=p?s.index:s.index.slice(),w=p?s.positions:s.positions.slice();l.postMessage({id:g,index:I,positions:w,target:Math.max(3,Math.floor(s.before*m)*3),error:d/s.scale,lock:!1},[I.buffer,w.buffer]),p&&(s.index=s.positions=null)})})}var gy=e=>{let t=e.getWorldScale(new X),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function Ff(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,r=a=>{let c=new Float32Array(o*a.itemSize);for(let l=0,h=0;l<o;l++)for(let u=0;u<a.itemSize;u++)c[h++]=a.getComponent(l,u);return c};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:r(n.attributes.position),scale:Lf(t),stretch:gy(t),attributes:Object.keys(n.attributes).filter(a=>a!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(a)).map(a=>({name:a,size:n.attributes[a].itemSize,array:r(n.attributes[a])}))}})}function Hf(e,t=3e3,n=()=>!1){let o=new Map,r=[];return e.traverse(a=>{a.isMesh&&o.set(a.geometry,(o.get(a.geometry)||0)+1)}),e.traverse(a=>{let c=a.geometry;!a.isMesh||!a.frustumCulled||/grass/.test(a.name)||a.isSkinnedMesh||a.isInstancedMesh||a.isBatchedMesh||c.isInstancedBufferGeometry||Array.isArray(a.material)||!c.index||(a.userData.lod?.near||c.index).count<t*3||c.groups.length||c.morphAttributes.position||c.drawRange.start||c.drawRange.count!==1/0||a.onBeforeRender!==Qa.prototype.onBeforeRender||o.get(c)>1||c.userData.dynamic||a.userData.dynamic||a.userData.lod?.fine||Object.values(c.attributes).some(l=>l.isInstancedBufferAttribute||l.usage===Sa)||n(a)||r.push(a)}),r}function k2(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((r,a)=>{if(!e.length){r([]);return}let c;try{c=new Worker(t,{type:"module"})}catch(i){a(i);return}let l=[],h=performance.now(),u=0,A=()=>{let{o:i,index:s,positions:m,attributes:d,scale:g,stretch:p}=e[u];c.postMessage({mesh:{index:s,positions:m,attributes:d,scale:g,stretch:p,errors:n,keep:i.userData.keepThin??.5}})};c.onerror=i=>{c.terminate(),a(i.error||new Error(i.message))},c.onmessage=({data:i})=>{let s=e[u],m=s.o.userData.lod||={near:s.o.geometry.index,far:null,on:"near"},d=m.near.count,g=[s.o.name,s.index.length/3,d/3];i.forEach((p,I)=>{p.length>d/1.5||(d=p.length,g.push(d/3),(m.fine||=[]).push({error:n[I],index:new Be(s.n<=65536?new Uint16Array(p):p,1)}))}),l.push(g),o(s),s.index=s.positions=s.attributes=null,++u<e.length?A():(c.terminate(),l.ms=Math.round(performance.now()-h),r(l))},A()})}function vy(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function ua({at:e=80,back:t=65}){let n=[],o=new X,r=new X;function a(s){s.geometry.boundingSphere||s.geometry.computeBoundingSphere(),n.push(s)}let c=!1;function l(s){c=!1;for(let m of n){let d=m.userData.lod;if(!d||!d.far)continue;o.copy(m.geometry.boundingSphere.center).applyMatrix4(m.matrixWorld),m.getWorldScale(r);let g=o.distanceTo(s.position)-m.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);d.on==="near"&&g>e?(m.geometry.setIndex(d.far),d.on="far",c=!0):d.on==="far"&&g<t&&(m.geometry.setIndex(d.near),d.on="near",c=!0)}}function h(s){return l(s),c}function u(){for(let s of n){let m=s.userData.lod;m&&m.far&&m.on==="near"&&s.geometry.setIndex(m.far)}}function A(){for(let s of n){let m=s.userData.lod;if(m&&m.far&&m.on==="near"){let d=m.drawn||m.near;s.geometry.index!==d&&s.geometry.setIndex(d)}}}function i(s,m,d=1/3){for(let g of n){let p=g.userData.lod;if(!p.fine)continue;o.copy(g.geometry.boundingSphere.center).applyMatrix4(g.matrixWorld),g.getWorldScale(r);let I=o.distanceTo(s.position)-g.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),w=p.on==="far"?p.far:p.near;for(let{error:x,index:b}of p.fine)b.count<w.count&&I>(p.drawn===b?.9:1)*x*m/d&&(w=b);p.drawn=w,g.geometry.index!==w&&g.geometry.setIndex(w)}}return{add:a,update:h,meshes:n,mirror:u,main:A,eye:i}}var xr=typeof WebAssembly=="object"&&Z0.supported,xn=xr?Z0:Ho;xr||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var an="v756",eA="v399",U2,xy=new Promise(e=>{U2=e}),ht=new URLSearchParams(location.search).has("dev");ht&&document.body.classList.add("dev");var q2=Promise.resolve(Yh).then(iu),Xe=new URLSearchParams(location.search),Fr=matchMedia("(hover: none) and (pointer: coarse)").matches,dt={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=dt;dt.slim=A1;var Fe=(()=>{try{return new qA({powerPreference:Fr?"high-performance":"default",antialias:Xe.has("aa"),preserveDrawingBuffer:Xe.has("capture")})}catch(e){throw Ar("This browser could not start WebGL 2 for the island."),e}})(),{WORLD_URL:V2,GLB_URL:K2,GLB_ABS:Of,GLB_BYTES:z2,MEADOW_URL:yy,MEADOW_ABS:Y2,MEADOW_SOURCE:tA,MEADOW_REST_URL:wy,MEADOW_REST_ABS:j2}=T1(Xe,ht,Fr&&xr);window.WORLD_URL=V2;Fr&&Qf(Fe,4);i1(Fe,{size:Fr?512:1024});var F0=h2({onReport:Jh,onEnd:()=>{yn.readyAt||(yn.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),Kc?1800:300)}}),Ey=performance.now(),J2=(async()=>{let e=Kc?await Xh(Of,an,z2):null;return oc({url:K2,abs:Of,blob:e,size:z2,cache:!V2&&!ht&&!e?"background":!1},(t,n)=>no({type:"progress",loaded:t,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),Ar("The island could not load."),null));Jm(Fe);Fe.shadowMap.enabled=!0;Fe.shadowMap.type=gA;var gr=!Fr&&!Xe.get("tier")&&!Xe.has("capture")?await I2({glContext:Fe.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,oA=!!(gr&&gr.type==="BENCHMARK"&&gr.tier<=1),by=oA||!xr;xr||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");gr&&console.info(`gpu: ${gr.gpu||"?"} rank ${gr.tier} (${gr.type})${gr.fps?" (~"+gr.fps+" fps in the table)":""}${oA?" - the light tier":""}`);var X2=!1,En=Wp({renderer:Fe,q:Xe,touchFirst:Fr,dev:ht,knobs:dt,mirrorTarget:()=>On&&On.getRenderTarget(),onDprChange:()=>{X2&&Ko.resize()},light:by,hooks:{samples:e=>{let t=Ko.samples;return Ko.setSamples(e),t},kuwHalf:e=>{let t=Ko.kuwaharaHalf;return Ko.setKuwaharaHalf(e),t},bladeNear:e=>{let t=_0.value;return _0.value=e,tl({near:e,far:fA.value,from:zi.value.x,to:zi.value.y,feet:AA.value}),t}}}),Te=En.memory,yn=En.TIER;Te&&Qf(Fe,4);window.TIER=yn;window.applyDpr=En.applyDpr;Object.assign(Fe.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});Fe.setDrawingBufferSize(innerWidth,innerHeight,En.fitDpr(En.dpr));addEventListener("resize",En.requestResize);Fe.toneMapping=IA;Fe.outputColorSpace=go;document.getElementById("app").appendChild(Fe.domElement);var We=new Ra;Xe.has("noorder")||Fm(Ge,Fe,We);var Uf=null,To=Dm(),$2=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:Ri?.from(e.position)?Ri:null},By=bm(We,cn,dt,$2,()=>Kf,To,e=>dt.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>Uf?.from(e.position)?Uf:null);We.background=new st("#8b95ab");We.fog=new VA("#98a0b2",900,3400);var Z2={value:null},H0={value:new X(.84,.242,.485).normalize()},nA={value:1},va=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+an)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);let t=await e.arrayBuffer(),o=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o)).replace(/\0+$/,"")),a=(h,u)=>{let A=new Int16Array(t,u,h.count),i=new Float32Array(h.count);for(let s=0;s<h.count;s++)i[s]=A[s]/r.scale;return{N:h.N,x0:h.x0,z0:h.z0,cw:h.cw,ch:h.ch,h:i}},c=4+o,l=c+r.island.count*2;return{island:a(r.island,c),ground:a(r.ground,l),profile:r.profile}}).catch(e=>{throw Ar("The island could not load."),e});Uf=Pm(va.island);var Ss={...va.profile,originalGround:va.ground},yo=uh?ph(va.island,.02,{trunk:er}):null,eg=Ss.offsets[pe.nodes.house],Oe={state:"idle",pending:!1,door:null,load:()=>{}},uo={value:1};for(let e of Object.values(Vc.views))for(let t of["eye","target"])e[t][1]+=eg;var ga=[],N0={value:new Ps().load("./interior-warm.webp?v="+eA)};Te&&(N0.value.userData.halved=!0);ga.push(N0.value);N0.value.colorSpace=go;var Fi=Xe.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,Iy=!Te&&(!Fi||ht||Xe.has("capture")),vr=uu({scene:We,build:eA,phone:Te&&!(ht&&Xe.get("phonesky")==="0"),visibleSun:H0,visibleSunOn:nA,billow:Iy,still:Fi,halve:e=>{Te?tc(e,1024):ht&&Xe.get("sky")==="half"&&tc(e,1024)}});ga.push(vr.panoTex);vr.billowTex&&ga.push(vr.billowTex);Z2.value=vr.panoTex;window.SKY=vr;var tg=c2({canvas:Fe.domElement}),{camera:Qe,controls:rA,heroFov:og,HORIZON:Cy,applyHorizon:ng,LOOKAT:aA,setCamMode:rg,restoreHero:sA,restoreDefault:ag}=tg,iA=e=>(...t)=>(xa.release(),e(...t));window.LOOKAT=iA(aA);window.restoreHero=iA(sA);window.restoreDefault=iA(ag);var{COLLIDE:Wn,groundY:ho,registerBox:_2,registerLine:Sy,buildGroundGrid:My,collideCamera:sg}=Pp({camera:Qe,grid:va.island}),D0=$m({groundY:ho});window.COLLIDE=Wn;window.groundY=ho;var wn=Gp({camera:Qe,controls:rA,groundY:ho,locked:()=>Oe.pending,canvas:Fe.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),turnEl:document.getElementById("turn"),collideCamera:e=>{xa.holds()||sg(e)},fov0:og(innerWidth/innerHeight),touchFirst:Fr,onHeroKey:()=>{xa.release(),sA()}});tg.bindFly(wn);var{FLY:bn,MOVE:qf,fly:ig,walk:cg}=wn;await new Promise(e=>setTimeout(e,0));var Es=Ju({scene:We,camera:Qe,groundY:ho,still:Fi,lightTier:Te,wind:()=>so.gust.value});window.LIFE=Es;await new Promise(e=>setTimeout(e,0));var z0=ed({scene:We,camera:Qe,groundY:ho,obstacles:Wn,still:Fi,visitsAllowed:()=>!window.HOUSE_WALK?.walking&&!ao?.busy&&F0.state==="done"});window.SONGBIRD=z0;window.MOVE=qf;var xa=g2({camera:Qe,canvas:Fe.domElement,FLY:bn,groundY:ho,trunk:()=>Wn.trunk,moving:()=>wn.KEYS.w||wn.KEYS.a||wn.KEYS.s||wn.KEYS.d||!!(qf.f||qf.r),enabled:()=>F0.state==="done"&&bn.on&&!Oe.pending,onChange:e=>document.body.classList.toggle("seated",e)});ht&&(window.OPENING=F0,window.SEAT=xa);var ws=[],Qi=[],Vo=[],Vf,Kf=[],Ri=null,w0=null,_r=ua({at:38,back:32}),M0=ua({at:54,back:51}),Yf=ua(Te?{at:45,back:40}:{at:90,back:80}),Pn=Te&&xr&&!Xe.has("fulldetail")?[]:null,Ci=Te&&xr&&!Xe.has("fulldetail"),ma=!Te&&xr&&!(ht&&Xe.get("mirrorlod")==="0")?[]:null,Qy=[.003,.01],jf=ma?ua({at:1/0,back:-1/0}):null,cA=Te&&!Xe.has("fullmeadow"),gn=[],On=null,ki=null,lg=wc(2.45,Ss),{WIND:so,Wind:Di,Grass:wo,Cloth:wt}=d2({islandTop:lg,clothWorkerUrl:new URL("./cloth-worker.js?v="+an,import.meta.url).href,syncCloth:Xe.has("syncCloth"),field:Te?[96,48]:[160,80]}),lA=Xu({scene:We,camera:Qe,wind:so,still:Fi});Te&&gn.push(lA.mesh);window.SMOKE=lA;var{Tree:io,TREE_VOLUME:E0,LEAF_CUTOUT:L2,BARK_DECL:Ry,BARK_GIRTH:ky,bleedLeafAtlas:Ty}=e2({wind:()=>Di,collide:Wn}),Dy=fetch("./crown.bin?v="+an).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),zy=fetch("./tree-foot.bin?v="+an).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),_y={value:new st(.269,.1863,.1262)},F2=null,hr=null,Ms=Vm(Te?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),fA={value:Te?.06:.25},zi={value:new Ce(Te?6:5,Te?60:38)},_0={value:Te?.24:1},fg={value:Te?2.04:1e3},AA={value:Te?.3:0};tl({near:_0.value,far:fA.value,from:zi.value.x,to:zi.value.y,feet:AA.value});var Q0=Te?Km({near:.6,far:.3,from:40,to:90}):null,mr=Te?ua({at:80,back:65}):null,R0=Te?ua({at:1/0,back:-1/0}):null,Si=null;window.CROWN=hr;var Lr={level:{value:.02}};Am(q2,Lr.level);var b0=new lt,Ot=H0,Rt={map:{value:null},matrix:{value:new Ye},size:{value:new Ce(2048,2048)},on:{value:0},lite:{value:Te&&!Xe.has("fulldetail")&&!(ht&&Xe.get("shlite")==="0")?1:0}},Ag={value:0},L0={value:1},uA={value:Te?.35:.25},_i={c:{value:new X},h:{value:new X(1,1,1)}},dA=Cu(Fe,_i,{pairs:Te?7:10,reach:Te?4.2:5.4,points:Te,sync:Xe.has("capture")});Xe.get("sward")==="0"&&(Ht.on=!1);var bs=null;ht&&(window.SWARD_AT=dA);var vn={c:{value:new Ct(0,0,1,0)},half:{value:new Ce(0,0)},hc:{value:new Ct(0,0,1,0)},hh:{value:new Ce(0,0)}};function Ly(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],r=e.x+1.75,a=e.z+4.387,c=r*n[0]+a*n[1],l=r*o[0]+a*o[1],h=t.max.y-t.min.y,u=Math.min(1,Math.max(0,(e.y-t.min.y)/h)),A=(x,b,E)=>{let v=Math.min(1,Math.max(0,(E-x)/(b-x)));return v*v*(3-2*v)},i=c/6.87,s=l/4.63,m=x=>Math.min(1.2,Math.max(-1.2,x)),d=-.16*(1-i*i)*A(.45,1,u)+.045*Math.sin(i*5.1+1.3)*A(.4,.62,u),g=.055*u*(.6+.4*Math.sin(i*2.3+.7))*m(s),p=.04*u*(.6+.4*Math.sin(s*2.9+2.1))*m(i),I=o[0]*g+n[0]*p+.018*Math.sin(e.y*1.7+c*.9)*u,w=o[1]*g+n[1]*p+.018*Math.sin(e.y*1.3+l*1.1)*u;return new X(I,d,w)}var Fy={value:kr.points.slice(0,-1).map((e,t)=>new Ct(...e,...kr.points[t+1]))},Hy=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${ii}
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
  const float ISLAND_TOP = ${lg.toFixed(2)};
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
`,H2=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW;
`,Ny=`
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
    vec3 stroke=diffuseColor.rgb*mix(vec3(1.26,1.28,1.24),vec3(1.12,1.10,.94),tip)*(.95+.10*stain.r);
    stroke+=vec3(.15,.125,.030)*tip*tip;

    float through=max(0.,dot(normalize(vBladeW-cameraPosition),normalize(uBladeSun)));
    stroke+=stroke*vec3(.34,.32,.03)*through*through*through*tip;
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
  #endif`,Py="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function da(e,t,n=!1,o=[1,1,1],r=!1,a=!1,c=!1,l=null){let[h,u,A]=o.map(i=>i.toFixed(4));e.onBeforeCompile=i=>{(t==="blade"||t==="tree")&&(i.uniforms.uGardenBrush=fo()),i.uniforms.uWt=so.t,t==="blade"&&(i.uniforms.uWindMean=so.spd,i.uniforms.uGustDir=so.gust,i.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+i.vertexShader),t==="tree"&&l&&Object.assign(i.uniforms,l),i.uniforms.uMirror=Ag,i.uniforms.uLod=L0,i.uniforms.uLodFar=fA,i.uniforms.uLodNear=_0,i.uniforms.uLodFeet=AA,i.uniforms.uLodRamp=zi,i.uniforms.uWidenMax=fg,i.uniforms.uMirrorKeep=uA,i.uniforms.uMirrorScale=u1,i.uniforms.uStepC=vn.c,i.uniforms.uStepHalf=vn.half,i.uniforms.uHouseC=vn.hc,i.uniforms.uHouseHalf=vn.hh,yo&&(t==="blade"||t==="petal")&&(Object.assign(i.uniforms,yo.uniforms),i.vertexShader=Rr+ar+i.vertexShader,i.fragmentShader=Rr+ar+i.fragmentShader),t==="tree"&&(i.vertexShader=i.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(i.vertexShader=Pd+i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(i.vertexShader=td+i.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*branchRotation(_bmeta,.55)*branchRotation(_smeta,.85)*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(i.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+i.vertexShader),t==="petal"&&n&&(i.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+i.vertexShader),t==="petal"&&a&&(i.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+i.fragmentShader.replace("#include <map_fragment>",""),i.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+i.vertexShader,i.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+i.vertexShader),t==="blade"&&r&&(i.vertexShader=`#define HAS_PHASE
#ifndef SWARD
attribute float _phase;
#endif
`+i.vertexShader),t==="blade"&&a&&c?(i.vertexShader=`#define HAS_ROOT
#define ROOT_REL
#ifndef SWARD
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#endif
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+i.vertexShader,i.uniforms.uRootC=_i.c,i.uniforms.uRootH=_i.h,i.vertexShader=i.vertexShader.replace("attribute float _height;",`#ifndef SWARD
attribute vec4 _height4;
#endif
#define _height (_height4.x)`).replace("#include <color_vertex>",`#ifdef SWARD
 swardPoint();
 vColor = swTint;
#else
#include <color_vertex>
#endif`),i.vertexShader=`#define SWARD_SCALE vec3(${h}, ${u}, ${A})
`+Bu+i.vertexShader,i.uniforms.uSward=Ht.uniform):t==="blade"&&a&&(i.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+i.vertexShader),i.uniforms.uGrassLean=wo.uLean,i.uniforms.uGrassFlut=wo.uFlut,i.uniforms.uGrassTex=wo.uTex,i.uniforms.uGrassMin=wo.uMin,i.uniforms.uGrassSize=wo.uSize,i.uniforms.uTrunk=io.uTrunk,i.uniforms.uBranch=io.uBranch,i.uniforms.uTreeBase=io.uBase,i.uniforms.uTreeH=io.uHeight,i.uniforms.uFlutter=io.uFlutter,i.uniforms.uTreeC=io.uCentre,i.uniforms.uTreeW=io.uWidth,i.uniforms.uLeafScale=Ms.uniforms.uLeafScale,i.uniforms.uShMatrix=Rt.matrix,i.uniforms.uShMap=Rt.map,i.uniforms.uShSize=Rt.size,i.uniforms.uShOn=Rt.on,i.uniforms.uShLite=Rt.lite,(t==="blade"||t==="petal")&&(Object.assign(i.uniforms,D0.uniforms),i.vertexShader=`#define HAS_PART
`+a0()+i.vertexShader),t==="blade"&&(i.uniforms.uBladeSun=Ot,i.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+H2+ci+i.vertexShader,i.fragmentShader=H2+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+i.fragmentShader),t!=="tree"&&(i.uniforms.uRearEntry=Fy,i.uniforms.uRearEntryBounds={value:new Ct(Math.min(...kr.points.map(s=>s[0]))-.6,Math.min(...kr.points.map(s=>s[1]))-.6,Math.max(...kr.points.map(s=>s[0]))+.6,Math.max(...kr.points.map(s=>s[1]))+.6)},i.vertexShader=`uniform vec4 uRearEntry[8];
`+i.vertexShader,i.fragmentShader=`uniform vec4 uRearEntry[8]; uniform vec4 uRearEntryBounds; varying vec2 vEntryRest; varying float vBladeH;
`+i.fragmentShader.replace("#include <alphatest_fragment>",`


        if(all(greaterThan(vEntryRest,uRearEntryBounds.xy)) && all(lessThan(vEntryRest,uRearEntryBounds.zw))) {
        float entryDistance=1000.0;
        for(int i=0;i<8;i++) {
          vec2 a=uRearEntry[i].xy,b=uRearEntry[i].zw,v=b-a;
          float t=clamp(dot(vEntryRest-a,v)/max(dot(v,v),.00001),0.0,1.0);
          entryDistance=min(entryDistance,length(vEntryRest-(a+t*v)));
        }
        ${t==="petal"?"if(entryDistance<.46) discard;":""}
        }
        ${t==="petal"&&yo?`
        #ifdef LOOK_GROUND
        vec2 rootDelta=vEntryRest-uTreeFoot;
        if(dot(rootDelta,rootDelta)<2.62) discard;
        if(groundMask(vEntryRest).r>.004 && footTraffic(vEntryRest).g>.128) discard;
        #endif
        #ifdef LOOK_LAWN


        if(fract(sin(dot(floor(vEntryRest*8.),vec2(12.99,78.23)))*43758.55) < .64*smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest))) discard;
        #endif
        `:""}
        ${t==="petal"?`${L1}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),i.fragmentShader=bo+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 ${t==="blade"?`diffuseColor.rgb=sceneMeadowPigment(diffuseColor.rgb,vEntryRest);



         #ifdef LOOK_LAWN


         { float lf = smoothstep(45., 110., length(cameraPosition.xz - vEntryRest));
           diffuseColor.rgb*=mix(mix(.72,.97,lf),mix(1.22,1.03,lf),clamp(vBladeH,0.,1.)); }
         #else
         diffuseColor.rgb*=mix(.72,1.22,clamp(vBladeH,0.,1.));
         #endif
         #ifdef LOOK_GROUND
         diffuseColor.rgb=groundPaint(diffuseColor.rgb,vEntryRest);
         #endif
         ${Ny}
         ${Py}
         `:""} {
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); }`)),i.vertexShader=Hy+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${h}, ${u}, ${A}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${u};
        #endif
        transformed += _root3 / vec3(${h}, ${u}, ${A});
        #endif
        vec3 wpos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vEntryRest = wpos.xz;
        ${t==="tree"?`vec3 anchor=treeAnchor(${n?"_leaf_pivot":"wpos"});
             ${n?"transformed.xyz = _leaf_pivot + 1.06 * uLeafScale * (leafMotion()*(wpos-_leaf_pivot));":""}
             transformed.xyz=moveTrunk(moveBranch(transformed.xyz),anchor);`:`vec4 fld = texture2D(uGrassTex, (wpos.xz - uGrassMin) / uGrassSize);
             vec2 lean = fld.rg;
             float spd = fld.b;





             ${t==="petal"?`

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
                   transformed+=right*(sign(uv.x-.5)*halfWidth)/vec3(${h},${u},${A});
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
                 vec2 dsp = dspW / vec2(${h}, ${A});`:`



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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${el[0].toFixed(1)}, ${el[1].toFixed(1)}, lodDist)), uLod);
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
                 transformed.z += fromRoot.y / ${A};
                 #ifdef ROOT_REL
                 ${Iu}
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
                 vec2 dsp = dspW / vec2(${h}, ${A});`}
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
      }`)},(t==="blade"||t==="petal"&&a)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}function Gy(e,t,n){let o=e.geometry,r=o.attributes._height,a=o.attributes.position;if(r&&!o.userData.bladeRestBaked){let l=e.matrixWorld.elements,h=a.count,u=[];for(let g=0;g<8;g++){let p=t[g],I=t[g+1];u.push(p&&I?[p[0],p[1],I[0],I[1]]:[0,0,0,0])}let A=(g,p,I)=>{let w=Math.min(Math.max((I-g)/(p-g),0),1);return w*w*(3-2*w)},i=1/n.y,s=performance.now(),m=a.array,d=r.array;for(let g=0;g<h;g++){let p=m[g*3],I=m[g*3+1],w=m[g*3+2],x=l[0]*p+l[4]*I+l[8]*w+l[12],b=l[2]*p+l[6]*I+l[10]*w+l[14],E=Math.min(Math.max(d[g],0),1),v=1e3;for(let[k,D,T,H]of u){let L=T-k,_=H-D,F=Math.min(Math.max(((x-k)*L+(b-D)*_)/Math.max(L*L+_*_,1e-5),0),1),P=x-(k+F*L),N=b-(D+F*_);v=Math.min(v,Math.hypot(P,N))}let f=1-A(.3,1.05,v),y=E*.72*.78*f;E*=1-.78*f;let B=x+1.75014,C=b+4.38657,S=B*.6436-C*.7654,Q=-B*.7654-C*.6436,R=Math.max(Math.abs(S)-6.45,0),z=Math.max(Math.abs(Q)-4.26,0),M=1-A(.25,2.4,Math.hypot(R,z));y+=E*.72*.43*M,E*=1-.43*M,m[g*3+1]=I-y*i,d[g]=E}a.needsUpdate=!0,r.needsUpdate=!0,o.userData.bladeRestBaked=!0,console.info(`blades: rest-pose corridor + foundation baked into ${h} verts in ${(performance.now()-s).toFixed(0)} ms`)}for(let l of["normal","uv","_flower_flex"])o.attributes[l]&&o.deleteAttribute(l);let c=o.attributes.color;if(c&&c.array instanceof Float32Array){let l=new Uint8Array(c.count*c.itemSize);for(let h=0;h<l.length;h++)l[h]=Math.round(Math.min(Math.max(c.array[h],0),1)*255);o.setAttribute("color",new Be(l,c.itemSize,!0))}}function Wy(e){let t=e.geometry.userData.bladeChunks,n=e.geometry.index;if(!t||t.length<2||!n)return[e];let o=e.geometry,r=o.attributes.position,a=n.array,c=new X,l=t.map(u=>{let A=new je;for(let[s,m]of Object.entries(o.attributes))A.setAttribute(s,m);A.setIndex(new Be(a.subarray(u.start,u.start+u.count),1));let i=new lt;if(o.userData.meadowRepack&&u.min&&u.max)i.min.set(...u.min).divide(e.scale),i.max.set(...u.max).divide(e.scale);else for(let s=u.start;s<u.start+u.count;s++)i.expandByPoint(c.fromBufferAttribute(r,a[s]));return A.boundingBox=i,A.boundingSphere=i.getBoundingSphere(new eo),A.userData=o.userData,A});e.geometry=l[0],o.setIndex(null);for(let u of Object.keys(o.attributes))o.deleteAttribute(u);let h=[e];for(let u=1;u<l.length;u++){let A=new Ee(l[u],e.material);A.name=e.name+"_c"+u,A.userData=e.userData,A.castShadow=e.castShadow,A.receiveShadow=e.receiveShadow,e.parent.add(A),A.position.copy(e.position),A.quaternion.copy(e.quaternion),A.scale.copy(e.scale),ws.push(A),h.push(A)}return console.info(`blades: split into ${l.length} frustum-culled chunks`),h}var Li=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));xn.useWorkers?.(Li);var Jf=1,Oy=()=>{Jf++===0&&xn.useWorkers?.(Li);let e=!0;return()=>{e&&--Jf===0&&xn.useWorkers?.(0),e=!1}},ug=new MessageChannel,dg=[];ug.port1.onmessage=()=>dg.shift()();var pr=()=>new Promise(e=>{dg.push(e),ug.port2.postMessage(0)}),Xf=0,Gn=async e=>{performance.now()-Xf<4||(e&&no(e),await pr(),Xf=performance.now())},Je={t0:Ey};if(ht){let e=(t,n,o)=>{let r=t[n];r&&(t[n]=function(...a){let c=performance.now();Je[o+"First"]||(Je[o+"First"]=c),Je[o+"N"]=(Je[o+"N"]||0)+1;let l=r.apply(this,a);return l&&l.then?l.then(h=>(Je[o+"Last"]=performance.now(),h)):l})};e(xn,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var Bs=new Ji().setMeshoptDecoder(xn),Ti=/island_world_phone/.test(K2)?new Aa().setWorkerLimit(Li).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Fe):null;Ti&&(Bs.setKTX2Loader(Ti),Ti.init());var Kt=Xe.get("fish")!=="0"?Nd({scene:We,time:so.t,light:e=>Ln(e,Ot,Rt,uo)}):null;Kt&&Vo.push(Kt.group);var $f=[],Nf=[],ao=null,k0=await J2;J2=null;no({type:"stage",stage:"decoding"});Je.fetched=performance.now();var Uy=ht&&Xe.has("meadowrest")&&!tA&&!cA,hg=()=>Promise.all([oc({url:yy,abs:Y2,cache:"background"},()=>{}),Uy?oc({url:wy,abs:j2,cache:"background"},()=>{}):null]);async function N2([e,t],n){Je.meadowFetched=performance.now();let o={rest:t,twins:t?0:cA?vf:65536,workerUrl:new URL("./meadow-worker.js?v="+an,import.meta.url).href,workers:n},r=tA?Bs:new Ji().register(a=>o.plugin=new d0(a,o));try{let a=await r.parseAsync(e,"./");return o.plugin&&(Je.meadowDecode=Math.round(o.plugin.ms)),Je.meadowParsed=performance.now(),a}finally{o.rest=null}}var B0,Is=k0&&hg();Is&&Is.catch(()=>{});k0&&Bs.parse(k0,"./",async e=>{k0=null,Je.parsed=performance.now(),!tA&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Xe.has("interior")&&!navigator.connection?.saveData&&(B0=Is.then(f=>N2(f,1)),B0.catch(()=>{}),Is=null),await xy,no({type:"stage",stage:"building",frac:0}),await pr();let t=e.scene;e=null,od(t,Ge,Ss);let n=t.getObjectByName(pe.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,r={},a=new Map;{let f=[];t.traverse(y=>{y.isMesh&&y.userData.lodOf!==void 0&&f.push(y)});for(let y of f){let B=a.get(y.userData.lodOf)||{};B[y.userData.lodLevel]=y.geometry.index,a.set(y.userData.lodOf,B),y.removeFromParent()}f.length&&console.info(`phone levels: ${a.size} meshes baked in the file - no simplifier`)}let c=f=>{let y=f;for(;y.parent;)y=y.parent;return y},l=async f=>{if(!f.isMesh)return;let y=f.geometry.userData&&f.geometry.userData.quant;if(y&&!f.geometry.userData.dequantized){f.geometry.userData.dequantized=!0;let U=performance.now();for(let[Y,te]of Object.entries(y)){let oe=performance.now(),ae=Y==="POSITION"?"position":Y==="TEXCOORD_0"?"uv":Y.startsWith("TEXCOORD_")?"uv"+Y.slice(9):Y.toLowerCase(),$=f.geometry.attributes[ae];if(!$)continue;let ee=$.isInterleavedBufferAttribute?$.data.array:$.array;if(!(ee instanceof Int16Array))continue;let Z=$.itemSize,ie=$.count,ce=new Float32Array(ie*Z),re=$.isInterleavedBufferAttribute?$.data.stride:Z,ge=$.isInterleavedBufferAttribute?$.offset:0,Ae=te.c,be=te.h.map(ye=>ye/32767);for(let ye=0;ye<ie;ye+=16384){ye&&await Gn();let we=Math.min(ie,ye+16384);for(let Re=ye,Me=ge+ye*re;Re<we;Re++,Me+=re)for(let se=0;se<Z;se++){let fe=ee[Me+se];ce[Re*Z+se]=Ae[se]+be[se]*(fe<-32767?-32767:fe)}}f.geometry.setAttribute(ae,new Be(ce,Z)),ht&&(Je.dequantDetail=Je.dequantDetail||[]).push([f.name,Y,+(performance.now()-oe).toFixed(1),$.isInterleavedBufferAttribute?"IL":"BA"])}let q=f.material?.name;if(q===pe.materials.houseRoofBoards&&Yd(f.geometry.attributes.position),q===pe.materials.houseRoofBoards&&(Nh(f.geometry),Hh(f.geometry)),(q===pe.materials.houseRoofBoards||q===pe.materials.houseRoofEdgeTrim||q?.startsWith(pe.prefixes.housePlaster))&&Fh(f.geometry.attributes.position),q?.startsWith(pe.prefixes.housePlaster)){let Y=Kh(f.geometry);ht&&Y&&(Je.posts=Y),Vh(f.geometry,Be)}let W=performance.now();f.geometry.boundingBox=null,f.geometry.boundingSphere=null,f.geometry.attributes._tree_id||f.geometry.computeBoundingSphere(),ht&&(Je.dequant=Je.dequant||[]).push([f.name,Math.round(performance.now()-U),"sphere",Math.round(performance.now()-W)])}if(f.material?.name?.endsWith(pe.substrings.oil)){if(!hr){f.visible=!1;return}f.geometry=f.material.name.includes(pe.substrings.leaf)?hr.leaf:hr.wood;for(let U=f;U&&U!==t;U=U.parent)U.position.set(0,0,0),U.quaternion.identity(),U.scale.set(1,1,1),U.updateMatrix();f.updateWorldMatrix(!0,!1)}if(f.name.includes(pe.substrings.clothes)){let U=f.geometry.attributes.normal;if(U&&!(U.array instanceof Float32Array)){let q=new Float32Array(U.count*3);for(let W=0;W<U.count;W++)for(let Y=0;Y<3;Y++)q[W*3+Y]=U.getComponent(W,Y);f.geometry.setAttribute("normal",new Be(q,3))}}if(f.name.includes(pe.substrings.bench)){f.position.set(26.8,f.position.y,-2.3),f.updateWorldMatrix(!0,!1),f.geometry.dispose();let U=f.matrixWorld.elements,q=f.scale;f.geometry=Od(q,Te,(W,Y)=>ho(U[0]*W/q.x+U[8]*Y/q.z+U[12],U[2]*W/q.x+U[10]*Y/q.z+U[14])-U[13])}f.name.includes(pe.substrings.clothes)&&xm(f,ho),f.material?.name===pe.materials.pier&&(f.geometry.dispose(),f.geometry=gm(Te)),f.material?.name===pe.materials.boat&&(f.geometry.dispose(),f.geometry=lm(Te));let B=f.material,C=B&&(B.emissiveMap||B.map)||null;C&&(C.colorSpace=go,f.userData.uniformPlaster=!!B?.name?.startsWith(pe.prefixes.housePlaster),B?.name?.startsWith(pe.prefixes.housePart)&&(C.anisotropy=Math.min(8,Fe.capabilities.getMaxAnisotropy()))),xo.has("warp")&&B?.name?.startsWith(pe.prefixes.housePart)&&(f.userData.houseWarp=!0,f.updateWorldMatrix(!0,!1),f.geometry.boundingBox||f.geometry.computeBoundingBox(),b0.union(f.geometry.boundingBox.clone().applyMatrix4(f.matrixWorld))),f.geometry.attributes.color_1&&(f.geometry.setAttribute("color",f.geometry.attributes.color_1),f.geometry.deleteAttribute("color_1"));let S=!!f.geometry.attributes.color,Q=!!B?.name?.includes(pe.substrings.bark),R=!!B?.name?.includes(pe.substrings.leaf),z=!!B?.name?.endsWith(pe.substrings.oil)&&(Q||R);z&&R&&(C=nd()),B?.name===pe.materials.doorStep&&(C=id(),C.anisotropy=Math.min(8,Fe.capabilities.getMaxAnisotropy()));let M=R,k=!M&&B&&B.name&&B.name.includes(pe.substrings.petal);if(f.name===pe.nodes.water){ki=jp({renderer:Fe,camera:Qe,scene:We,memoryTier:Te,time:so.t,shadow:Rt,boatWaterline:q2,sun:Ot,dev:ht&&Xe.get("wdev")?Xe.get("wdev").split(","):[],ground:yo,mirror:{MIRROR:Ag,MIRROR_KEEP:uA,LOD:L0,knobs:dt,applyBladeLod:ol,skip:gn,leaf:Ms,holdFrame:()=>(Zf&1)===1,lods:mr||jf}}),On=ki.mesh,Es.setRipples(ki.ripples),f.visible=!1,f.userData.replaced=!0;return}let D=new pt({map:C,vertexColors:M||Q?S:S&&!C,side:ot,fog:!0});D.name=B?.name||"",B?.name===pe.materials.pier&&vm(D,Lr.level),B?.name===pe.materials.housePaintRetint&&D.color.setRGB(.86,.82,.76),B?.userData.tint&&D.color.setRGB(...B.userData.tint),B?.name===pe.materials.houseRearDoor&&D.color.setRGB(4.5,2.9,1.9);let T=B?.name===pe.materials.housePaintRetint||B?.name===pe.materials.houseRearDoor;if((T||B?.name?.startsWith(pe.prefixes.houseWindow)&&f.geometry.attributes.position.count===4)&&(f.geometry.boundingBox||f.geometry.computeBoundingBox(),eh(f.geometry.boundingBox,T)),B?.name===pe.materials.houseRearDoor){let U=f.geometry.attributes.uv;for(let q=0;q<U.count;q++)U.setX(q,1-U.getX(q));U.needsUpdate=!0}if(T&&sh(D,Kn[B.name===pe.materials.houseRearDoor?1:0]),(B?.name===pe.materials.boat||B?.name===pe.materials.rope)&&dm(D,f,B.name===pe.materials.rope),!C&&!S&&B&&D.color.copy(B.emissive&&B.emissive.getHex()?B.emissive:B.color),(k||M)&&(f.renderOrder=1),M&&(f.userData.treeCards=!0),Q&&(f.userData.treeBark=!0),M&&(D.alphaTest=.5,D.transparent=!1,C||console.warn("tree cards: no atlas texture in the GLB")),B?.name?.startsWith(pe.prefixes.houseWindow)){f.geometry.boundingBox||f.geometry.computeBoundingBox();let U=ru(f.geometry.boundingBox);f.geometry.attributes.position.count>4&&(D.polygonOffset=!0,D.polygonOffsetFactor=1,D.polygonOffsetUnits=0,f.renderOrder=.5),D.onBeforeCompile=q=>{q.uniforms.uWindowSky=Z2,q.uniforms.uSkyShift=vr.shift,q.uniforms.uSkyNear=vr.near,q.uniforms.uVisibleSun=H0,q.uniforms.uVisibleSunOn=nA;let W=Vc.materials[B.name]||{reflection:1,blur:1};q.uniforms.uGlazing={value:new Ce(W.reflection,W.blur)},q.uniforms.uRoomPaint=N0,q.uniforms.uDrape={value:U},q.uniforms.uRoomSettings={value:new Ce(W.interior||0,W.roomVariation||0)},q.uniforms.uBlindOpening={value:W.blindOpening||0},q.uniforms.uFrontDaylight={value:W.frontDaylight||0},q.uniforms.uRoomSun=Ot,q.uniforms.uFrontGlazing={value:W.frontGlazing||0},q.uniforms.uSideCurtains={value:W.sideCurtains||0},q.uniforms.uGlazingLift={value:W.lift||0},q.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),q.fragmentShader=dc+ul+dl+su+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+q.fragmentShader.replace("#include <opaque_fragment>",`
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
          ${xo.has("house")?`{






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
            ${au}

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
          #include <opaque_fragment>`)},D.customProgramCacheKey=()=>"painted-window-glass-v368b"}f.userData.uniformPlaster&&_h(D,Ge,Xl,Ot,Rt,bo,uo);let H=!!B?.name?.startsWith(pe.prefixes.houseChimney),L=!!B?.name?.startsWith(pe.prefixes.houseFlashing);(H||L)&&ch(D,Ge,Ot,Rt,bo,uo,L);let _=f.name.includes(pe.substrings.bench);_&&qd(D,Ot,Rt,bo,uo);let F=!!B?.name?.startsWith(pe.prefixes.houseGarden);if(F&&zc(D,Ot,Rt,bo,uo,null,B.name===pe.materials.doorStep),B?.name?.startsWith(pe.materials.houseSillFlowers)&&(f.visible=!1,f.userData.replaced=!0),f.material=D,f.userData.basic=D,f.userData.oilTree=z,f.userData.keepPainted=F||_||H||L||f.userData.uniformPlaster||S&&!C||k||!z&&(Q||R),ws.push(f),yh(f.name,B?.name)){if(f.castShadow=!(Te&&(Q||f.name.includes(pe.substrings.clothes))),f.receiveShadow=!0,Te&&(Q||f.name.includes(pe.substrings.clothes))&&gn.push(f),Te&&Q&&(f.userData.lightenRatio=.1,f.userData.lightenError=.06),Te&&f.name.includes(pe.substrings.clothes)&&(f.userData.lightenRatio=.3),f.name.includes(pe.substrings.house)?(_2(f,Wn.pad,"house"),xa.addOccluder(f)):f.name.includes(pe.substrings.bench)&&_2(f,1.9),f.name.includes(pe.substrings.bench)){let U=new X(1,0,0).transformDirection(f.matrixWorld),q=new X(0,0,1).transformDirection(f.matrixWorld),W=f.geometry.boundingBox.getCenter(new X).applyMatrix4(f.matrixWorld),Y=f.geometry.attributes.position,te=new X,oe=-1e9;for(let $=0;$<Y.count;$++)oe=Math.max(oe,te.fromBufferAttribute(Y,$).applyMatrix4(f.matrixWorld).y);let ae=new Map;for(let $=0;$<Y.count;$++){if(te.fromBufferAttribute(Y,$).applyMatrix4(f.matrixWorld),te.y<oe-.12)continue;let ee=te.clone().sub(W).dot(U),Z=Math.round(ee/.05),ie=ae.get(Z);(!ie||te.y>ie.y)&&ae.set(Z,{a:Z*.05,y:te.y,f:te.clone().sub(W).dot(q)})}z0.setPerch({c:W,along:U,front:q,bins:[...ae.values()].sort(($,ee)=>$.a-ee.a)})}else f.name.includes(pe.substrings.clothes)&&Sy(f,1.8);f.name.includes(pe.substrings.bench)&&xa.addBench(f)}else f.receiveShadow=!0;if(z&&R&&(f.receiveShadow=!0),f.name===pe.nodes.meadow||f.parent?.name===pe.nodes.meadow){let it=function(le,Ke){let Ue=1/0,ft=1/0,et=1/0,At=-1/0,Et=-1/0,mo=-1/0;for(let bt=le*3;bt<Ke*3;bt+=3){let mt=He[bt],Do=He[bt+1],Dt=He[bt+2];Ue=Math.min(Ue,mt),ft=Math.min(ft,Do),et=Math.min(et,Dt),At=Math.max(At,mt),Et=Math.max(Et,Do),mo=Math.max(mo,Dt)}return{min:[Ue,ft,et],max:[At,Et,mo]}},U=c(f).getObjectByName(pe.nodes.meadowTable),q=U&&(U.geometry||U.children[0]?.geometry);if(!q){console.warn("meadow repack: no WEB_meadow_table");return}let W=f.geometry,Y=W.userData||{};no({type:"stage",stage:"expanding"});let te=Y.patterns||[],oe={root:q.attributes.position,col:q.attributes.color||null,ph:q.attributes._phase,cnt:q.attributes._count,pat:q.attributes._pattern},ae=!!W.attributes.color,$=oe.root.count,ee=W.attributes.position.count,Z=performance.now();U.updateWorldMatrix(!0,!1);let ie=(U.geometry?U:U.children[0]).matrixWorld,ce=new X,re=te.map(le=>le.length/3),ge=te.map(le=>le.join()===Xi?f1:le),Ae=Bh(W,f.scale,o,yo,Kt?.footprint),be=cA,{fileStart:ye,bph:we,capacity:Re}=await gp(oe.cnt,oe.ph,be,Gn),Me=new Int16Array(Re*4),se=ae?null:new Uint8Array(Re*3),fe=new Uint16Array(Re),xe=0,_e=te.map(le=>xu(Math.max(...le)+1,le,Xi)),ke=[],rt=[],ve=new Uint32Array($+1),He=new Float32Array($*3);for(let le=0;le<$;le++){(le&16383)===0&&le&&await Gn({type:"stage",stage:"expanding",frac:.6*le/$});let Ke=Math.round(oe.root.getX(le)*32767),Ue=Math.round(oe.root.getY(le)*32767),ft=Math.round(oe.root.getZ(le)*32767);ce.set(Ke,Ue,ft).divideScalar(32767).applyMatrix4(ie),He[le*3]=ce.x,He[le*3+1]=ce.y,He[le*3+2]=ce.z;let et=ye[le+1]-ye[le],At=we[le];if(ve[le]=xe,we[le]=At===65535?0:At,be&&we[le]>=vf)continue;let Et=Ae(ce.x,ce.y,ce.z,ye[le],et,we[le]/65535),mo=Et?et:be?0:et&1;if(!mo)continue;let bt=Et?bh(ce.x,ce.y,ce.z,o,ho,W.attributes.position,ye[le],f.scale):0,mt=Ue+Math.round(bt*(32767/ie.elements[5]));Et&&_e[oe.pat.getX(le)]&&(ke.push(xe),rt.push(et),yu(W.attributes.position,ye[le],et,ce.y,ho(ce.x,ce.z),f.scale));let Do=vu(Et,et===8&&te[oe.pat.getX(le)]?.join()===Xi);for(let Dt=0;Dt<mo;Dt++){let qt=(xe+Dt)*4;Me[qt]=Ke,Me[qt+1]=mt,Me[qt+2]=ft,Me[qt+3]=Do,fe[xe+Dt]=At}if(se){let Dt=Math.round(oe.col.getX(le)*255),qt=Math.round(oe.col.getY(le)*255),Bn=Math.round(oe.col.getZ(le)*255);for(let Yo=0;Yo<mo;Yo++)se[(xe+Yo)*3]=Dt,se[(xe+Yo)*3+1]=qt,se[(xe+Yo)*3+2]=Bn}xe+=mo}ve[$]=xe,ye[$]!==ee&&console.warn("meadow repack: vertex count mismatch",ye[$],ee);let Ie=le=>ve[le+1]>ve[le]&&Me[ve[le]*4+3]!==0;{let le=new X,Ke=new Zt,Ue=new X;ie.decompose(le,Ke,Ue),Math.abs(Ke.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),_i.c.value.copy(le),_i.h.value.copy(Ue)}W.attributes._height&&!W.attributes._height4&&(W.setAttribute("_height4",W.attributes._height),W.deleteAttribute("_height"));let qe={},J=le=>{let Ke=le.isInterleavedBufferAttribute?le.data.array:le.array,Ue=le.itemSize,ft=le.isInterleavedBufferAttribute?le.data.stride:Ue,et=le.isInterleavedBufferAttribute?le.offset:0,At=new Ke.constructor(xe*Ue);for(let Et=0;Et<$;Et++){let mo=ve[Et+1]-ve[Et];if(!mo)continue;let bt=ve[Et]*Ue,mt=ye[Et]*ft+et;for(let Do=0;Do<mo;Do++,bt+=Ue,mt+=ft)for(let Dt=0;Dt<Ue;Dt++)At[bt+Dt]=Ke[mt+Dt]}return new Be(At,Ue,le.normalized)},ue=await vp(W.attributes,ve,ye,Gn,!be);if(ue){qe.position=ue.position,wu(ue.position.array,ke,rt);for(let le=0;le<$;le+=32768)Eu(ue.position.array,Me,ve[le],ve[Math.min($,le+32768)]),await Gn()}else for(let[le,Ke]of Object.entries(W.attributes))qe[le]=xe<ee?J(Ke):Ke;be&&await Gn(),qe._root3q=new Be(Me.subarray(0,xe*4),4,!0),qe._phase=new Be(fe.subarray(0,xe),1,!0),se&&(qe.color=new Be(se.subarray(0,xe*3),3,!0));let Se=(le,Ke,Ue)=>le.isInterleavedBufferAttribute?new Vn(le.data,le.itemSize,le.offset+Ke*le.data.stride,le.normalized):new Be(le.array.subarray(Ke*le.itemSize,Ue*le.itemSize),le.itemSize,le.normalized),Ne=q.userData||{},De=ym(qe,ve,f.scale,ie,fg.value,dt),ct=Ne.bladeChunks&&Ne.bladeChunks.length?Ne.bladeChunks:[{bladeStart:0,bladeCount:$}],Ze=[];for(let le=0;le<ct.length;le++){let Ke=ct[le],Ue=Ke.bladeStart+Ke.bladeCount,{min:ft,max:et}=it(Ke.bladeStart,Ue),At=Ke.max?[0,1,2].map(mt=>Math.max(Ke.max[mt]-et[mt],ft[mt]-Ke.min[mt],0)):[1,1,1],Et=Math.ceil(Ke.bladeCount/4),mo=be?ve:ye,bt=Ke.bladeStart;for(;bt<Ue;){let mt=bt,Do=0;for(;mt<Ue&&mt-bt<Et;){let Bt=mo[mt+1]-mo[mt];if(Do+Bt>65535)break;Do+=Bt,mt++}mt===bt&&(mt=bt+1);let Dt=1048576,qt=De(bt,mt),{tileOf:Bn}=qt,Yo=new Float64Array(mt-bt),sn=0,Hr=0,Hi=0;for(let Bt=bt;Bt<mt;Bt++)Ie(Bt)&&(Yo[sn++]=(Bn[Bt-bt]*65536+we[Bt])*Dt+(Bt-bt),Hr+=re[oe.pat.getX(Bt)]||0,Hi+=ge[oe.pat.getX(Bt)]?.length||0);Yo.subarray(0,sn).sort();let ya=new Uint16Array(Hr*3+Hi),Qs=new Float32Array(sn),In=new Uint32Array(sn),Rs=new Uint32Array(sn),wa=Hr*3,ks=ve[bt],Ea=ve[mt],Ts=0,Ds=0,zs=wa;qt.first=new Uint32Array(qt.groups[0].length+1).fill(sn),delete qt.tileOf;for(let Bt=0;Bt<sn;Bt++){let Nr=bt+Yo[Bt]%Dt,K=we[Nr];for(;Ds<=Bn[Nr-bt];)qt.first[Ds++]=Bt;let j=te[oe.pat.getX(Nr)],ne=ve[Nr]-ks;for(let de=0;de<j.length;de++)ya[Ts++]=ne+j[de];Qs[Bt]=Math.fround(K/65535),In[Bt]=Ts;let he=ge[oe.pat.getX(Nr)];for(let de=0;de<he.length;de++)ya[zs++]=ne+he[de];Rs[Bt]=zs}let{min:_s,max:Ni}=it(bt,mt);for(let Bt=0;Bt<3;Bt++)_s[Bt]-=At[Bt],Ni[Bt]+=At[Bt];Ze.push({vA:ks,vB:Ea,index:ya,min:_s,max:Ni,lodR1:Qs,lodEnd:In,slimEnd:Rs,whole:wa,cells:qt}),bt=mt}await Gn({type:"stage",stage:"expanding",frac:.6+.4*(le+1)/ct.length})}U.removeFromParent(),q.dispose(),Je.meadow=performance.now(),console.info(`meadow repack: ${$} blades, ${xe+" of "+ee+(be?" verts (phone: half the blades)":" verts")}, ${te.length} patterns, ${Ze.length} sub-chunks (uint16) expanded in ${(performance.now()-Z).toFixed(0)} ms`),f.updateWorldMatrix(!0,!1);let Ft=new X;f.matrixWorld.decompose(new X,new Zt,Ft),D.vertexColors=!0,D.needsUpdate=!0,da(D,"blade",!0,Ft.toArray(),!0,!0,!0);let at=[];Ze.forEach((le,Ke)=>{let Ue=new je;for(let[At,Et]of Object.entries(qe))Ue.setAttribute(At,Se(Et,le.vA,le.vB));ue&&ue.paint(Ue,le.vA,le.vB),Ue.setIndex(new Be(le.index,1)),le.index=null;let ft=new lt;ft.min.set(...le.min).divide(f.scale),ft.max.set(...le.max).divide(f.scale),Ue.boundingBox=ft,Ue.boundingSphere=ft.getBoundingSphere(new eo),Ue.userData=W.userData;let et;Ke===0?(et=f,f.geometry=Ue):(et=new Ee(Ue,f.material),et.name=f.name+"_c"+Ke,et.userData=f.userData,et.castShadow=f.castShadow,et.receiveShadow=f.receiveShadow,f.parent.add(et),et.position.copy(f.position),et.quaternion.copy(f.quaternion),et.scale.copy(f.scale),ws.push(et)),at.push(et),cn.push({mesh:et,c:le})}),W.dispose(),console.info(`blades: ${at.length} frustum-culled sub-chunks`),f.userData.keepPainted=!0,f.userData.shadowRole={material:B?.name,cast:!1,receive:!0,response:"meadow"};return}if(f.name===pe.nodes.meadowTable||f.parent?.name===pe.nodes.meadowTable){f.visible=!1;return}let P=(B?.name||"").startsWith(pe.prefixes.housePart);if(S&&!C&&!F&&!P){f.updateWorldMatrix(!0,!1);let U=new X;f.matrixWorld.decompose(new X,new Zt,U),Gy(f,kr.points,U),da(D,"blade",!!f.geometry.attributes._height,U.toArray(),!!f.geometry.attributes._phase,!!f.geometry.attributes._root),f.geometry.attributes._root||console.warn("meadow: no _root attribute - blade LOD inactive (run scripts/optimize_glb.sh)"),Wy(f),f.geometry.attributes._phase||console.warn("meadow: no _phase attribute in the GLB - blades fall back to a patch-scale pseudo-random (re-export for per-blade wind)")}else if(k){f.updateWorldMatrix(!0,!1);let U=new X;f.matrixWorld.decompose(new X,new Zt,U);let q=await _1(f,Gn);if(q){if(D.map=null,D.transparent=!1,da(D,"petal",!0,U.toArray(),!1,!0),Q0){let Y=f.geometry.attributes._flower_root;Q0.attach(f,te=>{let oe=Math.sin(Y.getX(te)*12.9898+Y.getZ(te)*78.233)*43758.5453;return oe-Math.floor(oe)})}f.castShadow=!1;let W=z1(f,q,!!Q0);W&&(Qi.push(W),ws.push(...W.meshes)),Te&&gn.push(f,...W?.meshes||[])}else D.alphaTest=.5,D.forceSinglePass=!0}else if(f.parent&&f.parent.name===pe.nodes.island&&C&&!k){if(yo){let U=Sh(f,o,va.island,Lr.level.value);Ln(U.material,Ot,Rt,uo,{leafy:!0}),We.add(U),Vo.push(U)}Kt&&Kt.sampleGround(f),Wn.grid||setTimeout(()=>{Wn.grid||My(f)},1500)}else if(f.name===pe.nodes.tree||Q){io.init(hr.box),$f.push(f),Wn.trunk={x:er[0]+.2,z:er[2]+.03,r:2.1,top:io.base+.55*io.height};let U=Sl(f.geometry);da(D,"tree",!1,[1,1,1],!1,!1,!1,U);let q=new Ns({depthPacking:Fs,side:ot});da(q,"tree",!1,[1,1,1],!1,!1,!1,U),q.customProgramCacheKey=()=>"wood-depth-v755";{let W=D.onBeforeCompile;D.onBeforeCompile=Y=>{W(Y),Y.uniforms.uBarkFlat=_y,Y.vertexShader=Ry+Y.vertexShader.replace("#include <project_vertex>",ky+"#include <project_vertex>"),Y.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+Y.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}f.customDepthMaterial=q}else if(M){$f.push(f);let U=Sl(f.geometry);da(D,"tree",Ys(f.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,U),z&&R&&Ty(C);let q=D.onBeforeCompile;if(D.onBeforeCompile=W=>{if(q&&q(W),z){W.uniforms.uOilSun=Ot,W.uniforms.uOilLive=uo,W.uniforms.uCanopyC=E0.centers,W.uniforms.uCanopyR=E0.radii,W.uniforms.uCanopyRight=E0.right,W.uniforms.uCanopyDepth=E0.depth;let Y=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
            `,te=Te?`#define SHADE_AT_POINTS
varying vec3 vCanopy;
`:"",oe=`uniform vec3 uOilSun; uniform float uOilLive;
`+(te&&te+Y+ci),ae=Ys(f.geometry,"_leaf_seed");W.vertexShader=oe+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump;
`+W.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${Ys(f.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${ae?"_leaf_seed":"0.5"};
             vClump = treeRow(4).w;
             ${te&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2?crownThin(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),W.fragmentShader=bo+(te&&te+`varying float vShade;
`||Y)+cd+`uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump;
            `+W.fragmentShader.replace("#include <map_fragment>",L2).replace("#include <opaque_fragment>",`
              vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive));










              vec3 leafKey=normalize(sunDir+vec3(0.,.6,0.));
              float facing=clamp(dot(normalize(vOilNormal),leafKey)*.5+.5,0.,1.);








              ${te?"float shell=vCanopy.x;":"float shell=pow(canopyTransmission(vOilPosition,sunDir),.7);"}
              float form=smoothstep(-0.55,0.65,vSunSide);
              float r1=fract(vLeafSeed*13.37), r2=fract(vLeafSeed*47.11+.31);

              float group=smoothstep(14.,56.,length(cameraPosition-vOilPosition));
              float score=mix(.40,.23,group)*facing+mix(.65,.78,group)*shell+mix(.18,.08,group)*(r1-.5);








              float thr=mix(0.66,0.33,form)+0.10*(1.0-${te?"vShade":"meadowShadowFast()"});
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
              vec3 shadeCol=mix(vec3(.014,.042,.036),vec3(.050,.092,.032),paint.r);
              vec3 midCol=mix(vec3(.074,.180,.062),vec3(.195,.256,.034),honey);
              vec3 litCol=mix(vec3(.245,.39,.061),vec3(.582,.509,.071),(.45*form+.55*honey)*(1.-.49*nearLeaf));
              float plate=smoothstep(30.,75.,length(cameraPosition-vOilPosition));
              vec3 col=mix(shadeCol,midCol,smoothstep(.02,.56,value));
              col=mix(col,litCol,smoothstep(.45,.98,value));
              col*=1.+(.17-.10*group)*(r2-.5)+.24*(paint.g-.5);
              col+=vec3(.19,.155,.045)*paint.b*(.18+value);
              col+=vec3(.32,.21,.09)*paint.a*smoothstep(.31,.75,value);
              col+=vec3(.156,.122,.048)*max(0.,brush-.88)*value;

              { float crestLit=nearLeaf*smoothstep(.52,.96,value), belly=nearLeaf*smoothstep(-.05,-.70,vClump)*(1.-smoothstep(.34,.80,value));
                col=mix(col,mix(vec3(.300,.372,.058),vec3(.462,.436,.070),clamp(.25*honey+.75*form*smoothstep(.1,.9,vClump),0.,1.))*(.74+.36*r1)*(.74+.48*paint.r),.72*crestLit); col*=mix(vec3(1.),vec3(.52,.70,.80),belly); }
              float backlit=pow(max(0.,dot(normalize(vOilPosition-cameraPosition),sunDir)),4.);
              float amber=nearLeaf*backlit*shell*(.22+.78*skyFace);
              col+=amber*vec3(.114,.080,.009);


              if(nearLeaf>0.){
                float skin=${te?"vCanopy.z":"canopySkin(vOilPosition)"}, shaded=1.-smoothstep(.30,.75,value);
                col*=mix(1.,mix(.66,1.10,skin),nearLeaf*shaded);
                col+=nearLeaf*shaded*skin*skyFace*skyFace*(.3+1.4*r1)*vec3(.012,.036,.024);
                col+=nearLeaf*shaded*(1.-skyFace)*skin*(.2+.9*r2)*vec3(.024,.036,.005);
              }
              { float l=dot(col,vec3(.2126,.7152,.0722)); col=max(vec3(0.),mix(vec3(l),col,1.+.06*nearLeaf*(1.-value)))*mix(vec3(1.),vec3(1.03,1.03,.96),nearLeaf); }
              if(plate>0.)col=mix(col,paintedCrown(vLeafRest,vSunSide,vClump,r2),plate);


              vec3 through=normalize(vOilPosition-cameraPosition);
              float against=smoothstep(.30,.88,dot(through,sunDir));
              if(against>0.){
                float thin=${te?"vCanopy.y":"crownThin(vOilPosition,through)"};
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
#endif`)},z){let W=new Ns({depthPacking:Fs,map:C,alphaTest:.5,side:ot});da(W,"tree",Ys(f.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,U);let Y=W.onBeforeCompile;W.onBeforeCompile=te=>{Y(te),te.fragmentShader=te.fragmentShader.replace("#include <map_fragment>",L2)},W.customProgramCacheKey=()=>"leaf-depth-v223-"+f.name,f.customDepthMaterial=W}D.customProgramCacheKey=()=>"treecards-"+f.name,console.log(`tree cards: ${f.geometry.attributes.position.count} verts, tint ${S?"COLOR_0":"none"}, canopy ${io.height.toFixed(1)} m x ${io.uWidth.value.toFixed(1)} m`)}else f.name.includes(pe.substrings.clothes)&&(f.userData.shadowDynamic=!0,j1(D),wt.pending=f);let N=S&&!C&&!F&&!(B?.name||"").startsWith(pe.prefixes.housePart)||k,G=f.userData.uniformPlaster||H||L||_||F||M||N;G||Ln(D,Ot,Rt,uo,{wind:f.name===pe.nodes.tree||Q,turf:f.parent?.name===pe.nodes.island,glass:!!B?.name?.startsWith(pe.prefixes.houseWindow),roof:B?.name===pe.materials.roofPaint1||B?.name===pe.materials.roofPaint2,bark:Q,soft:f.name.includes(pe.substrings.clothes),stiff:Te&&f.name.includes(pe.substrings.clothes),skim:B?.name===pe.materials.boat||B?.name===pe.materials.pier,trim:B?.name===pe.materials.houseRoofEdgeTrim,houseCentre:new X(...Xl.center),ground:f.parent?.name===pe.nodes.island?yo:null,bank:{level:Lr.level,time:so.t}}),f.userData.keepPainted=!0,f.userData.shadowRole={material:B?.name,cast:f.castShadow,receive:f.receiveShadow,response:M?"translucent canopy":N?"meadow":G?"authored sun/fill":"shared sun/fill"};let O=f.geometry.userData.lod&&a.get(f.geometry.userData.lod.id),V=f.userData.uniformPlaster?"walls":B?.name===pe.materials.roofPaint1?"roof":null;if(V){r[V]=f;let U=f.geometry.attributes.position;for(let q of new Set([f.geometry.index,O?.near,O?.far]))q?.array&&_m(q.array,W=>U.getZ(W)+3.52)}zm(r.roof,r.walls),B?.name===pe.materials.ground&&D.side===ot&&(D.side=xA,D.shadowSide=ot,Lm(f,D,Ge)),O&&mr?O.near?f.userData.lodPending={near:O.near,far:O.far||null}:O.far&&(f.userData.lod={near:f.geometry.index,far:O.far,on:"near"},mr.add(f)):Pn&&!O&&!N&&!M&&!k&&f.geometry.index&&f.geometry.index.count>=_f*3&&Pn.push(f),ma&&!N&&!M&&!k&&f.geometry.index&&f.geometry.index.count>=_f*3&&ma.push(f)},h=await Dy;h&&await xn.ready,hr=h&&xd(vd(xn,h),{keep:Te?Ms.keep:1,phone:Te});let u=[];t.traverse(f=>{f.isMesh&&u.push(f)});let A=[],i=performance.now();for(let f=0;f<u.length;f++){let y=u[f];performance.now()-i>4&&(no({type:"stage",stage:"building",frac:f/u.length}),await pr(),i=performance.now()),Xf=performance.now();let B=performance.now();await l(y),ht&&A.push([y.name,Math.round(performance.now()-B)])}ht&&(Je.visits=A.sort((f,y)=>y[1]-f[1]).slice(0,8)),Je.visited=performance.now(),We.add(t),Vo.push(t),Oe.doors=(()=>{let f=t.getObjectByName(pe.nodes.house);return f?Kn.map(y=>f.localToWorld(new X(...y.at))):[]})(),n&&(Oe.view=v2(n,vt)),Oe.door=Oe.doors[0]||null;{let f=t.getObjectByName(pe.nodes.house);if(f){f.updateWorldMatrix(!0,!1);let y=f.matrixWorld.clone().invert(),B=new X;Es.setKeepOut((C,S)=>(B.set(C,f.matrixWorld.elements[13],S).applyMatrix4(y),B.x>-5.3&&B.x<8.32&&B.z>-8.18&&B.z<1.16))}}let s,m=!1;Oe.prefetch=()=>{if(m||Xe.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;m=!0;let f=k1(Ci);s=caches.open("isola-world").then(async y=>{if(await y.match(f))return null;let B=await fetch(f,{priority:"low"});if(!B.ok)return null;let C=0,S=Ci?2667608:2463164,R=await(B.body&&typeof TransformStream=="function"?new Response(B.body.pipeThrough(new TransformStream({transform(z,M){C+=z.byteLength,Oe.state==="loading"&&(Oe.progress=Math.max(Oe.progress||0,.55*Math.min(C/S,1))),M.enqueue(z)}}))):B).blob();return R.size!==(Ci?2667608:2463164)?null:(y.put(f,new Response(R)).catch(()=>{}),R)}).catch(()=>null),s.then(()=>setTimeout(()=>{s=null},15e3))},Oe.load=async()=>{if(Oe.state!=="idle"||Xe.has("nohouse"))return;Oe.state="loading",Oe.t0=performance.now();let f=Oe.T={};Oe.progress=0;let y=s;s=null;let B,C=Bs;try{if(B=Oy(),Ci){let Q=new Aa().setWorkerLimit(Li).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Fe);C=new Ji().setMeshoptDecoder(xn).setKTX2Loader(Q)}let{loadInterior:S}=await import("./interior-AAAMNHQR.js");await S({approaching:y,yieldTask:pr,THREE:Ge,scene:We,loader:C,phone:Ci,still:To,levelsWorker:Xe.has("nolevels")?null:new URL("./simplify-worker.js?v="+an,import.meta.url).href,onProgress:Q=>{Oe.T===f&&Oe.state==="loading"&&(Oe.progress=Math.max(Oe.progress,Q))},root:t,collide:Wn,memoryTier:Te,marks:f,lookat:aA,pose:Xe.get("interior"),renderer:Fe,camera:Qe,fly:bn,clipAlso:[pe.nodes.meadow,pe.nodes.island],roof:{box:b0,names:pe}}),Oe.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-Oe.t0)} ms`),Oe.pending&&(Vr().show("100%",null),window.HOUSE_WALK.enter())}catch(S){Oe.state="failed",Vr().hide(),console.error("the house failed to load",S)}finally{Oe.pending&&(Oe.pending=!1,wn.releaseMovement()),B?.(),C!==Bs&&C.ktx2Loader.dispose()}},(Xe.has("interior")||ht&&Xe.has("scroll"))&&Oe.load();let d=()=>{--Jf===0&&xn.useWorkers?.(0),Ti&&Ti.dispose()},g=async()=>{let f=B=>no({type:"stage",stage:"warming",frac:B}),y;for(let B=0;B<2;B++)try{f(.035),y=await(B0||(Is||hg()).then(C=>N2(C,Li)));break}catch(C){console.warn("meadow load",C),await Promise.allSettled([nc(Y2),nc(j2)])}finally{B0=Is=null}if(d(),!y){Xm("The meadow could not load.");return}{f(.09);let B=y.scene;y=null,B.userData.terrainProfile!==Ss.version&&console.warn("meadow: terrain profile "+B.userData.terrainProfile+" vs the core's "+Ss.version);let C=[];B.traverse(S=>{S.isMesh&&C.push(S)});for(let S of C)await Gn(),await l(S);if(f(.19),Kt&&Kt.clearMeadow(B,d1),La(B,new Set),cn.length&&!Xe.has("capture")){B.updateMatrixWorld(!0);let S=cn[0].mesh,Q=[...h1(),dA.material(S.material)].filter(R=>R!==S.material).map(R=>E1(S,R));await rl(Ge,Fe,We,B,Q,"meadow",null,R=>f(.19+.19*R)).catch(R=>console.warn("meadow staging",R))}We.add(B),Vo.push(B),Je.meadowReady=performance.now(),D1().then(S=>{S&&console.info(`cache: ${S} old world file${S>1?"s":""} removed`)})}};{let f=null,y=null;if(t.traverse(C=>{C.isMesh&&C.userData.treeBark&&(f=C),C.isMesh&&C.userData.treeCards&&(y=C)}),y&&hr){let C=ld(y.geometry,"_leaf_seed");Ms.attach(y,S=>C.getX(S),!0)}f&&hr&&(f.userData.lod={near:f.geometry.index,far:hr.far,on:"near"},_r.add(f));let B=f&&await zy;if(B&&(await xn.ready,F2=dd(f,ud(xn,B),Te)),f&&!f.castShadow){let C=tu(f.geometry.attributes.position,[31.38,Ad+.5,-3.01],10.5);C&&(We.add(C),gn.push(C))}}Je.twigs=performance.now(),await pr();let p=Zu(t,pe);if(p){if(xo.has("warp"))for(let f of p.spots)f.add(Ly(f,b0));z0.setRoof(p.spots,p.yaw)}t.traverse(f=>{f.isMesh&&f.material?.name===pe.materials.chimneyFlue&&f.material.color.setHex(1971729)});{let f=t.getObjectByName(pe.nodes.house),y=null;if(t.traverse(B=>{B.isMesh&&B.material?.name===pe.materials.doorStep&&(y=B)}),f){f.updateWorldMatrix(!0,!1);let B,C,S=[];f.traverse(F=>{F.material?.name?.startsWith(pe.prefixes.houseWindow)&&F.geometry.attributes.position.count===4&&S.push(F),F.material?.name===pe.materials.houseRearDoor&&(B=F),F.material?.name===pe.materials.housePaintRetint&&(C=F)}),Mm(t,pe,f);let Q=O1(),R=w0=U1(),z=new Ma().setFromMatrix4(f.matrixWorld).invert();for(let F of[Q,R])zc(F.material,Ot,Rt,bo,uo,null,F===R),F.userData.houseWarp=!0,F.castShadow=!0,F.userData.keepPainted=!0,f.add(F),_r.add(F);Q.geometry.boundingSphere.radius+=.09,Q.customDepthMaterial=new Ns({depthPacking:Fs,side:ot});for(let F of[Q.material,Q.customDepthMaterial])$d(F,wo,so.t,z);Ph(Ge,B,F=>Ln(F,Ot,Rt,uo),C,f,S),f.traverse(F=>{if(F.userData.doorHardware===void 0)return;Xc(F.geometry);let{broad:P}=F.userData,N=F.geometry.index?.array;delete F.userData.broad,P&&N&&R0&&(F.userData.lod={near:F.geometry.index,far:null,on:"near",fine:[{error:.004,index:new Be(Uint16Array.from(P,G=>N[G]),1)}]},R0.add(F))});let{w:M,d:k}=Fn,D=f.localToWorld(new X(Fn.x,0,Fn.z)),T=new X(1,0,0).transformDirection(f.matrixWorld),H=new X(0,0,1).transformDirection(f.matrixWorld),L=new Ce(T.x,T.z).normalize();vn.c.value.set(D.x,D.z,L.x,L.y),vn.half.value.set(M/2+.06,k/2+.06),yo&&(yo.uniforms.uStoneFrame.value.copy(vn.c.value),yo.uniforms.uStoneHalf.value.set(M/2,k/2));let _=f.localToWorld(new X((vt.x[0]+vt.x[1])/2,0,(vt.z[0]+vt.z[1])/2));if(vn.hc.value.set(_.x,_.z,L.x,L.y),vn.hh.value.set((vt.x[1]-vt.x[0])/2-.42,(vt.z[1]-vt.z[0])/2-.42),yo&&(yo.uniforms.uHomeFrame.value.copy(vn.hc.value),yo.uniforms.uHomeHalf.value.copy(vn.hh.value)),y){y.updateWorldMatrix(!0,!1);let F=y.geometry.index?y.geometry.toNonIndexed():y.geometry.clone(),P=f.matrixWorld.clone().invert().multiply(y.matrixWorld),N=F.attributes.position,G=new X,O=new X,V=[],U=-1e9,q=1e9;for(let Y=0;Y<N.count;Y+=3){if([0,1,2].every($=>(G.fromBufferAttribute(N,Y+$).applyMatrix4(P),cl.old(G.x,G.y,G.z))))continue;let te=0,oe=0;for(let $=0;$<3;$++)G.fromBufferAttribute(N,Y+$).applyMatrix4(P),te+=G.x/3,oe+=G.z/3;if(!(te>1.3&&te<3.16&&oe>.62&&oe<1.56)){V.push(Y);continue}for(let $=0;$<3;$++)O.fromBufferAttribute(N,Y+$).applyMatrix4(y.matrixWorld),U=Math.max(U,O.y),q=Math.min(q,O.y)}if(U>-1e8){let Y=new je;for(let[ee,Z]of Object.entries(F.attributes)){let ie=new Z.array.constructor(V.length*3*Z.itemSize);V.forEach((ce,re)=>ie.set(Z.array.subarray(ce*Z.itemSize,(ce+3)*Z.itemSize),re*3*Z.itemSize)),Y.setAttribute(ee,new Be(ie,Z.itemSize,Z.normalized))}y.geometry.dispose(),y.geometry=Y,q-=.23;let te=U-q,oe=jd(M,te,k);oe.applyMatrix4(new Ye().makeBasis(T,new X(0,1,0),H).setPosition(D.x,q+te/2,D.z)),oe.applyMatrix4(y.matrixWorld.clone().invert());let ae=y.material.clone();zc(ae,Ot,Rt,bo,uo),Jd(ae);let $=new Ee(oe,ae);$.name="IQ_door_step_stone",$.castShadow=y.castShadow,$.receiveShadow=y.receiveShadow,$.userData={...y.userData},$.position.copy(y.position),$.quaternion.copy(y.quaternion),$.scale.copy(y.scale),y.parent.add($)}let W=Kn.find(Y=>Y.tint&&Y.frame===pe.materials.doorStep);if(W){let Y=y.geometry.index?y.geometry.toNonIndexed():y.geometry,te=Y.attributes.position,oe=f.matrixWorld.clone().invert().multiply(y.matrixWorld),ae=new X,$=[],ee=[];for(let Z=0;Z<te.count;Z+=3){let ie=0,ce=0,re=0,ge=1e9;for(let be=0;be<3;be++)ae.fromBufferAttribute(te,Z+be).applyMatrix4(oe),ie+=ae.x/3,ce+=ae.y/3,re+=ae.z/3,ge=Math.min(ge,ae.y);(ie>W.x[0]-.08&&ie<W.x[1]+.08&&re>W.hinge[1]-.105&&re<W.hinge[1]+.035&&ge>W.y[0]-.025&&ce>W.y[0]+.01?ee:$).push(Z)}if(ee.length){let Z=Ae=>{let be=new je;for(let[ye,we]of Object.entries(Y.attributes)){let Re=new we.array.constructor(Ae.length*3*we.itemSize);Ae.forEach((Me,se)=>Re.set(we.array.subarray(Me*we.itemSize,(Me+3)*we.itemSize),se*3*we.itemSize)),be.setAttribute(ye,new Be(Re,we.itemSize,we.normalized))}return be},ie=Z($),ce=Z(ee);for(let Ae of[ie,ce])Ae.computeBoundingSphere(),Ae.computeBoundingBox();Y!==y.geometry&&Y.dispose(),y.geometry.dispose(),y.geometry=ie;let re=y.material.clone();re.onBeforeCompile=y.material.onBeforeCompile,re.customProgramCacheKey=y.material.customProgramCacheKey,re.color.multiply(new st(...W.tint)),re.name=y.material.name+"_frame";let ge=new Ee(ce,re);ge.name="IQ_rear_door_frame",ge.castShadow=y.castShadow,ge.receiveShadow=y.receiveShadow,ge.userData={...y.userData},ge.position.copy(y.position),ge.quaternion.copy(y.quaternion),ge.scale.copy(y.scale),y.parent.add(ge),Xc(ce)}}Xc(y.geometry)}}}console.info("shadow-audit-v166 "+JSON.stringify(ws.map(f=>({name:f.name,...f.userData.shadowRole,movingDepth:!!f.customDepthMaterial}))));{let f=t.getObjectByName(pe.nodes.island),y=new lt().setFromObject(f||t);wo.init(y)}if(window.S=We,window.RENDERER=Fe,window.CAM=Qe,window.CTRL=rA,window.PHYS={Wind:Di,Grass:wo,Tree:io,Cloth:wt,Part:D0},vg(!0),Je.halve0=performance.now(),Te){let f=[];al(We,y=>f.push(y),ga);for(let y of f)tc(y,1024)&&await Gn()}Je.halve=performance.now();let I=Pn&&Pn.length?S2(We,Pn):[],w=ma&&ma.length?Q2(ma):null,x=f=>!!f.material?.name?.includes(pe.substrings.bark),b=f=>!!f.userData.sashRanges||(f.name===pe.nodes.island||f.parent?.name===pe.nodes.island)&&!f.userData.lod?.far||!!f.geometry.attributes._leaf_pivot||!!f.geometry.attributes._root3q||f===wt.mesh||f===wt.pending;if(mr&&xr&&!Xe.has("fulldetail")){Si=Ff(Hf(We,1500,b));for(let{o:f}of Si)(x(f)||f.name===pe.nodes.island||f.parent?.name===pe.nodes.island)&&(f.userData.keepThin=0)}Vf=y1(ws,pe),Kf=[...Vf,...Qi.flatMap(f=>f.meshes).map(f=>({mesh:f,drift:.95}))],w0&&(w0.geometry.computeBoundingBox(),Kf.push({mesh:w0,drift:.35}));{let f=t.getObjectByName(pe.nodes.house);f&&(f.updateWorldMatrix(!0,!1),Ri=Os(f.matrixWorld))}We.traverse(f=>{let y=Zc(f,pe);y&&To.add(f,y)});let E=La(We,new Set([(wt.mesh||wt.pending)&&(wt.mesh||wt.pending).geometry,...I.map(f=>f.geometry)]));if(console.info(`memory: ${(E/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Je.release=performance.now(),xo.has("warp")){let f=b0,y={uHB0:{value:f.min.clone()},uHB1:{value:f.max.clone()}},B=S=>{Object.assign(S.uniforms,y);let Q=/uniform mat4 uShMatrix/.test(S.vertexShader)&&/vShCoord\s*=/.test(S.vertexShader);S.vertexShader=`uniform vec3 uHB0, uHB1;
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
          #include <project_vertex>`)},C=S=>{if(S.userData.warped)return;S.userData.warped=!0;let Q=S.onBeforeCompile,R=S.customProgramCacheKey.bind(S);S.onBeforeCompile=(z,M)=>{Q&&Q(z,M),B(z)},S.customProgramCacheKey=()=>R()+"-warp",S.needsUpdate=!0};We.traverse(S=>{if(!(!S.isMesh||!S.userData.houseWarp)){for(let Q of Array.isArray(S.material)?S.material:[S.material])C(Q);S.castShadow&&(S.customDepthMaterial?C(S.customDepthMaterial):(S.customDepthMaterial=new Ns({depthPacking:Fs}),C(S.customDepthMaterial),S.userData.shadowStatic=!0))}})}let v=F2;if(v&&(We.add(v),Vo.push(v),To.add(v,1),_r.add(v)),yo&&xo.has("grass")){let f=Mh(ho,wo,o,Kt?.footprint,va.island);if(Ln(f.material,Ot,Rt,uo,{leafy:!0}),We.add(f),Vo.push(f),To.add(f,Zc(f,pe)),Xe.get("turf")!=="0"){let B=yo.uniforms.uGroundBox.value;bs=tp(Te?"phone":"desk",{...yo.uniforms,...D0.uniforms,uGardenBrush:fo(),uTurfSun:Ot,uWt:so.t,uWindMean:so.spd,uGustDir:so.gust,uGrassLean:wo.uLean,uGrassFlut:wo.uFlut,uGrassTex:wo.uTex,uGrassMin:wo.uMin,uGrassSize:wo.uSize,uShMatrix:Rt.matrix,uShMap:Rt.map,uShSize:Rt.size,uShOn:Rt.on,uShLite:Rt.lite},ep(B,ho,(C,S)=>fs(C,S,o,Kt?.footprint)),B),We.add(bs.group),Vo.push(bs.group),ht&&(window.TURF=bs)}let y=o&&Th(ho,wo,o,Te);y&&(Ln(y.material,Ot,Rt,uo,{turf:!0}),We.add(y),Vo.push(y),Yf.add(y),To.add(y,Zc(y,pe)));{let B=qh(ho,Lr.level.value,(C,S,Q)=>fs(C,S,o,Kt?.footprint)<Q,Te);Ln(B.material,Ot,Rt,uo),We.add(B),Vo.push(B),To.add(B,.05),Te&&gn.push(B)}{let B=Vu(ho,{level:Lr.level,time:so.t},Te);Ln(B.material,Ot,Rt,uo,{leafy:!0}),We.add(B),Vo.push(B),B.userData.lod={near:B.geometry.index,far:new Be(new B.geometry.index.array.constructor(0),1),on:"near"},M0.add(B),gn.push(B);let C=Ku(ho,{level:Lr.level},Te);C.userData.lod={near:C.geometry.index,far:B.userData.lod.far,on:"near"},We.add(C),Vo.push(C),M0.add(C),gn.push(C)}}(async()=>{no({type:"stage",stage:"warming"});let f=Promise.resolve(null);Kt&&(f=Kt.build().catch(k=>(console.error("station failed",k),null)));try{await g()}catch(k){console.error("meadow",k),Ar("The meadow could not load.");return}let y=await f;Kt&&y&&(_r.add(Kt.picnic),_r.add(Kt.seat)),await pr(),_r.update(Qe),Yf.update(Qe),M0.update(Qe);let B=C1(Ge,We,Qe,{hides:Ri?.from(Qe.position)?(k,D)=>!D.userData.houseWarp&&Ri.hides(k):null,boxes:k=>To.boxesNow(k)});try{await Ko.prepare(We,Qe,B.now,S1(Fe,We,Cs.light))}catch(k){console.warn("compileAsync",k)}Je.compiled=performance.now();let C=[];if(al(We,k=>{!k.isDataTexture&&!k.isVideoTexture&&!k.isCubeTexture&&k.version&&k.image?.width&&k.image?.height&&k.image.complete!==!1&&C.push(k)}),await B1(Fe,C,k=>no({type:"stage",stage:"warming",frac:.415+.15*k})),Je.uploaded=performance.now(),Je.programs=await Q1(Fe,pr),Je.bindings=performance.now(),!Xe.has("capture")){let k=u.filter(D=>D.visible&&!D.isSkinnedMesh&&!D.geometry.userData.dynamic&&!Array.isArray(D.material)&&D.geometry.attributes.position?.count>=16e3);if(k.length){let D=T=>no({type:"stage",stage:"warming",frac:.565+.185*T});await rl(Ge,Fe,We,new Wt,k,"island",null,D).catch(T=>console.warn("island staging",T))}}Je.staged=performance.now(),no({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(k=>requestAnimationFrame(k));let S=performance.now();hA(),Je.warm=[Math.round(performance.now()-S)],no({type:"stage",stage:"warming",frac:.94});let Q=I1(Fe.getContext());if(wt.pending){let k=wt.pending;await wt.prepare(k,pr),wt.pending=null;let D=eu(H=>Ln(H,Ot,Rt,uo));if(await Ko.prepare(We,Qe,[D]),We.add(D),Vo.push(D),_r.add(D),Te&&(D.castShadow=!1,gn.push(D)),!k.castShadow){let H=ou(wt);H&&(We.add(H),gn.push(H))}let T=k.userData.lodPending;if(T&&mr){k.userData.lodPending=null;for(let H of["near","far"])T[H]&&(T[H]=wt.line.thin(T[H]));k.userData.lod={near:T.near,far:T.far,on:"near"},k.geometry.setIndex(T.near),mr.add(k)}}await Q,no({type:"stage",stage:"warming",frac:1}),await pr(),Je.warmed=performance.now(),sl(We,Fe,ga),setTimeout(()=>sl(We,Fe,ga),15e3),Je.ready=performance.now(),setTimeout(()=>M1(Fe,B.later,k=>Ko.prepareOne(k,We,Qe)).then(k=>{Je.allPrograms=[k,performance.now()]},k=>console.warn("later shaders",k)),250),!Xe.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let k=document.querySelector("meta[name=rooms]")?.getAttribute("content");k&&!Xe.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:k,fetchPriority:"low"}))},4e3),Kt&&y&&import("./host-LUHVX6R7.js").then(({createSeat:k})=>{ao=k({renderer:Fe,camera:Qe,scene:We,station:Kt,sea:On,pano:vr.panoTex,onChange:D=>{Es.setQuiet(D),D||(Qe.fov=bn.fov0,Qe.updateProjectionMatrix(),wn.releaseMovement(),wn.syncFromCamera())}}),ht&&(window.FISHSEAT=ao),ao&&Xe.get("fish")==="seat"&&ao.sit()}).catch(k=>console.warn("the fishing seat did not load",k)),Kt&&ht&&(window.STATION=Kt);let R=(k,D)=>Math.round(Je[D]-Je[k]);console.info(`load: fetch ${R("t0","fetched")} ms, parse ${R("fetched","parsed")} ms, build ${R("parsed","visited")} ms, finish ${R("visited","ready")} ms (warm-up included)`),window.T_LOAD=Je;let z=document.getElementById("loading");if(z.style.opacity=0,setTimeout(()=>z.remove(),700),no({type:"ready"}),pg.ready(),mr&&!Xe.has("fulldetail")&&Em(We),F0.ready(),ht&&Xe.get("off")){let k=new Set(Xe.get("off").split(","));if(k.has("post")&&gg(!1),k.has("mirror")&&(dt.noMirror=!0),k.has("shadow")&&(Fe.shadowMap.enabled=!1),k.has("meadow"))for(let{mesh:D}of cn)D.visible=!1;k.has("tree")&&We.traverse(D=>{D.isMesh&&D.geometry.attributes._tree_id&&(D.visible=!1)}),k.has("water")&&On&&(On.visible=!1),console.info("off: "+[...k].join(", "))}if(Bs.loadAsync("./fish.glb?v="+eA).then(k=>{let D=null;k.scene.traverse(T=>{T.isMesh&&!D&&(D=T)}),D&&Es.leap.setModel(D)}).catch(k=>console.warn("fish.glb did not load; no fish leaps",k)),w){for(let k of w)To.has(k.o)&&(k.corners=k.positions.slice());Je.lightenPending=!0,R2(w,{workerUrl:new URL("./simplify-worker.js?v="+an,import.meta.url).href,ratio:.04,error:.4,fine:{errors:Qy,moving:ma.filter(k=>k.customDepthMaterial?.customProgramCacheKey?.()==="wood-depth-v346"||k===wt.mesh||k===wt.pending)}}).then(k=>{Je.mirrorFar=k;for(let D of w)D.o.userData.lod&&jf.add(D.o),D.corners&&(To.levelsOf(D.o,D.corners),D.corners=null);console.info("mirror levels (desktop): "+k.map(D=>`${D[0]} ${D[1]} -> ${D[2]}`).join("; ")+` in ${k[0]?k[0][3]:0} ms`)},k=>console.warn("mirror levels failed; the mirror keeps every triangle",k)).finally(()=>{Je.lightenPending=!1})}let M=()=>{if(!Si)return;let k=Hf(We,1500,T=>b(T)||Si.some(H=>H.o===T)).filter(T=>T.geometry.attributes.position.array),D=wt.mesh?.userData.lod?[wt.mesh]:[];k2([...Si,...Ff([...k,...D])],{workerUrl:new URL("./simplify-worker.js?v="+an,import.meta.url).href,each:T=>{T.o.userData.lod.fine&&R0.add(T.o),To.has(T.o)&&To.levelsOf(T.o,T.positions)}}).then(T=>{Je.eyeLevels=T,console.info("eye levels (phone): "+T.map(H=>H.join(" ")).join("; ")+` in ${T.ms} ms`)},T=>console.warn("no eye levels; the near ones stay",T))};if(Pn?.length||M(),Pn&&Pn.length){Je.lightenPending=!0;let k=(wt.mesh||wt.pending)&&(wt.mesh||wt.pending).geometry;M2(Pn,I,{workerUrl:new URL("./simplify-worker.js?v="+an,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([k])}).then(D=>{Je.lightened=D;for(let T of Pn)T.userData.lod&&(mr.add(T),To.levelsOf(T));console.info("lightened (phone): "+D.map(T=>`${T[0]} ${T[1]} -> ${T[2]} near / ${T[3]} far tris`).join("; ")+` in ${D[0]?D[0][4]:0} ms`)},D=>{console.warn("lightening failed; the phone keeps every triangle",D),La(We,new Set([(wt.mesh||wt.pending)&&(wt.mesh||wt.pending).geometry]))}).finally(()=>{Je.lightenPending=!1,Je.lighten=performance.now(),M()})}if(yn.readyAt||(yn.readyAt=performance.now()),Te){let k=new lo,D=new Ye,T=new eo;wt.seen=()=>{let H=wt.mesh;return!H||H.castShadow||!H.visible?!!H&&H.castShadow:(H.geometry.boundingSphere||H.geometry.computeBoundingSphere(),T.copy(H.geometry.boundingSphere).applyMatrix4(H.matrixWorld),T.radius+=1,D.multiplyMatrices(Qe.projectionMatrix,Qe.matrixWorldInverse),k.setFromProjectionMatrix(D),k.intersectsSphere(T))}}Xe.get("tier")==="phone"&&En.wholeLadder()})()},e=>{nc(Of),console.error("island_world.glb failed to parse",e),Ar("The island could not load.")});var mg=!0,Ko=Up({renderer:Fe,samples:ht&&+Xe.get("msaa")||(Te&&!oA?4:2),halfKuwahara:!1});X2=!0;b1(Ko.target);ht&&(window.POST=Ko);var pg=Np({renderer:Fe,scene:We,extraTextures:ga,build:an,overlay:Xe.has("stats"),tier:()=>({memory:Te,touch:document.body.classList.contains("touch"),applied:yn.applied,ladderOn:yn.on}),load:()=>Je,targets:()=>{let e=Fe.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...Ko.targets()),On){let n=On.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return Cs.light&&Cs.light.shadow.map&&t.push({name:"shadow",w:Cs.light.shadow.mapSize.x,h:Cs.light.shadow.mapSize.y,bpp:8}),T0.cache&&t.push({name:"shadow cache",w:T0.cache.width,h:T0.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(so.on=!1);ag();function gg(e){mg=e}var{SUN:Cs,placeSun:qy,setLiveLight:vg,updateShadowMapSize:Vy,updateShadowUniforms:Ky}=t2({scene:We,oilSun:Ot,plasterLive:uo,visibleSunOn:nA,shadow:Rt,knobs:dt}),T0=o2({renderer:Fe,light:Cs.light,knobs:dt});ht&&(window.SHADOW_CACHE=T0);{let e=Fe.shadowMap,t=e.render,n=io,o=new Ce,r=n.uBranch.value.map(()=>new Ce);e.render=function(...a){if(!(Te&&dt.shadowHold&&dt.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,a);let c=n.uFlutter.value,l=[yt.heave.value,yt.roll.value,yt.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((h,u)=>{r[u].copy(h),h.set(0,0)}),n.uFlutter.value=0,yt.heave.value=yt.roll.value=yt.pitch.value=0;try{return t.apply(this,a)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((h,u)=>h.copy(r[u])),n.uFlutter.value=c,[yt.heave.value,yt.roll.value,yt.pitch.value]=l}}}if(ht){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:X,MathUtils:Tt,camera:Qe,FLY:bn,setCamMode:rg,restoreHero:sA,LOOKAT:aA,HOME_DROP:eg,postMat:Ko.material,Wind:Di,WIND:so,placeSun:qy,HORIZON:Cy,applyHorizon:ng,COLLIDE:Wn,groundY:ho,windowVariants:Vc,TERRAIN_PROFILE:Ss,setPainterly:gg,setLiveLight:vg,VISIBLE_SUN:H0,BUILD:an})}var Yy=document.getElementById("fps"),Pf=0,Gf=performance.now(),pa=performance.now(),ha=0,Mi=0,ys=Fr;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{pa=performance.now()},{passive:!0});var P2=0,I0=performance.now(),Wf=new X;function xg(){if(!Oe.door||Oe.state==="ready"||Oe.pending||Xe.has("nohouse"))return;Qe.getWorldDirection(Wf);let e=!1;for(let t of Oe.doors){let n=t.x-Qe.position.x,o=t.z-Qe.position.z,r=Math.hypot(n,o);r>30||Math.abs(Qe.position.y-t.y)>3||(Oe.state==="idle"&&r<20&&Oe.prefetch(),r<4.5&&n*Wf.x+o*Wf.z>.35*r&&(e=!0))}Oe.byDoor=e,e?Vr().show(Oe.state==="failed"?"try again":a1.in,()=>{bn.on||rg("fly"),wn.releaseMovement(),Oe.pending=!0,Vr().show("0%",null),Oe.state==="failed"&&(Oe.state="idle"),Oe.load()}):Vr().hide()}var C0=R1(Fe.getContext()),G2={position:new X,rotation:new Zt,projection:new Ye,w:0,h:0,remember(){this.position.copy(Qe.position),this.rotation.copy(Qe.quaternion),this.projection.copy(Qe.projectionMatrix),this.w=Fe.domElement.width,this.h=Fe.domElement.height},unchanged(){return this.w===Fe.domElement.width&&this.h===Fe.domElement.height&&this.position.distanceToSquared(Qe.position)<1e-8&&1-Math.abs(this.rotation.dot(Qe.quaternion))<1e-10&&this.projection.equals(Qe.projectionMatrix)}};Fe.setAnimationLoop(e=>{if(!Je.ready)return;let t=window.SCROLL;if(t?.busy&&(pa=performance.now(),t.inside)){Mi=ha=0,I0=pa,t.frame(e);return}let n=C0.ready(),o=performance.now(),r=Oe.pending&&Oe.state==="loading";if(r&&(Vr().show(Math.min(99,Math.round(100*Oe.progress))+"%",null),(!n||!En.resizePending)&&G2.unchanged()&&(C0.slow||Oe.view?.covered(Qe)))){Mi=ha=0,I0=o;return}wn.active()&&(pa=o);let a=!(ao&&ao.busy)&&o-pa>(ys?2e4:2e3),c=dt.dragFps!==!1&&o-pa<400,h=a&&window.HOUSE_WALK?.cat?.inAction()?ys?1e3/30:1e3/60:ys?1e3/20:1e3/30,u=r?1e3/12:a?h:ys&&!c?1e3/30:0;if(ht&&(window.__rest={idle:a,minInterval:u,sinceInput:Math.round(o-pa),touch:ys}),e>0||(e=o),u||(ha=0),u){if(e<ha-4)return;ha=e-ha>u?e+u:ha+u}let A=performance.now(),i=Mi?e-Mi:A-I0;Mi=e;let s=i/1e3,m=Math.min(s,a?1/15:1/30),d=Math.min(s,.1);yn.on&&yn.readyAt&&A-yn.readyAt>3e3&&!a&&!r&&En.tierStep(i,A,ys?40:20),yn.readyAt&&pg.frame(i),I0=A,so.on&&(P2+=m,Di.step(m),wo.step(m),io.step(m),wt.step(m)),so.t.value=P2,vr.update(d),Es.update(d),lA.update(d),z0.update(d),n&&yg(),ao&&ao.busy?ao.tick(d):(bn.on?ig(d):cg(d),xg(),xa.tick(d)),D0.update(Qe.position,A/1e3),A-Gf>=500&&(Yy.textContent=`${Math.round(Pf*1e3/(A-Gf))} fps \xB7 wind ${Di.U.toFixed(1)} m/s`,Pf=0,Gf=A),!bn.on&&!(ao&&ao.busy)&&(rA.update(),sg(null)),ao&&ao.near(Qe.position),n&&(Pf++,hA(e),t?.busy&&t.after(m),Oe.state==="loading"||Oe.state==="idle"&&Oe.byDoor?(G2.remember(),C0.submitted()):C0.clear())});var S0=!0,W2=-1,O2=0,Zf=0;function yg(){En.resizeForFrame()&&(Qe.aspect=innerWidth/innerHeight,bn.fov0=og(Qe.aspect),ao?.busy||(Qe.fov=bn.fov0),ng())}function hA(e=performance.now()){En.resizePending&&yg(),window.HOUSE_WALK?.cat?.advance(e),Zf++;let t=.5*Fe.domElement.height*Math.abs(Qe.projectionMatrix.elements[5]),n=Ms.update(Math.hypot(Qe.position.x-io.cx,Qe.position.z-io.cz),t);if(Ms.main(),Te){Q0.update(Qe);let l=mr.update(Qe),h=performance.now();(dt.shadowHold&&dt.shadowEveryFrame!==!0?l||Math.abs(n-W2)>.05||h-O2>4e3:dt.shadowEveryFrame!==!1||(Zf&1)===1)&&(S0=!0,W2=n,O2=h),Fe.shadowMap.autoUpdate=!1,Fe.shadowMap.needsUpdate=S0,S0=!1}_r.update(Qe)&&(S0=!0),dt.eyeLevel!==!1&&(jf||R0)?.eye(Qe,t,dt.eyePx),Yf.update(Qe),M0.update(Qe);for(let l of Qi)l.update(Qe);ki&&ki.updateCamera(Qe,Lr.level,ao?.busy,ao&&Kt.SEAT),Vy(),Ky(),um(so.t.value),L0.value=dt.lodOff?0:1,dt.mirrorKeep!==void 0&&(uA.value=dt.mirrorKeep),ol(Qe,1,L0.value>=.5,dt.lodRangeOff),dA.update(Qe),bs?.update(Qe,Fe);let o=window.HOUSE_WALK,r=(o?o.byClosedWall:Oe.byDoor)&&dt.doorView!==!1&&Oe.view,a=dt.roomView!==!1&&o?.windows,c=ao?.seated&&!Te&&Fe.shadowMap.autoUpdate&&dt.bankShadows!==!1&&n2(Qe,Ot.value,io);try{if(c)for(let h of $f)h.castShadow&&(Nf.push(h),h.castShadow=!1);let l=dt.sightLines===!1?null:Vf;r&&r.begin(Qe,On,cn,Qi,l),a&&a.begin(Qe,o.doors,Fe.shadowMap,Vo,On,cn,Qi,dt.roomInMirror?null:gn,dt.roomRanges!==!1,l,Oe.view,dt.storeys!==!1?o.storeys:null),dt.turfCut!==!1&&bs?.cut($2(Qe)),mg?Ko.render(We,Qe,dt):Fe.render(We,Qe)}finally{for(;Nf.length;)Nf.pop().castShadow=!0;By(),a&&a.end(),r&&r.end()}}window.RENDER_ONCE=hA;ht&&(window.BODIES=To);window.STEP=e=>{bn.on?ig(e):cg(e),xg()};window.HOUSE=Oe;U2();
