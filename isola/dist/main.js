import{$ as XA,A as va,B as xa,C as ki,D as Zo,E as S0,F as M0,G as Ti,H as GA,I as WA,J as Di,K as OA,L as UA,M as qA,N as Q0,O as VA,P as KA,Q as YA,R as zi,U as jA,Z as JA,a as Fn,b as mt,ba as R0,c as DA,ca as $A,d as zr,da as ZA,ea as e1,fa as t1,g as ge,ga as o1,h as Tt,ha as n1,i as xs,ia as r1,j as zA,ka as ya,l as Wo,la as k0,ma as _i,n as Oo,na as T0,o as po,oa as a1,p as dr,pa as s1,qa as Li,ra as i1,sa as Fi,t as Mi,u as En,v as _A,w as Qi,x as LA,y as FA,z as hr}from"./chunk-C2CK6PAR.js";import{a as Ri,b as I0,c as HA,d as C0,e as NA,f as PA}from"./chunk-SPIK5QBZ.js";import{$ as y0,A as Ro,Aa as Ce,B as ko,Bb as QA,C as ua,Ca as gA,Cb as Ci,D as xn,Da as kt,Db as vs,E as tA,Ea as wi,Eb as RA,F as oA,Fa as Ei,G as nA,Ga as ao,H as rA,Ha as yn,Hb as kA,I as aA,J as sA,Ja as vA,Jb as Si,K as iA,Ka as bi,L as cA,La as gs,M as v0,Ma as Ot,Mb as b0,N as lA,Na as xA,Nb as TA,Oa as yA,Ob as B0,Pa as pa,Pb as Ve,Qa as wA,Ra as Ln,T as ms,U as x0,V as fo,Va as Go,W as fA,X as AA,Xa as EA,Y as uA,Za as bA,_ as da,_a as BA,a as kr,aa as dA,b as Tr,ba as Ct,c as Vf,ca as ke,cb as IA,d as Kf,da as ha,e as Yf,eb as w0,f as g0,fb as CA,g as ot,ga as Et,gb as SA,ha as ur,hb as Bi,i as jf,ia as hA,ib as MA,ja as Kt,k as Jf,ka as $,kb as Ii,l as Xf,la as ct,lb as wn,m as $f,ma as Yt,mb as E0,n as Zf,na as yi,o as hs,oa as je,p as Aa,qa as ma,qb as ga,r as _n,ra as lt,ta as bt,u as Vt,ua as ps,va as we,w as xi,wa as mA,x as lo,xa as pA,y as eA,ya as Ye,z as Dr,za as et}from"./chunk-Y3J2SMRY.js";import"./chunk-WOT6VMZA.js";function c1(e,t,n=!0){let o=e.geometry,r=o.attributes._flower_root,a=o.index;if(!r||!a)return null;let l=[],f=[],m=new Map,u=o.attributes.position,A=new $;for(let I=0;I<a.count;I+=3){let E=a.getX(I),x=Math.floor(r.getX(E)/12)*128+Math.floor(r.getZ(E)/12),b=m.get(x);b||(b={box:new ct,indices:[],ordinal:[],far:[],starts:[]},m.set(x,b));let w=t?.get(E);if(w){for(let p=0;p<w.length;p+=3)f.push(I),b.starts.push(I);b.far.push(...w),l.push(...w)}b.ordinal.push(I);for(let p=I;p<I+3;p++){let i=a.getX(p);b.box.expandByPoint(A.fromBufferAttribute(u,i)),b.indices.push(i)}}if(m.size<2)return null;let c=l.length?Uint32Array.from(f):null;c&&o.setIndex(new we(new a.array.constructor(l),1));let s=e.matrixWorld.getMaxScaleOnAxis(),h=[];for(let[I,E]of m){let x=new et;for(let[B,C]of Object.entries(o.attributes))x.setAttribute(B,C);let b=E.indices.length,w=new a.array.constructor(b+E.far.length);w.set(E.indices),w.set(E.far,b),x.setIndex(new we(w,1)),x.setDrawRange(0,b),x.boundingBox=E.box,x.boundingSphere=E.box.getBoundingSphere(new Yt);let p=E.box.clone().applyMatrix4(e.matrixWorld).getSize(A);x.boundingSphere.radius=(p.length()*.5+.52)/s;let i=new Ce(x,e.material);i.name=e.name+"_field_"+I,i.position.copy(e.position),i.quaternion.copy(e.quaternion),i.scale.copy(e.scale),i.updateMatrix(),i.matrixAutoUpdate=!1,i.customDepthMaterial=e.customDepthMaterial,i.castShadow=e.castShadow,i.receiveShadow=e.receiveShadow,i.renderOrder=e.renderOrder,i.userData=e.userData,e.parent.add(i);let y=E.box.clone().applyMatrix4(e.matrixWorld);h.push({mesh:i,ordinal:Uint32Array.from(E.ordinal),offset:b,region:y,far:E.starts.length?Uint32Array.from(E.starts):null,small:!1})}o.boundingSphere||o.computeBoundingSphere();let d=o.boundingSphere.clone().applyMatrix4(e.matrixWorld);function g(I,E){let x=0,b=I.length;for(;x<b;){let w=x+b>>>1;I[w]<E?x=w+1:b=w}return x*3}function v(I){let E=n?o.drawRange.count:1/0,x=I.position.distanceTo(d.center)>d.radius+21;e.visible=x,x&&c&&o.setDrawRange(0,g(c,E));for(let b of h){let{mesh:w,ordinal:p,offset:i,region:y,far:B}=b;if(x){b.small=!!B,w.visible=!1;continue}b.small=B&&y.distanceToPoint(I.position)>(n?b.small?10:13:b.small?15:19);let C=g(b.small?B:p,E);w.geometry.setDrawRange(b.small?i:0,C),w.visible=C!==0}}return{meshes:h.map(I=>I.mesh),update:v}}var ys=2*Math.PI,{sin:en,cos:wa}=Math,_r=e=>e-Math.floor(e),Ea=e=>Math.min(1,Math.max(0,e));function U2(e){let t=atob(e),n=new Uint8Array(t.length);for(let a=0;a<t.length;a++)n[a]=t.charCodeAt(a);let o=new Float32Array(n.buffer),r=[];for(let a=0;a<o.length;a+=8)r.push({x:o[a],y:o[a+1],z:o[a+2],n:o[a+3],dx:o[a+4],h:o[a+5],dz:o[a+6],yellow:o[a+7]<0?void 0:o[a+7]>0});return r}async function l1(e,t){let n=e.geometry;if(!n.userData.plants)return!1;let o=new Map,r=U2(n.userData.plants),a=new $,l=e.matrixWorld.clone().invert(),f=r.length*86,m=new Float32Array(f*3),u=new Float32Array(f*3),A=new Uint16Array(f*2),c=new Uint16Array(f),s=new Uint8Array(f),h=new Uint8Array(f),d=new Uint8Array(f),g=new Uint32Array(r.length*3*80),v=0,I=0,E=0;function x(w,p,i){g[I++]=w,g[I++]=p,g[I++]=i}for(let w of r){let te=function(ye,qe,be,Le,Y,pe,Ee,Ge){let Re=v++;return a.set(ye,qe,be).applyMatrix4(l),m[Re*3]=a.x,m[Re*3+1]=a.y,m[Re*3+2]=a.z,u[Re*3]=p,u[Re*3+1]=i,u[Re*3+2]=y,A[2*Re]=Math.round(65535*Ea(pe)),A[2*Re+1]=Math.round(65535*Ea(Ee)),c[Re]=Math.round(65535*Ea(Le)),s[Re]=Y,d[Re]=H,h[Re]=Math.round(255*Ea(Ge/1.5)),Re},Z=function(ye,qe,be,Le,Y){let pe=te(ye,qe,be,Le,0,0,Y,.74);te(ye,qe,be,Le,0,1,Y,1.08),X>=0&&(x(X,X+1,pe),x(pe,X+1,pe+1)),(Y===0||Y===.61||Y===.95||Y===1)&&ee.push(pe),X=pe},he=function(ye,qe,be,Le,Y,pe,Ee,Ge){let Re=wa(ye),ft=en(ye),nt=qe*Re-be*ft,It=qe*ft+be*Re,At=nt*Ae+Le*re;return te(q+P*(k*At-z*It),W+P*(Le*Ae-nt*re),U+P*(z*At+k*It),1,Y,pe,Ee,Ge)};E&&!(E%32)&&await t(),E++;let{x:p,y:i,z:y}=w,B=_r(en(21.92*p+43.17*y)*31415.926),C=_r(B*23.47),S=_r(B*137.16),M=_r(B*317.13)*ys,k=wa(M),z=en(M),R=en(1.13*p+.62*y)*en(.84*y-.45*p),T=B<.1+.15*Math.max(0,R)?3:B>.96+.1*Math.min(0,R)?4:w.yellow??C>.5?2:1,D=T===4,Q=T===2,N=T===3,F=w.n&&w.h/w.n>.13&&w.h/w.n<.65,L=(F?w.h/w.n:.32+.1*C)*(.96+.28*(S-.42)+.068*R+(D?.19:Q?-.04:N?-.08:0)),P=(.046+.018*C)*Ea(L*3.8+.14)*(D?.66:N?.77:Q?.87:1),H=Math.round(255*Ea(L*2.45)),G=F?Math.min(.76,.57*L/Math.max(.001,Math.hypot(w.dx,w.dz)/w.n)):0,O=F?w.dx*G/w.n:.07*k,V=F?w.dz*G/w.n:.07*z,J=(D?.07:.022)+.012*C,q=p+O+k*J,W=i+L,U=y+V+z*J,oe=v,ae=[],ee=[];o.set(oe,ae);let X=-1;for(let ye of[0,.32,.61,.82]){let qe=ye*ye,be=ye*(1.16-.16*ye),Le=D?.028*qe:J*qe,Y=p+O*be+k*Le,pe=i+ye*L,Ee=y+V*be+z*Le;if(Z(Y,pe,Ee,qe,ye),ye===0||ye>.7)continue;let Ge=M+(ye<.5?2.56:-.42)+S*.8,Re=wa(Ge),ft=en(Ge),nt=(ye<.5?.096:.072)*(.71+.49*C),It=(fe,Ze,K,j)=>te(Y+(Re*fe-ft*Ze)*nt,pe+K*nt,Ee+(ft*fe+Re*Ze)*nt,qe,6,.5+Ze*1.98,fe,j),At=It(0,0,0,.67),st=It(.51,-.24,.37,.87),Mt=It(.52,0,.31,1.18),Nt=It(.55,.22,.4,.74),no=It(1,0,.73+S*.19,1.21);ae.push(At,st,no,At,no,Nt),x(At,st,Mt),x(At,Mt,Nt),x(st,no,Mt),x(Mt,no,Nt)}D&&(Z(q-.073*k,W+.002,U-.073*z,.86,.91),Z(q-.046*k,W+.026,U-.046*z,.96,.95),Z(q-.022*k,W+.014,U-.022*z,.995,.98)),Z(q,W,U,1,1);for(let ye=1;ye<ee.length;ye++){let qe=ee[ye-1],be=ee[ye];ae.push(qe,qe+1,be,be,qe+1,be+1)}let se=D?1.85+.28*C:.108+.5*_r(B*52.1),Ae=wa(se),re=en(se),ue=he(0,0,0,-.145,7,.5,0,.68),Se=v;for(let ye=0;ye<5;ye++)he(ye*ys/5,.306,0,.066,7,ye/4,1,.89+.19*en(ye*3+M));for(let ye=0;ye<5;ye++)x(ue,Se+ye,Se+(ye+1)%5);let Be=D||Q||N?5:8,xe=D?1.25:Q?.71:N?.28:.31+.12*S,Te=he(0,0,0,0,T,.5,0,.73),Me=[];for(let ye=0;ye<Be;ye++){let qe=B*ys+ys*ye/Be,be=.91+.167*_r(B*27+9.13*ye),Le=(N?.335:D?.548:Q?.5:.271)*be,Y=xe*(.77+.47*_r(ye*4.31+17*B)),pe=.99+.161*wa(qe+M-.45)+.103*en(ye*71.3+B),Ee=(st,Mt,Nt,no)=>he(qe,st*be,Mt*Le,Nt,T,.5+.5*Mt,st,no*pe),Ge=Ee(.43,-.89,.39*Y,.85),Re=Ee(.45,.91,.42*Y,.98),ft=Ee(.748,-1,.8*Y+.09,1.12),nt=Ee(.787,.98,.82*Y+.073,.96),It=Ee(.96,-.491,Y+.032,1.18),At=Ee(1,.4,.906*Y,1.02);if(Me.push(ft,At),Q||D){let st=Ee(.591,0,.34*Y,.81);x(Te,Ge,st),x(Te,st,Re),x(Ge,ft,st),x(ft,It,st),x(st,It,At),x(st,At,nt),x(st,nt,Re)}else x(Te,Ge,Re),x(Ge,ft,It),x(Ge,It,Re),x(Re,It,At),x(Re,At,nt)}for(let ye=0;ye<Me.length;ye++)ae.push(Te,Me[ye],Me[(ye+1)%Me.length]);let ie=he(0,0,0,0,5,.5,.5,.48),ce=he(0,0,0,D?.53:Q?.302:.244,5,.5,.5,1.19),ve=v,De=D?5:Q?6:8,_e=D?.107:Q?.163:.193+.022*C,Pe=D?.344:Q?.192:.122;for(let ye=0;ye<De;ye++){let qe=ys*ye/De;he(qe,_e,0,Pe+.025*(ye%2),5,.5+.5*wa(qe),.5+.5*en(qe),.89+.137*en(qe))}for(let ye=0;ye<De;ye++){let qe=ve+ye,be=ve+(ye+1)%De;x(ce,qe,be),x(ie,be,qe)}}if(v>f||I>g.length)throw Error("Flower field exceeded its bounds");let b=(w,p,i,y=!1)=>n.setAttribute(w,new we(p.subarray(0,v*i),i,y));return b("position",m,3),b("_flower_root",u,3),b("uv",A,2,!0),b("_flower_flex",c,1,!0),b("flowerForm",s,1),b("flowerWind",d,1,!0),b("flowerTone",h,1,!0),n.deleteAttribute("normal"),n.setIndex(new we(v<=65535?Uint16Array.from(g.subarray(0,I)):g.subarray(0,I),1)),n.computeBoundingBox(),n.computeBoundingSphere(),o}var f1=`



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
`;var q2=.35,V2=.7,ws={top:7.75,fall:.812,ridge:-3.52};function K2(e=0){let t=q2+e,[n,o]=mt.x,[r,a]=mt.z,l=Math.SQRT1_2,f=Math.hypot(1,ws.fall),m=[[1,0,0,o-t],[-1,0,0,-n-t],[0,0,1,a-t],[0,0,-1,-r-t],[0,-1,0,-.05]];for(let u of[1,-1])for(let A of[1,-1]){let c=u>0?o-t:n+t,s=A>0?a-t:r+t;m.push([u*l,0,A*l,l*(u*c+A*s-V2)])}for(let u of[1,-1])m.push([0,1/f,u*ws.fall/f,(ws.top-1.3*e+u*ws.fall*ws.ridge)/f]);return m}var Y2=.55;function Es(e,t=0){let n=t?null:Es(e,Y2),o=new ha().setFromMatrix4(e),r=new $().setFromMatrixPosition(e),a=new $,l=K2(t).map(([E,x,b,w])=>(a.set(E,x,b).applyMatrix3(o),[a.x,a.y,a.z,w+a.dot(r)])),f=l.length,m=new Float64Array(f),u=Float64Array.from(l.flat()),A=e.clone().invert(),c=0,s=0,h=0;function d(E){if(a.copy(E).applyMatrix4(A),a.x>mt.x[0]-.1&&a.x<mt.x[1]+.1&&a.z>mt.z[0]-.1&&a.z<mt.z[1]+.1)return!1;n?.from(E),c=E.x,s=E.y,h=E.z;for(let x=0;x<f;x++)m[x]=l[x][0]*c+l[x][1]*s+l[x][2]*h-l[x][3];return!0}function g(E,x,b){let w=0,p=1;for(let i=0,y=0;i<f;i++,y+=4){let B=m[i],C=u[y]*E+u[y+1]*x+u[y+2]*b-u[y+3];if(B>0){if(C>=0)return!1;let S=B/(B-C);S>w&&(w=S)}else if(C>0){let S=B/(B-C);S<p&&(p=S)}if(w>=p)return!1}return!0}function v({min:E,max:x}){if(!g((E.x+x.x)/2,(E.y+x.y)/2,(E.z+x.z)/2))return!1;for(let b=0;b<8;b++)if(!g(b&1?x.x:E.x,b&2?x.y:E.y,b&4?x.z:E.z))return!1;return!0}function I({min:E,max:x}){for(let b=0,w=0;b<f;b++,w+=4)if(m[b]>0&&u[w]*(u[w]>0?E.x:x.x)+u[w+1]*(u[w+1]>0?E.y:x.y)+u[w+2]*(u[w+2]>0?E.z:x.z)-u[w+3]>=0)return!0;return!1}return{from:d,hides:v,apart:I,through:g,solid:!0,self:n}}var{cos:Hi,sin:ba,abs:A1,PI:j2}=Math,Hn=-1.921;function u1(e,t,n){function f(A,c,s,h,d,g,v=.004){let I=ge(...A),E=ge(...c).sub(I),x=E.length();E.normalize();let b=(A1(E.y)>.92?ge(0,0,1):ge(0,1,0)).cross(E).normalize(),w=E.clone().cross(b),p=s/2,i=h/2,y=v,B=[[-p,-i+y],[-p+y,-i],[p-y,-i],[p,-i+y],[p,i-y],[p-y,i],[-p+y,i],[-p,i-y]],C=ba(8*g)*.246,S=Hi(7*g)*.726,M=(z,R)=>{let[T,D]=B[R%8],Q=I.clone().addScaledVector(E,x*z).addScaledVector(b,T).addScaledVector(w,D),N=Q.z<.798?.63:1,F=.53+.29*(1+D/i)+.18*A1(T)/p+.06*Hi(g);return t(Q,d,N*F,x*(z-.5)+C,S+.73*D+.64*T,-42,g)},k=e.mark().vertex;for(let z=0;z<8;z++)M(0,z),M(1,z);for(let z=0;z<8;z++){let R=k+z*2,T=k+(z+1)%8*2;e.face(R,T,R+1,T+1,!1),z>0&&z<7&&(e.face(k,T,R,void 0,!1),e.face(k+1,R+1,T+1,void 0,!1))}for(let z=0;z<16;z+=4){let R=k+z,T=k+(z+4)%16;e.farFace(R,T,R+1,T+1)}e.farFace(k,k+12,k+4,k+8),e.farFace(k+1,k+5,k+13,k+9)}function m(A,c,s,h){e.grid(3,8,(d,g)=>{let v=Tt*d,I=h*(1-.93*g*g*g),E=ge(A+I*Hi(v),c+I*ba(v),s+h*(1.71*g-1.56*g*g)-.001);t(E,g===1?5650464:g>0?13215074:5390387,.95+.31*ba(v))},!1)}let u=Hn;for(let A of[-1,1]){let c=u+A*.322;f([c,.239,.746],[c,.436,.746],.049,.093,6571570,2),f([c,.386,.738],[c,.386,1.062],.062,.034,7557691,5),f([c,.267,.77],[c,.379,.997],.041,.036,7557691,6),m(c,.252,.793,.007)}f([u-.482,.413,.888],[u+.482,.413,.888],.328,.028,7557691,4),f([u-.478,.504,.769],[u+.478,.504,.769],.031,.153,6571570,1);for(let A of[-1,1]){let c=u+A*.474;f([c,.497,.747],[c,.497,1.023],.036,.177,8476727,A+4),f([c,.59,.74],[c,.59,1.028],.058,.03,9727815,A+7)}f([u-.492,.459,1.038],[u+.492,.459,1.038],.038,.084,8476727,3),f([u-.492,.544,1.038],[u+.492,.544,1.038],.038,.084,8476727,6),f([u-.5,.421,1.042],[u+.5,.421,1.042],.049,.021,6767919,8),f([u-.512,.59,1.043],[u+.512,.59,1.043],.058,.03,9727815,7);for(let A of[-1,1])for(let c of[.461,.536])m(u+A*.466,c,1.057,.006);e.grid(5,21,(A,c)=>{let s=.562+.008*ba(j2*c)+.004*ba(27*A+4*c)+.003*Hi(28*c+A),h=ge(u+(A-.5)*.932,s,1.026-.247*c);t(h,n(4732704,6309936,c),.64+.18*ba(13*A+6*c),2*A-1,c,-85,0)},[3,2])}var{cos:tt,sin:He,abs:Ni,PI:go}=Math,J2=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],D0=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],X2=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function Ba(e,t,n,o){return r=>{let a=1-r;return e.clone().multiplyScalar(a*a*a).addScaledVector(t,3*a*a*r).addScaledVector(n,3*a*r*r).addScaledVector(o,r*r*r)}}function d1(e,t=[]){let n=[],o=new lt,r=new lt,a=[{vertex:0,near:0,far:0}],l=(x,b,w)=>o.set(x).lerp(r.set(b),w),f=ge(0,0,0),m=0,u=0;function A(x,b,w=1,p=0,i=0,y=0,B=0){let C=e.point(f.set(x.x+m,x.y-u,x.z),b,w);return n.push(Math.round(127*p),Math.round(127*i),y,Math.round(125*He(B*19.3))),C}function c(x,b,w,p,i){let y,B,C;e.grid(p,4,(S,M,k)=>{if(!k){y=x(M);let D=x(M+.001).sub(x(M-.001)).normalize();B=D.clone().cross(ge(1,0,.47)).normalize(),C=D.cross(B)}let z=Tt*S,R=b+(w-b)*M,T=y.clone().addScaledVector(B,R*tt(z)).addScaledVector(C,R*He(z));A(T,l(4608817,9349972,M),.86+.26*tt(z+.5),2*S-1,M,0,i)},[1,p>7?4:3])}function s(x,b,w,p,i,y,B=!1){let C=tt(b),S=He(b),M=.59*He(y*7),k=He(y*3.4)>.26,z=B?k?5276754:9675598:k?7379288:10990417,R=B?4:w>.105?7:5,T=B?2:4;e.grid(R,T,(D,Q)=>{let N=2*D-1,F=Ni(N),_=He(go*(.005+.99*Q)),L=.96+.046*He(Q*27+y)+.043*He(Q*35+N),P=B?1+.13*He(11*Q+y)+.086*tt(7*Q):1,H=p*P*_**(B?.62:.86)*(.54+.97*Q)*N*L,G=Q*w,O=.218*w*He(y*4)*Q*Q,V=M+.53*He(y*6+.7)*Q+.128*He(7*Q+y),J=H*tt(V)+O,q=i*Q+w*(.26*He(Q*go*.97)-.095*Q*Q)+H*He(V)+p*_*(.163*F+.132*He(Q*8+y)*N),W=x.clone().add(ge(C*G-S*J,q,S*G+C*J));W.z=Math.max(.818,W.z);let U=k?1129520:1327920,te=(.192+.73*Q)*(.93+.15*He(y)),oe=.61+.28*Q+.23*tt(b),ae=(B?.98:1.06)*oe*(1-.22*N+.14*F+.09*He(Q*7+y))*(.58+.51*Math.min(1,Math.max(0,(W.y-.54)*6.9)));A(W,l(U,z,te),ae,N,Q,42,y)},[T,Math.ceil(R/2)])}function h(x,b,w){let[p,i,y,B,C,S,M,k,z,R]=x,T=R>1,D=ge(Hn+p,i,y),Q=ge(B,C,S).normalize(),N=ge(0,1,0).cross(Q).normalize(),F=Q.clone().cross(N),_=W=>N.clone().multiplyScalar(tt(W)).addScaledVector(F,He(W)),L=(W,U,te)=>D.clone().addScaledVector(Q,M*U).addScaledVector(_(W),M*te),P=w*3.81,H=b.clone().lerp(D,.43).add(ge(.03*He(w),.024,-.019*tt(w*4))),G=Ba(b,H,L(0,-1.06,0),D);c(G,.0039,.0027,8,w);let O=Math.atan2(y-b.z,Hn+p-b.x);for(let W=0;W<(T?1:3);W++){let U=.229+W*.176+.026*He(w),te=.096+.021*tt(w*7+W)-.017*W,oe=O+(W%2?1:-1)*(1.14+.45*tt(w+W));s(G(U),oe,te,te*(.298-.022*W),.034-.005*W+.022*tt(w*6+W),w+2.16*W)}for(let W=0;W<5;W++){let U=P+W*Tt/5,te=_(U-go/2);e.grid(4,2,(oe,ae)=>{let ee=2*oe-1,X=-.195+.255*ae+(T?.56*ae*ae:-.082*ae*ae),Z=.036+(T?.388:.516)*He(ae*1.78),se=L(U,X,Z).addScaledVector(te,M*.15*ee*(.04+He(ae*go)));A(se,l(3167288,9083457,ae),oe===.5?1.14:.81,ee,ae,0,U)},!1)}let[V,J,q]=J2[k];for(let W=0;W<z;W++){let U=P+2.49*W,te=P+W*Tt/z+.078*tt(U*6),oe=_(te-go/2),ae=_(te),ee=.973+.064*tt(U*3),X=(T?.317:He(go/z)*.99)*(.94+.14*He(U*7)),Z=R+.11*He(U*4)+.103*(W%2),se=.129*tt(U*5);e.grid(T?4:8,T?4:8,(Ae,re)=>{let he=2*Ae-1,ue=Ni(he),Se=he*he,Be=X*(.049+He(go*(.009+.958*re))**.59)*(.61+.798*re),xe=re*re*re,Te=.045*(1-ue)**3,Me=.021*tt(he*6+U)+.011*He(he*14+U*4)-Te,ie=.038+ee*re+xe*(Me-.044*Se),ce=.012+re*(.14+Z*re)+xe*(se+.063*He(he*6+U)-.19)+Se*Be*(.33+.14*tt(U))+.119*Be*he*(He(U*8)+.61)+.011*re*He(9*he+U*3);T&&(ie=.032+.38*He(2.55*re),ce=.012+re*1.04-.079*xe*Se);let ve=D.clone().addScaledVector(ae,M*ie).addScaledVector(oe,M*Be*he).addScaledVector(Q,M*ce),De=re<.5?l(V,J,Math.min(1,2.3*re)):l(J,q,2*re-1),_e=(.86+.052*re+.081*tt(te))*(.96+.129*he+.087*tt(2*go*he+U)*re-.172*ue**4);A(ve,De,_e,he,re,85,U)},T?[2,2]:[4,3])}if(T){e.grid(3,8,(W,U)=>{let te=L(W*Tt,.788+.279*U,.245*tt(go*.5*U));A(te,l(V,J,U),.69+.26*U)},[2,3]);return}e.grid(4,12,(W,U)=>{let te=W*Tt,oe=L(te,.026+.172*He(go*.5*U),.186*tt(go*.5*U));A(oe,l(9782044,k===0?16761134:16230950,U),.76+.42*U+.12*He(te),2*W-1,U,127,P)},[3,2]);for(let W=0;W<15;W++){let U=P+W*Tt/15+.066*He(W*7),te=.029+.008*tt(U*8),oe=L(U,.145+.044*He(U*7),.234+.035*tt(U*7+P)),ae=L(U,.032,.14),ee=_(U-go/2),X=oe.clone().addScaledVector(Q,M*.034),Z=oe.clone().addScaledVector(Q,-M*.034),se=A(ae.clone().addScaledVector(ee,-M*.013),11883814),Ae=A(ae.clone().addScaledVector(ee,M*.013),11883814),re=A(oe.clone().addScaledVector(ee,-M*.013),16766055),he=A(oe.clone().addScaledVector(ee,M*.013),16766055);e.face(se,Ae,re,he,!1);let ue=A(X,16772225,1.34),Se=A(Z,12938258),Be=W%3===1?16759848:16765510;for(let xe=0;xe<4;xe++)A(oe.clone().addScaledVector(_(U+xe*go/2),te*M),Be,.98+.14*He(U+xe));for(let xe=0;xe<4;xe++){let Te=Se+1+xe,Me=Se+1+(xe+1)%4;e.face(Te,Me,ue,void 0,!1),e.face(Me,Te,Se,void 0,!1)}}}function d(x,b,w){let[p,i,y]=b,B=Math.atan2(y,p),C=ge(x.x+p,i,x.z+y),S=Ba(x,x.clone().add(ge(.065*p,.104,.017)),C.clone().add(ge(-.36*p,.027,-.26*y)),C);c(S,.004,.0021,5,w);for(let M=0;M<6;M++){let k=M*2.4+w,z=M>>1,R=.387+.227*z+.037*(M%2),T=.113+.023*tt(k)-.009*z,D=.052-.011*z+.038*He(4*k),Q=B+(M%2?1:-1)*(.765+.481*tt(k)+.26*z)+.298*He(w);s(S(R),Q,T,T*(.287+.059*tt(3*k)),D,k)}s(C,B+.132*He(w),.097+.028*He(w*8),.03,.016+.027*tt(w),w)}function g(x){for(let{x:w,z:p,seed:i,shoots:y,heads:B,buds:C}of x){a.push(e.mark());let S=ge(Hn+w,.541,p),M=Ba(S,ge(S.x,.584,p+.011),ge(S.x-.025*He(i),.617,p),ge(S.x+.025*tt(i),.655,p+.026));c(M,.0061,.0042,5,i);for(let k=0;k<y.length;k++){let z=i+k*.896,R=S.clone().add(ge(.043*tt(z*3),0,.048*He(z)));d(R,y[k],z)}for(let k=0;k<C.length;k++)h([...C[k],5,1.18],M(.46+k*.16),i+2.35+k);for(let k=0;k<B.length;k++)h(B[k],M(.52+.148*k),i+.91*k)}for(let w=0;w<8;w++){let p=w*2.48+(x===D0?.9:1.8),i=ge(Hn-.397+.112*w,.548,.969+.019*He(p)),y=i.clone().add(ge(.026*tt(p),.097+.025*He(p*23),.051)),B=Ba(i,i.clone().add(ge(0,.059,.01)),y.clone().add(ge(.021,0,-.03)),y);c(B,.0029,.0023,4,p);for(let C=0;C<5;C++){let S=p+C*2.379;s(B(.641+.089*C),1.57+2.49*tt(S),.096+.022*He(S),.032,.017+.013*tt(S*3),S,!0)}}a.push(e.mark());let b=x===D0?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[w,p,i,y]of b){let B=ge(Hn+w,.548,.951),C=ge(B.x+.332*i,.623,1.094),S=Ba(B,B.clone().add(ge(.014,.151,.061)),C.clone().add(ge(-.005,.046,0)),C),M=ge(B.x+i,p,1.104+.021*tt(y)),k=Ba(C,C.clone().add(ge(.017,.48*(p-.623),.021)),M.clone().add(ge(.035*He(y),.031,.013)),M);c(S,.003,.0026,6,y),c(k,.0026,.0013,6,y);for(let R=0;R<3;R++){let T=y+2.4*R;s(S(.31+.189*R),1.57+He(T),.094+.019*He(T),.033,.006+.026*tt(T),T)}let z=Math.ceil((.66-p)*29);for(let R=0;R<=z;R++){let T=R/z,D=k(T),Q=y+3.71*R,N=(.054+.014*tt(Q))*(1-.32*T),F=R===z?.21*He(Q):(R%2?1:-1)*(.794+.35*He(Q)),_=-.143+.63*tt(Q*3);e.grid(5,4,(L,P)=>{let H=2*L-1,G=H*.413*N*He(go*(.005+.99*P))**.66*(1.36-.767*P),O=N*P-.29*Ni(G),V=ge(D.x+He(F)*O+tt(F)*G,D.y-tt(F)*O+He(F)*G,D.z+.28*N*He(go*P)+.24*Ni(G)+_*G+.25*O),q=R>=z-2?10795347:tt(Q)>.49?7442767:6133577;A(V,l(1654311,q,.36+.63*P),.834-.197*H+.127*He(Q*7),H,P,42,Q)},[4,3])}}u1(e,A,l)}g(D0),m=5.838-Hn,u=.043,g(X2);let v=e.finish("Kitchen wildflowers"),I=v.geometry,E=new Int8Array(4*I.attributes.position.count);E.set(n,a[1].vertex*4);for(let x=0;x<t.length;x+=5)E.set([Math.round(127*t[x+1]),Math.round(127*Math.min(1,t[x+2])),t[x+3],Math.round(125*He(t[x+4]*19.3))],t[x]*4);return I.setAttribute("floret",new mA(E,4,!0)),$2(v,a,e.mark()),v}function $2(e,t,n){let o=e.geometry,r=o.attributes.position,a=ge(0,0,0),l=new je,f=new ao;for(let w=0;w<t.length;w++){let p=t[w],i=(t[w+1]??n).vertex;p.box=new ct;for(let y=p.vertex;y<i;y++)p.box.expandByPoint(a.fromBufferAttribute(r,y));p.box.expandByScalar(.195),p.wide=p.box.clone().expandByScalar(.15)}let m=null;e.onBeforeShadow=()=>{let w=e.userData.lod;w.near===o.index&&!o.drawRange.start&&o.drawRange.count===1/0&&(m=o.index,o.setIndex(w.far))},e.onAfterShadow=()=>{m&&o.setIndex(m),m=null};let{near:u,far:A}=e.userData.lod,c=t[1].near-t[1].far,s=new we(new u.array.constructor(A.count+c),1);s.array.set(u.array.subarray(0,t[1].near)),s.array.set(A.array.subarray(t[1].far),t[1].near);for(let w of[...t,n])w.mixed=w.far?w.far+c:0;let h=ge(Hn,.705,.924),d=ge(5.838,.662,.924),g=ge(0,0,0),v=!1,I=!1,E=null,x=ge(4.666,1.216,-8.097),b=(w,p)=>a.copy(w).applyMatrix4(e.matrixWorld).distanceToSquared(g)>p*p;e.onBeforeRender=(w,p,i)=>{if(o.drawRange.start||o.drawRange.count!==1/0||i.isArrayCamera||o.index!==u&&o.index!==A)return;let y=o.index===u?"near":"far";g.setFromMatrixPosition(i.matrixWorld),y==="near"&&b(h,6)&&b(d,6)&&(y=b(x,6)?"far":"mixed",o.setIndex(y==="far"?A:s),I=!0),l.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(e.matrixWorld),f.setFromProjectionMatrix(l);let B=0,C=t.length;E||=Es(new je);let S=E.from(a.copy(g).applyMatrix4(l.copy(e.matrixWorld).invert())),M=z=>!f.intersectsBox(z.box)||S&&E.self.hides(z.wide);for(;B<C&&M(t[B]);)B++;for(;C>B+1&&M(t[C-1]);)C--;if(!B&&C===t.length)return;let k=(t[B]??n)[y];o.setDrawRange(k,(t[C]??n)[y]-k),v=!0},e.onAfterRender=()=>{I&&o.setIndex(u),I=!1,v&&o.setDrawRange(0,1/0),v=!1}}function h1(e){e.uniforms.uGardenBrush=po(),e.uniforms.uTimber=Wo(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=dr+Oo+`varying vec4 vFloret;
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
    }`)}var{sin:Ke,cos:Rt,abs:Z2,PI:mr}=Math,bs={x:1.466,y:2.511,z:-8.026,pitch:.36},eg=[.12,.42,.68,.88,.99,1,.86,.4],tg=[.1,.42,.74,.93,.97,.78,.46,.02];function p1(e,t,n,o,r,a,l,f,m,u=!1){let A=u?eg:tg,c=A.length-1;e.grid(c,4,(s,h,d,g)=>{let v=2*s-1,I=Math.abs(v),E=u?0:.05*Ke(h*23+m)+.04*Ke(h*37+v*2),x=A[g]*(1+E*I),b=h*h*h,w=u?h+b*(.05*I-.075*(1-I)**2+.02*Ke(v*7+m)):h-.03*I*h,p=u?(.52*v*v*x+h*h)*.64+b*(.1*Ke(v*4+m)-.16*I*I)+.06*Ke(m*3)*v:(.3*I*x+h*h)*.64+.1*I*Ke(h*15+m+v*2)*x,i=n.clone().addScaledVector(o,w).addScaledVector(r,v*x).addScaledVector(a,p);t(e.point(i,Pi(l,f,h),(u?.98+.05*v:1.04-.09*v-.05*I)*(.78+.3*h)),v,h,u?85:42,m)},[4,u?5:4])}var og=new lt,ng=new lt,Pi=(e,t,n)=>og.set(e).lerp(ng.set(t),Math.min(1,n*1.55)),m1=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function rg(e,t,n,o,r,a,l,f,m,u){e.grid(m1.length-1,2,(A,c,s,h)=>{let[d,g]=m1[h],v=2*A-1,I=s===1?Math.max(0,d):d,E=.2*Ke(mr*Math.max(0,d))-.17*d*d,x=n.clone().addScaledVector(r,l*I).addScaledVector(o,l*g*v).addScaledVector(a,l*(E-.24*g*Math.abs(v)));t(e.point(x,Pi(f,m,.18+.62*g*Math.abs(v)+.3*Math.max(0,d)),(s===1?1.26:.88+.14*v)*(.86+.12*Rt(u*5))),v,Math.max(0,d),42,u)},[2,3])}function ag(e,t,n,o,r,a,l,f=5){let m=o.clone().normalize(),u=ge(0,1,0).cross(m).normalize(),A=m.clone().cross(u);for(let s=0;s<f;s++){let h=Tt*s/f+l,d=r*(f===5?.54:.31),g=u.clone().multiplyScalar(Rt(h)).addScaledVector(A,Ke(h)).multiplyScalar(r*(1+.13*Ke(s*13+l))),v=A.clone().multiplyScalar(Rt(h)*d).addScaledVector(u,-Ke(h)*d);p1(e,t,n,g,v,m.clone().multiplyScalar(r*(.39+.26*Rt(5*s+l))),...a,l+s*2.4,!0)}let c=(s,h,d)=>n.clone().addScaledVector(m,r*h).addScaledVector(u,r*d*Rt(s)).addScaledVector(A,r*d*Ke(s));e.grid(3,8,(s,h)=>{let d=s*Tt;t(e.point(c(d,.02+.17*Ke(mr*.5*h),.19*Rt(mr*.5*h)),Pi(10115614,15905340,h),.78+.36*h+.1*Ke(d)),2*s-1,h,127,l)},[2,3]);for(let s=0;s<11;s++){let h=s*Tt/11+l,d=.17+.05*Ke(s*7),g=.27+.04*Rt(s*5+l),v=e.point(c(h,d-.03,g-.045),14257954,.9),I=e.point(c(h-.13,d+.02,g),16764764,1),E=e.point(c(h+.13,d+.02,g),15773754,1),x=e.point(c(h,d+.05,g+.045),16770442,1.1);e.face(v,I,E,x,!1)}}function g1(){let e=xs({lod:!0}),t=[],n=(l,f,m,u,A)=>t.push(l,f,m,u,A),o=[14268539,16773589],r=[12546915,15314325],a=1.09;e.grid(3,24,(l,f)=>{n(e.point(ge(3.71+1.91*l,a+.007*Ke(mr*f)+.0035*Ke(41*l+4*f)+.003*Rt(29*f+23*l),-8.178+.332*f),Pi(4140828,5915949,f),.62+.17*Ke(31*l+6*f)),2*l-1,f,-85,0)},[3,3]);for(let[l,f,m,u,A]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let c=ge(l,1.137,-8.051+.034*Ke(u)),s=ge(l,a-.004,c.z);for(let h=0;h<18;h++){let d=u+h*2.4,g=.095+.07*(.5+.5*Ke(h*4+u)),v=ge(g*Ke(d)+m*.5,f*(.48+.48*Rt(h*3.7))+.055,g*Rt(d)-.042),I=c.clone().addScaledVector(v,.31);e.tube(s,I,.0038,.0024,6844732,4,!1);let E=.029+.012*(.5+.5*Ke(h*2.3+u));p1(e,n,I,v,ge(E*Rt(d),.012*Ke(h),-E*Ke(d)),ge(.002,-.105,-.029),h%3?4807993:4875079,h%3?9281112:9218677,d)}for(let h of A){let d=c.clone().add(ge(m*.36+.055*Rt(h),.141,-.06+.033*Ke(h))),g=d.clone().add(ge(.073*Ke(h)+m,f+.053*Rt(4*h),-.084+.063*Rt(h)));e.tube(s,d,.004,.003,7963731,5,!1),e.tube(d,g,.003,.002,9543773,5,!1),zA(e,d,h,.017,.054,.083,5598023,10200425,.019);let v=u===3||u===5||u===7||u===15;ag(e,n,g,ge(.72*Ke(h),.61+.44*Ke(3*h),-.87),.037+.011*Rt(7*h),v?r:o,h,v?5:8)}}for(let[l,f,m,u]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let A=s=>ge(l+m*s+.024*Ke(s*6+l*4),1.205+.035*Ke(mr*Math.min(1,s*5))-f*s,-8.185-.095*Math.min(1,s*5)-.012*Ke(s*7+l*9)),c=A(0);e.tube(ge(l-.01,a-.004,-8.115),c,.0036,.0034,7039551,4,!1);for(let s=1;s<=u;s++){let h=s/u,d=A(h),g=s*2.4+l*31,v=s%2?1:-1;e.tube(c,d,.0034-.0016*h,.0032-.0018*h,7039551,4,!1);let I=(.066-.026*h)*(1+.16*Ke(g)),E=v*(.62+.34*Ke(g*1.7))*(1-.45*(s===u)),x=ge(Rt(E),-Ke(E),.16*Ke(g*2.3)).normalize(),b=ge(.25*v*Rt(g),.34+.16*Ke(g*3),-1).normalize(),w=b.clone().cross(x).normalize();w.y>0&&w.negate();let p=d.clone().addScaledVector(x,v*(.026-.012*h)).add(ge(0,.006,-.012-.006*Ke(g)));rg(e,n,p,x,w,b,I,h>.8?6586943:s%2?2902581:4088640,h>.8?11846760:s%2?6061385:9415004,g),c=d}}return d1(e,t)}var z0={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function v1(){let e=xs({lod:!0}),t=5260085,n=8743241;function o(A,c,s,h,d,g,v,I=0){let E=[];for(let b of[-1,1])for(let w of[-1,1])for(let p of[-1,1]){let i=w*d*.5,y=p*g*.5;E.push(ge(A+b*h*.5,c+i*Rt(I)-y*Ke(I),s+y*Rt(I)+i*Ke(I)))}function x(b,w,p,i,y){let B=e.point(E[b],v,y),C=e.point(E[w],v,y);e.face(B,C,e.point(E[p],v,y),e.point(E[i],v,y))}x(0,2,4,6,1),x(1,5,3,7,.68),x(0,1,2,3,.61),x(4,6,5,7,.84),x(2,3,6,7,1.23),x(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let A of[4.6655,-1.6345])for(let c of[-1,1]){let s=A+c*.857,h=2.815+.011*Ke(6*s);for(let d=0;d<5;d++){let g=d*13+s,v=s+(d-2)*.099,I=h+.009*Rt(g*4),E=1.277+.012*Ke(g*7);o(v,I+E*.5,-7.854,.097,E,.061,r[(d+(c===1?2:0))%5]);for(let x=0;x<7;x++){let b=v+.043*Ke(7*x+g),w=I+(x%2?1.276:0),p=(x%2?-1:1)*(.062+.057*Ke(3*x+g)),i=-7.8856,y=e.point(ge(b-.008,w,i),11442037),B=e.point(ge(b+.006,w,i),11836280);e.face(y,B,e.point(ge(b+.003,w+p,i),9011560))}}for(let d of[.19,1.071]){let g=h+d;o(s,g,-7.901,.5,.079,.039,7633766),o(s,g+.038,-7.926,.5,.009,.009,10921346),o(s-c*.117,g,-7.926,.31,.028,.011,t),e.tube(ge(s-c*.267,g-.038,-7.92),ge(s-c*.267,g+.038,-7.92),.014,.014,t,7);for(let v of[0,.19])e.blob(s-c*v,g,-7.935,.01,.01,.005,10059869,0,4)}}let a=bs.x;for(let A of[-1,1]){let c=a+.643*A;o(c,2.33,-7.837,.063,.394,.081,6902584),o(c,2.449,-8.046,.058,.062,.47,8020550,-bs.pitch),o(c,2.321,-8.036,.064,.063,.428,n,.56)}for(let A=0;A<10;A++){let c=a+(A-4.5)*.165,s=.011*Rt(A*1.35)-.016*Ke(A*mr/9);o(c,bs.y+s*.4,bs.z,.163,.044,.598+.016*Ke(A*3),[8744275,9599835,9008734][A%3],-bs.pitch)}o(a,2.373,-8.289,1.683,.079,.054,7757896),o(a,2.417,-8.302,1.695,.019,.058,10127725);for(let A of z0.x){o(A,.706,-7.806,.062,.3,.052,6046258),o(A,.836,-7.964,.056,.04,.3,6703670);let c=7,s=.021,h=[];for(let d=0;d<=c;d++){let g=d/c*mr/2,v=.232,I=.594+v*Ke(g),E=-7.826-.25*(1-Rt(g)),x=ge(0,.25*Ke(g),v*Rt(g)).normalize(),b=.019+.007*Z2(2*d/c-1);h.push([-1,1].map(w=>[-1,1].map(p=>ge(A+p*s,I+w*b*x.y,E+w*b*x.z))))}for(let d=0;d<c;d++){let[g,v]=[h[d],h[d+1]],I=6440757,E=.62+.4*d/c,x=(b,w,p,i,y)=>e.face(e.point(b,I,y),e.point(w,I,y),e.point(p,I,y),e.point(i,I,y));x(g[0][0],g[0][1],v[0][0],v[0][1],1.25-E*.5),x(g[1][1],g[1][0],v[1][1],v[1][0],E),x(g[0][1],g[1][1],v[0][1],v[1][1],.88),x(g[1][0],g[0][0],v[1][0],v[0][0],.88)}}let l=2.377,f=-8.098,m={x:l,z:f,plate:e.mark().vertex};o(l,2.027,-7.824,.105,.239,.064,t),m.arm=e.mark().vertex,o(l,2.082,-7.962,.032,.034,.341,t),e.tube(ge(l,2.08,f),ge(l,1.961,f),.012,.012,t),m.hood=e.mark().vertex,e.tube(ge(l,1.89,f),ge(l,1.993,f),.167,.029,6969410,8),m.glass=e.mark().vertex,e.tube(ge(l,1.626,f),ge(l,1.895,f),.096,.126,14797206,8),m.cage=e.mark().vertex;for(let A=0;A<8;A++){let c=A*mr/4;e.tube(ge(l+.096*Rt(c),1.627,f+.096*Ke(c)),ge(l+.126*Rt(c),1.89,f+.126*Ke(c)),.009,.009,t,5)}m.foot=e.mark().vertex,e.tube(ge(l,1.581,f),ge(l,1.645,f),.048,.119,t,8),m.end=e.mark().vertex;let u=e.finish("Weathered shutters, rain board and lantern");return u.material.userData.lantern=m,u}var Gi=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],x1=[3.215,3.375],sg=.112;var bn=e=>e.toFixed(4),y1=({foot:e,lean:t})=>`vec2(${bn(e[0])}, ${bn(e[2])}) + vec2(${bn(t[0])}, ${bn(t[1])}) * (p.y - ${bn(e[1])})`,w1=`
float wRound(vec2 p, float n) { vec2 i = floor(p), u = p - i; u = u * u * (3. - 2. * u); float a = mod(i.x, n), b = mod(i.x + 1., n); return mix(mix(wHash(vec2(a, i.y)), wHash(vec2(b, i.y)), u.x), mix(wHash(vec2(a, i.y + 1.)), wHash(vec2(b, i.y + 1.)), u.x), u.y); }
vec3 linePosts(vec3 c, vec3 calm, vec3 p, float near) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${y1(Gi[1])} : ${y1(Gi[0])}); float r = length(d), up = p.y - (second > .5 ? ${bn(Gi[1].ground)} : ${bn(Gi[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${bn(sg)} || p.y > 3.62) return c;
  float round_ = turn + .5, inLash = step(${bn(x1[0])}, p.y) * step(p.y, ${bn(x1[1])}) * smoothstep(.081, .085, r);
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
`;var Wi=1e-4,Nn=48;function E1(e,t,n=[]){let o=new Int16Array(e*4);for(let l=0;l<e;l++)o[l*4+3]=1;let r=new Int8Array(e).fill(-1),a=new Uint32Array(e);return t.forEach(({ids:l},f)=>l.forEach((m,u)=>{r[m]=f,a[m]=u})),t.forEach(({ids:l,at:f},m)=>{let u=l.map(f),A=0,c=0;for(let[p,i]of u)A=Math.max(A,p),c=Math.max(c,i);let s=new Float32Array(Nn).fill(-1),h=new Float32Array(Nn).fill(9),d=new Float32Array(Nn).fill(-9),g=(p,i)=>Math.min(Nn-1,Math.max(0,Math.floor(p/i*Nn))),v=(p,i)=>{let y=g(p,A),B=g(i,c);s[y]=Math.max(s[y],i),h[B]=Math.min(h[B],p),d[B]=Math.max(d[B],p)};for(let[p,i]of u)v(p,i);for(let p=0;p<n.length;p++){let i=n[p],y=n[p%3===2?p-2:p+1];if(i>y||r[i]!==m||r[y]!==m)continue;let[B,C]=u[a[i]],[S,M]=u[a[y]],k=Math.ceil(2*Nn*Math.max(Math.abs(S-B)/A,Math.abs(M-C)/c));for(let z=1;z<k;z++)v(B+(S-B)*z/k,C+(M-C)*z/k)}let I=p=>p.map((i,y)=>{let B=[p[y-1],i,p[y+1]].filter(C=>C!==void 0&&Math.abs(C-i)<.03);return B.reduce((C,S)=>C+S,0)/B.length}),E=I(s),x=I(h),b=I(d),w=(p,i,y)=>{let B=Math.min(Nn-1,Math.max(0,i/y*Nn-.5)),C=Math.floor(B),S=Math.min(Nn-1,C+1);return Math.abs(p[C]-p[S])>.05?p[g(i,y)]:p[C]+(p[S]-p[C])*(B-C)};u.forEach(([p,i],y)=>{let B=Math.max(0,Math.min(w(E,p,A)-i,p-w(x,i,c),w(b,i,c)-p)),C=l[y]*4;o[C]=p/Wi,o[C+1]=i/Wi,o[C+2]=B/Wi,o[C+3]=m+2})}),o}var ig=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${w1}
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
`;function b1(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,r)=>{t?.call(e,o,r),o.vertexShader=`attribute vec4 aCloth; attribute vec4 aDye; varying highp vec4 vCloth; varying vec4 vDye;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${Wi}, aCloth.w); vDye = vec4(aDye.rgb * aDye.rgb, aDye.a);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);`),o.fragmentShader=`varying highp vec4 vCloth; varying vec4 vDye;
`+ig+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(mix(vDye.rgb, diffuseColor.rgb, vDye.a), mix(vDye.rgb, diffuse * texture2D(map, vMapUv, 2.).rgb, vDye.a), vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:Lr,cos:Ia,PI:C1,min:Fr,max:Hr,abs:Ca,hypot:_0,asin:cg,floor:lg}=Math,L0=C1*2,Sa=(e,t,n)=>{let o=Fr(1,Hr(0,(n-e)/(t-e)));return o*o*(3-2*o)},jt={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},fg=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],Oi=e=>{let t=Fr(21.9999,Hr(0,(e+2.75)/.25)),n=lg(t),o=t-n,r=u=>fg[Fr(22,Hr(0,u))],[a,l,f,m]=[r(n-1),r(n),r(n+1),r(n+2)];return l+.5*o*(f-a+o*(2*a-5*l+4*f-m+o*(3*(l-f)+m-a)))},pr=[[.6,.57,.49],[.68,.62,.52]],F0=[[-2.43,.05,.03,[.609,.4,.052],[.6,.375,.048]],[-2.076,-.07,-.02,[.599,.405,.07],[.56,.35,.04]],[-1.765,.04,.05,...pr],[-1.256,-.09,.02,...pr],[-.844,.06,-.04,...pr],[-.378,-.03,.03,...pr],[-.187,.08,.02,...pr],[.529,-.05,-.04,...pr],[.859,.03,.04,[.349,.101,.094],[.539,.169,.141]],[1.162,-.08,-.02,[.389,.111,.109],[.557,.182,.148]],[1.467,.07,.03,...pr],[2.023,.02,-.05,...pr],[2.212,-.06,.03,[.68,.6,.47],[.8,.71,.55]]],Pn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},Ag=(e,t,n)=>{let o=e-jt.mid[0],r=n-jt.mid[1],a=o*jt.along[0]+r*jt.along[1];return[a,o*jt.across[0]+r*jt.across[1]-jt.off,t-Oi(a)]},Ui=(e,t,n)=>[jt.mid[0]+e*jt.along[0]+(t+jt.off)*jt.across[0],n+Oi(e),jt.mid[1]+e*jt.along[1]+(t+jt.off)*jt.across[1]];function S1(e,t){let n=e.attributes.position,o=n.count,r=new Uint8Array(o),a=new Uint8Array(o*4).fill(255),l=[];for(let f=0;f<o;f++){let[m,u,A]=Ag(n.getX(f),n.getY(f),n.getZ(f));if(Ca(m)>2.6||A<-.2||A>.075||Ca(u)>.11)continue;let c=F0[0];for(let x of F0)Ca(x[0]-m)<Ca(c[0]-m)&&(c=x);let s=Ca(m-c[0]),h=t(f),d=m>2.262||m<-2.475,g=(!h||d)&&_0(u,A)<(d?.024:.0175),v=!h&&s<.034&&A>.004;if(g||v){r[f]=1;let x=Fr(1,.0028/Hr(1e-4,_0(u,A))),b=s<(d?.3:.17)?c[0]+Math.sign(m-c[0])*Fr(s,.016):m;n.setXYZ(f,...Ui(b,u*x,A*x))}else{let x=(1-Sa(.013,.062,s))*(1-Sa(-.08,-.165,A));if(x>0){let b=Hr(-Pn.nip,Fr(Pn.nip,u*.16));n.setXYZ(f,...Ui(m,u+(b-u)*x,A))}}!h&&s<(Ca(m)>2.45?.07:.3)&&l.push(f);let I=Hr((1-Sa(.03,.046,s))*(1-Sa(-.078,-.112,A)),r[f]?1:1-Sa(.018,.03,_0(u,A)));if(I<=0||s>.3)continue;let E=c[u>0?3:4];for(let x=0;x<3;x++)a[f*4+x]=255*Math.sqrt(E[x]);a[f*4+3]=255*(1-I)}return e.setAttribute("aDye",new we(a,4,!0)),n.needsUpdate=!0,{strays:l,gone:r,thin:f=>{let m=f.array,u=[];for(let A=0;A<m.length;A+=3)r[m[A]]&&r[m[A+1]]&&r[m[A+2]]||u.push(m[A],m[A+1],m[A+2]);return new we(new m.constructor(u),1)}}}var B1=0,I1=1,ug=2,dg=3;function hg(){let e=Mi(),t=Pn.r,n=l=>{let f=l?14:6;F0.forEach(([A,c,s],h)=>{e.id=h;let d=1+.05*Lr(h*5.1),g=Ia(c),v=Lr(c),I=Ia(s),E=Lr(s);e.shift=([w,p,i])=>{let y=w*g-i*v,B=w*v+i*g;return Ui(A+y,p*I-B*E,p*E+B*I+Oi(A)-Oi(A+y))};let x=Pn.head*d,b=l?[[x,1e-4],[x-6e-4,.004],[x-.0024,.0073],[x-.0054,.0094],[x-.0086,.0098],[x-.0118,.0088],[x-.0142,.007],[x-.0162,.0064],[x-.0184,.0067],[x-.022,.008],[.019,t],[.015,t],[Pn.crotch,t]]:[[x,1e-4],[x-.004,.0088],[x-.01,.0096],[x-.016,.0064],[Pn.crotch,t]];e.net(b.length-1,f,(w,p,i,y)=>{let[B,C]=b[y],S=w*L0;e.put([C*Ia(S),C*Lr(S),B],w,B,B1)}),l&&e.net(3,f,(w,p,i,y)=>{let B=w*L0,C=t+[2e-4,.001,.001,2e-4][y];e.put([C*Ia(B),C*Lr(B),[.0108,.011,.0182,.0184][y]],w,y/3,ug)});for(let w of[-1,1]){let p=l?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],i=(y,B)=>{let C=Pn.crotch+(Pn.foot*d-Pn.crotch)*y,S=t*(1-.1*y)*(y>.9?Math.sqrt(Hr(.1,1-((y-.9)/.108)**2)):1),M=.004+.003*Sa(.55,1,y),k=cg(Fr(.94,.003/S)),z=k+(C1-2*k)*B;return[S*Ia(z),w*(M+S*Lr(z)-.003),C]};e.net(p.length-1,l?10:4,(y,B,C,S)=>e.put(i(p[S],y),.5+w*(.05+.4*y),i(p[S],y)[2],B1)),e.net(p.length-1,1,(y,B,C,S)=>e.put(i(p[S],y),y,i(p[S],y)[2],I1)),l&&e.net(1,10,(y,B)=>{let C=i(1,y),S=i(1,.5);e.put(B?[0,(C[1]+S[1])/2,C[2]-8e-4]:C,y,B,I1)})}}),e.shift=A=>A,e.id=20;let m=l?150:40,u=l?9:4;e.net(m,u,(A,c)=>{let s=jt.end*(2*c-1),h=A*L0;e.put(Ui(s,jt.r*Ia(h),jt.r*Lr(h)),A,s,dg)})};n(!0);let o=e.index.length;n(!1);let r=e.mesh("","",null,"","").geometry,a=r.index.array;return{geometry:r,near:new we(a.slice(0,o),1),far:new we(a.slice(o),1)}}var mg=`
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
`;function M1(e){let{geometry:t,near:n,far:o}=hg(),r=new bt({side:ot,fog:!0});t.setIndex(n),t.computeBoundingSphere(),r.name="line-pegs",e(r);let a=r.onBeforeCompile,l=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(m,u)=>{a.call(r,m,u),m.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),m.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+mg+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>l()+"|line-pegs";let f=new Ce(t,r);return f.name="The line and its pegs",f.castShadow=!0,f.receiveShadow=!1,f.userData.keepPainted=!0,f.userData.lod={near:n,far:o,on:"near"},f}var qi=.5,gr=8;function pg(e,t,n){let[o,r,a]=t,l=Array.from({length:Math.ceil((n-r)/qi)},()=>[]);for(let c=0;c<e.count;c++){let s=e.getY(c);if(s<=r||s>=n)continue;let h=e.getX(c),d=e.getZ(c);Math.hypot(h-o,d-a)<4&&l[Math.floor((s-r)/qi)]?.push(h,d)}let f=[],m=o,u=a,A=1;return l.forEach((c,s)=>{for(let h=0;h<4;h++){let d=[];for(let I=0;I<c.length;I+=2)Math.hypot(c[I]-m,c[I+1]-u)<A*1.45+.08&&d.push(c[I],c[I+1]);if(d.length<16)return;let g=I=>{let E=d.filter((x,b)=>b%2===I).sort((x,b)=>x-b);return(E[Math.floor(E.length*.03)]+E[Math.floor(E.length*.97)])/2};m=g(0),u=g(1);let v=[];for(let I=0;I<d.length;I+=2)v.push(Math.hypot(d[I]-m,d[I+1]-u));A=v.sort((I,E)=>I-E)[v.length>>1]}f.push([m,r+(s+.5)*qi,u,A])}),f}function Q1(e,t,n){let o=pg(e,t,n);if(o.length<4)return null;let[r,a]=[o[0],o[o.length-1]];o.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),o.push([a[0],a[1]+qi,a[2],a[3]*.8]);let l=[],f=[];return o.forEach(([m,u,A,c],s)=>{for(let h=0;h<gr;h++){let d=h/gr*Math.PI*2;if(l.push(m+c*Math.cos(d),u,A+c*Math.sin(d)),!s)continue;let g=(s-1)*gr+h,v=(s-1)*gr+(h+1)%gr;f.push(g,g+gr,v,v,g+gr,v+gr)}}),k1("Trunk shade",l,f)}function R1({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],r=new Set;for(let{patch:u,binding:A}of e){let{nx:c,ny:s}=u,h=n.length/3,d=new Set;for(let{id:g,keys:v,blend:I}of A)r.add(g),I>.3&&d.add(v[0]);n.push(...u.rest);for(let g=0;g<s-1;g++)for(let v=0;v<c-1;v++){let I=g*c+v;d.has(I)&&o.push(h+I,h+I+c,h+I+1,h+I+1,h+I+c,h+I+c+1)}}let a=t.length/3,l=[[],[]],f=1/0,m=-1/0;for(let u=0;u<a;u++)f=Math.min(f,t[u*3]),m=Math.max(m,t[u*3]);for(let u=0;u<a;u++){let A=t[u*3];!r.has(u)&&(A-f<.16||m-A<.16)&&l[A-f<.16?0:1].push(u)}for(let u of l){if(u.length<8)continue;let A=E=>{let x=u.map(b=>t[b*3+E]).sort((b,w)=>b-w);return[x[Math.floor(x.length*.05)],x[Math.floor(x.length*.95)],x[0],x[x.length-1]]},[c,s]=A(0),[,,h,d]=A(1),[g,v]=A(2),I=n.length/3;for(let E of[h,d])n.push(c,E,g,s,E,g,s,E,v,c,E,v);for(let E=0;E<4;E++){let x=(E+1)%4;o.push(I+E,I+E+4,I+x,I+x,I+E+4,I+x+4)}o.push(I+4,I+7,I+5,I+5,I+7,I+6)}return k1("Laundry shade",n,o)}function k1(e,t,n){let o=new et;o.setAttribute("position",new Ye(t,3)),o.setIndex(n);let r=new Ce(o,new bt({colorWrite:!1,depthWrite:!1,side:ot}));return r.name=e,r.castShadow=!0,r.userData.shadowStatic=!0,r}function T1(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var D1=`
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
`;var z1=`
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
`;var Do={};Do.supported=!0;Do.ready=Promise.resolve();function To(e){if(!e)throw new Error("Assertion failed")}function Vi(e){return(e&1)!==0?~(e>>>1):e>>>1}Do.decodeVertexBuffer=(e,t,n,o,r)=>{To(o[0]===160||o[0]===161);let a=o[0]&15,l=Math.min(8192/n&-16,256),f=new Uint8Array(l*n),m=a===0?n:n+n/4,u=o.length-m,A=o.slice(u,u+n),c=a===0?null:o.slice(u+n,u+m),s=1,h=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let g=0;g<t;g+=l){let v=Math.min(t-g,l),I=(v+15&-16)>>>4,E=(I+3&-4)>>>2,x=s;s+=a===0?0:n/4,f.fill(0);for(let b=0;b<n;b++){let w=b*v,p=a===0?0:o[x+(b>>>2)]>>>((b&3)<<1)&3;if(p===2)continue;if(p===3){f.set(o.subarray(s,s+v),w),s+=v;continue}let i=s;s+=E;for(let y=0;y<I;y++){let B=o[i+(y>>>2)]>>>((y&3)<<1)&3,C=h[a===0?0:p+1][B],S=w+(y<<4);if(C!==0)if(C===1){let M=s;s+=2;for(let k=0;k<16;k++){let z=k&7,R=o[M+(k>>>3)]>>>z&1;R===1&&(R=o[s++]),f[S+k]=R}}else if(C===2){let M=s;s+=4;for(let k=0;k<16;k++){let z=6-((k&3)<<1),R=o[M+(k>>>2)]>>>z&3;R===3&&(R=o[s++]),f[S+k]=R}}else if(C===4){let M=s;s+=8;for(let k=0;k<16;k++){let z=4-((k&1)<<2),R=o[M+(k>>>1)]>>>z&15;R===15&&(R=o[s++]),f[S+k]=R}}else f.set(o.subarray(s,s+16),S),s+=16}}for(let b=0;b<v;b++){let w=g+b;for(let p=0;p<n;p+=4){let i=a===0?0:c[p>>>2]&3;if(To(i!==3),i===0)for(let y=p;y<p+4;y++){let B=Vi(f[y*v+b]),C=A[y]+B&255,S=w*n+y;e[S]=A[y]=C}else if(i===1)for(let y=p;y<p+4;y+=2){let B=Vi(f[y*v+b]+(f[(y+1)*v+b]<<8)),C=A[y]+(A[y+1]<<8);C=C+B&65535;let S=w*n+y;e[S]=A[y]=C&255,e[S+1]=A[y+1]=C>>>8}else if(i===2){let y=p,B=f[y*v+b]+(f[(y+1)*v+b]<<8)+(f[(y+2)*v+b]<<16)+(f[(y+3)*v+b]<<24),C=A[y]+(A[y+1]<<8)+(A[y+2]<<16)+(A[y+3]<<24),S=c[p>>>2]>>>4;C=C^(B>>>S|B<<32-S);let M=w*n+y;e[M]=A[y]=C&255,e[M+1]=A[y+1]=C>>>8&255,e[M+2]=A[y+2]=C>>>16&255,e[M+3]=A[y+3]=C>>>24}}}}let d=Math.max(m,a===0?32:24);if(To(s==o.length-d),r==="OCTAHEDRAL"){To(n===4||n===8);let g=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer),v=n===4?127:32767;for(let I=0;I<4*t;I+=4){let E=g[I+0],x=g[I+1],b=g[I+2];E/=b,x/=b;let w=1-Math.abs(E)-Math.abs(x),p=Math.max(-w,0);E-=E>=0?p:-p,x-=x>=0?p:-p;let i=v/Math.hypot(E,x,w);g[I+0]=Math.round(E*i),g[I+1]=Math.round(x*i),g[I+2]=Math.round(w*i)}}else if(r==="QUATERNION"){To(n===8);let g=new Int16Array(e.buffer);for(let v=0;v<4*t;v+=4){let I=g[v+3],E=I&3,x=Math.SQRT1_2/(I|3),b=g[v+0]*x,w=g[v+1]*x,p=g[v+2]*x,i=Math.sqrt(Math.max(0,1-b**2-w**2-p**2));g[v+(E+1)%4]=Math.round(b*32767),g[v+(E+2)%4]=Math.round(w*32767),g[v+(E+3)%4]=Math.round(p*32767),g[v+(E+0)%4]=Math.round(i*32767)}}else if(r==="EXPONENTIAL"){To((n&3)===0);let g=new Int32Array(e.buffer),v=new Float32Array(e.buffer);for(let I=0;I<n*t/4;I++){let E=g[I],x=E>>24,b=E<<8>>8;v[I]=2**x*b}}else if(r==="COLOR"){To(n===4||n===8);let g=(1<<n*2)-1,v=n===4?new Uint8Array(e.buffer):new Uint16Array(e.buffer,0,t*4),I=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer,0,t*4);for(let E=0;E<t*4;E+=4){let x=v[E+0],b=I[E+1],w=I[E+2],p=v[E+3],y=(1<<31-Math.clz32(p)+1)-1,B=x+b-w,C=x+w,S=x-b-w,M=p&y>>1;M=M<<1|M&1;let k=g/y;v[E+0]=Math.round(B*k),v[E+1]=Math.round(C*k),v[E+2]=Math.round(S*k),v[E+3]=Math.round(M*k)}}};function Ut(e,t){for(let n=e.length-1;n>0;n--)e[n]=e[n-1];e[0]=t}Do.decodeIndexBuffer=(e,t,n,o)=>{To(o[0]===225),To(t%3===0),To(n===2||n===4);let r;n===2?r=new Uint16Array(e.buffer):r=new Uint32Array(e.buffer);let a=t/3,l=1,f=l+a,m=o.length-16;function u(){let v=0;for(let I=0;;I+=7){let E=o[f++];if(v|=(E&127)<<I,E<128)return v}}let A=0,c=0,s=new Uint32Array(32),h=new Uint32Array(16);function d(v){return c+=Vi(v)}let g=0;for(let v=0;v<a;v++){let I=o[l++],E=I>>>4,x=I&15;if(E<15){let b=s[(E<<1)+0],w=s[(E<<1)+1],p=-1;if(x===0)p=A++,Ut(h,p);else if(x<13)p=h[x];else if(x===13)p=--c,Ut(h,p);else if(x===14)p=++c,Ut(h,p);else if(x===15){let i=u();p=d(i),Ut(h,p)}Ut(s,w),Ut(s,p),Ut(s,p),Ut(s,b),r[g++]=b,r[g++]=w,r[g++]=p}else{let b=-1,w=-1,p=-1;if(x<14){let i=o[m+x],y=i>>>4,B=i&15;b=A++,y===0?w=A++:w=h[y-1],B===0?p=A++:p=h[B-1],Ut(h,b),y===0&&Ut(h,w),B===0&&Ut(h,p)}else{let i=o[f++];i===0&&(A=0);let y=i>>>4,B=i&15;x===14?b=A++:b=d(u()),y===0?w=A++:y===15?w=d(u()):w=h[y-1],B===0?p=A++:B===15?p=d(u()):p=h[B-1],Ut(h,b),(y===0||y===15)&&Ut(h,w),(B===0||B===15)&&Ut(h,p)}Ut(s,b),Ut(s,w),Ut(s,w),Ut(s,p),Ut(s,p),Ut(s,b),r[g++]=b,r[g++]=w,r[g++]=p}}};Do.decodeIndexSequence=(e,t,n,o)=>{To(o[0]===209),To(n===2||n===4);let r;n===2?r=new Uint16Array(e.buffer):r=new Uint32Array(e.buffer);let a=1;function l(){let m=0;for(let u=0;;u+=7){let A=o[a++];if(m|=(A&127)<<u,A<128)return m}}let f=new Uint32Array(2);for(let m=0;m<t;m++){let u=l(),A=u&1,c=Vi(u>>>1);r[m]=f[A]+=c}};Do.decodeGltfBuffer=(e,t,n,o,r,a)=>{let l={ATTRIBUTES:Do.decodeVertexBuffer,TRIANGLES:Do.decodeIndexBuffer,INDICES:Do.decodeIndexSequence};To(l[r]!==void 0),l[r](e,t,n,o,a)};Do.decodeGltfBufferAsync=(e,t,n,o,r)=>{let a=new Uint8Array(e*t);return Do.decodeGltfBuffer(a,e,t,n,o,r),Promise.resolve(a)};function _1(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!gg(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function gg(e,t){return t.every((n,o)=>{let r=t[(o+1)%t.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=-1e-7})}var L1=`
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
`;var Ki=`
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
`;var Bs={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var xg=1.5,F1=[378,137],H1=[.85,.15],yg=2.35,wg=[31,47,71],Yi=e=>e.toFixed(5),Eg="float skyRate(float v){ float r = "+Yi(Bs.rateStops[0][1])+`;
`+Bs.rateStops.slice(1).map(([e,t],n)=>{let[o]=Bs.rateStops[n];return` r = mix(r, ${Yi(t)}, clamp((v - ${Yi(o)}) / ${Yi(e-o)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,H0=`uniform float uSkyShift, uSkyNear;
`+Eg+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,N0=`vec3 skyJoin(vec3 c, vec2 p){
  float u = fract(p.x), v = p.y;
  float left = (1. - smoothstep(.394, .420, u)) * smoothstep(.29, .40, u) * smoothstep(.36, .42, v) * mix(.6, 1., smoothstep(.48, .57, v)) * (1. - smoothstep(.61, .72, v));
  float right = smoothstep(.630, .654, u) * (1. - smoothstep(.65, .76, u)) * smoothstep(.30, .525, v) * clamp((.655 - v) / .11, 0., 1.);
  float air = smoothstep(.05, .25, c.b - c.r);
  return c * (1. - air * (left * vec3(.10, .19, .21) + right * vec3(.48, .33, .25)));
}
`,ji=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],N1=e=>`vec3(${[e>>16,e>>8&255,e&255].map(t=>t.toFixed(1)).join(",")})`,bg=`uniform sampler2D uAirTile; uniform float uAirDrift; uniform vec3 uVisibleSun; varying vec3 vDomeDirection;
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
`,Bg=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${N1(ji[0][1])};
  ${ji.slice(1).map(([e,t],n)=>`c = mix(c, ${N1(t)}, clamp((t - ${ji[n][0].toFixed(2)}) / ${(e-ji[n][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`,Ji=[.16,.72];function P1({scene:e,build:t,phone:n=!1,halve:o,visibleSun:r,visibleSunOn:a,billow:l=!0,still:f=!1}){let m=new Ce(new ga(2900,48,32),new bt({side:g0,fog:!1,depthWrite:!1}));m.material.defines={USE_UV:""};let u={value:0};m.material.onBeforeCompile=Q=>{Q.uniforms.uAirTile=En.air,Q.uniforms.uAirDrift=u,Q.uniforms.uVisibleSun=r,Q.vertexShader=`varying vec3 vDomeDirection;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),Q.fragmentShader=bg+Bg+Q.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);`)},m.material.customProgramCacheKey=()=>"sky-dome",m.renderOrder=2,e.add(m);let A=new vs().load((n?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+t,Q=>{o&&!n&&o(Q),y.visible=!0});n&&(A.userData.halved=!0),A.colorSpace=fo,A.wrapS=hs;let c={value:0},s={value:0},h={value:new $},d=null;l&&(d=new vs().load("./sky_billow.png?v="+t),d.wrapS=hs,d.wrapT=Aa,d.minFilter=Vt,d.generateMipmaps=!1);let g=2500,v=Math.tan(28.74*Math.PI/180),I=Math.tan(-12.196*Math.PI/180),E=g*.747*(v-I),x=Q=>new bt({map:A,side:g0,fog:!1,depthWrite:!1,transparent:Q}),b=x(!0),w=x(!1);b.onBeforeCompile=w.onBeforeCompile=Q=>{Q.uniforms.uVisibleSun=r,Q.uniforms.uVisibleSunOn=a,Q.uniforms.uSkyShift=c,Q.uniforms.uSkyNear=s,d&&(Q.uniforms.uSkyBillow=h,Q.uniforms.uSkyBillowMap={value:d}),Q.vertexShader=`varying vec3 vSkyDirection;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),Q.fragmentShader=Ki+`varying vec3 vSkyDirection;
`+H0+N0+(d?`#define SKY_BILLOW
uniform vec3 uSkyBillow; uniform sampler2D uSkyBillowMap;
`:"")+Q.fragmentShader,Q.fragmentShader=Q.fragmentShader.replace("#include <map_fragment>",`{ float hv = 0.717; float v = vMapUv.y;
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
         diffuseColor *= sampledDiffuseColor; }`),Q.fragmentShader=Q.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
       diffuseColor.a *= 1.0 - smoothstep(${Ji[1]}, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, ${Ji[0].toFixed(2)}, vMapUv.y);   // bottom seam too`)};let p=new Ce(new wn(g,g,E,96,3,!0),b),i=p.geometry,y=new Ce(i.clone(),w);for(let Q of[i,y.geometry]){let{position:N,uv:F}=Q.attributes,_=97,L=[];[Ji[1],Ji[0]].forEach((P,H)=>{for(let G=(H+1)*_;G<(H+2)*_;G++)N.setY(G,(P-.5)*E),F.setY(G,P)});for(let P of Q===i?[0,2]:[1])for(let H=0;H<_-1;H++){let G=P*_+H,O=G+_;L.push(G,O,G+1,O,O+1,G+1)}Q.setIndex(L)}y.renderOrder=3,y.visible=!!A.version,p.add(y),p.position.y=g*.747*I+E/2,p.renderOrder=-2,p.onBeforeRender=y.onBeforeRender=(Q,N,F)=>{let _=F.matrixWorld.elements;s.value=1-Ct.smoothstep(Math.hypot(_[12]-14,_[14]),45,100)},e.add(p);let B=m.geometry.index.array,C=m.geometry.parameters.widthSegments*6,S=13.5*C,M=B.slice(S,S+2*C);B.copyWithin(S,S+2*C),B.set(M.subarray(C),B.length-2*C),B.set(M.subarray(0,C),B.length-C),m.material.onBeforeRender=(Q,N,F,_)=>{let L=F.matrixWorld.elements,P=0;if(A.version&&p.visible&&b.visible&&b.opacity===1&&p.layers.test(F.layers)&&F.isPerspectiveCamera&&F.near<5&&L[12]**2+L[14]**2<1e6&&L[13]>-100&&L[13]<500){let H=F.projectionMatrix.elements;P=L[13]<0||H[2]||H[6]?1:2}_.setDrawRange(0,_.index.count-C*P)};let k=0,z=Math.PI*2,R=yg*Bs.billowPeak/Math.sqrt(1.5);function T(Q){k=Q;let N=H1[0]*Math.sin(z*k/F1[0])+H1[1]*Math.sin(z*k/F1[1]);c.value=xg/360*N,u.value=k/9e3,h.value.set(...wg.map(F=>R*Math.sin(z*k/F)))}function D(Q){f||T(k+Q)}return{panoTex:A,billowTex:d,dome:m,band:p,mid:y,shift:c,near:s,update:D,setTime:T,get t(){return k}}}var Gn=.02,Ma=9.8,G1=new $(.84,.24,.485).normalize(),Ig=`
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
  }`,Cg=`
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
  }`,W1=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,Sg=`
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
  }`,Mg=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying float vV;
  ${W1}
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
  }`,Qg=`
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
  }`,Rg=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,kg=`
  uniform float uAge, uOpacity; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,Tg=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,Dg=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${W1}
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
  }`;function O1({scene:e,camera:t,rand:n=Math.random}){let o=(ee,X)=>ee+(X-ee)*n(),r=0,a=[0,1,2].map(()=>{let ee={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uMap:{value:null},uSun:{value:G1},uSea:{value:Gn},uWet:{value:1}},X=new Ce(new et,new kt({uniforms:ee,vertexShader:Ig,fragmentShader:Cg,side:ot,fog:!1}));return X.visible=!1,X.frustumCulled=!1,e.add(X),{mesh:X,u:ee,leap:null}}),l=a[0].mesh,f=!1;function m(ee){ee.material.map&&(ee.material.map.colorSpace=fo);for(let X of a)X.mesh.geometry=ee.geometry,X.u.uMap.value=ee.material.map;f=!0}let u=new wn(1,1,1,48,8,!0),A=Array.from({length:6},()=>{let ee={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:G1},uC:{value:new $}},X=new Ce(u,new kt({uniforms:ee,vertexShader:Sg,fragmentShader:Mg,transparent:!0,depthWrite:!1,side:ot,fog:!1}));return X.visible=!1,X.frustumCulled=!1,e.add(X),{mesh:X,u:ee,t0:-1e9,life:1}}),c=new Ii(.5,40).rotateX(-Math.PI/2),s=Array.from({length:6},()=>{let ee={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new $}},X=new Ce(c,new kt({uniforms:ee,vertexShader:Tg,fragmentShader:Dg,transparent:!0,depthWrite:!1,fog:!1}));return X.visible=!1,X.frustumCulled=!1,X.renderOrder=-1,e.add(X),{mesh:X,u:ee,t0:-1e9,life:1,r:.5}}),h=new yn(1,1),d=Array.from({length:8},()=>{let ee={uAge:{value:0},uOpacity:{value:.2}},X=new Ce(h,new kt({uniforms:ee,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:kg,transparent:!0,depthWrite:!1,fog:!1}));return X.visible=!1,X.frustumCulled=!1,e.add(X),{mesh:X,u:ee,t0:-1e9,life:1.3,p:new $,size:.4}}),g=160,v=new et,I=new Float32Array(g*12),E=[];for(let ee=0;ee<g;ee++){I.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],ee*12);let X=ee*4;E.push(X,X+1,X+2,X,X+2,X+3)}v.setAttribute("position",new we(I,3)),v.setIndex(E),v.userData.dynamic=!0;let x=new we(new Float32Array(g*12),3),b=new we(new Float32Array(g*12),3),w=new we(new Float32Array(g*4).fill(-1e9),1),p=new we(new Float32Array(g*4),1);v.setAttribute("aP0",x),v.setAttribute("aV0",b),v.setAttribute("aT0",w),v.setAttribute("aSize",p);let i={uT:{value:0},uPx:{value:.001},uSea:{value:Gn}},y=new Ce(v,new kt({uniforms:i,vertexShader:Qg,fragmentShader:Rg,transparent:!0,depthWrite:!1,side:ot,fog:!1}));y.frustumCulled=!1,y.visible=!1,e.add(y);let B=0,C=-1;function S(ee,X,Z,se=r){let Ae=B;B=(B+1)%g;for(let re=Ae*4;re<Ae*4+4;re++)x.setXYZ(re,ee.x,ee.y,ee.z),b.setXYZ(re,X.x,X.y,X.z),w.setX(re,se),p.setX(re,Z);x.needsUpdate=b.needsUpdate=w.needsUpdate=p.needsUpdate=!0,C=Math.max(C,se+1.7)}let M=null,k=0,z=[-1e9,-1e9,-1e9,-1e9];function R(ee){M=ee}let T=ee=>ee.reduce((X,Z)=>r-Z.t0>Z.life?Z:r-X.t0>r-Z.t0?X:Z,ee[0]),D=new $,Q=new $;function N(ee,X,Z,se,Ae=0){let re=Z?1+.6*Ae:.45,he=Z?.8:.4,ue=T(A);ue.t0=r,ue.life=he,ue.mesh.position.set(ee,Gn-.01,X),ue.mesh.visible=!0,ue.u.uR0.value=Z?.08:.04,ue.u.uR1.value=Z?.15*re:.08,ue.u.uH.value=Z?o(.4,.52)*re:o(.22,.3),ue.u.uSeed.value=n(),ue.u.uC.value.set(ee,Gn,X);let Se=T(s);Se.t0=r,Se.life=Z?3.2:2,Se.r=Z?.55*re:.3,Se.mesh.position.set(ee,Gn+.004,X),Se.mesh.visible=!0,Se.u.uSeed.value=n(),Se.u.uC.value.set(ee,Gn,X);let Be=Math.round(Z?o(22,34)*Math.min(re,1.4):o(8,12)),xe=ue.u.uR1.value;for(let Te=0;Te<Be;Te++){let Me=o(0,Math.PI*2),ie=o(55,80)*Math.PI/180,ce=Z?o(1.5,3):o(1.1,2.2);D.set(ee+Math.cos(Me)*xe*.8,Gn+o(.02,.12),X+Math.sin(Me)*xe*.8),Q.set(Math.cos(Me)*Math.cos(ie)*ce+se.x*.15,Math.sin(ie)*ce,Math.sin(Me)*Math.cos(ie)*ce+se.z*.15),S(D,Q,o(.015,.03),r+(Z?.06:0)+o(0,.05))}if(Z)for(let Te=0;Te<3;Te++){let Me=T(d);Me.t0=r+.05*Te,Me.life=o(1,1.5),Me.size=o(.35,.6)*re,Me.p.set(ee+o(-.15,.15),Gn+o(.1,.25),X+o(-.15,.15)),Me.u.uOpacity.value=o(.05,.1)}if(M){let Te=k;k=(k+1)%4,M[Te].set(ee,X,0,Z?1:.6),z[Te]=r}}let F=new Kt,_=new Kt,L=new je,P=new $(0,1,0),H=new $(0,0,1),G=new $,O=new $,V=new $;function J(ee,X,Z=o(0,Math.PI*2)){let se=f&&a.find(ve=>!ve.leap);if(!se)return!1;let Ae=o(.5,.66),re=o(.4,.75),he=.55*Ae,ue=re+he,Se=Math.sqrt(2*ue/Ma),Be=2*Se,xe=Ma*Se,Te=o(1.7,2.6),Me=Te/Be,ie=(xe-Math.sqrt(xe*xe-2*Ma*he))/Ma,ce=n()<.55?o(.6,1):o(0,.3);return se.leap={t0:r,L:Ae,dur:Be,vy:xe,vh:Me,dir:new $(Math.cos(Z),0,Math.sin(Z)),x0:ee,z0:X,depth:he,tOut:ie,tIn:Be-ie,roll:(n()<.5?-1:1)*(.15+.75*ce),slap:ce,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},se.mesh.scale.setScalar(Ae),se.mesh.visible=!0,!0}let q=[];function W(ee){if(!f)return!1;let X=r,Z=o(0,Math.PI*2),se=null;for(let Ae of ee){let re=Ae===se;se=Ae,re||(Z=o(0,Math.PI*2)),q.push({at:X,x:Ae.x+(re?o(-1.6,1.6):0),z:Ae.z+(re?o(-1.6,1.6):0),a:Z+o(-.5,.5)}),X+=re?o(.25,1.1):o(.4,2.2)}return!0}function U(ee,X,Z){return Z.set(ee.x0+ee.dir.x*ee.vh*X,Gn-ee.depth+ee.vy*X-.5*Ma*X*X,ee.z0+ee.dir.z*ee.vh*X)}function te(ee,X){let Z=ee.leap,se=r-Z.t0,Ae=ee.u;if(se>Z.dur+.25){ee.leap=null,ee.mesh.visible=!1;return}U(Z,se,ee.mesh.position);let re=Math.max(0,se-.05);O.set(Z.dir.x*Z.vh,Z.vy-Ma*re,Z.dir.z*Z.vh),L.lookAt(O,G,P),F.setFromRotationMatrix(L);let he=Math.min(1,Math.max(0,(se-Z.tOut)/Math.max(Z.tIn-Z.tOut,.01)));F.multiply(_.setFromAxisAngle(H,Z.roll*(he*he*(3-2*he)))),ee.mesh.quaternion.copy(F);let ue=se-Z.tOut,Se=se<Z.tOut?1:Math.exp(-Math.max(0,ue)/.12);Z.phase+=X*(se<Z.tOut?8:5)*6.2832,Ae.uPhase.value=Z.phase,Ae.uAmp.value=.1*Se+.012,Ae.uFlex.value=Z.kick*.5*(.15*oe(.55,.95,he)-.1*Math.exp(-Math.max(0,ue)/.1)*(se>Z.tOut?1:0)),ue>0&&ue<.22&&n()<Math.min(1,X*50)&&(ee.mesh.localToWorld(V.set(0,0,-.42)),S(V,O.clone().multiplyScalar(.5).add(Q.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),Z.crossed===0&&se>=Z.tOut&&(Z.crossed=1,U(Z,Z.tOut,D),N(D.x,D.z,!1,O)),Z.crossed===1&&se>=Z.tIn&&(Z.crossed=2,U(Z,Z.tIn,D),N(D.x,D.z,!0,O,Z.slap))}function oe(ee,X,Z){let se=Math.min(1,Math.max(0,(Z-ee)/(X-ee)));return se*se*(3-2*se)}function ae(ee){r+=ee;for(let X=q.length-1;X>=0;X--)if(r>=q[X].at){let Z=q.splice(X,1)[0];J(Z.x,Z.z,Z.a)}for(let X of a)X.leap&&te(X,ee);for(let X of A){let Z=(r-X.t0)/X.life;X.mesh.visible=Z>=0&&Z<=1,X.mesh.visible&&(X.u.uAge.value=Z)}for(let X of s){let Z=(r-X.t0)/X.life;X.mesh.visible=Z>=0&&Z<=1,X.mesh.visible&&(X.u.uAge.value=Z,X.mesh.scale.setScalar(2*X.r*(.45+.55*(1-Math.pow(1-Math.min(1,Z*3),2)))))}for(let X of d){let Z=(r-X.t0)/X.life;X.mesh.visible=Z>=0&&Z<=1,X.mesh.visible&&(X.u.uAge.value=Z,X.mesh.position.copy(X.p).y+=.12*Z*X.life,X.mesh.quaternion.copy(t.quaternion),X.mesh.scale.setScalar(X.size*(.7+.6*Z)))}if(y.visible=r<C,i.uT.value=r,y.visible&&(i.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),M)for(let X=0;X<4;X++){let Z=r-z[X];Z>4.5?M[X].w=0:M[X].z=Z}}return{fish:l,fishes:a.map(ee=>ee.mesh),setModel:m,setRipples:R,start:J,school:W,update:ae,splash:N,parts:{crowns:A,foams:s,mists:d,drops:y},get active(){return q.length>0||a.some(ee=>ee.leap)},get ready(){return f}}}var{sin:Qa,cos:Is,PI:Ra,min:Nr,max:Pr,hypot:zg,abs:V1}=Math,P0=2*Ra,_g=(e,t,n)=>e+(t-e)*n;var Bo=6,ka=7,U1=[.9,1.02,1.08,1.04,.92,.66],Lg=.088,q1={full:[0,3,1,4,0,2,5,Bo,Bo,Bo,Bo,Bo,ka,ka],light:[0,3,1,4,2,Bo,Bo,Bo,ka,ka]},Fg=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],Hg=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],Ng=(e,t)=>{let n=e.length-1,o=Nr(n-1e-6,Pr(0,t*n)),r=Math.floor(o),a=o-r,l=f=>e[Pr(0,Nr(n,f))];return[0,1].map(f=>{let m=l(r-1)[f],u=l(r)[f],A=l(r+1)[f],c=l(r+2)[f];return .5*(2*u+(A-m)*a+(2*m-5*u+4*A-c)*a*a+(3*u-m-3*A+c)*a*a*a)})};function Pg(e,t,n){let o=Ng(t?Hg:Fg,n),r=(f,m)=>Pr(0,1-V1(n-f)/m),a=Pr(0,Nr(1,(o[0]-.35)/.3)),l=1;return e===1&&(l+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(l+=a*(t?.022*Is(n*P0*11)+(e===2?0:.1*r(.5,.06)):.016*Is(n*P0*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(l-=t?.05:.03*r(.4,.2)),[o[0]*l,o[1]*l]}function Gg(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(l,f,m,u,A)=>(l.pos.push(...f),l.nor.push(...m),l.part.push(...u),l.ink.push(...A),l.pos.length/3-1);e.forEach((l,f)=>{let m=f*7%10/10,u=(c,s)=>c.forEach(([h,d,g,v,I],E)=>{let x=c[Pr(0,E-1)],b=c[Nr(c.length-1,E+1)],w=-(b[1]-x[1])/(V1(b[0]-x[0])+1e-6);for(let p=0;p<s;p++){let i=p/s*P0,y=zg(1,w),B=o(t,[d*Is(i),v+g*Qa(i),h],[Is(i)/y,Qa(i)/y,w/y],[f,0,m,l],I);if(E){let C=B-s,S=B-p+(p+1)%s;t.index.push(C,S-s,B,S-s,S,B)}}}),A=(c,s,h)=>c.forEach((d,g)=>{let v=o(t,[d[0]-s,d[1],d[2]],[0,1,0],[f,0,m,l],h);o(t,[d[0]+s,d[1]+s,d[2]],[0,1,0],[f,0,m,l],h),g&&t.index.push(v-2,v-1,v,v-1,v+1,v)});if(l<6){let c=Lg*U1[l],s=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][l],h=s.map(g=>g*.42),d=U1[l];u([[-.03,3e-4,3e-4,0,h],[-.0285,.0026,.0024,0,h],[-.024,.0033,.003,0,h],[-.0205,.0024,.0024,0,h],[-.016,.0044,.0044,4e-4,s],[-.008,.0054,.0052,6e-4,s],[-.001,.004,.004,0,s],[.004,.0032,.0031,0,h],[.014,.0036,.0034,-4e-4,h],[.026,.0026,.0025,-.0012,h],[.035,4e-4,4e-4,-.002,h]].map(([g,v,I,E,x])=>[g*d,v*d,I*d,E*d,x]),8);for(let g of[-1,1]){A([[g*.0014,.002,-.0275],[g*.007,.006,-.0385],[g*.012,.0085,-.048]].map(v=>v.map(I=>I*d)),42e-5*d,[.1,.075,.055]),A([[g*.0118,.0084,-.0476],[g*.013,.009,-.05]].map(v=>v.map(I=>I*d)),.0011*d,[.16,.1,.05]);for(let v of[-.016,-.009,-.003])A([[g*.003,-.003,v],[g*.009,-.004,v-.003],[g*.012,-.013,v-.001]].map(I=>I.map(E=>E*d)),4e-4*d,[.08,.06,.045])}for(let g of[-1,1])for(let v of[1,0]){let E=[.34,.72,1],x=v?5e-4:-.0085,b=o(t,[g*.0028*d,.0016,x*d],[0,1,0],[f,g*(1+v),0,l],[0,0,0]),w=E.map(p=>Array.from({length:27},(i,y)=>{let[B,C]=Pg(l,v,y/26).map(M=>M*p),S=.055*Qa(Nr(1,B)*Ra)+(v?0:.01);return o(t,[g*(.0028*d+B*c),.0016+S*c,x*d-C*c],[-g*.16*Is(Nr(1,B)*Ra),1,0],[f,g*(1+v),p,l],[B,C,y/26])}));for(let p=0;p<26;p++){t.index.push(b,w[0][p],w[0][p+1]);for(let i of[0,1])t.index.push(w[i][p],w[i+1][p],w[i][p+1],w[i][p+1],w[i+1][p],w[i+1][p+1])}}}else if(l===Bo){let c=[.016,.014,.013],s=[.62,.37,.03],h=[.72,.68,.58];u([[-.018,3e-4,3e-4,-.001,c],[-.0172,.0034,.0032,-.001,c],[-.0135,.0043,.0042,-6e-4,c],[-.0112,.004,.004,0,s],[-.0085,.0068,.0066,8e-4,s],[-.0062,.0077,.0075,.001,c],[-.001,.0076,.0074,8e-4,c],[.0015,.0066,.0064,4e-4,s],[.004,.008,.0076,2e-4,s],[.0058,.0085,.0081,0,c],[.011,.0084,.0079,-8e-4,c],[.0128,.0078,.0074,-.0012,h],[.0168,.0052,.005,-.0024,h],[.019,4e-4,4e-4,-.0032,h]],10);for(let d of[-1,1]){A([[d*.0012,.0016,-.0168],[d*.0036,.0052,-.0205],[d*.0052,.0034,-.0238]],45e-5,c),[-.008,-.004,.001].forEach((g,v)=>A([[d*.0045,-.004,g],[d*.0085,-.0075,g+.001+.002*v],[d*.0075,-.0125,g+.003+.003*v]],v===2?.0013:7e-4,v===2?[.42,.22,.02]:c));for(let g of[0,1])r(f,d,g,g?.0125:.0185,g?.0052:.0068,[d*.0052,.0062,g?-.001:-.004],l,.28)}}else{let c=[.1,.3,.06],s=[.02,.2,.52],h=[.012,.022,.03],d=[.03,.16,.12],g=[[-.033,4e-4,4e-4,0,d],[-.032,.0048,.0036,0,d],[-.0285,.0062,.0046,0,d],[-.025,.005,.004,0,d],[-.0238,.0022,.0022,0,h],[-.0215,.0046,.0048,2e-4,c],[-.014,.0062,.0068,8e-4,c],[-.007,.0052,.0056,4e-4,c],[-.003,.0034,.0034,0,h]];for(let v=0;v<=18;v++){let I=v/18;g.push([I*.078,_g(.0032,.0021,I**.6)*(1+.22*Pr(0,I-.8)*5),.0024,-.0016*Qa(I*Ra*.9)-.004*I*I,v%2?s:v%4?[.016,.11,.3]:h])}g.push([.08,3e-4,3e-4,-.004,h]),u(g,8);for(let v of[-1,1]){A([[v*.001,-.004,.078],[v*.0026,-.0042,.0865]],9e-4,h);for(let I of[0,1])r(f,v,I,.064,I?.0185:.015,[v*.003,.0062,I?-.005:-.015],l,I?-.1:.1)}}});function r(l,f,m,u,A,c,s,h){let d=s===Bo?7:12,g=-1;for(let v=0;v<=d;v++){let I=v/d,E=A*(s===Bo?Qa(Ra*(.08+.88*I))**.7:Nr(1,.22+3.2*I)**.7*(1-Pr(0,(I-.72)/.28)**2.2)**.5*(m?1-.25*I:.78+.22*I)),x=-h*u*I,b=[.38,-.62].map(w=>o(n,[c[0]+f*I*u,c[1]+.04*u*Qa(I*Ra),c[2]+x-w*E],[0,1,0],[l,f*(1+m),I,s],[I*u,w*E,w>0?0:1]));g>=0&&n.index.push(g,g+1,b[0],g+1,b[1],b[0]),g=b[0]}}let a=l=>{let f=new et;for(let[m,u,A]of[["position",3,l.pos],["normal",3,l.nor],["part",4,l.part],["ink",3,l.ink]])f.setAttribute(m,new Ye(A,u));return f.setIndex(l.index),f.boundingSphere=new Yt(new $,1e4),f};return{solid:a(t),clear:a(n)}}var Wg=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,K1=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,Og=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,Ug=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${K1}
${Og}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),qg=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${K1}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Y1({scene:e,phone:t=!1}){let n=t?q1.light:q1.full,o=n.length,r=Array.from({length:o},()=>new Et),a=Array.from({length:o},()=>new Et),l={value:0},{solid:f,clear:m}=Gg(n),u={flyAt:{value:r},flyHow:{value:a},flyClock:l},A=(g,v,I)=>{let E=new Ce(g,new kt({uniforms:u,vertexShader:Wg(o),fragmentShader:v,side:ot,fog:!1,...I}));return E.frustumCulled=!1,E.visible=!1,E.matrixAutoUpdate=!1,e.add(E),E},c=A(f,Ug,{}),s=A(m,qg,{transparent:!0,depthWrite:!1});c.name="insects",s.name="insect_wings",s.renderOrder=3;let h=g=>n.flatMap((v,I)=>(g==="butterfly"?v<6:v===g)?[I]:[]);function d(g,v,I,E,x,b,w,p,i=1){r[g].set(v,I,E,x),a[g].set(b,w,p,i)}return{mesh:c,wings:s,roll:n,of:h,pose:d,at:r,how:a,clock:l,held:!1,away:g=>{a[g].w=0},show(){c.visible=a.some(g=>g.w>0),s.visible=n.some((g,v)=>g>=Bo&&a[v].w>0)}}}var Vg=e=>Math.min(1,Math.max(0,e));function Uo(e){let t=Vg(e);return t*t*(3-2*t)}function j1(e,t,n,o,r=.02){let a=n-r;if(!e||a<-.05||a>.055)return n;let l=(t-e.x0)/e.cw-.5,f=(o-e.z0)/e.ch-.5,m=Math.floor(l),u=Math.floor(f),A=e.N;if(m<2||m>=A-3||u<2||u>=A-3)return n;let c=l-m,s=f-u,h=0;for(let g=0,v=m-2+A*(u-2);g<6;g++,v+=A){let I=g===0?1-s:g===1?4-3*s:g===2?6-2*s:g===3?4+2*s:g===4?1+3*s:s,E=e.h;h+=I*((1-c)*E[v]+(4-3*c)*E[v+1]+(6-2*c)*E[v+2]+(4+2*c)*E[v+3]+(1+3*c)*E[v+4]+c*E[v+5])}let d=h/256-n;return n+Math.max(-.011,Math.min(.011,d))*Uo((.054-a)/.035)*Uo((a+.05)/.031)*Uo((.036-Math.abs(d))/.02)}function Xi(e,t){let n=Math.sqrt(Math.min((e-10.75)**2+(t-15.08)**2,(e+8.9)**2+(t+18.1)**2)),o=.57*Math.sin(.63*e+.42*t)+.43*Math.sin(1.37*t-.89*e+1.6);return 1-Uo((n-1.16)/1.81)*(1-.68*Uo((o-.22)/.69))}function J1(e,t){let n=Uo((t-13.55)/1.67),o=10.6-.29*Uo((t-11.45)/2.75)+.06*n;return Math.abs(e-o)-(.27+.13*n)}function X1(e,t){return Math.max(11.85-t,t-15.66,J1(e,t))}function Kg(e,t){let n=e<10.45?1.7:4.4,o=Uo((t-12.2)/.9);return J1(e,t)+o*(.085*Math.sin(2.7*t+n)+.045*Math.sin(6.1*t+2.3*n))-.4*Uo((t-14.05)/1.05)}function $1(e,t){return Uo((t-11.65)/1.3)*Uo((15.7-t)/.45)*(1-Uo(Kg(e,t)/.31))}function Z1(e){return .02+.0027*Math.sin(.89*e)+.00125*Math.sin(1.53*e+.52)+55e-5*Math.sin(.49*e+2.2)}var ut={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},G0=`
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
`,W0=G0+`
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
`,eu=`
${W0}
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
`;var{sin:zo,cos:vr,PI:U0,min:Yg,max:jg,abs:q0,hypot:tu,sqrt:nu}=Math,Ta=2*U0,Jg=(e,t,n)=>e+(t-e)*n,$i=[36,52],Bn=.02,V0=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],Xg=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],$g=(e,t)=>{let n=e-ut.centre[0],o=t-ut.centre[1];return q0(n*ut.axis[0]+o*ut.axis[1])<5.5&&q0(o*ut.axis[0]-n*ut.axis[1])<2.4},ou=[-.72,-.17];function ru(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let r of V0){let a=[];for(let l=0;l<9e3&&a.length<r.pads;l++){let f=n()*Ta,m=r.r*nu(n()),u=r.at[0]+vr(f)*m*1.25,A=r.at[1]+zo(f)*m,c=n()*Ta,s=n(),h=e(u,A);if(h==null||h<ou[0]||h>ou[1]||Xg.some(([g,v,I])=>tu(u-g,A-v)<I)||$g(u,A))continue;let d=.085+.085*s**1.3;a.some(g=>tu(g[0]-u,g[2]-A)<.98*(g[3]+d))||a.push([u,h,A,d,c,s])}o.push(...a)}return{pads:o}}function au(e,{level:t,time:n},o=!1){let r=ru(e).pads,a=[],l=[],f=[],m=[],u=o?16:22,A=(g,v,I)=>(a.push(...g),l.push(v[0],v[1]),f.push(...I),a.length/3-1);for(let[g,,v,I,E,x]of r){let b=x>.82?.02:.004,w=[0,.5,.86,1],p=a.length/3;w.forEach((i,y)=>{for(let B=0;B<=u;B++){let C=E+.2+(Ta-.4)*B/u,S=1+.03*zo(C*5+x*30)+.02*zo(C*9),M=I*i*(y?S:0),k=y?1:0;A([g+vr(C)*M*k,Bn+.007+b*i**4*(1+.5*zo(C*3+x*9))+.0025*i*i*zo(C*4+x*20),v+zo(C)*M*k],[g,v],[x*.9,(C-E)/Ta,i])}});for(let i=0;i<w.length-1;i++)for(let y=0;y<u;y++){let B=p+i*(u+1)+y;i&&m.push(B,B+1,B+u+1),m.push(B+1,B+u+2,B+u+1)}}let c=r.filter((g,v)=>v%4===1&&g[5]<.8);c.forEach(([g,,v,I,E,x],b)=>{let w=E+3,p=g+vr(w)*I*1.05,i=v+zo(w)*I*1.05,y=.07+.02*(x*7.3%1),B=b%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([S,M,k,z,R],T)=>{for(let D=0;D<S;D++){let Q=E+(D+T*.37)/S*Ta,N=y*M,F=Jg(1.35,k,B),_=vr(Q),L=zo(Q),P=a.length/3;for(let H=0;H<=3;H++)for(let G=-1;G<=1;G++){let O=H/3,V=z/.024*.3*y*zo(U0*Yg(1,.12+O*.8))**.8*(H===3?.1:1)*G,J=N*zo(F)*O+N*.22*O*O-N*.16*(1-q0(G))*zo(U0*O);A([p+_*(N*vr(F)*O+.006)-L*V,Bn+.012+.004*T+J,i+L*(N*vr(F)*O+.006)+_*V],[g,v],[R+x*.9,G,O])}for(let H=0;H<3;H++)for(let G=0;G<2;G++){let O=P+H*3+G;m.push(O,O+1,O+3,O+1,O+4,O+3)}}}),B===1)for(let S=0;S<14;S++){let M=S*2.4,k=.004+.016*nu(S/14),z=vr(M),R=zo(M),T=Bn+.03+.014*(1-S/20),D=a.length/3;A([p+z*k*.5-R*.002,Bn+.018,i+R*k*.5+z*.002],[g,v],[3,0,0]),A([p+z*k*.5+R*.002,Bn+.018,i+R*k*.5-z*.002],[g,v],[3,0,0]),A([p+z*k*1.3,T,i+R*k*1.3],[g,v],[3,0,1]),m.push(D,D+1,D+2)}});let s=new et;s.setAttribute("position",new Ye(a,3)),s.setAttribute("floats",new Ye(l,2)),s.setAttribute("made",new Ye(f,3)),s.setIndex(m),s.computeVertexNormals();{let g=s.attributes.normal;for(let v=0;v<g.count;v++)g.getY(v)<0&&g.setXYZ(v,-g.getX(v),-g.getY(v),-g.getZ(v))}let h=new bt({side:ot});h.name="water_lilies",h.customProgramCacheKey=()=>"water-lilies",h.onBeforeCompile=g=>{Object.assign(g.uniforms,{lilyLevel:t,lilyTime:n}),g.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+g.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${Bn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(Bn-.05).toFixed(3)}, floats.y), smoothstep(${$i[0].toFixed(1)}, ${$i[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),g.fragmentShader=`varying vec3 vLily;
`+g.fragmentShader.replace("#include <color_fragment>",Zg)};let d=new Ce(s,h);return d.name="water_lilies",d.userData.pads=r.length,d.userData.flowers=c.length,s.computeBoundingSphere(),d}var O0={toward:[-.866,-.5],run:1.02};function su(e,{level:t},n=!1){let o=n?9:14,r=[],a=[],l=[];for(let[A,,c,s,h]of ru(e).pads){let d=jg(.03,Bn-e(A,c)),g=d*O0.run;for(let[v,I,E,x,b,w]of[[-.012,-.008,1.02,1.2,0,.34],[O0.toward[0]*g,O0.toward[1]*g,.84,1.1+.35*d,d/1.33,.52*Math.exp(-d*.9)]]){let p=r.length/3,i=A+v,y=c+I,B=(C,S,M)=>{r.push(i+vr(S)*s*C,Bn+.0035,y+zo(S)*s*C),a.push(b,M)};B(0,0,w);for(let[C,S]of[[E*.82,w],[E*x,0]])for(let M=0;M<o;M++)B(C,h+M/o*Ta,S);for(let C=0;C<o;C++){let S=p+1+C,M=p+1+(C+1)%o;l.push(p,M,S,S,M,S+o,M,M+o,S+o)}}}let f=new et;f.setAttribute("position",new Ye(r,3)),f.setAttribute("shade",new Ye(a,2)),f.setIndex(l),f.computeBoundingSphere();let m=new kt({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:ot,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${Bn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${($i[0]*.7).toFixed(1)}, ${$i[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),u=new Ce(f,m);return u.name="lily_shade",u.renderOrder=2,u}var Zg=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var Cs=.02,K0=new $(14,0,0),Da={c:new $(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function iu(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var za=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function e3(e,t={},{side:n=ot,blending:o=jf}={}){return new kt({uniforms:{uColor:{value:new lt},uColor2:{value:new lt},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function cu({scene:e,camera:t,groundY:n,still:o=!1,lightTier:r=!1,wind:a=null,seed:l=Math.random()*1e9|0}){let f=iu(l),m=(K,j)=>K+(j-K)*f(),u=0,A=new $,c=new $;function s(K,j,ne=.7){t.getWorldDirection(A),A.y=0,A.lengthSq()<1e-6&&A.set(0,0,-1),A.normalize();let de=Math.atan2(A.x,A.z)+(f()-.5)*ne,le=m(K,j);return new $(t.position.x+Math.sin(de)*le,0,t.position.z+Math.cos(de)*le)}let h=Y1({scene:e,phone:r}),d=h.of("butterfly").map(K=>({id:K,ph:f()*10,pos:new $,vel:new $,goal:null,rest:0,h:.85,yaw:f()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),g=[],v={x0:-14,x1:38,z0:-20,z1:18},I=()=>!1;function E(K,j,ne){for(let de=0;de<30;de++){let le=K?new $(K.x+m(-ne,ne),0,K.z+m(-ne,ne)):new $(m(v.x0,v.x1),0,m(v.z0,v.z1));if(!(K&&Math.hypot(le.x-K.x,le.z-K.z)<j)&&n(le.x,le.z)>.25&&!I(le.x,le.z))return le}return null}let x=!1,b=!1,w=m(15,35);function p(K){let j=d[0],ne=K?new $(K.x,0,K.z):E(s(5,8,.3),0,1.5);return ne?(j.pos.set(ne.x,n(ne.x,ne.z)+j.h,ne.z),j.goal=E(ne,1,3),b=!0,!0):!1}let i=(K,j)=>(K[0]-j[0])**2+(K[1]-j[1])**2+(K[2]-j[2])**2;function y(K,j){let ne=g.filter(de=>de[3]>1&&!d.some(le=>le!==K&&le.perch&&i(le.perch,de)<.06));return ne.length?(K.perch=j||ne[Math.floor(f()*ne.length)],K.sat=0,K.stay=m(9,26),!0):!1}function B(K,j,ne,de){let le=K.perch,Qe=c.set(le[0]-K.pos.x,0,le[2]-K.pos.z),Ie=Qe.length(),We=le[1]+.012;if(K.sat){K.sat+=j,K.pos.lerp(c.set(le[0],We,le[2]),Math.min(1,j*5));let at=.16+1.3*za(-.1,.75,Math.sin(ne*.55)+.35*Math.sin(ne*1.9));K.open+=(at-K.open)*Math.min(1,j*3.2),(K.sat>K.stay||t.position.distanceToSquared(K.pos)<.12)&&(K.perch=null,K.rest=0,K.goal=E(K.pos,2,6)||E()||K.goal,K.vel.set(0,0,.6))}else{let at=Math.min(1.1,.25+Ie*.9),xt=Math.atan2(Qe.z,Qe.x)+Math.min(1,Ie)*(.8*Math.sin(ne*.9)+.5*Math.sin(ne*2.3));K.vel.lerp(c.set(Math.cos(xt)*at,0,Math.sin(xt)*at),Math.min(1,j*4)),Ie<.25?(K.pos.x+=(le[0]-K.pos.x)*Math.min(1,j*3.5),K.pos.z+=(le[2]-K.pos.z)*Math.min(1,j*3.5)):K.pos.addScaledVector(K.vel,j);let rt=We+Math.min(.7,Ie*.6)+.06*Math.sin(ne*3.1)*Math.min(1,Ie);K.pos.y+=(rt-K.pos.y)*Math.min(1,j*3),K.vel.lengthSq()>1e-4&&Ie>.12&&(K.yaw=Math.atan2(-K.vel.x,-K.vel.z)),K.open=.22+1.02*(.5+.5*Math.sin(ne*24)),Ie<.02&&Math.abs(We-K.pos.y)<.02&&(K.sat=.001)}h.pose(K.id,K.pos.x,K.pos.y,K.pos.z,K.yaw,.03*Math.sin(ne*1.3),K.sat?.22:.1,K.open,de)}let C=h.of(Bo).map(K=>({id:K,from:null,to:null,t0:0,fly:1,hold:1,ph:f()*9,yaw:0}));function S(K){let j=K.to||g[Math.floor(f()*g.length)],ne=null;for(let de=0;de<14;de++){let le=g[Math.floor(f()*g.length)],Qe=i(le,j);Qe>.004&&!C.some(Ie=>Ie.to===le)&&(!ne||Qe<i(ne,j)&&f()<.85)&&(ne=le)}K.from=j,K.to=ne||j,K.t0=u,K.fly=.7+Math.sqrt(i(K.from,K.to))/.85,K.hold=m(1.2,5)}function M(){if(!g.length||o&&!k){C.forEach(K=>h.away(K.id));return}for(let K of C){(!K.to||u-K.t0>K.fly+K.hold)&&S(K);let j=Math.min(1,(u-K.t0)/K.fly),ne=za(0,1,j),de=Math.sin(j*Math.PI),le=u*1.7+K.ph,Qe=[0,1,2].map(at=>K.to[at]-K.from[at]),Ie=j>=1,We=Ie?.9*Math.sin(le*.8):0;if(j<.85&&Qe[0]*Qe[0]+Qe[2]*Qe[2]>1e-4){let at=Math.atan2(-Qe[0],-Qe[2]);K.yaw+=Math.atan2(Math.sin(at-K.yaw),Math.cos(at-K.yaw))*.12}h.pose(K.id,K.from[0]+Qe[0]*ne+.05*de*Math.sin(le*3.1),K.from[1]+Qe[1]*ne+.012+de*(.07+.05*Math.sin(le*2.3)),K.from[2]+Qe[2]*ne+.05*de*Math.cos(le*2.7),K.yaw+We,.1*de*Math.sin(le*3.1),Ie?.35+.08*Math.sin(le*4):-.12,Ie?0:1)}}let k=!1;function z(K){if(x||(x=!0,d.forEach(j=>{let ne=E();ne&&(j.pos.set(ne.x,n(ne.x,ne.z)+.85,ne.z),j.goal=E(ne,2,8))})),o&&!b){d.forEach(j=>h.away(j.id));return}if(!o&&u>=w){let j=d[Math.floor(f()*d.length)],ne=E(s(4,9,.5),0,1.5);ne&&(j.goal=ne),w=u+m(30,70)}d.forEach((j,ne)=>{if(!j.goal)return;let de=u+j.ph,le=!o||j===d[0]||j.stay>1e5?1:0;if(j.perch){B(j,K,de,le);return}let Qe=c.set(j.goal.x-j.pos.x,0,j.goal.z-j.pos.z),Ie=Qe.length();if(Ie<.6&&(j.rest+=K,j.rest>m(.5,3))){if(g.length&&f()<.3&&y(j))return;j.goal=f()<.75?E(j.pos,2,7)||j.goal:E()||j.goal,j.rest=0}let We=Math.atan2(Qe.z,Qe.x)+1.1*Math.sin(de*.9)+.6*Math.sin(de*2.3+ne),at=(Ie<.6?.35:1.1)*(.75+.35*Math.sin(de*3.1));if(j.vel.lerp(new $(Math.cos(We)*at,0,Math.sin(We)*at),Math.min(1,K*3)),I(j.pos.x,j.pos.z)){let Wt=E();Wt&&(j.pos.set(Wt.x,n(Wt.x,Wt.z)+j.h,Wt.z),j.goal=E(Wt,2,8)||Wt)}else I(j.pos.x+j.vel.x*K,j.pos.z+j.vel.z*K)?(j.vel.multiplyScalar(-.6),j.goal=E(j.pos,2,7)||E()||j.goal):j.pos.addScaledVector(j.vel,K);I(j.goal.x,j.goal.z)&&(j.goal=E(j.pos,2,7)||E()||j.goal);let xt=Math.sin(de*24)*(Math.sin(de*.7+ne)>-.55?1:.12),rt=n(j.pos.x,j.pos.z);!(rt>.1)&&j.goal&&(j.goal=E(j.pos,0,4)||E()),j.pos.y+=(Math.max(rt,.02)+j.h+.3*Math.sin(de*.8+ne)+.08*xt-j.pos.y)*Math.min(1,K*4),j.vel.lengthSq()>1e-6&&(j.yaw=Math.atan2(-j.vel.x,-j.vel.z)),j.open=.22+1.02*(.5+.5*xt),h.pose(j.id,j.pos.x,j.pos.y,j.pos.z,j.yaw,.15*Math.sin(de*1.7),.12,j.open,le)})}let R=h.of(ka).map(K=>({id:K,pos:new $,yaw:0,from:new $,to:new $,t0:0,hold:0})),T=null,D=m(8,18);function Q(){t.getWorldDirection(A);let K=V0.filter(({at:[j,ne]})=>{let de=j-t.position.x,le=ne-t.position.z,Qe=Math.hypot(de,le);return Qe>2&&Qe<24&&(de*A.x+le*A.z)/Qe>.3});if(K.length){let{at:[j,ne]}=K[Math.floor(f()*K.length)];return new $(j,Cs,ne)}for(let j=0;j<24;j++){let ne=s(3,16,1.1),de=n(ne.x,ne.z);if(de>-.25&&de<.18)return ne.y=Math.max(de,Cs),ne}return null}function N(K){let j=K||Q();if(!j)return!1;let ne=f()<.6?1:2;return T={t0:u,dur:m(26,48),c:j,n:ne},R.forEach((de,le)=>{de.from.set(j.x+m(-1,1),j.y+m(.9,1.4),j.z+m(-1,1)),de.to.copy(de.from),de.t0=u,de.hold=m(.6,2),de.pos.copy(de.from),le>=ne&&h.away(de.id)}),!0}function F(){if(!T){!o&&u>=D&&!N()&&(D=u+10);return}let K=u-T.t0;if(K>T.dur){T=null,R.forEach(j=>h.away(j.id)),D=u+m(14,40);return}R.forEach((j,ne)=>{if(ne>=T.n)return;let de=(u-j.t0)/.45;if(de>=1&&u-j.t0>.45+j.hold){j.from.copy(j.pos);let We=T.c;j.to.set(We.x+m(-2.2,2.2),0,We.z+m(-2.2,2.2)),j.to.y=Math.max(n(j.to.x,j.to.z),Cs)+m(.85,1.5),K>T.dur-2&&(j.to.y+=6),j.t0=u,j.hold=m(.5,2.2)}let le=za(0,1,Math.min(1,de));j.pos.lerpVectors(j.from,j.to,le),j.pos.y+=.02*Math.sin(u*7+ne);let Qe=j.to.clone().sub(j.from);if(Qe.lengthSq()>1e-6){let We=Math.atan2(-Qe.x,-Qe.z);j.yaw+=Math.atan2(Math.sin(We-j.yaw),Math.cos(We-j.yaw))*.2}let Ie=de>0&&de<1?Math.sin(de*Math.PI):0;h.pose(j.id,j.pos.x,j.pos.y,j.pos.z,j.yaw,.12*Math.sin(u*2.1+ne)*(1-Ie),-.3*Ie,1,Math.max(0,Math.min(1,K/.8,(T.dur-K)/.8)))})}let _=O1({scene:e,camera:t,rand:f}),L=m(4,7),P=new ao,H=new je,G=new $(10,Cs+.4,0),O=(K,j)=>{let ne=n(K,j);return ne===0||ne<-.2},V=[0,1,2,3,4,5,6,7].map(K=>[7*Math.cos(K*Math.PI/4),7*Math.sin(K*Math.PI/4)]),J=[10.75,15.08],q=K=>O(K.x,K.z)&&Math.hypot(K.x-J[0],K.z-J[1])>20&&V.every(([j,ne])=>n(K.x+j,K.z+ne)<.05),W=K=>[0,1,2,3,4,5,6,7].some(j=>{let ne=j*Math.PI/4;return[11,16,21].some(de=>n(K.x+Math.cos(ne)*de,K.z+Math.sin(ne)*de)>.05)});function U(){for(let K=0;K<80;K++){let j=new $(m(-40,62),Cs+.4,m(-38,48)),ne=j.distanceTo(t.position);if(P.containsPoint(j)&&ne>8&&ne<G.distanceTo(t.position)+4&&q(j)&&W(j))return j}for(let K=0;K<24;K++){let j=s(12,40,.8);if(q(j))return j}return null}function te(K){t.updateMatrixWorld(),H.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),P.setFromProjectionMatrix(H);let j=K||U();if(!j)return!1;let ne=f()<.35?1:f()<.55?2:3,de=[j];for(let le=1;le<ne;le++)de.push(f()<.45?de[le-1]:U()||de[le-1]);return _.school(de)}let oe=!1;function ae(K){if(oe=K,K)for(let j of[..._.fishes,...Object.values(_.parts).flat().map(ne=>ne.mesh)])j&&(j.visible=!1)}function ee(K){oe||(_.update(K),!_.active&&!o&&u>=L&&(L=u+(te()?m(12,22):2)))}let X=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,Z=Array.from({length:5},()=>{let K=e3(X),j=new Ce(new yn(.13,.21),K);return j.visible=!1,e.add(j),{l:j,m:K,st:null}}),se=m(4,10);function Ae(K){let j=Z.find(Qe=>!Qe.st);if(!j)return;let ne=m(0,Math.PI*2),de=Da.r*Math.sqrt(f()),le=K||new $(Da.c.x+Math.cos(ne)*de,m(Da.y0,Da.y1),Da.c.z+Math.sin(ne)*de);j.st={t0:u,p0:le.clone(),fall:m(.55,.85),sway:m(.25,.5),per:m(1.3,2.2),ph:m(0,6),spin:m(2,5),drift:new ke(m(.15,.45),m(-.15,.15)),landed:-1},j.m.uniforms.uColor.value.set(f()<.6?"#7d9a3c":f()<.5?"#b7a640":"#a7863a"),j.l.visible=!0,j.l.position.copy(le)}function re(){!o&&u>=se&&(t.position.distanceTo(Da.c)<70&&Ae(),se=u+m(6,16)),Z.forEach(K=>{let j=K.st;if(!j)return;let ne=u-j.t0;if(j.landed<0){let de=j.p0.y-j.fall*ne,le=j.p0.x+j.drift.x*ne+j.sway*Math.sin(ne*6.283/j.per+j.ph),Qe=j.p0.z+j.drift.y*ne+j.sway*.6*Math.cos(ne*6.283/j.per+j.ph),Ie=n(le,Qe)+.03;K.l.position.set(le,Math.max(de,Ie),Qe),K.l.rotation.set(ne*j.spin,ne*j.spin*.7+j.ph,.9*Math.sin(ne*6.283/j.per+j.ph)),de<=Ie&&(j.landed=u,K.l.rotation.set(-Math.PI/2+m(-.3,.3),0,m(0,6)))}else{let de=(u-j.landed)/6;K.m.uniforms.uAlpha.value=1-za(.5,1,de),de>1&&(K.st=null,K.l.visible=!1,K.m.uniforms.uAlpha.value=1)}})}let he=1.45;function ue(){let K=[],j=[],ne=[],de=[],le=[],Qe=$e=>new lt($e),Ie=Qe("#f3f4f2"),We=Qe("#a4adb5"),at=Qe("#e9bd3c"),xt=Qe("#1c1c1c");function rt($e,Qt,ro,Pt){return K.push($e[0],$e[1],$e[2]),j.push(Qt.r,Qt.g,Qt.b),ne.push(ro),de.push(Pt[0],Pt[1],Pt[2]),K.length/3-1}function Jo($e,Qt,ro,Pt,Ft,pn,Qo=12,gn=10,ca=0){let vi=K.length/3;for(let vn=0;vn<=gn;vn++){let it=vn/gn*Math.PI,mo=Math.cos(it),Ar=Math.sin(it);for(let la=0;la<=Qo;la++){let ds=la/Qo*Math.PI*2,fa=Ar*Math.cos(ds),$o=Ar*Math.sin(ds),G2=typeof pn=="function"?pn(fa,$o,mo):pn,qf=1-ca*Math.max(0,-mo);rt([fa*Pt*qf,Qt+$o*Ft*qf,$e+mo*ro],G2,-9,[fa/Pt,$o/Ft,mo/ro].map((W2,uy,O2)=>W2/Math.hypot(...O2)))}}for(let vn=0;vn<gn;vn++)for(let it=0;it<Qo;it++){let mo=vi+vn*(Qo+1)+it,Ar=mo+Qo+1;le.push(mo,Ar,mo+1,mo+1,Ar,Ar+1)}}Jo(0,0,.26,.062,.06,($e,Qt)=>Qt>.35&&Math.abs($e)<.85?We:Ie,12,10,.45),Jo(.265,.04,.06,.042,.045,($e,Qt,ro)=>ro>.2&&Qt>.25&&Math.abs($e)>.55&&Math.abs($e)<.85?xt:Ie,8,6),Jo(.345,.03,.05,.012,.016,at,6,5);{let $e=K.length/3,Qt=[0,1,0];rt([0,.012,-.18],Ie,-9,Qt),rt([-.065,.006,-.33],Ie,-9,Qt),rt([.065,.006,-.33],Ie,-9,Qt),rt([0,.006,-.315],Ie,-9,Qt),le.push($e,$e+1,$e+3,$e,$e+3,$e+2)}let Wt=he/2,bo=.36,us=$e=>$e<bo?.06+.04*$e/bo:.1-.62*($e-bo),gi=$e=>$e<bo?-.12+.005*$e/bo:-.115-.3*($e-bo);for(let $e of[1,-1]){let Qt=K.length/3,ro=14;for(let Pt=0;Pt<=ro;Pt++){let Ft=.05+(Wt-.05)*Pt/ro,pn=us(Ft),Qo=gi(Ft),gn=Math.max(0,(Ft-(Wt-.16))/.16),ca=Qo+(pn-Qo)*Math.pow(gn,1.5)*.92;rt([$e*Ft,.03,pn],Ie,$e*Ft,[0,1,0]),rt([$e*Ft,.03,ca],Ie,$e*Ft,[0,1,0])}for(let Pt=0;Pt<ro;Pt++){let Ft=Qt+2*Pt;le.push(Ft,Ft+1,Ft+2,Ft+1,Ft+3,Ft+2)}}for(let $e=0;$e<le.length;$e+=3){let[Qt,ro,Pt]=[le[$e],le[$e+1],le[$e+2]];if(ne[Qt]===-9)continue;let Ft=K[ro*3]-K[Qt*3],pn=K[ro*3+2]-K[Qt*3+2],Qo=K[Pt*3]-K[Qt*3],gn=K[Pt*3+2]-K[Qt*3+2];pn*Qo-Ft*gn<0&&(le[$e+1]=Pt,le[$e+2]=ro)}let Xo=new et;return Xo.setAttribute("position",new Ye(K,3)),Xo.setAttribute("color",new Ye(j,3)),Xo.setAttribute("span",new Ye(ne,1)),Xo.setAttribute("normal",new Ye(de,3)),Xo.setIndex(le),Xo.boundingSphere=new Yt(new $,1),Xo}let Se=`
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
        vWing = 1.; vSpan = s / ${(he/2).toFixed(3)};
        float zl = s < WRIST ? 0.06 + 0.04 * s / WRIST : 0.10 - 0.62 * (s - WRIST);
        float zt = s < WRIST ? -0.12 + 0.005 * s / WRIST : -0.115 - 0.30 * (s - WRIST);
        vChord = clamp((zl - p.z) / max(zl - zt, 0.01), 0., 1.);
      }
      vN = normalize(mat3(modelMatrix) * n);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }`,Be=`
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
    }`,xe=ue(),Te=5,Me=new kt({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new $(.84,.24,.485).normalize()}},vertexShader:Se,fragmentShader:Be,side:ot,fog:!1}),ie=new Ot;ie.visible=!1,e.add(ie);let ce=Array.from({length:Te},()=>{let K=Me.clone(),j=new Ce(xe,K);return j.frustumCulled=!1,ie.add(j),{g:j,m:K,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:f()*6.28}}),ve=null,De=m(6,12),_e=new $,Pe=new $,ye=new $,qe=new $,be=new $,Le=new $,Y=new je,pe=new $(0,1,0),Ee=new Kt,Ge=new $(0,0,1);function Re(){t.getWorldDirection(A),A.y=0,A.lengthSq()<1e-6&&A.set(0,0,-1),A.normalize();let K=K0.clone().sub(t.position).setY(0);K.lengthSq()<1&&K.copy(A),K.normalize();let j=new $(-K.z,0,K.x),ne=K0.clone().addScaledVector(K,m(80,110)).addScaledVector(j,m(-5,15)).setY(0),de=f()<.35,le=K0.clone().addScaledVector(j,de?m(2,16):m(24,34)).addScaledVector(K,m(-8,8)).setY(0),Qe=2+Math.floor(f()*(Te-2)),Ie=ne.distanceTo(le),We=j.clone().multiplyScalar(.12).addScaledVector(K,-1).normalize(),at=m(3.4,4.4),xt=m(5,9);ve={t0:u,n:Qe,from:ne,mid:le,L1:Ie,on:We,speed:at,hold:xt,h0:m(12,16),h1:m(9,13),dur:xt+3+(Ie+60)/at},ce.forEach((rt,Jo)=>{rt.g.visible=Jo<Qe,rt.r=m(5,10),rt.w=(f()<.75?1:-1)*m(6.5,8.5)/rt.r,rt.ph=m(0,6.28),rt.y=m(-2,2),rt.bout=u+m(0,6),rt.boutLen=m(1.6,3.2),rt.off=[m(-6,6),m(-6,6)]}),ie.visible=!0}function ft(K,j,ne){let de=j-ve.hold,le=.3*j+(de<=0?0:de<6?ve.speed*de*de/12:ve.speed*(de-3)),Qe=le<ve.L1?ve.from.clone().lerp(ve.mid,le/ve.L1):ve.mid.clone().addScaledVector(ve.on,le-ve.L1),Ie=Math.min(1,le/ve.L1),We=ve.h0+(ve.h1-ve.h0)*Ie*Ie*(3-2*Ie),at=K.ph+K.w*j;return ne.set(Qe.x+K.off[0]+K.r*Math.cos(at),We+K.y+.8*Math.sin(j*.4+K.ph),Qe.z+K.off[1]+K.r*Math.sin(at))}function nt(){if(!ve)if(!o&&u>=De)Re();else return;let K=u-ve.t0;if(K>ve.dur){ve=null,ie.visible=!1,De=u+m(25,50);return}for(let j=0;j<ve.n;j++){let ne=ce[j];ft(ne,K,ne.g.position),ft(ne,K-.1,_e),ft(ne,K+.1,Pe),Le.subVectors(Pe,_e).multiplyScalar(5),ye.copy(Pe).add(_e).addScaledVector(ne.g.position,-2).multiplyScalar(100),Y.lookAt(Le,be,pe),ne.g.quaternion.setFromRotationMatrix(Y),qe.setFromMatrixColumn(Y,0),ne.g.quaternion.multiply(Ee.setFromAxisAngle(Ge,-Math.atan2(ye.dot(qe),9.8))),ne.g.scale.setScalar(Math.min(1.5,Math.max(1,ne.g.position.distanceTo(t.position)/90))),u>ne.bout+ne.boutLen&&(ne.bout=u+m(3,9),ne.boutLen=m(1.4,3));let de=za(ne.bout,ne.bout+.3,u)*(1-za(ne.bout+ne.boutLen-.3,ne.bout+ne.boutLen,u)),le=(u-ne.bout)*2.6*6.283+ne.flapPh,Qe=Math.sin(le);ne.m.uniforms.uArm.value=.13+.03*Math.sin(u*.7+j)+de*.48*Qe,ne.m.uniforms.uHand.value=-.22+de*(.3*Math.sin(le-.7)-.05)}}for(let K of[h.mesh,h.wings])K.userData.soon=!0;function It(K){_.setRipples(K)}let At=null,st=!1;function Mt(){let K=t.position,j=(!o||st)&&!oe&&K.x>6&&K.x<39&&K.y<9&&Math.abs(K.z)<18;if(!At&&j){let ne=iu(361),de=[];for(let Qe=0;Qe<(r?44:92);Qe++){let Ie=12+17*ne(),We=15*ne()-8,at=n(Ie,We);at>.2&&de.push(Ie,at+.33,We)}if(!de.length)return;let le=new et;le.setAttribute("position",new Ye(de,3)),le.computeBoundingSphere(),le.boundingSphere.radius+=2.5,At=new IA(le,new kt({uniforms:{seconds:{value:u}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),At.name="meadow_seeds",e.add(At)}At&&(At.visible=j,At.material.uniforms.seconds.value=u)}function Nt(K){h.held||(h.clock.value=u%512,z(K),M(),F(),h.show())}function no(K){o||(u+=K),Mt(),Nt(K),ee(o?0:K),re(),nt()}function fe(K,j){K==="seeds"?(st=!0,Mt()):K==="butterflies"?p(j&&new $(...j)):K==="bees"?k=!0:K==="settle"?d.forEach((ne,de)=>{let le=g.filter(Qe=>Qe[3]>1)[de*9+3];le&&(b=!0,ne.goal=new $(...le),ne.pos.set(le[0],le[1]+.012,le[2]),ne.yaw=de*2.1,y(ne,le),ne.sat=.001,ne.stay=1e6,ne.pos.y=le[1])}):K==="dragonflies"?N(j&&new $(...j)):K==="fish"?te(j&&new $(...j)):K==="leaf"?Ae(j&&new $(...j)):K==="flock"&&Re()}function Ze(K){u+=K,Mt(),Nt(K),ee(K),re(),nt()}return{update:no,show:fe,step:Ze,setRipples:It,setQuiet:ae,setKeepOut(K){I=K},setPerches(K){g=K},insects:h,get t(){return u},leap:_,parts:{flies:d,darters:R,bees:C,fish:_.fish,leaves:Z,flock:ie}}}function Y0(e,t){if(!t)return!1;let{x:n,y:o,z:r}=e.position,a=t(n,r);return a>.04&&o-a>.8&&o-a<4.4}var Ss=new $;function t3(e,t,n){let{x:o,y:r,z:a}=e;if(r<Math.max(.04,n(o,a))+.68)return!1;if(!t)return!0;let l=t.trunk;if(l&&Math.hypot(o-l.x,a-l.z)<(r>l.top-3?6.8:l.r+.35))return!1;for(let f of t.lines){let m=f.bx-f.ax,u=f.bz-f.az,A=Ct.clamp(((o-f.ax)*m+(a-f.az)*u)/(m*m+u*u||1),0,1);if(Math.hypot(o-f.ax-m*A,a-f.az-u*A)<f.r+.35)return!1}for(let{inv:f,bb:m}of t.boxes)if(Ss.copy(e).applyMatrix4(f),Ss.x>m.min.x&&Ss.x<m.max.x&&Ss.z>m.min.z&&Ss.z<m.max.z)return!1;return!0}function lu(e,t,n,o,r){if(!Y0(e,t))return null;let a=e.position,l=e.getWorldDirection(new $);if(Math.abs(l.y)>.78)return null;let f=Ct.clamp(l.y*2.6,-.66,.52);l.setY(0).normalize();let m=new $(-l.z,0,l.x),u=[[-9,9,2.2],[-4,6,.82],[-1.4,4,.18],[.32,3.2,-.15],[2.45,1.7,.13],[3,-.4,.69],[1.7,-2.6,.94],[-1.6,-2.8,.51],[-3,.2,-.04],[-2.3,2.6,-.4],[.15,3.8,.03],[2.5,4.6,.88],[5.7,6.5,2.1],[13,15,4.6]],A=[[-8,.5,2.1],[-5,3.4,.85],...u.slice(2,12),[5.4,4.6,2.1],[9,1,3.8]],c=[[-6,8,1.7],[-2.3,5.2,.54],[0,3.3,-.08],[2.8,3.5,.21],[3.6,5,.91],[2.4,6.4,.69],[.15,5.6,-.4],[-2.8,5.2,.15],[-8,10,3.3]];for(let s of[u,A,c])for(let h of[o,-o]){let d=s.map(([b,w,p])=>a.clone().addScaledVector(l,w*r).addScaledVector(m,b*h*r).setY(a.y+f+p)),g=new MA(d),v=g.getLength(),I=Math.ceil(v/.22),E=!0,x=new $;for(let b=0;b<=I;b++)if(g.getPointAt(b/I,x),x.distanceTo(a)<2.25||!t3(x,n,t)){E=!1;break}if(E)return{curve:g,length:v,kind:s===c?"skim":"orbit"}}return null}function fu(e,t){let n=[],o=[],r=new $,a=s=>.6436*(s.x+1.75)-.7654*(s.z+4.387),l=-1/0;if(e.traverse(s=>{if(!s.isMesh||!s.geometry.attributes.position?.array)return;let h=s.material?.name||"";if(h===t.materials.roofPaint1||h===t.materials.roofPaint2){s.updateWorldMatrix(!0,!1);let d=s.geometry.attributes.position,g=s.matrixWorld,v=g.elements,I=v[1]===0&&v[9]===0;if(n.push({p:d,world:g,upright:I}),I)for(let E=0;E<d.count;E++)l=Math.max(l,d.getY(E)*v[5]+v[13]);else for(let E=0;E<d.count;E++)l=Math.max(l,r.fromBufferAttribute(d,E).applyMatrix4(g).y)}else h.startsWith(t.prefixes.houseChimney)&&(s.updateWorldMatrix(!0,!1),o.push(a(new ct().setFromObject(s).getCenter(r))))}),!Number.isFinite(l))return null;let f=[],m=[],u=l-.08,A=1/0,c=-1/0;for(let{p:s,world:h,upright:d}of n){let g=h.elements;for(let v=0;v<s.count;v++){if(d&&s.getY(v)*g[5]+g[13]<=u||(r.fromBufferAttribute(s,v).applyMatrix4(h),r.y<=u))continue;let I=a(r);f.push({x:r.x,y:r.y,z:r.z,a:I}),A=Math.min(A,I),c=Math.max(c,I)}}for(let s=A+.8;s<=c-.8;s+=.3){if(o.some(v=>Math.abs(v-s)<1))continue;let h=new $,d=0,g=-1/0;for(let v of f)Math.abs(v.a-s)>=.06||(h.add(v),g=Math.max(g,v.y),d++);d&&m.push(h.divideScalar(d).setY(g))}return{spots:m,yaw:Math.atan2(.7654,.6436)}}var o3=new $(.84,.24,.485).normalize(),Gr=1.9,In=(e,t,n)=>e+(t-e)*n,Bt=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)},n3=`varying vec3 vN, vL, vW; varying vec2 vUv;
  void main(){ vL = position; vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,r3=`uniform vec3 uKey, uCol, uCol2; uniform int uMode; uniform float uBlink; varying vec3 vN, vL, vW; varying vec2 vUv;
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
  }`;function Wn(e,t=0,n=e){return new kt({uniforms:{uKey:{value:o3},uCol:{value:new lt(e)},uCol2:{value:new lt(n)},uMode:{value:t},uBlink:{value:0}},vertexShader:n3,fragmentShader:r3,side:ot})}function a3(){let e=[[0,-10,0,15],[9,-12,4,25],[16,-13,11,33],[23,-14,20,37],[29,-16,30,39],[35,-18,40,40],[41,-20,50,40],[47,-22,61,39],[53,-23,73,38],[59,-24,85,35],[65,-24,97,32],[72,-23,109,28],[79,-21,121,22],[88,-18,129,15],[97,-14,133,8],[106,-9,127,0],[113,-5,113,-5]],t=[0,.065,.22,.44,.68,.86,1,.86,.68,.44,.22,.065],n=[],o=[],r=[],a=t.length;for(let f=0;f<e.length-1;f++){let m=e[f],u=e[f+1],A=u[2]-m[2],c=u[3]-m[3],s=Math.hypot(A,c);for(let h of[0,.21,.54,.82,1]){let d=m[0]+h*(u[0]-m[0]),g=m[1]+h*(u[1]-m[1]),v=Math.sin(h*Math.PI),I=Bt(6,14,f),E=(1-v)*(.75+3.5*I),x=m[2]+h*A+E*c/s,b=m[3]+h*c-E*A/s,w=Math.min(1,(f+h)/2,(16-f-h)/1.5);for(let p=0;p<a;p++){let i=t[p],y=p<=a/2,B=Math.sin(Math.PI*i),C=(y?1:-1)*5.2*Math.sqrt(B)*(1-i)**2,S=4.4*B+C+v*(.58+I*.41)*i,M=3.2*Math.sin(d*.042)-.034*d,k=Bt(.82,1,i)*(.5-h)*(.04+.21*I),z=n.length/3;if(n.push((d+(x-d)*i+A*k)*.001,(M+w*S)*.001,(g+(b-g)*i+c*k)*.001),o.push(f+h,i),h>0){let R=p===a-1?z-p:z+1;r.push(z-a,R-a,z,z,R-a,R)}}}}let l=new et;return l.setAttribute("position",new Ye(n,3)),l.setAttribute("uv",new Ye(o,2)),l.setIndex(r),l.computeVertexNormals(),l.boundingSphere=new Yt(new $,.16),l}var s3=`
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
  }`;function i3(){let e=new yn(1,1,16,5),t=e.attributes.position,n=e.attributes.uv;for(let o=0;o<t.count;o++){let r=2*n.getX(o)-1,a=n.getY(o),l=.051+.009*Math.abs(r)-.002*Math.cos(8*Math.PI*r);t.setXYZ(o,r*(.011+.011*a),.004*r*r-.003*a*(1-a),a*l)}return e.computeVertexNormals(),e}function c3(){let e=[],t=[],n=[];for(let r of[-1,1])for(let a=0;a<=20;a++){let l=a/20,f=Math.sqrt(1-(2*l-1)**2)*(1.22-.71*l);for(let m=0;m<=10;m++){let u=m/5-1,A=-.032+.105*l,c=u*f*.68+.21-.24*l,s=Math.max(.035*Math.sqrt(Math.max(0,1-(A/.062)**2)),.028-.021*l*l)+.0048*f*(1-u*u);e.push(r*s*Math.cos(c),s*Math.sin(c),A),t.push(l,m/10);let h=t.length/2-1;a&&m&&n.push(h-12,h-1,h,h-12,h,h-11)}}let o=new et;return o.setAttribute("position",new Ye(e,3)),o.setAttribute("uv",new Ye(t,2)),o.setIndex(n),o.computeVertexNormals(),o}function Au({scene:e,camera:t,groundY:n,obstacles:o,visitsAllowed:r=()=>!0,still:a=!1,seed:l=Math.random()*1e9|0}){let f=l>>>0,m=()=>{f=f+1831565813>>>0;let ie=f;return ie=Math.imul(ie^ie>>>15,ie|1),ie^=ie+Math.imul(ie^ie>>>7,ie|61),((ie^ie>>>14)>>>0)/4294967296},u=(ie,ce)=>ie+(ce-ie)*m(),A="#f4b410",c="#ffe39b",s=new Ot,h=new Ot,d=new Ot,g=new Ot;s.add(h);let v=new Ce(new ga(1,28,20),Wn(A,1,c));v.scale.set(.034,.034,.062),h.add(v),h.position.set(0,.05,0),d.position.set(0,.028,-.048),h.add(d);let I=new Ce(new ga(1,24,18),Wn(A,2));I.scale.set(.028,.027,.03),d.add(I);let E=new Ce(new E0(.0095,.02,16),Wn("#e9ab88",6));E.rotation.x=-Math.PI/2,E.position.set(0,-.003,-.036),d.add(E);let x=[];for(let ie of[-1,1]){let ce=new Ce(new ga(.0063,18,14),Wn("#0b0908",5));ce.position.set(ie*.0205,.004,-.0148),d.add(ce),x.push(ce)}let b=new Ce(c3(),Wn(A,7));h.add(b);let w=a3(),p=Wn(A,3),i=new Et;p.uniforms.uPose={value:i},p.vertexShader=s3;let y=[-1,1].map(ie=>{let ce=new Ce(w,p);return ce.position.set(ie*.016,.011,-.015),ce.scale.x=ie,h.add(ce),ce});g.position.set(0,.008,.05),h.add(g),g.add(new Ce(i3(),Wn("#111",4)));let B=Wn("#a98478"),C=new wn(.0013,.0022,1,6).translate(0,.5,0).rotateX(-Math.PI/2),S=Wn("#2a2220"),M=[-1,1].map(ie=>{let ce=new Ce(new wn(.0024,.0028,.032,6),B);ce.position.set(ie*.012,.016,.002),s.add(ce);for(let[ve,De]of[[-.42,.017],[0,.02],[.42,.017],[Math.PI,.013]]){let _e=new Ce(C,B);_e.scale.set(1,1,De),_e.position.set(0,-.0145,0),_e.rotation.set(0,ve+ie*.08,0,"YXZ");let Pe=new Ce(new E0(.0011,.004,5).rotateX(-Math.PI/2-.35),S);Pe.position.set(0,-2e-4,-1),Pe.scale.set(1,1,1/De),_e.add(Pe),ce.add(_e)}return ce});s.scale.setScalar(Gr),s.visible=!1,e.add(s);function k(ie,ce,ve=0){let De=ce*ie,_e=Bt(-.28,.92,ve)*ie;i.set(ie,De,(-.13-.46*ve-.17*ce)*ie,_e);for(let Pe of y)Pe.visible=ie>.002;b.scale.x=1-.32*Bt(.04,.61,ie),b.visible=ie<.65}let z=null,R=[],T=0;function D(ie){z={...ie,p:ie.c.clone()}}function Q(ie,ce){R=ie.map(ve=>ve.clone().setY(ve.y+N)),T=ce}let N=(.0022-.0015)*Gr+3e-4;function F(ie){let ce=z.bins.reduce((De,_e)=>Math.abs(_e.a-ie)<Math.abs(De.a-ie)?_e:De,z.bins[0]),ve=Math.max(...z.bins.filter(De=>Math.abs(De.a-ce.a)<=.07).map(De=>De.y));return z.c.clone().addScaledVector(z.along,ce.a).addScaledVector(z.front,ce.f).setY(ve+N)}let _=()=>{let ie=z.bins.map(ce=>ce.a);return[Math.min(...ie)+.15,Math.max(...ie)-.15]},L=0,P="away",H={},G=u(18,35),O=!1,V=new $,J=new $,q=(ie,ce,ve,De,_e)=>_e.set(0,0,0).addScaledVector(ie,(1-De)*(1-De)).addScaledVector(ce,2*De*(1-De)).addScaledVector(ve,De*De),W=()=>Math.atan2(-z.front.x,-z.front.z);function U(ie,ce,ve,De,_e){let Pe=ce.clone().lerp(ie,.45);Pe.y=Math.max(ce.y,ie.y)+1,P="in",H={t0:L,fromYaw:H.yaw,look:H.look,tilt:H.tilt,dur:_e,from:ie.clone(),ctrl:Pe,spot:ce,yaw:ve,where:De,crouch:De==="roof"?.22:0},s.visible=!0}function te(){if(!z)return!1;let[ie,ce]=_(),ve=F(u(ie,ce)),De=z.front.clone().applyAxisAngle(new $(0,1,0),u(-1.2,1.2)),_e=ve.clone().addScaledVector(De,u(14,20));return _e.y+=u(3,6),U(_e,ve,W()+u(-.6,.6),"bench",u(2.6,3.4)),!0}function oe(ie,ce,ve){P="perch",H={t0:L,dur:ve==="roof"?u(120,240):u(9,16),spot:ie.clone(),yaw:ce,where:ve,hop:null,nextAct:L+u(.4,1),look:0,lookTo:0,tailK:0,tilt:0,tiltTo:0}}function ae(){let ie=R[Math.floor(m()*R.length)].clone();U(H.spot,ie,T+(m()<.5?0:Math.PI)+u(-.4,.4),"roof",u(2.4,3))}function ee(){let ie=H.spot.clone().sub(t.position).setY(0).normalize().applyAxisAngle(new $(0,1,0),u(-.8,.8)),ce=H.spot.clone().addScaledVector(ie,u(24,32));ce.y+=u(5,9);let ve=H.spot.clone().lerp(ce,.35);ve.y=H.spot.y+.6,P="out",H={t0:L,fromYaw:H.yaw,look:H.look,tilt:H.tilt,dur:u(2.8,3.6),from:H.spot.clone(),ctrl:ve,to:ce,crouch:.22}}function X(ie){let ce=ie/H.crouch;h.rotation.z=0;let De=Math.atan2(H.from.x-H.ctrl.x,H.from.z-H.ctrl.z)-H.fromYaw;s.rotation.y=H.fromYaw+Math.atan2(Math.sin(De),Math.cos(De))*Bt(0,1,ce),s.position.copy(H.from);for(let _e of M)_e.visible=!0;s.position.y-=.02*Math.sin(ce*Math.PI),h.rotation.set(.42-.35*ce,0,0),d.rotation.set(-.38*(1-ce),H.look*(1-ce),H.tilt*(1-ce)),g.rotation.set(-.05+.1*ce,0,0),k(.55*ce,.65*ce)}function Z(ie,ce,ve,De){let _e=(ie+.12)%.62,Pe=ie*Math.PI*2*5/.62+.82,ye=Bt(0,.12,_e)*(1-Bt(.414,.55,_e)),qe=H.crouch?1-Bt(0,.065,ie):0,be=De?Bt(.825,.91,ce):0,Le=De?Bt(.94,1,ce):0,Y=(ie-.825*H.dur)*30,pe=In(In(Math.sin(Pe),.65,qe),.56+.43*Math.sin(Y),be),Ee=In(Math.cos(Pe),.43*Math.cos(Y),be)*(1-qe),Ge=In(In(ye,.55,qe),1,be)*(1-Le),Re=P==="visit"?Bt(.18,.235,ce)*(1-Bt(.28,.335,ce)):0;k(In(Ge,.94,Re),In(pe,.21,Re),Ee*(1-Re));let ft=.05*Math.sin(2*Math.PI*_e/.62-.78);if(s.position.y+=ft*(1-be)*Bt(0,.1,ie),ve.lengthSq()>1e-10&&(s.rotation.y=Math.atan2(-ve.x,-ve.z)),be){let It=H.yaw-s.rotation.y;s.rotation.y+=Math.atan2(Math.sin(It),Math.cos(It))*Bt(.845,.984,ce)}let nt=In(.05-.13*(1-ye),.86-.44*Le,be);h.rotation.set(nt,0,0),g.rotation.set(In(.05,.33-.38*Le,be),0,0),g.scale.x=1+.43*be*(1-Le);for(let It of M)It.visible=De&&ce>.902;d.rotation.set((-.65+.27*Le)*be,0,0)}let se=7,Ae=0,re=new $,he=new $,ue=new $;function Se(){let ie=lu(t,n,o,m()<.5?1:-1,u(.93,1.13));return ie?(P="visit",H={...ie,t0:L,dur:ie.length/u(4.7,5.7),dodge:0},s.visible=!0,!0):!1}function Be(ie,ce){let ve=Math.min(1,ie/H.dur),De=H.curve,_e=ve+.034*Math.sin(4*Math.PI*ve);De.getPointAt(_e,s.position),De.getPointAt(Math.max(0,_e-.018),re),De.getPointAt(Math.min(1,_e+.018),he),J.subVectors(he,re).normalize(),re.subVectors(s.position,re).normalize(),he.sub(s.position).normalize();let Pe=Ct.clamp(2.3*(re.z*he.x-re.x*he.z),-.8,.8),ye=Math.hypot(t.position.x-s.position.x,t.position.z-s.position.z),qe=(1-Bt(.9,2.3,ye))*Math.max(0,t.position.y+1.7-s.position.y);H.dodge+=(Math.min(2.6,qe)-H.dodge)*(1-Math.exp(-ce*9)),s.position.y+=H.dodge,Z(ie,ve,J,!1);let be=Pe*Bt(0,.08,ve)*(1-Bt(.88,1,ve));h.rotation.z=be,h.rotation.x+=Math.asin(Ct.clamp(J.y,-.65,.65))*.81,g.rotation.y=.27*be,g.scale.x=1+.42*Math.abs(be);let Le=(1-Bt(3,6,ye))*Bt(0,.7,ie);ue.subVectors(t.position,s.position).normalize(),d.rotation.y=.76*Le*(J.z*ue.x-J.x*ue.z),d.rotation.z=-be*.71,d.rotation.x=-.22*J.y+Le*.33*ue.y,s.scale.setScalar(Gr*Bt(0,.075,ve)*(1-Bt(.9,1,ve))),ve>=1&&(s.visible=!1,s.scale.setScalar(Gr),P="away",G=L+u(8,17),se=L+u(50,90))}function xe(ie){if(a||(L+=ie),a&&!O){s.visible=!1;return}if(P==="away"){if(!a&&z&&L>=se&&L>=Ae&&r()&&(Ae=L+3,Se())){Be(0,0);return}!a&&L>=G&&!te()&&(G=L+10);return}let ce=L-H.t0,ve=(ce+.13*Math.sin(.83*ce))%4.7,De=P==="perch"?Bt(2.33,2.4,ve)*(1-Bt(2.4,2.51,ve)):0;I.material.uniforms.uBlink.value=De;for(let _e of x)_e.scale.y=1-.85*De;if(P==="visit"){Be(ce,ie);return}if(P==="in"){if(ce<H.crouch){X(ce);return}let _e=Math.min(1,(ce-H.crouch)/H.dur),Pe=1-Math.pow(1-_e,1.6);q(H.from,H.ctrl,H.spot,Pe,V),q(H.from,H.ctrl,H.spot,Math.min(1,Pe+.02),J),J.sub(V),s.position.copy(V),Z(ce-H.crouch,_e,J,!0),_e>=1&&oe(H.spot,H.yaw,H.where);return}if(P==="perch"){if(g.scale.x=1,M.forEach(be=>{be.visible=!0}),L>=H.nextAct){let be=m();if(be<.45)H.lookTo=u(-1,1);else if(be<.62)H.tiltTo=u(-.45,.45);else if(be<.85&&!H.hop)if(H.where==="bench"){let Le=H.spot.clone().sub(z.c).dot(z.along)+u(.1,.22)*(m()<.5?-1:1),[Y,pe]=_();Le>Y&&Le<pe&&(H.hop={t0:L,from:H.spot.clone(),to:F(Le),turn:m()<.3?Math.PI*(m()<.5?1:-1)*.5:0})}else H.hop={t0:L,from:H.spot.clone(),to:H.spot.clone(),turn:Math.PI*(m()<.5?1:-1)*u(.3,1)};else H.tailK=1;H.nextAct=L+u(.35,1.4)}H.look+=(H.lookTo-H.look)*Math.min(1,ie*14),H.tilt+=(H.tiltTo-H.tilt)*Math.min(1,ie*10),H.tailK=Math.max(0,H.tailK-ie*5);let _e=0,Pe=0;if(H.hop){let be=(L-H.hop.t0)/.24;be>=1?(H.spot.copy(H.hop.to),H.yaw+=H.hop.turn,H.hop=null):(s.position.lerpVectors(H.hop.from,H.hop.to,be),_e=.05*Math.sin(be*Math.PI),Pe=.35*Math.sin(be*Math.PI),s.rotation.y=H.yaw+H.hop.turn*be)}if(H.hop||(s.position.copy(H.spot),s.rotation.y=H.yaw),s.position.y+=_e,h.position.y=.05+.003*Math.sin(L*2.2),k(Pe,.3*Pe),h.rotation.set(.42+.03*Math.sin(L*2.2),0,0),d.rotation.set(-.38+.05*Math.sin(L*1.3),H.look,H.tilt),g.rotation.set(-.05-.45*Math.sin(H.tailK*Math.PI),0,0),!H.hop){let be=ce%8.4,Le=(ft,nt)=>1-Bt(0,nt,Math.abs(be-ft)),Y=Le(1.28,.19)+.81*Le(1.69,.16),pe=Bt(1.9,2.24,be)*(1-Bt(3.23,3.61,be)),Ee=Le(5.28,.45),Ge=pe*(1-Bt(3,14,t.position.distanceTo(H.spot)));ue.subVectors(t.position,s.position).normalize();let Re=Math.atan2(-ue.x,-ue.z)-H.yaw;h.rotation.x-=.91*Y,h.position.y-=.01*Y,d.rotation.x-=.36*Y,d.rotation.y=In(d.rotation.y,Ct.clamp(Math.atan2(Math.sin(Re),Math.cos(Re)),-1,1),Ge),d.rotation.z+=.32*pe,g.rotation.x-=.31*Y,h.rotation.z=.095*Ee*Math.sin(be*41),Ee&&k(Ee*(.27+.095*Math.sin(be*38)),.44)}let ye=t.position.distanceTo(H.spot)<(H.where==="roof"?9:3.2),qe=H.where==="roof"&&ce>14&&L>se&&r()&&Y0(t,n);!a&&!H.hop&&(ce>H.dur||ye||qe)&&(H.where==="bench"&&R.length?ae():ee());return}if(P==="out"){if(ce<H.crouch){X(ce);return}let _e=Math.min(1,(ce-H.crouch)/H.dur),Pe=Math.pow(_e,1.3);q(H.from,H.ctrl,H.to,Pe,V),q(H.from,H.ctrl,H.to,Math.min(1,Pe+.02),J),J.sub(V),s.position.copy(V),Z(ce-H.crouch,_e,J,!1),s.scale.setScalar(Gr*Math.min(1,(1-_e)*6)),_e>=1&&(P="away",s.visible=!1,s.scale.setScalar(Gr),G=L+u(45,110),Ae=L+5)}}function Te(ie="perch",ce=0){if(O=!0,s.visible=!0,s.scale.setScalar(Gr),ie==="visit")return Se()?(H.t0=L-ce*H.dur,xe(0),!0):(s.visible=!1,P="away",!1);z&&(ie==="in"?(te(),H.t0=L-ce*H.dur):ie==="roof"&&R.length?(oe(R[Math.floor(R.length/2)],T,"roof"),H.dur=1e9):ie==="toroof"?(oe(F(0),W()-.5,"bench"),ae(),H.t0=L-ce*(H.dur+H.crouch)):(oe(F(0),W()-.5,"bench"),H.dur=1e9),xe(0))}function Me(ie){L+=ie,xe(0)}return{update:xe,show:Te,step:Me,setPerch:D,setRoof:Q,root:s,get state(){return P},get where(){return P==="away"?void 0:H.where||H.kind},get roofSpots(){return R}}}var uu=`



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
`;function Zi(e,t){let[n,o]=t.transition,r=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*r*r*(3-2*r))}function l3(e,t,n){let o=n.originalGround,r=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),a=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),l=Math.min(o.N-2,Math.floor(r)),f=Math.min(o.N-2,Math.floor(a)),m=r-l,u=a-f,A=o.h[f*o.N+l],c=o.h[f*o.N+l+1],s=o.h[(f+1)*o.N+l],h=o.h[(f+1)*o.N+l+1];return(A+(c-A)*m)*(1-u)+(s+(h-s)*m)*u}function du(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[a,l]of Object.entries(n.offsets)){let f=e.getObjectByName(a);if(!f)throw Error("Missing grounded landmark: "+a);let m=new t.Vector3(0,l,0);if(f.parent){let u=f.parent.matrixWorld.clone().invert();m.applyMatrix3(new t.Matrix3().setFromMatrix4(u))}f.position.add(m)}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let r=new t.Vector3;o.traverse(a=>{if(!a.isMesh)return;let l=a.material.name==="WEB_island_mat",f=a.matrixWorld.clone().invert(),m=a.geometry.attributes.position;for(let u=0;u<m.count;u++){if(r.fromBufferAttribute(m,u).applyMatrix4(a.matrixWorld),l)r.y=Zi(r.y,n);else{let A=l3(r.x,r.z,n);r.y+=Zi(A,n)-A}r.applyMatrix4(f),m.setXYZ(u,r.x,r.y,r.z)}m.needsUpdate=!0,l&&a.geometry.computeVertexNormals(),a.geometry.computeBoundingBox(),a.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function hu(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let n=366,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function r(f,m,u,A,c,s){t.beginPath(),t.moveTo(f,m),t.lineTo(u,A),t.lineWidth=c,t.strokeStyle=s,t.stroke()}function a(f,m,u,A,c){let s=Math.hypot(u-f,A-m),h=(o()-.5)*c*.79;t.save(),t.translate(f,m),t.rotate(Math.atan2(A-m,u-f));let d=v=>h*4*v*(1-v),g=47+o()*24;for(let v of[-1,1]){let I=v<0?1.21:.85,E=c*(.84+.26*o()),x=p=>E*Math.pow(Math.sin(Math.PI*p),.69)*(1.19-.46*p);t.beginPath(),t.moveTo(0,0);for(let p=1;p<=20;p++){let i=p/20;t.lineTo(i*s,d(i)+v*x(i)*(p%2?.91+o()*.075:1))}t.quadraticCurveTo(s*.5,h*2,-1,0);let b=t.createLinearGradient(0,0,s,0),w=(p,i,y)=>"rgb("+g*I*p+","+g*I*i+","+g*I*y+")";b.addColorStop(0,w(1.34,1.96,1.05)),b.addColorStop(.56,w(1.9,2.36,1.09)),b.addColorStop(1,w(2.55,2.78,1.23)),t.fillStyle=b,t.fill(),t.save(),t.clip();for(let p=0;p<17;p++){let i=o()*.8,y=v*c*o()*.8;r(i*s,d(i)+y,(i+.25)*s,d(i+.25)+y+v*c*.4,.8+o()*5,p%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let p=1;p<5;p++){let i=p*.15;t.beginPath(),t.moveTo(i*s,d(i)),t.quadraticCurveTo((i+.073)*s,d(i)+v*x(i)*.65,(i+.26)*s,d(i+.26)+v*x(i+.26)),t.lineWidth=.93,t.strokeStyle=v>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(s*.5,h*2,s*.88,d(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let f=0;f<16;f++){t.save(),t.translate(f%4*192,Math.floor(f/4)*192);let m=(o()-.5)*29,u=f%3===0?2:3,A=c=>96+m*Math.sin((186-c)*.018);for(let c=186;c>83;c-=4)r(A(c),c,A(c-4),c-4,2.9,"#826533");for(let c=0;c<u;c++)for(let s of[-1,1]){let h=163-65*c/(u-1)-o()*16;a(A(h),h,96+s*(70+o()*14-10*c),h-18-o()*30-10*c,15+o()*8)}a(A(87),87,67+o()*58,7+o()*9,18+o()*8),t.restore()}let l=new Bi(e);return l.anisotropy=2,l.flipY=!1,l.colorSpace=fo,l.userData.bled=!0,l}var vo=512,f3={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},A3=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],mu=e=>e-vo*Math.round(e/vo);function u3(e,t){let{ground:n,tones:o,knots:r,cracks:a,worn:l=0,bare:f}=f3[t],m=756,u=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296,A=(h,d)=>h+(d-h)*u(),c=(h,d)=>{let g=d;for(let[v,I,E]of r){let x=mu(h-v)/(E*3.4),b=mu(d-I);g+=Math.sign(b||1)*E*1.05*Math.exp(-x*x)*Math.exp(-Math.abs(b)/(E*1.7))}return g},s=(h,d,g)=>{for(let v of[-vo,0,vo])for(let I of[-vo,0,vo])if(!(h.every(([E,x])=>E+v<-20||x+I<-20)||h.every(([E])=>E+v>vo+20)||h.every(([,E])=>E+I>vo+20))){e.beginPath(),h.forEach(([E,x],b)=>e.lineTo(E+v,x+I-d(b)/2));for(let E=h.length-1;E>=0;E--)e.lineTo(h[E][0]+v,h[E][1]+I+d(E)/2*g);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,vo,vo);for(let[h,d,g,v,I,E]of A3)for(let x=0;x<h;x++){let b=u()*vo,w=u()*vo,p=A(d,g),i=A(v,I),y=(u()-.5)*5,B=9;e.fillStyle=`rgba(${o[Math.floor(u()*o.length)]},${(E*A(.55,1)).toFixed(2)})`,s(Array.from({length:B+1},(C,S)=>{let M=b+(S/B-.5)*p;return[M,c(M,w+y*(S/B-.5))]}),C=>i*Math.sin(Math.PI*(.06+.88*C/B))**.6,1)}for(let h=0;h<l;h++){let d=u()*vo,g=u()*vo,v=A(40,120),I=A(3,14);for(let E=0;E<26;E++){let x=u()+u()-1,b=u()+u()-1,w=A(10,62)*(1-.5*Math.abs(b)),p=A(.5,1.7),i=d+x*v,y=g+b*I;e.fillStyle=`rgba(${f[Math.floor(u()*f.length)]},${A(.35,.8).toFixed(2)})`,s(Array.from({length:6},(B,C)=>[i+(C/5-.5)*w,y+(u()-.5)*.7]),B=>p*Math.sin(Math.PI*(.08+.84*B/5)),1)}}for(let[h,d,g]of r)for(let v=5;v>0;v--)e.fillStyle=v>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(h+v*.4,d,g*v*.22,g*v*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[h,d,g]of a){let v=0,I=26,E=Array.from({length:I+1},(b,w)=>{let p=h+(w/I-.5)*g;return u()<.34&&(v+=(u()-.5)*3.4),[p,c(p,d+v+(w/I-.5)*9)]}),x=E.map((b,w)=>Math.max(.35,Math.sin(Math.PI*w/I)*A(.8,2.5)));s(E,b=>x[b],1)}}var j0={};function pu(e){if(j0[e])return j0[e];let t=document.createElement("canvas");t.width=t.height=vo,u3(t.getContext("2d"),e);let n=j0[e]=new Bi(t);return n.name="painted "+e,n.wrapS=n.wrapT=hs,n.colorSpace=fo,n}var gu=`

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
`;var J0={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},X0=new Map,Ms=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in J0);function vu(e,t){let n=e.attributes[t],o=e.userData.treeRows;if(n)return n;if(!o||!(t in J0))return null;let r=J0[t],{rows:a,ids:l}=o,f=(m,u)=>a[l.getX(m)*20+r+u];return{count:l.count,getX:m=>f(m,0),getY:m=>f(m,1),getZ:m=>f(m,2)}}function xu(e,t,n){if(X0.get(t)?.rows!==n){let r=Math.ceil(n.length/4/1024),a=new Float32Array(1024*r*4);a.set(n);let l=new Go(a,1024,r,ko,Dr);l.magFilter=l.minFilter=_n,l.needsUpdate=!0,X0.set(t,{rows:n,uniforms:{uTreeTab:{value:l},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:n,ids:e.attributes._tree_id}}var $0=e=>e.userData.treeRows?X0.get(e.userData.treeTable).uniforms:null;var On=[29.507,1.114,-3.097],yu=6.75,Z0=[.96,.94,.87],el=e=>{let t=Math.min(1,Math.max(0,(e-5.2)/1.6));return 1-.62*t*t*(3-2*t)},d3=[["position",Uint16Array,4,8],["normal",Int8Array,4,4]];function wu(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=([c,s])=>new Uint8Array(t,4+n+c,s),a={count:o.count,levels:[]};d3.forEach(([c,s,,h],d)=>{let g=new Uint8Array(o.count*h);e.decodeVertexBuffer(g,o.count,h,r(o.streams[d])),a[c]=new s(g.buffer)});for(let c of o.levels){let s=new Uint8Array(c[2]*2);e.decodeIndexBuffer(s,c[2],2,r(c)),a.levels.push({index:new Uint16Array(s.buffer),error:c[3]})}let[l,f]=o.box,m=a.position,u=new Float32Array(o.count*3),A=new Float32Array(o.count);for(let c=0;c<o.count;c++){for(let s=0;s<3;s++)u[c*3+s]=l[s]+m[c*4+s]/65535*f[s];A[c]=m[c*4+3]/65535}return{...a,position:u,sky:A}}function Eu(e,t,n){let o=new et,r=new Float32Array(t.count*2),a=new Uint8Array(t.count*4);for(let A=0;A<t.count;A++){let[c,s,h]=[t.position[A*3],t.position[A*3+1],t.position[A*3+2]],d=.095*(s-1.1)+.85*Math.max(0,s-5);r[A*2]=.62*(c-d)-.74*(h-.12*Math.max(0,s-5)),r[A*2+1]=.16*s;for(let g=0;g<3;g++)a[A*4+g]=Math.min(255,Math.round(Z0[g]*el(s)*(.42+.62*t.sky[A])*255));a[A*4+3]=255}o.setAttribute("position",new we(t.position,3)),o.setAttribute("normal",new we(t.normal,4,!0)),o.setAttribute("uv",new we(r,2)),o.setAttribute("color",new we(a,4,!0)),o.setAttribute("_tree_id",new we(new Float32Array(t.count),1));let[l,f,m]=t.levels.map(A=>new we(A.index,1));o.setIndex(n?f:l),o.computeBoundingSphere(),o.boundingSphere.radius+=1;let u=new Ce(o,e.material);return u.name="The foot of the tree",u.customDepthMaterial=e.customDepthMaterial,u.castShadow=u.receiveShadow=!0,Object.assign(u.userData,{treeBark:!0,keepPainted:!0,lod:{near:n?f:l,far:m,on:"near"},castIndex:n?m:f}),u}var{sin:Qs,cos:oc,min:rc,max:nc,abs:rl,hypot:al,PI:bu,exp:h3,log:y4,floor:ec,round:Cu}=Math,sl=(e,t=0,n=1)=>rc(n,nc(t,e)),_a=(e,t,n)=>e+(t-e)*n,tl=1/2048,ol=[8,12],Bu=[.4,.6],m3=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Rs=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],nl=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Un=e=>{let t=al(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function Su(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=new Uint8Array(o.points*8),a=new Uint8Array(o.chains*8);e.decodeVertexBuffer(r,o.points,8,new Uint8Array(t,4+n,o.a)),e.decodeVertexBuffer(a,o.chains,8,new Uint8Array(t,4+n+o.a,o.b));let l=new Int16Array(r.buffer),f=new Uint16Array(a.buffer),m=[],u=0;for(let A=0;A<o.chains;A++){let c=[];for(let s=0;s<f[A*4];s++,u++)c.push([l[u*4]*tl+On[0]+1.5,l[u*4+1]*tl+On[1]+9,l[u*4+2]*tl+On[2],.001*h3(l[u*4+3]/4096)]);m.push({P:c,row:f[A*4+1],leafy:f[A*4+2]===1,lobe:f[A*4+3]})}return{lobes:o.lobes,rows:o.rows,chains:m}}var tc=Un([.84,.242,.485]);function p3(e,t,n,o){let r=m3(n*7919+17),a=e.P,l=a.length,f=a[l-1],m=ol[0]+ec(r()*(ol[1]-ol[0]+1)),u=Un([(f[0]-t[0])/t[3]**2,(f[1]-t[1])/t[4]**2,(f[2]-t[2])/t[5]**2]),A=r()*6.28;for(let c=0;c<m;c++){let s=c===m-1,h=s?1:_a(.3,1,(c+.3+.5*r())/m),d=rc(h*(l-1),l-1.001),g=ec(d),v=a[g],I=a[g+1],E=[0,1,2].map(M=>_a(v[M],I[M],d-g)),x=Un([I[0]-v[0],I[1]-v[1],I[2]-v[2]]),b=Un(Rs(x,rl(x[1])<.9?[0,1,0]:[1,0,0])),w=Rs(b,x),p=A+c*2.39996,i=s?.15:_a(1.15,.7,h),y=Un([0,1,2].map(M=>x[M]*.9+(b[M]*oc(p)+w[M]*Qs(p))*i+u[M]*.55+(M===1?-.22:0)+(r()-.5)*.25)),B=[0,1,2].map(M=>u[M]*.62+tc[M]*.3+(M===1?.62:0)+(r()-.5)*.85),C=nl(B,y),S=Un(B.map((M,k)=>M-y[k]*C));o({at:E,axis:y,normal:S,long:_a(Bu[0],Bu[1],r())*(s?1.08:1),cell:ec(r()*16),seed:r(),bend:_a(.1,.42,r()),fold:_a(.1,.34,r()),out:u})}}var g3=.58,Iu=Un([tc[0],tc[1]+.75,tc[2]]),v3=(e,t)=>{let n=9;for(let o of t)n=rc(n,al((e[0]-o[0])/o[3],(e[1]-o[1])/o[4],(e[2]-o[2])/o[5]));return sl((.9-n)/.34)},x3=(e,t,n)=>{let o=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],r=n?[0,1,2].map(a=>(e[a]-n[a])/g3):[0,0,0];return sl(nl(o,Iu)*.52+nl(r,Iu)*.86,-1,1)},y3=[[0,14,13],[2,1,12],[4,3,11],[6,5,10],[7,8,9]],w3=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0];function E3({chains:e,lobes:t,rows:n},o=1){let r=[];e.forEach((h,d)=>{h.leafy&&p3(h,t[h.lobe],d,g=>{g.seed<=o&&r.push({...g,row:h.row,lobe:t[h.lobe]})})});let a=new Map;for(let h of r){let d=a.get(h.row)||[0,0,0,0];for(let g=0;g<3;g++)d[g]+=h.at[g];d[3]++,a.set(h.row,d)}for(let h of a.values())for(let d=0;d<3;d++)h[d]/=h[3];let l=r.length,f=new Float32Array(l*45),m=new Int8Array(l*60),u=new Uint16Array(l*30),A=new Uint16Array(l*15),c=new Uint32Array(l*48),s=new Float32Array((n.length+l)*20);return n.forEach((h,d)=>s.set(h,d*20)),r.forEach((h,d)=>{let{at:g,axis:v,normal:I,long:E,cell:x,bend:b,fold:w}=h,p=Rs(v,I),i=n.length+d,y=i*20;s.set(n[h.row],y),s.set(g,y+12),s.set(v,y+15),s[y+18]=h.seed,s[y+19]=nc(-1,x3(g,h.lobe,a.get(h.row))-.95*v3(g,t));let B=E*.46,C=x%4/4,S=ec(x/4)/4;for(let M=0;M<5;M++){let k=M/4,z=b*k,R=oc(z),T=Qs(z),D=B*(1-.12*k);for(let Q=0;Q<3;Q++){let N=d*15+y3[M][Q],F=Q-1,_=rl(F)*w;for(let L=0;L<3;L++)f[N*3+L]=g[L]+E*k*(v[L]*R-I[L]*T*.55)+p[L]*F*D*oc(w)+I[L]*_*D*.8,m[N*4+L]=Cu(sl((I[L]*R+v[L]*T)*.92-p[L]*F*w,-1,1)*127);u[N*2]=(C+.004+.121*Q)*65535,u[N*2+1]=(S+.246-.242*k)*65535,A[N]=i}}for(let M=0;M<48;M++)c[d*48+M]=d*15+w3[M]}),{n:l,position:f,normal:m,uv:u,id:A,index:c,table:s}}function b3({chains:e},t=!1){let n=[],o=[],r=[],a=[],l=[],f=[],m=[],u=[],A=0;for(let c of e){let s=c.P[0][3],h=t?s>.1?9:s>.045?6:s>.016?4:3:s>.1?14:s>.045?9:s>.016?6:3,d=t&&c.leafy?[c.P[0],c.P.at(-1)]:c.P,g=d.length,v=null,I=0;for(let E=0;E<g;E++){let x=d[nc(0,E-1)],b=d[rc(g-1,E+1)],w=Un([b[0]-x[0],b[1]-x[1],b[2]-x[2]]);v||(v=rl(w[1])<.9?[0,1,0]:[1,0,0]);let p=Un(Rs(w,v)),i=Rs(p,w);v=i,E&&(I+=al(d[E][0]-d[E-1][0],d[E][1]-d[E-1][1],d[E][2]-d[E-1][2]));for(let y=0;y<=h;y++){let B=y/h*2*bu,C=oc(B),S=Qs(B),M=d[E][3]*(s>.045?1+.07*Qs(3*B+I*1.7)+.05*Qs(5*B-I*2.3):1);for(let k=0;k<3;k++){let z=p[k]*C+i[k]*S;n.push(d[E][k]+z*M),o.push(Cu(z*127))}o.push(0),r.push(y/h*2*bu*nc(.05,s)*.97,I*.16),a.push(c.row),l.push(d[E][3]),f.push(36+C*s,9.6+I*1.05+c.row*1.3,S*s)}if(E)for(let y=0;y<h;y++){let B=A+(E-1)*(h+1)+y,C=B+h+1,S=[B,B+1,C,C,B+1,C+1];m.push(...S),s>.02&&u.push(...S)}}A+=g*(h+1)}return{position:Float32Array.from(n),normal:Int8Array.from(o),uv:Float32Array.from(r),id:Uint16Array.from(a),girth:Float32Array.from(l),grain:Float32Array.from(f),near:Uint32Array.from(m),far:Uint32Array.from(u)}}function Mu(e,{keep:t,phone:n}){let o=E3(e,t),r=b3(e,n),a=new et,l=new et,f=(m,u,A,c,s=!1)=>m.setAttribute(u,new we(A,c,s));f(a,"position",r.position,3),f(a,"normal",r.normal,4,!0),f(a,"uv",r.uv,2),f(a,"_tree_id",r.id,1),f(a,"_girth",r.girth,1),f(a,"color",Uint8Array.from({length:r.girth.length*4},(m,u)=>u%4===3?255:Z0[u%4]*255*el(r.position[(u>>2)*3+1])),4,!0),f(a,"_grain",r.grain,3),a.setIndex(new we(r.near,1)),f(l,"position",o.position,3),f(l,"normal",o.normal,4,!0),f(l,"uv",o.uv,2,!0),f(l,"_tree_id",o.id,1),l.setIndex(new we(o.index,1));for(let m of[a,l])xu(m,"crown",o.table),m.computeBoundingBox(),m.computeBoundingSphere();return{wood:a,leaf:l,far:new we(r.far,1),box:new ct(new $(...On)).union(a.boundingBox).union(l.boundingBox),sprays:o.n}}var B3=`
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
`,qo={f:-1.21,r:-.865,halfF:.568,halfR:.824};function Qu(e,t,n,o){let r=xs({lod:!0}),{sin:a,cos:l,hypot:f}=Math,m=(F,_)=>t(e.x+F,e.z+_),u=[-1.435,-.37],A=[-.94,-.3],c=(F,_)=>m(F,_)+.024+.004*a(25*F+10*_)+.005*a(16*_-9*F)+.003*l(39*_+F);function s(F,_){let L=qo.f+qo.halfF*(2*_-1)+.03*(2*F-1)+.014*a(F*13+_*4),P=qo.r+qo.halfR*(2*F-1)-.03*(2*_-1)+.012*a(17*_+F*3);return ge(L,c(L,P),P)}let h=[];r.grid(24,36,(F,_)=>{let L=s(F,_),P=L.x,H=L.z,G=(V,J,q)=>Math.max(0,Math.min(1,(q-f(P-V,H-J))/(.39*q))),O=.48*G(...u,.29)+.54*G(...A,.117)+.47*G(n.kit.f,n.kit.r-.095,.37)+.6*G(-1.405,-.89,.187);r.point(L,16048049,(1-O)*(.91+.07*a(24*P+H*12)+.04*a(22*H-5*P))),h.push(F,_)});for(let F of[0,1])for(let _=0;_<49;_++){let L=s((_+.5)/49,F),P=(2*F-1)*(.043+.013*a(_*17));r.grid(2,1,(H,G)=>{let O=L.x+G*P,V=L.z+(H-.5)*.017+.01*a(_)*G;r.point(ge(O,c(O,V)-.012*G,V),_%3?14796439:12878945,1-.23*G)})}function d(F,_){let L=-.103+.62*F+.017*a(_*5.2+F*3),P=(_-.5)*4.14+.053*l(F*12),H=Math.max(0,Math.abs(P)-1.57),G=.008*a(25*F+_*4)+.004*l(53*F-_*9),O=.253+.117*L*L+G,V=.272+.148*L*L+G,J=a(Math.max(-1.57,Math.min(1.57,P)))*(O+.034*H),q=n.log.axisY+V*l(P)+L*Math.tan(n.log.pitch);return ge(J,q,L)}let g=[],v=r.grid(36,32,(F,_,L,P)=>{let H=Math.min(P,36-P),G=Math.min(L,32-L),O=H===2||G===2?16771253:H===4?14722638:G<2||H<2?3761253:5344144;r.point(d(F,_),O,.81+.18*l((_-.5)*4.14)+.096*a(F*25+4*_)+.048*l(F*76))});for(let F=0;F<=36;F++)for(let _=0;_<=32;_++)g[v+F*33+_]=[_/32-3,F/36];for(let F of[0,1])for(let _=0;_<30;_++){let L=d((_+.5)/30,F);r.grid(2,1,(P,H)=>{r.point(L.clone().add(ge(.008*H*l(_),-H*(.041+.01*a(_*5)),.012*(P-.5)+.008*a(_)*H)),_%3?15125917:8432293,.88-.2*H)})}let[I,E]=u,x=c(I,E),b=(m(I+.18,E)-m(I-.18,E))/.36,w=(m(I,E+.18)-m(I,E-.18))/.36;function p(F,_,L){let P=_*l(F),H=_*1.065*a(F);return ge(I+P,x+L+P*b+H*w,E+H)}r.grid(16,40,(F,_,L,P)=>{let H=Tt*F,G=.233*_*(1+.029*a(3*H)+.016*l(5*H)),O=.016+_*_*(.023+.019*a(2*H+.6)+.017*a(H*3));r.point(p(H,G,O),P===16?13080658:15779444,(P%2?.84:1)*(.88+.08*a(11*H)+.13*_)),g[r.mark().vertex-1]=[.233*_-9,1.2*F]});let i=[[.119,.019],[.12,.032],[.116,.064],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],y=0;r.grid(i.length-1,36,(F,_,L,P)=>{let[H,G]=i[P],O=-Tt*F;!L&&P&&(y+=f(H-i[P-1][0],G-i[P-1][1]));let V=r.point(p(O,H*(1+.027*a(3*O)),G+.003*l(2*O)),P===1||P===2?9913399:15251816,.89+.085*a(O*19)+.08*l(O*5)+.1*_);P>2&&(g[V]=[y-8.7,1.2*F])});for(let F of[-1,1])r.grid(7,2,(_,L)=>{let P=2.53+F*L*.42;r.point(p(P,.115+.021*(_-.5)+.062*L,.061-.017*L+.009*a(5*L)),11227201,.9+.17*a(L*4))});let[B,C]=A,S=c(B,C)-.003,M=[[.046,0],[.054,.009],[.06,.108],[.062,.111],[.061,.116],[.056,.116],[.055,.094],[.052,.091],[0,.091]];r.grid(M.length-1,24,(F,_,L,P)=>{let[H,G]=M[P],O=-Tt*F;r.point(ge(B+H*l(O),S+G,C+H*a(O)),P>=7?9783584:P>=3&&P<=5?3431268:16773072,P<7?.94+.13*l(O)+.06*a(O):.72+.3*l(O))}),r.grid(12,7,(F,_)=>{let L=_*3.6-.24,P=F*Tt,H=.037+.009*l(P);r.point(ge(B+.009*a(P),S+.057+H*l(L),C+.054+H*a(L)),16771013,.86+.16*l(P))}),I3(r,n),C3(r,n.kit,c,g);let k=-1.405,z=-.89;S3(r,k,c(k,z)-.003,z);let R=r.finish("Tea on the fishing bank");R.position.set(e.x,0,e.z),R.castShadow=!0;let T=new Float32Array(R.geometry.attributes.position.count*2).fill(-1);T.set(h),g.forEach((F,_)=>T.set(F,2*_)),R.geometry.setAttribute("blanket",new we(T,2));let D=R.material;o(D);let Q=D.onBeforeCompile,N=D.customProgramCacheKey.bind(D);return D.onBeforeCompile=(F,_)=>{Q.call(D,F,_),F.uniforms.uTimber=Wo(),F.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket;
`+F.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket;`),F.fragmentShader=`varying vec2 vBlanket;
`+Oo+B3+F.fragmentShader.replace("#include <color_fragment>",`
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
      }`)},D.customProgramCacheKey=()=>N()+"-blanket",R}function I3(e,{net:t,log:n}){let{sin:o,cos:r}=Math,a=ge(r(t.up),o(t.up),0),l=ge(0,o(n.pitch),r(n.pitch));l.addScaledVector(a,-l.dot(a)).normalize();let f=a.clone().cross(l),m=ge(t.butt.f,t.butt.y,t.butt.r),u=s=>m.clone().addScaledVector(a,s);e.tube(m,u(t.handle+.045),.017,.012,9791547),e.tube(m,u(.23),.021,.02,6636586);for(let s of[.01,.215,.87,.925,.952])e.tube(u(s),u(s+.012),.022,.022,14265703);let A=t.hoop*.5,c=u(t.handle+A);e.grid(48,8,(s,h,d,g)=>{let v=Tt*h,I=Tt*s,E=A+.014*r(I),x=c.clone().addScaledVector(a,E*r(v)).addScaledVector(l,E*o(v)).addScaledVector(f,.014*o(I));e.point(x,g%4===0?15057795:10843200,.87+.21*o(I)+.08*r(3*I))});for(let s of[-1,1])for(let h=0;h<14;h++){let d=(h-6.5)/7,g=Math.sqrt(1-d*d);e.grid(16,1,(v,I)=>{let E=(2*I-1)*g,x=d+(v-.5)*.014,b=.218*(1-E*E-d*d),w=c.clone().addScaledVector(a,A*.7071*(E+x)).addScaledVector(l,A*.7071*(E-x)*s);w.y-=b,e.point(w,s===1?12098153:8874570,.94-.9*b)})}}function C3(e,t,n,o){let{sin:r,cos:a}=Math,l=t.yaw+.27,f=t.f+.012,m=t.r-.095,u=n(f,m),A=(v,I,E)=>{let x=v*a(l)-E*r(l),b=v*r(l)+E*a(l);return ge(f+x,u+I+x*Math.tan(t.tiltF)+b*Math.tan(t.tiltR),m+b)},c=0;function s(v,I,E,x,b,w,p,i=0){let y=[],B=[x,b,w],C=B.indexOf(Math.max(x,b,w)),S=p!==h&&++c;for(let M of[-.5,.5])for(let k of[-.5,.5])for(let z of[-.5,.5])y.push(A(v+M*x*a(i)-k*b*r(i),I+k*b*a(i)+M*x*r(i),E+z*w));for(let[M,k,z,R,T]of[[0,1,2,3,.82],[4,6,5,7,1],[0,2,4,6,.86],[1,5,3,7,1.05],[2,3,6,7,1.19],[0,4,1,5,.64]])e.face(...[M,k,z,R].map(D=>{let Q=e.point(y[D],p,T),N=[D&4?.5:-.5,D&2?.5:-.5,D&1?.5:-.5].map((F,_)=>F*B[_]);return S&&(o[Q]=[N[C]-20-c*.37%5,N[0]+N[1]+N[2]-N[C]+c*.119]),Q}))}let h=13542229,d=9852985,g=14064221;s(0,.078,0,.302,.16,.51,7357482),s(0,.164,0,.296,.013,.494,5321250);for(let v of[-1,1]){for(let I=0;I<3;I++)s(.15*v,.038+I*.07,0,.022,.068,.52,[9918519,11627583,11100219][I]);s(.15*v,.217,0,.025,.012,.524,g),s(0,.114,.255*v,.3,.212,.023,d),s(0,.217,.255*v,.3,.014,.025,g),s(.191,.362,v*.249,.041,.298,.028,g,-.23),s(-.163,.105,v*.218,.008,.193,.027,5850170);for(let I of[.038,.165])e.tube(A(-.166,I,v*.218),A(-.172,I,v*.218),.006,.006,h,6);s(.145,.22,.175*v,.038,.025,.056,h)}s(.202,.362,0,.024,.3,.518,d,-.23),s(.221,.508,0,.052,.02,.52,g,-.23),s(-.17,.169,0,.018,.061,.052,h),s(-.182,.173,0,.012,.023,.031,7755321),s(-.012,.2,.018,.276,.058,.013,g);for(let[v,I,E]of[[-.05,-.15,6585974],[.064,-.077,11765842]])for(let[x,b,w,p]of[[.171,.012,.059,g],[.183,.068,.048,E],[.251,.01,.059,g],[.261,.002,.013,5714463]])e.tube(A(v,x,I),A(v,x+b,I),w,w,p,12);for(let v=0;v<3;v++){let I=v*.075-.075;e.tube(A(I,.199,.056),A(I,.199,.216),.006,.006,g,5),e.tube(A(I,.199,.081),A(I,.199,.135),.009,.031,16178867),e.tube(A(I,.199,.135),A(I,.199,.173),.031,.008,v===1?14719551:12273200)}}function S3(e,t,n,o){let{sin:r,cos:a}=Math,l=15785138,f=3693920,m=7619623,u=[[.09,0,f],[.117,.01,f],[.132,.036,l],[.139,.107,l],[.125,.172,l],[.096,.197,l],[.102,.201,f],[.101,.21,f],[.09,.216,l],[.062,.23,l],[0,.235,l]];e.grid(u.length-1,28,(A,c,s,h)=>{let[d,g,v]=u[h],I=-A*Tt;e.point(ge(t+d*a(I),n+g,o+d*r(I)),v,.91+.16*a(I)+.07*r(2*I))}),e.tube(ge(t,n+.228,o),ge(t,n+.256,o),.015,.019,m),e.blob(t,n+.261,o,.035,.015,.035,m),e.grid(12,12,(A,c)=>{let s=A*Tt,h=.052-.032*c+.006*c**12;e.point(ge(t-.091-.144*c+.69*h*r(s),n+.073+.13*c-.021*r(Tt*c)+.73*h*r(s),o+h*a(s)),c>.95?f:l,.92+.14*r(s))}),e.tube(ge(t-.235,n+.203,o),ge(t-.237,n+.205,o),.019,.019,3944484),e.grid(28,8,(A,c)=>{let s=Math.PI*c,h=Tt*A,d=c>.33&&c<.67,g=d?.017:.006;e.point(ge(t+a(h)*g,n+.15+(.209+g*r(h))*r(s),o+(.132+g*r(h))*a(s)),d?m:f,.91+.22*r(h))})}var Ao={log:{len:1.44,r:.24,axisUp:.27,sink:.05},creel:{w:.5,d:.47},kit:{w:.62,d:.8},net:{hoop:.52,handle:.95,handleR:.014,rests:.62},rod:{len:2.6,butt:.12,rest:.62,hang:.32}},tn={creel:{f:-.05,r:-(Ao.log.len/2+.4),yaw:.5},kit:{f:-1.05,r:-1.05,yaw:-.55}},il=(e,t,n)=>Math.max(t,Math.min(n,e));function Ru(e,t,n,o,r,a,l=.09){let f=Math.cos(o),m=Math.sin(o),u=[];for(let[g,v]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let I=g*a/2,E=v*r/2;u.push({lf:I,lr:E,g:e(t+I*f-E*m,n+I*m+E*f)})}let A=(u[1].g+u[2].g-(u[0].g+u[3].g))/(2*a),c=(u[2].g+u[3].g-(u[0].g+u[1].g))/(2*r),s=il(Math.atan(A),-l,l),h=il(Math.atan(c),-l,l),d=-1/0;for(let g of u)d=Math.max(d,g.g-(g.lf*Math.tan(s)+g.lr*Math.tan(h)));return{f:t,r:n,y:d,yaw:o,tiltF:s,tiltR:h}}function ku(e,t=.02){let n=Ao.log,o={},r=(c,s)=>{let h=-1/0;for(let d=0;d<=8;d++){let g=c+(s-c)*d/8;h=Math.max(h,e(0,g))}return h},a=r(-n.len/2,0),l=r(0,n.len/2),f=a+n.axisUp-n.sink,m=l+n.axisUp-n.sink,u=Math.atan2(m-f,n.len/2),A=(f+m)/2;o.log={f:0,r:0,y:A-n.axisUp,pitch:u,axisY:A},o.seat={f:0,r:0,y:A+n.r},o.creel=Ru(e,tn.creel.f,tn.creel.r,tn.creel.yaw,Ao.creel.w,Ao.creel.d),o.kit=Ru(e,tn.kit.f,tn.kit.r,tn.kit.yaw,Ao.kit.w,Ao.kit.d);{let c=Ao.net,s=-(n.len/2-c.hoop/2+.13),h=n.r+c.handleR,d=c.rests,g=Math.hypot(d,h),v=d,I=e(-v,s),E=A-I;for(let p=0;p<6;p++)v=Math.sqrt(Math.max(.01,g*g-E*E)),I=e(-v,s),E=A-I;let x=Math.atan2(E,v),b=Math.asin(il(h/g,-1,1)),w=x+b;o.net={butt:{f:-v,r:s,y:I},up:w,toward:1,hoop:c.hoop,handle:c.handle,reach:d,contact:{f:-v+d*Math.cos(w),y:I+d*Math.sin(w)}}}{let c=Ao.rod,s=.62,h={f:.35,r:s},d={f:1.4,r:s+.28},g=e(h.f,h.r),v=e(d.f,d.r),I={f:h.f-.05,r:h.r-.01,y:g+c.butt},E={f:d.f,r:d.r,y:v+c.rest},x=Math.hypot(E.f-I.f,E.r-I.r),b=E.y-I.y,w=Math.atan2(b,x),p=Math.atan2(E.r-I.r,E.f-I.f),i=Math.hypot(x,b)/c.len,y=C=>{let S=C*c.len,M=Math.max(0,C-i),k=.06*M*M/(1-i)**2;return{f:I.f+Math.cos(w)*Math.cos(p)*S,r:I.r+Math.cos(w)*Math.sin(p)*S,y:I.y+Math.sin(w)*S-k}};o.rod={butt:I,pitch:w,az:p,atRest:i,len:c.len,at:y,tip:y(1)},o.rests=[h,d].map((C,S)=>{let M=Math.hypot(C.f-I.f,C.r-I.r)/Math.cos(w)/c.len,k=y(M),z=S?v:g;return{f:k.f,r:k.r,g:z,u:M,h:k.y-z-(S?.0105:.0155)}});let B=o.rod.tip;o.float={f:B.f,r:B.r,y:B.y-c.hang},o.line={pts:[B,{f:B.f,r:B.r,y:o.float.y+.14}]}}return o}var{sin:yt,cos:so,PI:Io,min:Ts,max:Or,abs:Ds}=Math,Vo=Io*2,Cn=(e,t,n)=>new $(e,t,n),ks=(e,t,n)=>e+(t-e)*n,Wr=(e,t,n)=>{let o=Ts(1,Or(0,(n-e)/(t-e)));return o*o*(3-2*o)},Tu=0,Du=1,ac=3,cl=4,M3=5,zu=6,ll=7,yr=Ao.log.len/2,Q3=Ao.log.r,R3=e=>-yr+.03+.014*yt(2*e+.6)+.008*yt(5*e+2),k3=e=>yr-.026+.01*yt(4*e)+.006*yt(9*e+1);function _u(e,t){let n=Or(0,so(t)),o=Or(0,-so(t)),r=Or(0,e),a=Wr(2.35,2.05,Ds(t))*Wr(-.2,-.12,e)*Wr(.62,.56,e),l=1-.75*a,f=Or(Wr(-.012,.012,R3(t)-e),Wr(-.012,.012,e-k3(t)));return Q3+.01*r+.08*r*r+.014*n*Wr(-.45,-.1,e)+.024*o*o-.01*f-.009*a*Wr(.35,.9,Ds(t))+l*(.005*yt(3*t+1.3+e*2.1)+.003*yt(5*t-e*3.4)+(1-f)*.005*yt(t*23+2.2*yt(e*7+t*2))*(.4+.6*yt(e*11+t*5)**2))}var fl={r:.24,rim:.375,lid:.05,stakes:28,rows:29},xr=e=>{let t=e/fl.rim;return ks(.176,.214,t)+.064*yt(Io*Ts(1,t**.8))**.9-.006};function T3(e){let t=Mi(),n=e.log.pitch,o=Cn(0,yt(n),so(n)),r=Cn(0,so(n),-yt(n)),a=Cn(0,e.log.axisY,0),l=(x,b,w)=>{let p=a.clone().addScaledVector(o,x).addScaledVector(r,w*so(b));return p.x+=w*yt(b),[p.x,p.y,p.z]},f=e.creel,m=Cn(so(f.yaw),Math.tan(f.tiltF),yt(f.yaw)).normalize(),u=Cn(-yt(f.yaw),Math.tan(f.tiltR),so(f.yaw)).normalize(),A=u.clone().cross(m).normalize(),c=m.clone().cross(A).normalize(),s=c.clone().cross(A),h=(x,b,w)=>{let p=Cn(f.f,f.y,f.r).addScaledVector(c,b*so(x)).addScaledVector(A,w).addScaledVector(s,b*yt(x));return[p.x,p.y,p.z]},d=Math.atan2(-s.x*.85-s.z*-.3,-c.x*.85-c.z*-.3),g=x=>{let b=(S,M,k)=>{let z=t.count;return t.net(S,M,k),z};t.id=0,b(x?40:8,x?68:16,(S,M)=>{let k=ks(-yr,yr,M),z=S*Vo-Io;t.put(l(k,z,_u(k,z)),k,z,Tu)});for(let S of[-1,1])t.id=S<0?0:1,t.net(x?3:1,x?48:16,(M,k)=>{let z=M*Vo*-S-Io,R=_u(S*yr,z)*k;t.put(l(S*(yr+.0012*(1-k)*yt(z*3)),z,R),R*yt(z),R*so(z),Du)});{let S=[-.34,2.36,.19],M=Cn(...l(-.42,2.36,.6)).sub(Cn(...l(...S))).normalize(),k=l(...S),z=x?16:6;t.id=2,t.turned(k,[M.x,M.y,M.z],[[0,.06],[.045,.05],[.07,.041],[.11,.037],[.15,.036]],Tu,z,R=>1+.05*yt(3*R+1)),t.id=3,t.turned(k,[M.x,M.y,M.z],[[.15,.036],[.1515,.018],[.151,2e-4]],Du+.5,z)}let{rim:i,stakes:y,rows:B}=fl;t.id=0,t.net(x?6:3,x?28:12,(S,M)=>{let k=ks(.004,i,M);t.put(h(-S*Vo,xr(k)-.0085,k),S,M,x?M3:ac+.5)});let C=S=>i+.01+fl.lid*(1-(S/.222)**2);if(!x)t.net(3,12,(S,M)=>{let k=.226*(1-M);t.put(h(-S*Vo,k,C(k)),S,M,ac+.5)});else{let S=(i-.016)/B,M=2,k=2,z=(D,Q,N,F,_,L)=>{t.id=D,t.net(M,F,(P,H)=>{let G=P*Vo,O=so(Io*(y*P+D)),V=(H-.5)*Io,[J,q,W,U]=N,te=L*O;t.put(h(-G,J(q)+(W?te+.0052*so(V):_*yt(V)*.5),q+(W?yt(V)*_*.56:0)+(W?0:te+.005*so(V))),P*J(q)*Vo,H,ac+.49*(.5+.5*O))})};for(let D=0;D<B;D++)z(D,0,[xr,.01+S*(D+.5),1,0],y*k,S,.0042);for(let D=0;D<y;D++){let Q=-D/y*Vo;t.id=D,t.cord(Array.from({length:6},(N,F)=>{let _=.004+(i-.004)*F/5;return h(Q,xr(_),_)}),.004,cl,4)}for(let[D,Q,N,F]of[[xr(i)-.001,i+.001,.0068,15],[.224,i+.014,.0056,14]])for(let _=0;_<3;_++)t.id=40+_,t.cord(Array.from({length:73},(L,P)=>{let H=P/72*Vo,G=H*F+_*Vo/3;return h(-H,D+N*.72*so(G),Q+N*.72*yt(G))}),N*.78,cl,3);for(let D=0;D<12;D++){let Q=.216-D*.0172;t.id=60+D,t.net(2,y*k,(N,F)=>{let _=N*Vo,L=so(Io*(y*N+D)),P=(F-.5)*Io,H=Or(.002,Q+yt(P)*.0098);t.put(h(-_,H,C(Q)+.0034*L*Ts(1,Q/.06)+.0046*so(P)+(Q-H)*.3),N*Q*Vo,F,ac+.49*(.5+.5*L))})}for(let D=0;D<2;D++)t.id=80+D,t.cord(Array.from({length:33},(Q,N)=>{let F=N/32,_=.01+.056*yt(Io*F)**.62,L=(F-.5)*.17,P=F*26+D*Io,H=d+Io/2,G=.0052*so(P),O=C(Ds(L))-.008+_+.0052*yt(P);return h(H+Math.atan2(G,L),Math.hypot(L,G),O)}),.0052,cl,5);let R=(D,Q,N,F)=>{t.id=F;let _=D.length-1,L=0,P=D.map(H=>Cn(...H));t.net(_,5,(H,G,O,V)=>{let J=P[Ts(_,V+1)].clone().sub(P[Or(0,V-1)]).normalize(),q=Cn(f.f,f.y+.2,f.r),W=P[V].clone().sub(q);W.addScaledVector(J,-W.dot(J)).normalize();let U=J.clone().cross(W);!O&&V&&(L+=P[V].distanceTo(P[V-1]));let[te,oe]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][O],ae=P[V].clone().addScaledVector(U,te*Q).addScaledVector(W,oe);t.put([ae.x,ae.y,ae.z],L,te,N)})},T=[];for(let D=0;D<=26;D++){let Q=ks(-.222,.222,D/26);T.push(h(Q<0?d+Io:d,Ds(Q),C(Ds(Q))+.0105))}for(let D of[-.017,0,.02,.045,.073,.099,.121]){let Q=i-D;T.push(h(d,xr(Ts(Q,i))+(D<.005?.015:.0118)+(D>.11?.003:0),Q))}R(T,.0135,zu,0);{let D=i-.063,Q=xr(D)+.015,N=.0205/Q,F=[[-N,-.0125],[N,-.0125],[N,.0125],[-N,.0125],[-N,-.0125]];t.id=0,t.cord(F.map(([_,L])=>h(d+_,Q,D+L)),.0021,ll,6),t.cord([[-N*.1,.0125],[0,0],[N*.05,-.014]].map(([_,L])=>h(d+_,Q+.0022,D+L)),.0014,ll,5)}R(Array.from({length:41},(D,Q)=>{let N=Q/40,F=d+ks(-1.62,1.5,N),_=i-.017-.225*yt(Io*N)**.75-.018*N;return h(F,xr(_)+.011+.006*yt(Io*N),_)}),.0125,zu,1);for(let[D,Q]of[[d-1.62,i-.017],[d+1.5,i-.035]])t.id=1,t.cord(Array.from({length:17},(N,F)=>{let _=F/16*Vo;return h(D+so(_)*.0165/.22,xr(Q)+.0125,Q+yt(_)*.0165)}),.0023,ll,6)}};g(!0);let v=t.index.length;g(!1);let I=t.mesh("","",null,"","").geometry,E=I.index.array;return{geometry:I,near:new we(E.slice(0,v),1),far:new we(E.slice(v),1)}}function Lu(e,t,n){let{geometry:o,near:r,far:a}=T3(t),l=new bt({side:ot,fog:!0});o.setIndex(r),l.name="log-and-creel",n(l);let f=l.onBeforeCompile,m=l.customProgramCacheKey.bind(l);l.onBeforeCompile=(A,c)=>{f.call(l,A,c),A.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCamp = vec4(made, own); vCampAt = position; vCampN = normal;`),A.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+D3+A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},l.customProgramCacheKey=()=>m()+"|log-and-creel";let u=new Ce(o,l);return u.name="The log and the creel",u.position.set(e.x,0,e.z),u.castShadow=!0,u.receiveShadow=!1,u.userData.lod={near:r,far:a,on:"near"},u}var D3=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }

float cwBark(vec2 q) { return .64 * cwNoise(q * vec2(2.3, 25.)) + .36 * cwNoise(q * vec2(5.2, 49.) + 11.); }
vec3 campWood(vec3 p, vec3 n, vec4 m) {
  float kind = floor(m.z + .001), part = m.z - kind, id = floor(m.w + .5), px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.0022, .0100, px); vec3 c;
  if (kind < .5) {
    float x = m.x, a = m.y, stub = step(1.5, id); if (stub > .5) { x = m.y + 3.; a = m.x * 1.2; } vec2 q = vec2(x, a * .245); float ragged = .030 * (cwNoise(q * vec2(26., 60.)) - .5);
    float to = -${(yr-.03).toFixed(3)} + .014 * sin(2. * a + .6) + .008 * sin(5. * a + 2.), from_ = ${(yr-.026).toFixed(3)} + .010 * sin(4. * a) + .006 * sin(9. * a + 1.), edge = max(to - x, x - from_) + ragged * .35; if (stub > .5) edge = -.2;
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
`;var z3=e=>.8*Math.min(1,5/Math.max(e,.1)),St={x:42.45,z:-12.6},Sn={x0:St.x-4.5,x1:St.x+9.5,z0:St.z-12,z1:St.z+12},Fu=Ao.log.len/2,on={f:.42,r:.32,w:.28},Al={f:2.6,r:.15,w:.45},zs=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,_3=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${St.x.toFixed(3)}, ${St.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-Fu).toFixed(3)}), vec2(0.0, ${Fu.toFixed(3)})) - ${(Ao.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${zs(tn.creel)}), dKit = length(q - ${zs(tn.kit)});
  float dPath = stationSeg(q, vec2(${on.f}, 0.0), vec2(${Al.f}, ${Al.r})) - ${Al.w};
  vec2 rug = abs(q - ${zs(qo)}) - vec2(${qo.halfF}, ${qo.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${on.f}, ${-on.r}), vec2(${on.f}, ${on.r})) - ${on.w},
              min(dRug,min(dCreel - ${(Ao.creel.w/2+.02).toFixed(3)}, dKit - ${(Ao.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,ul=(e,t,n,o,r,a)=>{let l=r-n,f=a-o,m=Math.max(0,Math.min(1,((e-n)*l+(t-o)*f)/(l*l+f*f)));return Math.hypot(e-n-l*m,t-o-f*m)};function L3(e,t){let n=ul(e,t,on.f,-on.r,on.f,on.r)-on.w,o=ul(e,t,-.21,.55,2.3,-.09)-.18,r=ul(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,r)+.08)/.5)))}var F3="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",Hu="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",Nu="// STATION_ROOT_SCALE";function Pu({scene:e,light:t,water:n=.02,time:o={value:0}}){let r=(b,w,p)=>new $(St.x+b,w,St.z+p),a=[],f=Math.ceil((Sn.x1-Sn.x0)/.5),m=Math.ceil((Sn.z1-Sn.z0)/.5),u=Array.from({length:f*m},()=>[]),A=(b,w)=>[Math.floor((b-Sn.x0)/.5),Math.floor((w-Sn.z0)/.5)];function c(b){let w=b.geometry.attributes.position,p=b.geometry.index;if(!w)return;b.updateWorldMatrix(!0,!1);let i=[new $,new $,new $],y=p?p.count:w.count;for(let B=0;B<y;B+=3){for(let N=0;N<3;N++)i[N].fromBufferAttribute(w,p?p.getX(B+N):B+N).applyMatrix4(b.matrixWorld);let C=Math.min(i[0].x,i[1].x,i[2].x),S=Math.max(i[0].x,i[1].x,i[2].x),M=Math.min(i[0].z,i[1].z,i[2].z),k=Math.max(i[0].z,i[1].z,i[2].z);if(S<Sn.x0||C>Sn.x1||k<Sn.z0||M>Sn.z1)continue;let z=a.length;a.push(i.map(N=>[N.x,N.y,N.z]));let[R,T]=A(C,M),[D,Q]=A(S,k);for(let N=Math.max(0,R);N<=Math.min(f-1,D);N++)for(let F=Math.max(0,T);F<=Math.min(m-1,Q);F++)u[F*f+N].push(z)}}function s(b,w,p=!1){let[i,y]=A(b,w);if(i<0||y<0||i>=f||y>=m)return p?n:null;let B=-1/0,C=1/0,S=n;for(let M of u[y*f+i]){let[k,z,R]=a[M],T=(z[2]-R[2])*(k[0]-R[0])+(R[0]-z[0])*(k[2]-R[2]);if(Math.abs(T)>1e-12){let D=((z[2]-R[2])*(b-R[0])+(R[0]-z[0])*(w-R[2]))/T,Q=((R[2]-k[2])*(b-R[0])+(k[0]-R[0])*(w-R[2]))/T,N=1-D-Q;D>=-1e-6&&Q>=-1e-6&&N>=-1e-6&&(B=Math.max(B,D*k[1]+Q*z[1]+N*R[1]))}if(p)for(let D of a[M]){let Q=(D[0]-b)**2+(D[2]-w)**2;Q<C&&(C=Q,S=D[1])}}return B>-1/0?B:p?S:null}let h=(b,w)=>s(b,w,!0),d=(b,w=16777215)=>{let p=new bt({map:b,color:w,side:ot,fog:!0});return t(p),p},g=(b,w)=>{let p=[],i=[],y=[],B=[],C=new $,S=new ha;for(let R of w)R.updateMatrixWorld(!0),R.traverse(T=>{if(!T.isMesh)return;let{position:D,normal:Q,color:N}=T.geometry.attributes,F=p.length/3,_=T.material.color;S.getNormalMatrix(T.matrixWorld);for(let L=0;L<D.count;L++)p.push(...C.fromBufferAttribute(D,L).applyMatrix4(T.matrixWorld)),i.push(...C.fromBufferAttribute(Q,L).applyMatrix3(S).normalize()),y.push(_.r*(N?N.getX(L):1),_.g*(N?N.getY(L):1),_.b*(N?N.getZ(L):1));for(let L of T.geometry.index.array)B.push(F+L);T.geometry.dispose()});let M=new et;M.setIndex(B),M.setAttribute("position",new Ye(p,3)),M.setAttribute("normal",new Ye(i,3)),M.setAttribute("color",new Ye(y,3));let k=d(null);k.vertexColors=!0;let z=new Ce(M,k);return z.name=b,z},v=new Ot;v.name="fishing_station";async function I(){if(!a.length)return console.warn("station: no turf sampled round the seat"),null;let b=ku((F,_)=>h(St.x+F,St.z+_),n);v.add(x.seat=Lu(St,b,t));let w=PA({material:F=>new bt({...F,fog:!0}),light:t});w.draw((F,_)=>{let L=b.rod.at(F);return _.set(St.x+L.f,L.y,St.z+L.r)});let p=new Ot,i=new bt({color:7230779}),y=b.rod.az,B=new $(-Math.sin(y),0,Math.cos(y));for(let F of b.rests){let _=r(F.f,F.g+F.h,F.r),L=new Ce(new wn(.011,.014,F.h+.1,6),i);L.position.copy(_).add(new $(0,-(F.h+.1)/2,0)),p.add(L);for(let P of[-1,1]){let H=new $(0,1,0).addScaledVector(B,P*.75).normalize(),G=new Ce(new wn(.006,.009,.07,5),i);G.position.copy(_).addScaledVector(H,.035),G.quaternion.setFromUnitVectors(new $(0,1,0),H),p.add(G)}}let C=new BA(new et().setFromPoints(b.line.pts.map(F=>r(F.f,F.y,F.r))),new bA({color:15920868,transparent:!0,opacity:.8,fog:!0})),S=r(b.line.pts[0].f,b.line.pts[0].y,b.line.pts[0].r),M=new $;C.onBeforeRender=(F,_,L)=>{C.material.opacity=z3(M.setFromMatrixPosition(L.matrixWorld).distanceTo(S))};let k=new Ce(NA(12),new bt({color:16777215})),z=b.line.pts[1];k.scale.setScalar(C0),k.position.copy(r(z.f,z.y-HA*C0,z.r));let R=w.group.children[0];w.group.remove(R);let T=g("rod_fittings",[w.group,k]),D=g("rod_rests",[p]);for(let F of[R,T,D])F.castShadow=!0;R.frustumCulled=!0,v.add(R,T,D,C),x.resting=[R,T,C];let Q=[],N=[];for(let F of a){let _=F.map(L=>L3(L[0]-St.x,L[2]-St.z));if(!(Math.max(..._)<.01&&!F.some(L=>Math.abs(L[0]-St.x)<2.2&&Math.abs(L[2]-St.z)<2.1)))for(let L=0;L<3;L++)Q.push(F[L][0],F[L][1]+.012,F[L][2]),N.push(_[L])}if(Q.length){let F=new et;F.setAttribute("position",new Ye(Q,3)),F.setAttribute("aWorn",new Ye(N,1)),F.computeVertexNormals();let _=new bt({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(_);let L=_.onBeforeCompile,P=_.customProgramCacheKey.bind(_);_.onBeforeCompile=(G,O)=>{L.call(_,G,O),G.vertexShader=`attribute float aWorn; varying float vWorn; varying vec2 vWornXZ;
`+G.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz;`),G.fragmentShader=`varying float vWorn; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+G.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${St.x},${St.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${zs(qo)}) - vec2(${qo.halfF},${qo.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${zs(tn.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact);`)},_.customProgramCacheKey=()=>P()+"|worn";let H=new Ce(F,_);H.renderOrder=1,v.add(H)}return x.picnic=Qu(St,h,b,t),v.add(x.picnic),e.add(v),x.picnic.updateWorldMatrix(!0,!1),x.layout=b,console.info(`station: seat ${b.seat.y.toFixed(2)} m (${(b.seat.y-h(St.x,St.z)).toFixed(2)} over the turf), log pitched ${(b.log.pitch*57.3).toFixed(1)} deg, net at ${(b.net.up*57.3).toFixed(0)} deg, rod ${(b.rod.pitch*57.3).toFixed(0)} deg, ${a.length} turf triangles`),b}function E(b,w=()=>null){let p=0,i=(B,C)=>{if(!B||B.userData.station)return;B.userData.station=!0;let S=B.onBeforeCompile,M=B.customProgramCacheKey.bind(B);B.onBeforeCompile=(k,z)=>{S.call(B,k,z);for(let[R,T]of C){if(!k.vertexShader.includes(R)){console.warn("station: meadow anchor missing in",B.name||B.type,R);continue}k.vertexShader=k.vertexShader.replace(R,R+T)}k.vertexShader=_3+k.vertexShader,C[0][0]===Nu&&k.fragmentShader?.includes("vEntryRest")&&(k.fragmentShader=k.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${St.x}, ${St.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},B.customProgramCacheKey=()=>M()+"|station",B.needsUpdate=!0,p++},y=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return b.traverse(B=>{if(!B.isMesh)return;let C=B.material?.name||"";if(/blade/i.test(C))for(let S of[B.material,w(B.material)])i(S,[[Nu,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[F3," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(C)&&(i(B.material,[[Hu,y]]),i(B.customDepthMaterial,[[Hu,y]]))}),p}let x={sampleGround:c,build:I,clearMeadow:E,ground:h,turfAt:s,group:v,layout:null,resting:[],SEAT:St,footprint:{...St,rug:qo,creel:tn.creel}};return x}var Gu=`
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
`;var{sin:Wu,cos:dl,tan:H3,abs:N3,min:sc,max:P3}=Math,Dt=(e,t,n)=>new $(e,t,n),La=.3176,ic=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),Ou=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),qn={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},wr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},qt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Vn={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},G3=90,W3=hr;function Uu(e=Dt(1,1,1),t=!1,n=()=>qt.foot){let{piece:o,bolt:r,mesh:a}=va(e,t,G3),l=Dt(1,0,0),f=Dt(0,dl(La),-Wu(La));ic.forEach((c,s)=>o(1+s,Dt(-c.l+.004*s,c.y,c.z),Dt(c.l-.003*s,c.y,c.z),Dt(0,0,1),c.w,c.t,{r:.014,rows:26,dark:(h,d,g,v)=>{let I=v>.3?s<2:v<-.3?s>0:!1,E=(d+c.t)/(2*c.t);return(I?1-.72*sc(1,E*1.8):1)*(d>0?.72:1)}})),Ou.forEach((c,s)=>o(4+s,Dt(-c.l,c.y,c.z),Dt(c.l,c.y,c.z),f,c.w,c.t,{r:.014,rows:s?26:46,dark:(h,d,g,v)=>v<-.3&&s<2?.62:v>.3&&s>0?.8:1}));for(let c of[-1,1]){let s=H3(La),h=d=>Dt(c*qn.x,d,qn.z0-s*1.013*d);o(c>0?7:8,h(qn.y[0]),h(qn.y[1]),l,qn.w,qn.t,{rows:14,r:.013,dark:(d,g,v,I,E)=>((qn.y[0]+qn.y[1])/2+v*dl(La)<-.1?.72:1)*(E<-.3||E>.3?1:.94)}),o(c>0?9:10,Dt(c*wr.x,wr.y,wr.z[0]),Dt(c*wr.x,wr.y,wr.z[1]),l,wr.w,wr.t,{rows:8,dark:()=>.62}),qt.z.forEach(([d,g],v)=>{let I=w=>Dt(c*qt.x,w,d+g*(qt.from-w)),E=()=>{let w=qt.foot;for(let p=0;p<4;p++)w=P3(qt.foot-.6,sc(qt.foot,n(c*qt.x,d+g*(qt.from-w))-.05));return w},x=E(),b=I(qt.top).distanceTo(I(x))/2;o(11+v*2+(c>0?0:1),I(qt.top),I(x),l,qt.w,qt.t,{rows:8,r:.013,dark:(w,p,i)=>.66+.34*sc(1,(i+b)/.1)})}),o(c>0?15:16,Dt(c*Vn.x,Vn.y,Vn.z[0]),Dt(c*Vn.x,Vn.y,Vn.z[1]),l,Vn.w,Vn.t,{rows:7,r:.01,caps:[0,0],dark:(d,g,v)=>.7+.3*sc(1,(.2875-N3(v)-.055)/.05)})}let m=0,u=Dt(0,Wu(La),dl(La));for(let c of[-1,1]){for(let[s,h]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let d of h)r(Dt(c*(.872+.006*W3(m)),ic[s].y+ic[s].t-4e-4,ic[s].z+d),Dt(0,1,0),m++);Ou.forEach((s,h)=>{for(let d of h<2?[-.055,.055]:[0])r(Dt(c*qn.x,s.y,s.z).addScaledVector(f,d).addScaledVector(u,s.t-4e-4),u,m++)});for(let s of[-.288])for(let[h,d]of qt.z)r(Dt(c*(qt.x+qt.w-4e-4),s,h+d*(qt.from-s)),Dt(c,0,0),m++);for(let s of[-.119,.426])r(Dt(c*(qt.x+qt.w-4e-4),Vn.y,s),Dt(c,0,0),m++)}let A=a();return A.computeBoundingSphere(),A.boundingBox=new ct(Dt(-1.081,-.841,-.567),Dt(1.08,.839,.564)).applyMatrix4(new je().makeScale(1/e.x,1/e.y,1/e.z)),A}var qu=xa+`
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
`;function Vu(e,t,n,o,r){e.onBeforeCompile=a=>{Object.assign(a.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),a.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+qu+o+a.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-v759"}function cc(e,t,n){let{x:o,z:r,plate:a,arm:l,hood:f,glass:m,cage:u,foot:A,end:c}=t;e.userData.lantern=t;let s=e.onBeforeCompile,h=e.customProgramCacheKey.bind(e),d="-lantern-v647-"+JSON.stringify(t),g=Math.tan(Math.PI/(n?6:8)).toFixed(7);e.customProgramCacheKey=()=>h()+d,e.onBeforeCompile=(v,I)=>{s(v,I),v.uniforms.uGardenBrush=po(),v.vertexShader=`varying vec4 vLantern;
`+v.vertexShader.replace("#include <project_vertex>",`
      vLantern=vec4(0.);
      if(gl_VertexID>=${a} && gl_VertexID<${c}){
        float part=gl_VertexID<${l}?1.:gl_VertexID<${f}?2.:gl_VertexID<${m}?3.:
                   gl_VertexID<${u}?4.:gl_VertexID<${A}?5.:6.;
        vec3 eye=cameraPosition-${n?"vSceneWorld":"gardenWorld"};
        vLantern=vec4(eye*mat3(modelMatrix),part);
        ${n?"vMill=position;":""}
      }
      #include <project_vertex>`),v.fragmentShader=`varying vec4 vLantern;
`+v.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)}}var O3=[2.377,1.745,-8.098],U3=e=>e.toFixed(3),Fa=`
vec3 porchLight(vec3 p,vec3 n,float away){
  vec3 to=vec3(${O3.map(U3).join(",")})-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away));
}
`;var{abs:Ur,sin:Ha,cos:Ku,pow:Yu,max:_s}=Math;function ju(e){let t=0;for(let n=0;n<e.count;n++){if(Ur(e.getY(n))>.002)continue;let o=e.getX(n),r=e.getZ(n),a=mt.x[o<0?0:1],l=mt.z[r<0?0:1];Ur(o-a)>.17||Ur(r-l)>.13||(e.setX(n,a+(o<0?.082:-.082)),e.setZ(n,l+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function Ju(e,t,n){let l=[],f=[],m=[];function u(d,g,v,I,E){let x=d*e*.5,b=g*n*.5,w=Ur(x),p=Ur(b),i=.082,y=_s(0,w-e*.5+i),B=_s(0,p-n*.5+i),C=1-i/_s(i,Math.sqrt(y*y+B*B)),S=Math.exp(-10*(x-.034)*(x-.034)),M=Yu(_s(0,g),6),k=(L,P)=>_s(0,1-Ur(x-L)/P),z=M*(.023*k(-.49,.094)+.012*k(-.254,.042)+.027*k(.49,.061)+.009*k(.394,.092)),R=.0029*Ha(17*x+7*b)+.002*Ha(4*x-22*b+.7),T=Yu(Ur(d),6),D=t*.5-I+R-.007*S-.003*M-z*E,Q=.0023*Ku(32*x+3*b)+.003*Ha(12*x+7*b),N=x-d*(v+y*C)-d*T*(.006+.008*Ku(14*b)+.002*Ha(19*b+D*74)),F=b-g*(v+B*C)-M*(.006+.01*S+Q+z*E*.69);l.push(N,D,F);let _=(.94+.027*Ha(16*x+3*g)+.034*Ha(3*x-8*b)+S*.106)*(1-.27*z/.024)*(1+.092*E);return f.push(.52*_,.437*_,.32*_),l.length/3-1}for(let d=0;d<=16;d++)for(let g=0;g<=36;g++){let v=u(2*g/36-1,2*d/16-1,.034,0,0);!g||!d||(g===1&&d===1||g===36&&d===16?m.push(v-37-1,v-1,v,v-37-1,v,v-37):m.push(v-37-1,v-1,v-37,v-37,v-1,v))}let A=[];for(let d=0;d<36;d++)A.push(d);for(let d=0;d<16;d++)A.push(d*37+36);for(let d=36;d>0;d--)A.push(592+d);for(let d=16;d>0;d--)A.push(d*37);let c=A;for(let[d,g,v]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let I=A.map(E=>u(2*(E%37)/36-1,2*Math.floor(E/37)/16-1,d,g,v));for(let E=0;E<I.length;E++){let x=(E+1)%I.length;m.push(c[E],c[x],I[E],c[x],I[x],I[E])}c=I}let s=u(0,0,0,t,0);for(let d=0;d<c.length;d++)m.push(c[d],c[(d+1)%c.length],s);let h=new et;return h.setAttribute("position",new Ye(l,3)),h.setAttribute("color",new Ye(f,3)),h.setIndex(m),h.computeVertexNormals(),h}function Xu(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=po(),o.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var $u=`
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
}`;var q3=`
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
}`,V3=`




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
}`;function lc(e,t,n,o,r,a=null,l=!1){let f=l&&e.userData?.lantern;e.onBeforeCompile=m=>{Object.assign(m.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),l&&(m.uniforms.uTimber=Wo(),m.vertexShader=`varying vec3 vPlank;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),m.fragmentShader=`uniform mat4 modelMatrix;
`+Fa+Oo+$u+V3+q3+`varying vec3 vPlank;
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
        }`)),l&&(m.uniforms.uGardenBrush=po()),a&&(m.uniforms.uSillFlowerDetail={value:a},m.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      ${l?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${a?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!a+"-"+l,f&&cc(e,f,!1)}var K3=`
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
`;function Zu(e,t,n,o){let r=e.onBeforeCompile,a=e.customProgramCacheKey.bind(e);e.onBeforeCompile=l=>{r(l),e.isMeshDepthMaterial||h1(l),Object.assign(l.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:n,uSillWorldToLocal:{value:o}}),l.vertexShader=K3+l.vertexShader,l.vertexShader=l.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),l.vertexShader=l.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),l.vertexShader=l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>a()+"-sill-wind-v369g"}var Y3=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],j3=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),uo=new Set(Y3.filter(e=>!j3.has(e))),ed=[...uo].map(e=>{let t="LOOK_"+e.toUpperCase();return`#ifndef ${t}
#define ${t}
#endif
`}).join("");var Vr=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }


float hwNear(){
  float d=1./gl_FragCoord.w;
  return .104*(1.-smoothstep(60.,65.,d))+.77*(1.-smoothstep(9.,44.,d));
}
`,qr=16,nn={rect:{value:Array.from({length:qr},()=>new Et(0,0,-1,-1))},no:{value:new Float32Array(qr)},span:{value:Array.from({length:4},()=>new ke(0,0))},kind:{value:new Float32Array(qr)},n:0},Ls=[];function td(e,t=!1,n=-3.52,o=1.47){if(nn.n>=qr)return;let r=e.max.x-e.min.x,a=e.max.z-e.min.z,l={rect:null,wall:0,kind:t?1:0,no:nn.n++};a<r?(l.rect=[e.min.x,e.min.y,e.max.x,e.max.y],l.wall=e.min.z>n?0:1):(l.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],l.wall=e.min.x<o?2:3),Ls.push(l),Ls.sort((f,m)=>f.wall-m.wall||f.no-m.no),Ls.forEach((f,m)=>{nn.rect.value[m].fromArray(f.rect),nn.kind.value[m]=f.kind,nn.no.value[m]=f.no}),nn.span.value.forEach((f,m)=>f.set(Ls.filter(u=>u.wall<m).length,Ls.filter(u=>u.wall<=m).length))}var od=`uniform vec4 uHwOpen[${qr}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${qr}], uHwOpenKind[${qr}];
`,nd=`{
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
}`,rd=`{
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
}`,ad=`{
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
}`,sd=`{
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
}`,J3=`
vec3 oiledPlank(vec3 c,float mean,vec2 p,float id,float fine){
  float art=clamp(dot(c,vec3(.2126,.7152,.0722))/mean,.30,1.45), shift=17.*id;
  float sway=.010*sin(p.y*2.3+id*1.9)+.006*hwNoise(vec2(p.y*3.1,id*5.));
  float figure=hwNoise(vec2((p.x+sway)*46.+shift,p.y*.9+id*3.)), pores=hwNoise(vec2((p.x+sway)*620.+shift,p.y*9.)), wash=hwNoise(vec2(p.x*9.+shift,p.y*1.7+id));
  vec3 oak=mix(vec3(.300,.098,.022),vec3(.640,.270,.072),clamp(.62+.30*(figure-.5)+.26*(wash-.5)+.26*(hwNoise(vec2(id*7.3,2.1))-.5),0.,1.));
  oak*=1.-.12*fine*smoothstep(.62,.92,pores);
  return oak*1.4*mix(1.,art,.34);
}
`,X3=`{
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
}`;function id(e,t){let n=new ke(t.x[1]-t.x[0],t.side*(t.y[1]-t.y[0])),o=`
  if(vDoorEye.z*uDoorSize.y>0.)diffuseColor.rgb*=1.+3.4*porchLight(vec3(${t.x[0].toFixed(3)}+vMapUv.x*uDoorSize.x,${t.y[1].toFixed(3)}-vMapUv.y*abs(uDoorSize.y),-7.700),vec3(0.,0.,-1.),1./gl_FragCoord.w);`;e.onBeforeCompile=r=>{r.uniforms.uTimber=Wo(),r.uniforms.uDoorSize={value:n},r.vertexShader=`varying vec3 vDoorEye;
`+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 fromLeaf=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
      vDoorEye=vec3(dot(fromLeaf,normalize(modelMatrix[0].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[1].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[2].xyz)));`),r.fragmentShader=`varying vec3 vDoorEye; uniform vec2 uDoorSize;
`+(t.side<0?Fa:"")+Oo+Vr+J3+r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+X3+(t.side<0?o:""))},e.customProgramCacheKey=()=>"door-light-v647-"+t.side}var cd=uo.has("house");function ld(e,t,n,o,r,a,l=!1){let f=m=>new t.Color(...m.map(u=>u/255)).convertSRGBToLinear();e.onBeforeCompile=m=>{Object.assign(m.uniforms,{uChimneySun:n,uChimneyLive:a,uChimneyLit:{value:f(l?[103,106,98]:cd?[152,120,92]:[169,155,128])},uChimneyShade:{value:f(l?[43,47,43]:cd?[54,41,26]:[49,54,45])},uChimneyMedian:{value:f(l?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),m.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),m.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+Vr+r+m.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${l?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${l?"":sd}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"weathered-chimney-v568-plain-"+l}var fd=`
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
`;var _o=.05,Kn=800,Na=720,Pa=-12,Fs=-20,{smoothstep:Ad}=Ct;function fc(e,t){return(t===2?.1:.16)*Math.sin(.38*e+t*2.1)+.05*Math.sin(e*1.05+.7)}function Ga(e,t){return t===1?.34+.07*Math.sin(e*.5+1):t===2?.68+.09*Math.sin(.45*e+2):.52+.1*Math.sin(.42*e+.4)}function ud(e){let t=367,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=new Float32Array(Kn*Na*2);function r(u,A,c,s,h){let d=(u-Pa)/_o-.5,g=(A-Fs)/_o-.5;for(let v=Math.max(0,Math.ceil(g-11));v<=Math.min(Na-1,g+11);v++)for(let I=Math.max(0,Math.ceil(d-11));I<=Math.min(Kn-1,d+11);I++){let E=(I-d)*_o,x=(v-g)*_o,b=E*c+x*s,w=x*c-E*s,p=1-b*b*20-w*w*64,i=1-b*b*3.45-w*w*5.4,y=2*(v*Kn+I);p>0&&(o[y]+=h*p*p),i>0&&(o[y+1]+=h*i*i)}}for(let[u,A]of e.entries()){let c=0,s=A.slice(1).map(([g,v],I)=>{let[E,x]=A[I],b=g-E,w=v-x,p=Math.hypot(b,w);return c+=p,{x:E,z:x,u:b/p,v:w/p,start:c-p,end:c}}),h=[132,48,138][u],d=[4.3,3.1,1.35][u];for(let g=0;g<h;g++){let v=g%9===0,I=(n()+n()+n()-1.5)*.78+(v?(g%2?1:-1)*1.13:0),E=6.283*n(),x=.51+.21*n(),b=g%2?1:-1,w=0,p=c-n()**2*d;for(let i=n()*x;i<p;i+=x+.11*(n()-.5)){for(;i>s[w].end;)w++;let y=s[w],B=i-y.start,C=u===1?0:1-Ad(i,.15,2.2),S=Ga(i,u)+.3*C,M=I+.19*Math.sin(E+i*1.12)+.13*(n()-.5),k=fc(i,u)+S*M+b*(.068+.042*n()),z=y.x+B*y.u-k*y.v,R=y.z+B*y.v+k*y.u;r(z,R,y.u,y.v,(v?.72:1)*(1-Ad(i,p-.85,p))),b=-b}}}let a=new Uint8Array(o.length);for(let u=0;u<o.length;u+=2)o[u+1]&&(a[u]=Math.round(255*(1-Math.exp(-.154*o[u]))),a[u+1]=Math.round(255*(1-Math.exp(-.027*o[u+1]))));for(let u=Math.floor((11-Fs)/_o);u<Na;u++){let A=Fs+(u+.5)*_o;for(let c=Math.floor((9-Pa)/_o);c<(12-Pa)/_o;c++){let s=Pa+(c+.5)*_o,h=$1(s,A);if(!h)continue;let d=2*(u*Kn+c);a[d]=Math.max(a[d],Math.round(255*.73*h)),a[d+1]=Math.max(a[d+1],Math.round(255*.84*Math.sqrt(h)))}}o=null;let l=new Go(a,Kn,Na,xn);l.minFilter=l.magFilter=Vt,l.needsUpdate=!0;let f=new Et(Pa,Fs,_o*Kn,_o*Na);function m(u,A,c=0){let s=(u-Pa)/_o-.5,h=(A-Fs)/_o-.5,d=Math.floor(s),g=Math.floor(h);if(d<0||g<0||d>=Kn-1||g>=Na-1)return 0;let v=(g*Kn+d)*2+c,I=v+2*Kn;return((a[v]*(1-s+d)+a[v+2]*(s-d))*(1-h+g)+(a[I]*(1-s+d)+a[I+2]*(s-d))*(h-g))/255}return{texture:l,frame:f,sample:m}}var dd=uo.has("ground"),hd=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],md=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],pd=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function $3(e,{N:t,x0:n,z0:o,cw:r,ch:a}){let f=7.839999999999999;for(let m of[hd,pd,md])for(let u=1;u<m.length;u++){let[A,c]=m[u-1],[s,h]=m[u],d=s-A,g=h-c,v=d*d+g*g,I=Math.max(0,Math.floor((Math.min(A,s)-2.8-n)/r)),E=Math.min(t-1,Math.ceil((Math.max(A,s)+2.8-n)/r)),x=Math.max(0,Math.floor((Math.min(c,h)-2.8-o)/a)),b=Math.min(t-1,Math.ceil((Math.max(c,h)+2.8-o)/a));for(let w=x;w<=b;w++){let p=o+w*a-c;for(let i=I;i<=E;i++){let y=n+i*r-A,B=Math.max(0,Math.min(1,(y*d+p*g)/v)),C=y-B*d,S=p-B*g,M=C*C+S*S;if(M>=f)continue;let k=(w*t+i)*4;e[k]=Math.max(e[k],Math.round(255*(1-Wa(1.6,2.8,Math.sqrt(M)))))}}}}var Wa=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function Z3(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function hl(e,t,n,o=0,r=0){let{N:a,x0:l,z0:f,cw:m,ch:u}=e;function A(d,g,v,I){let E=new Int32Array(a),x=new Float64Array(a),b=Math.floor(d*v+I);for(let w=0;w<a;w++){let p=(d+w*g)*v+I,i=Math.floor(p),y=p-i;E[w]=i-b,x[w]=y*y*(3-2*y)}return{first:b,index:E,weight:x,n:E[a-1]+2}}let c=A(l,m,t,o),s=A(f,u,n,r),h=new Float64Array(c.n*s.n);for(let d=0;d<s.n;d++)for(let g=0;g<c.n;g++)h[g+d*c.n]=Z3(c.first+g,s.first+d);return(d,g)=>{let v=c.index[d]+s.index[g]*c.n,I=c.weight[d],E=s.weight[g],x=h[v]*(1-I)+h[v+1]*I,b=h[v+c.n]*(1-I)+h[v+c.n+1]*I;return x*(1-E)+b*E}}function ev({N:e,cw:t,ch:n,h:o},r,a,l){let f=(t+n)*.25,m=Math.max(t,n);for(let u=0,A=0;u<e;u++)for(let c=0;c<e;c++,A++){let s=l[A]-a[A],h=Math.abs(s),d=s-Math.sign(s)*Math.min(f,h*.5);if(h<2*m&&c>0&&c<e-1&&u>0&&u<e-1){let g=(o[A+1]-o[A-1])/(2*t),v=(o[A+e]-o[A-e])/(2*n),I=Math.sqrt(g*g+v*v);if(I>.001){let E=Math.max(-h,Math.min(h,(r-o[A])/I));d+=(E-d)*(1-Wa(m,2*m,h))}}l[A]=Math.max(-8,Math.min(8,d))}return l}function gd(e,t=.02,n={}){let{N:o,x0:r,z0:a,cw:l,ch:f,h:m}=e,u=Math.hypot(l,f),A=w=>{let p=new Float32Array(o*o);for(let i=0;i<o*o;i++)p[i]=w(i)?1e9:0;for(let i=0;i<o;i++)for(let y=0;y<o;y++){let B=i*o+y;if(!p[B])continue;let C=p[B];y>0&&(C=Math.min(C,p[B-1]+l)),i>0&&(C=Math.min(C,p[B-o]+f),y>0&&(C=Math.min(C,p[B-o-1]+u)),y<o-1&&(C=Math.min(C,p[B-o+1]+u))),p[B]=C}for(let i=o-1;i>=0;i--)for(let y=o-1;y>=0;y--){let B=i*o+y;if(!p[B])continue;let C=p[B];y<o-1&&(C=Math.min(C,p[B+1]+l)),i<o-1&&(C=Math.min(C,p[B+o]+f),y<o-1&&(C=Math.min(C,p[B+o+1]+u)),y>0&&(C=Math.min(C,p[B+o-1]+u))),p[B]=C}return p},c=A(w=>m[w]>t),s=A(w=>!(m[w]>t)),h=ev(e,t,c,s),d=new Uint8Array(o*o*4);$3(d,e);let g=hl(e,.075,.15,1.3,2.1),v=hl(e,.17,.3,5,9),I=uo.has("band")?hl(e,.3,.3):null;for(let w=0;w<o;w++)for(let p=0;p<o;p++){let i=w*o+p,y=r+p*l,B=a+w*f,C=Math.max(p-1,0),S=Math.min(p+1,o-1),M=Math.max(w-1,0),k=Math.min(w+1,o-1),z=(m[w*o+S]-m[w*o+C])/((S-C)*l),R=(m[k*o+p]-m[M*o+p])/((k-M)*f),T=Math.sqrt(z*z+1+R*R),D=(-z*.84+.242-R*.485)/T,Q=Math.min(Math.max(1+.85*(D/.242-1),.75),1.3),N=.62*(g(p,w)-.5)+.38*(v(p,w)-.5);if(N=Math.tanh(4*N)*.5,Q*=1+.3*N,I){let V=Math.hypot(15.3,5.4),J=((y-11.5)*15.3+(B- -7.7)*5.4)/(V*V),q=-5.4/V,W=15.3/V,U=(y-11.5)*q+(B- -7.7)*W+2.5*(I(p,w)-.5),te=Wa(-1,1.5,U)*(1-Wa(4,14,U))*Wa(-.1,.1,J)*(1-Wa(.92,1.12,J));Q*=1-.52*te}let F=Math.min(1,Math.max(0,.5+(Q-1)/.84));d[i*4+1]=Math.round(Math.min(c[i]/6,1)*255),d[i*4+2]=Math.round(F*255),d[i*4+3]=Math.round((.5+h[i]/16)*255)}let E=new Go(d,o,o,ko,lo);E.magFilter=Vt,E.minFilter=Vt,E.generateMipmaps=!1,E.wrapS=E.wrapT=Aa,E.flipY=!1,E.needsUpdate=!0;let x=new Et(r-.5*l,a-.5*f,o*l,o*f),b=ud([Oa,Ua,Ac]);return{tex:E,wear:b,uniforms:{uTurf:{value:null},uBedTile:En.bed,uTread:{value:b.texture},uTreadFrame:{value:b.frame},uTreeFoot:{value:new ke(n.trunk?.[0]??-1e3,n.trunk?.[2]??-1e3)},uStoneFrame:{value:new Et},uStoneHalf:{value:new ke},uHomeFrame:{value:new Et},uHomeHalf:{value:new ke},uGround:{value:E},uGroundBox:{value:x}}}}function ml(e){let t=[];for(let n=0;n+1<e.length;n++){let o=e[Math.max(n-1,0)],r=e[n],a=e[n+1],l=e[Math.min(n+2,e.length-1)],f=Math.max(1,Math.ceil(Math.hypot(a[0]-r[0],a[1]-r[1])/.8));for(let m=0;m<f;m++){let u=m/f,A=u*u,c=A*u;t.push([0,1].map(s=>.5*(2*r[s]+(-o[s]+a[s])*u+(2*o[s]-5*r[s]+4*a[s]-l[s])*A+(-o[s]+3*r[s]-3*a[s]+l[s])*c)))}}return t.push(e[e.length-1]),t}var pl=e=>e.slice(1).reduce((t,n,o)=>t+Math.hypot(n[0]-e[o][0],n[1]-e[o][1]),0),Oa=ml(hd),Ua=ml(pd),Ac=ml(md),pw=pl(Oa),gw=pl(Ua),vw=pl(Ac),Er=ed,Yn=dr+`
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
`;var Lo={half:55,near:200,far:700},vd={tan:.012,max:.5},uc=e=>e.toFixed(4),Hs="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",yd=`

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
 float shK=4096./uShSize.x,texM=${uc(2*Lo.half)}/uShSize.x,rFar=${uc(vd.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${uc(Lo.far-Lo.near)}*${uc(vd.tan)}/texM;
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
`,xo=Er+dr+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${yd}vec3 sceneShadeTint(float lit){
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
`,tv=`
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
`,xd="vec3(.97815,0.,.20791)",Ns=`
#ifdef SHADE_AT_POINTS
${Er}
uniform sampler2D uShMap; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${yd}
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
`;function rn(e,t,n,o,{wind:r=!1,turf:a=!1,glass:l=!1,roof:f=!1,bark:m=!1,soft:u=!1,stiff:A=!1,skim:c=!1,trim:s=!1,leafy:h=!1,houseCentre:d=null,bank:g=null,ground:v=null}={}){let I=!!e.userData.glints,E=e.onBeforeCompile,x=e.customProgramCacheKey.bind(e);e.onBeforeCompile=b=>{E(b),(a||m||s)&&(b.uniforms.uGardenBrush=po()),f&&(b.uniforms.uLimeTile=En.lime),b.vertexShader=b.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(b.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s&&(b.uniforms.uHouseCentre={value:d},b.uniforms.uTimber=Wo()),a&&v&&Object.assign(b.uniforms,v.uniforms),a&&v&&g&&Object.assign(b.uniforms,{uSea:g.level,uBankTime:g.time});let w=c&&g;w&&Object.assign(b.uniforms,{uSkimSea:g.level,uSkimTime:g.time});let p=a&&v&&!r;b.vertexShader=(p?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+Hs+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(f?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+b.vertexShader.replace("#include <project_vertex>",`${f?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${f?".012":c?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${A?"+uSceneSun*.9":""},1.);`}
   ${p?`{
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
`+tv+ov+b.fragmentShader);let i=a&&v?`uniform mat4 uShMatrix;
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
   ${a||m||h||I?"":`shFaces=${f?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${f?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${a&&v?"apronShadow(vSceneGround)":c?"timberShadow()":m||A?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${a?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${a&&v?"outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${a&&v&&g?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${xd})*sign(dot(sceneKey,${xd}))*(1.-smoothstep(9.,18.,away))*step(1.5,vCloth.w);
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
    ${uo.has("house")?rd:"outgoingLight*=1.-.22*roofFar*(1.-smoothstep(.0,.13,fract(v/.95)));"}

    ${ad}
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
   ${w?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,C=l?"vec2 q = vGlassUv;":"#include <opaque_fragment>";b.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(s?Oo+" uniform vec3 uHouseCentre;":"")+(f?" varying vec3 vRoofLocal, vSlopeNormal;"+ki+Vr+Qi+LA:"")+`
`+xo+(a&&v?Yn:"")+(a&&v&&g?eu:"")+(w?fd:"")+i+y+b.fragmentShader.replace(C,B+C)},e.customProgramCacheKey=()=>x()+"-scene-light-v713-"+(f?"hw-":"")+(A?"stiff-":"")+(c?"skim-":"")+(h?"leafy-":"")+(I?"glints-":"")+[r,a,l,f,m,u,s,!!v,!!(a&&v&&g)].join("-"),e.needsUpdate=!0}function wd(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var Ed=xo.slice(xo.indexOf("vec3 sceneTurfTint("),xo.indexOf("float sceneFacing("));var{sin:qa,cos:Va,PI:gl,abs:bd,max:Ps,sqrt:Bd}=Math,nv=2*gl,rv=(e,t=.04)=>.5*(e+Bd(e*e+t));function Id({lobes:e,deep:t,lean:n=0,off:o,big:r}){let a=r?[0,1,2,3].map(l=>{let f=e[0]+l*1.62+.5*qa(e[1]+l*2),m=l?.16+.34*bd(qa(e[2]+l*1.7)):.93,u=Bd(1-m*m);return[u*Va(f),m,u*qa(f),(l?.84:.93)+.08*qa(e[1]*3+l*2.3)]}):[];return(l,f)=>{let m=Va(f),u=qa(f),A=r?.86:.92,c=Ps(0,m)**A,s=1+t[0]*.7*Va(2*l+e[0])+.5*t[1]*Va(3*l+e[1]+u)+(r?t[2]*.5*Va(5*l+e[2]+2*u):0),h=c*Va(l)*s+o[0]*.6*Ps(0,u)*(1-Ps(0,u)**3),d=Math.sign(u)*bd(u)**A,g=c*qa(l)*s+o[1]*.6*Ps(0,u)*(1-Ps(0,u)**3);for(let[v,I,E,x]of a){let b=rv(h*v+d*I+g*E-x)*.8;h-=v*b,d-=I*b,g-=E*b}return[h,d*(1+n*h*.55),g]}}function Cd(e,t,n,o,r,a,l=1){let f=(A,c,s)=>r(...e(A,c),s);for(let A=0;A<n;A++)for(let c=0;c<t;c++)f((c+A%2*.5)/t*nv,-.34+(gl/2+.34)*(A/n)**l,A);f(0,gl/2,n);for(let A=0;A+1<n;A++)for(let c=0;c<t;c++){let s=(c+1)%t,h=o+A*t;A%2?a.push(h+c,h+t+c,h+t+s,h+c,h+t+s,h+s):a.push(h+c,h+t+c,h+s,h+s,h+t+c,h+t+s)}let m=o+(n-1)*t,u=o+n*t;for(let A=0;A<t;A++)a.push(m+A,u,m+(A+1)%t)}var dc=`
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
`;var{abs:Ka,min:Jt,max:Kr,sqrt:Sd}=Math,Mn={x:2.229,z:1.014,w:1.4,d:.62},hc=Mn;function Co(e,t,n,o){let r=Kr(Ka(e)-n,0),a=Kr(Ka(t)-o,0);return Sd(r*r+a*a)}function av(e,t){let{x:[n,o],z:[r,a]}=mt,l=Co(e-(n+o)*.5,t-(r+a)*.5,(o-n)*.5,(a-r)*.5),f=Co(e-hc.x,t-hc.z,hc.w*.5+.045,hc.d*.5+.048),m=Co(e-1.466,t+8.19,.94,.54),u=.048+Co(e-1.466,t+8.708,1.036,.298),A=Jt(Ka(e+1.921),Ka(e-5.838)),c=.074+Co(A,t-.927,.524,.208);return Jt(l,f,m,u,c)}function Ya(e,t,n,o){if(!o||e<-9||e>-2||n<-11||n>-5)return 0;let r=o[0]*e+o[8]*n+o[12]-1.466,a=o[2]*e+o[10]*n+o[14]+8.38,l=Jt(1,Co(r,a,1.04,.485)/.53);return Jt(0,.026-(t+o[13]))*(1-l*l*(3-2*l))}function Md(e,t,n,o,r,a,l,f){if(t>=.6)return Ya(e,t,n,o);let m=r(e,n);if(m>=.25)return 0;let u=m-t,A=Jt(1,(.25-m)/.1),c=A*A*(3-2*A);if(a){let s=1-.54*c;for(let h=l;h<l+2;h++){let d=a.getX(h),g=a.getZ(h),v=a.getY(h);(d*f.x)**2+(g*f.z)**2>.11**2||a.setXYZ(h,d*s,v+Jt(0,-.016/f.y-v)*c,g*s)}}return(u-Kr(.012,Jt(.023,u)))*c}function Yr(e,t,n,o){let r=1/0;if(n&&e>-16&&e<14&&t>-19&&t<14&&(r=av(n[0]*e+n[8]*t+n[12],n[2]*e+n[10]*t+n[14])),t>6&&t<22&&e>4&&e<17&&(r=Jt(r,.96*Kr(0,X1(e,t)))),t<-10&&e<0&&e>-17){let a=e+7.86,l=t+19.78;r=Jt(r,Co(.849*a+.529*l,.529*a-.849*l,.622,2.778))}if(e>18&&e<35&&t>-10&&t<6){let a=e-26.71,l=t+2.185,f=Ka(.788*a+.6157*l),m=Ka(.6157*a-.788*l);r=Jt(r,Co(f-.882,m-.338,.112,.111),.249+Co(f,m,.954,.37))}if(e>2&&e<21&&t>-15&&t<0&&(r=Jt(r,Co(e-8.956,t+8.255,.109,.105),Co(e-14.102,t+7.162,.109,.105))),o&&e>34){let a=e-o.x,l=t-o.z;r=Jt(r,Co(a,l,.27,.75),Co(a-o.rug.f,l-o.rug.r,o.rug.halfF+.03,o.rug.halfR+.03),Co(a-o.creel.f,l-o.creel.r,.34,.34))}return r}function vl(e,t){return .5+.31*Math.sin(2.32*e+2.83*t+.41*Math.sin(1.1*t-.3*e))+.19*Math.sin(4.17*e-5.16*t)}function Qd(e,t,n,o,r){let a=e.attributes.position,l=e.attributes._height??e.attributes._height4,f=o?.tex?.image,m=o?.uniforms.uGroundBox.value,u=f?.data,A=f?.width,c=f?.height,s=t.x,h=t.z;return(d,g,v,I,E,x=0)=>{let b=Yr(d,v,n,r),w=1/0;if(u&&g<.6){let k=(d-m.x)*A/m.z-1,z=(v-m.y)*c/m.w-1,R=Math.floor(k),T=Math.floor(z),D=k-R,Q=z-T;if(R>=0&&R<A-1&&T>=0&&T<c-1){let N=4*(R+T*A)+3,F=N+4*A,_=u[N]+(u[N+4]-u[N])*D,L=u[F]+(u[F+4]-u[F])*D,P=8-(_+(L-_)*Q)*(16/255);if(P<2.3){if(P<.044)return 0;let H=Xi(d,v),G=vl(d,v),O=.075+.403*H-(.6-.36*H)*G,V=P-O;if(V<.133)return 0;b=Jt(b,V*(.85+.15*Jt(1,V/.75))),w=.22+.205*G+.54*P}else b=Jt(b,P)}}if(b<.035)return 0;if(b>5.84||(b-.39)*x>.68)return 32767;let p=0,i=0;for(let k=I;k<I+E;k++){let z=a.getX(k)*s,R=a.getZ(k)*h;p=Kr(p,z*z+R*R),i=Kr(i,l.getX(k))}let y=Sd(p),B=.367*i,C=b-.022,S=y+B,M=C<S?C/S:(C-B)/Kr(1e-4,y);return w<1/0&&(i>w&&(M=Jt(M,w/i)),i*Jt(1,M)<.115)||M<.081?0:Jt(32767,Math.floor(M*(32767/8)))}}var{smoothstep:jr}=Ct,xl=[];for(let[e,t]of[Oa,Ua,Ac].entries()){let n=0;for(let o=1;o<t.length;o++){let[r,a]=t[o-1],l=t[o][0]-r,f=t[o][1]-a,m=Math.hypot(l,f);xl.push({x:r,z:a,along:n,route:e,len:m,u:l/m,v:f/m}),n+=m}}function kd(e,t){let n=t===1?1:jr(e,1.14,2.4),o=t===0?jr(e,13,16):t===1?jr(e,14,16):jr(e,10,12);return n*(1-o)}function sv(e,t){let n=2,o,r,a;for(let c of xl){let s=e-c.x,h=t-c.z;if(Math.abs(s)>2||Math.abs(h)>2)continue;let d=s*c.u+h*c.v,g=h*c.u-s*c.v,v=Math.max(0,Math.min(d,c.len)),I=(d-v)**2+g*g;I>=n||(n=I,o=c,r=v,a=g)}if(!o)return 0;let l=o.route,f=o.along+r,m=Math.abs((a<0?-1:1)*Math.sqrt(n)-fc(f,l))/Ga(f,l),u=1-jr(m,.22,1.13),A=jr(m,.75,1.16)*(1-jr(m,1.16,1.86));return kd(f,l)*(-.072*u+A*(.023+.012*Math.sin(f*4.3)))}function iv(e,t,n,o){e.updateWorldMatrix(!0,!1);let r=e.geometry,a=r.attributes.position,l=r.index.array,f=e.matrixWorld,m=new $(0,1,0).transformDirection(f),u=new $().setFromMatrixScale(f);if(m.y<.999)throw Error("Expected upright island");let A=new Float32Array(a.count*3),c=new Uint8Array(a.count),s=new $,h=new Map;for(let d=0;d<a.count;d++){if(s.fromBufferAttribute(a,d).applyMatrix4(f),s.y<.09&&s.y>-.04){let g=j1(n,s.x,s.y,s.z,o);g!==s.y&&(a.setY(d,a.getY(d)+(g-s.y)/u.y),s.y=g)}if(s.x>-12&&s.x<28&&s.z>-19&&s.z<16&&s.y>.14){let g=sv(s.x,s.z)+Ya(s.x,s.y,s.z,t);g!==0&&(a.setY(d,a.getY(d)+g/u.y),s.y+=g,c[d]=1)}n&&s.y<.17&&s.y>-.058&&(s.z>13&&s.z<18&&s.x>8&&s.x<14||s.z<-16&&s.z>-21&&s.x>-11&&s.x<-6)&&(c[d]=1),s.toArray(A,d*3)}a.needsUpdate=!0;for(let d=0;d<l.length;d+=3){if(!(c[l[d]]||c[l[d+1]]||c[l[d+2]]))continue;let g=3*l[d],v=3*l[d+1],I=3*l[d+2],E=A[g],x=A[g+2],b=A[v]-E,w=A[v+2]-x,p=A[I]-E,i=A[I+2]-x,y=b*i-w*p;if(Math.abs(y)<1e-7)continue;let B={i:g,j:v,l:I,x:E,z:x,u:b,v:w,a:p,b:i,det:y};for(let C=Math.floor(E+Math.min(0,b,p));C<=E+Math.max(0,b,p);C++)for(let S=Math.floor(x+Math.min(0,w,i));S<=x+Math.max(0,w,i);S++){let M=128*C+S;h.has(M)||h.set(M,[]),h.get(M).push(B)}}return(d,g)=>{for(let v of h.get(Math.floor(d)*128+Math.floor(g))||[]){let I=d-v.x,E=g-v.z,x=(I*v.b-E*v.a)/v.det,b=(E*v.u-I*v.v)/v.det;if(x>=-1e-5&&b>=-1e-5&&x+b<=1.00001){let w=A[v.i+1],p=A[v.j+1]-w,i=A[v.l+1]-w;return{y:w+x*p+b*i,sx:(p*v.b-i*v.v)/v.det,sz:(i*v.u-p*v.a)/v.det}}}}}function Rd([e,t,n],o){let r=Math.atan2(n,e),a=1+.075*Math.cos(3*r+o)+.035*Math.cos(5*r+2.3*o);return[e*a,t>0?t**.34*(1+.1*Math.sin(2.1*e+o)*Math.cos(1.7*n-o)):t,n*a]}function cv(e,t=.022){let n=0;for(let o of[.12,.35,.7])for(let r=0;r<16;r++)n=Math.max(n,e(r/16*2*Math.PI,o)+.007);return Math.min(t,n)}function Td(e,t,n,o){let r=iv(e,t,n,o),a=1366,l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,f=[],m=[],u=[],A=[],c=[],s=new lt,h=0;function d(x,b,w,p,i,y,B,C=!1){let S=r(x,b);if(!S||Math.abs(S.sx)+Math.abs(S.sz)>.65)return;s.set(B);let M=Math.cos(i),k=Math.sin(i);for(let P=0,H=1+5*(w>.12?9:6);P<H;P++)l();let z=Math.imul(Math.round(x*991),73856093)^Math.imul(Math.round(b*991),19349663)|1,R=()=>(z=Math.imul(z,1664525)+1013904223>>>0)/4294967296,T=w>.12,D=T?22:w>=.049?13:7,Q=T?6:w>=.049?4:2,N=f.length/3,F=++h*.618034%1,_=Id({lobes:[R()*6.28,R()*6.28,R()*6.28],deep:[.05+.09*R(),.03+.05*R(),.04*R()],lean:(R()-.5)*.5,off:[(R()-.5)*.3,(R()-.5)*.3],big:T}),L=6.28*F;C&&(S.y+=cv((P,H)=>{let[G,O,V]=Rd(_(P,H),L),J=M*w*G-k*p*V,q=k*w*G+M*p*V,W=r(x+J,b+q);return W?W.y-(S.y+S.sx*J+S.sz*q+y*O):-1})),Cd(C?(P,H)=>Rd(_(P,H),L):_,D,Q,N,(P,H,G,O)=>{let V=M*w*P-k*p*G,J=k*w*P+M*p*G,q=S.y+S.sx*V+S.sz*J,W=O===0?r(x+V,b+J):null;f.push(x+V,W?Math.min(W.y,q)-.012-.05*w:q+y*H,b+J),m.push(s.r,s.g,s.b),A.push(C?-w:w),c.push(F,C?1-Math.max(0,Math.cos(-.34+(Math.PI/2+.34)*(O/Q)**.62)):H)},u,C?.62:1)}let g=[11310198,12493958,12034437,9865077,14401427,11702640];for(let x of xl){let b=l()*x.len,w=x.along+b,p=x.route;if(kd(w,p)<.78||l()<.25)continue;let i=l()<.5?-1:1,y=fc(w,p)+i*Ga(w,p)*(.62+l()*.51),B=x.x+x.u*b-x.v*y,C=x.z+x.v*b+x.u*y,S=Math.atan2(x.v,x.u),M=l()<.39?.122+l()*.1:.052+l()*.05;d(B,C,M*1.12,M*(.8+.26*l()),S+l()*2-1,.009+.055*M,g[Math.floor(l()*5)],!0)}let v=new et;v.setAttribute("position",new Ye(f,3)),v.setAttribute("color",new Ye(m,3)),v.setAttribute("girth",new Ye(A,1)),v.setAttribute("worn",new Ye(c,2)),v.setIndex(u),v.computeVertexNormals();let I=new Ce(v,new bt({vertexColors:!0,side:ot}));I.name="path_shale";let E=I.material;return E.customProgramCacheKey=()=>"worn-path-v761",E.onBeforeCompile=x=>{x.uniforms.uGardenBrush=po(),x.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn,vWornAt,vWornN;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vWorn=vec3(worn,girth);vWornAt=position;vWornN=normal;`),x.fragmentShader=dr+`varying vec3 vWorn,vWornAt,vWornN;
`+dc+x.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(v)*vec3(1.16,1.,.76),.45)*k,.74*up); }`)},I}function Dd(e,t,n,o,r){let a=[],l=[],f=[],m=[],u=[-1,1],A=2477,c=()=>(A=Math.imul(A,1664525)+1013904223>>>0)/4294967296;function s(h,d){let g=Xi(h,d),v=vl(h,d);if(g>.46||c()+.92*g>1.13*v-.28||Yr(h,d,n,o)<.63)return;let I=e(h-.18,d)-e(h+.18,d),E=e(h,d-.18)-e(h,d+.18),x=Math.atan2(E,I),b=x+.8*(c()-.5),w=Math.cos(x),p=Math.sin(x),i=.62+.25*v+.36*c(),y=new lt(6260064),B=new lt(13752944).lerp(new lt(10009956),c());for(let C=0;C<4;C++){let S=b+(C-1.5)*.69+.46*(c()-.5),M=Math.cos(S),k=Math.sin(S),z=(c()-.5)*.11,R=.039+.043*(C%2),T=h-w*R-p*z,D=d-p*R+w*z,Q=e(T,D)-.017,N=i*(.094+.097*c()),F=i*(.154+.184*c()),_=i*(.009+.007*c()),L=(.95+.2*c())*N,P=Math.min(.57,Math.sqrt(2.2*L)),H=B.clone().multiplyScalar(.85+.32*c()),G=y.clone().lerp(H,.26),O=y.clone().lerp(H,.61),V=a.length/3,J=C%2?.6:-.6,q=(W,U,te,oe,ae)=>{let ee=te+J*W*(1-ae)*.28;a.push(T+M*W-k*ee,Q+U+J*te,D+k*W+M*ee);let X=te<0?.89:1.06;l.push(oe.r*X,oe.g*X,oe.b),f.push(T,Q,D,ae*P)};for(let W of u)q(0,0,W*_*.12,y,0);for(let W of u)q(.23*F,.41*N,W*_*.89,G,.33);for(let W of u)q(.56*F,.755*N,W*_*.53,O,.66);q(F,L,0,H,1);for(let W=V;W<V+4;W+=2)m.push(W,W+2,W+1,W+1,W+2,W+3);m.push(V+4,V+6,V+5)}}if(r){let{N:h,x0:d,z0:g,cw:v,ch:I,h:E}=r,x=.0225;for(let b=0;b<h-1;b++)for(let w=0;w<h-1;w++){let p=w+h*b,i=E[p],y=E[p+1],B=E[p+h],C=d+(w+.5)*v,S=g+(b+.5)*I;i<x!=y<x&&s(C+v*(x-i)/(y-i),S),i<x!=B<x&&s(C,S+I*(x-i)/(B-i))}}return Gs(a,l,f,m,t,"path_grass")}function Gs(e,t,n,o,r,a,l=null){let f=new et;f.setAttribute("position",new Ye(e,3)),f.setAttribute("color",new Ye(t,3)),f.setAttribute("baseAndT",new Ye(n,4)),f.setIndex(o);let m=new Float32Array(e.length);for(let c=1;c<m.length;c+=3)m[c]=1;f.setAttribute("normal",new we(m,3));let u=new bt({side:ot,vertexColors:!0});u.customProgramCacheKey=()=>l?"verge-near":"verge",u.onBeforeCompile=c=>{c.fragmentShader&&(c.fragmentShader=c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
${l?`      transformed=mix(transformed,base,smoothstep(${l[0].toFixed(1)},${l[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let A=new Ce(f,u);return A.name=a,A}var{sin:jn,cos:Jr,PI:zd,hypot:lv,sqrt:fv}=Math,yl=2*zd,Av=[20,27],uv=[[0,.16,1,.06,.26],[0,.4,1,.02,.34],[0,.43,1,.1,.2],[0,.6,-1,.04,.32],[0,.73,1,.04,.28],[1,.16,-1,.04,.26],[1,.36,1,.04,.32],[1,.4,1,.12,.18],[1,.62,-1,.04,.3],[1,.8,1,.06,.26]];function dv([e,t,n,o]){let r=e?Ua:Oa,a=Math.min(r.length-2,Math.floor(t*(r.length-1))),l=r[a],f=r[a+1],m=lv(f[0]-l[0],f[1]-l[1])||1,u=n*(Ga(t*18,e)*.92+.2+o);return[l[0]-(f[1]-l[1])/m*u,l[1]+(f[0]-l[0])/m*u]}var wl=[[0,0],[.4,.34],[.47,.7],[.25,.98],[0,.84],[-.25,.98],[-.47,.7],[-.4,.34]];function _d(e,t,n=()=>!1,o=!1){let r=764,a=()=>{r=r+1831565813|0;let d=Math.imul(r^r>>>15,1|r);return d=d+Math.imul(d^d>>>7,61|d)^d,((d^d>>>14)>>>0)/4294967296},l=[],f=[],m=[],u=[],A=(d,g,v,I,E,x)=>(l.push(d,g,v),f.push(...I),m.push(...E,x),l.length/3-1),c=0,s=0;for(let d of uv){let[g,v]=dv(d),I=d[4],E=Math.round(I*I*(o?520:1050));for(let x=0;x<E;x++){let b=fv((x+.5)/E),w=x*2.39996+.5*a(),p=1+.22*jn(3*w+g)+.12*jn(5*w+v),i=g+I*b*p*Jr(w)*1.2,y=v+I*b*p*jn(w),B=e(i,y);if(B==null||B<.1||n(i,y,.06))continue;let C=b<.8&&a()<.035,S=(C?.17:.026+.105*(1-b*b))*(.8+.4*a()),M=[i,B,y],k=a()*yl,z=.86+.28*a(),R=a()<.1?1:0,T=.035*Jr(k),D=.035*jn(k),Q=i+T,N=B+S,F=y+D,_=A(i-.0022*jn(k),B-.01,y+.0022*Jr(k),[.05,.11,.035],M,0),L=A(i+.0022*jn(k),B-.01,y-.0022*Jr(k),[.05,.11,.035],M,0),P=A(Q,N,F,[.17,.3,.09],M,.5);if(u.push(_,L,P),C){s++;let q=.0125,W=3,U=7,te=l.length/3;for(let oe=0;oe<=W;oe++)for(let ae=0;ae<U;ae++){let ee=oe/W*zd*.92,X=ae/U*yl+oe*.45,Z=q*jn(ee+.06)*(1+.2*((ae+oe)%2)),se=oe/W;A(Q+Z*Jr(X),N+q*(1-Jr(ee))-.004,F+Z*jn(X),[.52+.28*se,.42+.32*se,.36+.26*se],M,.5)}for(let oe=0;oe<W;oe++)for(let ae=0;ae<U;ae++){let ee=te+oe*U+ae,X=te+oe*U+(ae+1)%U;u.push(ee,X,ee+U,X,X+U,ee+U)}continue}c++;let H=(.036+.017*a())*(1-.18*b),G=.1+.22*a(),O=[.115*z,.285*z,.08*z],V=[(.205+.07*R)*z,.425*z,(.11-.02*R)*z],J=[.4*z,.56*z,.25*z];for(let q=0;q<3;q++){let W=k+q/3*yl+.12*(a()-.5),U=Jr(W),te=jn(W),oe=(X,Z,se,Ae)=>A(Q+H*(U*Z-te*X),N+H*se,F+H*(te*Z+U*X),Ae,M,.5),ae=l.length/3,ee=oe(0,.52,G*.52-.1,J);for(let[X,Z]of wl)oe(X,Z,G*Z+.22*Math.abs(X)-.16*Z*Z,Z<.05?O:V);for(let X=0;X<wl.length;X++)u.push(ee,ae+1+X,ae+1+(X+1)%wl.length)}}}let h=Gs(l,f,m,u,t,"path_clover",Av);return h.userData.leaves=c,h.userData.heads=s,h}var{min:gc,max:hv,abs:ja,sin:mc,cos:pc,sqrt:Ld,PI:Fd}=Math,mv=.62;function Hd(e,t){return ja(e-Mn.x)<Mn.w/2+.2&&t>0||ja(e-1.466)<1.16&&t<-7?0:t>0&&gc(ja(e+1.921),ja(e-5.838))<.62?.55:1}function Nd(e,t,n,o=!1){let r=[],a=[],l=[],f=[],m=new je().fromArray(n).invert(),u=4127,A=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,c=new $,s=new $,h=[new lt(6063680),new lt(10011234)],d=[new lt(7310652),new lt(11979872)],g=[new lt(9075524),new lt(15519882)];function v(i,y,B,C,S,M,k,z,[R,T],D){let Q=r.length/3,N=-S,F=C,_=.86+.28*A(),L=(G,O)=>{let V=z*G*G,J=k*O*(G<.01?.45:1),q=R.clone().lerp(T,G**1.2);r.push(i+C*V+N*J,y+M*G*(1-.13*G*z/M),B+S*V+F*J);let W=_*(O<0?.9:1.05)*(.78+.22*gc(1,G*2.4));a.push(q.r*W,q.g*W,q.b*W),l.push(i,y,B,G*D)},P=o?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[G,O]of P)L(G,-O),L(G,O);L(1,0);let H=Q+P.length*2-2;for(let G=Q;G<H;G+=2)f.push(G,G+2,G+1,G+1,G+2,G+3);f.push(H,H+2,H+1)}let{x:[I,E],z:[x,b]}=mt;for(let[i,y,B,C,S,M,k]of[[I,b,1,0,0,1,E-I],[I,x,1,0,0,-1,E-I],[I,x,0,1,-1,0,b-x],[E,x,0,1,1,0,b-x]])for(let z=-.04;z<k+.04;z+=.06+.085*A()){let R=.5+.5*mc(z*2.1+i*3+y)*pc(z*.83+y*2+1),T=.015+.1*A()*A(),D=i+B*z+S*T,Q=y+C*z+M*T,N=Hd(D,Q),F=A()>.34+.8*R,_=A()<.13,L=A()<.1,P=A();if(!N)continue;c.set(D,0,Q).applyMatrix4(m);let H=e(c.x,c.z)+Ya(c.x,e(c.x,c.z),c.z,n)-.03,G=F?.1+.07*A():N*(.17+.28*R*(.45+.55*A())),O=o||F?3:_?4:5;for(let V=0;V<O;V++){let J=((V+.5)/O-.5)*Fd*.92+(A()-.5)*.35,q=S*pc(J)+B*mc(J),W=M*pc(J)+C*mc(J);s.set(q,0,W).transformDirection(m);let U=L&&V===1,te=G*(U?1.45:.62+.55*A())*(_?.62:1),oe=U?.0045:_?.03+.014*A():.014+.013*A();v(c.x+(A()-.5)*.05*s.z,H,c.z-(A()-.5)*.05*s.x,s.x,s.z,te,oe*(o?_?.8:1.25:1),te*(U?.22:_?.95:.34+.5*A()),U?g:P+.3*A()>.58?d:h,gc(.42,Ld(hv(.02,te))*.62))}}for(let[i,y,B,C,S,M,k]of[[I,b,1,0,0,1,E-I],[I,x,1,0,0,-1,E-I],[I,x,0,1,-1,0,b-x],[E,x,0,1,1,0,b-x]]){let z=Math.round(k*(o?30:34));for(let R=0;R<z;R++){let T=-.5+(k+1)*A(),D=.1+mv*A(),Q=i+B*T+S*D,N=y+C*T+M*D,F=2*Fd*A(),_=A(),L=A(),P=A();if(!Hd(Q,N)||M>0&&ja(Q-Mn.x)<Mn.w/2+.4+.5*D||M<0&&ja(Q-1.466)<1.3)continue;c.set(Q,0,N).applyMatrix4(m);let H=e(c.x,c.z),G=H+Ya(c.x,H,c.z,n)-.03,O=(.13+.17*L)*(.7+.55*D);s.set(pc(F),0,mc(F)),v(c.x,G,c.z,s.x,s.z,O,(.015+.014*L)*(o?1.4:1),O*(.25+.45*P),_>.55?d:h,gc(.42,Ld(O)*.62))}}let w=Gs(r,a,l,f,t,"wall_grass"),p=w.geometry.index;return w.userData.lod={near:p,far:new we(new p.array.constructor(0),1),on:"near"},w}var Pd=`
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
`;var pv=uo.has("house"),Gd={front:4.24,rear:4.28};function Wd(e,t,n,o,r,a,l){let f=u=>new t.Color(...u.map(A=>A/255)).convertSRGBToLinear(),m={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:f(n.lit_srgb)},uFrontLit:{value:f(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:f(n.shade_srgb)},uRearShade:{value:f(n.rear_shade_srgb)},uPlasterMedian:{value:f(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:f([127,128,110])},uPlasterSun:o,uPlasterLive:l,uLimeTile:En.lime,uShMatrix:r.matrix,uShMap:r.map,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:nn.rect,uHwOpenSpan:nn.span,uHwOpenNo:nn.no,uHwOpenKind:nn.kind};e.onBeforeCompile=u=>{Object.assign(u.uniforms,m),u.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+ki+Qi+Vr+od+Fa+Pd+a.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+u.fragmentShader.replace("#include <opaque_fragment>",`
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

      ${nd}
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
      ${pv?`{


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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var gv={z:.958,top:4.55},vv={z:.99,top:4.538};function Od({v:e,tri:t,rod:n,grain:o,mark:r}){let a=Fn[0],l=(a.x[0]+a.x[1])/2,f=9794382,m=7096885,u=5850422,A=12161886,c=(v,I,E,x,b)=>{t(v,I,E,b),t(v,E,x,b)};function s(v,I,E,x,b,w,p,i,y,B,C=!1){let S=z=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([R,T])=>{let D=R*b/2,Q=T*w/2,N=v(I+D,E+Q,x+z);return N.uv=C?[Q+E,D+I+z,.8]:[D+I,Q+E+z,.8],N}),M=S(0),k=S(p);o(z=>z.uv),c(...k,i),c(...M.slice().reverse(),y);for(let z=0;z<4;z++){let R=(z+1)%4;c(M[z],M[R],k[R],k[z],z===2?B:y)}o(null)}function h(v,I){let E=-6.91+.558*I,x=4.218,b=.683*I,w=(M,k=0)=>{let z=.043-k;return[v(E-z,x+k,M),v(E+z,x+k,M),v(E+z,x+.144,M),v(E-z,x+.144,M)]},p=w(.01),i=w(.244),y=w(.25,.005);for(let M of[0,1,3]){let k=(M+1)%4;o(z=>[z.z+b,(M?z.y:z.x)+.59*b,.8]),c(p[M],p[k],i[k],i[M],m),c(i[M],i[k],y[k],y[M],f)}let B=.33*Math.sin(I*2.64);o(M=>{let k=M.x-l-E,z=k/.038+B;return[b+1.6*k,.37*b+.87*(M.y-x)-.016*z*z,.9]});let C=y[0],S=y[3];for(let M=1;M<=4;M++){let k=y[0].clone().lerp(y[1],M/4),z=y[3].clone().lerp(y[2],M/4);c(C,k,z,S,f),C=k,S=z}o(null)}function d(){let v=(p,i,y)=>e(l+p,i,a.hinge[1]+y),E={x:l+-1.11,z:a.hinge[1]+.235,plate:r()};s(v,-1.11,1.58,.031,.094,.224,.052,u,4470061,A),E.arm=r(),n(v(-1.11,1.65,.054),v(-1.11,1.7,.235),.015,u),n(v(-1.11,1.7,.235),v(-1.11,1.636,.235),.012,A);let x=(p,i,y)=>v(-1.11+y*Math.cos(p*Math.PI/3),i,.235+y*Math.sin(p*Math.PI/3)),b=[[1.274,.005],[1.315,.083],[1.335,.094],[1.55,.115],[1.568,.141],[1.636,.034],[1.656,.023]];function w(p,i){for(let y=p;y<i;y++){let[B,C]=b[y],[S,M]=b[y+1];for(let k=0;k<6;k++)c(x(k,B,C),x(k,S,M),x(k+1,S,M),x(k+1,B,C),[u,A,k%2?16764800:16770722,u,7823428,A][y])}}E.hood=r(),w(3,6),E.glass=r(),w(2,3),E.cage=r();for(let p=0;p<6;p++)n(x(p,1.33,.095),x(p,1.556,.122),.007,u);E.foot=r(),w(0,2),E.end=r();for(let p=0;p<23;p++)h(v,p);return g(e,gv),E}function g(v,{z:I,top:E}){let x=-5.355,b=0;for(;x<8.285;){let w=Math.min(.36+.13*(.5+.5*Math.sin(b*2.39)),8.285-x),p=E+.006*Math.sin(b*1.73),i=.004*Math.sin(b*3.1+.6);s(v,x+w/2,(p+E-.08)/2,I-.03+i,w+.001,p-E+.08,.03,[10324588,10982517,9732452][b%3],8219731,11574396),x+=w,b++}s(v,1.465,E-.041,I-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:d,rear:()=>g((v,I,E)=>e(2.93-v,I,-7.025-E),vv)}}function Ud(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),r=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>r&&o>4.3&&e.setY(t,r)}}var Jn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Ja={v:.508,height:.056,run:.42};function qd(e){let{position:t,uv:n}=e.attributes,o=e.index,r=new Set,a=new Set;for(let f=0;f<o.count;f+=3){let m=[o.getX(f),o.getX(f+1),o.getX(f+2)],u=m.every(A=>(t.getX(A)<-4.95||t.getX(A)>7.87)&&t.getY(A)>4.3&&n.getY(A)>.74&&n.getY(A)<.775);m.forEach(A=>(u?r:a).add(A))}let l=0;for(let f of r)if(!a.has(f)){let m=t.getX(f),u=t.getY(f),A=t.getZ(f),c=u+.8167*Math.abs(A+3.5125)-8.057,s=Math.min(1,Math.max(0,m<0?-4.98-m:m-7.91)/.4);n.setXY(f,A*Ja.run,Ja.v+Ja.height*Math.min(1,Math.max(0,s>.9?.5+c*3.2:s*.5))),l++}return{count:l,shared:r.size-l}}function Vd(e){let{position:t,uv:n}=e.attributes,o=e.index,r=s=>{let h=t.getX(s),d=t.getY(s),g=t.getZ(s);return(h<Jn.x[0]||h>Jn.x[1])&&d>Jn.y[0]&&d<Jn.y[1]&&g>Jn.z[0]&&g<Jn.z[1]},a=s=>t.getX(s)>7.89&&t.getY(s)>.004&&t.getY(s)<.09&&t.getZ(s)>-5.85&&t.getZ(s)<-4.57,l=s=>t.getX(s)>7.88&&t.getX(s)<7.915&&t.getZ(s)>.705&&t.getZ(s)<.74&&t.getY(s)>3.9&&t.getY(s)<4.74,f=new Set,m=new Set,u=0,A=0;for(let s=0;s<o.count;s+=3){let h=[o.getX(s),o.getX(s+1),o.getX(s+2)];if(h.every(a)){for(let g=1;g<3;g++)o.setX(s+g,h[0]);u++}if(h.every(l)){for(let g=1;g<3;g++)o.setX(s+g,h[0]);A++}let d=h.every(r)?f:m;h.forEach(g=>d.add(g))}let c=0;for(let s of f)if(!m.has(s)){let h=t.getX(s),d=t.getY(s),g=t.getZ(s);n.setXY(s,(h+g)*Ja.run,Ja.v+Ja.height*(d-Jn.y[0])/(Jn.y[1]-Jn.y[0])),c++}return{count:c,shared:f.size-c,planks:u,ribbons:A}}function Kd(e,t,n,o,r,a=[]){let l=(p,i,y)=>new e.Vector3(p,i,y),f=[],m=[],u=[],A=[],c=null,s,h=null;function d(p,i,y,B){let C=new e.Color(B),S=f.length/3;h?.all&&h.push(S,S+1,S+2);for(let M of[p,i,y]){M.formNormal&&A.push([f.length/3,M.formNormal]),f.push(M.x,M.y,M.z);let k=M.formTint||C;m.push(k.r,k.g,k.b),c?u.push(...c(M)):u.push(0,0,0)}}function g(p,i,y,B){let C=i.clone().sub(p).normalize(),S=C.clone().cross(Math.abs(C.z)<.9?l(0,0,1):l(0,1,0)).normalize(),M=C.clone().cross(S),k=z=>S.clone().multiplyScalar(y*Math.cos(z*Math.PI/3)).addScaledVector(M,y*Math.sin(z*Math.PI/3));for(let z=0;z<6;z++){let R=k(z),T=k(z+1),D=p.clone().add(R),Q=i.clone().add(R),N=p.clone().add(T),F=i.clone().add(T);d(D,N,Q,B),d(N,F,Q,B),d(i,Q,F,B)}}function v(p,i){let y=new e.BufferGeometry;y.setAttribute("position",new e.Float32BufferAttribute(f,3)),y.setAttribute("color",new e.Float32BufferAttribute(m,3)),y.computeVertexNormals(),y.computeBoundingBox(),y.computeBoundingSphere();for(let[S,M]of A)y.attributes.normal.setXYZ(S,M.x,M.y,M.z);A.length=0;let B=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});if(p===r&&(y.setAttribute("mill",new e.Float32BufferAttribute(u,3)),B.customProgramCacheKey=()=>"painted-sills",B.onBeforeCompile=S=>{S.uniforms.uTimber=Wo(),S.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),S.fragmentShader=Oo+`varying vec3 vMill;
`+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          ${s?"if(vLantern.w<.5) ":""}diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)}),p!==r&&(B.userData.glints=!0),n(B),p===r&&s&&cc(B,s,!0),p!==r){let S=B.onBeforeCompile,M=B.customProgramCacheKey.bind(B);B.onBeforeCompile=(k,z)=>{S(k,z),k.fragmentShader=k.fragmentShader.replace("#include <opaque_fragment>",`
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
          #include <opaque_fragment>`)},B.customProgramCacheKey=()=>M()+"-lever-catch"}let C=new e.Mesh(y,B);return C.name=i,C.userData.doorHardware=p!==r,C.userData.houseWarp=!0,C.userData.keepPainted=!0,C.receiveShadow=!0,p.add(C),h&&(C.userData.broad=h),h=null,f.length=m.length=u.length=0,C}for(let[p,i]of[o,t].entries()){if(!i)continue;let y=Fn[p],B=y.x[1]-y.x[0],C=y.y[1]-y.y[0];h=[];let S=(M,k,z)=>l(y.x[0]+B*M,y.y[1]-C*k,z);for(let M of[!1,!0]){let F=function(P,H){let G,O=[];P.forEach(([J,q,W,U,te],oe)=>{let ae=P[Math.max(0,oe-1)],ee=P[Math.min(P.length-1,oe+1)],X=Math.atan2(ae[0]-ee[0],ee[2]-ae[2]),Z=l(ee[0]-ae[0],ee[1]-ae[1],k*(ee[2]-ae[2])),se=(ee[3]-ae[3])/Math.max(1e-4,Z.length());Z.normalize();let Ae=[],re=M?12947025:12883546;function he(ue){let Se=Math.max(0,Math.cos(ue-1.07));return new e.Color(re).multiplyScalar(te*(.6+.31*Math.sin(ue)+.66*Se**16+.26*Math.cos(3*ue+.5)**8))}for(let ue=0;ue<H;ue++){let Se=ue*2*Math.PI/H,Be=U*Math.cos(Se),xe=U*Math.sin(Se),Te=l(Q.x+J+Be*Math.cos(X),Q.y+q+xe,z+k*(W+Be*Math.sin(X)));if(oe>=9){let Me=l(Math.cos(Se)*Math.cos(X),Math.sin(Se),k*Math.cos(Se)*Math.sin(X));Te.formNormal=Me.addScaledVector(Z,-Me.dot(Z)-se).normalize(),Te.formTint=he(Se)}Ae.push(Te)}if(O.push([]),G)for(let ue=0;ue<H;ue++){let Se=f.length/3;oe===1&&(O[0][ue]=Se),O[oe][ue]=Se+1;let Be=(ue+1)%H,xe=oe>9?re:he((ue+.5)*2*Math.PI/H);U>0&&d(G[ue],Ae[ue],Ae[Be],xe),d(G[ue],Ae[Be],G[Be],xe)}G=Ae});let V=[1,9,13,15,17,20,P.length-1];for(let J=1;J<V.length;J++)for(let q=0;q<H;q+=6){let W=O[V[J-1]],U=O[V[J]],te=(q+6)%H;h.push(W[q],U[q],U[te],W[q],U[te],W[te])}},k=M?-y.side:y.side,z=M?y.inner:y.hinge[1],R=(P,H,G)=>S(P,H,z+k*G),T=M?9856308:10975296,D=M?4599331:6899249,Q=R(.823,.454,0),N=(P,H,G)=>{let[O,V]=[[-1,-.81],[-.68,-1],[.68,-1],[1,-.81],[1,.81],[.68,1],[-.68,1],[-1,.81]][P%8];return l(Q.x+O*(.023-H),Q.y+V*(.074-H)-.009,z+k*G)};h.all=!0;for(let P=0;P<8;P++){let H=N(P,0,.001),G=N(P+1,0,.001),O=N(P,.003,.005),V=N(P+1,.003,.005);d(H,G,O,T),d(O,G,V,P<3?D:T),d(O,V,R(.823,.454,.005),D)}h.all=!1,F([[0,0,0,.032,.32],[0,0,.006,.032,.37],[0,0,.009,.029,1.24],[0,0,.01,.026,.57],[0,0,.012,.025,1.15],[0,0,.014,.019,.68],[0,0,.017,.016,.45],[0,0,.021,.017,1.16],[0,0,.023,.013,.69],[0,0,.046,.012,.74],[-.003,0,.054,.012,.86],[-.009,.001,.061,.012,1],[-.018,.002,.064,.011,.87],[-.026,.003,.065,.013,1.22],[-.029,.003,.065,.013,.59],[-.034,.003,.065,.011,.86],[-.06,.001,.065,.012,1.08],[-.088,-.005,.065,.014,1],[-.106,-.007,.064,.014,.91],[-.117,-.006,.061,.013,.79],[-.124,-.004,.056,.011,1.1],[-.128,-.003,.05,.008,.79],[-.129,-.003,.046,0,.47]],24);for(let P of[.454-.052/C,.454+.069/C])g(R(.823,P,0),R(.823,P,.008),.005,T),g(R(.82,P-6e-4,.0082),R(.826,P+6e-4,.0082),72e-5,D);let _=.454+.044/C;g(R(.823,_,.005),R(.823,_,.006),.0058,2431252),d(R(.823,_,.006),R(.818,_+.007,.006),R(.828,_+.007,.006),2431252),h.all=!0;let L=[R(.5,.151,.009),R(.555,.198,.009),R(.5,.245,.009),R(.445,.198,.009)];for(let P=0;P<4;P++)g(L[P],L[(P+1)%4],.008,P<2?D:T);h.all=!1}h.all=!0;for(let M of[.17,.83]){let k=(R,T,D)=>S(R,M+T/C,y.hinge[1]+y.side*D),z=[[.011,-.034],[.083,-.034],[.235,-.014],[.253,-.024],[.284,0],[.253,.024],[.235,.014],[.083,.034],[.011,.034]];for(let R=0;R<z.length;R++){let T=z[R],D=z[(R+1)%z.length];d(k(.063,0,.017),k(...T,.014),k(...D,.014),R<4?6047028:5455405),d(k(...T,0),k(...D,0),k(...D,.014),3155234),d(k(...T,0),k(...D,.014),k(...T,.014),R<4?9729101:3155234)}h.all=!1;for(let R of[.061,.137,.25]){g(k(R,0,.014),k(R,0,.019),.011,5322530),g(k(R,0,.019),k(R,0,.023),.009,11700563),g(k(R,0,.023),k(R,0,.024),.0068,14858102);let T=.0028*Math.sin(38*R);g(k(R-.004,-T,.0241),k(R+.004,T,.0241),96e-5,5255716)}h.all=!0,g(k(.018,-.059,.016),k(.018,.059,.016),.015,4469796)}v(i,y.id+"_lever")}let I=p=>{let i=p.geometry.boundingBox;return i.max.x-i.min.x<i.max.z-i.min.z?"gable":i.min.z>-3.52?"front":"rear"},E=0;function x(p,i,y,{door:B,pair:C,wall:S,underEave:M,sunk:k=0}){let z=i/2,R=y/2,T=B?.092:.066,D=[4601385,11045210,7760717,11835493,5589042];function Q(L,P,H,G,O,V,J,q=D){let W=O/2,U=Math.min(.011,W*.42),te=[[-W,V],[-W,J-U],[-W+U,J],[W-U,J],[W,J-U],[W,V]],oe=++E*.381;function ae(Z){return te.map(([se,Ae])=>{let re=L?p(P+se,H+Z,Ae):p(P+Z,H+se,Ae);return re.boardUV=[Z+oe,se+Ae*.46+oe*.37,1],re})}let ee=ae((L?-1:1)*G/2),X=ae((L?1:-1)*G/2);c=Z=>Z.boardUV;for(let Z=0;Z<5;Z++)d(ee[Z],ee[Z+1],X[Z],q[Z]),d(X[Z],ee[Z+1],X[Z+1],q[Z]),Z>0&&Z<5&&(d(ee[0],ee[Z],ee[Z+1],6047541),d(X[0],X[Z],X[Z+1],7559744));c=null}let N=[3615524,7821113,5325358,8874305,4272676],F=z+(B?.006:-.025),_=2*(F+T);for(let L of[-1,1]){let P=L*(F+T/2);Q(!0,P,0,y,T,-.028,.053-k),Q(!0,L*(F+.008),0,y,.016,.049,.067,N);for(let H of[R-.072,.082-R])g(p(P,H,.05),p(P,H,.058),.007,5193004)}if(M)S==="front"?(Q(!1,0,R+.028,_,.056,-.026,.065),E+=2,Q(!1,0,R+.064,_+.056,.022,.008,.094,N)):(E+=3,Q(!1,0,R+.069,_+.104,.022,.008,.118,N));else{if(Q(!1,0,R+.031,_,.062,-.026,.064),Q(!1,0,R+.069,_+.044,.018,-.019,.077,N),Q(!1,0,R+.095,_+.106,.034,-.025,B?.16:.108),C&&Q(!0,0,0,y,.082,-.012,.063),B||C)return;Q(!1,0,R+.117,_+.119,.013,.008,.116,N)}for(let L of[-R*.685,R*.67]){let P=F-.011;g(p(P,L-.042,.071),p(P,L+.042,.071),.012,5784622),g(p(P,L+.028,.071),p(P,L+.043,.071),.013,12095838)}if(S==="front"){Q(!1,0,-R-.026,_,.055,-.026,.053);return}Q(!1,0,-R-.063,_-.071,.072,-.032,.054,N),Q(!1,0,-R-.015,_+.102,.049,-.036,.157),Q(!1,0,-R-.047,_+.067,.017,.021,.135,N);for(let L of[-1,1]){let P=L*(z-.053),H=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],G=J=>H.map(([q,W])=>p(P+J*.025,q-R,W)),O=G(-1),V=G(1);for(let J=1;J<O.length;J++)d(O[J-1],V[J-1],O[J],5323305),d(V[J],V[J-1],O[J],6769974),J>1&&(d(O[0],O[J-1],O[J],5654063),d(V[0],V[J-1],V[J],8480330))}}let b=Od({v:l,tri:d,rod:g,grain:p=>{c=p},mark:()=>f.length/3}),w={};for(let p of[...a].sort((i,y)=>I(i).localeCompare(I(y)))){let D=function(N,F,_,L,P){let H=_*.5,G=[[-L,-.003],[-L,P-.005],[-L*.65,P],[L*.65,P],[L,P-.005],[L,-.003]],O=G.map(([q,W])=>N?T(F+q,-H,W):T(-H,F+q,W)),V=G.map(([q,W])=>N?T(F+q,H,W):T(H,F+q,W)),J=N?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let q=0;q<5;q++)d(O[q],O[q+1],V[q],J[q]),d(V[q],O[q+1],V[q+1],J[q])},i=I(p),y=w[i]??={start:f.length/3,count:0};if(!y.count&&(i==="front"&&o||i==="rear"&&t)){i==="front"?s=b.porch():b.rear();let N=Fn[i==="front"?0:1];x((F,_,L)=>l((N.x[0]+N.x[1])/2+N.side*F,(N.y[0]+N.y[1])/2+_,N.hinge[1]+N.side*L),N.x[1]-N.x[0],N.y[1]-N.y[0],{door:!0,sunk:i==="rear"?.035:0})}let B=p.geometry.boundingBox,C=B.getCenter(l()),S=B.getSize(l()),M=S.z>S.x,k=M?l(Math.sign(C.x-1.47),0,0):l(0,0,Math.sign(C.z+3.52)),z=l(0,1,0).cross(k),R=Math.max(S.x,S.z),T=(N,F,_)=>C.clone().addScaledVector(z,N).addScaledVector(k,_).setY(C.y+F);g(T(-.038,.005,.036),T(.022,.005,.036),.009,6705206),g(T(.018,.005,.036),T(.03,.028,.04),.01,11962696),D(!0,0,.94*S.y,.016*R,.026),D(!1,0,.91*R,.009*S.y,.02);for(let N of[-1,1])D(!0,N*.452*R,.94*S.y,.012*R,.022),D(!1,N*.462*S.y,.92*R,.008*S.y,.023);i==="rear"&&C.y<2.4&&C.x>3?C.x<4.666&&x((N,F,_)=>T(N-R*.5,F,_),2*R,S.y,{pair:!0}):x(T,R,S.y,{wall:i,underEave:!M&&C.y>2.4}),y.count=f.length/3-y.start}f.length&&(v(r,"window_beads").userData.sashRanges=w)}var{sin:Ws,cos:vc,PI:El,max:Yd,sqrt:xv}=Math,xc=2*El;function Jd(e){let t=[],n=e()*xc,o=(a,l,f)=>{let m=xv(1-l*l);t.push([m*vc(a),l,m*Ws(a),f])};o(n,.9+.08*e(),.66+.16*e());let r=5+(e()<.5?1:0);for(let a=0;a<r;a++)o(n+(a+.55*(e()-.5))/r*xc,-.06+.3*e(),.74+.24*e());for(let a=0;a<3;a++)o(n+.6+(a+.7*(e()-.5))/3*xc,.48+.24*e(),.78+.15*e());return t}function yv(e,t,n,o,r=12){let a=0,l=0,f=0;for(let[m,u,A,c]of e){let s=Yd(0,(m*t+u*n+A*o)/c);a+=s**r,s>l?(f=l,l=s):s>f&&(f=s)}return[a**(-1/r),Yd(0,1-(l-f)/l/.16)]}var jd=-.42;function Xd(e,t,n,o,r,a){let l=(u,A,c)=>{let s=vc(A)*vc(u),h=Ws(A),d=vc(A)*Ws(u),[g,v]=yv(e,s,h,d),I=1+.018*Ws(9*s+5*h+e[0][3]*40)*Ws(7*d-8*h+e[1][3]*50);r(s*g*I,h*g*I,d*g*I,v,c)};for(let u=0;u<n;u++)for(let A=0;A<t;A++)l((A+u%2*.5)/t*xc,jd+(El/2-jd)*u/n,u);l(0,El/2,n);for(let u=0;u+1<n;u++)for(let A=0;A<t;A++){let c=(A+1)%t,s=o+u*t;u%2?a.push(s+A,s+t+A,s+t+c,s+A,s+t+c,s+c):a.push(s+A,s+t+A,s+c,s+c,s+t+A,s+t+c)}let f=o+(n-1)*t,m=o+n*t;for(let u=0;u<t;u++)a.push(f+u,m,f+(u+1)%t)}var $d=`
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
`;var{sin:bl,cos:Bl,PI:wv,hypot:Il,abs:Cl}=Math,yc=2*wv,br=[10,-1],Xa={near:320,far:520,last:46,big:92},Ev=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],Zd=9;function bv(e,t){if(Ev.some(([r,a,l])=>Il(e-r,t-a)<l))return 0;let n=e-ut.centre[0],o=t-ut.centre[1];return Cl(n*ut.axis[0]+o*ut.axis[1])<3.4&&Cl(o*ut.axis[0]-n*ut.axis[1])<.95?0:1}function eh(e,t,n=()=>!1,o=!1,r=null){let a=7610,l=()=>{a=a+1831565813|0;let p=Math.imul(a^a>>>15,1|a);return p=p+Math.imul(p^p>>>7,61|p)^p,((p^p>>>14)>>>0)/4294967296},f=[],m=[],u=[],A=[],c=[],s=[],h=(p,i)=>{let y=e(p,i);return y??null},d=0,g=0;function v(p,i,y,B,C=.72){let S=h(p,i),M=l()*.24,k=.66+.22*l(),z=.62+.3*l(),R=(d*.618034+.21)%1,T=Jd(l);if(S===null||S<t-.34||S>t+.3||n(p,i,y)||!bv(p,i)||s.some(([P,H,G])=>Il(p-P,i-H)<C*(y+G)))return!1;s.push([p,i,y]);let D=y>.16,Q=D?o?22:36:o?10:14,N=D?o?9:14:o?4:6,F=Bl(B),_=bl(B),L=f.length/3;return Xd(T,Q,N,L,(P,H,G,O)=>{let V=y*P,J=y*k*G,q=p+F*V-_*J,W=i+_*V+F*J,U=S-.1*y+y*z*(H+M*P*.5);f.push(q,U,W),m.push(y),u.push(R,O),A.push(U-(h(q,W)??S))},c),d++,D&&g++,!0}let I=p=>{let i=Bl(p),y=bl(p),B=12,C=12;for(;C<60;){let S=h(br[0]+i*C,br[1]+y*C);if(S===null||S<t)break;B=C,C+=.4}if(C>=60)return null;for(let S=0;S<9;S++){let M=(B+C)/2,k=h(br[0]+i*M,br[1]+y*M);k!==null&&k>=t?B=M:C=M}return[br[0]+i*B,br[1]+y*B]},E=r?[-1,1].map(p=>Math.atan2(r.z+p*3.1-br[1],r.x+1.4-br[0])):[],x=p=>E.slice(0,2).some(i=>Cl(Math.atan2(bl(p-i),Bl(p-i)))<.26);for(let p=0;p<Zd;p++){let i=(p+.5+.62*(l()-.5))/Zd*yc;(!r||!x(i))&&E.push(i)}for(let p of E){let i=I(p),y=I(p+.015);if(!i||!y)continue;let B=Il(y[0]-i[0],y[1]-i[1])||1,C=[(y[0]-i[0])/B,(y[1]-i[1])/B],S=[C[1],-C[0]],M=Math.atan2(C[1],C[0]),k=(T,D)=>[i[0]+C[0]*T+S[0]*D,i[1]+C[1]*T+S[1]*D],z=.46+.34*l(),R=l()<.5?-1:1;if(v(...k(0,.1+.16*l()),z,M+.7*(l()-.5))){v(...k(R*z*(1.12+.2*l()),.02+.3*l()),z*(.5+.16*l()),M+1.2*(l()-.5)),l()<.7&&v(...k(-R*z*(1.18+.25*l()),.28+.25*l()),z*(.3+.16*l()),l()*yc),l()<.55&&v(...k(R*z*(1.9+.3*l()),.3+.35*l()),z*(.24+.12*l()),l()*yc);for(let T=0,D=o?2:4;T<D;T++)v(...k((l()-.5)*z*3.4,.3+z*(.5+.7*l())),.045+.07*l(),l()*yc,.95)}}let b=new et;for(let[p,i,y]of[["position",f,3],["girth",m,1],["worn",u,2],["foot",A,1]])b.setAttribute(p,new Ye(i,y));b.setIndex(c),b.computeVertexNormals();let w=new Ce(b,new bt);return w.name="shore_stones",w.userData.stones=d,w.userData.boulders=g,w.userData.lain=s,Bv(w.material,t),w}function Bv(e,t){e.customProgramCacheKey=()=>"crag-v761",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth, foot; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal;
      { float away = distance(position, cameraPosition), last = mix(${(Xa.far/Xa.last).toFixed(2)}, ${(Xa.far/Xa.big).toFixed(2)}, smoothstep(.16, .30, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${Xa.near}., ${Xa.far}., away * max(1. / girth, last)); }`),n.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+dc+$d+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = cragPaint(vCragAt, normalize(vCragN), vCrag.xyz, vCragAt.y - (${t.toFixed(4)}), vCrag.w);`)}}function th(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let r=new Map,a=[],l=new Int32Array(o.count);for(let x=0;x<o.count;x++){let b=[o.getX(x),o.getY(x),o.getZ(x)],w=b.map(p=>Math.round(p*1e4)).join();r.has(w)||(r.set(w,a.length),a.push(b)),l[x]=r.get(w)}let f=a.length,m=(x,b)=>x<b?x*f+b:b*f+x,u=new Map;for(let x=0;x<n.count;x+=3)for(let b=0;b<3;b++){let w=l[n.getX(x+b)],p=l[n.getX(x+(b+1)%3)];w!==p&&u.set(m(w,p),(u.get(m(w,p))||0)+1)}let A=[...u].filter(([,x])=>x===1).map(([x])=>[Math.floor(x/f),x%f]),c=[...new Set(A.flat())],s=new Map;for(let[x,b]of A){let w=a[x],p=a[b].map((B,C)=>B-w[C]),i=Math.hypot(...p);if(i<2*.004)continue;let y=[];for(let B of c){let C=[a[B][0]-w[0],a[B][1]-w[1],a[B][2]-w[2]],S=(C[0]*p[0]+C[1]*p[1]+C[2]*p[2])/i/i;S*i<.004||(1-S)*i<.004||Math.hypot(C[0]-S*p[0],C[1]-S*p[1],C[2]-S*p[2])<.001&&y.push(B)}y.length&&s.set(m(x,b),y)}if(!s.size)return 0;let h=[],d=[...l],g=[],v=x=>a[d[x]],I=x=>{for(let b=0;b<3;b++){let w=x[b],p=x[(b+1)%3],i=x[(b+2)%3],y=v(w),B=v(p),C=s.get(m(d[w],d[p]))||s.get(x.cut?.[b]);if(!C)continue;let S=B.map((_,L)=>_-y[L]),M=S[0]**2+S[1]**2+S[2]**2,k=_=>((a[_][0]-y[0])*S[0]+(a[_][1]-y[1])*S[1]+(a[_][2]-y[2])*S[2])/M,z=C.map(_=>[k(_),_]).filter(([_])=>_>1e-4&&_<1-1e-4).sort((_,L)=>_[0]-L[0]);if(!z.length)continue;let[R,T]=z[z.length>>1],D=o.count+h.length,Q=x.cut?.[b]??m(d[w],d[p]);h.push([w,p,R]),d.push(T);let N=[w,D,i],F=[D,p,i];N.cut=[Q,void 0,x.cut?.[(b+2)%3]],F.cut=[Q,x.cut?.[(b+1)%3],void 0],I(N),I(F);return}g.push(x[0],x[1],x[2])};for(let x=0;x<n.count;x+=3)I([n.getX(x),n.getX(x+1),n.getX(x+2)]);let E=o.count+h.length;for(let[x,b]of Object.entries(e.attributes)){let w=b.itemSize,p=new t(new b.array.constructor(E*w),w,b.normalized);for(let i=0;i<o.count;i++)for(let y=0;y<w;y++)p.setComponent(i,y,b.getComponent(i,y));h.forEach(([i,y,B],C)=>{let S=o.count+C;for(let M=0;M<w;M++)p.setComponent(S,M,x==="position"?a[d[S]][M]:p.getComponent(i,M)*(1-B)+p.getComponent(y,M)*B)}),e.setAttribute(x,p)}return e.setIndex(new t(new(E>65535?Uint32Array:Uint16Array)(g),1)),h.length}function oh(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,r=Int32Array.from({length:n.count},(A,c)=>c),a=A=>{for(;r[A]!==A;)A=r[A]=r[r[A]];return A};for(let A=0;A<n.count;A++){let c=[n.getX(A),n.getY(A),n.getZ(A)].map(s=>Math.round(s*1e3)).join();o.has(c)?r[a(A)]=a(o.get(c)):o.set(c,A)}for(let A=0;A<t.count;A+=3){let c=a(t.getX(A));r[a(t.getX(A+1))]=c,r[a(t.getX(A+2))]=c}let l=new Map;for(let A=0;A<t.count;A+=3){let c=a(t.getX(A)),s=l.get(c)||l.set(c,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(c);s.n++;for(let h=0;h<3;h++){let d=t.getX(A+h);[n.getX(d),n.getY(d),n.getZ(d)].forEach((g,v)=>{s.lo[v]=Math.min(s.lo[v],g),s.hi[v]=Math.max(s.hi[v],g)})}}let f=A=>{let c=l.get(A),[s,h,d]=c.hi.map((g,v)=>g-c.lo[v]);return c.n<=24&&s<.4&&d<.4&&s>.1&&d>.1&&h>4},m=[];for(let A=0;A<t.count;A+=3)f(a(t.getX(A)))||m.push(t.getX(A),t.getX(A+1),t.getX(A+2));let u=(t.count-m.length)/3;return u&&e.setIndex(new t.constructor(new t.array.constructor(m),1)),u}var nh={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var Sl={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var wc={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Br={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var me={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var Ec=new URLSearchParams(location.search).has("embed")&&window.parent!==window,rh=[],ah=e=>{rh.push(e)},Xt=e=>{for(let t of rh)t(e);Ec&&window.parent.postMessage({isola:"v1",...e},location.origin)},Rv={opening:!1};function sh(e,t,n){return new Promise(o=>{let r=null,a=!1,l=()=>{clearTimeout(f),removeEventListener("message",m),o(r)},f=setTimeout(()=>{a||l()},2500);function m(u){u.origin!==location.origin||!u.data||(u.data.isola==="ack"?(a=!0,Rv.opening=!!u.data.opening):u.data.isola==="go"&&(u.data.world instanceof Blob&&(r=u.data.world),l()))}addEventListener("message",m),Xt({type:"hello",glb:e,build:t,bytes:n})})}function ih(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let r=Array.from({length:32},()=>new $),a=new Uint8Array(32),l=new $,f=new we(new Float32Array(o.count*3),3);for(let d=0;d<o.count;d++){let g=Math.round(31*o.getX(d));if(g<0||g>31)return null;o.getY(d)<.99&&(r[g].add(l.fromBufferAttribute(n,d).applyMatrix4(e.matrixWorld)),a[g]++)}if(a.some(d=>d!==8))return null;let m=new $(.006,0,.06),u=new Float32Array(32),A=new $,c=0,s=0,h=0;for(let d=0;d<r.length;d++){let g=Math.max(0,(d-2)/29),v=4*g*(1-g);r[d].multiplyScalar(1/a[d]).addScaledVector(m,Ct.smoothstep(g,.9,1)),d&&(l.subVectors(r[d],r[d-1]),u[d]=u[d-1]+l.length(),l.normalize(),A.addScaledVector(l,g-s),c+=l.y*(v-h)),s=g,h=v}if(Math.abs(c)<.01)return null;for(let d=0;d<o.count;d++){let g=Math.round(31*o.getX(d));f.setXYZ(d,Math.max(0,(g-2)/29),u[g],o.getY(d))}return t.setAttribute("cord",f),{eye:r[2],sag:A.divideScalar(c),tie:m}}var ch=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,lh=`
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
`;var{sin:$a,cos:bc,PI:Os,abs:Ko,min:$t,max:_t,hypot:Us,floor:Ql,sign:kv}=Math,pt=(e,t,n)=>new $(e,t,n),fh={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},Tv=1,Dv=2,Ah=3,zv=4,uh=5,_v=6,dh=7,hh=8,mh=9,ph=10,Lv=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],Fv={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Za=e=>e<=0?0:e>=12?13:e+.5,Hv=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],gh=(e,t,n,o,r)=>t+.5*r*(n-e+r*(2*e-5*t+4*n-o+r*(3*(t-n)+o-e))),Vs=(e,t)=>{if(e<0){let o=Vs(0,t),r=Vs(1,t);return o.map((a,l)=>2*a-r[l])}if(e>12){let o=Vs(12,t),r=Vs(11,t);return o.map((a,l)=>2*a-r[l])}if(e===0||e===12){let o=Fv[e?1:-1][t];return[o[0],.0175,o[1]]}let n=Lv[Ko(e-6)][t];return[Hv[e],n[0],n[1]]},Nv=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>Vs(o-1,t))),an=(e,t)=>{let n=$t(12.99999,_t(0,t*13)),o=$t(11,_t(0,n<1.5?0:Ql(n-.5))),r=Za(o),a=Za(o+1),l=a-r,f=(n-r)/l,m=Nv[e],u=(A,c)=>{let s=A?Za(A)-Za(A-1):1.5,h=A<12?Za(A+1)-Za(A):1.5,d=(m[A+1][c]-m[A][c])/s,g=(m[A+2][c]-m[A+1][c])/h;return(d*h+g*s)/(s+h)};return[0,1,2].map(A=>{let c=m[o+1][A],s=m[o+2][A],h=u(o,A)*l,d=u(o+1,A)*l,g=f*f,v=g*f;return(2*v-3*g+1)*c+(v-2*g+f)*h+(3*g-2*v)*s+(v-g)*d})},Pv=(e,t)=>e<0?an(0,t).map((n,o)=>2*n-an(1,t)[o]):e>6?an(6,t).map((n,o)=>2*n-an(5,t)[o]):an(e,t),Xn=(e,t)=>{let n=$t(5,Ql(t)),o=t-n,r=[-1,0,1,2].map(a=>Pv(n+a,e));return[0,1,2].map(a=>gh(r[0][a],r[1][a],r[2][a],r[3][a],o))},Ks=(e,t)=>{let o=Xn(_t(0,e-.004),t),r=Xn($t(1,e+.004),t),a=Xn(e,_t(0,t-.05)),l=Xn(e,$t(6,t+.05)),f=pt(r[0]-o[0],r[2]-o[2],r[1]-o[1]);return pt(l[0]-a[0],l[2]-a[2],l[1]-a[1]).cross(f).normalize().multiplyScalar(-1)},Ml=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;an(4,r)[0]<e?t=r:n=r}return(t+n)/2},Xr=.027,Bc=(e,t,n=Xr)=>{let o=Xn(e,t),r=Ks(e,t);return pt(o[0]-r.x*n,o[2]-r.y*n,_t(.004,o[1]-r.z*n))},qs=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;an(6,r)[0]<e?t=r:n=r}return an(6,(t+n)/2)},So={x:.48,w:.05,y:.058,t:.0175};function vh(e=!1){let{put:t,index:n,mesh:o}=va(pt(1,1,1),e,900),[r,a]=fh.c,[l,f]=fh.axis,m=(E,x)=>x?pt(E.x*l-E.z*f,E.y,E.x*f+E.z*l):pt(r+E.x*l-E.z*f,.02+E.y,a+E.x*f+E.z*l),u=(E,x,b,w,p)=>p?n.push(E,b,x,E,w,b):n.push(E,x,b,E,b,w),A=(E,x)=>E*20+x,c=(E,x,b=0)=>{let w=_t(0,$t(1,(qs(_t(-1.2,$t(1.2,E)))[2]-x)/.2)),p=x<So.y-.01?.3*_t(0,1-_t(0,Ko(Ko(E)-So.x)-So.w)/.07):0,i=.26*_t(0,$t(1,(Ko(E)-.8)/.25));return _t(.25,1-.38*w-p-i*(.4+.6*w))},s=e?26:46,h=.0062;for(let E of[1,-1])for(let x=0;x<6;x++)for(let b of[0,1]){let w=e?[0,.5,1]:[0,.33,.67,1],p=[],i=b?[...w.map(y=>[y,-Xr-h*.8*(1-y),0]),[1,-Xr-h*.8,1]]:[[0,-.001,1],[0,h-.0014,1],...w.map(y=>[y+(y?0:.02),h*(1-y),0])];for(let[y,B,C]of i){let S=[];for(let M=0;M<=s;M++){let k=M/s,z=k,R=$t(6,x+y),T=Xn(z,R),D=Ks(z,R),Q=$t(1,$t(z,1-z)*14),N=b?B:B*Q,F=pt(T[0]+D.x*N,T[2]+D.y*N,_t(b?.003:0,T[1]+D.z*N)),_=pt(0,1,0).addScaledVector(D,-D.y).normalize(),L=b?C?_.clone():D.clone().multiplyScalar(-1):C?_.clone().multiplyScalar(-1).addScaledVector(D,.35):D.clone();L.normalize(),F.z*=E,L.z*=E;let P=T[0],H=(y-.5)*2,G=Us(...an(x+1,z).map((O,V)=>O-an(x,z)[V]))/2;S.push(t(m(F),m(L,1),[P,H*G,C?1:0,A(b?Dv:Tv,x+(E<0?6:0))],[G,1,1.2,b?c(P,T[2])*(C?.62:1):C?.5:1]))}p.push(S)}for(let y=0;y+1<p.length;y++){if(!b&&y===1)continue;let B=b&&y===p.length-2?E>0:E>0!=!!b;for(let C=0;C<s;C++)u(p[y][C],p[y+1][C],p[y+1][C+1],p[y][C+1],B)}}function d(E,x,b,w,p,{r:i=.004,caps:y=[1,1],shade:B=()=>1,h:C=null}={}){let S=e?1:2,M=4*(S+1),k=[],z=[];for(let F=0;F<=x;F++)z.push(b(F/x));let R=0,T=z.map(([F,_],L)=>{let P=z[_t(0,L-1)][0],H=z[$t(x,L+1)][0],G=H.clone().sub(P).normalize(),O=_.clone().addScaledVector(G,-_.dot(G)).normalize();return[F,G,O,G.clone().cross(O)]}),D=z.reduce((F,_,L)=>F+(L?_[0].distanceTo(z[L-1][0]):0),0),Q=(F,_)=>{let[L,P,H,G]=T[F],[O,V]=C?C(F/x):[w,p],J=[],q=$t(i,O*.8,V*.8),W=_?q*.45:0;for(let U=0;U<4;U++)for(let te=0;te<=S;te++){let oe=(U+te/S)*Os/2,ae=[1,-1,-1,1][U],ee=[1,1,-1,-1][U],X=bc(oe),Z=$a(oe),se=ae*(O-q-W)+X*q,Ae=ee*(V-q-W)+Z*q,re=L.clone().addScaledVector(H,se).addScaledVector(G,Ae),he=H.clone().multiplyScalar(X).addScaledVector(G,Z).addScaledVector(P,_*.8).normalize();J.push(t(m(re),m(he,1),[R-D/2,se,Ae,E],[O,V,D/2,B(re,he)]))}return J},N=$t(.0035,D/x*.3);for(let F=0;F<=x;F++)if(F&&(R+=z[F][0].distanceTo(z[F-1][0])),F===0&&y[0])k.push(Q(0,-1)),T[0][0]=T[0][0].clone().addScaledVector(T[0][1],N),k.push(Q(0,0));else if(F===x&&y[1]){let _=T[x][0].clone();T[x][0]=_.clone().addScaledVector(T[x][1],-N),k.push(Q(x,0)),T[x][0]=_,k.push(Q(x,1))}else k.push(Q(F,0));for(let F=0;F+1<k.length;F++)for(let _=0;_<M;_++)u(k[F][_],k[F][(_+1)%M],k[F+1][(_+1)%M],k[F+1][_]);for(let F of[0,1])if(y[F]){let _=k[F?k.length-1:0],[L,P]=T[F?x:0],H=P.clone().multiplyScalar(F?1:-1),G=t(m(L),m(H,1),[(F?1:-1)*D/2,0,0,E],[w,p,D/2,B(L,H)]);for(let O=0;O<M;O++)F?n.push(G,_[O],_[(O+1)%M]):n.push(G,_[(O+1)%M],_[O])}}let g=pt(0,0,1),v=pt(0,1,0);{let E=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],x=E.length-1,b=i=>{let y=$t(x-1e-6,i*x),B=Ql(y),C=y-B,S=k=>E[_t(0,$t(x,k))];return[0,1].map(k=>gh(S(B-1)[k],S(B)[k],S(B+1)[k],S(B+2)[k],C))},w=i=>.026+.012*_t(0,$t(1,(Ko(i)-.8)/.3)),p=i=>{let y=b(_t(0,i-.01)),B=b($t(1,i+.01)),C=Us(B[0]-y[0],B[1]-y[1]);return[-(B[1]-y[1])/C,(B[0]-y[0])/C]};d(A(dh,0),e?40:70,i=>{let y=b(i),B=p(i),C=w(y[0]);return[pt(y[0]+B[0]*C,y[1]+B[1]*C,0),g]},.0175,.03,{r:.006,h:i=>[.0175+.002*_t(0,Ko(i-.5)*2-.93)/.07,w(b(i)[0])]});for(let i of[1,-1])d(A(dh,i>0?1:2),9,y=>{let B=i>0?1:0,C=y*5.9+.05,S=Xn(B,C);return[pt(S[0]-i*(.04-.006*y),S[2]+.012*(1-y),0),g]},.023,.016,{r:.004,shade:y=>c(y.x,y.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((E,x)=>{let b=Ml(E);d(A(Ah,x),e?18:30,w=>{let p=w*2-1,i=Ko(p)*5.88,y=Bc(b,i,Xr+.0085);if(i<.9){let B=Bc(b,.9,Xr+.0085);y.y=_t(y.y,B.y)}return y.z*=kv(p)||1,Ko(p)<.02&&(y.z=0),[y,pt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:w=>c(w.x,w.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([E,x],b)=>{let w=p=>-.0585+.078*p*p+.002*$a(b*2.1);d(A(zv,b),e?6:12,p=>{let i=(p*2-1)*x;return[pt(i+.008*$a(b*3),w(i),E*(1-.1*(i/x)**2)),g]},.048,.0065,{r:.0035,shade:(p,i)=>c(p.x,p.y+.03)*(i.y<-.3?.5:1)*(1-.22*_t(0,(Ko(p.z)-.2)/.06))})});for(let E of[1,-1])d(A(Ah,E>0?10:11),e?10:18,x=>{let b=(x*2-1)*.74,w=Ml(b),p=3,i=6;for(let B=0;B<18;B++){let C=(p+i)/2;Xn(w,C)[2]<.029?p=C:i=C}let y=Bc(w,p,Xr+.021);return y.y=.029,y.z*=E,[y,v]},.0125,.0065,{r:.003,shade:x=>c(x.x,x.y)});for(let E of[1,-1]){let x=Ml(E*So.x),b=4,w=6;for(let i=0;i<18;i++){let y=(b+w)/2;Xn(x,y)[2]<So.y?b=y:w=y}let p=Bc(x,b,Xr+.004).z;d(A(hh,E>0?1:0),12,i=>[pt(E*So.x,So.y+.003*bc((i-.5)*Os),(i*2-1)*p),pt(1,0,0)],So.w,So.t,{r:.006,shade:(i,y)=>(y.y<-.3?.42:1)*(1-.34*_t(0,(Ko(i.z)-.28)/.13))});for(let i of[1,-1]){let y=qs(E*So.x);d(A(hh,2+(E>0?2:0)+(i>0?1:0)),6,B=>{let C=B*Os/2,S=y[2]-So.y-.012;return[pt(E*So.x,So.y+So.t+.004+S*(1-bc(C))*.92,i*(p-.004-.07*(1-$a(C))+.01*B)),pt(1,0,0)]},.0095,.009,{r:.003,h:B=>[.0095,.007+.009*$a(B*Os)],shade:()=>.86})}}for(let E of[1,-1]){let x=(b,w,p)=>{let i=b,y=an(6,i),B=Ks(i,5.9),C=Us(B.x,B.z)||1,S=pt(B.x/C,0,B.z/C);return pt(y[0]+S.x*w,y[2]+p,_t(.012,y[1]+S.z*w)*E)};d(A(uh,E>0?0:1),e?30:54,b=>{let w=Ks(b,5.9),p=Us(w.x,w.z)||1;return[x(b,-.0145,.0275),pt(w.x/p,.12,E*w.z/p)]},.0295,.0265,{r:.007,shade:(b,w)=>{let p=w.z*E<-.3;return w.y<-.4?.5:p?.74:1}}),d(A(_v,E>0?0:1),e?30:54,b=>{let w=Ks(b,5.8),p=Us(w.x,w.z)||1;return[x(b,.0065,-.0165),pt(0,1,0).addScaledVector(pt(w.x/p,0,E*w.z/p),-.12)]},.0125,.0085,{r:.006,shade:(b,w)=>w.y<-.4?.72:1})}for(let[E,x,b]of[[1,.945,1.225],[-1,.93,1.262]]){let w=e?5:9,p=e?4:8,i=C=>_t(.003,qs(E*C)[1]-.03),y=(C,S)=>qs(E*C)[2]+.03+.008*(1-S*S),B=[];for(let C=0;C<=w;C++){let S=x+(b-x)*C/w,M=[];for(let k=0;k<=p;k++){let z=k/p*2-1,R=C===0?.035*(1-z*z):.035*(1-z*z)*(1-C/w)**2;M.push(t(m(pt(E*(S+R),y(S,z),z*i(S))),m(pt(0,1,.06*z).normalize(),1),[E*(S+R),z*i(S),0,A(mh,E>0?0:1)],[i(S),1,1.3,1-.3*_t(0,Ko(z)-.72)/.28]))}B.push(M)}for(let C=0;C<w;C++)for(let S=0;S<p;S++)u(B[C][S],B[C][S+1],B[C+1][S+1],B[C+1][S],E<0);d(A(mh,E>0?2:3),e?6:12,C=>{let S=C*2-1;return[pt(E*(x+.035*(1-S*S)),y(x,S)-.01,S*(i(x)+.006)),v]},.0125,.007,{r:.004,shade:(C,S)=>S.y<-.3?.5:.95})}for(let E of[1,-1]){let b=qs(.15),w=b[2]+.054,p=E*(b[1]-.016);d(A(uh,E>0?2:3),4,y=>[pt(.15+(y-.5)*.17,w+.0045,p),g],.023,.0085,{r:.005});let i=y=>{let B=(y-.5)*1.36*Os;return pt(.15+.024*$a(B)*(1+.1*Ko(y-.5)*2),w+.052-.03*bc(B),p)};d(A(ph,0),e?9:16,y=>[i(y),g],.0052,.0046,{r:.0044}),d(A(ph,1),2,y=>[pt(.15,w+.008+.016*y,p),g],.0064,.0064,{r:.006})}return o()}var xh=`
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
`;var gt={c:{value:new $(0,.02,0)},axis:{value:new ke(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function yh(e,t={value:.02}){gt.level=t,e.then(n=>{gt.c.value.set(n.center[0],.02,n.center[1]);let o=0,r=[1,0];for(let a of n.polygon)for(let l of n.polygon){let f=l[0]-a[0],m=l[1]-a[1],u=f*f+m*m;u>o&&(o=u,r=[f,m])}gt.axis.value.set(r[0],r[1]).normalize(),gt.ready=!0}).catch(()=>{})}var es=e=>2*Math.PI/e;function wh(e,t=gt.level.value){gt.heave.value=t-.02+.02*Math.sin(e*es(4.3))+.008*Math.sin(e*es(3.1)+1.3),gt.roll.value=.021*Math.sin(e*es(4.7)+.7)+.009*Math.sin(e*es(3.3)),gt.pitch.value=.012*Math.sin(e*es(3.9)+2)+.005*Math.sin(e*es(5)+.4)}function Eh(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&ih(t),r={value:t.matrixWorld.clone().invert()},a=e.onBeforeCompile;e.onBeforeCompile=l=>{a&&a.call(e,l),Object.assign(l.uniforms,{uBoatC:gt.c,uBoatAxis:gt.axis,uBoatHeave:gt.heave,uBoatRoll:gt.roll,uBoatPitch:gt.pitch,uBoatInv:r}),o&&Object.assign(l.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||(l.uniforms.uBoatSea=gt.level);let f=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";l.vertexShader=f+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?ch:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),l.fragmentShader=f+(n?"":xa+xh)+l.fragmentShader.replace("#include <opaque_fragment>",(o?lh:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-"+(o?"mooring":n?"rope":"hull-v482")}var{sin:$n,cos:Ic,PI:Gv,abs:Ys,min:bh,max:Bh}=Math,Qn=(e,t,n)=>new $(e,t,n),Rl=Gv*2,er={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Rn={t:.335,w:.083,y:[.118,.283]},Zn={t:.372,w:.078,y:[.34,.418]},Ir={r:.086,top:.876,foot:-1.25},$r={r:.097,top:.868,tie:.735},kl={s:.092,t:.052,foot:-1.15},Fo={s:.128,w:.04,y:[.04,.116],t:.7},Ih=200,Tl=150,Dl=100,Wv=()=>{let e=[],[t,n]=er.s,o=29,r=t,a=Array.from({length:o},(m,u)=>.15+.062*hr(u+3)),l=Array.from({length:o-1},(m,u)=>.007+.01*hr(u+71)),f=(n-t-l.reduce((m,u)=>m+u,0))/a.reduce((m,u)=>m+u,0);return a.forEach((m,u)=>{e.push({s:r+m*f/2,w:m*f/2,k:u}),r+=m*f+(l[u]||0)}),e};function Ch(e=!1){let{piece:t,bolt:n,put:o,index:r,mesh:a}=va(Qn(1,1,1),e,Ih),[l,f]=ut.centre,[m,u]=ut.axis,A=Qn(m,0,u),c=Qn(-u,0,m),s=Qn(0,1,0),h=(x,b,w)=>Qn(l+m*x-u*b,w,f+u*x+m*b),d=1;for(let x of[-1,1])t(d++,h(er.s[0]+.035,x*Rn.t,(Rn.y[0]+Rn.y[1])/2),h(er.s[1]-.04,x*Rn.t,(Rn.y[0]+Rn.y[1])/2),s,(Rn.y[1]-Rn.y[0])/2,Rn.w,{rows:14,r:.012,dark:(b,w)=>b>.02?.62:w*x>0?.8:.92});d=10;for(let{s:x,w:b,k:w}of Wv()){let p=B=>hr(w*7+B)-.5,i=er.top-er.thick/2+.004*p(1),y=er.t;t(d++,h(x+.006*p(2),-y+.02*p(3),i+.003*p(4)),h(x-.006*p(2),y+.02*p(5),i-.003*p(4)),A,b,er.thick/2,{rows:9,r:.009,dark:(B,C,S,M)=>Ys(S)>y-.014?.5:(Ys(M)>.5?.5:1)*(C>0?.55:1)*(1-.3*Bh(0,bh(1,(Ys(S)-.25)/.05)))})}d=50;for(let x of[-1,1]){let b=x<0?.42:-.36,w=(Zn.y[0]+Zn.y[1])/2;for(let[p,i]of[[er.s[0]-.012,b-.004],[b+.004,er.s[1]+.012]]){let y=hr(d*3)-.5;t(d++,h(p,x*Zn.t+.006*y,w),h(i,x*Zn.t-.006*y,w+.003*y),c,Zn.w,(Zn.y[1]-Zn.y[0])/2,{rows:16,r:.013,dark:(C,S)=>S>.01?.66:1});let B=Math.round((i-p)/.85);for(let C=0;C<B;C++)n(h(p+(i-p)*(C+.5)/B+.05*(hr(d*5+C)-.5),x*Zn.t,Zn.y[1]-6e-4),s,d*9+C-450)}}d=60;for(let x of[-1,1])for(let b of[-1,1])t(d++,h(x*ut.end[0],b*ut.end[1],kl.foot),h(x*ut.end[0],b*ut.end[1],Rn.y[0]+.004),A,kl.s,kl.t,{rows:6,r:.012,dark:(w,p,i)=>i>.52?.62:1});for(let x of[-1,1])t(d++,h(x*Fo.s,-Fo.t-.012*x,(Fo.y[0]+Fo.y[1])/2),h(x*Fo.s,Fo.t-.01*x,(Fo.y[0]+Fo.y[1])/2),A,Fo.w,(Fo.y[1]-Fo.y[0])/2,{rows:9,r:.01,dark:(b,w,p)=>Ys(p)<.44?.52:1});let g=60;for(let x of[-1,1])for(let b of[-1,1])n(h(x*(Fo.s+Fo.w-4e-4),b*ut.middle,.078),A.clone().multiplyScalar(x),g++);d=Dl;let v=[[.01,-.006],[-.008,.01]];[-1,1].forEach((x,b)=>t(d++,h(0,x*ut.middle,Ir.foot),h(v[b][0],x*ut.middle+v[b][1],Ir.top-.02*b),A,Ir.r,Ir.r,{round:!0,taper:.045,rows:14,r:.014,dark:(w,p,i)=>{let y=(Ir.foot+Ir.top)/2+i;return y<.42&&y>.1&&p*x<0?.74:1}}));let[I,E]=ut.mooring;t(d++,h(I,E,Ir.foot),h(I-.004,E+.006,$r.top),A,$r.r,$r.r,{round:!0,taper:.03,rows:14,r:.016,dark:(x,b,w)=>{let p=(Ir.foot+$r.top)/2+w;return Ys(p-$r.tie+.03)<.075?.66:1}});{let b=e?40:76,w=e?5:8,p=$r.r*.985+.0135*.82,i=2.62,y=Math.atan2(.48-E,2.645-I),B=[],C=0,S=null,M=null;for(let R=0;R<=b;R++){let T=R/b,D=y-T*i*Rl,Q=Qn(I+Ic(D)*(p+.004*$n(T*40)),E+$n(D)*(p+.004*$n(T*40)),$r.tie-.003-T*i*.0135*1.92+.004*$n(D*2+1));B.push(Q)}{let R=B[b],T=y-i*Rl,D=Qn(Ic(T),$n(T),0),Q=Qn($n(T),-Ic(T),0);for(let N=1;N<=10;N++){let F=N/10;B.push(R.clone().addScaledVector(D,.016*$n(F*2.4)).addScaledVector(Q,.04*$n(F*1.6)).add(Qn(0,0,-.19*F*(.45+.55*F))))}}let k=[];B.forEach((R,T)=>{let D=h(R.x,R.y,R.z),Q=B[bh(T+1,B.length-1)],N=B[Bh(T-1,0)],F=h(Q.x,Q.y,Q.z).sub(h(N.x,N.y,N.z)).normalize(),_=Qn(0,0,0);M=(M||s.clone()).addScaledVector(F,-(M||s).dot(F)).normalize(),_.crossVectors(F,M),S&&(C+=D.distanceTo(S)),S=D;let L=T===B.length-1,P=T>B.length-3?1.22:1;for(let H=0;H<w;H++){let G=H/w*Rl,O=M.clone().multiplyScalar(Ic(G)).addScaledVector(_,$n(G));k.push(o(D.clone().addScaledVector(O,.0135*(L?.55:P)),O,[C,G,0,Tl],[.0135,.0135,1,T<b?.86:1]))}});for(let R=0;R+1<B.length;R++)for(let T=0;T<w;T++){let D=k[R*w+T],Q=k[R*w+(T+1)%w],N=k[(R+1)*w+T],F=k[(R+1)*w+(T+1)%w];r.push(D,Q,N,Q,F,N)}let z=(B.length-1)*w;for(let R=1;R+1<w;R++)r.push(k[z],k[z+R+1],k[z+R])}return a()}var Ov=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${Ih-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.20-.30*smoothstep(.0,.020,o.y)); return c*(1.-.66*rim);
  }
  if(id>${Tl-.5}&&id<${Tl+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${Dl-.5}&&id<${Dl+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
`;function Sh(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),o.uniforms.uPierSea=t,o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+G0+xa+Ov+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-v701"}function Mh(e,t){let{geometry:n}=e,{position:o,normal:r}=n.attributes;e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements;if(Math.abs(a[1])+Math.abs(a[9])+Math.abs(a[4])+Math.abs(a[6])>.001||a[5]<=0)return;let l=1.538,f=.31,m=l+f,u=0;for(let A=0;A<o.count;A++){let c=o.getY(A)*a[5]+a[13];if(c>m||c<l-.002)continue;let s=o.getX(A)*a[0]+o.getZ(A)*a[8]+a[12],h=o.getX(A)*a[2]+o.getZ(A)*a[10]+a[14],d=l-t(s,h)+.045;if(!(d<=0||d>.61)){if(o.setY(A,o.getY(A)-d*(m-c)/(f*a[5])),r){let g=r.getX(A),v=r.getY(A)/(1+d/f),I=r.getZ(A),E=1/Math.max(1e-4,Math.sqrt(g*g+v*v+I*I));r.setXYZ(A,g*E,v*E,I*E)}u++}}return u&&(o.needsUpdate=!0,r&&(r.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),u}function Qh(e,t,n,o,r,a){let l=e.position,f=e._root3q,m=o.elements,u=l.array,A=f.array;if(!(u instanceof Int16Array&&l.normalized&&A instanceof Int16Array))return()=>null;let c=l.isInterleavedBufferAttribute?l.data.stride:l.itemSize,s=l.offset||0,h=n.x/32767,d=n.y/32767,g=n.z/32767,v=m[0]/32767,I=m[5]/32767,E=m[10]/32767,x=r<=2.04?[2.04]:[1,4,8];function b(w,p,i,y,B,C,S){for(let M=w;M<p;M++){let k=t[M],z=t[M+1];if(k===z)continue;let R=A[k*4+3]*(8/32767);if(!R)continue;let T=m[12]+A[k*4]*v,D=m[13]+A[k*4+1]*I,Q=m[14]+A[k*4+2]*E,N=(A[4*k]+32768>>11)*32+(A[4*k+2]+32768>>11),F=i[N];if(!F){F=new Float64Array(2+x.length*4);for(let J=0;J<F.length;J+=2)F[J]=1/0,F[J+1]=-1/0;i[N]=F,F.number=y.push(F)-1}S[M-w]=F.number,B[0]=Math.min(B[0],T),B[2]=Math.min(B[2],Q),C[0]=Math.max(C[0],T),C[2]=Math.max(C[2],Q);let _=0,L=0,P=0,H=0,G=0,O=0;for(let J=k*c+s,q=z*c+s;J<q;J+=c){let W=u[J],U=u[J+2];_=Math.min(_,W),L=Math.max(L,W),P=Math.min(P,U),H=Math.max(H,U);let te=u[J+1];G=Math.min(G,te),O=Math.max(O,te)}let V=d*Math.min(1,R);F[0]=Math.min(F[0],D+G*V),F[1]=Math.max(F[1],D+O*V);for(let J=0;J<x.length;J++){let q=Math.min(R,x[J]),W=2+J*4;F[W]=Math.min(F[W],T+_*h*q),F[W+1]=Math.max(F[W+1],T+L*h*q),F[W+2]=Math.min(F[W+2],Q+P*g*q),F[W+3]=Math.max(F[W+3],Q+H*g*q)}}}return(w,p)=>{let i=[],y=x.map(()=>[]),B=[1/0,0,1/0],C=[-1/0,0,-1/0],S=new Uint16Array(p-w);b(w,p,[],i,B,C,S);for(let M of i)for(let k=0;k<x.length;k++){let z=new ct,R=2+k*4;z.min.set(M[R]-.39,M[0]-.19,M[R+2]-.39),z.max.set(M[R+1]+.39,M[1]+.02,M[R+3]+.39),y[k].push(z)}return{min:B,max:C,groups:y,knobs:a,tileOf:S}}}var Rh={path_shale:.08,path_grass:.07,rod_fittings:.08},js=[],zl=new Yt;function kh(e){return js.length=0,e.traverse(t=>{t.isMesh&&Rh[t.name]&&js.push(t)}),js}function Uv(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),zl.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),zl.center.distanceTo(t)-zl.radius>Rh[e.name]*n}function Th(e,t,n,o=()=>null,r=()=>[],a=null,l=()=>null,f=()=>null){let m=new je,u=new ao,A=[],c=new je,s=new ao,h=new $,d=new ke,g=0,v=[];function I(y,B,C,S){let M=v[g-1]||={at:new je().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return B&&M.look&&M.at.equals(y)&&M.block===C&&M.bank===S&&(!C||C.solid)||(M.n++,M.at.copy(y),M.look=B,M.block=C,M.bank=S),M.n}let E=zi(new je);function x(){for(;A.length;)A.pop().isolaOccluded=!1}function b(y,B=!1){if(a)for(let C of a.bodies)C.mesh.isolaRanges=!B&&y>0&&C.shown?.[y-1]||null;for(let C of t)C.mesh.isolaRanges=y>0&&C.runs?.[y-1]?.live?C.runs[y-1]:null}let w=e.onBeforeRender,p=e.onAfterShadows,i=e.onAfterRender;return e.onBeforeRender=function(y,B,C){w.apply(this,arguments),g++;let S=n.bladeView!==!1&&!n.lodRangeOff&&C.isPerspectiveCamera&&!C.isArrayCamera;S&&u.setFromProjectionMatrix(m.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse));let M=S&&n.houseHides!==!1?o(C):null,k=S&&n.bankHides!==!1?f(C):null,z=k?M?{hides:Q=>k.hides(Q)||M.hides(Q)}:k:M,R=S&&a?l(C):null,T=I(m,S,M,k);for(let Q of t){let{mesh:N,c:F,width:_}=Q;if(!F.cells)continue;let L=(Q.runs||=[])[g-1]||={starts:new Int32Array(F.cells.first.length),counts:new Int32Array(F.cells.first.length),count:0,live:!1};if(L.live=!n.lodRangeOff,!L.live||!N.visible||N.isolaOccluded)continue;let P=F.cells.groups[_];(L.sight!==T||L.boxes!==P||L.culled!==N.frustumCulled||!VA(L.pass,Q.pass))&&(KA(Q,P,S&&N.frustumCulled?u:null,N.frustumCulled?z:null,L),L.sight=T,L.boxes=P,L.culled=N.frustumCulled,L.pass=Q.pass),!L.count&&S&&N.frustumCulled&&(N.isolaOccluded=!0,A.push(N))}let D=null;if(a)for(let Q of a.bodies){let{mesh:N}=Q,F=Q.shown||=[];S&&Q.frame&&Q.frame!==D&&(D=Q.frame,s.setFromProjectionMatrix(c.copy(Q.frame).invert().premultiply(m)),y?.getDrawingBufferSize&&n.roomLevels!==!1?(h.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Q.frame),h.grain=jA.px/(.5*C.projectionMatrix.elements[5]*y.getDrawingBufferSize(d).y)):h.grain=0),S&&N.userData.early&&N.visible&&N.onBeforeRender(y,B,C);let _=S&&n.bodyRuns!==!1&&N.visible&&!N.isolaOccluded?a.pass(Q,g-1,Q.frame?s:u,Q.indoors?R:Q.house&&M?.solid?n.houseSelf===!1?null:M.self||null:M,Q.frame?h:null,R||M&&!M.solid?0:T):null;F[g-1]=_,_&&!_.count&&(N.isolaOccluded=!0,A.push(N))}if(S&&js.length&&y?.getDrawingBufferSize&&n.faint!==!1){h.setFromMatrixPosition(C.matrixWorld);let Q=.5*Math.abs(C.projectionMatrix.elements[5])*(y.getRenderTarget()?.height||y.getDrawingBufferSize(d).y);for(let N of js)N.visible&&!N.isolaOccluded&&Uv(N,h,Q)&&(N.isolaOccluded=!0,A.push(N))}if(M?.solid)for(let{mesh:Q,drift:N}of r())Q.visible&&!Q.isolaOccluded&&Q.geometry.boundingBox&&M.hides(E.local(Q,N))&&(Q.isolaOccluded=!0,A.push(Q));b(g,!0)},e.onAfterShadows=function(){x(),b(g),p&&p.apply(this,arguments)},e.onAfterRender=function(){i&&i.apply(this,arguments),g=Math.max(0,g-1),b(g)},()=>{x(),g=0,b(0)}}function Cc(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,u])=>u.isInterleavedBufferAttribute||u.isInstancedBufferAttribute||u.isGLBufferAttribute||!u.array||u.count!==n))return e;let o=t.map(([,u])=>({bytes:new Uint8Array(u.array.buffer,u.array.byteOffset,u.array.byteLength),size:u.itemSize*u.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),a=r.length-1,l=new(n>65535?Uint32Array:Uint16Array)(n),f=[],m=(u,A)=>{for(let{bytes:c,size:s}of o)for(let h=0,d=u*s,g=A*s;h<s;h++)if(c[d+h]!==c[g+h])return!1;return!0};for(let u=0;u<n;u++){let A=2166136261;for(let{bytes:s,size:h}of o)for(let d=u*h,g=d+h;d<g;d++)A=Math.imul(A^s[d],16777619);let c=(A^A>>>15)&a;for(;r[c]>=0&&!m(u,f[r[c]]);)c=c+1&a;r[c]<0&&(r[c]=f.length,f.push(u)),l[u]=r[c]}if(f.length>n*.9)return e;for(let[u,A]of t){let c=new A.array.constructor(f.length*A.itemSize);f.forEach((s,h)=>c.set(A.array.subarray(s*A.itemSize,(s+1)*A.itemSize),h*A.itemSize)),e.setAttribute(u,new we(c,A.itemSize,A.normalized))}return e.setIndex(new we(l,1)),e}var Js=-3.52,Dh=.812,Sc=.28,qv=.015,{abs:Vv,floor:zh,max:Kv,min:_h,round:Lh}=Math;function Yv(e){let t=mt.x[0]+.12,n=mt.x[1]-.12,o=_h(Js-mt.z[0],mt.z[1]-Js)-.12,r=Lh((n-t)/Sc),a=Lh((o-.06)/Sc),l=new $,f=[],m=[],u=[0,1].map(()=>new Float32Array((r+1)*(a+1)).fill(1/0));for(let[A,c]of e)for(let s=0;s<A.count;s++){l.fromBufferAttribute(A,s).applyMatrix4(c);let h=Vv(l.z-Js),d=zh((l.x-t)/Sc),g=zh((h-.06)/Sc),v=l.y+Dh*h,I=u[l.z>Js?1:0];for(let E of[d,d+1])for(let x of[g,g+1])E>=0&&E<=r&&x>=0&&x<=a&&(I[x*(r+1)+E]=_h(I[x*(r+1)+E],v))}return u.forEach((A,c)=>{let s=f.length/3,h=0;for(let d of A)d<1/0&&(h=Kv(h,d));if(h)for(let d=0;d<=a;d++)for(let g=0;g<=r;g++){let v=A[d*(r+1)+g],I=.06+(o-.06)*d/a;if(f.push(t+(n-t)*g/r,(v<1/0?v:h-.25)-Dh*I-qv,Js+(c?I:-I)),g&&d){let E=s+d*(r+1)+g;m.push(E,E-1,E-r-1,E-1,E-r-2,E-r-1)}}}),{pos:f,index:m}}function Fh(e,t,n){let o=new je().copy(n.matrixWorld).invert(),r=[];e.traverse(u=>{let A=u.material?.name,c=u.isMesh&&u.geometry.attributes.position;c&&(A===t.materials.roofPaint1||A===t.materials.roofPaint2)&&(c.array||c.data?.array)&&(u.updateWorldMatrix(!0,!1),r.push([c,o.clone().multiply(u.matrixWorld)]))});let{pos:a,index:l}=Yv(r);if(!l.length)return null;let f=new et;f.setAttribute("position",new Ye(a,3)),f.setAttribute("normal",new Ye(a.map((u,A)=>A%3===1?1:0),3)),f.setIndex(l);let m=new Ce(f,new bt({color:3809557,side:ot}));return m.name="The boards under the tiles",m.userData.houseWarp=m.userData.keepPainted=!0,n.add(m),m}var jv=({planes:e},{min:t,max:n})=>!!e&&e.every(({normal:{x:o,y:r,z:a},constant:l})=>o*(o>0?t.x:n.x)+r*(r>0?t.y:n.y)+a*(a>0?t.z:n.z)+l>=1e-6),_l=128,Gh=2400,Hh=2;function Jv(e,t=Gh){let n=e.geometry,o=n?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var Xv=new je;function Nh(e,t,n,o=e.geometry.attributes.position,r=null){let a=(r?Xv.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,l=t?t.length:o.count,f=o.isInterleavedBufferAttribute?o.data.array:o.array,m=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,u=o.offset||0,A=o.normalized?f instanceof Int16Array?1/32767:f instanceof Uint16Array?1/65535:f instanceof Int8Array?1/127:1/255:1,c=[];for(let s=0;s<l;s+=_l*3){let h=new ct,{min:d,max:g}=h;for(let v=s,I=Math.min(l,s+_l*3);v<I;v++){let E=(t?t[v]:v)*m+u,x=f[E]*A,b=f[E+1]*A,w=f[E+2]*A,p=a[0]*x+a[4]*b+a[8]*w+a[12],i=a[1]*x+a[5]*b+a[9]*w+a[13],y=a[2]*x+a[6]*b+a[10]*w+a[14];p<d.x&&(d.x=p),p>g.x&&(g.x=p),i<d.y&&(d.y=i),i>g.y&&(g.y=i),y<d.z&&(d.z=y),y>g.z&&(g.z=y)}c.push(h.expandByScalar(n))}return c}function Wh(){let e=[],t=new WeakSet,n=[],o={};function r(c,s=.02,h=!1){if(t.has(c)||!Jv(c,h||c.userData.houseWarp?1:Gh))return null;t.add(c),c.updateWorldMatrix(!0,!1);let d=c.geometry,g=new Map,v=c.matrixWorld.clone(),I=h?.isMatrix4?n.find(x=>x.equals(h))||n[n.push(h.clone())-1]:null;for(let x of new Set([d.index,c.userData.lod?.near,c.userData.lod?.far,...(c.userData.lod?.fine||[]).map(b=>b.index)])){if(x===void 0||x&&!x.array)continue;let b=Nh(c,x?x.array:null,s,void 0,I),w=new ct;for(let p of b)w.union(p),I&&(p.room=!0,p.slack=Math.max(0,s-.02));g.set(x||o,{boxes:b,all:w,bytes:x?x.array.BYTES_PER_ELEMENT:1,count:x?x.count:d.attributes.position.count})}let E={mesh:c,g:d,at:v,levels:g,runs:[],stray:s,indoors:!!h,frame:I,house:!!c.userData.houseWarp,own:c.onBeforeRender!==ma.prototype.onBeforeRender&&!c.userData.early,most:Math.max(...[...g.values()].map(x=>x.boxes.length))};return e.push(E),E}function a(c,s=null){let h=e.find(I=>I.mesh===c),d=c.userData.lod,g=c.geometry.attributes.position;if(!h||!d||!h.at.equals(c.matrixWorld))return;let v=s?{array:s,itemSize:3,count:s.length/3}:g;if(v.isInterleavedBufferAttribute?v.data.array:v.array){for(let I of[d.near,d.far,...(d.fine||[]).map(E=>E.index)])if(I?.array&&!h.levels.has(I)){let E=Nh(c,I.array,h.stray,v,h.frame),x=new ct;for(let b of E)x.union(b),h.frame&&(b.room=!0,b.slack=Math.max(0,h.stray-.02));h.levels.set(I,{boxes:E,all:x,bytes:I.array.BYTES_PER_ELEMENT,count:I.count}),E.length>h.most&&(h.most=E.length,h.runs.length=0)}}}function l(c,s,{whole:h,ranges:d,boxes:g,levels:v},I){let E=e.find(w=>w.mesh===c);if(!E||!E.frame||E.own||!E.levels.has(c.geometry.index))return!1;let x=[],b=new ct;for(let w=0;w<g.length;w+=6){let p=new ct;p.min.fromArray(g,w),p.max.fromArray(g,w+3),p.expandByScalar(E.stray),p.room=!0,p.slack=Math.max(0,E.stray-.02),x.push(p),b.union(p)}return E.levels.set(s,{boxes:x,all:b,bytes:s.array.BYTES_PER_ELEMENT,count:h,ranges:d,levels:v,errors:I}),x.length>E.most&&(E.most=x.length,E.runs.length=0),c.geometry.setIndex(s),c.geometry.setDrawRange(0,h),!0}let f={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function m(c,s,h,d,g=null,v=0){let{mesh:I,g:E,at:x}=c,b=I.geometry===E?c.levels.get(E.index||o):null;if(!b||!I.frustumCulled||!x.equals(I.matrixWorld))return null;let{count:w}=b,p=c.runs[s]||={starts:new Int32Array(c.most),counts:new Int32Array(c.most),count:0,drawn:0},i=Math.max(0,E.drawRange.start),y=Math.min(w,i+E.drawRange.count),B=g?g.grain:0;return v&&p.sight===v&&p.level===b&&p.block===d&&p.grain===B&&p.from===i&&p.upto===y?p.said:(p.sight=v,p.level=b,p.block=d,p.grain=B,p.from=i,p.upto=y,p.said=u(c,b,p,h,d,g,i,y))}function u(c,s,h,d,g,v,I,E){let{boxes:x,bytes:b}=s;if(h.count=h.drawn=0,!d.intersectsBox(s.all))return h;let w=jv(d,s.all);if(g?.apart?.(s.all)&&(g=null),c.own)return x.some(C=>(w||d.intersectsBox(C))&&!(g&&g.hides(C)))?null:f;if(s.ranges){let{ranges:C,levels:S,errors:M}=s,k=0,z=-1;for(let R=0;R<x.length;R++){let T=x[R];if(!(w||d.intersectsBox(T))||g&&g.hides(T))continue;let D=0;if(v){let F=Math.max(T.min.x-v.x,0,v.x-T.max.x),_=Math.max(T.min.y-v.y,0,v.y-T.max.y),L=Math.max(T.min.z-v.z,0,v.z-T.max.z),P=Math.sqrt(F*F+_*_+L*L)*v.grain;for(;D<M.length&&M[D]<=P;)D++}let Q=C[(R*S+D)*2],N=C[(R*S+D)*2+1];N&&(Q===z?h.counts[k-1]+=N:(h.starts[k]=Q*b,h.counts[k++]=N),z=Q+N,h.drawn+=N)}return h.count=k,h}let p=_l*3,i=0,y=-Hh-2,B=0;for(let C=Math.floor(I/p),S=Math.min(x.length,Math.ceil(E/p));C<S;C++){if(!(w||d.intersectsBox(x[C]))||g&&g.hides(x[C]))continue;let M=Math.max(I,C*p),k=Math.min(E,(C+1)*p);i&&C-y<=Hh+1?h.counts[i-1]+=k-B:(h.starts[i]=M*b,h.counts[i++]=k-M),y=C,B=k}h.count=i;for(let C=0;C<i;C++)h.drawn+=h.counts[C];return h}return{add:r,boxesNow:c=>e.find(h=>h.mesh===c&&!h.frame)?.levels.get(c.geometry.index||o)?.boxes||null,has:c=>e.some(s=>s.mesh===c),levelsOf:a,graded:l,pass:m,bodies:e}}var Ph={"Kitchen wildflowers":.6,path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Mc(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(Ph[e.name])return Ph[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===t.materials.pier||n==="WEB_island_mat"?.15:0}var $v=(e,t,n)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)+2*n,Ll=new Map,Oh=(e,t)=>{e&&t&&e!==t&&Ll.set(e,t)};function Uh(e,t){let n=[],o=0;for(let r=0;r<e.length;r+=3){let a=e[r],l=e[r+1],f=e[r+2];t(a)+t(l)+t(f)>=0?(e[o++]=a,e[o++]=l,e[o++]=f):n.push(a,l,f)}return e.set(n,o),o}function qh(e,t,{FrontSide:n,DoubleSide:o}){let r=e.onBeforeRender,a=e.onAfterRender;t.userData.under=o,e.userData.early=!0,e.onBeforeRender=function(l,f,m,...u){r.call(this,l,f,m,...u),t.side=m.matrixWorld.elements[13]<0?o:n},e.onAfterRender=function(...l){t.side=n,a.apply(this,l)}}function Vh(e,t,n){let o=new e.Vector3,r=new e.Vector3,a=new Map,l=n.onBeforeRender;n.onBeforeRender=function(u,A,c,s){l.call(this,u,A,c,s),o.setFromMatrixPosition(c.matrixWorld),a.clear()};let f=u=>{let A=a.get(u);if(A===void 0){let c=u.boundingSphere||u.geometry.boundingSphere;A=c?$v(o,r.copy(c.center).applyMatrix4(u.matrixWorld),c.radius*u.matrixWorld.getMaxScaleOnAxis()):1/0,Ll.has(u)&&(A=Math.max(A,f(Ll.get(u))*1.0001+.001)),a.set(u,A)}return A},m=(u,A)=>{if(u.groupOrder!==A.groupOrder)return u.groupOrder-A.groupOrder;if(u.renderOrder!==A.renderOrder)return u.renderOrder-A.renderOrder;let c=f(u.object),s=f(A.object);return c===s?u.material.id-A.material.id||u.id-A.id:c<s?-1:1};return t.setOpaqueSort(m),m}var{abs:Qc,atan2:Rc,ceil:Kh,cos:Fl,floor:Xs,max:ts,min:Zv,PI:Hl,sin:Nl,sqrt:Yh}=Math,kc=(e,t)=>Yh(e*e+t*t),Ho=300,Cr=.5,ex=84,$s=Kh(ex/Cr),tx=.06,ox=.1,Pl=.06,nx=0;function jh(e,t=.02){let{N:n,x0:o,z0:r,cw:a,ch:l,h:f}=e,m=new Float32Array(Ho*$s),u=new Float32Array(Ho),A=NaN,c=0,s=0,h=0,d=2*Hl/Ho,g=0,v=!0,I=0,E=(p,i)=>{let y=Xs((p-o)/a-.5),B=Xs((i-r)/l-.5);if(y<0||B<0||y>=n-1||B>=n-1)return-9;let C=B*n+y;return Zv(f[C],f[C+1],f[C+n],f[C+n+1])};function x(p){if(!(p.y<t-.2))return!1;if(Qc(p.x-A)+Qc(p.y-c)+Qc(p.z-s)<Pl)return!0;A=p.x,c=p.y,s=p.z,I=++nx;let i=o+n*a,y=r+n*l;if(g=Xs(kc(ts(o-A,0,A-i),ts(r-s,0,s-y))/Cr)*Cr,v=g<4,h=-Hl,d=2*Hl/Ho,!v){let B=Rc((r+y)/2-s,(o+i)/2-A),C=Fl(B),S=Nl(B),M=0;for(let k of[o-A,i-A])for(let z of[r-s,y-s])M=ts(M,Qc(Rc(C*z-S*k,C*k+S*z)));h=B-M,d=2*M/(Ho-1)}for(let B=0;B<Ho;B++){let C=Fl(h+B*d),S=Nl(h+B*d),M=-1/0,k=!0;u[B]=0;for(let z=0,R=B*$s;z<$s;z++,R++){let T=E(A+C*(g+(z+.5)*Cr),s+S*(g+(z+.5)*Cr));T<t+tx?(M=-1/0,k=!1):(M=ts(M,(T-ox-c)/(g+(z+1)*Cr)),k&&v&&(u[B]=g+(z+1)*Cr)),m[R]=M}}return!0}function b(p){return p.bank>>1!==I&&(p.bank=I*2+(w(p)?1:0)),(p.bank&1)===1}function w({min:p,max:i}){let y=ts(p.x-A,0,A-i.x),B=ts(p.z-s,0,s-i.z),C=kc(y,B)-Pl,S=Xs((C-g)/Cr)-2;if(S<0||S>=$s)return!1;let M=(p.x+i.x)/2-A,k=(p.z+i.z)/2-s,z=Rc(k,M),R=kc(i.x-p.x,i.z-p.z)/2,T=kc(M,k);if(T<2*R)return!1;let D=R/Yh(T*T-R*R),Q=T+R,N=(i.y-c+Pl)/C,F=v?z-h:Rc(Nl(z-h-d*Ho/2),Fl(z-h-d*Ho/2))+d*Ho/2,_=Xs((F-D)/d)-1,L=Kh((F+D)/d)+1;if(!v&&(_<0||L>=Ho))return!1;for(let P=_;P<=L;P++){let H=(P%Ho+Ho)%Ho;if(!(m[H*$s+S]>N)||u[H]&&Q>u[H]-1)return!1}return!0}return{from:x,hides:b}}var Jh=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],rx=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],ax=[7,4,9,9,4,11,4,0,11,11,0,13],Tc=[Jh,rx,ax];function Xh(e,t){let n=0,o=e.length*16;for(;n<o;){let r=n+o>>1;e[r>>4]>t?o=r:n=r+1}return n*3}function $h(e,t,n){let o=e.index.array,r=o.length/48;if(!r||r>65536||!Number.isInteger(r))return null;let a=new Uint32Array(r),l=new Float32Array(r);for(let s=0;s<r;s++){let h=s*48,d=o[h];for(let v=1;v<48;v++)if(o[h+v]!==d+Jh[v])return null;let g=Math.min(4095,Math.max(0,t(d)*4096|0));a[s]=g<<16|s}a.sort();for(let s=0;s<r;s++)l[s]=t(o[(a[s]&65535)*48]);let f=Xh(l,n),m=f/48,u=[],A=0;for(let s of Tc)u.push(A),A+=m*s.length;let c=new o.constructor(A);for(let s=0;s<m;s++){let h=o[(a[s]&65535)*48];Tc.forEach((d,g)=>{for(let v=0;v<d.length;v++)c[u[g]+s*d.length+v]=h+d[v]})}return e.setIndex(new e.index.constructor(c,1)),{split:f,seeds:l,at:u}}function Gl(e,{split:t,seeds:n,at:o},r,a,l){let f=Xh(n,r)/48,m=l?2:Math.min(2,Math.floor(a)),u=Tc[m].length,A=m<2&&f*48===t?Math.floor(f*(a-m)):0;e.setDrawRange(o[m]+A*u,(f-A)*u+(A?A*Tc[m+1].length:0))}function Zh(e,t){let n=e.index.array,o=n.length/3,r=new Float32Array(o);for(let A=0;A<o;A++)r[A]=t(n[A*3]);let a=4096,l=new Uint32Array(a+1),f=A=>Math.min(a-1,Math.max(0,A*a|0));for(let A=0;A<o;A++)l[f(r[A])+1]++;for(let A=0;A<a;A++)l[A+1]+=l[A];let m=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),u=new Float32Array(o);for(let A=0;A<o;A++){let c=l[f(r[A])]++;m[c*3]=n[A*3],m[c*3+1]=n[A*3+1],m[c*3+2]=n[A*3+2],u[c]=r[A]}return e.setIndex(new we(m,1)),u}var em=(e,t)=>{let n=0,o=e.length;for(;n<o;){let r=n+o>>1;e[r]>t?o=r:n=r+1}return n*3},os=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function tm({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:r=null}){let a={uLeafKeep:{value:e},uLeafScale:{value:n}},l=null,f=null,m=e,u=n,A=null,c=0;function s(g,v,I=!1){let E=g.geometry.index.count;if(A=I?$h(g.geometry,v,e):null,f=A?null:Zh(g.geometry,v),l=g,h(m,u),A){let x=null,b=g.geometry;g.onBeforeShadow=()=>{x={...b.drawRange},Gl(b,A,m,1,!0)},g.onAfterShadow=()=>{x&&b.setDrawRange(x.start,x.count),x=null}}console.info(`leaf cards: ${E/3} triangles sorted by seed; the main pass draws ${(g.geometry.drawRange.count/E*100).toFixed(0)} %`)}function h(g,v,I=!1){a.uLeafKeep.value=g,a.uLeafScale.value=v,A?Gl(l.geometry,A,g,c,I):l&&l.geometry.setDrawRange(0,em(f,g))}function d(g,v=0){if(c=r?os(10,17,g)+os(18,30,g):os(Math.max(10,.017*v),Math.max(18,.034*v),g)+os(Math.max(28,.049*v),Math.max(52,.096*v),g),r){let I=os(r.from,r.to,g);m=e+(r.keep-e)*I,u=Math.min(Math.sqrt(.76/m),n)}return m}return{uniforms:a,attach:s,update:d,main:()=>h(m,u),mirror:()=>h(Math.min(t,m*(t/e)),r?u:o,!0),keep:e}}function om({near:e=1,far:t=.3,from:n=40,to:o=90}){let r=[];function a(f,m){let u=Zh(f.geometry,m);f.geometry.computeBoundingSphere(),r.push({o:f,seeds:u})}function l(f){for(let{o:m,seeds:u}of r){let A=m.geometry.boundingSphere.center.clone().applyMatrix4(m.matrixWorld),c=Math.hypot(f.position.x-A.x,f.position.z-A.z)-m.geometry.boundingSphere.radius*m.getWorldScale(new $).x;m.geometry.setDrawRange(0,em(u,e+(t-e)*os(n,o,c)))}}return{attach:a,update:l}}var nm=!1;function tr(e){nm||(nm=!0,Xt({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function rm(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function am(e){addEventListener("error",()=>{rm()&&tr("The island could not load.")}),addEventListener("unhandledrejection",()=>{rm()&&tr("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),tr("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function sm(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}var zt={uniform:{value:new $(0,0,-1)},reach:5.4,step:.6,on:!0,sync:!1,whole:!1},sx=zt.step.toFixed(2),ix=10,Dc=8,Yo=36,sn=12,cm=e=>e!==0&&(e&1)===0,lm=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,fm=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function Am(e,t,n,o,r,a){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let l=o+Math.min(e.getY(t),e.getY(t+1))*a.y-r;if(!(l>.05&&l<.8))return 0;for(let f=t;f<t+2;f++)e.setY(f,e.getY(f)-(l+.02)/a.y);return l}function um(e,t,n){let o=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let a=3*(t[r]+n[r]-2),l=a+3,f=a-6,m=a-3,u=0,A=0;for(let s=0;s<3;s++){let h=e[a+s]+e[l+s]-e[f+s]-e[m+s],d=e[l+s]-e[a+s];u+=h*h/4,A+=d*d}let c=Math.min(.8,.9*Math.sqrt(A)/Math.max(1,Math.sqrt(u)));for(let s=0;s<3;s++){let h=(e[a+s]+e[l+s])/2,d=h+c*(h-(e[f+s]+e[m+s])/2),g=.03*(e[l+s]-e[a+s]);e[a+s]=o(d-g),e[l+s]=o(d+g)}}}var cx=.27,lx=.23,Wl=.22;function dm(e,t,n,o){let r=0,a=[0,0,0,0];for(let l=n;l<o;){if(!cm(t[l*4+3])){l++;continue}let f=l*3;l+=Dc;let m=0,u=0,A=!1,c=0,s=0,h=0,d=0,g=0,v=0;for(let w=0;w<4;w++){let p=f+w*6,i=e[p+3]-e[p],y=e[p+4]-e[p+1],B=e[p+5]-e[p+2],C=(e[p]+e[p+3])/2,S=(e[p+1]+e[p+4])/2,M=(e[p+2]+e[p+5])/2;a[w]=Math.sqrt(i*i+y*y+B*B),a[w]>u&&(u=a[w]),w&&(m+=Math.sqrt((C-d)**2+(S-g)**2+(M-v)**2),i*c+y*s+B*h<0&&(A=!0)),c=i,s=y,h=B,d=C,g=S,v=M}if(!m||!A&&u<=cx*m&&a[3]<=Wl*1.6*u)continue;r++;let I=Math.min(1,lx*m/u),E=0,x=0,b=0;for(let w=0;w<4;w++){let p=f+w*6,i=(e[p+3]-e[p])*E+(e[p+4]-e[p+1])*x+(e[p+5]-e[p+2])*b<0?-1:1,y=i*.5*I*(w===3&&a[3]>Wl*u?Wl*u/a[3]:1);for(let B=0;B<3;B++){let C=(e[p+B]+e[p+B+3])/2,S=y*(e[p+B+3]-e[p+B]);e[p+B]=Math.round(C-S),e[p+B+3]=Math.round(C+S)}E=e[p+3]-e[p],x=e[p+4]-e[p+1],b=e[p+5]-e[p+2]}}return r}function fx(e,t,n,o){let r=n.length/4,a=0,l=c=>{for(let s=0;s<r;)cm(n[s*4+3])?((e[(s+6)*3+1]||e[(s+7)*3+1])&&c(s),s+=Dc):s++};l(()=>a++);let f=new Int16Array(a*Yo),m=new Uint8Array(a*sn),u=new Float32Array(a),A=0;return l(c=>{let s=A*Yo,h=A*sn;for(let d=c;d<c+Dc;d++)f[s++]=e[d*3],f[s++]=e[d*3+1],f[s++]=e[d*3+2],f[s++]=d-c&1?d-c===1?o[c]-32768:0:Math.round(t[d*4+3]*32767/255);for(let d=0;d<4;d++)f[s++]=n[c*4+d];for(let d=c;d<c+Dc;d+=2)for(let g=0;g<3;g++)m[h++]=t[d*4+g]+t[d*4+4+g]+1>>1;u[A++]=o[c]/65535}),{count:a,shape:f,tint:m,own:u}}var hm="swA swB swC swD swE swF swG swH".split(" "),mm=`
  uniform vec3 uSward;
  #ifdef SWARD
  uniform vec3 uRootC, uRootH; attribute vec4 _root3q;
  attribute vec4 ${hm.join(", ")}, swT0, swT1, swT2;
  vec3 swPos, swTint; vec4 _height4; float _phase;
  #define position swPos


  void swardPoint() {
    float t = float(gl_VertexID >> 1) / float(SWARD), u = 1. - t, at = 3. * t, off = distance(cameraPosition.xz, uRootC.xz + uRootH.xz * _root3q.xz), far = sqrt(max(uSward.z, .01)) - ${sx}, away = smoothstep(.66 * far, far, off);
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
`,pm=`
  #ifdef BLADE_NEAR
  { vec2 off = _root - uSward.xy; bool here = dot(off, off) < uSward.z && mod(floor(_root3q.w * 32767. + .5), 2.) < .5 && uMirror < .5;
    #ifdef SWARD
    here = !here;
    #endif
    if (here) transformed.xyz = vec3(0., -1.0e4, 0.); }
  #endif
`;function Ax(e,t,n,o){let r=s=>{let h=Math.sin(n*917.3+s*78.2)*43758.5;return h-Math.floor(h)},a=1.5*(r(1)-.5),l=Math.cos(a)*(.78+.18*r(2)),f=Math.sin(a)*(.78+.18*r(2)),m=6.2832*r(3),u=.08+.11*r(4),A=.74+.24*r(5);for(let s=t;s<t+32;s+=4){let h=e[s],d=e[s+2];e[s]=l*h+f*d,e[s+1]*=A,e[s+2]=l*d-f*h}e[t+15]=32767;let c=(s,h)=>{e[t+s]=Math.max(-32767,Math.min(32767,e[t+s]+h/o[s-32]))};c(32,u*Math.cos(m)),c(33,-.012),c(34,u*Math.sin(m))}function ux(e,t,n){let o=.8+.09*(n*13.7%1);for(let r=t;r<t+sn;r++)e[r]=Math.round(e[r]*(r%3===(t+2)%3?Math.min(1,o+.07):o))}var Zs=3,cn=12,No=1.2,dx=.9,hx=(e,t)=>e*e+t*t<No*No?0:1+Math.min(cn-1,Math.floor((Math.atan2(t,e)/Math.PI+1)*cn/2)),or=[2,3],mx=e=>e<or[0]?0:e<or[1]?1:2,im=(e,t)=>e<0?0:e===0?No:e>or.length?t:or[e-1],px=(e,t,n=No)=>[e,e+1].flatMap(o=>{let r=(o*2/cn-1)*Math.PI;return[n*Math.cos(Math.PI/cn),t/Math.cos(Math.PI/cn)].map(a=>[a*Math.cos(r),a*Math.sin(r)])}),gx=[[-No,-No],[-No,No],[No,-No],[No,No]];function vx(e,t,n,o,r,a,l,f=No){let m=t<0?gx:px(t,r,f);return e.every(({normal:u,constant:A})=>m.some(([c,s])=>u.x*(n+c)+u.z*(o+s)+Math.max(u.y*a,u.y*l)+A>-dx))}function gm(e,t,{pairs:n=10,reach:o=zt.reach,thick:r=!1,points:a=!1,sync:l=!1}={}){zt.reach=o,zt.sync=l;let f=e.getContext(),m=new je,u=new ao,A=new Map,c=new ke(1e6,1e6),s=null,h=null,d=0,g=[],v=[],I=[],E,x,b=!0,w=0,p=0,i=[];function y(z){let R=[],T=new we(new Float32Array(n*6),3);d=z;for(let Q=2;Q<n*2;Q+=2)R.push(Q-2,Q-1,Q,Q-1,Q+1,Q);E=new b0(new Int16Array(z*Yo),Yo),x=new b0(new Uint8Array(z*sn),sn);for(let Q of[E,x])Q.setUsage(da);let D=new pA(R,1);return Array.from({length:cn+1},()=>Array.from({length:or.length+1},()=>{let Q=new Si;return Q.setIndex(D),Q.setAttribute("position",T),Q.boundingSphere=new Yt,B(Q,0,0),Q}))}function B(z,R,T){let D=R*Yo,Q=R*sn;z.instanceCount=T,z.userData.from=R,z.userData.filled=p,hm.forEach((N,F)=>z.setAttribute(N,new Ln(E,4,D+F*4,!0))),z.setAttribute("_root3q",new Ln(E,4,D+32,!0));for(let N=0;N<3;N++)z.setAttribute("swT"+N,new Ln(x,4,Q+N*4,!0))}function C(z){return h||(h=z.clone(),h.onBeforeCompile=z.onBeforeCompile,Object.hasOwn(z,"customProgramCacheKey")&&(h.customProgramCacheKey=z.customProgramCacheKey),h.defines={...z.defines,SWARD:n-1,...a?{SHADE_AT_POINTS:1}:{}},h.name=(z.name||"blade")+" sward",h)}function S(z){let R=z.mesh.geometry,T=R.attributes,D=T.position.count,Q=[T.position,T.color,T._root3q,T._phase].map(H=>e.isolaAttributes.get(H)?.buffer);if(Q.some(H=>!H))return null;let N=[D*6,D*4,D*8,D*2],F=N.reduce((H,G)=>H+G),_=f.createBuffer(),L=0;f.bindBuffer(f.COPY_WRITE_BUFFER,_),f.bufferData(f.COPY_WRITE_BUFFER,F,f.STREAM_READ),Q.forEach((H,G)=>{f.bindBuffer(f.COPY_READ_BUFFER,H),f.copyBufferSubData(f.COPY_READ_BUFFER,f.COPY_WRITE_BUFFER,0,L,N[G]),L+=N[G]}),f.bindBuffer(f.COPY_READ_BUFFER,null),f.bindBuffer(f.COPY_WRITE_BUFFER,null);let P=zt.sync?null:f.fenceSync(f.SYNC_GPU_COMMANDS_COMPLETE,0);return f.flush(),{buffer:_,wait:P,n:D,total:F,seen:w,blades:null}}function M(z){if(z.blades)return!0;if(z.wait){let D=f.clientWaitSync(z.wait,0,0);if(D!==f.ALREADY_SIGNALED&&D!==f.CONDITION_SATISFIED)return!1;f.deleteSync(z.wait)}let R=new ArrayBuffer(z.total),T=z.n;return f.bindBuffer(f.COPY_READ_BUFFER,z.buffer),f.getBufferSubData(f.COPY_READ_BUFFER,0,new Uint8Array(R)),f.bindBuffer(f.COPY_READ_BUFFER,null),f.deleteBuffer(z.buffer),z.buffer=z.wait=null,z.blades=fx(new Int16Array(R,0,T*3),new Uint8Array(R,T*6,T*4),new Int16Array(R,T*10,T*4),new Uint16Array(R,T*18,T)),b=!0,!0}function k(z,R,T){let D=t.c.value,Q=t.h.value,N=[Q.x/32767,Q.y/32767,Q.z/32767],F=zt.reach*zt.reach,_=Math.ceil(zt.reach*3),L=Array.from({length:(cn+1)*_},()=>[]),P=0,H=0;if(T.forEach(({blades:O},V)=>{for(let J=0;J<O.count;J++){let q=J*Yo+32,W=D.x+N[0]*O.shape[q]-z,U=D.z+N[2]*O.shape[q+2]-R,te=W*W+U*U;if(te>=F)continue;let oe=Math.sqrt(te);O.own[J]<=Math.max(Di(Math.max(0,oe-1)),Di(oe),Di(oe+1))+1e-4&&(L[hx(W,U)*_+Math.floor(oe*3)].push(V*65536+J),P+=r?2:1)}}),P>d){for(let O of i.flat())O.dispose();i=y(Math.ceil(P*1.35)),s.children.forEach((O,V)=>{O.geometry=i[V][0]})}let G=or.length+1;p++,I=Array((cn+1)*G+1).fill(0),g=Array((cn+1)*G).fill(1e9),v=Array((cn+1)*G).fill(-1e9);for(let O=0;O<L.length;O++){let V=O%_,J=Math.floor(O/_)*G+mx((V+.5)/3);(V===0||V===or[0]*3||V===or[1]*3)&&(I[J]=H);for(let q of L[O]){let W=T[q>>>16].blades,U=q&65535,te=D.y+N[1]*W.shape[U*Yo+33];te<g[J]&&(g[J]=te),te>v[J]&&(v[J]=te);for(let oe=0;oe<=+r;oe++)E.array.set(W.shape.subarray(U*Yo,(U+1)*Yo),H*Yo),x.array.set(W.tint.subarray(U*sn,(U+1)*sn),H*sn),oe&&(Ax(E.array,H*Yo,W.own[U],N),ux(x.array,H*sn,W.own[U])),H++}}for(let[O,V]of[[E,Yo],[x,sn]])O.clearUpdateRanges(),O.addUpdateRange(0,P*V),O.needsUpdate=!0;I[(cn+1)*G]=P,c.set(z,R),b=!1}return{get mesh(){return s},held:A,state:zt,material:C,update(z){let R=zt.uniform.value,T=Zo[0];if(!T?.near||!T.mesh.parent)return;if(!s){s=new Ot,s.name="near_sward",s.matrixAutoUpdate=!1,s.matrix.copy(T.mesh.matrix),T.mesh.parent.add(s),i=y(1024);for(let[O]of i){let V=new Ce(O,C(T.near));V.name="near_sward",V.renderOrder=-1,V.castShadow=V.frustumCulled=V.matrixAutoUpdate=!1,V.raycast=()=>{},V.layers.set(Zs),s.add(V)}s.updateMatrixWorld(!0)}h.clippingPlanes!==T.near.clippingPlanes&&(h.clippingPlanes=T.near.clippingPlanes,h.clipIntersection=T.near.clipIntersection,h.needsUpdate=!0),w++;let{x:D,y:Q,z:N}=z.position,F=zt.reach+zt.step,_=[],L=zt.on,P=!1;if(zt.on)for(let O of Zo){let{min:V,max:J}=O.c,q=Math.max(V[0]-D,0,D-J[0]),W=Math.max(V[1]-Q,0,Q-J[1]),U=Math.max(V[2]-N,0,N-J[2]);if(q*q+W*W+U*U>F*F)continue;P=!0;let te=A.get(O);if(!te){if(te=S(O),!te){L=!1;continue}A.set(O,te)}te.seen=w,M(te)?_.push(te):L=!1}let H=Math.hypot(D-c.x,N-c.y);if(L&&P&&(b||H>zt.step)){k(D,N,_);for(let[O,V]of A)A.size>ix&&V.seen!==w&&V.blades&&A.delete(O)}let G=zt.on&&P&&Math.hypot(D-c.x,N-c.y)<1.2&&I.at(-1)>0;if(R.set(c.x,c.y,G?zt.reach*zt.reach:-1),s.visible=G,G){z.layers.enable(Zs),z.updateMatrixWorld(),u.setFromProjectionMatrix(m.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse));let O=or.length+1;s.children.forEach((V,J)=>{let q=-1,W=0;for(let ae=0,ee=J*O;ae<O;ae++,ee++)I[ee+1]>I[ee]&&(zt.whole||vx(u.planes,J-1,c.x,c.y,im(ae+1,zt.reach),g[ee]-.05,v[ee],im(ae,zt.reach)))&&(q<0&&(q=ae),W=ae);if(V.visible=q>=0,!V.visible)return;let U=i[J][q],te=I[J*O+q],oe=I[J*O+W+1]-te;(U.userData.from!==te||U.userData.filled!==p)&&B(U,te,oe),U.instanceCount=oe,V.geometry=U})}}}}var zc=8;function vm({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let r=Array.from({length:zc},()=>new Et(0,0,-1e4,0)),a={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new Et(1,1,-1,-1)}},l=-1e9,f=NaN,m=NaN,u=()=>{for(let c of r)c.set(0,0,-1e4,0);l=-1e9};function A(c,s){if(a.uPartNow.value=s,Math.hypot(c.x-f,c.z-m)>2.5&&u(),f=c.x,m=c.z,c.y-e(c.x,c.z)>2.6)r[0].w=0;else{if(s-l>t&&r[0].w>0&&Math.hypot(c.x-r[1].x,c.z-r[1].y)>.05){for(let d=zc-1;d>1;d--)r[d].copy(r[d-1]);r[1].set(c.x,c.z,s,1),l=s}r[0].set(c.x,c.z,s,1)}let h=a.uPartBox.value;h.set(1e9,1e9,-1e9,-1e9);for(let d of r)d.w>0&&s-d.z<o&&(h.x=Math.min(h.x,d.x-n),h.y=Math.min(h.y,d.y-n),h.z=Math.max(h.z,d.x+n),h.w=Math.max(h.w,d.y+n))}return{uniforms:a,update:A,clear:u,on:a.uPartOn}}var _c=(e=.7,t=1.5)=>`
uniform vec4 uPart[${zc}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${zc-1}; i++) {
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
`;var Gt=1,Lc=2.2,xx=e=>Math.pow(Lc/Math.max(e,Lc),1.45),yx={desk:[[2.4,6],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[2.4,4],[3.6,4],[5.2,3],[7.5,3],[10.5,2],[15,2]]},xm={desk:1800,phone:1e3},wx=e=>yx[e].map(([t,n],o,r)=>{let a=o?r[o-1][0]:0;return{to:t,pairs:n,from:a,blades:Math.ceil(xm[e]*xx(a))}});function ym(e,t,n,o=320){let r=new Uint16Array(o*o*2),a=ps.toHalfFloat;for(let f=0,m=0;f<o;f++)for(let u=0;u<o;u++){let A=e.x+(u+.5)/o*e.z,c=e.y+(f+.5)/o*e.w,s=t(A,c);r[m++]=a(s),r[m++]=a(s>.02?Math.max(-.5,Math.min(1,n(A,c))):-.5)}let l=new Go(r,o,o,xn,Ro);return l.magFilter=l.minFilter=Vt,l.generateMipmaps=!1,l.needsUpdate=!0,l.name="turf-map",l}var Ex=`
uniform float uMost, uReach, uPx;
uniform sampler2D uGrassTex; uniform vec2 uGrassMin, uGrassSize; uniform float uGrassLean, uGrassFlut, uWt, uWindMean; uniform vec3 uGustDir, uTurfSun;
uniform mat4 uShMatrix; attribute vec4 aSquare; varying vec3 vC; varying float vAcross;
uvec3 stir(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; return v; }
vec3 lots(ivec3 p){ return vec3(stir(uvec3(p+ivec3(40000))))*(1./4294967295.); }
void main(){
  float t=position.x, side=position.y; int n=gl_InstanceID%int(aSquare.w); float rank=(float(n)+.5)/uMost;
  gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); vAcross=side;

  vec2 root=aSquare.xy+${Gt.toFixed(1)}*fract(aSquare.z+(float(n)+1.)*vec2(.7548776662,.5698402910));
  vec3 h=lots(ivec3(n,ivec2(aSquare.xy)));
  ivec2 cell=ivec2(floor(root/.21)); vec3 tuft=lots(ivec3(cell,7)); vec2 from=root-(vec2(cell)+.25+.5*tuft.xy)*.21;
  root-=from*(.50-.25*h.x);
  vec2 off=root-cameraPosition.xz; vec4 soil=texture2D(uTurf,(root-uGroundBox.xy)/uGroundBox.zw);
  float d=length(vec3(off,cameraPosition.y-soil.r)), share=pow(${Lc.toFixed(1)}/max(d,${Lc.toFixed(1)}),1.45);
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
`,bx=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.+.085*vAcross),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function Bx(e,t,n,o,r,a){let l=n.at(-1).to,f=Math.floor((e.x-l)/Gt),m=Math.floor((e.x+l)/Gt),u=Math.floor((e.z-l)/Gt),A=Math.floor((e.z+l)/Gt),c=[];for(let s=f;s<=m;s++)for(let h=u;h<=A;h++){let d=s*Gt,g=h*Gt,v=o(d,g),I=r(d,g);if(I<v)continue;let E=Math.max(d-e.x,0,e.x-d-Gt),x=Math.max(g-e.z,0,e.z-g-Gt),b=Math.max(v-e.y,0,e.y-I),w=Math.hypot(E,b,x);w>=l||t&&!t.every(({normal:p,constant:i})=>p.x*(d+(p.x>0?Gt+.2:-.2))+p.y*(p.y>0?I+.35:v)+p.z*(g+(p.z>0?Gt+.2:-.2))+i>0)||c.push({x:d,z:g,d:w,level:n.findIndex(p=>w<p.to)})}c.sort((s,h)=>s.d-h.d);for(let s of c)a(s);return c.length}function wm(e,t,n,o){t.uTurf.value=n;let r=wx(e),a=new Ot,l=new je,f=new ao,m=new ke;a.name="fine_turf";let u=new kt({side:ot,defines:{SHADE_AT_POINTS:1},vertexShader:Er+Yn+_c()+Ns+Ed+Ex,fragmentShader:bx,uniforms:{...t,uMost:{value:xm[e]},uReach:{value:r.at(-1).to},uPx:{value:.001}}});u.name="fine turf";let A=n.image.width,c=ps.fromHalfFloat,s=new Map,h=(w,p)=>Math.round(w/Gt)*4096+Math.round(p/Gt);{let w=n.image.data;for(let p=0;p<A;p++)for(let i=0;i<A;i++){let y=(p*A+i)*2,B=c(w[y]);if(c(w[y+1])<=0||B<.05)continue;let C=o.x+(i+.5)/A*o.z,S=o.y+(p+.5)/A*o.w,M=h(Math.floor(C/Gt)*Gt,Math.floor(S/Gt)*Gt),k=s.get(M);k?(k[0]=Math.min(k[0],B),k[1]=Math.max(k[1],B)):s.set(M,[B,B])}}let d=(w,p)=>s.get(h(w,p))?.[0]??1,g=(w,p)=>s.get(h(w,p))?.[1]??0,v=r.map(w=>{let p=new Si,i=[],y=[],B=Math.ceil(Math.PI*((w.to/Gt+1.5)**2-Math.max(0,w.from/Gt-1)**2));for(let M=0;M<w.pairs;M++){let k=M/(w.pairs-1);i.push(k,-1,0,k,1,0),M&&(y.push(M*2-2,M*2-1,M*2),M<w.pairs-1&&y.push(M*2-1,M*2+1,M*2))}p.setAttribute("position",new Ye(i,3)),p.setIndex(y);let C=new EA(new Float32Array(B*4),4,!1,w.blades);C.setUsage(da),p.setAttribute("aSquare",C),p.instanceCount=0;let S=new Ce(p,u);return S.name="fine_turf",S.frustumCulled=S.castShadow=S.matrixAutoUpdate=!1,S.raycast=()=>{},S.renderOrder=-1,S.layers.set(Zs),a.add(S),{m:S,g:p,squares:C,most:B,count:0,blades:w.blades}}),I=()=>{for(let w of v)w.m.visible=w.count>0,w.g.instanceCount=w.count*w.blades,w.count&&(w.squares.clearUpdateRanges(),w.squares.addUpdateRange(0,w.count*4),w.squares.needsUpdate=!0)},E=new Map,x=(w,p)=>{let i=h(w,p),y=E.get(i);return y||E.set(i,y=new ct(new $(w-.15,d(w,p)-.05,p-.15),new $(w+Gt+.15,g(w,p)+.5,p+Gt+.15))),y},b={group:a,levels:r,material:u,on:!0,squares:0,update(w,p){if(a.visible=b.on&&w.position.y<24,!!a.visible){w.layers.enable(Zs),w.updateMatrixWorld(),f.setFromProjectionMatrix(l.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse)),p.getDrawingBufferSize(m),u.uniforms.uPx.value=2/(w.projectionMatrix.elements[5]*m.y);for(let i of v)i.count=0;b.squares=Bx(w.position,f.planes,r,d,g,({x:i,z:y,level:B})=>{let C=v[B];if(C.count>=C.most)return;let S=Math.sin(i*12.9898+y*78.233)*43758.5453;C.squares.array.set([i,y,S-Math.floor(S),C.blades],C.count++*4)}),I()}},cut(w){if(!(!w||!a.visible)){b.squares=0;for(let p of v){let i=p.squares.array,y=0;for(let B=0;B<p.count;B++){let C=B*4;w.hides(x(i[C],i[C+1]))||(y!==B&&i.copyWithin(y*4,C,C+4),y++)}p.count=y,b.squares+=y}I()}}};return b}var Ix=2.823529411764706,Cx=2,Sx=130,Ol=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function Em(e,t,n=0,o=65536){let{nb:r,cnt:a,pat:l,root:f,phase:m,pos:u,hf:A,col:c}=e,s=new Uint32Array(r+1),h=new Map,d=new Map;for(let w=0;w<r;w++)s[w+1]=s[w]+a[w];let g=w=>l[w]*16+a[w],v=(w,p)=>(w+512)*1024+p+512,I=w=>[f[w*3]*1,f[w*3+2]*.68];for(let w=0;w<r;w++)if(m[w]<t){let[p,i]=I(w),y=v(Math.floor(p/256),Math.floor(i/256)),B=h.get(y);B||h.set(y,B=[]),B.push(w),B=d.get(g(w)),B||d.set(g(w),B=[]),B.push(w)}let E=new Float32Array(r);for(let w=0;w<r;w++)if(m[w]<t){let p=255;for(let i=s[w];i<s[w+1];i++)p=Math.min(p,A[i*4]);E[w]=p*Ix}let x=(w,p,i)=>{let y=f[w*3+1]*.033,B=Math.floor(p/256),C=Math.floor(i/256),S=0,M=0;for(let k=B-1;k<=B+1;k++)for(let z=C-1;z<=C+1;z++)for(let R of h.get(v(k,z))||[]){if(E[R]>600)continue;let T=f[R*3]*1-p,D=f[R*3+2]*.68-i,Q=1/(T*T+D*D+900);S+=Q*(f[R*3+1]*.033-E[R]),M+=Q}return M?y-S/M:0},b=0;for(let w=0;w<r;w++){if(m[w]<t||m[w]>=o)continue;let[p,i]=I(w),y=Ol(n+w),B=Ol(n+w+1540483477),C=y*6.283185307179586,S=380+380*B,M=p+S*Math.cos(C),k=i+S*Math.sin(C),z=g(w),R=-1,T=1/0,D=Math.floor(M/256),Q=Math.floor(k/256),N=x(w,p,i);if(N>Sx)continue;for(let O=0;O<=3&&(O-1)*256<T;O++)for(let V=D-O;V<=D+O;V++)for(let J=Q-O;J<=Q+O;J++)if(Math.max(Math.abs(V-D),Math.abs(J-Q))===O)for(let q of h.get(v(V,J))||[]){if(g(q)!==z)continue;let W=Math.hypot(f[q*3]*1-M,f[q*3+2]*.68-k)+Cx*Math.abs(E[q]-N);W<T&&(T=W,R=q)}if(R<0){let O=d.get(z);if(!O)continue;R=O[Math.floor(B*O.length)]}let F=(Ol(n+w+461845907)-.5)*.9,_=Math.cos(F),L=Math.sin(F),P=s[w]*4,H=s[R]*4,G=a[w]*4;for(let O=0;O<G;O+=4){let V=u[H+O],J=u[H+O+2];u[P+O]=Math.round(_*V+L*J),u[P+O+1]=u[H+O+1],u[P+O+2]=Math.round(_*J-L*V),A[P+O]=A[H+O],c[P+O]=c[H+O],c[P+O+1]=c[H+O+1],c[P+O+2]=c[H+O+2]}b++}return b}var Kl="ISOLA_meadow_codec",Mx=843271497,ql=11,Fc=1<<ql,bm=1<<23,Hc=64,Vl=Hc+88,Qx=0,Rx=1,kx=11,Tx=12,Dx=13,zx=14,_x=24,Sm=32,Mm=Sm+128,Qm=Mm+64,Rm=Qm+48,Bm=Rm+8;var Im=e=>e>>>1^-(e&1),Lx=255/720,km=8192,Yl=32768,Fx=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function Nc(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function Gc(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function Pc(e,t,n,o,r){let a=Gc(e,t,n,r),l=n-.5-a*o,f=n+.5-a*o,m=l>e[t]?l:e[t],u=f<e[t+1]?f:e[t+1];return m<u?(e[t]=m,e[t+1]=u,!0):(e[t]=l,e[t+1]=f,!1)}var Hx=(e,t)=>e>>t&1&&e>>t+1===0;function Ul(e,t,n,o,r,a,l){let f=new Float64Array(2),m=!1;for(let u=0;u<n;u++){if(Hx(l,u))continue;if(!m){Nc(f,0,e[(t+u)*4+o]),m=!0;continue}let A=e[(t+u)*4+o],c=Gc(f,0,A,a),s=Math.round(c*r+f[0]),h=Math.round(c*r+f[1]);if(A!==s&&(A!==h||h===s)||!Pc(f,0,A,r,a))return 0}return 1}function Nx(e,t,n){let o=255;for(let a=0;a<n;a++)e[(t+a)*4]<o&&(o=e[(t+a)*4]);let r=0;for(let a=0;a<n;a++)e[(t+a)*4]===o&&(r|=1<<a);return r}function Px(e,t,n,o){let{nb:r,cnt:a,pat:l,root:f}=n,m=0,u=0,A=0;for(let s=0;s<r;s++){let h=a[s]=e.res(Qx,8,a[s]);l[s]=e.res(Rx+(h<9?h:9),0,l[s]),m=f[s*3]=e.res(kx,m,f[s*3]),u=f[s*3+1]=e.res(Tx,u,f[s*3+1]),A=f[s*3+2]=e.res(Dx,A,f[s*3+2])}let c=new Uint32Array(r+1);for(let s=0;s<r;s++)c[s+1]=c[s]+a[s];Cm(e,n,o,c,!0),t&&Cm(t,n,o,c,!1)}function Cm(e,t,n,o,r){let{nb:a,cnt:l,pat:f,phase:m,pos:u,hf:A,col:c}=t,s=e.enc,h=n.w,d=n.cw,g=n.cs,v=[n.step[0],n.step[2],n.step[1]],I=v.map(C=>1/C),E=new Float64Array(24),x=new Float64Array(32),b=new Float64Array(6),w=new Float64Array(3),p=[];for(let C of Object.keys(h)){let S=new Float64Array(256);h[C].forEach((M,k)=>{M&&M.forEach((z,R)=>z.forEach((T,D)=>{S[(k*4+R)*8+D]=T}))}),p[C]=S}let i=128,y=128,B=128;for(let C=0;C<a;C++){if(m[C]<km!==r)continue;let S=o[C],M=l[C],k=f[C],z=k===0&&M===8?0:1,R=p[k],T=d[k],D=e.res(zx+(M<9?M:9),3,s?Nx(A,S,M):0),Q=e.res(_x+z,5,s?Ul(u,S,M,0,v[0],I[0],D)|Ul(u,S,M,1,v[1],I[1],D)<<1|Ul(u,S,M,2,v[2],I[2],D)<<2:0),N=0,F=0,_=0,L=!1;for(let G=0;G<M;G++){let O=(S+G)*4,V=D>>G&1,J=V&&D>>G+1===0,q=Sm+(z*8+(G<7?G:7))*8;if(J)u[O]=e.res(q+6,-N,u[O]),u[O+2]=e.res(q+6,-_,u[O+2]),u[O+1]=e.res(q+6,-F,u[O+1]);else{if(G===0)w[0]=0,w[1]=0,w[2]=0;else if(R){let oe=E[0],ae=E[1],ee=E[2],X=G*32;for(let Z=1;Z<G;Z++){let se=x[Z*4],Ae=x[Z*4+1],re=x[Z*4+2],he=R[X+Z-1],ue=R[X+8+Z-1];oe+=he*se-ue*re,ee+=he*re+ue*se,ae+=R[X+16+Z-1]*Ae+R[X+24+Z-1]*x[Z*4+3]}w[0]=oe,w[1]=ae,w[2]=ee}else w[0]=E[(G-1)*3],w[1]=E[(G-1)*3+1],w[2]=E[(G-1)*3+2];for(let oe=0;oe<3;oe++){let ae=O+oe;if(L&&Q>>oe&1){let ee=v[oe],X=e.res(q+3+oe,Gc(b,oe*2,w[oe],I[oe]),s?Gc(b,oe*2,u[ae],I[oe]):0),Z=X*ee+b[oe*2],se=X*ee+b[oe*2+1],Ae=Math.round(Z),re=Math.round(se);if(Ae===re)u[ae]=Ae;else{let he=(Ae+.5-Z)/(se-Z),ue=he<0?0:he>=1?7:Math.floor(he*8);u[ae]=Ae+e.res(Rm+ue,0,u[ae]-Ae)}}else u[ae]=e.res(q+oe,Math.round(w[oe]),u[ae])}}let W=u[O],U=u[O+1],te=u[O+2];if(E[G*3]=W,E[G*3+1]=U,E[G*3+2]=te,G){let oe=W-E[0],ae=te-E[2];x[G*4]=oe,x[G*4+1]=U-E[1],x[G*4+2]=ae,x[G*4+3]=Math.sqrt(oe*oe+ae*ae)}V&&(N+=W,F+=U,_+=te),!J&&(L?(Q&1&&Pc(b,0,W,v[0],I[0]),Q&2&&Pc(b,2,U,v[1],I[1]),Q&4&&Pc(b,4,te,v[2],I[2])):(Nc(b,0,W),Nc(b,2,U),Nc(b,4,te),L=!0))}let P=-1;for(let G=0;G<M;G++){let O=(S+G)*4,V=D>>G&1,J=Mm+(z*8+(G<7?G:7))*4,q;if(V&&P>=0)q=e.res(J,P,A[O]);else{let W=-1,U=-1;for(let oe=G-1;oe>=0;oe--){let ae=A[(S+oe)*4];if(ae>0&&ae<255){W=oe;break}U<0&&(U=oe)}let te=W>=0?1:2;if(W<0&&(W=U),W>=0){let oe=Math.round(A[(S+W)*4]+Lx*(E[G*3+1]-E[W*3+1]));oe=oe<0?0:oe>255?255:oe,q=e.res(J+te,oe,A[O])}else q=e.res(J+3,0,A[O])}A[O]=q,V&&P<0&&(P=q)}let H=S*4;for(let G=0;G<M;G++){let O=(S+G)*4,V=z*8+(G<7?G:7),J=Qm+V*3,q=T&&T[G],W,U,te;if(G===0)W=y,U=i,te=B;else if(q){let se=c[H],Ae=c[H+1],re=c[H+2],he=q[0],ue=q[1],Se=q[2];U=se+he[G-1],W=Ae+ue[G-1],te=re+Se[G-1];for(let Be=1;Be<G;Be++){let xe=H+Be*4;U+=he[Be-1]*(c[xe]-se),W+=ue[Be-1]*(c[xe+1]-Ae),te+=Se[Be-1]*(c[xe+2]-re)}}else U=c[O-4],W=c[O-3],te=c[O-2];let oe=e.res(J+1,Math.round(W),c[O+1]),ae=oe-W,ee=g[V],X=e.res(J,Math.round(U+ee[0]*ae),c[O]),Z=e.res(J+2,Math.round(te+ee[1]*ae),c[O+2]);c[O]=X,c[O+1]=oe,c[O+2]=Z,G===0&&(i=X,y=oe,B=Z)}}}function Tm(e){let t=0,n=()=>{let l=0,f=0,m;do m=e[t++],l+=(m&127)*2**f,f+=7;while(m&128);return l},o=new Uint32Array(Bm*Vl),r=new Uint8Array(Bm*Fc),a=n();for(let l=0;l<a;l++){let f=n(),m=n(),u=0,A=0;for(let c=0;c<m;c++){u+=n();let s=n();o[f*Vl+u]=s|A<<16,r.fill(u,f*Fc+A,f*Fc+A+s),A+=s}}return{fc:o,lut:r}}var Wc=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,r=o&Fc-1,a=this.lut[t<<ql|r],l=this.fc[t*Vl+a];if(o=(l&65535)*(o>>>ql)+r-(l>>>16),o<bm){let u=this.buf;do o=(o<<8|u[this.p++])>>>0;while(o<bm)}if(this.x=o,a<Hc)return n+Im(a);let f=a-Hc,m=f>>2;return n+Im(((4|f&3)<<m|this.raw(m))+Hc-4)}};function Dm(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==Mx)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return r.body=8+o,r}function Gx(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function zm(e,t,n,o,r,a=!1){let l=Gx(n.nb,n.nv);for(let f=0;f<n.nb;f++)l.phase[f]=Fx(n.b0+f);return Px(new Wc(e,o.rans,o.bits),r?new Wc(e,r.rans,r.bits):null,l,t),a&&!r&&Em(l,km,n.b0,a===!0?65536:a),Wx(l)}var _m={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function Wx(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),r=new Uint8Array(t*4),a=new Uint8Array(t*4);for(let l=0;l<t;l++)n[l*4]=e.root[l*3],n[l*4+1]=e.root[l*3+1],n[l*4+2]=e.root[l*3+2],o[l*2]=e.phase[l],r[l*4]=e.cnt[l],a[l*4]=e.pat[l];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:r.buffer,pattern:a.buffer}}function jl(e,t,n,o){let r=t instanceof Uint8Array?t:new Uint8Array(t),a=e.body+e.tablesLength+o.a,l={rans:r.subarray(a,a+o.aRans),bits:r.subarray(a+o.aRans,a+o.aRans+o.aBits)},f=null;if(n){let m=n instanceof Uint8Array?n:new Uint8Array(n);f={rans:m.subarray(o.b,o.b+o.bRans),bits:m.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a:l,b:f}}function Jl(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}function Ox(e){let t={},n=[];for(let[o,[r,a,l]]of Object.entries(_m)){let f=r*a,m=l==="b",u=new Uint8Array((m?e.nb:e.nv)*f);n.push({name:o,dst:u,stride:f,blade:m}),t[o]=u.buffer}return{views:t,put(o,r){let a=e.segments[o];for(let{name:l,dst:f,stride:m,blade:u}of n)f.set(new Uint8Array(r[l]),(u?a.b0:a.v0)*m)}}}var Lm=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function Ux(e,t,{workerUrl:n,workers:o=4,twins:r=!1}={}){let a=Dm(e),l=a.segments,f=Math.min(l.length,o),m=Ox(a),u=async()=>{let c=Tm(Jl(a,e));for(let[s,h]of l.entries()){await new Promise(v=>setTimeout(v,0));let{a:d,b:g}=jl(a,e,t,h);m.put(s,zm(c,a.params,h,d,g,r))}return{header:a,views:m.views}};if(!n||f<1||typeof Worker>"u")return u();let A=[];try{await new Promise((c,s)=>{let h=0,d=0,g=v=>{if(h>=l.length)return;let I=h++,{a:E,b:x}=jl(a,e,t,l[I]),b={i:I,seg:l[I],params:a.params,twins:r,a:Lm(E),b:Lm(x)};v.tables||(b.tables=Jl(a,e).slice(),v.tables=!0),v.postMessage(b,[b.a.rans.buffer,b.a.bits.buffer,...b.b?[b.b.rans.buffer,b.b.bits.buffer]:[],...b.tables?[b.tables.buffer]:[]])};for(let v=0;v<f;v++){let I=new Worker(n,{type:"module"});I.onmessage=({data:E})=>{if(E.error){s(new Error("meadow worker: "+E.error));return}try{m.put(E.i,E.views)}catch(x){s(x);return}++d===l.length?c():g(I)},I.onerror=E=>s(E.error||new Error("meadow worker: "+(E.message||"failed to start"))),A.push(I),g(I)}})}catch(c){return console.warn("meadow: decoding on the main thread ("+c.message+")"),u()}finally{for(let c of A)c.terminate()}return{header:a,views:m.views}}var Oc=class{constructor(t,n){this.name=Kl,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[Kl];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let r=performance.now();return Ux(o,this.opts.rest,this.opts).then(a=>(this.ms=performance.now()-r,a))})),this.decoded.then(o=>o.views[n.stream])):null}};async function Fm(e,t,n,o){let r=new Uint32Array(e.count+1),a=new Uint16Array(e.count),l=0;for(let f=0;f<e.count;f++){f&&!(f&16383)&&await o();let m=e.getX(f);r[f+1]=r[f]+m,a[f]=Math.round(t.getX(f)*65535),(!n||a[f]<32768||a[f]===65535)&&(l+=m)}return{fileStart:r,bph:a,capacity:l}}async function Hm(e,t,n,o,r=!1){let a=e.position,l=e.color,f=e._height4;if(Object.keys(e).length!==3||!a?.normalized||!l?.normalized||!f?.normalized||a.itemSize!==3||l.itemSize!==3||f.itemSize!==4||a.data?.stride!==4||l.data?.stride!==4||a.offset||l.offset||f.isInterleavedBufferAttribute||a.count!==l.count||a.count!==f.count||!(a.array instanceof Int16Array&&l.array instanceof Uint8Array&&f.array instanceof Uint8Array))return null;let m=a.array,u=l.array,A=f.array,c=t.length-1,s=t[c],h=r||s===a.count,d=h?m:new Int16Array(3*s),g=h?u:new Uint8Array(4*s);function v(I,E){let x=3*t[I],b=4*t[I];for(let w=I;w<E;w++){let p=4*t[w+1];for(let i=4*n[w];b<p;i+=4)d[x++]=m[i],d[x++]=m[i+1],d[x++]=m[i+2],g[b++]=u[i],g[b++]=u[i+1],g[b++]=u[i+2],g[b++]=A[i]}}for(let I=0;I<c;I+=8192)I&&await o(),v(I,Math.min(I+8192,c));return{position:new we(d.subarray(0,3*s),3,!0),paint(I,E,x){let b=new wA(g.subarray(4*E,4*x),4);I.setAttribute("color",new Ln(b,3,0,!0)),I.setAttribute("_height4",new Ln(b,1,3,!0))}}}var qx=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:o,msg:r,transfer:a}=this.queue.shift();this.workersResolve[e]=o,this.workers[e].postMessage(r,a)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let o=this._getIdleWorker();o!==-1?(this._initWorker(o),this.workerStatus|=1<<o,this.workersResolve[o]=n,this.workers[o].postMessage(e,t)):this.queue.push({resolve:n,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},Vx=0,Nm=2,Kx=1,Pm=2,Yx=0,jx=1,Jx=10,Xx=0,Om=9,Um=15,qm=16,Vm=22,Km=37,Ym=43,jm=76,Jm=83,Xm=97,$m=100,Zm=103,ep=109,tp=165,op=166,$x=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},ei=class{constructor(e,t,n,o){this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=o,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,o=0;for(;this._dataView.getUint8(this._offset)!==t&&o<e;)o++,this._offset++;return o<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,o)}},w6=new Uint8Array([0]),yo=[171,75,84,88,32,50,48,187,13,10,26,10];function Gm(e){return typeof TextDecoder<"u"?new TextDecoder().decode(e):Buffer.from(e).toString("utf8")}function Zx(e){let t=new Uint8Array(e.buffer,e.byteOffset,yo.length);if(t[0]!==yo[0]||t[1]!==yo[1]||t[2]!==yo[2]||t[3]!==yo[3]||t[4]!==yo[4]||t[5]!==yo[5]||t[6]!==yo[6]||t[7]!==yo[7]||t[8]!==yo[8]||t[9]!==yo[9]||t[10]!==yo[10]||t[11]!==yo[11])throw new Error("Missing KTX 2.0 identifier.");let n=new $x,o=17*Uint32Array.BYTES_PER_ELEMENT,r=new ei(e,yo.length,o,!0);n.vkFormat=r._nextUint32(),n.typeSize=r._nextUint32(),n.pixelWidth=r._nextUint32(),n.pixelHeight=r._nextUint32(),n.pixelDepth=r._nextUint32(),n.layerCount=r._nextUint32(),n.faceCount=r._nextUint32();let a=r._nextUint32();n.supercompressionScheme=r._nextUint32();let l=r._nextUint32(),f=r._nextUint32(),m=r._nextUint32(),u=r._nextUint32(),A=r._nextUint64(),c=r._nextUint64(),s=new ei(e,yo.length+o,3*a*8,!0);for(let D=0;D<a;D++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+s._nextUint64(),s._nextUint64()),uncompressedByteLength:s._nextUint64()});let h=new ei(e,l,f,!0),d={vendorId:h._skip(4)._nextUint16(),descriptorType:h._nextUint16(),versionNumber:h._nextUint16(),descriptorBlockSize:h._nextUint16(),colorModel:h._nextUint8(),colorPrimaries:h._nextUint8(),transferFunction:h._nextUint8(),flags:h._nextUint8(),texelBlockDimension:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],bytesPlane:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],samples:[]},g=(d.descriptorBlockSize/4-6)/4;for(let D=0;D<g;D++){let Q={bitOffset:h._nextUint16(),bitLength:h._nextUint8(),channelType:h._nextUint8(),samplePosition:[h._nextUint8(),h._nextUint8(),h._nextUint8(),h._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&Q.channelType?(Q.sampleLower=h._nextInt32(),Q.sampleUpper=h._nextInt32()):(Q.sampleLower=h._nextUint32(),Q.sampleUpper=h._nextUint32()),d.samples[D]=Q}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(d);let v=new ei(e,m,u,!0);for(;v._offset<u;){let D=v._nextUint32(),Q=v._scan(D),N=Gm(Q),F=v._scan(D-Q.byteLength);n.keyValue[N]=N.match(/^ktx/i)?Gm(F):F,v._offset%4&&v._skip(4-v._offset%4)}if(c<=0)return n;let I=new ei(e,A,c,!0),E=I._nextUint16(),x=I._nextUint16(),b=I._nextUint32(),w=I._nextUint32(),p=I._nextUint32(),i=I._nextUint32(),y=[];for(let D=0;D<a;D++)y.push({imageFlags:I._nextUint32(),rgbSliceByteOffset:I._nextUint32(),rgbSliceByteLength:I._nextUint32(),alphaSliceByteOffset:I._nextUint32(),alphaSliceByteLength:I._nextUint32()});let B=A+I._offset,C=B+b,S=C+w,M=S+p,k=new Uint8Array(e.buffer,e.byteOffset+B,b),z=new Uint8Array(e.buffer,e.byteOffset+C,w),R=new Uint8Array(e.buffer,e.byteOffset+S,p),T=new Uint8Array(e.buffer,e.byteOffset+M,i);return n.globalData={endpointCount:E,selectorCount:x,imageDescs:y,endpointsData:k,selectorsData:z,tablesData:R,extendedData:T},n}var Xl,nr,rf,$l={env:{emscripten_notify_memory_growth:function(e){rf=new Uint8Array(nr.exports.memory.buffer)}}},e5=class{init(){return Xl||(Xl=typeof fetch<"u"?fetch("data:application/wasm;base64,"+Wm).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,$l)).then(this._init):WebAssembly.instantiate(Buffer.from(Wm,"base64"),$l).then(this._init),Xl)}_init(e){nr=e.instance,$l.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!nr)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,o=nr.exports.malloc(n);rf.set(e,o),t=t||Number(nr.exports.ZSTD_findDecompressedSize(o,n));let r=nr.exports.malloc(t),a=nr.exports.ZSTD_decompress(r,t,o,n),l=rf.slice(r,r+a);return nr.exports.free(o),nr.exports.free(r),l}},Wm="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",Zl=new WeakMap,ef=0,tf,Zr=class ti extends QA{constructor(t){super(t),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new qx,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return this.workerConfig={astcSupported:await t.hasFeatureAsync("texture-compression-astc"),etc1Supported:await t.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await t.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await t.hasFeatureAsync("texture-compression-bc"),bptcSupported:await t.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await t.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-bc"),bptcSupported:t.hasFeature("texture-compression-bptc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let t=new Ci(this.manager);t.setPath(this.transcoderPath),t.setWithCredentials(this.withCredentials);let n=t.loadAsync("basis_transcoder.js"),o=new Ci(this.manager);o.setPath(this.transcoderPath),o.setResponseType("arraybuffer"),o.setWithCredentials(this.withCredentials);let r=o.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([n,r]).then(([a,l])=>{let f=ti.BasisWorker.toString(),m=["/* constants */","let _EngineFormat = "+JSON.stringify(ti.EngineFormat),"let _TranscoderFormat = "+JSON.stringify(ti.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(ti.BasisFormat),"/* basis_transcoder.js */",a,"/* worker */",f.substring(f.indexOf("{")+1,f.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([m])),this.transcoderBinary=l,this.workerPool.setWorkerCreator(()=>{let u=new Worker(this.workerSourceURL),A=this.transcoderBinary.slice(0);return u.postMessage({type:"init",config:this.workerConfig,transcoderBinary:A},[A]),u})}),ef>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),ef++}return this.transcoderPending}load(t,n,o,r){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let a=new Ci(this.manager);a.setResponseType("arraybuffer"),a.setWithCredentials(this.withCredentials),a.load(t,l=>{if(Zl.has(l))return Zl.get(l).promise.then(n).catch(r);this._createTexture(l).then(f=>n?n(f):null).catch(r)},o,r)}_createTextureFrom(t,n){let{faces:o,width:r,height:a,format:l,type:f,error:m,dfdFlags:u}=t;if(f==="error")return Promise.reject(m);let A;if(n.faceCount===6)A=new SA(o,l,lo);else{let c=o[0].mipmaps;A=n.layerCount>1?new CA(c,r,a,n.layerCount,l,lo):new w0(c,r,a,l,lo)}return A.minFilter=o[0].mipmaps.length===1?Vt:xi,A.magFilter=Vt,A.generateMipmaps=!1,A.needsUpdate=!0,A.colorSpace=np(n),A.premultiplyAlpha=!!(u&Kx),A}async _createTexture(t,n={}){let o=Zx(new Uint8Array(t));if(o.vkFormat!==Xx)return o5(o);let r=n,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:r},[t])).then(l=>this._createTextureFrom(l.data,o));return Zl.set(t,{promise:a}),a}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),ef--,this}};Zr.BasisFormat={ETC1S:0,UASTC_4x4:1};Zr.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16};Zr.EngineFormat={RGBAFormat:ko,RGBA_ASTC_4x4_Format:cA,RGBA_BPTC_Format:lA,RGBA_ETC2_EAC_Format:iA,RGBA_PVRTC_4BPPV1_Format:rA,RGBA_S3TC_DXT5_Format:oA,RGB_ETC1_Format:aA,RGB_ETC2_Format:sA,RGB_PVRTC_4BPPV1_Format:nA,RGBA_S3TC_DXT1_Format:tA};Zr.BasisWorker=function(){let e,t,n,o=_EngineFormat,r=_TranscoderFormat,a=_BasisFormat;self.addEventListener("message",function(d){let g=d.data;switch(g.type){case"init":e=g.config,l(g.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:v,buffers:I,width:E,height:x,hasAlpha:b,format:w,dfdFlags:p}=f(g.buffer);self.postMessage({type:"transcode",id:g.id,faces:v,width:E,height:x,hasAlpha:b,format:w,dfdFlags:p},I)}catch(v){console.error(v),self.postMessage({type:"error",id:g.id,error:v.message})}});break}});function l(d){t=new Promise(g=>{n={wasmBinary:d,onRuntimeInitialized:g},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function f(d){let g=new n.KTX2File(new Uint8Array(d));function v(){g.close(),g.delete()}if(!g.isValid())throw v(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let I=g.isUASTC()?a.UASTC_4x4:a.ETC1S,E=g.getWidth(),x=g.getHeight(),b=g.getLayers()||1,w=g.getLevels(),p=g.getFaces(),i=g.getHasAlpha(),y=g.getDFDFlags(),{transcoderFormat:B,engineFormat:C}=c(I,E,x,i);if(!E||!x||!w)throw v(),new Error("THREE.KTX2Loader:	Invalid texture");if(!g.startTranscoding())throw v(),new Error("THREE.KTX2Loader: .startTranscoding failed");let S=[],M=[];for(let k=0;k<p;k++){let z=[];for(let R=0;R<w;R++){let T=[],D,Q;for(let F=0;F<b;F++){let _=g.getImageLevelInfo(R,F,k);k===0&&R===0&&F===0&&(_.origWidth%4!==0||_.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),w>1?(D=_.origWidth,Q=_.origHeight):(D=_.width,Q=_.height);let L=new Uint8Array(g.getImageTranscodedSizeInBytes(R,F,0,B));if(!g.transcodeImage(L,R,F,k,B,0,-1,-1))throw v(),new Error("THREE.KTX2Loader: .transcodeImage failed.");T.push(L)}let N=h(T);z.push({data:N,width:D,height:Q}),M.push(N.buffer)}S.push({mipmaps:z,width:E,height:x,format:C})}return v(),{faces:S,buffers:M,width:E,height:x,hasAlpha:i,format:C,dfdFlags:y}}let m=[{if:"astcSupported",basisFormat:[a.UASTC_4x4],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[o.RGBA_ASTC_4x4_Format,o.RGBA_ASTC_4x4_Format],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[o.RGBA_BPTC_Format,o.RGBA_BPTC_Format],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.BC1,r.BC3],engineFormat:[o.RGBA_S3TC_DXT1_Format,o.RGBA_S3TC_DXT5_Format],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[o.RGB_ETC2_Format,o.RGBA_ETC2_EAC_Format],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.ETC1],engineFormat:[o.RGB_ETC1_Format],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[o.RGB_PVRTC_4BPPV1_Format,o.RGBA_PVRTC_4BPPV1_Format],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0}],u=m.sort(function(d,g){return d.priorityETC1S-g.priorityETC1S}),A=m.sort(function(d,g){return d.priorityUASTC-g.priorityUASTC});function c(d,g,v,I){let E,x,b=d===a.ETC1S?u:A;for(let w=0;w<b.length;w++){let p=b[w];if(e[p.if]&&p.basisFormat.includes(d)&&!(I&&p.transcoderFormat.length<2)&&!(p.needsPowerOfTwo&&!(s(g)&&s(v))))return E=p.transcoderFormat[I?1:0],x=p.engineFormat[I?1:0],{transcoderFormat:E,engineFormat:x}}return console.warn("THREE.KTX2Loader: No suitable compressed texture format found. Decoding to RGBA32."),E=r.RGBA32,x=o.RGBAFormat,{transcoderFormat:E,engineFormat:x}}function s(d){return d<=2?!0:(d&d-1)===0&&d!==0}function h(d){if(d.length===1)return d[0];let g=0;for(let E=0;E<d.length;E++){let x=d[E];g+=x.byteLength}let v=new Uint8Array(g),I=0;for(let E=0;E<d.length;E++){let x=d[E];v.set(x,I),I+=x.byteLength}return v}};var t5=new Set([ko,xn,ua]),of={[ep]:ko,[Xm]:ko,[Km]:ko,[Ym]:ko,[Zm]:xn,[Jm]:xn,[qm]:xn,[Vm]:xn,[$m]:ua,[jm]:ua,[Um]:ua,[Om]:ua,[op]:v0,[tp]:v0},nf={[ep]:Dr,[Xm]:Ro,[Km]:lo,[Ym]:lo,[Zm]:Dr,[Jm]:Ro,[qm]:lo,[Vm]:lo,[$m]:Dr,[jm]:Ro,[Um]:lo,[Om]:lo,[op]:lo,[tp]:lo};async function o5(e){let{vkFormat:t}=e;if(of[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let n;e.supercompressionScheme===Nm&&(tf||(tf=new Promise(async a=>{let l=new e5;await l.init(),a(l)})),n=await tf);let o=[];for(let a=0;a<e.levels.length;a++){let l=Math.max(1,e.pixelWidth>>a),f=Math.max(1,e.pixelHeight>>a),m=e.pixelDepth?Math.max(1,e.pixelDepth>>a):0,u=e.levels[a],A;if(e.supercompressionScheme===Vx)A=u.levelData;else if(e.supercompressionScheme===Nm)A=n.decode(u.levelData,u.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let c;nf[t]===Dr?c=new Float32Array(A.buffer,A.byteOffset,A.byteLength/Float32Array.BYTES_PER_ELEMENT):nf[t]===Ro?c=new Uint16Array(A.buffer,A.byteOffset,A.byteLength/Uint16Array.BYTES_PER_ELEMENT):c=A,o.push({data:c,width:l,height:f,depth:m})}let r;if(t5.has(of[t]))r=e.pixelDepth===0?new Go(o[0].data,e.pixelWidth,e.pixelHeight):new hA(o[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");r=new w0(o,e.pixelWidth,e.pixelHeight)}return r.mipmaps=o,r.type=nf[t],r.format=of[t],r.colorSpace=np(e),r.needsUpdate=!0,Promise.resolve(r)}function np(e){let t=e.dataFormatDescriptor[0];return t.colorPrimaries===jx?t.transferFunction===Pm?fo:fA:t.colorPrimaries===Jx?t.transferFunction===Pm?AA:uA:t.colorPrimaries===Yx?x0:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),x0)}var Sr=e=>+(e/1048576).toFixed(1),Uc="isola-visit";function rp(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function n5(e){let t=new Set,n=0,o={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let a=r.geometry,l=0;for(let m of Object.values(a.attributes)){let u=m.isInterleavedBufferAttribute?m.data:m;t.has(u)||(t.add(u),l+=(m.isInterleavedBufferAttribute?u.stride*u.count:m.count*m.itemSize)*rp(m))}a.index&&!t.has(a.index)&&(t.add(a.index),l+=a.index.count*rp(a.index)),n+=l;let f=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";o[f]=(o[f]||0)+l}),{bytes:n,by:o}}function r5(e,t=[]){let n=new Set,o=0,r=[],a=l=>{if(!l||!l.isTexture||l.isRenderTargetTexture||n.has(l)||!l.image)return;n.add(l);let f=l.image,m=f.width||0,u=f.height||0;if(!m||!u)return;let A=m*u*(l.isCompressedTexture?1:4)*(l.generateMipmaps||l.isCompressedTexture&&l.mipmaps&&l.mipmaps.length>1?4/3:1);o+=A,r.push({name:l.name||(f.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:m,h:u,mb:Sr(A)})};e.traverse(l=>{let f=l.material?[].concat(l.material):[];for(let m of f){for(let u of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])a(m[u]);if(m.uniforms)for(let u of Object.values(m.uniforms))a(u&&u.value)}});for(let l of t)a(l);return r.sort((l,f)=>f.mb-l.mb),{bytes:o,list:r}}function ap(e){let{renderer:t,scene:n}=e,o=[],r=!1,a=null;try{let A=localStorage.getItem(Uc);(A==="loading"||A==="ready")&&(a="died while "+A),localStorage.setItem(Uc,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(Uc,"left")}catch{}});let l=null,f=-1e9,m=(A=!0)=>{let c=performance.now();(A||!l||c-f>1e4)&&(l={geo:n5(n),tex:r5(n,e.extraTextures||[])},f=c);let{geo:s,tex:h}=l,d=(e.targets?e.targets():[]).map(p=>({...p,mb:Sr(p.w*p.h*p.bpp)})),g=+d.reduce((p,i)=>p+i.mb,0).toFixed(1),v=o.slice().sort((p,i)=>p-i),I=v.length?{median:+v[v.length>>1].toFixed(1),p90:+v[Math.floor(v.length*.9)].toFixed(1),n:v.length}:null,E=performance.memory?Sr(performance.memory.usedJSHeapSize):null,x=e.load?e.load():{},b=p=>x[p]===void 0?null:Math.round(x[p]-x.t0),w=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[w.width,w.height],css:[innerWidth,innerHeight],geometryMB:Sr(s.bytes),geometryBy:Object.fromEntries(Object.entries(s.by).sort((p,i)=>i[1]-p[1]).slice(0,12).map(([p,i])=>[p,Sr(i)])),texturesMB:Sr(h.bytes),textures:h.list.slice(0,12),targetsMB:g,targets:d,totalMB:+(Sr(s.bytes)+Sr(h.bytes)+g+(E||0)).toFixed(0),heapMB:E,frame:I,programs:(t.info.programs||[]).length,load:{fetched:b("fetched"),parsed:b("parsed"),meadow:b("meadow"),visited:b("visited"),ready:b("ready"),meadowFetched:b("meadowFetched"),meadowReady:b("meadowReady")},ready:r,lastVisit:a}};window.STATS=()=>m(!0);let u=null;if(e.overlay){u=document.createElement("pre"),u.id="stats",u.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(u);let A=()=>{let c=m(!1),s=c.tier||{};u.textContent=[`${c.build}  ${s.memory?"phone tier":"desktop tier"}${s.touch?" touch":""}  dpr ${c.dpr}  ${c.canvas[0]}x${c.canvas[1]}`,`gpu  geo ${c.geometryMB} + tex ${c.texturesMB} + targets ${c.targetsMB}${c.heapMB!=null?" + heap "+c.heapMB:""} = ${c.totalMB} MB`,`frame ${c.frame?c.frame.median+" ms (p90 "+c.frame.p90+")":"-"}  programs ${c.programs}${s.applied&&s.applied.length?"  ladder "+JSON.stringify(s.applied):""}`,`load  fetch ${c.load.fetched}  parse ${c.load.parsed}  build ${c.load.visited}  ready ${c.load.ready} ms  meadow ${c.load.meadowReady} ms`,c.lastVisit?`last visit: ${c.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(A,1e3),setTimeout(A,100)}return{frame(A){A>0&&A<500&&(o.push(A),o.length>240&&o.shift())},ready(){r=!0;try{localStorage.setItem(Uc,"ready")}catch{}},snapshot:m}}function sp({camera:e,grid:t,eye:n=1.8,pad:o=1.3}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o};function a(h){let g=h.geometry.attributes.position;h.updateWorldMatrix(!0,!1);let v=new $,I=new ct().setFromObject(h),E={N:112,x0:I.min.x,z0:I.min.z,cw:(I.max.x-I.min.x)/112,ch:(I.max.z-I.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let x=0;x<g.count;x++){v.fromBufferAttribute(g,x).applyMatrix4(h.matrixWorld);let b=Math.min(111,Math.max(0,Math.floor((v.x-E.x0)/E.cw))),p=Math.min(111,Math.max(0,Math.floor((v.z-E.z0)/E.ch)))*112+b;v.y>E.h[p]&&(E.h[p]=v.y)}for(let x=0;x<6;x++){let b=E.h.slice();for(let w=0;w<112;w++)for(let p=0;p<112;p++){let i=w*112+p;if(b[i]>-1e8)continue;let y=-1e9;for(let[B,C]of[[1,0],[-1,0],[0,1],[0,-1]]){let S=p+B,M=w+C;if(S<0||M<0||S>=112||M>=112)continue;let k=b[M*112+S];k>y&&(y=k)}y>-1e8&&(E.h[i]=y)}}for(let x=0;x<12544;x++)E.h[x]<-1e8&&(E.h[x]=0);r.grid=E}function l(h,d){let g=r.grid;if(!g)return 0;let v=(h-g.x0)/g.cw-.5,I=(d-g.z0)/g.ch-.5;if(v<-1||I<-1||v>g.N||I>g.N)return 0;let E=Math.min(g.N-2,Math.max(0,Math.floor(v))),x=Math.min(g.N-2,Math.max(0,Math.floor(I))),b=Math.min(1,Math.max(0,v-E)),w=Math.min(1,Math.max(0,I-x)),p=g.h,i=g.N,y=p[x*i+E]*(1-b)+p[x*i+E+1]*b,B=p[(x+1)*i+E]*(1-b)+p[(x+1)*i+E+1]*b;return y*(1-w)+B*w}let f=new $,m=new $;function u(h,d,g){h.updateWorldMatrix(!0,!1),h.geometry.computeBoundingBox();let v=new $;h.matrixWorld.decompose(new $,new Kt,v);let I=h.geometry.boundingBox.clone();I.min.x-=d/v.x,I.max.x+=d/v.x,I.min.y-=d/v.y,I.max.y+=d/v.y,I.min.z-=d/v.z,I.max.z+=d/v.z,r.boxes.push({mat:h.matrixWorld.clone(),inv:h.matrixWorld.clone().invert(),bb:I,tag:g})}function A(h,d){h.updateWorldMatrix(!0,!1);let g=h.geometry.attributes.position,v=new $,I=[],E=0,x=0,b=-1e9;for(let k=0;k<g.count;k+=Math.max(1,Math.floor(g.count/2e3)))v.fromBufferAttribute(g,k).applyMatrix4(h.matrixWorld),I.push([v.x,v.z]),E+=v.x,x+=v.z,b=Math.max(b,v.y);E/=I.length,x/=I.length;let w=0,p=0,i=0;for(let[k,z]of I)w+=(k-E)**2,p+=(k-E)*(z-x),i+=(z-x)**2;let y=.5*Math.atan2(2*p,w-i),B=Math.cos(y),C=Math.sin(y),S=1e9,M=-1e9;for(let[k,z]of I){let R=(k-E)*B+(z-x)*C;S=Math.min(S,R),M=Math.max(M,R)}r.lines.push({ax:E+B*S,az:x+C*S,bx:E+B*M,bz:x+C*M,r:d,top:b+d})}function c(h,d){let g=h.dot(d);g<0&&h.addScaledVector(d,-g)}function s(h){let d=e.position;for(let I of r.boxes){if(f.copy(d).applyMatrix4(I.inv),!I.bb.containsPoint(f))continue;let E=[f.x-I.bb.min.x,I.bb.max.x-f.x,1/0,I.bb.max.y-f.y,f.z-I.bb.min.z,I.bb.max.z-f.z],x=0;for(let b=1;b<6;b++)E[b]<E[x]&&(x=b);x===0?f.x=I.bb.min.x:x===1?f.x=I.bb.max.x:x===3?f.y=I.bb.max.y:x===4?f.z=I.bb.min.z:f.z=I.bb.max.z,d.copy(f.applyMatrix4(I.mat)),h&&(m.set(x===0?-1:x===1?1:0,x===3?1:0,x===4?-1:x===5?1:0).transformDirection(I.mat),c(h,m))}for(let I of r.lines){if(d.y>I.top)continue;let E=I.bx-I.ax,x=I.bz-I.az,b=E*E+x*x||1,w=Math.min(1,Math.max(0,((d.x-I.ax)*E+(d.z-I.az)*x)/b)),p=d.x-(I.ax+w*E),i=d.z-(I.az+w*x),y=Math.hypot(p,i);if(y<I.r){let B=I.r/Math.max(y,1e-4);d.x=I.ax+w*E+p*B,d.z=I.az+w*x+i*B,h&&y>1e-4&&c(h,m.set(p/y,0,i/y))}}let g=r.trunk;if(g&&d.y<g.top){let I=d.x-g.x,E=d.z-g.z,x=Math.hypot(I,E);if(x<g.r){let b=g.r/Math.max(x,1e-4);d.x=g.x+I*b,d.z=g.z+E*b,h&&x>1e-4&&c(h,m.set(I/x,0,E/x))}}let v=Math.max(1.2,l(d.x,d.z)+r.eye);d.y<v&&(d.y=v,h&&h.y<0&&(h.y=0))}return{COLLIDE:r,groundY:l,registerBox:u,registerLine:A,buildGroundGrid:a,collideCamera:s}}function ip({camera:e,controls:t,canvas:n,hud:o,stickEl:r,turnEl:a,collideCamera:l,fov0:f,touchFirst:m,onHeroKey:u,groundY:A=null,locked:c=()=>!1}){let s=o,h=0,d={on:!0,vel:new $,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:f};function g(){let Q=new $;e.getWorldDirection(Q),d.pitch=Math.asin(Ct.clamp(Q.y,-1,1)),d.yaw=Math.atan2(-Q.x,-Q.z),d.roll=0,d.vel.set(0,0,0),d.lookX=d.lookY=0}let v={f:0,r:0},I=!1;function E(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),I=!0,s.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let x=Q=>{Q.pointerId===d.dragId&&(d.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",Q=>{if(!(c()||!d.on||Q.button>1)&&(Q.pointerType==="touch"&&E(),!d.drag)){d.drag=!0,d.dragId=Q.pointerId,d.lastX=Q.clientX,d.lastY=Q.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(Q.pointerId)}catch{}}}),addEventListener("pointermove",Q=>{if(c()||!d.on||!d.drag||Q.pointerId!==d.dragId)return;let N=Q.pointerType==="touch"?.003:.0016,F=_=>Math.max(-150,Math.min(150,_));d.lookX-=F(Q.clientX-d.lastX)*N,d.lookY-=F(Q.clientY-d.lastY)*N,d.lastX=Q.clientX,d.lastY=Q.clientY}),addEventListener("pointerup",x),addEventListener("pointercancel",x),n.addEventListener("lostpointercapture",x),n.addEventListener("contextmenu",Q=>{Q.preventDefault(),d.drag&&x({pointerId:d.dragId})});let b=r.querySelector(".knob"),w={id:-1,cx:0,cy:0,R:40};function p(Q){let N=Q.clientX-w.cx,F=Q.clientY-w.cy,_=Math.hypot(N,F),L=Math.min(_/w.R,1),P=_>0?N/_:0,H=_>0?F/_:0,G=L<.12?0:(L-.12)/.88;v.r=P*G,v.f=-H*G,b.style.transform=`translate(${(P*L*w.R).toFixed(1)}px, ${(H*L*w.R).toFixed(1)}px)`}function i(Q){Q&&Q.pointerId!==w.id||(w.id=-1,v.f=v.r=0,r.classList.remove("live"),b.style.transform="")}r.addEventListener("pointerdown",Q=>{if(c()||w.id>=0)return;E();let N=r.getBoundingClientRect();w.cx=N.left+N.width/2,w.cy=N.top+N.height/2,w.id=Q.pointerId,r.classList.add("live");try{r.setPointerCapture(Q.pointerId)}catch{}p(Q),Q.preventDefault()}),r.addEventListener("pointermove",Q=>{Q.pointerId===w.id&&p(Q)}),r.addEventListener("pointerup",i),r.addEventListener("pointercancel",i),r.addEventListener("lostpointercapture",i),m&&E();function y(Q){if(c())return;let F=Q>0&&Math.abs(d.lookX)+Math.abs(d.lookY)<1e-7&&!D()?1:1-Math.exp(-Q*14),_=d.lookX*F,L=d.lookY*F;d.lookX-=_,d.lookY-=L,d.yaw+=_,d.pitch=Ct.clamp(d.pitch+L,-1.25,1.25);let P=d.yaw,H=d.pitch,G=Math.cos(H),O=d.ground&&d.ground.update(e.position,Q),V=!!(O&&O.walk),J=V?k.set(-Math.sin(P),0,-Math.cos(P)):k.set(-Math.sin(P)*G,Math.sin(H),-Math.cos(P)*G),q=z.set(Math.cos(P),0,-Math.sin(P)),W=R.set(0,0,0);S.w&&W.add(J),S.s&&W.sub(J),S.d&&W.add(q),S.a&&W.sub(q),(v.f||v.r)&&W.addScaledVector(J,v.f).addScaledVector(q,v.r);let U=W.lengthSq()>0,te=A?A(e.position.x,e.position.z):0,oe=te>.15?1-Math.min(1,Math.max(0,(e.position.y-te-6)/14)):0,ae=O?O.speed:18,ee=ae+(Math.min(ae,9)-ae)*oe;if(U){let Z=W.length();W.multiplyScalar(ee*Math.min(Z,1)/Z)}let X=U?4:6;if(U&&(h+=Q,h>=.65&&s.classList.add("used")),d.vel.lerp(W,1-Math.exp(-Q*X)),!U&&d.vel.lengthSq()<1e-4&&d.vel.set(0,0,0),e.position.addScaledVector(d.vel,Q),V)d.ground.constrain(e.position,d.vel,Q);else{e.position.y<1.2&&(e.position.y=1.2,d.vel.y<0&&(d.vel.y=0));let Z=e.position.x-14.5,se=e.position.z,Ae=Math.hypot(Z,se);Ae>300&&(e.position.x=14.5+Z*300/Ae,e.position.z=se*300/Ae)}d.roll=0,e.rotation.set(H,P,0,"YXZ"),V||l(d.vel),t.target.copy(e.position).addScaledVector(J,60)}let B=new Set(["w","a","s","d"]);function C(Q){return Q instanceof Element&&!!Q.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",Q=>{if(c()||Q.repeat||Q.isComposing||Q.metaKey||Q.ctrlKey||Q.altKey||C(Q.target))return;let N=Q.key.toLowerCase();if(N==="h"){d.ground?.guiding||u();return}B.has(N)&&(S[N]=!0,s.querySelector(`[data-key="${N}"]`).classList.add("held"),Q.preventDefault())}),addEventListener("keyup",Q=>{let N=Q.key.toLowerCase();B.has(N)&&(S[N]=!1,s.querySelector(`[data-key="${N}"]`).classList.remove("held"))});let S={w:!1,a:!1,s:!1,d:!1};function M(){for(let Q in S)S[Q]=!1;s.querySelectorAll(".held").forEach(Q=>Q.classList.remove("held")),d.drag=!1,document.body.classList.remove("dragging"),d.lookX=d.lookY=0,d.vel.set(0,0,0),i()}addEventListener("blur",M),addEventListener("focusin",Q=>{C(Q.target)&&M()}),addEventListener("visibilitychange",()=>{document.hidden&&M()});let k=new $,z=new $,R=new $;function T(Q){if(c()||!(S.w||S.a||S.s||S.d)||(e.getWorldDirection(k),k.y=0,k.lengthSq()<1e-6))return;k.normalize(),z.set(-k.z,0,k.x);let N=Math.max(t.getDistance(),8)*.2*Q;R.set(0,0,0),S.w&&R.addScaledVector(k,N),S.s&&R.addScaledVector(k,-N),S.d&&R.addScaledVector(z,N),S.a&&R.addScaledVector(z,-N),e.position.add(R),t.target.add(R);let F=t.target.x-14.5,_=t.target.z,L=Math.hypot(F,_);if(L>260){let P=260/L,H=new $(F*(P-1),0,_*(P-1));t.target.add(H),e.position.add(H)}}function D(){return S.w||S.a||S.s||S.d||!!(v.f||v.r)||d.drag||d.vel.lengthSq()>1e-4||Math.abs(d.lookX)+Math.abs(d.lookY)>1e-4}return{FLY:d,MOVE:v,KEYS:S,syncFromCamera:g,fly:y,walk:T,releaseMovement:M,enableTouch:E,active:D,get touchActive(){return I}}}function cp({renderer:e,q:t,touchFirst:n,dev:o,knobs:r,mirrorTarget:a,onDprChange:l,light:f=!1,hooks:m={}}){let u=n||t.get("tier")==="phone"||f;u&&(r.shadow=2048),o&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let A=R=>Math.min(R,f?1:u?1.5:2),c=A(devicePixelRatio),s=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||c,c)):c,h=s(),d=u?2e6:42e5,g=R=>{let T=innerWidth*innerHeight*R*R;return T>d?R*Math.sqrt(d/T):R},v={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:u?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},I=1/0;function E(){e.setDrawingBufferSize(innerWidth,innerHeight,g(h)),l()}function x(R){h=R,E()}let b,w=!1;function p(){clearTimeout(b),w=!1,b=setTimeout(()=>{w=innerWidth>0&&innerHeight>0},100)}function i(){return w?(w=!1,E(),!0):!1}function y(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{c=A(devicePixelRatio),h=Math.min(s(),I),p(),y()},{once:!0})}y();function B(R){let T=[];if(R.dpr!==void 0){if(R.dpr>=h)return null;let D=I;I=R.dpr,x(Math.min(h,I)),T.push(()=>{I=D,x(Math.min(s(),I))})}if(R.mirror){let D=a();if(!D)return null;let Q=D.width;D.setSize(R.mirror,R.mirror),T.push(()=>D.setSize(Q,Q))}if(R.shadow){let D=r.shadow;r.shadow=Math.min(r.shadow||4096,R.shadow),T.push(()=>{r.shadow=D})}if(R.mirrorHalf){let D=r.mirrorHalf;r.mirrorHalf=!0,T.push(()=>{r.mirrorHalf=D})}if(R.shadowHold){let D=r.shadowHold;r.shadowHold=!0,T.push(()=>{r.shadowHold=D})}if(R.kuwHalf&&m.kuwHalf){let D=m.kuwHalf(!0);T.push(()=>m.kuwHalf(D))}if(R.samples!==void 0&&m.samples){let D=m.samples(R.samples);T.push(()=>m.samples(D))}if(R.bladeNear!==void 0&&m.bladeNear){let D=m.bladeNear(R.bladeNear);T.push(()=>m.bladeNear(D))}return v.applied.push(R),console.info("tier: "+JSON.stringify(R)+" (late frames)"),()=>{for(let D of T)D();v.applied.splice(v.applied.lastIndexOf(R),1),console.info("tier: back from "+JSON.stringify(R))}}let C=2e3,S=1e4;function M(R){return R.sort((T,D)=>T-D),R[Math.floor(R.length*.1)]}if(v.on&&typeof requestAnimationFrame=="function"){let R=[],T=0,D=performance.now(),Q=N=>{let F=N-D;D=N,F>0&&F<200&&(R.push(F),T+=F),T>=C&&R.length>=30&&(v.period=Math.min(v.period,M(R)),R.length=0,T=0),!v.readyAt&&performance.now()-v.t0<6e4&&requestAnimationFrame(Q)};requestAnimationFrame(N=>{D=N,requestAnimationFrame(Q)})}function k(R,T,D=20){if(R>=200||(v.dts.push(R),v.span+=R,v.span<C||v.dts.length<30))return;let Q=v.dts;v.dts=[],v.span=0,v.period=Math.min(v.period,M(Q));let N=Math.max(1.5*v.period,D),F=0;for(let L of Q)L>N&&F++;if(v.late=F/Q.length,v.late>.2){if(v.calm=0,T-v.lastDown<4e3&&v.lastStepUp<v.lastDown)return;for(;v.step<v.ladder.length;){let L=v.step++,P=B(v.ladder[L]);if(P){v.undo.push({i:L,undo:P}),v.lastDown=T;break}}return}v.calm=v.late<.02?v.calm+C:0;let _=v.undo[v.undo.length-1];v.calm<S||!_||(v.ups[_.i]||0)>=2||(v.undo.pop(),_.undo(),v.step=_.i,v.ups[_.i]=(v.ups[_.i]||0)+1,v.calm=0,v.lastStepUp=T)}return{memory:u,light:f,TIER:v,get dpr(){return h},fitDpr:g,applyDpr:x,tierApply:B,tierStep:k,wholeLadder:()=>{for(let R of v.ladder)B(R);v.step=v.ladder.length},requestResize:p,resizeForFrame:i,get resizePending(){return w}}}function af(e,t){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,n)}function lp(e){let n=new Uint8Array(131072),o=30263;function r(c,s){let h=new Float32Array(c*s);for(let d=0;d<h.length;d++)o=Math.imul(o,1664525)+1013904223>>>0,h[d]=o/4294967296-.5;return(d,g)=>{let v=d*c/256,I=g*s/256,E=Math.floor(v),x=Math.floor(I),b=v-E,w=I-x,p=i=>h[i*c+E]*(1-b)+h[i*c+(E+1)%c]*b;return p(x)*(1-w)+p((x+1)%s)*w}}let a=r(256,256),l=r(108,132),f=r(36,95),m=r(21,18),u=c=>Math.min(255,Math.max(0,Math.round(127.5+255*c)));for(let c=0;c<256;c++)for(let s=0;s<256;s++){let h=2*(c*256+s),d=f(s,c);n[h]=u(.54*a(s,c)+.67*l(s,c)+.38*d),n[h+1]=u(1.08*m(s,c)+.46*d)}let A=new e.DataTexture(n,256,256,e.RGFormat);return A.wrapS=A.wrapT=e.RepeatWrapping,A.minFilter=A.magFilter=e.LinearFilter,A.needsUpdate=!0,A}function fp({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new ur(2,2,{minFilter:Vt,magFilter:Vt,colorSpace:fo,samples:t});o.depthTexture=new bi(2,2),o.depthTexture.type=eA;let r=new pa,a=new vA(-1,1,1,-1,0,1),l=new kt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:lp(Ve)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uRes:{value:new ke(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new Ce(new yn(2,2),l));let f=n,m,u;function A(){let y=f?Vt:_n,B={type:Ro,minFilter:y,magFilter:y,depthBuffer:!1,generateMipmaps:!1};m?.dispose(),u?.dispose(),m=new ur(2,2,{...B,minFilter:_n,magFilter:_n}),u=new ur(2,2,B)}A();let c=new kt({glslVersion:y0,uniforms:{tA:{value:null},uStep:{value:new ke}},vertexShader:`varying vec2 vUv;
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
      }`}),s=new kt({glslVersion:y0,uniforms:{tA:{value:null},uStep:{value:new ke}},vertexShader:c.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),h=new pa,d=new pa;h.add(new Ce(new yn(2,2),c)),d.add(new Ce(new yn(2,2),s));let g=(()=>{let y=e.getContext();return!!(y.getExtension("EXT_color_buffer_float")||y.getExtension("EXT_color_buffer_half_float"))})();g||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function v(){let y=e.getPixelRatio(),B=Math.floor(innerWidth*y),C=Math.floor(innerHeight*y);o.setSize(B,C);let S=f?.5:1;m.setSize(Math.ceil(B*S),Math.ceil(C*S)),u.setSize(m.width,m.height),l.uniforms.tDepth.value=o.depthTexture,l.uniforms.uRes.value.set(B,C)}v();function I(y,B,C){l.uniforms.uNear.value=B.near,l.uniforms.uFar.value=B.far,e.setRenderTarget(o),e.render(y,B);let S=g&&!C.kuwLoop&&l.uniforms.uRadius.value===4&&l.uniforms.uMix.value>.001;if(S){let z=c.uniforms;z.tA.value=o.texture,z.uStep.value.set(1/o.width,0),e.setRenderTarget(m),e.render(h,a),s.uniforms.tA.value=m.texture,s.uniforms.uStep.value.set(0,1/m.height),e.setRenderTarget(u),e.render(d,a),l.uniforms.tBox.value=u.texture}let M=l.defines,k=l.uniforms.uCel.value>.001?1:0;(M.FAST!==+S||M.CEL!==k)&&(M.FAST=+S,M.CEL=k,l.needsUpdate=!0),e.setRenderTarget(null),e.render(r,a)}async function E(y,B,C=null,S=[]){let M=e.getRenderTarget(),k=y.fog;try{e.setRenderTarget(o);let z=C?e.compileAsync(x(C),B,y):e.compileAsync(y,B),R=null;try{y.fog=null,R=S.length&&e.compileAsync(x(S),B,y)}finally{y.fog=k}let T=g&&Promise.all([h,d].map(Q=>e.compileAsync(Q,a)));e.setRenderTarget(null),l.defines.FAST=+g;let D=e.compileAsync(r,a);await Promise.all([z,R,T,D])}finally{e.setRenderTarget(M)}}let x=y=>({traverse:B=>y.forEach(B),traverseVisible(){}});function b(y,B,C){let S=e.getRenderTarget();try{e.setRenderTarget(o),e.compile(x([y]),C,B)}finally{e.setRenderTarget(S)}}function w(y){o.samples!==y&&(o.samples=y,o.dispose())}function p(y){f!==!!y&&(f=!!y,A(),v())}return{material:l,resize:v,render:I,prepare:E,prepareOne:b,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:m.width,h:m.height,bpp:16}],setSamples:w,setKuwaharaHalf:p,get kuwaharaHalf(){return f},get samples(){return o.samples},get target(){return o}}}function qc(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function Ap(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),r=Math.max(n.y-t.z,0,t.z-n.y-n.w),a=Math.hypot(o,r);return a<=8?1:1-qc(8,32,a)*(1-qc(.06,.16,(t.y-.02)/a))}function up(e,t,n,o){let r=e?.tex?.image,a=e?.uniforms?.uGroundBox?.value;if(!r?.data||!a||t.y>10||t.y<.5)return n;let{width:l,height:f,data:m}=r,u=(t.x-a.x)*l/a.z-1,A=(t.z-a.y)*f/a.w-1;if(!(u>=-.5&&A>=-.5&&u<l-1&&A<f-1))return n;let c=Math.max(0,u),s=Math.max(0,A),h=Math.floor(c),d=Math.floor(s),g=c-h,v=s-d,I=4*(h+d*l)+3,E=I+4*l,x=m[I]+(m[I+4]-m[I])*g,b=m[E]+(m[E+4]-m[E])*g,w=8-(x+(b-x)*v)*(16/255),p=qc(2.9,6.3,w)*(1-qc(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*p}var oi=class e extends Ce{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new wi;let o=this,r=n.color!==void 0?new lt(n.color):new lt(8355711),a=n.textureWidth||512,l=n.textureHeight||512,f=n.clipBias||0,m=n.shader||e.ReflectorShader,u=n.multisample!==void 0?n.multisample:4,A=new Ei,c=new $,s=new $,h=new $,d=new je,g=new $(0,0,-1),v=new Et,I=new $,E=new $,x=new Et,b=new je,w=new je,p=this.camera,i=new ur(a,l,{samples:u,type:Ro}),y=new je;this.projectionInverse=y,n.soft&&(i.texture.generateMipmaps=!0,i.texture.minFilter=xi,i.depthTexture=new bi(a,l));let B=new kt({name:m.name!==void 0?m.name:"unspecified",uniforms:gA.clone(m.uniforms),fragmentShader:m.fragmentShader,vertexShader:m.vertexShader});B.uniforms.tDiffuse.value=i.texture,B.uniforms.color.value=r,B.uniforms.textureMatrix.value=b,this.material=B,this.onBeforeRender=function(C,S,M){if(o.holdAll&&!o.holdDirection||(s.setFromMatrixPosition(o.matrixWorld),h.setFromMatrixPosition(M.matrixWorld),d.extractRotation(o.matrixWorld),c.set(0,0,1),c.applyMatrix4(d),I.subVectors(s,h),I.dot(c)>0))return;if(I.reflect(c).negate(),I.add(s),d.extractRotation(M.matrixWorld),g.set(0,0,-1),g.applyMatrix4(d),g.add(h),E.subVectors(s,g),E.reflect(c).negate(),E.add(s),p.position.copy(I),o.holdAll){p.updateMatrixWorld(),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(w),b.multiply(p.matrixWorldInverse),b.multiply(o.matrixWorld);return}if(p.up.set(0,1,0),p.up.applyMatrix4(d),p.up.reflect(c),p.lookAt(E),p.far=M.far,p.updateMatrixWorld(),p.projectionMatrix.copy(M.projectionMatrix),p.projectionMatrix.elements[8]*=-1,o.margin>1){let Q=p.projectionMatrix.elements,N=o.margin;Q[0]/=N,Q[5]/=N,Q[8]/=N,Q[9]/=N}{let Q=p.projectionMatrix.elements,N=Q[14]/(Q[10]-1),F=6e4;Q[10]=-(F+N)/(F-N),Q[14]=-2*F*N/(F-N)}w.copy(p.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(p.projectionMatrix),b.multiply(p.matrixWorldInverse),b.multiply(o.matrixWorld),A.setFromNormalAndCoplanarPoint(c,s),A.applyMatrix4(p.matrixWorldInverse),v.set(A.normal.x,A.normal.y,A.normal.z,A.constant);let k=p.projectionMatrix;if(x.x=(Math.sign(v.x)+k.elements[8])/k.elements[0],x.y=(Math.sign(v.y)+k.elements[9])/k.elements[5],x.z=-1,x.w=(1+k.elements[10])/k.elements[14],v.multiplyScalar(2/v.dot(x)),k.elements[2]=v.x,k.elements[6]=v.y,k.elements[10]=v.z+1-f,k.elements[14]=v.w,o.holdTexture)return;y.copy(k).invert(),o.visible=!1;let z=C.getRenderTarget(),R=C.xr.enabled,T=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(i),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(S,p),C.xr.enabled=R,C.shadowMap.autoUpdate=T,C.setRenderTarget(z);let D=M.viewport;D!==void 0&&C.state.viewport(D),o.visible=!0},this.getRenderTarget=function(){return i},this.dispose=function(){i.dispose(),o.material.dispose()}}};oi.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function dp(e){let t=null,n=!1,o=!1,r=!1,a=0,l=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(f){return f||(o=r=!1,a=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(f){t||f<a||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(l,t),a=f+(r?75:240)))},end(){n&&(e.endQuery(l),n=!1)}}}function hp(e,t,n,o,r=!1){return e&&n>=0&&n<(t?330:r?125:o?63:32)}function mp({renderer:e,camera:t,scene:n,memoryTier:o,time:r,shadow:a,boatWaterline:l,sun:f,dev:m=[],ground:u=null,mirror:{MIRROR:A,MIRROR_KEEP:c,LOD:s,knobs:h,applyBladeLod:d,skip:g=[],leaf:v=null,holdFrame:I=null,lods:E=null}}){let x=new oi(new Ii(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});x.margin=o?1.12:1;{let T=e.getContext();!T.getExtension("EXT_color_buffer_float")&&!T.getExtension("EXT_color_buffer_half_float")&&(x.getRenderTarget().texture.type=lo)}x.rotation.x=-Math.PI/2,x.position.set(14.5,.02,0);let b=x.material;b.uniforms.uTime=r,Object.assign(b.uniforms,{uShMatrix:a.matrix,uShMap:a.map,uShSize:a.size,uShOn:a.on,uShLite:a.lite}),b.uniforms.uBoatPointCount={value:0},b.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new $)},b.uniforms.uBoatCenter={value:new ke},l.then(T=>{a5(T).forEach((D,Q)=>b.uniforms.uBoatPlanes.value[Q].set(...D)),b.uniforms.uBoatCenter.value.set(...T.center),b.uniforms.uBoatPointCount.value=T.polygon.length}).catch(T=>console.error(T));let w=x.getRenderTarget(),p=dp(e.getContext()),i=-1/0;Object.assign(b.uniforms,{tMirrorDepth:{value:w.depthTexture},uMirrorProjInv:{value:x.projectionInverse},uMirrorRad:{value:new ke(1,1)},uMirrorSize:{value:new ke(w.width,w.height)},uSoft:{value:new ke(.008,1)}}),b.uniforms.uSun=f;let y=Array.from({length:6},()=>new Et(0,0,0,0));b.uniforms.uRip={value:y},b.uniforms.uGlitter={value:new Et(.1,1.05,.14,.78)},Object.assign(b.uniforms,{uBoatAxis:gt.axis,uBoatHeave:gt.heave,uBoatRoll:gt.roll,uBoatPitch:gt.pitch}),b.uniforms.uCamF={value:new ke(0,-1)},b.uniforms.uVfov={value:Ct.degToRad(t.fov)},b.uniforms.uCamPitch={value:0},u&&Object.assign(b.uniforms,u.uniforms,{uBedTile:En.bed}),o&&(b.defines=Object.assign(b.defines||{},{CHEAP_WATER:""}));for(let T of m)b.defines=Object.assign(b.defines||{},{["WDEV_"+T.toUpperCase()]:""});x.updateMatrixWorld(!0),b.uniforms.uSeaWorldInverse={value:x.matrixWorld.clone().invert()},b.polygonOffset=!1,u&&(b.blending=Jf,b.blendSrcAlpha=Xf,b.blendDstAlpha=$f),b.vertexShader=`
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
      radius+=vec2(1.52/${(2*Lo.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,b.fragmentShader=`
    ${xo}
    ${u?`#define WATER_GROUND
`+Yn+FA:""}
    ${L1}
    ${W0}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${Hs}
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
          const float BOX = ${(2*Lo.half).toFixed(1)};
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
    }`;{let T=x.onBeforeRender,D=new ao,Q=new je,N=[];x.drawMirror=function(..._){if(h.noMirror)return;let L=h.mirrorHoldMode!=="texture";x.holdAll=C&&L,x.holdDirection=h.mirrorHoldMode==="direction",x.holdTexture=C&&!L;let P=()=>{T.apply(this,_);let V=x.camera.projectionMatrix.elements;b.uniforms.uMirrorRad.value.set(V[0]/2,V[5]/2),b.uniforms.uMirrorSize.value.set(w.width,w.height)};if(C){(!x.holdAll||x.holdDirection)&&P();return}S.copy(t.matrixWorld),M.copy(t.projectionMatrix),i=performance.now(),E&&E.mirror(),A.value=1;let H=a.lite.value;H&&h.mirrorPlain!==!1&&(a.lite.value=2);let G=c.value;h.mirrorKeep===void 0&&(c.value=up(u,t.position,G,o));let O=h.mirrorKeep===void 0?Ap(u,t.position):0;d(t,c.value,s.value>=.5,h.lodRangeOff,!0,O),v&&v.mirror();for(let V of g)N.push(V.visible),V.visible=!1;try{P()}finally{A.value=0,a.lite.value=H,c.value=G;for(let V=g.length-1;V>=0;V--)g[V].visible=N.pop();v&&v.main(),E&&E.main(),d(t,1,s.value>=.5,h.lodRangeOff)}};let F=n.onAfterShadows;n.onAfterShadows=function(_,L,P){F&&F.apply(this,arguments),!(P!==t||!x.visible)&&(Q.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),D.setFromProjectionMatrix(Q),(!x.frustumCulled||D.intersectsObject(x))&&x.drawMirror(_,L,P))},x.onBeforeRender=function(_,L,P){P===t&&p.begin(performance.now())},x.onAfterRender=function(_,L,P){P===t&&p.end()}}x.renderOrder=1,n.add(x);let B=new $,C=!1,S=new je,M=new je,k=()=>h.mirrorHold!==void 0&&h.mirrorHold!==null?!!h.mirrorHold:(h.mirrorHalf!==void 0?h.mirrorHalf:o)&&!h.mirrorEveryFrame&&!!(I?I():(z++&1)===1),z=0;function R(T,D,Q=!1,N=null){let F=N?Math.hypot(T.position.x-N.x,T.position.z-N.z):1/0,_=Q?0:Ct.smoothstep(F,3.2,6.4);D.value=x.position.y=.02+_*(Z1(b.uniforms.uTime.value)-.02),x.updateMatrixWorld(),b.uniforms.uSeaWorldInverse.value.copy(x.matrixWorld).invert(),T.updateWorldMatrix(!0,!1);let L=S.equals(T.matrixWorld)&&M.equals(T.projectionMatrix),P=p.update(L),H=performance.now()-i;h.mirrorHold!=null||h.mirrorEveryFrame||h.mirrorHalf===!1?C=k()&&(h.mirrorHold!=null||L):C=hp(L,P,H,o,k()),!(C&&h.mirrorHoldMode!=="texture")&&(T.getWorldDirection(B),x.material.uniforms.uCamPitch.value=Math.min(Math.max(-B.y,0),1),x.material.uniforms.uVfov.value=Ct.degToRad(T.fov),B.y=0,B.lengthSq()>1e-6&&(B.normalize(),x.material.uniforms.uCamF.value.set(B.x,B.z)))}return{mesh:x,updateCamera:R,ripples:y}}function a5({polygon:e,center:t}){return e.map(([n,o],r)=>{let[a,l]=e[(r+1)%e.length],f=Math.hypot(a-n,l-o);if(!f)return[0,0,1];let m=(l-o)/f,u=(n-a)/f;return[m,u,m*(n-t[0])+u*(o-t[1])]})}var Vc=.008333333333333333,sf=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function pp(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function vp(){return{remainder:0,trunk:pp(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>pp(.53+.3*sf(t),.3+.12*sf(t+9),.95+.35*sf(t+3),2.2))}}function gp(e,t,n,o){let r=Math.hypot(...t),a=e.drag*r/(1+r*r/36),l=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let f=0;f<2;f++)e.a[f]=a*t[f]-l*e.d[f]-2*e.damping*e.w*e.v[f]-.24*(n?.[f]||0),e.v[f]+=e.a[f]*o,e.d[f]+=e.v[f]*o}function xp(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=Vc;)gp(e.trunk,n,null,Vc),e.branches.forEach((r,a)=>gp(r,o[a],e.trunk.a,Vc)),e.remainder-=Vc}var ni={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.115,1.411,1.964],[2.037,1.334,1.479],[1.698,1.601,3.128],[1.271,1.77,2.013],[2.313,.917,1.503],[1.833,1.882,1.164]],right:[1,0,0],depth:[0,0,1]};function yp({wind:e,collide:t}){let n={base:3,height:17,cx:24,cz:3,tmp:new ke,bbox:null,dynamics:vp(),uTrunk:{value:new ke},uBranch:{value:Array.from({length:6},()=>new ke)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new ke},uWidth:{value:12},init(m){this.bbox?this.bbox.union(m):this.bbox=m.clone(),m=this.bbox,this.base=m.min.y,this.height=m.max.y-m.min.y,this.cx=(m.min.x+m.max.x)/2,this.cz=(m.min.z+m.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(m.max.x-m.min.x,m.max.z-m.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(m){let u=e();u.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let A=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let c=Array.from({length:6},(s,h)=>{let d=h*2.39996323;return u.at(this.cx+Math.cos(d)*this.uWidth.value*.3,this.base+this.height*(.42+h*.095),this.cz+Math.sin(d)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});xp(this.dynamics,m,A,c),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((s,h)=>s.fromArray(this.dynamics.branches[h].d))}},o={centers:{value:ni.centers.map(m=>new $(m[0],m[1],m[2]))},radii:{value:ni.radii.map(m=>new $(...m))},right:{value:new $(...ni.right)},depth:{value:new $(...ni.depth)}},r=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function a(m){if(m&&m.isCompressedTexture){m.userData.bled=!0;return}if(!m||!m.image||m.userData.bled)return;let u=performance.now(),A=m.image.width,c=m.image.height,s=document.createElement("canvas");s.width=A,s.height=c;let h=s.getContext("2d",{willReadFrequently:!0});h.drawImage(m.image,0,0);let d=h.getImageData(0,0,A,c),g=d.data,v=A*c,I=new Float32Array(v),E=0,x=0,b=0,w=0;for(let C=0;C<v;C++){let S=g[C*4],M=g[C*4+1],k=g[C*4+2],z=(Math.max(S,M,k)-Math.min(S,M,k))/255,R=Math.min(Math.max((z-.05)/.07,0),1),T=R*R*(3-2*R);I[C]=T,T>.95&&(E+=S,x+=M,b+=k,w++)}let p=E/Math.max(w,1),i=x/Math.max(w,1),y=b/Math.max(w,1),B=228;for(let C=0;C<v;C++){let S=I[C],M=C*4;if(S<.5)g[M]=p,g[M+1]=i,g[M+2]=y;else if(S<1)for(let k=0;k<3;k++)g[M+k]=Math.min(255,Math.max(0,(g[M+k]-(1-S)*B)/S));g[M+3]=Math.round(S*255)}h.putImageData(d,0,0),m.image=s,m.needsUpdate=!0,m.userData.bled=!0,console.info(`leaf atlas: ${w} leaf texels of ${v}, backdrop -> (${p|0},${i|0},${y|0}), ${(performance.now()-u).toFixed(0)} ms`)}return{Tree:n,TREE_VOLUME:o,LEAF_CUTOUT:r,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,bleedLeafAtlas:a,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function wp({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:r,knobs:a}){let l=new Ot,f={base:new $(-.84,-.242,-.485).normalize(),light:null,t:.5};{let s=new kA("#ffedd2",.55);s.castShadow=!0,s.shadow.mapSize.set(4096,4096);let h=s.shadow.camera;h.left=-Lo.half,h.right=Lo.half,h.top=Lo.half,h.bottom=-Lo.half,h.near=Lo.near,h.far=Lo.far,s.shadow.bias=-8e-5,s.shadow.normalBias=.055;let d=new ma;d.position.set(8,2,0),l.add(d),s.target=d,l.add(s),l.add(new RA("#f4f2e8","#aeb492",.45)),f.light=s,m(.5)}function m(s){f.t=s;let h=(s-.5)*Math.PI*.85,d=f.base.clone().applyAxisAngle(new $(0,1,0),h);t.value.copy(d).negate(),f.light.position.copy(d.multiplyScalar(-420)).add(f.light.target.position)}function u(s){n.value=s?1:0,o.value=s?1:0,s?e.add(l):e.remove(l)}function A(){if(!f.light)return;let s=a.shadow||4096;if(s!==f.light.shadow.mapSize.x){f.light.shadow.mapSize.set(s,s),f.light.shadow.map&&(f.light.shadow.map.dispose(),f.light.shadow.map=null);let h=4096/s;f.light.shadow.bias=-8e-5*h,f.light.shadow.normalBias=.055*h}}function c(){f.light&&(f.light.shadow.map&&(r.map.value=f.light.shadow.map.texture,r.matrix.value.copy(f.light.shadow.matrix),r.size.value.copy(f.light.shadow.mapSize)),r.on.value=l.parent===e&&f.light.shadow.map?1:0)}return{SUN:f,sunRig:l,placeSun:m,setLiveLight:u,updateShadowMapSize:A,updateShadowUniforms:c}}var Kc=e=>e.userData.castIndex||e.geometry.index;function Ep({renderer:e,light:t,knobs:n}){let o=e.shadowMap,r=o.render,a=e.getContext(),l=new Ot,f=new WeakSet,m=new WeakMap,u=[],A=[],c=[],s=[],h=[],d=[],g=null,v=!0,I=[],E=new Yt,x=new $,b=new je,w=new $,p=!0,i=null,y=2,B=.1,C=3;function S(G,O,V,J,q=!1){let W=G.geometry;if(!W||G.isInstancedMesh||G.isBatchedMesh||G.isSkinnedMesh||G.morphTargetInfluences||(!W.boundingSphere&&W.attributes.position?.array&&W.computeBoundingSphere(),!W.boundingSphere||!isFinite(W.boundingSphere.radius)||!O.camera.isOrthographicCamera))return null;E.copy(W.boundingSphere).applyMatrix4(G.matrixWorld);let U=O.camera,te=V*U.zoom/(U.right-U.left),oe=J*U.zoom/(U.top-U.bottom),ae=W.attributes._flower_root&&W.attributes.flowerWind?.normalized,ee=ae||q&&!G.customDepthMaterial?.52:y+B*E.radius,X,Z;if((ae||q)&&W.boundingBox&&!W.boundingBox.isEmpty()){b.multiplyMatrices(O.matrix,G.matrixWorld);let ue=b.elements;W.boundingBox.getCenter(x).applyMatrix4(b),W.boundingBox.getSize(w).multiplyScalar(.5),X=(Math.abs(ue[0])*w.x+Math.abs(ue[4])*w.y+Math.abs(ue[8])*w.z)*V+ee*te,Z=(Math.abs(ue[1])*w.x+Math.abs(ue[5])*w.y+Math.abs(ue[9])*w.z)*J+ee*oe}else x.copy(E.center).applyMatrix4(O.matrix),X=(E.radius+ee)*te,Z=(E.radius+ee)*oe;let se=Math.max(0,Math.floor(x.x*V-X)-C),Ae=Math.min(V,Math.ceil(x.x*V+X)+C),re=Math.max(0,Math.floor(x.y*J-Z)-C),he=Math.min(J,Math.ceil(x.y*J+Z)+C);return isFinite(se+re+Ae+he)?Ae>se&&he>re?[se,re,Ae,he]:[0,0,0,0]:null}let M=G=>(G[2]-G[0])*(G[3]-G[1]);function k(G,O){G[0]=Math.min(G[0],O[0]),G[1]=Math.min(G[1],O[1]),G[2]=Math.max(G[2],O[2]),G[3]=Math.max(G[3],O[3])}function z(G,O){if(!I.length)return 0;if(I.length===1)return M(I[0])/(G*O);let V=I[0].slice(),J=0;for(let q of I)k(V,q),J+=M(q);return I.length>1&&M(V)<=J&&(I.length=1,I[0]=V,J=M(V)),J/(G*O)}let R={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},T=()=>{},D=G=>!!(G.userData.shadowDynamic||G.customDepthMaterial&&!G.userData.shadowStatic||G.isSkinnedMesh||G.morphTargetInfluences||f.has(G));function Q(G){u.length=A.length=s.length=h.length=0;let O=t.shadow;h.push(O.mapSize.x,O.mapSize.y);for(let V of O.matrix.elements)h.push(V);G.traverseVisible(V=>{if(!V.castShadow||!(V.isMesh||V.isLine||V.isPoints))return;let J=m.get(V);if(J&&!f.has(V)&&!V.matrixWorld.equals(J.matrix)&&f.add(V),D(V)){s.push(V);return}u.push(V);let q=V.geometry,W=Array.isArray(V.material)?V.material:[V.material];J&&J.index!==Kc(V)&&A.push(V),h.push(V,q,q.drawRange.start,q.drawRange.count,V.frustumCulled,V.customDepthMaterial);for(let U of W)h.push(U,U.visible,U.side,U.shadowSide,U.alphaTest,U.map,U.alphaMap)}),R.staticCasters=u.length,R.dynamicCasters=s.length}let N=G=>G.isMesh&&!G.isInstancedMesh&&!G.isBatchedMesh&&!Array.isArray(G.material)&&!G.material.displacementMap&&(!G.customDepthMaterial||G.customDepthMaterial.userData.warped);function F(G,O,V){let J=null;for(let q of A){let W=q.userData.lod,U=m.get(q).index,te=Kc(q);if(!N(q)||!W||!W.far||!(U===W.far&&te===W.near||U===W.near&&te===W.far))return null;let oe=S(q,G,O,V,!0);if(!oe||!M(oe))return null;J?k(J,oe):J=oe}return J&&M(J)<.5*O*V?J:null}let _=()=>{if(h.length!==d.length)return!0;for(let G=0;G<h.length;G++)if(h[G]!==d[G])return!0;return!1},L=(G,O)=>{let V=new ur(G,O,{minFilter:_n,magFilter:_n});return V.texture.name="sun.shadowCache",V},P=(G,O)=>{let V=e.info.render,J=V.triangles,q=V.calls;G(),O.tris=V.triangles-J,O.calls=V.calls-q};return o.render=function(G,O,V){let J=n.shadowCache===!1||this.type===Kf;if(J&&g&&(g.dispose(),g=null,d.length=0),J||!this.enabled||!this.autoUpdate&&!this.needsUpdate||G.length!==1||G[0]!==t)return r.call(this,G,O,V);let q=t.shadow,W=q.mapSize.x,U=q.mapSize.y,te=e.getRenderTarget(),oe=e.getActiveCubeFace(),ae=e.getActiveMipmapLevel();if(q.map||(q.map=L(W,U),q.map.texture.name=t.name+".shadowMap",q.camera.updateProjectionMatrix()),q.updateMatrices(t),(!g||g.width!==W||g.height!==U)&&(g&&g.dispose(),g=L(W,U),v=!0,R.reason="size"),Q(O),_()&&(v=!0,R.reason=R.reason||"casters"),v||A.length){let re=v||n.shadowPartial===!1?null:F(q,W,U);if(re){let[ue,Se,Be,xe]=re;g.scissor.set(ue,Se,Be-ue,xe-Se),g.scissorTest=!0;for(let Te of u){let Me=N(Te)&&S(Te,q,W,U,!0);Me&&(Me[0]>=Be||Me[1]>=xe||Me[2]<=ue||Me[3]<=Se)&&c.push(Te)}}let he=q.map;q.map=g;for(let ue of s)ue.castShadow=!1;for(let ue of c)ue.castShadow=!1;try{this.needsUpdate=!0,P(()=>r.call(this,G,O,V),R.build)}finally{for(let ue of s)ue.castShadow=!0;for(let ue of c)ue.castShadow=!0;c.length=0,q.map=he,g.scissorTest=!1}for(let ue of u){let Se=m.get(ue);Se?(Se.matrix.copy(ue.matrixWorld),Se.index=Kc(ue)):m.set(ue,{matrix:ue.matrixWorld.clone(),index:Kc(ue)})}d.length=0;for(let ue of h)d.push(ue);v=!1,R.builds++,R.builtAt=performance.now(),R.lastReason=R.reason||"indices",R.reason="",re?I.push(re):p=!0}let ee=p||n.shadowPartial===!1||q.map!==i?1:z(W,U),X=ee>.5;i=q.map,R.copied=X?1:ee,e.setRenderTarget(q.map);let Z=e.properties,se=e.state;if(se.setScissorTest(!1),se.bindFramebuffer(a.READ_FRAMEBUFFER,Z.get(g).__webglFramebuffer),se.bindFramebuffer(a.DRAW_FRAMEBUFFER,Z.get(q.map).__webglFramebuffer),X)a.blitFramebuffer(0,0,W,U,0,0,W,U,a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST);else for(let re of I)a.blitFramebuffer(re[0],re[1],re[2],re[3],re[0],re[1],re[2],re[3],a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST);se.bindFramebuffer(a.READ_FRAMEBUFFER,null),se.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),I.length=0,p=!1;for(let re of s){let he=S(re,q,W,U);if(!he){p=!0;break}M(he)&&I.push(he)}l.children=s;let Ae=e.clear;e.clear=T;try{this.needsUpdate=!0,P(()=>r.call(this,G,l,V),R.frame)}finally{e.clear=Ae,l.children=[]}e.setRenderTarget(te,oe,ae),this.needsUpdate=!1},{stats:R,invalidate:(G="invalidate")=>{v=!0,R.reason=G},get cache(){return g}}}function bp(e,t,n){if(!n.bbox||t.x<=0||!e.isPerspectiveCamera)return!1;let o=e.projectionMatrix.elements;if(!(o[0]>0&&o[5]>0)||o[1]||o[4])return!1;e.updateWorldMatrix(!0,!1);let r=e.matrixWorld.elements,a=r[0]/o[0],l=r[4]/o[5];if(!(-r[8]+a*o[8]+l*o[9]>Math.abs(a)+Math.abs(l)))return!1;let m=0;for(let A of n.uBranch.value)m=Math.max(m,A.length());let u=5+2*n.uTrunk.value.length()+4*m;return r[12]>n.bbox.max.x+u}var Bp={type:"change"},cf={type:"start"},Ip={type:"end"},Yc=new yi,Cp=new Ei,i5=Math.cos(70*Ct.DEG2RAD),jc=class extends dA{constructor(t,n){super(),this.object=t,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new $,this.cursor=new $,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:kr.ROTATE,MIDDLE:kr.DOLLY,RIGHT:kr.PAN},this.touches={ONE:Tr.ROTATE,TWO:Tr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return f.phi},this.getAzimuthalAngle=function(){return f.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(Y){Y.addEventListener("keydown",ie),this._domElementKeyEvents=Y},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",ie),this._domElementKeyEvents=null},this.saveState=function(){o.target0.copy(o.target),o.position0.copy(o.object.position),o.zoom0=o.object.zoom},this.reset=function(){o.target.copy(o.target0),o.object.position.copy(o.position0),o.object.zoom=o.zoom0,o.object.updateProjectionMatrix(),o.dispatchEvent(Bp),o.update(),a=r.NONE},this.update=(function(){let Y=new $,pe=new Kt().setFromUnitVectors(t.up,new $(0,1,0)),Ee=pe.clone().invert(),Ge=new $,Re=new Kt,ft=new $,nt=2*Math.PI;return function(At=null){let st=o.object.position;Y.copy(st).sub(o.target),Y.applyQuaternion(pe),f.setFromVector3(Y),o.autoRotate&&a===r.NONE&&M(C(At)),o.enableDamping?(f.theta+=m.theta*o.dampingFactor,f.phi+=m.phi*o.dampingFactor):(f.theta+=m.theta,f.phi+=m.phi);let Mt=o.minAzimuthAngle,Nt=o.maxAzimuthAngle;isFinite(Mt)&&isFinite(Nt)&&(Mt<-Math.PI?Mt+=nt:Mt>Math.PI&&(Mt-=nt),Nt<-Math.PI?Nt+=nt:Nt>Math.PI&&(Nt-=nt),Mt<=Nt?f.theta=Math.max(Mt,Math.min(Nt,f.theta)):f.theta=f.theta>(Mt+Nt)/2?Math.max(Mt,f.theta):Math.min(Nt,f.theta)),f.phi=Math.max(o.minPolarAngle,Math.min(o.maxPolarAngle,f.phi)),f.makeSafe(),o.enableDamping===!0?o.target.addScaledVector(A,o.dampingFactor):o.target.add(A),o.target.sub(o.cursor),o.target.clampLength(o.minTargetRadius,o.maxTargetRadius),o.target.add(o.cursor);let no=!1;if(o.zoomToCursor&&p||o.object.isOrthographicCamera)f.radius=F(f.radius);else{let fe=f.radius;f.radius=F(f.radius*u),no=fe!=f.radius}if(Y.setFromSpherical(f),Y.applyQuaternion(Ee),st.copy(o.target).add(Y),o.object.lookAt(o.target),o.enableDamping===!0?(m.theta*=1-o.dampingFactor,m.phi*=1-o.dampingFactor,A.multiplyScalar(1-o.dampingFactor)):(m.set(0,0,0),A.set(0,0,0)),o.zoomToCursor&&p){let fe=null;if(o.object.isPerspectiveCamera){let Ze=Y.length();fe=F(Ze*u);let K=Ze-fe;o.object.position.addScaledVector(b,K),o.object.updateMatrixWorld(),no=!!K}else if(o.object.isOrthographicCamera){let Ze=new $(w.x,w.y,0);Ze.unproject(o.object);let K=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),o.object.updateProjectionMatrix(),no=K!==o.object.zoom;let j=new $(w.x,w.y,0);j.unproject(o.object),o.object.position.sub(j).add(Ze),o.object.updateMatrixWorld(),fe=Y.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),o.zoomToCursor=!1;fe!==null&&(this.screenSpacePanning?o.target.set(0,0,-1).transformDirection(o.object.matrix).multiplyScalar(fe).add(o.object.position):(Yc.origin.copy(o.object.position),Yc.direction.set(0,0,-1).transformDirection(o.object.matrix),Math.abs(o.object.up.dot(Yc.direction))<i5?t.lookAt(o.target):(Cp.setFromNormalAndCoplanarPoint(o.object.up,o.target),Yc.intersectPlane(Cp,o.target))))}else if(o.object.isOrthographicCamera){let fe=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),fe!==o.object.zoom&&(o.object.updateProjectionMatrix(),no=!0)}return u=1,p=!1,no||Ge.distanceToSquared(o.object.position)>l||8*(1-Re.dot(o.object.quaternion))>l||ft.distanceToSquared(o.target)>l?(o.dispatchEvent(Bp),Ge.copy(o.object.position),Re.copy(o.object.quaternion),ft.copy(o.target),!0):!1}})(),this.dispose=function(){o.domElement.removeEventListener("contextmenu",De),o.domElement.removeEventListener("pointerdown",Ae),o.domElement.removeEventListener("pointercancel",he),o.domElement.removeEventListener("wheel",Be),o.domElement.removeEventListener("pointermove",re),o.domElement.removeEventListener("pointerup",he),o.domElement.getRootNode().removeEventListener("keydown",Te,{capture:!0}),o._domElementKeyEvents!==null&&(o._domElementKeyEvents.removeEventListener("keydown",ie),o._domElementKeyEvents=null)};let o=this,r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},a=r.NONE,l=1e-6,f=new B0,m=new B0,u=1,A=new $,c=new ke,s=new ke,h=new ke,d=new ke,g=new ke,v=new ke,I=new ke,E=new ke,x=new ke,b=new $,w=new ke,p=!1,i=[],y={},B=!1;function C(Y){return Y!==null?2*Math.PI/60*o.autoRotateSpeed*Y:2*Math.PI/60/60*o.autoRotateSpeed}function S(Y){let pe=Math.abs(Y*.01);return Math.pow(.95,o.zoomSpeed*pe)}function M(Y){m.theta-=Y}function k(Y){m.phi-=Y}let z=(function(){let Y=new $;return function(Ee,Ge){Y.setFromMatrixColumn(Ge,0),Y.multiplyScalar(-Ee),A.add(Y)}})(),R=(function(){let Y=new $;return function(Ee,Ge){o.screenSpacePanning===!0?Y.setFromMatrixColumn(Ge,1):(Y.setFromMatrixColumn(Ge,0),Y.crossVectors(o.object.up,Y)),Y.multiplyScalar(Ee),A.add(Y)}})(),T=(function(){let Y=new $;return function(Ee,Ge){let Re=o.domElement;if(o.object.isPerspectiveCamera){let ft=o.object.position;Y.copy(ft).sub(o.target);let nt=Y.length();nt*=Math.tan(o.object.fov/2*Math.PI/180),z(2*Ee*nt/Re.clientHeight,o.object.matrix),R(2*Ge*nt/Re.clientHeight,o.object.matrix)}else o.object.isOrthographicCamera?(z(Ee*(o.object.right-o.object.left)/o.object.zoom/Re.clientWidth,o.object.matrix),R(Ge*(o.object.top-o.object.bottom)/o.object.zoom/Re.clientHeight,o.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),o.enablePan=!1)}})();function D(Y){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u/=Y:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function Q(Y){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u*=Y:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function N(Y,pe){if(!o.zoomToCursor)return;p=!0;let Ee=o.domElement.getBoundingClientRect(),Ge=Y-Ee.left,Re=pe-Ee.top,ft=Ee.width,nt=Ee.height;w.x=Ge/ft*2-1,w.y=-(Re/nt)*2+1,b.set(w.x,w.y,1).unproject(o.object).sub(o.object.position).normalize()}function F(Y){return Math.max(o.minDistance,Math.min(o.maxDistance,Y))}function _(Y){c.set(Y.clientX,Y.clientY)}function L(Y){N(Y.clientX,Y.clientX),I.set(Y.clientX,Y.clientY)}function P(Y){d.set(Y.clientX,Y.clientY)}function H(Y){s.set(Y.clientX,Y.clientY),h.subVectors(s,c).multiplyScalar(o.rotateSpeed);let pe=o.domElement;M(2*Math.PI*h.x/pe.clientHeight),k(2*Math.PI*h.y/pe.clientHeight),c.copy(s),o.update()}function G(Y){E.set(Y.clientX,Y.clientY),x.subVectors(E,I),x.y>0?D(S(x.y)):x.y<0&&Q(S(x.y)),I.copy(E),o.update()}function O(Y){g.set(Y.clientX,Y.clientY),v.subVectors(g,d).multiplyScalar(o.panSpeed),T(v.x,v.y),d.copy(g),o.update()}function V(Y){N(Y.clientX,Y.clientY),Y.deltaY<0?Q(S(Y.deltaY)):Y.deltaY>0&&D(S(Y.deltaY)),o.update()}function J(Y){let pe=!1;switch(Y.code){case o.keys.UP:Y.ctrlKey||Y.metaKey||Y.shiftKey?k(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):T(0,o.keyPanSpeed),pe=!0;break;case o.keys.BOTTOM:Y.ctrlKey||Y.metaKey||Y.shiftKey?k(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):T(0,-o.keyPanSpeed),pe=!0;break;case o.keys.LEFT:Y.ctrlKey||Y.metaKey||Y.shiftKey?M(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):T(o.keyPanSpeed,0),pe=!0;break;case o.keys.RIGHT:Y.ctrlKey||Y.metaKey||Y.shiftKey?M(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):T(-o.keyPanSpeed,0),pe=!0;break}pe&&(Y.preventDefault(),o.update())}function q(Y){if(i.length===1)c.set(Y.pageX,Y.pageY);else{let pe=be(Y),Ee=.5*(Y.pageX+pe.x),Ge=.5*(Y.pageY+pe.y);c.set(Ee,Ge)}}function W(Y){if(i.length===1)d.set(Y.pageX,Y.pageY);else{let pe=be(Y),Ee=.5*(Y.pageX+pe.x),Ge=.5*(Y.pageY+pe.y);d.set(Ee,Ge)}}function U(Y){let pe=be(Y),Ee=Y.pageX-pe.x,Ge=Y.pageY-pe.y,Re=Math.sqrt(Ee*Ee+Ge*Ge);I.set(0,Re)}function te(Y){o.enableZoom&&U(Y),o.enablePan&&W(Y)}function oe(Y){o.enableZoom&&U(Y),o.enableRotate&&q(Y)}function ae(Y){if(i.length==1)s.set(Y.pageX,Y.pageY);else{let Ee=be(Y),Ge=.5*(Y.pageX+Ee.x),Re=.5*(Y.pageY+Ee.y);s.set(Ge,Re)}h.subVectors(s,c).multiplyScalar(o.rotateSpeed);let pe=o.domElement;M(2*Math.PI*h.x/pe.clientHeight),k(2*Math.PI*h.y/pe.clientHeight),c.copy(s)}function ee(Y){if(i.length===1)g.set(Y.pageX,Y.pageY);else{let pe=be(Y),Ee=.5*(Y.pageX+pe.x),Ge=.5*(Y.pageY+pe.y);g.set(Ee,Ge)}v.subVectors(g,d).multiplyScalar(o.panSpeed),T(v.x,v.y),d.copy(g)}function X(Y){let pe=be(Y),Ee=Y.pageX-pe.x,Ge=Y.pageY-pe.y,Re=Math.sqrt(Ee*Ee+Ge*Ge);E.set(0,Re),x.set(0,Math.pow(E.y/I.y,o.zoomSpeed)),D(x.y),I.copy(E);let ft=(Y.pageX+pe.x)*.5,nt=(Y.pageY+pe.y)*.5;N(ft,nt)}function Z(Y){o.enableZoom&&X(Y),o.enablePan&&ee(Y)}function se(Y){o.enableZoom&&X(Y),o.enableRotate&&ae(Y)}function Ae(Y){o.enabled!==!1&&(i.length===0&&(o.domElement.setPointerCapture(Y.pointerId),o.domElement.addEventListener("pointermove",re),o.domElement.addEventListener("pointerup",he)),!ye(Y)&&(_e(Y),Y.pointerType==="touch"?ce(Y):ue(Y)))}function re(Y){o.enabled!==!1&&(Y.pointerType==="touch"?ve(Y):Se(Y))}function he(Y){switch(Pe(Y),i.length){case 0:o.domElement.releasePointerCapture(Y.pointerId),o.domElement.removeEventListener("pointermove",re),o.domElement.removeEventListener("pointerup",he),o.dispatchEvent(Ip),a=r.NONE;break;case 1:let pe=i[0],Ee=y[pe];ce({pointerId:pe,pageX:Ee.x,pageY:Ee.y});break}}function ue(Y){let pe;switch(Y.button){case 0:pe=o.mouseButtons.LEFT;break;case 1:pe=o.mouseButtons.MIDDLE;break;case 2:pe=o.mouseButtons.RIGHT;break;default:pe=-1}switch(pe){case kr.DOLLY:if(o.enableZoom===!1)return;L(Y),a=r.DOLLY;break;case kr.ROTATE:if(Y.ctrlKey||Y.metaKey||Y.shiftKey){if(o.enablePan===!1)return;P(Y),a=r.PAN}else{if(o.enableRotate===!1)return;_(Y),a=r.ROTATE}break;case kr.PAN:if(Y.ctrlKey||Y.metaKey||Y.shiftKey){if(o.enableRotate===!1)return;_(Y),a=r.ROTATE}else{if(o.enablePan===!1)return;P(Y),a=r.PAN}break;default:a=r.NONE}a!==r.NONE&&o.dispatchEvent(cf)}function Se(Y){switch(a){case r.ROTATE:if(o.enableRotate===!1)return;H(Y);break;case r.DOLLY:if(o.enableZoom===!1)return;G(Y);break;case r.PAN:if(o.enablePan===!1)return;O(Y);break}}function Be(Y){o.enabled===!1||o.enableZoom===!1||a!==r.NONE||(Y.preventDefault(),o.dispatchEvent(cf),V(xe(Y)),o.dispatchEvent(Ip))}function xe(Y){let pe=Y.deltaMode,Ee={clientX:Y.clientX,clientY:Y.clientY,deltaY:Y.deltaY};switch(pe){case 1:Ee.deltaY*=16;break;case 2:Ee.deltaY*=100;break}return Y.ctrlKey&&!B&&(Ee.deltaY*=10),Ee}function Te(Y){Y.key==="Control"&&(B=!0,o.domElement.getRootNode().addEventListener("keyup",Me,{passive:!0,capture:!0}))}function Me(Y){Y.key==="Control"&&(B=!1,o.domElement.getRootNode().removeEventListener("keyup",Me,{passive:!0,capture:!0}))}function ie(Y){o.enabled===!1||o.enablePan===!1||J(Y)}function ce(Y){switch(qe(Y),i.length){case 1:switch(o.touches.ONE){case Tr.ROTATE:if(o.enableRotate===!1)return;q(Y),a=r.TOUCH_ROTATE;break;case Tr.PAN:if(o.enablePan===!1)return;W(Y),a=r.TOUCH_PAN;break;default:a=r.NONE}break;case 2:switch(o.touches.TWO){case Tr.DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;te(Y),a=r.TOUCH_DOLLY_PAN;break;case Tr.DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;oe(Y),a=r.TOUCH_DOLLY_ROTATE;break;default:a=r.NONE}break;default:a=r.NONE}a!==r.NONE&&o.dispatchEvent(cf)}function ve(Y){switch(qe(Y),a){case r.TOUCH_ROTATE:if(o.enableRotate===!1)return;ae(Y),o.update();break;case r.TOUCH_PAN:if(o.enablePan===!1)return;ee(Y),o.update();break;case r.TOUCH_DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;Z(Y),o.update();break;case r.TOUCH_DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;se(Y),o.update();break;default:a=r.NONE}}function De(Y){o.enabled!==!1&&Y.preventDefault()}function _e(Y){i.push(Y.pointerId)}function Pe(Y){delete y[Y.pointerId];for(let pe=0;pe<i.length;pe++)if(i[pe]==Y.pointerId){i.splice(pe,1);return}}function ye(Y){for(let pe=0;pe<i.length;pe++)if(i[pe]==Y.pointerId)return!0;return!1}function qe(Y){let pe=y[Y.pointerId];pe===void 0&&(pe=new ke,y[Y.pointerId]=pe),pe.set(Y.pageX,Y.pageY)}function be(Y){let pe=Y.pointerId===i[0]?i[1]:i[0];return y[pe]}o.domElement.addEventListener("contextmenu",De),o.domElement.addEventListener("pointerdown",Ae),o.domElement.addEventListener("pointercancel",he),o.domElement.addEventListener("wheel",Be,{passive:!1}),o.domElement.getRootNode().addEventListener("keydown",Te,{passive:!0,capture:!0}),this.update()}};var c5=18/36;function Jc(e){return 2*Math.atan(c5/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(Jc(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var lf=-.135;function l5(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(lf+t*(-.2068-lf))*n}var Sp=.122,ab={w:3840,h:1600,ax:3840*(.5-lf),ay:1600*(.5+Sp)};function Mp({canvas:e}){let t=new wi(Jc(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:Sp};function o(){t.setViewOffset(innerWidth,innerHeight,l5(innerWidth/innerHeight)*innerWidth,-n.shift*innerHeight,innerWidth,innerHeight)}o();let r=new $(3,4.45,120),a=new $(8,4.45,0);t.position.copy(r);let l=new jc(t,e);l.target.copy(a),l.enableDamping=!0,l.dampingFactor=.06,l.minDistance=6,l.maxDistance=320,l.maxPolarAngle=Math.PI*.495;let f=null,m=()=>{};function u(g){f=g.FLY,m=()=>g.syncFromCamera()}function A(g,v,I,E,x,b){return t.position.set(g,v,I),t.lookAt(E,x,b),m(),{eye:t.position.toArray(),yaw:f.yaw,pitch:f.pitch}}function c(g){if(f.on=g==="fly",f.on)l.update(),m(),l.enabled=!1;else{let I=new $;t.getWorldDirection(I),l.target.copy(t.position).addScaledVector(I,60),t.rotation.z=0,t.fov=f.fov0,o(),l.enabled=!0,l.update()}let v=document.getElementById("c-cam");v&&v.value!==g&&(v.value=g)}function s(){l.enabled=!1,t.position.copy(r),l.target.copy(a),t.up.set(0,1,0),t.lookAt(a),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=f.fov0=Jc(t.aspect),o(),t.updateProjectionMatrix(),f.on=!0,m();let g=document.getElementById("c-cam");g&&(g.value="fly")}let h=1.33;function d(){s(),t.position.lerpVectors(a,r,h),l.target.copy(a)}return{camera:t,controls:l,heroFov:Jc,HORIZON:n,applyHorizon:o,HERO_POS:r,HERO_TARGET:a,DEFAULT_PULLBACK:h,LOOKAT:A,setCamMode:c,restoreHero:s,restoreDefault:d,bindFly:u}}var wo=.008333333333333333,f5=wo*wo,ff=Math.exp(-.7*wo),A5=28,ri=class{constructor({nx:t,ny:n,positions:o,pins:r}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let u of r)this.inv[u]=0;this.pins=r;let a=[];this.accumulator=0,this.time=0;let l=(u,A,c)=>{let s=Math.hypot(...[0,1,2].map(h=>o[u*3+h]-o[A*3+h]));a.push({a:u,b:A,length:s,compliance:c})};for(let u=0;u<n;u++)for(let A=0;A<t;A++){let c=u*t+A;A+1<t&&l(c,c+1,1e-8),u+1<n&&l(c,c+t,1e-8),A+1<t&&u+1<n&&(l(c,c+t+1,5e-8),l(c+1,c+t,5e-8)),A+2<t&&l(c,c+2,2e-4),u+2<n&&l(c,c+2*t,2e-4)}let f=a.filter(u=>this.inv[u.a]+this.inv[u.b]>0),m=f.length;this.ends=new Int32Array(m*2),this.length=new Float64Array(m),this.alpha=new Float64Array(m),this.lambda=new Float64Array(m),this.share=new Float64Array(m),this.give=new Float64Array(m*2),f.forEach((u,A)=>{this.give[A*2]=this.inv[u.a],this.give[A*2+1]=this.inv[u.b],this.ends[A*2]=u.a*3,this.ends[A*2+1]=u.b*3,this.length[A]=u.length,this.alpha[A]=u.compliance/f5,this.share[A]=1/(this.inv[u.a]+this.inv[u.b]+this.alpha[A])}),this.taut=a.filter(u=>u.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let u=0;u<this.inv.length;u++){let A=r[0],c=1/0;for(let s of r){let h=Math.hypot(...[0,1,2].map(d=>o[u*3+d]-o[s*3+d]));h<c&&(c=h,A=s)}this.tetherPin[u]=A*3,this.tetherLength[u]=c*1.015}}step(t,n,o=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=wo;)this.substep(n,o),this.accumulator-=wo}substep(t,n){let{x:o,previous:r,velocity:a,inv:l,rest:f,nx:m,ny:u}=this,A=l.length;r.set(o),this.time+=wo;let c=this.time*2.6,s=this.time*4.3;for(let p=0,i=0,y=0;p<A;p++,++y===m&&(y=0,i++)){let B=p*3;if(!l[p]){o[B]=f[B],o[B+1]=f[B+1],o[B+2]=f[B+2],a[B]=a[B+1]=a[B+2]=0;continue}let C=y>0?B-3:B,S=y+1<m?B+3:B,M=i>0?B-3*m:B,k=i+1<u?B+3*m:B,z=r[S]-r[C],R=r[S+1]-r[C+1],T=r[S+2]-r[C+2],D=r[k]-r[M],Q=r[k+1]-r[M+1],N=r[k+2]-r[M+2],F=R*N-T*Q,_=T*D-z*N,L=z*Q-R*D,P=Math.sqrt(F*F+_*_+L*L)||1;F/=P,_/=P,L/=P;let H=t(r[B],r[B+1],r[B+2]),G=H[0],O=H[1],V=G-a[B],J=-a[B+1],q=O-a[B+2],W=V*F+J*_+q*L,U=Math.sqrt(G*G+O*O),te=Math.max(0,Math.min(1,(3.5-U)/1.5)),oe=1+3*te*te*(3-2*te),ae=f[B]*.72+f[B+2]*.61,ee=te*Math.min(1.3,U*1.35)*(.72*Math.sin(c+ae+f[B+1]*.65)+.28*Math.sin(s+ae*1.7-f[B+1]*1.2)),X=W+ee,Z=Math.max(-28,Math.min(28,1.05*oe*X*Math.abs(X))),se=(.06+.18*Math.min(10,Math.sqrt(V*V+J*J+q*q)))*(1+1.8*te);a[B]=(a[B]+(Z*F+se*(V-W*F))*wo)*ff,a[B+1]=(a[B+1]+(Z*_+se*(J-W*_)-9.81)*wo)*ff,a[B+2]=(a[B+2]+(Z*L+se*(q-W*L))*wo)*ff,o[B]+=a[B]*wo,o[B+1]+=a[B+1]*wo,o[B+2]+=a[B+2]*wo}let{ends:h,give:d,length:g,alpha:v,lambda:I,share:E,tetherPin:x,tetherLength:b}=this,w=g.length;I.fill(0);for(let p=0;p<A5;p++){for(let i=0;i<w;i++){let y=h[i*2],B=h[i*2+1],C=o[B]-o[y],S=o[B+1]-o[y+1],M=o[B+2]-o[y+2],k=Math.sqrt(C*C+S*S+M*M)||1e-9,z=(g[i]-k-v[i]*I[i])*E[i];I[i]+=z;let R=z/k,T=d[i*2]*R,D=d[i*2+1]*R;o[y]-=T*C,o[y+1]-=T*S,o[y+2]-=T*M,o[B]+=D*C,o[B+1]+=D*S,o[B+2]+=D*M}for(let i=0;i<A;i++)if(l[i]){let y=i*3,B=x[i],C=b[i],S=o[y]-f[B],M=o[y+1]-f[B+1],k=o[y+2]-f[B+2],z=S*S+M*M+k*k;if(z>C*C){let R=C/Math.sqrt(z);o[y]=f[B]+S*R,o[y+1]=f[B+1]+M*R,o[y+2]=f[B+2]+k*R}o[y+1]<n&&(o[y+1]=n)}}for(let p=0;p<A;p++)if(l[p]){let i=p*3;a[i]=(o[i]-r[i])/wo,a[i+1]=(o[i+1]-r[i+1])/wo,a[i+2]=(o[i+2]-r[i+2])/wo}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function Qp(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),u5(e)}function u5(e){return(e.parent?e.parent.matrixWorld.clone().invert():new je).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new ct().setFromObject(e)}function Rp(e,t){let n=new Map,o=[],r=new Float64Array(e.length);for(let a=0;a<t.length;a+=3){let[l,f,m]=[t[a]*3,t[a+1]*3,t[a+2]*3],u=(c,s,h)=>e[c+h]-e[s+h],A=[0,1,2].map(c=>{let s=(c+1)%3,h=(c+2)%3;return u(m,f,s)*u(l,f,h)-u(m,f,h)*u(l,f,s)});for(let c of[l,f,m])for(let s=0;s<3;s++)r[c+s]+=A[s]}for(let a=0;a<r.length;a+=3){let l=1/(Math.hypot(r[a],r[a+1],r[a+2])||1);r[a]*=l,r[a+1]*=l,r[a+2]*=l}for(let a=0;a<e.length/3;a++){let l=Math.round(e[a*3]*2e4)+","+Math.round(e[a*3+1]*2e4)+","+Math.round(e[a*3+2]*2e4),f=n.get(l);if(!f){n.set(l,[[a]]);continue}let m=f.find(([u])=>r[u*3]*r[a*3]+r[u*3+1]*r[a*3+1]+r[u*3+2]*r[a*3+2]>.15);m?m.push(a):f.push([a])}for(let a of n.values())for(let l of a)l.length>1&&o.push(l.length,...l);return Int32Array.from(o)}function kp(e,t){for(let n=0;n<t.length;n+=t[n]+1){let o=0,r=0,a=0,l=n+1+t[n];for(let m=n+1;m<l;m++){let u=t[m]*3;o+=e[u],r+=e[u+1],a+=e[u+2]}let f=1/(Math.sqrt(o*o+r*r+a*a)||1);o*=f,r*=f,a*=f;for(let m=n+1;m<l;m++){let u=t[m]*3;e[u]=o,e[u+1]=r,e[u+2]=a}}}function d5(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),r=new Int32Array(4*o.length),a=new Float64Array(r.length),l=new Float64Array(o.length);for(let f=0;f<o.length;f++){let m=n[f];o[f]=m.id,l[f]=m.blend,r.set(m.keys,f*4),a.set(m.weights,f*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:r,weights:a,blend:l}})}var h5=1/30;function Tp(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let r=this.bind(o);for(;!r.next().done;);},async prepare(o,r){let a=this.bind(o),l=performance.now();for(;!a.next().done;)performance.now()-l<4||(await r(),l=performance.now())},*bind(o){let r=o.geometry,a=r.attributes.position,l=Float32Array.from(a.array),f=a.count;o.updateWorldMatrix(!0,!1);for(let R=0;R<f;R++)l[R*3+1]=-a.getZ(R),l[R*3+2]=a.getY(R);let m=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),u=new e.Vector3(1,0,0).transformDirection(m),A=new e.Vector3(u.z,0,-u.x),c=R=>.208+.12*R*R,s=new Uint8Array(f),h=Int32Array.from({length:f},(R,T)=>T),d=R=>{for(;h[R]!==R;)h[R]=h[h[R]],R=h[R];return R},g=(R,T)=>{s[R]&&s[T]&&(h[d(R)]=d(T))},v=new Map;for(let R=0;R<f;R++){R%2048||(yield);let T=l[R*3],D=l[R*3+2];if(s[R]=Math.abs(T)<.858&&D<c(T)-.012,!s[R])continue;let Q=T>.704?1:0,N=Math.round(T*1e4),F=Math.round(l[R*3+1]*1e4),_=Math.round(D*1e4),L=Math.abs(N)<5e4&&Math.abs(F)<5e4&&Math.abs(_)<5e4?(((N+5e4)*100001+(F+5e4))*100001+(_+5e4))*2+Q:`${N},${F},${_},${Q}`;v.has(L)?g(R,v.get(L)):v.set(L,R)}let I=r.index?.array||Uint32Array.from({length:f},(R,T)=>T);for(let R=0;R<I.length;R+=3)for(let T=0;T<3;T++){!T&&!(R%6144)&&(yield);let D=I[R+T],Q=I[R+(T+1)%3];l[D*3]>.704==l[Q*3]>.704&&g(D,Q)}let E=new Map;for(let R=0;R<f;R++){if(R%4096||(yield),!s[R])continue;let T=d(R);E.has(T)||E.set(T,[]),E.get(T).push(R)}let x=[...E.values()].filter(R=>R.length>150),b=.004,w=.003,p=new Map,i=new Uint8Array(f),y=(R,T,D)=>Math.abs(R)<5e4&&Math.abs(T)<5e4&&Math.abs(D)<5e4?((R+5e4)*100001+(T+5e4))*100001+(D+5e4):`${R},${T},${D}`,B=0;for(let R=0;R<x.length;R++)for(let T of x[R]){B++%1024||(yield),i[T]=1;let D=y(Math.floor(l[T*3]/b),Math.floor(l[T*3+1]/b),Math.floor(l[T*3+2]/b));p.has(D)||p.set(D,[]),p.get(D).push({id:T,garment:R})}for(let R=0;R<f;R++)if(s[R]&&!i[R]){B++%384||(yield);let T=l[R*3],D=l[R*3+1],Q=l[R*3+2],N=Math.floor(T/b),F=Math.floor(D/b),_=Math.floor(Q/b),L=-1,P=w*w;for(let H=-1;H<=1;H++)for(let G=-1;G<=1;G++)for(let O=-1;O<=1;O++)for(let V of p.get(y(N+H,F+G,_+O))||[]){let J=V.id*3,q=T-l[J],W=D-l[J+1],U=Q-l[J+2],te=q*q+W*W+U*U;te<P&&(P=te,L=V.garment)}L>=0&&x[L].push(R)}yield,Qp(o),r.computeBoundingSphere(),o.boundingSphere=r.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let C=new Int8Array(f).fill(-1);x.forEach((R,T)=>{for(let D of R)C[D]=T});let S=this.line=S1(r,R=>C[R]>=0);r.index&&r.setIndex(S.thin(r.index)),this.position=r.attributes.position,this.normal=r.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let M=[];for(let R of x){let T=1/0,D=-1/0,Q=1/0;for(let V of R)T=Math.min(T,l[V*3]),D=Math.max(D,l[V*3]),Q=Math.min(Q,l[V*3+2]);let N=m.getMaxScaleOnAxis(),F=(D-T)*N,_=Math.max(5,Math.ceil(F/.09)+1),L=Math.max(5,Math.ceil((c((T+D)/2)-Q)*N/.09)+1),P=[],H=new e.Vector3;for(let V=0;V<L;V++)for(let J=0;J<_;J++){let q=T+(D-T)*J/(_-1),W=V/(L-1);H.set(q,0,c(q)+(Q-c(q))*W).applyMatrix4(m),P.push(...H.toArray())}let G=new ri({nx:_,ny:L,positions:P,pins:[0,_-1]}),O=[];for(let V of R){B++%1024||(yield);let J=l[V*3],q=l[V*3+2],W=Math.max(0,Math.min(_-1.00001,(J-T)/(D-T)*(_-1))),U=Math.max(0,Math.min(L-1.00001,(c(J)-q)/(c(J)-Q)*(L-1))),te=Math.floor(W),oe=Math.floor(U),ae=W-te,ee=U-oe,X=[oe*_+te,oe*_+te+1,(oe+1)*_+te,(oe+1)*_+te+1],Z=[(1-ae)*(1-ee),ae*(1-ee),(1-ae)*ee,ae*ee],se=(c(J)-q)*N,Ae=Math.min(1,Math.max(0,(se-.03)/.09));O.push({id:V,keys:X,weights:Z,blend:Ae})}this.garments.push({patch:G,binding:O,normal:A}),M.push({ids:R,w:(D-T)*N,x:(T+D)/2,at:V=>[(l[V*3]-T)*N,(c(l[V*3])-l[V*3+2])*N]})}yield;let k=E1(f,M.sort((R,T)=>R.x-T.x),r.index?.array),z=M.map(R=>{let T=Math.ceil(R.w*100)+1,D=new Float64Array(T),Q=new Uint16Array(T);for(let N of R.ids)if(k[N*4+1]<900){let _=Math.min(T-1,Math.floor(k[N*4]/100));D[_]+=k[N*4+2],Q[_]++}return N=>{let F=N*100-.5,_=Math.floor(F),L=P=>{for(let H=0;H<9;H++)for(let G of[P-H,P+H])if(G>=0&&G<T&&Q[G])return D[G]/Q[G];return 0};return L(_)+(L(_+1)-L(_))*(F-_)}});for(let R of S.strays){let T=-1,D=null,Q=.1;M.forEach((N,F)=>{let _=N.at(R),L=Math.max(-_[0],_[0]-N.w,0);(L<Q||L===Q&&T>=0&&N.w<M[T].w)&&(Q=L,T=F,D=[Math.min(N.w,Math.max(0,_[0])),Math.max(0,_[1])])}),T>=0&&(k[R*4]=D[0]*1e4,k[R*4+1]=D[1]*1e4,k[R*4+2]=z[T](D[0]),k[R*4+3]=T+2)}r.setAttribute("aCloth",new e.BufferAttribute(k,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((R,T)=>R+T.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let r;try{r=new Worker(o.url,{type:"module"})}catch(A){console.warn("cloth worker unavailable, solving on the main thread",A);return}let a=this.mesh.geometry,l=a.index?Int32Array.from(a.index.array):Int32Array.from({length:this.position.count},(A,c)=>c);r.onmessage=A=>{let c=A.data;if(c.type==="ready"){this.affected=c.affected,this.normal.array.set(c.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(c.type==="result"){let s=new Float32Array(c.data),h=s.length,d=this.from;if(!this.to)this.from=s.slice();else if(this.alpha===1)this.from=this.to;else{let I=this.from,E=this.to,x=this.alpha;for(let b=0;b<h;b++)I[b]+=(E[b]-I[b])*x;d=E}let g=performance.now(),v=this.lastResultAt?(g-this.lastResultAt)/1e3:0;this.lastResultAt=g,this.to=s,this.alpha=0,this.blendDt=Math.max(c.dt||0,Math.min(v,.25),.001),this.buffer=d?d.buffer:null,this.inFlight=!1,this.lastMaxStretch=c.maxStretch}},r.onerror=A=>{console.warn("cloth worker failed, solving on the main thread",A.message||A),this.worker=null,this.workerReady=!1,this.inFlight=!1};let f=Float32Array.from(this.rest),m=d5(this),u=[l.buffer,f.buffer];for(let A of m)u.push(A.keys.buffer,A.weights.buffer,A.blend.buffer,A.ids.buffer);r.postMessage({type:"init",rest:f,index:l,garments:m,dir:o.dir,top:o.top},u),this.worker=r,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+o,h5);let l=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(l&&this.ran>8)){let[f,m]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:f,adv:m,buffer:u},u?[u]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),l)return;let f=this.from,m=this.to,u=this.alpha,A=this.position.array,c=this.normal.array,s=this.affected;for(let h=0;h<s.length;h++){let d=s[h]*3,g=h*6;A[d]=f[g]+(m[g]-f[g])*u,A[d+1]=f[g+1]+(m[g+1]-f[g+1])*u,A[d+2]=f[g+2]+(m[g+2]-f[g+2])*u;let v=f[g+3]+(m[g+3]-f[g+3])*u,I=f[g+4]+(m[g+4]-f[g+4])*u,E=f[g+5]+(m[g+5]-f[g+5])*u,x=Math.sqrt(v*v+I*I+E*E)||1;c[d]=v/x,c[d+1]=I/x,c[d+2]=E/x}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let r=this.position.array,a=this.normal.array;for(let{patch:l,binding:f}of this.garments){l.step(o,t);for(let{id:m,keys:u,weights:A,blend:c}of f)for(let s=0;s<3;s++){let h=0;for(let d=0;d<4;d++)h+=(l.x[u[d]*3+s]-l.rest[u[d]*3+s])*A[d];r[m*3+s]=this.rest[m*3+s]+h*c,a[m*3+s]=this.restNormal[m*3+s]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),kp(this.normal.array,this.joined||=Rp(this.rest,this.mesh.geometry.index.array))}}}function Dp({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new $(.9207,.3903,0)}},a=e;function l(E,x){let b=Math.sin(E*127.1+x*311.7)*43758.5453;return b-Math.floor(b)}let f=new Float64Array(256*6).fill(NaN);function m(E,x,b){f[E]=x,f[E+1]=b,f[E+2]=l(x,b),f[E+3]=l(x+1,b),f[E+4]=l(x,b+1),f[E+5]=l(x+1,b+1)}function u(E,x){let b=((x&15)*16+(E&15))*6;return(f[b]!==E||f[b+1]!==x)&&m(b,E,x),b+2}function A(E,x){let b=Math.floor(E),w=Math.floor(x),p=E-b,i=x-w;p=p*p*(3-2*p),i=i*i*(3-2*i);let y=u(b,w),B=f[y],C=f[y+1],S=f[y+2],M=f[y+3];return(B*(1-p)+C*p)*(1-i)+(S*(1-p)+M*p)*i}let c=ps.toHalfFloat;function s(){let E=0,x=0;for(;E===0;)E=Math.random();for(;x===0;)x=Math.random();return Math.sqrt(-2*Math.log(E))*Math.cos(2*Math.PI*x)}let h={x:NaN,y:NaN,z:NaN},d={dir:new ke(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(E){let b=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*E+b*Math.sqrt(E)*s(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*E,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(E,x,b,w){return h.x=E,h.y=x,h.z=b,this.atPoint(h,w)},atPoint({x:E,y:x,z:b},w){let p=this.dir,i=E*p.x+b*p.y-this.adv,y=-E*p.y+b*p.x,B=A(i*.04,y*.1),C=A(i*.17+7.3,y*.24-3.1),S=.45+1*B+.35*(C-.5),M=.55+.45*Math.min(Math.max((x-a+.4)/5,0),1),k=this.U*S*M,z=(C-.5)*.45,R=Math.cos(z),T=Math.sin(z);return w.x=k*(p.x*R-p.y*T),w.y=k*(p.x*T+p.y*R),w}},g={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new ke},uSize:{value:new ke(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(E){this.box=E;let x=this.W*this.H;this.d=new Float32Array(x*2),this.v=new Float32Array(x*2),this.w0=new Float32Array(x);for(let b=0;b<this.H;b++)for(let w=0;w<this.W;w++)this.w0[b*this.W+w]=2*Math.PI*(1.15+.09*(A(w*.11,b*.13)-.5));this.data=new Uint16Array(x*4),this.tex=new Go(this.data,this.W,this.H,ko,Ro),this.tex.minFilter=this.tex.magFilter=Vt,this.tex.wrapS=this.tex.wrapT=Aa,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(E.min.x,E.min.z),this.uSize.value.set(E.max.x-E.min.x,E.max.z-E.min.z)},step(E){if(!this.box)return;let{W:x,H:b,d:w,v:p,w0:i,data:y}=this,B=this.uSize.value.x/x,C=this.uSize.value.y/b,S=this.uMin.value.x,M=this.uMin.value.y,k=.38,z=.7,R=.16,T=3,D=d.dir.x,Q=d.dir.y,N=d.adv,F=d.U,_=.55+.45*Math.min(Math.max((a+.4-a+.4)/5,0),1),L=NaN,P=NaN,H=0,G=0,O=0,V=0,J=NaN,q=NaN,W=0,U=0,te=0,oe=0;for(let ae=0;ae<b;ae++){let ee=M+(ae+.5)*C,X=ee*Q,Z=ee*D;for(let se=0;se<x;se++){let Ae=ae*x+se,re=Ae*2,he=S+(se+.5)*B,ue=he*D+X-N,Se=-he*Q+Z,Be=ue*.04,xe=Se*.1,Te=Math.floor(Be),Me=Math.floor(xe);if(Be-=Te,xe-=Me,Be=Be*Be*(3-2*Be),xe=xe*xe*(3-2*xe),Te!==L||Me!==P){L=Te,P=Me;let st=u(Te,Me);H=f[st],G=f[st+1],O=f[st+2],V=f[st+3]}let ie=(H*(1-Be)+G*Be)*(1-xe)+(O*(1-Be)+V*Be)*xe;if(Be=ue*.17+7.3,xe=Se*.24-3.1,Te=Math.floor(Be),Me=Math.floor(xe),Be-=Te,xe-=Me,Be=Be*Be*(3-2*Be),xe=xe*xe*(3-2*xe),Te!==J||Me!==q){J=Te,q=Me;let st=u(Te,Me);W=f[st],U=f[st+1],te=f[st+2],oe=f[st+3]}let ce=(W*(1-Be)+U*Be)*(1-xe)+(te*(1-Be)+oe*Be)*xe,ve=F*(.45+1*ie+.35*(ce-.5))*_,De=(ce-.5)*.45,_e=Math.cos(De),Pe=Math.sin(De),ye=ve*(D*_e-Q*Pe),qe=ve*(D*Pe+Q*_e),be=Math.sqrt(ye*ye+qe*qe),Le=i[Ae],Y=se>0?re-2:re,pe=se<x-1?re+2:re,Ee=ae>0?re-2*x:re,Ge=ae<b-1?re+2*x:re,Re=w[Y]+w[pe]+w[Ee]+w[Ge]-4*w[re],ft=w[Y+1]+w[pe+1]+w[Ee+1]+w[Ge+1]-4*w[re+1],nt=z*be*ye-Le*Le*w[re]-2*k*Le*p[re]+T*Re,It=z*be*qe-Le*Le*w[re+1]-2*k*Le*p[re+1]+T*ft;p[re]+=nt*E,p[re+1]+=It*E,w[re]+=p[re]*E,w[re+1]+=p[re+1]*E;let At=Math.sqrt(w[re]*w[re]+w[re+1]*w[re+1]);At>R&&(w[re]*=R/At,w[re+1]*=R/At),y[Ae*4]=c(w[re]),y[Ae*4+1]=c(w[re+1]),y[Ae*4+2]=c(be)}}this.tex.needsUpdate=!0}},v=new ke,I=Tp(Ve,(E,x,b)=>(d.at(E,x,b,v),[v.x,v.y]),n?null:{url:t,dir:d.dir.toArray(),top:a,state:()=>[d.U,d.adv]});return{WIND:r,Wind:d,Grass:g,Cloth:I}}function zp({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),r=n&&n.querySelector(".pct"),a=-1,l=0,f=0,m=0,u="loading",A=h=>{if(!Number.isFinite(h))return;l=Math.max(l,Math.min(1,h));let d=l===1?100:Math.min(99,Math.round(l*100));d!==a&&(a=d,n?.report?.(d),o&&(o.style.transform="scaleX("+d/100+")"),r&&(r.textContent=d+"%"),n&&n.setAttribute("aria-valuenow",String(d)))},c=h=>{Number.isFinite(h)&&(f=Math.max(f,h),A(f))},s=h=>{clearInterval(m),m=setInterval(()=>{if(l>=h-5e-4){clearInterval(m);return}A(Math.max(f,l+(h-l)*.08))},120)};return A(.02),e(h=>{if(h.type==="progress"&&h.total)c(.02+.43*Math.min(1,h.loaded/h.total));else if(h.type==="stage"){let d={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[h.stage];d&&typeof h.frac=="number"?(clearInterval(m),c(d[0]+(d[1]-d[0])*Math.min(1,h.frac))):d&&(c(d[0]),s(h.stage==="warming"?.855:d[1]))}else h.type==="ready"&&(clearInterval(m),c(1))}),addEventListener("message",h=>{h.origin!==location.origin||h.source!==window.parent||!h.data||u==="done"||h.data.isola==="progress"&&typeof h.data.f=="number"&&c(Math.min(.99,h.data.f))}),{ready(){u!=="done"&&(u="done",clearInterval(m),t())},get state(){return u}}}var m5=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),_p=e=>Math.atan2(Math.sin(e),Math.cos(e)),Lp=1.9;function Fp({camera:e,canvas:t,FLY:n,moving:o,groundY:r,trunk:a,onChange:l,enabled:f}){let m={eye:.62,yawOff:null,pitch:.035},u=()=>{if(m.yawOff!==null)return m.yawOff;let _=Math.min(1,Math.max(0,(innerWidth/innerHeight-1)/1.4));return-2.65+.3*_*_*(3-2*_)},A=null,c=[],s="free",h=null,d=new TA,g=new ke,v=new $;function I(_){_.updateWorldMatrix(!0,!1);let L=_.geometry;L.boundingBox||L.computeBoundingBox();let P=L.boundingBox.clone(),H=L.attributes.position,G=-1/0,O=new $,V=(P.max.x-P.min.x)*.2,J=(P.min.z+P.max.z)/2;if(H&&H.array)for(let te=0;te<H.count;te++)O.fromBufferAttribute(H,te),Math.abs(O.x)<V&&O.z>J&&O.y>G&&(G=O.y);Number.isFinite(G)||(G=P.min.y+(P.max.y-P.min.y)*.4);let q=_.matrixWorld.clone(),W=new $(0,G,J+(P.max.z-J)*.15).applyMatrix4(q),U=new $().setFromMatrixColumn(q,2);U.y=0,U.normalize(),A={mat:q,inv:q.clone().invert(),bb:P,seat:W,fwd:U}}function E(_,L=0){_.updateWorldMatrix(!0,!1);let P=_.geometry;P.boundingBox||P.computeBoundingBox();let H=P.boundingBox.clone();L&&H.expandByScalar(-L),c.push({inv:_.matrixWorld.clone().invert(),bb:H})}let x=new $,b=new $,w=new ct,p=new yi,i=new $;function y(_,L,P,H,G){if(x.copy(P.origin).applyMatrix4(_),b.copy(P.direction).transformDirection(_),w.copy(L),H){let O=new $().setFromMatrixColumn(G,0).length(),V=new $().setFromMatrixColumn(G,1).length(),J=new $().setFromMatrixColumn(G,2).length();w.min.x-=H/O,w.max.x+=H/O,w.min.y-=H/V,w.max.y+=H/V,w.min.z-=H/J,w.max.z+=H/J}return p.set(x,b),p.intersectBox(w,i)?i.applyMatrix4(_.clone().invert()).distanceTo(P.origin):1/0}function B(_,L,P){if(!A||!f())return!1;let H=t.getBoundingClientRect();g.set((_-H.left)/H.width*2-1,-((L-H.top)/H.height)*2+1),e.updateMatrixWorld(),d.setFromCamera(g,e);let G=d.ray,O=A.seat.distanceTo(G.origin),V=H.height/2/Math.tan(e.fov*Math.PI/360),J=Math.max(.05,(P?14:4)*O/V),q=y(A.inv,A.bb,G,J,A.mat);if(!Number.isFinite(q))return!1;for(let W of c)if(y(W.inv,W.bb,G,0,null)<q-.3)return!1;if(a()){let W=a(),U=G.origin.x-W.x,te=G.origin.z-W.z,oe=G.direction.x,ae=G.direction.z,ee=oe*oe+ae*ae,X=2*(U*oe+te*ae),Z=U*U+te*te-.6*.6,se=X*X-4*ee*Z;if(ee>1e-9&&se>0){let Ae=(-X-Math.sqrt(se))/(2*ee);if(Ae>0&&Ae<q-.3&&G.origin.y+G.direction.y*Ae<W.top)return!1}}return!0}function C(){return{pos:A.seat.clone().add(v.set(0,m.eye,0)),yaw:_p(Math.atan2(-A.fwd.x,-A.fwd.z)+u()),pitch:m.pitch}}function S(){let _=v.set(-Math.sin(n.yaw),0,-Math.cos(n.yaw)),L=A.seat.clone().applyMatrix4(A.inv),P=_.clone().transformDirection(A.inv),H=new $;A.mat.decompose(new $,new Kt,H);let G=1/0;for(let J of["x","z"])Math.abs(P[J])>1e-6&&(G=Math.min(G,((P[J]>0?A.bb.max[J]+Lp/H[J]:A.bb.min[J]-Lp/H[J])-L[J])/P[J]));let O=L.addScaledVector(P,G).applyMatrix4(A.mat).addScaledVector(_,.35),V=a();if(V){let J=O.x-V.x,q=O.z-V.z,W=Math.hypot(J,q);if(W<V.r+.2){let U=(V.r+.2)/Math.max(W,.001);O.x=V.x+J*U,O.z=V.z+q*U}}return O.y=Math.max(1.2,r(O.x,O.z)+1.8),{pos:O,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}function M(_,L,P){h={from:{pos:e.position.clone(),yaw:n.yaw,pitch:n.pitch},to:_,t:0,T:L,next:P,lift:P==="seated"?Math.min(3,e.position.distanceTo(_.pos)*.06):0}}function k(_){if(!A||s==="in"||s==="seated")return;let L=C(),P=e.position.distanceTo(L.pos);s="in",l(!0),M(L,_?0:Math.min(4.2,1.5+P/45),"seated"),_&&R(0)}function z(){s!=="seated"&&s!=="in"||(s="out",l(!1),M(S(),1,"free"))}function R(_){if(s!=="free"){if((s==="seated"||s==="in")&&o()&&z(),n.vel.set(0,0,0),h){h.t+=_;let L=h.T>0?m5(h.t/h.T):1,P=h.from,H=h.to;e.position.lerpVectors(P.pos,H.pos,L),e.position.y+=h.lift*Math.sin(Math.PI*L),n.yaw=P.yaw+_p(H.yaw-P.yaw)*L,n.pitch=P.pitch+(H.pitch-P.pitch)*L,n.lookX=n.lookY=0,e.rotation.set(n.pitch,n.yaw,0,"YXZ"),L>=1&&(s=h.next,h=null);return}s==="seated"&&(e.position.copy(C().pos),n.pitch=Math.max(-.2,Math.min(.55,n.pitch)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let T=null,D=0,Q=0,N=!1;t.addEventListener("pointerdown",_=>{_.isPrimary&&_.button===0&&(T={id:_.pointerId,x:_.clientX,y:_.clientY,t:performance.now()})}),addEventListener("pointerup",_=>{let L=T;if(T=null,!L||_.pointerId!==L.id)return;let P=_.pointerType!=="mouse",H=P?12:6;Math.hypot(_.clientX-L.x,_.clientY-L.y)>H||performance.now()-L.t>600||s==="free"&&B(_.clientX,_.clientY,P)&&k(!1)}),t.addEventListener("pointermove",_=>{if(_.pointerType!=="mouse"||_.buttons){N&&F(!1);return}let L=_.clientX,P=_.clientY,H=()=>{D=performance.now(),F(s==="free"&&B(L,P,!1))};clearTimeout(Q),performance.now()-D>60?H():Q=setTimeout(H,60)}),t.addEventListener("pointerleave",()=>F(!1));function F(_){_!==N&&(N=_,document.body.classList.toggle("over-bench",_))}return{addBench:I,addOccluder:E,tick:R,sit:k,stand:z,holds:()=>s!=="free",release(){s!=="free"&&(s="free",h=null,l(!1))},get state(){return s},get info(){return A&&{seat:A.seat.toArray(),fwd:A.fwd.toArray(),ground:r(A.seat.x,A.seat.z)}},LOOK:m}}function Hp(e,t){let n=e.matrixWorld.clone().invert(),o=new je,r=zi(n),a=new ao,l=new ct,f=new $,m=new $,u=[],A=new WeakMap;function c(v){if(!v.isPerspectiveCamera||v.isArrayCamera||!e.visible)return 0;v.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,v.matrixWorld),f.setFromMatrixPosition(o);let I=f.z>t.z[1]?1:f.z<t.z[0]?-1:0;if(!I||f.y<.2||f.y>3.2)return 0;let E=t.z[I>0?1:0];if(Math.abs(f.z-E)>5)return 0;o.multiply(v.projectionMatrixInverse);for(let x=0;x<4;x++)if(m.set(x&1?1:-1,x&2?1:-1,-1).applyMatrix4(o),(m.z-E)*I<.1||(m.sub(f),m.z*I>=0)||(m.multiplyScalar((E-.4*I-f.z)/m.z).add(f),!(m.x>t.x[0]+.6&&m.x<t.x[1]-.6&&m.y>-.35&&m.y<3.3)))return 0;return I}function s(v){v?.visible&&(v.visible=!1,u.push(v))}function h(v,I){if(!v.visible||v.castShadow||!v.geometry.boundingBox)return;let E=A.get(v);E||(v.updateWorldMatrix(!0,!1),E=v.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,v.matrixWorld)),A.set(v,E)),(I>0?E.max.z<t.z[1]-1.5:E.min.z>t.z[0]+1.5)&&s(v)}function d(v,I,E,x,b){let w=c(v);if(w){if(s(I),b){o.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse).multiply(e.matrixWorld),a.setFromProjectionMatrix(o);let p=t.z[w>0?1:0],i=(y,B)=>{!y.visible||!y.geometry.boundingBox||(l.copy(r.local(y,B)),w>0?l.min.z=Math.max(l.min.z,p-.45):l.max.z=Math.min(l.max.z,p+.45),(l.isEmpty()||!a.intersectsBox(l))&&r.omit(y))};for(let{mesh:y,drift:B}of b)i(y,B);for(let y of E)i(y.mesh,1.05);for(let y of x)for(let B of y.meshes)i(B,1.05);return}for(let p of E)h(p.mesh,w);for(let p of x)for(let i of p.meshes)h(i,w)}}function g(){for(r.end();u.length;)u.pop().visible=!0}return{covered:c,begin:d,end:g}}var p5="6.0.21",g5="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function Np(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var Up=typeof window>"u";function v5(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),r=n?parseInt(n[1],10):void 0,a=o?parseInt(o[1],10):void 0;return r!==void 0&&a!==void 0?r>=7&&a>r?a:r:r??a}var rr=(()=>{if(Up)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),r=t==="iPad"||t==="MacIntel"&&n>0,a=/android/i.test(e),l=v5(e,o||r);return{isIpad:r,isMobile:a||o||r,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:l}})(),Pp=34962;function x5(e,t,n){if(!n)return[t];let o="801621810",r="8016218135",a="80162181161",l=rr?.isIpad?[["a7",a,12],["a8",r,15],["a8x",r,15],["a9",r,15],["a9x",r,15],["a10",r,15],["a10x",r,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",a,12],["a8",r,12],["a9",r,15],["a10",r,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(rr?.iOSVersion!==void 0&&rr.iOSVersion>=14)){let f=b5(e);if(f==="80162181255")l=l.filter(([,,m])=>m>=14);else{let m=l.filter(([,u])=>u===f);m.length&&(l=m)}}return l=E5(l,rr?.iOSVersion,!!rr?.isIpad),l.map(([f])=>`apple ${f} gpu`)}var y5=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function w5(e,t){let n=y5.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function E5(e,t,n){if(!t)return e;let o=w5(t,n);return o?e.filter(([r])=>{if(r.startsWith("m"))return!0;let a=/^a(\d+)/.exec(r);return a?parseInt(a[1],10)>=o:!0}):e}function b5(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let r=e.createBuffer();e.bindBuffer(Pp,r),e.bufferData(Pp,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let a=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(a,3,5126,!1,0,0),e.enableVertexAttribArray(a),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let l=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,l),e.deleteProgram(o),e.deleteBuffer(r),l.join("")}function B5(e,t,n){return t==="apple gpu"?x5(e,t,n):[t]}function ai(e){"@babel/helpers - typeof";return ai=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},ai(e)}function I5(e,t){if(ai(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(ai(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function C5(e){var t=I5(e,"string");return ai(t)=="symbol"?t:t+""}function S5(e,t,n){return(t=C5(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var Gp=class extends Error{constructor(...e){super(...e),S5(this,"name","OutdatedBenchmarksError")}};function M5(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var Af=[],Wp=[];function Q5(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,r=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(r-1);)o--,r--;let a=0;for(;a<o&&e.charCodeAt(a)===t.charCodeAt(a);)a++;if(o-=a,r-=a,o===0)return r;let l,f=0,m,u,A=0,c=0;for(;A<o;)Wp[A]=e.charCodeAt(a+A),Af[A]=++A;for(;c<r;)for(l=t.charCodeAt(a+c),m=c++,f=c,A=0;A<o;A++)u=l===Wp[A]?m:m+1,m=Af[A],f=Af[A]=m>f?u>f?f+1:u:u>m?m+1:u;return f}function R5(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function k5(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function T5(e){return e!=null}var qp=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:r=!1,benchmarksURL:a=`https://unpkg.com/@pmndrs/detect-gpu@${p5}/dist/benchmarks`}={})=>{let l={},f=!1;if(Up)return{tier:0,type:"SSR"};let{isIpad:m=!!rr?.isIpad,isMobile:u=!!rr?.isMobile,screenSize:A=window.screen,loadBenchmarks:c=async p=>{let[i,...y]=await fetch(`${a}/${p}`).then(B=>B.json());if(parseInt(i.split(".")[0],10)<4)throw new Gp("Detect GPU benchmark data is out of date. Please update to version 4x");return y}}=n,{renderer:s}=n,h=p=>{let i=u?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let y of i)if(p.includes(y))return y};async function d(p){let i=h(p);if(!i)return;let y=`${u?"m":"d"}-${i}${m?"-ipad":""}.json`,B=l[y]=l[y]??c(y),C;try{C=await B}catch(P){if(P instanceof Gp)throw P;f=!0;return}let S=M5(p),M=C.filter(([,P])=>P===S);M.length||(M=C.filter(([P])=>P.includes(p)));let k=M.length;if(k===0)return;let z=R5(p),[R,,,,T]=k>1?M.map(P=>[P,Q5(z,P[2])]).sort(([,P],[,H])=>P-H)[0][0]:M[0],D=Number.MAX_VALUE,Q,{devicePixelRatio:N}=window,F=A.width*N*A.height*N;for(let P of T){let[H,G]=P,O=H*G,V=Math.abs(F-O);V<D&&(D=V,Q=P)}if(!Q)return;let[,,_,L]=Q;return[D,_,R,L]}let g=(p,i,y,B,C)=>({device:C,fps:B,gpu:y,isMobile:u,tier:p,type:i}),v,I="";if(s)s=Np(s),v=[s];else{let p=o||k5(rr?.isSafari12,r);if(!p)return g(0,"WEBGL_UNSUPPORTED");let i=rr?.isFirefox?null:p.getExtension("WEBGL_debug_renderer_info");if(s=i?p.getParameter(i.UNMASKED_RENDERER_WEBGL):p.getParameter(p.RENDERER),!s)return g(1,"FALLBACK");I=s,s=Np(s),v=B5(p,s,u)}if(!u&&s==="apple gpu")return g(Op(60,t),"BENCHMARK","apple m-series",60);let E=(await Promise.all(v.map(d))).filter(T5).sort(([p=Number.MAX_VALUE,i],[y=Number.MAX_VALUE,B])=>p===y?i-B:p-y);if(!E.length){let p=s.replace(/,/g,""),i=g5.find(y=>p.includes(y));return i?g(0,"BLOCKLISTED",i):f?g(1,"BENCHMARK_FETCH_FAILED",`${s} (${I})`):g(1,"FALLBACK",`${s} (${I})`)}let[,x,b,w]=E[0];return x===-1?g(0,"BLOCKLISTED",b,x,w):g(Op(x,u?e:t),"BENCHMARK",b,x,w)};function Op(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var uf=5e4,Vp=e=>e.isInterleavedBufferAttribute?e.data:e,df=e=>{let t=e.getWorldScale(new $);return Math.max(t.x,t.y,t.z)||1};function Kp(e,t){let n=new Set;for(let r of t){for(let a of Object.values(r.geometry.attributes))n.add(Vp(a));r.geometry.index&&n.add(r.geometry.index)}let o=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(a=>n.has(Vp(a)))&&o.push(r)}),o}function Yp(e,t,{workerUrl:n,ratio:o=.2,error:r=.03,far:a=null,farOnly:l=[],keep:f=new Set}){return new Promise((m,u)=>{let A;try{A=new Worker(n,{type:"module"})}catch(v){u(v);return}let c=[],s=performance.now(),h=0,d=(v,I,E,x)=>{let b=v.geometry,w=b.index,p=b.attributes.position;if(!w||!w.array||!p||b.groups.length)return;let i=p.count,y=new Float32Array(i*3);for(let C=0;C<i;C++)y[C*3]=p.getX(C),y[C*3+1]=p.getY(C),y[C*3+2]=p.getZ(C);let B=new Uint32Array(w.array);c.push({id:h,o:v,level:I,before:B.length/3,n:i}),A.postMessage({id:h++,index:B,positions:y,target:Math.max(3,Math.floor(B.length*E/3)*3),error:x/df(v),lock:I==="near"},[B.buffer,y.buffer])};for(let v of e)d(v,"near",v.userData.lightenRatio||o,v.userData.lightenError||r),a&&d(v,"far",a.ratio,a.error);if(a)for(let v of l)d(v,"far",a.ratio,a.error);if(!c.length){A.terminate(),m([]);return}let g=new Map;A.onerror=v=>{A.terminate(),u(v.error||new Error(v.message))},A.onmessage=({data:{id:v,index:I}})=>{if(g.set(v,I),g.size<c.length)return;A.terminate();for(let b of t)b.geometry.dispose();let E=new Map;for(let b of c){let w=g.get(b.id),p=new we(b.n<=65536?new Uint16Array(w):w,1),i=b.o.userData.lod||(b.o.userData.lod={near:b.o.geometry.index,far:null,on:"near"});b.level==="near"?(b.o.geometry.setIndex(p),i.near=p):i.far=p;let y=E.get(b.o)||E.set(b.o,[b.o.name,b.before,b.before,b.before]).get(b.o);y[b.level==="near"?2:3]=w.length/3}for(let b of t)f.has(b.geometry)||ya(b,new Set);let x=[...E.values()];x.forEach(b=>b.push(Math.round(performance.now()-s))),m(x)}})}function jp(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,r=new Float32Array(o*3);for(let a=0;a<o;a++)r[a*3]=n.getX(a),r[a*3+1]=n.getY(a),r[a*3+2]=n.getZ(a);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n:o,scale:df(t)}})}function Jp(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:r=null}){return new Promise((a,l)=>{let f;try{f=new Worker(t,{type:"module"})}catch(s){l(s);return}let m=performance.now(),u=new Map,A=[];for(let s of e)if(s.before=s.index.length/3,A.push({j:s,ratio:n,error:o}),r)for(let h of r.errors)A.push({j:s,ratio:0,error:h,fine:!0});let c=A.length;if(!c){f.terminate(),a([]);return}f.onerror=s=>{f.terminate(),l(s.error||new Error(s.message))},f.onmessage=({data:{id:s,index:h}})=>{let{j:d,error:g,fine:v}=A[s],I=new we(d.n<=65536?new Uint16Array(h):h,1),E=u.get(d)||u.set(d,[d.o.name,d.before,0]).get(d),x=d.o.userData.lod||(d.o.userData.lod={near:d.o.geometry.index,far:null,on:"near"});if(v?((E.fine||={})[g]=h.length/3,h.length<x.near.count/2&&((x.fine||=[]).push({error:g,index:I}),x.fine.sort((b,w)=>b.error-w.error))):(x.far=I,E[2]=h.length/3),--c===0){if(f.terminate(),r)for(let{o:w}of e){let{near:p,fine:i}=w.userData.lod;i&&z5(w,r.moving.includes(w)?i.at(-1).index:p)}let b=[...u.values()];b.forEach(w=>w.push(Math.round(performance.now()-m))),a(b)}},A.forEach(({j:s,ratio:h,error:d},g)=>{let v=A[g+1]?.j!==s,I=v?s.index:s.index.slice(),E=v?s.positions:s.positions.slice();f.postMessage({id:g,index:I,positions:E,target:Math.max(3,Math.floor(s.before*h)*3),error:d/s.scale,lock:!1},[I.buffer,E.buffer]),v&&(s.index=s.positions=null)})})}var D5=e=>{let t=e.getWorldScale(new $),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function hf(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,r=a=>{let l=new Float32Array(o*a.itemSize);for(let f=0,m=0;f<o;f++)for(let u=0;u<a.itemSize;u++)l[m++]=a.getComponent(f,u);return l};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:r(n.attributes.position),scale:df(t),stretch:D5(t),attributes:Object.keys(n.attributes).filter(a=>a!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(a)).map(a=>({name:a,size:n.attributes[a].itemSize,array:r(n.attributes[a])}))}})}function mf(e,t=3e3,n=()=>!1){let o=new Map,r=[];return e.traverse(a=>{a.isMesh&&o.set(a.geometry,(o.get(a.geometry)||0)+1)}),e.traverse(a=>{let l=a.geometry;!a.isMesh||!a.frustumCulled||/grass/.test(a.name)||a.isSkinnedMesh||a.isInstancedMesh||a.isBatchedMesh||l.isInstancedBufferGeometry||Array.isArray(a.material)||!l.index||(a.userData.lod?.near||l.index).count<t*3||l.groups.length||l.morphAttributes.position||l.drawRange.start||l.drawRange.count!==1/0||a.onBeforeRender!==ma.prototype.onBeforeRender||o.get(l)>1||l.userData.dynamic||a.userData.dynamic||a.userData.lod?.fine||Object.values(l.attributes).some(f=>f.isInstancedBufferAttribute||f.usage===da)||n(a)||r.push(a)}),r}function Xp(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((r,a)=>{if(!e.length){r([]);return}let l;try{l=new Worker(t,{type:"module"})}catch(c){a(c);return}let f=[],m=performance.now(),u=0,A=()=>{let{o:c,index:s,positions:h,attributes:d,scale:g,stretch:v}=e[u];l.postMessage({mesh:{index:s,positions:h,attributes:d,scale:g,stretch:v,errors:n,keep:c.userData.keepThin??.5}})};l.onerror=c=>{l.terminate(),a(c.error||new Error(c.message))},l.onmessage=({data:c})=>{let s=e[u],h=s.o.userData.lod||={near:s.o.geometry.index,far:null,on:"near"},d=h.near.count,g=[s.o.name,s.index.length/3,d/3];c.forEach((v,I)=>{v.length>d/1.5||(d=v.length,g.push(d/3),(h.fine||=[]).push({error:n[I],index:new we(s.n<=65536?new Uint16Array(v):v,1)}))}),f.push(g),o(s),s.index=s.positions=s.attributes=null,++u<e.length?A():(l.terminate(),f.ms=Math.round(performance.now()-m),r(f))},A()})}function z5(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function ea({at:e=80,back:t=65}){let n=[],o=new $,r=new $;function a(s){s.geometry.boundingSphere||s.geometry.computeBoundingSphere(),n.push(s)}let l=!1;function f(s){l=!1;for(let h of n){let d=h.userData.lod;if(!d||!d.far)continue;o.copy(h.geometry.boundingSphere.center).applyMatrix4(h.matrixWorld),h.getWorldScale(r);let g=o.distanceTo(s.position)-h.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);d.on==="near"&&g>e?(h.geometry.setIndex(d.far),d.on="far",l=!0):d.on==="far"&&g<t&&(h.geometry.setIndex(d.near),d.on="near",l=!0)}}function m(s){return f(s),l}function u(){for(let s of n){let h=s.userData.lod;h&&h.far&&h.on==="near"&&s.geometry.setIndex(h.far)}}function A(){for(let s of n){let h=s.userData.lod;if(h&&h.far&&h.on==="near"){let d=h.drawn||h.near;s.geometry.index!==d&&s.geometry.setIndex(d)}}}function c(s,h,d=1/3){for(let g of n){let v=g.userData.lod;if(!v.fine)continue;o.copy(g.geometry.boundingSphere.center).applyMatrix4(g.matrixWorld),g.getWorldScale(r);let I=o.distanceTo(s.position)-g.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),E=v.on==="far"?v.far:v.near;for(let{error:x,index:b}of v.fine)b.count<E.count&&I>(v.drawn===b?.9:1)*x*h/d&&(E=b);v.drawn=E,g.geometry.index!==E&&g.geometry.setIndex(E)}}return{add:a,update:m,meshes:n,mirror:u,main:A,eye:c}}var fr=typeof WebAssembly=="object"&&I0.supported,An=fr?I0:Do;fr||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var jo="v764",kf="v399",f2,_5=new Promise(e=>{f2=e}),ht=new URLSearchParams(location.search).has("dev");ht&&document.body.classList.add("dev");var A2=Promise.resolve(nh).then(_1),Xe=new URLSearchParams(location.search),Rr=matchMedia("(hover: none) and (pointer: coarse)").matches,dt={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=dt;dt.slim=WA;var Ne=(()=>{try{return new xA({powerPreference:Rr?"high-performance":"default",antialias:Xe.has("aa"),preserveDrawingBuffer:Xe.has("capture")})}catch(e){throw tr("This browser could not start WebGL 2 for the island."),e}})();Ne.debug.checkShaderErrors=ht;var{WORLD_URL:u2,GLB_URL:d2,GLB_ABS:yf,GLB_BYTES:e2,MEADOW_URL:L5,MEADOW_ABS:h2,MEADOW_SOURCE:Tf,MEADOW_REST_URL:F5,MEADOW_REST_ABS:m2}=s1(Xe,ht,Rr&&fr);window.WORLD_URL=u2;Rr&&af(Ne,4);_A(Ne,{size:Rr?512:1024});var d0=zp({onReport:ah,onEnd:()=>{un.readyAt||(un.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),Ec?1800:300)}}),H5=performance.now(),p2=(async()=>{let e=Ec?await sh(yf,jo,e2):null;return Li({url:d2,abs:yf,blob:e,size:e2,cache:!u2&&!ht&&!e?"background":!1},(t,n)=>Xt({type:"progress",loaded:t,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),tr("The island could not load."),null));am(Ne);Ne.shadowMap.enabled=!0;Ne.shadowMap.type=Vf;var cr=!Rr&&!Xe.get("tier")&&!Xe.has("capture")?await qp({glContext:Ne.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,Df=!!(cr&&cr.type==="BENCHMARK"&&cr.tier<=1),N5=Df||!fr;fr||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");cr&&console.info(`gpu: ${cr.gpu||"?"} rank ${cr.tier} (${cr.type})${cr.fps?" (~"+cr.fps+" fps in the table)":""}${Df?" - the light tier":""}`);var g2=!1,hn=cp({renderer:Ne,q:Xe,touchFirst:Rr,dev:ht,knobs:dt,mirrorTarget:()=>zn&&zn.getRenderTarget(),onDprChange:()=>{g2&&Po.resize()},light:N5,hooks:{samples:e=>{let t=Po.samples;return Po.setSamples(e),t},kuwHalf:e=>{let t=Po.kuwaharaHalf;return Po.setKuwaharaHalf(e),t},bladeNear:e=>{let t=A0.value;return A0.value=e,M0({near:e,far:Pf.value,from:hi.value.x,to:hi.value.y,feet:Gf.value}),t}}}),Fe=hn.memory,un=hn.TIER;Fe&&af(Ne,4);window.TIER=un;window.applyDpr=hn.applyDpr;Object.assign(Ne.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});Ne.setDrawingBufferSize(innerWidth,innerHeight,hn.fitDpr(hn.dpr));addEventListener("resize",hn.requestResize);Ne.toneMapping=Zf;Ne.outputColorSpace=fo;document.getElementById("app").appendChild(Ne.domElement);var Oe=new pa;Xe.has("noorder")||Vh(Ve,Ne,Oe);var wf=null,Eo=Wh(),v2=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:fi?.from(e.position)?fi:null},P5=Th(Oe,Zo,dt,v2,()=>Bf,Eo,e=>dt.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>wf?.from(e.position)?wf:null);Oe.background=new lt("#8b95ab");Oe.fog=new yA("#98a0b2",900,3400);var x2={value:null},h0={value:new $(.84,.242,.485).normalize()},zf={value:1},sa=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+jo)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);let t=await e.arrayBuffer(),o=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o)).replace(/\0+$/,"")),a=(m,u)=>{let A=new Int16Array(t,u,m.count),c=new Float32Array(m.count);for(let s=0;s<m.count;s++)c[s]=A[s]/r.scale;return{N:m.N,x0:m.x0,z0:m.z0,cw:m.cw,ch:m.ch,h:c}},l=4+o,f=l+r.island.count*2;return{island:a(r.island,l),ground:a(r.ground,f),profile:r.profile}}).catch(e=>{throw tr("The island could not load."),e});wf=jh(sa.island);var fs={...sa.profile,originalGround:sa.ground},ho=dd?gd(sa.island,.02,{trunk:On}):null,y2=fs.offsets[me.nodes.house],Ue={state:"idle",pending:!1,door:null,load:()=>{}},Zt={value:1};for(let e of Object.values(wc.views))for(let t of["eye","target"])e[t][1]+=y2;var aa=[],m0={value:new vs().load("./interior-warm.webp?v="+kf)};Fe&&(m0.value.userData.halved=!0);aa.push(m0.value);m0.value.colorSpace=fo;var p0=Xe.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,G5=!Fe&&(!p0||ht||Xe.has("capture")),lr=P1({scene:Oe,build:kf,phone:Fe&&!(ht&&Xe.get("phonesky")==="0"),visibleSun:h0,visibleSunOn:zf,billow:G5,still:p0,halve:e=>{Fe?_i(e,1024):ht&&Xe.get("sky")==="half"&&_i(e,1024)}});aa.push(lr.panoTex);lr.billowTex&&aa.push(lr.billowTex);x2.value=lr.panoTex;window.SKY=lr;var w2=Mp({canvas:Ne.domElement}),{camera:ze,controls:_f,heroFov:E2,HORIZON:W5,applyHorizon:b2,LOOKAT:Lf,setCamMode:B2,restoreHero:Ff,restoreDefault:I2}=w2,Hf=e=>(...t)=>(ia.release(),e(...t));window.LOOKAT=Hf(Lf);window.restoreHero=Hf(Ff);window.restoreDefault=Hf(I2);var{COLLIDE:Dn,groundY:eo,registerBox:t2,registerLine:O5,buildGroundGrid:U5,collideCamera:C2}=sp({camera:ze,grid:sa.island}),l0=vm({groundY:eo});window.COLLIDE=Dn;window.groundY=eo;var dn=ip({camera:ze,controls:_f,groundY:eo,locked:()=>Ue.pending,canvas:Ne.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),turnEl:document.getElementById("turn"),collideCamera:e=>{ia.holds()||C2(e)},fov0:E2(innerWidth/innerHeight),touchFirst:Rr,onHeroKey:()=>{ia.release(),Ff()}});w2.bindFly(dn);var{FLY:mn,MOVE:Ef,fly:S2,walk:M2}=dn;await new Promise(e=>setTimeout(e,0));var as=cu({scene:Oe,camera:ze,groundY:eo,still:p0,lightTier:Fe,wind:()=>co.gust.value});window.LIFE=as;await new Promise(e=>setTimeout(e,0));var f0=Au({scene:Oe,camera:ze,groundY:eo,obstacles:Dn,still:p0,visitsAllowed:()=>!window.HOUSE_WALK?.walking&&!to?.busy&&d0.state==="done"});window.SONGBIRD=f0;window.MOVE=Ef;var ia=Fp({camera:ze,canvas:Ne.domElement,FLY:mn,groundY:eo,trunk:()=>Dn.trunk,moving:()=>dn.KEYS.w||dn.KEYS.a||dn.KEYS.s||dn.KEYS.d||!!(Ef.f||Ef.r),enabled:()=>d0.state==="done"&&mn.on&&!Ue.pending,onChange:e=>document.body.classList.toggle("seated",e)});ht&&(window.OPENING=d0,window.SEAT=ia);var rs=[],li=[],Mo=[],bf,Bf=[],fi=null,Xc=null,Mr=ea({at:38,back:32}),r0=ea({at:54,back:51}),If=ea(Fe?{at:45,back:40}:{at:90,back:80}),kn=Fe&&fr&&!Xe.has("fulldetail")?[]:null,si=Fe&&fr&&!Xe.has("fulldetail"),na=!Fe&&fr&&!(ht&&Xe.get("mirrorlod")==="0")?[]:null,q5=[.003,.01],Cf=na?ea({at:1/0,back:-1/0}):null,Nf=Fe&&!Xe.has("fullmeadow"),ln=[],zn=null,Ai=null,Q2=Zi(2.45,fs),{WIND:co,Wind:di,Grass:io,Cloth:vt}=Dp({islandTop:Q2,clothWorkerUrl:new URL("./cloth-worker.js?v="+jo,import.meta.url).href,syncCloth:Xe.has("syncCloth"),field:Fe?[96,48]:[160,80]}),{Tree:oo,TREE_VOLUME:$c,LEAF_CUTOUT:o2,BARK_DECL:V5,BARK_GIRTH:K5,bleedLeafAtlas:Y5}=yp({wind:()=>di,collide:Dn}),j5=fetch("./crown.bin?v="+jo).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),J5=fetch("./tree-foot.bin?v="+jo).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),X5={value:new lt(.269,.1863,.1262)},n2=null,ar=null,As=tm(Fe?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),Pf={value:Fe?.06:.25},hi={value:new ke(Fe?6:5,Fe?60:38)},A0={value:Fe?.24:1},R2={value:Fe?2.04:1e3},Gf={value:Fe?.3:0};M0({near:A0.value,far:Pf.value,from:hi.value.x,to:hi.value.y,feet:Gf.value});var a0=Fe?om({near:.6,far:.3,from:40,to:90}):null,sr=Fe?ea({at:80,back:65}):null,s0=Fe?ea({at:1/0,back:-1/0}):null,ii=null;window.CROWN=ar;var Qr={level:{value:.02}};yh(A2,Qr.level);var Zc=new ct,Lt=h0,wt={map:{value:null},matrix:{value:new je},size:{value:new ke(2048,2048)},on:{value:0},lite:{value:Fe&&!Xe.has("fulldetail")&&!(ht&&Xe.get("shlite")==="0")?1:0}},k2={value:0},u0={value:1},Wf={value:Fe?.35:.25},mi={c:{value:new $},h:{value:new $(1,1,1)}},Of=gm(Ne,mi,{pairs:Fe?7:10,reach:Fe?4.2:5.4,points:Fe,sync:Xe.has("capture")});Xe.get("sward")==="0"&&(zt.on=!1);var ss=null;ht&&(window.SWARD_AT=Of);var fn={c:{value:new Et(0,0,1,0)},half:{value:new ke(0,0)},hc:{value:new Et(0,0,1,0)},hh:{value:new ke(0,0)}};function $5(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],r=e.x+1.75,a=e.z+4.387,l=r*n[0]+a*n[1],f=r*o[0]+a*o[1],m=t.max.y-t.min.y,u=Math.min(1,Math.max(0,(e.y-t.min.y)/m)),A=(x,b,w)=>{let p=Math.min(1,Math.max(0,(w-x)/(b-x)));return p*p*(3-2*p)},c=l/6.87,s=f/4.63,h=x=>Math.min(1.2,Math.max(-1.2,x)),d=-.16*(1-c*c)*A(.45,1,u)+.045*Math.sin(c*5.1+1.3)*A(.4,.62,u),g=.055*u*(.6+.4*Math.sin(c*2.3+.7))*h(s),v=.04*u*(.6+.4*Math.sin(s*2.9+2.1))*h(c),I=o[0]*g+n[0]*v+.018*Math.sin(e.y*1.7+l*.9)*u,E=o[1]*g+n[1]*v+.018*Math.sin(e.y*1.3+f*1.1)*u;return new $(I,d,E)}var Z5={value:Br.points.slice(0,-1).map((e,t)=>new Et(...e,...Br.points[t+1]))},ey=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${Hs}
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
  const float ISLAND_TOP = ${Q2.toFixed(2)};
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
`,r2=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,ty=`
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
  #endif`,oy=`
  { float near_=1.-smoothstep(24.,58.,length(cameraPosition.xz-vEntryRest)); vDeep=vec3(1.);
  if(near_>0.){ vec2 q=vEntryRest; float hill=.5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vec3(1.),mix(vec3(.38,.51,.58),mix(vec3(.92,.96,.97),vec3(1.10,1.11,1.03),hill),open_),near_); } }`,ny="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function ta(e,t,n=!1,o=[1,1,1],r=!1,a=!1,l=!1,f=null){let[m,u,A]=o.map(c=>c.toFixed(4));e.onBeforeCompile=c=>{(t==="blade"||t==="tree")&&(c.uniforms.uGardenBrush=po()),c.uniforms.uWt=co.t,t==="blade"&&(c.uniforms.uWindMean=co.spd,c.uniforms.uGustDir=co.gust,c.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+c.vertexShader),t==="tree"&&f&&Object.assign(c.uniforms,f),c.uniforms.uMirror=k2,c.uniforms.uLod=u0,c.uniforms.uLodFar=Pf,c.uniforms.uLodNear=A0,c.uniforms.uLodFeet=Gf,c.uniforms.uLodRamp=hi,c.uniforms.uWidenMax=R2,c.uniforms.uMirrorKeep=Wf,c.uniforms.uMirrorScale=OA,c.uniforms.uStepC=fn.c,c.uniforms.uStepHalf=fn.half,c.uniforms.uHouseC=fn.hc,c.uniforms.uHouseHalf=fn.hh,ho&&(t==="blade"||t==="petal")&&(Object.assign(c.uniforms,ho.uniforms),c.vertexShader=Er+Yn+c.vertexShader,c.fragmentShader=Er+Yn+c.fragmentShader),t==="tree"&&(c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(c.vertexShader=Gu+c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(c.vertexShader=uu+c.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*branchRotation(_bmeta,.55)*branchRotation(_smeta,.85)*objectNormal;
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
`+c.vertexShader),t==="blade"&&a&&l?(c.vertexShader=`#define HAS_ROOT
#define ROOT_REL
#ifndef SWARD
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#endif
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+c.vertexShader,c.uniforms.uRootC=mi.c,c.uniforms.uRootH=mi.h,c.vertexShader=c.vertexShader.replace("attribute float _height;",`#ifndef SWARD
attribute vec4 _height4;
#endif
#define _height (_height4.x)`).replace("#include <color_vertex>",`#ifdef SWARD
 swardPoint();
 vColor = swTint;
#else
#include <color_vertex>
#endif`),c.vertexShader=`#define SWARD_SCALE vec3(${m}, ${u}, ${A})
`+mm+c.vertexShader,c.uniforms.uSward=zt.uniform):t==="blade"&&a&&(c.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+c.vertexShader),c.uniforms.uGrassLean=io.uLean,c.uniforms.uGrassFlut=io.uFlut,c.uniforms.uGrassTex=io.uTex,c.uniforms.uGrassMin=io.uMin,c.uniforms.uGrassSize=io.uSize,c.uniforms.uTrunk=oo.uTrunk,c.uniforms.uBranch=oo.uBranch,c.uniforms.uTreeBase=oo.uBase,c.uniforms.uTreeH=oo.uHeight,c.uniforms.uFlutter=oo.uFlutter,c.uniforms.uTreeC=oo.uCentre,c.uniforms.uTreeW=oo.uWidth,c.uniforms.uLeafScale=As.uniforms.uLeafScale,c.uniforms.uShMatrix=wt.matrix,c.uniforms.uShMap=wt.map,c.uniforms.uShSize=wt.size,c.uniforms.uShOn=wt.on,c.uniforms.uShLite=wt.lite,(t==="blade"||t==="petal")&&(Object.assign(c.uniforms,l0.uniforms),c.vertexShader=`#define HAS_PART
`+_c()+c.vertexShader),t==="blade"&&(c.uniforms.uBladeSun=Lt,c.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+r2+Ns+c.vertexShader,c.fragmentShader=r2+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+c.fragmentShader),t!=="tree"&&(c.uniforms.uRearEntry=Z5,c.uniforms.uRearEntryBounds={value:new Et(Math.min(...Br.points.map(s=>s[0]))-.6,Math.min(...Br.points.map(s=>s[1]))-.6,Math.max(...Br.points.map(s=>s[0]))+.6,Math.max(...Br.points.map(s=>s[1]))+.6)},c.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="petal"&&ho?`
        #ifdef LOOK_GROUND
        vec2 rootDelta=vEntryRest-uTreeFoot;
        if(dot(rootDelta,rootDelta)<2.62) discard;
        if(groundMask(vEntryRest).r>.004 && footTraffic(vEntryRest).g>.128) discard;
        #endif
        #ifdef LOOK_LAWN


        if(fract(sin(dot(floor(vEntryRest*8.),vec2(12.99,78.23)))*43758.55) < .64*smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest))) discard;
        #endif
        `:""}
        ${t==="petal"?`${f1}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),c.fragmentShader=xo+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${ty}
         diffuseColor.rgb*=vDeep;
         ${ny}
         `:""} {
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); }`)),c.vertexShader=ey+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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
                 ${t==="blade"?oy:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${S0[0].toFixed(1)}, ${S0[1].toFixed(1)}, lodDist)), uLod);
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
                 ${pm}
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
      }`)},(t==="blade"||t==="petal"&&a)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}function ry(e,t,n){let o=e.geometry,r=o.attributes._height,a=o.attributes.position;if(r&&!o.userData.bladeRestBaked){let f=e.matrixWorld.elements,m=a.count,u=[];for(let g=0;g<8;g++){let v=t[g],I=t[g+1];u.push(v&&I?[v[0],v[1],I[0],I[1]]:[0,0,0,0])}let A=(g,v,I)=>{let E=Math.min(Math.max((I-g)/(v-g),0),1);return E*E*(3-2*E)},c=1/n.y,s=performance.now(),h=a.array,d=r.array;for(let g=0;g<m;g++){let v=h[g*3],I=h[g*3+1],E=h[g*3+2],x=f[0]*v+f[4]*I+f[8]*E+f[12],b=f[2]*v+f[6]*I+f[10]*E+f[14],w=Math.min(Math.max(d[g],0),1),p=1e3;for(let[T,D,Q,N]of u){let F=Q-T,_=N-D,L=Math.min(Math.max(((x-T)*F+(b-D)*_)/Math.max(F*F+_*_,1e-5),0),1),P=x-(T+L*F),H=b-(D+L*_);p=Math.min(p,Math.hypot(P,H))}let i=1-A(.3,1.05,p),y=w*.72*.78*i;w*=1-.78*i;let B=x+1.75014,C=b+4.38657,S=B*.6436-C*.7654,M=-B*.7654-C*.6436,k=Math.max(Math.abs(S)-6.45,0),z=Math.max(Math.abs(M)-4.26,0),R=1-A(.25,2.4,Math.hypot(k,z));y+=w*.72*.43*R,w*=1-.43*R,h[g*3+1]=I-y*c,d[g]=w}a.needsUpdate=!0,r.needsUpdate=!0,o.userData.bladeRestBaked=!0,console.info(`blades: rest-pose corridor + foundation baked into ${m} verts in ${(performance.now()-s).toFixed(0)} ms`)}for(let f of["normal","uv","_flower_flex"])o.attributes[f]&&o.deleteAttribute(f);let l=o.attributes.color;if(l&&l.array instanceof Float32Array){let f=new Uint8Array(l.count*l.itemSize);for(let m=0;m<f.length;m++)f[m]=Math.round(Math.min(Math.max(l.array[m],0),1)*255);o.setAttribute("color",new we(f,l.itemSize,!0))}}function ay(e){let t=e.geometry.userData.bladeChunks,n=e.geometry.index;if(!t||t.length<2||!n)return[e];let o=e.geometry,r=o.attributes.position,a=n.array,l=new $,f=t.map(u=>{let A=new et;for(let[s,h]of Object.entries(o.attributes))A.setAttribute(s,h);A.setIndex(new we(a.subarray(u.start,u.start+u.count),1));let c=new ct;if(o.userData.meadowRepack&&u.min&&u.max)c.min.set(...u.min).divide(e.scale),c.max.set(...u.max).divide(e.scale);else for(let s=u.start;s<u.start+u.count;s++)c.expandByPoint(l.fromBufferAttribute(r,a[s]));return A.boundingBox=c,A.boundingSphere=c.getBoundingSphere(new Yt),A.userData=o.userData,A});e.geometry=f[0],o.setIndex(null);for(let u of Object.keys(o.attributes))o.deleteAttribute(u);let m=[e];for(let u=1;u<f.length;u++){let A=new Ce(f[u],e.material);A.name=e.name+"_c"+u,A.userData=e.userData,A.castShadow=e.castShadow,A.receiveShadow=e.receiveShadow,e.parent.add(A),A.position.copy(e.position),A.quaternion.copy(e.quaternion),A.scale.copy(e.scale),rs.push(A),m.push(A)}return console.info(`blades: split into ${f.length} frustum-culled chunks`),m}var pi=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));An.useWorkers?.(pi);var Sf=1,sy=()=>{Sf++===0&&An.useWorkers?.(pi);let e=!0;return()=>{e&&--Sf===0&&An.useWorkers?.(0),e=!1}},T2=new MessageChannel,D2=[];T2.port1.onmessage=()=>D2.shift()();var ir=()=>new Promise(e=>{D2.push(e),T2.port2.postMessage(0)}),Mf=0,Tn=async e=>{performance.now()-Mf<4||(e&&Xt(e),await ir(),Mf=performance.now())},Je={t0:H5};if(ht){let e=(t,n,o)=>{let r=t[n];r&&(t[n]=function(...a){let l=performance.now();Je[o+"First"]||(Je[o+"First"]=l),Je[o+"N"]=(Je[o+"N"]||0)+1;let f=r.apply(this,a);return f&&f.then?f.then(m=>(Je[o+"Last"]=performance.now(),m)):f})};e(An,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var is=new Ri().setMeshoptDecoder(An),ui=/island_world_phone/.test(d2)?new Zr().setWorkerLimit(pi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Ne):null;ui&&(is.setKTX2Loader(ui),ui.init());var Ht=Xe.get("fish")!=="0"?Pu({scene:Oe,time:co.t,light:e=>rn(e,Lt,wt,Zt)}):null;Ht&&Mo.push(Ht.group);var Qf=[],pf=[],to=null,i0=await p2;p2=null;Xt({type:"stage",stage:"decoding"});Je.fetched=performance.now();var iy=ht&&Xe.has("meadowrest")&&!Tf&&!Nf,z2=()=>Promise.all([Li({url:L5,abs:h2,cache:"background"},()=>{}),iy?Li({url:F5,abs:m2,cache:"background"},()=>{}):null]);async function a2([e,t],n){Je.meadowFetched=performance.now();let o={rest:t,twins:t?0:Nf?Yl:65536,workerUrl:new URL("./meadow-worker.js?v="+jo,import.meta.url).href,workers:n},r=Tf?is:new Ri().register(a=>o.plugin=new Oc(a,o));try{let a=await r.parseAsync(e,"./");return o.plugin&&(Je.meadowDecode=Math.round(o.plugin.ms)),Je.meadowParsed=performance.now(),a}finally{o.rest=null}}var e0,cs=i0&&z2();cs&&cs.catch(()=>{});i0&&is.parse(i0,"./",async e=>{i0=null,Je.parsed=performance.now(),!Tf&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Xe.has("interior")&&!navigator.connection?.saveData&&(e0=cs.then(i=>a2(i,1)),e0.catch(()=>{}),cs=null),await _5,Xt({type:"stage",stage:"building",frac:0}),await ir();let t=e.scene;e=null,du(t,Ve,fs);let n=t.getObjectByName(me.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,r={},a=new Map;{let i=[];t.traverse(y=>{y.isMesh&&y.userData.lodOf!==void 0&&i.push(y)});for(let y of i){let B=a.get(y.userData.lodOf)||{};B[y.userData.lodLevel]=y.geometry.index,a.set(y.userData.lodOf,B),y.removeFromParent()}i.length&&console.info(`phone levels: ${a.size} meshes baked in the file - no simplifier`)}let l=i=>{let y=i;for(;y.parent;)y=y.parent;return y},f=async i=>{if(!i.isMesh)return;let y=i.geometry.userData&&i.geometry.userData.quant;if(y&&!i.geometry.userData.dequantized){i.geometry.userData.dequantized=!0;let q=performance.now();for(let[te,oe]of Object.entries(y)){let ae=performance.now(),ee=te==="POSITION"?"position":te==="TEXCOORD_0"?"uv":te.startsWith("TEXCOORD_")?"uv"+te.slice(9):te.toLowerCase(),X=i.geometry.attributes[ee];if(!X)continue;let Z=X.isInterleavedBufferAttribute?X.data.array:X.array;if(!(Z instanceof Int16Array))continue;let se=X.itemSize,Ae=X.count,re=new Float32Array(Ae*se),he=X.isInterleavedBufferAttribute?X.data.stride:se,ue=X.isInterleavedBufferAttribute?X.offset:0,Se=oe.c,Be=oe.h.map(xe=>xe/32767);for(let xe=0;xe<Ae;xe+=16384){xe&&await Tn();let Te=Math.min(Ae,xe+16384);for(let Me=xe,ie=ue+xe*he;Me<Te;Me++,ie+=he)for(let ce=0;ce<se;ce++){let ve=Z[ie+ce];re[Me*se+ce]=Se[ce]+Be[ce]*(ve<-32767?-32767:ve)}}i.geometry.setAttribute(ee,new we(re,se)),ht&&(Je.dequantDetail=Je.dequantDetail||[]).push([i.name,te,+(performance.now()-ae).toFixed(1),X.isInterleavedBufferAttribute?"IL":"BA"])}let W=i.material?.name;if(W===me.materials.houseRoofBoards&&ju(i.geometry.attributes.position),W===me.materials.houseRoofBoards&&(Vd(i.geometry),qd(i.geometry)),(W===me.materials.houseRoofBoards||W===me.materials.houseRoofEdgeTrim||W?.startsWith(me.prefixes.housePlaster))&&Ud(i.geometry.attributes.position),W?.startsWith(me.prefixes.housePlaster)){let te=oh(i.geometry);ht&&te&&(Je.posts=te),th(i.geometry,we)}let U=performance.now();i.geometry.boundingBox=null,i.geometry.boundingSphere=null,i.geometry.attributes._tree_id||i.geometry.computeBoundingSphere(),ht&&(Je.dequant=Je.dequant||[]).push([i.name,Math.round(performance.now()-q),"sphere",Math.round(performance.now()-U)])}if(i.material?.name?.endsWith(me.substrings.oil)){if(!ar){i.visible=!1;return}i.geometry=i.material.name.includes(me.substrings.leaf)?ar.leaf:ar.wood;for(let q=i;q&&q!==t;q=q.parent)q.position.set(0,0,0),q.quaternion.identity(),q.scale.set(1,1,1),q.updateMatrix();i.updateWorldMatrix(!0,!1)}if(i.name.includes(me.substrings.clothes)){let q=i.geometry.attributes.normal;if(q&&!(q.array instanceof Float32Array)){let W=new Float32Array(q.count*3);for(let U=0;U<q.count;U++)for(let te=0;te<3;te++)W[U*3+te]=q.getComponent(U,te);i.geometry.setAttribute("normal",new we(W,3))}}if(i.name.includes(me.substrings.bench)){i.position.set(26.8,i.position.y,-2.3),i.updateWorldMatrix(!0,!1),i.geometry.dispose();let q=i.matrixWorld.elements,W=i.scale;i.geometry=Uu(W,Fe,(U,te)=>eo(q[0]*U/W.x+q[8]*te/W.z+q[12],q[2]*U/W.x+q[10]*te/W.z+q[14])-q[13])}i.name.includes(me.substrings.clothes)&&Mh(i,eo),i.material?.name===me.materials.pier&&(i.geometry.dispose(),i.geometry=Ch(Fe)),i.material?.name===me.materials.boat&&(i.geometry.dispose(),i.geometry=vh(Fe));let B=i.material,C=B&&(B.emissiveMap||B.map)||null;C&&(C.colorSpace=fo,i.userData.uniformPlaster=!!B?.name?.startsWith(me.prefixes.housePlaster),B?.name?.startsWith(me.prefixes.housePart)&&(C.anisotropy=Math.min(8,Ne.capabilities.getMaxAnisotropy()))),uo.has("warp")&&B?.name?.startsWith(me.prefixes.housePart)&&(i.userData.houseWarp=!0,i.updateWorldMatrix(!0,!1),i.geometry.boundingBox||i.geometry.computeBoundingBox(),Zc.union(i.geometry.boundingBox.clone().applyMatrix4(i.matrixWorld))),i.geometry.attributes.color_1&&(i.geometry.setAttribute("color",i.geometry.attributes.color_1),i.geometry.deleteAttribute("color_1"));let S=!!i.geometry.attributes.color,M=!!B?.name?.includes(me.substrings.bark),k=!!B?.name?.includes(me.substrings.leaf),z=!!B?.name?.endsWith(me.substrings.oil)&&(M||k);z&&k&&(C=hu());let R=Object.keys(me.pictures).find(q=>C?.name===me.pictures[q]);R&&(C=pu(R),C.anisotropy=Math.min(8,Ne.capabilities.getMaxAnisotropy()));let T=k,D=!T&&B&&B.name&&B.name.includes(me.substrings.petal);if(i.name===me.nodes.water){Ai=mp({renderer:Ne,camera:ze,scene:Oe,memoryTier:Fe,time:co.t,shadow:wt,boatWaterline:A2,sun:Lt,dev:ht&&Xe.get("wdev")?Xe.get("wdev").split(","):[],ground:ho,mirror:{MIRROR:k2,MIRROR_KEEP:Wf,LOD:u0,knobs:dt,applyBladeLod:Q0,skip:ln,leaf:As,holdFrame:()=>(Rf&1)===1,lods:sr||Cf}}),zn=Ai.mesh,as.setRipples(Ai.ripples),i.visible=!1,i.userData.replaced=!0;return}let Q=new bt({map:C,vertexColors:T||M?S:S&&!C,side:ot,fog:!0});Q.name=B?.name||"",B?.name===me.materials.pier&&Sh(Q,Qr.level),B?.name===me.materials.housePaintRetint&&Q.color.setRGB(.86,.82,.76),B?.userData.tint&&Q.color.setRGB(...B.userData.tint),B?.name===me.materials.houseRearDoor&&Q.color.setRGB(4.5,2.9,1.9);let N=B?.name===me.materials.housePaintRetint||B?.name===me.materials.houseRearDoor;if((N||B?.name?.startsWith(me.prefixes.houseWindow)&&i.geometry.attributes.position.count===4)&&(i.geometry.boundingBox||i.geometry.computeBoundingBox(),td(i.geometry.boundingBox,N)),B?.name===me.materials.houseRearDoor){let q=i.geometry.attributes.uv;for(let W=0;W<q.count;W++)q.setX(W,1-q.getX(W));q.needsUpdate=!0}if(N&&id(Q,Fn[B.name===me.materials.houseRearDoor?1:0]),(B?.name===me.materials.boat||B?.name===me.materials.rope)&&Eh(Q,i,B.name===me.materials.rope),!C&&!S&&B&&Q.color.copy(B.emissive&&B.emissive.getHex()?B.emissive:B.color),(D||T)&&(i.renderOrder=1),T&&(i.userData.treeCards=!0),M&&(i.userData.treeBark=!0),T&&(Q.alphaTest=.5,Q.transparent=!1,C||console.warn("tree cards: no atlas texture in the GLB")),B?.name?.startsWith(me.prefixes.houseWindow)){i.geometry.boundingBox||i.geometry.computeBoundingBox();let q=T1(i.geometry.boundingBox);i.geometry.attributes.position.count>4&&(Q.polygonOffset=!0,Q.polygonOffsetFactor=1,Q.polygonOffsetUnits=0,i.renderOrder=.5),Q.onBeforeCompile=W=>{W.uniforms.uWindowSky=x2,W.uniforms.uSkyShift=lr.shift,W.uniforms.uSkyNear=lr.near,W.uniforms.uVisibleSun=h0,W.uniforms.uVisibleSunOn=zf;let U=wc.materials[B.name]||{reflection:1,blur:1};W.uniforms.uGlazing={value:new ke(U.reflection,U.blur)},W.uniforms.uRoomPaint=m0,W.uniforms.uDrape={value:q},W.uniforms.uRoomSettings={value:new ke(U.interior||0,U.roomVariation||0)},W.uniforms.uBlindOpening={value:U.blindOpening||0},W.uniforms.uFrontDaylight={value:U.frontDaylight||0},W.uniforms.uRoomSun=Lt,W.uniforms.uFrontGlazing={value:U.frontGlazing||0},W.uniforms.uSideCurtains={value:U.sideCurtains||0},W.uniforms.uGlazingLift={value:U.lift||0},W.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+W.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),W.fragmentShader=Ki+H0+N0+z1+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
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
          ${uo.has("house")?`{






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
            ${D1}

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
          #include <opaque_fragment>`)},Q.customProgramCacheKey=()=>"painted-window-glass-v368b"}i.userData.uniformPlaster&&Wd(Q,Ve,Sl,Lt,wt,xo,Zt);let F=!!B?.name?.startsWith(me.prefixes.houseChimney),_=!!B?.name?.startsWith(me.prefixes.houseFlashing);(F||_)&&ld(Q,Ve,Lt,wt,xo,Zt,_);let L=i.name.includes(me.substrings.bench);L&&Vu(Q,Lt,wt,xo,Zt);let P=!!B?.name?.startsWith(me.prefixes.houseGarden);if(P&&lc(Q,Lt,wt,xo,Zt,null,B.name===me.materials.doorStep),B?.name?.startsWith(me.materials.houseSillFlowers)&&(i.visible=!1,i.userData.replaced=!0),i.material=Q,i.userData.basic=Q,i.userData.oilTree=z,i.userData.keepPainted=P||L||F||_||i.userData.uniformPlaster||S&&!C||D||!z&&(M||k),rs.push(i),wd(i.name,B?.name)){if(i.castShadow=!(Fe&&(M||i.name.includes(me.substrings.clothes))),i.receiveShadow=!0,Fe&&(M||i.name.includes(me.substrings.clothes))&&ln.push(i),Fe&&M&&(i.userData.lightenRatio=.1,i.userData.lightenError=.06),Fe&&i.name.includes(me.substrings.clothes)&&(i.userData.lightenRatio=.3),i.name.includes(me.substrings.house)?(t2(i,Dn.pad,"house"),ia.addOccluder(i)):i.name.includes(me.substrings.bench)&&t2(i,1.9),i.name.includes(me.substrings.bench)){let q=new $(1,0,0).transformDirection(i.matrixWorld),W=new $(0,0,1).transformDirection(i.matrixWorld),U=i.geometry.boundingBox.getCenter(new $).applyMatrix4(i.matrixWorld),te=i.geometry.attributes.position,oe=new $,ae=-1e9;for(let X=0;X<te.count;X++)ae=Math.max(ae,oe.fromBufferAttribute(te,X).applyMatrix4(i.matrixWorld).y);let ee=new Map;for(let X=0;X<te.count;X++){if(oe.fromBufferAttribute(te,X).applyMatrix4(i.matrixWorld),oe.y<ae-.12)continue;let Z=oe.clone().sub(U).dot(q),se=Math.round(Z/.05),Ae=ee.get(se);(!Ae||oe.y>Ae.y)&&ee.set(se,{a:se*.05,y:oe.y,f:oe.clone().sub(U).dot(W)})}f0.setPerch({c:U,along:q,front:W,bins:[...ee.values()].sort((X,Z)=>X.a-Z.a)})}else i.name.includes(me.substrings.clothes)&&O5(i,1.8);i.name.includes(me.substrings.bench)&&ia.addBench(i)}else i.receiveShadow=!0;if(z&&k&&(i.receiveShadow=!0),i.name===me.nodes.meadow||i.parent?.name===me.nodes.meadow){let st=function(fe,Ze){let K=1/0,j=1/0,ne=1/0,de=-1/0,le=-1/0,Qe=-1/0;for(let Ie=fe*3;Ie<Ze*3;Ie+=3){let We=Y[Ie],at=Y[Ie+1],xt=Y[Ie+2];K=Math.min(K,We),j=Math.min(j,at),ne=Math.min(ne,xt),de=Math.max(de,We),le=Math.max(le,at),Qe=Math.max(Qe,xt)}return{min:[K,j,ne],max:[de,le,Qe]}},q=l(i).getObjectByName(me.nodes.meadowTable),W=q&&(q.geometry||q.children[0]?.geometry);if(!W){console.warn("meadow repack: no WEB_meadow_table");return}let U=i.geometry,te=U.userData||{};Xt({type:"stage",stage:"expanding"});let oe=te.patterns||[],ae={root:W.attributes.position,col:W.attributes.color||null,ph:W.attributes._phase,cnt:W.attributes._count,pat:W.attributes._pattern},ee=!!U.attributes.color,X=ae.root.count,Z=U.attributes.position.count,se=performance.now();q.updateWorldMatrix(!0,!1);let Ae=(q.geometry?q:q.children[0]).matrixWorld,re=new $,he=Uint16Array.from({length:X},(fe,Ze)=>ae.pat.getX(Ze)),ue=oe.map(fe=>fe.join()===Ti),Se=oe.map(fe=>fe.length/3),Be=oe.map(fe=>fe.join()===Ti?GA:fe),xe=Qd(U,i.scale,o,ho,Ht?.footprint),Te=Nf,{fileStart:Me,bph:ie,capacity:ce}=await Fm(ae.cnt,ae.ph,Te,Tn),ve=new Int16Array(ce*4),De=ee?null:new Uint8Array(ce*3),_e=new Uint16Array(ce),Pe=0,ye=oe.map(fe=>fm(Math.max(...fe)+1,fe,Ti)),qe=[],be=[],Le=new Uint32Array(X+1),Y=new Float32Array(X*3);for(let fe=0;fe<X;fe++){(fe&16383)===0&&fe&&await Tn({type:"stage",stage:"expanding",frac:.6*fe/X});let Ze=Math.round(ae.root.getX(fe)*32767),K=Math.round(ae.root.getY(fe)*32767),j=Math.round(ae.root.getZ(fe)*32767);re.set(Ze,K,j).divideScalar(32767).applyMatrix4(Ae),Y[fe*3]=re.x,Y[fe*3+1]=re.y,Y[fe*3+2]=re.z;let ne=Me[fe+1]-Me[fe],de=ie[fe];if(Le[fe]=Pe,ie[fe]=de===65535?0:de,Te&&ie[fe]>=Yl)continue;let le=xe(re.x,re.y,re.z,Me[fe],ne,ie[fe]/65535),Qe=le?ne:Te?0:ne&1;if(!Qe)continue;let Ie=le?Md(re.x,re.y,re.z,o,eo,U.attributes.position,Me[fe],i.scale):0,We=K+Math.round(Ie*(32767/Ae.elements[5]));le&&ye[he[fe]]&&(qe.push(Pe),be.push(ne),Am(U.attributes.position,Me[fe],ne,re.y,eo(re.x,re.z),i.scale));let at=lm(le,ne===8&&ue[he[fe]]);for(let xt=0;xt<Qe;xt++){let rt=(Pe+xt)*4;ve[rt]=Ze,ve[rt+1]=We,ve[rt+2]=j,ve[rt+3]=at,_e[Pe+xt]=de}if(De){let xt=Math.round(ae.col.getX(fe)*255),rt=Math.round(ae.col.getY(fe)*255),Jo=Math.round(ae.col.getZ(fe)*255);for(let Wt=0;Wt<Qe;Wt++)De[(Pe+Wt)*3]=xt,De[(Pe+Wt)*3+1]=rt,De[(Pe+Wt)*3+2]=Jo}Pe+=Qe}Le[X]=Pe,Me[X]!==Z&&console.warn("meadow repack: vertex count mismatch",Me[X],Z);let pe=fe=>Le[fe+1]>Le[fe]&&ve[Le[fe]*4+3]!==0;{let fe=new $,Ze=new Kt,K=new $;Ae.decompose(fe,Ze,K),Math.abs(Ze.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),mi.c.value.copy(fe),mi.h.value.copy(K)}U.attributes._height&&!U.attributes._height4&&(U.setAttribute("_height4",U.attributes._height),U.deleteAttribute("_height"));let Ee={},Ge=fe=>{let Ze=fe.isInterleavedBufferAttribute?fe.data.array:fe.array,K=fe.itemSize,j=fe.isInterleavedBufferAttribute?fe.data.stride:K,ne=fe.isInterleavedBufferAttribute?fe.offset:0,de=new Ze.constructor(Pe*K);for(let le=0;le<X;le++){let Qe=Le[le+1]-Le[le];if(!Qe)continue;let Ie=Le[le]*K,We=Me[le]*j+ne;for(let at=0;at<Qe;at++,Ie+=K,We+=j)for(let xt=0;xt<K;xt++)de[Ie+xt]=Ze[We+xt]}return new we(de,K,fe.normalized)},Re=await Hm(U.attributes,Le,Me,Tn,!Te);if(Re){Ee.position=Re.position,um(Re.position.array,qe,be);for(let fe=0;fe<X;fe+=32768)dm(Re.position.array,ve,Le[fe],Le[Math.min(X,fe+32768)]),await Tn()}else for(let[fe,Ze]of Object.entries(U.attributes))Ee[fe]=Pe<Z?Ge(Ze):Ze;Te&&await Tn(),Ee._root3q=new we(ve.subarray(0,Pe*4),4,!0),Ee._phase=new we(_e.subarray(0,Pe),1,!0),De&&(Ee.color=new we(De.subarray(0,Pe*3),3,!0));let ft=(fe,Ze,K)=>fe.isInterleavedBufferAttribute?new Ln(fe.data,fe.itemSize,fe.offset+Ze*fe.data.stride,fe.normalized):new we(fe.array.subarray(Ze*fe.itemSize,K*fe.itemSize),fe.itemSize,fe.normalized),nt=W.userData||{},It=Qh(Ee,Le,i.scale,Ae,R2.value,dt),At=nt.bladeChunks&&nt.bladeChunks.length?nt.bladeChunks:[{bladeStart:0,bladeCount:X}],Mt=[];for(let fe=0;fe<At.length;fe++){let Ze=At[fe],K=Ze.bladeStart+Ze.bladeCount,{min:j,max:ne}=st(Ze.bladeStart,K),de=Ze.max?[0,1,2].map(We=>Math.max(Ze.max[We]-ne[We],j[We]-Ze.min[We],0)):[1,1,1],le=Math.ceil(Ze.bladeCount/4),Qe=Te?Le:Me,Ie=Ze.bladeStart;for(;Ie<K;){let We=Ie,at=0;for(;We<K&&We-Ie<le;){let it=Qe[We+1]-Qe[We];if(at+it>65535)break;at+=it,We++}We===Ie&&(We=Ie+1);let xt=1048576,rt=It(Ie,We),{tileOf:Jo}=rt,Wt=new Float64Array(We-Ie),bo=0,us=0,gi=0;for(let it=Ie;it<We;it++)pe(it)&&(Wt[bo++]=(Jo[it-Ie]*65536+ie[it])*xt+(it-Ie),us+=Se[he[it]]||0,gi+=Be[he[it]]?.length||0);Wt.subarray(0,bo).sort();let Xo=new Uint16Array(us*3+gi),$e=new Float32Array(bo),Qt=new Uint32Array(bo),ro=new Uint32Array(bo),Pt=us*3,Ft=Le[Ie],pn=Le[We],Qo=0,gn=0,ca=Pt;rt.first=new Uint32Array(rt.groups[0].length+1).fill(bo),delete rt.tileOf;for(let it=0;it<bo;it++){let mo=Ie+Wt[it]%xt,Ar=ie[mo];for(;gn<=Jo[mo-Ie];)rt.first[gn++]=it;let la=oe[he[mo]],ds=Le[mo]-Ft;for(let $o=0;$o<la.length;$o++)Xo[Qo++]=ds+la[$o];$e[it]=Math.fround(Ar/65535),Qt[it]=Qo;let fa=Be[he[mo]];for(let $o=0;$o<fa.length;$o++)Xo[ca++]=ds+fa[$o];ro[it]=ca}let{min:vi,max:vn}=st(Ie,We);for(let it=0;it<3;it++)vi[it]-=de[it],vn[it]+=de[it];Mt.push({vA:Ft,vB:pn,index:Xo,min:vi,max:vn,lodR1:$e,lodEnd:Qt,slimEnd:ro,whole:Pt,cells:rt}),Ie=We}await Tn({type:"stage",stage:"expanding",frac:.6+.4*(fe+1)/At.length})}q.removeFromParent(),W.dispose(),Je.meadow=performance.now(),console.info(`meadow repack: ${X} blades, ${Pe+" of "+Z+(Te?" verts (phone: half the blades)":" verts")}, ${oe.length} patterns, ${Mt.length} sub-chunks (uint16) expanded in ${(performance.now()-se).toFixed(0)} ms`),i.updateWorldMatrix(!0,!1);let Nt=new $;i.matrixWorld.decompose(new $,new Kt,Nt),Q.vertexColors=!0,Q.needsUpdate=!0,ta(Q,"blade",!0,Nt.toArray(),!0,!0,!0);let no=[];Mt.forEach((fe,Ze)=>{let K=new et;for(let[de,le]of Object.entries(Ee))K.setAttribute(de,ft(le,fe.vA,fe.vB));Re&&Re.paint(K,fe.vA,fe.vB),K.setIndex(new we(fe.index,1)),fe.index=null;let j=new ct;j.min.set(...fe.min).divide(i.scale),j.max.set(...fe.max).divide(i.scale),K.boundingBox=j,K.boundingSphere=j.getBoundingSphere(new Yt),K.userData=U.userData;let ne;Ze===0?(ne=i,i.geometry=K):(ne=new Ce(K,i.material),ne.name=i.name+"_c"+Ze,ne.userData=i.userData,ne.castShadow=i.castShadow,ne.receiveShadow=i.receiveShadow,i.parent.add(ne),ne.position.copy(i.position),ne.quaternion.copy(i.quaternion),ne.scale.copy(i.scale),rs.push(ne)),no.push(ne),Zo.push({mesh:ne,c:fe})}),U.dispose(),console.info(`blades: ${no.length} frustum-culled sub-chunks`),i.userData.keepPainted=!0,i.userData.shadowRole={material:B?.name,cast:!1,receive:!0,response:"meadow"};return}if(i.name===me.nodes.meadowTable||i.parent?.name===me.nodes.meadowTable){i.visible=!1;return}let H=(B?.name||"").startsWith(me.prefixes.housePart);if(S&&!C&&!P&&!H){i.updateWorldMatrix(!0,!1);let q=new $;i.matrixWorld.decompose(new $,new Kt,q),ry(i,Br.points,q),ta(Q,"blade",!!i.geometry.attributes._height,q.toArray(),!!i.geometry.attributes._phase,!!i.geometry.attributes._root),i.geometry.attributes._root||console.warn("meadow: no _root attribute - blade LOD inactive (run scripts/optimize_glb.sh)"),ay(i),i.geometry.attributes._phase||console.warn("meadow: no _phase attribute in the GLB - blades fall back to a patch-scale pseudo-random (re-export for per-blade wind)")}else if(D){i.updateWorldMatrix(!0,!1);let q=new $;i.matrixWorld.decompose(new $,new Kt,q);let W=await l1(i,Tn);if(W){if(Q.map=null,Q.transparent=!1,ta(Q,"petal",!0,q.toArray(),!1,!0),a0){let te=i.geometry.attributes._flower_root;a0.attach(i,oe=>{let ae=Math.sin(te.getX(oe)*12.9898+te.getZ(oe)*78.233)*43758.5453;return ae-Math.floor(ae)})}i.castShadow=!1;let U=c1(i,W,!!a0);U&&(li.push(U),rs.push(...U.meshes)),Fe&&ln.push(i,...U?.meshes||[])}else Q.alphaTest=.5,Q.forceSinglePass=!0}else if(i.parent&&i.parent.name===me.nodes.island&&C&&!D){if(ho){let q=Td(i,o,sa.island,Qr.level.value);rn(q.material,Lt,wt,Zt,{leafy:!0}),Oe.add(q),Mo.push(q)}Ht&&Ht.sampleGround(i),Dn.grid||setTimeout(()=>{Dn.grid||U5(i)},1500)}else if(i.name===me.nodes.tree||M){oo.init(ar.box),Qf.push(i),Dn.trunk={x:On[0]+.2,z:On[2]+.03,r:2.1,top:oo.base+.55*oo.height};let q=$0(i.geometry);ta(Q,"tree",!1,[1,1,1],!1,!1,!1,q);let W=new gs({depthPacking:ms,side:ot});ta(W,"tree",!1,[1,1,1],!1,!1,!1,q),W.customProgramCacheKey=()=>"wood-depth-v755";{let U=Q.onBeforeCompile;Q.onBeforeCompile=te=>{U(te),te.uniforms.uBarkFlat=X5,te.vertexShader=V5+te.vertexShader.replace("#include <project_vertex>",K5+"#include <project_vertex>"),te.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+te.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}i.customDepthMaterial=W}else if(T){Qf.push(i);let q=$0(i.geometry);ta(Q,"tree",Ms(i.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,q),z&&k&&Y5(C);let W=Q.onBeforeCompile;if(Q.onBeforeCompile=U=>{if(W&&W(U),z){U.uniforms.uOilSun=Lt,U.uniforms.uOilLive=Zt,U.uniforms.uCanopyC=$c.centers,U.uniforms.uCanopyR=$c.radii,U.uniforms.uCanopyRight=$c.right,U.uniforms.uCanopyDepth=$c.depth;let te=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
            `,oe=Fe?`#define SHADE_AT_POINTS
varying vec3 vCanopy;
`:"",ae=`uniform vec3 uOilSun; uniform float uOilLive;
`+(oe&&oe+te+Ns),ee=Ms(i.geometry,"_leaf_seed");U.vertexShader=ae+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump;
`+U.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${Ms(i.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${ee?"_leaf_seed":"0.5"};
             vClump = treeRow(4).w;
             ${oe&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2?crownThin(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),U.fragmentShader=xo+(oe&&oe+`varying float vShade;
`||te)+gu+`uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump;
            `+U.fragmentShader.replace("#include <map_fragment>",o2).replace("#include <opaque_fragment>",`
              vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive));










              vec3 leafKey=normalize(sunDir+vec3(0.,.6,0.));

              float plate=smoothstep(30.,75.,length(cameraPosition-vOilPosition));
              vec3 through=normalize(vOilPosition-cameraPosition);
              float against=smoothstep(.30,.88,dot(through,sunDir));
              bool counts=plate<1.||against>0.;
              float facing=clamp(dot(normalize(vOilNormal),leafKey)*.5+.5,0.,1.);








              ${oe?"float shell=vCanopy.x;":"float shell=1.; if(counts)shell=pow(canopyTransmission(vOilPosition,sunDir),.7);"}
              float form=smoothstep(-0.55,0.65,vSunSide);
              float r1=fract(vLeafSeed*13.37), r2=fract(vLeafSeed*47.11+.31);

              float group=smoothstep(14.,56.,length(cameraPosition-vOilPosition));
              float score=mix(.40,.23,group)*facing+mix(.65,.78,group)*shell+mix(.18,.08,group)*(r1-.5);








              float own=1.; ${oe?"own=vShade;":"if(counts)own=meadowShadowFast();"}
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
                float skin=${oe?"vCanopy.z":"canopySkin(vOilPosition)"}, shaded=1.-smoothstep(.30,.75,value);
                col*=mix(1.,mix(.66,1.10,skin),nearLeaf*shaded);
                col+=nearLeaf*shaded*skin*skyFace*skyFace*(.3+1.4*r1)*vec3(.014,.030,.019);
                col+=nearLeaf*shaded*(1.-skyFace)*skin*(.2+.9*r2)*vec3(.024,.036,.005);
              }
              { float l=dot(col,vec3(.2126,.7152,.0722)); col=max(vec3(0.),mix(vec3(l),col,1.+.06*nearLeaf*(1.-value)))*mix(vec3(1.),vec3(1.03,1.03,.96),nearLeaf); }
              if(plate>0.)col=mix(col,paintedCrown(vLeafRest,vSunSide,vClump,r2),plate);


              if(against>0.){
                float thin=${oe?"vCanopy.y":"crownThin(vOilPosition,through)"};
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
#endif`)},z){let U=new gs({depthPacking:ms,map:C,alphaTest:.5,side:ot});ta(U,"tree",Ms(i.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,q);let te=U.onBeforeCompile;U.onBeforeCompile=oe=>{te(oe),oe.fragmentShader=oe.fragmentShader.replace("#include <map_fragment>",o2)},U.customProgramCacheKey=()=>"leaf-depth-v223-"+i.name,i.customDepthMaterial=U}Q.customProgramCacheKey=()=>"treecards-"+i.name,console.log(`tree cards: ${i.geometry.attributes.position.count} verts, tint ${S?"COLOR_0":"none"}, canopy ${oo.height.toFixed(1)} m x ${oo.uWidth.value.toFixed(1)} m`)}else i.name.includes(me.substrings.clothes)&&(i.userData.shadowDynamic=!0,b1(Q),vt.pending=i);let G=S&&!C&&!P&&!(B?.name||"").startsWith(me.prefixes.housePart)||D,O=i.userData.uniformPlaster||F||_||L||P||T||G;O||rn(Q,Lt,wt,Zt,{wind:i.name===me.nodes.tree||M,turf:i.parent?.name===me.nodes.island,glass:!!B?.name?.startsWith(me.prefixes.houseWindow),roof:B?.name===me.materials.roofPaint1||B?.name===me.materials.roofPaint2,bark:M,soft:i.name.includes(me.substrings.clothes),stiff:Fe&&i.name.includes(me.substrings.clothes),skim:B?.name===me.materials.boat||B?.name===me.materials.pier,trim:B?.name===me.materials.houseRoofEdgeTrim,houseCentre:new $(...Sl.center),ground:i.parent?.name===me.nodes.island?ho:null,bank:{level:Qr.level,time:co.t}}),i.userData.keepPainted=!0,i.userData.shadowRole={material:B?.name,cast:i.castShadow,receive:i.receiveShadow,response:T?"translucent canopy":G?"meadow":O?"authored sun/fill":"shared sun/fill"};let V=i.geometry.userData.lod&&a.get(i.geometry.userData.lod.id),J=i.userData.uniformPlaster?"walls":B?.name===me.materials.roofPaint1?"roof":null;if(J){r[J]=i;let q=i.geometry.attributes.position;for(let W of new Set([i.geometry.index,V?.near,V?.far]))W?.array&&Uh(W.array,U=>q.getZ(U)+3.52)}Oh(r.roof,r.walls),B?.name===me.materials.ground&&Q.side===ot&&(Q.side=Yf,Q.shadowSide=ot,qh(i,Q,Ve)),V&&sr?V.near?i.userData.lodPending={near:V.near,far:V.far||null}:V.far&&(i.userData.lod={near:i.geometry.index,far:V.far,on:"near"},sr.add(i)):kn&&!V&&!G&&!T&&!D&&i.geometry.index&&i.geometry.index.count>=uf*3&&kn.push(i),na&&!G&&!T&&!D&&i.geometry.index&&i.geometry.index.count>=uf*3&&na.push(i)},m=await j5;m&&await An.ready,ar=m&&Mu(Su(An,m),{keep:Fe?As.keep:1,phone:Fe});let u=[];t.traverse(i=>{i.isMesh&&u.push(i)});let A=[],c=performance.now();for(let i=0;i<u.length;i++){let y=u[i];performance.now()-c>4&&(Xt({type:"stage",stage:"building",frac:i/u.length}),await ir(),c=performance.now()),Mf=performance.now();let B=performance.now();await f(y),ht&&A.push([y.name,Math.round(performance.now()-B)])}ht&&(Je.visits=A.sort((i,y)=>y[1]-i[1]).slice(0,8)),Je.visited=performance.now(),Oe.add(t),Mo.push(t),Ue.doors=(()=>{let i=t.getObjectByName(me.nodes.house);return i?Fn.map(y=>i.localToWorld(new $(...y.at))):[]})(),n&&(Ue.view=Hp(n,mt)),Ue.door=Ue.doors[0]||null;{let i=t.getObjectByName(me.nodes.house);if(i){i.updateWorldMatrix(!0,!1);let y=i.matrixWorld.clone().invert(),B=new $;as.setKeepOut((C,S)=>(B.set(C,i.matrixWorld.elements[13],S).applyMatrix4(y),B.x>-5.3&&B.x<8.32&&B.z>-8.18&&B.z<1.16))}}let s,h=!1;Ue.prefetch=()=>{if(h||Xe.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;h=!0;let i=a1(si);s=caches.open("isola-world").then(async y=>{if(await y.match(i))return null;let B=await fetch(i,{priority:"low"});if(!B.ok)return null;let C=0,S=si?2667608:2463164,k=await(B.body&&typeof TransformStream=="function"?new Response(B.body.pipeThrough(new TransformStream({transform(z,R){C+=z.byteLength,Ue.state==="loading"&&(Ue.progress=Math.max(Ue.progress||0,.55*Math.min(C/S,1))),R.enqueue(z)}}))):B).blob();return k.size!==(si?2667608:2463164)?null:(y.put(i,new Response(k)).catch(()=>{}),k)}).catch(()=>null),s.then(()=>setTimeout(()=>{s=null},15e3))},Ue.load=async()=>{if(Ue.state!=="idle"||Xe.has("nohouse"))return;Ue.state="loading",Ue.t0=performance.now();let i=Ue.T={};Ue.progress=0;let y=s;s=null;let B,C=is;try{if(B=sy(),si){let M=new Zr().setWorkerLimit(pi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Ne);C=new Ri().setMeshoptDecoder(An).setKTX2Loader(M)}let{loadInterior:S}=await import("./interior-TBMC2ZYZ.js");await S({approaching:y,yieldTask:ir,THREE:Ve,scene:Oe,loader:C,phone:si,still:Eo,levelsWorker:Xe.has("nolevels")?null:new URL("./simplify-worker.js?v="+jo,import.meta.url).href,onProgress:M=>{Ue.T===i&&Ue.state==="loading"&&(Ue.progress=Math.max(Ue.progress,M))},root:t,collide:Dn,memoryTier:Fe,marks:i,lookat:Lf,pose:Xe.get("interior"),renderer:Ne,camera:ze,fly:mn,clipAlso:[me.nodes.meadow,me.nodes.island],roof:{box:Zc,names:me}}),Ue.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-Ue.t0)} ms`),Ue.pending&&(zr().show("100%",null),window.HOUSE_WALK.enter())}catch(S){Ue.state="failed",zr().hide(),console.error("the house failed to load",S)}finally{Ue.pending&&(Ue.pending=!1,dn.releaseMovement()),B?.(),C!==is&&C.ktx2Loader.dispose()}},(Xe.has("interior")||ht&&Xe.has("scroll"))&&Ue.load();let d=()=>{--Sf===0&&An.useWorkers?.(0),ui&&ui.dispose()},g=async()=>{let i=B=>Xt({type:"stage",stage:"warming",frac:B}),y;for(let B=0;B<2;B++)try{i(.035),y=await(e0||(cs||z2()).then(C=>a2(C,pi)));break}catch(C){console.warn("meadow load",C),await Promise.allSettled([Fi(h2),Fi(m2)])}finally{e0=cs=null}if(d(),!y){sm("The meadow could not load.");return}{i(.09);let B=y.scene;y=null,B.userData.terrainProfile!==fs.version&&console.warn("meadow: terrain profile "+B.userData.terrainProfile+" vs the core's "+fs.version);let C=[];B.traverse(S=>{S.isMesh&&C.push(S)});for(let S of C)await Tn(),await f(S);if(i(.19),Ht&&Ht.clearMeadow(B,UA),ya(B,new Set),Zo.length&&!Xe.has("capture")){B.updateMatrixWorld(!0);let S=Zo[0].mesh,M=[...qA(),Of.material(S.material)].filter(k=>k!==S.material).map(k=>JA(S,k));await R0(Ve,Ne,Oe,B,M,"meadow",null,k=>i(.19+.19*k)).catch(k=>console.warn("meadow staging",k))}Oe.add(B),Mo.push(B),Je.meadowReady=performance.now(),i1().then(S=>{S&&console.info(`cache: ${S} old world file${S>1?"s":""} removed`)})}};{let i=null,y=null;if(t.traverse(C=>{C.isMesh&&C.userData.treeBark&&(i=C),C.isMesh&&C.userData.treeCards&&(y=C)}),y&&ar){let C=vu(y.geometry,"_leaf_seed");As.attach(y,S=>C.getX(S),!0)}i&&ar&&(i.userData.lod={near:i.geometry.index,far:ar.far,on:"near"},Mr.add(i));let B=i&&await J5;if(B&&(await An.ready,n2=Eu(i,wu(An,B),Fe)),i&&!i.castShadow){let C=Q1(i.geometry.attributes.position,[31.38,yu+.5,-3.01],10.5);C&&(Oe.add(C),ln.push(C))}}Je.twigs=performance.now(),await ir();let v=fu(t,me);if(v){if(uo.has("warp"))for(let i of v.spots)i.add($5(i,Zc));f0.setRoof(v.spots,v.yaw)}t.traverse(i=>{i.isMesh&&i.material?.name===me.materials.chimneyFlue&&i.material.color.setHex(1971729)});{let i=t.getObjectByName(me.nodes.house),y=null;if(t.traverse(B=>{B.isMesh&&B.material?.name===me.materials.doorStep&&(y=B)}),i){i.updateWorldMatrix(!0,!1);let B,C,S=[];i.traverse(L=>{L.material?.name?.startsWith(me.prefixes.houseWindow)&&L.geometry.attributes.position.count===4&&S.push(L),L.material?.name===me.materials.houseRearDoor&&(B=L),L.material?.name===me.materials.housePaintRetint&&(C=L)}),Fh(t,me,i);let M=g1(),k=Xc=v1(),z=new ha().setFromMatrix4(i.matrixWorld).invert();for(let L of[M,k])lc(L.material,Lt,wt,xo,Zt,null,L===k),L.userData.houseWarp=!0,L.castShadow=!0,L.userData.keepPainted=!0,i.add(L),Mr.add(L);M.geometry.boundingSphere.radius+=.09,M.customDepthMaterial=new gs({depthPacking:ms,side:ot});for(let L of[M.material,M.customDepthMaterial])Zu(L,io,co.t,z);Kd(Ve,B,L=>rn(L,Lt,wt,Zt),C,i,S),i.traverse(L=>{if(L.userData.doorHardware===void 0)return;Cc(L.geometry);let{broad:P}=L.userData,H=L.geometry.index?.array;delete L.userData.broad,P&&H&&s0&&(L.userData.lod={near:L.geometry.index,far:null,on:"near",fine:[{error:.004,index:new we(Uint16Array.from(P,G=>H[G]),1)}]},s0.add(L))});let{w:R,d:T}=Mn,D=i.localToWorld(new $(Mn.x,0,Mn.z)),Q=new $(1,0,0).transformDirection(i.matrixWorld),N=new $(0,0,1).transformDirection(i.matrixWorld),F=new ke(Q.x,Q.z).normalize();fn.c.value.set(D.x,D.z,F.x,F.y),fn.half.value.set(R/2+.06,T/2+.06),ho&&(ho.uniforms.uStoneFrame.value.copy(fn.c.value),ho.uniforms.uStoneHalf.value.set(R/2,T/2));let _=i.localToWorld(new $((mt.x[0]+mt.x[1])/2,0,(mt.z[0]+mt.z[1])/2));if(fn.hc.value.set(_.x,_.z,F.x,F.y),fn.hh.value.set((mt.x[1]-mt.x[0])/2-.42,(mt.z[1]-mt.z[0])/2-.42),ho&&(ho.uniforms.uHomeFrame.value.copy(fn.hc.value),ho.uniforms.uHomeHalf.value.copy(fn.hh.value)),y){y.updateWorldMatrix(!0,!1);let L=y.geometry.index?y.geometry.toNonIndexed():y.geometry.clone(),P=i.matrixWorld.clone().invert().multiply(y.matrixWorld),H=L.attributes.position,G=new $,O=new $,V=[],J=-1e9,q=1e9;for(let U=0;U<H.count;U+=3){if([0,1,2].every(ee=>(G.fromBufferAttribute(H,U+ee).applyMatrix4(P),z0.old(G.x,G.y,G.z))))continue;let te=0,oe=0;for(let ee=0;ee<3;ee++)G.fromBufferAttribute(H,U+ee).applyMatrix4(P),te+=G.x/3,oe+=G.z/3;if(!(te>1.3&&te<3.16&&oe>.62&&oe<1.56)){V.push(U);continue}for(let ee=0;ee<3;ee++)O.fromBufferAttribute(H,U+ee).applyMatrix4(y.matrixWorld),J=Math.max(J,O.y),q=Math.min(q,O.y)}if(J>-1e8){let U=new et;for(let[X,Z]of Object.entries(L.attributes)){let se=new Z.array.constructor(V.length*3*Z.itemSize);V.forEach((Ae,re)=>se.set(Z.array.subarray(Ae*Z.itemSize,(Ae+3)*Z.itemSize),re*3*Z.itemSize)),U.setAttribute(X,new we(se,Z.itemSize,Z.normalized))}y.geometry.dispose(),y.geometry=U,q-=.23;let te=J-q,oe=Ju(R,te,T);oe.applyMatrix4(new je().makeBasis(Q,new $(0,1,0),N).setPosition(D.x,q+te/2,D.z)),oe.applyMatrix4(y.matrixWorld.clone().invert());let ae=y.material.clone();lc(ae,Lt,wt,xo,Zt),Xu(ae);let ee=new Ce(oe,ae);ee.name="IQ_door_step_stone",ee.castShadow=y.castShadow,ee.receiveShadow=y.receiveShadow,ee.userData={...y.userData},ee.position.copy(y.position),ee.quaternion.copy(y.quaternion),ee.scale.copy(y.scale),y.parent.add(ee)}let W=Fn.find(U=>U.tint&&U.frame===me.materials.doorStep);if(W){let U=y.geometry.index?y.geometry.toNonIndexed():y.geometry,te=U.attributes.position,oe=i.matrixWorld.clone().invert().multiply(y.matrixWorld),ae=new $,ee=[],X=[];for(let Z=0;Z<te.count;Z+=3){let se=0,Ae=0,re=0,he=1e9;for(let Se=0;Se<3;Se++)ae.fromBufferAttribute(te,Z+Se).applyMatrix4(oe),se+=ae.x/3,Ae+=ae.y/3,re+=ae.z/3,he=Math.min(he,ae.y);(se>W.x[0]-.08&&se<W.x[1]+.08&&re>W.hinge[1]-.105&&re<W.hinge[1]+.035&&he>W.y[0]-.025&&Ae>W.y[0]+.01?X:ee).push(Z)}if(X.length){let Z=ue=>{let Se=new et;for(let[Be,xe]of Object.entries(U.attributes)){let Te=new xe.array.constructor(ue.length*3*xe.itemSize);ue.forEach((Me,ie)=>Te.set(xe.array.subarray(Me*xe.itemSize,(Me+3)*xe.itemSize),ie*3*xe.itemSize)),Se.setAttribute(Be,new we(Te,xe.itemSize,xe.normalized))}return Se},se=Z(ee),Ae=Z(X);for(let ue of[se,Ae])ue.computeBoundingSphere(),ue.computeBoundingBox();U!==y.geometry&&U.dispose(),y.geometry.dispose(),y.geometry=se;let re=y.material.clone();re.onBeforeCompile=y.material.onBeforeCompile,re.customProgramCacheKey=y.material.customProgramCacheKey,re.color.multiply(new lt(...W.tint)),re.name=y.material.name+"_frame";let he=new Ce(Ae,re);he.name="IQ_rear_door_frame",he.castShadow=y.castShadow,he.receiveShadow=y.receiveShadow,he.userData={...y.userData},he.position.copy(y.position),he.quaternion.copy(y.quaternion),he.scale.copy(y.scale),y.parent.add(he),Cc(Ae)}}Cc(y.geometry)}}}console.info("shadow-audit-v166 "+JSON.stringify(rs.map(i=>({name:i.name,...i.userData.shadowRole,movingDepth:!!i.customDepthMaterial}))));{let i=t.getObjectByName(me.nodes.island),y=new ct().setFromObject(i||t);io.init(y)}if(window.S=Oe,window.RENDERER=Ne,window.CAM=ze,window.CTRL=_f,window.PHYS={Wind:di,Grass:io,Tree:oo,Cloth:vt,Part:l0},H2(!0),Je.halve0=performance.now(),Fe){let i=[];k0(Oe,y=>i.push(y),aa);for(let y of i)_i(y,1024)&&await Tn()}Je.halve=performance.now();let I=kn&&kn.length?Kp(Oe,kn):[],E=na&&na.length?jp(na):null,x=i=>!!i.material?.name?.includes(me.substrings.bark),b=i=>!!i.userData.sashRanges||(i.name===me.nodes.island||i.parent?.name===me.nodes.island)&&!i.userData.lod?.far||!!i.geometry.attributes._leaf_pivot||!!i.geometry.attributes._root3q||i===vt.mesh||i===vt.pending;if(sr&&fr&&!Xe.has("fulldetail")){ii=hf(mf(Oe,1500,b));for(let{o:i}of ii)(x(i)||i.name===me.nodes.island||i.parent?.name===me.nodes.island)&&(i.userData.keepThin=0)}bf=YA(rs,me),Bf=[...bf,...li.flatMap(i=>i.meshes).map(i=>({mesh:i,drift:.95}))],Xc&&(Xc.geometry.computeBoundingBox(),Bf.push({mesh:Xc,drift:.35}));{let i=t.getObjectByName(me.nodes.house);i&&(i.updateWorldMatrix(!0,!1),fi=Es(i.matrixWorld))}Oe.traverse(i=>{let y=Mc(i,me);y&&Eo.add(i,y)});let w=ya(Oe,new Set([(vt.mesh||vt.pending)&&(vt.mesh||vt.pending).geometry,...I.map(i=>i.geometry)]));if(console.info(`memory: ${(w/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Je.release=performance.now(),uo.has("warp")){let i=Zc,y={uHB0:{value:i.min.clone()},uHB1:{value:i.max.clone()}},B=S=>{Object.assign(S.uniforms,y);let M=/uniform mat4 uShMatrix/.test(S.vertexShader)&&/vShCoord\s*=/.test(S.vertexShader);S.vertexShader=`uniform vec3 uHB0, uHB1;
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
          #include <project_vertex>`)},C=S=>{if(S.userData.warped)return;S.userData.warped=!0;let M=S.onBeforeCompile,k=S.customProgramCacheKey.bind(S);S.onBeforeCompile=(z,R)=>{M&&M(z,R),B(z)},S.customProgramCacheKey=()=>k()+"-warp",S.needsUpdate=!0};Oe.traverse(S=>{if(!(!S.isMesh||!S.userData.houseWarp)){for(let M of Array.isArray(S.material)?S.material:[S.material])C(M);S.castShadow&&(S.customDepthMaterial?C(S.customDepthMaterial):(S.customDepthMaterial=new gs({depthPacking:ms}),C(S.customDepthMaterial),S.userData.shadowStatic=!0))}})}let p=n2;if(p&&(Oe.add(p),Mo.push(p),Eo.add(p,1),Mr.add(p)),ho&&uo.has("grass")){let i=Dd(eo,io,o,Ht?.footprint,sa.island);rn(i.material,Lt,wt,Zt,{leafy:!0}),Oe.add(i),Mo.push(i),Eo.add(i,Mc(i,me));{let B=_d(eo,io,(C,S,M)=>Yr(C,S,o,Ht?.footprint)<M,Fe);rn(B.material,Lt,wt,Zt,{turf:!0}),Oe.add(B),Mo.push(B),Eo.add(B,.2),ln.push(B)}if(Xe.get("turf")!=="0"){let B=ho.uniforms.uGroundBox.value;ss=wm(Fe?"phone":"desk",{...ho.uniforms,...l0.uniforms,uGardenBrush:po(),uTurfSun:Lt,uWt:co.t,uWindMean:co.spd,uGustDir:co.gust,uGrassLean:io.uLean,uGrassFlut:io.uFlut,uGrassTex:io.uTex,uGrassMin:io.uMin,uGrassSize:io.uSize,uShMatrix:wt.matrix,uShMap:wt.map,uShSize:wt.size,uShOn:wt.on,uShLite:wt.lite},ym(B,eo,(C,S)=>Yr(C,S,o,Ht?.footprint)),B),Oe.add(ss.group),Mo.push(ss.group),ht&&(window.TURF=ss)}let y=o&&Nd(eo,io,o,Fe);y&&(rn(y.material,Lt,wt,Zt,{turf:!0}),Oe.add(y),Mo.push(y),If.add(y),Eo.add(y,Mc(y,me)));{let B=eh(eo,Qr.level.value,(C,S,M)=>Yr(C,S,o,Ht?.footprint)<M,Fe,Ht?.SEAT);rn(B.material,Lt,wt,Zt),Oe.add(B),Mo.push(B),Eo.add(B,.05),Fe&&ln.push(B)}{let B=au(eo,{level:Qr.level,time:co.t},Fe);rn(B.material,Lt,wt,Zt,{leafy:!0}),Oe.add(B),Mo.push(B),B.userData.lod={near:B.geometry.index,far:new we(new B.geometry.index.array.constructor(0),1),on:"near"},r0.add(B),ln.push(B);let C=su(eo,{level:Qr.level},Fe);C.userData.lod={near:C.geometry.index,far:B.userData.lod.far,on:"near"},Oe.add(C),Mo.push(C),r0.add(C),ln.push(C)}}(async()=>{Xt({type:"stage",stage:"warming"});let i=Promise.resolve(null);Ht&&(i=Ht.build().catch(T=>(console.error("station failed",T),null)));try{await g()}catch(T){console.error("meadow",T),tr("The meadow could not load.");return}let y=await i;Ht&&y&&(Mr.add(Ht.picnic),Mr.add(Ht.seat)),await ir(),Mr.update(ze),If.update(ze),r0.update(ze);let B=e1(Ve,Oe,ze,{hides:fi?.from(ze.position)?(T,D)=>!D.userData.houseWarp&&fi.hides(T):null,boxes:T=>Eo.boxesNow(T)});try{await Po.prepare(Oe,ze,B.now,t1(Ne,Oe,ls.light))}catch(T){console.warn("compileAsync",T)}Je.compiled=performance.now();let C=[];if(k0(Oe,T=>{!T.isDataTexture&&!T.isVideoTexture&&!T.isCubeTexture&&T.version&&T.image?.width&&T.image?.height&&T.image.complete!==!1&&C.push(T)}),await $A(Ne,C,T=>Xt({type:"stage",stage:"warming",frac:.415+.15*T})),Je.uploaded=performance.now(),Je.programs=await n1(Ne,ir),Je.bindings=performance.now(),!Xe.has("capture")){let T=u.filter(D=>D.visible&&!D.isSkinnedMesh&&!D.geometry.userData.dynamic&&!Array.isArray(D.material)&&D.geometry.attributes.position?.count>=16e3);if(T.length){let D=Q=>Xt({type:"stage",stage:"warming",frac:.565+.185*Q});await R0(Ve,Ne,Oe,new Ot,T,"island",null,D).catch(Q=>console.warn("island staging",Q))}}Je.staged=performance.now(),Xt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(T=>requestAnimationFrame(T));let S=performance.now();Uf(),Je.warm=[Math.round(performance.now()-S)],Xt({type:"stage",stage:"warming",frac:.94});let M=ZA(Ne.getContext());if(vt.pending){let T=vt.pending;await vt.prepare(T,ir),vt.pending=null;let D=M1(N=>rn(N,Lt,wt,Zt));if(await Po.prepare(Oe,ze,[D]),Oe.add(D),Mo.push(D),Mr.add(D),Fe&&(D.castShadow=!1,ln.push(D)),!T.castShadow){let N=R1(vt);N&&(Oe.add(N),ln.push(N))}let Q=T.userData.lodPending;if(Q&&sr){T.userData.lodPending=null;for(let N of["near","far"])Q[N]&&(Q[N]=vt.line.thin(Q[N]));T.userData.lod={near:Q.near,far:Q.far,on:"near"},T.geometry.setIndex(Q.near),sr.add(T)}}await M,Xt({type:"stage",stage:"warming",frac:1}),await ir(),Je.warmed=performance.now(),T0(Oe,Ne,aa),setTimeout(()=>T0(Oe,Ne,aa),15e3),Je.ready=performance.now(),setTimeout(()=>o1(Ne,B.later,T=>Po.prepareOne(T,Oe,ze)).then(T=>{Je.allPrograms=[T,performance.now()]},T=>console.warn("later shaders",T)),250),!Xe.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let T=document.querySelector("meta[name=rooms]")?.getAttribute("content");T&&!Xe.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:T,fetchPriority:"low"}))},4e3),Ht&&y&&import("./host-LUHVX6R7.js").then(({createSeat:T})=>{to=T({renderer:Ne,camera:ze,scene:Oe,station:Ht,sea:zn,pano:lr.panoTex,onChange:D=>{as.setQuiet(D),D||(ze.fov=mn.fov0,ze.updateProjectionMatrix(),dn.releaseMovement(),dn.syncFromCamera())}}),ht&&(window.FISHSEAT=to),to&&Xe.get("fish")==="seat"&&to.sit()}).catch(T=>console.warn("the fishing seat did not load",T)),Ht&&ht&&(window.STATION=Ht);let k=(T,D)=>Math.round(Je[D]-Je[T]);console.info(`load: fetch ${k("t0","fetched")} ms, parse ${k("fetched","parsed")} ms, build ${k("parsed","visited")} ms, finish ${k("visited","ready")} ms (warm-up included)`),window.T_LOAD=Je;let z=document.getElementById("loading");if(z.style.opacity=0,setTimeout(()=>z.remove(),700),Xt({type:"ready"}),L2.ready(),sr&&!Xe.has("fulldetail")&&kh(Oe),d0.ready(),ht&&Xe.get("off")){let T=new Set(Xe.get("off").split(","));if(T.has("post")&&F2(!1),T.has("mirror")&&(dt.noMirror=!0),T.has("shadow")&&(Ne.shadowMap.enabled=!1),T.has("meadow"))for(let{mesh:D}of Zo)D.visible=!1;T.has("tree")&&Oe.traverse(D=>{D.isMesh&&D.geometry.attributes._tree_id&&(D.visible=!1)}),T.has("water")&&zn&&(zn.visible=!1),console.info("off: "+[...T].join(", "))}if(is.loadAsync("./fish.glb?v="+kf).then(T=>{let D=null;T.scene.traverse(Q=>{Q.isMesh&&!D&&(D=Q)}),D&&as.leap.setModel(D)}).catch(T=>console.warn("fish.glb did not load; no fish leaps",T)),E){for(let T of E)Eo.has(T.o)&&(T.corners=T.positions.slice());Je.lightenPending=!0,Jp(E,{workerUrl:new URL("./simplify-worker.js?v="+jo,import.meta.url).href,ratio:.04,error:.4,fine:{errors:q5,moving:na.filter(T=>T.customDepthMaterial?.customProgramCacheKey?.()==="wood-depth-v346"||T===vt.mesh||T===vt.pending)}}).then(T=>{Je.mirrorFar=T;for(let D of E)D.o.userData.lod&&Cf.add(D.o),D.corners&&(Eo.levelsOf(D.o,D.corners),D.corners=null);console.info("mirror levels (desktop): "+T.map(D=>`${D[0]} ${D[1]} -> ${D[2]}`).join("; ")+` in ${T[0]?T[0][3]:0} ms`)},T=>console.warn("mirror levels failed; the mirror keeps every triangle",T)).finally(()=>{Je.lightenPending=!1})}let R=()=>{if(!ii)return;let T=mf(Oe,1500,Q=>b(Q)||ii.some(N=>N.o===Q)).filter(Q=>Q.geometry.attributes.position.array),D=vt.mesh?.userData.lod?[vt.mesh]:[];Xp([...ii,...hf([...T,...D])],{workerUrl:new URL("./simplify-worker.js?v="+jo,import.meta.url).href,each:Q=>{Q.o.userData.lod.fine&&s0.add(Q.o),Eo.has(Q.o)&&Eo.levelsOf(Q.o,Q.positions)}}).then(Q=>{Je.eyeLevels=Q,console.info("eye levels (phone): "+Q.map(N=>N.join(" ")).join("; ")+` in ${Q.ms} ms`)},Q=>console.warn("no eye levels; the near ones stay",Q))};if(kn?.length||R(),kn&&kn.length){Je.lightenPending=!0;let T=(vt.mesh||vt.pending)&&(vt.mesh||vt.pending).geometry;Yp(kn,I,{workerUrl:new URL("./simplify-worker.js?v="+jo,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([T])}).then(D=>{Je.lightened=D;for(let Q of kn)Q.userData.lod&&(sr.add(Q),Eo.levelsOf(Q));console.info("lightened (phone): "+D.map(Q=>`${Q[0]} ${Q[1]} -> ${Q[2]} near / ${Q[3]} far tris`).join("; ")+` in ${D[0]?D[0][4]:0} ms`)},D=>{console.warn("lightening failed; the phone keeps every triangle",D),ya(Oe,new Set([(vt.mesh||vt.pending)&&(vt.mesh||vt.pending).geometry]))}).finally(()=>{Je.lightenPending=!1,Je.lighten=performance.now(),R()})}if(un.readyAt||(un.readyAt=performance.now()),Fe){let T=new ao,D=new je,Q=new Yt;vt.seen=()=>{let N=vt.mesh;return!N||N.castShadow||!N.visible?!!N&&N.castShadow:(N.geometry.boundingSphere||N.geometry.computeBoundingSphere(),Q.copy(N.geometry.boundingSphere).applyMatrix4(N.matrixWorld),Q.radius+=1,D.multiplyMatrices(ze.projectionMatrix,ze.matrixWorldInverse),T.setFromProjectionMatrix(D),T.intersectsSphere(Q))}}Xe.get("tier")==="phone"&&hn.wholeLadder()})()},e=>{Fi(yf),console.error("island_world.glb failed to parse",e),tr("The island could not load.")});var _2=!0,Po=fp({renderer:Ne,samples:ht&&+Xe.get("msaa")||(Fe&&!Df?4:2),halfKuwahara:!1});g2=!0;XA(Po.target);ht&&(window.POST=Po);var L2=ap({renderer:Ne,scene:Oe,extraTextures:aa,build:jo,overlay:Xe.has("stats"),tier:()=>({memory:Fe,touch:document.body.classList.contains("touch"),applied:un.applied,ladderOn:un.on}),load:()=>Je,targets:()=>{let e=Ne.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...Po.targets()),zn){let n=zn.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return ls.light&&ls.light.shadow.map&&t.push({name:"shadow",w:ls.light.shadow.mapSize.x,h:ls.light.shadow.mapSize.y,bpp:8}),c0.cache&&t.push({name:"shadow cache",w:c0.cache.width,h:c0.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(co.on=!1);I2();function F2(e){_2=e}var{SUN:ls,placeSun:cy,setLiveLight:H2,updateShadowMapSize:ly,updateShadowUniforms:fy}=wp({scene:Oe,oilSun:Lt,plasterLive:Zt,visibleSunOn:zf,shadow:wt,knobs:dt}),c0=Ep({renderer:Ne,light:ls.light,knobs:dt});ht&&(window.SHADOW_CACHE=c0);{let e=Ne.shadowMap,t=e.render,n=oo,o=new ke,r=n.uBranch.value.map(()=>new ke);e.render=function(...a){if(!(Fe&&dt.shadowHold&&dt.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,a);let l=n.uFlutter.value,f=[gt.heave.value,gt.roll.value,gt.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((m,u)=>{r[u].copy(m),m.set(0,0)}),n.uFlutter.value=0,gt.heave.value=gt.roll.value=gt.pitch.value=0;try{return t.apply(this,a)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((m,u)=>m.copy(r[u])),n.uFlutter.value=l,[gt.heave.value,gt.roll.value,gt.pitch.value]=f}}}if(ht){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:$,MathUtils:Ct,camera:ze,FLY:mn,setCamMode:B2,restoreHero:Ff,LOOKAT:Lf,HOME_DROP:y2,postMat:Po.material,Wind:di,WIND:co,placeSun:cy,HORIZON:W5,applyHorizon:b2,COLLIDE:Dn,groundY:eo,windowVariants:wc,TERRAIN_PROFILE:fs,setPainterly:F2,setLiveLight:H2,VISIBLE_SUN:h0,BUILD:jo})}var Ay=document.getElementById("fps"),gf=0,vf=performance.now(),ra=performance.now(),oa=0,ci=0,ns=Rr;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{ra=performance.now()},{passive:!0});var s2=0,t0=performance.now(),xf=new $;function N2(){if(!Ue.door||Ue.state==="ready"||Ue.pending||Xe.has("nohouse"))return;ze.getWorldDirection(xf);let e=!1;for(let t of Ue.doors){let n=t.x-ze.position.x,o=t.z-ze.position.z,r=Math.hypot(n,o);r>30||Math.abs(ze.position.y-t.y)>3||(Ue.state==="idle"&&r<20&&Ue.prefetch(),r<4.5&&n*xf.x+o*xf.z>.35*r&&(e=!0))}Ue.byDoor=e,e?zr().show(Ue.state==="failed"?"try again":DA.in,()=>{mn.on||B2("fly"),dn.releaseMovement(),Ue.pending=!0,zr().show("0%",null),Ue.state==="failed"&&(Ue.state="idle"),Ue.load()}):zr().hide()}var o0=r1(Ne.getContext()),i2={position:new $,rotation:new Kt,projection:new je,w:0,h:0,remember(){this.position.copy(ze.position),this.rotation.copy(ze.quaternion),this.projection.copy(ze.projectionMatrix),this.w=Ne.domElement.width,this.h=Ne.domElement.height},unchanged(){return this.w===Ne.domElement.width&&this.h===Ne.domElement.height&&this.position.distanceToSquared(ze.position)<1e-8&&1-Math.abs(this.rotation.dot(ze.quaternion))<1e-10&&this.projection.equals(ze.projectionMatrix)}};Ne.setAnimationLoop(e=>{if(!Je.ready)return;let t=window.SCROLL;if(t?.busy&&(ra=performance.now(),t.inside)){ci=oa=0,t0=ra,t.frame(e);return}let n=o0.ready(),o=performance.now(),r=Ue.pending&&Ue.state==="loading";if(r&&(zr().show(Math.min(99,Math.round(100*Ue.progress))+"%",null),(!n||!hn.resizePending)&&i2.unchanged()&&(o0.slow||Ue.view?.covered(ze)))){ci=oa=0,t0=o;return}dn.active()&&(ra=o);let a=!(to&&to.busy)&&o-ra>(ns?2e4:2e3),l=dt.dragFps!==!1&&o-ra<400,m=a&&window.HOUSE_WALK?.cat?.inAction()?ns?1e3/30:1e3/60:ns?1e3/20:1e3/30,u=r?1e3/12:a?m:ns&&!l?1e3/30:0;if(ht&&(window.__rest={idle:a,minInterval:u,sinceInput:Math.round(o-ra),touch:ns}),e>0||(e=o),u||(oa=0),u){if(e<oa-4)return;oa=e-oa>u?e+u:oa+u}let A=performance.now(),c=ci?e-ci:A-t0;ci=e;let s=c/1e3,h=Math.min(s,a?1/15:1/30),d=Math.min(s,.1);un.on&&un.readyAt&&A-un.readyAt>3e3&&!a&&!r&&hn.tierStep(c,A,ns?40:20),un.readyAt&&L2.frame(c),t0=A,co.on&&(s2+=h,di.step(h),io.step(h),oo.step(h),vt.step(h)),co.t.value=s2,lr.update(d),as.update(d),f0.update(d),n&&P2(),to&&to.busy?to.tick(d):(mn.on?S2(d):M2(d),N2(),ia.tick(d)),l0.update(ze.position,A/1e3),A-vf>=500&&(Ay.textContent=`${Math.round(gf*1e3/(A-vf))} fps \xB7 wind ${di.U.toFixed(1)} m/s`,gf=0,vf=A),!mn.on&&!(to&&to.busy)&&(_f.update(),C2(null)),to&&to.near(ze.position),n&&(gf++,Uf(e),t?.busy&&t.after(h),Ue.state==="loading"||Ue.state==="idle"&&Ue.byDoor?(i2.remember(),o0.submitted()):o0.clear())});var n0=!0,c2=-1,l2=0,Rf=0;function P2(){hn.resizeForFrame()&&(ze.aspect=innerWidth/innerHeight,mn.fov0=E2(ze.aspect),to?.busy||(ze.fov=mn.fov0),b2())}function Uf(e=performance.now()){hn.resizePending&&P2(),window.HOUSE_WALK?.cat?.advance(e),Rf++;let t=.5*Ne.domElement.height*Math.abs(ze.projectionMatrix.elements[5]),n=As.update(Math.hypot(ze.position.x-oo.cx,ze.position.z-oo.cz),t);if(As.main(),Fe){a0.update(ze);let f=sr.update(ze),m=performance.now();(dt.shadowHold&&dt.shadowEveryFrame!==!0?f||Math.abs(n-c2)>.05||m-l2>4e3:dt.shadowEveryFrame!==!1||(Rf&1)===1)&&(n0=!0,c2=n,l2=m),Ne.shadowMap.autoUpdate=!1,Ne.shadowMap.needsUpdate=n0,n0=!1}Mr.update(ze)&&(n0=!0),dt.eyeLevel!==!1&&(Cf||s0)?.eye(ze,t,dt.eyePx),If.update(ze),r0.update(ze);for(let f of li)f.update(ze);Ai&&Ai.updateCamera(ze,Qr.level,to?.busy,to&&Ht.SEAT),ly(),fy(),wh(co.t.value),u0.value=dt.lodOff?0:1,dt.mirrorKeep!==void 0&&(Wf.value=dt.mirrorKeep),Q0(ze,1,u0.value>=.5,dt.lodRangeOff),Of.update(ze),ss?.update(ze,Ne);let o=window.HOUSE_WALK,r=(o?o.byClosedWall:Ue.byDoor)&&dt.doorView!==!1&&Ue.view,a=dt.roomView!==!1&&o?.windows,l=to?.seated&&!Fe&&Ne.shadowMap.autoUpdate&&dt.bankShadows!==!1&&bp(ze,Lt.value,oo);try{if(l)for(let m of Qf)m.castShadow&&(pf.push(m),m.castShadow=!1);let f=dt.sightLines===!1?null:bf;r&&r.begin(ze,zn,Zo,li,f),a&&a.begin(ze,o.doors,Ne.shadowMap,Mo,zn,Zo,li,dt.roomInMirror?null:ln,dt.roomRanges!==!1,f,Ue.view,dt.storeys!==!1?o.storeys:null),dt.turfCut!==!1&&ss?.cut(v2(ze)),_2?Po.render(Oe,ze,dt):Ne.render(Oe,ze)}finally{for(;pf.length;)pf.pop().castShadow=!0;P5(),a&&a.end(),r&&r.end()}}window.RENDER_ONCE=Uf;ht&&(window.BODIES=Eo);window.STEP=e=>{mn.on?S2(e):M2(e),N2()};window.HOUSE=Ue;f2();
