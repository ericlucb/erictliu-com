import{A as La,B as Fa,C as Pi,D as an,E as F0,F as H0,G as Gi,H as OA,I as qA,J as Wi,K as VA,L as KA,M as YA,N as N0,O as jA,P as JA,Q as Ui,T as XA,Y as $A,_ as ZA,a as Kn,aa as P0,b as xt,ba as e1,c as LA,ca as t1,d as Or,da as o1,ea as n1,fa as r1,g as ge,ga as a1,h as Ct,i as qr,ia as Ha,j as FA,ja as G0,ka as Oi,l as Co,la as W0,ma as s1,n as Yo,na as i1,o as Ao,oa as qi,p as Mn,pa as c1,qa as Vi,t as Fi,u as Qn,v as HA,w as Hi,x as NA,y as PA,z as br}from"./chunk-RXX5NU5R.js";import{a as Ni,b as _0,c as GA,d as L0,e as WA,f as UA}from"./chunk-HOPYS33Z.js";import{$ as mA,A as Do,Ab as Li,B as Ta,Ba as yA,Bb as Vn,C as xr,Ca as zt,Cb as TA,D as nA,Da as ki,E as rA,Ea as Ti,F as aA,Fa as po,Fb as DA,G as sA,Ga as zo,H as iA,Hb as zA,I as cA,Ia as wA,J as lA,Ja as Di,K as fA,Ka as Ur,Kb as D0,L as Q0,La as Ot,Lb as _A,M as AA,Ma as EA,Mb as z0,Na as bA,Nb as Xe,Oa as za,Pa as BA,Qa as qn,S as Wr,T as yr,U as mo,Ua as Ko,V as uA,W as dA,X as hA,Ya as IA,Z as Qi,Za as CA,_ as R0,a as Nr,aa as Rt,b as Pr,ba as Fe,bb as SA,c as Yf,ca as wr,cb as k0,d as jf,db as MA,eb as QA,f as M0,fa as vt,fb as zi,g as ct,ga as Er,gb as RA,h as Jf,ha as pA,i as Xf,ia as eo,ib as _i,j as $f,ja as j,jb as jt,k as Zf,ka as pt,kb as T0,l as eA,la as Ut,m as tA,ma as Ri,n as Rs,na as tt,o as Un,ob as _a,pa as Da,q as On,qa as lt,sa as ft,t as Wt,ta as gA,ua as Ne,v as Mi,va as vA,w as fo,wa as xA,x as oA,xa as De,y as Gr,ya as ot,z as rn,za as Ie,zb as kA}from"./chunk-URGGDP5H.js";import"./chunk-WOT6VMZA.js";function l1(e,t,n=!0){let o=e.geometry,s=o.attributes._flower_root,i=o.index;if(!s||!i)return null;let a=[],l=[],h=new Map,u=o.attributes.position,A=new j;for(let w=0;w<i.count;w+=3){let b=i.getX(w),v=Math.floor(s.getX(b)/12)*128+Math.floor(s.getZ(b)/12),E=h.get(v);E||(E={box:new pt,indices:[],ordinal:[],far:[],starts:[]},h.set(v,E));let B=t?.get(b);if(B){for(let r=0;r<B.length;r+=3)l.push(w),E.starts.push(w);E.far.push(...B),a.push(...B)}E.ordinal.push(w);for(let r=w;r<w+3;r++){let y=i.getX(r);E.box.expandByPoint(A.fromBufferAttribute(u,y)),E.indices.push(y)}}if(h.size<2)return null;let f=a.length?Uint32Array.from(l):null;f&&o.setIndex(new Ne(new i.array.constructor(a),1));let c=e.matrixWorld.getMaxScaleOnAxis(),m=[];for(let[w,b]of h){let v=new ot;for(let[I,S]of Object.entries(o.attributes))v.setAttribute(I,S);let E=b.indices.length,B=new i.array.constructor(E+b.far.length);B.set(b.indices),B.set(b.far,E),v.setIndex(new Ne(B,1)),v.setDrawRange(0,E),v.boundingBox=b.box,v.boundingSphere=b.box.getBoundingSphere(new Ut);let r=b.box.clone().applyMatrix4(e.matrixWorld).getSize(A);v.boundingSphere.radius=(r.length()*.5+.52)/c;let y=new Ie(v,e.material);y.name=e.name+"_field_"+w,y.position.copy(e.position),y.quaternion.copy(e.quaternion),y.scale.copy(e.scale),y.updateMatrix(),y.matrixAutoUpdate=!1,y.customDepthMaterial=e.customDepthMaterial,y.castShadow=e.castShadow,y.receiveShadow=e.receiveShadow,y.renderOrder=e.renderOrder,y.userData=e.userData,e.parent.add(y);let x=b.box.clone().applyMatrix4(e.matrixWorld);m.push({mesh:y,ordinal:Uint32Array.from(b.ordinal),offset:E,region:x,far:b.starts.length?Uint32Array.from(b.starts):null,small:!1})}o.boundingSphere||o.computeBoundingSphere();let d=o.boundingSphere.clone().applyMatrix4(e.matrixWorld);function g(w,b){let v=0,E=w.length;for(;v<E;){let B=v+E>>>1;w[B]<b?v=B+1:E=B}return v*3}function p(w){let b=n?o.drawRange.count:1/0,v=w.position.distanceTo(d.center)>d.radius+21;e.visible=v,v&&f&&o.setDrawRange(0,g(f,b));for(let E of m){let{mesh:B,ordinal:r,offset:y,region:x,far:I}=E;if(v){E.small=!!I,B.visible=!1;continue}E.small=I&&x.distanceToPoint(w.position)>(n?E.small?10:13:E.small?15:19);let S=g(E.small?I:r,b);B.geometry.setDrawRange(E.small?y:0,S),B.visible=S!==0}}return{meshes:m.map(w=>w.mesh),update:p}}var ks=2*Math.PI,{sin:sn,cos:Na}=Math,Vr=e=>e-Math.floor(e),Pa=e=>Math.min(1,Math.max(0,e));function V2(e){let t=atob(e),n=new Uint8Array(t.length);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);let o=new Float32Array(n.buffer),s=[];for(let i=0;i<o.length;i+=8)s.push({x:o[i],y:o[i+1],z:o[i+2],n:o[i+3],dx:o[i+4],h:o[i+5],dz:o[i+6],yellow:o[i+7]<0?void 0:o[i+7]>0});return s}async function f1(e,t){let n=e.geometry;if(!n.userData.plants)return!1;let o=new Map,s=V2(n.userData.plants),i=new j,a=e.matrixWorld.clone().invert(),l=s.length*86,h=new Float32Array(l*3),u=new Float32Array(l*3),A=new Uint16Array(l*2),f=new Uint16Array(l),c=new Uint8Array(l),m=new Uint8Array(l),d=new Uint8Array(l),g=new Uint32Array(s.length*3*80),p=0,w=0,b=0;function v(B,r,y){g[w++]=B,g[w++]=r,g[w++]=y}for(let B of s){let te=function(ne,xe,Ae,Qe,K,fe,be,Te){let Re=p++;return i.set(ne,xe,Ae).applyMatrix4(a),h[Re*3]=i.x,h[Re*3+1]=i.y,h[Re*3+2]=i.z,u[Re*3]=r,u[Re*3+1]=y,u[Re*3+2]=x,A[2*Re]=Math.round(65535*Pa(fe)),A[2*Re+1]=Math.round(65535*Pa(be)),f[Re]=Math.round(65535*Pa(Qe)),c[Re]=K,d[Re]=F,m[Re]=Math.round(255*Pa(Te/1.5)),Re},$=function(ne,xe,Ae,Qe,K){let fe=te(ne,xe,Ae,Qe,0,0,K,.74);te(ne,xe,Ae,Qe,0,1,K,1.08),Z>=0&&(v(Z,Z+1,fe),v(fe,Z+1,fe+1)),(K===0||K===.61||K===.95||K===1)&&oe.push(fe),Z=fe},ve=function(ne,xe,Ae,Qe,K,fe,be,Te){let Re=Na(ne),nt=sn(ne),We=xe*Re-Ae*nt,et=xe*nt+Ae*Re,de=We*he+Qe*ue;return te(V+W*(M*de-z*et),O+W*(Qe*he-We*ue),Y+W*(z*de+M*et),1,K,fe,be,Te)};b&&!(b%32)&&await t(),b++;let{x:r,y,z:x}=B,I=Vr(sn(21.92*r+43.17*x)*31415.926),S=Vr(I*23.47),R=Vr(I*137.16),k=Vr(I*317.13)*ks,M=Na(k),z=sn(k),C=sn(1.13*r+.62*x)*sn(.84*x-.45*r),Q=I<.1+.15*Math.max(0,C)?3:I>.96+.1*Math.min(0,C)?4:B.yellow??S>.5?2:1,T=Q===4,L=Q===2,H=Q===3,D=B.n&&B.h/B.n>.13&&B.h/B.n<.65,P=(D?B.h/B.n:.32+.1*S)*(.96+.28*(R-.42)+.068*C+(T?.19:L?-.04:H?-.08:0)),W=(.046+.018*S)*Pa(P*3.8+.14)*(T?.66:H?.77:L?.87:1),F=Math.round(255*Pa(P*2.45)),N=D?Math.min(.76,.57*P/Math.max(.001,Math.hypot(B.dx,B.dz)/B.n)):0,G=D?B.dx*N/B.n:.07*M,U=D?B.dz*N/B.n:.07*z,q=(T?.07:.022)+.012*S,V=r+G+M*q,O=y+P,Y=x+U+z*q,ee=p,ae=[],oe=[];o.set(ee,ae);let Z=-1;for(let ne of[0,.32,.61,.82]){let xe=ne*ne,Ae=ne*(1.16-.16*ne),Qe=T?.028*xe:q*xe,K=r+G*Ae+M*Qe,fe=y+ne*P,be=x+U*Ae+z*Qe;if($(K,fe,be,xe,ne),ne===0||ne>.7)continue;let Te=k+(ne<.5?2.56:-.42)+R*.8,Re=Na(Te),nt=sn(Te),We=(ne<.5?.096:.072)*(.71+.49*S),et=(mt,dt,Pt,At)=>te(K+(Re*mt-nt*dt)*We,fe+Pt*We,be+(nt*mt+Re*dt)*We,xe,6,.5+dt*1.98,mt,At),de=et(0,0,0,.67),Pe=et(.51,-.24,.37,.87),Ge=et(.52,0,.31,1.18),rt=et(.55,.22,.4,.74),Ve=et(1,0,.73+R*.19,1.21);ae.push(de,Pe,Ve,de,Ve,rt),v(de,Pe,Ge),v(de,Ge,rt),v(Pe,Ve,Ge),v(Ge,Ve,rt)}T&&($(V-.073*M,O+.002,Y-.073*z,.86,.91),$(V-.046*M,O+.026,Y-.046*z,.96,.95),$(V-.022*M,O+.014,Y-.022*z,.995,.98)),$(V,O,Y,1,1);for(let ne=1;ne<oe.length;ne++){let xe=oe[ne-1],Ae=oe[ne];ae.push(xe,xe+1,Ae,Ae,xe+1,Ae+1)}let me=T?1.85+.28*S:.108+.5*Vr(I*52.1),he=Na(me),ue=sn(me),le=ve(0,0,0,-.145,7,.5,0,.68),Me=p;for(let ne=0;ne<5;ne++)ve(ne*ks/5,.306,0,.066,7,ne/4,1,.89+.19*sn(ne*3+k));for(let ne=0;ne<5;ne++)v(le,Me+ne,Me+(ne+1)%5);let ze=T||L||H?5:8,ke=T?1.25:L?.71:H?.28:.31+.12*R,se=ve(0,0,0,0,Q,.5,0,.73),pe=[];for(let ne=0;ne<ze;ne++){let xe=I*ks+ks*ne/ze,Ae=.91+.167*Vr(I*27+9.13*ne),Qe=(H?.335:T?.548:L?.5:.271)*Ae,K=ke*(.77+.47*Vr(ne*4.31+17*I)),fe=.99+.161*Na(xe+k-.45)+.103*sn(ne*71.3+I),be=(Pe,Ge,rt,Ve)=>ve(xe,Pe*Ae,Ge*Qe,rt,Q,.5+.5*Ge,Pe,Ve*fe),Te=be(.43,-.89,.39*K,.85),Re=be(.45,.91,.42*K,.98),nt=be(.748,-1,.8*K+.09,1.12),We=be(.787,.98,.82*K+.073,.96),et=be(.96,-.491,K+.032,1.18),de=be(1,.4,.906*K,1.02);if(pe.push(nt,de),L||T){let Pe=be(.591,0,.34*K,.81);v(se,Te,Pe),v(se,Pe,Re),v(Te,nt,Pe),v(nt,et,Pe),v(Pe,et,de),v(Pe,de,We),v(Pe,We,Re)}else v(se,Te,Re),v(Te,nt,et),v(Te,et,Re),v(Re,et,de),v(Re,de,We)}for(let ne=0;ne<pe.length;ne++)ae.push(se,pe[ne],pe[(ne+1)%pe.length]);let re=ve(0,0,0,0,5,.5,.5,.48),ie=ve(0,0,0,T?.53:L?.302:.244,5,.5,.5,1.19),Ce=p,Se=T?5:L?6:8,Be=T?.107:L?.163:.193+.022*S,Le=T?.344:L?.192:.122;for(let ne=0;ne<Se;ne++){let xe=ks*ne/Se;ve(xe,Be,0,Le+.025*(ne%2),5,.5+.5*Na(xe),.5+.5*sn(xe),.89+.137*sn(xe))}for(let ne=0;ne<Se;ne++){let xe=Ce+ne,Ae=Ce+(ne+1)%Se;v(ie,xe,Ae),v(re,Ae,xe)}}if(p>l||w>g.length)throw Error("Flower field exceeded its bounds");let E=(B,r,y,x=!1)=>n.setAttribute(B,new Ne(r.subarray(0,p*y),y,x));return E("position",h,3),E("_flower_root",u,3),E("uv",A,2,!0),E("_flower_flex",f,1,!0),E("flowerForm",c,1),E("flowerWind",d,1,!0),E("flowerTone",m,1,!0),n.deleteAttribute("normal"),n.setIndex(new Ne(p<=65535?Uint16Array.from(g.subarray(0,w)):g.subarray(0,w),1)),n.computeBoundingBox(),n.computeBoundingSphere(),o}var A1=`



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
`;var K2=.35,Y2=.7,Ts={top:7.75,fall:.812,ridge:-3.52};function j2(e=0){let t=K2+e,[n,o]=xt.x,[s,i]=xt.z,a=Math.SQRT1_2,l=Math.hypot(1,Ts.fall),h=[[1,0,0,o-t],[-1,0,0,-n-t],[0,0,1,i-t],[0,0,-1,-s-t],[0,-1,0,-.05]];for(let u of[1,-1])for(let A of[1,-1]){let f=u>0?o-t:n+t,c=A>0?i-t:s+t;h.push([u*a,0,A*a,a*(u*f+A*c-Y2)])}for(let u of[1,-1])h.push([0,1/l,u*Ts.fall/l,(Ts.top-1.3*e+u*Ts.fall*Ts.ridge)/l]);return h}var J2=.55;function Ds(e,t=0){let n=t?null:Ds(e,J2),o=new wr().setFromMatrix4(e),s=new j().setFromMatrixPosition(e),i=new j,a=j2(t).map(([w,b,v,E])=>(i.set(w,b,v).applyMatrix3(o),[i.x,i.y,i.z,E+i.dot(s)])),l=a.length,h=new Float64Array(l),u=Float64Array.from(a.flat()),A=e.clone().invert(),f=0,c=0,m=0;function d(w){if(i.copy(w).applyMatrix4(A),i.x>xt.x[0]-.1&&i.x<xt.x[1]+.1&&i.z>xt.z[0]-.1&&i.z<xt.z[1]+.1)return!1;n?.from(w),f=w.x,c=w.y,m=w.z;for(let b=0;b<l;b++)h[b]=a[b][0]*f+a[b][1]*c+a[b][2]*m-a[b][3];return!0}function g(w,b,v){let E=0,B=1;for(let r=0,y=0;r<l;r++,y+=4){let x=h[r],I=u[y]*w+u[y+1]*b+u[y+2]*v-u[y+3];if(x>0){if(I>=0)return!1;let S=x/(x-I);S>E&&(E=S)}else if(I>0){let S=x/(x-I);S<B&&(B=S)}if(E>=B)return!1}return!0}function p({min:w,max:b}){if(!g((w.x+b.x)/2,(w.y+b.y)/2,(w.z+b.z)/2))return!1;for(let v=0;v<8;v++)if(!g(v&1?b.x:w.x,v&2?b.y:w.y,v&4?b.z:w.z))return!1;return!0}return{from:d,hides:p,through:g,solid:!0,self:n}}var{cos:Ki,sin:Ga,abs:u1,PI:X2}=Math,Yn=-1.921;function d1(e,t,n){function l(A,f,c,m,d,g,p=.004){let w=ge(...A),b=ge(...f).sub(w),v=b.length();b.normalize();let E=(u1(b.y)>.92?ge(0,0,1):ge(0,1,0)).cross(b).normalize(),B=b.clone().cross(E),r=c/2,y=m/2,x=p,I=[[-r,-y+x],[-r+x,-y],[r-x,-y],[r,-y+x],[r,y-x],[r-x,y],[-r+x,y],[-r,y-x]],S=Ga(8*g)*.246,R=Ki(7*g)*.726,k=(z,C)=>{let[Q,T]=I[C%8],L=w.clone().addScaledVector(b,v*z).addScaledVector(E,Q).addScaledVector(B,T),H=L.z<.798?.63:1,D=.53+.29*(1+T/y)+.18*u1(Q)/r+.06*Ki(g);return t(L,d,H*D,v*(z-.5)+S,R+.73*T+.64*Q,-42,g)},M=e.mark().vertex;for(let z=0;z<8;z++)k(0,z),k(1,z);for(let z=0;z<8;z++){let C=M+z*2,Q=M+(z+1)%8*2;e.face(C,Q,C+1,Q+1,!1),z>0&&z<7&&(e.face(M,Q,C,void 0,!1),e.face(M+1,C+1,Q+1,void 0,!1))}for(let z=0;z<16;z+=4){let C=M+z,Q=M+(z+4)%16;e.farFace(C,Q,C+1,Q+1)}e.farFace(M,M+12,M+4,M+8),e.farFace(M+1,M+5,M+13,M+9)}function h(A,f,c,m){e.grid(3,8,(d,g)=>{let p=Ct*d,w=m*(1-.93*g*g*g),b=ge(A+w*Ki(p),f+w*Ga(p),c+m*(1.71*g-1.56*g*g)-.001);t(b,g===1?5650464:g>0?13215074:5390387,.95+.31*Ga(p))},!1)}let u=Yn;for(let A of[-1,1]){let f=u+A*.322;l([f,.239,.746],[f,.436,.746],.049,.093,6571570,2),l([f,.386,.738],[f,.386,1.062],.062,.034,7557691,5),l([f,.267,.77],[f,.379,.997],.041,.036,7557691,6),h(f,.252,.793,.007)}l([u-.482,.413,.888],[u+.482,.413,.888],.328,.028,7557691,4),l([u-.478,.504,.769],[u+.478,.504,.769],.031,.153,6571570,1);for(let A of[-1,1]){let f=u+A*.474;l([f,.497,.747],[f,.497,1.023],.036,.177,8476727,A+4),l([f,.59,.74],[f,.59,1.028],.058,.03,9727815,A+7)}l([u-.492,.459,1.038],[u+.492,.459,1.038],.038,.084,8476727,3),l([u-.492,.544,1.038],[u+.492,.544,1.038],.038,.084,8476727,6),l([u-.5,.421,1.042],[u+.5,.421,1.042],.049,.021,6767919,8),l([u-.512,.59,1.043],[u+.512,.59,1.043],.058,.03,9727815,7);for(let A of[-1,1])for(let f of[.461,.536])h(u+A*.466,f,1.057,.006);e.grid(5,21,(A,f)=>{let c=.562+.008*Ga(X2*f)+.004*Ga(27*A+4*f)+.003*Ki(28*f+A),m=ge(u+(A-.5)*.932,c,1.026-.247*f);t(m,n(4732704,6309936,f),.64+.18*Ga(13*A+6*f),2*A-1,f,-85,0)},[3,2])}var{cos:st,sin:Ue,abs:Yi,PI:go}=Math,$2=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],U0=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],Z2=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function Wa(e,t,n,o){return s=>{let i=1-s;return e.clone().multiplyScalar(i*i*i).addScaledVector(t,3*i*i*s).addScaledVector(n,3*i*s*s).addScaledVector(o,s*s*s)}}function h1(e,t=[]){let n=[],o=new lt,s=new lt,i=[{vertex:0,near:0,far:0}],a=(v,E,B)=>o.set(v).lerp(s.set(E),B),l=ge(0,0,0),h=0,u=0;function A(v,E,B=1,r=0,y=0,x=0,I=0){let S=e.point(l.set(v.x+h,v.y-u,v.z),E,B);return n.push(Math.round(127*r),Math.round(127*y),x,Math.round(125*Ue(I*19.3))),S}function f(v,E,B,r,y){let x,I,S;e.grid(r,4,(R,k,M)=>{if(!M){x=v(k);let T=v(k+.001).sub(v(k-.001)).normalize();I=T.clone().cross(ge(1,0,.47)).normalize(),S=T.cross(I)}let z=Ct*R,C=E+(B-E)*k,Q=x.clone().addScaledVector(I,C*st(z)).addScaledVector(S,C*Ue(z));A(Q,a(4608817,9349972,k),.86+.26*st(z+.5),2*R-1,k,0,y)},[1,r>7?4:3])}function c(v,E,B,r,y,x,I=!1){let S=st(E),R=Ue(E),k=.59*Ue(x*7),M=Ue(x*3.4)>.26,z=I?M?5276754:9675598:M?7379288:10990417,C=I?4:B>.105?7:5,Q=I?2:4;e.grid(C,Q,(T,L)=>{let H=2*T-1,D=Yi(H),_=Ue(go*(.005+.99*L)),P=.96+.046*Ue(L*27+x)+.043*Ue(L*35+H),W=I?1+.13*Ue(11*L+x)+.086*st(7*L):1,F=r*W*_**(I?.62:.86)*(.54+.97*L)*H*P,N=L*B,G=.218*B*Ue(x*4)*L*L,U=k+.53*Ue(x*6+.7)*L+.128*Ue(7*L+x),q=F*st(U)+G,V=y*L+B*(.26*Ue(L*go*.97)-.095*L*L)+F*Ue(U)+r*_*(.163*D+.132*Ue(L*8+x)*H),O=v.clone().add(ge(S*N-R*q,V,R*N+S*q));O.z=Math.max(.818,O.z);let Y=M?1129520:1327920,te=(.192+.73*L)*(.93+.15*Ue(x)),ee=.61+.28*L+.23*st(E),ae=(I?.98:1.06)*ee*(1-.22*H+.14*D+.09*Ue(L*7+x))*(.58+.51*Math.min(1,Math.max(0,(O.y-.54)*6.9)));A(O,a(Y,z,te),ae,H,L,42,x)},[Q,Math.ceil(C/2)])}function m(v,E,B){let[r,y,x,I,S,R,k,M,z,C]=v,Q=C>1,T=ge(Yn+r,y,x),L=ge(I,S,R).normalize(),H=ge(0,1,0).cross(L).normalize(),D=L.clone().cross(H),_=O=>H.clone().multiplyScalar(st(O)).addScaledVector(D,Ue(O)),P=(O,Y,te)=>T.clone().addScaledVector(L,k*Y).addScaledVector(_(O),k*te),W=B*3.81,F=E.clone().lerp(T,.43).add(ge(.03*Ue(B),.024,-.019*st(B*4))),N=Wa(E,F,P(0,-1.06,0),T);f(N,.0039,.0027,8,B);let G=Math.atan2(x-E.z,Yn+r-E.x);for(let O=0;O<(Q?1:3);O++){let Y=.229+O*.176+.026*Ue(B),te=.096+.021*st(B*7+O)-.017*O,ee=G+(O%2?1:-1)*(1.14+.45*st(B+O));c(N(Y),ee,te,te*(.298-.022*O),.034-.005*O+.022*st(B*6+O),B+2.16*O)}for(let O=0;O<5;O++){let Y=W+O*Ct/5,te=_(Y-go/2);e.grid(4,2,(ee,ae)=>{let oe=2*ee-1,Z=-.195+.255*ae+(Q?.56*ae*ae:-.082*ae*ae),$=.036+(Q?.388:.516)*Ue(ae*1.78),me=P(Y,Z,$).addScaledVector(te,k*.15*oe*(.04+Ue(ae*go)));A(me,a(3167288,9083457,ae),ee===.5?1.14:.81,oe,ae,0,Y)},!1)}let[U,q,V]=$2[M];for(let O=0;O<z;O++){let Y=W+2.49*O,te=W+O*Ct/z+.078*st(Y*6),ee=_(te-go/2),ae=_(te),oe=.973+.064*st(Y*3),Z=(Q?.317:Ue(go/z)*.99)*(.94+.14*Ue(Y*7)),$=C+.11*Ue(Y*4)+.103*(O%2),me=.129*st(Y*5);e.grid(Q?4:8,Q?4:8,(he,ue)=>{let ve=2*he-1,le=Yi(ve),Me=ve*ve,ze=Z*(.049+Ue(go*(.009+.958*ue))**.59)*(.61+.798*ue),ke=ue*ue*ue,se=.045*(1-le)**3,pe=.021*st(ve*6+Y)+.011*Ue(ve*14+Y*4)-se,re=.038+oe*ue+ke*(pe-.044*Me),ie=.012+ue*(.14+$*ue)+ke*(me+.063*Ue(ve*6+Y)-.19)+Me*ze*(.33+.14*st(Y))+.119*ze*ve*(Ue(Y*8)+.61)+.011*ue*Ue(9*ve+Y*3);Q&&(re=.032+.38*Ue(2.55*ue),ie=.012+ue*1.04-.079*ke*Me);let Ce=T.clone().addScaledVector(ae,k*re).addScaledVector(ee,k*ze*ve).addScaledVector(L,k*ie),Se=ue<.5?a(U,q,Math.min(1,2.3*ue)):a(q,V,2*ue-1),Be=(.86+.052*ue+.081*st(te))*(.96+.129*ve+.087*st(2*go*ve+Y)*ue-.172*le**4);A(Ce,Se,Be,ve,ue,85,Y)},Q?[2,2]:[4,3])}if(Q){e.grid(3,8,(O,Y)=>{let te=P(O*Ct,.788+.279*Y,.245*st(go*.5*Y));A(te,a(U,q,Y),.69+.26*Y)},[2,3]);return}e.grid(4,12,(O,Y)=>{let te=O*Ct,ee=P(te,.026+.172*Ue(go*.5*Y),.186*st(go*.5*Y));A(ee,a(9782044,M===0?16761134:16230950,Y),.76+.42*Y+.12*Ue(te),2*O-1,Y,127,W)},[3,2]);for(let O=0;O<15;O++){let Y=W+O*Ct/15+.066*Ue(O*7),te=.029+.008*st(Y*8),ee=P(Y,.145+.044*Ue(Y*7),.234+.035*st(Y*7+W)),ae=P(Y,.032,.14),oe=_(Y-go/2),Z=ee.clone().addScaledVector(L,k*.034),$=ee.clone().addScaledVector(L,-k*.034),me=A(ae.clone().addScaledVector(oe,-k*.013),11883814),he=A(ae.clone().addScaledVector(oe,k*.013),11883814),ue=A(ee.clone().addScaledVector(oe,-k*.013),16766055),ve=A(ee.clone().addScaledVector(oe,k*.013),16766055);e.face(me,he,ue,ve,!1);let le=A(Z,16772225,1.34),Me=A($,12938258),ze=O%3===1?16759848:16765510;for(let ke=0;ke<4;ke++)A(ee.clone().addScaledVector(_(Y+ke*go/2),te*k),ze,.98+.14*Ue(Y+ke));for(let ke=0;ke<4;ke++){let se=Me+1+ke,pe=Me+1+(ke+1)%4;e.face(se,pe,le,void 0,!1),e.face(pe,se,Me,void 0,!1)}}}function d(v,E,B){let[r,y,x]=E,I=Math.atan2(x,r),S=ge(v.x+r,y,v.z+x),R=Wa(v,v.clone().add(ge(.065*r,.104,.017)),S.clone().add(ge(-.36*r,.027,-.26*x)),S);f(R,.004,.0021,5,B);for(let k=0;k<6;k++){let M=k*2.4+B,z=k>>1,C=.387+.227*z+.037*(k%2),Q=.113+.023*st(M)-.009*z,T=.052-.011*z+.038*Ue(4*M),L=I+(k%2?1:-1)*(.765+.481*st(M)+.26*z)+.298*Ue(B);c(R(C),L,Q,Q*(.287+.059*st(3*M)),T,M)}c(S,I+.132*Ue(B),.097+.028*Ue(B*8),.03,.016+.027*st(B),B)}function g(v){for(let{x:B,z:r,seed:y,shoots:x,heads:I,buds:S}of v){i.push(e.mark());let R=ge(Yn+B,.541,r),k=Wa(R,ge(R.x,.584,r+.011),ge(R.x-.025*Ue(y),.617,r),ge(R.x+.025*st(y),.655,r+.026));f(k,.0061,.0042,5,y);for(let M=0;M<x.length;M++){let z=y+M*.896,C=R.clone().add(ge(.043*st(z*3),0,.048*Ue(z)));d(C,x[M],z)}for(let M=0;M<S.length;M++)m([...S[M],5,1.18],k(.46+M*.16),y+2.35+M);for(let M=0;M<I.length;M++)m(I[M],k(.52+.148*M),y+.91*M)}for(let B=0;B<8;B++){let r=B*2.48+(v===U0?.9:1.8),y=ge(Yn-.397+.112*B,.548,.969+.019*Ue(r)),x=y.clone().add(ge(.026*st(r),.097+.025*Ue(r*23),.051)),I=Wa(y,y.clone().add(ge(0,.059,.01)),x.clone().add(ge(.021,0,-.03)),x);f(I,.0029,.0023,4,r);for(let S=0;S<5;S++){let R=r+S*2.379;c(I(.641+.089*S),1.57+2.49*st(R),.096+.022*Ue(R),.032,.017+.013*st(R*3),R,!0)}}i.push(e.mark());let E=v===U0?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[B,r,y,x]of E){let I=ge(Yn+B,.548,.951),S=ge(I.x+.332*y,.623,1.094),R=Wa(I,I.clone().add(ge(.014,.151,.061)),S.clone().add(ge(-.005,.046,0)),S),k=ge(I.x+y,r,1.104+.021*st(x)),M=Wa(S,S.clone().add(ge(.017,.48*(r-.623),.021)),k.clone().add(ge(.035*Ue(x),.031,.013)),k);f(R,.003,.0026,6,x),f(M,.0026,.0013,6,x);for(let C=0;C<3;C++){let Q=x+2.4*C;c(R(.31+.189*C),1.57+Ue(Q),.094+.019*Ue(Q),.033,.006+.026*st(Q),Q)}let z=Math.ceil((.66-r)*29);for(let C=0;C<=z;C++){let Q=C/z,T=M(Q),L=x+3.71*C,H=(.054+.014*st(L))*(1-.32*Q),D=C===z?.21*Ue(L):(C%2?1:-1)*(.794+.35*Ue(L)),_=-.143+.63*st(L*3);e.grid(5,4,(P,W)=>{let F=2*P-1,N=F*.413*H*Ue(go*(.005+.99*W))**.66*(1.36-.767*W),G=H*W-.29*Yi(N),U=ge(T.x+Ue(D)*G+st(D)*N,T.y-st(D)*G+Ue(D)*N,T.z+.28*H*Ue(go*W)+.24*Yi(N)+_*N+.25*G),V=C>=z-2?10795347:st(L)>.49?7442767:6133577;A(U,a(1654311,V,.36+.63*W),.834-.197*F+.127*Ue(L*7),F,W,42,L)},[4,3])}}d1(e,A,a)}g(U0),h=5.838-Yn,u=.043,g(Z2);let p=e.finish("Kitchen wildflowers"),w=p.geometry,b=new Int8Array(4*w.attributes.position.count);b.set(n,i[1].vertex*4);for(let v=0;v<t.length;v+=5)b.set([Math.round(127*t[v+1]),Math.round(127*Math.min(1,t[v+2])),t[v+3],Math.round(125*Ue(t[v+4]*19.3))],t[v]*4);return w.setAttribute("floret",new vA(b,4,!0)),eg(p,i,e.mark()),p}function eg(e,t,n){let o=e.geometry,s=o.attributes.position,i=ge(0,0,0),a=new tt,l=new po;for(let B=0;B<t.length;B++){let r=t[B],y=(t[B+1]??n).vertex;r.box=new pt;for(let x=r.vertex;x<y;x++)r.box.expandByPoint(i.fromBufferAttribute(s,x));r.box.expandByScalar(.195),r.wide=r.box.clone().expandByScalar(.15)}let h=null;e.onBeforeShadow=()=>{let B=e.userData.lod;B.near===o.index&&!o.drawRange.start&&o.drawRange.count===1/0&&(h=o.index,o.setIndex(B.far))},e.onAfterShadow=()=>{h&&o.setIndex(h),h=null};let{near:u,far:A}=e.userData.lod,f=t[1].near-t[1].far,c=new Ne(new u.array.constructor(A.count+f),1);c.array.set(u.array.subarray(0,t[1].near)),c.array.set(A.array.subarray(t[1].far),t[1].near);for(let B of[...t,n])B.mixed=B.far?B.far+f:0;let m=ge(Yn,.705,.924),d=ge(5.838,.662,.924),g=ge(0,0,0),p=!1,w=!1,b=null,v=ge(4.666,1.216,-8.097),E=(B,r)=>i.copy(B).applyMatrix4(e.matrixWorld).distanceToSquared(g)>r*r;e.onBeforeRender=(B,r,y)=>{if(o.drawRange.start||o.drawRange.count!==1/0||y.isArrayCamera||o.index!==u&&o.index!==A)return;let x=o.index===u?"near":"far";g.setFromMatrixPosition(y.matrixWorld),x==="near"&&E(m,6)&&E(d,6)&&(x=E(v,6)?"far":"mixed",o.setIndex(x==="far"?A:c),w=!0),a.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse).multiply(e.matrixWorld),l.setFromProjectionMatrix(a);let I=0,S=t.length;b||=Ds(new tt);let R=b.from(i.copy(g).applyMatrix4(a.copy(e.matrixWorld).invert())),k=z=>!l.intersectsBox(z.box)||R&&b.self.hides(z.wide);for(;I<S&&k(t[I]);)I++;for(;S>I+1&&k(t[S-1]);)S--;if(!I&&S===t.length)return;let M=(t[I]??n)[x];o.setDrawRange(M,(t[S]??n)[x]-M),p=!0},e.onAfterRender=()=>{w&&o.setIndex(u),w=!1,p&&o.setDrawRange(0,1/0),p=!1}}function m1(e){e.uniforms.uGardenBrush=Ao(),e.uniforms.uTimber=Co(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=Mn+Yo+`varying vec4 vFloret;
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
    }`)}var{sin:_e,cos:yt,pow:p1,abs:tg,PI:jn}=Math,zs={x:1.466,y:2.511,z:-8.026,pitch:.36};function v1([e,,t],n,o=null){let s=qr({lod:!0}),i=[];[[-.19,2.44,1.52,.41,.23,-.56],[.78,2.17,1.22,.34,-.12,.44],[1.53,2.66,1.66,.43,.24,-.56],[2.44,2.04,1.27,.4,-.14,.55],[3.26,1.94,1.49,.34,.19,-.61],[4.13,2.55,1.63,.44,-.22,.48],[4.84,1.85,1.12,.29,.11,-.68],[5.43,2.21,1.3,.37,-.15,.5]].forEach(([h,u,A,f,c,m],d)=>{function g(v){let E=.135+u*v,B=c*(_e(5*v)*v+.24*_e(10*v));return ge(e+.156*(1-v)**5+E*yt(h)-B*_e(h),0,t+E*_e(h)+B*yt(h))}function p(v,E,B,r,y){s.grid(y?12:25,y?10:22,(x,I)=>{let S=2*x-1,R=v(I),k=_e(15*I+d*13)*_e(jn*I),M=_e(12*x+.6*_e(5*I+d)+d)*(1-S*S),z=S*B*(1.12-I*.8)*(1+.07*k);R.x-=z*_e(E),R.z+=z*yt(E);let C=p1(1-I,y?1.7:5.2),Q=p1(Math.max(0,1-S*S),.92),T=r*(.8*C+.17*(1-I))+.04*k,L=Q*(T+.098)*(1+.055*M)-.086-.19*I**3;R.y=n(R.x,R.z)+L;let H=L<.084+.035*M+.041*k&&I>.29,D=.94+.084*M+.055*_e(49*x+d+3*I)+.083*k,_=o?H?14014367:16775662:H?9602121:8807239;s.point(R,_,D*(.72+.32*Q+.043*S)),i.push(.02+.067*d+x*B*.59+.009*_e(7*I+d),.05+.89*I-.017*M)})}p(g,h,f,A,!1);let w=g(.3+.047*_e(17*d)),b=h+m;d%2===0&&p(v=>w.clone().add(ge(yt(b)*1.29*v+c*_e(7*v)*v,0,_e(b)*1.29*v+.08*_e(5*v))),b,.178,.287,!0)});let l=s.finish("Exposed tree roots");return o&&(l.geometry.setAttribute("uv",new De(i,2)),l.material.map=o),l}var og=[.12,.42,.68,.88,.99,1,.86,.4],ng=[.1,.42,.74,.93,.97,.78,.46,.02];function x1(e,t,n,o,s,i,a,l,h,u=!1){let A=u?og:ng,f=A.length-1;e.grid(f,4,(c,m,d,g)=>{let p=2*c-1,w=Math.abs(p),b=u?0:.05*_e(m*23+h)+.04*_e(m*37+p*2),v=A[g]*(1+b*w),E=m*m*m,B=u?m+E*(.05*w-.075*(1-w)**2+.02*_e(p*7+h)):m-.03*w*m,r=u?(.52*p*p*v+m*m)*.64+E*(.1*_e(p*4+h)-.16*w*w)+.06*_e(h*3)*p:(.3*w*v+m*m)*.64+.1*w*_e(m*15+h+p*2)*v,y=n.clone().addScaledVector(o,B).addScaledVector(s,p*v).addScaledVector(i,r);t(e.point(y,ji(a,l,m),(u?.98+.05*p:1.04-.09*p-.05*w)*(.78+.3*m)),p,m,u?85:42,h)},[4,u?5:4])}var rg=new lt,ag=new lt,ji=(e,t,n)=>rg.set(e).lerp(ag.set(t),Math.min(1,n*1.55)),g1=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function sg(e,t,n,o,s,i,a,l,h,u){e.grid(g1.length-1,2,(A,f,c,m)=>{let[d,g]=g1[m],p=2*A-1,w=c===1?Math.max(0,d):d,b=.2*_e(jn*Math.max(0,d))-.17*d*d,v=n.clone().addScaledVector(s,a*w).addScaledVector(o,a*g*p).addScaledVector(i,a*(b-.24*g*Math.abs(p)));t(e.point(v,ji(l,h,.18+.62*g*Math.abs(p)+.3*Math.max(0,d)),(c===1?1.26:.88+.14*p)*(.86+.12*yt(u*5))),p,Math.max(0,d),42,u)},[2,3])}function ig(e,t,n,o,s,i,a,l=5){let h=o.clone().normalize(),u=ge(0,1,0).cross(h).normalize(),A=h.clone().cross(u);for(let c=0;c<l;c++){let m=Ct*c/l+a,d=s*(l===5?.54:.31),g=u.clone().multiplyScalar(yt(m)).addScaledVector(A,_e(m)).multiplyScalar(s*(1+.13*_e(c*13+a))),p=A.clone().multiplyScalar(yt(m)*d).addScaledVector(u,-_e(m)*d);x1(e,t,n,g,p,h.clone().multiplyScalar(s*(.39+.26*yt(5*c+a))),...i,a+c*2.4,!0)}let f=(c,m,d)=>n.clone().addScaledVector(h,s*m).addScaledVector(u,s*d*yt(c)).addScaledVector(A,s*d*_e(c));e.grid(3,8,(c,m)=>{let d=c*Ct;t(e.point(f(d,.02+.17*_e(jn*.5*m),.19*yt(jn*.5*m)),ji(10115614,15905340,m),.78+.36*m+.1*_e(d)),2*c-1,m,127,a)},[2,3]);for(let c=0;c<11;c++){let m=c*Ct/11+a,d=.17+.05*_e(c*7),g=.27+.04*yt(c*5+a),p=e.point(f(m,d-.03,g-.045),14257954,.9),w=e.point(f(m-.13,d+.02,g),16764764,1),b=e.point(f(m+.13,d+.02,g),15773754,1),v=e.point(f(m,d+.05,g+.045),16770442,1.1);e.face(p,w,b,v,!1)}}function y1(){let e=qr({lod:!0}),t=[],n=(a,l,h,u,A)=>t.push(a,l,h,u,A),o=[14268539,16773589],s=[12546915,15314325],i=1.09;e.grid(3,24,(a,l)=>{n(e.point(ge(3.71+1.91*a,i+.007*_e(jn*l)+.0035*_e(41*a+4*l)+.003*yt(29*l+23*a),-8.178+.332*l),ji(4140828,5915949,l),.62+.17*_e(31*a+6*l)),2*a-1,l,-85,0)},[3,3]);for(let[a,l,h,u,A]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let f=ge(a,1.137,-8.051+.034*_e(u)),c=ge(a,i-.004,f.z);for(let m=0;m<18;m++){let d=u+m*2.4,g=.095+.07*(.5+.5*_e(m*4+u)),p=ge(g*_e(d)+h*.5,l*(.48+.48*yt(m*3.7))+.055,g*yt(d)-.042),w=f.clone().addScaledVector(p,.31);e.tube(c,w,.0038,.0024,6844732,4,!1);let b=.029+.012*(.5+.5*_e(m*2.3+u));x1(e,n,w,p,ge(b*yt(d),.012*_e(m),-b*_e(d)),ge(.002,-.105,-.029),m%3?4807993:4875079,m%3?9281112:9218677,d)}for(let m of A){let d=f.clone().add(ge(h*.36+.055*yt(m),.141,-.06+.033*_e(m))),g=d.clone().add(ge(.073*_e(m)+h,l+.053*yt(4*m),-.084+.063*yt(m)));e.tube(c,d,.004,.003,7963731,5,!1),e.tube(d,g,.003,.002,9543773,5,!1),FA(e,d,m,.017,.054,.083,5598023,10200425,.019);let p=u===3||u===5||u===7||u===15;ig(e,n,g,ge(.72*_e(m),.61+.44*_e(3*m),-.87),.037+.011*yt(7*m),p?s:o,m,p?5:8)}}for(let[a,l,h,u]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let A=c=>ge(a+h*c+.024*_e(c*6+a*4),1.205+.035*_e(jn*Math.min(1,c*5))-l*c,-8.185-.095*Math.min(1,c*5)-.012*_e(c*7+a*9)),f=A(0);e.tube(ge(a-.01,i-.004,-8.115),f,.0036,.0034,7039551,4,!1);for(let c=1;c<=u;c++){let m=c/u,d=A(m),g=c*2.4+a*31,p=c%2?1:-1;e.tube(f,d,.0034-.0016*m,.0032-.0018*m,7039551,4,!1);let w=(.066-.026*m)*(1+.16*_e(g)),b=p*(.62+.34*_e(g*1.7))*(1-.45*(c===u)),v=ge(yt(b),-_e(b),.16*_e(g*2.3)).normalize(),E=ge(.25*p*yt(g),.34+.16*_e(g*3),-1).normalize(),B=E.clone().cross(v).normalize();B.y>0&&B.negate();let r=d.clone().addScaledVector(v,p*(.026-.012*m)).add(ge(0,.006,-.012-.006*_e(g)));sg(e,n,r,v,B,E,w,m>.8?6586943:c%2?2902581:4088640,m>.8?11846760:c%2?6061385:9415004,g),f=d}}return h1(e,t)}var O0={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function w1(){let e=qr({lod:!0}),t=5260085,n=8743241;function o(A,f,c,m,d,g,p,w=0){let b=[];for(let E of[-1,1])for(let B of[-1,1])for(let r of[-1,1]){let y=B*d*.5,x=r*g*.5;b.push(ge(A+E*m*.5,f+y*yt(w)-x*_e(w),c+x*yt(w)+y*_e(w)))}function v(E,B,r,y,x){let I=e.point(b[E],p,x),S=e.point(b[B],p,x);e.face(I,S,e.point(b[r],p,x),e.point(b[y],p,x))}v(0,2,4,6,1),v(1,5,3,7,.68),v(0,1,2,3,.61),v(4,6,5,7,.84),v(2,3,6,7,1.23),v(0,4,1,5,.45)}let s=[8685940,8292471,8555900,7898229,8884603];for(let A of[4.6655,-1.6345])for(let f of[-1,1]){let c=A+f*.857,m=2.815+.011*_e(6*c);for(let d=0;d<5;d++){let g=d*13+c,p=c+(d-2)*.099,w=m+.009*yt(g*4),b=1.277+.012*_e(g*7);o(p,w+b*.5,-7.854,.097,b,.061,s[(d+(f===1?2:0))%5]);for(let v=0;v<7;v++){let E=p+.043*_e(7*v+g),B=w+(v%2?1.276:0),r=(v%2?-1:1)*(.062+.057*_e(3*v+g)),y=-7.8856,x=e.point(ge(E-.008,B,y),11442037),I=e.point(ge(E+.006,B,y),11836280);e.face(x,I,e.point(ge(E+.003,B+r,y),9011560))}}for(let d of[.19,1.071]){let g=m+d;o(c,g,-7.901,.5,.079,.039,7633766),o(c,g+.038,-7.926,.5,.009,.009,10921346),o(c-f*.117,g,-7.926,.31,.028,.011,t),e.tube(ge(c-f*.267,g-.038,-7.92),ge(c-f*.267,g+.038,-7.92),.014,.014,t,7);for(let p of[0,.19])e.blob(c-f*p,g,-7.935,.01,.01,.005,10059869,0,4)}}let i=zs.x;for(let A of[-1,1]){let f=i+.643*A;o(f,2.33,-7.837,.063,.394,.081,6902584),o(f,2.449,-8.046,.058,.062,.47,8020550,-zs.pitch),o(f,2.321,-8.036,.064,.063,.428,n,.56)}for(let A=0;A<10;A++){let f=i+(A-4.5)*.165,c=.011*yt(A*1.35)-.016*_e(A*jn/9);o(f,zs.y+c*.4,zs.z,.163,.044,.598+.016*_e(A*3),[8744275,9599835,9008734][A%3],-zs.pitch)}o(i,2.373,-8.289,1.683,.079,.054,7757896),o(i,2.417,-8.302,1.695,.019,.058,10127725);for(let A of O0.x){o(A,.706,-7.806,.062,.3,.052,6046258),o(A,.836,-7.964,.056,.04,.3,6703670);let f=7,c=.021,m=[];for(let d=0;d<=f;d++){let g=d/f*jn/2,p=.232,w=.594+p*_e(g),b=-7.826-.25*(1-yt(g)),v=ge(0,.25*_e(g),p*yt(g)).normalize(),E=.019+.007*tg(2*d/f-1);m.push([-1,1].map(B=>[-1,1].map(r=>ge(A+r*c,w+B*E*v.y,b+B*E*v.z))))}for(let d=0;d<f;d++){let[g,p]=[m[d],m[d+1]],w=6440757,b=.62+.4*d/f,v=(E,B,r,y,x)=>e.face(e.point(E,w,x),e.point(B,w,x),e.point(r,w,x),e.point(y,w,x));v(g[0][0],g[0][1],p[0][0],p[0][1],1.25-b*.5),v(g[1][1],g[1][0],p[1][1],p[1][0],b),v(g[0][1],g[1][1],p[0][1],p[1][1],.88),v(g[1][0],g[0][0],p[1][0],p[0][0],.88)}}let a=2.377,l=-8.098,h={x:a,z:l,plate:e.mark().vertex};o(a,2.027,-7.824,.105,.239,.064,t),h.arm=e.mark().vertex,o(a,2.082,-7.962,.032,.034,.341,t),e.tube(ge(a,2.08,l),ge(a,1.961,l),.012,.012,t),h.hood=e.mark().vertex,e.tube(ge(a,1.89,l),ge(a,1.993,l),.167,.029,6969410,8),h.glass=e.mark().vertex,e.tube(ge(a,1.626,l),ge(a,1.895,l),.096,.126,14797206,8),h.cage=e.mark().vertex;for(let A=0;A<8;A++){let f=A*jn/4;e.tube(ge(a+.096*yt(f),1.627,l+.096*_e(f)),ge(a+.126*yt(f),1.89,l+.126*_e(f)),.009,.009,t,5)}h.foot=e.mark().vertex,e.tube(ge(a,1.581,l),ge(a,1.645,l),.048,.119,t,8),h.end=e.mark().vertex;let u=e.finish("Weathered shutters, rain board and lantern");return u.material.userData.lantern=h,u}var Ji=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],E1=[3.215,3.375],cg=.112;var Rn=e=>e.toFixed(4),b1=({foot:e,lean:t})=>`vec2(${Rn(e[0])}, ${Rn(e[2])}) + vec2(${Rn(t[0])}, ${Rn(t[1])}) * (p.y - ${Rn(e[1])})`,B1=`
uniform sampler2D uTimber;
vec3 linePosts(vec3 c, vec3 calm, vec3 p, float near) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${b1(Ji[1])} : ${b1(Ji[0])}); float r = length(d), up = p.y - (second > .5 ? ${Rn(Ji[1].ground)} : ${Rn(Ji[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${Rn(cg)} || p.y > 3.62) return c;

  vec2 t = vec2(-d.y, d.x) / max(dot(d, d), .0004) / 6.2831853, gx = vec2(dx.y, dot(t, dx.xz)), gy = vec2(dy.y, dot(t, dy.xz)), q = vec2(p.y + second * 3.7, turn);
  float round_ = turn + .5, inLash = step(${Rn(E1[0])}, p.y) * step(p.y, ${Rn(E1[1])}) * smoothstep(.081, .085, r);
  if (inLash > .5) {
    float lay = sin((turn * 44. + p.y * 58.) * 6.2831853), seen = 1. - smoothstep(.0022, .0060, px);
    vec3 rope = mix(c, calm * vec3(.93, .84, .68), .5); rope *= 1. + seen * (.20 * lay - .10); return mix(c, rope, near);
  }
  vec3 fine = textureGrad(uTimber, q * vec2(.62, 2.), gx * vec2(.62, 2.), gy * vec2(.62, 2.)).rgb, pore = textureGrad(uTimber, q * vec2(1.7, 7.) + .37, gx * vec2(1.7, 7.), gy * vec2(1.7, 7.)).rgb;
  vec3 big = textureGrad(uTimber, q * vec2(.23, 1.) + .61, gx * vec2(.23, 1.), gy * vec2(.23, 1.)).rgb;
  vec3 k = mix(c, calm, .45); float lum = dot(k, vec3(.3, .55, .15));
  float dry = smoothstep(.30, .66, big.r + .3 * (fine.b - .3)); k = mix(k * vec3(.86, .77, .66), vec3(lum) * vec3(.93, .90, .85), .38 + .42 * dry);
  k *= 1. + clamp((fine.r - .49) * .95 - (fine.g - .08) * .5 + (pore.r - .49) * .55, -.42, .34);

  float col = floor(round_ * 9.), row = floor(p.y / .83 + .5 * mod(col, 2.)); vec2 id = vec2(col + 11. * second, row);
  float some = wHash(id + 3.1), where = wHash(id + 7.7), len = .13 + .24 * wHash(id + 1.3), along = fract(p.y / .83 + .5 * mod(col, 2.)), taper = clamp(1. - abs(along - .5) / len, 0., 1.);
  float off = ((fract(round_ * 9.) - .28 - .44 * where) / 9. + .0040 * sin(p.y * 19. + 40. * some)) * 6.2831853 * .078, half_ = .0034 * sqrt(taper) * step(.42, some);
  float w = max(px * .7, .0004), split = (1. - smoothstep(half_ - w, half_ + w, abs(off))) * step(.0003, half_) * min(1., half_ / w), lip = (1. - smoothstep(0., .003 + w, abs(off - half_ - .002))) * step(.0003, half_);
  k *= 1. + .16 * lip; k *= 1. - .74 * split;

  float lee = smoothstep(-.1, .9, dot(d / max(r, .001), normalize(vec2(-.55, -.83)))), patch_ = big.b * .6 + fine.b * .7;
  float damp = 1. - smoothstep(.10, .62, up + .20 * (big.r - .5) + .10 * (patch_ - .4)); k *= mix(vec3(1.), vec3(.36, .36, .28), damp);
  k = mix(k, vec3(.060, .078, .018) * (.6 + 1.1 * patch_), .75 * damp * smoothstep(.34, .60, patch_ + .18 * lee));

  float top_ = smoothstep(.70, .90, abs(normalize(cross(dx, dy)).y)) * step(3.3, p.y);
  float ring = .5 + .5 * sin(r * 1150. + 2. * sin(turn * 6.2831853 * 3.)), ray = smoothstep(.93, .99, cos(turn * 6.2831853 * 5. + 9. * r)) * smoothstep(.006, .03, r);
  k = mix(k, vec3(lum) * vec3(.74, .69, .60) * (1. + (.26 * ring - .13) * (1. - smoothstep(.0012, .003, px))) * (1. - .6 * ray), top_);
  return mix(c, clamp(k, 0., 1.), near);
}
`;var Xi=1e-4,Jn=48;function I1(e,t,n=[]){let o=new Int16Array(e*4);for(let a=0;a<e;a++)o[a*4+3]=1;let s=new Int8Array(e).fill(-1),i=new Uint32Array(e);return t.forEach(({ids:a},l)=>a.forEach((h,u)=>{s[h]=l,i[h]=u})),t.forEach(({ids:a,at:l},h)=>{let u=a.map(l),A=0,f=0;for(let[r,y]of u)A=Math.max(A,r),f=Math.max(f,y);let c=new Float32Array(Jn).fill(-1),m=new Float32Array(Jn).fill(9),d=new Float32Array(Jn).fill(-9),g=(r,y)=>Math.min(Jn-1,Math.max(0,Math.floor(r/y*Jn))),p=(r,y)=>{let x=g(r,A),I=g(y,f);c[x]=Math.max(c[x],y),m[I]=Math.min(m[I],r),d[I]=Math.max(d[I],r)};for(let[r,y]of u)p(r,y);for(let r=0;r<n.length;r++){let y=n[r],x=n[r%3===2?r-2:r+1];if(y>x||s[y]!==h||s[x]!==h)continue;let[I,S]=u[i[y]],[R,k]=u[i[x]],M=Math.ceil(2*Jn*Math.max(Math.abs(R-I)/A,Math.abs(k-S)/f));for(let z=1;z<M;z++)p(I+(R-I)*z/M,S+(k-S)*z/M)}let w=r=>r.map((y,x)=>{let I=[r[x-1],y,r[x+1]].filter(S=>S!==void 0&&Math.abs(S-y)<.03);return I.reduce((S,R)=>S+R,0)/I.length}),b=w(c),v=w(m),E=w(d),B=(r,y,x)=>{let I=Math.min(Jn-1,Math.max(0,y/x*Jn-.5)),S=Math.floor(I),R=Math.min(Jn-1,S+1);return Math.abs(r[S]-r[R])>.05?r[g(y,x)]:r[S]+(r[R]-r[S])*(I-S)};u.forEach(([r,y],x)=>{let I=Math.max(0,Math.min(B(b,r,A)-y,r-B(v,y,f),B(E,y,f)-r)),S=a[x]*4;o[S]=r/Xi,o[S+1]=y/Xi,o[S+2]=I/Xi,o[S+3]=h+2})}),o}var lg=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${B1}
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
`;function C1(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,s)=>{t?.call(e,o,s),o.uniforms.uTimber=Co(),o.vertexShader=`attribute vec4 aCloth; attribute vec4 aDye; varying highp vec4 vCloth; varying vec4 vDye;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${Xi}, aCloth.w); vDye = vec4(aDye.rgb * aDye.rgb, aDye.a);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);`),o.fragmentShader=`varying highp vec4 vCloth; varying vec4 vDye;
`+lg+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(mix(vDye.rgb, diffuseColor.rgb, vDye.a), mix(vDye.rgb, diffuse * texture2D(map, vMapUv, 2.).rgb, vDye.a), vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:Kr,cos:Ua,PI:Q1,min:Yr,max:jr,abs:Oa,hypot:q0,asin:fg,floor:Ag}=Math,V0=Q1*2,qa=(e,t,n)=>{let o=Yr(1,jr(0,(n-e)/(t-e)));return o*o*(3-2*o)},to={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},ug=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],$i=e=>{let t=Yr(21.9999,jr(0,(e+2.75)/.25)),n=Ag(t),o=t-n,s=u=>ug[Yr(22,jr(0,u))],[i,a,l,h]=[s(n-1),s(n),s(n+1),s(n+2)];return a+.5*o*(l-i+o*(2*i-5*a+4*l-h+o*(3*(a-l)+h-i)))},Br=[[.6,.57,.49],[.68,.62,.52]],K0=[[-2.43,.05,.03,[.609,.4,.052],[.6,.375,.048]],[-2.076,-.07,-.02,[.599,.405,.07],[.56,.35,.04]],[-1.765,.04,.05,...Br],[-1.256,-.09,.02,...Br],[-.844,.06,-.04,...Br],[-.378,-.03,.03,...Br],[-.187,.08,.02,...Br],[.529,-.05,-.04,...Br],[.859,.03,.04,[.349,.101,.094],[.539,.169,.141]],[1.162,-.08,-.02,[.389,.111,.109],[.557,.182,.148]],[1.467,.07,.03,...Br],[2.023,.02,-.05,...Br],[2.212,-.06,.03,[.68,.6,.47],[.8,.71,.55]]],Xn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},dg=(e,t,n)=>{let o=e-to.mid[0],s=n-to.mid[1],i=o*to.along[0]+s*to.along[1];return[i,o*to.across[0]+s*to.across[1]-to.off,t-$i(i)]},Zi=(e,t,n)=>[to.mid[0]+e*to.along[0]+(t+to.off)*to.across[0],n+$i(e),to.mid[1]+e*to.along[1]+(t+to.off)*to.across[1]];function R1(e,t){let n=e.attributes.position,o=n.count,s=new Uint8Array(o),i=new Uint8Array(o*4).fill(255),a=[];for(let l=0;l<o;l++){let[h,u,A]=dg(n.getX(l),n.getY(l),n.getZ(l));if(Oa(h)>2.6||A<-.2||A>.075||Oa(u)>.11)continue;let f=K0[0];for(let v of K0)Oa(v[0]-h)<Oa(f[0]-h)&&(f=v);let c=Oa(h-f[0]),m=t(l),d=h>2.262||h<-2.475,g=(!m||d)&&q0(u,A)<(d?.024:.0175),p=!m&&c<.034&&A>.004;if(g||p){s[l]=1;let v=Yr(1,.0028/jr(1e-4,q0(u,A))),E=c<(d?.3:.17)?f[0]+Math.sign(h-f[0])*Yr(c,.016):h;n.setXYZ(l,...Zi(E,u*v,A*v))}else{let v=(1-qa(.013,.062,c))*(1-qa(-.08,-.165,A));if(v>0){let E=jr(-Xn.nip,Yr(Xn.nip,u*.16));n.setXYZ(l,...Zi(h,u+(E-u)*v,A))}}!m&&c<(Oa(h)>2.45?.07:.3)&&a.push(l);let w=jr((1-qa(.03,.046,c))*(1-qa(-.078,-.112,A)),s[l]?1:1-qa(.018,.03,q0(u,A)));if(w<=0||c>.3)continue;let b=f[u>0?3:4];for(let v=0;v<3;v++)i[l*4+v]=255*Math.sqrt(b[v]);i[l*4+3]=255*(1-w)}return e.setAttribute("aDye",new Ne(i,4,!0)),n.needsUpdate=!0,{strays:a,gone:s,thin:l=>{let h=l.array,u=[];for(let A=0;A<h.length;A+=3)s[h[A]]&&s[h[A+1]]&&s[h[A+2]]||u.push(h[A],h[A+1],h[A+2]);return new Ne(new h.constructor(u),1)}}}var S1=0,M1=1,hg=2,mg=3;function pg(){let e=Fi(),t=Xn.r,n=a=>{let l=a?14:6;K0.forEach(([A,f,c],m)=>{e.id=m;let d=1+.05*Kr(m*5.1),g=Ua(f),p=Kr(f),w=Ua(c),b=Kr(c);e.shift=([B,r,y])=>{let x=B*g-y*p,I=B*p+y*g;return Zi(A+x,r*w-I*b,r*b+I*w+$i(A)-$i(A+x))};let v=Xn.head*d,E=a?[[v,1e-4],[v-6e-4,.004],[v-.0024,.0073],[v-.0054,.0094],[v-.0086,.0098],[v-.0118,.0088],[v-.0142,.007],[v-.0162,.0064],[v-.0184,.0067],[v-.022,.008],[.019,t],[.015,t],[Xn.crotch,t]]:[[v,1e-4],[v-.004,.0088],[v-.01,.0096],[v-.016,.0064],[Xn.crotch,t]];e.net(E.length-1,l,(B,r,y,x)=>{let[I,S]=E[x],R=B*V0;e.put([S*Ua(R),S*Kr(R),I],B,I,S1)}),a&&e.net(3,l,(B,r,y,x)=>{let I=B*V0,S=t+[2e-4,.001,.001,2e-4][x];e.put([S*Ua(I),S*Kr(I),[.0108,.011,.0182,.0184][x]],B,x/3,hg)});for(let B of[-1,1]){let r=a?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],y=(x,I)=>{let S=Xn.crotch+(Xn.foot*d-Xn.crotch)*x,R=t*(1-.1*x)*(x>.9?Math.sqrt(jr(.1,1-((x-.9)/.108)**2)):1),k=.004+.003*qa(.55,1,x),M=fg(Yr(.94,.003/R)),z=M+(Q1-2*M)*I;return[R*Ua(z),B*(k+R*Kr(z)-.003),S]};e.net(r.length-1,a?10:4,(x,I,S,R)=>e.put(y(r[R],x),.5+B*(.05+.4*x),y(r[R],x)[2],S1)),e.net(r.length-1,1,(x,I,S,R)=>e.put(y(r[R],x),x,y(r[R],x)[2],M1)),a&&e.net(1,10,(x,I)=>{let S=y(1,x),R=y(1,.5);e.put(I?[0,(S[1]+R[1])/2,S[2]-8e-4]:S,x,I,M1)})}}),e.shift=A=>A,e.id=20;let h=a?150:40,u=a?9:4;e.net(h,u,(A,f)=>{let c=to.end*(2*f-1),m=A*V0;e.put(Zi(c,to.r*Ua(m),to.r*Kr(m)),A,c,mg)})};n(!0);let o=e.index.length;n(!1);let s=e.mesh("","",null,"","").geometry,i=s.index.array;return{geometry:s,near:new Ne(i.slice(0,o),1),far:new Ne(i.slice(o),1)}}var gg=`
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
`;function k1(e){let{geometry:t,near:n,far:o}=pg(),s=new ft({side:ct,fog:!0});t.setIndex(n),t.computeBoundingSphere(),s.name="line-pegs",e(s);let i=s.onBeforeCompile,a=s.customProgramCacheKey.bind(s);s.onBeforeCompile=(h,u)=>{i.call(s,h,u),h.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),h.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+gg+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},s.customProgramCacheKey=()=>a()+"|line-pegs";let l=new Ie(t,s);return l.name="The line and its pegs",l.castShadow=!0,l.receiveShadow=!1,l.userData.keepPainted=!0,l.userData.lod={near:n,far:o,on:"near"},l}var ec=.5,Ir=8;function vg(e,t,n){let[o,s,i]=t,a=Array.from({length:Math.ceil((n-s)/ec)},()=>[]);for(let f=0;f<e.count;f++){let c=e.getY(f);if(c<=s||c>=n)continue;let m=e.getX(f),d=e.getZ(f);Math.hypot(m-o,d-i)<4&&a[Math.floor((c-s)/ec)]?.push(m,d)}let l=[],h=o,u=i,A=1;return a.forEach((f,c)=>{for(let m=0;m<4;m++){let d=[];for(let w=0;w<f.length;w+=2)Math.hypot(f[w]-h,f[w+1]-u)<A*1.45+.08&&d.push(f[w],f[w+1]);if(d.length<16)return;let g=w=>{let b=d.filter((v,E)=>E%2===w).sort((v,E)=>v-E);return(b[Math.floor(b.length*.03)]+b[Math.floor(b.length*.97)])/2};h=g(0),u=g(1);let p=[];for(let w=0;w<d.length;w+=2)p.push(Math.hypot(d[w]-h,d[w+1]-u));A=p.sort((w,b)=>w-b)[p.length>>1]}l.push([h,s+(c+.5)*ec,u,A])}),l}function T1(e,t,n){let o=vg(e,t,n);if(o.length<4)return null;let[s,i]=[o[0],o[o.length-1]];o.unshift([s[0],s[1]-1,s[2],s[3]*1.15]),o.push([i[0],i[1]+ec,i[2],i[3]*.8]);let a=[],l=[];return o.forEach(([h,u,A,f],c)=>{for(let m=0;m<Ir;m++){let d=m/Ir*Math.PI*2;if(a.push(h+f*Math.cos(d),u,A+f*Math.sin(d)),!c)continue;let g=(c-1)*Ir+m,p=(c-1)*Ir+(m+1)%Ir;l.push(g,g+Ir,p,p,g+Ir,p+Ir)}}),z1("Trunk shade",a,l)}function D1({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],s=new Set;for(let{patch:u,binding:A}of e){let{nx:f,ny:c}=u,m=n.length/3,d=new Set;for(let{id:g,keys:p,blend:w}of A)s.add(g),w>.3&&d.add(p[0]);n.push(...u.rest);for(let g=0;g<c-1;g++)for(let p=0;p<f-1;p++){let w=g*f+p;d.has(w)&&o.push(m+w,m+w+f,m+w+1,m+w+1,m+w+f,m+w+f+1)}}let i=t.length/3,a=[[],[]],l=1/0,h=-1/0;for(let u=0;u<i;u++)l=Math.min(l,t[u*3]),h=Math.max(h,t[u*3]);for(let u=0;u<i;u++){let A=t[u*3];!s.has(u)&&(A-l<.16||h-A<.16)&&a[A-l<.16?0:1].push(u)}for(let u of a){if(u.length<8)continue;let A=b=>{let v=u.map(E=>t[E*3+b]).sort((E,B)=>E-B);return[v[Math.floor(v.length*.05)],v[Math.floor(v.length*.95)],v[0],v[v.length-1]]},[f,c]=A(0),[,,m,d]=A(1),[g,p]=A(2),w=n.length/3;for(let b of[m,d])n.push(f,b,g,c,b,g,c,b,p,f,b,p);for(let b=0;b<4;b++){let v=(b+1)%4;o.push(w+b,w+b+4,w+v,w+v,w+b+4,w+v+4)}o.push(w+4,w+7,w+5,w+5,w+7,w+6)}return z1("Laundry shade",n,o)}function z1(e,t,n){let o=new ot;o.setAttribute("position",new De(t,3)),o.setIndex(n);let s=new Ie(o,new ft({colorWrite:!1,depthWrite:!1,side:ct}));return s.name=e,s.castShadow=!0,s.userData.shadowStatic=!0,s}function _1(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var L1=`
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
`;var F1=`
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
`;var Lo={};Lo.supported=!0;Lo.ready=Promise.resolve();function _o(e){if(!e)throw new Error("Assertion failed")}function tc(e){return(e&1)!==0?~(e>>>1):e>>>1}Lo.decodeVertexBuffer=(e,t,n,o,s)=>{_o(o[0]===160||o[0]===161);let i=o[0]&15,a=Math.min(8192/n&-16,256),l=new Uint8Array(a*n),h=i===0?n:n+n/4,u=o.length-h,A=o.slice(u,u+n),f=i===0?null:o.slice(u+n,u+h),c=1,m=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let g=0;g<t;g+=a){let p=Math.min(t-g,a),w=(p+15&-16)>>>4,b=(w+3&-4)>>>2,v=c;c+=i===0?0:n/4,l.fill(0);for(let E=0;E<n;E++){let B=E*p,r=i===0?0:o[v+(E>>>2)]>>>((E&3)<<1)&3;if(r===2)continue;if(r===3){l.set(o.subarray(c,c+p),B),c+=p;continue}let y=c;c+=b;for(let x=0;x<w;x++){let I=o[y+(x>>>2)]>>>((x&3)<<1)&3,S=m[i===0?0:r+1][I],R=B+(x<<4);if(S!==0)if(S===1){let k=c;c+=2;for(let M=0;M<16;M++){let z=M&7,C=o[k+(M>>>3)]>>>z&1;C===1&&(C=o[c++]),l[R+M]=C}}else if(S===2){let k=c;c+=4;for(let M=0;M<16;M++){let z=6-((M&3)<<1),C=o[k+(M>>>2)]>>>z&3;C===3&&(C=o[c++]),l[R+M]=C}}else if(S===4){let k=c;c+=8;for(let M=0;M<16;M++){let z=4-((M&1)<<2),C=o[k+(M>>>1)]>>>z&15;C===15&&(C=o[c++]),l[R+M]=C}}else l.set(o.subarray(c,c+16),R),c+=16}}for(let E=0;E<p;E++){let B=g+E;for(let r=0;r<n;r+=4){let y=i===0?0:f[r>>>2]&3;if(_o(y!==3),y===0)for(let x=r;x<r+4;x++){let I=tc(l[x*p+E]),S=A[x]+I&255,R=B*n+x;e[R]=A[x]=S}else if(y===1)for(let x=r;x<r+4;x+=2){let I=tc(l[x*p+E]+(l[(x+1)*p+E]<<8)),S=A[x]+(A[x+1]<<8);S=S+I&65535;let R=B*n+x;e[R]=A[x]=S&255,e[R+1]=A[x+1]=S>>>8}else if(y===2){let x=r,I=l[x*p+E]+(l[(x+1)*p+E]<<8)+(l[(x+2)*p+E]<<16)+(l[(x+3)*p+E]<<24),S=A[x]+(A[x+1]<<8)+(A[x+2]<<16)+(A[x+3]<<24),R=f[r>>>2]>>>4;S=S^(I>>>R|I<<32-R);let k=B*n+x;e[k]=A[x]=S&255,e[k+1]=A[x+1]=S>>>8&255,e[k+2]=A[x+2]=S>>>16&255,e[k+3]=A[x+3]=S>>>24}}}}let d=Math.max(h,i===0?32:24);if(_o(c==o.length-d),s==="OCTAHEDRAL"){_o(n===4||n===8);let g=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer),p=n===4?127:32767;for(let w=0;w<4*t;w+=4){let b=g[w+0],v=g[w+1],E=g[w+2];b/=E,v/=E;let B=1-Math.abs(b)-Math.abs(v),r=Math.max(-B,0);b-=b>=0?r:-r,v-=v>=0?r:-r;let y=p/Math.hypot(b,v,B);g[w+0]=Math.round(b*y),g[w+1]=Math.round(v*y),g[w+2]=Math.round(B*y)}}else if(s==="QUATERNION"){_o(n===8);let g=new Int16Array(e.buffer);for(let p=0;p<4*t;p+=4){let w=g[p+3],b=w&3,v=Math.SQRT1_2/(w|3),E=g[p+0]*v,B=g[p+1]*v,r=g[p+2]*v,y=Math.sqrt(Math.max(0,1-E**2-B**2-r**2));g[p+(b+1)%4]=Math.round(E*32767),g[p+(b+2)%4]=Math.round(B*32767),g[p+(b+3)%4]=Math.round(r*32767),g[p+(b+0)%4]=Math.round(y*32767)}}else if(s==="EXPONENTIAL"){_o((n&3)===0);let g=new Int32Array(e.buffer),p=new Float32Array(e.buffer);for(let w=0;w<n*t/4;w++){let b=g[w],v=b>>24,E=b<<8>>8;p[w]=2**v*E}}else if(s==="COLOR"){_o(n===4||n===8);let g=(1<<n*2)-1,p=n===4?new Uint8Array(e.buffer):new Uint16Array(e.buffer,0,t*4),w=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer,0,t*4);for(let b=0;b<t*4;b+=4){let v=p[b+0],E=w[b+1],B=w[b+2],r=p[b+3],x=(1<<31-Math.clz32(r)+1)-1,I=v+E-B,S=v+B,R=v-E-B,k=r&x>>1;k=k<<1|k&1;let M=g/x;p[b+0]=Math.round(I*M),p[b+1]=Math.round(S*M),p[b+2]=Math.round(R*M),p[b+3]=Math.round(k*M)}}};function qt(e,t){for(let n=e.length-1;n>0;n--)e[n]=e[n-1];e[0]=t}Lo.decodeIndexBuffer=(e,t,n,o)=>{_o(o[0]===225),_o(t%3===0),_o(n===2||n===4);let s;n===2?s=new Uint16Array(e.buffer):s=new Uint32Array(e.buffer);let i=t/3,a=1,l=a+i,h=o.length-16;function u(){let p=0;for(let w=0;;w+=7){let b=o[l++];if(p|=(b&127)<<w,b<128)return p}}let A=0,f=0,c=new Uint32Array(32),m=new Uint32Array(16);function d(p){return f+=tc(p)}let g=0;for(let p=0;p<i;p++){let w=o[a++],b=w>>>4,v=w&15;if(b<15){let E=c[(b<<1)+0],B=c[(b<<1)+1],r=-1;if(v===0)r=A++,qt(m,r);else if(v<13)r=m[v];else if(v===13)r=--f,qt(m,r);else if(v===14)r=++f,qt(m,r);else if(v===15){let y=u();r=d(y),qt(m,r)}qt(c,B),qt(c,r),qt(c,r),qt(c,E),s[g++]=E,s[g++]=B,s[g++]=r}else{let E=-1,B=-1,r=-1;if(v<14){let y=o[h+v],x=y>>>4,I=y&15;E=A++,x===0?B=A++:B=m[x-1],I===0?r=A++:r=m[I-1],qt(m,E),x===0&&qt(m,B),I===0&&qt(m,r)}else{let y=o[l++];y===0&&(A=0);let x=y>>>4,I=y&15;v===14?E=A++:E=d(u()),x===0?B=A++:x===15?B=d(u()):B=m[x-1],I===0?r=A++:I===15?r=d(u()):r=m[I-1],qt(m,E),(x===0||x===15)&&qt(m,B),(I===0||I===15)&&qt(m,r)}qt(c,E),qt(c,B),qt(c,B),qt(c,r),qt(c,r),qt(c,E),s[g++]=E,s[g++]=B,s[g++]=r}}};Lo.decodeIndexSequence=(e,t,n,o)=>{_o(o[0]===209),_o(n===2||n===4);let s;n===2?s=new Uint16Array(e.buffer):s=new Uint32Array(e.buffer);let i=1;function a(){let h=0;for(let u=0;;u+=7){let A=o[i++];if(h|=(A&127)<<u,A<128)return h}}let l=new Uint32Array(2);for(let h=0;h<t;h++){let u=a(),A=u&1,f=tc(u>>>1);s[h]=l[A]+=f}};Lo.decodeGltfBuffer=(e,t,n,o,s,i)=>{let a={ATTRIBUTES:Lo.decodeVertexBuffer,TRIANGLES:Lo.decodeIndexBuffer,INDICES:Lo.decodeIndexSequence};_o(a[s]!==void 0),a[s](e,t,n,o,i)};Lo.decodeGltfBufferAsync=(e,t,n,o,s)=>{let i=new Uint8Array(e*t);return Lo.decodeGltfBuffer(i,e,t,n,o,s),Promise.resolve(i)};function H1(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!xg(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function xg(e,t){return t.every((n,o)=>{let s=t[(o+1)%t.length];return(s[0]-n[0])*(e[1]-n[1])-(s[1]-n[1])*(e[0]-n[0])>=-1e-7})}var N1=`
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
`;var oc=`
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
 float halo=.19*exp(-r*r/.0048)+.127*exp(-r*r/.00061)+.046*exp(-r*r/.033);
 float elev=sun.y-ray.y;
 vec3 across=normalize(vec3(sun.z,0.,-sun.x));


 float u=dot(ray,across)/max(.035,elev);
 float drift=shift*131.;
 float wide=sin(6.1*u+.68*sin(2.1*u)+drift);
 float fine=sin(19.2*u+.8*wide-2.5*drift);
 float beams=smoothstep(-.49,.88,.68*wide+.32*fine+.13*sin(37.6*u+drift));
 float air=smoothstep(.018,.082,elev)*(1.-smoothstep(.255,.39,elev))
           *(1.-smoothstep(.53,1.98,abs(u)))*smoothstep(.007,.079,ray.y);
 vec3 ivory=vec3(1.,.938,.721)-smoothstep(.011,.019,r)*vec3(.025,.073,.133);
 vec3 wash=mix(sky,ivory,edge*clearSky);
 wash+=vec3(1.,.714,.40)*halo*clearSky*(1.-.79*edge);
 wash+=vec3(1.,.844,.576)*air*(.009+.057*beams)*(.12+.88*clearSky);
 return mix(sky,wash,uVisibleSunOn);
}
`;var _s={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var wg=1.5,P1=[378,137],G1=[.85,.15],Eg=2.35,bg=[31,47,71],nc=e=>e.toFixed(5),Bg="float skyRate(float v){ float r = "+nc(_s.rateStops[0][1])+`;
`+_s.rateStops.slice(1).map(([e,t],n)=>{let[o]=_s.rateStops[n];return` r = mix(r, ${nc(t)}, clamp((v - ${nc(o)}) / ${nc(e-o)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,Y0=`uniform float uSkyShift, uSkyNear;
`+Bg+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,j0=`vec3 skyJoin(vec3 c, vec2 p){
  float u = fract(p.x), v = p.y;
  float left = (1. - smoothstep(.394, .420, u)) * smoothstep(.29, .40, u) * smoothstep(.36, .42, v) * mix(.6, 1., smoothstep(.48, .57, v)) * (1. - smoothstep(.61, .72, v));
  float right = smoothstep(.630, .654, u) * (1. - smoothstep(.65, .76, u)) * smoothstep(.30, .525, v) * clamp((.655 - v) / .11, 0., 1.);
  float air = smoothstep(.05, .25, c.b - c.r);
  return c * (1. - air * (left * vec3(.10, .19, .21) + right * vec3(.48, .33, .25)));
}
`,rc=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],W1=e=>`vec3(${[e>>16,e>>8&255,e&255].map(t=>t.toFixed(1)).join(",")})`,Ig=`uniform sampler2D uAirTile; uniform float uAirDrift; uniform vec3 uVisibleSun; varying vec3 vDomeDirection;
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
`,Cg=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${W1(rc[0][1])};
  ${rc.slice(1).map(([e,t],n)=>`c = mix(c, ${W1(t)}, clamp((t - ${rc[n][0].toFixed(2)}) / ${(e-rc[n][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`;function U1({scene:e,build:t,phone:n=!1,halve:o,visibleSun:s,visibleSunOn:i,billow:a=!0,still:l=!1}){let h=new Ie(new _a(2900,48,32),new ft({side:M0,fog:!1,depthWrite:!1}));h.material.defines={USE_UV:""};let u={value:0};h.material.onBeforeCompile=z=>{z.uniforms.uAirTile=Qn.air,z.uniforms.uAirDrift=u,z.uniforms.uVisibleSun=s,z.vertexShader=`varying vec3 vDomeDirection;
`+z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),z.fragmentShader=Ig+Cg+z.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);`)},h.material.customProgramCacheKey=()=>"sky-dome",h.renderOrder=2,e.add(h);let A=new Vn().load((n?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+t,z=>{o&&!n&&o(z)});n&&(A.userData.halved=!0),A.colorSpace=mo,A.wrapS=Rs;let f={value:0},c={value:0},m={value:new j},d=null;a&&(d=new Vn().load("./sky_billow.png?v="+t),d.wrapS=Rs,d.wrapT=Un,d.minFilter=Wt,d.generateMipmaps=!1);let g=2500,p=Math.tan(28.74*Math.PI/180),w=Math.tan(-12.196*Math.PI/180),b=g*.747*(p-w),v=new ft({map:A,side:M0,fog:!1,depthWrite:!1,transparent:!0});v.onBeforeCompile=z=>{z.uniforms.uVisibleSun=s,z.uniforms.uVisibleSunOn=i,z.uniforms.uSkyShift=f,z.uniforms.uSkyNear=c,d&&(z.uniforms.uSkyBillow=m,z.uniforms.uSkyBillowMap={value:d}),z.vertexShader=`varying vec3 vSkyDirection;
`+z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),z.fragmentShader=oc+`varying vec3 vSkyDirection;
`+Y0+j0+(d?`#define SKY_BILLOW
uniform vec3 uSkyBillow; uniform sampler2D uSkyBillowMap;
`:"")+z.fragmentShader,z.fragmentShader=z.fragmentShader.replace("#include <map_fragment>",`{ float hv = 0.717; float v = vMapUv.y;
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
         diffuseColor *= sampledDiffuseColor; }`),z.fragmentShader=z.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
       diffuseColor.a *= 1.0 - smoothstep(0.72, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, 0.16, vMapUv.y);   // bottom seam too`)};let E=new Ie(new jt(g,g,b,96,1,!0),v);E.position.y=g*.747*w+b/2,E.renderOrder=-2,E.onBeforeRender=(z,C,Q)=>{let T=Q.matrixWorld.elements;c.value=1-Rt.smoothstep(Math.hypot(T[12]-14,T[14]),45,100)},e.add(E);let B=h.geometry.index.array,r=h.geometry.parameters.widthSegments*6,y=13.5*r,x=B.slice(y,y+2*r);B.copyWithin(y,y+2*r),B.set(x.subarray(r),B.length-2*r),B.set(x.subarray(0,r),B.length-r),h.material.onBeforeRender=(z,C,Q,T)=>{let L=Q.matrixWorld.elements,H=0;if(A.version&&E.visible&&v.visible&&v.opacity===1&&E.layers.test(Q.layers)&&Q.isPerspectiveCamera&&Q.near<5&&L[12]**2+L[14]**2<1e6&&L[13]>-100&&L[13]<500){let D=Q.projectionMatrix.elements;H=L[13]<0||D[2]||D[6]?1:2}T.setDrawRange(0,T.index.count-r*H)};let I=0,S=Math.PI*2,R=Eg*_s.billowPeak/Math.sqrt(1.5);function k(z){I=z;let C=G1[0]*Math.sin(S*I/P1[0])+G1[1]*Math.sin(S*I/P1[1]);f.value=wg/360*C,u.value=I/9e3,m.value.set(...bg.map(Q=>R*Math.sin(S*I/Q)))}function M(z){l||k(I+z)}return{panoTex:A,billowTex:d,dome:h,band:E,shift:f,near:c,update:M,setTime:k,get t(){return I}}}var $n=.02,Va=9.8,O1=new j(.84,.24,.485).normalize(),Sg=`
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
  }`,q1=`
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
  ${q1}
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
  }`,Tg=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,Dg=`
  uniform float uAge, uOpacity; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,zg=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,_g=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${q1}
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
  }`;function V1({scene:e,camera:t,rand:n=Math.random}){let o=(oe,Z)=>oe+(Z-oe)*n(),s=0,i=[0,1,2].map(()=>{let oe={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uMap:{value:null},uSun:{value:O1},uSea:{value:$n},uWet:{value:1}},Z=new Ie(new ot,new zt({uniforms:oe,vertexShader:Sg,fragmentShader:Mg,side:ct,fog:!1}));return Z.visible=!1,Z.frustumCulled=!1,e.add(Z),{mesh:Z,u:oe,leap:null}}),a=i[0].mesh,l=!1;function h(oe){oe.material.map&&(oe.material.map.colorSpace=mo);for(let Z of i)Z.mesh.geometry=oe.geometry,Z.u.uMap.value=oe.material.map;l=!0}let u=new jt(1,1,1,48,8,!0),A=Array.from({length:6},()=>{let oe={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:O1},uC:{value:new j}},Z=new Ie(u,new zt({uniforms:oe,vertexShader:Qg,fragmentShader:Rg,transparent:!0,depthWrite:!1,side:ct,fog:!1}));return Z.visible=!1,Z.frustumCulled=!1,e.add(Z),{mesh:Z,u:oe,t0:-1e9,life:1}}),f=new _i(.5,40).rotateX(-Math.PI/2),c=Array.from({length:6},()=>{let oe={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new j}},Z=new Ie(f,new zt({uniforms:oe,vertexShader:zg,fragmentShader:_g,transparent:!0,depthWrite:!1,fog:!1}));return Z.visible=!1,Z.frustumCulled=!1,Z.renderOrder=-1,e.add(Z),{mesh:Z,u:oe,t0:-1e9,life:1,r:.5}}),m=new zo(1,1),d=Array.from({length:8},()=>{let oe={uAge:{value:0},uOpacity:{value:.2}},Z=new Ie(m,new zt({uniforms:oe,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:Dg,transparent:!0,depthWrite:!1,fog:!1}));return Z.visible=!1,Z.frustumCulled=!1,e.add(Z),{mesh:Z,u:oe,t0:-1e9,life:1.3,p:new j,size:.4}}),g=160,p=new ot,w=new Float32Array(g*12),b=[];for(let oe=0;oe<g;oe++){w.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],oe*12);let Z=oe*4;b.push(Z,Z+1,Z+2,Z,Z+2,Z+3)}p.setAttribute("position",new Ne(w,3)),p.setIndex(b),p.userData.dynamic=!0;let v=new Ne(new Float32Array(g*12),3),E=new Ne(new Float32Array(g*12),3),B=new Ne(new Float32Array(g*4).fill(-1e9),1),r=new Ne(new Float32Array(g*4),1);p.setAttribute("aP0",v),p.setAttribute("aV0",E),p.setAttribute("aT0",B),p.setAttribute("aSize",r);let y={uT:{value:0},uPx:{value:.001},uSea:{value:$n}},x=new Ie(p,new zt({uniforms:y,vertexShader:kg,fragmentShader:Tg,transparent:!0,depthWrite:!1,side:ct,fog:!1}));x.frustumCulled=!1,x.visible=!1,e.add(x);let I=0,S=-1;function R(oe,Z,$,me=s){let he=I;I=(I+1)%g;for(let ue=he*4;ue<he*4+4;ue++)v.setXYZ(ue,oe.x,oe.y,oe.z),E.setXYZ(ue,Z.x,Z.y,Z.z),B.setX(ue,me),r.setX(ue,$);v.needsUpdate=E.needsUpdate=B.needsUpdate=r.needsUpdate=!0,S=Math.max(S,me+1.7)}let k=null,M=0,z=[-1e9,-1e9,-1e9,-1e9];function C(oe){k=oe}let Q=oe=>oe.reduce((Z,$)=>s-$.t0>$.life?$:s-Z.t0>s-$.t0?Z:$,oe[0]),T=new j,L=new j;function H(oe,Z,$,me,he=0){let ue=$?1+.6*he:.45,ve=$?.8:.4,le=Q(A);le.t0=s,le.life=ve,le.mesh.position.set(oe,$n-.01,Z),le.mesh.visible=!0,le.u.uR0.value=$?.08:.04,le.u.uR1.value=$?.15*ue:.08,le.u.uH.value=$?o(.4,.52)*ue:o(.22,.3),le.u.uSeed.value=n(),le.u.uC.value.set(oe,$n,Z);let Me=Q(c);Me.t0=s,Me.life=$?3.2:2,Me.r=$?.55*ue:.3,Me.mesh.position.set(oe,$n+.004,Z),Me.mesh.visible=!0,Me.u.uSeed.value=n(),Me.u.uC.value.set(oe,$n,Z);let ze=Math.round($?o(22,34)*Math.min(ue,1.4):o(8,12)),ke=le.u.uR1.value;for(let se=0;se<ze;se++){let pe=o(0,Math.PI*2),re=o(55,80)*Math.PI/180,ie=$?o(1.5,3):o(1.1,2.2);T.set(oe+Math.cos(pe)*ke*.8,$n+o(.02,.12),Z+Math.sin(pe)*ke*.8),L.set(Math.cos(pe)*Math.cos(re)*ie+me.x*.15,Math.sin(re)*ie,Math.sin(pe)*Math.cos(re)*ie+me.z*.15),R(T,L,o(.015,.03),s+($?.06:0)+o(0,.05))}if($)for(let se=0;se<3;se++){let pe=Q(d);pe.t0=s+.05*se,pe.life=o(1,1.5),pe.size=o(.35,.6)*ue,pe.p.set(oe+o(-.15,.15),$n+o(.1,.25),Z+o(-.15,.15)),pe.u.uOpacity.value=o(.05,.1)}if(k){let se=M;M=(M+1)%4,k[se].set(oe,Z,0,$?1:.6),z[se]=s}}let D=new eo,_=new eo,P=new tt,W=new j(0,1,0),F=new j(0,0,1),N=new j,G=new j,U=new j;function q(oe,Z,$=o(0,Math.PI*2)){let me=l&&i.find(Ce=>!Ce.leap);if(!me)return!1;let he=o(.5,.66),ue=o(.4,.75),ve=.55*he,le=ue+ve,Me=Math.sqrt(2*le/Va),ze=2*Me,ke=Va*Me,se=o(1.7,2.6),pe=se/ze,re=(ke-Math.sqrt(ke*ke-2*Va*ve))/Va,ie=n()<.55?o(.6,1):o(0,.3);return me.leap={t0:s,L:he,dur:ze,vy:ke,vh:pe,dir:new j(Math.cos($),0,Math.sin($)),x0:oe,z0:Z,depth:ve,tOut:re,tIn:ze-re,roll:(n()<.5?-1:1)*(.15+.75*ie),slap:ie,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},me.mesh.scale.setScalar(he),me.mesh.visible=!0,!0}let V=[];function O(oe){if(!l)return!1;let Z=s,$=o(0,Math.PI*2),me=null;for(let he of oe){let ue=he===me;me=he,ue||($=o(0,Math.PI*2)),V.push({at:Z,x:he.x+(ue?o(-1.6,1.6):0),z:he.z+(ue?o(-1.6,1.6):0),a:$+o(-.5,.5)}),Z+=ue?o(.25,1.1):o(.4,2.2)}return!0}function Y(oe,Z,$){return $.set(oe.x0+oe.dir.x*oe.vh*Z,$n-oe.depth+oe.vy*Z-.5*Va*Z*Z,oe.z0+oe.dir.z*oe.vh*Z)}function te(oe,Z){let $=oe.leap,me=s-$.t0,he=oe.u;if(me>$.dur+.25){oe.leap=null,oe.mesh.visible=!1;return}Y($,me,oe.mesh.position);let ue=Math.max(0,me-.05);G.set($.dir.x*$.vh,$.vy-Va*ue,$.dir.z*$.vh),P.lookAt(G,N,W),D.setFromRotationMatrix(P);let ve=Math.min(1,Math.max(0,(me-$.tOut)/Math.max($.tIn-$.tOut,.01)));D.multiply(_.setFromAxisAngle(F,$.roll*(ve*ve*(3-2*ve)))),oe.mesh.quaternion.copy(D);let le=me-$.tOut,Me=me<$.tOut?1:Math.exp(-Math.max(0,le)/.12);$.phase+=Z*(me<$.tOut?8:5)*6.2832,he.uPhase.value=$.phase,he.uAmp.value=.1*Me+.012,he.uFlex.value=$.kick*.5*(.15*ee(.55,.95,ve)-.1*Math.exp(-Math.max(0,le)/.1)*(me>$.tOut?1:0)),le>0&&le<.22&&n()<Math.min(1,Z*50)&&(oe.mesh.localToWorld(U.set(0,0,-.42)),R(U,G.clone().multiplyScalar(.5).add(L.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),$.crossed===0&&me>=$.tOut&&($.crossed=1,Y($,$.tOut,T),H(T.x,T.z,!1,G)),$.crossed===1&&me>=$.tIn&&($.crossed=2,Y($,$.tIn,T),H(T.x,T.z,!0,G,$.slap))}function ee(oe,Z,$){let me=Math.min(1,Math.max(0,($-oe)/(Z-oe)));return me*me*(3-2*me)}function ae(oe){s+=oe;for(let Z=V.length-1;Z>=0;Z--)if(s>=V[Z].at){let $=V.splice(Z,1)[0];q($.x,$.z,$.a)}for(let Z of i)Z.leap&&te(Z,oe);for(let Z of A){let $=(s-Z.t0)/Z.life;Z.mesh.visible=$>=0&&$<=1,Z.mesh.visible&&(Z.u.uAge.value=$)}for(let Z of c){let $=(s-Z.t0)/Z.life;Z.mesh.visible=$>=0&&$<=1,Z.mesh.visible&&(Z.u.uAge.value=$,Z.mesh.scale.setScalar(2*Z.r*(.45+.55*(1-Math.pow(1-Math.min(1,$*3),2)))))}for(let Z of d){let $=(s-Z.t0)/Z.life;Z.mesh.visible=$>=0&&$<=1,Z.mesh.visible&&(Z.u.uAge.value=$,Z.mesh.position.copy(Z.p).y+=.12*$*Z.life,Z.mesh.quaternion.copy(t.quaternion),Z.mesh.scale.setScalar(Z.size*(.7+.6*$)))}if(x.visible=s<S,y.uT.value=s,x.visible&&(y.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),k)for(let Z=0;Z<4;Z++){let $=s-z[Z];$>4.5?k[Z].w=0:k[Z].z=$}}return{fish:a,fishes:i.map(oe=>oe.mesh),setModel:h,setRipples:C,start:q,school:O,update:ae,splash:H,parts:{crowns:A,foams:c,mists:d,drops:x},get active(){return V.length>0||i.some(oe=>oe.leap)},get ready(){return l}}}var{sin:Ka,cos:Ls,PI:Ya,min:Jr,max:Xr,hypot:Lg,abs:j1}=Math,J0=2*Ya,Fg=(e,t,n)=>e+(t-e)*n;var So=6,ja=7,K1=[.9,1.02,1.08,1.04,.92,.66],Hg=.088,Y1={full:[0,3,1,4,0,2,5,So,So,So,So,So,ja,ja],light:[0,3,1,4,2,So,So,So,ja,ja]},Ng=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],Pg=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],Gg=(e,t)=>{let n=e.length-1,o=Jr(n-1e-6,Xr(0,t*n)),s=Math.floor(o),i=o-s,a=l=>e[Xr(0,Jr(n,l))];return[0,1].map(l=>{let h=a(s-1)[l],u=a(s)[l],A=a(s+1)[l],f=a(s+2)[l];return .5*(2*u+(A-h)*i+(2*h-5*u+4*A-f)*i*i+(3*u-h-3*A+f)*i*i*i)})};function Wg(e,t,n){let o=Gg(t?Pg:Ng,n),s=(l,h)=>Xr(0,1-j1(n-l)/h),i=Xr(0,Jr(1,(o[0]-.35)/.3)),a=1;return e===1&&(a+=t?.13*s(.5,.09):.1*s(.34,.07)-.05*s(.46,.12)),e>=2&&e<=4&&(a+=i*(t?.022*Ls(n*J0*11)+(e===2?0:.1*s(.5,.06)):.016*Ls(n*J0*14)+.055*s(.41,.05)-.045*s(.56,.1))),e===5&&(a-=t?.05:.03*s(.4,.2)),[o[0]*a,o[1]*a]}function Ug(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(a,l,h,u,A)=>(a.pos.push(...l),a.nor.push(...h),a.part.push(...u),a.ink.push(...A),a.pos.length/3-1);e.forEach((a,l)=>{let h=l*7%10/10,u=(f,c)=>f.forEach(([m,d,g,p,w],b)=>{let v=f[Xr(0,b-1)],E=f[Jr(f.length-1,b+1)],B=-(E[1]-v[1])/(j1(E[0]-v[0])+1e-6);for(let r=0;r<c;r++){let y=r/c*J0,x=Lg(1,B),I=o(t,[d*Ls(y),p+g*Ka(y),m],[Ls(y)/x,Ka(y)/x,B/x],[l,0,h,a],w);if(b){let S=I-c,R=I-r+(r+1)%c;t.index.push(S,R-c,I,R-c,R,I)}}}),A=(f,c,m)=>f.forEach((d,g)=>{let p=o(t,[d[0]-c,d[1],d[2]],[0,1,0],[l,0,h,a],m);o(t,[d[0]+c,d[1]+c,d[2]],[0,1,0],[l,0,h,a],m),g&&t.index.push(p-2,p-1,p,p-1,p+1,p)});if(a<6){let f=Hg*K1[a],c=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][a],m=c.map(g=>g*.42),d=K1[a];u([[-.03,3e-4,3e-4,0,m],[-.0285,.0026,.0024,0,m],[-.024,.0033,.003,0,m],[-.0205,.0024,.0024,0,m],[-.016,.0044,.0044,4e-4,c],[-.008,.0054,.0052,6e-4,c],[-.001,.004,.004,0,c],[.004,.0032,.0031,0,m],[.014,.0036,.0034,-4e-4,m],[.026,.0026,.0025,-.0012,m],[.035,4e-4,4e-4,-.002,m]].map(([g,p,w,b,v])=>[g*d,p*d,w*d,b*d,v]),8);for(let g of[-1,1]){A([[g*.0014,.002,-.0275],[g*.007,.006,-.0385],[g*.012,.0085,-.048]].map(p=>p.map(w=>w*d)),42e-5*d,[.1,.075,.055]),A([[g*.0118,.0084,-.0476],[g*.013,.009,-.05]].map(p=>p.map(w=>w*d)),.0011*d,[.16,.1,.05]);for(let p of[-.016,-.009,-.003])A([[g*.003,-.003,p],[g*.009,-.004,p-.003],[g*.012,-.013,p-.001]].map(w=>w.map(b=>b*d)),4e-4*d,[.08,.06,.045])}for(let g of[-1,1])for(let p of[1,0]){let b=[.34,.72,1],v=p?5e-4:-.0085,E=o(t,[g*.0028*d,.0016,v*d],[0,1,0],[l,g*(1+p),0,a],[0,0,0]),B=b.map(r=>Array.from({length:27},(y,x)=>{let[I,S]=Wg(a,p,x/26).map(k=>k*r),R=.055*Ka(Jr(1,I)*Ya)+(p?0:.01);return o(t,[g*(.0028*d+I*f),.0016+R*f,v*d-S*f],[-g*.16*Ls(Jr(1,I)*Ya),1,0],[l,g*(1+p),r,a],[I,S,x/26])}));for(let r=0;r<26;r++){t.index.push(E,B[0][r],B[0][r+1]);for(let y of[0,1])t.index.push(B[y][r],B[y+1][r],B[y][r+1],B[y][r+1],B[y+1][r],B[y+1][r+1])}}}else if(a===So){let f=[.016,.014,.013],c=[.62,.37,.03],m=[.72,.68,.58];u([[-.018,3e-4,3e-4,-.001,f],[-.0172,.0034,.0032,-.001,f],[-.0135,.0043,.0042,-6e-4,f],[-.0112,.004,.004,0,c],[-.0085,.0068,.0066,8e-4,c],[-.0062,.0077,.0075,.001,f],[-.001,.0076,.0074,8e-4,f],[.0015,.0066,.0064,4e-4,c],[.004,.008,.0076,2e-4,c],[.0058,.0085,.0081,0,f],[.011,.0084,.0079,-8e-4,f],[.0128,.0078,.0074,-.0012,m],[.0168,.0052,.005,-.0024,m],[.019,4e-4,4e-4,-.0032,m]],10);for(let d of[-1,1]){A([[d*.0012,.0016,-.0168],[d*.0036,.0052,-.0205],[d*.0052,.0034,-.0238]],45e-5,f),[-.008,-.004,.001].forEach((g,p)=>A([[d*.0045,-.004,g],[d*.0085,-.0075,g+.001+.002*p],[d*.0075,-.0125,g+.003+.003*p]],p===2?.0013:7e-4,p===2?[.42,.22,.02]:f));for(let g of[0,1])s(l,d,g,g?.0125:.0185,g?.0052:.0068,[d*.0052,.0062,g?-.001:-.004],a,.28)}}else{let f=[.1,.3,.06],c=[.02,.2,.52],m=[.012,.022,.03],d=[.03,.16,.12],g=[[-.033,4e-4,4e-4,0,d],[-.032,.0048,.0036,0,d],[-.0285,.0062,.0046,0,d],[-.025,.005,.004,0,d],[-.0238,.0022,.0022,0,m],[-.0215,.0046,.0048,2e-4,f],[-.014,.0062,.0068,8e-4,f],[-.007,.0052,.0056,4e-4,f],[-.003,.0034,.0034,0,m]];for(let p=0;p<=18;p++){let w=p/18;g.push([w*.078,Fg(.0032,.0021,w**.6)*(1+.22*Xr(0,w-.8)*5),.0024,-.0016*Ka(w*Ya*.9)-.004*w*w,p%2?c:p%4?[.016,.11,.3]:m])}g.push([.08,3e-4,3e-4,-.004,m]),u(g,8);for(let p of[-1,1]){A([[p*.001,-.004,.078],[p*.0026,-.0042,.0865]],9e-4,m);for(let w of[0,1])s(l,p,w,.064,w?.0185:.015,[p*.003,.0062,w?-.005:-.015],a,w?-.1:.1)}}});function s(a,l,h,u,A,f,c,m){let d=c===So?7:12,g=-1;for(let p=0;p<=d;p++){let w=p/d,b=A*(c===So?Ka(Ya*(.08+.88*w))**.7:Jr(1,.22+3.2*w)**.7*(1-Xr(0,(w-.72)/.28)**2.2)**.5*(h?1-.25*w:.78+.22*w)),v=-m*u*w,E=[.38,-.62].map(B=>o(n,[f[0]+l*w*u,f[1]+.04*u*Ka(w*Ya),f[2]+v-B*b],[0,1,0],[a,l*(1+h),w,c],[w*u,B*b,B>0?0:1]));g>=0&&n.index.push(g,g+1,E[0],g+1,E[1],E[0]),g=E[0]}}let i=a=>{let l=new ot;for(let[h,u,A]of[["position",3,a.pos],["normal",3,a.nor],["part",4,a.part],["ink",3,a.ink]])l.setAttribute(h,new De(A,u));return l.setIndex(a.index),l.boundingSphere=new Ut(new j,1e4),l};return{solid:i(t),clear:i(n)}}var Og=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,J1=`const vec3 SUN = vec3(.840, .242, .485);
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
}`,Vg=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${J1}
${qg}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),Kg=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${J1}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function X1({scene:e,phone:t=!1}){let n=t?Y1.light:Y1.full,o=n.length,s=Array.from({length:o},()=>new vt),i=Array.from({length:o},()=>new vt),a={value:0},{solid:l,clear:h}=Ug(n),u={flyAt:{value:s},flyHow:{value:i},flyClock:a},A=(g,p,w)=>{let b=new Ie(g,new zt({uniforms:u,vertexShader:Og(o),fragmentShader:p,side:ct,fog:!1,...w}));return b.frustumCulled=!1,b.visible=!1,b.matrixAutoUpdate=!1,e.add(b),b},f=A(l,Vg,{}),c=A(h,Kg,{transparent:!0,depthWrite:!1});f.name="insects",c.name="insect_wings",c.renderOrder=3;let m=g=>n.flatMap((p,w)=>(g==="butterfly"?p<6:p===g)?[w]:[]);function d(g,p,w,b,v,E,B,r,y=1){s[g].set(p,w,b,v),i[g].set(E,B,r,y)}return{mesh:f,wings:c,roll:n,of:m,pose:d,at:s,how:i,clock:a,held:!1,away:g=>{i[g].w=0},show(){f.visible=i.some(g=>g.w>0),c.visible=n.some((g,p)=>g>=So&&i[p].w>0)}}}var Yg=e=>Math.min(1,Math.max(0,e));function jo(e){let t=Yg(e);return t*t*(3-2*t)}function $1(e,t,n,o,s=.02){let i=n-s;if(!e||i<-.05||i>.055)return n;let a=(t-e.x0)/e.cw-.5,l=(o-e.z0)/e.ch-.5,h=Math.floor(a),u=Math.floor(l),A=e.N;if(h<2||h>=A-3||u<2||u>=A-3)return n;let f=a-h,c=l-u,m=0;for(let g=0,p=h-2+A*(u-2);g<6;g++,p+=A){let w=g===0?1-c:g===1?4-3*c:g===2?6-2*c:g===3?4+2*c:g===4?1+3*c:c,b=e.h;m+=w*((1-f)*b[p]+(4-3*f)*b[p+1]+(6-2*f)*b[p+2]+(4+2*f)*b[p+3]+(1+3*f)*b[p+4]+f*b[p+5])}let d=m/256-n;return n+Math.max(-.011,Math.min(.011,d))*jo((.054-i)/.035)*jo((i+.05)/.031)*jo((.036-Math.abs(d))/.02)}function ac(e,t){let n=Math.sqrt(Math.min((e-10.75)**2+(t-15.08)**2,(e+8.9)**2+(t+18.1)**2)),o=.57*Math.sin(.63*e+.42*t)+.43*Math.sin(1.37*t-.89*e+1.6);return 1-jo((n-1.16)/1.81)*(1-.68*jo((o-.22)/.69))}function Z1(e,t){let n=jo((t-13.55)/1.67),o=10.6-.29*jo((t-11.45)/2.75)+.06*n;return Math.abs(e-o)-(.27+.13*n)}function eu(e,t){return Math.max(11.85-t,t-15.66,Z1(e,t))}function jg(e,t){let n=e<10.45?1.7:4.4,o=jo((t-12.2)/.9);return Z1(e,t)+o*(.085*Math.sin(2.7*t+n)+.045*Math.sin(6.1*t+2.3*n))-.4*jo((t-14.05)/1.05)}function tu(e,t){return jo((t-11.65)/1.3)*jo((15.7-t)/.45)*(1-jo(jg(e,t)/.31))}function ou(e){return .02+.0027*Math.sin(.89*e)+.00125*Math.sin(1.53*e+.52)+55e-5*Math.sin(.49*e+2.2)}var gt={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},X0=`
const vec2 pierCentre=vec2(${gt.centre}), pierAxis=vec2(${gt.axis});
vec2 pierFrame(vec2 p){
  return vec2(dot(pierAxis,p),dot(vec2(-pierAxis.y,pierAxis.x),p));
}
vec2 pierFoot(vec2 q){
  float pair=step(1.26,abs(q.x));
  return vec2(abs(q.x)-${gt.end[0]}*pair,abs(q.y)-mix(${gt.middle},${gt.end[1]},pair));
}
float mooringFoot(vec2 q){
  return length((q-vec2(${gt.mooring}))*.76);
}
`,$0=X0+`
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
`,nu=`
${$0}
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
`;var{sin:Fo,cos:Cr,PI:el,min:Jg,max:Xg,abs:tl,hypot:ru,sqrt:su}=Math,Ja=2*el,$g=(e,t,n)=>e+(t-e)*n,sc=[36,52],kn=.02,ol=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],Zg=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],e3=(e,t)=>{let n=e-gt.centre[0],o=t-gt.centre[1];return tl(n*gt.axis[0]+o*gt.axis[1])<5.5&&tl(o*gt.axis[0]-n*gt.axis[1])<2.4},au=[-.72,-.17];function iu(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let s of ol){let i=[];for(let a=0;a<9e3&&i.length<s.pads;a++){let l=n()*Ja,h=s.r*su(n()),u=s.at[0]+Cr(l)*h*1.25,A=s.at[1]+Fo(l)*h,f=n()*Ja,c=n(),m=e(u,A);if(m==null||m<au[0]||m>au[1]||Zg.some(([g,p,w])=>ru(u-g,A-p)<w)||e3(u,A))continue;let d=.085+.085*c**1.3;i.some(g=>ru(g[0]-u,g[2]-A)<.98*(g[3]+d))||i.push([u,m,A,d,f,c])}o.push(...i)}return{pads:o}}function cu(e,{level:t,time:n},o=!1){let s=iu(e).pads,i=[],a=[],l=[],h=[],u=o?16:22,A=(g,p,w)=>(i.push(...g),a.push(p[0],p[1]),l.push(...w),i.length/3-1);for(let[g,,p,w,b,v]of s){let E=v>.82?.02:.004,B=[0,.5,.86,1],r=i.length/3;B.forEach((y,x)=>{for(let I=0;I<=u;I++){let S=b+.2+(Ja-.4)*I/u,R=1+.03*Fo(S*5+v*30)+.02*Fo(S*9),k=w*y*(x?R:0),M=x?1:0;A([g+Cr(S)*k*M,kn+.007+E*y**4*(1+.5*Fo(S*3+v*9))+.0025*y*y*Fo(S*4+v*20),p+Fo(S)*k*M],[g,p],[v*.9,(S-b)/Ja,y])}});for(let y=0;y<B.length-1;y++)for(let x=0;x<u;x++){let I=r+y*(u+1)+x;y&&h.push(I,I+1,I+u+1),h.push(I+1,I+u+2,I+u+1)}}let f=s.filter((g,p)=>p%4===1&&g[5]<.8);f.forEach(([g,,p,w,b,v],E)=>{let B=b+3,r=g+Cr(B)*w*1.05,y=p+Fo(B)*w*1.05,x=.07+.02*(v*7.3%1),I=E%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([R,k,M,z,C],Q)=>{for(let T=0;T<R;T++){let L=b+(T+Q*.37)/R*Ja,H=x*k,D=$g(1.35,M,I),_=Cr(L),P=Fo(L),W=i.length/3;for(let F=0;F<=3;F++)for(let N=-1;N<=1;N++){let G=F/3,U=z/.024*.3*x*Fo(el*Jg(1,.12+G*.8))**.8*(F===3?.1:1)*N,q=H*Fo(D)*G+H*.22*G*G-H*.16*(1-tl(N))*Fo(el*G);A([r+_*(H*Cr(D)*G+.006)-P*U,kn+.012+.004*Q+q,y+P*(H*Cr(D)*G+.006)+_*U],[g,p],[C+v*.9,N,G])}for(let F=0;F<3;F++)for(let N=0;N<2;N++){let G=W+F*3+N;h.push(G,G+1,G+3,G+1,G+4,G+3)}}}),I===1)for(let R=0;R<14;R++){let k=R*2.4,M=.004+.016*su(R/14),z=Cr(k),C=Fo(k),Q=kn+.03+.014*(1-R/20),T=i.length/3;A([r+z*M*.5-C*.002,kn+.018,y+C*M*.5+z*.002],[g,p],[3,0,0]),A([r+z*M*.5+C*.002,kn+.018,y+C*M*.5-z*.002],[g,p],[3,0,0]),A([r+z*M*1.3,Q,y+C*M*1.3],[g,p],[3,0,1]),h.push(T,T+1,T+2)}});let c=new ot;c.setAttribute("position",new De(i,3)),c.setAttribute("floats",new De(a,2)),c.setAttribute("made",new De(l,3)),c.setIndex(h),c.computeVertexNormals();{let g=c.attributes.normal;for(let p=0;p<g.count;p++)g.getY(p)<0&&g.setXYZ(p,-g.getX(p),-g.getY(p),-g.getZ(p))}let m=new ft({side:ct});m.name="water_lilies",m.customProgramCacheKey=()=>"water-lilies",m.onBeforeCompile=g=>{Object.assign(g.uniforms,{lilyLevel:t,lilyTime:n}),g.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+g.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${kn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(kn-.05).toFixed(3)}, floats.y), smoothstep(${sc[0].toFixed(1)}, ${sc[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),g.fragmentShader=`varying vec3 vLily;
`+g.fragmentShader.replace("#include <color_fragment>",t3)};let d=new Ie(c,m);return d.name="water_lilies",d.userData.pads=s.length,d.userData.flowers=f.length,c.computeBoundingSphere(),d}var Z0={toward:[-.866,-.5],run:1.02};function lu(e,{level:t},n=!1){let o=n?9:14,s=[],i=[],a=[];for(let[A,,f,c,m]of iu(e).pads){let d=Xg(.03,kn-e(A,f)),g=d*Z0.run;for(let[p,w,b,v,E,B]of[[-.012,-.008,1.02,1.2,0,.34],[Z0.toward[0]*g,Z0.toward[1]*g,.84,1.1+.35*d,d/1.33,.52*Math.exp(-d*.9)]]){let r=s.length/3,y=A+p,x=f+w,I=(S,R,k)=>{s.push(y+Cr(R)*c*S,kn+.0035,x+Fo(R)*c*S),i.push(E,k)};I(0,0,B);for(let[S,R]of[[b*.82,B],[b*v,0]])for(let k=0;k<o;k++)I(S,m+k/o*Ja,R);for(let S=0;S<o;S++){let R=r+1+S,k=r+1+(S+1)%o;a.push(r,k,R,R,k,R+o,k,k+o,R+o)}}}let l=new ot;l.setAttribute("position",new De(s,3)),l.setAttribute("shade",new De(i,2)),l.setIndex(a),l.computeBoundingSphere();let h=new zt({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:ct,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${kn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(sc[0]*.7).toFixed(1)}, ${sc[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),u=new Ie(l,h);return u.name="lily_shade",u.renderOrder=2,u}var t3=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var Zn=.02,nl=new j(14,0,0),Xa={c:new j(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function fu(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var $a=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function ic(e,t={},{side:n=ct,blending:o=Jf}={}){return new zt({uniforms:{uColor:{value:new lt},uColor2:{value:new lt},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function Au({scene:e,camera:t,groundY:n,still:o=!1,lightTier:s=!1,seed:i=Math.random()*1e9|0}){let a=fu(i),l=(J,X)=>J+(X-J)*a(),h=0,u=new j,A=new j;function f(J,X,ce=.7){t.getWorldDirection(u),u.y=0,u.lengthSq()<1e-6&&u.set(0,0,-1),u.normalize();let we=Math.atan2(u.x,u.z)+(a()-.5)*ce,Ee=l(J,X);return new j(t.position.x+Math.sin(we)*Ee,0,t.position.z+Math.cos(we)*Ee)}let c=X1({scene:e,phone:s}),m=c.of("butterfly").map(J=>({id:J,ph:a()*10,pos:new j,vel:new j,goal:null,rest:0,h:.85,yaw:a()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),d=[],g={x0:-14,x1:38,z0:-20,z1:18},p=()=>!1;function w(J,X,ce){for(let we=0;we<30;we++){let Ee=J?new j(J.x+l(-ce,ce),0,J.z+l(-ce,ce)):new j(l(g.x0,g.x1),0,l(g.z0,g.z1));if(!(J&&Math.hypot(Ee.x-J.x,Ee.z-J.z)<X)&&n(Ee.x,Ee.z)>.25&&!p(Ee.x,Ee.z))return Ee}return null}let b=!1,v=!1,E=l(15,35);function B(J){let X=m[0],ce=J?new j(J.x,0,J.z):w(f(5,8,.3),0,1.5);return ce?(X.pos.set(ce.x,n(ce.x,ce.z)+X.h,ce.z),X.goal=w(ce,1,3),v=!0,!0):!1}let r=(J,X)=>(J[0]-X[0])**2+(J[1]-X[1])**2+(J[2]-X[2])**2;function y(J,X){let ce=d.filter(we=>we[3]>1&&!m.some(Ee=>Ee!==J&&Ee.perch&&r(Ee.perch,we)<.06));return ce.length?(J.perch=X||ce[Math.floor(a()*ce.length)],J.sat=0,J.stay=l(9,26),!0):!1}function x(J,X,ce,we){let Ee=J.perch,He=A.set(Ee[0]-J.pos.x,0,Ee[2]-J.pos.z),Ze=He.length(),Tt=Ee[1]+.012;if(J.sat){J.sat+=X,J.pos.lerp(A.set(Ee[0],Tt,Ee[2]),Math.min(1,X*5));let Qt=.16+1.3*$a(-.1,.75,Math.sin(ce*.55)+.35*Math.sin(ce*1.9));J.open+=(Qt-J.open)*Math.min(1,X*3.2),(J.sat>J.stay||t.position.distanceToSquared(J.pos)<.12)&&(J.perch=null,J.rest=0,J.goal=w(J.pos,2,6)||w()||J.goal,J.vel.set(0,0,.6))}else{let Qt=Math.min(1.1,.25+Ze*.9),Bo=Math.atan2(He.z,He.x)+Math.min(1,Ze)*(.8*Math.sin(ce*.9)+.5*Math.sin(ce*2.3));J.vel.lerp(A.set(Math.cos(Bo)*Qt,0,Math.sin(Bo)*Qt),Math.min(1,X*4)),Ze<.25?(J.pos.x+=(Ee[0]-J.pos.x)*Math.min(1,X*3.5),J.pos.z+=(Ee[2]-J.pos.z)*Math.min(1,X*3.5)):J.pos.addScaledVector(J.vel,X);let Dt=Tt+Math.min(.7,Ze*.6)+.06*Math.sin(ce*3.1)*Math.min(1,Ze);J.pos.y+=(Dt-J.pos.y)*Math.min(1,X*3),J.vel.lengthSq()>1e-4&&Ze>.12&&(J.yaw=Math.atan2(-J.vel.x,-J.vel.z)),J.open=.22+1.02*(.5+.5*Math.sin(ce*24)),Ze<.02&&Math.abs(Tt-J.pos.y)<.02&&(J.sat=.001)}c.pose(J.id,J.pos.x,J.pos.y,J.pos.z,J.yaw,.03*Math.sin(ce*1.3),J.sat?.22:.1,J.open,we)}let I=c.of(So).map(J=>({id:J,from:null,to:null,t0:0,fly:1,hold:1,ph:a()*9,yaw:0}));function S(J){let X=J.to||d[Math.floor(a()*d.length)],ce=null;for(let we=0;we<14;we++){let Ee=d[Math.floor(a()*d.length)],He=r(Ee,X);He>.004&&!I.some(Ze=>Ze.to===Ee)&&(!ce||He<r(ce,X)&&a()<.85)&&(ce=Ee)}J.from=X,J.to=ce||X,J.t0=h,J.fly=.7+Math.sqrt(r(J.from,J.to))/.85,J.hold=l(1.2,5)}function R(){if(!d.length||o&&!k){I.forEach(J=>c.away(J.id));return}for(let J of I){(!J.to||h-J.t0>J.fly+J.hold)&&S(J);let X=Math.min(1,(h-J.t0)/J.fly),ce=$a(0,1,X),we=Math.sin(X*Math.PI),Ee=h*1.7+J.ph,He=[0,1,2].map(Qt=>J.to[Qt]-J.from[Qt]),Ze=X>=1,Tt=Ze?.9*Math.sin(Ee*.8):0;if(X<.85&&He[0]*He[0]+He[2]*He[2]>1e-4){let Qt=Math.atan2(-He[0],-He[2]);J.yaw+=Math.atan2(Math.sin(Qt-J.yaw),Math.cos(Qt-J.yaw))*.12}c.pose(J.id,J.from[0]+He[0]*ce+.05*we*Math.sin(Ee*3.1),J.from[1]+He[1]*ce+.012+we*(.07+.05*Math.sin(Ee*2.3)),J.from[2]+He[2]*ce+.05*we*Math.cos(Ee*2.7),J.yaw+Tt,.1*we*Math.sin(Ee*3.1),Ze?.35+.08*Math.sin(Ee*4):-.12,Ze?0:1)}}let k=!1;function M(J){if(b||(b=!0,m.forEach(X=>{let ce=w();ce&&(X.pos.set(ce.x,n(ce.x,ce.z)+.85,ce.z),X.goal=w(ce,2,8))})),o&&!v){m.forEach(X=>c.away(X.id));return}if(!o&&h>=E){let X=m[Math.floor(a()*m.length)],ce=w(f(4,9,.5),0,1.5);ce&&(X.goal=ce),E=h+l(30,70)}m.forEach((X,ce)=>{if(!X.goal)return;let we=h+X.ph,Ee=!o||X===m[0]||X.stay>1e5?1:0;if(X.perch){x(X,J,we,Ee);return}let He=A.set(X.goal.x-X.pos.x,0,X.goal.z-X.pos.z),Ze=He.length();if(Ze<.6&&(X.rest+=J,X.rest>l(.5,3))){if(d.length&&a()<.3&&y(X))return;X.goal=a()<.75?w(X.pos,2,7)||X.goal:w()||X.goal,X.rest=0}let Tt=Math.atan2(He.z,He.x)+1.1*Math.sin(we*.9)+.6*Math.sin(we*2.3+ce),Qt=(Ze<.6?.35:1.1)*(.75+.35*Math.sin(we*3.1));if(X.vel.lerp(new j(Math.cos(Tt)*Qt,0,Math.sin(Tt)*Qt),Math.min(1,J*3)),p(X.pos.x,X.pos.z)){let Kt=w();Kt&&(X.pos.set(Kt.x,n(Kt.x,Kt.z)+X.h,Kt.z),X.goal=w(Kt,2,8)||Kt)}else p(X.pos.x+X.vel.x*J,X.pos.z+X.vel.z*J)?(X.vel.multiplyScalar(-.6),X.goal=w(X.pos,2,7)||w()||X.goal):X.pos.addScaledVector(X.vel,J);p(X.goal.x,X.goal.z)&&(X.goal=w(X.pos,2,7)||w()||X.goal);let Bo=Math.sin(we*24)*(Math.sin(we*.7+ce)>-.55?1:.12),Dt=n(X.pos.x,X.pos.z);!(Dt>.1)&&X.goal&&(X.goal=w(X.pos,0,4)||w()),X.pos.y+=(Math.max(Dt,.02)+X.h+.3*Math.sin(we*.8+ce)+.08*Bo-X.pos.y)*Math.min(1,J*4),X.vel.lengthSq()>1e-6&&(X.yaw=Math.atan2(-X.vel.x,-X.vel.z)),X.open=.22+1.02*(.5+.5*Bo),c.pose(X.id,X.pos.x,X.pos.y,X.pos.z,X.yaw,.15*Math.sin(we*1.7),.12,X.open,Ee)})}let z=c.of(ja).map(J=>({id:J,pos:new j,yaw:0,from:new j,to:new j,t0:0,hold:0})),C=null,Q=l(8,18);function T(){t.getWorldDirection(u);let J=ol.filter(({at:[X,ce]})=>{let we=X-t.position.x,Ee=ce-t.position.z,He=Math.hypot(we,Ee);return He>2&&He<24&&(we*u.x+Ee*u.z)/He>.3});if(J.length){let{at:[X,ce]}=J[Math.floor(a()*J.length)];return new j(X,Zn,ce)}for(let X=0;X<24;X++){let ce=f(3,16,1.1),we=n(ce.x,ce.z);if(we>-.25&&we<.18)return ce.y=Math.max(we,Zn),ce}return null}function L(J){let X=J||T();if(!X)return!1;let ce=a()<.6?1:2;return C={t0:h,dur:l(26,48),c:X,n:ce},z.forEach((we,Ee)=>{we.from.set(X.x+l(-1,1),X.y+l(.9,1.4),X.z+l(-1,1)),we.to.copy(we.from),we.t0=h,we.hold=l(.6,2),we.pos.copy(we.from),Ee>=ce&&c.away(we.id)}),!0}function H(){if(!C){!o&&h>=Q&&!L()&&(Q=h+10);return}let J=h-C.t0;if(J>C.dur){C=null,z.forEach(X=>c.away(X.id)),Q=h+l(14,40);return}z.forEach((X,ce)=>{if(ce>=C.n)return;let we=(h-X.t0)/.45;if(we>=1&&h-X.t0>.45+X.hold){X.from.copy(X.pos);let Tt=C.c;X.to.set(Tt.x+l(-2.2,2.2),0,Tt.z+l(-2.2,2.2)),X.to.y=Math.max(n(X.to.x,X.to.z),Zn)+l(.85,1.5),J>C.dur-2&&(X.to.y+=6),X.t0=h,X.hold=l(.5,2.2)}let Ee=$a(0,1,Math.min(1,we));X.pos.lerpVectors(X.from,X.to,Ee),X.pos.y+=.02*Math.sin(h*7+ce);let He=X.to.clone().sub(X.from);if(He.lengthSq()>1e-6){let Tt=Math.atan2(-He.x,-He.z);X.yaw+=Math.atan2(Math.sin(Tt-X.yaw),Math.cos(Tt-X.yaw))*.2}let Ze=we>0&&we<1?Math.sin(we*Math.PI):0;c.pose(X.id,X.pos.x,X.pos.y,X.pos.z,X.yaw,.12*Math.sin(h*2.1+ce)*(1-Ze),-.3*Ze,1,Math.max(0,Math.min(1,J/.8,(C.dur-J)/.8)))})}let D=V1({scene:e,camera:t,rand:a}),_=l(4,7),P=new po,W=new tt,F=new j(10,Zn+.4,0),N=(J,X)=>{let ce=n(J,X);return ce===0||ce<-.2},G=[0,1,2,3,4,5,6,7].map(J=>[7*Math.cos(J*Math.PI/4),7*Math.sin(J*Math.PI/4)]),U=[10.75,15.08],q=J=>N(J.x,J.z)&&Math.hypot(J.x-U[0],J.z-U[1])>20&&G.every(([X,ce])=>n(J.x+X,J.z+ce)<.05),V=J=>[0,1,2,3,4,5,6,7].some(X=>{let ce=X*Math.PI/4;return[11,16,21].some(we=>n(J.x+Math.cos(ce)*we,J.z+Math.sin(ce)*we)>.05)});function O(){for(let J=0;J<80;J++){let X=new j(l(-40,62),Zn+.4,l(-38,48)),ce=X.distanceTo(t.position);if(P.containsPoint(X)&&ce>8&&ce<F.distanceTo(t.position)+4&&q(X)&&V(X))return X}for(let J=0;J<24;J++){let X=f(12,40,.8);if(q(X))return X}return null}function Y(J){t.updateMatrixWorld(),W.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),P.setFromProjectionMatrix(W);let X=J||O();if(!X)return!1;let ce=a()<.35?1:a()<.55?2:3,we=[X];for(let Ee=1;Ee<ce;Ee++)we.push(a()<.45?we[Ee-1]:O()||we[Ee-1]);return D.school(we)}let te=!1;function ee(J){if(te=J,J)for(let X of[...D.fishes,...Object.values(D.parts).flat().map(ce=>ce.mesh)])X&&(X.visible=!1)}function ae(J){te||(D.update(J),!D.active&&!o&&h>=_&&(_=h+(Y()?l(12,22):2)))}let oe=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,Z=Array.from({length:5},()=>{let J=ic(oe),X=new Ie(new zo(.13,.21),J);return X.visible=!1,e.add(X),{l:X,m:J,st:null}}),$=l(4,10);function me(J){let X=Z.find(He=>!He.st);if(!X)return;let ce=l(0,Math.PI*2),we=Xa.r*Math.sqrt(a()),Ee=J||new j(Xa.c.x+Math.cos(ce)*we,l(Xa.y0,Xa.y1),Xa.c.z+Math.sin(ce)*we);X.st={t0:h,p0:Ee.clone(),fall:l(.55,.85),sway:l(.25,.5),per:l(1.3,2.2),ph:l(0,6),spin:l(2,5),drift:new Fe(l(.15,.45),l(-.15,.15)),landed:-1},X.m.uniforms.uColor.value.set(a()<.6?"#7d9a3c":a()<.5?"#b7a640":"#a7863a"),X.l.visible=!0,X.l.position.copy(Ee)}function he(){!o&&h>=$&&(t.position.distanceTo(Xa.c)<70&&me(),$=h+l(6,16)),Z.forEach(J=>{let X=J.st;if(!X)return;let ce=h-X.t0;if(X.landed<0){let we=X.p0.y-X.fall*ce,Ee=X.p0.x+X.drift.x*ce+X.sway*Math.sin(ce*6.283/X.per+X.ph),He=X.p0.z+X.drift.y*ce+X.sway*.6*Math.cos(ce*6.283/X.per+X.ph),Ze=n(Ee,He)+.03;J.l.position.set(Ee,Math.max(we,Ze),He),J.l.rotation.set(ce*X.spin,ce*X.spin*.7+X.ph,.9*Math.sin(ce*6.283/X.per+X.ph)),we<=Ze&&(X.landed=h,J.l.rotation.set(-Math.PI/2+l(-.3,.3),0,l(0,6)))}else{let we=(h-X.landed)/6;J.m.uniforms.uAlpha.value=1-$a(.5,1,we),we>1&&(J.st=null,J.l.visible=!1,J.m.uniforms.uAlpha.value=1)}})}let ue=1.45;function ve(){let J=[],X=[],ce=[],we=[],Ee=[],He=at=>new lt(at),Ze=He("#f3f4f2"),Tt=He("#a4adb5"),Qt=He("#e9bd3c"),Bo=He("#1c1c1c");function Dt(at,Gt,Io,Zt){return J.push(at[0],at[1],at[2]),X.push(Gt.r,Gt.g,Gt.b),ce.push(Io),we.push(Zt[0],Zt[1],Zt[2]),J.length/3-1}function io(at,Gt,Io,Zt,Yt,vr,Sn=12,Fr=10,B0=0){let W2=J.length/3;for(let Hr=0;Hr<=Fr;Hr++){let Ra=Hr/Fr*Math.PI,Wn=Math.cos(Ra),ka=Math.sin(Ra);for(let I0=0;I0<=Sn;I0++){let Vf=I0/Sn*Math.PI*2,C0=ka*Math.cos(Vf),S0=ka*Math.sin(Vf),U2=typeof vr=="function"?vr(C0,S0,Wn):vr,Kf=1-B0*Math.max(0,-Wn);Dt([C0*Zt*Kf,Gt+S0*Yt*Kf,at+Wn*Io],U2,-9,[C0/Zt,S0/Yt,Wn/Io].map((O2,ty,q2)=>O2/Math.hypot(...q2)))}}for(let Hr=0;Hr<Fr;Hr++)for(let Ra=0;Ra<Sn;Ra++){let Wn=W2+Hr*(Sn+1)+Ra,ka=Wn+Sn+1;Ee.push(Wn,ka,Wn+1,Wn+1,ka,ka+1)}}io(0,0,.26,.062,.06,(at,Gt)=>Gt>.35&&Math.abs(at)<.85?Tt:Ze,12,10,.45),io(.265,.04,.06,.042,.045,(at,Gt,Io)=>Io>.2&&Gt>.25&&Math.abs(at)>.55&&Math.abs(at)<.85?Bo:Ze,8,6),io(.345,.03,.05,.012,.016,Qt,6,5);{let at=J.length/3,Gt=[0,1,0];Dt([0,.012,-.18],Ze,-9,Gt),Dt([-.065,.006,-.33],Ze,-9,Gt),Dt([.065,.006,-.33],Ze,-9,Gt),Dt([0,.006,-.315],Ze,-9,Gt),Ee.push(at,at+1,at+3,at,at+3,at+2)}let Kt=ue/2,Vo=.36,b0=at=>at<Vo?.06+.04*at/Vo:.1-.62*(at-Vo),G2=at=>at<Vo?-.12+.005*at/Vo:-.115-.3*(at-Vo);for(let at of[1,-1]){let Gt=J.length/3,Io=14;for(let Zt=0;Zt<=Io;Zt++){let Yt=.05+(Kt-.05)*Zt/Io,vr=b0(Yt),Sn=G2(Yt),Fr=Math.max(0,(Yt-(Kt-.16))/.16),B0=Sn+(vr-Sn)*Math.pow(Fr,1.5)*.92;Dt([at*Yt,.03,vr],Ze,at*Yt,[0,1,0]),Dt([at*Yt,.03,B0],Ze,at*Yt,[0,1,0])}for(let Zt=0;Zt<Io;Zt++){let Yt=Gt+2*Zt;Ee.push(Yt,Yt+1,Yt+2,Yt+1,Yt+3,Yt+2)}}for(let at=0;at<Ee.length;at+=3){let[Gt,Io,Zt]=[Ee[at],Ee[at+1],Ee[at+2]];if(ce[Gt]===-9)continue;let Yt=J[Io*3]-J[Gt*3],vr=J[Io*3+2]-J[Gt*3+2],Sn=J[Zt*3]-J[Gt*3],Fr=J[Zt*3+2]-J[Gt*3+2];vr*Sn-Yt*Fr<0&&(Ee[at+1]=Zt,Ee[at+2]=Io)}let Lr=new ot;return Lr.setAttribute("position",new De(J,3)),Lr.setAttribute("color",new De(X,3)),Lr.setAttribute("span",new De(ce,1)),Lr.setAttribute("normal",new De(we,3)),Lr.setIndex(Ee),Lr.boundingSphere=new Ut(new j,1),Lr}let le=`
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
    }`,Me=`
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
    }`,ze=ve(),ke=5,se=new zt({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new j(.84,.24,.485).normalize()}},vertexShader:le,fragmentShader:Me,side:ct,fog:!1}),pe=new Ot;pe.visible=!1,e.add(pe);let re=Array.from({length:ke},()=>{let J=se.clone(),X=new Ie(ze,J);return X.frustumCulled=!1,pe.add(X),{g:X,m:J,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:a()*6.28}}),ie=null,Ce=l(6,12),Se=new j,Be=new j,Le=new j,ne=new j,xe=new j,Ae=new j,Qe=new tt,K=new j(0,1,0),fe=new eo,be=new j(0,0,1);function Te(){t.getWorldDirection(u),u.y=0,u.lengthSq()<1e-6&&u.set(0,0,-1),u.normalize();let J=nl.clone().sub(t.position).setY(0);J.lengthSq()<1&&J.copy(u),J.normalize();let X=new j(-J.z,0,J.x),ce=nl.clone().addScaledVector(J,l(80,110)).addScaledVector(X,l(-5,15)).setY(0),we=a()<.35,Ee=nl.clone().addScaledVector(X,we?l(2,16):l(24,34)).addScaledVector(J,l(-8,8)).setY(0),He=2+Math.floor(a()*(ke-2)),Ze=ce.distanceTo(Ee),Tt=X.clone().multiplyScalar(.12).addScaledVector(J,-1).normalize(),Qt=l(3.4,4.4),Bo=l(5,9);ie={t0:h,n:He,from:ce,mid:Ee,L1:Ze,on:Tt,speed:Qt,hold:Bo,h0:l(12,16),h1:l(9,13),dur:Bo+3+(Ze+60)/Qt},re.forEach((Dt,io)=>{Dt.g.visible=io<He,Dt.r=l(5,10),Dt.w=(a()<.75?1:-1)*l(6.5,8.5)/Dt.r,Dt.ph=l(0,6.28),Dt.y=l(-2,2),Dt.bout=h+l(0,6),Dt.boutLen=l(1.6,3.2),Dt.off=[l(-6,6),l(-6,6)]}),pe.visible=!0}function Re(J,X,ce){let we=X-ie.hold,Ee=.3*X+(we<=0?0:we<6?ie.speed*we*we/12:ie.speed*(we-3)),He=Ee<ie.L1?ie.from.clone().lerp(ie.mid,Ee/ie.L1):ie.mid.clone().addScaledVector(ie.on,Ee-ie.L1),Ze=Math.min(1,Ee/ie.L1),Tt=ie.h0+(ie.h1-ie.h0)*Ze*Ze*(3-2*Ze),Qt=J.ph+J.w*X;return ce.set(He.x+J.off[0]+J.r*Math.cos(Qt),Tt+J.y+.8*Math.sin(X*.4+J.ph),He.z+J.off[1]+J.r*Math.sin(Qt))}function nt(){if(!ie)if(!o&&h>=Ce)Te();else return;let J=h-ie.t0;if(J>ie.dur){ie=null,pe.visible=!1,Ce=h+l(25,50);return}for(let X=0;X<ie.n;X++){let ce=re[X];Re(ce,J,ce.g.position),Re(ce,J-.1,Se),Re(ce,J+.1,Be),Ae.subVectors(Be,Se).multiplyScalar(5),Le.copy(Be).add(Se).addScaledVector(ce.g.position,-2).multiplyScalar(100),Qe.lookAt(Ae,xe,K),ce.g.quaternion.setFromRotationMatrix(Qe),ne.setFromMatrixColumn(Qe,0),ce.g.quaternion.multiply(fe.setFromAxisAngle(be,-Math.atan2(Le.dot(ne),9.8))),ce.g.scale.setScalar(Math.min(1.5,Math.max(1,ce.g.position.distanceTo(t.position)/90))),h>ce.bout+ce.boutLen&&(ce.bout=h+l(3,9),ce.boutLen=l(1.4,3));let we=$a(ce.bout,ce.bout+.3,h)*(1-$a(ce.bout+ce.boutLen-.3,ce.bout+ce.boutLen,h)),Ee=(h-ce.bout)*2.6*6.283+ce.flapPh,He=Math.sin(Ee);ce.m.uniforms.uArm.value=.13+.03*Math.sin(h*.7+X)+we*.48*He,ce.m.uniforms.uHand.value=-.22+we*(.3*Math.sin(Ee-.7)-.05)}}let We=new Ot,et=new zt({uniforms:{uSun:{value:new j(.84,.24,.48).normalize()}},vertexShader:"varying vec3 vN, vV; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 uSun; varying vec3 vN, vV;
      void main(){ vec3 n = normalize(vN); float f = pow(1. - abs(dot(n, vV)), 2.);
        float spec = pow(max(dot(reflect(-uSun, n), vV), 0.), 40.);
        vec3 c = mix(vec3(.18, .36, .26), vec3(.55, .78, .62), f) + vec3(1., .97, .9) * spec * 1.4;
        gl_FragColor = vec4(c, .55 + .4 * f + spec);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1}),de=new Ie(new jt(.038,.04,.17,14,1,!1),et),Pe=new Ie(new jt(.016,.038,.045,14,1,!0),et);Pe.position.y=.1075;let Ge=new Ie(new jt(.015,.016,.05,12,1,!0),et);Ge.position.y=.155;let rt=new Ie(new jt(.0135,.0125,.03,10),new ft({color:"#9a7350"}));rt.position.y=.185;let Ve=new Ie(new jt(.018,.018,.12,10),new ft({color:"#e8dcc0"}));Ve.position.y=0;let mt=new Ie(new jt(.0195,.0195,.008,10),new ft({color:"#a8423a"})),dt=new Ot;dt.add(Ve,mt,de,Pe,Ge,rt),dt.rotation.z=Math.PI/2-.12,We.add(dt);let At=ic(`
    vec2 q = abs(p - .5) * 2.;
    float s = max(1. - smoothstep(.0, .08, q.y) * 1. - q.x, 0.) + max(1. - smoothstep(.0, .08, q.x) - q.y, 0.);
    o.a = clamp(s + (1. - smoothstep(.0, .35, length(q))) * .8, 0., 1.);
    o.rgb = vec3(1., .98, .9);`,{},{blending:Xf}),it=new Ie(new zo(.4,.4),At);it.visible=!1,We.scale.setScalar(2.6),e.add(We,it),We.visible=!1;let Eo=0,Vt=`
    vec2 q = (p - .5) * 2.; float r = length(q * vec2(1., 2.6));
    float body = 1. - smoothstep(.30, .46, r);
    o.a = body * .34 * uAlpha; o.rgb = vec3(.10, .20, .17);`,ho=`
    vec2 q = (p - .5) * 2.; float r = length(q), an = atan(q.y, q.x);
    float rr = r + .006 * sin(an * 3. + uColor2.r * 30.) + .004 * sin(an * 5. - uColor2.r * 11.);
    float crest = exp(-pow((rr - .80) / .03, 2.)), trough = exp(-pow((rr - .73) / .04, 2.));
    o.a = (crest * .15 + trough * .12) * uAlpha * (1. - smoothstep(.92, 1., r));
    o.rgb = mix(vec3(.24, .31, .35), vec3(.86, .90, .92), crest / max(crest + trough, .001));`,_r=[0,1].map(()=>{let J=ic(ho);J.uniforms.uColor2.value.setRGB(a(),0,0);let X=new Ie(new zo(1,1).rotateX(-Math.PI/2),J);return X.visible=!1,e.add(X),{r:X,m:J}}),qo=ic(Vt),bo=new Ie(new zo(2.2,2.2).rotateX(-Math.PI/2),qo);bo.visible=!1,e.add(bo);let Cn=null,gr=0,Ca=l(5,10),Sa=[-1e9,-1e9],Ma=[new Fe,new Fe];function Ii(J){Cn=J,D.setRipples(J)}let Cs=new j(35,Zn,23);function Ss(J){if(o||(Eo+=J),o&&!We.userData.shown){We.visible=!1,it.visible=!1,bo.visible=!1,_r.forEach(io=>{io.r.visible=!1});return}let X=Eo*.004,ce=Cs.x+2*Math.sin(X*6.283)+.6*Math.sin(X*17.1),we=Cs.z+1.2*Math.sin(X*12.566+.7)+.4*Math.cos(X*23.3),Ee=2*6.283*Math.cos(X*6.283),He=1.2*12.566*Math.cos(X*12.566+.7);We.visible=!0;let Ze=2*Math.PI/5.2,Tt=2*Math.PI/2.3,Qt=2*Math.PI/3.7;if(We.position.set(ce,Zn+.005+.01*Math.sin(h*Ze)+.003*Math.sin(h*Tt+1),we),We.rotation.set(.012*Math.sin(h*Ze+1.4),Math.atan2(-He,Ee)+.6*Math.sin(h*.05),.03*Math.sin(h*Qt+.5)),bo.visible=!0,bo.position.set(ce,Zn+.006,we),bo.rotation.y=We.rotation.y,qo.uniforms.uAlpha.value=1,h>=Ca&&(gr=1-gr,Sa[gr]=h,Ca=h+l(7,14),Ma[gr].set(ce,we),Cn&&Cn[4+gr].set(ce,we,.5,.25)),Cn)for(let io of[0,1]){let Kt=h-Sa[io];Kt>4?Cn[4+io].w=0:Cn[4+io].z=.5+Kt}for(let io of[0,1]){let Kt=h-Sa[io],Vo=_r[io];if(Vo.r.visible=Kt>=0&&Kt<4,Vo.r.visible){let b0=.45+.42*Kt;Vo.r.position.set(Ma[io].x,Zn+.005,Ma[io].y),Vo.r.scale.setScalar(b0/.8*2),Vo.m.uniforms.uAlpha.value=.6*Math.min(1,Kt*3)*(1-Kt/4)}}let Bo=Math.max(0,Math.sin(h*.9))**24,Dt=t.position.distanceTo(We.position);it.visible=Bo>.02&&Dt<160,it.visible&&(it.position.copy(We.position).y+=.13,it.quaternion.copy(t.quaternion),it.scale.setScalar((.6+.4*Bo)*Math.max(1,Dt/25)),At.uniforms.uAlpha.value=Bo)}let Gn=null,Ms=!1;function Qa(){let J=t.position,X=(!o||Ms)&&!te&&J.x>6&&J.x<39&&J.y<9&&Math.abs(J.z)<18;if(!Gn&&X){let ce=fu(361),we=[];for(let He=0;He<(s?44:92);He++){let Ze=12+17*ce(),Tt=15*ce()-8,Qt=n(Ze,Tt);Qt>.2&&we.push(Ze,Qt+.33,Tt)}if(!we.length)return;let Ee=new ot;Ee.setAttribute("position",new De(we,3)),Ee.computeBoundingSphere(),Ee.boundingSphere.radius+=2.5,Gn=new SA(Ee,new zt({uniforms:{seconds:{value:h}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),Gn.name="meadow_seeds",e.add(Gn)}Gn&&(Gn.visible=X,Gn.material.uniforms.seconds.value=h)}function Qs(J){c.held||(c.clock.value=h%512,M(J),R(),H(),c.show())}function Ci(J){o||(h+=J),Qa(),Qs(J),ae(o?0:J),he(),nt(),Ss(J)}function Si(J,X){J==="seeds"?(Ms=!0,Qa()):J==="butterflies"?B(X&&new j(...X)):J==="bees"?k=!0:J==="settle"?m.forEach((ce,we)=>{let Ee=d.filter(He=>He[3]>1)[we*9+3];Ee&&(v=!0,ce.goal=new j(...Ee),ce.pos.set(Ee[0],Ee[1]+.012,Ee[2]),ce.yaw=we*2.1,y(ce,Ee),ce.sat=.001,ce.stay=1e6,ce.pos.y=Ee[1])}):J==="dragonflies"?L(X&&new j(...X)):J==="fish"?Y(X&&new j(...X)):J==="leaf"?me(X&&new j(...X)):J==="flock"?Te():J==="bottle"&&(We.userData.shown=!0,X&&(Eo=X[0]*250))}function Bt(J){h+=J,Qa(),Qs(J),ae(J),he(),nt(),Ss(0)}return{update:Ci,show:Si,step:Bt,setRipples:Ii,setQuiet:ee,setKeepOut(J){p=J},setPerches(J){d=J},insects:c,get t(){return h},leap:D,parts:{flies:m,darters:z,bees:I,fish:D.fish,leaves:Z,flock:pe,bottle:We},get bottleAt(){return We.position.toArray().map(J=>+J.toFixed(2))}}}var cn={at:[-3.785,10.4,-1.965],puffs:44,rise:4.3,drift:7.5,near:44,far:72,life:17},$r=e=>e.toFixed(3),o3=`attribute vec2 how; uniform vec3 uFlow; uniform float uClock; varying vec2 vAt, vSun; varying vec3 vOwn;
void main() {
  float turn = uClock / ${$r(cn.life)} + how.x, p = fract(turn), born = floor(turn) * 7.31 + how.y * 13.7, s = (exp(2.1 * p) - 1.) / ${$r(Math.exp(2.1)-1)}, a = uClock - p * ${$r(cn.life)};

  vec2 way = uFlow.xy, across = vec2(-way.y, way.x);
  float up = ${$r(cn.rise)} * (1. - exp(-2.1 * s)) / ${$r(1-Math.exp(-2.1))} * mix(1.25, 1., min(uFlow.z, 1.4)), off = ${$r(cn.drift)} * uFlow.z * pow(s, 1.55), sway = s * (.62 * sin(a * .61) + .28 * sin(a * 1.13 + 1.7)), r = mix(.17, 1.02, pow(s, .74));
  vec3 c = vec3(${cn.at.map($r).join(", ")}) + vec3(way.x, 0., way.y) * (off + .30 * sway) + vec3(across.x, 0., across.y) * sway + vec3(0., up + .30 * s * sin(a * .47 + .6), 0.);
  vec4 e = viewMatrix * vec4(c, 1.); e.xy += position.xy * r; vAt = position.xy; vOwn = vec3(s, born, smoothstep(0., .05, p) * (1. - smoothstep(.34, .98, p)));
  vSun = (viewMatrix * vec4(.840, .242, .485, 0.)).xy; gl_Position = projectionMatrix * e;
}`,n3=`uniform float uShow; varying vec2 vAt, vSun; varying vec3 vOwn;
float sHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float sNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(sHash(i), sHash(i + vec2(1., 0.)), u.x), mix(sHash(i + vec2(0., 1.)), sHash(i + 1.), u.x), u.y); }
void main() {
  float d = length(vAt); if (d > 1.) discard;
  float n = sNoise(vAt * 1.5 + vOwn.y * vec2(3.1, 1.7) + 40.), torn = smoothstep(.05, .75, vOwn.x), a = 1. - smoothstep(.15, 1., d + (n - .5) * .9 * torn);
  a *= mix(1., smoothstep(.25, .75, n), .75 * torn) * (1. - smoothstep(.8, 1., d)) * vOwn.z * uShow * .32; if (a < .004) discard;
  gl_FragColor = vec4(mix(vec3(.50, .42, .47), vec3(1.02, .87, .68), smoothstep(-.60, .60, dot(vAt, vSun) + (n - .5) * .5)), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function r3(e=cn.puffs){let t=[],n=[],o=[];for(let i=0;i<e;i++){let a=i*4;t.push(-1,-1,0,1,-1,0,1,1,0,-1,1,0);for(let l=0;l<4;l++)n.push(i/e,i*.618%1);o.push(a,a+1,a+2,a,a+2,a+3)}let s=new ot;return s.setAttribute("position",new De(t,3)),s.setAttribute("how",new De(n,2)),s.setIndex(o),s}function uu({scene:e,camera:t,wind:n,still:o=!1}){let s={uFlow:{value:new j(.92,.39,1)},uClock:{value:40},uShow:{value:0}},i=new j(...cn.at),a=cn.life*300,l=new Ie(r3(),new zt({uniforms:s,vertexShader:o3,fragmentShader:n3,transparent:!0,depthWrite:!1,fog:!1}));l.name="chimney smoke",l.frustumCulled=!1,l.renderOrder=2,l.visible=!1,e.add(l);let h=s.uFlow.value,u={mesh:l,still:o,update:f},A=1;return u;function f(c){let m=t.position.distanceTo(i),d=u.still?0:1-Math.min(1,Math.max(0,(m-cn.near)/(cn.far-cn.near)));if(l.visible=d>0,!l.visible)return;let g=n.gust.value,p=Math.hypot(g.x,g.y)||1;A+=(Math.min(1.6,n.on?n.spd.value/1.8:0)-A)*Math.min(1,c*.25),h.set(g.x/p,g.y/p,A),s.uClock.value+=c,s.uClock.value>a*2&&(s.uClock.value-=a),s.uShow.value=d*d*(3-2*d)}}function rl(e,t){if(!t)return!1;let{x:n,y:o,z:s}=e.position,i=t(n,s);return i>.04&&o-i>.8&&o-i<4.4}var Fs=new j;function a3(e,t,n){let{x:o,y:s,z:i}=e;if(s<Math.max(.04,n(o,i))+.68)return!1;if(!t)return!0;let a=t.trunk;if(a&&Math.hypot(o-a.x,i-a.z)<(s>a.top-3?6.8:a.r+.35))return!1;for(let l of t.lines){let h=l.bx-l.ax,u=l.bz-l.az,A=Rt.clamp(((o-l.ax)*h+(i-l.az)*u)/(h*h+u*u||1),0,1);if(Math.hypot(o-l.ax-h*A,i-l.az-u*A)<l.r+.35)return!1}for(let{inv:l,bb:h}of t.boxes)if(Fs.copy(e).applyMatrix4(l),Fs.x>h.min.x&&Fs.x<h.max.x&&Fs.z>h.min.z&&Fs.z<h.max.z)return!1;return!0}function du(e,t,n,o,s){if(!rl(e,t))return null;let i=e.position,a=e.getWorldDirection(new j);if(Math.abs(a.y)>.78)return null;let l=Rt.clamp(a.y*2.6,-.66,.52);a.setY(0).normalize();let h=new j(-a.z,0,a.x),u=[[-9,9,2.2],[-4,6,.82],[-1.4,4,.18],[.32,3.2,-.15],[2.45,1.7,.13],[3,-.4,.69],[1.7,-2.6,.94],[-1.6,-2.8,.51],[-3,.2,-.04],[-2.3,2.6,-.4],[.15,3.8,.03],[2.5,4.6,.88],[5.7,6.5,2.1],[13,15,4.6]],A=[[-8,.5,2.1],[-5,3.4,.85],...u.slice(2,12),[5.4,4.6,2.1],[9,1,3.8]],f=[[-6,8,1.7],[-2.3,5.2,.54],[0,3.3,-.08],[2.8,3.5,.21],[3.6,5,.91],[2.4,6.4,.69],[.15,5.6,-.4],[-2.8,5.2,.15],[-8,10,3.3]];for(let c of[u,A,f])for(let m of[o,-o]){let d=c.map(([E,B,r])=>i.clone().addScaledVector(a,B*s).addScaledVector(h,E*m*s).setY(i.y+l+r)),g=new RA(d),p=g.getLength(),w=Math.ceil(p/.22),b=!0,v=new j;for(let E=0;E<=w;E++)if(g.getPointAt(E/w,v),v.distanceTo(i)<2.25||!a3(v,n,t)){b=!1;break}if(b)return{curve:g,length:p,kind:c===f?"skim":"orbit"}}return null}function hu(e,t){let n=[],o=[],s=new j,i=c=>.6436*(c.x+1.75)-.7654*(c.z+4.387),a=-1/0;if(e.traverse(c=>{if(!c.isMesh||!c.geometry.attributes.position?.array)return;let m=c.material?.name||"";if(m===t.materials.roofPaint1||m===t.materials.roofPaint2){c.updateWorldMatrix(!0,!1);let d=c.geometry.attributes.position,g=c.matrixWorld,p=g.elements,w=p[1]===0&&p[9]===0;if(n.push({p:d,world:g,upright:w}),w)for(let b=0;b<d.count;b++)a=Math.max(a,d.getY(b)*p[5]+p[13]);else for(let b=0;b<d.count;b++)a=Math.max(a,s.fromBufferAttribute(d,b).applyMatrix4(g).y)}else m.startsWith(t.prefixes.houseChimney)&&(c.updateWorldMatrix(!0,!1),o.push(i(new pt().setFromObject(c).getCenter(s))))}),!Number.isFinite(a))return null;let l=[],h=[],u=a-.08,A=1/0,f=-1/0;for(let{p:c,world:m,upright:d}of n){let g=m.elements;for(let p=0;p<c.count;p++){if(d&&c.getY(p)*g[5]+g[13]<=u||(s.fromBufferAttribute(c,p).applyMatrix4(m),s.y<=u))continue;let w=i(s);l.push({x:s.x,y:s.y,z:s.z,a:w}),A=Math.min(A,w),f=Math.max(f,w)}}for(let c=A+.8;c<=f-.8;c+=.3){if(o.some(p=>Math.abs(p-c)<1))continue;let m=new j,d=0,g=-1/0;for(let p of l)Math.abs(p.a-c)>=.06||(m.add(p),g=Math.max(g,p.y),d++);d&&h.push(m.divideScalar(d).setY(g))}return{spots:h,yaw:Math.atan2(.7654,.6436)}}var s3=new j(.84,.24,.485).normalize(),Zr=1.9,Tn=(e,t,n)=>e+(t-e)*n,St=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)},i3=`varying vec3 vN, vL, vW; varying vec2 vUv;
  void main(){ vL = position; vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,c3=`uniform vec3 uKey, uCol, uCol2; uniform int uMode; uniform float uBlink; varying vec3 vN, vL, vW; varying vec2 vUv;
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
  }`;function er(e,t=0,n=e){return new zt({uniforms:{uKey:{value:s3},uCol:{value:new lt(e)},uCol2:{value:new lt(n)},uMode:{value:t},uBlink:{value:0}},vertexShader:i3,fragmentShader:c3,side:ct})}function l3(){let e=[[0,-10,0,15],[9,-12,4,25],[16,-13,11,33],[23,-14,20,37],[29,-16,30,39],[35,-18,40,40],[41,-20,50,40],[47,-22,61,39],[53,-23,73,38],[59,-24,85,35],[65,-24,97,32],[72,-23,109,28],[79,-21,121,22],[88,-18,129,15],[97,-14,133,8],[106,-9,127,0],[113,-5,113,-5]],t=[0,.065,.22,.44,.68,.86,1,.86,.68,.44,.22,.065],n=[],o=[],s=[],i=t.length;for(let l=0;l<e.length-1;l++){let h=e[l],u=e[l+1],A=u[2]-h[2],f=u[3]-h[3],c=Math.hypot(A,f);for(let m of[0,.21,.54,.82,1]){let d=h[0]+m*(u[0]-h[0]),g=h[1]+m*(u[1]-h[1]),p=Math.sin(m*Math.PI),w=St(6,14,l),b=(1-p)*(.75+3.5*w),v=h[2]+m*A+b*f/c,E=h[3]+m*f-b*A/c,B=Math.min(1,(l+m)/2,(16-l-m)/1.5);for(let r=0;r<i;r++){let y=t[r],x=r<=i/2,I=Math.sin(Math.PI*y),S=(x?1:-1)*5.2*Math.sqrt(I)*(1-y)**2,R=4.4*I+S+p*(.58+w*.41)*y,k=3.2*Math.sin(d*.042)-.034*d,M=St(.82,1,y)*(.5-m)*(.04+.21*w),z=n.length/3;if(n.push((d+(v-d)*y+A*M)*.001,(k+B*R)*.001,(g+(E-g)*y+f*M)*.001),o.push(l+m,y),m>0){let C=r===i-1?z-r:z+1;s.push(z-i,C-i,z,z,C-i,C)}}}}let a=new ot;return a.setAttribute("position",new De(n,3)),a.setAttribute("uv",new De(o,2)),a.setIndex(s),a.computeVertexNormals(),a.boundingSphere=new Ut(new j,.16),a}var f3=`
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
  }`;function A3(){let e=new zo(1,1,16,5),t=e.attributes.position,n=e.attributes.uv;for(let o=0;o<t.count;o++){let s=2*n.getX(o)-1,i=n.getY(o),a=.051+.009*Math.abs(s)-.002*Math.cos(8*Math.PI*s);t.setXYZ(o,s*(.011+.011*i),.004*s*s-.003*i*(1-i),i*a)}return e.computeVertexNormals(),e}function u3(){let e=[],t=[],n=[];for(let s of[-1,1])for(let i=0;i<=20;i++){let a=i/20,l=Math.sqrt(1-(2*a-1)**2)*(1.22-.71*a);for(let h=0;h<=10;h++){let u=h/5-1,A=-.032+.105*a,f=u*l*.68+.21-.24*a,c=Math.max(.035*Math.sqrt(Math.max(0,1-(A/.062)**2)),.028-.021*a*a)+.0048*l*(1-u*u);e.push(s*c*Math.cos(f),c*Math.sin(f),A),t.push(a,h/10);let m=t.length/2-1;i&&h&&n.push(m-12,m-1,m,m-12,m,m-11)}}let o=new ot;return o.setAttribute("position",new De(e,3)),o.setAttribute("uv",new De(t,2)),o.setIndex(n),o.computeVertexNormals(),o}function mu({scene:e,camera:t,groundY:n,obstacles:o,visitsAllowed:s=()=>!0,still:i=!1,seed:a=Math.random()*1e9|0}){let l=a>>>0,h=()=>{l=l+1831565813>>>0;let re=l;return re=Math.imul(re^re>>>15,re|1),re^=re+Math.imul(re^re>>>7,re|61),((re^re>>>14)>>>0)/4294967296},u=(re,ie)=>re+(ie-re)*h(),A="#f4b410",f="#ffe39b",c=new Ot,m=new Ot,d=new Ot,g=new Ot;c.add(m);let p=new Ie(new _a(1,28,20),er(A,1,f));p.scale.set(.034,.034,.062),m.add(p),m.position.set(0,.05,0),d.position.set(0,.028,-.048),m.add(d);let w=new Ie(new _a(1,24,18),er(A,2));w.scale.set(.028,.027,.03),d.add(w);let b=new Ie(new T0(.0095,.02,16),er("#e9ab88",6));b.rotation.x=-Math.PI/2,b.position.set(0,-.003,-.036),d.add(b);let v=[];for(let re of[-1,1]){let ie=new Ie(new _a(.0063,18,14),er("#0b0908",5));ie.position.set(re*.0205,.004,-.0148),d.add(ie),v.push(ie)}let E=new Ie(u3(),er(A,7));m.add(E);let B=l3(),r=er(A,3),y=new vt;r.uniforms.uPose={value:y},r.vertexShader=f3;let x=[-1,1].map(re=>{let ie=new Ie(B,r);return ie.position.set(re*.016,.011,-.015),ie.scale.x=re,m.add(ie),ie});g.position.set(0,.008,.05),m.add(g),g.add(new Ie(A3(),er("#111",4)));let I=er("#a98478"),S=new jt(.0013,.0022,1,6).translate(0,.5,0).rotateX(-Math.PI/2),R=er("#2a2220"),k=[-1,1].map(re=>{let ie=new Ie(new jt(.0024,.0028,.032,6),I);ie.position.set(re*.012,.016,.002),c.add(ie);for(let[Ce,Se]of[[-.42,.017],[0,.02],[.42,.017],[Math.PI,.013]]){let Be=new Ie(S,I);Be.scale.set(1,1,Se),Be.position.set(0,-.0145,0),Be.rotation.set(0,Ce+re*.08,0,"YXZ");let Le=new Ie(new T0(.0011,.004,5).rotateX(-Math.PI/2-.35),R);Le.position.set(0,-2e-4,-1),Le.scale.set(1,1,1/Se),Be.add(Le),ie.add(Be)}return ie});c.scale.setScalar(Zr),c.visible=!1,e.add(c);function M(re,ie,Ce=0){let Se=ie*re,Be=St(-.28,.92,Ce)*re;y.set(re,Se,(-.13-.46*Ce-.17*ie)*re,Be);for(let Le of x)Le.visible=re>.002;E.scale.x=1-.32*St(.04,.61,re),E.visible=re<.65}let z=null,C=[],Q=0;function T(re){z={...re,p:re.c.clone()}}function L(re,ie){C=re.map(Ce=>Ce.clone().setY(Ce.y+H)),Q=ie}let H=(.0022-.0015)*Zr+3e-4;function D(re){let ie=z.bins.reduce((Se,Be)=>Math.abs(Be.a-re)<Math.abs(Se.a-re)?Be:Se,z.bins[0]),Ce=Math.max(...z.bins.filter(Se=>Math.abs(Se.a-ie.a)<=.07).map(Se=>Se.y));return z.c.clone().addScaledVector(z.along,ie.a).addScaledVector(z.front,ie.f).setY(Ce+H)}let _=()=>{let re=z.bins.map(ie=>ie.a);return[Math.min(...re)+.15,Math.max(...re)-.15]},P=0,W="away",F={},N=u(18,35),G=!1,U=new j,q=new j,V=(re,ie,Ce,Se,Be)=>Be.set(0,0,0).addScaledVector(re,(1-Se)*(1-Se)).addScaledVector(ie,2*Se*(1-Se)).addScaledVector(Ce,Se*Se),O=()=>Math.atan2(-z.front.x,-z.front.z);function Y(re,ie,Ce,Se,Be){let Le=ie.clone().lerp(re,.45);Le.y=Math.max(ie.y,re.y)+1,W="in",F={t0:P,fromYaw:F.yaw,look:F.look,tilt:F.tilt,dur:Be,from:re.clone(),ctrl:Le,spot:ie,yaw:Ce,where:Se,crouch:Se==="roof"?.22:0},c.visible=!0}function te(){if(!z)return!1;let[re,ie]=_(),Ce=D(u(re,ie)),Se=z.front.clone().applyAxisAngle(new j(0,1,0),u(-1.2,1.2)),Be=Ce.clone().addScaledVector(Se,u(14,20));return Be.y+=u(3,6),Y(Be,Ce,O()+u(-.6,.6),"bench",u(2.6,3.4)),!0}function ee(re,ie,Ce){W="perch",F={t0:P,dur:Ce==="roof"?u(120,240):u(9,16),spot:re.clone(),yaw:ie,where:Ce,hop:null,nextAct:P+u(.4,1),look:0,lookTo:0,tailK:0,tilt:0,tiltTo:0}}function ae(){let re=C[Math.floor(h()*C.length)].clone();Y(F.spot,re,Q+(h()<.5?0:Math.PI)+u(-.4,.4),"roof",u(2.4,3))}function oe(){let re=F.spot.clone().sub(t.position).setY(0).normalize().applyAxisAngle(new j(0,1,0),u(-.8,.8)),ie=F.spot.clone().addScaledVector(re,u(24,32));ie.y+=u(5,9);let Ce=F.spot.clone().lerp(ie,.35);Ce.y=F.spot.y+.6,W="out",F={t0:P,fromYaw:F.yaw,look:F.look,tilt:F.tilt,dur:u(2.8,3.6),from:F.spot.clone(),ctrl:Ce,to:ie,crouch:.22}}function Z(re){let ie=re/F.crouch;m.rotation.z=0;let Se=Math.atan2(F.from.x-F.ctrl.x,F.from.z-F.ctrl.z)-F.fromYaw;c.rotation.y=F.fromYaw+Math.atan2(Math.sin(Se),Math.cos(Se))*St(0,1,ie),c.position.copy(F.from);for(let Be of k)Be.visible=!0;c.position.y-=.02*Math.sin(ie*Math.PI),m.rotation.set(.42-.35*ie,0,0),d.rotation.set(-.38*(1-ie),F.look*(1-ie),F.tilt*(1-ie)),g.rotation.set(-.05+.1*ie,0,0),M(.55*ie,.65*ie)}function $(re,ie,Ce,Se){let Be=(re+.12)%.62,Le=re*Math.PI*2*5/.62+.82,ne=St(0,.12,Be)*(1-St(.414,.55,Be)),xe=F.crouch?1-St(0,.065,re):0,Ae=Se?St(.825,.91,ie):0,Qe=Se?St(.94,1,ie):0,K=(re-.825*F.dur)*30,fe=Tn(Tn(Math.sin(Le),.65,xe),.56+.43*Math.sin(K),Ae),be=Tn(Math.cos(Le),.43*Math.cos(K),Ae)*(1-xe),Te=Tn(Tn(ne,.55,xe),1,Ae)*(1-Qe),Re=W==="visit"?St(.18,.235,ie)*(1-St(.28,.335,ie)):0;M(Tn(Te,.94,Re),Tn(fe,.21,Re),be*(1-Re));let nt=.05*Math.sin(2*Math.PI*Be/.62-.78);if(c.position.y+=nt*(1-Ae)*St(0,.1,re),Ce.lengthSq()>1e-10&&(c.rotation.y=Math.atan2(-Ce.x,-Ce.z)),Ae){let et=F.yaw-c.rotation.y;c.rotation.y+=Math.atan2(Math.sin(et),Math.cos(et))*St(.845,.984,ie)}let We=Tn(.05-.13*(1-ne),.86-.44*Qe,Ae);m.rotation.set(We,0,0),g.rotation.set(Tn(.05,.33-.38*Qe,Ae),0,0),g.scale.x=1+.43*Ae*(1-Qe);for(let et of k)et.visible=Se&&ie>.902;d.rotation.set((-.65+.27*Qe)*Ae,0,0)}let me=7,he=0,ue=new j,ve=new j,le=new j;function Me(){let re=du(t,n,o,h()<.5?1:-1,u(.93,1.13));return re?(W="visit",F={...re,t0:P,dur:re.length/u(4.7,5.7),dodge:0},c.visible=!0,!0):!1}function ze(re,ie){let Ce=Math.min(1,re/F.dur),Se=F.curve,Be=Ce+.034*Math.sin(4*Math.PI*Ce);Se.getPointAt(Be,c.position),Se.getPointAt(Math.max(0,Be-.018),ue),Se.getPointAt(Math.min(1,Be+.018),ve),q.subVectors(ve,ue).normalize(),ue.subVectors(c.position,ue).normalize(),ve.sub(c.position).normalize();let Le=Rt.clamp(2.3*(ue.z*ve.x-ue.x*ve.z),-.8,.8),ne=Math.hypot(t.position.x-c.position.x,t.position.z-c.position.z),xe=(1-St(.9,2.3,ne))*Math.max(0,t.position.y+1.7-c.position.y);F.dodge+=(Math.min(2.6,xe)-F.dodge)*(1-Math.exp(-ie*9)),c.position.y+=F.dodge,$(re,Ce,q,!1);let Ae=Le*St(0,.08,Ce)*(1-St(.88,1,Ce));m.rotation.z=Ae,m.rotation.x+=Math.asin(Rt.clamp(q.y,-.65,.65))*.81,g.rotation.y=.27*Ae,g.scale.x=1+.42*Math.abs(Ae);let Qe=(1-St(3,6,ne))*St(0,.7,re);le.subVectors(t.position,c.position).normalize(),d.rotation.y=.76*Qe*(q.z*le.x-q.x*le.z),d.rotation.z=-Ae*.71,d.rotation.x=-.22*q.y+Qe*.33*le.y,c.scale.setScalar(Zr*St(0,.075,Ce)*(1-St(.9,1,Ce))),Ce>=1&&(c.visible=!1,c.scale.setScalar(Zr),W="away",N=P+u(8,17),me=P+u(50,90))}function ke(re){if(i||(P+=re),i&&!G){c.visible=!1;return}if(W==="away"){if(!i&&z&&P>=me&&P>=he&&s()&&(he=P+3,Me())){ze(0,0);return}!i&&P>=N&&!te()&&(N=P+10);return}let ie=P-F.t0,Ce=(ie+.13*Math.sin(.83*ie))%4.7,Se=W==="perch"?St(2.33,2.4,Ce)*(1-St(2.4,2.51,Ce)):0;w.material.uniforms.uBlink.value=Se;for(let Be of v)Be.scale.y=1-.85*Se;if(W==="visit"){ze(ie,re);return}if(W==="in"){if(ie<F.crouch){Z(ie);return}let Be=Math.min(1,(ie-F.crouch)/F.dur),Le=1-Math.pow(1-Be,1.6);V(F.from,F.ctrl,F.spot,Le,U),V(F.from,F.ctrl,F.spot,Math.min(1,Le+.02),q),q.sub(U),c.position.copy(U),$(ie-F.crouch,Be,q,!0),Be>=1&&ee(F.spot,F.yaw,F.where);return}if(W==="perch"){if(g.scale.x=1,k.forEach(Ae=>{Ae.visible=!0}),P>=F.nextAct){let Ae=h();if(Ae<.45)F.lookTo=u(-1,1);else if(Ae<.62)F.tiltTo=u(-.45,.45);else if(Ae<.85&&!F.hop)if(F.where==="bench"){let Qe=F.spot.clone().sub(z.c).dot(z.along)+u(.1,.22)*(h()<.5?-1:1),[K,fe]=_();Qe>K&&Qe<fe&&(F.hop={t0:P,from:F.spot.clone(),to:D(Qe),turn:h()<.3?Math.PI*(h()<.5?1:-1)*.5:0})}else F.hop={t0:P,from:F.spot.clone(),to:F.spot.clone(),turn:Math.PI*(h()<.5?1:-1)*u(.3,1)};else F.tailK=1;F.nextAct=P+u(.35,1.4)}F.look+=(F.lookTo-F.look)*Math.min(1,re*14),F.tilt+=(F.tiltTo-F.tilt)*Math.min(1,re*10),F.tailK=Math.max(0,F.tailK-re*5);let Be=0,Le=0;if(F.hop){let Ae=(P-F.hop.t0)/.24;Ae>=1?(F.spot.copy(F.hop.to),F.yaw+=F.hop.turn,F.hop=null):(c.position.lerpVectors(F.hop.from,F.hop.to,Ae),Be=.05*Math.sin(Ae*Math.PI),Le=.35*Math.sin(Ae*Math.PI),c.rotation.y=F.yaw+F.hop.turn*Ae)}if(F.hop||(c.position.copy(F.spot),c.rotation.y=F.yaw),c.position.y+=Be,m.position.y=.05+.003*Math.sin(P*2.2),M(Le,.3*Le),m.rotation.set(.42+.03*Math.sin(P*2.2),0,0),d.rotation.set(-.38+.05*Math.sin(P*1.3),F.look,F.tilt),g.rotation.set(-.05-.45*Math.sin(F.tailK*Math.PI),0,0),!F.hop){let Ae=ie%8.4,Qe=(nt,We)=>1-St(0,We,Math.abs(Ae-nt)),K=Qe(1.28,.19)+.81*Qe(1.69,.16),fe=St(1.9,2.24,Ae)*(1-St(3.23,3.61,Ae)),be=Qe(5.28,.45),Te=fe*(1-St(3,14,t.position.distanceTo(F.spot)));le.subVectors(t.position,c.position).normalize();let Re=Math.atan2(-le.x,-le.z)-F.yaw;m.rotation.x-=.91*K,m.position.y-=.01*K,d.rotation.x-=.36*K,d.rotation.y=Tn(d.rotation.y,Rt.clamp(Math.atan2(Math.sin(Re),Math.cos(Re)),-1,1),Te),d.rotation.z+=.32*fe,g.rotation.x-=.31*K,m.rotation.z=.095*be*Math.sin(Ae*41),be&&M(be*(.27+.095*Math.sin(Ae*38)),.44)}let ne=t.position.distanceTo(F.spot)<(F.where==="roof"?9:3.2),xe=F.where==="roof"&&ie>14&&P>me&&s()&&rl(t,n);!i&&!F.hop&&(ie>F.dur||ne||xe)&&(F.where==="bench"&&C.length?ae():oe());return}if(W==="out"){if(ie<F.crouch){Z(ie);return}let Be=Math.min(1,(ie-F.crouch)/F.dur),Le=Math.pow(Be,1.3);V(F.from,F.ctrl,F.to,Le,U),V(F.from,F.ctrl,F.to,Math.min(1,Le+.02),q),q.sub(U),c.position.copy(U),$(ie-F.crouch,Be,q,!1),c.scale.setScalar(Zr*Math.min(1,(1-Be)*6)),Be>=1&&(W="away",c.visible=!1,c.scale.setScalar(Zr),N=P+u(45,110),he=P+5)}}function se(re="perch",ie=0){if(G=!0,c.visible=!0,c.scale.setScalar(Zr),re==="visit")return Me()?(F.t0=P-ie*F.dur,ke(0),!0):(c.visible=!1,W="away",!1);z&&(re==="in"?(te(),F.t0=P-ie*F.dur):re==="roof"&&C.length?(ee(C[Math.floor(C.length/2)],Q,"roof"),F.dur=1e9):re==="toroof"?(ee(D(0),O()-.5,"bench"),ae(),F.t0=P-ie*(F.dur+F.crouch)):(ee(D(0),O()-.5,"bench"),F.dur=1e9),ke(0))}function pe(re){P+=re,ke(0)}return{update:ke,show:se,step:pe,setPerch:T,setRoof:L,root:c,get state(){return W},get where(){return W==="away"?void 0:F.where||F.kind},get roofSpots(){return C}}}var pu=`
#ifdef TREE_TAB



attribute float _tree_id;
uniform highp sampler2D uTreeTab; uniform float uTreeTabW;
vec4 treeRow(int k) { int i = int(_tree_id + 0.5) * 5 + k; int w = int(uTreeTabW); return texelFetch(uTreeTab, ivec2(i - (i / w) * w, i / w), 0); }
#define _broot (treeRow(0).xyz)
#define _bmeta (vec3(treeRow(0).w, treeRow(1).xy))
#define _sroot (vec3(treeRow(1).zw, treeRow(2).x))
#define _smeta (treeRow(2).yzw)
#elif defined(TREE_Q)
attribute vec3 _brootq; attribute vec3 _bmetaq; attribute vec3 _srootq; attribute vec3 _smetaq;
uniform vec3 uBrootC, uBrootH, uBmetaC, uBmetaH, uSrootC, uSrootH, uSmetaC, uSmetaH;
#define _broot (uBrootC + uBrootH * _brootq)
#define _bmeta (uBmetaC + uBmetaH * _bmetaq)
#define _sroot (uSrootC + uSrootH * _srootq)
#define _smeta (uSmetaC + uSmetaH * _smetaq)
#else
attribute vec3 _broot;
attribute vec3 _bmeta;
attribute vec3 _sroot;
attribute vec3 _smeta;
#endif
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
`;function cc(e,t){let[n,o]=t.transition,s=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*s*s*(3-2*s))}function d3(e,t,n){let o=n.originalGround,s=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),i=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),a=Math.min(o.N-2,Math.floor(s)),l=Math.min(o.N-2,Math.floor(i)),h=s-a,u=i-l,A=o.h[l*o.N+a],f=o.h[l*o.N+a+1],c=o.h[(l+1)*o.N+a],m=o.h[(l+1)*o.N+a+1];return(A+(f-A)*h)*(1-u)+(c+(m-c)*h)*u}function gu(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[i,a]of Object.entries(n.offsets)){let l=e.getObjectByName(i);if(!l)throw Error("Missing grounded landmark: "+i);let h=new t.Vector3(0,a,0);if(l.parent){let u=l.parent.matrixWorld.clone().invert();h.applyMatrix3(new t.Matrix3().setFromMatrix4(u))}l.position.add(h),i==="WEB_HM_tree_og"&&l.traverse(u=>{if(u.isMesh)for(let A of["_broot","_sroot","_leaf_pivot"]){let f=u.geometry.attributes[A];if(f){for(let c=0;c<f.count;c++)f.setY(c,f.getY(c)+a);f.needsUpdate=!0}}})}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let s=new t.Vector3;o.traverse(i=>{if(!i.isMesh)return;let a=i.material.name==="WEB_island_mat",l=i.matrixWorld.clone().invert(),h=i.geometry.attributes.position;for(let u=0;u<h.count;u++){if(s.fromBufferAttribute(h,u).applyMatrix4(i.matrixWorld),a)s.y=cc(s.y,n);else{let A=d3(s.x,s.z,n);s.y+=cc(A,n)-A}s.applyMatrix4(l),h.setXYZ(u,s.x,s.y,s.z)}h.needsUpdate=!0,a&&i.geometry.computeVertexNormals(),i.geometry.computeBoundingBox(),i.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function vu(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let n=366,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function s(l,h,u,A,f,c){t.beginPath(),t.moveTo(l,h),t.lineTo(u,A),t.lineWidth=f,t.strokeStyle=c,t.stroke()}function i(l,h,u,A,f){let c=Math.hypot(u-l,A-h),m=(o()-.5)*f*.79;t.save(),t.translate(l,h),t.rotate(Math.atan2(A-h,u-l));let d=p=>m*4*p*(1-p),g=47+o()*24;for(let p of[-1,1]){let w=p<0?1.21:.85,b=f*(.84+.26*o()),v=r=>b*Math.pow(Math.sin(Math.PI*r),.69)*(1.19-.46*r);t.beginPath(),t.moveTo(0,0);for(let r=1;r<=20;r++){let y=r/20;t.lineTo(y*c,d(y)+p*v(y)*(r%2?.91+o()*.075:1))}t.quadraticCurveTo(c*.5,m*2,-1,0);let E=t.createLinearGradient(0,0,c,0),B=(r,y,x)=>"rgb("+g*w*r+","+g*w*y+","+g*w*x+")";E.addColorStop(0,B(1.34,1.96,1.05)),E.addColorStop(.56,B(1.9,2.36,1.09)),E.addColorStop(1,B(2.55,2.78,1.23)),t.fillStyle=E,t.fill(),t.save(),t.clip();for(let r=0;r<17;r++){let y=o()*.8,x=p*f*o()*.8;s(y*c,d(y)+x,(y+.25)*c,d(y+.25)+x+p*f*.4,.8+o()*5,r%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let r=1;r<5;r++){let y=r*.15;t.beginPath(),t.moveTo(y*c,d(y)),t.quadraticCurveTo((y+.073)*c,d(y)+p*v(y)*.65,(y+.26)*c,d(y+.26)+p*v(y+.26)),t.lineWidth=.93,t.strokeStyle=p>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(c*.5,m*2,c*.88,d(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let l=0;l<16;l++){t.save(),t.translate(l%4*192,Math.floor(l/4)*192);let h=(o()-.5)*29,u=l%3===0?2:3,A=f=>96+h*Math.sin((186-f)*.018);for(let f=186;f>83;f-=4)s(A(f),f,A(f-4),f-4,2.9,"#826533");for(let f=0;f<u;f++)for(let c of[-1,1]){let m=163-65*f/(u-1)-o()*16;i(A(m),m,96+c*(70+o()*14-10*f),m-18-o()*30-10*f,15+o()*8)}i(A(87),87,67+o()*58,7+o()*9,18+o()*8),t.restore()}let a=new zi(e);return a.anisotropy=2,a.flipY=!1,a.colorSpace=mo,a.userData.bled=!0,a}var xu=`
vec3 crownHash(vec3 q){ q=fract(q*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yxx)*q.zyx); }
vec3 paintedCrown(vec3 p,float side,float r){
  vec3 q=p*vec3(.44,.52,.44), base=floor(q-.5); float near=9.; vec3 to=vec3(0.);
  for(int i=0;i<8;i++){
    vec3 cell=base+vec3(float(i&1),float((i>>1)&1),float((i>>2)&1)), d=q-(cell+.5+.55*(crownHash(cell)-.5));
    float far=dot(d,d); if(far<near){ near=far; to=d; }
  }
  vec2 xy=vec2(p.x+.4*p.z,p.y);
  vec4 stroke=texture2D(uGardenBrush,vec2(dot(xy,vec2(.83,-.55))*.085,dot(xy,vec2(.55,.83))*.36));

  float whole=.42*side+.085*(p.x-30.6)+.035*(p.y-11.);
  float lit=.80*dot(to,vec3(.80,1.05,.40))+clamp(whole,-.62,.50)+.95*(stroke.r-.5)+.16*(r-.5);
  vec3 belly=mix(vec3(.019,.030,.017),vec3(.033,.066,.055),smoothstep(.45,.75,stroke.g+.12*(r-.5)));
  vec3 c=mix(belly,vec3(.085,.115,.028),smoothstep(-.52,-.08,lit));
  c=mix(c,vec3(.33,.34,.045),smoothstep(-.06,.26,lit));
  return mix(c,vec3(.60,.53,.070),smoothstep(.28,.78,lit));
}
`;var{sin:Za,cos:es,PI:al,abs:yu,max:Hs,sqrt:wu}=Math,h3=2*al,sl=(e,t=.04)=>.5*(e+wu(e*e+t));function lc({lobes:e,deep:t,lean:n=0,off:o,big:s}){let i=s?[0,1,2,3].map(a=>{let l=e[0]+a*1.62+.5*Za(e[1]+a*2),h=a?.16+.34*yu(Za(e[2]+a*1.7)):.93,u=wu(1-h*h);return[u*es(l),h,u*Za(l),(a?.84:.93)+.08*Za(e[1]*3+a*2.3)]}):[];return(a,l)=>{let h=es(l),u=Za(l),A=s?.86:.92,f=Hs(0,h)**A,c=1+t[0]*.7*es(2*a+e[0])+.5*t[1]*es(3*a+e[1]+u)+(s?t[2]*.5*es(5*a+e[2]+2*u):0),m=f*es(a)*c+o[0]*.6*Hs(0,u)*(1-Hs(0,u)**3),d=Math.sign(u)*yu(u)**A,g=f*Za(a)*c+o[1]*.6*Hs(0,u)*(1-Hs(0,u)**3);for(let[p,w,b,v]of i){let E=sl(m*p+d*w+g*b-v)*.8;m-=p*E,d-=w*E,g-=b*E}return[m,d*(1+n*m*.55),g]}}function fc(e,t,n,o,s,i,a=1){let l=(A,f,c)=>s(...e(A,f),c);for(let A=0;A<n;A++)for(let f=0;f<t;f++)l((f+A%2*.5)/t*h3,-.34+(al/2+.34)*(A/n)**a,A);l(0,al/2,n);for(let A=0;A+1<n;A++)for(let f=0;f<t;f++){let c=(f+1)%t,m=o+A*t;A%2?i.push(m+f,m+t+f,m+t+c,m+f,m+t+c,m+c):i.push(m+f,m+t+f,m+c,m+c,m+t+f,m+t+c)}let h=o+(n-1)*t,u=o+n*t;for(let A=0;A<t;A++)i.push(h+A,u,h+(A+1)%t)}var ts=`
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
`;var m3=(e,t,n)=>Math.max(t,Math.min(n,e)),Ac=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function Eu(e,t,n,o,[s,i,a],l,h,u){let A=Math.max(s,a),f=A>.23?26:A>.1?16:8,c=A>.23?9:A>.1?6:4,m=[];for(let p=0;p<6;p++){let w=Ct*(p+.7*Ac(h,p))/5,b=p===5?.95:.08+.5*Ac(h,p+11),v=Math.sqrt(1-b*b);m.push([ge(v*Math.cos(w),b,v*Math.sin(w)),p===5?.76+.1*Ac(h,31):.74+.16*Ac(h,p+23)+.36*(b-.08)])}let d=ge(0,0,0);return{start:e.grid(c,f,(p,w)=>{let b=-p*Ct,v=-.52+w*(Math.PI/2+.52);d.set(Math.cos(v)*Math.cos(b),Math.sin(v),Math.cos(v)*Math.sin(b)),d.multiplyScalar(1+.045*Math.sin(2*b+h)+.03*Math.sin(3*b+2.3*h));for(let[B,r]of m)d.addScaledVector(B,-.86*sl(d.dot(B)-r,.024));let E=ge(t+d.x*s,n+d.y*i,o+d.z*a);e.point(E,l,.58+.42*m3(u(E)/(.05+.24*A),0,1))}),cols:f,rows:c}}function bu(e,t){let n=e.attributes.normal,o=ge(0,0,0),s=ge(0,0,0),i=a=>{o.set(0,0,0);for(let l of a)o.add(s.fromBufferAttribute(n,l));o.normalize();for(let l of a)n.setXYZ(l,o.x,o.y,o.z)};for(let{start:a,cols:l,rows:h}of t){for(let u=0;u<h;u++)i([a+u*(l+1),a+u*(l+1)+l]);i(Array.from({length:l+1},(u,A)=>a+h*(l+1)+A))}}var Bu=Mn+`varying float vStone; uniform float bankTime;
`+ts,Iu=e=>`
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
  }`,Cu=`
  if(vStone>.5){
    vec3 sn=normalize(vSceneNormal);
    float sun=sceneFacing(sn,sceneKey)*sceneVisibility;

    outgoingLight*=mix(vec3(.70,.76,.90),vec3(1.26,1.15,.98),smoothstep(.06,.72,.74*sun+.34*max(sn.y,0.)));
  }`;function Su(e,t,n,o,s){let i=qr(),a=[],l=661,h=()=>(l=l*16807%2147483647)/2147483647,u=(p,w)=>t(e.x+p,e.z+w);function A(p,w,b){let v=u(p,w)-b*.18,E=[11377027,8685185,7240060,12431511,7895157,9668989],B=b*(.8+.6*h()),r=E[Math.floor(h()*6)];a.push(Eu(i,p,v,w,[b*1.15,b*.76,B],r,a.length,y=>y.y-u(y.x,y.z)))}for(let p of[-1,1]){for(let w=0;w<72;w++){let b=p*(.54+h()**.65*4.3),v=1.55+h()*2.2-.07*b*b,E=(.045+h()**3*.42)*Math.min(1,Math.abs(b)*.68),B=u(v,b)-n;w%3===0&&B<.05&&B>-.22&&A(v,b,E)}l=p<0?1887925979:1140348009}for(let p=0;p<48;p++){let w=-1.5+h()*3.6,b=(h()-.5)*1.6,v=.024+h()*.052;(w>-.45||b>.06)&&w>1.6&&u(w,b)-n<.05&&A(w,b,v)}let f=i.finish("East bank");bu(f.geometry,a),f.position.set(e.x,0,e.z);let c=f.material;o(c);let m=c.onBeforeCompile,d=c.customProgramCacheKey.bind(c),g=new Float32Array(f.geometry.attributes.position.count);return a.forEach(({start:p,cols:w,rows:b},v)=>g.fill(-1-v/256,p,p+(b+1)*(w+1))),f.geometry.setAttribute("laid",new Ne(g,1)),c.onBeforeCompile=(p,w)=>{m.call(c,p,w),p.uniforms.bankTime=s,p.uniforms.uGardenBrush=Ao(),p.fragmentShader=p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
      ${Iu(n)}`),p.fragmentShader=Bu+p.fragmentShader,p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`
      ${Cu}
      float haze=smoothstep(32.,78.,distance(cameraPosition,vSceneWorld));
      outgoingLight=mix(outgoingLight,min(outgoingLight,vStone>.5?vec3(.150,.134,.130):vec3(.32,.33,.19)),haze);
      #include <opaque_fragment>`),p.vertexShader=`attribute float laid; varying float vStone;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vStone=max(0.,-laid);
      `)},c.customProgramCacheKey=()=>d()+"-stones",f}var p3=`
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
`,Jo={f:-1.21,r:-.865,halfF:.568,halfR:.824};function Mu(e,t,n,o){let s=qr({lod:!0}),{sin:i,cos:a,hypot:l}=Math,h=(D,_)=>t(e.x+D,e.z+_),u=[-1.435,-.37],A=[-.94,-.3],f=(D,_)=>h(D,_)+.024+.004*i(25*D+10*_)+.005*i(16*_-9*D)+.003*a(39*_+D);function c(D,_){let P=Jo.f+Jo.halfF*(2*_-1)+.03*(2*D-1)+.014*i(D*13+_*4),W=Jo.r+Jo.halfR*(2*D-1)-.03*(2*_-1)+.012*i(17*_+D*3);return ge(P,f(P,W),W)}let m=[];s.grid(24,36,(D,_)=>{let P=c(D,_),W=P.x,F=P.z,N=(U,q,V)=>Math.max(0,Math.min(1,(V-l(W-U,F-q))/(.39*V))),G=.48*N(...u,.29)+.54*N(...A,.117)+.47*N(n.kit.f,n.kit.r-.095,.37)+.6*N(-1.405,-.89,.187);s.point(P,16048049,(1-G)*(.91+.07*i(24*W+F*12)+.04*i(22*F-5*W))),m.push(D,_)});for(let D of[0,1])for(let _=0;_<49;_++){let P=c((_+.5)/49,D),W=(2*D-1)*(.043+.013*i(_*17));s.grid(2,1,(F,N)=>{let G=P.x+N*W,U=P.z+(F-.5)*.017+.01*i(_)*N;s.point(ge(G,f(G,U)-.012*N,U),_%3?14796439:12878945,1-.23*N)})}function d(D,_){let P=-.103+.62*D+.017*i(_*5.2+D*3),W=(_-.5)*4.14+.053*a(D*12),F=Math.max(0,Math.abs(W)-1.57),N=.008*i(25*D+_*4)+.004*a(53*D-_*9),G=.253+.117*P*P+N,U=.272+.148*P*P+N,q=i(Math.max(-1.57,Math.min(1.57,W)))*(G+.034*F),V=n.log.axisY+U*a(W)+P*Math.tan(n.log.pitch);return ge(q,V,P)}let g=[],p=s.grid(36,32,(D,_,P,W)=>{let F=Math.min(W,36-W),N=Math.min(P,32-P),G=F===2||N===2?16771253:F===4?14722638:N<2||F<2?3761253:5344144;s.point(d(D,_),G,.81+.18*a((_-.5)*4.14)+.096*i(D*25+4*_)+.048*a(D*76))});for(let D=0;D<=36;D++)for(let _=0;_<=32;_++)g[p+D*33+_]=[_/32-3,D/36];for(let D of[0,1])for(let _=0;_<30;_++){let P=d((_+.5)/30,D);s.grid(2,1,(W,F)=>{s.point(P.clone().add(ge(.008*F*a(_),-F*(.041+.01*i(_*5)),.012*(W-.5)+.008*i(_)*F)),_%3?15125917:8432293,.88-.2*F)})}let[w,b]=u,v=f(w,b),E=(h(w+.18,b)-h(w-.18,b))/.36,B=(h(w,b+.18)-h(w,b-.18))/.36;function r(D,_,P){let W=_*a(D),F=_*1.065*i(D);return ge(w+W,v+P+W*E+F*B,b+F)}s.grid(16,40,(D,_,P,W)=>{let F=Ct*D,N=.233*_*(1+.029*i(3*F)+.016*a(5*F)),G=.016+_*_*(.023+.019*i(2*F+.6)+.017*i(F*3));s.point(r(F,N,G),W===16?13080658:15779444,(W%2?.84:1)*(.88+.08*i(11*F)+.13*_)),g[s.mark().vertex-1]=[.233*_-9,1.2*D]});let y=[[.119,.019],[.12,.032],[.116,.064],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],x=0;s.grid(y.length-1,36,(D,_,P,W)=>{let[F,N]=y[W],G=-Ct*D;!P&&W&&(x+=l(F-y[W-1][0],N-y[W-1][1]));let U=s.point(r(G,F*(1+.027*i(3*G)),N+.003*a(2*G)),W===1||W===2?9913399:15251816,.89+.085*i(G*19)+.08*a(G*5)+.1*_);W>2&&(g[U]=[x-8.7,1.2*D])});for(let D of[-1,1])s.grid(7,2,(_,P)=>{let W=2.53+D*P*.42;s.point(r(W,.115+.021*(_-.5)+.062*P,.061-.017*P+.009*i(5*P)),11227201,.9+.17*i(P*4))});let[I,S]=A,R=f(I,S)-.003,k=[[.046,0],[.054,.009],[.06,.108],[.062,.111],[.061,.116],[.056,.116],[.055,.094],[.052,.091],[0,.091]];s.grid(k.length-1,24,(D,_,P,W)=>{let[F,N]=k[W],G=-Ct*D;s.point(ge(I+F*a(G),R+N,S+F*i(G)),W>=7?9783584:W>=3&&W<=5?3431268:16773072,W<7?.94+.13*a(G)+.06*i(G):.72+.3*a(G))}),s.grid(12,7,(D,_)=>{let P=_*3.6-.24,W=D*Ct,F=.037+.009*a(W);s.point(ge(I+.009*i(W),R+.057+F*a(P),S+.054+F*i(P)),16771013,.86+.16*a(W))}),g3(s,n),v3(s,n.kit,f,g);let M=-1.405,z=-.89;x3(s,M,f(M,z)-.003,z);let C=s.finish("Tea on the fishing bank");C.position.set(e.x,0,e.z),C.castShadow=!0;let Q=new Float32Array(C.geometry.attributes.position.count*2).fill(-1);Q.set(m),g.forEach((D,_)=>Q.set(D,2*_)),C.geometry.setAttribute("blanket",new Ne(Q,2));let T=C.material;o(T);let L=T.onBeforeCompile,H=T.customProgramCacheKey.bind(T);return T.onBeforeCompile=(D,_)=>{L.call(T,D,_),D.uniforms.uTimber=Co(),D.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket;
`+D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket;`),D.fragmentShader=`varying vec2 vBlanket;
`+Yo+p3+D.fragmentShader.replace("#include <color_fragment>",`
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
      }`)},T.customProgramCacheKey=()=>H()+"-blanket",C}function g3(e,{net:t,log:n}){let{sin:o,cos:s}=Math,i=ge(s(t.up),o(t.up),0),a=ge(0,o(n.pitch),s(n.pitch));a.addScaledVector(i,-a.dot(i)).normalize();let l=i.clone().cross(a),h=ge(t.butt.f,t.butt.y,t.butt.r),u=c=>h.clone().addScaledVector(i,c);e.tube(h,u(t.handle+.045),.017,.012,9791547),e.tube(h,u(.23),.021,.02,6636586);for(let c of[.01,.215,.87,.925,.952])e.tube(u(c),u(c+.012),.022,.022,14265703);let A=t.hoop*.5,f=u(t.handle+A);e.grid(48,8,(c,m,d,g)=>{let p=Ct*m,w=Ct*c,b=A+.014*s(w),v=f.clone().addScaledVector(i,b*s(p)).addScaledVector(a,b*o(p)).addScaledVector(l,.014*o(w));e.point(v,g%4===0?15057795:10843200,.87+.21*o(w)+.08*s(3*w))});for(let c of[-1,1])for(let m=0;m<14;m++){let d=(m-6.5)/7,g=Math.sqrt(1-d*d);e.grid(16,1,(p,w)=>{let b=(2*w-1)*g,v=d+(p-.5)*.014,E=.218*(1-b*b-d*d),B=f.clone().addScaledVector(i,A*.7071*(b+v)).addScaledVector(a,A*.7071*(b-v)*c);B.y-=E,e.point(B,c===1?12098153:8874570,.94-.9*E)})}}function v3(e,t,n,o){let{sin:s,cos:i}=Math,a=t.yaw+.27,l=t.f+.012,h=t.r-.095,u=n(l,h),A=(p,w,b)=>{let v=p*i(a)-b*s(a),E=p*s(a)+b*i(a);return ge(l+v,u+w+v*Math.tan(t.tiltF)+E*Math.tan(t.tiltR),h+E)},f=0;function c(p,w,b,v,E,B,r,y=0){let x=[],I=[v,E,B],S=I.indexOf(Math.max(v,E,B)),R=r!==m&&++f;for(let k of[-.5,.5])for(let M of[-.5,.5])for(let z of[-.5,.5])x.push(A(p+k*v*i(y)-M*E*s(y),w+M*E*i(y)+k*v*s(y),b+z*B));for(let[k,M,z,C,Q]of[[0,1,2,3,.82],[4,6,5,7,1],[0,2,4,6,.86],[1,5,3,7,1.05],[2,3,6,7,1.19],[0,4,1,5,.64]])e.face(...[k,M,z,C].map(T=>{let L=e.point(x[T],r,Q),H=[T&4?.5:-.5,T&2?.5:-.5,T&1?.5:-.5].map((D,_)=>D*I[_]);return R&&(o[L]=[H[S]-20-f*.37%5,H[0]+H[1]+H[2]-H[S]+f*.119]),L}))}let m=13542229,d=9852985,g=14064221;c(0,.078,0,.302,.16,.51,7357482),c(0,.164,0,.296,.013,.494,5321250);for(let p of[-1,1]){for(let w=0;w<3;w++)c(.15*p,.038+w*.07,0,.022,.068,.52,[9918519,11627583,11100219][w]);c(.15*p,.217,0,.025,.012,.524,g),c(0,.114,.255*p,.3,.212,.023,d),c(0,.217,.255*p,.3,.014,.025,g),c(.191,.362,p*.249,.041,.298,.028,g,-.23),c(-.163,.105,p*.218,.008,.193,.027,5850170);for(let w of[.038,.165])e.tube(A(-.166,w,p*.218),A(-.172,w,p*.218),.006,.006,m,6);c(.145,.22,.175*p,.038,.025,.056,m)}c(.202,.362,0,.024,.3,.518,d,-.23),c(.221,.508,0,.052,.02,.52,g,-.23),c(-.17,.169,0,.018,.061,.052,m),c(-.182,.173,0,.012,.023,.031,7755321),c(-.012,.2,.018,.276,.058,.013,g);for(let[p,w,b]of[[-.05,-.15,6585974],[.064,-.077,11765842]])for(let[v,E,B,r]of[[.171,.012,.059,g],[.183,.068,.048,b],[.251,.01,.059,g],[.261,.002,.013,5714463]])e.tube(A(p,v,w),A(p,v+E,w),B,B,r,12);for(let p=0;p<3;p++){let w=p*.075-.075;e.tube(A(w,.199,.056),A(w,.199,.216),.006,.006,g,5),e.tube(A(w,.199,.081),A(w,.199,.135),.009,.031,16178867),e.tube(A(w,.199,.135),A(w,.199,.173),.031,.008,p===1?14719551:12273200)}}function x3(e,t,n,o){let{sin:s,cos:i}=Math,a=15785138,l=3693920,h=7619623,u=[[.09,0,l],[.117,.01,l],[.132,.036,a],[.139,.107,a],[.125,.172,a],[.096,.197,a],[.102,.201,l],[.101,.21,l],[.09,.216,a],[.062,.23,a],[0,.235,a]];e.grid(u.length-1,28,(A,f,c,m)=>{let[d,g,p]=u[m],w=-A*Ct;e.point(ge(t+d*i(w),n+g,o+d*s(w)),p,.91+.16*i(w)+.07*s(2*w))}),e.tube(ge(t,n+.228,o),ge(t,n+.256,o),.015,.019,h),e.blob(t,n+.261,o,.035,.015,.035,h),e.grid(12,12,(A,f)=>{let c=A*Ct,m=.052-.032*f+.006*f**12;e.point(ge(t-.091-.144*f+.69*m*s(c),n+.073+.13*f-.021*s(Ct*f)+.73*m*s(c),o+m*i(c)),f>.95?l:a,.92+.14*s(c))}),e.tube(ge(t-.235,n+.203,o),ge(t-.237,n+.205,o),.019,.019,3944484),e.grid(28,8,(A,f)=>{let c=Math.PI*f,m=Ct*A,d=f>.33&&f<.67,g=d?.017:.006;e.point(ge(t+i(m)*g,n+.15+(.209+g*s(m))*s(c),o+(.132+g*s(m))*i(c)),d?h:l,.91+.22*s(m))})}var uo={log:{len:1.44,r:.24,axisUp:.27,sink:.05},creel:{w:.5,d:.47},kit:{w:.62,d:.8},net:{hoop:.52,handle:.95,handleR:.014,rests:.62},rod:{len:2.6,butt:.12,rest:.62,hang:.32}},ln={creel:{f:-.05,r:-(uo.log.len/2+.4),yaw:.5},kit:{f:-1.05,r:-1.05,yaw:-.55}},il=(e,t,n)=>Math.max(t,Math.min(n,e));function Qu(e,t,n,o,s,i,a=.09){let l=Math.cos(o),h=Math.sin(o),u=[];for(let[g,p]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let w=g*i/2,b=p*s/2;u.push({lf:w,lr:b,g:e(t+w*l-b*h,n+w*h+b*l)})}let A=(u[1].g+u[2].g-(u[0].g+u[3].g))/(2*i),f=(u[2].g+u[3].g-(u[0].g+u[1].g))/(2*s),c=il(Math.atan(A),-a,a),m=il(Math.atan(f),-a,a),d=-1/0;for(let g of u)d=Math.max(d,g.g-(g.lf*Math.tan(c)+g.lr*Math.tan(m)));return{f:t,r:n,y:d,yaw:o,tiltF:c,tiltR:m}}function Ru(e,t=.02){let n=uo.log,o={},s=(f,c)=>{let m=-1/0;for(let d=0;d<=8;d++){let g=f+(c-f)*d/8;m=Math.max(m,e(0,g))}return m},i=s(-n.len/2,0),a=s(0,n.len/2),l=i+n.axisUp-n.sink,h=a+n.axisUp-n.sink,u=Math.atan2(h-l,n.len/2),A=(l+h)/2;o.log={f:0,r:0,y:A-n.axisUp,pitch:u,axisY:A},o.seat={f:0,r:0,y:A+n.r},o.creel=Qu(e,ln.creel.f,ln.creel.r,ln.creel.yaw,uo.creel.w,uo.creel.d),o.kit=Qu(e,ln.kit.f,ln.kit.r,ln.kit.yaw,uo.kit.w,uo.kit.d);{let f=uo.net,c=-(n.len/2-f.hoop/2+.13),m=n.r+f.handleR,d=f.rests,g=Math.hypot(d,m),p=d,w=e(-p,c),b=A-w;for(let r=0;r<6;r++)p=Math.sqrt(Math.max(.01,g*g-b*b)),w=e(-p,c),b=A-w;let v=Math.atan2(b,p),E=Math.asin(il(m/g,-1,1)),B=v+E;o.net={butt:{f:-p,r:c,y:w},up:B,toward:1,hoop:f.hoop,handle:f.handle,reach:d,contact:{f:-p+d*Math.cos(B),y:w+d*Math.sin(B)}}}{let f=uo.rod,c=.62,m={f:.35,r:c},d={f:1.4,r:c+.28},g=e(m.f,m.r),p=e(d.f,d.r),w={f:m.f-.05,r:m.r-.01,y:g+f.butt},b={f:d.f,r:d.r,y:p+f.rest},v=Math.hypot(b.f-w.f,b.r-w.r),E=b.y-w.y,B=Math.atan2(E,v),r=Math.atan2(b.r-w.r,b.f-w.f),y=Math.hypot(v,E)/f.len,x=S=>{let R=S*f.len,k=Math.max(0,S-y),M=.06*k*k/(1-y)**2;return{f:w.f+Math.cos(B)*Math.cos(r)*R,r:w.r+Math.cos(B)*Math.sin(r)*R,y:w.y+Math.sin(B)*R-M}};o.rod={butt:w,pitch:B,az:r,atRest:y,len:f.len,at:x,tip:x(1)},o.rests=[m,d].map((S,R)=>{let k=Math.hypot(S.f-w.f,S.r-w.r)/Math.cos(B)/f.len,M=x(k),z=R?p:g;return{f:M.f,r:M.r,g:z,u:k,h:M.y-z-(R?.0105:.0155)}});let I=o.rod.tip;o.float={f:I.f,r:I.r,y:I.y-f.hang},o.line={pts:[I,{f:I.f,r:I.r,y:o.float.y+.14}]}}return o}var{sin:It,cos:co,PI:Mo,min:Ps,max:ta,abs:Gs}=Math,Xo=Mo*2,Dn=(e,t,n)=>new j(e,t,n),Ns=(e,t,n)=>e+(t-e)*n,ea=(e,t,n)=>{let o=Ps(1,ta(0,(n-e)/(t-e)));return o*o*(3-2*o)},ku=0,Tu=1,uc=3,cl=4,y3=5,Du=6,ll=7,Mr=uo.log.len/2,w3=uo.log.r,E3=e=>-Mr+.03+.014*It(2*e+.6)+.008*It(5*e+2),b3=e=>Mr-.026+.01*It(4*e)+.006*It(9*e+1);function zu(e,t){let n=ta(0,co(t)),o=ta(0,-co(t)),s=ta(0,e),i=ea(2.35,2.05,Gs(t))*ea(-.2,-.12,e)*ea(.62,.56,e),a=1-.75*i,l=ta(ea(-.012,.012,E3(t)-e),ea(-.012,.012,e-b3(t)));return w3+.01*s+.08*s*s+.014*n*ea(-.45,-.1,e)+.024*o*o-.01*l-.009*i*ea(.35,.9,Gs(t))+a*(.005*It(3*t+1.3+e*2.1)+.003*It(5*t-e*3.4)+(1-l)*.005*It(t*23+2.2*It(e*7+t*2))*(.4+.6*It(e*11+t*5)**2))}var fl={r:.24,rim:.375,lid:.05,stakes:28,rows:29},Sr=e=>{let t=e/fl.rim;return Ns(.176,.214,t)+.064*It(Mo*Ps(1,t**.8))**.9-.006};function B3(e){let t=Fi(),n=e.log.pitch,o=Dn(0,It(n),co(n)),s=Dn(0,co(n),-It(n)),i=Dn(0,e.log.axisY,0),a=(v,E,B)=>{let r=i.clone().addScaledVector(o,v).addScaledVector(s,B*co(E));return r.x+=B*It(E),[r.x,r.y,r.z]},l=e.creel,h=Dn(co(l.yaw),Math.tan(l.tiltF),It(l.yaw)).normalize(),u=Dn(-It(l.yaw),Math.tan(l.tiltR),co(l.yaw)).normalize(),A=u.clone().cross(h).normalize(),f=h.clone().cross(A).normalize(),c=f.clone().cross(A),m=(v,E,B)=>{let r=Dn(l.f,l.y,l.r).addScaledVector(f,E*co(v)).addScaledVector(A,B).addScaledVector(c,E*It(v));return[r.x,r.y,r.z]},d=Math.atan2(-c.x*.85-c.z*-.3,-f.x*.85-f.z*-.3),g=v=>{let E=(R,k,M)=>{let z=t.count;return t.net(R,k,M),z};t.id=0,E(v?40:8,v?68:16,(R,k)=>{let M=Ns(-Mr,Mr,k),z=R*Xo-Mo;t.put(a(M,z,zu(M,z)),M,z,ku)});for(let R of[-1,1])t.id=R<0?0:1,t.net(v?3:1,v?48:16,(k,M)=>{let z=k*Xo*-R-Mo,C=zu(R*Mr,z)*M;t.put(a(R*(Mr+.0012*(1-M)*It(z*3)),z,C),C*It(z),C*co(z),Tu)});{let R=[-.34,2.36,.19],k=Dn(...a(-.42,2.36,.6)).sub(Dn(...a(...R))).normalize(),M=a(...R),z=v?16:6;t.id=2,t.turned(M,[k.x,k.y,k.z],[[0,.06],[.045,.05],[.07,.041],[.11,.037],[.15,.036]],ku,z,C=>1+.05*It(3*C+1)),t.id=3,t.turned(M,[k.x,k.y,k.z],[[.15,.036],[.1515,.018],[.151,2e-4]],Tu+.5,z)}let{rim:y,stakes:x,rows:I}=fl;t.id=0,t.net(v?6:3,v?28:12,(R,k)=>{let M=Ns(.004,y,k);t.put(m(-R*Xo,Sr(M)-.0085,M),R,k,v?y3:uc+.5)});let S=R=>y+.01+fl.lid*(1-(R/.222)**2);if(!v)t.net(3,12,(R,k)=>{let M=.226*(1-k);t.put(m(-R*Xo,M,S(M)),R,k,uc+.5)});else{let R=(y-.016)/I,k=2,M=2,z=(T,L,H,D,_,P)=>{t.id=T,t.net(k,D,(W,F)=>{let N=W*Xo,G=co(Mo*(x*W+T)),U=(F-.5)*Mo,[q,V,O,Y]=H,te=P*G;t.put(m(-N,q(V)+(O?te+.0052*co(U):_*It(U)*.5),V+(O?It(U)*_*.56:0)+(O?0:te+.005*co(U))),W*q(V)*Xo,F,uc+.49*(.5+.5*G))})};for(let T=0;T<I;T++)z(T,0,[Sr,.01+R*(T+.5),1,0],x*M,R,.0042);for(let T=0;T<x;T++){let L=-T/x*Xo;t.id=T,t.cord(Array.from({length:6},(H,D)=>{let _=.004+(y-.004)*D/5;return m(L,Sr(_),_)}),.004,cl,4)}for(let[T,L,H,D]of[[Sr(y)-.001,y+.001,.0068,15],[.224,y+.014,.0056,14]])for(let _=0;_<3;_++)t.id=40+_,t.cord(Array.from({length:73},(P,W)=>{let F=W/72*Xo,N=F*D+_*Xo/3;return m(-F,T+H*.72*co(N),L+H*.72*It(N))}),H*.78,cl,3);for(let T=0;T<12;T++){let L=.216-T*.0172;t.id=60+T,t.net(2,x*M,(H,D)=>{let _=H*Xo,P=co(Mo*(x*H+T)),W=(D-.5)*Mo,F=ta(.002,L+It(W)*.0098);t.put(m(-_,F,S(L)+.0034*P*Ps(1,L/.06)+.0046*co(W)+(L-F)*.3),H*L*Xo,D,uc+.49*(.5+.5*P))})}for(let T=0;T<2;T++)t.id=80+T,t.cord(Array.from({length:33},(L,H)=>{let D=H/32,_=.01+.056*It(Mo*D)**.62,P=(D-.5)*.17,W=D*26+T*Mo,F=d+Mo/2,N=.0052*co(W),G=S(Gs(P))-.008+_+.0052*It(W);return m(F+Math.atan2(N,P),Math.hypot(P,N),G)}),.0052,cl,5);let C=(T,L,H,D)=>{t.id=D;let _=T.length-1,P=0,W=T.map(F=>Dn(...F));t.net(_,5,(F,N,G,U)=>{let q=W[Ps(_,U+1)].clone().sub(W[ta(0,U-1)]).normalize(),V=Dn(l.f,l.y+.2,l.r),O=W[U].clone().sub(V);O.addScaledVector(q,-O.dot(q)).normalize();let Y=q.clone().cross(O);!G&&U&&(P+=W[U].distanceTo(W[U-1]));let[te,ee]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][G],ae=W[U].clone().addScaledVector(Y,te*L).addScaledVector(O,ee);t.put([ae.x,ae.y,ae.z],P,te,H)})},Q=[];for(let T=0;T<=26;T++){let L=Ns(-.222,.222,T/26);Q.push(m(L<0?d+Mo:d,Gs(L),S(Gs(L))+.0105))}for(let T of[-.017,0,.02,.045,.073,.099,.121]){let L=y-T;Q.push(m(d,Sr(Ps(L,y))+(T<.005?.015:.0118)+(T>.11?.003:0),L))}C(Q,.0135,Du,0);{let T=y-.063,L=Sr(T)+.015,H=.0205/L,D=[[-H,-.0125],[H,-.0125],[H,.0125],[-H,.0125],[-H,-.0125]];t.id=0,t.cord(D.map(([_,P])=>m(d+_,L,T+P)),.0021,ll,6),t.cord([[-H*.1,.0125],[0,0],[H*.05,-.014]].map(([_,P])=>m(d+_,L+.0022,T+P)),.0014,ll,5)}C(Array.from({length:41},(T,L)=>{let H=L/40,D=d+Ns(-1.62,1.5,H),_=y-.017-.225*It(Mo*H)**.75-.018*H;return m(D,Sr(_)+.011+.006*It(Mo*H),_)}),.0125,Du,1);for(let[T,L]of[[d-1.62,y-.017],[d+1.5,y-.035]])t.id=1,t.cord(Array.from({length:17},(H,D)=>{let _=D/16*Xo;return m(T+co(_)*.0165/.22,Sr(L)+.0125,L+It(_)*.0165)}),.0023,ll,6)}};g(!0);let p=t.index.length;g(!1);let w=t.mesh("","",null,"","").geometry,b=w.index.array;return{geometry:w,near:new Ne(b.slice(0,p),1),far:new Ne(b.slice(p),1)}}function _u(e,t,n){let{geometry:o,near:s,far:i}=B3(t),a=new ft({side:ct,fog:!0});o.setIndex(s),a.name="log-and-creel",n(a);let l=a.onBeforeCompile,h=a.customProgramCacheKey.bind(a);a.onBeforeCompile=(A,f)=>{l.call(a,A,f),A.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCamp = vec4(made, own); vCampAt = position; vCampN = normal;`),A.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+I3+A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},a.customProgramCacheKey=()=>h()+"|log-and-creel";let u=new Ie(o,a);return u.name="The log and the creel",u.position.set(e.x,0,e.z),u.castShadow=!0,u.receiveShadow=!1,u.userData.lod={near:s,far:i,on:"near"},u}var I3=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }

vec2 cwPlate(vec2 p) {
  p += vec2(.045 * cwNoise(p * vec2(9., 22.)), .012 * cwNoise(p * vec2(13., 40.) + 7.)); vec2 q = p * vec2(2.9, 27.), i = floor(q); float a = 9., b = 9., who = 0.;
  for (int k = -1; k < 2; k++) for (int j = -1; j < 2; j++) { vec2 g = i + vec2(float(k), float(j)), o = g + .5 + .78 * (vec2(cwHash(g), cwHash(g + 19.)) - .5) - q; float d = length(o * vec2(.86, 1.)); if (d < a) { b = a; a = d; who = cwHash(g + 41.); } else if (d < b) b = d; }
  return vec2(smoothstep(.0, .46, b - a), who);
}
vec3 campWood(vec3 p, vec3 n, vec4 m) {
  float kind = floor(m.z + .001), part = m.z - kind, id = floor(m.w + .5), px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.0022, .0100, px); vec3 c;
  if (kind < .5) {
    float x = m.x, a = m.y, stub = step(1.5, id); if (stub > .5) { x = m.y + 3.; a = m.x * 1.2; } vec2 q = vec2(x, a * .245); float ragged = .030 * (cwNoise(q * vec2(26., 60.)) - .5);
    float to = -${(Mr-.03).toFixed(3)} + .014 * sin(2. * a + .6) + .008 * sin(5. * a + 2.), from_ = ${(Mr-.026).toFixed(3)} + .010 * sin(4. * a) + .006 * sin(9. * a + 1.), edge = max(to - x, x - from_) + ragged * .35; if (stub > .5) edge = -.2;
    float bare = smoothstep(-px, px, edge);
    vec2 h = cwPlate(q), sunward = vec2(.485, .84 * cos(a) - .242 * sin(a)) * .0045; float lift = h.x - cwPlate(q + sunward).x, crumb = cwNoise(q * vec2(150., 420.)), flake = cwNoise(q * vec2(34., 240.) + h.y * 9.);
    c = mix(vec3(.120, .076, .046), mix(vec3(.262, .170, .096), vec3(.345, .238, .142), h.y), mix(.68, h.x, near)); c *= .74 + .30 * crumb + .26 * flake; c *= 1. + .62 * lift * near;
    c = mix(c, vec3(.400, .340, .250), .42 * smoothstep(.55, .85, cwNoise(q * vec2(5., 11.) + 3.)) * h.x);
    float moss = smoothstep(.50, .74, cwNoise(q * vec2(8., 16.) + 11.) * .62 + cwNoise(q * vec2(60., 90.)) * .26 + .34 * smoothstep(.15, -.65, n.x) * smoothstep(-.7, .3, n.y)); c = mix(c, vec3(.150, .205, .036) * (.62 + .75 * cwNoise(q * 520.)), moss * .84);

    float s = q.y, g1 = cwNoise(vec2(x * 3. + 4., s * 95.)), g2 = cwNoise(vec2(x * 9., s * 430.)); vec3 wood = mix(vec3(.440, .258, .118), vec3(.700, .480, .255), g1 * .65 + g2 * .35 * near + .17 * (1. - near)); wood = mix(wood, vec3(.580, .490, .360), .28 * smoothstep(.2, 1., n.y));
    float lane = s * 15. + .5 * cwNoise(vec2(x * 3.4, 2.)), cell = floor(lane), open_ = .0017 * smoothstep(.44, .80, cwNoise(vec2(x * 4.3 + cell * 7., cell))); wood *= 1. - .66 * step(.50, cwHash(vec2(cell, 6.))) * (1. - smoothstep(open_, open_ + .0009 + px, abs(fract(lane) - .5) / 15.)) * step(.0003, open_);
    wood *= 1. - .22 * near * smoothstep(.012, .0, abs(cwNoise(q * vec2(17., 30.) + 5.) - .5)); wood *= 1. - .55 * smoothstep(.020, .0, edge); c = mix(c, wood, bare); return c * mix(.60, 1., smoothstep(-1.05, -.1, n.y));
  }
  if (kind < 1.5) {
    float r0 = part > .25 ? .0355 : .255; vec2 w = part > .25 ? vec2(cos(m.x * 6.2832), sin(m.x * 6.2832)) * max(0., .0365 - m.y) : m.xy; if (part > .25) w = p.xz * 0. + vec2(cos(m.x * 6.2832), sin(m.x * 6.2832)) * .018;
    vec2 q = w - vec2(.014, .010) * (r0 / .255); float r = length(q), t = atan(q.y, q.x), rr = r / r0, ring = r + .0045 * sin(3. * t + 1.) * rr + .0025 * sin(7. * t + r * 30.), turn = ring / .0066 + 1.2 * cwNoise(vec2(ring * 60., 1.));
    c = mix(vec3(.300, .170, .078), vec3(.600, .420, .230), smoothstep(.10, .80, rr)); c *= 1. - .34 * pow(.5 + .5 * sin(6.2832 * turn), 2.4) * (1. - smoothstep(.3, .9, fwidth(turn))); c *= .84 + .22 * cwNoise(w * 260.) + .10 * near * sin((w.x * .94 + w.y * .34) * 900. + 3. * cwNoise(w * 30.));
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
`;var C3=e=>.8*Math.min(1,5/Math.max(e,.1)),Mt={x:42.45,z:-12.6},zn={x0:Mt.x-4.5,x1:Mt.x+9.5,z0:Mt.z-12,z1:Mt.z+12},Lu=uo.log.len/2,fn={f:.42,r:.32,w:.28},Al={f:2.6,r:.15,w:.45},Ws=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,S3=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${Mt.x.toFixed(3)}, ${Mt.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-Lu).toFixed(3)}), vec2(0.0, ${Lu.toFixed(3)})) - ${(uo.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${Ws(ln.creel)}), dKit = length(q - ${Ws(ln.kit)});
  float dPath = stationSeg(q, vec2(${fn.f}, 0.0), vec2(${Al.f}, ${Al.r})) - ${Al.w};
  vec2 rug = abs(q - ${Ws(Jo)}) - vec2(${Jo.halfF}, ${Jo.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${fn.f}, ${-fn.r}), vec2(${fn.f}, ${fn.r})) - ${fn.w},
              min(dRug,min(dCreel - ${(uo.creel.w/2+.02).toFixed(3)}, dKit - ${(uo.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,ul=(e,t,n,o,s,i)=>{let a=s-n,l=i-o,h=Math.max(0,Math.min(1,((e-n)*a+(t-o)*l)/(a*a+l*l)));return Math.hypot(e-n-a*h,t-o-l*h)};function M3(e,t){let n=ul(e,t,fn.f,-fn.r,fn.f,fn.r)-fn.w,o=ul(e,t,-.21,.55,2.3,-.09)-.18,s=ul(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,s)+.08)/.5)))}var Q3="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",Fu="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",Hu="// STATION_ROOT_SCALE";function Nu({scene:e,light:t,water:n=.02,time:o={value:0}}){let s=(E,B,r)=>new j(Mt.x+E,B,Mt.z+r),i=[],l=Math.ceil((zn.x1-zn.x0)/.5),h=Math.ceil((zn.z1-zn.z0)/.5),u=Array.from({length:l*h},()=>[]),A=(E,B)=>[Math.floor((E-zn.x0)/.5),Math.floor((B-zn.z0)/.5)];function f(E){let B=E.geometry.attributes.position,r=E.geometry.index;if(!B)return;E.updateWorldMatrix(!0,!1);let y=[new j,new j,new j],x=r?r.count:B.count;for(let I=0;I<x;I+=3){for(let H=0;H<3;H++)y[H].fromBufferAttribute(B,r?r.getX(I+H):I+H).applyMatrix4(E.matrixWorld);let S=Math.min(y[0].x,y[1].x,y[2].x),R=Math.max(y[0].x,y[1].x,y[2].x),k=Math.min(y[0].z,y[1].z,y[2].z),M=Math.max(y[0].z,y[1].z,y[2].z);if(R<zn.x0||S>zn.x1||M<zn.z0||k>zn.z1)continue;let z=i.length;i.push(y.map(H=>[H.x,H.y,H.z]));let[C,Q]=A(S,k),[T,L]=A(R,M);for(let H=Math.max(0,C);H<=Math.min(l-1,T);H++)for(let D=Math.max(0,Q);D<=Math.min(h-1,L);D++)u[D*l+H].push(z)}}function c(E,B,r=!1){let[y,x]=A(E,B);if(y<0||x<0||y>=l||x>=h)return r?n:null;let I=-1/0,S=1/0,R=n;for(let k of u[x*l+y]){let[M,z,C]=i[k],Q=(z[2]-C[2])*(M[0]-C[0])+(C[0]-z[0])*(M[2]-C[2]);if(Math.abs(Q)>1e-12){let T=((z[2]-C[2])*(E-C[0])+(C[0]-z[0])*(B-C[2]))/Q,L=((C[2]-M[2])*(E-C[0])+(M[0]-C[0])*(B-C[2]))/Q,H=1-T-L;T>=-1e-6&&L>=-1e-6&&H>=-1e-6&&(I=Math.max(I,T*M[1]+L*z[1]+H*C[1]))}if(r)for(let T of i[k]){let L=(T[0]-E)**2+(T[2]-B)**2;L<S&&(S=L,R=T[1])}}return I>-1/0?I:r?R:null}let m=(E,B)=>c(E,B,!0),d=(E,B=16777215)=>{let r=new ft({map:E,color:B,side:ct,fog:!0});return t(r),r},g=(E,B)=>{let r=[],y=[],x=[],I=[],S=new j,R=new wr;for(let C of B)C.updateMatrixWorld(!0),C.traverse(Q=>{if(!Q.isMesh)return;let{position:T,normal:L,color:H}=Q.geometry.attributes,D=r.length/3,_=Q.material.color;R.getNormalMatrix(Q.matrixWorld);for(let P=0;P<T.count;P++)r.push(...S.fromBufferAttribute(T,P).applyMatrix4(Q.matrixWorld)),y.push(...S.fromBufferAttribute(L,P).applyMatrix3(R).normalize()),x.push(_.r*(H?H.getX(P):1),_.g*(H?H.getY(P):1),_.b*(H?H.getZ(P):1));for(let P of Q.geometry.index.array)I.push(D+P);Q.geometry.dispose()});let k=new ot;k.setIndex(I),k.setAttribute("position",new De(r,3)),k.setAttribute("normal",new De(y,3)),k.setAttribute("color",new De(x,3));let M=d(null);M.vertexColors=!0;let z=new Ie(k,M);return z.name=E,z},p=new Ot;p.name="fishing_station";async function w(){if(!i.length)return console.warn("station: no turf sampled round the seat"),null;let E=Ru((D,_)=>m(Mt.x+D,Mt.z+_),n);p.add(v.seat=_u(Mt,E,t));let B=UA({material:D=>new ft({...D,fog:!0}),light:t});B.draw((D,_)=>{let P=E.rod.at(D);return _.set(Mt.x+P.f,P.y,Mt.z+P.r)});let r=new Ot,y=new ft({color:7230779}),x=E.rod.az,I=new j(-Math.sin(x),0,Math.cos(x));for(let D of E.rests){let _=s(D.f,D.g+D.h,D.r),P=new Ie(new jt(.011,.014,D.h+.1,6),y);P.position.copy(_).add(new j(0,-(D.h+.1)/2,0)),r.add(P);for(let W of[-1,1]){let F=new j(0,1,0).addScaledVector(I,W*.75).normalize(),N=new Ie(new jt(.006,.009,.07,5),y);N.position.copy(_).addScaledVector(F,.035),N.quaternion.setFromUnitVectors(new j(0,1,0),F),r.add(N)}}let S=new CA(new ot().setFromPoints(E.line.pts.map(D=>s(D.f,D.y,D.r))),new IA({color:15920868,transparent:!0,opacity:.8,fog:!0})),R=s(E.line.pts[0].f,E.line.pts[0].y,E.line.pts[0].r),k=new j;S.onBeforeRender=(D,_,P)=>{S.material.opacity=C3(k.setFromMatrixPosition(P.matrixWorld).distanceTo(R))};let M=new Ie(WA(12),new ft({color:16777215})),z=E.line.pts[1];M.scale.setScalar(L0),M.position.copy(s(z.f,z.y-GA*L0,z.r));let C=B.group.children[0];B.group.remove(C);let Q=g("rod_fittings",[B.group,M]),T=g("rod_rests",[r]);for(let D of[C,Q,T])D.castShadow=!0;C.frustumCulled=!0,p.add(C,Q,T,S),v.resting=[C,Q,S];let L=[],H=[];for(let D of i){let _=D.map(P=>M3(P[0]-Mt.x,P[2]-Mt.z));if(!(Math.max(..._)<.01&&!D.some(P=>Math.abs(P[0]-Mt.x)<2.2&&Math.abs(P[2]-Mt.z)<2.1)))for(let P=0;P<3;P++)L.push(D[P][0],D[P][1]+.012,D[P][2]),H.push(_[P])}if(L.length){let D=new ot;D.setAttribute("position",new De(L,3)),D.setAttribute("aWorn",new De(H,1)),D.computeVertexNormals();let _=new ft({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(_);let P=_.onBeforeCompile,W=_.customProgramCacheKey.bind(_);_.onBeforeCompile=(N,G)=>{P.call(_,N,G),N.vertexShader=`attribute float aWorn; varying float vWorn; varying vec2 vWornXZ;
`+N.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz;`),N.fragmentShader=`varying float vWorn; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+N.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${Mt.x},${Mt.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${Ws(Jo)}) - vec2(${Jo.halfF},${Jo.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${Ws(ln.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact);`)},_.customProgramCacheKey=()=>W()+"|worn";let F=new Ie(D,_);F.renderOrder=1,p.add(F)}return v.picnic=Mu(Mt,m,E,t),p.add(Su(Mt,m,n,t,o),v.picnic),e.add(p),v.picnic.updateWorldMatrix(!0,!1),v.layout=E,console.info(`station: seat ${E.seat.y.toFixed(2)} m (${(E.seat.y-m(Mt.x,Mt.z)).toFixed(2)} over the turf), log pitched ${(E.log.pitch*57.3).toFixed(1)} deg, net at ${(E.net.up*57.3).toFixed(0)} deg, rod ${(E.rod.pitch*57.3).toFixed(0)} deg, ${i.length} turf triangles`),E}function b(E,B=()=>null){let r=0,y=(I,S)=>{if(!I||I.userData.station)return;I.userData.station=!0;let R=I.onBeforeCompile,k=I.customProgramCacheKey.bind(I);I.onBeforeCompile=(M,z)=>{R.call(I,M,z);for(let[C,Q]of S){if(!M.vertexShader.includes(C)){console.warn("station: meadow anchor missing in",I.name||I.type,C);continue}M.vertexShader=M.vertexShader.replace(C,C+Q)}M.vertexShader=S3+M.vertexShader,S[0][0]===Hu&&M.fragmentShader?.includes("vEntryRest")&&(M.fragmentShader=M.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${Mt.x}, ${Mt.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},I.customProgramCacheKey=()=>k()+"|station",I.needsUpdate=!0,r++},x=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return E.traverse(I=>{if(!I.isMesh)return;let S=I.material?.name||"";if(/blade/i.test(S))for(let R of[I.material,B(I.material)])y(R,[[Hu,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[Q3," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(S)&&(y(I.material,[[Fu,x]]),y(I.customDepthMaterial,[[Fu,x]]))}),r}let v={sampleGround:f,build:w,clearMeadow:b,ground:m,turfAt:c,group:p,layout:null,resting:[],SEAT:Mt,footprint:{...Mt,rug:Jo,creel:ln.creel}};return v}var Pu=`
#ifdef TREE_TAB
#define _leaf_pivot (treeRow(3).xyz)
#define _leaf_axis (vec3(treeRow(3).w, treeRow(4).xy))
#define _leaf_seed (treeRow(4).z)
#elif defined(TREE_Q)
attribute vec3 _leaf_pivotq; attribute vec3 _leaf_axisq; attribute float _leaf_seedq;
uniform vec3 uLeafPivotC, uLeafPivotH, uLeafAxisC, uLeafAxisH; uniform float uLeafSeedC, uLeafSeedH;
#define _leaf_pivot (uLeafPivotC + uLeafPivotH * _leaf_pivotq)
#define _leaf_axis (uLeafAxisC + uLeafAxisH * _leaf_axisq)
#define _leaf_seed (uLeafSeedC + uLeafSeedH * _leaf_seedq)
#else
attribute vec3 _leaf_pivot;
attribute vec3 _leaf_axis;
attribute float _leaf_seed;
#endif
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
`;var{sin:Gu,cos:dl,tan:R3,abs:k3,min:dc,max:T3}=Math,_t=(e,t,n)=>new j(e,t,n),os=.3176,hc=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),Wu=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),tr={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},Qr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},Jt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},or={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},D3=90,z3=br;function Uu(e=_t(1,1,1),t=!1,n=()=>Jt.foot){let{piece:o,bolt:s,mesh:i}=La(e,t,D3),a=_t(1,0,0),l=_t(0,dl(os),-Gu(os));hc.forEach((f,c)=>o(1+c,_t(-f.l+.004*c,f.y,f.z),_t(f.l-.003*c,f.y,f.z),_t(0,0,1),f.w,f.t,{r:.014,rows:26,dark:(m,d,g,p)=>{let w=p>.3?c<2:p<-.3?c>0:!1,b=(d+f.t)/(2*f.t);return(w?1-.72*dc(1,b*1.8):1)*(d>0?.72:1)}})),Wu.forEach((f,c)=>o(4+c,_t(-f.l,f.y,f.z),_t(f.l,f.y,f.z),l,f.w,f.t,{r:.014,rows:c?26:46,dark:(m,d,g,p)=>p<-.3&&c<2?.62:p>.3&&c>0?.8:1}));for(let f of[-1,1]){let c=R3(os),m=d=>_t(f*tr.x,d,tr.z0-c*1.013*d);o(f>0?7:8,m(tr.y[0]),m(tr.y[1]),a,tr.w,tr.t,{rows:14,r:.013,dark:(d,g,p,w,b)=>((tr.y[0]+tr.y[1])/2+p*dl(os)<-.1?.72:1)*(b<-.3||b>.3?1:.94)}),o(f>0?9:10,_t(f*Qr.x,Qr.y,Qr.z[0]),_t(f*Qr.x,Qr.y,Qr.z[1]),a,Qr.w,Qr.t,{rows:8,dark:()=>.62}),Jt.z.forEach(([d,g],p)=>{let w=B=>_t(f*Jt.x,B,d+g*(Jt.from-B)),b=()=>{let B=Jt.foot;for(let r=0;r<4;r++)B=T3(Jt.foot-.6,dc(Jt.foot,n(f*Jt.x,d+g*(Jt.from-B))-.05));return B},v=b(),E=w(Jt.top).distanceTo(w(v))/2;o(11+p*2+(f>0?0:1),w(Jt.top),w(v),a,Jt.w,Jt.t,{rows:8,r:.013,dark:(B,r,y)=>.66+.34*dc(1,(y+E)/.1)})}),o(f>0?15:16,_t(f*or.x,or.y,or.z[0]),_t(f*or.x,or.y,or.z[1]),a,or.w,or.t,{rows:7,r:.01,caps:[0,0],dark:(d,g,p)=>.7+.3*dc(1,(.2875-k3(p)-.055)/.05)})}let h=0,u=_t(0,Gu(os),dl(os));for(let f of[-1,1]){for(let[c,m]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let d of m)s(_t(f*(.872+.006*z3(h)),hc[c].y+hc[c].t-4e-4,hc[c].z+d),_t(0,1,0),h++);Wu.forEach((c,m)=>{for(let d of m<2?[-.055,.055]:[0])s(_t(f*tr.x,c.y,c.z).addScaledVector(l,d).addScaledVector(u,c.t-4e-4),u,h++)});for(let c of[-.288])for(let[m,d]of Jt.z)s(_t(f*(Jt.x+Jt.w-4e-4),c,m+d*(Jt.from-c)),_t(f,0,0),h++);for(let c of[-.119,.426])s(_t(f*(Jt.x+Jt.w-4e-4),or.y,c),_t(f,0,0),h++)}let A=i();return A.computeBoundingSphere(),A.boundingBox=new pt(_t(-1.081,-.841,-.567),_t(1.08,.839,.564)).applyMatrix4(new tt().makeScale(1/e.x,1/e.y,1/e.z)),A}var Ou=Fa+`
vec3 benchOak(vec4 o,vec4 h,vec3 n,float sun){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px);
  if(id>89.5){
    float rust=smoothstep(.42,.70,bnNoise(vec2(cos(o.z),sin(o.z))*o.y*160.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.112,.118,.118),vec3(.120,.062,.028),.60*rust); c*=.62+.62*smoothstep(-.1,1.,dot(n,normalize(vec3(.45,.80,.35)))); return c*(1.-.70*rim);
  }
  vec2 own=vec2(bnHash(vec2(id,3.7)),bnHash(vec2(id*1.7,9.1)));
  float endd=h.z-abs(o.x),end=1.-smoothstep(.0015,.0045,endd),arris=max(h.x-abs(o.y),h.y-abs(o.z)); arris=min(arris,max(endd,min(h.x-abs(o.y),h.y-abs(o.z))));

  vec2 heart=h.xy*vec2((own.x-.5)*2.2,own.y>.5?1.3+own.x:-1.3-own.x),q=o.yz-heart-.014*vec2(bnNoise(vec2(o.x*1.9+id,1.))-.5,bnNoise(vec2(o.x*1.6,id+4.))-.5);
  float r=length(q),space=.0062+.0026*own.y,turn=r/space+1.1*bnNoise(vec2(r*55.,id*3.))+.5*bnNoise(vec2(o.x*2.3,r*30.+id)),ring=pow(.5+.5*sin(6.2832*turn),2.2)*(1.-smoothstep(.30,.95,fwidth(turn)));
  float s=o.y+o.z*1.37+id*.37,coarse=bnNoise(vec2(o.x*2.6+id*5.,s*74.)),fibre=bnNoise(vec2(o.x*8.5,s*430.)),broad=bnNoise(vec2(o.x*1.1+id*2.,s*13.)); coarse=mix(coarse,.5,end); fibre=mix(fibre,bnNoise(o.yz*340.+id),end); broad=mix(broad,.6,end);
  vec3 c=mix(vec3(.101,.0725,.0285),vec3(.138,.094,.035),sun);
  c*=.66+.36*coarse+.34*broad; c*=1.+near*.42*(fibre-.5); c*=1.-.36*ring*(1.-.4*end);

  float hand=1.-smoothstep(.0004,.0017,px),pore=bnNoise(vec2(o.x*62.+id*3.,s*1350.)),lay=bnNoise(vec2(o.x*19.+id,s*820.)); c*=1.+hand*(1.-end)*(.30*(lay-.5)-.46*smoothstep(.66,.84,pore)*(.45+.55*ring)+.07);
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
`;function qu(e,t,n,o,s){e.onBeforeCompile=i=>{Object.assign(i.uniforms,{uBenchSun:t,uBenchLive:s,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),i.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),i.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Ou+o+i.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-v480"}function mc(e,t,n){let{x:o,z:s,plate:i,arm:a,hood:l,glass:h,cage:u,foot:A,end:f}=t;e.userData.lantern=t;let c=e.onBeforeCompile,m=e.customProgramCacheKey.bind(e),d="-lantern-v647-"+JSON.stringify(t),g=Math.tan(Math.PI/(n?6:8)).toFixed(7);e.customProgramCacheKey=()=>m()+d,e.onBeforeCompile=(p,w)=>{c(p,w),p.uniforms.uGardenBrush=Ao(),p.vertexShader=`varying vec4 vLantern;
`+p.vertexShader.replace("#include <project_vertex>",`
      vLantern=vec4(0.);
      if(gl_VertexID>=${i} && gl_VertexID<${f}){
        float part=gl_VertexID<${a}?1.:gl_VertexID<${l}?2.:gl_VertexID<${h}?3.:
                   gl_VertexID<${u}?4.:gl_VertexID<${A}?5.:6.;
        vec3 eye=cameraPosition-${n?"vSceneWorld":"gardenWorld"};
        vLantern=vec4(eye*mat3(modelMatrix),part);
        ${n?"vMill=position;":""}
      }
      #include <project_vertex>`),p.fragmentShader=`varying vec4 vLantern;
`+p.fragmentShader.replace("#include <opaque_fragment>",`
      if(vLantern.w>.5){
        vec3 p=${n?"vMill":"vPlank"}-vec3(${o.toFixed(5)},${n?"1.335":"1.645"},${s.toFixed(5)});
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
      #include <opaque_fragment>`)}}var _3=[2.377,1.745,-8.098],L3=e=>e.toFixed(3),ns=`
vec3 porchLight(vec3 p,vec3 n,float away){
  vec3 to=vec3(${_3.map(L3).join(",")})-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away));
}
`;var{abs:oa,sin:rs,cos:Vu,pow:Ku,max:Us}=Math;function Yu(e){let t=0;for(let n=0;n<e.count;n++){if(oa(e.getY(n))>.002)continue;let o=e.getX(n),s=e.getZ(n),i=xt.x[o<0?0:1],a=xt.z[s<0?0:1];oa(o-i)>.17||oa(s-a)>.13||(e.setX(n,i+(o<0?.082:-.082)),e.setZ(n,a+(s<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function ju(e,t,n){let a=[],l=[],h=[];function u(d,g,p,w,b){let v=d*e*.5,E=g*n*.5,B=oa(v),r=oa(E),y=.082,x=Us(0,B-e*.5+y),I=Us(0,r-n*.5+y),S=1-y/Us(y,Math.sqrt(x*x+I*I)),R=Math.exp(-10*(v-.034)*(v-.034)),k=Ku(Us(0,g),6),M=(P,W)=>Us(0,1-oa(v-P)/W),z=k*(.023*M(-.49,.094)+.012*M(-.254,.042)+.027*M(.49,.061)+.009*M(.394,.092)),C=.0029*rs(17*v+7*E)+.002*rs(4*v-22*E+.7),Q=Ku(oa(d),6),T=t*.5-w+C-.007*R-.003*k-z*b,L=.0023*Vu(32*v+3*E)+.003*rs(12*v+7*E),H=v-d*(p+x*S)-d*Q*(.006+.008*Vu(14*E)+.002*rs(19*E+T*74)),D=E-g*(p+I*S)-k*(.006+.01*R+L+z*b*.69);a.push(H,T,D);let _=(.94+.027*rs(16*v+3*g)+.034*rs(3*v-8*E)+R*.106)*(1-.27*z/.024)*(1+.092*b);return l.push(.52*_,.437*_,.32*_),a.length/3-1}for(let d=0;d<=16;d++)for(let g=0;g<=36;g++){let p=u(2*g/36-1,2*d/16-1,.034,0,0);!g||!d||(g===1&&d===1||g===36&&d===16?h.push(p-37-1,p-1,p,p-37-1,p,p-37):h.push(p-37-1,p-1,p-37,p-37,p-1,p))}let A=[];for(let d=0;d<36;d++)A.push(d);for(let d=0;d<16;d++)A.push(d*37+36);for(let d=36;d>0;d--)A.push(592+d);for(let d=16;d>0;d--)A.push(d*37);let f=A;for(let[d,g,p]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let w=A.map(b=>u(2*(b%37)/36-1,2*Math.floor(b/37)/16-1,d,g,p));for(let b=0;b<w.length;b++){let v=(b+1)%w.length;h.push(f[b],f[v],w[b],f[v],w[v],w[b])}f=w}let c=u(0,0,0,t,0);for(let d=0;d<f.length;d++)h.push(f[d],f[(d+1)%f.length],c);let m=new ot;return m.setAttribute("position",new De(a,3)),m.setAttribute("color",new De(l,3)),m.setIndex(h),m.computeVertexNormals(),m}function Ju(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=Ao(),o.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var Xu=`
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
}`;var F3=`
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
}`,H3=`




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
}`;function pc(e,t,n,o,s,i=null,a=!1){let l=a&&e.userData?.lantern;e.onBeforeCompile=h=>{Object.assign(h.uniforms,{uGardenSun:t,uGardenLive:s,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a&&(h.uniforms.uTimber=Co(),h.vertexShader=`varying vec3 vPlank;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),h.fragmentShader=`uniform mat4 modelMatrix;
`+ns+Yo+Xu+H3+F3+`varying vec3 vPlank;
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
        }`)),a&&(h.uniforms.uGardenBrush=Ao()),i&&(h.uniforms.uSillFlowerDetail={value:i},h.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      ${a?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${i?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!i+"-"+a,l&&mc(e,l,!1)}var N3=`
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
`;function $u(e,t,n,o){let s=e.onBeforeCompile,i=e.customProgramCacheKey.bind(e);e.onBeforeCompile=a=>{s(a),e.isMeshDepthMaterial||m1(a),Object.assign(a.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:n,uSillWorldToLocal:{value:o}}),a.vertexShader=N3+a.vertexShader,a.vertexShader=a.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),a.vertexShader=a.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>i()+"-sill-wind-v369g"}var P3=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp","tree"],G3=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),W3=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookon")||"").split(",").filter(Boolean):[]),U3=new Set(["tree"]),oo=new Set(P3.filter(e=>!G3.has(e)&&(!U3.has(e)||W3.has(e)))),Zu=[...oo].map(e=>{let t="LOOK_"+e.toUpperCase();return`#ifndef ${t}
#define ${t}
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
`,na=16,An={rect:{value:Array.from({length:na},()=>new vt(0,0,-1,-1))},no:{value:new Float32Array(na)},span:{value:Array.from({length:4},()=>new Fe(0,0))},kind:{value:new Float32Array(na)},n:0},Os=[];function ed(e,t=!1,n=-3.52,o=1.47){if(An.n>=na)return;let s=e.max.x-e.min.x,i=e.max.z-e.min.z,a={rect:null,wall:0,kind:t?1:0,no:An.n++};i<s?(a.rect=[e.min.x,e.min.y,e.max.x,e.max.y],a.wall=e.min.z>n?0:1):(a.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],a.wall=e.min.x<o?2:3),Os.push(a),Os.sort((l,h)=>l.wall-h.wall||l.no-h.no),Os.forEach((l,h)=>{An.rect.value[h].fromArray(l.rect),An.kind.value[h]=l.kind,An.no.value[h]=l.no}),An.span.value.forEach((l,h)=>l.set(Os.filter(u=>u.wall<h).length,Os.filter(u=>u.wall<=h).length))}var td=`uniform vec4 uHwOpen[${na}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${na}], uHwOpenKind[${na}];
`,od=`{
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
}`,nd=`{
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
}`,rd=`{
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
}`,ad=`{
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
}`,O3=`
vec3 oiledPlank(vec3 c,float mean,vec2 p,float id,float fine){
  float art=clamp(dot(c,vec3(.2126,.7152,.0722))/mean,.30,1.45), shift=17.*id;
  float sway=.010*sin(p.y*2.3+id*1.9)+.006*hwNoise(vec2(p.y*3.1,id*5.));
  float figure=hwNoise(vec2((p.x+sway)*46.+shift,p.y*.9+id*3.)), pores=hwNoise(vec2((p.x+sway)*620.+shift,p.y*9.)), wash=hwNoise(vec2(p.x*9.+shift,p.y*1.7+id));
  vec3 oak=mix(vec3(.300,.098,.022),vec3(.640,.270,.072),clamp(.62+.30*(figure-.5)+.26*(wash-.5)+.26*(hwNoise(vec2(id*7.3,2.1))-.5),0.,1.));
  oak*=1.-.12*fine*smoothstep(.62,.92,pores);
  return oak*1.4*mix(1.,art,.34);
}
`,q3=`{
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
}`;function sd(e,t){let n=new Fe(t.x[1]-t.x[0],t.side*(t.y[1]-t.y[0])),o=`
  if(vDoorEye.z*uDoorSize.y>0.)diffuseColor.rgb*=1.+3.4*porchLight(vec3(${t.x[0].toFixed(3)}+vMapUv.x*uDoorSize.x,${t.y[1].toFixed(3)}-vMapUv.y*abs(uDoorSize.y),-7.700),vec3(0.,0.,-1.),1./gl_FragCoord.w);`;e.onBeforeCompile=s=>{s.uniforms.uTimber=Co(),s.uniforms.uDoorSize={value:n},s.vertexShader=`varying vec3 vDoorEye;
`+s.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 fromLeaf=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
      vDoorEye=vec3(dot(fromLeaf,normalize(modelMatrix[0].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[1].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[2].xyz)));`),s.fragmentShader=`varying vec3 vDoorEye; uniform vec2 uDoorSize;
`+(t.side<0?ns:"")+Yo+ra+O3+s.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+q3+(t.side<0?o:""))},e.customProgramCacheKey=()=>"door-light-v647-"+t.side}var id=oo.has("house");function cd(e,t,n,o,s,i,a=!1){let l=h=>new t.Color(...h.map(u=>u/255)).convertSRGBToLinear();e.onBeforeCompile=h=>{Object.assign(h.uniforms,{uChimneySun:n,uChimneyLive:i,uChimneyLit:{value:l(a?[103,106,98]:id?[152,120,92]:[169,155,128])},uChimneyShade:{value:l(a?[43,47,43]:id?[54,41,26]:[49,54,45])},uChimneyMedian:{value:l(a?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),h.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),h.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+ra+s+h.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${a?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${a?"":ad}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"weathered-chimney-v568-plain-"+a}var Ho=.05,nr=800,as=720,ss=-12,qs=-20,{smoothstep:ld}=Rt;function Vs(e,t){return(t===2?.1:.16)*Math.sin(.38*e+t*2.1)+.05*Math.sin(e*1.05+.7)}function Ks(e,t){return t===1?.34+.07*Math.sin(e*.5+1):t===2?.68+.09*Math.sin(.45*e+2):.52+.1*Math.sin(.42*e+.4)}function fd(e){let t=367,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=new Float32Array(nr*as*2);function s(u,A,f,c,m){let d=(u-ss)/Ho-.5,g=(A-qs)/Ho-.5;for(let p=Math.max(0,Math.ceil(g-11));p<=Math.min(as-1,g+11);p++)for(let w=Math.max(0,Math.ceil(d-11));w<=Math.min(nr-1,d+11);w++){let b=(w-d)*Ho,v=(p-g)*Ho,E=b*f+v*c,B=v*f-b*c,r=1-E*E*20-B*B*64,y=1-E*E*3.45-B*B*5.4,x=2*(p*nr+w);r>0&&(o[x]+=m*r*r),y>0&&(o[x+1]+=m*y*y)}}for(let[u,A]of e.entries()){let f=0,c=A.slice(1).map(([g,p],w)=>{let[b,v]=A[w],E=g-b,B=p-v,r=Math.hypot(E,B);return f+=r,{x:b,z:v,u:E/r,v:B/r,start:f-r,end:f}}),m=[132,48,138][u],d=[4.3,3.1,1.35][u];for(let g=0;g<m;g++){let p=g%9===0,w=(n()+n()+n()-1.5)*.78+(p?(g%2?1:-1)*1.13:0),b=6.283*n(),v=.51+.21*n(),E=g%2?1:-1,B=0,r=f-n()**2*d;for(let y=n()*v;y<r;y+=v+.11*(n()-.5)){for(;y>c[B].end;)B++;let x=c[B],I=y-x.start,S=u===1?0:1-ld(y,.15,2.2),R=Ks(y,u)+.3*S,k=w+.19*Math.sin(b+y*1.12)+.13*(n()-.5),M=Vs(y,u)+R*k+E*(.068+.042*n()),z=x.x+I*x.u-M*x.v,C=x.z+I*x.v+M*x.u;s(z,C,x.u,x.v,(p?.72:1)*(1-ld(y,r-.85,r))),E=-E}}}let i=new Uint8Array(o.length);for(let u=0;u<o.length;u+=2)o[u+1]&&(i[u]=Math.round(255*(1-Math.exp(-.154*o[u]))),i[u+1]=Math.round(255*(1-Math.exp(-.027*o[u+1]))));for(let u=Math.floor((11-qs)/Ho);u<as;u++){let A=qs+(u+.5)*Ho;for(let f=Math.floor((9-ss)/Ho);f<(12-ss)/Ho;f++){let c=ss+(f+.5)*Ho,m=tu(c,A);if(!m)continue;let d=2*(u*nr+f);i[d]=Math.max(i[d],Math.round(255*.73*m)),i[d+1]=Math.max(i[d+1],Math.round(255*.84*Math.sqrt(m)))}}o=null;let a=new Ko(i,nr,as,xr);a.minFilter=a.magFilter=Wt,a.needsUpdate=!0;let l=new vt(ss,qs,Ho*nr,Ho*as);function h(u,A,f=0){let c=(u-ss)/Ho-.5,m=(A-qs)/Ho-.5,d=Math.floor(c),g=Math.floor(m);if(d<0||g<0||d>=nr-1||g>=as-1)return 0;let p=(g*nr+d)*2+f,w=p+2*nr;return((i[p]*(1-c+d)+i[p+2]*(c-d))*(1-m+g)+(i[w]*(1-c+d)+i[w+2]*(c-d))*(m-g))/255}return{texture:a,frame:l,sample:h}}var Ad=oo.has("ground"),ud=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],dd=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],hd=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function V3(e,{N:t,x0:n,z0:o,cw:s,ch:i}){let l=7.839999999999999;for(let h of[ud,hd,dd])for(let u=1;u<h.length;u++){let[A,f]=h[u-1],[c,m]=h[u],d=c-A,g=m-f,p=d*d+g*g,w=Math.max(0,Math.floor((Math.min(A,c)-2.8-n)/s)),b=Math.min(t-1,Math.ceil((Math.max(A,c)+2.8-n)/s)),v=Math.max(0,Math.floor((Math.min(f,m)-2.8-o)/i)),E=Math.min(t-1,Math.ceil((Math.max(f,m)+2.8-o)/i));for(let B=v;B<=E;B++){let r=o+B*i-f;for(let y=w;y<=b;y++){let x=n+y*s-A,I=Math.max(0,Math.min(1,(x*d+r*g)/p)),S=x-I*d,R=r-I*g,k=S*S+R*R;if(k>=l)continue;let M=(B*t+y)*4;e[M]=Math.max(e[M],Math.round(255*(1-is(1.6,2.8,Math.sqrt(k)))))}}}}var is=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function K3(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function hl(e,t,n,o=0,s=0){let{N:i,x0:a,z0:l,cw:h,ch:u}=e;function A(d,g,p,w){let b=new Int32Array(i),v=new Float64Array(i),E=Math.floor(d*p+w);for(let B=0;B<i;B++){let r=(d+B*g)*p+w,y=Math.floor(r),x=r-y;b[B]=y-E,v[B]=x*x*(3-2*x)}return{first:E,index:b,weight:v,n:b[i-1]+2}}let f=A(a,h,t,o),c=A(l,u,n,s),m=new Float64Array(f.n*c.n);for(let d=0;d<c.n;d++)for(let g=0;g<f.n;g++)m[g+d*f.n]=K3(f.first+g,c.first+d);return(d,g)=>{let p=f.index[d]+c.index[g]*f.n,w=f.weight[d],b=c.weight[g],v=m[p]*(1-w)+m[p+1]*w,E=m[p+f.n]*(1-w)+m[p+f.n+1]*w;return v*(1-b)+E*b}}function Y3({N:e,cw:t,ch:n,h:o},s,i,a){let l=(t+n)*.25,h=Math.max(t,n);for(let u=0,A=0;u<e;u++)for(let f=0;f<e;f++,A++){let c=a[A]-i[A],m=Math.abs(c),d=c-Math.sign(c)*Math.min(l,m*.5);if(m<2*h&&f>0&&f<e-1&&u>0&&u<e-1){let g=(o[A+1]-o[A-1])/(2*t),p=(o[A+e]-o[A-e])/(2*n),w=Math.sqrt(g*g+p*p);if(w>.001){let b=Math.max(-m,Math.min(m,(s-o[A])/w));d+=(b-d)*(1-is(h,2*h,m))}}a[A]=Math.max(-8,Math.min(8,d))}return a}function md(e,t=.02,n={}){let{N:o,x0:s,z0:i,cw:a,ch:l,h}=e,u=Math.hypot(a,l),A=B=>{let r=new Float32Array(o*o);for(let y=0;y<o*o;y++)r[y]=B(y)?1e9:0;for(let y=0;y<o;y++)for(let x=0;x<o;x++){let I=y*o+x;if(!r[I])continue;let S=r[I];x>0&&(S=Math.min(S,r[I-1]+a)),y>0&&(S=Math.min(S,r[I-o]+l),x>0&&(S=Math.min(S,r[I-o-1]+u)),x<o-1&&(S=Math.min(S,r[I-o+1]+u))),r[I]=S}for(let y=o-1;y>=0;y--)for(let x=o-1;x>=0;x--){let I=y*o+x;if(!r[I])continue;let S=r[I];x<o-1&&(S=Math.min(S,r[I+1]+a)),y<o-1&&(S=Math.min(S,r[I+o]+l),x<o-1&&(S=Math.min(S,r[I+o+1]+u)),x>0&&(S=Math.min(S,r[I+o-1]+u))),r[I]=S}return r},f=A(B=>h[B]>t),c=A(B=>!(h[B]>t)),m=Y3(e,t,f,c),d=new Uint8Array(o*o*4);V3(d,e);let g=hl(e,.075,.15,1.3,2.1),p=hl(e,.17,.3,5,9),w=oo.has("band")?hl(e,.3,.3):null;for(let B=0;B<o;B++)for(let r=0;r<o;r++){let y=B*o+r,x=s+r*a,I=i+B*l,S=Math.max(r-1,0),R=Math.min(r+1,o-1),k=Math.max(B-1,0),M=Math.min(B+1,o-1),z=(h[B*o+R]-h[B*o+S])/((R-S)*a),C=(h[M*o+r]-h[k*o+r])/((M-k)*l),Q=Math.sqrt(z*z+1+C*C),T=(-z*.84+.242-C*.485)/Q,L=Math.min(Math.max(1+.85*(T/.242-1),.75),1.3),H=.62*(g(r,B)-.5)+.38*(p(r,B)-.5);if(H=Math.tanh(4*H)*.5,L*=1+.3*H,w){let U=Math.hypot(15.3,5.4),q=((x-11.5)*15.3+(I- -7.7)*5.4)/(U*U),V=-5.4/U,O=15.3/U,Y=(x-11.5)*V+(I- -7.7)*O+2.5*(w(r,B)-.5),te=is(-1,1.5,Y)*(1-is(4,14,Y))*is(-.1,.1,q)*(1-is(.92,1.12,q));L*=1-.52*te}let D=Math.min(1,Math.max(0,.5+(L-1)/.84));d[y*4+1]=Math.round(Math.min(f[y]/6,1)*255),d[y*4+2]=Math.round(D*255),d[y*4+3]=Math.round((.5+m[y]/16)*255)}let b=new Ko(d,o,o,Do,fo);b.magFilter=Wt,b.minFilter=Wt,b.generateMipmaps=!1,b.wrapS=b.wrapT=Un,b.flipY=!1,b.needsUpdate=!0;let v=new vt(s-.5*a,i-.5*l,o*a,o*l),E=fd([gc,vc,xc]);return{tex:b,wear:E,uniforms:{uBedTile:Qn.bed,uTread:{value:E.texture},uTreadFrame:{value:E.frame},uTreeFoot:{value:new Fe(n.trunk?.[0]??-1e3,n.trunk?.[2]??-1e3)},uStoneFrame:{value:new vt},uStoneHalf:{value:new Fe},uHomeFrame:{value:new vt},uHomeHalf:{value:new Fe},uGround:{value:b},uGroundBox:{value:v}}}}function ml(e){let t=[];for(let n=0;n+1<e.length;n++){let o=e[Math.max(n-1,0)],s=e[n],i=e[n+1],a=e[Math.min(n+2,e.length-1)],l=Math.max(1,Math.ceil(Math.hypot(i[0]-s[0],i[1]-s[1])/.8));for(let h=0;h<l;h++){let u=h/l,A=u*u,f=A*u;t.push([0,1].map(c=>.5*(2*s[c]+(-o[c]+i[c])*u+(2*o[c]-5*s[c]+4*i[c]-a[c])*A+(-o[c]+3*s[c]-3*i[c]+a[c])*f)))}}return t.push(e[e.length-1]),t}var pl=e=>e.slice(1).reduce((t,n,o)=>t+Math.hypot(n[0]-e[o][0],n[1]-e[o][1]),0),gc=ml(ud),vc=ml(hd),xc=ml(dd),nw=pl(gc),rw=pl(vc),aw=pl(xc),Ys=Zu,aa=Mn+`
uniform vec2 uTreeFoot; uniform vec4 uStoneFrame; uniform vec2 uStoneHalf;
uniform sampler2D uGround; uniform vec4 uGroundBox;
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
  soil=mix(soil,smoothstep(.45-2.*line,.45+2.*line,rim),.90*calm);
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
`;var No={half:55,near:200,far:700},pd={tan:.012,max:.5},yc=e=>e.toFixed(4),js="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",Po=Ys+Mn+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;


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
 float shK=4096./uShSize.x,texM=${yc(2*No.half)}/uShSize.x,rFar=${yc(pd.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${yc(No.far-No.near)}*${yc(pd.tan)}/texM;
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
vec3 sceneShadeTint(float lit){
#ifdef LOOK_SHADE

 return mix(vec3(1.),vec3(.90,.99,1.26),.65*(1.-clamp(lit,0.,1.)));
#else
 return vec3(1.);
#endif
}
float meadowShadow();

float meadowShadowFast(){
 if(uShLite<.5)return meadowShadow();
 if(uShOn<.5)return 1.;
 vec3 c=vShCoord.xyz/vShCoord.w;
 vec3 dx=dFdx(c),dy=dFdy(c);float det=dx.x*dy.y-dx.y*dy.x;
 vec2 slope=abs(det)>1e-10?vec2(dy.y*dx.z-dx.y*dy.z,dx.x*dy.z-dy.x*dx.z)/det:vec2(0.);
 if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
 return scenePcf(c,slope,1.);
}


vec3 shRest=vec3(0.);

float shFaces=1.;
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
 return sceneSoft(c,slope);
 #else
 return scenePcf(c,slope,1.);
 #endif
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
`,j3=`
float mossHash(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float mossNoise(vec3 p) { vec3 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u);
  return mix(mix(mix(mossHash(i), mossHash(i + vec3(1., 0., 0.)), u.x), mix(mossHash(i + vec3(0., 1., 0.)), mossHash(i + vec3(1., 1., 0.)), u.x), u.y),
    mix(mix(mossHash(i + vec3(0., 0., 1.)), mossHash(i + vec3(1., 0., 1.)), u.x), mix(mossHash(i + vec3(0., 1., 1.)), mossHash(i + 1.), u.x), u.y), u.z); }
vec4 barkMoss(vec3 p, float shade, float low, float furrow, float foot) {
  float patches = mossNoise(p * vec3(3.1, 1.7, 3.1)), lobes = mossNoise(p * vec3(12., 8., 12.) + 7.), ragged = mossNoise(p * 38.);
  float bed = .66 * patches + .24 * lobes + .10 * ragged + .24 * (shade - .5) + .17 * low - .12 + .18 * (furrow - .5), on = smoothstep(.55, .70, bed) * .85;
  float fine = 1. - smoothstep(.002, .009, foot), tuft = mix(.5, mossNoise(p * 210.), fine), crown = smoothstep(.56, .86, bed + .10 * (lobes - .5));
  vec3 c = mix(vec3(.044, .058, .018), vec3(.190, .212, .056), clamp(.16 + .52 * crown + .62 * (tuft - .5), 0., 1.));
  return vec4(c * (.70 + .30 * smoothstep(.56, .68, bed)), on);
}
`,J3=`
vec3 barkWay(vec3 p) {
  vec2 out_ = p.xz - vec2(29.507, -3.097); float r = max(length(out_), .001), low = 1. - smoothstep(1.6, 2.9, p.y), fork = clamp(p.y - 5.15, 0., 4.);
  vec2 lean = vec2(.14 * p.y + .70 * fork, -.02 * p.y + .13 * fork), foot = .42 * out_ / r + vec2(29.507, -3.097), way = mix(p.xz, foot, low) - lean;
  return vec3(way.x, p.y * (1. + .22 * min(fork, 1.)) - 1.1 * low * max(r - .35, 0.), way.y);
}
float barkFace(vec3 q) { return .64 * mossNoise(q * vec3(15., .95, 15.)) + .36 * mossNoise(q * vec3(29., 2.1, 29.) + 11.); }
vec3 barkPaint(vec3 p, vec3 sun, float px, float lit) {
  float sway = mossNoise(p * vec3(1.9, .75, 1.9)); vec3 q = barkWay(p) + vec3(.09, 0., -.07) * (sway - .5);
  float near = 1. - smoothstep(.004, .020, px), hair = mix(.5, mossNoise(q * vec3(76., 5.5, 76.) + 3.), near), soft = .013 + 6. * px;
  float h = barkFace(q) + .07 * (hair - .5) + .10 * (sway - .5), cleft = 1. - smoothstep(.400 - soft, .400 + soft, h), plate = smoothstep(.560 - 2. * soft, .560 + 2. * soft, h);
  float crack = (1. - smoothstep(.245 - 1.6 * soft, .245 + 1.6 * soft, mossNoise(q * vec3(24., .80, 24.) + 29.) + .10 * (hair - .5))) * (1. - smoothstep(.010, .032, px));
  vec3 c = mix(vec3(.238, .158, .104), vec3(.352, .246, .160), plate); c = mix(c, vec3(.112, .071, .055), max(cleft * .84, crack * .74));
  float lip = barkFace(q) - barkFace(q + vec3(sun.x, 0., sun.z) * .009); c *= 1. + clamp(1.7 * lip, -.16, .24) * (1. - smoothstep(.006, .030, px)) * (.45 + .55 * lit);
  return c * mix(vec3(.94, .97, 1.07), vec3(1.06, 1.01, .93), smoothstep(.3, .7, sway)) * (1. + .15 * (hair - .5));
}
`,gd="vec3(.97815,0.,.20791)";function un(e,t,n,o,{wind:s=!1,turf:i=!1,glass:a=!1,roof:l=!1,bark:h=!1,soft:u=!1,stiff:A=!1,skim:f=!1,trim:c=!1,leafy:m=!1,houseCentre:d=null,bank:g=null,ground:p=null}={}){let w=!!e.userData.glints,b=e.onBeforeCompile,v=e.customProgramCacheKey.bind(e);e.onBeforeCompile=E=>{b(E),(i||h||c)&&(E.uniforms.uGardenBrush=Ao()),l&&(E.uniforms.uLimeTile=Qn.lime),E.vertexShader=E.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(E.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),c&&(E.uniforms.uHouseCentre={value:d},E.uniforms.uTimber=Co()),i&&p&&Object.assign(E.uniforms,p.uniforms),i&&p&&g&&Object.assign(E.uniforms,{uSea:g.level,uBankTime:g.time});let B=i&&p&&!s;E.vertexShader=(B?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+js+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(l?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(s?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+E.vertexShader.replace("#include <project_vertex>",`${l?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${s?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${l?".012":f?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${A?"+uSceneSun*.9":""},1.);`}
   ${B?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(A||f)&&(E.vertexShader=`uniform vec3 uSceneSun;
`+E.vertexShader),h&&(E.vertexShader=`varying vec3 vWoodRest;
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWoodRest=position;`),E.fragmentShader=`varying vec3 vWoodRest;
`+j3+J3+E.fragmentShader);let r=i&&p?`uniform mat4 uShMatrix;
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
`:"",y=f?`uniform mat4 uShMatrix;
  float timberShadow(){
    if(uShOn<.5||shFaces<=0.)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    vec2 slope=abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.);
    return scenePcf(c,slope,1.6);
  }
`:"",x=`
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${i||h||m||w?"":`shFaces=${l?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   float sceneVisibility=mix(1.,${i&&p?"apronShadow(vSceneGround)":f?"timberShadow()":"meadowShadow()"},uSceneLive);
   ${i?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${i&&p?"outgoingLight=gardenContact(groundDirt(groundPaint(outgoingLight,vSceneGround),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${i&&p&&g?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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
      #ifdef HAS_GIRTH
      laid*=smoothstep(.012,.035,vGirth);
      #endif
      if(laid>0.)outgoingLight=mix(outgoingLight,mix(barkPaint(p,sceneKey,length(fwidth(p)),light)*mix(vec3(1.),glaze,.80),vec3(.178,.158,.063),foot*.30),laid);
      if(intimate>.0) {
        float scale=1.-smoothstep(.005,.046,length(fwidth(p)));


        vec3 cut=p-vec3(29.601,5.352,-3.012);
        vec2 radial=cut.xz+vec2(.277,.046)*cut.y;
        float ring=length(radial)+.009*(wood.r-.5);
        float cap=(1.-smoothstep(.04,.10,cut.y))*smoothstep(-.024,-.001,cut.y-.278*cut.x)*(1.-smoothstep(.06,.091,ring));
        float scar=(1.-smoothstep(.083,.145,ring))*(1.-smoothstep(.055,.148,abs(cut.y+.33)));
        outgoingLight*=1.+intimate*scar*(.095+.139*sin(48.*cut.y+wood.r*4.));
        vec3 heart=vec3(.30,.149,.068)*(1.+.124*sin(348.*ring)*scale+.18*(wood.r-.5));
        outgoingLight=mix(outgoingLight,heart,cap*intimate*.77);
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

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${gd})*sign(dot(sceneKey,${gd}))*(1.-smoothstep(9.,18.,away))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*(1.-smoothstep(16.,40.,away))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:m?`{
      float up=sceneFacing(vSceneNormal,sceneKey);
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      vec3 look=vSceneWorld-cameraPosition; float away=length(look), against=max(0.,dot(look/away,sceneKey));
      float through=against*against*against*sceneVisibility*(1.-smoothstep(9.,26.,away));
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22)),uSceneLive); }`:`outgoingLight *= mix(1.,${i?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${i?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);`}
   ${c?`{ vec3 tn=normalize(vSceneNormal);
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
    ${oo.has("house")?nd:"outgoingLight*=1.-.22*roofFar*(1.-smoothstep(.0,.13,fract(v/.95)));"}

    ${rd}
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
  `,I=a?"vec2 q = vGlassUv;":"#include <opaque_fragment>";E.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(c?Yo+" uniform vec3 uHouseCentre;":"")+(l?" varying vec3 vRoofLocal, vSlopeNormal;"+Pi+ra+Hi+NA:"")+`
`+Po+(i&&p?aa:"")+(i&&p&&g?nu:"")+r+y+E.fragmentShader.replace(I,x+I)},e.customProgramCacheKey=()=>v()+"-scene-light-v663-"+(l?"hw-":"")+(A?"stiff-":"")+(f?"skim-":"")+(m?"leafy-":"")+(w?"glints-":"")+[s,i,a,l,h,u,c,!!p,!!(i&&p&&g)].join("-"),e.needsUpdate=!0}function vd(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var{abs:cs,min:no,max:sa,sqrt:xd}=Math,_n={x:2.229,z:1.014,w:1.4,d:.62},wc=_n;function Qo(e,t,n,o){let s=sa(cs(e)-n,0),i=sa(cs(t)-o,0);return xd(s*s+i*i)}function X3(e,t){let{x:[n,o],z:[s,i]}=xt,a=Qo(e-(n+o)*.5,t-(s+i)*.5,(o-n)*.5,(i-s)*.5),l=Qo(e-wc.x,t-wc.z,wc.w*.5+.045,wc.d*.5+.048),h=Qo(e-1.466,t+8.19,.94,.54),u=.048+Qo(e-1.466,t+8.708,1.036,.298),A=no(cs(e+1.921),cs(e-5.838)),f=.074+Qo(A,t-.927,.524,.208);return no(a,l,h,u,f)}function ls(e,t,n,o){if(!o||e<-9||e>-2||n<-11||n>-5)return 0;let s=o[0]*e+o[8]*n+o[12]-1.466,i=o[2]*e+o[10]*n+o[14]+8.38,a=no(1,Qo(s,i,1.04,.485)/.53);return no(0,.026-(t+o[13]))*(1-a*a*(3-2*a))}function yd(e,t,n,o,s,i,a,l){if(t>=.6)return ls(e,t,n,o);let h=s(e,n);if(h>=.25)return 0;let u=h-t,A=no(1,(.25-h)/.1),f=A*A*(3-2*A);if(i){let c=1-.54*f;for(let m=a;m<a+2;m++){let d=i.getX(m),g=i.getZ(m),p=i.getY(m);(d*l.x)**2+(g*l.z)**2>.11**2||i.setXYZ(m,d*c,p+no(0,-.016/l.y-p)*f,g*c)}}return(u-sa(.012,no(.023,u)))*f}function Js(e,t,n,o){let s=1/0;if(n&&e>-16&&e<14&&t>-19&&t<14&&(s=X3(n[0]*e+n[8]*t+n[12],n[2]*e+n[10]*t+n[14])),t>6&&t<22&&e>4&&e<17&&(s=no(s,.96*sa(0,eu(e,t)))),t<-10&&e<0&&e>-17){let i=e+7.86,a=t+19.78;s=no(s,Qo(.849*i+.529*a,.529*i-.849*a,.622,2.778))}if(e>18&&e<35&&t>-10&&t<6){let i=e-26.71,a=t+2.185,l=cs(.788*i+.6157*a),h=cs(.6157*i-.788*a);s=no(s,Qo(l-.882,h-.338,.112,.111),.249+Qo(l,h,.954,.37))}if(e>2&&e<21&&t>-15&&t<0&&(s=no(s,Qo(e-8.956,t+8.255,.109,.105),Qo(e-14.102,t+7.162,.109,.105))),o&&e>34){let i=e-o.x,a=t-o.z;s=no(s,Qo(i,a,.27,.75),Qo(i-o.rug.f,a-o.rug.r,o.rug.halfF+.03,o.rug.halfR+.03),Qo(i-o.creel.f,a-o.creel.r,.34,.34))}return s}function gl(e,t){return .5+.31*Math.sin(2.32*e+2.83*t+.41*Math.sin(1.1*t-.3*e))+.19*Math.sin(4.17*e-5.16*t)}function wd(e,t,n,o,s){let i=e.attributes.position,a=e.attributes._height??e.attributes._height4,l=o?.tex?.image,h=o?.uniforms.uGroundBox.value,u=l?.data,A=l?.width,f=l?.height,c=t.x,m=t.z;return(d,g,p,w,b,v=0)=>{let E=Js(d,p,n,s),B=1/0;if(u&&g<.6){let M=(d-h.x)*A/h.z-1,z=(p-h.y)*f/h.w-1,C=Math.floor(M),Q=Math.floor(z),T=M-C,L=z-Q;if(C>=0&&C<A-1&&Q>=0&&Q<f-1){let H=4*(C+Q*A)+3,D=H+4*A,_=u[H]+(u[H+4]-u[H])*T,P=u[D]+(u[D+4]-u[D])*T,W=8-(_+(P-_)*L)*(16/255);if(W<2.3){if(W<.044)return 0;let F=ac(d,p),N=gl(d,p),G=.075+.403*F-(.6-.36*F)*N,U=W-G;if(U<.133)return 0;E=no(E,U*(.85+.15*no(1,U/.75))),B=.22+.205*N+.54*W}else E=no(E,W)}}if(E<.035)return 0;if(E>5.84||(E-.39)*v>.68)return 32767;let r=0,y=0;for(let M=w;M<w+b;M++){let z=i.getX(M)*c,C=i.getZ(M)*m;r=sa(r,z*z+C*C),y=sa(y,a.getX(M))}let x=xd(r),I=.367*y,S=E-.022,R=x+I,k=S<R?S/R:(S-I)/sa(1e-4,x);return B<1/0&&(y>B&&(k=no(k,B/y)),y*no(1,k)<.115)||k<.081?0:no(32767,Math.floor(k*(32767/8)))}}var{smoothstep:ia}=Rt,Ec=[];for(let[e,t]of[gc,vc,xc].entries()){let n=0;for(let o=1;o<t.length;o++){let[s,i]=t[o-1],a=t[o][0]-s,l=t[o][1]-i,h=Math.hypot(a,l);Ec.push({x:s,z:i,along:n,route:e,len:h,u:a/h,v:l/h}),n+=h}}function Ed(e,t){let n=t===1?1:ia(e,1.14,2.4),o=t===0?ia(e,13,16):t===1?ia(e,14,16):ia(e,10,12);return n*(1-o)}function $3(e,t){let n=2,o,s,i;for(let f of Ec){let c=e-f.x,m=t-f.z;if(Math.abs(c)>2||Math.abs(m)>2)continue;let d=c*f.u+m*f.v,g=m*f.u-c*f.v,p=Math.max(0,Math.min(d,f.len)),w=(d-p)**2+g*g;w>=n||(n=w,o=f,s=p,i=g)}if(!o)return 0;let a=o.route,l=o.along+s,h=Math.abs((i<0?-1:1)*Math.sqrt(n)-Vs(l,a))/Ks(l,a),u=1-ia(h,.22,1.13),A=ia(h,.75,1.16)*(1-ia(h,1.16,1.86));return Ed(l,a)*(-.072*u+A*(.023+.012*Math.sin(l*4.3)))}function Z3(e,t,n,o){e.updateWorldMatrix(!0,!1);let s=e.geometry,i=s.attributes.position,a=s.index.array,l=e.matrixWorld,h=new j(0,1,0).transformDirection(l),u=new j().setFromMatrixScale(l);if(h.y<.999)throw Error("Expected upright island");let A=new Float32Array(i.count*3),f=new Uint8Array(i.count),c=new j,m=new Map;for(let d=0;d<i.count;d++){if(c.fromBufferAttribute(i,d).applyMatrix4(l),c.y<.09&&c.y>-.04){let g=$1(n,c.x,c.y,c.z,o);g!==c.y&&(i.setY(d,i.getY(d)+(g-c.y)/u.y),c.y=g)}if(c.x>-12&&c.x<28&&c.z>-19&&c.z<16&&c.y>.14){let g=$3(c.x,c.z)+ls(c.x,c.y,c.z,t);g!==0&&(i.setY(d,i.getY(d)+g/u.y),c.y+=g,f[d]=1)}n&&c.y<.17&&c.y>-.058&&(c.z>13&&c.z<18&&c.x>8&&c.x<14||c.z<-16&&c.z>-21&&c.x>-11&&c.x<-6)&&(f[d]=1),c.toArray(A,d*3)}i.needsUpdate=!0;for(let d=0;d<a.length;d+=3){if(!(f[a[d]]||f[a[d+1]]||f[a[d+2]]))continue;let g=3*a[d],p=3*a[d+1],w=3*a[d+2],b=A[g],v=A[g+2],E=A[p]-b,B=A[p+2]-v,r=A[w]-b,y=A[w+2]-v,x=E*y-B*r;if(Math.abs(x)<1e-7)continue;let I={i:g,j:p,l:w,x:b,z:v,u:E,v:B,a:r,b:y,det:x};for(let S=Math.floor(b+Math.min(0,E,r));S<=b+Math.max(0,E,r);S++)for(let R=Math.floor(v+Math.min(0,B,y));R<=v+Math.max(0,B,y);R++){let k=128*S+R;m.has(k)||m.set(k,[]),m.get(k).push(I)}}return(d,g)=>{for(let p of m.get(Math.floor(d)*128+Math.floor(g))||[]){let w=d-p.x,b=g-p.z,v=(w*p.b-b*p.a)/p.det,E=(b*p.u-w*p.v)/p.det;if(v>=-1e-5&&E>=-1e-5&&v+E<=1.00001){let B=A[p.i+1],r=A[p.j+1]-B,y=A[p.l+1]-B;return{y:B+v*r+E*y,sx:(r*p.b-y*p.v)/p.det,sz:(y*p.u-r*p.a)/p.det}}}}}function ev([e,t,n],o){let s=Math.atan2(n,e),i=1+.075*Math.cos(3*s+o)+.035*Math.cos(5*s+2.3*o);return[e*i,t>0?t**.34*(1+.1*Math.sin(2.1*e+o)*Math.cos(1.7*n-o)):t,n*i]}function bd(e,t,n,o){let s=Z3(e,t,n,o),i=1366,a=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,l=[],h=[],u=[],A=[],f=[],c=new lt,m=0;function d(x,I,S,R,k,M,z,C=!1){let Q=s(x,I);if(!Q||Math.abs(Q.sx)+Math.abs(Q.sz)>.65)return;c.set(z);let T=Math.cos(k),L=Math.sin(k);for(let q=0,V=1+5*(S>.12?9:6);q<V;q++)a();let H=Math.imul(Math.round(x*991),73856093)^Math.imul(Math.round(I*991),19349663)|1,D=()=>(H=Math.imul(H,1664525)+1013904223>>>0)/4294967296,_=S>.12,P=_?22:S>=.049?13:7,W=_?6:S>=.049?4:2,F=l.length/3,N=++m*.618034%1,G=lc({lobes:[D()*6.28,D()*6.28,D()*6.28],deep:[.05+.09*D(),.03+.05*D(),.04*D()],lean:(D()-.5)*.5,off:[(D()-.5)*.3,(D()-.5)*.3],big:_}),U=6.28*N;fc(C?(q,V)=>ev(G(q,V),U):G,P,W,F,(q,V,O,Y)=>{let te=T*S*q-L*R*O,ee=L*S*q+T*R*O,ae=Q.y+Q.sx*te+Q.sz*ee,oe=Y===0?s(x+te,I+ee):null;l.push(x+te,oe?Math.min(oe.y,ae)-.012-.05*S:ae+M*V,I+ee),h.push(c.r,c.g,c.b),A.push(C?-S:S),f.push(N,C?1-Math.max(0,Math.cos(-.34+(Math.PI/2+.34)*(Y/W)**.62)):V)},u,C?.62:1)}let g=[11310198,12493958,12034437,9865077,14401427,11702640];for(let x of Ec){let I=a()*x.len,S=x.along+I,R=x.route;if(Ed(S,R)<.78||a()<.25)continue;let k=a()<.5?-1:1,M=Vs(S,R)+k*Ks(S,R)*(.62+a()*.51),z=x.x+x.u*I-x.v*M,C=x.z+x.v*I+x.u*M,Q=Math.atan2(x.v,x.u),T=a()<.39?.122+a()*.1:.052+a()*.05;d(z,C,T*1.12,T*(.8+.26*a()),Q+a()*2-1,.009+.055*T,g[Math.floor(a()*5)],!0)}let p=u.length,w=l.length/3,b=0;if(n){let S=function(R,k,M,z,C,Q){let T=Math.cos(M),L=Math.sin(M);for(let H=0;H<C;H++){let D=H?z*(.09+.49*a()**2):z,_=H?(a()-.5)*Q:0,P=H?(a()-.5)*(.34+.65*D):0,W=R+T*_-L*P,F=k+L*_+T*P,N=s(W,F);if(!N||N.y<o-.23*D||N.y>o+.04||I.some(([q,V,O])=>(W-q)**2+(F-V)**2<(.88*(D+O))**2))continue;I.push([W,F,D]);let G=.002+D*(.21+.24*a()),U=x[Math.floor(a()*x.length)];d(W,F,D,D*(.55+.33*a()),M+.9*(a()-.5),G,U)}};i=941;let x=[8552050,9073496,6643286,9535601,11244652,12692878],I=[];S(9.49,15.72,-.89,.108,18,1.37),S(10.1,15.43,-.76,.037,10,.79),S(11.73,14.64,.34,.065,13,1),S(12.45,15.28,.79,.15,17,1.32),S(12.01,15.11,.66,.048,8,.66),S(-9.76,-17.37,-.7,.106,12,.92),S(-8.09,-18.62,-.58,.096,13,1.17),i=409,b=u.length;for(let R of Ec){if(R.route===1)continue;let k=R.route===0?13.6:10.2,M=Ks(R.along,R.route);if(!(R.along<k))for(let z=0;z<2;z++){let C=a()*R.len,Q=z%2?1:-1,T=a()<.34,L=T?.085+.1*a():.026+.045*a(),H=Vs(R.along+C,R.route)+Q*M*(.66+.42*a()),D=R.x+R.u*C-R.v*H,_=R.z+R.v*C+R.u*H,P=s(D,_);if(!(!P||P.y<o+.012||I.some(([W,F,N])=>(D-W)**2+(_-F)**2<(L+N)**2))){I.push([D,_,L]),d(D,_,L,L*(.55+.3*a()),a()*6,.01+.17*L,g[Math.floor(a()*5)]);for(let W=0;W<1+(T?1:0);W++){let F=6.28*a(),N=L*1.3+.22*a(),G=.01+.022*a();d(D+N*Math.cos(F),_+N*Math.sin(F),G,G*(.55+.4*a()),a()*5,.005+.3*G,g[Math.floor(a()*6)])}}}}}let v=new ot;v.setAttribute("position",new De(l,3)),v.setAttribute("color",new De(h,3)),v.setAttribute("girth",new De(A,1)),v.setAttribute("worn",new De(f,2)),v.setIndex(u),v.computeVertexNormals();let E=new Ie(v,new ft({vertexColors:!0,side:ct}));E.name="path_shale",E.userData.shingleTriangles=(u.length-p)/3,E.userData.landingTriangles=b?(u.length-b)/3:0;let B=u.length>p;B&&(E.userData.early=!0,E.onBeforeRender=(x,I,S)=>{let{x:R,y:k,z:M}=S.position,z=(R-11)**2+(M-15)**2+k*k<36**2||(R+9)**2+(M+18)**2+k*k<36**2;v.setDrawRange(0,z?u.length:p)});let r=B?`
    if(gl_VertexID>=${w}){
      vec3 offset=position-cameraPosition;
      transformed.y-=.112*smoothstep(400.,1024.,dot(offset,offset));
    }`:"",y=E.material;return y.customProgramCacheKey=()=>"worn-path-"+w,y.onBeforeCompile=x=>{x.uniforms.uGardenBrush=Ao(),x.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn,vWornAt,vWornN;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      ${r}
      vWorn=vec3(worn,girth);vWornAt=position;vWornN=normal;`),x.fragmentShader=Mn+`varying vec3 vWorn,vWornAt,vWornN;
`+ts+x.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec4 wash=texture2D(uGardenBrush,(vWornAt.xz+vWornAt.y*vec2(.83,.67))*1.8);
      vec3 rock=wornStone(diffuseColor.rgb,vWornAt,normalize(vWornN),cameraPosition,vWorn.z<0.?vec3(vWorn.x,.9,-vWorn.z):vWorn,${Number.isFinite(o)?o.toFixed(4):"-99."});

      float dust=(1.-smoothstep(-.02,.42,vWorn.y+.5*(wash.r-.5)))*smoothstep(.02,.07,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."}));
      if(vWorn.z<0.)dust=0.;
      rock=mix(rock,vec3(.52,.37,.19)*(.7+.5*wash.g),.62*dust);

      if(vWorn.z<0.){
        float in_=vWorn.y+.10*(wash.r-.5), seam=1.-smoothstep(.03,.16,in_), shoulder=smoothstep(.06,.42,in_);
        rock=mix(rock,vec3(.44,.335,.205)*(.72+.56*wash.g),.55)*mix(.86,1.,shoulder);
        rock=mix(rock,vec3(.150,.090,.040),.80*seam);
      }

      diffuseColor.rgb=mix(rock,rock*(vWorn.z<0.?vec3(1.58,1.36,1.08):vec3(1.42,1.30,1.10))+vec3(.030,.024,.014)*step(0.,vWorn.z),smoothstep(.10,.40,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."})));

      { float v=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),up=smoothstep(.10,.40,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."})),k=vWorn.z<0.?1.:clamp(.46/max(v,.02),1.,5.);
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(v)*vec3(1.16,1.,.76),.45)*k,.74*up); }`)},E}function Bd(e,t,n,o,s){let i=[],a=[],l=[],h=[],u=[-1,1],A=2477,f=()=>(A=Math.imul(A,1664525)+1013904223>>>0)/4294967296;function c(m,d){let g=ac(m,d),p=gl(m,d);if(g>.46||f()+.92*g>1.13*p-.28||Js(m,d,n,o)<.63)return;let w=e(m-.18,d)-e(m+.18,d),b=e(m,d-.18)-e(m,d+.18),v=Math.atan2(b,w),E=v+.8*(f()-.5),B=Math.cos(v),r=Math.sin(v),y=.62+.25*p+.36*f(),x=new lt(6260064),I=new lt(13752944).lerp(new lt(10009956),f());for(let S=0;S<4;S++){let R=E+(S-1.5)*.69+.46*(f()-.5),k=Math.cos(R),M=Math.sin(R),z=(f()-.5)*.11,C=.039+.043*(S%2),Q=m-B*C-r*z,T=d-r*C+B*z,L=e(Q,T)-.017,H=y*(.094+.097*f()),D=y*(.154+.184*f()),_=y*(.009+.007*f()),P=(.95+.2*f())*H,W=Math.min(.57,Math.sqrt(2.2*P)),F=I.clone().multiplyScalar(.85+.32*f()),N=x.clone().lerp(F,.26),G=x.clone().lerp(F,.61),U=i.length/3,q=S%2?.6:-.6,V=(O,Y,te,ee,ae)=>{let oe=te+q*O*(1-ae)*.28;i.push(Q+k*O-M*oe,L+Y+q*te,T+M*O+k*oe);let Z=te<0?.89:1.06;a.push(ee.r*Z,ee.g*Z,ee.b),l.push(Q,L,T,ae*W)};for(let O of u)V(0,0,O*_*.12,x,0);for(let O of u)V(.23*D,.41*H,O*_*.89,N,.33);for(let O of u)V(.56*D,.755*H,O*_*.53,G,.66);V(D,P,0,F,1);for(let O=U;O<U+4;O+=2)h.push(O,O+2,O+1,O+1,O+2,O+3);h.push(U+4,U+6,U+5)}}if(s){let{N:m,x0:d,z0:g,cw:p,ch:w,h:b}=s,v=.0225;for(let E=0;E<m-1;E++)for(let B=0;B<m-1;B++){let r=B+m*E,y=b[r],x=b[r+1],I=b[r+m],S=d+(B+.5)*p,R=g+(E+.5)*w;y<v!=x<v&&c(S+p*(v-y)/(x-y),R),y<v!=I<v&&c(S,R+w*(v-y)/(I-y))}}return vl(i,a,l,h,t,"path_grass")}function vl(e,t,n,o,s,i,a=null){let l=new ot;l.setAttribute("position",new De(e,3)),l.setAttribute("color",new De(t,3)),l.setAttribute("baseAndT",new De(n,4)),l.setIndex(o);let h=new Float32Array(e.length);for(let f=1;f<h.length;f+=3)h[f]=1;l.setAttribute("normal",new Ne(h,3));let u=new ft({side:ct,vertexColors:!0});u.customProgramCacheKey=()=>a?"verge-near":"verge",u.onBeforeCompile=f=>{f.fragmentShader&&(f.fragmentShader=f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);`)),Object.assign(f.uniforms,{field:s.uTex,fieldMin:s.uMin,fieldSize:s.uSize,lean:s.uLean}),f.vertexShader=`attribute vec4 baseAndT;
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
${a?`      transformed=mix(transformed,base,smoothstep(${a[0].toFixed(1)},${a[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let A=new Ie(l,u);return A.name=i,A}var{min:Ic,max:tv,abs:fs,sin:bc,cos:Bc,sqrt:Id,PI:Cd}=Math,ov=.62;function Sd(e,t){return fs(e-_n.x)<_n.w/2+.2&&t>0||fs(e-1.466)<1.16&&t<-7?0:t>0&&Ic(fs(e+1.921),fs(e-5.838))<.62?.55:1}function Md(e,t,n,o=!1){let s=[],i=[],a=[],l=[],h=new tt().fromArray(n).invert(),u=4127,A=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,f=new j,c=new j,m=[new lt(6063680),new lt(10011234)],d=[new lt(7310652),new lt(11979872)],g=[new lt(9075524),new lt(15519882)];function p(y,x,I,S,R,k,M,z,[C,Q],T){let L=s.length/3,H=-R,D=S,_=.86+.28*A(),P=(N,G)=>{let U=z*N*N,q=M*G*(N<.01?.45:1),V=C.clone().lerp(Q,N**1.2);s.push(y+S*U+H*q,x+k*N*(1-.13*N*z/k),I+R*U+D*q);let O=_*(G<0?.9:1.05)*(.78+.22*Ic(1,N*2.4));i.push(V.r*O,V.g*O,V.b*O),a.push(y,x,I,N*T)},W=o?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[N,G]of W)P(N,-G),P(N,G);P(1,0);let F=L+W.length*2-2;for(let N=L;N<F;N+=2)l.push(N,N+2,N+1,N+1,N+2,N+3);l.push(F,F+2,F+1)}let{x:[w,b],z:[v,E]}=xt;for(let[y,x,I,S,R,k,M]of[[w,E,1,0,0,1,b-w],[w,v,1,0,0,-1,b-w],[w,v,0,1,-1,0,E-v],[b,v,0,1,1,0,E-v]])for(let z=-.04;z<M+.04;z+=.06+.085*A()){let C=.5+.5*bc(z*2.1+y*3+x)*Bc(z*.83+x*2+1),Q=.015+.1*A()*A(),T=y+I*z+R*Q,L=x+S*z+k*Q,H=Sd(T,L),D=A()>.34+.8*C,_=A()<.13,P=A()<.1,W=A();if(!H)continue;f.set(T,0,L).applyMatrix4(h);let F=e(f.x,f.z)+ls(f.x,e(f.x,f.z),f.z,n)-.03,N=D?.1+.07*A():H*(.17+.28*C*(.45+.55*A())),G=o||D?3:_?4:5;for(let U=0;U<G;U++){let q=((U+.5)/G-.5)*Cd*.92+(A()-.5)*.35,V=R*Bc(q)+I*bc(q),O=k*Bc(q)+S*bc(q);c.set(V,0,O).transformDirection(h);let Y=P&&U===1,te=N*(Y?1.45:.62+.55*A())*(_?.62:1),ee=Y?.0045:_?.03+.014*A():.014+.013*A();p(f.x+(A()-.5)*.05*c.z,F,f.z-(A()-.5)*.05*c.x,c.x,c.z,te,ee*(o?1.35:1),te*(Y?.22:_?.95:.34+.5*A()),Y?g:W+.3*A()>.58?d:m,Ic(.42,Id(tv(.02,te))*.62))}}for(let[y,x,I,S,R,k,M]of[[w,E,1,0,0,1,b-w],[w,v,1,0,0,-1,b-w],[w,v,0,1,-1,0,E-v],[b,v,0,1,1,0,E-v]]){let z=Math.round(M*(o?30:34));for(let C=0;C<z;C++){let Q=-.5+(M+1)*A(),T=.1+ov*A(),L=y+I*Q+R*T,H=x+S*Q+k*T,D=2*Cd*A(),_=A(),P=A(),W=A();if(!Sd(L,H)||k>0&&fs(L-_n.x)<_n.w/2+.4+.5*T||k<0&&fs(L-1.466)<1.3)continue;f.set(L,0,H).applyMatrix4(h);let F=e(f.x,f.z),N=F+ls(f.x,F,f.z,n)-.03,G=(.13+.17*P)*(.7+.55*T);c.set(Bc(D),0,bc(D)),p(f.x,N,f.z,c.x,c.z,G,(.015+.014*P)*(o?1.4:1),G*(.25+.45*W),_>.55?d:m,Ic(.42,Id(G)*.62))}}let B=vl(s,i,a,l,t,"wall_grass"),r=B.geometry.index;return B.userData.lod={near:r,far:new Ne(new r.array.constructor(0),1),on:"near"},B}var Qd=1,Rd=e=>e.toArray?e.toArray():e,nv=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Cc=e=>{let t=Math.hypot(e[0],e[1],e[2]);return[e[0]/t,e[1]/t,e[2]/t]},kd=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],xl=(e,t)=>e[t].kids.reduce((n,o)=>e[o].r>e[n].r?o:n,e[t].kids[0]);function rv(e,t,n){return xl(e,t)===n?Math.min(e[t].r,e[n].r*1.25):e[n].r*1.08}function Td(e,t,n,o){let s=(l,h)=>Cc(nv(Rd(e[h].p),Rd(e[l].p))),i=s(t,n);if(o===0&&e[t].parent>=0&&xl(e,t)===n){let l=s(e[t].parent,t);i=Cc([i[0]+l[0],i[1]+l[1],i[2]+l[2]])}if(o===1&&e[n].kids.length){let l=s(n,xl(e,n));i=Cc([i[0]+l[0],i[1]+l[1],i[2]+l[2]])}let a=Cc(kd(i,Math.abs(i[1])<.95?[0,1,0]:[1,0,0]));return{t:i,u:a,w:kd(i,a)}}var Dd=e=>{let t=Math.sin(e*12.9898+4.1)*43758.5453;return .05+.95*(t-Math.floor(t))},Sc=`
uniform vec2 uTrunkSway, uWindDir; uniform float uTreeBase, uTreeHeight, uGTime, uWindAdv, uRock;
vec3 trunkShift(float y) {
  float height = max(uTreeHeight - .35, .5), h = clamp((y - uTreeBase - .35) / height, 0., 1.), angle = 2. * length(uTrunkSway) / height;
  if (angle <= .0001) return vec3(0.);
  float arc = angle * h, side = height * 2. * sin(arc * .5) * sin(arc * .5) / angle; vec2 d = normalize(uTrunkSway);
  return vec3(d.x * side, height * (sin(arc) / angle - h), d.y * side);
}
float gHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float gNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(gHash(i), gHash(i + vec2(1., 0.)), f.x), mix(gHash(i + vec2(0., 1.)), gHash(i + vec2(1., 1.)), f.x), f.y); }
float gustAt(vec2 xz) { float p = dot(xz, uWindDir) - uWindAdv, q = -xz.x * uWindDir.y + xz.y * uWindDir.x;
  return .45 + gNoise(vec2(p * .040, q * .10)) + .35 * (gNoise(vec2(p * .17 + 7.3, q * .24 - 3.1)) - .5); }
vec3 rockAbout(vec3 rel, vec3 pivot, float ph) {
  float a = .045 * uRock * gustAt(pivot.xz) * (.55 + .45 * sin(uGTime * (1.5 + 1.2 * ph) + ph * 40.));
  a *= inversesqrt(1. + a * a / (.22 * .22));
  vec3 ax = vec3(-uWindDir.y, 0., uWindDir.x);
  rel = rel * cos(a) + cross(ax, rel) * sin(a) + ax * dot(ax, rel) * (1. - cos(a));
  float tw = .6 * a * sin(uGTime * (2.3 + 1.7 * ph) + ph * 17.), c = cos(tw), s = sin(tw);
  rel.xz = vec2(c * rel.x - s * rel.z, s * rel.x + c * rel.z);
  return rel;
}`;function zd({grown:e,atlas:t,barkMap:n,leafCutout:o,domes:s,sun:i,shadow:a,shadowFrag:l,tree:h,time:u,paint:A,trunk:f,wind:c,sceneSun:m,sceneLive:d}){let{nodes:g,L:p}=e,w=new j(0,1,0),b=i.value.clone().normalize().lerp(new j(.92,.6,-.1).normalize(),.45).normalize(),v=(se,pe)=>{let re=se.clone().normalize(),ie=new j().crossVectors(Math.abs(re.y)<.95?w:new j(1,0,0),re).normalize(),Ce=new j().crossVectors(re,ie),Se=new Map,Be=Le=>Math.floor(Le.dot(ie)/pe)*4096+Math.floor(Le.dot(Ce)/pe);for(let Le of p){let ne=Be(Le.c),xe=Le.c.dot(re),Ae=Se.get(ne);(Ae===void 0||xe>Ae)&&Se.set(ne,xe)}return Le=>{let ne=0,xe=0,Ae=Math.floor(Le.dot(ie)/pe),Qe=Math.floor(Le.dot(Ce)/pe);for(let K=-1;K<=1;K++)for(let fe=-1;fe<=1;fe++){let be=Se.get((Ae+K)*4096+Qe+fe);if(be!==void 0){let Te=K||fe?.5:1;ne+=be*Te,xe+=Te}}return xe?Math.max(0,ne/xe-Le.dot(re)):0}},E=v(b,.35),B=v(new j(.1,1,.05),.45),r=s.map(se=>({c:new j(...se.c),r:new j(...se.r)})),y=se=>{let pe=-1e9,re=w.clone();for(let ie of r){let Ce=se.clone().sub(ie.c).divide(ie.r),Se=1-Ce.length();Se>pe&&(pe=Se,re=Ce.divide(ie.r).normalize())}return re},x=se=>Object.assign(se.uniforms,{uSunG:{value:b},uTrunkSway:h.uTrunk,uTreeBase:h.uBase,uTreeHeight:h.uHeight,uGTime:u,uWindDir:{value:c.dir},uWindAdv:{get value(){return c.adv}},uRock:h.uFlutter,uPaintV:{value:A.tex},uPaintBox:{value:A.box},uShMatrix:a.matrix,uShMap:a.map,uShSize:a.size,uShOn:a.on,uShLite:a.lite}),I=[],S=[],R=[],k=[],M=[],z=[],C=[],Q=[],T=[];p.forEach((se,pe)=>{let re=new j().crossVectors(se.n,se.t).normalize(),ie=se.s*.4,Ce=se.s*.55,Se=Math.exp(-.5*E(se.c)),Be=Math.exp(-.42*B(se.c)),Le=y(se.c),ne=g[se.k].p,xe=Dd(se.k),Ae=se.cell%4/4,Qe=(se.cell/4|0)/4,K=.01,fe=pe*4;for(let[be,Te,Re,nt]of[[-1,-.15,0,0],[1,-.15,1,0],[1,1.85,1,1],[-1,1.85,0,1]])I.push(se.c.x+re.x*be*ie+se.t.x*Te*Ce,se.c.y+re.y*be*ie+se.t.y*Te*Ce,se.c.z+re.z*be*ie+se.t.z*Te*Ce),S.push(Ae+K+Re*(.25-2*K),Qe+K+(1-nt)*(.25-2*K)),R.push(Se,Be),k.push(se.c.x,se.c.y,se.c.z),M.push(se.seed),z.push(se.n.x,se.n.y,se.n.z),C.push(Le.x,Le.y,Le.z),Q.push(ne.x,ne.y,ne.z,xe);T.push(fe,fe+1,fe+2,fe,fe+2,fe+3)});let L=new ot;L.setAttribute("position",new De(I,3)),L.setAttribute("uv",new De(S,2)),L.setAttribute("aLight",new De(R,2)),L.setAttribute("aLeaf",new De(k,3)),L.setAttribute("aSeed",new De(M,1)),L.setAttribute("aLeafN",new De(z,3)),L.setAttribute("aHull",new De(C,3)),L.setAttribute("aClus",new De(Q,4)),L.setIndex(T),L.computeBoundingSphere();let H=new ft({map:t,alphaTest:.5,side:ct});H.onBeforeCompile=se=>{x(se),se.vertexShader=`attribute vec2 aLight; attribute vec3 aLeaf; attribute float aSeed; attribute vec3 aLeafN; attribute vec3 aHull; attribute vec4 aClus;
      uniform vec3 uSunG; uniform mat4 uShMatrix; uniform sampler2D uPaintV; uniform vec4 uPaintBox;
      varying vec4 vShCoord; varying float vLit, vSky, vGlow, vUnder, vSeed, vPaint, vPW, vClus, vFar;
${Sc}
`+se.vertexShader.replace("#include <project_vertex>",`
      { float h = clamp((aLeaf.y - uTreeBase) / max(uTreeHeight, 1.0), 0.0, 1.0);
        vec3 rel = transformed - aLeaf; float f = .10 * sin(uGTime * 3.1 + aSeed * 37.) * h;
        vec3 q = aLeaf + rel + vec3(0., f * rel.x, f * rel.z * .5);
        q = aClus.xyz + rockAbout(q - aClus.xyz, aClus.xyz, aClus.w);
        transformed = q + trunkShift(aLeaf.y);
        vec3 V = normalize(cameraPosition - aLeaf);
        float face = mix(abs(dot(normalize(aLeafN), uSunG)), clamp(dot(aHull, uSunG) * .5 + .5, 0., 1.), .75);
        vLit = aLight.x * (.30 + .70 * face);
        vSky = aLight.y * (.55 + .45 * max(aHull.y, 0.));
        vGlow = aLight.x * pow(max(dot(-V, uSunG), 0.), 3.);
        vUnder = smoothstep(.15, .85, -V.y) * (1. - smoothstep(25., 60., distance(cameraPosition, aLeaf)));
        vSeed = aSeed;
        vClus = fract(sin(aClus.w * 91.37 + aClus.x * 3.1) * 437.58);
        vFar = smoothstep(18., 60., distance(cameraPosition, aLeaf));
        vPaint = texture2D(uPaintV, clamp((aLeaf.xy - uPaintBox.xy) * uPaintBox.zw, 0., 1.)).r;
        vPW = smoothstep(.35, .9, abs(normalize(cameraPosition.xz - aLeaf.xz).y)) * smoothstep(40., 90., distance(cameraPosition, aLeaf));
        vShCoord = uShMatrix * vec4(transformed, 1.); }
      #include <project_vertex>`),se.fragmentShader=`varying float vLit, vSky, vGlow, vUnder, vSeed, vPaint, vPW, vClus, vFar;
`+l+se.fragmentShader.replace("#include <map_fragment>",o).replace("#include <opaque_fragment>",`
      float brush = clamp(dot(diffuseColor.rgb, vec3(.2126,.7152,.0722)) / .21, .70, 1.18);
      float L = .85 * vLit * mix(1., meadowShadow(), .15) + .36 * vSky + .10 * (vSeed - .5);
      L = mix(L, 1.28 * (vPaint - .12), .80 * vPW);



      L += vFar * (.36 * (vClus - .5) + .14 * (vSeed - .5));
      float lit = smoothstep(.18, .56, L);
      vec3 shadeCol = vec3(.030, .050, .038), midCol = vec3(.105, .132, .037), litCol = vec3(.47, .49, .080);
      vec3 col = lit < .5 ? mix(shadeCol, midCol, lit * 2.) : mix(midCol, litCol, (lit - .5) * 2.);
      col = mix(col, vec3(.075, .100, .118), .35 * vSky * (1. - lit));
      col *= brush * (.92 + .16 * vSeed);
      col += vec3(.36, .40, .06) * .55 * vGlow * brush;
      col = mix(col, vec3(.20, .27, .07) * brush, .75 * vUnder * (.60 + .40 * vSky) * (1. - lit));
      outgoingLight = col;
      #include <opaque_fragment>`)},H.customProgramCacheKey=()=>"grown-leaves-2";let D=new Ie(L,H);D.name="GrownLeaves",D.castShadow=!0,D.renderOrder=1;let _=(se,pe)=>{let re=new Ur({depthPacking:Wr});return re.onBeforeCompile=ie=>{x(ie),ie.vertexShader=se(ie.vertexShader)},re.customProgramCacheKey=()=>pe,re};D.customDepthMaterial=_(se=>`attribute vec3 aLeaf; attribute float aSeed; attribute vec4 aClus;
${Sc}
`+se.replace("#include <project_vertex>",`
      { float h = clamp((aLeaf.y - uTreeBase) / max(uTreeHeight, 1.0), 0.0, 1.0);
        vec3 rel = transformed - aLeaf; float f = .10 * sin(uGTime * 3.1 + aSeed * 37.) * h;
        vec3 q = aLeaf + rel + vec3(0., f * rel.x, f * rel.z * .5);
        q = aClus.xyz + rockAbout(q - aClus.xyz, aClus.xyz, aClus.w);
        transformed = q + trunkShift(aLeaf.y); }
      #include <project_vertex>`),"grown-leaves-depth-v2");let P=[],W=[],F=[],N=[],G=[],U=[],q=[],V=[],O=new Float32Array(g.length);for(let se=1;se<g.length;se++)O[se]=O[g[se].parent]+g[se].p.distanceTo(g[g[se].parent].p);let Y=f.uv.v0+f.uv.dv*(g[0].p.y-f.cutY),te=f.uv.dv,ee=f.uv.u0+.5,ae=new Int32Array(g.length).fill(-1);for(let se=e.hangFrom;se<g.length;se++){let pe=se;for(;pe>=e.hangFrom;)pe=g[pe].parent;ae[se]=pe}let oe=(se,pe)=>[Math.exp(-.5*E(se)),Math.exp(-.42*B(se)),pe],Z=(se,pe,re,ie,Ce,Se,Be)=>{let[Le,ne]=oe(se,re);for(let xe=0;xe<=ie;xe++){let Ae=xe/ie*Math.PI*2,Qe=[0,1,2].map(K=>pe.u[K]*Math.cos(Ae)+pe.w[K]*Math.sin(Ae));Be.push(P.length/3),P.push(se.x+Qe[0]*re,se.y+Qe[1]*re,se.z+Qe[2]*re),W.push(...Qe),F.push(ee+Qd*xe/ie,Ce),N.push(ee+Qd*xe/ie,Ce),G.push(0),U.push(Le,ne,re),q.push(...Se)}};for(let se=1;se<g.length;se++){let pe=g[se],re=pe.parent,ie=g[re];if(pe.p.distanceTo(ie.p)<1e-4)continue;let Ce=rv(g,re,se),Se=Math.max(Ce,pe.r),Be=Se>.15?16:Se>.08?12:Se>.03?6:4,Le=[],ne=[],xe=ae[se]>=0?[g[ae[se]].p.x,g[ae[se]].p.y,g[ae[se]].p.z,Dd(ae[se])]:[0,0,0,0];Z(ie.p,Td(g,re,se,0),Ce,Be,Y+te*O[re],xe,Le),Z(pe.p,Td(g,re,se,1),pe.kids.length?pe.r:pe.r*.12,Be,Y+te*O[se],xe,ne);for(let Ae=0;Ae<Be;Ae++)V.push(Le[Ae],ne[Ae],Le[Ae+1],Le[Ae+1],ne[Ae],ne[Ae+1])}let $=e.junction,me=P.length/3;if($){let se=new j;for(let pe=0;pe<$.count;pe++){se.fromArray($.P,pe*3);let[re,ie]=oe(se,.25);P.push($.P[pe*3],$.P[pe*3+1],$.P[pe*3+2]),W.push($.N[pe*3],$.N[pe*3+1],$.N[pe*3+2]),F.push($.UV[pe*2],$.UV[pe*2+1]),N.push($.UV2[pe*2],$.UV2[pe*2+1]),G.push($.W[pe]),U.push(re,ie,.25),q.push(0,0,0,0)}for(let pe of $.I)V.push(me+pe)}let he=new ot;he.setAttribute("position",new De(P,3)),he.setAttribute("normal",new De(W,3)),he.setAttribute("uv",new De(F,2)),he.setAttribute("aUv2",new De(N,2)),he.setAttribute("aBlend",new De(G,1)),he.setAttribute("aLight",new De(U,3)),he.setAttribute("aRock",new De(q,4)),he.setIndex(V),he.computeBoundingSphere();let ue=new ft({map:n||Object.assign(new Ko(new Uint8Array([140,110,80,255]),1,1),{needsUpdate:!0})});ue.onBeforeCompile=se=>{x(se),Object.assign(se.uniforms,{uSceneSun:m,uSceneLive:d,uForkY:{value:g[0].p.y}}),se.vertexShader=`attribute vec3 aLight; attribute vec2 aUv2; attribute float aBlend; attribute vec4 aRock; uniform mat4 uShMatrix;
      varying vec4 vShCoord; varying float vSunB, vSkyB, vBlend, vGirth; varying vec3 vNB, vWB; varying vec2 vUv2;
${Sc}
`+se.vertexShader.replace("#include <project_vertex>",`
      { vec3 P0 = transformed;
        if (aRock.w > 0.) transformed = aRock.xyz + rockAbout(transformed - aRock.xyz, aRock.xyz, aRock.w);
        transformed += trunkShift(P0.y);
        vNB = normalize(normal); vWB = P0; vSunB = aLight.x; vSkyB = aLight.y; vGirth = aLight.z; vUv2 = aUv2; vBlend = aBlend; vShCoord = uShMatrix * vec4(transformed, 1.); }
      #include <project_vertex>`),se.fragmentShader=`uniform vec3 uSunG, uSceneSun; uniform float uSceneLive, uForkY; varying float vSunB, vSkyB, vBlend, vGirth; varying vec3 vNB, vWB; varying vec2 vUv2;
`+l+se.fragmentShader.replace("#include <map_fragment>","vec3 barkTex = mix(texture2D(map, vMapUv).rgb, texture2D(map, vUv2).rgb, vBlend);").replace("#include <opaque_fragment>",`
      float shadow = meadowShadow();
      vec3 key = normalize(mix(vec3(.840, .242, .485), uSceneSun, uSceneLive));
      float fs = sceneFacing(vNB, key) * mix(1., shadow, uSceneLive);
      vec3 trunkLook = barkTex * vec3(.94, .94, .91) * mix(1., (.40 + .72 * fs) * sceneShadowContrast(fs), uSceneLive);
      float f = smoothstep(-.1, .7, dot(normalize(vNB), uSunG)) * vSunB * mix(1., shadow, .6);
      vec3 crownLook = (mix(vec3(.050, .044, .040), vec3(.30, .24, .17), f) + vec3(.02, .03, .045) * vSkyB)
                     * clamp(.95 + .30 * (dot(barkTex, vec3(.2126, .7152, .0722)) / .20 - 1.), .70, 1.25);
      outgoingLight = mix(trunkLook, crownLook, max(smoothstep(uForkY + .3, uForkY + 1.8, vWB.y), 1. - smoothstep(.04, .09, vGirth)));
      #include <opaque_fragment>`)},ue.customProgramCacheKey=()=>"grown-bark-2";let ve=new Ie(he,ue);ve.name="GrownBark",ve.castShadow=!0,ve.customDepthMaterial=_(se=>`attribute vec4 aRock;
${Sc}
`+se.replace("#include <project_vertex>",`
      { vec3 P0 = transformed;
        if (aRock.w > 0.) transformed = aRock.xyz + rockAbout(transformed - aRock.xyz, aRock.xyz, aRock.w);
        transformed += trunkShift(P0.y); }
      #include <project_vertex>`),"grown-bark-depth-v2");let le=new jt(.27,.42,1,10,1,!0),[Me,ze]=[new j(...f.base),g[0].p],ke=new Ie(le,new ft({colorWrite:!1,depthWrite:!1}));ke.position.copy(Me).lerp(ze,.5),ke.scale.set(1,Me.distanceTo(ze),1),ke.quaternion.setFromUnitVectors(w,ze.clone().sub(Me).normalize()),ke.castShadow=!0,ke.name="GrownTrunkShadow";for(let se of[ve,D,ke])se.userData.shadowDynamic=!0;return console.info(`tree: grown, ${g.length} nodes (${g.length-e.hangFrom} hanging), ${p.length} leaves, ${V.length/3} bark triangles (${$?$.I.length/3:0} the fork's)`),[ve,D,ke]}var av=843534932,sv=80,iv=20,cv=18,lv=18;function _d(e){let t=new DataView(e);if(t.getUint32(0,!0)!==av)throw new Error("tree-grown.bin: not a grown tree (TRG2)");let n=t.getUint32(4,!0),o=t.getUint32(8,!0),s=[0,1,2].map(m=>t.getFloat32(12+m*4,!0)),i=m=>t.getFloat32(40+m*4,!0),a=t.getUint32(32,!0),l=t.getUint32(36,!0),h={cutY:t.getFloat32(24,!0),hangFrom:t.getUint32(28,!0),run:{u0:i(0),v0:i(1),dv:i(2)},treeBox:[[i(3),i(4),i(5)],[i(6),i(7),i(8)]],nodes:[],L:[],junction:null},{nodes:u,L:A}=h,f=sv;for(let m=0;m<n;m++,f+=iv){let d={p:new j(t.getFloat32(f,!0),t.getFloat32(f+4,!0),t.getFloat32(f+8,!0)),r:t.getFloat32(f+12,!0),parent:t.getInt32(f+16,!0),kids:[]};u.push(d),d.parent>=0&&u[d.parent].kids.push(m)}let c=m=>t.getInt8(f+m)/127;for(let m=0;m<o;m++,f+=cv)A.push({c:new j(s[0]+t.getInt16(f,!0)/1e3,s[1]+t.getInt16(f+2,!0)/1e3,s[2]+t.getInt16(f+4,!0)/1e3),n:new j(c(6),c(7),c(8)).normalize(),t:new j(c(9),c(10),c(11)).normalize(),s:.1+t.getUint8(f+12)/255*.4,cell:t.getUint8(f+13),seed:t.getUint8(f+14)/255,k:t.getUint16(f+16,!0)});if(a){let m=h.junction={count:a,P:new Float32Array(a*3),N:new Float32Array(a*3),UV:new Float32Array(a*2),UV2:new Float32Array(a*2),W:new Float32Array(a),I:new Uint16Array(l)};for(let d=0;d<a;d++,f+=lv){for(let g=0;g<3;g++)m.P[d*3+g]=s[g]+t.getInt16(f+g*2,!0)/1e3,m.N[d*3+g]=t.getInt8(f+6+g)/127;m.W[d]=t.getUint8(f+9)/255;for(let g=0;g<2;g++)m.UV[d*2+g]=t.getInt16(f+10+g*2,!0)/2048,m.UV2[d*2+g]=t.getInt16(f+14+g*2,!0)/2048}for(let d=0;d<l;d++,f+=2)m.I[d]=t.getUint16(f,!0)}return h.origin=s,h}var ca={x0:21.507,x1:37.507000000000005,y0:3.114,y1:21.114,trunk_base_world:[29.507,1.114,-3.097],painted_crown_extent_m:{dx:[-3.4000000000000004,6.9],dy:[4.3,15.2]},reference_trunk_base_px:[3013,1060],px_per_m:30.624,note:"V223: keep-probability of a leaf by its drawn (x, y) in the world; the painting crown relative to its own trunk base, placed on ours (scripts/crown_mask.py)"};var Ld=`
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
`;var Av=oo.has("house"),Fd={front:4.24,rear:4.28};function Hd(e,t,n,o,s,i,a){let l=u=>new t.Color(...u.map(A=>A/255)).convertSRGBToLinear(),h={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:l(n.lit_srgb)},uFrontLit:{value:l(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:l(n.shade_srgb)},uRearShade:{value:l(n.rear_shade_srgb)},uPlasterMedian:{value:l(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:l([127,128,110])},uPlasterSun:o,uPlasterLive:a,uLimeTile:Qn.lime,uShMatrix:s.matrix,uShMap:s.map,uShSize:s.size,uShOn:s.on,uShLite:s.lite,uHwOpen:An.rect,uHwOpenSpan:An.span,uHwOpenNo:An.no,uHwOpenKind:An.kind};e.onBeforeCompile=u=>{Object.assign(u.uniforms,h),u.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+Pi+Hi+ra+td+ns+Ld+i.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+u.fragmentShader.replace("#include <opaque_fragment>",`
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
      vec3 key=normalize(mix(vec3(.840,.242,.485),uPlasterSun,uPlasterLive));
      float facing=smoothstep(-.04,.72,dot(n,key));


      float behind=step(.5*(uWearBounds.y+uWearBounds.w),vPlasterLocal.y);
      facing=mix(facing,mix(smoothstep(-.04,.72,dot(square,key)),smoothstep(-.04,.72,dot(corner45,key)),meld),behind);





      vec2 toEdge=.5*(uWearBounds.zw-uWearBounds.xy)-abs(vPlasterLocal.xy-.5*(uWearBounds.xy+uWearBounds.zw));
      float turn=(1.-smoothstep(.10,.50,toEdge.x))*(1.-smoothstep(.10,.50,toEdge.y));


      float skim=1.-smoothstep(.20,.45,abs(dot(square,key))), texel=1./(length(vec3(uShMatrix[0].x,uShMatrix[1].x,uShMatrix[2].x))*float(textureSize(uShMap,0).x));
      plasterSh=vShCoord+uShMatrix*vec4(n*max(.025,4.*texel*skim)+corner45*.12*turn,0.);
      shFaces=facing; float visibility=mix(1.,meadowShadow(vec3(0.,0.,min(1.,4.*turn))),uPlasterLive);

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
      vec3 seen=mix(mix(vec3(1.),vec3(1.15,1.09,.76),meadow*(1.-.5*behind*(1.-wall))),vec3(.84,.96,1.23),above*(1.-.35*behind*(1.-wall)));
      fill*=mix(vec3(1.),seen/dot(seen,vec3(.2126,.7152,.0722))*(1.+.10*meadow),.85*yard);


      float wash_=wall*(1.-meld)*(1.-smoothstep(20.,42.,1./gl_FragCoord.w)), up_=clamp(vPlasterLocal.z/5.6,0.,1.);
      vec3 clear_=mix(mix(vec3(1.12,1.08,.74),vec3(1.04,.965,1.09),smoothstep(.02,.42,up_)),vec3(.86,.98,1.26),smoothstep(.45,1.,up_)), eye_=vec3(.2126,.7152,.0722);
      fill=mix(fill,dot(fill,eye_)*mix(1.42,1.08,step(.5*(uWearBounds.x+uWearBounds.z),q.x))*clear_/dot(clear_,eye_),.85*wash_);
      if(distant>0.){
        vec2 plaster=vec2(mix(q.x,q.y,vWallAxis),vPlasterLocal.z);
        float bloom=hwNoise(plaster*vec2(.62,1.1)+.35*plaster.y);
        float scuff=hwNoise(plaster*vec2(1.8,4.36)-plaster.y*1.43+.42*bloom);
        float edgeWear=(.31+.66*foot)*(scuff-.5);
        float brush=.195*(bloom-.5)+.087*(scuff-.5)+.14*edgeWear;
        pigment*=1.+distant*brush*(1.-meld)*mix(.43,1.,vWallAxis);
      }
      outgoingLight=mix(fill,lit,light)*pigment*sceneShadowContrast(light)*eaveOcclusion;

      ${od}
      vec3 lamp_=porchLight(vec3(q.x,vPlasterLocal.z,-vPlasterLocal.y),vec3(0.,0.,-1.),1./gl_FragCoord.w)*(behind*(1.-wall)*(1.-.8*light))*vec3(.60,.54,.46)*mix(vec3(1.),pigment,.5); outgoingLight+=lamp_;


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

      outgoingLight*=mix(vec3(1.),vec3(.88,.825,.75),around*(1.-wall)*yard);


      { float near_=yard*(1.-smoothstep(20.,42.,1./gl_FragCoord.w))*max(.42*around,wall*(1.-meld))*(1.-light)*(1.-smoothstep(.0,.05,dot(lamp_,eye_)));
        vec3 air_=mix(mix(vec3(1.20,1.10,.70),vec3(1.02,.96,1.13),smoothstep(.0,.36,up_)),vec3(.86,.97,1.34),smoothstep(.24,1.,up_));
        outgoingLight=mix(outgoingLight,dot(outgoingLight,eye_)*air_/dot(air_,eye_),.80*near_); }


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z));
      ${Av?`{


        float far=smoothstep(30.,55.,max(1./gl_FragCoord.w,60.));


        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${Fd.rear},${Fd.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var uv={z:.958,top:4.55},dv={z:.99,top:4.538};function Nd({v:e,tri:t,rod:n,grain:o,mark:s}){let i=Kn[0],a=(i.x[0]+i.x[1])/2,l=9794382,h=7096885,u=5850422,A=12161886,f=(p,w,b,v,E)=>{t(p,w,b,E),t(p,b,v,E)};function c(p,w,b,v,E,B,r,y,x,I,S=!1){let R=z=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([C,Q])=>{let T=C*E/2,L=Q*B/2,H=p(w+T,b+L,v+z);return H.uv=S?[L+b,T+w+z,.8]:[T+w,L+b+z,.8],H}),k=R(0),M=R(r);o(z=>z.uv),f(...M,y),f(...k.slice().reverse(),x);for(let z=0;z<4;z++){let C=(z+1)%4;f(k[z],k[C],M[C],M[z],z===2?I:x)}o(null)}function m(p,w){let b=-6.91+.558*w,v=4.218,E=.683*w,B=(k,M=0)=>{let z=.043-M;return[p(b-z,v+M,k),p(b+z,v+M,k),p(b+z,v+.144,k),p(b-z,v+.144,k)]},r=B(.01),y=B(.244),x=B(.25,.005);for(let k of[0,1,3]){let M=(k+1)%4;o(z=>[z.z+E,(k?z.y:z.x)+.59*E,.8]),f(r[k],r[M],y[M],y[k],h),f(y[k],y[M],x[M],x[k],l)}let I=.33*Math.sin(w*2.64);o(k=>{let M=k.x-a-b,z=M/.038+I;return[E+1.6*M,.37*E+.87*(k.y-v)-.016*z*z,.9]});let S=x[0],R=x[3];for(let k=1;k<=4;k++){let M=x[0].clone().lerp(x[1],k/4),z=x[3].clone().lerp(x[2],k/4);f(S,M,z,R,l),S=M,R=z}o(null)}function d(){let p=(r,y,x)=>e(a+r,y,i.hinge[1]+x),b={x:a+-1.11,z:i.hinge[1]+.235,plate:s()};c(p,-1.11,1.58,.031,.094,.224,.052,u,4470061,A),b.arm=s(),n(p(-1.11,1.65,.054),p(-1.11,1.7,.235),.015,u),n(p(-1.11,1.7,.235),p(-1.11,1.636,.235),.012,A);let v=(r,y,x)=>p(-1.11+x*Math.cos(r*Math.PI/3),y,.235+x*Math.sin(r*Math.PI/3)),E=[[1.274,.005],[1.315,.083],[1.335,.094],[1.55,.115],[1.568,.141],[1.636,.034],[1.656,.023]];function B(r,y){for(let x=r;x<y;x++){let[I,S]=E[x],[R,k]=E[x+1];for(let M=0;M<6;M++)f(v(M,I,S),v(M,R,k),v(M+1,R,k),v(M+1,I,S),[u,A,M%2?16764800:16770722,u,7823428,A][x])}}b.hood=s(),B(3,6),b.glass=s(),B(2,3),b.cage=s();for(let r=0;r<6;r++)n(v(r,1.33,.095),v(r,1.556,.122),.007,u);b.foot=s(),B(0,2),b.end=s();for(let r=0;r<23;r++)m(p,r);return g(e,uv),b}function g(p,{z:w,top:b}){let v=-5.355,E=0;for(;v<8.285;){let B=Math.min(.36+.13*(.5+.5*Math.sin(E*2.39)),8.285-v),r=b+.006*Math.sin(E*1.73),y=.004*Math.sin(E*3.1+.6);c(p,v+B/2,(r+b-.08)/2,w-.03+y,B+.001,r-b+.08,.03,[10324588,10982517,9732452][E%3],8219731,11574396),v+=B,E++}c(p,1.465,b-.041,w-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:d,rear:()=>g((p,w,b)=>e(2.93-p,w,-7.025-b),dv)}}function Pd(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),s=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>s&&o>4.3&&e.setY(t,s)}}var rr={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},As={v:.508,height:.056,run:.42};function Gd(e){let{position:t,uv:n}=e.attributes,o=e.index,s=new Set,i=new Set;for(let l=0;l<o.count;l+=3){let h=[o.getX(l),o.getX(l+1),o.getX(l+2)],u=h.every(A=>(t.getX(A)<-4.95||t.getX(A)>7.87)&&t.getY(A)>4.3&&n.getY(A)>.74&&n.getY(A)<.775);h.forEach(A=>(u?s:i).add(A))}let a=0;for(let l of s)if(!i.has(l)){let h=t.getX(l),u=t.getY(l),A=t.getZ(l),f=u+.8167*Math.abs(A+3.5125)-8.057,c=Math.min(1,Math.max(0,h<0?-4.98-h:h-7.91)/.4);n.setXY(l,A*As.run,As.v+As.height*Math.min(1,Math.max(0,c>.9?.5+f*3.2:c*.5))),a++}return{count:a,shared:s.size-a}}function Wd(e){let{position:t,uv:n}=e.attributes,o=e.index,s=c=>{let m=t.getX(c),d=t.getY(c),g=t.getZ(c);return(m<rr.x[0]||m>rr.x[1])&&d>rr.y[0]&&d<rr.y[1]&&g>rr.z[0]&&g<rr.z[1]},i=c=>t.getX(c)>7.89&&t.getY(c)>.004&&t.getY(c)<.09&&t.getZ(c)>-5.85&&t.getZ(c)<-4.57,a=c=>t.getX(c)>7.88&&t.getX(c)<7.915&&t.getZ(c)>.705&&t.getZ(c)<.74&&t.getY(c)>3.9&&t.getY(c)<4.74,l=new Set,h=new Set,u=0,A=0;for(let c=0;c<o.count;c+=3){let m=[o.getX(c),o.getX(c+1),o.getX(c+2)];if(m.every(i)){for(let g=1;g<3;g++)o.setX(c+g,m[0]);u++}if(m.every(a)){for(let g=1;g<3;g++)o.setX(c+g,m[0]);A++}let d=m.every(s)?l:h;m.forEach(g=>d.add(g))}let f=0;for(let c of l)if(!h.has(c)){let m=t.getX(c),d=t.getY(c),g=t.getZ(c);n.setXY(c,(m+g)*As.run,As.v+As.height*(d-rr.y[0])/(rr.y[1]-rr.y[0])),f++}return{count:f,shared:l.size-f,planks:u,ribbons:A}}function Ud(e,t,n,o,s,i=[]){let a=(r,y,x)=>new e.Vector3(r,y,x),l=[],h=[],u=[],A=[],f=null,c,m=null;function d(r,y,x,I){let S=new e.Color(I),R=l.length/3;m?.all&&m.push(R,R+1,R+2);for(let k of[r,y,x]){k.formNormal&&A.push([l.length/3,k.formNormal]),l.push(k.x,k.y,k.z);let M=k.formTint||S;h.push(M.r,M.g,M.b),f?u.push(...f(k)):u.push(0,0,0)}}function g(r,y,x,I){let S=y.clone().sub(r).normalize(),R=S.clone().cross(Math.abs(S.z)<.9?a(0,0,1):a(0,1,0)).normalize(),k=S.clone().cross(R),M=z=>R.clone().multiplyScalar(x*Math.cos(z*Math.PI/3)).addScaledVector(k,x*Math.sin(z*Math.PI/3));for(let z=0;z<6;z++){let C=M(z),Q=M(z+1),T=r.clone().add(C),L=y.clone().add(C),H=r.clone().add(Q),D=y.clone().add(Q);d(T,H,L,I),d(H,D,L,I),d(y,L,D,I)}}function p(r,y){let x=new e.BufferGeometry;x.setAttribute("position",new e.Float32BufferAttribute(l,3)),x.setAttribute("color",new e.Float32BufferAttribute(h,3)),x.computeVertexNormals(),x.computeBoundingBox(),x.computeBoundingSphere();for(let[R,k]of A)x.attributes.normal.setXYZ(R,k.x,k.y,k.z);A.length=0;let I=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});if(r===s&&(x.setAttribute("mill",new e.Float32BufferAttribute(u,3)),I.customProgramCacheKey=()=>"painted-sills",I.onBeforeCompile=R=>{R.uniforms.uTimber=Co(),R.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+R.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),R.fragmentShader=Yo+`varying vec3 vMill;
`+R.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          ${c?"if(vLantern.w<.5) ":""}diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)}),r!==s&&(I.userData.glints=!0),n(I),r===s&&c&&mc(I,c,!0),r!==s){let R=I.onBeforeCompile,k=I.customProgramCacheKey.bind(I);I.onBeforeCompile=(M,z)=>{R(M,z),M.fragmentShader=M.fragmentShader.replace("#include <opaque_fragment>",`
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
          #include <opaque_fragment>`)},I.customProgramCacheKey=()=>k()+"-lever-catch"}let S=new e.Mesh(x,I);return S.name=y,S.userData.doorHardware=r!==s,S.userData.houseWarp=!0,S.userData.keepPainted=!0,S.receiveShadow=!0,r.add(S),m&&(S.userData.broad=m),m=null,l.length=h.length=u.length=0,S}for(let[r,y]of[o,t].entries()){if(!y)continue;let x=Kn[r],I=x.x[1]-x.x[0],S=x.y[1]-x.y[0];m=[];let R=(k,M,z)=>a(x.x[0]+I*k,x.y[1]-S*M,z);for(let k of[!1,!0]){let D=function(W,F){let N,G=[];W.forEach(([q,V,O,Y,te],ee)=>{let ae=W[Math.max(0,ee-1)],oe=W[Math.min(W.length-1,ee+1)],Z=Math.atan2(ae[0]-oe[0],oe[2]-ae[2]),$=a(oe[0]-ae[0],oe[1]-ae[1],M*(oe[2]-ae[2])),me=(oe[3]-ae[3])/Math.max(1e-4,$.length());$.normalize();let he=[],ue=k?12947025:12883546;function ve(le){let Me=Math.max(0,Math.cos(le-1.07));return new e.Color(ue).multiplyScalar(te*(.6+.31*Math.sin(le)+.66*Me**16+.26*Math.cos(3*le+.5)**8))}for(let le=0;le<F;le++){let Me=le*2*Math.PI/F,ze=Y*Math.cos(Me),ke=Y*Math.sin(Me),se=a(L.x+q+ze*Math.cos(Z),L.y+V+ke,z+M*(O+ze*Math.sin(Z)));if(ee>=9){let pe=a(Math.cos(Me)*Math.cos(Z),Math.sin(Me),M*Math.cos(Me)*Math.sin(Z));se.formNormal=pe.addScaledVector($,-pe.dot($)-me).normalize(),se.formTint=ve(Me)}he.push(se)}if(G.push([]),N)for(let le=0;le<F;le++){let Me=l.length/3;ee===1&&(G[0][le]=Me),G[ee][le]=Me+1;let ze=(le+1)%F,ke=ee>9?ue:ve((le+.5)*2*Math.PI/F);Y>0&&d(N[le],he[le],he[ze],ke),d(N[le],he[ze],N[ze],ke)}N=he});let U=[1,9,13,15,17,20,W.length-1];for(let q=1;q<U.length;q++)for(let V=0;V<F;V+=6){let O=G[U[q-1]],Y=G[U[q]],te=(V+6)%F;m.push(O[V],Y[V],Y[te],O[V],Y[te],O[te])}},M=k?-x.side:x.side,z=k?x.inner:x.hinge[1],C=(W,F,N)=>R(W,F,z+M*N),Q=k?9856308:10975296,T=k?4599331:6899249,L=C(.823,.454,0),H=(W,F,N)=>{let[G,U]=[[-1,-.81],[-.68,-1],[.68,-1],[1,-.81],[1,.81],[.68,1],[-.68,1],[-1,.81]][W%8];return a(L.x+G*(.023-F),L.y+U*(.074-F)-.009,z+M*N)};m.all=!0;for(let W=0;W<8;W++){let F=H(W,0,.001),N=H(W+1,0,.001),G=H(W,.003,.005),U=H(W+1,.003,.005);d(F,N,G,Q),d(G,N,U,W<3?T:Q),d(G,U,C(.823,.454,.005),T)}m.all=!1,D([[0,0,0,.032,.32],[0,0,.006,.032,.37],[0,0,.009,.029,1.24],[0,0,.01,.026,.57],[0,0,.012,.025,1.15],[0,0,.014,.019,.68],[0,0,.017,.016,.45],[0,0,.021,.017,1.16],[0,0,.023,.013,.69],[0,0,.046,.012,.74],[-.003,0,.054,.012,.86],[-.009,.001,.061,.012,1],[-.018,.002,.064,.011,.87],[-.026,.003,.065,.013,1.22],[-.029,.003,.065,.013,.59],[-.034,.003,.065,.011,.86],[-.06,.001,.065,.012,1.08],[-.088,-.005,.065,.014,1],[-.106,-.007,.064,.014,.91],[-.117,-.006,.061,.013,.79],[-.124,-.004,.056,.011,1.1],[-.128,-.003,.05,.008,.79],[-.129,-.003,.046,0,.47]],24);for(let W of[.454-.052/S,.454+.069/S])g(C(.823,W,0),C(.823,W,.008),.005,Q),g(C(.82,W-6e-4,.0082),C(.826,W+6e-4,.0082),72e-5,T);let _=.454+.044/S;g(C(.823,_,.005),C(.823,_,.006),.0058,2431252),d(C(.823,_,.006),C(.818,_+.007,.006),C(.828,_+.007,.006),2431252),m.all=!0;let P=[C(.5,.151,.009),C(.555,.198,.009),C(.5,.245,.009),C(.445,.198,.009)];for(let W=0;W<4;W++)g(P[W],P[(W+1)%4],.008,W<2?T:Q);m.all=!1}m.all=!0;for(let k of[.17,.83]){let M=(C,Q,T)=>R(C,k+Q/S,x.hinge[1]+x.side*T),z=[[.011,-.034],[.083,-.034],[.235,-.014],[.253,-.024],[.284,0],[.253,.024],[.235,.014],[.083,.034],[.011,.034]];for(let C=0;C<z.length;C++){let Q=z[C],T=z[(C+1)%z.length];d(M(.063,0,.017),M(...Q,.014),M(...T,.014),C<4?6047028:5455405),d(M(...Q,0),M(...T,0),M(...T,.014),3155234),d(M(...Q,0),M(...T,.014),M(...Q,.014),C<4?9729101:3155234)}m.all=!1;for(let C of[.061,.137,.25]){g(M(C,0,.014),M(C,0,.019),.011,5322530),g(M(C,0,.019),M(C,0,.023),.009,11700563),g(M(C,0,.023),M(C,0,.024),.0068,14858102);let Q=.0028*Math.sin(38*C);g(M(C-.004,-Q,.0241),M(C+.004,Q,.0241),96e-5,5255716)}m.all=!0,g(M(.018,-.059,.016),M(.018,.059,.016),.015,4469796)}p(y,x.id+"_lever")}let w=r=>{let y=r.geometry.boundingBox;return y.max.x-y.min.x<y.max.z-y.min.z?"gable":y.min.z>-3.52?"front":"rear"},b=0;function v(r,y,x,{door:I,pair:S,wall:R,underEave:k,sunk:M=0}){let z=y/2,C=x/2,Q=I?.092:.066,T=[4601385,11045210,7760717,11835493,5589042];function L(P,W,F,N,G,U,q,V=T){let O=G/2,Y=Math.min(.011,O*.42),te=[[-O,U],[-O,q-Y],[-O+Y,q],[O-Y,q],[O,q-Y],[O,U]],ee=++b*.381;function ae($){return te.map(([me,he])=>{let ue=P?r(W+me,F+$,he):r(W+$,F+me,he);return ue.boardUV=[$+ee,me+he*.46+ee*.37,1],ue})}let oe=ae((P?-1:1)*N/2),Z=ae((P?1:-1)*N/2);f=$=>$.boardUV;for(let $=0;$<5;$++)d(oe[$],oe[$+1],Z[$],V[$]),d(Z[$],oe[$+1],Z[$+1],V[$]),$>0&&$<5&&(d(oe[0],oe[$],oe[$+1],6047541),d(Z[0],Z[$],Z[$+1],7559744));f=null}let H=[3615524,7821113,5325358,8874305,4272676],D=z+(I?.006:-.025),_=2*(D+Q);for(let P of[-1,1]){let W=P*(D+Q/2);L(!0,W,0,x,Q,-.028,.053-M),L(!0,P*(D+.008),0,x,.016,.049,.067,H);for(let F of[C-.072,.082-C])g(r(W,F,.05),r(W,F,.058),.007,5193004)}if(k)R==="front"?(L(!1,0,C+.028,_,.056,-.026,.065),b+=2,L(!1,0,C+.064,_+.056,.022,.008,.094,H)):(b+=3,L(!1,0,C+.069,_+.104,.022,.008,.118,H));else{if(L(!1,0,C+.031,_,.062,-.026,.064),L(!1,0,C+.069,_+.044,.018,-.019,.077,H),L(!1,0,C+.095,_+.106,.034,-.025,I?.16:.108),S&&L(!0,0,0,x,.082,-.012,.063),I||S)return;L(!1,0,C+.117,_+.119,.013,.008,.116,H)}for(let P of[-C*.685,C*.67]){let W=D-.011;g(r(W,P-.042,.071),r(W,P+.042,.071),.012,5784622),g(r(W,P+.028,.071),r(W,P+.043,.071),.013,12095838)}if(R==="front"){L(!1,0,-C-.026,_,.055,-.026,.053);return}L(!1,0,-C-.063,_-.071,.072,-.032,.054,H),L(!1,0,-C-.015,_+.102,.049,-.036,.157),L(!1,0,-C-.047,_+.067,.017,.021,.135,H);for(let P of[-1,1]){let W=P*(z-.053),F=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],N=q=>F.map(([V,O])=>r(W+q*.025,V-C,O)),G=N(-1),U=N(1);for(let q=1;q<G.length;q++)d(G[q-1],U[q-1],G[q],5323305),d(U[q],U[q-1],G[q],6769974),q>1&&(d(G[0],G[q-1],G[q],5654063),d(U[0],U[q-1],U[q],8480330))}}let E=Nd({v:a,tri:d,rod:g,grain:r=>{f=r},mark:()=>l.length/3}),B={};for(let r of[...i].sort((y,x)=>w(y).localeCompare(w(x)))){let T=function(H,D,_,P,W){let F=_*.5,N=[[-P,-.003],[-P,W-.005],[-P*.65,W],[P*.65,W],[P,W-.005],[P,-.003]],G=N.map(([V,O])=>H?Q(D+V,-F,O):Q(-F,D+V,O)),U=N.map(([V,O])=>H?Q(D+V,F,O):Q(F,D+V,O)),q=H?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let V=0;V<5;V++)d(G[V],G[V+1],U[V],q[V]),d(U[V],G[V+1],U[V+1],q[V])},y=w(r),x=B[y]??={start:l.length/3,count:0};if(!x.count&&(y==="front"&&o||y==="rear"&&t)){y==="front"?c=E.porch():E.rear();let H=Kn[y==="front"?0:1];v((D,_,P)=>a((H.x[0]+H.x[1])/2+H.side*D,(H.y[0]+H.y[1])/2+_,H.hinge[1]+H.side*P),H.x[1]-H.x[0],H.y[1]-H.y[0],{door:!0,sunk:y==="rear"?.035:0})}let I=r.geometry.boundingBox,S=I.getCenter(a()),R=I.getSize(a()),k=R.z>R.x,M=k?a(Math.sign(S.x-1.47),0,0):a(0,0,Math.sign(S.z+3.52)),z=a(0,1,0).cross(M),C=Math.max(R.x,R.z),Q=(H,D,_)=>S.clone().addScaledVector(z,H).addScaledVector(M,_).setY(S.y+D);g(Q(-.038,.005,.036),Q(.022,.005,.036),.009,6705206),g(Q(.018,.005,.036),Q(.03,.028,.04),.01,11962696),T(!0,0,.94*R.y,.016*C,.026),T(!1,0,.91*C,.009*R.y,.02);for(let H of[-1,1])T(!0,H*.452*C,.94*R.y,.012*C,.022),T(!1,H*.462*R.y,.92*C,.008*R.y,.023);y==="rear"&&S.y<2.4&&S.x>3?S.x<4.666&&v((H,D,_)=>Q(H-C*.5,D,_),2*C,R.y,{pair:!0}):v(Q,C,R.y,{wall:y,underEave:!k&&S.y>2.4}),x.count=l.length/3-x.start}l.length&&(p(s,"window_beads").userData.sashRanges=B)}var{sin:Xs,cos:yl,PI:hv,hypot:Vd,abs:Od,min:mv,max:Kd,floor:Mc}=Math,us=2*hv,ds=[10,-1],Qc={near:320,far:520,last:46},pv=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],qd=[12890517,11904138,13812648,11117204,12558983,10724766,11776938,11575175],gv=[28,14,7],vv=(e,t,n)=>{let o=mv(1,Kd(0,(n-e)/(t-e)));return o*o*(3-2*o)};function xv(e,t){if(pv.some(([s,i,a])=>Vd(e-s,t-i)<a))return 0;let n=e-gt.centre[0],o=t-gt.centre[1];return Od(n*gt.axis[0]+o*gt.axis[1])<3.4&&Od(o*gt.axis[0]-n*gt.axis[1])<.95?0:vv(-.42,.55,.62*Xs(.41*e+.57*t+1.1)+.38*Xs(1.13*t-.74*e+2.3))}function Yd(e,t,n=()=>!1,o=!1,s=()=>!1){let i=4580,a=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,l=[],h=[],u=[],A=[],f=[],c=new Map,m=new lt,d=(y,x)=>Mc(y)*512+Mc(x),g=(y,x,I)=>{for(let S=-1;S<=1;S++)for(let R=-1;R<=1;R++)for(let[k,M,z]of c.get(d(y+S,x+R))||[])if(Vd(y-k,x-M)<.86*(I+z))return!0;return!1},p=0,w=0,b=0;function v(y,x,I){let S=e(y,x);if(S==null||S<t-.055-.3*I||S>t+.075||n(y,x,I)||g(y,x,I))return!1;let R=d(y,x);c.has(R)||c.set(R,[]),c.get(R).push([y,x,I]);let k=I>.14,M=gv[k?0:I>.045?1:2]-(o&&I>.045?k?6:2:0),z=k?o?6:9:I>.045?3:2,C=a()*us,Q=.6+.34*a(),T=I*(k?.36+.3*a():.34+.3*a()),L=[a()*us,a()*us,a()*us],H=[.04+.08*a(),.03+.05*a(),.05*a()],D=(a()-.5)*.7,_=[(a()-.5)*.34,(a()-.5)*.34],P=yl(C),W=Xs(C),F=l.length/3,N=m.set(qd[Mc(a()*qd.length)]).multiplyScalar(.82+.3*a()).toArray(),G=(p+b)*.618034%1;return s(y,x,I)?(b++,!0):(fc(lc({lobes:L,deep:H,lean:D,off:_,big:k}),M,z,F,(U,q,V)=>{let O=I*U,Y=I*Q*V;l.push(y+P*O-W*Y,S+T*q,x+W*O+P*Y),h.push(...N),u.push(I),A.push(G,q)},f,k?1:.9),p++,I>.14&&w++,!0)}let E=null;for(let y=0;y<us;){let x=yl(y),I=Xs(y),S=E===null?12:Kd(12,E-3),R=S;for(;R<60;){let H=e(ds[0]+x*R,ds[1]+I*R);if(H==null||H<t)break;S=R,R+=.4}if(R>=60){y+=.02,E=null;continue}for(let H=0;H<7;H++){let D=(S+R)/2,_=e(ds[0]+x*D,ds[1]+I*D);_!=null&&_>=t?S=D:R=D}E=S;let k=ds[0]+x*S,M=ds[1]+I*S,z=xv(k,M),C=.3+.34*a();if(y+=C/S,a()>.72*z)continue;let Q=(H,D)=>[k-I*H+x*D,M+x*H+I*D],T=a();if(z>.3&&T<.12){let H=.15+.19*a()**1.5,D=Q(0,.1+.55*a());if(v(...D,H))for(let _=0;_<3;_++){let P=a()*us,W=.03+.07*a()**2;v(D[0]+yl(P)*(H+W)*1.02,D[1]+Xs(P)*(H+W)*1.02,W)}}let L=Mc((o?.5:1)*(1+3.4*z));for(let H=0;H<L;H++)v(...Q((a()-.5)*.9,-.32+1.15*(a()+a())/2),(o?.03:.018)+.1*a()**2.4)}let B=new ot;for(let[y,x,I]of[["position",l,3],["color",h,3],["girth",u,1],["worn",A,2]])B.setAttribute(y,new De(x,I));B.setIndex(f),B.computeVertexNormals();let r=new Ie(B,new ft({vertexColors:!0}));return r.name="shore_stones",r.userData.stones=p,r.userData.boulders=w,yv(r.material,t),r}function yv(e,t){e.customProgramCacheKey=()=>"worn-stones",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn, vWornAt, vWornN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vWorn = vec3(worn, girth); vWornAt = position; vWornN = normal;
      { float away = distance(position, cameraPosition); transformed.y -= (girth * .95 + .03) * smoothstep(${Qc.near}., ${Qc.far}., away * max(1. / girth, ${(Qc.far/Qc.last).toFixed(2)})); }`),n.fragmentShader=`varying vec3 vWorn, vWornAt, vWornN;
`+ts+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = wornStone(vColor.rgb, vWornAt, normalize(vWornN), cameraPosition, vWorn, ${t.toFixed(4)});`)}}function jd(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let s=new Map,i=[],a=new Int32Array(o.count);for(let v=0;v<o.count;v++){let E=[o.getX(v),o.getY(v),o.getZ(v)],B=E.map(r=>Math.round(r*1e4)).join();s.has(B)||(s.set(B,i.length),i.push(E)),a[v]=s.get(B)}let l=i.length,h=(v,E)=>v<E?v*l+E:E*l+v,u=new Map;for(let v=0;v<n.count;v+=3)for(let E=0;E<3;E++){let B=a[n.getX(v+E)],r=a[n.getX(v+(E+1)%3)];B!==r&&u.set(h(B,r),(u.get(h(B,r))||0)+1)}let A=[...u].filter(([,v])=>v===1).map(([v])=>[Math.floor(v/l),v%l]),f=[...new Set(A.flat())],c=new Map;for(let[v,E]of A){let B=i[v],r=i[E].map((I,S)=>I-B[S]),y=Math.hypot(...r);if(y<2*.004)continue;let x=[];for(let I of f){let S=[i[I][0]-B[0],i[I][1]-B[1],i[I][2]-B[2]],R=(S[0]*r[0]+S[1]*r[1]+S[2]*r[2])/y/y;R*y<.004||(1-R)*y<.004||Math.hypot(S[0]-R*r[0],S[1]-R*r[1],S[2]-R*r[2])<.001&&x.push(I)}x.length&&c.set(h(v,E),x)}if(!c.size)return 0;let m=[],d=[...a],g=[],p=v=>i[d[v]],w=v=>{for(let E=0;E<3;E++){let B=v[E],r=v[(E+1)%3],y=v[(E+2)%3],x=p(B),I=p(r),S=c.get(h(d[B],d[r]))||c.get(v.cut?.[E]);if(!S)continue;let R=I.map((_,P)=>_-x[P]),k=R[0]**2+R[1]**2+R[2]**2,M=_=>((i[_][0]-x[0])*R[0]+(i[_][1]-x[1])*R[1]+(i[_][2]-x[2])*R[2])/k,z=S.map(_=>[M(_),_]).filter(([_])=>_>1e-4&&_<1-1e-4).sort((_,P)=>_[0]-P[0]);if(!z.length)continue;let[C,Q]=z[z.length>>1],T=o.count+m.length,L=v.cut?.[E]??h(d[B],d[r]);m.push([B,r,C]),d.push(Q);let H=[B,T,y],D=[T,r,y];H.cut=[L,void 0,v.cut?.[(E+2)%3]],D.cut=[L,v.cut?.[(E+1)%3],void 0],w(H),w(D);return}g.push(v[0],v[1],v[2])};for(let v=0;v<n.count;v+=3)w([n.getX(v),n.getX(v+1),n.getX(v+2)]);let b=o.count+m.length;for(let[v,E]of Object.entries(e.attributes)){let B=E.itemSize,r=new t(new E.array.constructor(b*B),B,E.normalized);for(let y=0;y<o.count;y++)for(let x=0;x<B;x++)r.setComponent(y,x,E.getComponent(y,x));m.forEach(([y,x,I],S)=>{let R=o.count+S;for(let k=0;k<B;k++)r.setComponent(R,k,v==="position"?i[d[R]][k]:r.getComponent(y,k)*(1-I)+r.getComponent(x,k)*I)}),e.setAttribute(v,r)}return e.setIndex(new t(new(b>65535?Uint32Array:Uint16Array)(g),1)),m.length}function Jd(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,s=Int32Array.from({length:n.count},(A,f)=>f),i=A=>{for(;s[A]!==A;)A=s[A]=s[s[A]];return A};for(let A=0;A<n.count;A++){let f=[n.getX(A),n.getY(A),n.getZ(A)].map(c=>Math.round(c*1e3)).join();o.has(f)?s[i(A)]=i(o.get(f)):o.set(f,A)}for(let A=0;A<t.count;A+=3){let f=i(t.getX(A));s[i(t.getX(A+1))]=f,s[i(t.getX(A+2))]=f}let a=new Map;for(let A=0;A<t.count;A+=3){let f=i(t.getX(A)),c=a.get(f)||a.set(f,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(f);c.n++;for(let m=0;m<3;m++){let d=t.getX(A+m);[n.getX(d),n.getY(d),n.getZ(d)].forEach((g,p)=>{c.lo[p]=Math.min(c.lo[p],g),c.hi[p]=Math.max(c.hi[p],g)})}}let l=A=>{let f=a.get(A),[c,m,d]=f.hi.map((g,p)=>g-f.lo[p]);return f.n<=24&&c<.4&&d<.4&&c>.1&&d>.1&&m>4},h=[];for(let A=0;A<t.count;A+=3)l(i(t.getX(A)))||h.push(t.getX(A),t.getX(A+1),t.getX(A+2));let u=(t.count-h.length)/3;return u&&e.setIndex(new t.constructor(new t.array.constructor(h),1)),u}var Xd={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var wl={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var Rc={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Rr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var ye={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_",treeTable:"WEB_tree_table_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};function El(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),$d(e)}function $d(e){return(e.parent?e.parent.matrixWorld.clone().invert():new tt).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new pt().setFromObject(e)}async function Zd(e,t){let n=e.geometry,{position:o,normal:s,tangent:i}=n.attributes;if(!o||Object.keys(n.morphAttributes).length)return El(e);e.updateWorldMatrix(!0,!1);let a=e.matrixWorld,l=new wr().getNormalMatrix(a),h=new j,u=new pt;for(let A=0;A<o.count;A++)A%8192||await t(),h.fromBufferAttribute(o,A).applyMatrix4(a),o.setXYZ(A,h.x,h.y,h.z),u.expandByPoint(h.fromBufferAttribute(o,A));o.needsUpdate=!0;for(let A of[s,i])if(A){for(let f=0;f<A.count;f++)f%8192||await t(),h.fromBufferAttribute(A,f),A===s?h.applyNormalMatrix(l):h.transformDirection(a),A.setXYZ(f,h.x,h.y,h.z);A.needsUpdate=!0}return n.boundingBox=u,n.boundingSphere=u.getBoundingSphere(new Ut),$d(e)}var kc=new URLSearchParams(location.search).has("embed")&&window.parent!==window,eh=[],th=e=>{eh.push(e)},ro=e=>{for(let t of eh)t(e);kc&&window.parent.postMessage({isola:"v1",...e},location.origin)},Cv={opening:!1};function oh(e,t,n){return new Promise(o=>{let s=null,i=!1,a=()=>{clearTimeout(l),removeEventListener("message",h),o(s)},l=setTimeout(()=>{i||a()},2500);function h(u){u.origin!==location.origin||!u.data||(u.data.isola==="ack"?(i=!0,Cv.opening=!!u.data.opening):u.data.isola==="go"&&(u.data.world instanceof Blob&&(s=u.data.world),a()))}addEventListener("message",h),ro({type:"hello",glb:e,build:t,bytes:n})})}function nh(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let s=Array.from({length:32},()=>new j),i=new Uint8Array(32),a=new j,l=new Ne(new Float32Array(o.count*3),3);for(let d=0;d<o.count;d++){let g=Math.round(31*o.getX(d));if(g<0||g>31)return null;o.getY(d)<.99&&(s[g].add(a.fromBufferAttribute(n,d).applyMatrix4(e.matrixWorld)),i[g]++)}if(i.some(d=>d!==8))return null;let h=new j(.006,0,.06),u=new Float32Array(32),A=new j,f=0,c=0,m=0;for(let d=0;d<s.length;d++){let g=Math.max(0,(d-2)/29),p=4*g*(1-g);s[d].multiplyScalar(1/i[d]).addScaledVector(h,Rt.smoothstep(g,.9,1)),d&&(a.subVectors(s[d],s[d-1]),u[d]=u[d-1]+a.length(),a.normalize(),A.addScaledVector(a,g-c),f+=a.y*(p-m)),c=g,m=p}if(Math.abs(f)<.01)return null;for(let d=0;d<o.count;d++){let g=Math.round(31*o.getX(d));l.setXYZ(d,Math.max(0,(g-2)/29),u[g],o.getY(d))}return t.setAttribute("cord",l),{eye:s[2],sag:A.divideScalar(f),tie:h}}var rh=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,ah=`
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
`;var{sin:hs,cos:Tc,PI:$s,abs:$o,min:ao,max:Nt,hypot:Zs,floor:Bl,sign:Sv}=Math,wt=(e,t,n)=>new j(e,t,n),sh={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},Mv=1,Qv=2,ih=3,Rv=4,ch=5,kv=6,lh=7,fh=8,Ah=9,uh=10,Tv=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],Dv={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},ms=e=>e<=0?0:e>=12?13:e+.5,zv=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],dh=(e,t,n,o,s)=>t+.5*s*(n-e+s*(2*e-5*t+4*n-o+s*(3*(t-n)+o-e))),ti=(e,t)=>{if(e<0){let o=ti(0,t),s=ti(1,t);return o.map((i,a)=>2*i-s[a])}if(e>12){let o=ti(12,t),s=ti(11,t);return o.map((i,a)=>2*i-s[a])}if(e===0||e===12){let o=Dv[e?1:-1][t];return[o[0],.0175,o[1]]}let n=Tv[$o(e-6)][t];return[zv[e],n[0],n[1]]},_v=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>ti(o-1,t))),dn=(e,t)=>{let n=ao(12.99999,Nt(0,t*13)),o=ao(11,Nt(0,n<1.5?0:Bl(n-.5))),s=ms(o),i=ms(o+1),a=i-s,l=(n-s)/a,h=_v[e],u=(A,f)=>{let c=A?ms(A)-ms(A-1):1.5,m=A<12?ms(A+1)-ms(A):1.5,d=(h[A+1][f]-h[A][f])/c,g=(h[A+2][f]-h[A+1][f])/m;return(d*m+g*c)/(c+m)};return[0,1,2].map(A=>{let f=h[o+1][A],c=h[o+2][A],m=u(o,A)*a,d=u(o+1,A)*a,g=l*l,p=g*l;return(2*p-3*g+1)*f+(p-2*g+l)*m+(3*g-2*p)*c+(p-g)*d})},Lv=(e,t)=>e<0?dn(0,t).map((n,o)=>2*n-dn(1,t)[o]):e>6?dn(6,t).map((n,o)=>2*n-dn(5,t)[o]):dn(e,t),ar=(e,t)=>{let n=ao(5,Bl(t)),o=t-n,s=[-1,0,1,2].map(i=>Lv(n+i,e));return[0,1,2].map(i=>dh(s[0][i],s[1][i],s[2][i],s[3][i],o))},oi=(e,t)=>{let o=ar(Nt(0,e-.004),t),s=ar(ao(1,e+.004),t),i=ar(e,Nt(0,t-.05)),a=ar(e,ao(6,t+.05)),l=wt(s[0]-o[0],s[2]-o[2],s[1]-o[1]);return wt(a[0]-i[0],a[2]-i[2],a[1]-i[1]).cross(l).normalize().multiplyScalar(-1)},bl=e=>{let t=0,n=1;for(let o=0;o<24;o++){let s=(t+n)/2;dn(4,s)[0]<e?t=s:n=s}return(t+n)/2},la=.027,Dc=(e,t,n=la)=>{let o=ar(e,t),s=oi(e,t);return wt(o[0]-s.x*n,o[2]-s.y*n,Nt(.004,o[1]-s.z*n))},ei=e=>{let t=0,n=1;for(let o=0;o<24;o++){let s=(t+n)/2;dn(6,s)[0]<e?t=s:n=s}return dn(6,(t+n)/2)},Ro={x:.48,w:.05,y:.058,t:.0175};function hh(e=!1){let{put:t,index:n,mesh:o}=La(wt(1,1,1),e,900),[s,i]=sh.c,[a,l]=sh.axis,h=(b,v)=>v?wt(b.x*a-b.z*l,b.y,b.x*l+b.z*a):wt(s+b.x*a-b.z*l,.02+b.y,i+b.x*l+b.z*a),u=(b,v,E,B,r)=>r?n.push(b,E,v,b,B,E):n.push(b,v,E,b,E,B),A=(b,v)=>b*20+v,f=(b,v,E=0)=>{let B=Nt(0,ao(1,(ei(Nt(-1.2,ao(1.2,b)))[2]-v)/.2)),r=v<Ro.y-.01?.3*Nt(0,1-Nt(0,$o($o(b)-Ro.x)-Ro.w)/.07):0,y=.26*Nt(0,ao(1,($o(b)-.8)/.25));return Nt(.25,1-.38*B-r-y*(.4+.6*B))},c=e?26:46,m=.0062;for(let b of[1,-1])for(let v=0;v<6;v++)for(let E of[0,1]){let B=e?[0,.5,1]:[0,.33,.67,1],r=[],y=E?[...B.map(x=>[x,-la-m*.8*(1-x),0]),[1,-la-m*.8,1]]:[[0,-.001,1],[0,m-.0014,1],...B.map(x=>[x+(x?0:.02),m*(1-x),0])];for(let[x,I,S]of y){let R=[];for(let k=0;k<=c;k++){let M=k/c,z=M,C=ao(6,v+x),Q=ar(z,C),T=oi(z,C),L=ao(1,ao(z,1-z)*14),H=E?I:I*L,D=wt(Q[0]+T.x*H,Q[2]+T.y*H,Nt(E?.003:0,Q[1]+T.z*H)),_=wt(0,1,0).addScaledVector(T,-T.y).normalize(),P=E?S?_.clone():T.clone().multiplyScalar(-1):S?_.clone().multiplyScalar(-1).addScaledVector(T,.35):T.clone();P.normalize(),D.z*=b,P.z*=b;let W=Q[0],F=(x-.5)*2,N=Zs(...dn(v+1,z).map((G,U)=>G-dn(v,z)[U]))/2;R.push(t(h(D),h(P,1),[W,F*N,S?1:0,A(E?Qv:Mv,v+(b<0?6:0))],[N,1,1.2,E?f(W,Q[2])*(S?.62:1):S?.5:1]))}r.push(R)}for(let x=0;x+1<r.length;x++){if(!E&&x===1)continue;let I=E&&x===r.length-2?b>0:b>0!=!!E;for(let S=0;S<c;S++)u(r[x][S],r[x+1][S],r[x+1][S+1],r[x][S+1],I)}}function d(b,v,E,B,r,{r:y=.004,caps:x=[1,1],shade:I=()=>1,h:S=null}={}){let R=e?1:2,k=4*(R+1),M=[],z=[];for(let D=0;D<=v;D++)z.push(E(D/v));let C=0,Q=z.map(([D,_],P)=>{let W=z[Nt(0,P-1)][0],F=z[ao(v,P+1)][0],N=F.clone().sub(W).normalize(),G=_.clone().addScaledVector(N,-_.dot(N)).normalize();return[D,N,G,N.clone().cross(G)]}),T=z.reduce((D,_,P)=>D+(P?_[0].distanceTo(z[P-1][0]):0),0),L=(D,_)=>{let[P,W,F,N]=Q[D],[G,U]=S?S(D/v):[B,r],q=[],V=ao(y,G*.8,U*.8),O=_?V*.45:0;for(let Y=0;Y<4;Y++)for(let te=0;te<=R;te++){let ee=(Y+te/R)*$s/2,ae=[1,-1,-1,1][Y],oe=[1,1,-1,-1][Y],Z=Tc(ee),$=hs(ee),me=ae*(G-V-O)+Z*V,he=oe*(U-V-O)+$*V,ue=P.clone().addScaledVector(F,me).addScaledVector(N,he),ve=F.clone().multiplyScalar(Z).addScaledVector(N,$).addScaledVector(W,_*.8).normalize();q.push(t(h(ue),h(ve,1),[C-T/2,me,he,b],[G,U,T/2,I(ue,ve)]))}return q},H=ao(.0035,T/v*.3);for(let D=0;D<=v;D++)if(D&&(C+=z[D][0].distanceTo(z[D-1][0])),D===0&&x[0])M.push(L(0,-1)),Q[0][0]=Q[0][0].clone().addScaledVector(Q[0][1],H),M.push(L(0,0));else if(D===v&&x[1]){let _=Q[v][0].clone();Q[v][0]=_.clone().addScaledVector(Q[v][1],-H),M.push(L(v,0)),Q[v][0]=_,M.push(L(v,1))}else M.push(L(D,0));for(let D=0;D+1<M.length;D++)for(let _=0;_<k;_++)u(M[D][_],M[D][(_+1)%k],M[D+1][(_+1)%k],M[D+1][_]);for(let D of[0,1])if(x[D]){let _=M[D?M.length-1:0],[P,W]=Q[D?v:0],F=W.clone().multiplyScalar(D?1:-1),N=t(h(P),h(F,1),[(D?1:-1)*T/2,0,0,b],[B,r,T/2,I(P,F)]);for(let G=0;G<k;G++)D?n.push(N,_[G],_[(G+1)%k]):n.push(N,_[(G+1)%k],_[G])}}let g=wt(0,0,1),p=wt(0,1,0);{let b=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],v=b.length-1,E=y=>{let x=ao(v-1e-6,y*v),I=Bl(x),S=x-I,R=M=>b[Nt(0,ao(v,M))];return[0,1].map(M=>dh(R(I-1)[M],R(I)[M],R(I+1)[M],R(I+2)[M],S))},B=y=>.026+.012*Nt(0,ao(1,($o(y)-.8)/.3)),r=y=>{let x=E(Nt(0,y-.01)),I=E(ao(1,y+.01)),S=Zs(I[0]-x[0],I[1]-x[1]);return[-(I[1]-x[1])/S,(I[0]-x[0])/S]};d(A(lh,0),e?40:70,y=>{let x=E(y),I=r(y),S=B(x[0]);return[wt(x[0]+I[0]*S,x[1]+I[1]*S,0),g]},.0175,.03,{r:.006,h:y=>[.0175+.002*Nt(0,$o(y-.5)*2-.93)/.07,B(E(y)[0])]});for(let y of[1,-1])d(A(lh,y>0?1:2),9,x=>{let I=y>0?1:0,S=x*5.9+.05,R=ar(I,S);return[wt(R[0]-y*(.04-.006*x),R[2]+.012*(1-x),0),g]},.023,.016,{r:.004,shade:x=>f(x.x,x.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((b,v)=>{let E=bl(b);d(A(ih,v),e?18:30,B=>{let r=B*2-1,y=$o(r)*5.88,x=Dc(E,y,la+.0085);if(y<.9){let I=Dc(E,.9,la+.0085);x.y=Nt(x.y,I.y)}return x.z*=Sv(r)||1,$o(r)<.02&&(x.z=0),[x,wt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:B=>f(B.x,B.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([b,v],E)=>{let B=r=>-.0585+.078*r*r+.002*hs(E*2.1);d(A(Rv,E),e?6:12,r=>{let y=(r*2-1)*v;return[wt(y+.008*hs(E*3),B(y),b*(1-.1*(y/v)**2)),g]},.048,.0065,{r:.0035,shade:(r,y)=>f(r.x,r.y+.03)*(y.y<-.3?.5:1)*(1-.22*Nt(0,($o(r.z)-.2)/.06))})});for(let b of[1,-1])d(A(ih,b>0?10:11),e?10:18,v=>{let E=(v*2-1)*.74,B=bl(E),r=3,y=6;for(let I=0;I<18;I++){let S=(r+y)/2;ar(B,S)[2]<.029?r=S:y=S}let x=Dc(B,r,la+.021);return x.y=.029,x.z*=b,[x,p]},.0125,.0065,{r:.003,shade:v=>f(v.x,v.y)});for(let b of[1,-1]){let v=bl(b*Ro.x),E=4,B=6;for(let y=0;y<18;y++){let x=(E+B)/2;ar(v,x)[2]<Ro.y?E=x:B=x}let r=Dc(v,E,la+.004).z;d(A(fh,b>0?1:0),12,y=>[wt(b*Ro.x,Ro.y+.003*Tc((y-.5)*$s),(y*2-1)*r),wt(1,0,0)],Ro.w,Ro.t,{r:.006,shade:(y,x)=>(x.y<-.3?.42:1)*(1-.34*Nt(0,($o(y.z)-.28)/.13))});for(let y of[1,-1]){let x=ei(b*Ro.x);d(A(fh,2+(b>0?2:0)+(y>0?1:0)),6,I=>{let S=I*$s/2,R=x[2]-Ro.y-.012;return[wt(b*Ro.x,Ro.y+Ro.t+.004+R*(1-Tc(S))*.92,y*(r-.004-.07*(1-hs(S))+.01*I)),wt(1,0,0)]},.0095,.009,{r:.003,h:I=>[.0095,.007+.009*hs(I*$s)],shade:()=>.86})}}for(let b of[1,-1]){let v=(E,B,r)=>{let y=E,x=dn(6,y),I=oi(y,5.9),S=Zs(I.x,I.z)||1,R=wt(I.x/S,0,I.z/S);return wt(x[0]+R.x*B,x[2]+r,Nt(.012,x[1]+R.z*B)*b)};d(A(ch,b>0?0:1),e?30:54,E=>{let B=oi(E,5.9),r=Zs(B.x,B.z)||1;return[v(E,-.0145,.0275),wt(B.x/r,.12,b*B.z/r)]},.0295,.0265,{r:.007,shade:(E,B)=>{let r=B.z*b<-.3;return B.y<-.4?.5:r?.74:1}}),d(A(kv,b>0?0:1),e?30:54,E=>{let B=oi(E,5.8),r=Zs(B.x,B.z)||1;return[v(E,.0065,-.0165),wt(0,1,0).addScaledVector(wt(B.x/r,0,b*B.z/r),-.12)]},.0125,.0085,{r:.006,shade:(E,B)=>B.y<-.4?.72:1})}for(let[b,v,E]of[[1,.945,1.225],[-1,.93,1.262]]){let B=e?5:9,r=e?4:8,y=S=>Nt(.003,ei(b*S)[1]-.03),x=(S,R)=>ei(b*S)[2]+.03+.008*(1-R*R),I=[];for(let S=0;S<=B;S++){let R=v+(E-v)*S/B,k=[];for(let M=0;M<=r;M++){let z=M/r*2-1,C=S===0?.035*(1-z*z):.035*(1-z*z)*(1-S/B)**2;k.push(t(h(wt(b*(R+C),x(R,z),z*y(R))),h(wt(0,1,.06*z).normalize(),1),[b*(R+C),z*y(R),0,A(Ah,b>0?0:1)],[y(R),1,1.3,1-.3*Nt(0,$o(z)-.72)/.28]))}I.push(k)}for(let S=0;S<B;S++)for(let R=0;R<r;R++)u(I[S][R],I[S][R+1],I[S+1][R+1],I[S+1][R],b<0);d(A(Ah,b>0?2:3),e?6:12,S=>{let R=S*2-1;return[wt(b*(v+.035*(1-R*R)),x(v,R)-.01,R*(y(v)+.006)),p]},.0125,.007,{r:.004,shade:(S,R)=>R.y<-.3?.5:.95})}for(let b of[1,-1]){let E=ei(.15),B=E[2]+.054,r=b*(E[1]-.016);d(A(ch,b>0?2:3),4,x=>[wt(.15+(x-.5)*.17,B+.0045,r),g],.023,.0085,{r:.005});let y=x=>{let I=(x-.5)*1.36*$s;return wt(.15+.024*hs(I)*(1+.1*$o(x-.5)*2),B+.052-.03*Tc(I),r)};d(A(uh,0),e?9:16,x=>[y(x),g],.0052,.0046,{r:.0044}),d(A(uh,1),2,x=>[wt(.15,B+.008+.016*x,r),g],.0064,.0064,{r:.006})}return o()}var mh=`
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
`;var Et={c:{value:new j(0,.02,0)},axis:{value:new Fe(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function ph(e,t={value:.02}){Et.level=t,e.then(n=>{Et.c.value.set(n.center[0],.02,n.center[1]);let o=0,s=[1,0];for(let i of n.polygon)for(let a of n.polygon){let l=a[0]-i[0],h=a[1]-i[1],u=l*l+h*h;u>o&&(o=u,s=[l,h])}Et.axis.value.set(s[0],s[1]).normalize(),Et.ready=!0}).catch(()=>{})}var ps=e=>2*Math.PI/e;function gh(e,t=Et.level.value){Et.heave.value=t-.02+.02*Math.sin(e*ps(4.3))+.008*Math.sin(e*ps(3.1)+1.3),Et.roll.value=.021*Math.sin(e*ps(4.7)+.7)+.009*Math.sin(e*ps(3.3)),Et.pitch.value=.012*Math.sin(e*ps(3.9)+2)+.005*Math.sin(e*ps(5)+.4)}function vh(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&nh(t),s={value:t.matrixWorld.clone().invert()},i=e.onBeforeCompile;e.onBeforeCompile=a=>{i&&i.call(e,a),Object.assign(a.uniforms,{uBoatC:Et.c,uBoatAxis:Et.axis,uBoatHeave:Et.heave,uBoatRoll:Et.roll,uBoatPitch:Et.pitch,uBoatInv:s}),o&&Object.assign(a.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||(a.uniforms.uBoatSea=Et.level);let l=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";a.vertexShader=l+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?rh:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),a.fragmentShader=l+(n?"":Fa+mh)+a.fragmentShader.replace("#include <opaque_fragment>",(o?ah:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-"+(o?"mooring":n?"rope":"hull-v482")}var{sin:sr,cos:zc,PI:Fv,abs:ni,min:xh,max:yh}=Math,Ln=(e,t,n)=>new j(e,t,n),Il=Fv*2,cr={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Fn={t:.335,w:.083,y:[.118,.283]},ir={t:.372,w:.078,y:[.34,.418]},kr={r:.086,top:.876,foot:-1.25},fa={r:.097,top:.868,tie:.735},Cl={s:.092,t:.052,foot:-1.15},Go={s:.128,w:.04,y:[.04,.116],t:.7},wh=200,Sl=150,Ml=100,Hv=()=>{let e=[],[t,n]=cr.s,o=29,s=t,i=Array.from({length:o},(h,u)=>.15+.062*br(u+3)),a=Array.from({length:o-1},(h,u)=>.007+.01*br(u+71)),l=(n-t-a.reduce((h,u)=>h+u,0))/i.reduce((h,u)=>h+u,0);return i.forEach((h,u)=>{e.push({s:s+h*l/2,w:h*l/2,k:u}),s+=h*l+(a[u]||0)}),e};function Eh(e=!1){let{piece:t,bolt:n,put:o,index:s,mesh:i}=La(Ln(1,1,1),e,wh),[a,l]=gt.centre,[h,u]=gt.axis,A=Ln(h,0,u),f=Ln(-u,0,h),c=Ln(0,1,0),m=(v,E,B)=>Ln(a+h*v-u*E,B,l+u*v+h*E),d=1;for(let v of[-1,1])t(d++,m(cr.s[0]+.035,v*Fn.t,(Fn.y[0]+Fn.y[1])/2),m(cr.s[1]-.04,v*Fn.t,(Fn.y[0]+Fn.y[1])/2),c,(Fn.y[1]-Fn.y[0])/2,Fn.w,{rows:14,r:.012,dark:(E,B)=>E>.02?.62:B*v>0?.8:.92});d=10;for(let{s:v,w:E,k:B}of Hv()){let r=I=>br(B*7+I)-.5,y=cr.top-cr.thick/2+.004*r(1),x=cr.t;t(d++,m(v+.006*r(2),-x+.02*r(3),y+.003*r(4)),m(v-.006*r(2),x+.02*r(5),y-.003*r(4)),A,E,cr.thick/2,{rows:9,r:.009,dark:(I,S,R,k)=>ni(R)>x-.014?.5:(ni(k)>.5?.5:1)*(S>0?.55:1)*(1-.3*yh(0,xh(1,(ni(R)-.25)/.05)))})}d=50;for(let v of[-1,1]){let E=v<0?.42:-.36,B=(ir.y[0]+ir.y[1])/2;for(let[r,y]of[[cr.s[0]-.012,E-.004],[E+.004,cr.s[1]+.012]]){let x=br(d*3)-.5;t(d++,m(r,v*ir.t+.006*x,B),m(y,v*ir.t-.006*x,B+.003*x),f,ir.w,(ir.y[1]-ir.y[0])/2,{rows:16,r:.013,dark:(S,R)=>R>.01?.66:1});let I=Math.round((y-r)/.85);for(let S=0;S<I;S++)n(m(r+(y-r)*(S+.5)/I+.05*(br(d*5+S)-.5),v*ir.t,ir.y[1]-6e-4),c,d*9+S-450)}}d=60;for(let v of[-1,1])for(let E of[-1,1])t(d++,m(v*gt.end[0],E*gt.end[1],Cl.foot),m(v*gt.end[0],E*gt.end[1],Fn.y[0]+.004),A,Cl.s,Cl.t,{rows:6,r:.012,dark:(B,r,y)=>y>.52?.62:1});for(let v of[-1,1])t(d++,m(v*Go.s,-Go.t-.012*v,(Go.y[0]+Go.y[1])/2),m(v*Go.s,Go.t-.01*v,(Go.y[0]+Go.y[1])/2),A,Go.w,(Go.y[1]-Go.y[0])/2,{rows:9,r:.01,dark:(E,B,r)=>ni(r)<.44?.52:1});let g=60;for(let v of[-1,1])for(let E of[-1,1])n(m(v*(Go.s+Go.w-4e-4),E*gt.middle,.078),A.clone().multiplyScalar(v),g++);d=Ml;let p=[[.01,-.006],[-.008,.01]];[-1,1].forEach((v,E)=>t(d++,m(0,v*gt.middle,kr.foot),m(p[E][0],v*gt.middle+p[E][1],kr.top-.02*E),A,kr.r,kr.r,{round:!0,taper:.045,rows:14,r:.014,dark:(B,r,y)=>{let x=(kr.foot+kr.top)/2+y;return x<.42&&x>.1&&r*v<0?.74:1}}));let[w,b]=gt.mooring;t(d++,m(w,b,kr.foot),m(w-.004,b+.006,fa.top),A,fa.r,fa.r,{round:!0,taper:.03,rows:14,r:.016,dark:(v,E,B)=>{let r=(kr.foot+fa.top)/2+B;return ni(r-fa.tie+.03)<.075?.66:1}});{let E=e?40:76,B=e?5:8,r=fa.r*.985+.0135*.82,y=2.62,x=Math.atan2(.48-b,2.645-w),I=[],S=0,R=null,k=null;for(let C=0;C<=E;C++){let Q=C/E,T=x-Q*y*Il,L=Ln(w+zc(T)*(r+.004*sr(Q*40)),b+sr(T)*(r+.004*sr(Q*40)),fa.tie-.003-Q*y*.0135*1.92+.004*sr(T*2+1));I.push(L)}{let C=I[E],Q=x-y*Il,T=Ln(zc(Q),sr(Q),0),L=Ln(sr(Q),-zc(Q),0);for(let H=1;H<=10;H++){let D=H/10;I.push(C.clone().addScaledVector(T,.016*sr(D*2.4)).addScaledVector(L,.04*sr(D*1.6)).add(Ln(0,0,-.19*D*(.45+.55*D))))}}let M=[];I.forEach((C,Q)=>{let T=m(C.x,C.y,C.z),L=I[xh(Q+1,I.length-1)],H=I[yh(Q-1,0)],D=m(L.x,L.y,L.z).sub(m(H.x,H.y,H.z)).normalize(),_=Ln(0,0,0);k=(k||c.clone()).addScaledVector(D,-(k||c).dot(D)).normalize(),_.crossVectors(D,k),R&&(S+=T.distanceTo(R)),R=T;let P=Q===I.length-1,W=Q>I.length-3?1.22:1;for(let F=0;F<B;F++){let N=F/B*Il,G=k.clone().multiplyScalar(zc(N)).addScaledVector(_,sr(N));M.push(o(T.clone().addScaledVector(G,.0135*(P?.55:W)),G,[S,N,0,Sl],[.0135,.0135,1,Q<E?.86:1]))}});for(let C=0;C+1<I.length;C++)for(let Q=0;Q<B;Q++){let T=M[C*B+Q],L=M[C*B+(Q+1)%B],H=M[(C+1)*B+Q],D=M[(C+1)*B+(Q+1)%B];s.push(T,L,H,L,D,H)}let z=(I.length-1)*B;for(let C=1;C+1<B;C++)s.push(M[z],M[z+C+1],M[z+C])}return i()}var Nv=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${wh-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.20-.30*smoothstep(.0,.020,o.y)); return c*(1.-.66*rim);
  }
  if(id>${Sl-.5}&&id<${Sl+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${Ml-.5}&&id<${Ml+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
  vec2 own=vec2(bnHash(vec2(id,3.7)),bnHash(vec2(id*1.7,9.1)));
  float endd=h.z-abs(o.x),end=1.-smoothstep(.0015,.0045,endd),turnA=atan(o.z,o.y);
  float arris=round_?endd:min(max(h.x-abs(o.y),h.y-abs(o.z)),max(endd,min(h.x-abs(o.y),h.y-abs(o.z))));
  vec2 heart=round_?h.xy*(own-.5)*.35:h.xy*vec2((own.x-.5)*2.,own.y>.5?1.4+own.x:-1.4-own.x),q=o.yz-heart-.016*vec2(bnNoise(vec2(o.x*1.7+id,1.))-.5,bnNoise(vec2(o.x*1.4,id+4.))-.5);
  float r=length(q),space=.0058+.0030*own.y,turn=r/space+1.2*bnNoise(vec2(r*50.,id*3.))+.6*bnNoise(vec2(o.x*2.1,r*28.+id));
  float s=round_?turnA*h.x+id*.7:o.y+o.z*1.37+id*.37, late=round_?.5+.5*sin(6.2832*(s*46.+1.6*bnNoise(vec2(o.x*2.2,s*9.)))):.5+.5*sin(6.2832*turn);
  float ring=pow(mix(late,.5+.5*sin(6.2832*turn),end),1.9)*(1.-smoothstep(.30,.95,mix(fwidth(round_?s*46.:turn),fwidth(turn),end)));
  float coarse=bnNoise(vec2(o.x*2.3+id*5.,s*68.)),fibre=bnNoise(vec2(o.x*7.5,s*390.)),broad=bnNoise(vec2(o.x*1.0+id*2.,s*11.)); coarse=mix(coarse,.5,end); broad=mix(broad,.55,end); fibre=mix(fibre,bnNoise(o.yz*340.+id),end);

  vec3 tan_=vec3(.232,.178,.098),silver=vec3(.258,.244,.202),c=mix(tan_,silver,clamp(.24+.46*own.y+(round_?.22:.55)*(broad-.5)+.35*(coarse-.5)+(kerb?-.10:0.),0.,1.));
  c*=(plank?.92:.84)+.34*own.x*(plank?1.:.5)+(kerb?.08:0.); c*=.76+.18*coarse+(round_?.12:.26)*broad+(round_?.06:0.); c*=1.+near*.22*(fibre-.5); c*=1.-.20*ring*(plank?1.-.35*end:1.+.4*end);

  float lane=s*27.+.5*bnNoise(vec2(o.x*2.9,id)),cell=floor(lane),has=bnHash(vec2(cell,id+.5)),mid=(bnHash(vec2(cell+7.,id))-.5)*1.7*h.z,reach=.05+.30*bnHash(vec2(cell,id+2.)),gone=smoothstep(reach,reach*.35,abs(o.x-mid));
  float slit=abs(fract(lane)-.5-.2*(has-.8))/27.,w=.0019*gone; c*=1.-.62*step(.76,has)*(1.-end)*gone*(1.-smoothstep(w,w+.0006+px*.8,slit))/(1.+px*140.);

  float split=1.-smoothstep(.0012,.0036,px);
  if(end>.01){ vec3 e=c*1.02; float a=atan(q.y,q.x); for(int k=0;k<(round_?6:2);k++){ float f=float(k),b=6.2832*bnHash(vec2(f,id+1.)),off=abs(mod(a-b+3.1416+.05*(bnNoise(vec2(r*46.,f+id))-.5),6.2832)-3.1416)*r,open_=(round_?.0026:.0014)*smoothstep(.0,.06,r)*bnNoise(vec2(r*30.,f*3.+id)); e*=1.-(round_?.72:.52*split)*(1.-smoothstep(open_,open_+.0006+px*.7,off))*step(.30,bnNoise(vec2(r*15.,f*9.+id))); } e*=mix(.96,.76+.40*bnNoise(o.yz*170.+id),round_?1.:split); if(plank)e*=vec3(.90,.86,.80)*(.80+.30*smoothstep(-h.y,h.y,-abs(o.z)*sign(o.z))); c=mix(c,e,end); }

  if(!round_){ vec2 kc=vec2(floor(o.x*1.7+id*3.3),0.),kd=vec2(o.x-(kc.x+.5-id*3.3+.5*(bnHash(kc+id)-.5))/1.7,o.y-(bnHash(kc+id+4.)-.5)*1.5*h.x); float kr=length(kd*vec2(.72,1.)),big=.010+.012*bnHash(kc+id+9.),has2=step(.62,bnHash(kc+id+2.))*(1.-end)*step(abs(o.z),h.y+.01)*step(h.y-.012,abs(o.z)); c=mix(c,vec3(.090,.058,.030)*(.8+.5*sin(kr*1500.)*near),has2*(1.-smoothstep(big*.62,big,kr))*.55); c*=1.-.24*has2*smoothstep(big*2.2,big,kr); }

  if(plank){ vec2 nl=vec2(abs(o.x)-.262,abs(o.y)-.56*h.x); float d=length(nl),up=step(.5,n.y); c=mix(c,vec3(.060,.048,.040),up*(1.-smoothstep(.0042,.0052+px*.6,d))); c*=1.-up*vec3(.20,.34,.42)*(1.-smoothstep(.004,.020,d))*smoothstep(.0045,.007,d); c*=1.+.10*up*(1.-smoothstep(.12,.24,abs(o.x))); }
  float rub=1.-smoothstep(.0035,.0110+.008*bnNoise(vec2(o.x*12.,s*9.+id)),arris),bare=smoothstep(.30,.62,bnNoise(vec2(o.x*10.+id*9.,s*4.))); if(!round_)c=mix(c,vec3(.330,.268,.168)*(.74+.44*coarse),rub*bare*(kerb?.72:.40));

  float damp=.30*(1.-h.w)+.16*step(n.y,.3)+(round_?.24*smoothstep(.62,.16,at.y):0.)+.10*smoothstep(0.,.8,-n.z),moss=smoothstep(.56,.84,bnNoise(vec2(o.x*13.,s*31.)+id)*.40+bnNoise(vec2(o.x*47.,s*110.))*.30+bnNoise(vec2(o.x*160.,s*230.))*.20+damp);
  c=mix(c,vec3(.112,.128,.040)*(.7+.6*fibre),moss*.30);
  if(round_&&end>.5)c=mix(c,silver*(.72+.5*fibre),.42);

  float soak=at.y-sea+.030*(coarse-.5),wet=1.-smoothstep(.021,.119,soak);
  c=mix(c,vec3(dot(c,vec3(.3,.5,.2)))*vec3(.62,.68,.50),.55*wet); c*=1.-vec3(.40,.32,.18)*wet; c+=vec3(.018,.026,.022)*near*(1.-smoothstep(.0005,.008,abs(soak-.013)));
  return c*shade;
}
`;function bh(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),o.uniforms.uPierSea=t,o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+X0+Fa+Nv+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-v481"}function Bh(e,t){let{geometry:n}=e,{position:o,normal:s}=n.attributes;e.updateWorldMatrix(!0,!1);let i=e.matrixWorld.elements;if(Math.abs(i[1])+Math.abs(i[9])+Math.abs(i[4])+Math.abs(i[6])>.001||i[5]<=0)return;let a=1.538,l=.31,h=a+l,u=0;for(let A=0;A<o.count;A++){let f=o.getY(A)*i[5]+i[13];if(f>h||f<a-.002)continue;let c=o.getX(A)*i[0]+o.getZ(A)*i[8]+i[12],m=o.getX(A)*i[2]+o.getZ(A)*i[10]+i[14],d=a-t(c,m)+.045;if(!(d<=0||d>.61)){if(o.setY(A,o.getY(A)-d*(h-f)/(l*i[5])),s){let g=s.getX(A),p=s.getY(A)/(1+d/l),w=s.getZ(A),b=1/Math.max(1e-4,Math.sqrt(g*g+p*p+w*w));s.setXYZ(A,g*b,p*b,w*b)}u++}}return u&&(o.needsUpdate=!0,s&&(s.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),u}function Ih(e,t,n,o,s,i){let a=e.position,l=e._root3q,h=o.elements,u=a.array,A=l.array;if(!(u instanceof Int16Array&&a.normalized&&A instanceof Int16Array))return()=>null;let f=a.isInterleavedBufferAttribute?a.data.stride:a.itemSize,c=a.offset||0,m=n.x/32767,d=n.y/32767,g=n.z/32767,p=h[0]/32767,w=h[5]/32767,b=h[10]/32767,v=s<=2.04?[2.04]:[1,4,8];function E(B,r,y,x,I,S,R){for(let k=B;k<r;k++){let M=t[k],z=t[k+1];if(M===z)continue;let C=A[M*4+3]*(8/32767);if(!C)continue;let Q=h[12]+A[M*4]*p,T=h[13]+A[M*4+1]*w,L=h[14]+A[M*4+2]*b,H=(A[4*M]+32768>>11)*32+(A[4*M+2]+32768>>11),D=y[H];if(!D){D=new Float64Array(2+v.length*4);for(let q=0;q<D.length;q+=2)D[q]=1/0,D[q+1]=-1/0;y[H]=D,D.number=x.push(D)-1}R[k-B]=D.number,I[0]=Math.min(I[0],Q),I[2]=Math.min(I[2],L),S[0]=Math.max(S[0],Q),S[2]=Math.max(S[2],L);let _=0,P=0,W=0,F=0,N=0,G=0;for(let q=M*f+c,V=z*f+c;q<V;q+=f){let O=u[q],Y=u[q+2];_=Math.min(_,O),P=Math.max(P,O),W=Math.min(W,Y),F=Math.max(F,Y);let te=u[q+1];N=Math.min(N,te),G=Math.max(G,te)}let U=d*Math.min(1,C);D[0]=Math.min(D[0],T+N*U),D[1]=Math.max(D[1],T+G*U);for(let q=0;q<v.length;q++){let V=Math.min(C,v[q]),O=2+q*4;D[O]=Math.min(D[O],Q+_*m*V),D[O+1]=Math.max(D[O+1],Q+P*m*V),D[O+2]=Math.min(D[O+2],L+W*g*V),D[O+3]=Math.max(D[O+3],L+F*g*V)}}}return(B,r)=>{let y=[],x=v.map(()=>[]),I=[1/0,0,1/0],S=[-1/0,0,-1/0],R=new Uint16Array(r-B);E(B,r,[],y,I,S,R);for(let k of y)for(let M=0;M<v.length;M++){let z=new pt,C=2+M*4;z.min.set(k[C]-.39,k[0]-.19,k[C+2]-.39),z.max.set(k[C+1]+.39,k[1]+.02,k[C+3]+.39),x[M].push(z)}return{min:I,max:S,groups:x,knobs:i,tileOf:R}}}var Ch={path_shale:.08,path_grass:.07,rod_fittings:.08},ri=[],Ql=new Ut;function Sh(e){return ri.length=0,e.traverse(t=>{t.isMesh&&Ch[t.name]&&ri.push(t)}),ri}function Pv(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),Ql.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),Ql.center.distanceTo(t)-Ql.radius>Ch[e.name]*n}function Mh(e,t,n,o=()=>null,s=()=>[],i=null,a=()=>null,l=()=>null){let h=new tt,u=new po,A=[],f=new tt,c=new po,m=new j,d=new Fe,g=0,p=Ui(new tt);function w(){for(;A.length;)A.pop().isolaOccluded=!1}function b(r,y=!1){if(i)for(let x of i.bodies)x.mesh.isolaRanges=!y&&r>0&&x.shown?.[r-1]||null;for(let x of t)x.mesh.isolaRanges=r>0&&x.runs?.[r-1]?.live?x.runs[r-1]:null}let v=e.onBeforeRender,E=e.onAfterShadows,B=e.onAfterRender;return e.onBeforeRender=function(r,y,x){v.apply(this,arguments),g++;let I=n.bladeView!==!1&&!n.lodRangeOff&&x.isPerspectiveCamera&&!x.isArrayCamera;I&&u.setFromProjectionMatrix(h.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse));let S=I&&n.houseHides!==!1?o(x):null,R=I&&n.bankHides!==!1?l(x):null,k=R?S?{hides:C=>R.hides(C)||S.hides(C)}:R:S,M=I&&i?a(x):null;for(let C of t){let{mesh:Q,c:T,width:L}=C;if(!T.cells)continue;let H=(C.runs||=[])[g-1]||={starts:new Int32Array(T.cells.first.length),counts:new Int32Array(T.cells.first.length),count:0,live:!1};H.live=!n.lodRangeOff,!(!H.live||!Q.visible||Q.isolaOccluded)&&(jA(C,T.cells.groups[L],I&&Q.frustumCulled?u:null,Q.frustumCulled?k:null,H),!H.count&&I&&Q.frustumCulled&&(Q.isolaOccluded=!0,A.push(Q)))}let z=null;if(i)for(let C of i.bodies){let{mesh:Q}=C,T=C.shown||=[];I&&C.frame&&C.frame!==z&&(z=C.frame,c.setFromProjectionMatrix(f.copy(C.frame).invert().premultiply(h)),r?.getDrawingBufferSize&&n.roomLevels!==!1?(m.setFromMatrixPosition(x.matrixWorld).applyMatrix4(C.frame),m.grain=XA.px/(.5*x.projectionMatrix.elements[5]*r.getDrawingBufferSize(d).y)):m.grain=0),I&&Q.userData.early&&Q.visible&&Q.onBeforeRender(r,y,x);let L=I&&n.bodyRuns!==!1&&Q.visible&&!Q.isolaOccluded?i.pass(C,g-1,C.frame?c:u,C.indoors?M:C.house&&S?.solid?n.houseSelf===!1?null:S.self||null:S,C.frame?m:null):null;T[g-1]=L,L&&!L.count&&!Q.children.length&&(Q.isolaOccluded=!0,A.push(Q))}if(I&&ri.length&&r?.getDrawingBufferSize&&n.faint!==!1){m.setFromMatrixPosition(x.matrixWorld);let C=.5*Math.abs(x.projectionMatrix.elements[5])*(r.getRenderTarget()?.height||r.getDrawingBufferSize(d).y);for(let Q of ri)Q.visible&&!Q.isolaOccluded&&Pv(Q,m,C)&&(Q.isolaOccluded=!0,A.push(Q))}if(S?.solid)for(let{mesh:C,drift:Q}of s())C.visible&&!C.isolaOccluded&&C.geometry.boundingBox&&S.hides(p.local(C,Q))&&(C.isolaOccluded=!0,A.push(C));b(g,!0)},e.onAfterShadows=function(){w(),b(g),E&&E.apply(this,arguments)},e.onAfterRender=function(){B&&B.apply(this,arguments),g=Math.max(0,g-1),b(g)},()=>{w(),g=0,b(0)}}function _c(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,u])=>u.isInterleavedBufferAttribute||u.isInstancedBufferAttribute||u.isGLBufferAttribute||!u.array||u.count!==n))return e;let o=t.map(([,u])=>({bytes:new Uint8Array(u.array.buffer,u.array.byteOffset,u.array.byteLength),size:u.itemSize*u.array.BYTES_PER_ELEMENT})),s=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),i=s.length-1,a=new(n>65535?Uint32Array:Uint16Array)(n),l=[],h=(u,A)=>{for(let{bytes:f,size:c}of o)for(let m=0,d=u*c,g=A*c;m<c;m++)if(f[d+m]!==f[g+m])return!1;return!0};for(let u=0;u<n;u++){let A=2166136261;for(let{bytes:c,size:m}of o)for(let d=u*m,g=d+m;d<g;d++)A=Math.imul(A^c[d],16777619);let f=(A^A>>>15)&i;for(;s[f]>=0&&!h(u,l[s[f]]);)f=f+1&i;s[f]<0&&(s[f]=l.length,l.push(u)),a[u]=s[f]}if(l.length>n*.9)return e;for(let[u,A]of t){let f=new A.array.constructor(l.length*A.itemSize);l.forEach((c,m)=>f.set(A.array.subarray(c*A.itemSize,(c+1)*A.itemSize),m*A.itemSize)),e.setAttribute(u,new Ne(f,A.itemSize,A.normalized))}return e.setIndex(new Ne(a,1)),e}var ai=-3.52,Qh=.812,Lc=.28,Gv=.015,{abs:Wv,floor:Rh,max:Uv,min:kh,round:Th}=Math;function Ov(e){let t=xt.x[0]+.12,n=xt.x[1]-.12,o=kh(ai-xt.z[0],xt.z[1]-ai)-.12,s=Th((n-t)/Lc),i=Th((o-.06)/Lc),a=new j,l=[],h=[],u=[0,1].map(()=>new Float32Array((s+1)*(i+1)).fill(1/0));for(let[A,f]of e)for(let c=0;c<A.count;c++){a.fromBufferAttribute(A,c).applyMatrix4(f);let m=Wv(a.z-ai),d=Rh((a.x-t)/Lc),g=Rh((m-.06)/Lc),p=a.y+Qh*m,w=u[a.z>ai?1:0];for(let b of[d,d+1])for(let v of[g,g+1])b>=0&&b<=s&&v>=0&&v<=i&&(w[v*(s+1)+b]=kh(w[v*(s+1)+b],p))}return u.forEach((A,f)=>{let c=l.length/3,m=0;for(let d of A)d<1/0&&(m=Uv(m,d));if(m)for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let p=A[d*(s+1)+g],w=.06+(o-.06)*d/i;if(l.push(t+(n-t)*g/s,(p<1/0?p:m-.25)-Qh*w-Gv,ai+(f?w:-w)),g&&d){let b=c+d*(s+1)+g;h.push(b,b-1,b-s-1,b-1,b-s-2,b-s-1)}}}),{pos:l,index:h}}function Dh(e,t,n){let o=new tt().copy(n.matrixWorld).invert(),s=[];e.traverse(u=>{let A=u.material?.name,f=u.isMesh&&u.geometry.attributes.position;f&&(A===t.materials.roofPaint1||A===t.materials.roofPaint2)&&(f.array||f.data?.array)&&(u.updateWorldMatrix(!0,!1),s.push([f,o.clone().multiply(u.matrixWorld)]))});let{pos:i,index:a}=Ov(s);if(!a.length)return null;let l=new ot;l.setAttribute("position",new De(i,3)),l.setAttribute("normal",new De(i.map((u,A)=>A%3===1?1:0),3)),l.setIndex(a);let h=new Ie(l,new ft({color:3809557,side:ct}));return h.name="The boards under the tiles",h.userData.houseWarp=h.userData.keepPainted=!0,n.add(h),h}var Rl=128,Fh=2400,zh=2;function qv(e,t=Fh){let n=e.geometry,o=n?.attributes.position,s=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(s)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var Vv=new tt;function _h(e,t,n,o=e.geometry.attributes.position,s=null){let i=(s?Vv.multiplyMatrices(s,e.matrixWorld):e.matrixWorld).elements,a=t?t.length:o.count,l=o.isInterleavedBufferAttribute?o.data.array:o.array,h=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,u=o.offset||0,A=o.normalized?l instanceof Int16Array?1/32767:l instanceof Uint16Array?1/65535:l instanceof Int8Array?1/127:1/255:1,f=[];for(let c=0;c<a;c+=Rl*3){let m=new pt,{min:d,max:g}=m;for(let p=c,w=Math.min(a,c+Rl*3);p<w;p++){let b=(t?t[p]:p)*h+u,v=l[b]*A,E=l[b+1]*A,B=l[b+2]*A,r=i[0]*v+i[4]*E+i[8]*B+i[12],y=i[1]*v+i[5]*E+i[9]*B+i[13],x=i[2]*v+i[6]*E+i[10]*B+i[14];r<d.x&&(d.x=r),r>g.x&&(g.x=r),y<d.y&&(d.y=y),y>g.y&&(g.y=y),x<d.z&&(d.z=x),x>g.z&&(g.z=x)}f.push(m.expandByScalar(n))}return f}function Hh(){let e=[],t=new WeakSet,n=[],o={};function s(A,f=.02,c=!1){if(t.has(A)||!qv(A,c?1:Fh))return null;t.add(A),A.updateWorldMatrix(!0,!1);let m=A.geometry,d=new Map,g=A.matrixWorld.clone(),p=c?.isMatrix4?n.find(b=>b.equals(c))||n[n.push(c.clone())-1]:null;for(let b of new Set([m.index,A.userData.lod?.near,A.userData.lod?.far,...(A.userData.lod?.fine||[]).map(v=>v.index)])){if(b===void 0||b&&!b.array)continue;let v=_h(A,b?b.array:null,f,void 0,p),E=new pt;for(let B of v)E.union(B),p&&(B.room=!0,B.slack=Math.max(0,f-.02));d.set(b||o,{boxes:v,all:E,bytes:b?b.array.BYTES_PER_ELEMENT:1,count:b?b.count:m.attributes.position.count})}let w={mesh:A,g:m,at:g,levels:d,runs:[],stray:f,indoors:!!c,frame:p,house:!!A.userData.houseWarp,own:A.onBeforeRender!==Da.prototype.onBeforeRender&&!A.userData.early,most:Math.max(...[...d.values()].map(b=>b.boxes.length))};return e.push(w),w}function i(A,f=null){let c=e.find(p=>p.mesh===A),m=A.userData.lod,d=A.geometry.attributes.position;if(!c||!m||!c.at.equals(A.matrixWorld))return;let g=f?{array:f,itemSize:3,count:f.length/3}:d;if(g.isInterleavedBufferAttribute?g.data.array:g.array){for(let p of[m.near,m.far,...(m.fine||[]).map(w=>w.index)])if(p?.array&&!c.levels.has(p)){let w=_h(A,p.array,c.stray,g,c.frame),b=new pt;for(let v of w)b.union(v),c.frame&&(v.room=!0,v.slack=Math.max(0,c.stray-.02));c.levels.set(p,{boxes:w,all:b,bytes:p.array.BYTES_PER_ELEMENT,count:p.count}),w.length>c.most&&(c.most=w.length,c.runs.length=0)}}}function a(A,f,{whole:c,ranges:m,boxes:d,levels:g},p){let w=e.find(E=>E.mesh===A);if(!w||!w.frame||w.own||!w.levels.has(A.geometry.index))return!1;let b=[],v=new pt;for(let E=0;E<d.length;E+=6){let B=new pt;B.min.fromArray(d,E),B.max.fromArray(d,E+3),B.expandByScalar(w.stray),B.room=!0,B.slack=Math.max(0,w.stray-.02),b.push(B),v.union(B)}return w.levels.set(f,{boxes:b,all:v,bytes:f.array.BYTES_PER_ELEMENT,count:c,ranges:m,levels:g,errors:p}),b.length>w.most&&(w.most=b.length,w.runs.length=0),A.geometry.setIndex(f),A.geometry.setDrawRange(0,c),!0}let l={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function h(A,f,c,m,d=null){let{mesh:g,g:p,at:w}=A,b=g.geometry===p?A.levels.get(p.index||o):null;if(!b||!g.frustumCulled||!w.equals(g.matrixWorld))return null;let{boxes:v,bytes:E,count:B}=b,r=A.runs[f]||={starts:new Int32Array(A.most),counts:new Int32Array(A.most),count:0,drawn:0};if(r.count=r.drawn=0,!c.intersectsBox(b.all))return r;if(A.own)return v.some(M=>c.intersectsBox(M)&&!(m&&m.hides(M)))?null:l;if(b.ranges){let{ranges:M,levels:z,errors:C}=b,Q=0,T=-1;for(let L=0;L<v.length;L++){let H=v[L];if(!c.intersectsBox(H)||m&&m.hides(H))continue;let D=0;if(d){let W=Math.max(H.min.x-d.x,0,d.x-H.max.x),F=Math.max(H.min.y-d.y,0,d.y-H.max.y),N=Math.max(H.min.z-d.z,0,d.z-H.max.z),G=Math.sqrt(W*W+F*F+N*N)*d.grain;for(;D<C.length&&C[D]<=G;)D++}let _=M[(L*z+D)*2],P=M[(L*z+D)*2+1];P&&(_===T?r.counts[Q-1]+=P:(r.starts[Q]=_*E,r.counts[Q++]=P),T=_+P,r.drawn+=P)}return r.count=Q,r}let y=Math.max(0,p.drawRange.start),x=Math.min(B,y+p.drawRange.count),I=Rl*3,S=0,R=-zh-2,k=0;for(let M=Math.floor(y/I),z=Math.min(v.length,Math.ceil(x/I));M<z;M++){if(!c.intersectsBox(v[M])||m&&m.hides(v[M]))continue;let C=Math.max(y,M*I),Q=Math.min(x,(M+1)*I);S&&M-R<=zh+1?r.counts[S-1]+=Q-k:(r.starts[S]=C*E,r.counts[S++]=Q-C),R=M,k=Q}r.count=S;for(let M=0;M<S;M++)r.drawn+=r.counts[M];return r}return{add:s,boxesNow:A=>e.find(c=>c.mesh===A&&!c.frame)?.levels.get(A.geometry.index||o)?.boxes||null,has:A=>e.some(f=>f.mesh===A),levelsOf:i,graded:a,pass:h,bodies:e}}var Lh={"Kitchen wildflowers":.6,path_shale:.3,"East bank":.05,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Fc(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(Lh[e.name])return Lh[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.32:n===t.materials.pier||n==="WEB_island_mat"?.15:0}var Kv=(e,t,n)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)+2*n;function Nh(e,t,n){let o=new e.Vector3,s=new e.Vector3,i=new Map,a=n.onBeforeRender;n.onBeforeRender=function(u,A,f,c){a.call(this,u,A,f,c),o.setFromMatrixPosition(f.matrixWorld),i.clear()};let l=u=>{let A=i.get(u);if(A===void 0){let f=u.boundingSphere||u.geometry.boundingSphere;A=f?Kv(o,s.copy(f.center).applyMatrix4(u.matrixWorld),f.radius*u.matrixWorld.getMaxScaleOnAxis()):1/0,i.set(u,A)}return A},h=(u,A)=>{if(u.groupOrder!==A.groupOrder)return u.groupOrder-A.groupOrder;if(u.renderOrder!==A.renderOrder)return u.renderOrder-A.renderOrder;let f=l(u.object),c=l(A.object);return f===c?u.material.id-A.material.id||u.id-A.id:f<c?-1:1};return t.setOpaqueSort(h),h}var{abs:Hc,atan2:Nc,ceil:Ph,cos:kl,floor:si,max:gs,min:Yv,PI:Tl,sin:Dl,sqrt:Gh}=Math,Pc=(e,t)=>Gh(e*e+t*t),Wo=300,Tr=.5,jv=84,ii=Ph(jv/Tr),Jv=.06,Xv=.1,zl=.06;function Wh(e,t=.02){let{N:n,x0:o,z0:s,cw:i,ch:a,h:l}=e,h=new Float32Array(Wo*ii),u=new Float32Array(Wo),A=NaN,f=0,c=0,m=0,d=2*Tl/Wo,g=0,p=!0,w=(E,B)=>{let r=si((E-o)/i-.5),y=si((B-s)/a-.5);if(r<0||y<0||r>=n-1||y>=n-1)return-9;let x=y*n+r;return Yv(l[x],l[x+1],l[x+n],l[x+n+1])};function b(E){if(!(E.y<t-.2))return!1;if(Hc(E.x-A)+Hc(E.y-f)+Hc(E.z-c)<zl)return!0;A=E.x,f=E.y,c=E.z;let B=o+n*i,r=s+n*a;if(g=si(Pc(gs(o-A,0,A-B),gs(s-c,0,c-r))/Tr)*Tr,p=g<4,m=-Tl,d=2*Tl/Wo,!p){let y=Nc((s+r)/2-c,(o+B)/2-A),x=kl(y),I=Dl(y),S=0;for(let R of[o-A,B-A])for(let k of[s-c,r-c])S=gs(S,Hc(Nc(x*k-I*R,x*R+I*k)));m=y-S,d=2*S/(Wo-1)}for(let y=0;y<Wo;y++){let x=kl(m+y*d),I=Dl(m+y*d),S=-1/0,R=!0;u[y]=0;for(let k=0,M=y*ii;k<ii;k++,M++){let z=w(A+x*(g+(k+.5)*Tr),c+I*(g+(k+.5)*Tr));z<t+Jv?(S=-1/0,R=!1):(S=gs(S,(z-Xv-f)/(g+(k+1)*Tr)),R&&p&&(u[y]=g+(k+1)*Tr)),h[M]=S}}return!0}function v({min:E,max:B}){let r=gs(E.x-A,0,A-B.x),y=gs(E.z-c,0,c-B.z),x=Pc(r,y)-zl,I=si((x-g)/Tr)-2;if(I<0||I>=ii)return!1;let S=(E.x+B.x)/2-A,R=(E.z+B.z)/2-c,k=Nc(R,S),M=Pc(B.x-E.x,B.z-E.z)/2,z=Pc(S,R);if(z<2*M)return!1;let C=M/Gh(z*z-M*M),Q=z+M,T=(B.y-f+zl)/x,L=p?k-m:Nc(Dl(k-m-d*Wo/2),kl(k-m-d*Wo/2))+d*Wo/2,H=si((L-C)/d)-1,D=Ph((L+C)/d)+1;if(!p&&(H<0||D>=Wo))return!1;for(let _=H;_<=D;_++){let P=(_%Wo+Wo)%Wo;if(!(h[P*ii+I]>T)||u[P]&&Q>u[P]-1)return!1}return!0}return{from:b,hides:v}}var Uh=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],$v=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],Zv=[7,4,9,9,4,11,4,0,11,11,0,13],Gc=[Uh,$v,Zv];function Oh(e,t){let n=0,o=e.length*16;for(;n<o;){let s=n+o>>1;e[s>>4]>t?o=s:n=s+1}return n*3}function qh(e,t,n){let o=e.index.array,s=o.length/48;if(!s||s>65536||!Number.isInteger(s))return null;let i=new Uint32Array(s),a=new Float32Array(s);for(let c=0;c<s;c++){let m=c*48,d=o[m];for(let p=1;p<48;p++)if(o[m+p]!==d+Uh[p])return null;let g=Math.min(4095,Math.max(0,t(d)*4096|0));i[c]=g<<16|c}i.sort();for(let c=0;c<s;c++)a[c]=t(o[(i[c]&65535)*48]);let l=Oh(a,n),h=l/48,u=[],A=0;for(let c of Gc)u.push(A),A+=h*c.length;let f=new o.constructor(A);for(let c=0;c<h;c++){let m=o[(i[c]&65535)*48];Gc.forEach((d,g)=>{for(let p=0;p<d.length;p++)f[u[g]+c*d.length+p]=m+d[p]})}return e.setIndex(new e.index.constructor(f,1)),{split:l,seeds:a,at:u}}function _l(e,{split:t,seeds:n,at:o},s,i,a){let l=Oh(n,s)/48,h=a?2:Math.min(2,Math.floor(i)),u=Gc[h].length,A=h<2&&l*48===t?Math.floor(l*(i-h)):0;e.setDrawRange(o[h]+A*u,(l-A)*u+(A?A*Gc[h+1].length:0))}function Vh(e,t){let n=e.index.array,o=n.length/3,s=new Float32Array(o);for(let A=0;A<o;A++)s[A]=t(n[A*3]);let i=4096,a=new Uint32Array(i+1),l=A=>Math.min(i-1,Math.max(0,A*i|0));for(let A=0;A<o;A++)a[l(s[A])+1]++;for(let A=0;A<i;A++)a[A+1]+=a[A];let h=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),u=new Float32Array(o);for(let A=0;A<o;A++){let f=a[l(s[A])]++;h[f*3]=n[A*3],h[f*3+1]=n[A*3+1],h[f*3+2]=n[A*3+2],u[f]=s[A]}return e.setIndex(new Ne(h,1)),u}var Kh=(e,t)=>{let n=0,o=e.length;for(;n<o;){let s=n+o>>1;e[s]>t?o=s:n=s+1}return n*3},vs=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function Yh({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:s=null}){let i={uLeafKeep:{value:e},uLeafScale:{value:n}},a=null,l=null,h=e,u=n,A=null,f=0;function c(g,p,w=!1){let b=g.geometry.index.count;if(A=w?qh(g.geometry,p,e):null,l=A?null:Vh(g.geometry,p),a=g,m(h,u),A){let v=null,E=g.geometry;g.onBeforeShadow=()=>{v={...E.drawRange},_l(E,A,h,1,!0)},g.onAfterShadow=()=>{v&&E.setDrawRange(v.start,v.count),v=null}}console.info(`leaf cards: ${b/3} triangles sorted by seed; the main pass draws ${(g.geometry.drawRange.count/b*100).toFixed(0)} %`)}function m(g,p,w=!1){i.uLeafKeep.value=g,i.uLeafScale.value=p,A?_l(a.geometry,A,g,f,w):a&&a.geometry.setDrawRange(0,Kh(l,g))}function d(g,p=0){if(f=s?vs(10,17,g)+vs(18,30,g):vs(Math.max(10,.017*p),Math.max(18,.034*p),g)+vs(Math.max(28,.049*p),Math.max(52,.096*p),g),s){let w=vs(s.from,s.to,g);h=e+(s.keep-e)*w,u=Math.min(Math.sqrt(.76/h),n)}return h}return{uniforms:i,attach:c,update:d,main:()=>m(h,u),mirror:()=>m(Math.min(t,h*(t/e)),s?u:o,!0),keep:e}}function jh({near:e=1,far:t=.3,from:n=40,to:o=90}){let s=[];function i(l,h){let u=Vh(l.geometry,h);l.geometry.computeBoundingSphere(),s.push({o:l,seeds:u})}function a(l){for(let{o:h,seeds:u}of s){let A=h.geometry.boundingSphere.center.clone().applyMatrix4(h.matrixWorld),f=Math.hypot(l.position.x-A.x,l.position.z-A.z)-h.geometry.boundingSphere.radius*h.getWorldScale(new j).x;h.geometry.setDrawRange(0,Kh(u,e+(t-e)*vs(n,o,f)))}}return{attach:i,update:a}}var Jh=!1;function lr(e){Jh||(Jh=!0,ro({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function Xh(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function $h(e){addEventListener("error",()=>{Xh()&&lr("The island could not load.")}),addEventListener("unhandledrejection",()=>{Xh()&&lr("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),lr("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function Zh(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}var Lt={uniform:{value:new j(0,0,-1)},reach:5.4,step:.6,on:!0,sync:!1,whole:!1},ex=Lt.step.toFixed(2),tx=10,Ll=8,Zo=36,hn=12,ox=e=>e!==0&&(e&1)===0,om=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,nm=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function rm(e,t,n,o,s,i){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let a=o+Math.min(e.getY(t),e.getY(t+1))*i.y-s;if(!(a>.05&&a<.8))return 0;for(let l=t;l<t+2;l++)e.setY(l,e.getY(l)-(a+.02)/i.y);return a}function am(e,t,n){let o=s=>Math.max(-32767,Math.min(32767,Math.round(s)));for(let s=0;s<t.length;s++){let i=3*(t[s]+n[s]-2),a=i+3,l=i-6,h=i-3,u=0,A=0;for(let c=0;c<3;c++){let m=e[i+c]+e[a+c]-e[l+c]-e[h+c],d=e[a+c]-e[i+c];u+=m*m/4,A+=d*d}let f=Math.min(.8,.9*Math.sqrt(A)/Math.max(1,Math.sqrt(u)));for(let c=0;c<3;c++){let m=(e[i+c]+e[a+c])/2,d=m+f*(m-(e[l+c]+e[h+c])/2),g=.03*(e[a+c]-e[i+c]);e[i+c]=o(d-g),e[a+c]=o(d+g)}}}function nx(e,t,n,o){let s=n.length/4,i=0,a=f=>{for(let c=0;c<s;)ox(n[c*4+3])?((e[(c+6)*3+1]||e[(c+7)*3+1])&&f(c),c+=Ll):c++};a(()=>i++);let l=new Int16Array(i*Zo),h=new Uint8Array(i*hn),u=new Float32Array(i),A=0;return a(f=>{let c=A*Zo,m=A*hn;for(let d=f;d<f+Ll;d++)l[c++]=e[d*3],l[c++]=e[d*3+1],l[c++]=e[d*3+2],l[c++]=d-f&1?d-f===1?o[f]-32768:0:Math.round(t[d*4+3]*32767/255);for(let d=0;d<4;d++)l[c++]=n[f*4+d];for(let d=f;d<f+Ll;d+=2)for(let g=0;g<3;g++)h[m++]=t[d*4+g]+t[d*4+4+g]+1>>1;u[A++]=o[f]/65535}),{count:i,shape:l,tint:h,own:u}}var sm="swA swB swC swD swE swF swG swH".split(" "),im=`
  uniform vec3 uSward;
  #ifdef SWARD
  uniform vec3 uRootC, uRootH; attribute vec4 _root3q;
  attribute vec4 ${sm.join(", ")}, swT0, swT1, swT2;
  vec3 swPos, swTint; vec4 _height4; float _phase;
  #define position swPos


  void swardPoint() {
    float t = float(gl_VertexID >> 1) / float(SWARD), u = 1. - t, at = 3. * t, off = distance(cameraPosition.xz, uRootC.xz + uRootH.xz * _root3q.xz), far = sqrt(max(uSward.z, .01)) - ${ex}, away = smoothstep(.66 * far, far, off);
    vec4 soft = vec4(u * u * u, 3. * u * u * t, 3. * u * t * t, t * t * t), hard = max(1. - abs(vec4(0., 1., 2., 3.) - at), 0.), w = mix(soft, hard, away);
    bool other = (gl_VertexID & 1) == 1;
    vec3 a = swA.xyz, b = swC.xyz, c = swE.xyz, d = swG.xyz, a1 = swB.xyz, b1 = swD.xyz, c1 = swF.xyz, d1 = swH.xyz;
    vec3 spine = .5 * mat4x3(a + a1, b + b1, c + c1, d + d1) * w, half_ = .5 * mat4x3(a1 - a, b1 - b, c1 - c, d1 - d) * w * mix(1.22 * mix(.30, 1., smoothstep(0., .30, t)), 1., away);

    vec3 foot = uRootC + uRootH * _root3q.xyz, mid = foot + .25 * SWARD_SCALE * (b + b1 + c + c1), tip = foot + .5 * SWARD_SCALE * (d + d1);
    half_ *= mix(.26, 1., smoothstep(.25, 1.35, min(distance(cameraPosition, mid), distance(cameraPosition, tip))));
    swPos = (spine + (other ? half_ : -half_)) * mix(1., 1. - smoothstep(.45 * far, .98 * far, off), step(.5, swD.w));
    _height4 = vec4(dot(vec4(swA.w, swC.w, swE.w, swG.w), w)); _phase = (swB.w * 32767. + 32768.) / 65535.;
    swTint = mat4x3(swT0.rgb, vec3(swT0.a, swT1.rg), vec3(swT1.ba, swT2.r), swT2.gba) * w;
  }
  #endif
`,cm=`
  #ifdef BLADE_NEAR
  { vec2 off = _root - uSward.xy; bool here = dot(off, off) < uSward.z && mod(floor(_root3q.w * 32767. + .5), 2.) < .5 && uMirror < .5;
    #ifdef SWARD
    here = !here;
    #endif
    if (here) transformed.xyz = vec3(0., -1.0e4, 0.); }
  #endif
`;function rx(e,t,n,o){let s=c=>{let m=Math.sin(n*917.3+c*78.2)*43758.5;return m-Math.floor(m)},i=1.5*(s(1)-.5),a=Math.cos(i)*(.78+.18*s(2)),l=Math.sin(i)*(.78+.18*s(2)),h=6.2832*s(3),u=.08+.11*s(4),A=.74+.24*s(5);for(let c=t;c<t+32;c+=4){let m=e[c],d=e[c+2];e[c]=a*m+l*d,e[c+1]*=A,e[c+2]=a*d-l*m}e[t+15]=32767;let f=(c,m)=>{e[t+c]=Math.max(-32767,Math.min(32767,e[t+c]+m/o[c-32]))};f(32,u*Math.cos(h)),f(33,-.012),f(34,u*Math.sin(h))}function ax(e,t,n){let o=.8+.09*(n*13.7%1);for(let s=t;s<t+hn;s++)e[s]=Math.round(e[s]*(s%3===(t+2)%3?Math.min(1,o+.07):o))}var em=3,mn=12,Uo=1.2,sx=.9,ix=(e,t)=>e*e+t*t<Uo*Uo?0:1+Math.min(mn-1,Math.floor((Math.atan2(t,e)/Math.PI+1)*mn/2)),fr=[2,3],cx=e=>e<fr[0]?0:e<fr[1]?1:2,tm=(e,t)=>e<0?0:e===0?Uo:e>fr.length?t:fr[e-1],lx=(e,t,n=Uo)=>[e,e+1].flatMap(o=>{let s=(o*2/mn-1)*Math.PI;return[n*Math.cos(Math.PI/mn),t/Math.cos(Math.PI/mn)].map(i=>[i*Math.cos(s),i*Math.sin(s)])}),fx=[[-Uo,-Uo],[-Uo,Uo],[Uo,-Uo],[Uo,Uo]];function Ax(e,t,n,o,s,i,a,l=Uo){let h=t<0?fx:lx(t,s,l);return e.every(({normal:u,constant:A})=>h.some(([f,c])=>u.x*(n+f)+u.z*(o+c)+Math.max(u.y*i,u.y*a)+A>-sx))}function lm(e,t,{pairs:n=10,reach:o=Lt.reach,thick:s=!1,sync:i=!1}={}){Lt.reach=o,Lt.sync=i;let a=e.getContext(),l=new tt,h=new po,u=new Map,A=new Fe(1e6,1e6),f=null,c=null,m=0,d=[],g=[],p=[],w,b,v=!0,E=0,B=0,r=[];function y(M){let z=[],C=new Ne(new Float32Array(n*6),3);m=M;for(let T=2;T<n*2;T+=2)z.push(T-2,T-1,T,T-1,T+1,T);w=new D0(new Int16Array(M*Zo),Zo),b=new D0(new Uint8Array(M*hn),hn);for(let T of[w,b])T.setUsage(Qi);let Q=new xA(z,1);return Array.from({length:mn+1},()=>Array.from({length:fr.length+1},()=>{let T=new zA;return T.setIndex(Q),T.setAttribute("position",C),T.boundingSphere=new Ut,x(T,0,0),T}))}function x(M,z,C){let Q=z*Zo,T=z*hn;M.instanceCount=C,M.userData.from=z,M.userData.filled=B,sm.forEach((L,H)=>M.setAttribute(L,new qn(w,4,Q+H*4,!0))),M.setAttribute("_root3q",new qn(w,4,Q+32,!0));for(let L=0;L<3;L++)M.setAttribute("swT"+L,new qn(b,4,T+L*4,!0))}function I(M){return c||(c=M.clone(),c.onBeforeCompile=M.onBeforeCompile,Object.hasOwn(M,"customProgramCacheKey")&&(c.customProgramCacheKey=M.customProgramCacheKey),c.defines={...M.defines,SWARD:n-1},c.name=(M.name||"blade")+" sward",c)}function S(M){let z=M.mesh.geometry,C=z.attributes,Q=C.position.count,T=[C.position,C.color,C._root3q,C._phase].map(W=>e.isolaAttributes.get(W)?.buffer);if(T.some(W=>!W))return null;let L=[Q*6,Q*4,Q*8,Q*2],H=L.reduce((W,F)=>W+F),D=a.createBuffer(),_=0;a.bindBuffer(a.COPY_WRITE_BUFFER,D),a.bufferData(a.COPY_WRITE_BUFFER,H,a.STREAM_READ),T.forEach((W,F)=>{a.bindBuffer(a.COPY_READ_BUFFER,W),a.copyBufferSubData(a.COPY_READ_BUFFER,a.COPY_WRITE_BUFFER,0,_,L[F]),_+=L[F]}),a.bindBuffer(a.COPY_READ_BUFFER,null),a.bindBuffer(a.COPY_WRITE_BUFFER,null);let P=Lt.sync?null:a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0);return a.flush(),{buffer:D,wait:P,n:Q,total:H,seen:E,blades:null}}function R(M){if(M.blades)return!0;if(M.wait){let Q=a.clientWaitSync(M.wait,0,0);if(Q!==a.ALREADY_SIGNALED&&Q!==a.CONDITION_SATISFIED)return!1;a.deleteSync(M.wait)}let z=new ArrayBuffer(M.total),C=M.n;return a.bindBuffer(a.COPY_READ_BUFFER,M.buffer),a.getBufferSubData(a.COPY_READ_BUFFER,0,new Uint8Array(z)),a.bindBuffer(a.COPY_READ_BUFFER,null),a.deleteBuffer(M.buffer),M.buffer=M.wait=null,M.blades=nx(new Int16Array(z,0,C*3),new Uint8Array(z,C*6,C*4),new Int16Array(z,C*10,C*4),new Uint16Array(z,C*18,C)),v=!0,!0}function k(M,z,C){let Q=t.c.value,T=t.h.value,L=[T.x/32767,T.y/32767,T.z/32767],H=Lt.reach*Lt.reach,D=Math.ceil(Lt.reach*3),_=Array.from({length:(mn+1)*D},()=>[]),P=0,W=0;if(C.forEach(({blades:N},G)=>{for(let U=0;U<N.count;U++){let q=U*Zo+32,V=Q.x+L[0]*N.shape[q]-M,O=Q.z+L[2]*N.shape[q+2]-z,Y=V*V+O*O;if(Y>=H)continue;let te=Math.sqrt(Y);N.own[U]<=Math.max(Wi(Math.max(0,te-1)),Wi(te),Wi(te+1))+1e-4&&(_[ix(V,O)*D+Math.floor(te*3)].push(G*65536+U),P+=s?2:1)}}),P>m){for(let N of r.flat())N.dispose();r=y(Math.ceil(P*1.35)),f.children.forEach((N,G)=>{N.geometry=r[G][0]})}let F=fr.length+1;B++,p=Array((mn+1)*F+1).fill(0),d=Array((mn+1)*F).fill(1e9),g=Array((mn+1)*F).fill(-1e9);for(let N=0;N<_.length;N++){let G=N%D,U=Math.floor(N/D)*F+cx((G+.5)/3);(G===0||G===fr[0]*3||G===fr[1]*3)&&(p[U]=W);for(let q of _[N]){let V=C[q>>>16].blades,O=q&65535,Y=Q.y+L[1]*V.shape[O*Zo+33];Y<d[U]&&(d[U]=Y),Y>g[U]&&(g[U]=Y);for(let te=0;te<=+s;te++)w.array.set(V.shape.subarray(O*Zo,(O+1)*Zo),W*Zo),b.array.set(V.tint.subarray(O*hn,(O+1)*hn),W*hn),te&&(rx(w.array,W*Zo,V.own[O],L),ax(b.array,W*hn,V.own[O])),W++}}for(let[N,G]of[[w,Zo],[b,hn]])N.clearUpdateRanges(),N.addUpdateRange(0,P*G),N.needsUpdate=!0;p[(mn+1)*F]=P,A.set(M,z),v=!1}return{get mesh(){return f},held:u,state:Lt,material:I,update(M){let z=Lt.uniform.value,C=an[0];if(!C?.near||!C.mesh.parent)return;if(!f){f=new Ot,f.name="near_sward",f.matrixAutoUpdate=!1,f.matrix.copy(C.mesh.matrix),C.mesh.parent.add(f),r=y(1024);for(let[N]of r){let G=new Ie(N,I(C.near));G.name="near_sward",G.renderOrder=-1,G.castShadow=G.frustumCulled=G.matrixAutoUpdate=!1,G.raycast=()=>{},G.layers.set(em),f.add(G)}f.updateMatrixWorld(!0)}c.clippingPlanes!==C.near.clippingPlanes&&(c.clippingPlanes=C.near.clippingPlanes,c.clipIntersection=C.near.clipIntersection,c.needsUpdate=!0),E++;let{x:Q,y:T,z:L}=M.position,H=Lt.reach+Lt.step,D=[],_=Lt.on,P=!1;if(Lt.on)for(let N of an){let{min:G,max:U}=N.c,q=Math.max(G[0]-Q,0,Q-U[0]),V=Math.max(G[1]-T,0,T-U[1]),O=Math.max(G[2]-L,0,L-U[2]);if(q*q+V*V+O*O>H*H)continue;P=!0;let Y=u.get(N);if(!Y){if(Y=S(N),!Y){_=!1;continue}u.set(N,Y)}Y.seen=E,R(Y)?D.push(Y):_=!1}let W=Math.hypot(Q-A.x,L-A.y);if(_&&P&&(v||W>Lt.step)){k(Q,L,D);for(let[N,G]of u)u.size>tx&&G.seen!==E&&G.blades&&u.delete(N)}let F=Lt.on&&P&&Math.hypot(Q-A.x,L-A.y)<1.2&&p.at(-1)>0;if(z.set(A.x,A.y,F?Lt.reach*Lt.reach:-1),f.visible=F,F){M.layers.enable(em),M.updateMatrixWorld(),h.setFromProjectionMatrix(l.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse));let N=fr.length+1;f.children.forEach((G,U)=>{let q=-1,V=0;for(let ee=0,ae=U*N;ee<N;ee++,ae++)p[ae+1]>p[ae]&&(Lt.whole||Ax(h.planes,U-1,A.x,A.y,tm(ee+1,Lt.reach),d[ae]-.05,g[ae],tm(ee,Lt.reach)))&&(q<0&&(q=ee),V=ee);if(G.visible=q>=0,!G.visible)return;let O=r[U][q],Y=p[U*N+q],te=p[U*N+V+1]-Y;(O.userData.from!==Y||O.userData.filled!==B)&&x(O,Y,te),O.instanceCount=te,G.geometry=O})}}}}var ux=2.823529411764706,dx=2,hx=130,Fl=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function fm(e,t,n=0,o=65536){let{nb:s,cnt:i,pat:a,root:l,phase:h,pos:u,hf:A,col:f}=e,c=new Uint32Array(s+1),m=new Map,d=new Map;for(let B=0;B<s;B++)c[B+1]=c[B]+i[B];let g=B=>a[B]*16+i[B],p=(B,r)=>(B+512)*1024+r+512,w=B=>[l[B*3]*1,l[B*3+2]*.68];for(let B=0;B<s;B++)if(h[B]<t){let[r,y]=w(B),x=p(Math.floor(r/256),Math.floor(y/256)),I=m.get(x);I||m.set(x,I=[]),I.push(B),I=d.get(g(B)),I||d.set(g(B),I=[]),I.push(B)}let b=new Float32Array(s);for(let B=0;B<s;B++)if(h[B]<t){let r=255;for(let y=c[B];y<c[B+1];y++)r=Math.min(r,A[y*4]);b[B]=r*ux}let v=(B,r,y)=>{let x=l[B*3+1]*.033,I=Math.floor(r/256),S=Math.floor(y/256),R=0,k=0;for(let M=I-1;M<=I+1;M++)for(let z=S-1;z<=S+1;z++)for(let C of m.get(p(M,z))||[]){if(b[C]>600)continue;let Q=l[C*3]*1-r,T=l[C*3+2]*.68-y,L=1/(Q*Q+T*T+900);R+=L*(l[C*3+1]*.033-b[C]),k+=L}return k?x-R/k:0},E=0;for(let B=0;B<s;B++){if(h[B]<t||h[B]>=o)continue;let[r,y]=w(B),x=Fl(n+B),I=Fl(n+B+1540483477),S=x*6.283185307179586,R=380+380*I,k=r+R*Math.cos(S),M=y+R*Math.sin(S),z=g(B),C=-1,Q=1/0,T=Math.floor(k/256),L=Math.floor(M/256),H=v(B,r,y);if(H>hx)continue;for(let G=0;G<=3&&(G-1)*256<Q;G++)for(let U=T-G;U<=T+G;U++)for(let q=L-G;q<=L+G;q++)if(Math.max(Math.abs(U-T),Math.abs(q-L))===G)for(let V of m.get(p(U,q))||[]){if(g(V)!==z)continue;let O=Math.hypot(l[V*3]*1-k,l[V*3+2]*.68-M)+dx*Math.abs(b[V]-H);O<Q&&(Q=O,C=V)}if(C<0){let G=d.get(z);if(!G)continue;C=G[Math.floor(I*G.length)]}let D=(Fl(n+B+461845907)-.5)*.9,_=Math.cos(D),P=Math.sin(D),W=c[B]*4,F=c[C]*4,N=i[B]*4;for(let G=0;G<N;G+=4){let U=u[F+G],q=u[F+G+2];u[W+G]=Math.round(_*U+P*q),u[W+G+1]=u[F+G+1],u[W+G+2]=Math.round(_*q-P*U),A[W+G]=A[F+G],f[W+G]=f[F+G],f[W+G+1]=f[F+G+1],f[W+G+2]=f[F+G+2]}E++}return E}var Gl="ISOLA_meadow_codec",mx=843271497,Nl=11,Wc=1<<Nl,Am=1<<23,Uc=64,Pl=Uc+88,px=0,gx=1,vx=11,xx=12,yx=13,wx=14,Ex=24,mm=32,pm=mm+128,gm=pm+64,vm=gm+48,um=vm+8;var dm=e=>e>>>1^-(e&1),bx=255/720,xm=8192,Wl=32768,Bx=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function Oc(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function Vc(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function qc(e,t,n,o,s){let i=Vc(e,t,n,s),a=n-.5-i*o,l=n+.5-i*o,h=a>e[t]?a:e[t],u=l<e[t+1]?l:e[t+1];return h<u?(e[t]=h,e[t+1]=u,!0):(e[t]=a,e[t+1]=l,!1)}var Ix=(e,t)=>e>>t&1&&e>>t+1===0;function Hl(e,t,n,o,s,i,a){let l=new Float64Array(2),h=!1;for(let u=0;u<n;u++){if(Ix(a,u))continue;if(!h){Oc(l,0,e[(t+u)*4+o]),h=!0;continue}let A=e[(t+u)*4+o],f=Vc(l,0,A,i),c=Math.round(f*s+l[0]),m=Math.round(f*s+l[1]);if(A!==c&&(A!==m||m===c)||!qc(l,0,A,s,i))return 0}return 1}function Cx(e,t,n){let o=255;for(let i=0;i<n;i++)e[(t+i)*4]<o&&(o=e[(t+i)*4]);let s=0;for(let i=0;i<n;i++)e[(t+i)*4]===o&&(s|=1<<i);return s}function Sx(e,t,n,o){let{nb:s,cnt:i,pat:a,root:l}=n,h=0,u=0,A=0;for(let c=0;c<s;c++){let m=i[c]=e.res(px,8,i[c]);a[c]=e.res(gx+(m<9?m:9),0,a[c]),h=l[c*3]=e.res(vx,h,l[c*3]),u=l[c*3+1]=e.res(xx,u,l[c*3+1]),A=l[c*3+2]=e.res(yx,A,l[c*3+2])}let f=new Uint32Array(s+1);for(let c=0;c<s;c++)f[c+1]=f[c]+i[c];hm(e,n,o,f,!0),t&&hm(t,n,o,f,!1)}function hm(e,t,n,o,s){let{nb:i,cnt:a,pat:l,phase:h,pos:u,hf:A,col:f}=t,c=e.enc,m=n.w,d=n.cw,g=n.cs,p=[n.step[0],n.step[2],n.step[1]],w=p.map(S=>1/S),b=new Float64Array(24),v=new Float64Array(32),E=new Float64Array(6),B=new Float64Array(3),r=[];for(let S of Object.keys(m)){let R=new Float64Array(256);m[S].forEach((k,M)=>{k&&k.forEach((z,C)=>z.forEach((Q,T)=>{R[(M*4+C)*8+T]=Q}))}),r[S]=R}let y=128,x=128,I=128;for(let S=0;S<i;S++){if(h[S]<xm!==s)continue;let R=o[S],k=a[S],M=l[S],z=M===0&&k===8?0:1,C=r[M],Q=d[M],T=e.res(wx+(k<9?k:9),3,c?Cx(A,R,k):0),L=e.res(Ex+z,5,c?Hl(u,R,k,0,p[0],w[0],T)|Hl(u,R,k,1,p[1],w[1],T)<<1|Hl(u,R,k,2,p[2],w[2],T)<<2:0),H=0,D=0,_=0,P=!1;for(let N=0;N<k;N++){let G=(R+N)*4,U=T>>N&1,q=U&&T>>N+1===0,V=mm+(z*8+(N<7?N:7))*8;if(q)u[G]=e.res(V+6,-H,u[G]),u[G+2]=e.res(V+6,-_,u[G+2]),u[G+1]=e.res(V+6,-D,u[G+1]);else{if(N===0)B[0]=0,B[1]=0,B[2]=0;else if(C){let ee=b[0],ae=b[1],oe=b[2],Z=N*32;for(let $=1;$<N;$++){let me=v[$*4],he=v[$*4+1],ue=v[$*4+2],ve=C[Z+$-1],le=C[Z+8+$-1];ee+=ve*me-le*ue,oe+=ve*ue+le*me,ae+=C[Z+16+$-1]*he+C[Z+24+$-1]*v[$*4+3]}B[0]=ee,B[1]=ae,B[2]=oe}else B[0]=b[(N-1)*3],B[1]=b[(N-1)*3+1],B[2]=b[(N-1)*3+2];for(let ee=0;ee<3;ee++){let ae=G+ee;if(P&&L>>ee&1){let oe=p[ee],Z=e.res(V+3+ee,Vc(E,ee*2,B[ee],w[ee]),c?Vc(E,ee*2,u[ae],w[ee]):0),$=Z*oe+E[ee*2],me=Z*oe+E[ee*2+1],he=Math.round($),ue=Math.round(me);if(he===ue)u[ae]=he;else{let ve=(he+.5-$)/(me-$),le=ve<0?0:ve>=1?7:Math.floor(ve*8);u[ae]=he+e.res(vm+le,0,u[ae]-he)}}else u[ae]=e.res(V+ee,Math.round(B[ee]),u[ae])}}let O=u[G],Y=u[G+1],te=u[G+2];if(b[N*3]=O,b[N*3+1]=Y,b[N*3+2]=te,N){let ee=O-b[0],ae=te-b[2];v[N*4]=ee,v[N*4+1]=Y-b[1],v[N*4+2]=ae,v[N*4+3]=Math.sqrt(ee*ee+ae*ae)}U&&(H+=O,D+=Y,_+=te),!q&&(P?(L&1&&qc(E,0,O,p[0],w[0]),L&2&&qc(E,2,Y,p[1],w[1]),L&4&&qc(E,4,te,p[2],w[2])):(Oc(E,0,O),Oc(E,2,Y),Oc(E,4,te),P=!0))}let W=-1;for(let N=0;N<k;N++){let G=(R+N)*4,U=T>>N&1,q=pm+(z*8+(N<7?N:7))*4,V;if(U&&W>=0)V=e.res(q,W,A[G]);else{let O=-1,Y=-1;for(let ee=N-1;ee>=0;ee--){let ae=A[(R+ee)*4];if(ae>0&&ae<255){O=ee;break}Y<0&&(Y=ee)}let te=O>=0?1:2;if(O<0&&(O=Y),O>=0){let ee=Math.round(A[(R+O)*4]+bx*(b[N*3+1]-b[O*3+1]));ee=ee<0?0:ee>255?255:ee,V=e.res(q+te,ee,A[G])}else V=e.res(q+3,0,A[G])}A[G]=V,U&&W<0&&(W=V)}let F=R*4;for(let N=0;N<k;N++){let G=(R+N)*4,U=z*8+(N<7?N:7),q=gm+U*3,V=Q&&Q[N],O,Y,te;if(N===0)O=x,Y=y,te=I;else if(V){let me=f[F],he=f[F+1],ue=f[F+2],ve=V[0],le=V[1],Me=V[2];Y=me+ve[N-1],O=he+le[N-1],te=ue+Me[N-1];for(let ze=1;ze<N;ze++){let ke=F+ze*4;Y+=ve[ze-1]*(f[ke]-me),O+=le[ze-1]*(f[ke+1]-he),te+=Me[ze-1]*(f[ke+2]-ue)}}else Y=f[G-4],O=f[G-3],te=f[G-2];let ee=e.res(q+1,Math.round(O),f[G+1]),ae=ee-O,oe=g[U],Z=e.res(q,Math.round(Y+oe[0]*ae),f[G]),$=e.res(q+2,Math.round(te+oe[1]*ae),f[G+2]);f[G]=Z,f[G+1]=ee,f[G+2]=$,N===0&&(y=Z,x=ee,I=$)}}}function ym(e){let t=0,n=()=>{let a=0,l=0,h;do h=e[t++],a+=(h&127)*2**l,l+=7;while(h&128);return a},o=new Uint32Array(um*Pl),s=new Uint8Array(um*Wc),i=n();for(let a=0;a<i;a++){let l=n(),h=n(),u=0,A=0;for(let f=0;f<h;f++){u+=n();let c=n();o[l*Pl+u]=c|A<<16,s.fill(u,l*Wc+A,l*Wc+A+c),A+=c}}return{fc:o,lut:s}}var Kc=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,s=o&Wc-1,i=this.lut[t<<Nl|s],a=this.fc[t*Pl+i];if(o=(a&65535)*(o>>>Nl)+s-(a>>>16),o<Am){let u=this.buf;do o=(o<<8|u[this.p++])>>>0;while(o<Am)}if(this.x=o,i<Uc)return n+dm(i);let l=i-Uc,h=l>>2;return n+dm(((4|l&3)<<h|this.raw(h))+Uc-4)}};function wm(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==mx)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),s=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return s.body=8+o,s}function Mx(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function Em(e,t,n,o,s,i=!1){let a=Mx(n.nb,n.nv);for(let l=0;l<n.nb;l++)a.phase[l]=Bx(n.b0+l);return Sx(new Kc(e,o.rans,o.bits),s?new Kc(e,s.rans,s.bits):null,a,t),i&&!s&&fm(a,xm,n.b0,i===!0?65536:i),Qx(a)}var bm={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function Qx(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),s=new Uint8Array(t*4),i=new Uint8Array(t*4);for(let a=0;a<t;a++)n[a*4]=e.root[a*3],n[a*4+1]=e.root[a*3+1],n[a*4+2]=e.root[a*3+2],o[a*2]=e.phase[a],s[a*4]=e.cnt[a],i[a*4]=e.pat[a];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:s.buffer,pattern:i.buffer}}function Ul(e,t,n,o){let s=t instanceof Uint8Array?t:new Uint8Array(t),i=e.body+e.tablesLength+o.a,a={rans:s.subarray(i,i+o.aRans),bits:s.subarray(i+o.aRans,i+o.aRans+o.aBits)},l=null;if(n){let h=n instanceof Uint8Array?n:new Uint8Array(n);l={rans:h.subarray(o.b,o.b+o.bRans),bits:h.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a,b:l}}function Ol(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}function Rx(e){let t={},n=[];for(let[o,[s,i,a]]of Object.entries(bm)){let l=s*i,h=a==="b",u=new Uint8Array((h?e.nb:e.nv)*l);n.push({name:o,dst:u,stride:l,blade:h}),t[o]=u.buffer}return{views:t,put(o,s){let i=e.segments[o];for(let{name:a,dst:l,stride:h,blade:u}of n)l.set(new Uint8Array(s[a]),(u?i.b0:i.v0)*h)}}}var Bm=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function kx(e,t,{workerUrl:n,workers:o=4,twins:s=!1}={}){let i=wm(e),a=i.segments,l=Math.min(a.length,o),h=Rx(i),u=async()=>{let f=ym(Ol(i,e));for(let[c,m]of a.entries()){await new Promise(p=>setTimeout(p,0));let{a:d,b:g}=Ul(i,e,t,m);h.put(c,Em(f,i.params,m,d,g,s))}return{header:i,views:h.views}};if(!n||l<1||typeof Worker>"u")return u();let A=[];try{await new Promise((f,c)=>{let m=0,d=0,g=p=>{if(m>=a.length)return;let w=m++,{a:b,b:v}=Ul(i,e,t,a[w]),E={i:w,seg:a[w],params:i.params,twins:s,a:Bm(b),b:Bm(v)};p.tables||(E.tables=Ol(i,e).slice(),p.tables=!0),p.postMessage(E,[E.a.rans.buffer,E.a.bits.buffer,...E.b?[E.b.rans.buffer,E.b.bits.buffer]:[],...E.tables?[E.tables.buffer]:[]])};for(let p=0;p<l;p++){let w=new Worker(n,{type:"module"});w.onmessage=({data:b})=>{if(b.error){c(new Error("meadow worker: "+b.error));return}try{h.put(b.i,b.views)}catch(v){c(v);return}++d===a.length?f():g(w)},w.onerror=b=>c(b.error||new Error("meadow worker: "+(b.message||"failed to start"))),A.push(w),g(w)}})}catch(f){return console.warn("meadow: decoding on the main thread ("+f.message+")"),u()}finally{for(let f of A)f.terminate()}return{header:i,views:h.views}}var Yc=class{constructor(t,n){this.name=Gl,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[Gl];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let s=performance.now();return kx(o,this.opts.rest,this.opts).then(i=>(this.ms=performance.now()-s,i))})),this.decoded.then(o=>o.views[n.stream])):null}};async function Im(e,t,n,o){let s=new Uint32Array(e.count+1),i=new Uint16Array(e.count),a=0;for(let l=0;l<e.count;l++){l&&!(l&16383)&&await o();let h=e.getX(l);s[l+1]=s[l]+h,i[l]=Math.round(t.getX(l)*65535),(!n||i[l]<32768||i[l]===65535)&&(a+=h)}return{fileStart:s,bph:i,capacity:a}}async function Cm(e,t,n,o,s=!1){let i=e.position,a=e.color,l=e._height4;if(Object.keys(e).length!==3||!i?.normalized||!a?.normalized||!l?.normalized||i.itemSize!==3||a.itemSize!==3||l.itemSize!==4||i.data?.stride!==4||a.data?.stride!==4||i.offset||a.offset||l.isInterleavedBufferAttribute||i.count!==a.count||i.count!==l.count||!(i.array instanceof Int16Array&&a.array instanceof Uint8Array&&l.array instanceof Uint8Array))return null;let h=i.array,u=a.array,A=l.array,f=t.length-1,c=t[f],m=s||c===i.count,d=m?h:new Int16Array(3*c),g=m?u:new Uint8Array(4*c);function p(w,b){let v=3*t[w],E=4*t[w];for(let B=w;B<b;B++){let r=4*t[B+1];for(let y=4*n[B];E<r;y+=4)d[v++]=h[y],d[v++]=h[y+1],d[v++]=h[y+2],g[E++]=u[y],g[E++]=u[y+1],g[E++]=u[y+2],g[E++]=A[y]}}for(let w=0;w<f;w+=8192)w&&await o(),p(w,Math.min(w+8192,f));return{position:new Ne(d.subarray(0,3*c),3,!0),paint(w,b,v){let E=new BA(g.subarray(4*b,4*v),4);w.setAttribute("color",new qn(E,3,0,!0)),w.setAttribute("_height4",new qn(E,1,3,!0))}}}var Tx=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:o,msg:s,transfer:i}=this.queue.shift();this.workersResolve[e]=o,this.workers[e].postMessage(s,i)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let o=this._getIdleWorker();o!==-1?(this._initWorker(o),this.workerStatus|=1<<o,this.workersResolve[o]=n,this.workers[o].postMessage(e,t)):this.queue.push({resolve:n,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},Dx=0,Sm=2,zx=1,Mm=2,_x=0,Lx=1,Fx=10,Hx=0,km=9,Tm=15,Dm=16,zm=22,_m=37,Lm=43,Fm=76,Hm=83,Nm=97,Pm=100,Gm=103,Wm=109,Um=165,Om=166,Nx=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},ci=class{constructor(e,t,n,o){this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=o,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,o=0;for(;this._dataView.getUint8(this._offset)!==t&&o<e;)o++,this._offset++;return o<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,o)}},$E=new Uint8Array([0]),vo=[171,75,84,88,32,50,48,187,13,10,26,10];function Qm(e){return typeof TextDecoder<"u"?new TextDecoder().decode(e):Buffer.from(e).toString("utf8")}function Px(e){let t=new Uint8Array(e.buffer,e.byteOffset,vo.length);if(t[0]!==vo[0]||t[1]!==vo[1]||t[2]!==vo[2]||t[3]!==vo[3]||t[4]!==vo[4]||t[5]!==vo[5]||t[6]!==vo[6]||t[7]!==vo[7]||t[8]!==vo[8]||t[9]!==vo[9]||t[10]!==vo[10]||t[11]!==vo[11])throw new Error("Missing KTX 2.0 identifier.");let n=new Nx,o=17*Uint32Array.BYTES_PER_ELEMENT,s=new ci(e,vo.length,o,!0);n.vkFormat=s._nextUint32(),n.typeSize=s._nextUint32(),n.pixelWidth=s._nextUint32(),n.pixelHeight=s._nextUint32(),n.pixelDepth=s._nextUint32(),n.layerCount=s._nextUint32(),n.faceCount=s._nextUint32();let i=s._nextUint32();n.supercompressionScheme=s._nextUint32();let a=s._nextUint32(),l=s._nextUint32(),h=s._nextUint32(),u=s._nextUint32(),A=s._nextUint64(),f=s._nextUint64(),c=new ci(e,vo.length+o,3*i*8,!0);for(let T=0;T<i;T++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+c._nextUint64(),c._nextUint64()),uncompressedByteLength:c._nextUint64()});let m=new ci(e,a,l,!0),d={vendorId:m._skip(4)._nextUint16(),descriptorType:m._nextUint16(),versionNumber:m._nextUint16(),descriptorBlockSize:m._nextUint16(),colorModel:m._nextUint8(),colorPrimaries:m._nextUint8(),transferFunction:m._nextUint8(),flags:m._nextUint8(),texelBlockDimension:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],bytesPlane:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],samples:[]},g=(d.descriptorBlockSize/4-6)/4;for(let T=0;T<g;T++){let L={bitOffset:m._nextUint16(),bitLength:m._nextUint8(),channelType:m._nextUint8(),samplePosition:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&L.channelType?(L.sampleLower=m._nextInt32(),L.sampleUpper=m._nextInt32()):(L.sampleLower=m._nextUint32(),L.sampleUpper=m._nextUint32()),d.samples[T]=L}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(d);let p=new ci(e,h,u,!0);for(;p._offset<u;){let T=p._nextUint32(),L=p._scan(T),H=Qm(L),D=p._scan(T-L.byteLength);n.keyValue[H]=H.match(/^ktx/i)?Qm(D):D,p._offset%4&&p._skip(4-p._offset%4)}if(f<=0)return n;let w=new ci(e,A,f,!0),b=w._nextUint16(),v=w._nextUint16(),E=w._nextUint32(),B=w._nextUint32(),r=w._nextUint32(),y=w._nextUint32(),x=[];for(let T=0;T<i;T++)x.push({imageFlags:w._nextUint32(),rgbSliceByteOffset:w._nextUint32(),rgbSliceByteLength:w._nextUint32(),alphaSliceByteOffset:w._nextUint32(),alphaSliceByteLength:w._nextUint32()});let I=A+w._offset,S=I+E,R=S+B,k=R+r,M=new Uint8Array(e.buffer,e.byteOffset+I,E),z=new Uint8Array(e.buffer,e.byteOffset+S,B),C=new Uint8Array(e.buffer,e.byteOffset+R,r),Q=new Uint8Array(e.buffer,e.byteOffset+k,y);return n.globalData={endpointCount:b,selectorCount:v,imageDescs:x,endpointsData:M,selectorsData:z,tablesData:C,extendedData:Q},n}var ql,Ar,$l,Vl={env:{emscripten_notify_memory_growth:function(e){$l=new Uint8Array(Ar.exports.memory.buffer)}}},Gx=class{init(){return ql||(ql=typeof fetch<"u"?fetch("data:application/wasm;base64,"+Rm).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,Vl)).then(this._init):WebAssembly.instantiate(Buffer.from(Rm,"base64"),Vl).then(this._init),ql)}_init(e){Ar=e.instance,Vl.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!Ar)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,o=Ar.exports.malloc(n);$l.set(e,o),t=t||Number(Ar.exports.ZSTD_findDecompressedSize(o,n));let s=Ar.exports.malloc(t),i=Ar.exports.ZSTD_decompress(s,t,o,n),a=$l.slice(s,s+i);return Ar.exports.free(o),Ar.exports.free(s),a}},Rm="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",Kl=new WeakMap,Yl=0,jl,Aa=class li extends kA{constructor(t){super(t),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Tx,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return this.workerConfig={astcSupported:await t.hasFeatureAsync("texture-compression-astc"),etc1Supported:await t.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await t.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await t.hasFeatureAsync("texture-compression-bc"),bptcSupported:await t.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await t.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-bc"),bptcSupported:t.hasFeature("texture-compression-bptc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let t=new Li(this.manager);t.setPath(this.transcoderPath),t.setWithCredentials(this.withCredentials);let n=t.loadAsync("basis_transcoder.js"),o=new Li(this.manager);o.setPath(this.transcoderPath),o.setResponseType("arraybuffer"),o.setWithCredentials(this.withCredentials);let s=o.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([n,s]).then(([i,a])=>{let l=li.BasisWorker.toString(),h=["/* constants */","let _EngineFormat = "+JSON.stringify(li.EngineFormat),"let _TranscoderFormat = "+JSON.stringify(li.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(li.BasisFormat),"/* basis_transcoder.js */",i,"/* worker */",l.substring(l.indexOf("{")+1,l.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([h])),this.transcoderBinary=a,this.workerPool.setWorkerCreator(()=>{let u=new Worker(this.workerSourceURL),A=this.transcoderBinary.slice(0);return u.postMessage({type:"init",config:this.workerConfig,transcoderBinary:A},[A]),u})}),Yl>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Yl++}return this.transcoderPending}load(t,n,o,s){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let i=new Li(this.manager);i.setResponseType("arraybuffer"),i.setWithCredentials(this.withCredentials),i.load(t,a=>{if(Kl.has(a))return Kl.get(a).promise.then(n).catch(s);this._createTexture(a).then(l=>n?n(l):null).catch(s)},o,s)}_createTextureFrom(t,n){let{faces:o,width:s,height:i,format:a,type:l,error:h,dfdFlags:u}=t;if(l==="error")return Promise.reject(h);let A;if(n.faceCount===6)A=new QA(o,a,fo);else{let f=o[0].mipmaps;A=n.layerCount>1?new MA(f,s,i,n.layerCount,a,fo):new k0(f,s,i,a,fo)}return A.minFilter=o[0].mipmaps.length===1?Wt:Mi,A.magFilter=Wt,A.generateMipmaps=!1,A.needsUpdate=!0,A.colorSpace=qm(n),A.premultiplyAlpha=!!(u&zx),A}async _createTexture(t,n={}){let o=Px(new Uint8Array(t));if(o.vkFormat!==Hx)return Ux(o);let s=n,i=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:s},[t])).then(a=>this._createTextureFrom(a.data,o));return Kl.set(t,{promise:i}),i}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Yl--,this}};Aa.BasisFormat={ETC1S:0,UASTC_4x4:1};Aa.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16};Aa.EngineFormat={RGBAFormat:Do,RGBA_ASTC_4x4_Format:fA,RGBA_BPTC_Format:AA,RGBA_ETC2_EAC_Format:lA,RGBA_PVRTC_4BPPV1_Format:sA,RGBA_S3TC_DXT5_Format:rA,RGB_ETC1_Format:iA,RGB_ETC2_Format:cA,RGB_PVRTC_4BPPV1_Format:aA,RGBA_S3TC_DXT1_Format:nA};Aa.BasisWorker=function(){let e,t,n,o=_EngineFormat,s=_TranscoderFormat,i=_BasisFormat;self.addEventListener("message",function(d){let g=d.data;switch(g.type){case"init":e=g.config,a(g.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:p,buffers:w,width:b,height:v,hasAlpha:E,format:B,dfdFlags:r}=l(g.buffer);self.postMessage({type:"transcode",id:g.id,faces:p,width:b,height:v,hasAlpha:E,format:B,dfdFlags:r},w)}catch(p){console.error(p),self.postMessage({type:"error",id:g.id,error:p.message})}});break}});function a(d){t=new Promise(g=>{n={wasmBinary:d,onRuntimeInitialized:g},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function l(d){let g=new n.KTX2File(new Uint8Array(d));function p(){g.close(),g.delete()}if(!g.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let w=g.isUASTC()?i.UASTC_4x4:i.ETC1S,b=g.getWidth(),v=g.getHeight(),E=g.getLayers()||1,B=g.getLevels(),r=g.getFaces(),y=g.getHasAlpha(),x=g.getDFDFlags(),{transcoderFormat:I,engineFormat:S}=f(w,b,v,y);if(!b||!v||!B)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!g.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");let R=[],k=[];for(let M=0;M<r;M++){let z=[];for(let C=0;C<B;C++){let Q=[],T,L;for(let D=0;D<E;D++){let _=g.getImageLevelInfo(C,D,M);M===0&&C===0&&D===0&&(_.origWidth%4!==0||_.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),B>1?(T=_.origWidth,L=_.origHeight):(T=_.width,L=_.height);let P=new Uint8Array(g.getImageTranscodedSizeInBytes(C,D,0,I));if(!g.transcodeImage(P,C,D,M,I,0,-1,-1))throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");Q.push(P)}let H=m(Q);z.push({data:H,width:T,height:L}),k.push(H.buffer)}R.push({mipmaps:z,width:b,height:v,format:S})}return p(),{faces:R,buffers:k,width:b,height:v,hasAlpha:y,format:S,dfdFlags:x}}let h=[{if:"astcSupported",basisFormat:[i.UASTC_4x4],transcoderFormat:[s.ASTC_4x4,s.ASTC_4x4],engineFormat:[o.RGBA_ASTC_4x4_Format,o.RGBA_ASTC_4x4_Format],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[i.ETC1S,i.UASTC_4x4],transcoderFormat:[s.BC7_M5,s.BC7_M5],engineFormat:[o.RGBA_BPTC_Format,o.RGBA_BPTC_Format],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[i.ETC1S,i.UASTC_4x4],transcoderFormat:[s.BC1,s.BC3],engineFormat:[o.RGBA_S3TC_DXT1_Format,o.RGBA_S3TC_DXT5_Format],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[i.ETC1S,i.UASTC_4x4],transcoderFormat:[s.ETC1,s.ETC2],engineFormat:[o.RGB_ETC2_Format,o.RGBA_ETC2_EAC_Format],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[i.ETC1S,i.UASTC_4x4],transcoderFormat:[s.ETC1],engineFormat:[o.RGB_ETC1_Format],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[i.ETC1S,i.UASTC_4x4],transcoderFormat:[s.PVRTC1_4_RGB,s.PVRTC1_4_RGBA],engineFormat:[o.RGB_PVRTC_4BPPV1_Format,o.RGBA_PVRTC_4BPPV1_Format],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0}],u=h.sort(function(d,g){return d.priorityETC1S-g.priorityETC1S}),A=h.sort(function(d,g){return d.priorityUASTC-g.priorityUASTC});function f(d,g,p,w){let b,v,E=d===i.ETC1S?u:A;for(let B=0;B<E.length;B++){let r=E[B];if(e[r.if]&&r.basisFormat.includes(d)&&!(w&&r.transcoderFormat.length<2)&&!(r.needsPowerOfTwo&&!(c(g)&&c(p))))return b=r.transcoderFormat[w?1:0],v=r.engineFormat[w?1:0],{transcoderFormat:b,engineFormat:v}}return console.warn("THREE.KTX2Loader: No suitable compressed texture format found. Decoding to RGBA32."),b=s.RGBA32,v=o.RGBAFormat,{transcoderFormat:b,engineFormat:v}}function c(d){return d<=2?!0:(d&d-1)===0&&d!==0}function m(d){if(d.length===1)return d[0];let g=0;for(let b=0;b<d.length;b++){let v=d[b];g+=v.byteLength}let p=new Uint8Array(g),w=0;for(let b=0;b<d.length;b++){let v=d[b];p.set(v,w),w+=v.byteLength}return p}};var Wx=new Set([Do,xr,Ta]),Jl={[Wm]:Do,[Nm]:Do,[_m]:Do,[Lm]:Do,[Gm]:xr,[Hm]:xr,[Dm]:xr,[zm]:xr,[Pm]:Ta,[Fm]:Ta,[Tm]:Ta,[km]:Ta,[Om]:Q0,[Um]:Q0},Xl={[Wm]:Gr,[Nm]:rn,[_m]:fo,[Lm]:fo,[Gm]:Gr,[Hm]:rn,[Dm]:fo,[zm]:fo,[Pm]:Gr,[Fm]:rn,[Tm]:fo,[km]:fo,[Om]:fo,[Um]:fo};async function Ux(e){let{vkFormat:t}=e;if(Jl[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let n;e.supercompressionScheme===Sm&&(jl||(jl=new Promise(async i=>{let a=new Gx;await a.init(),i(a)})),n=await jl);let o=[];for(let i=0;i<e.levels.length;i++){let a=Math.max(1,e.pixelWidth>>i),l=Math.max(1,e.pixelHeight>>i),h=e.pixelDepth?Math.max(1,e.pixelDepth>>i):0,u=e.levels[i],A;if(e.supercompressionScheme===Dx)A=u.levelData;else if(e.supercompressionScheme===Sm)A=n.decode(u.levelData,u.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let f;Xl[t]===Gr?f=new Float32Array(A.buffer,A.byteOffset,A.byteLength/Float32Array.BYTES_PER_ELEMENT):Xl[t]===rn?f=new Uint16Array(A.buffer,A.byteOffset,A.byteLength/Uint16Array.BYTES_PER_ELEMENT):f=A,o.push({data:f,width:a,height:l,depth:h})}let s;if(Wx.has(Jl[t]))s=e.pixelDepth===0?new Ko(o[0].data,e.pixelWidth,e.pixelHeight):new pA(o[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");s=new k0(o,e.pixelWidth,e.pixelHeight)}return s.mipmaps=o,s.type=Xl[t],s.format=Jl[t],s.colorSpace=qm(e),s.needsUpdate=!0,Promise.resolve(s)}function qm(e){let t=e.dataFormatDescriptor[0];return t.colorPrimaries===Lx?t.transferFunction===Mm?mo:uA:t.colorPrimaries===Fx?t.transferFunction===Mm?dA:hA:t.colorPrimaries===_x?yr:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),yr)}var Dr=e=>+(e/1048576).toFixed(1),jc="isola-visit";function Vm(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function Ox(e){let t=new Set,n=0,o={};return e.traverse(s=>{if(!s.isMesh||!s.geometry)return;let i=s.geometry,a=0;for(let h of Object.values(i.attributes)){let u=h.isInterleavedBufferAttribute?h.data:h;t.has(u)||(t.add(u),a+=(h.isInterleavedBufferAttribute?u.stride*u.count:h.count*h.itemSize)*Vm(h))}i.index&&!t.has(i.index)&&(t.add(i.index),a+=i.index.count*Vm(i.index)),n+=a;let l=s.name.replace(/_c\d+(_c\d+)?$/,"")||s.material&&s.material.name||"?";o[l]=(o[l]||0)+a}),{bytes:n,by:o}}function qx(e,t=[]){let n=new Set,o=0,s=[],i=a=>{if(!a||!a.isTexture||a.isRenderTargetTexture||n.has(a)||!a.image)return;n.add(a);let l=a.image,h=l.width||0,u=l.height||0;if(!h||!u)return;let A=h*u*(a.isCompressedTexture?1:4)*(a.generateMipmaps||a.isCompressedTexture&&a.mipmaps&&a.mipmaps.length>1?4/3:1);o+=A,s.push({name:a.name||(l.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:h,h:u,mb:Dr(A)})};e.traverse(a=>{let l=a.material?[].concat(a.material):[];for(let h of l){for(let u of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])i(h[u]);if(h.uniforms)for(let u of Object.values(h.uniforms))i(u&&u.value)}});for(let a of t)i(a);return s.sort((a,l)=>l.mb-a.mb),{bytes:o,list:s}}function Km(e){let{renderer:t,scene:n}=e,o=[],s=!1,i=null;try{let A=localStorage.getItem(jc);(A==="loading"||A==="ready")&&(i="died while "+A),localStorage.setItem(jc,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(jc,"left")}catch{}});let a=null,l=-1e9,h=(A=!0)=>{let f=performance.now();(A||!a||f-l>1e4)&&(a={geo:Ox(n),tex:qx(n,e.extraTextures||[])},l=f);let{geo:c,tex:m}=a,d=(e.targets?e.targets():[]).map(r=>({...r,mb:Dr(r.w*r.h*r.bpp)})),g=+d.reduce((r,y)=>r+y.mb,0).toFixed(1),p=o.slice().sort((r,y)=>r-y),w=p.length?{median:+p[p.length>>1].toFixed(1),p90:+p[Math.floor(p.length*.9)].toFixed(1),n:p.length}:null,b=performance.memory?Dr(performance.memory.usedJSHeapSize):null,v=e.load?e.load():{},E=r=>v[r]===void 0?null:Math.round(v[r]-v.t0),B=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[B.width,B.height],css:[innerWidth,innerHeight],geometryMB:Dr(c.bytes),geometryBy:Object.fromEntries(Object.entries(c.by).sort((r,y)=>y[1]-r[1]).slice(0,12).map(([r,y])=>[r,Dr(y)])),texturesMB:Dr(m.bytes),textures:m.list.slice(0,12),targetsMB:g,targets:d,totalMB:+(Dr(c.bytes)+Dr(m.bytes)+g+(b||0)).toFixed(0),heapMB:b,frame:w,programs:(t.info.programs||[]).length,load:{fetched:E("fetched"),parsed:E("parsed"),meadow:E("meadow"),visited:E("visited"),ready:E("ready"),meadowFetched:E("meadowFetched"),meadowReady:E("meadowReady")},ready:s,lastVisit:i}};window.STATS=()=>h(!0);let u=null;if(e.overlay){u=document.createElement("pre"),u.id="stats",u.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(u);let A=()=>{let f=h(!1),c=f.tier||{};u.textContent=[`${f.build}  ${c.memory?"phone tier":"desktop tier"}${c.touch?" touch":""}  dpr ${f.dpr}  ${f.canvas[0]}x${f.canvas[1]}`,`gpu  geo ${f.geometryMB} + tex ${f.texturesMB} + targets ${f.targetsMB}${f.heapMB!=null?" + heap "+f.heapMB:""} = ${f.totalMB} MB`,`frame ${f.frame?f.frame.median+" ms (p90 "+f.frame.p90+")":"-"}  programs ${f.programs}${c.applied&&c.applied.length?"  ladder "+JSON.stringify(c.applied):""}`,`load  fetch ${f.load.fetched}  parse ${f.load.parsed}  build ${f.load.visited}  ready ${f.load.ready} ms  meadow ${f.load.meadowReady} ms`,f.lastVisit?`last visit: ${f.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(A,1e3),setTimeout(A,100)}return{frame(A){A>0&&A<500&&(o.push(A),o.length>240&&o.shift())},ready(){s=!0;try{localStorage.setItem(jc,"ready")}catch{}},snapshot:h}}function Ym({camera:e,grid:t,eye:n=1.8,pad:o=1.3}){let s={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o};function i(m){let g=m.geometry.attributes.position;m.updateWorldMatrix(!0,!1);let p=new j,w=new pt().setFromObject(m),b={N:112,x0:w.min.x,z0:w.min.z,cw:(w.max.x-w.min.x)/112,ch:(w.max.z-w.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let v=0;v<g.count;v++){p.fromBufferAttribute(g,v).applyMatrix4(m.matrixWorld);let E=Math.min(111,Math.max(0,Math.floor((p.x-b.x0)/b.cw))),r=Math.min(111,Math.max(0,Math.floor((p.z-b.z0)/b.ch)))*112+E;p.y>b.h[r]&&(b.h[r]=p.y)}for(let v=0;v<6;v++){let E=b.h.slice();for(let B=0;B<112;B++)for(let r=0;r<112;r++){let y=B*112+r;if(E[y]>-1e8)continue;let x=-1e9;for(let[I,S]of[[1,0],[-1,0],[0,1],[0,-1]]){let R=r+I,k=B+S;if(R<0||k<0||R>=112||k>=112)continue;let M=E[k*112+R];M>x&&(x=M)}x>-1e8&&(b.h[y]=x)}}for(let v=0;v<12544;v++)b.h[v]<-1e8&&(b.h[v]=0);s.grid=b}function a(m,d){let g=s.grid;if(!g)return 0;let p=(m-g.x0)/g.cw-.5,w=(d-g.z0)/g.ch-.5;if(p<-1||w<-1||p>g.N||w>g.N)return 0;let b=Math.min(g.N-2,Math.max(0,Math.floor(p))),v=Math.min(g.N-2,Math.max(0,Math.floor(w))),E=Math.min(1,Math.max(0,p-b)),B=Math.min(1,Math.max(0,w-v)),r=g.h,y=g.N,x=r[v*y+b]*(1-E)+r[v*y+b+1]*E,I=r[(v+1)*y+b]*(1-E)+r[(v+1)*y+b+1]*E;return x*(1-B)+I*B}let l=new j,h=new j;function u(m,d,g){m.updateWorldMatrix(!0,!1),m.geometry.computeBoundingBox();let p=new j;m.matrixWorld.decompose(new j,new eo,p);let w=m.geometry.boundingBox.clone();w.min.x-=d/p.x,w.max.x+=d/p.x,w.min.y-=d/p.y,w.max.y+=d/p.y,w.min.z-=d/p.z,w.max.z+=d/p.z,s.boxes.push({mat:m.matrixWorld.clone(),inv:m.matrixWorld.clone().invert(),bb:w,tag:g})}function A(m,d){m.updateWorldMatrix(!0,!1);let g=m.geometry.attributes.position,p=new j,w=[],b=0,v=0,E=-1e9;for(let M=0;M<g.count;M+=Math.max(1,Math.floor(g.count/2e3)))p.fromBufferAttribute(g,M).applyMatrix4(m.matrixWorld),w.push([p.x,p.z]),b+=p.x,v+=p.z,E=Math.max(E,p.y);b/=w.length,v/=w.length;let B=0,r=0,y=0;for(let[M,z]of w)B+=(M-b)**2,r+=(M-b)*(z-v),y+=(z-v)**2;let x=.5*Math.atan2(2*r,B-y),I=Math.cos(x),S=Math.sin(x),R=1e9,k=-1e9;for(let[M,z]of w){let C=(M-b)*I+(z-v)*S;R=Math.min(R,C),k=Math.max(k,C)}s.lines.push({ax:b+I*R,az:v+S*R,bx:b+I*k,bz:v+S*k,r:d,top:E+d})}function f(m,d){let g=m.dot(d);g<0&&m.addScaledVector(d,-g)}function c(m){let d=e.position;for(let w of s.boxes){if(l.copy(d).applyMatrix4(w.inv),!w.bb.containsPoint(l))continue;let b=[l.x-w.bb.min.x,w.bb.max.x-l.x,1/0,w.bb.max.y-l.y,l.z-w.bb.min.z,w.bb.max.z-l.z],v=0;for(let E=1;E<6;E++)b[E]<b[v]&&(v=E);v===0?l.x=w.bb.min.x:v===1?l.x=w.bb.max.x:v===3?l.y=w.bb.max.y:v===4?l.z=w.bb.min.z:l.z=w.bb.max.z,d.copy(l.applyMatrix4(w.mat)),m&&(h.set(v===0?-1:v===1?1:0,v===3?1:0,v===4?-1:v===5?1:0).transformDirection(w.mat),f(m,h))}for(let w of s.lines){if(d.y>w.top)continue;let b=w.bx-w.ax,v=w.bz-w.az,E=b*b+v*v||1,B=Math.min(1,Math.max(0,((d.x-w.ax)*b+(d.z-w.az)*v)/E)),r=d.x-(w.ax+B*b),y=d.z-(w.az+B*v),x=Math.hypot(r,y);if(x<w.r){let I=w.r/Math.max(x,1e-4);d.x=w.ax+B*b+r*I,d.z=w.az+B*v+y*I,m&&x>1e-4&&f(m,h.set(r/x,0,y/x))}}let g=s.trunk;if(g&&d.y<g.top){let w=d.x-g.x,b=d.z-g.z,v=Math.hypot(w,b);if(v<g.r){let E=g.r/Math.max(v,1e-4);d.x=g.x+w*E,d.z=g.z+b*E,m&&v>1e-4&&f(m,h.set(w/v,0,b/v))}}let p=Math.max(1.2,a(d.x,d.z)+s.eye);d.y<p&&(d.y=p,m&&m.y<0&&(m.y=0))}return{COLLIDE:s,groundY:a,registerBox:u,registerLine:A,buildGroundGrid:i,collideCamera:c}}function jm({camera:e,controls:t,canvas:n,hud:o,stickEl:s,turnEl:i,collideCamera:a,fov0:l,touchFirst:h,onHeroKey:u,groundY:A=null,locked:f=()=>!1}){let c=o,m=0,d={on:!0,vel:new j,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:l};function g(){let L=new j;e.getWorldDirection(L),d.pitch=Math.asin(Rt.clamp(L.y,-1,1)),d.yaw=Math.atan2(-L.x,-L.z),d.roll=0,d.vel.set(0,0,0),d.lookX=d.lookY=0}let p={f:0,r:0},w=!1;function b(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),w=!0,c.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let v=L=>{L.pointerId===d.dragId&&(d.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",L=>{if(!(f()||!d.on||L.button>1)&&(L.pointerType==="touch"&&b(),!d.drag)){d.drag=!0,d.dragId=L.pointerId,d.lastX=L.clientX,d.lastY=L.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(L.pointerId)}catch{}}}),addEventListener("pointermove",L=>{if(f()||!d.on||!d.drag||L.pointerId!==d.dragId)return;let H=L.pointerType==="touch"?.003:.0016,D=_=>Math.max(-150,Math.min(150,_));d.lookX-=D(L.clientX-d.lastX)*H,d.lookY-=D(L.clientY-d.lastY)*H,d.lastX=L.clientX,d.lastY=L.clientY}),addEventListener("pointerup",v),addEventListener("pointercancel",v),n.addEventListener("lostpointercapture",v),n.addEventListener("contextmenu",L=>{L.preventDefault(),d.drag&&v({pointerId:d.dragId})});let E=s.querySelector(".knob"),B={id:-1,cx:0,cy:0,R:40};function r(L){let H=L.clientX-B.cx,D=L.clientY-B.cy,_=Math.hypot(H,D),P=Math.min(_/B.R,1),W=_>0?H/_:0,F=_>0?D/_:0,N=P<.12?0:(P-.12)/.88;p.r=W*N,p.f=-F*N,E.style.transform=`translate(${(W*P*B.R).toFixed(1)}px, ${(F*P*B.R).toFixed(1)}px)`}function y(L){L&&L.pointerId!==B.id||(B.id=-1,p.f=p.r=0,s.classList.remove("live"),E.style.transform="")}s.addEventListener("pointerdown",L=>{if(f()||B.id>=0)return;b();let H=s.getBoundingClientRect();B.cx=H.left+H.width/2,B.cy=H.top+H.height/2,B.id=L.pointerId,s.classList.add("live");try{s.setPointerCapture(L.pointerId)}catch{}r(L),L.preventDefault()}),s.addEventListener("pointermove",L=>{L.pointerId===B.id&&r(L)}),s.addEventListener("pointerup",y),s.addEventListener("pointercancel",y),s.addEventListener("lostpointercapture",y),h&&b();function x(L){if(f())return;let D=L>0&&Math.abs(d.lookX)+Math.abs(d.lookY)<1e-7&&!T()?1:1-Math.exp(-L*14),_=d.lookX*D,P=d.lookY*D;d.lookX-=_,d.lookY-=P,d.yaw+=_,d.pitch=Rt.clamp(d.pitch+P,-1.25,1.25);let W=d.yaw,F=d.pitch,N=Math.cos(F),G=d.ground&&d.ground.update(e.position,L),U=!!(G&&G.walk),q=U?M.set(-Math.sin(W),0,-Math.cos(W)):M.set(-Math.sin(W)*N,Math.sin(F),-Math.cos(W)*N),V=z.set(Math.cos(W),0,-Math.sin(W)),O=C.set(0,0,0);R.w&&O.add(q),R.s&&O.sub(q),R.d&&O.add(V),R.a&&O.sub(V),(p.f||p.r)&&O.addScaledVector(q,p.f).addScaledVector(V,p.r);let Y=O.lengthSq()>0,te=A?A(e.position.x,e.position.z):0,ee=te>.15?1-Math.min(1,Math.max(0,(e.position.y-te-6)/14)):0,ae=G?G.speed:18,oe=ae+(Math.min(ae,9)-ae)*ee;if(Y){let $=O.length();O.multiplyScalar(oe*Math.min($,1)/$)}let Z=Y?4:6;if(Y&&(m+=L,m>=.65&&c.classList.add("used")),d.vel.lerp(O,1-Math.exp(-L*Z)),!Y&&d.vel.lengthSq()<1e-4&&d.vel.set(0,0,0),e.position.addScaledVector(d.vel,L),U)d.ground.constrain(e.position,d.vel,L);else{e.position.y<1.2&&(e.position.y=1.2,d.vel.y<0&&(d.vel.y=0));let $=e.position.x-14.5,me=e.position.z,he=Math.hypot($,me);he>300&&(e.position.x=14.5+$*300/he,e.position.z=me*300/he)}d.roll=0,e.rotation.set(F,W,0,"YXZ"),U||a(d.vel),t.target.copy(e.position).addScaledVector(q,60)}let I=new Set(["w","a","s","d"]);function S(L){return L instanceof Element&&!!L.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",L=>{if(f()||L.repeat||L.isComposing||L.metaKey||L.ctrlKey||L.altKey||S(L.target))return;let H=L.key.toLowerCase();if(H==="h"){d.ground?.guiding||u();return}I.has(H)&&(R[H]=!0,c.querySelector(`[data-key="${H}"]`).classList.add("held"),L.preventDefault())}),addEventListener("keyup",L=>{let H=L.key.toLowerCase();I.has(H)&&(R[H]=!1,c.querySelector(`[data-key="${H}"]`).classList.remove("held"))});let R={w:!1,a:!1,s:!1,d:!1};function k(){for(let L in R)R[L]=!1;c.querySelectorAll(".held").forEach(L=>L.classList.remove("held")),d.drag=!1,document.body.classList.remove("dragging"),d.lookX=d.lookY=0,d.vel.set(0,0,0),y()}addEventListener("blur",k),addEventListener("focusin",L=>{S(L.target)&&k()}),addEventListener("visibilitychange",()=>{document.hidden&&k()});let M=new j,z=new j,C=new j;function Q(L){if(f()||!(R.w||R.a||R.s||R.d)||(e.getWorldDirection(M),M.y=0,M.lengthSq()<1e-6))return;M.normalize(),z.set(-M.z,0,M.x);let H=Math.max(t.getDistance(),8)*.2*L;C.set(0,0,0),R.w&&C.addScaledVector(M,H),R.s&&C.addScaledVector(M,-H),R.d&&C.addScaledVector(z,H),R.a&&C.addScaledVector(z,-H),e.position.add(C),t.target.add(C);let D=t.target.x-14.5,_=t.target.z,P=Math.hypot(D,_);if(P>260){let W=260/P,F=new j(D*(W-1),0,_*(W-1));t.target.add(F),e.position.add(F)}}function T(){return R.w||R.a||R.s||R.d||!!(p.f||p.r)||d.drag||d.vel.lengthSq()>1e-4||Math.abs(d.lookX)+Math.abs(d.lookY)>1e-4}return{FLY:d,MOVE:p,KEYS:R,syncFromCamera:g,fly:x,walk:Q,releaseMovement:k,enableTouch:b,active:T,get touchActive(){return w}}}function Jm({renderer:e,q:t,touchFirst:n,dev:o,knobs:s,mirrorTarget:i,onDprChange:a,light:l=!1,hooks:h={}}){let u=n||t.get("tier")==="phone"||l;u&&(s.shadow=2048),o&&t.get("shadow")&&(s.shadow=+t.get("shadow"));let A=C=>Math.min(C,l?1:u?1.5:2),f=A(devicePixelRatio),c=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||f,f)):f,m=c(),d=u?2e6:42e5,g=C=>{let Q=innerWidth*innerHeight*C*C;return Q>d?C*Math.sqrt(d/Q):C},p={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:u?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},w=1/0;function b(){e.setDrawingBufferSize(innerWidth,innerHeight,g(m)),a()}function v(C){m=C,b()}let E,B=!1;function r(){clearTimeout(E),B=!1,E=setTimeout(()=>{B=innerWidth>0&&innerHeight>0},100)}function y(){return B?(B=!1,b(),!0):!1}function x(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{f=A(devicePixelRatio),m=Math.min(c(),w),r(),x()},{once:!0})}x();function I(C){let Q=[];if(C.dpr!==void 0){if(C.dpr>=m)return null;let T=w;w=C.dpr,v(Math.min(m,w)),Q.push(()=>{w=T,v(Math.min(c(),w))})}if(C.mirror){let T=i();if(!T)return null;let L=T.width;T.setSize(C.mirror,C.mirror),Q.push(()=>T.setSize(L,L))}if(C.shadow){let T=s.shadow;s.shadow=Math.min(s.shadow||4096,C.shadow),Q.push(()=>{s.shadow=T})}if(C.mirrorHalf){let T=s.mirrorHalf;s.mirrorHalf=!0,Q.push(()=>{s.mirrorHalf=T})}if(C.shadowHold){let T=s.shadowHold;s.shadowHold=!0,Q.push(()=>{s.shadowHold=T})}if(C.kuwHalf&&h.kuwHalf){let T=h.kuwHalf(!0);Q.push(()=>h.kuwHalf(T))}if(C.samples!==void 0&&h.samples){let T=h.samples(C.samples);Q.push(()=>h.samples(T))}if(C.bladeNear!==void 0&&h.bladeNear){let T=h.bladeNear(C.bladeNear);Q.push(()=>h.bladeNear(T))}return p.applied.push(C),console.info("tier: "+JSON.stringify(C)+" (late frames)"),()=>{for(let T of Q)T();p.applied.splice(p.applied.lastIndexOf(C),1),console.info("tier: back from "+JSON.stringify(C))}}let S=2e3,R=1e4;function k(C){return C.sort((Q,T)=>Q-T),C[Math.floor(C.length*.1)]}if(p.on&&typeof requestAnimationFrame=="function"){let C=[],Q=0,T=performance.now(),L=H=>{let D=H-T;T=H,D>0&&D<200&&(C.push(D),Q+=D),Q>=S&&C.length>=30&&(p.period=Math.min(p.period,k(C)),C.length=0,Q=0),!p.readyAt&&performance.now()-p.t0<6e4&&requestAnimationFrame(L)};requestAnimationFrame(H=>{T=H,requestAnimationFrame(L)})}function M(C,Q,T=20){if(C>=200||(p.dts.push(C),p.span+=C,p.span<S||p.dts.length<30))return;let L=p.dts;p.dts=[],p.span=0,p.period=Math.min(p.period,k(L));let H=Math.max(1.5*p.period,T),D=0;for(let P of L)P>H&&D++;if(p.late=D/L.length,p.late>.2){if(p.calm=0,Q-p.lastDown<4e3&&p.lastStepUp<p.lastDown)return;for(;p.step<p.ladder.length;){let P=p.step++,W=I(p.ladder[P]);if(W){p.undo.push({i:P,undo:W}),p.lastDown=Q;break}}return}p.calm=p.late<.02?p.calm+S:0;let _=p.undo[p.undo.length-1];p.calm<R||!_||(p.ups[_.i]||0)>=2||(p.undo.pop(),_.undo(),p.step=_.i,p.ups[_.i]=(p.ups[_.i]||0)+1,p.calm=0,p.lastStepUp=Q)}return{memory:u,light:l,TIER:p,get dpr(){return m},fitDpr:g,applyDpr:v,tierApply:I,tierStep:M,wholeLadder:()=>{for(let C of p.ladder)I(C);p.step=p.ladder.length},requestResize:r,resizeForFrame:y,get resizePending(){return B}}}function Xm(e){let n=new Uint8Array(131072),o=30263;function s(f,c){let m=new Float32Array(f*c);for(let d=0;d<m.length;d++)o=Math.imul(o,1664525)+1013904223>>>0,m[d]=o/4294967296-.5;return(d,g)=>{let p=d*f/256,w=g*c/256,b=Math.floor(p),v=Math.floor(w),E=p-b,B=w-v,r=y=>m[y*f+b]*(1-E)+m[y*f+(b+1)%f]*E;return r(v)*(1-B)+r((v+1)%c)*B}}let i=s(256,256),a=s(108,132),l=s(36,95),h=s(21,18),u=f=>Math.min(255,Math.max(0,Math.round(127.5+255*f)));for(let f=0;f<256;f++)for(let c=0;c<256;c++){let m=2*(f*256+c),d=l(c,f);n[m]=u(.54*i(c,f)+.67*a(c,f)+.38*d),n[m+1]=u(1.08*h(c,f)+.46*d)}let A=new e.DataTexture(n,256,256,e.RGFormat);return A.wrapS=A.wrapT=e.RepeatWrapping,A.minFilter=A.magFilter=e.LinearFilter,A.needsUpdate=!0,A}function $m({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new Er(2,2,{minFilter:Wt,magFilter:Wt,colorSpace:mo,samples:t});o.depthTexture=new Di(2,2),o.depthTexture.type=oA;let s=new za,i=new wA(-1,1,1,-1,0,1),a=new zt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:Xm(Xe)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uRes:{value:new Fe(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});s.add(new Ie(new zo(2,2),a));let l=n,h,u;function A(){let x=l?Wt:On,I={type:rn,minFilter:x,magFilter:x,depthBuffer:!1,generateMipmaps:!1};h?.dispose(),u?.dispose(),h=new Er(2,2,{...I,minFilter:On,magFilter:On}),u=new Er(2,2,I)}A();let f=new zt({glslVersion:R0,uniforms:{tA:{value:null},uStep:{value:new Fe}},vertexShader:`varying vec2 vUv;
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
      }`}),c=new zt({glslVersion:R0,uniforms:{tA:{value:null},uStep:{value:new Fe}},vertexShader:f.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),m=new za,d=new za;m.add(new Ie(new zo(2,2),f)),d.add(new Ie(new zo(2,2),c));let g=(()=>{let x=e.getContext();return!!(x.getExtension("EXT_color_buffer_float")||x.getExtension("EXT_color_buffer_half_float"))})();g||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function p(){let x=e.getPixelRatio(),I=Math.floor(innerWidth*x),S=Math.floor(innerHeight*x);o.setSize(I,S);let R=l?.5:1;h.setSize(Math.ceil(I*R),Math.ceil(S*R)),u.setSize(h.width,h.height),a.uniforms.tDepth.value=o.depthTexture,a.uniforms.uRes.value.set(I,S)}p();function w(x,I,S){a.uniforms.uNear.value=I.near,a.uniforms.uFar.value=I.far,e.setRenderTarget(o),e.render(x,I);let R=g&&!S.kuwLoop&&a.uniforms.uRadius.value===4&&a.uniforms.uMix.value>.001;if(R){let z=f.uniforms;z.tA.value=o.texture,z.uStep.value.set(1/o.width,0),e.setRenderTarget(h),e.render(m,i),c.uniforms.tA.value=h.texture,c.uniforms.uStep.value.set(0,1/h.height),e.setRenderTarget(u),e.render(d,i),a.uniforms.tBox.value=u.texture}let k=a.defines,M=a.uniforms.uCel.value>.001?1:0;(k.FAST!==+R||k.CEL!==M)&&(k.FAST=+R,k.CEL=M,a.needsUpdate=!0),e.setRenderTarget(null),e.render(s,i)}async function b(x,I,S=null){let R=e.getRenderTarget();try{e.setRenderTarget(o);let k=S?e.compileAsync(v(S),I,x):e.compileAsync(x,I),M=g&&Promise.all([m,d].map(C=>e.compileAsync(C,i)));e.setRenderTarget(null),a.defines.FAST=+g;let z=e.compileAsync(s,i);await Promise.all([k,M,z])}finally{e.setRenderTarget(R)}}let v=x=>({traverse:I=>x.forEach(I),traverseVisible(){}});function E(x,I,S){let R=e.getRenderTarget();try{e.setRenderTarget(o),e.compile(v([x]),S,I)}finally{e.setRenderTarget(R)}}function B(x){o.samples!==x&&(o.samples=x,o.dispose())}function r(x){l!==!!x&&(l=!!x,A(),p())}return{material:a,resize:p,render:w,prepare:b,prepareOne:E,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:h.width,h:h.height,bpp:16}],setSamples:B,setKuwaharaHalf:r,get kuwaharaHalf(){return l},get samples(){return o.samples},get target(){return o}}}function Jc(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function Zm(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),s=Math.max(n.y-t.z,0,t.z-n.y-n.w),i=Math.hypot(o,s);return i<=8?1:1-Jc(8,32,i)*(1-Jc(.06,.16,(t.y-.02)/i))}function ep(e,t,n,o){let s=e?.tex?.image,i=e?.uniforms?.uGroundBox?.value;if(!s?.data||!i||t.y>10||t.y<.5)return n;let{width:a,height:l,data:h}=s,u=(t.x-i.x)*a/i.z-1,A=(t.z-i.y)*l/i.w-1;if(!(u>=-.5&&A>=-.5&&u<a-1&&A<l-1))return n;let f=Math.max(0,u),c=Math.max(0,A),m=Math.floor(f),d=Math.floor(c),g=f-m,p=c-d,w=4*(m+d*a)+3,b=w+4*a,v=h[w]+(h[w+4]-h[w])*g,E=h[b]+(h[b+4]-h[b])*g,B=8-(v+(E-v)*p)*(16/255),r=Jc(2.9,6.3,B)*(1-Jc(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*r}var fi=class e extends Ie{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new ki;let o=this,s=n.color!==void 0?new lt(n.color):new lt(8355711),i=n.textureWidth||512,a=n.textureHeight||512,l=n.clipBias||0,h=n.shader||e.ReflectorShader,u=n.multisample!==void 0?n.multisample:4,A=new Ti,f=new j,c=new j,m=new j,d=new tt,g=new j(0,0,-1),p=new vt,w=new j,b=new j,v=new vt,E=new tt,B=new tt,r=this.camera,y=new Er(i,a,{samples:u,type:rn}),x=new tt;this.projectionInverse=x,n.soft&&(y.texture.generateMipmaps=!0,y.texture.minFilter=Mi,y.depthTexture=new Di(i,a));let I=new zt({name:h.name!==void 0?h.name:"unspecified",uniforms:yA.clone(h.uniforms),fragmentShader:h.fragmentShader,vertexShader:h.vertexShader});I.uniforms.tDiffuse.value=y.texture,I.uniforms.color.value=s,I.uniforms.textureMatrix.value=E,this.material=I,this.onBeforeRender=function(S,R,k){if(o.holdAll&&!o.holdDirection||(c.setFromMatrixPosition(o.matrixWorld),m.setFromMatrixPosition(k.matrixWorld),d.extractRotation(o.matrixWorld),f.set(0,0,1),f.applyMatrix4(d),w.subVectors(c,m),w.dot(f)>0))return;if(w.reflect(f).negate(),w.add(c),d.extractRotation(k.matrixWorld),g.set(0,0,-1),g.applyMatrix4(d),g.add(m),b.subVectors(c,g),b.reflect(f).negate(),b.add(c),r.position.copy(w),o.holdAll){r.updateMatrixWorld(),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(B),E.multiply(r.matrixWorldInverse),E.multiply(o.matrixWorld);return}if(r.up.set(0,1,0),r.up.applyMatrix4(d),r.up.reflect(f),r.lookAt(b),r.far=k.far,r.updateMatrixWorld(),r.projectionMatrix.copy(k.projectionMatrix),r.projectionMatrix.elements[8]*=-1,o.margin>1){let L=r.projectionMatrix.elements,H=o.margin;L[0]/=H,L[5]/=H,L[8]/=H,L[9]/=H}{let L=r.projectionMatrix.elements,H=L[14]/(L[10]-1),D=6e4;L[10]=-(D+H)/(D-H),L[14]=-2*D*H/(D-H)}B.copy(r.projectionMatrix),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(r.projectionMatrix),E.multiply(r.matrixWorldInverse),E.multiply(o.matrixWorld),A.setFromNormalAndCoplanarPoint(f,c),A.applyMatrix4(r.matrixWorldInverse),p.set(A.normal.x,A.normal.y,A.normal.z,A.constant);let M=r.projectionMatrix;if(v.x=(Math.sign(p.x)+M.elements[8])/M.elements[0],v.y=(Math.sign(p.y)+M.elements[9])/M.elements[5],v.z=-1,v.w=(1+M.elements[10])/M.elements[14],p.multiplyScalar(2/p.dot(v)),M.elements[2]=p.x,M.elements[6]=p.y,M.elements[10]=p.z+1-l,M.elements[14]=p.w,o.holdTexture)return;x.copy(M).invert(),o.visible=!1;let z=S.getRenderTarget(),C=S.xr.enabled,Q=S.shadowMap.autoUpdate;S.xr.enabled=!1,S.shadowMap.autoUpdate=!1,S.setRenderTarget(y),S.state.buffers.depth.setMask(!0),S.autoClear===!1&&S.clear(),S.render(R,r),S.xr.enabled=C,S.shadowMap.autoUpdate=Q,S.setRenderTarget(z);let T=k.viewport;T!==void 0&&S.state.viewport(T),o.visible=!0},this.getRenderTarget=function(){return y},this.dispose=function(){y.dispose(),o.material.dispose()}}};fi.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function tp(e){let t=null,n=!1,o=!1,s=!1,i=0,a=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(l){return l||(o=s=!1,i=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(s=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),s},begin(l){t||l<i||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(a,t),i=l+(s?75:240)))},end(){n&&(e.endQuery(a),n=!1)}}}function op(e,t,n,o,s=!1){return e&&n>=0&&n<(t?330:s?125:o?63:32)}function np({renderer:e,camera:t,scene:n,memoryTier:o,time:s,shadow:i,boatWaterline:a,sun:l,dev:h=[],ground:u=null,mirror:{MIRROR:A,MIRROR_KEEP:f,LOD:c,knobs:m,applyBladeLod:d,skip:g=[],leaf:p=null,holdFrame:w=null,lods:b=null}}){let v=new fi(new _i(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});v.margin=o?1.12:1;{let Q=e.getContext();!Q.getExtension("EXT_color_buffer_float")&&!Q.getExtension("EXT_color_buffer_half_float")&&(v.getRenderTarget().texture.type=fo)}v.rotation.x=-Math.PI/2,v.position.set(14.5,.02,0);let E=v.material;E.uniforms.uTime=s,Object.assign(E.uniforms,{uShMatrix:i.matrix,uShMap:i.map,uShSize:i.size,uShOn:i.on,uShLite:i.lite}),E.uniforms.uBoatPointCount={value:0},E.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new j)},E.uniforms.uBoatCenter={value:new Fe},a.then(Q=>{Vx(Q).forEach((T,L)=>E.uniforms.uBoatPlanes.value[L].set(...T)),E.uniforms.uBoatCenter.value.set(...Q.center),E.uniforms.uBoatPointCount.value=Q.polygon.length}).catch(Q=>console.error(Q));let B=v.getRenderTarget(),r=tp(e.getContext()),y=-1/0;Object.assign(E.uniforms,{tMirrorDepth:{value:B.depthTexture},uMirrorProjInv:{value:v.projectionInverse},uMirrorRad:{value:new Fe(1,1)},uMirrorSize:{value:new Fe(B.width,B.height)},uSoft:{value:new Fe(.008,1)}}),E.uniforms.uSun=l;let x=Array.from({length:6},()=>new vt(0,0,0,0));E.uniforms.uRip={value:x},E.uniforms.uGlitter={value:new vt(.1,.35,.1,.6)},Object.assign(E.uniforms,{uBoatAxis:Et.axis,uBoatHeave:Et.heave,uBoatRoll:Et.roll,uBoatPitch:Et.pitch}),E.uniforms.uCamF={value:new Fe(0,-1)},E.uniforms.uVfov={value:Rt.degToRad(t.fov)},E.uniforms.uCamPitch={value:0},u&&Object.assign(E.uniforms,u.uniforms,{uBedTile:Qn.bed}),o&&(E.defines=Object.assign(E.defines||{},{CHEAP_WATER:""}));for(let Q of h)E.defines=Object.assign(E.defines||{},{["WDEV_"+Q.toUpperCase()]:""});v.updateMatrixWorld(!0),E.uniforms.uSeaWorldInverse={value:v.matrixWorld.clone().invert()},E.polygonOffset=!1,u&&(E.blending=$f,E.blendSrcAlpha=Zf,E.blendDstAlpha=eA),E.vertexShader=`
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
      radius+=vec2(1.52/${(2*No.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,E.fragmentShader=`
    ${Po}
    ${u?`#define WATER_GROUND
`+aa+PA:""}
    ${N1}
    ${$0}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${js}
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
          const float BOX = ${(2*No.half).toFixed(1)};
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
      if (coast < 4.61 && shoreD > -.62) {



        float wob2 = 0.8 * (vnoise(vWorld.xz * 0.6 + vec2(.17,-.13)*uTime) - 0.5);
        float tide = smoothstep(-.62,-.012,shoreD);
        float shallow = (1. - smoothstep(.3,4.2,coast+wob2)) * tide;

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
        vec3 fw = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
        float ga = floor(atan(fw.z, fw.x) / 0.39269908 + 0.5) * 0.39269908;
        vec2 gn = vec2(cos(ga), sin(ga));
        vec2 g = vec2(dot(rel, vec2(-gn.y, gn.x)), dot(rel, gn));
        vec2 gPx = max(fwidth(g), vec2(1e-5));
        vec3 V = normalize(cameraPosition - vWorld), Ls = normalize(uSun);
        vec3 H = normalize(V + Ls);
        vec2 sl = H.xz / max(H.y, 1e-3);
        float pr = exp(-dot(sl, sl) / (2.0 * uGlitter.x * uGlitter.x)) * smoothstep(0.0, 0.08, Ls.y)
                 * litSun * (1.0 - smoothstep(1200.0, 2400.0, d));
        float glint = 0.0;
        if (pr > 0.003) {
          vec2 cs = exp2(ceil(log2(gPx * vec2(16.0, 4.0))));
          vec2 q = g / cs, id = floor(q) + vec2(0.0, 0.37 * log2(cs.y)), fr = fract(q) - 0.5;
          float h1 = hash(id + 1.7), h2 = hash(id.yx + 5.1), h3 = hash(id * 1.31 + 9.3);
          float ph = fract(uTime * (0.7 + 0.9 * h2) + h3);
          float flash = smoothstep(0.0, 0.10, ph) * (1.0 - smoothstep(0.14, 0.32, ph));
          vec2 dc = fr - (vec2(h2, h3) - 0.5) * 0.4;
          float h4 = hash(id * 0.71 + 23.1), sz = mix(0.55, 1.1, h4);
          float dab = 1.0 - smoothstep(0.10 * sz, 0.38 * sz, length(dc));
          glint = step(h1, pr * uGlitter.y) * flash * dab * mix(0.35, 1.0, h4 * h2);
        }
        col = mix(col, vec3(1.0, 0.95, 0.84), uGlitter.z * pr + uGlitter.w * glint);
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
    }`;{let Q=v.onBeforeRender,T=new po,L=new tt,H=[];v.drawMirror=function(..._){if(m.noMirror)return;let P=m.mirrorHoldMode!=="texture";v.holdAll=S&&P,v.holdDirection=m.mirrorHoldMode==="direction",v.holdTexture=S&&!P;let W=()=>{Q.apply(this,_);let U=v.camera.projectionMatrix.elements;E.uniforms.uMirrorRad.value.set(U[0]/2,U[5]/2),E.uniforms.uMirrorSize.value.set(B.width,B.height)};if(S){(!v.holdAll||v.holdDirection)&&W();return}R.copy(t.matrixWorld),k.copy(t.projectionMatrix),y=performance.now(),b&&b.mirror(),A.value=1;let F=i.lite.value;F&&m.mirrorPlain!==!1&&(i.lite.value=2);let N=f.value;m.mirrorKeep===void 0&&(f.value=ep(u,t.position,N,o));let G=m.mirrorKeep===void 0?Zm(u,t.position):0;d(t,f.value,c.value>=.5,m.lodRangeOff,!0,G),p&&p.mirror();for(let U of g)H.push(U.visible),U.visible=!1;try{W()}finally{A.value=0,i.lite.value=F,f.value=N;for(let U=g.length-1;U>=0;U--)g[U].visible=H.pop();p&&p.main(),b&&b.main(),d(t,1,c.value>=.5,m.lodRangeOff)}};let D=n.onAfterShadows;n.onAfterShadows=function(_,P,W){D&&D.apply(this,arguments),!(W!==t||!v.visible)&&(L.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),T.setFromProjectionMatrix(L),(!v.frustumCulled||T.intersectsObject(v))&&v.drawMirror(_,P,W))},v.onBeforeRender=function(_,P,W){W===t&&r.begin(performance.now())},v.onAfterRender=function(_,P,W){W===t&&r.end()}}v.renderOrder=1,n.add(v);let I=new j,S=!1,R=new tt,k=new tt,M=()=>m.mirrorHold!==void 0&&m.mirrorHold!==null?!!m.mirrorHold:(m.mirrorHalf!==void 0?m.mirrorHalf:o)&&!m.mirrorEveryFrame&&!!(w?w():(z++&1)===1),z=0;function C(Q,T,L=!1,H=null){let D=H?Math.hypot(Q.position.x-H.x,Q.position.z-H.z):1/0,_=L?0:Rt.smoothstep(D,3.2,6.4);T.value=v.position.y=.02+_*(ou(E.uniforms.uTime.value)-.02),v.updateMatrixWorld(),E.uniforms.uSeaWorldInverse.value.copy(v.matrixWorld).invert(),Q.updateWorldMatrix(!0,!1);let P=R.equals(Q.matrixWorld)&&k.equals(Q.projectionMatrix),W=r.update(P),F=performance.now()-y;m.mirrorHold!=null||m.mirrorEveryFrame||m.mirrorHalf===!1?S=M()&&(m.mirrorHold!=null||P):S=op(P,W,F,o,M()),!(S&&m.mirrorHoldMode!=="texture")&&(Q.getWorldDirection(I),v.material.uniforms.uCamPitch.value=Math.min(Math.max(-I.y,0),1),v.material.uniforms.uVfov.value=Rt.degToRad(Q.fov),I.y=0,I.lengthSq()>1e-6&&(I.normalize(),v.material.uniforms.uCamF.value.set(I.x,I.z)))}return{mesh:v,updateCamera:C,ripples:x}}function Vx({polygon:e,center:t}){return e.map(([n,o],s)=>{let[i,a]=e[(s+1)%e.length],l=Math.hypot(i-n,a-o);if(!l)return[0,0,1];let h=(a-o)/l,u=(n-i)/l;return[h,u,h*(n-t[0])+u*(o-t[1])]})}var rp=new Set(["_BROOT","_BMETA","_SROOT","_SMETA","_LEAF_PIVOT","_LEAF_AXIS","_LEAF_SEED"]),Zl={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},en=(e,t)=>!!(e.attributes[t]||e.attributes[t+"q"]||e.userData.treeRows&&t in Zl);function ef(e,t){let n=e.attributes[t];if(n)return n;let o=e.userData.treeRows;if(o&&t in Zl){let l=Zl[t],h=o.rows,u=o.ids,A=(f,c)=>h[u.getX(f)*20+l+c];return{count:u.count,getX:f=>A(f,0),getY:f=>A(f,1),getZ:f=>A(f,2)}}let s=e.attributes[t+"q"],i=e.userData.quantGpu&&e.userData.quantGpu[t];if(!s||!i)return null;let a=(l,h)=>i.c[h]+i.h[h]*s.getComponent(l,h);return{count:s.count,getX:l=>a(l,0),getY:l=>a(l,1),getZ:l=>a(l,2)}}var Xc=new Map;async function ap(e,t,n){let o=e.userData.treeTable,s=e.attributes._tree_id;if(!o||!s)return;let i=Xc.get(o);if(!i){let a=t.getObjectByName(o),l=a&&(a.geometry||a.children[0]?.geometry);if(!l){console.warn("tree table missing: "+o);return}let h=p=>{let w=p==="_BROOT"?"position":p.toLowerCase(),b=l.attributes[w]||l.attributes[w+"q"],v=l.userData.quant&&l.userData.quant[p==="_BROOT"?"POSITION":p]||l.userData.quantGpu&&l.userData.quantGpu[w],E=b.isInterleavedBufferAttribute?b.data.array:b.array,B=E instanceof Int16Array;return{count:b.count,n:b.itemSize,get:(r,y)=>B?v.c[y]+v.h[y]*b.getComponent(r,y):b.getComponent(r,y)}},u=["_BROOT","_BMETA","_SROOT","_SMETA","_LEAF_PIVOT","_LEAF_AXIS","_LEAF_SEED"].map(h),A=u[0].count,f=new Float32Array(A*20);for(let p=0;p<A;p++){n&&!(p%2048)&&await n();let w=p*20;for(let b of u)for(let v=0;v<b.n;v++)f[w++]=b.get(p,v)}let c=1024,m=Math.ceil(A*5/c),d=new Float32Array(c*m*4);d.set(f.subarray(0,Math.min(f.length,c*m*4)));let g=new Ko(d,c,m,Do,Gr);g.magFilter=g.minFilter=On,g.needsUpdate=!0,i={rows:f,tex:g,n:A,uniforms:{uTreeTab:{value:g},uTreeTabW:{value:c}}},Xc.set(o,i),a.visible=!1,a.removeFromParent(),console.info(`tree table ${o}: ${A} records, ${c}x${m} float texels`)}e.userData.treeRows={rows:i.rows,ids:s}}function sp(e,t){let n=e.userData.treeRows&&Xc.get(e.userData.treeTable);if(!n||t.length!==n.n)return!1;let o=n.tex.image.data;for(let s=0;s<n.n;s++)n.rows[s*20+19]=t[s],s*20+19<o.length&&(o[s*20+19]=t[s]);return n.tex.needsUpdate=!0,!0}var ua=e=>e.userData.treeRows?e.userData.treeRows.rows:null;function tf(e){if(e.userData.treeRows)return{__define:"TREE_TAB",...Xc.get(e.userData.treeTable).uniforms};let t=e.userData.quantGpu;if(!t)return null;let n={},o={_broot:"Broot",_bmeta:"Bmeta",_sroot:"Sroot",_smeta:"Smeta",_leaf_pivot:"LeafPivot",_leaf_axis:"LeafAxis",_leaf_seed:"LeafSeed"};for(let[s,i]of Object.entries(o)){let a=t[s];a&&(n["u"+i+"C"]={value:a.c.length===1?a.c[0]:new j(...a.c)},n["u"+i+"H"]={value:a.h.length===1?a.h[0]:new j(...a.h)})}return{__define:"TREE_Q",...n}}var $c=.008333333333333333,of=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function ip(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function lp(){return{remainder:0,trunk:ip(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>ip(.53+.3*of(t),.3+.12*of(t+9),.95+.35*of(t+3),2.2))}}function cp(e,t,n,o){let s=Math.hypot(...t),i=e.drag*s/(1+s*s/36),a=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let l=0;l<2;l++)e.a[l]=i*t[l]-a*e.d[l]-2*e.damping*e.w*e.v[l]-.24*(n?.[l]||0),e.v[l]+=e.a[l]*o,e.d[l]+=e.v[l]*o}function fp(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=$c;)cp(e.trunk,n,null,$c),e.branches.forEach((s,i)=>cp(s,o[i],e.trunk.a,$c)),e.remainder-=$c}var Ai={centers:[[32.04795687668068,15.272394050647152,-2.9930031889886366],[34.04525666965455,13.5469589159488,-2.909783447090909],[30.50718275067227,12.511697835129787,-3.0572012755954545],[28.50988295769841,10.096088646552094,-3.140421017493182],[32.33328541853409,9.751001619612424,-2.9811146544318183],[31.534365501344546,7.737993962464345,-3.0144025511909094]],radii:[[1.4495844681818182,1.8945277778987915,2.2],[1.5729533590909088,1.3044289618319547,2.2],[3.1150644954545457,1.5218337888039473,2.9000000000000004],[2.251482259090909,1.925585610323362,2.9000000000000004],[2.8066422681818177,2.1740482697199246,2.9000000000000004],[.801897790909091,1.0870241348599623,1.2000000000000002]],right:[.999133,0,.04163],depth:[.04163,0,-.999133]};var Ap=`varying vec3 vSnag;
float snagHash(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453); }
float snagNoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(snagHash(i),snagHash(i+vec2(1.,0.)),f.x),mix(snagHash(i+vec2(0.,1.)),snagHash(i+vec2(1.,1.)),f.x),f.y); }
`,up=`
 { vec2 o=vSnag.xz+vec2(.277,.046)*vSnag.y; float r=length(o), y=vSnag.y;
   if(r<.150&&y>-.47&&y<.30){
     vec2 e=o/max(r,1e-4); float on=(1.-smoothstep(.128,.148,r))*smoothstep(-.46,-.30,y);

     float splinter=snagNoise(e*9.+3.)*.6+snagNoise(e*23.)*.4, rim=-.018-.115*splinter*splinter-.030*step(.62,snagNoise(e*15.+7.))+.045*e.y;
     rim=min(rim,-.028+.012*splinter);
     if(y>rim) discard;
     float fibre=snagNoise(vec2(e.x*21.+e.y*17.,y*7.)), fine=snagNoise(vec2(e.x*47.-e.y*39.,y*19.+4.));
     vec3 torn=vec3(.50,.335,.19)*(.62+.46*fibre+.30*fine);
     if(!gl_FrontFacing) diffuseColor.rgb=torn*mix(.10,.92,smoothstep(-.21,-.02,y));
     else {
       float plate=snagNoise(e*5.2+vec2(y*3.1,-y*2.2)), crack=smoothstep(.30,.52,snagNoise(vec2(e.x*7.+e.y*2.3,e.y*7.-e.x*1.7)+vec2(.8*sin(y*13.),y*4.)));
       vec3 bark=uBarkFlat*mix(.48,1.22,crack)*(.72+.42*plate+.34*(fine-.5)+.22*(fibre-.5));
       bark=mix(bark,torn*1.05,smoothstep(-.026,-.006,y-rim+.012*(fine-.5)));
       diffuseColor.rgb=mix(diffuseColor.rgb,bark,on);
     }
   } }
`;function dp({wind:e,collide:t,treeDrop:n,names:o,build:s}){let i=null,a={base:3,height:17,cx:24,cz:3,tmp:new Fe,bbox:null,dynamics:lp(),uTrunk:{value:new Fe},uBranch:{value:Array.from({length:6},()=>new Fe)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Fe},uWidth:{value:12},init(w){this.bbox?this.bbox.union(w):this.bbox=w.clone(),w=this.bbox,this.base=w.min.y,this.height=w.max.y-w.min.y,this.cx=(w.min.x+w.max.x)/2,this.cz=(w.min.z+w.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(w.max.x-w.min.x,w.max.z-w.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(w){let b=e();b.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let v=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let E=Array.from({length:6},(B,r)=>{let y=r*2.39996323;return b.at(this.cx+Math.cos(y)*this.uWidth.value*.3,this.base+this.height*(.42+r*.095),this.cz+Math.sin(y)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});fp(this.dynamics,w,v,E),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((B,r)=>B.fromArray(this.dynamics.branches[r].d))}},l={centers:{value:Ai.centers.map(w=>new j(w[0],w[1]+n,w[2]))},radii:{value:Ai.radii.map(w=>new j(...w))},right:{value:new j(...Ai.right)},depth:{value:new j(...Ai.depth)}},h=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function u(w){if(w&&w.isCompressedTexture){w.userData.bled=!0;return}if(!w||!w.image||w.userData.bled)return;let b=performance.now(),v=w.image.width,E=w.image.height,B=document.createElement("canvas");B.width=v,B.height=E;let r=B.getContext("2d",{willReadFrequently:!0});r.drawImage(w.image,0,0);let y=r.getImageData(0,0,v,E),x=y.data,I=v*E,S=new Float32Array(I),R=0,k=0,M=0,z=0;for(let H=0;H<I;H++){let D=x[H*4],_=x[H*4+1],P=x[H*4+2],W=(Math.max(D,_,P)-Math.min(D,_,P))/255,F=Math.min(Math.max((W-.05)/.07,0),1),N=F*F*(3-2*F);S[H]=N,N>.95&&(R+=D,k+=_,M+=P,z++)}let C=R/Math.max(z,1),Q=k/Math.max(z,1),T=M/Math.max(z,1),L=228;for(let H=0;H<I;H++){let D=S[H],_=H*4;if(D<.5)x[_]=C,x[_+1]=Q,x[_+2]=T;else if(D<1)for(let P=0;P<3;P++)x[_+P]=Math.min(255,Math.max(0,(x[_+P]-(1-D)*L)/D));x[_+3]=Math.round(D*255)}r.putImageData(y,0,0),w.image=B,w.needsUpdate=!0,w.userData.bled=!0,console.info(`leaf atlas: ${z} leaf texels of ${I}, backdrop -> (${C|0},${Q|0},${T|0}), ${(performance.now()-b).toFixed(0)} ms`)}let A={mask:{value:null},box:{value:new vt(0,0,1,1)}};{let w=ca;A.box.value.set(w.x0,w.y0,1/(w.x1-w.x0),1/(w.y1-w.y0)),i=new Promise((b,v)=>new Vn().load("./tree-crown-mask.png?v="+s,E=>{E.minFilter=Wt,E.magFilter=Wt,E.generateMipmaps=!1,E.wrapS=Un,E.wrapT=Un,E.colorSpace=yr,b(E)},void 0,v)).catch(b=>{console.warn("tree-crown-mask.png did not load; the crown keeps every leaf",b);let v=document.createElement("canvas");v.width=v.height=1;let E=v.getContext("2d");E.fillStyle="rgb(255,128,0)",E.fillRect(0,0,1,1);let B=new zi(v);return B.colorSpace=yr,B})}let f=`uniform sampler2D uCrownMask; uniform vec4 uCrownBox; uniform float uLeafKeep; varying float vLightBias;



    vec3 limbCurve(vec3 p) {
      vec3 d=p-vec3(30.8,10.,-3.1);
      float branch=smoothstep(5.2,8.2,p.y);
      float leader=smoothstep(10.8,14.8,p.y);
      float low=1.-smoothstep(8.7,11.8,p.y);
      float reach=dot(d.xz,d.xz);
      float bend=.32*sin(1.04*p.y+.34*d.z)-.18*sin(.81*p.y+.5*d.x);
      float drift=.2*sin(1.4*d.x+.47*p.y);
      vec3 sweep=vec3(bend+.5*leader-d.x*(.11+.2*leader),
         -.036*reach*low+.18*d.x*leader+drift,
         .24*d.x-.15*d.z+.38*sin(.83*p.y));
      return branch*sweep;
    }
    vec2 crownSpread(vec2 pxz, vec2 c) {
      vec2 d = pxz - c;
      float leftness = 1.0 - smoothstep(-2.0, 0.5, pxz.x - c.x);
      return d * 0.18 + vec2(0.0, d.y * 0.35 * leftness);
    }
  `,c=`varying float vGirth; varying vec3 vSnag;
`,m=`
 vSnag = position-vec3(29.601,5.352,-3.012);
#ifdef TREE_TAB
 vGirth = treeRow(4).w > 0.0 ? treeRow(4).w : 1.0;   // (0: no sidecar - thick)
#else
 vGirth = 1.0;
#endif
`,d=`
    vec2 shift=crownSpread(position.xz,uTreeC)*smoothstep(uCrownBox.y+1.,uCrownBox.y+4.5,position.y);


    vec3 cut=position-vec3(29.601,5.352,-3.012);
    if (abs(cut.y)<.53 && cut.x<.22 && abs(cut.z)<.23) {
      vec2 centre=cut.xz+vec2(.277,.046)*cut.y;
      float zone=1.-smoothstep(.101,.146,length(centre));
      float roll=1.-smoothstep(.04,.157,abs(cut.y+.33));
      transformed.xz+=centre*zone*(.41*roll+.086*sin(centre.x*62.+cut.y));
      transformed.y+=zone*smoothstep(-.09,.0,cut.y)*(.016*sin(centre.y*51.)+.008*cos(centre.x*79.));
    }
    transformed.xz+=shift;
    transformed+=limbCurve(position+vec3(shift.x,0.,shift.y));`,g=`
    {
      vec3 drawn = _leaf_pivot; drawn.xz += crownSpread(drawn.xz, uTreeC);
      vec2 cm = clamp((drawn.xy - uCrownBox.xy) * uCrownBox.zw, 0.0, 1.0);



      vec4 cmask = texture2D(uCrownMask, cm);
      float crown = smoothstep(0.10, 0.35, cmask.r);
      vLightBias = cmask.g - 0.5;
      if (_leaf_seed > uLeafKeep * crown) transformed = vec3(0.0, -1.0e4, 0.0);
      transformed.xz+=drawn.xz-_leaf_pivot.xz;
      transformed+=limbCurve(drawn);
    }`;async function p(w,b,v,E=null,B=null){let r=null,y=null;if(w.traverse(ne=>{if(!ne.isMesh)return;let xe=ne.material?.name||"";xe.includes(o.bark)&&en(ne.geometry,"_sroot")?r=ne:xe.includes(o.leaf)&&en(ne.geometry,"_leaf_pivot")&&(y=ne)}),!r||!y||!A.mask.value||!v)return null;let x=ua(r.geometry),I=ua(y.geometry);if(!x||!I)return null;let S=performance.now(),R=A.mask.value.image,k=R.width,M=R.height,z=document.createElement("canvas");z.width=k,z.height=M;let C=z.getContext("2d",{willReadFrequently:!0});C.drawImage(R,0,0);let Q=C.getImageData(0,0,k,M).data,T=A.box.value,L=a.uCentre.value,H=ne=>Math.min(Math.max(ne,0),1),D=(ne,xe)=>{let Ae=H((ne-T.x)*T.z),Qe=H((xe-T.y)*T.w),K=Math.min(k-1,Math.floor(Ae*k)),fe=Math.min(M-1,Math.floor((1-Qe)*M));return Q[(fe*k+K)*4]/255},_=(ne,xe)=>{let Ae=H((ne-T.x)*T.z)*k-.5,Qe=(1-H((xe-T.y)*T.w))*M-.5,K=Math.floor(Ae),fe=Math.floor(Qe),be=Ae-K,Te=Qe-fe,Re=(nt,We)=>Q[(Math.min(M-1,Math.max(0,We))*k+Math.min(k-1,Math.max(0,nt)))*4]/255;return(Re(K,fe)*(1-be)+Re(K+1,fe)*be)*(1-Te)+(Re(K,fe+1)*(1-be)+Re(K+1,fe+1)*be)*Te},P=(ne,xe,Ae)=>{let Qe=H((Ae-ne)/(xe-ne));return Qe*Qe*(3-2*Qe)},W=ne=>ne+(ne-L.x)*.18,F=(ne,xe)=>{let Ae=xe-L.y,Qe=1-P(-2,.5,ne-L.x);return xe+(Ae*.18+Ae*.35*Qe)},N=.25,G=2,U=T.x-1,q=T.y-1,V=L.y-8,O=Math.ceil(18/N),Y=Math.ceil(20/N),te=Math.ceil(16/N),ee=new Uint8Array(O*Y*te),ae=new Uint8Array(ee.length),oe=y.geometry.attributes._tree_id,Z=new Uint32Array(v.n1);for(let ne=0;ne<oe.count;ne+=3)Z[oe.getX(ne)]++;let $=new Uint32Array(v.nu),me=0;for(let ne=0;ne<Z.length;ne++){if(B&&!(ne%2048)&&await B(),!Z[ne]||E&&E(ne))continue;let xe=ne*20,Ae=I[xe+18];if(Ae>b)continue;let Qe=I[xe+12],K=I[xe+13],fe=W(Qe);if(Ae>b*P(.1,.35,D(fe,K)))continue;let be=v.unitOf1[ne],Te=F(Qe,I[xe+14]);be===65535?me+=Z[ne]:$[be]+=Z[ne];let Re=Math.floor((fe-U)/N),nt=Math.floor((K-q)/N),We=Math.floor((Te-V)/N);if(Re>=0&&nt>=0&&We>=0&&Re<O&&nt<Y&&We<te){let et=(We*Y+nt)*O+Re;if(ae[et])continue;ae[et]=1}for(let et=-G;et<=G;et++)for(let de=-G;de<=G;de++)for(let Pe=-G;Pe<=G;Pe++){if(et*et+de*de+Pe*Pe>G*G+1)continue;let Ge=Re+et,rt=nt+de,Ve=We+Pe;Ge<0||rt<0||Ve<0||Ge>=O||rt>=Y||Ve>=te||(ee[(Ve*Y+rt)*O+Ge]|=et*et+de*de+Pe*Pe<2?3:1)}}let he=r.geometry.attributes.position,ue=r.geometry.attributes._tree_id,ve=he.count,le=new Float32Array(v.nu*3),Me=new Int16Array(v.nu).fill(-1);for(let ne=0;ne<ve;ne++){let xe=ue.getX(ne),Ae=v.unitOf0[xe];Ae===65535||v.girth[xe]<=Me[Ae]||(Me[Ae]=v.girth[xe],le[Ae*3]=he.getX(ne),le[Ae*3+1]=he.getY(ne),le[Ae*3+2]=he.getZ(ne))}let ze=(ne,xe,Ae,Qe,K)=>{let fe=Math.abs(x[ne+6])>1;return Math.hypot(Ae-(fe?x[ne+6]:le[xe*3]),Qe-(fe?x[ne+7]:le[xe*3+1]),K-(fe?x[ne+8]:le[xe*3+2]))},ke=new Float32Array(ve),se=new Float32Array(v.nu),pe=new Uint32Array(v.nu),re=new Uint32Array(v.nu),ie=new Uint8Array(v.nu),Ce=new Uint8Array(v.nu),Se=T.y+4.5;for(let ne=0;ne<ve;ne++){B&&ne%8192===0&&await B();let xe=ue.getX(ne),Ae=v.unitOf0[xe];if(Ae===65535)continue;let Qe=xe*20,K=x[Qe+11]>=.5;pe[Ae]++,Ce[Ae]||(Ce[Ae]=1,K&&x[Qe+7]>Se&&_(x[Qe+6],x[Qe+7])<.4&&(ie[Ae]=1));let fe=he.getX(ne),be=he.getY(ne),Te=he.getZ(ne);if(be<Se)continue;let Re=W(fe),nt=F(fe,Te),We=Math.floor((Re-U)/N),et=Math.floor((be-q)/N),de=Math.floor((nt-V)/N),Pe=We>=0&&et>=0&&de>=0&&We<O&&et<Y&&de<te,Ge=Pe?ee[(de*Y+et)*O+We]:0,rt=!Ge,Ve=ke[ne]=ze(Qe,Ae,fe,be,Te);if(Ge>1&&Ve>se[Ae]&&(se[Ae]=Ve),D(Re,be)<.45){re[Ae]++;continue}K&&rt&&re[Ae]++}let Be=new Float32Array(v.nu),Le=new Uint32Array(v.nu).fill(4294967295);for(let ne=0;ne<v.n0;ne++)v.unitOf0[ne]!==65535&&(Le[v.unitOf0[ne]]=ne*20);for(let ne=0;ne<v.nu;ne++){let xe=Le[ne],Ae=v.parent[ne]===65535?4294967295:Le[v.parent[ne]];xe!==4294967295&&Ae!==4294967295&&(Be[ne]=ze(Ae,v.parent[ne],x[xe+6],x[xe+7],x[xe+8]))}return{total:pe,out:re,rootOut:ie,far:ke,leafy:se,on:Be,drawn:$,drawnNone:me,ms:Math.round(performance.now()-S)}}return{Tree:a,TREE_VOLUME:l,CROWN:A,LEAF_CUTOUT:h,LEAF_SHAPE_DECL:f,BARK_DECL:c,BARK_SHAPE:d,LEAF_SHAPE:g,bleedLeafAtlas:u,judgeTwigs:p,BARK_GIRTH:m,ready:()=>i.then(w=>{A.mask.value=w})}}var Oo={NONE:65535,ALL:1,CROSS:2,SECONDARY:4,THICK:8},Zc=["all","cross","off"],hp="cross",Yx=1314017364,jx=288;function mp(e){let t=new DataView(e);if(t.getUint32(0,!0)!==Yx)throw new Error("tree-prune.bin: not a prune file");let n=t.getUint32(8,!0),o=t.getUint32(12,!0),s=t.getUint32(16,!0),i=[0,1,2].map(m=>t.getFloat32(20+4*m,!0)),a=[0,1].map(m=>Array.from({length:8},(d,g)=>{let p=32+m*128+g*16;return[t.getUint32(p,!0),t.getFloat32(p+4,!0),t.getFloat32(p+8,!0),t.getFloat32(p+12,!0)]})),l=jx,h=m=>{let d=new Uint16Array(e,l,m);return l+=2*m,d},u=h(n),A=h(o),f=h(s),c=new Uint8Array(e,l,s);return l+=s,{n0:n,n1:o,nu:s,flat:i,samples:a,unitOf0:u,unitOf1:A,parent:f,flags:c,girth:new Uint8Array(e,l,n)}}function pp(e,t,n){return!e||!t||!n||t.length!==e.n0*20||n.length!==e.n1*20?!1:[t,n].every((o,s)=>e.samples[s].every(([i,a,l,h])=>Math.abs(o[i*20+6]-a)<.002&&Math.abs(o[i*20+7]-l)<.002&&Math.abs(o[i*20+8]-h)<.002))}function Jx(e,t,n,o=.5,s=5){let i=t==="all"?Oo.ALL:t==="cross"?Oo.CROSS:0,a=new Uint8Array(e.nu),l=u=>!!n&&(n.rootOut[u]||n.total[u]>0&&n.out[u]>o*n.total[u])&&(!n.drawn||n.drawn[u]<=s);for(let u=0;u<e.nu;u++)e.flags[u]&Oo.SECONDARY||(a[u]=e.flags[u]&i||l(u)?1:0);let h=new Uint8Array(e.nu);for(let u=0;u<e.nu;u++)!(e.flags[u]&Oo.SECONDARY)&&!a[u]&&e.parent[u]!==Oo.NONE&&(h[e.parent[u]]=1);for(let u=0;u<e.nu;u++)e.flags[u]&Oo.SECONDARY&&(a[u]=l(u)&&!h[u]?1:0);return a}function Xx(e,t,n,o=.3,s=25){if(!t?.far)return n;for(let i=0;i<e.nu;i++){let a=e.parent[i];!n[i]&&a!==Oo.NONE&&t.drawn[i]<=s&&t.on[i]>t.leafy[a]+o&&(n[i]=1)}return n}function $x(e,t,n,o){if(!t?.far)return null;let{far:s,on:i}=t,a=Float32Array.from(t.leafy),l=new Uint8Array(s.length);for(let h=0;h<e.nu;h++){let u=e.parent[h];!n[h]&&u!==Oo.NONE&&t.leafy[h]>0&&i[h]>a[u]&&(a[u]=i[h])}for(let h=0;h<l.length;h++){let u=e.unitOf0[o[h]];u!==Oo.NONE&&s[h]>a[u]+.05&&(l[h]=1)}return l}function nf(e,t,n,o,s=null){let i=e,a=new i.constructor(i.length),l=0,h=A=>{let f=n[t[A]];return f!==Oo.NONE&&o[f]===1},u=A=>s!==null&&s[i[A]]+s[i[A+1]]+s[i[A+2]]>0;for(let A=0;A<i.length;A+=3)!h(i[A])&&!h(i[A+1])&&!h(i[A+2])&&!u(A)&&(a[l++]=i[A],a[l++]=i[A+1],a[l++]=i[A+2]);return a.slice(0,l)}function gp({data:e,bark:t,leaf:n,leafLod:o,leafRows:s,judge:i=()=>null,keepFull:a=!1}){let l=E=>{if(!E.isInterleavedBufferAttribute)return E.array;let B=new E.data.array.constructor(E.count);for(let r=0;r<E.count;r++)B[r]=E.getX(r);return B},h=l(t.geometry.attributes._tree_id),u=n?l(n.geometry.attributes._tree_id):null,A=t.userData.lod,f=t.geometry.index.constructor,c={near:(A?A.near:t.geometry.index).array,far:A&&A.far?A.far.array:null,leaf:n?n.geometry.index.array:null},m={bark:c.near.length/3,barkFar:c.far?c.far.length/3:0,leaf:c.leaf?c.leaf.length/3:0},d=null,g={},p=new Map,w=E=>p.has(E)?p.get(E):p.set(E,i(E)).get(E),b=E=>s[u[E]*20+18];if(a)for(let E of Zc)w(E);function v(E){if(E===d||!c)return g;let B=performance.now();d=E;let r=w(E),y=Xx(e,r,Jx(e,E,r)),x=E==="all"?Oo.ALL:E==="cross"?Oo.CROSS:0,I=$x(e,r,y,h),S=new f(nf(c.near,h,e.unitOf0,y,I),1),R=t.userData.lod;R?(R.near=S,c.far&&(R.far=new f(nf(c.far,h,e.unitOf0,y,I),1)),t.geometry.setIndex(R.on==="far"&&R.far?R.far:R.near)):t.geometry.setIndex(S);let k=0;n&&(n.geometry.setIndex(new n.geometry.index.constructor(nf(c.leaf,u,e.unitOf1,y),1)),k=n.geometry.index.count/3,o&&o.attach(n,b,!0));let M=p.get("off")||r,z=M?M.drawnNone:0,C=z;if(M)for(let D=0;D<e.nu;D++)z+=M.drawn[D],y[D]||(C+=M.drawn[D]);let Q=0,T=0,L=0,H=0;for(let D=0;D<e.nu;D++){if(e.flags[D]&Oo.SECONDARY){H+=y[D];continue}Q++,T+=y[D],y[D]&&!(e.flags[D]&x)&&L++}return Object.assign(g,{mode:E,shoots:Q,shootsDropped:T,judged:L,secondariesDropped:H,bark:[m.bark,S.count/3],barkFar:R&&c.far?[m.barkFar,R.far.count/3]:null,leaf:n?[m.leaf,k]:null,leavesDrawn:M?+(C/Math.max(z,1)).toFixed(3):null,ms:Math.round(performance.now()-B),judgeMs:r?r.ms:0}),a||(c=null),g}return{apply:v,get mode(){return d},out:g,stats:E=>p.get(E)||null}}var e0=8;function vp({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let s=Array.from({length:e0},()=>new vt(0,0,-1e4,0)),i={uPart:{value:s},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new vt(1,1,-1,-1)}},a=-1e9,l=NaN,h=NaN,u=()=>{for(let f of s)f.set(0,0,-1e4,0);a=-1e9};function A(f,c){if(i.uPartNow.value=c,Math.hypot(f.x-l,f.z-h)>2.5&&u(),l=f.x,h=f.z,f.y-e(f.x,f.z)>2.6)s[0].w=0;else{if(c-a>t&&s[0].w>0&&Math.hypot(f.x-s[1].x,f.z-s[1].y)>.05){for(let d=e0-1;d>1;d--)s[d].copy(s[d-1]);s[1].set(f.x,f.z,c,1),a=c}s[0].set(f.x,f.z,c,1)}let m=i.uPartBox.value;m.set(1e9,1e9,-1e9,-1e9);for(let d of s)d.w>0&&c-d.z<o&&(m.x=Math.min(m.x,d.x-n),m.y=Math.min(m.y,d.y-n),m.z=Math.max(m.z,d.x+n),m.w=Math.max(m.w,d.y+n))}return{uniforms:i,update:A,clear:u,on:i.uPartOn}}var xp=(e=.7,t=1.5)=>`
uniform vec4 uPart[${e0}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${e0-1}; i++) {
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
`;function yp({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:s,knobs:i}){let a=new Ot,l={base:new j(-.84,-.242,-.485).normalize(),light:null,t:.5};{let c=new DA("#ffedd2",.55);c.castShadow=!0,c.shadow.mapSize.set(4096,4096);let m=c.shadow.camera;m.left=-No.half,m.right=No.half,m.top=No.half,m.bottom=-No.half,m.near=No.near,m.far=No.far,c.shadow.bias=-8e-5,c.shadow.normalBias=.055;let d=new Da;d.position.set(8,2,0),a.add(d),c.target=d,a.add(c),a.add(new TA("#f4f2e8","#aeb492",.45)),l.light=c,h(.5)}function h(c){l.t=c;let m=(c-.5)*Math.PI*.85,d=l.base.clone().applyAxisAngle(new j(0,1,0),m);t.value.copy(d).negate(),l.light.position.copy(d.multiplyScalar(-420)).add(l.light.target.position)}function u(c){n.value=c?1:0,o.value=c?1:0,c?e.add(a):e.remove(a)}function A(){if(!l.light)return;let c=i.shadow||4096;if(c!==l.light.shadow.mapSize.x){l.light.shadow.mapSize.set(c,c),l.light.shadow.map&&(l.light.shadow.map.dispose(),l.light.shadow.map=null);let m=4096/c;l.light.shadow.bias=-8e-5*m,l.light.shadow.normalBias=.055*m}}function f(){l.light&&(l.light.shadow.map&&(s.map.value=l.light.shadow.map.texture,s.matrix.value.copy(l.light.shadow.matrix),s.size.value.copy(l.light.shadow.mapSize)),s.on.value=a.parent===e&&l.light.shadow.map?1:0)}return{SUN:l,sunRig:a,placeSun:h,setLiveLight:u,updateShadowMapSize:A,updateShadowUniforms:f}}var t0=e=>e.userData.castIndex||e.geometry.index;function wp({renderer:e,light:t,knobs:n}){let o=e.shadowMap,s=o.render,i=e.getContext(),a=new Ot,l=new WeakSet,h=new WeakMap,u=[],A=[],f=[],c=[],m=[],d=[],g=null,p=!0,w=[],b=new Ut,v=new j,E=new tt,B=new j,r=!0,y=null,x=2,I=.1,S=3;function R(N,G,U,q,V=!1){let O=N.geometry;if(!O||N.isInstancedMesh||N.isBatchedMesh||N.isSkinnedMesh||N.morphTargetInfluences||(!O.boundingSphere&&O.attributes.position?.array&&O.computeBoundingSphere(),!O.boundingSphere||!isFinite(O.boundingSphere.radius)||!G.camera.isOrthographicCamera))return null;b.copy(O.boundingSphere).applyMatrix4(N.matrixWorld);let Y=G.camera,te=U*Y.zoom/(Y.right-Y.left),ee=q*Y.zoom/(Y.top-Y.bottom),ae=O.attributes._flower_root&&O.attributes.flowerWind?.normalized,oe=ae||V&&!N.customDepthMaterial?.52:x+I*b.radius,Z,$;if((ae||V)&&O.boundingBox&&!O.boundingBox.isEmpty()){E.multiplyMatrices(G.matrix,N.matrixWorld);let le=E.elements;O.boundingBox.getCenter(v).applyMatrix4(E),O.boundingBox.getSize(B).multiplyScalar(.5),Z=(Math.abs(le[0])*B.x+Math.abs(le[4])*B.y+Math.abs(le[8])*B.z)*U+oe*te,$=(Math.abs(le[1])*B.x+Math.abs(le[5])*B.y+Math.abs(le[9])*B.z)*q+oe*ee}else v.copy(b.center).applyMatrix4(G.matrix),Z=(b.radius+oe)*te,$=(b.radius+oe)*ee;let me=Math.max(0,Math.floor(v.x*U-Z)-S),he=Math.min(U,Math.ceil(v.x*U+Z)+S),ue=Math.max(0,Math.floor(v.y*q-$)-S),ve=Math.min(q,Math.ceil(v.y*q+$)+S);return isFinite(me+ue+he+ve)?he>me&&ve>ue?[me,ue,he,ve]:[0,0,0,0]:null}let k=N=>(N[2]-N[0])*(N[3]-N[1]);function M(N,G){N[0]=Math.min(N[0],G[0]),N[1]=Math.min(N[1],G[1]),N[2]=Math.max(N[2],G[2]),N[3]=Math.max(N[3],G[3])}function z(N,G){if(!w.length)return 0;if(w.length===1)return k(w[0])/(N*G);let U=w[0].slice(),q=0;for(let V of w)M(U,V),q+=k(V);return w.length>1&&k(U)<=q&&(w.length=1,w[0]=U,q=k(U)),q/(N*G)}let C={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},Q=()=>{},T=N=>!!(N.userData.shadowDynamic||N.customDepthMaterial&&!N.userData.shadowStatic||N.isSkinnedMesh||N.morphTargetInfluences||l.has(N));function L(N){u.length=A.length=c.length=m.length=0;let G=t.shadow;m.push(G.mapSize.x,G.mapSize.y);for(let U of G.matrix.elements)m.push(U);N.traverseVisible(U=>{if(!U.castShadow||!(U.isMesh||U.isLine||U.isPoints))return;let q=h.get(U);if(q&&!l.has(U)&&!U.matrixWorld.equals(q.matrix)&&l.add(U),T(U)){c.push(U);return}u.push(U);let V=U.geometry,O=Array.isArray(U.material)?U.material:[U.material];q&&q.index!==t0(U)&&A.push(U),m.push(U,V,V.drawRange.start,V.drawRange.count,U.frustumCulled,U.customDepthMaterial);for(let Y of O)m.push(Y,Y.visible,Y.side,Y.shadowSide,Y.alphaTest,Y.map,Y.alphaMap)}),C.staticCasters=u.length,C.dynamicCasters=c.length}let H=N=>N.isMesh&&!N.isInstancedMesh&&!N.isBatchedMesh&&!Array.isArray(N.material)&&!N.material.displacementMap&&(!N.customDepthMaterial||N.customDepthMaterial.userData.warped);function D(N,G,U){let q=null;for(let V of A){let O=V.userData.lod,Y=h.get(V).index,te=t0(V);if(!H(V)||!O||!O.far||!(Y===O.far&&te===O.near||Y===O.near&&te===O.far))return null;let ee=R(V,N,G,U,!0);if(!ee||!k(ee))return null;q?M(q,ee):q=ee}return q&&k(q)<.5*G*U?q:null}let _=()=>{if(m.length!==d.length)return!0;for(let N=0;N<m.length;N++)if(m[N]!==d[N])return!0;return!1},P=(N,G)=>{let U=new Er(N,G,{minFilter:On,magFilter:On});return U.texture.name="sun.shadowCache",U},W=(N,G)=>{let U=e.info.render,q=U.triangles,V=U.calls;N(),G.tris=U.triangles-q,G.calls=U.calls-V};return o.render=function(N,G,U){let q=n.shadowCache===!1||this.type===jf;if(q&&g&&(g.dispose(),g=null,d.length=0),q||!this.enabled||!this.autoUpdate&&!this.needsUpdate||N.length!==1||N[0]!==t)return s.call(this,N,G,U);let V=t.shadow,O=V.mapSize.x,Y=V.mapSize.y,te=e.getRenderTarget(),ee=e.getActiveCubeFace(),ae=e.getActiveMipmapLevel();if(V.map||(V.map=P(O,Y),V.map.texture.name=t.name+".shadowMap",V.camera.updateProjectionMatrix()),V.updateMatrices(t),(!g||g.width!==O||g.height!==Y)&&(g&&g.dispose(),g=P(O,Y),p=!0,C.reason="size"),L(G),_()&&(p=!0,C.reason=C.reason||"casters"),p||A.length){let ue=p||n.shadowPartial===!1?null:D(V,O,Y);if(ue){let[le,Me,ze,ke]=ue;g.scissor.set(le,Me,ze-le,ke-Me),g.scissorTest=!0;for(let se of u){let pe=H(se)&&R(se,V,O,Y,!0);pe&&(pe[0]>=ze||pe[1]>=ke||pe[2]<=le||pe[3]<=Me)&&f.push(se)}}let ve=V.map;V.map=g;for(let le of c)le.castShadow=!1;for(let le of f)le.castShadow=!1;try{this.needsUpdate=!0,W(()=>s.call(this,N,G,U),C.build)}finally{for(let le of c)le.castShadow=!0;for(let le of f)le.castShadow=!0;f.length=0,V.map=ve,g.scissorTest=!1}for(let le of u){let Me=h.get(le);Me?(Me.matrix.copy(le.matrixWorld),Me.index=t0(le)):h.set(le,{matrix:le.matrixWorld.clone(),index:t0(le)})}d.length=0;for(let le of m)d.push(le);p=!1,C.builds++,C.builtAt=performance.now(),C.lastReason=C.reason||"indices",C.reason="",ue?w.push(ue):r=!0}let oe=r||n.shadowPartial===!1||V.map!==y?1:z(O,Y),Z=oe>.5;y=V.map,C.copied=Z?1:oe,e.setRenderTarget(V.map);let $=e.properties,me=e.state;if(me.setScissorTest(!1),me.bindFramebuffer(i.READ_FRAMEBUFFER,$.get(g).__webglFramebuffer),me.bindFramebuffer(i.DRAW_FRAMEBUFFER,$.get(V.map).__webglFramebuffer),Z)i.blitFramebuffer(0,0,O,Y,0,0,O,Y,i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT,i.NEAREST);else for(let ue of w)i.blitFramebuffer(ue[0],ue[1],ue[2],ue[3],ue[0],ue[1],ue[2],ue[3],i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT,i.NEAREST);me.bindFramebuffer(i.READ_FRAMEBUFFER,null),me.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),w.length=0,r=!1;for(let ue of c){let ve=R(ue,V,O,Y);if(!ve){r=!0;break}k(ve)&&w.push(ve)}a.children=c;let he=e.clear;e.clear=Q;try{this.needsUpdate=!0,W(()=>s.call(this,N,a,U),C.frame)}finally{e.clear=he,a.children=[]}e.setRenderTarget(te,ee,ae),this.needsUpdate=!1},{stats:C,invalidate:(N="invalidate")=>{p=!0,C.reason=N},get cache(){return g}}}function Ep(e,t,n){if(!n.bbox||t.x<=0||!e.isPerspectiveCamera)return!1;let o=e.projectionMatrix.elements;if(!(o[0]>0&&o[5]>0)||o[1]||o[4])return!1;e.updateWorldMatrix(!0,!1);let s=e.matrixWorld.elements,i=s[0]/o[0],a=s[4]/o[5];if(!(-s[8]+i*o[8]+a*o[9]>Math.abs(i)+Math.abs(a)))return!1;let h=0;for(let A of n.uBranch.value)h=Math.max(h,A.length());let u=5+2*n.uTrunk.value.length()+4*h;return s[12]>n.bbox.max.x+u}var bp={type:"change"},rf={type:"start"},Bp={type:"end"},o0=new Ri,Ip=new Ti,Zx=Math.cos(70*Rt.DEG2RAD),n0=class extends mA{constructor(t,n){super(),this.object=t,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Nr.ROTATE,MIDDLE:Nr.DOLLY,RIGHT:Nr.PAN},this.touches={ONE:Pr.ROTATE,TWO:Pr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return l.phi},this.getAzimuthalAngle=function(){return l.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(K){K.addEventListener("keydown",re),this._domElementKeyEvents=K},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",re),this._domElementKeyEvents=null},this.saveState=function(){o.target0.copy(o.target),o.position0.copy(o.object.position),o.zoom0=o.object.zoom},this.reset=function(){o.target.copy(o.target0),o.object.position.copy(o.position0),o.object.zoom=o.zoom0,o.object.updateProjectionMatrix(),o.dispatchEvent(bp),o.update(),i=s.NONE},this.update=(function(){let K=new j,fe=new eo().setFromUnitVectors(t.up,new j(0,1,0)),be=fe.clone().invert(),Te=new j,Re=new eo,nt=new j,We=2*Math.PI;return function(de=null){let Pe=o.object.position;K.copy(Pe).sub(o.target),K.applyQuaternion(fe),l.setFromVector3(K),o.autoRotate&&i===s.NONE&&k(S(de)),o.enableDamping?(l.theta+=h.theta*o.dampingFactor,l.phi+=h.phi*o.dampingFactor):(l.theta+=h.theta,l.phi+=h.phi);let Ge=o.minAzimuthAngle,rt=o.maxAzimuthAngle;isFinite(Ge)&&isFinite(rt)&&(Ge<-Math.PI?Ge+=We:Ge>Math.PI&&(Ge-=We),rt<-Math.PI?rt+=We:rt>Math.PI&&(rt-=We),Ge<=rt?l.theta=Math.max(Ge,Math.min(rt,l.theta)):l.theta=l.theta>(Ge+rt)/2?Math.max(Ge,l.theta):Math.min(rt,l.theta)),l.phi=Math.max(o.minPolarAngle,Math.min(o.maxPolarAngle,l.phi)),l.makeSafe(),o.enableDamping===!0?o.target.addScaledVector(A,o.dampingFactor):o.target.add(A),o.target.sub(o.cursor),o.target.clampLength(o.minTargetRadius,o.maxTargetRadius),o.target.add(o.cursor);let Ve=!1;if(o.zoomToCursor&&r||o.object.isOrthographicCamera)l.radius=D(l.radius);else{let mt=l.radius;l.radius=D(l.radius*u),Ve=mt!=l.radius}if(K.setFromSpherical(l),K.applyQuaternion(be),Pe.copy(o.target).add(K),o.object.lookAt(o.target),o.enableDamping===!0?(h.theta*=1-o.dampingFactor,h.phi*=1-o.dampingFactor,A.multiplyScalar(1-o.dampingFactor)):(h.set(0,0,0),A.set(0,0,0)),o.zoomToCursor&&r){let mt=null;if(o.object.isPerspectiveCamera){let dt=K.length();mt=D(dt*u);let Pt=dt-mt;o.object.position.addScaledVector(E,Pt),o.object.updateMatrixWorld(),Ve=!!Pt}else if(o.object.isOrthographicCamera){let dt=new j(B.x,B.y,0);dt.unproject(o.object);let Pt=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),o.object.updateProjectionMatrix(),Ve=Pt!==o.object.zoom;let At=new j(B.x,B.y,0);At.unproject(o.object),o.object.position.sub(At).add(dt),o.object.updateMatrixWorld(),mt=K.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),o.zoomToCursor=!1;mt!==null&&(this.screenSpacePanning?o.target.set(0,0,-1).transformDirection(o.object.matrix).multiplyScalar(mt).add(o.object.position):(o0.origin.copy(o.object.position),o0.direction.set(0,0,-1).transformDirection(o.object.matrix),Math.abs(o.object.up.dot(o0.direction))<Zx?t.lookAt(o.target):(Ip.setFromNormalAndCoplanarPoint(o.object.up,o.target),o0.intersectPlane(Ip,o.target))))}else if(o.object.isOrthographicCamera){let mt=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),mt!==o.object.zoom&&(o.object.updateProjectionMatrix(),Ve=!0)}return u=1,r=!1,Ve||Te.distanceToSquared(o.object.position)>a||8*(1-Re.dot(o.object.quaternion))>a||nt.distanceToSquared(o.target)>a?(o.dispatchEvent(bp),Te.copy(o.object.position),Re.copy(o.object.quaternion),nt.copy(o.target),!0):!1}})(),this.dispose=function(){o.domElement.removeEventListener("contextmenu",Se),o.domElement.removeEventListener("pointerdown",he),o.domElement.removeEventListener("pointercancel",ve),o.domElement.removeEventListener("wheel",ze),o.domElement.removeEventListener("pointermove",ue),o.domElement.removeEventListener("pointerup",ve),o.domElement.getRootNode().removeEventListener("keydown",se,{capture:!0}),o._domElementKeyEvents!==null&&(o._domElementKeyEvents.removeEventListener("keydown",re),o._domElementKeyEvents=null)};let o=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},i=s.NONE,a=1e-6,l=new z0,h=new z0,u=1,A=new j,f=new Fe,c=new Fe,m=new Fe,d=new Fe,g=new Fe,p=new Fe,w=new Fe,b=new Fe,v=new Fe,E=new j,B=new Fe,r=!1,y=[],x={},I=!1;function S(K){return K!==null?2*Math.PI/60*o.autoRotateSpeed*K:2*Math.PI/60/60*o.autoRotateSpeed}function R(K){let fe=Math.abs(K*.01);return Math.pow(.95,o.zoomSpeed*fe)}function k(K){h.theta-=K}function M(K){h.phi-=K}let z=(function(){let K=new j;return function(be,Te){K.setFromMatrixColumn(Te,0),K.multiplyScalar(-be),A.add(K)}})(),C=(function(){let K=new j;return function(be,Te){o.screenSpacePanning===!0?K.setFromMatrixColumn(Te,1):(K.setFromMatrixColumn(Te,0),K.crossVectors(o.object.up,K)),K.multiplyScalar(be),A.add(K)}})(),Q=(function(){let K=new j;return function(be,Te){let Re=o.domElement;if(o.object.isPerspectiveCamera){let nt=o.object.position;K.copy(nt).sub(o.target);let We=K.length();We*=Math.tan(o.object.fov/2*Math.PI/180),z(2*be*We/Re.clientHeight,o.object.matrix),C(2*Te*We/Re.clientHeight,o.object.matrix)}else o.object.isOrthographicCamera?(z(be*(o.object.right-o.object.left)/o.object.zoom/Re.clientWidth,o.object.matrix),C(Te*(o.object.top-o.object.bottom)/o.object.zoom/Re.clientHeight,o.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),o.enablePan=!1)}})();function T(K){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u/=K:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function L(K){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u*=K:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function H(K,fe){if(!o.zoomToCursor)return;r=!0;let be=o.domElement.getBoundingClientRect(),Te=K-be.left,Re=fe-be.top,nt=be.width,We=be.height;B.x=Te/nt*2-1,B.y=-(Re/We)*2+1,E.set(B.x,B.y,1).unproject(o.object).sub(o.object.position).normalize()}function D(K){return Math.max(o.minDistance,Math.min(o.maxDistance,K))}function _(K){f.set(K.clientX,K.clientY)}function P(K){H(K.clientX,K.clientX),w.set(K.clientX,K.clientY)}function W(K){d.set(K.clientX,K.clientY)}function F(K){c.set(K.clientX,K.clientY),m.subVectors(c,f).multiplyScalar(o.rotateSpeed);let fe=o.domElement;k(2*Math.PI*m.x/fe.clientHeight),M(2*Math.PI*m.y/fe.clientHeight),f.copy(c),o.update()}function N(K){b.set(K.clientX,K.clientY),v.subVectors(b,w),v.y>0?T(R(v.y)):v.y<0&&L(R(v.y)),w.copy(b),o.update()}function G(K){g.set(K.clientX,K.clientY),p.subVectors(g,d).multiplyScalar(o.panSpeed),Q(p.x,p.y),d.copy(g),o.update()}function U(K){H(K.clientX,K.clientY),K.deltaY<0?L(R(K.deltaY)):K.deltaY>0&&T(R(K.deltaY)),o.update()}function q(K){let fe=!1;switch(K.code){case o.keys.UP:K.ctrlKey||K.metaKey||K.shiftKey?M(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):Q(0,o.keyPanSpeed),fe=!0;break;case o.keys.BOTTOM:K.ctrlKey||K.metaKey||K.shiftKey?M(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):Q(0,-o.keyPanSpeed),fe=!0;break;case o.keys.LEFT:K.ctrlKey||K.metaKey||K.shiftKey?k(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):Q(o.keyPanSpeed,0),fe=!0;break;case o.keys.RIGHT:K.ctrlKey||K.metaKey||K.shiftKey?k(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):Q(-o.keyPanSpeed,0),fe=!0;break}fe&&(K.preventDefault(),o.update())}function V(K){if(y.length===1)f.set(K.pageX,K.pageY);else{let fe=Ae(K),be=.5*(K.pageX+fe.x),Te=.5*(K.pageY+fe.y);f.set(be,Te)}}function O(K){if(y.length===1)d.set(K.pageX,K.pageY);else{let fe=Ae(K),be=.5*(K.pageX+fe.x),Te=.5*(K.pageY+fe.y);d.set(be,Te)}}function Y(K){let fe=Ae(K),be=K.pageX-fe.x,Te=K.pageY-fe.y,Re=Math.sqrt(be*be+Te*Te);w.set(0,Re)}function te(K){o.enableZoom&&Y(K),o.enablePan&&O(K)}function ee(K){o.enableZoom&&Y(K),o.enableRotate&&V(K)}function ae(K){if(y.length==1)c.set(K.pageX,K.pageY);else{let be=Ae(K),Te=.5*(K.pageX+be.x),Re=.5*(K.pageY+be.y);c.set(Te,Re)}m.subVectors(c,f).multiplyScalar(o.rotateSpeed);let fe=o.domElement;k(2*Math.PI*m.x/fe.clientHeight),M(2*Math.PI*m.y/fe.clientHeight),f.copy(c)}function oe(K){if(y.length===1)g.set(K.pageX,K.pageY);else{let fe=Ae(K),be=.5*(K.pageX+fe.x),Te=.5*(K.pageY+fe.y);g.set(be,Te)}p.subVectors(g,d).multiplyScalar(o.panSpeed),Q(p.x,p.y),d.copy(g)}function Z(K){let fe=Ae(K),be=K.pageX-fe.x,Te=K.pageY-fe.y,Re=Math.sqrt(be*be+Te*Te);b.set(0,Re),v.set(0,Math.pow(b.y/w.y,o.zoomSpeed)),T(v.y),w.copy(b);let nt=(K.pageX+fe.x)*.5,We=(K.pageY+fe.y)*.5;H(nt,We)}function $(K){o.enableZoom&&Z(K),o.enablePan&&oe(K)}function me(K){o.enableZoom&&Z(K),o.enableRotate&&ae(K)}function he(K){o.enabled!==!1&&(y.length===0&&(o.domElement.setPointerCapture(K.pointerId),o.domElement.addEventListener("pointermove",ue),o.domElement.addEventListener("pointerup",ve)),!ne(K)&&(Be(K),K.pointerType==="touch"?ie(K):le(K)))}function ue(K){o.enabled!==!1&&(K.pointerType==="touch"?Ce(K):Me(K))}function ve(K){switch(Le(K),y.length){case 0:o.domElement.releasePointerCapture(K.pointerId),o.domElement.removeEventListener("pointermove",ue),o.domElement.removeEventListener("pointerup",ve),o.dispatchEvent(Bp),i=s.NONE;break;case 1:let fe=y[0],be=x[fe];ie({pointerId:fe,pageX:be.x,pageY:be.y});break}}function le(K){let fe;switch(K.button){case 0:fe=o.mouseButtons.LEFT;break;case 1:fe=o.mouseButtons.MIDDLE;break;case 2:fe=o.mouseButtons.RIGHT;break;default:fe=-1}switch(fe){case Nr.DOLLY:if(o.enableZoom===!1)return;P(K),i=s.DOLLY;break;case Nr.ROTATE:if(K.ctrlKey||K.metaKey||K.shiftKey){if(o.enablePan===!1)return;W(K),i=s.PAN}else{if(o.enableRotate===!1)return;_(K),i=s.ROTATE}break;case Nr.PAN:if(K.ctrlKey||K.metaKey||K.shiftKey){if(o.enableRotate===!1)return;_(K),i=s.ROTATE}else{if(o.enablePan===!1)return;W(K),i=s.PAN}break;default:i=s.NONE}i!==s.NONE&&o.dispatchEvent(rf)}function Me(K){switch(i){case s.ROTATE:if(o.enableRotate===!1)return;F(K);break;case s.DOLLY:if(o.enableZoom===!1)return;N(K);break;case s.PAN:if(o.enablePan===!1)return;G(K);break}}function ze(K){o.enabled===!1||o.enableZoom===!1||i!==s.NONE||(K.preventDefault(),o.dispatchEvent(rf),U(ke(K)),o.dispatchEvent(Bp))}function ke(K){let fe=K.deltaMode,be={clientX:K.clientX,clientY:K.clientY,deltaY:K.deltaY};switch(fe){case 1:be.deltaY*=16;break;case 2:be.deltaY*=100;break}return K.ctrlKey&&!I&&(be.deltaY*=10),be}function se(K){K.key==="Control"&&(I=!0,o.domElement.getRootNode().addEventListener("keyup",pe,{passive:!0,capture:!0}))}function pe(K){K.key==="Control"&&(I=!1,o.domElement.getRootNode().removeEventListener("keyup",pe,{passive:!0,capture:!0}))}function re(K){o.enabled===!1||o.enablePan===!1||q(K)}function ie(K){switch(xe(K),y.length){case 1:switch(o.touches.ONE){case Pr.ROTATE:if(o.enableRotate===!1)return;V(K),i=s.TOUCH_ROTATE;break;case Pr.PAN:if(o.enablePan===!1)return;O(K),i=s.TOUCH_PAN;break;default:i=s.NONE}break;case 2:switch(o.touches.TWO){case Pr.DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;te(K),i=s.TOUCH_DOLLY_PAN;break;case Pr.DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;ee(K),i=s.TOUCH_DOLLY_ROTATE;break;default:i=s.NONE}break;default:i=s.NONE}i!==s.NONE&&o.dispatchEvent(rf)}function Ce(K){switch(xe(K),i){case s.TOUCH_ROTATE:if(o.enableRotate===!1)return;ae(K),o.update();break;case s.TOUCH_PAN:if(o.enablePan===!1)return;oe(K),o.update();break;case s.TOUCH_DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;$(K),o.update();break;case s.TOUCH_DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;me(K),o.update();break;default:i=s.NONE}}function Se(K){o.enabled!==!1&&K.preventDefault()}function Be(K){y.push(K.pointerId)}function Le(K){delete x[K.pointerId];for(let fe=0;fe<y.length;fe++)if(y[fe]==K.pointerId){y.splice(fe,1);return}}function ne(K){for(let fe=0;fe<y.length;fe++)if(y[fe]==K.pointerId)return!0;return!1}function xe(K){let fe=x[K.pointerId];fe===void 0&&(fe=new Fe,x[K.pointerId]=fe),fe.set(K.pageX,K.pageY)}function Ae(K){let fe=K.pointerId===y[0]?y[1]:y[0];return x[fe]}o.domElement.addEventListener("contextmenu",Se),o.domElement.addEventListener("pointerdown",he),o.domElement.addEventListener("pointercancel",ve),o.domElement.addEventListener("wheel",ze,{passive:!1}),o.domElement.getRootNode().addEventListener("keydown",se,{passive:!0,capture:!0}),this.update()}};var e5=18/36;function r0(e){return 2*Math.atan(e5/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(r0(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var af=-.135;function t5(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(af+t*(-.2068-af))*n}var Cp=.122,G6={w:3840,h:1600,ax:3840*(.5-af),ay:1600*(.5+Cp)};function Sp({canvas:e}){let t=new ki(r0(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:Cp};function o(){t.setViewOffset(innerWidth,innerHeight,t5(innerWidth/innerHeight)*innerWidth,-n.shift*innerHeight,innerWidth,innerHeight)}o();let s=new j(3,4.45,120),i=new j(8,4.45,0);t.position.copy(s);let a=new n0(t,e);a.target.copy(i),a.enableDamping=!0,a.dampingFactor=.06,a.minDistance=6,a.maxDistance=320,a.maxPolarAngle=Math.PI*.495;let l=null,h=()=>{};function u(g){l=g.FLY,h=()=>g.syncFromCamera()}function A(g,p,w,b,v,E){return t.position.set(g,p,w),t.lookAt(b,v,E),h(),{eye:t.position.toArray(),yaw:l.yaw,pitch:l.pitch}}function f(g){if(l.on=g==="fly",l.on)a.update(),h(),a.enabled=!1;else{let w=new j;t.getWorldDirection(w),a.target.copy(t.position).addScaledVector(w,60),t.rotation.z=0,t.fov=l.fov0,o(),a.enabled=!0,a.update()}let p=document.getElementById("c-cam");p&&p.value!==g&&(p.value=g)}function c(){a.enabled=!1,t.position.copy(s),a.target.copy(i),t.up.set(0,1,0),t.lookAt(i),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=l.fov0=r0(t.aspect),o(),t.updateProjectionMatrix(),l.on=!0,h();let g=document.getElementById("c-cam");g&&(g.value="fly")}let m=1.33;function d(){c(),t.position.lerpVectors(i,s,m),a.target.copy(i)}return{camera:t,controls:a,heroFov:r0,HORIZON:n,applyHorizon:o,HERO_POS:s,HERO_TARGET:i,DEFAULT_PULLBACK:m,LOOKAT:A,setCamMode:f,restoreHero:c,restoreDefault:d,bindFly:u}}var xo=.008333333333333333,o5=xo*xo,sf=Math.exp(-.7*xo),n5=28,ui=class{constructor({nx:t,ny:n,positions:o,pins:s}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let u of s)this.inv[u]=0;this.pins=s;let i=[];this.accumulator=0,this.time=0;let a=(u,A,f)=>{let c=Math.hypot(...[0,1,2].map(m=>o[u*3+m]-o[A*3+m]));i.push({a:u,b:A,length:c,compliance:f})};for(let u=0;u<n;u++)for(let A=0;A<t;A++){let f=u*t+A;A+1<t&&a(f,f+1,1e-8),u+1<n&&a(f,f+t,1e-8),A+1<t&&u+1<n&&(a(f,f+t+1,5e-8),a(f+1,f+t,5e-8)),A+2<t&&a(f,f+2,2e-4),u+2<n&&a(f,f+2*t,2e-4)}let l=i.filter(u=>this.inv[u.a]+this.inv[u.b]>0),h=l.length;this.ends=new Int32Array(h*2),this.length=new Float64Array(h),this.alpha=new Float64Array(h),this.lambda=new Float64Array(h),this.share=new Float64Array(h),this.give=new Float64Array(h*2),l.forEach((u,A)=>{this.give[A*2]=this.inv[u.a],this.give[A*2+1]=this.inv[u.b],this.ends[A*2]=u.a*3,this.ends[A*2+1]=u.b*3,this.length[A]=u.length,this.alpha[A]=u.compliance/o5,this.share[A]=1/(this.inv[u.a]+this.inv[u.b]+this.alpha[A])}),this.taut=i.filter(u=>u.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let u=0;u<this.inv.length;u++){let A=s[0],f=1/0;for(let c of s){let m=Math.hypot(...[0,1,2].map(d=>o[u*3+d]-o[c*3+d]));m<f&&(f=m,A=c)}this.tetherPin[u]=A*3,this.tetherLength[u]=f*1.015}}step(t,n,o=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=xo;)this.substep(n,o),this.accumulator-=xo}substep(t,n){let{x:o,previous:s,velocity:i,inv:a,rest:l,nx:h,ny:u}=this,A=a.length;s.set(o),this.time+=xo;let f=this.time*2.6,c=this.time*4.3;for(let r=0,y=0,x=0;r<A;r++,++x===h&&(x=0,y++)){let I=r*3;if(!a[r]){o[I]=l[I],o[I+1]=l[I+1],o[I+2]=l[I+2],i[I]=i[I+1]=i[I+2]=0;continue}let S=x>0?I-3:I,R=x+1<h?I+3:I,k=y>0?I-3*h:I,M=y+1<u?I+3*h:I,z=s[R]-s[S],C=s[R+1]-s[S+1],Q=s[R+2]-s[S+2],T=s[M]-s[k],L=s[M+1]-s[k+1],H=s[M+2]-s[k+2],D=C*H-Q*L,_=Q*T-z*H,P=z*L-C*T,W=Math.sqrt(D*D+_*_+P*P)||1;D/=W,_/=W,P/=W;let F=t(s[I],s[I+1],s[I+2]),N=F[0],G=F[1],U=N-i[I],q=-i[I+1],V=G-i[I+2],O=U*D+q*_+V*P,Y=Math.sqrt(N*N+G*G),te=Math.max(0,Math.min(1,(3.5-Y)/1.5)),ee=1+3*te*te*(3-2*te),ae=l[I]*.72+l[I+2]*.61,oe=te*Math.min(1.3,Y*1.35)*(.72*Math.sin(f+ae+l[I+1]*.65)+.28*Math.sin(c+ae*1.7-l[I+1]*1.2)),Z=O+oe,$=Math.max(-28,Math.min(28,1.05*ee*Z*Math.abs(Z))),me=(.06+.18*Math.min(10,Math.sqrt(U*U+q*q+V*V)))*(1+1.8*te);i[I]=(i[I]+($*D+me*(U-O*D))*xo)*sf,i[I+1]=(i[I+1]+($*_+me*(q-O*_)-9.81)*xo)*sf,i[I+2]=(i[I+2]+($*P+me*(V-O*P))*xo)*sf,o[I]+=i[I]*xo,o[I+1]+=i[I+1]*xo,o[I+2]+=i[I+2]*xo}let{ends:m,give:d,length:g,alpha:p,lambda:w,share:b,tetherPin:v,tetherLength:E}=this,B=g.length;w.fill(0);for(let r=0;r<n5;r++){for(let y=0;y<B;y++){let x=m[y*2],I=m[y*2+1],S=o[I]-o[x],R=o[I+1]-o[x+1],k=o[I+2]-o[x+2],M=Math.sqrt(S*S+R*R+k*k)||1e-9,z=(g[y]-M-p[y]*w[y])*b[y];w[y]+=z;let C=z/M,Q=d[y*2]*C,T=d[y*2+1]*C;o[x]-=Q*S,o[x+1]-=Q*R,o[x+2]-=Q*k,o[I]+=T*S,o[I+1]+=T*R,o[I+2]+=T*k}for(let y=0;y<A;y++)if(a[y]){let x=y*3,I=v[y],S=E[y],R=o[x]-l[I],k=o[x+1]-l[I+1],M=o[x+2]-l[I+2],z=R*R+k*k+M*M;if(z>S*S){let C=S/Math.sqrt(z);o[x]=l[I]+R*C,o[x+1]=l[I+1]+k*C,o[x+2]=l[I+2]+M*C}o[x+1]<n&&(o[x+1]=n)}}for(let r=0;r<A;r++)if(a[r]){let y=r*3;i[y]=(o[y]-s[y])/xo,i[y+1]=(o[y+1]-s[y+1])/xo,i[y+2]=(o[y+2]-s[y+2])/xo}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function Mp(e,t){let n=new Map,o=[],s=new Float64Array(e.length);for(let i=0;i<t.length;i+=3){let[a,l,h]=[t[i]*3,t[i+1]*3,t[i+2]*3],u=(f,c,m)=>e[f+m]-e[c+m],A=[0,1,2].map(f=>{let c=(f+1)%3,m=(f+2)%3;return u(h,l,c)*u(a,l,m)-u(h,l,m)*u(a,l,c)});for(let f of[a,l,h])for(let c=0;c<3;c++)s[f+c]+=A[c]}for(let i=0;i<s.length;i+=3){let a=1/(Math.hypot(s[i],s[i+1],s[i+2])||1);s[i]*=a,s[i+1]*=a,s[i+2]*=a}for(let i=0;i<e.length/3;i++){let a=Math.round(e[i*3]*2e4)+","+Math.round(e[i*3+1]*2e4)+","+Math.round(e[i*3+2]*2e4),l=n.get(a);if(!l){n.set(a,[[i]]);continue}let h=l.find(([u])=>s[u*3]*s[i*3]+s[u*3+1]*s[i*3+1]+s[u*3+2]*s[i*3+2]>.15);h?h.push(i):l.push([i])}for(let i of n.values())for(let a of i)a.length>1&&o.push(a.length,...a);return Int32Array.from(o)}function Qp(e,t){for(let n=0;n<t.length;n+=t[n]+1){let o=0,s=0,i=0,a=n+1+t[n];for(let h=n+1;h<a;h++){let u=t[h]*3;o+=e[u],s+=e[u+1],i+=e[u+2]}let l=1/(Math.sqrt(o*o+s*s+i*i)||1);o*=l,s*=l,i*=l;for(let h=n+1;h<a;h++){let u=t[h]*3;e[u]=o,e[u+1]=s,e[u+2]=i}}}function r5(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),s=new Int32Array(4*o.length),i=new Float64Array(s.length),a=new Float64Array(o.length);for(let l=0;l<o.length;l++){let h=n[l];o[l]=h.id,a[l]=h.blend,s.set(h.keys,l*4),i.set(h.weights,l*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:s,weights:i,blend:a}})}var a5=1/30;function Rp(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let s=this.bind(o);for(;!s.next().done;);},async prepare(o,s){let i=this.bind(o),a=performance.now();for(;!i.next().done;)performance.now()-a<4||(await s(),a=performance.now())},*bind(o){let s=o.geometry,i=s.attributes.position,a=Float32Array.from(i.array),l=i.count;o.updateWorldMatrix(!0,!1);for(let C=0;C<l;C++)a[C*3+1]=-i.getZ(C),a[C*3+2]=i.getY(C);let h=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),u=new e.Vector3(1,0,0).transformDirection(h),A=new e.Vector3(u.z,0,-u.x),f=C=>.208+.12*C*C,c=new Uint8Array(l),m=Int32Array.from({length:l},(C,Q)=>Q),d=C=>{for(;m[C]!==C;)m[C]=m[m[C]],C=m[C];return C},g=(C,Q)=>{c[C]&&c[Q]&&(m[d(C)]=d(Q))},p=new Map;for(let C=0;C<l;C++){C%2048||(yield);let Q=a[C*3],T=a[C*3+2];if(c[C]=Math.abs(Q)<.858&&T<f(Q)-.012,!c[C])continue;let L=Q>.704?1:0,H=Math.round(Q*1e4),D=Math.round(a[C*3+1]*1e4),_=Math.round(T*1e4),P=Math.abs(H)<5e4&&Math.abs(D)<5e4&&Math.abs(_)<5e4?(((H+5e4)*100001+(D+5e4))*100001+(_+5e4))*2+L:`${H},${D},${_},${L}`;p.has(P)?g(C,p.get(P)):p.set(P,C)}let w=s.index?.array||Uint32Array.from({length:l},(C,Q)=>Q);for(let C=0;C<w.length;C+=3)for(let Q=0;Q<3;Q++){!Q&&!(C%6144)&&(yield);let T=w[C+Q],L=w[C+(Q+1)%3];a[T*3]>.704==a[L*3]>.704&&g(T,L)}let b=new Map;for(let C=0;C<l;C++){if(C%4096||(yield),!c[C])continue;let Q=d(C);b.has(Q)||b.set(Q,[]),b.get(Q).push(C)}let v=[...b.values()].filter(C=>C.length>150),E=.004,B=.003,r=new Map,y=new Uint8Array(l),x=(C,Q,T)=>Math.abs(C)<5e4&&Math.abs(Q)<5e4&&Math.abs(T)<5e4?((C+5e4)*100001+(Q+5e4))*100001+(T+5e4):`${C},${Q},${T}`,I=0;for(let C=0;C<v.length;C++)for(let Q of v[C]){I++%1024||(yield),y[Q]=1;let T=x(Math.floor(a[Q*3]/E),Math.floor(a[Q*3+1]/E),Math.floor(a[Q*3+2]/E));r.has(T)||r.set(T,[]),r.get(T).push({id:Q,garment:C})}for(let C=0;C<l;C++)if(c[C]&&!y[C]){I++%384||(yield);let Q=a[C*3],T=a[C*3+1],L=a[C*3+2],H=Math.floor(Q/E),D=Math.floor(T/E),_=Math.floor(L/E),P=-1,W=B*B;for(let F=-1;F<=1;F++)for(let N=-1;N<=1;N++)for(let G=-1;G<=1;G++)for(let U of r.get(x(H+F,D+N,_+G))||[]){let q=U.id*3,V=Q-a[q],O=T-a[q+1],Y=L-a[q+2],te=V*V+O*O+Y*Y;te<W&&(W=te,P=U.garment)}P>=0&&v[P].push(C)}yield,El(o),s.computeBoundingSphere(),o.boundingSphere=s.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let S=new Int8Array(l).fill(-1);v.forEach((C,Q)=>{for(let T of C)S[T]=Q});let R=this.line=R1(s,C=>S[C]>=0);s.index&&s.setIndex(R.thin(s.index)),this.position=s.attributes.position,this.normal=s.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let k=[];for(let C of v){let Q=1/0,T=-1/0,L=1/0;for(let U of C)Q=Math.min(Q,a[U*3]),T=Math.max(T,a[U*3]),L=Math.min(L,a[U*3+2]);let H=h.getMaxScaleOnAxis(),D=(T-Q)*H,_=Math.max(5,Math.ceil(D/.09)+1),P=Math.max(5,Math.ceil((f((Q+T)/2)-L)*H/.09)+1),W=[],F=new e.Vector3;for(let U=0;U<P;U++)for(let q=0;q<_;q++){let V=Q+(T-Q)*q/(_-1),O=U/(P-1);F.set(V,0,f(V)+(L-f(V))*O).applyMatrix4(h),W.push(...F.toArray())}let N=new ui({nx:_,ny:P,positions:W,pins:[0,_-1]}),G=[];for(let U of C){I++%1024||(yield);let q=a[U*3],V=a[U*3+2],O=Math.max(0,Math.min(_-1.00001,(q-Q)/(T-Q)*(_-1))),Y=Math.max(0,Math.min(P-1.00001,(f(q)-V)/(f(q)-L)*(P-1))),te=Math.floor(O),ee=Math.floor(Y),ae=O-te,oe=Y-ee,Z=[ee*_+te,ee*_+te+1,(ee+1)*_+te,(ee+1)*_+te+1],$=[(1-ae)*(1-oe),ae*(1-oe),(1-ae)*oe,ae*oe],me=(f(q)-V)*H,he=Math.min(1,Math.max(0,(me-.03)/.09));G.push({id:U,keys:Z,weights:$,blend:he})}this.garments.push({patch:N,binding:G,normal:A}),k.push({ids:C,w:(T-Q)*H,x:(Q+T)/2,at:U=>[(a[U*3]-Q)*H,(f(a[U*3])-a[U*3+2])*H]})}yield;let M=I1(l,k.sort((C,Q)=>C.x-Q.x),s.index?.array),z=k.map(C=>{let Q=Math.ceil(C.w*100)+1,T=new Float64Array(Q),L=new Uint16Array(Q);for(let H of C.ids)if(M[H*4+1]<900){let _=Math.min(Q-1,Math.floor(M[H*4]/100));T[_]+=M[H*4+2],L[_]++}return H=>{let D=H*100-.5,_=Math.floor(D),P=W=>{for(let F=0;F<9;F++)for(let N of[W-F,W+F])if(N>=0&&N<Q&&L[N])return T[N]/L[N];return 0};return P(_)+(P(_+1)-P(_))*(D-_)}});for(let C of R.strays){let Q=-1,T=null,L=.1;k.forEach((H,D)=>{let _=H.at(C),P=Math.max(-_[0],_[0]-H.w,0);(P<L||P===L&&Q>=0&&H.w<k[Q].w)&&(L=P,Q=D,T=[Math.min(H.w,Math.max(0,_[0])),Math.max(0,_[1])])}),Q>=0&&(M[C*4]=T[0]*1e4,M[C*4+1]=T[1]*1e4,M[C*4+2]=z[Q](T[0]),M[C*4+3]=Q+2)}s.setAttribute("aCloth",new e.BufferAttribute(M,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((C,Q)=>C+Q.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let s;try{s=new Worker(o.url,{type:"module"})}catch(A){console.warn("cloth worker unavailable, solving on the main thread",A);return}let i=this.mesh.geometry,a=i.index?Int32Array.from(i.index.array):Int32Array.from({length:this.position.count},(A,f)=>f);s.onmessage=A=>{let f=A.data;if(f.type==="ready"){this.affected=f.affected,this.normal.array.set(f.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(f.type==="result"){let c=new Float32Array(f.data),m=this.affected.length*6;if(!this.to)this.from=new Float32Array(m),this.to=new Float32Array(m),this.from.set(c);else{let p=this.from,w=this.to,b=this.alpha;for(let v=0;v<m;v++)p[v]+=(w[v]-p[v])*b}let d=performance.now(),g=this.lastResultAt?(d-this.lastResultAt)/1e3:0;this.lastResultAt=d,this.to.set(c),this.alpha=0,this.blendDt=Math.max(f.dt||0,Math.min(g,.25),.001),this.buffer=f.data,this.inFlight=!1,this.lastMaxStretch=f.maxStretch}},s.onerror=A=>{console.warn("cloth worker failed, solving on the main thread",A.message||A),this.worker=null,this.workerReady=!1,this.inFlight=!1};let l=Float32Array.from(this.rest),h=r5(this),u=[a.buffer,l.buffer];for(let A of h)u.push(A.keys.buffer,A.weights.buffer,A.blend.buffer,A.ids.buffer);s.postMessage({type:"init",rest:l,index:a,garments:h,dir:o.dir,top:o.top},u),this.worker=s,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+o,a5);let a=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(a&&this.ran>8)){let[l,h]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:l,adv:h,buffer:u},u?[u]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),a)return;let l=this.from,h=this.to,u=this.alpha,A=this.position.array,f=this.normal.array,c=this.affected;for(let m=0;m<c.length;m++){let d=c[m]*3,g=m*6;A[d]=l[g]+(h[g]-l[g])*u,A[d+1]=l[g+1]+(h[g+1]-l[g+1])*u,A[d+2]=l[g+2]+(h[g+2]-l[g+2])*u;let p=l[g+3]+(h[g+3]-l[g+3])*u,w=l[g+4]+(h[g+4]-l[g+4])*u,b=l[g+5]+(h[g+5]-l[g+5])*u,v=Math.sqrt(p*p+w*w+b*b)||1;f[d]=p/v,f[d+1]=w/v,f[d+2]=b/v}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let s=this.position.array,i=this.normal.array;for(let{patch:a,binding:l}of this.garments){a.step(o,t);for(let{id:h,keys:u,weights:A,blend:f}of l)for(let c=0;c<3;c++){let m=0;for(let d=0;d<4;d++)m+=(a.x[u[d]*3+c]-a.rest[u[d]*3+c])*A[d];s[h*3+c]=this.rest[h*3+c]+m*f,i[h*3+c]=this.restNormal[h*3+c]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),Qp(this.normal.array,this.joined||=Mp(this.rest,this.mesh.geometry.index.array))}}}function kp({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let s={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new j(.9207,.3903,0)}},i=e;function a(w,b){let v=Math.sin(w*127.1+b*311.7)*43758.5453;return v-Math.floor(v)}let l=new Float64Array(256*6).fill(NaN);function h(w,b,v){l[w]=b,l[w+1]=v,l[w+2]=a(b,v),l[w+3]=a(b+1,v),l[w+4]=a(b,v+1),l[w+5]=a(b+1,v+1)}function u(w,b){let v=Math.floor(w),E=Math.floor(b),B=w-v,r=b-E;B=B*B*(3-2*B),r=r*r*(3-2*r);let y=((E&15)*16+(v&15))*6;(l[y]!==v||l[y+1]!==E)&&h(y,v,E);let x=l[y+2],I=l[y+3],S=l[y+4],R=l[y+5];return(x*(1-B)+I*B)*(1-r)+(S*(1-B)+R*B)*r}let A=gA.toHalfFloat;function f(){let w=0,b=0;for(;w===0;)w=Math.random();for(;b===0;)b=Math.random();return Math.sqrt(-2*Math.log(w))*Math.cos(2*Math.PI*b)}let c={x:NaN,y:NaN,z:NaN},m={dir:new Fe(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(w){let v=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*w+v*Math.sqrt(w)*f(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*w,s.spd.value=this.U,s.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(w,b,v,E){return c.x=w,c.y=b,c.z=v,this.atPoint(c,E)},atPoint({x:w,y:b,z:v},E){let B=this.dir,r=w*B.x+v*B.y-this.adv,y=-w*B.y+v*B.x,x=u(r*.04,y*.1),I=u(r*.17+7.3,y*.24-3.1),S=.45+1*x+.35*(I-.5),R=.55+.45*Math.min(Math.max((b-i+.4)/5,0),1),k=this.U*S*R,M=(I-.5)*.45,z=Math.cos(M),C=Math.sin(M);return E.x=k*(B.x*z-B.y*C),E.y=k*(B.x*C+B.y*z),E}},d={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,tmp:new Fe,uMin:{value:new Fe},uSize:{value:new Fe(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(w){this.box=w;let b=this.W*this.H;this.d=new Float32Array(b*2),this.v=new Float32Array(b*2),this.w0=new Float32Array(b);for(let v=0;v<this.H;v++)for(let E=0;E<this.W;E++)this.w0[v*this.W+E]=2*Math.PI*(1.15+.09*(u(E*.11,v*.13)-.5));this.data=new Uint16Array(b*4),this.tex=new Ko(this.data,this.W,this.H,Do,rn),this.tex.minFilter=this.tex.magFilter=Wt,this.tex.wrapS=this.tex.wrapT=Un,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(w.min.x,w.min.z),this.uSize.value.set(w.max.x-w.min.x,w.max.z-w.min.z)},step(w){if(!this.box)return;let{W:b,H:v,d:E,v:B,w0:r,data:y,tmp:x}=this,I=this.uSize.value.x/b,S=this.uSize.value.y/v,R=this.uMin.value.x,k=this.uMin.value.y,M=.38,z=.7,C=.16,Q=3;c.y=i+.4;for(let T=0;T<v;T++){c.z=k+(T+.5)*S;for(let L=0;L<b;L++){let H=T*b+L,D=H*2;c.x=R+(L+.5)*I,m.atPoint(c,x);let _=Math.sqrt(x.x*x.x+x.y*x.y),P=r[H],W=L>0?D-2:D,F=L<b-1?D+2:D,N=T>0?D-2*b:D,G=T<v-1?D+2*b:D,U=E[W]+E[F]+E[N]+E[G]-4*E[D],q=E[W+1]+E[F+1]+E[N+1]+E[G+1]-4*E[D+1],V=z*_*x.x-P*P*E[D]-2*M*P*B[D]+Q*U,O=z*_*x.y-P*P*E[D+1]-2*M*P*B[D+1]+Q*q;B[D]+=V*w,B[D+1]+=O*w,E[D]+=B[D]*w,E[D+1]+=B[D+1]*w;let Y=Math.sqrt(E[D]*E[D]+E[D+1]*E[D+1]);Y>C&&(E[D]*=C/Y,E[D+1]*=C/Y),y[H*4]=A(E[D]),y[H*4+1]=A(E[D+1]),y[H*4+2]=A(_)}}this.tex.needsUpdate=!0}},g=new Fe,p=Rp(Xe,(w,b,v)=>(m.at(w,b,v,g),[g.x,g.y]),n?null:{url:t,dir:m.dir.toArray(),top:i,state:()=>[m.U,m.adv]});return{WIND:s,Wind:m,Grass:d,Cloth:p}}function Tp({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),s=n&&n.querySelector(".pct"),i=-1,a=0,l=0,h=0,u="loading",A=m=>{if(!Number.isFinite(m))return;a=Math.max(a,Math.min(1,m));let d=a===1?100:Math.min(99,Math.round(a*100));d!==i&&(i=d,n?.report?.(d),o&&(o.style.transform="scaleX("+d/100+")"),s&&(s.textContent=d+"%"),n&&n.setAttribute("aria-valuenow",String(d)))},f=m=>{Number.isFinite(m)&&(l=Math.max(l,m),A(l))},c=m=>{clearInterval(h),h=setInterval(()=>{if(a>=m-5e-4){clearInterval(h);return}A(Math.max(l,a+(m-a)*.08))},120)};return A(.02),e(m=>{if(m.type==="progress"&&m.total)f(.02+.43*Math.min(1,m.loaded/m.total));else if(m.type==="stage"){let d={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[m.stage];d&&typeof m.frac=="number"?(clearInterval(h),f(d[0]+(d[1]-d[0])*Math.min(1,m.frac))):d&&(f(d[0]),c(m.stage==="warming"?.855:d[1]))}else m.type==="ready"&&(clearInterval(h),f(1))}),addEventListener("message",m=>{m.origin!==location.origin||m.source!==window.parent||!m.data||u==="done"||m.data.isola==="progress"&&typeof m.data.f=="number"&&f(Math.min(.99,m.data.f))}),{ready(){u!=="done"&&(u="done",clearInterval(h),t())},get state(){return u}}}var s5=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),Dp=e=>Math.atan2(Math.sin(e),Math.cos(e)),zp=1.9;function _p({camera:e,canvas:t,FLY:n,moving:o,groundY:s,trunk:i,onChange:a,enabled:l}){let h={eye:.62,yawOff:null,pitch:.035},u=()=>{if(h.yawOff!==null)return h.yawOff;let _=Math.min(1,Math.max(0,(innerWidth/innerHeight-1)/1.4));return-2.65+.3*_*_*(3-2*_)},A=null,f=[],c="free",m=null,d=new _A,g=new Fe,p=new j;function w(_){_.updateWorldMatrix(!0,!1);let P=_.geometry;P.boundingBox||P.computeBoundingBox();let W=P.boundingBox.clone(),F=P.attributes.position,N=-1/0,G=new j,U=(W.max.x-W.min.x)*.2,q=(W.min.z+W.max.z)/2;if(F&&F.array)for(let te=0;te<F.count;te++)G.fromBufferAttribute(F,te),Math.abs(G.x)<U&&G.z>q&&G.y>N&&(N=G.y);Number.isFinite(N)||(N=W.min.y+(W.max.y-W.min.y)*.4);let V=_.matrixWorld.clone(),O=new j(0,N,q+(W.max.z-q)*.15).applyMatrix4(V),Y=new j().setFromMatrixColumn(V,2);Y.y=0,Y.normalize(),A={mat:V,inv:V.clone().invert(),bb:W,seat:O,fwd:Y}}function b(_,P=0){_.updateWorldMatrix(!0,!1);let W=_.geometry;W.boundingBox||W.computeBoundingBox();let F=W.boundingBox.clone();P&&F.expandByScalar(-P),f.push({inv:_.matrixWorld.clone().invert(),bb:F})}let v=new j,E=new j,B=new pt,r=new Ri,y=new j;function x(_,P,W,F,N){if(v.copy(W.origin).applyMatrix4(_),E.copy(W.direction).transformDirection(_),B.copy(P),F){let G=new j().setFromMatrixColumn(N,0).length(),U=new j().setFromMatrixColumn(N,1).length(),q=new j().setFromMatrixColumn(N,2).length();B.min.x-=F/G,B.max.x+=F/G,B.min.y-=F/U,B.max.y+=F/U,B.min.z-=F/q,B.max.z+=F/q}return r.set(v,E),r.intersectBox(B,y)?y.applyMatrix4(_.clone().invert()).distanceTo(W.origin):1/0}function I(_,P,W){if(!A||!l())return!1;let F=t.getBoundingClientRect();g.set((_-F.left)/F.width*2-1,-((P-F.top)/F.height)*2+1),e.updateMatrixWorld(),d.setFromCamera(g,e);let N=d.ray,G=A.seat.distanceTo(N.origin),U=F.height/2/Math.tan(e.fov*Math.PI/360),q=Math.max(.05,(W?14:4)*G/U),V=x(A.inv,A.bb,N,q,A.mat);if(!Number.isFinite(V))return!1;for(let O of f)if(x(O.inv,O.bb,N,0,null)<V-.3)return!1;if(i()){let O=i(),Y=N.origin.x-O.x,te=N.origin.z-O.z,ee=N.direction.x,ae=N.direction.z,oe=ee*ee+ae*ae,Z=2*(Y*ee+te*ae),$=Y*Y+te*te-.6*.6,me=Z*Z-4*oe*$;if(oe>1e-9&&me>0){let he=(-Z-Math.sqrt(me))/(2*oe);if(he>0&&he<V-.3&&N.origin.y+N.direction.y*he<O.top)return!1}}return!0}function S(){return{pos:A.seat.clone().add(p.set(0,h.eye,0)),yaw:Dp(Math.atan2(-A.fwd.x,-A.fwd.z)+u()),pitch:h.pitch}}function R(){let _=p.set(-Math.sin(n.yaw),0,-Math.cos(n.yaw)),P=A.seat.clone().applyMatrix4(A.inv),W=_.clone().transformDirection(A.inv),F=new j;A.mat.decompose(new j,new eo,F);let N=1/0;for(let q of["x","z"])Math.abs(W[q])>1e-6&&(N=Math.min(N,((W[q]>0?A.bb.max[q]+zp/F[q]:A.bb.min[q]-zp/F[q])-P[q])/W[q]));let G=P.addScaledVector(W,N).applyMatrix4(A.mat).addScaledVector(_,.35),U=i();if(U){let q=G.x-U.x,V=G.z-U.z,O=Math.hypot(q,V);if(O<U.r+.2){let Y=(U.r+.2)/Math.max(O,.001);G.x=U.x+q*Y,G.z=U.z+V*Y}}return G.y=Math.max(1.2,s(G.x,G.z)+1.8),{pos:G,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}function k(_,P,W){m={from:{pos:e.position.clone(),yaw:n.yaw,pitch:n.pitch},to:_,t:0,T:P,next:W,lift:W==="seated"?Math.min(3,e.position.distanceTo(_.pos)*.06):0}}function M(_){if(!A||c==="in"||c==="seated")return;let P=S(),W=e.position.distanceTo(P.pos);c="in",a(!0),k(P,_?0:Math.min(4.2,1.5+W/45),"seated"),_&&C(0)}function z(){c!=="seated"&&c!=="in"||(c="out",a(!1),k(R(),1,"free"))}function C(_){if(c!=="free"){if((c==="seated"||c==="in")&&o()&&z(),n.vel.set(0,0,0),m){m.t+=_;let P=m.T>0?s5(m.t/m.T):1,W=m.from,F=m.to;e.position.lerpVectors(W.pos,F.pos,P),e.position.y+=m.lift*Math.sin(Math.PI*P),n.yaw=W.yaw+Dp(F.yaw-W.yaw)*P,n.pitch=W.pitch+(F.pitch-W.pitch)*P,n.lookX=n.lookY=0,e.rotation.set(n.pitch,n.yaw,0,"YXZ"),P>=1&&(c=m.next,m=null);return}c==="seated"&&(e.position.copy(S().pos),n.pitch=Math.max(-.2,Math.min(.55,n.pitch)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let Q=null,T=0,L=0,H=!1;t.addEventListener("pointerdown",_=>{_.isPrimary&&_.button===0&&(Q={id:_.pointerId,x:_.clientX,y:_.clientY,t:performance.now()})}),addEventListener("pointerup",_=>{let P=Q;if(Q=null,!P||_.pointerId!==P.id)return;let W=_.pointerType!=="mouse",F=W?12:6;Math.hypot(_.clientX-P.x,_.clientY-P.y)>F||performance.now()-P.t>600||c==="free"&&I(_.clientX,_.clientY,W)&&M(!1)}),t.addEventListener("pointermove",_=>{if(_.pointerType!=="mouse"||_.buttons){H&&D(!1);return}let P=_.clientX,W=_.clientY,F=()=>{T=performance.now(),D(c==="free"&&I(P,W,!1))};clearTimeout(L),performance.now()-T>60?F():L=setTimeout(F,60)}),t.addEventListener("pointerleave",()=>D(!1));function D(_){_!==H&&(H=_,document.body.classList.toggle("over-bench",_))}return{addBench:w,addOccluder:b,tick:C,sit:M,stand:z,holds:()=>c!=="free",release(){c!=="free"&&(c="free",m=null,a(!1))},get state(){return c},get info(){return A&&{seat:A.seat.toArray(),fwd:A.fwd.toArray(),ground:s(A.seat.x,A.seat.z)}},LOOK:h}}function Lp(e,t){let n=e.matrixWorld.clone().invert(),o=new tt,s=Ui(n),i=new po,a=new pt,l=new j,h=new j,u=[],A=new WeakMap;function f(p){if(!p.isPerspectiveCamera||p.isArrayCamera||!e.visible)return 0;p.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,p.matrixWorld),l.setFromMatrixPosition(o);let w=l.z>t.z[1]?1:l.z<t.z[0]?-1:0;if(!w||l.y<.2||l.y>3.2)return 0;let b=t.z[w>0?1:0];if(Math.abs(l.z-b)>5)return 0;o.multiply(p.projectionMatrixInverse);for(let v=0;v<4;v++)if(h.set(v&1?1:-1,v&2?1:-1,-1).applyMatrix4(o),(h.z-b)*w<.1||(h.sub(l),h.z*w>=0)||(h.multiplyScalar((b-.4*w-l.z)/h.z).add(l),!(h.x>t.x[0]+.6&&h.x<t.x[1]-.6&&h.y>-.35&&h.y<3.3)))return 0;return w}function c(p){p?.visible&&(p.visible=!1,u.push(p))}function m(p,w){if(!p.visible||p.castShadow||!p.geometry.boundingBox)return;let b=A.get(p);b||(p.updateWorldMatrix(!0,!1),b=p.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,p.matrixWorld)),A.set(p,b)),(w>0?b.max.z<t.z[1]-1.5:b.min.z>t.z[0]+1.5)&&c(p)}function d(p,w,b,v,E){let B=f(p);if(B){if(c(w),E){o.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse).multiply(e.matrixWorld),i.setFromProjectionMatrix(o);let r=t.z[B>0?1:0],y=(x,I)=>{!x.visible||!x.geometry.boundingBox||(a.copy(s.local(x,I)),B>0?a.min.z=Math.max(a.min.z,r-.45):a.max.z=Math.min(a.max.z,r+.45),(a.isEmpty()||!i.intersectsBox(a))&&s.omit(x))};for(let{mesh:x,drift:I}of E)y(x,I);for(let x of b)y(x.mesh,1.05);for(let x of v)for(let I of x.meshes)y(I,1.05);return}for(let r of b)m(r.mesh,B);for(let r of v)for(let y of r.meshes)m(y,B)}}function g(){for(s.end();u.length;)u.pop().visible=!0}return{covered:f,begin:d,end:g}}var i5="6.0.21",c5="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function Fp(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var Wp=typeof window>"u";function l5(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),s=n?parseInt(n[1],10):void 0,i=o?parseInt(o[1],10):void 0;return s!==void 0&&i!==void 0?s>=7&&i>s?i:s:s??i}var ur=(()=>{if(Wp)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),s=t==="iPad"||t==="MacIntel"&&n>0,i=/android/i.test(e),a=l5(e,o||s);return{isIpad:s,isMobile:i||o||s,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:a}})(),Hp=34962;function f5(e,t,n){if(!n)return[t];let o="801621810",s="8016218135",i="80162181161",a=ur?.isIpad?[["a7",i,12],["a8",s,15],["a8x",s,15],["a9",s,15],["a9x",s,15],["a10",s,15],["a10x",s,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",i,12],["a8",s,12],["a9",s,15],["a10",s,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(ur?.iOSVersion!==void 0&&ur.iOSVersion>=14)){let l=h5(e);if(l==="80162181255")a=a.filter(([,,h])=>h>=14);else{let h=a.filter(([,u])=>u===l);h.length&&(a=h)}}return a=d5(a,ur?.iOSVersion,!!ur?.isIpad),a.map(([l])=>`apple ${l} gpu`)}var A5=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function u5(e,t){let n=A5.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function d5(e,t,n){if(!t)return e;let o=u5(t,n);return o?e.filter(([s])=>{if(s.startsWith("m"))return!0;let i=/^a(\d+)/.exec(s);return i?parseInt(i[1],10)>=o:!0}):e}function h5(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let s=e.createBuffer();e.bindBuffer(Hp,s),e.bufferData(Hp,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let i=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(i,3,5126,!1,0,0),e.enableVertexAttribArray(i),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let a=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,a),e.deleteProgram(o),e.deleteBuffer(s),a.join("")}function m5(e,t,n){return t==="apple gpu"?f5(e,t,n):[t]}function di(e){"@babel/helpers - typeof";return di=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},di(e)}function p5(e,t){if(di(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(di(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function g5(e){var t=p5(e,"string");return di(t)=="symbol"?t:t+""}function v5(e,t,n){return(t=g5(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var Np=class extends Error{constructor(...e){super(...e),v5(this,"name","OutdatedBenchmarksError")}};function x5(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var cf=[],Pp=[];function y5(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,s=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(s-1);)o--,s--;let i=0;for(;i<o&&e.charCodeAt(i)===t.charCodeAt(i);)i++;if(o-=i,s-=i,o===0)return s;let a,l=0,h,u,A=0,f=0;for(;A<o;)Pp[A]=e.charCodeAt(i+A),cf[A]=++A;for(;f<s;)for(a=t.charCodeAt(i+f),h=f++,l=f,A=0;A<o;A++)u=a===Pp[A]?h:h+1,h=cf[A],l=cf[A]=h>l?u>l?l+1:u:u>h?h+1:u;return l}function w5(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function E5(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function b5(e){return e!=null}var Up=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:s=!1,benchmarksURL:i=`https://unpkg.com/@pmndrs/detect-gpu@${i5}/dist/benchmarks`}={})=>{let a={},l=!1;if(Wp)return{tier:0,type:"SSR"};let{isIpad:h=!!ur?.isIpad,isMobile:u=!!ur?.isMobile,screenSize:A=window.screen,loadBenchmarks:f=async r=>{let[y,...x]=await fetch(`${i}/${r}`).then(I=>I.json());if(parseInt(y.split(".")[0],10)<4)throw new Np("Detect GPU benchmark data is out of date. Please update to version 4x");return x}}=n,{renderer:c}=n,m=r=>{let y=u?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let x of y)if(r.includes(x))return x};async function d(r){let y=m(r);if(!y)return;let x=`${u?"m":"d"}-${y}${h?"-ipad":""}.json`,I=a[x]=a[x]??f(x),S;try{S=await I}catch(W){if(W instanceof Np)throw W;l=!0;return}let R=x5(r),k=S.filter(([,W])=>W===R);k.length||(k=S.filter(([W])=>W.includes(r)));let M=k.length;if(M===0)return;let z=w5(r),[C,,,,Q]=M>1?k.map(W=>[W,y5(z,W[2])]).sort(([,W],[,F])=>W-F)[0][0]:k[0],T=Number.MAX_VALUE,L,{devicePixelRatio:H}=window,D=A.width*H*A.height*H;for(let W of Q){let[F,N]=W,G=F*N,U=Math.abs(D-G);U<T&&(T=U,L=W)}if(!L)return;let[,,_,P]=L;return[T,_,C,P]}let g=(r,y,x,I,S)=>({device:S,fps:I,gpu:x,isMobile:u,tier:r,type:y}),p,w="";if(c)c=Fp(c),p=[c];else{let r=o||E5(ur?.isSafari12,s);if(!r)return g(0,"WEBGL_UNSUPPORTED");let y=ur?.isFirefox?null:r.getExtension("WEBGL_debug_renderer_info");if(c=y?r.getParameter(y.UNMASKED_RENDERER_WEBGL):r.getParameter(r.RENDERER),!c)return g(1,"FALLBACK");w=c,c=Fp(c),p=m5(r,c,u)}if(!u&&c==="apple gpu")return g(Gp(60,t),"BENCHMARK","apple m-series",60);let b=(await Promise.all(p.map(d))).filter(b5).sort(([r=Number.MAX_VALUE,y],[x=Number.MAX_VALUE,I])=>r===x?y-I:r-x);if(!b.length){let r=c.replace(/,/g,""),y=c5.find(x=>r.includes(x));return y?g(0,"BLOCKLISTED",y):l?g(1,"BENCHMARK_FETCH_FAILED",`${c} (${w})`):g(1,"FALLBACK",`${c} (${w})`)}let[,v,E,B]=b[0];return v===-1?g(0,"BLOCKLISTED",E,v,B):g(Gp(v,u?e:t),"BENCHMARK",E,v,B)};function Gp(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var lf=5e4,Op=e=>e.isInterleavedBufferAttribute?e.data:e,ff=e=>{let t=e.getWorldScale(new j);return Math.max(t.x,t.y,t.z)||1};function qp(e,t){let n=new Set;for(let s of t){for(let i of Object.values(s.geometry.attributes))n.add(Op(i));s.geometry.index&&n.add(s.geometry.index)}let o=[];return e.traverse(s=>{s.isMesh&&s.geometry&&Object.values(s.geometry.attributes).some(i=>n.has(Op(i)))&&o.push(s)}),o}function Vp(e,t,{workerUrl:n,ratio:o=.2,error:s=.03,far:i=null,farOnly:a=[],keep:l=new Set}){return new Promise((h,u)=>{let A;try{A=new Worker(n,{type:"module"})}catch(p){u(p);return}let f=[],c=performance.now(),m=0,d=(p,w,b,v)=>{let E=p.geometry,B=E.index,r=E.attributes.position;if(!B||!B.array||!r||E.groups.length)return;let y=r.count,x=new Float32Array(y*3);for(let S=0;S<y;S++)x[S*3]=r.getX(S),x[S*3+1]=r.getY(S),x[S*3+2]=r.getZ(S);let I=new Uint32Array(B.array);f.push({id:m,o:p,level:w,before:I.length/3,n:y}),A.postMessage({id:m++,index:I,positions:x,target:Math.max(3,Math.floor(I.length*b/3)*3),error:v/ff(p),lock:w==="near"},[I.buffer,x.buffer])};for(let p of e)d(p,"near",p.userData.lightenRatio||o,p.userData.lightenError||s),i&&d(p,"far",i.ratio,i.error);if(i)for(let p of a)d(p,"far",i.ratio,i.error);if(!f.length){A.terminate(),h([]);return}let g=new Map;A.onerror=p=>{A.terminate(),u(p.error||new Error(p.message))},A.onmessage=({data:{id:p,index:w}})=>{if(g.set(p,w),g.size<f.length)return;A.terminate();for(let E of t)E.geometry.dispose();let b=new Map;for(let E of f){let B=g.get(E.id),r=new Ne(E.n<=65536?new Uint16Array(B):B,1),y=E.o.userData.lod||(E.o.userData.lod={near:E.o.geometry.index,far:null,on:"near"});E.level==="near"?(E.o.geometry.setIndex(r),y.near=r):y.far=r;let x=b.get(E.o)||b.set(E.o,[E.o.name,E.before,E.before,E.before]).get(E.o);x[E.level==="near"?2:3]=B.length/3}for(let E of t)l.has(E.geometry)||Ha(E,new Set);let v=[...b.values()];v.forEach(E=>E.push(Math.round(performance.now()-c))),h(v)}})}function Kp(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,s=new Float32Array(o*3);for(let i=0;i<o;i++)s[i*3]=n.getX(i),s[i*3+1]=n.getY(i),s[i*3+2]=n.getZ(i);return{o:t,positions:s,index:new Uint32Array(t.geometry.index.array),n:o,scale:ff(t)}})}function Yp(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:s=null}){return new Promise((i,a)=>{let l;try{l=new Worker(t,{type:"module"})}catch(c){a(c);return}let h=performance.now(),u=new Map,A=[];for(let c of e)if(c.before=c.index.length/3,A.push({j:c,ratio:n,error:o}),s)for(let m of s.errors)A.push({j:c,ratio:0,error:m,fine:!0});let f=A.length;if(!f){l.terminate(),i([]);return}l.onerror=c=>{l.terminate(),a(c.error||new Error(c.message))},l.onmessage=({data:{id:c,index:m}})=>{let{j:d,error:g,fine:p}=A[c],w=new Ne(d.n<=65536?new Uint16Array(m):m,1),b=u.get(d)||u.set(d,[d.o.name,d.before,0]).get(d),v=d.o.userData.lod||(d.o.userData.lod={near:d.o.geometry.index,far:null,on:"near"});if(p?((b.fine||={})[g]=m.length/3,m.length<v.near.count/2&&((v.fine||=[]).push({error:g,index:w}),v.fine.sort((E,B)=>E.error-B.error))):(v.far=w,b[2]=m.length/3),--f===0){if(l.terminate(),s)for(let{o:B}of e){let{near:r,fine:y}=B.userData.lod;y&&I5(B,s.moving.includes(B)?y.at(-1).index:r)}let E=[...u.values()];E.forEach(B=>B.push(Math.round(performance.now()-h))),i(E)}},A.forEach(({j:c,ratio:m,error:d},g)=>{let p=A[g+1]?.j!==c,w=p?c.index:c.index.slice(),b=p?c.positions:c.positions.slice();l.postMessage({id:g,index:w,positions:b,target:Math.max(3,Math.floor(c.before*m)*3),error:d/c.scale,lock:!1},[w.buffer,b.buffer]),p&&(c.index=c.positions=null)})})}var B5=e=>{let t=e.getWorldScale(new j),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function Af(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,s=i=>{let a=new Float32Array(o*i.itemSize);for(let l=0,h=0;l<o;l++)for(let u=0;u<i.itemSize;u++)a[h++]=i.getComponent(l,u);return a};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:s(n.attributes.position),scale:ff(t),stretch:B5(t),attributes:Object.keys(n.attributes).filter(i=>i!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(i)).map(i=>({name:i,size:n.attributes[i].itemSize,array:s(n.attributes[i])}))}})}function uf(e,t=3e3,n=()=>!1){let o=new Map,s=[];return e.traverse(i=>{i.isMesh&&o.set(i.geometry,(o.get(i.geometry)||0)+1)}),e.traverse(i=>{let a=i.geometry;!i.isMesh||!i.frustumCulled||/grass/.test(i.name)||i.isSkinnedMesh||i.isInstancedMesh||i.isBatchedMesh||a.isInstancedBufferGeometry||Array.isArray(i.material)||!a.index||(i.userData.lod?.near||a.index).count<t*3||a.groups.length||a.morphAttributes.position||a.drawRange.start||a.drawRange.count!==1/0||i.onBeforeRender!==Da.prototype.onBeforeRender||o.get(a)>1||a.userData.dynamic||i.userData.dynamic||i.userData.lod?.fine||Object.values(a.attributes).some(l=>l.isInstancedBufferAttribute||l.usage===Qi)||n(i)||s.push(i)}),s}function jp(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((s,i)=>{if(!e.length){s([]);return}let a;try{a=new Worker(t,{type:"module"})}catch(f){i(f);return}let l=[],h=performance.now(),u=0,A=()=>{let{o:f,index:c,positions:m,attributes:d,scale:g,stretch:p}=e[u];a.postMessage({mesh:{index:c,positions:m,attributes:d,scale:g,stretch:p,errors:n,keep:f.userData.keepThin??.5}})};a.onerror=f=>{a.terminate(),i(f.error||new Error(f.message))},a.onmessage=({data:f})=>{let c=e[u],m=c.o.userData.lod||={near:c.o.geometry.index,far:null,on:"near"},d=m.near.count,g=[c.o.name,c.index.length/3,d/3];f.forEach((p,w)=>{p.length>d/1.5||(d=p.length,g.push(d/3),(m.fine||=[]).push({error:n[w],index:new Ne(c.n<=65536?new Uint16Array(p):p,1)}))}),l.push(g),o(c),c.index=c.positions=c.attributes=null,++u<e.length?A():(a.terminate(),l.ms=Math.round(performance.now()-h),s(l))},A()})}function I5(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function da({at:e=80,back:t=65}){let n=[],o=new j,s=new j;function i(c){c.geometry.boundingSphere||c.geometry.computeBoundingSphere(),n.push(c)}let a=!1;function l(c){a=!1;for(let m of n){let d=m.userData.lod;if(!d||!d.far)continue;o.copy(m.geometry.boundingSphere.center).applyMatrix4(m.matrixWorld),m.getWorldScale(s);let g=o.distanceTo(c.position)-m.geometry.boundingSphere.radius*Math.max(s.x,s.y,s.z);d.on==="near"&&g>e?(m.geometry.setIndex(d.far),d.on="far",a=!0):d.on==="far"&&g<t&&(m.geometry.setIndex(d.near),d.on="near",a=!0)}}function h(c){return l(c),a}function u(){for(let c of n){let m=c.userData.lod;m&&m.far&&m.on==="near"&&c.geometry.setIndex(m.far)}}function A(){for(let c of n){let m=c.userData.lod;if(m&&m.far&&m.on==="near"){let d=m.drawn||m.near;c.geometry.index!==d&&c.geometry.setIndex(d)}}}function f(c,m,d=1/3){for(let g of n){let p=g.userData.lod;if(!p.fine)continue;o.copy(g.geometry.boundingSphere.center).applyMatrix4(g.matrixWorld),g.getWorldScale(s);let w=o.distanceTo(c.position)-g.geometry.boundingSphere.radius*Math.max(s.x,s.y,s.z),b=p.on==="far"?p.far:p.near;for(let{error:v,index:E}of p.fine)E.count<b.count&&w>(p.drawn===E?.9:1)*v*m/d&&(b=E);p.drawn=b,g.geometry.index!==b&&g.geometry.setIndex(b)}}return{add:i,update:h,meshes:n,mirror:u,main:A,eye:f}}var pr=typeof WebAssembly=="object"&&_0.supported,Ea=pr?_0:Lo;pr||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var Nn="v699",xn="v399",f2,C5=new Promise(e=>{f2=e}),ht=new URLSearchParams(location.search).has("dev");ht&&document.body.classList.add("dev");var A2=Promise.resolve(Xd).then(H1),$e=new URLSearchParams(location.search),Ia=matchMedia("(hover: none) and (pointer: coarse)").matches,ut={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0,treePrune:Zc.includes($e.get("treeprune"))?$e.get("treeprune"):hp};window.KNOBS=ut;ut.slim=qA;var Je=(()=>{try{return new EA({powerPreference:Ia?"high-performance":"default",antialias:$e.has("aa"),preserveDrawingBuffer:$e.has("capture")})}catch(e){throw lr("This browser could not start WebGL 2 for the island."),e}})(),{WORLD_URL:u2,GLB_URL:d2,GLB_ABS:yf,GLB_BYTES:$p,MEADOW_URL:S5,MEADOW_ABS:h2,MEADOW_SOURCE:kf,MEADOW_REST_URL:M5,MEADOW_REST_ABS:m2}=i1($e,ht,Ia&&pr);window.WORLD_URL=u2;HA(Je,{size:Ia?512:1024});var y0=Tp({onReport:th,onEnd:()=>{En.readyAt||(En.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),kc?1800:300)}}),Q5=performance.now(),p2=(async()=>{let e=kc?await oh(yf,Nn,$p):null;return qi({url:d2,abs:yf,blob:e,size:$p,cache:!u2&&!ht&&!e?"background":!1},(t,n)=>ro({type:"progress",loaded:t,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),lr("The island could not load."),null));$h(Je);Je.shadowMap.enabled=!0;Je.shadowMap.type=Yf;var hr=!Ia&&!$e.get("tier")&&!$e.has("capture")?await Up({glContext:Je.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,Tf=!!(hr&&hr.type==="BENCHMARK"&&hr.tier<=1),R5=Tf||!pr;pr||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");hr&&console.info(`gpu: ${hr.gpu||"?"} rank ${hr.tier} (${hr.type})${hr.fps?" (~"+hr.fps+" fps in the table)":""}${Tf?" - the light tier":""}`);var g2=!1,Bn=Jm({renderer:Je,q:$e,touchFirst:Ia,dev:ht,knobs:ut,mirrorTarget:()=>Pn&&Pn.getRenderTarget(),onDprChange:()=>{g2&&nn.resize()},light:R5,hooks:{samples:e=>{let t=nn.samples;return nn.setSamples(e),t},kuwHalf:e=>{let t=nn.kuwaharaHalf;return nn.setKuwaharaHalf(e),t},bladeNear:e=>{let t=v0.value;return v0.value=e,H0({near:e,far:Gf.value,from:wi.value.x,to:wi.value.y,feet:Wf.value}),t}}}),qe=Bn.memory,En=Bn.TIER;window.TIER=En;window.applyDpr=Bn.applyDpr;Object.assign(Je.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});Je.setDrawingBufferSize(innerWidth,innerHeight,Bn.fitDpr(Bn.dpr));addEventListener("resize",Bn.requestResize);Je.toneMapping=tA;Je.outputColorSpace=mo;document.getElementById("app").appendChild(Je.domElement);var Ye=new za;$e.has("noorder")||Nh(Xe,Je,Ye);var wf=null,ko=Hh(),k5=Mh(Ye,an,ut,e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:xi?.from(e.position)?xi:null},()=>Bf,ko,e=>ut.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>wf?.from(e.position)?wf:null);Ye.background=new lt("#8b95ab");Ye.fog=new bA("#98a0b2",900,3400);var v2={value:null},w0={value:new j(.84,.242,.485).normalize()},Df={value:1},ba=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+Nn)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);let t=await e.arrayBuffer(),o=new DataView(t).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o)).replace(/\0+$/,"")),i=(h,u)=>{let A=new Int16Array(t,u,h.count),f=new Float32Array(h.count);for(let c=0;c<h.count;c++)f[c]=A[c]/s.scale;return{N:h.N,x0:h.x0,z0:h.z0,cw:h.cw,ch:h.ch,h:f}},a=4+o,l=a+s.island.count*2;return{island:i(s.island,a),ground:i(s.ground,l),profile:s.profile}}).catch(e=>{throw lr("The island could not load."),e});wf=Wh(ba.island);var ya={...ba.profile,originalGround:ba.ground},To=Ad?md(ba.island,.02,{trunk:ca.trunk_base_world}):null,x2=ya.offsets[ye.nodes.house],Ke={state:"idle",pending:!1,door:null,load:()=>{}},Xt={value:1};for(let e of Object.values(Rc.views))for(let t of["eye","target"])e[t][1]+=x2;var wa=[],E0={value:new Vn().load("./interior-warm.webp?v="+xn)};qe&&(E0.value.userData.halved=!0);wa.push(E0.value);E0.value.colorSpace=mo;var Bi=$e.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,T5=!qe&&(!Bi||ht||$e.has("capture")),mr=U1({scene:Ye,build:xn,phone:qe&&!(ht&&$e.get("phonesky")==="0"),visibleSun:w0,visibleSunOn:Df,billow:T5,still:Bi,halve:e=>{qe?Oi(e,1024):ht&&$e.get("sky")==="half"&&Oi(e,1024)}});wa.push(mr.panoTex);mr.billowTex&&wa.push(mr.billowTex);v2.value=mr.panoTex;window.SKY=mr;var y2=Sp({canvas:Je.domElement}),{camera:Oe,controls:zf,heroFov:w2,HORIZON:D5,applyHorizon:E2,LOOKAT:_f,setCamMode:b2,restoreHero:Lf,restoreDefault:B2}=y2,Ff=e=>(...t)=>(Ba.release(),e(...t));window.LOOKAT=Ff(_f);window.restoreHero=Ff(Lf);window.restoreDefault=Ff(B2);var{COLLIDE:yo,groundY:lo,registerBox:Zp,registerLine:z5,buildGroundGrid:_5,collideCamera:I2}=Ym({camera:Oe,grid:ba.island}),Hf=vp({groundY:lo});window.COLLIDE=yo;window.groundY=lo;var bn=jm({camera:Oe,controls:zf,groundY:lo,locked:()=>Ke.pending,canvas:Je.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),turnEl:document.getElementById("turn"),collideCamera:e=>{Ba.holds()||I2(e)},fov0:w2(innerWidth/innerHeight),touchFirst:Ia,onHeroKey:()=>{Ba.release(),Lf()}});y2.bindFly(bn);var{FLY:In,MOVE:Ef,fly:C2,walk:S2}=bn;await new Promise(e=>setTimeout(e,0));var ws=Au({scene:Ye,camera:Oe,groundY:lo,still:Bi,lightTier:qe});window.LIFE=ws;await new Promise(e=>setTimeout(e,0));var g0=mu({scene:Ye,camera:Oe,groundY:lo,obstacles:yo,still:Bi,visitsAllowed:()=>!window.HOUSE_WALK?.walking&&!so?.busy&&y0.state==="done"});window.SONGBIRD=g0;window.MOVE=Ef;var Ba=_p({camera:Oe,canvas:Je.domElement,FLY:In,groundY:lo,trunk:()=>yo.trunk,moving:()=>bn.KEYS.w||bn.KEYS.a||bn.KEYS.s||bn.KEYS.d||!!(Ef.f||Ef.r),enabled:()=>y0.state==="done"&&In.on&&!Ke.pending,onChange:e=>document.body.classList.toggle("seated",e)});ht&&(window.OPENING=y0,window.SEAT=Ba);var ma=[],vi=[],on=[],bf,Bf=[],xi=null,a0=null,pa=da({at:38,back:32}),u0=da({at:54,back:51}),If=da(qe?{at:45,back:40}:{at:90,back:80}),Hn=qe&&pr&&!$e.has("fulldetail")?[]:null,hi=qe&&pr&&!$e.has("fulldetail"),ga=!qe&&pr&&!(ht&&$e.get("mirrorlod")==="0")?[]:null,L5=[.003,.01],Cf=ga?da({at:1/0,back:-1/0}):null,Nf=qe&&!$e.has("fullmeadow"),gn=[],Pn=null,yi=null,M2=cc(2.45,ya),{WIND:wo,Wind:Is,Grass:wn,Cloth:bt}=kp({islandTop:M2,clothWorkerUrl:new URL("./cloth-worker.js?v="+Nn,import.meta.url).href,syncCloth:$e.has("syncCloth"),field:qe?[96,48]:[160,80]}),Pf=uu({scene:Ye,camera:Oe,wind:wo,still:Bi});qe&&gn.push(Pf.mesh);window.SMOKE=Pf;var Q2=dp({wind:()=>Is,collide:yo,treeDrop:ya.offsets[ye.nodes.tree],names:ye.substrings,build:xn});await Q2.ready();var{Tree:kt,TREE_VOLUME:s0,CROWN:va,LEAF_CUTOUT:df,LEAF_SHAPE_DECL:hf,BARK_DECL:F5,BARK_SHAPE:H5,BARK_GIRTH:N5,LEAF_SHAPE:e2,bleedLeafAtlas:t2,judgeTwigs:P5}=Q2,G5=fetch("./tree-prune.bin?v="+xn).then(e=>e.ok?e.arrayBuffer():null).then(e=>e?mp(e):null).catch(e=>(console.warn("tree-prune.bin did not load; the crown keeps its pasted shoots",e),null)),o2={value:new lt(.269,.1863,.1262)},Bs=null,vn=Yh(qe?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),Gf={value:qe?.06:.25},wi={value:new Fe(qe?6:5,qe?60:38)},v0={value:qe?.3:1},R2={value:qe?2.04:1e3},Wf={value:qe?.46:0};H0({near:v0.value,far:Gf.value,from:wi.value.x,to:wi.value.y,feet:Wf.value});var d0=qe?jh({near:.6,far:.3,from:40,to:90}):null,dr=qe?da({at:80,back:65}):null,h0=qe?da({at:1/0,back:-1/0}):null,mi=null;window.CROWN=va;var zr={level:{value:.02}};ph(A2,zr.level);var i0=new pt,Ft=w0,Ht={map:{value:null},matrix:{value:new tt},size:{value:new Fe(2048,2048)},on:{value:0},lite:{value:qe&&!$e.has("fulldetail")&&!(ht&&$e.get("shlite")==="0")?1:0}},k2={value:0},x0={value:1},Uf={value:qe?.35:.25},Ei={c:{value:new j},h:{value:new j(1,1,1)}},Of=lm(Je,Ei,{pairs:qe?7:10,reach:qe?4.2:5.4,thick:qe,sync:$e.has("capture")});$e.get("sward")==="0"&&(Lt.on=!1);ht&&(window.SWARD_AT=Of);var yn={c:{value:new vt(0,0,1,0)},half:{value:new Fe(0,0)},hc:{value:new vt(0,0,1,0)},hh:{value:new Fe(0,0)}};function W5(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],s=e.x+1.75,i=e.z+4.387,a=s*n[0]+i*n[1],l=s*o[0]+i*o[1],h=t.max.y-t.min.y,u=Math.min(1,Math.max(0,(e.y-t.min.y)/h)),A=(v,E,B)=>{let r=Math.min(1,Math.max(0,(B-v)/(E-v)));return r*r*(3-2*r)},f=a/6.87,c=l/4.63,m=v=>Math.min(1.2,Math.max(-1.2,v)),d=-.16*(1-f*f)*A(.45,1,u)+.045*Math.sin(f*5.1+1.3)*A(.4,.62,u),g=.055*u*(.6+.4*Math.sin(f*2.3+.7))*m(c),p=.04*u*(.6+.4*Math.sin(c*2.9+2.1))*m(f),w=o[0]*g+n[0]*p+.018*Math.sin(e.y*1.7+a*.9)*u,b=o[1]*g+n[1]*p+.018*Math.sin(e.y*1.3+l*1.1)*u;return new j(w,d,b)}var U5={value:Rr.points.slice(0,-1).map((e,t)=>new vt(...e,...Rr.points[t+1]))},O5=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${js}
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
  const float ISLAND_TOP = ${M2.toFixed(2)};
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
`,n2=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW;
`,q5=`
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
  #endif`,V5="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function ha(e,t,n=!1,o=[1,1,1],s=!1,i=!1,a=!1,l=null){let[h,u,A]=o.map(f=>f.toFixed(4));t==="tree"&&l&&(e.defines=Object.assign(e.defines||{},{[l.__define]:""})),e.onBeforeCompile=f=>{if((t==="blade"||t==="tree")&&(f.uniforms.uGardenBrush=Ao()),f.uniforms.uWt=wo.t,t==="blade"&&(f.uniforms.uWindMean=wo.spd,f.uniforms.uGustDir=wo.gust,f.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+f.vertexShader),t==="tree"&&l)for(let[c,m]of Object.entries(l))c!=="__define"&&(f.uniforms[c]=m);f.uniforms.uMirror=k2,f.uniforms.uLod=x0,f.uniforms.uLodFar=Gf,f.uniforms.uLodNear=v0,f.uniforms.uLodFeet=Wf,f.uniforms.uLodRamp=wi,f.uniforms.uWidenMax=R2,f.uniforms.uMirrorKeep=Uf,f.uniforms.uMirrorScale=VA,f.uniforms.uStepC=yn.c,f.uniforms.uStepHalf=yn.half,f.uniforms.uHouseC=yn.hc,f.uniforms.uHouseHalf=yn.hh,To&&(t==="blade"||t==="petal")&&(Object.assign(f.uniforms,To.uniforms),f.vertexShader=Ys+aa+f.vertexShader,f.fragmentShader=Ys+aa+f.fragmentShader),t==="tree"&&(f.vertexShader=f.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(f.vertexShader=Pu+f.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(f.vertexShader=pu+f.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*branchRotation(_bmeta,.55)*branchRotation(_smeta,.85)*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(f.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+f.vertexShader),t==="petal"&&n&&(f.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+f.vertexShader),t==="petal"&&i&&(f.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+f.fragmentShader.replace("#include <map_fragment>",""),f.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+f.vertexShader,f.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+f.vertexShader),t==="blade"&&s&&(f.vertexShader=`#define HAS_PHASE
#ifndef SWARD
attribute float _phase;
#endif
`+f.vertexShader),t==="blade"&&i&&a?(f.vertexShader=`#define HAS_ROOT
#define ROOT_REL
#ifndef SWARD
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#endif
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+f.vertexShader,f.uniforms.uRootC=Ei.c,f.uniforms.uRootH=Ei.h,f.vertexShader=f.vertexShader.replace("attribute float _height;",`#ifndef SWARD
attribute vec4 _height4;
#endif
#define _height (_height4.x)`).replace("#include <color_vertex>",`#ifdef SWARD
 swardPoint();
 vColor = swTint;
#else
#include <color_vertex>
#endif`),f.vertexShader=`#define SWARD_SCALE vec3(${h}, ${u}, ${A})
`+im+f.vertexShader,f.uniforms.uSward=Lt.uniform):t==="blade"&&i&&(f.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+f.vertexShader),f.uniforms.uGrassLean=wn.uLean,f.uniforms.uGrassFlut=wn.uFlut,f.uniforms.uGrassTex=wn.uTex,f.uniforms.uGrassMin=wn.uMin,f.uniforms.uGrassSize=wn.uSize,f.uniforms.uTrunk=kt.uTrunk,f.uniforms.uBranch=kt.uBranch,f.uniforms.uTreeBase=kt.uBase,f.uniforms.uTreeH=kt.uHeight,f.uniforms.uFlutter=kt.uFlutter,f.uniforms.uTreeC=kt.uCentre,f.uniforms.uTreeW=kt.uWidth,f.uniforms.uLeafScale=vn.uniforms.uLeafScale,f.uniforms.uShMatrix=Ht.matrix,f.uniforms.uShMap=Ht.map,f.uniforms.uShSize=Ht.size,f.uniforms.uShOn=Ht.on,f.uniforms.uShLite=Ht.lite,(t==="blade"||t==="petal")&&(Object.assign(f.uniforms,Hf.uniforms),f.vertexShader=`#define HAS_PART
`+xp()+f.vertexShader),t==="blade"&&(f.uniforms.uBladeSun=Ft,f.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+n2+f.vertexShader,f.fragmentShader=n2+`uniform vec3 uBladeSun;
`+f.fragmentShader),t!=="tree"&&(f.uniforms.uRearEntry=U5,f.uniforms.uRearEntryBounds={value:new vt(Math.min(...Rr.points.map(c=>c[0]))-.6,Math.min(...Rr.points.map(c=>c[1]))-.6,Math.max(...Rr.points.map(c=>c[0]))+.6,Math.max(...Rr.points.map(c=>c[1]))+.6)},f.vertexShader=`uniform vec4 uRearEntry[8];
`+f.vertexShader,f.fragmentShader=`uniform vec4 uRearEntry[8]; uniform vec4 uRearEntryBounds; varying vec2 vEntryRest; varying float vBladeH;
`+f.fragmentShader.replace("#include <alphatest_fragment>",`


        if(all(greaterThan(vEntryRest,uRearEntryBounds.xy)) && all(lessThan(vEntryRest,uRearEntryBounds.zw))) {
        float entryDistance=1000.0;
        for(int i=0;i<8;i++) {
          vec2 a=uRearEntry[i].xy,b=uRearEntry[i].zw,v=b-a;
          float t=clamp(dot(vEntryRest-a,v)/max(dot(v,v),.00001),0.0,1.0);
          entryDistance=min(entryDistance,length(vEntryRest-(a+t*v)));
        }
        ${t==="petal"?"if(entryDistance<.46) discard;":""}
        }
        ${t==="petal"&&To?`
        #ifdef LOOK_GROUND
        vec2 rootDelta=vEntryRest-uTreeFoot;
        if(dot(rootDelta,rootDelta)<2.62) discard;
        if(groundMask(vEntryRest).r>.004 && footTraffic(vEntryRest).g>.128) discard;
        #endif
        #ifdef LOOK_LAWN


        if(fract(sin(dot(floor(vEntryRest*8.),vec2(12.99,78.23)))*43758.55) < .64*smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest))) discard;
        #endif
        `:""}
        ${t==="petal"?`${A1}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),f.fragmentShader=Po+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${q5}
         ${V5}
         `:""} { float msh = meadowShadow(); diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); }`)),f.vertexShader=O5+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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
        bladeWidth*=.773+.099*pasture;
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${F0[0].toFixed(1)}, ${F0[1].toFixed(1)}, lodDist)), uLod);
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
                 ${cm}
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
        #ifdef BLADE_NEAR
        vBladeW = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vBladeSide = float(gl_VertexID & 1);
        vBladeNear = uMirror < 0.5 ? 1.0 - smoothstep(2.8, 6.4, distance(cameraPosition, vBladeW)) : 0.0;
        #endif
      }`)},(t==="blade"||t==="petal"&&i)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}function K5(e,t,n){let o=e.geometry,s=o.attributes._height,i=o.attributes.position;if(s&&!o.userData.bladeRestBaked){let l=e.matrixWorld.elements,h=i.count,u=[];for(let g=0;g<8;g++){let p=t[g],w=t[g+1];u.push(p&&w?[p[0],p[1],w[0],w[1]]:[0,0,0,0])}let A=(g,p,w)=>{let b=Math.min(Math.max((w-g)/(p-g),0),1);return b*b*(3-2*b)},f=1/n.y,c=performance.now(),m=i.array,d=s.array;for(let g=0;g<h;g++){let p=m[g*3],w=m[g*3+1],b=m[g*3+2],v=l[0]*p+l[4]*w+l[8]*b+l[12],E=l[2]*p+l[6]*w+l[10]*b+l[14],B=Math.min(Math.max(d[g],0),1),r=1e3;for(let[Q,T,L,H]of u){let D=L-Q,_=H-T,P=Math.min(Math.max(((v-Q)*D+(E-T)*_)/Math.max(D*D+_*_,1e-5),0),1),W=v-(Q+P*D),F=E-(T+P*_);r=Math.min(r,Math.hypot(W,F))}let y=1-A(.3,1.05,r),x=B*.72*.78*y;B*=1-.78*y;let I=v+1.75014,S=E+4.38657,R=I*.6436-S*.7654,k=-I*.7654-S*.6436,M=Math.max(Math.abs(R)-6.45,0),z=Math.max(Math.abs(k)-4.26,0),C=1-A(.25,2.4,Math.hypot(M,z));x+=B*.72*.43*C,B*=1-.43*C,m[g*3+1]=w-x*f,d[g]=B}i.needsUpdate=!0,s.needsUpdate=!0,o.userData.bladeRestBaked=!0,console.info(`blades: rest-pose corridor + foundation baked into ${h} verts in ${(performance.now()-c).toFixed(0)} ms`)}for(let l of["normal","uv","_flower_flex"])o.attributes[l]&&o.deleteAttribute(l);let a=o.attributes.color;if(a&&a.array instanceof Float32Array){let l=new Uint8Array(a.count*a.itemSize);for(let h=0;h<l.length;h++)l[h]=Math.round(Math.min(Math.max(a.array[h],0),1)*255);o.setAttribute("color",new Ne(l,a.itemSize,!0))}}function Y5(e){let t=e.geometry.userData.bladeChunks,n=e.geometry.index;if(!t||t.length<2||!n)return[e];let o=e.geometry,s=o.attributes.position,i=n.array,a=new j,l=t.map(u=>{let A=new ot;for(let[c,m]of Object.entries(o.attributes))A.setAttribute(c,m);A.setIndex(new Ne(i.subarray(u.start,u.start+u.count),1));let f=new pt;if(o.userData.meadowRepack&&u.min&&u.max)f.min.set(...u.min).divide(e.scale),f.max.set(...u.max).divide(e.scale);else for(let c=u.start;c<u.start+u.count;c++)f.expandByPoint(a.fromBufferAttribute(s,i[c]));return A.boundingBox=f,A.boundingSphere=f.getBoundingSphere(new Ut),A.userData=o.userData,A});e.geometry=l[0],o.setIndex(null);for(let u of Object.keys(o.attributes))o.deleteAttribute(u);let h=[e];for(let u=1;u<l.length;u++){let A=new Ie(l[u],e.material);A.name=e.name+"_c"+u,A.userData=e.userData,A.castShadow=e.castShadow,A.receiveShadow=e.receiveShadow,e.parent.add(A),A.position.copy(e.position),A.quaternion.copy(e.quaternion),A.scale.copy(e.scale),ma.push(A),h.push(A)}return console.info(`blades: split into ${l.length} frustum-culled chunks`),h}async function r2(e){let t=performance.now(),n=await Zd(e,tn);return ht&&(je.bake=je.bake||[]).push([e.name,Math.round(performance.now()-t)]),n}var bi=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));Ea.useWorkers?.(bi);var Sf=1,j5=()=>{Sf++===0&&Ea.useWorkers?.(bi);let e=!0;return()=>{e&&--Sf===0&&Ea.useWorkers?.(0),e=!1}},T2=new MessageChannel,D2=[];T2.port1.onmessage=()=>D2.shift()();var pn=()=>new Promise(e=>{D2.push(e),T2.port2.postMessage(0)}),Mf=0,tn=async e=>{performance.now()-Mf<4||(e&&ro(e),await pn(),Mf=performance.now())},je={t0:Q5};if(ht){let e=(t,n,o)=>{let s=t[n];s&&(t[n]=function(...i){let a=performance.now();je[o+"First"]||(je[o+"First"]=a),je[o+"N"]=(je[o+"N"]||0)+1;let l=s.apply(this,i);return l&&l.then?l.then(h=>(je[o+"Last"]=performance.now(),h)):l})};e(Ea,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var Es=new Ni().setMeshoptDecoder(Ea),xa=/island_world_phone/.test(d2)?new Aa().setWorkerLimit(bi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Je):null;xa&&(Es.setKTX2Loader(xa),xa.init());var $t=$e.get("fish")!=="0"?Nu({scene:Ye,time:wo.t,light:e=>un(e,Ft,Ht,Xt)}):null;$t&&on.push($t.group);var Qf=[],mf=[],so=null,m0=await p2;p2=null;ro({type:"stage",stage:"decoding"});je.fetched=performance.now();var J5=ht&&$e.has("meadowrest")&&!kf&&!Nf,z2=()=>Promise.all([qi({url:S5,abs:h2,cache:"background"},()=>{}),J5?qi({url:M5,abs:m2,cache:"background"},()=>{}):null]);async function a2([e,t],n){je.meadowFetched=performance.now();let o={rest:t,twins:t?0:Nf?Wl:65536,workerUrl:new URL("./meadow-worker.js?v="+Nn,import.meta.url).href,workers:n},s=kf?Es:new Ni().register(i=>o.plugin=new Yc(i,o));try{let i=await s.parseAsync(e,"./");return o.plugin&&(je.meadowDecode=Math.round(o.plugin.ms)),je.meadowParsed=performance.now(),i}finally{o.rest=null}}var c0,bs=m0&&z2();bs&&bs.catch(()=>{});m0&&Es.parse(m0,"./",async e=>{m0=null,je.parsed=performance.now(),!kf&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!$e.has("interior")&&!navigator.connection?.saveData&&(c0=bs.then(r=>a2(r,1)),c0.catch(()=>{}),bs=null),await C5,ro({type:"stage",stage:"building",frac:0}),await pn();let t=e.scene;e=null,gu(t,Xe,ya);let n=t.getObjectByName(ye.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,s=new Map;{let r=[];t.traverse(y=>{y.isMesh&&y.userData.lodOf!==void 0&&r.push(y)});for(let y of r){let x=s.get(y.userData.lodOf)||{};x[y.userData.lodLevel]=y.geometry.index,s.set(y.userData.lodOf,x),y.removeFromParent()}r.length&&console.info(`phone levels: ${s.size} meshes baked in the file - no simplifier`)}let i=r=>{let y=r;for(;y.parent;)y=y.parent;return y},a=async r=>{if(!r.isMesh)return;let y=r.geometry.userData&&r.geometry.userData.quant;if(y&&!r.geometry.userData.dequantized){r.geometry.userData.dequantized=!0;let G=performance.now();for(let[V,O]of Object.entries(y)){let Y=performance.now(),te=V==="POSITION"?"position":V==="TEXCOORD_0"?"uv":V.startsWith("TEXCOORD_")?"uv"+V.slice(9):V.toLowerCase(),ee=r.geometry.attributes[te];if(!ee)continue;let ae=ee.isInterleavedBufferAttribute?ee.data.array:ee.array;if(!(ae instanceof Int16Array))continue;if(rp.has(V)){r.geometry.setAttribute(te+"q",ee),r.geometry.deleteAttribute(te),(r.geometry.userData.quantGpu=r.geometry.userData.quantGpu||{})[te]={c:O.c.slice(),h:O.h.slice()};continue}let oe=ee.itemSize,Z=ee.count,$=new Float32Array(Z*oe),me=ee.isInterleavedBufferAttribute?ee.data.stride:oe,he=ee.isInterleavedBufferAttribute?ee.offset:0,ue=O.c,ve=O.h.map(le=>le/32767);for(let le=0;le<Z;le+=16384){le&&await tn();let Me=Math.min(Z,le+16384);for(let ze=le,ke=he+le*me;ze<Me;ze++,ke+=me)for(let se=0;se<oe;se++){let pe=ae[ke+se];$[ze*oe+se]=ue[se]+ve[se]*(pe<-32767?-32767:pe)}}r.geometry.setAttribute(te,new Ne($,oe)),ht&&(je.dequantDetail=je.dequantDetail||[]).push([r.name,V,+(performance.now()-Y).toFixed(1),ee.isInterleavedBufferAttribute?"IL":"BA"])}let U=r.material?.name;if(U===ye.materials.houseRoofBoards&&Yu(r.geometry.attributes.position),U===ye.materials.houseRoofBoards&&(Wd(r.geometry),Gd(r.geometry)),(U===ye.materials.houseRoofBoards||U===ye.materials.houseRoofEdgeTrim||U?.startsWith(ye.prefixes.housePlaster))&&Pd(r.geometry.attributes.position),U?.startsWith(ye.prefixes.housePlaster)){let V=Jd(r.geometry);ht&&V&&(je.posts=V),jd(r.geometry,Ne)}let q=performance.now();r.geometry.boundingBox=null,r.geometry.boundingSphere=null,r.geometry.attributes._tree_id||r.geometry.computeBoundingSphere(),ht&&(je.dequant=je.dequant||[]).push([r.name,Math.round(performance.now()-G),"sphere",Math.round(performance.now()-q)])}if(r.geometry.attributes._tree_id&&await ap(r.geometry,i(r),tn),r.name.startsWith(ye.prefixes.treeTable)){r.visible=!1;return}if(r.name.includes(ye.substrings.clothes)){let G=r.geometry.attributes.normal;if(G&&!(G.array instanceof Float32Array)){let U=new Float32Array(G.count*3);for(let q=0;q<G.count;q++)for(let V=0;V<3;V++)U[q*3+V]=G.getComponent(q,V);r.geometry.setAttribute("normal",new Ne(U,3))}}if(r.name.includes(ye.substrings.bench)){r.position.set(26.8,r.position.y,-2.3),r.updateWorldMatrix(!0,!1),r.geometry.dispose();let G=r.matrixWorld.elements,U=r.scale;r.geometry=Uu(U,qe,(q,V)=>lo(G[0]*q/U.x+G[8]*V/U.z+G[12],G[2]*q/U.x+G[10]*V/U.z+G[14])-G[13])}r.name.includes(ye.substrings.clothes)&&Bh(r,lo),r.material?.name===ye.materials.pier&&(r.geometry.dispose(),r.geometry=Eh(qe)),r.material?.name===ye.materials.boat&&(r.geometry.dispose(),r.geometry=hh(qe));let x=r.material,I=x&&(x.emissiveMap||x.map)||null;I&&(I.colorSpace=mo,r.userData.uniformPlaster=!!x?.name?.startsWith(ye.prefixes.housePlaster),x?.name?.startsWith(ye.prefixes.housePart)&&(I.anisotropy=Math.min(8,Je.capabilities.getMaxAnisotropy()))),oo.has("warp")&&x?.name?.startsWith(ye.prefixes.housePart)&&(r.userData.houseWarp=!0,r.updateWorldMatrix(!0,!1),r.geometry.boundingBox||r.geometry.computeBoundingBox(),i0.union(r.geometry.boundingBox.clone().applyMatrix4(r.matrixWorld))),r.geometry.attributes.color_1&&(r.geometry.setAttribute("color",r.geometry.attributes.color_1),r.geometry.deleteAttribute("color_1"));let S=!!r.geometry.attributes.color,R=!!x?.name?.includes(ye.substrings.bark),k=!!x?.name?.includes(ye.substrings.leaf),M=!!x?.name?.endsWith(ye.substrings.oil)&&(R||k);M&&k&&!oo.has("tree")&&(I=vu());let z=k,C=!z&&x&&x.name&&x.name.includes(ye.substrings.petal);if(r.name===ye.nodes.water){yi=np({renderer:Je,camera:Oe,scene:Ye,memoryTier:qe,time:wo.t,shadow:Ht,boatWaterline:A2,sun:Ft,dev:ht&&$e.get("wdev")?$e.get("wdev").split(","):[],ground:To,mirror:{MIRROR:k2,MIRROR_KEEP:Uf,LOD:x0,knobs:ut,applyBladeLod:N0,skip:gn,leaf:vn,holdFrame:()=>(Rf&1)===1,lods:dr||Cf}}),Pn=yi.mesh,ws.setRipples(yi.ripples),r.visible=!1,r.userData.replaced=!0;return}let Q=new ft({map:I,vertexColors:z||R?S:S&&!I,side:ct,fog:!0});Q.name=x?.name||"",x?.name===ye.materials.pier&&bh(Q,zr.level),x?.name===ye.materials.housePaintRetint&&Q.color.setRGB(.86,.82,.76),x?.userData.tint&&Q.color.setRGB(...x.userData.tint),x?.name===ye.materials.houseRearDoor&&Q.color.setRGB(4.5,2.9,1.9);let T=x?.name===ye.materials.housePaintRetint||x?.name===ye.materials.houseRearDoor;if((T||x?.name?.startsWith(ye.prefixes.houseWindow)&&r.geometry.attributes.position.count===4)&&(r.geometry.boundingBox||r.geometry.computeBoundingBox(),ed(r.geometry.boundingBox,T)),x?.name===ye.materials.houseRearDoor){let G=r.geometry.attributes.uv;for(let U=0;U<G.count;U++)G.setX(U,1-G.getX(U));G.needsUpdate=!0}if(T&&sd(Q,Kn[x.name===ye.materials.houseRearDoor?1:0]),(x?.name===ye.materials.boat||x?.name===ye.materials.rope)&&vh(Q,r,x.name===ye.materials.rope),!I&&!S&&x&&Q.color.copy(x.emissive&&x.emissive.getHex()?x.emissive:x.color),(C||z)&&(r.renderOrder=1),z&&(r.userData.treeCards=!0),R&&(r.userData.treeBark=!0),z&&(Q.alphaTest=.5,Q.transparent=!1,S||console.warn("tree cards: no COLOR_0 in the GLB - the per-card tint is missing (re-run scripts/export_web.sh)"),I||console.warn("tree cards: no atlas texture in the GLB")),x?.name?.startsWith(ye.prefixes.houseWindow)){r.geometry.boundingBox||r.geometry.computeBoundingBox();let G=_1(r.geometry.boundingBox);r.geometry.attributes.position.count>4&&(Q.polygonOffset=!0,Q.polygonOffsetFactor=1,Q.polygonOffsetUnits=0,r.renderOrder=.5),Q.onBeforeCompile=U=>{U.uniforms.uWindowSky=v2,U.uniforms.uSkyShift=mr.shift,U.uniforms.uSkyNear=mr.near,U.uniforms.uVisibleSun=w0,U.uniforms.uVisibleSunOn=Df;let q=Rc.materials[x.name]||{reflection:1,blur:1};U.uniforms.uGlazing={value:new Fe(q.reflection,q.blur)},U.uniforms.uRoomPaint=E0,U.uniforms.uDrape={value:G},U.uniforms.uRoomSettings={value:new Fe(q.interior||0,q.roomVariation||0)},U.uniforms.uBlindOpening={value:q.blindOpening||0},U.uniforms.uFrontDaylight={value:q.frontDaylight||0},U.uniforms.uRoomSun=Ft,U.uniforms.uFrontGlazing={value:q.frontGlazing||0},U.uniforms.uSideCurtains={value:q.sideCurtains||0},U.uniforms.uGlazingLift={value:q.lift||0},U.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+U.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),U.fragmentShader=oc+Y0+j0+F1+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+U.fragmentShader.replace("#include <opaque_fragment>",`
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
          ${oo.has("house")?`{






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
            ${L1}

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
          #include <opaque_fragment>`)},Q.customProgramCacheKey=()=>"painted-window-glass-v368b"}r.userData.uniformPlaster&&Hd(Q,Xe,wl,Ft,Ht,Po,Xt);let L=!!x?.name?.startsWith(ye.prefixes.houseChimney),H=!!x?.name?.startsWith(ye.prefixes.houseFlashing);(L||H)&&cd(Q,Xe,Ft,Ht,Po,Xt,H);let D=r.name.includes(ye.substrings.bench);D&&qu(Q,Ft,Ht,Po,Xt);let _=!!x?.name?.startsWith(ye.prefixes.houseGarden);if(_&&pc(Q,Ft,Ht,Po,Xt,null,x.name===ye.materials.doorStep),x?.name?.startsWith(ye.materials.houseSillFlowers)&&(r.visible=!1,r.userData.replaced=!0),r.material=Q,r.userData.basic=Q,r.userData.oilTree=M,r.userData.keepPainted=_||D||L||H||r.userData.uniformPlaster||S&&!I||C||!M&&(R||k),ma.push(r),vd(r.name,x?.name)){if(r.castShadow=!(qe&&(R||r.name.includes(ye.substrings.clothes))),r.receiveShadow=!0,qe&&(R||r.name.includes(ye.substrings.clothes))&&gn.push(r),qe&&R&&(r.userData.lightenRatio=.1,r.userData.lightenError=.06),qe&&r.name.includes(ye.substrings.clothes)&&(r.userData.lightenRatio=.3),r.name.includes(ye.substrings.house)?(Zp(r,yo.pad,"house"),Ba.addOccluder(r)):r.name.includes(ye.substrings.bench)&&Zp(r,1.9),r.name.includes(ye.substrings.bench)){let G=new j(1,0,0).transformDirection(r.matrixWorld),U=new j(0,0,1).transformDirection(r.matrixWorld),q=r.geometry.boundingBox.getCenter(new j).applyMatrix4(r.matrixWorld),V=r.geometry.attributes.position,O=new j,Y=-1e9;for(let ee=0;ee<V.count;ee++)Y=Math.max(Y,O.fromBufferAttribute(V,ee).applyMatrix4(r.matrixWorld).y);let te=new Map;for(let ee=0;ee<V.count;ee++){if(O.fromBufferAttribute(V,ee).applyMatrix4(r.matrixWorld),O.y<Y-.12)continue;let ae=O.clone().sub(q).dot(G),oe=Math.round(ae/.05),Z=te.get(oe);(!Z||O.y>Z.y)&&te.set(oe,{a:oe*.05,y:O.y,f:O.clone().sub(q).dot(U)})}g0.setPerch({c:q,along:G,front:U,bins:[...te.values()].sort((ee,ae)=>ee.a-ae.a)})}else r.name.includes(ye.substrings.clothes)&&z5(r,1.8);r.name.includes(ye.substrings.bench)&&Ba.addBench(r)}else r.receiveShadow=!0;if(M&&k&&(r.receiveShadow=!0),r.name===ye.nodes.meadow||r.parent?.name===ye.nodes.meadow){let Re=function(de,Pe){let Ge=1/0,rt=1/0,Ve=1/0,mt=-1/0,dt=-1/0,Pt=-1/0;for(let At=de*3;At<Pe*3;At+=3){let it=Le[At],Eo=Le[At+1],Vt=Le[At+2];Ge=Math.min(Ge,it),rt=Math.min(rt,Eo),Ve=Math.min(Ve,Vt),mt=Math.max(mt,it),dt=Math.max(dt,Eo),Pt=Math.max(Pt,Vt)}return{min:[Ge,rt,Ve],max:[mt,dt,Pt]}},G=i(r).getObjectByName(ye.nodes.meadowTable),U=G&&(G.geometry||G.children[0]?.geometry);if(!U){console.warn("meadow repack: no WEB_meadow_table");return}let q=r.geometry,V=q.userData||{};ro({type:"stage",stage:"expanding"});let O=V.patterns||[],Y={root:U.attributes.position,col:U.attributes.color||null,ph:U.attributes._phase,cnt:U.attributes._count,pat:U.attributes._pattern},te=!!q.attributes.color,ee=Y.root.count,ae=q.attributes.position.count,oe=performance.now();G.updateWorldMatrix(!0,!1);let Z=(G.geometry?G:G.children[0]).matrixWorld,$=new j,me=O.map(de=>de.length/3),he=O.map(de=>de.join()===Gi?OA:de),ue=wd(q,r.scale,o,To,$t?.footprint),ve=Nf,{fileStart:le,bph:Me,capacity:ze}=await Im(Y.cnt,Y.ph,ve,tn),ke=new Int16Array(ze*4),se=te?null:new Uint8Array(ze*3),pe=new Uint16Array(ze),re=0,ie=O.map(de=>nm(Math.max(...de)+1,de,Gi)),Ce=[],Se=[],Be=new Uint32Array(ee+1),Le=new Float32Array(ee*3);for(let de=0;de<ee;de++){(de&16383)===0&&de&&await tn({type:"stage",stage:"expanding",frac:.6*de/ee});let Pe=Math.round(Y.root.getX(de)*32767),Ge=Math.round(Y.root.getY(de)*32767),rt=Math.round(Y.root.getZ(de)*32767);$.set(Pe,Ge,rt).divideScalar(32767).applyMatrix4(Z),Le[de*3]=$.x,Le[de*3+1]=$.y,Le[de*3+2]=$.z;let Ve=le[de+1]-le[de],mt=Me[de];if(Be[de]=re,Me[de]=mt===65535?0:mt,ve&&Me[de]>=Wl)continue;let dt=ue($.x,$.y,$.z,le[de],Ve,Me[de]/65535),Pt=dt?Ve:ve?0:Ve&1;if(!Pt)continue;let At=dt?yd($.x,$.y,$.z,o,lo,q.attributes.position,le[de],r.scale):0,it=Ge+Math.round(At*(32767/Z.elements[5]));dt&&ie[Y.pat.getX(de)]&&(Ce.push(re),Se.push(Ve),rm(q.attributes.position,le[de],Ve,$.y,lo($.x,$.z),r.scale));let Eo=om(dt,Ve===8&&O[Y.pat.getX(de)]?.join()===Gi);for(let Vt=0;Vt<Pt;Vt++){let ho=(re+Vt)*4;ke[ho]=Pe,ke[ho+1]=it,ke[ho+2]=rt,ke[ho+3]=Eo,pe[re+Vt]=mt}if(se){let Vt=Math.round(Y.col.getX(de)*255),ho=Math.round(Y.col.getY(de)*255),_r=Math.round(Y.col.getZ(de)*255);for(let qo=0;qo<Pt;qo++)se[(re+qo)*3]=Vt,se[(re+qo)*3+1]=ho,se[(re+qo)*3+2]=_r}re+=Pt}Be[ee]=re,le[ee]!==ae&&console.warn("meadow repack: vertex count mismatch",le[ee],ae);let ne=de=>Be[de+1]>Be[de]&&ke[Be[de]*4+3]!==0;{let de=new j,Pe=new eo,Ge=new j;Z.decompose(de,Pe,Ge),Math.abs(Pe.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),Ei.c.value.copy(de),Ei.h.value.copy(Ge)}q.attributes._height&&!q.attributes._height4&&(q.setAttribute("_height4",q.attributes._height),q.deleteAttribute("_height"));let xe={},Ae=de=>{let Pe=de.isInterleavedBufferAttribute?de.data.array:de.array,Ge=de.itemSize,rt=de.isInterleavedBufferAttribute?de.data.stride:Ge,Ve=de.isInterleavedBufferAttribute?de.offset:0,mt=new Pe.constructor(re*Ge);for(let dt=0;dt<ee;dt++){let Pt=Be[dt+1]-Be[dt];if(!Pt)continue;let At=Be[dt]*Ge,it=le[dt]*rt+Ve;for(let Eo=0;Eo<Pt;Eo++,At+=Ge,it+=rt)for(let Vt=0;Vt<Ge;Vt++)mt[At+Vt]=Pe[it+Vt]}return new Ne(mt,Ge,de.normalized)},Qe=await Cm(q.attributes,Be,le,tn,!ve);if(Qe)xe.position=Qe.position,am(Qe.position.array,Ce,Se);else for(let[de,Pe]of Object.entries(q.attributes))xe[de]=re<ae?Ae(Pe):Pe;ve&&await tn(),xe._root3q=new Ne(ke.subarray(0,re*4),4,!0),xe._phase=new Ne(pe.subarray(0,re),1,!0),se&&(xe.color=new Ne(se.subarray(0,re*3),3,!0));let K=(de,Pe,Ge)=>de.isInterleavedBufferAttribute?new qn(de.data,de.itemSize,de.offset+Pe*de.data.stride,de.normalized):new Ne(de.array.subarray(Pe*de.itemSize,Ge*de.itemSize),de.itemSize,de.normalized),fe=U.userData||{},be=Ih(xe,Be,r.scale,Z,R2.value,ut),Te=fe.bladeChunks&&fe.bladeChunks.length?fe.bladeChunks:[{bladeStart:0,bladeCount:ee}],nt=[];for(let de=0;de<Te.length;de++){let Pe=Te[de],Ge=Pe.bladeStart+Pe.bladeCount,{min:rt,max:Ve}=Re(Pe.bladeStart,Ge),mt=Pe.max?[0,1,2].map(it=>Math.max(Pe.max[it]-Ve[it],rt[it]-Pe.min[it],0)):[1,1,1],dt=Math.ceil(Pe.bladeCount/4),Pt=ve?Be:le,At=Pe.bladeStart;for(;At<Ge;){let it=At,Eo=0;for(;it<Ge&&it-At<dt;){let Bt=Pt[it+1]-Pt[it];if(Eo+Bt>65535)break;Eo+=Bt,it++}it===At&&(it=At+1);let Vt=1048576,ho=be(At,it),{tileOf:_r}=ho,qo=new Float64Array(it-At),bo=0,Cn=0,gr=0;for(let Bt=At;Bt<it;Bt++)ne(Bt)&&(qo[bo++]=(_r[Bt-At]*65536+Me[Bt])*Vt+(Bt-At),Cn+=me[Y.pat.getX(Bt)]||0,gr+=he[Y.pat.getX(Bt)]?.length||0);qo.subarray(0,bo).sort();let Ca=new Uint16Array(Cn*3+gr),Sa=new Float32Array(bo),Ma=new Uint32Array(bo),Ii=new Uint32Array(bo),Cs=Cn*3,Ss=Be[At],Gn=Be[it],Ms=0,Qa=0,Qs=Cs;ho.first=new Uint32Array(ho.groups[0].length+1).fill(bo),delete ho.tileOf;for(let Bt=0;Bt<bo;Bt++){let J=At+qo[Bt]%Vt,X=Me[J];for(;Qa<=_r[J-At];)ho.first[Qa++]=Bt;let ce=O[Y.pat.getX(J)],we=Be[J]-Ss;for(let He=0;He<ce.length;He++)Ca[Ms++]=we+ce[He];Sa[Bt]=Math.fround(X/65535),Ma[Bt]=Ms;let Ee=he[Y.pat.getX(J)];for(let He=0;He<Ee.length;He++)Ca[Qs++]=we+Ee[He];Ii[Bt]=Qs}let{min:Ci,max:Si}=Re(At,it);for(let Bt=0;Bt<3;Bt++)Ci[Bt]-=mt[Bt],Si[Bt]+=mt[Bt];nt.push({vA:Ss,vB:Gn,index:Ca,min:Ci,max:Si,lodR1:Sa,lodEnd:Ma,slimEnd:Ii,whole:Cs,cells:ho}),At=it}await tn({type:"stage",stage:"expanding",frac:.6+.4*(de+1)/Te.length})}G.removeFromParent(),U.dispose(),je.meadow=performance.now(),console.info(`meadow repack: ${ee} blades, ${re+" of "+ae+(ve?" verts (phone: half the blades)":" verts")}, ${O.length} patterns, ${nt.length} sub-chunks (uint16) expanded in ${(performance.now()-oe).toFixed(0)} ms`),r.updateWorldMatrix(!0,!1);let We=new j;r.matrixWorld.decompose(new j,new eo,We),Q.vertexColors=!0,Q.needsUpdate=!0,ha(Q,"blade",!0,We.toArray(),!0,!0,!0);let et=[];nt.forEach((de,Pe)=>{let Ge=new ot;for(let[mt,dt]of Object.entries(xe))Ge.setAttribute(mt,K(dt,de.vA,de.vB));Qe&&Qe.paint(Ge,de.vA,de.vB),Ge.setIndex(new Ne(de.index,1)),de.index=null;let rt=new pt;rt.min.set(...de.min).divide(r.scale),rt.max.set(...de.max).divide(r.scale),Ge.boundingBox=rt,Ge.boundingSphere=rt.getBoundingSphere(new Ut),Ge.userData=q.userData;let Ve;Pe===0?(Ve=r,r.geometry=Ge):(Ve=new Ie(Ge,r.material),Ve.name=r.name+"_c"+Pe,Ve.userData=r.userData,Ve.castShadow=r.castShadow,Ve.receiveShadow=r.receiveShadow,r.parent.add(Ve),Ve.position.copy(r.position),Ve.quaternion.copy(r.quaternion),Ve.scale.copy(r.scale),ma.push(Ve)),et.push(Ve),an.push({mesh:Ve,c:de})}),q.dispose(),console.info(`blades: ${et.length} frustum-culled sub-chunks`),r.userData.keepPainted=!0,r.userData.shadowRole={material:x?.name,cast:!1,receive:!0,response:"meadow"};return}if(r.name===ye.nodes.meadowTable||r.parent?.name===ye.nodes.meadowTable){r.visible=!1;return}let P=(x?.name||"").startsWith(ye.prefixes.housePart);if(S&&!I&&!_&&!P){r.updateWorldMatrix(!0,!1);let G=new j;r.matrixWorld.decompose(new j,new eo,G),K5(r,Rr.points,G),ha(Q,"blade",!!r.geometry.attributes._height,G.toArray(),!!r.geometry.attributes._phase,!!r.geometry.attributes._root),r.geometry.attributes._root||console.warn("meadow: no _root attribute - blade LOD inactive (run scripts/optimize_glb.sh)"),Y5(r),r.geometry.attributes._phase||console.warn("meadow: no _phase attribute in the GLB - blades fall back to a patch-scale pseudo-random (re-export for per-blade wind)")}else if(C){r.updateWorldMatrix(!0,!1);let G=new j;r.matrixWorld.decompose(new j,new eo,G);let U=await f1(r,tn);if(U){if(Q.map=null,Q.transparent=!1,ha(Q,"petal",!0,G.toArray(),!1,!0),d0){let V=r.geometry.attributes._flower_root;d0.attach(r,O=>{let Y=Math.sin(V.getX(O)*12.9898+V.getZ(O)*78.233)*43758.5453;return Y-Math.floor(Y)})}r.castShadow=!1;let q=l1(r,U,!!d0);q&&(vi.push(q),ma.push(...q.meshes)),qe&&gn.push(r,...q?.meshes||[])}else Q.alphaTest=.5,Q.forceSinglePass=!0}else if(r.parent&&r.parent.name===ye.nodes.island&&I&&!C){if(To){let G=bd(r,o,ba.island,zr.level.value);un(G.material,Ft,Ht,Xt,{leafy:!0}),Ye.add(G),on.push(G)}$t&&$t.sampleGround(r),yo.grid||setTimeout(()=>{yo.grid||_5(r)},1500)}else if(r.name===ye.nodes.tree||R){let G=await r2(r);kt.init(G),Qf.push(r);{let V=r.geometry.attributes.position,O=G.min.y+.04*(G.max.y-G.min.y),Y=0,te=0,ee=0;for(let ae=0;ae<V.count;ae++)V.getY(ae)<=O&&(Y+=V.getX(ae),te+=V.getZ(ae),ee++);yo.trunk={x:ee?Y/ee:kt.cx,z:ee?te/ee:kt.cz,r:2.2,top:kt.base+.55*kt.height},console.log(`tree: root (${yo.trunk.x.toFixed(2)}, ${yo.trunk.z.toFixed(2)}) from ${ee} verts, crown centre (${kt.cx.toFixed(2)}, ${kt.cz.toFixed(2)}), ${kt.height.toFixed(1)} m tall`)}let U=tf(r.geometry);ha(Q,"tree",!1,[1,1,1],!1,!1,!1,U);let q=new Ur({depthPacking:Wr,side:ct});if(ha(q,"tree",!1,[1,1,1],!1,!1,!1,U),q.customProgramCacheKey=()=>"wood-depth-v166",R&&en(r.geometry,"_sroot")){let V=(O,Y)=>{let te=O.onBeforeCompile;O.onBeforeCompile=ee=>{te&&te(ee),ee.uniforms.uCrownMask=va.mask,ee.uniforms.uCrownBox=va.box,ee.uniforms.uLeafKeep=vn.uniforms.uLeafKeep,ee.uniforms.uBarkFlat=o2,ee.vertexShader=hf+F5+ee.vertexShader.replace("#include <project_vertex>",H5+N5+"#include <project_vertex>"),Y&&(ee.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+Ap+ee.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`+up))}};V(Q,!0),V(q,!1),q.customProgramCacheKey=()=>"wood-depth-v346"}r.customDepthMaterial=q}else if(z){let G=await r2(r);kt.init(G),Qf.push(r);let U=tf(r.geometry);ha(Q,"tree",en(r.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,U),M&&k&&t2(I);let q=Q.onBeforeCompile;if(Q.onBeforeCompile=V=>{if(q&&q(V),M){V.uniforms.uOilSun=Ft,V.uniforms.uOilLive=Xt,V.uniforms.uCanopyC=s0.centers,V.uniforms.uCanopyR=s0.radii,V.uniforms.uCanopyRight=s0.right,V.uniforms.uCanopyDepth=s0.depth;let O=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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

            float canopySkin(vec3 p) {
              float r=9.;
              for(int i=0;i<6;i++) {
                vec3 offset=p-uCanopyC[i];
                r=min(r,length(vec3(dot(offset,uCanopyRight),offset.y,dot(offset,uCanopyDepth))/uCanopyR[i]));
              }
              return smoothstep(.35,1.1,r);
            }
            `,Y=`uniform vec3 uOilSun; uniform float uOilLive;
`,te=en(r.geometry,"_leaf_pivot")?e2:"";te&&(V.uniforms.uCrownMask=va.mask,V.uniforms.uCrownBox=va.box,V.uniforms.uLeafKeep=vn.uniforms.uLeafKeep);let ee=en(r.geometry,"_leaf_seed");V.vertexShader=Y+(te?hf:"")+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed;
`+V.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`${te}
             vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${en(r.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${ee?"_leaf_seed":"0.5"};
             #include <project_vertex>`),V.fragmentShader=Po+O+xu+`uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed; varying float vLightBias;
            `+V.fragmentShader.replace("#include <map_fragment>",df).replace("#include <opaque_fragment>",`
              vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive));










              vec3 leafKey=normalize(sunDir+vec3(0.,.6,0.));
              float facing=clamp(dot(normalize(vOilNormal),leafKey)*.5+.5,0.,1.);








              float shell=pow(canopyTransmission(vOilPosition,sunDir),.7);
              float form=smoothstep(-0.55,0.65,vSunSide);
              float r1=fract(vLeafSeed*13.37), r2=fract(vLeafSeed*47.11+.31);

              float group=smoothstep(14.,56.,length(cameraPosition-vOilPosition));
              float score=mix(.40,.23,group)*facing+mix(.65,.78,group)*shell+mix(.18,.08,group)*(r1-.5);








              float thr=mix(0.66,0.33,form)+0.10*(1.0-meadowShadowFast())-0.6*vLightBias;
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


              float honey=smoothstep(10.2,15.8,vLeafRest.y+.35*(vLeafRest.x-31.));
              float skylight=smoothstep(-.45,.72,vOilNormal.y);
              value=clamp(value*.87+.047*honey+.13*(paint.r-.52)-.10*(1.-skylight),0.,1.);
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
              float backlit=pow(max(0.,dot(normalize(vOilPosition-cameraPosition),sunDir)),4.);
              float amber=nearLeaf*backlit*shell*(.22+.78*skyFace);
              col+=amber*vec3(.114,.080,.009);


              if(nearLeaf>0.){
                float skin=canopySkin(vOilPosition), shaded=1.-smoothstep(.30,.75,value);
                col*=mix(1.,mix(.66,1.10,skin),nearLeaf*shaded);
                col+=nearLeaf*shaded*skin*skyFace*skyFace*(.3+1.4*r1)*vec3(.012,.036,.024);
                col+=nearLeaf*shaded*(1.-skyFace)*skin*(.2+.9*r2)*vec3(.024,.036,.005);
              }
              if(plate>0.)col=mix(col,paintedCrown(vLeafRest,vSunSide,r2),plate);


              vec3 through=normalize(vOilPosition-cameraPosition);
              float against=smoothstep(.30,.88,dot(through,sunDir));
              if(against>0.){
                float thin=pow(canopyTransmission(vOilPosition,through),.30);
                thin=clamp(smoothstep(.16,.92,thin)+.30*(spray-.5)+.42*(paint.r-.5)+.30*(r2-.5),0.,1.);
                vec3 glow=mix(vec3(.040,.098,.030),vec3(.150,.255,.038),smoothstep(.12,.52,thin)); glow=mix(glow,vec3(.285,.405,.052),smoothstep(.50,.98,thin))*(.58+.36*r1+.50*skyFace);
                col=mix(col,max(col,glow),against*smoothstep(.05,.45,thin)*(1.-.85*smoothstep(.22,.62,value)));
              }


              float edge=1.-smoothstep(.48,.91,diffuseColor.a);
              outgoingLight=col*mix(mix(brush,1.,.58*edge),1.,.55*group);
              outgoingLight+=nearLeaf*edge*lit*vec3(.042,.044,.008);
              #include <opaque_fragment>`)}V.fragmentShader=V.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},M){let V=new Ur({depthPacking:Wr,map:I,alphaTest:.5,side:ct});ha(V,"tree",en(r.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,U);let O=V.onBeforeCompile;V.onBeforeCompile=Y=>{O(Y),en(r.geometry,"_leaf_pivot")&&(Y.uniforms.uCrownMask=va.mask,Y.uniforms.uCrownBox=va.box,Y.uniforms.uLeafKeep=vn.uniforms.uLeafKeep,Y.vertexShader=hf+Y.vertexShader.replace("#include <project_vertex>",e2+`
#include <project_vertex>`)),Y.fragmentShader=Y.fragmentShader.replace("#include <map_fragment>",df)},V.customProgramCacheKey=()=>"leaf-depth-v223-"+r.name,r.customDepthMaterial=V}Q.customProgramCacheKey=()=>"treecards-"+r.name,console.log(`tree cards: ${r.geometry.attributes.position.count} verts, tint ${S?"COLOR_0":"none"}, canopy ${kt.height.toFixed(1)} m x ${kt.uWidth.value.toFixed(1)} m`)}else r.name.includes(ye.substrings.clothes)&&(r.userData.shadowDynamic=!0,C1(Q),bt.pending=r);let W=S&&!I&&!_&&!(x?.name||"").startsWith(ye.prefixes.housePart)||C,F=r.userData.uniformPlaster||L||H||D||_||z||W;F||un(Q,Ft,Ht,Xt,{wind:r.name===ye.nodes.tree||R,turf:r.parent?.name===ye.nodes.island,glass:!!x?.name?.startsWith(ye.prefixes.houseWindow),roof:x?.name===ye.materials.roofPaint1||x?.name===ye.materials.roofPaint2,bark:R,soft:r.name.includes(ye.substrings.clothes),stiff:qe&&r.name.includes(ye.substrings.clothes),skim:x?.name===ye.materials.boat||x?.name===ye.materials.pier,trim:x?.name===ye.materials.houseRoofEdgeTrim,houseCentre:new j(...wl.center),ground:r.parent?.name===ye.nodes.island?To:null,bank:{level:zr.level,time:wo.t}}),r.userData.keepPainted=!0,r.userData.shadowRole={material:x?.name,cast:r.castShadow,receive:r.receiveShadow,response:z?"translucent canopy":W?"meadow":F?"authored sun/fill":"shared sun/fill"};let N=r.geometry.userData.lod&&s.get(r.geometry.userData.lod.id);N&&dr?N.near?r.userData.lodPending={near:N.near,far:N.far||null}:N.far&&(r.userData.lod={near:r.geometry.index,far:N.far,on:"near"},dr.add(r)):Hn&&!N&&!W&&!z&&!C&&r.geometry.index&&r.geometry.index.count>=lf*3&&Hn.push(r),ga&&!W&&!z&&!C&&r.geometry.index&&r.geometry.index.count>=lf*3&&ga.push(r)},l=[];t.traverse(r=>{r.isMesh&&l.push(r)});let h=[],u=performance.now();for(let r=0;r<l.length;r++){let y=l[r];performance.now()-u>4&&(ro({type:"stage",stage:"building",frac:r/l.length}),await pn(),u=performance.now()),Mf=performance.now();let x=performance.now();await a(y),ht&&h.push([y.name,Math.round(performance.now()-x)])}ht&&(je.visits=h.sort((r,y)=>y[1]-r[1]).slice(0,8)),je.visited=performance.now(),Ye.add(t),on.push(t),Ke.doors=(()=>{let r=t.getObjectByName(ye.nodes.house);return r?Kn.map(y=>r.localToWorld(new j(...y.at))):[]})(),n&&(Ke.view=Lp(n,xt)),Ke.door=Ke.doors[0]||null;{let r=t.getObjectByName(ye.nodes.house);if(r){r.updateWorldMatrix(!0,!1);let y=r.matrixWorld.clone().invert(),x=new j;ws.setKeepOut((I,S)=>(x.set(I,r.matrixWorld.elements[13],S).applyMatrix4(y),x.x>-5.3&&x.x<8.32&&x.z>-8.18&&x.z<1.16))}}let A,f=!1;Ke.prefetch=()=>{if(f||$e.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;f=!0;let r=s1(hi);A=caches.open("isola-world").then(async y=>{if(await y.match(r))return null;let x=await fetch(r,{priority:"low"});if(!x.ok)return null;let I=0,S=hi?2192220:1905408,k=await(x.body&&typeof TransformStream=="function"?new Response(x.body.pipeThrough(new TransformStream({transform(M,z){I+=M.byteLength,Ke.state==="loading"&&(Ke.progress=Math.max(Ke.progress||0,.55*Math.min(I/S,1))),z.enqueue(M)}}))):x).blob();return k.size!==(hi?2192220:1905408)?null:(y.put(r,new Response(k)).catch(()=>{}),k)}).catch(()=>null),A.then(()=>setTimeout(()=>{A=null},15e3))},Ke.load=async()=>{if(Ke.state!=="idle"||$e.has("nohouse"))return;Ke.state="loading",Ke.t0=performance.now();let r=Ke.T={};Ke.progress=0;let y=A;A=null;let x,I=Es;try{if(x=j5(),hi){let R=new Aa().setWorkerLimit(bi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Je);I=new Ni().setMeshoptDecoder(Ea).setKTX2Loader(R)}let{loadInterior:S}=await import("./interior-XNJ3GPJP.js");await S({approaching:y,yieldTask:pn,THREE:Xe,scene:Ye,loader:I,phone:hi,still:ko,levelsWorker:$e.has("nolevels")?null:new URL("./simplify-worker.js?v="+Nn,import.meta.url).href,onProgress:R=>{Ke.T===r&&Ke.state==="loading"&&(Ke.progress=Math.max(Ke.progress,R))},root:t,collide:yo,memoryTier:qe,marks:r,lookat:_f,pose:$e.get("interior"),renderer:Je,camera:Oe,fly:In,clipAlso:[ye.nodes.meadow,ye.nodes.island],roof:{box:i0,names:ye}}),Ke.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-Ke.t0)} ms`),Ke.pending&&(Or().show("100%",null),window.HOUSE_WALK.enter())}catch(S){Ke.state="failed",Or().hide(),console.error("the house failed to load",S)}finally{Ke.pending&&(Ke.pending=!1,bn.releaseMovement()),x?.(),I!==Es&&I.ktx2Loader.dispose()}},$e.has("interior")&&Ke.load();let c=()=>{--Sf===0&&Ea.useWorkers?.(0),xa&&xa.dispose()},m=async()=>{let r=x=>ro({type:"stage",stage:"warming",frac:x}),y;for(let x=0;x<2;x++)try{r(.035),y=await(c0||(bs||z2()).then(I=>a2(I,bi)));break}catch(I){console.warn("meadow load",I),await Promise.allSettled([Vi(h2),Vi(m2)])}finally{c0=bs=null}if(c(),!y){Zh("The meadow could not load.");return}{r(.09);let x=y.scene;y=null,x.userData.terrainProfile!==ya.version&&console.warn("meadow: terrain profile "+x.userData.terrainProfile+" vs the core's "+ya.version);let I=[];x.traverse(S=>{S.isMesh&&I.push(S)});for(let S of I)await tn(),await a(S);if(r(.19),$t&&$t.clearMeadow(x,KA),Ha(x,new Set),an.length&&!$e.has("capture")){x.updateMatrixWorld(!0);let S=an[0].mesh,R=[...YA(),Of.material(S.material)].filter(k=>k!==S.material).map(k=>$A(S,k));await P0(Xe,Je,Ye,x,R,"meadow",null,k=>r(.19+.19*k)).catch(k=>console.warn("meadow staging",k))}Ye.add(x),on.push(x),je.meadowReady=performance.now(),c1().then(S=>{S&&console.info(`cache: ${S} old world file${S>1?"s":""} removed`)})}};{let r=await G5,y=null,x=null;if(t.traverse(I=>{I.isMesh&&I.userData.treeBark&&I.geometry.attributes._tree_id&&(y=I),I.isMesh&&I.userData.treeCards&&I.geometry.index&&en(I.geometry,"_leaf_pivot")&&(x=I)}),y&&r&&pp(r,ua(y.geometry),x&&ua(x.geometry)))if(o2.value.setRGB(...r.flat),sp(y.geometry,Float32Array.from(r.girth,I=>I>=255?1:I/1e3)),y.geometry.userData.pruned===(qe?"phone":"full")){if(je.treePrune={mode:"baked"},x){let I=ef(x.geometry,"_leaf_seed");vn.attach(x,S=>I.getX(S),!0)}}else{let I=k=>P5(t,vn.keep,r,k==="off"?null:M=>{let z=r.unitOf1[M];return z!==65535&&(r.flags[z]&(k==="all"?1:2))!==0},tn),S=new Map;for(let k of ht?Zc:[ut.treePrune])await pn(),S.set(k,await I(k));await pn(),Bs=gp({data:r,bark:y,leaf:x,leafLod:vn,leafRows:x&&ua(x.geometry),judge:k=>S.get(k),keepFull:ht});let R=Bs.apply(ut.treePrune);je.treePrune=R,console.info(`crown (${R.mode}): ${R.shootsDropped} of ${R.shoots} shoots out (${R.judged} judged bare or outside), bark ${R.bark[0]} -> ${R.bark[1]} tris${R.barkFar?`, its far level ${R.barkFar[0]} -> ${R.barkFar[1]}`:""}, leaves ${R.leaf?R.leaf[0]+" -> "+R.leaf[1]:"-"} tris (drawn ${R.leavesDrawn}) in ${R.ms} ms`)}else if(y&&console.warn("tree-prune.bin does not fit this world file; the crown is drawn whole"),x){let I=ef(x.geometry,"_leaf_seed");vn.attach(x,S=>I.getX(S))}if(ht&&(window.CROWN_PRUNE=Bs),y&&!y.castShadow){let I=T1(y.geometry.attributes.position,ca.trunk_base_world,10.5);I&&(Ye.add(I),gn.push(I))}}je.twigs=performance.now(),await pn();let d=hu(t,ye);if(d){if(oo.has("warp"))for(let r of d.spots)r.add(W5(r,i0));g0.setRoof(d.spots,d.yaw)}t.traverse(r=>{r.isMesh&&r.material?.name===ye.materials.chimneyFlue&&r.material.color.setHex(1971729)});{let r=t.getObjectByName(ye.nodes.house),y=null;if(t.traverse(x=>{x.isMesh&&x.material?.name===ye.materials.doorStep&&(y=x)}),r){r.updateWorldMatrix(!0,!1);let x,I,S=[];r.traverse(_=>{_.material?.name?.startsWith(ye.prefixes.houseWindow)&&_.geometry.attributes.position.count===4&&S.push(_),_.material?.name===ye.materials.houseRearDoor&&(x=_),_.material?.name===ye.materials.housePaintRetint&&(I=_)}),Dh(t,ye,r);let R=y1(),k=a0=w1(),M=new wr().setFromMatrix4(r.matrixWorld).invert();for(let _ of[R,k])pc(_.material,Ft,Ht,Po,Xt,null,_===k),_.userData.houseWarp=!0,_.castShadow=!0,_.userData.keepPainted=!0,r.add(_),pa.add(_);R.geometry.boundingSphere.radius+=.09,R.customDepthMaterial=new Ur({depthPacking:Wr,side:ct});for(let _ of[R.material,R.customDepthMaterial])$u(_,wn,wo.t,M);Ud(Xe,x,_=>un(_,Ft,Ht,Xt),I,r,S),r.traverse(_=>{if(_.userData.doorHardware===void 0)return;_c(_.geometry);let{broad:P}=_.userData,W=_.geometry.index?.array;delete _.userData.broad,P&&W&&h0&&(_.userData.lod={near:_.geometry.index,far:null,on:"near",fine:[{error:.004,index:new Ne(Uint16Array.from(P,F=>W[F]),1)}]},h0.add(_))});let{w:z,d:C}=_n,Q=r.localToWorld(new j(_n.x,0,_n.z)),T=new j(1,0,0).transformDirection(r.matrixWorld),L=new j(0,0,1).transformDirection(r.matrixWorld),H=new Fe(T.x,T.z).normalize();yn.c.value.set(Q.x,Q.z,H.x,H.y),yn.half.value.set(z/2+.06,C/2+.06),To&&(To.uniforms.uStoneFrame.value.copy(yn.c.value),To.uniforms.uStoneHalf.value.set(z/2,C/2));let D=r.localToWorld(new j((xt.x[0]+xt.x[1])/2,0,(xt.z[0]+xt.z[1])/2));if(yn.hc.value.set(D.x,D.z,H.x,H.y),yn.hh.value.set((xt.x[1]-xt.x[0])/2-.42,(xt.z[1]-xt.z[0])/2-.42),To&&(To.uniforms.uHomeFrame.value.copy(yn.hc.value),To.uniforms.uHomeHalf.value.copy(yn.hh.value)),y){y.updateWorldMatrix(!0,!1);let _=y.geometry.index?y.geometry.toNonIndexed():y.geometry.clone(),P=r.matrixWorld.clone().invert().multiply(y.matrixWorld),W=_.attributes.position,F=new j,N=new j,G=[],U=-1e9,q=1e9;for(let O=0;O<W.count;O+=3){if([0,1,2].every(ae=>(F.fromBufferAttribute(W,O+ae).applyMatrix4(P),O0.old(F.x,F.y,F.z))))continue;let Y=0,te=0;for(let ae=0;ae<3;ae++)F.fromBufferAttribute(W,O+ae).applyMatrix4(P),Y+=F.x/3,te+=F.z/3;if(!(Y>1.3&&Y<3.16&&te>.62&&te<1.56)){G.push(O);continue}for(let ae=0;ae<3;ae++)N.fromBufferAttribute(W,O+ae).applyMatrix4(y.matrixWorld),U=Math.max(U,N.y),q=Math.min(q,N.y)}if(U>-1e8){let O=new ot;for(let[oe,Z]of Object.entries(_.attributes)){let $=new Z.array.constructor(G.length*3*Z.itemSize);G.forEach((me,he)=>$.set(Z.array.subarray(me*Z.itemSize,(me+3)*Z.itemSize),he*3*Z.itemSize)),O.setAttribute(oe,new Ne($,Z.itemSize,Z.normalized))}y.geometry.dispose(),y.geometry=O,q-=.23;let Y=U-q,te=ju(z,Y,C);te.applyMatrix4(new tt().makeBasis(T,new j(0,1,0),L).setPosition(Q.x,q+Y/2,Q.z)),te.applyMatrix4(y.matrixWorld.clone().invert());let ee=y.material.clone();pc(ee,Ft,Ht,Po,Xt),Ju(ee);let ae=new Ie(te,ee);ae.name="IQ_door_step_stone",ae.castShadow=y.castShadow,ae.receiveShadow=y.receiveShadow,ae.userData={...y.userData},ae.position.copy(y.position),ae.quaternion.copy(y.quaternion),ae.scale.copy(y.scale),y.parent.add(ae)}let V=Kn.find(O=>O.tint&&O.frame===ye.materials.doorStep);if(V){let O=y.geometry.index?y.geometry.toNonIndexed():y.geometry,Y=O.attributes.position,te=r.matrixWorld.clone().invert().multiply(y.matrixWorld),ee=new j,ae=[],oe=[];for(let Z=0;Z<Y.count;Z+=3){let $=0,me=0,he=0,ue=1e9;for(let le=0;le<3;le++)ee.fromBufferAttribute(Y,Z+le).applyMatrix4(te),$+=ee.x/3,me+=ee.y/3,he+=ee.z/3,ue=Math.min(ue,ee.y);($>V.x[0]-.08&&$<V.x[1]+.08&&he>V.hinge[1]-.105&&he<V.hinge[1]+.035&&ue>V.y[0]-.025&&me>V.y[0]+.01?oe:ae).push(Z)}if(oe.length){let Z=ve=>{let le=new ot;for(let[Me,ze]of Object.entries(O.attributes)){let ke=new ze.array.constructor(ve.length*3*ze.itemSize);ve.forEach((se,pe)=>ke.set(ze.array.subarray(se*ze.itemSize,(se+3)*ze.itemSize),pe*3*ze.itemSize)),le.setAttribute(Me,new Ne(ke,ze.itemSize,ze.normalized))}return le},$=Z(ae),me=Z(oe);for(let ve of[$,me])ve.computeBoundingSphere(),ve.computeBoundingBox();O!==y.geometry&&O.dispose(),y.geometry.dispose(),y.geometry=$;let he=y.material.clone();he.onBeforeCompile=y.material.onBeforeCompile,he.customProgramCacheKey=y.material.customProgramCacheKey,he.color.multiply(new lt(...V.tint)),he.name=y.material.name+"_frame";let ue=new Ie(me,he);ue.name="IQ_rear_door_frame",ue.castShadow=y.castShadow,ue.receiveShadow=y.receiveShadow,ue.userData={...y.userData},ue.position.copy(y.position),ue.quaternion.copy(y.quaternion),ue.scale.copy(y.scale),y.parent.add(ue),_c(me)}}_c(y.geometry)}}}console.info("shadow-audit-v166 "+JSON.stringify(ma.map(r=>({name:r.name,...r.userData.shadowRole,movingDepth:!!r.customDepthMaterial}))));{let r=t.getObjectByName(ye.nodes.island),y=new pt().setFromObject(r||t);wn.init(y)}if(window.S=Ye,window.RENDERER=Je,window.CAM=Oe,window.CTRL=zf,window.PHYS={Wind:Is,Grass:wn,Tree:kt,Cloth:bt,Part:Hf},H2(!0),je.halve0=performance.now(),qe){let r=[];G0(Ye,y=>r.push(y),wa);for(let y of r)Oi(y,1024)&&await tn()}je.halve=performance.now();let g=Hn&&Hn.length?qp(Ye,Hn):[],p=ga&&ga.length?Kp(ga):null,w=r=>!!r.material?.name?.includes(ye.substrings.bark),b=r=>!!r.userData.sashRanges||(r.name===ye.nodes.island||r.parent?.name===ye.nodes.island)&&!r.userData.lod?.far||!!r.geometry.attributes._leaf_pivot||!!r.geometry.attributes._root3q||r===bt.mesh||r===bt.pending;if(dr&&pr&&!$e.has("fulldetail")){mi=Af(uf(Ye,1500,b));for(let{o:r}of mi)(w(r)||r.name===ye.nodes.island||r.parent?.name===ye.nodes.island)&&(r.userData.keepThin=0)}bf=JA(ma,ye),Bf=[...bf,...vi.flatMap(r=>r.meshes).map(r=>({mesh:r,drift:.95}))],a0&&(a0.geometry.computeBoundingBox(),Bf.push({mesh:a0,drift:.35}));{let r=t.getObjectByName(ye.nodes.house);r&&(r.updateWorldMatrix(!0,!1),xi=Ds(r.matrixWorld))}Ye.traverse(r=>{let y=Fc(r,ye);y&&ko.add(r,y)});let v=Ha(Ye,new Set([(bt.mesh||bt.pending)&&(bt.mesh||bt.pending).geometry,...g.map(r=>r.geometry)]));if(console.info(`memory: ${(v/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),je.release=performance.now(),oo.has("warp")){let r=i0,y={uHB0:{value:r.min.clone()},uHB1:{value:r.max.clone()}},x=S=>{Object.assign(S.uniforms,y);let R=/uniform mat4 uShMatrix/.test(S.vertexShader)&&/vShCoord\s*=/.test(S.vertexShader);S.vertexShader=`uniform vec3 uHB0, uHB1;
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
          #include <project_vertex>`)},I=S=>{if(S.userData.warped)return;S.userData.warped=!0;let R=S.onBeforeCompile,k=S.customProgramCacheKey.bind(S);S.onBeforeCompile=(M,z)=>{R&&R(M,z),x(M)},S.customProgramCacheKey=()=>k()+"-warp",S.needsUpdate=!0};Ye.traverse(S=>{if(!(!S.isMesh||!S.userData.houseWarp)){for(let R of Array.isArray(S.material)?S.material:[S.material])I(R);S.castShadow&&(S.customDepthMaterial?I(S.customDepthMaterial):(S.customDepthMaterial=new Ur({depthPacking:Wr}),I(S.customDepthMaterial),S.userData.shadowStatic=!0))}})}let E=ma.find(r=>r.userData.treeBark)?.material.map,B=v1(ca.trunk_base_world,lo,E);if(un(B.material,Ft,Ht,Xt,{bark:!0}),B.castShadow=!0,B.userData.shadowStatic=!0,Ye.add(B),on.push(B),ko.add(B,.05),pa.add(B),To&&oo.has("grass")){let r=Bd(lo,wn,o,$t?.footprint,ba.island);un(r.material,Ft,Ht,Xt,{leafy:!0}),Ye.add(r),on.push(r),ko.add(r,Fc(r,ye));let y=o&&Md(lo,wn,o,qe);y&&(un(y.material,Ft,Ht,Xt,{turf:!0}),Ye.add(y),on.push(y),If.add(y),ko.add(y,Fc(y,ye)));{let x=Yd(lo,zr.level.value,(I,S,R)=>Js(I,S,o,$t?.footprint)<R,qe);un(x.material,Ft,Ht,Xt),Ye.add(x),on.push(x),ko.add(x,.05),qe&&gn.push(x)}{let x=cu(lo,{level:zr.level,time:wo.t},qe);un(x.material,Ft,Ht,Xt,{leafy:!0}),Ye.add(x),on.push(x),x.userData.lod={near:x.geometry.index,far:new Ne(new x.geometry.index.array.constructor(0),1),on:"near"},u0.add(x),gn.push(x);let I=lu(lo,{level:zr.level},qe);I.userData.lod={near:I.geometry.index,far:x.userData.lod.far,on:"near"},Ye.add(I),on.push(I),u0.add(I),gn.push(I)}}if(oo.has("tree")){let[r,y,x,I]=await Promise.all([fetch("./tree-grown.bin?v="+xn).then(Q=>Q.arrayBuffer()).then(_d),fetch("./tree-masses.json?v="+xn).then(Q=>Q.json()),fetch("./tree-paint-value.json?v="+xn).then(Q=>Q.json()),new Vn().loadAsync("./tree-paint-value.png?v="+xn)]);I.colorSpace=yr,I.minFilter=Wt,I.generateMipmaps=!1;let S=ca.trunk_base_world,R=r.cutY,k=null,M=null;if(Ye.traverse(Q=>{if(Q.userData.treeCards&&(k=k||Q.material.map,Q.visible=!1,Q.castShadow=!1),Q.userData.treeBark){M=M||Q.material.map;let T=Q.material,L=T.onBeforeCompile,H=T.customProgramCacheKey.bind(T);T.onBeforeCompile=(D,_)=>{L&&L(D,_),D.vertexShader=`varying float vCutY;
`+D.vertexShader.replace("#include <project_vertex>",`vCutY = (modelMatrix * vec4(transformed, 1.0)).y;
#include <project_vertex>`),D.fragmentShader=`varying float vCutY;
`+D.fragmentShader.replace("void main() {",`void main() {
 if (vCutY > `+R.toFixed(3)+") discard;")},T.customProgramCacheKey=()=>H()+"-cut",T.needsUpdate=!0,Q.castShadow=!1}}),!k){k=xa?await xa.loadAsync("./tree-leaf-atlas.ktx2?v="+xn):await new Vn().loadAsync("./tree-leaf-atlas.webp?v="+xn),k.flipY=!1,k.colorSpace=mo,k.wrapS=k.wrapT=Rs,k.needsUpdate=!0,t2(k);let[Q,T]=r.treeBox;kt.init(new pt(new j(...Q),new j(...T))),yo.trunk&&(yo.trunk.x=S[0],yo.trunk.z=S[2])}let z=x.base,C={tex:I,box:new vt(z[0]+x.x0,z[1]+x.y0,1/(x.x1-x.x0),1/(x.y1-x.y0))};for(let Q of zd({grown:r,atlas:k,barkMap:M,leafCutout:df,domes:y.masses,sun:Ft,shadow:Ht,shadowFrag:Po,tree:kt,time:wo.t,paint:C,trunk:{cutY:R,uv:r.run,base:S},wind:Is,sceneSun:Ft,sceneLive:Xt}))Ye.add(Q)}(async()=>{ro({type:"stage",stage:"warming"});let r=Promise.resolve(null);$t&&(r=$t.build().catch(C=>(console.error("station failed",C),null)));try{await m()}catch(C){console.error("meadow",C),lr("The meadow could not load.");return}let y=await r;$t&&y&&(pa.add($t.picnic),pa.add($t.seat)),await pn(),pa.update(Oe),If.update(Oe),u0.update(Oe);let x=o1(Xe,Ye,Oe,{hides:xi?.from(Oe.position)?C=>xi.hides(C):null,boxes:C=>ko.boxesNow(C)});try{await nn.prepare(Ye,Oe,x.now)}catch(C){console.warn("compileAsync",C)}je.compiled=performance.now();let I=[];if(G0(Ye,C=>{!C.isDataTexture&&!C.isVideoTexture&&!C.isCubeTexture&&C.version&&C.image?.width&&C.image?.height&&C.image.complete!==!1&&I.push(C)}),await e1(Je,I,C=>ro({type:"stage",stage:"warming",frac:.415+.15*C})),je.uploaded=performance.now(),je.programs=await r1(Je,pn),je.bindings=performance.now(),!$e.has("capture")){let C=l.filter(Q=>Q.visible&&!Q.isSkinnedMesh&&!Q.geometry.userData.dynamic&&!Array.isArray(Q.material)&&Q.geometry.attributes.position?.count>=16e3);if(C.length){let Q=T=>ro({type:"stage",stage:"warming",frac:.565+.185*T});await P0(Xe,Je,Ye,new Ot,C,"island",null,Q).catch(T=>console.warn("island staging",T))}}je.staged=performance.now(),ro({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(C=>requestAnimationFrame(C));let S=performance.now();qf(),je.warm=[Math.round(performance.now()-S)],ro({type:"stage",stage:"warming",frac:.94});let R=t1(Je.getContext());if(bt.pending){let C=bt.pending;await bt.prepare(C,pn),bt.pending=null;let Q=k1(L=>un(L,Ft,Ht,Xt));if(Ye.add(Q),on.push(Q),pa.add(Q),qe&&(Q.castShadow=!1,gn.push(Q)),!C.castShadow){let L=D1(bt);L&&(Ye.add(L),gn.push(L))}let T=C.userData.lodPending;if(T&&dr){C.userData.lodPending=null;for(let L of["near","far"])T[L]&&(T[L]=bt.line.thin(T[L]));C.userData.lod={near:T.near,far:T.far,on:"near"},C.geometry.setIndex(T.near),dr.add(C)}}await R,ro({type:"stage",stage:"warming",frac:1}),await pn(),je.warmed=performance.now(),W0(Ye,Je,wa),setTimeout(()=>W0(Ye,Je,wa),15e3),je.ready=performance.now(),setTimeout(()=>n1(Je,x.later,C=>nn.prepareOne(C,Ye,Oe)).then(C=>{je.allPrograms=[C,performance.now()]},C=>console.warn("later shaders",C)),250),!$e.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let C=document.querySelector("meta[name=rooms]")?.getAttribute("content");C&&!$e.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:C,fetchPriority:"low"}))},4e3),$t&&y&&import("./host-MPY4BTQ4.js").then(({createSeat:C})=>{so=C({renderer:Je,camera:Oe,scene:Ye,station:$t,sea:Pn,pano:mr.panoTex,onChange:Q=>{ws.setQuiet(Q),Q||(Oe.fov=In.fov0,Oe.updateProjectionMatrix(),bn.releaseMovement(),bn.syncFromCamera())}}),ht&&(window.FISHSEAT=so),so&&$e.get("fish")==="seat"&&so.sit()}).catch(C=>console.warn("the fishing seat did not load",C)),$t&&ht&&(window.STATION=$t);let k=(C,Q)=>Math.round(je[Q]-je[C]);console.info(`load: fetch ${k("t0","fetched")} ms, parse ${k("fetched","parsed")} ms, build ${k("parsed","visited")} ms, finish ${k("visited","ready")} ms (warm-up included)`),window.T_LOAD=je;let M=document.getElementById("loading");if(M.style.opacity=0,setTimeout(()=>M.remove(),700),ro({type:"ready"}),L2.ready(),dr&&!$e.has("fulldetail")&&Sh(Ye),y0.ready(),ht&&$e.get("off")){let C=new Set($e.get("off").split(","));if(C.has("post")&&F2(!1),C.has("mirror")&&(ut.noMirror=!0),C.has("shadow")&&(Je.shadowMap.enabled=!1),C.has("meadow"))for(let{mesh:Q}of an)Q.visible=!1;C.has("tree")&&Ye.traverse(Q=>{Q.isMesh&&Q.geometry.attributes._tree_id&&(Q.visible=!1)}),C.has("water")&&Pn&&(Pn.visible=!1),console.info("off: "+[...C].join(", "))}if(Es.loadAsync("./fish.glb?v="+xn).then(C=>{let Q=null;C.scene.traverse(T=>{T.isMesh&&!Q&&(Q=T)}),Q&&ws.leap.setModel(Q)}).catch(C=>console.warn("fish.glb did not load; no fish leaps",C)),p){for(let C of p)ko.has(C.o)&&(C.corners=C.positions.slice());je.lightenPending=!0,Yp(p,{workerUrl:new URL("./simplify-worker.js?v="+Nn,import.meta.url).href,ratio:.04,error:.4,fine:{errors:L5,moving:ga.filter(C=>C.customDepthMaterial?.customProgramCacheKey?.()==="wood-depth-v346"||C===bt.mesh||C===bt.pending)}}).then(C=>{je.mirrorFar=C;for(let Q of p)Q.o.userData.lod&&Cf.add(Q.o),Q.corners&&(ko.levelsOf(Q.o,Q.corners),Q.corners=null);console.info("mirror levels (desktop): "+C.map(Q=>`${Q[0]} ${Q[1]} -> ${Q[2]}`).join("; ")+` in ${C[0]?C[0][3]:0} ms`)},C=>console.warn("mirror levels failed; the mirror keeps every triangle",C)).finally(()=>{je.lightenPending=!1})}let z=()=>{if(!mi)return;let C=uf(Ye,1500,T=>b(T)||mi.some(L=>L.o===T)).filter(T=>T.geometry.attributes.position.array),Q=bt.mesh?.userData.lod?[bt.mesh]:[];jp([...mi,...Af([...C,...Q])],{workerUrl:new URL("./simplify-worker.js?v="+Nn,import.meta.url).href,each:T=>{T.o.userData.lod.fine&&h0.add(T.o),ko.has(T.o)&&ko.levelsOf(T.o,T.positions)}}).then(T=>{je.eyeLevels=T,console.info("eye levels (phone): "+T.map(L=>L.join(" ")).join("; ")+` in ${T.ms} ms`)},T=>console.warn("no eye levels; the near ones stay",T))};if(Hn?.length||z(),Hn&&Hn.length){je.lightenPending=!0;let C=(bt.mesh||bt.pending)&&(bt.mesh||bt.pending).geometry;Vp(Hn,g,{workerUrl:new URL("./simplify-worker.js?v="+Nn,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([C])}).then(Q=>{je.lightened=Q;for(let T of Hn)T.userData.lod&&(dr.add(T),ko.levelsOf(T));console.info("lightened (phone): "+Q.map(T=>`${T[0]} ${T[1]} -> ${T[2]} near / ${T[3]} far tris`).join("; ")+` in ${Q[0]?Q[0][4]:0} ms`)},Q=>{console.warn("lightening failed; the phone keeps every triangle",Q),Ha(Ye,new Set([(bt.mesh||bt.pending)&&(bt.mesh||bt.pending).geometry]))}).finally(()=>{je.lightenPending=!1,je.lighten=performance.now(),z()})}if(En.readyAt||(En.readyAt=performance.now()),qe){let C=new po,Q=new tt,T=new Ut;bt.seen=()=>{let L=bt.mesh;return!L||L.castShadow||!L.visible?!!L&&L.castShadow:(L.geometry.boundingSphere||L.geometry.computeBoundingSphere(),T.copy(L.geometry.boundingSphere).applyMatrix4(L.matrixWorld),T.radius+=1,Q.multiplyMatrices(Oe.projectionMatrix,Oe.matrixWorldInverse),C.setFromProjectionMatrix(Q),C.intersectsSphere(T))}}$e.get("tier")==="phone"&&Bn.wholeLadder()})()},e=>{Vi(yf),console.error("island_world.glb failed to parse",e),lr("The island could not load.")});var _2=!0,nn=$m({renderer:Je,samples:ht&&+$e.get("msaa")||(qe&&!Tf?4:2),halfKuwahara:!1});g2=!0;ZA(nn.target);ht&&(window.POST=nn);var L2=Km({renderer:Je,scene:Ye,extraTextures:wa,build:Nn,overlay:$e.has("stats"),tier:()=>({memory:qe,touch:document.body.classList.contains("touch"),applied:En.applied,ladderOn:En.on}),load:()=>je,targets:()=>{let e=Je.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...nn.targets()),Pn){let n=Pn.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return pi.light&&pi.light.shadow.map&&t.push({name:"shadow",w:pi.light.shadow.mapSize.x,h:pi.light.shadow.mapSize.y,bpp:8}),p0.cache&&t.push({name:"shadow cache",w:p0.cache.width,h:p0.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(wo.on=!1);B2();function F2(e){_2=e}var{SUN:pi,placeSun:X5,setLiveLight:H2,updateShadowMapSize:$5,updateShadowUniforms:Z5}=yp({scene:Ye,oilSun:Ft,plasterLive:Xt,visibleSunOn:Df,shadow:Ht,knobs:ut}),p0=wp({renderer:Je,light:pi.light,knobs:ut});ht&&(window.SHADOW_CACHE=p0);{let e=Je.shadowMap,t=e.render,n=kt,o=new Fe,s=n.uBranch.value.map(()=>new Fe);e.render=function(...i){if(!(qe&&ut.shadowHold&&ut.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,i);let a=n.uFlutter.value,l=[Et.heave.value,Et.roll.value,Et.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((h,u)=>{s[u].copy(h),h.set(0,0)}),n.uFlutter.value=0,Et.heave.value=Et.roll.value=Et.pitch.value=0;try{return t.apply(this,i)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((h,u)=>h.copy(s[u])),n.uFlutter.value=a,[Et.heave.value,Et.roll.value,Et.pitch.value]=l}}}if(ht){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:j,MathUtils:Rt,camera:Oe,FLY:In,setCamMode:b2,restoreHero:Lf,LOOKAT:_f,HOME_DROP:x2,postMat:nn.material,Wind:Is,WIND:wo,placeSun:X5,HORIZON:D5,applyHorizon:E2,COLLIDE:yo,groundY:lo,windowVariants:Rc,TERRAIN_PROFILE:ya,setPainterly:F2,setLiveLight:H2,VISIBLE_SUN:w0,BUILD:Nn})}var ey=document.getElementById("fps"),pf=0,gf=performance.now(),gi=performance.now(),xs=0,l0=0,ys=Ia;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{gi=performance.now()},{passive:!0});var s2=0,vf=performance.now(),xf=new j;function N2(){if(!Ke.door||Ke.state==="ready"||Ke.pending||$e.has("nohouse"))return;Oe.getWorldDirection(xf);let e=!1;for(let t of Ke.doors){let n=t.x-Oe.position.x,o=t.z-Oe.position.z,s=Math.hypot(n,o);s>30||Math.abs(Oe.position.y-t.y)>3||(Ke.state==="idle"&&s<20&&Ke.prefetch(),s<4.5&&n*xf.x+o*xf.z>.35*s&&(e=!0))}Ke.byDoor=e,e?Or().show(Ke.state==="failed"?"try again":LA.in,()=>{In.on||b2("fly"),bn.releaseMovement(),Ke.pending=!0,Or().show("0%",null),Ke.state==="failed"&&(Ke.state="idle"),Ke.load()}):Or().hide()}var f0=a1(Je.getContext()),i2={position:new j,rotation:new eo,projection:new tt,w:0,h:0,remember(){this.position.copy(Oe.position),this.rotation.copy(Oe.quaternion),this.projection.copy(Oe.projectionMatrix),this.w=Je.domElement.width,this.h=Je.domElement.height},unchanged(){return this.w===Je.domElement.width&&this.h===Je.domElement.height&&this.position.distanceToSquared(Oe.position)<1e-8&&1-Math.abs(this.rotation.dot(Oe.quaternion))<1e-10&&this.projection.equals(Oe.projectionMatrix)}};Je.setAnimationLoop(e=>{if(!je.ready)return;let t=f0.ready(),n=performance.now(),o=Ke.pending&&Ke.state==="loading";if(o&&(Or().show(Math.min(99,Math.round(100*Ke.progress))+"%",null),(!t||!Bn.resizePending)&&i2.unchanged()&&(f0.slow||Ke.view?.covered(Oe)))){l0=xs=0,vf=n;return}bn.active()&&(gi=n);let s=!(so&&so.busy)&&n-gi>(ys?2e4:2e3),i=ut.dragFps!==!1&&n-gi<400,l=s&&window.HOUSE_WALK?.cat?.inAction()?ys?1e3/30:1e3/60:ys?1e3/20:1e3/30,h=o?1e3/12:s?l:ys&&!i?1e3/30:0;if(ht&&(window.__rest={idle:s,minInterval:h,sinceInput:Math.round(n-gi),touch:ys}),e>0||(e=n),h||(xs=0),h){if(e<xs-4)return;xs=e-xs>h?e+h:xs+h}let u=performance.now(),A=l0?e-l0:u-vf;l0=e;let f=A/1e3,c=Math.min(f,s?1/15:1/30),m=Math.min(f,.1);En.on&&En.readyAt&&u-En.readyAt>3e3&&!s&&!o&&Bn.tierStep(A,u,ys?40:20),En.readyAt&&L2.frame(A),vf=u,wo.on&&(s2+=c,Is.step(c),wn.step(c),kt.step(c),bt.step(c)),wo.t.value=s2,mr.update(m),ws.update(m),Pf.update(m),g0.update(m),t&&P2(),so&&so.busy?so.tick(m):(In.on?C2(m):S2(m),N2(),Ba.tick(m)),Hf.update(Oe.position,u/1e3),u-gf>=500&&(ey.textContent=`${Math.round(pf*1e3/(u-gf))} fps \xB7 wind ${Is.U.toFixed(1)} m/s`,pf=0,gf=u),!In.on&&!(so&&so.busy)&&(zf.update(),I2(null)),so&&so.near(Oe.position),t&&(pf++,qf(e),Ke.state==="loading"||Ke.state==="idle"&&Ke.byDoor?(i2.remember(),f0.submitted()):f0.clear())});var A0=!0,c2=-1,l2=0,Rf=0;function P2(){Bn.resizeForFrame()&&(Oe.aspect=innerWidth/innerHeight,In.fov0=w2(Oe.aspect),so?.busy||(Oe.fov=In.fov0),E2())}function qf(e=performance.now()){Bn.resizePending&&P2(),window.HOUSE_WALK?.cat?.advance(e),Bs&&ut.treePrune!==Bs.mode&&Bs.apply(ut.treePrune),Rf++;let t=.5*Je.domElement.height*Math.abs(Oe.projectionMatrix.elements[5]),n=vn.update(Math.hypot(Oe.position.x-kt.cx,Oe.position.z-kt.cz),t);if(vn.main(),qe){d0.update(Oe);let l=dr.update(Oe),h=performance.now();(ut.shadowHold&&ut.shadowEveryFrame!==!0?l||Math.abs(n-c2)>.05||h-l2>4e3:ut.shadowEveryFrame!==!1||(Rf&1)===1)&&(A0=!0,c2=n,l2=h),Je.shadowMap.autoUpdate=!1,Je.shadowMap.needsUpdate=A0,A0=!1}pa.update(Oe)&&(A0=!0),ut.eyeLevel!==!1&&(Cf||h0)?.eye(Oe,t,ut.eyePx),If.update(Oe),u0.update(Oe);for(let l of vi)l.update(Oe);yi&&yi.updateCamera(Oe,zr.level,so?.busy,so&&$t.SEAT),$5(),Z5(),gh(wo.t.value),x0.value=ut.lodOff?0:1,ut.mirrorKeep!==void 0&&(Uf.value=ut.mirrorKeep),N0(Oe,1,x0.value>=.5,ut.lodRangeOff),Of.update(Oe);let o=window.HOUSE_WALK,s=(o?o.byClosedWall:Ke.byDoor)&&ut.doorView!==!1&&Ke.view,i=ut.roomView!==!1&&o?.windows,a=so?.seated&&!qe&&Je.shadowMap.autoUpdate&&ut.bankShadows!==!1&&Ep(Oe,Ft.value,kt);try{if(a)for(let h of Qf)h.castShadow&&(mf.push(h),h.castShadow=!1);let l=ut.sightLines===!1?null:bf;s&&s.begin(Oe,Pn,an,vi,l),i&&i.begin(Oe,o.doors,Je.shadowMap,on,Pn,an,vi,ut.roomInMirror?null:gn,ut.roomRanges!==!1,l,Ke.view,ut.storeys!==!1?o.storeys:null),_2?nn.render(Ye,Oe,ut):Je.render(Ye,Oe)}finally{for(;mf.length;)mf.pop().castShadow=!0;k5(),i&&i.end(),s&&s.end()}}window.RENDER_ONCE=qf;ht&&(window.BODIES=ko);window.STEP=e=>{In.on?C2(e):S2(e),N2()};window.HOUSE=Ke;f2();
