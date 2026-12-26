import{$ as b1,A as el,B as tl,C as Xi,D as f1,E as A1,F as $i,G as u1,H as d1,I as h1,J as ol,K as m1,L as p1,M as Br,N as _a,O as La,P as Zi,Q as y1,R as ec,U as w1,Z as E1,a as Yn,b as vt,ba as rl,c as a1,ca as B1,d as Kr,da as I1,ea as C1,fa as S1,g as me,ga as M1,h as Bt,ha as Q1,i as za,ia as R1,j as s1,ka as Fa,l as Zo,la as al,ma as tc,n as en,na as sl,o as ho,oa as k1,p as Qn,pa as T1,qa as oc,ra as D1,sa as nc,t as Yi,u as Rn,v as i1,w as ji,x as c1,y as l1,z as ln}from"./chunk-5L7LDKPI.js";import{a as Ji,b as Z0,c as g1,d as nl,e as v1,f as x1}from"./chunk-SPIK5QBZ.js";import{$ as Y0,A as Fo,Aa as ye,B as Ho,Bb as t1,C as Sa,Ca as OA,Cb as Ki,D as Mn,Da as gt,Db as Hs,E as SA,Ea as Wi,Eb as o1,F as MA,Fa as Oi,G as QA,Ga as uo,H as RA,Ha as No,Hb as n1,I as kA,J as TA,Ja as UA,Jb as Da,K as DA,Ka as Ui,L as zA,La as Fs,M as V0,Ma as Pt,Mb as X0,N as _A,Na as qA,Nb as r1,Oa as VA,Ob as $0,Pa as ka,Pb as We,Qa as KA,Ra as Kn,T as _s,U as K0,V as yo,Va as Xo,W as LA,X as FA,Xa as YA,Y as HA,Za as jA,_ as Ma,_a as JA,a as Ur,aa as NA,b as qr,ba as Qt,c as gA,ca as Ce,cb as XA,d as vA,da as Qa,e as xA,eb as j0,f as q0,fb as $A,g as ot,ga as bt,gb as ZA,ha as br,hb as qi,i as yA,ia as PA,ib as e1,j as wA,ja as Zt,k as EA,ka as X,kb as Vi,l as bA,la as ft,lb as $o,m as BA,ma as eo,mb as J0,n as IA,na as Gi,o as zs,oa as je,p as Ca,qa as Ra,qb as Ta,r as Vn,ra as st,ta as pt,u as $t,ua as Ls,va as Ee,w as Pi,wa as GA,x as xo,xa as WA,y as CA,ya as Ne,z as Vr,za as Je}from"./chunk-Y3J2SMRY.js";import"./chunk-WOT6VMZA.js";function z1(e,t,n=!0){let o=e.geometry,r=o.attributes._flower_root,a=o.index;if(!r||!a)return null;let i=[],l=[],m=new Map,u=o.attributes.position,A=new X;for(let I=0;I<a.count;I+=3){let w=a.getX(I),x=Math.floor(r.getX(w)/12)*128+Math.floor(r.getZ(w)/12),b=m.get(x);b||(b={box:new ft,indices:[],ordinal:[],far:[],starts:[]},m.set(x,b));let E=t?.get(w);if(E){for(let v=0;v<E.length;v+=3)l.push(I),b.starts.push(I);b.far.push(...E),i.push(...E)}b.ordinal.push(I);for(let v=I;v<I+3;v++){let f=a.getX(v);b.box.expandByPoint(A.fromBufferAttribute(u,f)),b.indices.push(f)}}if(m.size<2)return null;let c=i.length?Uint32Array.from(l):null;c&&o.setIndex(new Ee(new a.array.constructor(i),1));let s=e.matrixWorld.getMaxScaleOnAxis(),h=[];for(let[I,w]of m){let x=new Je;for(let[B,C]of Object.entries(o.attributes))x.setAttribute(B,C);let b=w.indices.length,E=new a.array.constructor(b+w.far.length);E.set(w.indices),E.set(w.far,b),x.setIndex(new Ee(E,1)),x.setDrawRange(0,b),x.boundingBox=w.box,x.boundingSphere=w.box.getBoundingSphere(new eo);let v=w.box.clone().applyMatrix4(e.matrixWorld).getSize(A);x.boundingSphere.radius=(v.length()*.5+.52)/s;let f=new ye(x,e.material);f.name=e.name+"_field_"+I,f.position.copy(e.position),f.quaternion.copy(e.quaternion),f.scale.copy(e.scale),f.updateMatrix(),f.matrixAutoUpdate=!1,f.customDepthMaterial=e.customDepthMaterial,f.castShadow=e.castShadow,f.receiveShadow=e.receiveShadow,f.renderOrder=e.renderOrder,f.userData=e.userData,e.parent.add(f);let y=w.box.clone().applyMatrix4(e.matrixWorld);h.push({mesh:f,ordinal:Uint32Array.from(w.ordinal),offset:b,region:y,far:w.starts.length?Uint32Array.from(w.starts):null,small:!1})}o.boundingSphere||o.computeBoundingSphere();let d=o.boundingSphere.clone().applyMatrix4(e.matrixWorld);function g(I,w){let x=0,b=I.length;for(;x<b;){let E=x+b>>>1;I[E]<w?x=E+1:b=E}return x*3}function p(I){let w=n?o.drawRange.count:1/0,x=I.position.distanceTo(d.center)>d.radius+21;e.visible=x,x&&c&&o.setDrawRange(0,g(c,w));for(let b of h){let{mesh:E,ordinal:v,offset:f,region:y,far:B}=b;if(x){b.small=!!B,E.visible=!1;continue}b.small=B&&y.distanceToPoint(I.position)>(n?b.small?10:13:b.small?15:19);let C=g(b.small?B:v,w);E.geometry.setDrawRange(b.small?f:0,C),E.visible=C!==0}}return{meshes:h.map(I=>I.mesh),update:p}}var Ns=2*Math.PI,{sin:fn,cos:Ha}=Math,Yr=e=>e-Math.floor(e),Na=e=>Math.min(1,Math.max(0,e));function Bg(e){let t=atob(e),n=new Uint8Array(t.length);for(let a=0;a<t.length;a++)n[a]=t.charCodeAt(a);let o=new Float32Array(n.buffer),r=[];for(let a=0;a<o.length;a+=8)r.push({x:o[a],y:o[a+1],z:o[a+2],n:o[a+3],dx:o[a+4],h:o[a+5],dz:o[a+6],yellow:o[a+7]<0?void 0:o[a+7]>0});return r}async function _1(e,t){let n=e.geometry;if(!n.userData.plants)return!1;let o=new Map,r=Bg(n.userData.plants),a=new X,i=e.matrixWorld.clone().invert(),l=r.length*86,m=new Float32Array(l*3),u=new Float32Array(l*3),A=new Uint16Array(l*2),c=new Uint16Array(l),s=new Uint8Array(l),h=new Uint8Array(l),d=new Uint8Array(l),g=new Uint32Array(r.length*3*80),p=0,I=0,w=0;function x(E,v,f){g[I++]=E,g[I++]=v,g[I++]=f}for(let E of r){let ee=function(we,qe,Be,_e,j,pe,be,Ge){let Qe=p++;return a.set(we,qe,Be).applyMatrix4(i),m[Qe*3]=a.x,m[Qe*3+1]=a.y,m[Qe*3+2]=a.z,u[Qe*3]=v,u[Qe*3+1]=f,u[Qe*3+2]=y,A[2*Qe]=Math.round(65535*Na(pe)),A[2*Qe+1]=Math.round(65535*Na(be)),c[Qe]=Math.round(65535*Na(_e)),s[Qe]=j,d[Qe]=N,h[Qe]=Math.round(255*Na(Ge/1.5)),Qe},Z=function(we,qe,Be,_e,j){let pe=ee(we,qe,Be,_e,0,0,j,.74);ee(we,qe,Be,_e,0,1,j,1.08),$>=0&&(x($,$+1,pe),x(pe,$+1,pe+1)),(j===0||j===.61||j===.95||j===1)&&te.push(pe),$=pe},ue=function(we,qe,Be,_e,j,pe,be,Ge){let Qe=Ha(we),At=fn(we),at=qe*Qe-Be*At,et=qe*At+Be*Qe,Rt=at*Ae+_e*ne;return ee(U+P*(k*Rt-z*et),W+P*(_e*Ae-at*ne),q+P*(z*Rt+k*et),1,j,pe,be,Ge)};w&&!(w%32)&&await t(),w++;let{x:v,y:f,z:y}=E,B=Yr(fn(21.92*v+43.17*y)*31415.926),C=Yr(B*23.47),S=Yr(B*137.16),Q=Yr(B*317.13)*Ns,k=Ha(Q),z=fn(Q),R=fn(1.13*v+.62*y)*fn(.84*y-.45*v),T=B<.1+.15*Math.max(0,R)?3:B>.96+.1*Math.min(0,R)?4:E.yellow??C>.5?2:1,D=T===4,M=T===2,F=T===3,L=E.n&&E.h/E.n>.13&&E.h/E.n<.65,H=(L?E.h/E.n:.32+.1*C)*(.96+.28*(S-.42)+.068*R+(D?.19:M?-.04:F?-.08:0)),P=(.046+.018*C)*Na(H*3.8+.14)*(D?.66:F?.77:M?.87:1),N=Math.round(255*Na(H*2.45)),G=L?Math.min(.76,.57*H/Math.max(.001,Math.hypot(E.dx,E.dz)/E.n)):0,O=L?E.dx*G/E.n:.07*k,V=L?E.dz*G/E.n:.07*z,J=(D?.07:.022)+.012*C,U=v+O+k*J,W=f+H,q=y+V+z*J,oe=p,ae=[],te=[];o.set(oe,ae);let $=-1;for(let we of[0,.32,.61,.82]){let qe=we*we,Be=we*(1.16-.16*we),_e=D?.028*qe:J*qe,j=v+O*Be+k*_e,pe=f+we*H,be=y+V*Be+z*_e;if(Z(j,pe,be,qe,we),we===0||we>.7)continue;let Ge=Q+(we<.5?2.56:-.42)+S*.8,Qe=Ha(Ge),At=fn(Ge),at=(we<.5?.096:.072)*(.71+.49*C),et=(le,Ze,Ke,kt)=>ee(j+(Qe*le-At*Ze)*at,pe+Ke*at,be+(At*le+Qe*Ze)*at,qe,6,.5+Ze*1.98,le,kt),Rt=et(0,0,0,.67),rt=et(.51,-.24,.37,.87),Lt=et(.52,0,.31,1.18),Ot=et(.55,.22,.4,.74),Ut=et(1,0,.73+S*.19,1.21);ae.push(Rt,rt,Ut,Rt,Ut,Ot),x(Rt,rt,Lt),x(Rt,Lt,Ot),x(rt,Ut,Lt),x(Lt,Ut,Ot)}D&&(Z(U-.073*k,W+.002,q-.073*z,.86,.91),Z(U-.046*k,W+.026,q-.046*z,.96,.95),Z(U-.022*k,W+.014,q-.022*z,.995,.98)),Z(U,W,q,1,1);for(let we=1;we<te.length;we++){let qe=te[we-1],Be=te[we];ae.push(qe,qe+1,Be,Be,qe+1,Be+1)}let ie=D?1.85+.28*C:.108+.5*Yr(B*52.1),Ae=Ha(ie),ne=fn(ie),fe=ue(0,0,0,-.145,7,.5,0,.68),Se=p;for(let we=0;we<5;we++)ue(we*Ns/5,.306,0,.066,7,we/4,1,.89+.19*fn(we*3+Q));for(let we=0;we<5;we++)x(fe,Se+we,Se+(we+1)%5);let Ie=D||M||F?5:8,xe=D?1.25:M?.71:F?.28:.31+.12*S,Re=ue(0,0,0,0,T,.5,0,.73),Me=[];for(let we=0;we<Ie;we++){let qe=B*Ns+Ns*we/Ie,Be=.91+.167*Yr(B*27+9.13*we),_e=(F?.335:D?.548:M?.5:.271)*Be,j=xe*(.77+.47*Yr(we*4.31+17*B)),pe=.99+.161*Ha(qe+Q-.45)+.103*fn(we*71.3+B),be=(rt,Lt,Ot,Ut)=>ue(qe,rt*Be,Lt*_e,Ot,T,.5+.5*Lt,rt,Ut*pe),Ge=be(.43,-.89,.39*j,.85),Qe=be(.45,.91,.42*j,.98),At=be(.748,-1,.8*j+.09,1.12),at=be(.787,.98,.82*j+.073,.96),et=be(.96,-.491,j+.032,1.18),Rt=be(1,.4,.906*j,1.02);if(Me.push(At,Rt),M||D){let rt=be(.591,0,.34*j,.81);x(Re,Ge,rt),x(Re,rt,Qe),x(Ge,At,rt),x(At,et,rt),x(rt,et,Rt),x(rt,Rt,at),x(rt,at,Qe)}else x(Re,Ge,Qe),x(Ge,At,et),x(Ge,et,Qe),x(Qe,et,Rt),x(Qe,Rt,at)}for(let we=0;we<Me.length;we++)ae.push(Re,Me[we],Me[(we+1)%Me.length]);let se=ue(0,0,0,0,5,.5,.5,.48),ce=ue(0,0,0,D?.53:M?.302:.244,5,.5,.5,1.19),ve=p,ke=D?5:M?6:8,ze=D?.107:M?.163:.193+.022*C,Pe=D?.344:M?.192:.122;for(let we=0;we<ke;we++){let qe=Ns*we/ke;ue(qe,ze,0,Pe+.025*(we%2),5,.5+.5*Ha(qe),.5+.5*fn(qe),.89+.137*fn(qe))}for(let we=0;we<ke;we++){let qe=ve+we,Be=ve+(we+1)%ke;x(ce,qe,Be),x(se,Be,qe)}}if(p>l||I>g.length)throw Error("Flower field exceeded its bounds");let b=(E,v,f,y=!1)=>n.setAttribute(E,new Ee(v.subarray(0,p*f),f,y));return b("position",m,3),b("_flower_root",u,3),b("uv",A,2,!0),b("_flower_flex",c,1,!0),b("flowerForm",s,1),b("flowerWind",d,1,!0),b("flowerTone",h,1,!0),n.deleteAttribute("normal"),n.setIndex(new Ee(p<=65535?Uint16Array.from(g.subarray(0,I)):g.subarray(0,I),1)),n.computeBoundingBox(),n.computeBoundingSphere(),o}var L1=`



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
`;var Ig=.35,Cg=.7,Ps={top:7.75,fall:.812,ridge:-3.52};function Sg(e=0){let t=Ig+e,[n,o]=vt.x,[r,a]=vt.z,i=Math.SQRT1_2,l=Math.hypot(1,Ps.fall),m=[[1,0,0,o-t],[-1,0,0,-n-t],[0,0,1,a-t],[0,0,-1,-r-t],[0,-1,0,-.05]];for(let u of[1,-1])for(let A of[1,-1]){let c=u>0?o-t:n+t,s=A>0?a-t:r+t;m.push([u*i,0,A*i,i*(u*c+A*s-Cg)])}for(let u of[1,-1])m.push([0,1/l,u*Ps.fall/l,(Ps.top-1.3*e+u*Ps.fall*Ps.ridge)/l]);return m}var Mg=.55;function Gs(e,t=0){let n=t?null:Gs(e,Mg),o=new Qa().setFromMatrix4(e),r=new X().setFromMatrixPosition(e),a=new X,i=Sg(t).map(([w,x,b,E])=>(a.set(w,x,b).applyMatrix3(o),[a.x,a.y,a.z,E+a.dot(r)])),l=i.length,m=new Float64Array(l),u=Float64Array.from(i.flat()),A=e.clone().invert(),c=0,s=0,h=0;function d(w){if(a.copy(w).applyMatrix4(A),a.x>vt.x[0]-.1&&a.x<vt.x[1]+.1&&a.z>vt.z[0]-.1&&a.z<vt.z[1]+.1)return!1;n?.from(w),c=w.x,s=w.y,h=w.z;for(let x=0;x<l;x++)m[x]=i[x][0]*c+i[x][1]*s+i[x][2]*h-i[x][3];return!0}function g(w,x,b){let E=0,v=1;for(let f=0,y=0;f<l;f++,y+=4){let B=m[f],C=u[y]*w+u[y+1]*x+u[y+2]*b-u[y+3];if(B>0){if(C>=0)return!1;let S=B/(B-C);S>E&&(E=S)}else if(C>0){let S=B/(B-C);S<v&&(v=S)}if(E>=v)return!1}return!0}function p({min:w,max:x}){if(!g((w.x+x.x)/2,(w.y+x.y)/2,(w.z+x.z)/2))return!1;for(let b=0;b<8;b++)if(!g(b&1?x.x:w.x,b&2?x.y:w.y,b&4?x.z:w.z))return!1;return!0}function I({min:w,max:x}){for(let b=0,E=0;b<l;b++,E+=4)if(m[b]>0&&u[E]*(u[E]>0?w.x:x.x)+u[E+1]*(u[E+1]>0?w.y:x.y)+u[E+2]*(u[E+2]>0?w.z:x.z)-u[E+3]>=0)return!0;return!1}return{from:d,hides:p,apart:I,through:g,solid:!0,self:n}}var{cos:rc,sin:Pa,abs:F1,PI:Qg}=Math,jn=-1.921;function H1(e,t,n){function l(A,c,s,h,d,g,p=.004){let I=me(...A),w=me(...c).sub(I),x=w.length();w.normalize();let b=(F1(w.y)>.92?me(0,0,1):me(0,1,0)).cross(w).normalize(),E=w.clone().cross(b),v=s/2,f=h/2,y=p,B=[[-v,-f+y],[-v+y,-f],[v-y,-f],[v,-f+y],[v,f-y],[v-y,f],[-v+y,f],[-v,f-y]],C=Pa(8*g)*.246,S=rc(7*g)*.726,Q=(z,R)=>{let[T,D]=B[R%8],M=I.clone().addScaledVector(w,x*z).addScaledVector(b,T).addScaledVector(E,D),F=M.z<.798?.63:1,L=.53+.29*(1+D/f)+.18*F1(T)/v+.06*rc(g);return t(M,d,F*L,x*(z-.5)+C,S+.73*D+.64*T,-42,g)},k=e.mark().vertex;for(let z=0;z<8;z++)Q(0,z),Q(1,z);for(let z=0;z<8;z++){let R=k+z*2,T=k+(z+1)%8*2;e.face(R,T,R+1,T+1,!1),z>0&&z<7&&(e.face(k,T,R,void 0,!1),e.face(k+1,R+1,T+1,void 0,!1))}for(let z=0;z<16;z+=4){let R=k+z,T=k+(z+4)%16;e.farFace(R,T,R+1,T+1)}e.farFace(k,k+12,k+4,k+8),e.farFace(k+1,k+5,k+13,k+9)}function m(A,c,s,h){e.grid(3,8,(d,g)=>{let p=Bt*d,I=h*(1-.93*g*g*g),w=me(A+I*rc(p),c+I*Pa(p),s+h*(1.71*g-1.56*g*g)-.001);t(w,g===1?5650464:g>0?13215074:5390387,.95+.31*Pa(p))},!1)}let u=jn;for(let A of[-1,1]){let c=u+A*.322;l([c,.239,.746],[c,.436,.746],.049,.093,6571570,2),l([c,.386,.738],[c,.386,1.062],.062,.034,7557691,5),l([c,.267,.77],[c,.379,.997],.041,.036,7557691,6),m(c,.252,.793,.007)}l([u-.482,.413,.888],[u+.482,.413,.888],.328,.028,7557691,4),l([u-.478,.504,.769],[u+.478,.504,.769],.031,.153,6571570,1);for(let A of[-1,1]){let c=u+A*.474;l([c,.497,.747],[c,.497,1.023],.036,.177,8476727,A+4),l([c,.59,.74],[c,.59,1.028],.058,.03,9727815,A+7)}l([u-.492,.459,1.038],[u+.492,.459,1.038],.038,.084,8476727,3),l([u-.492,.544,1.038],[u+.492,.544,1.038],.038,.084,8476727,6),l([u-.5,.421,1.042],[u+.5,.421,1.042],.049,.021,6767919,8),l([u-.512,.59,1.043],[u+.512,.59,1.043],.058,.03,9727815,7);for(let A of[-1,1])for(let c of[.461,.536])m(u+A*.466,c,1.057,.006);e.grid(5,21,(A,c)=>{let s=.562+.008*Pa(Qg*c)+.004*Pa(27*A+4*c)+.003*rc(28*c+A),h=me(u+(A-.5)*.932,s,1.026-.247*c);t(h,n(4732704,6309936,c),.64+.18*Pa(13*A+6*c),2*A-1,c,-85,0)},[3,2])}var{cos:nt,sin:Fe,abs:ac,PI:Io}=Math,Rg=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],il=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],kg=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function Ga(e,t,n,o){return r=>{let a=1-r;return e.clone().multiplyScalar(a*a*a).addScaledVector(t,3*a*a*r).addScaledVector(n,3*a*r*r).addScaledVector(o,r*r*r)}}function N1(e,t=[]){let n=[],o=new st,r=new st,a=[{vertex:0,near:0,far:0}],i=(x,b,E)=>o.set(x).lerp(r.set(b),E),l=me(0,0,0),m=0,u=0;function A(x,b,E=1,v=0,f=0,y=0,B=0){let C=e.point(l.set(x.x+m,x.y-u,x.z),b,E);return n.push(Math.round(127*v),Math.round(127*f),y,Math.round(125*Fe(B*19.3))),C}function c(x,b,E,v,f){let y,B,C;e.grid(v,4,(S,Q,k)=>{if(!k){y=x(Q);let D=x(Q+.001).sub(x(Q-.001)).normalize();B=D.clone().cross(me(1,0,.47)).normalize(),C=D.cross(B)}let z=Bt*S,R=b+(E-b)*Q,T=y.clone().addScaledVector(B,R*nt(z)).addScaledVector(C,R*Fe(z));A(T,i(4608817,9349972,Q),.86+.26*nt(z+.5),2*S-1,Q,0,f)},[1,v>7?4:3])}function s(x,b,E,v,f,y,B=!1){let C=nt(b),S=Fe(b),Q=.59*Fe(y*7),k=Fe(y*3.4)>.26,z=B?k?5276754:9675598:k?7379288:10990417,R=B?4:E>.105?7:5,T=B?2:4;e.grid(R,T,(D,M)=>{let F=2*D-1,L=ac(F),_=Fe(Io*(.005+.99*M)),H=.96+.046*Fe(M*27+y)+.043*Fe(M*35+F),P=B?1+.13*Fe(11*M+y)+.086*nt(7*M):1,N=v*P*_**(B?.62:.86)*(.54+.97*M)*F*H,G=M*E,O=.218*E*Fe(y*4)*M*M,V=Q+.53*Fe(y*6+.7)*M+.128*Fe(7*M+y),J=N*nt(V)+O,U=f*M+E*(.26*Fe(M*Io*.97)-.095*M*M)+N*Fe(V)+v*_*(.163*L+.132*Fe(M*8+y)*F),W=x.clone().add(me(C*G-S*J,U,S*G+C*J));W.z=Math.max(.818,W.z);let q=k?1129520:1327920,ee=(.192+.73*M)*(.93+.15*Fe(y)),oe=.61+.28*M+.23*nt(b),ae=(B?.98:1.06)*oe*(1-.22*F+.14*L+.09*Fe(M*7+y))*(.58+.51*Math.min(1,Math.max(0,(W.y-.54)*6.9)));A(W,i(q,z,ee),ae,F,M,42,y)},[T,Math.ceil(R/2)])}function h(x,b,E){let[v,f,y,B,C,S,Q,k,z,R]=x,T=R>1,D=me(jn+v,f,y),M=me(B,C,S).normalize(),F=me(0,1,0).cross(M).normalize(),L=M.clone().cross(F),_=W=>F.clone().multiplyScalar(nt(W)).addScaledVector(L,Fe(W)),H=(W,q,ee)=>D.clone().addScaledVector(M,Q*q).addScaledVector(_(W),Q*ee),P=E*3.81,N=b.clone().lerp(D,.43).add(me(.03*Fe(E),.024,-.019*nt(E*4))),G=Ga(b,N,H(0,-1.06,0),D);c(G,.0039,.0027,8,E);let O=Math.atan2(y-b.z,jn+v-b.x);for(let W=0;W<(T?1:3);W++){let q=.229+W*.176+.026*Fe(E),ee=.096+.021*nt(E*7+W)-.017*W,oe=O+(W%2?1:-1)*(1.14+.45*nt(E+W));s(G(q),oe,ee,ee*(.298-.022*W),.034-.005*W+.022*nt(E*6+W),E+2.16*W)}for(let W=0;W<5;W++){let q=P+W*Bt/5,ee=_(q-Io/2);e.grid(4,2,(oe,ae)=>{let te=2*oe-1,$=-.195+.255*ae+(T?.56*ae*ae:-.082*ae*ae),Z=.036+(T?.388:.516)*Fe(ae*1.78),ie=H(q,$,Z).addScaledVector(ee,Q*.15*te*(.04+Fe(ae*Io)));A(ie,i(3167288,9083457,ae),oe===.5?1.14:.81,te,ae,0,q)},!1)}let[V,J,U]=Rg[k];for(let W=0;W<z;W++){let q=P+2.49*W,ee=P+W*Bt/z+.078*nt(q*6),oe=_(ee-Io/2),ae=_(ee),te=.973+.064*nt(q*3),$=(T?.317:Fe(Io/z)*.99)*(.94+.14*Fe(q*7)),Z=R+.11*Fe(q*4)+.103*(W%2),ie=.129*nt(q*5);e.grid(T?4:8,T?4:8,(Ae,ne)=>{let ue=2*Ae-1,fe=ac(ue),Se=ue*ue,Ie=$*(.049+Fe(Io*(.009+.958*ne))**.59)*(.61+.798*ne),xe=ne*ne*ne,Re=.045*(1-fe)**3,Me=.021*nt(ue*6+q)+.011*Fe(ue*14+q*4)-Re,se=.038+te*ne+xe*(Me-.044*Se),ce=.012+ne*(.14+Z*ne)+xe*(ie+.063*Fe(ue*6+q)-.19)+Se*Ie*(.33+.14*nt(q))+.119*Ie*ue*(Fe(q*8)+.61)+.011*ne*Fe(9*ue+q*3);T&&(se=.032+.38*Fe(2.55*ne),ce=.012+ne*1.04-.079*xe*Se);let ve=D.clone().addScaledVector(ae,Q*se).addScaledVector(oe,Q*Ie*ue).addScaledVector(M,Q*ce),ke=ne<.5?i(V,J,Math.min(1,2.3*ne)):i(J,U,2*ne-1),ze=(.86+.052*ne+.081*nt(ee))*(.96+.129*ue+.087*nt(2*Io*ue+q)*ne-.172*fe**4);A(ve,ke,ze,ue,ne,85,q)},T?[2,2]:[4,3])}if(T){e.grid(3,8,(W,q)=>{let ee=H(W*Bt,.788+.279*q,.245*nt(Io*.5*q));A(ee,i(V,J,q),.69+.26*q)},[2,3]);return}e.grid(4,12,(W,q)=>{let ee=W*Bt,oe=H(ee,.026+.172*Fe(Io*.5*q),.186*nt(Io*.5*q));A(oe,i(9782044,k===0?16761134:16230950,q),.76+.42*q+.12*Fe(ee),2*W-1,q,127,P)},[3,2]);for(let W=0;W<15;W++){let q=P+W*Bt/15+.066*Fe(W*7),ee=.029+.008*nt(q*8),oe=H(q,.145+.044*Fe(q*7),.234+.035*nt(q*7+P)),ae=H(q,.032,.14),te=_(q-Io/2),$=oe.clone().addScaledVector(M,Q*.034),Z=oe.clone().addScaledVector(M,-Q*.034),ie=A(ae.clone().addScaledVector(te,-Q*.013),11883814),Ae=A(ae.clone().addScaledVector(te,Q*.013),11883814),ne=A(oe.clone().addScaledVector(te,-Q*.013),16766055),ue=A(oe.clone().addScaledVector(te,Q*.013),16766055);e.face(ie,Ae,ne,ue,!1);let fe=A($,16772225,1.34),Se=A(Z,12938258),Ie=W%3===1?16759848:16765510;for(let xe=0;xe<4;xe++)A(oe.clone().addScaledVector(_(q+xe*Io/2),ee*Q),Ie,.98+.14*Fe(q+xe));for(let xe=0;xe<4;xe++){let Re=Se+1+xe,Me=Se+1+(xe+1)%4;e.face(Re,Me,fe,void 0,!1),e.face(Me,Re,Se,void 0,!1)}}}function d(x,b,E){let[v,f,y]=b,B=Math.atan2(y,v),C=me(x.x+v,f,x.z+y),S=Ga(x,x.clone().add(me(.065*v,.104,.017)),C.clone().add(me(-.36*v,.027,-.26*y)),C);c(S,.004,.0021,5,E);for(let Q=0;Q<6;Q++){let k=Q*2.4+E,z=Q>>1,R=.387+.227*z+.037*(Q%2),T=.113+.023*nt(k)-.009*z,D=.052-.011*z+.038*Fe(4*k),M=B+(Q%2?1:-1)*(.765+.481*nt(k)+.26*z)+.298*Fe(E);s(S(R),M,T,T*(.287+.059*nt(3*k)),D,k)}s(C,B+.132*Fe(E),.097+.028*Fe(E*8),.03,.016+.027*nt(E),E)}function g(x){for(let{x:E,z:v,seed:f,shoots:y,heads:B,buds:C}of x){a.push(e.mark());let S=me(jn+E,.541,v),Q=Ga(S,me(S.x,.584,v+.011),me(S.x-.025*Fe(f),.617,v),me(S.x+.025*nt(f),.655,v+.026));c(Q,.0061,.0042,5,f);for(let k=0;k<y.length;k++){let z=f+k*.896,R=S.clone().add(me(.043*nt(z*3),0,.048*Fe(z)));d(R,y[k],z)}for(let k=0;k<C.length;k++)h([...C[k],5,1.18],Q(.46+k*.16),f+2.35+k);for(let k=0;k<B.length;k++)h(B[k],Q(.52+.148*k),f+.91*k)}for(let E=0;E<8;E++){let v=E*2.48+(x===il?.9:1.8),f=me(jn-.397+.112*E,.548,.969+.019*Fe(v)),y=f.clone().add(me(.026*nt(v),.097+.025*Fe(v*23),.051)),B=Ga(f,f.clone().add(me(0,.059,.01)),y.clone().add(me(.021,0,-.03)),y);c(B,.0029,.0023,4,v);for(let C=0;C<5;C++){let S=v+C*2.379;s(B(.641+.089*C),1.57+2.49*nt(S),.096+.022*Fe(S),.032,.017+.013*nt(S*3),S,!0)}}a.push(e.mark());let b=x===il?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[E,v,f,y]of b){let B=me(jn+E,.548,.951),C=me(B.x+.332*f,.623,1.094),S=Ga(B,B.clone().add(me(.014,.151,.061)),C.clone().add(me(-.005,.046,0)),C),Q=me(B.x+f,v,1.104+.021*nt(y)),k=Ga(C,C.clone().add(me(.017,.48*(v-.623),.021)),Q.clone().add(me(.035*Fe(y),.031,.013)),Q);c(S,.003,.0026,6,y),c(k,.0026,.0013,6,y);for(let R=0;R<3;R++){let T=y+2.4*R;s(S(.31+.189*R),1.57+Fe(T),.094+.019*Fe(T),.033,.006+.026*nt(T),T)}let z=Math.ceil((.66-v)*29);for(let R=0;R<=z;R++){let T=R/z,D=k(T),M=y+3.71*R,F=(.054+.014*nt(M))*(1-.32*T),L=R===z?.21*Fe(M):(R%2?1:-1)*(.794+.35*Fe(M)),_=-.143+.63*nt(M*3);e.grid(5,4,(H,P)=>{let N=2*H-1,G=N*.413*F*Fe(Io*(.005+.99*P))**.66*(1.36-.767*P),O=F*P-.29*ac(G),V=me(D.x+Fe(L)*O+nt(L)*G,D.y-nt(L)*O+Fe(L)*G,D.z+.28*F*Fe(Io*P)+.24*ac(G)+_*G+.25*O),U=R>=z-2?10795347:nt(M)>.49?7442767:6133577;A(V,i(1654311,U,.36+.63*P),.834-.197*N+.127*Fe(M*7),N,P,42,M)},[4,3])}}H1(e,A,i)}g(il),m=5.838-jn,u=.043,g(kg);let p=e.finish("Kitchen wildflowers"),I=p.geometry,w=new Int8Array(4*I.attributes.position.count);w.set(n,a[1].vertex*4);for(let x=0;x<t.length;x+=5)w.set([Math.round(127*t[x+1]),Math.round(127*Math.min(1,t[x+2])),t[x+3],Math.round(125*Fe(t[x+4]*19.3))],t[x]*4);return I.setAttribute("floret",new GA(w,4,!0)),Tg(p,a,e.mark()),p}function Tg(e,t,n){let o=e.geometry,r=o.attributes.position,a=me(0,0,0),i=new je,l=new uo;for(let E=0;E<t.length;E++){let v=t[E],f=(t[E+1]??n).vertex;v.box=new ft;for(let y=v.vertex;y<f;y++)v.box.expandByPoint(a.fromBufferAttribute(r,y));v.box.expandByScalar(.195),v.wide=v.box.clone().expandByScalar(.15)}let m=null;e.onBeforeShadow=()=>{let E=e.userData.lod;E.near===o.index&&!o.drawRange.start&&o.drawRange.count===1/0&&(m=o.index,o.setIndex(E.far))},e.onAfterShadow=()=>{m&&o.setIndex(m),m=null};let{near:u,far:A}=e.userData.lod,c=t[1].near-t[1].far,s=new Ee(new u.array.constructor(A.count+c),1);s.array.set(u.array.subarray(0,t[1].near)),s.array.set(A.array.subarray(t[1].far),t[1].near);for(let E of[...t,n])E.mixed=E.far?E.far+c:0;let h=me(jn,.705,.924),d=me(5.838,.662,.924),g=me(0,0,0),p=!1,I=!1,w=null,x=me(4.666,1.216,-8.097),b=(E,v)=>a.copy(E).applyMatrix4(e.matrixWorld).distanceToSquared(g)>v*v;e.onBeforeRender=(E,v,f)=>{if(o.drawRange.start||o.drawRange.count!==1/0||f.isArrayCamera||o.index!==u&&o.index!==A)return;let y=o.index===u?"near":"far";g.setFromMatrixPosition(f.matrixWorld),y==="near"&&b(h,6)&&b(d,6)&&(y=b(x,6)?"far":"mixed",o.setIndex(y==="far"?A:s),I=!0),i.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse).multiply(e.matrixWorld),l.setFromProjectionMatrix(i);let B=0,C=t.length;w||=Gs(new je);let S=w.from(a.copy(g).applyMatrix4(i.copy(e.matrixWorld).invert())),Q=z=>!l.intersectsBox(z.box)||S&&w.self.hides(z.wide);for(;B<C&&Q(t[B]);)B++;for(;C>B+1&&Q(t[C-1]);)C--;if(!B&&C===t.length)return;let k=(t[B]??n)[y];o.setDrawRange(k,(t[C]??n)[y]-k),p=!0},e.onAfterRender=()=>{I&&o.setIndex(u),I=!1,p&&o.setDrawRange(0,1/0),p=!1}}function P1(e){e.uniforms.uGardenBrush=ho(),e.uniforms.uTimber=Zo(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=Qn+en+`varying vec4 vFloret;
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
    }`)}var{sin:Ve,cos:Dt,abs:Dg,PI:Ir}=Math,Ws={x:1.466,y:2.511,z:-8.026,pitch:.36},zg=[.12,.42,.68,.88,.99,1,.86,.4],_g=[.1,.42,.74,.93,.97,.78,.46,.02];function W1(e,t,n,o,r,a,i,l,m,u=!1){let A=u?zg:_g,c=A.length-1;e.grid(c,4,(s,h,d,g)=>{let p=2*s-1,I=Math.abs(p),w=u?0:.05*Ve(h*23+m)+.04*Ve(h*37+p*2),x=A[g]*(1+w*I),b=h*h*h,E=u?h+b*(.05*I-.075*(1-I)**2+.02*Ve(p*7+m)):h-.03*I*h,v=u?(.52*p*p*x+h*h)*.64+b*(.1*Ve(p*4+m)-.16*I*I)+.06*Ve(m*3)*p:(.3*I*x+h*h)*.64+.1*I*Ve(h*15+m+p*2)*x,f=n.clone().addScaledVector(o,E).addScaledVector(r,p*x).addScaledVector(a,v);t(e.point(f,sc(i,l,h),(u?.98+.05*p:1.04-.09*p-.05*I)*(.78+.3*h)),p,h,u?85:42,m)},[4,u?5:4])}var Lg=new st,Fg=new st,sc=(e,t,n)=>Lg.set(e).lerp(Fg.set(t),Math.min(1,n*1.55)),G1=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function Hg(e,t,n,o,r,a,i,l,m,u){e.grid(G1.length-1,2,(A,c,s,h)=>{let[d,g]=G1[h],p=2*A-1,I=s===1?Math.max(0,d):d,w=.2*Ve(Ir*Math.max(0,d))-.17*d*d,x=n.clone().addScaledVector(r,i*I).addScaledVector(o,i*g*p).addScaledVector(a,i*(w-.24*g*Math.abs(p)));t(e.point(x,sc(l,m,.18+.62*g*Math.abs(p)+.3*Math.max(0,d)),(s===1?1.26:.88+.14*p)*(.86+.12*Dt(u*5))),p,Math.max(0,d),42,u)},[2,3])}function Ng(e,t,n,o,r,a,i,l=5){let m=o.clone().normalize(),u=me(0,1,0).cross(m).normalize(),A=m.clone().cross(u);for(let s=0;s<l;s++){let h=Bt*s/l+i,d=r*(l===5?.54:.31),g=u.clone().multiplyScalar(Dt(h)).addScaledVector(A,Ve(h)).multiplyScalar(r*(1+.13*Ve(s*13+i))),p=A.clone().multiplyScalar(Dt(h)*d).addScaledVector(u,-Ve(h)*d);W1(e,t,n,g,p,m.clone().multiplyScalar(r*(.39+.26*Dt(5*s+i))),...a,i+s*2.4,!0)}let c=(s,h,d)=>n.clone().addScaledVector(m,r*h).addScaledVector(u,r*d*Dt(s)).addScaledVector(A,r*d*Ve(s));e.grid(3,8,(s,h)=>{let d=s*Bt;t(e.point(c(d,.02+.17*Ve(Ir*.5*h),.19*Dt(Ir*.5*h)),sc(10115614,15905340,h),.78+.36*h+.1*Ve(d)),2*s-1,h,127,i)},[2,3]);for(let s=0;s<11;s++){let h=s*Bt/11+i,d=.17+.05*Ve(s*7),g=.27+.04*Dt(s*5+i),p=e.point(c(h,d-.03,g-.045),14257954,.9),I=e.point(c(h-.13,d+.02,g),16764764,1),w=e.point(c(h+.13,d+.02,g),15773754,1),x=e.point(c(h,d+.05,g+.045),16770442,1.1);e.face(p,I,w,x,!1)}}function O1(){let e=za({lod:!0}),t=[],n=(i,l,m,u,A)=>t.push(i,l,m,u,A),o=[14268539,16773589],r=[12546915,15314325],a=1.09;e.grid(3,24,(i,l)=>{n(e.point(me(3.71+1.91*i,a+.007*Ve(Ir*l)+.0035*Ve(41*i+4*l)+.003*Dt(29*l+23*i),-8.178+.332*l),sc(4140828,5915949,l),.62+.17*Ve(31*i+6*l)),2*i-1,l,-85,0)},[3,3]);for(let[i,l,m,u,A]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let c=me(i,1.137,-8.051+.034*Ve(u)),s=me(i,a-.004,c.z);for(let h=0;h<18;h++){let d=u+h*2.4,g=.095+.07*(.5+.5*Ve(h*4+u)),p=me(g*Ve(d)+m*.5,l*(.48+.48*Dt(h*3.7))+.055,g*Dt(d)-.042),I=c.clone().addScaledVector(p,.31);e.tube(s,I,.0038,.0024,6844732,4,!1);let w=.029+.012*(.5+.5*Ve(h*2.3+u));W1(e,n,I,p,me(w*Dt(d),.012*Ve(h),-w*Ve(d)),me(.002,-.105,-.029),h%3?4807993:4875079,h%3?9281112:9218677,d)}for(let h of A){let d=c.clone().add(me(m*.36+.055*Dt(h),.141,-.06+.033*Ve(h))),g=d.clone().add(me(.073*Ve(h)+m,l+.053*Dt(4*h),-.084+.063*Dt(h)));e.tube(s,d,.004,.003,7963731,5,!1),e.tube(d,g,.003,.002,9543773,5,!1),s1(e,d,h,.017,.054,.083,5598023,10200425,.019);let p=u===3||u===5||u===7||u===15;Ng(e,n,g,me(.72*Ve(h),.61+.44*Ve(3*h),-.87),.037+.011*Dt(7*h),p?r:o,h,p?5:8)}}for(let[i,l,m,u]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let A=s=>me(i+m*s+.024*Ve(s*6+i*4),1.205+.035*Ve(Ir*Math.min(1,s*5))-l*s,-8.185-.095*Math.min(1,s*5)-.012*Ve(s*7+i*9)),c=A(0);e.tube(me(i-.01,a-.004,-8.115),c,.0036,.0034,7039551,4,!1);for(let s=1;s<=u;s++){let h=s/u,d=A(h),g=s*2.4+i*31,p=s%2?1:-1;e.tube(c,d,.0034-.0016*h,.0032-.0018*h,7039551,4,!1);let I=(.066-.026*h)*(1+.16*Ve(g)),w=p*(.62+.34*Ve(g*1.7))*(1-.45*(s===u)),x=me(Dt(w),-Ve(w),.16*Ve(g*2.3)).normalize(),b=me(.25*p*Dt(g),.34+.16*Ve(g*3),-1).normalize(),E=b.clone().cross(x).normalize();E.y>0&&E.negate();let v=d.clone().addScaledVector(x,p*(.026-.012*h)).add(me(0,.006,-.012-.006*Ve(g)));Hg(e,n,v,x,E,b,I,h>.8?6586943:s%2?2902581:4088640,h>.8?11846760:s%2?6061385:9415004,g),c=d}}return N1(e,t)}var cl={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function U1(){let e=za({lod:!0}),t=5260085,n=8743241;function o(A,c,s,h,d,g,p,I=0){let w=[];for(let b of[-1,1])for(let E of[-1,1])for(let v of[-1,1]){let f=E*d*.5,y=v*g*.5;w.push(me(A+b*h*.5,c+f*Dt(I)-y*Ve(I),s+y*Dt(I)+f*Ve(I)))}function x(b,E,v,f,y){let B=e.point(w[b],p,y),C=e.point(w[E],p,y);e.face(B,C,e.point(w[v],p,y),e.point(w[f],p,y))}x(0,2,4,6,1),x(1,5,3,7,.68),x(0,1,2,3,.61),x(4,6,5,7,.84),x(2,3,6,7,1.23),x(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let A of[4.6655,-1.6345])for(let c of[-1,1]){let s=A+c*.857,h=2.815+.011*Ve(6*s);for(let d=0;d<5;d++){let g=d*13+s,p=s+(d-2)*.099,I=h+.009*Dt(g*4),w=1.277+.012*Ve(g*7);o(p,I+w*.5,-7.854,.097,w,.061,r[(d+(c===1?2:0))%5]);for(let x=0;x<7;x++){let b=p+.043*Ve(7*x+g),E=I+(x%2?1.276:0),v=(x%2?-1:1)*(.062+.057*Ve(3*x+g)),f=-7.8856,y=e.point(me(b-.008,E,f),11442037),B=e.point(me(b+.006,E,f),11836280);e.face(y,B,e.point(me(b+.003,E+v,f),9011560))}}for(let d of[.19,1.071]){let g=h+d;o(s,g,-7.901,.5,.079,.039,7633766),o(s,g+.038,-7.926,.5,.009,.009,10921346),o(s-c*.117,g,-7.926,.31,.028,.011,t),e.tube(me(s-c*.267,g-.038,-7.92),me(s-c*.267,g+.038,-7.92),.014,.014,t,7);for(let p of[0,.19])e.blob(s-c*p,g,-7.935,.01,.01,.005,10059869,0,4)}}let a=Ws.x;for(let A of[-1,1]){let c=a+.643*A;o(c,2.33,-7.837,.063,.394,.081,6902584),o(c,2.449,-8.046,.058,.062,.47,8020550,-Ws.pitch),o(c,2.321,-8.036,.064,.063,.428,n,.56)}for(let A=0;A<10;A++){let c=a+(A-4.5)*.165,s=.011*Dt(A*1.35)-.016*Ve(A*Ir/9);o(c,Ws.y+s*.4,Ws.z,.163,.044,.598+.016*Ve(A*3),[8744275,9599835,9008734][A%3],-Ws.pitch)}o(a,2.373,-8.289,1.683,.079,.054,7757896),o(a,2.417,-8.302,1.695,.019,.058,10127725);for(let A of cl.x){o(A,.706,-7.806,.062,.3,.052,6046258),o(A,.836,-7.964,.056,.04,.3,6703670);let c=7,s=.021,h=[];for(let d=0;d<=c;d++){let g=d/c*Ir/2,p=.232,I=.594+p*Ve(g),w=-7.826-.25*(1-Dt(g)),x=me(0,.25*Ve(g),p*Dt(g)).normalize(),b=.019+.007*Dg(2*d/c-1);h.push([-1,1].map(E=>[-1,1].map(v=>me(A+v*s,I+E*b*x.y,w+E*b*x.z))))}for(let d=0;d<c;d++){let[g,p]=[h[d],h[d+1]],I=6440757,w=.62+.4*d/c,x=(b,E,v,f,y)=>e.face(e.point(b,I,y),e.point(E,I,y),e.point(v,I,y),e.point(f,I,y));x(g[0][0],g[0][1],p[0][0],p[0][1],1.25-w*.5),x(g[1][1],g[1][0],p[1][1],p[1][0],w),x(g[0][1],g[1][1],p[0][1],p[1][1],.88),x(g[1][0],g[0][0],p[1][0],p[0][0],.88)}}let i=2.377,l=-8.098,m={x:i,z:l,plate:e.mark().vertex};o(i,2.027,-7.824,.105,.239,.064,t),m.arm=e.mark().vertex,o(i,2.082,-7.962,.032,.034,.341,t),e.tube(me(i,2.08,l),me(i,1.961,l),.012,.012,t),m.hood=e.mark().vertex,e.tube(me(i,1.89,l),me(i,1.993,l),.167,.029,6969410,8),m.glass=e.mark().vertex,e.tube(me(i,1.626,l),me(i,1.895,l),.096,.126,14797206,8),m.cage=e.mark().vertex;for(let A=0;A<8;A++){let c=A*Ir/4;e.tube(me(i+.096*Dt(c),1.627,l+.096*Ve(c)),me(i+.126*Dt(c),1.89,l+.126*Ve(c)),.009,.009,t,5)}m.foot=e.mark().vertex,e.tube(me(i,1.581,l),me(i,1.645,l),.048,.119,t,8),m.end=e.mark().vertex;let u=e.finish("Weathered shutters, rain board and lantern");return u.material.userData.lantern=m,u}var ic=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],q1=[3.215,3.375],Pg=.112;var kn=e=>e.toFixed(4),V1=({foot:e,lean:t})=>`vec2(${kn(e[0])}, ${kn(e[2])}) + vec2(${kn(t[0])}, ${kn(t[1])}) * (p.y - ${kn(e[1])})`,K1=`
float wRound(vec2 p, float n) { vec2 i = floor(p), u = p - i; u = u * u * (3. - 2. * u); float a = mod(i.x, n), b = mod(i.x + 1., n); return mix(mix(wHash(vec2(a, i.y)), wHash(vec2(b, i.y)), u.x), mix(wHash(vec2(a, i.y + 1.)), wHash(vec2(b, i.y + 1.)), u.x), u.y); }
vec3 linePosts(vec3 c, vec3 calm, vec3 p, float near) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${V1(ic[1])} : ${V1(ic[0])}); float r = length(d), up = p.y - (second > .5 ? ${kn(ic[1].ground)} : ${kn(ic[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${kn(Pg)} || p.y > 3.62) return c;
  float round_ = turn + .5, inLash = step(${kn(q1[0])}, p.y) * step(p.y, ${kn(q1[1])}) * smoothstep(.081, .085, r);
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
`;var cc=1e-4,Jn=48;function Y1(e,t,n=[]){let o=new Int16Array(e*4);for(let i=0;i<e;i++)o[i*4+3]=1;let r=new Int8Array(e).fill(-1),a=new Uint32Array(e);return t.forEach(({ids:i},l)=>i.forEach((m,u)=>{r[m]=l,a[m]=u})),t.forEach(({ids:i,at:l},m)=>{let u=i.map(l),A=0,c=0;for(let[v,f]of u)A=Math.max(A,v),c=Math.max(c,f);let s=new Float32Array(Jn).fill(-1),h=new Float32Array(Jn).fill(9),d=new Float32Array(Jn).fill(-9),g=(v,f)=>Math.min(Jn-1,Math.max(0,Math.floor(v/f*Jn))),p=(v,f)=>{let y=g(v,A),B=g(f,c);s[y]=Math.max(s[y],f),h[B]=Math.min(h[B],v),d[B]=Math.max(d[B],v)};for(let[v,f]of u)p(v,f);for(let v=0;v<n.length;v++){let f=n[v],y=n[v%3===2?v-2:v+1];if(f>y||r[f]!==m||r[y]!==m)continue;let[B,C]=u[a[f]],[S,Q]=u[a[y]],k=Math.ceil(2*Jn*Math.max(Math.abs(S-B)/A,Math.abs(Q-C)/c));for(let z=1;z<k;z++)p(B+(S-B)*z/k,C+(Q-C)*z/k)}let I=v=>v.map((f,y)=>{let B=[v[y-1],f,v[y+1]].filter(C=>C!==void 0&&Math.abs(C-f)<.03);return B.reduce((C,S)=>C+S,0)/B.length}),w=I(s),x=I(h),b=I(d),E=(v,f,y)=>{let B=Math.min(Jn-1,Math.max(0,f/y*Jn-.5)),C=Math.floor(B),S=Math.min(Jn-1,C+1);return Math.abs(v[C]-v[S])>.05?v[g(f,y)]:v[C]+(v[S]-v[C])*(B-C)};u.forEach(([v,f],y)=>{let B=Math.max(0,Math.min(E(w,v,A)-f,v-E(x,f,c),E(b,f,c)-v)),C=i[y]*4;o[C]=v/cc,o[C+1]=f/cc,o[C+2]=B/cc,o[C+3]=m+2})}),o}var Gg=`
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
`+Gg+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(mix(vDye.rgb, diffuseColor.rgb, vDye.a), mix(vDye.rgb, diffuse * texture2D(map, vMapUv, 2.).rgb, vDye.a), vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:jr,cos:Wa,PI:$1,min:Jr,max:Xr,abs:Oa,hypot:ll,asin:Wg,floor:Og}=Math,fl=$1*2,Ua=(e,t,n)=>{let o=Jr(1,Xr(0,(n-e)/(t-e)));return o*o*(3-2*o)},to={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},Ug=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],lc=e=>{let t=Jr(21.9999,Xr(0,(e+2.75)/.25)),n=Og(t),o=t-n,r=u=>Ug[Jr(22,Xr(0,u))],[a,i,l,m]=[r(n-1),r(n),r(n+1),r(n+2)];return i+.5*o*(l-a+o*(2*a-5*i+4*l-m+o*(3*(i-l)+m-a)))},Cr=[[.6,.57,.49],[.68,.62,.52]],Al=[[-2.43,.05,.03,[.609,.4,.052],[.6,.375,.048]],[-2.076,-.07,-.02,[.599,.405,.07],[.56,.35,.04]],[-1.765,.04,.05,...Cr],[-1.256,-.09,.02,...Cr],[-.844,.06,-.04,...Cr],[-.378,-.03,.03,...Cr],[-.187,.08,.02,...Cr],[.529,-.05,-.04,...Cr],[.859,.03,.04,[.349,.101,.094],[.539,.169,.141]],[1.162,-.08,-.02,[.389,.111,.109],[.557,.182,.148]],[1.467,.07,.03,...Cr],[2.023,.02,-.05,...Cr],[2.212,-.06,.03,[.68,.6,.47],[.8,.71,.55]]],Xn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},qg=(e,t,n)=>{let o=e-to.mid[0],r=n-to.mid[1],a=o*to.along[0]+r*to.along[1];return[a,o*to.across[0]+r*to.across[1]-to.off,t-lc(a)]},fc=(e,t,n)=>[to.mid[0]+e*to.along[0]+(t+to.off)*to.across[0],n+lc(e),to.mid[1]+e*to.along[1]+(t+to.off)*to.across[1]];function Z1(e,t){let n=e.attributes.position,o=n.count,r=new Uint8Array(o),a=new Uint8Array(o*4).fill(255),i=[];for(let l=0;l<o;l++){let[m,u,A]=qg(n.getX(l),n.getY(l),n.getZ(l));if(Oa(m)>2.6||A<-.2||A>.075||Oa(u)>.11)continue;let c=Al[0];for(let x of Al)Oa(x[0]-m)<Oa(c[0]-m)&&(c=x);let s=Oa(m-c[0]),h=t(l),d=m>2.262||m<-2.475,g=(!h||d)&&ll(u,A)<(d?.024:.0175),p=!h&&s<.034&&A>.004;if(g||p){r[l]=1;let x=Jr(1,.0028/Xr(1e-4,ll(u,A))),b=s<(d?.3:.17)?c[0]+Math.sign(m-c[0])*Jr(s,.016):m;n.setXYZ(l,...fc(b,u*x,A*x))}else{let x=(1-Ua(.013,.062,s))*(1-Ua(-.08,-.165,A));if(x>0){let b=Xr(-Xn.nip,Jr(Xn.nip,u*.16));n.setXYZ(l,...fc(m,u+(b-u)*x,A))}}!h&&s<(Oa(m)>2.45?.07:.3)&&i.push(l);let I=Xr((1-Ua(.03,.046,s))*(1-Ua(-.078,-.112,A)),r[l]?1:1-Ua(.018,.03,ll(u,A)));if(I<=0||s>.3)continue;let w=c[u>0?3:4];for(let x=0;x<3;x++)a[l*4+x]=255*Math.sqrt(w[x]);a[l*4+3]=255*(1-I)}return e.setAttribute("aDye",new Ee(a,4,!0)),n.needsUpdate=!0,{strays:i,gone:r,thin:l=>{let m=l.array,u=[];for(let A=0;A<m.length;A+=3)r[m[A]]&&r[m[A+1]]&&r[m[A+2]]||u.push(m[A],m[A+1],m[A+2]);return new Ee(new m.constructor(u),1)}}}var J1=0,X1=1,Vg=2,Kg=3;function Yg(){let e=Yi(),t=Xn.r,n=i=>{let l=i?14:6;Al.forEach(([A,c,s],h)=>{e.id=h;let d=1+.05*jr(h*5.1),g=Wa(c),p=jr(c),I=Wa(s),w=jr(s);e.shift=([E,v,f])=>{let y=E*g-f*p,B=E*p+f*g;return fc(A+y,v*I-B*w,v*w+B*I+lc(A)-lc(A+y))};let x=Xn.head*d,b=i?[[x,1e-4],[x-6e-4,.004],[x-.0024,.0073],[x-.0054,.0094],[x-.0086,.0098],[x-.0118,.0088],[x-.0142,.007],[x-.0162,.0064],[x-.0184,.0067],[x-.022,.008],[.019,t],[.015,t],[Xn.crotch,t]]:[[x,1e-4],[x-.004,.0088],[x-.01,.0096],[x-.016,.0064],[Xn.crotch,t]];e.net(b.length-1,l,(E,v,f,y)=>{let[B,C]=b[y],S=E*fl;e.put([C*Wa(S),C*jr(S),B],E,B,J1)}),i&&e.net(3,l,(E,v,f,y)=>{let B=E*fl,C=t+[2e-4,.001,.001,2e-4][y];e.put([C*Wa(B),C*jr(B),[.0108,.011,.0182,.0184][y]],E,y/3,Vg)});for(let E of[-1,1]){let v=i?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],f=(y,B)=>{let C=Xn.crotch+(Xn.foot*d-Xn.crotch)*y,S=t*(1-.1*y)*(y>.9?Math.sqrt(Xr(.1,1-((y-.9)/.108)**2)):1),Q=.004+.003*Ua(.55,1,y),k=Wg(Jr(.94,.003/S)),z=k+($1-2*k)*B;return[S*Wa(z),E*(Q+S*jr(z)-.003),C]};e.net(v.length-1,i?10:4,(y,B,C,S)=>e.put(f(v[S],y),.5+E*(.05+.4*y),f(v[S],y)[2],J1)),e.net(v.length-1,1,(y,B,C,S)=>e.put(f(v[S],y),y,f(v[S],y)[2],X1)),i&&e.net(1,10,(y,B)=>{let C=f(1,y),S=f(1,.5);e.put(B?[0,(C[1]+S[1])/2,C[2]-8e-4]:C,y,B,X1)})}}),e.shift=A=>A,e.id=20;let m=i?150:40,u=i?9:4;e.net(m,u,(A,c)=>{let s=to.end*(2*c-1),h=A*fl;e.put(fc(s,to.r*Wa(h),to.r*jr(h)),A,s,Kg)})};n(!0);let o=e.index.length;n(!1);let r=e.mesh("","",null,"","").geometry,a=r.index.array;return{geometry:r,near:new Ee(a.slice(0,o),1),far:new Ee(a.slice(o),1)}}var jg=`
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
`;function eu(e){let{geometry:t,near:n,far:o}=Yg(),r=new pt({side:ot,fog:!0});t.setIndex(n),t.computeBoundingSphere(),r.name="line-pegs",e(r);let a=r.onBeforeCompile,i=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(m,u)=>{a.call(r,m,u),m.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),m.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+jg+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>i()+"|line-pegs";let l=new ye(t,r);return l.name="The line and its pegs",l.castShadow=!0,l.receiveShadow=!1,l.userData.keepPainted=!0,l.userData.lod={near:n,far:o,on:"near"},l}var Ac=.5,Sr=8;function Jg(e,t,n){let[o,r,a]=t,i=Array.from({length:Math.ceil((n-r)/Ac)},()=>[]);for(let c=0;c<e.count;c++){let s=e.getY(c);if(s<=r||s>=n)continue;let h=e.getX(c),d=e.getZ(c);Math.hypot(h-o,d-a)<4&&i[Math.floor((s-r)/Ac)]?.push(h,d)}let l=[],m=o,u=a,A=1;return i.forEach((c,s)=>{for(let h=0;h<4;h++){let d=[];for(let I=0;I<c.length;I+=2)Math.hypot(c[I]-m,c[I+1]-u)<A*1.45+.08&&d.push(c[I],c[I+1]);if(d.length<16)return;let g=I=>{let w=d.filter((x,b)=>b%2===I).sort((x,b)=>x-b);return(w[Math.floor(w.length*.03)]+w[Math.floor(w.length*.97)])/2};m=g(0),u=g(1);let p=[];for(let I=0;I<d.length;I+=2)p.push(Math.hypot(d[I]-m,d[I+1]-u));A=p.sort((I,w)=>I-w)[p.length>>1]}l.push([m,r+(s+.5)*Ac,u,A])}),l}function tu(e,t,n){let o=Jg(e,t,n);if(o.length<4)return null;let[r,a]=[o[0],o[o.length-1]];o.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),o.push([a[0],a[1]+Ac,a[2],a[3]*.8]);let i=[],l=[];return o.forEach(([m,u,A,c],s)=>{for(let h=0;h<Sr;h++){let d=h/Sr*Math.PI*2;if(i.push(m+c*Math.cos(d),u,A+c*Math.sin(d)),!s)continue;let g=(s-1)*Sr+h,p=(s-1)*Sr+(h+1)%Sr;l.push(g,g+Sr,p,p,g+Sr,p+Sr)}}),nu("Trunk shade",i,l)}function ou({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],r=new Set;for(let{patch:u,binding:A}of e){let{nx:c,ny:s}=u,h=n.length/3,d=new Set;for(let{id:g,keys:p,blend:I}of A)r.add(g),I>.3&&d.add(p[0]);n.push(...u.rest);for(let g=0;g<s-1;g++)for(let p=0;p<c-1;p++){let I=g*c+p;d.has(I)&&o.push(h+I,h+I+c,h+I+1,h+I+1,h+I+c,h+I+c+1)}}let a=t.length/3,i=[[],[]],l=1/0,m=-1/0;for(let u=0;u<a;u++)l=Math.min(l,t[u*3]),m=Math.max(m,t[u*3]);for(let u=0;u<a;u++){let A=t[u*3];!r.has(u)&&(A-l<.16||m-A<.16)&&i[A-l<.16?0:1].push(u)}for(let u of i){if(u.length<8)continue;let A=w=>{let x=u.map(b=>t[b*3+w]).sort((b,E)=>b-E);return[x[Math.floor(x.length*.05)],x[Math.floor(x.length*.95)],x[0],x[x.length-1]]},[c,s]=A(0),[,,h,d]=A(1),[g,p]=A(2),I=n.length/3;for(let w of[h,d])n.push(c,w,g,s,w,g,s,w,p,c,w,p);for(let w=0;w<4;w++){let x=(w+1)%4;o.push(I+w,I+w+4,I+x,I+x,I+w+4,I+x+4)}o.push(I+4,I+7,I+5,I+5,I+7,I+6)}return nu("Laundry shade",n,o)}function nu(e,t,n){let o=new Je;o.setAttribute("position",new Ne(t,3)),o.setIndex(n);let r=new ye(o,new pt({colorWrite:!1,depthWrite:!1,side:ot}));return r.name=e,r.castShadow=!0,r.userData.shadowStatic=!0,r}function ru(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var au=`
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
`;var Go={};Go.supported=!0;Go.ready=Promise.resolve();function Po(e){if(!e)throw new Error("Assertion failed")}function uc(e){return(e&1)!==0?~(e>>>1):e>>>1}Go.decodeVertexBuffer=(e,t,n,o,r)=>{Po(o[0]===160||o[0]===161);let a=o[0]&15,i=Math.min(8192/n&-16,256),l=new Uint8Array(i*n),m=a===0?n:n+n/4,u=o.length-m,A=o.slice(u,u+n),c=a===0?null:o.slice(u+n,u+m),s=1,h=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let g=0;g<t;g+=i){let p=Math.min(t-g,i),I=(p+15&-16)>>>4,w=(I+3&-4)>>>2,x=s;s+=a===0?0:n/4,l.fill(0);for(let b=0;b<n;b++){let E=b*p,v=a===0?0:o[x+(b>>>2)]>>>((b&3)<<1)&3;if(v===2)continue;if(v===3){l.set(o.subarray(s,s+p),E),s+=p;continue}let f=s;s+=w;for(let y=0;y<I;y++){let B=o[f+(y>>>2)]>>>((y&3)<<1)&3,C=h[a===0?0:v+1][B],S=E+(y<<4);if(C!==0)if(C===1){let Q=s;s+=2;for(let k=0;k<16;k++){let z=k&7,R=o[Q+(k>>>3)]>>>z&1;R===1&&(R=o[s++]),l[S+k]=R}}else if(C===2){let Q=s;s+=4;for(let k=0;k<16;k++){let z=6-((k&3)<<1),R=o[Q+(k>>>2)]>>>z&3;R===3&&(R=o[s++]),l[S+k]=R}}else if(C===4){let Q=s;s+=8;for(let k=0;k<16;k++){let z=4-((k&1)<<2),R=o[Q+(k>>>1)]>>>z&15;R===15&&(R=o[s++]),l[S+k]=R}}else l.set(o.subarray(s,s+16),S),s+=16}}for(let b=0;b<p;b++){let E=g+b;for(let v=0;v<n;v+=4){let f=a===0?0:c[v>>>2]&3;if(Po(f!==3),f===0)for(let y=v;y<v+4;y++){let B=uc(l[y*p+b]),C=A[y]+B&255,S=E*n+y;e[S]=A[y]=C}else if(f===1)for(let y=v;y<v+4;y+=2){let B=uc(l[y*p+b]+(l[(y+1)*p+b]<<8)),C=A[y]+(A[y+1]<<8);C=C+B&65535;let S=E*n+y;e[S]=A[y]=C&255,e[S+1]=A[y+1]=C>>>8}else if(f===2){let y=v,B=l[y*p+b]+(l[(y+1)*p+b]<<8)+(l[(y+2)*p+b]<<16)+(l[(y+3)*p+b]<<24),C=A[y]+(A[y+1]<<8)+(A[y+2]<<16)+(A[y+3]<<24),S=c[v>>>2]>>>4;C=C^(B>>>S|B<<32-S);let Q=E*n+y;e[Q]=A[y]=C&255,e[Q+1]=A[y+1]=C>>>8&255,e[Q+2]=A[y+2]=C>>>16&255,e[Q+3]=A[y+3]=C>>>24}}}}let d=Math.max(m,a===0?32:24);if(Po(s==o.length-d),r==="OCTAHEDRAL"){Po(n===4||n===8);let g=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer),p=n===4?127:32767;for(let I=0;I<4*t;I+=4){let w=g[I+0],x=g[I+1],b=g[I+2];w/=b,x/=b;let E=1-Math.abs(w)-Math.abs(x),v=Math.max(-E,0);w-=w>=0?v:-v,x-=x>=0?v:-v;let f=p/Math.hypot(w,x,E);g[I+0]=Math.round(w*f),g[I+1]=Math.round(x*f),g[I+2]=Math.round(E*f)}}else if(r==="QUATERNION"){Po(n===8);let g=new Int16Array(e.buffer);for(let p=0;p<4*t;p+=4){let I=g[p+3],w=I&3,x=Math.SQRT1_2/(I|3),b=g[p+0]*x,E=g[p+1]*x,v=g[p+2]*x,f=Math.sqrt(Math.max(0,1-b**2-E**2-v**2));g[p+(w+1)%4]=Math.round(b*32767),g[p+(w+2)%4]=Math.round(E*32767),g[p+(w+3)%4]=Math.round(v*32767),g[p+(w+0)%4]=Math.round(f*32767)}}else if(r==="EXPONENTIAL"){Po((n&3)===0);let g=new Int32Array(e.buffer),p=new Float32Array(e.buffer);for(let I=0;I<n*t/4;I++){let w=g[I],x=w>>24,b=w<<8>>8;p[I]=2**x*b}}else if(r==="COLOR"){Po(n===4||n===8);let g=(1<<n*2)-1,p=n===4?new Uint8Array(e.buffer):new Uint16Array(e.buffer,0,t*4),I=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer,0,t*4);for(let w=0;w<t*4;w+=4){let x=p[w+0],b=I[w+1],E=I[w+2],v=p[w+3],y=(1<<31-Math.clz32(v)+1)-1,B=x+b-E,C=x+E,S=x-b-E,Q=v&y>>1;Q=Q<<1|Q&1;let k=g/y;p[w+0]=Math.round(B*k),p[w+1]=Math.round(C*k),p[w+2]=Math.round(S*k),p[w+3]=Math.round(Q*k)}}};function Vt(e,t){for(let n=e.length-1;n>0;n--)e[n]=e[n-1];e[0]=t}Go.decodeIndexBuffer=(e,t,n,o)=>{Po(o[0]===225),Po(t%3===0),Po(n===2||n===4);let r;n===2?r=new Uint16Array(e.buffer):r=new Uint32Array(e.buffer);let a=t/3,i=1,l=i+a,m=o.length-16;function u(){let p=0;for(let I=0;;I+=7){let w=o[l++];if(p|=(w&127)<<I,w<128)return p}}let A=0,c=0,s=new Uint32Array(32),h=new Uint32Array(16);function d(p){return c+=uc(p)}let g=0;for(let p=0;p<a;p++){let I=o[i++],w=I>>>4,x=I&15;if(w<15){let b=s[(w<<1)+0],E=s[(w<<1)+1],v=-1;if(x===0)v=A++,Vt(h,v);else if(x<13)v=h[x];else if(x===13)v=--c,Vt(h,v);else if(x===14)v=++c,Vt(h,v);else if(x===15){let f=u();v=d(f),Vt(h,v)}Vt(s,E),Vt(s,v),Vt(s,v),Vt(s,b),r[g++]=b,r[g++]=E,r[g++]=v}else{let b=-1,E=-1,v=-1;if(x<14){let f=o[m+x],y=f>>>4,B=f&15;b=A++,y===0?E=A++:E=h[y-1],B===0?v=A++:v=h[B-1],Vt(h,b),y===0&&Vt(h,E),B===0&&Vt(h,v)}else{let f=o[l++];f===0&&(A=0);let y=f>>>4,B=f&15;x===14?b=A++:b=d(u()),y===0?E=A++:y===15?E=d(u()):E=h[y-1],B===0?v=A++:B===15?v=d(u()):v=h[B-1],Vt(h,b),(y===0||y===15)&&Vt(h,E),(B===0||B===15)&&Vt(h,v)}Vt(s,b),Vt(s,E),Vt(s,E),Vt(s,v),Vt(s,v),Vt(s,b),r[g++]=b,r[g++]=E,r[g++]=v}}};Go.decodeIndexSequence=(e,t,n,o)=>{Po(o[0]===209),Po(n===2||n===4);let r;n===2?r=new Uint16Array(e.buffer):r=new Uint32Array(e.buffer);let a=1;function i(){let m=0;for(let u=0;;u+=7){let A=o[a++];if(m|=(A&127)<<u,A<128)return m}}let l=new Uint32Array(2);for(let m=0;m<t;m++){let u=i(),A=u&1,c=uc(u>>>1);r[m]=l[A]+=c}};Go.decodeGltfBuffer=(e,t,n,o,r,a)=>{let i={ATTRIBUTES:Go.decodeVertexBuffer,TRIANGLES:Go.decodeIndexBuffer,INDICES:Go.decodeIndexSequence};Po(i[r]!==void 0),i[r](e,t,n,o,a)};Go.decodeGltfBufferAsync=(e,t,n,o,r)=>{let a=new Uint8Array(e*t);return Go.decodeGltfBuffer(a,e,t,n,o,r),Promise.resolve(a)};function iu(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!Xg(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function Xg(e,t){return t.every((n,o)=>{let r=t[(o+1)%t.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=-1e-7})}var cu=`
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
`;var Os={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var Zg=1.5,lu=[378,137],fu=[.85,.15],e3=2.35,t3=[31,47,71],hc=e=>e.toFixed(5),o3="float skyRate(float v){ float r = "+hc(Os.rateStops[0][1])+`;
`+Os.rateStops.slice(1).map(([e,t],n)=>{let[o]=Os.rateStops[n];return` r = mix(r, ${hc(t)}, clamp((v - ${hc(o)}) / ${hc(e-o)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,ul=`uniform float uSkyShift, uSkyNear;
`+o3+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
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
`,mc=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],Au=e=>`vec3(${[e>>16,e>>8&255,e&255].map(t=>t.toFixed(1)).join(",")})`,n3=`uniform sampler2D uAirTile; uniform float uAirDrift; uniform vec3 uVisibleSun; varying vec3 vDomeDirection;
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
`,r3=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${Au(mc[0][1])};
  ${mc.slice(1).map(([e,t],n)=>`c = mix(c, ${Au(t)}, clamp((t - ${mc[n][0].toFixed(2)}) / ${(e-mc[n][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`,pc=[.16,.72];function uu({scene:e,build:t,phone:n=!1,halve:o,visibleSun:r,visibleSunOn:a,billow:i=!0,still:l=!1}){let m=new ye(new Ta(2900,48,32),new pt({side:q0,fog:!1,depthWrite:!1}));m.material.defines={USE_UV:""};let u={value:0};m.material.onBeforeCompile=M=>{M.uniforms.uAirTile=Rn.air,M.uniforms.uAirDrift=u,M.uniforms.uVisibleSun=r,M.vertexShader=`varying vec3 vDomeDirection;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),M.fragmentShader=n3+r3+M.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);`)},m.material.customProgramCacheKey=()=>"sky-dome",m.renderOrder=2,e.add(m);let A=new Hs().load((n?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+t,M=>{o&&!n&&o(M),y.visible=!0});n&&(A.userData.halved=!0),A.colorSpace=yo,A.wrapS=zs;let c={value:0},s={value:0},h={value:new X},d=null;i&&(d=new Hs().load("./sky_billow.png?v="+t),d.wrapS=zs,d.wrapT=Ca,d.minFilter=$t,d.generateMipmaps=!1);let g=2500,p=Math.tan(28.74*Math.PI/180),I=Math.tan(-12.196*Math.PI/180),w=g*.747*(p-I),x=M=>new pt({map:A,side:q0,fog:!1,depthWrite:!1,transparent:M}),b=x(!0),E=x(!1);b.onBeforeCompile=E.onBeforeCompile=M=>{M.uniforms.uVisibleSun=r,M.uniforms.uVisibleSunOn=a,M.uniforms.uSkyShift=c,M.uniforms.uSkyNear=s,d&&(M.uniforms.uSkyBillow=h,M.uniforms.uSkyBillowMap={value:d}),M.vertexShader=`varying vec3 vSkyDirection;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),M.fragmentShader=dc+`varying vec3 vSkyDirection;
`+ul+dl+(d?`#define SKY_BILLOW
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
       diffuseColor.a *= 1.0 - smoothstep(${pc[1]}, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, ${pc[0].toFixed(2)}, vMapUv.y);   // bottom seam too`)};let v=new ye(new $o(g,g,w,96,3,!0),b),f=v.geometry,y=new ye(f.clone(),E);for(let M of[f,y.geometry]){let{position:F,uv:L}=M.attributes,_=97,H=[];[pc[1],pc[0]].forEach((P,N)=>{for(let G=(N+1)*_;G<(N+2)*_;G++)F.setY(G,(P-.5)*w),L.setY(G,P)});for(let P of M===f?[0,2]:[1])for(let N=0;N<_-1;N++){let G=P*_+N,O=G+_;H.push(G,O,G+1,O,O+1,G+1)}M.setIndex(H)}y.renderOrder=3,y.visible=!!A.version,v.add(y),v.position.y=g*.747*I+w/2,v.renderOrder=-2,v.onBeforeRender=y.onBeforeRender=(M,F,L)=>{let _=L.matrixWorld.elements;s.value=1-Qt.smoothstep(Math.hypot(_[12]-14,_[14]),45,100)},e.add(v);let B=m.geometry.index.array,C=m.geometry.parameters.widthSegments*6,S=13.5*C,Q=B.slice(S,S+2*C);B.copyWithin(S,S+2*C),B.set(Q.subarray(C),B.length-2*C),B.set(Q.subarray(0,C),B.length-C),m.material.onBeforeRender=(M,F,L,_)=>{let H=L.matrixWorld.elements,P=0;if(A.version&&v.visible&&b.visible&&b.opacity===1&&v.layers.test(L.layers)&&L.isPerspectiveCamera&&L.near<5&&H[12]**2+H[14]**2<1e6&&H[13]>-100&&H[13]<500){let N=L.projectionMatrix.elements;P=H[13]<0||N[2]||N[6]?1:2}_.setDrawRange(0,_.index.count-C*P)};let k=0,z=Math.PI*2,R=e3*Os.billowPeak/Math.sqrt(1.5);function T(M){k=M;let F=fu[0]*Math.sin(z*k/lu[0])+fu[1]*Math.sin(z*k/lu[1]);c.value=Zg/360*F,u.value=k/9e3,h.value.set(...t3.map(L=>R*Math.sin(z*k/L)))}function D(M){l||T(k+M)}return{panoTex:A,billowTex:d,dome:m,band:v,mid:y,shift:c,near:s,update:D,setTime:T,get t(){return k}}}var $n=.02,qa=9.8,du=new X(.84,.24,.485).normalize(),a3=`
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
  }`,s3=`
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
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,i3=`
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
  }`,c3=`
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
  }`,l3=`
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
  }`,f3=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,A3=`
  uniform float uAge, uOpacity; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,u3=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,d3=`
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
  }`;function mu({scene:e,camera:t,rand:n=Math.random}){let o=(te,$)=>te+($-te)*n(),r=0,a=[0,1,2].map(()=>{let te={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uMap:{value:null},uSun:{value:du},uSea:{value:$n},uWet:{value:1}},$=new ye(new Je,new gt({uniforms:te,vertexShader:a3,fragmentShader:s3,side:ot,fog:!1}));return $.visible=!1,$.frustumCulled=!1,e.add($),{mesh:$,u:te,leap:null}}),i=a[0].mesh,l=!1;function m(te){te.material.map&&(te.material.map.colorSpace=yo);for(let $ of a)$.mesh.geometry=te.geometry,$.u.uMap.value=te.material.map;l=!0}let u=new $o(1,1,1,48,8,!0),A=Array.from({length:6},()=>{let te={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:du},uC:{value:new X}},$=new ye(u,new gt({uniforms:te,vertexShader:i3,fragmentShader:c3,transparent:!0,depthWrite:!1,side:ot,fog:!1}));return $.visible=!1,$.frustumCulled=!1,e.add($),{mesh:$,u:te,t0:-1e9,life:1}}),c=new Vi(.5,40).rotateX(-Math.PI/2),s=Array.from({length:6},()=>{let te={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new X}},$=new ye(c,new gt({uniforms:te,vertexShader:u3,fragmentShader:d3,transparent:!0,depthWrite:!1,fog:!1}));return $.visible=!1,$.frustumCulled=!1,$.renderOrder=-1,e.add($),{mesh:$,u:te,t0:-1e9,life:1,r:.5}}),h=new No(1,1),d=Array.from({length:8},()=>{let te={uAge:{value:0},uOpacity:{value:.2}},$=new ye(h,new gt({uniforms:te,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:A3,transparent:!0,depthWrite:!1,fog:!1}));return $.visible=!1,$.frustumCulled=!1,e.add($),{mesh:$,u:te,t0:-1e9,life:1.3,p:new X,size:.4}}),g=160,p=new Je,I=new Float32Array(g*12),w=[];for(let te=0;te<g;te++){I.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],te*12);let $=te*4;w.push($,$+1,$+2,$,$+2,$+3)}p.setAttribute("position",new Ee(I,3)),p.setIndex(w),p.userData.dynamic=!0;let x=new Ee(new Float32Array(g*12),3),b=new Ee(new Float32Array(g*12),3),E=new Ee(new Float32Array(g*4).fill(-1e9),1),v=new Ee(new Float32Array(g*4),1);p.setAttribute("aP0",x),p.setAttribute("aV0",b),p.setAttribute("aT0",E),p.setAttribute("aSize",v);let f={uT:{value:0},uPx:{value:.001},uSea:{value:$n}},y=new ye(p,new gt({uniforms:f,vertexShader:l3,fragmentShader:f3,transparent:!0,depthWrite:!1,side:ot,fog:!1}));y.frustumCulled=!1,y.visible=!1,e.add(y);let B=0,C=-1;function S(te,$,Z,ie=r){let Ae=B;B=(B+1)%g;for(let ne=Ae*4;ne<Ae*4+4;ne++)x.setXYZ(ne,te.x,te.y,te.z),b.setXYZ(ne,$.x,$.y,$.z),E.setX(ne,ie),v.setX(ne,Z);x.needsUpdate=b.needsUpdate=E.needsUpdate=v.needsUpdate=!0,C=Math.max(C,ie+1.7)}let Q=null,k=0,z=[-1e9,-1e9,-1e9,-1e9];function R(te){Q=te}let T=te=>te.reduce(($,Z)=>r-Z.t0>Z.life?Z:r-$.t0>r-Z.t0?$:Z,te[0]),D=new X,M=new X;function F(te,$,Z,ie,Ae=0){let ne=Z?1+.6*Ae:.45,ue=Z?.8:.4,fe=T(A);fe.t0=r,fe.life=ue,fe.mesh.position.set(te,$n-.01,$),fe.mesh.visible=!0,fe.u.uR0.value=Z?.08:.04,fe.u.uR1.value=Z?.15*ne:.08,fe.u.uH.value=Z?o(.4,.52)*ne:o(.22,.3),fe.u.uSeed.value=n(),fe.u.uC.value.set(te,$n,$);let Se=T(s);Se.t0=r,Se.life=Z?3.2:2,Se.r=Z?.55*ne:.3,Se.mesh.position.set(te,$n+.004,$),Se.mesh.visible=!0,Se.u.uSeed.value=n(),Se.u.uC.value.set(te,$n,$);let Ie=Math.round(Z?o(22,34)*Math.min(ne,1.4):o(8,12)),xe=fe.u.uR1.value;for(let Re=0;Re<Ie;Re++){let Me=o(0,Math.PI*2),se=o(55,80)*Math.PI/180,ce=Z?o(1.5,3):o(1.1,2.2);D.set(te+Math.cos(Me)*xe*.8,$n+o(.02,.12),$+Math.sin(Me)*xe*.8),M.set(Math.cos(Me)*Math.cos(se)*ce+ie.x*.15,Math.sin(se)*ce,Math.sin(Me)*Math.cos(se)*ce+ie.z*.15),S(D,M,o(.015,.03),r+(Z?.06:0)+o(0,.05))}if(Z)for(let Re=0;Re<3;Re++){let Me=T(d);Me.t0=r+.05*Re,Me.life=o(1,1.5),Me.size=o(.35,.6)*ne,Me.p.set(te+o(-.15,.15),$n+o(.1,.25),$+o(-.15,.15)),Me.u.uOpacity.value=o(.05,.1)}if(Q){let Re=k;k=(k+1)%4,Q[Re].set(te,$,0,Z?1:.6),z[Re]=r}}let L=new Zt,_=new Zt,H=new je,P=new X(0,1,0),N=new X(0,0,1),G=new X,O=new X,V=new X;function J(te,$,Z=o(0,Math.PI*2)){let ie=l&&a.find(ve=>!ve.leap);if(!ie)return!1;let Ae=o(.5,.66),ne=o(.4,.75),ue=.55*Ae,fe=ne+ue,Se=Math.sqrt(2*fe/qa),Ie=2*Se,xe=qa*Se,Re=o(1.7,2.6),Me=Re/Ie,se=(xe-Math.sqrt(xe*xe-2*qa*ue))/qa,ce=n()<.55?o(.6,1):o(0,.3);return ie.leap={t0:r,L:Ae,dur:Ie,vy:xe,vh:Me,dir:new X(Math.cos(Z),0,Math.sin(Z)),x0:te,z0:$,depth:ue,tOut:se,tIn:Ie-se,roll:(n()<.5?-1:1)*(.15+.75*ce),slap:ce,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},ie.mesh.scale.setScalar(Ae),ie.mesh.visible=!0,!0}let U=[];function W(te){if(!l)return!1;let $=r,Z=o(0,Math.PI*2),ie=null;for(let Ae of te){let ne=Ae===ie;ie=Ae,ne||(Z=o(0,Math.PI*2)),U.push({at:$,x:Ae.x+(ne?o(-1.6,1.6):0),z:Ae.z+(ne?o(-1.6,1.6):0),a:Z+o(-.5,.5)}),$+=ne?o(.25,1.1):o(.4,2.2)}return!0}function q(te,$,Z){return Z.set(te.x0+te.dir.x*te.vh*$,$n-te.depth+te.vy*$-.5*qa*$*$,te.z0+te.dir.z*te.vh*$)}function ee(te,$){let Z=te.leap,ie=r-Z.t0,Ae=te.u;if(ie>Z.dur+.25){te.leap=null,te.mesh.visible=!1;return}q(Z,ie,te.mesh.position);let ne=Math.max(0,ie-.05);O.set(Z.dir.x*Z.vh,Z.vy-qa*ne,Z.dir.z*Z.vh),H.lookAt(O,G,P),L.setFromRotationMatrix(H);let ue=Math.min(1,Math.max(0,(ie-Z.tOut)/Math.max(Z.tIn-Z.tOut,.01)));L.multiply(_.setFromAxisAngle(N,Z.roll*(ue*ue*(3-2*ue)))),te.mesh.quaternion.copy(L);let fe=ie-Z.tOut,Se=ie<Z.tOut?1:Math.exp(-Math.max(0,fe)/.12);Z.phase+=$*(ie<Z.tOut?8:5)*6.2832,Ae.uPhase.value=Z.phase,Ae.uAmp.value=.1*Se+.012,Ae.uFlex.value=Z.kick*.5*(.15*oe(.55,.95,ue)-.1*Math.exp(-Math.max(0,fe)/.1)*(ie>Z.tOut?1:0)),fe>0&&fe<.22&&n()<Math.min(1,$*50)&&(te.mesh.localToWorld(V.set(0,0,-.42)),S(V,O.clone().multiplyScalar(.5).add(M.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),Z.crossed===0&&ie>=Z.tOut&&(Z.crossed=1,q(Z,Z.tOut,D),F(D.x,D.z,!1,O)),Z.crossed===1&&ie>=Z.tIn&&(Z.crossed=2,q(Z,Z.tIn,D),F(D.x,D.z,!0,O,Z.slap))}function oe(te,$,Z){let ie=Math.min(1,Math.max(0,(Z-te)/($-te)));return ie*ie*(3-2*ie)}function ae(te){r+=te;for(let $=U.length-1;$>=0;$--)if(r>=U[$].at){let Z=U.splice($,1)[0];J(Z.x,Z.z,Z.a)}for(let $ of a)$.leap&&ee($,te);for(let $ of A){let Z=(r-$.t0)/$.life;$.mesh.visible=Z>=0&&Z<=1,$.mesh.visible&&($.u.uAge.value=Z)}for(let $ of s){let Z=(r-$.t0)/$.life;$.mesh.visible=Z>=0&&Z<=1,$.mesh.visible&&($.u.uAge.value=Z,$.mesh.scale.setScalar(2*$.r*(.45+.55*(1-Math.pow(1-Math.min(1,Z*3),2)))))}for(let $ of d){let Z=(r-$.t0)/$.life;$.mesh.visible=Z>=0&&Z<=1,$.mesh.visible&&($.u.uAge.value=Z,$.mesh.position.copy($.p).y+=.12*Z*$.life,$.mesh.quaternion.copy(t.quaternion),$.mesh.scale.setScalar($.size*(.7+.6*Z)))}if(y.visible=r<C,f.uT.value=r,y.visible&&(f.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),Q)for(let $=0;$<4;$++){let Z=r-z[$];Z>4.5?Q[$].w=0:Q[$].z=Z}}return{fish:i,fishes:a.map(te=>te.mesh),setModel:m,setRipples:R,start:J,school:W,update:ae,splash:F,parts:{crowns:A,foams:s,mists:d,drops:y},get active(){return U.length>0||a.some(te=>te.leap)},get ready(){return l}}}var zt={uniform:{value:new X(0,0,-1)},reach:5.4,step:.6,on:!0,sync:!1,whole:!1},h3=zt.step.toFixed(2),m3=10,gc=8,tn=36,An=12,gu=e=>e!==0&&(e&1)===0,vu=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,xu=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function yu(e,t,n,o,r,a){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let i=o+Math.min(e.getY(t),e.getY(t+1))*a.y-r;if(!(i>.05&&i<.8))return 0;for(let l=t;l<t+2;l++)e.setY(l,e.getY(l)-(i+.02)/a.y);return i}function wu(e,t,n){let o=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let a=3*(t[r]+n[r]-2),i=a+3,l=a-6,m=a-3,u=0,A=0;for(let s=0;s<3;s++){let h=e[a+s]+e[i+s]-e[l+s]-e[m+s],d=e[i+s]-e[a+s];u+=h*h/4,A+=d*d}let c=Math.min(.8,.9*Math.sqrt(A)/Math.max(1,Math.sqrt(u)));for(let s=0;s<3;s++){let h=(e[a+s]+e[i+s])/2,d=h+c*(h-(e[l+s]+e[m+s])/2),g=.03*(e[i+s]-e[a+s]);e[a+s]=o(d-g),e[i+s]=o(d+g)}}}var p3=.27,g3=.23,hl=.22;function Eu(e,t,n,o){let r=0,a=[0,0,0,0];for(let i=n;i<o;){if(!gu(t[i*4+3])){i++;continue}let l=i*3;i+=gc;let m=0,u=0,A=!1,c=0,s=0,h=0,d=0,g=0,p=0;for(let E=0;E<4;E++){let v=l+E*6,f=e[v+3]-e[v],y=e[v+4]-e[v+1],B=e[v+5]-e[v+2],C=(e[v]+e[v+3])/2,S=(e[v+1]+e[v+4])/2,Q=(e[v+2]+e[v+5])/2;a[E]=Math.sqrt(f*f+y*y+B*B),a[E]>u&&(u=a[E]),E&&(m+=Math.sqrt((C-d)**2+(S-g)**2+(Q-p)**2),f*c+y*s+B*h<0&&(A=!0)),c=f,s=y,h=B,d=C,g=S,p=Q}if(!m||!A&&u<=p3*m&&a[3]<=hl*1.6*u)continue;r++;let I=Math.min(1,g3*m/u),w=0,x=0,b=0;for(let E=0;E<4;E++){let v=l+E*6,f=(e[v+3]-e[v])*w+(e[v+4]-e[v+1])*x+(e[v+5]-e[v+2])*b<0?-1:1,y=f*.5*I*(E===3&&a[3]>hl*u?hl*u/a[3]:1);for(let B=0;B<3;B++){let C=(e[v+B]+e[v+B+3])/2,S=y*(e[v+B+3]-e[v+B]);e[v+B]=Math.round(C-S),e[v+B+3]=Math.round(C+S)}w=e[v+3]-e[v],x=e[v+4]-e[v+1],b=e[v+5]-e[v+2]}}return r}function v3(e,t,n,o){let r=n.length/4,a=0,i=c=>{for(let s=0;s<r;)gu(n[s*4+3])?((e[(s+6)*3+1]||e[(s+7)*3+1])&&c(s),s+=gc):s++};i(()=>a++);let l=new Int16Array(a*tn),m=new Uint8Array(a*An),u=new Float32Array(a),A=0;return i(c=>{let s=A*tn,h=A*An;for(let d=c;d<c+gc;d++)l[s++]=e[d*3],l[s++]=e[d*3+1],l[s++]=e[d*3+2],l[s++]=d-c&1?d-c===1?o[c]-32768:0:Math.round(t[d*4+3]*32767/255);for(let d=0;d<4;d++)l[s++]=n[c*4+d];for(let d=c;d<c+gc;d+=2)for(let g=0;g<3;g++)m[h++]=t[d*4+g]+t[d*4+4+g]+1>>1;u[A++]=o[c]/65535}),{count:a,shape:l,tint:m,own:u}}var bu="swA swB swC swD swE swF swG swH".split(" "),Bu=`
  uniform vec3 uSward;
  #ifdef SWARD
  uniform vec3 uRootC, uRootH; attribute vec4 _root3q;
  attribute vec4 ${bu.join(", ")}, swT0, swT1, swT2;
  vec3 swPos, swTint; vec4 _height4; float _phase;
  #define position swPos


  void swardPoint() {
    float t = float(gl_VertexID >> 1) / float(SWARD), u = 1. - t, at = 3. * t, off = distance(cameraPosition.xz, uRootC.xz + uRootH.xz * _root3q.xz), far = sqrt(max(uSward.z, .01)) - ${h3}, away = smoothstep(.66 * far, far, off);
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
`;function x3(e,t,n,o){let r=s=>{let h=Math.sin(n*917.3+s*78.2)*43758.5;return h-Math.floor(h)},a=1.5*(r(1)-.5),i=Math.cos(a)*(.78+.18*r(2)),l=Math.sin(a)*(.78+.18*r(2)),m=6.2832*r(3),u=.08+.11*r(4),A=.74+.24*r(5);for(let s=t;s<t+32;s+=4){let h=e[s],d=e[s+2];e[s]=i*h+l*d,e[s+1]*=A,e[s+2]=i*d-l*h}e[t+15]=32767;let c=(s,h)=>{e[t+s]=Math.max(-32767,Math.min(32767,e[t+s]+h/o[s-32]))};c(32,u*Math.cos(m)),c(33,-.012),c(34,u*Math.sin(m))}function y3(e,t,n){let o=.8+.09*(n*13.7%1);for(let r=t;r<t+An;r++)e[r]=Math.round(e[r]*(r%3===(t+2)%3?Math.min(1,o+.07):o))}var $r=3,un=12,Wo=1.2,w3=.9,E3=(e,t)=>e*e+t*t<Wo*Wo?0:1+Math.min(un-1,Math.floor((Math.atan2(t,e)/Math.PI+1)*un/2)),Zn=[2,3],b3=e=>e<Zn[0]?0:e<Zn[1]?1:2,pu=(e,t)=>e<0?0:e===0?Wo:e>Zn.length?t:Zn[e-1],B3=(e,t,n=Wo)=>[e,e+1].flatMap(o=>{let r=(o*2/un-1)*Math.PI;return[n*Math.cos(Math.PI/un),t/Math.cos(Math.PI/un)].map(a=>[a*Math.cos(r),a*Math.sin(r)])}),I3=[[-Wo,-Wo],[-Wo,Wo],[Wo,-Wo],[Wo,Wo]];function C3(e,t,n,o,r,a,i,l=Wo){let m=t<0?I3:B3(t,r,l);return e.every(({normal:u,constant:A})=>m.some(([c,s])=>u.x*(n+c)+u.z*(o+s)+Math.max(u.y*a,u.y*i)+A>-w3))}function Cu(e,t,{pairs:n=10,reach:o=zt.reach,thick:r=!1,points:a=!1,sync:i=!1}={}){zt.reach=o,zt.sync=i;let l=e.getContext(),m=new je,u=new uo,A=new Map,c=new Ce(1e6,1e6),s=null,h=null,d=0,g=[],p=[],I=[],w,x,b=!0,E=0,v=0,f=[];function y(z){let R=[],T=new Ee(new Float32Array(n*6),3);d=z;for(let M=2;M<n*2;M+=2)R.push(M-2,M-1,M,M-1,M+1,M);w=new X0(new Int16Array(z*tn),tn),x=new X0(new Uint8Array(z*An),An);for(let M of[w,x])M.setUsage(Ma);let D=new WA(R,1);return Array.from({length:un+1},()=>Array.from({length:Zn.length+1},()=>{let M=new Da;return M.setIndex(D),M.setAttribute("position",T),M.boundingSphere=new eo,B(M,0,0),M}))}function B(z,R,T){let D=R*tn,M=R*An;z.instanceCount=T,z.userData.from=R,z.userData.filled=v,bu.forEach((F,L)=>z.setAttribute(F,new Kn(w,4,D+L*4,!0))),z.setAttribute("_root3q",new Kn(w,4,D+32,!0));for(let F=0;F<3;F++)z.setAttribute("swT"+F,new Kn(x,4,M+F*4,!0))}function C(z){return h||(h=z.clone(),h.onBeforeCompile=z.onBeforeCompile,Object.hasOwn(z,"customProgramCacheKey")&&(h.customProgramCacheKey=z.customProgramCacheKey),h.defines={...z.defines,SWARD:n-1,...a?{SHADE_AT_POINTS:1}:{}},h.name=(z.name||"blade")+" sward",h)}function S(z){let R=z.mesh.geometry,T=R.attributes,D=T.position.count,M=[T.position,T.color,T._root3q,T._phase].map(N=>e.isolaAttributes.get(N)?.buffer);if(M.some(N=>!N))return null;let F=[D*6,D*4,D*8,D*2],L=F.reduce((N,G)=>N+G),_=l.createBuffer(),H=0;l.bindBuffer(l.COPY_WRITE_BUFFER,_),l.bufferData(l.COPY_WRITE_BUFFER,L,l.STREAM_READ),M.forEach((N,G)=>{l.bindBuffer(l.COPY_READ_BUFFER,N),l.copyBufferSubData(l.COPY_READ_BUFFER,l.COPY_WRITE_BUFFER,0,H,F[G]),H+=F[G]}),l.bindBuffer(l.COPY_READ_BUFFER,null),l.bindBuffer(l.COPY_WRITE_BUFFER,null);let P=zt.sync?null:l.fenceSync(l.SYNC_GPU_COMMANDS_COMPLETE,0);return l.flush(),{buffer:_,wait:P,n:D,total:L,seen:E,blades:null}}function Q(z){if(z.blades)return!0;if(z.wait){let D=l.clientWaitSync(z.wait,0,0);if(D!==l.ALREADY_SIGNALED&&D!==l.CONDITION_SATISFIED)return!1;l.deleteSync(z.wait)}let R=new ArrayBuffer(z.total),T=z.n;return l.bindBuffer(l.COPY_READ_BUFFER,z.buffer),l.getBufferSubData(l.COPY_READ_BUFFER,0,new Uint8Array(R)),l.bindBuffer(l.COPY_READ_BUFFER,null),l.deleteBuffer(z.buffer),z.buffer=z.wait=null,z.blades=v3(new Int16Array(R,0,T*3),new Uint8Array(R,T*6,T*4),new Int16Array(R,T*10,T*4),new Uint16Array(R,T*18,T)),b=!0,!0}function k(z,R,T){let D=t.c.value,M=t.h.value,F=[M.x/32767,M.y/32767,M.z/32767],L=zt.reach*zt.reach,_=Math.ceil(zt.reach*3),H=Array.from({length:(un+1)*_},()=>[]),P=0,N=0;if(T.forEach(({blades:O},V)=>{for(let J=0;J<O.count;J++){let U=J*tn+32,W=D.x+F[0]*O.shape[U]-z,q=D.z+F[2]*O.shape[U+2]-R,ee=W*W+q*q;if(ee>=L)continue;let oe=Math.sqrt(ee);O.own[J]<=Math.max($i(Math.max(0,oe-1)),$i(oe),$i(oe+1))+1e-4&&(H[E3(W,q)*_+Math.floor(oe*3)].push(V*65536+J),P+=r?2:1)}}),P>d){for(let O of f.flat())O.dispose();f=y(Math.ceil(P*1.35)),s.children.forEach((O,V)=>{O.geometry=f[V][0]})}let G=Zn.length+1;v++,I=Array((un+1)*G+1).fill(0),g=Array((un+1)*G).fill(1e9),p=Array((un+1)*G).fill(-1e9);for(let O=0;O<H.length;O++){let V=O%_,J=Math.floor(O/_)*G+b3((V+.5)/3);(V===0||V===Zn[0]*3||V===Zn[1]*3)&&(I[J]=N);for(let U of H[O]){let W=T[U>>>16].blades,q=U&65535,ee=D.y+F[1]*W.shape[q*tn+33];ee<g[J]&&(g[J]=ee),ee>p[J]&&(p[J]=ee);for(let oe=0;oe<=+r;oe++)w.array.set(W.shape.subarray(q*tn,(q+1)*tn),N*tn),x.array.set(W.tint.subarray(q*An,(q+1)*An),N*An),oe&&(x3(w.array,N*tn,W.own[q],F),y3(x.array,N*An,W.own[q])),N++}}for(let[O,V]of[[w,tn],[x,An]])O.clearUpdateRanges(),O.addUpdateRange(0,P*V),O.needsUpdate=!0;I[(un+1)*G]=P,c.set(z,R),b=!1}return{get mesh(){return s},held:A,state:zt,material:C,update(z){let R=zt.uniform.value,T=ln[0];if(!T?.near||!T.mesh.parent)return;if(!s){s=new Pt,s.name="near_sward",s.matrixAutoUpdate=!1,s.matrix.copy(T.mesh.matrix),T.mesh.parent.add(s),f=y(1024);for(let[O]of f){let V=new ye(O,C(T.near));V.name="near_sward",V.renderOrder=-1,V.castShadow=V.frustumCulled=V.matrixAutoUpdate=!1,V.raycast=()=>{},V.layers.set($r),s.add(V)}s.updateMatrixWorld(!0)}h.clippingPlanes!==T.near.clippingPlanes&&(h.clippingPlanes=T.near.clippingPlanes,h.clipIntersection=T.near.clipIntersection,h.needsUpdate=!0),E++;let{x:D,y:M,z:F}=z.position,L=zt.reach+zt.step,_=[],H=zt.on,P=!1;if(zt.on)for(let O of ln){let{min:V,max:J}=O.c,U=Math.max(V[0]-D,0,D-J[0]),W=Math.max(V[1]-M,0,M-J[1]),q=Math.max(V[2]-F,0,F-J[2]);if(U*U+W*W+q*q>L*L)continue;P=!0;let ee=A.get(O);if(!ee){if(ee=S(O),!ee){H=!1;continue}A.set(O,ee)}ee.seen=E,Q(ee)?_.push(ee):H=!1}let N=Math.hypot(D-c.x,F-c.y);if(H&&P&&(b||N>zt.step)){k(D,F,_);for(let[O,V]of A)A.size>m3&&V.seen!==E&&V.blades&&A.delete(O)}let G=zt.on&&P&&Math.hypot(D-c.x,F-c.y)<1.2&&I.at(-1)>0;if(R.set(c.x,c.y,G?zt.reach*zt.reach:-1),s.visible=G,G){z.layers.enable($r),z.updateMatrixWorld(),u.setFromProjectionMatrix(m.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse));let O=Zn.length+1;s.children.forEach((V,J)=>{let U=-1,W=0;for(let ae=0,te=J*O;ae<O;ae++,te++)I[te+1]>I[te]&&(zt.whole||C3(u.planes,J-1,c.x,c.y,pu(ae+1,zt.reach),g[te]-.05,p[te],pu(ae,zt.reach)))&&(U<0&&(U=ae),W=ae);if(V.visible=U>=0,!V.visible)return;let q=f[J][U],ee=I[J*O+U],oe=I[J*O+W+1]-ee;(q.userData.from!==ee||q.userData.filled!==v)&&B(q,ee,oe),q.instanceCount=oe,V.geometry=q})}}}}var S3=34,Va=21,Su=2.5,Mu=2.4,M3=Va/Su+Mu;function Qu(e,t,n,o,r=0){let a=e.x-t.x*Va*.45,i=e.z-t.y*Va*.45,l=[];for(let m=0;m<=Va+.01;m+=Va/10)for(let u of[-1.3,0,1.3]){let A=a+t.x*m-t.y*u,c=i+t.y*m+t.x*u;if(o(A,c))return null;u===0&&l.push(Math.max(r,n(A,c)))}return l[0]<r+.2?null:{from:new Ce(a,i),ground:new X(l[0],Math.max(l[4],l[5],l[6]),l[10])}}function Q3(){let e=[],t=[];[[0,.1,0],[.25,.34,.05],[.55,.48,.13],[.82,.4,.24],[1,.2,.34]].forEach(([r,a,i],l)=>{for(let m of[-1,0,1])e.push(m*a,r-.5-(m===0&&l===4?.13:0),i+(m?.1:0)*r);if(l)for(let m of[0,1]){let u=l*3+m,A=u-3;t.push(A,A+1,u,A+1,u+1,u)}});let o=new Da;return o.setAttribute("position",new Ne(e,3)),o.setIndex(t),o.instanceCount=S3,o}var R3=`
uniform vec2 uFrom, uWay; uniform vec3 uGround; uniform float uAge, uOwn; varying vec3 vPaint;
float lot(float a,float b){ return fract(sin(a*12.9898+b*78.233+uOwn*3.17)*43758.5453); }
void main(){
  float n=float(gl_InstanceID)+1., h1=lot(n,1.), h2=lot(n,2.), h3=lot(n,3.), h4=lot(n,4.);
  float age=uAge-${Mu.toFixed(1)}*h1*h1, s=${Su.toFixed(1)}*age, k=clamp(s/${Va.toFixed(1)},0.,1.);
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
`;function Ru(e){let t={uFrom:{value:new Ce},uWay:{value:new Ce(1,0)},uGround:{value:new X},uAge:{value:0},uOwn:{value:0}},n=new gt({uniforms:t,side:ot,vertexShader:R3,fragmentShader:`varying vec3 vPaint;
void main(){ gl_FragColor=vec4(vPaint,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),o=new ye(Q3(),n);o.name="petals on the wind",o.frustumCulled=o.castShadow=o.matrixAutoUpdate=o.visible=!1,o.layers.set($r),o.raycast=()=>{},e.add(o);let r=null;return{mesh:o,get flying(){return r!==null},start(a,i,l,m){t.uFrom.value.copy(i.from),t.uGround.value.copy(i.ground),t.uWay.value.copy(l),t.uOwn.value=m,r=a},update(a){if(r===null)return;let i=a-r;if(i>M3){r=null,o.visible=!1;return}o.visible=!0,t.uAge.value=i}}}var{sin:Ka,cos:Us,PI:Ya,min:Zr,max:ea,hypot:k3,abs:Du}=Math,ml=2*Ya,T3=(e,t,n)=>e+(t-e)*n;var To=6,ja=7,ku=[.9,1.02,1.08,1.04,.92,.66],D3=.088,Tu={full:[0,3,1,4,0,2,5,To,To,To,To,To,ja,ja],light:[0,3,1,4,2,To,To,To,ja,ja]},z3=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],_3=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],L3=(e,t)=>{let n=e.length-1,o=Zr(n-1e-6,ea(0,t*n)),r=Math.floor(o),a=o-r,i=l=>e[ea(0,Zr(n,l))];return[0,1].map(l=>{let m=i(r-1)[l],u=i(r)[l],A=i(r+1)[l],c=i(r+2)[l];return .5*(2*u+(A-m)*a+(2*m-5*u+4*A-c)*a*a+(3*u-m-3*A+c)*a*a*a)})};function F3(e,t,n){let o=L3(t?_3:z3,n),r=(l,m)=>ea(0,1-Du(n-l)/m),a=ea(0,Zr(1,(o[0]-.35)/.3)),i=1;return e===1&&(i+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(i+=a*(t?.022*Us(n*ml*11)+(e===2?0:.1*r(.5,.06)):.016*Us(n*ml*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(i-=t?.05:.03*r(.4,.2)),[o[0]*i,o[1]*i]}function H3(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(i,l,m,u,A)=>(i.pos.push(...l),i.nor.push(...m),i.part.push(...u),i.ink.push(...A),i.pos.length/3-1);e.forEach((i,l)=>{let m=l*7%10/10,u=(c,s)=>c.forEach(([h,d,g,p,I],w)=>{let x=c[ea(0,w-1)],b=c[Zr(c.length-1,w+1)],E=-(b[1]-x[1])/(Du(b[0]-x[0])+1e-6);for(let v=0;v<s;v++){let f=v/s*ml,y=k3(1,E),B=o(t,[d*Us(f),p+g*Ka(f),h],[Us(f)/y,Ka(f)/y,E/y],[l,0,m,i],I);if(w){let C=B-s,S=B-v+(v+1)%s;t.index.push(C,S-s,B,S-s,S,B)}}}),A=(c,s,h)=>c.forEach((d,g)=>{let p=o(t,[d[0]-s,d[1],d[2]],[0,1,0],[l,0,m,i],h);o(t,[d[0]+s,d[1]+s,d[2]],[0,1,0],[l,0,m,i],h),g&&t.index.push(p-2,p-1,p,p-1,p+1,p)});if(i<6){let c=D3*ku[i],s=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][i],h=s.map(g=>g*.42),d=ku[i];u([[-.03,3e-4,3e-4,0,h],[-.0285,.0026,.0024,0,h],[-.024,.0033,.003,0,h],[-.0205,.0024,.0024,0,h],[-.016,.0044,.0044,4e-4,s],[-.008,.0054,.0052,6e-4,s],[-.001,.004,.004,0,s],[.004,.0032,.0031,0,h],[.014,.0036,.0034,-4e-4,h],[.026,.0026,.0025,-.0012,h],[.035,4e-4,4e-4,-.002,h]].map(([g,p,I,w,x])=>[g*d,p*d,I*d,w*d,x]),8);for(let g of[-1,1]){A([[g*.0014,.002,-.0275],[g*.007,.006,-.0385],[g*.012,.0085,-.048]].map(p=>p.map(I=>I*d)),42e-5*d,[.1,.075,.055]),A([[g*.0118,.0084,-.0476],[g*.013,.009,-.05]].map(p=>p.map(I=>I*d)),.0011*d,[.16,.1,.05]);for(let p of[-.016,-.009,-.003])A([[g*.003,-.003,p],[g*.009,-.004,p-.003],[g*.012,-.013,p-.001]].map(I=>I.map(w=>w*d)),4e-4*d,[.08,.06,.045])}for(let g of[-1,1])for(let p of[1,0]){let w=[.34,.72,1],x=p?5e-4:-.0085,b=o(t,[g*.0028*d,.0016,x*d],[0,1,0],[l,g*(1+p),0,i],[0,0,0]),E=w.map(v=>Array.from({length:27},(f,y)=>{let[B,C]=F3(i,p,y/26).map(Q=>Q*v),S=.055*Ka(Zr(1,B)*Ya)+(p?0:.01);return o(t,[g*(.0028*d+B*c),.0016+S*c,x*d-C*c],[-g*.16*Us(Zr(1,B)*Ya),1,0],[l,g*(1+p),v,i],[B,C,y/26])}));for(let v=0;v<26;v++){t.index.push(b,E[0][v],E[0][v+1]);for(let f of[0,1])t.index.push(E[f][v],E[f+1][v],E[f][v+1],E[f][v+1],E[f+1][v],E[f+1][v+1])}}}else if(i===To){let c=[.016,.014,.013],s=[.62,.37,.03],h=[.72,.68,.58];u([[-.018,3e-4,3e-4,-.001,c],[-.0172,.0034,.0032,-.001,c],[-.0135,.0043,.0042,-6e-4,c],[-.0112,.004,.004,0,s],[-.0085,.0068,.0066,8e-4,s],[-.0062,.0077,.0075,.001,c],[-.001,.0076,.0074,8e-4,c],[.0015,.0066,.0064,4e-4,s],[.004,.008,.0076,2e-4,s],[.0058,.0085,.0081,0,c],[.011,.0084,.0079,-8e-4,c],[.0128,.0078,.0074,-.0012,h],[.0168,.0052,.005,-.0024,h],[.019,4e-4,4e-4,-.0032,h]],10);for(let d of[-1,1]){A([[d*.0012,.0016,-.0168],[d*.0036,.0052,-.0205],[d*.0052,.0034,-.0238]],45e-5,c),[-.008,-.004,.001].forEach((g,p)=>A([[d*.0045,-.004,g],[d*.0085,-.0075,g+.001+.002*p],[d*.0075,-.0125,g+.003+.003*p]],p===2?.0013:7e-4,p===2?[.42,.22,.02]:c));for(let g of[0,1])r(l,d,g,g?.0125:.0185,g?.0052:.0068,[d*.0052,.0062,g?-.001:-.004],i,.28)}}else{let c=[.1,.3,.06],s=[.02,.2,.52],h=[.012,.022,.03],d=[.03,.16,.12],g=[[-.033,4e-4,4e-4,0,d],[-.032,.0048,.0036,0,d],[-.0285,.0062,.0046,0,d],[-.025,.005,.004,0,d],[-.0238,.0022,.0022,0,h],[-.0215,.0046,.0048,2e-4,c],[-.014,.0062,.0068,8e-4,c],[-.007,.0052,.0056,4e-4,c],[-.003,.0034,.0034,0,h]];for(let p=0;p<=18;p++){let I=p/18;g.push([I*.078,T3(.0032,.0021,I**.6)*(1+.22*ea(0,I-.8)*5),.0024,-.0016*Ka(I*Ya*.9)-.004*I*I,p%2?s:p%4?[.016,.11,.3]:h])}g.push([.08,3e-4,3e-4,-.004,h]),u(g,8);for(let p of[-1,1]){A([[p*.001,-.004,.078],[p*.0026,-.0042,.0865]],9e-4,h);for(let I of[0,1])r(l,p,I,.064,I?.0185:.015,[p*.003,.0062,I?-.005:-.015],i,I?-.1:.1)}}});function r(i,l,m,u,A,c,s,h){let d=s===To?7:12,g=-1;for(let p=0;p<=d;p++){let I=p/d,w=A*(s===To?Ka(Ya*(.08+.88*I))**.7:Zr(1,.22+3.2*I)**.7*(1-ea(0,(I-.72)/.28)**2.2)**.5*(m?1-.25*I:.78+.22*I)),x=-h*u*I,b=[.38,-.62].map(E=>o(n,[c[0]+l*I*u,c[1]+.04*u*Ka(I*Ya),c[2]+x-E*w],[0,1,0],[i,l*(1+m),I,s],[I*u,E*w,E>0?0:1]));g>=0&&n.index.push(g,g+1,b[0],g+1,b[1],b[0]),g=b[0]}}let a=i=>{let l=new Je;for(let[m,u,A]of[["position",3,i.pos],["normal",3,i.nor],["part",4,i.part],["ink",3,i.ink]])l.setAttribute(m,new Ne(A,u));return l.setIndex(i.index),l.boundingSphere=new eo(new X,1e4),l};return{solid:a(t),clear:a(n)}}var N3=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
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
}`,G3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${zu}
${P3}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),W3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${zu}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function _u({scene:e,phone:t=!1}){let n=t?Tu.light:Tu.full,o=n.length,r=Array.from({length:o},()=>new bt),a=Array.from({length:o},()=>new bt),i={value:0},{solid:l,clear:m}=H3(n),u={flyAt:{value:r},flyHow:{value:a},flyClock:i},A=(g,p,I)=>{let w=new ye(g,new gt({uniforms:u,vertexShader:N3(o),fragmentShader:p,side:ot,fog:!1,...I}));return w.frustumCulled=!1,w.visible=!1,w.matrixAutoUpdate=!1,e.add(w),w},c=A(l,G3,{}),s=A(m,W3,{transparent:!0,depthWrite:!1});c.name="insects",s.name="insect_wings",s.renderOrder=3;let h=g=>n.flatMap((p,I)=>(g==="butterfly"?p<6:p===g)?[I]:[]);function d(g,p,I,w,x,b,E,v,f=1){r[g].set(p,I,w,x),a[g].set(b,E,v,f)}return{mesh:c,wings:s,roll:n,of:h,pose:d,at:r,how:a,clock:i,held:!1,away:g=>{a[g].w=0},show(){c.visible=a.some(g=>g.w>0),s.visible=n.some((g,p)=>g>=To&&a[p].w>0)}}}var O3=e=>Math.min(1,Math.max(0,e));function on(e){let t=O3(e);return t*t*(3-2*t)}function Lu(e,t,n,o,r=.02){let a=n-r;if(!e||a<-.05||a>.055)return n;let i=(t-e.x0)/e.cw-.5,l=(o-e.z0)/e.ch-.5,m=Math.floor(i),u=Math.floor(l),A=e.N;if(m<2||m>=A-3||u<2||u>=A-3)return n;let c=i-m,s=l-u,h=0;for(let g=0,p=m-2+A*(u-2);g<6;g++,p+=A){let I=g===0?1-s:g===1?4-3*s:g===2?6-2*s:g===3?4+2*s:g===4?1+3*s:s,w=e.h;h+=I*((1-c)*w[p]+(4-3*c)*w[p+1]+(6-2*c)*w[p+2]+(4+2*c)*w[p+3]+(1+3*c)*w[p+4]+c*w[p+5])}let d=h/256-n;return n+Math.max(-.011,Math.min(.011,d))*on((.054-a)/.035)*on((a+.05)/.031)*on((.036-Math.abs(d))/.02)}function vc(e,t){let n=Math.sqrt(Math.min((e-10.75)**2+(t-15.08)**2,(e+8.9)**2+(t+18.1)**2)),o=.57*Math.sin(.63*e+.42*t)+.43*Math.sin(1.37*t-.89*e+1.6);return 1-on((n-1.16)/1.81)*(1-.68*on((o-.22)/.69))}function Fu(e,t){let n=on((t-13.55)/1.67),o=10.6-.29*on((t-11.45)/2.75)+.06*n;return Math.abs(e-o)-(.27+.13*n)}function Hu(e,t){return Math.max(11.85-t,t-15.66,Fu(e,t))}function U3(e,t){let n=e<10.45?1.7:4.4,o=on((t-12.2)/.9);return Fu(e,t)+o*(.085*Math.sin(2.7*t+n)+.045*Math.sin(6.1*t+2.3*n))-.4*on((t-14.05)/1.05)}function Nu(e,t){return on((t-11.65)/1.3)*on((15.7-t)/.45)*(1-on(U3(e,t)/.31))}function Pu(e){return .02+.0027*Math.sin(.89*e)+.00125*Math.sin(1.53*e+.52)+55e-5*Math.sin(.49*e+2.2)}var ut={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},pl=`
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
`;var{sin:Oo,cos:Mr,PI:xl,min:q3,max:V3,abs:yl,hypot:Wu,sqrt:Uu}=Math,Ja=2*xl,K3=(e,t,n)=>e+(t-e)*n,xc=[36,52],Tn=.02,wl=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],Y3=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],j3=(e,t)=>{let n=e-ut.centre[0],o=t-ut.centre[1];return yl(n*ut.axis[0]+o*ut.axis[1])<5.5&&yl(o*ut.axis[0]-n*ut.axis[1])<2.4},Ou=[-.72,-.17];function qu(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let r of wl){let a=[];for(let i=0;i<9e3&&a.length<r.pads;i++){let l=n()*Ja,m=r.r*Uu(n()),u=r.at[0]+Mr(l)*m*1.25,A=r.at[1]+Oo(l)*m,c=n()*Ja,s=n(),h=e(u,A);if(h==null||h<Ou[0]||h>Ou[1]||Y3.some(([g,p,I])=>Wu(u-g,A-p)<I)||j3(u,A))continue;let d=.085+.085*s**1.3;a.some(g=>Wu(g[0]-u,g[2]-A)<.98*(g[3]+d))||a.push([u,h,A,d,c,s])}o.push(...a)}return{pads:o}}function Vu(e,{level:t,time:n},o=!1){let r=qu(e).pads,a=[],i=[],l=[],m=[],u=o?16:22,A=(g,p,I)=>(a.push(...g),i.push(p[0],p[1]),l.push(...I),a.length/3-1);for(let[g,,p,I,w,x]of r){let b=x>.82?.02:.004,E=[0,.5,.86,1],v=a.length/3;E.forEach((f,y)=>{for(let B=0;B<=u;B++){let C=w+.2+(Ja-.4)*B/u,S=1+.03*Oo(C*5+x*30)+.02*Oo(C*9),Q=I*f*(y?S:0),k=y?1:0;A([g+Mr(C)*Q*k,Tn+.007+b*f**4*(1+.5*Oo(C*3+x*9))+.0025*f*f*Oo(C*4+x*20),p+Oo(C)*Q*k],[g,p],[x*.9,(C-w)/Ja,f])}});for(let f=0;f<E.length-1;f++)for(let y=0;y<u;y++){let B=v+f*(u+1)+y;f&&m.push(B,B+1,B+u+1),m.push(B+1,B+u+2,B+u+1)}}let c=r.filter((g,p)=>p%4===1&&g[5]<.8);c.forEach(([g,,p,I,w,x],b)=>{let E=w+3,v=g+Mr(E)*I*1.05,f=p+Oo(E)*I*1.05,y=.07+.02*(x*7.3%1),B=b%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([S,Q,k,z,R],T)=>{for(let D=0;D<S;D++){let M=w+(D+T*.37)/S*Ja,F=y*Q,L=K3(1.35,k,B),_=Mr(M),H=Oo(M),P=a.length/3;for(let N=0;N<=3;N++)for(let G=-1;G<=1;G++){let O=N/3,V=z/.024*.3*y*Oo(xl*q3(1,.12+O*.8))**.8*(N===3?.1:1)*G,J=F*Oo(L)*O+F*.22*O*O-F*.16*(1-yl(G))*Oo(xl*O);A([v+_*(F*Mr(L)*O+.006)-H*V,Tn+.012+.004*T+J,f+H*(F*Mr(L)*O+.006)+_*V],[g,p],[R+x*.9,G,O])}for(let N=0;N<3;N++)for(let G=0;G<2;G++){let O=P+N*3+G;m.push(O,O+1,O+3,O+1,O+4,O+3)}}}),B===1)for(let S=0;S<14;S++){let Q=S*2.4,k=.004+.016*Uu(S/14),z=Mr(Q),R=Oo(Q),T=Tn+.03+.014*(1-S/20),D=a.length/3;A([v+z*k*.5-R*.002,Tn+.018,f+R*k*.5+z*.002],[g,p],[3,0,0]),A([v+z*k*.5+R*.002,Tn+.018,f+R*k*.5-z*.002],[g,p],[3,0,0]),A([v+z*k*1.3,T,f+R*k*1.3],[g,p],[3,0,1]),m.push(D,D+1,D+2)}});let s=new Je;s.setAttribute("position",new Ne(a,3)),s.setAttribute("floats",new Ne(i,2)),s.setAttribute("made",new Ne(l,3)),s.setIndex(m),s.computeVertexNormals();{let g=s.attributes.normal;for(let p=0;p<g.count;p++)g.getY(p)<0&&g.setXYZ(p,-g.getX(p),-g.getY(p),-g.getZ(p))}let h=new pt({side:ot});h.name="water_lilies",h.customProgramCacheKey=()=>"water-lilies",h.onBeforeCompile=g=>{Object.assign(g.uniforms,{lilyLevel:t,lilyTime:n}),g.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+g.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${Tn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(Tn-.05).toFixed(3)}, floats.y), smoothstep(${xc[0].toFixed(1)}, ${xc[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),g.fragmentShader=`varying vec3 vLily;
`+g.fragmentShader.replace("#include <color_fragment>",J3)};let d=new ye(s,h);return d.name="water_lilies",d.userData.pads=r.length,d.userData.flowers=c.length,s.computeBoundingSphere(),d}var vl={toward:[-.866,-.5],run:1.02};function Ku(e,{level:t},n=!1){let o=n?9:14,r=[],a=[],i=[];for(let[A,,c,s,h]of qu(e).pads){let d=V3(.03,Tn-e(A,c)),g=d*vl.run;for(let[p,I,w,x,b,E]of[[-.012,-.008,1.02,1.2,0,.34],[vl.toward[0]*g,vl.toward[1]*g,.84,1.1+.35*d,d/1.33,.52*Math.exp(-d*.9)]]){let v=r.length/3,f=A+p,y=c+I,B=(C,S,Q)=>{r.push(f+Mr(S)*s*C,Tn+.0035,y+Oo(S)*s*C),a.push(b,Q)};B(0,0,E);for(let[C,S]of[[w*.82,E],[w*x,0]])for(let Q=0;Q<o;Q++)B(C,h+Q/o*Ja,S);for(let C=0;C<o;C++){let S=v+1+C,Q=v+1+(C+1)%o;i.push(v,Q,S,S,Q,S+o,Q,Q+o,S+o)}}}let l=new Je;l.setAttribute("position",new Ne(r,3)),l.setAttribute("shade",new Ne(a,2)),l.setIndex(i),l.computeBoundingSphere();let m=new gt({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:ot,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${Tn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(xc[0]*.7).toFixed(1)}, ${xc[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),u=new ye(l,m);return u.name="lily_shade",u.renderOrder=2,u}var J3=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var Dn=.02,El=new X(14,0,0),Xa={c:new X(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function Yu(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var $a=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function yc(e,t={},{side:n=ot,blending:o=yA}={}){return new gt({uniforms:{uColor:{value:new st},uColor2:{value:new st},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function ju(e,t=null){let n=[],o=[],r=[],a=[];e.forEach((l,m)=>{let u=n.length/3,A=t&&new st(t[m]);for(let c of l.index.array)a.push(c+u);if(n.push(...l.attributes.position.array),o.push(...l.attributes.normal.array),A)for(let c=0;c<l.attributes.position.count;c++)r.push(A.r,A.g,A.b)});let i=new Je;for(let[l,m]of[["position",n],["normal",o],...t?[["color",r]]:[]])i.setAttribute(l,new Ne(m,3));return i.setIndex(a),i}function Ju({scene:e,camera:t,groundY:n,still:o=!1,lightTier:r=!1,wind:a=null,seed:i=Math.random()*1e9|0}){let l=Yu(i),m=(Y,K)=>Y+(K-Y)*l(),u=0,A=new X,c=new X;function s(Y,K,re=.7){t.getWorldDirection(A),A.y=0,A.lengthSq()<1e-6&&A.set(0,0,-1),A.normalize();let he=Math.atan2(A.x,A.z)+(l()-.5)*re,ge=m(Y,K);return new X(t.position.x+Math.sin(he)*ge,0,t.position.z+Math.cos(he)*ge)}let h=_u({scene:e,phone:r}),d=h.of("butterfly").map(Y=>({id:Y,ph:l()*10,pos:new X,vel:new X,goal:null,rest:0,h:.85,yaw:l()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),g=[],p={x0:-14,x1:38,z0:-20,z1:18},I=()=>!1;function w(Y,K,re){for(let he=0;he<30;he++){let ge=Y?new X(Y.x+m(-re,re),0,Y.z+m(-re,re)):new X(m(p.x0,p.x1),0,m(p.z0,p.z1));if(!(Y&&Math.hypot(ge.x-Y.x,ge.z-Y.z)<K)&&n(ge.x,ge.z)>.25&&!I(ge.x,ge.z))return ge}return null}let x=!1,b=!1,E=m(15,35);function v(Y){let K=d[0],re=Y?new X(Y.x,0,Y.z):w(s(5,8,.3),0,1.5);return re?(K.pos.set(re.x,n(re.x,re.z)+K.h,re.z),K.goal=w(re,1,3),b=!0,!0):!1}let f=(Y,K)=>(Y[0]-K[0])**2+(Y[1]-K[1])**2+(Y[2]-K[2])**2;function y(Y,K){let re=g.filter(he=>he[3]>1&&!d.some(ge=>ge!==Y&&ge.perch&&f(ge.perch,he)<.06));return re.length?(Y.perch=K||re[Math.floor(l()*re.length)],Y.sat=0,Y.stay=m(9,26),!0):!1}function B(Y,K,re,he){let ge=Y.perch,De=c.set(ge[0]-Y.pos.x,0,ge[2]-Y.pos.z),Ye=De.length(),lt=ge[1]+.012;if(Y.sat){Y.sat+=K,Y.pos.lerp(c.set(ge[0],lt,ge[2]),Math.min(1,K*5));let Mt=.16+1.3*$a(-.1,.75,Math.sin(re*.55)+.35*Math.sin(re*1.9));Y.open+=(Mt-Y.open)*Math.min(1,K*3.2),(Y.sat>Y.stay||t.position.distanceToSquared(Y.pos)<.12)&&(Y.perch=null,Y.rest=0,Y.goal=w(Y.pos,2,6)||w()||Y.goal,Y.vel.set(0,0,.6))}else{let Mt=Math.min(1.1,.25+Ye*.9),Ro=Math.atan2(De.z,De.x)+Math.min(1,Ye)*(.8*Math.sin(re*.9)+.5*Math.sin(re*2.3));Y.vel.lerp(c.set(Math.cos(Ro)*Mt,0,Math.sin(Ro)*Mt),Math.min(1,K*4)),Ye<.25?(Y.pos.x+=(ge[0]-Y.pos.x)*Math.min(1,K*3.5),Y.pos.z+=(ge[2]-Y.pos.z)*Math.min(1,K*3.5)):Y.pos.addScaledVector(Y.vel,K);let Tt=lt+Math.min(.7,Ye*.6)+.06*Math.sin(re*3.1)*Math.min(1,Ye);Y.pos.y+=(Tt-Y.pos.y)*Math.min(1,K*3),Y.vel.lengthSq()>1e-4&&Ye>.12&&(Y.yaw=Math.atan2(-Y.vel.x,-Y.vel.z)),Y.open=.22+1.02*(.5+.5*Math.sin(re*24)),Ye<.02&&Math.abs(lt-Y.pos.y)<.02&&(Y.sat=.001)}h.pose(Y.id,Y.pos.x,Y.pos.y,Y.pos.z,Y.yaw,.03*Math.sin(re*1.3),Y.sat?.22:.1,Y.open,he)}let C=h.of(To).map(Y=>({id:Y,from:null,to:null,t0:0,fly:1,hold:1,ph:l()*9,yaw:0}));function S(Y){let K=Y.to||g[Math.floor(l()*g.length)],re=null;for(let he=0;he<14;he++){let ge=g[Math.floor(l()*g.length)],De=f(ge,K);De>.004&&!C.some(Ye=>Ye.to===ge)&&(!re||De<f(re,K)&&l()<.85)&&(re=ge)}Y.from=K,Y.to=re||K,Y.t0=u,Y.fly=.7+Math.sqrt(f(Y.from,Y.to))/.85,Y.hold=m(1.2,5)}function Q(){if(!g.length||o&&!k){C.forEach(Y=>h.away(Y.id));return}for(let Y of C){(!Y.to||u-Y.t0>Y.fly+Y.hold)&&S(Y);let K=Math.min(1,(u-Y.t0)/Y.fly),re=$a(0,1,K),he=Math.sin(K*Math.PI),ge=u*1.7+Y.ph,De=[0,1,2].map(Mt=>Y.to[Mt]-Y.from[Mt]),Ye=K>=1,lt=Ye?.9*Math.sin(ge*.8):0;if(K<.85&&De[0]*De[0]+De[2]*De[2]>1e-4){let Mt=Math.atan2(-De[0],-De[2]);Y.yaw+=Math.atan2(Math.sin(Mt-Y.yaw),Math.cos(Mt-Y.yaw))*.12}h.pose(Y.id,Y.from[0]+De[0]*re+.05*he*Math.sin(ge*3.1),Y.from[1]+De[1]*re+.012+he*(.07+.05*Math.sin(ge*2.3)),Y.from[2]+De[2]*re+.05*he*Math.cos(ge*2.7),Y.yaw+lt,.1*he*Math.sin(ge*3.1),Ye?.35+.08*Math.sin(ge*4):-.12,Ye?0:1)}}let k=!1;function z(Y){if(x||(x=!0,d.forEach(K=>{let re=w();re&&(K.pos.set(re.x,n(re.x,re.z)+.85,re.z),K.goal=w(re,2,8))})),o&&!b){d.forEach(K=>h.away(K.id));return}if(!o&&u>=E){let K=d[Math.floor(l()*d.length)],re=w(s(4,9,.5),0,1.5);re&&(K.goal=re),E=u+m(30,70)}d.forEach((K,re)=>{if(!K.goal)return;let he=u+K.ph,ge=!o||K===d[0]||K.stay>1e5?1:0;if(K.perch){B(K,Y,he,ge);return}let De=c.set(K.goal.x-K.pos.x,0,K.goal.z-K.pos.z),Ye=De.length();if(Ye<.6&&(K.rest+=Y,K.rest>m(.5,3))){if(g.length&&l()<.3&&y(K))return;K.goal=l()<.75?w(K.pos,2,7)||K.goal:w()||K.goal,K.rest=0}let lt=Math.atan2(De.z,De.x)+1.1*Math.sin(he*.9)+.6*Math.sin(he*2.3+re),Mt=(Ye<.6?.35:1.1)*(.75+.35*Math.sin(he*3.1));if(K.vel.lerp(new X(Math.cos(lt)*Mt,0,Math.sin(lt)*Mt),Math.min(1,Y*3)),I(K.pos.x,K.pos.z)){let Yt=w();Yt&&(K.pos.set(Yt.x,n(Yt.x,Yt.z)+K.h,Yt.z),K.goal=w(Yt,2,8)||Yt)}else I(K.pos.x+K.vel.x*Y,K.pos.z+K.vel.z*Y)?(K.vel.multiplyScalar(-.6),K.goal=w(K.pos,2,7)||w()||K.goal):K.pos.addScaledVector(K.vel,Y);I(K.goal.x,K.goal.z)&&(K.goal=w(K.pos,2,7)||w()||K.goal);let Ro=Math.sin(he*24)*(Math.sin(he*.7+re)>-.55?1:.12),Tt=n(K.pos.x,K.pos.z);!(Tt>.1)&&K.goal&&(K.goal=w(K.pos,0,4)||w()),K.pos.y+=(Math.max(Tt,.02)+K.h+.3*Math.sin(he*.8+re)+.08*Ro-K.pos.y)*Math.min(1,Y*4),K.vel.lengthSq()>1e-6&&(K.yaw=Math.atan2(-K.vel.x,-K.vel.z)),K.open=.22+1.02*(.5+.5*Ro),h.pose(K.id,K.pos.x,K.pos.y,K.pos.z,K.yaw,.15*Math.sin(he*1.7),.12,K.open,ge)})}let R=h.of(ja).map(Y=>({id:Y,pos:new X,yaw:0,from:new X,to:new X,t0:0,hold:0})),T=null,D=m(8,18);function M(){t.getWorldDirection(A);let Y=wl.filter(({at:[K,re]})=>{let he=K-t.position.x,ge=re-t.position.z,De=Math.hypot(he,ge);return De>2&&De<24&&(he*A.x+ge*A.z)/De>.3});if(Y.length){let{at:[K,re]}=Y[Math.floor(l()*Y.length)];return new X(K,Dn,re)}for(let K=0;K<24;K++){let re=s(3,16,1.1),he=n(re.x,re.z);if(he>-.25&&he<.18)return re.y=Math.max(he,Dn),re}return null}function F(Y){let K=Y||M();if(!K)return!1;let re=l()<.6?1:2;return T={t0:u,dur:m(26,48),c:K,n:re},R.forEach((he,ge)=>{he.from.set(K.x+m(-1,1),K.y+m(.9,1.4),K.z+m(-1,1)),he.to.copy(he.from),he.t0=u,he.hold=m(.6,2),he.pos.copy(he.from),ge>=re&&h.away(he.id)}),!0}function L(){if(!T){!o&&u>=D&&!F()&&(D=u+10);return}let Y=u-T.t0;if(Y>T.dur){T=null,R.forEach(K=>h.away(K.id)),D=u+m(14,40);return}R.forEach((K,re)=>{if(re>=T.n)return;let he=(u-K.t0)/.45;if(he>=1&&u-K.t0>.45+K.hold){K.from.copy(K.pos);let lt=T.c;K.to.set(lt.x+m(-2.2,2.2),0,lt.z+m(-2.2,2.2)),K.to.y=Math.max(n(K.to.x,K.to.z),Dn)+m(.85,1.5),Y>T.dur-2&&(K.to.y+=6),K.t0=u,K.hold=m(.5,2.2)}let ge=$a(0,1,Math.min(1,he));K.pos.lerpVectors(K.from,K.to,ge),K.pos.y+=.02*Math.sin(u*7+re);let De=K.to.clone().sub(K.from);if(De.lengthSq()>1e-6){let lt=Math.atan2(-De.x,-De.z);K.yaw+=Math.atan2(Math.sin(lt-K.yaw),Math.cos(lt-K.yaw))*.2}let Ye=he>0&&he<1?Math.sin(he*Math.PI):0;h.pose(K.id,K.pos.x,K.pos.y,K.pos.z,K.yaw,.12*Math.sin(u*2.1+re)*(1-Ye),-.3*Ye,1,Math.max(0,Math.min(1,Y/.8,(T.dur-Y)/.8)))})}let _=mu({scene:e,camera:t,rand:l}),H=m(4,7),P=new uo,N=new je,G=new X(10,Dn+.4,0),O=(Y,K)=>{let re=n(Y,K);return re===0||re<-.2},V=[0,1,2,3,4,5,6,7].map(Y=>[7*Math.cos(Y*Math.PI/4),7*Math.sin(Y*Math.PI/4)]),J=[10.75,15.08],U=Y=>O(Y.x,Y.z)&&Math.hypot(Y.x-J[0],Y.z-J[1])>20&&V.every(([K,re])=>n(Y.x+K,Y.z+re)<.05),W=Y=>[0,1,2,3,4,5,6,7].some(K=>{let re=K*Math.PI/4;return[11,16,21].some(he=>n(Y.x+Math.cos(re)*he,Y.z+Math.sin(re)*he)>.05)});function q(){for(let Y=0;Y<80;Y++){let K=new X(m(-40,62),Dn+.4,m(-38,48)),re=K.distanceTo(t.position);if(P.containsPoint(K)&&re>8&&re<G.distanceTo(t.position)+4&&U(K)&&W(K))return K}for(let Y=0;Y<24;Y++){let K=s(12,40,.8);if(U(K))return K}return null}function ee(Y){t.updateMatrixWorld(),N.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),P.setFromProjectionMatrix(N);let K=Y||q();if(!K)return!1;let re=l()<.35?1:l()<.55?2:3,he=[K];for(let ge=1;ge<re;ge++)he.push(l()<.45?he[ge-1]:q()||he[ge-1]);return _.school(he)}let oe=!1;function ae(Y){if(oe=Y,Y)for(let K of[..._.fishes,...Object.values(_.parts).flat().map(re=>re.mesh)])K&&(K.visible=!1)}function te(Y){oe||(_.update(Y),!_.active&&!o&&u>=H&&(H=u+(ee()?m(12,22):2)))}let $=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,Z=Array.from({length:5},()=>{let Y=yc($),K=new ye(new No(.13,.21),Y);return K.visible=!1,e.add(K),{l:K,m:Y,st:null}}),ie=m(4,10);function Ae(Y){let K=Z.find(De=>!De.st);if(!K)return;let re=m(0,Math.PI*2),he=Xa.r*Math.sqrt(l()),ge=Y||new X(Xa.c.x+Math.cos(re)*he,m(Xa.y0,Xa.y1),Xa.c.z+Math.sin(re)*he);K.st={t0:u,p0:ge.clone(),fall:m(.55,.85),sway:m(.25,.5),per:m(1.3,2.2),ph:m(0,6),spin:m(2,5),drift:new Ce(m(.15,.45),m(-.15,.15)),landed:-1},K.m.uniforms.uColor.value.set(l()<.6?"#7d9a3c":l()<.5?"#b7a640":"#a7863a"),K.l.visible=!0,K.l.position.copy(ge)}function ne(){!o&&u>=ie&&(t.position.distanceTo(Xa.c)<70&&Ae(),ie=u+m(6,16)),Z.forEach(Y=>{let K=Y.st;if(!K)return;let re=u-K.t0;if(K.landed<0){let he=K.p0.y-K.fall*re,ge=K.p0.x+K.drift.x*re+K.sway*Math.sin(re*6.283/K.per+K.ph),De=K.p0.z+K.drift.y*re+K.sway*.6*Math.cos(re*6.283/K.per+K.ph),Ye=n(ge,De)+.03;Y.l.position.set(ge,Math.max(he,Ye),De),Y.l.rotation.set(re*K.spin,re*K.spin*.7+K.ph,.9*Math.sin(re*6.283/K.per+K.ph)),he<=Ye&&(K.landed=u,Y.l.rotation.set(-Math.PI/2+m(-.3,.3),0,m(0,6)))}else{let he=(u-K.landed)/6;Y.m.uniforms.uAlpha.value=1-$a(.5,1,he),he>1&&(Y.st=null,Y.l.visible=!1,Y.m.uniforms.uAlpha.value=1)}})}let ue=1.45;function fe(){let Y=[],K=[],re=[],he=[],ge=[],De=tt=>new st(tt),Ye=De("#f3f4f2"),lt=De("#a4adb5"),Mt=De("#e9bd3c"),Ro=De("#1c1c1c");function Tt(tt,Nt,ko,Xt){return Y.push(tt[0],tt[1],tt[2]),K.push(Nt.r,Nt.g,Nt.b),re.push(ko),he.push(Xt[0],Xt[1],Xt[2]),Y.length/3-1}function Ao(tt,Nt,ko,Xt,jt,Er,Sn=12,Wr=10,G0=0){let yg=Y.length/3;for(let Or=0;Or<=Wr;Or++){let Ba=Or/Wr*Math.PI,qn=Math.cos(Ba),Ia=Math.sin(Ba);for(let W0=0;W0<=Sn;W0++){let mA=W0/Sn*Math.PI*2,O0=Ia*Math.cos(mA),U0=Ia*Math.sin(mA),wg=typeof Er=="function"?Er(O0,U0,qn):Er,pA=1-G0*Math.max(0,-qn);Tt([O0*Xt*pA,Nt+U0*jt*pA,tt+qn*ko],wg,-9,[O0/Xt,U0/jt,qn/ko].map((Eg,Ky,bg)=>Eg/Math.hypot(...bg)))}}for(let Or=0;Or<Wr;Or++)for(let Ba=0;Ba<Sn;Ba++){let qn=yg+Or*(Sn+1)+Ba,Ia=qn+Sn+1;ge.push(qn,Ia,qn+1,qn+1,Ia,Ia+1)}}Ao(0,0,.26,.062,.06,(tt,Nt)=>Nt>.35&&Math.abs(tt)<.85?lt:Ye,12,10,.45),Ao(.265,.04,.06,.042,.045,(tt,Nt,ko)=>ko>.2&&Nt>.25&&Math.abs(tt)>.55&&Math.abs(tt)<.85?Ro:Ye,8,6),Ao(.345,.03,.05,.012,.016,Mt,6,5);{let tt=Y.length/3,Nt=[0,1,0];Tt([0,.012,-.18],Ye,-9,Nt),Tt([-.065,.006,-.33],Ye,-9,Nt),Tt([.065,.006,-.33],Ye,-9,Nt),Tt([0,.006,-.315],Ye,-9,Nt),ge.push(tt,tt+1,tt+3,tt,tt+3,tt+2)}let Yt=ue/2,Jo=.36,P0=tt=>tt<Jo?.06+.04*tt/Jo:.1-.62*(tt-Jo),xg=tt=>tt<Jo?-.12+.005*tt/Jo:-.115-.3*(tt-Jo);for(let tt of[1,-1]){let Nt=Y.length/3,ko=14;for(let Xt=0;Xt<=ko;Xt++){let jt=.05+(Yt-.05)*Xt/ko,Er=P0(jt),Sn=xg(jt),Wr=Math.max(0,(jt-(Yt-.16))/.16),G0=Sn+(Er-Sn)*Math.pow(Wr,1.5)*.92;Tt([tt*jt,.03,Er],Ye,tt*jt,[0,1,0]),Tt([tt*jt,.03,G0],Ye,tt*jt,[0,1,0])}for(let Xt=0;Xt<ko;Xt++){let jt=Nt+2*Xt;ge.push(jt,jt+1,jt+2,jt+1,jt+3,jt+2)}}for(let tt=0;tt<ge.length;tt+=3){let[Nt,ko,Xt]=[ge[tt],ge[tt+1],ge[tt+2]];if(re[Nt]===-9)continue;let jt=Y[ko*3]-Y[Nt*3],Er=Y[ko*3+2]-Y[Nt*3+2],Sn=Y[Xt*3]-Y[Nt*3],Wr=Y[Xt*3+2]-Y[Nt*3+2];Er*Sn-jt*Wr<0&&(ge[tt+1]=Xt,ge[tt+2]=ko)}let Gr=new Je;return Gr.setAttribute("position",new Ne(Y,3)),Gr.setAttribute("color",new Ne(K,3)),Gr.setAttribute("span",new Ne(re,1)),Gr.setAttribute("normal",new Ne(he,3)),Gr.setIndex(ge),Gr.boundingSphere=new eo(new X,1),Gr}let Se=`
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
        vWing = 1.; vSpan = s / ${(ue/2).toFixed(3)};
        float zl = s < WRIST ? 0.06 + 0.04 * s / WRIST : 0.10 - 0.62 * (s - WRIST);
        float zt = s < WRIST ? -0.12 + 0.005 * s / WRIST : -0.115 - 0.30 * (s - WRIST);
        vChord = clamp((zl - p.z) / max(zl - zt, 0.01), 0., 1.);
      }
      vN = normalize(mat3(modelMatrix) * n);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }`,Ie=`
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
    }`,xe=fe(),Re=5,Me=new gt({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new X(.84,.24,.485).normalize()}},vertexShader:Se,fragmentShader:Ie,side:ot,fog:!1}),se=new Pt;se.visible=!1,e.add(se);let ce=Array.from({length:Re},()=>{let Y=Me.clone(),K=new ye(xe,Y);return K.frustumCulled=!1,se.add(K),{g:K,m:Y,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:l()*6.28}}),ve=null,ke=m(6,12),ze=new X,Pe=new X,we=new X,qe=new X,Be=new X,_e=new X,j=new je,pe=new X(0,1,0),be=new Zt,Ge=new X(0,0,1);function Qe(){t.getWorldDirection(A),A.y=0,A.lengthSq()<1e-6&&A.set(0,0,-1),A.normalize();let Y=El.clone().sub(t.position).setY(0);Y.lengthSq()<1&&Y.copy(A),Y.normalize();let K=new X(-Y.z,0,Y.x),re=El.clone().addScaledVector(Y,m(80,110)).addScaledVector(K,m(-5,15)).setY(0),he=l()<.35,ge=El.clone().addScaledVector(K,he?m(2,16):m(24,34)).addScaledVector(Y,m(-8,8)).setY(0),De=2+Math.floor(l()*(Re-2)),Ye=re.distanceTo(ge),lt=K.clone().multiplyScalar(.12).addScaledVector(Y,-1).normalize(),Mt=m(3.4,4.4),Ro=m(5,9);ve={t0:u,n:De,from:re,mid:ge,L1:Ye,on:lt,speed:Mt,hold:Ro,h0:m(12,16),h1:m(9,13),dur:Ro+3+(Ye+60)/Mt},ce.forEach((Tt,Ao)=>{Tt.g.visible=Ao<De,Tt.r=m(5,10),Tt.w=(l()<.75?1:-1)*m(6.5,8.5)/Tt.r,Tt.ph=m(0,6.28),Tt.y=m(-2,2),Tt.bout=u+m(0,6),Tt.boutLen=m(1.6,3.2),Tt.off=[m(-6,6),m(-6,6)]}),se.visible=!0}function At(Y,K,re){let he=K-ve.hold,ge=.3*K+(he<=0?0:he<6?ve.speed*he*he/12:ve.speed*(he-3)),De=ge<ve.L1?ve.from.clone().lerp(ve.mid,ge/ve.L1):ve.mid.clone().addScaledVector(ve.on,ge-ve.L1),Ye=Math.min(1,ge/ve.L1),lt=ve.h0+(ve.h1-ve.h0)*Ye*Ye*(3-2*Ye),Mt=Y.ph+Y.w*K;return re.set(De.x+Y.off[0]+Y.r*Math.cos(Mt),lt+Y.y+.8*Math.sin(K*.4+Y.ph),De.z+Y.off[1]+Y.r*Math.sin(Mt))}function at(){if(!ve)if(!o&&u>=ke)Qe();else return;let Y=u-ve.t0;if(Y>ve.dur){ve=null,se.visible=!1,ke=u+m(25,50);return}for(let K=0;K<ve.n;K++){let re=ce[K];At(re,Y,re.g.position),At(re,Y-.1,ze),At(re,Y+.1,Pe),_e.subVectors(Pe,ze).multiplyScalar(5),we.copy(Pe).add(ze).addScaledVector(re.g.position,-2).multiplyScalar(100),j.lookAt(_e,Be,pe),re.g.quaternion.setFromRotationMatrix(j),qe.setFromMatrixColumn(j,0),re.g.quaternion.multiply(be.setFromAxisAngle(Ge,-Math.atan2(we.dot(qe),9.8))),re.g.scale.setScalar(Math.min(1.5,Math.max(1,re.g.position.distanceTo(t.position)/90))),u>re.bout+re.boutLen&&(re.bout=u+m(3,9),re.boutLen=m(1.4,3));let he=$a(re.bout,re.bout+.3,u)*(1-$a(re.bout+re.boutLen-.3,re.bout+re.boutLen,u)),ge=(u-re.bout)*2.6*6.283+re.flapPh,De=Math.sin(ge);re.m.uniforms.uArm.value=.13+.03*Math.sin(u*.7+K)+he*.48*De,re.m.uniforms.uHand.value=-.22+he*(.3*Math.sin(ge-.7)-.05)}}let et=new Pt,Rt=new gt({uniforms:{uSun:{value:new X(.84,.24,.48).normalize()}},vertexShader:"varying vec3 vN, vV; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 uSun; varying vec3 vN, vV;
      void main(){ vec3 n = normalize(vN); float f = pow(1. - abs(dot(n, vV)), 2.);
        float spec = pow(max(dot(reflect(-uSun, n), vV), 0.), 40.);
        vec3 c = mix(vec3(.18, .36, .26), vec3(.55, .78, .62), f) + vec3(1., .97, .9) * spec * 1.4;
        gl_FragColor = vec4(c, .55 + .4 * f + spec);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1}),rt=(Y,K,re,he,ge,De=!1)=>new $o(Y,K,re,he,1,De).translate(0,ge,0),Lt=ju([rt(.038,.04,.17,14,0),rt(.016,.038,.045,14,.1075,!0),rt(.015,.016,.05,12,.155,!0)]),Ot=ju([rt(.018,.018,.12,10,0),rt(.0195,.0195,.008,10,0),rt(.0135,.0125,.03,10,.185)],["#e8dcc0","#a8423a","#9a7350"]),Ut=new Pt;Ut.add(new ye(Ot,new pt({vertexColors:!0})),new ye(Lt,Rt)),Ut.rotation.z=Math.PI/2-.12,et.add(Ut);let Ze=yc(`
    vec2 q = abs(p - .5) * 2.;
    float s = max(1. - smoothstep(.0, .08, q.y) * 1. - q.x, 0.) + max(1. - smoothstep(.0, .08, q.x) - q.y, 0.);
    o.a = clamp(s + (1. - smoothstep(.0, .35, length(q))) * .8, 0., 1.);
    o.rgb = vec3(1., .98, .9);`,{},{blending:wA}),Ke=new ye(new No(.4,.4),Ze);Ke.visible=!1,et.scale.setScalar(2.6),e.add(et,Ke),et.visible=!1;let kt=0,mt=`
    vec2 q = (p - .5) * 2.; float r = length(q * vec2(1., 2.6));
    float body = 1. - smoothstep(.30, .46, r);
    o.a = body * .34 * uAlpha; o.rgb = vec3(.10, .20, .17);`,co=`
    vec2 q = (p - .5) * 2.; float r = length(q), an = atan(q.y, q.x);
    float rr = r + .006 * sin(an * 3. + uColor2.r * 30.) + .004 * sin(an * 5. - uColor2.r * 11.);
    float crest = exp(-pow((rr - .80) / .03, 2.)), trough = exp(-pow((rr - .73) / .04, 2.));
    o.a = (crest * .15 + trough * .12) * uAlpha * (1. - smoothstep(.92, 1., r));
    o.rgb = mix(vec3(.24, .31, .35), vec3(.86, .90, .92), crest / max(crest + trough, .001));`,Ht=[0,1].map(()=>{let Y=yc(co);Y.uniforms.uColor2.value.setRGB(l(),0,0);let K=new ye(new No(1,1).rotateX(-Math.PI/2),Y);return K.visible=!1,e.add(K),{r:K,m:Y}}),lo=yc(mt),it=new ye(new No(2.2,2.2).rotateX(-Math.PI/2),lo);it.visible=!1,e.add(it);for(let Y of[...Ut.children,it,h.mesh,h.wings])Y.userData.soon=!0;let ct=null,vo=0,qt=m(5,10),fo=[-1e9,-1e9],wr=[new Ce,new Ce];function cn(Y){ct=Y,_.setRipples(Y)}let In=new X(35,Dn,23);function wa(Y){if(o||(kt+=Y),o&&!et.userData.shown){et.visible=!1,Ke.visible=!1,it.visible=!1,Ht.forEach(Ao=>{Ao.r.visible=!1});return}let K=kt*.004,re=In.x+2*Math.sin(K*6.283)+.6*Math.sin(K*17.1),he=In.z+1.2*Math.sin(K*12.566+.7)+.4*Math.cos(K*23.3),ge=2*6.283*Math.cos(K*6.283),De=1.2*12.566*Math.cos(K*12.566+.7);et.visible=!0;let Ye=2*Math.PI/5.2,lt=2*Math.PI/2.3,Mt=2*Math.PI/3.7;if(et.position.set(re,Dn+.005+.01*Math.sin(u*Ye)+.003*Math.sin(u*lt+1),he),et.rotation.set(.012*Math.sin(u*Ye+1.4),Math.atan2(-De,ge)+.6*Math.sin(u*.05),.03*Math.sin(u*Mt+.5)),it.visible=!0,it.position.set(re,Dn+.006,he),it.rotation.y=et.rotation.y,lo.uniforms.uAlpha.value=1,u>=qt&&(vo=1-vo,fo[vo]=u,qt=u+m(7,14),wr[vo].set(re,he),ct&&ct[4+vo].set(re,he,.5,.25)),ct)for(let Ao of[0,1]){let Yt=u-fo[Ao];Yt>4?ct[4+Ao].w=0:ct[4+Ao].z=.5+Yt}for(let Ao of[0,1]){let Yt=u-fo[Ao],Jo=Ht[Ao];if(Jo.r.visible=Yt>=0&&Yt<4,Jo.r.visible){let P0=.45+.42*Yt;Jo.r.position.set(wr[Ao].x,Dn+.005,wr[Ao].y),Jo.r.scale.setScalar(P0/.8*2),Jo.m.uniforms.uAlpha.value=.6*Math.min(1,Yt*3)*(1-Yt/4)}}let Ro=Math.max(0,Math.sin(u*.9))**24,Tt=t.position.distanceTo(et.position);Ke.visible=Ro>.02&&Tt<160,Ke.visible&&(Ke.position.copy(et.position).y+=.13,Ke.quaternion.copy(t.quaternion),Ke.scale.setScalar((.6+.4*Ro)*Math.max(1,Tt/25)),Ze.uniforms.uAlpha.value=Ro)}let Cn=null,Ea=!1;function ba(){let Y=t.position,K=(!o||Ea)&&!oe&&Y.x>6&&Y.x<39&&Y.y<9&&Math.abs(Y.z)<18;if(!Cn&&K){let re=Yu(361),he=[];for(let De=0;De<(r?44:92);De++){let Ye=12+17*re(),lt=15*re()-8,Mt=n(Ye,lt);Mt>.2&&he.push(Ye,Mt+.33,lt)}if(!he.length)return;let ge=new Je;ge.setAttribute("position",new Ne(he,3)),ge.computeBoundingSphere(),ge.boundingSphere.radius+=2.5,Cn=new XA(ge,new gt({uniforms:{seconds:{value:u}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),Cn.name="meadow_seeds",e.add(Cn)}Cn&&(Cn.visible=K,Cn.material.uniforms.seconds.value=u)}let Rs=Ru(e),Pr=new Ce,ks=m(9,16);function Ts(Y){let K=a?.();K&&Math.hypot(K.x,K.y)>.001?Pr.set(K.x,K.y).normalize():Pr.set(.8,.6);for(let re=0;re<8;re++){let he=Qu(Y??s(3.5,6.5,.7),Pr,n,I,Dn);if(he)return Rs.start(u,he,Pr,m(0,6)),!0;if(Y)break}return!1}function Li(){if(!o&&u>=ks){let Y=t.position,K=!I(Y.x,Y.z)&&Y.y<n(Y.x,Y.z)+7;ks=u+(K&&Ts()?m(32,70):m(4,9))}Rs.update(u)}function Ds(Y){h.held||(h.clock.value=u%512,z(Y),Q(),L(),h.show())}function Fi(Y){o||(u+=Y),ba(),Ds(Y),te(o?0:Y),ne(),Li(),at(),wa(Y)}function Hi(Y,K){Y==="seeds"?(Ea=!0,ba()):Y==="butterflies"?v(K&&new X(...K)):Y==="bees"?k=!0:Y==="settle"?d.forEach((re,he)=>{let ge=g.filter(De=>De[3]>1)[he*9+3];ge&&(b=!0,re.goal=new X(...ge),re.pos.set(ge[0],ge[1]+.012,ge[2]),re.yaw=he*2.1,y(re,ge),re.sat=.001,re.stay=1e6,re.pos.y=ge[1])}):Y==="dragonflies"?F(K&&new X(...K)):Y==="fish"?ee(K&&new X(...K)):Y==="leaf"?Ae(K&&new X(...K)):Y==="petals"?Ts(K&&new X(...K)):Y==="flock"?Qe():Y==="bottle"&&(et.userData.shown=!0,K&&(kt=K[0]*250))}function Ni(Y){u+=Y,ba(),Ds(Y),te(Y),ne(),Li(),at(),wa(0)}return{update:Fi,show:Hi,step:Ni,setRipples:cn,setQuiet:ae,setKeepOut(Y){I=Y},setPerches(Y){g=Y},insects:h,get t(){return u},leap:_,parts:{flies:d,darters:R,bees:C,fish:_.fish,leaves:Z,flock:se,bottle:et},get bottleAt(){return et.position.toArray().map(Y=>+Y.toFixed(2))}}}var dn={at:[-3.785,10.4,-1.965],puffs:44,rise:4.3,drift:7.5,near:44,far:72,life:17},ta=e=>e.toFixed(3),X3=`attribute vec2 how; uniform vec3 uFlow; uniform float uClock; varying vec2 vAt, vSun; varying vec3 vOwn;
void main() {
  float turn = uClock / ${ta(dn.life)} + how.x, p = fract(turn), born = floor(turn) * 7.31 + how.y * 13.7, s = (exp(2.1 * p) - 1.) / ${ta(Math.exp(2.1)-1)}, a = uClock - p * ${ta(dn.life)};

  vec2 way = uFlow.xy, across = vec2(-way.y, way.x);
  float up = ${ta(dn.rise)} * (1. - exp(-2.1 * s)) / ${ta(1-Math.exp(-2.1))} * mix(1.25, 1., min(uFlow.z, 1.4)), off = ${ta(dn.drift)} * uFlow.z * pow(s, 1.55), sway = s * (.62 * sin(a * .61) + .28 * sin(a * 1.13 + 1.7)), r = mix(.17, 1.02, pow(s, .74));
  vec3 c = vec3(${dn.at.map(ta).join(", ")}) + vec3(way.x, 0., way.y) * (off + .30 * sway) + vec3(across.x, 0., across.y) * sway + vec3(0., up + .30 * s * sin(a * .47 + .6), 0.);
  vec4 e = viewMatrix * vec4(c, 1.); e.xy += position.xy * r; vAt = position.xy; vOwn = vec3(s, born, smoothstep(0., .05, p) * (1. - smoothstep(.34, .98, p)));
  vSun = (viewMatrix * vec4(.840, .242, .485, 0.)).xy; gl_Position = projectionMatrix * e;
}`,$3=`uniform float uShow; varying vec2 vAt, vSun; varying vec3 vOwn;
float sHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float sNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(sHash(i), sHash(i + vec2(1., 0.)), u.x), mix(sHash(i + vec2(0., 1.)), sHash(i + 1.), u.x), u.y); }
void main() {
  float d = length(vAt); if (d > 1.) discard;
  float n = sNoise(vAt * 1.5 + vOwn.y * vec2(3.1, 1.7) + 40.), torn = smoothstep(.05, .75, vOwn.x), a = 1. - smoothstep(.15, 1., d + (n - .5) * .9 * torn);
  a *= mix(1., smoothstep(.25, .75, n), .75 * torn) * (1. - smoothstep(.8, 1., d)) * vOwn.z * uShow * .32; if (a < .004) discard;
  gl_FragColor = vec4(mix(vec3(.50, .42, .47), vec3(1.02, .87, .68), smoothstep(-.60, .60, dot(vAt, vSun) + (n - .5) * .5)), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Z3(e=dn.puffs){let t=[],n=[],o=[];for(let a=0;a<e;a++){let i=a*4;t.push(-1,-1,0,1,-1,0,1,1,0,-1,1,0);for(let l=0;l<4;l++)n.push(a/e,a*.618%1);o.push(i,i+1,i+2,i,i+2,i+3)}let r=new Je;return r.setAttribute("position",new Ne(t,3)),r.setAttribute("how",new Ne(n,2)),r.setIndex(o),r}function Xu({scene:e,camera:t,wind:n,still:o=!1}){let r={uFlow:{value:new X(.92,.39,1)},uClock:{value:40},uShow:{value:0}},a=new X(...dn.at),i=dn.life*300,l=new ye(Z3(),new gt({uniforms:r,vertexShader:X3,fragmentShader:$3,transparent:!0,depthWrite:!1,fog:!1}));l.name="chimney smoke",l.frustumCulled=!1,l.renderOrder=2,l.visible=!1,e.add(l);let m=r.uFlow.value,u={mesh:l,still:o,update:c},A=1;return u;function c(s){let h=t.position.distanceTo(a),d=u.still?0:1-Math.min(1,Math.max(0,(h-dn.near)/(dn.far-dn.near)));if(l.visible=d>0,!l.visible)return;let g=n.gust.value,p=Math.hypot(g.x,g.y)||1;A+=(Math.min(1.6,n.on?n.spd.value/1.8:0)-A)*Math.min(1,s*.25),m.set(g.x/p,g.y/p,A),r.uClock.value+=s,r.uClock.value>i*2&&(r.uClock.value-=i),r.uShow.value=d*d*(3-2*d)}}function bl(e,t){if(!t)return!1;let{x:n,y:o,z:r}=e.position,a=t(n,r);return a>.04&&o-a>.8&&o-a<4.4}var qs=new X;function ev(e,t,n){let{x:o,y:r,z:a}=e;if(r<Math.max(.04,n(o,a))+.68)return!1;if(!t)return!0;let i=t.trunk;if(i&&Math.hypot(o-i.x,a-i.z)<(r>i.top-3?6.8:i.r+.35))return!1;for(let l of t.lines){let m=l.bx-l.ax,u=l.bz-l.az,A=Qt.clamp(((o-l.ax)*m+(a-l.az)*u)/(m*m+u*u||1),0,1);if(Math.hypot(o-l.ax-m*A,a-l.az-u*A)<l.r+.35)return!1}for(let{inv:l,bb:m}of t.boxes)if(qs.copy(e).applyMatrix4(l),qs.x>m.min.x&&qs.x<m.max.x&&qs.z>m.min.z&&qs.z<m.max.z)return!1;return!0}function $u(e,t,n,o,r){if(!bl(e,t))return null;let a=e.position,i=e.getWorldDirection(new X);if(Math.abs(i.y)>.78)return null;let l=Qt.clamp(i.y*2.6,-.66,.52);i.setY(0).normalize();let m=new X(-i.z,0,i.x),u=[[-9,9,2.2],[-4,6,.82],[-1.4,4,.18],[.32,3.2,-.15],[2.45,1.7,.13],[3,-.4,.69],[1.7,-2.6,.94],[-1.6,-2.8,.51],[-3,.2,-.04],[-2.3,2.6,-.4],[.15,3.8,.03],[2.5,4.6,.88],[5.7,6.5,2.1],[13,15,4.6]],A=[[-8,.5,2.1],[-5,3.4,.85],...u.slice(2,12),[5.4,4.6,2.1],[9,1,3.8]],c=[[-6,8,1.7],[-2.3,5.2,.54],[0,3.3,-.08],[2.8,3.5,.21],[3.6,5,.91],[2.4,6.4,.69],[.15,5.6,-.4],[-2.8,5.2,.15],[-8,10,3.3]];for(let s of[u,A,c])for(let h of[o,-o]){let d=s.map(([b,E,v])=>a.clone().addScaledVector(i,E*r).addScaledVector(m,b*h*r).setY(a.y+l+v)),g=new e1(d),p=g.getLength(),I=Math.ceil(p/.22),w=!0,x=new X;for(let b=0;b<=I;b++)if(g.getPointAt(b/I,x),x.distanceTo(a)<2.25||!ev(x,n,t)){w=!1;break}if(w)return{curve:g,length:p,kind:s===c?"skim":"orbit"}}return null}function Zu(e,t){let n=[],o=[],r=new X,a=s=>.6436*(s.x+1.75)-.7654*(s.z+4.387),i=-1/0;if(e.traverse(s=>{if(!s.isMesh||!s.geometry.attributes.position?.array)return;let h=s.material?.name||"";if(h===t.materials.roofPaint1||h===t.materials.roofPaint2){s.updateWorldMatrix(!0,!1);let d=s.geometry.attributes.position,g=s.matrixWorld,p=g.elements,I=p[1]===0&&p[9]===0;if(n.push({p:d,world:g,upright:I}),I)for(let w=0;w<d.count;w++)i=Math.max(i,d.getY(w)*p[5]+p[13]);else for(let w=0;w<d.count;w++)i=Math.max(i,r.fromBufferAttribute(d,w).applyMatrix4(g).y)}else h.startsWith(t.prefixes.houseChimney)&&(s.updateWorldMatrix(!0,!1),o.push(a(new ft().setFromObject(s).getCenter(r))))}),!Number.isFinite(i))return null;let l=[],m=[],u=i-.08,A=1/0,c=-1/0;for(let{p:s,world:h,upright:d}of n){let g=h.elements;for(let p=0;p<s.count;p++){if(d&&s.getY(p)*g[5]+g[13]<=u||(r.fromBufferAttribute(s,p).applyMatrix4(h),r.y<=u))continue;let I=a(r);l.push({x:r.x,y:r.y,z:r.z,a:I}),A=Math.min(A,I),c=Math.max(c,I)}}for(let s=A+.8;s<=c-.8;s+=.3){if(o.some(p=>Math.abs(p-s)<1))continue;let h=new X,d=0,g=-1/0;for(let p of l)Math.abs(p.a-s)>=.06||(h.add(p),g=Math.max(g,p.y),d++);d&&m.push(h.divideScalar(d).setY(g))}return{spots:m,yaw:Math.atan2(.7654,.6436)}}var tv=new X(.84,.24,.485).normalize(),oa=1.9,zn=(e,t,n)=>e+(t-e)*n,It=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)},ov=`varying vec3 vN, vL, vW; varying vec2 vUv;
  void main(){ vL = position; vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,nv=`uniform vec3 uKey, uCol, uCol2; uniform int uMode; uniform float uBlink; varying vec3 vN, vL, vW; varying vec2 vUv;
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
  }`;function er(e,t=0,n=e){return new gt({uniforms:{uKey:{value:tv},uCol:{value:new st(e)},uCol2:{value:new st(n)},uMode:{value:t},uBlink:{value:0}},vertexShader:ov,fragmentShader:nv,side:ot})}function rv(){let e=[[0,-10,0,15],[9,-12,4,25],[16,-13,11,33],[23,-14,20,37],[29,-16,30,39],[35,-18,40,40],[41,-20,50,40],[47,-22,61,39],[53,-23,73,38],[59,-24,85,35],[65,-24,97,32],[72,-23,109,28],[79,-21,121,22],[88,-18,129,15],[97,-14,133,8],[106,-9,127,0],[113,-5,113,-5]],t=[0,.065,.22,.44,.68,.86,1,.86,.68,.44,.22,.065],n=[],o=[],r=[],a=t.length;for(let l=0;l<e.length-1;l++){let m=e[l],u=e[l+1],A=u[2]-m[2],c=u[3]-m[3],s=Math.hypot(A,c);for(let h of[0,.21,.54,.82,1]){let d=m[0]+h*(u[0]-m[0]),g=m[1]+h*(u[1]-m[1]),p=Math.sin(h*Math.PI),I=It(6,14,l),w=(1-p)*(.75+3.5*I),x=m[2]+h*A+w*c/s,b=m[3]+h*c-w*A/s,E=Math.min(1,(l+h)/2,(16-l-h)/1.5);for(let v=0;v<a;v++){let f=t[v],y=v<=a/2,B=Math.sin(Math.PI*f),C=(y?1:-1)*5.2*Math.sqrt(B)*(1-f)**2,S=4.4*B+C+p*(.58+I*.41)*f,Q=3.2*Math.sin(d*.042)-.034*d,k=It(.82,1,f)*(.5-h)*(.04+.21*I),z=n.length/3;if(n.push((d+(x-d)*f+A*k)*.001,(Q+E*S)*.001,(g+(b-g)*f+c*k)*.001),o.push(l+h,f),h>0){let R=v===a-1?z-v:z+1;r.push(z-a,R-a,z,z,R-a,R)}}}}let i=new Je;return i.setAttribute("position",new Ne(n,3)),i.setAttribute("uv",new Ne(o,2)),i.setIndex(r),i.computeVertexNormals(),i.boundingSphere=new eo(new X,.16),i}var av=`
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
  }`;function sv(){let e=new No(1,1,16,5),t=e.attributes.position,n=e.attributes.uv;for(let o=0;o<t.count;o++){let r=2*n.getX(o)-1,a=n.getY(o),i=.051+.009*Math.abs(r)-.002*Math.cos(8*Math.PI*r);t.setXYZ(o,r*(.011+.011*a),.004*r*r-.003*a*(1-a),a*i)}return e.computeVertexNormals(),e}function iv(){let e=[],t=[],n=[];for(let r of[-1,1])for(let a=0;a<=20;a++){let i=a/20,l=Math.sqrt(1-(2*i-1)**2)*(1.22-.71*i);for(let m=0;m<=10;m++){let u=m/5-1,A=-.032+.105*i,c=u*l*.68+.21-.24*i,s=Math.max(.035*Math.sqrt(Math.max(0,1-(A/.062)**2)),.028-.021*i*i)+.0048*l*(1-u*u);e.push(r*s*Math.cos(c),s*Math.sin(c),A),t.push(i,m/10);let h=t.length/2-1;a&&m&&n.push(h-12,h-1,h,h-12,h,h-11)}}let o=new Je;return o.setAttribute("position",new Ne(e,3)),o.setAttribute("uv",new Ne(t,2)),o.setIndex(n),o.computeVertexNormals(),o}function ed({scene:e,camera:t,groundY:n,obstacles:o,visitsAllowed:r=()=>!0,still:a=!1,seed:i=Math.random()*1e9|0}){let l=i>>>0,m=()=>{l=l+1831565813>>>0;let se=l;return se=Math.imul(se^se>>>15,se|1),se^=se+Math.imul(se^se>>>7,se|61),((se^se>>>14)>>>0)/4294967296},u=(se,ce)=>se+(ce-se)*m(),A="#f4b410",c="#ffe39b",s=new Pt,h=new Pt,d=new Pt,g=new Pt;s.add(h);let p=new ye(new Ta(1,28,20),er(A,1,c));p.scale.set(.034,.034,.062),h.add(p),h.position.set(0,.05,0),d.position.set(0,.028,-.048),h.add(d);let I=new ye(new Ta(1,24,18),er(A,2));I.scale.set(.028,.027,.03),d.add(I);let w=new ye(new J0(.0095,.02,16),er("#e9ab88",6));w.rotation.x=-Math.PI/2,w.position.set(0,-.003,-.036),d.add(w);let x=[];for(let se of[-1,1]){let ce=new ye(new Ta(.0063,18,14),er("#0b0908",5));ce.position.set(se*.0205,.004,-.0148),d.add(ce),x.push(ce)}let b=new ye(iv(),er(A,7));h.add(b);let E=rv(),v=er(A,3),f=new bt;v.uniforms.uPose={value:f},v.vertexShader=av;let y=[-1,1].map(se=>{let ce=new ye(E,v);return ce.position.set(se*.016,.011,-.015),ce.scale.x=se,h.add(ce),ce});g.position.set(0,.008,.05),h.add(g),g.add(new ye(sv(),er("#111",4)));let B=er("#a98478"),C=new $o(.0013,.0022,1,6).translate(0,.5,0).rotateX(-Math.PI/2),S=er("#2a2220"),Q=[-1,1].map(se=>{let ce=new ye(new $o(.0024,.0028,.032,6),B);ce.position.set(se*.012,.016,.002),s.add(ce);for(let[ve,ke]of[[-.42,.017],[0,.02],[.42,.017],[Math.PI,.013]]){let ze=new ye(C,B);ze.scale.set(1,1,ke),ze.position.set(0,-.0145,0),ze.rotation.set(0,ve+se*.08,0,"YXZ");let Pe=new ye(new J0(.0011,.004,5).rotateX(-Math.PI/2-.35),S);Pe.position.set(0,-2e-4,-1),Pe.scale.set(1,1,1/ke),ze.add(Pe),ce.add(ze)}return ce});s.scale.setScalar(oa),s.visible=!1,e.add(s);function k(se,ce,ve=0){let ke=ce*se,ze=It(-.28,.92,ve)*se;f.set(se,ke,(-.13-.46*ve-.17*ce)*se,ze);for(let Pe of y)Pe.visible=se>.002;b.scale.x=1-.32*It(.04,.61,se),b.visible=se<.65}let z=null,R=[],T=0;function D(se){z={...se,p:se.c.clone()}}function M(se,ce){R=se.map(ve=>ve.clone().setY(ve.y+F)),T=ce}let F=(.0022-.0015)*oa+3e-4;function L(se){let ce=z.bins.reduce((ke,ze)=>Math.abs(ze.a-se)<Math.abs(ke.a-se)?ze:ke,z.bins[0]),ve=Math.max(...z.bins.filter(ke=>Math.abs(ke.a-ce.a)<=.07).map(ke=>ke.y));return z.c.clone().addScaledVector(z.along,ce.a).addScaledVector(z.front,ce.f).setY(ve+F)}let _=()=>{let se=z.bins.map(ce=>ce.a);return[Math.min(...se)+.15,Math.max(...se)-.15]},H=0,P="away",N={},G=u(18,35),O=!1,V=new X,J=new X,U=(se,ce,ve,ke,ze)=>ze.set(0,0,0).addScaledVector(se,(1-ke)*(1-ke)).addScaledVector(ce,2*ke*(1-ke)).addScaledVector(ve,ke*ke),W=()=>Math.atan2(-z.front.x,-z.front.z);function q(se,ce,ve,ke,ze){let Pe=ce.clone().lerp(se,.45);Pe.y=Math.max(ce.y,se.y)+1,P="in",N={t0:H,fromYaw:N.yaw,look:N.look,tilt:N.tilt,dur:ze,from:se.clone(),ctrl:Pe,spot:ce,yaw:ve,where:ke,crouch:ke==="roof"?.22:0},s.visible=!0}function ee(){if(!z)return!1;let[se,ce]=_(),ve=L(u(se,ce)),ke=z.front.clone().applyAxisAngle(new X(0,1,0),u(-1.2,1.2)),ze=ve.clone().addScaledVector(ke,u(14,20));return ze.y+=u(3,6),q(ze,ve,W()+u(-.6,.6),"bench",u(2.6,3.4)),!0}function oe(se,ce,ve){P="perch",N={t0:H,dur:ve==="roof"?u(120,240):u(9,16),spot:se.clone(),yaw:ce,where:ve,hop:null,nextAct:H+u(.4,1),look:0,lookTo:0,tailK:0,tilt:0,tiltTo:0}}function ae(){let se=R[Math.floor(m()*R.length)].clone();q(N.spot,se,T+(m()<.5?0:Math.PI)+u(-.4,.4),"roof",u(2.4,3))}function te(){let se=N.spot.clone().sub(t.position).setY(0).normalize().applyAxisAngle(new X(0,1,0),u(-.8,.8)),ce=N.spot.clone().addScaledVector(se,u(24,32));ce.y+=u(5,9);let ve=N.spot.clone().lerp(ce,.35);ve.y=N.spot.y+.6,P="out",N={t0:H,fromYaw:N.yaw,look:N.look,tilt:N.tilt,dur:u(2.8,3.6),from:N.spot.clone(),ctrl:ve,to:ce,crouch:.22}}function $(se){let ce=se/N.crouch;h.rotation.z=0;let ke=Math.atan2(N.from.x-N.ctrl.x,N.from.z-N.ctrl.z)-N.fromYaw;s.rotation.y=N.fromYaw+Math.atan2(Math.sin(ke),Math.cos(ke))*It(0,1,ce),s.position.copy(N.from);for(let ze of Q)ze.visible=!0;s.position.y-=.02*Math.sin(ce*Math.PI),h.rotation.set(.42-.35*ce,0,0),d.rotation.set(-.38*(1-ce),N.look*(1-ce),N.tilt*(1-ce)),g.rotation.set(-.05+.1*ce,0,0),k(.55*ce,.65*ce)}function Z(se,ce,ve,ke){let ze=(se+.12)%.62,Pe=se*Math.PI*2*5/.62+.82,we=It(0,.12,ze)*(1-It(.414,.55,ze)),qe=N.crouch?1-It(0,.065,se):0,Be=ke?It(.825,.91,ce):0,_e=ke?It(.94,1,ce):0,j=(se-.825*N.dur)*30,pe=zn(zn(Math.sin(Pe),.65,qe),.56+.43*Math.sin(j),Be),be=zn(Math.cos(Pe),.43*Math.cos(j),Be)*(1-qe),Ge=zn(zn(we,.55,qe),1,Be)*(1-_e),Qe=P==="visit"?It(.18,.235,ce)*(1-It(.28,.335,ce)):0;k(zn(Ge,.94,Qe),zn(pe,.21,Qe),be*(1-Qe));let At=.05*Math.sin(2*Math.PI*ze/.62-.78);if(s.position.y+=At*(1-Be)*It(0,.1,se),ve.lengthSq()>1e-10&&(s.rotation.y=Math.atan2(-ve.x,-ve.z)),Be){let et=N.yaw-s.rotation.y;s.rotation.y+=Math.atan2(Math.sin(et),Math.cos(et))*It(.845,.984,ce)}let at=zn(.05-.13*(1-we),.86-.44*_e,Be);h.rotation.set(at,0,0),g.rotation.set(zn(.05,.33-.38*_e,Be),0,0),g.scale.x=1+.43*Be*(1-_e);for(let et of Q)et.visible=ke&&ce>.902;d.rotation.set((-.65+.27*_e)*Be,0,0)}let ie=7,Ae=0,ne=new X,ue=new X,fe=new X;function Se(){let se=$u(t,n,o,m()<.5?1:-1,u(.93,1.13));return se?(P="visit",N={...se,t0:H,dur:se.length/u(4.7,5.7),dodge:0},s.visible=!0,!0):!1}function Ie(se,ce){let ve=Math.min(1,se/N.dur),ke=N.curve,ze=ve+.034*Math.sin(4*Math.PI*ve);ke.getPointAt(ze,s.position),ke.getPointAt(Math.max(0,ze-.018),ne),ke.getPointAt(Math.min(1,ze+.018),ue),J.subVectors(ue,ne).normalize(),ne.subVectors(s.position,ne).normalize(),ue.sub(s.position).normalize();let Pe=Qt.clamp(2.3*(ne.z*ue.x-ne.x*ue.z),-.8,.8),we=Math.hypot(t.position.x-s.position.x,t.position.z-s.position.z),qe=(1-It(.9,2.3,we))*Math.max(0,t.position.y+1.7-s.position.y);N.dodge+=(Math.min(2.6,qe)-N.dodge)*(1-Math.exp(-ce*9)),s.position.y+=N.dodge,Z(se,ve,J,!1);let Be=Pe*It(0,.08,ve)*(1-It(.88,1,ve));h.rotation.z=Be,h.rotation.x+=Math.asin(Qt.clamp(J.y,-.65,.65))*.81,g.rotation.y=.27*Be,g.scale.x=1+.42*Math.abs(Be);let _e=(1-It(3,6,we))*It(0,.7,se);fe.subVectors(t.position,s.position).normalize(),d.rotation.y=.76*_e*(J.z*fe.x-J.x*fe.z),d.rotation.z=-Be*.71,d.rotation.x=-.22*J.y+_e*.33*fe.y,s.scale.setScalar(oa*It(0,.075,ve)*(1-It(.9,1,ve))),ve>=1&&(s.visible=!1,s.scale.setScalar(oa),P="away",G=H+u(8,17),ie=H+u(50,90))}function xe(se){if(a||(H+=se),a&&!O){s.visible=!1;return}if(P==="away"){if(!a&&z&&H>=ie&&H>=Ae&&r()&&(Ae=H+3,Se())){Ie(0,0);return}!a&&H>=G&&!ee()&&(G=H+10);return}let ce=H-N.t0,ve=(ce+.13*Math.sin(.83*ce))%4.7,ke=P==="perch"?It(2.33,2.4,ve)*(1-It(2.4,2.51,ve)):0;I.material.uniforms.uBlink.value=ke;for(let ze of x)ze.scale.y=1-.85*ke;if(P==="visit"){Ie(ce,se);return}if(P==="in"){if(ce<N.crouch){$(ce);return}let ze=Math.min(1,(ce-N.crouch)/N.dur),Pe=1-Math.pow(1-ze,1.6);U(N.from,N.ctrl,N.spot,Pe,V),U(N.from,N.ctrl,N.spot,Math.min(1,Pe+.02),J),J.sub(V),s.position.copy(V),Z(ce-N.crouch,ze,J,!0),ze>=1&&oe(N.spot,N.yaw,N.where);return}if(P==="perch"){if(g.scale.x=1,Q.forEach(Be=>{Be.visible=!0}),H>=N.nextAct){let Be=m();if(Be<.45)N.lookTo=u(-1,1);else if(Be<.62)N.tiltTo=u(-.45,.45);else if(Be<.85&&!N.hop)if(N.where==="bench"){let _e=N.spot.clone().sub(z.c).dot(z.along)+u(.1,.22)*(m()<.5?-1:1),[j,pe]=_();_e>j&&_e<pe&&(N.hop={t0:H,from:N.spot.clone(),to:L(_e),turn:m()<.3?Math.PI*(m()<.5?1:-1)*.5:0})}else N.hop={t0:H,from:N.spot.clone(),to:N.spot.clone(),turn:Math.PI*(m()<.5?1:-1)*u(.3,1)};else N.tailK=1;N.nextAct=H+u(.35,1.4)}N.look+=(N.lookTo-N.look)*Math.min(1,se*14),N.tilt+=(N.tiltTo-N.tilt)*Math.min(1,se*10),N.tailK=Math.max(0,N.tailK-se*5);let ze=0,Pe=0;if(N.hop){let Be=(H-N.hop.t0)/.24;Be>=1?(N.spot.copy(N.hop.to),N.yaw+=N.hop.turn,N.hop=null):(s.position.lerpVectors(N.hop.from,N.hop.to,Be),ze=.05*Math.sin(Be*Math.PI),Pe=.35*Math.sin(Be*Math.PI),s.rotation.y=N.yaw+N.hop.turn*Be)}if(N.hop||(s.position.copy(N.spot),s.rotation.y=N.yaw),s.position.y+=ze,h.position.y=.05+.003*Math.sin(H*2.2),k(Pe,.3*Pe),h.rotation.set(.42+.03*Math.sin(H*2.2),0,0),d.rotation.set(-.38+.05*Math.sin(H*1.3),N.look,N.tilt),g.rotation.set(-.05-.45*Math.sin(N.tailK*Math.PI),0,0),!N.hop){let Be=ce%8.4,_e=(At,at)=>1-It(0,at,Math.abs(Be-At)),j=_e(1.28,.19)+.81*_e(1.69,.16),pe=It(1.9,2.24,Be)*(1-It(3.23,3.61,Be)),be=_e(5.28,.45),Ge=pe*(1-It(3,14,t.position.distanceTo(N.spot)));fe.subVectors(t.position,s.position).normalize();let Qe=Math.atan2(-fe.x,-fe.z)-N.yaw;h.rotation.x-=.91*j,h.position.y-=.01*j,d.rotation.x-=.36*j,d.rotation.y=zn(d.rotation.y,Qt.clamp(Math.atan2(Math.sin(Qe),Math.cos(Qe)),-1,1),Ge),d.rotation.z+=.32*pe,g.rotation.x-=.31*j,h.rotation.z=.095*be*Math.sin(Be*41),be&&k(be*(.27+.095*Math.sin(Be*38)),.44)}let we=t.position.distanceTo(N.spot)<(N.where==="roof"?9:3.2),qe=N.where==="roof"&&ce>14&&H>ie&&r()&&bl(t,n);!a&&!N.hop&&(ce>N.dur||we||qe)&&(N.where==="bench"&&R.length?ae():te());return}if(P==="out"){if(ce<N.crouch){$(ce);return}let ze=Math.min(1,(ce-N.crouch)/N.dur),Pe=Math.pow(ze,1.3);U(N.from,N.ctrl,N.to,Pe,V),U(N.from,N.ctrl,N.to,Math.min(1,Pe+.02),J),J.sub(V),s.position.copy(V),Z(ce-N.crouch,ze,J,!1),s.scale.setScalar(oa*Math.min(1,(1-ze)*6)),ze>=1&&(P="away",s.visible=!1,s.scale.setScalar(oa),G=H+u(45,110),Ae=H+5)}}function Re(se="perch",ce=0){if(O=!0,s.visible=!0,s.scale.setScalar(oa),se==="visit")return Se()?(N.t0=H-ce*N.dur,xe(0),!0):(s.visible=!1,P="away",!1);z&&(se==="in"?(ee(),N.t0=H-ce*N.dur):se==="roof"&&R.length?(oe(R[Math.floor(R.length/2)],T,"roof"),N.dur=1e9):se==="toroof"?(oe(L(0),W()-.5,"bench"),ae(),N.t0=H-ce*(N.dur+N.crouch)):(oe(L(0),W()-.5,"bench"),N.dur=1e9),xe(0))}function Me(se){H+=se,xe(0)}return{update:xe,show:Re,step:Me,setPerch:D,setRoof:M,root:s,get state(){return P},get where(){return P==="away"?void 0:N.where||N.kind},get roofSpots(){return R}}}var td=`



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
`;function wc(e,t){let[n,o]=t.transition,r=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*r*r*(3-2*r))}function cv(e,t,n){let o=n.originalGround,r=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),a=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),i=Math.min(o.N-2,Math.floor(r)),l=Math.min(o.N-2,Math.floor(a)),m=r-i,u=a-l,A=o.h[l*o.N+i],c=o.h[l*o.N+i+1],s=o.h[(l+1)*o.N+i],h=o.h[(l+1)*o.N+i+1];return(A+(c-A)*m)*(1-u)+(s+(h-s)*m)*u}function od(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[a,i]of Object.entries(n.offsets)){let l=e.getObjectByName(a);if(!l)throw Error("Missing grounded landmark: "+a);let m=new t.Vector3(0,i,0);if(l.parent){let u=l.parent.matrixWorld.clone().invert();m.applyMatrix3(new t.Matrix3().setFromMatrix4(u))}l.position.add(m)}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let r=new t.Vector3;o.traverse(a=>{if(!a.isMesh)return;let i=a.material.name==="WEB_island_mat",l=a.matrixWorld.clone().invert(),m=a.geometry.attributes.position;for(let u=0;u<m.count;u++){if(r.fromBufferAttribute(m,u).applyMatrix4(a.matrixWorld),i)r.y=wc(r.y,n);else{let A=cv(r.x,r.z,n);r.y+=wc(A,n)-A}r.applyMatrix4(l),m.setXYZ(u,r.x,r.y,r.z)}m.needsUpdate=!0,i&&a.geometry.computeVertexNormals(),a.geometry.computeBoundingBox(),a.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function nd(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let n=366,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function r(l,m,u,A,c,s){t.beginPath(),t.moveTo(l,m),t.lineTo(u,A),t.lineWidth=c,t.strokeStyle=s,t.stroke()}function a(l,m,u,A,c){let s=Math.hypot(u-l,A-m),h=(o()-.5)*c*.79;t.save(),t.translate(l,m),t.rotate(Math.atan2(A-m,u-l));let d=p=>h*4*p*(1-p),g=47+o()*24;for(let p of[-1,1]){let I=p<0?1.21:.85,w=c*(.84+.26*o()),x=v=>w*Math.pow(Math.sin(Math.PI*v),.69)*(1.19-.46*v);t.beginPath(),t.moveTo(0,0);for(let v=1;v<=20;v++){let f=v/20;t.lineTo(f*s,d(f)+p*x(f)*(v%2?.91+o()*.075:1))}t.quadraticCurveTo(s*.5,h*2,-1,0);let b=t.createLinearGradient(0,0,s,0),E=(v,f,y)=>"rgb("+g*I*v+","+g*I*f+","+g*I*y+")";b.addColorStop(0,E(1.34,1.96,1.05)),b.addColorStop(.56,E(1.9,2.36,1.09)),b.addColorStop(1,E(2.55,2.78,1.23)),t.fillStyle=b,t.fill(),t.save(),t.clip();for(let v=0;v<17;v++){let f=o()*.8,y=p*c*o()*.8;r(f*s,d(f)+y,(f+.25)*s,d(f+.25)+y+p*c*.4,.8+o()*5,v%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let v=1;v<5;v++){let f=v*.15;t.beginPath(),t.moveTo(f*s,d(f)),t.quadraticCurveTo((f+.073)*s,d(f)+p*x(f)*.65,(f+.26)*s,d(f+.26)+p*x(f+.26)),t.lineWidth=.93,t.strokeStyle=p>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(s*.5,h*2,s*.88,d(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let l=0;l<16;l++){t.save(),t.translate(l%4*192,Math.floor(l/4)*192);let m=(o()-.5)*29,u=l%3===0?2:3,A=c=>96+m*Math.sin((186-c)*.018);for(let c=186;c>83;c-=4)r(A(c),c,A(c-4),c-4,2.9,"#826533");for(let c=0;c<u;c++)for(let s of[-1,1]){let h=163-65*c/(u-1)-o()*16;a(A(h),h,96+s*(70+o()*14-10*c),h-18-o()*30-10*c,15+o()*8)}a(A(87),87,67+o()*58,7+o()*9,18+o()*8),t.restore()}let i=new qi(e);return i.anisotropy=2,i.flipY=!1,i.colorSpace=yo,i.userData.bled=!0,i}var Co=512,lv={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},fv=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],rd=e=>e-Co*Math.round(e/Co);function Av(e,t){let{ground:n,tones:o,knots:r,cracks:a,worn:i=0,bare:l}=lv[t],m=756,u=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296,A=(h,d)=>h+(d-h)*u(),c=(h,d)=>{let g=d;for(let[p,I,w]of r){let x=rd(h-p)/(w*3.4),b=rd(d-I);g+=Math.sign(b||1)*w*1.05*Math.exp(-x*x)*Math.exp(-Math.abs(b)/(w*1.7))}return g},s=(h,d,g)=>{for(let p of[-Co,0,Co])for(let I of[-Co,0,Co])if(!(h.every(([w,x])=>w+p<-20||x+I<-20)||h.every(([w])=>w+p>Co+20)||h.every(([,w])=>w+I>Co+20))){e.beginPath(),h.forEach(([w,x],b)=>e.lineTo(w+p,x+I-d(b)/2));for(let w=h.length-1;w>=0;w--)e.lineTo(h[w][0]+p,h[w][1]+I+d(w)/2*g);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,Co,Co);for(let[h,d,g,p,I,w]of fv)for(let x=0;x<h;x++){let b=u()*Co,E=u()*Co,v=A(d,g),f=A(p,I),y=(u()-.5)*5,B=9;e.fillStyle=`rgba(${o[Math.floor(u()*o.length)]},${(w*A(.55,1)).toFixed(2)})`,s(Array.from({length:B+1},(C,S)=>{let Q=b+(S/B-.5)*v;return[Q,c(Q,E+y*(S/B-.5))]}),C=>f*Math.sin(Math.PI*(.06+.88*C/B))**.6,1)}for(let h=0;h<i;h++){let d=u()*Co,g=u()*Co,p=A(40,120),I=A(3,14);for(let w=0;w<26;w++){let x=u()+u()-1,b=u()+u()-1,E=A(10,62)*(1-.5*Math.abs(b)),v=A(.5,1.7),f=d+x*p,y=g+b*I;e.fillStyle=`rgba(${l[Math.floor(u()*l.length)]},${A(.35,.8).toFixed(2)})`,s(Array.from({length:6},(B,C)=>[f+(C/5-.5)*E,y+(u()-.5)*.7]),B=>v*Math.sin(Math.PI*(.08+.84*B/5)),1)}}for(let[h,d,g]of r)for(let p=5;p>0;p--)e.fillStyle=p>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(h+p*.4,d,g*p*.22,g*p*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[h,d,g]of a){let p=0,I=26,w=Array.from({length:I+1},(b,E)=>{let v=h+(E/I-.5)*g;return u()<.34&&(p+=(u()-.5)*3.4),[v,c(v,d+p+(E/I-.5)*9)]}),x=w.map((b,E)=>Math.max(.35,Math.sin(Math.PI*E/I)*A(.8,2.5)));s(w,b=>x[b],1)}}var Bl={};function ad(e){if(Bl[e])return Bl[e];let t=document.createElement("canvas");t.width=t.height=Co,Av(t.getContext("2d"),e);let n=Bl[e]=new qi(t);return n.name="painted "+e,n.wrapS=n.wrapT=zs,n.colorSpace=yo,n}var sd=`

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
`;var Il={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Cl=new Map,Vs=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in Il);function id(e,t){let n=e.attributes[t],o=e.userData.treeRows;if(n)return n;if(!o||!(t in Il))return null;let r=Il[t],{rows:a,ids:i}=o,l=(m,u)=>a[i.getX(m)*20+r+u];return{count:i.count,getX:m=>l(m,0),getY:m=>l(m,1),getZ:m=>l(m,2)}}function cd(e,t,n){if(Cl.get(t)?.rows!==n){let r=Math.ceil(n.length/4/1024),a=new Float32Array(1024*r*4);a.set(n);let i=new Xo(a,1024,r,Ho,Vr);i.magFilter=i.minFilter=Vn,i.needsUpdate=!0,Cl.set(t,{rows:n,uniforms:{uTreeTab:{value:i},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:n,ids:e.attributes._tree_id}}var Sl=e=>e.userData.treeRows?Cl.get(e.userData.treeTable).uniforms:null;var tr=[29.507,1.114,-3.097],ld=6.75,Ml=[.96,.94,.87],Ql=e=>{let t=Math.min(1,Math.max(0,(e-5.2)/1.6));return 1-.62*t*t*(3-2*t)},uv=[["position",Uint16Array,4,8],["normal",Int8Array,4,4]];function fd(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=([c,s])=>new Uint8Array(t,4+n+c,s),a={count:o.count,levels:[]};uv.forEach(([c,s,,h],d)=>{let g=new Uint8Array(o.count*h);e.decodeVertexBuffer(g,o.count,h,r(o.streams[d])),a[c]=new s(g.buffer)});for(let c of o.levels){let s=new Uint8Array(c[2]*2);e.decodeIndexBuffer(s,c[2],2,r(c)),a.levels.push({index:new Uint16Array(s.buffer),error:c[3]})}let[i,l]=o.box,m=a.position,u=new Float32Array(o.count*3),A=new Float32Array(o.count);for(let c=0;c<o.count;c++){for(let s=0;s<3;s++)u[c*3+s]=i[s]+m[c*4+s]/65535*l[s];A[c]=m[c*4+3]/65535}return{...a,position:u,sky:A}}function Ad(e,t,n){let o=new Je,r=new Float32Array(t.count*2),a=new Uint8Array(t.count*4);for(let A=0;A<t.count;A++){let[c,s,h]=[t.position[A*3],t.position[A*3+1],t.position[A*3+2]],d=.095*(s-1.1)+.85*Math.max(0,s-5);r[A*2]=.62*(c-d)-.74*(h-.12*Math.max(0,s-5)),r[A*2+1]=.16*s;for(let g=0;g<3;g++)a[A*4+g]=Math.min(255,Math.round(Ml[g]*Ql(s)*(.42+.62*t.sky[A])*255));a[A*4+3]=255}o.setAttribute("position",new Ee(t.position,3)),o.setAttribute("normal",new Ee(t.normal,4,!0)),o.setAttribute("uv",new Ee(r,2)),o.setAttribute("color",new Ee(a,4,!0)),o.setAttribute("_tree_id",new Ee(new Float32Array(t.count),1));let[i,l,m]=t.levels.map(A=>new Ee(A.index,1));o.setIndex(n?l:i),o.computeBoundingSphere(),o.boundingSphere.radius+=1;let u=new ye(o,e.material);return u.name="The foot of the tree",u.customDepthMaterial=e.customDepthMaterial,u.castShadow=u.receiveShadow=!0,Object.assign(u.userData,{treeBark:!0,keepPainted:!0,lod:{near:n?l:i,far:m,on:"near"},castIndex:n?m:l}),u}var{sin:Ks,cos:Bc,min:Cc,max:Ic,abs:Dl,hypot:zl,PI:ud,exp:dv,log:iw,floor:Ec,round:md}=Math,_l=(e,t=0,n=1)=>Cc(n,Ic(t,e)),Za=(e,t,n)=>e+(t-e)*n,Rl=1/2048,kl=[8,12],dd=[.4,.6],hv=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Ys=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Tl=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],or=e=>{let t=zl(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function pd(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=new Uint8Array(o.points*8),a=new Uint8Array(o.chains*8);e.decodeVertexBuffer(r,o.points,8,new Uint8Array(t,4+n,o.a)),e.decodeVertexBuffer(a,o.chains,8,new Uint8Array(t,4+n+o.a,o.b));let i=new Int16Array(r.buffer),l=new Uint16Array(a.buffer),m=[],u=0;for(let A=0;A<o.chains;A++){let c=[];for(let s=0;s<l[A*4];s++,u++)c.push([i[u*4]*Rl+tr[0]+1.5,i[u*4+1]*Rl+tr[1]+9,i[u*4+2]*Rl+tr[2],.001*dv(i[u*4+3]/4096)]);m.push({P:c,row:l[A*4+1],leafy:l[A*4+2]===1,lobe:l[A*4+3]})}return{lobes:o.lobes,rows:o.rows,chains:m}}var bc=or([.84,.242,.485]);function mv(e,t,n,o){let r=hv(n*7919+17),a=e.P,i=a.length,l=a[i-1],m=kl[0]+Ec(r()*(kl[1]-kl[0]+1)),u=or([(l[0]-t[0])/t[3]**2,(l[1]-t[1])/t[4]**2,(l[2]-t[2])/t[5]**2]),A=r()*6.28;for(let c=0;c<m;c++){let s=c===m-1,h=s?1:Za(.3,1,(c+.3+.5*r())/m),d=Cc(h*(i-1),i-1.001),g=Ec(d),p=a[g],I=a[g+1],w=[0,1,2].map(Q=>Za(p[Q],I[Q],d-g)),x=or([I[0]-p[0],I[1]-p[1],I[2]-p[2]]),b=or(Ys(x,Dl(x[1])<.9?[0,1,0]:[1,0,0])),E=Ys(b,x),v=A+c*2.39996,f=s?.15:Za(1.15,.7,h),y=or([0,1,2].map(Q=>x[Q]*.9+(b[Q]*Bc(v)+E[Q]*Ks(v))*f+u[Q]*.55+(Q===1?-.22:0)+(r()-.5)*.25)),B=[0,1,2].map(Q=>u[Q]*.62+bc[Q]*.3+(Q===1?.62:0)+(r()-.5)*.85),C=Tl(B,y),S=or(B.map((Q,k)=>Q-y[k]*C));o({at:w,axis:y,normal:S,long:Za(dd[0],dd[1],r())*(s?1.08:1),cell:Ec(r()*16),seed:r(),bend:Za(.1,.42,r()),fold:Za(.1,.34,r()),out:u})}}var pv=.58,hd=or([bc[0],bc[1]+.75,bc[2]]),gv=(e,t)=>{let n=9;for(let o of t)n=Cc(n,zl((e[0]-o[0])/o[3],(e[1]-o[1])/o[4],(e[2]-o[2])/o[5]));return _l((.9-n)/.34)},vv=(e,t,n)=>{let o=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],r=n?[0,1,2].map(a=>(e[a]-n[a])/pv):[0,0,0];return _l(Tl(o,hd)*.52+Tl(r,hd)*.86,-1,1)},xv=[[0,14,13],[2,1,12],[4,3,11],[6,5,10],[7,8,9]],yv=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0];function wv({chains:e,lobes:t,rows:n},o=1){let r=[];e.forEach((h,d)=>{h.leafy&&mv(h,t[h.lobe],d,g=>{g.seed<=o&&r.push({...g,row:h.row,lobe:t[h.lobe]})})});let a=new Map;for(let h of r){let d=a.get(h.row)||[0,0,0,0];for(let g=0;g<3;g++)d[g]+=h.at[g];d[3]++,a.set(h.row,d)}for(let h of a.values())for(let d=0;d<3;d++)h[d]/=h[3];let i=r.length,l=new Float32Array(i*45),m=new Int8Array(i*60),u=new Uint16Array(i*30),A=new Uint16Array(i*15),c=new Uint32Array(i*48),s=new Float32Array((n.length+i)*20);return n.forEach((h,d)=>s.set(h,d*20)),r.forEach((h,d)=>{let{at:g,axis:p,normal:I,long:w,cell:x,bend:b,fold:E}=h,v=Ys(p,I),f=n.length+d,y=f*20;s.set(n[h.row],y),s.set(g,y+12),s.set(p,y+15),s[y+18]=h.seed,s[y+19]=Ic(-1,vv(g,h.lobe,a.get(h.row))-.95*gv(g,t));let B=w*.46,C=x%4/4,S=Ec(x/4)/4;for(let Q=0;Q<5;Q++){let k=Q/4,z=b*k,R=Bc(z),T=Ks(z),D=B*(1-.12*k);for(let M=0;M<3;M++){let F=d*15+xv[Q][M],L=M-1,_=Dl(L)*E;for(let H=0;H<3;H++)l[F*3+H]=g[H]+w*k*(p[H]*R-I[H]*T*.55)+v[H]*L*D*Bc(E)+I[H]*_*D*.8,m[F*4+H]=md(_l((I[H]*R+p[H]*T)*.92-v[H]*L*E,-1,1)*127);u[F*2]=(C+.004+.121*M)*65535,u[F*2+1]=(S+.246-.242*k)*65535,A[F]=f}}for(let Q=0;Q<48;Q++)c[d*48+Q]=d*15+yv[Q]}),{n:i,position:l,normal:m,uv:u,id:A,index:c,table:s}}function Ev({chains:e},t=!1){let n=[],o=[],r=[],a=[],i=[],l=[],m=[],u=[],A=0;for(let c of e){let s=c.P[0][3],h=t?s>.1?9:s>.045?6:s>.016?4:3:s>.1?14:s>.045?9:s>.016?6:3,d=t&&c.leafy?[c.P[0],c.P.at(-1)]:c.P,g=d.length,p=null,I=0;for(let w=0;w<g;w++){let x=d[Ic(0,w-1)],b=d[Cc(g-1,w+1)],E=or([b[0]-x[0],b[1]-x[1],b[2]-x[2]]);p||(p=Dl(E[1])<.9?[0,1,0]:[1,0,0]);let v=or(Ys(E,p)),f=Ys(v,E);p=f,w&&(I+=zl(d[w][0]-d[w-1][0],d[w][1]-d[w-1][1],d[w][2]-d[w-1][2]));for(let y=0;y<=h;y++){let B=y/h*2*ud,C=Bc(B),S=Ks(B),Q=d[w][3]*(s>.045?1+.07*Ks(3*B+I*1.7)+.05*Ks(5*B-I*2.3):1);for(let k=0;k<3;k++){let z=v[k]*C+f[k]*S;n.push(d[w][k]+z*Q),o.push(md(z*127))}o.push(0),r.push(y/h*2*ud*Ic(.05,s)*.97,I*.16),a.push(c.row),i.push(d[w][3]),l.push(36+C*s,9.6+I*1.05+c.row*1.3,S*s)}if(w)for(let y=0;y<h;y++){let B=A+(w-1)*(h+1)+y,C=B+h+1,S=[B,B+1,C,C,B+1,C+1];m.push(...S),s>.02&&u.push(...S)}}A+=g*(h+1)}return{position:Float32Array.from(n),normal:Int8Array.from(o),uv:Float32Array.from(r),id:Uint16Array.from(a),girth:Float32Array.from(i),grain:Float32Array.from(l),near:Uint32Array.from(m),far:Uint32Array.from(u)}}function gd(e,{keep:t,phone:n}){let o=wv(e,t),r=Ev(e,n),a=new Je,i=new Je,l=(m,u,A,c,s=!1)=>m.setAttribute(u,new Ee(A,c,s));l(a,"position",r.position,3),l(a,"normal",r.normal,4,!0),l(a,"uv",r.uv,2),l(a,"_tree_id",r.id,1),l(a,"_girth",r.girth,1),l(a,"color",Uint8Array.from({length:r.girth.length*4},(m,u)=>u%4===3?255:Ml[u%4]*255*Ql(r.position[(u>>2)*3+1])),4,!0),l(a,"_grain",r.grain,3),a.setIndex(new Ee(r.near,1)),l(i,"position",o.position,3),l(i,"normal",o.normal,4,!0),l(i,"uv",o.uv,2,!0),l(i,"_tree_id",o.id,1),i.setIndex(new Ee(o.index,1));for(let m of[a,i])cd(m,"crown",o.table),m.computeBoundingBox(),m.computeBoundingSphere();return{wood:a,leaf:i,far:new Ee(r.far,1),box:new ft(new X(...tr)).union(a.boundingBox).union(i.boundingBox),sprays:o.n}}var{sin:es,cos:ts,PI:Ll,abs:vd,max:js,sqrt:xd}=Math,bv=2*Ll,Fl=(e,t=.04)=>.5*(e+xd(e*e+t));function Sc({lobes:e,deep:t,lean:n=0,off:o,big:r}){let a=r?[0,1,2,3].map(i=>{let l=e[0]+i*1.62+.5*es(e[1]+i*2),m=i?.16+.34*vd(es(e[2]+i*1.7)):.93,u=xd(1-m*m);return[u*ts(l),m,u*es(l),(i?.84:.93)+.08*es(e[1]*3+i*2.3)]}):[];return(i,l)=>{let m=ts(l),u=es(l),A=r?.86:.92,c=js(0,m)**A,s=1+t[0]*.7*ts(2*i+e[0])+.5*t[1]*ts(3*i+e[1]+u)+(r?t[2]*.5*ts(5*i+e[2]+2*u):0),h=c*ts(i)*s+o[0]*.6*js(0,u)*(1-js(0,u)**3),d=Math.sign(u)*vd(u)**A,g=c*es(i)*s+o[1]*.6*js(0,u)*(1-js(0,u)**3);for(let[p,I,w,x]of a){let b=Fl(h*p+d*I+g*w-x)*.8;h-=p*b,d-=I*b,g-=w*b}return[h,d*(1+n*h*.55),g]}}function Mc(e,t,n,o,r,a,i=1){let l=(A,c,s)=>r(...e(A,c),s);for(let A=0;A<n;A++)for(let c=0;c<t;c++)l((c+A%2*.5)/t*bv,-.34+(Ll/2+.34)*(A/n)**i,A);l(0,Ll/2,n);for(let A=0;A+1<n;A++)for(let c=0;c<t;c++){let s=(c+1)%t,h=o+A*t;A%2?a.push(h+c,h+t+c,h+t+s,h+c,h+t+s,h+s):a.push(h+c,h+t+c,h+s,h+s,h+t+c,h+t+s)}let m=o+(n-1)*t,u=o+n*t;for(let A=0;A<t;A++)a.push(m+A,u,m+(A+1)%t)}var os=`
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
`;var Bv=(e,t,n)=>Math.max(t,Math.min(n,e)),Qc=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function yd(e,t,n,o,[r,a,i],l,m,u){let A=Math.max(r,i),c=A>.23?26:A>.1?16:8,s=A>.23?9:A>.1?6:4,h=[];for(let p=0;p<6;p++){let I=Bt*(p+.7*Qc(m,p))/5,w=p===5?.95:.08+.5*Qc(m,p+11),x=Math.sqrt(1-w*w);h.push([me(x*Math.cos(I),w,x*Math.sin(I)),p===5?.76+.1*Qc(m,31):.74+.16*Qc(m,p+23)+.36*(w-.08)])}let d=me(0,0,0);return{start:e.grid(s,c,(p,I)=>{let w=-p*Bt,x=-.52+I*(Math.PI/2+.52);d.set(Math.cos(x)*Math.cos(w),Math.sin(x),Math.cos(x)*Math.sin(w)),d.multiplyScalar(1+.045*Math.sin(2*w+m)+.03*Math.sin(3*w+2.3*m));for(let[E,v]of h)d.addScaledVector(E,-.86*Fl(d.dot(E)-v,.024));let b=me(t+d.x*r,n+d.y*a,o+d.z*i);e.point(b,l,.58+.42*Bv(u(b)/(.05+.24*A),0,1))}),cols:c,rows:s}}function wd(e,t){let n=e.attributes.normal,o=me(0,0,0),r=me(0,0,0),a=i=>{o.set(0,0,0);for(let l of i)o.add(r.fromBufferAttribute(n,l));o.normalize();for(let l of i)n.setXYZ(l,o.x,o.y,o.z)};for(let{start:i,cols:l,rows:m}of t){for(let u=0;u<m;u++)a([i+u*(l+1),i+u*(l+1)+l]);a(Array.from({length:l+1},(u,A)=>i+m*(l+1)+A))}}var Ed=Qn+`varying float vStone; uniform float bankTime;
`+os,bd=e=>`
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
  }`,Bd=`
  if(vStone>.5){
    vec3 sn=normalize(vSceneNormal);
    float sun=sceneFacing(sn,sceneKey)*sceneVisibility;

    outgoingLight*=mix(vec3(.70,.76,.90),vec3(1.26,1.15,.98),smoothstep(.06,.72,.74*sun+.34*max(sn.y,0.)));
  }`;function Id(e,t,n,o,r){let a=za(),i=[],l=661,m=()=>(l=l*16807%2147483647)/2147483647,u=(p,I)=>t(e.x+p,e.z+I);function A(p,I,w){let x=u(p,I)-w*.18,b=[11377027,8685185,7240060,12431511,7895157,9668989],E=w*(.8+.6*m()),v=b[Math.floor(m()*6)];i.push(yd(a,p,x,I,[w*1.15,w*.76,E],v,i.length,f=>f.y-u(f.x,f.z)))}for(let p of[-1,1]){for(let I=0;I<72;I++){let w=p*(.54+m()**.65*4.3),x=1.55+m()*2.2-.07*w*w,b=(.045+m()**3*.42)*Math.min(1,Math.abs(w)*.68),E=u(x,w)-n;I%3===0&&E<.05&&E>-.22&&A(x,w,b)}l=p<0?1887925979:1140348009}for(let p=0;p<48;p++){let I=-1.5+m()*3.6,w=(m()-.5)*1.6,x=.024+m()*.052;(I>-.45||w>.06)&&I>1.6&&u(I,w)-n<.05&&A(I,w,x)}let c=a.finish("East bank");wd(c.geometry,i),c.position.set(e.x,0,e.z);let s=c.material;o(s);let h=s.onBeforeCompile,d=s.customProgramCacheKey.bind(s),g=new Float32Array(c.geometry.attributes.position.count);return i.forEach(({start:p,cols:I,rows:w},x)=>g.fill(-1-x/256,p,p+(w+1)*(I+1))),c.geometry.setAttribute("laid",new Ee(g,1)),s.onBeforeCompile=(p,I)=>{h.call(s,p,I),p.uniforms.bankTime=r,p.uniforms.uGardenBrush=ho(),p.fragmentShader=p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
      ${bd(n)}`),p.fragmentShader=Ed+p.fragmentShader,p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`
      ${Bd}
      float haze=smoothstep(32.,78.,distance(cameraPosition,vSceneWorld));
      outgoingLight=mix(outgoingLight,min(outgoingLight,vStone>.5?vec3(.150,.134,.130):vec3(.32,.33,.19)),haze);
      #include <opaque_fragment>`),p.vertexShader=`attribute float laid; varying float vStone;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vStone=max(0.,-laid);
      `)},s.customProgramCacheKey=()=>d()+"-stones",c}var Iv=`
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
`,nn={f:-1.21,r:-.865,halfF:.568,halfR:.824};function Cd(e,t,n,o){let r=za({lod:!0}),{sin:a,cos:i,hypot:l}=Math,m=(L,_)=>t(e.x+L,e.z+_),u=[-1.435,-.37],A=[-.94,-.3],c=(L,_)=>m(L,_)+.024+.004*a(25*L+10*_)+.005*a(16*_-9*L)+.003*i(39*_+L);function s(L,_){let H=nn.f+nn.halfF*(2*_-1)+.03*(2*L-1)+.014*a(L*13+_*4),P=nn.r+nn.halfR*(2*L-1)-.03*(2*_-1)+.012*a(17*_+L*3);return me(H,c(H,P),P)}let h=[];r.grid(24,36,(L,_)=>{let H=s(L,_),P=H.x,N=H.z,G=(V,J,U)=>Math.max(0,Math.min(1,(U-l(P-V,N-J))/(.39*U))),O=.48*G(...u,.29)+.54*G(...A,.117)+.47*G(n.kit.f,n.kit.r-.095,.37)+.6*G(-1.405,-.89,.187);r.point(H,16048049,(1-O)*(.91+.07*a(24*P+N*12)+.04*a(22*N-5*P))),h.push(L,_)});for(let L of[0,1])for(let _=0;_<49;_++){let H=s((_+.5)/49,L),P=(2*L-1)*(.043+.013*a(_*17));r.grid(2,1,(N,G)=>{let O=H.x+G*P,V=H.z+(N-.5)*.017+.01*a(_)*G;r.point(me(O,c(O,V)-.012*G,V),_%3?14796439:12878945,1-.23*G)})}function d(L,_){let H=-.103+.62*L+.017*a(_*5.2+L*3),P=(_-.5)*4.14+.053*i(L*12),N=Math.max(0,Math.abs(P)-1.57),G=.008*a(25*L+_*4)+.004*i(53*L-_*9),O=.253+.117*H*H+G,V=.272+.148*H*H+G,J=a(Math.max(-1.57,Math.min(1.57,P)))*(O+.034*N),U=n.log.axisY+V*i(P)+H*Math.tan(n.log.pitch);return me(J,U,H)}let g=[],p=r.grid(36,32,(L,_,H,P)=>{let N=Math.min(P,36-P),G=Math.min(H,32-H),O=N===2||G===2?16771253:N===4?14722638:G<2||N<2?3761253:5344144;r.point(d(L,_),O,.81+.18*i((_-.5)*4.14)+.096*a(L*25+4*_)+.048*i(L*76))});for(let L=0;L<=36;L++)for(let _=0;_<=32;_++)g[p+L*33+_]=[_/32-3,L/36];for(let L of[0,1])for(let _=0;_<30;_++){let H=d((_+.5)/30,L);r.grid(2,1,(P,N)=>{r.point(H.clone().add(me(.008*N*i(_),-N*(.041+.01*a(_*5)),.012*(P-.5)+.008*a(_)*N)),_%3?15125917:8432293,.88-.2*N)})}let[I,w]=u,x=c(I,w),b=(m(I+.18,w)-m(I-.18,w))/.36,E=(m(I,w+.18)-m(I,w-.18))/.36;function v(L,_,H){let P=_*i(L),N=_*1.065*a(L);return me(I+P,x+H+P*b+N*E,w+N)}r.grid(16,40,(L,_,H,P)=>{let N=Bt*L,G=.233*_*(1+.029*a(3*N)+.016*i(5*N)),O=.016+_*_*(.023+.019*a(2*N+.6)+.017*a(N*3));r.point(v(N,G,O),P===16?13080658:15779444,(P%2?.84:1)*(.88+.08*a(11*N)+.13*_)),g[r.mark().vertex-1]=[.233*_-9,1.2*L]});let f=[[.119,.019],[.12,.032],[.116,.064],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],y=0;r.grid(f.length-1,36,(L,_,H,P)=>{let[N,G]=f[P],O=-Bt*L;!H&&P&&(y+=l(N-f[P-1][0],G-f[P-1][1]));let V=r.point(v(O,N*(1+.027*a(3*O)),G+.003*i(2*O)),P===1||P===2?9913399:15251816,.89+.085*a(O*19)+.08*i(O*5)+.1*_);P>2&&(g[V]=[y-8.7,1.2*L])});for(let L of[-1,1])r.grid(7,2,(_,H)=>{let P=2.53+L*H*.42;r.point(v(P,.115+.021*(_-.5)+.062*H,.061-.017*H+.009*a(5*H)),11227201,.9+.17*a(H*4))});let[B,C]=A,S=c(B,C)-.003,Q=[[.046,0],[.054,.009],[.06,.108],[.062,.111],[.061,.116],[.056,.116],[.055,.094],[.052,.091],[0,.091]];r.grid(Q.length-1,24,(L,_,H,P)=>{let[N,G]=Q[P],O=-Bt*L;r.point(me(B+N*i(O),S+G,C+N*a(O)),P>=7?9783584:P>=3&&P<=5?3431268:16773072,P<7?.94+.13*i(O)+.06*a(O):.72+.3*i(O))}),r.grid(12,7,(L,_)=>{let H=_*3.6-.24,P=L*Bt,N=.037+.009*i(P);r.point(me(B+.009*a(P),S+.057+N*i(H),C+.054+N*a(H)),16771013,.86+.16*i(P))}),Cv(r,n),Sv(r,n.kit,c,g);let k=-1.405,z=-.89;Mv(r,k,c(k,z)-.003,z);let R=r.finish("Tea on the fishing bank");R.position.set(e.x,0,e.z),R.castShadow=!0;let T=new Float32Array(R.geometry.attributes.position.count*2).fill(-1);T.set(h),g.forEach((L,_)=>T.set(L,2*_)),R.geometry.setAttribute("blanket",new Ee(T,2));let D=R.material;o(D);let M=D.onBeforeCompile,F=D.customProgramCacheKey.bind(D);return D.onBeforeCompile=(L,_)=>{M.call(D,L,_),L.uniforms.uTimber=Zo(),L.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket;`),L.fragmentShader=`varying vec2 vBlanket;
`+en+Iv+L.fragmentShader.replace("#include <color_fragment>",`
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
      }`)},D.customProgramCacheKey=()=>F()+"-blanket",R}function Cv(e,{net:t,log:n}){let{sin:o,cos:r}=Math,a=me(r(t.up),o(t.up),0),i=me(0,o(n.pitch),r(n.pitch));i.addScaledVector(a,-i.dot(a)).normalize();let l=a.clone().cross(i),m=me(t.butt.f,t.butt.y,t.butt.r),u=s=>m.clone().addScaledVector(a,s);e.tube(m,u(t.handle+.045),.017,.012,9791547),e.tube(m,u(.23),.021,.02,6636586);for(let s of[.01,.215,.87,.925,.952])e.tube(u(s),u(s+.012),.022,.022,14265703);let A=t.hoop*.5,c=u(t.handle+A);e.grid(48,8,(s,h,d,g)=>{let p=Bt*h,I=Bt*s,w=A+.014*r(I),x=c.clone().addScaledVector(a,w*r(p)).addScaledVector(i,w*o(p)).addScaledVector(l,.014*o(I));e.point(x,g%4===0?15057795:10843200,.87+.21*o(I)+.08*r(3*I))});for(let s of[-1,1])for(let h=0;h<14;h++){let d=(h-6.5)/7,g=Math.sqrt(1-d*d);e.grid(16,1,(p,I)=>{let w=(2*I-1)*g,x=d+(p-.5)*.014,b=.218*(1-w*w-d*d),E=c.clone().addScaledVector(a,A*.7071*(w+x)).addScaledVector(i,A*.7071*(w-x)*s);E.y-=b,e.point(E,s===1?12098153:8874570,.94-.9*b)})}}function Sv(e,t,n,o){let{sin:r,cos:a}=Math,i=t.yaw+.27,l=t.f+.012,m=t.r-.095,u=n(l,m),A=(p,I,w)=>{let x=p*a(i)-w*r(i),b=p*r(i)+w*a(i);return me(l+x,u+I+x*Math.tan(t.tiltF)+b*Math.tan(t.tiltR),m+b)},c=0;function s(p,I,w,x,b,E,v,f=0){let y=[],B=[x,b,E],C=B.indexOf(Math.max(x,b,E)),S=v!==h&&++c;for(let Q of[-.5,.5])for(let k of[-.5,.5])for(let z of[-.5,.5])y.push(A(p+Q*x*a(f)-k*b*r(f),I+k*b*a(f)+Q*x*r(f),w+z*E));for(let[Q,k,z,R,T]of[[0,1,2,3,.82],[4,6,5,7,1],[0,2,4,6,.86],[1,5,3,7,1.05],[2,3,6,7,1.19],[0,4,1,5,.64]])e.face(...[Q,k,z,R].map(D=>{let M=e.point(y[D],v,T),F=[D&4?.5:-.5,D&2?.5:-.5,D&1?.5:-.5].map((L,_)=>L*B[_]);return S&&(o[M]=[F[C]-20-c*.37%5,F[0]+F[1]+F[2]-F[C]+c*.119]),M}))}let h=13542229,d=9852985,g=14064221;s(0,.078,0,.302,.16,.51,7357482),s(0,.164,0,.296,.013,.494,5321250);for(let p of[-1,1]){for(let I=0;I<3;I++)s(.15*p,.038+I*.07,0,.022,.068,.52,[9918519,11627583,11100219][I]);s(.15*p,.217,0,.025,.012,.524,g),s(0,.114,.255*p,.3,.212,.023,d),s(0,.217,.255*p,.3,.014,.025,g),s(.191,.362,p*.249,.041,.298,.028,g,-.23),s(-.163,.105,p*.218,.008,.193,.027,5850170);for(let I of[.038,.165])e.tube(A(-.166,I,p*.218),A(-.172,I,p*.218),.006,.006,h,6);s(.145,.22,.175*p,.038,.025,.056,h)}s(.202,.362,0,.024,.3,.518,d,-.23),s(.221,.508,0,.052,.02,.52,g,-.23),s(-.17,.169,0,.018,.061,.052,h),s(-.182,.173,0,.012,.023,.031,7755321),s(-.012,.2,.018,.276,.058,.013,g);for(let[p,I,w]of[[-.05,-.15,6585974],[.064,-.077,11765842]])for(let[x,b,E,v]of[[.171,.012,.059,g],[.183,.068,.048,w],[.251,.01,.059,g],[.261,.002,.013,5714463]])e.tube(A(p,x,I),A(p,x+b,I),E,E,v,12);for(let p=0;p<3;p++){let I=p*.075-.075;e.tube(A(I,.199,.056),A(I,.199,.216),.006,.006,g,5),e.tube(A(I,.199,.081),A(I,.199,.135),.009,.031,16178867),e.tube(A(I,.199,.135),A(I,.199,.173),.031,.008,p===1?14719551:12273200)}}function Mv(e,t,n,o){let{sin:r,cos:a}=Math,i=15785138,l=3693920,m=7619623,u=[[.09,0,l],[.117,.01,l],[.132,.036,i],[.139,.107,i],[.125,.172,i],[.096,.197,i],[.102,.201,l],[.101,.21,l],[.09,.216,i],[.062,.23,i],[0,.235,i]];e.grid(u.length-1,28,(A,c,s,h)=>{let[d,g,p]=u[h],I=-A*Bt;e.point(me(t+d*a(I),n+g,o+d*r(I)),p,.91+.16*a(I)+.07*r(2*I))}),e.tube(me(t,n+.228,o),me(t,n+.256,o),.015,.019,m),e.blob(t,n+.261,o,.035,.015,.035,m),e.grid(12,12,(A,c)=>{let s=A*Bt,h=.052-.032*c+.006*c**12;e.point(me(t-.091-.144*c+.69*h*r(s),n+.073+.13*c-.021*r(Bt*c)+.73*h*r(s),o+h*a(s)),c>.95?l:i,.92+.14*r(s))}),e.tube(me(t-.235,n+.203,o),me(t-.237,n+.205,o),.019,.019,3944484),e.grid(28,8,(A,c)=>{let s=Math.PI*c,h=Bt*A,d=c>.33&&c<.67,g=d?.017:.006;e.point(me(t+a(h)*g,n+.15+(.209+g*r(h))*r(s),o+(.132+g*r(h))*a(s)),d?m:l,.91+.22*r(h))})}var wo={log:{len:1.44,r:.24,axisUp:.27,sink:.05},creel:{w:.5,d:.47},kit:{w:.62,d:.8},net:{hoop:.52,handle:.95,handleR:.014,rests:.62},rod:{len:2.6,butt:.12,rest:.62,hang:.32}},hn={creel:{f:-.05,r:-(wo.log.len/2+.4),yaw:.5},kit:{f:-1.05,r:-1.05,yaw:-.55}},Hl=(e,t,n)=>Math.max(t,Math.min(n,e));function Sd(e,t,n,o,r,a,i=.09){let l=Math.cos(o),m=Math.sin(o),u=[];for(let[g,p]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let I=g*a/2,w=p*r/2;u.push({lf:I,lr:w,g:e(t+I*l-w*m,n+I*m+w*l)})}let A=(u[1].g+u[2].g-(u[0].g+u[3].g))/(2*a),c=(u[2].g+u[3].g-(u[0].g+u[1].g))/(2*r),s=Hl(Math.atan(A),-i,i),h=Hl(Math.atan(c),-i,i),d=-1/0;for(let g of u)d=Math.max(d,g.g-(g.lf*Math.tan(s)+g.lr*Math.tan(h)));return{f:t,r:n,y:d,yaw:o,tiltF:s,tiltR:h}}function Md(e,t=.02){let n=wo.log,o={},r=(c,s)=>{let h=-1/0;for(let d=0;d<=8;d++){let g=c+(s-c)*d/8;h=Math.max(h,e(0,g))}return h},a=r(-n.len/2,0),i=r(0,n.len/2),l=a+n.axisUp-n.sink,m=i+n.axisUp-n.sink,u=Math.atan2(m-l,n.len/2),A=(l+m)/2;o.log={f:0,r:0,y:A-n.axisUp,pitch:u,axisY:A},o.seat={f:0,r:0,y:A+n.r},o.creel=Sd(e,hn.creel.f,hn.creel.r,hn.creel.yaw,wo.creel.w,wo.creel.d),o.kit=Sd(e,hn.kit.f,hn.kit.r,hn.kit.yaw,wo.kit.w,wo.kit.d);{let c=wo.net,s=-(n.len/2-c.hoop/2+.13),h=n.r+c.handleR,d=c.rests,g=Math.hypot(d,h),p=d,I=e(-p,s),w=A-I;for(let v=0;v<6;v++)p=Math.sqrt(Math.max(.01,g*g-w*w)),I=e(-p,s),w=A-I;let x=Math.atan2(w,p),b=Math.asin(Hl(h/g,-1,1)),E=x+b;o.net={butt:{f:-p,r:s,y:I},up:E,toward:1,hoop:c.hoop,handle:c.handle,reach:d,contact:{f:-p+d*Math.cos(E),y:I+d*Math.sin(E)}}}{let c=wo.rod,s=.62,h={f:.35,r:s},d={f:1.4,r:s+.28},g=e(h.f,h.r),p=e(d.f,d.r),I={f:h.f-.05,r:h.r-.01,y:g+c.butt},w={f:d.f,r:d.r,y:p+c.rest},x=Math.hypot(w.f-I.f,w.r-I.r),b=w.y-I.y,E=Math.atan2(b,x),v=Math.atan2(w.r-I.r,w.f-I.f),f=Math.hypot(x,b)/c.len,y=C=>{let S=C*c.len,Q=Math.max(0,C-f),k=.06*Q*Q/(1-f)**2;return{f:I.f+Math.cos(E)*Math.cos(v)*S,r:I.r+Math.cos(E)*Math.sin(v)*S,y:I.y+Math.sin(E)*S-k}};o.rod={butt:I,pitch:E,az:v,atRest:f,len:c.len,at:y,tip:y(1)},o.rests=[h,d].map((C,S)=>{let Q=Math.hypot(C.f-I.f,C.r-I.r)/Math.cos(E)/c.len,k=y(Q),z=S?p:g;return{f:k.f,r:k.r,g:z,u:Q,h:k.y-z-(S?.0105:.0155)}});let B=o.rod.tip;o.float={f:B.f,r:B.r,y:B.y-c.hang},o.line={pts:[B,{f:B.f,r:B.r,y:o.float.y+.14}]}}return o}var{sin:Et,cos:mo,PI:Do,min:Xs,max:ra,abs:$s}=Math,rn=Do*2,_n=(e,t,n)=>new X(e,t,n),Js=(e,t,n)=>e+(t-e)*n,na=(e,t,n)=>{let o=Xs(1,ra(0,(n-e)/(t-e)));return o*o*(3-2*o)},Qd=0,Rd=1,Rc=3,Nl=4,Qv=5,kd=6,Pl=7,Rr=wo.log.len/2,Rv=wo.log.r,kv=e=>-Rr+.03+.014*Et(2*e+.6)+.008*Et(5*e+2),Tv=e=>Rr-.026+.01*Et(4*e)+.006*Et(9*e+1);function Td(e,t){let n=ra(0,mo(t)),o=ra(0,-mo(t)),r=ra(0,e),a=na(2.35,2.05,$s(t))*na(-.2,-.12,e)*na(.62,.56,e),i=1-.75*a,l=ra(na(-.012,.012,kv(t)-e),na(-.012,.012,e-Tv(t)));return Rv+.01*r+.08*r*r+.014*n*na(-.45,-.1,e)+.024*o*o-.01*l-.009*a*na(.35,.9,$s(t))+i*(.005*Et(3*t+1.3+e*2.1)+.003*Et(5*t-e*3.4)+(1-l)*.005*Et(t*23+2.2*Et(e*7+t*2))*(.4+.6*Et(e*11+t*5)**2))}var Gl={r:.24,rim:.375,lid:.05,stakes:28,rows:29},Qr=e=>{let t=e/Gl.rim;return Js(.176,.214,t)+.064*Et(Do*Xs(1,t**.8))**.9-.006};function Dv(e){let t=Yi(),n=e.log.pitch,o=_n(0,Et(n),mo(n)),r=_n(0,mo(n),-Et(n)),a=_n(0,e.log.axisY,0),i=(x,b,E)=>{let v=a.clone().addScaledVector(o,x).addScaledVector(r,E*mo(b));return v.x+=E*Et(b),[v.x,v.y,v.z]},l=e.creel,m=_n(mo(l.yaw),Math.tan(l.tiltF),Et(l.yaw)).normalize(),u=_n(-Et(l.yaw),Math.tan(l.tiltR),mo(l.yaw)).normalize(),A=u.clone().cross(m).normalize(),c=m.clone().cross(A).normalize(),s=c.clone().cross(A),h=(x,b,E)=>{let v=_n(l.f,l.y,l.r).addScaledVector(c,b*mo(x)).addScaledVector(A,E).addScaledVector(s,b*Et(x));return[v.x,v.y,v.z]},d=Math.atan2(-s.x*.85-s.z*-.3,-c.x*.85-c.z*-.3),g=x=>{let b=(S,Q,k)=>{let z=t.count;return t.net(S,Q,k),z};t.id=0,b(x?40:8,x?68:16,(S,Q)=>{let k=Js(-Rr,Rr,Q),z=S*rn-Do;t.put(i(k,z,Td(k,z)),k,z,Qd)});for(let S of[-1,1])t.id=S<0?0:1,t.net(x?3:1,x?48:16,(Q,k)=>{let z=Q*rn*-S-Do,R=Td(S*Rr,z)*k;t.put(i(S*(Rr+.0012*(1-k)*Et(z*3)),z,R),R*Et(z),R*mo(z),Rd)});{let S=[-.34,2.36,.19],Q=_n(...i(-.42,2.36,.6)).sub(_n(...i(...S))).normalize(),k=i(...S),z=x?16:6;t.id=2,t.turned(k,[Q.x,Q.y,Q.z],[[0,.06],[.045,.05],[.07,.041],[.11,.037],[.15,.036]],Qd,z,R=>1+.05*Et(3*R+1)),t.id=3,t.turned(k,[Q.x,Q.y,Q.z],[[.15,.036],[.1515,.018],[.151,2e-4]],Rd+.5,z)}let{rim:f,stakes:y,rows:B}=Gl;t.id=0,t.net(x?6:3,x?28:12,(S,Q)=>{let k=Js(.004,f,Q);t.put(h(-S*rn,Qr(k)-.0085,k),S,Q,x?Qv:Rc+.5)});let C=S=>f+.01+Gl.lid*(1-(S/.222)**2);if(!x)t.net(3,12,(S,Q)=>{let k=.226*(1-Q);t.put(h(-S*rn,k,C(k)),S,Q,Rc+.5)});else{let S=(f-.016)/B,Q=2,k=2,z=(D,M,F,L,_,H)=>{t.id=D,t.net(Q,L,(P,N)=>{let G=P*rn,O=mo(Do*(y*P+D)),V=(N-.5)*Do,[J,U,W,q]=F,ee=H*O;t.put(h(-G,J(U)+(W?ee+.0052*mo(V):_*Et(V)*.5),U+(W?Et(V)*_*.56:0)+(W?0:ee+.005*mo(V))),P*J(U)*rn,N,Rc+.49*(.5+.5*O))})};for(let D=0;D<B;D++)z(D,0,[Qr,.01+S*(D+.5),1,0],y*k,S,.0042);for(let D=0;D<y;D++){let M=-D/y*rn;t.id=D,t.cord(Array.from({length:6},(F,L)=>{let _=.004+(f-.004)*L/5;return h(M,Qr(_),_)}),.004,Nl,4)}for(let[D,M,F,L]of[[Qr(f)-.001,f+.001,.0068,15],[.224,f+.014,.0056,14]])for(let _=0;_<3;_++)t.id=40+_,t.cord(Array.from({length:73},(H,P)=>{let N=P/72*rn,G=N*L+_*rn/3;return h(-N,D+F*.72*mo(G),M+F*.72*Et(G))}),F*.78,Nl,3);for(let D=0;D<12;D++){let M=.216-D*.0172;t.id=60+D,t.net(2,y*k,(F,L)=>{let _=F*rn,H=mo(Do*(y*F+D)),P=(L-.5)*Do,N=ra(.002,M+Et(P)*.0098);t.put(h(-_,N,C(M)+.0034*H*Xs(1,M/.06)+.0046*mo(P)+(M-N)*.3),F*M*rn,L,Rc+.49*(.5+.5*H))})}for(let D=0;D<2;D++)t.id=80+D,t.cord(Array.from({length:33},(M,F)=>{let L=F/32,_=.01+.056*Et(Do*L)**.62,H=(L-.5)*.17,P=L*26+D*Do,N=d+Do/2,G=.0052*mo(P),O=C($s(H))-.008+_+.0052*Et(P);return h(N+Math.atan2(G,H),Math.hypot(H,G),O)}),.0052,Nl,5);let R=(D,M,F,L)=>{t.id=L;let _=D.length-1,H=0,P=D.map(N=>_n(...N));t.net(_,5,(N,G,O,V)=>{let J=P[Xs(_,V+1)].clone().sub(P[ra(0,V-1)]).normalize(),U=_n(l.f,l.y+.2,l.r),W=P[V].clone().sub(U);W.addScaledVector(J,-W.dot(J)).normalize();let q=J.clone().cross(W);!O&&V&&(H+=P[V].distanceTo(P[V-1]));let[ee,oe]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][O],ae=P[V].clone().addScaledVector(q,ee*M).addScaledVector(W,oe);t.put([ae.x,ae.y,ae.z],H,ee,F)})},T=[];for(let D=0;D<=26;D++){let M=Js(-.222,.222,D/26);T.push(h(M<0?d+Do:d,$s(M),C($s(M))+.0105))}for(let D of[-.017,0,.02,.045,.073,.099,.121]){let M=f-D;T.push(h(d,Qr(Xs(M,f))+(D<.005?.015:.0118)+(D>.11?.003:0),M))}R(T,.0135,kd,0);{let D=f-.063,M=Qr(D)+.015,F=.0205/M,L=[[-F,-.0125],[F,-.0125],[F,.0125],[-F,.0125],[-F,-.0125]];t.id=0,t.cord(L.map(([_,H])=>h(d+_,M,D+H)),.0021,Pl,6),t.cord([[-F*.1,.0125],[0,0],[F*.05,-.014]].map(([_,H])=>h(d+_,M+.0022,D+H)),.0014,Pl,5)}R(Array.from({length:41},(D,M)=>{let F=M/40,L=d+Js(-1.62,1.5,F),_=f-.017-.225*Et(Do*F)**.75-.018*F;return h(L,Qr(_)+.011+.006*Et(Do*F),_)}),.0125,kd,1);for(let[D,M]of[[d-1.62,f-.017],[d+1.5,f-.035]])t.id=1,t.cord(Array.from({length:17},(F,L)=>{let _=L/16*rn;return h(D+mo(_)*.0165/.22,Qr(M)+.0125,M+Et(_)*.0165)}),.0023,Pl,6)}};g(!0);let p=t.index.length;g(!1);let I=t.mesh("","",null,"","").geometry,w=I.index.array;return{geometry:I,near:new Ee(w.slice(0,p),1),far:new Ee(w.slice(p),1)}}function Dd(e,t,n){let{geometry:o,near:r,far:a}=Dv(t),i=new pt({side:ot,fog:!0});o.setIndex(r),i.name="log-and-creel",n(i);let l=i.onBeforeCompile,m=i.customProgramCacheKey.bind(i);i.onBeforeCompile=(A,c)=>{l.call(i,A,c),A.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCamp = vec4(made, own); vCampAt = position; vCampN = normal;`),A.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+zv+A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},i.customProgramCacheKey=()=>m()+"|log-and-creel";let u=new ye(o,i);return u.name="The log and the creel",u.position.set(e.x,0,e.z),u.castShadow=!0,u.receiveShadow=!1,u.userData.lod={near:r,far:a,on:"near"},u}var zv=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }

float cwBark(vec2 q) { return .64 * cwNoise(q * vec2(2.3, 25.)) + .36 * cwNoise(q * vec2(5.2, 49.) + 11.); }
vec3 campWood(vec3 p, vec3 n, vec4 m) {
  float kind = floor(m.z + .001), part = m.z - kind, id = floor(m.w + .5), px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.0022, .0100, px); vec3 c;
  if (kind < .5) {
    float x = m.x, a = m.y, stub = step(1.5, id); if (stub > .5) { x = m.y + 3.; a = m.x * 1.2; } vec2 q = vec2(x, a * .245); float ragged = .030 * (cwNoise(q * vec2(26., 60.)) - .5);
    float to = -${(Rr-.03).toFixed(3)} + .014 * sin(2. * a + .6) + .008 * sin(5. * a + 2.), from_ = ${(Rr-.026).toFixed(3)} + .010 * sin(4. * a) + .006 * sin(9. * a + 1.), edge = max(to - x, x - from_) + ragged * .35; if (stub > .5) edge = -.2;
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
`;var _v=e=>.8*Math.min(1,5/Math.max(e,.1)),Ct={x:42.45,z:-12.6},Ln={x0:Ct.x-4.5,x1:Ct.x+9.5,z0:Ct.z-12,z1:Ct.z+12},zd=wo.log.len/2,mn={f:.42,r:.32,w:.28},Wl={f:2.6,r:.15,w:.45},Zs=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,Lv=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${Ct.x.toFixed(3)}, ${Ct.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-zd).toFixed(3)}), vec2(0.0, ${zd.toFixed(3)})) - ${(wo.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${Zs(hn.creel)}), dKit = length(q - ${Zs(hn.kit)});
  float dPath = stationSeg(q, vec2(${mn.f}, 0.0), vec2(${Wl.f}, ${Wl.r})) - ${Wl.w};
  vec2 rug = abs(q - ${Zs(nn)}) - vec2(${nn.halfF}, ${nn.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${mn.f}, ${-mn.r}), vec2(${mn.f}, ${mn.r})) - ${mn.w},
              min(dRug,min(dCreel - ${(wo.creel.w/2+.02).toFixed(3)}, dKit - ${(wo.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,Ol=(e,t,n,o,r,a)=>{let i=r-n,l=a-o,m=Math.max(0,Math.min(1,((e-n)*i+(t-o)*l)/(i*i+l*l)));return Math.hypot(e-n-i*m,t-o-l*m)};function Fv(e,t){let n=Ol(e,t,mn.f,-mn.r,mn.f,mn.r)-mn.w,o=Ol(e,t,-.21,.55,2.3,-.09)-.18,r=Ol(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,r)+.08)/.5)))}var Hv="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",_d="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",Ld="// STATION_ROOT_SCALE";function Fd({scene:e,light:t,water:n=.02,time:o={value:0}}){let r=(b,E,v)=>new X(Ct.x+b,E,Ct.z+v),a=[],l=Math.ceil((Ln.x1-Ln.x0)/.5),m=Math.ceil((Ln.z1-Ln.z0)/.5),u=Array.from({length:l*m},()=>[]),A=(b,E)=>[Math.floor((b-Ln.x0)/.5),Math.floor((E-Ln.z0)/.5)];function c(b){let E=b.geometry.attributes.position,v=b.geometry.index;if(!E)return;b.updateWorldMatrix(!0,!1);let f=[new X,new X,new X],y=v?v.count:E.count;for(let B=0;B<y;B+=3){for(let F=0;F<3;F++)f[F].fromBufferAttribute(E,v?v.getX(B+F):B+F).applyMatrix4(b.matrixWorld);let C=Math.min(f[0].x,f[1].x,f[2].x),S=Math.max(f[0].x,f[1].x,f[2].x),Q=Math.min(f[0].z,f[1].z,f[2].z),k=Math.max(f[0].z,f[1].z,f[2].z);if(S<Ln.x0||C>Ln.x1||k<Ln.z0||Q>Ln.z1)continue;let z=a.length;a.push(f.map(F=>[F.x,F.y,F.z]));let[R,T]=A(C,Q),[D,M]=A(S,k);for(let F=Math.max(0,R);F<=Math.min(l-1,D);F++)for(let L=Math.max(0,T);L<=Math.min(m-1,M);L++)u[L*l+F].push(z)}}function s(b,E,v=!1){let[f,y]=A(b,E);if(f<0||y<0||f>=l||y>=m)return v?n:null;let B=-1/0,C=1/0,S=n;for(let Q of u[y*l+f]){let[k,z,R]=a[Q],T=(z[2]-R[2])*(k[0]-R[0])+(R[0]-z[0])*(k[2]-R[2]);if(Math.abs(T)>1e-12){let D=((z[2]-R[2])*(b-R[0])+(R[0]-z[0])*(E-R[2]))/T,M=((R[2]-k[2])*(b-R[0])+(k[0]-R[0])*(E-R[2]))/T,F=1-D-M;D>=-1e-6&&M>=-1e-6&&F>=-1e-6&&(B=Math.max(B,D*k[1]+M*z[1]+F*R[1]))}if(v)for(let D of a[Q]){let M=(D[0]-b)**2+(D[2]-E)**2;M<C&&(C=M,S=D[1])}}return B>-1/0?B:v?S:null}let h=(b,E)=>s(b,E,!0),d=(b,E=16777215)=>{let v=new pt({map:b,color:E,side:ot,fog:!0});return t(v),v},g=(b,E)=>{let v=[],f=[],y=[],B=[],C=new X,S=new Qa;for(let R of E)R.updateMatrixWorld(!0),R.traverse(T=>{if(!T.isMesh)return;let{position:D,normal:M,color:F}=T.geometry.attributes,L=v.length/3,_=T.material.color;S.getNormalMatrix(T.matrixWorld);for(let H=0;H<D.count;H++)v.push(...C.fromBufferAttribute(D,H).applyMatrix4(T.matrixWorld)),f.push(...C.fromBufferAttribute(M,H).applyMatrix3(S).normalize()),y.push(_.r*(F?F.getX(H):1),_.g*(F?F.getY(H):1),_.b*(F?F.getZ(H):1));for(let H of T.geometry.index.array)B.push(L+H);T.geometry.dispose()});let Q=new Je;Q.setIndex(B),Q.setAttribute("position",new Ne(v,3)),Q.setAttribute("normal",new Ne(f,3)),Q.setAttribute("color",new Ne(y,3));let k=d(null);k.vertexColors=!0;let z=new ye(Q,k);return z.name=b,z},p=new Pt;p.name="fishing_station";async function I(){if(!a.length)return console.warn("station: no turf sampled round the seat"),null;let b=Md((L,_)=>h(Ct.x+L,Ct.z+_),n);p.add(x.seat=Dd(Ct,b,t));let E=x1({material:L=>new pt({...L,fog:!0}),light:t});E.draw((L,_)=>{let H=b.rod.at(L);return _.set(Ct.x+H.f,H.y,Ct.z+H.r)});let v=new Pt,f=new pt({color:7230779}),y=b.rod.az,B=new X(-Math.sin(y),0,Math.cos(y));for(let L of b.rests){let _=r(L.f,L.g+L.h,L.r),H=new ye(new $o(.011,.014,L.h+.1,6),f);H.position.copy(_).add(new X(0,-(L.h+.1)/2,0)),v.add(H);for(let P of[-1,1]){let N=new X(0,1,0).addScaledVector(B,P*.75).normalize(),G=new ye(new $o(.006,.009,.07,5),f);G.position.copy(_).addScaledVector(N,.035),G.quaternion.setFromUnitVectors(new X(0,1,0),N),v.add(G)}}let C=new JA(new Je().setFromPoints(b.line.pts.map(L=>r(L.f,L.y,L.r))),new jA({color:15920868,transparent:!0,opacity:.8,fog:!0})),S=r(b.line.pts[0].f,b.line.pts[0].y,b.line.pts[0].r),Q=new X;C.onBeforeRender=(L,_,H)=>{C.material.opacity=_v(Q.setFromMatrixPosition(H.matrixWorld).distanceTo(S))};let k=new ye(v1(12),new pt({color:16777215})),z=b.line.pts[1];k.scale.setScalar(nl),k.position.copy(r(z.f,z.y-g1*nl,z.r));let R=E.group.children[0];E.group.remove(R);let T=g("rod_fittings",[E.group,k]),D=g("rod_rests",[v]);for(let L of[R,T,D])L.castShadow=!0;R.frustumCulled=!0,p.add(R,T,D,C),x.resting=[R,T,C];let M=[],F=[];for(let L of a){let _=L.map(H=>Fv(H[0]-Ct.x,H[2]-Ct.z));if(!(Math.max(..._)<.01&&!L.some(H=>Math.abs(H[0]-Ct.x)<2.2&&Math.abs(H[2]-Ct.z)<2.1)))for(let H=0;H<3;H++)M.push(L[H][0],L[H][1]+.012,L[H][2]),F.push(_[H])}if(M.length){let L=new Je;L.setAttribute("position",new Ne(M,3)),L.setAttribute("aWorn",new Ne(F,1)),L.computeVertexNormals();let _=new pt({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(_);let H=_.onBeforeCompile,P=_.customProgramCacheKey.bind(_);_.onBeforeCompile=(G,O)=>{H.call(_,G,O),G.vertexShader=`attribute float aWorn; varying float vWorn; varying vec2 vWornXZ;
`+G.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz;`),G.fragmentShader=`varying float vWorn; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+G.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${Ct.x},${Ct.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${Zs(nn)}) - vec2(${nn.halfF},${nn.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${Zs(hn.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact);`)},_.customProgramCacheKey=()=>P()+"|worn";let N=new ye(L,_);N.renderOrder=1,p.add(N)}return x.picnic=Cd(Ct,h,b,t),p.add(Id(Ct,h,n,t,o),x.picnic),e.add(p),x.picnic.updateWorldMatrix(!0,!1),x.layout=b,console.info(`station: seat ${b.seat.y.toFixed(2)} m (${(b.seat.y-h(Ct.x,Ct.z)).toFixed(2)} over the turf), log pitched ${(b.log.pitch*57.3).toFixed(1)} deg, net at ${(b.net.up*57.3).toFixed(0)} deg, rod ${(b.rod.pitch*57.3).toFixed(0)} deg, ${a.length} turf triangles`),b}function w(b,E=()=>null){let v=0,f=(B,C)=>{if(!B||B.userData.station)return;B.userData.station=!0;let S=B.onBeforeCompile,Q=B.customProgramCacheKey.bind(B);B.onBeforeCompile=(k,z)=>{S.call(B,k,z);for(let[R,T]of C){if(!k.vertexShader.includes(R)){console.warn("station: meadow anchor missing in",B.name||B.type,R);continue}k.vertexShader=k.vertexShader.replace(R,R+T)}k.vertexShader=Lv+k.vertexShader,C[0][0]===Ld&&k.fragmentShader?.includes("vEntryRest")&&(k.fragmentShader=k.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${Ct.x}, ${Ct.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},B.customProgramCacheKey=()=>Q()+"|station",B.needsUpdate=!0,v++},y=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return b.traverse(B=>{if(!B.isMesh)return;let C=B.material?.name||"";if(/blade/i.test(C))for(let S of[B.material,E(B.material)])f(S,[[Ld,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[Hv," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(C)&&(f(B.material,[[_d,y]]),f(B.customDepthMaterial,[[_d,y]]))}),v}let x={sampleGround:c,build:I,clearMeadow:w,ground:h,turfAt:s,group:p,layout:null,resting:[],SEAT:Ct,footprint:{...Ct,rug:nn,creel:hn.creel}};return x}var Hd=`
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
`;var{sin:Nd,cos:Ul,tan:Nv,abs:Pv,min:kc,max:Gv}=Math,_t=(e,t,n)=>new X(e,t,n),ns=.3176,Tc=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),Pd=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),nr={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},kr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},Jt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},rr={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},Wv=90,Ov=Br;function Gd(e=_t(1,1,1),t=!1,n=()=>Jt.foot){let{piece:o,bolt:r,mesh:a}=_a(e,t,Wv),i=_t(1,0,0),l=_t(0,Ul(ns),-Nd(ns));Tc.forEach((c,s)=>o(1+s,_t(-c.l+.004*s,c.y,c.z),_t(c.l-.003*s,c.y,c.z),_t(0,0,1),c.w,c.t,{r:.014,rows:26,dark:(h,d,g,p)=>{let I=p>.3?s<2:p<-.3?s>0:!1,w=(d+c.t)/(2*c.t);return(I?1-.72*kc(1,w*1.8):1)*(d>0?.72:1)}})),Pd.forEach((c,s)=>o(4+s,_t(-c.l,c.y,c.z),_t(c.l,c.y,c.z),l,c.w,c.t,{r:.014,rows:s?26:46,dark:(h,d,g,p)=>p<-.3&&s<2?.62:p>.3&&s>0?.8:1}));for(let c of[-1,1]){let s=Nv(ns),h=d=>_t(c*nr.x,d,nr.z0-s*1.013*d);o(c>0?7:8,h(nr.y[0]),h(nr.y[1]),i,nr.w,nr.t,{rows:14,r:.013,dark:(d,g,p,I,w)=>((nr.y[0]+nr.y[1])/2+p*Ul(ns)<-.1?.72:1)*(w<-.3||w>.3?1:.94)}),o(c>0?9:10,_t(c*kr.x,kr.y,kr.z[0]),_t(c*kr.x,kr.y,kr.z[1]),i,kr.w,kr.t,{rows:8,dark:()=>.62}),Jt.z.forEach(([d,g],p)=>{let I=E=>_t(c*Jt.x,E,d+g*(Jt.from-E)),w=()=>{let E=Jt.foot;for(let v=0;v<4;v++)E=Gv(Jt.foot-.6,kc(Jt.foot,n(c*Jt.x,d+g*(Jt.from-E))-.05));return E},x=w(),b=I(Jt.top).distanceTo(I(x))/2;o(11+p*2+(c>0?0:1),I(Jt.top),I(x),i,Jt.w,Jt.t,{rows:8,r:.013,dark:(E,v,f)=>.66+.34*kc(1,(f+b)/.1)})}),o(c>0?15:16,_t(c*rr.x,rr.y,rr.z[0]),_t(c*rr.x,rr.y,rr.z[1]),i,rr.w,rr.t,{rows:7,r:.01,caps:[0,0],dark:(d,g,p)=>.7+.3*kc(1,(.2875-Pv(p)-.055)/.05)})}let m=0,u=_t(0,Nd(ns),Ul(ns));for(let c of[-1,1]){for(let[s,h]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let d of h)r(_t(c*(.872+.006*Ov(m)),Tc[s].y+Tc[s].t-4e-4,Tc[s].z+d),_t(0,1,0),m++);Pd.forEach((s,h)=>{for(let d of h<2?[-.055,.055]:[0])r(_t(c*nr.x,s.y,s.z).addScaledVector(l,d).addScaledVector(u,s.t-4e-4),u,m++)});for(let s of[-.288])for(let[h,d]of Jt.z)r(_t(c*(Jt.x+Jt.w-4e-4),s,h+d*(Jt.from-s)),_t(c,0,0),m++);for(let s of[-.119,.426])r(_t(c*(Jt.x+Jt.w-4e-4),rr.y,s),_t(c,0,0),m++)}let A=a();return A.computeBoundingSphere(),A.boundingBox=new ft(_t(-1.081,-.841,-.567),_t(1.08,.839,.564)).applyMatrix4(new je().makeScale(1/e.x,1/e.y,1/e.z)),A}var Wd=La+`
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
`;function Od(e,t,n,o,r){e.onBeforeCompile=a=>{Object.assign(a.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),a.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Wd+o+a.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-v759"}function Dc(e,t,n){let{x:o,z:r,plate:a,arm:i,hood:l,glass:m,cage:u,foot:A,end:c}=t;e.userData.lantern=t;let s=e.onBeforeCompile,h=e.customProgramCacheKey.bind(e),d="-lantern-v647-"+JSON.stringify(t),g=Math.tan(Math.PI/(n?6:8)).toFixed(7);e.customProgramCacheKey=()=>h()+d,e.onBeforeCompile=(p,I)=>{s(p,I),p.uniforms.uGardenBrush=ho(),p.vertexShader=`varying vec4 vLantern;
`+p.vertexShader.replace("#include <project_vertex>",`
      vLantern=vec4(0.);
      if(gl_VertexID>=${a} && gl_VertexID<${c}){
        float part=gl_VertexID<${i}?1.:gl_VertexID<${l}?2.:gl_VertexID<${m}?3.:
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
      #include <opaque_fragment>`)}}var Uv=[2.377,1.745,-8.098],qv=e=>e.toFixed(3),rs=`
vec3 porchLight(vec3 p,vec3 n,float away){
  vec3 to=vec3(${Uv.map(qv).join(",")})-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away));
}
`;var{abs:aa,sin:as,cos:Ud,pow:qd,max:ei}=Math;function Vd(e){let t=0;for(let n=0;n<e.count;n++){if(aa(e.getY(n))>.002)continue;let o=e.getX(n),r=e.getZ(n),a=vt.x[o<0?0:1],i=vt.z[r<0?0:1];aa(o-a)>.17||aa(r-i)>.13||(e.setX(n,a+(o<0?.082:-.082)),e.setZ(n,i+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function Kd(e,t,n){let i=[],l=[],m=[];function u(d,g,p,I,w){let x=d*e*.5,b=g*n*.5,E=aa(x),v=aa(b),f=.082,y=ei(0,E-e*.5+f),B=ei(0,v-n*.5+f),C=1-f/ei(f,Math.sqrt(y*y+B*B)),S=Math.exp(-10*(x-.034)*(x-.034)),Q=qd(ei(0,g),6),k=(H,P)=>ei(0,1-aa(x-H)/P),z=Q*(.023*k(-.49,.094)+.012*k(-.254,.042)+.027*k(.49,.061)+.009*k(.394,.092)),R=.0029*as(17*x+7*b)+.002*as(4*x-22*b+.7),T=qd(aa(d),6),D=t*.5-I+R-.007*S-.003*Q-z*w,M=.0023*Ud(32*x+3*b)+.003*as(12*x+7*b),F=x-d*(p+y*C)-d*T*(.006+.008*Ud(14*b)+.002*as(19*b+D*74)),L=b-g*(p+B*C)-Q*(.006+.01*S+M+z*w*.69);i.push(F,D,L);let _=(.94+.027*as(16*x+3*g)+.034*as(3*x-8*b)+S*.106)*(1-.27*z/.024)*(1+.092*w);return l.push(.52*_,.437*_,.32*_),i.length/3-1}for(let d=0;d<=16;d++)for(let g=0;g<=36;g++){let p=u(2*g/36-1,2*d/16-1,.034,0,0);!g||!d||(g===1&&d===1||g===36&&d===16?m.push(p-37-1,p-1,p,p-37-1,p,p-37):m.push(p-37-1,p-1,p-37,p-37,p-1,p))}let A=[];for(let d=0;d<36;d++)A.push(d);for(let d=0;d<16;d++)A.push(d*37+36);for(let d=36;d>0;d--)A.push(592+d);for(let d=16;d>0;d--)A.push(d*37);let c=A;for(let[d,g,p]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let I=A.map(w=>u(2*(w%37)/36-1,2*Math.floor(w/37)/16-1,d,g,p));for(let w=0;w<I.length;w++){let x=(w+1)%I.length;m.push(c[w],c[x],I[w],c[x],I[x],I[w])}c=I}let s=u(0,0,0,t,0);for(let d=0;d<c.length;d++)m.push(c[d],c[(d+1)%c.length],s);let h=new Je;return h.setAttribute("position",new Ne(i,3)),h.setAttribute("color",new Ne(l,3)),h.setIndex(m),h.computeVertexNormals(),h}function Yd(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=ho(),o.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var jd=`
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
}`;var Vv=`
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
}`,Kv=`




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
}`;function zc(e,t,n,o,r,a=null,i=!1){let l=i&&e.userData?.lantern;e.onBeforeCompile=m=>{Object.assign(m.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),i&&(m.uniforms.uTimber=Zo(),m.vertexShader=`varying vec3 vPlank;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),m.fragmentShader=`uniform mat4 modelMatrix;
`+rs+en+jd+Kv+Vv+`varying vec3 vPlank;
`+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vPlank.z< -7.766&&vPlank.z> -8.72&&abs(vPlank.x-1.466)<.951&&vPlank.y<.254){
          diffuseColor.rgb=stepOak(vPlank,diffuseColor.rgb);
        }else if(vPlank.z < -7.5 && vPlank.y>.26${l?" && vLantern.w<.5":""}){
          vec2 cut, along=rearGrain(vPlank,cut);
          #ifdef USE_MAP
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))diffuseColor.rgb=wornOak(diffuseColor.rgb,texture2D(map,vMapUv,3.1).rgb*diffuse,vMapUv,vPlank,vGardenNormal);
          else
          #endif
          diffuseColor.rgb=timberFinish(diffuseColor.rgb,along,cut.x)*cut.y;
        }`)),i&&(m.uniforms.uGardenBrush=ho()),a&&(m.uniforms.uSillFlowerDetail={value:a},m.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),m.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+m.fragmentShader),m.vertexShader=m.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),m.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+m.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),m.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+o+m.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uGardenSun,uGardenLive));
      float facing=sceneFacing(vGardenNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uGardenLive);
      outgoingLight=diffuseColor.rgb*(.72+.60*facing*visibility)*sceneShadowContrast(facing*visibility);
      ${i?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${a?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!a+"-"+i,l&&Dc(e,l,!1)}var Yv=`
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
`;function Jd(e,t,n,o){let r=e.onBeforeCompile,a=e.customProgramCacheKey.bind(e);e.onBeforeCompile=i=>{r(i),e.isMeshDepthMaterial||P1(i),Object.assign(i.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:n,uSillWorldToLocal:{value:o}}),i.vertexShader=Yv+i.vertexShader,i.vertexShader=i.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),i.vertexShader=i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>a()+"-sill-wind-v369g"}var jv=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],Jv=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),Eo=new Set(jv.filter(e=>!Jv.has(e))),Xd=[...Eo].map(e=>{let t="LOOK_"+e.toUpperCase();return`#ifndef ${t}
#define ${t}
#endif
`}).join("");var ia=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }


float hwNear(){
  float d=1./gl_FragCoord.w;
  return .104*(1.-smoothstep(60.,65.,d))+.77*(1.-smoothstep(9.,44.,d));
}
`,sa=16,pn={rect:{value:Array.from({length:sa},()=>new bt(0,0,-1,-1))},no:{value:new Float32Array(sa)},span:{value:Array.from({length:4},()=>new Ce(0,0))},kind:{value:new Float32Array(sa)},n:0},ti=[];function $d(e,t=!1,n=-3.52,o=1.47){if(pn.n>=sa)return;let r=e.max.x-e.min.x,a=e.max.z-e.min.z,i={rect:null,wall:0,kind:t?1:0,no:pn.n++};a<r?(i.rect=[e.min.x,e.min.y,e.max.x,e.max.y],i.wall=e.min.z>n?0:1):(i.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],i.wall=e.min.x<o?2:3),ti.push(i),ti.sort((l,m)=>l.wall-m.wall||l.no-m.no),ti.forEach((l,m)=>{pn.rect.value[m].fromArray(l.rect),pn.kind.value[m]=l.kind,pn.no.value[m]=l.no}),pn.span.value.forEach((l,m)=>l.set(ti.filter(u=>u.wall<m).length,ti.filter(u=>u.wall<=m).length))}var Zd=`uniform vec4 uHwOpen[${sa}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${sa}], uHwOpenKind[${sa}];
`,eh=`{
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
}`,th=`{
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
}`,oh=`{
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
}`,nh=`{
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
}`,Xv=`
vec3 oiledPlank(vec3 c,float mean,vec2 p,float id,float fine){
  float art=clamp(dot(c,vec3(.2126,.7152,.0722))/mean,.30,1.45), shift=17.*id;
  float sway=.010*sin(p.y*2.3+id*1.9)+.006*hwNoise(vec2(p.y*3.1,id*5.));
  float figure=hwNoise(vec2((p.x+sway)*46.+shift,p.y*.9+id*3.)), pores=hwNoise(vec2((p.x+sway)*620.+shift,p.y*9.)), wash=hwNoise(vec2(p.x*9.+shift,p.y*1.7+id));
  vec3 oak=mix(vec3(.300,.098,.022),vec3(.640,.270,.072),clamp(.62+.30*(figure-.5)+.26*(wash-.5)+.26*(hwNoise(vec2(id*7.3,2.1))-.5),0.,1.));
  oak*=1.-.12*fine*smoothstep(.62,.92,pores);
  return oak*1.4*mix(1.,art,.34);
}
`,$v=`{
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
}`;function rh(e,t){let n=new Ce(t.x[1]-t.x[0],t.side*(t.y[1]-t.y[0])),o=`
  if(vDoorEye.z*uDoorSize.y>0.)diffuseColor.rgb*=1.+3.4*porchLight(vec3(${t.x[0].toFixed(3)}+vMapUv.x*uDoorSize.x,${t.y[1].toFixed(3)}-vMapUv.y*abs(uDoorSize.y),-7.700),vec3(0.,0.,-1.),1./gl_FragCoord.w);`;e.onBeforeCompile=r=>{r.uniforms.uTimber=Zo(),r.uniforms.uDoorSize={value:n},r.vertexShader=`varying vec3 vDoorEye;
`+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 fromLeaf=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
      vDoorEye=vec3(dot(fromLeaf,normalize(modelMatrix[0].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[1].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[2].xyz)));`),r.fragmentShader=`varying vec3 vDoorEye; uniform vec2 uDoorSize;
`+(t.side<0?rs:"")+en+ia+Xv+r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+$v+(t.side<0?o:""))},e.customProgramCacheKey=()=>"door-light-v647-"+t.side}var ah=Eo.has("house");function sh(e,t,n,o,r,a,i=!1){let l=m=>new t.Color(...m.map(u=>u/255)).convertSRGBToLinear();e.onBeforeCompile=m=>{Object.assign(m.uniforms,{uChimneySun:n,uChimneyLive:a,uChimneyLit:{value:l(i?[103,106,98]:ah?[152,120,92]:[169,155,128])},uChimneyShade:{value:l(i?[43,47,43]:ah?[54,41,26]:[49,54,45])},uChimneyMedian:{value:l(i?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),m.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),m.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+ia+r+m.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${i?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${i?"":nh}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"weathered-chimney-v568-plain-"+i}var ih=`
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
`;var Uo=.05,ar=800,ss=720,is=-12,oi=-20,{smoothstep:ch}=Qt;function ni(e,t){return(t===2?.1:.16)*Math.sin(.38*e+t*2.1)+.05*Math.sin(e*1.05+.7)}function ri(e,t){return t===1?.34+.07*Math.sin(e*.5+1):t===2?.68+.09*Math.sin(.45*e+2):.52+.1*Math.sin(.42*e+.4)}function lh(e){let t=367,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=new Float32Array(ar*ss*2);function r(u,A,c,s,h){let d=(u-is)/Uo-.5,g=(A-oi)/Uo-.5;for(let p=Math.max(0,Math.ceil(g-11));p<=Math.min(ss-1,g+11);p++)for(let I=Math.max(0,Math.ceil(d-11));I<=Math.min(ar-1,d+11);I++){let w=(I-d)*Uo,x=(p-g)*Uo,b=w*c+x*s,E=x*c-w*s,v=1-b*b*20-E*E*64,f=1-b*b*3.45-E*E*5.4,y=2*(p*ar+I);v>0&&(o[y]+=h*v*v),f>0&&(o[y+1]+=h*f*f)}}for(let[u,A]of e.entries()){let c=0,s=A.slice(1).map(([g,p],I)=>{let[w,x]=A[I],b=g-w,E=p-x,v=Math.hypot(b,E);return c+=v,{x:w,z:x,u:b/v,v:E/v,start:c-v,end:c}}),h=[132,48,138][u],d=[4.3,3.1,1.35][u];for(let g=0;g<h;g++){let p=g%9===0,I=(n()+n()+n()-1.5)*.78+(p?(g%2?1:-1)*1.13:0),w=6.283*n(),x=.51+.21*n(),b=g%2?1:-1,E=0,v=c-n()**2*d;for(let f=n()*x;f<v;f+=x+.11*(n()-.5)){for(;f>s[E].end;)E++;let y=s[E],B=f-y.start,C=u===1?0:1-ch(f,.15,2.2),S=ri(f,u)+.3*C,Q=I+.19*Math.sin(w+f*1.12)+.13*(n()-.5),k=ni(f,u)+S*Q+b*(.068+.042*n()),z=y.x+B*y.u-k*y.v,R=y.z+B*y.v+k*y.u;r(z,R,y.u,y.v,(p?.72:1)*(1-ch(f,v-.85,v))),b=-b}}}let a=new Uint8Array(o.length);for(let u=0;u<o.length;u+=2)o[u+1]&&(a[u]=Math.round(255*(1-Math.exp(-.154*o[u]))),a[u+1]=Math.round(255*(1-Math.exp(-.027*o[u+1]))));for(let u=Math.floor((11-oi)/Uo);u<ss;u++){let A=oi+(u+.5)*Uo;for(let c=Math.floor((9-is)/Uo);c<(12-is)/Uo;c++){let s=is+(c+.5)*Uo,h=Nu(s,A);if(!h)continue;let d=2*(u*ar+c);a[d]=Math.max(a[d],Math.round(255*.73*h)),a[d+1]=Math.max(a[d+1],Math.round(255*.84*Math.sqrt(h)))}}o=null;let i=new Xo(a,ar,ss,Mn);i.minFilter=i.magFilter=$t,i.needsUpdate=!0;let l=new bt(is,oi,Uo*ar,Uo*ss);function m(u,A,c=0){let s=(u-is)/Uo-.5,h=(A-oi)/Uo-.5,d=Math.floor(s),g=Math.floor(h);if(d<0||g<0||d>=ar-1||g>=ss-1)return 0;let p=(g*ar+d)*2+c,I=p+2*ar;return((a[p]*(1-s+d)+a[p+2]*(s-d))*(1-h+g)+(a[I]*(1-s+d)+a[I+2]*(s-d))*(h-g))/255}return{texture:i,frame:l,sample:m}}var fh=Eo.has("ground"),Ah=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],uh=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],dh=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function Zv(e,{N:t,x0:n,z0:o,cw:r,ch:a}){let l=7.839999999999999;for(let m of[Ah,dh,uh])for(let u=1;u<m.length;u++){let[A,c]=m[u-1],[s,h]=m[u],d=s-A,g=h-c,p=d*d+g*g,I=Math.max(0,Math.floor((Math.min(A,s)-2.8-n)/r)),w=Math.min(t-1,Math.ceil((Math.max(A,s)+2.8-n)/r)),x=Math.max(0,Math.floor((Math.min(c,h)-2.8-o)/a)),b=Math.min(t-1,Math.ceil((Math.max(c,h)+2.8-o)/a));for(let E=x;E<=b;E++){let v=o+E*a-c;for(let f=I;f<=w;f++){let y=n+f*r-A,B=Math.max(0,Math.min(1,(y*d+v*g)/p)),C=y-B*d,S=v-B*g,Q=C*C+S*S;if(Q>=l)continue;let k=(E*t+f)*4;e[k]=Math.max(e[k],Math.round(255*(1-cs(1.6,2.8,Math.sqrt(Q)))))}}}}var cs=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function ex(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function ql(e,t,n,o=0,r=0){let{N:a,x0:i,z0:l,cw:m,ch:u}=e;function A(d,g,p,I){let w=new Int32Array(a),x=new Float64Array(a),b=Math.floor(d*p+I);for(let E=0;E<a;E++){let v=(d+E*g)*p+I,f=Math.floor(v),y=v-f;w[E]=f-b,x[E]=y*y*(3-2*y)}return{first:b,index:w,weight:x,n:w[a-1]+2}}let c=A(i,m,t,o),s=A(l,u,n,r),h=new Float64Array(c.n*s.n);for(let d=0;d<s.n;d++)for(let g=0;g<c.n;g++)h[g+d*c.n]=ex(c.first+g,s.first+d);return(d,g)=>{let p=c.index[d]+s.index[g]*c.n,I=c.weight[d],w=s.weight[g],x=h[p]*(1-I)+h[p+1]*I,b=h[p+c.n]*(1-I)+h[p+c.n+1]*I;return x*(1-w)+b*w}}function tx({N:e,cw:t,ch:n,h:o},r,a,i){let l=(t+n)*.25,m=Math.max(t,n);for(let u=0,A=0;u<e;u++)for(let c=0;c<e;c++,A++){let s=i[A]-a[A],h=Math.abs(s),d=s-Math.sign(s)*Math.min(l,h*.5);if(h<2*m&&c>0&&c<e-1&&u>0&&u<e-1){let g=(o[A+1]-o[A-1])/(2*t),p=(o[A+e]-o[A-e])/(2*n),I=Math.sqrt(g*g+p*p);if(I>.001){let w=Math.max(-h,Math.min(h,(r-o[A])/I));d+=(w-d)*(1-cs(m,2*m,h))}}i[A]=Math.max(-8,Math.min(8,d))}return i}function hh(e,t=.02,n={}){let{N:o,x0:r,z0:a,cw:i,ch:l,h:m}=e,u=Math.hypot(i,l),A=E=>{let v=new Float32Array(o*o);for(let f=0;f<o*o;f++)v[f]=E(f)?1e9:0;for(let f=0;f<o;f++)for(let y=0;y<o;y++){let B=f*o+y;if(!v[B])continue;let C=v[B];y>0&&(C=Math.min(C,v[B-1]+i)),f>0&&(C=Math.min(C,v[B-o]+l),y>0&&(C=Math.min(C,v[B-o-1]+u)),y<o-1&&(C=Math.min(C,v[B-o+1]+u))),v[B]=C}for(let f=o-1;f>=0;f--)for(let y=o-1;y>=0;y--){let B=f*o+y;if(!v[B])continue;let C=v[B];y<o-1&&(C=Math.min(C,v[B+1]+i)),f<o-1&&(C=Math.min(C,v[B+o]+l),y<o-1&&(C=Math.min(C,v[B+o+1]+u)),y>0&&(C=Math.min(C,v[B+o-1]+u))),v[B]=C}return v},c=A(E=>m[E]>t),s=A(E=>!(m[E]>t)),h=tx(e,t,c,s),d=new Uint8Array(o*o*4);Zv(d,e);let g=ql(e,.075,.15,1.3,2.1),p=ql(e,.17,.3,5,9),I=Eo.has("band")?ql(e,.3,.3):null;for(let E=0;E<o;E++)for(let v=0;v<o;v++){let f=E*o+v,y=r+v*i,B=a+E*l,C=Math.max(v-1,0),S=Math.min(v+1,o-1),Q=Math.max(E-1,0),k=Math.min(E+1,o-1),z=(m[E*o+S]-m[E*o+C])/((S-C)*i),R=(m[k*o+v]-m[Q*o+v])/((k-Q)*l),T=Math.sqrt(z*z+1+R*R),D=(-z*.84+.242-R*.485)/T,M=Math.min(Math.max(1+.85*(D/.242-1),.75),1.3),F=.62*(g(v,E)-.5)+.38*(p(v,E)-.5);if(F=Math.tanh(4*F)*.5,M*=1+.3*F,I){let V=Math.hypot(15.3,5.4),J=((y-11.5)*15.3+(B- -7.7)*5.4)/(V*V),U=-5.4/V,W=15.3/V,q=(y-11.5)*U+(B- -7.7)*W+2.5*(I(v,E)-.5),ee=cs(-1,1.5,q)*(1-cs(4,14,q))*cs(-.1,.1,J)*(1-cs(.92,1.12,J));M*=1-.52*ee}let L=Math.min(1,Math.max(0,.5+(M-1)/.84));d[f*4+1]=Math.round(Math.min(c[f]/6,1)*255),d[f*4+2]=Math.round(L*255),d[f*4+3]=Math.round((.5+h[f]/16)*255)}let w=new Xo(d,o,o,Ho,xo);w.magFilter=$t,w.minFilter=$t,w.generateMipmaps=!1,w.wrapS=w.wrapT=Ca,w.flipY=!1,w.needsUpdate=!0;let x=new bt(r-.5*i,a-.5*l,o*i,o*l),b=lh([_c,Lc,Fc]);return{tex:w,wear:b,uniforms:{uTurf:{value:null},uBedTile:Rn.bed,uTread:{value:b.texture},uTreadFrame:{value:b.frame},uTreeFoot:{value:new Ce(n.trunk?.[0]??-1e3,n.trunk?.[2]??-1e3)},uStoneFrame:{value:new bt},uStoneHalf:{value:new Ce},uHomeFrame:{value:new bt},uHomeHalf:{value:new Ce},uGround:{value:w},uGroundBox:{value:x}}}}function Vl(e){let t=[];for(let n=0;n+1<e.length;n++){let o=e[Math.max(n-1,0)],r=e[n],a=e[n+1],i=e[Math.min(n+2,e.length-1)],l=Math.max(1,Math.ceil(Math.hypot(a[0]-r[0],a[1]-r[1])/.8));for(let m=0;m<l;m++){let u=m/l,A=u*u,c=A*u;t.push([0,1].map(s=>.5*(2*r[s]+(-o[s]+a[s])*u+(2*o[s]-5*r[s]+4*a[s]-i[s])*A+(-o[s]+3*r[s]-3*a[s]+i[s])*c)))}}return t.push(e[e.length-1]),t}var Kl=e=>e.slice(1).reduce((t,n,o)=>t+Math.hypot(n[0]-e[o][0],n[1]-e[o][1]),0),_c=Vl(Ah),Lc=Vl(dh),Fc=Vl(uh),fE=Kl(_c),AE=Kl(Lc),uE=Kl(Fc),Tr=Xd,sr=Qn+`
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
`;var qo={half:55,near:200,far:700},mh={tan:.012,max:.5},Hc=e=>e.toFixed(4),ai="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",gh=`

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
 float shK=4096./uShSize.x,texM=${Hc(2*qo.half)}/uShSize.x,rFar=${Hc(mh.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${Hc(qo.far-qo.near)}*${Hc(mh.tan)}/texM;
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
`,So=Tr+Qn+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${gh}vec3 sceneShadeTint(float lit){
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
`,ox=`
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
`,nx=`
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
`,ph="vec3(.97815,0.,.20791)",si=`
#ifdef SHADE_AT_POINTS
${Tr}
uniform sampler2D uShMap; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${gh}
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
`;function Fn(e,t,n,o,{wind:r=!1,turf:a=!1,glass:i=!1,roof:l=!1,bark:m=!1,soft:u=!1,stiff:A=!1,skim:c=!1,trim:s=!1,leafy:h=!1,houseCentre:d=null,bank:g=null,ground:p=null}={}){let I=!!e.userData.glints,w=e.onBeforeCompile,x=e.customProgramCacheKey.bind(e);e.onBeforeCompile=b=>{w(b),(a||m||s)&&(b.uniforms.uGardenBrush=ho()),l&&(b.uniforms.uLimeTile=Rn.lime),b.vertexShader=b.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(b.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s&&(b.uniforms.uHouseCentre={value:d},b.uniforms.uTimber=Zo()),a&&p&&Object.assign(b.uniforms,p.uniforms),a&&p&&g&&Object.assign(b.uniforms,{uSea:g.level,uBankTime:g.time});let E=c&&g;E&&Object.assign(b.uniforms,{uSkimSea:g.level,uSkimTime:g.time});let v=a&&p&&!r;b.vertexShader=(v?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+ai+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(l?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+b.vertexShader.replace("#include <project_vertex>",`${l?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${l?".012":c?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${A?"+uSceneSun*.9":""},1.);`}
   ${v?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(A||c)&&(b.vertexShader=`uniform vec3 uSceneSun;
`+b.vertexShader),m&&(b.vertexShader=`varying vec3 vWoodRest;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),b.fragmentShader=`varying vec3 vWoodRest;
`+ox+nx+b.fragmentShader);let f=a&&p?`uniform mat4 uShMatrix;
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
`:"",y=c?`uniform mat4 uShMatrix;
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
   ${a||m||h||I?"":`shFaces=${l?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${l?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${a&&p?"apronShadow(vSceneGround)":c?"timberShadow()":m||A?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${a?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${a&&p?"outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${a&&p&&g?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${ph})*sign(dot(sceneKey,${ph}))*(1.-smoothstep(9.,18.,away))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*(1.-smoothstep(16.,40.,away))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:h?`{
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
    ${Eo.has("house")?th:"outgoingLight*=1.-.22*roofFar*(1.-smoothstep(.0,.13,fract(v/.95)));"}

    ${oh}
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
  `,C=i?"vec2 q = vGlassUv;":"#include <opaque_fragment>";b.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(s?en+" uniform vec3 uHouseCentre;":"")+(l?" varying vec3 vRoofLocal, vSlopeNormal;"+Zi+ia+ji+c1:"")+`
`+So+(a&&p?sr:"")+(a&&p&&g?Gu:"")+(E?ih:"")+f+y+b.fragmentShader.replace(C,B+C)},e.customProgramCacheKey=()=>x()+"-scene-light-v713-"+(l?"hw-":"")+(A?"stiff-":"")+(c?"skim-":"")+(h?"leafy-":"")+(I?"glints-":"")+[r,a,i,l,m,u,s,!!p,!!(a&&p&&g)].join("-"),e.needsUpdate=!0}function vh(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var xh=So.slice(So.indexOf("vec3 sceneTurfTint("),So.indexOf("float sceneFacing("));var{abs:ls,min:oo,max:ca,sqrt:yh}=Math,Hn={x:2.229,z:1.014,w:1.4,d:.62},Nc=Hn;function zo(e,t,n,o){let r=ca(ls(e)-n,0),a=ca(ls(t)-o,0);return yh(r*r+a*a)}function rx(e,t){let{x:[n,o],z:[r,a]}=vt,i=zo(e-(n+o)*.5,t-(r+a)*.5,(o-n)*.5,(a-r)*.5),l=zo(e-Nc.x,t-Nc.z,Nc.w*.5+.045,Nc.d*.5+.048),m=zo(e-1.466,t+8.19,.94,.54),u=.048+zo(e-1.466,t+8.708,1.036,.298),A=oo(ls(e+1.921),ls(e-5.838)),c=.074+zo(A,t-.927,.524,.208);return oo(i,l,m,u,c)}function fs(e,t,n,o){if(!o||e<-9||e>-2||n<-11||n>-5)return 0;let r=o[0]*e+o[8]*n+o[12]-1.466,a=o[2]*e+o[10]*n+o[14]+8.38,i=oo(1,zo(r,a,1.04,.485)/.53);return oo(0,.026-(t+o[13]))*(1-i*i*(3-2*i))}function wh(e,t,n,o,r,a,i,l){if(t>=.6)return fs(e,t,n,o);let m=r(e,n);if(m>=.25)return 0;let u=m-t,A=oo(1,(.25-m)/.1),c=A*A*(3-2*A);if(a){let s=1-.54*c;for(let h=i;h<i+2;h++){let d=a.getX(h),g=a.getZ(h),p=a.getY(h);(d*l.x)**2+(g*l.z)**2>.11**2||a.setXYZ(h,d*s,p+oo(0,-.016/l.y-p)*c,g*s)}}return(u-ca(.012,oo(.023,u)))*c}function As(e,t,n,o){let r=1/0;if(n&&e>-16&&e<14&&t>-19&&t<14&&(r=rx(n[0]*e+n[8]*t+n[12],n[2]*e+n[10]*t+n[14])),t>6&&t<22&&e>4&&e<17&&(r=oo(r,.96*ca(0,Hu(e,t)))),t<-10&&e<0&&e>-17){let a=e+7.86,i=t+19.78;r=oo(r,zo(.849*a+.529*i,.529*a-.849*i,.622,2.778))}if(e>18&&e<35&&t>-10&&t<6){let a=e-26.71,i=t+2.185,l=ls(.788*a+.6157*i),m=ls(.6157*a-.788*i);r=oo(r,zo(l-.882,m-.338,.112,.111),.249+zo(l,m,.954,.37))}if(e>2&&e<21&&t>-15&&t<0&&(r=oo(r,zo(e-8.956,t+8.255,.109,.105),zo(e-14.102,t+7.162,.109,.105))),o&&e>34){let a=e-o.x,i=t-o.z;r=oo(r,zo(a,i,.27,.75),zo(a-o.rug.f,i-o.rug.r,o.rug.halfF+.03,o.rug.halfR+.03),zo(a-o.creel.f,i-o.creel.r,.34,.34))}return r}function Yl(e,t){return .5+.31*Math.sin(2.32*e+2.83*t+.41*Math.sin(1.1*t-.3*e))+.19*Math.sin(4.17*e-5.16*t)}function Eh(e,t,n,o,r){let a=e.attributes.position,i=e.attributes._height??e.attributes._height4,l=o?.tex?.image,m=o?.uniforms.uGroundBox.value,u=l?.data,A=l?.width,c=l?.height,s=t.x,h=t.z;return(d,g,p,I,w,x=0)=>{let b=As(d,p,n,r),E=1/0;if(u&&g<.6){let k=(d-m.x)*A/m.z-1,z=(p-m.y)*c/m.w-1,R=Math.floor(k),T=Math.floor(z),D=k-R,M=z-T;if(R>=0&&R<A-1&&T>=0&&T<c-1){let F=4*(R+T*A)+3,L=F+4*A,_=u[F]+(u[F+4]-u[F])*D,H=u[L]+(u[L+4]-u[L])*D,P=8-(_+(H-_)*M)*(16/255);if(P<2.3){if(P<.044)return 0;let N=vc(d,p),G=Yl(d,p),O=.075+.403*N-(.6-.36*N)*G,V=P-O;if(V<.133)return 0;b=oo(b,V*(.85+.15*oo(1,V/.75))),E=.22+.205*G+.54*P}else b=oo(b,P)}}if(b<.035)return 0;if(b>5.84||(b-.39)*x>.68)return 32767;let v=0,f=0;for(let k=I;k<I+w;k++){let z=a.getX(k)*s,R=a.getZ(k)*h;v=ca(v,z*z+R*R),f=ca(f,i.getX(k))}let y=yh(v),B=.367*f,C=b-.022,S=y+B,Q=C<S?C/S:(C-B)/ca(1e-4,y);return E<1/0&&(f>E&&(Q=oo(Q,E/f)),f*oo(1,Q)<.115)||Q<.081?0:oo(32767,Math.floor(Q*(32767/8)))}}var{smoothstep:la}=Qt,Pc=[];for(let[e,t]of[_c,Lc,Fc].entries()){let n=0;for(let o=1;o<t.length;o++){let[r,a]=t[o-1],i=t[o][0]-r,l=t[o][1]-a,m=Math.hypot(i,l);Pc.push({x:r,z:a,along:n,route:e,len:m,u:i/m,v:l/m}),n+=m}}function Bh(e,t){let n=t===1?1:la(e,1.14,2.4),o=t===0?la(e,13,16):t===1?la(e,14,16):la(e,10,12);return n*(1-o)}function ax(e,t){let n=2,o,r,a;for(let c of Pc){let s=e-c.x,h=t-c.z;if(Math.abs(s)>2||Math.abs(h)>2)continue;let d=s*c.u+h*c.v,g=h*c.u-s*c.v,p=Math.max(0,Math.min(d,c.len)),I=(d-p)**2+g*g;I>=n||(n=I,o=c,r=p,a=g)}if(!o)return 0;let i=o.route,l=o.along+r,m=Math.abs((a<0?-1:1)*Math.sqrt(n)-ni(l,i))/ri(l,i),u=1-la(m,.22,1.13),A=la(m,.75,1.16)*(1-la(m,1.16,1.86));return Bh(l,i)*(-.072*u+A*(.023+.012*Math.sin(l*4.3)))}function sx(e,t,n,o){e.updateWorldMatrix(!0,!1);let r=e.geometry,a=r.attributes.position,i=r.index.array,l=e.matrixWorld,m=new X(0,1,0).transformDirection(l),u=new X().setFromMatrixScale(l);if(m.y<.999)throw Error("Expected upright island");let A=new Float32Array(a.count*3),c=new Uint8Array(a.count),s=new X,h=new Map;for(let d=0;d<a.count;d++){if(s.fromBufferAttribute(a,d).applyMatrix4(l),s.y<.09&&s.y>-.04){let g=Lu(n,s.x,s.y,s.z,o);g!==s.y&&(a.setY(d,a.getY(d)+(g-s.y)/u.y),s.y=g)}if(s.x>-12&&s.x<28&&s.z>-19&&s.z<16&&s.y>.14){let g=ax(s.x,s.z)+fs(s.x,s.y,s.z,t);g!==0&&(a.setY(d,a.getY(d)+g/u.y),s.y+=g,c[d]=1)}n&&s.y<.17&&s.y>-.058&&(s.z>13&&s.z<18&&s.x>8&&s.x<14||s.z<-16&&s.z>-21&&s.x>-11&&s.x<-6)&&(c[d]=1),s.toArray(A,d*3)}a.needsUpdate=!0;for(let d=0;d<i.length;d+=3){if(!(c[i[d]]||c[i[d+1]]||c[i[d+2]]))continue;let g=3*i[d],p=3*i[d+1],I=3*i[d+2],w=A[g],x=A[g+2],b=A[p]-w,E=A[p+2]-x,v=A[I]-w,f=A[I+2]-x,y=b*f-E*v;if(Math.abs(y)<1e-7)continue;let B={i:g,j:p,l:I,x:w,z:x,u:b,v:E,a:v,b:f,det:y};for(let C=Math.floor(w+Math.min(0,b,v));C<=w+Math.max(0,b,v);C++)for(let S=Math.floor(x+Math.min(0,E,f));S<=x+Math.max(0,E,f);S++){let Q=128*C+S;h.has(Q)||h.set(Q,[]),h.get(Q).push(B)}}return(d,g)=>{for(let p of h.get(Math.floor(d)*128+Math.floor(g))||[]){let I=d-p.x,w=g-p.z,x=(I*p.b-w*p.a)/p.det,b=(w*p.u-I*p.v)/p.det;if(x>=-1e-5&&b>=-1e-5&&x+b<=1.00001){let E=A[p.i+1],v=A[p.j+1]-E,f=A[p.l+1]-E;return{y:E+x*v+b*f,sx:(v*p.b-f*p.v)/p.det,sz:(f*p.u-v*p.a)/p.det}}}}}function bh([e,t,n],o){let r=Math.atan2(n,e),a=1+.075*Math.cos(3*r+o)+.035*Math.cos(5*r+2.3*o);return[e*a,t>0?t**.34*(1+.1*Math.sin(2.1*e+o)*Math.cos(1.7*n-o)):t,n*a]}function ix(e,t=.022){let n=0;for(let o of[.12,.35,.7])for(let r=0;r<16;r++)n=Math.max(n,e(r/16*2*Math.PI,o)+.007);return Math.min(t,n)}function Ih(e,t,n,o){let r=sx(e,t,n,o),a=1366,i=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,l=[],m=[],u=[],A=[],c=[],s=new st,h=0;function d(y,B,C,S,Q,k,z,R=!1){let T=r(y,B);if(!T||Math.abs(T.sx)+Math.abs(T.sz)>.65)return;s.set(z);let D=Math.cos(Q),M=Math.sin(Q);for(let J=0,U=1+5*(C>.12?9:6);J<U;J++)i();let F=Math.imul(Math.round(y*991),73856093)^Math.imul(Math.round(B*991),19349663)|1,L=()=>(F=Math.imul(F,1664525)+1013904223>>>0)/4294967296,_=C>.12,H=_?22:C>=.049?13:7,P=_?6:C>=.049?4:2,N=l.length/3,G=++h*.618034%1,O=Sc({lobes:[L()*6.28,L()*6.28,L()*6.28],deep:[.05+.09*L(),.03+.05*L(),.04*L()],lean:(L()-.5)*.5,off:[(L()-.5)*.3,(L()-.5)*.3],big:_}),V=6.28*G;R&&(T.y+=ix((J,U)=>{let[W,q,ee]=bh(O(J,U),V),oe=D*C*W-M*S*ee,ae=M*C*W+D*S*ee,te=r(y+oe,B+ae);return te?te.y-(T.y+T.sx*oe+T.sz*ae+k*q):-1})),Mc(R?(J,U)=>bh(O(J,U),V):O,H,P,N,(J,U,W,q)=>{let ee=D*C*J-M*S*W,oe=M*C*J+D*S*W,ae=T.y+T.sx*ee+T.sz*oe,te=q===0?r(y+ee,B+oe):null;l.push(y+ee,te?Math.min(te.y,ae)-.012-.05*C:ae+k*U,B+oe),m.push(s.r,s.g,s.b),A.push(R?-C:C),c.push(G,R?1-Math.max(0,Math.cos(-.34+(Math.PI/2+.34)*(q/P)**.62)):U)},u,R?.62:1)}let g=[11310198,12493958,12034437,9865077,14401427,11702640];for(let y of Pc){let B=i()*y.len,C=y.along+B,S=y.route;if(Bh(C,S)<.78||i()<.25)continue;let Q=i()<.5?-1:1,k=ni(C,S)+Q*ri(C,S)*(.62+i()*.51),z=y.x+y.u*B-y.v*k,R=y.z+y.v*B+y.u*k,T=Math.atan2(y.v,y.u),D=i()<.39?.122+i()*.1:.052+i()*.05;d(z,R,D*1.12,D*(.8+.26*i()),T+i()*2-1,.009+.055*D,g[Math.floor(i()*5)],!0)}let p=u.length,I=l.length/3,w=0;if(n){let C=function(S,Q,k,z,R,T){let D=Math.cos(k),M=Math.sin(k);for(let F=0;F<R;F++){let L=F?z*(.09+.49*i()**2):z,_=F?(i()-.5)*T:0,H=F?(i()-.5)*(.34+.65*L):0,P=S+D*_-M*H,N=Q+M*_+D*H,G=r(P,N);if(!G||G.y<o-.23*L||G.y>o+.04||B.some(([J,U,W])=>(P-J)**2+(N-U)**2<(.88*(L+W))**2))continue;B.push([P,N,L]);let O=.002+L*(.21+.24*i()),V=y[Math.floor(i()*y.length)];d(P,N,L,L*(.55+.33*i()),k+.9*(i()-.5),O,V)}};a=941;let y=[8552050,9073496,6643286,9535601,11244652,12692878],B=[];C(9.49,15.72,-.89,.108,18,1.37),C(10.1,15.43,-.76,.037,10,.79),C(11.73,14.64,.34,.065,13,1),C(12.45,15.28,.79,.15,17,1.32),C(12.01,15.11,.66,.048,8,.66),C(-9.76,-17.37,-.7,.106,12,.92),C(-8.09,-18.62,-.58,.096,13,1.17),a=409,w=u.length;for(let S of Pc){if(S.route===1)continue;let Q=S.route===0?13.6:10.2,k=ri(S.along,S.route);if(!(S.along<Q))for(let z=0;z<2;z++){let R=i()*S.len,T=z%2?1:-1,D=i()<.34,M=D?.085+.1*i():.026+.045*i(),F=ni(S.along+R,S.route)+T*k*(.66+.42*i()),L=S.x+S.u*R-S.v*F,_=S.z+S.v*R+S.u*F,H=r(L,_);if(!(!H||H.y<o+.012||B.some(([P,N,G])=>(L-P)**2+(_-N)**2<(M+G)**2))){B.push([L,_,M]),d(L,_,M,M*(.55+.3*i()),i()*6,.01+.17*M,g[Math.floor(i()*5)]);for(let P=0;P<1+(D?1:0);P++){let N=6.28*i(),G=M*1.3+.22*i(),O=.01+.022*i();d(L+G*Math.cos(N),_+G*Math.sin(N),O,O*(.55+.4*i()),i()*5,.005+.3*O,g[Math.floor(i()*6)])}}}}}let x=new Je;x.setAttribute("position",new Ne(l,3)),x.setAttribute("color",new Ne(m,3)),x.setAttribute("girth",new Ne(A,1)),x.setAttribute("worn",new Ne(c,2)),x.setIndex(u),x.computeVertexNormals();let b=new ye(x,new pt({vertexColors:!0,side:ot}));b.name="path_shale",b.userData.shingleTriangles=(u.length-p)/3,b.userData.landingTriangles=w?(u.length-w)/3:0;let E=u.length>p;E&&(b.userData.early=!0,b.onBeforeRender=(y,B,C)=>{let{x:S,y:Q,z:k}=C.position,z=(S-11)**2+(k-15)**2+Q*Q<36**2||(S+9)**2+(k+18)**2+Q*Q<36**2;x.setDrawRange(0,z?u.length:p)});let v=E?`
    if(gl_VertexID>=${I}){
      vec3 offset=position-cameraPosition;
      transformed.y-=.112*smoothstep(400.,1024.,dot(offset,offset));
    }`:"",f=b.material;return f.customProgramCacheKey=()=>"worn-path-"+I,f.onBeforeCompile=y=>{y.uniforms.uGardenBrush=ho(),y.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn,vWornAt,vWornN;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      ${v}
      vWorn=vec3(worn,girth);vWornAt=position;vWornN=normal;`),y.fragmentShader=Qn+`varying vec3 vWorn,vWornAt,vWornN;
`+os+y.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(v)*vec3(1.16,1.,.76),.45)*k,.74*up); }`)},b}function Ch(e,t,n,o,r){let a=[],i=[],l=[],m=[],u=[-1,1],A=2477,c=()=>(A=Math.imul(A,1664525)+1013904223>>>0)/4294967296;function s(h,d){let g=vc(h,d),p=Yl(h,d);if(g>.46||c()+.92*g>1.13*p-.28||As(h,d,n,o)<.63)return;let I=e(h-.18,d)-e(h+.18,d),w=e(h,d-.18)-e(h,d+.18),x=Math.atan2(w,I),b=x+.8*(c()-.5),E=Math.cos(x),v=Math.sin(x),f=.62+.25*p+.36*c(),y=new st(6260064),B=new st(13752944).lerp(new st(10009956),c());for(let C=0;C<4;C++){let S=b+(C-1.5)*.69+.46*(c()-.5),Q=Math.cos(S),k=Math.sin(S),z=(c()-.5)*.11,R=.039+.043*(C%2),T=h-E*R-v*z,D=d-v*R+E*z,M=e(T,D)-.017,F=f*(.094+.097*c()),L=f*(.154+.184*c()),_=f*(.009+.007*c()),H=(.95+.2*c())*F,P=Math.min(.57,Math.sqrt(2.2*H)),N=B.clone().multiplyScalar(.85+.32*c()),G=y.clone().lerp(N,.26),O=y.clone().lerp(N,.61),V=a.length/3,J=C%2?.6:-.6,U=(W,q,ee,oe,ae)=>{let te=ee+J*W*(1-ae)*.28;a.push(T+Q*W-k*te,M+q+J*ee,D+k*W+Q*te);let $=ee<0?.89:1.06;i.push(oe.r*$,oe.g*$,oe.b),l.push(T,M,D,ae*P)};for(let W of u)U(0,0,W*_*.12,y,0);for(let W of u)U(.23*L,.41*F,W*_*.89,G,.33);for(let W of u)U(.56*L,.755*F,W*_*.53,O,.66);U(L,H,0,N,1);for(let W=V;W<V+4;W+=2)m.push(W,W+2,W+1,W+1,W+2,W+3);m.push(V+4,V+6,V+5)}}if(r){let{N:h,x0:d,z0:g,cw:p,ch:I,h:w}=r,x=.0225;for(let b=0;b<h-1;b++)for(let E=0;E<h-1;E++){let v=E+h*b,f=w[v],y=w[v+1],B=w[v+h],C=d+(E+.5)*p,S=g+(b+.5)*I;f<x!=y<x&&s(C+p*(x-f)/(y-f),S),f<x!=B<x&&s(C,S+I*(x-f)/(B-f))}}return jl(a,i,l,m,t,"path_grass")}function jl(e,t,n,o,r,a,i=null){let l=new Je;l.setAttribute("position",new Ne(e,3)),l.setAttribute("color",new Ne(t,3)),l.setAttribute("baseAndT",new Ne(n,4)),l.setIndex(o);let m=new Float32Array(e.length);for(let c=1;c<m.length;c+=3)m[c]=1;l.setAttribute("normal",new Ee(m,3));let u=new pt({side:ot,vertexColors:!0});u.customProgramCacheKey=()=>i?"verge-near":"verge",u.onBeforeCompile=c=>{c.fragmentShader&&(c.fragmentShader=c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);`)),Object.assign(c.uniforms,{field:r.uTex,fieldMin:r.uMin,fieldSize:r.uSize,lean:r.uLean}),c.vertexShader=`attribute vec4 baseAndT;
      uniform sampler2D field;
      uniform vec2 fieldMin,fieldSize;
      uniform float lean;
    `+c.vertexShader.replace("#include <begin_vertex>",`
      vec3 base=baseAndT.xyz;
      float reach=baseAndT.w;

      vec2 bow=texture2D(field,(base.xz-fieldMin)/fieldSize).rg*lean;
      bow*=inversesqrt(1.+dot(bow,bow)/.032);
      vec3 transformed=position;
      transformed.xz+=bow*reach*reach;
${i?`      transformed=mix(transformed,base,smoothstep(${i[0].toFixed(1)},${i[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let A=new ye(l,u);return A.name=a,A}var{min:Oc,max:cx,abs:us,sin:Gc,cos:Wc,sqrt:Sh,PI:Mh}=Math,lx=.62;function Qh(e,t){return us(e-Hn.x)<Hn.w/2+.2&&t>0||us(e-1.466)<1.16&&t<-7?0:t>0&&Oc(us(e+1.921),us(e-5.838))<.62?.55:1}function Rh(e,t,n,o=!1){let r=[],a=[],i=[],l=[],m=new je().fromArray(n).invert(),u=4127,A=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,c=new X,s=new X,h=[new st(6063680),new st(10011234)],d=[new st(7310652),new st(11979872)],g=[new st(9075524),new st(15519882)];function p(f,y,B,C,S,Q,k,z,[R,T],D){let M=r.length/3,F=-S,L=C,_=.86+.28*A(),H=(G,O)=>{let V=z*G*G,J=k*O*(G<.01?.45:1),U=R.clone().lerp(T,G**1.2);r.push(f+C*V+F*J,y+Q*G*(1-.13*G*z/Q),B+S*V+L*J);let W=_*(O<0?.9:1.05)*(.78+.22*Oc(1,G*2.4));a.push(U.r*W,U.g*W,U.b*W),i.push(f,y,B,G*D)},P=o?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[G,O]of P)H(G,-O),H(G,O);H(1,0);let N=M+P.length*2-2;for(let G=M;G<N;G+=2)l.push(G,G+2,G+1,G+1,G+2,G+3);l.push(N,N+2,N+1)}let{x:[I,w],z:[x,b]}=vt;for(let[f,y,B,C,S,Q,k]of[[I,b,1,0,0,1,w-I],[I,x,1,0,0,-1,w-I],[I,x,0,1,-1,0,b-x],[w,x,0,1,1,0,b-x]])for(let z=-.04;z<k+.04;z+=.06+.085*A()){let R=.5+.5*Gc(z*2.1+f*3+y)*Wc(z*.83+y*2+1),T=.015+.1*A()*A(),D=f+B*z+S*T,M=y+C*z+Q*T,F=Qh(D,M),L=A()>.34+.8*R,_=A()<.13,H=A()<.1,P=A();if(!F)continue;c.set(D,0,M).applyMatrix4(m);let N=e(c.x,c.z)+fs(c.x,e(c.x,c.z),c.z,n)-.03,G=L?.1+.07*A():F*(.17+.28*R*(.45+.55*A())),O=o||L?3:_?4:5;for(let V=0;V<O;V++){let J=((V+.5)/O-.5)*Mh*.92+(A()-.5)*.35,U=S*Wc(J)+B*Gc(J),W=Q*Wc(J)+C*Gc(J);s.set(U,0,W).transformDirection(m);let q=H&&V===1,ee=G*(q?1.45:.62+.55*A())*(_?.62:1),oe=q?.0045:_?.03+.014*A():.014+.013*A();p(c.x+(A()-.5)*.05*s.z,N,c.z-(A()-.5)*.05*s.x,s.x,s.z,ee,oe*(o?_?.8:1.25:1),ee*(q?.22:_?.95:.34+.5*A()),q?g:P+.3*A()>.58?d:h,Oc(.42,Sh(cx(.02,ee))*.62))}}for(let[f,y,B,C,S,Q,k]of[[I,b,1,0,0,1,w-I],[I,x,1,0,0,-1,w-I],[I,x,0,1,-1,0,b-x],[w,x,0,1,1,0,b-x]]){let z=Math.round(k*(o?30:34));for(let R=0;R<z;R++){let T=-.5+(k+1)*A(),D=.1+lx*A(),M=f+B*T+S*D,F=y+C*T+Q*D,L=2*Mh*A(),_=A(),H=A(),P=A();if(!Qh(M,F)||Q>0&&us(M-Hn.x)<Hn.w/2+.4+.5*D||Q<0&&us(M-1.466)<1.3)continue;c.set(M,0,F).applyMatrix4(m);let N=e(c.x,c.z),G=N+fs(c.x,N,c.z,n)-.03,O=(.13+.17*H)*(.7+.55*D);s.set(Wc(L),0,Gc(L)),p(c.x,G,c.z,s.x,s.z,O,(.015+.014*H)*(o?1.4:1),O*(.25+.45*P),_>.55?d:h,Oc(.42,Sh(O)*.62))}}let E=jl(r,a,i,l,t,"wall_grass"),v=E.geometry.index;return E.userData.lod={near:v,far:new Ee(new v.array.constructor(0),1),on:"near"},E}var kh=`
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
`;var fx=Eo.has("house"),Th={front:4.24,rear:4.28};function Dh(e,t,n,o,r,a,i){let l=u=>new t.Color(...u.map(A=>A/255)).convertSRGBToLinear(),m={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:l(n.lit_srgb)},uFrontLit:{value:l(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:l(n.shade_srgb)},uRearShade:{value:l(n.rear_shade_srgb)},uPlasterMedian:{value:l(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:l([127,128,110])},uPlasterSun:o,uPlasterLive:i,uLimeTile:Rn.lime,uShMatrix:r.matrix,uShMap:r.map,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:pn.rect,uHwOpenSpan:pn.span,uHwOpenNo:pn.no,uHwOpenKind:pn.kind};e.onBeforeCompile=u=>{Object.assign(u.uniforms,m),u.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+Zi+ji+ia+Zd+rs+kh+a.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+u.fragmentShader.replace("#include <opaque_fragment>",`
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

      ${eh}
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
      ${fx?`{


        float far=smoothstep(30.,55.,max(1./gl_FragCoord.w,60.));


        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${Th.rear},${Th.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var Ax={z:.958,top:4.55},ux={z:.99,top:4.538};function zh({v:e,tri:t,rod:n,grain:o,mark:r}){let a=Yn[0],i=(a.x[0]+a.x[1])/2,l=9794382,m=7096885,u=5850422,A=12161886,c=(p,I,w,x,b)=>{t(p,I,w,b),t(p,w,x,b)};function s(p,I,w,x,b,E,v,f,y,B,C=!1){let S=z=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([R,T])=>{let D=R*b/2,M=T*E/2,F=p(I+D,w+M,x+z);return F.uv=C?[M+w,D+I+z,.8]:[D+I,M+w+z,.8],F}),Q=S(0),k=S(v);o(z=>z.uv),c(...k,f),c(...Q.slice().reverse(),y);for(let z=0;z<4;z++){let R=(z+1)%4;c(Q[z],Q[R],k[R],k[z],z===2?B:y)}o(null)}function h(p,I){let w=-6.91+.558*I,x=4.218,b=.683*I,E=(Q,k=0)=>{let z=.043-k;return[p(w-z,x+k,Q),p(w+z,x+k,Q),p(w+z,x+.144,Q),p(w-z,x+.144,Q)]},v=E(.01),f=E(.244),y=E(.25,.005);for(let Q of[0,1,3]){let k=(Q+1)%4;o(z=>[z.z+b,(Q?z.y:z.x)+.59*b,.8]),c(v[Q],v[k],f[k],f[Q],m),c(f[Q],f[k],y[k],y[Q],l)}let B=.33*Math.sin(I*2.64);o(Q=>{let k=Q.x-i-w,z=k/.038+B;return[b+1.6*k,.37*b+.87*(Q.y-x)-.016*z*z,.9]});let C=y[0],S=y[3];for(let Q=1;Q<=4;Q++){let k=y[0].clone().lerp(y[1],Q/4),z=y[3].clone().lerp(y[2],Q/4);c(C,k,z,S,l),C=k,S=z}o(null)}function d(){let p=(v,f,y)=>e(i+v,f,a.hinge[1]+y),w={x:i+-1.11,z:a.hinge[1]+.235,plate:r()};s(p,-1.11,1.58,.031,.094,.224,.052,u,4470061,A),w.arm=r(),n(p(-1.11,1.65,.054),p(-1.11,1.7,.235),.015,u),n(p(-1.11,1.7,.235),p(-1.11,1.636,.235),.012,A);let x=(v,f,y)=>p(-1.11+y*Math.cos(v*Math.PI/3),f,.235+y*Math.sin(v*Math.PI/3)),b=[[1.274,.005],[1.315,.083],[1.335,.094],[1.55,.115],[1.568,.141],[1.636,.034],[1.656,.023]];function E(v,f){for(let y=v;y<f;y++){let[B,C]=b[y],[S,Q]=b[y+1];for(let k=0;k<6;k++)c(x(k,B,C),x(k,S,Q),x(k+1,S,Q),x(k+1,B,C),[u,A,k%2?16764800:16770722,u,7823428,A][y])}}w.hood=r(),E(3,6),w.glass=r(),E(2,3),w.cage=r();for(let v=0;v<6;v++)n(x(v,1.33,.095),x(v,1.556,.122),.007,u);w.foot=r(),E(0,2),w.end=r();for(let v=0;v<23;v++)h(p,v);return g(e,Ax),w}function g(p,{z:I,top:w}){let x=-5.355,b=0;for(;x<8.285;){let E=Math.min(.36+.13*(.5+.5*Math.sin(b*2.39)),8.285-x),v=w+.006*Math.sin(b*1.73),f=.004*Math.sin(b*3.1+.6);s(p,x+E/2,(v+w-.08)/2,I-.03+f,E+.001,v-w+.08,.03,[10324588,10982517,9732452][b%3],8219731,11574396),x+=E,b++}s(p,1.465,w-.041,I-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:d,rear:()=>g((p,I,w)=>e(2.93-p,I,-7.025-w),ux)}}function _h(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),r=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>r&&o>4.3&&e.setY(t,r)}}var ir={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},ds={v:.508,height:.056,run:.42};function Lh(e){let{position:t,uv:n}=e.attributes,o=e.index,r=new Set,a=new Set;for(let l=0;l<o.count;l+=3){let m=[o.getX(l),o.getX(l+1),o.getX(l+2)],u=m.every(A=>(t.getX(A)<-4.95||t.getX(A)>7.87)&&t.getY(A)>4.3&&n.getY(A)>.74&&n.getY(A)<.775);m.forEach(A=>(u?r:a).add(A))}let i=0;for(let l of r)if(!a.has(l)){let m=t.getX(l),u=t.getY(l),A=t.getZ(l),c=u+.8167*Math.abs(A+3.5125)-8.057,s=Math.min(1,Math.max(0,m<0?-4.98-m:m-7.91)/.4);n.setXY(l,A*ds.run,ds.v+ds.height*Math.min(1,Math.max(0,s>.9?.5+c*3.2:s*.5))),i++}return{count:i,shared:r.size-i}}function Fh(e){let{position:t,uv:n}=e.attributes,o=e.index,r=s=>{let h=t.getX(s),d=t.getY(s),g=t.getZ(s);return(h<ir.x[0]||h>ir.x[1])&&d>ir.y[0]&&d<ir.y[1]&&g>ir.z[0]&&g<ir.z[1]},a=s=>t.getX(s)>7.89&&t.getY(s)>.004&&t.getY(s)<.09&&t.getZ(s)>-5.85&&t.getZ(s)<-4.57,i=s=>t.getX(s)>7.88&&t.getX(s)<7.915&&t.getZ(s)>.705&&t.getZ(s)<.74&&t.getY(s)>3.9&&t.getY(s)<4.74,l=new Set,m=new Set,u=0,A=0;for(let s=0;s<o.count;s+=3){let h=[o.getX(s),o.getX(s+1),o.getX(s+2)];if(h.every(a)){for(let g=1;g<3;g++)o.setX(s+g,h[0]);u++}if(h.every(i)){for(let g=1;g<3;g++)o.setX(s+g,h[0]);A++}let d=h.every(r)?l:m;h.forEach(g=>d.add(g))}let c=0;for(let s of l)if(!m.has(s)){let h=t.getX(s),d=t.getY(s),g=t.getZ(s);n.setXY(s,(h+g)*ds.run,ds.v+ds.height*(d-ir.y[0])/(ir.y[1]-ir.y[0])),c++}return{count:c,shared:l.size-c,planks:u,ribbons:A}}function Hh(e,t,n,o,r,a=[]){let i=(v,f,y)=>new e.Vector3(v,f,y),l=[],m=[],u=[],A=[],c=null,s,h=null;function d(v,f,y,B){let C=new e.Color(B),S=l.length/3;h?.all&&h.push(S,S+1,S+2);for(let Q of[v,f,y]){Q.formNormal&&A.push([l.length/3,Q.formNormal]),l.push(Q.x,Q.y,Q.z);let k=Q.formTint||C;m.push(k.r,k.g,k.b),c?u.push(...c(Q)):u.push(0,0,0)}}function g(v,f,y,B){let C=f.clone().sub(v).normalize(),S=C.clone().cross(Math.abs(C.z)<.9?i(0,0,1):i(0,1,0)).normalize(),Q=C.clone().cross(S),k=z=>S.clone().multiplyScalar(y*Math.cos(z*Math.PI/3)).addScaledVector(Q,y*Math.sin(z*Math.PI/3));for(let z=0;z<6;z++){let R=k(z),T=k(z+1),D=v.clone().add(R),M=f.clone().add(R),F=v.clone().add(T),L=f.clone().add(T);d(D,F,M,B),d(F,L,M,B),d(f,M,L,B)}}function p(v,f){let y=new e.BufferGeometry;y.setAttribute("position",new e.Float32BufferAttribute(l,3)),y.setAttribute("color",new e.Float32BufferAttribute(m,3)),y.computeVertexNormals(),y.computeBoundingBox(),y.computeBoundingSphere();for(let[S,Q]of A)y.attributes.normal.setXYZ(S,Q.x,Q.y,Q.z);A.length=0;let B=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});if(v===r&&(y.setAttribute("mill",new e.Float32BufferAttribute(u,3)),B.customProgramCacheKey=()=>"painted-sills",B.onBeforeCompile=S=>{S.uniforms.uTimber=Zo(),S.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),S.fragmentShader=en+`varying vec3 vMill;
`+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          ${s?"if(vLantern.w<.5) ":""}diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)}),v!==r&&(B.userData.glints=!0),n(B),v===r&&s&&Dc(B,s,!0),v!==r){let S=B.onBeforeCompile,Q=B.customProgramCacheKey.bind(B);B.onBeforeCompile=(k,z)=>{S(k,z),k.fragmentShader=k.fragmentShader.replace("#include <opaque_fragment>",`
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
          #include <opaque_fragment>`)},B.customProgramCacheKey=()=>Q()+"-lever-catch"}let C=new e.Mesh(y,B);return C.name=f,C.userData.doorHardware=v!==r,C.userData.houseWarp=!0,C.userData.keepPainted=!0,C.receiveShadow=!0,v.add(C),h&&(C.userData.broad=h),h=null,l.length=m.length=u.length=0,C}for(let[v,f]of[o,t].entries()){if(!f)continue;let y=Yn[v],B=y.x[1]-y.x[0],C=y.y[1]-y.y[0];h=[];let S=(Q,k,z)=>i(y.x[0]+B*Q,y.y[1]-C*k,z);for(let Q of[!1,!0]){let L=function(P,N){let G,O=[];P.forEach(([J,U,W,q,ee],oe)=>{let ae=P[Math.max(0,oe-1)],te=P[Math.min(P.length-1,oe+1)],$=Math.atan2(ae[0]-te[0],te[2]-ae[2]),Z=i(te[0]-ae[0],te[1]-ae[1],k*(te[2]-ae[2])),ie=(te[3]-ae[3])/Math.max(1e-4,Z.length());Z.normalize();let Ae=[],ne=Q?12947025:12883546;function ue(fe){let Se=Math.max(0,Math.cos(fe-1.07));return new e.Color(ne).multiplyScalar(ee*(.6+.31*Math.sin(fe)+.66*Se**16+.26*Math.cos(3*fe+.5)**8))}for(let fe=0;fe<N;fe++){let Se=fe*2*Math.PI/N,Ie=q*Math.cos(Se),xe=q*Math.sin(Se),Re=i(M.x+J+Ie*Math.cos($),M.y+U+xe,z+k*(W+Ie*Math.sin($)));if(oe>=9){let Me=i(Math.cos(Se)*Math.cos($),Math.sin(Se),k*Math.cos(Se)*Math.sin($));Re.formNormal=Me.addScaledVector(Z,-Me.dot(Z)-ie).normalize(),Re.formTint=ue(Se)}Ae.push(Re)}if(O.push([]),G)for(let fe=0;fe<N;fe++){let Se=l.length/3;oe===1&&(O[0][fe]=Se),O[oe][fe]=Se+1;let Ie=(fe+1)%N,xe=oe>9?ne:ue((fe+.5)*2*Math.PI/N);q>0&&d(G[fe],Ae[fe],Ae[Ie],xe),d(G[fe],Ae[Ie],G[Ie],xe)}G=Ae});let V=[1,9,13,15,17,20,P.length-1];for(let J=1;J<V.length;J++)for(let U=0;U<N;U+=6){let W=O[V[J-1]],q=O[V[J]],ee=(U+6)%N;h.push(W[U],q[U],q[ee],W[U],q[ee],W[ee])}},k=Q?-y.side:y.side,z=Q?y.inner:y.hinge[1],R=(P,N,G)=>S(P,N,z+k*G),T=Q?9856308:10975296,D=Q?4599331:6899249,M=R(.823,.454,0),F=(P,N,G)=>{let[O,V]=[[-1,-.81],[-.68,-1],[.68,-1],[1,-.81],[1,.81],[.68,1],[-.68,1],[-1,.81]][P%8];return i(M.x+O*(.023-N),M.y+V*(.074-N)-.009,z+k*G)};h.all=!0;for(let P=0;P<8;P++){let N=F(P,0,.001),G=F(P+1,0,.001),O=F(P,.003,.005),V=F(P+1,.003,.005);d(N,G,O,T),d(O,G,V,P<3?D:T),d(O,V,R(.823,.454,.005),D)}h.all=!1,L([[0,0,0,.032,.32],[0,0,.006,.032,.37],[0,0,.009,.029,1.24],[0,0,.01,.026,.57],[0,0,.012,.025,1.15],[0,0,.014,.019,.68],[0,0,.017,.016,.45],[0,0,.021,.017,1.16],[0,0,.023,.013,.69],[0,0,.046,.012,.74],[-.003,0,.054,.012,.86],[-.009,.001,.061,.012,1],[-.018,.002,.064,.011,.87],[-.026,.003,.065,.013,1.22],[-.029,.003,.065,.013,.59],[-.034,.003,.065,.011,.86],[-.06,.001,.065,.012,1.08],[-.088,-.005,.065,.014,1],[-.106,-.007,.064,.014,.91],[-.117,-.006,.061,.013,.79],[-.124,-.004,.056,.011,1.1],[-.128,-.003,.05,.008,.79],[-.129,-.003,.046,0,.47]],24);for(let P of[.454-.052/C,.454+.069/C])g(R(.823,P,0),R(.823,P,.008),.005,T),g(R(.82,P-6e-4,.0082),R(.826,P+6e-4,.0082),72e-5,D);let _=.454+.044/C;g(R(.823,_,.005),R(.823,_,.006),.0058,2431252),d(R(.823,_,.006),R(.818,_+.007,.006),R(.828,_+.007,.006),2431252),h.all=!0;let H=[R(.5,.151,.009),R(.555,.198,.009),R(.5,.245,.009),R(.445,.198,.009)];for(let P=0;P<4;P++)g(H[P],H[(P+1)%4],.008,P<2?D:T);h.all=!1}h.all=!0;for(let Q of[.17,.83]){let k=(R,T,D)=>S(R,Q+T/C,y.hinge[1]+y.side*D),z=[[.011,-.034],[.083,-.034],[.235,-.014],[.253,-.024],[.284,0],[.253,.024],[.235,.014],[.083,.034],[.011,.034]];for(let R=0;R<z.length;R++){let T=z[R],D=z[(R+1)%z.length];d(k(.063,0,.017),k(...T,.014),k(...D,.014),R<4?6047028:5455405),d(k(...T,0),k(...D,0),k(...D,.014),3155234),d(k(...T,0),k(...D,.014),k(...T,.014),R<4?9729101:3155234)}h.all=!1;for(let R of[.061,.137,.25]){g(k(R,0,.014),k(R,0,.019),.011,5322530),g(k(R,0,.019),k(R,0,.023),.009,11700563),g(k(R,0,.023),k(R,0,.024),.0068,14858102);let T=.0028*Math.sin(38*R);g(k(R-.004,-T,.0241),k(R+.004,T,.0241),96e-5,5255716)}h.all=!0,g(k(.018,-.059,.016),k(.018,.059,.016),.015,4469796)}p(f,y.id+"_lever")}let I=v=>{let f=v.geometry.boundingBox;return f.max.x-f.min.x<f.max.z-f.min.z?"gable":f.min.z>-3.52?"front":"rear"},w=0;function x(v,f,y,{door:B,pair:C,wall:S,underEave:Q,sunk:k=0}){let z=f/2,R=y/2,T=B?.092:.066,D=[4601385,11045210,7760717,11835493,5589042];function M(H,P,N,G,O,V,J,U=D){let W=O/2,q=Math.min(.011,W*.42),ee=[[-W,V],[-W,J-q],[-W+q,J],[W-q,J],[W,J-q],[W,V]],oe=++w*.381;function ae(Z){return ee.map(([ie,Ae])=>{let ne=H?v(P+ie,N+Z,Ae):v(P+Z,N+ie,Ae);return ne.boardUV=[Z+oe,ie+Ae*.46+oe*.37,1],ne})}let te=ae((H?-1:1)*G/2),$=ae((H?1:-1)*G/2);c=Z=>Z.boardUV;for(let Z=0;Z<5;Z++)d(te[Z],te[Z+1],$[Z],U[Z]),d($[Z],te[Z+1],$[Z+1],U[Z]),Z>0&&Z<5&&(d(te[0],te[Z],te[Z+1],6047541),d($[0],$[Z],$[Z+1],7559744));c=null}let F=[3615524,7821113,5325358,8874305,4272676],L=z+(B?.006:-.025),_=2*(L+T);for(let H of[-1,1]){let P=H*(L+T/2);M(!0,P,0,y,T,-.028,.053-k),M(!0,H*(L+.008),0,y,.016,.049,.067,F);for(let N of[R-.072,.082-R])g(v(P,N,.05),v(P,N,.058),.007,5193004)}if(Q)S==="front"?(M(!1,0,R+.028,_,.056,-.026,.065),w+=2,M(!1,0,R+.064,_+.056,.022,.008,.094,F)):(w+=3,M(!1,0,R+.069,_+.104,.022,.008,.118,F));else{if(M(!1,0,R+.031,_,.062,-.026,.064),M(!1,0,R+.069,_+.044,.018,-.019,.077,F),M(!1,0,R+.095,_+.106,.034,-.025,B?.16:.108),C&&M(!0,0,0,y,.082,-.012,.063),B||C)return;M(!1,0,R+.117,_+.119,.013,.008,.116,F)}for(let H of[-R*.685,R*.67]){let P=L-.011;g(v(P,H-.042,.071),v(P,H+.042,.071),.012,5784622),g(v(P,H+.028,.071),v(P,H+.043,.071),.013,12095838)}if(S==="front"){M(!1,0,-R-.026,_,.055,-.026,.053);return}M(!1,0,-R-.063,_-.071,.072,-.032,.054,F),M(!1,0,-R-.015,_+.102,.049,-.036,.157),M(!1,0,-R-.047,_+.067,.017,.021,.135,F);for(let H of[-1,1]){let P=H*(z-.053),N=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],G=J=>N.map(([U,W])=>v(P+J*.025,U-R,W)),O=G(-1),V=G(1);for(let J=1;J<O.length;J++)d(O[J-1],V[J-1],O[J],5323305),d(V[J],V[J-1],O[J],6769974),J>1&&(d(O[0],O[J-1],O[J],5654063),d(V[0],V[J-1],V[J],8480330))}}let b=zh({v:i,tri:d,rod:g,grain:v=>{c=v},mark:()=>l.length/3}),E={};for(let v of[...a].sort((f,y)=>I(f).localeCompare(I(y)))){let D=function(F,L,_,H,P){let N=_*.5,G=[[-H,-.003],[-H,P-.005],[-H*.65,P],[H*.65,P],[H,P-.005],[H,-.003]],O=G.map(([U,W])=>F?T(L+U,-N,W):T(-N,L+U,W)),V=G.map(([U,W])=>F?T(L+U,N,W):T(N,L+U,W)),J=F?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let U=0;U<5;U++)d(O[U],O[U+1],V[U],J[U]),d(V[U],O[U+1],V[U+1],J[U])},f=I(v),y=E[f]??={start:l.length/3,count:0};if(!y.count&&(f==="front"&&o||f==="rear"&&t)){f==="front"?s=b.porch():b.rear();let F=Yn[f==="front"?0:1];x((L,_,H)=>i((F.x[0]+F.x[1])/2+F.side*L,(F.y[0]+F.y[1])/2+_,F.hinge[1]+F.side*H),F.x[1]-F.x[0],F.y[1]-F.y[0],{door:!0,sunk:f==="rear"?.035:0})}let B=v.geometry.boundingBox,C=B.getCenter(i()),S=B.getSize(i()),Q=S.z>S.x,k=Q?i(Math.sign(C.x-1.47),0,0):i(0,0,Math.sign(C.z+3.52)),z=i(0,1,0).cross(k),R=Math.max(S.x,S.z),T=(F,L,_)=>C.clone().addScaledVector(z,F).addScaledVector(k,_).setY(C.y+L);g(T(-.038,.005,.036),T(.022,.005,.036),.009,6705206),g(T(.018,.005,.036),T(.03,.028,.04),.01,11962696),D(!0,0,.94*S.y,.016*R,.026),D(!1,0,.91*R,.009*S.y,.02);for(let F of[-1,1])D(!0,F*.452*R,.94*S.y,.012*R,.022),D(!1,F*.462*S.y,.92*R,.008*S.y,.023);f==="rear"&&C.y<2.4&&C.x>3?C.x<4.666&&x((F,L,_)=>T(F-R*.5,L,_),2*R,S.y,{pair:!0}):x(T,R,S.y,{wall:f,underEave:!Q&&C.y>2.4}),y.count=l.length/3-y.start}l.length&&(p(r,"window_beads").userData.sashRanges=E)}var{sin:ii,cos:Jl,PI:dx,hypot:Gh,abs:Nh,min:hx,max:Wh,floor:Uc}=Math,hs=2*dx,ms=[10,-1],qc={near:320,far:520,last:46},mx=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],Ph=[12890517,11904138,13812648,11117204,12558983,10724766,11776938,11575175],px=[28,14,7],gx=(e,t,n)=>{let o=hx(1,Wh(0,(n-e)/(t-e)));return o*o*(3-2*o)};function vx(e,t){if(mx.some(([r,a,i])=>Gh(e-r,t-a)<i))return 0;let n=e-ut.centre[0],o=t-ut.centre[1];return Nh(n*ut.axis[0]+o*ut.axis[1])<3.4&&Nh(o*ut.axis[0]-n*ut.axis[1])<.95?0:gx(-.42,.55,.62*ii(.41*e+.57*t+1.1)+.38*ii(1.13*t-.74*e+2.3))}function Oh(e,t,n=()=>!1,o=!1,r=()=>!1){let a=4580,i=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,l=[],m=[],u=[],A=[],c=[],s=new Map,h=new st,d=(f,y)=>Uc(f)*512+Uc(y),g=(f,y,B)=>{for(let C=-1;C<=1;C++)for(let S=-1;S<=1;S++)for(let[Q,k,z]of s.get(d(f+C,y+S))||[])if(Gh(f-Q,y-k)<.86*(B+z))return!0;return!1},p=0,I=0,w=0;function x(f,y,B){let C=e(f,y);if(C==null||C<t-.055-.3*B||C>t+.075||n(f,y,B)||g(f,y,B))return!1;let S=d(f,y);s.has(S)||s.set(S,[]),s.get(S).push([f,y,B]);let Q=B>.14,k=px[Q?0:B>.045?1:2]-(o&&B>.045?Q?6:2:0),z=Q?o?6:9:B>.045?3:2,R=i()*hs,T=.6+.34*i(),D=B*(Q?.36+.3*i():.34+.3*i()),M=[i()*hs,i()*hs,i()*hs],F=[.04+.08*i(),.03+.05*i(),.05*i()],L=(i()-.5)*.7,_=[(i()-.5)*.34,(i()-.5)*.34],H=Jl(R),P=ii(R),N=l.length/3,G=h.set(Ph[Uc(i()*Ph.length)]).multiplyScalar(.82+.3*i()).toArray(),O=(p+w)*.618034%1;return r(f,y,B)?(w++,!0):(Mc(Sc({lobes:M,deep:F,lean:L,off:_,big:Q}),k,z,N,(V,J,U)=>{let W=B*V,q=B*T*U;l.push(f+H*W-P*q,C+D*J,y+P*W+H*q),m.push(...G),u.push(B),A.push(O,J)},c,Q?1:.9),p++,B>.14&&I++,!0)}let b=null;for(let f=0;f<hs;){let y=Jl(f),B=ii(f),C=b===null?12:Wh(12,b-3),S=C;for(;S<60;){let F=e(ms[0]+y*S,ms[1]+B*S);if(F==null||F<t)break;C=S,S+=.4}if(S>=60){f+=.02,b=null;continue}for(let F=0;F<7;F++){let L=(C+S)/2,_=e(ms[0]+y*L,ms[1]+B*L);_!=null&&_>=t?C=L:S=L}b=C;let Q=ms[0]+y*C,k=ms[1]+B*C,z=vx(Q,k),R=.3+.34*i();if(f+=R/C,i()>.72*z)continue;let T=(F,L)=>[Q-B*F+y*L,k+y*F+B*L],D=i();if(z>.3&&D<.12){let F=.15+.19*i()**1.5,L=T(0,.1+.55*i());if(x(...L,F))for(let _=0;_<3;_++){let H=i()*hs,P=.03+.07*i()**2;x(L[0]+Jl(H)*(F+P)*1.02,L[1]+ii(H)*(F+P)*1.02,P)}}let M=Uc((o?.5:1)*(1+3.4*z));for(let F=0;F<M;F++)x(...T((i()-.5)*.9,-.32+1.15*(i()+i())/2),(o?.03:.018)+.1*i()**2.4)}let E=new Je;for(let[f,y,B]of[["position",l,3],["color",m,3],["girth",u,1],["worn",A,2]])E.setAttribute(f,new Ne(y,B));E.setIndex(c),E.computeVertexNormals();let v=new ye(E,new pt({vertexColors:!0}));return v.name="shore_stones",v.userData.stones=p,v.userData.boulders=I,xx(v.material,t),v}function xx(e,t){e.customProgramCacheKey=()=>"worn-stones",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn, vWornAt, vWornN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vWorn = vec3(worn, girth); vWornAt = position; vWornN = normal;
      { float away = distance(position, cameraPosition); transformed.y -= (girth * .95 + .03) * smoothstep(${qc.near}., ${qc.far}., away * max(1. / girth, ${(qc.far/qc.last).toFixed(2)})); }`),n.fragmentShader=`varying vec3 vWorn, vWornAt, vWornN;
`+os+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = wornStone(vColor.rgb, vWornAt, normalize(vWornN), cameraPosition, vWorn, ${t.toFixed(4)});`)}}function Uh(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let r=new Map,a=[],i=new Int32Array(o.count);for(let x=0;x<o.count;x++){let b=[o.getX(x),o.getY(x),o.getZ(x)],E=b.map(v=>Math.round(v*1e4)).join();r.has(E)||(r.set(E,a.length),a.push(b)),i[x]=r.get(E)}let l=a.length,m=(x,b)=>x<b?x*l+b:b*l+x,u=new Map;for(let x=0;x<n.count;x+=3)for(let b=0;b<3;b++){let E=i[n.getX(x+b)],v=i[n.getX(x+(b+1)%3)];E!==v&&u.set(m(E,v),(u.get(m(E,v))||0)+1)}let A=[...u].filter(([,x])=>x===1).map(([x])=>[Math.floor(x/l),x%l]),c=[...new Set(A.flat())],s=new Map;for(let[x,b]of A){let E=a[x],v=a[b].map((B,C)=>B-E[C]),f=Math.hypot(...v);if(f<2*.004)continue;let y=[];for(let B of c){let C=[a[B][0]-E[0],a[B][1]-E[1],a[B][2]-E[2]],S=(C[0]*v[0]+C[1]*v[1]+C[2]*v[2])/f/f;S*f<.004||(1-S)*f<.004||Math.hypot(C[0]-S*v[0],C[1]-S*v[1],C[2]-S*v[2])<.001&&y.push(B)}y.length&&s.set(m(x,b),y)}if(!s.size)return 0;let h=[],d=[...i],g=[],p=x=>a[d[x]],I=x=>{for(let b=0;b<3;b++){let E=x[b],v=x[(b+1)%3],f=x[(b+2)%3],y=p(E),B=p(v),C=s.get(m(d[E],d[v]))||s.get(x.cut?.[b]);if(!C)continue;let S=B.map((_,H)=>_-y[H]),Q=S[0]**2+S[1]**2+S[2]**2,k=_=>((a[_][0]-y[0])*S[0]+(a[_][1]-y[1])*S[1]+(a[_][2]-y[2])*S[2])/Q,z=C.map(_=>[k(_),_]).filter(([_])=>_>1e-4&&_<1-1e-4).sort((_,H)=>_[0]-H[0]);if(!z.length)continue;let[R,T]=z[z.length>>1],D=o.count+h.length,M=x.cut?.[b]??m(d[E],d[v]);h.push([E,v,R]),d.push(T);let F=[E,D,f],L=[D,v,f];F.cut=[M,void 0,x.cut?.[(b+2)%3]],L.cut=[M,x.cut?.[(b+1)%3],void 0],I(F),I(L);return}g.push(x[0],x[1],x[2])};for(let x=0;x<n.count;x+=3)I([n.getX(x),n.getX(x+1),n.getX(x+2)]);let w=o.count+h.length;for(let[x,b]of Object.entries(e.attributes)){let E=b.itemSize,v=new t(new b.array.constructor(w*E),E,b.normalized);for(let f=0;f<o.count;f++)for(let y=0;y<E;y++)v.setComponent(f,y,b.getComponent(f,y));h.forEach(([f,y,B],C)=>{let S=o.count+C;for(let Q=0;Q<E;Q++)v.setComponent(S,Q,x==="position"?a[d[S]][Q]:v.getComponent(f,Q)*(1-B)+v.getComponent(y,Q)*B)}),e.setAttribute(x,v)}return e.setIndex(new t(new(w>65535?Uint32Array:Uint16Array)(g),1)),h.length}function qh(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,r=Int32Array.from({length:n.count},(A,c)=>c),a=A=>{for(;r[A]!==A;)A=r[A]=r[r[A]];return A};for(let A=0;A<n.count;A++){let c=[n.getX(A),n.getY(A),n.getZ(A)].map(s=>Math.round(s*1e3)).join();o.has(c)?r[a(A)]=a(o.get(c)):o.set(c,A)}for(let A=0;A<t.count;A+=3){let c=a(t.getX(A));r[a(t.getX(A+1))]=c,r[a(t.getX(A+2))]=c}let i=new Map;for(let A=0;A<t.count;A+=3){let c=a(t.getX(A)),s=i.get(c)||i.set(c,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(c);s.n++;for(let h=0;h<3;h++){let d=t.getX(A+h);[n.getX(d),n.getY(d),n.getZ(d)].forEach((g,p)=>{s.lo[p]=Math.min(s.lo[p],g),s.hi[p]=Math.max(s.hi[p],g)})}}let l=A=>{let c=i.get(A),[s,h,d]=c.hi.map((g,p)=>g-c.lo[p]);return c.n<=24&&s<.4&&d<.4&&s>.1&&d>.1&&h>4},m=[];for(let A=0;A<t.count;A+=3)l(a(t.getX(A)))||m.push(t.getX(A),t.getX(A+1),t.getX(A+2));let u=(t.count-m.length)/3;return u&&e.setIndex(new t.constructor(new t.array.constructor(m),1)),u}var Vh={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var Xl={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var Vc={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Dr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var de={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var Kc=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Kh=[],Yh=e=>{Kh.push(e)},no=e=>{for(let t of Kh)t(e);Kc&&window.parent.postMessage({isola:"v1",...e},location.origin)},Ix={opening:!1};function jh(e,t,n){return new Promise(o=>{let r=null,a=!1,i=()=>{clearTimeout(l),removeEventListener("message",m),o(r)},l=setTimeout(()=>{a||i()},2500);function m(u){u.origin!==location.origin||!u.data||(u.data.isola==="ack"?(a=!0,Ix.opening=!!u.data.opening):u.data.isola==="go"&&(u.data.world instanceof Blob&&(r=u.data.world),i()))}addEventListener("message",m),no({type:"hello",glb:e,build:t,bytes:n})})}function Jh(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let r=Array.from({length:32},()=>new X),a=new Uint8Array(32),i=new X,l=new Ee(new Float32Array(o.count*3),3);for(let d=0;d<o.count;d++){let g=Math.round(31*o.getX(d));if(g<0||g>31)return null;o.getY(d)<.99&&(r[g].add(i.fromBufferAttribute(n,d).applyMatrix4(e.matrixWorld)),a[g]++)}if(a.some(d=>d!==8))return null;let m=new X(.006,0,.06),u=new Float32Array(32),A=new X,c=0,s=0,h=0;for(let d=0;d<r.length;d++){let g=Math.max(0,(d-2)/29),p=4*g*(1-g);r[d].multiplyScalar(1/a[d]).addScaledVector(m,Qt.smoothstep(g,.9,1)),d&&(i.subVectors(r[d],r[d-1]),u[d]=u[d-1]+i.length(),i.normalize(),A.addScaledVector(i,g-s),c+=i.y*(p-h)),s=g,h=p}if(Math.abs(c)<.01)return null;for(let d=0;d<o.count;d++){let g=Math.round(31*o.getX(d));l.setXYZ(d,Math.max(0,(g-2)/29),u[g],o.getY(d))}return t.setAttribute("cord",l),{eye:r[2],sag:A.divideScalar(c),tie:m}}var Xh=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,$h=`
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
`;var{sin:ps,cos:Yc,PI:ci,abs:an,min:ro,max:Ft,hypot:li,floor:Zl,sign:Cx}=Math,xt=(e,t,n)=>new X(e,t,n),Zh={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},Sx=1,Mx=2,em=3,Qx=4,tm=5,Rx=6,om=7,nm=8,rm=9,am=10,kx=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],Tx={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},gs=e=>e<=0?0:e>=12?13:e+.5,Dx=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],sm=(e,t,n,o,r)=>t+.5*r*(n-e+r*(2*e-5*t+4*n-o+r*(3*(t-n)+o-e))),Ai=(e,t)=>{if(e<0){let o=Ai(0,t),r=Ai(1,t);return o.map((a,i)=>2*a-r[i])}if(e>12){let o=Ai(12,t),r=Ai(11,t);return o.map((a,i)=>2*a-r[i])}if(e===0||e===12){let o=Tx[e?1:-1][t];return[o[0],.0175,o[1]]}let n=kx[an(e-6)][t];return[Dx[e],n[0],n[1]]},zx=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>Ai(o-1,t))),gn=(e,t)=>{let n=ro(12.99999,Ft(0,t*13)),o=ro(11,Ft(0,n<1.5?0:Zl(n-.5))),r=gs(o),a=gs(o+1),i=a-r,l=(n-r)/i,m=zx[e],u=(A,c)=>{let s=A?gs(A)-gs(A-1):1.5,h=A<12?gs(A+1)-gs(A):1.5,d=(m[A+1][c]-m[A][c])/s,g=(m[A+2][c]-m[A+1][c])/h;return(d*h+g*s)/(s+h)};return[0,1,2].map(A=>{let c=m[o+1][A],s=m[o+2][A],h=u(o,A)*i,d=u(o+1,A)*i,g=l*l,p=g*l;return(2*p-3*g+1)*c+(p-2*g+l)*h+(3*g-2*p)*s+(p-g)*d})},_x=(e,t)=>e<0?gn(0,t).map((n,o)=>2*n-gn(1,t)[o]):e>6?gn(6,t).map((n,o)=>2*n-gn(5,t)[o]):gn(e,t),cr=(e,t)=>{let n=ro(5,Zl(t)),o=t-n,r=[-1,0,1,2].map(a=>_x(n+a,e));return[0,1,2].map(a=>sm(r[0][a],r[1][a],r[2][a],r[3][a],o))},ui=(e,t)=>{let o=cr(Ft(0,e-.004),t),r=cr(ro(1,e+.004),t),a=cr(e,Ft(0,t-.05)),i=cr(e,ro(6,t+.05)),l=xt(r[0]-o[0],r[2]-o[2],r[1]-o[1]);return xt(i[0]-a[0],i[2]-a[2],i[1]-a[1]).cross(l).normalize().multiplyScalar(-1)},$l=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;gn(4,r)[0]<e?t=r:n=r}return(t+n)/2},fa=.027,jc=(e,t,n=fa)=>{let o=cr(e,t),r=ui(e,t);return xt(o[0]-r.x*n,o[2]-r.y*n,Ft(.004,o[1]-r.z*n))},fi=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;gn(6,r)[0]<e?t=r:n=r}return gn(6,(t+n)/2)},_o={x:.48,w:.05,y:.058,t:.0175};function im(e=!1){let{put:t,index:n,mesh:o}=_a(xt(1,1,1),e,900),[r,a]=Zh.c,[i,l]=Zh.axis,m=(w,x)=>x?xt(w.x*i-w.z*l,w.y,w.x*l+w.z*i):xt(r+w.x*i-w.z*l,.02+w.y,a+w.x*l+w.z*i),u=(w,x,b,E,v)=>v?n.push(w,b,x,w,E,b):n.push(w,x,b,w,b,E),A=(w,x)=>w*20+x,c=(w,x,b=0)=>{let E=Ft(0,ro(1,(fi(Ft(-1.2,ro(1.2,w)))[2]-x)/.2)),v=x<_o.y-.01?.3*Ft(0,1-Ft(0,an(an(w)-_o.x)-_o.w)/.07):0,f=.26*Ft(0,ro(1,(an(w)-.8)/.25));return Ft(.25,1-.38*E-v-f*(.4+.6*E))},s=e?26:46,h=.0062;for(let w of[1,-1])for(let x=0;x<6;x++)for(let b of[0,1]){let E=e?[0,.5,1]:[0,.33,.67,1],v=[],f=b?[...E.map(y=>[y,-fa-h*.8*(1-y),0]),[1,-fa-h*.8,1]]:[[0,-.001,1],[0,h-.0014,1],...E.map(y=>[y+(y?0:.02),h*(1-y),0])];for(let[y,B,C]of f){let S=[];for(let Q=0;Q<=s;Q++){let k=Q/s,z=k,R=ro(6,x+y),T=cr(z,R),D=ui(z,R),M=ro(1,ro(z,1-z)*14),F=b?B:B*M,L=xt(T[0]+D.x*F,T[2]+D.y*F,Ft(b?.003:0,T[1]+D.z*F)),_=xt(0,1,0).addScaledVector(D,-D.y).normalize(),H=b?C?_.clone():D.clone().multiplyScalar(-1):C?_.clone().multiplyScalar(-1).addScaledVector(D,.35):D.clone();H.normalize(),L.z*=w,H.z*=w;let P=T[0],N=(y-.5)*2,G=li(...gn(x+1,z).map((O,V)=>O-gn(x,z)[V]))/2;S.push(t(m(L),m(H,1),[P,N*G,C?1:0,A(b?Mx:Sx,x+(w<0?6:0))],[G,1,1.2,b?c(P,T[2])*(C?.62:1):C?.5:1]))}v.push(S)}for(let y=0;y+1<v.length;y++){if(!b&&y===1)continue;let B=b&&y===v.length-2?w>0:w>0!=!!b;for(let C=0;C<s;C++)u(v[y][C],v[y+1][C],v[y+1][C+1],v[y][C+1],B)}}function d(w,x,b,E,v,{r:f=.004,caps:y=[1,1],shade:B=()=>1,h:C=null}={}){let S=e?1:2,Q=4*(S+1),k=[],z=[];for(let L=0;L<=x;L++)z.push(b(L/x));let R=0,T=z.map(([L,_],H)=>{let P=z[Ft(0,H-1)][0],N=z[ro(x,H+1)][0],G=N.clone().sub(P).normalize(),O=_.clone().addScaledVector(G,-_.dot(G)).normalize();return[L,G,O,G.clone().cross(O)]}),D=z.reduce((L,_,H)=>L+(H?_[0].distanceTo(z[H-1][0]):0),0),M=(L,_)=>{let[H,P,N,G]=T[L],[O,V]=C?C(L/x):[E,v],J=[],U=ro(f,O*.8,V*.8),W=_?U*.45:0;for(let q=0;q<4;q++)for(let ee=0;ee<=S;ee++){let oe=(q+ee/S)*ci/2,ae=[1,-1,-1,1][q],te=[1,1,-1,-1][q],$=Yc(oe),Z=ps(oe),ie=ae*(O-U-W)+$*U,Ae=te*(V-U-W)+Z*U,ne=H.clone().addScaledVector(N,ie).addScaledVector(G,Ae),ue=N.clone().multiplyScalar($).addScaledVector(G,Z).addScaledVector(P,_*.8).normalize();J.push(t(m(ne),m(ue,1),[R-D/2,ie,Ae,w],[O,V,D/2,B(ne,ue)]))}return J},F=ro(.0035,D/x*.3);for(let L=0;L<=x;L++)if(L&&(R+=z[L][0].distanceTo(z[L-1][0])),L===0&&y[0])k.push(M(0,-1)),T[0][0]=T[0][0].clone().addScaledVector(T[0][1],F),k.push(M(0,0));else if(L===x&&y[1]){let _=T[x][0].clone();T[x][0]=_.clone().addScaledVector(T[x][1],-F),k.push(M(x,0)),T[x][0]=_,k.push(M(x,1))}else k.push(M(L,0));for(let L=0;L+1<k.length;L++)for(let _=0;_<Q;_++)u(k[L][_],k[L][(_+1)%Q],k[L+1][(_+1)%Q],k[L+1][_]);for(let L of[0,1])if(y[L]){let _=k[L?k.length-1:0],[H,P]=T[L?x:0],N=P.clone().multiplyScalar(L?1:-1),G=t(m(H),m(N,1),[(L?1:-1)*D/2,0,0,w],[E,v,D/2,B(H,N)]);for(let O=0;O<Q;O++)L?n.push(G,_[O],_[(O+1)%Q]):n.push(G,_[(O+1)%Q],_[O])}}let g=xt(0,0,1),p=xt(0,1,0);{let w=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],x=w.length-1,b=f=>{let y=ro(x-1e-6,f*x),B=Zl(y),C=y-B,S=k=>w[Ft(0,ro(x,k))];return[0,1].map(k=>sm(S(B-1)[k],S(B)[k],S(B+1)[k],S(B+2)[k],C))},E=f=>.026+.012*Ft(0,ro(1,(an(f)-.8)/.3)),v=f=>{let y=b(Ft(0,f-.01)),B=b(ro(1,f+.01)),C=li(B[0]-y[0],B[1]-y[1]);return[-(B[1]-y[1])/C,(B[0]-y[0])/C]};d(A(om,0),e?40:70,f=>{let y=b(f),B=v(f),C=E(y[0]);return[xt(y[0]+B[0]*C,y[1]+B[1]*C,0),g]},.0175,.03,{r:.006,h:f=>[.0175+.002*Ft(0,an(f-.5)*2-.93)/.07,E(b(f)[0])]});for(let f of[1,-1])d(A(om,f>0?1:2),9,y=>{let B=f>0?1:0,C=y*5.9+.05,S=cr(B,C);return[xt(S[0]-f*(.04-.006*y),S[2]+.012*(1-y),0),g]},.023,.016,{r:.004,shade:y=>c(y.x,y.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((w,x)=>{let b=$l(w);d(A(em,x),e?18:30,E=>{let v=E*2-1,f=an(v)*5.88,y=jc(b,f,fa+.0085);if(f<.9){let B=jc(b,.9,fa+.0085);y.y=Ft(y.y,B.y)}return y.z*=Cx(v)||1,an(v)<.02&&(y.z=0),[y,xt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:E=>c(E.x,E.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([w,x],b)=>{let E=v=>-.0585+.078*v*v+.002*ps(b*2.1);d(A(Qx,b),e?6:12,v=>{let f=(v*2-1)*x;return[xt(f+.008*ps(b*3),E(f),w*(1-.1*(f/x)**2)),g]},.048,.0065,{r:.0035,shade:(v,f)=>c(v.x,v.y+.03)*(f.y<-.3?.5:1)*(1-.22*Ft(0,(an(v.z)-.2)/.06))})});for(let w of[1,-1])d(A(em,w>0?10:11),e?10:18,x=>{let b=(x*2-1)*.74,E=$l(b),v=3,f=6;for(let B=0;B<18;B++){let C=(v+f)/2;cr(E,C)[2]<.029?v=C:f=C}let y=jc(E,v,fa+.021);return y.y=.029,y.z*=w,[y,p]},.0125,.0065,{r:.003,shade:x=>c(x.x,x.y)});for(let w of[1,-1]){let x=$l(w*_o.x),b=4,E=6;for(let f=0;f<18;f++){let y=(b+E)/2;cr(x,y)[2]<_o.y?b=y:E=y}let v=jc(x,b,fa+.004).z;d(A(nm,w>0?1:0),12,f=>[xt(w*_o.x,_o.y+.003*Yc((f-.5)*ci),(f*2-1)*v),xt(1,0,0)],_o.w,_o.t,{r:.006,shade:(f,y)=>(y.y<-.3?.42:1)*(1-.34*Ft(0,(an(f.z)-.28)/.13))});for(let f of[1,-1]){let y=fi(w*_o.x);d(A(nm,2+(w>0?2:0)+(f>0?1:0)),6,B=>{let C=B*ci/2,S=y[2]-_o.y-.012;return[xt(w*_o.x,_o.y+_o.t+.004+S*(1-Yc(C))*.92,f*(v-.004-.07*(1-ps(C))+.01*B)),xt(1,0,0)]},.0095,.009,{r:.003,h:B=>[.0095,.007+.009*ps(B*ci)],shade:()=>.86})}}for(let w of[1,-1]){let x=(b,E,v)=>{let f=b,y=gn(6,f),B=ui(f,5.9),C=li(B.x,B.z)||1,S=xt(B.x/C,0,B.z/C);return xt(y[0]+S.x*E,y[2]+v,Ft(.012,y[1]+S.z*E)*w)};d(A(tm,w>0?0:1),e?30:54,b=>{let E=ui(b,5.9),v=li(E.x,E.z)||1;return[x(b,-.0145,.0275),xt(E.x/v,.12,w*E.z/v)]},.0295,.0265,{r:.007,shade:(b,E)=>{let v=E.z*w<-.3;return E.y<-.4?.5:v?.74:1}}),d(A(Rx,w>0?0:1),e?30:54,b=>{let E=ui(b,5.8),v=li(E.x,E.z)||1;return[x(b,.0065,-.0165),xt(0,1,0).addScaledVector(xt(E.x/v,0,w*E.z/v),-.12)]},.0125,.0085,{r:.006,shade:(b,E)=>E.y<-.4?.72:1})}for(let[w,x,b]of[[1,.945,1.225],[-1,.93,1.262]]){let E=e?5:9,v=e?4:8,f=C=>Ft(.003,fi(w*C)[1]-.03),y=(C,S)=>fi(w*C)[2]+.03+.008*(1-S*S),B=[];for(let C=0;C<=E;C++){let S=x+(b-x)*C/E,Q=[];for(let k=0;k<=v;k++){let z=k/v*2-1,R=C===0?.035*(1-z*z):.035*(1-z*z)*(1-C/E)**2;Q.push(t(m(xt(w*(S+R),y(S,z),z*f(S))),m(xt(0,1,.06*z).normalize(),1),[w*(S+R),z*f(S),0,A(rm,w>0?0:1)],[f(S),1,1.3,1-.3*Ft(0,an(z)-.72)/.28]))}B.push(Q)}for(let C=0;C<E;C++)for(let S=0;S<v;S++)u(B[C][S],B[C][S+1],B[C+1][S+1],B[C+1][S],w<0);d(A(rm,w>0?2:3),e?6:12,C=>{let S=C*2-1;return[xt(w*(x+.035*(1-S*S)),y(x,S)-.01,S*(f(x)+.006)),p]},.0125,.007,{r:.004,shade:(C,S)=>S.y<-.3?.5:.95})}for(let w of[1,-1]){let b=fi(.15),E=b[2]+.054,v=w*(b[1]-.016);d(A(tm,w>0?2:3),4,y=>[xt(.15+(y-.5)*.17,E+.0045,v),g],.023,.0085,{r:.005});let f=y=>{let B=(y-.5)*1.36*ci;return xt(.15+.024*ps(B)*(1+.1*an(y-.5)*2),E+.052-.03*Yc(B),v)};d(A(am,0),e?9:16,y=>[f(y),g],.0052,.0046,{r:.0044}),d(A(am,1),2,y=>[xt(.15,E+.008+.016*y,v),g],.0064,.0064,{r:.006})}return o()}var cm=`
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
`;var yt={c:{value:new X(0,.02,0)},axis:{value:new Ce(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function lm(e,t={value:.02}){yt.level=t,e.then(n=>{yt.c.value.set(n.center[0],.02,n.center[1]);let o=0,r=[1,0];for(let a of n.polygon)for(let i of n.polygon){let l=i[0]-a[0],m=i[1]-a[1],u=l*l+m*m;u>o&&(o=u,r=[l,m])}yt.axis.value.set(r[0],r[1]).normalize(),yt.ready=!0}).catch(()=>{})}var vs=e=>2*Math.PI/e;function fm(e,t=yt.level.value){yt.heave.value=t-.02+.02*Math.sin(e*vs(4.3))+.008*Math.sin(e*vs(3.1)+1.3),yt.roll.value=.021*Math.sin(e*vs(4.7)+.7)+.009*Math.sin(e*vs(3.3)),yt.pitch.value=.012*Math.sin(e*vs(3.9)+2)+.005*Math.sin(e*vs(5)+.4)}function Am(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&Jh(t),r={value:t.matrixWorld.clone().invert()},a=e.onBeforeCompile;e.onBeforeCompile=i=>{a&&a.call(e,i),Object.assign(i.uniforms,{uBoatC:yt.c,uBoatAxis:yt.axis,uBoatHeave:yt.heave,uBoatRoll:yt.roll,uBoatPitch:yt.pitch,uBoatInv:r}),o&&Object.assign(i.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||(i.uniforms.uBoatSea=yt.level);let l=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";i.vertexShader=l+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?Xh:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),i.fragmentShader=l+(n?"":La+cm)+i.fragmentShader.replace("#include <opaque_fragment>",(o?$h:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-"+(o?"mooring":n?"rope":"hull-v482")}var{sin:lr,cos:Jc,PI:Lx,abs:di,min:um,max:dm}=Math,Nn=(e,t,n)=>new X(e,t,n),ef=Lx*2,Ar={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Pn={t:.335,w:.083,y:[.118,.283]},fr={t:.372,w:.078,y:[.34,.418]},zr={r:.086,top:.876,foot:-1.25},Aa={r:.097,top:.868,tie:.735},tf={s:.092,t:.052,foot:-1.15},Vo={s:.128,w:.04,y:[.04,.116],t:.7},hm=200,of=150,nf=100,Fx=()=>{let e=[],[t,n]=Ar.s,o=29,r=t,a=Array.from({length:o},(m,u)=>.15+.062*Br(u+3)),i=Array.from({length:o-1},(m,u)=>.007+.01*Br(u+71)),l=(n-t-i.reduce((m,u)=>m+u,0))/a.reduce((m,u)=>m+u,0);return a.forEach((m,u)=>{e.push({s:r+m*l/2,w:m*l/2,k:u}),r+=m*l+(i[u]||0)}),e};function mm(e=!1){let{piece:t,bolt:n,put:o,index:r,mesh:a}=_a(Nn(1,1,1),e,hm),[i,l]=ut.centre,[m,u]=ut.axis,A=Nn(m,0,u),c=Nn(-u,0,m),s=Nn(0,1,0),h=(x,b,E)=>Nn(i+m*x-u*b,E,l+u*x+m*b),d=1;for(let x of[-1,1])t(d++,h(Ar.s[0]+.035,x*Pn.t,(Pn.y[0]+Pn.y[1])/2),h(Ar.s[1]-.04,x*Pn.t,(Pn.y[0]+Pn.y[1])/2),s,(Pn.y[1]-Pn.y[0])/2,Pn.w,{rows:14,r:.012,dark:(b,E)=>b>.02?.62:E*x>0?.8:.92});d=10;for(let{s:x,w:b,k:E}of Fx()){let v=B=>Br(E*7+B)-.5,f=Ar.top-Ar.thick/2+.004*v(1),y=Ar.t;t(d++,h(x+.006*v(2),-y+.02*v(3),f+.003*v(4)),h(x-.006*v(2),y+.02*v(5),f-.003*v(4)),A,b,Ar.thick/2,{rows:9,r:.009,dark:(B,C,S,Q)=>di(S)>y-.014?.5:(di(Q)>.5?.5:1)*(C>0?.55:1)*(1-.3*dm(0,um(1,(di(S)-.25)/.05)))})}d=50;for(let x of[-1,1]){let b=x<0?.42:-.36,E=(fr.y[0]+fr.y[1])/2;for(let[v,f]of[[Ar.s[0]-.012,b-.004],[b+.004,Ar.s[1]+.012]]){let y=Br(d*3)-.5;t(d++,h(v,x*fr.t+.006*y,E),h(f,x*fr.t-.006*y,E+.003*y),c,fr.w,(fr.y[1]-fr.y[0])/2,{rows:16,r:.013,dark:(C,S)=>S>.01?.66:1});let B=Math.round((f-v)/.85);for(let C=0;C<B;C++)n(h(v+(f-v)*(C+.5)/B+.05*(Br(d*5+C)-.5),x*fr.t,fr.y[1]-6e-4),s,d*9+C-450)}}d=60;for(let x of[-1,1])for(let b of[-1,1])t(d++,h(x*ut.end[0],b*ut.end[1],tf.foot),h(x*ut.end[0],b*ut.end[1],Pn.y[0]+.004),A,tf.s,tf.t,{rows:6,r:.012,dark:(E,v,f)=>f>.52?.62:1});for(let x of[-1,1])t(d++,h(x*Vo.s,-Vo.t-.012*x,(Vo.y[0]+Vo.y[1])/2),h(x*Vo.s,Vo.t-.01*x,(Vo.y[0]+Vo.y[1])/2),A,Vo.w,(Vo.y[1]-Vo.y[0])/2,{rows:9,r:.01,dark:(b,E,v)=>di(v)<.44?.52:1});let g=60;for(let x of[-1,1])for(let b of[-1,1])n(h(x*(Vo.s+Vo.w-4e-4),b*ut.middle,.078),A.clone().multiplyScalar(x),g++);d=nf;let p=[[.01,-.006],[-.008,.01]];[-1,1].forEach((x,b)=>t(d++,h(0,x*ut.middle,zr.foot),h(p[b][0],x*ut.middle+p[b][1],zr.top-.02*b),A,zr.r,zr.r,{round:!0,taper:.045,rows:14,r:.014,dark:(E,v,f)=>{let y=(zr.foot+zr.top)/2+f;return y<.42&&y>.1&&v*x<0?.74:1}}));let[I,w]=ut.mooring;t(d++,h(I,w,zr.foot),h(I-.004,w+.006,Aa.top),A,Aa.r,Aa.r,{round:!0,taper:.03,rows:14,r:.016,dark:(x,b,E)=>{let v=(zr.foot+Aa.top)/2+E;return di(v-Aa.tie+.03)<.075?.66:1}});{let b=e?40:76,E=e?5:8,v=Aa.r*.985+.0135*.82,f=2.62,y=Math.atan2(.48-w,2.645-I),B=[],C=0,S=null,Q=null;for(let R=0;R<=b;R++){let T=R/b,D=y-T*f*ef,M=Nn(I+Jc(D)*(v+.004*lr(T*40)),w+lr(D)*(v+.004*lr(T*40)),Aa.tie-.003-T*f*.0135*1.92+.004*lr(D*2+1));B.push(M)}{let R=B[b],T=y-f*ef,D=Nn(Jc(T),lr(T),0),M=Nn(lr(T),-Jc(T),0);for(let F=1;F<=10;F++){let L=F/10;B.push(R.clone().addScaledVector(D,.016*lr(L*2.4)).addScaledVector(M,.04*lr(L*1.6)).add(Nn(0,0,-.19*L*(.45+.55*L))))}}let k=[];B.forEach((R,T)=>{let D=h(R.x,R.y,R.z),M=B[um(T+1,B.length-1)],F=B[dm(T-1,0)],L=h(M.x,M.y,M.z).sub(h(F.x,F.y,F.z)).normalize(),_=Nn(0,0,0);Q=(Q||s.clone()).addScaledVector(L,-(Q||s).dot(L)).normalize(),_.crossVectors(L,Q),S&&(C+=D.distanceTo(S)),S=D;let H=T===B.length-1,P=T>B.length-3?1.22:1;for(let N=0;N<E;N++){let G=N/E*ef,O=Q.clone().multiplyScalar(Jc(G)).addScaledVector(_,lr(G));k.push(o(D.clone().addScaledVector(O,.0135*(H?.55:P)),O,[C,G,0,of],[.0135,.0135,1,T<b?.86:1]))}});for(let R=0;R+1<B.length;R++)for(let T=0;T<E;T++){let D=k[R*E+T],M=k[R*E+(T+1)%E],F=k[(R+1)*E+T],L=k[(R+1)*E+(T+1)%E];r.push(D,M,F,M,L,F)}let z=(B.length-1)*E;for(let R=1;R+1<E;R++)r.push(k[z],k[z+R+1],k[z+R])}return a()}var Hx=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${hm-.5}){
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
`;function pm(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),o.uniforms.uPierSea=t,o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+pl+La+Hx+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-v701"}function gm(e,t){let{geometry:n}=e,{position:o,normal:r}=n.attributes;e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements;if(Math.abs(a[1])+Math.abs(a[9])+Math.abs(a[4])+Math.abs(a[6])>.001||a[5]<=0)return;let i=1.538,l=.31,m=i+l,u=0;for(let A=0;A<o.count;A++){let c=o.getY(A)*a[5]+a[13];if(c>m||c<i-.002)continue;let s=o.getX(A)*a[0]+o.getZ(A)*a[8]+a[12],h=o.getX(A)*a[2]+o.getZ(A)*a[10]+a[14],d=i-t(s,h)+.045;if(!(d<=0||d>.61)){if(o.setY(A,o.getY(A)-d*(m-c)/(l*a[5])),r){let g=r.getX(A),p=r.getY(A)/(1+d/l),I=r.getZ(A),w=1/Math.max(1e-4,Math.sqrt(g*g+p*p+I*I));r.setXYZ(A,g*w,p*w,I*w)}u++}}return u&&(o.needsUpdate=!0,r&&(r.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),u}function vm(e,t,n,o,r,a){let i=e.position,l=e._root3q,m=o.elements,u=i.array,A=l.array;if(!(u instanceof Int16Array&&i.normalized&&A instanceof Int16Array))return()=>null;let c=i.isInterleavedBufferAttribute?i.data.stride:i.itemSize,s=i.offset||0,h=n.x/32767,d=n.y/32767,g=n.z/32767,p=m[0]/32767,I=m[5]/32767,w=m[10]/32767,x=r<=2.04?[2.04]:[1,4,8];function b(E,v,f,y,B,C,S){for(let Q=E;Q<v;Q++){let k=t[Q],z=t[Q+1];if(k===z)continue;let R=A[k*4+3]*(8/32767);if(!R)continue;let T=m[12]+A[k*4]*p,D=m[13]+A[k*4+1]*I,M=m[14]+A[k*4+2]*w,F=(A[4*k]+32768>>11)*32+(A[4*k+2]+32768>>11),L=f[F];if(!L){L=new Float64Array(2+x.length*4);for(let J=0;J<L.length;J+=2)L[J]=1/0,L[J+1]=-1/0;f[F]=L,L.number=y.push(L)-1}S[Q-E]=L.number,B[0]=Math.min(B[0],T),B[2]=Math.min(B[2],M),C[0]=Math.max(C[0],T),C[2]=Math.max(C[2],M);let _=0,H=0,P=0,N=0,G=0,O=0;for(let J=k*c+s,U=z*c+s;J<U;J+=c){let W=u[J],q=u[J+2];_=Math.min(_,W),H=Math.max(H,W),P=Math.min(P,q),N=Math.max(N,q);let ee=u[J+1];G=Math.min(G,ee),O=Math.max(O,ee)}let V=d*Math.min(1,R);L[0]=Math.min(L[0],D+G*V),L[1]=Math.max(L[1],D+O*V);for(let J=0;J<x.length;J++){let U=Math.min(R,x[J]),W=2+J*4;L[W]=Math.min(L[W],T+_*h*U),L[W+1]=Math.max(L[W+1],T+H*h*U),L[W+2]=Math.min(L[W+2],M+P*g*U),L[W+3]=Math.max(L[W+3],M+N*g*U)}}}return(E,v)=>{let f=[],y=x.map(()=>[]),B=[1/0,0,1/0],C=[-1/0,0,-1/0],S=new Uint16Array(v-E);b(E,v,[],f,B,C,S);for(let Q of f)for(let k=0;k<x.length;k++){let z=new ft,R=2+k*4;z.min.set(Q[R]-.39,Q[0]-.19,Q[R+2]-.39),z.max.set(Q[R+1]+.39,Q[1]+.02,Q[R+3]+.39),y[k].push(z)}return{min:B,max:C,groups:y,knobs:a,tileOf:S}}}var xm={path_shale:.08,path_grass:.07,rod_fittings:.08},hi=[],rf=new eo;function ym(e){return hi.length=0,e.traverse(t=>{t.isMesh&&xm[t.name]&&hi.push(t)}),hi}function Nx(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),rf.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),rf.center.distanceTo(t)-rf.radius>xm[e.name]*n}function wm(e,t,n,o=()=>null,r=()=>[],a=null,i=()=>null,l=()=>null){let m=new je,u=new uo,A=[],c=new je,s=new uo,h=new X,d=new Ce,g=0,p=[];function I(y,B,C,S){let Q=p[g-1]||={at:new je().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return B&&Q.look&&Q.at.equals(y)&&Q.block===C&&Q.bank===S&&(!C||C.solid)||(Q.n++,Q.at.copy(y),Q.look=B,Q.block=C,Q.bank=S),Q.n}let w=ec(new je);function x(){for(;A.length;)A.pop().isolaOccluded=!1}function b(y,B=!1){if(a)for(let C of a.bodies)C.mesh.isolaRanges=!B&&y>0&&C.shown?.[y-1]||null;for(let C of t)C.mesh.isolaRanges=y>0&&C.runs?.[y-1]?.live?C.runs[y-1]:null}let E=e.onBeforeRender,v=e.onAfterShadows,f=e.onAfterRender;return e.onBeforeRender=function(y,B,C){E.apply(this,arguments),g++;let S=n.bladeView!==!1&&!n.lodRangeOff&&C.isPerspectiveCamera&&!C.isArrayCamera;S&&u.setFromProjectionMatrix(m.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse));let Q=S&&n.houseHides!==!1?o(C):null,k=S&&n.bankHides!==!1?l(C):null,z=k?Q?{hides:M=>k.hides(M)||Q.hides(M)}:k:Q,R=S&&a?i(C):null,T=I(m,S,Q,k);for(let M of t){let{mesh:F,c:L,width:_}=M;if(!L.cells)continue;let H=(M.runs||=[])[g-1]||={starts:new Int32Array(L.cells.first.length),counts:new Int32Array(L.cells.first.length),count:0,live:!1};if(H.live=!n.lodRangeOff,!H.live||!F.visible||F.isolaOccluded)continue;let P=L.cells.groups[_];(H.sight!==T||H.boxes!==P||H.culled!==F.frustumCulled||!m1(H.pass,M.pass))&&(p1(M,P,S&&F.frustumCulled?u:null,F.frustumCulled?z:null,H),H.sight=T,H.boxes=P,H.culled=F.frustumCulled,H.pass=M.pass),!H.count&&S&&F.frustumCulled&&(F.isolaOccluded=!0,A.push(F))}let D=null;if(a)for(let M of a.bodies){let{mesh:F}=M,L=M.shown||=[];S&&M.frame&&M.frame!==D&&(D=M.frame,s.setFromProjectionMatrix(c.copy(M.frame).invert().premultiply(m)),y?.getDrawingBufferSize&&n.roomLevels!==!1?(h.setFromMatrixPosition(C.matrixWorld).applyMatrix4(M.frame),h.grain=w1.px/(.5*C.projectionMatrix.elements[5]*y.getDrawingBufferSize(d).y)):h.grain=0),S&&F.userData.early&&F.visible&&F.onBeforeRender(y,B,C);let _=S&&n.bodyRuns!==!1&&F.visible&&!F.isolaOccluded?a.pass(M,g-1,M.frame?s:u,M.indoors?R:M.house&&Q?.solid?n.houseSelf===!1?null:Q.self||null:Q,M.frame?h:null,R||Q&&!Q.solid?0:T):null;L[g-1]=_,_&&!_.count&&(F.isolaOccluded=!0,A.push(F))}if(S&&hi.length&&y?.getDrawingBufferSize&&n.faint!==!1){h.setFromMatrixPosition(C.matrixWorld);let M=.5*Math.abs(C.projectionMatrix.elements[5])*(y.getRenderTarget()?.height||y.getDrawingBufferSize(d).y);for(let F of hi)F.visible&&!F.isolaOccluded&&Nx(F,h,M)&&(F.isolaOccluded=!0,A.push(F))}if(Q?.solid)for(let{mesh:M,drift:F}of r())M.visible&&!M.isolaOccluded&&M.geometry.boundingBox&&Q.hides(w.local(M,F))&&(M.isolaOccluded=!0,A.push(M));b(g,!0)},e.onAfterShadows=function(){x(),b(g),v&&v.apply(this,arguments)},e.onAfterRender=function(){f&&f.apply(this,arguments),g=Math.max(0,g-1),b(g)},()=>{x(),g=0,b(0)}}function Xc(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,u])=>u.isInterleavedBufferAttribute||u.isInstancedBufferAttribute||u.isGLBufferAttribute||!u.array||u.count!==n))return e;let o=t.map(([,u])=>({bytes:new Uint8Array(u.array.buffer,u.array.byteOffset,u.array.byteLength),size:u.itemSize*u.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),a=r.length-1,i=new(n>65535?Uint32Array:Uint16Array)(n),l=[],m=(u,A)=>{for(let{bytes:c,size:s}of o)for(let h=0,d=u*s,g=A*s;h<s;h++)if(c[d+h]!==c[g+h])return!1;return!0};for(let u=0;u<n;u++){let A=2166136261;for(let{bytes:s,size:h}of o)for(let d=u*h,g=d+h;d<g;d++)A=Math.imul(A^s[d],16777619);let c=(A^A>>>15)&a;for(;r[c]>=0&&!m(u,l[r[c]]);)c=c+1&a;r[c]<0&&(r[c]=l.length,l.push(u)),i[u]=r[c]}if(l.length>n*.9)return e;for(let[u,A]of t){let c=new A.array.constructor(l.length*A.itemSize);l.forEach((s,h)=>c.set(A.array.subarray(s*A.itemSize,(s+1)*A.itemSize),h*A.itemSize)),e.setAttribute(u,new Ee(c,A.itemSize,A.normalized))}return e.setIndex(new Ee(i,1)),e}var mi=-3.52,Em=.812,$c=.28,Px=.015,{abs:Gx,floor:bm,max:Wx,min:Bm,round:Im}=Math;function Ox(e){let t=vt.x[0]+.12,n=vt.x[1]-.12,o=Bm(mi-vt.z[0],vt.z[1]-mi)-.12,r=Im((n-t)/$c),a=Im((o-.06)/$c),i=new X,l=[],m=[],u=[0,1].map(()=>new Float32Array((r+1)*(a+1)).fill(1/0));for(let[A,c]of e)for(let s=0;s<A.count;s++){i.fromBufferAttribute(A,s).applyMatrix4(c);let h=Gx(i.z-mi),d=bm((i.x-t)/$c),g=bm((h-.06)/$c),p=i.y+Em*h,I=u[i.z>mi?1:0];for(let w of[d,d+1])for(let x of[g,g+1])w>=0&&w<=r&&x>=0&&x<=a&&(I[x*(r+1)+w]=Bm(I[x*(r+1)+w],p))}return u.forEach((A,c)=>{let s=l.length/3,h=0;for(let d of A)d<1/0&&(h=Wx(h,d));if(h)for(let d=0;d<=a;d++)for(let g=0;g<=r;g++){let p=A[d*(r+1)+g],I=.06+(o-.06)*d/a;if(l.push(t+(n-t)*g/r,(p<1/0?p:h-.25)-Em*I-Px,mi+(c?I:-I)),g&&d){let w=s+d*(r+1)+g;m.push(w,w-1,w-r-1,w-1,w-r-2,w-r-1)}}}),{pos:l,index:m}}function Cm(e,t,n){let o=new je().copy(n.matrixWorld).invert(),r=[];e.traverse(u=>{let A=u.material?.name,c=u.isMesh&&u.geometry.attributes.position;c&&(A===t.materials.roofPaint1||A===t.materials.roofPaint2)&&(c.array||c.data?.array)&&(u.updateWorldMatrix(!0,!1),r.push([c,o.clone().multiply(u.matrixWorld)]))});let{pos:a,index:i}=Ox(r);if(!i.length)return null;let l=new Je;l.setAttribute("position",new Ne(a,3)),l.setAttribute("normal",new Ne(a.map((u,A)=>A%3===1?1:0),3)),l.setIndex(i);let m=new ye(l,new pt({color:3809557,side:ot}));return m.name="The boards under the tiles",m.userData.houseWarp=m.userData.keepPainted=!0,n.add(m),m}var Ux=({planes:e},{min:t,max:n})=>!!e&&e.every(({normal:{x:o,y:r,z:a},constant:i})=>o*(o>0?t.x:n.x)+r*(r>0?t.y:n.y)+a*(a>0?t.z:n.z)+i>=1e-6),af=128,Rm=2400,Sm=2;function qx(e,t=Rm){let n=e.geometry,o=n?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var Vx=new je;function Mm(e,t,n,o=e.geometry.attributes.position,r=null){let a=(r?Vx.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,i=t?t.length:o.count,l=o.isInterleavedBufferAttribute?o.data.array:o.array,m=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,u=o.offset||0,A=o.normalized?l instanceof Int16Array?1/32767:l instanceof Uint16Array?1/65535:l instanceof Int8Array?1/127:1/255:1,c=[];for(let s=0;s<i;s+=af*3){let h=new ft,{min:d,max:g}=h;for(let p=s,I=Math.min(i,s+af*3);p<I;p++){let w=(t?t[p]:p)*m+u,x=l[w]*A,b=l[w+1]*A,E=l[w+2]*A,v=a[0]*x+a[4]*b+a[8]*E+a[12],f=a[1]*x+a[5]*b+a[9]*E+a[13],y=a[2]*x+a[6]*b+a[10]*E+a[14];v<d.x&&(d.x=v),v>g.x&&(g.x=v),f<d.y&&(d.y=f),f>g.y&&(g.y=f),y<d.z&&(d.z=y),y>g.z&&(g.z=y)}c.push(h.expandByScalar(n))}return c}function km(){let e=[],t=new WeakSet,n=[],o={};function r(c,s=.02,h=!1){if(t.has(c)||!qx(c,h||c.userData.houseWarp?1:Rm))return null;t.add(c),c.updateWorldMatrix(!0,!1);let d=c.geometry,g=new Map,p=c.matrixWorld.clone(),I=h?.isMatrix4?n.find(x=>x.equals(h))||n[n.push(h.clone())-1]:null;for(let x of new Set([d.index,c.userData.lod?.near,c.userData.lod?.far,...(c.userData.lod?.fine||[]).map(b=>b.index)])){if(x===void 0||x&&!x.array)continue;let b=Mm(c,x?x.array:null,s,void 0,I),E=new ft;for(let v of b)E.union(v),I&&(v.room=!0,v.slack=Math.max(0,s-.02));g.set(x||o,{boxes:b,all:E,bytes:x?x.array.BYTES_PER_ELEMENT:1,count:x?x.count:d.attributes.position.count})}let w={mesh:c,g:d,at:p,levels:g,runs:[],stray:s,indoors:!!h,frame:I,house:!!c.userData.houseWarp,own:c.onBeforeRender!==Ra.prototype.onBeforeRender&&!c.userData.early,most:Math.max(...[...g.values()].map(x=>x.boxes.length))};return e.push(w),w}function a(c,s=null){let h=e.find(I=>I.mesh===c),d=c.userData.lod,g=c.geometry.attributes.position;if(!h||!d||!h.at.equals(c.matrixWorld))return;let p=s?{array:s,itemSize:3,count:s.length/3}:g;if(p.isInterleavedBufferAttribute?p.data.array:p.array){for(let I of[d.near,d.far,...(d.fine||[]).map(w=>w.index)])if(I?.array&&!h.levels.has(I)){let w=Mm(c,I.array,h.stray,p,h.frame),x=new ft;for(let b of w)x.union(b),h.frame&&(b.room=!0,b.slack=Math.max(0,h.stray-.02));h.levels.set(I,{boxes:w,all:x,bytes:I.array.BYTES_PER_ELEMENT,count:I.count}),w.length>h.most&&(h.most=w.length,h.runs.length=0)}}}function i(c,s,{whole:h,ranges:d,boxes:g,levels:p},I){let w=e.find(E=>E.mesh===c);if(!w||!w.frame||w.own||!w.levels.has(c.geometry.index))return!1;let x=[],b=new ft;for(let E=0;E<g.length;E+=6){let v=new ft;v.min.fromArray(g,E),v.max.fromArray(g,E+3),v.expandByScalar(w.stray),v.room=!0,v.slack=Math.max(0,w.stray-.02),x.push(v),b.union(v)}return w.levels.set(s,{boxes:x,all:b,bytes:s.array.BYTES_PER_ELEMENT,count:h,ranges:d,levels:p,errors:I}),x.length>w.most&&(w.most=x.length,w.runs.length=0),c.geometry.setIndex(s),c.geometry.setDrawRange(0,h),!0}let l={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function m(c,s,h,d,g=null,p=0){let{mesh:I,g:w,at:x}=c,b=I.geometry===w?c.levels.get(w.index||o):null;if(!b||!I.frustumCulled||!x.equals(I.matrixWorld))return null;let{count:E}=b,v=c.runs[s]||={starts:new Int32Array(c.most),counts:new Int32Array(c.most),count:0,drawn:0},f=Math.max(0,w.drawRange.start),y=Math.min(E,f+w.drawRange.count),B=g?g.grain:0;return p&&v.sight===p&&v.level===b&&v.block===d&&v.grain===B&&v.from===f&&v.upto===y?v.said:(v.sight=p,v.level=b,v.block=d,v.grain=B,v.from=f,v.upto=y,v.said=u(c,b,v,h,d,g,f,y))}function u(c,s,h,d,g,p,I,w){let{boxes:x,bytes:b}=s;if(h.count=h.drawn=0,!d.intersectsBox(s.all))return h;let E=Ux(d,s.all);if(g?.apart?.(s.all)&&(g=null),c.own)return x.some(C=>(E||d.intersectsBox(C))&&!(g&&g.hides(C)))?null:l;if(s.ranges){let{ranges:C,levels:S,errors:Q}=s,k=0,z=-1;for(let R=0;R<x.length;R++){let T=x[R];if(!(E||d.intersectsBox(T))||g&&g.hides(T))continue;let D=0;if(p){let L=Math.max(T.min.x-p.x,0,p.x-T.max.x),_=Math.max(T.min.y-p.y,0,p.y-T.max.y),H=Math.max(T.min.z-p.z,0,p.z-T.max.z),P=Math.sqrt(L*L+_*_+H*H)*p.grain;for(;D<Q.length&&Q[D]<=P;)D++}let M=C[(R*S+D)*2],F=C[(R*S+D)*2+1];F&&(M===z?h.counts[k-1]+=F:(h.starts[k]=M*b,h.counts[k++]=F),z=M+F,h.drawn+=F)}return h.count=k,h}let v=af*3,f=0,y=-Sm-2,B=0;for(let C=Math.floor(I/v),S=Math.min(x.length,Math.ceil(w/v));C<S;C++){if(!(E||d.intersectsBox(x[C]))||g&&g.hides(x[C]))continue;let Q=Math.max(I,C*v),k=Math.min(w,(C+1)*v);f&&C-y<=Sm+1?h.counts[f-1]+=k-B:(h.starts[f]=Q*b,h.counts[f++]=k-Q),y=C,B=k}h.count=f;for(let C=0;C<f;C++)h.drawn+=h.counts[C];return h}return{add:r,boxesNow:c=>e.find(h=>h.mesh===c&&!h.frame)?.levels.get(c.geometry.index||o)?.boxes||null,has:c=>e.some(s=>s.mesh===c),levelsOf:a,graded:i,pass:m,bodies:e}}var Qm={"Kitchen wildflowers":.6,path_shale:.3,"East bank":.05,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Zc(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(Qm[e.name])return Qm[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===t.materials.pier||n==="WEB_island_mat"?.15:0}var Kx=(e,t,n)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)+2*n,sf=new Map,Tm=(e,t)=>{e&&t&&e!==t&&sf.set(e,t)};function Dm(e,t){let n=[],o=0;for(let r=0;r<e.length;r+=3){let a=e[r],i=e[r+1],l=e[r+2];t(a)+t(i)+t(l)>=0?(e[o++]=a,e[o++]=i,e[o++]=l):n.push(a,i,l)}return e.set(n,o),o}function zm(e,t,{FrontSide:n,DoubleSide:o}){let r=e.onBeforeRender,a=e.onAfterRender;t.userData.under=o,e.userData.early=!0,e.onBeforeRender=function(i,l,m,...u){r.call(this,i,l,m,...u),t.side=m.matrixWorld.elements[13]<0?o:n},e.onAfterRender=function(...i){t.side=n,a.apply(this,i)}}function _m(e,t,n){let o=new e.Vector3,r=new e.Vector3,a=new Map,i=n.onBeforeRender;n.onBeforeRender=function(u,A,c,s){i.call(this,u,A,c,s),o.setFromMatrixPosition(c.matrixWorld),a.clear()};let l=u=>{let A=a.get(u);if(A===void 0){let c=u.boundingSphere||u.geometry.boundingSphere;A=c?Kx(o,r.copy(c.center).applyMatrix4(u.matrixWorld),c.radius*u.matrixWorld.getMaxScaleOnAxis()):1/0,sf.has(u)&&(A=Math.max(A,l(sf.get(u))*1.0001+.001)),a.set(u,A)}return A},m=(u,A)=>{if(u.groupOrder!==A.groupOrder)return u.groupOrder-A.groupOrder;if(u.renderOrder!==A.renderOrder)return u.renderOrder-A.renderOrder;let c=l(u.object),s=l(A.object);return c===s?u.material.id-A.material.id||u.id-A.id:c<s?-1:1};return t.setOpaqueSort(m),m}var{abs:e0,atan2:t0,ceil:Lm,cos:cf,floor:pi,max:xs,min:Yx,PI:lf,sin:ff,sqrt:Fm}=Math,o0=(e,t)=>Fm(e*e+t*t),Ko=300,_r=.5,jx=84,gi=Lm(jx/_r),Jx=.06,Xx=.1,Af=.06,$x=0;function Hm(e,t=.02){let{N:n,x0:o,z0:r,cw:a,ch:i,h:l}=e,m=new Float32Array(Ko*gi),u=new Float32Array(Ko),A=NaN,c=0,s=0,h=0,d=2*lf/Ko,g=0,p=!0,I=0,w=(v,f)=>{let y=pi((v-o)/a-.5),B=pi((f-r)/i-.5);if(y<0||B<0||y>=n-1||B>=n-1)return-9;let C=B*n+y;return Yx(l[C],l[C+1],l[C+n],l[C+n+1])};function x(v){if(!(v.y<t-.2))return!1;if(e0(v.x-A)+e0(v.y-c)+e0(v.z-s)<Af)return!0;A=v.x,c=v.y,s=v.z,I=++$x;let f=o+n*a,y=r+n*i;if(g=pi(o0(xs(o-A,0,A-f),xs(r-s,0,s-y))/_r)*_r,p=g<4,h=-lf,d=2*lf/Ko,!p){let B=t0((r+y)/2-s,(o+f)/2-A),C=cf(B),S=ff(B),Q=0;for(let k of[o-A,f-A])for(let z of[r-s,y-s])Q=xs(Q,e0(t0(C*z-S*k,C*k+S*z)));h=B-Q,d=2*Q/(Ko-1)}for(let B=0;B<Ko;B++){let C=cf(h+B*d),S=ff(h+B*d),Q=-1/0,k=!0;u[B]=0;for(let z=0,R=B*gi;z<gi;z++,R++){let T=w(A+C*(g+(z+.5)*_r),s+S*(g+(z+.5)*_r));T<t+Jx?(Q=-1/0,k=!1):(Q=xs(Q,(T-Xx-c)/(g+(z+1)*_r)),k&&p&&(u[B]=g+(z+1)*_r)),m[R]=Q}}return!0}function b(v){return v.bank>>1!==I&&(v.bank=I*2+(E(v)?1:0)),(v.bank&1)===1}function E({min:v,max:f}){let y=xs(v.x-A,0,A-f.x),B=xs(v.z-s,0,s-f.z),C=o0(y,B)-Af,S=pi((C-g)/_r)-2;if(S<0||S>=gi)return!1;let Q=(v.x+f.x)/2-A,k=(v.z+f.z)/2-s,z=t0(k,Q),R=o0(f.x-v.x,f.z-v.z)/2,T=o0(Q,k);if(T<2*R)return!1;let D=R/Fm(T*T-R*R),M=T+R,F=(f.y-c+Af)/C,L=p?z-h:t0(ff(z-h-d*Ko/2),cf(z-h-d*Ko/2))+d*Ko/2,_=pi((L-D)/d)-1,H=Lm((L+D)/d)+1;if(!p&&(_<0||H>=Ko))return!1;for(let P=_;P<=H;P++){let N=(P%Ko+Ko)%Ko;if(!(m[N*gi+S]>F)||u[N]&&M>u[N]-1)return!1}return!0}return{from:x,hides:b}}var Nm=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],Zx=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],e5=[7,4,9,9,4,11,4,0,11,11,0,13],n0=[Nm,Zx,e5];function Pm(e,t){let n=0,o=e.length*16;for(;n<o;){let r=n+o>>1;e[r>>4]>t?o=r:n=r+1}return n*3}function Gm(e,t,n){let o=e.index.array,r=o.length/48;if(!r||r>65536||!Number.isInteger(r))return null;let a=new Uint32Array(r),i=new Float32Array(r);for(let s=0;s<r;s++){let h=s*48,d=o[h];for(let p=1;p<48;p++)if(o[h+p]!==d+Nm[p])return null;let g=Math.min(4095,Math.max(0,t(d)*4096|0));a[s]=g<<16|s}a.sort();for(let s=0;s<r;s++)i[s]=t(o[(a[s]&65535)*48]);let l=Pm(i,n),m=l/48,u=[],A=0;for(let s of n0)u.push(A),A+=m*s.length;let c=new o.constructor(A);for(let s=0;s<m;s++){let h=o[(a[s]&65535)*48];n0.forEach((d,g)=>{for(let p=0;p<d.length;p++)c[u[g]+s*d.length+p]=h+d[p]})}return e.setIndex(new e.index.constructor(c,1)),{split:l,seeds:i,at:u}}function uf(e,{split:t,seeds:n,at:o},r,a,i){let l=Pm(n,r)/48,m=i?2:Math.min(2,Math.floor(a)),u=n0[m].length,A=m<2&&l*48===t?Math.floor(l*(a-m)):0;e.setDrawRange(o[m]+A*u,(l-A)*u+(A?A*n0[m+1].length:0))}function Wm(e,t){let n=e.index.array,o=n.length/3,r=new Float32Array(o);for(let A=0;A<o;A++)r[A]=t(n[A*3]);let a=4096,i=new Uint32Array(a+1),l=A=>Math.min(a-1,Math.max(0,A*a|0));for(let A=0;A<o;A++)i[l(r[A])+1]++;for(let A=0;A<a;A++)i[A+1]+=i[A];let m=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),u=new Float32Array(o);for(let A=0;A<o;A++){let c=i[l(r[A])]++;m[c*3]=n[A*3],m[c*3+1]=n[A*3+1],m[c*3+2]=n[A*3+2],u[c]=r[A]}return e.setIndex(new Ee(m,1)),u}var Om=(e,t)=>{let n=0,o=e.length;for(;n<o;){let r=n+o>>1;e[r]>t?o=r:n=r+1}return n*3},ys=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function Um({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:r=null}){let a={uLeafKeep:{value:e},uLeafScale:{value:n}},i=null,l=null,m=e,u=n,A=null,c=0;function s(g,p,I=!1){let w=g.geometry.index.count;if(A=I?Gm(g.geometry,p,e):null,l=A?null:Wm(g.geometry,p),i=g,h(m,u),A){let x=null,b=g.geometry;g.onBeforeShadow=()=>{x={...b.drawRange},uf(b,A,m,1,!0)},g.onAfterShadow=()=>{x&&b.setDrawRange(x.start,x.count),x=null}}console.info(`leaf cards: ${w/3} triangles sorted by seed; the main pass draws ${(g.geometry.drawRange.count/w*100).toFixed(0)} %`)}function h(g,p,I=!1){a.uLeafKeep.value=g,a.uLeafScale.value=p,A?uf(i.geometry,A,g,c,I):i&&i.geometry.setDrawRange(0,Om(l,g))}function d(g,p=0){if(c=r?ys(10,17,g)+ys(18,30,g):ys(Math.max(10,.017*p),Math.max(18,.034*p),g)+ys(Math.max(28,.049*p),Math.max(52,.096*p),g),r){let I=ys(r.from,r.to,g);m=e+(r.keep-e)*I,u=Math.min(Math.sqrt(.76/m),n)}return m}return{uniforms:a,attach:s,update:d,main:()=>h(m,u),mirror:()=>h(Math.min(t,m*(t/e)),r?u:o,!0),keep:e}}function qm({near:e=1,far:t=.3,from:n=40,to:o=90}){let r=[];function a(l,m){let u=Wm(l.geometry,m);l.geometry.computeBoundingSphere(),r.push({o:l,seeds:u})}function i(l){for(let{o:m,seeds:u}of r){let A=m.geometry.boundingSphere.center.clone().applyMatrix4(m.matrixWorld),c=Math.hypot(l.position.x-A.x,l.position.z-A.z)-m.geometry.boundingSphere.radius*m.getWorldScale(new X).x;m.geometry.setDrawRange(0,Om(u,e+(t-e)*ys(n,o,c)))}}return{attach:a,update:i}}var Vm=!1;function ur(e){Vm||(Vm=!0,no({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function Km(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function Ym(e){addEventListener("error",()=>{Km()&&ur("The island could not load.")}),addEventListener("unhandledrejection",()=>{Km()&&ur("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),ur("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function jm(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}var r0=8;function Jm({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let r=Array.from({length:r0},()=>new bt(0,0,-1e4,0)),a={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new bt(1,1,-1,-1)}},i=-1e9,l=NaN,m=NaN,u=()=>{for(let c of r)c.set(0,0,-1e4,0);i=-1e9};function A(c,s){if(a.uPartNow.value=s,Math.hypot(c.x-l,c.z-m)>2.5&&u(),l=c.x,m=c.z,c.y-e(c.x,c.z)>2.6)r[0].w=0;else{if(s-i>t&&r[0].w>0&&Math.hypot(c.x-r[1].x,c.z-r[1].y)>.05){for(let d=r0-1;d>1;d--)r[d].copy(r[d-1]);r[1].set(c.x,c.z,s,1),i=s}r[0].set(c.x,c.z,s,1)}let h=a.uPartBox.value;h.set(1e9,1e9,-1e9,-1e9);for(let d of r)d.w>0&&s-d.z<o&&(h.x=Math.min(h.x,d.x-n),h.y=Math.min(h.y,d.y-n),h.z=Math.max(h.z,d.x+n),h.w=Math.max(h.w,d.y+n))}return{uniforms:a,update:A,clear:u,on:a.uPartOn}}var a0=(e=.7,t=1.5)=>`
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
`;var Wt=1,s0=2.2,t5=e=>Math.pow(s0/Math.max(e,s0),1.45),o5={desk:[[2.4,6],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[2.4,4],[3.6,4],[5.2,3],[7.5,3],[10.5,2],[15,2]]},Xm={desk:1800,phone:1e3},n5=e=>o5[e].map(([t,n],o,r)=>{let a=o?r[o-1][0]:0;return{to:t,pairs:n,from:a,blades:Math.ceil(Xm[e]*t5(a))}});function $m(e,t,n,o=320){let r=new Uint16Array(o*o*2),a=Ls.toHalfFloat;for(let l=0,m=0;l<o;l++)for(let u=0;u<o;u++){let A=e.x+(u+.5)/o*e.z,c=e.y+(l+.5)/o*e.w,s=t(A,c);r[m++]=a(s),r[m++]=a(s>.02?Math.max(-.5,Math.min(1,n(A,c))):-.5)}let i=new Xo(r,o,o,Mn,Fo);return i.magFilter=i.minFilter=$t,i.generateMipmaps=!1,i.needsUpdate=!0,i.name="turf-map",i}var r5=`
uniform float uMost, uReach, uPx;
uniform sampler2D uGrassTex; uniform vec2 uGrassMin, uGrassSize; uniform float uGrassLean, uGrassFlut, uWt, uWindMean; uniform vec3 uGustDir, uTurfSun;
uniform mat4 uShMatrix; attribute vec4 aSquare; varying vec3 vC; varying float vAcross;
uvec3 stir(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; return v; }
vec3 lots(ivec3 p){ return vec3(stir(uvec3(p+ivec3(40000))))*(1./4294967295.); }
void main(){
  float t=position.x, side=position.y; int n=gl_InstanceID%int(aSquare.w); float rank=(float(n)+.5)/uMost;
  gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); vAcross=side;

  vec2 root=aSquare.xy+${Wt.toFixed(1)}*fract(aSquare.z+(float(n)+1.)*vec2(.7548776662,.5698402910));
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
`,a5=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.+.085*vAcross),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function s5(e,t,n,o,r,a){let i=n.at(-1).to,l=Math.floor((e.x-i)/Wt),m=Math.floor((e.x+i)/Wt),u=Math.floor((e.z-i)/Wt),A=Math.floor((e.z+i)/Wt),c=[];for(let s=l;s<=m;s++)for(let h=u;h<=A;h++){let d=s*Wt,g=h*Wt,p=o(d,g),I=r(d,g);if(I<p)continue;let w=Math.max(d-e.x,0,e.x-d-Wt),x=Math.max(g-e.z,0,e.z-g-Wt),b=Math.max(p-e.y,0,e.y-I),E=Math.hypot(w,b,x);E>=i||t&&!t.every(({normal:v,constant:f})=>v.x*(d+(v.x>0?Wt+.2:-.2))+v.y*(v.y>0?I+.35:p)+v.z*(g+(v.z>0?Wt+.2:-.2))+f>0)||c.push({x:d,z:g,d:E,level:n.findIndex(v=>E<v.to)})}c.sort((s,h)=>s.d-h.d);for(let s of c)a(s);return c.length}function Zm(e,t,n,o){t.uTurf.value=n;let r=n5(e),a=new Pt,i=new je,l=new uo,m=new Ce;a.name="fine_turf";let u=new gt({side:ot,defines:{SHADE_AT_POINTS:1},vertexShader:Tr+sr+a0()+si+xh+r5,fragmentShader:a5,uniforms:{...t,uMost:{value:Xm[e]},uReach:{value:r.at(-1).to},uPx:{value:.001}}});u.name="fine turf";let A=n.image.width,c=Ls.fromHalfFloat,s=new Map,h=(E,v)=>Math.round(E/Wt)*4096+Math.round(v/Wt);{let E=n.image.data;for(let v=0;v<A;v++)for(let f=0;f<A;f++){let y=(v*A+f)*2,B=c(E[y]);if(c(E[y+1])<=0||B<.05)continue;let C=o.x+(f+.5)/A*o.z,S=o.y+(v+.5)/A*o.w,Q=h(Math.floor(C/Wt)*Wt,Math.floor(S/Wt)*Wt),k=s.get(Q);k?(k[0]=Math.min(k[0],B),k[1]=Math.max(k[1],B)):s.set(Q,[B,B])}}let d=(E,v)=>s.get(h(E,v))?.[0]??1,g=(E,v)=>s.get(h(E,v))?.[1]??0,p=r.map(E=>{let v=new Da,f=[],y=[],B=Math.ceil(Math.PI*((E.to/Wt+1.5)**2-Math.max(0,E.from/Wt-1)**2));for(let Q=0;Q<E.pairs;Q++){let k=Q/(E.pairs-1);f.push(k,-1,0,k,1,0),Q&&(y.push(Q*2-2,Q*2-1,Q*2),Q<E.pairs-1&&y.push(Q*2-1,Q*2+1,Q*2))}v.setAttribute("position",new Ne(f,3)),v.setIndex(y);let C=new YA(new Float32Array(B*4),4,!1,E.blades);C.setUsage(Ma),v.setAttribute("aSquare",C),v.instanceCount=0;let S=new ye(v,u);return S.name="fine_turf",S.frustumCulled=S.castShadow=S.matrixAutoUpdate=!1,S.raycast=()=>{},S.renderOrder=-1,S.layers.set($r),a.add(S),{m:S,g:v,squares:C,most:B,count:0,blades:E.blades}}),I=()=>{for(let E of p)E.m.visible=E.count>0,E.g.instanceCount=E.count*E.blades,E.count&&(E.squares.clearUpdateRanges(),E.squares.addUpdateRange(0,E.count*4),E.squares.needsUpdate=!0)},w=new Map,x=(E,v)=>{let f=h(E,v),y=w.get(f);return y||w.set(f,y=new ft(new X(E-.15,d(E,v)-.05,v-.15),new X(E+Wt+.15,g(E,v)+.5,v+Wt+.15))),y},b={group:a,levels:r,material:u,on:!0,squares:0,update(E,v){if(a.visible=b.on&&E.position.y<24,!!a.visible){E.layers.enable($r),E.updateMatrixWorld(),l.setFromProjectionMatrix(i.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse)),v.getDrawingBufferSize(m),u.uniforms.uPx.value=2/(E.projectionMatrix.elements[5]*m.y);for(let f of p)f.count=0;b.squares=s5(E.position,l.planes,r,d,g,({x:f,z:y,level:B})=>{let C=p[B];if(C.count>=C.most)return;let S=Math.sin(f*12.9898+y*78.233)*43758.5453;C.squares.array.set([f,y,S-Math.floor(S),C.blades],C.count++*4)}),I()}},cut(E){if(!(!E||!a.visible)){b.squares=0;for(let v of p){let f=v.squares.array,y=0;for(let B=0;B<v.count;B++){let C=B*4;E.hides(x(f[C],f[C+1]))||(y!==B&&f.copyWithin(y*4,C,C+4),y++)}v.count=y,b.squares+=y}I()}}};return b}var i5=2.823529411764706,c5=2,l5=130,df=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function ep(e,t,n=0,o=65536){let{nb:r,cnt:a,pat:i,root:l,phase:m,pos:u,hf:A,col:c}=e,s=new Uint32Array(r+1),h=new Map,d=new Map;for(let E=0;E<r;E++)s[E+1]=s[E]+a[E];let g=E=>i[E]*16+a[E],p=(E,v)=>(E+512)*1024+v+512,I=E=>[l[E*3]*1,l[E*3+2]*.68];for(let E=0;E<r;E++)if(m[E]<t){let[v,f]=I(E),y=p(Math.floor(v/256),Math.floor(f/256)),B=h.get(y);B||h.set(y,B=[]),B.push(E),B=d.get(g(E)),B||d.set(g(E),B=[]),B.push(E)}let w=new Float32Array(r);for(let E=0;E<r;E++)if(m[E]<t){let v=255;for(let f=s[E];f<s[E+1];f++)v=Math.min(v,A[f*4]);w[E]=v*i5}let x=(E,v,f)=>{let y=l[E*3+1]*.033,B=Math.floor(v/256),C=Math.floor(f/256),S=0,Q=0;for(let k=B-1;k<=B+1;k++)for(let z=C-1;z<=C+1;z++)for(let R of h.get(p(k,z))||[]){if(w[R]>600)continue;let T=l[R*3]*1-v,D=l[R*3+2]*.68-f,M=1/(T*T+D*D+900);S+=M*(l[R*3+1]*.033-w[R]),Q+=M}return Q?y-S/Q:0},b=0;for(let E=0;E<r;E++){if(m[E]<t||m[E]>=o)continue;let[v,f]=I(E),y=df(n+E),B=df(n+E+1540483477),C=y*6.283185307179586,S=380+380*B,Q=v+S*Math.cos(C),k=f+S*Math.sin(C),z=g(E),R=-1,T=1/0,D=Math.floor(Q/256),M=Math.floor(k/256),F=x(E,v,f);if(F>l5)continue;for(let O=0;O<=3&&(O-1)*256<T;O++)for(let V=D-O;V<=D+O;V++)for(let J=M-O;J<=M+O;J++)if(Math.max(Math.abs(V-D),Math.abs(J-M))===O)for(let U of h.get(p(V,J))||[]){if(g(U)!==z)continue;let W=Math.hypot(l[U*3]*1-Q,l[U*3+2]*.68-k)+c5*Math.abs(w[U]-F);W<T&&(T=W,R=U)}if(R<0){let O=d.get(z);if(!O)continue;R=O[Math.floor(B*O.length)]}let L=(df(n+E+461845907)-.5)*.9,_=Math.cos(L),H=Math.sin(L),P=s[E]*4,N=s[R]*4,G=a[E]*4;for(let O=0;O<G;O+=4){let V=u[N+O],J=u[N+O+2];u[P+O]=Math.round(_*V+H*J),u[P+O+1]=u[N+O+1],u[P+O+2]=Math.round(_*J-H*V),A[P+O]=A[N+O],c[P+O]=c[N+O],c[P+O+1]=c[N+O+1],c[P+O+2]=c[N+O+2]}b++}return b}var gf="ISOLA_meadow_codec",f5=843271497,mf=11,i0=1<<mf,tp=1<<23,c0=64,pf=c0+88,A5=0,u5=1,d5=11,h5=12,m5=13,p5=14,g5=24,ap=32,sp=ap+128,ip=sp+64,cp=ip+48,op=cp+8;var np=e=>e>>>1^-(e&1),v5=255/720,lp=8192,vf=32768,x5=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function l0(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function A0(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function f0(e,t,n,o,r){let a=A0(e,t,n,r),i=n-.5-a*o,l=n+.5-a*o,m=i>e[t]?i:e[t],u=l<e[t+1]?l:e[t+1];return m<u?(e[t]=m,e[t+1]=u,!0):(e[t]=i,e[t+1]=l,!1)}var y5=(e,t)=>e>>t&1&&e>>t+1===0;function hf(e,t,n,o,r,a,i){let l=new Float64Array(2),m=!1;for(let u=0;u<n;u++){if(y5(i,u))continue;if(!m){l0(l,0,e[(t+u)*4+o]),m=!0;continue}let A=e[(t+u)*4+o],c=A0(l,0,A,a),s=Math.round(c*r+l[0]),h=Math.round(c*r+l[1]);if(A!==s&&(A!==h||h===s)||!f0(l,0,A,r,a))return 0}return 1}function w5(e,t,n){let o=255;for(let a=0;a<n;a++)e[(t+a)*4]<o&&(o=e[(t+a)*4]);let r=0;for(let a=0;a<n;a++)e[(t+a)*4]===o&&(r|=1<<a);return r}function E5(e,t,n,o){let{nb:r,cnt:a,pat:i,root:l}=n,m=0,u=0,A=0;for(let s=0;s<r;s++){let h=a[s]=e.res(A5,8,a[s]);i[s]=e.res(u5+(h<9?h:9),0,i[s]),m=l[s*3]=e.res(d5,m,l[s*3]),u=l[s*3+1]=e.res(h5,u,l[s*3+1]),A=l[s*3+2]=e.res(m5,A,l[s*3+2])}let c=new Uint32Array(r+1);for(let s=0;s<r;s++)c[s+1]=c[s]+a[s];rp(e,n,o,c,!0),t&&rp(t,n,o,c,!1)}function rp(e,t,n,o,r){let{nb:a,cnt:i,pat:l,phase:m,pos:u,hf:A,col:c}=t,s=e.enc,h=n.w,d=n.cw,g=n.cs,p=[n.step[0],n.step[2],n.step[1]],I=p.map(C=>1/C),w=new Float64Array(24),x=new Float64Array(32),b=new Float64Array(6),E=new Float64Array(3),v=[];for(let C of Object.keys(h)){let S=new Float64Array(256);h[C].forEach((Q,k)=>{Q&&Q.forEach((z,R)=>z.forEach((T,D)=>{S[(k*4+R)*8+D]=T}))}),v[C]=S}let f=128,y=128,B=128;for(let C=0;C<a;C++){if(m[C]<lp!==r)continue;let S=o[C],Q=i[C],k=l[C],z=k===0&&Q===8?0:1,R=v[k],T=d[k],D=e.res(p5+(Q<9?Q:9),3,s?w5(A,S,Q):0),M=e.res(g5+z,5,s?hf(u,S,Q,0,p[0],I[0],D)|hf(u,S,Q,1,p[1],I[1],D)<<1|hf(u,S,Q,2,p[2],I[2],D)<<2:0),F=0,L=0,_=0,H=!1;for(let G=0;G<Q;G++){let O=(S+G)*4,V=D>>G&1,J=V&&D>>G+1===0,U=ap+(z*8+(G<7?G:7))*8;if(J)u[O]=e.res(U+6,-F,u[O]),u[O+2]=e.res(U+6,-_,u[O+2]),u[O+1]=e.res(U+6,-L,u[O+1]);else{if(G===0)E[0]=0,E[1]=0,E[2]=0;else if(R){let oe=w[0],ae=w[1],te=w[2],$=G*32;for(let Z=1;Z<G;Z++){let ie=x[Z*4],Ae=x[Z*4+1],ne=x[Z*4+2],ue=R[$+Z-1],fe=R[$+8+Z-1];oe+=ue*ie-fe*ne,te+=ue*ne+fe*ie,ae+=R[$+16+Z-1]*Ae+R[$+24+Z-1]*x[Z*4+3]}E[0]=oe,E[1]=ae,E[2]=te}else E[0]=w[(G-1)*3],E[1]=w[(G-1)*3+1],E[2]=w[(G-1)*3+2];for(let oe=0;oe<3;oe++){let ae=O+oe;if(H&&M>>oe&1){let te=p[oe],$=e.res(U+3+oe,A0(b,oe*2,E[oe],I[oe]),s?A0(b,oe*2,u[ae],I[oe]):0),Z=$*te+b[oe*2],ie=$*te+b[oe*2+1],Ae=Math.round(Z),ne=Math.round(ie);if(Ae===ne)u[ae]=Ae;else{let ue=(Ae+.5-Z)/(ie-Z),fe=ue<0?0:ue>=1?7:Math.floor(ue*8);u[ae]=Ae+e.res(cp+fe,0,u[ae]-Ae)}}else u[ae]=e.res(U+oe,Math.round(E[oe]),u[ae])}}let W=u[O],q=u[O+1],ee=u[O+2];if(w[G*3]=W,w[G*3+1]=q,w[G*3+2]=ee,G){let oe=W-w[0],ae=ee-w[2];x[G*4]=oe,x[G*4+1]=q-w[1],x[G*4+2]=ae,x[G*4+3]=Math.sqrt(oe*oe+ae*ae)}V&&(F+=W,L+=q,_+=ee),!J&&(H?(M&1&&f0(b,0,W,p[0],I[0]),M&2&&f0(b,2,q,p[1],I[1]),M&4&&f0(b,4,ee,p[2],I[2])):(l0(b,0,W),l0(b,2,q),l0(b,4,ee),H=!0))}let P=-1;for(let G=0;G<Q;G++){let O=(S+G)*4,V=D>>G&1,J=sp+(z*8+(G<7?G:7))*4,U;if(V&&P>=0)U=e.res(J,P,A[O]);else{let W=-1,q=-1;for(let oe=G-1;oe>=0;oe--){let ae=A[(S+oe)*4];if(ae>0&&ae<255){W=oe;break}q<0&&(q=oe)}let ee=W>=0?1:2;if(W<0&&(W=q),W>=0){let oe=Math.round(A[(S+W)*4]+v5*(w[G*3+1]-w[W*3+1]));oe=oe<0?0:oe>255?255:oe,U=e.res(J+ee,oe,A[O])}else U=e.res(J+3,0,A[O])}A[O]=U,V&&P<0&&(P=U)}let N=S*4;for(let G=0;G<Q;G++){let O=(S+G)*4,V=z*8+(G<7?G:7),J=ip+V*3,U=T&&T[G],W,q,ee;if(G===0)W=y,q=f,ee=B;else if(U){let ie=c[N],Ae=c[N+1],ne=c[N+2],ue=U[0],fe=U[1],Se=U[2];q=ie+ue[G-1],W=Ae+fe[G-1],ee=ne+Se[G-1];for(let Ie=1;Ie<G;Ie++){let xe=N+Ie*4;q+=ue[Ie-1]*(c[xe]-ie),W+=fe[Ie-1]*(c[xe+1]-Ae),ee+=Se[Ie-1]*(c[xe+2]-ne)}}else q=c[O-4],W=c[O-3],ee=c[O-2];let oe=e.res(J+1,Math.round(W),c[O+1]),ae=oe-W,te=g[V],$=e.res(J,Math.round(q+te[0]*ae),c[O]),Z=e.res(J+2,Math.round(ee+te[1]*ae),c[O+2]);c[O]=$,c[O+1]=oe,c[O+2]=Z,G===0&&(f=$,y=oe,B=Z)}}}function fp(e){let t=0,n=()=>{let i=0,l=0,m;do m=e[t++],i+=(m&127)*2**l,l+=7;while(m&128);return i},o=new Uint32Array(op*pf),r=new Uint8Array(op*i0),a=n();for(let i=0;i<a;i++){let l=n(),m=n(),u=0,A=0;for(let c=0;c<m;c++){u+=n();let s=n();o[l*pf+u]=s|A<<16,r.fill(u,l*i0+A,l*i0+A+s),A+=s}}return{fc:o,lut:r}}var u0=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,r=o&i0-1,a=this.lut[t<<mf|r],i=this.fc[t*pf+a];if(o=(i&65535)*(o>>>mf)+r-(i>>>16),o<tp){let u=this.buf;do o=(o<<8|u[this.p++])>>>0;while(o<tp)}if(this.x=o,a<c0)return n+np(a);let l=a-c0,m=l>>2;return n+np(((4|l&3)<<m|this.raw(m))+c0-4)}};function Ap(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==f5)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return r.body=8+o,r}function b5(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function up(e,t,n,o,r,a=!1){let i=b5(n.nb,n.nv);for(let l=0;l<n.nb;l++)i.phase[l]=x5(n.b0+l);return E5(new u0(e,o.rans,o.bits),r?new u0(e,r.rans,r.bits):null,i,t),a&&!r&&ep(i,lp,n.b0,a===!0?65536:a),B5(i)}var dp={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function B5(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),r=new Uint8Array(t*4),a=new Uint8Array(t*4);for(let i=0;i<t;i++)n[i*4]=e.root[i*3],n[i*4+1]=e.root[i*3+1],n[i*4+2]=e.root[i*3+2],o[i*2]=e.phase[i],r[i*4]=e.cnt[i],a[i*4]=e.pat[i];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:r.buffer,pattern:a.buffer}}function xf(e,t,n,o){let r=t instanceof Uint8Array?t:new Uint8Array(t),a=e.body+e.tablesLength+o.a,i={rans:r.subarray(a,a+o.aRans),bits:r.subarray(a+o.aRans,a+o.aRans+o.aBits)},l=null;if(n){let m=n instanceof Uint8Array?n:new Uint8Array(n);l={rans:m.subarray(o.b,o.b+o.bRans),bits:m.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a:i,b:l}}function yf(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}function I5(e){let t={},n=[];for(let[o,[r,a,i]]of Object.entries(dp)){let l=r*a,m=i==="b",u=new Uint8Array((m?e.nb:e.nv)*l);n.push({name:o,dst:u,stride:l,blade:m}),t[o]=u.buffer}return{views:t,put(o,r){let a=e.segments[o];for(let{name:i,dst:l,stride:m,blade:u}of n)l.set(new Uint8Array(r[i]),(u?a.b0:a.v0)*m)}}}var hp=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function C5(e,t,{workerUrl:n,workers:o=4,twins:r=!1}={}){let a=Ap(e),i=a.segments,l=Math.min(i.length,o),m=I5(a),u=async()=>{let c=fp(yf(a,e));for(let[s,h]of i.entries()){await new Promise(p=>setTimeout(p,0));let{a:d,b:g}=xf(a,e,t,h);m.put(s,up(c,a.params,h,d,g,r))}return{header:a,views:m.views}};if(!n||l<1||typeof Worker>"u")return u();let A=[];try{await new Promise((c,s)=>{let h=0,d=0,g=p=>{if(h>=i.length)return;let I=h++,{a:w,b:x}=xf(a,e,t,i[I]),b={i:I,seg:i[I],params:a.params,twins:r,a:hp(w),b:hp(x)};p.tables||(b.tables=yf(a,e).slice(),p.tables=!0),p.postMessage(b,[b.a.rans.buffer,b.a.bits.buffer,...b.b?[b.b.rans.buffer,b.b.bits.buffer]:[],...b.tables?[b.tables.buffer]:[]])};for(let p=0;p<l;p++){let I=new Worker(n,{type:"module"});I.onmessage=({data:w})=>{if(w.error){s(new Error("meadow worker: "+w.error));return}try{m.put(w.i,w.views)}catch(x){s(x);return}++d===i.length?c():g(I)},I.onerror=w=>s(w.error||new Error("meadow worker: "+(w.message||"failed to start"))),A.push(I),g(I)}})}catch(c){return console.warn("meadow: decoding on the main thread ("+c.message+")"),u()}finally{for(let c of A)c.terminate()}return{header:a,views:m.views}}var d0=class{constructor(t,n){this.name=gf,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[gf];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let r=performance.now();return C5(o,this.opts.rest,this.opts).then(a=>(this.ms=performance.now()-r,a))})),this.decoded.then(o=>o.views[n.stream])):null}};async function mp(e,t,n,o){let r=new Uint32Array(e.count+1),a=new Uint16Array(e.count),i=0;for(let l=0;l<e.count;l++){l&&!(l&16383)&&await o();let m=e.getX(l);r[l+1]=r[l]+m,a[l]=Math.round(t.getX(l)*65535),(!n||a[l]<32768||a[l]===65535)&&(i+=m)}return{fileStart:r,bph:a,capacity:i}}async function pp(e,t,n,o,r=!1){let a=e.position,i=e.color,l=e._height4;if(Object.keys(e).length!==3||!a?.normalized||!i?.normalized||!l?.normalized||a.itemSize!==3||i.itemSize!==3||l.itemSize!==4||a.data?.stride!==4||i.data?.stride!==4||a.offset||i.offset||l.isInterleavedBufferAttribute||a.count!==i.count||a.count!==l.count||!(a.array instanceof Int16Array&&i.array instanceof Uint8Array&&l.array instanceof Uint8Array))return null;let m=a.array,u=i.array,A=l.array,c=t.length-1,s=t[c],h=r||s===a.count,d=h?m:new Int16Array(3*s),g=h?u:new Uint8Array(4*s);function p(I,w){let x=3*t[I],b=4*t[I];for(let E=I;E<w;E++){let v=4*t[E+1];for(let f=4*n[E];b<v;f+=4)d[x++]=m[f],d[x++]=m[f+1],d[x++]=m[f+2],g[b++]=u[f],g[b++]=u[f+1],g[b++]=u[f+2],g[b++]=A[f]}}for(let I=0;I<c;I+=8192)I&&await o(),p(I,Math.min(I+8192,c));return{position:new Ee(d.subarray(0,3*s),3,!0),paint(I,w,x){let b=new KA(g.subarray(4*w,4*x),4);I.setAttribute("color",new Kn(b,3,0,!0)),I.setAttribute("_height4",new Kn(b,1,3,!0))}}}var S5=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:o,msg:r,transfer:a}=this.queue.shift();this.workersResolve[e]=o,this.workers[e].postMessage(r,a)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let o=this._getIdleWorker();o!==-1?(this._initWorker(o),this.workerStatus|=1<<o,this.workersResolve[o]=n,this.workers[o].postMessage(e,t)):this.queue.push({resolve:n,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},M5=0,gp=2,Q5=1,vp=2,R5=0,k5=1,T5=10,D5=0,wp=9,Ep=15,bp=16,Bp=22,Ip=37,Cp=43,Sp=76,Mp=83,Qp=97,Rp=100,kp=103,Tp=109,Dp=165,zp=166,z5=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},vi=class{constructor(e,t,n,o){this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=o,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,o=0;for(;this._dataView.getUint8(this._offset)!==t&&o<e;)o++,this._offset++;return o<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,o)}},sb=new Uint8Array([0]),Mo=[171,75,84,88,32,50,48,187,13,10,26,10];function xp(e){return typeof TextDecoder<"u"?new TextDecoder().decode(e):Buffer.from(e).toString("utf8")}function _5(e){let t=new Uint8Array(e.buffer,e.byteOffset,Mo.length);if(t[0]!==Mo[0]||t[1]!==Mo[1]||t[2]!==Mo[2]||t[3]!==Mo[3]||t[4]!==Mo[4]||t[5]!==Mo[5]||t[6]!==Mo[6]||t[7]!==Mo[7]||t[8]!==Mo[8]||t[9]!==Mo[9]||t[10]!==Mo[10]||t[11]!==Mo[11])throw new Error("Missing KTX 2.0 identifier.");let n=new z5,o=17*Uint32Array.BYTES_PER_ELEMENT,r=new vi(e,Mo.length,o,!0);n.vkFormat=r._nextUint32(),n.typeSize=r._nextUint32(),n.pixelWidth=r._nextUint32(),n.pixelHeight=r._nextUint32(),n.pixelDepth=r._nextUint32(),n.layerCount=r._nextUint32(),n.faceCount=r._nextUint32();let a=r._nextUint32();n.supercompressionScheme=r._nextUint32();let i=r._nextUint32(),l=r._nextUint32(),m=r._nextUint32(),u=r._nextUint32(),A=r._nextUint64(),c=r._nextUint64(),s=new vi(e,Mo.length+o,3*a*8,!0);for(let D=0;D<a;D++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+s._nextUint64(),s._nextUint64()),uncompressedByteLength:s._nextUint64()});let h=new vi(e,i,l,!0),d={vendorId:h._skip(4)._nextUint16(),descriptorType:h._nextUint16(),versionNumber:h._nextUint16(),descriptorBlockSize:h._nextUint16(),colorModel:h._nextUint8(),colorPrimaries:h._nextUint8(),transferFunction:h._nextUint8(),flags:h._nextUint8(),texelBlockDimension:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],bytesPlane:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],samples:[]},g=(d.descriptorBlockSize/4-6)/4;for(let D=0;D<g;D++){let M={bitOffset:h._nextUint16(),bitLength:h._nextUint8(),channelType:h._nextUint8(),samplePosition:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&M.channelType?(M.sampleLower=h._nextInt32(),M.sampleUpper=h._nextInt32()):(M.sampleLower=h._nextUint32(),M.sampleUpper=h._nextUint32()),d.samples[D]=M}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(d);let p=new vi(e,m,u,!0);for(;p._offset<u;){let D=p._nextUint32(),M=p._scan(D),F=xp(M),L=p._scan(D-M.byteLength);n.keyValue[F]=F.match(/^ktx/i)?xp(L):L,p._offset%4&&p._skip(4-p._offset%4)}if(c<=0)return n;let I=new vi(e,A,c,!0),w=I._nextUint16(),x=I._nextUint16(),b=I._nextUint32(),E=I._nextUint32(),v=I._nextUint32(),f=I._nextUint32(),y=[];for(let D=0;D<a;D++)y.push({imageFlags:I._nextUint32(),rgbSliceByteOffset:I._nextUint32(),rgbSliceByteLength:I._nextUint32(),alphaSliceByteOffset:I._nextUint32(),alphaSliceByteLength:I._nextUint32()});let B=A+I._offset,C=B+b,S=C+E,Q=S+v,k=new Uint8Array(e.buffer,e.byteOffset+B,b),z=new Uint8Array(e.buffer,e.byteOffset+C,E),R=new Uint8Array(e.buffer,e.byteOffset+S,v),T=new Uint8Array(e.buffer,e.byteOffset+Q,f);return n.globalData={endpointCount:w,selectorCount:x,imageDescs:y,endpointsData:k,selectorsData:z,tablesData:R,extendedData:T},n}var wf,dr,Mf,Ef={env:{emscripten_notify_memory_growth:function(e){Mf=new Uint8Array(dr.exports.memory.buffer)}}},L5=class{init(){return wf||(wf=typeof fetch<"u"?fetch("data:application/wasm;base64,"+yp).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,Ef)).then(this._init):WebAssembly.instantiate(Buffer.from(yp,"base64"),Ef).then(this._init),wf)}_init(e){dr=e.instance,Ef.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!dr)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,o=dr.exports.malloc(n);Mf.set(e,o),t=t||Number(dr.exports.ZSTD_findDecompressedSize(o,n));let r=dr.exports.malloc(t),a=dr.exports.ZSTD_decompress(r,t,o,n),i=Mf.slice(r,r+a);return dr.exports.free(o),dr.exports.free(r),i}},yp="AGFzbQEAAAABpQEVYAF/AX9gAn9/AGADf39/AX9gBX9/f39/AX9gAX8AYAJ/fwF/YAR/f39/AX9gA39/fwBgBn9/f39/fwF/YAd/f39/f39/AX9gAn9/AX5gAn5+AX5gAABgBX9/f39/AGAGf39/f39/AGAIf39/f39/f38AYAl/f39/f39/f38AYAABf2AIf39/f39/f38Bf2ANf39/f39/f39/f39/fwF/YAF/AX4CJwEDZW52H2Vtc2NyaXB0ZW5fbm90aWZ5X21lbW9yeV9ncm93dGgABANpaAEFAAAFAgEFCwACAQABAgIFBQcAAwABDgsBAQcAEhMHAAUBDAQEAAANBwQCAgYCBAgDAwMDBgEACQkHBgICAAYGAgQUBwYGAwIGAAMCAQgBBwUGCgoEEQAEBAEIAwgDBQgDEA8IAAcABAUBcAECAgUEAQCAAgYJAX8BQaCgwAILB2AHBm1lbW9yeQIABm1hbGxvYwAoBGZyZWUAJgxaU1REX2lzRXJyb3IAaBlaU1REX2ZpbmREZWNvbXByZXNzZWRTaXplAFQPWlNURF9kZWNvbXByZXNzAEoGX3N0YXJ0ACQJBwEAQQELASQKussBaA8AIAAgACgCBCABajYCBAsZACAAKAIAIAAoAgRBH3F0QQAgAWtBH3F2CwgAIABBiH9LC34BBH9BAyEBIAAoAgQiA0EgTQRAIAAoAggiASAAKAIQTwRAIAAQDQ8LIAAoAgwiAiABRgRAQQFBAiADQSBJGw8LIAAgASABIAJrIANBA3YiBCABIARrIAJJIgEbIgJrIgQ2AgggACADIAJBA3RrNgIEIAAgBCgAADYCAAsgAQsUAQF/IAAgARACIQIgACABEAEgAgv3AQECfyACRQRAIABCADcCACAAQQA2AhAgAEIANwIIQbh/DwsgACABNgIMIAAgAUEEajYCECACQQRPBEAgACABIAJqIgFBfGoiAzYCCCAAIAMoAAA2AgAgAUF/ai0AACIBBEAgAEEIIAEQFGs2AgQgAg8LIABBADYCBEF/DwsgACABNgIIIAAgAS0AACIDNgIAIAJBfmoiBEEBTQRAIARBAWtFBEAgACABLQACQRB0IANyIgM2AgALIAAgAS0AAUEIdCADajYCAAsgASACakF/ai0AACIBRQRAIABBADYCBEFsDwsgAEEoIAEQFCACQQN0ams2AgQgAgsWACAAIAEpAAA3AAAgACABKQAINwAICy8BAX8gAUECdEGgHWooAgAgACgCAEEgIAEgACgCBGprQR9xdnEhAiAAIAEQASACCyEAIAFCz9bTvtLHq9lCfiAAfEIfiUKHla+vmLbem55/fgsdAQF/IAAoAgggACgCDEYEfyAAKAIEQSBGBUEACwuCBAEDfyACQYDAAE8EQCAAIAEgAhBnIAAPCyAAIAJqIQMCQCAAIAFzQQNxRQRAAkAgAkEBSARAIAAhAgwBCyAAQQNxRQRAIAAhAgwBCyAAIQIDQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADTw0BIAJBA3ENAAsLAkAgA0F8cSIEQcAASQ0AIAIgBEFAaiIFSw0AA0AgAiABKAIANgIAIAIgASgCBDYCBCACIAEoAgg2AgggAiABKAIMNgIMIAIgASgCEDYCECACIAEoAhQ2AhQgAiABKAIYNgIYIAIgASgCHDYCHCACIAEoAiA2AiAgAiABKAIkNgIkIAIgASgCKDYCKCACIAEoAiw2AiwgAiABKAIwNgIwIAIgASgCNDYCNCACIAEoAjg2AjggAiABKAI8NgI8IAFBQGshASACQUBrIgIgBU0NAAsLIAIgBE8NAQNAIAIgASgCADYCACABQQRqIQEgAkEEaiICIARJDQALDAELIANBBEkEQCAAIQIMAQsgA0F8aiIEIABJBEAgACECDAELIAAhAgNAIAIgAS0AADoAACACIAEtAAE6AAEgAiABLQACOgACIAIgAS0AAzoAAyABQQRqIQEgAkEEaiICIARNDQALCyACIANJBEADQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADRw0ACwsgAAsMACAAIAEpAAA3AAALQQECfyAAKAIIIgEgACgCEEkEQEEDDwsgACAAKAIEIgJBB3E2AgQgACABIAJBA3ZrIgE2AgggACABKAAANgIAQQALDAAgACABKAIANgAAC/cCAQJ/AkAgACABRg0AAkAgASACaiAASwRAIAAgAmoiBCABSw0BCyAAIAEgAhALDwsgACABc0EDcSEDAkACQCAAIAFJBEAgAwRAIAAhAwwDCyAAQQNxRQRAIAAhAwwCCyAAIQMDQCACRQ0EIAMgAS0AADoAACABQQFqIQEgAkF/aiECIANBAWoiA0EDcQ0ACwwBCwJAIAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQhBSAGQQR2IQRBICAAdCIAQQFyIQkgASgCACEPQQAhAiADIQYCQANAIAlBAkggAiAPS3JFBEAgAiEHAkAgCARAA0AgBEH//wNxQf//A0YEQCAHQRhqIQcgBiAQSQR/IAZBAmoiBigAACAFdgUgBUEQaiEFIARBEHYLIQQMAQsLA0AgBEEDcSIIQQNGBEAgBUECaiEFIARBAnYhBCAHQQNqIQcMAQsLIAcgCGoiByAPSw0EIAVBAmohBQNAIAIgB0kEQCANIAJBAXRqQQA7AQAgAkEBaiECDAELCyAGIA5LQQAgBiAFQQN1aiIHIAxLG0UEQCAHKAAAIAVBB3EiBXYhBAwCCyAEQQJ2IQQLIAYhBwsCfyALQX9qIAQgAEF/anEiBiAAQQF0QX9qIgggCWsiEUkNABogBCAIcSIEQQAgESAEIABIG2shBiALCyEIIA0gAkEBdGogBkF/aiIEOwEAIAlBASAGayAEIAZBAUgbayEJA0AgCSAASARAIABBAXUhACALQX9qIQsMAQsLAn8gByAOS0EAIAcgBSAIaiIFQQN1aiIGIAxLG0UEQCAFQQdxDAELIAUgDCIGIAdrQQN0awshBSACQQFqIQIgBEUhCCAGKAAAIAVBH3F2IQQMAQsLQWwgCUEBRyAFQSBKcg0BGiABIAJBf2o2AgAgBiAFQQdqQQN1aiADawwBC0FQCyEAIApBEGokACAACwkAQQFBBSAAGwsMACAAIAEoAAA2AAALqgMBCn8jAEHwAGsiCiQAIAJBAWohDiAAQQhqIQtBgIAEIAVBf2p0QRB1IQxBACECQQEhBkEBIAV0IglBf2oiDyEIA0AgAiAORkUEQAJAIAEgAkEBdCINai8BACIHQf//A0YEQCALIAhBA3RqIAI2AgQgCEF/aiEIQQEhBwwBCyAGQQAgDCAHQRB0QRB1ShshBgsgCiANaiAHOwEAIAJBAWohAgwBCwsgACAFNgIEIAAgBjYCACAJQQN2IAlBAXZqQQNqIQxBACEAQQAhBkEAIQIDQCAGIA5GBEADQAJAIAAgCUYNACAKIAsgAEEDdGoiASgCBCIGQQF0aiICIAIvAQAiAkEBajsBACABIAUgAhAUayIIOgADIAEgAiAIQf8BcXQgCWs7AQAgASAEIAZBAnQiAmooAgA6AAIgASACIANqKAIANgIEIABBAWohAAwBCwsFIAEgBkEBdGouAQAhDUEAIQcDQCAHIA1ORQRAIAsgAkEDdGogBjYCBANAIAIgDGogD3EiAiAISw0ACyAHQQFqIQcMAQsLIAZBAWohBgwBCwsgCkHwAGokAAsjAEIAIAEQCSAAhUKHla+vmLbem55/fkLj3MqV/M7y9YV/fAsQACAAQn43AwggACABNgIACyQBAX8gAARAIAEoAgQiAgRAIAEoAgggACACEQEADwsgABAmCwsfACAAIAEgAi8BABAINgIAIAEQBBogACACQQRqNgIEC0oBAX9BoCAoAgAiASAAaiIAQX9MBEBBiCBBMDYCAEF/DwsCQCAAPwBBEHRNDQAgABBmDQBBiCBBMDYCAEF/DwtBoCAgADYCACABC9cBAQh/Qbp/IQoCQCACKAIEIgggAigCACIJaiIOIAEgAGtLDQBBbCEKIAkgBCADKAIAIgtrSw0AIAAgCWoiBCACKAIIIgxrIQ0gACABQWBqIg8gCyAJQQAQKSADIAkgC2o2AgACQAJAIAwgBCAFa00EQCANIQUMAQsgDCAEIAZrSw0CIAcgDSAFayIAaiIBIAhqIAdNBEAgBCABIAgQDxoMAgsgBCABQQAgAGsQDyEBIAIgACAIaiIINgIEIAEgAGshBAsgBCAPIAUgCEEBECkLIA4hCgsgCgubAgEBfyMAQYABayINJAAgDSADNgJ8AkAgAkEDSwRAQX8hCQwBCwJAAkACQAJAIAJBAWsOAwADAgELIAZFBEBBuH8hCQwEC0FsIQkgBS0AACICIANLDQMgACAHIAJBAnQiAmooAgAgAiAIaigCABA7IAEgADYCAEEBIQkMAwsgASAJNgIAQQAhCQwCCyAKRQRAQWwhCQwCC0EAIQkgC0UgDEEZSHINAUEIIAR0QQhqIQBBACECA0AgAiAATw0CIAJBQGshAgwAAAsAC0FsIQkgDSANQfwAaiANQfgAaiAFIAYQFSICEAMNACANKAJ4IgMgBEsNACAAIA0gDSgCfCAHIAggAxAYIAEgADYCACACIQkLIA1BgAFqJAAgCQsLACAAIAEgAhALGgsQACAALwAAIAAtAAJBEHRyCy8AAn9BuH8gAUEISQ0AGkFyIAAoAAQiAEF3Sw0AGkG4fyAAQQhqIgAgACABSxsLCwkAIAAgATsAAAsDAAELigYBBX8gACAAKAIAIgVBfnE2AgBBACAAIAVBAXZqQYQgKAIAIgQgAEYbIQECQAJAIAAoAgQiAkUNACACKAIAIgNBAXENACACQQhqIgUgA0EBdkF4aiIDQQggA0EISxtnQR9zQQJ0QYAfaiIDKAIARgRAIAMgAigCDDYCAAsgAigCCCIDBEAgAyACKAIMNgIECyACKAIMIgMEQCADIAIoAgg2AgALIAIgAigCACAAKAIAQX5xajYCAEGEICEAAkACQCABRQ0AIAEgAjYCBCABKAIAIgNBAXENASADQQF2QXhqIgNBCCADQQhLG2dBH3NBAnRBgB9qIgMoAgAgAUEIakYEQCADIAEoAgw2AgALIAEoAggiAwRAIAMgASgCDDYCBAsgASgCDCIDBEAgAyABKAIINgIAQYQgKAIAIQQLIAIgAigCACABKAIAQX5xajYCACABIARGDQAgASABKAIAQQF2akEEaiEACyAAIAI2AgALIAIoAgBBAXZBeGoiAEEIIABBCEsbZ0Efc0ECdEGAH2oiASgCACEAIAEgBTYCACACIAA2AgwgAkEANgIIIABFDQEgACAFNgIADwsCQCABRQ0AIAEoAgAiAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAigCACABQQhqRgRAIAIgASgCDDYCAAsgASgCCCICBEAgAiABKAIMNgIECyABKAIMIgIEQCACIAEoAgg2AgBBhCAoAgAhBAsgACAAKAIAIAEoAgBBfnFqIgI2AgACQCABIARHBEAgASABKAIAQQF2aiAANgIEIAAoAgAhAgwBC0GEICAANgIACyACQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgIoAgAhASACIABBCGoiAjYCACAAIAE2AgwgAEEANgIIIAFFDQEgASACNgIADwsgBUEBdkF4aiIBQQggAUEISxtnQR9zQQJ0QYAfaiICKAIAIQEgAiAAQQhqIgI2AgAgACABNgIMIABBADYCCCABRQ0AIAEgAjYCAAsLDgAgAARAIABBeGoQJQsLgAIBA38CQCAAQQ9qQXhxQYQgKAIAKAIAQQF2ayICEB1Bf0YNAAJAQYQgKAIAIgAoAgAiAUEBcQ0AIAFBAXZBeGoiAUEIIAFBCEsbZ0Efc0ECdEGAH2oiASgCACAAQQhqRgRAIAEgACgCDDYCAAsgACgCCCIBBEAgASAAKAIMNgIECyAAKAIMIgFFDQAgASAAKAIINgIAC0EBIQEgACAAKAIAIAJBAXRqIgI2AgAgAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAygCACECIAMgAEEIaiIDNgIAIAAgAjYCDCAAQQA2AgggAkUNACACIAM2AgALIAELtwIBA38CQAJAIABBASAAGyICEDgiAA0AAkACQEGEICgCACIARQ0AIAAoAgAiA0EBcQ0AIAAgA0EBcjYCACADQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgAgAEEIakYEQCABIAAoAgw2AgALIAAoAggiAQRAIAEgACgCDDYCBAsgACgCDCIBBEAgASAAKAIINgIACyACECchAkEAIQFBhCAoAgAhACACDQEgACAAKAIAQX5xNgIAQQAPCyACQQ9qQXhxIgMQHSICQX9GDQIgAkEHakF4cSIAIAJHBEAgACACaxAdQX9GDQMLAkBBhCAoAgAiAUUEQEGAICAANgIADAELIAAgATYCBAtBhCAgADYCACAAIANBAXRBAXI2AgAMAQsgAEUNAQsgAEEIaiEBCyABC7kDAQJ/IAAgA2ohBQJAIANBB0wEQANAIAAgBU8NAiAAIAItAAA6AAAgAEEBaiEAIAJBAWohAgwAAAsACyAEQQFGBEACQCAAIAJrIgZBB00EQCAAIAItAAA6AAAgACACLQABOgABIAAgAi0AAjoAAiAAIAItAAM6AAMgAEEEaiACIAZBAnQiBkHAHmooAgBqIgIQFyACIAZB4B5qKAIAayECDAELIAAgAhAMCyACQQhqIQIgAEEIaiEACwJAAkACQAJAIAUgAU0EQCAAIANqIQEgBEEBRyAAIAJrQQ9Kcg0BA0AgACACEAwgAkEIaiECIABBCGoiACABSQ0ACwwFCyAAIAFLBEAgACEBDAQLIARBAUcgACACa0EPSnINASAAIQMgAiEEA0AgAyAEEAwgBEEIaiEEIANBCGoiAyABSQ0ACwwCCwNAIAAgAhAHIAJBEGohAiAAQRBqIgAgAUkNAAsMAwsgACEDIAIhBANAIAMgBBAHIARBEGohBCADQRBqIgMgAUkNAAsLIAIgASAAa2ohAgsDQCABIAVPDQEgASACLQAAOgAAIAFBAWohASACQQFqIQIMAAALAAsLQQECfyAAIAAoArjgASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdBKGogACgCBBATQQAhBCAHQeAAaiEMIAdB5ABqIQoDQCAHQShqEARBAksgBCAXTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEJIAcoAkggBygCREEDdGopAgAiH0IgiKchCCAeQiCIISAgHUIgiKchAgJAIB9CEIinQf8BcSIDQQJPBEACQCAGRSADQRlJckUEQCAIIAdBKGogA0EgIAcoAixrIg0gDSADSxsiDRAFIAMgDWsiA3RqIQggB0EoahAEGiADRQ0BIAdBKGogAxAFIAhqIQgMAQsgB0EoaiADEAUgCGohCCAHQShqEAQaCyAHKQJUISEgByAINgJUIAcgITcDWAwBCwJAIANFBEAgAgRAIAcoAlQhCAwDCyAHKAJYIQgMAQsCQAJAIAdBKGpBARAFIAggAkVqaiIDQQNGBEAgBygCVEF/aiIDIANFaiEIDAELIANBAnQgB2ooAlQiCCAIRWohCCADQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAg2AlQLICCnIQMgCQRAIAdBKGogCRAFIANqIQMLIAkgC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgAmohAgsgB0EoahAEGiAHIAcoAmggAmoiCSADajYCaCAKIAwgCCAJSxsoAgAhDSAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogB0EoaiAfQhiIp0H/AXEQCCEOIAdB8ABqIARBBHRqIgsgCSANaiAIazYCDCALIAg2AgggCyADNgIEIAsgAjYCACAHIA4gH6dB//8DcWo2AkQgBEEBaiEEDAELCyAEIBdIDQEgEkFgaiEYIAdB4ABqIRogB0HkAGohGyABIQMDQCAHQShqEARBAksgBCAFTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEIIAcoAkggBygCREEDdGopAgAiH0IgiKchCSAeQiCIISAgHUIgiKchDAJAIB9CEIinQf8BcSICQQJPBEACQCAGRSACQRlJckUEQCAJIAdBKGogAkEgIAcoAixrIgogCiACSxsiChAFIAIgCmsiAnRqIQkgB0EoahAEGiACRQ0BIAdBKGogAhAFIAlqIQkMAQsgB0EoaiACEAUgCWohCSAHQShqEAQaCyAHKQJUISEgByAJNgJUIAcgITcDWAwBCwJAIAJFBEAgDARAIAcoAlQhCQwDCyAHKAJYIQkMAQsCQAJAIAdBKGpBARAFIAkgDEVqaiICQQNGBEAgBygCVEF/aiICIAJFaiEJDAELIAJBAnQgB2ooAlQiCSAJRWohCSACQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAk2AlQLICCnIRQgCARAIAdBKGogCBAFIBRqIRQLIAggC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgDGohDAsgB0EoahAEGiAHIAcoAmggDGoiGSAUajYCaCAbIBogCSAZSxsoAgAhHCAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogByAHQShqIB9CGIinQf8BcRAIIB+nQf//A3FqNgJEIAcgB0HwAGogBEEDcUEEdGoiDSkDCCIdNwPIASAHIA0pAwAiHjcDwAECQAJAAkAgBygCvAEiDiAepyICaiIWIBNLDQAgAyAHKALEASIKIAJqIgtqIBhLDQAgEiADayALQSBqTw0BCyAHIAcpA8gBNwMQIAcgBykDwAE3AwggAyASIAdBCGogB0G8AWogEyAPIBUgERAeIQsMAQsgAiADaiEIIAMgDhAHIAJBEU8EQCADQRBqIQIDQCACIA5BEGoiDhAHIAJBEGoiAiAISQ0ACwsgCCAdpyIOayECIAcgFjYCvAEgDiAIIA9rSwRAIA4gCCAVa0sEQEFsIQsMAgsgESACIA9rIgJqIhYgCmogEU0EQCAIIBYgChAPGgwCCyAIIBZBACACaxAPIQggByACIApqIgo2AsQBIAggAmshCCAPIQILIA5BEE8EQCAIIApqIQoDQCAIIAIQByACQRBqIQIgCEEQaiIIIApJDQALDAELAkAgDkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgDkECdCIKQcAeaigCAGoiAhAXIAIgCkHgHmooAgBrIQIgBygCxAEhCgwBCyAIIAIQDAsgCkEJSQ0AIAggCmohCiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAKSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAKSQ0ACwsgCxADBEAgCyEQDAQFIA0gDDYCACANIBkgHGogCWs2AgwgDSAJNgIIIA0gFDYCBCAEQQFqIQQgAyALaiEDDAILAAsLIAQgBUgNASAEIBdrIQtBACEEA0AgCyAFSARAIAcgB0HwAGogC0EDcUEEdGoiAikDCCIdNwPIASAHIAIpAwAiHjcDwAECQAJAAkAgBygCvAEiDCAepyICaiIKIBNLDQAgAyAHKALEASIJIAJqIhBqIBhLDQAgEiADayAQQSBqTw0BCyAHIAcpA8gBNwMgIAcgBykDwAE3AxggAyASIAdBGGogB0G8AWogEyAPIBUgERAeIRAMAQsgAiADaiEIIAMgDBAHIAJBEU8EQCADQRBqIQIDQCACIAxBEGoiDBAHIAJBEGoiAiAISQ0ACwsgCCAdpyIGayECIAcgCjYCvAEgBiAIIA9rSwRAIAYgCCAVa0sEQEFsIRAMAgsgESACIA9rIgJqIgwgCWogEU0EQCAIIAwgCRAPGgwCCyAIIAxBACACaxAPIQggByACIAlqIgk2AsQBIAggAmshCCAPIQILIAZBEE8EQCAIIAlqIQYDQCAIIAIQByACQRBqIQIgCEEQaiIIIAZJDQALDAELAkAgBkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgBkECdCIGQcAeaigCAGoiAhAXIAIgBkHgHmooAgBrIQIgBygCxAEhCQwBCyAIIAIQDAsgCUEJSQ0AIAggCWohBiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAGSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAGSQ0ACwsgEBADDQMgC0EBaiELIAMgEGohAwwBCwsDQCAEQQNHBEAgACAEQQJ0IgJqQazQAWogAiAHaigCVDYCACAEQQFqIQQMAQsLIAcoArwBIQgLQbp/IRAgEyAIayIAIBIgA2tLDQAgAwR/IAMgCCAAEAsgAGoFQQALIAFrIRALIAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEEdCAAbiECCyAAQQh2IgEgAkEYbCIAQYwIaigCAGwgAEGICGooAgBqIgJBA3YgAmogAEGACGooAgAgAEGECGooAgAgAWxqSQs3ACAAIAMgBCAFQYAQEDMiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQMgVBuH8LC78DAQN/IwBBIGsiBSQAIAVBCGogAiADEAYiAhADRQRAIAAgAWoiB0F9aiEGIAUgBBAOIARBBGohAiAFLQACIQMDQEEAIAAgBkkgBUEIahAEGwRAIAAgAiAFQQhqIAMQAkECdGoiBC8BADsAACAFQQhqIAQtAAIQASAAIAQtAANqIgQgAiAFQQhqIAMQAkECdGoiAC8BADsAACAFQQhqIAAtAAIQASAEIAAtAANqIQAMAQUgB0F+aiEEA0AgBUEIahAEIAAgBEtyRQRAIAAgAiAFQQhqIAMQAkECdGoiBi8BADsAACAFQQhqIAYtAAIQASAAIAYtAANqIQAMAQsLA0AgACAES0UEQCAAIAIgBUEIaiADEAJBAnRqIgYvAQA7AAAgBUEIaiAGLQACEAEgACAGLQADaiEADAELCwJAIAAgB08NACAAIAIgBUEIaiADEAIiA0ECdGoiAC0AADoAACAALQADQQFGBEAgBUEIaiAALQACEAEMAQsgBSgCDEEfSw0AIAVBCGogAiADQQJ0ai0AAhABIAUoAgxBIUkNACAFQSA2AgwLIAFBbCAFQQhqEAobIQILCwsgBUEgaiQAIAILkgIBBH8jAEFAaiIJJAAgCSADQTQQCyEDAkAgBEECSA0AIAMgBEECdGooAgAhCSADQTxqIAgQIyADQQE6AD8gAyACOgA+QQAhBCADKAI8IQoDQCAEIAlGDQEgACAEQQJ0aiAKNgEAIARBAWohBAwAAAsAC0EAIQkDQCAGIAlGRQRAIAMgBSAJQQF0aiIKLQABIgtBAnRqIgwoAgAhBCADQTxqIAotAABBCHQgCGpB//8DcRAjIANBAjoAPyADIAcgC2siCiACajoAPiAEQQEgASAKa3RqIQogAygCPCELA0AgACAEQQJ0aiALNgEAIARBAWoiBCAKSQ0ACyAMIAo2AgAgCUEBaiEJDAELCyADQUBrJAALowIBCX8jAEHQAGsiCSQAIAlBEGogBUE0EAsaIAcgBmshDyAHIAFrIRADQAJAIAMgCkcEQEEBIAEgByACIApBAXRqIgYtAAEiDGsiCGsiC3QhDSAGLQAAIQ4gCUEQaiAMQQJ0aiIMKAIAIQYgCyAPTwRAIAAgBkECdGogCyAIIAUgCEE0bGogCCAQaiIIQQEgCEEBShsiCCACIAQgCEECdGooAgAiCEEBdGogAyAIayAHIA4QYyAGIA1qIQgMAgsgCUEMaiAOECMgCUEBOgAPIAkgCDoADiAGIA1qIQggCSgCDCELA0AgBiAITw0CIAAgBkECdGogCzYBACAGQQFqIQYMAAALAAsgCUHQAGokAA8LIAwgCDYCACAKQQFqIQoMAAALAAs0ACAAIAMgBCAFEDYiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQNAVBuH8LCyMAIAA/AEEQdGtB//8DakEQdkAAQX9GBEBBAA8LQQAQAEEBCzsBAX8gAgRAA0AgACABIAJBgCAgAkGAIEkbIgMQCyEAIAFBgCBqIQEgAEGAIGohACACIANrIgINAAsLCwYAIAAQAwsLqBUJAEGICAsNAQAAAAEAAAACAAAAAgBBoAgLswYBAAAAAQAAAAIAAAACAAAAJgAAAIIAAAAhBQAASgAAAGcIAAAmAAAAwAEAAIAAAABJBQAASgAAAL4IAAApAAAALAIAAIAAAABJBQAASgAAAL4IAAAvAAAAygIAAIAAAACKBQAASgAAAIQJAAA1AAAAcwMAAIAAAACdBQAASgAAAKAJAAA9AAAAgQMAAIAAAADrBQAASwAAAD4KAABEAAAAngMAAIAAAABNBgAASwAAAKoKAABLAAAAswMAAIAAAADBBgAATQAAAB8NAABNAAAAUwQAAIAAAAAjCAAAUQAAAKYPAABUAAAAmQQAAIAAAABLCQAAVwAAALESAABYAAAA2gQAAIAAAABvCQAAXQAAACMUAABUAAAARQUAAIAAAABUCgAAagAAAIwUAABqAAAArwUAAIAAAAB2CQAAfAAAAE4QAAB8AAAA0gIAAIAAAABjBwAAkQAAAJAHAACSAAAAAAAAAAEAAAABAAAABQAAAA0AAAAdAAAAPQAAAH0AAAD9AAAA/QEAAP0DAAD9BwAA/Q8AAP0fAAD9PwAA/X8AAP3/AAD9/wEA/f8DAP3/BwD9/w8A/f8fAP3/PwD9/38A/f//AP3//wH9//8D/f//B/3//w/9//8f/f//P/3//38AAAAAAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABEAAAASAAAAEwAAABQAAAAVAAAAFgAAABcAAAAYAAAAGQAAABoAAAAbAAAAHAAAAB0AAAAeAAAAHwAAAAMAAAAEAAAABQAAAAYAAAAHAAAACAAAAAkAAAAKAAAACwAAAAwAAAANAAAADgAAAA8AAAAQAAAAEQAAABIAAAATAAAAFAAAABUAAAAWAAAAFwAAABgAAAAZAAAAGgAAABsAAAAcAAAAHQAAAB4AAAAfAAAAIAAAACEAAAAiAAAAIwAAACUAAAAnAAAAKQAAACsAAAAvAAAAMwAAADsAAABDAAAAUwAAAGMAAACDAAAAAwEAAAMCAAADBAAAAwgAAAMQAAADIAAAA0AAAAOAAAADAAEAQeAPC1EBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAEAAAABQAAAAcAAAAIAAAACQAAAAoAAAALAAAADAAAAA0AAAAOAAAADwAAABAAQcQQC4sBAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABIAAAAUAAAAFgAAABgAAAAcAAAAIAAAACgAAAAwAAAAQAAAAIAAAAAAAQAAAAIAAAAEAAAACAAAABAAAAAgAAAAQAAAAIAAAAAAAQBBkBIL5gQBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAAAEAAAAEAAAACAAAAAAAAAABAAEBBgAAAAAAAAQAAAAAEAAABAAAAAAgAAAFAQAAAAAAAAUDAAAAAAAABQQAAAAAAAAFBgAAAAAAAAUHAAAAAAAABQkAAAAAAAAFCgAAAAAAAAUMAAAAAAAABg4AAAAAAAEFEAAAAAAAAQUUAAAAAAABBRYAAAAAAAIFHAAAAAAAAwUgAAAAAAAEBTAAAAAgAAYFQAAAAAAABwWAAAAAAAAIBgABAAAAAAoGAAQAAAAADAYAEAAAIAAABAAAAAAAAAAEAQAAAAAAAAUCAAAAIAAABQQAAAAAAAAFBQAAACAAAAUHAAAAAAAABQgAAAAgAAAFCgAAAAAAAAULAAAAAAAABg0AAAAgAAEFEAAAAAAAAQUSAAAAIAABBRYAAAAAAAIFGAAAACAAAwUgAAAAAAADBSgAAAAAAAYEQAAAABAABgRAAAAAIAAHBYAAAAAAAAkGAAIAAAAACwYACAAAMAAABAAAAAAQAAAEAQAAACAAAAUCAAAAIAAABQMAAAAgAAAFBQAAACAAAAUGAAAAIAAABQgAAAAgAAAFCQAAACAAAAULAAAAIAAABQwAAAAAAAAGDwAAACAAAQUSAAAAIAABBRQAAAAgAAIFGAAAACAAAgUcAAAAIAADBSgAAAAgAAQFMAAAAAAAEAYAAAEAAAAPBgCAAAAAAA4GAEAAAAAADQYAIABBgBcLhwIBAAEBBQAAAAAAAAUAAAAAAAAGBD0AAAAAAAkF/QEAAAAADwX9fwAAAAAVBf3/HwAAAAMFBQAAAAAABwR9AAAAAAAMBf0PAAAAABIF/f8DAAAAFwX9/38AAAAFBR0AAAAAAAgE/QAAAAAADgX9PwAAAAAUBf3/DwAAAAIFAQAAABAABwR9AAAAAAALBf0HAAAAABEF/f8BAAAAFgX9/z8AAAAEBQ0AAAAQAAgE/QAAAAAADQX9HwAAAAATBf3/BwAAAAEFAQAAABAABgQ9AAAAAAAKBf0DAAAAABAF/f8AAAAAHAX9//8PAAAbBf3//wcAABoF/f//AwAAGQX9//8BAAAYBf3//wBBkBkLhgQBAAEBBgAAAAAAAAYDAAAAAAAABAQAAAAgAAAFBQAAAAAAAAUGAAAAAAAABQgAAAAAAAAFCQAAAAAAAAULAAAAAAAABg0AAAAAAAAGEAAAAAAAAAYTAAAAAAAABhYAAAAAAAAGGQAAAAAAAAYcAAAAAAAABh8AAAAAAAAGIgAAAAAAAQYlAAAAAAABBikAAAAAAAIGLwAAAAAAAwY7AAAAAAAEBlMAAAAAAAcGgwAAAAAACQYDAgAAEAAABAQAAAAAAAAEBQAAACAAAAUGAAAAAAAABQcAAAAgAAAFCQAAAAAAAAUKAAAAAAAABgwAAAAAAAAGDwAAAAAAAAYSAAAAAAAABhUAAAAAAAAGGAAAAAAAAAYbAAAAAAAABh4AAAAAAAAGIQAAAAAAAQYjAAAAAAABBicAAAAAAAIGKwAAAAAAAwYzAAAAAAAEBkMAAAAAAAUGYwAAAAAACAYDAQAAIAAABAQAAAAwAAAEBAAAABAAAAQFAAAAIAAABQcAAAAgAAAFCAAAACAAAAUKAAAAIAAABQsAAAAAAAAGDgAAAAAAAAYRAAAAAAAABhQAAAAAAAAGFwAAAAAAAAYaAAAAAAAABh0AAAAAAAAGIAAAAAAAEAYDAAEAAAAPBgOAAAAAAA4GA0AAAAAADQYDIAAAAAAMBgMQAAAAAAsGAwgAAAAACgYDBABBpB0L2QEBAAAAAwAAAAcAAAAPAAAAHwAAAD8AAAB/AAAA/wAAAP8BAAD/AwAA/wcAAP8PAAD/HwAA/z8AAP9/AAD//wAA//8BAP//AwD//wcA//8PAP//HwD//z8A//9/AP///wD///8B////A////wf///8P////H////z////9/AAAAAAEAAAACAAAABAAAAAAAAAACAAAABAAAAAgAAAAAAAAAAQAAAAIAAAABAAAABAAAAAQAAAAEAAAABAAAAAgAAAAIAAAACAAAAAcAAAAIAAAACQAAAAoAAAALAEGgIAsDwBBQ",bf=new WeakMap,Bf=0,If,ua=class xi extends t1{constructor(t){super(t),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new S5,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return this.workerConfig={astcSupported:await t.hasFeatureAsync("texture-compression-astc"),etc1Supported:await t.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await t.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await t.hasFeatureAsync("texture-compression-bc"),bptcSupported:await t.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await t.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-bc"),bptcSupported:t.hasFeature("texture-compression-bptc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let t=new Ki(this.manager);t.setPath(this.transcoderPath),t.setWithCredentials(this.withCredentials);let n=t.loadAsync("basis_transcoder.js"),o=new Ki(this.manager);o.setPath(this.transcoderPath),o.setResponseType("arraybuffer"),o.setWithCredentials(this.withCredentials);let r=o.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([n,r]).then(([a,i])=>{let l=xi.BasisWorker.toString(),m=["/* constants */","let _EngineFormat = "+JSON.stringify(xi.EngineFormat),"let _TranscoderFormat = "+JSON.stringify(xi.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(xi.BasisFormat),"/* basis_transcoder.js */",a,"/* worker */",l.substring(l.indexOf("{")+1,l.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([m])),this.transcoderBinary=i,this.workerPool.setWorkerCreator(()=>{let u=new Worker(this.workerSourceURL),A=this.transcoderBinary.slice(0);return u.postMessage({type:"init",config:this.workerConfig,transcoderBinary:A},[A]),u})}),Bf>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Bf++}return this.transcoderPending}load(t,n,o,r){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let a=new Ki(this.manager);a.setResponseType("arraybuffer"),a.setWithCredentials(this.withCredentials),a.load(t,i=>{if(bf.has(i))return bf.get(i).promise.then(n).catch(r);this._createTexture(i).then(l=>n?n(l):null).catch(r)},o,r)}_createTextureFrom(t,n){let{faces:o,width:r,height:a,format:i,type:l,error:m,dfdFlags:u}=t;if(l==="error")return Promise.reject(m);let A;if(n.faceCount===6)A=new ZA(o,i,xo);else{let c=o[0].mipmaps;A=n.layerCount>1?new $A(c,r,a,n.layerCount,i,xo):new j0(c,r,a,i,xo)}return A.minFilter=o[0].mipmaps.length===1?$t:Pi,A.magFilter=$t,A.generateMipmaps=!1,A.needsUpdate=!0,A.colorSpace=_p(n),A.premultiplyAlpha=!!(u&Q5),A}async _createTexture(t,n={}){let o=_5(new Uint8Array(t));if(o.vkFormat!==D5)return H5(o);let r=n,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:r},[t])).then(i=>this._createTextureFrom(i.data,o));return bf.set(t,{promise:a}),a}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Bf--,this}};ua.BasisFormat={ETC1S:0,UASTC_4x4:1};ua.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16};ua.EngineFormat={RGBAFormat:Ho,RGBA_ASTC_4x4_Format:zA,RGBA_BPTC_Format:_A,RGBA_ETC2_EAC_Format:DA,RGBA_PVRTC_4BPPV1_Format:RA,RGBA_S3TC_DXT5_Format:MA,RGB_ETC1_Format:kA,RGB_ETC2_Format:TA,RGB_PVRTC_4BPPV1_Format:QA,RGBA_S3TC_DXT1_Format:SA};ua.BasisWorker=function(){let e,t,n,o=_EngineFormat,r=_TranscoderFormat,a=_BasisFormat;self.addEventListener("message",function(d){let g=d.data;switch(g.type){case"init":e=g.config,i(g.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:p,buffers:I,width:w,height:x,hasAlpha:b,format:E,dfdFlags:v}=l(g.buffer);self.postMessage({type:"transcode",id:g.id,faces:p,width:w,height:x,hasAlpha:b,format:E,dfdFlags:v},I)}catch(p){console.error(p),self.postMessage({type:"error",id:g.id,error:p.message})}});break}});function i(d){t=new Promise(g=>{n={wasmBinary:d,onRuntimeInitialized:g},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function l(d){let g=new n.KTX2File(new Uint8Array(d));function p(){g.close(),g.delete()}if(!g.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let I=g.isUASTC()?a.UASTC_4x4:a.ETC1S,w=g.getWidth(),x=g.getHeight(),b=g.getLayers()||1,E=g.getLevels(),v=g.getFaces(),f=g.getHasAlpha(),y=g.getDFDFlags(),{transcoderFormat:B,engineFormat:C}=c(I,w,x,f);if(!w||!x||!E)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!g.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");let S=[],Q=[];for(let k=0;k<v;k++){let z=[];for(let R=0;R<E;R++){let T=[],D,M;for(let L=0;L<b;L++){let _=g.getImageLevelInfo(R,L,k);k===0&&R===0&&L===0&&(_.origWidth%4!==0||_.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),E>1?(D=_.origWidth,M=_.origHeight):(D=_.width,M=_.height);let H=new Uint8Array(g.getImageTranscodedSizeInBytes(R,L,0,B));if(!g.transcodeImage(H,R,L,k,B,0,-1,-1))throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");T.push(H)}let F=h(T);z.push({data:F,width:D,height:M}),Q.push(F.buffer)}S.push({mipmaps:z,width:w,height:x,format:C})}return p(),{faces:S,buffers:Q,width:w,height:x,hasAlpha:f,format:C,dfdFlags:y}}let m=[{if:"astcSupported",basisFormat:[a.UASTC_4x4],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[o.RGBA_ASTC_4x4_Format,o.RGBA_ASTC_4x4_Format],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[o.RGBA_BPTC_Format,o.RGBA_BPTC_Format],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.BC1,r.BC3],engineFormat:[o.RGBA_S3TC_DXT1_Format,o.RGBA_S3TC_DXT5_Format],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[o.RGB_ETC2_Format,o.RGBA_ETC2_EAC_Format],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.ETC1],engineFormat:[o.RGB_ETC1_Format],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[o.RGB_PVRTC_4BPPV1_Format,o.RGBA_PVRTC_4BPPV1_Format],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0}],u=m.sort(function(d,g){return d.priorityETC1S-g.priorityETC1S}),A=m.sort(function(d,g){return d.priorityUASTC-g.priorityUASTC});function c(d,g,p,I){let w,x,b=d===a.ETC1S?u:A;for(let E=0;E<b.length;E++){let v=b[E];if(e[v.if]&&v.basisFormat.includes(d)&&!(I&&v.transcoderFormat.length<2)&&!(v.needsPowerOfTwo&&!(s(g)&&s(p))))return w=v.transcoderFormat[I?1:0],x=v.engineFormat[I?1:0],{transcoderFormat:w,engineFormat:x}}return console.warn("THREE.KTX2Loader: No suitable compressed texture format found. Decoding to RGBA32."),w=r.RGBA32,x=o.RGBAFormat,{transcoderFormat:w,engineFormat:x}}function s(d){return d<=2?!0:(d&d-1)===0&&d!==0}function h(d){if(d.length===1)return d[0];let g=0;for(let w=0;w<d.length;w++){let x=d[w];g+=x.byteLength}let p=new Uint8Array(g),I=0;for(let w=0;w<d.length;w++){let x=d[w];p.set(x,I),I+=x.byteLength}return p}};var F5=new Set([Ho,Mn,Sa]),Cf={[Tp]:Ho,[Qp]:Ho,[Ip]:Ho,[Cp]:Ho,[kp]:Mn,[Mp]:Mn,[bp]:Mn,[Bp]:Mn,[Rp]:Sa,[Sp]:Sa,[Ep]:Sa,[wp]:Sa,[zp]:V0,[Dp]:V0},Sf={[Tp]:Vr,[Qp]:Fo,[Ip]:xo,[Cp]:xo,[kp]:Vr,[Mp]:Fo,[bp]:xo,[Bp]:xo,[Rp]:Vr,[Sp]:Fo,[Ep]:xo,[wp]:xo,[zp]:xo,[Dp]:xo};async function H5(e){let{vkFormat:t}=e;if(Cf[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let n;e.supercompressionScheme===gp&&(If||(If=new Promise(async a=>{let i=new L5;await i.init(),a(i)})),n=await If);let o=[];for(let a=0;a<e.levels.length;a++){let i=Math.max(1,e.pixelWidth>>a),l=Math.max(1,e.pixelHeight>>a),m=e.pixelDepth?Math.max(1,e.pixelDepth>>a):0,u=e.levels[a],A;if(e.supercompressionScheme===M5)A=u.levelData;else if(e.supercompressionScheme===gp)A=n.decode(u.levelData,u.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let c;Sf[t]===Vr?c=new Float32Array(A.buffer,A.byteOffset,A.byteLength/Float32Array.BYTES_PER_ELEMENT):Sf[t]===Fo?c=new Uint16Array(A.buffer,A.byteOffset,A.byteLength/Uint16Array.BYTES_PER_ELEMENT):c=A,o.push({data:c,width:i,height:l,depth:m})}let r;if(F5.has(Cf[t]))r=e.pixelDepth===0?new Xo(o[0].data,e.pixelWidth,e.pixelHeight):new PA(o[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");r=new j0(o,e.pixelWidth,e.pixelHeight)}return r.mipmaps=o,r.type=Sf[t],r.format=Cf[t],r.colorSpace=_p(e),r.needsUpdate=!0,Promise.resolve(r)}function _p(e){let t=e.dataFormatDescriptor[0];return t.colorPrimaries===k5?t.transferFunction===vp?yo:LA:t.colorPrimaries===T5?t.transferFunction===vp?FA:HA:t.colorPrimaries===R5?K0:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),K0)}var Lr=e=>+(e/1048576).toFixed(1),h0="isola-visit";function Lp(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function N5(e){let t=new Set,n=0,o={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let a=r.geometry,i=0;for(let m of Object.values(a.attributes)){let u=m.isInterleavedBufferAttribute?m.data:m;t.has(u)||(t.add(u),i+=(m.isInterleavedBufferAttribute?u.stride*u.count:m.count*m.itemSize)*Lp(m))}a.index&&!t.has(a.index)&&(t.add(a.index),i+=a.index.count*Lp(a.index)),n+=i;let l=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";o[l]=(o[l]||0)+i}),{bytes:n,by:o}}function P5(e,t=[]){let n=new Set,o=0,r=[],a=i=>{if(!i||!i.isTexture||i.isRenderTargetTexture||n.has(i)||!i.image)return;n.add(i);let l=i.image,m=l.width||0,u=l.height||0;if(!m||!u)return;let A=m*u*(i.isCompressedTexture?1:4)*(i.generateMipmaps||i.isCompressedTexture&&i.mipmaps&&i.mipmaps.length>1?4/3:1);o+=A,r.push({name:i.name||(l.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:m,h:u,mb:Lr(A)})};e.traverse(i=>{let l=i.material?[].concat(i.material):[];for(let m of l){for(let u of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])a(m[u]);if(m.uniforms)for(let u of Object.values(m.uniforms))a(u&&u.value)}});for(let i of t)a(i);return r.sort((i,l)=>l.mb-i.mb),{bytes:o,list:r}}function Fp(e){let{renderer:t,scene:n}=e,o=[],r=!1,a=null;try{let A=localStorage.getItem(h0);(A==="loading"||A==="ready")&&(a="died while "+A),localStorage.setItem(h0,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(h0,"left")}catch{}});let i=null,l=-1e9,m=(A=!0)=>{let c=performance.now();(A||!i||c-l>1e4)&&(i={geo:N5(n),tex:P5(n,e.extraTextures||[])},l=c);let{geo:s,tex:h}=i,d=(e.targets?e.targets():[]).map(v=>({...v,mb:Lr(v.w*v.h*v.bpp)})),g=+d.reduce((v,f)=>v+f.mb,0).toFixed(1),p=o.slice().sort((v,f)=>v-f),I=p.length?{median:+p[p.length>>1].toFixed(1),p90:+p[Math.floor(p.length*.9)].toFixed(1),n:p.length}:null,w=performance.memory?Lr(performance.memory.usedJSHeapSize):null,x=e.load?e.load():{},b=v=>x[v]===void 0?null:Math.round(x[v]-x.t0),E=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[E.width,E.height],css:[innerWidth,innerHeight],geometryMB:Lr(s.bytes),geometryBy:Object.fromEntries(Object.entries(s.by).sort((v,f)=>f[1]-v[1]).slice(0,12).map(([v,f])=>[v,Lr(f)])),texturesMB:Lr(h.bytes),textures:h.list.slice(0,12),targetsMB:g,targets:d,totalMB:+(Lr(s.bytes)+Lr(h.bytes)+g+(w||0)).toFixed(0),heapMB:w,frame:I,programs:(t.info.programs||[]).length,load:{fetched:b("fetched"),parsed:b("parsed"),meadow:b("meadow"),visited:b("visited"),ready:b("ready"),meadowFetched:b("meadowFetched"),meadowReady:b("meadowReady")},ready:r,lastVisit:a}};window.STATS=()=>m(!0);let u=null;if(e.overlay){u=document.createElement("pre"),u.id="stats",u.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(u);let A=()=>{let c=m(!1),s=c.tier||{};u.textContent=[`${c.build}  ${s.memory?"phone tier":"desktop tier"}${s.touch?" touch":""}  dpr ${c.dpr}  ${c.canvas[0]}x${c.canvas[1]}`,`gpu  geo ${c.geometryMB} + tex ${c.texturesMB} + targets ${c.targetsMB}${c.heapMB!=null?" + heap "+c.heapMB:""} = ${c.totalMB} MB`,`frame ${c.frame?c.frame.median+" ms (p90 "+c.frame.p90+")":"-"}  programs ${c.programs}${s.applied&&s.applied.length?"  ladder "+JSON.stringify(s.applied):""}`,`load  fetch ${c.load.fetched}  parse ${c.load.parsed}  build ${c.load.visited}  ready ${c.load.ready} ms  meadow ${c.load.meadowReady} ms`,c.lastVisit?`last visit: ${c.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(A,1e3),setTimeout(A,100)}return{frame(A){A>0&&A<500&&(o.push(A),o.length>240&&o.shift())},ready(){r=!0;try{localStorage.setItem(h0,"ready")}catch{}},snapshot:m}}function Hp({camera:e,grid:t,eye:n=1.8,pad:o=1.3}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o};function a(h){let g=h.geometry.attributes.position;h.updateWorldMatrix(!0,!1);let p=new X,I=new ft().setFromObject(h),w={N:112,x0:I.min.x,z0:I.min.z,cw:(I.max.x-I.min.x)/112,ch:(I.max.z-I.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let x=0;x<g.count;x++){p.fromBufferAttribute(g,x).applyMatrix4(h.matrixWorld);let b=Math.min(111,Math.max(0,Math.floor((p.x-w.x0)/w.cw))),v=Math.min(111,Math.max(0,Math.floor((p.z-w.z0)/w.ch)))*112+b;p.y>w.h[v]&&(w.h[v]=p.y)}for(let x=0;x<6;x++){let b=w.h.slice();for(let E=0;E<112;E++)for(let v=0;v<112;v++){let f=E*112+v;if(b[f]>-1e8)continue;let y=-1e9;for(let[B,C]of[[1,0],[-1,0],[0,1],[0,-1]]){let S=v+B,Q=E+C;if(S<0||Q<0||S>=112||Q>=112)continue;let k=b[Q*112+S];k>y&&(y=k)}y>-1e8&&(w.h[f]=y)}}for(let x=0;x<12544;x++)w.h[x]<-1e8&&(w.h[x]=0);r.grid=w}function i(h,d){let g=r.grid;if(!g)return 0;let p=(h-g.x0)/g.cw-.5,I=(d-g.z0)/g.ch-.5;if(p<-1||I<-1||p>g.N||I>g.N)return 0;let w=Math.min(g.N-2,Math.max(0,Math.floor(p))),x=Math.min(g.N-2,Math.max(0,Math.floor(I))),b=Math.min(1,Math.max(0,p-w)),E=Math.min(1,Math.max(0,I-x)),v=g.h,f=g.N,y=v[x*f+w]*(1-b)+v[x*f+w+1]*b,B=v[(x+1)*f+w]*(1-b)+v[(x+1)*f+w+1]*b;return y*(1-E)+B*E}let l=new X,m=new X;function u(h,d,g){h.updateWorldMatrix(!0,!1),h.geometry.computeBoundingBox();let p=new X;h.matrixWorld.decompose(new X,new Zt,p);let I=h.geometry.boundingBox.clone();I.min.x-=d/p.x,I.max.x+=d/p.x,I.min.y-=d/p.y,I.max.y+=d/p.y,I.min.z-=d/p.z,I.max.z+=d/p.z,r.boxes.push({mat:h.matrixWorld.clone(),inv:h.matrixWorld.clone().invert(),bb:I,tag:g})}function A(h,d){h.updateWorldMatrix(!0,!1);let g=h.geometry.attributes.position,p=new X,I=[],w=0,x=0,b=-1e9;for(let k=0;k<g.count;k+=Math.max(1,Math.floor(g.count/2e3)))p.fromBufferAttribute(g,k).applyMatrix4(h.matrixWorld),I.push([p.x,p.z]),w+=p.x,x+=p.z,b=Math.max(b,p.y);w/=I.length,x/=I.length;let E=0,v=0,f=0;for(let[k,z]of I)E+=(k-w)**2,v+=(k-w)*(z-x),f+=(z-x)**2;let y=.5*Math.atan2(2*v,E-f),B=Math.cos(y),C=Math.sin(y),S=1e9,Q=-1e9;for(let[k,z]of I){let R=(k-w)*B+(z-x)*C;S=Math.min(S,R),Q=Math.max(Q,R)}r.lines.push({ax:w+B*S,az:x+C*S,bx:w+B*Q,bz:x+C*Q,r:d,top:b+d})}function c(h,d){let g=h.dot(d);g<0&&h.addScaledVector(d,-g)}function s(h){let d=e.position;for(let I of r.boxes){if(l.copy(d).applyMatrix4(I.inv),!I.bb.containsPoint(l))continue;let w=[l.x-I.bb.min.x,I.bb.max.x-l.x,1/0,I.bb.max.y-l.y,l.z-I.bb.min.z,I.bb.max.z-l.z],x=0;for(let b=1;b<6;b++)w[b]<w[x]&&(x=b);x===0?l.x=I.bb.min.x:x===1?l.x=I.bb.max.x:x===3?l.y=I.bb.max.y:x===4?l.z=I.bb.min.z:l.z=I.bb.max.z,d.copy(l.applyMatrix4(I.mat)),h&&(m.set(x===0?-1:x===1?1:0,x===3?1:0,x===4?-1:x===5?1:0).transformDirection(I.mat),c(h,m))}for(let I of r.lines){if(d.y>I.top)continue;let w=I.bx-I.ax,x=I.bz-I.az,b=w*w+x*x||1,E=Math.min(1,Math.max(0,((d.x-I.ax)*w+(d.z-I.az)*x)/b)),v=d.x-(I.ax+E*w),f=d.z-(I.az+E*x),y=Math.hypot(v,f);if(y<I.r){let B=I.r/Math.max(y,1e-4);d.x=I.ax+E*w+v*B,d.z=I.az+E*x+f*B,h&&y>1e-4&&c(h,m.set(v/y,0,f/y))}}let g=r.trunk;if(g&&d.y<g.top){let I=d.x-g.x,w=d.z-g.z,x=Math.hypot(I,w);if(x<g.r){let b=g.r/Math.max(x,1e-4);d.x=g.x+I*b,d.z=g.z+w*b,h&&x>1e-4&&c(h,m.set(I/x,0,w/x))}}let p=Math.max(1.2,i(d.x,d.z)+r.eye);d.y<p&&(d.y=p,h&&h.y<0&&(h.y=0))}return{COLLIDE:r,groundY:i,registerBox:u,registerLine:A,buildGroundGrid:a,collideCamera:s}}function Np({camera:e,controls:t,canvas:n,hud:o,stickEl:r,turnEl:a,collideCamera:i,fov0:l,touchFirst:m,onHeroKey:u,groundY:A=null,locked:c=()=>!1}){let s=o,h=0,d={on:!0,vel:new X,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:l};function g(){let M=new X;e.getWorldDirection(M),d.pitch=Math.asin(Qt.clamp(M.y,-1,1)),d.yaw=Math.atan2(-M.x,-M.z),d.roll=0,d.vel.set(0,0,0),d.lookX=d.lookY=0}let p={f:0,r:0},I=!1;function w(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),I=!0,s.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let x=M=>{M.pointerId===d.dragId&&(d.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",M=>{if(!(c()||!d.on||M.button>1)&&(M.pointerType==="touch"&&w(),!d.drag)){d.drag=!0,d.dragId=M.pointerId,d.lastX=M.clientX,d.lastY=M.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(M.pointerId)}catch{}}}),addEventListener("pointermove",M=>{if(c()||!d.on||!d.drag||M.pointerId!==d.dragId)return;let F=M.pointerType==="touch"?.003:.0016,L=_=>Math.max(-150,Math.min(150,_));d.lookX-=L(M.clientX-d.lastX)*F,d.lookY-=L(M.clientY-d.lastY)*F,d.lastX=M.clientX,d.lastY=M.clientY}),addEventListener("pointerup",x),addEventListener("pointercancel",x),n.addEventListener("lostpointercapture",x),n.addEventListener("contextmenu",M=>{M.preventDefault(),d.drag&&x({pointerId:d.dragId})});let b=r.querySelector(".knob"),E={id:-1,cx:0,cy:0,R:40};function v(M){let F=M.clientX-E.cx,L=M.clientY-E.cy,_=Math.hypot(F,L),H=Math.min(_/E.R,1),P=_>0?F/_:0,N=_>0?L/_:0,G=H<.12?0:(H-.12)/.88;p.r=P*G,p.f=-N*G,b.style.transform=`translate(${(P*H*E.R).toFixed(1)}px, ${(N*H*E.R).toFixed(1)}px)`}function f(M){M&&M.pointerId!==E.id||(E.id=-1,p.f=p.r=0,r.classList.remove("live"),b.style.transform="")}r.addEventListener("pointerdown",M=>{if(c()||E.id>=0)return;w();let F=r.getBoundingClientRect();E.cx=F.left+F.width/2,E.cy=F.top+F.height/2,E.id=M.pointerId,r.classList.add("live");try{r.setPointerCapture(M.pointerId)}catch{}v(M),M.preventDefault()}),r.addEventListener("pointermove",M=>{M.pointerId===E.id&&v(M)}),r.addEventListener("pointerup",f),r.addEventListener("pointercancel",f),r.addEventListener("lostpointercapture",f),m&&w();function y(M){if(c())return;let L=M>0&&Math.abs(d.lookX)+Math.abs(d.lookY)<1e-7&&!D()?1:1-Math.exp(-M*14),_=d.lookX*L,H=d.lookY*L;d.lookX-=_,d.lookY-=H,d.yaw+=_,d.pitch=Qt.clamp(d.pitch+H,-1.25,1.25);let P=d.yaw,N=d.pitch,G=Math.cos(N),O=d.ground&&d.ground.update(e.position,M),V=!!(O&&O.walk),J=V?k.set(-Math.sin(P),0,-Math.cos(P)):k.set(-Math.sin(P)*G,Math.sin(N),-Math.cos(P)*G),U=z.set(Math.cos(P),0,-Math.sin(P)),W=R.set(0,0,0);S.w&&W.add(J),S.s&&W.sub(J),S.d&&W.add(U),S.a&&W.sub(U),(p.f||p.r)&&W.addScaledVector(J,p.f).addScaledVector(U,p.r);let q=W.lengthSq()>0,ee=A?A(e.position.x,e.position.z):0,oe=ee>.15?1-Math.min(1,Math.max(0,(e.position.y-ee-6)/14)):0,ae=O?O.speed:18,te=ae+(Math.min(ae,9)-ae)*oe;if(q){let Z=W.length();W.multiplyScalar(te*Math.min(Z,1)/Z)}let $=q?4:6;if(q&&(h+=M,h>=.65&&s.classList.add("used")),d.vel.lerp(W,1-Math.exp(-M*$)),!q&&d.vel.lengthSq()<1e-4&&d.vel.set(0,0,0),e.position.addScaledVector(d.vel,M),V)d.ground.constrain(e.position,d.vel,M);else{e.position.y<1.2&&(e.position.y=1.2,d.vel.y<0&&(d.vel.y=0));let Z=e.position.x-14.5,ie=e.position.z,Ae=Math.hypot(Z,ie);Ae>300&&(e.position.x=14.5+Z*300/Ae,e.position.z=ie*300/Ae)}d.roll=0,e.rotation.set(N,P,0,"YXZ"),V||i(d.vel),t.target.copy(e.position).addScaledVector(J,60)}let B=new Set(["w","a","s","d"]);function C(M){return M instanceof Element&&!!M.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",M=>{if(c()||M.repeat||M.isComposing||M.metaKey||M.ctrlKey||M.altKey||C(M.target))return;let F=M.key.toLowerCase();if(F==="h"){d.ground?.guiding||u();return}B.has(F)&&(S[F]=!0,s.querySelector(`[data-key="${F}"]`).classList.add("held"),M.preventDefault())}),addEventListener("keyup",M=>{let F=M.key.toLowerCase();B.has(F)&&(S[F]=!1,s.querySelector(`[data-key="${F}"]`).classList.remove("held"))});let S={w:!1,a:!1,s:!1,d:!1};function Q(){for(let M in S)S[M]=!1;s.querySelectorAll(".held").forEach(M=>M.classList.remove("held")),d.drag=!1,document.body.classList.remove("dragging"),d.lookX=d.lookY=0,d.vel.set(0,0,0),f()}addEventListener("blur",Q),addEventListener("focusin",M=>{C(M.target)&&Q()}),addEventListener("visibilitychange",()=>{document.hidden&&Q()});let k=new X,z=new X,R=new X;function T(M){if(c()||!(S.w||S.a||S.s||S.d)||(e.getWorldDirection(k),k.y=0,k.lengthSq()<1e-6))return;k.normalize(),z.set(-k.z,0,k.x);let F=Math.max(t.getDistance(),8)*.2*M;R.set(0,0,0),S.w&&R.addScaledVector(k,F),S.s&&R.addScaledVector(k,-F),S.d&&R.addScaledVector(z,F),S.a&&R.addScaledVector(z,-F),e.position.add(R),t.target.add(R);let L=t.target.x-14.5,_=t.target.z,H=Math.hypot(L,_);if(H>260){let P=260/H,N=new X(L*(P-1),0,_*(P-1));t.target.add(N),e.position.add(N)}}function D(){return S.w||S.a||S.s||S.d||!!(p.f||p.r)||d.drag||d.vel.lengthSq()>1e-4||Math.abs(d.lookX)+Math.abs(d.lookY)>1e-4}return{FLY:d,MOVE:p,KEYS:S,syncFromCamera:g,fly:y,walk:T,releaseMovement:Q,enableTouch:w,active:D,get touchActive(){return I}}}function Pp({renderer:e,q:t,touchFirst:n,dev:o,knobs:r,mirrorTarget:a,onDprChange:i,light:l=!1,hooks:m={}}){let u=n||t.get("tier")==="phone"||l;u&&(r.shadow=2048),o&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let A=R=>Math.min(R,l?1:u?1.5:2),c=A(devicePixelRatio),s=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||c,c)):c,h=s(),d=u?2e6:42e5,g=R=>{let T=innerWidth*innerHeight*R*R;return T>d?R*Math.sqrt(d/T):R},p={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:u?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},I=1/0;function w(){e.setDrawingBufferSize(innerWidth,innerHeight,g(h)),i()}function x(R){h=R,w()}let b,E=!1;function v(){clearTimeout(b),E=!1,b=setTimeout(()=>{E=innerWidth>0&&innerHeight>0},100)}function f(){return E?(E=!1,w(),!0):!1}function y(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{c=A(devicePixelRatio),h=Math.min(s(),I),v(),y()},{once:!0})}y();function B(R){let T=[];if(R.dpr!==void 0){if(R.dpr>=h)return null;let D=I;I=R.dpr,x(Math.min(h,I)),T.push(()=>{I=D,x(Math.min(s(),I))})}if(R.mirror){let D=a();if(!D)return null;let M=D.width;D.setSize(R.mirror,R.mirror),T.push(()=>D.setSize(M,M))}if(R.shadow){let D=r.shadow;r.shadow=Math.min(r.shadow||4096,R.shadow),T.push(()=>{r.shadow=D})}if(R.mirrorHalf){let D=r.mirrorHalf;r.mirrorHalf=!0,T.push(()=>{r.mirrorHalf=D})}if(R.shadowHold){let D=r.shadowHold;r.shadowHold=!0,T.push(()=>{r.shadowHold=D})}if(R.kuwHalf&&m.kuwHalf){let D=m.kuwHalf(!0);T.push(()=>m.kuwHalf(D))}if(R.samples!==void 0&&m.samples){let D=m.samples(R.samples);T.push(()=>m.samples(D))}if(R.bladeNear!==void 0&&m.bladeNear){let D=m.bladeNear(R.bladeNear);T.push(()=>m.bladeNear(D))}return p.applied.push(R),console.info("tier: "+JSON.stringify(R)+" (late frames)"),()=>{for(let D of T)D();p.applied.splice(p.applied.lastIndexOf(R),1),console.info("tier: back from "+JSON.stringify(R))}}let C=2e3,S=1e4;function Q(R){return R.sort((T,D)=>T-D),R[Math.floor(R.length*.1)]}if(p.on&&typeof requestAnimationFrame=="function"){let R=[],T=0,D=performance.now(),M=F=>{let L=F-D;D=F,L>0&&L<200&&(R.push(L),T+=L),T>=C&&R.length>=30&&(p.period=Math.min(p.period,Q(R)),R.length=0,T=0),!p.readyAt&&performance.now()-p.t0<6e4&&requestAnimationFrame(M)};requestAnimationFrame(F=>{D=F,requestAnimationFrame(M)})}function k(R,T,D=20){if(R>=200||(p.dts.push(R),p.span+=R,p.span<C||p.dts.length<30))return;let M=p.dts;p.dts=[],p.span=0,p.period=Math.min(p.period,Q(M));let F=Math.max(1.5*p.period,D),L=0;for(let H of M)H>F&&L++;if(p.late=L/M.length,p.late>.2){if(p.calm=0,T-p.lastDown<4e3&&p.lastStepUp<p.lastDown)return;for(;p.step<p.ladder.length;){let H=p.step++,P=B(p.ladder[H]);if(P){p.undo.push({i:H,undo:P}),p.lastDown=T;break}}return}p.calm=p.late<.02?p.calm+C:0;let _=p.undo[p.undo.length-1];p.calm<S||!_||(p.ups[_.i]||0)>=2||(p.undo.pop(),_.undo(),p.step=_.i,p.ups[_.i]=(p.ups[_.i]||0)+1,p.calm=0,p.lastStepUp=T)}return{memory:u,light:l,TIER:p,get dpr(){return h},fitDpr:g,applyDpr:x,tierApply:B,tierStep:k,wholeLadder:()=>{for(let R of p.ladder)B(R);p.step=p.ladder.length},requestResize:v,resizeForFrame:f,get resizePending(){return E}}}function Qf(e,t){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,n)}function Gp(e){let n=new Uint8Array(131072),o=30263;function r(c,s){let h=new Float32Array(c*s);for(let d=0;d<h.length;d++)o=Math.imul(o,1664525)+1013904223>>>0,h[d]=o/4294967296-.5;return(d,g)=>{let p=d*c/256,I=g*s/256,w=Math.floor(p),x=Math.floor(I),b=p-w,E=I-x,v=f=>h[f*c+w]*(1-b)+h[f*c+(w+1)%c]*b;return v(x)*(1-E)+v((x+1)%s)*E}}let a=r(256,256),i=r(108,132),l=r(36,95),m=r(21,18),u=c=>Math.min(255,Math.max(0,Math.round(127.5+255*c)));for(let c=0;c<256;c++)for(let s=0;s<256;s++){let h=2*(c*256+s),d=l(s,c);n[h]=u(.54*a(s,c)+.67*i(s,c)+.38*d),n[h+1]=u(1.08*m(s,c)+.46*d)}let A=new e.DataTexture(n,256,256,e.RGFormat);return A.wrapS=A.wrapT=e.RepeatWrapping,A.minFilter=A.magFilter=e.LinearFilter,A.needsUpdate=!0,A}function Wp({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new br(2,2,{minFilter:$t,magFilter:$t,colorSpace:yo,samples:t});o.depthTexture=new Ui(2,2),o.depthTexture.type=CA;let r=new ka,a=new UA(-1,1,1,-1,0,1),i=new gt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:Gp(We)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uRes:{value:new Ce(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new ye(new No(2,2),i));let l=n,m,u;function A(){let y=l?$t:Vn,B={type:Fo,minFilter:y,magFilter:y,depthBuffer:!1,generateMipmaps:!1};m?.dispose(),u?.dispose(),m=new br(2,2,{...B,minFilter:Vn,magFilter:Vn}),u=new br(2,2,B)}A();let c=new gt({glslVersion:Y0,uniforms:{tA:{value:null},uStep:{value:new Ce}},vertexShader:`varying vec2 vUv;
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
      }`}),s=new gt({glslVersion:Y0,uniforms:{tA:{value:null},uStep:{value:new Ce}},vertexShader:c.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),h=new ka,d=new ka;h.add(new ye(new No(2,2),c)),d.add(new ye(new No(2,2),s));let g=(()=>{let y=e.getContext();return!!(y.getExtension("EXT_color_buffer_float")||y.getExtension("EXT_color_buffer_half_float"))})();g||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function p(){let y=e.getPixelRatio(),B=Math.floor(innerWidth*y),C=Math.floor(innerHeight*y);o.setSize(B,C);let S=l?.5:1;m.setSize(Math.ceil(B*S),Math.ceil(C*S)),u.setSize(m.width,m.height),i.uniforms.tDepth.value=o.depthTexture,i.uniforms.uRes.value.set(B,C)}p();function I(y,B,C){i.uniforms.uNear.value=B.near,i.uniforms.uFar.value=B.far,e.setRenderTarget(o),e.render(y,B);let S=g&&!C.kuwLoop&&i.uniforms.uRadius.value===4&&i.uniforms.uMix.value>.001;if(S){let z=c.uniforms;z.tA.value=o.texture,z.uStep.value.set(1/o.width,0),e.setRenderTarget(m),e.render(h,a),s.uniforms.tA.value=m.texture,s.uniforms.uStep.value.set(0,1/m.height),e.setRenderTarget(u),e.render(d,a),i.uniforms.tBox.value=u.texture}let Q=i.defines,k=i.uniforms.uCel.value>.001?1:0;(Q.FAST!==+S||Q.CEL!==k)&&(Q.FAST=+S,Q.CEL=k,i.needsUpdate=!0),e.setRenderTarget(null),e.render(r,a)}async function w(y,B,C=null,S=[]){let Q=e.getRenderTarget(),k=y.fog;try{e.setRenderTarget(o);let z=C?e.compileAsync(x(C),B,y):e.compileAsync(y,B),R=null;try{y.fog=null,R=S.length&&e.compileAsync(x(S),B,y)}finally{y.fog=k}let T=g&&Promise.all([h,d].map(M=>e.compileAsync(M,a)));e.setRenderTarget(null),i.defines.FAST=+g;let D=e.compileAsync(r,a);await Promise.all([z,R,T,D])}finally{e.setRenderTarget(Q)}}let x=y=>({traverse:B=>y.forEach(B),traverseVisible(){}});function b(y,B,C){let S=e.getRenderTarget();try{e.setRenderTarget(o),e.compile(x([y]),C,B)}finally{e.setRenderTarget(S)}}function E(y){o.samples!==y&&(o.samples=y,o.dispose())}function v(y){l!==!!y&&(l=!!y,A(),p())}return{material:i,resize:p,render:I,prepare:w,prepareOne:b,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:m.width,h:m.height,bpp:16}],setSamples:E,setKuwaharaHalf:v,get kuwaharaHalf(){return l},get samples(){return o.samples},get target(){return o}}}function m0(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function Op(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),r=Math.max(n.y-t.z,0,t.z-n.y-n.w),a=Math.hypot(o,r);return a<=8?1:1-m0(8,32,a)*(1-m0(.06,.16,(t.y-.02)/a))}function Up(e,t,n,o){let r=e?.tex?.image,a=e?.uniforms?.uGroundBox?.value;if(!r?.data||!a||t.y>10||t.y<.5)return n;let{width:i,height:l,data:m}=r,u=(t.x-a.x)*i/a.z-1,A=(t.z-a.y)*l/a.w-1;if(!(u>=-.5&&A>=-.5&&u<i-1&&A<l-1))return n;let c=Math.max(0,u),s=Math.max(0,A),h=Math.floor(c),d=Math.floor(s),g=c-h,p=s-d,I=4*(h+d*i)+3,w=I+4*i,x=m[I]+(m[I+4]-m[I])*g,b=m[w]+(m[w+4]-m[w])*g,E=8-(x+(b-x)*p)*(16/255),v=m0(2.9,6.3,E)*(1-m0(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*v}var yi=class e extends ye{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Wi;let o=this,r=n.color!==void 0?new st(n.color):new st(8355711),a=n.textureWidth||512,i=n.textureHeight||512,l=n.clipBias||0,m=n.shader||e.ReflectorShader,u=n.multisample!==void 0?n.multisample:4,A=new Oi,c=new X,s=new X,h=new X,d=new je,g=new X(0,0,-1),p=new bt,I=new X,w=new X,x=new bt,b=new je,E=new je,v=this.camera,f=new br(a,i,{samples:u,type:Fo}),y=new je;this.projectionInverse=y,n.soft&&(f.texture.generateMipmaps=!0,f.texture.minFilter=Pi,f.depthTexture=new Ui(a,i));let B=new gt({name:m.name!==void 0?m.name:"unspecified",uniforms:OA.clone(m.uniforms),fragmentShader:m.fragmentShader,vertexShader:m.vertexShader});B.uniforms.tDiffuse.value=f.texture,B.uniforms.color.value=r,B.uniforms.textureMatrix.value=b,this.material=B,this.onBeforeRender=function(C,S,Q){if(o.holdAll&&!o.holdDirection||(s.setFromMatrixPosition(o.matrixWorld),h.setFromMatrixPosition(Q.matrixWorld),d.extractRotation(o.matrixWorld),c.set(0,0,1),c.applyMatrix4(d),I.subVectors(s,h),I.dot(c)>0))return;if(I.reflect(c).negate(),I.add(s),d.extractRotation(Q.matrixWorld),g.set(0,0,-1),g.applyMatrix4(d),g.add(h),w.subVectors(s,g),w.reflect(c).negate(),w.add(s),v.position.copy(I),o.holdAll){v.updateMatrixWorld(),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(E),b.multiply(v.matrixWorldInverse),b.multiply(o.matrixWorld);return}if(v.up.set(0,1,0),v.up.applyMatrix4(d),v.up.reflect(c),v.lookAt(w),v.far=Q.far,v.updateMatrixWorld(),v.projectionMatrix.copy(Q.projectionMatrix),v.projectionMatrix.elements[8]*=-1,o.margin>1){let M=v.projectionMatrix.elements,F=o.margin;M[0]/=F,M[5]/=F,M[8]/=F,M[9]/=F}{let M=v.projectionMatrix.elements,F=M[14]/(M[10]-1),L=6e4;M[10]=-(L+F)/(L-F),M[14]=-2*L*F/(L-F)}E.copy(v.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(v.projectionMatrix),b.multiply(v.matrixWorldInverse),b.multiply(o.matrixWorld),A.setFromNormalAndCoplanarPoint(c,s),A.applyMatrix4(v.matrixWorldInverse),p.set(A.normal.x,A.normal.y,A.normal.z,A.constant);let k=v.projectionMatrix;if(x.x=(Math.sign(p.x)+k.elements[8])/k.elements[0],x.y=(Math.sign(p.y)+k.elements[9])/k.elements[5],x.z=-1,x.w=(1+k.elements[10])/k.elements[14],p.multiplyScalar(2/p.dot(x)),k.elements[2]=p.x,k.elements[6]=p.y,k.elements[10]=p.z+1-l,k.elements[14]=p.w,o.holdTexture)return;y.copy(k).invert(),o.visible=!1;let z=C.getRenderTarget(),R=C.xr.enabled,T=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(f),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(S,v),C.xr.enabled=R,C.shadowMap.autoUpdate=T,C.setRenderTarget(z);let D=Q.viewport;D!==void 0&&C.state.viewport(D),o.visible=!0},this.getRenderTarget=function(){return f},this.dispose=function(){f.dispose(),o.material.dispose()}}};yi.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function qp(e){let t=null,n=!1,o=!1,r=!1,a=0,i=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(l){return l||(o=r=!1,a=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(l){t||l<a||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(i,t),a=l+(r?75:240)))},end(){n&&(e.endQuery(i),n=!1)}}}function Vp(e,t,n,o,r=!1){return e&&n>=0&&n<(t?330:r?125:o?63:32)}function Kp({renderer:e,camera:t,scene:n,memoryTier:o,time:r,shadow:a,boatWaterline:i,sun:l,dev:m=[],ground:u=null,mirror:{MIRROR:A,MIRROR_KEEP:c,LOD:s,knobs:h,applyBladeLod:d,skip:g=[],leaf:p=null,holdFrame:I=null,lods:w=null}}){let x=new yi(new Vi(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});x.margin=o?1.12:1;{let T=e.getContext();!T.getExtension("EXT_color_buffer_float")&&!T.getExtension("EXT_color_buffer_half_float")&&(x.getRenderTarget().texture.type=xo)}x.rotation.x=-Math.PI/2,x.position.set(14.5,.02,0);let b=x.material;b.uniforms.uTime=r,Object.assign(b.uniforms,{uShMatrix:a.matrix,uShMap:a.map,uShSize:a.size,uShOn:a.on,uShLite:a.lite}),b.uniforms.uBoatPointCount={value:0},b.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new X)},b.uniforms.uBoatCenter={value:new Ce},i.then(T=>{G5(T).forEach((D,M)=>b.uniforms.uBoatPlanes.value[M].set(...D)),b.uniforms.uBoatCenter.value.set(...T.center),b.uniforms.uBoatPointCount.value=T.polygon.length}).catch(T=>console.error(T));let E=x.getRenderTarget(),v=qp(e.getContext()),f=-1/0;Object.assign(b.uniforms,{tMirrorDepth:{value:E.depthTexture},uMirrorProjInv:{value:x.projectionInverse},uMirrorRad:{value:new Ce(1,1)},uMirrorSize:{value:new Ce(E.width,E.height)},uSoft:{value:new Ce(.008,1)}}),b.uniforms.uSun=l;let y=Array.from({length:6},()=>new bt(0,0,0,0));b.uniforms.uRip={value:y},b.uniforms.uGlitter={value:new bt(.1,1.05,.14,.78)},Object.assign(b.uniforms,{uBoatAxis:yt.axis,uBoatHeave:yt.heave,uBoatRoll:yt.roll,uBoatPitch:yt.pitch}),b.uniforms.uCamF={value:new Ce(0,-1)},b.uniforms.uVfov={value:Qt.degToRad(t.fov)},b.uniforms.uCamPitch={value:0},u&&Object.assign(b.uniforms,u.uniforms,{uBedTile:Rn.bed}),o&&(b.defines=Object.assign(b.defines||{},{CHEAP_WATER:""}));for(let T of m)b.defines=Object.assign(b.defines||{},{["WDEV_"+T.toUpperCase()]:""});x.updateMatrixWorld(!0),b.uniforms.uSeaWorldInverse={value:x.matrixWorld.clone().invert()},b.polygonOffset=!1,u&&(b.blending=EA,b.blendSrcAlpha=bA,b.blendDstAlpha=BA),b.vertexShader=`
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
    ${So}
    ${u?`#define WATER_GROUND
`+sr+l1:""}
    ${cu}
    ${gl}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${ai}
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
    }`;{let T=x.onBeforeRender,D=new uo,M=new je,F=[];x.drawMirror=function(..._){if(h.noMirror)return;let H=h.mirrorHoldMode!=="texture";x.holdAll=C&&H,x.holdDirection=h.mirrorHoldMode==="direction",x.holdTexture=C&&!H;let P=()=>{T.apply(this,_);let V=x.camera.projectionMatrix.elements;b.uniforms.uMirrorRad.value.set(V[0]/2,V[5]/2),b.uniforms.uMirrorSize.value.set(E.width,E.height)};if(C){(!x.holdAll||x.holdDirection)&&P();return}S.copy(t.matrixWorld),Q.copy(t.projectionMatrix),f=performance.now(),w&&w.mirror(),A.value=1;let N=a.lite.value;N&&h.mirrorPlain!==!1&&(a.lite.value=2);let G=c.value;h.mirrorKeep===void 0&&(c.value=Up(u,t.position,G,o));let O=h.mirrorKeep===void 0?Op(u,t.position):0;d(t,c.value,s.value>=.5,h.lodRangeOff,!0,O),p&&p.mirror();for(let V of g)F.push(V.visible),V.visible=!1;try{P()}finally{A.value=0,a.lite.value=N,c.value=G;for(let V=g.length-1;V>=0;V--)g[V].visible=F.pop();p&&p.main(),w&&w.main(),d(t,1,s.value>=.5,h.lodRangeOff)}};let L=n.onAfterShadows;n.onAfterShadows=function(_,H,P){L&&L.apply(this,arguments),!(P!==t||!x.visible)&&(M.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),D.setFromProjectionMatrix(M),(!x.frustumCulled||D.intersectsObject(x))&&x.drawMirror(_,H,P))},x.onBeforeRender=function(_,H,P){P===t&&v.begin(performance.now())},x.onAfterRender=function(_,H,P){P===t&&v.end()}}x.renderOrder=1,n.add(x);let B=new X,C=!1,S=new je,Q=new je,k=()=>h.mirrorHold!==void 0&&h.mirrorHold!==null?!!h.mirrorHold:(h.mirrorHalf!==void 0?h.mirrorHalf:o)&&!h.mirrorEveryFrame&&!!(I?I():(z++&1)===1),z=0;function R(T,D,M=!1,F=null){let L=F?Math.hypot(T.position.x-F.x,T.position.z-F.z):1/0,_=M?0:Qt.smoothstep(L,3.2,6.4);D.value=x.position.y=.02+_*(Pu(b.uniforms.uTime.value)-.02),x.updateMatrixWorld(),b.uniforms.uSeaWorldInverse.value.copy(x.matrixWorld).invert(),T.updateWorldMatrix(!0,!1);let H=S.equals(T.matrixWorld)&&Q.equals(T.projectionMatrix),P=v.update(H),N=performance.now()-f;h.mirrorHold!=null||h.mirrorEveryFrame||h.mirrorHalf===!1?C=k()&&(h.mirrorHold!=null||H):C=Vp(H,P,N,o,k()),!(C&&h.mirrorHoldMode!=="texture")&&(T.getWorldDirection(B),x.material.uniforms.uCamPitch.value=Math.min(Math.max(-B.y,0),1),x.material.uniforms.uVfov.value=Qt.degToRad(T.fov),B.y=0,B.lengthSq()>1e-6&&(B.normalize(),x.material.uniforms.uCamF.value.set(B.x,B.z)))}return{mesh:x,updateCamera:R,ripples:y}}function G5({polygon:e,center:t}){return e.map(([n,o],r)=>{let[a,i]=e[(r+1)%e.length],l=Math.hypot(a-n,i-o);if(!l)return[0,0,1];let m=(i-o)/l,u=(n-a)/l;return[m,u,m*(n-t[0])+u*(o-t[1])]})}var p0=.008333333333333333,Rf=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function Yp(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function Jp(){return{remainder:0,trunk:Yp(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>Yp(.53+.3*Rf(t),.3+.12*Rf(t+9),.95+.35*Rf(t+3),2.2))}}function jp(e,t,n,o){let r=Math.hypot(...t),a=e.drag*r/(1+r*r/36),i=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let l=0;l<2;l++)e.a[l]=a*t[l]-i*e.d[l]-2*e.damping*e.w*e.v[l]-.24*(n?.[l]||0),e.v[l]+=e.a[l]*o,e.d[l]+=e.v[l]*o}function Xp(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=p0;)jp(e.trunk,n,null,p0),e.branches.forEach((r,a)=>jp(r,o[a],e.trunk.a,p0)),e.remainder-=p0}var wi={centers:[[28.757,8.939,-3.422],[29.857,11.639,-3.172],[30.457,10.414,-3.072],[32.557,10.289,-3.572],[31.907,8.514,-2.247],[33.357,14.064,-2.997]],radii:[[1.988,1.188,1.964],[2.134,1.237,1.479],[1.746,1.601,3.128],[1.164,1.77,2.013],[2.328,.825,1.503],[1.988,2.037,1.164]],right:[1,0,0],depth:[0,0,1]};function $p({wind:e,collide:t}){let n={base:3,height:17,cx:24,cz:3,tmp:new Ce,bbox:null,dynamics:Jp(),uTrunk:{value:new Ce},uBranch:{value:Array.from({length:6},()=>new Ce)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Ce},uWidth:{value:12},init(m){this.bbox?this.bbox.union(m):this.bbox=m.clone(),m=this.bbox,this.base=m.min.y,this.height=m.max.y-m.min.y,this.cx=(m.min.x+m.max.x)/2,this.cz=(m.min.z+m.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(m.max.x-m.min.x,m.max.z-m.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(m){let u=e();u.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let A=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let c=Array.from({length:6},(s,h)=>{let d=h*2.39996323;return u.at(this.cx+Math.cos(d)*this.uWidth.value*.3,this.base+this.height*(.42+h*.095),this.cz+Math.sin(d)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});Xp(this.dynamics,m,A,c),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((s,h)=>s.fromArray(this.dynamics.branches[h].d))}},o={centers:{value:wi.centers.map(m=>new X(m[0],m[1],m[2]))},radii:{value:wi.radii.map(m=>new X(...m))},right:{value:new X(...wi.right)},depth:{value:new X(...wi.depth)}},r=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function a(m){if(m&&m.isCompressedTexture){m.userData.bled=!0;return}if(!m||!m.image||m.userData.bled)return;let u=performance.now(),A=m.image.width,c=m.image.height,s=document.createElement("canvas");s.width=A,s.height=c;let h=s.getContext("2d",{willReadFrequently:!0});h.drawImage(m.image,0,0);let d=h.getImageData(0,0,A,c),g=d.data,p=A*c,I=new Float32Array(p),w=0,x=0,b=0,E=0;for(let C=0;C<p;C++){let S=g[C*4],Q=g[C*4+1],k=g[C*4+2],z=(Math.max(S,Q,k)-Math.min(S,Q,k))/255,R=Math.min(Math.max((z-.05)/.07,0),1),T=R*R*(3-2*R);I[C]=T,T>.95&&(w+=S,x+=Q,b+=k,E++)}let v=w/Math.max(E,1),f=x/Math.max(E,1),y=b/Math.max(E,1),B=228;for(let C=0;C<p;C++){let S=I[C],Q=C*4;if(S<.5)g[Q]=v,g[Q+1]=f,g[Q+2]=y;else if(S<1)for(let k=0;k<3;k++)g[Q+k]=Math.min(255,Math.max(0,(g[Q+k]-(1-S)*B)/S));g[Q+3]=Math.round(S*255)}h.putImageData(d,0,0),m.image=s,m.needsUpdate=!0,m.userData.bled=!0,console.info(`leaf atlas: ${E} leaf texels of ${p}, backdrop -> (${v|0},${f|0},${y|0}), ${(performance.now()-u).toFixed(0)} ms`)}return{Tree:n,TREE_VOLUME:o,LEAF_CUTOUT:r,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,bleedLeafAtlas:a,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function Zp({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:r,knobs:a}){let i=new Pt,l={base:new X(-.84,-.242,-.485).normalize(),light:null,t:.5};{let s=new n1("#ffedd2",.55);s.castShadow=!0,s.shadow.mapSize.set(4096,4096);let h=s.shadow.camera;h.left=-qo.half,h.right=qo.half,h.top=qo.half,h.bottom=-qo.half,h.near=qo.near,h.far=qo.far,s.shadow.bias=-8e-5,s.shadow.normalBias=.055;let d=new Ra;d.position.set(8,2,0),i.add(d),s.target=d,i.add(s),i.add(new o1("#f4f2e8","#aeb492",.45)),l.light=s,m(.5)}function m(s){l.t=s;let h=(s-.5)*Math.PI*.85,d=l.base.clone().applyAxisAngle(new X(0,1,0),h);t.value.copy(d).negate(),l.light.position.copy(d.multiplyScalar(-420)).add(l.light.target.position)}function u(s){n.value=s?1:0,o.value=s?1:0,s?e.add(i):e.remove(i)}function A(){if(!l.light)return;let s=a.shadow||4096;if(s!==l.light.shadow.mapSize.x){l.light.shadow.mapSize.set(s,s),l.light.shadow.map&&(l.light.shadow.map.dispose(),l.light.shadow.map=null);let h=4096/s;l.light.shadow.bias=-8e-5*h,l.light.shadow.normalBias=.055*h}}function c(){l.light&&(l.light.shadow.map&&(r.map.value=l.light.shadow.map.texture,r.matrix.value.copy(l.light.shadow.matrix),r.size.value.copy(l.light.shadow.mapSize)),r.on.value=i.parent===e&&l.light.shadow.map?1:0)}return{SUN:l,sunRig:i,placeSun:m,setLiveLight:u,updateShadowMapSize:A,updateShadowUniforms:c}}var g0=e=>e.userData.castIndex||e.geometry.index;function e2({renderer:e,light:t,knobs:n}){let o=e.shadowMap,r=o.render,a=e.getContext(),i=new Pt,l=new WeakSet,m=new WeakMap,u=[],A=[],c=[],s=[],h=[],d=[],g=null,p=!0,I=[],w=new eo,x=new X,b=new je,E=new X,v=!0,f=null,y=2,B=.1,C=3;function S(G,O,V,J,U=!1){let W=G.geometry;if(!W||G.isInstancedMesh||G.isBatchedMesh||G.isSkinnedMesh||G.morphTargetInfluences||(!W.boundingSphere&&W.attributes.position?.array&&W.computeBoundingSphere(),!W.boundingSphere||!isFinite(W.boundingSphere.radius)||!O.camera.isOrthographicCamera))return null;w.copy(W.boundingSphere).applyMatrix4(G.matrixWorld);let q=O.camera,ee=V*q.zoom/(q.right-q.left),oe=J*q.zoom/(q.top-q.bottom),ae=W.attributes._flower_root&&W.attributes.flowerWind?.normalized,te=ae||U&&!G.customDepthMaterial?.52:y+B*w.radius,$,Z;if((ae||U)&&W.boundingBox&&!W.boundingBox.isEmpty()){b.multiplyMatrices(O.matrix,G.matrixWorld);let fe=b.elements;W.boundingBox.getCenter(x).applyMatrix4(b),W.boundingBox.getSize(E).multiplyScalar(.5),$=(Math.abs(fe[0])*E.x+Math.abs(fe[4])*E.y+Math.abs(fe[8])*E.z)*V+te*ee,Z=(Math.abs(fe[1])*E.x+Math.abs(fe[5])*E.y+Math.abs(fe[9])*E.z)*J+te*oe}else x.copy(w.center).applyMatrix4(O.matrix),$=(w.radius+te)*ee,Z=(w.radius+te)*oe;let ie=Math.max(0,Math.floor(x.x*V-$)-C),Ae=Math.min(V,Math.ceil(x.x*V+$)+C),ne=Math.max(0,Math.floor(x.y*J-Z)-C),ue=Math.min(J,Math.ceil(x.y*J+Z)+C);return isFinite(ie+ne+Ae+ue)?Ae>ie&&ue>ne?[ie,ne,Ae,ue]:[0,0,0,0]:null}let Q=G=>(G[2]-G[0])*(G[3]-G[1]);function k(G,O){G[0]=Math.min(G[0],O[0]),G[1]=Math.min(G[1],O[1]),G[2]=Math.max(G[2],O[2]),G[3]=Math.max(G[3],O[3])}function z(G,O){if(!I.length)return 0;if(I.length===1)return Q(I[0])/(G*O);let V=I[0].slice(),J=0;for(let U of I)k(V,U),J+=Q(U);return I.length>1&&Q(V)<=J&&(I.length=1,I[0]=V,J=Q(V)),J/(G*O)}let R={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},T=()=>{},D=G=>!!(G.userData.shadowDynamic||G.customDepthMaterial&&!G.userData.shadowStatic||G.isSkinnedMesh||G.morphTargetInfluences||l.has(G));function M(G){u.length=A.length=s.length=h.length=0;let O=t.shadow;h.push(O.mapSize.x,O.mapSize.y);for(let V of O.matrix.elements)h.push(V);G.traverseVisible(V=>{if(!V.castShadow||!(V.isMesh||V.isLine||V.isPoints))return;let J=m.get(V);if(J&&!l.has(V)&&!V.matrixWorld.equals(J.matrix)&&l.add(V),D(V)){s.push(V);return}u.push(V);let U=V.geometry,W=Array.isArray(V.material)?V.material:[V.material];J&&J.index!==g0(V)&&A.push(V),h.push(V,U,U.drawRange.start,U.drawRange.count,V.frustumCulled,V.customDepthMaterial);for(let q of W)h.push(q,q.visible,q.side,q.shadowSide,q.alphaTest,q.map,q.alphaMap)}),R.staticCasters=u.length,R.dynamicCasters=s.length}let F=G=>G.isMesh&&!G.isInstancedMesh&&!G.isBatchedMesh&&!Array.isArray(G.material)&&!G.material.displacementMap&&(!G.customDepthMaterial||G.customDepthMaterial.userData.warped);function L(G,O,V){let J=null;for(let U of A){let W=U.userData.lod,q=m.get(U).index,ee=g0(U);if(!F(U)||!W||!W.far||!(q===W.far&&ee===W.near||q===W.near&&ee===W.far))return null;let oe=S(U,G,O,V,!0);if(!oe||!Q(oe))return null;J?k(J,oe):J=oe}return J&&Q(J)<.5*O*V?J:null}let _=()=>{if(h.length!==d.length)return!0;for(let G=0;G<h.length;G++)if(h[G]!==d[G])return!0;return!1},H=(G,O)=>{let V=new br(G,O,{minFilter:Vn,magFilter:Vn});return V.texture.name="sun.shadowCache",V},P=(G,O)=>{let V=e.info.render,J=V.triangles,U=V.calls;G(),O.tris=V.triangles-J,O.calls=V.calls-U};return o.render=function(G,O,V){let J=n.shadowCache===!1||this.type===vA;if(J&&g&&(g.dispose(),g=null,d.length=0),J||!this.enabled||!this.autoUpdate&&!this.needsUpdate||G.length!==1||G[0]!==t)return r.call(this,G,O,V);let U=t.shadow,W=U.mapSize.x,q=U.mapSize.y,ee=e.getRenderTarget(),oe=e.getActiveCubeFace(),ae=e.getActiveMipmapLevel();if(U.map||(U.map=H(W,q),U.map.texture.name=t.name+".shadowMap",U.camera.updateProjectionMatrix()),U.updateMatrices(t),(!g||g.width!==W||g.height!==q)&&(g&&g.dispose(),g=H(W,q),p=!0,R.reason="size"),M(O),_()&&(p=!0,R.reason=R.reason||"casters"),p||A.length){let ne=p||n.shadowPartial===!1?null:L(U,W,q);if(ne){let[fe,Se,Ie,xe]=ne;g.scissor.set(fe,Se,Ie-fe,xe-Se),g.scissorTest=!0;for(let Re of u){let Me=F(Re)&&S(Re,U,W,q,!0);Me&&(Me[0]>=Ie||Me[1]>=xe||Me[2]<=fe||Me[3]<=Se)&&c.push(Re)}}let ue=U.map;U.map=g;for(let fe of s)fe.castShadow=!1;for(let fe of c)fe.castShadow=!1;try{this.needsUpdate=!0,P(()=>r.call(this,G,O,V),R.build)}finally{for(let fe of s)fe.castShadow=!0;for(let fe of c)fe.castShadow=!0;c.length=0,U.map=ue,g.scissorTest=!1}for(let fe of u){let Se=m.get(fe);Se?(Se.matrix.copy(fe.matrixWorld),Se.index=g0(fe)):m.set(fe,{matrix:fe.matrixWorld.clone(),index:g0(fe)})}d.length=0;for(let fe of h)d.push(fe);p=!1,R.builds++,R.builtAt=performance.now(),R.lastReason=R.reason||"indices",R.reason="",ne?I.push(ne):v=!0}let te=v||n.shadowPartial===!1||U.map!==f?1:z(W,q),$=te>.5;f=U.map,R.copied=$?1:te,e.setRenderTarget(U.map);let Z=e.properties,ie=e.state;if(ie.setScissorTest(!1),ie.bindFramebuffer(a.READ_FRAMEBUFFER,Z.get(g).__webglFramebuffer),ie.bindFramebuffer(a.DRAW_FRAMEBUFFER,Z.get(U.map).__webglFramebuffer),$)a.blitFramebuffer(0,0,W,q,0,0,W,q,a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST);else for(let ne of I)a.blitFramebuffer(ne[0],ne[1],ne[2],ne[3],ne[0],ne[1],ne[2],ne[3],a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST);ie.bindFramebuffer(a.READ_FRAMEBUFFER,null),ie.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),I.length=0,v=!1;for(let ne of s){let ue=S(ne,U,W,q);if(!ue){v=!0;break}Q(ue)&&I.push(ue)}i.children=s;let Ae=e.clear;e.clear=T;try{this.needsUpdate=!0,P(()=>r.call(this,G,i,V),R.frame)}finally{e.clear=Ae,i.children=[]}e.setRenderTarget(ee,oe,ae),this.needsUpdate=!1},{stats:R,invalidate:(G="invalidate")=>{p=!0,R.reason=G},get cache(){return g}}}function t2(e,t,n){if(!n.bbox||t.x<=0||!e.isPerspectiveCamera)return!1;let o=e.projectionMatrix.elements;if(!(o[0]>0&&o[5]>0)||o[1]||o[4])return!1;e.updateWorldMatrix(!0,!1);let r=e.matrixWorld.elements,a=r[0]/o[0],i=r[4]/o[5];if(!(-r[8]+a*o[8]+i*o[9]>Math.abs(a)+Math.abs(i)))return!1;let m=0;for(let A of n.uBranch.value)m=Math.max(m,A.length());let u=5+2*n.uTrunk.value.length()+4*m;return r[12]>n.bbox.max.x+u}var o2={type:"change"},kf={type:"start"},n2={type:"end"},v0=new Gi,r2=new Oi,O5=Math.cos(70*Qt.DEG2RAD),x0=class extends NA{constructor(t,n){super(),this.object=t,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ur.ROTATE,MIDDLE:Ur.DOLLY,RIGHT:Ur.PAN},this.touches={ONE:qr.ROTATE,TWO:qr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return l.phi},this.getAzimuthalAngle=function(){return l.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(j){j.addEventListener("keydown",se),this._domElementKeyEvents=j},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",se),this._domElementKeyEvents=null},this.saveState=function(){o.target0.copy(o.target),o.position0.copy(o.object.position),o.zoom0=o.object.zoom},this.reset=function(){o.target.copy(o.target0),o.object.position.copy(o.position0),o.object.zoom=o.zoom0,o.object.updateProjectionMatrix(),o.dispatchEvent(o2),o.update(),a=r.NONE},this.update=(function(){let j=new X,pe=new Zt().setFromUnitVectors(t.up,new X(0,1,0)),be=pe.clone().invert(),Ge=new X,Qe=new Zt,At=new X,at=2*Math.PI;return function(Rt=null){let rt=o.object.position;j.copy(rt).sub(o.target),j.applyQuaternion(pe),l.setFromVector3(j),o.autoRotate&&a===r.NONE&&Q(C(Rt)),o.enableDamping?(l.theta+=m.theta*o.dampingFactor,l.phi+=m.phi*o.dampingFactor):(l.theta+=m.theta,l.phi+=m.phi);let Lt=o.minAzimuthAngle,Ot=o.maxAzimuthAngle;isFinite(Lt)&&isFinite(Ot)&&(Lt<-Math.PI?Lt+=at:Lt>Math.PI&&(Lt-=at),Ot<-Math.PI?Ot+=at:Ot>Math.PI&&(Ot-=at),Lt<=Ot?l.theta=Math.max(Lt,Math.min(Ot,l.theta)):l.theta=l.theta>(Lt+Ot)/2?Math.max(Lt,l.theta):Math.min(Ot,l.theta)),l.phi=Math.max(o.minPolarAngle,Math.min(o.maxPolarAngle,l.phi)),l.makeSafe(),o.enableDamping===!0?o.target.addScaledVector(A,o.dampingFactor):o.target.add(A),o.target.sub(o.cursor),o.target.clampLength(o.minTargetRadius,o.maxTargetRadius),o.target.add(o.cursor);let Ut=!1;if(o.zoomToCursor&&v||o.object.isOrthographicCamera)l.radius=L(l.radius);else{let le=l.radius;l.radius=L(l.radius*u),Ut=le!=l.radius}if(j.setFromSpherical(l),j.applyQuaternion(be),rt.copy(o.target).add(j),o.object.lookAt(o.target),o.enableDamping===!0?(m.theta*=1-o.dampingFactor,m.phi*=1-o.dampingFactor,A.multiplyScalar(1-o.dampingFactor)):(m.set(0,0,0),A.set(0,0,0)),o.zoomToCursor&&v){let le=null;if(o.object.isPerspectiveCamera){let Ze=j.length();le=L(Ze*u);let Ke=Ze-le;o.object.position.addScaledVector(b,Ke),o.object.updateMatrixWorld(),Ut=!!Ke}else if(o.object.isOrthographicCamera){let Ze=new X(E.x,E.y,0);Ze.unproject(o.object);let Ke=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),o.object.updateProjectionMatrix(),Ut=Ke!==o.object.zoom;let kt=new X(E.x,E.y,0);kt.unproject(o.object),o.object.position.sub(kt).add(Ze),o.object.updateMatrixWorld(),le=j.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),o.zoomToCursor=!1;le!==null&&(this.screenSpacePanning?o.target.set(0,0,-1).transformDirection(o.object.matrix).multiplyScalar(le).add(o.object.position):(v0.origin.copy(o.object.position),v0.direction.set(0,0,-1).transformDirection(o.object.matrix),Math.abs(o.object.up.dot(v0.direction))<O5?t.lookAt(o.target):(r2.setFromNormalAndCoplanarPoint(o.object.up,o.target),v0.intersectPlane(r2,o.target))))}else if(o.object.isOrthographicCamera){let le=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),le!==o.object.zoom&&(o.object.updateProjectionMatrix(),Ut=!0)}return u=1,v=!1,Ut||Ge.distanceToSquared(o.object.position)>i||8*(1-Qe.dot(o.object.quaternion))>i||At.distanceToSquared(o.target)>i?(o.dispatchEvent(o2),Ge.copy(o.object.position),Qe.copy(o.object.quaternion),At.copy(o.target),!0):!1}})(),this.dispose=function(){o.domElement.removeEventListener("contextmenu",ke),o.domElement.removeEventListener("pointerdown",Ae),o.domElement.removeEventListener("pointercancel",ue),o.domElement.removeEventListener("wheel",Ie),o.domElement.removeEventListener("pointermove",ne),o.domElement.removeEventListener("pointerup",ue),o.domElement.getRootNode().removeEventListener("keydown",Re,{capture:!0}),o._domElementKeyEvents!==null&&(o._domElementKeyEvents.removeEventListener("keydown",se),o._domElementKeyEvents=null)};let o=this,r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},a=r.NONE,i=1e-6,l=new $0,m=new $0,u=1,A=new X,c=new Ce,s=new Ce,h=new Ce,d=new Ce,g=new Ce,p=new Ce,I=new Ce,w=new Ce,x=new Ce,b=new X,E=new Ce,v=!1,f=[],y={},B=!1;function C(j){return j!==null?2*Math.PI/60*o.autoRotateSpeed*j:2*Math.PI/60/60*o.autoRotateSpeed}function S(j){let pe=Math.abs(j*.01);return Math.pow(.95,o.zoomSpeed*pe)}function Q(j){m.theta-=j}function k(j){m.phi-=j}let z=(function(){let j=new X;return function(be,Ge){j.setFromMatrixColumn(Ge,0),j.multiplyScalar(-be),A.add(j)}})(),R=(function(){let j=new X;return function(be,Ge){o.screenSpacePanning===!0?j.setFromMatrixColumn(Ge,1):(j.setFromMatrixColumn(Ge,0),j.crossVectors(o.object.up,j)),j.multiplyScalar(be),A.add(j)}})(),T=(function(){let j=new X;return function(be,Ge){let Qe=o.domElement;if(o.object.isPerspectiveCamera){let At=o.object.position;j.copy(At).sub(o.target);let at=j.length();at*=Math.tan(o.object.fov/2*Math.PI/180),z(2*be*at/Qe.clientHeight,o.object.matrix),R(2*Ge*at/Qe.clientHeight,o.object.matrix)}else o.object.isOrthographicCamera?(z(be*(o.object.right-o.object.left)/o.object.zoom/Qe.clientWidth,o.object.matrix),R(Ge*(o.object.top-o.object.bottom)/o.object.zoom/Qe.clientHeight,o.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),o.enablePan=!1)}})();function D(j){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u/=j:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function M(j){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u*=j:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function F(j,pe){if(!o.zoomToCursor)return;v=!0;let be=o.domElement.getBoundingClientRect(),Ge=j-be.left,Qe=pe-be.top,At=be.width,at=be.height;E.x=Ge/At*2-1,E.y=-(Qe/at)*2+1,b.set(E.x,E.y,1).unproject(o.object).sub(o.object.position).normalize()}function L(j){return Math.max(o.minDistance,Math.min(o.maxDistance,j))}function _(j){c.set(j.clientX,j.clientY)}function H(j){F(j.clientX,j.clientX),I.set(j.clientX,j.clientY)}function P(j){d.set(j.clientX,j.clientY)}function N(j){s.set(j.clientX,j.clientY),h.subVectors(s,c).multiplyScalar(o.rotateSpeed);let pe=o.domElement;Q(2*Math.PI*h.x/pe.clientHeight),k(2*Math.PI*h.y/pe.clientHeight),c.copy(s),o.update()}function G(j){w.set(j.clientX,j.clientY),x.subVectors(w,I),x.y>0?D(S(x.y)):x.y<0&&M(S(x.y)),I.copy(w),o.update()}function O(j){g.set(j.clientX,j.clientY),p.subVectors(g,d).multiplyScalar(o.panSpeed),T(p.x,p.y),d.copy(g),o.update()}function V(j){F(j.clientX,j.clientY),j.deltaY<0?M(S(j.deltaY)):j.deltaY>0&&D(S(j.deltaY)),o.update()}function J(j){let pe=!1;switch(j.code){case o.keys.UP:j.ctrlKey||j.metaKey||j.shiftKey?k(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):T(0,o.keyPanSpeed),pe=!0;break;case o.keys.BOTTOM:j.ctrlKey||j.metaKey||j.shiftKey?k(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):T(0,-o.keyPanSpeed),pe=!0;break;case o.keys.LEFT:j.ctrlKey||j.metaKey||j.shiftKey?Q(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):T(o.keyPanSpeed,0),pe=!0;break;case o.keys.RIGHT:j.ctrlKey||j.metaKey||j.shiftKey?Q(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):T(-o.keyPanSpeed,0),pe=!0;break}pe&&(j.preventDefault(),o.update())}function U(j){if(f.length===1)c.set(j.pageX,j.pageY);else{let pe=Be(j),be=.5*(j.pageX+pe.x),Ge=.5*(j.pageY+pe.y);c.set(be,Ge)}}function W(j){if(f.length===1)d.set(j.pageX,j.pageY);else{let pe=Be(j),be=.5*(j.pageX+pe.x),Ge=.5*(j.pageY+pe.y);d.set(be,Ge)}}function q(j){let pe=Be(j),be=j.pageX-pe.x,Ge=j.pageY-pe.y,Qe=Math.sqrt(be*be+Ge*Ge);I.set(0,Qe)}function ee(j){o.enableZoom&&q(j),o.enablePan&&W(j)}function oe(j){o.enableZoom&&q(j),o.enableRotate&&U(j)}function ae(j){if(f.length==1)s.set(j.pageX,j.pageY);else{let be=Be(j),Ge=.5*(j.pageX+be.x),Qe=.5*(j.pageY+be.y);s.set(Ge,Qe)}h.subVectors(s,c).multiplyScalar(o.rotateSpeed);let pe=o.domElement;Q(2*Math.PI*h.x/pe.clientHeight),k(2*Math.PI*h.y/pe.clientHeight),c.copy(s)}function te(j){if(f.length===1)g.set(j.pageX,j.pageY);else{let pe=Be(j),be=.5*(j.pageX+pe.x),Ge=.5*(j.pageY+pe.y);g.set(be,Ge)}p.subVectors(g,d).multiplyScalar(o.panSpeed),T(p.x,p.y),d.copy(g)}function $(j){let pe=Be(j),be=j.pageX-pe.x,Ge=j.pageY-pe.y,Qe=Math.sqrt(be*be+Ge*Ge);w.set(0,Qe),x.set(0,Math.pow(w.y/I.y,o.zoomSpeed)),D(x.y),I.copy(w);let At=(j.pageX+pe.x)*.5,at=(j.pageY+pe.y)*.5;F(At,at)}function Z(j){o.enableZoom&&$(j),o.enablePan&&te(j)}function ie(j){o.enableZoom&&$(j),o.enableRotate&&ae(j)}function Ae(j){o.enabled!==!1&&(f.length===0&&(o.domElement.setPointerCapture(j.pointerId),o.domElement.addEventListener("pointermove",ne),o.domElement.addEventListener("pointerup",ue)),!we(j)&&(ze(j),j.pointerType==="touch"?ce(j):fe(j)))}function ne(j){o.enabled!==!1&&(j.pointerType==="touch"?ve(j):Se(j))}function ue(j){switch(Pe(j),f.length){case 0:o.domElement.releasePointerCapture(j.pointerId),o.domElement.removeEventListener("pointermove",ne),o.domElement.removeEventListener("pointerup",ue),o.dispatchEvent(n2),a=r.NONE;break;case 1:let pe=f[0],be=y[pe];ce({pointerId:pe,pageX:be.x,pageY:be.y});break}}function fe(j){let pe;switch(j.button){case 0:pe=o.mouseButtons.LEFT;break;case 1:pe=o.mouseButtons.MIDDLE;break;case 2:pe=o.mouseButtons.RIGHT;break;default:pe=-1}switch(pe){case Ur.DOLLY:if(o.enableZoom===!1)return;H(j),a=r.DOLLY;break;case Ur.ROTATE:if(j.ctrlKey||j.metaKey||j.shiftKey){if(o.enablePan===!1)return;P(j),a=r.PAN}else{if(o.enableRotate===!1)return;_(j),a=r.ROTATE}break;case Ur.PAN:if(j.ctrlKey||j.metaKey||j.shiftKey){if(o.enableRotate===!1)return;_(j),a=r.ROTATE}else{if(o.enablePan===!1)return;P(j),a=r.PAN}break;default:a=r.NONE}a!==r.NONE&&o.dispatchEvent(kf)}function Se(j){switch(a){case r.ROTATE:if(o.enableRotate===!1)return;N(j);break;case r.DOLLY:if(o.enableZoom===!1)return;G(j);break;case r.PAN:if(o.enablePan===!1)return;O(j);break}}function Ie(j){o.enabled===!1||o.enableZoom===!1||a!==r.NONE||(j.preventDefault(),o.dispatchEvent(kf),V(xe(j)),o.dispatchEvent(n2))}function xe(j){let pe=j.deltaMode,be={clientX:j.clientX,clientY:j.clientY,deltaY:j.deltaY};switch(pe){case 1:be.deltaY*=16;break;case 2:be.deltaY*=100;break}return j.ctrlKey&&!B&&(be.deltaY*=10),be}function Re(j){j.key==="Control"&&(B=!0,o.domElement.getRootNode().addEventListener("keyup",Me,{passive:!0,capture:!0}))}function Me(j){j.key==="Control"&&(B=!1,o.domElement.getRootNode().removeEventListener("keyup",Me,{passive:!0,capture:!0}))}function se(j){o.enabled===!1||o.enablePan===!1||J(j)}function ce(j){switch(qe(j),f.length){case 1:switch(o.touches.ONE){case qr.ROTATE:if(o.enableRotate===!1)return;U(j),a=r.TOUCH_ROTATE;break;case qr.PAN:if(o.enablePan===!1)return;W(j),a=r.TOUCH_PAN;break;default:a=r.NONE}break;case 2:switch(o.touches.TWO){case qr.DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;ee(j),a=r.TOUCH_DOLLY_PAN;break;case qr.DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;oe(j),a=r.TOUCH_DOLLY_ROTATE;break;default:a=r.NONE}break;default:a=r.NONE}a!==r.NONE&&o.dispatchEvent(kf)}function ve(j){switch(qe(j),a){case r.TOUCH_ROTATE:if(o.enableRotate===!1)return;ae(j),o.update();break;case r.TOUCH_PAN:if(o.enablePan===!1)return;te(j),o.update();break;case r.TOUCH_DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;Z(j),o.update();break;case r.TOUCH_DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;ie(j),o.update();break;default:a=r.NONE}}function ke(j){o.enabled!==!1&&j.preventDefault()}function ze(j){f.push(j.pointerId)}function Pe(j){delete y[j.pointerId];for(let pe=0;pe<f.length;pe++)if(f[pe]==j.pointerId){f.splice(pe,1);return}}function we(j){for(let pe=0;pe<f.length;pe++)if(f[pe]==j.pointerId)return!0;return!1}function qe(j){let pe=y[j.pointerId];pe===void 0&&(pe=new Ce,y[j.pointerId]=pe),pe.set(j.pageX,j.pageY)}function Be(j){let pe=j.pointerId===f[0]?f[1]:f[0];return y[pe]}o.domElement.addEventListener("contextmenu",ke),o.domElement.addEventListener("pointerdown",Ae),o.domElement.addEventListener("pointercancel",ue),o.domElement.addEventListener("wheel",Ie,{passive:!1}),o.domElement.getRootNode().addEventListener("keydown",Re,{passive:!0,capture:!0}),this.update()}};var U5=18/36;function y0(e){return 2*Math.atan(U5/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(y0(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Tf=-.135;function q5(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(Tf+t*(-.2068-Tf))*n}var a2=.122,Ub={w:3840,h:1600,ax:3840*(.5-Tf),ay:1600*(.5+a2)};function s2({canvas:e}){let t=new Wi(y0(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:a2};function o(){t.setViewOffset(innerWidth,innerHeight,q5(innerWidth/innerHeight)*innerWidth,-n.shift*innerHeight,innerWidth,innerHeight)}o();let r=new X(3,4.45,120),a=new X(8,4.45,0);t.position.copy(r);let i=new x0(t,e);i.target.copy(a),i.enableDamping=!0,i.dampingFactor=.06,i.minDistance=6,i.maxDistance=320,i.maxPolarAngle=Math.PI*.495;let l=null,m=()=>{};function u(g){l=g.FLY,m=()=>g.syncFromCamera()}function A(g,p,I,w,x,b){return t.position.set(g,p,I),t.lookAt(w,x,b),m(),{eye:t.position.toArray(),yaw:l.yaw,pitch:l.pitch}}function c(g){if(l.on=g==="fly",l.on)i.update(),m(),i.enabled=!1;else{let I=new X;t.getWorldDirection(I),i.target.copy(t.position).addScaledVector(I,60),t.rotation.z=0,t.fov=l.fov0,o(),i.enabled=!0,i.update()}let p=document.getElementById("c-cam");p&&p.value!==g&&(p.value=g)}function s(){i.enabled=!1,t.position.copy(r),i.target.copy(a),t.up.set(0,1,0),t.lookAt(a),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=l.fov0=y0(t.aspect),o(),t.updateProjectionMatrix(),l.on=!0,m();let g=document.getElementById("c-cam");g&&(g.value="fly")}let h=1.33;function d(){s(),t.position.lerpVectors(a,r,h),i.target.copy(a)}return{camera:t,controls:i,heroFov:y0,HORIZON:n,applyHorizon:o,HERO_POS:r,HERO_TARGET:a,DEFAULT_PULLBACK:h,LOOKAT:A,setCamMode:c,restoreHero:s,restoreDefault:d,bindFly:u}}var Qo=.008333333333333333,V5=Qo*Qo,Df=Math.exp(-.7*Qo),K5=28,Ei=class{constructor({nx:t,ny:n,positions:o,pins:r}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let u of r)this.inv[u]=0;this.pins=r;let a=[];this.accumulator=0,this.time=0;let i=(u,A,c)=>{let s=Math.hypot(...[0,1,2].map(h=>o[u*3+h]-o[A*3+h]));a.push({a:u,b:A,length:s,compliance:c})};for(let u=0;u<n;u++)for(let A=0;A<t;A++){let c=u*t+A;A+1<t&&i(c,c+1,1e-8),u+1<n&&i(c,c+t,1e-8),A+1<t&&u+1<n&&(i(c,c+t+1,5e-8),i(c+1,c+t,5e-8)),A+2<t&&i(c,c+2,2e-4),u+2<n&&i(c,c+2*t,2e-4)}let l=a.filter(u=>this.inv[u.a]+this.inv[u.b]>0),m=l.length;this.ends=new Int32Array(m*2),this.length=new Float64Array(m),this.alpha=new Float64Array(m),this.lambda=new Float64Array(m),this.share=new Float64Array(m),this.give=new Float64Array(m*2),l.forEach((u,A)=>{this.give[A*2]=this.inv[u.a],this.give[A*2+1]=this.inv[u.b],this.ends[A*2]=u.a*3,this.ends[A*2+1]=u.b*3,this.length[A]=u.length,this.alpha[A]=u.compliance/V5,this.share[A]=1/(this.inv[u.a]+this.inv[u.b]+this.alpha[A])}),this.taut=a.filter(u=>u.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let u=0;u<this.inv.length;u++){let A=r[0],c=1/0;for(let s of r){let h=Math.hypot(...[0,1,2].map(d=>o[u*3+d]-o[s*3+d]));h<c&&(c=h,A=s)}this.tetherPin[u]=A*3,this.tetherLength[u]=c*1.015}}step(t,n,o=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=Qo;)this.substep(n,o),this.accumulator-=Qo}substep(t,n){let{x:o,previous:r,velocity:a,inv:i,rest:l,nx:m,ny:u}=this,A=i.length;r.set(o),this.time+=Qo;let c=this.time*2.6,s=this.time*4.3;for(let v=0,f=0,y=0;v<A;v++,++y===m&&(y=0,f++)){let B=v*3;if(!i[v]){o[B]=l[B],o[B+1]=l[B+1],o[B+2]=l[B+2],a[B]=a[B+1]=a[B+2]=0;continue}let C=y>0?B-3:B,S=y+1<m?B+3:B,Q=f>0?B-3*m:B,k=f+1<u?B+3*m:B,z=r[S]-r[C],R=r[S+1]-r[C+1],T=r[S+2]-r[C+2],D=r[k]-r[Q],M=r[k+1]-r[Q+1],F=r[k+2]-r[Q+2],L=R*F-T*M,_=T*D-z*F,H=z*M-R*D,P=Math.sqrt(L*L+_*_+H*H)||1;L/=P,_/=P,H/=P;let N=t(r[B],r[B+1],r[B+2]),G=N[0],O=N[1],V=G-a[B],J=-a[B+1],U=O-a[B+2],W=V*L+J*_+U*H,q=Math.sqrt(G*G+O*O),ee=Math.max(0,Math.min(1,(3.5-q)/1.5)),oe=1+3*ee*ee*(3-2*ee),ae=l[B]*.72+l[B+2]*.61,te=ee*Math.min(1.3,q*1.35)*(.72*Math.sin(c+ae+l[B+1]*.65)+.28*Math.sin(s+ae*1.7-l[B+1]*1.2)),$=W+te,Z=Math.max(-28,Math.min(28,1.05*oe*$*Math.abs($))),ie=(.06+.18*Math.min(10,Math.sqrt(V*V+J*J+U*U)))*(1+1.8*ee);a[B]=(a[B]+(Z*L+ie*(V-W*L))*Qo)*Df,a[B+1]=(a[B+1]+(Z*_+ie*(J-W*_)-9.81)*Qo)*Df,a[B+2]=(a[B+2]+(Z*H+ie*(U-W*H))*Qo)*Df,o[B]+=a[B]*Qo,o[B+1]+=a[B+1]*Qo,o[B+2]+=a[B+2]*Qo}let{ends:h,give:d,length:g,alpha:p,lambda:I,share:w,tetherPin:x,tetherLength:b}=this,E=g.length;I.fill(0);for(let v=0;v<K5;v++){for(let f=0;f<E;f++){let y=h[f*2],B=h[f*2+1],C=o[B]-o[y],S=o[B+1]-o[y+1],Q=o[B+2]-o[y+2],k=Math.sqrt(C*C+S*S+Q*Q)||1e-9,z=(g[f]-k-p[f]*I[f])*w[f];I[f]+=z;let R=z/k,T=d[f*2]*R,D=d[f*2+1]*R;o[y]-=T*C,o[y+1]-=T*S,o[y+2]-=T*Q,o[B]+=D*C,o[B+1]+=D*S,o[B+2]+=D*Q}for(let f=0;f<A;f++)if(i[f]){let y=f*3,B=x[f],C=b[f],S=o[y]-l[B],Q=o[y+1]-l[B+1],k=o[y+2]-l[B+2],z=S*S+Q*Q+k*k;if(z>C*C){let R=C/Math.sqrt(z);o[y]=l[B]+S*R,o[y+1]=l[B+1]+Q*R,o[y+2]=l[B+2]+k*R}o[y+1]<n&&(o[y+1]=n)}}for(let v=0;v<A;v++)if(i[v]){let f=v*3;a[f]=(o[f]-r[f])/Qo,a[f+1]=(o[f+1]-r[f+1])/Qo,a[f+2]=(o[f+2]-r[f+2])/Qo}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function i2(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),Y5(e)}function Y5(e){return(e.parent?e.parent.matrixWorld.clone().invert():new je).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new ft().setFromObject(e)}function c2(e,t){let n=new Map,o=[],r=new Float64Array(e.length);for(let a=0;a<t.length;a+=3){let[i,l,m]=[t[a]*3,t[a+1]*3,t[a+2]*3],u=(c,s,h)=>e[c+h]-e[s+h],A=[0,1,2].map(c=>{let s=(c+1)%3,h=(c+2)%3;return u(m,l,s)*u(i,l,h)-u(m,l,h)*u(i,l,s)});for(let c of[i,l,m])for(let s=0;s<3;s++)r[c+s]+=A[s]}for(let a=0;a<r.length;a+=3){let i=1/(Math.hypot(r[a],r[a+1],r[a+2])||1);r[a]*=i,r[a+1]*=i,r[a+2]*=i}for(let a=0;a<e.length/3;a++){let i=Math.round(e[a*3]*2e4)+","+Math.round(e[a*3+1]*2e4)+","+Math.round(e[a*3+2]*2e4),l=n.get(i);if(!l){n.set(i,[[a]]);continue}let m=l.find(([u])=>r[u*3]*r[a*3]+r[u*3+1]*r[a*3+1]+r[u*3+2]*r[a*3+2]>.15);m?m.push(a):l.push([a])}for(let a of n.values())for(let i of a)i.length>1&&o.push(i.length,...i);return Int32Array.from(o)}function l2(e,t){for(let n=0;n<t.length;n+=t[n]+1){let o=0,r=0,a=0,i=n+1+t[n];for(let m=n+1;m<i;m++){let u=t[m]*3;o+=e[u],r+=e[u+1],a+=e[u+2]}let l=1/(Math.sqrt(o*o+r*r+a*a)||1);o*=l,r*=l,a*=l;for(let m=n+1;m<i;m++){let u=t[m]*3;e[u]=o,e[u+1]=r,e[u+2]=a}}}function j5(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),r=new Int32Array(4*o.length),a=new Float64Array(r.length),i=new Float64Array(o.length);for(let l=0;l<o.length;l++){let m=n[l];o[l]=m.id,i[l]=m.blend,r.set(m.keys,l*4),a.set(m.weights,l*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:r,weights:a,blend:i}})}var J5=1/30;function f2(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let r=this.bind(o);for(;!r.next().done;);},async prepare(o,r){let a=this.bind(o),i=performance.now();for(;!a.next().done;)performance.now()-i<4||(await r(),i=performance.now())},*bind(o){let r=o.geometry,a=r.attributes.position,i=Float32Array.from(a.array),l=a.count;o.updateWorldMatrix(!0,!1);for(let R=0;R<l;R++)i[R*3+1]=-a.getZ(R),i[R*3+2]=a.getY(R);let m=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),u=new e.Vector3(1,0,0).transformDirection(m),A=new e.Vector3(u.z,0,-u.x),c=R=>.208+.12*R*R,s=new Uint8Array(l),h=Int32Array.from({length:l},(R,T)=>T),d=R=>{for(;h[R]!==R;)h[R]=h[h[R]],R=h[R];return R},g=(R,T)=>{s[R]&&s[T]&&(h[d(R)]=d(T))},p=new Map;for(let R=0;R<l;R++){R%2048||(yield);let T=i[R*3],D=i[R*3+2];if(s[R]=Math.abs(T)<.858&&D<c(T)-.012,!s[R])continue;let M=T>.704?1:0,F=Math.round(T*1e4),L=Math.round(i[R*3+1]*1e4),_=Math.round(D*1e4),H=Math.abs(F)<5e4&&Math.abs(L)<5e4&&Math.abs(_)<5e4?(((F+5e4)*100001+(L+5e4))*100001+(_+5e4))*2+M:`${F},${L},${_},${M}`;p.has(H)?g(R,p.get(H)):p.set(H,R)}let I=r.index?.array||Uint32Array.from({length:l},(R,T)=>T);for(let R=0;R<I.length;R+=3)for(let T=0;T<3;T++){!T&&!(R%6144)&&(yield);let D=I[R+T],M=I[R+(T+1)%3];i[D*3]>.704==i[M*3]>.704&&g(D,M)}let w=new Map;for(let R=0;R<l;R++){if(R%4096||(yield),!s[R])continue;let T=d(R);w.has(T)||w.set(T,[]),w.get(T).push(R)}let x=[...w.values()].filter(R=>R.length>150),b=.004,E=.003,v=new Map,f=new Uint8Array(l),y=(R,T,D)=>Math.abs(R)<5e4&&Math.abs(T)<5e4&&Math.abs(D)<5e4?((R+5e4)*100001+(T+5e4))*100001+(D+5e4):`${R},${T},${D}`,B=0;for(let R=0;R<x.length;R++)for(let T of x[R]){B++%1024||(yield),f[T]=1;let D=y(Math.floor(i[T*3]/b),Math.floor(i[T*3+1]/b),Math.floor(i[T*3+2]/b));v.has(D)||v.set(D,[]),v.get(D).push({id:T,garment:R})}for(let R=0;R<l;R++)if(s[R]&&!f[R]){B++%384||(yield);let T=i[R*3],D=i[R*3+1],M=i[R*3+2],F=Math.floor(T/b),L=Math.floor(D/b),_=Math.floor(M/b),H=-1,P=E*E;for(let N=-1;N<=1;N++)for(let G=-1;G<=1;G++)for(let O=-1;O<=1;O++)for(let V of v.get(y(F+N,L+G,_+O))||[]){let J=V.id*3,U=T-i[J],W=D-i[J+1],q=M-i[J+2],ee=U*U+W*W+q*q;ee<P&&(P=ee,H=V.garment)}H>=0&&x[H].push(R)}yield,i2(o),r.computeBoundingSphere(),o.boundingSphere=r.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let C=new Int8Array(l).fill(-1);x.forEach((R,T)=>{for(let D of R)C[D]=T});let S=this.line=Z1(r,R=>C[R]>=0);r.index&&r.setIndex(S.thin(r.index)),this.position=r.attributes.position,this.normal=r.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let Q=[];for(let R of x){let T=1/0,D=-1/0,M=1/0;for(let V of R)T=Math.min(T,i[V*3]),D=Math.max(D,i[V*3]),M=Math.min(M,i[V*3+2]);let F=m.getMaxScaleOnAxis(),L=(D-T)*F,_=Math.max(5,Math.ceil(L/.09)+1),H=Math.max(5,Math.ceil((c((T+D)/2)-M)*F/.09)+1),P=[],N=new e.Vector3;for(let V=0;V<H;V++)for(let J=0;J<_;J++){let U=T+(D-T)*J/(_-1),W=V/(H-1);N.set(U,0,c(U)+(M-c(U))*W).applyMatrix4(m),P.push(...N.toArray())}let G=new Ei({nx:_,ny:H,positions:P,pins:[0,_-1]}),O=[];for(let V of R){B++%1024||(yield);let J=i[V*3],U=i[V*3+2],W=Math.max(0,Math.min(_-1.00001,(J-T)/(D-T)*(_-1))),q=Math.max(0,Math.min(H-1.00001,(c(J)-U)/(c(J)-M)*(H-1))),ee=Math.floor(W),oe=Math.floor(q),ae=W-ee,te=q-oe,$=[oe*_+ee,oe*_+ee+1,(oe+1)*_+ee,(oe+1)*_+ee+1],Z=[(1-ae)*(1-te),ae*(1-te),(1-ae)*te,ae*te],ie=(c(J)-U)*F,Ae=Math.min(1,Math.max(0,(ie-.03)/.09));O.push({id:V,keys:$,weights:Z,blend:Ae})}this.garments.push({patch:G,binding:O,normal:A}),Q.push({ids:R,w:(D-T)*F,x:(T+D)/2,at:V=>[(i[V*3]-T)*F,(c(i[V*3])-i[V*3+2])*F]})}yield;let k=Y1(l,Q.sort((R,T)=>R.x-T.x),r.index?.array),z=Q.map(R=>{let T=Math.ceil(R.w*100)+1,D=new Float64Array(T),M=new Uint16Array(T);for(let F of R.ids)if(k[F*4+1]<900){let _=Math.min(T-1,Math.floor(k[F*4]/100));D[_]+=k[F*4+2],M[_]++}return F=>{let L=F*100-.5,_=Math.floor(L),H=P=>{for(let N=0;N<9;N++)for(let G of[P-N,P+N])if(G>=0&&G<T&&M[G])return D[G]/M[G];return 0};return H(_)+(H(_+1)-H(_))*(L-_)}});for(let R of S.strays){let T=-1,D=null,M=.1;Q.forEach((F,L)=>{let _=F.at(R),H=Math.max(-_[0],_[0]-F.w,0);(H<M||H===M&&T>=0&&F.w<Q[T].w)&&(M=H,T=L,D=[Math.min(F.w,Math.max(0,_[0])),Math.max(0,_[1])])}),T>=0&&(k[R*4]=D[0]*1e4,k[R*4+1]=D[1]*1e4,k[R*4+2]=z[T](D[0]),k[R*4+3]=T+2)}r.setAttribute("aCloth",new e.BufferAttribute(k,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((R,T)=>R+T.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let r;try{r=new Worker(o.url,{type:"module"})}catch(A){console.warn("cloth worker unavailable, solving on the main thread",A);return}let a=this.mesh.geometry,i=a.index?Int32Array.from(a.index.array):Int32Array.from({length:this.position.count},(A,c)=>c);r.onmessage=A=>{let c=A.data;if(c.type==="ready"){this.affected=c.affected,this.normal.array.set(c.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(c.type==="result"){let s=new Float32Array(c.data),h=s.length,d=this.from;if(!this.to)this.from=s.slice();else if(this.alpha===1)this.from=this.to;else{let I=this.from,w=this.to,x=this.alpha;for(let b=0;b<h;b++)I[b]+=(w[b]-I[b])*x;d=w}let g=performance.now(),p=this.lastResultAt?(g-this.lastResultAt)/1e3:0;this.lastResultAt=g,this.to=s,this.alpha=0,this.blendDt=Math.max(c.dt||0,Math.min(p,.25),.001),this.buffer=d?d.buffer:null,this.inFlight=!1,this.lastMaxStretch=c.maxStretch}},r.onerror=A=>{console.warn("cloth worker failed, solving on the main thread",A.message||A),this.worker=null,this.workerReady=!1,this.inFlight=!1};let l=Float32Array.from(this.rest),m=j5(this),u=[i.buffer,l.buffer];for(let A of m)u.push(A.keys.buffer,A.weights.buffer,A.blend.buffer,A.ids.buffer);r.postMessage({type:"init",rest:l,index:i,garments:m,dir:o.dir,top:o.top},u),this.worker=r,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+o,J5);let i=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(i&&this.ran>8)){let[l,m]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:l,adv:m,buffer:u},u?[u]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),i)return;let l=this.from,m=this.to,u=this.alpha,A=this.position.array,c=this.normal.array,s=this.affected;for(let h=0;h<s.length;h++){let d=s[h]*3,g=h*6;A[d]=l[g]+(m[g]-l[g])*u,A[d+1]=l[g+1]+(m[g+1]-l[g+1])*u,A[d+2]=l[g+2]+(m[g+2]-l[g+2])*u;let p=l[g+3]+(m[g+3]-l[g+3])*u,I=l[g+4]+(m[g+4]-l[g+4])*u,w=l[g+5]+(m[g+5]-l[g+5])*u,x=Math.sqrt(p*p+I*I+w*w)||1;c[d]=p/x,c[d+1]=I/x,c[d+2]=w/x}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let r=this.position.array,a=this.normal.array;for(let{patch:i,binding:l}of this.garments){i.step(o,t);for(let{id:m,keys:u,weights:A,blend:c}of l)for(let s=0;s<3;s++){let h=0;for(let d=0;d<4;d++)h+=(i.x[u[d]*3+s]-i.rest[u[d]*3+s])*A[d];r[m*3+s]=this.rest[m*3+s]+h*c,a[m*3+s]=this.restNormal[m*3+s]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),l2(this.normal.array,this.joined||=c2(this.rest,this.mesh.geometry.index.array))}}}function A2({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new X(.9207,.3903,0)}},a=e;function i(w,x){let b=Math.sin(w*127.1+x*311.7)*43758.5453;return b-Math.floor(b)}let l=new Float64Array(256*6).fill(NaN);function m(w,x,b){l[w]=x,l[w+1]=b,l[w+2]=i(x,b),l[w+3]=i(x+1,b),l[w+4]=i(x,b+1),l[w+5]=i(x+1,b+1)}function u(w,x){let b=((x&15)*16+(w&15))*6;return(l[b]!==w||l[b+1]!==x)&&m(b,w,x),b+2}function A(w,x){let b=Math.floor(w),E=Math.floor(x),v=w-b,f=x-E;v=v*v*(3-2*v),f=f*f*(3-2*f);let y=u(b,E),B=l[y],C=l[y+1],S=l[y+2],Q=l[y+3];return(B*(1-v)+C*v)*(1-f)+(S*(1-v)+Q*v)*f}let c=Ls.toHalfFloat;function s(){let w=0,x=0;for(;w===0;)w=Math.random();for(;x===0;)x=Math.random();return Math.sqrt(-2*Math.log(w))*Math.cos(2*Math.PI*x)}let h={x:NaN,y:NaN,z:NaN},d={dir:new Ce(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(w){let b=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*w+b*Math.sqrt(w)*s(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*w,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(w,x,b,E){return h.x=w,h.y=x,h.z=b,this.atPoint(h,E)},atPoint({x:w,y:x,z:b},E){let v=this.dir,f=w*v.x+b*v.y-this.adv,y=-w*v.y+b*v.x,B=A(f*.04,y*.1),C=A(f*.17+7.3,y*.24-3.1),S=.45+1*B+.35*(C-.5),Q=.55+.45*Math.min(Math.max((x-a+.4)/5,0),1),k=this.U*S*Q,z=(C-.5)*.45,R=Math.cos(z),T=Math.sin(z);return E.x=k*(v.x*R-v.y*T),E.y=k*(v.x*T+v.y*R),E}},g={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new Ce},uSize:{value:new Ce(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(w){this.box=w;let x=this.W*this.H;this.d=new Float32Array(x*2),this.v=new Float32Array(x*2),this.w0=new Float32Array(x);for(let b=0;b<this.H;b++)for(let E=0;E<this.W;E++)this.w0[b*this.W+E]=2*Math.PI*(1.15+.09*(A(E*.11,b*.13)-.5));this.data=new Uint16Array(x*4),this.tex=new Xo(this.data,this.W,this.H,Ho,Fo),this.tex.minFilter=this.tex.magFilter=$t,this.tex.wrapS=this.tex.wrapT=Ca,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(w.min.x,w.min.z),this.uSize.value.set(w.max.x-w.min.x,w.max.z-w.min.z)},step(w){if(!this.box)return;let{W:x,H:b,d:E,v,w0:f,data:y}=this,B=this.uSize.value.x/x,C=this.uSize.value.y/b,S=this.uMin.value.x,Q=this.uMin.value.y,k=.38,z=.7,R=.16,T=3,D=d.dir.x,M=d.dir.y,F=d.adv,L=d.U,_=.55+.45*Math.min(Math.max((a+.4-a+.4)/5,0),1),H=NaN,P=NaN,N=0,G=0,O=0,V=0,J=NaN,U=NaN,W=0,q=0,ee=0,oe=0;for(let ae=0;ae<b;ae++){let te=Q+(ae+.5)*C,$=te*M,Z=te*D;for(let ie=0;ie<x;ie++){let Ae=ae*x+ie,ne=Ae*2,ue=S+(ie+.5)*B,fe=ue*D+$-F,Se=-ue*M+Z,Ie=fe*.04,xe=Se*.1,Re=Math.floor(Ie),Me=Math.floor(xe);if(Ie-=Re,xe-=Me,Ie=Ie*Ie*(3-2*Ie),xe=xe*xe*(3-2*xe),Re!==H||Me!==P){H=Re,P=Me;let rt=u(Re,Me);N=l[rt],G=l[rt+1],O=l[rt+2],V=l[rt+3]}let se=(N*(1-Ie)+G*Ie)*(1-xe)+(O*(1-Ie)+V*Ie)*xe;if(Ie=fe*.17+7.3,xe=Se*.24-3.1,Re=Math.floor(Ie),Me=Math.floor(xe),Ie-=Re,xe-=Me,Ie=Ie*Ie*(3-2*Ie),xe=xe*xe*(3-2*xe),Re!==J||Me!==U){J=Re,U=Me;let rt=u(Re,Me);W=l[rt],q=l[rt+1],ee=l[rt+2],oe=l[rt+3]}let ce=(W*(1-Ie)+q*Ie)*(1-xe)+(ee*(1-Ie)+oe*Ie)*xe,ve=L*(.45+1*se+.35*(ce-.5))*_,ke=(ce-.5)*.45,ze=Math.cos(ke),Pe=Math.sin(ke),we=ve*(D*ze-M*Pe),qe=ve*(D*Pe+M*ze),Be=Math.sqrt(we*we+qe*qe),_e=f[Ae],j=ie>0?ne-2:ne,pe=ie<x-1?ne+2:ne,be=ae>0?ne-2*x:ne,Ge=ae<b-1?ne+2*x:ne,Qe=E[j]+E[pe]+E[be]+E[Ge]-4*E[ne],At=E[j+1]+E[pe+1]+E[be+1]+E[Ge+1]-4*E[ne+1],at=z*Be*we-_e*_e*E[ne]-2*k*_e*v[ne]+T*Qe,et=z*Be*qe-_e*_e*E[ne+1]-2*k*_e*v[ne+1]+T*At;v[ne]+=at*w,v[ne+1]+=et*w,E[ne]+=v[ne]*w,E[ne+1]+=v[ne+1]*w;let Rt=Math.sqrt(E[ne]*E[ne]+E[ne+1]*E[ne+1]);Rt>R&&(E[ne]*=R/Rt,E[ne+1]*=R/Rt),y[Ae*4]=c(E[ne]),y[Ae*4+1]=c(E[ne+1]),y[Ae*4+2]=c(Be)}}this.tex.needsUpdate=!0}},p=new Ce,I=f2(We,(w,x,b)=>(d.at(w,x,b,p),[p.x,p.y]),n?null:{url:t,dir:d.dir.toArray(),top:a,state:()=>[d.U,d.adv]});return{WIND:r,Wind:d,Grass:g,Cloth:I}}function u2({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),r=n&&n.querySelector(".pct"),a=-1,i=0,l=0,m=0,u="loading",A=h=>{if(!Number.isFinite(h))return;i=Math.max(i,Math.min(1,h));let d=i===1?100:Math.min(99,Math.round(i*100));d!==a&&(a=d,n?.report?.(d),o&&(o.style.transform="scaleX("+d/100+")"),r&&(r.textContent=d+"%"),n&&n.setAttribute("aria-valuenow",String(d)))},c=h=>{Number.isFinite(h)&&(l=Math.max(l,h),A(l))},s=h=>{clearInterval(m),m=setInterval(()=>{if(i>=h-5e-4){clearInterval(m);return}A(Math.max(l,i+(h-i)*.08))},120)};return A(.02),e(h=>{if(h.type==="progress"&&h.total)c(.02+.43*Math.min(1,h.loaded/h.total));else if(h.type==="stage"){let d={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[h.stage];d&&typeof h.frac=="number"?(clearInterval(m),c(d[0]+(d[1]-d[0])*Math.min(1,h.frac))):d&&(c(d[0]),s(h.stage==="warming"?.855:d[1]))}else h.type==="ready"&&(clearInterval(m),c(1))}),addEventListener("message",h=>{h.origin!==location.origin||h.source!==window.parent||!h.data||u==="done"||h.data.isola==="progress"&&typeof h.data.f=="number"&&c(Math.min(.99,h.data.f))}),{ready(){u!=="done"&&(u="done",clearInterval(m),t())},get state(){return u}}}var X5=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),d2=e=>Math.atan2(Math.sin(e),Math.cos(e)),h2=1.9;function m2({camera:e,canvas:t,FLY:n,moving:o,groundY:r,trunk:a,onChange:i,enabled:l}){let m={eye:.62,yawOff:null,pitch:.035},u=()=>{if(m.yawOff!==null)return m.yawOff;let _=Math.min(1,Math.max(0,(innerWidth/innerHeight-1)/1.4));return-2.65+.3*_*_*(3-2*_)},A=null,c=[],s="free",h=null,d=new r1,g=new Ce,p=new X;function I(_){_.updateWorldMatrix(!0,!1);let H=_.geometry;H.boundingBox||H.computeBoundingBox();let P=H.boundingBox.clone(),N=H.attributes.position,G=-1/0,O=new X,V=(P.max.x-P.min.x)*.2,J=(P.min.z+P.max.z)/2;if(N&&N.array)for(let ee=0;ee<N.count;ee++)O.fromBufferAttribute(N,ee),Math.abs(O.x)<V&&O.z>J&&O.y>G&&(G=O.y);Number.isFinite(G)||(G=P.min.y+(P.max.y-P.min.y)*.4);let U=_.matrixWorld.clone(),W=new X(0,G,J+(P.max.z-J)*.15).applyMatrix4(U),q=new X().setFromMatrixColumn(U,2);q.y=0,q.normalize(),A={mat:U,inv:U.clone().invert(),bb:P,seat:W,fwd:q}}function w(_,H=0){_.updateWorldMatrix(!0,!1);let P=_.geometry;P.boundingBox||P.computeBoundingBox();let N=P.boundingBox.clone();H&&N.expandByScalar(-H),c.push({inv:_.matrixWorld.clone().invert(),bb:N})}let x=new X,b=new X,E=new ft,v=new Gi,f=new X;function y(_,H,P,N,G){if(x.copy(P.origin).applyMatrix4(_),b.copy(P.direction).transformDirection(_),E.copy(H),N){let O=new X().setFromMatrixColumn(G,0).length(),V=new X().setFromMatrixColumn(G,1).length(),J=new X().setFromMatrixColumn(G,2).length();E.min.x-=N/O,E.max.x+=N/O,E.min.y-=N/V,E.max.y+=N/V,E.min.z-=N/J,E.max.z+=N/J}return v.set(x,b),v.intersectBox(E,f)?f.applyMatrix4(_.clone().invert()).distanceTo(P.origin):1/0}function B(_,H,P){if(!A||!l())return!1;let N=t.getBoundingClientRect();g.set((_-N.left)/N.width*2-1,-((H-N.top)/N.height)*2+1),e.updateMatrixWorld(),d.setFromCamera(g,e);let G=d.ray,O=A.seat.distanceTo(G.origin),V=N.height/2/Math.tan(e.fov*Math.PI/360),J=Math.max(.05,(P?14:4)*O/V),U=y(A.inv,A.bb,G,J,A.mat);if(!Number.isFinite(U))return!1;for(let W of c)if(y(W.inv,W.bb,G,0,null)<U-.3)return!1;if(a()){let W=a(),q=G.origin.x-W.x,ee=G.origin.z-W.z,oe=G.direction.x,ae=G.direction.z,te=oe*oe+ae*ae,$=2*(q*oe+ee*ae),Z=q*q+ee*ee-.6*.6,ie=$*$-4*te*Z;if(te>1e-9&&ie>0){let Ae=(-$-Math.sqrt(ie))/(2*te);if(Ae>0&&Ae<U-.3&&G.origin.y+G.direction.y*Ae<W.top)return!1}}return!0}function C(){return{pos:A.seat.clone().add(p.set(0,m.eye,0)),yaw:d2(Math.atan2(-A.fwd.x,-A.fwd.z)+u()),pitch:m.pitch}}function S(){let _=p.set(-Math.sin(n.yaw),0,-Math.cos(n.yaw)),H=A.seat.clone().applyMatrix4(A.inv),P=_.clone().transformDirection(A.inv),N=new X;A.mat.decompose(new X,new Zt,N);let G=1/0;for(let J of["x","z"])Math.abs(P[J])>1e-6&&(G=Math.min(G,((P[J]>0?A.bb.max[J]+h2/N[J]:A.bb.min[J]-h2/N[J])-H[J])/P[J]));let O=H.addScaledVector(P,G).applyMatrix4(A.mat).addScaledVector(_,.35),V=a();if(V){let J=O.x-V.x,U=O.z-V.z,W=Math.hypot(J,U);if(W<V.r+.2){let q=(V.r+.2)/Math.max(W,.001);O.x=V.x+J*q,O.z=V.z+U*q}}return O.y=Math.max(1.2,r(O.x,O.z)+1.8),{pos:O,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}function Q(_,H,P){h={from:{pos:e.position.clone(),yaw:n.yaw,pitch:n.pitch},to:_,t:0,T:H,next:P,lift:P==="seated"?Math.min(3,e.position.distanceTo(_.pos)*.06):0}}function k(_){if(!A||s==="in"||s==="seated")return;let H=C(),P=e.position.distanceTo(H.pos);s="in",i(!0),Q(H,_?0:Math.min(4.2,1.5+P/45),"seated"),_&&R(0)}function z(){s!=="seated"&&s!=="in"||(s="out",i(!1),Q(S(),1,"free"))}function R(_){if(s!=="free"){if((s==="seated"||s==="in")&&o()&&z(),n.vel.set(0,0,0),h){h.t+=_;let H=h.T>0?X5(h.t/h.T):1,P=h.from,N=h.to;e.position.lerpVectors(P.pos,N.pos,H),e.position.y+=h.lift*Math.sin(Math.PI*H),n.yaw=P.yaw+d2(N.yaw-P.yaw)*H,n.pitch=P.pitch+(N.pitch-P.pitch)*H,n.lookX=n.lookY=0,e.rotation.set(n.pitch,n.yaw,0,"YXZ"),H>=1&&(s=h.next,h=null);return}s==="seated"&&(e.position.copy(C().pos),n.pitch=Math.max(-.2,Math.min(.55,n.pitch)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let T=null,D=0,M=0,F=!1;t.addEventListener("pointerdown",_=>{_.isPrimary&&_.button===0&&(T={id:_.pointerId,x:_.clientX,y:_.clientY,t:performance.now()})}),addEventListener("pointerup",_=>{let H=T;if(T=null,!H||_.pointerId!==H.id)return;let P=_.pointerType!=="mouse",N=P?12:6;Math.hypot(_.clientX-H.x,_.clientY-H.y)>N||performance.now()-H.t>600||s==="free"&&B(_.clientX,_.clientY,P)&&k(!1)}),t.addEventListener("pointermove",_=>{if(_.pointerType!=="mouse"||_.buttons){F&&L(!1);return}let H=_.clientX,P=_.clientY,N=()=>{D=performance.now(),L(s==="free"&&B(H,P,!1))};clearTimeout(M),performance.now()-D>60?N():M=setTimeout(N,60)}),t.addEventListener("pointerleave",()=>L(!1));function L(_){_!==F&&(F=_,document.body.classList.toggle("over-bench",_))}return{addBench:I,addOccluder:w,tick:R,sit:k,stand:z,holds:()=>s!=="free",release(){s!=="free"&&(s="free",h=null,i(!1))},get state(){return s},get info(){return A&&{seat:A.seat.toArray(),fwd:A.fwd.toArray(),ground:r(A.seat.x,A.seat.z)}},LOOK:m}}function p2(e,t){let n=e.matrixWorld.clone().invert(),o=new je,r=ec(n),a=new uo,i=new ft,l=new X,m=new X,u=[],A=new WeakMap;function c(p){if(!p.isPerspectiveCamera||p.isArrayCamera||!e.visible)return 0;p.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,p.matrixWorld),l.setFromMatrixPosition(o);let I=l.z>t.z[1]?1:l.z<t.z[0]?-1:0;if(!I||l.y<.2||l.y>3.2)return 0;let w=t.z[I>0?1:0];if(Math.abs(l.z-w)>5)return 0;o.multiply(p.projectionMatrixInverse);for(let x=0;x<4;x++)if(m.set(x&1?1:-1,x&2?1:-1,-1).applyMatrix4(o),(m.z-w)*I<.1||(m.sub(l),m.z*I>=0)||(m.multiplyScalar((w-.4*I-l.z)/m.z).add(l),!(m.x>t.x[0]+.6&&m.x<t.x[1]-.6&&m.y>-.35&&m.y<3.3)))return 0;return I}function s(p){p?.visible&&(p.visible=!1,u.push(p))}function h(p,I){if(!p.visible||p.castShadow||!p.geometry.boundingBox)return;let w=A.get(p);w||(p.updateWorldMatrix(!0,!1),w=p.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,p.matrixWorld)),A.set(p,w)),(I>0?w.max.z<t.z[1]-1.5:w.min.z>t.z[0]+1.5)&&s(p)}function d(p,I,w,x,b){let E=c(p);if(E){if(s(I),b){o.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse).multiply(e.matrixWorld),a.setFromProjectionMatrix(o);let v=t.z[E>0?1:0],f=(y,B)=>{!y.visible||!y.geometry.boundingBox||(i.copy(r.local(y,B)),E>0?i.min.z=Math.max(i.min.z,v-.45):i.max.z=Math.min(i.max.z,v+.45),(i.isEmpty()||!a.intersectsBox(i))&&r.omit(y))};for(let{mesh:y,drift:B}of b)f(y,B);for(let y of w)f(y.mesh,1.05);for(let y of x)for(let B of y.meshes)f(B,1.05);return}for(let v of w)h(v.mesh,E);for(let v of x)for(let f of v.meshes)h(f,E)}}function g(){for(r.end();u.length;)u.pop().visible=!0}return{covered:c,begin:d,end:g}}var $5="6.0.21",Z5="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function g2(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var E2=typeof window>"u";function ey(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),r=n?parseInt(n[1],10):void 0,a=o?parseInt(o[1],10):void 0;return r!==void 0&&a!==void 0?r>=7&&a>r?a:r:r??a}var hr=(()=>{if(E2)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),r=t==="iPad"||t==="MacIntel"&&n>0,a=/android/i.test(e),i=ey(e,o||r);return{isIpad:r,isMobile:a||o||r,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:i}})(),v2=34962;function ty(e,t,n){if(!n)return[t];let o="801621810",r="8016218135",a="80162181161",i=hr?.isIpad?[["a7",a,12],["a8",r,15],["a8x",r,15],["a9",r,15],["a9x",r,15],["a10",r,15],["a10x",r,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",a,12],["a8",r,12],["a9",r,15],["a10",r,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(hr?.iOSVersion!==void 0&&hr.iOSVersion>=14)){let l=ay(e);if(l==="80162181255")i=i.filter(([,,m])=>m>=14);else{let m=i.filter(([,u])=>u===l);m.length&&(i=m)}}return i=ry(i,hr?.iOSVersion,!!hr?.isIpad),i.map(([l])=>`apple ${l} gpu`)}var oy=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function ny(e,t){let n=oy.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function ry(e,t,n){if(!t)return e;let o=ny(t,n);return o?e.filter(([r])=>{if(r.startsWith("m"))return!0;let a=/^a(\d+)/.exec(r);return a?parseInt(a[1],10)>=o:!0}):e}function ay(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let r=e.createBuffer();e.bindBuffer(v2,r),e.bufferData(v2,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let a=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(a,3,5126,!1,0,0),e.enableVertexAttribArray(a),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let i=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,i),e.deleteProgram(o),e.deleteBuffer(r),i.join("")}function sy(e,t,n){return t==="apple gpu"?ty(e,t,n):[t]}function bi(e){"@babel/helpers - typeof";return bi=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},bi(e)}function iy(e,t){if(bi(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(bi(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function cy(e){var t=iy(e,"string");return bi(t)=="symbol"?t:t+""}function ly(e,t,n){return(t=cy(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var x2=class extends Error{constructor(...e){super(...e),ly(this,"name","OutdatedBenchmarksError")}};function fy(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var zf=[],y2=[];function Ay(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,r=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(r-1);)o--,r--;let a=0;for(;a<o&&e.charCodeAt(a)===t.charCodeAt(a);)a++;if(o-=a,r-=a,o===0)return r;let i,l=0,m,u,A=0,c=0;for(;A<o;)y2[A]=e.charCodeAt(a+A),zf[A]=++A;for(;c<r;)for(i=t.charCodeAt(a+c),m=c++,l=c,A=0;A<o;A++)u=i===y2[A]?m:m+1,m=zf[A],l=zf[A]=m>l?u>l?l+1:u:u>m?m+1:u;return l}function uy(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function dy(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function hy(e){return e!=null}var b2=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:r=!1,benchmarksURL:a=`https://unpkg.com/@pmndrs/detect-gpu@${$5}/dist/benchmarks`}={})=>{let i={},l=!1;if(E2)return{tier:0,type:"SSR"};let{isIpad:m=!!hr?.isIpad,isMobile:u=!!hr?.isMobile,screenSize:A=window.screen,loadBenchmarks:c=async v=>{let[f,...y]=await fetch(`${a}/${v}`).then(B=>B.json());if(parseInt(f.split(".")[0],10)<4)throw new x2("Detect GPU benchmark data is out of date. Please update to version 4x");return y}}=n,{renderer:s}=n,h=v=>{let f=u?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let y of f)if(v.includes(y))return y};async function d(v){let f=h(v);if(!f)return;let y=`${u?"m":"d"}-${f}${m?"-ipad":""}.json`,B=i[y]=i[y]??c(y),C;try{C=await B}catch(P){if(P instanceof x2)throw P;l=!0;return}let S=fy(v),Q=C.filter(([,P])=>P===S);Q.length||(Q=C.filter(([P])=>P.includes(v)));let k=Q.length;if(k===0)return;let z=uy(v),[R,,,,T]=k>1?Q.map(P=>[P,Ay(z,P[2])]).sort(([,P],[,N])=>P-N)[0][0]:Q[0],D=Number.MAX_VALUE,M,{devicePixelRatio:F}=window,L=A.width*F*A.height*F;for(let P of T){let[N,G]=P,O=N*G,V=Math.abs(L-O);V<D&&(D=V,M=P)}if(!M)return;let[,,_,H]=M;return[D,_,R,H]}let g=(v,f,y,B,C)=>({device:C,fps:B,gpu:y,isMobile:u,tier:v,type:f}),p,I="";if(s)s=g2(s),p=[s];else{let v=o||dy(hr?.isSafari12,r);if(!v)return g(0,"WEBGL_UNSUPPORTED");let f=hr?.isFirefox?null:v.getExtension("WEBGL_debug_renderer_info");if(s=f?v.getParameter(f.UNMASKED_RENDERER_WEBGL):v.getParameter(v.RENDERER),!s)return g(1,"FALLBACK");I=s,s=g2(s),p=sy(v,s,u)}if(!u&&s==="apple gpu")return g(w2(60,t),"BENCHMARK","apple m-series",60);let w=(await Promise.all(p.map(d))).filter(hy).sort(([v=Number.MAX_VALUE,f],[y=Number.MAX_VALUE,B])=>v===y?f-B:v-y);if(!w.length){let v=s.replace(/,/g,""),f=Z5.find(y=>v.includes(y));return f?g(0,"BLOCKLISTED",f):l?g(1,"BENCHMARK_FETCH_FAILED",`${s} (${I})`):g(1,"FALLBACK",`${s} (${I})`)}let[,x,b,E]=w[0];return x===-1?g(0,"BLOCKLISTED",b,x,E):g(w2(x,u?e:t),"BENCHMARK",b,x,E)};function w2(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var _f=5e4,B2=e=>e.isInterleavedBufferAttribute?e.data:e,Lf=e=>{let t=e.getWorldScale(new X);return Math.max(t.x,t.y,t.z)||1};function I2(e,t){let n=new Set;for(let r of t){for(let a of Object.values(r.geometry.attributes))n.add(B2(a));r.geometry.index&&n.add(r.geometry.index)}let o=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(a=>n.has(B2(a)))&&o.push(r)}),o}function C2(e,t,{workerUrl:n,ratio:o=.2,error:r=.03,far:a=null,farOnly:i=[],keep:l=new Set}){return new Promise((m,u)=>{let A;try{A=new Worker(n,{type:"module"})}catch(p){u(p);return}let c=[],s=performance.now(),h=0,d=(p,I,w,x)=>{let b=p.geometry,E=b.index,v=b.attributes.position;if(!E||!E.array||!v||b.groups.length)return;let f=v.count,y=new Float32Array(f*3);for(let C=0;C<f;C++)y[C*3]=v.getX(C),y[C*3+1]=v.getY(C),y[C*3+2]=v.getZ(C);let B=new Uint32Array(E.array);c.push({id:h,o:p,level:I,before:B.length/3,n:f}),A.postMessage({id:h++,index:B,positions:y,target:Math.max(3,Math.floor(B.length*w/3)*3),error:x/Lf(p),lock:I==="near"},[B.buffer,y.buffer])};for(let p of e)d(p,"near",p.userData.lightenRatio||o,p.userData.lightenError||r),a&&d(p,"far",a.ratio,a.error);if(a)for(let p of i)d(p,"far",a.ratio,a.error);if(!c.length){A.terminate(),m([]);return}let g=new Map;A.onerror=p=>{A.terminate(),u(p.error||new Error(p.message))},A.onmessage=({data:{id:p,index:I}})=>{if(g.set(p,I),g.size<c.length)return;A.terminate();for(let b of t)b.geometry.dispose();let w=new Map;for(let b of c){let E=g.get(b.id),v=new Ee(b.n<=65536?new Uint16Array(E):E,1),f=b.o.userData.lod||(b.o.userData.lod={near:b.o.geometry.index,far:null,on:"near"});b.level==="near"?(b.o.geometry.setIndex(v),f.near=v):f.far=v;let y=w.get(b.o)||w.set(b.o,[b.o.name,b.before,b.before,b.before]).get(b.o);y[b.level==="near"?2:3]=E.length/3}for(let b of t)l.has(b.geometry)||Fa(b,new Set);let x=[...w.values()];x.forEach(b=>b.push(Math.round(performance.now()-s))),m(x)}})}function S2(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,r=new Float32Array(o*3);for(let a=0;a<o;a++)r[a*3]=n.getX(a),r[a*3+1]=n.getY(a),r[a*3+2]=n.getZ(a);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n:o,scale:Lf(t)}})}function M2(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:r=null}){return new Promise((a,i)=>{let l;try{l=new Worker(t,{type:"module"})}catch(s){i(s);return}let m=performance.now(),u=new Map,A=[];for(let s of e)if(s.before=s.index.length/3,A.push({j:s,ratio:n,error:o}),r)for(let h of r.errors)A.push({j:s,ratio:0,error:h,fine:!0});let c=A.length;if(!c){l.terminate(),a([]);return}l.onerror=s=>{l.terminate(),i(s.error||new Error(s.message))},l.onmessage=({data:{id:s,index:h}})=>{let{j:d,error:g,fine:p}=A[s],I=new Ee(d.n<=65536?new Uint16Array(h):h,1),w=u.get(d)||u.set(d,[d.o.name,d.before,0]).get(d),x=d.o.userData.lod||(d.o.userData.lod={near:d.o.geometry.index,far:null,on:"near"});if(p?((w.fine||={})[g]=h.length/3,h.length<x.near.count/2&&((x.fine||=[]).push({error:g,index:I}),x.fine.sort((b,E)=>b.error-E.error))):(x.far=I,w[2]=h.length/3),--c===0){if(l.terminate(),r)for(let{o:E}of e){let{near:v,fine:f}=E.userData.lod;f&&py(E,r.moving.includes(E)?f.at(-1).index:v)}let b=[...u.values()];b.forEach(E=>E.push(Math.round(performance.now()-m))),a(b)}},A.forEach(({j:s,ratio:h,error:d},g)=>{let p=A[g+1]?.j!==s,I=p?s.index:s.index.slice(),w=p?s.positions:s.positions.slice();l.postMessage({id:g,index:I,positions:w,target:Math.max(3,Math.floor(s.before*h)*3),error:d/s.scale,lock:!1},[I.buffer,w.buffer]),p&&(s.index=s.positions=null)})})}var my=e=>{let t=e.getWorldScale(new X),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function Ff(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,r=a=>{let i=new Float32Array(o*a.itemSize);for(let l=0,m=0;l<o;l++)for(let u=0;u<a.itemSize;u++)i[m++]=a.getComponent(l,u);return i};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:r(n.attributes.position),scale:Lf(t),stretch:my(t),attributes:Object.keys(n.attributes).filter(a=>a!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(a)).map(a=>({name:a,size:n.attributes[a].itemSize,array:r(n.attributes[a])}))}})}function Hf(e,t=3e3,n=()=>!1){let o=new Map,r=[];return e.traverse(a=>{a.isMesh&&o.set(a.geometry,(o.get(a.geometry)||0)+1)}),e.traverse(a=>{let i=a.geometry;!a.isMesh||!a.frustumCulled||/grass/.test(a.name)||a.isSkinnedMesh||a.isInstancedMesh||a.isBatchedMesh||i.isInstancedBufferGeometry||Array.isArray(a.material)||!i.index||(a.userData.lod?.near||i.index).count<t*3||i.groups.length||i.morphAttributes.position||i.drawRange.start||i.drawRange.count!==1/0||a.onBeforeRender!==Ra.prototype.onBeforeRender||o.get(i)>1||i.userData.dynamic||a.userData.dynamic||a.userData.lod?.fine||Object.values(i.attributes).some(l=>l.isInstancedBufferAttribute||l.usage===Ma)||n(a)||r.push(a)}),r}function Q2(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((r,a)=>{if(!e.length){r([]);return}let i;try{i=new Worker(t,{type:"module"})}catch(c){a(c);return}let l=[],m=performance.now(),u=0,A=()=>{let{o:c,index:s,positions:h,attributes:d,scale:g,stretch:p}=e[u];i.postMessage({mesh:{index:s,positions:h,attributes:d,scale:g,stretch:p,errors:n,keep:c.userData.keepThin??.5}})};i.onerror=c=>{i.terminate(),a(c.error||new Error(c.message))},i.onmessage=({data:c})=>{let s=e[u],h=s.o.userData.lod||={near:s.o.geometry.index,far:null,on:"near"},d=h.near.count,g=[s.o.name,s.index.length/3,d/3];c.forEach((p,I)=>{p.length>d/1.5||(d=p.length,g.push(d/3),(h.fine||=[]).push({error:n[I],index:new Ee(s.n<=65536?new Uint16Array(p):p,1)}))}),l.push(g),o(s),s.index=s.positions=s.attributes=null,++u<e.length?A():(i.terminate(),l.ms=Math.round(performance.now()-m),r(l))},A()})}function py(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function da({at:e=80,back:t=65}){let n=[],o=new X,r=new X;function a(s){s.geometry.boundingSphere||s.geometry.computeBoundingSphere(),n.push(s)}let i=!1;function l(s){i=!1;for(let h of n){let d=h.userData.lod;if(!d||!d.far)continue;o.copy(h.geometry.boundingSphere.center).applyMatrix4(h.matrixWorld),h.getWorldScale(r);let g=o.distanceTo(s.position)-h.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);d.on==="near"&&g>e?(h.geometry.setIndex(d.far),d.on="far",i=!0):d.on==="far"&&g<t&&(h.geometry.setIndex(d.near),d.on="near",i=!0)}}function m(s){return l(s),i}function u(){for(let s of n){let h=s.userData.lod;h&&h.far&&h.on==="near"&&s.geometry.setIndex(h.far)}}function A(){for(let s of n){let h=s.userData.lod;if(h&&h.far&&h.on==="near"){let d=h.drawn||h.near;s.geometry.index!==d&&s.geometry.setIndex(d)}}}function c(s,h,d=1/3){for(let g of n){let p=g.userData.lod;if(!p.fine)continue;o.copy(g.geometry.boundingSphere.center).applyMatrix4(g.matrixWorld),g.getWorldScale(r);let I=o.distanceTo(s.position)-g.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),w=p.on==="far"?p.far:p.near;for(let{error:x,index:b}of p.fine)b.count<w.count&&I>(p.drawn===b?.9:1)*x*h/d&&(w=b);p.drawn=w,g.geometry.index!==w&&g.geometry.setIndex(w)}}return{add:a,update:m,meshes:n,mirror:u,main:A,eye:c}}var yr=typeof WebAssembly=="object"&&Z0.supported,yn=yr?Z0:Go;yr||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var sn="v760",eA="v399",W2,gy=new Promise(e=>{W2=e}),ht=new URLSearchParams(location.search).has("dev");ht&&document.body.classList.add("dev");var O2=Promise.resolve(Vh).then(iu),$e=new URLSearchParams(location.search),Nr=matchMedia("(hover: none) and (pointer: coarse)").matches,dt={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=dt;dt.slim=A1;var He=(()=>{try{return new qA({powerPreference:Nr?"high-performance":"default",antialias:$e.has("aa"),preserveDrawingBuffer:$e.has("capture")})}catch(e){throw ur("This browser could not start WebGL 2 for the island."),e}})();He.debug.checkShaderErrors=ht;var{WORLD_URL:U2,GLB_URL:q2,GLB_ABS:Of,GLB_BYTES:T2,MEADOW_URL:vy,MEADOW_ABS:V2,MEADOW_SOURCE:tA,MEADOW_REST_URL:xy,MEADOW_REST_ABS:K2}=T1($e,ht,Nr&&yr);window.WORLD_URL=U2;Nr&&Qf(He,4);i1(He,{size:Nr?512:1024});var F0=u2({onReport:Yh,onEnd:()=>{wn.readyAt||(wn.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),Kc?1800:300)}}),yy=performance.now(),Y2=(async()=>{let e=Kc?await jh(Of,sn,T2):null;return oc({url:q2,abs:Of,blob:e,size:T2,cache:!U2&&!ht&&!e?"background":!1},(t,n)=>no({type:"progress",loaded:t,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),ur("The island could not load."),null));Ym(He);He.shadowMap.enabled=!0;He.shadowMap.type=gA;var vr=!Nr&&!$e.get("tier")&&!$e.has("capture")?await b2({glContext:He.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,oA=!!(vr&&vr.type==="BENCHMARK"&&vr.tier<=1),wy=oA||!yr;yr||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");vr&&console.info(`gpu: ${vr.gpu||"?"} rank ${vr.tier} (${vr.type})${vr.fps?" (~"+vr.fps+" fps in the table)":""}${oA?" - the light tier":""}`);var j2=!1,bn=Pp({renderer:He,q:$e,touchFirst:Nr,dev:ht,knobs:dt,mirrorTarget:()=>Un&&Un.getRenderTarget(),onDprChange:()=>{j2&&jo.resize()},light:wy,hooks:{samples:e=>{let t=jo.samples;return jo.setSamples(e),t},kuwHalf:e=>{let t=jo.kuwaharaHalf;return jo.setKuwaharaHalf(e),t},bladeNear:e=>{let t=_0.value;return _0.value=e,tl({near:e,far:fA.value,from:Ti.value.x,to:Ti.value.y,feet:AA.value}),t}}}),Le=bn.memory,wn=bn.TIER;Le&&Qf(He,4);window.TIER=wn;window.applyDpr=bn.applyDpr;Object.assign(He.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});He.setDrawingBufferSize(innerWidth,innerHeight,bn.fitDpr(bn.dpr));addEventListener("resize",bn.requestResize);He.toneMapping=IA;He.outputColorSpace=yo;document.getElementById("app").appendChild(He.domElement);var Oe=new ka;$e.has("noorder")||_m(We,He,Oe);var Uf=null,Lo=km(),J2=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:Mi?.from(e.position)?Mi:null},Ey=wm(Oe,ln,dt,J2,()=>Kf,Lo,e=>dt.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>Uf?.from(e.position)?Uf:null);Oe.background=new st("#8b95ab");Oe.fog=new VA("#98a0b2",900,3400);var X2={value:null},H0={value:new X(.84,.242,.485).normalize()},nA={value:1},xa=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+sn)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);let t=await e.arrayBuffer(),o=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o)).replace(/\0+$/,"")),a=(m,u)=>{let A=new Int16Array(t,u,m.count),c=new Float32Array(m.count);for(let s=0;s<m.count;s++)c[s]=A[s]/r.scale;return{N:m.N,x0:m.x0,z0:m.z0,cw:m.cw,ch:m.ch,h:c}},i=4+o,l=i+r.island.count*2;return{island:a(r.island,i),ground:a(r.ground,l),profile:r.profile}}).catch(e=>{throw ur("The island could not load."),e});Uf=Hm(xa.island);var Ms={...xa.profile,originalGround:xa.ground},bo=fh?hh(xa.island,.02,{trunk:tr}):null,$2=Ms.offsets[de.nodes.house],Ue={state:"idle",pending:!1,door:null,load:()=>{}},po={value:1};for(let e of Object.values(Vc.views))for(let t of["eye","target"])e[t][1]+=$2;var va=[],N0={value:new Hs().load("./interior-warm.webp?v="+eA)};Le&&(N0.value.userData.halved=!0);va.push(N0.value);N0.value.colorSpace=yo;var _i=$e.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,by=!Le&&(!_i||ht||$e.has("capture")),xr=uu({scene:Oe,build:eA,phone:Le&&!(ht&&$e.get("phonesky")==="0"),visibleSun:H0,visibleSunOn:nA,billow:by,still:_i,halve:e=>{Le?tc(e,1024):ht&&$e.get("sky")==="half"&&tc(e,1024)}});va.push(xr.panoTex);xr.billowTex&&va.push(xr.billowTex);X2.value=xr.panoTex;window.SKY=xr;var Z2=s2({canvas:He.domElement}),{camera:Te,controls:rA,heroFov:eg,HORIZON:By,applyHorizon:tg,LOOKAT:aA,setCamMode:og,restoreHero:sA,restoreDefault:ng}=Z2,iA=e=>(...t)=>(ya.release(),e(...t));window.LOOKAT=iA(aA);window.restoreHero=iA(sA);window.restoreDefault=iA(ng);var{COLLIDE:On,groundY:go,registerBox:D2,registerLine:Iy,buildGroundGrid:Cy,collideCamera:rg}=Hp({camera:Te,grid:xa.island}),D0=Jm({groundY:go});window.COLLIDE=On;window.groundY=go;var En=Np({camera:Te,controls:rA,groundY:go,locked:()=>Ue.pending,canvas:He.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),turnEl:document.getElementById("turn"),collideCamera:e=>{ya.holds()||rg(e)},fov0:eg(innerWidth/innerHeight),touchFirst:Nr,onHeroKey:()=>{ya.release(),sA()}});Z2.bindFly(En);var{FLY:Bn,MOVE:qf,fly:ag,walk:sg}=En;await new Promise(e=>setTimeout(e,0));var bs=Ju({scene:Oe,camera:Te,groundY:go,still:_i,lightTier:Le,wind:()=>so.gust.value});window.LIFE=bs;await new Promise(e=>setTimeout(e,0));var z0=ed({scene:Oe,camera:Te,groundY:go,obstacles:On,still:_i,visitsAllowed:()=>!window.HOUSE_WALK?.walking&&!ao?.busy&&F0.state==="done"});window.SONGBIRD=z0;window.MOVE=qf;var ya=m2({camera:Te,canvas:He.domElement,FLY:Bn,groundY:go,trunk:()=>On.trunk,moving:()=>En.KEYS.w||En.KEYS.a||En.KEYS.s||En.KEYS.d||!!(qf.f||qf.r),enabled:()=>F0.state==="done"&&Bn.on&&!Ue.pending,onChange:e=>document.body.classList.toggle("seated",e)});ht&&(window.OPENING=F0,window.SEAT=ya);var Es=[],Si=[],Yo=[],Vf,Kf=[],Mi=null,w0=null,Fr=da({at:38,back:32}),M0=da({at:54,back:51}),Yf=da(Le?{at:45,back:40}:{at:90,back:80}),Gn=Le&&yr&&!$e.has("fulldetail")?[]:null,Bi=Le&&yr&&!$e.has("fulldetail"),pa=!Le&&yr&&!(ht&&$e.get("mirrorlod")==="0")?[]:null,Sy=[.003,.01],jf=pa?da({at:1/0,back:-1/0}):null,cA=Le&&!$e.has("fullmeadow"),vn=[],Un=null,Qi=null,ig=wc(2.45,Ms),{WIND:so,Wind:ki,Grass:Bo,Cloth:wt}=A2({islandTop:ig,clothWorkerUrl:new URL("./cloth-worker.js?v="+sn,import.meta.url).href,syncCloth:$e.has("syncCloth"),field:Le?[96,48]:[160,80]}),lA=Xu({scene:Oe,camera:Te,wind:so,still:_i});Le&&vn.push(lA.mesh);window.SMOKE=lA;var{Tree:io,TREE_VOLUME:E0,LEAF_CUTOUT:z2,BARK_DECL:My,BARK_GIRTH:Qy,bleedLeafAtlas:Ry}=$p({wind:()=>ki,collide:On}),ky=fetch("./crown.bin?v="+sn).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),Ty=fetch("./tree-foot.bin?v="+sn).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),Dy={value:new st(.269,.1863,.1262)},_2=null,mr=null,Qs=Um(Le?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),fA={value:Le?.06:.25},Ti={value:new Ce(Le?6:5,Le?60:38)},_0={value:Le?.24:1},cg={value:Le?2.04:1e3},AA={value:Le?.3:0};tl({near:_0.value,far:fA.value,from:Ti.value.x,to:Ti.value.y,feet:AA.value});var Q0=Le?qm({near:.6,far:.3,from:40,to:90}):null,pr=Le?da({at:80,back:65}):null,R0=Le?da({at:1/0,back:-1/0}):null,Ii=null;window.CROWN=mr;var Hr={level:{value:.02}};lm(O2,Hr.level);var b0=new ft,Gt=H0,St={map:{value:null},matrix:{value:new je},size:{value:new Ce(2048,2048)},on:{value:0},lite:{value:Le&&!$e.has("fulldetail")&&!(ht&&$e.get("shlite")==="0")?1:0}},lg={value:0},L0={value:1},uA={value:Le?.35:.25},Di={c:{value:new X},h:{value:new X(1,1,1)}},dA=Cu(He,Di,{pairs:Le?7:10,reach:Le?4.2:5.4,points:Le,sync:$e.has("capture")});$e.get("sward")==="0"&&(zt.on=!1);var Bs=null;ht&&(window.SWARD_AT=dA);var xn={c:{value:new bt(0,0,1,0)},half:{value:new Ce(0,0)},hc:{value:new bt(0,0,1,0)},hh:{value:new Ce(0,0)}};function zy(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],r=e.x+1.75,a=e.z+4.387,i=r*n[0]+a*n[1],l=r*o[0]+a*o[1],m=t.max.y-t.min.y,u=Math.min(1,Math.max(0,(e.y-t.min.y)/m)),A=(x,b,E)=>{let v=Math.min(1,Math.max(0,(E-x)/(b-x)));return v*v*(3-2*v)},c=i/6.87,s=l/4.63,h=x=>Math.min(1.2,Math.max(-1.2,x)),d=-.16*(1-c*c)*A(.45,1,u)+.045*Math.sin(c*5.1+1.3)*A(.4,.62,u),g=.055*u*(.6+.4*Math.sin(c*2.3+.7))*h(s),p=.04*u*(.6+.4*Math.sin(s*2.9+2.1))*h(c),I=o[0]*g+n[0]*p+.018*Math.sin(e.y*1.7+i*.9)*u,w=o[1]*g+n[1]*p+.018*Math.sin(e.y*1.3+l*1.1)*u;return new X(I,d,w)}var _y={value:Dr.points.slice(0,-1).map((e,t)=>new bt(...e,...Dr.points[t+1]))},Ly=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${ai}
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
  const float ISLAND_TOP = ${ig.toFixed(2)};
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
`,L2=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW;
`,Fy=`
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
  #endif`,Hy="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function ha(e,t,n=!1,o=[1,1,1],r=!1,a=!1,i=!1,l=null){let[m,u,A]=o.map(c=>c.toFixed(4));e.onBeforeCompile=c=>{(t==="blade"||t==="tree")&&(c.uniforms.uGardenBrush=ho()),c.uniforms.uWt=so.t,t==="blade"&&(c.uniforms.uWindMean=so.spd,c.uniforms.uGustDir=so.gust,c.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+c.vertexShader),t==="tree"&&l&&Object.assign(c.uniforms,l),c.uniforms.uMirror=lg,c.uniforms.uLod=L0,c.uniforms.uLodFar=fA,c.uniforms.uLodNear=_0,c.uniforms.uLodFeet=AA,c.uniforms.uLodRamp=Ti,c.uniforms.uWidenMax=cg,c.uniforms.uMirrorKeep=uA,c.uniforms.uMirrorScale=u1,c.uniforms.uStepC=xn.c,c.uniforms.uStepHalf=xn.half,c.uniforms.uHouseC=xn.hc,c.uniforms.uHouseHalf=xn.hh,bo&&(t==="blade"||t==="petal")&&(Object.assign(c.uniforms,bo.uniforms),c.vertexShader=Tr+sr+c.vertexShader,c.fragmentShader=Tr+sr+c.fragmentShader),t==="tree"&&(c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(c.vertexShader=Hd+c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(c.vertexShader=td+c.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*branchRotation(_bmeta,.55)*branchRotation(_smeta,.85)*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(c.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+c.vertexShader),t==="petal"&&n&&(c.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+c.vertexShader),t==="petal"&&a&&(c.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+c.fragmentShader.replace("#include <map_fragment>",""),c.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+c.vertexShader,c.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+c.vertexShader),t==="blade"&&r&&(c.vertexShader=`#define HAS_PHASE
#ifndef SWARD
attribute float _phase;
#endif
`+c.vertexShader),t==="blade"&&a&&i?(c.vertexShader=`#define HAS_ROOT
#define ROOT_REL
#ifndef SWARD
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#endif
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+c.vertexShader,c.uniforms.uRootC=Di.c,c.uniforms.uRootH=Di.h,c.vertexShader=c.vertexShader.replace("attribute float _height;",`#ifndef SWARD
attribute vec4 _height4;
#endif
#define _height (_height4.x)`).replace("#include <color_vertex>",`#ifdef SWARD
 swardPoint();
 vColor = swTint;
#else
#include <color_vertex>
#endif`),c.vertexShader=`#define SWARD_SCALE vec3(${m}, ${u}, ${A})
`+Bu+c.vertexShader,c.uniforms.uSward=zt.uniform):t==="blade"&&a&&(c.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+c.vertexShader),c.uniforms.uGrassLean=Bo.uLean,c.uniforms.uGrassFlut=Bo.uFlut,c.uniforms.uGrassTex=Bo.uTex,c.uniforms.uGrassMin=Bo.uMin,c.uniforms.uGrassSize=Bo.uSize,c.uniforms.uTrunk=io.uTrunk,c.uniforms.uBranch=io.uBranch,c.uniforms.uTreeBase=io.uBase,c.uniforms.uTreeH=io.uHeight,c.uniforms.uFlutter=io.uFlutter,c.uniforms.uTreeC=io.uCentre,c.uniforms.uTreeW=io.uWidth,c.uniforms.uLeafScale=Qs.uniforms.uLeafScale,c.uniforms.uShMatrix=St.matrix,c.uniforms.uShMap=St.map,c.uniforms.uShSize=St.size,c.uniforms.uShOn=St.on,c.uniforms.uShLite=St.lite,(t==="blade"||t==="petal")&&(Object.assign(c.uniforms,D0.uniforms),c.vertexShader=`#define HAS_PART
`+a0()+c.vertexShader),t==="blade"&&(c.uniforms.uBladeSun=Gt,c.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+L2+si+c.vertexShader,c.fragmentShader=L2+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+c.fragmentShader),t!=="tree"&&(c.uniforms.uRearEntry=_y,c.uniforms.uRearEntryBounds={value:new bt(Math.min(...Dr.points.map(s=>s[0]))-.6,Math.min(...Dr.points.map(s=>s[1]))-.6,Math.max(...Dr.points.map(s=>s[0]))+.6,Math.max(...Dr.points.map(s=>s[1]))+.6)},c.vertexShader=`uniform vec4 uRearEntry[8];
`+c.vertexShader,c.fragmentShader=`uniform vec4 uRearEntry[8]; uniform vec4 uRearEntryBounds; varying vec2 vEntryRest; varying float vBladeH;
`+c.fragmentShader.replace("#include <alphatest_fragment>",`


        if(all(greaterThan(vEntryRest,uRearEntryBounds.xy)) && all(lessThan(vEntryRest,uRearEntryBounds.zw))) {
        float entryDistance=1000.0;
        for(int i=0;i<8;i++) {
          vec2 a=uRearEntry[i].xy,b=uRearEntry[i].zw,v=b-a;
          float t=clamp(dot(vEntryRest-a,v)/max(dot(v,v),.00001),0.0,1.0);
          entryDistance=min(entryDistance,length(vEntryRest-(a+t*v)));
        }
        ${t==="petal"?"if(entryDistance<.46) discard;":""}
        }
        ${t==="petal"&&bo?`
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
        #include <alphatest_fragment>`),c.fragmentShader=So+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${Fy}
         ${Hy}
         `:""} {
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); }`)),c.vertexShader=Ly+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${m}, ${u}, ${A}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${u};
        #endif
        transformed += _root3 / vec3(${m}, ${u}, ${A});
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
                   transformed+=right*(sign(uv.x-.5)*halfWidth)/vec3(${m},${u},${A});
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
                 vec2 dsp = dspW / vec2(${m}, ${A});`:`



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
                 transformed.x += fromRoot.x / ${m};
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
                 vec2 dsp = dspW / vec2(${m}, ${A});`}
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
      }`)},(t==="blade"||t==="petal"&&a)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}function Ny(e,t,n){let o=e.geometry,r=o.attributes._height,a=o.attributes.position;if(r&&!o.userData.bladeRestBaked){let l=e.matrixWorld.elements,m=a.count,u=[];for(let g=0;g<8;g++){let p=t[g],I=t[g+1];u.push(p&&I?[p[0],p[1],I[0],I[1]]:[0,0,0,0])}let A=(g,p,I)=>{let w=Math.min(Math.max((I-g)/(p-g),0),1);return w*w*(3-2*w)},c=1/n.y,s=performance.now(),h=a.array,d=r.array;for(let g=0;g<m;g++){let p=h[g*3],I=h[g*3+1],w=h[g*3+2],x=l[0]*p+l[4]*I+l[8]*w+l[12],b=l[2]*p+l[6]*I+l[10]*w+l[14],E=Math.min(Math.max(d[g],0),1),v=1e3;for(let[T,D,M,F]of u){let L=M-T,_=F-D,H=Math.min(Math.max(((x-T)*L+(b-D)*_)/Math.max(L*L+_*_,1e-5),0),1),P=x-(T+H*L),N=b-(D+H*_);v=Math.min(v,Math.hypot(P,N))}let f=1-A(.3,1.05,v),y=E*.72*.78*f;E*=1-.78*f;let B=x+1.75014,C=b+4.38657,S=B*.6436-C*.7654,Q=-B*.7654-C*.6436,k=Math.max(Math.abs(S)-6.45,0),z=Math.max(Math.abs(Q)-4.26,0),R=1-A(.25,2.4,Math.hypot(k,z));y+=E*.72*.43*R,E*=1-.43*R,h[g*3+1]=I-y*c,d[g]=E}a.needsUpdate=!0,r.needsUpdate=!0,o.userData.bladeRestBaked=!0,console.info(`blades: rest-pose corridor + foundation baked into ${m} verts in ${(performance.now()-s).toFixed(0)} ms`)}for(let l of["normal","uv","_flower_flex"])o.attributes[l]&&o.deleteAttribute(l);let i=o.attributes.color;if(i&&i.array instanceof Float32Array){let l=new Uint8Array(i.count*i.itemSize);for(let m=0;m<l.length;m++)l[m]=Math.round(Math.min(Math.max(i.array[m],0),1)*255);o.setAttribute("color",new Ee(l,i.itemSize,!0))}}function Py(e){let t=e.geometry.userData.bladeChunks,n=e.geometry.index;if(!t||t.length<2||!n)return[e];let o=e.geometry,r=o.attributes.position,a=n.array,i=new X,l=t.map(u=>{let A=new Je;for(let[s,h]of Object.entries(o.attributes))A.setAttribute(s,h);A.setIndex(new Ee(a.subarray(u.start,u.start+u.count),1));let c=new ft;if(o.userData.meadowRepack&&u.min&&u.max)c.min.set(...u.min).divide(e.scale),c.max.set(...u.max).divide(e.scale);else for(let s=u.start;s<u.start+u.count;s++)c.expandByPoint(i.fromBufferAttribute(r,a[s]));return A.boundingBox=c,A.boundingSphere=c.getBoundingSphere(new eo),A.userData=o.userData,A});e.geometry=l[0],o.setIndex(null);for(let u of Object.keys(o.attributes))o.deleteAttribute(u);let m=[e];for(let u=1;u<l.length;u++){let A=new ye(l[u],e.material);A.name=e.name+"_c"+u,A.userData=e.userData,A.castShadow=e.castShadow,A.receiveShadow=e.receiveShadow,e.parent.add(A),A.position.copy(e.position),A.quaternion.copy(e.quaternion),A.scale.copy(e.scale),Es.push(A),m.push(A)}return console.info(`blades: split into ${l.length} frustum-culled chunks`),m}var zi=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));yn.useWorkers?.(zi);var Jf=1,Gy=()=>{Jf++===0&&yn.useWorkers?.(zi);let e=!0;return()=>{e&&--Jf===0&&yn.useWorkers?.(0),e=!1}},fg=new MessageChannel,Ag=[];fg.port1.onmessage=()=>Ag.shift()();var gr=()=>new Promise(e=>{Ag.push(e),fg.port2.postMessage(0)}),Xf=0,Wn=async e=>{performance.now()-Xf<4||(e&&no(e),await gr(),Xf=performance.now())},Xe={t0:yy};if(ht){let e=(t,n,o)=>{let r=t[n];r&&(t[n]=function(...a){let i=performance.now();Xe[o+"First"]||(Xe[o+"First"]=i),Xe[o+"N"]=(Xe[o+"N"]||0)+1;let l=r.apply(this,a);return l&&l.then?l.then(m=>(Xe[o+"Last"]=performance.now(),m)):l})};e(yn,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var Is=new Ji().setMeshoptDecoder(yn),Ri=/island_world_phone/.test(q2)?new ua().setWorkerLimit(zi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(He):null;Ri&&(Is.setKTX2Loader(Ri),Ri.init());var Kt=$e.get("fish")!=="0"?Fd({scene:Oe,time:so.t,light:e=>Fn(e,Gt,St,po)}):null;Kt&&Yo.push(Kt.group);var $f=[],Nf=[],ao=null,k0=await Y2;Y2=null;no({type:"stage",stage:"decoding"});Xe.fetched=performance.now();var Wy=ht&&$e.has("meadowrest")&&!tA&&!cA,ug=()=>Promise.all([oc({url:vy,abs:V2,cache:"background"},()=>{}),Wy?oc({url:xy,abs:K2,cache:"background"},()=>{}):null]);async function F2([e,t],n){Xe.meadowFetched=performance.now();let o={rest:t,twins:t?0:cA?vf:65536,workerUrl:new URL("./meadow-worker.js?v="+sn,import.meta.url).href,workers:n},r=tA?Is:new Ji().register(a=>o.plugin=new d0(a,o));try{let a=await r.parseAsync(e,"./");return o.plugin&&(Xe.meadowDecode=Math.round(o.plugin.ms)),Xe.meadowParsed=performance.now(),a}finally{o.rest=null}}var B0,Cs=k0&&ug();Cs&&Cs.catch(()=>{});k0&&Is.parse(k0,"./",async e=>{k0=null,Xe.parsed=performance.now(),!tA&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!$e.has("interior")&&!navigator.connection?.saveData&&(B0=Cs.then(f=>F2(f,1)),B0.catch(()=>{}),Cs=null),await gy,no({type:"stage",stage:"building",frac:0}),await gr();let t=e.scene;e=null,od(t,We,Ms);let n=t.getObjectByName(de.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,r={},a=new Map;{let f=[];t.traverse(y=>{y.isMesh&&y.userData.lodOf!==void 0&&f.push(y)});for(let y of f){let B=a.get(y.userData.lodOf)||{};B[y.userData.lodLevel]=y.geometry.index,a.set(y.userData.lodOf,B),y.removeFromParent()}f.length&&console.info(`phone levels: ${a.size} meshes baked in the file - no simplifier`)}let i=f=>{let y=f;for(;y.parent;)y=y.parent;return y},l=async f=>{if(!f.isMesh)return;let y=f.geometry.userData&&f.geometry.userData.quant;if(y&&!f.geometry.userData.dequantized){f.geometry.userData.dequantized=!0;let U=performance.now();for(let[ee,oe]of Object.entries(y)){let ae=performance.now(),te=ee==="POSITION"?"position":ee==="TEXCOORD_0"?"uv":ee.startsWith("TEXCOORD_")?"uv"+ee.slice(9):ee.toLowerCase(),$=f.geometry.attributes[te];if(!$)continue;let Z=$.isInterleavedBufferAttribute?$.data.array:$.array;if(!(Z instanceof Int16Array))continue;let ie=$.itemSize,Ae=$.count,ne=new Float32Array(Ae*ie),ue=$.isInterleavedBufferAttribute?$.data.stride:ie,fe=$.isInterleavedBufferAttribute?$.offset:0,Se=oe.c,Ie=oe.h.map(xe=>xe/32767);for(let xe=0;xe<Ae;xe+=16384){xe&&await Wn();let Re=Math.min(Ae,xe+16384);for(let Me=xe,se=fe+xe*ue;Me<Re;Me++,se+=ue)for(let ce=0;ce<ie;ce++){let ve=Z[se+ce];ne[Me*ie+ce]=Se[ce]+Ie[ce]*(ve<-32767?-32767:ve)}}f.geometry.setAttribute(te,new Ee(ne,ie)),ht&&(Xe.dequantDetail=Xe.dequantDetail||[]).push([f.name,ee,+(performance.now()-ae).toFixed(1),$.isInterleavedBufferAttribute?"IL":"BA"])}let W=f.material?.name;if(W===de.materials.houseRoofBoards&&Vd(f.geometry.attributes.position),W===de.materials.houseRoofBoards&&(Fh(f.geometry),Lh(f.geometry)),(W===de.materials.houseRoofBoards||W===de.materials.houseRoofEdgeTrim||W?.startsWith(de.prefixes.housePlaster))&&_h(f.geometry.attributes.position),W?.startsWith(de.prefixes.housePlaster)){let ee=qh(f.geometry);ht&&ee&&(Xe.posts=ee),Uh(f.geometry,Ee)}let q=performance.now();f.geometry.boundingBox=null,f.geometry.boundingSphere=null,f.geometry.attributes._tree_id||f.geometry.computeBoundingSphere(),ht&&(Xe.dequant=Xe.dequant||[]).push([f.name,Math.round(performance.now()-U),"sphere",Math.round(performance.now()-q)])}if(f.material?.name?.endsWith(de.substrings.oil)){if(!mr){f.visible=!1;return}f.geometry=f.material.name.includes(de.substrings.leaf)?mr.leaf:mr.wood;for(let U=f;U&&U!==t;U=U.parent)U.position.set(0,0,0),U.quaternion.identity(),U.scale.set(1,1,1),U.updateMatrix();f.updateWorldMatrix(!0,!1)}if(f.name.includes(de.substrings.clothes)){let U=f.geometry.attributes.normal;if(U&&!(U.array instanceof Float32Array)){let W=new Float32Array(U.count*3);for(let q=0;q<U.count;q++)for(let ee=0;ee<3;ee++)W[q*3+ee]=U.getComponent(q,ee);f.geometry.setAttribute("normal",new Ee(W,3))}}if(f.name.includes(de.substrings.bench)){f.position.set(26.8,f.position.y,-2.3),f.updateWorldMatrix(!0,!1),f.geometry.dispose();let U=f.matrixWorld.elements,W=f.scale;f.geometry=Gd(W,Le,(q,ee)=>go(U[0]*q/W.x+U[8]*ee/W.z+U[12],U[2]*q/W.x+U[10]*ee/W.z+U[14])-U[13])}f.name.includes(de.substrings.clothes)&&gm(f,go),f.material?.name===de.materials.pier&&(f.geometry.dispose(),f.geometry=mm(Le)),f.material?.name===de.materials.boat&&(f.geometry.dispose(),f.geometry=im(Le));let B=f.material,C=B&&(B.emissiveMap||B.map)||null;C&&(C.colorSpace=yo,f.userData.uniformPlaster=!!B?.name?.startsWith(de.prefixes.housePlaster),B?.name?.startsWith(de.prefixes.housePart)&&(C.anisotropy=Math.min(8,He.capabilities.getMaxAnisotropy()))),Eo.has("warp")&&B?.name?.startsWith(de.prefixes.housePart)&&(f.userData.houseWarp=!0,f.updateWorldMatrix(!0,!1),f.geometry.boundingBox||f.geometry.computeBoundingBox(),b0.union(f.geometry.boundingBox.clone().applyMatrix4(f.matrixWorld))),f.geometry.attributes.color_1&&(f.geometry.setAttribute("color",f.geometry.attributes.color_1),f.geometry.deleteAttribute("color_1"));let S=!!f.geometry.attributes.color,Q=!!B?.name?.includes(de.substrings.bark),k=!!B?.name?.includes(de.substrings.leaf),z=!!B?.name?.endsWith(de.substrings.oil)&&(Q||k);z&&k&&(C=nd());let R=Object.keys(de.pictures).find(U=>C?.name===de.pictures[U]);R&&(C=ad(R),C.anisotropy=Math.min(8,He.capabilities.getMaxAnisotropy()));let T=k,D=!T&&B&&B.name&&B.name.includes(de.substrings.petal);if(f.name===de.nodes.water){Qi=Kp({renderer:He,camera:Te,scene:Oe,memoryTier:Le,time:so.t,shadow:St,boatWaterline:O2,sun:Gt,dev:ht&&$e.get("wdev")?$e.get("wdev").split(","):[],ground:bo,mirror:{MIRROR:lg,MIRROR_KEEP:uA,LOD:L0,knobs:dt,applyBladeLod:ol,skip:vn,leaf:Qs,holdFrame:()=>(Zf&1)===1,lods:pr||jf}}),Un=Qi.mesh,bs.setRipples(Qi.ripples),f.visible=!1,f.userData.replaced=!0;return}let M=new pt({map:C,vertexColors:T||Q?S:S&&!C,side:ot,fog:!0});M.name=B?.name||"",B?.name===de.materials.pier&&pm(M,Hr.level),B?.name===de.materials.housePaintRetint&&M.color.setRGB(.86,.82,.76),B?.userData.tint&&M.color.setRGB(...B.userData.tint),B?.name===de.materials.houseRearDoor&&M.color.setRGB(4.5,2.9,1.9);let F=B?.name===de.materials.housePaintRetint||B?.name===de.materials.houseRearDoor;if((F||B?.name?.startsWith(de.prefixes.houseWindow)&&f.geometry.attributes.position.count===4)&&(f.geometry.boundingBox||f.geometry.computeBoundingBox(),$d(f.geometry.boundingBox,F)),B?.name===de.materials.houseRearDoor){let U=f.geometry.attributes.uv;for(let W=0;W<U.count;W++)U.setX(W,1-U.getX(W));U.needsUpdate=!0}if(F&&rh(M,Yn[B.name===de.materials.houseRearDoor?1:0]),(B?.name===de.materials.boat||B?.name===de.materials.rope)&&Am(M,f,B.name===de.materials.rope),!C&&!S&&B&&M.color.copy(B.emissive&&B.emissive.getHex()?B.emissive:B.color),(D||T)&&(f.renderOrder=1),T&&(f.userData.treeCards=!0),Q&&(f.userData.treeBark=!0),T&&(M.alphaTest=.5,M.transparent=!1,C||console.warn("tree cards: no atlas texture in the GLB")),B?.name?.startsWith(de.prefixes.houseWindow)){f.geometry.boundingBox||f.geometry.computeBoundingBox();let U=ru(f.geometry.boundingBox);f.geometry.attributes.position.count>4&&(M.polygonOffset=!0,M.polygonOffsetFactor=1,M.polygonOffsetUnits=0,f.renderOrder=.5),M.onBeforeCompile=W=>{W.uniforms.uWindowSky=X2,W.uniforms.uSkyShift=xr.shift,W.uniforms.uSkyNear=xr.near,W.uniforms.uVisibleSun=H0,W.uniforms.uVisibleSunOn=nA;let q=Vc.materials[B.name]||{reflection:1,blur:1};W.uniforms.uGlazing={value:new Ce(q.reflection,q.blur)},W.uniforms.uRoomPaint=N0,W.uniforms.uDrape={value:U},W.uniforms.uRoomSettings={value:new Ce(q.interior||0,q.roomVariation||0)},W.uniforms.uBlindOpening={value:q.blindOpening||0},W.uniforms.uFrontDaylight={value:q.frontDaylight||0},W.uniforms.uRoomSun=Gt,W.uniforms.uFrontGlazing={value:q.frontGlazing||0},W.uniforms.uSideCurtains={value:q.sideCurtains||0},W.uniforms.uGlazingLift={value:q.lift||0},W.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+W.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),W.fragmentShader=dc+ul+dl+su+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+W.fragmentShader.replace("#include <opaque_fragment>",`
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
          ${Eo.has("house")?`{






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
          #include <opaque_fragment>`)},M.customProgramCacheKey=()=>"painted-window-glass-v368b"}f.userData.uniformPlaster&&Dh(M,We,Xl,Gt,St,So,po);let L=!!B?.name?.startsWith(de.prefixes.houseChimney),_=!!B?.name?.startsWith(de.prefixes.houseFlashing);(L||_)&&sh(M,We,Gt,St,So,po,_);let H=f.name.includes(de.substrings.bench);H&&Od(M,Gt,St,So,po);let P=!!B?.name?.startsWith(de.prefixes.houseGarden);if(P&&zc(M,Gt,St,So,po,null,B.name===de.materials.doorStep),B?.name?.startsWith(de.materials.houseSillFlowers)&&(f.visible=!1,f.userData.replaced=!0),f.material=M,f.userData.basic=M,f.userData.oilTree=z,f.userData.keepPainted=P||H||L||_||f.userData.uniformPlaster||S&&!C||D||!z&&(Q||k),Es.push(f),vh(f.name,B?.name)){if(f.castShadow=!(Le&&(Q||f.name.includes(de.substrings.clothes))),f.receiveShadow=!0,Le&&(Q||f.name.includes(de.substrings.clothes))&&vn.push(f),Le&&Q&&(f.userData.lightenRatio=.1,f.userData.lightenError=.06),Le&&f.name.includes(de.substrings.clothes)&&(f.userData.lightenRatio=.3),f.name.includes(de.substrings.house)?(D2(f,On.pad,"house"),ya.addOccluder(f)):f.name.includes(de.substrings.bench)&&D2(f,1.9),f.name.includes(de.substrings.bench)){let U=new X(1,0,0).transformDirection(f.matrixWorld),W=new X(0,0,1).transformDirection(f.matrixWorld),q=f.geometry.boundingBox.getCenter(new X).applyMatrix4(f.matrixWorld),ee=f.geometry.attributes.position,oe=new X,ae=-1e9;for(let $=0;$<ee.count;$++)ae=Math.max(ae,oe.fromBufferAttribute(ee,$).applyMatrix4(f.matrixWorld).y);let te=new Map;for(let $=0;$<ee.count;$++){if(oe.fromBufferAttribute(ee,$).applyMatrix4(f.matrixWorld),oe.y<ae-.12)continue;let Z=oe.clone().sub(q).dot(U),ie=Math.round(Z/.05),Ae=te.get(ie);(!Ae||oe.y>Ae.y)&&te.set(ie,{a:ie*.05,y:oe.y,f:oe.clone().sub(q).dot(W)})}z0.setPerch({c:q,along:U,front:W,bins:[...te.values()].sort(($,Z)=>$.a-Z.a)})}else f.name.includes(de.substrings.clothes)&&Iy(f,1.8);f.name.includes(de.substrings.bench)&&ya.addBench(f)}else f.receiveShadow=!0;if(z&&k&&(f.receiveShadow=!0),f.name===de.nodes.meadow||f.parent?.name===de.nodes.meadow){let rt=function(le,Ze){let Ke=1/0,kt=1/0,mt=1/0,co=-1/0,Ht=-1/0,lo=-1/0;for(let it=le*3;it<Ze*3;it+=3){let ct=j[it],vo=j[it+1],qt=j[it+2];Ke=Math.min(Ke,ct),kt=Math.min(kt,vo),mt=Math.min(mt,qt),co=Math.max(co,ct),Ht=Math.max(Ht,vo),lo=Math.max(lo,qt)}return{min:[Ke,kt,mt],max:[co,Ht,lo]}},U=i(f).getObjectByName(de.nodes.meadowTable),W=U&&(U.geometry||U.children[0]?.geometry);if(!W){console.warn("meadow repack: no WEB_meadow_table");return}let q=f.geometry,ee=q.userData||{};no({type:"stage",stage:"expanding"});let oe=ee.patterns||[],ae={root:W.attributes.position,col:W.attributes.color||null,ph:W.attributes._phase,cnt:W.attributes._count,pat:W.attributes._pattern},te=!!q.attributes.color,$=ae.root.count,Z=q.attributes.position.count,ie=performance.now();U.updateWorldMatrix(!0,!1);let Ae=(U.geometry?U:U.children[0]).matrixWorld,ne=new X,ue=Uint16Array.from({length:$},(le,Ze)=>ae.pat.getX(Ze)),fe=oe.map(le=>le.join()===Xi),Se=oe.map(le=>le.length/3),Ie=oe.map(le=>le.join()===Xi?f1:le),xe=Eh(q,f.scale,o,bo,Kt?.footprint),Re=cA,{fileStart:Me,bph:se,capacity:ce}=await mp(ae.cnt,ae.ph,Re,Wn),ve=new Int16Array(ce*4),ke=te?null:new Uint8Array(ce*3),ze=new Uint16Array(ce),Pe=0,we=oe.map(le=>xu(Math.max(...le)+1,le,Xi)),qe=[],Be=[],_e=new Uint32Array($+1),j=new Float32Array($*3);for(let le=0;le<$;le++){(le&16383)===0&&le&&await Wn({type:"stage",stage:"expanding",frac:.6*le/$});let Ze=Math.round(ae.root.getX(le)*32767),Ke=Math.round(ae.root.getY(le)*32767),kt=Math.round(ae.root.getZ(le)*32767);ne.set(Ze,Ke,kt).divideScalar(32767).applyMatrix4(Ae),j[le*3]=ne.x,j[le*3+1]=ne.y,j[le*3+2]=ne.z;let mt=Me[le+1]-Me[le],co=se[le];if(_e[le]=Pe,se[le]=co===65535?0:co,Re&&se[le]>=vf)continue;let Ht=xe(ne.x,ne.y,ne.z,Me[le],mt,se[le]/65535),lo=Ht?mt:Re?0:mt&1;if(!lo)continue;let it=Ht?wh(ne.x,ne.y,ne.z,o,go,q.attributes.position,Me[le],f.scale):0,ct=Ke+Math.round(it*(32767/Ae.elements[5]));Ht&&we[ue[le]]&&(qe.push(Pe),Be.push(mt),yu(q.attributes.position,Me[le],mt,ne.y,go(ne.x,ne.z),f.scale));let vo=vu(Ht,mt===8&&fe[ue[le]]);for(let qt=0;qt<lo;qt++){let fo=(Pe+qt)*4;ve[fo]=Ze,ve[fo+1]=ct,ve[fo+2]=kt,ve[fo+3]=vo,ze[Pe+qt]=co}if(ke){let qt=Math.round(ae.col.getX(le)*255),fo=Math.round(ae.col.getY(le)*255),wr=Math.round(ae.col.getZ(le)*255);for(let cn=0;cn<lo;cn++)ke[(Pe+cn)*3]=qt,ke[(Pe+cn)*3+1]=fo,ke[(Pe+cn)*3+2]=wr}Pe+=lo}_e[$]=Pe,Me[$]!==Z&&console.warn("meadow repack: vertex count mismatch",Me[$],Z);let pe=le=>_e[le+1]>_e[le]&&ve[_e[le]*4+3]!==0;{let le=new X,Ze=new Zt,Ke=new X;Ae.decompose(le,Ze,Ke),Math.abs(Ze.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),Di.c.value.copy(le),Di.h.value.copy(Ke)}q.attributes._height&&!q.attributes._height4&&(q.setAttribute("_height4",q.attributes._height),q.deleteAttribute("_height"));let be={},Ge=le=>{let Ze=le.isInterleavedBufferAttribute?le.data.array:le.array,Ke=le.itemSize,kt=le.isInterleavedBufferAttribute?le.data.stride:Ke,mt=le.isInterleavedBufferAttribute?le.offset:0,co=new Ze.constructor(Pe*Ke);for(let Ht=0;Ht<$;Ht++){let lo=_e[Ht+1]-_e[Ht];if(!lo)continue;let it=_e[Ht]*Ke,ct=Me[Ht]*kt+mt;for(let vo=0;vo<lo;vo++,it+=Ke,ct+=kt)for(let qt=0;qt<Ke;qt++)co[it+qt]=Ze[ct+qt]}return new Ee(co,Ke,le.normalized)},Qe=await pp(q.attributes,_e,Me,Wn,!Re);if(Qe){be.position=Qe.position,wu(Qe.position.array,qe,Be);for(let le=0;le<$;le+=32768)Eu(Qe.position.array,ve,_e[le],_e[Math.min($,le+32768)]),await Wn()}else for(let[le,Ze]of Object.entries(q.attributes))be[le]=Pe<Z?Ge(Ze):Ze;Re&&await Wn(),be._root3q=new Ee(ve.subarray(0,Pe*4),4,!0),be._phase=new Ee(ze.subarray(0,Pe),1,!0),ke&&(be.color=new Ee(ke.subarray(0,Pe*3),3,!0));let At=(le,Ze,Ke)=>le.isInterleavedBufferAttribute?new Kn(le.data,le.itemSize,le.offset+Ze*le.data.stride,le.normalized):new Ee(le.array.subarray(Ze*le.itemSize,Ke*le.itemSize),le.itemSize,le.normalized),at=W.userData||{},et=vm(be,_e,f.scale,Ae,cg.value,dt),Rt=at.bladeChunks&&at.bladeChunks.length?at.bladeChunks:[{bladeStart:0,bladeCount:$}],Lt=[];for(let le=0;le<Rt.length;le++){let Ze=Rt[le],Ke=Ze.bladeStart+Ze.bladeCount,{min:kt,max:mt}=rt(Ze.bladeStart,Ke),co=Ze.max?[0,1,2].map(ct=>Math.max(Ze.max[ct]-mt[ct],kt[ct]-Ze.min[ct],0)):[1,1,1],Ht=Math.ceil(Ze.bladeCount/4),lo=Re?_e:Me,it=Ze.bladeStart;for(;it<Ke;){let ct=it,vo=0;for(;ct<Ke&&ct-it<Ht;){let K=lo[ct+1]-lo[ct];if(vo+K>65535)break;vo+=K,ct++}ct===it&&(ct=it+1);let qt=1048576,fo=et(it,ct),{tileOf:wr}=fo,cn=new Float64Array(ct-it),In=0,wa=0,Cn=0;for(let K=it;K<ct;K++)pe(K)&&(cn[In++]=(wr[K-it]*65536+se[K])*qt+(K-it),wa+=Se[ue[K]]||0,Cn+=Ie[ue[K]]?.length||0);cn.subarray(0,In).sort();let Ea=new Uint16Array(wa*3+Cn),ba=new Float32Array(In),Rs=new Uint32Array(In),Pr=new Uint32Array(In),ks=wa*3,Ts=_e[it],Li=_e[ct],Ds=0,Fi=0,Hi=ks;fo.first=new Uint32Array(fo.groups[0].length+1).fill(In),delete fo.tileOf;for(let K=0;K<In;K++){let re=it+cn[K]%qt,he=se[re];for(;Fi<=wr[re-it];)fo.first[Fi++]=K;let ge=oe[ue[re]],De=_e[re]-Ts;for(let lt=0;lt<ge.length;lt++)Ea[Ds++]=De+ge[lt];ba[K]=Math.fround(he/65535),Rs[K]=Ds;let Ye=Ie[ue[re]];for(let lt=0;lt<Ye.length;lt++)Ea[Hi++]=De+Ye[lt];Pr[K]=Hi}let{min:Ni,max:Y}=rt(it,ct);for(let K=0;K<3;K++)Ni[K]-=co[K],Y[K]+=co[K];Lt.push({vA:Ts,vB:Li,index:Ea,min:Ni,max:Y,lodR1:ba,lodEnd:Rs,slimEnd:Pr,whole:ks,cells:fo}),it=ct}await Wn({type:"stage",stage:"expanding",frac:.6+.4*(le+1)/Rt.length})}U.removeFromParent(),W.dispose(),Xe.meadow=performance.now(),console.info(`meadow repack: ${$} blades, ${Pe+" of "+Z+(Re?" verts (phone: half the blades)":" verts")}, ${oe.length} patterns, ${Lt.length} sub-chunks (uint16) expanded in ${(performance.now()-ie).toFixed(0)} ms`),f.updateWorldMatrix(!0,!1);let Ot=new X;f.matrixWorld.decompose(new X,new Zt,Ot),M.vertexColors=!0,M.needsUpdate=!0,ha(M,"blade",!0,Ot.toArray(),!0,!0,!0);let Ut=[];Lt.forEach((le,Ze)=>{let Ke=new Je;for(let[co,Ht]of Object.entries(be))Ke.setAttribute(co,At(Ht,le.vA,le.vB));Qe&&Qe.paint(Ke,le.vA,le.vB),Ke.setIndex(new Ee(le.index,1)),le.index=null;let kt=new ft;kt.min.set(...le.min).divide(f.scale),kt.max.set(...le.max).divide(f.scale),Ke.boundingBox=kt,Ke.boundingSphere=kt.getBoundingSphere(new eo),Ke.userData=q.userData;let mt;Ze===0?(mt=f,f.geometry=Ke):(mt=new ye(Ke,f.material),mt.name=f.name+"_c"+Ze,mt.userData=f.userData,mt.castShadow=f.castShadow,mt.receiveShadow=f.receiveShadow,f.parent.add(mt),mt.position.copy(f.position),mt.quaternion.copy(f.quaternion),mt.scale.copy(f.scale),Es.push(mt)),Ut.push(mt),ln.push({mesh:mt,c:le})}),q.dispose(),console.info(`blades: ${Ut.length} frustum-culled sub-chunks`),f.userData.keepPainted=!0,f.userData.shadowRole={material:B?.name,cast:!1,receive:!0,response:"meadow"};return}if(f.name===de.nodes.meadowTable||f.parent?.name===de.nodes.meadowTable){f.visible=!1;return}let N=(B?.name||"").startsWith(de.prefixes.housePart);if(S&&!C&&!P&&!N){f.updateWorldMatrix(!0,!1);let U=new X;f.matrixWorld.decompose(new X,new Zt,U),Ny(f,Dr.points,U),ha(M,"blade",!!f.geometry.attributes._height,U.toArray(),!!f.geometry.attributes._phase,!!f.geometry.attributes._root),f.geometry.attributes._root||console.warn("meadow: no _root attribute - blade LOD inactive (run scripts/optimize_glb.sh)"),Py(f),f.geometry.attributes._phase||console.warn("meadow: no _phase attribute in the GLB - blades fall back to a patch-scale pseudo-random (re-export for per-blade wind)")}else if(D){f.updateWorldMatrix(!0,!1);let U=new X;f.matrixWorld.decompose(new X,new Zt,U);let W=await _1(f,Wn);if(W){if(M.map=null,M.transparent=!1,ha(M,"petal",!0,U.toArray(),!1,!0),Q0){let ee=f.geometry.attributes._flower_root;Q0.attach(f,oe=>{let ae=Math.sin(ee.getX(oe)*12.9898+ee.getZ(oe)*78.233)*43758.5453;return ae-Math.floor(ae)})}f.castShadow=!1;let q=z1(f,W,!!Q0);q&&(Si.push(q),Es.push(...q.meshes)),Le&&vn.push(f,...q?.meshes||[])}else M.alphaTest=.5,M.forceSinglePass=!0}else if(f.parent&&f.parent.name===de.nodes.island&&C&&!D){if(bo){let U=Ih(f,o,xa.island,Hr.level.value);Fn(U.material,Gt,St,po,{leafy:!0}),Oe.add(U),Yo.push(U)}Kt&&Kt.sampleGround(f),On.grid||setTimeout(()=>{On.grid||Cy(f)},1500)}else if(f.name===de.nodes.tree||Q){io.init(mr.box),$f.push(f),On.trunk={x:tr[0]+.2,z:tr[2]+.03,r:2.1,top:io.base+.55*io.height};let U=Sl(f.geometry);ha(M,"tree",!1,[1,1,1],!1,!1,!1,U);let W=new Fs({depthPacking:_s,side:ot});ha(W,"tree",!1,[1,1,1],!1,!1,!1,U),W.customProgramCacheKey=()=>"wood-depth-v755";{let q=M.onBeforeCompile;M.onBeforeCompile=ee=>{q(ee),ee.uniforms.uBarkFlat=Dy,ee.vertexShader=My+ee.vertexShader.replace("#include <project_vertex>",Qy+"#include <project_vertex>"),ee.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+ee.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}f.customDepthMaterial=W}else if(T){$f.push(f);let U=Sl(f.geometry);ha(M,"tree",Vs(f.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,U),z&&k&&Ry(C);let W=M.onBeforeCompile;if(M.onBeforeCompile=q=>{if(W&&W(q),z){q.uniforms.uOilSun=Gt,q.uniforms.uOilLive=po,q.uniforms.uCanopyC=E0.centers,q.uniforms.uCanopyR=E0.radii,q.uniforms.uCanopyRight=E0.right,q.uniforms.uCanopyDepth=E0.depth;let ee=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
            `,oe=Le?`#define SHADE_AT_POINTS
varying vec3 vCanopy;
`:"",ae=`uniform vec3 uOilSun; uniform float uOilLive;
`+(oe&&oe+ee+si),te=Vs(f.geometry,"_leaf_seed");q.vertexShader=ae+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump;
`+q.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${Vs(f.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${te?"_leaf_seed":"0.5"};
             vClump = treeRow(4).w;
             ${oe&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2?crownThin(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),q.fragmentShader=So+(oe&&oe+`varying float vShade;
`||ee)+sd+`uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump;
            `+q.fragmentShader.replace("#include <map_fragment>",z2).replace("#include <opaque_fragment>",`
              vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive));










              vec3 leafKey=normalize(sunDir+vec3(0.,.6,0.));
              float facing=clamp(dot(normalize(vOilNormal),leafKey)*.5+.5,0.,1.);








              ${oe?"float shell=vCanopy.x;":"float shell=pow(canopyTransmission(vOilPosition,sunDir),.7);"}
              float form=smoothstep(-0.55,0.65,vSunSide);
              float r1=fract(vLeafSeed*13.37), r2=fract(vLeafSeed*47.11+.31);

              float group=smoothstep(14.,56.,length(cameraPosition-vOilPosition));
              float score=mix(.40,.23,group)*facing+mix(.65,.78,group)*shell+mix(.18,.08,group)*(r1-.5);








              float thr=mix(0.66,0.33,form)+0.10*(1.0-${oe?"vShade":"meadowShadowFast()"});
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
              float plate=smoothstep(30.,75.,length(cameraPosition-vOilPosition));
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
                float skin=${oe?"vCanopy.z":"canopySkin(vOilPosition)"}, shaded=1.-smoothstep(.30,.75,value);
                col*=mix(1.,mix(.66,1.10,skin),nearLeaf*shaded);
                col+=nearLeaf*shaded*skin*skyFace*skyFace*(.3+1.4*r1)*vec3(.014,.030,.019);
                col+=nearLeaf*shaded*(1.-skyFace)*skin*(.2+.9*r2)*vec3(.024,.036,.005);
              }
              { float l=dot(col,vec3(.2126,.7152,.0722)); col=max(vec3(0.),mix(vec3(l),col,1.+.06*nearLeaf*(1.-value)))*mix(vec3(1.),vec3(1.03,1.03,.96),nearLeaf); }
              if(plate>0.)col=mix(col,paintedCrown(vLeafRest,vSunSide,vClump,r2),plate);


              vec3 through=normalize(vOilPosition-cameraPosition);
              float against=smoothstep(.30,.88,dot(through,sunDir));
              if(against>0.){
                float thin=${oe?"vCanopy.y":"crownThin(vOilPosition,through)"};
                thin=clamp(smoothstep(-.10,1.02,thin)+.30*(spray-.5)+.42*(paint.r-.5)+.30*(r2-.5)+.36*vClump,0.,1.);
                vec3 glow=mix(vec3(.040,.098,.030),vec3(.125,.205,.034),smoothstep(.12,.56,thin)); glow=mix(glow,vec3(.262,.345,.046),smoothstep(.50,.98,thin))*(.58+.36*r1+.50*skyFace);
                col=mix(col,max(col,glow),against*smoothstep(.05,.45,thin)*(1.-.85*smoothstep(.22,.62,value)));
              }


              float edge=1.-smoothstep(.48,.91,diffuseColor.a);
              outgoingLight=col*mix(mix(brush,1.,.58*edge),1.,.55*group);
              outgoingLight+=nearLeaf*edge*lit*vec3(.042,.044,.008);
              #include <opaque_fragment>`)}q.fragmentShader=q.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},z){let q=new Fs({depthPacking:_s,map:C,alphaTest:.5,side:ot});ha(q,"tree",Vs(f.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,U);let ee=q.onBeforeCompile;q.onBeforeCompile=oe=>{ee(oe),oe.fragmentShader=oe.fragmentShader.replace("#include <map_fragment>",z2)},q.customProgramCacheKey=()=>"leaf-depth-v223-"+f.name,f.customDepthMaterial=q}M.customProgramCacheKey=()=>"treecards-"+f.name,console.log(`tree cards: ${f.geometry.attributes.position.count} verts, tint ${S?"COLOR_0":"none"}, canopy ${io.height.toFixed(1)} m x ${io.uWidth.value.toFixed(1)} m`)}else f.name.includes(de.substrings.clothes)&&(f.userData.shadowDynamic=!0,j1(M),wt.pending=f);let G=S&&!C&&!P&&!(B?.name||"").startsWith(de.prefixes.housePart)||D,O=f.userData.uniformPlaster||L||_||H||P||T||G;O||Fn(M,Gt,St,po,{wind:f.name===de.nodes.tree||Q,turf:f.parent?.name===de.nodes.island,glass:!!B?.name?.startsWith(de.prefixes.houseWindow),roof:B?.name===de.materials.roofPaint1||B?.name===de.materials.roofPaint2,bark:Q,soft:f.name.includes(de.substrings.clothes),stiff:Le&&f.name.includes(de.substrings.clothes),skim:B?.name===de.materials.boat||B?.name===de.materials.pier,trim:B?.name===de.materials.houseRoofEdgeTrim,houseCentre:new X(...Xl.center),ground:f.parent?.name===de.nodes.island?bo:null,bank:{level:Hr.level,time:so.t}}),f.userData.keepPainted=!0,f.userData.shadowRole={material:B?.name,cast:f.castShadow,receive:f.receiveShadow,response:T?"translucent canopy":G?"meadow":O?"authored sun/fill":"shared sun/fill"};let V=f.geometry.userData.lod&&a.get(f.geometry.userData.lod.id),J=f.userData.uniformPlaster?"walls":B?.name===de.materials.roofPaint1?"roof":null;if(J){r[J]=f;let U=f.geometry.attributes.position;for(let W of new Set([f.geometry.index,V?.near,V?.far]))W?.array&&Dm(W.array,q=>U.getZ(q)+3.52)}Tm(r.roof,r.walls),B?.name===de.materials.ground&&M.side===ot&&(M.side=xA,M.shadowSide=ot,zm(f,M,We)),V&&pr?V.near?f.userData.lodPending={near:V.near,far:V.far||null}:V.far&&(f.userData.lod={near:f.geometry.index,far:V.far,on:"near"},pr.add(f)):Gn&&!V&&!G&&!T&&!D&&f.geometry.index&&f.geometry.index.count>=_f*3&&Gn.push(f),pa&&!G&&!T&&!D&&f.geometry.index&&f.geometry.index.count>=_f*3&&pa.push(f)},m=await ky;m&&await yn.ready,mr=m&&gd(pd(yn,m),{keep:Le?Qs.keep:1,phone:Le});let u=[];t.traverse(f=>{f.isMesh&&u.push(f)});let A=[],c=performance.now();for(let f=0;f<u.length;f++){let y=u[f];performance.now()-c>4&&(no({type:"stage",stage:"building",frac:f/u.length}),await gr(),c=performance.now()),Xf=performance.now();let B=performance.now();await l(y),ht&&A.push([y.name,Math.round(performance.now()-B)])}ht&&(Xe.visits=A.sort((f,y)=>y[1]-f[1]).slice(0,8)),Xe.visited=performance.now(),Oe.add(t),Yo.push(t),Ue.doors=(()=>{let f=t.getObjectByName(de.nodes.house);return f?Yn.map(y=>f.localToWorld(new X(...y.at))):[]})(),n&&(Ue.view=p2(n,vt)),Ue.door=Ue.doors[0]||null;{let f=t.getObjectByName(de.nodes.house);if(f){f.updateWorldMatrix(!0,!1);let y=f.matrixWorld.clone().invert(),B=new X;bs.setKeepOut((C,S)=>(B.set(C,f.matrixWorld.elements[13],S).applyMatrix4(y),B.x>-5.3&&B.x<8.32&&B.z>-8.18&&B.z<1.16))}}let s,h=!1;Ue.prefetch=()=>{if(h||$e.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;h=!0;let f=k1(Bi);s=caches.open("isola-world").then(async y=>{if(await y.match(f))return null;let B=await fetch(f,{priority:"low"});if(!B.ok)return null;let C=0,S=Bi?2667608:2463164,k=await(B.body&&typeof TransformStream=="function"?new Response(B.body.pipeThrough(new TransformStream({transform(z,R){C+=z.byteLength,Ue.state==="loading"&&(Ue.progress=Math.max(Ue.progress||0,.55*Math.min(C/S,1))),R.enqueue(z)}}))):B).blob();return k.size!==(Bi?2667608:2463164)?null:(y.put(f,new Response(k)).catch(()=>{}),k)}).catch(()=>null),s.then(()=>setTimeout(()=>{s=null},15e3))},Ue.load=async()=>{if(Ue.state!=="idle"||$e.has("nohouse"))return;Ue.state="loading",Ue.t0=performance.now();let f=Ue.T={};Ue.progress=0;let y=s;s=null;let B,C=Is;try{if(B=Gy(),Bi){let Q=new ua().setWorkerLimit(zi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(He);C=new Ji().setMeshoptDecoder(yn).setKTX2Loader(Q)}let{loadInterior:S}=await import("./interior-ZDVAEGOT.js");await S({approaching:y,yieldTask:gr,THREE:We,scene:Oe,loader:C,phone:Bi,still:Lo,levelsWorker:$e.has("nolevels")?null:new URL("./simplify-worker.js?v="+sn,import.meta.url).href,onProgress:Q=>{Ue.T===f&&Ue.state==="loading"&&(Ue.progress=Math.max(Ue.progress,Q))},root:t,collide:On,memoryTier:Le,marks:f,lookat:aA,pose:$e.get("interior"),renderer:He,camera:Te,fly:Bn,clipAlso:[de.nodes.meadow,de.nodes.island],roof:{box:b0,names:de}}),Ue.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-Ue.t0)} ms`),Ue.pending&&(Kr().show("100%",null),window.HOUSE_WALK.enter())}catch(S){Ue.state="failed",Kr().hide(),console.error("the house failed to load",S)}finally{Ue.pending&&(Ue.pending=!1,En.releaseMovement()),B?.(),C!==Is&&C.ktx2Loader.dispose()}},($e.has("interior")||ht&&$e.has("scroll"))&&Ue.load();let d=()=>{--Jf===0&&yn.useWorkers?.(0),Ri&&Ri.dispose()},g=async()=>{let f=B=>no({type:"stage",stage:"warming",frac:B}),y;for(let B=0;B<2;B++)try{f(.035),y=await(B0||(Cs||ug()).then(C=>F2(C,zi)));break}catch(C){console.warn("meadow load",C),await Promise.allSettled([nc(V2),nc(K2)])}finally{B0=Cs=null}if(d(),!y){jm("The meadow could not load.");return}{f(.09);let B=y.scene;y=null,B.userData.terrainProfile!==Ms.version&&console.warn("meadow: terrain profile "+B.userData.terrainProfile+" vs the core's "+Ms.version);let C=[];B.traverse(S=>{S.isMesh&&C.push(S)});for(let S of C)await Wn(),await l(S);if(f(.19),Kt&&Kt.clearMeadow(B,d1),Fa(B,new Set),ln.length&&!$e.has("capture")){B.updateMatrixWorld(!0);let S=ln[0].mesh,Q=[...h1(),dA.material(S.material)].filter(k=>k!==S.material).map(k=>E1(S,k));await rl(We,He,Oe,B,Q,"meadow",null,k=>f(.19+.19*k)).catch(k=>console.warn("meadow staging",k))}Oe.add(B),Yo.push(B),Xe.meadowReady=performance.now(),D1().then(S=>{S&&console.info(`cache: ${S} old world file${S>1?"s":""} removed`)})}};{let f=null,y=null;if(t.traverse(C=>{C.isMesh&&C.userData.treeBark&&(f=C),C.isMesh&&C.userData.treeCards&&(y=C)}),y&&mr){let C=id(y.geometry,"_leaf_seed");Qs.attach(y,S=>C.getX(S),!0)}f&&mr&&(f.userData.lod={near:f.geometry.index,far:mr.far,on:"near"},Fr.add(f));let B=f&&await Ty;if(B&&(await yn.ready,_2=Ad(f,fd(yn,B),Le)),f&&!f.castShadow){let C=tu(f.geometry.attributes.position,[31.38,ld+.5,-3.01],10.5);C&&(Oe.add(C),vn.push(C))}}Xe.twigs=performance.now(),await gr();let p=Zu(t,de);if(p){if(Eo.has("warp"))for(let f of p.spots)f.add(zy(f,b0));z0.setRoof(p.spots,p.yaw)}t.traverse(f=>{f.isMesh&&f.material?.name===de.materials.chimneyFlue&&f.material.color.setHex(1971729)});{let f=t.getObjectByName(de.nodes.house),y=null;if(t.traverse(B=>{B.isMesh&&B.material?.name===de.materials.doorStep&&(y=B)}),f){f.updateWorldMatrix(!0,!1);let B,C,S=[];f.traverse(H=>{H.material?.name?.startsWith(de.prefixes.houseWindow)&&H.geometry.attributes.position.count===4&&S.push(H),H.material?.name===de.materials.houseRearDoor&&(B=H),H.material?.name===de.materials.housePaintRetint&&(C=H)}),Cm(t,de,f);let Q=O1(),k=w0=U1(),z=new Qa().setFromMatrix4(f.matrixWorld).invert();for(let H of[Q,k])zc(H.material,Gt,St,So,po,null,H===k),H.userData.houseWarp=!0,H.castShadow=!0,H.userData.keepPainted=!0,f.add(H),Fr.add(H);Q.geometry.boundingSphere.radius+=.09,Q.customDepthMaterial=new Fs({depthPacking:_s,side:ot});for(let H of[Q.material,Q.customDepthMaterial])Jd(H,Bo,so.t,z);Hh(We,B,H=>Fn(H,Gt,St,po),C,f,S),f.traverse(H=>{if(H.userData.doorHardware===void 0)return;Xc(H.geometry);let{broad:P}=H.userData,N=H.geometry.index?.array;delete H.userData.broad,P&&N&&R0&&(H.userData.lod={near:H.geometry.index,far:null,on:"near",fine:[{error:.004,index:new Ee(Uint16Array.from(P,G=>N[G]),1)}]},R0.add(H))});let{w:R,d:T}=Hn,D=f.localToWorld(new X(Hn.x,0,Hn.z)),M=new X(1,0,0).transformDirection(f.matrixWorld),F=new X(0,0,1).transformDirection(f.matrixWorld),L=new Ce(M.x,M.z).normalize();xn.c.value.set(D.x,D.z,L.x,L.y),xn.half.value.set(R/2+.06,T/2+.06),bo&&(bo.uniforms.uStoneFrame.value.copy(xn.c.value),bo.uniforms.uStoneHalf.value.set(R/2,T/2));let _=f.localToWorld(new X((vt.x[0]+vt.x[1])/2,0,(vt.z[0]+vt.z[1])/2));if(xn.hc.value.set(_.x,_.z,L.x,L.y),xn.hh.value.set((vt.x[1]-vt.x[0])/2-.42,(vt.z[1]-vt.z[0])/2-.42),bo&&(bo.uniforms.uHomeFrame.value.copy(xn.hc.value),bo.uniforms.uHomeHalf.value.copy(xn.hh.value)),y){y.updateWorldMatrix(!0,!1);let H=y.geometry.index?y.geometry.toNonIndexed():y.geometry.clone(),P=f.matrixWorld.clone().invert().multiply(y.matrixWorld),N=H.attributes.position,G=new X,O=new X,V=[],J=-1e9,U=1e9;for(let q=0;q<N.count;q+=3){if([0,1,2].every(te=>(G.fromBufferAttribute(N,q+te).applyMatrix4(P),cl.old(G.x,G.y,G.z))))continue;let ee=0,oe=0;for(let te=0;te<3;te++)G.fromBufferAttribute(N,q+te).applyMatrix4(P),ee+=G.x/3,oe+=G.z/3;if(!(ee>1.3&&ee<3.16&&oe>.62&&oe<1.56)){V.push(q);continue}for(let te=0;te<3;te++)O.fromBufferAttribute(N,q+te).applyMatrix4(y.matrixWorld),J=Math.max(J,O.y),U=Math.min(U,O.y)}if(J>-1e8){let q=new Je;for(let[$,Z]of Object.entries(H.attributes)){let ie=new Z.array.constructor(V.length*3*Z.itemSize);V.forEach((Ae,ne)=>ie.set(Z.array.subarray(Ae*Z.itemSize,(Ae+3)*Z.itemSize),ne*3*Z.itemSize)),q.setAttribute($,new Ee(ie,Z.itemSize,Z.normalized))}y.geometry.dispose(),y.geometry=q,U-=.23;let ee=J-U,oe=Kd(R,ee,T);oe.applyMatrix4(new je().makeBasis(M,new X(0,1,0),F).setPosition(D.x,U+ee/2,D.z)),oe.applyMatrix4(y.matrixWorld.clone().invert());let ae=y.material.clone();zc(ae,Gt,St,So,po),Yd(ae);let te=new ye(oe,ae);te.name="IQ_door_step_stone",te.castShadow=y.castShadow,te.receiveShadow=y.receiveShadow,te.userData={...y.userData},te.position.copy(y.position),te.quaternion.copy(y.quaternion),te.scale.copy(y.scale),y.parent.add(te)}let W=Yn.find(q=>q.tint&&q.frame===de.materials.doorStep);if(W){let q=y.geometry.index?y.geometry.toNonIndexed():y.geometry,ee=q.attributes.position,oe=f.matrixWorld.clone().invert().multiply(y.matrixWorld),ae=new X,te=[],$=[];for(let Z=0;Z<ee.count;Z+=3){let ie=0,Ae=0,ne=0,ue=1e9;for(let Se=0;Se<3;Se++)ae.fromBufferAttribute(ee,Z+Se).applyMatrix4(oe),ie+=ae.x/3,Ae+=ae.y/3,ne+=ae.z/3,ue=Math.min(ue,ae.y);(ie>W.x[0]-.08&&ie<W.x[1]+.08&&ne>W.hinge[1]-.105&&ne<W.hinge[1]+.035&&ue>W.y[0]-.025&&Ae>W.y[0]+.01?$:te).push(Z)}if($.length){let Z=fe=>{let Se=new Je;for(let[Ie,xe]of Object.entries(q.attributes)){let Re=new xe.array.constructor(fe.length*3*xe.itemSize);fe.forEach((Me,se)=>Re.set(xe.array.subarray(Me*xe.itemSize,(Me+3)*xe.itemSize),se*3*xe.itemSize)),Se.setAttribute(Ie,new Ee(Re,xe.itemSize,xe.normalized))}return Se},ie=Z(te),Ae=Z($);for(let fe of[ie,Ae])fe.computeBoundingSphere(),fe.computeBoundingBox();q!==y.geometry&&q.dispose(),y.geometry.dispose(),y.geometry=ie;let ne=y.material.clone();ne.onBeforeCompile=y.material.onBeforeCompile,ne.customProgramCacheKey=y.material.customProgramCacheKey,ne.color.multiply(new st(...W.tint)),ne.name=y.material.name+"_frame";let ue=new ye(Ae,ne);ue.name="IQ_rear_door_frame",ue.castShadow=y.castShadow,ue.receiveShadow=y.receiveShadow,ue.userData={...y.userData},ue.position.copy(y.position),ue.quaternion.copy(y.quaternion),ue.scale.copy(y.scale),y.parent.add(ue),Xc(Ae)}}Xc(y.geometry)}}}console.info("shadow-audit-v166 "+JSON.stringify(Es.map(f=>({name:f.name,...f.userData.shadowRole,movingDepth:!!f.customDepthMaterial}))));{let f=t.getObjectByName(de.nodes.island),y=new ft().setFromObject(f||t);Bo.init(y)}if(window.S=Oe,window.RENDERER=He,window.CAM=Te,window.CTRL=rA,window.PHYS={Wind:ki,Grass:Bo,Tree:io,Cloth:wt,Part:D0},pg(!0),Xe.halve0=performance.now(),Le){let f=[];al(Oe,y=>f.push(y),va);for(let y of f)tc(y,1024)&&await Wn()}Xe.halve=performance.now();let I=Gn&&Gn.length?I2(Oe,Gn):[],w=pa&&pa.length?S2(pa):null,x=f=>!!f.material?.name?.includes(de.substrings.bark),b=f=>!!f.userData.sashRanges||(f.name===de.nodes.island||f.parent?.name===de.nodes.island)&&!f.userData.lod?.far||!!f.geometry.attributes._leaf_pivot||!!f.geometry.attributes._root3q||f===wt.mesh||f===wt.pending;if(pr&&yr&&!$e.has("fulldetail")){Ii=Ff(Hf(Oe,1500,b));for(let{o:f}of Ii)(x(f)||f.name===de.nodes.island||f.parent?.name===de.nodes.island)&&(f.userData.keepThin=0)}Vf=y1(Es,de),Kf=[...Vf,...Si.flatMap(f=>f.meshes).map(f=>({mesh:f,drift:.95}))],w0&&(w0.geometry.computeBoundingBox(),Kf.push({mesh:w0,drift:.35}));{let f=t.getObjectByName(de.nodes.house);f&&(f.updateWorldMatrix(!0,!1),Mi=Gs(f.matrixWorld))}Oe.traverse(f=>{let y=Zc(f,de);y&&Lo.add(f,y)});let E=Fa(Oe,new Set([(wt.mesh||wt.pending)&&(wt.mesh||wt.pending).geometry,...I.map(f=>f.geometry)]));if(console.info(`memory: ${(E/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Xe.release=performance.now(),Eo.has("warp")){let f=b0,y={uHB0:{value:f.min.clone()},uHB1:{value:f.max.clone()}},B=S=>{Object.assign(S.uniforms,y);let Q=/uniform mat4 uShMatrix/.test(S.vertexShader)&&/vShCoord\s*=/.test(S.vertexShader);S.vertexShader=`uniform vec3 uHB0, uHB1;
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
          #include <project_vertex>`)},C=S=>{if(S.userData.warped)return;S.userData.warped=!0;let Q=S.onBeforeCompile,k=S.customProgramCacheKey.bind(S);S.onBeforeCompile=(z,R)=>{Q&&Q(z,R),B(z)},S.customProgramCacheKey=()=>k()+"-warp",S.needsUpdate=!0};Oe.traverse(S=>{if(!(!S.isMesh||!S.userData.houseWarp)){for(let Q of Array.isArray(S.material)?S.material:[S.material])C(Q);S.castShadow&&(S.customDepthMaterial?C(S.customDepthMaterial):(S.customDepthMaterial=new Fs({depthPacking:_s}),C(S.customDepthMaterial),S.userData.shadowStatic=!0))}})}let v=_2;if(v&&(Oe.add(v),Yo.push(v),Lo.add(v,1),Fr.add(v)),bo&&Eo.has("grass")){let f=Ch(go,Bo,o,Kt?.footprint,xa.island);if(Fn(f.material,Gt,St,po,{leafy:!0}),Oe.add(f),Yo.push(f),Lo.add(f,Zc(f,de)),$e.get("turf")!=="0"){let B=bo.uniforms.uGroundBox.value;Bs=Zm(Le?"phone":"desk",{...bo.uniforms,...D0.uniforms,uGardenBrush:ho(),uTurfSun:Gt,uWt:so.t,uWindMean:so.spd,uGustDir:so.gust,uGrassLean:Bo.uLean,uGrassFlut:Bo.uFlut,uGrassTex:Bo.uTex,uGrassMin:Bo.uMin,uGrassSize:Bo.uSize,uShMatrix:St.matrix,uShMap:St.map,uShSize:St.size,uShOn:St.on,uShLite:St.lite},$m(B,go,(C,S)=>As(C,S,o,Kt?.footprint)),B),Oe.add(Bs.group),Yo.push(Bs.group),ht&&(window.TURF=Bs)}let y=o&&Rh(go,Bo,o,Le);y&&(Fn(y.material,Gt,St,po,{turf:!0}),Oe.add(y),Yo.push(y),Yf.add(y),Lo.add(y,Zc(y,de)));{let B=Oh(go,Hr.level.value,(C,S,Q)=>As(C,S,o,Kt?.footprint)<Q,Le);Fn(B.material,Gt,St,po),Oe.add(B),Yo.push(B),Lo.add(B,.05),Le&&vn.push(B)}{let B=Vu(go,{level:Hr.level,time:so.t},Le);Fn(B.material,Gt,St,po,{leafy:!0}),Oe.add(B),Yo.push(B),B.userData.lod={near:B.geometry.index,far:new Ee(new B.geometry.index.array.constructor(0),1),on:"near"},M0.add(B),vn.push(B);let C=Ku(go,{level:Hr.level},Le);C.userData.lod={near:C.geometry.index,far:B.userData.lod.far,on:"near"},Oe.add(C),Yo.push(C),M0.add(C),vn.push(C)}}(async()=>{no({type:"stage",stage:"warming"});let f=Promise.resolve(null);Kt&&(f=Kt.build().catch(T=>(console.error("station failed",T),null)));try{await g()}catch(T){console.error("meadow",T),ur("The meadow could not load.");return}let y=await f;Kt&&y&&(Fr.add(Kt.picnic),Fr.add(Kt.seat)),await gr(),Fr.update(Te),Yf.update(Te),M0.update(Te);let B=C1(We,Oe,Te,{hides:Mi?.from(Te.position)?(T,D)=>!D.userData.houseWarp&&Mi.hides(T):null,boxes:T=>Lo.boxesNow(T)});try{await jo.prepare(Oe,Te,B.now,S1(He,Oe,Ss.light))}catch(T){console.warn("compileAsync",T)}Xe.compiled=performance.now();let C=[];if(al(Oe,T=>{!T.isDataTexture&&!T.isVideoTexture&&!T.isCubeTexture&&T.version&&T.image?.width&&T.image?.height&&T.image.complete!==!1&&C.push(T)}),await B1(He,C,T=>no({type:"stage",stage:"warming",frac:.415+.15*T})),Xe.uploaded=performance.now(),Xe.programs=await Q1(He,gr),Xe.bindings=performance.now(),!$e.has("capture")){let T=u.filter(D=>D.visible&&!D.isSkinnedMesh&&!D.geometry.userData.dynamic&&!Array.isArray(D.material)&&D.geometry.attributes.position?.count>=16e3);if(T.length){let D=M=>no({type:"stage",stage:"warming",frac:.565+.185*M});await rl(We,He,Oe,new Pt,T,"island",null,D).catch(M=>console.warn("island staging",M))}}Xe.staged=performance.now(),no({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(T=>requestAnimationFrame(T));let S=performance.now();hA(),Xe.warm=[Math.round(performance.now()-S)],no({type:"stage",stage:"warming",frac:.94});let Q=I1(He.getContext());if(wt.pending){let T=wt.pending;await wt.prepare(T,gr),wt.pending=null;let D=eu(F=>Fn(F,Gt,St,po));if(await jo.prepare(Oe,Te,[D]),Oe.add(D),Yo.push(D),Fr.add(D),Le&&(D.castShadow=!1,vn.push(D)),!T.castShadow){let F=ou(wt);F&&(Oe.add(F),vn.push(F))}let M=T.userData.lodPending;if(M&&pr){T.userData.lodPending=null;for(let F of["near","far"])M[F]&&(M[F]=wt.line.thin(M[F]));T.userData.lod={near:M.near,far:M.far,on:"near"},T.geometry.setIndex(M.near),pr.add(T)}}await Q,no({type:"stage",stage:"warming",frac:1}),await gr(),Xe.warmed=performance.now(),sl(Oe,He,va),setTimeout(()=>sl(Oe,He,va),15e3),Xe.ready=performance.now(),setTimeout(()=>M1(He,B.later,T=>jo.prepareOne(T,Oe,Te)).then(T=>{Xe.allPrograms=[T,performance.now()]},T=>console.warn("later shaders",T)),250),!$e.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let T=document.querySelector("meta[name=rooms]")?.getAttribute("content");T&&!$e.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:T,fetchPriority:"low"}))},4e3),Kt&&y&&import("./host-LUHVX6R7.js").then(({createSeat:T})=>{ao=T({renderer:He,camera:Te,scene:Oe,station:Kt,sea:Un,pano:xr.panoTex,onChange:D=>{bs.setQuiet(D),D||(Te.fov=Bn.fov0,Te.updateProjectionMatrix(),En.releaseMovement(),En.syncFromCamera())}}),ht&&(window.FISHSEAT=ao),ao&&$e.get("fish")==="seat"&&ao.sit()}).catch(T=>console.warn("the fishing seat did not load",T)),Kt&&ht&&(window.STATION=Kt);let k=(T,D)=>Math.round(Xe[D]-Xe[T]);console.info(`load: fetch ${k("t0","fetched")} ms, parse ${k("fetched","parsed")} ms, build ${k("parsed","visited")} ms, finish ${k("visited","ready")} ms (warm-up included)`),window.T_LOAD=Xe;let z=document.getElementById("loading");if(z.style.opacity=0,setTimeout(()=>z.remove(),700),no({type:"ready"}),hg.ready(),pr&&!$e.has("fulldetail")&&ym(Oe),F0.ready(),ht&&$e.get("off")){let T=new Set($e.get("off").split(","));if(T.has("post")&&mg(!1),T.has("mirror")&&(dt.noMirror=!0),T.has("shadow")&&(He.shadowMap.enabled=!1),T.has("meadow"))for(let{mesh:D}of ln)D.visible=!1;T.has("tree")&&Oe.traverse(D=>{D.isMesh&&D.geometry.attributes._tree_id&&(D.visible=!1)}),T.has("water")&&Un&&(Un.visible=!1),console.info("off: "+[...T].join(", "))}if(Is.loadAsync("./fish.glb?v="+eA).then(T=>{let D=null;T.scene.traverse(M=>{M.isMesh&&!D&&(D=M)}),D&&bs.leap.setModel(D)}).catch(T=>console.warn("fish.glb did not load; no fish leaps",T)),w){for(let T of w)Lo.has(T.o)&&(T.corners=T.positions.slice());Xe.lightenPending=!0,M2(w,{workerUrl:new URL("./simplify-worker.js?v="+sn,import.meta.url).href,ratio:.04,error:.4,fine:{errors:Sy,moving:pa.filter(T=>T.customDepthMaterial?.customProgramCacheKey?.()==="wood-depth-v346"||T===wt.mesh||T===wt.pending)}}).then(T=>{Xe.mirrorFar=T;for(let D of w)D.o.userData.lod&&jf.add(D.o),D.corners&&(Lo.levelsOf(D.o,D.corners),D.corners=null);console.info("mirror levels (desktop): "+T.map(D=>`${D[0]} ${D[1]} -> ${D[2]}`).join("; ")+` in ${T[0]?T[0][3]:0} ms`)},T=>console.warn("mirror levels failed; the mirror keeps every triangle",T)).finally(()=>{Xe.lightenPending=!1})}let R=()=>{if(!Ii)return;let T=Hf(Oe,1500,M=>b(M)||Ii.some(F=>F.o===M)).filter(M=>M.geometry.attributes.position.array),D=wt.mesh?.userData.lod?[wt.mesh]:[];Q2([...Ii,...Ff([...T,...D])],{workerUrl:new URL("./simplify-worker.js?v="+sn,import.meta.url).href,each:M=>{M.o.userData.lod.fine&&R0.add(M.o),Lo.has(M.o)&&Lo.levelsOf(M.o,M.positions)}}).then(M=>{Xe.eyeLevels=M,console.info("eye levels (phone): "+M.map(F=>F.join(" ")).join("; ")+` in ${M.ms} ms`)},M=>console.warn("no eye levels; the near ones stay",M))};if(Gn?.length||R(),Gn&&Gn.length){Xe.lightenPending=!0;let T=(wt.mesh||wt.pending)&&(wt.mesh||wt.pending).geometry;C2(Gn,I,{workerUrl:new URL("./simplify-worker.js?v="+sn,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([T])}).then(D=>{Xe.lightened=D;for(let M of Gn)M.userData.lod&&(pr.add(M),Lo.levelsOf(M));console.info("lightened (phone): "+D.map(M=>`${M[0]} ${M[1]} -> ${M[2]} near / ${M[3]} far tris`).join("; ")+` in ${D[0]?D[0][4]:0} ms`)},D=>{console.warn("lightening failed; the phone keeps every triangle",D),Fa(Oe,new Set([(wt.mesh||wt.pending)&&(wt.mesh||wt.pending).geometry]))}).finally(()=>{Xe.lightenPending=!1,Xe.lighten=performance.now(),R()})}if(wn.readyAt||(wn.readyAt=performance.now()),Le){let T=new uo,D=new je,M=new eo;wt.seen=()=>{let F=wt.mesh;return!F||F.castShadow||!F.visible?!!F&&F.castShadow:(F.geometry.boundingSphere||F.geometry.computeBoundingSphere(),M.copy(F.geometry.boundingSphere).applyMatrix4(F.matrixWorld),M.radius+=1,D.multiplyMatrices(Te.projectionMatrix,Te.matrixWorldInverse),T.setFromProjectionMatrix(D),T.intersectsSphere(M))}}$e.get("tier")==="phone"&&bn.wholeLadder()})()},e=>{nc(Of),console.error("island_world.glb failed to parse",e),ur("The island could not load.")});var dg=!0,jo=Wp({renderer:He,samples:ht&&+$e.get("msaa")||(Le&&!oA?4:2),halfKuwahara:!1});j2=!0;b1(jo.target);ht&&(window.POST=jo);var hg=Fp({renderer:He,scene:Oe,extraTextures:va,build:sn,overlay:$e.has("stats"),tier:()=>({memory:Le,touch:document.body.classList.contains("touch"),applied:wn.applied,ladderOn:wn.on}),load:()=>Xe,targets:()=>{let e=He.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...jo.targets()),Un){let n=Un.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return Ss.light&&Ss.light.shadow.map&&t.push({name:"shadow",w:Ss.light.shadow.mapSize.x,h:Ss.light.shadow.mapSize.y,bpp:8}),T0.cache&&t.push({name:"shadow cache",w:T0.cache.width,h:T0.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(so.on=!1);ng();function mg(e){dg=e}var{SUN:Ss,placeSun:Oy,setLiveLight:pg,updateShadowMapSize:Uy,updateShadowUniforms:qy}=Zp({scene:Oe,oilSun:Gt,plasterLive:po,visibleSunOn:nA,shadow:St,knobs:dt}),T0=e2({renderer:He,light:Ss.light,knobs:dt});ht&&(window.SHADOW_CACHE=T0);{let e=He.shadowMap,t=e.render,n=io,o=new Ce,r=n.uBranch.value.map(()=>new Ce);e.render=function(...a){if(!(Le&&dt.shadowHold&&dt.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,a);let i=n.uFlutter.value,l=[yt.heave.value,yt.roll.value,yt.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((m,u)=>{r[u].copy(m),m.set(0,0)}),n.uFlutter.value=0,yt.heave.value=yt.roll.value=yt.pitch.value=0;try{return t.apply(this,a)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((m,u)=>m.copy(r[u])),n.uFlutter.value=i,[yt.heave.value,yt.roll.value,yt.pitch.value]=l}}}if(ht){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:X,MathUtils:Qt,camera:Te,FLY:Bn,setCamMode:og,restoreHero:sA,LOOKAT:aA,HOME_DROP:$2,postMat:jo.material,Wind:ki,WIND:so,placeSun:Oy,HORIZON:By,applyHorizon:tg,COLLIDE:On,groundY:go,windowVariants:Vc,TERRAIN_PROFILE:Ms,setPainterly:mg,setLiveLight:pg,VISIBLE_SUN:H0,BUILD:sn})}var Vy=document.getElementById("fps"),Pf=0,Gf=performance.now(),ga=performance.now(),ma=0,Ci=0,ws=Nr;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{ga=performance.now()},{passive:!0});var H2=0,I0=performance.now(),Wf=new X;function gg(){if(!Ue.door||Ue.state==="ready"||Ue.pending||$e.has("nohouse"))return;Te.getWorldDirection(Wf);let e=!1;for(let t of Ue.doors){let n=t.x-Te.position.x,o=t.z-Te.position.z,r=Math.hypot(n,o);r>30||Math.abs(Te.position.y-t.y)>3||(Ue.state==="idle"&&r<20&&Ue.prefetch(),r<4.5&&n*Wf.x+o*Wf.z>.35*r&&(e=!0))}Ue.byDoor=e,e?Kr().show(Ue.state==="failed"?"try again":a1.in,()=>{Bn.on||og("fly"),En.releaseMovement(),Ue.pending=!0,Kr().show("0%",null),Ue.state==="failed"&&(Ue.state="idle"),Ue.load()}):Kr().hide()}var C0=R1(He.getContext()),N2={position:new X,rotation:new Zt,projection:new je,w:0,h:0,remember(){this.position.copy(Te.position),this.rotation.copy(Te.quaternion),this.projection.copy(Te.projectionMatrix),this.w=He.domElement.width,this.h=He.domElement.height},unchanged(){return this.w===He.domElement.width&&this.h===He.domElement.height&&this.position.distanceToSquared(Te.position)<1e-8&&1-Math.abs(this.rotation.dot(Te.quaternion))<1e-10&&this.projection.equals(Te.projectionMatrix)}};He.setAnimationLoop(e=>{if(!Xe.ready)return;let t=window.SCROLL;if(t?.busy&&(ga=performance.now(),t.inside)){Ci=ma=0,I0=ga,t.frame(e);return}let n=C0.ready(),o=performance.now(),r=Ue.pending&&Ue.state==="loading";if(r&&(Kr().show(Math.min(99,Math.round(100*Ue.progress))+"%",null),(!n||!bn.resizePending)&&N2.unchanged()&&(C0.slow||Ue.view?.covered(Te)))){Ci=ma=0,I0=o;return}En.active()&&(ga=o);let a=!(ao&&ao.busy)&&o-ga>(ws?2e4:2e3),i=dt.dragFps!==!1&&o-ga<400,m=a&&window.HOUSE_WALK?.cat?.inAction()?ws?1e3/30:1e3/60:ws?1e3/20:1e3/30,u=r?1e3/12:a?m:ws&&!i?1e3/30:0;if(ht&&(window.__rest={idle:a,minInterval:u,sinceInput:Math.round(o-ga),touch:ws}),e>0||(e=o),u||(ma=0),u){if(e<ma-4)return;ma=e-ma>u?e+u:ma+u}let A=performance.now(),c=Ci?e-Ci:A-I0;Ci=e;let s=c/1e3,h=Math.min(s,a?1/15:1/30),d=Math.min(s,.1);wn.on&&wn.readyAt&&A-wn.readyAt>3e3&&!a&&!r&&bn.tierStep(c,A,ws?40:20),wn.readyAt&&hg.frame(c),I0=A,so.on&&(H2+=h,ki.step(h),Bo.step(h),io.step(h),wt.step(h)),so.t.value=H2,xr.update(d),bs.update(d),lA.update(d),z0.update(d),n&&vg(),ao&&ao.busy?ao.tick(d):(Bn.on?ag(d):sg(d),gg(),ya.tick(d)),D0.update(Te.position,A/1e3),A-Gf>=500&&(Vy.textContent=`${Math.round(Pf*1e3/(A-Gf))} fps \xB7 wind ${ki.U.toFixed(1)} m/s`,Pf=0,Gf=A),!Bn.on&&!(ao&&ao.busy)&&(rA.update(),rg(null)),ao&&ao.near(Te.position),n&&(Pf++,hA(e),t?.busy&&t.after(h),Ue.state==="loading"||Ue.state==="idle"&&Ue.byDoor?(N2.remember(),C0.submitted()):C0.clear())});var S0=!0,P2=-1,G2=0,Zf=0;function vg(){bn.resizeForFrame()&&(Te.aspect=innerWidth/innerHeight,Bn.fov0=eg(Te.aspect),ao?.busy||(Te.fov=Bn.fov0),tg())}function hA(e=performance.now()){bn.resizePending&&vg(),window.HOUSE_WALK?.cat?.advance(e),Zf++;let t=.5*He.domElement.height*Math.abs(Te.projectionMatrix.elements[5]),n=Qs.update(Math.hypot(Te.position.x-io.cx,Te.position.z-io.cz),t);if(Qs.main(),Le){Q0.update(Te);let l=pr.update(Te),m=performance.now();(dt.shadowHold&&dt.shadowEveryFrame!==!0?l||Math.abs(n-P2)>.05||m-G2>4e3:dt.shadowEveryFrame!==!1||(Zf&1)===1)&&(S0=!0,P2=n,G2=m),He.shadowMap.autoUpdate=!1,He.shadowMap.needsUpdate=S0,S0=!1}Fr.update(Te)&&(S0=!0),dt.eyeLevel!==!1&&(jf||R0)?.eye(Te,t,dt.eyePx),Yf.update(Te),M0.update(Te);for(let l of Si)l.update(Te);Qi&&Qi.updateCamera(Te,Hr.level,ao?.busy,ao&&Kt.SEAT),Uy(),qy(),fm(so.t.value),L0.value=dt.lodOff?0:1,dt.mirrorKeep!==void 0&&(uA.value=dt.mirrorKeep),ol(Te,1,L0.value>=.5,dt.lodRangeOff),dA.update(Te),Bs?.update(Te,He);let o=window.HOUSE_WALK,r=(o?o.byClosedWall:Ue.byDoor)&&dt.doorView!==!1&&Ue.view,a=dt.roomView!==!1&&o?.windows,i=ao?.seated&&!Le&&He.shadowMap.autoUpdate&&dt.bankShadows!==!1&&t2(Te,Gt.value,io);try{if(i)for(let m of $f)m.castShadow&&(Nf.push(m),m.castShadow=!1);let l=dt.sightLines===!1?null:Vf;r&&r.begin(Te,Un,ln,Si,l),a&&a.begin(Te,o.doors,He.shadowMap,Yo,Un,ln,Si,dt.roomInMirror?null:vn,dt.roomRanges!==!1,l,Ue.view,dt.storeys!==!1?o.storeys:null),dt.turfCut!==!1&&Bs?.cut(J2(Te)),dg?jo.render(Oe,Te,dt):He.render(Oe,Te)}finally{for(;Nf.length;)Nf.pop().castShadow=!0;Ey(),a&&a.end(),r&&r.end()}}window.RENDER_ONCE=hA;ht&&(window.BODIES=Lo);window.STEP=e=>{Bn.on?ag(e):sg(e),gg()};window.HOUSE=Ue;W2();
