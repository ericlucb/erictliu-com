import{A as Fa,B as Ha,C as Vi,D as fn,E as Kl,F as Yl,G as Ki,H as e1,I as t1,J as Yi,K as o1,L as n1,M as r1,N as jl,O as a1,P as s1,Q as ji,T as i1,Y as c1,_ as l1,a as Jn,aa as Jl,b as xt,ba as f1,c as VA,ca as A1,d as Kr,da as u1,ea as d1,fa as h1,g as ve,ga as m1,h as Rt,i as Yr,ia as Na,j as KA,ja as Xl,ka as Ji,l as en,la as $l,ma as p1,n as tn,na as g1,o as ho,oa as Xi,p as Tn,pa as v1,qa as $i,t as Wi,u as Dn,v as YA,w as Ui,x as jA,y as JA,z as Ir}from"./chunk-MAOOKOKJ.js";import{a as qi,b as ql,c as XA,d as Vl,e as $A,f as ZA}from"./chunk-HOPYS33Z.js";import{$ as CA,A as Ho,Ab as Gi,B as Ta,Ba as QA,Bb as jn,C as kn,Ca as Mt,Cb as WA,D as hA,Da as Li,E as mA,Ea as Fi,F as pA,Fa as uo,Fb as UA,G as gA,Ga as No,H as vA,Hb as Oi,I as xA,Ia as kA,J as yA,Ja as Hi,K as wA,Ka as Vr,Kb as Wl,L as Nl,La as Ut,Lb as qA,M as EA,Ma as TA,Mb as Ul,Na as DA,Nb as Ve,Oa as za,Pa as _A,Qa as Yn,S as qr,T as Er,U as bo,Ua as Qo,V as bA,W as BA,Wa as zA,X as IA,Ya as LA,Z as Da,Za as FA,_ as Pl,a as Or,aa as Dt,b as Wr,ba as ze,bb as HA,c as rA,ca as br,cb as Gl,d as aA,db as NA,e as sA,eb as PA,f as Hl,fa as vt,fb as Ni,g as at,ga as Br,gb as GA,h as iA,ha as SA,i as cA,ia as oo,ib as Pi,j as lA,ja as J,jb as Xt,k as fA,ka as mt,kb as Ol,l as AA,la as Vt,m as uA,ma as zi,n as Ds,na as Ze,o as Vn,ob as La,pa as _a,q as Kn,qa as it,sa as ct,t as Gt,ta as _s,ua as Fe,v as _i,va as MA,w as vo,wa as RA,x as dA,xa as De,y as Ur,ya as ot,z as Fo,za as Ie,zb as OA}from"./chunk-URGGDP5H.js";import"./chunk-WOT6VMZA.js";function x1(e,t,n=!0){let o=e.geometry,r=o.attributes._flower_root,a=o.index;if(!r||!a)return null;let s=[],i=[],h=new Map,u=o.attributes.position,A=new J;for(let w=0;w<a.count;w+=3){let b=a.getX(w),g=Math.floor(r.getX(b)/12)*128+Math.floor(r.getZ(b)/12),E=h.get(g);E||(E={box:new mt,indices:[],ordinal:[],far:[],starts:[]},h.set(g,E));let I=t?.get(b);if(I){for(let x=0;x<I.length;x+=3)i.push(w),E.starts.push(w);E.far.push(...I),s.push(...I)}E.ordinal.push(w);for(let x=w;x<w+3;x++){let l=a.getX(x);E.box.expandByPoint(A.fromBufferAttribute(u,l)),E.indices.push(l)}}if(h.size<2)return null;let f=s.length?Uint32Array.from(i):null;f&&o.setIndex(new Fe(new a.array.constructor(s),1));let c=e.matrixWorld.getMaxScaleOnAxis(),m=[];for(let[w,b]of h){let g=new ot;for(let[B,C]of Object.entries(o.attributes))g.setAttribute(B,C);let E=b.indices.length,I=new a.array.constructor(E+b.far.length);I.set(b.indices),I.set(b.far,E),g.setIndex(new Fe(I,1)),g.setDrawRange(0,E),g.boundingBox=b.box,g.boundingSphere=b.box.getBoundingSphere(new Vt);let x=b.box.clone().applyMatrix4(e.matrixWorld).getSize(A);g.boundingSphere.radius=(x.length()*.5+.52)/c;let l=new Ie(g,e.material);l.name=e.name+"_field_"+w,l.position.copy(e.position),l.quaternion.copy(e.quaternion),l.scale.copy(e.scale),l.updateMatrix(),l.matrixAutoUpdate=!1,l.customDepthMaterial=e.customDepthMaterial,l.castShadow=e.castShadow,l.receiveShadow=e.receiveShadow,l.renderOrder=e.renderOrder,l.userData=e.userData,e.parent.add(l);let y=b.box.clone().applyMatrix4(e.matrixWorld);m.push({mesh:l,ordinal:Uint32Array.from(b.ordinal),offset:E,region:y,far:b.starts.length?Uint32Array.from(b.starts):null,small:!1})}o.boundingSphere||o.computeBoundingSphere();let d=o.boundingSphere.clone().applyMatrix4(e.matrixWorld);function v(w,b){let g=0,E=w.length;for(;g<E;){let I=g+E>>>1;w[I]<b?g=I+1:E=I}return g*3}function p(w){let b=n?o.drawRange.count:1/0,g=w.position.distanceTo(d.center)>d.radius+21;e.visible=g,g&&f&&o.setDrawRange(0,v(f,b));for(let E of m){let{mesh:I,ordinal:x,offset:l,region:y,far:B}=E;if(g){E.small=!!B,I.visible=!1;continue}E.small=B&&y.distanceToPoint(w.position)>(n?E.small?10:13:E.small?15:19);let C=v(E.small?B:x,b);I.geometry.setDrawRange(E.small?l:0,C),I.visible=C!==0}}return{meshes:m.map(w=>w.mesh),update:p}}var zs=2*Math.PI,{sin:An,cos:Pa}=Math,jr=e=>e-Math.floor(e),Ga=e=>Math.min(1,Math.max(0,e));function dg(e){let t=atob(e),n=new Uint8Array(t.length);for(let a=0;a<t.length;a++)n[a]=t.charCodeAt(a);let o=new Float32Array(n.buffer),r=[];for(let a=0;a<o.length;a+=8)r.push({x:o[a],y:o[a+1],z:o[a+2],n:o[a+3],dx:o[a+4],h:o[a+5],dz:o[a+6],yellow:o[a+7]<0?void 0:o[a+7]>0});return r}async function y1(e,t){let n=e.geometry;if(!n.userData.plants)return!1;let o=new Map,r=dg(n.userData.plants),a=new J,s=e.matrixWorld.clone().invert(),i=r.length*86,h=new Float32Array(i*3),u=new Float32Array(i*3),A=new Uint16Array(i*2),f=new Uint16Array(i),c=new Uint8Array(i),m=new Uint8Array(i),d=new Uint8Array(i),v=new Uint32Array(r.length*3*80),p=0,w=0,b=0;function g(I,x,l){v[w++]=I,v[w++]=x,v[w++]=l}for(let I of r){let oe=function(ne,ye,Ae,Me,Y,le,Be,_e){let Qe=p++;return a.set(ne,ye,Ae).applyMatrix4(s),h[Qe*3]=a.x,h[Qe*3+1]=a.y,h[Qe*3+2]=a.z,u[Qe*3]=x,u[Qe*3+1]=l,u[Qe*3+2]=y,A[2*Qe]=Math.round(65535*Ga(le)),A[2*Qe+1]=Math.round(65535*Ga(Be)),f[Qe]=Math.round(65535*Ga(Me)),c[Qe]=Y,d[Qe]=N,m[Qe]=Math.round(255*Ga(_e/1.5)),Qe},Z=function(ne,ye,Ae,Me,Y){let le=oe(ne,ye,Ae,Me,0,0,Y,.74);oe(ne,ye,Ae,Me,0,1,Y,1.08),ee>=0&&(g(ee,ee+1,le),g(le,ee+1,le+1)),(Y===0||Y===.61||Y===.95||Y===1)&&$.push(le),ee=le},ge=function(ne,ye,Ae,Me,Y,le,Be,_e){let Qe=Pa(ne),nt=An(ne),Ne=ye*Qe-Ae*nt,et=ye*nt+Ae*Qe,dt=Ne*fe+Me*ue;return oe(q+G*(R*dt-_*et),W+G*(Me*fe-Ne*ue),V+G*(_*dt+R*et),1,Y,le,Be,_e)};b&&!(b%32)&&await t(),b++;let{x,y:l,z:y}=I,B=jr(An(21.92*x+43.17*y)*31415.926),C=jr(B*23.47),M=jr(B*137.16),T=jr(B*317.13)*zs,R=Pa(T),_=An(T),S=An(1.13*x+.62*y)*An(.84*y-.45*x),Q=B<.1+.15*Math.max(0,S)?3:B>.96+.1*Math.min(0,S)?4:I.yellow??C>.5?2:1,k=Q===4,D=Q===2,F=Q===3,z=I.n&&I.h/I.n>.13&&I.h/I.n<.65,H=(z?I.h/I.n:.32+.1*C)*(.96+.28*(M-.42)+.068*S+(k?.19:D?-.04:F?-.08:0)),G=(.046+.018*C)*Ga(H*3.8+.14)*(k?.66:F?.77:D?.87:1),N=Math.round(255*Ga(H*2.45)),P=z?Math.min(.76,.57*H/Math.max(.001,Math.hypot(I.dx,I.dz)/I.n)):0,O=z?I.dx*P/I.n:.07*R,K=z?I.dz*P/I.n:.07*_,U=(k?.07:.022)+.012*C,q=x+O+R*U,W=l+H,V=y+K+_*U,te=p,se=[],$=[];o.set(te,se);let ee=-1;for(let ne of[0,.32,.61,.82]){let ye=ne*ne,Ae=ne*(1.16-.16*ne),Me=k?.028*ye:U*ye,Y=x+O*Ae+R*Me,le=l+ne*H,Be=y+K*Ae+_*Me;if(Z(Y,le,Be,ye,ne),ne===0||ne>.7)continue;let _e=T+(ne<.5?2.56:-.42)+M*.8,Qe=Pa(_e),nt=An(_e),Ne=(ne<.5?.096:.072)*(.71+.49*C),et=(ht,tt,Nt,St)=>oe(Y+(Qe*ht-nt*tt)*Ne,le+Nt*Ne,Be+(nt*ht+Qe*tt)*Ne,ye,6,.5+tt*1.98,ht,St),dt=et(0,0,0,.67),ft=et(.51,-.24,.37,.87),de=et(.52,0,.31,1.18),qe=et(.55,.22,.4,.74),We=et(1,0,.73+M*.19,1.21);se.push(dt,ft,We,dt,We,qe),g(dt,ft,de),g(dt,de,qe),g(ft,We,de),g(de,We,qe)}k&&(Z(q-.073*R,W+.002,V-.073*_,.86,.91),Z(q-.046*R,W+.026,V-.046*_,.96,.95),Z(q-.022*R,W+.014,V-.022*_,.995,.98)),Z(q,W,V,1,1);for(let ne=1;ne<$.length;ne++){let ye=$[ne-1],Ae=$[ne];se.push(ye,ye+1,Ae,Ae,ye+1,Ae+1)}let he=k?1.85+.28*C:.108+.5*jr(B*52.1),fe=Pa(he),ue=An(he),me=ge(0,0,0,-.145,7,.5,0,.68),Ce=p;for(let ne=0;ne<5;ne++)ge(ne*zs/5,.306,0,.066,7,ne/4,1,.89+.19*An(ne*3+T));for(let ne=0;ne<5;ne++)g(me,Ce+ne,Ce+(ne+1)%5);let ke=k||D||F?5:8,Se=k?1.25:D?.71:F?.28:.31+.12*M,ce=ge(0,0,0,0,Q,.5,0,.73),pe=[];for(let ne=0;ne<ke;ne++){let ye=B*zs+zs*ne/ke,Ae=.91+.167*jr(B*27+9.13*ne),Me=(F?.335:k?.548:D?.5:.271)*Ae,Y=Se*(.77+.47*jr(ne*4.31+17*B)),le=.99+.161*Pa(ye+T-.45)+.103*An(ne*71.3+B),Be=(ft,de,qe,We)=>ge(ye,ft*Ae,de*Me,qe,Q,.5+.5*de,ft,We*le),_e=Be(.43,-.89,.39*Y,.85),Qe=Be(.45,.91,.42*Y,.98),nt=Be(.748,-1,.8*Y+.09,1.12),Ne=Be(.787,.98,.82*Y+.073,.96),et=Be(.96,-.491,Y+.032,1.18),dt=Be(1,.4,.906*Y,1.02);if(pe.push(nt,dt),D||k){let ft=Be(.591,0,.34*Y,.81);g(ce,_e,ft),g(ce,ft,Qe),g(_e,nt,ft),g(nt,et,ft),g(ft,et,dt),g(ft,dt,Ne),g(ft,Ne,Qe)}else g(ce,_e,Qe),g(_e,nt,et),g(_e,et,Qe),g(Qe,et,dt),g(Qe,dt,Ne)}for(let ne=0;ne<pe.length;ne++)se.push(ce,pe[ne],pe[(ne+1)%pe.length]);let re=ge(0,0,0,0,5,.5,.5,.48),ae=ge(0,0,0,k?.53:D?.302:.244,5,.5,.5,1.19),be=p,Re=k?5:D?6:8,Te=k?.107:D?.163:.193+.022*C,He=k?.344:D?.192:.122;for(let ne=0;ne<Re;ne++){let ye=zs*ne/Re;ge(ye,Te,0,He+.025*(ne%2),5,.5+.5*Pa(ye),.5+.5*An(ye),.89+.137*An(ye))}for(let ne=0;ne<Re;ne++){let ye=be+ne,Ae=be+(ne+1)%Re;g(ae,ye,Ae),g(re,Ae,ye)}}if(p>i||w>v.length)throw Error("Flower field exceeded its bounds");let E=(I,x,l,y=!1)=>n.setAttribute(I,new Fe(x.subarray(0,p*l),l,y));return E("position",h,3),E("_flower_root",u,3),E("uv",A,2,!0),E("_flower_flex",f,1,!0),E("flowerForm",c,1),E("flowerWind",d,1,!0),E("flowerTone",m,1,!0),n.deleteAttribute("normal"),n.setIndex(new Fe(p<=65535?Uint16Array.from(v.subarray(0,w)):v.subarray(0,w),1)),n.computeBoundingBox(),n.computeBoundingSphere(),o}var w1=`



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
`;var hg=.35,mg=.7,Ls={top:7.75,fall:.812,ridge:-3.52};function pg(e=0){let t=hg+e,[n,o]=xt.x,[r,a]=xt.z,s=Math.SQRT1_2,i=Math.hypot(1,Ls.fall),h=[[1,0,0,o-t],[-1,0,0,-n-t],[0,0,1,a-t],[0,0,-1,-r-t],[0,-1,0,-.05]];for(let u of[1,-1])for(let A of[1,-1]){let f=u>0?o-t:n+t,c=A>0?a-t:r+t;h.push([u*s,0,A*s,s*(u*f+A*c-mg)])}for(let u of[1,-1])h.push([0,1/i,u*Ls.fall/i,(Ls.top-1.3*e+u*Ls.fall*Ls.ridge)/i]);return h}var gg=.55;function Fs(e,t=0){let n=t?null:Fs(e,gg),o=new br().setFromMatrix4(e),r=new J().setFromMatrixPosition(e),a=new J,s=pg(t).map(([w,b,g,E])=>(a.set(w,b,g).applyMatrix3(o),[a.x,a.y,a.z,E+a.dot(r)])),i=s.length,h=new Float64Array(i),u=Float64Array.from(s.flat()),A=e.clone().invert(),f=0,c=0,m=0;function d(w){if(a.copy(w).applyMatrix4(A),a.x>xt.x[0]-.1&&a.x<xt.x[1]+.1&&a.z>xt.z[0]-.1&&a.z<xt.z[1]+.1)return!1;n?.from(w),f=w.x,c=w.y,m=w.z;for(let b=0;b<i;b++)h[b]=s[b][0]*f+s[b][1]*c+s[b][2]*m-s[b][3];return!0}function v(w,b,g){let E=0,I=1;for(let x=0,l=0;x<i;x++,l+=4){let y=h[x],B=u[l]*w+u[l+1]*b+u[l+2]*g-u[l+3];if(y>0){if(B>=0)return!1;let C=y/(y-B);C>E&&(E=C)}else if(B>0){let C=y/(y-B);C<I&&(I=C)}if(E>=I)return!1}return!0}function p({min:w,max:b}){if(!v((w.x+b.x)/2,(w.y+b.y)/2,(w.z+b.z)/2))return!1;for(let g=0;g<8;g++)if(!v(g&1?b.x:w.x,g&2?b.y:w.y,g&4?b.z:w.z))return!1;return!0}return{from:d,hides:p,through:v,solid:!0,self:n}}var{cos:Zi,sin:Oa,abs:E1,PI:vg}=Math,Xn=-1.921;function b1(e,t,n){function i(A,f,c,m,d,v,p=.004){let w=ve(...A),b=ve(...f).sub(w),g=b.length();b.normalize();let E=(E1(b.y)>.92?ve(0,0,1):ve(0,1,0)).cross(b).normalize(),I=b.clone().cross(E),x=c/2,l=m/2,y=p,B=[[-x,-l+y],[-x+y,-l],[x-y,-l],[x,-l+y],[x,l-y],[x-y,l],[-x+y,l],[-x,l-y]],C=Oa(8*v)*.246,M=Zi(7*v)*.726,T=(_,S)=>{let[Q,k]=B[S%8],D=w.clone().addScaledVector(b,g*_).addScaledVector(E,Q).addScaledVector(I,k),F=D.z<.798?.63:1,z=.53+.29*(1+k/l)+.18*E1(Q)/x+.06*Zi(v);return t(D,d,F*z,g*(_-.5)+C,M+.73*k+.64*Q,-42,v)},R=e.mark().vertex;for(let _=0;_<8;_++)T(0,_),T(1,_);for(let _=0;_<8;_++){let S=R+_*2,Q=R+(_+1)%8*2;e.face(S,Q,S+1,Q+1,!1),_>0&&_<7&&(e.face(R,Q,S,void 0,!1),e.face(R+1,S+1,Q+1,void 0,!1))}for(let _=0;_<16;_+=4){let S=R+_,Q=R+(_+4)%16;e.farFace(S,Q,S+1,Q+1)}e.farFace(R,R+12,R+4,R+8),e.farFace(R+1,R+5,R+13,R+9)}function h(A,f,c,m){e.grid(3,8,(d,v)=>{let p=Rt*d,w=m*(1-.93*v*v*v),b=ve(A+w*Zi(p),f+w*Oa(p),c+m*(1.71*v-1.56*v*v)-.001);t(b,v===1?5650464:v>0?13215074:5390387,.95+.31*Oa(p))},!1)}let u=Xn;for(let A of[-1,1]){let f=u+A*.322;i([f,.239,.746],[f,.436,.746],.049,.093,6571570,2),i([f,.386,.738],[f,.386,1.062],.062,.034,7557691,5),i([f,.267,.77],[f,.379,.997],.041,.036,7557691,6),h(f,.252,.793,.007)}i([u-.482,.413,.888],[u+.482,.413,.888],.328,.028,7557691,4),i([u-.478,.504,.769],[u+.478,.504,.769],.031,.153,6571570,1);for(let A of[-1,1]){let f=u+A*.474;i([f,.497,.747],[f,.497,1.023],.036,.177,8476727,A+4),i([f,.59,.74],[f,.59,1.028],.058,.03,9727815,A+7)}i([u-.492,.459,1.038],[u+.492,.459,1.038],.038,.084,8476727,3),i([u-.492,.544,1.038],[u+.492,.544,1.038],.038,.084,8476727,6),i([u-.5,.421,1.042],[u+.5,.421,1.042],.049,.021,6767919,8),i([u-.512,.59,1.043],[u+.512,.59,1.043],.058,.03,9727815,7);for(let A of[-1,1])for(let f of[.461,.536])h(u+A*.466,f,1.057,.006);e.grid(5,21,(A,f)=>{let c=.562+.008*Oa(vg*f)+.004*Oa(27*A+4*f)+.003*Zi(28*f+A),m=ve(u+(A-.5)*.932,c,1.026-.247*f);t(m,n(4732704,6309936,f),.64+.18*Oa(13*A+6*f),2*A-1,f,-85,0)},[3,2])}var{cos:st,sin:Oe,abs:ec,PI:Bo}=Math,xg=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],Zl=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],yg=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function Wa(e,t,n,o){return r=>{let a=1-r;return e.clone().multiplyScalar(a*a*a).addScaledVector(t,3*a*a*r).addScaledVector(n,3*a*r*r).addScaledVector(o,r*r*r)}}function B1(e,t=[]){let n=[],o=new it,r=new it,a=[{vertex:0,near:0,far:0}],s=(g,E,I)=>o.set(g).lerp(r.set(E),I),i=ve(0,0,0),h=0,u=0;function A(g,E,I=1,x=0,l=0,y=0,B=0){let C=e.point(i.set(g.x+h,g.y-u,g.z),E,I);return n.push(Math.round(127*x),Math.round(127*l),y,Math.round(125*Oe(B*19.3))),C}function f(g,E,I,x,l){let y,B,C;e.grid(x,4,(M,T,R)=>{if(!R){y=g(T);let k=g(T+.001).sub(g(T-.001)).normalize();B=k.clone().cross(ve(1,0,.47)).normalize(),C=k.cross(B)}let _=Rt*M,S=E+(I-E)*T,Q=y.clone().addScaledVector(B,S*st(_)).addScaledVector(C,S*Oe(_));A(Q,s(4608817,9349972,T),.86+.26*st(_+.5),2*M-1,T,0,l)},[1,x>7?4:3])}function c(g,E,I,x,l,y,B=!1){let C=st(E),M=Oe(E),T=.59*Oe(y*7),R=Oe(y*3.4)>.26,_=B?R?5276754:9675598:R?7379288:10990417,S=B?4:I>.105?7:5,Q=B?2:4;e.grid(S,Q,(k,D)=>{let F=2*k-1,z=ec(F),L=Oe(Bo*(.005+.99*D)),H=.96+.046*Oe(D*27+y)+.043*Oe(D*35+F),G=B?1+.13*Oe(11*D+y)+.086*st(7*D):1,N=x*G*L**(B?.62:.86)*(.54+.97*D)*F*H,P=D*I,O=.218*I*Oe(y*4)*D*D,K=T+.53*Oe(y*6+.7)*D+.128*Oe(7*D+y),U=N*st(K)+O,q=l*D+I*(.26*Oe(D*Bo*.97)-.095*D*D)+N*Oe(K)+x*L*(.163*z+.132*Oe(D*8+y)*F),W=g.clone().add(ve(C*P-M*U,q,M*P+C*U));W.z=Math.max(.818,W.z);let V=R?1129520:1327920,oe=(.192+.73*D)*(.93+.15*Oe(y)),te=.61+.28*D+.23*st(E),se=(B?.98:1.06)*te*(1-.22*F+.14*z+.09*Oe(D*7+y))*(.58+.51*Math.min(1,Math.max(0,(W.y-.54)*6.9)));A(W,s(V,_,oe),se,F,D,42,y)},[Q,Math.ceil(S/2)])}function m(g,E,I){let[x,l,y,B,C,M,T,R,_,S]=g,Q=S>1,k=ve(Xn+x,l,y),D=ve(B,C,M).normalize(),F=ve(0,1,0).cross(D).normalize(),z=D.clone().cross(F),L=W=>F.clone().multiplyScalar(st(W)).addScaledVector(z,Oe(W)),H=(W,V,oe)=>k.clone().addScaledVector(D,T*V).addScaledVector(L(W),T*oe),G=I*3.81,N=E.clone().lerp(k,.43).add(ve(.03*Oe(I),.024,-.019*st(I*4))),P=Wa(E,N,H(0,-1.06,0),k);f(P,.0039,.0027,8,I);let O=Math.atan2(y-E.z,Xn+x-E.x);for(let W=0;W<(Q?1:3);W++){let V=.229+W*.176+.026*Oe(I),oe=.096+.021*st(I*7+W)-.017*W,te=O+(W%2?1:-1)*(1.14+.45*st(I+W));c(P(V),te,oe,oe*(.298-.022*W),.034-.005*W+.022*st(I*6+W),I+2.16*W)}for(let W=0;W<5;W++){let V=G+W*Rt/5,oe=L(V-Bo/2);e.grid(4,2,(te,se)=>{let $=2*te-1,ee=-.195+.255*se+(Q?.56*se*se:-.082*se*se),Z=.036+(Q?.388:.516)*Oe(se*1.78),he=H(V,ee,Z).addScaledVector(oe,T*.15*$*(.04+Oe(se*Bo)));A(he,s(3167288,9083457,se),te===.5?1.14:.81,$,se,0,V)},!1)}let[K,U,q]=xg[R];for(let W=0;W<_;W++){let V=G+2.49*W,oe=G+W*Rt/_+.078*st(V*6),te=L(oe-Bo/2),se=L(oe),$=.973+.064*st(V*3),ee=(Q?.317:Oe(Bo/_)*.99)*(.94+.14*Oe(V*7)),Z=S+.11*Oe(V*4)+.103*(W%2),he=.129*st(V*5);e.grid(Q?4:8,Q?4:8,(fe,ue)=>{let ge=2*fe-1,me=ec(ge),Ce=ge*ge,ke=ee*(.049+Oe(Bo*(.009+.958*ue))**.59)*(.61+.798*ue),Se=ue*ue*ue,ce=.045*(1-me)**3,pe=.021*st(ge*6+V)+.011*Oe(ge*14+V*4)-ce,re=.038+$*ue+Se*(pe-.044*Ce),ae=.012+ue*(.14+Z*ue)+Se*(he+.063*Oe(ge*6+V)-.19)+Ce*ke*(.33+.14*st(V))+.119*ke*ge*(Oe(V*8)+.61)+.011*ue*Oe(9*ge+V*3);Q&&(re=.032+.38*Oe(2.55*ue),ae=.012+ue*1.04-.079*Se*Ce);let be=k.clone().addScaledVector(se,T*re).addScaledVector(te,T*ke*ge).addScaledVector(D,T*ae),Re=ue<.5?s(K,U,Math.min(1,2.3*ue)):s(U,q,2*ue-1),Te=(.86+.052*ue+.081*st(oe))*(.96+.129*ge+.087*st(2*Bo*ge+V)*ue-.172*me**4);A(be,Re,Te,ge,ue,85,V)},Q?[2,2]:[4,3])}if(Q){e.grid(3,8,(W,V)=>{let oe=H(W*Rt,.788+.279*V,.245*st(Bo*.5*V));A(oe,s(K,U,V),.69+.26*V)},[2,3]);return}e.grid(4,12,(W,V)=>{let oe=W*Rt,te=H(oe,.026+.172*Oe(Bo*.5*V),.186*st(Bo*.5*V));A(te,s(9782044,R===0?16761134:16230950,V),.76+.42*V+.12*Oe(oe),2*W-1,V,127,G)},[3,2]);for(let W=0;W<15;W++){let V=G+W*Rt/15+.066*Oe(W*7),oe=.029+.008*st(V*8),te=H(V,.145+.044*Oe(V*7),.234+.035*st(V*7+G)),se=H(V,.032,.14),$=L(V-Bo/2),ee=te.clone().addScaledVector(D,T*.034),Z=te.clone().addScaledVector(D,-T*.034),he=A(se.clone().addScaledVector($,-T*.013),11883814),fe=A(se.clone().addScaledVector($,T*.013),11883814),ue=A(te.clone().addScaledVector($,-T*.013),16766055),ge=A(te.clone().addScaledVector($,T*.013),16766055);e.face(he,fe,ue,ge,!1);let me=A(ee,16772225,1.34),Ce=A(Z,12938258),ke=W%3===1?16759848:16765510;for(let Se=0;Se<4;Se++)A(te.clone().addScaledVector(L(V+Se*Bo/2),oe*T),ke,.98+.14*Oe(V+Se));for(let Se=0;Se<4;Se++){let ce=Ce+1+Se,pe=Ce+1+(Se+1)%4;e.face(ce,pe,me,void 0,!1),e.face(pe,ce,Ce,void 0,!1)}}}function d(g,E,I){let[x,l,y]=E,B=Math.atan2(y,x),C=ve(g.x+x,l,g.z+y),M=Wa(g,g.clone().add(ve(.065*x,.104,.017)),C.clone().add(ve(-.36*x,.027,-.26*y)),C);f(M,.004,.0021,5,I);for(let T=0;T<6;T++){let R=T*2.4+I,_=T>>1,S=.387+.227*_+.037*(T%2),Q=.113+.023*st(R)-.009*_,k=.052-.011*_+.038*Oe(4*R),D=B+(T%2?1:-1)*(.765+.481*st(R)+.26*_)+.298*Oe(I);c(M(S),D,Q,Q*(.287+.059*st(3*R)),k,R)}c(C,B+.132*Oe(I),.097+.028*Oe(I*8),.03,.016+.027*st(I),I)}function v(g){for(let{x:I,z:x,seed:l,shoots:y,heads:B,buds:C}of g){a.push(e.mark());let M=ve(Xn+I,.541,x),T=Wa(M,ve(M.x,.584,x+.011),ve(M.x-.025*Oe(l),.617,x),ve(M.x+.025*st(l),.655,x+.026));f(T,.0061,.0042,5,l);for(let R=0;R<y.length;R++){let _=l+R*.896,S=M.clone().add(ve(.043*st(_*3),0,.048*Oe(_)));d(S,y[R],_)}for(let R=0;R<C.length;R++)m([...C[R],5,1.18],T(.46+R*.16),l+2.35+R);for(let R=0;R<B.length;R++)m(B[R],T(.52+.148*R),l+.91*R)}for(let I=0;I<8;I++){let x=I*2.48+(g===Zl?.9:1.8),l=ve(Xn-.397+.112*I,.548,.969+.019*Oe(x)),y=l.clone().add(ve(.026*st(x),.097+.025*Oe(x*23),.051)),B=Wa(l,l.clone().add(ve(0,.059,.01)),y.clone().add(ve(.021,0,-.03)),y);f(B,.0029,.0023,4,x);for(let C=0;C<5;C++){let M=x+C*2.379;c(B(.641+.089*C),1.57+2.49*st(M),.096+.022*Oe(M),.032,.017+.013*st(M*3),M,!0)}}a.push(e.mark());let E=g===Zl?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[I,x,l,y]of E){let B=ve(Xn+I,.548,.951),C=ve(B.x+.332*l,.623,1.094),M=Wa(B,B.clone().add(ve(.014,.151,.061)),C.clone().add(ve(-.005,.046,0)),C),T=ve(B.x+l,x,1.104+.021*st(y)),R=Wa(C,C.clone().add(ve(.017,.48*(x-.623),.021)),T.clone().add(ve(.035*Oe(y),.031,.013)),T);f(M,.003,.0026,6,y),f(R,.0026,.0013,6,y);for(let S=0;S<3;S++){let Q=y+2.4*S;c(M(.31+.189*S),1.57+Oe(Q),.094+.019*Oe(Q),.033,.006+.026*st(Q),Q)}let _=Math.ceil((.66-x)*29);for(let S=0;S<=_;S++){let Q=S/_,k=R(Q),D=y+3.71*S,F=(.054+.014*st(D))*(1-.32*Q),z=S===_?.21*Oe(D):(S%2?1:-1)*(.794+.35*Oe(D)),L=-.143+.63*st(D*3);e.grid(5,4,(H,G)=>{let N=2*H-1,P=N*.413*F*Oe(Bo*(.005+.99*G))**.66*(1.36-.767*G),O=F*G-.29*ec(P),K=ve(k.x+Oe(z)*O+st(z)*P,k.y-st(z)*O+Oe(z)*P,k.z+.28*F*Oe(Bo*G)+.24*ec(P)+L*P+.25*O),q=S>=_-2?10795347:st(D)>.49?7442767:6133577;A(K,s(1654311,q,.36+.63*G),.834-.197*N+.127*Oe(D*7),N,G,42,D)},[4,3])}}b1(e,A,s)}v(Zl),h=5.838-Xn,u=.043,v(yg);let p=e.finish("Kitchen wildflowers"),w=p.geometry,b=new Int8Array(4*w.attributes.position.count);b.set(n,a[1].vertex*4);for(let g=0;g<t.length;g+=5)b.set([Math.round(127*t[g+1]),Math.round(127*Math.min(1,t[g+2])),t[g+3],Math.round(125*Oe(t[g+4]*19.3))],t[g]*4);return w.setAttribute("floret",new MA(b,4,!0)),wg(p,a,e.mark()),p}function wg(e,t,n){let o=e.geometry,r=o.attributes.position,a=ve(0,0,0),s=new Ze,i=new uo;for(let I=0;I<t.length;I++){let x=t[I],l=(t[I+1]??n).vertex;x.box=new mt;for(let y=x.vertex;y<l;y++)x.box.expandByPoint(a.fromBufferAttribute(r,y));x.box.expandByScalar(.195),x.wide=x.box.clone().expandByScalar(.15)}let h=null;e.onBeforeShadow=()=>{let I=e.userData.lod;I.near===o.index&&!o.drawRange.start&&o.drawRange.count===1/0&&(h=o.index,o.setIndex(I.far))},e.onAfterShadow=()=>{h&&o.setIndex(h),h=null};let{near:u,far:A}=e.userData.lod,f=t[1].near-t[1].far,c=new Fe(new u.array.constructor(A.count+f),1);c.array.set(u.array.subarray(0,t[1].near)),c.array.set(A.array.subarray(t[1].far),t[1].near);for(let I of[...t,n])I.mixed=I.far?I.far+f:0;let m=ve(Xn,.705,.924),d=ve(5.838,.662,.924),v=ve(0,0,0),p=!1,w=!1,b=null,g=ve(4.666,1.216,-8.097),E=(I,x)=>a.copy(I).applyMatrix4(e.matrixWorld).distanceToSquared(v)>x*x;e.onBeforeRender=(I,x,l)=>{if(o.drawRange.start||o.drawRange.count!==1/0||l.isArrayCamera||o.index!==u&&o.index!==A)return;let y=o.index===u?"near":"far";v.setFromMatrixPosition(l.matrixWorld),y==="near"&&E(m,6)&&E(d,6)&&(y=E(g,6)?"far":"mixed",o.setIndex(y==="far"?A:c),w=!0),s.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse).multiply(e.matrixWorld),i.setFromProjectionMatrix(s);let B=0,C=t.length;b||=Fs(new Ze);let M=b.from(a.copy(v).applyMatrix4(s.copy(e.matrixWorld).invert())),T=_=>!i.intersectsBox(_.box)||M&&b.self.hides(_.wide);for(;B<C&&T(t[B]);)B++;for(;C>B+1&&T(t[C-1]);)C--;if(!B&&C===t.length)return;let R=(t[B]??n)[y];o.setDrawRange(R,(t[C]??n)[y]-R),p=!0},e.onAfterRender=()=>{w&&o.setIndex(u),w=!1,p&&o.setDrawRange(0,1/0),p=!1}}function I1(e){e.uniforms.uGardenBrush=ho(),e.uniforms.uTimber=en(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=Tn+tn+`varying vec4 vFloret;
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
    }`)}var{sin:Le,cos:yt,pow:C1,abs:Eg,PI:$n}=Math,Hs={x:1.466,y:2.511,z:-8.026,pitch:.36};function M1([e,,t],n,o=null){let r=Yr({lod:!0}),a=[];[[-.19,2.44,1.52,.41,.23,-.56],[.78,2.17,1.22,.34,-.12,.44],[1.53,2.66,1.66,.43,.24,-.56],[2.44,2.04,1.27,.4,-.14,.55],[3.26,1.94,1.49,.34,.19,-.61],[4.13,2.55,1.63,.44,-.22,.48],[4.84,1.85,1.12,.29,.11,-.68],[5.43,2.21,1.3,.37,-.15,.5]].forEach(([h,u,A,f,c,m],d)=>{function v(g){let E=.135+u*g,I=c*(Le(5*g)*g+.24*Le(10*g));return ve(e+.156*(1-g)**5+E*yt(h)-I*Le(h),0,t+E*Le(h)+I*yt(h))}function p(g,E,I,x,l){r.grid(l?12:25,l?10:22,(y,B)=>{let C=2*y-1,M=g(B),T=Le(15*B+d*13)*Le($n*B),R=Le(12*y+.6*Le(5*B+d)+d)*(1-C*C),_=C*I*(1.12-B*.8)*(1+.07*T);M.x-=_*Le(E),M.z+=_*yt(E);let S=C1(1-B,l?1.7:5.2),Q=C1(Math.max(0,1-C*C),.92),k=x*(.8*S+.17*(1-B))+.04*T,D=Q*(k+.098)*(1+.055*R)-.086-.19*B**3;M.y=n(M.x,M.z)+D;let F=D<.084+.035*R+.041*T&&B>.29,z=.94+.084*R+.055*Le(49*y+d+3*B)+.083*T,L=o?F?14014367:16775662:F?9602121:8807239;r.point(M,L,z*(.72+.32*Q+.043*C)),a.push(.02+.067*d+y*I*.59+.009*Le(7*B+d),.05+.89*B-.017*R)})}p(v,h,f,A,!1);let w=v(.3+.047*Le(17*d)),b=h+m;d%2===0&&p(g=>w.clone().add(ve(yt(b)*1.29*g+c*Le(7*g)*g,0,Le(b)*1.29*g+.08*Le(5*g))),b,.178,.287,!0)});let i=r.finish("Exposed tree roots");return o&&(i.geometry.setAttribute("uv",new De(a,2)),i.material.map=o),i}var bg=[.12,.42,.68,.88,.99,1,.86,.4],Bg=[.1,.42,.74,.93,.97,.78,.46,.02];function R1(e,t,n,o,r,a,s,i,h,u=!1){let A=u?bg:Bg,f=A.length-1;e.grid(f,4,(c,m,d,v)=>{let p=2*c-1,w=Math.abs(p),b=u?0:.05*Le(m*23+h)+.04*Le(m*37+p*2),g=A[v]*(1+b*w),E=m*m*m,I=u?m+E*(.05*w-.075*(1-w)**2+.02*Le(p*7+h)):m-.03*w*m,x=u?(.52*p*p*g+m*m)*.64+E*(.1*Le(p*4+h)-.16*w*w)+.06*Le(h*3)*p:(.3*w*g+m*m)*.64+.1*w*Le(m*15+h+p*2)*g,l=n.clone().addScaledVector(o,I).addScaledVector(r,p*g).addScaledVector(a,x);t(e.point(l,tc(s,i,m),(u?.98+.05*p:1.04-.09*p-.05*w)*(.78+.3*m)),p,m,u?85:42,h)},[4,u?5:4])}var Ig=new it,Cg=new it,tc=(e,t,n)=>Ig.set(e).lerp(Cg.set(t),Math.min(1,n*1.55)),S1=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function Sg(e,t,n,o,r,a,s,i,h,u){e.grid(S1.length-1,2,(A,f,c,m)=>{let[d,v]=S1[m],p=2*A-1,w=c===1?Math.max(0,d):d,b=.2*Le($n*Math.max(0,d))-.17*d*d,g=n.clone().addScaledVector(r,s*w).addScaledVector(o,s*v*p).addScaledVector(a,s*(b-.24*v*Math.abs(p)));t(e.point(g,tc(i,h,.18+.62*v*Math.abs(p)+.3*Math.max(0,d)),(c===1?1.26:.88+.14*p)*(.86+.12*yt(u*5))),p,Math.max(0,d),42,u)},[2,3])}function Mg(e,t,n,o,r,a,s,i=5){let h=o.clone().normalize(),u=ve(0,1,0).cross(h).normalize(),A=h.clone().cross(u);for(let c=0;c<i;c++){let m=Rt*c/i+s,d=r*(i===5?.54:.31),v=u.clone().multiplyScalar(yt(m)).addScaledVector(A,Le(m)).multiplyScalar(r*(1+.13*Le(c*13+s))),p=A.clone().multiplyScalar(yt(m)*d).addScaledVector(u,-Le(m)*d);R1(e,t,n,v,p,h.clone().multiplyScalar(r*(.39+.26*yt(5*c+s))),...a,s+c*2.4,!0)}let f=(c,m,d)=>n.clone().addScaledVector(h,r*m).addScaledVector(u,r*d*yt(c)).addScaledVector(A,r*d*Le(c));e.grid(3,8,(c,m)=>{let d=c*Rt;t(e.point(f(d,.02+.17*Le($n*.5*m),.19*yt($n*.5*m)),tc(10115614,15905340,m),.78+.36*m+.1*Le(d)),2*c-1,m,127,s)},[2,3]);for(let c=0;c<11;c++){let m=c*Rt/11+s,d=.17+.05*Le(c*7),v=.27+.04*yt(c*5+s),p=e.point(f(m,d-.03,v-.045),14257954,.9),w=e.point(f(m-.13,d+.02,v),16764764,1),b=e.point(f(m+.13,d+.02,v),15773754,1),g=e.point(f(m,d+.05,v+.045),16770442,1.1);e.face(p,w,b,g,!1)}}function Q1(){let e=Yr({lod:!0}),t=[],n=(s,i,h,u,A)=>t.push(s,i,h,u,A),o=[14268539,16773589],r=[12546915,15314325],a=1.09;e.grid(3,24,(s,i)=>{n(e.point(ve(3.71+1.91*s,a+.007*Le($n*i)+.0035*Le(41*s+4*i)+.003*yt(29*i+23*s),-8.178+.332*i),tc(4140828,5915949,i),.62+.17*Le(31*s+6*i)),2*s-1,i,-85,0)},[3,3]);for(let[s,i,h,u,A]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let f=ve(s,1.137,-8.051+.034*Le(u)),c=ve(s,a-.004,f.z);for(let m=0;m<18;m++){let d=u+m*2.4,v=.095+.07*(.5+.5*Le(m*4+u)),p=ve(v*Le(d)+h*.5,i*(.48+.48*yt(m*3.7))+.055,v*yt(d)-.042),w=f.clone().addScaledVector(p,.31);e.tube(c,w,.0038,.0024,6844732,4,!1);let b=.029+.012*(.5+.5*Le(m*2.3+u));R1(e,n,w,p,ve(b*yt(d),.012*Le(m),-b*Le(d)),ve(.002,-.105,-.029),m%3?4807993:4875079,m%3?9281112:9218677,d)}for(let m of A){let d=f.clone().add(ve(h*.36+.055*yt(m),.141,-.06+.033*Le(m))),v=d.clone().add(ve(.073*Le(m)+h,i+.053*yt(4*m),-.084+.063*yt(m)));e.tube(c,d,.004,.003,7963731,5,!1),e.tube(d,v,.003,.002,9543773,5,!1),KA(e,d,m,.017,.054,.083,5598023,10200425,.019);let p=u===3||u===5||u===7||u===15;Mg(e,n,v,ve(.72*Le(m),.61+.44*Le(3*m),-.87),.037+.011*yt(7*m),p?r:o,m,p?5:8)}}for(let[s,i,h,u]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let A=c=>ve(s+h*c+.024*Le(c*6+s*4),1.205+.035*Le($n*Math.min(1,c*5))-i*c,-8.185-.095*Math.min(1,c*5)-.012*Le(c*7+s*9)),f=A(0);e.tube(ve(s-.01,a-.004,-8.115),f,.0036,.0034,7039551,4,!1);for(let c=1;c<=u;c++){let m=c/u,d=A(m),v=c*2.4+s*31,p=c%2?1:-1;e.tube(f,d,.0034-.0016*m,.0032-.0018*m,7039551,4,!1);let w=(.066-.026*m)*(1+.16*Le(v)),b=p*(.62+.34*Le(v*1.7))*(1-.45*(c===u)),g=ve(yt(b),-Le(b),.16*Le(v*2.3)).normalize(),E=ve(.25*p*yt(v),.34+.16*Le(v*3),-1).normalize(),I=E.clone().cross(g).normalize();I.y>0&&I.negate();let x=d.clone().addScaledVector(g,p*(.026-.012*m)).add(ve(0,.006,-.012-.006*Le(v)));Sg(e,n,x,g,I,E,w,m>.8?6586943:c%2?2902581:4088640,m>.8?11846760:c%2?6061385:9415004,v),f=d}}return B1(e,t)}var e0={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function k1(){let e=Yr({lod:!0}),t=5260085,n=8743241;function o(A,f,c,m,d,v,p,w=0){let b=[];for(let E of[-1,1])for(let I of[-1,1])for(let x of[-1,1]){let l=I*d*.5,y=x*v*.5;b.push(ve(A+E*m*.5,f+l*yt(w)-y*Le(w),c+y*yt(w)+l*Le(w)))}function g(E,I,x,l,y){let B=e.point(b[E],p,y),C=e.point(b[I],p,y);e.face(B,C,e.point(b[x],p,y),e.point(b[l],p,y))}g(0,2,4,6,1),g(1,5,3,7,.68),g(0,1,2,3,.61),g(4,6,5,7,.84),g(2,3,6,7,1.23),g(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let A of[4.6655,-1.6345])for(let f of[-1,1]){let c=A+f*.857,m=2.815+.011*Le(6*c);for(let d=0;d<5;d++){let v=d*13+c,p=c+(d-2)*.099,w=m+.009*yt(v*4),b=1.277+.012*Le(v*7);o(p,w+b*.5,-7.854,.097,b,.061,r[(d+(f===1?2:0))%5]);for(let g=0;g<7;g++){let E=p+.043*Le(7*g+v),I=w+(g%2?1.276:0),x=(g%2?-1:1)*(.062+.057*Le(3*g+v)),l=-7.8856,y=e.point(ve(E-.008,I,l),11442037),B=e.point(ve(E+.006,I,l),11836280);e.face(y,B,e.point(ve(E+.003,I+x,l),9011560))}}for(let d of[.19,1.071]){let v=m+d;o(c,v,-7.901,.5,.079,.039,7633766),o(c,v+.038,-7.926,.5,.009,.009,10921346),o(c-f*.117,v,-7.926,.31,.028,.011,t),e.tube(ve(c-f*.267,v-.038,-7.92),ve(c-f*.267,v+.038,-7.92),.014,.014,t,7);for(let p of[0,.19])e.blob(c-f*p,v,-7.935,.01,.01,.005,10059869,0,4)}}let a=Hs.x;for(let A of[-1,1]){let f=a+.643*A;o(f,2.33,-7.837,.063,.394,.081,6902584),o(f,2.449,-8.046,.058,.062,.47,8020550,-Hs.pitch),o(f,2.321,-8.036,.064,.063,.428,n,.56)}for(let A=0;A<10;A++){let f=a+(A-4.5)*.165,c=.011*yt(A*1.35)-.016*Le(A*$n/9);o(f,Hs.y+c*.4,Hs.z,.163,.044,.598+.016*Le(A*3),[8744275,9599835,9008734][A%3],-Hs.pitch)}o(a,2.373,-8.289,1.683,.079,.054,7757896),o(a,2.417,-8.302,1.695,.019,.058,10127725);for(let A of e0.x){o(A,.706,-7.806,.062,.3,.052,6046258),o(A,.836,-7.964,.056,.04,.3,6703670);let f=7,c=.021,m=[];for(let d=0;d<=f;d++){let v=d/f*$n/2,p=.232,w=.594+p*Le(v),b=-7.826-.25*(1-yt(v)),g=ve(0,.25*Le(v),p*yt(v)).normalize(),E=.019+.007*Eg(2*d/f-1);m.push([-1,1].map(I=>[-1,1].map(x=>ve(A+x*c,w+I*E*g.y,b+I*E*g.z))))}for(let d=0;d<f;d++){let[v,p]=[m[d],m[d+1]],w=6440757,b=.62+.4*d/f,g=(E,I,x,l,y)=>e.face(e.point(E,w,y),e.point(I,w,y),e.point(x,w,y),e.point(l,w,y));g(v[0][0],v[0][1],p[0][0],p[0][1],1.25-b*.5),g(v[1][1],v[1][0],p[1][1],p[1][0],b),g(v[0][1],v[1][1],p[0][1],p[1][1],.88),g(v[1][0],v[0][0],p[1][0],p[0][0],.88)}}let s=2.377,i=-8.098,h={x:s,z:i,plate:e.mark().vertex};o(s,2.027,-7.824,.105,.239,.064,t),h.arm=e.mark().vertex,o(s,2.082,-7.962,.032,.034,.341,t),e.tube(ve(s,2.08,i),ve(s,1.961,i),.012,.012,t),h.hood=e.mark().vertex,e.tube(ve(s,1.89,i),ve(s,1.993,i),.167,.029,6969410,8),h.glass=e.mark().vertex,e.tube(ve(s,1.626,i),ve(s,1.895,i),.096,.126,14797206,8),h.cage=e.mark().vertex;for(let A=0;A<8;A++){let f=A*$n/4;e.tube(ve(s+.096*yt(f),1.627,i+.096*Le(f)),ve(s+.126*yt(f),1.89,i+.126*Le(f)),.009,.009,t,5)}h.foot=e.mark().vertex,e.tube(ve(s,1.581,i),ve(s,1.645,i),.048,.119,t,8),h.end=e.mark().vertex;let u=e.finish("Weathered shutters, rain board and lantern");return u.material.userData.lantern=h,u}var oc=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],T1=[3.215,3.375],Rg=.112;var _n=e=>e.toFixed(4),D1=({foot:e,lean:t})=>`vec2(${_n(e[0])}, ${_n(e[2])}) + vec2(${_n(t[0])}, ${_n(t[1])}) * (p.y - ${_n(e[1])})`,_1=`
float wRound(vec2 p, float n) { vec2 i = floor(p), u = p - i; u = u * u * (3. - 2. * u); float a = mod(i.x, n), b = mod(i.x + 1., n); return mix(mix(wHash(vec2(a, i.y)), wHash(vec2(b, i.y)), u.x), mix(wHash(vec2(a, i.y + 1.)), wHash(vec2(b, i.y + 1.)), u.x), u.y); }
vec3 linePosts(vec3 c, vec3 calm, vec3 p, float near) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${D1(oc[1])} : ${D1(oc[0])}); float r = length(d), up = p.y - (second > .5 ? ${_n(oc[1].ground)} : ${_n(oc[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${_n(Rg)} || p.y > 3.62) return c;
  float round_ = turn + .5, inLash = step(${_n(T1[0])}, p.y) * step(p.y, ${_n(T1[1])}) * smoothstep(.081, .085, r);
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
`;var nc=1e-4,Zn=48;function z1(e,t,n=[]){let o=new Int16Array(e*4);for(let s=0;s<e;s++)o[s*4+3]=1;let r=new Int8Array(e).fill(-1),a=new Uint32Array(e);return t.forEach(({ids:s},i)=>s.forEach((h,u)=>{r[h]=i,a[h]=u})),t.forEach(({ids:s,at:i},h)=>{let u=s.map(i),A=0,f=0;for(let[x,l]of u)A=Math.max(A,x),f=Math.max(f,l);let c=new Float32Array(Zn).fill(-1),m=new Float32Array(Zn).fill(9),d=new Float32Array(Zn).fill(-9),v=(x,l)=>Math.min(Zn-1,Math.max(0,Math.floor(x/l*Zn))),p=(x,l)=>{let y=v(x,A),B=v(l,f);c[y]=Math.max(c[y],l),m[B]=Math.min(m[B],x),d[B]=Math.max(d[B],x)};for(let[x,l]of u)p(x,l);for(let x=0;x<n.length;x++){let l=n[x],y=n[x%3===2?x-2:x+1];if(l>y||r[l]!==h||r[y]!==h)continue;let[B,C]=u[a[l]],[M,T]=u[a[y]],R=Math.ceil(2*Zn*Math.max(Math.abs(M-B)/A,Math.abs(T-C)/f));for(let _=1;_<R;_++)p(B+(M-B)*_/R,C+(T-C)*_/R)}let w=x=>x.map((l,y)=>{let B=[x[y-1],l,x[y+1]].filter(C=>C!==void 0&&Math.abs(C-l)<.03);return B.reduce((C,M)=>C+M,0)/B.length}),b=w(c),g=w(m),E=w(d),I=(x,l,y)=>{let B=Math.min(Zn-1,Math.max(0,l/y*Zn-.5)),C=Math.floor(B),M=Math.min(Zn-1,C+1);return Math.abs(x[C]-x[M])>.05?x[v(l,y)]:x[C]+(x[M]-x[C])*(B-C)};u.forEach(([x,l],y)=>{let B=Math.max(0,Math.min(I(b,x,A)-l,x-I(g,l,f),I(E,l,f)-x)),C=s[y]*4;o[C]=x/nc,o[C+1]=l/nc,o[C+2]=B/nc,o[C+3]=h+2})}),o}var Qg=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${_1}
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
`;function L1(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,r)=>{t?.call(e,o,r),o.vertexShader=`attribute vec4 aCloth; attribute vec4 aDye; varying highp vec4 vCloth; varying vec4 vDye;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${nc}, aCloth.w); vDye = vec4(aDye.rgb * aDye.rgb, aDye.a);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);`),o.fragmentShader=`varying highp vec4 vCloth; varying vec4 vDye;
`+Qg+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(mix(vDye.rgb, diffuseColor.rgb, vDye.a), mix(vDye.rgb, diffuse * texture2D(map, vMapUv, 2.).rgb, vDye.a), vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:Jr,cos:Ua,PI:N1,min:Xr,max:$r,abs:qa,hypot:t0,asin:kg,floor:Tg}=Math,o0=N1*2,Va=(e,t,n)=>{let o=Xr(1,$r(0,(n-e)/(t-e)));return o*o*(3-2*o)},no={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},Dg=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],rc=e=>{let t=Xr(21.9999,$r(0,(e+2.75)/.25)),n=Tg(t),o=t-n,r=u=>Dg[Xr(22,$r(0,u))],[a,s,i,h]=[r(n-1),r(n),r(n+1),r(n+2)];return s+.5*o*(i-a+o*(2*a-5*s+4*i-h+o*(3*(s-i)+h-a)))},Cr=[[.6,.57,.49],[.68,.62,.52]],n0=[[-2.43,.05,.03,[.609,.4,.052],[.6,.375,.048]],[-2.076,-.07,-.02,[.599,.405,.07],[.56,.35,.04]],[-1.765,.04,.05,...Cr],[-1.256,-.09,.02,...Cr],[-.844,.06,-.04,...Cr],[-.378,-.03,.03,...Cr],[-.187,.08,.02,...Cr],[.529,-.05,-.04,...Cr],[.859,.03,.04,[.349,.101,.094],[.539,.169,.141]],[1.162,-.08,-.02,[.389,.111,.109],[.557,.182,.148]],[1.467,.07,.03,...Cr],[2.023,.02,-.05,...Cr],[2.212,-.06,.03,[.68,.6,.47],[.8,.71,.55]]],er={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},_g=(e,t,n)=>{let o=e-no.mid[0],r=n-no.mid[1],a=o*no.along[0]+r*no.along[1];return[a,o*no.across[0]+r*no.across[1]-no.off,t-rc(a)]},ac=(e,t,n)=>[no.mid[0]+e*no.along[0]+(t+no.off)*no.across[0],n+rc(e),no.mid[1]+e*no.along[1]+(t+no.off)*no.across[1]];function P1(e,t){let n=e.attributes.position,o=n.count,r=new Uint8Array(o),a=new Uint8Array(o*4).fill(255),s=[];for(let i=0;i<o;i++){let[h,u,A]=_g(n.getX(i),n.getY(i),n.getZ(i));if(qa(h)>2.6||A<-.2||A>.075||qa(u)>.11)continue;let f=n0[0];for(let g of n0)qa(g[0]-h)<qa(f[0]-h)&&(f=g);let c=qa(h-f[0]),m=t(i),d=h>2.262||h<-2.475,v=(!m||d)&&t0(u,A)<(d?.024:.0175),p=!m&&c<.034&&A>.004;if(v||p){r[i]=1;let g=Xr(1,.0028/$r(1e-4,t0(u,A))),E=c<(d?.3:.17)?f[0]+Math.sign(h-f[0])*Xr(c,.016):h;n.setXYZ(i,...ac(E,u*g,A*g))}else{let g=(1-Va(.013,.062,c))*(1-Va(-.08,-.165,A));if(g>0){let E=$r(-er.nip,Xr(er.nip,u*.16));n.setXYZ(i,...ac(h,u+(E-u)*g,A))}}!m&&c<(qa(h)>2.45?.07:.3)&&s.push(i);let w=$r((1-Va(.03,.046,c))*(1-Va(-.078,-.112,A)),r[i]?1:1-Va(.018,.03,t0(u,A)));if(w<=0||c>.3)continue;let b=f[u>0?3:4];for(let g=0;g<3;g++)a[i*4+g]=255*Math.sqrt(b[g]);a[i*4+3]=255*(1-w)}return e.setAttribute("aDye",new Fe(a,4,!0)),n.needsUpdate=!0,{strays:s,gone:r,thin:i=>{let h=i.array,u=[];for(let A=0;A<h.length;A+=3)r[h[A]]&&r[h[A+1]]&&r[h[A+2]]||u.push(h[A],h[A+1],h[A+2]);return new Fe(new h.constructor(u),1)}}}var F1=0,H1=1,zg=2,Lg=3;function Fg(){let e=Wi(),t=er.r,n=s=>{let i=s?14:6;n0.forEach(([A,f,c],m)=>{e.id=m;let d=1+.05*Jr(m*5.1),v=Ua(f),p=Jr(f),w=Ua(c),b=Jr(c);e.shift=([I,x,l])=>{let y=I*v-l*p,B=I*p+l*v;return ac(A+y,x*w-B*b,x*b+B*w+rc(A)-rc(A+y))};let g=er.head*d,E=s?[[g,1e-4],[g-6e-4,.004],[g-.0024,.0073],[g-.0054,.0094],[g-.0086,.0098],[g-.0118,.0088],[g-.0142,.007],[g-.0162,.0064],[g-.0184,.0067],[g-.022,.008],[.019,t],[.015,t],[er.crotch,t]]:[[g,1e-4],[g-.004,.0088],[g-.01,.0096],[g-.016,.0064],[er.crotch,t]];e.net(E.length-1,i,(I,x,l,y)=>{let[B,C]=E[y],M=I*o0;e.put([C*Ua(M),C*Jr(M),B],I,B,F1)}),s&&e.net(3,i,(I,x,l,y)=>{let B=I*o0,C=t+[2e-4,.001,.001,2e-4][y];e.put([C*Ua(B),C*Jr(B),[.0108,.011,.0182,.0184][y]],I,y/3,zg)});for(let I of[-1,1]){let x=s?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],l=(y,B)=>{let C=er.crotch+(er.foot*d-er.crotch)*y,M=t*(1-.1*y)*(y>.9?Math.sqrt($r(.1,1-((y-.9)/.108)**2)):1),T=.004+.003*Va(.55,1,y),R=kg(Xr(.94,.003/M)),_=R+(N1-2*R)*B;return[M*Ua(_),I*(T+M*Jr(_)-.003),C]};e.net(x.length-1,s?10:4,(y,B,C,M)=>e.put(l(x[M],y),.5+I*(.05+.4*y),l(x[M],y)[2],F1)),e.net(x.length-1,1,(y,B,C,M)=>e.put(l(x[M],y),y,l(x[M],y)[2],H1)),s&&e.net(1,10,(y,B)=>{let C=l(1,y),M=l(1,.5);e.put(B?[0,(C[1]+M[1])/2,C[2]-8e-4]:C,y,B,H1)})}}),e.shift=A=>A,e.id=20;let h=s?150:40,u=s?9:4;e.net(h,u,(A,f)=>{let c=no.end*(2*f-1),m=A*o0;e.put(ac(c,no.r*Ua(m),no.r*Jr(m)),A,c,Lg)})};n(!0);let o=e.index.length;n(!1);let r=e.mesh("","",null,"","").geometry,a=r.index.array;return{geometry:r,near:new Fe(a.slice(0,o),1),far:new Fe(a.slice(o),1)}}var Hg=`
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
`;function G1(e){let{geometry:t,near:n,far:o}=Fg(),r=new ct({side:at,fog:!0});t.setIndex(n),t.computeBoundingSphere(),r.name="line-pegs",e(r);let a=r.onBeforeCompile,s=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(h,u)=>{a.call(r,h,u),h.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),h.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+Hg+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>s()+"|line-pegs";let i=new Ie(t,r);return i.name="The line and its pegs",i.castShadow=!0,i.receiveShadow=!1,i.userData.keepPainted=!0,i.userData.lod={near:n,far:o,on:"near"},i}var sc=.5,Sr=8;function Ng(e,t,n){let[o,r,a]=t,s=Array.from({length:Math.ceil((n-r)/sc)},()=>[]);for(let f=0;f<e.count;f++){let c=e.getY(f);if(c<=r||c>=n)continue;let m=e.getX(f),d=e.getZ(f);Math.hypot(m-o,d-a)<4&&s[Math.floor((c-r)/sc)]?.push(m,d)}let i=[],h=o,u=a,A=1;return s.forEach((f,c)=>{for(let m=0;m<4;m++){let d=[];for(let w=0;w<f.length;w+=2)Math.hypot(f[w]-h,f[w+1]-u)<A*1.45+.08&&d.push(f[w],f[w+1]);if(d.length<16)return;let v=w=>{let b=d.filter((g,E)=>E%2===w).sort((g,E)=>g-E);return(b[Math.floor(b.length*.03)]+b[Math.floor(b.length*.97)])/2};h=v(0),u=v(1);let p=[];for(let w=0;w<d.length;w+=2)p.push(Math.hypot(d[w]-h,d[w+1]-u));A=p.sort((w,b)=>w-b)[p.length>>1]}i.push([h,r+(c+.5)*sc,u,A])}),i}function O1(e,t,n){let o=Ng(e,t,n);if(o.length<4)return null;let[r,a]=[o[0],o[o.length-1]];o.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),o.push([a[0],a[1]+sc,a[2],a[3]*.8]);let s=[],i=[];return o.forEach(([h,u,A,f],c)=>{for(let m=0;m<Sr;m++){let d=m/Sr*Math.PI*2;if(s.push(h+f*Math.cos(d),u,A+f*Math.sin(d)),!c)continue;let v=(c-1)*Sr+m,p=(c-1)*Sr+(m+1)%Sr;i.push(v,v+Sr,p,p,v+Sr,p+Sr)}}),U1("Trunk shade",s,i)}function W1({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],r=new Set;for(let{patch:u,binding:A}of e){let{nx:f,ny:c}=u,m=n.length/3,d=new Set;for(let{id:v,keys:p,blend:w}of A)r.add(v),w>.3&&d.add(p[0]);n.push(...u.rest);for(let v=0;v<c-1;v++)for(let p=0;p<f-1;p++){let w=v*f+p;d.has(w)&&o.push(m+w,m+w+f,m+w+1,m+w+1,m+w+f,m+w+f+1)}}let a=t.length/3,s=[[],[]],i=1/0,h=-1/0;for(let u=0;u<a;u++)i=Math.min(i,t[u*3]),h=Math.max(h,t[u*3]);for(let u=0;u<a;u++){let A=t[u*3];!r.has(u)&&(A-i<.16||h-A<.16)&&s[A-i<.16?0:1].push(u)}for(let u of s){if(u.length<8)continue;let A=b=>{let g=u.map(E=>t[E*3+b]).sort((E,I)=>E-I);return[g[Math.floor(g.length*.05)],g[Math.floor(g.length*.95)],g[0],g[g.length-1]]},[f,c]=A(0),[,,m,d]=A(1),[v,p]=A(2),w=n.length/3;for(let b of[m,d])n.push(f,b,v,c,b,v,c,b,p,f,b,p);for(let b=0;b<4;b++){let g=(b+1)%4;o.push(w+b,w+b+4,w+g,w+g,w+b+4,w+g+4)}o.push(w+4,w+7,w+5,w+5,w+7,w+6)}return U1("Laundry shade",n,o)}function U1(e,t,n){let o=new ot;o.setAttribute("position",new De(t,3)),o.setIndex(n);let r=new Ie(o,new ct({colorWrite:!1,depthWrite:!1,side:at}));return r.name=e,r.castShadow=!0,r.userData.shadowStatic=!0,r}function q1(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var V1=`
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
`;var K1=`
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
`;var Go={};Go.supported=!0;Go.ready=Promise.resolve();function Po(e){if(!e)throw new Error("Assertion failed")}function ic(e){return(e&1)!==0?~(e>>>1):e>>>1}Go.decodeVertexBuffer=(e,t,n,o,r)=>{Po(o[0]===160||o[0]===161);let a=o[0]&15,s=Math.min(8192/n&-16,256),i=new Uint8Array(s*n),h=a===0?n:n+n/4,u=o.length-h,A=o.slice(u,u+n),f=a===0?null:o.slice(u+n,u+h),c=1,m=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let v=0;v<t;v+=s){let p=Math.min(t-v,s),w=(p+15&-16)>>>4,b=(w+3&-4)>>>2,g=c;c+=a===0?0:n/4,i.fill(0);for(let E=0;E<n;E++){let I=E*p,x=a===0?0:o[g+(E>>>2)]>>>((E&3)<<1)&3;if(x===2)continue;if(x===3){i.set(o.subarray(c,c+p),I),c+=p;continue}let l=c;c+=b;for(let y=0;y<w;y++){let B=o[l+(y>>>2)]>>>((y&3)<<1)&3,C=m[a===0?0:x+1][B],M=I+(y<<4);if(C!==0)if(C===1){let T=c;c+=2;for(let R=0;R<16;R++){let _=R&7,S=o[T+(R>>>3)]>>>_&1;S===1&&(S=o[c++]),i[M+R]=S}}else if(C===2){let T=c;c+=4;for(let R=0;R<16;R++){let _=6-((R&3)<<1),S=o[T+(R>>>2)]>>>_&3;S===3&&(S=o[c++]),i[M+R]=S}}else if(C===4){let T=c;c+=8;for(let R=0;R<16;R++){let _=4-((R&1)<<2),S=o[T+(R>>>1)]>>>_&15;S===15&&(S=o[c++]),i[M+R]=S}}else i.set(o.subarray(c,c+16),M),c+=16}}for(let E=0;E<p;E++){let I=v+E;for(let x=0;x<n;x+=4){let l=a===0?0:f[x>>>2]&3;if(Po(l!==3),l===0)for(let y=x;y<x+4;y++){let B=ic(i[y*p+E]),C=A[y]+B&255,M=I*n+y;e[M]=A[y]=C}else if(l===1)for(let y=x;y<x+4;y+=2){let B=ic(i[y*p+E]+(i[(y+1)*p+E]<<8)),C=A[y]+(A[y+1]<<8);C=C+B&65535;let M=I*n+y;e[M]=A[y]=C&255,e[M+1]=A[y+1]=C>>>8}else if(l===2){let y=x,B=i[y*p+E]+(i[(y+1)*p+E]<<8)+(i[(y+2)*p+E]<<16)+(i[(y+3)*p+E]<<24),C=A[y]+(A[y+1]<<8)+(A[y+2]<<16)+(A[y+3]<<24),M=f[x>>>2]>>>4;C=C^(B>>>M|B<<32-M);let T=I*n+y;e[T]=A[y]=C&255,e[T+1]=A[y+1]=C>>>8&255,e[T+2]=A[y+2]=C>>>16&255,e[T+3]=A[y+3]=C>>>24}}}}let d=Math.max(h,a===0?32:24);if(Po(c==o.length-d),r==="OCTAHEDRAL"){Po(n===4||n===8);let v=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer),p=n===4?127:32767;for(let w=0;w<4*t;w+=4){let b=v[w+0],g=v[w+1],E=v[w+2];b/=E,g/=E;let I=1-Math.abs(b)-Math.abs(g),x=Math.max(-I,0);b-=b>=0?x:-x,g-=g>=0?x:-x;let l=p/Math.hypot(b,g,I);v[w+0]=Math.round(b*l),v[w+1]=Math.round(g*l),v[w+2]=Math.round(I*l)}}else if(r==="QUATERNION"){Po(n===8);let v=new Int16Array(e.buffer);for(let p=0;p<4*t;p+=4){let w=v[p+3],b=w&3,g=Math.SQRT1_2/(w|3),E=v[p+0]*g,I=v[p+1]*g,x=v[p+2]*g,l=Math.sqrt(Math.max(0,1-E**2-I**2-x**2));v[p+(b+1)%4]=Math.round(E*32767),v[p+(b+2)%4]=Math.round(I*32767),v[p+(b+3)%4]=Math.round(x*32767),v[p+(b+0)%4]=Math.round(l*32767)}}else if(r==="EXPONENTIAL"){Po((n&3)===0);let v=new Int32Array(e.buffer),p=new Float32Array(e.buffer);for(let w=0;w<n*t/4;w++){let b=v[w],g=b>>24,E=b<<8>>8;p[w]=2**g*E}}else if(r==="COLOR"){Po(n===4||n===8);let v=(1<<n*2)-1,p=n===4?new Uint8Array(e.buffer):new Uint16Array(e.buffer,0,t*4),w=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer,0,t*4);for(let b=0;b<t*4;b+=4){let g=p[b+0],E=w[b+1],I=w[b+2],x=p[b+3],y=(1<<31-Math.clz32(x)+1)-1,B=g+E-I,C=g+I,M=g-E-I,T=x&y>>1;T=T<<1|T&1;let R=v/y;p[b+0]=Math.round(B*R),p[b+1]=Math.round(C*R),p[b+2]=Math.round(M*R),p[b+3]=Math.round(T*R)}}};function Kt(e,t){for(let n=e.length-1;n>0;n--)e[n]=e[n-1];e[0]=t}Go.decodeIndexBuffer=(e,t,n,o)=>{Po(o[0]===225),Po(t%3===0),Po(n===2||n===4);let r;n===2?r=new Uint16Array(e.buffer):r=new Uint32Array(e.buffer);let a=t/3,s=1,i=s+a,h=o.length-16;function u(){let p=0;for(let w=0;;w+=7){let b=o[i++];if(p|=(b&127)<<w,b<128)return p}}let A=0,f=0,c=new Uint32Array(32),m=new Uint32Array(16);function d(p){return f+=ic(p)}let v=0;for(let p=0;p<a;p++){let w=o[s++],b=w>>>4,g=w&15;if(b<15){let E=c[(b<<1)+0],I=c[(b<<1)+1],x=-1;if(g===0)x=A++,Kt(m,x);else if(g<13)x=m[g];else if(g===13)x=--f,Kt(m,x);else if(g===14)x=++f,Kt(m,x);else if(g===15){let l=u();x=d(l),Kt(m,x)}Kt(c,I),Kt(c,x),Kt(c,x),Kt(c,E),r[v++]=E,r[v++]=I,r[v++]=x}else{let E=-1,I=-1,x=-1;if(g<14){let l=o[h+g],y=l>>>4,B=l&15;E=A++,y===0?I=A++:I=m[y-1],B===0?x=A++:x=m[B-1],Kt(m,E),y===0&&Kt(m,I),B===0&&Kt(m,x)}else{let l=o[i++];l===0&&(A=0);let y=l>>>4,B=l&15;g===14?E=A++:E=d(u()),y===0?I=A++:y===15?I=d(u()):I=m[y-1],B===0?x=A++:B===15?x=d(u()):x=m[B-1],Kt(m,E),(y===0||y===15)&&Kt(m,I),(B===0||B===15)&&Kt(m,x)}Kt(c,E),Kt(c,I),Kt(c,I),Kt(c,x),Kt(c,x),Kt(c,E),r[v++]=E,r[v++]=I,r[v++]=x}}};Go.decodeIndexSequence=(e,t,n,o)=>{Po(o[0]===209),Po(n===2||n===4);let r;n===2?r=new Uint16Array(e.buffer):r=new Uint32Array(e.buffer);let a=1;function s(){let h=0;for(let u=0;;u+=7){let A=o[a++];if(h|=(A&127)<<u,A<128)return h}}let i=new Uint32Array(2);for(let h=0;h<t;h++){let u=s(),A=u&1,f=ic(u>>>1);r[h]=i[A]+=f}};Go.decodeGltfBuffer=(e,t,n,o,r,a)=>{let s={ATTRIBUTES:Go.decodeVertexBuffer,TRIANGLES:Go.decodeIndexBuffer,INDICES:Go.decodeIndexSequence};Po(s[r]!==void 0),s[r](e,t,n,o,a)};Go.decodeGltfBufferAsync=(e,t,n,o,r)=>{let a=new Uint8Array(e*t);return Go.decodeGltfBuffer(a,e,t,n,o,r),Promise.resolve(a)};function Y1(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!Pg(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function Pg(e,t){return t.every((n,o)=>{let r=t[(o+1)%t.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=-1e-7})}var j1=`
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
`;var cc=`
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


 float beside=dot(ray,normalize(vec3(sun.z,0.,-sun.x)))+.03*sin(ray.y*17.+shift*40.), low=smoothstep(-.10,.24,elev);
 float air=exp(-beside*beside/mix(.018,.115,low)-elev*elev/mix(.012,.085,step(0.,elev)))*(.90+.10*sin(ray.y*52.+3.*beside))*smoothstep(.0,.05,ray.y);
 vec3 ivory=vec3(1.,.938,.721)-smoothstep(.011,.019,r)*vec3(.025,.073,.133);
 vec3 wash=mix(sky,ivory,edge*clearSky);
 wash+=vec3(1.,.714,.40)*halo*clearSky*(1.-.79*edge);
 wash=mix(wash,mix(vec3(.98,.90,.70),vec3(1.,.80,.49),smoothstep(.05,.30,r)),(cameraPosition.y<0.?.025:.25+.13*exp(-r*r/.011))*air*(.16+.84*clearSky)*(1.-edge));
 return mix(sky,wash,uVisibleSunOn);
}
`;var Ns={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var Og=1.5,J1=[378,137],X1=[.85,.15],Wg=2.35,Ug=[31,47,71],lc=e=>e.toFixed(5),qg="float skyRate(float v){ float r = "+lc(Ns.rateStops[0][1])+`;
`+Ns.rateStops.slice(1).map(([e,t],n)=>{let[o]=Ns.rateStops[n];return` r = mix(r, ${lc(t)}, clamp((v - ${lc(o)}) / ${lc(e-o)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,r0=`uniform float uSkyShift, uSkyNear;
`+qg+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,a0=`vec3 skyJoin(vec3 c, vec2 p){
  float u = fract(p.x), v = p.y;
  float left = (1. - smoothstep(.394, .420, u)) * smoothstep(.29, .40, u) * smoothstep(.36, .42, v) * mix(.6, 1., smoothstep(.48, .57, v)) * (1. - smoothstep(.61, .72, v));
  float right = smoothstep(.630, .654, u) * (1. - smoothstep(.65, .76, u)) * smoothstep(.30, .525, v) * clamp((.655 - v) / .11, 0., 1.);
  float air = smoothstep(.05, .25, c.b - c.r);
  return c * (1. - air * (left * vec3(.10, .19, .21) + right * vec3(.48, .33, .25)));
}
`,fc=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],$1=e=>`vec3(${[e>>16,e>>8&255,e&255].map(t=>t.toFixed(1)).join(",")})`,Vg=`uniform sampler2D uAirTile; uniform float uAirDrift; uniform vec3 uVisibleSun; varying vec3 vDomeDirection;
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
`,Kg=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${$1(fc[0][1])};
  ${fc.slice(1).map(([e,t],n)=>`c = mix(c, ${$1(t)}, clamp((t - ${fc[n][0].toFixed(2)}) / ${(e-fc[n][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`;function Z1({scene:e,build:t,phone:n=!1,halve:o,visibleSun:r,visibleSunOn:a,billow:s=!0,still:i=!1}){let h=new Ie(new La(2900,48,32),new ct({side:Hl,fog:!1,depthWrite:!1}));h.material.defines={USE_UV:""};let u={value:0};h.material.onBeforeCompile=_=>{_.uniforms.uAirTile=Dn.air,_.uniforms.uAirDrift=u,_.uniforms.uVisibleSun=r,_.vertexShader=`varying vec3 vDomeDirection;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),_.fragmentShader=Vg+Kg+_.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);`)},h.material.customProgramCacheKey=()=>"sky-dome",h.renderOrder=2,e.add(h);let A=new jn().load((n?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+t,_=>{o&&!n&&o(_)});n&&(A.userData.halved=!0),A.colorSpace=bo,A.wrapS=Ds;let f={value:0},c={value:0},m={value:new J},d=null;s&&(d=new jn().load("./sky_billow.png?v="+t),d.wrapS=Ds,d.wrapT=Vn,d.minFilter=Gt,d.generateMipmaps=!1);let v=2500,p=Math.tan(28.74*Math.PI/180),w=Math.tan(-12.196*Math.PI/180),b=v*.747*(p-w),g=new ct({map:A,side:Hl,fog:!1,depthWrite:!1,transparent:!0});g.onBeforeCompile=_=>{_.uniforms.uVisibleSun=r,_.uniforms.uVisibleSunOn=a,_.uniforms.uSkyShift=f,_.uniforms.uSkyNear=c,d&&(_.uniforms.uSkyBillow=m,_.uniforms.uSkyBillowMap={value:d}),_.vertexShader=`varying vec3 vSkyDirection;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),_.fragmentShader=cc+`varying vec3 vSkyDirection;
`+r0+a0+(d?`#define SKY_BILLOW
uniform vec3 uSkyBillow; uniform sampler2D uSkyBillowMap;
`:"")+_.fragmentShader,_.fragmentShader=_.fragmentShader.replace("#include <map_fragment>",`{ float hv = 0.717; float v = vMapUv.y;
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
         diffuseColor *= sampledDiffuseColor; }`),_.fragmentShader=_.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
       diffuseColor.a *= 1.0 - smoothstep(0.72, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, 0.16, vMapUv.y);   // bottom seam too`)};let E=new Ie(new Xt(v,v,b,96,1,!0),g);E.position.y=v*.747*w+b/2,E.renderOrder=-2,E.onBeforeRender=(_,S,Q)=>{let k=Q.matrixWorld.elements;c.value=1-Dt.smoothstep(Math.hypot(k[12]-14,k[14]),45,100)},e.add(E);let I=h.geometry.index.array,x=h.geometry.parameters.widthSegments*6,l=13.5*x,y=I.slice(l,l+2*x);I.copyWithin(l,l+2*x),I.set(y.subarray(x),I.length-2*x),I.set(y.subarray(0,x),I.length-x),h.material.onBeforeRender=(_,S,Q,k)=>{let D=Q.matrixWorld.elements,F=0;if(A.version&&E.visible&&g.visible&&g.opacity===1&&E.layers.test(Q.layers)&&Q.isPerspectiveCamera&&Q.near<5&&D[12]**2+D[14]**2<1e6&&D[13]>-100&&D[13]<500){let z=Q.projectionMatrix.elements;F=D[13]<0||z[2]||z[6]?1:2}k.setDrawRange(0,k.index.count-x*F)};let B=0,C=Math.PI*2,M=Wg*Ns.billowPeak/Math.sqrt(1.5);function T(_){B=_;let S=X1[0]*Math.sin(C*B/J1[0])+X1[1]*Math.sin(C*B/J1[1]);f.value=Og/360*S,u.value=B/9e3,m.value.set(...Ug.map(Q=>M*Math.sin(C*B/Q)))}function R(_){i||T(B+_)}return{panoTex:A,billowTex:d,dome:h,band:E,shift:f,near:c,update:R,setTime:T,get t(){return B}}}var tr=.02,Ka=9.8,eu=new J(.84,.24,.485).normalize(),Yg=`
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
  }`,jg=`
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
  }`,tu=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,Jg=`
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
  }`,Xg=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying float vV;
  ${tu}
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
  }`,$g=`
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
  }`,Zg=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,e3=`
  uniform float uAge, uOpacity; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,t3=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,o3=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${tu}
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
  }`;function ou({scene:e,camera:t,rand:n=Math.random}){let o=($,ee)=>$+(ee-$)*n(),r=0,a=[0,1,2].map(()=>{let $={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uMap:{value:null},uSun:{value:eu},uSea:{value:tr},uWet:{value:1}},ee=new Ie(new ot,new Mt({uniforms:$,vertexShader:Yg,fragmentShader:jg,side:at,fog:!1}));return ee.visible=!1,ee.frustumCulled=!1,e.add(ee),{mesh:ee,u:$,leap:null}}),s=a[0].mesh,i=!1;function h($){$.material.map&&($.material.map.colorSpace=bo);for(let ee of a)ee.mesh.geometry=$.geometry,ee.u.uMap.value=$.material.map;i=!0}let u=new Xt(1,1,1,48,8,!0),A=Array.from({length:6},()=>{let $={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:eu},uC:{value:new J}},ee=new Ie(u,new Mt({uniforms:$,vertexShader:Jg,fragmentShader:Xg,transparent:!0,depthWrite:!1,side:at,fog:!1}));return ee.visible=!1,ee.frustumCulled=!1,e.add(ee),{mesh:ee,u:$,t0:-1e9,life:1}}),f=new Pi(.5,40).rotateX(-Math.PI/2),c=Array.from({length:6},()=>{let $={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new J}},ee=new Ie(f,new Mt({uniforms:$,vertexShader:t3,fragmentShader:o3,transparent:!0,depthWrite:!1,fog:!1}));return ee.visible=!1,ee.frustumCulled=!1,ee.renderOrder=-1,e.add(ee),{mesh:ee,u:$,t0:-1e9,life:1,r:.5}}),m=new No(1,1),d=Array.from({length:8},()=>{let $={uAge:{value:0},uOpacity:{value:.2}},ee=new Ie(m,new Mt({uniforms:$,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:e3,transparent:!0,depthWrite:!1,fog:!1}));return ee.visible=!1,ee.frustumCulled=!1,e.add(ee),{mesh:ee,u:$,t0:-1e9,life:1.3,p:new J,size:.4}}),v=160,p=new ot,w=new Float32Array(v*12),b=[];for(let $=0;$<v;$++){w.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],$*12);let ee=$*4;b.push(ee,ee+1,ee+2,ee,ee+2,ee+3)}p.setAttribute("position",new Fe(w,3)),p.setIndex(b),p.userData.dynamic=!0;let g=new Fe(new Float32Array(v*12),3),E=new Fe(new Float32Array(v*12),3),I=new Fe(new Float32Array(v*4).fill(-1e9),1),x=new Fe(new Float32Array(v*4),1);p.setAttribute("aP0",g),p.setAttribute("aV0",E),p.setAttribute("aT0",I),p.setAttribute("aSize",x);let l={uT:{value:0},uPx:{value:.001},uSea:{value:tr}},y=new Ie(p,new Mt({uniforms:l,vertexShader:$g,fragmentShader:Zg,transparent:!0,depthWrite:!1,side:at,fog:!1}));y.frustumCulled=!1,y.visible=!1,e.add(y);let B=0,C=-1;function M($,ee,Z,he=r){let fe=B;B=(B+1)%v;for(let ue=fe*4;ue<fe*4+4;ue++)g.setXYZ(ue,$.x,$.y,$.z),E.setXYZ(ue,ee.x,ee.y,ee.z),I.setX(ue,he),x.setX(ue,Z);g.needsUpdate=E.needsUpdate=I.needsUpdate=x.needsUpdate=!0,C=Math.max(C,he+1.7)}let T=null,R=0,_=[-1e9,-1e9,-1e9,-1e9];function S($){T=$}let Q=$=>$.reduce((ee,Z)=>r-Z.t0>Z.life?Z:r-ee.t0>r-Z.t0?ee:Z,$[0]),k=new J,D=new J;function F($,ee,Z,he,fe=0){let ue=Z?1+.6*fe:.45,ge=Z?.8:.4,me=Q(A);me.t0=r,me.life=ge,me.mesh.position.set($,tr-.01,ee),me.mesh.visible=!0,me.u.uR0.value=Z?.08:.04,me.u.uR1.value=Z?.15*ue:.08,me.u.uH.value=Z?o(.4,.52)*ue:o(.22,.3),me.u.uSeed.value=n(),me.u.uC.value.set($,tr,ee);let Ce=Q(c);Ce.t0=r,Ce.life=Z?3.2:2,Ce.r=Z?.55*ue:.3,Ce.mesh.position.set($,tr+.004,ee),Ce.mesh.visible=!0,Ce.u.uSeed.value=n(),Ce.u.uC.value.set($,tr,ee);let ke=Math.round(Z?o(22,34)*Math.min(ue,1.4):o(8,12)),Se=me.u.uR1.value;for(let ce=0;ce<ke;ce++){let pe=o(0,Math.PI*2),re=o(55,80)*Math.PI/180,ae=Z?o(1.5,3):o(1.1,2.2);k.set($+Math.cos(pe)*Se*.8,tr+o(.02,.12),ee+Math.sin(pe)*Se*.8),D.set(Math.cos(pe)*Math.cos(re)*ae+he.x*.15,Math.sin(re)*ae,Math.sin(pe)*Math.cos(re)*ae+he.z*.15),M(k,D,o(.015,.03),r+(Z?.06:0)+o(0,.05))}if(Z)for(let ce=0;ce<3;ce++){let pe=Q(d);pe.t0=r+.05*ce,pe.life=o(1,1.5),pe.size=o(.35,.6)*ue,pe.p.set($+o(-.15,.15),tr+o(.1,.25),ee+o(-.15,.15)),pe.u.uOpacity.value=o(.05,.1)}if(T){let ce=R;R=(R+1)%4,T[ce].set($,ee,0,Z?1:.6),_[ce]=r}}let z=new oo,L=new oo,H=new Ze,G=new J(0,1,0),N=new J(0,0,1),P=new J,O=new J,K=new J;function U($,ee,Z=o(0,Math.PI*2)){let he=i&&a.find(be=>!be.leap);if(!he)return!1;let fe=o(.5,.66),ue=o(.4,.75),ge=.55*fe,me=ue+ge,Ce=Math.sqrt(2*me/Ka),ke=2*Ce,Se=Ka*Ce,ce=o(1.7,2.6),pe=ce/ke,re=(Se-Math.sqrt(Se*Se-2*Ka*ge))/Ka,ae=n()<.55?o(.6,1):o(0,.3);return he.leap={t0:r,L:fe,dur:ke,vy:Se,vh:pe,dir:new J(Math.cos(Z),0,Math.sin(Z)),x0:$,z0:ee,depth:ge,tOut:re,tIn:ke-re,roll:(n()<.5?-1:1)*(.15+.75*ae),slap:ae,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},he.mesh.scale.setScalar(fe),he.mesh.visible=!0,!0}let q=[];function W($){if(!i)return!1;let ee=r,Z=o(0,Math.PI*2),he=null;for(let fe of $){let ue=fe===he;he=fe,ue||(Z=o(0,Math.PI*2)),q.push({at:ee,x:fe.x+(ue?o(-1.6,1.6):0),z:fe.z+(ue?o(-1.6,1.6):0),a:Z+o(-.5,.5)}),ee+=ue?o(.25,1.1):o(.4,2.2)}return!0}function V($,ee,Z){return Z.set($.x0+$.dir.x*$.vh*ee,tr-$.depth+$.vy*ee-.5*Ka*ee*ee,$.z0+$.dir.z*$.vh*ee)}function oe($,ee){let Z=$.leap,he=r-Z.t0,fe=$.u;if(he>Z.dur+.25){$.leap=null,$.mesh.visible=!1;return}V(Z,he,$.mesh.position);let ue=Math.max(0,he-.05);O.set(Z.dir.x*Z.vh,Z.vy-Ka*ue,Z.dir.z*Z.vh),H.lookAt(O,P,G),z.setFromRotationMatrix(H);let ge=Math.min(1,Math.max(0,(he-Z.tOut)/Math.max(Z.tIn-Z.tOut,.01)));z.multiply(L.setFromAxisAngle(N,Z.roll*(ge*ge*(3-2*ge)))),$.mesh.quaternion.copy(z);let me=he-Z.tOut,Ce=he<Z.tOut?1:Math.exp(-Math.max(0,me)/.12);Z.phase+=ee*(he<Z.tOut?8:5)*6.2832,fe.uPhase.value=Z.phase,fe.uAmp.value=.1*Ce+.012,fe.uFlex.value=Z.kick*.5*(.15*te(.55,.95,ge)-.1*Math.exp(-Math.max(0,me)/.1)*(he>Z.tOut?1:0)),me>0&&me<.22&&n()<Math.min(1,ee*50)&&($.mesh.localToWorld(K.set(0,0,-.42)),M(K,O.clone().multiplyScalar(.5).add(D.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),Z.crossed===0&&he>=Z.tOut&&(Z.crossed=1,V(Z,Z.tOut,k),F(k.x,k.z,!1,O)),Z.crossed===1&&he>=Z.tIn&&(Z.crossed=2,V(Z,Z.tIn,k),F(k.x,k.z,!0,O,Z.slap))}function te($,ee,Z){let he=Math.min(1,Math.max(0,(Z-$)/(ee-$)));return he*he*(3-2*he)}function se($){r+=$;for(let ee=q.length-1;ee>=0;ee--)if(r>=q[ee].at){let Z=q.splice(ee,1)[0];U(Z.x,Z.z,Z.a)}for(let ee of a)ee.leap&&oe(ee,$);for(let ee of A){let Z=(r-ee.t0)/ee.life;ee.mesh.visible=Z>=0&&Z<=1,ee.mesh.visible&&(ee.u.uAge.value=Z)}for(let ee of c){let Z=(r-ee.t0)/ee.life;ee.mesh.visible=Z>=0&&Z<=1,ee.mesh.visible&&(ee.u.uAge.value=Z,ee.mesh.scale.setScalar(2*ee.r*(.45+.55*(1-Math.pow(1-Math.min(1,Z*3),2)))))}for(let ee of d){let Z=(r-ee.t0)/ee.life;ee.mesh.visible=Z>=0&&Z<=1,ee.mesh.visible&&(ee.u.uAge.value=Z,ee.mesh.position.copy(ee.p).y+=.12*Z*ee.life,ee.mesh.quaternion.copy(t.quaternion),ee.mesh.scale.setScalar(ee.size*(.7+.6*Z)))}if(y.visible=r<C,l.uT.value=r,y.visible&&(l.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),T)for(let ee=0;ee<4;ee++){let Z=r-_[ee];Z>4.5?T[ee].w=0:T[ee].z=Z}}return{fish:s,fishes:a.map($=>$.mesh),setModel:h,setRipples:S,start:U,school:W,update:se,splash:F,parts:{crowns:A,foams:c,mists:d,drops:y},get active(){return q.length>0||a.some($=>$.leap)},get ready(){return i}}}var{sin:Ya,cos:Ps,PI:ja,min:Zr,max:ea,hypot:n3,abs:au}=Math,s0=2*ja,r3=(e,t,n)=>e+(t-e)*n;var ko=6,Ja=7,nu=[.9,1.02,1.08,1.04,.92,.66],a3=.088,ru={full:[0,3,1,4,0,2,5,ko,ko,ko,ko,ko,Ja,Ja],light:[0,3,1,4,2,ko,ko,ko,Ja,Ja]},s3=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],i3=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],c3=(e,t)=>{let n=e.length-1,o=Zr(n-1e-6,ea(0,t*n)),r=Math.floor(o),a=o-r,s=i=>e[ea(0,Zr(n,i))];return[0,1].map(i=>{let h=s(r-1)[i],u=s(r)[i],A=s(r+1)[i],f=s(r+2)[i];return .5*(2*u+(A-h)*a+(2*h-5*u+4*A-f)*a*a+(3*u-h-3*A+f)*a*a*a)})};function l3(e,t,n){let o=c3(t?i3:s3,n),r=(i,h)=>ea(0,1-au(n-i)/h),a=ea(0,Zr(1,(o[0]-.35)/.3)),s=1;return e===1&&(s+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(s+=a*(t?.022*Ps(n*s0*11)+(e===2?0:.1*r(.5,.06)):.016*Ps(n*s0*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(s-=t?.05:.03*r(.4,.2)),[o[0]*s,o[1]*s]}function f3(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(s,i,h,u,A)=>(s.pos.push(...i),s.nor.push(...h),s.part.push(...u),s.ink.push(...A),s.pos.length/3-1);e.forEach((s,i)=>{let h=i*7%10/10,u=(f,c)=>f.forEach(([m,d,v,p,w],b)=>{let g=f[ea(0,b-1)],E=f[Zr(f.length-1,b+1)],I=-(E[1]-g[1])/(au(E[0]-g[0])+1e-6);for(let x=0;x<c;x++){let l=x/c*s0,y=n3(1,I),B=o(t,[d*Ps(l),p+v*Ya(l),m],[Ps(l)/y,Ya(l)/y,I/y],[i,0,h,s],w);if(b){let C=B-c,M=B-x+(x+1)%c;t.index.push(C,M-c,B,M-c,M,B)}}}),A=(f,c,m)=>f.forEach((d,v)=>{let p=o(t,[d[0]-c,d[1],d[2]],[0,1,0],[i,0,h,s],m);o(t,[d[0]+c,d[1]+c,d[2]],[0,1,0],[i,0,h,s],m),v&&t.index.push(p-2,p-1,p,p-1,p+1,p)});if(s<6){let f=a3*nu[s],c=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][s],m=c.map(v=>v*.42),d=nu[s];u([[-.03,3e-4,3e-4,0,m],[-.0285,.0026,.0024,0,m],[-.024,.0033,.003,0,m],[-.0205,.0024,.0024,0,m],[-.016,.0044,.0044,4e-4,c],[-.008,.0054,.0052,6e-4,c],[-.001,.004,.004,0,c],[.004,.0032,.0031,0,m],[.014,.0036,.0034,-4e-4,m],[.026,.0026,.0025,-.0012,m],[.035,4e-4,4e-4,-.002,m]].map(([v,p,w,b,g])=>[v*d,p*d,w*d,b*d,g]),8);for(let v of[-1,1]){A([[v*.0014,.002,-.0275],[v*.007,.006,-.0385],[v*.012,.0085,-.048]].map(p=>p.map(w=>w*d)),42e-5*d,[.1,.075,.055]),A([[v*.0118,.0084,-.0476],[v*.013,.009,-.05]].map(p=>p.map(w=>w*d)),.0011*d,[.16,.1,.05]);for(let p of[-.016,-.009,-.003])A([[v*.003,-.003,p],[v*.009,-.004,p-.003],[v*.012,-.013,p-.001]].map(w=>w.map(b=>b*d)),4e-4*d,[.08,.06,.045])}for(let v of[-1,1])for(let p of[1,0]){let b=[.34,.72,1],g=p?5e-4:-.0085,E=o(t,[v*.0028*d,.0016,g*d],[0,1,0],[i,v*(1+p),0,s],[0,0,0]),I=b.map(x=>Array.from({length:27},(l,y)=>{let[B,C]=l3(s,p,y/26).map(T=>T*x),M=.055*Ya(Zr(1,B)*ja)+(p?0:.01);return o(t,[v*(.0028*d+B*f),.0016+M*f,g*d-C*f],[-v*.16*Ps(Zr(1,B)*ja),1,0],[i,v*(1+p),x,s],[B,C,y/26])}));for(let x=0;x<26;x++){t.index.push(E,I[0][x],I[0][x+1]);for(let l of[0,1])t.index.push(I[l][x],I[l+1][x],I[l][x+1],I[l][x+1],I[l+1][x],I[l+1][x+1])}}}else if(s===ko){let f=[.016,.014,.013],c=[.62,.37,.03],m=[.72,.68,.58];u([[-.018,3e-4,3e-4,-.001,f],[-.0172,.0034,.0032,-.001,f],[-.0135,.0043,.0042,-6e-4,f],[-.0112,.004,.004,0,c],[-.0085,.0068,.0066,8e-4,c],[-.0062,.0077,.0075,.001,f],[-.001,.0076,.0074,8e-4,f],[.0015,.0066,.0064,4e-4,c],[.004,.008,.0076,2e-4,c],[.0058,.0085,.0081,0,f],[.011,.0084,.0079,-8e-4,f],[.0128,.0078,.0074,-.0012,m],[.0168,.0052,.005,-.0024,m],[.019,4e-4,4e-4,-.0032,m]],10);for(let d of[-1,1]){A([[d*.0012,.0016,-.0168],[d*.0036,.0052,-.0205],[d*.0052,.0034,-.0238]],45e-5,f),[-.008,-.004,.001].forEach((v,p)=>A([[d*.0045,-.004,v],[d*.0085,-.0075,v+.001+.002*p],[d*.0075,-.0125,v+.003+.003*p]],p===2?.0013:7e-4,p===2?[.42,.22,.02]:f));for(let v of[0,1])r(i,d,v,v?.0125:.0185,v?.0052:.0068,[d*.0052,.0062,v?-.001:-.004],s,.28)}}else{let f=[.1,.3,.06],c=[.02,.2,.52],m=[.012,.022,.03],d=[.03,.16,.12],v=[[-.033,4e-4,4e-4,0,d],[-.032,.0048,.0036,0,d],[-.0285,.0062,.0046,0,d],[-.025,.005,.004,0,d],[-.0238,.0022,.0022,0,m],[-.0215,.0046,.0048,2e-4,f],[-.014,.0062,.0068,8e-4,f],[-.007,.0052,.0056,4e-4,f],[-.003,.0034,.0034,0,m]];for(let p=0;p<=18;p++){let w=p/18;v.push([w*.078,r3(.0032,.0021,w**.6)*(1+.22*ea(0,w-.8)*5),.0024,-.0016*Ya(w*ja*.9)-.004*w*w,p%2?c:p%4?[.016,.11,.3]:m])}v.push([.08,3e-4,3e-4,-.004,m]),u(v,8);for(let p of[-1,1]){A([[p*.001,-.004,.078],[p*.0026,-.0042,.0865]],9e-4,m);for(let w of[0,1])r(i,p,w,.064,w?.0185:.015,[p*.003,.0062,w?-.005:-.015],s,w?-.1:.1)}}});function r(s,i,h,u,A,f,c,m){let d=c===ko?7:12,v=-1;for(let p=0;p<=d;p++){let w=p/d,b=A*(c===ko?Ya(ja*(.08+.88*w))**.7:Zr(1,.22+3.2*w)**.7*(1-ea(0,(w-.72)/.28)**2.2)**.5*(h?1-.25*w:.78+.22*w)),g=-m*u*w,E=[.38,-.62].map(I=>o(n,[f[0]+i*w*u,f[1]+.04*u*Ya(w*ja),f[2]+g-I*b],[0,1,0],[s,i*(1+h),w,c],[w*u,I*b,I>0?0:1]));v>=0&&n.index.push(v,v+1,E[0],v+1,E[1],E[0]),v=E[0]}}let a=s=>{let i=new ot;for(let[h,u,A]of[["position",3,s.pos],["normal",3,s.nor],["part",4,s.part],["ink",3,s.ink]])i.setAttribute(h,new De(A,u));return i.setIndex(s.index),i.boundingSphere=new Vt(new J,1e4),i};return{solid:a(t),clear:a(n)}}var A3=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,su=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,u3=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,d3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${su}
${u3}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),h3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${su}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function iu({scene:e,phone:t=!1}){let n=t?ru.light:ru.full,o=n.length,r=Array.from({length:o},()=>new vt),a=Array.from({length:o},()=>new vt),s={value:0},{solid:i,clear:h}=f3(n),u={flyAt:{value:r},flyHow:{value:a},flyClock:s},A=(v,p,w)=>{let b=new Ie(v,new Mt({uniforms:u,vertexShader:A3(o),fragmentShader:p,side:at,fog:!1,...w}));return b.frustumCulled=!1,b.visible=!1,b.matrixAutoUpdate=!1,e.add(b),b},f=A(i,d3,{}),c=A(h,h3,{transparent:!0,depthWrite:!1});f.name="insects",c.name="insect_wings",c.renderOrder=3;let m=v=>n.flatMap((p,w)=>(v==="butterfly"?p<6:p===v)?[w]:[]);function d(v,p,w,b,g,E,I,x,l=1){r[v].set(p,w,b,g),a[v].set(E,I,x,l)}return{mesh:f,wings:c,roll:n,of:m,pose:d,at:r,how:a,clock:s,held:!1,away:v=>{a[v].w=0},show(){f.visible=a.some(v=>v.w>0),c.visible=n.some((v,p)=>v>=ko&&a[p].w>0)}}}var m3=e=>Math.min(1,Math.max(0,e));function on(e){let t=m3(e);return t*t*(3-2*t)}function cu(e,t,n,o,r=.02){let a=n-r;if(!e||a<-.05||a>.055)return n;let s=(t-e.x0)/e.cw-.5,i=(o-e.z0)/e.ch-.5,h=Math.floor(s),u=Math.floor(i),A=e.N;if(h<2||h>=A-3||u<2||u>=A-3)return n;let f=s-h,c=i-u,m=0;for(let v=0,p=h-2+A*(u-2);v<6;v++,p+=A){let w=v===0?1-c:v===1?4-3*c:v===2?6-2*c:v===3?4+2*c:v===4?1+3*c:c,b=e.h;m+=w*((1-f)*b[p]+(4-3*f)*b[p+1]+(6-2*f)*b[p+2]+(4+2*f)*b[p+3]+(1+3*f)*b[p+4]+f*b[p+5])}let d=m/256-n;return n+Math.max(-.011,Math.min(.011,d))*on((.054-a)/.035)*on((a+.05)/.031)*on((.036-Math.abs(d))/.02)}function Ac(e,t){let n=Math.sqrt(Math.min((e-10.75)**2+(t-15.08)**2,(e+8.9)**2+(t+18.1)**2)),o=.57*Math.sin(.63*e+.42*t)+.43*Math.sin(1.37*t-.89*e+1.6);return 1-on((n-1.16)/1.81)*(1-.68*on((o-.22)/.69))}function lu(e,t){let n=on((t-13.55)/1.67),o=10.6-.29*on((t-11.45)/2.75)+.06*n;return Math.abs(e-o)-(.27+.13*n)}function fu(e,t){return Math.max(11.85-t,t-15.66,lu(e,t))}function p3(e,t){let n=e<10.45?1.7:4.4,o=on((t-12.2)/.9);return lu(e,t)+o*(.085*Math.sin(2.7*t+n)+.045*Math.sin(6.1*t+2.3*n))-.4*on((t-14.05)/1.05)}function Au(e,t){return on((t-11.65)/1.3)*on((15.7-t)/.45)*(1-on(p3(e,t)/.31))}function uu(e){return .02+.0027*Math.sin(.89*e)+.00125*Math.sin(1.53*e+.52)+55e-5*Math.sin(.49*e+2.2)}var pt={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},i0=`
const vec2 pierCentre=vec2(${pt.centre}), pierAxis=vec2(${pt.axis});
vec2 pierFrame(vec2 p){
  return vec2(dot(pierAxis,p),dot(vec2(-pierAxis.y,pierAxis.x),p));
}
vec2 pierFoot(vec2 q){
  float pair=step(1.26,abs(q.x));
  return vec2(abs(q.x)-${pt.end[0]}*pair,abs(q.y)-mix(${pt.middle},${pt.end[1]},pair));
}
float mooringFoot(vec2 q){
  return length((q-vec2(${pt.mooring}))*.76);
}
`,c0=i0+`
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
`,du=`
${c0}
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
`;var{sin:Oo,cos:Mr,PI:f0,min:g3,max:v3,abs:A0,hypot:hu,sqrt:pu}=Math,Xa=2*f0,x3=(e,t,n)=>e+(t-e)*n,uc=[36,52],zn=.02,u0=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],y3=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],w3=(e,t)=>{let n=e-pt.centre[0],o=t-pt.centre[1];return A0(n*pt.axis[0]+o*pt.axis[1])<5.5&&A0(o*pt.axis[0]-n*pt.axis[1])<2.4},mu=[-.72,-.17];function gu(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let r of u0){let a=[];for(let s=0;s<9e3&&a.length<r.pads;s++){let i=n()*Xa,h=r.r*pu(n()),u=r.at[0]+Mr(i)*h*1.25,A=r.at[1]+Oo(i)*h,f=n()*Xa,c=n(),m=e(u,A);if(m==null||m<mu[0]||m>mu[1]||y3.some(([v,p,w])=>hu(u-v,A-p)<w)||w3(u,A))continue;let d=.085+.085*c**1.3;a.some(v=>hu(v[0]-u,v[2]-A)<.98*(v[3]+d))||a.push([u,m,A,d,f,c])}o.push(...a)}return{pads:o}}function vu(e,{level:t,time:n},o=!1){let r=gu(e).pads,a=[],s=[],i=[],h=[],u=o?16:22,A=(v,p,w)=>(a.push(...v),s.push(p[0],p[1]),i.push(...w),a.length/3-1);for(let[v,,p,w,b,g]of r){let E=g>.82?.02:.004,I=[0,.5,.86,1],x=a.length/3;I.forEach((l,y)=>{for(let B=0;B<=u;B++){let C=b+.2+(Xa-.4)*B/u,M=1+.03*Oo(C*5+g*30)+.02*Oo(C*9),T=w*l*(y?M:0),R=y?1:0;A([v+Mr(C)*T*R,zn+.007+E*l**4*(1+.5*Oo(C*3+g*9))+.0025*l*l*Oo(C*4+g*20),p+Oo(C)*T*R],[v,p],[g*.9,(C-b)/Xa,l])}});for(let l=0;l<I.length-1;l++)for(let y=0;y<u;y++){let B=x+l*(u+1)+y;l&&h.push(B,B+1,B+u+1),h.push(B+1,B+u+2,B+u+1)}}let f=r.filter((v,p)=>p%4===1&&v[5]<.8);f.forEach(([v,,p,w,b,g],E)=>{let I=b+3,x=v+Mr(I)*w*1.05,l=p+Oo(I)*w*1.05,y=.07+.02*(g*7.3%1),B=E%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([M,T,R,_,S],Q)=>{for(let k=0;k<M;k++){let D=b+(k+Q*.37)/M*Xa,F=y*T,z=x3(1.35,R,B),L=Mr(D),H=Oo(D),G=a.length/3;for(let N=0;N<=3;N++)for(let P=-1;P<=1;P++){let O=N/3,K=_/.024*.3*y*Oo(f0*g3(1,.12+O*.8))**.8*(N===3?.1:1)*P,U=F*Oo(z)*O+F*.22*O*O-F*.16*(1-A0(P))*Oo(f0*O);A([x+L*(F*Mr(z)*O+.006)-H*K,zn+.012+.004*Q+U,l+H*(F*Mr(z)*O+.006)+L*K],[v,p],[S+g*.9,P,O])}for(let N=0;N<3;N++)for(let P=0;P<2;P++){let O=G+N*3+P;h.push(O,O+1,O+3,O+1,O+4,O+3)}}}),B===1)for(let M=0;M<14;M++){let T=M*2.4,R=.004+.016*pu(M/14),_=Mr(T),S=Oo(T),Q=zn+.03+.014*(1-M/20),k=a.length/3;A([x+_*R*.5-S*.002,zn+.018,l+S*R*.5+_*.002],[v,p],[3,0,0]),A([x+_*R*.5+S*.002,zn+.018,l+S*R*.5-_*.002],[v,p],[3,0,0]),A([x+_*R*1.3,Q,l+S*R*1.3],[v,p],[3,0,1]),h.push(k,k+1,k+2)}});let c=new ot;c.setAttribute("position",new De(a,3)),c.setAttribute("floats",new De(s,2)),c.setAttribute("made",new De(i,3)),c.setIndex(h),c.computeVertexNormals();{let v=c.attributes.normal;for(let p=0;p<v.count;p++)v.getY(p)<0&&v.setXYZ(p,-v.getX(p),-v.getY(p),-v.getZ(p))}let m=new ct({side:at});m.name="water_lilies",m.customProgramCacheKey=()=>"water-lilies",m.onBeforeCompile=v=>{Object.assign(v.uniforms,{lilyLevel:t,lilyTime:n}),v.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+v.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${zn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(zn-.05).toFixed(3)}, floats.y), smoothstep(${uc[0].toFixed(1)}, ${uc[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),v.fragmentShader=`varying vec3 vLily;
`+v.fragmentShader.replace("#include <color_fragment>",E3)};let d=new Ie(c,m);return d.name="water_lilies",d.userData.pads=r.length,d.userData.flowers=f.length,c.computeBoundingSphere(),d}var l0={toward:[-.866,-.5],run:1.02};function xu(e,{level:t},n=!1){let o=n?9:14,r=[],a=[],s=[];for(let[A,,f,c,m]of gu(e).pads){let d=v3(.03,zn-e(A,f)),v=d*l0.run;for(let[p,w,b,g,E,I]of[[-.012,-.008,1.02,1.2,0,.34],[l0.toward[0]*v,l0.toward[1]*v,.84,1.1+.35*d,d/1.33,.52*Math.exp(-d*.9)]]){let x=r.length/3,l=A+p,y=f+w,B=(C,M,T)=>{r.push(l+Mr(M)*c*C,zn+.0035,y+Oo(M)*c*C),a.push(E,T)};B(0,0,I);for(let[C,M]of[[b*.82,I],[b*g,0]])for(let T=0;T<o;T++)B(C,m+T/o*Xa,M);for(let C=0;C<o;C++){let M=x+1+C,T=x+1+(C+1)%o;s.push(x,T,M,M,T,M+o,T,T+o,M+o)}}}let i=new ot;i.setAttribute("position",new De(r,3)),i.setAttribute("shade",new De(a,2)),i.setIndex(s),i.computeBoundingSphere();let h=new Mt({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:at,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${zn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(uc[0]*.7).toFixed(1)}, ${uc[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),u=new Ie(i,h);return u.name="lily_shade",u.renderOrder=2,u}var E3=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var or=.02,d0=new J(14,0,0),$a={c:new J(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function yu(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Za=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function dc(e,t={},{side:n=at,blending:o=iA}={}){return new Mt({uniforms:{uColor:{value:new it},uColor2:{value:new it},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function wu({scene:e,camera:t,groundY:n,still:o=!1,lightTier:r=!1,seed:a=Math.random()*1e9|0}){let s=yu(a),i=(X,j)=>X+(j-X)*s(),h=0,u=new J,A=new J;function f(X,j,ie=.7){t.getWorldDirection(u),u.y=0,u.lengthSq()<1e-6&&u.set(0,0,-1),u.normalize();let we=Math.atan2(u.x,u.z)+(s()-.5)*ie,Ee=i(X,j);return new J(t.position.x+Math.sin(we)*Ee,0,t.position.z+Math.cos(we)*Ee)}let c=iu({scene:e,phone:r}),m=c.of("butterfly").map(X=>({id:X,ph:s()*10,pos:new J,vel:new J,goal:null,rest:0,h:.85,yaw:s()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),d=[],v={x0:-14,x1:38,z0:-20,z1:18},p=()=>!1;function w(X,j,ie){for(let we=0;we<30;we++){let Ee=X?new J(X.x+i(-ie,ie),0,X.z+i(-ie,ie)):new J(i(v.x0,v.x1),0,i(v.z0,v.z1));if(!(X&&Math.hypot(Ee.x-X.x,Ee.z-X.z)<j)&&n(Ee.x,Ee.z)>.25&&!p(Ee.x,Ee.z))return Ee}return null}let b=!1,g=!1,E=i(15,35);function I(X){let j=m[0],ie=X?new J(X.x,0,X.z):w(f(5,8,.3),0,1.5);return ie?(j.pos.set(ie.x,n(ie.x,ie.z)+j.h,ie.z),j.goal=w(ie,1,3),g=!0,!0):!1}let x=(X,j)=>(X[0]-j[0])**2+(X[1]-j[1])**2+(X[2]-j[2])**2;function l(X,j){let ie=d.filter(we=>we[3]>1&&!m.some(Ee=>Ee!==X&&Ee.perch&&x(Ee.perch,we)<.06));return ie.length?(X.perch=j||ie[Math.floor(s()*ie.length)],X.sat=0,X.stay=i(9,26),!0):!1}function y(X,j,ie,we){let Ee=X.perch,Ge=A.set(Ee[0]-X.pos.x,0,Ee[2]-X.pos.z),Xe=Ge.length(),At=Ee[1]+.012;if(X.sat){X.sat+=j,X.pos.lerp(A.set(Ee[0],At,Ee[2]),Math.min(1,j*5));let Tt=.16+1.3*Za(-.1,.75,Math.sin(ie*.55)+.35*Math.sin(ie*1.9));X.open+=(Tt-X.open)*Math.min(1,j*3.2),(X.sat>X.stay||t.position.distanceToSquared(X.pos)<.12)&&(X.perch=null,X.rest=0,X.goal=w(X.pos,2,6)||w()||X.goal,X.vel.set(0,0,.6))}else{let Tt=Math.min(1.1,.25+Xe*.9),Mo=Math.atan2(Ge.z,Ge.x)+Math.min(1,Xe)*(.8*Math.sin(ie*.9)+.5*Math.sin(ie*2.3));X.vel.lerp(A.set(Math.cos(Mo)*Tt,0,Math.sin(Mo)*Tt),Math.min(1,j*4)),Xe<.25?(X.pos.x+=(Ee[0]-X.pos.x)*Math.min(1,j*3.5),X.pos.z+=(Ee[2]-X.pos.z)*Math.min(1,j*3.5)):X.pos.addScaledVector(X.vel,j);let zt=At+Math.min(.7,Xe*.6)+.06*Math.sin(ie*3.1)*Math.min(1,Xe);X.pos.y+=(zt-X.pos.y)*Math.min(1,j*3),X.vel.lengthSq()>1e-4&&Xe>.12&&(X.yaw=Math.atan2(-X.vel.x,-X.vel.z)),X.open=.22+1.02*(.5+.5*Math.sin(ie*24)),Xe<.02&&Math.abs(At-X.pos.y)<.02&&(X.sat=.001)}c.pose(X.id,X.pos.x,X.pos.y,X.pos.z,X.yaw,.03*Math.sin(ie*1.3),X.sat?.22:.1,X.open,we)}let B=c.of(ko).map(X=>({id:X,from:null,to:null,t0:0,fly:1,hold:1,ph:s()*9,yaw:0}));function C(X){let j=X.to||d[Math.floor(s()*d.length)],ie=null;for(let we=0;we<14;we++){let Ee=d[Math.floor(s()*d.length)],Ge=x(Ee,j);Ge>.004&&!B.some(Xe=>Xe.to===Ee)&&(!ie||Ge<x(ie,j)&&s()<.85)&&(ie=Ee)}X.from=j,X.to=ie||j,X.t0=h,X.fly=.7+Math.sqrt(x(X.from,X.to))/.85,X.hold=i(1.2,5)}function M(){if(!d.length||o&&!T){B.forEach(X=>c.away(X.id));return}for(let X of B){(!X.to||h-X.t0>X.fly+X.hold)&&C(X);let j=Math.min(1,(h-X.t0)/X.fly),ie=Za(0,1,j),we=Math.sin(j*Math.PI),Ee=h*1.7+X.ph,Ge=[0,1,2].map(Tt=>X.to[Tt]-X.from[Tt]),Xe=j>=1,At=Xe?.9*Math.sin(Ee*.8):0;if(j<.85&&Ge[0]*Ge[0]+Ge[2]*Ge[2]>1e-4){let Tt=Math.atan2(-Ge[0],-Ge[2]);X.yaw+=Math.atan2(Math.sin(Tt-X.yaw),Math.cos(Tt-X.yaw))*.12}c.pose(X.id,X.from[0]+Ge[0]*ie+.05*we*Math.sin(Ee*3.1),X.from[1]+Ge[1]*ie+.012+we*(.07+.05*Math.sin(Ee*2.3)),X.from[2]+Ge[2]*ie+.05*we*Math.cos(Ee*2.7),X.yaw+At,.1*we*Math.sin(Ee*3.1),Xe?.35+.08*Math.sin(Ee*4):-.12,Xe?0:1)}}let T=!1;function R(X){if(b||(b=!0,m.forEach(j=>{let ie=w();ie&&(j.pos.set(ie.x,n(ie.x,ie.z)+.85,ie.z),j.goal=w(ie,2,8))})),o&&!g){m.forEach(j=>c.away(j.id));return}if(!o&&h>=E){let j=m[Math.floor(s()*m.length)],ie=w(f(4,9,.5),0,1.5);ie&&(j.goal=ie),E=h+i(30,70)}m.forEach((j,ie)=>{if(!j.goal)return;let we=h+j.ph,Ee=!o||j===m[0]||j.stay>1e5?1:0;if(j.perch){y(j,X,we,Ee);return}let Ge=A.set(j.goal.x-j.pos.x,0,j.goal.z-j.pos.z),Xe=Ge.length();if(Xe<.6&&(j.rest+=X,j.rest>i(.5,3))){if(d.length&&s()<.3&&l(j))return;j.goal=s()<.75?w(j.pos,2,7)||j.goal:w()||j.goal,j.rest=0}let At=Math.atan2(Ge.z,Ge.x)+1.1*Math.sin(we*.9)+.6*Math.sin(we*2.3+ie),Tt=(Xe<.6?.35:1.1)*(.75+.35*Math.sin(we*3.1));if(j.vel.lerp(new J(Math.cos(At)*Tt,0,Math.sin(At)*Tt),Math.min(1,X*3)),p(j.pos.x,j.pos.z)){let jt=w();jt&&(j.pos.set(jt.x,n(jt.x,jt.z)+j.h,jt.z),j.goal=w(jt,2,8)||jt)}else p(j.pos.x+j.vel.x*X,j.pos.z+j.vel.z*X)?(j.vel.multiplyScalar(-.6),j.goal=w(j.pos,2,7)||w()||j.goal):j.pos.addScaledVector(j.vel,X);p(j.goal.x,j.goal.z)&&(j.goal=w(j.pos,2,7)||w()||j.goal);let Mo=Math.sin(we*24)*(Math.sin(we*.7+ie)>-.55?1:.12),zt=n(j.pos.x,j.pos.z);!(zt>.1)&&j.goal&&(j.goal=w(j.pos,0,4)||w()),j.pos.y+=(Math.max(zt,.02)+j.h+.3*Math.sin(we*.8+ie)+.08*Mo-j.pos.y)*Math.min(1,X*4),j.vel.lengthSq()>1e-6&&(j.yaw=Math.atan2(-j.vel.x,-j.vel.z)),j.open=.22+1.02*(.5+.5*Mo),c.pose(j.id,j.pos.x,j.pos.y,j.pos.z,j.yaw,.15*Math.sin(we*1.7),.12,j.open,Ee)})}let _=c.of(Ja).map(X=>({id:X,pos:new J,yaw:0,from:new J,to:new J,t0:0,hold:0})),S=null,Q=i(8,18);function k(){t.getWorldDirection(u);let X=u0.filter(({at:[j,ie]})=>{let we=j-t.position.x,Ee=ie-t.position.z,Ge=Math.hypot(we,Ee);return Ge>2&&Ge<24&&(we*u.x+Ee*u.z)/Ge>.3});if(X.length){let{at:[j,ie]}=X[Math.floor(s()*X.length)];return new J(j,or,ie)}for(let j=0;j<24;j++){let ie=f(3,16,1.1),we=n(ie.x,ie.z);if(we>-.25&&we<.18)return ie.y=Math.max(we,or),ie}return null}function D(X){let j=X||k();if(!j)return!1;let ie=s()<.6?1:2;return S={t0:h,dur:i(26,48),c:j,n:ie},_.forEach((we,Ee)=>{we.from.set(j.x+i(-1,1),j.y+i(.9,1.4),j.z+i(-1,1)),we.to.copy(we.from),we.t0=h,we.hold=i(.6,2),we.pos.copy(we.from),Ee>=ie&&c.away(we.id)}),!0}function F(){if(!S){!o&&h>=Q&&!D()&&(Q=h+10);return}let X=h-S.t0;if(X>S.dur){S=null,_.forEach(j=>c.away(j.id)),Q=h+i(14,40);return}_.forEach((j,ie)=>{if(ie>=S.n)return;let we=(h-j.t0)/.45;if(we>=1&&h-j.t0>.45+j.hold){j.from.copy(j.pos);let At=S.c;j.to.set(At.x+i(-2.2,2.2),0,At.z+i(-2.2,2.2)),j.to.y=Math.max(n(j.to.x,j.to.z),or)+i(.85,1.5),X>S.dur-2&&(j.to.y+=6),j.t0=h,j.hold=i(.5,2.2)}let Ee=Za(0,1,Math.min(1,we));j.pos.lerpVectors(j.from,j.to,Ee),j.pos.y+=.02*Math.sin(h*7+ie);let Ge=j.to.clone().sub(j.from);if(Ge.lengthSq()>1e-6){let At=Math.atan2(-Ge.x,-Ge.z);j.yaw+=Math.atan2(Math.sin(At-j.yaw),Math.cos(At-j.yaw))*.2}let Xe=we>0&&we<1?Math.sin(we*Math.PI):0;c.pose(j.id,j.pos.x,j.pos.y,j.pos.z,j.yaw,.12*Math.sin(h*2.1+ie)*(1-Xe),-.3*Xe,1,Math.max(0,Math.min(1,X/.8,(S.dur-X)/.8)))})}let z=ou({scene:e,camera:t,rand:s}),L=i(4,7),H=new uo,G=new Ze,N=new J(10,or+.4,0),P=(X,j)=>{let ie=n(X,j);return ie===0||ie<-.2},O=[0,1,2,3,4,5,6,7].map(X=>[7*Math.cos(X*Math.PI/4),7*Math.sin(X*Math.PI/4)]),K=[10.75,15.08],U=X=>P(X.x,X.z)&&Math.hypot(X.x-K[0],X.z-K[1])>20&&O.every(([j,ie])=>n(X.x+j,X.z+ie)<.05),q=X=>[0,1,2,3,4,5,6,7].some(j=>{let ie=j*Math.PI/4;return[11,16,21].some(we=>n(X.x+Math.cos(ie)*we,X.z+Math.sin(ie)*we)>.05)});function W(){for(let X=0;X<80;X++){let j=new J(i(-40,62),or+.4,i(-38,48)),ie=j.distanceTo(t.position);if(H.containsPoint(j)&&ie>8&&ie<N.distanceTo(t.position)+4&&U(j)&&q(j))return j}for(let X=0;X<24;X++){let j=f(12,40,.8);if(U(j))return j}return null}function V(X){t.updateMatrixWorld(),G.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),H.setFromProjectionMatrix(G);let j=X||W();if(!j)return!1;let ie=s()<.35?1:s()<.55?2:3,we=[j];for(let Ee=1;Ee<ie;Ee++)we.push(s()<.45?we[Ee-1]:W()||we[Ee-1]);return z.school(we)}let oe=!1;function te(X){if(oe=X,X)for(let j of[...z.fishes,...Object.values(z.parts).flat().map(ie=>ie.mesh)])j&&(j.visible=!1)}function se(X){oe||(z.update(X),!z.active&&!o&&h>=L&&(L=h+(V()?i(12,22):2)))}let $=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,ee=Array.from({length:5},()=>{let X=dc($),j=new Ie(new No(.13,.21),X);return j.visible=!1,e.add(j),{l:j,m:X,st:null}}),Z=i(4,10);function he(X){let j=ee.find(Ge=>!Ge.st);if(!j)return;let ie=i(0,Math.PI*2),we=$a.r*Math.sqrt(s()),Ee=X||new J($a.c.x+Math.cos(ie)*we,i($a.y0,$a.y1),$a.c.z+Math.sin(ie)*we);j.st={t0:h,p0:Ee.clone(),fall:i(.55,.85),sway:i(.25,.5),per:i(1.3,2.2),ph:i(0,6),spin:i(2,5),drift:new ze(i(.15,.45),i(-.15,.15)),landed:-1},j.m.uniforms.uColor.value.set(s()<.6?"#7d9a3c":s()<.5?"#b7a640":"#a7863a"),j.l.visible=!0,j.l.position.copy(Ee)}function fe(){!o&&h>=Z&&(t.position.distanceTo($a.c)<70&&he(),Z=h+i(6,16)),ee.forEach(X=>{let j=X.st;if(!j)return;let ie=h-j.t0;if(j.landed<0){let we=j.p0.y-j.fall*ie,Ee=j.p0.x+j.drift.x*ie+j.sway*Math.sin(ie*6.283/j.per+j.ph),Ge=j.p0.z+j.drift.y*ie+j.sway*.6*Math.cos(ie*6.283/j.per+j.ph),Xe=n(Ee,Ge)+.03;X.l.position.set(Ee,Math.max(we,Xe),Ge),X.l.rotation.set(ie*j.spin,ie*j.spin*.7+j.ph,.9*Math.sin(ie*6.283/j.per+j.ph)),we<=Xe&&(j.landed=h,X.l.rotation.set(-Math.PI/2+i(-.3,.3),0,i(0,6)))}else{let we=(h-j.landed)/6;X.m.uniforms.uAlpha.value=1-Za(.5,1,we),we>1&&(X.st=null,X.l.visible=!1,X.m.uniforms.uAlpha.value=1)}})}let ue=1.45;function ge(){let X=[],j=[],ie=[],we=[],Ee=[],Ge=rt=>new it(rt),Xe=Ge("#f3f4f2"),At=Ge("#a4adb5"),Tt=Ge("#e9bd3c"),Mo=Ge("#1c1c1c");function zt(rt,Wt,Ro,to){return X.push(rt[0],rt[1],rt[2]),j.push(Wt.r,Wt.g,Wt.b),ie.push(Ro),we.push(to[0],to[1],to[2]),X.length/3-1}function Ao(rt,Wt,Ro,to,Jt,wr,Qn=12,Pr=10,_l=0){let lg=X.length/3;for(let Gr=0;Gr<=Pr;Gr++){let Qa=Gr/Pr*Math.PI,qn=Math.cos(Qa),ka=Math.sin(Qa);for(let zl=0;zl<=Qn;zl++){let oA=zl/Qn*Math.PI*2,Ll=ka*Math.cos(oA),Fl=ka*Math.sin(oA),fg=typeof wr=="function"?wr(Ll,Fl,qn):wr,nA=1-_l*Math.max(0,-qn);zt([Ll*to*nA,Wt+Fl*Jt*nA,rt+qn*Ro],fg,-9,[Ll/to,Fl/Jt,qn/Ro].map((Ag,Ry,ug)=>Ag/Math.hypot(...ug)))}}for(let Gr=0;Gr<Pr;Gr++)for(let Qa=0;Qa<Qn;Qa++){let qn=lg+Gr*(Qn+1)+Qa,ka=qn+Qn+1;Ee.push(qn,ka,qn+1,qn+1,ka,ka+1)}}Ao(0,0,.26,.062,.06,(rt,Wt)=>Wt>.35&&Math.abs(rt)<.85?At:Xe,12,10,.45),Ao(.265,.04,.06,.042,.045,(rt,Wt,Ro)=>Ro>.2&&Wt>.25&&Math.abs(rt)>.55&&Math.abs(rt)<.85?Mo:Xe,8,6),Ao(.345,.03,.05,.012,.016,Tt,6,5);{let rt=X.length/3,Wt=[0,1,0];zt([0,.012,-.18],Xe,-9,Wt),zt([-.065,.006,-.33],Xe,-9,Wt),zt([.065,.006,-.33],Xe,-9,Wt),zt([0,.006,-.315],Xe,-9,Wt),Ee.push(rt,rt+1,rt+3,rt,rt+3,rt+2)}let jt=ue/2,Zo=.36,Dl=rt=>rt<Zo?.06+.04*rt/Zo:.1-.62*(rt-Zo),cg=rt=>rt<Zo?-.12+.005*rt/Zo:-.115-.3*(rt-Zo);for(let rt of[1,-1]){let Wt=X.length/3,Ro=14;for(let to=0;to<=Ro;to++){let Jt=.05+(jt-.05)*to/Ro,wr=Dl(Jt),Qn=cg(Jt),Pr=Math.max(0,(Jt-(jt-.16))/.16),_l=Qn+(wr-Qn)*Math.pow(Pr,1.5)*.92;zt([rt*Jt,.03,wr],Xe,rt*Jt,[0,1,0]),zt([rt*Jt,.03,_l],Xe,rt*Jt,[0,1,0])}for(let to=0;to<Ro;to++){let Jt=Wt+2*to;Ee.push(Jt,Jt+1,Jt+2,Jt+1,Jt+3,Jt+2)}}for(let rt=0;rt<Ee.length;rt+=3){let[Wt,Ro,to]=[Ee[rt],Ee[rt+1],Ee[rt+2]];if(ie[Wt]===-9)continue;let Jt=X[Ro*3]-X[Wt*3],wr=X[Ro*3+2]-X[Wt*3+2],Qn=X[to*3]-X[Wt*3],Pr=X[to*3+2]-X[Wt*3+2];wr*Qn-Jt*Pr<0&&(Ee[rt+1]=to,Ee[rt+2]=Ro)}let Nr=new ot;return Nr.setAttribute("position",new De(X,3)),Nr.setAttribute("color",new De(j,3)),Nr.setAttribute("span",new De(ie,1)),Nr.setAttribute("normal",new De(we,3)),Nr.setIndex(Ee),Nr.boundingSphere=new Vt(new J,1),Nr}let me=`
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
    }`,Ce=`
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
    }`,ke=ge(),Se=5,ce=new Mt({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new J(.84,.24,.485).normalize()}},vertexShader:me,fragmentShader:Ce,side:at,fog:!1}),pe=new Ut;pe.visible=!1,e.add(pe);let re=Array.from({length:Se},()=>{let X=ce.clone(),j=new Ie(ke,X);return j.frustumCulled=!1,pe.add(j),{g:j,m:X,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:s()*6.28}}),ae=null,be=i(6,12),Re=new J,Te=new J,He=new J,ne=new J,ye=new J,Ae=new J,Me=new Ze,Y=new J(0,1,0),le=new oo,Be=new J(0,0,1);function _e(){t.getWorldDirection(u),u.y=0,u.lengthSq()<1e-6&&u.set(0,0,-1),u.normalize();let X=d0.clone().sub(t.position).setY(0);X.lengthSq()<1&&X.copy(u),X.normalize();let j=new J(-X.z,0,X.x),ie=d0.clone().addScaledVector(X,i(80,110)).addScaledVector(j,i(-5,15)).setY(0),we=s()<.35,Ee=d0.clone().addScaledVector(j,we?i(2,16):i(24,34)).addScaledVector(X,i(-8,8)).setY(0),Ge=2+Math.floor(s()*(Se-2)),Xe=ie.distanceTo(Ee),At=j.clone().multiplyScalar(.12).addScaledVector(X,-1).normalize(),Tt=i(3.4,4.4),Mo=i(5,9);ae={t0:h,n:Ge,from:ie,mid:Ee,L1:Xe,on:At,speed:Tt,hold:Mo,h0:i(12,16),h1:i(9,13),dur:Mo+3+(Xe+60)/Tt},re.forEach((zt,Ao)=>{zt.g.visible=Ao<Ge,zt.r=i(5,10),zt.w=(s()<.75?1:-1)*i(6.5,8.5)/zt.r,zt.ph=i(0,6.28),zt.y=i(-2,2),zt.bout=h+i(0,6),zt.boutLen=i(1.6,3.2),zt.off=[i(-6,6),i(-6,6)]}),pe.visible=!0}function Qe(X,j,ie){let we=j-ae.hold,Ee=.3*j+(we<=0?0:we<6?ae.speed*we*we/12:ae.speed*(we-3)),Ge=Ee<ae.L1?ae.from.clone().lerp(ae.mid,Ee/ae.L1):ae.mid.clone().addScaledVector(ae.on,Ee-ae.L1),Xe=Math.min(1,Ee/ae.L1),At=ae.h0+(ae.h1-ae.h0)*Xe*Xe*(3-2*Xe),Tt=X.ph+X.w*j;return ie.set(Ge.x+X.off[0]+X.r*Math.cos(Tt),At+X.y+.8*Math.sin(j*.4+X.ph),Ge.z+X.off[1]+X.r*Math.sin(Tt))}function nt(){if(!ae)if(!o&&h>=be)_e();else return;let X=h-ae.t0;if(X>ae.dur){ae=null,pe.visible=!1,be=h+i(25,50);return}for(let j=0;j<ae.n;j++){let ie=re[j];Qe(ie,X,ie.g.position),Qe(ie,X-.1,Re),Qe(ie,X+.1,Te),Ae.subVectors(Te,Re).multiplyScalar(5),He.copy(Te).add(Re).addScaledVector(ie.g.position,-2).multiplyScalar(100),Me.lookAt(Ae,ye,Y),ie.g.quaternion.setFromRotationMatrix(Me),ne.setFromMatrixColumn(Me,0),ie.g.quaternion.multiply(le.setFromAxisAngle(Be,-Math.atan2(He.dot(ne),9.8))),ie.g.scale.setScalar(Math.min(1.5,Math.max(1,ie.g.position.distanceTo(t.position)/90))),h>ie.bout+ie.boutLen&&(ie.bout=h+i(3,9),ie.boutLen=i(1.4,3));let we=Za(ie.bout,ie.bout+.3,h)*(1-Za(ie.bout+ie.boutLen-.3,ie.bout+ie.boutLen,h)),Ee=(h-ie.bout)*2.6*6.283+ie.flapPh,Ge=Math.sin(Ee);ie.m.uniforms.uArm.value=.13+.03*Math.sin(h*.7+j)+we*.48*Ge,ie.m.uniforms.uHand.value=-.22+we*(.3*Math.sin(Ee-.7)-.05)}}let Ne=new Ut,et=new Mt({uniforms:{uSun:{value:new J(.84,.24,.48).normalize()}},vertexShader:"varying vec3 vN, vV; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 uSun; varying vec3 vN, vV;
      void main(){ vec3 n = normalize(vN); float f = pow(1. - abs(dot(n, vV)), 2.);
        float spec = pow(max(dot(reflect(-uSun, n), vV), 0.), 40.);
        vec3 c = mix(vec3(.18, .36, .26), vec3(.55, .78, .62), f) + vec3(1., .97, .9) * spec * 1.4;
        gl_FragColor = vec4(c, .55 + .4 * f + spec);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1}),dt=new Ie(new Xt(.038,.04,.17,14,1,!1),et),ft=new Ie(new Xt(.016,.038,.045,14,1,!0),et);ft.position.y=.1075;let de=new Ie(new Xt(.015,.016,.05,12,1,!0),et);de.position.y=.155;let qe=new Ie(new Xt(.0135,.0125,.03,10),new ct({color:"#9a7350"}));qe.position.y=.185;let We=new Ie(new Xt(.018,.018,.12,10),new ct({color:"#e8dcc0"}));We.position.y=0;let ht=new Ie(new Xt(.0195,.0195,.008,10),new ct({color:"#a8423a"})),tt=new Ut;tt.add(We,ht,dt,ft,de,qe),tt.rotation.z=Math.PI/2-.12,Ne.add(tt);let St=dc(`
    vec2 q = abs(p - .5) * 2.;
    float s = max(1. - smoothstep(.0, .08, q.y) * 1. - q.x, 0.) + max(1. - smoothstep(.0, .08, q.x) - q.y, 0.);
    o.a = clamp(s + (1. - smoothstep(.0, .35, length(q))) * .8, 0., 1.);
    o.rgb = vec3(1., .98, .9);`,{},{blending:cA}),Pt=new Ie(new No(.4,.4),St);Pt.visible=!1,Ne.scale.setScalar(2.6),e.add(Ne,Pt),Ne.visible=!1;let gt=0,It=`
    vec2 q = (p - .5) * 2.; float r = length(q * vec2(1., 2.6));
    float body = 1. - smoothstep(.30, .46, r);
    o.a = body * .34 * uAlpha; o.rgb = vec3(.10, .20, .17);`,$o=`
    vec2 q = (p - .5) * 2.; float r = length(q), an = atan(q.y, q.x);
    float rr = r + .006 * sin(an * 3. + uColor2.r * 30.) + .004 * sin(an * 5. - uColor2.r * 11.);
    float crest = exp(-pow((rr - .80) / .03, 2.)), trough = exp(-pow((rr - .73) / .04, 2.));
    o.a = (crest * .15 + trough * .12) * uAlpha * (1. - smoothstep(.92, 1., r));
    o.rgb = mix(vec3(.24, .31, .35), vec3(.86, .90, .92), crest / max(crest + trough, .001));`,qt=[0,1].map(()=>{let X=dc($o);X.uniforms.uColor2.value.setRGB(s(),0,0);let j=new Ie(new No(1,1).rotateX(-Math.PI/2),X);return j.visible=!1,e.add(j),{r:j,m:X}}),po=dc(It),ln=new Ie(new No(2.2,2.2).rotateX(-Math.PI/2),po);ln.visible=!1,e.add(ln);let go=null,Lo=0,Ma=i(5,10),Ra=[-1e9,-1e9],Hr=[new ze,new ze];function Qi(X){go=X,z.setRipples(X)}let Ms=new J(35,or,23);function Rs(X){if(o||(gt+=X),o&&!Ne.userData.shown){Ne.visible=!1,Pt.visible=!1,ln.visible=!1,qt.forEach(Ao=>{Ao.r.visible=!1});return}let j=gt*.004,ie=Ms.x+2*Math.sin(j*6.283)+.6*Math.sin(j*17.1),we=Ms.z+1.2*Math.sin(j*12.566+.7)+.4*Math.cos(j*23.3),Ee=2*6.283*Math.cos(j*6.283),Ge=1.2*12.566*Math.cos(j*12.566+.7);Ne.visible=!0;let Xe=2*Math.PI/5.2,At=2*Math.PI/2.3,Tt=2*Math.PI/3.7;if(Ne.position.set(ie,or+.005+.01*Math.sin(h*Xe)+.003*Math.sin(h*At+1),we),Ne.rotation.set(.012*Math.sin(h*Xe+1.4),Math.atan2(-Ge,Ee)+.6*Math.sin(h*.05),.03*Math.sin(h*Tt+.5)),ln.visible=!0,ln.position.set(ie,or+.006,we),ln.rotation.y=Ne.rotation.y,po.uniforms.uAlpha.value=1,h>=Ma&&(Lo=1-Lo,Ra[Lo]=h,Ma=h+i(7,14),Hr[Lo].set(ie,we),go&&go[4+Lo].set(ie,we,.5,.25)),go)for(let Ao of[0,1]){let jt=h-Ra[Ao];jt>4?go[4+Ao].w=0:go[4+Ao].z=.5+jt}for(let Ao of[0,1]){let jt=h-Ra[Ao],Zo=qt[Ao];if(Zo.r.visible=jt>=0&&jt<4,Zo.r.visible){let Dl=.45+.42*jt;Zo.r.position.set(Hr[Ao].x,or+.005,Hr[Ao].y),Zo.r.scale.setScalar(Dl/.8*2),Zo.m.uniforms.uAlpha.value=.6*Math.min(1,jt*3)*(1-jt/4)}}let Mo=Math.max(0,Math.sin(h*.9))**24,zt=t.position.distanceTo(Ne.position);Pt.visible=Mo>.02&&zt<160,Pt.visible&&(Pt.position.copy(Ne.position).y+=.13,Pt.quaternion.copy(t.quaternion),Pt.scale.setScalar((.6+.4*Mo)*Math.max(1,zt/25)),St.uniforms.uAlpha.value=Mo)}let Rn=null,Qs=!1;function ks(){let X=t.position,j=(!o||Qs)&&!oe&&X.x>6&&X.x<39&&X.y<9&&Math.abs(X.z)<18;if(!Rn&&j){let ie=yu(361),we=[];for(let Ge=0;Ge<(r?44:92);Ge++){let Xe=12+17*ie(),At=15*ie()-8,Tt=n(Xe,At);Tt>.2&&we.push(Xe,Tt+.33,At)}if(!we.length)return;let Ee=new ot;Ee.setAttribute("position",new De(we,3)),Ee.computeBoundingSphere(),Ee.boundingSphere.radius+=2.5,Rn=new HA(Ee,new Mt({uniforms:{seconds:{value:h}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),Rn.name="meadow_seeds",e.add(Rn)}Rn&&(Rn.visible=j,Rn.material.uniforms.seconds.value=h)}function Ts(X){c.held||(c.clock.value=h%512,R(X),M(),F(),c.show())}function ki(X){o||(h+=X),ks(),Ts(X),se(o?0:X),fe(),nt(),Rs(X)}function Ti(X,j){X==="seeds"?(Qs=!0,ks()):X==="butterflies"?I(j&&new J(...j)):X==="bees"?T=!0:X==="settle"?m.forEach((ie,we)=>{let Ee=d.filter(Ge=>Ge[3]>1)[we*9+3];Ee&&(g=!0,ie.goal=new J(...Ee),ie.pos.set(Ee[0],Ee[1]+.012,Ee[2]),ie.yaw=we*2.1,l(ie,Ee),ie.sat=.001,ie.stay=1e6,ie.pos.y=Ee[1])}):X==="dragonflies"?D(j&&new J(...j)):X==="fish"?V(j&&new J(...j)):X==="leaf"?he(j&&new J(...j)):X==="flock"?_e():X==="bottle"&&(Ne.userData.shown=!0,j&&(gt=j[0]*250))}function Di(X){h+=X,ks(),Ts(X),se(X),fe(),nt(),Rs(0)}return{update:ki,show:Ti,step:Di,setRipples:Qi,setQuiet:te,setKeepOut(X){p=X},setPerches(X){d=X},insects:c,get t(){return h},leap:z,parts:{flies:m,darters:_,bees:B,fish:z.fish,leaves:ee,flock:pe,bottle:Ne},get bottleAt(){return Ne.position.toArray().map(X=>+X.toFixed(2))}}}var un={at:[-3.785,10.4,-1.965],puffs:44,rise:4.3,drift:7.5,near:44,far:72,life:17},ta=e=>e.toFixed(3),b3=`attribute vec2 how; uniform vec3 uFlow; uniform float uClock; varying vec2 vAt, vSun; varying vec3 vOwn;
void main() {
  float turn = uClock / ${ta(un.life)} + how.x, p = fract(turn), born = floor(turn) * 7.31 + how.y * 13.7, s = (exp(2.1 * p) - 1.) / ${ta(Math.exp(2.1)-1)}, a = uClock - p * ${ta(un.life)};

  vec2 way = uFlow.xy, across = vec2(-way.y, way.x);
  float up = ${ta(un.rise)} * (1. - exp(-2.1 * s)) / ${ta(1-Math.exp(-2.1))} * mix(1.25, 1., min(uFlow.z, 1.4)), off = ${ta(un.drift)} * uFlow.z * pow(s, 1.55), sway = s * (.62 * sin(a * .61) + .28 * sin(a * 1.13 + 1.7)), r = mix(.17, 1.02, pow(s, .74));
  vec3 c = vec3(${un.at.map(ta).join(", ")}) + vec3(way.x, 0., way.y) * (off + .30 * sway) + vec3(across.x, 0., across.y) * sway + vec3(0., up + .30 * s * sin(a * .47 + .6), 0.);
  vec4 e = viewMatrix * vec4(c, 1.); e.xy += position.xy * r; vAt = position.xy; vOwn = vec3(s, born, smoothstep(0., .05, p) * (1. - smoothstep(.34, .98, p)));
  vSun = (viewMatrix * vec4(.840, .242, .485, 0.)).xy; gl_Position = projectionMatrix * e;
}`,B3=`uniform float uShow; varying vec2 vAt, vSun; varying vec3 vOwn;
float sHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float sNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(sHash(i), sHash(i + vec2(1., 0.)), u.x), mix(sHash(i + vec2(0., 1.)), sHash(i + 1.), u.x), u.y); }
void main() {
  float d = length(vAt); if (d > 1.) discard;
  float n = sNoise(vAt * 1.5 + vOwn.y * vec2(3.1, 1.7) + 40.), torn = smoothstep(.05, .75, vOwn.x), a = 1. - smoothstep(.15, 1., d + (n - .5) * .9 * torn);
  a *= mix(1., smoothstep(.25, .75, n), .75 * torn) * (1. - smoothstep(.8, 1., d)) * vOwn.z * uShow * .32; if (a < .004) discard;
  gl_FragColor = vec4(mix(vec3(.50, .42, .47), vec3(1.02, .87, .68), smoothstep(-.60, .60, dot(vAt, vSun) + (n - .5) * .5)), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function I3(e=un.puffs){let t=[],n=[],o=[];for(let a=0;a<e;a++){let s=a*4;t.push(-1,-1,0,1,-1,0,1,1,0,-1,1,0);for(let i=0;i<4;i++)n.push(a/e,a*.618%1);o.push(s,s+1,s+2,s,s+2,s+3)}let r=new ot;return r.setAttribute("position",new De(t,3)),r.setAttribute("how",new De(n,2)),r.setIndex(o),r}function Eu({scene:e,camera:t,wind:n,still:o=!1}){let r={uFlow:{value:new J(.92,.39,1)},uClock:{value:40},uShow:{value:0}},a=new J(...un.at),s=un.life*300,i=new Ie(I3(),new Mt({uniforms:r,vertexShader:b3,fragmentShader:B3,transparent:!0,depthWrite:!1,fog:!1}));i.name="chimney smoke",i.frustumCulled=!1,i.renderOrder=2,i.visible=!1,e.add(i);let h=r.uFlow.value,u={mesh:i,still:o,update:f},A=1;return u;function f(c){let m=t.position.distanceTo(a),d=u.still?0:1-Math.min(1,Math.max(0,(m-un.near)/(un.far-un.near)));if(i.visible=d>0,!i.visible)return;let v=n.gust.value,p=Math.hypot(v.x,v.y)||1;A+=(Math.min(1.6,n.on?n.spd.value/1.8:0)-A)*Math.min(1,c*.25),h.set(v.x/p,v.y/p,A),r.uClock.value+=c,r.uClock.value>s*2&&(r.uClock.value-=s),r.uShow.value=d*d*(3-2*d)}}function h0(e,t){if(!t)return!1;let{x:n,y:o,z:r}=e.position,a=t(n,r);return a>.04&&o-a>.8&&o-a<4.4}var Gs=new J;function C3(e,t,n){let{x:o,y:r,z:a}=e;if(r<Math.max(.04,n(o,a))+.68)return!1;if(!t)return!0;let s=t.trunk;if(s&&Math.hypot(o-s.x,a-s.z)<(r>s.top-3?6.8:s.r+.35))return!1;for(let i of t.lines){let h=i.bx-i.ax,u=i.bz-i.az,A=Dt.clamp(((o-i.ax)*h+(a-i.az)*u)/(h*h+u*u||1),0,1);if(Math.hypot(o-i.ax-h*A,a-i.az-u*A)<i.r+.35)return!1}for(let{inv:i,bb:h}of t.boxes)if(Gs.copy(e).applyMatrix4(i),Gs.x>h.min.x&&Gs.x<h.max.x&&Gs.z>h.min.z&&Gs.z<h.max.z)return!1;return!0}function bu(e,t,n,o,r){if(!h0(e,t))return null;let a=e.position,s=e.getWorldDirection(new J);if(Math.abs(s.y)>.78)return null;let i=Dt.clamp(s.y*2.6,-.66,.52);s.setY(0).normalize();let h=new J(-s.z,0,s.x),u=[[-9,9,2.2],[-4,6,.82],[-1.4,4,.18],[.32,3.2,-.15],[2.45,1.7,.13],[3,-.4,.69],[1.7,-2.6,.94],[-1.6,-2.8,.51],[-3,.2,-.04],[-2.3,2.6,-.4],[.15,3.8,.03],[2.5,4.6,.88],[5.7,6.5,2.1],[13,15,4.6]],A=[[-8,.5,2.1],[-5,3.4,.85],...u.slice(2,12),[5.4,4.6,2.1],[9,1,3.8]],f=[[-6,8,1.7],[-2.3,5.2,.54],[0,3.3,-.08],[2.8,3.5,.21],[3.6,5,.91],[2.4,6.4,.69],[.15,5.6,-.4],[-2.8,5.2,.15],[-8,10,3.3]];for(let c of[u,A,f])for(let m of[o,-o]){let d=c.map(([E,I,x])=>a.clone().addScaledVector(s,I*r).addScaledVector(h,E*m*r).setY(a.y+i+x)),v=new GA(d),p=v.getLength(),w=Math.ceil(p/.22),b=!0,g=new J;for(let E=0;E<=w;E++)if(v.getPointAt(E/w,g),g.distanceTo(a)<2.25||!C3(g,n,t)){b=!1;break}if(b)return{curve:v,length:p,kind:c===f?"skim":"orbit"}}return null}function Bu(e,t){let n=[],o=[],r=new J,a=c=>.6436*(c.x+1.75)-.7654*(c.z+4.387),s=-1/0;if(e.traverse(c=>{if(!c.isMesh||!c.geometry.attributes.position?.array)return;let m=c.material?.name||"";if(m===t.materials.roofPaint1||m===t.materials.roofPaint2){c.updateWorldMatrix(!0,!1);let d=c.geometry.attributes.position,v=c.matrixWorld,p=v.elements,w=p[1]===0&&p[9]===0;if(n.push({p:d,world:v,upright:w}),w)for(let b=0;b<d.count;b++)s=Math.max(s,d.getY(b)*p[5]+p[13]);else for(let b=0;b<d.count;b++)s=Math.max(s,r.fromBufferAttribute(d,b).applyMatrix4(v).y)}else m.startsWith(t.prefixes.houseChimney)&&(c.updateWorldMatrix(!0,!1),o.push(a(new mt().setFromObject(c).getCenter(r))))}),!Number.isFinite(s))return null;let i=[],h=[],u=s-.08,A=1/0,f=-1/0;for(let{p:c,world:m,upright:d}of n){let v=m.elements;for(let p=0;p<c.count;p++){if(d&&c.getY(p)*v[5]+v[13]<=u||(r.fromBufferAttribute(c,p).applyMatrix4(m),r.y<=u))continue;let w=a(r);i.push({x:r.x,y:r.y,z:r.z,a:w}),A=Math.min(A,w),f=Math.max(f,w)}}for(let c=A+.8;c<=f-.8;c+=.3){if(o.some(p=>Math.abs(p-c)<1))continue;let m=new J,d=0,v=-1/0;for(let p of i)Math.abs(p.a-c)>=.06||(m.add(p),v=Math.max(v,p.y),d++);d&&h.push(m.divideScalar(d).setY(v))}return{spots:h,yaw:Math.atan2(.7654,.6436)}}var S3=new J(.84,.24,.485).normalize(),oa=1.9,Ln=(e,t,n)=>e+(t-e)*n,Qt=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)},M3=`varying vec3 vN, vL, vW; varying vec2 vUv;
  void main(){ vL = position; vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,R3=`uniform vec3 uKey, uCol, uCol2; uniform int uMode; uniform float uBlink; varying vec3 vN, vL, vW; varying vec2 vUv;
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
  }`;function nr(e,t=0,n=e){return new Mt({uniforms:{uKey:{value:S3},uCol:{value:new it(e)},uCol2:{value:new it(n)},uMode:{value:t},uBlink:{value:0}},vertexShader:M3,fragmentShader:R3,side:at})}function Q3(){let e=[[0,-10,0,15],[9,-12,4,25],[16,-13,11,33],[23,-14,20,37],[29,-16,30,39],[35,-18,40,40],[41,-20,50,40],[47,-22,61,39],[53,-23,73,38],[59,-24,85,35],[65,-24,97,32],[72,-23,109,28],[79,-21,121,22],[88,-18,129,15],[97,-14,133,8],[106,-9,127,0],[113,-5,113,-5]],t=[0,.065,.22,.44,.68,.86,1,.86,.68,.44,.22,.065],n=[],o=[],r=[],a=t.length;for(let i=0;i<e.length-1;i++){let h=e[i],u=e[i+1],A=u[2]-h[2],f=u[3]-h[3],c=Math.hypot(A,f);for(let m of[0,.21,.54,.82,1]){let d=h[0]+m*(u[0]-h[0]),v=h[1]+m*(u[1]-h[1]),p=Math.sin(m*Math.PI),w=Qt(6,14,i),b=(1-p)*(.75+3.5*w),g=h[2]+m*A+b*f/c,E=h[3]+m*f-b*A/c,I=Math.min(1,(i+m)/2,(16-i-m)/1.5);for(let x=0;x<a;x++){let l=t[x],y=x<=a/2,B=Math.sin(Math.PI*l),C=(y?1:-1)*5.2*Math.sqrt(B)*(1-l)**2,M=4.4*B+C+p*(.58+w*.41)*l,T=3.2*Math.sin(d*.042)-.034*d,R=Qt(.82,1,l)*(.5-m)*(.04+.21*w),_=n.length/3;if(n.push((d+(g-d)*l+A*R)*.001,(T+I*M)*.001,(v+(E-v)*l+f*R)*.001),o.push(i+m,l),m>0){let S=x===a-1?_-x:_+1;r.push(_-a,S-a,_,_,S-a,S)}}}}let s=new ot;return s.setAttribute("position",new De(n,3)),s.setAttribute("uv",new De(o,2)),s.setIndex(r),s.computeVertexNormals(),s.boundingSphere=new Vt(new J,.16),s}var k3=`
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
  }`;function T3(){let e=new No(1,1,16,5),t=e.attributes.position,n=e.attributes.uv;for(let o=0;o<t.count;o++){let r=2*n.getX(o)-1,a=n.getY(o),s=.051+.009*Math.abs(r)-.002*Math.cos(8*Math.PI*r);t.setXYZ(o,r*(.011+.011*a),.004*r*r-.003*a*(1-a),a*s)}return e.computeVertexNormals(),e}function D3(){let e=[],t=[],n=[];for(let r of[-1,1])for(let a=0;a<=20;a++){let s=a/20,i=Math.sqrt(1-(2*s-1)**2)*(1.22-.71*s);for(let h=0;h<=10;h++){let u=h/5-1,A=-.032+.105*s,f=u*i*.68+.21-.24*s,c=Math.max(.035*Math.sqrt(Math.max(0,1-(A/.062)**2)),.028-.021*s*s)+.0048*i*(1-u*u);e.push(r*c*Math.cos(f),c*Math.sin(f),A),t.push(s,h/10);let m=t.length/2-1;a&&h&&n.push(m-12,m-1,m,m-12,m,m-11)}}let o=new ot;return o.setAttribute("position",new De(e,3)),o.setAttribute("uv",new De(t,2)),o.setIndex(n),o.computeVertexNormals(),o}function Iu({scene:e,camera:t,groundY:n,obstacles:o,visitsAllowed:r=()=>!0,still:a=!1,seed:s=Math.random()*1e9|0}){let i=s>>>0,h=()=>{i=i+1831565813>>>0;let re=i;return re=Math.imul(re^re>>>15,re|1),re^=re+Math.imul(re^re>>>7,re|61),((re^re>>>14)>>>0)/4294967296},u=(re,ae)=>re+(ae-re)*h(),A="#f4b410",f="#ffe39b",c=new Ut,m=new Ut,d=new Ut,v=new Ut;c.add(m);let p=new Ie(new La(1,28,20),nr(A,1,f));p.scale.set(.034,.034,.062),m.add(p),m.position.set(0,.05,0),d.position.set(0,.028,-.048),m.add(d);let w=new Ie(new La(1,24,18),nr(A,2));w.scale.set(.028,.027,.03),d.add(w);let b=new Ie(new Ol(.0095,.02,16),nr("#e9ab88",6));b.rotation.x=-Math.PI/2,b.position.set(0,-.003,-.036),d.add(b);let g=[];for(let re of[-1,1]){let ae=new Ie(new La(.0063,18,14),nr("#0b0908",5));ae.position.set(re*.0205,.004,-.0148),d.add(ae),g.push(ae)}let E=new Ie(D3(),nr(A,7));m.add(E);let I=Q3(),x=nr(A,3),l=new vt;x.uniforms.uPose={value:l},x.vertexShader=k3;let y=[-1,1].map(re=>{let ae=new Ie(I,x);return ae.position.set(re*.016,.011,-.015),ae.scale.x=re,m.add(ae),ae});v.position.set(0,.008,.05),m.add(v),v.add(new Ie(T3(),nr("#111",4)));let B=nr("#a98478"),C=new Xt(.0013,.0022,1,6).translate(0,.5,0).rotateX(-Math.PI/2),M=nr("#2a2220"),T=[-1,1].map(re=>{let ae=new Ie(new Xt(.0024,.0028,.032,6),B);ae.position.set(re*.012,.016,.002),c.add(ae);for(let[be,Re]of[[-.42,.017],[0,.02],[.42,.017],[Math.PI,.013]]){let Te=new Ie(C,B);Te.scale.set(1,1,Re),Te.position.set(0,-.0145,0),Te.rotation.set(0,be+re*.08,0,"YXZ");let He=new Ie(new Ol(.0011,.004,5).rotateX(-Math.PI/2-.35),M);He.position.set(0,-2e-4,-1),He.scale.set(1,1,1/Re),Te.add(He),ae.add(Te)}return ae});c.scale.setScalar(oa),c.visible=!1,e.add(c);function R(re,ae,be=0){let Re=ae*re,Te=Qt(-.28,.92,be)*re;l.set(re,Re,(-.13-.46*be-.17*ae)*re,Te);for(let He of y)He.visible=re>.002;E.scale.x=1-.32*Qt(.04,.61,re),E.visible=re<.65}let _=null,S=[],Q=0;function k(re){_={...re,p:re.c.clone()}}function D(re,ae){S=re.map(be=>be.clone().setY(be.y+F)),Q=ae}let F=(.0022-.0015)*oa+3e-4;function z(re){let ae=_.bins.reduce((Re,Te)=>Math.abs(Te.a-re)<Math.abs(Re.a-re)?Te:Re,_.bins[0]),be=Math.max(..._.bins.filter(Re=>Math.abs(Re.a-ae.a)<=.07).map(Re=>Re.y));return _.c.clone().addScaledVector(_.along,ae.a).addScaledVector(_.front,ae.f).setY(be+F)}let L=()=>{let re=_.bins.map(ae=>ae.a);return[Math.min(...re)+.15,Math.max(...re)-.15]},H=0,G="away",N={},P=u(18,35),O=!1,K=new J,U=new J,q=(re,ae,be,Re,Te)=>Te.set(0,0,0).addScaledVector(re,(1-Re)*(1-Re)).addScaledVector(ae,2*Re*(1-Re)).addScaledVector(be,Re*Re),W=()=>Math.atan2(-_.front.x,-_.front.z);function V(re,ae,be,Re,Te){let He=ae.clone().lerp(re,.45);He.y=Math.max(ae.y,re.y)+1,G="in",N={t0:H,fromYaw:N.yaw,look:N.look,tilt:N.tilt,dur:Te,from:re.clone(),ctrl:He,spot:ae,yaw:be,where:Re,crouch:Re==="roof"?.22:0},c.visible=!0}function oe(){if(!_)return!1;let[re,ae]=L(),be=z(u(re,ae)),Re=_.front.clone().applyAxisAngle(new J(0,1,0),u(-1.2,1.2)),Te=be.clone().addScaledVector(Re,u(14,20));return Te.y+=u(3,6),V(Te,be,W()+u(-.6,.6),"bench",u(2.6,3.4)),!0}function te(re,ae,be){G="perch",N={t0:H,dur:be==="roof"?u(120,240):u(9,16),spot:re.clone(),yaw:ae,where:be,hop:null,nextAct:H+u(.4,1),look:0,lookTo:0,tailK:0,tilt:0,tiltTo:0}}function se(){let re=S[Math.floor(h()*S.length)].clone();V(N.spot,re,Q+(h()<.5?0:Math.PI)+u(-.4,.4),"roof",u(2.4,3))}function $(){let re=N.spot.clone().sub(t.position).setY(0).normalize().applyAxisAngle(new J(0,1,0),u(-.8,.8)),ae=N.spot.clone().addScaledVector(re,u(24,32));ae.y+=u(5,9);let be=N.spot.clone().lerp(ae,.35);be.y=N.spot.y+.6,G="out",N={t0:H,fromYaw:N.yaw,look:N.look,tilt:N.tilt,dur:u(2.8,3.6),from:N.spot.clone(),ctrl:be,to:ae,crouch:.22}}function ee(re){let ae=re/N.crouch;m.rotation.z=0;let Re=Math.atan2(N.from.x-N.ctrl.x,N.from.z-N.ctrl.z)-N.fromYaw;c.rotation.y=N.fromYaw+Math.atan2(Math.sin(Re),Math.cos(Re))*Qt(0,1,ae),c.position.copy(N.from);for(let Te of T)Te.visible=!0;c.position.y-=.02*Math.sin(ae*Math.PI),m.rotation.set(.42-.35*ae,0,0),d.rotation.set(-.38*(1-ae),N.look*(1-ae),N.tilt*(1-ae)),v.rotation.set(-.05+.1*ae,0,0),R(.55*ae,.65*ae)}function Z(re,ae,be,Re){let Te=(re+.12)%.62,He=re*Math.PI*2*5/.62+.82,ne=Qt(0,.12,Te)*(1-Qt(.414,.55,Te)),ye=N.crouch?1-Qt(0,.065,re):0,Ae=Re?Qt(.825,.91,ae):0,Me=Re?Qt(.94,1,ae):0,Y=(re-.825*N.dur)*30,le=Ln(Ln(Math.sin(He),.65,ye),.56+.43*Math.sin(Y),Ae),Be=Ln(Math.cos(He),.43*Math.cos(Y),Ae)*(1-ye),_e=Ln(Ln(ne,.55,ye),1,Ae)*(1-Me),Qe=G==="visit"?Qt(.18,.235,ae)*(1-Qt(.28,.335,ae)):0;R(Ln(_e,.94,Qe),Ln(le,.21,Qe),Be*(1-Qe));let nt=.05*Math.sin(2*Math.PI*Te/.62-.78);if(c.position.y+=nt*(1-Ae)*Qt(0,.1,re),be.lengthSq()>1e-10&&(c.rotation.y=Math.atan2(-be.x,-be.z)),Ae){let et=N.yaw-c.rotation.y;c.rotation.y+=Math.atan2(Math.sin(et),Math.cos(et))*Qt(.845,.984,ae)}let Ne=Ln(.05-.13*(1-ne),.86-.44*Me,Ae);m.rotation.set(Ne,0,0),v.rotation.set(Ln(.05,.33-.38*Me,Ae),0,0),v.scale.x=1+.43*Ae*(1-Me);for(let et of T)et.visible=Re&&ae>.902;d.rotation.set((-.65+.27*Me)*Ae,0,0)}let he=7,fe=0,ue=new J,ge=new J,me=new J;function Ce(){let re=bu(t,n,o,h()<.5?1:-1,u(.93,1.13));return re?(G="visit",N={...re,t0:H,dur:re.length/u(4.7,5.7),dodge:0},c.visible=!0,!0):!1}function ke(re,ae){let be=Math.min(1,re/N.dur),Re=N.curve,Te=be+.034*Math.sin(4*Math.PI*be);Re.getPointAt(Te,c.position),Re.getPointAt(Math.max(0,Te-.018),ue),Re.getPointAt(Math.min(1,Te+.018),ge),U.subVectors(ge,ue).normalize(),ue.subVectors(c.position,ue).normalize(),ge.sub(c.position).normalize();let He=Dt.clamp(2.3*(ue.z*ge.x-ue.x*ge.z),-.8,.8),ne=Math.hypot(t.position.x-c.position.x,t.position.z-c.position.z),ye=(1-Qt(.9,2.3,ne))*Math.max(0,t.position.y+1.7-c.position.y);N.dodge+=(Math.min(2.6,ye)-N.dodge)*(1-Math.exp(-ae*9)),c.position.y+=N.dodge,Z(re,be,U,!1);let Ae=He*Qt(0,.08,be)*(1-Qt(.88,1,be));m.rotation.z=Ae,m.rotation.x+=Math.asin(Dt.clamp(U.y,-.65,.65))*.81,v.rotation.y=.27*Ae,v.scale.x=1+.42*Math.abs(Ae);let Me=(1-Qt(3,6,ne))*Qt(0,.7,re);me.subVectors(t.position,c.position).normalize(),d.rotation.y=.76*Me*(U.z*me.x-U.x*me.z),d.rotation.z=-Ae*.71,d.rotation.x=-.22*U.y+Me*.33*me.y,c.scale.setScalar(oa*Qt(0,.075,be)*(1-Qt(.9,1,be))),be>=1&&(c.visible=!1,c.scale.setScalar(oa),G="away",P=H+u(8,17),he=H+u(50,90))}function Se(re){if(a||(H+=re),a&&!O){c.visible=!1;return}if(G==="away"){if(!a&&_&&H>=he&&H>=fe&&r()&&(fe=H+3,Ce())){ke(0,0);return}!a&&H>=P&&!oe()&&(P=H+10);return}let ae=H-N.t0,be=(ae+.13*Math.sin(.83*ae))%4.7,Re=G==="perch"?Qt(2.33,2.4,be)*(1-Qt(2.4,2.51,be)):0;w.material.uniforms.uBlink.value=Re;for(let Te of g)Te.scale.y=1-.85*Re;if(G==="visit"){ke(ae,re);return}if(G==="in"){if(ae<N.crouch){ee(ae);return}let Te=Math.min(1,(ae-N.crouch)/N.dur),He=1-Math.pow(1-Te,1.6);q(N.from,N.ctrl,N.spot,He,K),q(N.from,N.ctrl,N.spot,Math.min(1,He+.02),U),U.sub(K),c.position.copy(K),Z(ae-N.crouch,Te,U,!0),Te>=1&&te(N.spot,N.yaw,N.where);return}if(G==="perch"){if(v.scale.x=1,T.forEach(Ae=>{Ae.visible=!0}),H>=N.nextAct){let Ae=h();if(Ae<.45)N.lookTo=u(-1,1);else if(Ae<.62)N.tiltTo=u(-.45,.45);else if(Ae<.85&&!N.hop)if(N.where==="bench"){let Me=N.spot.clone().sub(_.c).dot(_.along)+u(.1,.22)*(h()<.5?-1:1),[Y,le]=L();Me>Y&&Me<le&&(N.hop={t0:H,from:N.spot.clone(),to:z(Me),turn:h()<.3?Math.PI*(h()<.5?1:-1)*.5:0})}else N.hop={t0:H,from:N.spot.clone(),to:N.spot.clone(),turn:Math.PI*(h()<.5?1:-1)*u(.3,1)};else N.tailK=1;N.nextAct=H+u(.35,1.4)}N.look+=(N.lookTo-N.look)*Math.min(1,re*14),N.tilt+=(N.tiltTo-N.tilt)*Math.min(1,re*10),N.tailK=Math.max(0,N.tailK-re*5);let Te=0,He=0;if(N.hop){let Ae=(H-N.hop.t0)/.24;Ae>=1?(N.spot.copy(N.hop.to),N.yaw+=N.hop.turn,N.hop=null):(c.position.lerpVectors(N.hop.from,N.hop.to,Ae),Te=.05*Math.sin(Ae*Math.PI),He=.35*Math.sin(Ae*Math.PI),c.rotation.y=N.yaw+N.hop.turn*Ae)}if(N.hop||(c.position.copy(N.spot),c.rotation.y=N.yaw),c.position.y+=Te,m.position.y=.05+.003*Math.sin(H*2.2),R(He,.3*He),m.rotation.set(.42+.03*Math.sin(H*2.2),0,0),d.rotation.set(-.38+.05*Math.sin(H*1.3),N.look,N.tilt),v.rotation.set(-.05-.45*Math.sin(N.tailK*Math.PI),0,0),!N.hop){let Ae=ae%8.4,Me=(nt,Ne)=>1-Qt(0,Ne,Math.abs(Ae-nt)),Y=Me(1.28,.19)+.81*Me(1.69,.16),le=Qt(1.9,2.24,Ae)*(1-Qt(3.23,3.61,Ae)),Be=Me(5.28,.45),_e=le*(1-Qt(3,14,t.position.distanceTo(N.spot)));me.subVectors(t.position,c.position).normalize();let Qe=Math.atan2(-me.x,-me.z)-N.yaw;m.rotation.x-=.91*Y,m.position.y-=.01*Y,d.rotation.x-=.36*Y,d.rotation.y=Ln(d.rotation.y,Dt.clamp(Math.atan2(Math.sin(Qe),Math.cos(Qe)),-1,1),_e),d.rotation.z+=.32*le,v.rotation.x-=.31*Y,m.rotation.z=.095*Be*Math.sin(Ae*41),Be&&R(Be*(.27+.095*Math.sin(Ae*38)),.44)}let ne=t.position.distanceTo(N.spot)<(N.where==="roof"?9:3.2),ye=N.where==="roof"&&ae>14&&H>he&&r()&&h0(t,n);!a&&!N.hop&&(ae>N.dur||ne||ye)&&(N.where==="bench"&&S.length?se():$());return}if(G==="out"){if(ae<N.crouch){ee(ae);return}let Te=Math.min(1,(ae-N.crouch)/N.dur),He=Math.pow(Te,1.3);q(N.from,N.ctrl,N.to,He,K),q(N.from,N.ctrl,N.to,Math.min(1,He+.02),U),U.sub(K),c.position.copy(K),Z(ae-N.crouch,Te,U,!1),c.scale.setScalar(oa*Math.min(1,(1-Te)*6)),Te>=1&&(G="away",c.visible=!1,c.scale.setScalar(oa),P=H+u(45,110),fe=H+5)}}function ce(re="perch",ae=0){if(O=!0,c.visible=!0,c.scale.setScalar(oa),re==="visit")return Ce()?(N.t0=H-ae*N.dur,Se(0),!0):(c.visible=!1,G="away",!1);_&&(re==="in"?(oe(),N.t0=H-ae*N.dur):re==="roof"&&S.length?(te(S[Math.floor(S.length/2)],Q,"roof"),N.dur=1e9):re==="toroof"?(te(z(0),W()-.5,"bench"),se(),N.t0=H-ae*(N.dur+N.crouch)):(te(z(0),W()-.5,"bench"),N.dur=1e9),Se(0))}function pe(re){H+=re,Se(0)}return{update:Se,show:ce,step:pe,setPerch:k,setRoof:D,root:c,get state(){return G},get where(){return G==="away"?void 0:N.where||N.kind},get roofSpots(){return S}}}var Cu=`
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
`;function hc(e,t){let[n,o]=t.transition,r=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*r*r*(3-2*r))}function _3(e,t,n){let o=n.originalGround,r=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),a=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),s=Math.min(o.N-2,Math.floor(r)),i=Math.min(o.N-2,Math.floor(a)),h=r-s,u=a-i,A=o.h[i*o.N+s],f=o.h[i*o.N+s+1],c=o.h[(i+1)*o.N+s],m=o.h[(i+1)*o.N+s+1];return(A+(f-A)*h)*(1-u)+(c+(m-c)*h)*u}function Su(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[a,s]of Object.entries(n.offsets)){let i=e.getObjectByName(a);if(!i)throw Error("Missing grounded landmark: "+a);let h=new t.Vector3(0,s,0);if(i.parent){let u=i.parent.matrixWorld.clone().invert();h.applyMatrix3(new t.Matrix3().setFromMatrix4(u))}i.position.add(h),a==="WEB_HM_tree_og"&&i.traverse(u=>{if(u.isMesh)for(let A of["_broot","_sroot","_leaf_pivot"]){let f=u.geometry.attributes[A];if(f){for(let c=0;c<f.count;c++)f.setY(c,f.getY(c)+s);f.needsUpdate=!0}}})}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let r=new t.Vector3;o.traverse(a=>{if(!a.isMesh)return;let s=a.material.name==="WEB_island_mat",i=a.matrixWorld.clone().invert(),h=a.geometry.attributes.position;for(let u=0;u<h.count;u++){if(r.fromBufferAttribute(h,u).applyMatrix4(a.matrixWorld),s)r.y=hc(r.y,n);else{let A=_3(r.x,r.z,n);r.y+=hc(A,n)-A}r.applyMatrix4(i),h.setXYZ(u,r.x,r.y,r.z)}h.needsUpdate=!0,s&&a.geometry.computeVertexNormals(),a.geometry.computeBoundingBox(),a.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function Mu(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let n=366,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function r(i,h,u,A,f,c){t.beginPath(),t.moveTo(i,h),t.lineTo(u,A),t.lineWidth=f,t.strokeStyle=c,t.stroke()}function a(i,h,u,A,f){let c=Math.hypot(u-i,A-h),m=(o()-.5)*f*.79;t.save(),t.translate(i,h),t.rotate(Math.atan2(A-h,u-i));let d=p=>m*4*p*(1-p),v=47+o()*24;for(let p of[-1,1]){let w=p<0?1.21:.85,b=f*(.84+.26*o()),g=x=>b*Math.pow(Math.sin(Math.PI*x),.69)*(1.19-.46*x);t.beginPath(),t.moveTo(0,0);for(let x=1;x<=20;x++){let l=x/20;t.lineTo(l*c,d(l)+p*g(l)*(x%2?.91+o()*.075:1))}t.quadraticCurveTo(c*.5,m*2,-1,0);let E=t.createLinearGradient(0,0,c,0),I=(x,l,y)=>"rgb("+v*w*x+","+v*w*l+","+v*w*y+")";E.addColorStop(0,I(1.34,1.96,1.05)),E.addColorStop(.56,I(1.9,2.36,1.09)),E.addColorStop(1,I(2.55,2.78,1.23)),t.fillStyle=E,t.fill(),t.save(),t.clip();for(let x=0;x<17;x++){let l=o()*.8,y=p*f*o()*.8;r(l*c,d(l)+y,(l+.25)*c,d(l+.25)+y+p*f*.4,.8+o()*5,x%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let x=1;x<5;x++){let l=x*.15;t.beginPath(),t.moveTo(l*c,d(l)),t.quadraticCurveTo((l+.073)*c,d(l)+p*g(l)*.65,(l+.26)*c,d(l+.26)+p*g(l+.26)),t.lineWidth=.93,t.strokeStyle=p>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(c*.5,m*2,c*.88,d(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let i=0;i<16;i++){t.save(),t.translate(i%4*192,Math.floor(i/4)*192);let h=(o()-.5)*29,u=i%3===0?2:3,A=f=>96+h*Math.sin((186-f)*.018);for(let f=186;f>83;f-=4)r(A(f),f,A(f-4),f-4,2.9,"#826533");for(let f=0;f<u;f++)for(let c of[-1,1]){let m=163-65*f/(u-1)-o()*16;a(A(m),m,96+c*(70+o()*14-10*f),m-18-o()*30-10*f,15+o()*8)}a(A(87),87,67+o()*58,7+o()*9,18+o()*8),t.restore()}let s=new Ni(e);return s.anisotropy=2,s.flipY=!1,s.colorSpace=bo,s.userData.bled=!0,s}var Ru=`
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
`,Qu=`
vec3 clumpHash(vec3 q){ q=fract(q*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yxx)*q.zyx); }
float crownClump(vec3 p,vec3 sun){
  vec3 q=p*vec3(.72,.92,.72), base=floor(q-.5); float near=9.; vec3 to=vec3(0.);
  for(int i=0;i<8;i++){ vec3 cell=base+vec3(float(i&1),float((i>>1)&1),float((i>>2)&1)), d=q-(cell+.5+.55*(clumpHash(cell)-.5)); float far=dot(d,d); if(far<near){ near=far; to=d; } }
  return clamp(1.55*dot(to,normalize(sun+vec3(0.,.75,0.)))+.05,-1.,1.);
}
`;var{sin:es,cos:ts,PI:m0,abs:ku,max:Os,sqrt:Tu}=Math,z3=2*m0,p0=(e,t=.04)=>.5*(e+Tu(e*e+t));function mc({lobes:e,deep:t,lean:n=0,off:o,big:r}){let a=r?[0,1,2,3].map(s=>{let i=e[0]+s*1.62+.5*es(e[1]+s*2),h=s?.16+.34*ku(es(e[2]+s*1.7)):.93,u=Tu(1-h*h);return[u*ts(i),h,u*es(i),(s?.84:.93)+.08*es(e[1]*3+s*2.3)]}):[];return(s,i)=>{let h=ts(i),u=es(i),A=r?.86:.92,f=Os(0,h)**A,c=1+t[0]*.7*ts(2*s+e[0])+.5*t[1]*ts(3*s+e[1]+u)+(r?t[2]*.5*ts(5*s+e[2]+2*u):0),m=f*ts(s)*c+o[0]*.6*Os(0,u)*(1-Os(0,u)**3),d=Math.sign(u)*ku(u)**A,v=f*es(s)*c+o[1]*.6*Os(0,u)*(1-Os(0,u)**3);for(let[p,w,b,g]of a){let E=p0(m*p+d*w+v*b-g)*.8;m-=p*E,d-=w*E,v-=b*E}return[m,d*(1+n*m*.55),v]}}function pc(e,t,n,o,r,a,s=1){let i=(A,f,c)=>r(...e(A,f),c);for(let A=0;A<n;A++)for(let f=0;f<t;f++)i((f+A%2*.5)/t*z3,-.34+(m0/2+.34)*(A/n)**s,A);i(0,m0/2,n);for(let A=0;A+1<n;A++)for(let f=0;f<t;f++){let c=(f+1)%t,m=o+A*t;A%2?a.push(m+f,m+t+f,m+t+c,m+f,m+t+c,m+c):a.push(m+f,m+t+f,m+c,m+c,m+t+f,m+t+c)}let h=o+(n-1)*t,u=o+n*t;for(let A=0;A<t;A++)a.push(h+A,u,h+(A+1)%t)}var os=`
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
`;var L3=(e,t,n)=>Math.max(t,Math.min(n,e)),gc=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function Du(e,t,n,o,[r,a,s],i,h,u){let A=Math.max(r,s),f=A>.23?26:A>.1?16:8,c=A>.23?9:A>.1?6:4,m=[];for(let p=0;p<6;p++){let w=Rt*(p+.7*gc(h,p))/5,b=p===5?.95:.08+.5*gc(h,p+11),g=Math.sqrt(1-b*b);m.push([ve(g*Math.cos(w),b,g*Math.sin(w)),p===5?.76+.1*gc(h,31):.74+.16*gc(h,p+23)+.36*(b-.08)])}let d=ve(0,0,0);return{start:e.grid(c,f,(p,w)=>{let b=-p*Rt,g=-.52+w*(Math.PI/2+.52);d.set(Math.cos(g)*Math.cos(b),Math.sin(g),Math.cos(g)*Math.sin(b)),d.multiplyScalar(1+.045*Math.sin(2*b+h)+.03*Math.sin(3*b+2.3*h));for(let[I,x]of m)d.addScaledVector(I,-.86*p0(d.dot(I)-x,.024));let E=ve(t+d.x*r,n+d.y*a,o+d.z*s);e.point(E,i,.58+.42*L3(u(E)/(.05+.24*A),0,1))}),cols:f,rows:c}}function _u(e,t){let n=e.attributes.normal,o=ve(0,0,0),r=ve(0,0,0),a=s=>{o.set(0,0,0);for(let i of s)o.add(r.fromBufferAttribute(n,i));o.normalize();for(let i of s)n.setXYZ(i,o.x,o.y,o.z)};for(let{start:s,cols:i,rows:h}of t){for(let u=0;u<h;u++)a([s+u*(i+1),s+u*(i+1)+i]);a(Array.from({length:i+1},(u,A)=>s+h*(i+1)+A))}}var zu=Tn+`varying float vStone; uniform float bankTime;
`+os,Lu=e=>`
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
  }`,Fu=`
  if(vStone>.5){
    vec3 sn=normalize(vSceneNormal);
    float sun=sceneFacing(sn,sceneKey)*sceneVisibility;

    outgoingLight*=mix(vec3(.70,.76,.90),vec3(1.26,1.15,.98),smoothstep(.06,.72,.74*sun+.34*max(sn.y,0.)));
  }`;function Hu(e,t,n,o,r){let a=Yr(),s=[],i=661,h=()=>(i=i*16807%2147483647)/2147483647,u=(p,w)=>t(e.x+p,e.z+w);function A(p,w,b){let g=u(p,w)-b*.18,E=[11377027,8685185,7240060,12431511,7895157,9668989],I=b*(.8+.6*h()),x=E[Math.floor(h()*6)];s.push(Du(a,p,g,w,[b*1.15,b*.76,I],x,s.length,l=>l.y-u(l.x,l.z)))}for(let p of[-1,1]){for(let w=0;w<72;w++){let b=p*(.54+h()**.65*4.3),g=1.55+h()*2.2-.07*b*b,E=(.045+h()**3*.42)*Math.min(1,Math.abs(b)*.68),I=u(g,b)-n;w%3===0&&I<.05&&I>-.22&&A(g,b,E)}i=p<0?1887925979:1140348009}for(let p=0;p<48;p++){let w=-1.5+h()*3.6,b=(h()-.5)*1.6,g=.024+h()*.052;(w>-.45||b>.06)&&w>1.6&&u(w,b)-n<.05&&A(w,b,g)}let f=a.finish("East bank");_u(f.geometry,s),f.position.set(e.x,0,e.z);let c=f.material;o(c);let m=c.onBeforeCompile,d=c.customProgramCacheKey.bind(c),v=new Float32Array(f.geometry.attributes.position.count);return s.forEach(({start:p,cols:w,rows:b},g)=>v.fill(-1-g/256,p,p+(b+1)*(w+1))),f.geometry.setAttribute("laid",new Fe(v,1)),c.onBeforeCompile=(p,w)=>{m.call(c,p,w),p.uniforms.bankTime=r,p.uniforms.uGardenBrush=ho(),p.fragmentShader=p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
      ${Lu(n)}`),p.fragmentShader=zu+p.fragmentShader,p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`
      ${Fu}
      float haze=smoothstep(32.,78.,distance(cameraPosition,vSceneWorld));
      outgoingLight=mix(outgoingLight,min(outgoingLight,vStone>.5?vec3(.150,.134,.130):vec3(.32,.33,.19)),haze);
      #include <opaque_fragment>`),p.vertexShader=`attribute float laid; varying float vStone;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vStone=max(0.,-laid);
      `)},c.customProgramCacheKey=()=>d()+"-stones",f}var F3=`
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
`,nn={f:-1.21,r:-.865,halfF:.568,halfR:.824};function Nu(e,t,n,o){let r=Yr({lod:!0}),{sin:a,cos:s,hypot:i}=Math,h=(z,L)=>t(e.x+z,e.z+L),u=[-1.435,-.37],A=[-.94,-.3],f=(z,L)=>h(z,L)+.024+.004*a(25*z+10*L)+.005*a(16*L-9*z)+.003*s(39*L+z);function c(z,L){let H=nn.f+nn.halfF*(2*L-1)+.03*(2*z-1)+.014*a(z*13+L*4),G=nn.r+nn.halfR*(2*z-1)-.03*(2*L-1)+.012*a(17*L+z*3);return ve(H,f(H,G),G)}let m=[];r.grid(24,36,(z,L)=>{let H=c(z,L),G=H.x,N=H.z,P=(K,U,q)=>Math.max(0,Math.min(1,(q-i(G-K,N-U))/(.39*q))),O=.48*P(...u,.29)+.54*P(...A,.117)+.47*P(n.kit.f,n.kit.r-.095,.37)+.6*P(-1.405,-.89,.187);r.point(H,16048049,(1-O)*(.91+.07*a(24*G+N*12)+.04*a(22*N-5*G))),m.push(z,L)});for(let z of[0,1])for(let L=0;L<49;L++){let H=c((L+.5)/49,z),G=(2*z-1)*(.043+.013*a(L*17));r.grid(2,1,(N,P)=>{let O=H.x+P*G,K=H.z+(N-.5)*.017+.01*a(L)*P;r.point(ve(O,f(O,K)-.012*P,K),L%3?14796439:12878945,1-.23*P)})}function d(z,L){let H=-.103+.62*z+.017*a(L*5.2+z*3),G=(L-.5)*4.14+.053*s(z*12),N=Math.max(0,Math.abs(G)-1.57),P=.008*a(25*z+L*4)+.004*s(53*z-L*9),O=.253+.117*H*H+P,K=.272+.148*H*H+P,U=a(Math.max(-1.57,Math.min(1.57,G)))*(O+.034*N),q=n.log.axisY+K*s(G)+H*Math.tan(n.log.pitch);return ve(U,q,H)}let v=[],p=r.grid(36,32,(z,L,H,G)=>{let N=Math.min(G,36-G),P=Math.min(H,32-H),O=N===2||P===2?16771253:N===4?14722638:P<2||N<2?3761253:5344144;r.point(d(z,L),O,.81+.18*s((L-.5)*4.14)+.096*a(z*25+4*L)+.048*s(z*76))});for(let z=0;z<=36;z++)for(let L=0;L<=32;L++)v[p+z*33+L]=[L/32-3,z/36];for(let z of[0,1])for(let L=0;L<30;L++){let H=d((L+.5)/30,z);r.grid(2,1,(G,N)=>{r.point(H.clone().add(ve(.008*N*s(L),-N*(.041+.01*a(L*5)),.012*(G-.5)+.008*a(L)*N)),L%3?15125917:8432293,.88-.2*N)})}let[w,b]=u,g=f(w,b),E=(h(w+.18,b)-h(w-.18,b))/.36,I=(h(w,b+.18)-h(w,b-.18))/.36;function x(z,L,H){let G=L*s(z),N=L*1.065*a(z);return ve(w+G,g+H+G*E+N*I,b+N)}r.grid(16,40,(z,L,H,G)=>{let N=Rt*z,P=.233*L*(1+.029*a(3*N)+.016*s(5*N)),O=.016+L*L*(.023+.019*a(2*N+.6)+.017*a(N*3));r.point(x(N,P,O),G===16?13080658:15779444,(G%2?.84:1)*(.88+.08*a(11*N)+.13*L)),v[r.mark().vertex-1]=[.233*L-9,1.2*z]});let l=[[.119,.019],[.12,.032],[.116,.064],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],y=0;r.grid(l.length-1,36,(z,L,H,G)=>{let[N,P]=l[G],O=-Rt*z;!H&&G&&(y+=i(N-l[G-1][0],P-l[G-1][1]));let K=r.point(x(O,N*(1+.027*a(3*O)),P+.003*s(2*O)),G===1||G===2?9913399:15251816,.89+.085*a(O*19)+.08*s(O*5)+.1*L);G>2&&(v[K]=[y-8.7,1.2*z])});for(let z of[-1,1])r.grid(7,2,(L,H)=>{let G=2.53+z*H*.42;r.point(x(G,.115+.021*(L-.5)+.062*H,.061-.017*H+.009*a(5*H)),11227201,.9+.17*a(H*4))});let[B,C]=A,M=f(B,C)-.003,T=[[.046,0],[.054,.009],[.06,.108],[.062,.111],[.061,.116],[.056,.116],[.055,.094],[.052,.091],[0,.091]];r.grid(T.length-1,24,(z,L,H,G)=>{let[N,P]=T[G],O=-Rt*z;r.point(ve(B+N*s(O),M+P,C+N*a(O)),G>=7?9783584:G>=3&&G<=5?3431268:16773072,G<7?.94+.13*s(O)+.06*a(O):.72+.3*s(O))}),r.grid(12,7,(z,L)=>{let H=L*3.6-.24,G=z*Rt,N=.037+.009*s(G);r.point(ve(B+.009*a(G),M+.057+N*s(H),C+.054+N*a(H)),16771013,.86+.16*s(G))}),H3(r,n),N3(r,n.kit,f,v);let R=-1.405,_=-.89;P3(r,R,f(R,_)-.003,_);let S=r.finish("Tea on the fishing bank");S.position.set(e.x,0,e.z),S.castShadow=!0;let Q=new Float32Array(S.geometry.attributes.position.count*2).fill(-1);Q.set(m),v.forEach((z,L)=>Q.set(z,2*L)),S.geometry.setAttribute("blanket",new Fe(Q,2));let k=S.material;o(k);let D=k.onBeforeCompile,F=k.customProgramCacheKey.bind(k);return k.onBeforeCompile=(z,L)=>{D.call(k,z,L),z.uniforms.uTimber=en(),z.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket;
`+z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket;`),z.fragmentShader=`varying vec2 vBlanket;
`+tn+F3+z.fragmentShader.replace("#include <color_fragment>",`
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
      }`)},k.customProgramCacheKey=()=>F()+"-blanket",S}function H3(e,{net:t,log:n}){let{sin:o,cos:r}=Math,a=ve(r(t.up),o(t.up),0),s=ve(0,o(n.pitch),r(n.pitch));s.addScaledVector(a,-s.dot(a)).normalize();let i=a.clone().cross(s),h=ve(t.butt.f,t.butt.y,t.butt.r),u=c=>h.clone().addScaledVector(a,c);e.tube(h,u(t.handle+.045),.017,.012,9791547),e.tube(h,u(.23),.021,.02,6636586);for(let c of[.01,.215,.87,.925,.952])e.tube(u(c),u(c+.012),.022,.022,14265703);let A=t.hoop*.5,f=u(t.handle+A);e.grid(48,8,(c,m,d,v)=>{let p=Rt*m,w=Rt*c,b=A+.014*r(w),g=f.clone().addScaledVector(a,b*r(p)).addScaledVector(s,b*o(p)).addScaledVector(i,.014*o(w));e.point(g,v%4===0?15057795:10843200,.87+.21*o(w)+.08*r(3*w))});for(let c of[-1,1])for(let m=0;m<14;m++){let d=(m-6.5)/7,v=Math.sqrt(1-d*d);e.grid(16,1,(p,w)=>{let b=(2*w-1)*v,g=d+(p-.5)*.014,E=.218*(1-b*b-d*d),I=f.clone().addScaledVector(a,A*.7071*(b+g)).addScaledVector(s,A*.7071*(b-g)*c);I.y-=E,e.point(I,c===1?12098153:8874570,.94-.9*E)})}}function N3(e,t,n,o){let{sin:r,cos:a}=Math,s=t.yaw+.27,i=t.f+.012,h=t.r-.095,u=n(i,h),A=(p,w,b)=>{let g=p*a(s)-b*r(s),E=p*r(s)+b*a(s);return ve(i+g,u+w+g*Math.tan(t.tiltF)+E*Math.tan(t.tiltR),h+E)},f=0;function c(p,w,b,g,E,I,x,l=0){let y=[],B=[g,E,I],C=B.indexOf(Math.max(g,E,I)),M=x!==m&&++f;for(let T of[-.5,.5])for(let R of[-.5,.5])for(let _ of[-.5,.5])y.push(A(p+T*g*a(l)-R*E*r(l),w+R*E*a(l)+T*g*r(l),b+_*I));for(let[T,R,_,S,Q]of[[0,1,2,3,.82],[4,6,5,7,1],[0,2,4,6,.86],[1,5,3,7,1.05],[2,3,6,7,1.19],[0,4,1,5,.64]])e.face(...[T,R,_,S].map(k=>{let D=e.point(y[k],x,Q),F=[k&4?.5:-.5,k&2?.5:-.5,k&1?.5:-.5].map((z,L)=>z*B[L]);return M&&(o[D]=[F[C]-20-f*.37%5,F[0]+F[1]+F[2]-F[C]+f*.119]),D}))}let m=13542229,d=9852985,v=14064221;c(0,.078,0,.302,.16,.51,7357482),c(0,.164,0,.296,.013,.494,5321250);for(let p of[-1,1]){for(let w=0;w<3;w++)c(.15*p,.038+w*.07,0,.022,.068,.52,[9918519,11627583,11100219][w]);c(.15*p,.217,0,.025,.012,.524,v),c(0,.114,.255*p,.3,.212,.023,d),c(0,.217,.255*p,.3,.014,.025,v),c(.191,.362,p*.249,.041,.298,.028,v,-.23),c(-.163,.105,p*.218,.008,.193,.027,5850170);for(let w of[.038,.165])e.tube(A(-.166,w,p*.218),A(-.172,w,p*.218),.006,.006,m,6);c(.145,.22,.175*p,.038,.025,.056,m)}c(.202,.362,0,.024,.3,.518,d,-.23),c(.221,.508,0,.052,.02,.52,v,-.23),c(-.17,.169,0,.018,.061,.052,m),c(-.182,.173,0,.012,.023,.031,7755321),c(-.012,.2,.018,.276,.058,.013,v);for(let[p,w,b]of[[-.05,-.15,6585974],[.064,-.077,11765842]])for(let[g,E,I,x]of[[.171,.012,.059,v],[.183,.068,.048,b],[.251,.01,.059,v],[.261,.002,.013,5714463]])e.tube(A(p,g,w),A(p,g+E,w),I,I,x,12);for(let p=0;p<3;p++){let w=p*.075-.075;e.tube(A(w,.199,.056),A(w,.199,.216),.006,.006,v,5),e.tube(A(w,.199,.081),A(w,.199,.135),.009,.031,16178867),e.tube(A(w,.199,.135),A(w,.199,.173),.031,.008,p===1?14719551:12273200)}}function P3(e,t,n,o){let{sin:r,cos:a}=Math,s=15785138,i=3693920,h=7619623,u=[[.09,0,i],[.117,.01,i],[.132,.036,s],[.139,.107,s],[.125,.172,s],[.096,.197,s],[.102,.201,i],[.101,.21,i],[.09,.216,s],[.062,.23,s],[0,.235,s]];e.grid(u.length-1,28,(A,f,c,m)=>{let[d,v,p]=u[m],w=-A*Rt;e.point(ve(t+d*a(w),n+v,o+d*r(w)),p,.91+.16*a(w)+.07*r(2*w))}),e.tube(ve(t,n+.228,o),ve(t,n+.256,o),.015,.019,h),e.blob(t,n+.261,o,.035,.015,.035,h),e.grid(12,12,(A,f)=>{let c=A*Rt,m=.052-.032*f+.006*f**12;e.point(ve(t-.091-.144*f+.69*m*r(c),n+.073+.13*f-.021*r(Rt*f)+.73*m*r(c),o+m*a(c)),f>.95?i:s,.92+.14*r(c))}),e.tube(ve(t-.235,n+.203,o),ve(t-.237,n+.205,o),.019,.019,3944484),e.grid(28,8,(A,f)=>{let c=Math.PI*f,m=Rt*A,d=f>.33&&f<.67,v=d?.017:.006;e.point(ve(t+a(m)*v,n+.15+(.209+v*r(m))*r(c),o+(.132+v*r(m))*a(c)),d?h:i,.91+.22*r(m))})}var xo={log:{len:1.44,r:.24,axisUp:.27,sink:.05},creel:{w:.5,d:.47},kit:{w:.62,d:.8},net:{hoop:.52,handle:.95,handleR:.014,rests:.62},rod:{len:2.6,butt:.12,rest:.62,hang:.32}},dn={creel:{f:-.05,r:-(xo.log.len/2+.4),yaw:.5},kit:{f:-1.05,r:-1.05,yaw:-.55}},g0=(e,t,n)=>Math.max(t,Math.min(n,e));function Pu(e,t,n,o,r,a,s=.09){let i=Math.cos(o),h=Math.sin(o),u=[];for(let[v,p]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let w=v*a/2,b=p*r/2;u.push({lf:w,lr:b,g:e(t+w*i-b*h,n+w*h+b*i)})}let A=(u[1].g+u[2].g-(u[0].g+u[3].g))/(2*a),f=(u[2].g+u[3].g-(u[0].g+u[1].g))/(2*r),c=g0(Math.atan(A),-s,s),m=g0(Math.atan(f),-s,s),d=-1/0;for(let v of u)d=Math.max(d,v.g-(v.lf*Math.tan(c)+v.lr*Math.tan(m)));return{f:t,r:n,y:d,yaw:o,tiltF:c,tiltR:m}}function Gu(e,t=.02){let n=xo.log,o={},r=(f,c)=>{let m=-1/0;for(let d=0;d<=8;d++){let v=f+(c-f)*d/8;m=Math.max(m,e(0,v))}return m},a=r(-n.len/2,0),s=r(0,n.len/2),i=a+n.axisUp-n.sink,h=s+n.axisUp-n.sink,u=Math.atan2(h-i,n.len/2),A=(i+h)/2;o.log={f:0,r:0,y:A-n.axisUp,pitch:u,axisY:A},o.seat={f:0,r:0,y:A+n.r},o.creel=Pu(e,dn.creel.f,dn.creel.r,dn.creel.yaw,xo.creel.w,xo.creel.d),o.kit=Pu(e,dn.kit.f,dn.kit.r,dn.kit.yaw,xo.kit.w,xo.kit.d);{let f=xo.net,c=-(n.len/2-f.hoop/2+.13),m=n.r+f.handleR,d=f.rests,v=Math.hypot(d,m),p=d,w=e(-p,c),b=A-w;for(let x=0;x<6;x++)p=Math.sqrt(Math.max(.01,v*v-b*b)),w=e(-p,c),b=A-w;let g=Math.atan2(b,p),E=Math.asin(g0(m/v,-1,1)),I=g+E;o.net={butt:{f:-p,r:c,y:w},up:I,toward:1,hoop:f.hoop,handle:f.handle,reach:d,contact:{f:-p+d*Math.cos(I),y:w+d*Math.sin(I)}}}{let f=xo.rod,c=.62,m={f:.35,r:c},d={f:1.4,r:c+.28},v=e(m.f,m.r),p=e(d.f,d.r),w={f:m.f-.05,r:m.r-.01,y:v+f.butt},b={f:d.f,r:d.r,y:p+f.rest},g=Math.hypot(b.f-w.f,b.r-w.r),E=b.y-w.y,I=Math.atan2(E,g),x=Math.atan2(b.r-w.r,b.f-w.f),l=Math.hypot(g,E)/f.len,y=C=>{let M=C*f.len,T=Math.max(0,C-l),R=.06*T*T/(1-l)**2;return{f:w.f+Math.cos(I)*Math.cos(x)*M,r:w.r+Math.cos(I)*Math.sin(x)*M,y:w.y+Math.sin(I)*M-R}};o.rod={butt:w,pitch:I,az:x,atRest:l,len:f.len,at:y,tip:y(1)},o.rests=[m,d].map((C,M)=>{let T=Math.hypot(C.f-w.f,C.r-w.r)/Math.cos(I)/f.len,R=y(T),_=M?p:v;return{f:R.f,r:R.r,g:_,u:T,h:R.y-_-(M?.0105:.0155)}});let B=o.rod.tip;o.float={f:B.f,r:B.r,y:B.y-f.hang},o.line={pts:[B,{f:B.f,r:B.r,y:o.float.y+.14}]}}return o}var{sin:Ct,cos:mo,PI:To,min:Us,max:ra,abs:qs}=Math,rn=To*2,Fn=(e,t,n)=>new J(e,t,n),Ws=(e,t,n)=>e+(t-e)*n,na=(e,t,n)=>{let o=Us(1,ra(0,(n-e)/(t-e)));return o*o*(3-2*o)},Ou=0,Wu=1,vc=3,v0=4,G3=5,Uu=6,x0=7,Qr=xo.log.len/2,O3=xo.log.r,W3=e=>-Qr+.03+.014*Ct(2*e+.6)+.008*Ct(5*e+2),U3=e=>Qr-.026+.01*Ct(4*e)+.006*Ct(9*e+1);function qu(e,t){let n=ra(0,mo(t)),o=ra(0,-mo(t)),r=ra(0,e),a=na(2.35,2.05,qs(t))*na(-.2,-.12,e)*na(.62,.56,e),s=1-.75*a,i=ra(na(-.012,.012,W3(t)-e),na(-.012,.012,e-U3(t)));return O3+.01*r+.08*r*r+.014*n*na(-.45,-.1,e)+.024*o*o-.01*i-.009*a*na(.35,.9,qs(t))+s*(.005*Ct(3*t+1.3+e*2.1)+.003*Ct(5*t-e*3.4)+(1-i)*.005*Ct(t*23+2.2*Ct(e*7+t*2))*(.4+.6*Ct(e*11+t*5)**2))}var y0={r:.24,rim:.375,lid:.05,stakes:28,rows:29},Rr=e=>{let t=e/y0.rim;return Ws(.176,.214,t)+.064*Ct(To*Us(1,t**.8))**.9-.006};function q3(e){let t=Wi(),n=e.log.pitch,o=Fn(0,Ct(n),mo(n)),r=Fn(0,mo(n),-Ct(n)),a=Fn(0,e.log.axisY,0),s=(g,E,I)=>{let x=a.clone().addScaledVector(o,g).addScaledVector(r,I*mo(E));return x.x+=I*Ct(E),[x.x,x.y,x.z]},i=e.creel,h=Fn(mo(i.yaw),Math.tan(i.tiltF),Ct(i.yaw)).normalize(),u=Fn(-Ct(i.yaw),Math.tan(i.tiltR),mo(i.yaw)).normalize(),A=u.clone().cross(h).normalize(),f=h.clone().cross(A).normalize(),c=f.clone().cross(A),m=(g,E,I)=>{let x=Fn(i.f,i.y,i.r).addScaledVector(f,E*mo(g)).addScaledVector(A,I).addScaledVector(c,E*Ct(g));return[x.x,x.y,x.z]},d=Math.atan2(-c.x*.85-c.z*-.3,-f.x*.85-f.z*-.3),v=g=>{let E=(M,T,R)=>{let _=t.count;return t.net(M,T,R),_};t.id=0,E(g?40:8,g?68:16,(M,T)=>{let R=Ws(-Qr,Qr,T),_=M*rn-To;t.put(s(R,_,qu(R,_)),R,_,Ou)});for(let M of[-1,1])t.id=M<0?0:1,t.net(g?3:1,g?48:16,(T,R)=>{let _=T*rn*-M-To,S=qu(M*Qr,_)*R;t.put(s(M*(Qr+.0012*(1-R)*Ct(_*3)),_,S),S*Ct(_),S*mo(_),Wu)});{let M=[-.34,2.36,.19],T=Fn(...s(-.42,2.36,.6)).sub(Fn(...s(...M))).normalize(),R=s(...M),_=g?16:6;t.id=2,t.turned(R,[T.x,T.y,T.z],[[0,.06],[.045,.05],[.07,.041],[.11,.037],[.15,.036]],Ou,_,S=>1+.05*Ct(3*S+1)),t.id=3,t.turned(R,[T.x,T.y,T.z],[[.15,.036],[.1515,.018],[.151,2e-4]],Wu+.5,_)}let{rim:l,stakes:y,rows:B}=y0;t.id=0,t.net(g?6:3,g?28:12,(M,T)=>{let R=Ws(.004,l,T);t.put(m(-M*rn,Rr(R)-.0085,R),M,T,g?G3:vc+.5)});let C=M=>l+.01+y0.lid*(1-(M/.222)**2);if(!g)t.net(3,12,(M,T)=>{let R=.226*(1-T);t.put(m(-M*rn,R,C(R)),M,T,vc+.5)});else{let M=(l-.016)/B,T=2,R=2,_=(k,D,F,z,L,H)=>{t.id=k,t.net(T,z,(G,N)=>{let P=G*rn,O=mo(To*(y*G+k)),K=(N-.5)*To,[U,q,W,V]=F,oe=H*O;t.put(m(-P,U(q)+(W?oe+.0052*mo(K):L*Ct(K)*.5),q+(W?Ct(K)*L*.56:0)+(W?0:oe+.005*mo(K))),G*U(q)*rn,N,vc+.49*(.5+.5*O))})};for(let k=0;k<B;k++)_(k,0,[Rr,.01+M*(k+.5),1,0],y*R,M,.0042);for(let k=0;k<y;k++){let D=-k/y*rn;t.id=k,t.cord(Array.from({length:6},(F,z)=>{let L=.004+(l-.004)*z/5;return m(D,Rr(L),L)}),.004,v0,4)}for(let[k,D,F,z]of[[Rr(l)-.001,l+.001,.0068,15],[.224,l+.014,.0056,14]])for(let L=0;L<3;L++)t.id=40+L,t.cord(Array.from({length:73},(H,G)=>{let N=G/72*rn,P=N*z+L*rn/3;return m(-N,k+F*.72*mo(P),D+F*.72*Ct(P))}),F*.78,v0,3);for(let k=0;k<12;k++){let D=.216-k*.0172;t.id=60+k,t.net(2,y*R,(F,z)=>{let L=F*rn,H=mo(To*(y*F+k)),G=(z-.5)*To,N=ra(.002,D+Ct(G)*.0098);t.put(m(-L,N,C(D)+.0034*H*Us(1,D/.06)+.0046*mo(G)+(D-N)*.3),F*D*rn,z,vc+.49*(.5+.5*H))})}for(let k=0;k<2;k++)t.id=80+k,t.cord(Array.from({length:33},(D,F)=>{let z=F/32,L=.01+.056*Ct(To*z)**.62,H=(z-.5)*.17,G=z*26+k*To,N=d+To/2,P=.0052*mo(G),O=C(qs(H))-.008+L+.0052*Ct(G);return m(N+Math.atan2(P,H),Math.hypot(H,P),O)}),.0052,v0,5);let S=(k,D,F,z)=>{t.id=z;let L=k.length-1,H=0,G=k.map(N=>Fn(...N));t.net(L,5,(N,P,O,K)=>{let U=G[Us(L,K+1)].clone().sub(G[ra(0,K-1)]).normalize(),q=Fn(i.f,i.y+.2,i.r),W=G[K].clone().sub(q);W.addScaledVector(U,-W.dot(U)).normalize();let V=U.clone().cross(W);!O&&K&&(H+=G[K].distanceTo(G[K-1]));let[oe,te]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][O],se=G[K].clone().addScaledVector(V,oe*D).addScaledVector(W,te);t.put([se.x,se.y,se.z],H,oe,F)})},Q=[];for(let k=0;k<=26;k++){let D=Ws(-.222,.222,k/26);Q.push(m(D<0?d+To:d,qs(D),C(qs(D))+.0105))}for(let k of[-.017,0,.02,.045,.073,.099,.121]){let D=l-k;Q.push(m(d,Rr(Us(D,l))+(k<.005?.015:.0118)+(k>.11?.003:0),D))}S(Q,.0135,Uu,0);{let k=l-.063,D=Rr(k)+.015,F=.0205/D,z=[[-F,-.0125],[F,-.0125],[F,.0125],[-F,.0125],[-F,-.0125]];t.id=0,t.cord(z.map(([L,H])=>m(d+L,D,k+H)),.0021,x0,6),t.cord([[-F*.1,.0125],[0,0],[F*.05,-.014]].map(([L,H])=>m(d+L,D+.0022,k+H)),.0014,x0,5)}S(Array.from({length:41},(k,D)=>{let F=D/40,z=d+Ws(-1.62,1.5,F),L=l-.017-.225*Ct(To*F)**.75-.018*F;return m(z,Rr(L)+.011+.006*Ct(To*F),L)}),.0125,Uu,1);for(let[k,D]of[[d-1.62,l-.017],[d+1.5,l-.035]])t.id=1,t.cord(Array.from({length:17},(F,z)=>{let L=z/16*rn;return m(k+mo(L)*.0165/.22,Rr(D)+.0125,D+Ct(L)*.0165)}),.0023,x0,6)}};v(!0);let p=t.index.length;v(!1);let w=t.mesh("","",null,"","").geometry,b=w.index.array;return{geometry:w,near:new Fe(b.slice(0,p),1),far:new Fe(b.slice(p),1)}}function Vu(e,t,n){let{geometry:o,near:r,far:a}=q3(t),s=new ct({side:at,fog:!0});o.setIndex(r),s.name="log-and-creel",n(s);let i=s.onBeforeCompile,h=s.customProgramCacheKey.bind(s);s.onBeforeCompile=(A,f)=>{i.call(s,A,f),A.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCamp = vec4(made, own); vCampAt = position; vCampN = normal;`),A.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+V3+A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},s.customProgramCacheKey=()=>h()+"|log-and-creel";let u=new Ie(o,s);return u.name="The log and the creel",u.position.set(e.x,0,e.z),u.castShadow=!0,u.receiveShadow=!1,u.userData.lod={near:r,far:a,on:"near"},u}var V3=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }

float cwBark(vec2 q) { return .64 * cwNoise(q * vec2(2.3, 25.)) + .36 * cwNoise(q * vec2(5.2, 49.) + 11.); }
vec3 campWood(vec3 p, vec3 n, vec4 m) {
  float kind = floor(m.z + .001), part = m.z - kind, id = floor(m.w + .5), px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.0022, .0100, px); vec3 c;
  if (kind < .5) {
    float x = m.x, a = m.y, stub = step(1.5, id); if (stub > .5) { x = m.y + 3.; a = m.x * 1.2; } vec2 q = vec2(x, a * .245); float ragged = .030 * (cwNoise(q * vec2(26., 60.)) - .5);
    float to = -${(Qr-.03).toFixed(3)} + .014 * sin(2. * a + .6) + .008 * sin(5. * a + 2.), from_ = ${(Qr-.026).toFixed(3)} + .010 * sin(4. * a) + .006 * sin(9. * a + 1.), edge = max(to - x, x - from_) + ragged * .35; if (stub > .5) edge = -.2;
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
`;var K3=e=>.8*Math.min(1,5/Math.max(e,.1)),kt={x:42.45,z:-12.6},Hn={x0:kt.x-4.5,x1:kt.x+9.5,z0:kt.z-12,z1:kt.z+12},Ku=xo.log.len/2,hn={f:.42,r:.32,w:.28},w0={f:2.6,r:.15,w:.45},Vs=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,Y3=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${kt.x.toFixed(3)}, ${kt.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-Ku).toFixed(3)}), vec2(0.0, ${Ku.toFixed(3)})) - ${(xo.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${Vs(dn.creel)}), dKit = length(q - ${Vs(dn.kit)});
  float dPath = stationSeg(q, vec2(${hn.f}, 0.0), vec2(${w0.f}, ${w0.r})) - ${w0.w};
  vec2 rug = abs(q - ${Vs(nn)}) - vec2(${nn.halfF}, ${nn.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${hn.f}, ${-hn.r}), vec2(${hn.f}, ${hn.r})) - ${hn.w},
              min(dRug,min(dCreel - ${(xo.creel.w/2+.02).toFixed(3)}, dKit - ${(xo.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,E0=(e,t,n,o,r,a)=>{let s=r-n,i=a-o,h=Math.max(0,Math.min(1,((e-n)*s+(t-o)*i)/(s*s+i*i)));return Math.hypot(e-n-s*h,t-o-i*h)};function j3(e,t){let n=E0(e,t,hn.f,-hn.r,hn.f,hn.r)-hn.w,o=E0(e,t,-.21,.55,2.3,-.09)-.18,r=E0(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,r)+.08)/.5)))}var J3="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",Yu="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",ju="// STATION_ROOT_SCALE";function Ju({scene:e,light:t,water:n=.02,time:o={value:0}}){let r=(E,I,x)=>new J(kt.x+E,I,kt.z+x),a=[],i=Math.ceil((Hn.x1-Hn.x0)/.5),h=Math.ceil((Hn.z1-Hn.z0)/.5),u=Array.from({length:i*h},()=>[]),A=(E,I)=>[Math.floor((E-Hn.x0)/.5),Math.floor((I-Hn.z0)/.5)];function f(E){let I=E.geometry.attributes.position,x=E.geometry.index;if(!I)return;E.updateWorldMatrix(!0,!1);let l=[new J,new J,new J],y=x?x.count:I.count;for(let B=0;B<y;B+=3){for(let F=0;F<3;F++)l[F].fromBufferAttribute(I,x?x.getX(B+F):B+F).applyMatrix4(E.matrixWorld);let C=Math.min(l[0].x,l[1].x,l[2].x),M=Math.max(l[0].x,l[1].x,l[2].x),T=Math.min(l[0].z,l[1].z,l[2].z),R=Math.max(l[0].z,l[1].z,l[2].z);if(M<Hn.x0||C>Hn.x1||R<Hn.z0||T>Hn.z1)continue;let _=a.length;a.push(l.map(F=>[F.x,F.y,F.z]));let[S,Q]=A(C,T),[k,D]=A(M,R);for(let F=Math.max(0,S);F<=Math.min(i-1,k);F++)for(let z=Math.max(0,Q);z<=Math.min(h-1,D);z++)u[z*i+F].push(_)}}function c(E,I,x=!1){let[l,y]=A(E,I);if(l<0||y<0||l>=i||y>=h)return x?n:null;let B=-1/0,C=1/0,M=n;for(let T of u[y*i+l]){let[R,_,S]=a[T],Q=(_[2]-S[2])*(R[0]-S[0])+(S[0]-_[0])*(R[2]-S[2]);if(Math.abs(Q)>1e-12){let k=((_[2]-S[2])*(E-S[0])+(S[0]-_[0])*(I-S[2]))/Q,D=((S[2]-R[2])*(E-S[0])+(R[0]-S[0])*(I-S[2]))/Q,F=1-k-D;k>=-1e-6&&D>=-1e-6&&F>=-1e-6&&(B=Math.max(B,k*R[1]+D*_[1]+F*S[1]))}if(x)for(let k of a[T]){let D=(k[0]-E)**2+(k[2]-I)**2;D<C&&(C=D,M=k[1])}}return B>-1/0?B:x?M:null}let m=(E,I)=>c(E,I,!0),d=(E,I=16777215)=>{let x=new ct({map:E,color:I,side:at,fog:!0});return t(x),x},v=(E,I)=>{let x=[],l=[],y=[],B=[],C=new J,M=new br;for(let S of I)S.updateMatrixWorld(!0),S.traverse(Q=>{if(!Q.isMesh)return;let{position:k,normal:D,color:F}=Q.geometry.attributes,z=x.length/3,L=Q.material.color;M.getNormalMatrix(Q.matrixWorld);for(let H=0;H<k.count;H++)x.push(...C.fromBufferAttribute(k,H).applyMatrix4(Q.matrixWorld)),l.push(...C.fromBufferAttribute(D,H).applyMatrix3(M).normalize()),y.push(L.r*(F?F.getX(H):1),L.g*(F?F.getY(H):1),L.b*(F?F.getZ(H):1));for(let H of Q.geometry.index.array)B.push(z+H);Q.geometry.dispose()});let T=new ot;T.setIndex(B),T.setAttribute("position",new De(x,3)),T.setAttribute("normal",new De(l,3)),T.setAttribute("color",new De(y,3));let R=d(null);R.vertexColors=!0;let _=new Ie(T,R);return _.name=E,_},p=new Ut;p.name="fishing_station";async function w(){if(!a.length)return console.warn("station: no turf sampled round the seat"),null;let E=Gu((z,L)=>m(kt.x+z,kt.z+L),n);p.add(g.seat=Vu(kt,E,t));let I=ZA({material:z=>new ct({...z,fog:!0}),light:t});I.draw((z,L)=>{let H=E.rod.at(z);return L.set(kt.x+H.f,H.y,kt.z+H.r)});let x=new Ut,l=new ct({color:7230779}),y=E.rod.az,B=new J(-Math.sin(y),0,Math.cos(y));for(let z of E.rests){let L=r(z.f,z.g+z.h,z.r),H=new Ie(new Xt(.011,.014,z.h+.1,6),l);H.position.copy(L).add(new J(0,-(z.h+.1)/2,0)),x.add(H);for(let G of[-1,1]){let N=new J(0,1,0).addScaledVector(B,G*.75).normalize(),P=new Ie(new Xt(.006,.009,.07,5),l);P.position.copy(L).addScaledVector(N,.035),P.quaternion.setFromUnitVectors(new J(0,1,0),N),x.add(P)}}let C=new FA(new ot().setFromPoints(E.line.pts.map(z=>r(z.f,z.y,z.r))),new LA({color:15920868,transparent:!0,opacity:.8,fog:!0})),M=r(E.line.pts[0].f,E.line.pts[0].y,E.line.pts[0].r),T=new J;C.onBeforeRender=(z,L,H)=>{C.material.opacity=K3(T.setFromMatrixPosition(H.matrixWorld).distanceTo(M))};let R=new Ie($A(12),new ct({color:16777215})),_=E.line.pts[1];R.scale.setScalar(Vl),R.position.copy(r(_.f,_.y-XA*Vl,_.r));let S=I.group.children[0];I.group.remove(S);let Q=v("rod_fittings",[I.group,R]),k=v("rod_rests",[x]);for(let z of[S,Q,k])z.castShadow=!0;S.frustumCulled=!0,p.add(S,Q,k,C),g.resting=[S,Q,C];let D=[],F=[];for(let z of a){let L=z.map(H=>j3(H[0]-kt.x,H[2]-kt.z));if(!(Math.max(...L)<.01&&!z.some(H=>Math.abs(H[0]-kt.x)<2.2&&Math.abs(H[2]-kt.z)<2.1)))for(let H=0;H<3;H++)D.push(z[H][0],z[H][1]+.012,z[H][2]),F.push(L[H])}if(D.length){let z=new ot;z.setAttribute("position",new De(D,3)),z.setAttribute("aWorn",new De(F,1)),z.computeVertexNormals();let L=new ct({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(L);let H=L.onBeforeCompile,G=L.customProgramCacheKey.bind(L);L.onBeforeCompile=(P,O)=>{H.call(L,P,O),P.vertexShader=`attribute float aWorn; varying float vWorn; varying vec2 vWornXZ;
`+P.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz;`),P.fragmentShader=`varying float vWorn; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+P.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${kt.x},${kt.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${Vs(nn)}) - vec2(${nn.halfF},${nn.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${Vs(dn.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact);`)},L.customProgramCacheKey=()=>G()+"|worn";let N=new Ie(z,L);N.renderOrder=1,p.add(N)}return g.picnic=Nu(kt,m,E,t),p.add(Hu(kt,m,n,t,o),g.picnic),e.add(p),g.picnic.updateWorldMatrix(!0,!1),g.layout=E,console.info(`station: seat ${E.seat.y.toFixed(2)} m (${(E.seat.y-m(kt.x,kt.z)).toFixed(2)} over the turf), log pitched ${(E.log.pitch*57.3).toFixed(1)} deg, net at ${(E.net.up*57.3).toFixed(0)} deg, rod ${(E.rod.pitch*57.3).toFixed(0)} deg, ${a.length} turf triangles`),E}function b(E,I=()=>null){let x=0,l=(B,C)=>{if(!B||B.userData.station)return;B.userData.station=!0;let M=B.onBeforeCompile,T=B.customProgramCacheKey.bind(B);B.onBeforeCompile=(R,_)=>{M.call(B,R,_);for(let[S,Q]of C){if(!R.vertexShader.includes(S)){console.warn("station: meadow anchor missing in",B.name||B.type,S);continue}R.vertexShader=R.vertexShader.replace(S,S+Q)}R.vertexShader=Y3+R.vertexShader,C[0][0]===ju&&R.fragmentShader?.includes("vEntryRest")&&(R.fragmentShader=R.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${kt.x}, ${kt.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},B.customProgramCacheKey=()=>T()+"|station",B.needsUpdate=!0,x++},y=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return E.traverse(B=>{if(!B.isMesh)return;let C=B.material?.name||"";if(/blade/i.test(C))for(let M of[B.material,I(B.material)])l(M,[[ju,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[J3," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(C)&&(l(B.material,[[Yu,y]]),l(B.customDepthMaterial,[[Yu,y]]))}),x}let g={sampleGround:f,build:w,clearMeadow:b,ground:m,turfAt:c,group:p,layout:null,resting:[],SEAT:kt,footprint:{...kt,rug:nn,creel:dn.creel}};return g}var Xu=`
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
`;var{sin:$u,cos:b0,tan:X3,abs:$3,min:xc,max:Z3}=Math,Ft=(e,t,n)=>new J(e,t,n),ns=.3176,yc=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),Zu=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),rr={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},kr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},$t={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},ar={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},ev=90,tv=Ir;function ed(e=Ft(1,1,1),t=!1,n=()=>$t.foot){let{piece:o,bolt:r,mesh:a}=Fa(e,t,ev),s=Ft(1,0,0),i=Ft(0,b0(ns),-$u(ns));yc.forEach((f,c)=>o(1+c,Ft(-f.l+.004*c,f.y,f.z),Ft(f.l-.003*c,f.y,f.z),Ft(0,0,1),f.w,f.t,{r:.014,rows:26,dark:(m,d,v,p)=>{let w=p>.3?c<2:p<-.3?c>0:!1,b=(d+f.t)/(2*f.t);return(w?1-.72*xc(1,b*1.8):1)*(d>0?.72:1)}})),Zu.forEach((f,c)=>o(4+c,Ft(-f.l,f.y,f.z),Ft(f.l,f.y,f.z),i,f.w,f.t,{r:.014,rows:c?26:46,dark:(m,d,v,p)=>p<-.3&&c<2?.62:p>.3&&c>0?.8:1}));for(let f of[-1,1]){let c=X3(ns),m=d=>Ft(f*rr.x,d,rr.z0-c*1.013*d);o(f>0?7:8,m(rr.y[0]),m(rr.y[1]),s,rr.w,rr.t,{rows:14,r:.013,dark:(d,v,p,w,b)=>((rr.y[0]+rr.y[1])/2+p*b0(ns)<-.1?.72:1)*(b<-.3||b>.3?1:.94)}),o(f>0?9:10,Ft(f*kr.x,kr.y,kr.z[0]),Ft(f*kr.x,kr.y,kr.z[1]),s,kr.w,kr.t,{rows:8,dark:()=>.62}),$t.z.forEach(([d,v],p)=>{let w=I=>Ft(f*$t.x,I,d+v*($t.from-I)),b=()=>{let I=$t.foot;for(let x=0;x<4;x++)I=Z3($t.foot-.6,xc($t.foot,n(f*$t.x,d+v*($t.from-I))-.05));return I},g=b(),E=w($t.top).distanceTo(w(g))/2;o(11+p*2+(f>0?0:1),w($t.top),w(g),s,$t.w,$t.t,{rows:8,r:.013,dark:(I,x,l)=>.66+.34*xc(1,(l+E)/.1)})}),o(f>0?15:16,Ft(f*ar.x,ar.y,ar.z[0]),Ft(f*ar.x,ar.y,ar.z[1]),s,ar.w,ar.t,{rows:7,r:.01,caps:[0,0],dark:(d,v,p)=>.7+.3*xc(1,(.2875-$3(p)-.055)/.05)})}let h=0,u=Ft(0,$u(ns),b0(ns));for(let f of[-1,1]){for(let[c,m]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let d of m)r(Ft(f*(.872+.006*tv(h)),yc[c].y+yc[c].t-4e-4,yc[c].z+d),Ft(0,1,0),h++);Zu.forEach((c,m)=>{for(let d of m<2?[-.055,.055]:[0])r(Ft(f*rr.x,c.y,c.z).addScaledVector(i,d).addScaledVector(u,c.t-4e-4),u,h++)});for(let c of[-.288])for(let[m,d]of $t.z)r(Ft(f*($t.x+$t.w-4e-4),c,m+d*($t.from-c)),Ft(f,0,0),h++);for(let c of[-.119,.426])r(Ft(f*($t.x+$t.w-4e-4),ar.y,c),Ft(f,0,0),h++)}let A=a();return A.computeBoundingSphere(),A.boundingBox=new mt(Ft(-1.081,-.841,-.567),Ft(1.08,.839,.564)).applyMatrix4(new Ze().makeScale(1/e.x,1/e.y,1/e.z)),A}var td=Ha+`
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
`;function od(e,t,n,o,r){e.onBeforeCompile=a=>{Object.assign(a.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),a.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+td+o+a.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-v480"}function wc(e,t,n){let{x:o,z:r,plate:a,arm:s,hood:i,glass:h,cage:u,foot:A,end:f}=t;e.userData.lantern=t;let c=e.onBeforeCompile,m=e.customProgramCacheKey.bind(e),d="-lantern-v647-"+JSON.stringify(t),v=Math.tan(Math.PI/(n?6:8)).toFixed(7);e.customProgramCacheKey=()=>m()+d,e.onBeforeCompile=(p,w)=>{c(p,w),p.uniforms.uGardenBrush=ho(),p.vertexShader=`varying vec4 vLantern;
`+p.vertexShader.replace("#include <project_vertex>",`
      vLantern=vec4(0.);
      if(gl_VertexID>=${a} && gl_VertexID<${f}){
        float part=gl_VertexID<${s}?1.:gl_VertexID<${i}?2.:gl_VertexID<${h}?3.:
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

        float halfWidth=abs(dot(axis,p.xz))*${v};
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
      #include <opaque_fragment>`)}}var ov=[2.377,1.745,-8.098],nv=e=>e.toFixed(3),rs=`
vec3 porchLight(vec3 p,vec3 n,float away){
  vec3 to=vec3(${ov.map(nv).join(",")})-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away));
}
`;var{abs:aa,sin:as,cos:nd,pow:rd,max:Ks}=Math;function ad(e){let t=0;for(let n=0;n<e.count;n++){if(aa(e.getY(n))>.002)continue;let o=e.getX(n),r=e.getZ(n),a=xt.x[o<0?0:1],s=xt.z[r<0?0:1];aa(o-a)>.17||aa(r-s)>.13||(e.setX(n,a+(o<0?.082:-.082)),e.setZ(n,s+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function sd(e,t,n){let s=[],i=[],h=[];function u(d,v,p,w,b){let g=d*e*.5,E=v*n*.5,I=aa(g),x=aa(E),l=.082,y=Ks(0,I-e*.5+l),B=Ks(0,x-n*.5+l),C=1-l/Ks(l,Math.sqrt(y*y+B*B)),M=Math.exp(-10*(g-.034)*(g-.034)),T=rd(Ks(0,v),6),R=(H,G)=>Ks(0,1-aa(g-H)/G),_=T*(.023*R(-.49,.094)+.012*R(-.254,.042)+.027*R(.49,.061)+.009*R(.394,.092)),S=.0029*as(17*g+7*E)+.002*as(4*g-22*E+.7),Q=rd(aa(d),6),k=t*.5-w+S-.007*M-.003*T-_*b,D=.0023*nd(32*g+3*E)+.003*as(12*g+7*E),F=g-d*(p+y*C)-d*Q*(.006+.008*nd(14*E)+.002*as(19*E+k*74)),z=E-v*(p+B*C)-T*(.006+.01*M+D+_*b*.69);s.push(F,k,z);let L=(.94+.027*as(16*g+3*v)+.034*as(3*g-8*E)+M*.106)*(1-.27*_/.024)*(1+.092*b);return i.push(.52*L,.437*L,.32*L),s.length/3-1}for(let d=0;d<=16;d++)for(let v=0;v<=36;v++){let p=u(2*v/36-1,2*d/16-1,.034,0,0);!v||!d||(v===1&&d===1||v===36&&d===16?h.push(p-37-1,p-1,p,p-37-1,p,p-37):h.push(p-37-1,p-1,p-37,p-37,p-1,p))}let A=[];for(let d=0;d<36;d++)A.push(d);for(let d=0;d<16;d++)A.push(d*37+36);for(let d=36;d>0;d--)A.push(592+d);for(let d=16;d>0;d--)A.push(d*37);let f=A;for(let[d,v,p]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let w=A.map(b=>u(2*(b%37)/36-1,2*Math.floor(b/37)/16-1,d,v,p));for(let b=0;b<w.length;b++){let g=(b+1)%w.length;h.push(f[b],f[g],w[b],f[g],w[g],w[b])}f=w}let c=u(0,0,0,t,0);for(let d=0;d<f.length;d++)h.push(f[d],f[(d+1)%f.length],c);let m=new ot;return m.setAttribute("position",new De(s,3)),m.setAttribute("color",new De(i,3)),m.setIndex(h),m.computeVertexNormals(),m}function id(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=ho(),o.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var cd=`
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
}`;var rv=`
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
}`,av=`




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
}`;function Ec(e,t,n,o,r,a=null,s=!1){let i=s&&e.userData?.lantern;e.onBeforeCompile=h=>{Object.assign(h.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s&&(h.uniforms.uTimber=en(),h.vertexShader=`varying vec3 vPlank;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),h.fragmentShader=`uniform mat4 modelMatrix;
`+rs+tn+cd+av+rv+`varying vec3 vPlank;
`+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vPlank.z< -7.766&&vPlank.z> -8.72&&abs(vPlank.x-1.466)<.951&&vPlank.y<.254){
          diffuseColor.rgb=stepOak(vPlank,diffuseColor.rgb);
        }else if(vPlank.z < -7.5 && vPlank.y>.26${i?" && vLantern.w<.5":""}){
          vec2 cut, along=rearGrain(vPlank,cut);
          #ifdef USE_MAP
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))diffuseColor.rgb=wornOak(diffuseColor.rgb,texture2D(map,vMapUv,3.1).rgb*diffuse,vMapUv,vPlank,vGardenNormal);
          else
          #endif
          diffuseColor.rgb=timberFinish(diffuseColor.rgb,along,cut.x)*cut.y;
        }`)),s&&(h.uniforms.uGardenBrush=ho()),a&&(h.uniforms.uSillFlowerDetail={value:a},h.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      ${s?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${a?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!a+"-"+s,i&&wc(e,i,!1)}var sv=`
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
`;function ld(e,t,n,o){let r=e.onBeforeCompile,a=e.customProgramCacheKey.bind(e);e.onBeforeCompile=s=>{r(s),e.isMeshDepthMaterial||I1(s),Object.assign(s.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:n,uSillWorldToLocal:{value:o}}),s.vertexShader=sv+s.vertexShader,s.vertexShader=s.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),s.vertexShader=s.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>a()+"-sill-wind-v369g"}var iv=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp","tree"],cv=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),lv=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookon")||"").split(",").filter(Boolean):[]),fv=new Set(["tree"]),ro=new Set(iv.filter(e=>!cv.has(e)&&(!fv.has(e)||lv.has(e)))),fd=[...ro].map(e=>{let t="LOOK_"+e.toUpperCase();return`#ifndef ${t}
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
`,sa=16,mn={rect:{value:Array.from({length:sa},()=>new vt(0,0,-1,-1))},no:{value:new Float32Array(sa)},span:{value:Array.from({length:4},()=>new ze(0,0))},kind:{value:new Float32Array(sa)},n:0},Ys=[];function Ad(e,t=!1,n=-3.52,o=1.47){if(mn.n>=sa)return;let r=e.max.x-e.min.x,a=e.max.z-e.min.z,s={rect:null,wall:0,kind:t?1:0,no:mn.n++};a<r?(s.rect=[e.min.x,e.min.y,e.max.x,e.max.y],s.wall=e.min.z>n?0:1):(s.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],s.wall=e.min.x<o?2:3),Ys.push(s),Ys.sort((i,h)=>i.wall-h.wall||i.no-h.no),Ys.forEach((i,h)=>{mn.rect.value[h].fromArray(i.rect),mn.kind.value[h]=i.kind,mn.no.value[h]=i.no}),mn.span.value.forEach((i,h)=>i.set(Ys.filter(u=>u.wall<h).length,Ys.filter(u=>u.wall<=h).length))}var ud=`uniform vec4 uHwOpen[${sa}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${sa}], uHwOpenKind[${sa}];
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
}`,Av=`
vec3 oiledPlank(vec3 c,float mean,vec2 p,float id,float fine){
  float art=clamp(dot(c,vec3(.2126,.7152,.0722))/mean,.30,1.45), shift=17.*id;
  float sway=.010*sin(p.y*2.3+id*1.9)+.006*hwNoise(vec2(p.y*3.1,id*5.));
  float figure=hwNoise(vec2((p.x+sway)*46.+shift,p.y*.9+id*3.)), pores=hwNoise(vec2((p.x+sway)*620.+shift,p.y*9.)), wash=hwNoise(vec2(p.x*9.+shift,p.y*1.7+id));
  vec3 oak=mix(vec3(.300,.098,.022),vec3(.640,.270,.072),clamp(.62+.30*(figure-.5)+.26*(wash-.5)+.26*(hwNoise(vec2(id*7.3,2.1))-.5),0.,1.));
  oak*=1.-.12*fine*smoothstep(.62,.92,pores);
  return oak*1.4*mix(1.,art,.34);
}
`,uv=`{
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
}`;function gd(e,t){let n=new ze(t.x[1]-t.x[0],t.side*(t.y[1]-t.y[0])),o=`
  if(vDoorEye.z*uDoorSize.y>0.)diffuseColor.rgb*=1.+3.4*porchLight(vec3(${t.x[0].toFixed(3)}+vMapUv.x*uDoorSize.x,${t.y[1].toFixed(3)}-vMapUv.y*abs(uDoorSize.y),-7.700),vec3(0.,0.,-1.),1./gl_FragCoord.w);`;e.onBeforeCompile=r=>{r.uniforms.uTimber=en(),r.uniforms.uDoorSize={value:n},r.vertexShader=`varying vec3 vDoorEye;
`+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 fromLeaf=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
      vDoorEye=vec3(dot(fromLeaf,normalize(modelMatrix[0].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[1].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[2].xyz)));`),r.fragmentShader=`varying vec3 vDoorEye; uniform vec2 uDoorSize;
`+(t.side<0?rs:"")+tn+ia+Av+r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+uv+(t.side<0?o:""))},e.customProgramCacheKey=()=>"door-light-v647-"+t.side}var vd=ro.has("house");function xd(e,t,n,o,r,a,s=!1){let i=h=>new t.Color(...h.map(u=>u/255)).convertSRGBToLinear();e.onBeforeCompile=h=>{Object.assign(h.uniforms,{uChimneySun:n,uChimneyLive:a,uChimneyLit:{value:i(s?[103,106,98]:vd?[152,120,92]:[169,155,128])},uChimneyShade:{value:i(s?[43,47,43]:vd?[54,41,26]:[49,54,45])},uChimneyMedian:{value:i(s?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),h.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),h.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+ia+r+h.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${s?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${s?"":pd}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"weathered-chimney-v568-plain-"+s}var yd=`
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
`;var Wo=.05,sr=800,ss=720,is=-12,js=-20,{smoothstep:wd}=Dt;function Js(e,t){return(t===2?.1:.16)*Math.sin(.38*e+t*2.1)+.05*Math.sin(e*1.05+.7)}function Xs(e,t){return t===1?.34+.07*Math.sin(e*.5+1):t===2?.68+.09*Math.sin(.45*e+2):.52+.1*Math.sin(.42*e+.4)}function Ed(e){let t=367,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=new Float32Array(sr*ss*2);function r(u,A,f,c,m){let d=(u-is)/Wo-.5,v=(A-js)/Wo-.5;for(let p=Math.max(0,Math.ceil(v-11));p<=Math.min(ss-1,v+11);p++)for(let w=Math.max(0,Math.ceil(d-11));w<=Math.min(sr-1,d+11);w++){let b=(w-d)*Wo,g=(p-v)*Wo,E=b*f+g*c,I=g*f-b*c,x=1-E*E*20-I*I*64,l=1-E*E*3.45-I*I*5.4,y=2*(p*sr+w);x>0&&(o[y]+=m*x*x),l>0&&(o[y+1]+=m*l*l)}}for(let[u,A]of e.entries()){let f=0,c=A.slice(1).map(([v,p],w)=>{let[b,g]=A[w],E=v-b,I=p-g,x=Math.hypot(E,I);return f+=x,{x:b,z:g,u:E/x,v:I/x,start:f-x,end:f}}),m=[132,48,138][u],d=[4.3,3.1,1.35][u];for(let v=0;v<m;v++){let p=v%9===0,w=(n()+n()+n()-1.5)*.78+(p?(v%2?1:-1)*1.13:0),b=6.283*n(),g=.51+.21*n(),E=v%2?1:-1,I=0,x=f-n()**2*d;for(let l=n()*g;l<x;l+=g+.11*(n()-.5)){for(;l>c[I].end;)I++;let y=c[I],B=l-y.start,C=u===1?0:1-wd(l,.15,2.2),M=Xs(l,u)+.3*C,T=w+.19*Math.sin(b+l*1.12)+.13*(n()-.5),R=Js(l,u)+M*T+E*(.068+.042*n()),_=y.x+B*y.u-R*y.v,S=y.z+B*y.v+R*y.u;r(_,S,y.u,y.v,(p?.72:1)*(1-wd(l,x-.85,x))),E=-E}}}let a=new Uint8Array(o.length);for(let u=0;u<o.length;u+=2)o[u+1]&&(a[u]=Math.round(255*(1-Math.exp(-.154*o[u]))),a[u+1]=Math.round(255*(1-Math.exp(-.027*o[u+1]))));for(let u=Math.floor((11-js)/Wo);u<ss;u++){let A=js+(u+.5)*Wo;for(let f=Math.floor((9-is)/Wo);f<(12-is)/Wo;f++){let c=is+(f+.5)*Wo,m=Au(c,A);if(!m)continue;let d=2*(u*sr+f);a[d]=Math.max(a[d],Math.round(255*.73*m)),a[d+1]=Math.max(a[d+1],Math.round(255*.84*Math.sqrt(m)))}}o=null;let s=new Qo(a,sr,ss,kn);s.minFilter=s.magFilter=Gt,s.needsUpdate=!0;let i=new vt(is,js,Wo*sr,Wo*ss);function h(u,A,f=0){let c=(u-is)/Wo-.5,m=(A-js)/Wo-.5,d=Math.floor(c),v=Math.floor(m);if(d<0||v<0||d>=sr-1||v>=ss-1)return 0;let p=(v*sr+d)*2+f,w=p+2*sr;return((a[p]*(1-c+d)+a[p+2]*(c-d))*(1-m+v)+(a[w]*(1-c+d)+a[w+2]*(c-d))*(m-v))/255}return{texture:s,frame:i,sample:h}}var bd=ro.has("ground"),Bd=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],Id=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],Cd=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function dv(e,{N:t,x0:n,z0:o,cw:r,ch:a}){let i=7.839999999999999;for(let h of[Bd,Cd,Id])for(let u=1;u<h.length;u++){let[A,f]=h[u-1],[c,m]=h[u],d=c-A,v=m-f,p=d*d+v*v,w=Math.max(0,Math.floor((Math.min(A,c)-2.8-n)/r)),b=Math.min(t-1,Math.ceil((Math.max(A,c)+2.8-n)/r)),g=Math.max(0,Math.floor((Math.min(f,m)-2.8-o)/a)),E=Math.min(t-1,Math.ceil((Math.max(f,m)+2.8-o)/a));for(let I=g;I<=E;I++){let x=o+I*a-f;for(let l=w;l<=b;l++){let y=n+l*r-A,B=Math.max(0,Math.min(1,(y*d+x*v)/p)),C=y-B*d,M=x-B*v,T=C*C+M*M;if(T>=i)continue;let R=(I*t+l)*4;e[R]=Math.max(e[R],Math.round(255*(1-cs(1.6,2.8,Math.sqrt(T)))))}}}}var cs=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function hv(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function B0(e,t,n,o=0,r=0){let{N:a,x0:s,z0:i,cw:h,ch:u}=e;function A(d,v,p,w){let b=new Int32Array(a),g=new Float64Array(a),E=Math.floor(d*p+w);for(let I=0;I<a;I++){let x=(d+I*v)*p+w,l=Math.floor(x),y=x-l;b[I]=l-E,g[I]=y*y*(3-2*y)}return{first:E,index:b,weight:g,n:b[a-1]+2}}let f=A(s,h,t,o),c=A(i,u,n,r),m=new Float64Array(f.n*c.n);for(let d=0;d<c.n;d++)for(let v=0;v<f.n;v++)m[v+d*f.n]=hv(f.first+v,c.first+d);return(d,v)=>{let p=f.index[d]+c.index[v]*f.n,w=f.weight[d],b=c.weight[v],g=m[p]*(1-w)+m[p+1]*w,E=m[p+f.n]*(1-w)+m[p+f.n+1]*w;return g*(1-b)+E*b}}function mv({N:e,cw:t,ch:n,h:o},r,a,s){let i=(t+n)*.25,h=Math.max(t,n);for(let u=0,A=0;u<e;u++)for(let f=0;f<e;f++,A++){let c=s[A]-a[A],m=Math.abs(c),d=c-Math.sign(c)*Math.min(i,m*.5);if(m<2*h&&f>0&&f<e-1&&u>0&&u<e-1){let v=(o[A+1]-o[A-1])/(2*t),p=(o[A+e]-o[A-e])/(2*n),w=Math.sqrt(v*v+p*p);if(w>.001){let b=Math.max(-m,Math.min(m,(r-o[A])/w));d+=(b-d)*(1-cs(h,2*h,m))}}s[A]=Math.max(-8,Math.min(8,d))}return s}function Sd(e,t=.02,n={}){let{N:o,x0:r,z0:a,cw:s,ch:i,h}=e,u=Math.hypot(s,i),A=I=>{let x=new Float32Array(o*o);for(let l=0;l<o*o;l++)x[l]=I(l)?1e9:0;for(let l=0;l<o;l++)for(let y=0;y<o;y++){let B=l*o+y;if(!x[B])continue;let C=x[B];y>0&&(C=Math.min(C,x[B-1]+s)),l>0&&(C=Math.min(C,x[B-o]+i),y>0&&(C=Math.min(C,x[B-o-1]+u)),y<o-1&&(C=Math.min(C,x[B-o+1]+u))),x[B]=C}for(let l=o-1;l>=0;l--)for(let y=o-1;y>=0;y--){let B=l*o+y;if(!x[B])continue;let C=x[B];y<o-1&&(C=Math.min(C,x[B+1]+s)),l<o-1&&(C=Math.min(C,x[B+o]+i),y<o-1&&(C=Math.min(C,x[B+o+1]+u)),y>0&&(C=Math.min(C,x[B+o-1]+u))),x[B]=C}return x},f=A(I=>h[I]>t),c=A(I=>!(h[I]>t)),m=mv(e,t,f,c),d=new Uint8Array(o*o*4);dv(d,e);let v=B0(e,.075,.15,1.3,2.1),p=B0(e,.17,.3,5,9),w=ro.has("band")?B0(e,.3,.3):null;for(let I=0;I<o;I++)for(let x=0;x<o;x++){let l=I*o+x,y=r+x*s,B=a+I*i,C=Math.max(x-1,0),M=Math.min(x+1,o-1),T=Math.max(I-1,0),R=Math.min(I+1,o-1),_=(h[I*o+M]-h[I*o+C])/((M-C)*s),S=(h[R*o+x]-h[T*o+x])/((R-T)*i),Q=Math.sqrt(_*_+1+S*S),k=(-_*.84+.242-S*.485)/Q,D=Math.min(Math.max(1+.85*(k/.242-1),.75),1.3),F=.62*(v(x,I)-.5)+.38*(p(x,I)-.5);if(F=Math.tanh(4*F)*.5,D*=1+.3*F,w){let K=Math.hypot(15.3,5.4),U=((y-11.5)*15.3+(B- -7.7)*5.4)/(K*K),q=-5.4/K,W=15.3/K,V=(y-11.5)*q+(B- -7.7)*W+2.5*(w(x,I)-.5),oe=cs(-1,1.5,V)*(1-cs(4,14,V))*cs(-.1,.1,U)*(1-cs(.92,1.12,U));D*=1-.52*oe}let z=Math.min(1,Math.max(0,.5+(D-1)/.84));d[l*4+1]=Math.round(Math.min(f[l]/6,1)*255),d[l*4+2]=Math.round(z*255),d[l*4+3]=Math.round((.5+m[l]/16)*255)}let b=new Qo(d,o,o,Ho,vo);b.magFilter=Gt,b.minFilter=Gt,b.generateMipmaps=!1,b.wrapS=b.wrapT=Vn,b.flipY=!1,b.needsUpdate=!0;let g=new vt(r-.5*s,a-.5*i,o*s,o*i),E=Ed([bc,Bc,Ic]);return{tex:b,wear:E,uniforms:{uTurf:{value:null},uBedTile:Dn.bed,uTread:{value:E.texture},uTreadFrame:{value:E.frame},uTreeFoot:{value:new ze(n.trunk?.[0]??-1e3,n.trunk?.[2]??-1e3)},uStoneFrame:{value:new vt},uStoneHalf:{value:new ze},uHomeFrame:{value:new vt},uHomeHalf:{value:new ze},uGround:{value:b},uGroundBox:{value:g}}}}function I0(e){let t=[];for(let n=0;n+1<e.length;n++){let o=e[Math.max(n-1,0)],r=e[n],a=e[n+1],s=e[Math.min(n+2,e.length-1)],i=Math.max(1,Math.ceil(Math.hypot(a[0]-r[0],a[1]-r[1])/.8));for(let h=0;h<i;h++){let u=h/i,A=u*u,f=A*u;t.push([0,1].map(c=>.5*(2*r[c]+(-o[c]+a[c])*u+(2*o[c]-5*r[c]+4*a[c]-s[c])*A+(-o[c]+3*r[c]-3*a[c]+s[c])*f)))}}return t.push(e[e.length-1]),t}var C0=e=>e.slice(1).reduce((t,n,o)=>t+Math.hypot(n[0]-e[o][0],n[1]-e[o][1]),0),bc=I0(Bd),Bc=I0(Cd),Ic=I0(Id),kw=C0(bc),Tw=C0(Bc),Dw=C0(Ic),Tr=fd,ir=Tn+`
uniform vec2 uTreeFoot; uniform vec4 uStoneFrame; uniform vec2 uStoneHalf;
uniform sampler2D uGround; uniform vec4 uGroundBox;
uniform sampler2D uTurf;

vec3 turfDepth(vec3 c,vec2 p,float worn){
  vec2 lawn=texture2D(uTurf,(p-uGroundBox.xy)/uGroundBox.zw).rg;
  float under=smoothstep(.0,.40,lawn.g)*smoothstep(.045,.20,lawn.r)*(1.-smoothstep(3.,13.,distance(cameraPosition.xz,p)))*(1.-smoothstep(.02,.24,worn));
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
`;var Uo={half:55,near:200,far:700},Md={tan:.012,max:.5},Cc=e=>e.toFixed(4),$s="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",Qd=`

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
 float shK=4096./uShSize.x,texM=${Cc(2*Uo.half)}/uShSize.x,rFar=${Cc(Md.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${Cc(Uo.far-Uo.near)}*${Cc(Md.tan)}/texM;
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
`,yo=Tr+Tn+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${Qd}vec3 sceneShadeTint(float lit){
#ifdef LOOK_SHADE

 return mix(vec3(1.),vec3(.90,.99,1.26),.65*(1.-clamp(lit,0.,1.)));
#else
 return vec3(1.);
#endif
}
float meadowShadow();

float shFaces=1.;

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
`,pv=`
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
`,gv=`
vec3 barkWay(vec3 p) {
  vec2 out_ = p.xz - vec2(29.507, -3.097); float r = max(length(out_), .001), low = 1. - smoothstep(1.6, 2.9, p.y), fork = clamp(p.y - 5.15, 0., 4.);
  vec2 lean = vec2(.14 * p.y + .70 * fork, -.02 * p.y + .13 * fork), foot = .42 * out_ / r + vec2(29.507, -3.097), way = mix(p.xz, foot, low) - lean;
  return vec3(way.x, p.y * (1. + .22 * min(fork, 1.)) - 1.1 * low * max(r - .35, 0.), way.y);
}
float barkFace(vec3 q) { return .64 * mossNoise(q * vec3(15., .95, 15.)) + .36 * mossNoise(q * vec3(29., 2.1, 29.) + 11.); }
vec3 barkPaint(vec3 p, vec3 sun, float px, float lit) {
  float sway = mossNoise(p * vec3(1.9, .75, 1.9)); vec3 q = barkWay(p) + vec3(.09, 0., -.07) * (sway - .5);
  float near = 1. - smoothstep(.004, .020, px), hair = near > 0. ? mix(.5, mossNoise(q * vec3(76., 5.5, 76.) + 3.), near) : .5, soft = .013 + 6. * px;
  float face = barkFace(q), h = face + .07 * (hair - .5) + .10 * (sway - .5), cleft = 1. - smoothstep(.400 - soft, .400 + soft, h), plate = smoothstep(.560 - 2. * soft, .560 + 2. * soft, h);
  float crack = px > .032 ? 0. : (1. - smoothstep(.245 - 1.6 * soft, .245 + 1.6 * soft, mossNoise(q * vec3(24., .80, 24.) + 29.) + .10 * (hair - .5))) * (1. - smoothstep(.010, .032, px));
  vec3 c = mix(vec3(.238, .158, .104), vec3(.352, .246, .160), plate); c = mix(c, vec3(.112, .071, .055), max(cleft * .84, crack * .74));
  if (px < .030) { float lip = face - barkFace(q + vec3(sun.x, 0., sun.z) * .009); c *= 1. + clamp(1.7 * lip, -.16, .24) * (1. - smoothstep(.006, .030, px)) * (.45 + .55 * lit); }
  return c * mix(vec3(.94, .97, 1.07), vec3(1.06, 1.01, .93), smoothstep(.3, .7, sway)) * (1. + .15 * (hair - .5));
}
`,Rd="vec3(.97815,0.,.20791)",Zs=`
#ifdef SHADE_AT_POINTS
${Tr}
uniform sampler2D uShMap; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${Qd}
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
`;function pn(e,t,n,o,{wind:r=!1,turf:a=!1,glass:s=!1,roof:i=!1,bark:h=!1,soft:u=!1,stiff:A=!1,skim:f=!1,trim:c=!1,leafy:m=!1,houseCentre:d=null,bank:v=null,ground:p=null}={}){let w=!!e.userData.glints,b=e.onBeforeCompile,g=e.customProgramCacheKey.bind(e);e.onBeforeCompile=E=>{b(E),(a||h||c)&&(E.uniforms.uGardenBrush=ho()),i&&(E.uniforms.uLimeTile=Dn.lime),E.vertexShader=E.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(E.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),c&&(E.uniforms.uHouseCentre={value:d},E.uniforms.uTimber=en()),a&&p&&Object.assign(E.uniforms,p.uniforms),a&&p&&v&&Object.assign(E.uniforms,{uSea:v.level,uBankTime:v.time});let I=f&&v;I&&Object.assign(E.uniforms,{uSkimSea:v.level,uSkimTime:v.time});let x=a&&p&&!r;E.vertexShader=(x?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+$s+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(i?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+E.vertexShader.replace("#include <project_vertex>",`${i?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${i?".012":f?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${A?"+uSceneSun*.9":""},1.);`}
   ${x?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(A||f)&&(E.vertexShader=`uniform vec3 uSceneSun;
`+E.vertexShader),h&&(E.vertexShader=`varying vec3 vWoodRest;
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWoodRest=position;`),E.fragmentShader=`varying vec3 vWoodRest;
`+pv+gv+E.fragmentShader);let l=a&&p?`uniform mat4 uShMatrix;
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
`:"",B=`
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${h?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${a||h||m||w?"":`shFaces=${i?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   float sceneVisibility=mix(1.,${a&&p?"apronShadow(vSceneGround)":f?"timberShadow()":h||A?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${a?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${a&&p?"outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${a&&p&&v?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${Rd})*sign(dot(sceneKey,${Rd}))*(1.-smoothstep(9.,18.,away))*step(1.5,vCloth.w);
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
    ${ro.has("house")?hd:"outgoingLight*=1.-.22*roofFar*(1.-smoothstep(.0,.13,fract(v/.95)));"}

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
   ${I?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,C=s?"vec2 q = vGlassUv;":"#include <opaque_fragment>";E.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(c?tn+" uniform vec3 uHouseCentre;":"")+(i?" varying vec3 vRoofLocal, vSlopeNormal;"+Vi+ia+Ui+jA:"")+`
`+yo+(a&&p?ir:"")+(a&&p&&v?du:"")+(I?yd:"")+l+y+E.fragmentShader.replace(C,B+C)},e.customProgramCacheKey=()=>g()+"-scene-light-v713-"+(i?"hw-":"")+(A?"stiff-":"")+(f?"skim-":"")+(m?"leafy-":"")+(w?"glints-":"")+[r,a,s,i,h,u,c,!!p,!!(a&&p&&v)].join("-"),e.needsUpdate=!0}function kd(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var Td=yo.slice(yo.indexOf("vec3 sceneTurfTint("),yo.indexOf("float sceneFacing("));var{abs:ls,min:ao,max:ca,sqrt:Dd}=Math,Nn={x:2.229,z:1.014,w:1.4,d:.62},Sc=Nn;function Do(e,t,n,o){let r=ca(ls(e)-n,0),a=ca(ls(t)-o,0);return Dd(r*r+a*a)}function vv(e,t){let{x:[n,o],z:[r,a]}=xt,s=Do(e-(n+o)*.5,t-(r+a)*.5,(o-n)*.5,(a-r)*.5),i=Do(e-Sc.x,t-Sc.z,Sc.w*.5+.045,Sc.d*.5+.048),h=Do(e-1.466,t+8.19,.94,.54),u=.048+Do(e-1.466,t+8.708,1.036,.298),A=ao(ls(e+1.921),ls(e-5.838)),f=.074+Do(A,t-.927,.524,.208);return ao(s,i,h,u,f)}function fs(e,t,n,o){if(!o||e<-9||e>-2||n<-11||n>-5)return 0;let r=o[0]*e+o[8]*n+o[12]-1.466,a=o[2]*e+o[10]*n+o[14]+8.38,s=ao(1,Do(r,a,1.04,.485)/.53);return ao(0,.026-(t+o[13]))*(1-s*s*(3-2*s))}function _d(e,t,n,o,r,a,s,i){if(t>=.6)return fs(e,t,n,o);let h=r(e,n);if(h>=.25)return 0;let u=h-t,A=ao(1,(.25-h)/.1),f=A*A*(3-2*A);if(a){let c=1-.54*f;for(let m=s;m<s+2;m++){let d=a.getX(m),v=a.getZ(m),p=a.getY(m);(d*i.x)**2+(v*i.z)**2>.11**2||a.setXYZ(m,d*c,p+ao(0,-.016/i.y-p)*f,v*c)}}return(u-ca(.012,ao(.023,u)))*f}function As(e,t,n,o){let r=1/0;if(n&&e>-16&&e<14&&t>-19&&t<14&&(r=vv(n[0]*e+n[8]*t+n[12],n[2]*e+n[10]*t+n[14])),t>6&&t<22&&e>4&&e<17&&(r=ao(r,.96*ca(0,fu(e,t)))),t<-10&&e<0&&e>-17){let a=e+7.86,s=t+19.78;r=ao(r,Do(.849*a+.529*s,.529*a-.849*s,.622,2.778))}if(e>18&&e<35&&t>-10&&t<6){let a=e-26.71,s=t+2.185,i=ls(.788*a+.6157*s),h=ls(.6157*a-.788*s);r=ao(r,Do(i-.882,h-.338,.112,.111),.249+Do(i,h,.954,.37))}if(e>2&&e<21&&t>-15&&t<0&&(r=ao(r,Do(e-8.956,t+8.255,.109,.105),Do(e-14.102,t+7.162,.109,.105))),o&&e>34){let a=e-o.x,s=t-o.z;r=ao(r,Do(a,s,.27,.75),Do(a-o.rug.f,s-o.rug.r,o.rug.halfF+.03,o.rug.halfR+.03),Do(a-o.creel.f,s-o.creel.r,.34,.34))}return r}function S0(e,t){return .5+.31*Math.sin(2.32*e+2.83*t+.41*Math.sin(1.1*t-.3*e))+.19*Math.sin(4.17*e-5.16*t)}function zd(e,t,n,o,r){let a=e.attributes.position,s=e.attributes._height??e.attributes._height4,i=o?.tex?.image,h=o?.uniforms.uGroundBox.value,u=i?.data,A=i?.width,f=i?.height,c=t.x,m=t.z;return(d,v,p,w,b,g=0)=>{let E=As(d,p,n,r),I=1/0;if(u&&v<.6){let R=(d-h.x)*A/h.z-1,_=(p-h.y)*f/h.w-1,S=Math.floor(R),Q=Math.floor(_),k=R-S,D=_-Q;if(S>=0&&S<A-1&&Q>=0&&Q<f-1){let F=4*(S+Q*A)+3,z=F+4*A,L=u[F]+(u[F+4]-u[F])*k,H=u[z]+(u[z+4]-u[z])*k,G=8-(L+(H-L)*D)*(16/255);if(G<2.3){if(G<.044)return 0;let N=Ac(d,p),P=S0(d,p),O=.075+.403*N-(.6-.36*N)*P,K=G-O;if(K<.133)return 0;E=ao(E,K*(.85+.15*ao(1,K/.75))),I=.22+.205*P+.54*G}else E=ao(E,G)}}if(E<.035)return 0;if(E>5.84||(E-.39)*g>.68)return 32767;let x=0,l=0;for(let R=w;R<w+b;R++){let _=a.getX(R)*c,S=a.getZ(R)*m;x=ca(x,_*_+S*S),l=ca(l,s.getX(R))}let y=Dd(x),B=.367*l,C=E-.022,M=y+B,T=C<M?C/M:(C-B)/ca(1e-4,y);return I<1/0&&(l>I&&(T=ao(T,I/l)),l*ao(1,T)<.115)||T<.081?0:ao(32767,Math.floor(T*(32767/8)))}}var{smoothstep:la}=Dt,Mc=[];for(let[e,t]of[bc,Bc,Ic].entries()){let n=0;for(let o=1;o<t.length;o++){let[r,a]=t[o-1],s=t[o][0]-r,i=t[o][1]-a,h=Math.hypot(s,i);Mc.push({x:r,z:a,along:n,route:e,len:h,u:s/h,v:i/h}),n+=h}}function Fd(e,t){let n=t===1?1:la(e,1.14,2.4),o=t===0?la(e,13,16):t===1?la(e,14,16):la(e,10,12);return n*(1-o)}function xv(e,t){let n=2,o,r,a;for(let f of Mc){let c=e-f.x,m=t-f.z;if(Math.abs(c)>2||Math.abs(m)>2)continue;let d=c*f.u+m*f.v,v=m*f.u-c*f.v,p=Math.max(0,Math.min(d,f.len)),w=(d-p)**2+v*v;w>=n||(n=w,o=f,r=p,a=v)}if(!o)return 0;let s=o.route,i=o.along+r,h=Math.abs((a<0?-1:1)*Math.sqrt(n)-Js(i,s))/Xs(i,s),u=1-la(h,.22,1.13),A=la(h,.75,1.16)*(1-la(h,1.16,1.86));return Fd(i,s)*(-.072*u+A*(.023+.012*Math.sin(i*4.3)))}function yv(e,t,n,o){e.updateWorldMatrix(!0,!1);let r=e.geometry,a=r.attributes.position,s=r.index.array,i=e.matrixWorld,h=new J(0,1,0).transformDirection(i),u=new J().setFromMatrixScale(i);if(h.y<.999)throw Error("Expected upright island");let A=new Float32Array(a.count*3),f=new Uint8Array(a.count),c=new J,m=new Map;for(let d=0;d<a.count;d++){if(c.fromBufferAttribute(a,d).applyMatrix4(i),c.y<.09&&c.y>-.04){let v=cu(n,c.x,c.y,c.z,o);v!==c.y&&(a.setY(d,a.getY(d)+(v-c.y)/u.y),c.y=v)}if(c.x>-12&&c.x<28&&c.z>-19&&c.z<16&&c.y>.14){let v=xv(c.x,c.z)+fs(c.x,c.y,c.z,t);v!==0&&(a.setY(d,a.getY(d)+v/u.y),c.y+=v,f[d]=1)}n&&c.y<.17&&c.y>-.058&&(c.z>13&&c.z<18&&c.x>8&&c.x<14||c.z<-16&&c.z>-21&&c.x>-11&&c.x<-6)&&(f[d]=1),c.toArray(A,d*3)}a.needsUpdate=!0;for(let d=0;d<s.length;d+=3){if(!(f[s[d]]||f[s[d+1]]||f[s[d+2]]))continue;let v=3*s[d],p=3*s[d+1],w=3*s[d+2],b=A[v],g=A[v+2],E=A[p]-b,I=A[p+2]-g,x=A[w]-b,l=A[w+2]-g,y=E*l-I*x;if(Math.abs(y)<1e-7)continue;let B={i:v,j:p,l:w,x:b,z:g,u:E,v:I,a:x,b:l,det:y};for(let C=Math.floor(b+Math.min(0,E,x));C<=b+Math.max(0,E,x);C++)for(let M=Math.floor(g+Math.min(0,I,l));M<=g+Math.max(0,I,l);M++){let T=128*C+M;m.has(T)||m.set(T,[]),m.get(T).push(B)}}return(d,v)=>{for(let p of m.get(Math.floor(d)*128+Math.floor(v))||[]){let w=d-p.x,b=v-p.z,g=(w*p.b-b*p.a)/p.det,E=(b*p.u-w*p.v)/p.det;if(g>=-1e-5&&E>=-1e-5&&g+E<=1.00001){let I=A[p.i+1],x=A[p.j+1]-I,l=A[p.l+1]-I;return{y:I+g*x+E*l,sx:(x*p.b-l*p.v)/p.det,sz:(l*p.u-x*p.a)/p.det}}}}}function Ld([e,t,n],o){let r=Math.atan2(n,e),a=1+.075*Math.cos(3*r+o)+.035*Math.cos(5*r+2.3*o);return[e*a,t>0?t**.34*(1+.1*Math.sin(2.1*e+o)*Math.cos(1.7*n-o)):t,n*a]}function wv(e,t=.022){let n=0;for(let o of[.12,.35,.7])for(let r=0;r<16;r++)n=Math.max(n,e(r/16*2*Math.PI,o)+.007);return Math.min(t,n)}function Hd(e,t,n,o){let r=yv(e,t,n,o),a=1366,s=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,i=[],h=[],u=[],A=[],f=[],c=new it,m=0;function d(y,B,C,M,T,R,_,S=!1){let Q=r(y,B);if(!Q||Math.abs(Q.sx)+Math.abs(Q.sz)>.65)return;c.set(_);let k=Math.cos(T),D=Math.sin(T);for(let U=0,q=1+5*(C>.12?9:6);U<q;U++)s();let F=Math.imul(Math.round(y*991),73856093)^Math.imul(Math.round(B*991),19349663)|1,z=()=>(F=Math.imul(F,1664525)+1013904223>>>0)/4294967296,L=C>.12,H=L?22:C>=.049?13:7,G=L?6:C>=.049?4:2,N=i.length/3,P=++m*.618034%1,O=mc({lobes:[z()*6.28,z()*6.28,z()*6.28],deep:[.05+.09*z(),.03+.05*z(),.04*z()],lean:(z()-.5)*.5,off:[(z()-.5)*.3,(z()-.5)*.3],big:L}),K=6.28*P;S&&(Q.y+=wv((U,q)=>{let[W,V,oe]=Ld(O(U,q),K),te=k*C*W-D*M*oe,se=D*C*W+k*M*oe,$=r(y+te,B+se);return $?$.y-(Q.y+Q.sx*te+Q.sz*se+R*V):-1})),pc(S?(U,q)=>Ld(O(U,q),K):O,H,G,N,(U,q,W,V)=>{let oe=k*C*U-D*M*W,te=D*C*U+k*M*W,se=Q.y+Q.sx*oe+Q.sz*te,$=V===0?r(y+oe,B+te):null;i.push(y+oe,$?Math.min($.y,se)-.012-.05*C:se+R*q,B+te),h.push(c.r,c.g,c.b),A.push(S?-C:C),f.push(P,S?1-Math.max(0,Math.cos(-.34+(Math.PI/2+.34)*(V/G)**.62)):q)},u,S?.62:1)}let v=[11310198,12493958,12034437,9865077,14401427,11702640];for(let y of Mc){let B=s()*y.len,C=y.along+B,M=y.route;if(Fd(C,M)<.78||s()<.25)continue;let T=s()<.5?-1:1,R=Js(C,M)+T*Xs(C,M)*(.62+s()*.51),_=y.x+y.u*B-y.v*R,S=y.z+y.v*B+y.u*R,Q=Math.atan2(y.v,y.u),k=s()<.39?.122+s()*.1:.052+s()*.05;d(_,S,k*1.12,k*(.8+.26*s()),Q+s()*2-1,.009+.055*k,v[Math.floor(s()*5)],!0)}let p=u.length,w=i.length/3,b=0;if(n){let C=function(M,T,R,_,S,Q){let k=Math.cos(R),D=Math.sin(R);for(let F=0;F<S;F++){let z=F?_*(.09+.49*s()**2):_,L=F?(s()-.5)*Q:0,H=F?(s()-.5)*(.34+.65*z):0,G=M+k*L-D*H,N=T+D*L+k*H,P=r(G,N);if(!P||P.y<o-.23*z||P.y>o+.04||B.some(([U,q,W])=>(G-U)**2+(N-q)**2<(.88*(z+W))**2))continue;B.push([G,N,z]);let O=.002+z*(.21+.24*s()),K=y[Math.floor(s()*y.length)];d(G,N,z,z*(.55+.33*s()),R+.9*(s()-.5),O,K)}};a=941;let y=[8552050,9073496,6643286,9535601,11244652,12692878],B=[];C(9.49,15.72,-.89,.108,18,1.37),C(10.1,15.43,-.76,.037,10,.79),C(11.73,14.64,.34,.065,13,1),C(12.45,15.28,.79,.15,17,1.32),C(12.01,15.11,.66,.048,8,.66),C(-9.76,-17.37,-.7,.106,12,.92),C(-8.09,-18.62,-.58,.096,13,1.17),a=409,b=u.length;for(let M of Mc){if(M.route===1)continue;let T=M.route===0?13.6:10.2,R=Xs(M.along,M.route);if(!(M.along<T))for(let _=0;_<2;_++){let S=s()*M.len,Q=_%2?1:-1,k=s()<.34,D=k?.085+.1*s():.026+.045*s(),F=Js(M.along+S,M.route)+Q*R*(.66+.42*s()),z=M.x+M.u*S-M.v*F,L=M.z+M.v*S+M.u*F,H=r(z,L);if(!(!H||H.y<o+.012||B.some(([G,N,P])=>(z-G)**2+(L-N)**2<(D+P)**2))){B.push([z,L,D]),d(z,L,D,D*(.55+.3*s()),s()*6,.01+.17*D,v[Math.floor(s()*5)]);for(let G=0;G<1+(k?1:0);G++){let N=6.28*s(),P=D*1.3+.22*s(),O=.01+.022*s();d(z+P*Math.cos(N),L+P*Math.sin(N),O,O*(.55+.4*s()),s()*5,.005+.3*O,v[Math.floor(s()*6)])}}}}}let g=new ot;g.setAttribute("position",new De(i,3)),g.setAttribute("color",new De(h,3)),g.setAttribute("girth",new De(A,1)),g.setAttribute("worn",new De(f,2)),g.setIndex(u),g.computeVertexNormals();let E=new Ie(g,new ct({vertexColors:!0,side:at}));E.name="path_shale",E.userData.shingleTriangles=(u.length-p)/3,E.userData.landingTriangles=b?(u.length-b)/3:0;let I=u.length>p;I&&(E.userData.early=!0,E.onBeforeRender=(y,B,C)=>{let{x:M,y:T,z:R}=C.position,_=(M-11)**2+(R-15)**2+T*T<36**2||(M+9)**2+(R+18)**2+T*T<36**2;g.setDrawRange(0,_?u.length:p)});let x=I?`
    if(gl_VertexID>=${w}){
      vec3 offset=position-cameraPosition;
      transformed.y-=.112*smoothstep(400.,1024.,dot(offset,offset));
    }`:"",l=E.material;return l.customProgramCacheKey=()=>"worn-path-"+w,l.onBeforeCompile=y=>{y.uniforms.uGardenBrush=ho(),y.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn,vWornAt,vWornN;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      ${x}
      vWorn=vec3(worn,girth);vWornAt=position;vWornN=normal;`),y.fragmentShader=Tn+`varying vec3 vWorn,vWornAt,vWornN;
`+os+y.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(v)*vec3(1.16,1.,.76),.45)*k,.74*up); }`)},E}function Nd(e,t,n,o,r){let a=[],s=[],i=[],h=[],u=[-1,1],A=2477,f=()=>(A=Math.imul(A,1664525)+1013904223>>>0)/4294967296;function c(m,d){let v=Ac(m,d),p=S0(m,d);if(v>.46||f()+.92*v>1.13*p-.28||As(m,d,n,o)<.63)return;let w=e(m-.18,d)-e(m+.18,d),b=e(m,d-.18)-e(m,d+.18),g=Math.atan2(b,w),E=g+.8*(f()-.5),I=Math.cos(g),x=Math.sin(g),l=.62+.25*p+.36*f(),y=new it(6260064),B=new it(13752944).lerp(new it(10009956),f());for(let C=0;C<4;C++){let M=E+(C-1.5)*.69+.46*(f()-.5),T=Math.cos(M),R=Math.sin(M),_=(f()-.5)*.11,S=.039+.043*(C%2),Q=m-I*S-x*_,k=d-x*S+I*_,D=e(Q,k)-.017,F=l*(.094+.097*f()),z=l*(.154+.184*f()),L=l*(.009+.007*f()),H=(.95+.2*f())*F,G=Math.min(.57,Math.sqrt(2.2*H)),N=B.clone().multiplyScalar(.85+.32*f()),P=y.clone().lerp(N,.26),O=y.clone().lerp(N,.61),K=a.length/3,U=C%2?.6:-.6,q=(W,V,oe,te,se)=>{let $=oe+U*W*(1-se)*.28;a.push(Q+T*W-R*$,D+V+U*oe,k+R*W+T*$);let ee=oe<0?.89:1.06;s.push(te.r*ee,te.g*ee,te.b),i.push(Q,D,k,se*G)};for(let W of u)q(0,0,W*L*.12,y,0);for(let W of u)q(.23*z,.41*F,W*L*.89,P,.33);for(let W of u)q(.56*z,.755*F,W*L*.53,O,.66);q(z,H,0,N,1);for(let W=K;W<K+4;W+=2)h.push(W,W+2,W+1,W+1,W+2,W+3);h.push(K+4,K+6,K+5)}}if(r){let{N:m,x0:d,z0:v,cw:p,ch:w,h:b}=r,g=.0225;for(let E=0;E<m-1;E++)for(let I=0;I<m-1;I++){let x=I+m*E,l=b[x],y=b[x+1],B=b[x+m],C=d+(I+.5)*p,M=v+(E+.5)*w;l<g!=y<g&&c(C+p*(g-l)/(y-l),M),l<g!=B<g&&c(C,M+w*(g-l)/(B-l))}}return M0(a,s,i,h,t,"path_grass")}function M0(e,t,n,o,r,a,s=null){let i=new ot;i.setAttribute("position",new De(e,3)),i.setAttribute("color",new De(t,3)),i.setAttribute("baseAndT",new De(n,4)),i.setIndex(o);let h=new Float32Array(e.length);for(let f=1;f<h.length;f+=3)h[f]=1;i.setAttribute("normal",new Fe(h,3));let u=new ct({side:at,vertexColors:!0});u.customProgramCacheKey=()=>s?"verge-near":"verge",u.onBeforeCompile=f=>{f.fragmentShader&&(f.fragmentShader=f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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

    `)};let A=new Ie(i,u);return A.name=a,A}var{min:kc,max:Ev,abs:us,sin:Rc,cos:Qc,sqrt:Pd,PI:Gd}=Math,bv=.62;function Od(e,t){return us(e-Nn.x)<Nn.w/2+.2&&t>0||us(e-1.466)<1.16&&t<-7?0:t>0&&kc(us(e+1.921),us(e-5.838))<.62?.55:1}function Wd(e,t,n,o=!1){let r=[],a=[],s=[],i=[],h=new Ze().fromArray(n).invert(),u=4127,A=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,f=new J,c=new J,m=[new it(6063680),new it(10011234)],d=[new it(7310652),new it(11979872)],v=[new it(9075524),new it(15519882)];function p(l,y,B,C,M,T,R,_,[S,Q],k){let D=r.length/3,F=-M,z=C,L=.86+.28*A(),H=(P,O)=>{let K=_*P*P,U=R*O*(P<.01?.45:1),q=S.clone().lerp(Q,P**1.2);r.push(l+C*K+F*U,y+T*P*(1-.13*P*_/T),B+M*K+z*U);let W=L*(O<0?.9:1.05)*(.78+.22*kc(1,P*2.4));a.push(q.r*W,q.g*W,q.b*W),s.push(l,y,B,P*k)},G=o?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[P,O]of G)H(P,-O),H(P,O);H(1,0);let N=D+G.length*2-2;for(let P=D;P<N;P+=2)i.push(P,P+2,P+1,P+1,P+2,P+3);i.push(N,N+2,N+1)}let{x:[w,b],z:[g,E]}=xt;for(let[l,y,B,C,M,T,R]of[[w,E,1,0,0,1,b-w],[w,g,1,0,0,-1,b-w],[w,g,0,1,-1,0,E-g],[b,g,0,1,1,0,E-g]])for(let _=-.04;_<R+.04;_+=.06+.085*A()){let S=.5+.5*Rc(_*2.1+l*3+y)*Qc(_*.83+y*2+1),Q=.015+.1*A()*A(),k=l+B*_+M*Q,D=y+C*_+T*Q,F=Od(k,D),z=A()>.34+.8*S,L=A()<.13,H=A()<.1,G=A();if(!F)continue;f.set(k,0,D).applyMatrix4(h);let N=e(f.x,f.z)+fs(f.x,e(f.x,f.z),f.z,n)-.03,P=z?.1+.07*A():F*(.17+.28*S*(.45+.55*A())),O=o||z?3:L?4:5;for(let K=0;K<O;K++){let U=((K+.5)/O-.5)*Gd*.92+(A()-.5)*.35,q=M*Qc(U)+B*Rc(U),W=T*Qc(U)+C*Rc(U);c.set(q,0,W).transformDirection(h);let V=H&&K===1,oe=P*(V?1.45:.62+.55*A())*(L?.62:1),te=V?.0045:L?.03+.014*A():.014+.013*A();p(f.x+(A()-.5)*.05*c.z,N,f.z-(A()-.5)*.05*c.x,c.x,c.z,oe,te*(o?L?.8:1.25:1),oe*(V?.22:L?.95:.34+.5*A()),V?v:G+.3*A()>.58?d:m,kc(.42,Pd(Ev(.02,oe))*.62))}}for(let[l,y,B,C,M,T,R]of[[w,E,1,0,0,1,b-w],[w,g,1,0,0,-1,b-w],[w,g,0,1,-1,0,E-g],[b,g,0,1,1,0,E-g]]){let _=Math.round(R*(o?30:34));for(let S=0;S<_;S++){let Q=-.5+(R+1)*A(),k=.1+bv*A(),D=l+B*Q+M*k,F=y+C*Q+T*k,z=2*Gd*A(),L=A(),H=A(),G=A();if(!Od(D,F)||T>0&&us(D-Nn.x)<Nn.w/2+.4+.5*k||T<0&&us(D-1.466)<1.3)continue;f.set(D,0,F).applyMatrix4(h);let N=e(f.x,f.z),P=N+fs(f.x,N,f.z,n)-.03,O=(.13+.17*H)*(.7+.55*k);c.set(Qc(z),0,Rc(z)),p(f.x,P,f.z,c.x,c.z,O,(.015+.014*H)*(o?1.4:1),O*(.25+.45*G),L>.55?d:m,kc(.42,Pd(O)*.62))}}let I=M0(r,a,s,i,t,"wall_grass"),x=I.geometry.index;return I.userData.lod={near:x,far:new Fe(new x.array.constructor(0),1),on:"near"},I}var Ud=1,qd=e=>e.toArray?e.toArray():e,Bv=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Tc=e=>{let t=Math.hypot(e[0],e[1],e[2]);return[e[0]/t,e[1]/t,e[2]/t]},Vd=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],R0=(e,t)=>e[t].kids.reduce((n,o)=>e[o].r>e[n].r?o:n,e[t].kids[0]);function Iv(e,t,n){return R0(e,t)===n?Math.min(e[t].r,e[n].r*1.25):e[n].r*1.08}function Kd(e,t,n,o){let r=(i,h)=>Tc(Bv(qd(e[h].p),qd(e[i].p))),a=r(t,n);if(o===0&&e[t].parent>=0&&R0(e,t)===n){let i=r(e[t].parent,t);a=Tc([a[0]+i[0],a[1]+i[1],a[2]+i[2]])}if(o===1&&e[n].kids.length){let i=r(n,R0(e,n));a=Tc([a[0]+i[0],a[1]+i[1],a[2]+i[2]])}let s=Tc(Vd(a,Math.abs(a[1])<.95?[0,1,0]:[1,0,0]));return{t:a,u:s,w:Vd(a,s)}}var Yd=e=>{let t=Math.sin(e*12.9898+4.1)*43758.5453;return .05+.95*(t-Math.floor(t))},Dc=`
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
}`;function jd({grown:e,atlas:t,barkMap:n,leafCutout:o,domes:r,sun:a,shadow:s,shadowFrag:i,tree:h,time:u,paint:A,trunk:f,wind:c,sceneSun:m,sceneLive:d}){let{nodes:v,L:p}=e,w=new J(0,1,0),b=a.value.clone().normalize().lerp(new J(.92,.6,-.1).normalize(),.45).normalize(),g=(ce,pe)=>{let re=ce.clone().normalize(),ae=new J().crossVectors(Math.abs(re.y)<.95?w:new J(1,0,0),re).normalize(),be=new J().crossVectors(re,ae),Re=new Map,Te=He=>Math.floor(He.dot(ae)/pe)*4096+Math.floor(He.dot(be)/pe);for(let He of p){let ne=Te(He.c),ye=He.c.dot(re),Ae=Re.get(ne);(Ae===void 0||ye>Ae)&&Re.set(ne,ye)}return He=>{let ne=0,ye=0,Ae=Math.floor(He.dot(ae)/pe),Me=Math.floor(He.dot(be)/pe);for(let Y=-1;Y<=1;Y++)for(let le=-1;le<=1;le++){let Be=Re.get((Ae+Y)*4096+Me+le);if(Be!==void 0){let _e=Y||le?.5:1;ne+=Be*_e,ye+=_e}}return ye?Math.max(0,ne/ye-He.dot(re)):0}},E=g(b,.35),I=g(new J(.1,1,.05),.45),x=r.map(ce=>({c:new J(...ce.c),r:new J(...ce.r)})),l=ce=>{let pe=-1e9,re=w.clone();for(let ae of x){let be=ce.clone().sub(ae.c).divide(ae.r),Re=1-be.length();Re>pe&&(pe=Re,re=be.divide(ae.r).normalize())}return re},y=ce=>Object.assign(ce.uniforms,{uSunG:{value:b},uTrunkSway:h.uTrunk,uTreeBase:h.uBase,uTreeHeight:h.uHeight,uGTime:u,uWindDir:{value:c.dir},uWindAdv:{get value(){return c.adv}},uRock:h.uFlutter,uPaintV:{value:A.tex},uPaintBox:{value:A.box},uShMatrix:s.matrix,uShMap:s.map,uShSize:s.size,uShOn:s.on,uShLite:s.lite}),B=[],C=[],M=[],T=[],R=[],_=[],S=[],Q=[],k=[];p.forEach((ce,pe)=>{let re=new J().crossVectors(ce.n,ce.t).normalize(),ae=ce.s*.4,be=ce.s*.55,Re=Math.exp(-.5*E(ce.c)),Te=Math.exp(-.42*I(ce.c)),He=l(ce.c),ne=v[ce.k].p,ye=Yd(ce.k),Ae=ce.cell%4/4,Me=(ce.cell/4|0)/4,Y=.01,le=pe*4;for(let[Be,_e,Qe,nt]of[[-1,-.15,0,0],[1,-.15,1,0],[1,1.85,1,1],[-1,1.85,0,1]])B.push(ce.c.x+re.x*Be*ae+ce.t.x*_e*be,ce.c.y+re.y*Be*ae+ce.t.y*_e*be,ce.c.z+re.z*Be*ae+ce.t.z*_e*be),C.push(Ae+Y+Qe*(.25-2*Y),Me+Y+(1-nt)*(.25-2*Y)),M.push(Re,Te),T.push(ce.c.x,ce.c.y,ce.c.z),R.push(ce.seed),_.push(ce.n.x,ce.n.y,ce.n.z),S.push(He.x,He.y,He.z),Q.push(ne.x,ne.y,ne.z,ye);k.push(le,le+1,le+2,le,le+2,le+3)});let D=new ot;D.setAttribute("position",new De(B,3)),D.setAttribute("uv",new De(C,2)),D.setAttribute("aLight",new De(M,2)),D.setAttribute("aLeaf",new De(T,3)),D.setAttribute("aSeed",new De(R,1)),D.setAttribute("aLeafN",new De(_,3)),D.setAttribute("aHull",new De(S,3)),D.setAttribute("aClus",new De(Q,4)),D.setIndex(k),D.computeBoundingSphere();let F=new ct({map:t,alphaTest:.5,side:at});F.onBeforeCompile=ce=>{y(ce),ce.vertexShader=`attribute vec2 aLight; attribute vec3 aLeaf; attribute float aSeed; attribute vec3 aLeafN; attribute vec3 aHull; attribute vec4 aClus;
      uniform vec3 uSunG; uniform mat4 uShMatrix; uniform sampler2D uPaintV; uniform vec4 uPaintBox;
      varying vec4 vShCoord; varying float vLit, vSky, vGlow, vUnder, vSeed, vPaint, vPW, vClus, vFar;
${Dc}
`+ce.vertexShader.replace("#include <project_vertex>",`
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
      #include <project_vertex>`),ce.fragmentShader=`varying float vLit, vSky, vGlow, vUnder, vSeed, vPaint, vPW, vClus, vFar;
`+i+ce.fragmentShader.replace("#include <map_fragment>",o).replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},F.customProgramCacheKey=()=>"grown-leaves-2";let z=new Ie(D,F);z.name="GrownLeaves",z.castShadow=!0,z.renderOrder=1;let L=(ce,pe)=>{let re=new Vr({depthPacking:qr});return re.onBeforeCompile=ae=>{y(ae),ae.vertexShader=ce(ae.vertexShader)},re.customProgramCacheKey=()=>pe,re};z.customDepthMaterial=L(ce=>`attribute vec3 aLeaf; attribute float aSeed; attribute vec4 aClus;
${Dc}
`+ce.replace("#include <project_vertex>",`
      { float h = clamp((aLeaf.y - uTreeBase) / max(uTreeHeight, 1.0), 0.0, 1.0);
        vec3 rel = transformed - aLeaf; float f = .10 * sin(uGTime * 3.1 + aSeed * 37.) * h;
        vec3 q = aLeaf + rel + vec3(0., f * rel.x, f * rel.z * .5);
        q = aClus.xyz + rockAbout(q - aClus.xyz, aClus.xyz, aClus.w);
        transformed = q + trunkShift(aLeaf.y); }
      #include <project_vertex>`),"grown-leaves-depth-v2");let H=[],G=[],N=[],P=[],O=[],K=[],U=[],q=[],W=new Float32Array(v.length);for(let ce=1;ce<v.length;ce++)W[ce]=W[v[ce].parent]+v[ce].p.distanceTo(v[v[ce].parent].p);let V=f.uv.v0+f.uv.dv*(v[0].p.y-f.cutY),oe=f.uv.dv,te=f.uv.u0+.5,se=new Int32Array(v.length).fill(-1);for(let ce=e.hangFrom;ce<v.length;ce++){let pe=ce;for(;pe>=e.hangFrom;)pe=v[pe].parent;se[ce]=pe}let $=(ce,pe)=>[Math.exp(-.5*E(ce)),Math.exp(-.42*I(ce)),pe],ee=(ce,pe,re,ae,be,Re,Te)=>{let[He,ne]=$(ce,re);for(let ye=0;ye<=ae;ye++){let Ae=ye/ae*Math.PI*2,Me=[0,1,2].map(Y=>pe.u[Y]*Math.cos(Ae)+pe.w[Y]*Math.sin(Ae));Te.push(H.length/3),H.push(ce.x+Me[0]*re,ce.y+Me[1]*re,ce.z+Me[2]*re),G.push(...Me),N.push(te+Ud*ye/ae,be),P.push(te+Ud*ye/ae,be),O.push(0),K.push(He,ne,re),U.push(...Re)}};for(let ce=1;ce<v.length;ce++){let pe=v[ce],re=pe.parent,ae=v[re];if(pe.p.distanceTo(ae.p)<1e-4)continue;let be=Iv(v,re,ce),Re=Math.max(be,pe.r),Te=Re>.15?16:Re>.08?12:Re>.03?6:4,He=[],ne=[],ye=se[ce]>=0?[v[se[ce]].p.x,v[se[ce]].p.y,v[se[ce]].p.z,Yd(se[ce])]:[0,0,0,0];ee(ae.p,Kd(v,re,ce,0),be,Te,V+oe*W[re],ye,He),ee(pe.p,Kd(v,re,ce,1),pe.kids.length?pe.r:pe.r*.12,Te,V+oe*W[ce],ye,ne);for(let Ae=0;Ae<Te;Ae++)q.push(He[Ae],ne[Ae],He[Ae+1],He[Ae+1],ne[Ae],ne[Ae+1])}let Z=e.junction,he=H.length/3;if(Z){let ce=new J;for(let pe=0;pe<Z.count;pe++){ce.fromArray(Z.P,pe*3);let[re,ae]=$(ce,.25);H.push(Z.P[pe*3],Z.P[pe*3+1],Z.P[pe*3+2]),G.push(Z.N[pe*3],Z.N[pe*3+1],Z.N[pe*3+2]),N.push(Z.UV[pe*2],Z.UV[pe*2+1]),P.push(Z.UV2[pe*2],Z.UV2[pe*2+1]),O.push(Z.W[pe]),K.push(re,ae,.25),U.push(0,0,0,0)}for(let pe of Z.I)q.push(he+pe)}let fe=new ot;fe.setAttribute("position",new De(H,3)),fe.setAttribute("normal",new De(G,3)),fe.setAttribute("uv",new De(N,2)),fe.setAttribute("aUv2",new De(P,2)),fe.setAttribute("aBlend",new De(O,1)),fe.setAttribute("aLight",new De(K,3)),fe.setAttribute("aRock",new De(U,4)),fe.setIndex(q),fe.computeBoundingSphere();let ue=new ct({map:n||Object.assign(new Qo(new Uint8Array([140,110,80,255]),1,1),{needsUpdate:!0})});ue.onBeforeCompile=ce=>{y(ce),Object.assign(ce.uniforms,{uSceneSun:m,uSceneLive:d,uForkY:{value:v[0].p.y}}),ce.vertexShader=`attribute vec3 aLight; attribute vec2 aUv2; attribute float aBlend; attribute vec4 aRock; uniform mat4 uShMatrix;
      varying vec4 vShCoord; varying float vSunB, vSkyB, vBlend, vGirth; varying vec3 vNB, vWB; varying vec2 vUv2;
${Dc}
`+ce.vertexShader.replace("#include <project_vertex>",`
      { vec3 P0 = transformed;
        if (aRock.w > 0.) transformed = aRock.xyz + rockAbout(transformed - aRock.xyz, aRock.xyz, aRock.w);
        transformed += trunkShift(P0.y);
        vNB = normalize(normal); vWB = P0; vSunB = aLight.x; vSkyB = aLight.y; vGirth = aLight.z; vUv2 = aUv2; vBlend = aBlend; vShCoord = uShMatrix * vec4(transformed, 1.); }
      #include <project_vertex>`),ce.fragmentShader=`uniform vec3 uSunG, uSceneSun; uniform float uSceneLive, uForkY; varying float vSunB, vSkyB, vBlend, vGirth; varying vec3 vNB, vWB; varying vec2 vUv2;
`+i+ce.fragmentShader.replace("#include <map_fragment>","vec3 barkTex = mix(texture2D(map, vMapUv).rgb, texture2D(map, vUv2).rgb, vBlend);").replace("#include <opaque_fragment>",`
      float shadow = meadowShadow();
      vec3 key = normalize(mix(vec3(.840, .242, .485), uSceneSun, uSceneLive));
      float fs = sceneFacing(vNB, key) * mix(1., shadow, uSceneLive);
      vec3 trunkLook = barkTex * vec3(.94, .94, .91) * mix(1., (.40 + .72 * fs) * sceneShadowContrast(fs), uSceneLive);
      float f = smoothstep(-.1, .7, dot(normalize(vNB), uSunG)) * vSunB * mix(1., shadow, .6);
      vec3 crownLook = (mix(vec3(.050, .044, .040), vec3(.30, .24, .17), f) + vec3(.02, .03, .045) * vSkyB)
                     * clamp(.95 + .30 * (dot(barkTex, vec3(.2126, .7152, .0722)) / .20 - 1.), .70, 1.25);
      outgoingLight = mix(trunkLook, crownLook, max(smoothstep(uForkY + .3, uForkY + 1.8, vWB.y), 1. - smoothstep(.04, .09, vGirth)));
      #include <opaque_fragment>`)},ue.customProgramCacheKey=()=>"grown-bark-2";let ge=new Ie(fe,ue);ge.name="GrownBark",ge.castShadow=!0,ge.customDepthMaterial=L(ce=>`attribute vec4 aRock;
${Dc}
`+ce.replace("#include <project_vertex>",`
      { vec3 P0 = transformed;
        if (aRock.w > 0.) transformed = aRock.xyz + rockAbout(transformed - aRock.xyz, aRock.xyz, aRock.w);
        transformed += trunkShift(P0.y); }
      #include <project_vertex>`),"grown-bark-depth-v2");let me=new Xt(.27,.42,1,10,1,!0),[Ce,ke]=[new J(...f.base),v[0].p],Se=new Ie(me,new ct({colorWrite:!1,depthWrite:!1}));Se.position.copy(Ce).lerp(ke,.5),Se.scale.set(1,Ce.distanceTo(ke),1),Se.quaternion.setFromUnitVectors(w,ke.clone().sub(Ce).normalize()),Se.castShadow=!0,Se.name="GrownTrunkShadow";for(let ce of[ge,z,Se])ce.userData.shadowDynamic=!0;return console.info(`tree: grown, ${v.length} nodes (${v.length-e.hangFrom} hanging), ${p.length} leaves, ${q.length/3} bark triangles (${Z?Z.I.length/3:0} the fork's)`),[ge,z,Se]}var Cv=843534932,Sv=80,Mv=20,Rv=18,Qv=18;function Jd(e){let t=new DataView(e);if(t.getUint32(0,!0)!==Cv)throw new Error("tree-grown.bin: not a grown tree (TRG2)");let n=t.getUint32(4,!0),o=t.getUint32(8,!0),r=[0,1,2].map(m=>t.getFloat32(12+m*4,!0)),a=m=>t.getFloat32(40+m*4,!0),s=t.getUint32(32,!0),i=t.getUint32(36,!0),h={cutY:t.getFloat32(24,!0),hangFrom:t.getUint32(28,!0),run:{u0:a(0),v0:a(1),dv:a(2)},treeBox:[[a(3),a(4),a(5)],[a(6),a(7),a(8)]],nodes:[],L:[],junction:null},{nodes:u,L:A}=h,f=Sv;for(let m=0;m<n;m++,f+=Mv){let d={p:new J(t.getFloat32(f,!0),t.getFloat32(f+4,!0),t.getFloat32(f+8,!0)),r:t.getFloat32(f+12,!0),parent:t.getInt32(f+16,!0),kids:[]};u.push(d),d.parent>=0&&u[d.parent].kids.push(m)}let c=m=>t.getInt8(f+m)/127;for(let m=0;m<o;m++,f+=Rv)A.push({c:new J(r[0]+t.getInt16(f,!0)/1e3,r[1]+t.getInt16(f+2,!0)/1e3,r[2]+t.getInt16(f+4,!0)/1e3),n:new J(c(6),c(7),c(8)).normalize(),t:new J(c(9),c(10),c(11)).normalize(),s:.1+t.getUint8(f+12)/255*.4,cell:t.getUint8(f+13),seed:t.getUint8(f+14)/255,k:t.getUint16(f+16,!0)});if(s){let m=h.junction={count:s,P:new Float32Array(s*3),N:new Float32Array(s*3),UV:new Float32Array(s*2),UV2:new Float32Array(s*2),W:new Float32Array(s),I:new Uint16Array(i)};for(let d=0;d<s;d++,f+=Qv){for(let v=0;v<3;v++)m.P[d*3+v]=r[v]+t.getInt16(f+v*2,!0)/1e3,m.N[d*3+v]=t.getInt8(f+6+v)/127;m.W[d]=t.getUint8(f+9)/255;for(let v=0;v<2;v++)m.UV[d*2+v]=t.getInt16(f+10+v*2,!0)/2048,m.UV2[d*2+v]=t.getInt16(f+14+v*2,!0)/2048}for(let d=0;d<i;d++,f+=2)m.I[d]=t.getUint16(f,!0)}return h.origin=r,h}var fa={x0:21.507,x1:37.507000000000005,y0:3.114,y1:21.114,trunk_base_world:[29.507,1.114,-3.097],painted_crown_extent_m:{dx:[-3.4000000000000004,6.9],dy:[4.3,15.2]},reference_trunk_base_px:[3013,1060],px_per_m:30.624,note:"V223: keep-probability of a leaf by its drawn (x, y) in the world; the painting crown relative to its own trunk base, placed on ours (scripts/crown_mask.py)"};var Xd=`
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
`;var Tv=ro.has("house"),$d={front:4.24,rear:4.28};function Zd(e,t,n,o,r,a,s){let i=u=>new t.Color(...u.map(A=>A/255)).convertSRGBToLinear(),h={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:i(n.lit_srgb)},uFrontLit:{value:i(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:i(n.shade_srgb)},uRearShade:{value:i(n.rear_shade_srgb)},uPlasterMedian:{value:i(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:i([127,128,110])},uPlasterSun:o,uPlasterLive:s,uLimeTile:Dn.lime,uShMatrix:r.matrix,uShMap:r.map,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:mn.rect,uHwOpenSpan:mn.span,uHwOpenNo:mn.no,uHwOpenKind:mn.kind};e.onBeforeCompile=u=>{Object.assign(u.uniforms,h),u.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+Vi+Ui+ia+ud+rs+Xd+a.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+u.fragmentShader.replace("#include <opaque_fragment>",`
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

      ${dd}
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
      ${Tv?`{


        float far=smoothstep(30.,55.,max(1./gl_FragCoord.w,60.));


        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${$d.rear},${$d.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var Dv={z:.958,top:4.55},_v={z:.99,top:4.538};function eh({v:e,tri:t,rod:n,grain:o,mark:r}){let a=Jn[0],s=(a.x[0]+a.x[1])/2,i=9794382,h=7096885,u=5850422,A=12161886,f=(p,w,b,g,E)=>{t(p,w,b,E),t(p,b,g,E)};function c(p,w,b,g,E,I,x,l,y,B,C=!1){let M=_=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([S,Q])=>{let k=S*E/2,D=Q*I/2,F=p(w+k,b+D,g+_);return F.uv=C?[D+b,k+w+_,.8]:[k+w,D+b+_,.8],F}),T=M(0),R=M(x);o(_=>_.uv),f(...R,l),f(...T.slice().reverse(),y);for(let _=0;_<4;_++){let S=(_+1)%4;f(T[_],T[S],R[S],R[_],_===2?B:y)}o(null)}function m(p,w){let b=-6.91+.558*w,g=4.218,E=.683*w,I=(T,R=0)=>{let _=.043-R;return[p(b-_,g+R,T),p(b+_,g+R,T),p(b+_,g+.144,T),p(b-_,g+.144,T)]},x=I(.01),l=I(.244),y=I(.25,.005);for(let T of[0,1,3]){let R=(T+1)%4;o(_=>[_.z+E,(T?_.y:_.x)+.59*E,.8]),f(x[T],x[R],l[R],l[T],h),f(l[T],l[R],y[R],y[T],i)}let B=.33*Math.sin(w*2.64);o(T=>{let R=T.x-s-b,_=R/.038+B;return[E+1.6*R,.37*E+.87*(T.y-g)-.016*_*_,.9]});let C=y[0],M=y[3];for(let T=1;T<=4;T++){let R=y[0].clone().lerp(y[1],T/4),_=y[3].clone().lerp(y[2],T/4);f(C,R,_,M,i),C=R,M=_}o(null)}function d(){let p=(x,l,y)=>e(s+x,l,a.hinge[1]+y),b={x:s+-1.11,z:a.hinge[1]+.235,plate:r()};c(p,-1.11,1.58,.031,.094,.224,.052,u,4470061,A),b.arm=r(),n(p(-1.11,1.65,.054),p(-1.11,1.7,.235),.015,u),n(p(-1.11,1.7,.235),p(-1.11,1.636,.235),.012,A);let g=(x,l,y)=>p(-1.11+y*Math.cos(x*Math.PI/3),l,.235+y*Math.sin(x*Math.PI/3)),E=[[1.274,.005],[1.315,.083],[1.335,.094],[1.55,.115],[1.568,.141],[1.636,.034],[1.656,.023]];function I(x,l){for(let y=x;y<l;y++){let[B,C]=E[y],[M,T]=E[y+1];for(let R=0;R<6;R++)f(g(R,B,C),g(R,M,T),g(R+1,M,T),g(R+1,B,C),[u,A,R%2?16764800:16770722,u,7823428,A][y])}}b.hood=r(),I(3,6),b.glass=r(),I(2,3),b.cage=r();for(let x=0;x<6;x++)n(g(x,1.33,.095),g(x,1.556,.122),.007,u);b.foot=r(),I(0,2),b.end=r();for(let x=0;x<23;x++)m(p,x);return v(e,Dv),b}function v(p,{z:w,top:b}){let g=-5.355,E=0;for(;g<8.285;){let I=Math.min(.36+.13*(.5+.5*Math.sin(E*2.39)),8.285-g),x=b+.006*Math.sin(E*1.73),l=.004*Math.sin(E*3.1+.6);c(p,g+I/2,(x+b-.08)/2,w-.03+l,I+.001,x-b+.08,.03,[10324588,10982517,9732452][E%3],8219731,11574396),g+=I,E++}c(p,1.465,b-.041,w-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:d,rear:()=>v((p,w,b)=>e(2.93-p,w,-7.025-b),_v)}}function th(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),r=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>r&&o>4.3&&e.setY(t,r)}}var cr={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},ds={v:.508,height:.056,run:.42};function oh(e){let{position:t,uv:n}=e.attributes,o=e.index,r=new Set,a=new Set;for(let i=0;i<o.count;i+=3){let h=[o.getX(i),o.getX(i+1),o.getX(i+2)],u=h.every(A=>(t.getX(A)<-4.95||t.getX(A)>7.87)&&t.getY(A)>4.3&&n.getY(A)>.74&&n.getY(A)<.775);h.forEach(A=>(u?r:a).add(A))}let s=0;for(let i of r)if(!a.has(i)){let h=t.getX(i),u=t.getY(i),A=t.getZ(i),f=u+.8167*Math.abs(A+3.5125)-8.057,c=Math.min(1,Math.max(0,h<0?-4.98-h:h-7.91)/.4);n.setXY(i,A*ds.run,ds.v+ds.height*Math.min(1,Math.max(0,c>.9?.5+f*3.2:c*.5))),s++}return{count:s,shared:r.size-s}}function nh(e){let{position:t,uv:n}=e.attributes,o=e.index,r=c=>{let m=t.getX(c),d=t.getY(c),v=t.getZ(c);return(m<cr.x[0]||m>cr.x[1])&&d>cr.y[0]&&d<cr.y[1]&&v>cr.z[0]&&v<cr.z[1]},a=c=>t.getX(c)>7.89&&t.getY(c)>.004&&t.getY(c)<.09&&t.getZ(c)>-5.85&&t.getZ(c)<-4.57,s=c=>t.getX(c)>7.88&&t.getX(c)<7.915&&t.getZ(c)>.705&&t.getZ(c)<.74&&t.getY(c)>3.9&&t.getY(c)<4.74,i=new Set,h=new Set,u=0,A=0;for(let c=0;c<o.count;c+=3){let m=[o.getX(c),o.getX(c+1),o.getX(c+2)];if(m.every(a)){for(let v=1;v<3;v++)o.setX(c+v,m[0]);u++}if(m.every(s)){for(let v=1;v<3;v++)o.setX(c+v,m[0]);A++}let d=m.every(r)?i:h;m.forEach(v=>d.add(v))}let f=0;for(let c of i)if(!h.has(c)){let m=t.getX(c),d=t.getY(c),v=t.getZ(c);n.setXY(c,(m+v)*ds.run,ds.v+ds.height*(d-cr.y[0])/(cr.y[1]-cr.y[0])),f++}return{count:f,shared:i.size-f,planks:u,ribbons:A}}function rh(e,t,n,o,r,a=[]){let s=(x,l,y)=>new e.Vector3(x,l,y),i=[],h=[],u=[],A=[],f=null,c,m=null;function d(x,l,y,B){let C=new e.Color(B),M=i.length/3;m?.all&&m.push(M,M+1,M+2);for(let T of[x,l,y]){T.formNormal&&A.push([i.length/3,T.formNormal]),i.push(T.x,T.y,T.z);let R=T.formTint||C;h.push(R.r,R.g,R.b),f?u.push(...f(T)):u.push(0,0,0)}}function v(x,l,y,B){let C=l.clone().sub(x).normalize(),M=C.clone().cross(Math.abs(C.z)<.9?s(0,0,1):s(0,1,0)).normalize(),T=C.clone().cross(M),R=_=>M.clone().multiplyScalar(y*Math.cos(_*Math.PI/3)).addScaledVector(T,y*Math.sin(_*Math.PI/3));for(let _=0;_<6;_++){let S=R(_),Q=R(_+1),k=x.clone().add(S),D=l.clone().add(S),F=x.clone().add(Q),z=l.clone().add(Q);d(k,F,D,B),d(F,z,D,B),d(l,D,z,B)}}function p(x,l){let y=new e.BufferGeometry;y.setAttribute("position",new e.Float32BufferAttribute(i,3)),y.setAttribute("color",new e.Float32BufferAttribute(h,3)),y.computeVertexNormals(),y.computeBoundingBox(),y.computeBoundingSphere();for(let[M,T]of A)y.attributes.normal.setXYZ(M,T.x,T.y,T.z);A.length=0;let B=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});if(x===r&&(y.setAttribute("mill",new e.Float32BufferAttribute(u,3)),B.customProgramCacheKey=()=>"painted-sills",B.onBeforeCompile=M=>{M.uniforms.uTimber=en(),M.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),M.fragmentShader=tn+`varying vec3 vMill;
`+M.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          ${c?"if(vLantern.w<.5) ":""}diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)}),x!==r&&(B.userData.glints=!0),n(B),x===r&&c&&wc(B,c,!0),x!==r){let M=B.onBeforeCompile,T=B.customProgramCacheKey.bind(B);B.onBeforeCompile=(R,_)=>{M(R,_),R.fragmentShader=R.fragmentShader.replace("#include <opaque_fragment>",`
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
          #include <opaque_fragment>`)},B.customProgramCacheKey=()=>T()+"-lever-catch"}let C=new e.Mesh(y,B);return C.name=l,C.userData.doorHardware=x!==r,C.userData.houseWarp=!0,C.userData.keepPainted=!0,C.receiveShadow=!0,x.add(C),m&&(C.userData.broad=m),m=null,i.length=h.length=u.length=0,C}for(let[x,l]of[o,t].entries()){if(!l)continue;let y=Jn[x],B=y.x[1]-y.x[0],C=y.y[1]-y.y[0];m=[];let M=(T,R,_)=>s(y.x[0]+B*T,y.y[1]-C*R,_);for(let T of[!1,!0]){let z=function(G,N){let P,O=[];G.forEach(([U,q,W,V,oe],te)=>{let se=G[Math.max(0,te-1)],$=G[Math.min(G.length-1,te+1)],ee=Math.atan2(se[0]-$[0],$[2]-se[2]),Z=s($[0]-se[0],$[1]-se[1],R*($[2]-se[2])),he=($[3]-se[3])/Math.max(1e-4,Z.length());Z.normalize();let fe=[],ue=T?12947025:12883546;function ge(me){let Ce=Math.max(0,Math.cos(me-1.07));return new e.Color(ue).multiplyScalar(oe*(.6+.31*Math.sin(me)+.66*Ce**16+.26*Math.cos(3*me+.5)**8))}for(let me=0;me<N;me++){let Ce=me*2*Math.PI/N,ke=V*Math.cos(Ce),Se=V*Math.sin(Ce),ce=s(D.x+U+ke*Math.cos(ee),D.y+q+Se,_+R*(W+ke*Math.sin(ee)));if(te>=9){let pe=s(Math.cos(Ce)*Math.cos(ee),Math.sin(Ce),R*Math.cos(Ce)*Math.sin(ee));ce.formNormal=pe.addScaledVector(Z,-pe.dot(Z)-he).normalize(),ce.formTint=ge(Ce)}fe.push(ce)}if(O.push([]),P)for(let me=0;me<N;me++){let Ce=i.length/3;te===1&&(O[0][me]=Ce),O[te][me]=Ce+1;let ke=(me+1)%N,Se=te>9?ue:ge((me+.5)*2*Math.PI/N);V>0&&d(P[me],fe[me],fe[ke],Se),d(P[me],fe[ke],P[ke],Se)}P=fe});let K=[1,9,13,15,17,20,G.length-1];for(let U=1;U<K.length;U++)for(let q=0;q<N;q+=6){let W=O[K[U-1]],V=O[K[U]],oe=(q+6)%N;m.push(W[q],V[q],V[oe],W[q],V[oe],W[oe])}},R=T?-y.side:y.side,_=T?y.inner:y.hinge[1],S=(G,N,P)=>M(G,N,_+R*P),Q=T?9856308:10975296,k=T?4599331:6899249,D=S(.823,.454,0),F=(G,N,P)=>{let[O,K]=[[-1,-.81],[-.68,-1],[.68,-1],[1,-.81],[1,.81],[.68,1],[-.68,1],[-1,.81]][G%8];return s(D.x+O*(.023-N),D.y+K*(.074-N)-.009,_+R*P)};m.all=!0;for(let G=0;G<8;G++){let N=F(G,0,.001),P=F(G+1,0,.001),O=F(G,.003,.005),K=F(G+1,.003,.005);d(N,P,O,Q),d(O,P,K,G<3?k:Q),d(O,K,S(.823,.454,.005),k)}m.all=!1,z([[0,0,0,.032,.32],[0,0,.006,.032,.37],[0,0,.009,.029,1.24],[0,0,.01,.026,.57],[0,0,.012,.025,1.15],[0,0,.014,.019,.68],[0,0,.017,.016,.45],[0,0,.021,.017,1.16],[0,0,.023,.013,.69],[0,0,.046,.012,.74],[-.003,0,.054,.012,.86],[-.009,.001,.061,.012,1],[-.018,.002,.064,.011,.87],[-.026,.003,.065,.013,1.22],[-.029,.003,.065,.013,.59],[-.034,.003,.065,.011,.86],[-.06,.001,.065,.012,1.08],[-.088,-.005,.065,.014,1],[-.106,-.007,.064,.014,.91],[-.117,-.006,.061,.013,.79],[-.124,-.004,.056,.011,1.1],[-.128,-.003,.05,.008,.79],[-.129,-.003,.046,0,.47]],24);for(let G of[.454-.052/C,.454+.069/C])v(S(.823,G,0),S(.823,G,.008),.005,Q),v(S(.82,G-6e-4,.0082),S(.826,G+6e-4,.0082),72e-5,k);let L=.454+.044/C;v(S(.823,L,.005),S(.823,L,.006),.0058,2431252),d(S(.823,L,.006),S(.818,L+.007,.006),S(.828,L+.007,.006),2431252),m.all=!0;let H=[S(.5,.151,.009),S(.555,.198,.009),S(.5,.245,.009),S(.445,.198,.009)];for(let G=0;G<4;G++)v(H[G],H[(G+1)%4],.008,G<2?k:Q);m.all=!1}m.all=!0;for(let T of[.17,.83]){let R=(S,Q,k)=>M(S,T+Q/C,y.hinge[1]+y.side*k),_=[[.011,-.034],[.083,-.034],[.235,-.014],[.253,-.024],[.284,0],[.253,.024],[.235,.014],[.083,.034],[.011,.034]];for(let S=0;S<_.length;S++){let Q=_[S],k=_[(S+1)%_.length];d(R(.063,0,.017),R(...Q,.014),R(...k,.014),S<4?6047028:5455405),d(R(...Q,0),R(...k,0),R(...k,.014),3155234),d(R(...Q,0),R(...k,.014),R(...Q,.014),S<4?9729101:3155234)}m.all=!1;for(let S of[.061,.137,.25]){v(R(S,0,.014),R(S,0,.019),.011,5322530),v(R(S,0,.019),R(S,0,.023),.009,11700563),v(R(S,0,.023),R(S,0,.024),.0068,14858102);let Q=.0028*Math.sin(38*S);v(R(S-.004,-Q,.0241),R(S+.004,Q,.0241),96e-5,5255716)}m.all=!0,v(R(.018,-.059,.016),R(.018,.059,.016),.015,4469796)}p(l,y.id+"_lever")}let w=x=>{let l=x.geometry.boundingBox;return l.max.x-l.min.x<l.max.z-l.min.z?"gable":l.min.z>-3.52?"front":"rear"},b=0;function g(x,l,y,{door:B,pair:C,wall:M,underEave:T,sunk:R=0}){let _=l/2,S=y/2,Q=B?.092:.066,k=[4601385,11045210,7760717,11835493,5589042];function D(H,G,N,P,O,K,U,q=k){let W=O/2,V=Math.min(.011,W*.42),oe=[[-W,K],[-W,U-V],[-W+V,U],[W-V,U],[W,U-V],[W,K]],te=++b*.381;function se(Z){return oe.map(([he,fe])=>{let ue=H?x(G+he,N+Z,fe):x(G+Z,N+he,fe);return ue.boardUV=[Z+te,he+fe*.46+te*.37,1],ue})}let $=se((H?-1:1)*P/2),ee=se((H?1:-1)*P/2);f=Z=>Z.boardUV;for(let Z=0;Z<5;Z++)d($[Z],$[Z+1],ee[Z],q[Z]),d(ee[Z],$[Z+1],ee[Z+1],q[Z]),Z>0&&Z<5&&(d($[0],$[Z],$[Z+1],6047541),d(ee[0],ee[Z],ee[Z+1],7559744));f=null}let F=[3615524,7821113,5325358,8874305,4272676],z=_+(B?.006:-.025),L=2*(z+Q);for(let H of[-1,1]){let G=H*(z+Q/2);D(!0,G,0,y,Q,-.028,.053-R),D(!0,H*(z+.008),0,y,.016,.049,.067,F);for(let N of[S-.072,.082-S])v(x(G,N,.05),x(G,N,.058),.007,5193004)}if(T)M==="front"?(D(!1,0,S+.028,L,.056,-.026,.065),b+=2,D(!1,0,S+.064,L+.056,.022,.008,.094,F)):(b+=3,D(!1,0,S+.069,L+.104,.022,.008,.118,F));else{if(D(!1,0,S+.031,L,.062,-.026,.064),D(!1,0,S+.069,L+.044,.018,-.019,.077,F),D(!1,0,S+.095,L+.106,.034,-.025,B?.16:.108),C&&D(!0,0,0,y,.082,-.012,.063),B||C)return;D(!1,0,S+.117,L+.119,.013,.008,.116,F)}for(let H of[-S*.685,S*.67]){let G=z-.011;v(x(G,H-.042,.071),x(G,H+.042,.071),.012,5784622),v(x(G,H+.028,.071),x(G,H+.043,.071),.013,12095838)}if(M==="front"){D(!1,0,-S-.026,L,.055,-.026,.053);return}D(!1,0,-S-.063,L-.071,.072,-.032,.054,F),D(!1,0,-S-.015,L+.102,.049,-.036,.157),D(!1,0,-S-.047,L+.067,.017,.021,.135,F);for(let H of[-1,1]){let G=H*(_-.053),N=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],P=U=>N.map(([q,W])=>x(G+U*.025,q-S,W)),O=P(-1),K=P(1);for(let U=1;U<O.length;U++)d(O[U-1],K[U-1],O[U],5323305),d(K[U],K[U-1],O[U],6769974),U>1&&(d(O[0],O[U-1],O[U],5654063),d(K[0],K[U-1],K[U],8480330))}}let E=eh({v:s,tri:d,rod:v,grain:x=>{f=x},mark:()=>i.length/3}),I={};for(let x of[...a].sort((l,y)=>w(l).localeCompare(w(y)))){let k=function(F,z,L,H,G){let N=L*.5,P=[[-H,-.003],[-H,G-.005],[-H*.65,G],[H*.65,G],[H,G-.005],[H,-.003]],O=P.map(([q,W])=>F?Q(z+q,-N,W):Q(-N,z+q,W)),K=P.map(([q,W])=>F?Q(z+q,N,W):Q(N,z+q,W)),U=F?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let q=0;q<5;q++)d(O[q],O[q+1],K[q],U[q]),d(K[q],O[q+1],K[q+1],U[q])},l=w(x),y=I[l]??={start:i.length/3,count:0};if(!y.count&&(l==="front"&&o||l==="rear"&&t)){l==="front"?c=E.porch():E.rear();let F=Jn[l==="front"?0:1];g((z,L,H)=>s((F.x[0]+F.x[1])/2+F.side*z,(F.y[0]+F.y[1])/2+L,F.hinge[1]+F.side*H),F.x[1]-F.x[0],F.y[1]-F.y[0],{door:!0,sunk:l==="rear"?.035:0})}let B=x.geometry.boundingBox,C=B.getCenter(s()),M=B.getSize(s()),T=M.z>M.x,R=T?s(Math.sign(C.x-1.47),0,0):s(0,0,Math.sign(C.z+3.52)),_=s(0,1,0).cross(R),S=Math.max(M.x,M.z),Q=(F,z,L)=>C.clone().addScaledVector(_,F).addScaledVector(R,L).setY(C.y+z);v(Q(-.038,.005,.036),Q(.022,.005,.036),.009,6705206),v(Q(.018,.005,.036),Q(.03,.028,.04),.01,11962696),k(!0,0,.94*M.y,.016*S,.026),k(!1,0,.91*S,.009*M.y,.02);for(let F of[-1,1])k(!0,F*.452*S,.94*M.y,.012*S,.022),k(!1,F*.462*M.y,.92*S,.008*M.y,.023);l==="rear"&&C.y<2.4&&C.x>3?C.x<4.666&&g((F,z,L)=>Q(F-S*.5,z,L),2*S,M.y,{pair:!0}):g(Q,S,M.y,{wall:l,underEave:!T&&C.y>2.4}),y.count=i.length/3-y.start}i.length&&(p(r,"window_beads").userData.sashRanges=I)}var{sin:ei,cos:Q0,PI:zv,hypot:ih,abs:ah,min:Lv,max:ch,floor:_c}=Math,hs=2*zv,ms=[10,-1],zc={near:320,far:520,last:46},Fv=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],sh=[12890517,11904138,13812648,11117204,12558983,10724766,11776938,11575175],Hv=[28,14,7],Nv=(e,t,n)=>{let o=Lv(1,ch(0,(n-e)/(t-e)));return o*o*(3-2*o)};function Pv(e,t){if(Fv.some(([r,a,s])=>ih(e-r,t-a)<s))return 0;let n=e-pt.centre[0],o=t-pt.centre[1];return ah(n*pt.axis[0]+o*pt.axis[1])<3.4&&ah(o*pt.axis[0]-n*pt.axis[1])<.95?0:Nv(-.42,.55,.62*ei(.41*e+.57*t+1.1)+.38*ei(1.13*t-.74*e+2.3))}function lh(e,t,n=()=>!1,o=!1,r=()=>!1){let a=4580,s=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,i=[],h=[],u=[],A=[],f=[],c=new Map,m=new it,d=(l,y)=>_c(l)*512+_c(y),v=(l,y,B)=>{for(let C=-1;C<=1;C++)for(let M=-1;M<=1;M++)for(let[T,R,_]of c.get(d(l+C,y+M))||[])if(ih(l-T,y-R)<.86*(B+_))return!0;return!1},p=0,w=0,b=0;function g(l,y,B){let C=e(l,y);if(C==null||C<t-.055-.3*B||C>t+.075||n(l,y,B)||v(l,y,B))return!1;let M=d(l,y);c.has(M)||c.set(M,[]),c.get(M).push([l,y,B]);let T=B>.14,R=Hv[T?0:B>.045?1:2]-(o&&B>.045?T?6:2:0),_=T?o?6:9:B>.045?3:2,S=s()*hs,Q=.6+.34*s(),k=B*(T?.36+.3*s():.34+.3*s()),D=[s()*hs,s()*hs,s()*hs],F=[.04+.08*s(),.03+.05*s(),.05*s()],z=(s()-.5)*.7,L=[(s()-.5)*.34,(s()-.5)*.34],H=Q0(S),G=ei(S),N=i.length/3,P=m.set(sh[_c(s()*sh.length)]).multiplyScalar(.82+.3*s()).toArray(),O=(p+b)*.618034%1;return r(l,y,B)?(b++,!0):(pc(mc({lobes:D,deep:F,lean:z,off:L,big:T}),R,_,N,(K,U,q)=>{let W=B*K,V=B*Q*q;i.push(l+H*W-G*V,C+k*U,y+G*W+H*V),h.push(...P),u.push(B),A.push(O,U)},f,T?1:.9),p++,B>.14&&w++,!0)}let E=null;for(let l=0;l<hs;){let y=Q0(l),B=ei(l),C=E===null?12:ch(12,E-3),M=C;for(;M<60;){let F=e(ms[0]+y*M,ms[1]+B*M);if(F==null||F<t)break;C=M,M+=.4}if(M>=60){l+=.02,E=null;continue}for(let F=0;F<7;F++){let z=(C+M)/2,L=e(ms[0]+y*z,ms[1]+B*z);L!=null&&L>=t?C=z:M=z}E=C;let T=ms[0]+y*C,R=ms[1]+B*C,_=Pv(T,R),S=.3+.34*s();if(l+=S/C,s()>.72*_)continue;let Q=(F,z)=>[T-B*F+y*z,R+y*F+B*z],k=s();if(_>.3&&k<.12){let F=.15+.19*s()**1.5,z=Q(0,.1+.55*s());if(g(...z,F))for(let L=0;L<3;L++){let H=s()*hs,G=.03+.07*s()**2;g(z[0]+Q0(H)*(F+G)*1.02,z[1]+ei(H)*(F+G)*1.02,G)}}let D=_c((o?.5:1)*(1+3.4*_));for(let F=0;F<D;F++)g(...Q((s()-.5)*.9,-.32+1.15*(s()+s())/2),(o?.03:.018)+.1*s()**2.4)}let I=new ot;for(let[l,y,B]of[["position",i,3],["color",h,3],["girth",u,1],["worn",A,2]])I.setAttribute(l,new De(y,B));I.setIndex(f),I.computeVertexNormals();let x=new Ie(I,new ct({vertexColors:!0}));return x.name="shore_stones",x.userData.stones=p,x.userData.boulders=w,Gv(x.material,t),x}function Gv(e,t){e.customProgramCacheKey=()=>"worn-stones",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn, vWornAt, vWornN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vWorn = vec3(worn, girth); vWornAt = position; vWornN = normal;
      { float away = distance(position, cameraPosition); transformed.y -= (girth * .95 + .03) * smoothstep(${zc.near}., ${zc.far}., away * max(1. / girth, ${(zc.far/zc.last).toFixed(2)})); }`),n.fragmentShader=`varying vec3 vWorn, vWornAt, vWornN;
`+os+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = wornStone(vColor.rgb, vWornAt, normalize(vWornN), cameraPosition, vWorn, ${t.toFixed(4)});`)}}function fh(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let r=new Map,a=[],s=new Int32Array(o.count);for(let g=0;g<o.count;g++){let E=[o.getX(g),o.getY(g),o.getZ(g)],I=E.map(x=>Math.round(x*1e4)).join();r.has(I)||(r.set(I,a.length),a.push(E)),s[g]=r.get(I)}let i=a.length,h=(g,E)=>g<E?g*i+E:E*i+g,u=new Map;for(let g=0;g<n.count;g+=3)for(let E=0;E<3;E++){let I=s[n.getX(g+E)],x=s[n.getX(g+(E+1)%3)];I!==x&&u.set(h(I,x),(u.get(h(I,x))||0)+1)}let A=[...u].filter(([,g])=>g===1).map(([g])=>[Math.floor(g/i),g%i]),f=[...new Set(A.flat())],c=new Map;for(let[g,E]of A){let I=a[g],x=a[E].map((B,C)=>B-I[C]),l=Math.hypot(...x);if(l<2*.004)continue;let y=[];for(let B of f){let C=[a[B][0]-I[0],a[B][1]-I[1],a[B][2]-I[2]],M=(C[0]*x[0]+C[1]*x[1]+C[2]*x[2])/l/l;M*l<.004||(1-M)*l<.004||Math.hypot(C[0]-M*x[0],C[1]-M*x[1],C[2]-M*x[2])<.001&&y.push(B)}y.length&&c.set(h(g,E),y)}if(!c.size)return 0;let m=[],d=[...s],v=[],p=g=>a[d[g]],w=g=>{for(let E=0;E<3;E++){let I=g[E],x=g[(E+1)%3],l=g[(E+2)%3],y=p(I),B=p(x),C=c.get(h(d[I],d[x]))||c.get(g.cut?.[E]);if(!C)continue;let M=B.map((L,H)=>L-y[H]),T=M[0]**2+M[1]**2+M[2]**2,R=L=>((a[L][0]-y[0])*M[0]+(a[L][1]-y[1])*M[1]+(a[L][2]-y[2])*M[2])/T,_=C.map(L=>[R(L),L]).filter(([L])=>L>1e-4&&L<1-1e-4).sort((L,H)=>L[0]-H[0]);if(!_.length)continue;let[S,Q]=_[_.length>>1],k=o.count+m.length,D=g.cut?.[E]??h(d[I],d[x]);m.push([I,x,S]),d.push(Q);let F=[I,k,l],z=[k,x,l];F.cut=[D,void 0,g.cut?.[(E+2)%3]],z.cut=[D,g.cut?.[(E+1)%3],void 0],w(F),w(z);return}v.push(g[0],g[1],g[2])};for(let g=0;g<n.count;g+=3)w([n.getX(g),n.getX(g+1),n.getX(g+2)]);let b=o.count+m.length;for(let[g,E]of Object.entries(e.attributes)){let I=E.itemSize,x=new t(new E.array.constructor(b*I),I,E.normalized);for(let l=0;l<o.count;l++)for(let y=0;y<I;y++)x.setComponent(l,y,E.getComponent(l,y));m.forEach(([l,y,B],C)=>{let M=o.count+C;for(let T=0;T<I;T++)x.setComponent(M,T,g==="position"?a[d[M]][T]:x.getComponent(l,T)*(1-B)+x.getComponent(y,T)*B)}),e.setAttribute(g,x)}return e.setIndex(new t(new(b>65535?Uint32Array:Uint16Array)(v),1)),m.length}function Ah(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,r=Int32Array.from({length:n.count},(A,f)=>f),a=A=>{for(;r[A]!==A;)A=r[A]=r[r[A]];return A};for(let A=0;A<n.count;A++){let f=[n.getX(A),n.getY(A),n.getZ(A)].map(c=>Math.round(c*1e3)).join();o.has(f)?r[a(A)]=a(o.get(f)):o.set(f,A)}for(let A=0;A<t.count;A+=3){let f=a(t.getX(A));r[a(t.getX(A+1))]=f,r[a(t.getX(A+2))]=f}let s=new Map;for(let A=0;A<t.count;A+=3){let f=a(t.getX(A)),c=s.get(f)||s.set(f,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(f);c.n++;for(let m=0;m<3;m++){let d=t.getX(A+m);[n.getX(d),n.getY(d),n.getZ(d)].forEach((v,p)=>{c.lo[p]=Math.min(c.lo[p],v),c.hi[p]=Math.max(c.hi[p],v)})}}let i=A=>{let f=s.get(A),[c,m,d]=f.hi.map((v,p)=>v-f.lo[p]);return f.n<=24&&c<.4&&d<.4&&c>.1&&d>.1&&m>4},h=[];for(let A=0;A<t.count;A+=3)i(a(t.getX(A)))||h.push(t.getX(A),t.getX(A+1),t.getX(A+2));let u=(t.count-h.length)/3;return u&&e.setIndex(new t.constructor(new t.array.constructor(h),1)),u}var uh={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var k0={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var Lc={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Dr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var xe={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_",treeTable:"WEB_tree_table_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};function T0(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),dh(e)}function dh(e){return(e.parent?e.parent.matrixWorld.clone().invert():new Ze).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new mt().setFromObject(e)}async function hh(e,t){let n=e.geometry,{position:o,normal:r,tangent:a}=n.attributes;if(!o||Object.keys(n.morphAttributes).length)return T0(e);e.updateWorldMatrix(!0,!1);let s=e.matrixWorld,i=new br().getNormalMatrix(s),h=new J,u=new mt;for(let A=0;A<o.count;A++)A%8192||await t(),h.fromBufferAttribute(o,A).applyMatrix4(s),o.setXYZ(A,h.x,h.y,h.z),u.expandByPoint(h.fromBufferAttribute(o,A));o.needsUpdate=!0;for(let A of[r,a])if(A){for(let f=0;f<A.count;f++)f%8192||await t(),h.fromBufferAttribute(A,f),A===r?h.applyNormalMatrix(i):h.transformDirection(s),A.setXYZ(f,h.x,h.y,h.z);A.needsUpdate=!0}return n.boundingBox=u,n.boundingSphere=u.getBoundingSphere(new Vt),dh(e)}var Fc=new URLSearchParams(location.search).has("embed")&&window.parent!==window,mh=[],ph=e=>{mh.push(e)},so=e=>{for(let t of mh)t(e);Fc&&window.parent.postMessage({isola:"v1",...e},location.origin)},Kv={opening:!1};function gh(e,t,n){return new Promise(o=>{let r=null,a=!1,s=()=>{clearTimeout(i),removeEventListener("message",h),o(r)},i=setTimeout(()=>{a||s()},2500);function h(u){u.origin!==location.origin||!u.data||(u.data.isola==="ack"?(a=!0,Kv.opening=!!u.data.opening):u.data.isola==="go"&&(u.data.world instanceof Blob&&(r=u.data.world),s()))}addEventListener("message",h),so({type:"hello",glb:e,build:t,bytes:n})})}function vh(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let r=Array.from({length:32},()=>new J),a=new Uint8Array(32),s=new J,i=new Fe(new Float32Array(o.count*3),3);for(let d=0;d<o.count;d++){let v=Math.round(31*o.getX(d));if(v<0||v>31)return null;o.getY(d)<.99&&(r[v].add(s.fromBufferAttribute(n,d).applyMatrix4(e.matrixWorld)),a[v]++)}if(a.some(d=>d!==8))return null;let h=new J(.006,0,.06),u=new Float32Array(32),A=new J,f=0,c=0,m=0;for(let d=0;d<r.length;d++){let v=Math.max(0,(d-2)/29),p=4*v*(1-v);r[d].multiplyScalar(1/a[d]).addScaledVector(h,Dt.smoothstep(v,.9,1)),d&&(s.subVectors(r[d],r[d-1]),u[d]=u[d-1]+s.length(),s.normalize(),A.addScaledVector(s,v-c),f+=s.y*(p-m)),c=v,m=p}if(Math.abs(f)<.01)return null;for(let d=0;d<o.count;d++){let v=Math.round(31*o.getX(d));i.setXYZ(d,Math.max(0,(v-2)/29),u[v],o.getY(d))}return t.setAttribute("cord",i),{eye:r[2],sag:A.divideScalar(f),tie:h}}var xh=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,yh=`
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
`;var{sin:ps,cos:Hc,PI:ti,abs:an,min:io,max:Ot,hypot:oi,floor:_0,sign:Yv}=Math,wt=(e,t,n)=>new J(e,t,n),wh={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},jv=1,Jv=2,Eh=3,Xv=4,bh=5,$v=6,Bh=7,Ih=8,Ch=9,Sh=10,Zv=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],ex={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},gs=e=>e<=0?0:e>=12?13:e+.5,tx=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],Mh=(e,t,n,o,r)=>t+.5*r*(n-e+r*(2*e-5*t+4*n-o+r*(3*(t-n)+o-e))),ri=(e,t)=>{if(e<0){let o=ri(0,t),r=ri(1,t);return o.map((a,s)=>2*a-r[s])}if(e>12){let o=ri(12,t),r=ri(11,t);return o.map((a,s)=>2*a-r[s])}if(e===0||e===12){let o=ex[e?1:-1][t];return[o[0],.0175,o[1]]}let n=Zv[an(e-6)][t];return[tx[e],n[0],n[1]]},ox=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>ri(o-1,t))),gn=(e,t)=>{let n=io(12.99999,Ot(0,t*13)),o=io(11,Ot(0,n<1.5?0:_0(n-.5))),r=gs(o),a=gs(o+1),s=a-r,i=(n-r)/s,h=ox[e],u=(A,f)=>{let c=A?gs(A)-gs(A-1):1.5,m=A<12?gs(A+1)-gs(A):1.5,d=(h[A+1][f]-h[A][f])/c,v=(h[A+2][f]-h[A+1][f])/m;return(d*m+v*c)/(c+m)};return[0,1,2].map(A=>{let f=h[o+1][A],c=h[o+2][A],m=u(o,A)*s,d=u(o+1,A)*s,v=i*i,p=v*i;return(2*p-3*v+1)*f+(p-2*v+i)*m+(3*v-2*p)*c+(p-v)*d})},nx=(e,t)=>e<0?gn(0,t).map((n,o)=>2*n-gn(1,t)[o]):e>6?gn(6,t).map((n,o)=>2*n-gn(5,t)[o]):gn(e,t),lr=(e,t)=>{let n=io(5,_0(t)),o=t-n,r=[-1,0,1,2].map(a=>nx(n+a,e));return[0,1,2].map(a=>Mh(r[0][a],r[1][a],r[2][a],r[3][a],o))},ai=(e,t)=>{let o=lr(Ot(0,e-.004),t),r=lr(io(1,e+.004),t),a=lr(e,Ot(0,t-.05)),s=lr(e,io(6,t+.05)),i=wt(r[0]-o[0],r[2]-o[2],r[1]-o[1]);return wt(s[0]-a[0],s[2]-a[2],s[1]-a[1]).cross(i).normalize().multiplyScalar(-1)},D0=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;gn(4,r)[0]<e?t=r:n=r}return(t+n)/2},Aa=.027,Nc=(e,t,n=Aa)=>{let o=lr(e,t),r=ai(e,t);return wt(o[0]-r.x*n,o[2]-r.y*n,Ot(.004,o[1]-r.z*n))},ni=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;gn(6,r)[0]<e?t=r:n=r}return gn(6,(t+n)/2)},_o={x:.48,w:.05,y:.058,t:.0175};function Rh(e=!1){let{put:t,index:n,mesh:o}=Fa(wt(1,1,1),e,900),[r,a]=wh.c,[s,i]=wh.axis,h=(b,g)=>g?wt(b.x*s-b.z*i,b.y,b.x*i+b.z*s):wt(r+b.x*s-b.z*i,.02+b.y,a+b.x*i+b.z*s),u=(b,g,E,I,x)=>x?n.push(b,E,g,b,I,E):n.push(b,g,E,b,E,I),A=(b,g)=>b*20+g,f=(b,g,E=0)=>{let I=Ot(0,io(1,(ni(Ot(-1.2,io(1.2,b)))[2]-g)/.2)),x=g<_o.y-.01?.3*Ot(0,1-Ot(0,an(an(b)-_o.x)-_o.w)/.07):0,l=.26*Ot(0,io(1,(an(b)-.8)/.25));return Ot(.25,1-.38*I-x-l*(.4+.6*I))},c=e?26:46,m=.0062;for(let b of[1,-1])for(let g=0;g<6;g++)for(let E of[0,1]){let I=e?[0,.5,1]:[0,.33,.67,1],x=[],l=E?[...I.map(y=>[y,-Aa-m*.8*(1-y),0]),[1,-Aa-m*.8,1]]:[[0,-.001,1],[0,m-.0014,1],...I.map(y=>[y+(y?0:.02),m*(1-y),0])];for(let[y,B,C]of l){let M=[];for(let T=0;T<=c;T++){let R=T/c,_=R,S=io(6,g+y),Q=lr(_,S),k=ai(_,S),D=io(1,io(_,1-_)*14),F=E?B:B*D,z=wt(Q[0]+k.x*F,Q[2]+k.y*F,Ot(E?.003:0,Q[1]+k.z*F)),L=wt(0,1,0).addScaledVector(k,-k.y).normalize(),H=E?C?L.clone():k.clone().multiplyScalar(-1):C?L.clone().multiplyScalar(-1).addScaledVector(k,.35):k.clone();H.normalize(),z.z*=b,H.z*=b;let G=Q[0],N=(y-.5)*2,P=oi(...gn(g+1,_).map((O,K)=>O-gn(g,_)[K]))/2;M.push(t(h(z),h(H,1),[G,N*P,C?1:0,A(E?Jv:jv,g+(b<0?6:0))],[P,1,1.2,E?f(G,Q[2])*(C?.62:1):C?.5:1]))}x.push(M)}for(let y=0;y+1<x.length;y++){if(!E&&y===1)continue;let B=E&&y===x.length-2?b>0:b>0!=!!E;for(let C=0;C<c;C++)u(x[y][C],x[y+1][C],x[y+1][C+1],x[y][C+1],B)}}function d(b,g,E,I,x,{r:l=.004,caps:y=[1,1],shade:B=()=>1,h:C=null}={}){let M=e?1:2,T=4*(M+1),R=[],_=[];for(let z=0;z<=g;z++)_.push(E(z/g));let S=0,Q=_.map(([z,L],H)=>{let G=_[Ot(0,H-1)][0],N=_[io(g,H+1)][0],P=N.clone().sub(G).normalize(),O=L.clone().addScaledVector(P,-L.dot(P)).normalize();return[z,P,O,P.clone().cross(O)]}),k=_.reduce((z,L,H)=>z+(H?L[0].distanceTo(_[H-1][0]):0),0),D=(z,L)=>{let[H,G,N,P]=Q[z],[O,K]=C?C(z/g):[I,x],U=[],q=io(l,O*.8,K*.8),W=L?q*.45:0;for(let V=0;V<4;V++)for(let oe=0;oe<=M;oe++){let te=(V+oe/M)*ti/2,se=[1,-1,-1,1][V],$=[1,1,-1,-1][V],ee=Hc(te),Z=ps(te),he=se*(O-q-W)+ee*q,fe=$*(K-q-W)+Z*q,ue=H.clone().addScaledVector(N,he).addScaledVector(P,fe),ge=N.clone().multiplyScalar(ee).addScaledVector(P,Z).addScaledVector(G,L*.8).normalize();U.push(t(h(ue),h(ge,1),[S-k/2,he,fe,b],[O,K,k/2,B(ue,ge)]))}return U},F=io(.0035,k/g*.3);for(let z=0;z<=g;z++)if(z&&(S+=_[z][0].distanceTo(_[z-1][0])),z===0&&y[0])R.push(D(0,-1)),Q[0][0]=Q[0][0].clone().addScaledVector(Q[0][1],F),R.push(D(0,0));else if(z===g&&y[1]){let L=Q[g][0].clone();Q[g][0]=L.clone().addScaledVector(Q[g][1],-F),R.push(D(g,0)),Q[g][0]=L,R.push(D(g,1))}else R.push(D(z,0));for(let z=0;z+1<R.length;z++)for(let L=0;L<T;L++)u(R[z][L],R[z][(L+1)%T],R[z+1][(L+1)%T],R[z+1][L]);for(let z of[0,1])if(y[z]){let L=R[z?R.length-1:0],[H,G]=Q[z?g:0],N=G.clone().multiplyScalar(z?1:-1),P=t(h(H),h(N,1),[(z?1:-1)*k/2,0,0,b],[I,x,k/2,B(H,N)]);for(let O=0;O<T;O++)z?n.push(P,L[O],L[(O+1)%T]):n.push(P,L[(O+1)%T],L[O])}}let v=wt(0,0,1),p=wt(0,1,0);{let b=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],g=b.length-1,E=l=>{let y=io(g-1e-6,l*g),B=_0(y),C=y-B,M=R=>b[Ot(0,io(g,R))];return[0,1].map(R=>Mh(M(B-1)[R],M(B)[R],M(B+1)[R],M(B+2)[R],C))},I=l=>.026+.012*Ot(0,io(1,(an(l)-.8)/.3)),x=l=>{let y=E(Ot(0,l-.01)),B=E(io(1,l+.01)),C=oi(B[0]-y[0],B[1]-y[1]);return[-(B[1]-y[1])/C,(B[0]-y[0])/C]};d(A(Bh,0),e?40:70,l=>{let y=E(l),B=x(l),C=I(y[0]);return[wt(y[0]+B[0]*C,y[1]+B[1]*C,0),v]},.0175,.03,{r:.006,h:l=>[.0175+.002*Ot(0,an(l-.5)*2-.93)/.07,I(E(l)[0])]});for(let l of[1,-1])d(A(Bh,l>0?1:2),9,y=>{let B=l>0?1:0,C=y*5.9+.05,M=lr(B,C);return[wt(M[0]-l*(.04-.006*y),M[2]+.012*(1-y),0),v]},.023,.016,{r:.004,shade:y=>f(y.x,y.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((b,g)=>{let E=D0(b);d(A(Eh,g),e?18:30,I=>{let x=I*2-1,l=an(x)*5.88,y=Nc(E,l,Aa+.0085);if(l<.9){let B=Nc(E,.9,Aa+.0085);y.y=Ot(y.y,B.y)}return y.z*=Yv(x)||1,an(x)<.02&&(y.z=0),[y,wt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:I=>f(I.x,I.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([b,g],E)=>{let I=x=>-.0585+.078*x*x+.002*ps(E*2.1);d(A(Xv,E),e?6:12,x=>{let l=(x*2-1)*g;return[wt(l+.008*ps(E*3),I(l),b*(1-.1*(l/g)**2)),v]},.048,.0065,{r:.0035,shade:(x,l)=>f(x.x,x.y+.03)*(l.y<-.3?.5:1)*(1-.22*Ot(0,(an(x.z)-.2)/.06))})});for(let b of[1,-1])d(A(Eh,b>0?10:11),e?10:18,g=>{let E=(g*2-1)*.74,I=D0(E),x=3,l=6;for(let B=0;B<18;B++){let C=(x+l)/2;lr(I,C)[2]<.029?x=C:l=C}let y=Nc(I,x,Aa+.021);return y.y=.029,y.z*=b,[y,p]},.0125,.0065,{r:.003,shade:g=>f(g.x,g.y)});for(let b of[1,-1]){let g=D0(b*_o.x),E=4,I=6;for(let l=0;l<18;l++){let y=(E+I)/2;lr(g,y)[2]<_o.y?E=y:I=y}let x=Nc(g,E,Aa+.004).z;d(A(Ih,b>0?1:0),12,l=>[wt(b*_o.x,_o.y+.003*Hc((l-.5)*ti),(l*2-1)*x),wt(1,0,0)],_o.w,_o.t,{r:.006,shade:(l,y)=>(y.y<-.3?.42:1)*(1-.34*Ot(0,(an(l.z)-.28)/.13))});for(let l of[1,-1]){let y=ni(b*_o.x);d(A(Ih,2+(b>0?2:0)+(l>0?1:0)),6,B=>{let C=B*ti/2,M=y[2]-_o.y-.012;return[wt(b*_o.x,_o.y+_o.t+.004+M*(1-Hc(C))*.92,l*(x-.004-.07*(1-ps(C))+.01*B)),wt(1,0,0)]},.0095,.009,{r:.003,h:B=>[.0095,.007+.009*ps(B*ti)],shade:()=>.86})}}for(let b of[1,-1]){let g=(E,I,x)=>{let l=E,y=gn(6,l),B=ai(l,5.9),C=oi(B.x,B.z)||1,M=wt(B.x/C,0,B.z/C);return wt(y[0]+M.x*I,y[2]+x,Ot(.012,y[1]+M.z*I)*b)};d(A(bh,b>0?0:1),e?30:54,E=>{let I=ai(E,5.9),x=oi(I.x,I.z)||1;return[g(E,-.0145,.0275),wt(I.x/x,.12,b*I.z/x)]},.0295,.0265,{r:.007,shade:(E,I)=>{let x=I.z*b<-.3;return I.y<-.4?.5:x?.74:1}}),d(A($v,b>0?0:1),e?30:54,E=>{let I=ai(E,5.8),x=oi(I.x,I.z)||1;return[g(E,.0065,-.0165),wt(0,1,0).addScaledVector(wt(I.x/x,0,b*I.z/x),-.12)]},.0125,.0085,{r:.006,shade:(E,I)=>I.y<-.4?.72:1})}for(let[b,g,E]of[[1,.945,1.225],[-1,.93,1.262]]){let I=e?5:9,x=e?4:8,l=C=>Ot(.003,ni(b*C)[1]-.03),y=(C,M)=>ni(b*C)[2]+.03+.008*(1-M*M),B=[];for(let C=0;C<=I;C++){let M=g+(E-g)*C/I,T=[];for(let R=0;R<=x;R++){let _=R/x*2-1,S=C===0?.035*(1-_*_):.035*(1-_*_)*(1-C/I)**2;T.push(t(h(wt(b*(M+S),y(M,_),_*l(M))),h(wt(0,1,.06*_).normalize(),1),[b*(M+S),_*l(M),0,A(Ch,b>0?0:1)],[l(M),1,1.3,1-.3*Ot(0,an(_)-.72)/.28]))}B.push(T)}for(let C=0;C<I;C++)for(let M=0;M<x;M++)u(B[C][M],B[C][M+1],B[C+1][M+1],B[C+1][M],b<0);d(A(Ch,b>0?2:3),e?6:12,C=>{let M=C*2-1;return[wt(b*(g+.035*(1-M*M)),y(g,M)-.01,M*(l(g)+.006)),p]},.0125,.007,{r:.004,shade:(C,M)=>M.y<-.3?.5:.95})}for(let b of[1,-1]){let E=ni(.15),I=E[2]+.054,x=b*(E[1]-.016);d(A(bh,b>0?2:3),4,y=>[wt(.15+(y-.5)*.17,I+.0045,x),v],.023,.0085,{r:.005});let l=y=>{let B=(y-.5)*1.36*ti;return wt(.15+.024*ps(B)*(1+.1*an(y-.5)*2),I+.052-.03*Hc(B),x)};d(A(Sh,0),e?9:16,y=>[l(y),v],.0052,.0046,{r:.0044}),d(A(Sh,1),2,y=>[wt(.15,I+.008+.016*y,x),v],.0064,.0064,{r:.006})}return o()}var Qh=`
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
`;var Et={c:{value:new J(0,.02,0)},axis:{value:new ze(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function kh(e,t={value:.02}){Et.level=t,e.then(n=>{Et.c.value.set(n.center[0],.02,n.center[1]);let o=0,r=[1,0];for(let a of n.polygon)for(let s of n.polygon){let i=s[0]-a[0],h=s[1]-a[1],u=i*i+h*h;u>o&&(o=u,r=[i,h])}Et.axis.value.set(r[0],r[1]).normalize(),Et.ready=!0}).catch(()=>{})}var vs=e=>2*Math.PI/e;function Th(e,t=Et.level.value){Et.heave.value=t-.02+.02*Math.sin(e*vs(4.3))+.008*Math.sin(e*vs(3.1)+1.3),Et.roll.value=.021*Math.sin(e*vs(4.7)+.7)+.009*Math.sin(e*vs(3.3)),Et.pitch.value=.012*Math.sin(e*vs(3.9)+2)+.005*Math.sin(e*vs(5)+.4)}function Dh(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&vh(t),r={value:t.matrixWorld.clone().invert()},a=e.onBeforeCompile;e.onBeforeCompile=s=>{a&&a.call(e,s),Object.assign(s.uniforms,{uBoatC:Et.c,uBoatAxis:Et.axis,uBoatHeave:Et.heave,uBoatRoll:Et.roll,uBoatPitch:Et.pitch,uBoatInv:r}),o&&Object.assign(s.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||(s.uniforms.uBoatSea=Et.level);let i=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";s.vertexShader=i+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?xh:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),s.fragmentShader=i+(n?"":Ha+Qh)+s.fragmentShader.replace("#include <opaque_fragment>",(o?yh:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-"+(o?"mooring":n?"rope":"hull-v482")}var{sin:fr,cos:Pc,PI:rx,abs:si,min:_h,max:zh}=Math,Pn=(e,t,n)=>new J(e,t,n),z0=rx*2,ur={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Gn={t:.335,w:.083,y:[.118,.283]},Ar={t:.372,w:.078,y:[.34,.418]},_r={r:.086,top:.876,foot:-1.25},ua={r:.097,top:.868,tie:.735},L0={s:.092,t:.052,foot:-1.15},qo={s:.128,w:.04,y:[.04,.116],t:.7},Lh=200,F0=150,H0=100,ax=()=>{let e=[],[t,n]=ur.s,o=29,r=t,a=Array.from({length:o},(h,u)=>.15+.062*Ir(u+3)),s=Array.from({length:o-1},(h,u)=>.007+.01*Ir(u+71)),i=(n-t-s.reduce((h,u)=>h+u,0))/a.reduce((h,u)=>h+u,0);return a.forEach((h,u)=>{e.push({s:r+h*i/2,w:h*i/2,k:u}),r+=h*i+(s[u]||0)}),e};function Fh(e=!1){let{piece:t,bolt:n,put:o,index:r,mesh:a}=Fa(Pn(1,1,1),e,Lh),[s,i]=pt.centre,[h,u]=pt.axis,A=Pn(h,0,u),f=Pn(-u,0,h),c=Pn(0,1,0),m=(g,E,I)=>Pn(s+h*g-u*E,I,i+u*g+h*E),d=1;for(let g of[-1,1])t(d++,m(ur.s[0]+.035,g*Gn.t,(Gn.y[0]+Gn.y[1])/2),m(ur.s[1]-.04,g*Gn.t,(Gn.y[0]+Gn.y[1])/2),c,(Gn.y[1]-Gn.y[0])/2,Gn.w,{rows:14,r:.012,dark:(E,I)=>E>.02?.62:I*g>0?.8:.92});d=10;for(let{s:g,w:E,k:I}of ax()){let x=B=>Ir(I*7+B)-.5,l=ur.top-ur.thick/2+.004*x(1),y=ur.t;t(d++,m(g+.006*x(2),-y+.02*x(3),l+.003*x(4)),m(g-.006*x(2),y+.02*x(5),l-.003*x(4)),A,E,ur.thick/2,{rows:9,r:.009,dark:(B,C,M,T)=>si(M)>y-.014?.5:(si(T)>.5?.5:1)*(C>0?.55:1)*(1-.3*zh(0,_h(1,(si(M)-.25)/.05)))})}d=50;for(let g of[-1,1]){let E=g<0?.42:-.36,I=(Ar.y[0]+Ar.y[1])/2;for(let[x,l]of[[ur.s[0]-.012,E-.004],[E+.004,ur.s[1]+.012]]){let y=Ir(d*3)-.5;t(d++,m(x,g*Ar.t+.006*y,I),m(l,g*Ar.t-.006*y,I+.003*y),f,Ar.w,(Ar.y[1]-Ar.y[0])/2,{rows:16,r:.013,dark:(C,M)=>M>.01?.66:1});let B=Math.round((l-x)/.85);for(let C=0;C<B;C++)n(m(x+(l-x)*(C+.5)/B+.05*(Ir(d*5+C)-.5),g*Ar.t,Ar.y[1]-6e-4),c,d*9+C-450)}}d=60;for(let g of[-1,1])for(let E of[-1,1])t(d++,m(g*pt.end[0],E*pt.end[1],L0.foot),m(g*pt.end[0],E*pt.end[1],Gn.y[0]+.004),A,L0.s,L0.t,{rows:6,r:.012,dark:(I,x,l)=>l>.52?.62:1});for(let g of[-1,1])t(d++,m(g*qo.s,-qo.t-.012*g,(qo.y[0]+qo.y[1])/2),m(g*qo.s,qo.t-.01*g,(qo.y[0]+qo.y[1])/2),A,qo.w,(qo.y[1]-qo.y[0])/2,{rows:9,r:.01,dark:(E,I,x)=>si(x)<.44?.52:1});let v=60;for(let g of[-1,1])for(let E of[-1,1])n(m(g*(qo.s+qo.w-4e-4),E*pt.middle,.078),A.clone().multiplyScalar(g),v++);d=H0;let p=[[.01,-.006],[-.008,.01]];[-1,1].forEach((g,E)=>t(d++,m(0,g*pt.middle,_r.foot),m(p[E][0],g*pt.middle+p[E][1],_r.top-.02*E),A,_r.r,_r.r,{round:!0,taper:.045,rows:14,r:.014,dark:(I,x,l)=>{let y=(_r.foot+_r.top)/2+l;return y<.42&&y>.1&&x*g<0?.74:1}}));let[w,b]=pt.mooring;t(d++,m(w,b,_r.foot),m(w-.004,b+.006,ua.top),A,ua.r,ua.r,{round:!0,taper:.03,rows:14,r:.016,dark:(g,E,I)=>{let x=(_r.foot+ua.top)/2+I;return si(x-ua.tie+.03)<.075?.66:1}});{let E=e?40:76,I=e?5:8,x=ua.r*.985+.0135*.82,l=2.62,y=Math.atan2(.48-b,2.645-w),B=[],C=0,M=null,T=null;for(let S=0;S<=E;S++){let Q=S/E,k=y-Q*l*z0,D=Pn(w+Pc(k)*(x+.004*fr(Q*40)),b+fr(k)*(x+.004*fr(Q*40)),ua.tie-.003-Q*l*.0135*1.92+.004*fr(k*2+1));B.push(D)}{let S=B[E],Q=y-l*z0,k=Pn(Pc(Q),fr(Q),0),D=Pn(fr(Q),-Pc(Q),0);for(let F=1;F<=10;F++){let z=F/10;B.push(S.clone().addScaledVector(k,.016*fr(z*2.4)).addScaledVector(D,.04*fr(z*1.6)).add(Pn(0,0,-.19*z*(.45+.55*z))))}}let R=[];B.forEach((S,Q)=>{let k=m(S.x,S.y,S.z),D=B[_h(Q+1,B.length-1)],F=B[zh(Q-1,0)],z=m(D.x,D.y,D.z).sub(m(F.x,F.y,F.z)).normalize(),L=Pn(0,0,0);T=(T||c.clone()).addScaledVector(z,-(T||c).dot(z)).normalize(),L.crossVectors(z,T),M&&(C+=k.distanceTo(M)),M=k;let H=Q===B.length-1,G=Q>B.length-3?1.22:1;for(let N=0;N<I;N++){let P=N/I*z0,O=T.clone().multiplyScalar(Pc(P)).addScaledVector(L,fr(P));R.push(o(k.clone().addScaledVector(O,.0135*(H?.55:G)),O,[C,P,0,F0],[.0135,.0135,1,Q<E?.86:1]))}});for(let S=0;S+1<B.length;S++)for(let Q=0;Q<I;Q++){let k=R[S*I+Q],D=R[S*I+(Q+1)%I],F=R[(S+1)*I+Q],z=R[(S+1)*I+(Q+1)%I];r.push(k,D,F,D,z,F)}let _=(B.length-1)*I;for(let S=1;S+1<I;S++)r.push(R[_],R[_+S+1],R[_+S])}return a()}var sx=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${Lh-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.20-.30*smoothstep(.0,.020,o.y)); return c*(1.-.66*rim);
  }
  if(id>${F0-.5}&&id<${F0+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${H0-.5}&&id<${H0+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
`;function Hh(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),o.uniforms.uPierSea=t,o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+i0+Ha+sx+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-v701"}function Nh(e,t){let{geometry:n}=e,{position:o,normal:r}=n.attributes;e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements;if(Math.abs(a[1])+Math.abs(a[9])+Math.abs(a[4])+Math.abs(a[6])>.001||a[5]<=0)return;let s=1.538,i=.31,h=s+i,u=0;for(let A=0;A<o.count;A++){let f=o.getY(A)*a[5]+a[13];if(f>h||f<s-.002)continue;let c=o.getX(A)*a[0]+o.getZ(A)*a[8]+a[12],m=o.getX(A)*a[2]+o.getZ(A)*a[10]+a[14],d=s-t(c,m)+.045;if(!(d<=0||d>.61)){if(o.setY(A,o.getY(A)-d*(h-f)/(i*a[5])),r){let v=r.getX(A),p=r.getY(A)/(1+d/i),w=r.getZ(A),b=1/Math.max(1e-4,Math.sqrt(v*v+p*p+w*w));r.setXYZ(A,v*b,p*b,w*b)}u++}}return u&&(o.needsUpdate=!0,r&&(r.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),u}function Ph(e,t,n,o,r,a){let s=e.position,i=e._root3q,h=o.elements,u=s.array,A=i.array;if(!(u instanceof Int16Array&&s.normalized&&A instanceof Int16Array))return()=>null;let f=s.isInterleavedBufferAttribute?s.data.stride:s.itemSize,c=s.offset||0,m=n.x/32767,d=n.y/32767,v=n.z/32767,p=h[0]/32767,w=h[5]/32767,b=h[10]/32767,g=r<=2.04?[2.04]:[1,4,8];function E(I,x,l,y,B,C,M){for(let T=I;T<x;T++){let R=t[T],_=t[T+1];if(R===_)continue;let S=A[R*4+3]*(8/32767);if(!S)continue;let Q=h[12]+A[R*4]*p,k=h[13]+A[R*4+1]*w,D=h[14]+A[R*4+2]*b,F=(A[4*R]+32768>>11)*32+(A[4*R+2]+32768>>11),z=l[F];if(!z){z=new Float64Array(2+g.length*4);for(let U=0;U<z.length;U+=2)z[U]=1/0,z[U+1]=-1/0;l[F]=z,z.number=y.push(z)-1}M[T-I]=z.number,B[0]=Math.min(B[0],Q),B[2]=Math.min(B[2],D),C[0]=Math.max(C[0],Q),C[2]=Math.max(C[2],D);let L=0,H=0,G=0,N=0,P=0,O=0;for(let U=R*f+c,q=_*f+c;U<q;U+=f){let W=u[U],V=u[U+2];L=Math.min(L,W),H=Math.max(H,W),G=Math.min(G,V),N=Math.max(N,V);let oe=u[U+1];P=Math.min(P,oe),O=Math.max(O,oe)}let K=d*Math.min(1,S);z[0]=Math.min(z[0],k+P*K),z[1]=Math.max(z[1],k+O*K);for(let U=0;U<g.length;U++){let q=Math.min(S,g[U]),W=2+U*4;z[W]=Math.min(z[W],Q+L*m*q),z[W+1]=Math.max(z[W+1],Q+H*m*q),z[W+2]=Math.min(z[W+2],D+G*v*q),z[W+3]=Math.max(z[W+3],D+N*v*q)}}}return(I,x)=>{let l=[],y=g.map(()=>[]),B=[1/0,0,1/0],C=[-1/0,0,-1/0],M=new Uint16Array(x-I);E(I,x,[],l,B,C,M);for(let T of l)for(let R=0;R<g.length;R++){let _=new mt,S=2+R*4;_.min.set(T[S]-.39,T[0]-.19,T[S+2]-.39),_.max.set(T[S+1]+.39,T[1]+.02,T[S+3]+.39),y[R].push(_)}return{min:B,max:C,groups:y,knobs:a,tileOf:M}}}var Gh={path_shale:.08,path_grass:.07,rod_fittings:.08},ii=[],N0=new Vt;function Oh(e){return ii.length=0,e.traverse(t=>{t.isMesh&&Gh[t.name]&&ii.push(t)}),ii}function ix(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),N0.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),N0.center.distanceTo(t)-N0.radius>Gh[e.name]*n}function Wh(e,t,n,o=()=>null,r=()=>[],a=null,s=()=>null,i=()=>null){let h=new Ze,u=new uo,A=[],f=new Ze,c=new uo,m=new J,d=new ze,v=0,p=ji(new Ze);function w(){for(;A.length;)A.pop().isolaOccluded=!1}function b(x,l=!1){if(a)for(let y of a.bodies)y.mesh.isolaRanges=!l&&x>0&&y.shown?.[x-1]||null;for(let y of t)y.mesh.isolaRanges=x>0&&y.runs?.[x-1]?.live?y.runs[x-1]:null}let g=e.onBeforeRender,E=e.onAfterShadows,I=e.onAfterRender;return e.onBeforeRender=function(x,l,y){g.apply(this,arguments),v++;let B=n.bladeView!==!1&&!n.lodRangeOff&&y.isPerspectiveCamera&&!y.isArrayCamera;B&&u.setFromProjectionMatrix(h.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse));let C=B&&n.houseHides!==!1?o(y):null,M=B&&n.bankHides!==!1?i(y):null,T=M?C?{hides:S=>M.hides(S)||C.hides(S)}:M:C,R=B&&a?s(y):null;for(let S of t){let{mesh:Q,c:k,width:D}=S;if(!k.cells)continue;let F=(S.runs||=[])[v-1]||={starts:new Int32Array(k.cells.first.length),counts:new Int32Array(k.cells.first.length),count:0,live:!1};F.live=!n.lodRangeOff,!(!F.live||!Q.visible||Q.isolaOccluded)&&(a1(S,k.cells.groups[D],B&&Q.frustumCulled?u:null,Q.frustumCulled?T:null,F),!F.count&&B&&Q.frustumCulled&&(Q.isolaOccluded=!0,A.push(Q)))}let _=null;if(a)for(let S of a.bodies){let{mesh:Q}=S,k=S.shown||=[];B&&S.frame&&S.frame!==_&&(_=S.frame,c.setFromProjectionMatrix(f.copy(S.frame).invert().premultiply(h)),x?.getDrawingBufferSize&&n.roomLevels!==!1?(m.setFromMatrixPosition(y.matrixWorld).applyMatrix4(S.frame),m.grain=i1.px/(.5*y.projectionMatrix.elements[5]*x.getDrawingBufferSize(d).y)):m.grain=0),B&&Q.userData.early&&Q.visible&&Q.onBeforeRender(x,l,y);let D=B&&n.bodyRuns!==!1&&Q.visible&&!Q.isolaOccluded?a.pass(S,v-1,S.frame?c:u,S.indoors?R:S.house&&C?.solid?n.houseSelf===!1?null:C.self||null:C,S.frame?m:null):null;k[v-1]=D,D&&!D.count&&!Q.children.length&&(Q.isolaOccluded=!0,A.push(Q))}if(B&&ii.length&&x?.getDrawingBufferSize&&n.faint!==!1){m.setFromMatrixPosition(y.matrixWorld);let S=.5*Math.abs(y.projectionMatrix.elements[5])*(x.getRenderTarget()?.height||x.getDrawingBufferSize(d).y);for(let Q of ii)Q.visible&&!Q.isolaOccluded&&ix(Q,m,S)&&(Q.isolaOccluded=!0,A.push(Q))}if(C?.solid)for(let{mesh:S,drift:Q}of r())S.visible&&!S.isolaOccluded&&S.geometry.boundingBox&&C.hides(p.local(S,Q))&&(S.isolaOccluded=!0,A.push(S));b(v,!0)},e.onAfterShadows=function(){w(),b(v),E&&E.apply(this,arguments)},e.onAfterRender=function(){I&&I.apply(this,arguments),v=Math.max(0,v-1),b(v)},()=>{w(),v=0,b(0)}}function Gc(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,u])=>u.isInterleavedBufferAttribute||u.isInstancedBufferAttribute||u.isGLBufferAttribute||!u.array||u.count!==n))return e;let o=t.map(([,u])=>({bytes:new Uint8Array(u.array.buffer,u.array.byteOffset,u.array.byteLength),size:u.itemSize*u.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),a=r.length-1,s=new(n>65535?Uint32Array:Uint16Array)(n),i=[],h=(u,A)=>{for(let{bytes:f,size:c}of o)for(let m=0,d=u*c,v=A*c;m<c;m++)if(f[d+m]!==f[v+m])return!1;return!0};for(let u=0;u<n;u++){let A=2166136261;for(let{bytes:c,size:m}of o)for(let d=u*m,v=d+m;d<v;d++)A=Math.imul(A^c[d],16777619);let f=(A^A>>>15)&a;for(;r[f]>=0&&!h(u,i[r[f]]);)f=f+1&a;r[f]<0&&(r[f]=i.length,i.push(u)),s[u]=r[f]}if(i.length>n*.9)return e;for(let[u,A]of t){let f=new A.array.constructor(i.length*A.itemSize);i.forEach((c,m)=>f.set(A.array.subarray(c*A.itemSize,(c+1)*A.itemSize),m*A.itemSize)),e.setAttribute(u,new Fe(f,A.itemSize,A.normalized))}return e.setIndex(new Fe(s,1)),e}var ci=-3.52,Uh=.812,Oc=.28,cx=.015,{abs:lx,floor:qh,max:fx,min:Vh,round:Kh}=Math;function Ax(e){let t=xt.x[0]+.12,n=xt.x[1]-.12,o=Vh(ci-xt.z[0],xt.z[1]-ci)-.12,r=Kh((n-t)/Oc),a=Kh((o-.06)/Oc),s=new J,i=[],h=[],u=[0,1].map(()=>new Float32Array((r+1)*(a+1)).fill(1/0));for(let[A,f]of e)for(let c=0;c<A.count;c++){s.fromBufferAttribute(A,c).applyMatrix4(f);let m=lx(s.z-ci),d=qh((s.x-t)/Oc),v=qh((m-.06)/Oc),p=s.y+Uh*m,w=u[s.z>ci?1:0];for(let b of[d,d+1])for(let g of[v,v+1])b>=0&&b<=r&&g>=0&&g<=a&&(w[g*(r+1)+b]=Vh(w[g*(r+1)+b],p))}return u.forEach((A,f)=>{let c=i.length/3,m=0;for(let d of A)d<1/0&&(m=fx(m,d));if(m)for(let d=0;d<=a;d++)for(let v=0;v<=r;v++){let p=A[d*(r+1)+v],w=.06+(o-.06)*d/a;if(i.push(t+(n-t)*v/r,(p<1/0?p:m-.25)-Uh*w-cx,ci+(f?w:-w)),v&&d){let b=c+d*(r+1)+v;h.push(b,b-1,b-r-1,b-1,b-r-2,b-r-1)}}}),{pos:i,index:h}}function Yh(e,t,n){let o=new Ze().copy(n.matrixWorld).invert(),r=[];e.traverse(u=>{let A=u.material?.name,f=u.isMesh&&u.geometry.attributes.position;f&&(A===t.materials.roofPaint1||A===t.materials.roofPaint2)&&(f.array||f.data?.array)&&(u.updateWorldMatrix(!0,!1),r.push([f,o.clone().multiply(u.matrixWorld)]))});let{pos:a,index:s}=Ax(r);if(!s.length)return null;let i=new ot;i.setAttribute("position",new De(a,3)),i.setAttribute("normal",new De(a.map((u,A)=>A%3===1?1:0),3)),i.setIndex(s);let h=new Ie(i,new ct({color:3809557,side:at}));return h.name="The boards under the tiles",h.userData.houseWarp=h.userData.keepPainted=!0,n.add(h),h}var P0=128,$h=2400,jh=2;function ux(e,t=$h){let n=e.geometry,o=n?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var dx=new Ze;function Jh(e,t,n,o=e.geometry.attributes.position,r=null){let a=(r?dx.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,s=t?t.length:o.count,i=o.isInterleavedBufferAttribute?o.data.array:o.array,h=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,u=o.offset||0,A=o.normalized?i instanceof Int16Array?1/32767:i instanceof Uint16Array?1/65535:i instanceof Int8Array?1/127:1/255:1,f=[];for(let c=0;c<s;c+=P0*3){let m=new mt,{min:d,max:v}=m;for(let p=c,w=Math.min(s,c+P0*3);p<w;p++){let b=(t?t[p]:p)*h+u,g=i[b]*A,E=i[b+1]*A,I=i[b+2]*A,x=a[0]*g+a[4]*E+a[8]*I+a[12],l=a[1]*g+a[5]*E+a[9]*I+a[13],y=a[2]*g+a[6]*E+a[10]*I+a[14];x<d.x&&(d.x=x),x>v.x&&(v.x=x),l<d.y&&(d.y=l),l>v.y&&(v.y=l),y<d.z&&(d.z=y),y>v.z&&(v.z=y)}f.push(m.expandByScalar(n))}return f}function Zh(){let e=[],t=new WeakSet,n=[],o={};function r(A,f=.02,c=!1){if(t.has(A)||!ux(A,c?1:$h))return null;t.add(A),A.updateWorldMatrix(!0,!1);let m=A.geometry,d=new Map,v=A.matrixWorld.clone(),p=c?.isMatrix4?n.find(b=>b.equals(c))||n[n.push(c.clone())-1]:null;for(let b of new Set([m.index,A.userData.lod?.near,A.userData.lod?.far,...(A.userData.lod?.fine||[]).map(g=>g.index)])){if(b===void 0||b&&!b.array)continue;let g=Jh(A,b?b.array:null,f,void 0,p),E=new mt;for(let I of g)E.union(I),p&&(I.room=!0,I.slack=Math.max(0,f-.02));d.set(b||o,{boxes:g,all:E,bytes:b?b.array.BYTES_PER_ELEMENT:1,count:b?b.count:m.attributes.position.count})}let w={mesh:A,g:m,at:v,levels:d,runs:[],stray:f,indoors:!!c,frame:p,house:!!A.userData.houseWarp,own:A.onBeforeRender!==_a.prototype.onBeforeRender&&!A.userData.early,most:Math.max(...[...d.values()].map(b=>b.boxes.length))};return e.push(w),w}function a(A,f=null){let c=e.find(p=>p.mesh===A),m=A.userData.lod,d=A.geometry.attributes.position;if(!c||!m||!c.at.equals(A.matrixWorld))return;let v=f?{array:f,itemSize:3,count:f.length/3}:d;if(v.isInterleavedBufferAttribute?v.data.array:v.array){for(let p of[m.near,m.far,...(m.fine||[]).map(w=>w.index)])if(p?.array&&!c.levels.has(p)){let w=Jh(A,p.array,c.stray,v,c.frame),b=new mt;for(let g of w)b.union(g),c.frame&&(g.room=!0,g.slack=Math.max(0,c.stray-.02));c.levels.set(p,{boxes:w,all:b,bytes:p.array.BYTES_PER_ELEMENT,count:p.count}),w.length>c.most&&(c.most=w.length,c.runs.length=0)}}}function s(A,f,{whole:c,ranges:m,boxes:d,levels:v},p){let w=e.find(E=>E.mesh===A);if(!w||!w.frame||w.own||!w.levels.has(A.geometry.index))return!1;let b=[],g=new mt;for(let E=0;E<d.length;E+=6){let I=new mt;I.min.fromArray(d,E),I.max.fromArray(d,E+3),I.expandByScalar(w.stray),I.room=!0,I.slack=Math.max(0,w.stray-.02),b.push(I),g.union(I)}return w.levels.set(f,{boxes:b,all:g,bytes:f.array.BYTES_PER_ELEMENT,count:c,ranges:m,levels:v,errors:p}),b.length>w.most&&(w.most=b.length,w.runs.length=0),A.geometry.setIndex(f),A.geometry.setDrawRange(0,c),!0}let i={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function h(A,f,c,m,d=null){let{mesh:v,g:p,at:w}=A,b=v.geometry===p?A.levels.get(p.index||o):null;if(!b||!v.frustumCulled||!w.equals(v.matrixWorld))return null;let{boxes:g,bytes:E,count:I}=b,x=A.runs[f]||={starts:new Int32Array(A.most),counts:new Int32Array(A.most),count:0,drawn:0};if(x.count=x.drawn=0,!c.intersectsBox(b.all))return x;if(A.own)return g.some(R=>c.intersectsBox(R)&&!(m&&m.hides(R)))?null:i;if(b.ranges){let{ranges:R,levels:_,errors:S}=b,Q=0,k=-1;for(let D=0;D<g.length;D++){let F=g[D];if(!c.intersectsBox(F)||m&&m.hides(F))continue;let z=0;if(d){let G=Math.max(F.min.x-d.x,0,d.x-F.max.x),N=Math.max(F.min.y-d.y,0,d.y-F.max.y),P=Math.max(F.min.z-d.z,0,d.z-F.max.z),O=Math.sqrt(G*G+N*N+P*P)*d.grain;for(;z<S.length&&S[z]<=O;)z++}let L=R[(D*_+z)*2],H=R[(D*_+z)*2+1];H&&(L===k?x.counts[Q-1]+=H:(x.starts[Q]=L*E,x.counts[Q++]=H),k=L+H,x.drawn+=H)}return x.count=Q,x}let l=Math.max(0,p.drawRange.start),y=Math.min(I,l+p.drawRange.count),B=P0*3,C=0,M=-jh-2,T=0;for(let R=Math.floor(l/B),_=Math.min(g.length,Math.ceil(y/B));R<_;R++){if(!c.intersectsBox(g[R])||m&&m.hides(g[R]))continue;let S=Math.max(l,R*B),Q=Math.min(y,(R+1)*B);C&&R-M<=jh+1?x.counts[C-1]+=Q-T:(x.starts[C]=S*E,x.counts[C++]=Q-S),M=R,T=Q}x.count=C;for(let R=0;R<C;R++)x.drawn+=x.counts[R];return x}return{add:r,boxesNow:A=>e.find(c=>c.mesh===A&&!c.frame)?.levels.get(A.geometry.index||o)?.boxes||null,has:A=>e.some(f=>f.mesh===A),levelsOf:a,graded:s,pass:h,bodies:e}}var Xh={"Kitchen wildflowers":.6,path_shale:.3,"East bank":.05,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Wc(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(Xh[e.name])return Xh[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.32:n===t.materials.pier||n==="WEB_island_mat"?.15:0}var hx=(e,t,n)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)+2*n,G0=new Map,em=(e,t)=>{e&&t&&e!==t&&G0.set(e,t)};function tm(e,t){let n=[],o=0;for(let r=0;r<e.length;r+=3){let a=e[r],s=e[r+1],i=e[r+2];t(a)+t(s)+t(i)>=0?(e[o++]=a,e[o++]=s,e[o++]=i):n.push(a,s,i)}return e.set(n,o),o}function om(e,t,{FrontSide:n,DoubleSide:o}){let r=e.onBeforeRender,a=e.onAfterRender;e.userData.early=!0,e.onBeforeRender=function(s,i,h,...u){r.call(this,s,i,h,...u),t.side=h.matrixWorld.elements[13]<0?o:n},e.onAfterRender=function(...s){t.side=n,a.apply(this,s)}}function nm(e,t,n){let o=new e.Vector3,r=new e.Vector3,a=new Map,s=n.onBeforeRender;n.onBeforeRender=function(u,A,f,c){s.call(this,u,A,f,c),o.setFromMatrixPosition(f.matrixWorld),a.clear()};let i=u=>{let A=a.get(u);if(A===void 0){let f=u.boundingSphere||u.geometry.boundingSphere;A=f?hx(o,r.copy(f.center).applyMatrix4(u.matrixWorld),f.radius*u.matrixWorld.getMaxScaleOnAxis()):1/0,G0.has(u)&&(A=Math.max(A,i(G0.get(u))*1.0001+.001)),a.set(u,A)}return A},h=(u,A)=>{if(u.groupOrder!==A.groupOrder)return u.groupOrder-A.groupOrder;if(u.renderOrder!==A.renderOrder)return u.renderOrder-A.renderOrder;let f=i(u.object),c=i(A.object);return f===c?u.material.id-A.material.id||u.id-A.id:f<c?-1:1};return t.setOpaqueSort(h),h}var{abs:Uc,atan2:qc,ceil:rm,cos:O0,floor:li,max:xs,min:mx,PI:W0,sin:U0,sqrt:am}=Math,Vc=(e,t)=>am(e*e+t*t),Vo=300,zr=.5,px=84,fi=rm(px/zr),gx=.06,vx=.1,q0=.06;function sm(e,t=.02){let{N:n,x0:o,z0:r,cw:a,ch:s,h:i}=e,h=new Float32Array(Vo*fi),u=new Float32Array(Vo),A=NaN,f=0,c=0,m=0,d=2*W0/Vo,v=0,p=!0,w=(E,I)=>{let x=li((E-o)/a-.5),l=li((I-r)/s-.5);if(x<0||l<0||x>=n-1||l>=n-1)return-9;let y=l*n+x;return mx(i[y],i[y+1],i[y+n],i[y+n+1])};function b(E){if(!(E.y<t-.2))return!1;if(Uc(E.x-A)+Uc(E.y-f)+Uc(E.z-c)<q0)return!0;A=E.x,f=E.y,c=E.z;let I=o+n*a,x=r+n*s;if(v=li(Vc(xs(o-A,0,A-I),xs(r-c,0,c-x))/zr)*zr,p=v<4,m=-W0,d=2*W0/Vo,!p){let l=qc((r+x)/2-c,(o+I)/2-A),y=O0(l),B=U0(l),C=0;for(let M of[o-A,I-A])for(let T of[r-c,x-c])C=xs(C,Uc(qc(y*T-B*M,y*M+B*T)));m=l-C,d=2*C/(Vo-1)}for(let l=0;l<Vo;l++){let y=O0(m+l*d),B=U0(m+l*d),C=-1/0,M=!0;u[l]=0;for(let T=0,R=l*fi;T<fi;T++,R++){let _=w(A+y*(v+(T+.5)*zr),c+B*(v+(T+.5)*zr));_<t+gx?(C=-1/0,M=!1):(C=xs(C,(_-vx-f)/(v+(T+1)*zr)),M&&p&&(u[l]=v+(T+1)*zr)),h[R]=C}}return!0}function g({min:E,max:I}){let x=xs(E.x-A,0,A-I.x),l=xs(E.z-c,0,c-I.z),y=Vc(x,l)-q0,B=li((y-v)/zr)-2;if(B<0||B>=fi)return!1;let C=(E.x+I.x)/2-A,M=(E.z+I.z)/2-c,T=qc(M,C),R=Vc(I.x-E.x,I.z-E.z)/2,_=Vc(C,M);if(_<2*R)return!1;let S=R/am(_*_-R*R),Q=_+R,k=(I.y-f+q0)/y,D=p?T-m:qc(U0(T-m-d*Vo/2),O0(T-m-d*Vo/2))+d*Vo/2,F=li((D-S)/d)-1,z=rm((D+S)/d)+1;if(!p&&(F<0||z>=Vo))return!1;for(let L=F;L<=z;L++){let H=(L%Vo+Vo)%Vo;if(!(h[H*fi+B]>k)||u[H]&&Q>u[H]-1)return!1}return!0}return{from:b,hides:g}}var im=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],xx=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],yx=[7,4,9,9,4,11,4,0,11,11,0,13],Kc=[im,xx,yx];function cm(e,t){let n=0,o=e.length*16;for(;n<o;){let r=n+o>>1;e[r>>4]>t?o=r:n=r+1}return n*3}function lm(e,t,n){let o=e.index.array,r=o.length/48;if(!r||r>65536||!Number.isInteger(r))return null;let a=new Uint32Array(r),s=new Float32Array(r);for(let c=0;c<r;c++){let m=c*48,d=o[m];for(let p=1;p<48;p++)if(o[m+p]!==d+im[p])return null;let v=Math.min(4095,Math.max(0,t(d)*4096|0));a[c]=v<<16|c}a.sort();for(let c=0;c<r;c++)s[c]=t(o[(a[c]&65535)*48]);let i=cm(s,n),h=i/48,u=[],A=0;for(let c of Kc)u.push(A),A+=h*c.length;let f=new o.constructor(A);for(let c=0;c<h;c++){let m=o[(a[c]&65535)*48];Kc.forEach((d,v)=>{for(let p=0;p<d.length;p++)f[u[v]+c*d.length+p]=m+d[p]})}return e.setIndex(new e.index.constructor(f,1)),{split:i,seeds:s,at:u}}function V0(e,{split:t,seeds:n,at:o},r,a,s){let i=cm(n,r)/48,h=s?2:Math.min(2,Math.floor(a)),u=Kc[h].length,A=h<2&&i*48===t?Math.floor(i*(a-h)):0;e.setDrawRange(o[h]+A*u,(i-A)*u+(A?A*Kc[h+1].length:0))}function fm(e,t){let n=e.index.array,o=n.length/3,r=new Float32Array(o);for(let A=0;A<o;A++)r[A]=t(n[A*3]);let a=4096,s=new Uint32Array(a+1),i=A=>Math.min(a-1,Math.max(0,A*a|0));for(let A=0;A<o;A++)s[i(r[A])+1]++;for(let A=0;A<a;A++)s[A+1]+=s[A];let h=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),u=new Float32Array(o);for(let A=0;A<o;A++){let f=s[i(r[A])]++;h[f*3]=n[A*3],h[f*3+1]=n[A*3+1],h[f*3+2]=n[A*3+2],u[f]=r[A]}return e.setIndex(new Fe(h,1)),u}var Am=(e,t)=>{let n=0,o=e.length;for(;n<o;){let r=n+o>>1;e[r]>t?o=r:n=r+1}return n*3},ys=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function um({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:r=null}){let a={uLeafKeep:{value:e},uLeafScale:{value:n}},s=null,i=null,h=e,u=n,A=null,f=0;function c(v,p,w=!1){let b=v.geometry.index.count;if(A=w?lm(v.geometry,p,e):null,i=A?null:fm(v.geometry,p),s=v,m(h,u),A){let g=null,E=v.geometry;v.onBeforeShadow=()=>{g={...E.drawRange},V0(E,A,h,1,!0)},v.onAfterShadow=()=>{g&&E.setDrawRange(g.start,g.count),g=null}}console.info(`leaf cards: ${b/3} triangles sorted by seed; the main pass draws ${(v.geometry.drawRange.count/b*100).toFixed(0)} %`)}function m(v,p,w=!1){a.uLeafKeep.value=v,a.uLeafScale.value=p,A?V0(s.geometry,A,v,f,w):s&&s.geometry.setDrawRange(0,Am(i,v))}function d(v,p=0){if(f=r?ys(10,17,v)+ys(18,30,v):ys(Math.max(10,.017*p),Math.max(18,.034*p),v)+ys(Math.max(28,.049*p),Math.max(52,.096*p),v),r){let w=ys(r.from,r.to,v);h=e+(r.keep-e)*w,u=Math.min(Math.sqrt(.76/h),n)}return h}return{uniforms:a,attach:c,update:d,main:()=>m(h,u),mirror:()=>m(Math.min(t,h*(t/e)),r?u:o,!0),keep:e}}function dm({near:e=1,far:t=.3,from:n=40,to:o=90}){let r=[];function a(i,h){let u=fm(i.geometry,h);i.geometry.computeBoundingSphere(),r.push({o:i,seeds:u})}function s(i){for(let{o:h,seeds:u}of r){let A=h.geometry.boundingSphere.center.clone().applyMatrix4(h.matrixWorld),f=Math.hypot(i.position.x-A.x,i.position.z-A.z)-h.geometry.boundingSphere.radius*h.getWorldScale(new J).x;h.geometry.setDrawRange(0,Am(u,e+(t-e)*ys(n,o,f)))}}return{attach:a,update:s}}var hm=!1;function dr(e){hm||(hm=!0,so({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function mm(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function pm(e){addEventListener("error",()=>{mm()&&dr("The island could not load.")}),addEventListener("unhandledrejection",()=>{mm()&&dr("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),dr("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function gm(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}var Ht={uniform:{value:new J(0,0,-1)},reach:5.4,step:.6,on:!0,sync:!1,whole:!1},wx=Ht.step.toFixed(2),Ex=10,Yc=8,sn=36,vn=12,xm=e=>e!==0&&(e&1)===0,ym=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,wm=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function Em(e,t,n,o,r,a){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let s=o+Math.min(e.getY(t),e.getY(t+1))*a.y-r;if(!(s>.05&&s<.8))return 0;for(let i=t;i<t+2;i++)e.setY(i,e.getY(i)-(s+.02)/a.y);return s}function bm(e,t,n){let o=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let a=3*(t[r]+n[r]-2),s=a+3,i=a-6,h=a-3,u=0,A=0;for(let c=0;c<3;c++){let m=e[a+c]+e[s+c]-e[i+c]-e[h+c],d=e[s+c]-e[a+c];u+=m*m/4,A+=d*d}let f=Math.min(.8,.9*Math.sqrt(A)/Math.max(1,Math.sqrt(u)));for(let c=0;c<3;c++){let m=(e[a+c]+e[s+c])/2,d=m+f*(m-(e[i+c]+e[h+c])/2),v=.03*(e[s+c]-e[a+c]);e[a+c]=o(d-v),e[s+c]=o(d+v)}}}var bx=.27,Bx=.23,K0=.22;function Bm(e,t,n,o){let r=0,a=[0,0,0,0];for(let s=n;s<o;){if(!xm(t[s*4+3])){s++;continue}let i=s*3;s+=Yc;let h=0,u=0,A=!1,f=0,c=0,m=0,d=0,v=0,p=0;for(let I=0;I<4;I++){let x=i+I*6,l=e[x+3]-e[x],y=e[x+4]-e[x+1],B=e[x+5]-e[x+2],C=(e[x]+e[x+3])/2,M=(e[x+1]+e[x+4])/2,T=(e[x+2]+e[x+5])/2;a[I]=Math.sqrt(l*l+y*y+B*B),a[I]>u&&(u=a[I]),I&&(h+=Math.sqrt((C-d)**2+(M-v)**2+(T-p)**2),l*f+y*c+B*m<0&&(A=!0)),f=l,c=y,m=B,d=C,v=M,p=T}if(!h||!A&&u<=bx*h&&a[3]<=K0*1.6*u)continue;r++;let w=Math.min(1,Bx*h/u),b=0,g=0,E=0;for(let I=0;I<4;I++){let x=i+I*6,l=(e[x+3]-e[x])*b+(e[x+4]-e[x+1])*g+(e[x+5]-e[x+2])*E<0?-1:1,y=l*.5*w*(I===3&&a[3]>K0*u?K0*u/a[3]:1);for(let B=0;B<3;B++){let C=(e[x+B]+e[x+B+3])/2,M=y*(e[x+B+3]-e[x+B]);e[x+B]=Math.round(C-M),e[x+B+3]=Math.round(C+M)}b=e[x+3]-e[x],g=e[x+4]-e[x+1],E=e[x+5]-e[x+2]}}return r}function Ix(e,t,n,o){let r=n.length/4,a=0,s=f=>{for(let c=0;c<r;)xm(n[c*4+3])?((e[(c+6)*3+1]||e[(c+7)*3+1])&&f(c),c+=Yc):c++};s(()=>a++);let i=new Int16Array(a*sn),h=new Uint8Array(a*vn),u=new Float32Array(a),A=0;return s(f=>{let c=A*sn,m=A*vn;for(let d=f;d<f+Yc;d++)i[c++]=e[d*3],i[c++]=e[d*3+1],i[c++]=e[d*3+2],i[c++]=d-f&1?d-f===1?o[f]-32768:0:Math.round(t[d*4+3]*32767/255);for(let d=0;d<4;d++)i[c++]=n[f*4+d];for(let d=f;d<f+Yc;d+=2)for(let v=0;v<3;v++)h[m++]=t[d*4+v]+t[d*4+4+v]+1>>1;u[A++]=o[f]/65535}),{count:a,shape:i,tint:h,own:u}}var Im="swA swB swC swD swE swF swG swH".split(" "),Cm=`
  uniform vec3 uSward;
  #ifdef SWARD
  uniform vec3 uRootC, uRootH; attribute vec4 _root3q;
  attribute vec4 ${Im.join(", ")}, swT0, swT1, swT2;
  vec3 swPos, swTint; vec4 _height4; float _phase;
  #define position swPos


  void swardPoint() {
    float t = float(gl_VertexID >> 1) / float(SWARD), u = 1. - t, at = 3. * t, off = distance(cameraPosition.xz, uRootC.xz + uRootH.xz * _root3q.xz), far = sqrt(max(uSward.z, .01)) - ${wx}, away = smoothstep(.66 * far, far, off);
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
`,Sm=`
  #ifdef BLADE_NEAR
  { vec2 off = _root - uSward.xy; bool here = dot(off, off) < uSward.z && mod(floor(_root3q.w * 32767. + .5), 2.) < .5 && uMirror < .5;
    #ifdef SWARD
    here = !here;
    #endif
    if (here) transformed.xyz = vec3(0., -1.0e4, 0.); }
  #endif
`;function Cx(e,t,n,o){let r=c=>{let m=Math.sin(n*917.3+c*78.2)*43758.5;return m-Math.floor(m)},a=1.5*(r(1)-.5),s=Math.cos(a)*(.78+.18*r(2)),i=Math.sin(a)*(.78+.18*r(2)),h=6.2832*r(3),u=.08+.11*r(4),A=.74+.24*r(5);for(let c=t;c<t+32;c+=4){let m=e[c],d=e[c+2];e[c]=s*m+i*d,e[c+1]*=A,e[c+2]=s*d-i*m}e[t+15]=32767;let f=(c,m)=>{e[t+c]=Math.max(-32767,Math.min(32767,e[t+c]+m/o[c-32]))};f(32,u*Math.cos(h)),f(33,-.012),f(34,u*Math.sin(h))}function Sx(e,t,n){let o=.8+.09*(n*13.7%1);for(let r=t;r<t+vn;r++)e[r]=Math.round(e[r]*(r%3===(t+2)%3?Math.min(1,o+.07):o))}var Ai=3,xn=12,Ko=1.2,Mx=.9,Rx=(e,t)=>e*e+t*t<Ko*Ko?0:1+Math.min(xn-1,Math.floor((Math.atan2(t,e)/Math.PI+1)*xn/2)),hr=[2,3],Qx=e=>e<hr[0]?0:e<hr[1]?1:2,vm=(e,t)=>e<0?0:e===0?Ko:e>hr.length?t:hr[e-1],kx=(e,t,n=Ko)=>[e,e+1].flatMap(o=>{let r=(o*2/xn-1)*Math.PI;return[n*Math.cos(Math.PI/xn),t/Math.cos(Math.PI/xn)].map(a=>[a*Math.cos(r),a*Math.sin(r)])}),Tx=[[-Ko,-Ko],[-Ko,Ko],[Ko,-Ko],[Ko,Ko]];function Dx(e,t,n,o,r,a,s,i=Ko){let h=t<0?Tx:kx(t,r,i);return e.every(({normal:u,constant:A})=>h.some(([f,c])=>u.x*(n+f)+u.z*(o+c)+Math.max(u.y*a,u.y*s)+A>-Mx))}function Mm(e,t,{pairs:n=10,reach:o=Ht.reach,thick:r=!1,points:a=!1,sync:s=!1}={}){Ht.reach=o,Ht.sync=s;let i=e.getContext(),h=new Ze,u=new uo,A=new Map,f=new ze(1e6,1e6),c=null,m=null,d=0,v=[],p=[],w=[],b,g,E=!0,I=0,x=0,l=[];function y(_){let S=[],Q=new Fe(new Float32Array(n*6),3);d=_;for(let D=2;D<n*2;D+=2)S.push(D-2,D-1,D,D-1,D+1,D);b=new Wl(new Int16Array(_*sn),sn),g=new Wl(new Uint8Array(_*vn),vn);for(let D of[b,g])D.setUsage(Da);let k=new RA(S,1);return Array.from({length:xn+1},()=>Array.from({length:hr.length+1},()=>{let D=new Oi;return D.setIndex(k),D.setAttribute("position",Q),D.boundingSphere=new Vt,B(D,0,0),D}))}function B(_,S,Q){let k=S*sn,D=S*vn;_.instanceCount=Q,_.userData.from=S,_.userData.filled=x,Im.forEach((F,z)=>_.setAttribute(F,new Yn(b,4,k+z*4,!0))),_.setAttribute("_root3q",new Yn(b,4,k+32,!0));for(let F=0;F<3;F++)_.setAttribute("swT"+F,new Yn(g,4,D+F*4,!0))}function C(_){return m||(m=_.clone(),m.onBeforeCompile=_.onBeforeCompile,Object.hasOwn(_,"customProgramCacheKey")&&(m.customProgramCacheKey=_.customProgramCacheKey),m.defines={..._.defines,SWARD:n-1,...a?{SHADE_AT_POINTS:1}:{}},m.name=(_.name||"blade")+" sward",m)}function M(_){let S=_.mesh.geometry,Q=S.attributes,k=Q.position.count,D=[Q.position,Q.color,Q._root3q,Q._phase].map(N=>e.isolaAttributes.get(N)?.buffer);if(D.some(N=>!N))return null;let F=[k*6,k*4,k*8,k*2],z=F.reduce((N,P)=>N+P),L=i.createBuffer(),H=0;i.bindBuffer(i.COPY_WRITE_BUFFER,L),i.bufferData(i.COPY_WRITE_BUFFER,z,i.STREAM_READ),D.forEach((N,P)=>{i.bindBuffer(i.COPY_READ_BUFFER,N),i.copyBufferSubData(i.COPY_READ_BUFFER,i.COPY_WRITE_BUFFER,0,H,F[P]),H+=F[P]}),i.bindBuffer(i.COPY_READ_BUFFER,null),i.bindBuffer(i.COPY_WRITE_BUFFER,null);let G=Ht.sync?null:i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0);return i.flush(),{buffer:L,wait:G,n:k,total:z,seen:I,blades:null}}function T(_){if(_.blades)return!0;if(_.wait){let k=i.clientWaitSync(_.wait,0,0);if(k!==i.ALREADY_SIGNALED&&k!==i.CONDITION_SATISFIED)return!1;i.deleteSync(_.wait)}let S=new ArrayBuffer(_.total),Q=_.n;return i.bindBuffer(i.COPY_READ_BUFFER,_.buffer),i.getBufferSubData(i.COPY_READ_BUFFER,0,new Uint8Array(S)),i.bindBuffer(i.COPY_READ_BUFFER,null),i.deleteBuffer(_.buffer),_.buffer=_.wait=null,_.blades=Ix(new Int16Array(S,0,Q*3),new Uint8Array(S,Q*6,Q*4),new Int16Array(S,Q*10,Q*4),new Uint16Array(S,Q*18,Q)),E=!0,!0}function R(_,S,Q){let k=t.c.value,D=t.h.value,F=[D.x/32767,D.y/32767,D.z/32767],z=Ht.reach*Ht.reach,L=Math.ceil(Ht.reach*3),H=Array.from({length:(xn+1)*L},()=>[]),G=0,N=0;if(Q.forEach(({blades:O},K)=>{for(let U=0;U<O.count;U++){let q=U*sn+32,W=k.x+F[0]*O.shape[q]-_,V=k.z+F[2]*O.shape[q+2]-S,oe=W*W+V*V;if(oe>=z)continue;let te=Math.sqrt(oe);O.own[U]<=Math.max(Yi(Math.max(0,te-1)),Yi(te),Yi(te+1))+1e-4&&(H[Rx(W,V)*L+Math.floor(te*3)].push(K*65536+U),G+=r?2:1)}}),G>d){for(let O of l.flat())O.dispose();l=y(Math.ceil(G*1.35)),c.children.forEach((O,K)=>{O.geometry=l[K][0]})}let P=hr.length+1;x++,w=Array((xn+1)*P+1).fill(0),v=Array((xn+1)*P).fill(1e9),p=Array((xn+1)*P).fill(-1e9);for(let O=0;O<H.length;O++){let K=O%L,U=Math.floor(O/L)*P+Qx((K+.5)/3);(K===0||K===hr[0]*3||K===hr[1]*3)&&(w[U]=N);for(let q of H[O]){let W=Q[q>>>16].blades,V=q&65535,oe=k.y+F[1]*W.shape[V*sn+33];oe<v[U]&&(v[U]=oe),oe>p[U]&&(p[U]=oe);for(let te=0;te<=+r;te++)b.array.set(W.shape.subarray(V*sn,(V+1)*sn),N*sn),g.array.set(W.tint.subarray(V*vn,(V+1)*vn),N*vn),te&&(Cx(b.array,N*sn,W.own[V],F),Sx(g.array,N*vn,W.own[V])),N++}}for(let[O,K]of[[b,sn],[g,vn]])O.clearUpdateRanges(),O.addUpdateRange(0,G*K),O.needsUpdate=!0;w[(xn+1)*P]=G,f.set(_,S),E=!1}return{get mesh(){return c},held:A,state:Ht,material:C,update(_){let S=Ht.uniform.value,Q=fn[0];if(!Q?.near||!Q.mesh.parent)return;if(!c){c=new Ut,c.name="near_sward",c.matrixAutoUpdate=!1,c.matrix.copy(Q.mesh.matrix),Q.mesh.parent.add(c),l=y(1024);for(let[O]of l){let K=new Ie(O,C(Q.near));K.name="near_sward",K.renderOrder=-1,K.castShadow=K.frustumCulled=K.matrixAutoUpdate=!1,K.raycast=()=>{},K.layers.set(Ai),c.add(K)}c.updateMatrixWorld(!0)}m.clippingPlanes!==Q.near.clippingPlanes&&(m.clippingPlanes=Q.near.clippingPlanes,m.clipIntersection=Q.near.clipIntersection,m.needsUpdate=!0),I++;let{x:k,y:D,z:F}=_.position,z=Ht.reach+Ht.step,L=[],H=Ht.on,G=!1;if(Ht.on)for(let O of fn){let{min:K,max:U}=O.c,q=Math.max(K[0]-k,0,k-U[0]),W=Math.max(K[1]-D,0,D-U[1]),V=Math.max(K[2]-F,0,F-U[2]);if(q*q+W*W+V*V>z*z)continue;G=!0;let oe=A.get(O);if(!oe){if(oe=M(O),!oe){H=!1;continue}A.set(O,oe)}oe.seen=I,T(oe)?L.push(oe):H=!1}let N=Math.hypot(k-f.x,F-f.y);if(H&&G&&(E||N>Ht.step)){R(k,F,L);for(let[O,K]of A)A.size>Ex&&K.seen!==I&&K.blades&&A.delete(O)}let P=Ht.on&&G&&Math.hypot(k-f.x,F-f.y)<1.2&&w.at(-1)>0;if(S.set(f.x,f.y,P?Ht.reach*Ht.reach:-1),c.visible=P,P){_.layers.enable(Ai),_.updateMatrixWorld(),u.setFromProjectionMatrix(h.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse));let O=hr.length+1;c.children.forEach((K,U)=>{let q=-1,W=0;for(let se=0,$=U*O;se<O;se++,$++)w[$+1]>w[$]&&(Ht.whole||Dx(u.planes,U-1,f.x,f.y,vm(se+1,Ht.reach),v[$]-.05,p[$],vm(se,Ht.reach)))&&(q<0&&(q=se),W=se);if(K.visible=q>=0,!K.visible)return;let V=l[U][q],oe=w[U*O+q],te=w[U*O+W+1]-oe;(V.userData.from!==oe||V.userData.filled!==x)&&B(V,oe,te),V.instanceCount=te,K.geometry=V})}}}}var jc=8;function Rm({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let r=Array.from({length:jc},()=>new vt(0,0,-1e4,0)),a={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new vt(1,1,-1,-1)}},s=-1e9,i=NaN,h=NaN,u=()=>{for(let f of r)f.set(0,0,-1e4,0);s=-1e9};function A(f,c){if(a.uPartNow.value=c,Math.hypot(f.x-i,f.z-h)>2.5&&u(),i=f.x,h=f.z,f.y-e(f.x,f.z)>2.6)r[0].w=0;else{if(c-s>t&&r[0].w>0&&Math.hypot(f.x-r[1].x,f.z-r[1].y)>.05){for(let d=jc-1;d>1;d--)r[d].copy(r[d-1]);r[1].set(f.x,f.z,c,1),s=c}r[0].set(f.x,f.z,c,1)}let m=a.uPartBox.value;m.set(1e9,1e9,-1e9,-1e9);for(let d of r)d.w>0&&c-d.z<o&&(m.x=Math.min(m.x,d.x-n),m.y=Math.min(m.y,d.y-n),m.z=Math.max(m.z,d.x+n),m.w=Math.max(m.w,d.y+n))}return{uniforms:a,update:A,clear:u,on:a.uPartOn}}var Jc=(e=.7,t=1.5)=>`
uniform vec4 uPart[${jc}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${jc-1}; i++) {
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
`;var Zt=1,Xc=2.2,_x=e=>Math.pow(Xc/Math.max(e,Xc),1.45),zx={desk:[[2.4,6],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[2.4,5],[3.6,4],[5.2,4],[7.5,3],[10.5,3],[15,2]]},Qm={desk:1800,phone:1e3},Lx=e=>zx[e].map(([t,n],o,r)=>{let a=o?r[o-1][0]:0;return{to:t,pairs:n,from:a,blades:Math.ceil(Qm[e]*_x(a))}});function km(e,t,n,o=320){let r=new Uint16Array(o*o*2),a=_s.toHalfFloat;for(let i=0,h=0;i<o;i++)for(let u=0;u<o;u++){let A=e.x+(u+.5)/o*e.z,f=e.y+(i+.5)/o*e.w,c=t(A,f);r[h++]=a(c),r[h++]=a(c>.02?Math.max(-.5,Math.min(1,n(A,f))):-.5)}let s=new Qo(r,o,o,kn,Fo);return s.magFilter=s.minFilter=Gt,s.generateMipmaps=!1,s.needsUpdate=!0,s.name="turf-map",s}var Fx=`
uniform float uMost, uReach, uPx;
uniform sampler2D uGrassTex; uniform vec2 uGrassMin, uGrassSize; uniform float uGrassLean, uGrassFlut, uWt, uWindMean; uniform vec3 uGustDir, uTurfSun;
uniform mat4 uShMatrix; attribute vec4 aSquare; varying vec3 vC; varying float vAcross;
uvec3 stir(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; return v; }
vec3 lots(ivec3 p){ return vec3(stir(uvec3(p+ivec3(40000))))*(1./4294967295.); }
void main(){
  float t=position.x, side=position.y; int n=gl_InstanceID%int(aSquare.w); float rank=(float(n)+.5)/uMost;
  gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); vAcross=side;

  vec2 root=aSquare.xy+${Zt.toFixed(1)}*fract(aSquare.z+(float(n)+1.)*vec2(.7548776662,.5698402910));
  vec3 h=lots(ivec3(n,ivec2(aSquare.xy)));
  ivec2 cell=ivec2(floor(root/.21)); vec3 tuft=lots(ivec3(cell,7)); vec2 from=root-(vec2(cell)+.25+.5*tuft.xy)*.21;
  root-=from*(.50-.25*h.x);
  vec2 off=root-cameraPosition.xz; vec4 soil=texture2D(uTurf,(root-uGroundBox.xy)/uGroundBox.zw);
  float d=length(vec3(off,cameraPosition.y-soil.r)), share=pow(${Xc.toFixed(1)}/max(d,${Xc.toFixed(1)}),1.45);
  float grow=clamp((share-rank)/(.30*share),0.,1.)*(1.-smoothstep(.62,1.,d/uReach));
  if(grow<=0.||soil.g<=.01)return;
  float sink, slim, held=groundBladeScale(root,d,sink,slim);

  vec2 trod=footTraffic(root); float worn=dot(trod,vec2(.69,.31)), tough=.55*tuft.y+.45*h.x;
  if(worn>.002){ if(worn>.10+.36*tough*tough*tough+.10*tough)return; held=mix(1.,.34,smoothstep(.0,.30,worn))*(.7+.6*tuft.y); sink=-.05*smoothstep(.23,.69,worn); }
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
  at.xz+=normalize(mix(flat_,cross_,.45))*side*broad;
  gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);

  vec3 c=mix(vec3(.205,.375,.100),vec3(.330,.455,.125),.55*h.y+.45*tuft.y); c=mix(c,vec3(.52,.47,.20),step(.955,h.x)*.7);
  c=groundPaint(sceneMeadowPigment(c,root),root);
  float deep=smoothstep(.0,.62,t), thick=smoothstep(.10,.45,held)*(1.-.75*smoothstep(.35,.95,d/uReach));
  c*=mix(vec3(1.),mix(vec3(.20,.30,.33),vec3(1.60,1.50,1.10),deep),mix(.45,1.,thick)); c+=vec3(.100,.085,.016)*t*t*(.5+.5*h.y);
  vec3 sun=normalize(uTurfSun); float through=max(0.,dot(normalize(at-cameraPosition),sun));
  c*=1.+vec3(.62,.56,.06)*through*through*through*t;
  c*=1.+.16*t*dot(way,normalize(sun.xz)); c*=1.+gust*vec3(.62,.52,.30)*(.2+.8*t);
  vec4 s=uShMatrix*vec4(at,1.); float lit=pointShade(s.xyz/s.w);
  vC=c*sceneTurfLight(lit)*sceneTurfTint(lit);
}
`,Hx=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.+.085*vAcross),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function Nx(e,t,n,o,r,a){let s=n.at(-1).to,i=Math.floor((e.x-s)/Zt),h=Math.floor((e.x+s)/Zt),u=Math.floor((e.z-s)/Zt),A=Math.floor((e.z+s)/Zt),f=[];for(let c=i;c<=h;c++)for(let m=u;m<=A;m++){let d=c*Zt,v=m*Zt,p=o(d,v),w=r(d,v);if(w<p)continue;let b=Math.max(d-e.x,0,e.x-d-Zt),g=Math.max(v-e.z,0,e.z-v-Zt),E=Math.max(p-e.y,0,e.y-w),I=Math.hypot(b,E,g);I>=s||t&&!t.every(({normal:x,constant:l})=>x.x*(d+(x.x>0?Zt+.2:-.2))+x.y*(x.y>0?w+.35:p)+x.z*(v+(x.z>0?Zt+.2:-.2))+l>0)||f.push({x:d,z:v,d:I,level:n.findIndex(x=>I<x.to)})}f.sort((c,m)=>c.d-m.d);for(let c of f)a(c);return f.length}function Tm(e,t,n,o){t.uTurf.value=n;let r=Lx(e),a=new Ut,s=new Ze,i=new uo,h=new ze;a.name="fine_turf";let u=new Mt({side:at,defines:{SHADE_AT_POINTS:1},vertexShader:Tr+ir+Jc()+Zs+Td+Fx,fragmentShader:Hx,uniforms:{...t,uMost:{value:Qm[e]},uReach:{value:r.at(-1).to},uPx:{value:.001}}});u.name="fine turf";let A=n.image.width,f=_s.fromHalfFloat,c=new Map,m=(b,g)=>Math.round(b/Zt)*4096+Math.round(g/Zt);{let b=n.image.data;for(let g=0;g<A;g++)for(let E=0;E<A;E++){let I=(g*A+E)*2,x=f(b[I]);if(f(b[I+1])<=0||x<.05)continue;let l=o.x+(E+.5)/A*o.z,y=o.y+(g+.5)/A*o.w,B=m(Math.floor(l/Zt)*Zt,Math.floor(y/Zt)*Zt),C=c.get(B);C?(C[0]=Math.min(C[0],x),C[1]=Math.max(C[1],x)):c.set(B,[x,x])}}let d=(b,g)=>c.get(m(b,g))?.[0]??1,v=(b,g)=>c.get(m(b,g))?.[1]??0,p=r.map(b=>{let g=new Oi,E=[],I=[],x=Math.ceil(Math.PI*((b.to/Zt+1.5)**2-Math.max(0,b.from/Zt-1)**2));for(let B=0;B<b.pairs;B++){let C=B/(b.pairs-1);E.push(C,-1,0,C,1,0),B&&(I.push(B*2-2,B*2-1,B*2),B<b.pairs-1&&I.push(B*2-1,B*2+1,B*2))}g.setAttribute("position",new De(E,3)),g.setIndex(I);let l=new zA(new Float32Array(x*4),4,!1,b.blades);l.setUsage(Da),g.setAttribute("aSquare",l),g.instanceCount=0;let y=new Ie(g,u);return y.name="fine_turf",y.frustumCulled=y.castShadow=y.matrixAutoUpdate=!1,y.raycast=()=>{},y.renderOrder=-1,y.layers.set(Ai),a.add(y),{m:y,g,squares:l,most:x,count:0,blades:b.blades}}),w={group:a,levels:r,material:u,on:!0,squares:0,update(b,g){if(a.visible=w.on&&b.position.y<24,!!a.visible){b.layers.enable(Ai),b.updateMatrixWorld(),i.setFromProjectionMatrix(s.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse)),g.getDrawingBufferSize(h),u.uniforms.uPx.value=2/(b.projectionMatrix.elements[5]*h.y);for(let E of p)E.count=0;w.squares=Nx(b.position,i.planes,r,d,v,({x:E,z:I,level:x})=>{let l=p[x];if(l.count>=l.most)return;let y=Math.sin(E*12.9898+I*78.233)*43758.5453;l.squares.array.set([E,I,y-Math.floor(y),l.blades],l.count++*4)});for(let E of p)E.m.visible=E.count>0,E.g.instanceCount=E.count*E.blades,E.count&&(E.squares.clearUpdateRanges(),E.squares.addUpdateRange(0,E.count*4),E.squares.needsUpdate=!0)}}};return w}var Px=2.823529411764706,Gx=2,Ox=130,Y0=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function Dm(e,t,n=0,o=65536){let{nb:r,cnt:a,pat:s,root:i,phase:h,pos:u,hf:A,col:f}=e,c=new Uint32Array(r+1),m=new Map,d=new Map;for(let I=0;I<r;I++)c[I+1]=c[I]+a[I];let v=I=>s[I]*16+a[I],p=(I,x)=>(I+512)*1024+x+512,w=I=>[i[I*3]*1,i[I*3+2]*.68];for(let I=0;I<r;I++)if(h[I]<t){let[x,l]=w(I),y=p(Math.floor(x/256),Math.floor(l/256)),B=m.get(y);B||m.set(y,B=[]),B.push(I),B=d.get(v(I)),B||d.set(v(I),B=[]),B.push(I)}let b=new Float32Array(r);for(let I=0;I<r;I++)if(h[I]<t){let x=255;for(let l=c[I];l<c[I+1];l++)x=Math.min(x,A[l*4]);b[I]=x*Px}let g=(I,x,l)=>{let y=i[I*3+1]*.033,B=Math.floor(x/256),C=Math.floor(l/256),M=0,T=0;for(let R=B-1;R<=B+1;R++)for(let _=C-1;_<=C+1;_++)for(let S of m.get(p(R,_))||[]){if(b[S]>600)continue;let Q=i[S*3]*1-x,k=i[S*3+2]*.68-l,D=1/(Q*Q+k*k+900);M+=D*(i[S*3+1]*.033-b[S]),T+=D}return T?y-M/T:0},E=0;for(let I=0;I<r;I++){if(h[I]<t||h[I]>=o)continue;let[x,l]=w(I),y=Y0(n+I),B=Y0(n+I+1540483477),C=y*6.283185307179586,M=380+380*B,T=x+M*Math.cos(C),R=l+M*Math.sin(C),_=v(I),S=-1,Q=1/0,k=Math.floor(T/256),D=Math.floor(R/256),F=g(I,x,l);if(F>Ox)continue;for(let O=0;O<=3&&(O-1)*256<Q;O++)for(let K=k-O;K<=k+O;K++)for(let U=D-O;U<=D+O;U++)if(Math.max(Math.abs(K-k),Math.abs(U-D))===O)for(let q of m.get(p(K,U))||[]){if(v(q)!==_)continue;let W=Math.hypot(i[q*3]*1-T,i[q*3+2]*.68-R)+Gx*Math.abs(b[q]-F);W<Q&&(Q=W,S=q)}if(S<0){let O=d.get(_);if(!O)continue;S=O[Math.floor(B*O.length)]}let z=(Y0(n+I+461845907)-.5)*.9,L=Math.cos(z),H=Math.sin(z),G=c[I]*4,N=c[S]*4,P=a[I]*4;for(let O=0;O<P;O+=4){let K=u[N+O],U=u[N+O+2];u[G+O]=Math.round(L*K+H*U),u[G+O+1]=u[N+O+1],u[G+O+2]=Math.round(L*U-H*K),A[G+O]=A[N+O],f[G+O]=f[N+O],f[G+O+1]=f[N+O+1],f[G+O+2]=f[N+O+2]}E++}return E}var $0="ISOLA_meadow_codec",Wx=843271497,J0=11,$c=1<<J0,_m=1<<23,Zc=64,X0=Zc+88,Ux=0,qx=1,Vx=11,Kx=12,Yx=13,jx=14,Jx=24,Hm=32,Nm=Hm+128,Pm=Nm+64,Gm=Pm+48,zm=Gm+8;var Lm=e=>e>>>1^-(e&1),Xx=255/720,Om=8192,Z0=32768,$x=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function el(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function ol(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function tl(e,t,n,o,r){let a=ol(e,t,n,r),s=n-.5-a*o,i=n+.5-a*o,h=s>e[t]?s:e[t],u=i<e[t+1]?i:e[t+1];return h<u?(e[t]=h,e[t+1]=u,!0):(e[t]=s,e[t+1]=i,!1)}var Zx=(e,t)=>e>>t&1&&e>>t+1===0;function j0(e,t,n,o,r,a,s){let i=new Float64Array(2),h=!1;for(let u=0;u<n;u++){if(Zx(s,u))continue;if(!h){el(i,0,e[(t+u)*4+o]),h=!0;continue}let A=e[(t+u)*4+o],f=ol(i,0,A,a),c=Math.round(f*r+i[0]),m=Math.round(f*r+i[1]);if(A!==c&&(A!==m||m===c)||!tl(i,0,A,r,a))return 0}return 1}function e5(e,t,n){let o=255;for(let a=0;a<n;a++)e[(t+a)*4]<o&&(o=e[(t+a)*4]);let r=0;for(let a=0;a<n;a++)e[(t+a)*4]===o&&(r|=1<<a);return r}function t5(e,t,n,o){let{nb:r,cnt:a,pat:s,root:i}=n,h=0,u=0,A=0;for(let c=0;c<r;c++){let m=a[c]=e.res(Ux,8,a[c]);s[c]=e.res(qx+(m<9?m:9),0,s[c]),h=i[c*3]=e.res(Vx,h,i[c*3]),u=i[c*3+1]=e.res(Kx,u,i[c*3+1]),A=i[c*3+2]=e.res(Yx,A,i[c*3+2])}let f=new Uint32Array(r+1);for(let c=0;c<r;c++)f[c+1]=f[c]+a[c];Fm(e,n,o,f,!0),t&&Fm(t,n,o,f,!1)}function Fm(e,t,n,o,r){let{nb:a,cnt:s,pat:i,phase:h,pos:u,hf:A,col:f}=t,c=e.enc,m=n.w,d=n.cw,v=n.cs,p=[n.step[0],n.step[2],n.step[1]],w=p.map(C=>1/C),b=new Float64Array(24),g=new Float64Array(32),E=new Float64Array(6),I=new Float64Array(3),x=[];for(let C of Object.keys(m)){let M=new Float64Array(256);m[C].forEach((T,R)=>{T&&T.forEach((_,S)=>_.forEach((Q,k)=>{M[(R*4+S)*8+k]=Q}))}),x[C]=M}let l=128,y=128,B=128;for(let C=0;C<a;C++){if(h[C]<Om!==r)continue;let M=o[C],T=s[C],R=i[C],_=R===0&&T===8?0:1,S=x[R],Q=d[R],k=e.res(jx+(T<9?T:9),3,c?e5(A,M,T):0),D=e.res(Jx+_,5,c?j0(u,M,T,0,p[0],w[0],k)|j0(u,M,T,1,p[1],w[1],k)<<1|j0(u,M,T,2,p[2],w[2],k)<<2:0),F=0,z=0,L=0,H=!1;for(let P=0;P<T;P++){let O=(M+P)*4,K=k>>P&1,U=K&&k>>P+1===0,q=Hm+(_*8+(P<7?P:7))*8;if(U)u[O]=e.res(q+6,-F,u[O]),u[O+2]=e.res(q+6,-L,u[O+2]),u[O+1]=e.res(q+6,-z,u[O+1]);else{if(P===0)I[0]=0,I[1]=0,I[2]=0;else if(S){let te=b[0],se=b[1],$=b[2],ee=P*32;for(let Z=1;Z<P;Z++){let he=g[Z*4],fe=g[Z*4+1],ue=g[Z*4+2],ge=S[ee+Z-1],me=S[ee+8+Z-1];te+=ge*he-me*ue,$+=ge*ue+me*he,se+=S[ee+16+Z-1]*fe+S[ee+24+Z-1]*g[Z*4+3]}I[0]=te,I[1]=se,I[2]=$}else I[0]=b[(P-1)*3],I[1]=b[(P-1)*3+1],I[2]=b[(P-1)*3+2];for(let te=0;te<3;te++){let se=O+te;if(H&&D>>te&1){let $=p[te],ee=e.res(q+3+te,ol(E,te*2,I[te],w[te]),c?ol(E,te*2,u[se],w[te]):0),Z=ee*$+E[te*2],he=ee*$+E[te*2+1],fe=Math.round(Z),ue=Math.round(he);if(fe===ue)u[se]=fe;else{let ge=(fe+.5-Z)/(he-Z),me=ge<0?0:ge>=1?7:Math.floor(ge*8);u[se]=fe+e.res(Gm+me,0,u[se]-fe)}}else u[se]=e.res(q+te,Math.round(I[te]),u[se])}}let W=u[O],V=u[O+1],oe=u[O+2];if(b[P*3]=W,b[P*3+1]=V,b[P*3+2]=oe,P){let te=W-b[0],se=oe-b[2];g[P*4]=te,g[P*4+1]=V-b[1],g[P*4+2]=se,g[P*4+3]=Math.sqrt(te*te+se*se)}K&&(F+=W,z+=V,L+=oe),!U&&(H?(D&1&&tl(E,0,W,p[0],w[0]),D&2&&tl(E,2,V,p[1],w[1]),D&4&&tl(E,4,oe,p[2],w[2])):(el(E,0,W),el(E,2,V),el(E,4,oe),H=!0))}let G=-1;for(let P=0;P<T;P++){let O=(M+P)*4,K=k>>P&1,U=Nm+(_*8+(P<7?P:7))*4,q;if(K&&G>=0)q=e.res(U,G,A[O]);else{let W=-1,V=-1;for(let te=P-1;te>=0;te--){let se=A[(M+te)*4];if(se>0&&se<255){W=te;break}V<0&&(V=te)}let oe=W>=0?1:2;if(W<0&&(W=V),W>=0){let te=Math.round(A[(M+W)*4]+Xx*(b[P*3+1]-b[W*3+1]));te=te<0?0:te>255?255:te,q=e.res(U+oe,te,A[O])}else q=e.res(U+3,0,A[O])}A[O]=q,K&&G<0&&(G=q)}let N=M*4;for(let P=0;P<T;P++){let O=(M+P)*4,K=_*8+(P<7?P:7),U=Pm+K*3,q=Q&&Q[P],W,V,oe;if(P===0)W=y,V=l,oe=B;else if(q){let he=f[N],fe=f[N+1],ue=f[N+2],ge=q[0],me=q[1],Ce=q[2];V=he+ge[P-1],W=fe+me[P-1],oe=ue+Ce[P-1];for(let ke=1;ke<P;ke++){let Se=N+ke*4;V+=ge[ke-1]*(f[Se]-he),W+=me[ke-1]*(f[Se+1]-fe),oe+=Ce[ke-1]*(f[Se+2]-ue)}}else V=f[O-4],W=f[O-3],oe=f[O-2];let te=e.res(U+1,Math.round(W),f[O+1]),se=te-W,$=v[K],ee=e.res(U,Math.round(V+$[0]*se),f[O]),Z=e.res(U+2,Math.round(oe+$[1]*se),f[O+2]);f[O]=ee,f[O+1]=te,f[O+2]=Z,P===0&&(l=ee,y=te,B=Z)}}}function Wm(e){let t=0,n=()=>{let s=0,i=0,h;do h=e[t++],s+=(h&127)*2**i,i+=7;while(h&128);return s},o=new Uint32Array(zm*X0),r=new Uint8Array(zm*$c),a=n();for(let s=0;s<a;s++){let i=n(),h=n(),u=0,A=0;for(let f=0;f<h;f++){u+=n();let c=n();o[i*X0+u]=c|A<<16,r.fill(u,i*$c+A,i*$c+A+c),A+=c}}return{fc:o,lut:r}}var nl=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,r=o&$c-1,a=this.lut[t<<J0|r],s=this.fc[t*X0+a];if(o=(s&65535)*(o>>>J0)+r-(s>>>16),o<_m){let u=this.buf;do o=(o<<8|u[this.p++])>>>0;while(o<_m)}if(this.x=o,a<Zc)return n+Lm(a);let i=a-Zc,h=i>>2;return n+Lm(((4|i&3)<<h|this.raw(h))+Zc-4)}};function Um(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==Wx)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return r.body=8+o,r}function o5(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function qm(e,t,n,o,r,a=!1){let s=o5(n.nb,n.nv);for(let i=0;i<n.nb;i++)s.phase[i]=$x(n.b0+i);return t5(new nl(e,o.rans,o.bits),r?new nl(e,r.rans,r.bits):null,s,t),a&&!r&&Dm(s,Om,n.b0,a===!0?65536:a),n5(s)}var Vm={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function n5(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),r=new Uint8Array(t*4),a=new Uint8Array(t*4);for(let s=0;s<t;s++)n[s*4]=e.root[s*3],n[s*4+1]=e.root[s*3+1],n[s*4+2]=e.root[s*3+2],o[s*2]=e.phase[s],r[s*4]=e.cnt[s],a[s*4]=e.pat[s];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:r.buffer,pattern:a.buffer}}function ef(e,t,n,o){let r=t instanceof Uint8Array?t:new Uint8Array(t),a=e.body+e.tablesLength+o.a,s={rans:r.subarray(a,a+o.aRans),bits:r.subarray(a+o.aRans,a+o.aRans+o.aBits)},i=null;if(n){let h=n instanceof Uint8Array?n:new Uint8Array(n);i={rans:h.subarray(o.b,o.b+o.bRans),bits:h.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a:s,b:i}}function tf(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}function r5(e){let t={},n=[];for(let[o,[r,a,s]]of Object.entries(Vm)){let i=r*a,h=s==="b",u=new Uint8Array((h?e.nb:e.nv)*i);n.push({name:o,dst:u,stride:i,blade:h}),t[o]=u.buffer}return{views:t,put(o,r){let a=e.segments[o];for(let{name:s,dst:i,stride:h,blade:u}of n)i.set(new Uint8Array(r[s]),(u?a.b0:a.v0)*h)}}}var Km=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function a5(e,t,{workerUrl:n,workers:o=4,twins:r=!1}={}){let a=Um(e),s=a.segments,i=Math.min(s.length,o),h=r5(a),u=async()=>{let f=Wm(tf(a,e));for(let[c,m]of s.entries()){await new Promise(p=>setTimeout(p,0));let{a:d,b:v}=ef(a,e,t,m);h.put(c,qm(f,a.params,m,d,v,r))}return{header:a,views:h.views}};if(!n||i<1||typeof Worker>"u")return u();let A=[];try{await new Promise((f,c)=>{let m=0,d=0,v=p=>{if(m>=s.length)return;let w=m++,{a:b,b:g}=ef(a,e,t,s[w]),E={i:w,seg:s[w],params:a.params,twins:r,a:Km(b),b:Km(g)};p.tables||(E.tables=tf(a,e).slice(),p.tables=!0),p.postMessage(E,[E.a.rans.buffer,E.a.bits.buffer,...E.b?[E.b.rans.buffer,E.b.bits.buffer]:[],...E.tables?[E.tables.buffer]:[]])};for(let p=0;p<i;p++){let w=new Worker(n,{type:"module"});w.onmessage=({data:b})=>{if(b.error){c(new Error("meadow worker: "+b.error));return}try{h.put(b.i,b.views)}catch(g){c(g);return}++d===s.length?f():v(w)},w.onerror=b=>c(b.error||new Error("meadow worker: "+(b.message||"failed to start"))),A.push(w),v(w)}})}catch(f){return console.warn("meadow: decoding on the main thread ("+f.message+")"),u()}finally{for(let f of A)f.terminate()}return{header:a,views:h.views}}var rl=class{constructor(t,n){this.name=$0,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[$0];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let r=performance.now();return a5(o,this.opts.rest,this.opts).then(a=>(this.ms=performance.now()-r,a))})),this.decoded.then(o=>o.views[n.stream])):null}};async function Ym(e,t,n,o){let r=new Uint32Array(e.count+1),a=new Uint16Array(e.count),s=0;for(let i=0;i<e.count;i++){i&&!(i&16383)&&await o();let h=e.getX(i);r[i+1]=r[i]+h,a[i]=Math.round(t.getX(i)*65535),(!n||a[i]<32768||a[i]===65535)&&(s+=h)}return{fileStart:r,bph:a,capacity:s}}async function jm(e,t,n,o,r=!1){let a=e.position,s=e.color,i=e._height4;if(Object.keys(e).length!==3||!a?.normalized||!s?.normalized||!i?.normalized||a.itemSize!==3||s.itemSize!==3||i.itemSize!==4||a.data?.stride!==4||s.data?.stride!==4||a.offset||s.offset||i.isInterleavedBufferAttribute||a.count!==s.count||a.count!==i.count||!(a.array instanceof Int16Array&&s.array instanceof Uint8Array&&i.array instanceof Uint8Array))return null;let h=a.array,u=s.array,A=i.array,f=t.length-1,c=t[f],m=r||c===a.count,d=m?h:new Int16Array(3*c),v=m?u:new Uint8Array(4*c);function p(w,b){let g=3*t[w],E=4*t[w];for(let I=w;I<b;I++){let x=4*t[I+1];for(let l=4*n[I];E<x;l+=4)d[g++]=h[l],d[g++]=h[l+1],d[g++]=h[l+2],v[E++]=u[l],v[E++]=u[l+1],v[E++]=u[l+2],v[E++]=A[l]}}for(let w=0;w<f;w+=8192)w&&await o(),p(w,Math.min(w+8192,f));return{position:new Fe(d.subarray(0,3*c),3,!0),paint(w,b,g){let E=new _A(v.subarray(4*b,4*g),4);w.setAttribute("color",new Yn(E,3,0,!0)),w.setAttribute("_height4",new Yn(E,1,3,!0))}}}var s5=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:o,msg:r,transfer:a}=this.queue.shift();this.workersResolve[e]=o,this.workers[e].postMessage(r,a)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let o=this._getIdleWorker();o!==-1?(this._initWorker(o),this.workerStatus|=1<<o,this.workersResolve[o]=n,this.workers[o].postMessage(e,t)):this.queue.push({resolve:n,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},i5=0,Jm=2,c5=1,Xm=2,l5=0,f5=1,A5=10,u5=0,ep=9,tp=15,op=16,np=22,rp=37,ap=43,sp=76,ip=83,cp=97,lp=100,fp=103,Ap=109,up=165,dp=166,d5=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},ui=class{constructor(e,t,n,o){this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=o,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,o=0;for(;this._dataView.getUint8(this._offset)!==t&&o<e;)o++,this._offset++;return o<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,o)}},D6=new Uint8Array([0]),Io=[171,75,84,88,32,50,48,187,13,10,26,10];function $m(e){return typeof TextDecoder<"u"?new TextDecoder().decode(e):Buffer.from(e).toString("utf8")}function h5(e){let t=new Uint8Array(e.buffer,e.byteOffset,Io.length);if(t[0]!==Io[0]||t[1]!==Io[1]||t[2]!==Io[2]||t[3]!==Io[3]||t[4]!==Io[4]||t[5]!==Io[5]||t[6]!==Io[6]||t[7]!==Io[7]||t[8]!==Io[8]||t[9]!==Io[9]||t[10]!==Io[10]||t[11]!==Io[11])throw new Error("Missing KTX 2.0 identifier.");let n=new d5,o=17*Uint32Array.BYTES_PER_ELEMENT,r=new ui(e,Io.length,o,!0);n.vkFormat=r._nextUint32(),n.typeSize=r._nextUint32(),n.pixelWidth=r._nextUint32(),n.pixelHeight=r._nextUint32(),n.pixelDepth=r._nextUint32(),n.layerCount=r._nextUint32(),n.faceCount=r._nextUint32();let a=r._nextUint32();n.supercompressionScheme=r._nextUint32();let s=r._nextUint32(),i=r._nextUint32(),h=r._nextUint32(),u=r._nextUint32(),A=r._nextUint64(),f=r._nextUint64(),c=new ui(e,Io.length+o,3*a*8,!0);for(let k=0;k<a;k++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+c._nextUint64(),c._nextUint64()),uncompressedByteLength:c._nextUint64()});let m=new ui(e,s,i,!0),d={vendorId:m._skip(4)._nextUint16(),descriptorType:m._nextUint16(),versionNumber:m._nextUint16(),descriptorBlockSize:m._nextUint16(),colorModel:m._nextUint8(),colorPrimaries:m._nextUint8(),transferFunction:m._nextUint8(),flags:m._nextUint8(),texelBlockDimension:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],bytesPlane:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],samples:[]},v=(d.descriptorBlockSize/4-6)/4;for(let k=0;k<v;k++){let D={bitOffset:m._nextUint16(),bitLength:m._nextUint8(),channelType:m._nextUint8(),samplePosition:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&D.channelType?(D.sampleLower=m._nextInt32(),D.sampleUpper=m._nextInt32()):(D.sampleLower=m._nextUint32(),D.sampleUpper=m._nextUint32()),d.samples[k]=D}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(d);let p=new ui(e,h,u,!0);for(;p._offset<u;){let k=p._nextUint32(),D=p._scan(k),F=$m(D),z=p._scan(k-D.byteLength);n.keyValue[F]=F.match(/^ktx/i)?$m(z):z,p._offset%4&&p._skip(4-p._offset%4)}if(f<=0)return n;let w=new ui(e,A,f,!0),b=w._nextUint16(),g=w._nextUint16(),E=w._nextUint32(),I=w._nextUint32(),x=w._nextUint32(),l=w._nextUint32(),y=[];for(let k=0;k<a;k++)y.push({imageFlags:w._nextUint32(),rgbSliceByteOffset:w._nextUint32(),rgbSliceByteLength:w._nextUint32(),alphaSliceByteOffset:w._nextUint32(),alphaSliceByteLength:w._nextUint32()});let B=A+w._offset,C=B+E,M=C+I,T=M+x,R=new Uint8Array(e.buffer,e.byteOffset+B,E),_=new Uint8Array(e.buffer,e.byteOffset+C,I),S=new Uint8Array(e.buffer,e.byteOffset+M,x),Q=new Uint8Array(e.buffer,e.byteOffset+T,l);return n.globalData={endpointCount:b,selectorCount:g,imageDescs:y,endpointsData:R,selectorsData:_,tablesData:S,extendedData:Q},n}var of,mr,ff,nf={env:{emscripten_notify_memory_growth:function(e){ff=new Uint8Array(mr.exports.memory.buffer)}}},m5=class{init(){return of||(of=typeof fetch<"u"?fetch("data:application/wasm;base64,"+Zm).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,nf)).then(this._init):WebAssembly.instantiate(Buffer.from(Zm,"base64"),nf).then(this._init),of)}_init(e){mr=e.instance,nf.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!mr)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,o=mr.exports.malloc(n);ff.set(e,o),t=t||Number(mr.exports.ZSTD_findDecompressedSize(o,n));let r=mr.exports.malloc(t),a=mr.exports.ZSTD_decompress(r,t,o,n),s=ff.slice(r,r+a);return mr.exports.free(o),mr.exports.free(r),s}},Zm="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQhBSAGQQR2IQRBICAAdCIAQQFyIQkgASgCACEPQQAhAiADIQYCQANAIAlBAkggAiAPS3JFBEAgAiEHAkAgCARAA0AgBEH//wNxQf//A0YEQCAHQRhqIQcgBiAQSQR/IAZBAmoiBigAACAFdgUgBUEQaiEFIARBEHYLIQQMAQsLA0AgBEEDcSIIQQNGBEAgBUECaiEFIARBAnYhBCAHQQNqIQcMAQsLIAcgCGoiByAPSw0EIAVBAmohBQNAIAIgB0kEQCANIAJBAXRqQQA7AQAgAkEBaiECDAELCyAGIA5LQQAgBiAFQQN1aiIHIAxLG0UEQCAHKAAAIAVBB3EiBXYhBAwCCyAEQQJ2IQQLIAYhBwsCfyALQX9qIAQgAEF/anEiBiAAQQF0QX9qIgggCWsiEUkNABogBCAIcSIEQQAgESAEIABIG2shBiALCyEIIA0gAkEBdGogBkF/aiIEOwEAIAlBASAGayAEIAZBAUgbayEJA0AgCSAASARAIABBAXUhACALQX9qIQsMAQsLAn8gByAOS0EAIAcgBSAIaiIFQQN1aiIGIAxLG0UEQCAFQQdxDAELIAUgDCIGIAdrQQN0awshBSACQQFqIQIgBEUhCCAGKAAAIAVBH3F2IQQMAQsLQWwgCUEBRyAFQSBKcg0BGiABIAJBf2o2AgAgBiAFQQdqQQN1aiADawwBC0FQCyEAIApBEGokACAACwkAQQFBBSAAGwsMACAAIAEoAAA2AAALqgMBCn8jAEHwAGsiCiQAIAJBAWohDiAAQQhqIQtBgIAEIAVBf2p0QRB1IQxBACECQQEhBkEBIAV0IglBf2oiDyEIA0AgAiAORkUEQAJAIAEgAkEBdCINai8BACIHQf//A0YEQCALIAhBA3RqIAI2AgQgCEF/aiEIQQEhBwwBCyAGQQAgDCAHQRB0QRB1ShshBgsgCiANaiAHOwEAIAJBAWohAgwBCwsgACAFNgIEIAAgBjYCACAJQQN2IAlBAXZqQQNqIQxBACEAQQAhBkEAIQIDQCAGIA5GBEADQAJAIAAgCUYNACAKIAsgAEEDdGoiASgCBCIGQQF0aiICIAIvAQAiAkEBajsBACABIAUgAhAUayIIOgADIAEgAiAIQf8BcXQgCWs7AQAgASAEIAZBAnQiAmooAgA6AAIgASACIANqKAIANgIEIABBAWohAAwBCwsFIAEgBkEBdGouAQAhDUEAIQcDQCAHIA1ORQRAIAsgAkEDdGogBjYCBANAIAIgDGogD3EiAiAISw0ACyAHQQFqIQcMAQsLIAZBAWohBgwBCwsgCkHwAGokAAsjAEIAIAEQCSAAhUKHla+vmLbem55/fkLj3MqV/M7y9YV/fAsQACAAQn43AwggACABNgIACyQBAX8gAARAIAEoAgQiAgRAIAEoAgggACACEQEADwsgABAmCwsfACAAIAEgAi8BABAINgIAIAEQBBogACACQQRqNgIEC0oBAX9BoCAoAgAiASAAaiIAQX9MBEBBiCBBMDYCAEF/DwsCQCAAPwBBEHRNDQAgABBmDQBBiCBBMDYCAEF/DwtBoCAgADYCACABC9cBAQh/Qbp/IQoCQCACKAIEIgggAigCACIJaiIOIAEgAGtLDQBBbCEKIAkgBCADKAIAIgtrSw0AIAAgCWoiBCACKAIIIgxrIQ0gACABQWBqIg8gCyAJQQAQKSADIAkgC2o2AgACQAJAIAwgBCAFa00EQCANIQUMAQsgDCAEIAZrSw0CIAcgDSAFayIAaiIBIAhqIAdNBEAgBCABIAgQDxoMAgsgBCABQQAgAGsQDyEBIAIgACAIaiIINgIEIAEgAGshBAsgBCAPIAUgCEEBECkLIA4hCgsgCgubAgEBfyMAQYABayINJAAgDSADNgJ8AkAgAkEDSwRAQX8hCQwBCwJAAkACQAJAIAJBAWsOAwADAgELIAZFBEBBuH8hCQwEC0FsIQkgBS0AACICIANLDQMgACAHIAJBAnQiAmooAgAgAiAIaigCABA7IAEgADYCAEEBIQkMAwsgASAJNgIAQQAhCQwCCyAKRQRAQWwhCQwCC0EAIQkgC0UgDEEZSHINAUEIIAR0QQhqIQBBACECA0AgAiAATw0CIAJBQGshAgwAAAsAC0FsIQkgDSANQfwAaiANQfgAaiAFIAYQFSICEAMNACANKAJ4IgMgBEsNACAAIA0gDSgCfCAHIAggAxAYIAEgADYCACACIQkLIA1BgAFqJAAgCQsLACAAIAEgAhALGgsQACAALwAAIAAtAAJBEHRyCy8AAn9BuH8gAUEISQ0AGkFyIAAoAAQiAEF3Sw0AGkG4fyAAQQhqIgAgACABSxsLCwkAIAAgATsAAAsDAAELigYBBX8gACAAKAIAIgVBfnE2AgBBACAAIAVBAXZqQYQgKAIAIgQgAEYbIQECQAJAIAAoAgQiAkUNACACKAIAIgNBAXENACACQQhqIgUgA0EBdkF4aiIDQQggA0EISxtnQR9zQQJ0QYAfaiIDKAIARgRAIAMgAigCDDYCAAsgAigCCCIDBEAgAyACKAIMNgIECyACKAIMIgMEQCADIAIoAgg2AgALIAIgAigCACAAKAIAQX5xajYCAEGEICEAAkACQCABRQ0AIAEgAjYCBCABKAIAIgNBAXENASADQQF2QXhqIgNBCCADQQhLG2dBH3NBAnRBgB9qIgMoAgAgAUEIakYEQCADIAEoAgw2AgALIAEoAggiAwRAIAMgASgCDDYCBAsgASgCDCIDBEAgAyABKAIINgIAQYQgKAIAIQQLIAIgAigCACABKAIAQX5xajYCACABIARGDQAgASABKAIAQQF2akEEaiEACyAAIAI2AgALIAIoAgBBAXZBeGoiAEEIIABBCEsbZ0Efc0ECdEGAH2oiASgCACEAIAEgBTYCACACIAA2AgwgAkEANgIIIABFDQEgACAFNgIADwsCQCABRQ0AIAEoAgAiAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAigCACABQQhqRgRAIAIgASgCDDYCAAsgASgCCCICBEAgAiABKAIMNgIECyABKAIMIgIEQCACIAEoAgg2AgBBhCAoAgAhBAsgACAAKAIAIAEoAgBBfnFqIgI2AgACQCABIARHBEAgASABKAIAQQF2aiAANgIEIAAoAgAhAgwBC0GEICAANgIACyACQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgIoAgAhASACIABBCGoiAjYCACAAIAE2AgwgAEEANgIIIAFFDQEgASACNgIADwsgBUEBdkF4aiIBQQggAUEISxtnQR9zQQJ0QYAfaiICKAIAIQEgAiAAQQhqIgI2AgAgACABNgIMIABBADYCCCABRQ0AIAEgAjYCAAsLDgAgAARAIABBeGoQJQsLgAIBA38CQCAAQQ9qQXhxQYQgKAIAKAIAQQF2ayICEB1Bf0YNAAJAQYQgKAIAIgAoAgAiAUEBcQ0AIAFBAXZBeGoiAUEIIAFBCEsbZ0Efc0ECdEGAH2oiASgCACAAQQhqRgRAIAEgACgCDDYCAAsgACgCCCIBBEAgASAAKAIMNgIECyAAKAIMIgFFDQAgASAAKAIINgIAC0EBIQEgACAAKAIAIAJBAXRqIgI2AgAgAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAygCACECIAMgAEEIaiIDNgIAIAAgAjYCDCAAQQA2AgggAkUNACACIAM2AgALIAELtwIBA38CQAJAIABBASAAGyICEDgiAA0AAkACQEGEICgCACIARQ0AIAAoAgAiA0EBcQ0AIAAgA0EBcjYCACADQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgAgAEEIakYEQCABIAAoAgw2AgALIAAoAggiAQRAIAEgACgCDDYCBAsgACgCDCIBBEAgASAAKAIINgIACyACECchAkEAIQFBhCAoAgAhACACDQEgACAAKAIAQX5xNgIAQQAPCyACQQ9qQXhxIgMQHSICQX9GDQIgAkEHakF4cSIAIAJHBEAgACACaxAdQX9GDQMLAkBBhCAoAgAiAUUEQEGAICAANgIADAELIAAgATYCBAtBhCAgADYCACAAIANBAXRBAXI2AgAMAQsgAEUNAQsgAEEIaiEBCyABC7kDAQJ/IAAgA2ohBQJAIANBB0wEQANAIAAgBU8NAiAAIAItAAA6AAAgAEEBaiEAIAJBAWohAgwAAAsACyAEQQFGBEACQCAAIAJrIgZBB00EQCAAIAItAAA6AAAgACACLQABOgABIAAgAi0AAjoAAiAAIAItAAM6AAMgAEEEaiACIAZBAnQiBkHAHmooAgBqIgIQFyACIAZB4B5qKAIAayECDAELIAAgAhAMCyACQQhqIQIgAEEIaiEACwJAAkACQAJAIAUgAU0EQCAAIANqIQEgBEEBRyAAIAJrQQ9Kcg0BA0AgACACEAwgAkEIaiECIABBCGoiACABSQ0ACwwFCyAAIAFLBEAgACEBDAQLIARBAUcgACACa0EPSnINASAAIQMgAiEEA0AgAyAEEAwgBEEIaiEEIANBCGoiAyABSQ0ACwwCCwNAIAAgAhAHIAJBEGohAiAAQRBqIgAgAUkNAAsMAwsgACEDIAIhBANAIAMgBBAHIARBEGohBCADQRBqIgMgAUkNAAsLIAIgASAAa2ohAgsDQCABIAVPDQEgASACLQAAOgAAIAFBAWohASACQQFqIQIMAAALAAsLQQECfyAAIAAoArjgASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",rf=new WeakMap,af=0,sf,da=class di extends OA{constructor(t){super(t),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new s5,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return this.workerConfig={astcSupported:await t.hasFeatureAsync("texture-compression-astc"),etc1Supported:await t.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await t.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await t.hasFeatureAsync("texture-compression-bc"),bptcSupported:await t.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await t.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-bc"),bptcSupported:t.hasFeature("texture-compression-bptc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let t=new Gi(this.manager);t.setPath(this.transcoderPath),t.setWithCredentials(this.withCredentials);let n=t.loadAsync("basis_transcoder.js"),o=new Gi(this.manager);o.setPath(this.transcoderPath),o.setResponseType("arraybuffer"),o.setWithCredentials(this.withCredentials);let r=o.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([n,r]).then(([a,s])=>{let i=di.BasisWorker.toString(),h=["/* constants */","let _EngineFormat = "+JSON.stringify(di.EngineFormat),"let _TranscoderFormat = "+JSON.stringify(di.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(di.BasisFormat),"/* basis_transcoder.js */",a,"/* worker */",i.substring(i.indexOf("{")+1,i.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([h])),this.transcoderBinary=s,this.workerPool.setWorkerCreator(()=>{let u=new Worker(this.workerSourceURL),A=this.transcoderBinary.slice(0);return u.postMessage({type:"init",config:this.workerConfig,transcoderBinary:A},[A]),u})}),af>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),af++}return this.transcoderPending}load(t,n,o,r){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let a=new Gi(this.manager);a.setResponseType("arraybuffer"),a.setWithCredentials(this.withCredentials),a.load(t,s=>{if(rf.has(s))return rf.get(s).promise.then(n).catch(r);this._createTexture(s).then(i=>n?n(i):null).catch(r)},o,r)}_createTextureFrom(t,n){let{faces:o,width:r,height:a,format:s,type:i,error:h,dfdFlags:u}=t;if(i==="error")return Promise.reject(h);let A;if(n.faceCount===6)A=new PA(o,s,vo);else{let f=o[0].mipmaps;A=n.layerCount>1?new NA(f,r,a,n.layerCount,s,vo):new Gl(f,r,a,s,vo)}return A.minFilter=o[0].mipmaps.length===1?Gt:_i,A.magFilter=Gt,A.generateMipmaps=!1,A.needsUpdate=!0,A.colorSpace=hp(n),A.premultiplyAlpha=!!(u&c5),A}async _createTexture(t,n={}){let o=h5(new Uint8Array(t));if(o.vkFormat!==u5)return g5(o);let r=n,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:r},[t])).then(s=>this._createTextureFrom(s.data,o));return rf.set(t,{promise:a}),a}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),af--,this}};da.BasisFormat={ETC1S:0,UASTC_4x4:1};da.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16};da.EngineFormat={RGBAFormat:Ho,RGBA_ASTC_4x4_Format:wA,RGBA_BPTC_Format:EA,RGBA_ETC2_EAC_Format:yA,RGBA_PVRTC_4BPPV1_Format:gA,RGBA_S3TC_DXT5_Format:mA,RGB_ETC1_Format:vA,RGB_ETC2_Format:xA,RGB_PVRTC_4BPPV1_Format:pA,RGBA_S3TC_DXT1_Format:hA};da.BasisWorker=function(){let e,t,n,o=_EngineFormat,r=_TranscoderFormat,a=_BasisFormat;self.addEventListener("message",function(d){let v=d.data;switch(v.type){case"init":e=v.config,s(v.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:p,buffers:w,width:b,height:g,hasAlpha:E,format:I,dfdFlags:x}=i(v.buffer);self.postMessage({type:"transcode",id:v.id,faces:p,width:b,height:g,hasAlpha:E,format:I,dfdFlags:x},w)}catch(p){console.error(p),self.postMessage({type:"error",id:v.id,error:p.message})}});break}});function s(d){t=new Promise(v=>{n={wasmBinary:d,onRuntimeInitialized:v},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function i(d){let v=new n.KTX2File(new Uint8Array(d));function p(){v.close(),v.delete()}if(!v.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let w=v.isUASTC()?a.UASTC_4x4:a.ETC1S,b=v.getWidth(),g=v.getHeight(),E=v.getLayers()||1,I=v.getLevels(),x=v.getFaces(),l=v.getHasAlpha(),y=v.getDFDFlags(),{transcoderFormat:B,engineFormat:C}=f(w,b,g,l);if(!b||!g||!I)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!v.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");let M=[],T=[];for(let R=0;R<x;R++){let _=[];for(let S=0;S<I;S++){let Q=[],k,D;for(let z=0;z<E;z++){let L=v.getImageLevelInfo(S,z,R);R===0&&S===0&&z===0&&(L.origWidth%4!==0||L.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),I>1?(k=L.origWidth,D=L.origHeight):(k=L.width,D=L.height);let H=new Uint8Array(v.getImageTranscodedSizeInBytes(S,z,0,B));if(!v.transcodeImage(H,S,z,R,B,0,-1,-1))throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");Q.push(H)}let F=m(Q);_.push({data:F,width:k,height:D}),T.push(F.buffer)}M.push({mipmaps:_,width:b,height:g,format:C})}return p(),{faces:M,buffers:T,width:b,height:g,hasAlpha:l,format:C,dfdFlags:y}}let h=[{if:"astcSupported",basisFormat:[a.UASTC_4x4],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[o.RGBA_ASTC_4x4_Format,o.RGBA_ASTC_4x4_Format],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[o.RGBA_BPTC_Format,o.RGBA_BPTC_Format],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.BC1,r.BC3],engineFormat:[o.RGBA_S3TC_DXT1_Format,o.RGBA_S3TC_DXT5_Format],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[o.RGB_ETC2_Format,o.RGBA_ETC2_EAC_Format],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.ETC1],engineFormat:[o.RGB_ETC1_Format],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[o.RGB_PVRTC_4BPPV1_Format,o.RGBA_PVRTC_4BPPV1_Format],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0}],u=h.sort(function(d,v){return d.priorityETC1S-v.priorityETC1S}),A=h.sort(function(d,v){return d.priorityUASTC-v.priorityUASTC});function f(d,v,p,w){let b,g,E=d===a.ETC1S?u:A;for(let I=0;I<E.length;I++){let x=E[I];if(e[x.if]&&x.basisFormat.includes(d)&&!(w&&x.transcoderFormat.length<2)&&!(x.needsPowerOfTwo&&!(c(v)&&c(p))))return b=x.transcoderFormat[w?1:0],g=x.engineFormat[w?1:0],{transcoderFormat:b,engineFormat:g}}return console.warn("THREE.KTX2Loader: No suitable compressed texture format found. Decoding to RGBA32."),b=r.RGBA32,g=o.RGBAFormat,{transcoderFormat:b,engineFormat:g}}function c(d){return d<=2?!0:(d&d-1)===0&&d!==0}function m(d){if(d.length===1)return d[0];let v=0;for(let b=0;b<d.length;b++){let g=d[b];v+=g.byteLength}let p=new Uint8Array(v),w=0;for(let b=0;b<d.length;b++){let g=d[b];p.set(g,w),w+=g.byteLength}return p}};var p5=new Set([Ho,kn,Ta]),cf={[Ap]:Ho,[cp]:Ho,[rp]:Ho,[ap]:Ho,[fp]:kn,[ip]:kn,[op]:kn,[np]:kn,[lp]:Ta,[sp]:Ta,[tp]:Ta,[ep]:Ta,[dp]:Nl,[up]:Nl},lf={[Ap]:Ur,[cp]:Fo,[rp]:vo,[ap]:vo,[fp]:Ur,[ip]:Fo,[op]:vo,[np]:vo,[lp]:Ur,[sp]:Fo,[tp]:vo,[ep]:vo,[dp]:vo,[up]:vo};async function g5(e){let{vkFormat:t}=e;if(cf[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let n;e.supercompressionScheme===Jm&&(sf||(sf=new Promise(async a=>{let s=new m5;await s.init(),a(s)})),n=await sf);let o=[];for(let a=0;a<e.levels.length;a++){let s=Math.max(1,e.pixelWidth>>a),i=Math.max(1,e.pixelHeight>>a),h=e.pixelDepth?Math.max(1,e.pixelDepth>>a):0,u=e.levels[a],A;if(e.supercompressionScheme===i5)A=u.levelData;else if(e.supercompressionScheme===Jm)A=n.decode(u.levelData,u.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let f;lf[t]===Ur?f=new Float32Array(A.buffer,A.byteOffset,A.byteLength/Float32Array.BYTES_PER_ELEMENT):lf[t]===Fo?f=new Uint16Array(A.buffer,A.byteOffset,A.byteLength/Uint16Array.BYTES_PER_ELEMENT):f=A,o.push({data:f,width:s,height:i,depth:h})}let r;if(p5.has(cf[t]))r=e.pixelDepth===0?new Qo(o[0].data,e.pixelWidth,e.pixelHeight):new SA(o[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");r=new Gl(o,e.pixelWidth,e.pixelHeight)}return r.mipmaps=o,r.type=lf[t],r.format=cf[t],r.colorSpace=hp(e),r.needsUpdate=!0,Promise.resolve(r)}function hp(e){let t=e.dataFormatDescriptor[0];return t.colorPrimaries===f5?t.transferFunction===Xm?bo:bA:t.colorPrimaries===A5?t.transferFunction===Xm?BA:IA:t.colorPrimaries===l5?Er:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),Er)}var Lr=e=>+(e/1048576).toFixed(1),al="isola-visit";function mp(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function v5(e){let t=new Set,n=0,o={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let a=r.geometry,s=0;for(let h of Object.values(a.attributes)){let u=h.isInterleavedBufferAttribute?h.data:h;t.has(u)||(t.add(u),s+=(h.isInterleavedBufferAttribute?u.stride*u.count:h.count*h.itemSize)*mp(h))}a.index&&!t.has(a.index)&&(t.add(a.index),s+=a.index.count*mp(a.index)),n+=s;let i=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";o[i]=(o[i]||0)+s}),{bytes:n,by:o}}function x5(e,t=[]){let n=new Set,o=0,r=[],a=s=>{if(!s||!s.isTexture||s.isRenderTargetTexture||n.has(s)||!s.image)return;n.add(s);let i=s.image,h=i.width||0,u=i.height||0;if(!h||!u)return;let A=h*u*(s.isCompressedTexture?1:4)*(s.generateMipmaps||s.isCompressedTexture&&s.mipmaps&&s.mipmaps.length>1?4/3:1);o+=A,r.push({name:s.name||(i.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:h,h:u,mb:Lr(A)})};e.traverse(s=>{let i=s.material?[].concat(s.material):[];for(let h of i){for(let u of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])a(h[u]);if(h.uniforms)for(let u of Object.values(h.uniforms))a(u&&u.value)}});for(let s of t)a(s);return r.sort((s,i)=>i.mb-s.mb),{bytes:o,list:r}}function pp(e){let{renderer:t,scene:n}=e,o=[],r=!1,a=null;try{let A=localStorage.getItem(al);(A==="loading"||A==="ready")&&(a="died while "+A),localStorage.setItem(al,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(al,"left")}catch{}});let s=null,i=-1e9,h=(A=!0)=>{let f=performance.now();(A||!s||f-i>1e4)&&(s={geo:v5(n),tex:x5(n,e.extraTextures||[])},i=f);let{geo:c,tex:m}=s,d=(e.targets?e.targets():[]).map(x=>({...x,mb:Lr(x.w*x.h*x.bpp)})),v=+d.reduce((x,l)=>x+l.mb,0).toFixed(1),p=o.slice().sort((x,l)=>x-l),w=p.length?{median:+p[p.length>>1].toFixed(1),p90:+p[Math.floor(p.length*.9)].toFixed(1),n:p.length}:null,b=performance.memory?Lr(performance.memory.usedJSHeapSize):null,g=e.load?e.load():{},E=x=>g[x]===void 0?null:Math.round(g[x]-g.t0),I=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[I.width,I.height],css:[innerWidth,innerHeight],geometryMB:Lr(c.bytes),geometryBy:Object.fromEntries(Object.entries(c.by).sort((x,l)=>l[1]-x[1]).slice(0,12).map(([x,l])=>[x,Lr(l)])),texturesMB:Lr(m.bytes),textures:m.list.slice(0,12),targetsMB:v,targets:d,totalMB:+(Lr(c.bytes)+Lr(m.bytes)+v+(b||0)).toFixed(0),heapMB:b,frame:w,programs:(t.info.programs||[]).length,load:{fetched:E("fetched"),parsed:E("parsed"),meadow:E("meadow"),visited:E("visited"),ready:E("ready"),meadowFetched:E("meadowFetched"),meadowReady:E("meadowReady")},ready:r,lastVisit:a}};window.STATS=()=>h(!0);let u=null;if(e.overlay){u=document.createElement("pre"),u.id="stats",u.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(u);let A=()=>{let f=h(!1),c=f.tier||{};u.textContent=[`${f.build}  ${c.memory?"phone tier":"desktop tier"}${c.touch?" touch":""}  dpr ${f.dpr}  ${f.canvas[0]}x${f.canvas[1]}`,`gpu  geo ${f.geometryMB} + tex ${f.texturesMB} + targets ${f.targetsMB}${f.heapMB!=null?" + heap "+f.heapMB:""} = ${f.totalMB} MB`,`frame ${f.frame?f.frame.median+" ms (p90 "+f.frame.p90+")":"-"}  programs ${f.programs}${c.applied&&c.applied.length?"  ladder "+JSON.stringify(c.applied):""}`,`load  fetch ${f.load.fetched}  parse ${f.load.parsed}  build ${f.load.visited}  ready ${f.load.ready} ms  meadow ${f.load.meadowReady} ms`,f.lastVisit?`last visit: ${f.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(A,1e3),setTimeout(A,100)}return{frame(A){A>0&&A<500&&(o.push(A),o.length>240&&o.shift())},ready(){r=!0;try{localStorage.setItem(al,"ready")}catch{}},snapshot:h}}function gp({camera:e,grid:t,eye:n=1.8,pad:o=1.3}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o};function a(m){let v=m.geometry.attributes.position;m.updateWorldMatrix(!0,!1);let p=new J,w=new mt().setFromObject(m),b={N:112,x0:w.min.x,z0:w.min.z,cw:(w.max.x-w.min.x)/112,ch:(w.max.z-w.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let g=0;g<v.count;g++){p.fromBufferAttribute(v,g).applyMatrix4(m.matrixWorld);let E=Math.min(111,Math.max(0,Math.floor((p.x-b.x0)/b.cw))),x=Math.min(111,Math.max(0,Math.floor((p.z-b.z0)/b.ch)))*112+E;p.y>b.h[x]&&(b.h[x]=p.y)}for(let g=0;g<6;g++){let E=b.h.slice();for(let I=0;I<112;I++)for(let x=0;x<112;x++){let l=I*112+x;if(E[l]>-1e8)continue;let y=-1e9;for(let[B,C]of[[1,0],[-1,0],[0,1],[0,-1]]){let M=x+B,T=I+C;if(M<0||T<0||M>=112||T>=112)continue;let R=E[T*112+M];R>y&&(y=R)}y>-1e8&&(b.h[l]=y)}}for(let g=0;g<12544;g++)b.h[g]<-1e8&&(b.h[g]=0);r.grid=b}function s(m,d){let v=r.grid;if(!v)return 0;let p=(m-v.x0)/v.cw-.5,w=(d-v.z0)/v.ch-.5;if(p<-1||w<-1||p>v.N||w>v.N)return 0;let b=Math.min(v.N-2,Math.max(0,Math.floor(p))),g=Math.min(v.N-2,Math.max(0,Math.floor(w))),E=Math.min(1,Math.max(0,p-b)),I=Math.min(1,Math.max(0,w-g)),x=v.h,l=v.N,y=x[g*l+b]*(1-E)+x[g*l+b+1]*E,B=x[(g+1)*l+b]*(1-E)+x[(g+1)*l+b+1]*E;return y*(1-I)+B*I}let i=new J,h=new J;function u(m,d,v){m.updateWorldMatrix(!0,!1),m.geometry.computeBoundingBox();let p=new J;m.matrixWorld.decompose(new J,new oo,p);let w=m.geometry.boundingBox.clone();w.min.x-=d/p.x,w.max.x+=d/p.x,w.min.y-=d/p.y,w.max.y+=d/p.y,w.min.z-=d/p.z,w.max.z+=d/p.z,r.boxes.push({mat:m.matrixWorld.clone(),inv:m.matrixWorld.clone().invert(),bb:w,tag:v})}function A(m,d){m.updateWorldMatrix(!0,!1);let v=m.geometry.attributes.position,p=new J,w=[],b=0,g=0,E=-1e9;for(let R=0;R<v.count;R+=Math.max(1,Math.floor(v.count/2e3)))p.fromBufferAttribute(v,R).applyMatrix4(m.matrixWorld),w.push([p.x,p.z]),b+=p.x,g+=p.z,E=Math.max(E,p.y);b/=w.length,g/=w.length;let I=0,x=0,l=0;for(let[R,_]of w)I+=(R-b)**2,x+=(R-b)*(_-g),l+=(_-g)**2;let y=.5*Math.atan2(2*x,I-l),B=Math.cos(y),C=Math.sin(y),M=1e9,T=-1e9;for(let[R,_]of w){let S=(R-b)*B+(_-g)*C;M=Math.min(M,S),T=Math.max(T,S)}r.lines.push({ax:b+B*M,az:g+C*M,bx:b+B*T,bz:g+C*T,r:d,top:E+d})}function f(m,d){let v=m.dot(d);v<0&&m.addScaledVector(d,-v)}function c(m){let d=e.position;for(let w of r.boxes){if(i.copy(d).applyMatrix4(w.inv),!w.bb.containsPoint(i))continue;let b=[i.x-w.bb.min.x,w.bb.max.x-i.x,1/0,w.bb.max.y-i.y,i.z-w.bb.min.z,w.bb.max.z-i.z],g=0;for(let E=1;E<6;E++)b[E]<b[g]&&(g=E);g===0?i.x=w.bb.min.x:g===1?i.x=w.bb.max.x:g===3?i.y=w.bb.max.y:g===4?i.z=w.bb.min.z:i.z=w.bb.max.z,d.copy(i.applyMatrix4(w.mat)),m&&(h.set(g===0?-1:g===1?1:0,g===3?1:0,g===4?-1:g===5?1:0).transformDirection(w.mat),f(m,h))}for(let w of r.lines){if(d.y>w.top)continue;let b=w.bx-w.ax,g=w.bz-w.az,E=b*b+g*g||1,I=Math.min(1,Math.max(0,((d.x-w.ax)*b+(d.z-w.az)*g)/E)),x=d.x-(w.ax+I*b),l=d.z-(w.az+I*g),y=Math.hypot(x,l);if(y<w.r){let B=w.r/Math.max(y,1e-4);d.x=w.ax+I*b+x*B,d.z=w.az+I*g+l*B,m&&y>1e-4&&f(m,h.set(x/y,0,l/y))}}let v=r.trunk;if(v&&d.y<v.top){let w=d.x-v.x,b=d.z-v.z,g=Math.hypot(w,b);if(g<v.r){let E=v.r/Math.max(g,1e-4);d.x=v.x+w*E,d.z=v.z+b*E,m&&g>1e-4&&f(m,h.set(w/g,0,b/g))}}let p=Math.max(1.2,s(d.x,d.z)+r.eye);d.y<p&&(d.y=p,m&&m.y<0&&(m.y=0))}return{COLLIDE:r,groundY:s,registerBox:u,registerLine:A,buildGroundGrid:a,collideCamera:c}}function vp({camera:e,controls:t,canvas:n,hud:o,stickEl:r,turnEl:a,collideCamera:s,fov0:i,touchFirst:h,onHeroKey:u,groundY:A=null,locked:f=()=>!1}){let c=o,m=0,d={on:!0,vel:new J,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:i};function v(){let D=new J;e.getWorldDirection(D),d.pitch=Math.asin(Dt.clamp(D.y,-1,1)),d.yaw=Math.atan2(-D.x,-D.z),d.roll=0,d.vel.set(0,0,0),d.lookX=d.lookY=0}let p={f:0,r:0},w=!1;function b(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),w=!0,c.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let g=D=>{D.pointerId===d.dragId&&(d.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",D=>{if(!(f()||!d.on||D.button>1)&&(D.pointerType==="touch"&&b(),!d.drag)){d.drag=!0,d.dragId=D.pointerId,d.lastX=D.clientX,d.lastY=D.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(D.pointerId)}catch{}}}),addEventListener("pointermove",D=>{if(f()||!d.on||!d.drag||D.pointerId!==d.dragId)return;let F=D.pointerType==="touch"?.003:.0016,z=L=>Math.max(-150,Math.min(150,L));d.lookX-=z(D.clientX-d.lastX)*F,d.lookY-=z(D.clientY-d.lastY)*F,d.lastX=D.clientX,d.lastY=D.clientY}),addEventListener("pointerup",g),addEventListener("pointercancel",g),n.addEventListener("lostpointercapture",g),n.addEventListener("contextmenu",D=>{D.preventDefault(),d.drag&&g({pointerId:d.dragId})});let E=r.querySelector(".knob"),I={id:-1,cx:0,cy:0,R:40};function x(D){let F=D.clientX-I.cx,z=D.clientY-I.cy,L=Math.hypot(F,z),H=Math.min(L/I.R,1),G=L>0?F/L:0,N=L>0?z/L:0,P=H<.12?0:(H-.12)/.88;p.r=G*P,p.f=-N*P,E.style.transform=`translate(${(G*H*I.R).toFixed(1)}px, ${(N*H*I.R).toFixed(1)}px)`}function l(D){D&&D.pointerId!==I.id||(I.id=-1,p.f=p.r=0,r.classList.remove("live"),E.style.transform="")}r.addEventListener("pointerdown",D=>{if(f()||I.id>=0)return;b();let F=r.getBoundingClientRect();I.cx=F.left+F.width/2,I.cy=F.top+F.height/2,I.id=D.pointerId,r.classList.add("live");try{r.setPointerCapture(D.pointerId)}catch{}x(D),D.preventDefault()}),r.addEventListener("pointermove",D=>{D.pointerId===I.id&&x(D)}),r.addEventListener("pointerup",l),r.addEventListener("pointercancel",l),r.addEventListener("lostpointercapture",l),h&&b();function y(D){if(f())return;let z=D>0&&Math.abs(d.lookX)+Math.abs(d.lookY)<1e-7&&!k()?1:1-Math.exp(-D*14),L=d.lookX*z,H=d.lookY*z;d.lookX-=L,d.lookY-=H,d.yaw+=L,d.pitch=Dt.clamp(d.pitch+H,-1.25,1.25);let G=d.yaw,N=d.pitch,P=Math.cos(N),O=d.ground&&d.ground.update(e.position,D),K=!!(O&&O.walk),U=K?R.set(-Math.sin(G),0,-Math.cos(G)):R.set(-Math.sin(G)*P,Math.sin(N),-Math.cos(G)*P),q=_.set(Math.cos(G),0,-Math.sin(G)),W=S.set(0,0,0);M.w&&W.add(U),M.s&&W.sub(U),M.d&&W.add(q),M.a&&W.sub(q),(p.f||p.r)&&W.addScaledVector(U,p.f).addScaledVector(q,p.r);let V=W.lengthSq()>0,oe=A?A(e.position.x,e.position.z):0,te=oe>.15?1-Math.min(1,Math.max(0,(e.position.y-oe-6)/14)):0,se=O?O.speed:18,$=se+(Math.min(se,9)-se)*te;if(V){let Z=W.length();W.multiplyScalar($*Math.min(Z,1)/Z)}let ee=V?4:6;if(V&&(m+=D,m>=.65&&c.classList.add("used")),d.vel.lerp(W,1-Math.exp(-D*ee)),!V&&d.vel.lengthSq()<1e-4&&d.vel.set(0,0,0),e.position.addScaledVector(d.vel,D),K)d.ground.constrain(e.position,d.vel,D);else{e.position.y<1.2&&(e.position.y=1.2,d.vel.y<0&&(d.vel.y=0));let Z=e.position.x-14.5,he=e.position.z,fe=Math.hypot(Z,he);fe>300&&(e.position.x=14.5+Z*300/fe,e.position.z=he*300/fe)}d.roll=0,e.rotation.set(N,G,0,"YXZ"),K||s(d.vel),t.target.copy(e.position).addScaledVector(U,60)}let B=new Set(["w","a","s","d"]);function C(D){return D instanceof Element&&!!D.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",D=>{if(f()||D.repeat||D.isComposing||D.metaKey||D.ctrlKey||D.altKey||C(D.target))return;let F=D.key.toLowerCase();if(F==="h"){d.ground?.guiding||u();return}B.has(F)&&(M[F]=!0,c.querySelector(`[data-key="${F}"]`).classList.add("held"),D.preventDefault())}),addEventListener("keyup",D=>{let F=D.key.toLowerCase();B.has(F)&&(M[F]=!1,c.querySelector(`[data-key="${F}"]`).classList.remove("held"))});let M={w:!1,a:!1,s:!1,d:!1};function T(){for(let D in M)M[D]=!1;c.querySelectorAll(".held").forEach(D=>D.classList.remove("held")),d.drag=!1,document.body.classList.remove("dragging"),d.lookX=d.lookY=0,d.vel.set(0,0,0),l()}addEventListener("blur",T),addEventListener("focusin",D=>{C(D.target)&&T()}),addEventListener("visibilitychange",()=>{document.hidden&&T()});let R=new J,_=new J,S=new J;function Q(D){if(f()||!(M.w||M.a||M.s||M.d)||(e.getWorldDirection(R),R.y=0,R.lengthSq()<1e-6))return;R.normalize(),_.set(-R.z,0,R.x);let F=Math.max(t.getDistance(),8)*.2*D;S.set(0,0,0),M.w&&S.addScaledVector(R,F),M.s&&S.addScaledVector(R,-F),M.d&&S.addScaledVector(_,F),M.a&&S.addScaledVector(_,-F),e.position.add(S),t.target.add(S);let z=t.target.x-14.5,L=t.target.z,H=Math.hypot(z,L);if(H>260){let G=260/H,N=new J(z*(G-1),0,L*(G-1));t.target.add(N),e.position.add(N)}}function k(){return M.w||M.a||M.s||M.d||!!(p.f||p.r)||d.drag||d.vel.lengthSq()>1e-4||Math.abs(d.lookX)+Math.abs(d.lookY)>1e-4}return{FLY:d,MOVE:p,KEYS:M,syncFromCamera:v,fly:y,walk:Q,releaseMovement:T,enableTouch:b,active:k,get touchActive(){return w}}}function xp({renderer:e,q:t,touchFirst:n,dev:o,knobs:r,mirrorTarget:a,onDprChange:s,light:i=!1,hooks:h={}}){let u=n||t.get("tier")==="phone"||i;u&&(r.shadow=2048),o&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let A=S=>Math.min(S,i?1:u?1.5:2),f=A(devicePixelRatio),c=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||f,f)):f,m=c(),d=u?2e6:42e5,v=S=>{let Q=innerWidth*innerHeight*S*S;return Q>d?S*Math.sqrt(d/Q):S},p={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:u?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},w=1/0;function b(){e.setDrawingBufferSize(innerWidth,innerHeight,v(m)),s()}function g(S){m=S,b()}let E,I=!1;function x(){clearTimeout(E),I=!1,E=setTimeout(()=>{I=innerWidth>0&&innerHeight>0},100)}function l(){return I?(I=!1,b(),!0):!1}function y(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{f=A(devicePixelRatio),m=Math.min(c(),w),x(),y()},{once:!0})}y();function B(S){let Q=[];if(S.dpr!==void 0){if(S.dpr>=m)return null;let k=w;w=S.dpr,g(Math.min(m,w)),Q.push(()=>{w=k,g(Math.min(c(),w))})}if(S.mirror){let k=a();if(!k)return null;let D=k.width;k.setSize(S.mirror,S.mirror),Q.push(()=>k.setSize(D,D))}if(S.shadow){let k=r.shadow;r.shadow=Math.min(r.shadow||4096,S.shadow),Q.push(()=>{r.shadow=k})}if(S.mirrorHalf){let k=r.mirrorHalf;r.mirrorHalf=!0,Q.push(()=>{r.mirrorHalf=k})}if(S.shadowHold){let k=r.shadowHold;r.shadowHold=!0,Q.push(()=>{r.shadowHold=k})}if(S.kuwHalf&&h.kuwHalf){let k=h.kuwHalf(!0);Q.push(()=>h.kuwHalf(k))}if(S.samples!==void 0&&h.samples){let k=h.samples(S.samples);Q.push(()=>h.samples(k))}if(S.bladeNear!==void 0&&h.bladeNear){let k=h.bladeNear(S.bladeNear);Q.push(()=>h.bladeNear(k))}return p.applied.push(S),console.info("tier: "+JSON.stringify(S)+" (late frames)"),()=>{for(let k of Q)k();p.applied.splice(p.applied.lastIndexOf(S),1),console.info("tier: back from "+JSON.stringify(S))}}let C=2e3,M=1e4;function T(S){return S.sort((Q,k)=>Q-k),S[Math.floor(S.length*.1)]}if(p.on&&typeof requestAnimationFrame=="function"){let S=[],Q=0,k=performance.now(),D=F=>{let z=F-k;k=F,z>0&&z<200&&(S.push(z),Q+=z),Q>=C&&S.length>=30&&(p.period=Math.min(p.period,T(S)),S.length=0,Q=0),!p.readyAt&&performance.now()-p.t0<6e4&&requestAnimationFrame(D)};requestAnimationFrame(F=>{k=F,requestAnimationFrame(D)})}function R(S,Q,k=20){if(S>=200||(p.dts.push(S),p.span+=S,p.span<C||p.dts.length<30))return;let D=p.dts;p.dts=[],p.span=0,p.period=Math.min(p.period,T(D));let F=Math.max(1.5*p.period,k),z=0;for(let H of D)H>F&&z++;if(p.late=z/D.length,p.late>.2){if(p.calm=0,Q-p.lastDown<4e3&&p.lastStepUp<p.lastDown)return;for(;p.step<p.ladder.length;){let H=p.step++,G=B(p.ladder[H]);if(G){p.undo.push({i:H,undo:G}),p.lastDown=Q;break}}return}p.calm=p.late<.02?p.calm+C:0;let L=p.undo[p.undo.length-1];p.calm<M||!L||(p.ups[L.i]||0)>=2||(p.undo.pop(),L.undo(),p.step=L.i,p.ups[L.i]=(p.ups[L.i]||0)+1,p.calm=0,p.lastStepUp=Q)}return{memory:u,light:i,TIER:p,get dpr(){return m},fitDpr:v,applyDpr:g,tierApply:B,tierStep:R,wholeLadder:()=>{for(let S of p.ladder)B(S);p.step=p.ladder.length},requestResize:x,resizeForFrame:l,get resizePending(){return I}}}function yp(e){let n=new Uint8Array(131072),o=30263;function r(f,c){let m=new Float32Array(f*c);for(let d=0;d<m.length;d++)o=Math.imul(o,1664525)+1013904223>>>0,m[d]=o/4294967296-.5;return(d,v)=>{let p=d*f/256,w=v*c/256,b=Math.floor(p),g=Math.floor(w),E=p-b,I=w-g,x=l=>m[l*f+b]*(1-E)+m[l*f+(b+1)%f]*E;return x(g)*(1-I)+x((g+1)%c)*I}}let a=r(256,256),s=r(108,132),i=r(36,95),h=r(21,18),u=f=>Math.min(255,Math.max(0,Math.round(127.5+255*f)));for(let f=0;f<256;f++)for(let c=0;c<256;c++){let m=2*(f*256+c),d=i(c,f);n[m]=u(.54*a(c,f)+.67*s(c,f)+.38*d),n[m+1]=u(1.08*h(c,f)+.46*d)}let A=new e.DataTexture(n,256,256,e.RGFormat);return A.wrapS=A.wrapT=e.RepeatWrapping,A.minFilter=A.magFilter=e.LinearFilter,A.needsUpdate=!0,A}function wp({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new Br(2,2,{minFilter:Gt,magFilter:Gt,colorSpace:bo,samples:t});o.depthTexture=new Hi(2,2),o.depthTexture.type=dA;let r=new za,a=new kA(-1,1,1,-1,0,1),s=new Mt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:yp(Ve)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uRes:{value:new ze(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new Ie(new No(2,2),s));let i=n,h,u;function A(){let y=i?Gt:Kn,B={type:Fo,minFilter:y,magFilter:y,depthBuffer:!1,generateMipmaps:!1};h?.dispose(),u?.dispose(),h=new Br(2,2,{...B,minFilter:Kn,magFilter:Kn}),u=new Br(2,2,B)}A();let f=new Mt({glslVersion:Pl,uniforms:{tA:{value:null},uStep:{value:new ze}},vertexShader:`varying vec2 vUv;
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
      }`}),c=new Mt({glslVersion:Pl,uniforms:{tA:{value:null},uStep:{value:new ze}},vertexShader:f.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),m=new za,d=new za;m.add(new Ie(new No(2,2),f)),d.add(new Ie(new No(2,2),c));let v=(()=>{let y=e.getContext();return!!(y.getExtension("EXT_color_buffer_float")||y.getExtension("EXT_color_buffer_half_float"))})();v||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function p(){let y=e.getPixelRatio(),B=Math.floor(innerWidth*y),C=Math.floor(innerHeight*y);o.setSize(B,C);let M=i?.5:1;h.setSize(Math.ceil(B*M),Math.ceil(C*M)),u.setSize(h.width,h.height),s.uniforms.tDepth.value=o.depthTexture,s.uniforms.uRes.value.set(B,C)}p();function w(y,B,C){s.uniforms.uNear.value=B.near,s.uniforms.uFar.value=B.far,e.setRenderTarget(o),e.render(y,B);let M=v&&!C.kuwLoop&&s.uniforms.uRadius.value===4&&s.uniforms.uMix.value>.001;if(M){let _=f.uniforms;_.tA.value=o.texture,_.uStep.value.set(1/o.width,0),e.setRenderTarget(h),e.render(m,a),c.uniforms.tA.value=h.texture,c.uniforms.uStep.value.set(0,1/h.height),e.setRenderTarget(u),e.render(d,a),s.uniforms.tBox.value=u.texture}let T=s.defines,R=s.uniforms.uCel.value>.001?1:0;(T.FAST!==+M||T.CEL!==R)&&(T.FAST=+M,T.CEL=R,s.needsUpdate=!0),e.setRenderTarget(null),e.render(r,a)}async function b(y,B,C=null){let M=e.getRenderTarget();try{e.setRenderTarget(o);let T=C?e.compileAsync(g(C),B,y):e.compileAsync(y,B),R=v&&Promise.all([m,d].map(S=>e.compileAsync(S,a)));e.setRenderTarget(null),s.defines.FAST=+v;let _=e.compileAsync(r,a);await Promise.all([T,R,_])}finally{e.setRenderTarget(M)}}let g=y=>({traverse:B=>y.forEach(B),traverseVisible(){}});function E(y,B,C){let M=e.getRenderTarget();try{e.setRenderTarget(o),e.compile(g([y]),C,B)}finally{e.setRenderTarget(M)}}function I(y){o.samples!==y&&(o.samples=y,o.dispose())}function x(y){i!==!!y&&(i=!!y,A(),p())}return{material:s,resize:p,render:w,prepare:b,prepareOne:E,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:h.width,h:h.height,bpp:16}],setSamples:I,setKuwaharaHalf:x,get kuwaharaHalf(){return i},get samples(){return o.samples},get target(){return o}}}function sl(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function Ep(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),r=Math.max(n.y-t.z,0,t.z-n.y-n.w),a=Math.hypot(o,r);return a<=8?1:1-sl(8,32,a)*(1-sl(.06,.16,(t.y-.02)/a))}function bp(e,t,n,o){let r=e?.tex?.image,a=e?.uniforms?.uGroundBox?.value;if(!r?.data||!a||t.y>10||t.y<.5)return n;let{width:s,height:i,data:h}=r,u=(t.x-a.x)*s/a.z-1,A=(t.z-a.y)*i/a.w-1;if(!(u>=-.5&&A>=-.5&&u<s-1&&A<i-1))return n;let f=Math.max(0,u),c=Math.max(0,A),m=Math.floor(f),d=Math.floor(c),v=f-m,p=c-d,w=4*(m+d*s)+3,b=w+4*s,g=h[w]+(h[w+4]-h[w])*v,E=h[b]+(h[b+4]-h[b])*v,I=8-(g+(E-g)*p)*(16/255),x=sl(2.9,6.3,I)*(1-sl(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*x}var hi=class e extends Ie{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Li;let o=this,r=n.color!==void 0?new it(n.color):new it(8355711),a=n.textureWidth||512,s=n.textureHeight||512,i=n.clipBias||0,h=n.shader||e.ReflectorShader,u=n.multisample!==void 0?n.multisample:4,A=new Fi,f=new J,c=new J,m=new J,d=new Ze,v=new J(0,0,-1),p=new vt,w=new J,b=new J,g=new vt,E=new Ze,I=new Ze,x=this.camera,l=new Br(a,s,{samples:u,type:Fo}),y=new Ze;this.projectionInverse=y,n.soft&&(l.texture.generateMipmaps=!0,l.texture.minFilter=_i,l.depthTexture=new Hi(a,s));let B=new Mt({name:h.name!==void 0?h.name:"unspecified",uniforms:QA.clone(h.uniforms),fragmentShader:h.fragmentShader,vertexShader:h.vertexShader});B.uniforms.tDiffuse.value=l.texture,B.uniforms.color.value=r,B.uniforms.textureMatrix.value=E,this.material=B,this.onBeforeRender=function(C,M,T){if(o.holdAll&&!o.holdDirection||(c.setFromMatrixPosition(o.matrixWorld),m.setFromMatrixPosition(T.matrixWorld),d.extractRotation(o.matrixWorld),f.set(0,0,1),f.applyMatrix4(d),w.subVectors(c,m),w.dot(f)>0))return;if(w.reflect(f).negate(),w.add(c),d.extractRotation(T.matrixWorld),v.set(0,0,-1),v.applyMatrix4(d),v.add(m),b.subVectors(c,v),b.reflect(f).negate(),b.add(c),x.position.copy(w),o.holdAll){x.updateMatrixWorld(),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(I),E.multiply(x.matrixWorldInverse),E.multiply(o.matrixWorld);return}if(x.up.set(0,1,0),x.up.applyMatrix4(d),x.up.reflect(f),x.lookAt(b),x.far=T.far,x.updateMatrixWorld(),x.projectionMatrix.copy(T.projectionMatrix),x.projectionMatrix.elements[8]*=-1,o.margin>1){let D=x.projectionMatrix.elements,F=o.margin;D[0]/=F,D[5]/=F,D[8]/=F,D[9]/=F}{let D=x.projectionMatrix.elements,F=D[14]/(D[10]-1),z=6e4;D[10]=-(z+F)/(z-F),D[14]=-2*z*F/(z-F)}I.copy(x.projectionMatrix),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(x.projectionMatrix),E.multiply(x.matrixWorldInverse),E.multiply(o.matrixWorld),A.setFromNormalAndCoplanarPoint(f,c),A.applyMatrix4(x.matrixWorldInverse),p.set(A.normal.x,A.normal.y,A.normal.z,A.constant);let R=x.projectionMatrix;if(g.x=(Math.sign(p.x)+R.elements[8])/R.elements[0],g.y=(Math.sign(p.y)+R.elements[9])/R.elements[5],g.z=-1,g.w=(1+R.elements[10])/R.elements[14],p.multiplyScalar(2/p.dot(g)),R.elements[2]=p.x,R.elements[6]=p.y,R.elements[10]=p.z+1-i,R.elements[14]=p.w,o.holdTexture)return;y.copy(R).invert(),o.visible=!1;let _=C.getRenderTarget(),S=C.xr.enabled,Q=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(l),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(M,x),C.xr.enabled=S,C.shadowMap.autoUpdate=Q,C.setRenderTarget(_);let k=T.viewport;k!==void 0&&C.state.viewport(k),o.visible=!0},this.getRenderTarget=function(){return l},this.dispose=function(){l.dispose(),o.material.dispose()}}};hi.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Bp(e){let t=null,n=!1,o=!1,r=!1,a=0,s=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(i){return i||(o=r=!1,a=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(i){t||i<a||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(s,t),a=i+(r?75:240)))},end(){n&&(e.endQuery(s),n=!1)}}}function Ip(e,t,n,o,r=!1){return e&&n>=0&&n<(t?330:r?125:o?63:32)}function Cp({renderer:e,camera:t,scene:n,memoryTier:o,time:r,shadow:a,boatWaterline:s,sun:i,dev:h=[],ground:u=null,mirror:{MIRROR:A,MIRROR_KEEP:f,LOD:c,knobs:m,applyBladeLod:d,skip:v=[],leaf:p=null,holdFrame:w=null,lods:b=null}}){let g=new hi(new Pi(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});g.margin=o?1.12:1;{let Q=e.getContext();!Q.getExtension("EXT_color_buffer_float")&&!Q.getExtension("EXT_color_buffer_half_float")&&(g.getRenderTarget().texture.type=vo)}g.rotation.x=-Math.PI/2,g.position.set(14.5,.02,0);let E=g.material;E.uniforms.uTime=r,Object.assign(E.uniforms,{uShMatrix:a.matrix,uShMap:a.map,uShSize:a.size,uShOn:a.on,uShLite:a.lite}),E.uniforms.uBoatPointCount={value:0},E.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new J)},E.uniforms.uBoatCenter={value:new ze},s.then(Q=>{y5(Q).forEach((k,D)=>E.uniforms.uBoatPlanes.value[D].set(...k)),E.uniforms.uBoatCenter.value.set(...Q.center),E.uniforms.uBoatPointCount.value=Q.polygon.length}).catch(Q=>console.error(Q));let I=g.getRenderTarget(),x=Bp(e.getContext()),l=-1/0;Object.assign(E.uniforms,{tMirrorDepth:{value:I.depthTexture},uMirrorProjInv:{value:g.projectionInverse},uMirrorRad:{value:new ze(1,1)},uMirrorSize:{value:new ze(I.width,I.height)},uSoft:{value:new ze(.008,1)}}),E.uniforms.uSun=i;let y=Array.from({length:6},()=>new vt(0,0,0,0));E.uniforms.uRip={value:y},E.uniforms.uGlitter={value:new vt(.1,.35,.1,.6)},Object.assign(E.uniforms,{uBoatAxis:Et.axis,uBoatHeave:Et.heave,uBoatRoll:Et.roll,uBoatPitch:Et.pitch}),E.uniforms.uCamF={value:new ze(0,-1)},E.uniforms.uVfov={value:Dt.degToRad(t.fov)},E.uniforms.uCamPitch={value:0},u&&Object.assign(E.uniforms,u.uniforms,{uBedTile:Dn.bed}),o&&(E.defines=Object.assign(E.defines||{},{CHEAP_WATER:""}));for(let Q of h)E.defines=Object.assign(E.defines||{},{["WDEV_"+Q.toUpperCase()]:""});g.updateMatrixWorld(!0),E.uniforms.uSeaWorldInverse={value:g.matrixWorld.clone().invert()},E.polygonOffset=!1,u&&(E.blending=lA,E.blendSrcAlpha=fA,E.blendDstAlpha=AA),E.vertexShader=`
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
      radius+=vec2(1.52/${(2*Uo.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,E.fragmentShader=`
    ${yo}
    ${u?`#define WATER_GROUND
`+ir+JA:""}
    ${j1}
    ${c0}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${$s}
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
          const float BOX = ${(2*Uo.half).toFixed(1)};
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
    }`;{let Q=g.onBeforeRender,k=new uo,D=new Ze,F=[];g.drawMirror=function(...L){if(m.noMirror)return;let H=m.mirrorHoldMode!=="texture";g.holdAll=C&&H,g.holdDirection=m.mirrorHoldMode==="direction",g.holdTexture=C&&!H;let G=()=>{Q.apply(this,L);let K=g.camera.projectionMatrix.elements;E.uniforms.uMirrorRad.value.set(K[0]/2,K[5]/2),E.uniforms.uMirrorSize.value.set(I.width,I.height)};if(C){(!g.holdAll||g.holdDirection)&&G();return}M.copy(t.matrixWorld),T.copy(t.projectionMatrix),l=performance.now(),b&&b.mirror(),A.value=1;let N=a.lite.value;N&&m.mirrorPlain!==!1&&(a.lite.value=2);let P=f.value;m.mirrorKeep===void 0&&(f.value=bp(u,t.position,P,o));let O=m.mirrorKeep===void 0?Ep(u,t.position):0;d(t,f.value,c.value>=.5,m.lodRangeOff,!0,O),p&&p.mirror();for(let K of v)F.push(K.visible),K.visible=!1;try{G()}finally{A.value=0,a.lite.value=N,f.value=P;for(let K=v.length-1;K>=0;K--)v[K].visible=F.pop();p&&p.main(),b&&b.main(),d(t,1,c.value>=.5,m.lodRangeOff)}};let z=n.onAfterShadows;n.onAfterShadows=function(L,H,G){z&&z.apply(this,arguments),!(G!==t||!g.visible)&&(D.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),k.setFromProjectionMatrix(D),(!g.frustumCulled||k.intersectsObject(g))&&g.drawMirror(L,H,G))},g.onBeforeRender=function(L,H,G){G===t&&x.begin(performance.now())},g.onAfterRender=function(L,H,G){G===t&&x.end()}}g.renderOrder=1,n.add(g);let B=new J,C=!1,M=new Ze,T=new Ze,R=()=>m.mirrorHold!==void 0&&m.mirrorHold!==null?!!m.mirrorHold:(m.mirrorHalf!==void 0?m.mirrorHalf:o)&&!m.mirrorEveryFrame&&!!(w?w():(_++&1)===1),_=0;function S(Q,k,D=!1,F=null){let z=F?Math.hypot(Q.position.x-F.x,Q.position.z-F.z):1/0,L=D?0:Dt.smoothstep(z,3.2,6.4);k.value=g.position.y=.02+L*(uu(E.uniforms.uTime.value)-.02),g.updateMatrixWorld(),E.uniforms.uSeaWorldInverse.value.copy(g.matrixWorld).invert(),Q.updateWorldMatrix(!0,!1);let H=M.equals(Q.matrixWorld)&&T.equals(Q.projectionMatrix),G=x.update(H),N=performance.now()-l;m.mirrorHold!=null||m.mirrorEveryFrame||m.mirrorHalf===!1?C=R()&&(m.mirrorHold!=null||H):C=Ip(H,G,N,o,R()),!(C&&m.mirrorHoldMode!=="texture")&&(Q.getWorldDirection(B),g.material.uniforms.uCamPitch.value=Math.min(Math.max(-B.y,0),1),g.material.uniforms.uVfov.value=Dt.degToRad(Q.fov),B.y=0,B.lengthSq()>1e-6&&(B.normalize(),g.material.uniforms.uCamF.value.set(B.x,B.z)))}return{mesh:g,updateCamera:S,ripples:y}}function y5({polygon:e,center:t}){return e.map(([n,o],r)=>{let[a,s]=e[(r+1)%e.length],i=Math.hypot(a-n,s-o);if(!i)return[0,0,1];let h=(s-o)/i,u=(n-a)/i;return[h,u,h*(n-t[0])+u*(o-t[1])]})}var Sp=new Set(["_BROOT","_BMETA","_SROOT","_SMETA","_LEAF_PIVOT","_LEAF_AXIS","_LEAF_SEED"]),Af={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Yo=(e,t)=>!!(e.attributes[t]||e.attributes[t+"q"]||e.userData.treeRows&&t in Af);function uf(e,t){let n=e.attributes[t];if(n)return n;let o=e.userData.treeRows;if(o&&t in Af){let i=Af[t],h=o.rows,u=o.ids,A=(f,c)=>h[u.getX(f)*20+i+c];return{count:u.count,getX:f=>A(f,0),getY:f=>A(f,1),getZ:f=>A(f,2)}}let r=e.attributes[t+"q"],a=e.userData.quantGpu&&e.userData.quantGpu[t];if(!r||!a)return null;let s=(i,h)=>a.c[h]+a.h[h]*r.getComponent(i,h);return{count:r.count,getX:i=>s(i,0),getY:i=>s(i,1),getZ:i=>s(i,2)}}var il=new Map;async function Mp(e,t,n){let o=e.userData.treeTable,r=e.attributes._tree_id;if(!o||!r)return;let a=il.get(o);if(!a){let s=t.getObjectByName(o),i=s&&(s.geometry||s.children[0]?.geometry);if(!i){console.warn("tree table missing: "+o);return}let h=p=>{let w=p==="_BROOT"?"position":p.toLowerCase(),b=i.attributes[w]||i.attributes[w+"q"],g=i.userData.quant&&i.userData.quant[p==="_BROOT"?"POSITION":p]||i.userData.quantGpu&&i.userData.quantGpu[w],E=b.isInterleavedBufferAttribute?b.data.array:b.array,I=E instanceof Int16Array;return{count:b.count,n:b.itemSize,get:(x,l)=>I?g.c[l]+g.h[l]*b.getComponent(x,l):b.getComponent(x,l)}},u=["_BROOT","_BMETA","_SROOT","_SMETA","_LEAF_PIVOT","_LEAF_AXIS","_LEAF_SEED"].map(h),A=u[0].count,f=new Float32Array(A*20);for(let p=0;p<A;p++){n&&!(p%2048)&&await n();let w=p*20;for(let b of u)for(let g=0;g<b.n;g++)f[w++]=b.get(p,g)}let c=1024,m=Math.ceil(A*5/c),d=new Float32Array(c*m*4);d.set(f.subarray(0,Math.min(f.length,c*m*4)));let v=new Qo(d,c,m,Ho,Ur);v.magFilter=v.minFilter=Kn,v.needsUpdate=!0,a={rows:f,tex:v,n:A,uniforms:{uTreeTab:{value:v},uTreeTabW:{value:c}}},il.set(o,a),s.visible=!1,s.removeFromParent(),console.info(`tree table ${o}: ${A} records, ${c}x${m} float texels`)}e.userData.treeRows={rows:a.rows,ids:r}}function Rp(e,t){let n=e.userData.treeRows&&il.get(e.userData.treeTable);if(!n||t.length!==n.n)return!1;let o=n.tex.image.data;for(let r=0;r<n.n;r++)n.rows[r*20+19]=t[r],r*20+19<o.length&&(o[r*20+19]=t[r]);return n.tex.needsUpdate=!0,!0}var ha=e=>e.userData.treeRows?e.userData.treeRows.rows:null;function df(e){if(e.userData.treeRows)return{__define:"TREE_TAB",...il.get(e.userData.treeTable).uniforms};let t=e.userData.quantGpu;if(!t)return null;let n={},o={_broot:"Broot",_bmeta:"Bmeta",_sroot:"Sroot",_smeta:"Smeta",_leaf_pivot:"LeafPivot",_leaf_axis:"LeafAxis",_leaf_seed:"LeafSeed"};for(let[r,a]of Object.entries(o)){let s=t[r];s&&(n["u"+a+"C"]={value:s.c.length===1?s.c[0]:new J(...s.c)},n["u"+a+"H"]={value:s.h.length===1?s.h[0]:new J(...s.h)})}return{__define:"TREE_Q",...n}}var cl=.008333333333333333,hf=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function Qp(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function Tp(){return{remainder:0,trunk:Qp(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>Qp(.53+.3*hf(t),.3+.12*hf(t+9),.95+.35*hf(t+3),2.2))}}function kp(e,t,n,o){let r=Math.hypot(...t),a=e.drag*r/(1+r*r/36),s=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let i=0;i<2;i++)e.a[i]=a*t[i]-s*e.d[i]-2*e.damping*e.w*e.v[i]-.24*(n?.[i]||0),e.v[i]+=e.a[i]*o,e.d[i]+=e.v[i]*o}function Dp(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=cl;)kp(e.trunk,n,null,cl),e.branches.forEach((r,a)=>kp(r,o[a],e.trunk.a,cl)),e.remainder-=cl}var mi={centers:[[32.04795687668068,15.272394050647152,-2.9930031889886366],[34.04525666965455,13.5469589159488,-2.909783447090909],[30.50718275067227,12.511697835129787,-3.0572012755954545],[28.50988295769841,10.096088646552094,-3.140421017493182],[32.33328541853409,9.751001619612424,-2.9811146544318183],[31.534365501344546,7.737993962464345,-3.0144025511909094]],radii:[[1.4495844681818182,1.8945277778987915,2.2],[1.5729533590909088,1.3044289618319547,2.2],[3.1150644954545457,1.5218337888039473,2.9000000000000004],[2.251482259090909,1.925585610323362,2.9000000000000004],[2.8066422681818177,2.1740482697199246,2.9000000000000004],[.801897790909091,1.0870241348599623,1.2000000000000002]],right:[.999133,0,.04163],depth:[.04163,0,-.999133]};var _p=`varying vec3 vSnag;
float snagHash(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453); }
float snagNoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(snagHash(i),snagHash(i+vec2(1.,0.)),f.x),mix(snagHash(i+vec2(0.,1.)),snagHash(i+vec2(1.,1.)),f.x),f.y); }
`,zp=`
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
`;function Lp({wind:e,collide:t,treeDrop:n,names:o,build:r}){let a=null,s={base:3,height:17,cx:24,cz:3,tmp:new ze,bbox:null,dynamics:Tp(),uTrunk:{value:new ze},uBranch:{value:Array.from({length:6},()=>new ze)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new ze},uWidth:{value:12},init(w){this.bbox?this.bbox.union(w):this.bbox=w.clone(),w=this.bbox,this.base=w.min.y,this.height=w.max.y-w.min.y,this.cx=(w.min.x+w.max.x)/2,this.cz=(w.min.z+w.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(w.max.x-w.min.x,w.max.z-w.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(w){let b=e();b.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let g=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let E=Array.from({length:6},(I,x)=>{let l=x*2.39996323;return b.at(this.cx+Math.cos(l)*this.uWidth.value*.3,this.base+this.height*(.42+x*.095),this.cz+Math.sin(l)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});Dp(this.dynamics,w,g,E),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((I,x)=>I.fromArray(this.dynamics.branches[x].d))}},i={centers:{value:mi.centers.map(w=>new J(w[0],w[1]+n,w[2]))},radii:{value:mi.radii.map(w=>new J(...w))},right:{value:new J(...mi.right)},depth:{value:new J(...mi.depth)}},h=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function u(w){if(w&&w.isCompressedTexture){w.userData.bled=!0;return}if(!w||!w.image||w.userData.bled)return;let b=performance.now(),g=w.image.width,E=w.image.height,I=document.createElement("canvas");I.width=g,I.height=E;let x=I.getContext("2d",{willReadFrequently:!0});x.drawImage(w.image,0,0);let l=x.getImageData(0,0,g,E),y=l.data,B=g*E,C=new Float32Array(B),M=0,T=0,R=0,_=0;for(let F=0;F<B;F++){let z=y[F*4],L=y[F*4+1],H=y[F*4+2],G=(Math.max(z,L,H)-Math.min(z,L,H))/255,N=Math.min(Math.max((G-.05)/.07,0),1),P=N*N*(3-2*N);C[F]=P,P>.95&&(M+=z,T+=L,R+=H,_++)}let S=M/Math.max(_,1),Q=T/Math.max(_,1),k=R/Math.max(_,1),D=228;for(let F=0;F<B;F++){let z=C[F],L=F*4;if(z<.5)y[L]=S,y[L+1]=Q,y[L+2]=k;else if(z<1)for(let H=0;H<3;H++)y[L+H]=Math.min(255,Math.max(0,(y[L+H]-(1-z)*D)/z));y[L+3]=Math.round(z*255)}x.putImageData(l,0,0),w.image=I,w.needsUpdate=!0,w.userData.bled=!0,console.info(`leaf atlas: ${_} leaf texels of ${B}, backdrop -> (${S|0},${Q|0},${k|0}), ${(performance.now()-b).toFixed(0)} ms`)}let A={mask:{value:null},box:{value:new vt(0,0,1,1)}};{let w=fa;A.box.value.set(w.x0,w.y0,1/(w.x1-w.x0),1/(w.y1-w.y0)),a=new Promise((b,g)=>new jn().load("./tree-crown-mask.png?v="+r,E=>{E.minFilter=Gt,E.magFilter=Gt,E.generateMipmaps=!1,E.wrapS=Vn,E.wrapT=Vn,E.colorSpace=Er,b(E)},void 0,g)).catch(b=>{console.warn("tree-crown-mask.png did not load; the crown keeps every leaf",b);let g=document.createElement("canvas");g.width=g.height=1;let E=g.getContext("2d");E.fillStyle="rgb(255,128,0)",E.fillRect(0,0,1,1);let I=new Ni(g);return I.colorSpace=Er,I})}let f=`uniform sampler2D uCrownMask; uniform vec4 uCrownBox; uniform float uLeafKeep; varying float vLightBias;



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
    transformed+=limbCurve(position+vec3(shift.x,0.,shift.y));`,v=`
    {
      vec3 drawn = _leaf_pivot; drawn.xz += crownSpread(drawn.xz, uTreeC);
      vec2 cm = clamp((drawn.xy - uCrownBox.xy) * uCrownBox.zw, 0.0, 1.0);



      vec4 cmask = texture2D(uCrownMask, cm);
      float crown = smoothstep(0.10, 0.35, cmask.r);
      vLightBias = cmask.g - 0.5;
      if (_leaf_seed > uLeafKeep * crown) transformed = vec3(0.0, -1.0e4, 0.0);
      transformed.xz+=drawn.xz-_leaf_pivot.xz;
      transformed+=limbCurve(drawn);
    }`;async function p(w,b,g,E=null,I=null){let x=null,l=null;if(w.traverse(ne=>{if(!ne.isMesh)return;let ye=ne.material?.name||"";ye.includes(o.bark)&&Yo(ne.geometry,"_sroot")?x=ne:ye.includes(o.leaf)&&Yo(ne.geometry,"_leaf_pivot")&&(l=ne)}),!x||!l||!A.mask.value||!g)return null;let y=ha(x.geometry),B=ha(l.geometry);if(!y||!B)return null;let C=performance.now(),M=A.mask.value.image,T=M.width,R=M.height,_=document.createElement("canvas");_.width=T,_.height=R;let S=_.getContext("2d",{willReadFrequently:!0});S.drawImage(M,0,0);let Q=S.getImageData(0,0,T,R).data,k=A.box.value,D=s.uCentre.value,F=ne=>Math.min(Math.max(ne,0),1),z=(ne,ye)=>{let Ae=F((ne-k.x)*k.z),Me=F((ye-k.y)*k.w),Y=Math.min(T-1,Math.floor(Ae*T)),le=Math.min(R-1,Math.floor((1-Me)*R));return Q[(le*T+Y)*4]/255},L=(ne,ye)=>{let Ae=F((ne-k.x)*k.z)*T-.5,Me=(1-F((ye-k.y)*k.w))*R-.5,Y=Math.floor(Ae),le=Math.floor(Me),Be=Ae-Y,_e=Me-le,Qe=(nt,Ne)=>Q[(Math.min(R-1,Math.max(0,Ne))*T+Math.min(T-1,Math.max(0,nt)))*4]/255;return(Qe(Y,le)*(1-Be)+Qe(Y+1,le)*Be)*(1-_e)+(Qe(Y,le+1)*(1-Be)+Qe(Y+1,le+1)*Be)*_e},H=(ne,ye,Ae)=>{let Me=F((Ae-ne)/(ye-ne));return Me*Me*(3-2*Me)},G=ne=>ne+(ne-D.x)*.18,N=(ne,ye)=>{let Ae=ye-D.y,Me=1-H(-2,.5,ne-D.x);return ye+(Ae*.18+Ae*.35*Me)},P=.25,O=2,K=k.x-1,U=k.y-1,q=D.y-8,W=Math.ceil(18/P),V=Math.ceil(20/P),oe=Math.ceil(16/P),te=new Uint8Array(W*V*oe),se=new Uint8Array(te.length),$=l.geometry.attributes._tree_id,ee=new Uint32Array(g.n1);for(let ne=0;ne<$.count;ne+=3)ee[$.getX(ne)]++;let Z=new Uint32Array(g.nu),he=0;for(let ne=0;ne<ee.length;ne++){if(I&&!(ne%2048)&&await I(),!ee[ne]||E&&E(ne))continue;let ye=ne*20,Ae=B[ye+18];if(Ae>b)continue;let Me=B[ye+12],Y=B[ye+13],le=G(Me);if(Ae>b*H(.1,.35,z(le,Y)))continue;let Be=g.unitOf1[ne],_e=N(Me,B[ye+14]);Be===65535?he+=ee[ne]:Z[Be]+=ee[ne];let Qe=Math.floor((le-K)/P),nt=Math.floor((Y-U)/P),Ne=Math.floor((_e-q)/P);if(Qe>=0&&nt>=0&&Ne>=0&&Qe<W&&nt<V&&Ne<oe){let et=(Ne*V+nt)*W+Qe;if(se[et])continue;se[et]=1}for(let et=-O;et<=O;et++)for(let dt=-O;dt<=O;dt++)for(let ft=-O;ft<=O;ft++){if(et*et+dt*dt+ft*ft>O*O+1)continue;let de=Qe+et,qe=nt+dt,We=Ne+ft;de<0||qe<0||We<0||de>=W||qe>=V||We>=oe||(te[(We*V+qe)*W+de]|=et*et+dt*dt+ft*ft<2?3:1)}}let fe=x.geometry.attributes.position,ue=x.geometry.attributes._tree_id,ge=fe.count,me=new Float32Array(g.nu*3),Ce=new Int16Array(g.nu).fill(-1);for(let ne=0;ne<ge;ne++){let ye=ue.getX(ne),Ae=g.unitOf0[ye];Ae===65535||g.girth[ye]<=Ce[Ae]||(Ce[Ae]=g.girth[ye],me[Ae*3]=fe.getX(ne),me[Ae*3+1]=fe.getY(ne),me[Ae*3+2]=fe.getZ(ne))}let ke=(ne,ye,Ae,Me,Y)=>{let le=Math.abs(y[ne+6])>1;return Math.hypot(Ae-(le?y[ne+6]:me[ye*3]),Me-(le?y[ne+7]:me[ye*3+1]),Y-(le?y[ne+8]:me[ye*3+2]))},Se=new Float32Array(ge),ce=new Float32Array(g.nu),pe=new Uint32Array(g.nu),re=new Uint32Array(g.nu),ae=new Uint8Array(g.nu),be=new Uint8Array(g.nu),Re=k.y+4.5;for(let ne=0;ne<ge;ne++){I&&ne%8192===0&&await I();let ye=ue.getX(ne),Ae=g.unitOf0[ye];if(Ae===65535)continue;let Me=ye*20,Y=y[Me+11]>=.5;pe[Ae]++,be[Ae]||(be[Ae]=1,Y&&y[Me+7]>Re&&L(y[Me+6],y[Me+7])<.4&&(ae[Ae]=1));let le=fe.getX(ne),Be=fe.getY(ne),_e=fe.getZ(ne);if(Be<Re)continue;let Qe=G(le),nt=N(le,_e),Ne=Math.floor((Qe-K)/P),et=Math.floor((Be-U)/P),dt=Math.floor((nt-q)/P),ft=Ne>=0&&et>=0&&dt>=0&&Ne<W&&et<V&&dt<oe,de=ft?te[(dt*V+et)*W+Ne]:0,qe=!de,We=Se[ne]=ke(Me,Ae,le,Be,_e);if(de>1&&We>ce[Ae]&&(ce[Ae]=We),z(Qe,Be)<.45){re[Ae]++;continue}Y&&qe&&re[Ae]++}let Te=new Float32Array(g.nu),He=new Uint32Array(g.nu).fill(4294967295);for(let ne=0;ne<g.n0;ne++)g.unitOf0[ne]!==65535&&(He[g.unitOf0[ne]]=ne*20);for(let ne=0;ne<g.nu;ne++){let ye=He[ne],Ae=g.parent[ne]===65535?4294967295:He[g.parent[ne]];ye!==4294967295&&Ae!==4294967295&&(Te[ne]=ke(Ae,g.parent[ne],y[ye+6],y[ye+7],y[ye+8]))}return{total:pe,out:re,rootOut:ae,far:Se,leafy:ce,on:Te,drawn:Z,drawnNone:he,ms:Math.round(performance.now()-C)}}return{Tree:s,TREE_VOLUME:i,CROWN:A,LEAF_CUTOUT:h,LEAF_SHAPE_DECL:f,BARK_DECL:c,BARK_SHAPE:d,LEAF_SHAPE:v,bleedLeafAtlas:u,judgeTwigs:p,BARK_GIRTH:m,ready:()=>a.then(w=>{A.mask.value=w})}}var jo={NONE:65535,ALL:1,CROSS:2,SECONDARY:4,THICK:8},ll=["all","cross","off"],Fp="cross",E5=1314017364,b5=288;function Hp(e){let t=new DataView(e);if(t.getUint32(0,!0)!==E5)throw new Error("tree-prune.bin: not a prune file");let n=t.getUint32(8,!0),o=t.getUint32(12,!0),r=t.getUint32(16,!0),a=[0,1,2].map(m=>t.getFloat32(20+4*m,!0)),s=[0,1].map(m=>Array.from({length:8},(d,v)=>{let p=32+m*128+v*16;return[t.getUint32(p,!0),t.getFloat32(p+4,!0),t.getFloat32(p+8,!0),t.getFloat32(p+12,!0)]})),i=b5,h=m=>{let d=new Uint16Array(e,i,m);return i+=2*m,d},u=h(n),A=h(o),f=h(r),c=new Uint8Array(e,i,r);return i+=r,{n0:n,n1:o,nu:r,flat:a,samples:s,unitOf0:u,unitOf1:A,parent:f,flags:c,girth:new Uint8Array(e,i,n)}}function Np(e,t,n){return!e||!t||!n||t.length!==e.n0*20||n.length!==e.n1*20?!1:[t,n].every((o,r)=>e.samples[r].every(([a,s,i,h])=>Math.abs(o[a*20+6]-s)<.002&&Math.abs(o[a*20+7]-i)<.002&&Math.abs(o[a*20+8]-h)<.002))}function B5(e,t,n,o=.5,r=5){let a=t==="all"?jo.ALL:t==="cross"?jo.CROSS:0,s=new Uint8Array(e.nu),i=u=>!!n&&(n.rootOut[u]||n.total[u]>0&&n.out[u]>o*n.total[u])&&(!n.drawn||n.drawn[u]<=r);for(let u=0;u<e.nu;u++)e.flags[u]&jo.SECONDARY||(s[u]=e.flags[u]&a||i(u)?1:0);let h=new Uint8Array(e.nu);for(let u=0;u<e.nu;u++)!(e.flags[u]&jo.SECONDARY)&&!s[u]&&e.parent[u]!==jo.NONE&&(h[e.parent[u]]=1);for(let u=0;u<e.nu;u++)e.flags[u]&jo.SECONDARY&&(s[u]=i(u)&&!h[u]?1:0);return s}function I5(e,t,n,o=.3,r=25){if(!t?.far)return n;for(let a=0;a<e.nu;a++){let s=e.parent[a];!n[a]&&s!==jo.NONE&&t.drawn[a]<=r&&t.on[a]>t.leafy[s]+o&&(n[a]=1)}return n}function C5(e,t,n,o){if(!t?.far)return null;let{far:r,on:a}=t,s=Float32Array.from(t.leafy),i=new Uint8Array(r.length);for(let h=0;h<e.nu;h++){let u=e.parent[h];!n[h]&&u!==jo.NONE&&t.leafy[h]>0&&a[h]>s[u]&&(s[u]=a[h])}for(let h=0;h<i.length;h++){let u=e.unitOf0[o[h]];u!==jo.NONE&&r[h]>s[u]+.05&&(i[h]=1)}return i}function mf(e,t,n,o,r=null){let a=e,s=new a.constructor(a.length),i=0,h=A=>{let f=n[t[A]];return f!==jo.NONE&&o[f]===1},u=A=>r!==null&&r[a[A]]+r[a[A+1]]+r[a[A+2]]>0;for(let A=0;A<a.length;A+=3)!h(a[A])&&!h(a[A+1])&&!h(a[A+2])&&!u(A)&&(s[i++]=a[A],s[i++]=a[A+1],s[i++]=a[A+2]);return s.slice(0,i)}function Pp({data:e,bark:t,leaf:n,leafLod:o,leafRows:r,judge:a=()=>null,keepFull:s=!1}){let i=E=>{if(!E.isInterleavedBufferAttribute)return E.array;let I=new E.data.array.constructor(E.count);for(let x=0;x<E.count;x++)I[x]=E.getX(x);return I},h=i(t.geometry.attributes._tree_id),u=n?i(n.geometry.attributes._tree_id):null,A=t.userData.lod,f=t.geometry.index.constructor,c={near:(A?A.near:t.geometry.index).array,far:A&&A.far?A.far.array:null,leaf:n?n.geometry.index.array:null},m={bark:c.near.length/3,barkFar:c.far?c.far.length/3:0,leaf:c.leaf?c.leaf.length/3:0},d=null,v={},p=new Map,w=E=>p.has(E)?p.get(E):p.set(E,a(E)).get(E),b=E=>r[u[E]*20+18];if(s)for(let E of ll)w(E);function g(E){if(E===d||!c)return v;let I=performance.now();d=E;let x=w(E),l=I5(e,x,B5(e,E,x)),y=E==="all"?jo.ALL:E==="cross"?jo.CROSS:0,B=C5(e,x,l,h),C=new f(mf(c.near,h,e.unitOf0,l,B),1),M=t.userData.lod;M?(M.near=C,c.far&&(M.far=new f(mf(c.far,h,e.unitOf0,l,B),1)),t.geometry.setIndex(M.on==="far"&&M.far?M.far:M.near)):t.geometry.setIndex(C);let T=0;n&&(n.geometry.setIndex(new n.geometry.index.constructor(mf(c.leaf,u,e.unitOf1,l),1)),T=n.geometry.index.count/3,o&&o.attach(n,b,!0));let R=p.get("off")||x,_=R?R.drawnNone:0,S=_;if(R)for(let z=0;z<e.nu;z++)_+=R.drawn[z],l[z]||(S+=R.drawn[z]);let Q=0,k=0,D=0,F=0;for(let z=0;z<e.nu;z++){if(e.flags[z]&jo.SECONDARY){F+=l[z];continue}Q++,k+=l[z],l[z]&&!(e.flags[z]&y)&&D++}return Object.assign(v,{mode:E,shoots:Q,shootsDropped:k,judged:D,secondariesDropped:F,bark:[m.bark,C.count/3],barkFar:M&&c.far?[m.barkFar,M.far.count/3]:null,leaf:n?[m.leaf,T]:null,leavesDrawn:R?+(S/Math.max(_,1)).toFixed(3):null,ms:Math.round(performance.now()-I),judgeMs:x?x.ms:0}),s||(c=null),v}return{apply:g,get mode(){return d},out:v,stats:E=>p.get(E)||null}}function Gp({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:r,knobs:a}){let s=new Ut,i={base:new J(-.84,-.242,-.485).normalize(),light:null,t:.5};{let c=new UA("#ffedd2",.55);c.castShadow=!0,c.shadow.mapSize.set(4096,4096);let m=c.shadow.camera;m.left=-Uo.half,m.right=Uo.half,m.top=Uo.half,m.bottom=-Uo.half,m.near=Uo.near,m.far=Uo.far,c.shadow.bias=-8e-5,c.shadow.normalBias=.055;let d=new _a;d.position.set(8,2,0),s.add(d),c.target=d,s.add(c),s.add(new WA("#f4f2e8","#aeb492",.45)),i.light=c,h(.5)}function h(c){i.t=c;let m=(c-.5)*Math.PI*.85,d=i.base.clone().applyAxisAngle(new J(0,1,0),m);t.value.copy(d).negate(),i.light.position.copy(d.multiplyScalar(-420)).add(i.light.target.position)}function u(c){n.value=c?1:0,o.value=c?1:0,c?e.add(s):e.remove(s)}function A(){if(!i.light)return;let c=a.shadow||4096;if(c!==i.light.shadow.mapSize.x){i.light.shadow.mapSize.set(c,c),i.light.shadow.map&&(i.light.shadow.map.dispose(),i.light.shadow.map=null);let m=4096/c;i.light.shadow.bias=-8e-5*m,i.light.shadow.normalBias=.055*m}}function f(){i.light&&(i.light.shadow.map&&(r.map.value=i.light.shadow.map.texture,r.matrix.value.copy(i.light.shadow.matrix),r.size.value.copy(i.light.shadow.mapSize)),r.on.value=s.parent===e&&i.light.shadow.map?1:0)}return{SUN:i,sunRig:s,placeSun:h,setLiveLight:u,updateShadowMapSize:A,updateShadowUniforms:f}}var fl=e=>e.userData.castIndex||e.geometry.index;function Op({renderer:e,light:t,knobs:n}){let o=e.shadowMap,r=o.render,a=e.getContext(),s=new Ut,i=new WeakSet,h=new WeakMap,u=[],A=[],f=[],c=[],m=[],d=[],v=null,p=!0,w=[],b=new Vt,g=new J,E=new Ze,I=new J,x=!0,l=null,y=2,B=.1,C=3;function M(P,O,K,U,q=!1){let W=P.geometry;if(!W||P.isInstancedMesh||P.isBatchedMesh||P.isSkinnedMesh||P.morphTargetInfluences||(!W.boundingSphere&&W.attributes.position?.array&&W.computeBoundingSphere(),!W.boundingSphere||!isFinite(W.boundingSphere.radius)||!O.camera.isOrthographicCamera))return null;b.copy(W.boundingSphere).applyMatrix4(P.matrixWorld);let V=O.camera,oe=K*V.zoom/(V.right-V.left),te=U*V.zoom/(V.top-V.bottom),se=W.attributes._flower_root&&W.attributes.flowerWind?.normalized,$=se||q&&!P.customDepthMaterial?.52:y+B*b.radius,ee,Z;if((se||q)&&W.boundingBox&&!W.boundingBox.isEmpty()){E.multiplyMatrices(O.matrix,P.matrixWorld);let me=E.elements;W.boundingBox.getCenter(g).applyMatrix4(E),W.boundingBox.getSize(I).multiplyScalar(.5),ee=(Math.abs(me[0])*I.x+Math.abs(me[4])*I.y+Math.abs(me[8])*I.z)*K+$*oe,Z=(Math.abs(me[1])*I.x+Math.abs(me[5])*I.y+Math.abs(me[9])*I.z)*U+$*te}else g.copy(b.center).applyMatrix4(O.matrix),ee=(b.radius+$)*oe,Z=(b.radius+$)*te;let he=Math.max(0,Math.floor(g.x*K-ee)-C),fe=Math.min(K,Math.ceil(g.x*K+ee)+C),ue=Math.max(0,Math.floor(g.y*U-Z)-C),ge=Math.min(U,Math.ceil(g.y*U+Z)+C);return isFinite(he+ue+fe+ge)?fe>he&&ge>ue?[he,ue,fe,ge]:[0,0,0,0]:null}let T=P=>(P[2]-P[0])*(P[3]-P[1]);function R(P,O){P[0]=Math.min(P[0],O[0]),P[1]=Math.min(P[1],O[1]),P[2]=Math.max(P[2],O[2]),P[3]=Math.max(P[3],O[3])}function _(P,O){if(!w.length)return 0;if(w.length===1)return T(w[0])/(P*O);let K=w[0].slice(),U=0;for(let q of w)R(K,q),U+=T(q);return w.length>1&&T(K)<=U&&(w.length=1,w[0]=K,U=T(K)),U/(P*O)}let S={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},Q=()=>{},k=P=>!!(P.userData.shadowDynamic||P.customDepthMaterial&&!P.userData.shadowStatic||P.isSkinnedMesh||P.morphTargetInfluences||i.has(P));function D(P){u.length=A.length=c.length=m.length=0;let O=t.shadow;m.push(O.mapSize.x,O.mapSize.y);for(let K of O.matrix.elements)m.push(K);P.traverseVisible(K=>{if(!K.castShadow||!(K.isMesh||K.isLine||K.isPoints))return;let U=h.get(K);if(U&&!i.has(K)&&!K.matrixWorld.equals(U.matrix)&&i.add(K),k(K)){c.push(K);return}u.push(K);let q=K.geometry,W=Array.isArray(K.material)?K.material:[K.material];U&&U.index!==fl(K)&&A.push(K),m.push(K,q,q.drawRange.start,q.drawRange.count,K.frustumCulled,K.customDepthMaterial);for(let V of W)m.push(V,V.visible,V.side,V.shadowSide,V.alphaTest,V.map,V.alphaMap)}),S.staticCasters=u.length,S.dynamicCasters=c.length}let F=P=>P.isMesh&&!P.isInstancedMesh&&!P.isBatchedMesh&&!Array.isArray(P.material)&&!P.material.displacementMap&&(!P.customDepthMaterial||P.customDepthMaterial.userData.warped);function z(P,O,K){let U=null;for(let q of A){let W=q.userData.lod,V=h.get(q).index,oe=fl(q);if(!F(q)||!W||!W.far||!(V===W.far&&oe===W.near||V===W.near&&oe===W.far))return null;let te=M(q,P,O,K,!0);if(!te||!T(te))return null;U?R(U,te):U=te}return U&&T(U)<.5*O*K?U:null}let L=()=>{if(m.length!==d.length)return!0;for(let P=0;P<m.length;P++)if(m[P]!==d[P])return!0;return!1},H=(P,O)=>{let K=new Br(P,O,{minFilter:Kn,magFilter:Kn});return K.texture.name="sun.shadowCache",K},G=(P,O)=>{let K=e.info.render,U=K.triangles,q=K.calls;P(),O.tris=K.triangles-U,O.calls=K.calls-q};return o.render=function(P,O,K){let U=n.shadowCache===!1||this.type===aA;if(U&&v&&(v.dispose(),v=null,d.length=0),U||!this.enabled||!this.autoUpdate&&!this.needsUpdate||P.length!==1||P[0]!==t)return r.call(this,P,O,K);let q=t.shadow,W=q.mapSize.x,V=q.mapSize.y,oe=e.getRenderTarget(),te=e.getActiveCubeFace(),se=e.getActiveMipmapLevel();if(q.map||(q.map=H(W,V),q.map.texture.name=t.name+".shadowMap",q.camera.updateProjectionMatrix()),q.updateMatrices(t),(!v||v.width!==W||v.height!==V)&&(v&&v.dispose(),v=H(W,V),p=!0,S.reason="size"),D(O),L()&&(p=!0,S.reason=S.reason||"casters"),p||A.length){let ue=p||n.shadowPartial===!1?null:z(q,W,V);if(ue){let[me,Ce,ke,Se]=ue;v.scissor.set(me,Ce,ke-me,Se-Ce),v.scissorTest=!0;for(let ce of u){let pe=F(ce)&&M(ce,q,W,V,!0);pe&&(pe[0]>=ke||pe[1]>=Se||pe[2]<=me||pe[3]<=Ce)&&f.push(ce)}}let ge=q.map;q.map=v;for(let me of c)me.castShadow=!1;for(let me of f)me.castShadow=!1;try{this.needsUpdate=!0,G(()=>r.call(this,P,O,K),S.build)}finally{for(let me of c)me.castShadow=!0;for(let me of f)me.castShadow=!0;f.length=0,q.map=ge,v.scissorTest=!1}for(let me of u){let Ce=h.get(me);Ce?(Ce.matrix.copy(me.matrixWorld),Ce.index=fl(me)):h.set(me,{matrix:me.matrixWorld.clone(),index:fl(me)})}d.length=0;for(let me of m)d.push(me);p=!1,S.builds++,S.builtAt=performance.now(),S.lastReason=S.reason||"indices",S.reason="",ue?w.push(ue):x=!0}let $=x||n.shadowPartial===!1||q.map!==l?1:_(W,V),ee=$>.5;l=q.map,S.copied=ee?1:$,e.setRenderTarget(q.map);let Z=e.properties,he=e.state;if(he.setScissorTest(!1),he.bindFramebuffer(a.READ_FRAMEBUFFER,Z.get(v).__webglFramebuffer),he.bindFramebuffer(a.DRAW_FRAMEBUFFER,Z.get(q.map).__webglFramebuffer),ee)a.blitFramebuffer(0,0,W,V,0,0,W,V,a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST);else for(let ue of w)a.blitFramebuffer(ue[0],ue[1],ue[2],ue[3],ue[0],ue[1],ue[2],ue[3],a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST);he.bindFramebuffer(a.READ_FRAMEBUFFER,null),he.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),w.length=0,x=!1;for(let ue of c){let ge=M(ue,q,W,V);if(!ge){x=!0;break}T(ge)&&w.push(ge)}s.children=c;let fe=e.clear;e.clear=Q;try{this.needsUpdate=!0,G(()=>r.call(this,P,s,K),S.frame)}finally{e.clear=fe,s.children=[]}e.setRenderTarget(oe,te,se),this.needsUpdate=!1},{stats:S,invalidate:(P="invalidate")=>{p=!0,S.reason=P},get cache(){return v}}}function Wp(e,t,n){if(!n.bbox||t.x<=0||!e.isPerspectiveCamera)return!1;let o=e.projectionMatrix.elements;if(!(o[0]>0&&o[5]>0)||o[1]||o[4])return!1;e.updateWorldMatrix(!0,!1);let r=e.matrixWorld.elements,a=r[0]/o[0],s=r[4]/o[5];if(!(-r[8]+a*o[8]+s*o[9]>Math.abs(a)+Math.abs(s)))return!1;let h=0;for(let A of n.uBranch.value)h=Math.max(h,A.length());let u=5+2*n.uTrunk.value.length()+4*h;return r[12]>n.bbox.max.x+u}var Up={type:"change"},pf={type:"start"},qp={type:"end"},Al=new zi,Vp=new Fi,S5=Math.cos(70*Dt.DEG2RAD),ul=class extends CA{constructor(t,n){super(),this.object=t,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new J,this.cursor=new J,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Or.ROTATE,MIDDLE:Or.DOLLY,RIGHT:Or.PAN},this.touches={ONE:Wr.ROTATE,TWO:Wr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return i.phi},this.getAzimuthalAngle=function(){return i.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(Y){Y.addEventListener("keydown",re),this._domElementKeyEvents=Y},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",re),this._domElementKeyEvents=null},this.saveState=function(){o.target0.copy(o.target),o.position0.copy(o.object.position),o.zoom0=o.object.zoom},this.reset=function(){o.target.copy(o.target0),o.object.position.copy(o.position0),o.object.zoom=o.zoom0,o.object.updateProjectionMatrix(),o.dispatchEvent(Up),o.update(),a=r.NONE},this.update=(function(){let Y=new J,le=new oo().setFromUnitVectors(t.up,new J(0,1,0)),Be=le.clone().invert(),_e=new J,Qe=new oo,nt=new J,Ne=2*Math.PI;return function(dt=null){let ft=o.object.position;Y.copy(ft).sub(o.target),Y.applyQuaternion(le),i.setFromVector3(Y),o.autoRotate&&a===r.NONE&&T(C(dt)),o.enableDamping?(i.theta+=h.theta*o.dampingFactor,i.phi+=h.phi*o.dampingFactor):(i.theta+=h.theta,i.phi+=h.phi);let de=o.minAzimuthAngle,qe=o.maxAzimuthAngle;isFinite(de)&&isFinite(qe)&&(de<-Math.PI?de+=Ne:de>Math.PI&&(de-=Ne),qe<-Math.PI?qe+=Ne:qe>Math.PI&&(qe-=Ne),de<=qe?i.theta=Math.max(de,Math.min(qe,i.theta)):i.theta=i.theta>(de+qe)/2?Math.max(de,i.theta):Math.min(qe,i.theta)),i.phi=Math.max(o.minPolarAngle,Math.min(o.maxPolarAngle,i.phi)),i.makeSafe(),o.enableDamping===!0?o.target.addScaledVector(A,o.dampingFactor):o.target.add(A),o.target.sub(o.cursor),o.target.clampLength(o.minTargetRadius,o.maxTargetRadius),o.target.add(o.cursor);let We=!1;if(o.zoomToCursor&&x||o.object.isOrthographicCamera)i.radius=z(i.radius);else{let ht=i.radius;i.radius=z(i.radius*u),We=ht!=i.radius}if(Y.setFromSpherical(i),Y.applyQuaternion(Be),ft.copy(o.target).add(Y),o.object.lookAt(o.target),o.enableDamping===!0?(h.theta*=1-o.dampingFactor,h.phi*=1-o.dampingFactor,A.multiplyScalar(1-o.dampingFactor)):(h.set(0,0,0),A.set(0,0,0)),o.zoomToCursor&&x){let ht=null;if(o.object.isPerspectiveCamera){let tt=Y.length();ht=z(tt*u);let Nt=tt-ht;o.object.position.addScaledVector(E,Nt),o.object.updateMatrixWorld(),We=!!Nt}else if(o.object.isOrthographicCamera){let tt=new J(I.x,I.y,0);tt.unproject(o.object);let Nt=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),o.object.updateProjectionMatrix(),We=Nt!==o.object.zoom;let St=new J(I.x,I.y,0);St.unproject(o.object),o.object.position.sub(St).add(tt),o.object.updateMatrixWorld(),ht=Y.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),o.zoomToCursor=!1;ht!==null&&(this.screenSpacePanning?o.target.set(0,0,-1).transformDirection(o.object.matrix).multiplyScalar(ht).add(o.object.position):(Al.origin.copy(o.object.position),Al.direction.set(0,0,-1).transformDirection(o.object.matrix),Math.abs(o.object.up.dot(Al.direction))<S5?t.lookAt(o.target):(Vp.setFromNormalAndCoplanarPoint(o.object.up,o.target),Al.intersectPlane(Vp,o.target))))}else if(o.object.isOrthographicCamera){let ht=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),ht!==o.object.zoom&&(o.object.updateProjectionMatrix(),We=!0)}return u=1,x=!1,We||_e.distanceToSquared(o.object.position)>s||8*(1-Qe.dot(o.object.quaternion))>s||nt.distanceToSquared(o.target)>s?(o.dispatchEvent(Up),_e.copy(o.object.position),Qe.copy(o.object.quaternion),nt.copy(o.target),!0):!1}})(),this.dispose=function(){o.domElement.removeEventListener("contextmenu",Re),o.domElement.removeEventListener("pointerdown",fe),o.domElement.removeEventListener("pointercancel",ge),o.domElement.removeEventListener("wheel",ke),o.domElement.removeEventListener("pointermove",ue),o.domElement.removeEventListener("pointerup",ge),o.domElement.getRootNode().removeEventListener("keydown",ce,{capture:!0}),o._domElementKeyEvents!==null&&(o._domElementKeyEvents.removeEventListener("keydown",re),o._domElementKeyEvents=null)};let o=this,r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},a=r.NONE,s=1e-6,i=new Ul,h=new Ul,u=1,A=new J,f=new ze,c=new ze,m=new ze,d=new ze,v=new ze,p=new ze,w=new ze,b=new ze,g=new ze,E=new J,I=new ze,x=!1,l=[],y={},B=!1;function C(Y){return Y!==null?2*Math.PI/60*o.autoRotateSpeed*Y:2*Math.PI/60/60*o.autoRotateSpeed}function M(Y){let le=Math.abs(Y*.01);return Math.pow(.95,o.zoomSpeed*le)}function T(Y){h.theta-=Y}function R(Y){h.phi-=Y}let _=(function(){let Y=new J;return function(Be,_e){Y.setFromMatrixColumn(_e,0),Y.multiplyScalar(-Be),A.add(Y)}})(),S=(function(){let Y=new J;return function(Be,_e){o.screenSpacePanning===!0?Y.setFromMatrixColumn(_e,1):(Y.setFromMatrixColumn(_e,0),Y.crossVectors(o.object.up,Y)),Y.multiplyScalar(Be),A.add(Y)}})(),Q=(function(){let Y=new J;return function(Be,_e){let Qe=o.domElement;if(o.object.isPerspectiveCamera){let nt=o.object.position;Y.copy(nt).sub(o.target);let Ne=Y.length();Ne*=Math.tan(o.object.fov/2*Math.PI/180),_(2*Be*Ne/Qe.clientHeight,o.object.matrix),S(2*_e*Ne/Qe.clientHeight,o.object.matrix)}else o.object.isOrthographicCamera?(_(Be*(o.object.right-o.object.left)/o.object.zoom/Qe.clientWidth,o.object.matrix),S(_e*(o.object.top-o.object.bottom)/o.object.zoom/Qe.clientHeight,o.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),o.enablePan=!1)}})();function k(Y){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u/=Y:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function D(Y){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u*=Y:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function F(Y,le){if(!o.zoomToCursor)return;x=!0;let Be=o.domElement.getBoundingClientRect(),_e=Y-Be.left,Qe=le-Be.top,nt=Be.width,Ne=Be.height;I.x=_e/nt*2-1,I.y=-(Qe/Ne)*2+1,E.set(I.x,I.y,1).unproject(o.object).sub(o.object.position).normalize()}function z(Y){return Math.max(o.minDistance,Math.min(o.maxDistance,Y))}function L(Y){f.set(Y.clientX,Y.clientY)}function H(Y){F(Y.clientX,Y.clientX),w.set(Y.clientX,Y.clientY)}function G(Y){d.set(Y.clientX,Y.clientY)}function N(Y){c.set(Y.clientX,Y.clientY),m.subVectors(c,f).multiplyScalar(o.rotateSpeed);let le=o.domElement;T(2*Math.PI*m.x/le.clientHeight),R(2*Math.PI*m.y/le.clientHeight),f.copy(c),o.update()}function P(Y){b.set(Y.clientX,Y.clientY),g.subVectors(b,w),g.y>0?k(M(g.y)):g.y<0&&D(M(g.y)),w.copy(b),o.update()}function O(Y){v.set(Y.clientX,Y.clientY),p.subVectors(v,d).multiplyScalar(o.panSpeed),Q(p.x,p.y),d.copy(v),o.update()}function K(Y){F(Y.clientX,Y.clientY),Y.deltaY<0?D(M(Y.deltaY)):Y.deltaY>0&&k(M(Y.deltaY)),o.update()}function U(Y){let le=!1;switch(Y.code){case o.keys.UP:Y.ctrlKey||Y.metaKey||Y.shiftKey?R(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):Q(0,o.keyPanSpeed),le=!0;break;case o.keys.BOTTOM:Y.ctrlKey||Y.metaKey||Y.shiftKey?R(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):Q(0,-o.keyPanSpeed),le=!0;break;case o.keys.LEFT:Y.ctrlKey||Y.metaKey||Y.shiftKey?T(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):Q(o.keyPanSpeed,0),le=!0;break;case o.keys.RIGHT:Y.ctrlKey||Y.metaKey||Y.shiftKey?T(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):Q(-o.keyPanSpeed,0),le=!0;break}le&&(Y.preventDefault(),o.update())}function q(Y){if(l.length===1)f.set(Y.pageX,Y.pageY);else{let le=Ae(Y),Be=.5*(Y.pageX+le.x),_e=.5*(Y.pageY+le.y);f.set(Be,_e)}}function W(Y){if(l.length===1)d.set(Y.pageX,Y.pageY);else{let le=Ae(Y),Be=.5*(Y.pageX+le.x),_e=.5*(Y.pageY+le.y);d.set(Be,_e)}}function V(Y){let le=Ae(Y),Be=Y.pageX-le.x,_e=Y.pageY-le.y,Qe=Math.sqrt(Be*Be+_e*_e);w.set(0,Qe)}function oe(Y){o.enableZoom&&V(Y),o.enablePan&&W(Y)}function te(Y){o.enableZoom&&V(Y),o.enableRotate&&q(Y)}function se(Y){if(l.length==1)c.set(Y.pageX,Y.pageY);else{let Be=Ae(Y),_e=.5*(Y.pageX+Be.x),Qe=.5*(Y.pageY+Be.y);c.set(_e,Qe)}m.subVectors(c,f).multiplyScalar(o.rotateSpeed);let le=o.domElement;T(2*Math.PI*m.x/le.clientHeight),R(2*Math.PI*m.y/le.clientHeight),f.copy(c)}function $(Y){if(l.length===1)v.set(Y.pageX,Y.pageY);else{let le=Ae(Y),Be=.5*(Y.pageX+le.x),_e=.5*(Y.pageY+le.y);v.set(Be,_e)}p.subVectors(v,d).multiplyScalar(o.panSpeed),Q(p.x,p.y),d.copy(v)}function ee(Y){let le=Ae(Y),Be=Y.pageX-le.x,_e=Y.pageY-le.y,Qe=Math.sqrt(Be*Be+_e*_e);b.set(0,Qe),g.set(0,Math.pow(b.y/w.y,o.zoomSpeed)),k(g.y),w.copy(b);let nt=(Y.pageX+le.x)*.5,Ne=(Y.pageY+le.y)*.5;F(nt,Ne)}function Z(Y){o.enableZoom&&ee(Y),o.enablePan&&$(Y)}function he(Y){o.enableZoom&&ee(Y),o.enableRotate&&se(Y)}function fe(Y){o.enabled!==!1&&(l.length===0&&(o.domElement.setPointerCapture(Y.pointerId),o.domElement.addEventListener("pointermove",ue),o.domElement.addEventListener("pointerup",ge)),!ne(Y)&&(Te(Y),Y.pointerType==="touch"?ae(Y):me(Y)))}function ue(Y){o.enabled!==!1&&(Y.pointerType==="touch"?be(Y):Ce(Y))}function ge(Y){switch(He(Y),l.length){case 0:o.domElement.releasePointerCapture(Y.pointerId),o.domElement.removeEventListener("pointermove",ue),o.domElement.removeEventListener("pointerup",ge),o.dispatchEvent(qp),a=r.NONE;break;case 1:let le=l[0],Be=y[le];ae({pointerId:le,pageX:Be.x,pageY:Be.y});break}}function me(Y){let le;switch(Y.button){case 0:le=o.mouseButtons.LEFT;break;case 1:le=o.mouseButtons.MIDDLE;break;case 2:le=o.mouseButtons.RIGHT;break;default:le=-1}switch(le){case Or.DOLLY:if(o.enableZoom===!1)return;H(Y),a=r.DOLLY;break;case Or.ROTATE:if(Y.ctrlKey||Y.metaKey||Y.shiftKey){if(o.enablePan===!1)return;G(Y),a=r.PAN}else{if(o.enableRotate===!1)return;L(Y),a=r.ROTATE}break;case Or.PAN:if(Y.ctrlKey||Y.metaKey||Y.shiftKey){if(o.enableRotate===!1)return;L(Y),a=r.ROTATE}else{if(o.enablePan===!1)return;G(Y),a=r.PAN}break;default:a=r.NONE}a!==r.NONE&&o.dispatchEvent(pf)}function Ce(Y){switch(a){case r.ROTATE:if(o.enableRotate===!1)return;N(Y);break;case r.DOLLY:if(o.enableZoom===!1)return;P(Y);break;case r.PAN:if(o.enablePan===!1)return;O(Y);break}}function ke(Y){o.enabled===!1||o.enableZoom===!1||a!==r.NONE||(Y.preventDefault(),o.dispatchEvent(pf),K(Se(Y)),o.dispatchEvent(qp))}function Se(Y){let le=Y.deltaMode,Be={clientX:Y.clientX,clientY:Y.clientY,deltaY:Y.deltaY};switch(le){case 1:Be.deltaY*=16;break;case 2:Be.deltaY*=100;break}return Y.ctrlKey&&!B&&(Be.deltaY*=10),Be}function ce(Y){Y.key==="Control"&&(B=!0,o.domElement.getRootNode().addEventListener("keyup",pe,{passive:!0,capture:!0}))}function pe(Y){Y.key==="Control"&&(B=!1,o.domElement.getRootNode().removeEventListener("keyup",pe,{passive:!0,capture:!0}))}function re(Y){o.enabled===!1||o.enablePan===!1||U(Y)}function ae(Y){switch(ye(Y),l.length){case 1:switch(o.touches.ONE){case Wr.ROTATE:if(o.enableRotate===!1)return;q(Y),a=r.TOUCH_ROTATE;break;case Wr.PAN:if(o.enablePan===!1)return;W(Y),a=r.TOUCH_PAN;break;default:a=r.NONE}break;case 2:switch(o.touches.TWO){case Wr.DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;oe(Y),a=r.TOUCH_DOLLY_PAN;break;case Wr.DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;te(Y),a=r.TOUCH_DOLLY_ROTATE;break;default:a=r.NONE}break;default:a=r.NONE}a!==r.NONE&&o.dispatchEvent(pf)}function be(Y){switch(ye(Y),a){case r.TOUCH_ROTATE:if(o.enableRotate===!1)return;se(Y),o.update();break;case r.TOUCH_PAN:if(o.enablePan===!1)return;$(Y),o.update();break;case r.TOUCH_DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;Z(Y),o.update();break;case r.TOUCH_DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;he(Y),o.update();break;default:a=r.NONE}}function Re(Y){o.enabled!==!1&&Y.preventDefault()}function Te(Y){l.push(Y.pointerId)}function He(Y){delete y[Y.pointerId];for(let le=0;le<l.length;le++)if(l[le]==Y.pointerId){l.splice(le,1);return}}function ne(Y){for(let le=0;le<l.length;le++)if(l[le]==Y.pointerId)return!0;return!1}function ye(Y){let le=y[Y.pointerId];le===void 0&&(le=new ze,y[Y.pointerId]=le),le.set(Y.pageX,Y.pageY)}function Ae(Y){let le=Y.pointerId===l[0]?l[1]:l[0];return y[le]}o.domElement.addEventListener("contextmenu",Re),o.domElement.addEventListener("pointerdown",fe),o.domElement.addEventListener("pointercancel",ge),o.domElement.addEventListener("wheel",ke,{passive:!1}),o.domElement.getRootNode().addEventListener("keydown",ce,{passive:!0,capture:!0}),this.update()}};var M5=18/36;function dl(e){return 2*Math.atan(M5/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(dl(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var gf=-.135;function R5(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(gf+t*(-.2068-gf))*n}var Kp=.122,wb={w:3840,h:1600,ax:3840*(.5-gf),ay:1600*(.5+Kp)};function Yp({canvas:e}){let t=new Li(dl(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:Kp};function o(){t.setViewOffset(innerWidth,innerHeight,R5(innerWidth/innerHeight)*innerWidth,-n.shift*innerHeight,innerWidth,innerHeight)}o();let r=new J(3,4.45,120),a=new J(8,4.45,0);t.position.copy(r);let s=new ul(t,e);s.target.copy(a),s.enableDamping=!0,s.dampingFactor=.06,s.minDistance=6,s.maxDistance=320,s.maxPolarAngle=Math.PI*.495;let i=null,h=()=>{};function u(v){i=v.FLY,h=()=>v.syncFromCamera()}function A(v,p,w,b,g,E){return t.position.set(v,p,w),t.lookAt(b,g,E),h(),{eye:t.position.toArray(),yaw:i.yaw,pitch:i.pitch}}function f(v){if(i.on=v==="fly",i.on)s.update(),h(),s.enabled=!1;else{let w=new J;t.getWorldDirection(w),s.target.copy(t.position).addScaledVector(w,60),t.rotation.z=0,t.fov=i.fov0,o(),s.enabled=!0,s.update()}let p=document.getElementById("c-cam");p&&p.value!==v&&(p.value=v)}function c(){s.enabled=!1,t.position.copy(r),s.target.copy(a),t.up.set(0,1,0),t.lookAt(a),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=i.fov0=dl(t.aspect),o(),t.updateProjectionMatrix(),i.on=!0,h();let v=document.getElementById("c-cam");v&&(v.value="fly")}let m=1.33;function d(){c(),t.position.lerpVectors(a,r,m),s.target.copy(a)}return{camera:t,controls:s,heroFov:dl,HORIZON:n,applyHorizon:o,HERO_POS:r,HERO_TARGET:a,DEFAULT_PULLBACK:m,LOOKAT:A,setCamMode:f,restoreHero:c,restoreDefault:d,bindFly:u}}var Co=.008333333333333333,Q5=Co*Co,vf=Math.exp(-.7*Co),k5=28,pi=class{constructor({nx:t,ny:n,positions:o,pins:r}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let u of r)this.inv[u]=0;this.pins=r;let a=[];this.accumulator=0,this.time=0;let s=(u,A,f)=>{let c=Math.hypot(...[0,1,2].map(m=>o[u*3+m]-o[A*3+m]));a.push({a:u,b:A,length:c,compliance:f})};for(let u=0;u<n;u++)for(let A=0;A<t;A++){let f=u*t+A;A+1<t&&s(f,f+1,1e-8),u+1<n&&s(f,f+t,1e-8),A+1<t&&u+1<n&&(s(f,f+t+1,5e-8),s(f+1,f+t,5e-8)),A+2<t&&s(f,f+2,2e-4),u+2<n&&s(f,f+2*t,2e-4)}let i=a.filter(u=>this.inv[u.a]+this.inv[u.b]>0),h=i.length;this.ends=new Int32Array(h*2),this.length=new Float64Array(h),this.alpha=new Float64Array(h),this.lambda=new Float64Array(h),this.share=new Float64Array(h),this.give=new Float64Array(h*2),i.forEach((u,A)=>{this.give[A*2]=this.inv[u.a],this.give[A*2+1]=this.inv[u.b],this.ends[A*2]=u.a*3,this.ends[A*2+1]=u.b*3,this.length[A]=u.length,this.alpha[A]=u.compliance/Q5,this.share[A]=1/(this.inv[u.a]+this.inv[u.b]+this.alpha[A])}),this.taut=a.filter(u=>u.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let u=0;u<this.inv.length;u++){let A=r[0],f=1/0;for(let c of r){let m=Math.hypot(...[0,1,2].map(d=>o[u*3+d]-o[c*3+d]));m<f&&(f=m,A=c)}this.tetherPin[u]=A*3,this.tetherLength[u]=f*1.015}}step(t,n,o=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=Co;)this.substep(n,o),this.accumulator-=Co}substep(t,n){let{x:o,previous:r,velocity:a,inv:s,rest:i,nx:h,ny:u}=this,A=s.length;r.set(o),this.time+=Co;let f=this.time*2.6,c=this.time*4.3;for(let x=0,l=0,y=0;x<A;x++,++y===h&&(y=0,l++)){let B=x*3;if(!s[x]){o[B]=i[B],o[B+1]=i[B+1],o[B+2]=i[B+2],a[B]=a[B+1]=a[B+2]=0;continue}let C=y>0?B-3:B,M=y+1<h?B+3:B,T=l>0?B-3*h:B,R=l+1<u?B+3*h:B,_=r[M]-r[C],S=r[M+1]-r[C+1],Q=r[M+2]-r[C+2],k=r[R]-r[T],D=r[R+1]-r[T+1],F=r[R+2]-r[T+2],z=S*F-Q*D,L=Q*k-_*F,H=_*D-S*k,G=Math.sqrt(z*z+L*L+H*H)||1;z/=G,L/=G,H/=G;let N=t(r[B],r[B+1],r[B+2]),P=N[0],O=N[1],K=P-a[B],U=-a[B+1],q=O-a[B+2],W=K*z+U*L+q*H,V=Math.sqrt(P*P+O*O),oe=Math.max(0,Math.min(1,(3.5-V)/1.5)),te=1+3*oe*oe*(3-2*oe),se=i[B]*.72+i[B+2]*.61,$=oe*Math.min(1.3,V*1.35)*(.72*Math.sin(f+se+i[B+1]*.65)+.28*Math.sin(c+se*1.7-i[B+1]*1.2)),ee=W+$,Z=Math.max(-28,Math.min(28,1.05*te*ee*Math.abs(ee))),he=(.06+.18*Math.min(10,Math.sqrt(K*K+U*U+q*q)))*(1+1.8*oe);a[B]=(a[B]+(Z*z+he*(K-W*z))*Co)*vf,a[B+1]=(a[B+1]+(Z*L+he*(U-W*L)-9.81)*Co)*vf,a[B+2]=(a[B+2]+(Z*H+he*(q-W*H))*Co)*vf,o[B]+=a[B]*Co,o[B+1]+=a[B+1]*Co,o[B+2]+=a[B+2]*Co}let{ends:m,give:d,length:v,alpha:p,lambda:w,share:b,tetherPin:g,tetherLength:E}=this,I=v.length;w.fill(0);for(let x=0;x<k5;x++){for(let l=0;l<I;l++){let y=m[l*2],B=m[l*2+1],C=o[B]-o[y],M=o[B+1]-o[y+1],T=o[B+2]-o[y+2],R=Math.sqrt(C*C+M*M+T*T)||1e-9,_=(v[l]-R-p[l]*w[l])*b[l];w[l]+=_;let S=_/R,Q=d[l*2]*S,k=d[l*2+1]*S;o[y]-=Q*C,o[y+1]-=Q*M,o[y+2]-=Q*T,o[B]+=k*C,o[B+1]+=k*M,o[B+2]+=k*T}for(let l=0;l<A;l++)if(s[l]){let y=l*3,B=g[l],C=E[l],M=o[y]-i[B],T=o[y+1]-i[B+1],R=o[y+2]-i[B+2],_=M*M+T*T+R*R;if(_>C*C){let S=C/Math.sqrt(_);o[y]=i[B]+M*S,o[y+1]=i[B+1]+T*S,o[y+2]=i[B+2]+R*S}o[y+1]<n&&(o[y+1]=n)}}for(let x=0;x<A;x++)if(s[x]){let l=x*3;a[l]=(o[l]-r[l])/Co,a[l+1]=(o[l+1]-r[l+1])/Co,a[l+2]=(o[l+2]-r[l+2])/Co}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function jp(e,t){let n=new Map,o=[],r=new Float64Array(e.length);for(let a=0;a<t.length;a+=3){let[s,i,h]=[t[a]*3,t[a+1]*3,t[a+2]*3],u=(f,c,m)=>e[f+m]-e[c+m],A=[0,1,2].map(f=>{let c=(f+1)%3,m=(f+2)%3;return u(h,i,c)*u(s,i,m)-u(h,i,m)*u(s,i,c)});for(let f of[s,i,h])for(let c=0;c<3;c++)r[f+c]+=A[c]}for(let a=0;a<r.length;a+=3){let s=1/(Math.hypot(r[a],r[a+1],r[a+2])||1);r[a]*=s,r[a+1]*=s,r[a+2]*=s}for(let a=0;a<e.length/3;a++){let s=Math.round(e[a*3]*2e4)+","+Math.round(e[a*3+1]*2e4)+","+Math.round(e[a*3+2]*2e4),i=n.get(s);if(!i){n.set(s,[[a]]);continue}let h=i.find(([u])=>r[u*3]*r[a*3]+r[u*3+1]*r[a*3+1]+r[u*3+2]*r[a*3+2]>.15);h?h.push(a):i.push([a])}for(let a of n.values())for(let s of a)s.length>1&&o.push(s.length,...s);return Int32Array.from(o)}function Jp(e,t){for(let n=0;n<t.length;n+=t[n]+1){let o=0,r=0,a=0,s=n+1+t[n];for(let h=n+1;h<s;h++){let u=t[h]*3;o+=e[u],r+=e[u+1],a+=e[u+2]}let i=1/(Math.sqrt(o*o+r*r+a*a)||1);o*=i,r*=i,a*=i;for(let h=n+1;h<s;h++){let u=t[h]*3;e[u]=o,e[u+1]=r,e[u+2]=a}}}function T5(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),r=new Int32Array(4*o.length),a=new Float64Array(r.length),s=new Float64Array(o.length);for(let i=0;i<o.length;i++){let h=n[i];o[i]=h.id,s[i]=h.blend,r.set(h.keys,i*4),a.set(h.weights,i*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:r,weights:a,blend:s}})}var D5=1/30;function Xp(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let r=this.bind(o);for(;!r.next().done;);},async prepare(o,r){let a=this.bind(o),s=performance.now();for(;!a.next().done;)performance.now()-s<4||(await r(),s=performance.now())},*bind(o){let r=o.geometry,a=r.attributes.position,s=Float32Array.from(a.array),i=a.count;o.updateWorldMatrix(!0,!1);for(let S=0;S<i;S++)s[S*3+1]=-a.getZ(S),s[S*3+2]=a.getY(S);let h=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),u=new e.Vector3(1,0,0).transformDirection(h),A=new e.Vector3(u.z,0,-u.x),f=S=>.208+.12*S*S,c=new Uint8Array(i),m=Int32Array.from({length:i},(S,Q)=>Q),d=S=>{for(;m[S]!==S;)m[S]=m[m[S]],S=m[S];return S},v=(S,Q)=>{c[S]&&c[Q]&&(m[d(S)]=d(Q))},p=new Map;for(let S=0;S<i;S++){S%2048||(yield);let Q=s[S*3],k=s[S*3+2];if(c[S]=Math.abs(Q)<.858&&k<f(Q)-.012,!c[S])continue;let D=Q>.704?1:0,F=Math.round(Q*1e4),z=Math.round(s[S*3+1]*1e4),L=Math.round(k*1e4),H=Math.abs(F)<5e4&&Math.abs(z)<5e4&&Math.abs(L)<5e4?(((F+5e4)*100001+(z+5e4))*100001+(L+5e4))*2+D:`${F},${z},${L},${D}`;p.has(H)?v(S,p.get(H)):p.set(H,S)}let w=r.index?.array||Uint32Array.from({length:i},(S,Q)=>Q);for(let S=0;S<w.length;S+=3)for(let Q=0;Q<3;Q++){!Q&&!(S%6144)&&(yield);let k=w[S+Q],D=w[S+(Q+1)%3];s[k*3]>.704==s[D*3]>.704&&v(k,D)}let b=new Map;for(let S=0;S<i;S++){if(S%4096||(yield),!c[S])continue;let Q=d(S);b.has(Q)||b.set(Q,[]),b.get(Q).push(S)}let g=[...b.values()].filter(S=>S.length>150),E=.004,I=.003,x=new Map,l=new Uint8Array(i),y=(S,Q,k)=>Math.abs(S)<5e4&&Math.abs(Q)<5e4&&Math.abs(k)<5e4?((S+5e4)*100001+(Q+5e4))*100001+(k+5e4):`${S},${Q},${k}`,B=0;for(let S=0;S<g.length;S++)for(let Q of g[S]){B++%1024||(yield),l[Q]=1;let k=y(Math.floor(s[Q*3]/E),Math.floor(s[Q*3+1]/E),Math.floor(s[Q*3+2]/E));x.has(k)||x.set(k,[]),x.get(k).push({id:Q,garment:S})}for(let S=0;S<i;S++)if(c[S]&&!l[S]){B++%384||(yield);let Q=s[S*3],k=s[S*3+1],D=s[S*3+2],F=Math.floor(Q/E),z=Math.floor(k/E),L=Math.floor(D/E),H=-1,G=I*I;for(let N=-1;N<=1;N++)for(let P=-1;P<=1;P++)for(let O=-1;O<=1;O++)for(let K of x.get(y(F+N,z+P,L+O))||[]){let U=K.id*3,q=Q-s[U],W=k-s[U+1],V=D-s[U+2],oe=q*q+W*W+V*V;oe<G&&(G=oe,H=K.garment)}H>=0&&g[H].push(S)}yield,T0(o),r.computeBoundingSphere(),o.boundingSphere=r.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let C=new Int8Array(i).fill(-1);g.forEach((S,Q)=>{for(let k of S)C[k]=Q});let M=this.line=P1(r,S=>C[S]>=0);r.index&&r.setIndex(M.thin(r.index)),this.position=r.attributes.position,this.normal=r.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let T=[];for(let S of g){let Q=1/0,k=-1/0,D=1/0;for(let K of S)Q=Math.min(Q,s[K*3]),k=Math.max(k,s[K*3]),D=Math.min(D,s[K*3+2]);let F=h.getMaxScaleOnAxis(),z=(k-Q)*F,L=Math.max(5,Math.ceil(z/.09)+1),H=Math.max(5,Math.ceil((f((Q+k)/2)-D)*F/.09)+1),G=[],N=new e.Vector3;for(let K=0;K<H;K++)for(let U=0;U<L;U++){let q=Q+(k-Q)*U/(L-1),W=K/(H-1);N.set(q,0,f(q)+(D-f(q))*W).applyMatrix4(h),G.push(...N.toArray())}let P=new pi({nx:L,ny:H,positions:G,pins:[0,L-1]}),O=[];for(let K of S){B++%1024||(yield);let U=s[K*3],q=s[K*3+2],W=Math.max(0,Math.min(L-1.00001,(U-Q)/(k-Q)*(L-1))),V=Math.max(0,Math.min(H-1.00001,(f(U)-q)/(f(U)-D)*(H-1))),oe=Math.floor(W),te=Math.floor(V),se=W-oe,$=V-te,ee=[te*L+oe,te*L+oe+1,(te+1)*L+oe,(te+1)*L+oe+1],Z=[(1-se)*(1-$),se*(1-$),(1-se)*$,se*$],he=(f(U)-q)*F,fe=Math.min(1,Math.max(0,(he-.03)/.09));O.push({id:K,keys:ee,weights:Z,blend:fe})}this.garments.push({patch:P,binding:O,normal:A}),T.push({ids:S,w:(k-Q)*F,x:(Q+k)/2,at:K=>[(s[K*3]-Q)*F,(f(s[K*3])-s[K*3+2])*F]})}yield;let R=z1(i,T.sort((S,Q)=>S.x-Q.x),r.index?.array),_=T.map(S=>{let Q=Math.ceil(S.w*100)+1,k=new Float64Array(Q),D=new Uint16Array(Q);for(let F of S.ids)if(R[F*4+1]<900){let L=Math.min(Q-1,Math.floor(R[F*4]/100));k[L]+=R[F*4+2],D[L]++}return F=>{let z=F*100-.5,L=Math.floor(z),H=G=>{for(let N=0;N<9;N++)for(let P of[G-N,G+N])if(P>=0&&P<Q&&D[P])return k[P]/D[P];return 0};return H(L)+(H(L+1)-H(L))*(z-L)}});for(let S of M.strays){let Q=-1,k=null,D=.1;T.forEach((F,z)=>{let L=F.at(S),H=Math.max(-L[0],L[0]-F.w,0);(H<D||H===D&&Q>=0&&F.w<T[Q].w)&&(D=H,Q=z,k=[Math.min(F.w,Math.max(0,L[0])),Math.max(0,L[1])])}),Q>=0&&(R[S*4]=k[0]*1e4,R[S*4+1]=k[1]*1e4,R[S*4+2]=_[Q](k[0]),R[S*4+3]=Q+2)}r.setAttribute("aCloth",new e.BufferAttribute(R,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((S,Q)=>S+Q.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let r;try{r=new Worker(o.url,{type:"module"})}catch(A){console.warn("cloth worker unavailable, solving on the main thread",A);return}let a=this.mesh.geometry,s=a.index?Int32Array.from(a.index.array):Int32Array.from({length:this.position.count},(A,f)=>f);r.onmessage=A=>{let f=A.data;if(f.type==="ready"){this.affected=f.affected,this.normal.array.set(f.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(f.type==="result"){let c=new Float32Array(f.data),m=this.affected.length*6;if(!this.to)this.from=new Float32Array(m),this.to=new Float32Array(m),this.from.set(c);else{let p=this.from,w=this.to,b=this.alpha;for(let g=0;g<m;g++)p[g]+=(w[g]-p[g])*b}let d=performance.now(),v=this.lastResultAt?(d-this.lastResultAt)/1e3:0;this.lastResultAt=d,this.to.set(c),this.alpha=0,this.blendDt=Math.max(f.dt||0,Math.min(v,.25),.001),this.buffer=f.data,this.inFlight=!1,this.lastMaxStretch=f.maxStretch}},r.onerror=A=>{console.warn("cloth worker failed, solving on the main thread",A.message||A),this.worker=null,this.workerReady=!1,this.inFlight=!1};let i=Float32Array.from(this.rest),h=T5(this),u=[s.buffer,i.buffer];for(let A of h)u.push(A.keys.buffer,A.weights.buffer,A.blend.buffer,A.ids.buffer);r.postMessage({type:"init",rest:i,index:s,garments:h,dir:o.dir,top:o.top},u),this.worker=r,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+o,D5);let s=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(s&&this.ran>8)){let[i,h]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:i,adv:h,buffer:u},u?[u]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),s)return;let i=this.from,h=this.to,u=this.alpha,A=this.position.array,f=this.normal.array,c=this.affected;for(let m=0;m<c.length;m++){let d=c[m]*3,v=m*6;A[d]=i[v]+(h[v]-i[v])*u,A[d+1]=i[v+1]+(h[v+1]-i[v+1])*u,A[d+2]=i[v+2]+(h[v+2]-i[v+2])*u;let p=i[v+3]+(h[v+3]-i[v+3])*u,w=i[v+4]+(h[v+4]-i[v+4])*u,b=i[v+5]+(h[v+5]-i[v+5])*u,g=Math.sqrt(p*p+w*w+b*b)||1;f[d]=p/g,f[d+1]=w/g,f[d+2]=b/g}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let r=this.position.array,a=this.normal.array;for(let{patch:s,binding:i}of this.garments){s.step(o,t);for(let{id:h,keys:u,weights:A,blend:f}of i)for(let c=0;c<3;c++){let m=0;for(let d=0;d<4;d++)m+=(s.x[u[d]*3+c]-s.rest[u[d]*3+c])*A[d];r[h*3+c]=this.rest[h*3+c]+m*f,a[h*3+c]=this.restNormal[h*3+c]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),Jp(this.normal.array,this.joined||=jp(this.rest,this.mesh.geometry.index.array))}}}function $p({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new J(.9207,.3903,0)}},a=e;function s(w,b){let g=Math.sin(w*127.1+b*311.7)*43758.5453;return g-Math.floor(g)}let i=new Float64Array(256*6).fill(NaN);function h(w,b,g){i[w]=b,i[w+1]=g,i[w+2]=s(b,g),i[w+3]=s(b+1,g),i[w+4]=s(b,g+1),i[w+5]=s(b+1,g+1)}function u(w,b){let g=Math.floor(w),E=Math.floor(b),I=w-g,x=b-E;I=I*I*(3-2*I),x=x*x*(3-2*x);let l=((E&15)*16+(g&15))*6;(i[l]!==g||i[l+1]!==E)&&h(l,g,E);let y=i[l+2],B=i[l+3],C=i[l+4],M=i[l+5];return(y*(1-I)+B*I)*(1-x)+(C*(1-I)+M*I)*x}let A=_s.toHalfFloat;function f(){let w=0,b=0;for(;w===0;)w=Math.random();for(;b===0;)b=Math.random();return Math.sqrt(-2*Math.log(w))*Math.cos(2*Math.PI*b)}let c={x:NaN,y:NaN,z:NaN},m={dir:new ze(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(w){let g=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*w+g*Math.sqrt(w)*f(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*w,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(w,b,g,E){return c.x=w,c.y=b,c.z=g,this.atPoint(c,E)},atPoint({x:w,y:b,z:g},E){let I=this.dir,x=w*I.x+g*I.y-this.adv,l=-w*I.y+g*I.x,y=u(x*.04,l*.1),B=u(x*.17+7.3,l*.24-3.1),C=.45+1*y+.35*(B-.5),M=.55+.45*Math.min(Math.max((b-a+.4)/5,0),1),T=this.U*C*M,R=(B-.5)*.45,_=Math.cos(R),S=Math.sin(R);return E.x=T*(I.x*_-I.y*S),E.y=T*(I.x*S+I.y*_),E}},d={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,tmp:new ze,uMin:{value:new ze},uSize:{value:new ze(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(w){this.box=w;let b=this.W*this.H;this.d=new Float32Array(b*2),this.v=new Float32Array(b*2),this.w0=new Float32Array(b);for(let g=0;g<this.H;g++)for(let E=0;E<this.W;E++)this.w0[g*this.W+E]=2*Math.PI*(1.15+.09*(u(E*.11,g*.13)-.5));this.data=new Uint16Array(b*4),this.tex=new Qo(this.data,this.W,this.H,Ho,Fo),this.tex.minFilter=this.tex.magFilter=Gt,this.tex.wrapS=this.tex.wrapT=Vn,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(w.min.x,w.min.z),this.uSize.value.set(w.max.x-w.min.x,w.max.z-w.min.z)},step(w){if(!this.box)return;let{W:b,H:g,d:E,v:I,w0:x,data:l,tmp:y}=this,B=this.uSize.value.x/b,C=this.uSize.value.y/g,M=this.uMin.value.x,T=this.uMin.value.y,R=.38,_=.7,S=.16,Q=3;c.y=a+.4;for(let k=0;k<g;k++){c.z=T+(k+.5)*C;for(let D=0;D<b;D++){let F=k*b+D,z=F*2;c.x=M+(D+.5)*B,m.atPoint(c,y);let L=Math.sqrt(y.x*y.x+y.y*y.y),H=x[F],G=D>0?z-2:z,N=D<b-1?z+2:z,P=k>0?z-2*b:z,O=k<g-1?z+2*b:z,K=E[G]+E[N]+E[P]+E[O]-4*E[z],U=E[G+1]+E[N+1]+E[P+1]+E[O+1]-4*E[z+1],q=_*L*y.x-H*H*E[z]-2*R*H*I[z]+Q*K,W=_*L*y.y-H*H*E[z+1]-2*R*H*I[z+1]+Q*U;I[z]+=q*w,I[z+1]+=W*w,E[z]+=I[z]*w,E[z+1]+=I[z+1]*w;let V=Math.sqrt(E[z]*E[z]+E[z+1]*E[z+1]);V>S&&(E[z]*=S/V,E[z+1]*=S/V),l[F*4]=A(E[z]),l[F*4+1]=A(E[z+1]),l[F*4+2]=A(L)}}this.tex.needsUpdate=!0}},v=new ze,p=Xp(Ve,(w,b,g)=>(m.at(w,b,g,v),[v.x,v.y]),n?null:{url:t,dir:m.dir.toArray(),top:a,state:()=>[m.U,m.adv]});return{WIND:r,Wind:m,Grass:d,Cloth:p}}function Zp({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),r=n&&n.querySelector(".pct"),a=-1,s=0,i=0,h=0,u="loading",A=m=>{if(!Number.isFinite(m))return;s=Math.max(s,Math.min(1,m));let d=s===1?100:Math.min(99,Math.round(s*100));d!==a&&(a=d,n?.report?.(d),o&&(o.style.transform="scaleX("+d/100+")"),r&&(r.textContent=d+"%"),n&&n.setAttribute("aria-valuenow",String(d)))},f=m=>{Number.isFinite(m)&&(i=Math.max(i,m),A(i))},c=m=>{clearInterval(h),h=setInterval(()=>{if(s>=m-5e-4){clearInterval(h);return}A(Math.max(i,s+(m-s)*.08))},120)};return A(.02),e(m=>{if(m.type==="progress"&&m.total)f(.02+.43*Math.min(1,m.loaded/m.total));else if(m.type==="stage"){let d={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[m.stage];d&&typeof m.frac=="number"?(clearInterval(h),f(d[0]+(d[1]-d[0])*Math.min(1,m.frac))):d&&(f(d[0]),c(m.stage==="warming"?.855:d[1]))}else m.type==="ready"&&(clearInterval(h),f(1))}),addEventListener("message",m=>{m.origin!==location.origin||m.source!==window.parent||!m.data||u==="done"||m.data.isola==="progress"&&typeof m.data.f=="number"&&f(Math.min(.99,m.data.f))}),{ready(){u!=="done"&&(u="done",clearInterval(h),t())},get state(){return u}}}var _5=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),e2=e=>Math.atan2(Math.sin(e),Math.cos(e)),t2=1.9;function o2({camera:e,canvas:t,FLY:n,moving:o,groundY:r,trunk:a,onChange:s,enabled:i}){let h={eye:.62,yawOff:null,pitch:.035},u=()=>{if(h.yawOff!==null)return h.yawOff;let L=Math.min(1,Math.max(0,(innerWidth/innerHeight-1)/1.4));return-2.65+.3*L*L*(3-2*L)},A=null,f=[],c="free",m=null,d=new qA,v=new ze,p=new J;function w(L){L.updateWorldMatrix(!0,!1);let H=L.geometry;H.boundingBox||H.computeBoundingBox();let G=H.boundingBox.clone(),N=H.attributes.position,P=-1/0,O=new J,K=(G.max.x-G.min.x)*.2,U=(G.min.z+G.max.z)/2;if(N&&N.array)for(let oe=0;oe<N.count;oe++)O.fromBufferAttribute(N,oe),Math.abs(O.x)<K&&O.z>U&&O.y>P&&(P=O.y);Number.isFinite(P)||(P=G.min.y+(G.max.y-G.min.y)*.4);let q=L.matrixWorld.clone(),W=new J(0,P,U+(G.max.z-U)*.15).applyMatrix4(q),V=new J().setFromMatrixColumn(q,2);V.y=0,V.normalize(),A={mat:q,inv:q.clone().invert(),bb:G,seat:W,fwd:V}}function b(L,H=0){L.updateWorldMatrix(!0,!1);let G=L.geometry;G.boundingBox||G.computeBoundingBox();let N=G.boundingBox.clone();H&&N.expandByScalar(-H),f.push({inv:L.matrixWorld.clone().invert(),bb:N})}let g=new J,E=new J,I=new mt,x=new zi,l=new J;function y(L,H,G,N,P){if(g.copy(G.origin).applyMatrix4(L),E.copy(G.direction).transformDirection(L),I.copy(H),N){let O=new J().setFromMatrixColumn(P,0).length(),K=new J().setFromMatrixColumn(P,1).length(),U=new J().setFromMatrixColumn(P,2).length();I.min.x-=N/O,I.max.x+=N/O,I.min.y-=N/K,I.max.y+=N/K,I.min.z-=N/U,I.max.z+=N/U}return x.set(g,E),x.intersectBox(I,l)?l.applyMatrix4(L.clone().invert()).distanceTo(G.origin):1/0}function B(L,H,G){if(!A||!i())return!1;let N=t.getBoundingClientRect();v.set((L-N.left)/N.width*2-1,-((H-N.top)/N.height)*2+1),e.updateMatrixWorld(),d.setFromCamera(v,e);let P=d.ray,O=A.seat.distanceTo(P.origin),K=N.height/2/Math.tan(e.fov*Math.PI/360),U=Math.max(.05,(G?14:4)*O/K),q=y(A.inv,A.bb,P,U,A.mat);if(!Number.isFinite(q))return!1;for(let W of f)if(y(W.inv,W.bb,P,0,null)<q-.3)return!1;if(a()){let W=a(),V=P.origin.x-W.x,oe=P.origin.z-W.z,te=P.direction.x,se=P.direction.z,$=te*te+se*se,ee=2*(V*te+oe*se),Z=V*V+oe*oe-.6*.6,he=ee*ee-4*$*Z;if($>1e-9&&he>0){let fe=(-ee-Math.sqrt(he))/(2*$);if(fe>0&&fe<q-.3&&P.origin.y+P.direction.y*fe<W.top)return!1}}return!0}function C(){return{pos:A.seat.clone().add(p.set(0,h.eye,0)),yaw:e2(Math.atan2(-A.fwd.x,-A.fwd.z)+u()),pitch:h.pitch}}function M(){let L=p.set(-Math.sin(n.yaw),0,-Math.cos(n.yaw)),H=A.seat.clone().applyMatrix4(A.inv),G=L.clone().transformDirection(A.inv),N=new J;A.mat.decompose(new J,new oo,N);let P=1/0;for(let U of["x","z"])Math.abs(G[U])>1e-6&&(P=Math.min(P,((G[U]>0?A.bb.max[U]+t2/N[U]:A.bb.min[U]-t2/N[U])-H[U])/G[U]));let O=H.addScaledVector(G,P).applyMatrix4(A.mat).addScaledVector(L,.35),K=a();if(K){let U=O.x-K.x,q=O.z-K.z,W=Math.hypot(U,q);if(W<K.r+.2){let V=(K.r+.2)/Math.max(W,.001);O.x=K.x+U*V,O.z=K.z+q*V}}return O.y=Math.max(1.2,r(O.x,O.z)+1.8),{pos:O,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}function T(L,H,G){m={from:{pos:e.position.clone(),yaw:n.yaw,pitch:n.pitch},to:L,t:0,T:H,next:G,lift:G==="seated"?Math.min(3,e.position.distanceTo(L.pos)*.06):0}}function R(L){if(!A||c==="in"||c==="seated")return;let H=C(),G=e.position.distanceTo(H.pos);c="in",s(!0),T(H,L?0:Math.min(4.2,1.5+G/45),"seated"),L&&S(0)}function _(){c!=="seated"&&c!=="in"||(c="out",s(!1),T(M(),1,"free"))}function S(L){if(c!=="free"){if((c==="seated"||c==="in")&&o()&&_(),n.vel.set(0,0,0),m){m.t+=L;let H=m.T>0?_5(m.t/m.T):1,G=m.from,N=m.to;e.position.lerpVectors(G.pos,N.pos,H),e.position.y+=m.lift*Math.sin(Math.PI*H),n.yaw=G.yaw+e2(N.yaw-G.yaw)*H,n.pitch=G.pitch+(N.pitch-G.pitch)*H,n.lookX=n.lookY=0,e.rotation.set(n.pitch,n.yaw,0,"YXZ"),H>=1&&(c=m.next,m=null);return}c==="seated"&&(e.position.copy(C().pos),n.pitch=Math.max(-.2,Math.min(.55,n.pitch)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let Q=null,k=0,D=0,F=!1;t.addEventListener("pointerdown",L=>{L.isPrimary&&L.button===0&&(Q={id:L.pointerId,x:L.clientX,y:L.clientY,t:performance.now()})}),addEventListener("pointerup",L=>{let H=Q;if(Q=null,!H||L.pointerId!==H.id)return;let G=L.pointerType!=="mouse",N=G?12:6;Math.hypot(L.clientX-H.x,L.clientY-H.y)>N||performance.now()-H.t>600||c==="free"&&B(L.clientX,L.clientY,G)&&R(!1)}),t.addEventListener("pointermove",L=>{if(L.pointerType!=="mouse"||L.buttons){F&&z(!1);return}let H=L.clientX,G=L.clientY,N=()=>{k=performance.now(),z(c==="free"&&B(H,G,!1))};clearTimeout(D),performance.now()-k>60?N():D=setTimeout(N,60)}),t.addEventListener("pointerleave",()=>z(!1));function z(L){L!==F&&(F=L,document.body.classList.toggle("over-bench",L))}return{addBench:w,addOccluder:b,tick:S,sit:R,stand:_,holds:()=>c!=="free",release(){c!=="free"&&(c="free",m=null,s(!1))},get state(){return c},get info(){return A&&{seat:A.seat.toArray(),fwd:A.fwd.toArray(),ground:r(A.seat.x,A.seat.z)}},LOOK:h}}function n2(e,t){let n=e.matrixWorld.clone().invert(),o=new Ze,r=ji(n),a=new uo,s=new mt,i=new J,h=new J,u=[],A=new WeakMap;function f(p){if(!p.isPerspectiveCamera||p.isArrayCamera||!e.visible)return 0;p.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,p.matrixWorld),i.setFromMatrixPosition(o);let w=i.z>t.z[1]?1:i.z<t.z[0]?-1:0;if(!w||i.y<.2||i.y>3.2)return 0;let b=t.z[w>0?1:0];if(Math.abs(i.z-b)>5)return 0;o.multiply(p.projectionMatrixInverse);for(let g=0;g<4;g++)if(h.set(g&1?1:-1,g&2?1:-1,-1).applyMatrix4(o),(h.z-b)*w<.1||(h.sub(i),h.z*w>=0)||(h.multiplyScalar((b-.4*w-i.z)/h.z).add(i),!(h.x>t.x[0]+.6&&h.x<t.x[1]-.6&&h.y>-.35&&h.y<3.3)))return 0;return w}function c(p){p?.visible&&(p.visible=!1,u.push(p))}function m(p,w){if(!p.visible||p.castShadow||!p.geometry.boundingBox)return;let b=A.get(p);b||(p.updateWorldMatrix(!0,!1),b=p.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,p.matrixWorld)),A.set(p,b)),(w>0?b.max.z<t.z[1]-1.5:b.min.z>t.z[0]+1.5)&&c(p)}function d(p,w,b,g,E){let I=f(p);if(I){if(c(w),E){o.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse).multiply(e.matrixWorld),a.setFromProjectionMatrix(o);let x=t.z[I>0?1:0],l=(y,B)=>{!y.visible||!y.geometry.boundingBox||(s.copy(r.local(y,B)),I>0?s.min.z=Math.max(s.min.z,x-.45):s.max.z=Math.min(s.max.z,x+.45),(s.isEmpty()||!a.intersectsBox(s))&&r.omit(y))};for(let{mesh:y,drift:B}of E)l(y,B);for(let y of b)l(y.mesh,1.05);for(let y of g)for(let B of y.meshes)l(B,1.05);return}for(let x of b)m(x.mesh,I);for(let x of g)for(let l of x.meshes)m(l,I)}}function v(){for(r.end();u.length;)u.pop().visible=!0}return{covered:f,begin:d,end:v}}var z5="6.0.21",L5="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function r2(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var l2=typeof window>"u";function F5(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),r=n?parseInt(n[1],10):void 0,a=o?parseInt(o[1],10):void 0;return r!==void 0&&a!==void 0?r>=7&&a>r?a:r:r??a}var pr=(()=>{if(l2)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),r=t==="iPad"||t==="MacIntel"&&n>0,a=/android/i.test(e),s=F5(e,o||r);return{isIpad:r,isMobile:a||o||r,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:s}})(),a2=34962;function H5(e,t,n){if(!n)return[t];let o="801621810",r="8016218135",a="80162181161",s=pr?.isIpad?[["a7",a,12],["a8",r,15],["a8x",r,15],["a9",r,15],["a9x",r,15],["a10",r,15],["a10x",r,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",a,12],["a8",r,12],["a9",r,15],["a10",r,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(pr?.iOSVersion!==void 0&&pr.iOSVersion>=14)){let i=O5(e);if(i==="80162181255")s=s.filter(([,,h])=>h>=14);else{let h=s.filter(([,u])=>u===i);h.length&&(s=h)}}return s=G5(s,pr?.iOSVersion,!!pr?.isIpad),s.map(([i])=>`apple ${i} gpu`)}var N5=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function P5(e,t){let n=N5.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function G5(e,t,n){if(!t)return e;let o=P5(t,n);return o?e.filter(([r])=>{if(r.startsWith("m"))return!0;let a=/^a(\d+)/.exec(r);return a?parseInt(a[1],10)>=o:!0}):e}function O5(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let r=e.createBuffer();e.bindBuffer(a2,r),e.bufferData(a2,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let a=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(a,3,5126,!1,0,0),e.enableVertexAttribArray(a),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let s=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,s),e.deleteProgram(o),e.deleteBuffer(r),s.join("")}function W5(e,t,n){return t==="apple gpu"?H5(e,t,n):[t]}function gi(e){"@babel/helpers - typeof";return gi=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},gi(e)}function U5(e,t){if(gi(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(gi(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function q5(e){var t=U5(e,"string");return gi(t)=="symbol"?t:t+""}function V5(e,t,n){return(t=q5(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var s2=class extends Error{constructor(...e){super(...e),V5(this,"name","OutdatedBenchmarksError")}};function K5(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var xf=[],i2=[];function Y5(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,r=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(r-1);)o--,r--;let a=0;for(;a<o&&e.charCodeAt(a)===t.charCodeAt(a);)a++;if(o-=a,r-=a,o===0)return r;let s,i=0,h,u,A=0,f=0;for(;A<o;)i2[A]=e.charCodeAt(a+A),xf[A]=++A;for(;f<r;)for(s=t.charCodeAt(a+f),h=f++,i=f,A=0;A<o;A++)u=s===i2[A]?h:h+1,h=xf[A],i=xf[A]=h>i?u>i?i+1:u:u>h?h+1:u;return i}function j5(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function J5(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function X5(e){return e!=null}var f2=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:r=!1,benchmarksURL:a=`https://unpkg.com/@pmndrs/detect-gpu@${z5}/dist/benchmarks`}={})=>{let s={},i=!1;if(l2)return{tier:0,type:"SSR"};let{isIpad:h=!!pr?.isIpad,isMobile:u=!!pr?.isMobile,screenSize:A=window.screen,loadBenchmarks:f=async x=>{let[l,...y]=await fetch(`${a}/${x}`).then(B=>B.json());if(parseInt(l.split(".")[0],10)<4)throw new s2("Detect GPU benchmark data is out of date. Please update to version 4x");return y}}=n,{renderer:c}=n,m=x=>{let l=u?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let y of l)if(x.includes(y))return y};async function d(x){let l=m(x);if(!l)return;let y=`${u?"m":"d"}-${l}${h?"-ipad":""}.json`,B=s[y]=s[y]??f(y),C;try{C=await B}catch(G){if(G instanceof s2)throw G;i=!0;return}let M=K5(x),T=C.filter(([,G])=>G===M);T.length||(T=C.filter(([G])=>G.includes(x)));let R=T.length;if(R===0)return;let _=j5(x),[S,,,,Q]=R>1?T.map(G=>[G,Y5(_,G[2])]).sort(([,G],[,N])=>G-N)[0][0]:T[0],k=Number.MAX_VALUE,D,{devicePixelRatio:F}=window,z=A.width*F*A.height*F;for(let G of Q){let[N,P]=G,O=N*P,K=Math.abs(z-O);K<k&&(k=K,D=G)}if(!D)return;let[,,L,H]=D;return[k,L,S,H]}let v=(x,l,y,B,C)=>({device:C,fps:B,gpu:y,isMobile:u,tier:x,type:l}),p,w="";if(c)c=r2(c),p=[c];else{let x=o||J5(pr?.isSafari12,r);if(!x)return v(0,"WEBGL_UNSUPPORTED");let l=pr?.isFirefox?null:x.getExtension("WEBGL_debug_renderer_info");if(c=l?x.getParameter(l.UNMASKED_RENDERER_WEBGL):x.getParameter(x.RENDERER),!c)return v(1,"FALLBACK");w=c,c=r2(c),p=W5(x,c,u)}if(!u&&c==="apple gpu")return v(c2(60,t),"BENCHMARK","apple m-series",60);let b=(await Promise.all(p.map(d))).filter(X5).sort(([x=Number.MAX_VALUE,l],[y=Number.MAX_VALUE,B])=>x===y?l-B:x-y);if(!b.length){let x=c.replace(/,/g,""),l=L5.find(y=>x.includes(y));return l?v(0,"BLOCKLISTED",l):i?v(1,"BENCHMARK_FETCH_FAILED",`${c} (${w})`):v(1,"FALLBACK",`${c} (${w})`)}let[,g,E,I]=b[0];return g===-1?v(0,"BLOCKLISTED",E,g,I):v(c2(g,u?e:t),"BENCHMARK",E,g,I)};function c2(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var yf=5e4,A2=e=>e.isInterleavedBufferAttribute?e.data:e,wf=e=>{let t=e.getWorldScale(new J);return Math.max(t.x,t.y,t.z)||1};function u2(e,t){let n=new Set;for(let r of t){for(let a of Object.values(r.geometry.attributes))n.add(A2(a));r.geometry.index&&n.add(r.geometry.index)}let o=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(a=>n.has(A2(a)))&&o.push(r)}),o}function d2(e,t,{workerUrl:n,ratio:o=.2,error:r=.03,far:a=null,farOnly:s=[],keep:i=new Set}){return new Promise((h,u)=>{let A;try{A=new Worker(n,{type:"module"})}catch(p){u(p);return}let f=[],c=performance.now(),m=0,d=(p,w,b,g)=>{let E=p.geometry,I=E.index,x=E.attributes.position;if(!I||!I.array||!x||E.groups.length)return;let l=x.count,y=new Float32Array(l*3);for(let C=0;C<l;C++)y[C*3]=x.getX(C),y[C*3+1]=x.getY(C),y[C*3+2]=x.getZ(C);let B=new Uint32Array(I.array);f.push({id:m,o:p,level:w,before:B.length/3,n:l}),A.postMessage({id:m++,index:B,positions:y,target:Math.max(3,Math.floor(B.length*b/3)*3),error:g/wf(p),lock:w==="near"},[B.buffer,y.buffer])};for(let p of e)d(p,"near",p.userData.lightenRatio||o,p.userData.lightenError||r),a&&d(p,"far",a.ratio,a.error);if(a)for(let p of s)d(p,"far",a.ratio,a.error);if(!f.length){A.terminate(),h([]);return}let v=new Map;A.onerror=p=>{A.terminate(),u(p.error||new Error(p.message))},A.onmessage=({data:{id:p,index:w}})=>{if(v.set(p,w),v.size<f.length)return;A.terminate();for(let E of t)E.geometry.dispose();let b=new Map;for(let E of f){let I=v.get(E.id),x=new Fe(E.n<=65536?new Uint16Array(I):I,1),l=E.o.userData.lod||(E.o.userData.lod={near:E.o.geometry.index,far:null,on:"near"});E.level==="near"?(E.o.geometry.setIndex(x),l.near=x):l.far=x;let y=b.get(E.o)||b.set(E.o,[E.o.name,E.before,E.before,E.before]).get(E.o);y[E.level==="near"?2:3]=I.length/3}for(let E of t)i.has(E.geometry)||Na(E,new Set);let g=[...b.values()];g.forEach(E=>E.push(Math.round(performance.now()-c))),h(g)}})}function h2(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,r=new Float32Array(o*3);for(let a=0;a<o;a++)r[a*3]=n.getX(a),r[a*3+1]=n.getY(a),r[a*3+2]=n.getZ(a);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n:o,scale:wf(t)}})}function m2(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:r=null}){return new Promise((a,s)=>{let i;try{i=new Worker(t,{type:"module"})}catch(c){s(c);return}let h=performance.now(),u=new Map,A=[];for(let c of e)if(c.before=c.index.length/3,A.push({j:c,ratio:n,error:o}),r)for(let m of r.errors)A.push({j:c,ratio:0,error:m,fine:!0});let f=A.length;if(!f){i.terminate(),a([]);return}i.onerror=c=>{i.terminate(),s(c.error||new Error(c.message))},i.onmessage=({data:{id:c,index:m}})=>{let{j:d,error:v,fine:p}=A[c],w=new Fe(d.n<=65536?new Uint16Array(m):m,1),b=u.get(d)||u.set(d,[d.o.name,d.before,0]).get(d),g=d.o.userData.lod||(d.o.userData.lod={near:d.o.geometry.index,far:null,on:"near"});if(p?((b.fine||={})[v]=m.length/3,m.length<g.near.count/2&&((g.fine||=[]).push({error:v,index:w}),g.fine.sort((E,I)=>E.error-I.error))):(g.far=w,b[2]=m.length/3),--f===0){if(i.terminate(),r)for(let{o:I}of e){let{near:x,fine:l}=I.userData.lod;l&&Z5(I,r.moving.includes(I)?l.at(-1).index:x)}let E=[...u.values()];E.forEach(I=>I.push(Math.round(performance.now()-h))),a(E)}},A.forEach(({j:c,ratio:m,error:d},v)=>{let p=A[v+1]?.j!==c,w=p?c.index:c.index.slice(),b=p?c.positions:c.positions.slice();i.postMessage({id:v,index:w,positions:b,target:Math.max(3,Math.floor(c.before*m)*3),error:d/c.scale,lock:!1},[w.buffer,b.buffer]),p&&(c.index=c.positions=null)})})}var $5=e=>{let t=e.getWorldScale(new J),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function Ef(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,r=a=>{let s=new Float32Array(o*a.itemSize);for(let i=0,h=0;i<o;i++)for(let u=0;u<a.itemSize;u++)s[h++]=a.getComponent(i,u);return s};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:r(n.attributes.position),scale:wf(t),stretch:$5(t),attributes:Object.keys(n.attributes).filter(a=>a!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(a)).map(a=>({name:a,size:n.attributes[a].itemSize,array:r(n.attributes[a])}))}})}function bf(e,t=3e3,n=()=>!1){let o=new Map,r=[];return e.traverse(a=>{a.isMesh&&o.set(a.geometry,(o.get(a.geometry)||0)+1)}),e.traverse(a=>{let s=a.geometry;!a.isMesh||!a.frustumCulled||/grass/.test(a.name)||a.isSkinnedMesh||a.isInstancedMesh||a.isBatchedMesh||s.isInstancedBufferGeometry||Array.isArray(a.material)||!s.index||(a.userData.lod?.near||s.index).count<t*3||s.groups.length||s.morphAttributes.position||s.drawRange.start||s.drawRange.count!==1/0||a.onBeforeRender!==_a.prototype.onBeforeRender||o.get(s)>1||s.userData.dynamic||a.userData.dynamic||a.userData.lod?.fine||Object.values(s.attributes).some(i=>i.isInstancedBufferAttribute||i.usage===Da)||n(a)||r.push(a)}),r}function p2(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((r,a)=>{if(!e.length){r([]);return}let s;try{s=new Worker(t,{type:"module"})}catch(f){a(f);return}let i=[],h=performance.now(),u=0,A=()=>{let{o:f,index:c,positions:m,attributes:d,scale:v,stretch:p}=e[u];s.postMessage({mesh:{index:c,positions:m,attributes:d,scale:v,stretch:p,errors:n,keep:f.userData.keepThin??.5}})};s.onerror=f=>{s.terminate(),a(f.error||new Error(f.message))},s.onmessage=({data:f})=>{let c=e[u],m=c.o.userData.lod||={near:c.o.geometry.index,far:null,on:"near"},d=m.near.count,v=[c.o.name,c.index.length/3,d/3];f.forEach((p,w)=>{p.length>d/1.5||(d=p.length,v.push(d/3),(m.fine||=[]).push({error:n[w],index:new Fe(c.n<=65536?new Uint16Array(p):p,1)}))}),i.push(v),o(c),c.index=c.positions=c.attributes=null,++u<e.length?A():(s.terminate(),i.ms=Math.round(performance.now()-h),r(i))},A()})}function Z5(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function ma({at:e=80,back:t=65}){let n=[],o=new J,r=new J;function a(c){c.geometry.boundingSphere||c.geometry.computeBoundingSphere(),n.push(c)}let s=!1;function i(c){s=!1;for(let m of n){let d=m.userData.lod;if(!d||!d.far)continue;o.copy(m.geometry.boundingSphere.center).applyMatrix4(m.matrixWorld),m.getWorldScale(r);let v=o.distanceTo(c.position)-m.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);d.on==="near"&&v>e?(m.geometry.setIndex(d.far),d.on="far",s=!0):d.on==="far"&&v<t&&(m.geometry.setIndex(d.near),d.on="near",s=!0)}}function h(c){return i(c),s}function u(){for(let c of n){let m=c.userData.lod;m&&m.far&&m.on==="near"&&c.geometry.setIndex(m.far)}}function A(){for(let c of n){let m=c.userData.lod;if(m&&m.far&&m.on==="near"){let d=m.drawn||m.near;c.geometry.index!==d&&c.geometry.setIndex(d)}}}function f(c,m,d=1/3){for(let v of n){let p=v.userData.lod;if(!p.fine)continue;o.copy(v.geometry.boundingSphere.center).applyMatrix4(v.matrixWorld),v.getWorldScale(r);let w=o.distanceTo(c.position)-v.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),b=p.on==="far"?p.far:p.near;for(let{error:g,index:E}of p.fine)E.count<b.count&&w>(p.drawn===E?.9:1)*g*m/d&&(b=E);p.drawn=b,v.geometry.index!==b&&v.geometry.setIndex(b)}}return{add:a,update:h,meshes:n,mirror:u,main:A,eye:f}}var yr=typeof WebAssembly=="object"&&ql.supported,Ba=yr?ql:Go;yr||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var Wn="v713",bn="v399",k2,ey=new Promise(e=>{k2=e}),ut=new URLSearchParams(location.search).has("dev");ut&&document.body.classList.add("dev");var T2=Promise.resolve(uh).then(Y1),$e=new URLSearchParams(location.search),Sa=matchMedia("(hover: none) and (pointer: coarse)").matches,lt={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0,treePrune:ll.includes($e.get("treeprune"))?$e.get("treeprune"):Fp};window.KNOBS=lt;lt.slim=t1;var je=(()=>{try{return new TA({powerPreference:Sa?"high-performance":"default",antialias:$e.has("aa"),preserveDrawingBuffer:$e.has("capture")})}catch(e){throw dr("This browser could not start WebGL 2 for the island."),e}})(),{WORLD_URL:D2,GLB_URL:_2,GLB_ABS:kf,GLB_BYTES:x2,MEADOW_URL:ty,MEADOW_ABS:z2,MEADOW_SOURCE:Of,MEADOW_REST_URL:oy,MEADOW_REST_ABS:L2}=g1($e,ut,Sa&&yr);window.WORLD_URL=D2;YA(je,{size:Sa?512:1024});var Ql=Zp({onReport:ph,onEnd:()=>{In.readyAt||(In.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),Fc?1800:300)}}),ny=performance.now(),F2=(async()=>{let e=Fc?await gh(kf,Wn,x2):null;return Xi({url:_2,abs:kf,blob:e,size:x2,cache:!D2&&!ut&&!e?"background":!1},(t,n)=>so({type:"progress",loaded:t,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),dr("The island could not load."),null));pm(je);je.shadowMap.enabled=!0;je.shadowMap.type=rA;var vr=!Sa&&!$e.get("tier")&&!$e.has("capture")?await f2({glContext:je.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,Wf=!!(vr&&vr.type==="BENCHMARK"&&vr.tier<=1),ry=Wf||!yr;yr||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");vr&&console.info(`gpu: ${vr.gpu||"?"} rank ${vr.tier} (${vr.type})${vr.fps?" (~"+vr.fps+" fps in the table)":""}${Wf?" - the light tier":""}`);var H2=!1,Sn=xp({renderer:je,q:$e,touchFirst:Sa,dev:ut,knobs:lt,mirrorTarget:()=>Un&&Un.getRenderTarget(),onDprChange:()=>{H2&&cn.resize()},light:ry,hooks:{samples:e=>{let t=cn.samples;return cn.setSamples(e),t},kuwHalf:e=>{let t=cn.kuwaharaHalf;return cn.setKuwaharaHalf(e),t},bladeNear:e=>{let t=Ml.value;return Ml.value=e,Yl({near:e,far:Xf.value,from:Ci.value.x,to:Ci.value.y,feet:$f.value}),t}}}),Ue=Sn.memory,In=Sn.TIER;window.TIER=In;window.applyDpr=Sn.applyDpr;Object.assign(je.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});je.setDrawingBufferSize(innerWidth,innerHeight,Sn.fitDpr(Sn.dpr));addEventListener("resize",Sn.requestResize);je.toneMapping=uA;je.outputColorSpace=bo;document.getElementById("app").appendChild(je.domElement);var Ke=new za;$e.has("noorder")||nm(Ve,je,Ke);var Tf=null,zo=Zh(),ay=Wh(Ke,fn,lt,e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:Bi?.from(e.position)?Bi:null},()=>zf,zo,e=>lt.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>Tf?.from(e.position)?Tf:null);Ke.background=new it("#8b95ab");Ke.fog=new DA("#98a0b2",900,3400);var N2={value:null},kl={value:new J(.84,.242,.485).normalize()},Uf={value:1},Ia=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+Wn)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);let t=await e.arrayBuffer(),o=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o)).replace(/\0+$/,"")),a=(h,u)=>{let A=new Int16Array(t,u,h.count),f=new Float32Array(h.count);for(let c=0;c<h.count;c++)f[c]=A[c]/r.scale;return{N:h.N,x0:h.x0,z0:h.z0,cw:h.cw,ch:h.ch,h:f}},s=4+o,i=s+r.island.count*2;return{island:a(r.island,s),ground:a(r.ground,i),profile:r.profile}}).catch(e=>{throw dr("The island could not load."),e});Tf=sm(Ia.island);var Ea={...Ia.profile,originalGround:Ia.ground},wo=bd?Sd(Ia.island,.02,{trunk:fa.trunk_base_world}):null,P2=Ea.offsets[xe.nodes.house],Ye={state:"idle",pending:!1,door:null,load:()=>{}},eo={value:1};for(let e of Object.values(Lc.views))for(let t of["eye","target"])e[t][1]+=P2;var ba=[],Tl={value:new jn().load("./interior-warm.webp?v="+bn)};Ue&&(Tl.value.userData.halved=!0);ba.push(Tl.value);Tl.value.colorSpace=bo;var Ri=$e.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,sy=!Ue&&(!Ri||ut||$e.has("capture")),xr=Z1({scene:Ke,build:bn,phone:Ue&&!(ut&&$e.get("phonesky")==="0"),visibleSun:kl,visibleSunOn:Uf,billow:sy,still:Ri,halve:e=>{Ue?Ji(e,1024):ut&&$e.get("sky")==="half"&&Ji(e,1024)}});ba.push(xr.panoTex);xr.billowTex&&ba.push(xr.billowTex);N2.value=xr.panoTex;window.SKY=xr;var G2=Yp({canvas:je.domElement}),{camera:Pe,controls:qf,heroFov:O2,HORIZON:iy,applyHorizon:W2,LOOKAT:Vf,setCamMode:U2,restoreHero:Kf,restoreDefault:q2}=G2,Yf=e=>(...t)=>(Ca.release(),e(...t));window.LOOKAT=Yf(Vf);window.restoreHero=Yf(Kf);window.restoreDefault=Yf(q2);var{COLLIDE:So,groundY:co,registerBox:y2,registerLine:cy,buildGroundGrid:ly,collideCamera:V2}=gp({camera:Pe,grid:Ia.island}),Cl=Rm({groundY:co});window.COLLIDE=So;window.groundY=co;var Cn=vp({camera:Pe,controls:qf,groundY:co,locked:()=>Ye.pending,canvas:je.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),turnEl:document.getElementById("turn"),collideCamera:e=>{Ca.holds()||V2(e)},fov0:O2(innerWidth/innerHeight),touchFirst:Sa,onHeroKey:()=>{Ca.release(),Kf()}});G2.bindFly(Cn);var{FLY:Mn,MOVE:Df,fly:K2,walk:Y2}=Cn;await new Promise(e=>setTimeout(e,0));var bs=wu({scene:Ke,camera:Pe,groundY:co,still:Ri,lightTier:Ue});window.LIFE=bs;await new Promise(e=>setTimeout(e,0));var Sl=Iu({scene:Ke,camera:Pe,groundY:co,obstacles:So,still:Ri,visitsAllowed:()=>!window.HOUSE_WALK?.walking&&!lo?.busy&&Ql.state==="done"});window.SONGBIRD=Sl;window.MOVE=Df;var Ca=o2({camera:Pe,canvas:je.domElement,FLY:Mn,groundY:co,trunk:()=>So.trunk,moving:()=>Cn.KEYS.w||Cn.KEYS.a||Cn.KEYS.s||Cn.KEYS.d||!!(Df.f||Df.r),enabled:()=>Ql.state==="done"&&Mn.on&&!Ye.pending,onChange:e=>document.body.classList.toggle("seated",e)});ut&&(window.OPENING=Ql,window.SEAT=Ca);var ga=[],bi=[],Xo=[],_f,zf=[],Bi=null,hl=null,va=ma({at:38,back:32}),wl=ma({at:54,back:51}),Lf=ma(Ue?{at:45,back:40}:{at:90,back:80}),On=Ue&&yr&&!$e.has("fulldetail")?[]:null,vi=Ue&&yr&&!$e.has("fulldetail"),xa=!Ue&&yr&&!(ut&&$e.get("mirrorlod")==="0")?[]:null,fy=[.003,.01],Ff=xa?ma({at:1/0,back:-1/0}):null,jf=Ue&&!$e.has("fullmeadow"),wn=[],Un=null,Ii=null,j2=hc(2.45,Ea),{WIND:fo,Wind:Ss,Grass:Eo,Cloth:bt}=$p({islandTop:j2,clothWorkerUrl:new URL("./cloth-worker.js?v="+Wn,import.meta.url).href,syncCloth:$e.has("syncCloth"),field:Ue?[96,48]:[160,80]}),Jf=Eu({scene:Ke,camera:Pe,wind:fo,still:Ri});Ue&&wn.push(Jf.mesh);window.SMOKE=Jf;var J2=Lp({wind:()=>Ss,collide:So,treeDrop:Ea.offsets[xe.nodes.tree],names:xe.substrings,build:bn});await J2.ready();var{Tree:_t,TREE_VOLUME:ml,CROWN:ya,LEAF_CUTOUT:Bf,LEAF_SHAPE_DECL:If,BARK_DECL:Ay,BARK_SHAPE:uy,BARK_GIRTH:dy,LEAF_SHAPE:w2,bleedLeafAtlas:E2,judgeTwigs:hy}=J2,my=fetch("./tree-prune.bin?v="+bn).then(e=>e.ok?e.arrayBuffer():null).then(e=>e?Hp(e):null).catch(e=>(console.warn("tree-prune.bin did not load; the crown keeps its pasted shoots",e),null)),b2={value:new it(.269,.1863,.1262)},Cs=null,En=um(Ue?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),Xf={value:Ue?.06:.25},Ci={value:new ze(Ue?6:5,Ue?60:38)},Ml={value:Ue?.24:1},X2={value:Ue?2.04:1e3},$f={value:Ue?.3:0};Yl({near:Ml.value,far:Xf.value,from:Ci.value.x,to:Ci.value.y,feet:$f.value});var El=Ue?dm({near:.6,far:.3,from:40,to:90}):null,gr=Ue?ma({at:80,back:65}):null,bl=Ue?ma({at:1/0,back:-1/0}):null,xi=null;window.CROWN=ya;var Fr={level:{value:.02}};kh(T2,Fr.level);var pl=new mt,Lt=kl,Bt={map:{value:null},matrix:{value:new Ze},size:{value:new ze(2048,2048)},on:{value:0},lite:{value:Ue&&!$e.has("fulldetail")&&!(ut&&$e.get("shlite")==="0")?1:0}},$2={value:0},Rl={value:1},Zf={value:Ue?.35:.25},Si={c:{value:new J},h:{value:new J(1,1,1)}},eA=Mm(je,Si,{pairs:Ue?7:10,reach:Ue?4.2:5.4,points:Ue,sync:$e.has("capture")});$e.get("sward")==="0"&&(Ht.on=!1);var yi=null;ut&&(window.SWARD_AT=eA);var Bn={c:{value:new vt(0,0,1,0)},half:{value:new ze(0,0)},hc:{value:new vt(0,0,1,0)},hh:{value:new ze(0,0)}};function py(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],r=e.x+1.75,a=e.z+4.387,s=r*n[0]+a*n[1],i=r*o[0]+a*o[1],h=t.max.y-t.min.y,u=Math.min(1,Math.max(0,(e.y-t.min.y)/h)),A=(g,E,I)=>{let x=Math.min(1,Math.max(0,(I-g)/(E-g)));return x*x*(3-2*x)},f=s/6.87,c=i/4.63,m=g=>Math.min(1.2,Math.max(-1.2,g)),d=-.16*(1-f*f)*A(.45,1,u)+.045*Math.sin(f*5.1+1.3)*A(.4,.62,u),v=.055*u*(.6+.4*Math.sin(f*2.3+.7))*m(c),p=.04*u*(.6+.4*Math.sin(c*2.9+2.1))*m(f),w=o[0]*v+n[0]*p+.018*Math.sin(e.y*1.7+s*.9)*u,b=o[1]*v+n[1]*p+.018*Math.sin(e.y*1.3+i*1.1)*u;return new J(w,d,b)}var gy={value:Dr.points.slice(0,-1).map((e,t)=>new vt(...e,...Dr.points[t+1]))},vy=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${$s}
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
  const float ISLAND_TOP = ${j2.toFixed(2)};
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
`,B2=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW;
`,xy=`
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
  #endif`,yy="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function pa(e,t,n=!1,o=[1,1,1],r=!1,a=!1,s=!1,i=null){let[h,u,A]=o.map(f=>f.toFixed(4));t==="tree"&&i&&(e.defines=Object.assign(e.defines||{},{[i.__define]:""})),e.onBeforeCompile=f=>{if((t==="blade"||t==="tree")&&(f.uniforms.uGardenBrush=ho()),f.uniforms.uWt=fo.t,t==="blade"&&(f.uniforms.uWindMean=fo.spd,f.uniforms.uGustDir=fo.gust,f.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+f.vertexShader),t==="tree"&&i)for(let[c,m]of Object.entries(i))c!=="__define"&&(f.uniforms[c]=m);f.uniforms.uMirror=$2,f.uniforms.uLod=Rl,f.uniforms.uLodFar=Xf,f.uniforms.uLodNear=Ml,f.uniforms.uLodFeet=$f,f.uniforms.uLodRamp=Ci,f.uniforms.uWidenMax=X2,f.uniforms.uMirrorKeep=Zf,f.uniforms.uMirrorScale=o1,f.uniforms.uStepC=Bn.c,f.uniforms.uStepHalf=Bn.half,f.uniforms.uHouseC=Bn.hc,f.uniforms.uHouseHalf=Bn.hh,wo&&(t==="blade"||t==="petal")&&(Object.assign(f.uniforms,wo.uniforms),f.vertexShader=Tr+ir+f.vertexShader,f.fragmentShader=Tr+ir+f.fragmentShader),t==="tree"&&(f.vertexShader=f.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(f.vertexShader=Xu+f.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(f.vertexShader=Cu+f.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*branchRotation(_bmeta,.55)*branchRotation(_smeta,.85)*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(f.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+f.vertexShader),t==="petal"&&n&&(f.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+f.vertexShader),t==="petal"&&a&&(f.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+f.fragmentShader.replace("#include <map_fragment>",""),f.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+f.vertexShader,f.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+f.vertexShader),t==="blade"&&r&&(f.vertexShader=`#define HAS_PHASE
#ifndef SWARD
attribute float _phase;
#endif
`+f.vertexShader),t==="blade"&&a&&s?(f.vertexShader=`#define HAS_ROOT
#define ROOT_REL
#ifndef SWARD
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#endif
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+f.vertexShader,f.uniforms.uRootC=Si.c,f.uniforms.uRootH=Si.h,f.vertexShader=f.vertexShader.replace("attribute float _height;",`#ifndef SWARD
attribute vec4 _height4;
#endif
#define _height (_height4.x)`).replace("#include <color_vertex>",`#ifdef SWARD
 swardPoint();
 vColor = swTint;
#else
#include <color_vertex>
#endif`),f.vertexShader=`#define SWARD_SCALE vec3(${h}, ${u}, ${A})
`+Cm+f.vertexShader,f.uniforms.uSward=Ht.uniform):t==="blade"&&a&&(f.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+f.vertexShader),f.uniforms.uGrassLean=Eo.uLean,f.uniforms.uGrassFlut=Eo.uFlut,f.uniforms.uGrassTex=Eo.uTex,f.uniforms.uGrassMin=Eo.uMin,f.uniforms.uGrassSize=Eo.uSize,f.uniforms.uTrunk=_t.uTrunk,f.uniforms.uBranch=_t.uBranch,f.uniforms.uTreeBase=_t.uBase,f.uniforms.uTreeH=_t.uHeight,f.uniforms.uFlutter=_t.uFlutter,f.uniforms.uTreeC=_t.uCentre,f.uniforms.uTreeW=_t.uWidth,f.uniforms.uLeafScale=En.uniforms.uLeafScale,f.uniforms.uShMatrix=Bt.matrix,f.uniforms.uShMap=Bt.map,f.uniforms.uShSize=Bt.size,f.uniforms.uShOn=Bt.on,f.uniforms.uShLite=Bt.lite,(t==="blade"||t==="petal")&&(Object.assign(f.uniforms,Cl.uniforms),f.vertexShader=`#define HAS_PART
`+Jc()+f.vertexShader),t==="blade"&&(f.uniforms.uBladeSun=Lt,f.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+B2+Zs+f.vertexShader,f.fragmentShader=B2+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+f.fragmentShader),t!=="tree"&&(f.uniforms.uRearEntry=gy,f.uniforms.uRearEntryBounds={value:new vt(Math.min(...Dr.points.map(c=>c[0]))-.6,Math.min(...Dr.points.map(c=>c[1]))-.6,Math.max(...Dr.points.map(c=>c[0]))+.6,Math.max(...Dr.points.map(c=>c[1]))+.6)},f.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="petal"&&wo?`
        #ifdef LOOK_GROUND
        vec2 rootDelta=vEntryRest-uTreeFoot;
        if(dot(rootDelta,rootDelta)<2.62) discard;
        if(groundMask(vEntryRest).r>.004 && footTraffic(vEntryRest).g>.128) discard;
        #endif
        #ifdef LOOK_LAWN


        if(fract(sin(dot(floor(vEntryRest*8.),vec2(12.99,78.23)))*43758.55) < .64*smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest))) discard;
        #endif
        `:""}
        ${t==="petal"?`${w1}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),f.fragmentShader=yo+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${xy}
         ${yy}
         `:""} {
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); }`)),f.vertexShader=vy+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${Kl[0].toFixed(1)}, ${Kl[1].toFixed(1)}, lodDist)), uLod);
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
                 ${Sm}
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
      }`)},(t==="blade"||t==="petal"&&a)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}function wy(e,t,n){let o=e.geometry,r=o.attributes._height,a=o.attributes.position;if(r&&!o.userData.bladeRestBaked){let i=e.matrixWorld.elements,h=a.count,u=[];for(let v=0;v<8;v++){let p=t[v],w=t[v+1];u.push(p&&w?[p[0],p[1],w[0],w[1]]:[0,0,0,0])}let A=(v,p,w)=>{let b=Math.min(Math.max((w-v)/(p-v),0),1);return b*b*(3-2*b)},f=1/n.y,c=performance.now(),m=a.array,d=r.array;for(let v=0;v<h;v++){let p=m[v*3],w=m[v*3+1],b=m[v*3+2],g=i[0]*p+i[4]*w+i[8]*b+i[12],E=i[2]*p+i[6]*w+i[10]*b+i[14],I=Math.min(Math.max(d[v],0),1),x=1e3;for(let[Q,k,D,F]of u){let z=D-Q,L=F-k,H=Math.min(Math.max(((g-Q)*z+(E-k)*L)/Math.max(z*z+L*L,1e-5),0),1),G=g-(Q+H*z),N=E-(k+H*L);x=Math.min(x,Math.hypot(G,N))}let l=1-A(.3,1.05,x),y=I*.72*.78*l;I*=1-.78*l;let B=g+1.75014,C=E+4.38657,M=B*.6436-C*.7654,T=-B*.7654-C*.6436,R=Math.max(Math.abs(M)-6.45,0),_=Math.max(Math.abs(T)-4.26,0),S=1-A(.25,2.4,Math.hypot(R,_));y+=I*.72*.43*S,I*=1-.43*S,m[v*3+1]=w-y*f,d[v]=I}a.needsUpdate=!0,r.needsUpdate=!0,o.userData.bladeRestBaked=!0,console.info(`blades: rest-pose corridor + foundation baked into ${h} verts in ${(performance.now()-c).toFixed(0)} ms`)}for(let i of["normal","uv","_flower_flex"])o.attributes[i]&&o.deleteAttribute(i);let s=o.attributes.color;if(s&&s.array instanceof Float32Array){let i=new Uint8Array(s.count*s.itemSize);for(let h=0;h<i.length;h++)i[h]=Math.round(Math.min(Math.max(s.array[h],0),1)*255);o.setAttribute("color",new Fe(i,s.itemSize,!0))}}function Ey(e){let t=e.geometry.userData.bladeChunks,n=e.geometry.index;if(!t||t.length<2||!n)return[e];let o=e.geometry,r=o.attributes.position,a=n.array,s=new J,i=t.map(u=>{let A=new ot;for(let[c,m]of Object.entries(o.attributes))A.setAttribute(c,m);A.setIndex(new Fe(a.subarray(u.start,u.start+u.count),1));let f=new mt;if(o.userData.meadowRepack&&u.min&&u.max)f.min.set(...u.min).divide(e.scale),f.max.set(...u.max).divide(e.scale);else for(let c=u.start;c<u.start+u.count;c++)f.expandByPoint(s.fromBufferAttribute(r,a[c]));return A.boundingBox=f,A.boundingSphere=f.getBoundingSphere(new Vt),A.userData=o.userData,A});e.geometry=i[0],o.setIndex(null);for(let u of Object.keys(o.attributes))o.deleteAttribute(u);let h=[e];for(let u=1;u<i.length;u++){let A=new Ie(i[u],e.material);A.name=e.name+"_c"+u,A.userData=e.userData,A.castShadow=e.castShadow,A.receiveShadow=e.receiveShadow,e.parent.add(A),A.position.copy(e.position),A.quaternion.copy(e.quaternion),A.scale.copy(e.scale),ga.push(A),h.push(A)}return console.info(`blades: split into ${i.length} frustum-culled chunks`),h}async function I2(e){let t=performance.now(),n=await hh(e,Jo);return ut&&(Je.bake=Je.bake||[]).push([e.name,Math.round(performance.now()-t)]),n}var Mi=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));Ba.useWorkers?.(Mi);var Hf=1,by=()=>{Hf++===0&&Ba.useWorkers?.(Mi);let e=!0;return()=>{e&&--Hf===0&&Ba.useWorkers?.(0),e=!1}},Z2=new MessageChannel,eg=[];Z2.port1.onmessage=()=>eg.shift()();var yn=()=>new Promise(e=>{eg.push(e),Z2.port2.postMessage(0)}),Nf=0,Jo=async e=>{performance.now()-Nf<4||(e&&so(e),await yn(),Nf=performance.now())},Je={t0:ny};if(ut){let e=(t,n,o)=>{let r=t[n];r&&(t[n]=function(...a){let s=performance.now();Je[o+"First"]||(Je[o+"First"]=s),Je[o+"N"]=(Je[o+"N"]||0)+1;let i=r.apply(this,a);return i&&i.then?i.then(h=>(Je[o+"Last"]=performance.now(),h)):i})};e(Ba,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var Bs=new qi().setMeshoptDecoder(Ba),wa=/island_world_phone/.test(_2)?new da().setWorkerLimit(Mi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(je):null;wa&&(Bs.setKTX2Loader(wa),wa.init());var Yt=$e.get("fish")!=="0"?Ju({scene:Ke,time:fo.t,light:e=>pn(e,Lt,Bt,eo)}):null;Yt&&Xo.push(Yt.group);var Pf=[],Cf=[],lo=null,Bl=await F2;F2=null;so({type:"stage",stage:"decoding"});Je.fetched=performance.now();var By=ut&&$e.has("meadowrest")&&!Of&&!jf,tg=()=>Promise.all([Xi({url:ty,abs:z2,cache:"background"},()=>{}),By?Xi({url:oy,abs:L2,cache:"background"},()=>{}):null]);async function C2([e,t],n){Je.meadowFetched=performance.now();let o={rest:t,twins:t?0:jf?Z0:65536,workerUrl:new URL("./meadow-worker.js?v="+Wn,import.meta.url).href,workers:n},r=Of?Bs:new qi().register(a=>o.plugin=new rl(a,o));try{let a=await r.parseAsync(e,"./");return o.plugin&&(Je.meadowDecode=Math.round(o.plugin.ms)),Je.meadowParsed=performance.now(),a}finally{o.rest=null}}var gl,Is=Bl&&tg();Is&&Is.catch(()=>{});Bl&&Bs.parse(Bl,"./",async e=>{Bl=null,Je.parsed=performance.now(),!Of&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!$e.has("interior")&&!navigator.connection?.saveData&&(gl=Is.then(l=>C2(l,1)),gl.catch(()=>{}),Is=null),await ey,so({type:"stage",stage:"building",frac:0}),await yn();let t=e.scene;e=null,Su(t,Ve,Ea);let n=t.getObjectByName(xe.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,r={},a=new Map;{let l=[];t.traverse(y=>{y.isMesh&&y.userData.lodOf!==void 0&&l.push(y)});for(let y of l){let B=a.get(y.userData.lodOf)||{};B[y.userData.lodLevel]=y.geometry.index,a.set(y.userData.lodOf,B),y.removeFromParent()}l.length&&console.info(`phone levels: ${a.size} meshes baked in the file - no simplifier`)}let s=l=>{let y=l;for(;y.parent;)y=y.parent;return y},i=async l=>{if(!l.isMesh)return;let y=l.geometry.userData&&l.geometry.userData.quant;if(y&&!l.geometry.userData.dequantized){l.geometry.userData.dequantized=!0;let U=performance.now();for(let[V,oe]of Object.entries(y)){let te=performance.now(),se=V==="POSITION"?"position":V==="TEXCOORD_0"?"uv":V.startsWith("TEXCOORD_")?"uv"+V.slice(9):V.toLowerCase(),$=l.geometry.attributes[se];if(!$)continue;let ee=$.isInterleavedBufferAttribute?$.data.array:$.array;if(!(ee instanceof Int16Array))continue;if(Sp.has(V)){l.geometry.setAttribute(se+"q",$),l.geometry.deleteAttribute(se),(l.geometry.userData.quantGpu=l.geometry.userData.quantGpu||{})[se]={c:oe.c.slice(),h:oe.h.slice()};continue}let Z=$.itemSize,he=$.count,fe=new Float32Array(he*Z),ue=$.isInterleavedBufferAttribute?$.data.stride:Z,ge=$.isInterleavedBufferAttribute?$.offset:0,me=oe.c,Ce=oe.h.map(ke=>ke/32767);for(let ke=0;ke<he;ke+=16384){ke&&await Jo();let Se=Math.min(he,ke+16384);for(let ce=ke,pe=ge+ke*ue;ce<Se;ce++,pe+=ue)for(let re=0;re<Z;re++){let ae=ee[pe+re];fe[ce*Z+re]=me[re]+Ce[re]*(ae<-32767?-32767:ae)}}l.geometry.setAttribute(se,new Fe(fe,Z)),ut&&(Je.dequantDetail=Je.dequantDetail||[]).push([l.name,V,+(performance.now()-te).toFixed(1),$.isInterleavedBufferAttribute?"IL":"BA"])}let q=l.material?.name;if(q===xe.materials.houseRoofBoards&&ad(l.geometry.attributes.position),q===xe.materials.houseRoofBoards&&(nh(l.geometry),oh(l.geometry)),(q===xe.materials.houseRoofBoards||q===xe.materials.houseRoofEdgeTrim||q?.startsWith(xe.prefixes.housePlaster))&&th(l.geometry.attributes.position),q?.startsWith(xe.prefixes.housePlaster)){let V=Ah(l.geometry);ut&&V&&(Je.posts=V),fh(l.geometry,Fe)}let W=performance.now();l.geometry.boundingBox=null,l.geometry.boundingSphere=null,l.geometry.attributes._tree_id||l.geometry.computeBoundingSphere(),ut&&(Je.dequant=Je.dequant||[]).push([l.name,Math.round(performance.now()-U),"sphere",Math.round(performance.now()-W)])}if(l.geometry.attributes._tree_id&&await Mp(l.geometry,s(l),Jo),l.name.startsWith(xe.prefixes.treeTable)){l.visible=!1;return}if(l.name.includes(xe.substrings.clothes)){let U=l.geometry.attributes.normal;if(U&&!(U.array instanceof Float32Array)){let q=new Float32Array(U.count*3);for(let W=0;W<U.count;W++)for(let V=0;V<3;V++)q[W*3+V]=U.getComponent(W,V);l.geometry.setAttribute("normal",new Fe(q,3))}}if(l.name.includes(xe.substrings.bench)){l.position.set(26.8,l.position.y,-2.3),l.updateWorldMatrix(!0,!1),l.geometry.dispose();let U=l.matrixWorld.elements,q=l.scale;l.geometry=ed(q,Ue,(W,V)=>co(U[0]*W/q.x+U[8]*V/q.z+U[12],U[2]*W/q.x+U[10]*V/q.z+U[14])-U[13])}l.name.includes(xe.substrings.clothes)&&Nh(l,co),l.material?.name===xe.materials.pier&&(l.geometry.dispose(),l.geometry=Fh(Ue)),l.material?.name===xe.materials.boat&&(l.geometry.dispose(),l.geometry=Rh(Ue));let B=l.material,C=B&&(B.emissiveMap||B.map)||null;C&&(C.colorSpace=bo,l.userData.uniformPlaster=!!B?.name?.startsWith(xe.prefixes.housePlaster),B?.name?.startsWith(xe.prefixes.housePart)&&(C.anisotropy=Math.min(8,je.capabilities.getMaxAnisotropy()))),ro.has("warp")&&B?.name?.startsWith(xe.prefixes.housePart)&&(l.userData.houseWarp=!0,l.updateWorldMatrix(!0,!1),l.geometry.boundingBox||l.geometry.computeBoundingBox(),pl.union(l.geometry.boundingBox.clone().applyMatrix4(l.matrixWorld))),l.geometry.attributes.color_1&&(l.geometry.setAttribute("color",l.geometry.attributes.color_1),l.geometry.deleteAttribute("color_1"));let M=!!l.geometry.attributes.color,T=!!B?.name?.includes(xe.substrings.bark),R=!!B?.name?.includes(xe.substrings.leaf),_=!!B?.name?.endsWith(xe.substrings.oil)&&(T||R);_&&R&&!ro.has("tree")&&(C=Mu());let S=R,Q=!S&&B&&B.name&&B.name.includes(xe.substrings.petal);if(l.name===xe.nodes.water){Ii=Cp({renderer:je,camera:Pe,scene:Ke,memoryTier:Ue,time:fo.t,shadow:Bt,boatWaterline:T2,sun:Lt,dev:ut&&$e.get("wdev")?$e.get("wdev").split(","):[],ground:wo,mirror:{MIRROR:$2,MIRROR_KEEP:Zf,LOD:Rl,knobs:lt,applyBladeLod:jl,skip:wn,leaf:En,holdFrame:()=>(Gf&1)===1,lods:gr||Ff}}),Un=Ii.mesh,bs.setRipples(Ii.ripples),l.visible=!1,l.userData.replaced=!0;return}let k=new ct({map:C,vertexColors:S||T?M:M&&!C,side:at,fog:!0});k.name=B?.name||"",B?.name===xe.materials.pier&&Hh(k,Fr.level),B?.name===xe.materials.housePaintRetint&&k.color.setRGB(.86,.82,.76),B?.userData.tint&&k.color.setRGB(...B.userData.tint),B?.name===xe.materials.houseRearDoor&&k.color.setRGB(4.5,2.9,1.9);let D=B?.name===xe.materials.housePaintRetint||B?.name===xe.materials.houseRearDoor;if((D||B?.name?.startsWith(xe.prefixes.houseWindow)&&l.geometry.attributes.position.count===4)&&(l.geometry.boundingBox||l.geometry.computeBoundingBox(),Ad(l.geometry.boundingBox,D)),B?.name===xe.materials.houseRearDoor){let U=l.geometry.attributes.uv;for(let q=0;q<U.count;q++)U.setX(q,1-U.getX(q));U.needsUpdate=!0}if(D&&gd(k,Jn[B.name===xe.materials.houseRearDoor?1:0]),(B?.name===xe.materials.boat||B?.name===xe.materials.rope)&&Dh(k,l,B.name===xe.materials.rope),!C&&!M&&B&&k.color.copy(B.emissive&&B.emissive.getHex()?B.emissive:B.color),(Q||S)&&(l.renderOrder=1),S&&(l.userData.treeCards=!0),T&&(l.userData.treeBark=!0),S&&(k.alphaTest=.5,k.transparent=!1,M||console.warn("tree cards: no COLOR_0 in the GLB - the per-card tint is missing (re-run scripts/export_web.sh)"),C||console.warn("tree cards: no atlas texture in the GLB")),B?.name?.startsWith(xe.prefixes.houseWindow)){l.geometry.boundingBox||l.geometry.computeBoundingBox();let U=q1(l.geometry.boundingBox);l.geometry.attributes.position.count>4&&(k.polygonOffset=!0,k.polygonOffsetFactor=1,k.polygonOffsetUnits=0,l.renderOrder=.5),k.onBeforeCompile=q=>{q.uniforms.uWindowSky=N2,q.uniforms.uSkyShift=xr.shift,q.uniforms.uSkyNear=xr.near,q.uniforms.uVisibleSun=kl,q.uniforms.uVisibleSunOn=Uf;let W=Lc.materials[B.name]||{reflection:1,blur:1};q.uniforms.uGlazing={value:new ze(W.reflection,W.blur)},q.uniforms.uRoomPaint=Tl,q.uniforms.uDrape={value:U},q.uniforms.uRoomSettings={value:new ze(W.interior||0,W.roomVariation||0)},q.uniforms.uBlindOpening={value:W.blindOpening||0},q.uniforms.uFrontDaylight={value:W.frontDaylight||0},q.uniforms.uRoomSun=Lt,q.uniforms.uFrontGlazing={value:W.frontGlazing||0},q.uniforms.uSideCurtains={value:W.sideCurtains||0},q.uniforms.uGlazingLift={value:W.lift||0},q.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),q.fragmentShader=cc+r0+a0+K1+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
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
          ${ro.has("house")?`{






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
            ${V1}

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
          #include <opaque_fragment>`)},k.customProgramCacheKey=()=>"painted-window-glass-v368b"}l.userData.uniformPlaster&&Zd(k,Ve,k0,Lt,Bt,yo,eo);let F=!!B?.name?.startsWith(xe.prefixes.houseChimney),z=!!B?.name?.startsWith(xe.prefixes.houseFlashing);(F||z)&&xd(k,Ve,Lt,Bt,yo,eo,z);let L=l.name.includes(xe.substrings.bench);L&&od(k,Lt,Bt,yo,eo);let H=!!B?.name?.startsWith(xe.prefixes.houseGarden);if(H&&Ec(k,Lt,Bt,yo,eo,null,B.name===xe.materials.doorStep),B?.name?.startsWith(xe.materials.houseSillFlowers)&&(l.visible=!1,l.userData.replaced=!0),l.material=k,l.userData.basic=k,l.userData.oilTree=_,l.userData.keepPainted=H||L||F||z||l.userData.uniformPlaster||M&&!C||Q||!_&&(T||R),ga.push(l),kd(l.name,B?.name)){if(l.castShadow=!(Ue&&(T||l.name.includes(xe.substrings.clothes))),l.receiveShadow=!0,Ue&&(T||l.name.includes(xe.substrings.clothes))&&wn.push(l),Ue&&T&&(l.userData.lightenRatio=.1,l.userData.lightenError=.06),Ue&&l.name.includes(xe.substrings.clothes)&&(l.userData.lightenRatio=.3),l.name.includes(xe.substrings.house)?(y2(l,So.pad,"house"),Ca.addOccluder(l)):l.name.includes(xe.substrings.bench)&&y2(l,1.9),l.name.includes(xe.substrings.bench)){let U=new J(1,0,0).transformDirection(l.matrixWorld),q=new J(0,0,1).transformDirection(l.matrixWorld),W=l.geometry.boundingBox.getCenter(new J).applyMatrix4(l.matrixWorld),V=l.geometry.attributes.position,oe=new J,te=-1e9;for(let $=0;$<V.count;$++)te=Math.max(te,oe.fromBufferAttribute(V,$).applyMatrix4(l.matrixWorld).y);let se=new Map;for(let $=0;$<V.count;$++){if(oe.fromBufferAttribute(V,$).applyMatrix4(l.matrixWorld),oe.y<te-.12)continue;let ee=oe.clone().sub(W).dot(U),Z=Math.round(ee/.05),he=se.get(Z);(!he||oe.y>he.y)&&se.set(Z,{a:Z*.05,y:oe.y,f:oe.clone().sub(W).dot(q)})}Sl.setPerch({c:W,along:U,front:q,bins:[...se.values()].sort(($,ee)=>$.a-ee.a)})}else l.name.includes(xe.substrings.clothes)&&cy(l,1.8);l.name.includes(xe.substrings.bench)&&Ca.addBench(l)}else l.receiveShadow=!0;if(_&&R&&(l.receiveShadow=!0),l.name===xe.nodes.meadow||l.parent?.name===xe.nodes.meadow){let Ne=function(de,qe){let We=1/0,ht=1/0,tt=1/0,Nt=-1/0,St=-1/0,Pt=-1/0;for(let gt=de*3;gt<qe*3;gt+=3){let It=ye[gt],$o=ye[gt+1],qt=ye[gt+2];We=Math.min(We,It),ht=Math.min(ht,$o),tt=Math.min(tt,qt),Nt=Math.max(Nt,It),St=Math.max(St,$o),Pt=Math.max(Pt,qt)}return{min:[We,ht,tt],max:[Nt,St,Pt]}},U=s(l).getObjectByName(xe.nodes.meadowTable),q=U&&(U.geometry||U.children[0]?.geometry);if(!q){console.warn("meadow repack: no WEB_meadow_table");return}let W=l.geometry,V=W.userData||{};so({type:"stage",stage:"expanding"});let oe=V.patterns||[],te={root:q.attributes.position,col:q.attributes.color||null,ph:q.attributes._phase,cnt:q.attributes._count,pat:q.attributes._pattern},se=!!W.attributes.color,$=te.root.count,ee=W.attributes.position.count,Z=performance.now();U.updateWorldMatrix(!0,!1);let he=(U.geometry?U:U.children[0]).matrixWorld,fe=new J,ue=oe.map(de=>de.length/3),ge=oe.map(de=>de.join()===Ki?e1:de),me=zd(W,l.scale,o,wo,Yt?.footprint),Ce=jf,{fileStart:ke,bph:Se,capacity:ce}=await Ym(te.cnt,te.ph,Ce,Jo),pe=new Int16Array(ce*4),re=se?null:new Uint8Array(ce*3),ae=new Uint16Array(ce),be=0,Re=oe.map(de=>wm(Math.max(...de)+1,de,Ki)),Te=[],He=[],ne=new Uint32Array($+1),ye=new Float32Array($*3);for(let de=0;de<$;de++){(de&16383)===0&&de&&await Jo({type:"stage",stage:"expanding",frac:.6*de/$});let qe=Math.round(te.root.getX(de)*32767),We=Math.round(te.root.getY(de)*32767),ht=Math.round(te.root.getZ(de)*32767);fe.set(qe,We,ht).divideScalar(32767).applyMatrix4(he),ye[de*3]=fe.x,ye[de*3+1]=fe.y,ye[de*3+2]=fe.z;let tt=ke[de+1]-ke[de],Nt=Se[de];if(ne[de]=be,Se[de]=Nt===65535?0:Nt,Ce&&Se[de]>=Z0)continue;let St=me(fe.x,fe.y,fe.z,ke[de],tt,Se[de]/65535),Pt=St?tt:Ce?0:tt&1;if(!Pt)continue;let gt=St?_d(fe.x,fe.y,fe.z,o,co,W.attributes.position,ke[de],l.scale):0,It=We+Math.round(gt*(32767/he.elements[5]));St&&Re[te.pat.getX(de)]&&(Te.push(be),He.push(tt),Em(W.attributes.position,ke[de],tt,fe.y,co(fe.x,fe.z),l.scale));let $o=ym(St,tt===8&&oe[te.pat.getX(de)]?.join()===Ki);for(let qt=0;qt<Pt;qt++){let po=(be+qt)*4;pe[po]=qe,pe[po+1]=It,pe[po+2]=ht,pe[po+3]=$o,ae[be+qt]=Nt}if(re){let qt=Math.round(te.col.getX(de)*255),po=Math.round(te.col.getY(de)*255),ln=Math.round(te.col.getZ(de)*255);for(let go=0;go<Pt;go++)re[(be+go)*3]=qt,re[(be+go)*3+1]=po,re[(be+go)*3+2]=ln}be+=Pt}ne[$]=be,ke[$]!==ee&&console.warn("meadow repack: vertex count mismatch",ke[$],ee);let Ae=de=>ne[de+1]>ne[de]&&pe[ne[de]*4+3]!==0;{let de=new J,qe=new oo,We=new J;he.decompose(de,qe,We),Math.abs(qe.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),Si.c.value.copy(de),Si.h.value.copy(We)}W.attributes._height&&!W.attributes._height4&&(W.setAttribute("_height4",W.attributes._height),W.deleteAttribute("_height"));let Me={},Y=de=>{let qe=de.isInterleavedBufferAttribute?de.data.array:de.array,We=de.itemSize,ht=de.isInterleavedBufferAttribute?de.data.stride:We,tt=de.isInterleavedBufferAttribute?de.offset:0,Nt=new qe.constructor(be*We);for(let St=0;St<$;St++){let Pt=ne[St+1]-ne[St];if(!Pt)continue;let gt=ne[St]*We,It=ke[St]*ht+tt;for(let $o=0;$o<Pt;$o++,gt+=We,It+=ht)for(let qt=0;qt<We;qt++)Nt[gt+qt]=qe[It+qt]}return new Fe(Nt,We,de.normalized)},le=await jm(W.attributes,ne,ke,Jo,!Ce);if(le){Me.position=le.position,bm(le.position.array,Te,He);for(let de=0;de<$;de+=32768)Bm(le.position.array,pe,ne[de],ne[Math.min($,de+32768)]),await Jo()}else for(let[de,qe]of Object.entries(W.attributes))Me[de]=be<ee?Y(qe):qe;Ce&&await Jo(),Me._root3q=new Fe(pe.subarray(0,be*4),4,!0),Me._phase=new Fe(ae.subarray(0,be),1,!0),re&&(Me.color=new Fe(re.subarray(0,be*3),3,!0));let Be=(de,qe,We)=>de.isInterleavedBufferAttribute?new Yn(de.data,de.itemSize,de.offset+qe*de.data.stride,de.normalized):new Fe(de.array.subarray(qe*de.itemSize,We*de.itemSize),de.itemSize,de.normalized),_e=q.userData||{},Qe=Ph(Me,ne,l.scale,he,X2.value,lt),nt=_e.bladeChunks&&_e.bladeChunks.length?_e.bladeChunks:[{bladeStart:0,bladeCount:$}],et=[];for(let de=0;de<nt.length;de++){let qe=nt[de],We=qe.bladeStart+qe.bladeCount,{min:ht,max:tt}=Ne(qe.bladeStart,We),Nt=qe.max?[0,1,2].map(It=>Math.max(qe.max[It]-tt[It],ht[It]-qe.min[It],0)):[1,1,1],St=Math.ceil(qe.bladeCount/4),Pt=Ce?ne:ke,gt=qe.bladeStart;for(;gt<We;){let It=gt,$o=0;for(;It<We&&It-gt<St;){let j=Pt[It+1]-Pt[It];if($o+j>65535)break;$o+=j,It++}It===gt&&(It=gt+1);let qt=1048576,po=Qe(gt,It),{tileOf:ln}=po,go=new Float64Array(It-gt),Lo=0,Ma=0,Ra=0;for(let j=gt;j<It;j++)Ae(j)&&(go[Lo++]=(ln[j-gt]*65536+Se[j])*qt+(j-gt),Ma+=ue[te.pat.getX(j)]||0,Ra+=ge[te.pat.getX(j)]?.length||0);go.subarray(0,Lo).sort();let Hr=new Uint16Array(Ma*3+Ra),Qi=new Float32Array(Lo),Ms=new Uint32Array(Lo),Rs=new Uint32Array(Lo),Rn=Ma*3,Qs=ne[gt],ks=ne[It],Ts=0,ki=0,Ti=Rn;po.first=new Uint32Array(po.groups[0].length+1).fill(Lo),delete po.tileOf;for(let j=0;j<Lo;j++){let ie=gt+go[j]%qt,we=Se[ie];for(;ki<=ln[ie-gt];)po.first[ki++]=j;let Ee=oe[te.pat.getX(ie)],Ge=ne[ie]-Qs;for(let At=0;At<Ee.length;At++)Hr[Ts++]=Ge+Ee[At];Qi[j]=Math.fround(we/65535),Ms[j]=Ts;let Xe=ge[te.pat.getX(ie)];for(let At=0;At<Xe.length;At++)Hr[Ti++]=Ge+Xe[At];Rs[j]=Ti}let{min:Di,max:X}=Ne(gt,It);for(let j=0;j<3;j++)Di[j]-=Nt[j],X[j]+=Nt[j];et.push({vA:Qs,vB:ks,index:Hr,min:Di,max:X,lodR1:Qi,lodEnd:Ms,slimEnd:Rs,whole:Rn,cells:po}),gt=It}await Jo({type:"stage",stage:"expanding",frac:.6+.4*(de+1)/nt.length})}U.removeFromParent(),q.dispose(),Je.meadow=performance.now(),console.info(`meadow repack: ${$} blades, ${be+" of "+ee+(Ce?" verts (phone: half the blades)":" verts")}, ${oe.length} patterns, ${et.length} sub-chunks (uint16) expanded in ${(performance.now()-Z).toFixed(0)} ms`),l.updateWorldMatrix(!0,!1);let dt=new J;l.matrixWorld.decompose(new J,new oo,dt),k.vertexColors=!0,k.needsUpdate=!0,pa(k,"blade",!0,dt.toArray(),!0,!0,!0);let ft=[];et.forEach((de,qe)=>{let We=new ot;for(let[Nt,St]of Object.entries(Me))We.setAttribute(Nt,Be(St,de.vA,de.vB));le&&le.paint(We,de.vA,de.vB),We.setIndex(new Fe(de.index,1)),de.index=null;let ht=new mt;ht.min.set(...de.min).divide(l.scale),ht.max.set(...de.max).divide(l.scale),We.boundingBox=ht,We.boundingSphere=ht.getBoundingSphere(new Vt),We.userData=W.userData;let tt;qe===0?(tt=l,l.geometry=We):(tt=new Ie(We,l.material),tt.name=l.name+"_c"+qe,tt.userData=l.userData,tt.castShadow=l.castShadow,tt.receiveShadow=l.receiveShadow,l.parent.add(tt),tt.position.copy(l.position),tt.quaternion.copy(l.quaternion),tt.scale.copy(l.scale),ga.push(tt)),ft.push(tt),fn.push({mesh:tt,c:de})}),W.dispose(),console.info(`blades: ${ft.length} frustum-culled sub-chunks`),l.userData.keepPainted=!0,l.userData.shadowRole={material:B?.name,cast:!1,receive:!0,response:"meadow"};return}if(l.name===xe.nodes.meadowTable||l.parent?.name===xe.nodes.meadowTable){l.visible=!1;return}let G=(B?.name||"").startsWith(xe.prefixes.housePart);if(M&&!C&&!H&&!G){l.updateWorldMatrix(!0,!1);let U=new J;l.matrixWorld.decompose(new J,new oo,U),wy(l,Dr.points,U),pa(k,"blade",!!l.geometry.attributes._height,U.toArray(),!!l.geometry.attributes._phase,!!l.geometry.attributes._root),l.geometry.attributes._root||console.warn("meadow: no _root attribute - blade LOD inactive (run scripts/optimize_glb.sh)"),Ey(l),l.geometry.attributes._phase||console.warn("meadow: no _phase attribute in the GLB - blades fall back to a patch-scale pseudo-random (re-export for per-blade wind)")}else if(Q){l.updateWorldMatrix(!0,!1);let U=new J;l.matrixWorld.decompose(new J,new oo,U);let q=await y1(l,Jo);if(q){if(k.map=null,k.transparent=!1,pa(k,"petal",!0,U.toArray(),!1,!0),El){let V=l.geometry.attributes._flower_root;El.attach(l,oe=>{let te=Math.sin(V.getX(oe)*12.9898+V.getZ(oe)*78.233)*43758.5453;return te-Math.floor(te)})}l.castShadow=!1;let W=x1(l,q,!!El);W&&(bi.push(W),ga.push(...W.meshes)),Ue&&wn.push(l,...W?.meshes||[])}else k.alphaTest=.5,k.forceSinglePass=!0}else if(l.parent&&l.parent.name===xe.nodes.island&&C&&!Q){if(wo){let U=Hd(l,o,Ia.island,Fr.level.value);pn(U.material,Lt,Bt,eo,{leafy:!0}),Ke.add(U),Xo.push(U)}Yt&&Yt.sampleGround(l),So.grid||setTimeout(()=>{So.grid||ly(l)},1500)}else if(l.name===xe.nodes.tree||T){let U=await I2(l);_t.init(U),Pf.push(l);{let V=l.geometry.attributes.position,oe=U.min.y+.04*(U.max.y-U.min.y),te=0,se=0,$=0;for(let ee=0;ee<V.count;ee++)V.getY(ee)<=oe&&(te+=V.getX(ee),se+=V.getZ(ee),$++);So.trunk={x:$?te/$:_t.cx,z:$?se/$:_t.cz,r:2.2,top:_t.base+.55*_t.height},console.log(`tree: root (${So.trunk.x.toFixed(2)}, ${So.trunk.z.toFixed(2)}) from ${$} verts, crown centre (${_t.cx.toFixed(2)}, ${_t.cz.toFixed(2)}), ${_t.height.toFixed(1)} m tall`)}let q=df(l.geometry);pa(k,"tree",!1,[1,1,1],!1,!1,!1,q);let W=new Vr({depthPacking:qr,side:at});if(pa(W,"tree",!1,[1,1,1],!1,!1,!1,q),W.customProgramCacheKey=()=>"wood-depth-v166",T&&Yo(l.geometry,"_sroot")){let V=(oe,te)=>{let se=oe.onBeforeCompile;oe.onBeforeCompile=$=>{se&&se($),$.uniforms.uCrownMask=ya.mask,$.uniforms.uCrownBox=ya.box,$.uniforms.uLeafKeep=En.uniforms.uLeafKeep,$.uniforms.uBarkFlat=b2,$.vertexShader=If+Ay+$.vertexShader.replace("#include <project_vertex>",uy+dy+"#include <project_vertex>"),te&&($.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+_p+$.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`+zp))}};V(k,!0),V(W,!1),W.customProgramCacheKey=()=>"wood-depth-v346"}l.customDepthMaterial=W}else if(S){let U=await I2(l);_t.init(U),Pf.push(l);let q=df(l.geometry);pa(k,"tree",Yo(l.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,q),_&&R&&E2(C);let W=k.onBeforeCompile;if(k.onBeforeCompile=V=>{if(W&&W(V),_){V.uniforms.uOilSun=Lt,V.uniforms.uOilLive=eo,V.uniforms.uCanopyC=ml.centers,V.uniforms.uCanopyR=ml.radii,V.uniforms.uCanopyRight=ml.right,V.uniforms.uCanopyDepth=ml.depth;let oe=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
            `,te=Ue?`#define SHADE_AT_POINTS
varying vec3 vCanopy;
`:"",se=`uniform vec3 uOilSun; uniform float uOilLive;
`+(te&&te+oe+Zs),$=Yo(l.geometry,"_leaf_pivot")?w2:"";$&&(V.uniforms.uCrownMask=ya.mask,V.uniforms.uCrownBox=ya.box,V.uniforms.uLeafKeep=En.uniforms.uLeafKeep);let ee=Yo(l.geometry,"_leaf_seed");V.vertexShader=se+($?If:"")+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump;
`+Qu+V.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`${$}
             vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${Yo(l.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${ee?"_leaf_seed":"0.5"};
             vClump = crownClump(${Yo(l.geometry,"_leaf_pivot")?"_leaf_pivot":"position"},normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)));
             ${te&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2?canopyTransmission(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),V.fragmentShader=yo+(te&&te+`varying float vShade;
`||oe)+Ru+`uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump; varying float vLightBias;
            `+V.fragmentShader.replace("#include <map_fragment>",Bf).replace("#include <opaque_fragment>",`
              vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive));










              vec3 leafKey=normalize(sunDir+vec3(0.,.6,0.));
              float facing=clamp(dot(normalize(vOilNormal),leafKey)*.5+.5,0.,1.);








              ${te?"float shell=vCanopy.x;":"float shell=pow(canopyTransmission(vOilPosition,sunDir),.7);"}
              float form=smoothstep(-0.55,0.65,vSunSide);
              float r1=fract(vLeafSeed*13.37), r2=fract(vLeafSeed*47.11+.31);

              float group=smoothstep(14.,56.,length(cameraPosition-vOilPosition));
              float score=mix(.40,.23,group)*facing+mix(.65,.78,group)*shell+mix(.18,.08,group)*(r1-.5);








              float thr=mix(0.66,0.33,form)+0.10*(1.0-${te?"vShade":"meadowShadowFast()"})-0.6*vLightBias;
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
              value=clamp(value+nearLeaf*(.54*vClump+.07),0.,1.);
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

              { float crestLit=nearLeaf*smoothstep(.52,.96,value), belly=nearLeaf*smoothstep(-.05,-.70,vClump)*(1.-smoothstep(.25,.60,value));
                col=mix(col,mix(vec3(.355,.450,.092),vec3(.450,.455,.135),honey*form)*(.76+.34*r1)*(.82+.32*paint.r),.66*crestLit); col*=mix(vec3(1.),vec3(.52,.70,.80),belly); }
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
              if(plate>0.)col=mix(col,paintedCrown(vLeafRest,vSunSide,r2),plate);


              vec3 through=normalize(vOilPosition-cameraPosition);
              float against=smoothstep(.30,.88,dot(through,sunDir));
              if(against>0.){
                float thin=pow(${te?"max(vCanopy.y,0.)":"canopyTransmission(vOilPosition,through)"},.30);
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
#endif`)},_){let V=new Vr({depthPacking:qr,map:C,alphaTest:.5,side:at});pa(V,"tree",Yo(l.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,q);let oe=V.onBeforeCompile;V.onBeforeCompile=te=>{oe(te),Yo(l.geometry,"_leaf_pivot")&&(te.uniforms.uCrownMask=ya.mask,te.uniforms.uCrownBox=ya.box,te.uniforms.uLeafKeep=En.uniforms.uLeafKeep,te.vertexShader=If+te.vertexShader.replace("#include <project_vertex>",w2+`
#include <project_vertex>`)),te.fragmentShader=te.fragmentShader.replace("#include <map_fragment>",Bf)},V.customProgramCacheKey=()=>"leaf-depth-v223-"+l.name,l.customDepthMaterial=V}k.customProgramCacheKey=()=>"treecards-"+l.name,console.log(`tree cards: ${l.geometry.attributes.position.count} verts, tint ${M?"COLOR_0":"none"}, canopy ${_t.height.toFixed(1)} m x ${_t.uWidth.value.toFixed(1)} m`)}else l.name.includes(xe.substrings.clothes)&&(l.userData.shadowDynamic=!0,L1(k),bt.pending=l);let N=M&&!C&&!H&&!(B?.name||"").startsWith(xe.prefixes.housePart)||Q,P=l.userData.uniformPlaster||F||z||L||H||S||N;P||pn(k,Lt,Bt,eo,{wind:l.name===xe.nodes.tree||T,turf:l.parent?.name===xe.nodes.island,glass:!!B?.name?.startsWith(xe.prefixes.houseWindow),roof:B?.name===xe.materials.roofPaint1||B?.name===xe.materials.roofPaint2,bark:T,soft:l.name.includes(xe.substrings.clothes),stiff:Ue&&l.name.includes(xe.substrings.clothes),skim:B?.name===xe.materials.boat||B?.name===xe.materials.pier,trim:B?.name===xe.materials.houseRoofEdgeTrim,houseCentre:new J(...k0.center),ground:l.parent?.name===xe.nodes.island?wo:null,bank:{level:Fr.level,time:fo.t}}),l.userData.keepPainted=!0,l.userData.shadowRole={material:B?.name,cast:l.castShadow,receive:l.receiveShadow,response:S?"translucent canopy":N?"meadow":P?"authored sun/fill":"shared sun/fill"};let O=l.geometry.userData.lod&&a.get(l.geometry.userData.lod.id),K=l.userData.uniformPlaster?"walls":B?.name===xe.materials.roofPaint1?"roof":null;if(K){r[K]=l;let U=l.geometry.attributes.position;for(let q of new Set([l.geometry.index,O?.near,O?.far]))q?.array&&tm(q.array,W=>U.getZ(W)+3.52)}em(r.roof,r.walls),B?.name===xe.materials.ground&&k.side===at&&(k.side=sA,k.shadowSide=at,om(l,k,Ve)),O&&gr?O.near?l.userData.lodPending={near:O.near,far:O.far||null}:O.far&&(l.userData.lod={near:l.geometry.index,far:O.far,on:"near"},gr.add(l)):On&&!O&&!N&&!S&&!Q&&l.geometry.index&&l.geometry.index.count>=yf*3&&On.push(l),xa&&!N&&!S&&!Q&&l.geometry.index&&l.geometry.index.count>=yf*3&&xa.push(l)},h=[];t.traverse(l=>{l.isMesh&&h.push(l)});let u=[],A=performance.now();for(let l=0;l<h.length;l++){let y=h[l];performance.now()-A>4&&(so({type:"stage",stage:"building",frac:l/h.length}),await yn(),A=performance.now()),Nf=performance.now();let B=performance.now();await i(y),ut&&u.push([y.name,Math.round(performance.now()-B)])}ut&&(Je.visits=u.sort((l,y)=>y[1]-l[1]).slice(0,8)),Je.visited=performance.now(),Ke.add(t),Xo.push(t),Ye.doors=(()=>{let l=t.getObjectByName(xe.nodes.house);return l?Jn.map(y=>l.localToWorld(new J(...y.at))):[]})(),n&&(Ye.view=n2(n,xt)),Ye.door=Ye.doors[0]||null;{let l=t.getObjectByName(xe.nodes.house);if(l){l.updateWorldMatrix(!0,!1);let y=l.matrixWorld.clone().invert(),B=new J;bs.setKeepOut((C,M)=>(B.set(C,l.matrixWorld.elements[13],M).applyMatrix4(y),B.x>-5.3&&B.x<8.32&&B.z>-8.18&&B.z<1.16))}}let f,c=!1;Ye.prefetch=()=>{if(c||$e.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;c=!0;let l=p1(vi);f=caches.open("isola-world").then(async y=>{if(await y.match(l))return null;let B=await fetch(l,{priority:"low"});if(!B.ok)return null;let C=0,M=vi?2192220:1905408,R=await(B.body&&typeof TransformStream=="function"?new Response(B.body.pipeThrough(new TransformStream({transform(_,S){C+=_.byteLength,Ye.state==="loading"&&(Ye.progress=Math.max(Ye.progress||0,.55*Math.min(C/M,1))),S.enqueue(_)}}))):B).blob();return R.size!==(vi?2192220:1905408)?null:(y.put(l,new Response(R)).catch(()=>{}),R)}).catch(()=>null),f.then(()=>setTimeout(()=>{f=null},15e3))},Ye.load=async()=>{if(Ye.state!=="idle"||$e.has("nohouse"))return;Ye.state="loading",Ye.t0=performance.now();let l=Ye.T={};Ye.progress=0;let y=f;f=null;let B,C=Bs;try{if(B=by(),vi){let T=new da().setWorkerLimit(Mi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(je);C=new qi().setMeshoptDecoder(Ba).setKTX2Loader(T)}let{loadInterior:M}=await import("./interior-JZKUL4Z3.js");await M({approaching:y,yieldTask:yn,THREE:Ve,scene:Ke,loader:C,phone:vi,still:zo,levelsWorker:$e.has("nolevels")?null:new URL("./simplify-worker.js?v="+Wn,import.meta.url).href,onProgress:T=>{Ye.T===l&&Ye.state==="loading"&&(Ye.progress=Math.max(Ye.progress,T))},root:t,collide:So,memoryTier:Ue,marks:l,lookat:Vf,pose:$e.get("interior"),renderer:je,camera:Pe,fly:Mn,clipAlso:[xe.nodes.meadow,xe.nodes.island],roof:{box:pl,names:xe}}),Ye.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-Ye.t0)} ms`),Ye.pending&&(Kr().show("100%",null),window.HOUSE_WALK.enter())}catch(M){Ye.state="failed",Kr().hide(),console.error("the house failed to load",M)}finally{Ye.pending&&(Ye.pending=!1,Cn.releaseMovement()),B?.(),C!==Bs&&C.ktx2Loader.dispose()}},$e.has("interior")&&Ye.load();let m=()=>{--Hf===0&&Ba.useWorkers?.(0),wa&&wa.dispose()},d=async()=>{let l=B=>so({type:"stage",stage:"warming",frac:B}),y;for(let B=0;B<2;B++)try{l(.035),y=await(gl||(Is||tg()).then(C=>C2(C,Mi)));break}catch(C){console.warn("meadow load",C),await Promise.allSettled([$i(z2),$i(L2)])}finally{gl=Is=null}if(m(),!y){gm("The meadow could not load.");return}{l(.09);let B=y.scene;y=null,B.userData.terrainProfile!==Ea.version&&console.warn("meadow: terrain profile "+B.userData.terrainProfile+" vs the core's "+Ea.version);let C=[];B.traverse(M=>{M.isMesh&&C.push(M)});for(let M of C)await Jo(),await i(M);if(l(.19),Yt&&Yt.clearMeadow(B,n1),Na(B,new Set),fn.length&&!$e.has("capture")){B.updateMatrixWorld(!0);let M=fn[0].mesh,T=[...r1(),eA.material(M.material)].filter(R=>R!==M.material).map(R=>c1(M,R));await Jl(Ve,je,Ke,B,T,"meadow",null,R=>l(.19+.19*R)).catch(R=>console.warn("meadow staging",R))}Ke.add(B),Xo.push(B),Je.meadowReady=performance.now(),v1().then(M=>{M&&console.info(`cache: ${M} old world file${M>1?"s":""} removed`)})}};{let l=await my,y=null,B=null;if(t.traverse(C=>{C.isMesh&&C.userData.treeBark&&C.geometry.attributes._tree_id&&(y=C),C.isMesh&&C.userData.treeCards&&C.geometry.index&&Yo(C.geometry,"_leaf_pivot")&&(B=C)}),y&&l&&Np(l,ha(y.geometry),B&&ha(B.geometry)))if(b2.value.setRGB(...l.flat),Rp(y.geometry,Float32Array.from(l.girth,C=>C>=255?1:C/1e3)),y.geometry.userData.pruned===(Ue?"phone":"full")){if(Je.treePrune={mode:"baked"},B){let C=uf(B.geometry,"_leaf_seed");En.attach(B,M=>C.getX(M),!0)}}else{let C=R=>hy(t,En.keep,l,R==="off"?null:_=>{let S=l.unitOf1[_];return S!==65535&&(l.flags[S]&(R==="all"?1:2))!==0},Jo),M=new Map;for(let R of ut?ll:[lt.treePrune])await yn(),M.set(R,await C(R));await yn(),Cs=Pp({data:l,bark:y,leaf:B,leafLod:En,leafRows:B&&ha(B.geometry),judge:R=>M.get(R),keepFull:ut});let T=Cs.apply(lt.treePrune);Je.treePrune=T,console.info(`crown (${T.mode}): ${T.shootsDropped} of ${T.shoots} shoots out (${T.judged} judged bare or outside), bark ${T.bark[0]} -> ${T.bark[1]} tris${T.barkFar?`, its far level ${T.barkFar[0]} -> ${T.barkFar[1]}`:""}, leaves ${T.leaf?T.leaf[0]+" -> "+T.leaf[1]:"-"} tris (drawn ${T.leavesDrawn}) in ${T.ms} ms`)}else if(y&&console.warn("tree-prune.bin does not fit this world file; the crown is drawn whole"),B){let C=uf(B.geometry,"_leaf_seed");En.attach(B,M=>C.getX(M))}if(ut&&(window.CROWN_PRUNE=Cs),y&&!y.castShadow){let C=O1(y.geometry.attributes.position,fa.trunk_base_world,10.5);C&&(Ke.add(C),wn.push(C))}}Je.twigs=performance.now(),await yn();let v=Bu(t,xe);if(v){if(ro.has("warp"))for(let l of v.spots)l.add(py(l,pl));Sl.setRoof(v.spots,v.yaw)}t.traverse(l=>{l.isMesh&&l.material?.name===xe.materials.chimneyFlue&&l.material.color.setHex(1971729)});{let l=t.getObjectByName(xe.nodes.house),y=null;if(t.traverse(B=>{B.isMesh&&B.material?.name===xe.materials.doorStep&&(y=B)}),l){l.updateWorldMatrix(!0,!1);let B,C,M=[];l.traverse(H=>{H.material?.name?.startsWith(xe.prefixes.houseWindow)&&H.geometry.attributes.position.count===4&&M.push(H),H.material?.name===xe.materials.houseRearDoor&&(B=H),H.material?.name===xe.materials.housePaintRetint&&(C=H)}),Yh(t,xe,l);let T=Q1(),R=hl=k1(),_=new br().setFromMatrix4(l.matrixWorld).invert();for(let H of[T,R])Ec(H.material,Lt,Bt,yo,eo,null,H===R),H.userData.houseWarp=!0,H.castShadow=!0,H.userData.keepPainted=!0,l.add(H),va.add(H);T.geometry.boundingSphere.radius+=.09,T.customDepthMaterial=new Vr({depthPacking:qr,side:at});for(let H of[T.material,T.customDepthMaterial])ld(H,Eo,fo.t,_);rh(Ve,B,H=>pn(H,Lt,Bt,eo),C,l,M),l.traverse(H=>{if(H.userData.doorHardware===void 0)return;Gc(H.geometry);let{broad:G}=H.userData,N=H.geometry.index?.array;delete H.userData.broad,G&&N&&bl&&(H.userData.lod={near:H.geometry.index,far:null,on:"near",fine:[{error:.004,index:new Fe(Uint16Array.from(G,P=>N[P]),1)}]},bl.add(H))});let{w:S,d:Q}=Nn,k=l.localToWorld(new J(Nn.x,0,Nn.z)),D=new J(1,0,0).transformDirection(l.matrixWorld),F=new J(0,0,1).transformDirection(l.matrixWorld),z=new ze(D.x,D.z).normalize();Bn.c.value.set(k.x,k.z,z.x,z.y),Bn.half.value.set(S/2+.06,Q/2+.06),wo&&(wo.uniforms.uStoneFrame.value.copy(Bn.c.value),wo.uniforms.uStoneHalf.value.set(S/2,Q/2));let L=l.localToWorld(new J((xt.x[0]+xt.x[1])/2,0,(xt.z[0]+xt.z[1])/2));if(Bn.hc.value.set(L.x,L.z,z.x,z.y),Bn.hh.value.set((xt.x[1]-xt.x[0])/2-.42,(xt.z[1]-xt.z[0])/2-.42),wo&&(wo.uniforms.uHomeFrame.value.copy(Bn.hc.value),wo.uniforms.uHomeHalf.value.copy(Bn.hh.value)),y){y.updateWorldMatrix(!0,!1);let H=y.geometry.index?y.geometry.toNonIndexed():y.geometry.clone(),G=l.matrixWorld.clone().invert().multiply(y.matrixWorld),N=H.attributes.position,P=new J,O=new J,K=[],U=-1e9,q=1e9;for(let V=0;V<N.count;V+=3){if([0,1,2].every($=>(P.fromBufferAttribute(N,V+$).applyMatrix4(G),e0.old(P.x,P.y,P.z))))continue;let oe=0,te=0;for(let $=0;$<3;$++)P.fromBufferAttribute(N,V+$).applyMatrix4(G),oe+=P.x/3,te+=P.z/3;if(!(oe>1.3&&oe<3.16&&te>.62&&te<1.56)){K.push(V);continue}for(let $=0;$<3;$++)O.fromBufferAttribute(N,V+$).applyMatrix4(y.matrixWorld),U=Math.max(U,O.y),q=Math.min(q,O.y)}if(U>-1e8){let V=new ot;for(let[ee,Z]of Object.entries(H.attributes)){let he=new Z.array.constructor(K.length*3*Z.itemSize);K.forEach((fe,ue)=>he.set(Z.array.subarray(fe*Z.itemSize,(fe+3)*Z.itemSize),ue*3*Z.itemSize)),V.setAttribute(ee,new Fe(he,Z.itemSize,Z.normalized))}y.geometry.dispose(),y.geometry=V,q-=.23;let oe=U-q,te=sd(S,oe,Q);te.applyMatrix4(new Ze().makeBasis(D,new J(0,1,0),F).setPosition(k.x,q+oe/2,k.z)),te.applyMatrix4(y.matrixWorld.clone().invert());let se=y.material.clone();Ec(se,Lt,Bt,yo,eo),id(se);let $=new Ie(te,se);$.name="IQ_door_step_stone",$.castShadow=y.castShadow,$.receiveShadow=y.receiveShadow,$.userData={...y.userData},$.position.copy(y.position),$.quaternion.copy(y.quaternion),$.scale.copy(y.scale),y.parent.add($)}let W=Jn.find(V=>V.tint&&V.frame===xe.materials.doorStep);if(W){let V=y.geometry.index?y.geometry.toNonIndexed():y.geometry,oe=V.attributes.position,te=l.matrixWorld.clone().invert().multiply(y.matrixWorld),se=new J,$=[],ee=[];for(let Z=0;Z<oe.count;Z+=3){let he=0,fe=0,ue=0,ge=1e9;for(let Ce=0;Ce<3;Ce++)se.fromBufferAttribute(oe,Z+Ce).applyMatrix4(te),he+=se.x/3,fe+=se.y/3,ue+=se.z/3,ge=Math.min(ge,se.y);(he>W.x[0]-.08&&he<W.x[1]+.08&&ue>W.hinge[1]-.105&&ue<W.hinge[1]+.035&&ge>W.y[0]-.025&&fe>W.y[0]+.01?ee:$).push(Z)}if(ee.length){let Z=me=>{let Ce=new ot;for(let[ke,Se]of Object.entries(V.attributes)){let ce=new Se.array.constructor(me.length*3*Se.itemSize);me.forEach((pe,re)=>ce.set(Se.array.subarray(pe*Se.itemSize,(pe+3)*Se.itemSize),re*3*Se.itemSize)),Ce.setAttribute(ke,new Fe(ce,Se.itemSize,Se.normalized))}return Ce},he=Z($),fe=Z(ee);for(let me of[he,fe])me.computeBoundingSphere(),me.computeBoundingBox();V!==y.geometry&&V.dispose(),y.geometry.dispose(),y.geometry=he;let ue=y.material.clone();ue.onBeforeCompile=y.material.onBeforeCompile,ue.customProgramCacheKey=y.material.customProgramCacheKey,ue.color.multiply(new it(...W.tint)),ue.name=y.material.name+"_frame";let ge=new Ie(fe,ue);ge.name="IQ_rear_door_frame",ge.castShadow=y.castShadow,ge.receiveShadow=y.receiveShadow,ge.userData={...y.userData},ge.position.copy(y.position),ge.quaternion.copy(y.quaternion),ge.scale.copy(y.scale),y.parent.add(ge),Gc(fe)}}Gc(y.geometry)}}}console.info("shadow-audit-v166 "+JSON.stringify(ga.map(l=>({name:l.name,...l.userData.shadowRole,movingDepth:!!l.customDepthMaterial}))));{let l=t.getObjectByName(xe.nodes.island),y=new mt().setFromObject(l||t);Eo.init(y)}if(window.S=Ke,window.RENDERER=je,window.CAM=Pe,window.CTRL=qf,window.PHYS={Wind:Ss,Grass:Eo,Tree:_t,Cloth:bt,Part:Cl},ag(!0),Je.halve0=performance.now(),Ue){let l=[];Xl(Ke,y=>l.push(y),ba);for(let y of l)Ji(y,1024)&&await Jo()}Je.halve=performance.now();let p=On&&On.length?u2(Ke,On):[],w=xa&&xa.length?h2(xa):null,b=l=>!!l.material?.name?.includes(xe.substrings.bark),g=l=>!!l.userData.sashRanges||(l.name===xe.nodes.island||l.parent?.name===xe.nodes.island)&&!l.userData.lod?.far||!!l.geometry.attributes._leaf_pivot||!!l.geometry.attributes._root3q||l===bt.mesh||l===bt.pending;if(gr&&yr&&!$e.has("fulldetail")){xi=Ef(bf(Ke,1500,g));for(let{o:l}of xi)(b(l)||l.name===xe.nodes.island||l.parent?.name===xe.nodes.island)&&(l.userData.keepThin=0)}_f=s1(ga,xe),zf=[..._f,...bi.flatMap(l=>l.meshes).map(l=>({mesh:l,drift:.95}))],hl&&(hl.geometry.computeBoundingBox(),zf.push({mesh:hl,drift:.35}));{let l=t.getObjectByName(xe.nodes.house);l&&(l.updateWorldMatrix(!0,!1),Bi=Fs(l.matrixWorld))}Ke.traverse(l=>{let y=Wc(l,xe);y&&zo.add(l,y)});let E=Na(Ke,new Set([(bt.mesh||bt.pending)&&(bt.mesh||bt.pending).geometry,...p.map(l=>l.geometry)]));if(console.info(`memory: ${(E/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Je.release=performance.now(),ro.has("warp")){let l=pl,y={uHB0:{value:l.min.clone()},uHB1:{value:l.max.clone()}},B=M=>{Object.assign(M.uniforms,y);let T=/uniform mat4 uShMatrix/.test(M.vertexShader)&&/vShCoord\s*=/.test(M.vertexShader);M.vertexShader=`uniform vec3 uHB0, uHB1;
`+M.vertexShader.replace("#include <project_vertex>",`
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
            transformed += inverse(mat3(modelMatrix)) * d;${T?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},C=M=>{if(M.userData.warped)return;M.userData.warped=!0;let T=M.onBeforeCompile,R=M.customProgramCacheKey.bind(M);M.onBeforeCompile=(_,S)=>{T&&T(_,S),B(_)},M.customProgramCacheKey=()=>R()+"-warp",M.needsUpdate=!0};Ke.traverse(M=>{if(!(!M.isMesh||!M.userData.houseWarp)){for(let T of Array.isArray(M.material)?M.material:[M.material])C(T);M.castShadow&&(M.customDepthMaterial?C(M.customDepthMaterial):(M.customDepthMaterial=new Vr({depthPacking:qr}),C(M.customDepthMaterial),M.userData.shadowStatic=!0))}})}let I=ga.find(l=>l.userData.treeBark)?.material.map,x=M1(fa.trunk_base_world,co,I);if(pn(x.material,Lt,Bt,eo,{bark:!0}),x.castShadow=!0,x.userData.shadowStatic=!0,Ke.add(x),Xo.push(x),zo.add(x,.05),va.add(x),wo&&ro.has("grass")){let l=Nd(co,Eo,o,Yt?.footprint,Ia.island);if(pn(l.material,Lt,Bt,eo,{leafy:!0}),Ke.add(l),Xo.push(l),zo.add(l,Wc(l,xe)),$e.get("turf")!=="0"){let B=wo.uniforms.uGroundBox.value;yi=Tm(Ue?"phone":"desk",{...wo.uniforms,...Cl.uniforms,uGardenBrush:ho(),uTurfSun:Lt,uWt:fo.t,uWindMean:fo.spd,uGustDir:fo.gust,uGrassLean:Eo.uLean,uGrassFlut:Eo.uFlut,uGrassTex:Eo.uTex,uGrassMin:Eo.uMin,uGrassSize:Eo.uSize,uShMatrix:Bt.matrix,uShMap:Bt.map,uShSize:Bt.size,uShOn:Bt.on,uShLite:Bt.lite},km(B,co,(C,M)=>As(C,M,o,Yt?.footprint)),B),Ke.add(yi.group),Xo.push(yi.group),ut&&(window.TURF=yi)}let y=o&&Wd(co,Eo,o,Ue);y&&(pn(y.material,Lt,Bt,eo,{turf:!0}),Ke.add(y),Xo.push(y),Lf.add(y),zo.add(y,Wc(y,xe)));{let B=lh(co,Fr.level.value,(C,M,T)=>As(C,M,o,Yt?.footprint)<T,Ue);pn(B.material,Lt,Bt,eo),Ke.add(B),Xo.push(B),zo.add(B,.05),Ue&&wn.push(B)}{let B=vu(co,{level:Fr.level,time:fo.t},Ue);pn(B.material,Lt,Bt,eo,{leafy:!0}),Ke.add(B),Xo.push(B),B.userData.lod={near:B.geometry.index,far:new Fe(new B.geometry.index.array.constructor(0),1),on:"near"},wl.add(B),wn.push(B);let C=xu(co,{level:Fr.level},Ue);C.userData.lod={near:C.geometry.index,far:B.userData.lod.far,on:"near"},Ke.add(C),Xo.push(C),wl.add(C),wn.push(C)}}if(ro.has("tree")){let[l,y,B,C]=await Promise.all([fetch("./tree-grown.bin?v="+bn).then(k=>k.arrayBuffer()).then(Jd),fetch("./tree-masses.json?v="+bn).then(k=>k.json()),fetch("./tree-paint-value.json?v="+bn).then(k=>k.json()),new jn().loadAsync("./tree-paint-value.png?v="+bn)]);C.colorSpace=Er,C.minFilter=Gt,C.generateMipmaps=!1;let M=fa.trunk_base_world,T=l.cutY,R=null,_=null;if(Ke.traverse(k=>{if(k.userData.treeCards&&(R=R||k.material.map,k.visible=!1,k.castShadow=!1),k.userData.treeBark){_=_||k.material.map;let D=k.material,F=D.onBeforeCompile,z=D.customProgramCacheKey.bind(D);D.onBeforeCompile=(L,H)=>{F&&F(L,H),L.vertexShader=`varying float vCutY;
`+L.vertexShader.replace("#include <project_vertex>",`vCutY = (modelMatrix * vec4(transformed, 1.0)).y;
#include <project_vertex>`),L.fragmentShader=`varying float vCutY;
`+L.fragmentShader.replace("void main() {",`void main() {
 if (vCutY > `+T.toFixed(3)+") discard;")},D.customProgramCacheKey=()=>z()+"-cut",D.needsUpdate=!0,k.castShadow=!1}}),!R){R=wa?await wa.loadAsync("./tree-leaf-atlas.ktx2?v="+bn):await new jn().loadAsync("./tree-leaf-atlas.webp?v="+bn),R.flipY=!1,R.colorSpace=bo,R.wrapS=R.wrapT=Ds,R.needsUpdate=!0,E2(R);let[k,D]=l.treeBox;_t.init(new mt(new J(...k),new J(...D))),So.trunk&&(So.trunk.x=M[0],So.trunk.z=M[2])}let S=B.base,Q={tex:C,box:new vt(S[0]+B.x0,S[1]+B.y0,1/(B.x1-B.x0),1/(B.y1-B.y0))};for(let k of jd({grown:l,atlas:R,barkMap:_,leafCutout:Bf,domes:y.masses,sun:Lt,shadow:Bt,shadowFrag:yo,tree:_t,time:fo.t,paint:Q,trunk:{cutY:T,uv:l.run,base:M},wind:Ss,sceneSun:Lt,sceneLive:eo}))Ke.add(k)}(async()=>{so({type:"stage",stage:"warming"});let l=Promise.resolve(null);Yt&&(l=Yt.build().catch(Q=>(console.error("station failed",Q),null)));try{await d()}catch(Q){console.error("meadow",Q),dr("The meadow could not load.");return}let y=await l;Yt&&y&&(va.add(Yt.picnic),va.add(Yt.seat)),await yn(),va.update(Pe),Lf.update(Pe),wl.update(Pe);let B=u1(Ve,Ke,Pe,{hides:Bi?.from(Pe.position)?Q=>Bi.hides(Q):null,boxes:Q=>zo.boxesNow(Q)});try{await cn.prepare(Ke,Pe,B.now)}catch(Q){console.warn("compileAsync",Q)}Je.compiled=performance.now();let C=[];if(Xl(Ke,Q=>{!Q.isDataTexture&&!Q.isVideoTexture&&!Q.isCubeTexture&&Q.version&&Q.image?.width&&Q.image?.height&&Q.image.complete!==!1&&C.push(Q)}),await f1(je,C,Q=>so({type:"stage",stage:"warming",frac:.415+.15*Q})),Je.uploaded=performance.now(),Je.programs=await h1(je,yn),Je.bindings=performance.now(),!$e.has("capture")){let Q=h.filter(k=>k.visible&&!k.isSkinnedMesh&&!k.geometry.userData.dynamic&&!Array.isArray(k.material)&&k.geometry.attributes.position?.count>=16e3);if(Q.length){let k=D=>so({type:"stage",stage:"warming",frac:.565+.185*D});await Jl(Ve,je,Ke,new Ut,Q,"island",null,k).catch(D=>console.warn("island staging",D))}}Je.staged=performance.now(),so({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(Q=>requestAnimationFrame(Q));let M=performance.now();tA(),Je.warm=[Math.round(performance.now()-M)],so({type:"stage",stage:"warming",frac:.94});let T=A1(je.getContext());if(bt.pending){let Q=bt.pending;await bt.prepare(Q,yn),bt.pending=null;let k=G1(F=>pn(F,Lt,Bt,eo));if(Ke.add(k),Xo.push(k),va.add(k),Ue&&(k.castShadow=!1,wn.push(k)),!Q.castShadow){let F=W1(bt);F&&(Ke.add(F),wn.push(F))}let D=Q.userData.lodPending;if(D&&gr){Q.userData.lodPending=null;for(let F of["near","far"])D[F]&&(D[F]=bt.line.thin(D[F]));Q.userData.lod={near:D.near,far:D.far,on:"near"},Q.geometry.setIndex(D.near),gr.add(Q)}}await T,so({type:"stage",stage:"warming",frac:1}),await yn(),Je.warmed=performance.now(),$l(Ke,je,ba),setTimeout(()=>$l(Ke,je,ba),15e3),Je.ready=performance.now(),setTimeout(()=>d1(je,B.later,Q=>cn.prepareOne(Q,Ke,Pe)).then(Q=>{Je.allPrograms=[Q,performance.now()]},Q=>console.warn("later shaders",Q)),250),!$e.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let Q=document.querySelector("meta[name=rooms]")?.getAttribute("content");Q&&!$e.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:Q,fetchPriority:"low"}))},4e3),Yt&&y&&import("./host-MPY4BTQ4.js").then(({createSeat:Q})=>{lo=Q({renderer:je,camera:Pe,scene:Ke,station:Yt,sea:Un,pano:xr.panoTex,onChange:k=>{bs.setQuiet(k),k||(Pe.fov=Mn.fov0,Pe.updateProjectionMatrix(),Cn.releaseMovement(),Cn.syncFromCamera())}}),ut&&(window.FISHSEAT=lo),lo&&$e.get("fish")==="seat"&&lo.sit()}).catch(Q=>console.warn("the fishing seat did not load",Q)),Yt&&ut&&(window.STATION=Yt);let R=(Q,k)=>Math.round(Je[k]-Je[Q]);console.info(`load: fetch ${R("t0","fetched")} ms, parse ${R("fetched","parsed")} ms, build ${R("parsed","visited")} ms, finish ${R("visited","ready")} ms (warm-up included)`),window.T_LOAD=Je;let _=document.getElementById("loading");if(_.style.opacity=0,setTimeout(()=>_.remove(),700),so({type:"ready"}),ng.ready(),gr&&!$e.has("fulldetail")&&Oh(Ke),Ql.ready(),ut&&$e.get("off")){let Q=new Set($e.get("off").split(","));if(Q.has("post")&&rg(!1),Q.has("mirror")&&(lt.noMirror=!0),Q.has("shadow")&&(je.shadowMap.enabled=!1),Q.has("meadow"))for(let{mesh:k}of fn)k.visible=!1;Q.has("tree")&&Ke.traverse(k=>{k.isMesh&&k.geometry.attributes._tree_id&&(k.visible=!1)}),Q.has("water")&&Un&&(Un.visible=!1),console.info("off: "+[...Q].join(", "))}if(Bs.loadAsync("./fish.glb?v="+bn).then(Q=>{let k=null;Q.scene.traverse(D=>{D.isMesh&&!k&&(k=D)}),k&&bs.leap.setModel(k)}).catch(Q=>console.warn("fish.glb did not load; no fish leaps",Q)),w){for(let Q of w)zo.has(Q.o)&&(Q.corners=Q.positions.slice());Je.lightenPending=!0,m2(w,{workerUrl:new URL("./simplify-worker.js?v="+Wn,import.meta.url).href,ratio:.04,error:.4,fine:{errors:fy,moving:xa.filter(Q=>Q.customDepthMaterial?.customProgramCacheKey?.()==="wood-depth-v346"||Q===bt.mesh||Q===bt.pending)}}).then(Q=>{Je.mirrorFar=Q;for(let k of w)k.o.userData.lod&&Ff.add(k.o),k.corners&&(zo.levelsOf(k.o,k.corners),k.corners=null);console.info("mirror levels (desktop): "+Q.map(k=>`${k[0]} ${k[1]} -> ${k[2]}`).join("; ")+` in ${Q[0]?Q[0][3]:0} ms`)},Q=>console.warn("mirror levels failed; the mirror keeps every triangle",Q)).finally(()=>{Je.lightenPending=!1})}let S=()=>{if(!xi)return;let Q=bf(Ke,1500,D=>g(D)||xi.some(F=>F.o===D)).filter(D=>D.geometry.attributes.position.array),k=bt.mesh?.userData.lod?[bt.mesh]:[];p2([...xi,...Ef([...Q,...k])],{workerUrl:new URL("./simplify-worker.js?v="+Wn,import.meta.url).href,each:D=>{D.o.userData.lod.fine&&bl.add(D.o),zo.has(D.o)&&zo.levelsOf(D.o,D.positions)}}).then(D=>{Je.eyeLevels=D,console.info("eye levels (phone): "+D.map(F=>F.join(" ")).join("; ")+` in ${D.ms} ms`)},D=>console.warn("no eye levels; the near ones stay",D))};if(On?.length||S(),On&&On.length){Je.lightenPending=!0;let Q=(bt.mesh||bt.pending)&&(bt.mesh||bt.pending).geometry;d2(On,p,{workerUrl:new URL("./simplify-worker.js?v="+Wn,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([Q])}).then(k=>{Je.lightened=k;for(let D of On)D.userData.lod&&(gr.add(D),zo.levelsOf(D));console.info("lightened (phone): "+k.map(D=>`${D[0]} ${D[1]} -> ${D[2]} near / ${D[3]} far tris`).join("; ")+` in ${k[0]?k[0][4]:0} ms`)},k=>{console.warn("lightening failed; the phone keeps every triangle",k),Na(Ke,new Set([(bt.mesh||bt.pending)&&(bt.mesh||bt.pending).geometry]))}).finally(()=>{Je.lightenPending=!1,Je.lighten=performance.now(),S()})}if(In.readyAt||(In.readyAt=performance.now()),Ue){let Q=new uo,k=new Ze,D=new Vt;bt.seen=()=>{let F=bt.mesh;return!F||F.castShadow||!F.visible?!!F&&F.castShadow:(F.geometry.boundingSphere||F.geometry.computeBoundingSphere(),D.copy(F.geometry.boundingSphere).applyMatrix4(F.matrixWorld),D.radius+=1,k.multiplyMatrices(Pe.projectionMatrix,Pe.matrixWorldInverse),Q.setFromProjectionMatrix(k),Q.intersectsSphere(D))}}$e.get("tier")==="phone"&&Sn.wholeLadder()})()},e=>{$i(kf),console.error("island_world.glb failed to parse",e),dr("The island could not load.")});var og=!0,cn=wp({renderer:je,samples:ut&&+$e.get("msaa")||(Ue&&!Wf?4:2),halfKuwahara:!1});H2=!0;l1(cn.target);ut&&(window.POST=cn);var ng=pp({renderer:je,scene:Ke,extraTextures:ba,build:Wn,overlay:$e.has("stats"),tier:()=>({memory:Ue,touch:document.body.classList.contains("touch"),applied:In.applied,ladderOn:In.on}),load:()=>Je,targets:()=>{let e=je.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...cn.targets()),Un){let n=Un.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return wi.light&&wi.light.shadow.map&&t.push({name:"shadow",w:wi.light.shadow.mapSize.x,h:wi.light.shadow.mapSize.y,bpp:8}),Il.cache&&t.push({name:"shadow cache",w:Il.cache.width,h:Il.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(fo.on=!1);q2();function rg(e){og=e}var{SUN:wi,placeSun:Iy,setLiveLight:ag,updateShadowMapSize:Cy,updateShadowUniforms:Sy}=Gp({scene:Ke,oilSun:Lt,plasterLive:eo,visibleSunOn:Uf,shadow:Bt,knobs:lt}),Il=Op({renderer:je,light:wi.light,knobs:lt});ut&&(window.SHADOW_CACHE=Il);{let e=je.shadowMap,t=e.render,n=_t,o=new ze,r=n.uBranch.value.map(()=>new ze);e.render=function(...a){if(!(Ue&&lt.shadowHold&&lt.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,a);let s=n.uFlutter.value,i=[Et.heave.value,Et.roll.value,Et.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((h,u)=>{r[u].copy(h),h.set(0,0)}),n.uFlutter.value=0,Et.heave.value=Et.roll.value=Et.pitch.value=0;try{return t.apply(this,a)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((h,u)=>h.copy(r[u])),n.uFlutter.value=s,[Et.heave.value,Et.roll.value,Et.pitch.value]=i}}}if(ut){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:J,MathUtils:Dt,camera:Pe,FLY:Mn,setCamMode:U2,restoreHero:Kf,LOOKAT:Vf,HOME_DROP:P2,postMat:cn.material,Wind:Ss,WIND:fo,placeSun:Iy,HORIZON:iy,applyHorizon:W2,COLLIDE:So,groundY:co,windowVariants:Lc,TERRAIN_PROFILE:Ea,setPainterly:rg,setLiveLight:ag,VISIBLE_SUN:kl,BUILD:Wn})}var My=document.getElementById("fps"),Sf=0,Mf=performance.now(),Ei=performance.now(),ws=0,vl=0,Es=Sa;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Ei=performance.now()},{passive:!0});var S2=0,Rf=performance.now(),Qf=new J;function sg(){if(!Ye.door||Ye.state==="ready"||Ye.pending||$e.has("nohouse"))return;Pe.getWorldDirection(Qf);let e=!1;for(let t of Ye.doors){let n=t.x-Pe.position.x,o=t.z-Pe.position.z,r=Math.hypot(n,o);r>30||Math.abs(Pe.position.y-t.y)>3||(Ye.state==="idle"&&r<20&&Ye.prefetch(),r<4.5&&n*Qf.x+o*Qf.z>.35*r&&(e=!0))}Ye.byDoor=e,e?Kr().show(Ye.state==="failed"?"try again":VA.in,()=>{Mn.on||U2("fly"),Cn.releaseMovement(),Ye.pending=!0,Kr().show("0%",null),Ye.state==="failed"&&(Ye.state="idle"),Ye.load()}):Kr().hide()}var xl=m1(je.getContext()),M2={position:new J,rotation:new oo,projection:new Ze,w:0,h:0,remember(){this.position.copy(Pe.position),this.rotation.copy(Pe.quaternion),this.projection.copy(Pe.projectionMatrix),this.w=je.domElement.width,this.h=je.domElement.height},unchanged(){return this.w===je.domElement.width&&this.h===je.domElement.height&&this.position.distanceToSquared(Pe.position)<1e-8&&1-Math.abs(this.rotation.dot(Pe.quaternion))<1e-10&&this.projection.equals(Pe.projectionMatrix)}};je.setAnimationLoop(e=>{if(!Je.ready)return;let t=xl.ready(),n=performance.now(),o=Ye.pending&&Ye.state==="loading";if(o&&(Kr().show(Math.min(99,Math.round(100*Ye.progress))+"%",null),(!t||!Sn.resizePending)&&M2.unchanged()&&(xl.slow||Ye.view?.covered(Pe)))){vl=ws=0,Rf=n;return}Cn.active()&&(Ei=n);let r=!(lo&&lo.busy)&&n-Ei>(Es?2e4:2e3),a=lt.dragFps!==!1&&n-Ei<400,i=r&&window.HOUSE_WALK?.cat?.inAction()?Es?1e3/30:1e3/60:Es?1e3/20:1e3/30,h=o?1e3/12:r?i:Es&&!a?1e3/30:0;if(ut&&(window.__rest={idle:r,minInterval:h,sinceInput:Math.round(n-Ei),touch:Es}),e>0||(e=n),h||(ws=0),h){if(e<ws-4)return;ws=e-ws>h?e+h:ws+h}let u=performance.now(),A=vl?e-vl:u-Rf;vl=e;let f=A/1e3,c=Math.min(f,r?1/15:1/30),m=Math.min(f,.1);In.on&&In.readyAt&&u-In.readyAt>3e3&&!r&&!o&&Sn.tierStep(A,u,Es?40:20),In.readyAt&&ng.frame(A),Rf=u,fo.on&&(S2+=c,Ss.step(c),Eo.step(c),_t.step(c),bt.step(c)),fo.t.value=S2,xr.update(m),bs.update(m),Jf.update(m),Sl.update(m),t&&ig(),lo&&lo.busy?lo.tick(m):(Mn.on?K2(m):Y2(m),sg(),Ca.tick(m)),Cl.update(Pe.position,u/1e3),u-Mf>=500&&(My.textContent=`${Math.round(Sf*1e3/(u-Mf))} fps \xB7 wind ${Ss.U.toFixed(1)} m/s`,Sf=0,Mf=u),!Mn.on&&!(lo&&lo.busy)&&(qf.update(),V2(null)),lo&&lo.near(Pe.position),t&&(Sf++,tA(e),Ye.state==="loading"||Ye.state==="idle"&&Ye.byDoor?(M2.remember(),xl.submitted()):xl.clear())});var yl=!0,R2=-1,Q2=0,Gf=0;function ig(){Sn.resizeForFrame()&&(Pe.aspect=innerWidth/innerHeight,Mn.fov0=O2(Pe.aspect),lo?.busy||(Pe.fov=Mn.fov0),W2())}function tA(e=performance.now()){Sn.resizePending&&ig(),window.HOUSE_WALK?.cat?.advance(e),Cs&&lt.treePrune!==Cs.mode&&Cs.apply(lt.treePrune),Gf++;let t=.5*je.domElement.height*Math.abs(Pe.projectionMatrix.elements[5]),n=En.update(Math.hypot(Pe.position.x-_t.cx,Pe.position.z-_t.cz),t);if(En.main(),Ue){El.update(Pe);let i=gr.update(Pe),h=performance.now();(lt.shadowHold&&lt.shadowEveryFrame!==!0?i||Math.abs(n-R2)>.05||h-Q2>4e3:lt.shadowEveryFrame!==!1||(Gf&1)===1)&&(yl=!0,R2=n,Q2=h),je.shadowMap.autoUpdate=!1,je.shadowMap.needsUpdate=yl,yl=!1}va.update(Pe)&&(yl=!0),lt.eyeLevel!==!1&&(Ff||bl)?.eye(Pe,t,lt.eyePx),Lf.update(Pe),wl.update(Pe);for(let i of bi)i.update(Pe);Ii&&Ii.updateCamera(Pe,Fr.level,lo?.busy,lo&&Yt.SEAT),Cy(),Sy(),Th(fo.t.value),Rl.value=lt.lodOff?0:1,lt.mirrorKeep!==void 0&&(Zf.value=lt.mirrorKeep),jl(Pe,1,Rl.value>=.5,lt.lodRangeOff),eA.update(Pe),yi?.update(Pe,je);let o=window.HOUSE_WALK,r=(o?o.byClosedWall:Ye.byDoor)&&lt.doorView!==!1&&Ye.view,a=lt.roomView!==!1&&o?.windows,s=lo?.seated&&!Ue&&je.shadowMap.autoUpdate&&lt.bankShadows!==!1&&Wp(Pe,Lt.value,_t);try{if(s)for(let h of Pf)h.castShadow&&(Cf.push(h),h.castShadow=!1);let i=lt.sightLines===!1?null:_f;r&&r.begin(Pe,Un,fn,bi,i),a&&a.begin(Pe,o.doors,je.shadowMap,Xo,Un,fn,bi,lt.roomInMirror?null:wn,lt.roomRanges!==!1,i,Ye.view,lt.storeys!==!1?o.storeys:null),og?cn.render(Ke,Pe,lt):je.render(Ke,Pe)}finally{for(;Cf.length;)Cf.pop().castShadow=!0;ay(),a&&a.end(),r&&r.end()}}window.RENDER_ONCE=tA;ut&&(window.BODIES=zo);window.STEP=e=>{Mn.on?K2(e):Y2(e),sg()};window.HOUSE=Ye;k2();
