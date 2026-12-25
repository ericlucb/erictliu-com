import{$ as Hl,A as La,B as Fa,C as an,D as _l,E as Ll,F as Ni,G as GA,H as WA,I as Pi,J as UA,K as OA,L as qA,M as Fl,N as VA,O as KA,P as Gi,S as YA,X as jA,Z as JA,a as Kn,aa as XA,b as xt,ba as $A,c as DA,ca as ZA,d as qr,da as e1,ea as t1,fa as o1,g as xe,h as It,ha as Ha,i as Vr,ia as Nl,j as zA,ja as Wi,ka as Pl,l as Co,la as n1,ma as r1,n as Yo,na as Ui,o as Ao,oa as a1,p as Mn,pa as Oi,t as Li,u as Qn,v as _A,w as Fi,x as LA,y as FA,z as Er}from"./chunk-BQFBPGPH.js";import{a as Hi,b as Dl,c as HA,d as zl,e as NA,f as PA}from"./chunk-HOPYS33Z.js";import{$ as uA,A as Do,Ab as _i,B as Ta,Ba as gA,Bb as Vn,C as vr,Ca as zt,Cb as QA,D as eA,Da as Ri,E as tA,Ea as ki,F as oA,Fa as po,Fb as RA,G as nA,Ga as zo,H as rA,Hb as kA,I as aA,Ia as vA,J as sA,Ja as Ti,K as iA,Ka as Or,Kb as kl,L as Sl,La as Ot,Lb as TA,M as cA,Ma as xA,Mb as Tl,Na as yA,Nb as Xe,Oa as za,Pa as wA,Qa as qn,S as Ur,T as xr,U as mo,Ua as Ko,V as lA,W as fA,X as AA,Ya as EA,Z as Mi,Za as bA,_ as Ml,a as Pr,aa as Rt,b as Gr,ba as Fe,bb as BA,c as qf,ca as yr,cb as Ql,d as Vf,db as IA,eb as CA,f as Cl,fa as vt,fb as Di,g as ct,ga as wr,gb as SA,h as Kf,ha as dA,i as Yf,ia as eo,ib as zi,j as jf,ja as j,jb as jt,k as Jf,ka as pt,kb as Rl,l as Xf,la as Ut,m as $f,ma as Qi,n as Rs,na as tt,o as Un,ob as _a,pa as Da,q as On,qa as lt,sa as ft,t as Wt,ta as hA,ua as Ne,v as Si,va as mA,w as fo,wa as pA,x as Zf,xa as De,y as Wr,ya as ot,z as rn,za as Ie,zb as MA}from"./chunk-URGGDP5H.js";import"./chunk-WOT6VMZA.js";function s1(e,t,n=!0){let o=e.geometry,a=o.attributes._flower_root,i=o.index;if(!a||!i)return null;let s=[],l=[],h=new Map,u=o.attributes.position,A=new j;for(let w=0;w<i.count;w+=3){let b=i.getX(w),g=Math.floor(a.getX(b)/12)*128+Math.floor(a.getZ(b)/12),E=h.get(g);E||(E={box:new pt,indices:[],ordinal:[],far:[],starts:[]},h.set(g,E));let B=t?.get(b);if(B){for(let r=0;r<B.length;r+=3)l.push(w),E.starts.push(w);E.far.push(...B),s.push(...B)}E.ordinal.push(w);for(let r=w;r<w+3;r++){let y=i.getX(r);E.box.expandByPoint(A.fromBufferAttribute(u,y)),E.indices.push(y)}}if(h.size<2)return null;let f=s.length?Uint32Array.from(l):null;f&&o.setIndex(new Ne(new i.array.constructor(s),1));let c=e.matrixWorld.getMaxScaleOnAxis(),m=[];for(let[w,b]of h){let g=new ot;for(let[I,S]of Object.entries(o.attributes))g.setAttribute(I,S);let E=b.indices.length,B=new i.array.constructor(E+b.far.length);B.set(b.indices),B.set(b.far,E),g.setIndex(new Ne(B,1)),g.setDrawRange(0,E),g.boundingBox=b.box,g.boundingSphere=b.box.getBoundingSphere(new Ut);let r=b.box.clone().applyMatrix4(e.matrixWorld).getSize(A);g.boundingSphere.radius=(r.length()*.5+.52)/c;let y=new Ie(g,e.material);y.name=e.name+"_field_"+w,y.position.copy(e.position),y.quaternion.copy(e.quaternion),y.scale.copy(e.scale),y.updateMatrix(),y.matrixAutoUpdate=!1,y.customDepthMaterial=e.customDepthMaterial,y.castShadow=e.castShadow,y.receiveShadow=e.receiveShadow,y.renderOrder=e.renderOrder,y.userData=e.userData,e.parent.add(y);let x=b.box.clone().applyMatrix4(e.matrixWorld);m.push({mesh:y,ordinal:Uint32Array.from(b.ordinal),offset:E,region:x,far:b.starts.length?Uint32Array.from(b.starts):null,small:!1})}o.boundingSphere||o.computeBoundingSphere();let d=o.boundingSphere.clone().applyMatrix4(e.matrixWorld);function v(w,b){let g=0,E=w.length;for(;g<E;){let B=g+E>>>1;w[B]<b?g=B+1:E=B}return g*3}function p(w){let b=n?o.drawRange.count:1/0,g=w.position.distanceTo(d.center)>d.radius+21;e.visible=g,g&&f&&o.setDrawRange(0,v(f,b));for(let E of m){let{mesh:B,ordinal:r,offset:y,region:x,far:I}=E;if(g){E.small=!!I,B.visible=!1;continue}E.small=I&&x.distanceToPoint(w.position)>(n?E.small?10:13:E.small?15:19);let S=v(E.small?I:r,b);B.geometry.setDrawRange(E.small?y:0,S),B.visible=S!==0}}return{meshes:m.map(w=>w.mesh),update:p}}var ks=2*Math.PI,{sin:sn,cos:Na}=Math,Kr=e=>e-Math.floor(e),Pa=e=>Math.min(1,Math.max(0,e));function U2(e){let t=atob(e),n=new Uint8Array(t.length);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);let o=new Float32Array(n.buffer),a=[];for(let i=0;i<o.length;i+=8)a.push({x:o[i],y:o[i+1],z:o[i+2],n:o[i+3],dx:o[i+4],h:o[i+5],dz:o[i+6],yellow:o[i+7]<0?void 0:o[i+7]>0});return a}async function i1(e,t){let n=e.geometry;if(!n.userData.plants)return!1;let o=new Map,a=U2(n.userData.plants),i=new j,s=e.matrixWorld.clone().invert(),l=a.length*86,h=new Float32Array(l*3),u=new Float32Array(l*3),A=new Uint16Array(l*2),f=new Uint16Array(l),c=new Uint8Array(l),m=new Uint8Array(l),d=new Uint8Array(l),v=new Uint32Array(a.length*3*80),p=0,w=0,b=0;function g(B,r,y){v[w++]=B,v[w++]=r,v[w++]=y}for(let B of a){let te=function(ne,ve,Ae,Qe,K,fe,be,Te){let Re=p++;return i.set(ne,ve,Ae).applyMatrix4(s),h[Re*3]=i.x,h[Re*3+1]=i.y,h[Re*3+2]=i.z,u[Re*3]=r,u[Re*3+1]=y,u[Re*3+2]=x,A[2*Re]=Math.round(65535*Pa(fe)),A[2*Re+1]=Math.round(65535*Pa(be)),f[Re]=Math.round(65535*Pa(Qe)),c[Re]=K,d[Re]=H,m[Re]=Math.round(255*Pa(Te/1.5)),Re},$=function(ne,ve,Ae,Qe,K){let fe=te(ne,ve,Ae,Qe,0,0,K,.74);te(ne,ve,Ae,Qe,0,1,K,1.08),Z>=0&&(g(Z,Z+1,fe),g(fe,Z+1,fe+1)),(K===0||K===.61||K===.95||K===1)&&oe.push(fe),Z=fe},ge=function(ne,ve,Ae,Qe,K,fe,be,Te){let Re=Na(ne),nt=sn(ne),We=ve*Re-Ae*nt,et=ve*nt+Ae*Re,de=We*he+Qe*ue;return te(V+W*(M*de-_*et),O+W*(Qe*he-We*ue),Y+W*(_*de+M*et),1,K,fe,be,Te)};b&&!(b%32)&&await t(),b++;let{x:r,y,z:x}=B,I=Kr(sn(21.92*r+43.17*x)*31415.926),S=Kr(I*23.47),R=Kr(I*137.16),k=Kr(I*317.13)*ks,M=Na(k),_=sn(k),C=sn(1.13*r+.62*x)*sn(.84*x-.45*r),Q=I<.1+.15*Math.max(0,C)?3:I>.96+.1*Math.min(0,C)?4:B.yellow??S>.5?2:1,T=Q===4,L=Q===2,F=Q===3,D=B.n&&B.h/B.n>.13&&B.h/B.n<.65,P=(D?B.h/B.n:.32+.1*S)*(.96+.28*(R-.42)+.068*C+(T?.19:L?-.04:F?-.08:0)),W=(.046+.018*S)*Pa(P*3.8+.14)*(T?.66:F?.77:L?.87:1),H=Math.round(255*Pa(P*2.45)),N=D?Math.min(.76,.57*P/Math.max(.001,Math.hypot(B.dx,B.dz)/B.n)):0,G=D?B.dx*N/B.n:.07*M,U=D?B.dz*N/B.n:.07*_,q=(T?.07:.022)+.012*S,V=r+G+M*q,O=y+P,Y=x+U+_*q,ee=p,ae=[],oe=[];o.set(ee,ae);let Z=-1;for(let ne of[0,.32,.61,.82]){let ve=ne*ne,Ae=ne*(1.16-.16*ne),Qe=T?.028*ve:q*ve,K=r+G*Ae+M*Qe,fe=y+ne*P,be=x+U*Ae+_*Qe;if($(K,fe,be,ve,ne),ne===0||ne>.7)continue;let Te=k+(ne<.5?2.56:-.42)+R*.8,Re=Na(Te),nt=sn(Te),We=(ne<.5?.096:.072)*(.71+.49*S),et=(mt,dt,Pt,At)=>te(K+(Re*mt-nt*dt)*We,fe+Pt*We,be+(nt*mt+Re*dt)*We,ve,6,.5+dt*1.98,mt,At),de=et(0,0,0,.67),Pe=et(.51,-.24,.37,.87),Ge=et(.52,0,.31,1.18),rt=et(.55,.22,.4,.74),Ve=et(1,0,.73+R*.19,1.21);ae.push(de,Pe,Ve,de,Ve,rt),g(de,Pe,Ge),g(de,Ge,rt),g(Pe,Ve,Ge),g(Ge,Ve,rt)}T&&($(V-.073*M,O+.002,Y-.073*_,.86,.91),$(V-.046*M,O+.026,Y-.046*_,.96,.95),$(V-.022*M,O+.014,Y-.022*_,.995,.98)),$(V,O,Y,1,1);for(let ne=1;ne<oe.length;ne++){let ve=oe[ne-1],Ae=oe[ne];ae.push(ve,ve+1,Ae,Ae,ve+1,Ae+1)}let me=T?1.85+.28*S:.108+.5*Kr(I*52.1),he=Na(me),ue=sn(me),le=ge(0,0,0,-.145,7,.5,0,.68),Me=p;for(let ne=0;ne<5;ne++)ge(ne*ks/5,.306,0,.066,7,ne/4,1,.89+.19*sn(ne*3+k));for(let ne=0;ne<5;ne++)g(le,Me+ne,Me+(ne+1)%5);let ze=T||L||F?5:8,ke=T?1.25:L?.71:F?.28:.31+.12*R,se=ge(0,0,0,0,Q,.5,0,.73),pe=[];for(let ne=0;ne<ze;ne++){let ve=I*ks+ks*ne/ze,Ae=.91+.167*Kr(I*27+9.13*ne),Qe=(F?.335:T?.548:L?.5:.271)*Ae,K=ke*(.77+.47*Kr(ne*4.31+17*I)),fe=.99+.161*Na(ve+k-.45)+.103*sn(ne*71.3+I),be=(Pe,Ge,rt,Ve)=>ge(ve,Pe*Ae,Ge*Qe,rt,Q,.5+.5*Ge,Pe,Ve*fe),Te=be(.43,-.89,.39*K,.85),Re=be(.45,.91,.42*K,.98),nt=be(.748,-1,.8*K+.09,1.12),We=be(.787,.98,.82*K+.073,.96),et=be(.96,-.491,K+.032,1.18),de=be(1,.4,.906*K,1.02);if(pe.push(nt,de),L||T){let Pe=be(.591,0,.34*K,.81);g(se,Te,Pe),g(se,Pe,Re),g(Te,nt,Pe),g(nt,et,Pe),g(Pe,et,de),g(Pe,de,We),g(Pe,We,Re)}else g(se,Te,Re),g(Te,nt,et),g(Te,et,Re),g(Re,et,de),g(Re,de,We)}for(let ne=0;ne<pe.length;ne++)ae.push(se,pe[ne],pe[(ne+1)%pe.length]);let re=ge(0,0,0,0,5,.5,.5,.48),ie=ge(0,0,0,T?.53:L?.302:.244,5,.5,.5,1.19),Ce=p,Se=T?5:L?6:8,Be=T?.107:L?.163:.193+.022*S,_e=T?.344:L?.192:.122;for(let ne=0;ne<Se;ne++){let ve=ks*ne/Se;ge(ve,Be,0,_e+.025*(ne%2),5,.5+.5*Na(ve),.5+.5*sn(ve),.89+.137*sn(ve))}for(let ne=0;ne<Se;ne++){let ve=Ce+ne,Ae=Ce+(ne+1)%Se;g(ie,ve,Ae),g(re,Ae,ve)}}if(p>l||w>v.length)throw Error("Flower field exceeded its bounds");let E=(B,r,y,x=!1)=>n.setAttribute(B,new Ne(r.subarray(0,p*y),y,x));return E("position",h,3),E("_flower_root",u,3),E("uv",A,2,!0),E("_flower_flex",f,1,!0),E("flowerForm",c,1),E("flowerWind",d,1,!0),E("flowerTone",m,1,!0),n.deleteAttribute("normal"),n.setIndex(new Ne(p<=65535?Uint16Array.from(v.subarray(0,w)):v.subarray(0,w),1)),n.computeBoundingBox(),n.computeBoundingSphere(),o}var c1=`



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
`;var O2=.35,q2=.7,Ts={top:7.75,fall:.812,ridge:-3.52};function V2(e=0){let t=O2+e,[n,o]=xt.x,[a,i]=xt.z,s=Math.SQRT1_2,l=Math.hypot(1,Ts.fall),h=[[1,0,0,o-t],[-1,0,0,-n-t],[0,0,1,i-t],[0,0,-1,-a-t],[0,-1,0,-.05]];for(let u of[1,-1])for(let A of[1,-1]){let f=u>0?o-t:n+t,c=A>0?i-t:a+t;h.push([u*s,0,A*s,s*(u*f+A*c-q2)])}for(let u of[1,-1])h.push([0,1/l,u*Ts.fall/l,(Ts.top-1.3*e+u*Ts.fall*Ts.ridge)/l]);return h}var K2=.55;function Ds(e,t=0){let n=t?null:Ds(e,K2),o=new yr().setFromMatrix4(e),a=new j().setFromMatrixPosition(e),i=new j,s=V2(t).map(([w,b,g,E])=>(i.set(w,b,g).applyMatrix3(o),[i.x,i.y,i.z,E+i.dot(a)])),l=s.length,h=new Float64Array(l),u=Float64Array.from(s.flat()),A=e.clone().invert(),f=0,c=0,m=0;function d(w){if(i.copy(w).applyMatrix4(A),i.x>xt.x[0]-.1&&i.x<xt.x[1]+.1&&i.z>xt.z[0]-.1&&i.z<xt.z[1]+.1)return!1;n?.from(w),f=w.x,c=w.y,m=w.z;for(let b=0;b<l;b++)h[b]=s[b][0]*f+s[b][1]*c+s[b][2]*m-s[b][3];return!0}function v(w,b,g){let E=0,B=1;for(let r=0,y=0;r<l;r++,y+=4){let x=h[r],I=u[y]*w+u[y+1]*b+u[y+2]*g-u[y+3];if(x>0){if(I>=0)return!1;let S=x/(x-I);S>E&&(E=S)}else if(I>0){let S=x/(x-I);S<B&&(B=S)}if(E>=B)return!1}return!0}function p({min:w,max:b}){if(!v((w.x+b.x)/2,(w.y+b.y)/2,(w.z+b.z)/2))return!1;for(let g=0;g<8;g++)if(!v(g&1?b.x:w.x,g&2?b.y:w.y,g&4?b.z:w.z))return!1;return!0}return{from:d,hides:p,through:v,solid:!0,self:n}}var{cos:qi,sin:Ga,abs:l1,PI:Y2}=Math,Yn=-1.921;function f1(e,t,n){function l(A,f,c,m,d,v,p=.004){let w=xe(...A),b=xe(...f).sub(w),g=b.length();b.normalize();let E=(l1(b.y)>.92?xe(0,0,1):xe(0,1,0)).cross(b).normalize(),B=b.clone().cross(E),r=c/2,y=m/2,x=p,I=[[-r,-y+x],[-r+x,-y],[r-x,-y],[r,-y+x],[r,y-x],[r-x,y],[-r+x,y],[-r,y-x]],S=Ga(8*v)*.246,R=qi(7*v)*.726,k=(_,C)=>{let[Q,T]=I[C%8],L=w.clone().addScaledVector(b,g*_).addScaledVector(E,Q).addScaledVector(B,T),F=L.z<.798?.63:1,D=.53+.29*(1+T/y)+.18*l1(Q)/r+.06*qi(v);return t(L,d,F*D,g*(_-.5)+S,R+.73*T+.64*Q,-42,v)},M=e.mark().vertex;for(let _=0;_<8;_++)k(0,_),k(1,_);for(let _=0;_<8;_++){let C=M+_*2,Q=M+(_+1)%8*2;e.face(C,Q,C+1,Q+1,!1),_>0&&_<7&&(e.face(M,Q,C,void 0,!1),e.face(M+1,C+1,Q+1,void 0,!1))}for(let _=0;_<16;_+=4){let C=M+_,Q=M+(_+4)%16;e.farFace(C,Q,C+1,Q+1)}e.farFace(M,M+12,M+4,M+8),e.farFace(M+1,M+5,M+13,M+9)}function h(A,f,c,m){e.grid(3,8,(d,v)=>{let p=It*d,w=m*(1-.93*v*v*v),b=xe(A+w*qi(p),f+w*Ga(p),c+m*(1.71*v-1.56*v*v)-.001);t(b,v===1?5650464:v>0?13215074:5390387,.95+.31*Ga(p))},!1)}let u=Yn;for(let A of[-1,1]){let f=u+A*.322;l([f,.239,.746],[f,.436,.746],.049,.093,6571570,2),l([f,.386,.738],[f,.386,1.062],.062,.034,7557691,5),l([f,.267,.77],[f,.379,.997],.041,.036,7557691,6),h(f,.252,.793,.007)}l([u-.482,.413,.888],[u+.482,.413,.888],.328,.028,7557691,4),l([u-.478,.504,.769],[u+.478,.504,.769],.031,.153,6571570,1);for(let A of[-1,1]){let f=u+A*.474;l([f,.497,.747],[f,.497,1.023],.036,.177,8476727,A+4),l([f,.59,.74],[f,.59,1.028],.058,.03,9727815,A+7)}l([u-.492,.459,1.038],[u+.492,.459,1.038],.038,.084,8476727,3),l([u-.492,.544,1.038],[u+.492,.544,1.038],.038,.084,8476727,6),l([u-.5,.421,1.042],[u+.5,.421,1.042],.049,.021,6767919,8),l([u-.512,.59,1.043],[u+.512,.59,1.043],.058,.03,9727815,7);for(let A of[-1,1])for(let f of[.461,.536])h(u+A*.466,f,1.057,.006);e.grid(5,21,(A,f)=>{let c=.562+.008*Ga(Y2*f)+.004*Ga(27*A+4*f)+.003*qi(28*f+A),m=xe(u+(A-.5)*.932,c,1.026-.247*f);t(m,n(4732704,6309936,f),.64+.18*Ga(13*A+6*f),2*A-1,f,-85,0)},[3,2])}var{cos:st,sin:Ue,abs:Vi,PI:go}=Math,j2=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],Gl=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],J2=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function Wa(e,t,n,o){return a=>{let i=1-a;return e.clone().multiplyScalar(i*i*i).addScaledVector(t,3*i*i*a).addScaledVector(n,3*i*a*a).addScaledVector(o,a*a*a)}}function A1(e,t=[]){let n=[],o=new lt,a=new lt,i=[{vertex:0,near:0,far:0}],s=(g,E,B)=>o.set(g).lerp(a.set(E),B),l=xe(0,0,0),h=0,u=0;function A(g,E,B=1,r=0,y=0,x=0,I=0){let S=e.point(l.set(g.x+h,g.y-u,g.z),E,B);return n.push(Math.round(127*r),Math.round(127*y),x,Math.round(125*Ue(I*19.3))),S}function f(g,E,B,r,y){let x,I,S;e.grid(r,4,(R,k,M)=>{if(!M){x=g(k);let T=g(k+.001).sub(g(k-.001)).normalize();I=T.clone().cross(xe(1,0,.47)).normalize(),S=T.cross(I)}let _=It*R,C=E+(B-E)*k,Q=x.clone().addScaledVector(I,C*st(_)).addScaledVector(S,C*Ue(_));A(Q,s(4608817,9349972,k),.86+.26*st(_+.5),2*R-1,k,0,y)},[1,r>7?4:3])}function c(g,E,B,r,y,x,I=!1){let S=st(E),R=Ue(E),k=.59*Ue(x*7),M=Ue(x*3.4)>.26,_=I?M?5276754:9675598:M?7379288:10990417,C=I?4:B>.105?7:5,Q=I?2:4;e.grid(C,Q,(T,L)=>{let F=2*T-1,D=Vi(F),z=Ue(go*(.005+.99*L)),P=.96+.046*Ue(L*27+x)+.043*Ue(L*35+F),W=I?1+.13*Ue(11*L+x)+.086*st(7*L):1,H=r*W*z**(I?.62:.86)*(.54+.97*L)*F*P,N=L*B,G=.218*B*Ue(x*4)*L*L,U=k+.53*Ue(x*6+.7)*L+.128*Ue(7*L+x),q=H*st(U)+G,V=y*L+B*(.26*Ue(L*go*.97)-.095*L*L)+H*Ue(U)+r*z*(.163*D+.132*Ue(L*8+x)*F),O=g.clone().add(xe(S*N-R*q,V,R*N+S*q));O.z=Math.max(.818,O.z);let Y=M?1129520:1327920,te=(.192+.73*L)*(.93+.15*Ue(x)),ee=.61+.28*L+.23*st(E),ae=(I?.98:1.06)*ee*(1-.22*F+.14*D+.09*Ue(L*7+x))*(.58+.51*Math.min(1,Math.max(0,(O.y-.54)*6.9)));A(O,s(Y,_,te),ae,F,L,42,x)},[Q,Math.ceil(C/2)])}function m(g,E,B){let[r,y,x,I,S,R,k,M,_,C]=g,Q=C>1,T=xe(Yn+r,y,x),L=xe(I,S,R).normalize(),F=xe(0,1,0).cross(L).normalize(),D=L.clone().cross(F),z=O=>F.clone().multiplyScalar(st(O)).addScaledVector(D,Ue(O)),P=(O,Y,te)=>T.clone().addScaledVector(L,k*Y).addScaledVector(z(O),k*te),W=B*3.81,H=E.clone().lerp(T,.43).add(xe(.03*Ue(B),.024,-.019*st(B*4))),N=Wa(E,H,P(0,-1.06,0),T);f(N,.0039,.0027,8,B);let G=Math.atan2(x-E.z,Yn+r-E.x);for(let O=0;O<(Q?1:3);O++){let Y=.229+O*.176+.026*Ue(B),te=.096+.021*st(B*7+O)-.017*O,ee=G+(O%2?1:-1)*(1.14+.45*st(B+O));c(N(Y),ee,te,te*(.298-.022*O),.034-.005*O+.022*st(B*6+O),B+2.16*O)}for(let O=0;O<5;O++){let Y=W+O*It/5,te=z(Y-go/2);e.grid(4,2,(ee,ae)=>{let oe=2*ee-1,Z=-.195+.255*ae+(Q?.56*ae*ae:-.082*ae*ae),$=.036+(Q?.388:.516)*Ue(ae*1.78),me=P(Y,Z,$).addScaledVector(te,k*.15*oe*(.04+Ue(ae*go)));A(me,s(3167288,9083457,ae),ee===.5?1.14:.81,oe,ae,0,Y)},!1)}let[U,q,V]=j2[M];for(let O=0;O<_;O++){let Y=W+2.49*O,te=W+O*It/_+.078*st(Y*6),ee=z(te-go/2),ae=z(te),oe=.973+.064*st(Y*3),Z=(Q?.317:Ue(go/_)*.99)*(.94+.14*Ue(Y*7)),$=C+.11*Ue(Y*4)+.103*(O%2),me=.129*st(Y*5);e.grid(Q?4:8,Q?4:8,(he,ue)=>{let ge=2*he-1,le=Vi(ge),Me=ge*ge,ze=Z*(.049+Ue(go*(.009+.958*ue))**.59)*(.61+.798*ue),ke=ue*ue*ue,se=.045*(1-le)**3,pe=.021*st(ge*6+Y)+.011*Ue(ge*14+Y*4)-se,re=.038+oe*ue+ke*(pe-.044*Me),ie=.012+ue*(.14+$*ue)+ke*(me+.063*Ue(ge*6+Y)-.19)+Me*ze*(.33+.14*st(Y))+.119*ze*ge*(Ue(Y*8)+.61)+.011*ue*Ue(9*ge+Y*3);Q&&(re=.032+.38*Ue(2.55*ue),ie=.012+ue*1.04-.079*ke*Me);let Ce=T.clone().addScaledVector(ae,k*re).addScaledVector(ee,k*ze*ge).addScaledVector(L,k*ie),Se=ue<.5?s(U,q,Math.min(1,2.3*ue)):s(q,V,2*ue-1),Be=(.86+.052*ue+.081*st(te))*(.96+.129*ge+.087*st(2*go*ge+Y)*ue-.172*le**4);A(Ce,Se,Be,ge,ue,85,Y)},Q?[2,2]:[4,3])}if(Q){e.grid(3,8,(O,Y)=>{let te=P(O*It,.788+.279*Y,.245*st(go*.5*Y));A(te,s(U,q,Y),.69+.26*Y)},[2,3]);return}e.grid(4,12,(O,Y)=>{let te=O*It,ee=P(te,.026+.172*Ue(go*.5*Y),.186*st(go*.5*Y));A(ee,s(9782044,M===0?16761134:16230950,Y),.76+.42*Y+.12*Ue(te),2*O-1,Y,127,W)},[3,2]);for(let O=0;O<15;O++){let Y=W+O*It/15+.066*Ue(O*7),te=.029+.008*st(Y*8),ee=P(Y,.145+.044*Ue(Y*7),.234+.035*st(Y*7+W)),ae=P(Y,.032,.14),oe=z(Y-go/2),Z=ee.clone().addScaledVector(L,k*.034),$=ee.clone().addScaledVector(L,-k*.034),me=A(ae.clone().addScaledVector(oe,-k*.013),11883814),he=A(ae.clone().addScaledVector(oe,k*.013),11883814),ue=A(ee.clone().addScaledVector(oe,-k*.013),16766055),ge=A(ee.clone().addScaledVector(oe,k*.013),16766055);e.face(me,he,ue,ge,!1);let le=A(Z,16772225,1.34),Me=A($,12938258),ze=O%3===1?16759848:16765510;for(let ke=0;ke<4;ke++)A(ee.clone().addScaledVector(z(Y+ke*go/2),te*k),ze,.98+.14*Ue(Y+ke));for(let ke=0;ke<4;ke++){let se=Me+1+ke,pe=Me+1+(ke+1)%4;e.face(se,pe,le,void 0,!1),e.face(pe,se,Me,void 0,!1)}}}function d(g,E,B){let[r,y,x]=E,I=Math.atan2(x,r),S=xe(g.x+r,y,g.z+x),R=Wa(g,g.clone().add(xe(.065*r,.104,.017)),S.clone().add(xe(-.36*r,.027,-.26*x)),S);f(R,.004,.0021,5,B);for(let k=0;k<6;k++){let M=k*2.4+B,_=k>>1,C=.387+.227*_+.037*(k%2),Q=.113+.023*st(M)-.009*_,T=.052-.011*_+.038*Ue(4*M),L=I+(k%2?1:-1)*(.765+.481*st(M)+.26*_)+.298*Ue(B);c(R(C),L,Q,Q*(.287+.059*st(3*M)),T,M)}c(S,I+.132*Ue(B),.097+.028*Ue(B*8),.03,.016+.027*st(B),B)}function v(g){for(let{x:B,z:r,seed:y,shoots:x,heads:I,buds:S}of g){i.push(e.mark());let R=xe(Yn+B,.541,r),k=Wa(R,xe(R.x,.584,r+.011),xe(R.x-.025*Ue(y),.617,r),xe(R.x+.025*st(y),.655,r+.026));f(k,.0061,.0042,5,y);for(let M=0;M<x.length;M++){let _=y+M*.896,C=R.clone().add(xe(.043*st(_*3),0,.048*Ue(_)));d(C,x[M],_)}for(let M=0;M<S.length;M++)m([...S[M],5,1.18],k(.46+M*.16),y+2.35+M);for(let M=0;M<I.length;M++)m(I[M],k(.52+.148*M),y+.91*M)}for(let B=0;B<8;B++){let r=B*2.48+(g===Gl?.9:1.8),y=xe(Yn-.397+.112*B,.548,.969+.019*Ue(r)),x=y.clone().add(xe(.026*st(r),.097+.025*Ue(r*23),.051)),I=Wa(y,y.clone().add(xe(0,.059,.01)),x.clone().add(xe(.021,0,-.03)),x);f(I,.0029,.0023,4,r);for(let S=0;S<5;S++){let R=r+S*2.379;c(I(.641+.089*S),1.57+2.49*st(R),.096+.022*Ue(R),.032,.017+.013*st(R*3),R,!0)}}i.push(e.mark());let E=g===Gl?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[B,r,y,x]of E){let I=xe(Yn+B,.548,.951),S=xe(I.x+.332*y,.623,1.094),R=Wa(I,I.clone().add(xe(.014,.151,.061)),S.clone().add(xe(-.005,.046,0)),S),k=xe(I.x+y,r,1.104+.021*st(x)),M=Wa(S,S.clone().add(xe(.017,.48*(r-.623),.021)),k.clone().add(xe(.035*Ue(x),.031,.013)),k);f(R,.003,.0026,6,x),f(M,.0026,.0013,6,x);for(let C=0;C<3;C++){let Q=x+2.4*C;c(R(.31+.189*C),1.57+Ue(Q),.094+.019*Ue(Q),.033,.006+.026*st(Q),Q)}let _=Math.ceil((.66-r)*29);for(let C=0;C<=_;C++){let Q=C/_,T=M(Q),L=x+3.71*C,F=(.054+.014*st(L))*(1-.32*Q),D=C===_?.21*Ue(L):(C%2?1:-1)*(.794+.35*Ue(L)),z=-.143+.63*st(L*3);e.grid(5,4,(P,W)=>{let H=2*P-1,N=H*.413*F*Ue(go*(.005+.99*W))**.66*(1.36-.767*W),G=F*W-.29*Vi(N),U=xe(T.x+Ue(D)*G+st(D)*N,T.y-st(D)*G+Ue(D)*N,T.z+.28*F*Ue(go*W)+.24*Vi(N)+z*N+.25*G),V=C>=_-2?10795347:st(L)>.49?7442767:6133577;A(U,s(1654311,V,.36+.63*W),.834-.197*H+.127*Ue(L*7),H,W,42,L)},[4,3])}}f1(e,A,s)}v(Gl),h=5.838-Yn,u=.043,v(J2);let p=e.finish("Kitchen wildflowers"),w=p.geometry,b=new Int8Array(4*w.attributes.position.count);b.set(n,i[1].vertex*4);for(let g=0;g<t.length;g+=5)b.set([Math.round(127*t[g+1]),Math.round(127*Math.min(1,t[g+2])),t[g+3],Math.round(125*Ue(t[g+4]*19.3))],t[g]*4);return w.setAttribute("floret",new mA(b,4,!0)),X2(p,i,e.mark()),p}function X2(e,t,n){let o=e.geometry,a=o.attributes.position,i=xe(0,0,0),s=new tt,l=new po;for(let B=0;B<t.length;B++){let r=t[B],y=(t[B+1]??n).vertex;r.box=new pt;for(let x=r.vertex;x<y;x++)r.box.expandByPoint(i.fromBufferAttribute(a,x));r.box.expandByScalar(.195),r.wide=r.box.clone().expandByScalar(.15)}let h=null;e.onBeforeShadow=()=>{let B=e.userData.lod;B.near===o.index&&!o.drawRange.start&&o.drawRange.count===1/0&&(h=o.index,o.setIndex(B.far))},e.onAfterShadow=()=>{h&&o.setIndex(h),h=null};let{near:u,far:A}=e.userData.lod,f=t[1].near-t[1].far,c=new Ne(new u.array.constructor(A.count+f),1);c.array.set(u.array.subarray(0,t[1].near)),c.array.set(A.array.subarray(t[1].far),t[1].near);for(let B of[...t,n])B.mixed=B.far?B.far+f:0;let m=xe(Yn,.705,.924),d=xe(5.838,.662,.924),v=xe(0,0,0),p=!1,w=!1,b=null,g=xe(4.666,1.216,-8.097),E=(B,r)=>i.copy(B).applyMatrix4(e.matrixWorld).distanceToSquared(v)>r*r;e.onBeforeRender=(B,r,y)=>{if(o.drawRange.start||o.drawRange.count!==1/0||y.isArrayCamera||o.index!==u&&o.index!==A)return;let x=o.index===u?"near":"far";v.setFromMatrixPosition(y.matrixWorld),x==="near"&&E(m,6)&&E(d,6)&&(x=E(g,6)?"far":"mixed",o.setIndex(x==="far"?A:c),w=!0),s.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse).multiply(e.matrixWorld),l.setFromProjectionMatrix(s);let I=0,S=t.length;b||=Ds(new tt);let R=b.from(i.copy(v).applyMatrix4(s.copy(e.matrixWorld).invert())),k=_=>!l.intersectsBox(_.box)||R&&b.self.hides(_.wide);for(;I<S&&k(t[I]);)I++;for(;S>I+1&&k(t[S-1]);)S--;if(!I&&S===t.length)return;let M=(t[I]??n)[x];o.setDrawRange(M,(t[S]??n)[x]-M),p=!0},e.onAfterRender=()=>{w&&o.setIndex(u),w=!1,p&&o.setDrawRange(0,1/0),p=!1}}function u1(e){e.uniforms.uGardenBrush=Ao(),e.uniforms.uTimber=Co(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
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
    }`)}var{sin:He,cos:Ct,pow:d1,PI:br}=Math,zs={x:1.466,y:2.511,z:-8.026,pitch:.36};function m1([e,,t],n,o=null){let a=Vr({lod:!0}),i=[];[[-.19,2.44,1.52,.41,.23,-.56],[.78,2.17,1.22,.34,-.12,.44],[1.53,2.66,1.66,.43,.24,-.56],[2.44,2.04,1.27,.4,-.14,.55],[3.26,1.94,1.49,.34,.19,-.61],[4.13,2.55,1.63,.44,-.22,.48],[4.84,1.85,1.12,.29,.11,-.68],[5.43,2.21,1.3,.37,-.15,.5]].forEach(([h,u,A,f,c,m],d)=>{function v(g){let E=.135+u*g,B=c*(He(5*g)*g+.24*He(10*g));return xe(e+.156*(1-g)**5+E*Ct(h)-B*He(h),0,t+E*He(h)+B*Ct(h))}function p(g,E,B,r,y){a.grid(y?12:25,y?10:22,(x,I)=>{let S=2*x-1,R=g(I),k=He(15*I+d*13)*He(br*I),M=He(12*x+.6*He(5*I+d)+d)*(1-S*S),_=S*B*(1.12-I*.8)*(1+.07*k);R.x-=_*He(E),R.z+=_*Ct(E);let C=d1(1-I,y?1.7:5.2),Q=d1(Math.max(0,1-S*S),.92),T=r*(.8*C+.17*(1-I))+.04*k,L=Q*(T+.098)*(1+.055*M)-.086-.19*I**3;R.y=n(R.x,R.z)+L;let F=L<.084+.035*M+.041*k&&I>.29,D=.94+.084*M+.055*He(49*x+d+3*I)+.083*k,z=o?F?14014367:16775662:F?9602121:8807239;a.point(R,z,D*(.72+.32*Q+.043*S)),i.push(.02+.067*d+x*B*.59+.009*He(7*I+d),.05+.89*I-.017*M)})}p(v,h,f,A,!1);let w=v(.3+.047*He(17*d)),b=h+m;d%2===0&&p(g=>w.clone().add(xe(Ct(b)*1.29*g+c*He(7*g)*g,0,He(b)*1.29*g+.08*He(5*g))),b,.178,.287,!0)});let l=a.finish("Exposed tree roots");return o&&(l.geometry.setAttribute("uv",new De(i,2)),l.material.map=o),l}var $2=[.12,.42,.68,.88,.99,1,.86,.4],Z2=[.1,.42,.74,.93,.97,.78,.46,.02];function p1(e,t,n,o,a,i,s,l,h,u=!1){let A=u?$2:Z2,f=A.length-1;e.grid(f,4,(c,m,d,v)=>{let p=2*c-1,w=Math.abs(p),b=u?0:.05*He(m*23+h)+.04*He(m*37+p*2),g=A[v]*(1+b*w),E=m*m*m,B=u?m+E*(.05*w-.075*(1-w)**2+.02*He(p*7+h)):m-.03*w*m,r=u?(.52*p*p*g+m*m)*.64+E*(.1*He(p*4+h)-.16*w*w)+.06*He(h*3)*p:(.3*w*g+m*m)*.64+.1*w*He(m*15+h+p*2)*g,y=n.clone().addScaledVector(o,B).addScaledVector(a,p*g).addScaledVector(i,r);t(e.point(y,Ki(s,l,m),(u?.98+.05*p:1.04-.09*p-.05*w)*(.78+.3*m)),p,m,u?85:42,h)},[4,u?5:4])}var eg=new lt,tg=new lt,Ki=(e,t,n)=>eg.set(e).lerp(tg.set(t),Math.min(1,n*1.55)),h1=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function og(e,t,n,o,a,i,s,l,h,u){e.grid(h1.length-1,2,(A,f,c,m)=>{let[d,v]=h1[m],p=2*A-1,w=c===1?Math.max(0,d):d,b=.2*He(br*Math.max(0,d))-.17*d*d,g=n.clone().addScaledVector(a,s*w).addScaledVector(o,s*v*p).addScaledVector(i,s*(b-.24*v*Math.abs(p)));t(e.point(g,Ki(l,h,.18+.62*v*Math.abs(p)+.3*Math.max(0,d)),(c===1?1.26:.88+.14*p)*(.86+.12*Ct(u*5))),p,Math.max(0,d),42,u)},[2,3])}function ng(e,t,n,o,a,i,s,l=5){let h=o.clone().normalize(),u=xe(0,1,0).cross(h).normalize(),A=h.clone().cross(u);for(let c=0;c<l;c++){let m=It*c/l+s,d=a*(l===5?.54:.31),v=u.clone().multiplyScalar(Ct(m)).addScaledVector(A,He(m)).multiplyScalar(a*(1+.13*He(c*13+s))),p=A.clone().multiplyScalar(Ct(m)*d).addScaledVector(u,-He(m)*d);p1(e,t,n,v,p,h.clone().multiplyScalar(a*(.39+.26*Ct(5*c+s))),...i,s+c*2.4,!0)}let f=(c,m,d)=>n.clone().addScaledVector(h,a*m).addScaledVector(u,a*d*Ct(c)).addScaledVector(A,a*d*He(c));e.grid(3,8,(c,m)=>{let d=c*It;t(e.point(f(d,.02+.17*He(br*.5*m),.19*Ct(br*.5*m)),Ki(10115614,15905340,m),.78+.36*m+.1*He(d)),2*c-1,m,127,s)},[2,3]);for(let c=0;c<11;c++){let m=c*It/11+s,d=.17+.05*He(c*7),v=.27+.04*Ct(c*5+s),p=e.point(f(m,d-.03,v-.045),14257954,.9),w=e.point(f(m-.13,d+.02,v),16764764,1),b=e.point(f(m+.13,d+.02,v),15773754,1),g=e.point(f(m,d+.05,v+.045),16770442,1.1);e.face(p,w,b,g,!1)}}function g1(){let e=Vr({lod:!0}),t=[],n=(s,l,h,u,A)=>t.push(s,l,h,u,A),o=[14268539,16773589],a=[12546915,15314325],i=1.09;e.grid(3,24,(s,l)=>{n(e.point(xe(3.71+1.91*s,i+.007*He(br*l)+.0035*He(41*s+4*l)+.003*Ct(29*l+23*s),-8.178+.332*l),Ki(4140828,5915949,l),.62+.17*He(31*s+6*l)),2*s-1,l,-85,0)},[3,3]);for(let[s,l,h,u,A]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let f=xe(s,1.137,-8.051+.034*He(u)),c=xe(s,i-.004,f.z);for(let m=0;m<18;m++){let d=u+m*2.4,v=.095+.07*(.5+.5*He(m*4+u)),p=xe(v*He(d)+h*.5,l*(.48+.48*Ct(m*3.7))+.055,v*Ct(d)-.042),w=f.clone().addScaledVector(p,.31);e.tube(c,w,.0038,.0024,6844732,4,!1);let b=.029+.012*(.5+.5*He(m*2.3+u));p1(e,n,w,p,xe(b*Ct(d),.012*He(m),-b*He(d)),xe(.002,-.105,-.029),m%3?4807993:4875079,m%3?9281112:9218677,d)}for(let m of A){let d=f.clone().add(xe(h*.36+.055*Ct(m),.141,-.06+.033*He(m))),v=d.clone().add(xe(.073*He(m)+h,l+.053*Ct(4*m),-.084+.063*Ct(m)));e.tube(c,d,.004,.003,7963731,5,!1),e.tube(d,v,.003,.002,9543773,5,!1),zA(e,d,m,.017,.054,.083,5598023,10200425,.019);let p=u===3||u===5||u===7||u===15;ng(e,n,v,xe(.72*He(m),.61+.44*He(3*m),-.87),.037+.011*Ct(7*m),p?a:o,m,p?5:8)}}for(let[s,l,h,u]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let A=c=>xe(s+h*c+.024*He(c*6+s*4),1.205+.035*He(br*Math.min(1,c*5))-l*c,-8.185-.095*Math.min(1,c*5)-.012*He(c*7+s*9)),f=A(0);e.tube(xe(s-.01,i-.004,-8.115),f,.0036,.0034,7039551,4,!1);for(let c=1;c<=u;c++){let m=c/u,d=A(m),v=c*2.4+s*31,p=c%2?1:-1;e.tube(f,d,.0034-.0016*m,.0032-.0018*m,7039551,4,!1);let w=(.066-.026*m)*(1+.16*He(v)),b=p*(.62+.34*He(v*1.7))*(1-.45*(c===u)),g=xe(Ct(b),-He(b),.16*He(v*2.3)).normalize(),E=xe(.25*p*Ct(v),.34+.16*He(v*3),-1).normalize(),B=E.clone().cross(g).normalize();B.y>0&&B.negate();let r=d.clone().addScaledVector(g,p*(.026-.012*m)).add(xe(0,.006,-.012-.006*He(v)));og(e,n,r,g,B,E,w,m>.8?6586943:c%2?2902581:4088640,m>.8?11846760:c%2?6061385:9415004,v),f=d}}return A1(e,t)}function v1(){let e=Vr({lod:!0}),t=5260085,n=8743241;function o(A,f,c,m,d,v,p,w=0){let b=[];for(let E of[-1,1])for(let B of[-1,1])for(let r of[-1,1]){let y=B*d*.5,x=r*v*.5;b.push(xe(A+E*m*.5,f+y*Ct(w)-x*He(w),c+x*Ct(w)+y*He(w)))}function g(E,B,r,y,x){let I=e.point(b[E],p,x),S=e.point(b[B],p,x);e.face(I,S,e.point(b[r],p,x),e.point(b[y],p,x))}g(0,2,4,6,1),g(1,5,3,7,.68),g(0,1,2,3,.61),g(4,6,5,7,.84),g(2,3,6,7,1.23),g(0,4,1,5,.45)}let a=[8685940,8292471,8555900,7898229,8884603];for(let A of[4.6655,-1.6345])for(let f of[-1,1]){let c=A+f*.857,m=2.815+.011*He(6*c);for(let d=0;d<5;d++){let v=d*13+c,p=c+(d-2)*.099,w=m+.009*Ct(v*4),b=1.277+.012*He(v*7);o(p,w+b*.5,-7.854,.097,b,.061,a[(d+(f===1?2:0))%5]);for(let g=0;g<7;g++){let E=p+.043*He(7*g+v),B=w+(g%2?1.276:0),r=(g%2?-1:1)*(.062+.057*He(3*g+v)),y=-7.8856,x=e.point(xe(E-.008,B,y),11442037),I=e.point(xe(E+.006,B,y),11836280);e.face(x,I,e.point(xe(E+.003,B+r,y),9011560))}}for(let d of[.19,1.071]){let v=m+d;o(c,v,-7.901,.5,.079,.039,7633766),o(c,v+.038,-7.926,.5,.009,.009,10921346),o(c-f*.117,v,-7.926,.31,.028,.011,t),e.tube(xe(c-f*.267,v-.038,-7.92),xe(c-f*.267,v+.038,-7.92),.014,.014,t,7);for(let p of[0,.19])e.blob(c-f*p,v,-7.935,.01,.01,.005,10059869,0,4)}}let i=zs.x;for(let A of[-1,1]){let f=i+.643*A;o(f,2.33,-7.837,.063,.394,.081,6902584),o(f,2.449,-8.046,.058,.062,.47,8020550,-zs.pitch),o(f,2.321,-8.036,.064,.063,.428,n,.56)}for(let A=0;A<10;A++){let f=i+(A-4.5)*.165,c=.011*Ct(A*1.35)-.016*He(A*br/9);o(f,zs.y+c*.4,zs.z,.163,.044,.598+.016*He(A*3),[8744275,9599835,9008734][A%3],-zs.pitch)}o(i,2.373,-8.289,1.683,.079,.054,7757896),o(i,2.417,-8.302,1.695,.019,.058,10127725);let s=2.377,l=-8.098,h={x:s,z:l,plate:e.mark().vertex};o(s,2.027,-7.824,.105,.239,.064,t),h.arm=e.mark().vertex,o(s,2.082,-7.962,.032,.034,.341,t),e.tube(xe(s,2.08,l),xe(s,1.961,l),.012,.012,t),h.hood=e.mark().vertex,e.tube(xe(s,1.89,l),xe(s,1.993,l),.167,.029,6969410,8),h.glass=e.mark().vertex,e.tube(xe(s,1.626,l),xe(s,1.895,l),.096,.126,14797206,8),h.cage=e.mark().vertex;for(let A=0;A<8;A++){let f=A*br/4;e.tube(xe(s+.096*Ct(f),1.627,l+.096*He(f)),xe(s+.126*Ct(f),1.89,l+.126*He(f)),.009,.009,t,5)}h.foot=e.mark().vertex,e.tube(xe(s,1.581,l),xe(s,1.645,l),.048,.119,t,8),h.end=e.mark().vertex;let u=e.finish("Weathered shutters, rain board and lantern");return u.material.userData.lantern=h,u}var Yi=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],x1=[3.215,3.375],rg=.112;var Rn=e=>e.toFixed(4),y1=({foot:e,lean:t})=>`vec2(${Rn(e[0])}, ${Rn(e[2])}) + vec2(${Rn(t[0])}, ${Rn(t[1])}) * (p.y - ${Rn(e[1])})`,w1=`
uniform sampler2D uTimber;
vec3 linePosts(vec3 c, vec3 calm, vec3 p, float near) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${y1(Yi[1])} : ${y1(Yi[0])}); float r = length(d), up = p.y - (second > .5 ? ${Rn(Yi[1].ground)} : ${Rn(Yi[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${Rn(rg)} || p.y > 3.62) return c;

  vec2 t = vec2(-d.y, d.x) / max(dot(d, d), .0004) / 6.2831853, gx = vec2(dx.y, dot(t, dx.xz)), gy = vec2(dy.y, dot(t, dy.xz)), q = vec2(p.y + second * 3.7, turn);
  float round_ = turn + .5, inLash = step(${Rn(x1[0])}, p.y) * step(p.y, ${Rn(x1[1])}) * smoothstep(.081, .085, r);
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
`;var ji=1e-4,jn=48;function E1(e,t,n=[]){let o=new Int16Array(e*4);for(let s=0;s<e;s++)o[s*4+3]=1;let a=new Int8Array(e).fill(-1),i=new Uint32Array(e);return t.forEach(({ids:s},l)=>s.forEach((h,u)=>{a[h]=l,i[h]=u})),t.forEach(({ids:s,at:l},h)=>{let u=s.map(l),A=0,f=0;for(let[r,y]of u)A=Math.max(A,r),f=Math.max(f,y);let c=new Float32Array(jn).fill(-1),m=new Float32Array(jn).fill(9),d=new Float32Array(jn).fill(-9),v=(r,y)=>Math.min(jn-1,Math.max(0,Math.floor(r/y*jn))),p=(r,y)=>{let x=v(r,A),I=v(y,f);c[x]=Math.max(c[x],y),m[I]=Math.min(m[I],r),d[I]=Math.max(d[I],r)};for(let[r,y]of u)p(r,y);for(let r=0;r<n.length;r++){let y=n[r],x=n[r%3===2?r-2:r+1];if(y>x||a[y]!==h||a[x]!==h)continue;let[I,S]=u[i[y]],[R,k]=u[i[x]],M=Math.ceil(2*jn*Math.max(Math.abs(R-I)/A,Math.abs(k-S)/f));for(let _=1;_<M;_++)p(I+(R-I)*_/M,S+(k-S)*_/M)}let w=r=>r.map((y,x)=>{let I=[r[x-1],y,r[x+1]].filter(S=>S!==void 0&&Math.abs(S-y)<.03);return I.reduce((S,R)=>S+R,0)/I.length}),b=w(c),g=w(m),E=w(d),B=(r,y,x)=>{let I=Math.min(jn-1,Math.max(0,y/x*jn-.5)),S=Math.floor(I),R=Math.min(jn-1,S+1);return Math.abs(r[S]-r[R])>.05?r[v(y,x)]:r[S]+(r[R]-r[S])*(I-S)};u.forEach(([r,y],x)=>{let I=Math.max(0,Math.min(B(b,r,A)-y,r-B(g,y,f),B(E,y,f)-r)),S=s[x]*4;o[S]=r/ji,o[S+1]=y/ji,o[S+2]=I/ji,o[S+3]=h+2})}),o}var ag=`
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
`;function b1(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,a)=>{t?.call(e,o,a),o.uniforms.uTimber=Co(),o.vertexShader=`attribute vec4 aCloth; attribute vec4 aDye; varying highp vec4 vCloth; varying vec4 vDye;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${ji}, aCloth.w); vDye = vec4(aDye.rgb * aDye.rgb, aDye.a);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);`),o.fragmentShader=`varying highp vec4 vCloth; varying vec4 vDye;
`+ag+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(mix(vDye.rgb, diffuseColor.rgb, vDye.a), mix(vDye.rgb, diffuse * texture2D(map, vMapUv, 2.).rgb, vDye.a), vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:Yr,cos:Ua,PI:C1,min:jr,max:Jr,abs:Oa,hypot:Wl,asin:sg,floor:ig}=Math,Ul=C1*2,qa=(e,t,n)=>{let o=jr(1,Jr(0,(n-e)/(t-e)));return o*o*(3-2*o)},to={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},cg=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],Ji=e=>{let t=jr(21.9999,Jr(0,(e+2.75)/.25)),n=ig(t),o=t-n,a=u=>cg[jr(22,Jr(0,u))],[i,s,l,h]=[a(n-1),a(n),a(n+1),a(n+2)];return s+.5*o*(l-i+o*(2*i-5*s+4*l-h+o*(3*(s-l)+h-i)))},Br=[[.6,.57,.49],[.68,.62,.52]],Ol=[[-2.43,.05,.03,[.609,.4,.052],[.6,.375,.048]],[-2.076,-.07,-.02,[.599,.405,.07],[.56,.35,.04]],[-1.765,.04,.05,...Br],[-1.256,-.09,.02,...Br],[-.844,.06,-.04,...Br],[-.378,-.03,.03,...Br],[-.187,.08,.02,...Br],[.529,-.05,-.04,...Br],[.859,.03,.04,[.349,.101,.094],[.539,.169,.141]],[1.162,-.08,-.02,[.389,.111,.109],[.557,.182,.148]],[1.467,.07,.03,...Br],[2.023,.02,-.05,...Br],[2.212,-.06,.03,[.68,.6,.47],[.8,.71,.55]]],Jn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},lg=(e,t,n)=>{let o=e-to.mid[0],a=n-to.mid[1],i=o*to.along[0]+a*to.along[1];return[i,o*to.across[0]+a*to.across[1]-to.off,t-Ji(i)]},Xi=(e,t,n)=>[to.mid[0]+e*to.along[0]+(t+to.off)*to.across[0],n+Ji(e),to.mid[1]+e*to.along[1]+(t+to.off)*to.across[1]];function S1(e,t){let n=e.attributes.position,o=n.count,a=new Uint8Array(o),i=new Uint8Array(o*4).fill(255),s=[];for(let l=0;l<o;l++){let[h,u,A]=lg(n.getX(l),n.getY(l),n.getZ(l));if(Oa(h)>2.6||A<-.2||A>.075||Oa(u)>.11)continue;let f=Ol[0];for(let g of Ol)Oa(g[0]-h)<Oa(f[0]-h)&&(f=g);let c=Oa(h-f[0]),m=t(l),d=h>2.262||h<-2.475,v=(!m||d)&&Wl(u,A)<(d?.024:.0175),p=!m&&c<.034&&A>.004;if(v||p){a[l]=1;let g=jr(1,.0028/Jr(1e-4,Wl(u,A))),E=c<(d?.3:.17)?f[0]+Math.sign(h-f[0])*jr(c,.016):h;n.setXYZ(l,...Xi(E,u*g,A*g))}else{let g=(1-qa(.013,.062,c))*(1-qa(-.08,-.165,A));if(g>0){let E=Jr(-Jn.nip,jr(Jn.nip,u*.16));n.setXYZ(l,...Xi(h,u+(E-u)*g,A))}}!m&&c<(Oa(h)>2.45?.07:.3)&&s.push(l);let w=Jr((1-qa(.03,.046,c))*(1-qa(-.078,-.112,A)),a[l]?1:1-qa(.018,.03,Wl(u,A)));if(w<=0||c>.3)continue;let b=f[u>0?3:4];for(let g=0;g<3;g++)i[l*4+g]=255*Math.sqrt(b[g]);i[l*4+3]=255*(1-w)}return e.setAttribute("aDye",new Ne(i,4,!0)),n.needsUpdate=!0,{strays:s,gone:a,thin:l=>{let h=l.array,u=[];for(let A=0;A<h.length;A+=3)a[h[A]]&&a[h[A+1]]&&a[h[A+2]]||u.push(h[A],h[A+1],h[A+2]);return new Ne(new h.constructor(u),1)}}}var B1=0,I1=1,fg=2,Ag=3;function ug(){let e=Li(),t=Jn.r,n=s=>{let l=s?14:6;Ol.forEach(([A,f,c],m)=>{e.id=m;let d=1+.05*Yr(m*5.1),v=Ua(f),p=Yr(f),w=Ua(c),b=Yr(c);e.shift=([B,r,y])=>{let x=B*v-y*p,I=B*p+y*v;return Xi(A+x,r*w-I*b,r*b+I*w+Ji(A)-Ji(A+x))};let g=Jn.head*d,E=s?[[g,1e-4],[g-6e-4,.004],[g-.0024,.0073],[g-.0054,.0094],[g-.0086,.0098],[g-.0118,.0088],[g-.0142,.007],[g-.0162,.0064],[g-.0184,.0067],[g-.022,.008],[.019,t],[.015,t],[Jn.crotch,t]]:[[g,1e-4],[g-.004,.0088],[g-.01,.0096],[g-.016,.0064],[Jn.crotch,t]];e.net(E.length-1,l,(B,r,y,x)=>{let[I,S]=E[x],R=B*Ul;e.put([S*Ua(R),S*Yr(R),I],B,I,B1)}),s&&e.net(3,l,(B,r,y,x)=>{let I=B*Ul,S=t+[2e-4,.001,.001,2e-4][x];e.put([S*Ua(I),S*Yr(I),[.0108,.011,.0182,.0184][x]],B,x/3,fg)});for(let B of[-1,1]){let r=s?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],y=(x,I)=>{let S=Jn.crotch+(Jn.foot*d-Jn.crotch)*x,R=t*(1-.1*x)*(x>.9?Math.sqrt(Jr(.1,1-((x-.9)/.108)**2)):1),k=.004+.003*qa(.55,1,x),M=sg(jr(.94,.003/R)),_=M+(C1-2*M)*I;return[R*Ua(_),B*(k+R*Yr(_)-.003),S]};e.net(r.length-1,s?10:4,(x,I,S,R)=>e.put(y(r[R],x),.5+B*(.05+.4*x),y(r[R],x)[2],B1)),e.net(r.length-1,1,(x,I,S,R)=>e.put(y(r[R],x),x,y(r[R],x)[2],I1)),s&&e.net(1,10,(x,I)=>{let S=y(1,x),R=y(1,.5);e.put(I?[0,(S[1]+R[1])/2,S[2]-8e-4]:S,x,I,I1)})}}),e.shift=A=>A,e.id=20;let h=s?150:40,u=s?9:4;e.net(h,u,(A,f)=>{let c=to.end*(2*f-1),m=A*Ul;e.put(Xi(c,to.r*Ua(m),to.r*Yr(m)),A,c,Ag)})};n(!0);let o=e.index.length;n(!1);let a=e.mesh("","",null,"","").geometry,i=a.index.array;return{geometry:a,near:new Ne(i.slice(0,o),1),far:new Ne(i.slice(o),1)}}var dg=`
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
`;function M1(e){let{geometry:t,near:n,far:o}=ug(),a=new ft({side:ct,fog:!0});t.setIndex(n),t.computeBoundingSphere(),a.name="line-pegs",e(a);let i=a.onBeforeCompile,s=a.customProgramCacheKey.bind(a);a.onBeforeCompile=(h,u)=>{i.call(a,h,u),h.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),h.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+dg+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},a.customProgramCacheKey=()=>s()+"|line-pegs";let l=new Ie(t,a);return l.name="The line and its pegs",l.castShadow=!0,l.receiveShadow=!1,l.userData.keepPainted=!0,l.userData.lod={near:n,far:o,on:"near"},l}var $i=.5,Ir=8;function hg(e,t,n){let[o,a,i]=t,s=Array.from({length:Math.ceil((n-a)/$i)},()=>[]);for(let f=0;f<e.count;f++){let c=e.getY(f);if(c<=a||c>=n)continue;let m=e.getX(f),d=e.getZ(f);Math.hypot(m-o,d-i)<4&&s[Math.floor((c-a)/$i)]?.push(m,d)}let l=[],h=o,u=i,A=1;return s.forEach((f,c)=>{for(let m=0;m<4;m++){let d=[];for(let w=0;w<f.length;w+=2)Math.hypot(f[w]-h,f[w+1]-u)<A*1.45+.08&&d.push(f[w],f[w+1]);if(d.length<16)return;let v=w=>{let b=d.filter((g,E)=>E%2===w).sort((g,E)=>g-E);return(b[Math.floor(b.length*.03)]+b[Math.floor(b.length*.97)])/2};h=v(0),u=v(1);let p=[];for(let w=0;w<d.length;w+=2)p.push(Math.hypot(d[w]-h,d[w+1]-u));A=p.sort((w,b)=>w-b)[p.length>>1]}l.push([h,a+(c+.5)*$i,u,A])}),l}function Q1(e,t,n){let o=hg(e,t,n);if(o.length<4)return null;let[a,i]=[o[0],o[o.length-1]];o.unshift([a[0],a[1]-1,a[2],a[3]*1.15]),o.push([i[0],i[1]+$i,i[2],i[3]*.8]);let s=[],l=[];return o.forEach(([h,u,A,f],c)=>{for(let m=0;m<Ir;m++){let d=m/Ir*Math.PI*2;if(s.push(h+f*Math.cos(d),u,A+f*Math.sin(d)),!c)continue;let v=(c-1)*Ir+m,p=(c-1)*Ir+(m+1)%Ir;l.push(v,v+Ir,p,p,v+Ir,p+Ir)}}),k1("Trunk shade",s,l)}function R1({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],a=new Set;for(let{patch:u,binding:A}of e){let{nx:f,ny:c}=u,m=n.length/3,d=new Set;for(let{id:v,keys:p,blend:w}of A)a.add(v),w>.3&&d.add(p[0]);n.push(...u.rest);for(let v=0;v<c-1;v++)for(let p=0;p<f-1;p++){let w=v*f+p;d.has(w)&&o.push(m+w,m+w+f,m+w+1,m+w+1,m+w+f,m+w+f+1)}}let i=t.length/3,s=[[],[]],l=1/0,h=-1/0;for(let u=0;u<i;u++)l=Math.min(l,t[u*3]),h=Math.max(h,t[u*3]);for(let u=0;u<i;u++){let A=t[u*3];!a.has(u)&&(A-l<.16||h-A<.16)&&s[A-l<.16?0:1].push(u)}for(let u of s){if(u.length<8)continue;let A=b=>{let g=u.map(E=>t[E*3+b]).sort((E,B)=>E-B);return[g[Math.floor(g.length*.05)],g[Math.floor(g.length*.95)],g[0],g[g.length-1]]},[f,c]=A(0),[,,m,d]=A(1),[v,p]=A(2),w=n.length/3;for(let b of[m,d])n.push(f,b,v,c,b,v,c,b,p,f,b,p);for(let b=0;b<4;b++){let g=(b+1)%4;o.push(w+b,w+b+4,w+g,w+g,w+b+4,w+g+4)}o.push(w+4,w+7,w+5,w+5,w+7,w+6)}return k1("Laundry shade",n,o)}function k1(e,t,n){let o=new ot;o.setAttribute("position",new De(t,3)),o.setIndex(n);let a=new Ie(o,new ft({colorWrite:!1,depthWrite:!1,side:ct}));return a.name=e,a.castShadow=!0,a.userData.shadowStatic=!0,a}function T1(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var D1=`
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
`;var Lo={};Lo.supported=!0;Lo.ready=Promise.resolve();function _o(e){if(!e)throw new Error("Assertion failed")}function Zi(e){return(e&1)!==0?~(e>>>1):e>>>1}Lo.decodeVertexBuffer=(e,t,n,o,a)=>{_o(o[0]===160||o[0]===161);let i=o[0]&15,s=Math.min(8192/n&-16,256),l=new Uint8Array(s*n),h=i===0?n:n+n/4,u=o.length-h,A=o.slice(u,u+n),f=i===0?null:o.slice(u+n,u+h),c=1,m=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let v=0;v<t;v+=s){let p=Math.min(t-v,s),w=(p+15&-16)>>>4,b=(w+3&-4)>>>2,g=c;c+=i===0?0:n/4,l.fill(0);for(let E=0;E<n;E++){let B=E*p,r=i===0?0:o[g+(E>>>2)]>>>((E&3)<<1)&3;if(r===2)continue;if(r===3){l.set(o.subarray(c,c+p),B),c+=p;continue}let y=c;c+=b;for(let x=0;x<w;x++){let I=o[y+(x>>>2)]>>>((x&3)<<1)&3,S=m[i===0?0:r+1][I],R=B+(x<<4);if(S!==0)if(S===1){let k=c;c+=2;for(let M=0;M<16;M++){let _=M&7,C=o[k+(M>>>3)]>>>_&1;C===1&&(C=o[c++]),l[R+M]=C}}else if(S===2){let k=c;c+=4;for(let M=0;M<16;M++){let _=6-((M&3)<<1),C=o[k+(M>>>2)]>>>_&3;C===3&&(C=o[c++]),l[R+M]=C}}else if(S===4){let k=c;c+=8;for(let M=0;M<16;M++){let _=4-((M&1)<<2),C=o[k+(M>>>1)]>>>_&15;C===15&&(C=o[c++]),l[R+M]=C}}else l.set(o.subarray(c,c+16),R),c+=16}}for(let E=0;E<p;E++){let B=v+E;for(let r=0;r<n;r+=4){let y=i===0?0:f[r>>>2]&3;if(_o(y!==3),y===0)for(let x=r;x<r+4;x++){let I=Zi(l[x*p+E]),S=A[x]+I&255,R=B*n+x;e[R]=A[x]=S}else if(y===1)for(let x=r;x<r+4;x+=2){let I=Zi(l[x*p+E]+(l[(x+1)*p+E]<<8)),S=A[x]+(A[x+1]<<8);S=S+I&65535;let R=B*n+x;e[R]=A[x]=S&255,e[R+1]=A[x+1]=S>>>8}else if(y===2){let x=r,I=l[x*p+E]+(l[(x+1)*p+E]<<8)+(l[(x+2)*p+E]<<16)+(l[(x+3)*p+E]<<24),S=A[x]+(A[x+1]<<8)+(A[x+2]<<16)+(A[x+3]<<24),R=f[r>>>2]>>>4;S=S^(I>>>R|I<<32-R);let k=B*n+x;e[k]=A[x]=S&255,e[k+1]=A[x+1]=S>>>8&255,e[k+2]=A[x+2]=S>>>16&255,e[k+3]=A[x+3]=S>>>24}}}}let d=Math.max(h,i===0?32:24);if(_o(c==o.length-d),a==="OCTAHEDRAL"){_o(n===4||n===8);let v=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer),p=n===4?127:32767;for(let w=0;w<4*t;w+=4){let b=v[w+0],g=v[w+1],E=v[w+2];b/=E,g/=E;let B=1-Math.abs(b)-Math.abs(g),r=Math.max(-B,0);b-=b>=0?r:-r,g-=g>=0?r:-r;let y=p/Math.hypot(b,g,B);v[w+0]=Math.round(b*y),v[w+1]=Math.round(g*y),v[w+2]=Math.round(B*y)}}else if(a==="QUATERNION"){_o(n===8);let v=new Int16Array(e.buffer);for(let p=0;p<4*t;p+=4){let w=v[p+3],b=w&3,g=Math.SQRT1_2/(w|3),E=v[p+0]*g,B=v[p+1]*g,r=v[p+2]*g,y=Math.sqrt(Math.max(0,1-E**2-B**2-r**2));v[p+(b+1)%4]=Math.round(E*32767),v[p+(b+2)%4]=Math.round(B*32767),v[p+(b+3)%4]=Math.round(r*32767),v[p+(b+0)%4]=Math.round(y*32767)}}else if(a==="EXPONENTIAL"){_o((n&3)===0);let v=new Int32Array(e.buffer),p=new Float32Array(e.buffer);for(let w=0;w<n*t/4;w++){let b=v[w],g=b>>24,E=b<<8>>8;p[w]=2**g*E}}else if(a==="COLOR"){_o(n===4||n===8);let v=(1<<n*2)-1,p=n===4?new Uint8Array(e.buffer):new Uint16Array(e.buffer,0,t*4),w=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer,0,t*4);for(let b=0;b<t*4;b+=4){let g=p[b+0],E=w[b+1],B=w[b+2],r=p[b+3],x=(1<<31-Math.clz32(r)+1)-1,I=g+E-B,S=g+B,R=g-E-B,k=r&x>>1;k=k<<1|k&1;let M=v/x;p[b+0]=Math.round(I*M),p[b+1]=Math.round(S*M),p[b+2]=Math.round(R*M),p[b+3]=Math.round(k*M)}}};function qt(e,t){for(let n=e.length-1;n>0;n--)e[n]=e[n-1];e[0]=t}Lo.decodeIndexBuffer=(e,t,n,o)=>{_o(o[0]===225),_o(t%3===0),_o(n===2||n===4);let a;n===2?a=new Uint16Array(e.buffer):a=new Uint32Array(e.buffer);let i=t/3,s=1,l=s+i,h=o.length-16;function u(){let p=0;for(let w=0;;w+=7){let b=o[l++];if(p|=(b&127)<<w,b<128)return p}}let A=0,f=0,c=new Uint32Array(32),m=new Uint32Array(16);function d(p){return f+=Zi(p)}let v=0;for(let p=0;p<i;p++){let w=o[s++],b=w>>>4,g=w&15;if(b<15){let E=c[(b<<1)+0],B=c[(b<<1)+1],r=-1;if(g===0)r=A++,qt(m,r);else if(g<13)r=m[g];else if(g===13)r=--f,qt(m,r);else if(g===14)r=++f,qt(m,r);else if(g===15){let y=u();r=d(y),qt(m,r)}qt(c,B),qt(c,r),qt(c,r),qt(c,E),a[v++]=E,a[v++]=B,a[v++]=r}else{let E=-1,B=-1,r=-1;if(g<14){let y=o[h+g],x=y>>>4,I=y&15;E=A++,x===0?B=A++:B=m[x-1],I===0?r=A++:r=m[I-1],qt(m,E),x===0&&qt(m,B),I===0&&qt(m,r)}else{let y=o[l++];y===0&&(A=0);let x=y>>>4,I=y&15;g===14?E=A++:E=d(u()),x===0?B=A++:x===15?B=d(u()):B=m[x-1],I===0?r=A++:I===15?r=d(u()):r=m[I-1],qt(m,E),(x===0||x===15)&&qt(m,B),(I===0||I===15)&&qt(m,r)}qt(c,E),qt(c,B),qt(c,B),qt(c,r),qt(c,r),qt(c,E),a[v++]=E,a[v++]=B,a[v++]=r}}};Lo.decodeIndexSequence=(e,t,n,o)=>{_o(o[0]===209),_o(n===2||n===4);let a;n===2?a=new Uint16Array(e.buffer):a=new Uint32Array(e.buffer);let i=1;function s(){let h=0;for(let u=0;;u+=7){let A=o[i++];if(h|=(A&127)<<u,A<128)return h}}let l=new Uint32Array(2);for(let h=0;h<t;h++){let u=s(),A=u&1,f=Zi(u>>>1);a[h]=l[A]+=f}};Lo.decodeGltfBuffer=(e,t,n,o,a,i)=>{let s={ATTRIBUTES:Lo.decodeVertexBuffer,TRIANGLES:Lo.decodeIndexBuffer,INDICES:Lo.decodeIndexSequence};_o(s[a]!==void 0),s[a](e,t,n,o,i)};Lo.decodeGltfBufferAsync=(e,t,n,o,a)=>{let i=new Uint8Array(e*t);return Lo.decodeGltfBuffer(i,e,t,n,o,a),Promise.resolve(i)};function _1(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!mg(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function mg(e,t){return t.every((n,o)=>{let a=t[(o+1)%t.length];return(a[0]-n[0])*(e[1]-n[1])-(a[1]-n[1])*(e[0]-n[0])>=-1e-7})}var L1=`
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
`;var ec=`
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
`;var _s={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var gg=1.5,F1=[378,137],H1=[.85,.15],vg=2.35,xg=[31,47,71],tc=e=>e.toFixed(5),yg="float skyRate(float v){ float r = "+tc(_s.rateStops[0][1])+`;
`+_s.rateStops.slice(1).map(([e,t],n)=>{let[o]=_s.rateStops[n];return` r = mix(r, ${tc(t)}, clamp((v - ${tc(o)}) / ${tc(e-o)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,ql=`uniform float uSkyShift, uSkyNear;
`+yg+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,Vl=`vec3 skyJoin(vec3 c, vec2 p){
  float u = fract(p.x), v = p.y;
  float left = (1. - smoothstep(.394, .420, u)) * smoothstep(.29, .40, u) * smoothstep(.36, .42, v) * mix(.6, 1., smoothstep(.48, .57, v)) * (1. - smoothstep(.61, .72, v));
  float right = smoothstep(.630, .654, u) * (1. - smoothstep(.65, .76, u)) * smoothstep(.30, .525, v) * clamp((.655 - v) / .11, 0., 1.);
  float air = smoothstep(.05, .25, c.b - c.r);
  return c * (1. - air * (left * vec3(.10, .19, .21) + right * vec3(.48, .33, .25)));
}
`,oc=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],N1=e=>`vec3(${[e>>16,e>>8&255,e&255].map(t=>t.toFixed(1)).join(",")})`,wg=`uniform sampler2D uAirTile; uniform float uAirDrift; uniform vec3 uVisibleSun; varying vec3 vDomeDirection;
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
`,Eg=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${N1(oc[0][1])};
  ${oc.slice(1).map(([e,t],n)=>`c = mix(c, ${N1(t)}, clamp((t - ${oc[n][0].toFixed(2)}) / ${(e-oc[n][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`;function P1({scene:e,build:t,phone:n=!1,halve:o,visibleSun:a,visibleSunOn:i,billow:s=!0,still:l=!1}){let h=new Ie(new _a(2900,48,32),new ft({side:Cl,fog:!1,depthWrite:!1}));h.material.defines={USE_UV:""};let u={value:0};h.material.onBeforeCompile=_=>{_.uniforms.uAirTile=Qn.air,_.uniforms.uAirDrift=u,_.uniforms.uVisibleSun=a,_.vertexShader=`varying vec3 vDomeDirection;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),_.fragmentShader=wg+Eg+_.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);`)},h.material.customProgramCacheKey=()=>"sky-dome",h.renderOrder=2,e.add(h);let A=new Vn().load((n?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+t,_=>{o&&!n&&o(_)});n&&(A.userData.halved=!0),A.colorSpace=mo,A.wrapS=Rs;let f={value:0},c={value:0},m={value:new j},d=null;s&&(d=new Vn().load("./sky_billow.png?v="+t),d.wrapS=Rs,d.wrapT=Un,d.minFilter=Wt,d.generateMipmaps=!1);let v=2500,p=Math.tan(28.74*Math.PI/180),w=Math.tan(-12.196*Math.PI/180),b=v*.747*(p-w),g=new ft({map:A,side:Cl,fog:!1,depthWrite:!1,transparent:!0});g.onBeforeCompile=_=>{_.uniforms.uVisibleSun=a,_.uniforms.uVisibleSunOn=i,_.uniforms.uSkyShift=f,_.uniforms.uSkyNear=c,d&&(_.uniforms.uSkyBillow=m,_.uniforms.uSkyBillowMap={value:d}),_.vertexShader=`varying vec3 vSkyDirection;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),_.fragmentShader=ec+`varying vec3 vSkyDirection;
`+ql+Vl+(d?`#define SKY_BILLOW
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
       diffuseColor.a *= smoothstep(0.02, 0.16, vMapUv.y);   // bottom seam too`)};let E=new Ie(new jt(v,v,b,96,1,!0),g);E.position.y=v*.747*w+b/2,E.renderOrder=-2,E.onBeforeRender=(_,C,Q)=>{let T=Q.matrixWorld.elements;c.value=1-Rt.smoothstep(Math.hypot(T[12]-14,T[14]),45,100)},e.add(E);let B=h.geometry.index.array,r=h.geometry.parameters.widthSegments*6,y=13.5*r,x=B.slice(y,y+2*r);B.copyWithin(y,y+2*r),B.set(x.subarray(r),B.length-2*r),B.set(x.subarray(0,r),B.length-r),h.material.onBeforeRender=(_,C,Q,T)=>{let L=Q.matrixWorld.elements,F=0;if(A.version&&E.visible&&g.visible&&g.opacity===1&&E.layers.test(Q.layers)&&Q.isPerspectiveCamera&&Q.near<5&&L[12]**2+L[14]**2<1e6&&L[13]>-100&&L[13]<500){let D=Q.projectionMatrix.elements;F=L[13]<0||D[2]||D[6]?1:2}T.setDrawRange(0,T.index.count-r*F)};let I=0,S=Math.PI*2,R=vg*_s.billowPeak/Math.sqrt(1.5);function k(_){I=_;let C=H1[0]*Math.sin(S*I/F1[0])+H1[1]*Math.sin(S*I/F1[1]);f.value=gg/360*C,u.value=I/9e3,m.value.set(...xg.map(Q=>R*Math.sin(S*I/Q)))}function M(_){l||k(I+_)}return{panoTex:A,billowTex:d,dome:h,band:E,shift:f,near:c,update:M,setTime:k,get t(){return I}}}var Xn=.02,Va=9.8,G1=new j(.84,.24,.485).normalize(),bg=`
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
  }`,Bg=`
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
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,Ig=`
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
  }`,Cg=`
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
  }`,Sg=`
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
  }`,Mg=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,Qg=`
  uniform float uAge, uOpacity; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,Rg=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,kg=`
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
  }`;function U1({scene:e,camera:t,rand:n=Math.random}){let o=(oe,Z)=>oe+(Z-oe)*n(),a=0,i=[0,1,2].map(()=>{let oe={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uMap:{value:null},uSun:{value:G1},uSea:{value:Xn},uWet:{value:1}},Z=new Ie(new ot,new zt({uniforms:oe,vertexShader:bg,fragmentShader:Bg,side:ct,fog:!1}));return Z.visible=!1,Z.frustumCulled=!1,e.add(Z),{mesh:Z,u:oe,leap:null}}),s=i[0].mesh,l=!1;function h(oe){oe.material.map&&(oe.material.map.colorSpace=mo);for(let Z of i)Z.mesh.geometry=oe.geometry,Z.u.uMap.value=oe.material.map;l=!0}let u=new jt(1,1,1,48,8,!0),A=Array.from({length:6},()=>{let oe={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:G1},uC:{value:new j}},Z=new Ie(u,new zt({uniforms:oe,vertexShader:Ig,fragmentShader:Cg,transparent:!0,depthWrite:!1,side:ct,fog:!1}));return Z.visible=!1,Z.frustumCulled=!1,e.add(Z),{mesh:Z,u:oe,t0:-1e9,life:1}}),f=new zi(.5,40).rotateX(-Math.PI/2),c=Array.from({length:6},()=>{let oe={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new j}},Z=new Ie(f,new zt({uniforms:oe,vertexShader:Rg,fragmentShader:kg,transparent:!0,depthWrite:!1,fog:!1}));return Z.visible=!1,Z.frustumCulled=!1,Z.renderOrder=-1,e.add(Z),{mesh:Z,u:oe,t0:-1e9,life:1,r:.5}}),m=new zo(1,1),d=Array.from({length:8},()=>{let oe={uAge:{value:0},uOpacity:{value:.2}},Z=new Ie(m,new zt({uniforms:oe,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:Qg,transparent:!0,depthWrite:!1,fog:!1}));return Z.visible=!1,Z.frustumCulled=!1,e.add(Z),{mesh:Z,u:oe,t0:-1e9,life:1.3,p:new j,size:.4}}),v=160,p=new ot,w=new Float32Array(v*12),b=[];for(let oe=0;oe<v;oe++){w.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],oe*12);let Z=oe*4;b.push(Z,Z+1,Z+2,Z,Z+2,Z+3)}p.setAttribute("position",new Ne(w,3)),p.setIndex(b),p.userData.dynamic=!0;let g=new Ne(new Float32Array(v*12),3),E=new Ne(new Float32Array(v*12),3),B=new Ne(new Float32Array(v*4).fill(-1e9),1),r=new Ne(new Float32Array(v*4),1);p.setAttribute("aP0",g),p.setAttribute("aV0",E),p.setAttribute("aT0",B),p.setAttribute("aSize",r);let y={uT:{value:0},uPx:{value:.001},uSea:{value:Xn}},x=new Ie(p,new zt({uniforms:y,vertexShader:Sg,fragmentShader:Mg,transparent:!0,depthWrite:!1,side:ct,fog:!1}));x.frustumCulled=!1,x.visible=!1,e.add(x);let I=0,S=-1;function R(oe,Z,$,me=a){let he=I;I=(I+1)%v;for(let ue=he*4;ue<he*4+4;ue++)g.setXYZ(ue,oe.x,oe.y,oe.z),E.setXYZ(ue,Z.x,Z.y,Z.z),B.setX(ue,me),r.setX(ue,$);g.needsUpdate=E.needsUpdate=B.needsUpdate=r.needsUpdate=!0,S=Math.max(S,me+1.7)}let k=null,M=0,_=[-1e9,-1e9,-1e9,-1e9];function C(oe){k=oe}let Q=oe=>oe.reduce((Z,$)=>a-$.t0>$.life?$:a-Z.t0>a-$.t0?Z:$,oe[0]),T=new j,L=new j;function F(oe,Z,$,me,he=0){let ue=$?1+.6*he:.45,ge=$?.8:.4,le=Q(A);le.t0=a,le.life=ge,le.mesh.position.set(oe,Xn-.01,Z),le.mesh.visible=!0,le.u.uR0.value=$?.08:.04,le.u.uR1.value=$?.15*ue:.08,le.u.uH.value=$?o(.4,.52)*ue:o(.22,.3),le.u.uSeed.value=n(),le.u.uC.value.set(oe,Xn,Z);let Me=Q(c);Me.t0=a,Me.life=$?3.2:2,Me.r=$?.55*ue:.3,Me.mesh.position.set(oe,Xn+.004,Z),Me.mesh.visible=!0,Me.u.uSeed.value=n(),Me.u.uC.value.set(oe,Xn,Z);let ze=Math.round($?o(22,34)*Math.min(ue,1.4):o(8,12)),ke=le.u.uR1.value;for(let se=0;se<ze;se++){let pe=o(0,Math.PI*2),re=o(55,80)*Math.PI/180,ie=$?o(1.5,3):o(1.1,2.2);T.set(oe+Math.cos(pe)*ke*.8,Xn+o(.02,.12),Z+Math.sin(pe)*ke*.8),L.set(Math.cos(pe)*Math.cos(re)*ie+me.x*.15,Math.sin(re)*ie,Math.sin(pe)*Math.cos(re)*ie+me.z*.15),R(T,L,o(.015,.03),a+($?.06:0)+o(0,.05))}if($)for(let se=0;se<3;se++){let pe=Q(d);pe.t0=a+.05*se,pe.life=o(1,1.5),pe.size=o(.35,.6)*ue,pe.p.set(oe+o(-.15,.15),Xn+o(.1,.25),Z+o(-.15,.15)),pe.u.uOpacity.value=o(.05,.1)}if(k){let se=M;M=(M+1)%4,k[se].set(oe,Z,0,$?1:.6),_[se]=a}}let D=new eo,z=new eo,P=new tt,W=new j(0,1,0),H=new j(0,0,1),N=new j,G=new j,U=new j;function q(oe,Z,$=o(0,Math.PI*2)){let me=l&&i.find(Ce=>!Ce.leap);if(!me)return!1;let he=o(.5,.66),ue=o(.4,.75),ge=.55*he,le=ue+ge,Me=Math.sqrt(2*le/Va),ze=2*Me,ke=Va*Me,se=o(1.7,2.6),pe=se/ze,re=(ke-Math.sqrt(ke*ke-2*Va*ge))/Va,ie=n()<.55?o(.6,1):o(0,.3);return me.leap={t0:a,L:he,dur:ze,vy:ke,vh:pe,dir:new j(Math.cos($),0,Math.sin($)),x0:oe,z0:Z,depth:ge,tOut:re,tIn:ze-re,roll:(n()<.5?-1:1)*(.15+.75*ie),slap:ie,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},me.mesh.scale.setScalar(he),me.mesh.visible=!0,!0}let V=[];function O(oe){if(!l)return!1;let Z=a,$=o(0,Math.PI*2),me=null;for(let he of oe){let ue=he===me;me=he,ue||($=o(0,Math.PI*2)),V.push({at:Z,x:he.x+(ue?o(-1.6,1.6):0),z:he.z+(ue?o(-1.6,1.6):0),a:$+o(-.5,.5)}),Z+=ue?o(.25,1.1):o(.4,2.2)}return!0}function Y(oe,Z,$){return $.set(oe.x0+oe.dir.x*oe.vh*Z,Xn-oe.depth+oe.vy*Z-.5*Va*Z*Z,oe.z0+oe.dir.z*oe.vh*Z)}function te(oe,Z){let $=oe.leap,me=a-$.t0,he=oe.u;if(me>$.dur+.25){oe.leap=null,oe.mesh.visible=!1;return}Y($,me,oe.mesh.position);let ue=Math.max(0,me-.05);G.set($.dir.x*$.vh,$.vy-Va*ue,$.dir.z*$.vh),P.lookAt(G,N,W),D.setFromRotationMatrix(P);let ge=Math.min(1,Math.max(0,(me-$.tOut)/Math.max($.tIn-$.tOut,.01)));D.multiply(z.setFromAxisAngle(H,$.roll*(ge*ge*(3-2*ge)))),oe.mesh.quaternion.copy(D);let le=me-$.tOut,Me=me<$.tOut?1:Math.exp(-Math.max(0,le)/.12);$.phase+=Z*(me<$.tOut?8:5)*6.2832,he.uPhase.value=$.phase,he.uAmp.value=.1*Me+.012,he.uFlex.value=$.kick*.5*(.15*ee(.55,.95,ge)-.1*Math.exp(-Math.max(0,le)/.1)*(me>$.tOut?1:0)),le>0&&le<.22&&n()<Math.min(1,Z*50)&&(oe.mesh.localToWorld(U.set(0,0,-.42)),R(U,G.clone().multiplyScalar(.5).add(L.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),$.crossed===0&&me>=$.tOut&&($.crossed=1,Y($,$.tOut,T),F(T.x,T.z,!1,G)),$.crossed===1&&me>=$.tIn&&($.crossed=2,Y($,$.tIn,T),F(T.x,T.z,!0,G,$.slap))}function ee(oe,Z,$){let me=Math.min(1,Math.max(0,($-oe)/(Z-oe)));return me*me*(3-2*me)}function ae(oe){a+=oe;for(let Z=V.length-1;Z>=0;Z--)if(a>=V[Z].at){let $=V.splice(Z,1)[0];q($.x,$.z,$.a)}for(let Z of i)Z.leap&&te(Z,oe);for(let Z of A){let $=(a-Z.t0)/Z.life;Z.mesh.visible=$>=0&&$<=1,Z.mesh.visible&&(Z.u.uAge.value=$)}for(let Z of c){let $=(a-Z.t0)/Z.life;Z.mesh.visible=$>=0&&$<=1,Z.mesh.visible&&(Z.u.uAge.value=$,Z.mesh.scale.setScalar(2*Z.r*(.45+.55*(1-Math.pow(1-Math.min(1,$*3),2)))))}for(let Z of d){let $=(a-Z.t0)/Z.life;Z.mesh.visible=$>=0&&$<=1,Z.mesh.visible&&(Z.u.uAge.value=$,Z.mesh.position.copy(Z.p).y+=.12*$*Z.life,Z.mesh.quaternion.copy(t.quaternion),Z.mesh.scale.setScalar(Z.size*(.7+.6*$)))}if(x.visible=a<S,y.uT.value=a,x.visible&&(y.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),k)for(let Z=0;Z<4;Z++){let $=a-_[Z];$>4.5?k[Z].w=0:k[Z].z=$}}return{fish:s,fishes:i.map(oe=>oe.mesh),setModel:h,setRipples:C,start:q,school:O,update:ae,splash:F,parts:{crowns:A,foams:c,mists:d,drops:x},get active(){return V.length>0||i.some(oe=>oe.leap)},get ready(){return l}}}var{sin:Ka,cos:Ls,PI:Ya,min:Xr,max:$r,hypot:Tg,abs:V1}=Math,Kl=2*Ya,Dg=(e,t,n)=>e+(t-e)*n;var So=6,ja=7,O1=[.9,1.02,1.08,1.04,.92,.66],zg=.088,q1={full:[0,3,1,4,0,2,5,So,So,So,So,So,ja,ja],light:[0,3,1,4,2,So,So,So,ja,ja]},_g=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],Lg=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],Fg=(e,t)=>{let n=e.length-1,o=Xr(n-1e-6,$r(0,t*n)),a=Math.floor(o),i=o-a,s=l=>e[$r(0,Xr(n,l))];return[0,1].map(l=>{let h=s(a-1)[l],u=s(a)[l],A=s(a+1)[l],f=s(a+2)[l];return .5*(2*u+(A-h)*i+(2*h-5*u+4*A-f)*i*i+(3*u-h-3*A+f)*i*i*i)})};function Hg(e,t,n){let o=Fg(t?Lg:_g,n),a=(l,h)=>$r(0,1-V1(n-l)/h),i=$r(0,Xr(1,(o[0]-.35)/.3)),s=1;return e===1&&(s+=t?.13*a(.5,.09):.1*a(.34,.07)-.05*a(.46,.12)),e>=2&&e<=4&&(s+=i*(t?.022*Ls(n*Kl*11)+(e===2?0:.1*a(.5,.06)):.016*Ls(n*Kl*14)+.055*a(.41,.05)-.045*a(.56,.1))),e===5&&(s-=t?.05:.03*a(.4,.2)),[o[0]*s,o[1]*s]}function Ng(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(s,l,h,u,A)=>(s.pos.push(...l),s.nor.push(...h),s.part.push(...u),s.ink.push(...A),s.pos.length/3-1);e.forEach((s,l)=>{let h=l*7%10/10,u=(f,c)=>f.forEach(([m,d,v,p,w],b)=>{let g=f[$r(0,b-1)],E=f[Xr(f.length-1,b+1)],B=-(E[1]-g[1])/(V1(E[0]-g[0])+1e-6);for(let r=0;r<c;r++){let y=r/c*Kl,x=Tg(1,B),I=o(t,[d*Ls(y),p+v*Ka(y),m],[Ls(y)/x,Ka(y)/x,B/x],[l,0,h,s],w);if(b){let S=I-c,R=I-r+(r+1)%c;t.index.push(S,R-c,I,R-c,R,I)}}}),A=(f,c,m)=>f.forEach((d,v)=>{let p=o(t,[d[0]-c,d[1],d[2]],[0,1,0],[l,0,h,s],m);o(t,[d[0]+c,d[1]+c,d[2]],[0,1,0],[l,0,h,s],m),v&&t.index.push(p-2,p-1,p,p-1,p+1,p)});if(s<6){let f=zg*O1[s],c=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][s],m=c.map(v=>v*.42),d=O1[s];u([[-.03,3e-4,3e-4,0,m],[-.0285,.0026,.0024,0,m],[-.024,.0033,.003,0,m],[-.0205,.0024,.0024,0,m],[-.016,.0044,.0044,4e-4,c],[-.008,.0054,.0052,6e-4,c],[-.001,.004,.004,0,c],[.004,.0032,.0031,0,m],[.014,.0036,.0034,-4e-4,m],[.026,.0026,.0025,-.0012,m],[.035,4e-4,4e-4,-.002,m]].map(([v,p,w,b,g])=>[v*d,p*d,w*d,b*d,g]),8);for(let v of[-1,1]){A([[v*.0014,.002,-.0275],[v*.007,.006,-.0385],[v*.012,.0085,-.048]].map(p=>p.map(w=>w*d)),42e-5*d,[.1,.075,.055]),A([[v*.0118,.0084,-.0476],[v*.013,.009,-.05]].map(p=>p.map(w=>w*d)),.0011*d,[.16,.1,.05]);for(let p of[-.016,-.009,-.003])A([[v*.003,-.003,p],[v*.009,-.004,p-.003],[v*.012,-.013,p-.001]].map(w=>w.map(b=>b*d)),4e-4*d,[.08,.06,.045])}for(let v of[-1,1])for(let p of[1,0]){let b=[.34,.72,1],g=p?5e-4:-.0085,E=o(t,[v*.0028*d,.0016,g*d],[0,1,0],[l,v*(1+p),0,s],[0,0,0]),B=b.map(r=>Array.from({length:27},(y,x)=>{let[I,S]=Hg(s,p,x/26).map(k=>k*r),R=.055*Ka(Xr(1,I)*Ya)+(p?0:.01);return o(t,[v*(.0028*d+I*f),.0016+R*f,g*d-S*f],[-v*.16*Ls(Xr(1,I)*Ya),1,0],[l,v*(1+p),r,s],[I,S,x/26])}));for(let r=0;r<26;r++){t.index.push(E,B[0][r],B[0][r+1]);for(let y of[0,1])t.index.push(B[y][r],B[y+1][r],B[y][r+1],B[y][r+1],B[y+1][r],B[y+1][r+1])}}}else if(s===So){let f=[.016,.014,.013],c=[.62,.37,.03],m=[.72,.68,.58];u([[-.018,3e-4,3e-4,-.001,f],[-.0172,.0034,.0032,-.001,f],[-.0135,.0043,.0042,-6e-4,f],[-.0112,.004,.004,0,c],[-.0085,.0068,.0066,8e-4,c],[-.0062,.0077,.0075,.001,f],[-.001,.0076,.0074,8e-4,f],[.0015,.0066,.0064,4e-4,c],[.004,.008,.0076,2e-4,c],[.0058,.0085,.0081,0,f],[.011,.0084,.0079,-8e-4,f],[.0128,.0078,.0074,-.0012,m],[.0168,.0052,.005,-.0024,m],[.019,4e-4,4e-4,-.0032,m]],10);for(let d of[-1,1]){A([[d*.0012,.0016,-.0168],[d*.0036,.0052,-.0205],[d*.0052,.0034,-.0238]],45e-5,f),[-.008,-.004,.001].forEach((v,p)=>A([[d*.0045,-.004,v],[d*.0085,-.0075,v+.001+.002*p],[d*.0075,-.0125,v+.003+.003*p]],p===2?.0013:7e-4,p===2?[.42,.22,.02]:f));for(let v of[0,1])a(l,d,v,v?.0125:.0185,v?.0052:.0068,[d*.0052,.0062,v?-.001:-.004],s,.28)}}else{let f=[.1,.3,.06],c=[.02,.2,.52],m=[.012,.022,.03],d=[.03,.16,.12],v=[[-.033,4e-4,4e-4,0,d],[-.032,.0048,.0036,0,d],[-.0285,.0062,.0046,0,d],[-.025,.005,.004,0,d],[-.0238,.0022,.0022,0,m],[-.0215,.0046,.0048,2e-4,f],[-.014,.0062,.0068,8e-4,f],[-.007,.0052,.0056,4e-4,f],[-.003,.0034,.0034,0,m]];for(let p=0;p<=18;p++){let w=p/18;v.push([w*.078,Dg(.0032,.0021,w**.6)*(1+.22*$r(0,w-.8)*5),.0024,-.0016*Ka(w*Ya*.9)-.004*w*w,p%2?c:p%4?[.016,.11,.3]:m])}v.push([.08,3e-4,3e-4,-.004,m]),u(v,8);for(let p of[-1,1]){A([[p*.001,-.004,.078],[p*.0026,-.0042,.0865]],9e-4,m);for(let w of[0,1])a(l,p,w,.064,w?.0185:.015,[p*.003,.0062,w?-.005:-.015],s,w?-.1:.1)}}});function a(s,l,h,u,A,f,c,m){let d=c===So?7:12,v=-1;for(let p=0;p<=d;p++){let w=p/d,b=A*(c===So?Ka(Ya*(.08+.88*w))**.7:Xr(1,.22+3.2*w)**.7*(1-$r(0,(w-.72)/.28)**2.2)**.5*(h?1-.25*w:.78+.22*w)),g=-m*u*w,E=[.38,-.62].map(B=>o(n,[f[0]+l*w*u,f[1]+.04*u*Ka(w*Ya),f[2]+g-B*b],[0,1,0],[s,l*(1+h),w,c],[w*u,B*b,B>0?0:1]));v>=0&&n.index.push(v,v+1,E[0],v+1,E[1],E[0]),v=E[0]}}let i=s=>{let l=new ot;for(let[h,u,A]of[["position",3,s.pos],["normal",3,s.nor],["part",4,s.part],["ink",3,s.ink]])l.setAttribute(h,new De(A,u));return l.setIndex(s.index),l.boundingSphere=new Ut(new j,1e4),l};return{solid:i(t),clear:i(n)}}var Pg=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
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
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,Gg=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,Wg=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${K1}
${Gg}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),Ug=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${K1}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Y1({scene:e,phone:t=!1}){let n=t?q1.light:q1.full,o=n.length,a=Array.from({length:o},()=>new vt),i=Array.from({length:o},()=>new vt),s={value:0},{solid:l,clear:h}=Ng(n),u={flyAt:{value:a},flyHow:{value:i},flyClock:s},A=(v,p,w)=>{let b=new Ie(v,new zt({uniforms:u,vertexShader:Pg(o),fragmentShader:p,side:ct,fog:!1,...w}));return b.frustumCulled=!1,b.visible=!1,b.matrixAutoUpdate=!1,e.add(b),b},f=A(l,Wg,{}),c=A(h,Ug,{transparent:!0,depthWrite:!1});f.name="insects",c.name="insect_wings",c.renderOrder=3;let m=v=>n.flatMap((p,w)=>(v==="butterfly"?p<6:p===v)?[w]:[]);function d(v,p,w,b,g,E,B,r,y=1){a[v].set(p,w,b,g),i[v].set(E,B,r,y)}return{mesh:f,wings:c,roll:n,of:m,pose:d,at:a,how:i,clock:s,held:!1,away:v=>{i[v].w=0},show(){f.visible=i.some(v=>v.w>0),c.visible=n.some((v,p)=>v>=So&&i[p].w>0)}}}var Og=e=>Math.min(1,Math.max(0,e));function jo(e){let t=Og(e);return t*t*(3-2*t)}function j1(e,t,n,o,a=.02){let i=n-a;if(!e||i<-.05||i>.055)return n;let s=(t-e.x0)/e.cw-.5,l=(o-e.z0)/e.ch-.5,h=Math.floor(s),u=Math.floor(l),A=e.N;if(h<2||h>=A-3||u<2||u>=A-3)return n;let f=s-h,c=l-u,m=0;for(let v=0,p=h-2+A*(u-2);v<6;v++,p+=A){let w=v===0?1-c:v===1?4-3*c:v===2?6-2*c:v===3?4+2*c:v===4?1+3*c:c,b=e.h;m+=w*((1-f)*b[p]+(4-3*f)*b[p+1]+(6-2*f)*b[p+2]+(4+2*f)*b[p+3]+(1+3*f)*b[p+4]+f*b[p+5])}let d=m/256-n;return n+Math.max(-.011,Math.min(.011,d))*jo((.054-i)/.035)*jo((i+.05)/.031)*jo((.036-Math.abs(d))/.02)}function nc(e,t){let n=Math.sqrt(Math.min((e-10.75)**2+(t-15.08)**2,(e+8.9)**2+(t+18.1)**2)),o=.57*Math.sin(.63*e+.42*t)+.43*Math.sin(1.37*t-.89*e+1.6);return 1-jo((n-1.16)/1.81)*(1-.68*jo((o-.22)/.69))}function J1(e,t){let n=jo((t-13.55)/1.67),o=10.6-.29*jo((t-11.45)/2.75)+.06*n;return Math.abs(e-o)-(.27+.13*n)}function X1(e,t){return Math.max(11.85-t,t-15.66,J1(e,t))}function qg(e,t){let n=e<10.45?1.7:4.4,o=jo((t-12.2)/.9);return J1(e,t)+o*(.085*Math.sin(2.7*t+n)+.045*Math.sin(6.1*t+2.3*n))-.4*jo((t-14.05)/1.05)}function $1(e,t){return jo((t-11.65)/1.3)*jo((15.7-t)/.45)*(1-jo(qg(e,t)/.31))}function Z1(e){return .02+.0027*Math.sin(.89*e)+.00125*Math.sin(1.53*e+.52)+55e-5*Math.sin(.49*e+2.2)}var gt={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},Yl=`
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
`,jl=Yl+`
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
${jl}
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
`;var{sin:Fo,cos:Cr,PI:Xl,min:Vg,max:Kg,abs:$l,hypot:tu,sqrt:nu}=Math,Ja=2*Xl,Yg=(e,t,n)=>e+(t-e)*n,rc=[36,52],kn=.02,Zl=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],jg=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],Jg=(e,t)=>{let n=e-gt.centre[0],o=t-gt.centre[1];return $l(n*gt.axis[0]+o*gt.axis[1])<5.5&&$l(o*gt.axis[0]-n*gt.axis[1])<2.4},ou=[-.72,-.17];function ru(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let a of Zl){let i=[];for(let s=0;s<9e3&&i.length<a.pads;s++){let l=n()*Ja,h=a.r*nu(n()),u=a.at[0]+Cr(l)*h*1.25,A=a.at[1]+Fo(l)*h,f=n()*Ja,c=n(),m=e(u,A);if(m==null||m<ou[0]||m>ou[1]||jg.some(([v,p,w])=>tu(u-v,A-p)<w)||Jg(u,A))continue;let d=.085+.085*c**1.3;i.some(v=>tu(v[0]-u,v[2]-A)<.98*(v[3]+d))||i.push([u,m,A,d,f,c])}o.push(...i)}return{pads:o}}function au(e,{level:t,time:n},o=!1){let a=ru(e).pads,i=[],s=[],l=[],h=[],u=o?16:22,A=(v,p,w)=>(i.push(...v),s.push(p[0],p[1]),l.push(...w),i.length/3-1);for(let[v,,p,w,b,g]of a){let E=g>.82?.02:.004,B=[0,.5,.86,1],r=i.length/3;B.forEach((y,x)=>{for(let I=0;I<=u;I++){let S=b+.2+(Ja-.4)*I/u,R=1+.03*Fo(S*5+g*30)+.02*Fo(S*9),k=w*y*(x?R:0),M=x?1:0;A([v+Cr(S)*k*M,kn+.007+E*y**4*(1+.5*Fo(S*3+g*9))+.0025*y*y*Fo(S*4+g*20),p+Fo(S)*k*M],[v,p],[g*.9,(S-b)/Ja,y])}});for(let y=0;y<B.length-1;y++)for(let x=0;x<u;x++){let I=r+y*(u+1)+x;y&&h.push(I,I+1,I+u+1),h.push(I+1,I+u+2,I+u+1)}}let f=a.filter((v,p)=>p%4===1&&v[5]<.8);f.forEach(([v,,p,w,b,g],E)=>{let B=b+3,r=v+Cr(B)*w*1.05,y=p+Fo(B)*w*1.05,x=.07+.02*(g*7.3%1),I=E%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([R,k,M,_,C],Q)=>{for(let T=0;T<R;T++){let L=b+(T+Q*.37)/R*Ja,F=x*k,D=Yg(1.35,M,I),z=Cr(L),P=Fo(L),W=i.length/3;for(let H=0;H<=3;H++)for(let N=-1;N<=1;N++){let G=H/3,U=_/.024*.3*x*Fo(Xl*Vg(1,.12+G*.8))**.8*(H===3?.1:1)*N,q=F*Fo(D)*G+F*.22*G*G-F*.16*(1-$l(N))*Fo(Xl*G);A([r+z*(F*Cr(D)*G+.006)-P*U,kn+.012+.004*Q+q,y+P*(F*Cr(D)*G+.006)+z*U],[v,p],[C+g*.9,N,G])}for(let H=0;H<3;H++)for(let N=0;N<2;N++){let G=W+H*3+N;h.push(G,G+1,G+3,G+1,G+4,G+3)}}}),I===1)for(let R=0;R<14;R++){let k=R*2.4,M=.004+.016*nu(R/14),_=Cr(k),C=Fo(k),Q=kn+.03+.014*(1-R/20),T=i.length/3;A([r+_*M*.5-C*.002,kn+.018,y+C*M*.5+_*.002],[v,p],[3,0,0]),A([r+_*M*.5+C*.002,kn+.018,y+C*M*.5-_*.002],[v,p],[3,0,0]),A([r+_*M*1.3,Q,y+C*M*1.3],[v,p],[3,0,1]),h.push(T,T+1,T+2)}});let c=new ot;c.setAttribute("position",new De(i,3)),c.setAttribute("floats",new De(s,2)),c.setAttribute("made",new De(l,3)),c.setIndex(h),c.computeVertexNormals();{let v=c.attributes.normal;for(let p=0;p<v.count;p++)v.getY(p)<0&&v.setXYZ(p,-v.getX(p),-v.getY(p),-v.getZ(p))}let m=new ft({side:ct});m.name="water_lilies",m.customProgramCacheKey=()=>"water-lilies",m.onBeforeCompile=v=>{Object.assign(v.uniforms,{lilyLevel:t,lilyTime:n}),v.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+v.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${kn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(kn-.05).toFixed(3)}, floats.y), smoothstep(${rc[0].toFixed(1)}, ${rc[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),v.fragmentShader=`varying vec3 vLily;
`+v.fragmentShader.replace("#include <color_fragment>",Xg)};let d=new Ie(c,m);return d.name="water_lilies",d.userData.pads=a.length,d.userData.flowers=f.length,c.computeBoundingSphere(),d}var Jl={toward:[-.866,-.5],run:1.02};function su(e,{level:t},n=!1){let o=n?9:14,a=[],i=[],s=[];for(let[A,,f,c,m]of ru(e).pads){let d=Kg(.03,kn-e(A,f)),v=d*Jl.run;for(let[p,w,b,g,E,B]of[[-.012,-.008,1.02,1.2,0,.34],[Jl.toward[0]*v,Jl.toward[1]*v,.84,1.1+.35*d,d/1.33,.52*Math.exp(-d*.9)]]){let r=a.length/3,y=A+p,x=f+w,I=(S,R,k)=>{a.push(y+Cr(R)*c*S,kn+.0035,x+Fo(R)*c*S),i.push(E,k)};I(0,0,B);for(let[S,R]of[[b*.82,B],[b*g,0]])for(let k=0;k<o;k++)I(S,m+k/o*Ja,R);for(let S=0;S<o;S++){let R=r+1+S,k=r+1+(S+1)%o;s.push(r,k,R,R,k,R+o,k,k+o,R+o)}}}let l=new ot;l.setAttribute("position",new De(a,3)),l.setAttribute("shade",new De(i,2)),l.setIndex(s),l.computeBoundingSphere();let h=new zt({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:ct,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${kn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(rc[0]*.7).toFixed(1)}, ${rc[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),u=new Ie(l,h);return u.name="lily_shade",u.renderOrder=2,u}var Xg=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var $n=.02,e0=new j(14,0,0),Xa={c:new j(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function iu(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var $a=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function ac(e,t={},{side:n=ct,blending:o=Kf}={}){return new zt({uniforms:{uColor:{value:new lt},uColor2:{value:new lt},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function cu({scene:e,camera:t,groundY:n,still:o=!1,lightTier:a=!1,seed:i=Math.random()*1e9|0}){let s=iu(i),l=(J,X)=>J+(X-J)*s(),h=0,u=new j,A=new j;function f(J,X,ce=.7){t.getWorldDirection(u),u.y=0,u.lengthSq()<1e-6&&u.set(0,0,-1),u.normalize();let we=Math.atan2(u.x,u.z)+(s()-.5)*ce,Ee=l(J,X);return new j(t.position.x+Math.sin(we)*Ee,0,t.position.z+Math.cos(we)*Ee)}let c=Y1({scene:e,phone:a}),m=c.of("butterfly").map(J=>({id:J,ph:s()*10,pos:new j,vel:new j,goal:null,rest:0,h:.85,yaw:s()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),d=[],v={x0:-14,x1:38,z0:-20,z1:18},p=()=>!1;function w(J,X,ce){for(let we=0;we<30;we++){let Ee=J?new j(J.x+l(-ce,ce),0,J.z+l(-ce,ce)):new j(l(v.x0,v.x1),0,l(v.z0,v.z1));if(!(J&&Math.hypot(Ee.x-J.x,Ee.z-J.z)<X)&&n(Ee.x,Ee.z)>.25&&!p(Ee.x,Ee.z))return Ee}return null}let b=!1,g=!1,E=l(15,35);function B(J){let X=m[0],ce=J?new j(J.x,0,J.z):w(f(5,8,.3),0,1.5);return ce?(X.pos.set(ce.x,n(ce.x,ce.z)+X.h,ce.z),X.goal=w(ce,1,3),g=!0,!0):!1}let r=(J,X)=>(J[0]-X[0])**2+(J[1]-X[1])**2+(J[2]-X[2])**2;function y(J,X){let ce=d.filter(we=>we[3]>1&&!m.some(Ee=>Ee!==J&&Ee.perch&&r(Ee.perch,we)<.06));return ce.length?(J.perch=X||ce[Math.floor(s()*ce.length)],J.sat=0,J.stay=l(9,26),!0):!1}function x(J,X,ce,we){let Ee=J.perch,Le=A.set(Ee[0]-J.pos.x,0,Ee[2]-J.pos.z),Ze=Le.length(),Tt=Ee[1]+.012;if(J.sat){J.sat+=X,J.pos.lerp(A.set(Ee[0],Tt,Ee[2]),Math.min(1,X*5));let Qt=.16+1.3*$a(-.1,.75,Math.sin(ce*.55)+.35*Math.sin(ce*1.9));J.open+=(Qt-J.open)*Math.min(1,X*3.2),(J.sat>J.stay||t.position.distanceToSquared(J.pos)<.12)&&(J.perch=null,J.rest=0,J.goal=w(J.pos,2,6)||w()||J.goal,J.vel.set(0,0,.6))}else{let Qt=Math.min(1.1,.25+Ze*.9),Bo=Math.atan2(Le.z,Le.x)+Math.min(1,Ze)*(.8*Math.sin(ce*.9)+.5*Math.sin(ce*2.3));J.vel.lerp(A.set(Math.cos(Bo)*Qt,0,Math.sin(Bo)*Qt),Math.min(1,X*4)),Ze<.25?(J.pos.x+=(Ee[0]-J.pos.x)*Math.min(1,X*3.5),J.pos.z+=(Ee[2]-J.pos.z)*Math.min(1,X*3.5)):J.pos.addScaledVector(J.vel,X);let Dt=Tt+Math.min(.7,Ze*.6)+.06*Math.sin(ce*3.1)*Math.min(1,Ze);J.pos.y+=(Dt-J.pos.y)*Math.min(1,X*3),J.vel.lengthSq()>1e-4&&Ze>.12&&(J.yaw=Math.atan2(-J.vel.x,-J.vel.z)),J.open=.22+1.02*(.5+.5*Math.sin(ce*24)),Ze<.02&&Math.abs(Tt-J.pos.y)<.02&&(J.sat=.001)}c.pose(J.id,J.pos.x,J.pos.y,J.pos.z,J.yaw,.03*Math.sin(ce*1.3),J.sat?.22:.1,J.open,we)}let I=c.of(So).map(J=>({id:J,from:null,to:null,t0:0,fly:1,hold:1,ph:s()*9,yaw:0}));function S(J){let X=J.to||d[Math.floor(s()*d.length)],ce=null;for(let we=0;we<14;we++){let Ee=d[Math.floor(s()*d.length)],Le=r(Ee,X);Le>.004&&!I.some(Ze=>Ze.to===Ee)&&(!ce||Le<r(ce,X)&&s()<.85)&&(ce=Ee)}J.from=X,J.to=ce||X,J.t0=h,J.fly=.7+Math.sqrt(r(J.from,J.to))/.85,J.hold=l(1.2,5)}function R(){if(!d.length||o&&!k){I.forEach(J=>c.away(J.id));return}for(let J of I){(!J.to||h-J.t0>J.fly+J.hold)&&S(J);let X=Math.min(1,(h-J.t0)/J.fly),ce=$a(0,1,X),we=Math.sin(X*Math.PI),Ee=h*1.7+J.ph,Le=[0,1,2].map(Qt=>J.to[Qt]-J.from[Qt]),Ze=X>=1,Tt=Ze?.9*Math.sin(Ee*.8):0;if(X<.85&&Le[0]*Le[0]+Le[2]*Le[2]>1e-4){let Qt=Math.atan2(-Le[0],-Le[2]);J.yaw+=Math.atan2(Math.sin(Qt-J.yaw),Math.cos(Qt-J.yaw))*.12}c.pose(J.id,J.from[0]+Le[0]*ce+.05*we*Math.sin(Ee*3.1),J.from[1]+Le[1]*ce+.012+we*(.07+.05*Math.sin(Ee*2.3)),J.from[2]+Le[2]*ce+.05*we*Math.cos(Ee*2.7),J.yaw+Tt,.1*we*Math.sin(Ee*3.1),Ze?.35+.08*Math.sin(Ee*4):-.12,Ze?0:1)}}let k=!1;function M(J){if(b||(b=!0,m.forEach(X=>{let ce=w();ce&&(X.pos.set(ce.x,n(ce.x,ce.z)+.85,ce.z),X.goal=w(ce,2,8))})),o&&!g){m.forEach(X=>c.away(X.id));return}if(!o&&h>=E){let X=m[Math.floor(s()*m.length)],ce=w(f(4,9,.5),0,1.5);ce&&(X.goal=ce),E=h+l(30,70)}m.forEach((X,ce)=>{if(!X.goal)return;let we=h+X.ph,Ee=!o||X===m[0]||X.stay>1e5?1:0;if(X.perch){x(X,J,we,Ee);return}let Le=A.set(X.goal.x-X.pos.x,0,X.goal.z-X.pos.z),Ze=Le.length();if(Ze<.6&&(X.rest+=J,X.rest>l(.5,3))){if(d.length&&s()<.3&&y(X))return;X.goal=s()<.75?w(X.pos,2,7)||X.goal:w()||X.goal,X.rest=0}let Tt=Math.atan2(Le.z,Le.x)+1.1*Math.sin(we*.9)+.6*Math.sin(we*2.3+ce),Qt=(Ze<.6?.35:1.1)*(.75+.35*Math.sin(we*3.1));if(X.vel.lerp(new j(Math.cos(Tt)*Qt,0,Math.sin(Tt)*Qt),Math.min(1,J*3)),p(X.pos.x,X.pos.z)){let Kt=w();Kt&&(X.pos.set(Kt.x,n(Kt.x,Kt.z)+X.h,Kt.z),X.goal=w(Kt,2,8)||Kt)}else p(X.pos.x+X.vel.x*J,X.pos.z+X.vel.z*J)?(X.vel.multiplyScalar(-.6),X.goal=w(X.pos,2,7)||w()||X.goal):X.pos.addScaledVector(X.vel,J);p(X.goal.x,X.goal.z)&&(X.goal=w(X.pos,2,7)||w()||X.goal);let Bo=Math.sin(we*24)*(Math.sin(we*.7+ce)>-.55?1:.12),Dt=n(X.pos.x,X.pos.z);!(Dt>.1)&&X.goal&&(X.goal=w(X.pos,0,4)||w()),X.pos.y+=(Math.max(Dt,.02)+X.h+.3*Math.sin(we*.8+ce)+.08*Bo-X.pos.y)*Math.min(1,J*4),X.vel.lengthSq()>1e-6&&(X.yaw=Math.atan2(-X.vel.x,-X.vel.z)),X.open=.22+1.02*(.5+.5*Bo),c.pose(X.id,X.pos.x,X.pos.y,X.pos.z,X.yaw,.15*Math.sin(we*1.7),.12,X.open,Ee)})}let _=c.of(ja).map(J=>({id:J,pos:new j,yaw:0,from:new j,to:new j,t0:0,hold:0})),C=null,Q=l(8,18);function T(){t.getWorldDirection(u);let J=Zl.filter(({at:[X,ce]})=>{let we=X-t.position.x,Ee=ce-t.position.z,Le=Math.hypot(we,Ee);return Le>2&&Le<24&&(we*u.x+Ee*u.z)/Le>.3});if(J.length){let{at:[X,ce]}=J[Math.floor(s()*J.length)];return new j(X,$n,ce)}for(let X=0;X<24;X++){let ce=f(3,16,1.1),we=n(ce.x,ce.z);if(we>-.25&&we<.18)return ce.y=Math.max(we,$n),ce}return null}function L(J){let X=J||T();if(!X)return!1;let ce=s()<.6?1:2;return C={t0:h,dur:l(26,48),c:X,n:ce},_.forEach((we,Ee)=>{we.from.set(X.x+l(-1,1),X.y+l(.9,1.4),X.z+l(-1,1)),we.to.copy(we.from),we.t0=h,we.hold=l(.6,2),we.pos.copy(we.from),Ee>=ce&&c.away(we.id)}),!0}function F(){if(!C){!o&&h>=Q&&!L()&&(Q=h+10);return}let J=h-C.t0;if(J>C.dur){C=null,_.forEach(X=>c.away(X.id)),Q=h+l(14,40);return}_.forEach((X,ce)=>{if(ce>=C.n)return;let we=(h-X.t0)/.45;if(we>=1&&h-X.t0>.45+X.hold){X.from.copy(X.pos);let Tt=C.c;X.to.set(Tt.x+l(-2.2,2.2),0,Tt.z+l(-2.2,2.2)),X.to.y=Math.max(n(X.to.x,X.to.z),$n)+l(.85,1.5),J>C.dur-2&&(X.to.y+=6),X.t0=h,X.hold=l(.5,2.2)}let Ee=$a(0,1,Math.min(1,we));X.pos.lerpVectors(X.from,X.to,Ee),X.pos.y+=.02*Math.sin(h*7+ce);let Le=X.to.clone().sub(X.from);if(Le.lengthSq()>1e-6){let Tt=Math.atan2(-Le.x,-Le.z);X.yaw+=Math.atan2(Math.sin(Tt-X.yaw),Math.cos(Tt-X.yaw))*.2}let Ze=we>0&&we<1?Math.sin(we*Math.PI):0;c.pose(X.id,X.pos.x,X.pos.y,X.pos.z,X.yaw,.12*Math.sin(h*2.1+ce)*(1-Ze),-.3*Ze,1,Math.max(0,Math.min(1,J/.8,(C.dur-J)/.8)))})}let D=U1({scene:e,camera:t,rand:s}),z=l(4,7),P=new po,W=new tt,H=new j(10,$n+.4,0),N=(J,X)=>{let ce=n(J,X);return ce===0||ce<-.2},G=[0,1,2,3,4,5,6,7].map(J=>[7*Math.cos(J*Math.PI/4),7*Math.sin(J*Math.PI/4)]),U=[10.75,15.08],q=J=>N(J.x,J.z)&&Math.hypot(J.x-U[0],J.z-U[1])>20&&G.every(([X,ce])=>n(J.x+X,J.z+ce)<.05),V=J=>[0,1,2,3,4,5,6,7].some(X=>{let ce=X*Math.PI/4;return[11,16,21].some(we=>n(J.x+Math.cos(ce)*we,J.z+Math.sin(ce)*we)>.05)});function O(){for(let J=0;J<80;J++){let X=new j(l(-40,62),$n+.4,l(-38,48)),ce=X.distanceTo(t.position);if(P.containsPoint(X)&&ce>8&&ce<H.distanceTo(t.position)+4&&q(X)&&V(X))return X}for(let J=0;J<24;J++){let X=f(12,40,.8);if(q(X))return X}return null}function Y(J){t.updateMatrixWorld(),W.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),P.setFromProjectionMatrix(W);let X=J||O();if(!X)return!1;let ce=s()<.35?1:s()<.55?2:3,we=[X];for(let Ee=1;Ee<ce;Ee++)we.push(s()<.45?we[Ee-1]:O()||we[Ee-1]);return D.school(we)}let te=!1;function ee(J){if(te=J,J)for(let X of[...D.fishes,...Object.values(D.parts).flat().map(ce=>ce.mesh)])X&&(X.visible=!1)}function ae(J){te||(D.update(J),!D.active&&!o&&h>=z&&(z=h+(Y()?l(12,22):2)))}let oe=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,Z=Array.from({length:5},()=>{let J=ac(oe),X=new Ie(new zo(.13,.21),J);return X.visible=!1,e.add(X),{l:X,m:J,st:null}}),$=l(4,10);function me(J){let X=Z.find(Le=>!Le.st);if(!X)return;let ce=l(0,Math.PI*2),we=Xa.r*Math.sqrt(s()),Ee=J||new j(Xa.c.x+Math.cos(ce)*we,l(Xa.y0,Xa.y1),Xa.c.z+Math.sin(ce)*we);X.st={t0:h,p0:Ee.clone(),fall:l(.55,.85),sway:l(.25,.5),per:l(1.3,2.2),ph:l(0,6),spin:l(2,5),drift:new Fe(l(.15,.45),l(-.15,.15)),landed:-1},X.m.uniforms.uColor.value.set(s()<.6?"#7d9a3c":s()<.5?"#b7a640":"#a7863a"),X.l.visible=!0,X.l.position.copy(Ee)}function he(){!o&&h>=$&&(t.position.distanceTo(Xa.c)<70&&me(),$=h+l(6,16)),Z.forEach(J=>{let X=J.st;if(!X)return;let ce=h-X.t0;if(X.landed<0){let we=X.p0.y-X.fall*ce,Ee=X.p0.x+X.drift.x*ce+X.sway*Math.sin(ce*6.283/X.per+X.ph),Le=X.p0.z+X.drift.y*ce+X.sway*.6*Math.cos(ce*6.283/X.per+X.ph),Ze=n(Ee,Le)+.03;J.l.position.set(Ee,Math.max(we,Ze),Le),J.l.rotation.set(ce*X.spin,ce*X.spin*.7+X.ph,.9*Math.sin(ce*6.283/X.per+X.ph)),we<=Ze&&(X.landed=h,J.l.rotation.set(-Math.PI/2+l(-.3,.3),0,l(0,6)))}else{let we=(h-X.landed)/6;J.m.uniforms.uAlpha.value=1-$a(.5,1,we),we>1&&(J.st=null,J.l.visible=!1,J.m.uniforms.uAlpha.value=1)}})}let ue=1.45;function ge(){let J=[],X=[],ce=[],we=[],Ee=[],Le=at=>new lt(at),Ze=Le("#f3f4f2"),Tt=Le("#a4adb5"),Qt=Le("#e9bd3c"),Bo=Le("#1c1c1c");function Dt(at,Gt,Io,Zt){return J.push(at[0],at[1],at[2]),X.push(Gt.r,Gt.g,Gt.b),ce.push(Io),we.push(Zt[0],Zt[1],Zt[2]),J.length/3-1}function io(at,Gt,Io,Zt,Yt,gr,Sn=12,Hr=10,El=0){let N2=J.length/3;for(let Nr=0;Nr<=Hr;Nr++){let Ra=Nr/Hr*Math.PI,Wn=Math.cos(Ra),ka=Math.sin(Ra);for(let bl=0;bl<=Sn;bl++){let Uf=bl/Sn*Math.PI*2,Bl=ka*Math.cos(Uf),Il=ka*Math.sin(Uf),P2=typeof gr=="function"?gr(Bl,Il,Wn):gr,Of=1-El*Math.max(0,-Wn);Dt([Bl*Zt*Of,Gt+Il*Yt*Of,at+Wn*Io],P2,-9,[Bl/Zt,Il/Yt,Wn/Io].map((G2,J5,W2)=>G2/Math.hypot(...W2)))}}for(let Nr=0;Nr<Hr;Nr++)for(let Ra=0;Ra<Sn;Ra++){let Wn=N2+Nr*(Sn+1)+Ra,ka=Wn+Sn+1;Ee.push(Wn,ka,Wn+1,Wn+1,ka,ka+1)}}io(0,0,.26,.062,.06,(at,Gt)=>Gt>.35&&Math.abs(at)<.85?Tt:Ze,12,10,.45),io(.265,.04,.06,.042,.045,(at,Gt,Io)=>Io>.2&&Gt>.25&&Math.abs(at)>.55&&Math.abs(at)<.85?Bo:Ze,8,6),io(.345,.03,.05,.012,.016,Qt,6,5);{let at=J.length/3,Gt=[0,1,0];Dt([0,.012,-.18],Ze,-9,Gt),Dt([-.065,.006,-.33],Ze,-9,Gt),Dt([.065,.006,-.33],Ze,-9,Gt),Dt([0,.006,-.315],Ze,-9,Gt),Ee.push(at,at+1,at+3,at,at+3,at+2)}let Kt=ue/2,Vo=.36,wl=at=>at<Vo?.06+.04*at/Vo:.1-.62*(at-Vo),H2=at=>at<Vo?-.12+.005*at/Vo:-.115-.3*(at-Vo);for(let at of[1,-1]){let Gt=J.length/3,Io=14;for(let Zt=0;Zt<=Io;Zt++){let Yt=.05+(Kt-.05)*Zt/Io,gr=wl(Yt),Sn=H2(Yt),Hr=Math.max(0,(Yt-(Kt-.16))/.16),El=Sn+(gr-Sn)*Math.pow(Hr,1.5)*.92;Dt([at*Yt,.03,gr],Ze,at*Yt,[0,1,0]),Dt([at*Yt,.03,El],Ze,at*Yt,[0,1,0])}for(let Zt=0;Zt<Io;Zt++){let Yt=Gt+2*Zt;Ee.push(Yt,Yt+1,Yt+2,Yt+1,Yt+3,Yt+2)}}for(let at=0;at<Ee.length;at+=3){let[Gt,Io,Zt]=[Ee[at],Ee[at+1],Ee[at+2]];if(ce[Gt]===-9)continue;let Yt=J[Io*3]-J[Gt*3],gr=J[Io*3+2]-J[Gt*3+2],Sn=J[Zt*3]-J[Gt*3],Hr=J[Zt*3+2]-J[Gt*3+2];gr*Sn-Yt*Hr<0&&(Ee[at+1]=Zt,Ee[at+2]=Io)}let Fr=new ot;return Fr.setAttribute("position",new De(J,3)),Fr.setAttribute("color",new De(X,3)),Fr.setAttribute("span",new De(ce,1)),Fr.setAttribute("normal",new De(we,3)),Fr.setIndex(Ee),Fr.boundingSphere=new Ut(new j,1),Fr}let le=`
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
    }`,ze=ge(),ke=5,se=new zt({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new j(.84,.24,.485).normalize()}},vertexShader:le,fragmentShader:Me,side:ct,fog:!1}),pe=new Ot;pe.visible=!1,e.add(pe);let re=Array.from({length:ke},()=>{let J=se.clone(),X=new Ie(ze,J);return X.frustumCulled=!1,pe.add(X),{g:X,m:J,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:s()*6.28}}),ie=null,Ce=l(6,12),Se=new j,Be=new j,_e=new j,ne=new j,ve=new j,Ae=new j,Qe=new tt,K=new j(0,1,0),fe=new eo,be=new j(0,0,1);function Te(){t.getWorldDirection(u),u.y=0,u.lengthSq()<1e-6&&u.set(0,0,-1),u.normalize();let J=e0.clone().sub(t.position).setY(0);J.lengthSq()<1&&J.copy(u),J.normalize();let X=new j(-J.z,0,J.x),ce=e0.clone().addScaledVector(J,l(80,110)).addScaledVector(X,l(-5,15)).setY(0),we=s()<.35,Ee=e0.clone().addScaledVector(X,we?l(2,16):l(24,34)).addScaledVector(J,l(-8,8)).setY(0),Le=2+Math.floor(s()*(ke-2)),Ze=ce.distanceTo(Ee),Tt=X.clone().multiplyScalar(.12).addScaledVector(J,-1).normalize(),Qt=l(3.4,4.4),Bo=l(5,9);ie={t0:h,n:Le,from:ce,mid:Ee,L1:Ze,on:Tt,speed:Qt,hold:Bo,h0:l(12,16),h1:l(9,13),dur:Bo+3+(Ze+60)/Qt},re.forEach((Dt,io)=>{Dt.g.visible=io<Le,Dt.r=l(5,10),Dt.w=(s()<.75?1:-1)*l(6.5,8.5)/Dt.r,Dt.ph=l(0,6.28),Dt.y=l(-2,2),Dt.bout=h+l(0,6),Dt.boutLen=l(1.6,3.2),Dt.off=[l(-6,6),l(-6,6)]}),pe.visible=!0}function Re(J,X,ce){let we=X-ie.hold,Ee=.3*X+(we<=0?0:we<6?ie.speed*we*we/12:ie.speed*(we-3)),Le=Ee<ie.L1?ie.from.clone().lerp(ie.mid,Ee/ie.L1):ie.mid.clone().addScaledVector(ie.on,Ee-ie.L1),Ze=Math.min(1,Ee/ie.L1),Tt=ie.h0+(ie.h1-ie.h0)*Ze*Ze*(3-2*Ze),Qt=J.ph+J.w*X;return ce.set(Le.x+J.off[0]+J.r*Math.cos(Qt),Tt+J.y+.8*Math.sin(X*.4+J.ph),Le.z+J.off[1]+J.r*Math.sin(Qt))}function nt(){if(!ie)if(!o&&h>=Ce)Te();else return;let J=h-ie.t0;if(J>ie.dur){ie=null,pe.visible=!1,Ce=h+l(25,50);return}for(let X=0;X<ie.n;X++){let ce=re[X];Re(ce,J,ce.g.position),Re(ce,J-.1,Se),Re(ce,J+.1,Be),Ae.subVectors(Be,Se).multiplyScalar(5),_e.copy(Be).add(Se).addScaledVector(ce.g.position,-2).multiplyScalar(100),Qe.lookAt(Ae,ve,K),ce.g.quaternion.setFromRotationMatrix(Qe),ne.setFromMatrixColumn(Qe,0),ce.g.quaternion.multiply(fe.setFromAxisAngle(be,-Math.atan2(_e.dot(ne),9.8))),ce.g.scale.setScalar(Math.min(1.5,Math.max(1,ce.g.position.distanceTo(t.position)/90))),h>ce.bout+ce.boutLen&&(ce.bout=h+l(3,9),ce.boutLen=l(1.4,3));let we=$a(ce.bout,ce.bout+.3,h)*(1-$a(ce.bout+ce.boutLen-.3,ce.bout+ce.boutLen,h)),Ee=(h-ce.bout)*2.6*6.283+ce.flapPh,Le=Math.sin(Ee);ce.m.uniforms.uArm.value=.13+.03*Math.sin(h*.7+X)+we*.48*Le,ce.m.uniforms.uHand.value=-.22+we*(.3*Math.sin(Ee-.7)-.05)}}let We=new Ot,et=new zt({uniforms:{uSun:{value:new j(.84,.24,.48).normalize()}},vertexShader:"varying vec3 vN, vV; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 uSun; varying vec3 vN, vV;
      void main(){ vec3 n = normalize(vN); float f = pow(1. - abs(dot(n, vV)), 2.);
        float spec = pow(max(dot(reflect(-uSun, n), vV), 0.), 40.);
        vec3 c = mix(vec3(.18, .36, .26), vec3(.55, .78, .62), f) + vec3(1., .97, .9) * spec * 1.4;
        gl_FragColor = vec4(c, .55 + .4 * f + spec);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1}),de=new Ie(new jt(.038,.04,.17,14,1,!1),et),Pe=new Ie(new jt(.016,.038,.045,14,1,!0),et);Pe.position.y=.1075;let Ge=new Ie(new jt(.015,.016,.05,12,1,!0),et);Ge.position.y=.155;let rt=new Ie(new jt(.0135,.0125,.03,10),new ft({color:"#9a7350"}));rt.position.y=.185;let Ve=new Ie(new jt(.018,.018,.12,10),new ft({color:"#e8dcc0"}));Ve.position.y=0;let mt=new Ie(new jt(.0195,.0195,.008,10),new ft({color:"#a8423a"})),dt=new Ot;dt.add(Ve,mt,de,Pe,Ge,rt),dt.rotation.z=Math.PI/2-.12,We.add(dt);let At=ac(`
    vec2 q = abs(p - .5) * 2.;
    float s = max(1. - smoothstep(.0, .08, q.y) * 1. - q.x, 0.) + max(1. - smoothstep(.0, .08, q.x) - q.y, 0.);
    o.a = clamp(s + (1. - smoothstep(.0, .35, length(q))) * .8, 0., 1.);
    o.rgb = vec3(1., .98, .9);`,{},{blending:Yf}),it=new Ie(new zo(.4,.4),At);it.visible=!1,We.scale.setScalar(2.6),e.add(We,it),We.visible=!1;let Eo=0,Vt=`
    vec2 q = (p - .5) * 2.; float r = length(q * vec2(1., 2.6));
    float body = 1. - smoothstep(.30, .46, r);
    o.a = body * .34 * uAlpha; o.rgb = vec3(.10, .20, .17);`,ho=`
    vec2 q = (p - .5) * 2.; float r = length(q), an = atan(q.y, q.x);
    float rr = r + .006 * sin(an * 3. + uColor2.r * 30.) + .004 * sin(an * 5. - uColor2.r * 11.);
    float crest = exp(-pow((rr - .80) / .03, 2.)), trough = exp(-pow((rr - .73) / .04, 2.));
    o.a = (crest * .15 + trough * .12) * uAlpha * (1. - smoothstep(.92, 1., r));
    o.rgb = mix(vec3(.24, .31, .35), vec3(.86, .90, .92), crest / max(crest + trough, .001));`,Lr=[0,1].map(()=>{let J=ac(ho);J.uniforms.uColor2.value.setRGB(s(),0,0);let X=new Ie(new zo(1,1).rotateX(-Math.PI/2),J);return X.visible=!1,e.add(X),{r:X,m:J}}),qo=ac(Vt),bo=new Ie(new zo(2.2,2.2).rotateX(-Math.PI/2),qo);bo.visible=!1,e.add(bo);let Cn=null,pr=0,Ca=l(5,10),Sa=[-1e9,-1e9],Ma=[new Fe,new Fe];function Bi(J){Cn=J,D.setRipples(J)}let Cs=new j(35,$n,23);function Ss(J){if(o||(Eo+=J),o&&!We.userData.shown){We.visible=!1,it.visible=!1,bo.visible=!1,Lr.forEach(io=>{io.r.visible=!1});return}let X=Eo*.004,ce=Cs.x+2*Math.sin(X*6.283)+.6*Math.sin(X*17.1),we=Cs.z+1.2*Math.sin(X*12.566+.7)+.4*Math.cos(X*23.3),Ee=2*6.283*Math.cos(X*6.283),Le=1.2*12.566*Math.cos(X*12.566+.7);We.visible=!0;let Ze=2*Math.PI/5.2,Tt=2*Math.PI/2.3,Qt=2*Math.PI/3.7;if(We.position.set(ce,$n+.005+.01*Math.sin(h*Ze)+.003*Math.sin(h*Tt+1),we),We.rotation.set(.012*Math.sin(h*Ze+1.4),Math.atan2(-Le,Ee)+.6*Math.sin(h*.05),.03*Math.sin(h*Qt+.5)),bo.visible=!0,bo.position.set(ce,$n+.006,we),bo.rotation.y=We.rotation.y,qo.uniforms.uAlpha.value=1,h>=Ca&&(pr=1-pr,Sa[pr]=h,Ca=h+l(7,14),Ma[pr].set(ce,we),Cn&&Cn[4+pr].set(ce,we,.5,.25)),Cn)for(let io of[0,1]){let Kt=h-Sa[io];Kt>4?Cn[4+io].w=0:Cn[4+io].z=.5+Kt}for(let io of[0,1]){let Kt=h-Sa[io],Vo=Lr[io];if(Vo.r.visible=Kt>=0&&Kt<4,Vo.r.visible){let wl=.45+.42*Kt;Vo.r.position.set(Ma[io].x,$n+.005,Ma[io].y),Vo.r.scale.setScalar(wl/.8*2),Vo.m.uniforms.uAlpha.value=.6*Math.min(1,Kt*3)*(1-Kt/4)}}let Bo=Math.max(0,Math.sin(h*.9))**24,Dt=t.position.distanceTo(We.position);it.visible=Bo>.02&&Dt<160,it.visible&&(it.position.copy(We.position).y+=.13,it.quaternion.copy(t.quaternion),it.scale.setScalar((.6+.4*Bo)*Math.max(1,Dt/25)),At.uniforms.uAlpha.value=Bo)}let Gn=null,Ms=!1;function Qa(){let J=t.position,X=(!o||Ms)&&!te&&J.x>6&&J.x<39&&J.y<9&&Math.abs(J.z)<18;if(!Gn&&X){let ce=iu(361),we=[];for(let Le=0;Le<(a?44:92);Le++){let Ze=12+17*ce(),Tt=15*ce()-8,Qt=n(Ze,Tt);Qt>.2&&we.push(Ze,Qt+.33,Tt)}if(!we.length)return;let Ee=new ot;Ee.setAttribute("position",new De(we,3)),Ee.computeBoundingSphere(),Ee.boundingSphere.radius+=2.5,Gn=new BA(Ee,new zt({uniforms:{seconds:{value:h}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),Gn.name="meadow_seeds",e.add(Gn)}Gn&&(Gn.visible=X,Gn.material.uniforms.seconds.value=h)}function Qs(J){c.held||(c.clock.value=h%512,M(J),R(),F(),c.show())}function Ii(J){o||(h+=J),Qa(),Qs(J),ae(o?0:J),he(),nt(),Ss(J)}function Ci(J,X){J==="seeds"?(Ms=!0,Qa()):J==="butterflies"?B(X&&new j(...X)):J==="bees"?k=!0:J==="settle"?m.forEach((ce,we)=>{let Ee=d.filter(Le=>Le[3]>1)[we*9+3];Ee&&(g=!0,ce.goal=new j(...Ee),ce.pos.set(Ee[0],Ee[1]+.012,Ee[2]),ce.yaw=we*2.1,y(ce,Ee),ce.sat=.001,ce.stay=1e6,ce.pos.y=Ee[1])}):J==="dragonflies"?L(X&&new j(...X)):J==="fish"?Y(X&&new j(...X)):J==="leaf"?me(X&&new j(...X)):J==="flock"?Te():J==="bottle"&&(We.userData.shown=!0,X&&(Eo=X[0]*250))}function bt(J){h+=J,Qa(),Qs(J),ae(J),he(),nt(),Ss(0)}return{update:Ii,show:Ci,step:bt,setRipples:Bi,setQuiet:ee,setKeepOut(J){p=J},setPerches(J){d=J},insects:c,get t(){return h},leap:D,parts:{flies:m,darters:_,bees:I,fish:D.fish,leaves:Z,flock:pe,bottle:We},get bottleAt(){return We.position.toArray().map(J=>+J.toFixed(2))}}}var cn={at:[-3.785,10.4,-1.965],puffs:44,rise:4.3,drift:7.5,near:44,far:72,life:17},Zr=e=>e.toFixed(3),$g=`attribute vec2 how; uniform vec3 uFlow; uniform float uClock; varying vec2 vAt, vSun; varying vec3 vOwn;
void main() {
  float turn = uClock / ${Zr(cn.life)} + how.x, p = fract(turn), born = floor(turn) * 7.31 + how.y * 13.7, s = (exp(2.1 * p) - 1.) / ${Zr(Math.exp(2.1)-1)}, a = uClock - p * ${Zr(cn.life)};

  vec2 way = uFlow.xy, across = vec2(-way.y, way.x);
  float up = ${Zr(cn.rise)} * (1. - exp(-2.1 * s)) / ${Zr(1-Math.exp(-2.1))} * mix(1.25, 1., min(uFlow.z, 1.4)), off = ${Zr(cn.drift)} * uFlow.z * pow(s, 1.55), sway = s * (.62 * sin(a * .61) + .28 * sin(a * 1.13 + 1.7)), r = mix(.17, 1.02, pow(s, .74));
  vec3 c = vec3(${cn.at.map(Zr).join(", ")}) + vec3(way.x, 0., way.y) * (off + .30 * sway) + vec3(across.x, 0., across.y) * sway + vec3(0., up + .30 * s * sin(a * .47 + .6), 0.);
  vec4 e = viewMatrix * vec4(c, 1.); e.xy += position.xy * r; vAt = position.xy; vOwn = vec3(s, born, smoothstep(0., .05, p) * (1. - smoothstep(.34, .98, p)));
  vSun = (viewMatrix * vec4(.840, .242, .485, 0.)).xy; gl_Position = projectionMatrix * e;
}`,Zg=`uniform float uShow; varying vec2 vAt, vSun; varying vec3 vOwn;
float sHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float sNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(sHash(i), sHash(i + vec2(1., 0.)), u.x), mix(sHash(i + vec2(0., 1.)), sHash(i + 1.), u.x), u.y); }
void main() {
  float d = length(vAt); if (d > 1.) discard;
  float n = sNoise(vAt * 1.5 + vOwn.y * vec2(3.1, 1.7) + 40.), torn = smoothstep(.05, .75, vOwn.x), a = 1. - smoothstep(.15, 1., d + (n - .5) * .9 * torn);
  a *= mix(1., smoothstep(.25, .75, n), .75 * torn) * (1. - smoothstep(.8, 1., d)) * vOwn.z * uShow * .32; if (a < .004) discard;
  gl_FragColor = vec4(mix(vec3(.50, .42, .47), vec3(1.02, .87, .68), smoothstep(-.60, .60, dot(vAt, vSun) + (n - .5) * .5)), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function e3(e=cn.puffs){let t=[],n=[],o=[];for(let i=0;i<e;i++){let s=i*4;t.push(-1,-1,0,1,-1,0,1,1,0,-1,1,0);for(let l=0;l<4;l++)n.push(i/e,i*.618%1);o.push(s,s+1,s+2,s,s+2,s+3)}let a=new ot;return a.setAttribute("position",new De(t,3)),a.setAttribute("how",new De(n,2)),a.setIndex(o),a}function lu({scene:e,camera:t,wind:n,still:o=!1}){let a={uFlow:{value:new j(.92,.39,1)},uClock:{value:40},uShow:{value:0}},i=new j(...cn.at),s=cn.life*300,l=new Ie(e3(),new zt({uniforms:a,vertexShader:$g,fragmentShader:Zg,transparent:!0,depthWrite:!1,fog:!1}));l.name="chimney smoke",l.frustumCulled=!1,l.renderOrder=2,l.visible=!1,e.add(l);let h=a.uFlow.value,u={mesh:l,still:o,update:f},A=1;return u;function f(c){let m=t.position.distanceTo(i),d=u.still?0:1-Math.min(1,Math.max(0,(m-cn.near)/(cn.far-cn.near)));if(l.visible=d>0,!l.visible)return;let v=n.gust.value,p=Math.hypot(v.x,v.y)||1;A+=(Math.min(1.6,n.on?n.spd.value/1.8:0)-A)*Math.min(1,c*.25),h.set(v.x/p,v.y/p,A),a.uClock.value+=c,a.uClock.value>s*2&&(a.uClock.value-=s),a.uShow.value=d*d*(3-2*d)}}function t0(e,t){if(!t)return!1;let{x:n,y:o,z:a}=e.position,i=t(n,a);return i>.04&&o-i>.8&&o-i<4.4}var Fs=new j;function t3(e,t,n){let{x:o,y:a,z:i}=e;if(a<Math.max(.04,n(o,i))+.68)return!1;if(!t)return!0;let s=t.trunk;if(s&&Math.hypot(o-s.x,i-s.z)<(a>s.top-3?6.8:s.r+.35))return!1;for(let l of t.lines){let h=l.bx-l.ax,u=l.bz-l.az,A=Rt.clamp(((o-l.ax)*h+(i-l.az)*u)/(h*h+u*u||1),0,1);if(Math.hypot(o-l.ax-h*A,i-l.az-u*A)<l.r+.35)return!1}for(let{inv:l,bb:h}of t.boxes)if(Fs.copy(e).applyMatrix4(l),Fs.x>h.min.x&&Fs.x<h.max.x&&Fs.z>h.min.z&&Fs.z<h.max.z)return!1;return!0}function fu(e,t,n,o,a){if(!t0(e,t))return null;let i=e.position,s=e.getWorldDirection(new j);if(Math.abs(s.y)>.78)return null;let l=Rt.clamp(s.y*2.6,-.66,.52);s.setY(0).normalize();let h=new j(-s.z,0,s.x),u=[[-9,9,2.2],[-4,6,.82],[-1.4,4,.18],[.32,3.2,-.15],[2.45,1.7,.13],[3,-.4,.69],[1.7,-2.6,.94],[-1.6,-2.8,.51],[-3,.2,-.04],[-2.3,2.6,-.4],[.15,3.8,.03],[2.5,4.6,.88],[5.7,6.5,2.1],[13,15,4.6]],A=[[-8,.5,2.1],[-5,3.4,.85],...u.slice(2,12),[5.4,4.6,2.1],[9,1,3.8]],f=[[-6,8,1.7],[-2.3,5.2,.54],[0,3.3,-.08],[2.8,3.5,.21],[3.6,5,.91],[2.4,6.4,.69],[.15,5.6,-.4],[-2.8,5.2,.15],[-8,10,3.3]];for(let c of[u,A,f])for(let m of[o,-o]){let d=c.map(([E,B,r])=>i.clone().addScaledVector(s,B*a).addScaledVector(h,E*m*a).setY(i.y+l+r)),v=new SA(d),p=v.getLength(),w=Math.ceil(p/.22),b=!0,g=new j;for(let E=0;E<=w;E++)if(v.getPointAt(E/w,g),g.distanceTo(i)<2.25||!t3(g,n,t)){b=!1;break}if(b)return{curve:v,length:p,kind:c===f?"skim":"orbit"}}return null}function Au(e,t){let n=[],o=[],a=new j,i=c=>.6436*(c.x+1.75)-.7654*(c.z+4.387),s=-1/0;if(e.traverse(c=>{if(!c.isMesh||!c.geometry.attributes.position?.array)return;let m=c.material?.name||"";if(m===t.materials.roofPaint1||m===t.materials.roofPaint2){c.updateWorldMatrix(!0,!1);let d=c.geometry.attributes.position,v=c.matrixWorld,p=v.elements,w=p[1]===0&&p[9]===0;if(n.push({p:d,world:v,upright:w}),w)for(let b=0;b<d.count;b++)s=Math.max(s,d.getY(b)*p[5]+p[13]);else for(let b=0;b<d.count;b++)s=Math.max(s,a.fromBufferAttribute(d,b).applyMatrix4(v).y)}else m.startsWith(t.prefixes.houseChimney)&&(c.updateWorldMatrix(!0,!1),o.push(i(new pt().setFromObject(c).getCenter(a))))}),!Number.isFinite(s))return null;let l=[],h=[],u=s-.08,A=1/0,f=-1/0;for(let{p:c,world:m,upright:d}of n){let v=m.elements;for(let p=0;p<c.count;p++){if(d&&c.getY(p)*v[5]+v[13]<=u||(a.fromBufferAttribute(c,p).applyMatrix4(m),a.y<=u))continue;let w=i(a);l.push({x:a.x,y:a.y,z:a.z,a:w}),A=Math.min(A,w),f=Math.max(f,w)}}for(let c=A+.8;c<=f-.8;c+=.3){if(o.some(p=>Math.abs(p-c)<1))continue;let m=new j,d=0,v=-1/0;for(let p of l)Math.abs(p.a-c)>=.06||(m.add(p),v=Math.max(v,p.y),d++);d&&h.push(m.divideScalar(d).setY(v))}return{spots:h,yaw:Math.atan2(.7654,.6436)}}var o3=new j(.84,.24,.485).normalize(),ea=1.9,Tn=(e,t,n)=>e+(t-e)*n,St=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)},n3=`varying vec3 vN, vL, vW; varying vec2 vUv;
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
  }`;function Zn(e,t=0,n=e){return new zt({uniforms:{uKey:{value:o3},uCol:{value:new lt(e)},uCol2:{value:new lt(n)},uMode:{value:t},uBlink:{value:0}},vertexShader:n3,fragmentShader:r3,side:ct})}function a3(){let e=[[0,-10,0,15],[9,-12,4,25],[16,-13,11,33],[23,-14,20,37],[29,-16,30,39],[35,-18,40,40],[41,-20,50,40],[47,-22,61,39],[53,-23,73,38],[59,-24,85,35],[65,-24,97,32],[72,-23,109,28],[79,-21,121,22],[88,-18,129,15],[97,-14,133,8],[106,-9,127,0],[113,-5,113,-5]],t=[0,.065,.22,.44,.68,.86,1,.86,.68,.44,.22,.065],n=[],o=[],a=[],i=t.length;for(let l=0;l<e.length-1;l++){let h=e[l],u=e[l+1],A=u[2]-h[2],f=u[3]-h[3],c=Math.hypot(A,f);for(let m of[0,.21,.54,.82,1]){let d=h[0]+m*(u[0]-h[0]),v=h[1]+m*(u[1]-h[1]),p=Math.sin(m*Math.PI),w=St(6,14,l),b=(1-p)*(.75+3.5*w),g=h[2]+m*A+b*f/c,E=h[3]+m*f-b*A/c,B=Math.min(1,(l+m)/2,(16-l-m)/1.5);for(let r=0;r<i;r++){let y=t[r],x=r<=i/2,I=Math.sin(Math.PI*y),S=(x?1:-1)*5.2*Math.sqrt(I)*(1-y)**2,R=4.4*I+S+p*(.58+w*.41)*y,k=3.2*Math.sin(d*.042)-.034*d,M=St(.82,1,y)*(.5-m)*(.04+.21*w),_=n.length/3;if(n.push((d+(g-d)*y+A*M)*.001,(k+B*R)*.001,(v+(E-v)*y+f*M)*.001),o.push(l+m,y),m>0){let C=r===i-1?_-r:_+1;a.push(_-i,C-i,_,_,C-i,C)}}}}let s=new ot;return s.setAttribute("position",new De(n,3)),s.setAttribute("uv",new De(o,2)),s.setIndex(a),s.computeVertexNormals(),s.boundingSphere=new Ut(new j,.16),s}var s3=`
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
  }`;function i3(){let e=new zo(1,1,16,5),t=e.attributes.position,n=e.attributes.uv;for(let o=0;o<t.count;o++){let a=2*n.getX(o)-1,i=n.getY(o),s=.051+.009*Math.abs(a)-.002*Math.cos(8*Math.PI*a);t.setXYZ(o,a*(.011+.011*i),.004*a*a-.003*i*(1-i),i*s)}return e.computeVertexNormals(),e}function c3(){let e=[],t=[],n=[];for(let a of[-1,1])for(let i=0;i<=20;i++){let s=i/20,l=Math.sqrt(1-(2*s-1)**2)*(1.22-.71*s);for(let h=0;h<=10;h++){let u=h/5-1,A=-.032+.105*s,f=u*l*.68+.21-.24*s,c=Math.max(.035*Math.sqrt(Math.max(0,1-(A/.062)**2)),.028-.021*s*s)+.0048*l*(1-u*u);e.push(a*c*Math.cos(f),c*Math.sin(f),A),t.push(s,h/10);let m=t.length/2-1;i&&h&&n.push(m-12,m-1,m,m-12,m,m-11)}}let o=new ot;return o.setAttribute("position",new De(e,3)),o.setAttribute("uv",new De(t,2)),o.setIndex(n),o.computeVertexNormals(),o}function uu({scene:e,camera:t,groundY:n,obstacles:o,visitsAllowed:a=()=>!0,still:i=!1,seed:s=Math.random()*1e9|0}){let l=s>>>0,h=()=>{l=l+1831565813>>>0;let re=l;return re=Math.imul(re^re>>>15,re|1),re^=re+Math.imul(re^re>>>7,re|61),((re^re>>>14)>>>0)/4294967296},u=(re,ie)=>re+(ie-re)*h(),A="#f4b410",f="#ffe39b",c=new Ot,m=new Ot,d=new Ot,v=new Ot;c.add(m);let p=new Ie(new _a(1,28,20),Zn(A,1,f));p.scale.set(.034,.034,.062),m.add(p),m.position.set(0,.05,0),d.position.set(0,.028,-.048),m.add(d);let w=new Ie(new _a(1,24,18),Zn(A,2));w.scale.set(.028,.027,.03),d.add(w);let b=new Ie(new Rl(.0095,.02,16),Zn("#e9ab88",6));b.rotation.x=-Math.PI/2,b.position.set(0,-.003,-.036),d.add(b);let g=[];for(let re of[-1,1]){let ie=new Ie(new _a(.0063,18,14),Zn("#0b0908",5));ie.position.set(re*.0205,.004,-.0148),d.add(ie),g.push(ie)}let E=new Ie(c3(),Zn(A,7));m.add(E);let B=a3(),r=Zn(A,3),y=new vt;r.uniforms.uPose={value:y},r.vertexShader=s3;let x=[-1,1].map(re=>{let ie=new Ie(B,r);return ie.position.set(re*.016,.011,-.015),ie.scale.x=re,m.add(ie),ie});v.position.set(0,.008,.05),m.add(v),v.add(new Ie(i3(),Zn("#111",4)));let I=Zn("#a98478"),S=new jt(.0013,.0022,1,6).translate(0,.5,0).rotateX(-Math.PI/2),R=Zn("#2a2220"),k=[-1,1].map(re=>{let ie=new Ie(new jt(.0024,.0028,.032,6),I);ie.position.set(re*.012,.016,.002),c.add(ie);for(let[Ce,Se]of[[-.42,.017],[0,.02],[.42,.017],[Math.PI,.013]]){let Be=new Ie(S,I);Be.scale.set(1,1,Se),Be.position.set(0,-.0145,0),Be.rotation.set(0,Ce+re*.08,0,"YXZ");let _e=new Ie(new Rl(.0011,.004,5).rotateX(-Math.PI/2-.35),R);_e.position.set(0,-2e-4,-1),_e.scale.set(1,1,1/Se),Be.add(_e),ie.add(Be)}return ie});c.scale.setScalar(ea),c.visible=!1,e.add(c);function M(re,ie,Ce=0){let Se=ie*re,Be=St(-.28,.92,Ce)*re;y.set(re,Se,(-.13-.46*Ce-.17*ie)*re,Be);for(let _e of x)_e.visible=re>.002;E.scale.x=1-.32*St(.04,.61,re),E.visible=re<.65}let _=null,C=[],Q=0;function T(re){_={...re,p:re.c.clone()}}function L(re,ie){C=re.map(Ce=>Ce.clone().setY(Ce.y+F)),Q=ie}let F=(.0022-.0015)*ea+3e-4;function D(re){let ie=_.bins.reduce((Se,Be)=>Math.abs(Be.a-re)<Math.abs(Se.a-re)?Be:Se,_.bins[0]),Ce=Math.max(..._.bins.filter(Se=>Math.abs(Se.a-ie.a)<=.07).map(Se=>Se.y));return _.c.clone().addScaledVector(_.along,ie.a).addScaledVector(_.front,ie.f).setY(Ce+F)}let z=()=>{let re=_.bins.map(ie=>ie.a);return[Math.min(...re)+.15,Math.max(...re)-.15]},P=0,W="away",H={},N=u(18,35),G=!1,U=new j,q=new j,V=(re,ie,Ce,Se,Be)=>Be.set(0,0,0).addScaledVector(re,(1-Se)*(1-Se)).addScaledVector(ie,2*Se*(1-Se)).addScaledVector(Ce,Se*Se),O=()=>Math.atan2(-_.front.x,-_.front.z);function Y(re,ie,Ce,Se,Be){let _e=ie.clone().lerp(re,.45);_e.y=Math.max(ie.y,re.y)+1,W="in",H={t0:P,fromYaw:H.yaw,look:H.look,tilt:H.tilt,dur:Be,from:re.clone(),ctrl:_e,spot:ie,yaw:Ce,where:Se,crouch:Se==="roof"?.22:0},c.visible=!0}function te(){if(!_)return!1;let[re,ie]=z(),Ce=D(u(re,ie)),Se=_.front.clone().applyAxisAngle(new j(0,1,0),u(-1.2,1.2)),Be=Ce.clone().addScaledVector(Se,u(14,20));return Be.y+=u(3,6),Y(Be,Ce,O()+u(-.6,.6),"bench",u(2.6,3.4)),!0}function ee(re,ie,Ce){W="perch",H={t0:P,dur:Ce==="roof"?u(120,240):u(9,16),spot:re.clone(),yaw:ie,where:Ce,hop:null,nextAct:P+u(.4,1),look:0,lookTo:0,tailK:0,tilt:0,tiltTo:0}}function ae(){let re=C[Math.floor(h()*C.length)].clone();Y(H.spot,re,Q+(h()<.5?0:Math.PI)+u(-.4,.4),"roof",u(2.4,3))}function oe(){let re=H.spot.clone().sub(t.position).setY(0).normalize().applyAxisAngle(new j(0,1,0),u(-.8,.8)),ie=H.spot.clone().addScaledVector(re,u(24,32));ie.y+=u(5,9);let Ce=H.spot.clone().lerp(ie,.35);Ce.y=H.spot.y+.6,W="out",H={t0:P,fromYaw:H.yaw,look:H.look,tilt:H.tilt,dur:u(2.8,3.6),from:H.spot.clone(),ctrl:Ce,to:ie,crouch:.22}}function Z(re){let ie=re/H.crouch;m.rotation.z=0;let Se=Math.atan2(H.from.x-H.ctrl.x,H.from.z-H.ctrl.z)-H.fromYaw;c.rotation.y=H.fromYaw+Math.atan2(Math.sin(Se),Math.cos(Se))*St(0,1,ie),c.position.copy(H.from);for(let Be of k)Be.visible=!0;c.position.y-=.02*Math.sin(ie*Math.PI),m.rotation.set(.42-.35*ie,0,0),d.rotation.set(-.38*(1-ie),H.look*(1-ie),H.tilt*(1-ie)),v.rotation.set(-.05+.1*ie,0,0),M(.55*ie,.65*ie)}function $(re,ie,Ce,Se){let Be=(re+.12)%.62,_e=re*Math.PI*2*5/.62+.82,ne=St(0,.12,Be)*(1-St(.414,.55,Be)),ve=H.crouch?1-St(0,.065,re):0,Ae=Se?St(.825,.91,ie):0,Qe=Se?St(.94,1,ie):0,K=(re-.825*H.dur)*30,fe=Tn(Tn(Math.sin(_e),.65,ve),.56+.43*Math.sin(K),Ae),be=Tn(Math.cos(_e),.43*Math.cos(K),Ae)*(1-ve),Te=Tn(Tn(ne,.55,ve),1,Ae)*(1-Qe),Re=W==="visit"?St(.18,.235,ie)*(1-St(.28,.335,ie)):0;M(Tn(Te,.94,Re),Tn(fe,.21,Re),be*(1-Re));let nt=.05*Math.sin(2*Math.PI*Be/.62-.78);if(c.position.y+=nt*(1-Ae)*St(0,.1,re),Ce.lengthSq()>1e-10&&(c.rotation.y=Math.atan2(-Ce.x,-Ce.z)),Ae){let et=H.yaw-c.rotation.y;c.rotation.y+=Math.atan2(Math.sin(et),Math.cos(et))*St(.845,.984,ie)}let We=Tn(.05-.13*(1-ne),.86-.44*Qe,Ae);m.rotation.set(We,0,0),v.rotation.set(Tn(.05,.33-.38*Qe,Ae),0,0),v.scale.x=1+.43*Ae*(1-Qe);for(let et of k)et.visible=Se&&ie>.902;d.rotation.set((-.65+.27*Qe)*Ae,0,0)}let me=7,he=0,ue=new j,ge=new j,le=new j;function Me(){let re=fu(t,n,o,h()<.5?1:-1,u(.93,1.13));return re?(W="visit",H={...re,t0:P,dur:re.length/u(4.7,5.7),dodge:0},c.visible=!0,!0):!1}function ze(re,ie){let Ce=Math.min(1,re/H.dur),Se=H.curve,Be=Ce+.034*Math.sin(4*Math.PI*Ce);Se.getPointAt(Be,c.position),Se.getPointAt(Math.max(0,Be-.018),ue),Se.getPointAt(Math.min(1,Be+.018),ge),q.subVectors(ge,ue).normalize(),ue.subVectors(c.position,ue).normalize(),ge.sub(c.position).normalize();let _e=Rt.clamp(2.3*(ue.z*ge.x-ue.x*ge.z),-.8,.8),ne=Math.hypot(t.position.x-c.position.x,t.position.z-c.position.z),ve=(1-St(.9,2.3,ne))*Math.max(0,t.position.y+1.7-c.position.y);H.dodge+=(Math.min(2.6,ve)-H.dodge)*(1-Math.exp(-ie*9)),c.position.y+=H.dodge,$(re,Ce,q,!1);let Ae=_e*St(0,.08,Ce)*(1-St(.88,1,Ce));m.rotation.z=Ae,m.rotation.x+=Math.asin(Rt.clamp(q.y,-.65,.65))*.81,v.rotation.y=.27*Ae,v.scale.x=1+.42*Math.abs(Ae);let Qe=(1-St(3,6,ne))*St(0,.7,re);le.subVectors(t.position,c.position).normalize(),d.rotation.y=.76*Qe*(q.z*le.x-q.x*le.z),d.rotation.z=-Ae*.71,d.rotation.x=-.22*q.y+Qe*.33*le.y,c.scale.setScalar(ea*St(0,.075,Ce)*(1-St(.9,1,Ce))),Ce>=1&&(c.visible=!1,c.scale.setScalar(ea),W="away",N=P+u(8,17),me=P+u(50,90))}function ke(re){if(i||(P+=re),i&&!G){c.visible=!1;return}if(W==="away"){if(!i&&_&&P>=me&&P>=he&&a()&&(he=P+3,Me())){ze(0,0);return}!i&&P>=N&&!te()&&(N=P+10);return}let ie=P-H.t0,Ce=(ie+.13*Math.sin(.83*ie))%4.7,Se=W==="perch"?St(2.33,2.4,Ce)*(1-St(2.4,2.51,Ce)):0;w.material.uniforms.uBlink.value=Se;for(let Be of g)Be.scale.y=1-.85*Se;if(W==="visit"){ze(ie,re);return}if(W==="in"){if(ie<H.crouch){Z(ie);return}let Be=Math.min(1,(ie-H.crouch)/H.dur),_e=1-Math.pow(1-Be,1.6);V(H.from,H.ctrl,H.spot,_e,U),V(H.from,H.ctrl,H.spot,Math.min(1,_e+.02),q),q.sub(U),c.position.copy(U),$(ie-H.crouch,Be,q,!0),Be>=1&&ee(H.spot,H.yaw,H.where);return}if(W==="perch"){if(v.scale.x=1,k.forEach(Ae=>{Ae.visible=!0}),P>=H.nextAct){let Ae=h();if(Ae<.45)H.lookTo=u(-1,1);else if(Ae<.62)H.tiltTo=u(-.45,.45);else if(Ae<.85&&!H.hop)if(H.where==="bench"){let Qe=H.spot.clone().sub(_.c).dot(_.along)+u(.1,.22)*(h()<.5?-1:1),[K,fe]=z();Qe>K&&Qe<fe&&(H.hop={t0:P,from:H.spot.clone(),to:D(Qe),turn:h()<.3?Math.PI*(h()<.5?1:-1)*.5:0})}else H.hop={t0:P,from:H.spot.clone(),to:H.spot.clone(),turn:Math.PI*(h()<.5?1:-1)*u(.3,1)};else H.tailK=1;H.nextAct=P+u(.35,1.4)}H.look+=(H.lookTo-H.look)*Math.min(1,re*14),H.tilt+=(H.tiltTo-H.tilt)*Math.min(1,re*10),H.tailK=Math.max(0,H.tailK-re*5);let Be=0,_e=0;if(H.hop){let Ae=(P-H.hop.t0)/.24;Ae>=1?(H.spot.copy(H.hop.to),H.yaw+=H.hop.turn,H.hop=null):(c.position.lerpVectors(H.hop.from,H.hop.to,Ae),Be=.05*Math.sin(Ae*Math.PI),_e=.35*Math.sin(Ae*Math.PI),c.rotation.y=H.yaw+H.hop.turn*Ae)}if(H.hop||(c.position.copy(H.spot),c.rotation.y=H.yaw),c.position.y+=Be,m.position.y=.05+.003*Math.sin(P*2.2),M(_e,.3*_e),m.rotation.set(.42+.03*Math.sin(P*2.2),0,0),d.rotation.set(-.38+.05*Math.sin(P*1.3),H.look,H.tilt),v.rotation.set(-.05-.45*Math.sin(H.tailK*Math.PI),0,0),!H.hop){let Ae=ie%8.4,Qe=(nt,We)=>1-St(0,We,Math.abs(Ae-nt)),K=Qe(1.28,.19)+.81*Qe(1.69,.16),fe=St(1.9,2.24,Ae)*(1-St(3.23,3.61,Ae)),be=Qe(5.28,.45),Te=fe*(1-St(3,14,t.position.distanceTo(H.spot)));le.subVectors(t.position,c.position).normalize();let Re=Math.atan2(-le.x,-le.z)-H.yaw;m.rotation.x-=.91*K,m.position.y-=.01*K,d.rotation.x-=.36*K,d.rotation.y=Tn(d.rotation.y,Rt.clamp(Math.atan2(Math.sin(Re),Math.cos(Re)),-1,1),Te),d.rotation.z+=.32*fe,v.rotation.x-=.31*K,m.rotation.z=.095*be*Math.sin(Ae*41),be&&M(be*(.27+.095*Math.sin(Ae*38)),.44)}let ne=t.position.distanceTo(H.spot)<(H.where==="roof"?9:3.2),ve=H.where==="roof"&&ie>14&&P>me&&a()&&t0(t,n);!i&&!H.hop&&(ie>H.dur||ne||ve)&&(H.where==="bench"&&C.length?ae():oe());return}if(W==="out"){if(ie<H.crouch){Z(ie);return}let Be=Math.min(1,(ie-H.crouch)/H.dur),_e=Math.pow(Be,1.3);V(H.from,H.ctrl,H.to,_e,U),V(H.from,H.ctrl,H.to,Math.min(1,_e+.02),q),q.sub(U),c.position.copy(U),$(ie-H.crouch,Be,q,!1),c.scale.setScalar(ea*Math.min(1,(1-Be)*6)),Be>=1&&(W="away",c.visible=!1,c.scale.setScalar(ea),N=P+u(45,110),he=P+5)}}function se(re="perch",ie=0){if(G=!0,c.visible=!0,c.scale.setScalar(ea),re==="visit")return Me()?(H.t0=P-ie*H.dur,ke(0),!0):(c.visible=!1,W="away",!1);_&&(re==="in"?(te(),H.t0=P-ie*H.dur):re==="roof"&&C.length?(ee(C[Math.floor(C.length/2)],Q,"roof"),H.dur=1e9):re==="toroof"?(ee(D(0),O()-.5,"bench"),ae(),H.t0=P-ie*(H.dur+H.crouch)):(ee(D(0),O()-.5,"bench"),H.dur=1e9),ke(0))}function pe(re){P+=re,ke(0)}return{update:ke,show:se,step:pe,setPerch:T,setRoof:L,root:c,get state(){return W},get where(){return W==="away"?void 0:H.where||H.kind},get roofSpots(){return C}}}var du=`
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
`;function sc(e,t){let[n,o]=t.transition,a=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*a*a*(3-2*a))}function l3(e,t,n){let o=n.originalGround,a=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),i=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),s=Math.min(o.N-2,Math.floor(a)),l=Math.min(o.N-2,Math.floor(i)),h=a-s,u=i-l,A=o.h[l*o.N+s],f=o.h[l*o.N+s+1],c=o.h[(l+1)*o.N+s],m=o.h[(l+1)*o.N+s+1];return(A+(f-A)*h)*(1-u)+(c+(m-c)*h)*u}function hu(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[i,s]of Object.entries(n.offsets)){let l=e.getObjectByName(i);if(!l)throw Error("Missing grounded landmark: "+i);let h=new t.Vector3(0,s,0);if(l.parent){let u=l.parent.matrixWorld.clone().invert();h.applyMatrix3(new t.Matrix3().setFromMatrix4(u))}l.position.add(h),i==="WEB_HM_tree_og"&&l.traverse(u=>{if(u.isMesh)for(let A of["_broot","_sroot","_leaf_pivot"]){let f=u.geometry.attributes[A];if(f){for(let c=0;c<f.count;c++)f.setY(c,f.getY(c)+s);f.needsUpdate=!0}}})}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let a=new t.Vector3;o.traverse(i=>{if(!i.isMesh)return;let s=i.material.name==="WEB_island_mat",l=i.matrixWorld.clone().invert(),h=i.geometry.attributes.position;for(let u=0;u<h.count;u++){if(a.fromBufferAttribute(h,u).applyMatrix4(i.matrixWorld),s)a.y=sc(a.y,n);else{let A=l3(a.x,a.z,n);a.y+=sc(A,n)-A}a.applyMatrix4(l),h.setXYZ(u,a.x,a.y,a.z)}h.needsUpdate=!0,s&&i.geometry.computeVertexNormals(),i.geometry.computeBoundingBox(),i.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function mu(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let n=366,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function a(l,h,u,A,f,c){t.beginPath(),t.moveTo(l,h),t.lineTo(u,A),t.lineWidth=f,t.strokeStyle=c,t.stroke()}function i(l,h,u,A,f){let c=Math.hypot(u-l,A-h),m=(o()-.5)*f*.79;t.save(),t.translate(l,h),t.rotate(Math.atan2(A-h,u-l));let d=p=>m*4*p*(1-p),v=47+o()*24;for(let p of[-1,1]){let w=p<0?1.21:.85,b=f*(.84+.26*o()),g=r=>b*Math.pow(Math.sin(Math.PI*r),.69)*(1.19-.46*r);t.beginPath(),t.moveTo(0,0);for(let r=1;r<=20;r++){let y=r/20;t.lineTo(y*c,d(y)+p*g(y)*(r%2?.91+o()*.075:1))}t.quadraticCurveTo(c*.5,m*2,-1,0);let E=t.createLinearGradient(0,0,c,0),B=(r,y,x)=>"rgb("+v*w*r+","+v*w*y+","+v*w*x+")";E.addColorStop(0,B(1.34,1.96,1.05)),E.addColorStop(.56,B(1.9,2.36,1.09)),E.addColorStop(1,B(2.55,2.78,1.23)),t.fillStyle=E,t.fill(),t.save(),t.clip();for(let r=0;r<17;r++){let y=o()*.8,x=p*f*o()*.8;a(y*c,d(y)+x,(y+.25)*c,d(y+.25)+x+p*f*.4,.8+o()*5,r%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let r=1;r<5;r++){let y=r*.15;t.beginPath(),t.moveTo(y*c,d(y)),t.quadraticCurveTo((y+.073)*c,d(y)+p*g(y)*.65,(y+.26)*c,d(y+.26)+p*g(y+.26)),t.lineWidth=.93,t.strokeStyle=p>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(c*.5,m*2,c*.88,d(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let l=0;l<16;l++){t.save(),t.translate(l%4*192,Math.floor(l/4)*192);let h=(o()-.5)*29,u=l%3===0?2:3,A=f=>96+h*Math.sin((186-f)*.018);for(let f=186;f>83;f-=4)a(A(f),f,A(f-4),f-4,2.9,"#826533");for(let f=0;f<u;f++)for(let c of[-1,1]){let m=163-65*f/(u-1)-o()*16;i(A(m),m,96+c*(70+o()*14-10*f),m-18-o()*30-10*f,15+o()*8)}i(A(87),87,67+o()*58,7+o()*9,18+o()*8),t.restore()}let s=new Di(e);return s.anisotropy=2,s.flipY=!1,s.colorSpace=mo,s.userData.bled=!0,s}var pu=`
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
`;var{sin:Za,cos:es,PI:o0,abs:gu,max:Hs,sqrt:vu}=Math,f3=2*o0,n0=(e,t=.04)=>.5*(e+vu(e*e+t));function ic({lobes:e,deep:t,lean:n=0,off:o,big:a}){let i=a?[0,1,2,3].map(s=>{let l=e[0]+s*1.62+.5*Za(e[1]+s*2),h=s?.16+.34*gu(Za(e[2]+s*1.7)):.93,u=vu(1-h*h);return[u*es(l),h,u*Za(l),(s?.84:.93)+.08*Za(e[1]*3+s*2.3)]}):[];return(s,l)=>{let h=es(l),u=Za(l),A=a?.86:.92,f=Hs(0,h)**A,c=1+t[0]*.7*es(2*s+e[0])+.5*t[1]*es(3*s+e[1]+u)+(a?t[2]*.5*es(5*s+e[2]+2*u):0),m=f*es(s)*c+o[0]*.6*Hs(0,u)*(1-Hs(0,u)**3),d=Math.sign(u)*gu(u)**A,v=f*Za(s)*c+o[1]*.6*Hs(0,u)*(1-Hs(0,u)**3);for(let[p,w,b,g]of i){let E=n0(m*p+d*w+v*b-g)*.8;m-=p*E,d-=w*E,v-=b*E}return[m,d*(1+n*m*.55),v]}}function cc(e,t,n,o,a,i,s=1){let l=(A,f,c)=>a(...e(A,f),c);for(let A=0;A<n;A++)for(let f=0;f<t;f++)l((f+A%2*.5)/t*f3,-.34+(o0/2+.34)*(A/n)**s,A);l(0,o0/2,n);for(let A=0;A+1<n;A++)for(let f=0;f<t;f++){let c=(f+1)%t,m=o+A*t;A%2?i.push(m+f,m+t+f,m+t+c,m+f,m+t+c,m+c):i.push(m+f,m+t+f,m+c,m+c,m+t+f,m+t+c)}let h=o+(n-1)*t,u=o+n*t;for(let A=0;A<t;A++)i.push(h+A,u,h+(A+1)%t)}var ts=`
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
`;var A3=(e,t,n)=>Math.max(t,Math.min(n,e)),lc=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function xu(e,t,n,o,[a,i,s],l,h,u){let A=Math.max(a,s),f=A>.23?26:A>.1?16:8,c=A>.23?9:A>.1?6:4,m=[];for(let p=0;p<6;p++){let w=It*(p+.7*lc(h,p))/5,b=p===5?.95:.08+.5*lc(h,p+11),g=Math.sqrt(1-b*b);m.push([xe(g*Math.cos(w),b,g*Math.sin(w)),p===5?.76+.1*lc(h,31):.74+.16*lc(h,p+23)+.36*(b-.08)])}let d=xe(0,0,0);return{start:e.grid(c,f,(p,w)=>{let b=-p*It,g=-.52+w*(Math.PI/2+.52);d.set(Math.cos(g)*Math.cos(b),Math.sin(g),Math.cos(g)*Math.sin(b)),d.multiplyScalar(1+.045*Math.sin(2*b+h)+.03*Math.sin(3*b+2.3*h));for(let[B,r]of m)d.addScaledVector(B,-.86*n0(d.dot(B)-r,.024));let E=xe(t+d.x*a,n+d.y*i,o+d.z*s);e.point(E,l,.58+.42*A3(u(E)/(.05+.24*A),0,1))}),cols:f,rows:c}}function yu(e,t){let n=e.attributes.normal,o=xe(0,0,0),a=xe(0,0,0),i=s=>{o.set(0,0,0);for(let l of s)o.add(a.fromBufferAttribute(n,l));o.normalize();for(let l of s)n.setXYZ(l,o.x,o.y,o.z)};for(let{start:s,cols:l,rows:h}of t){for(let u=0;u<h;u++)i([s+u*(l+1),s+u*(l+1)+l]);i(Array.from({length:l+1},(u,A)=>s+h*(l+1)+A))}}var wu=Mn+`varying float vStone; uniform float bankTime;
`+ts,Eu=e=>`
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
  }`,bu=`
  if(vStone>.5){
    vec3 sn=normalize(vSceneNormal);
    float sun=sceneFacing(sn,sceneKey)*sceneVisibility;

    outgoingLight*=mix(vec3(.70,.76,.90),vec3(1.26,1.15,.98),smoothstep(.06,.72,.74*sun+.34*max(sn.y,0.)));
  }`;function Bu(e,t,n,o,a){let i=Vr(),s=[],l=661,h=()=>(l=l*16807%2147483647)/2147483647,u=(p,w)=>t(e.x+p,e.z+w);function A(p,w,b){let g=u(p,w)-b*.18,E=[11377027,8685185,7240060,12431511,7895157,9668989],B=b*(.8+.6*h()),r=E[Math.floor(h()*6)];s.push(xu(i,p,g,w,[b*1.15,b*.76,B],r,s.length,y=>y.y-u(y.x,y.z)))}for(let p of[-1,1]){for(let w=0;w<72;w++){let b=p*(.54+h()**.65*4.3),g=1.55+h()*2.2-.07*b*b,E=(.045+h()**3*.42)*Math.min(1,Math.abs(b)*.68),B=u(g,b)-n;w%3===0&&B<.05&&B>-.22&&A(g,b,E)}l=p<0?1887925979:1140348009}for(let p=0;p<48;p++){let w=-1.5+h()*3.6,b=(h()-.5)*1.6,g=.024+h()*.052;(w>-.45||b>.06)&&w>1.6&&u(w,b)-n<.05&&A(w,b,g)}let f=i.finish("East bank");yu(f.geometry,s),f.position.set(e.x,0,e.z);let c=f.material;o(c);let m=c.onBeforeCompile,d=c.customProgramCacheKey.bind(c),v=new Float32Array(f.geometry.attributes.position.count);return s.forEach(({start:p,cols:w,rows:b},g)=>v.fill(-1-g/256,p,p+(b+1)*(w+1))),f.geometry.setAttribute("laid",new Ne(v,1)),c.onBeforeCompile=(p,w)=>{m.call(c,p,w),p.uniforms.bankTime=a,p.uniforms.uGardenBrush=Ao(),p.fragmentShader=p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
      ${Eu(n)}`),p.fragmentShader=wu+p.fragmentShader,p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`
      ${bu}
      float haze=smoothstep(32.,78.,distance(cameraPosition,vSceneWorld));
      outgoingLight=mix(outgoingLight,min(outgoingLight,vStone>.5?vec3(.150,.134,.130):vec3(.32,.33,.19)),haze);
      #include <opaque_fragment>`),p.vertexShader=`attribute float laid; varying float vStone;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vStone=max(0.,-laid);
      `)},c.customProgramCacheKey=()=>d()+"-stones",f}var u3=`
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
`,Jo={f:-1.21,r:-.865,halfF:.568,halfR:.824};function Iu(e,t,n,o){let a=Vr({lod:!0}),{sin:i,cos:s,hypot:l}=Math,h=(D,z)=>t(e.x+D,e.z+z),u=[-1.435,-.37],A=[-.94,-.3],f=(D,z)=>h(D,z)+.024+.004*i(25*D+10*z)+.005*i(16*z-9*D)+.003*s(39*z+D);function c(D,z){let P=Jo.f+Jo.halfF*(2*z-1)+.03*(2*D-1)+.014*i(D*13+z*4),W=Jo.r+Jo.halfR*(2*D-1)-.03*(2*z-1)+.012*i(17*z+D*3);return xe(P,f(P,W),W)}let m=[];a.grid(24,36,(D,z)=>{let P=c(D,z),W=P.x,H=P.z,N=(U,q,V)=>Math.max(0,Math.min(1,(V-l(W-U,H-q))/(.39*V))),G=.48*N(...u,.29)+.54*N(...A,.117)+.47*N(n.kit.f,n.kit.r-.095,.37)+.6*N(-1.405,-.89,.187);a.point(P,16048049,(1-G)*(.91+.07*i(24*W+H*12)+.04*i(22*H-5*W))),m.push(D,z)});for(let D of[0,1])for(let z=0;z<49;z++){let P=c((z+.5)/49,D),W=(2*D-1)*(.043+.013*i(z*17));a.grid(2,1,(H,N)=>{let G=P.x+N*W,U=P.z+(H-.5)*.017+.01*i(z)*N;a.point(xe(G,f(G,U)-.012*N,U),z%3?14796439:12878945,1-.23*N)})}function d(D,z){let P=-.103+.62*D+.017*i(z*5.2+D*3),W=(z-.5)*4.14+.053*s(D*12),H=Math.max(0,Math.abs(W)-1.57),N=.008*i(25*D+z*4)+.004*s(53*D-z*9),G=.253+.117*P*P+N,U=.272+.148*P*P+N,q=i(Math.max(-1.57,Math.min(1.57,W)))*(G+.034*H),V=n.log.axisY+U*s(W)+P*Math.tan(n.log.pitch);return xe(q,V,P)}let v=[],p=a.grid(36,32,(D,z,P,W)=>{let H=Math.min(W,36-W),N=Math.min(P,32-P),G=H===2||N===2?16771253:H===4?14722638:N<2||H<2?3761253:5344144;a.point(d(D,z),G,.81+.18*s((z-.5)*4.14)+.096*i(D*25+4*z)+.048*s(D*76))});for(let D=0;D<=36;D++)for(let z=0;z<=32;z++)v[p+D*33+z]=[z/32-3,D/36];for(let D of[0,1])for(let z=0;z<30;z++){let P=d((z+.5)/30,D);a.grid(2,1,(W,H)=>{a.point(P.clone().add(xe(.008*H*s(z),-H*(.041+.01*i(z*5)),.012*(W-.5)+.008*i(z)*H)),z%3?15125917:8432293,.88-.2*H)})}let[w,b]=u,g=f(w,b),E=(h(w+.18,b)-h(w-.18,b))/.36,B=(h(w,b+.18)-h(w,b-.18))/.36;function r(D,z,P){let W=z*s(D),H=z*1.065*i(D);return xe(w+W,g+P+W*E+H*B,b+H)}a.grid(16,40,(D,z,P,W)=>{let H=It*D,N=.233*z*(1+.029*i(3*H)+.016*s(5*H)),G=.016+z*z*(.023+.019*i(2*H+.6)+.017*i(H*3));a.point(r(H,N,G),W===16?13080658:15779444,(W%2?.84:1)*(.88+.08*i(11*H)+.13*z)),v[a.mark().vertex-1]=[.233*z-9,1.2*D]});let y=[[.119,.019],[.12,.032],[.116,.064],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],x=0;a.grid(y.length-1,36,(D,z,P,W)=>{let[H,N]=y[W],G=-It*D;!P&&W&&(x+=l(H-y[W-1][0],N-y[W-1][1]));let U=a.point(r(G,H*(1+.027*i(3*G)),N+.003*s(2*G)),W===1||W===2?9913399:15251816,.89+.085*i(G*19)+.08*s(G*5)+.1*z);W>2&&(v[U]=[x-8.7,1.2*D])});for(let D of[-1,1])a.grid(7,2,(z,P)=>{let W=2.53+D*P*.42;a.point(r(W,.115+.021*(z-.5)+.062*P,.061-.017*P+.009*i(5*P)),11227201,.9+.17*i(P*4))});let[I,S]=A,R=f(I,S)-.003,k=[[.046,0],[.054,.009],[.06,.108],[.062,.111],[.061,.116],[.056,.116],[.055,.094],[.052,.091],[0,.091]];a.grid(k.length-1,24,(D,z,P,W)=>{let[H,N]=k[W],G=-It*D;a.point(xe(I+H*s(G),R+N,S+H*i(G)),W>=7?9783584:W>=3&&W<=5?3431268:16773072,W<7?.94+.13*s(G)+.06*i(G):.72+.3*s(G))}),a.grid(12,7,(D,z)=>{let P=z*3.6-.24,W=D*It,H=.037+.009*s(W);a.point(xe(I+.009*i(W),R+.057+H*s(P),S+.054+H*i(P)),16771013,.86+.16*s(W))}),d3(a,n),h3(a,n.kit,f,v);let M=-1.405,_=-.89;m3(a,M,f(M,_)-.003,_);let C=a.finish("Tea on the fishing bank");C.position.set(e.x,0,e.z),C.castShadow=!0;let Q=new Float32Array(C.geometry.attributes.position.count*2).fill(-1);Q.set(m),v.forEach((D,z)=>Q.set(D,2*z)),C.geometry.setAttribute("blanket",new Ne(Q,2));let T=C.material;o(T);let L=T.onBeforeCompile,F=T.customProgramCacheKey.bind(T);return T.onBeforeCompile=(D,z)=>{L.call(T,D,z),D.uniforms.uTimber=Co(),D.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket;
`+D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket;`),D.fragmentShader=`varying vec2 vBlanket;
`+Yo+u3+D.fragmentShader.replace("#include <color_fragment>",`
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
      }`)},T.customProgramCacheKey=()=>F()+"-blanket",C}function d3(e,{net:t,log:n}){let{sin:o,cos:a}=Math,i=xe(a(t.up),o(t.up),0),s=xe(0,o(n.pitch),a(n.pitch));s.addScaledVector(i,-s.dot(i)).normalize();let l=i.clone().cross(s),h=xe(t.butt.f,t.butt.y,t.butt.r),u=c=>h.clone().addScaledVector(i,c);e.tube(h,u(t.handle+.045),.017,.012,9791547),e.tube(h,u(.23),.021,.02,6636586);for(let c of[.01,.215,.87,.925,.952])e.tube(u(c),u(c+.012),.022,.022,14265703);let A=t.hoop*.5,f=u(t.handle+A);e.grid(48,8,(c,m,d,v)=>{let p=It*m,w=It*c,b=A+.014*a(w),g=f.clone().addScaledVector(i,b*a(p)).addScaledVector(s,b*o(p)).addScaledVector(l,.014*o(w));e.point(g,v%4===0?15057795:10843200,.87+.21*o(w)+.08*a(3*w))});for(let c of[-1,1])for(let m=0;m<14;m++){let d=(m-6.5)/7,v=Math.sqrt(1-d*d);e.grid(16,1,(p,w)=>{let b=(2*w-1)*v,g=d+(p-.5)*.014,E=.218*(1-b*b-d*d),B=f.clone().addScaledVector(i,A*.7071*(b+g)).addScaledVector(s,A*.7071*(b-g)*c);B.y-=E,e.point(B,c===1?12098153:8874570,.94-.9*E)})}}function h3(e,t,n,o){let{sin:a,cos:i}=Math,s=t.yaw+.27,l=t.f+.012,h=t.r-.095,u=n(l,h),A=(p,w,b)=>{let g=p*i(s)-b*a(s),E=p*a(s)+b*i(s);return xe(l+g,u+w+g*Math.tan(t.tiltF)+E*Math.tan(t.tiltR),h+E)},f=0;function c(p,w,b,g,E,B,r,y=0){let x=[],I=[g,E,B],S=I.indexOf(Math.max(g,E,B)),R=r!==m&&++f;for(let k of[-.5,.5])for(let M of[-.5,.5])for(let _ of[-.5,.5])x.push(A(p+k*g*i(y)-M*E*a(y),w+M*E*i(y)+k*g*a(y),b+_*B));for(let[k,M,_,C,Q]of[[0,1,2,3,.82],[4,6,5,7,1],[0,2,4,6,.86],[1,5,3,7,1.05],[2,3,6,7,1.19],[0,4,1,5,.64]])e.face(...[k,M,_,C].map(T=>{let L=e.point(x[T],r,Q),F=[T&4?.5:-.5,T&2?.5:-.5,T&1?.5:-.5].map((D,z)=>D*I[z]);return R&&(o[L]=[F[S]-20-f*.37%5,F[0]+F[1]+F[2]-F[S]+f*.119]),L}))}let m=13542229,d=9852985,v=14064221;c(0,.078,0,.302,.16,.51,7357482),c(0,.164,0,.296,.013,.494,5321250);for(let p of[-1,1]){for(let w=0;w<3;w++)c(.15*p,.038+w*.07,0,.022,.068,.52,[9918519,11627583,11100219][w]);c(.15*p,.217,0,.025,.012,.524,v),c(0,.114,.255*p,.3,.212,.023,d),c(0,.217,.255*p,.3,.014,.025,v),c(.191,.362,p*.249,.041,.298,.028,v,-.23),c(-.163,.105,p*.218,.008,.193,.027,5850170);for(let w of[.038,.165])e.tube(A(-.166,w,p*.218),A(-.172,w,p*.218),.006,.006,m,6);c(.145,.22,.175*p,.038,.025,.056,m)}c(.202,.362,0,.024,.3,.518,d,-.23),c(.221,.508,0,.052,.02,.52,v,-.23),c(-.17,.169,0,.018,.061,.052,m),c(-.182,.173,0,.012,.023,.031,7755321),c(-.012,.2,.018,.276,.058,.013,v);for(let[p,w,b]of[[-.05,-.15,6585974],[.064,-.077,11765842]])for(let[g,E,B,r]of[[.171,.012,.059,v],[.183,.068,.048,b],[.251,.01,.059,v],[.261,.002,.013,5714463]])e.tube(A(p,g,w),A(p,g+E,w),B,B,r,12);for(let p=0;p<3;p++){let w=p*.075-.075;e.tube(A(w,.199,.056),A(w,.199,.216),.006,.006,v,5),e.tube(A(w,.199,.081),A(w,.199,.135),.009,.031,16178867),e.tube(A(w,.199,.135),A(w,.199,.173),.031,.008,p===1?14719551:12273200)}}function m3(e,t,n,o){let{sin:a,cos:i}=Math,s=15785138,l=3693920,h=7619623,u=[[.09,0,l],[.117,.01,l],[.132,.036,s],[.139,.107,s],[.125,.172,s],[.096,.197,s],[.102,.201,l],[.101,.21,l],[.09,.216,s],[.062,.23,s],[0,.235,s]];e.grid(u.length-1,28,(A,f,c,m)=>{let[d,v,p]=u[m],w=-A*It;e.point(xe(t+d*i(w),n+v,o+d*a(w)),p,.91+.16*i(w)+.07*a(2*w))}),e.tube(xe(t,n+.228,o),xe(t,n+.256,o),.015,.019,h),e.blob(t,n+.261,o,.035,.015,.035,h),e.grid(12,12,(A,f)=>{let c=A*It,m=.052-.032*f+.006*f**12;e.point(xe(t-.091-.144*f+.69*m*a(c),n+.073+.13*f-.021*a(It*f)+.73*m*a(c),o+m*i(c)),f>.95?l:s,.92+.14*a(c))}),e.tube(xe(t-.235,n+.203,o),xe(t-.237,n+.205,o),.019,.019,3944484),e.grid(28,8,(A,f)=>{let c=Math.PI*f,m=It*A,d=f>.33&&f<.67,v=d?.017:.006;e.point(xe(t+i(m)*v,n+.15+(.209+v*a(m))*a(c),o+(.132+v*a(m))*i(c)),d?h:l,.91+.22*a(m))})}var uo={log:{len:1.44,r:.24,axisUp:.27,sink:.05},creel:{w:.5,d:.47},kit:{w:.62,d:.8},net:{hoop:.52,handle:.95,handleR:.014,rests:.62},rod:{len:2.6,butt:.12,rest:.62,hang:.32}},ln={creel:{f:-.05,r:-(uo.log.len/2+.4),yaw:.5},kit:{f:-1.05,r:-1.05,yaw:-.55}},r0=(e,t,n)=>Math.max(t,Math.min(n,e));function Cu(e,t,n,o,a,i,s=.09){let l=Math.cos(o),h=Math.sin(o),u=[];for(let[v,p]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let w=v*i/2,b=p*a/2;u.push({lf:w,lr:b,g:e(t+w*l-b*h,n+w*h+b*l)})}let A=(u[1].g+u[2].g-(u[0].g+u[3].g))/(2*i),f=(u[2].g+u[3].g-(u[0].g+u[1].g))/(2*a),c=r0(Math.atan(A),-s,s),m=r0(Math.atan(f),-s,s),d=-1/0;for(let v of u)d=Math.max(d,v.g-(v.lf*Math.tan(c)+v.lr*Math.tan(m)));return{f:t,r:n,y:d,yaw:o,tiltF:c,tiltR:m}}function Su(e,t=.02){let n=uo.log,o={},a=(f,c)=>{let m=-1/0;for(let d=0;d<=8;d++){let v=f+(c-f)*d/8;m=Math.max(m,e(0,v))}return m},i=a(-n.len/2,0),s=a(0,n.len/2),l=i+n.axisUp-n.sink,h=s+n.axisUp-n.sink,u=Math.atan2(h-l,n.len/2),A=(l+h)/2;o.log={f:0,r:0,y:A-n.axisUp,pitch:u,axisY:A},o.seat={f:0,r:0,y:A+n.r},o.creel=Cu(e,ln.creel.f,ln.creel.r,ln.creel.yaw,uo.creel.w,uo.creel.d),o.kit=Cu(e,ln.kit.f,ln.kit.r,ln.kit.yaw,uo.kit.w,uo.kit.d);{let f=uo.net,c=-(n.len/2-f.hoop/2+.13),m=n.r+f.handleR,d=f.rests,v=Math.hypot(d,m),p=d,w=e(-p,c),b=A-w;for(let r=0;r<6;r++)p=Math.sqrt(Math.max(.01,v*v-b*b)),w=e(-p,c),b=A-w;let g=Math.atan2(b,p),E=Math.asin(r0(m/v,-1,1)),B=g+E;o.net={butt:{f:-p,r:c,y:w},up:B,toward:1,hoop:f.hoop,handle:f.handle,reach:d,contact:{f:-p+d*Math.cos(B),y:w+d*Math.sin(B)}}}{let f=uo.rod,c=.62,m={f:.35,r:c},d={f:1.4,r:c+.28},v=e(m.f,m.r),p=e(d.f,d.r),w={f:m.f-.05,r:m.r-.01,y:v+f.butt},b={f:d.f,r:d.r,y:p+f.rest},g=Math.hypot(b.f-w.f,b.r-w.r),E=b.y-w.y,B=Math.atan2(E,g),r=Math.atan2(b.r-w.r,b.f-w.f),y=Math.hypot(g,E)/f.len,x=S=>{let R=S*f.len,k=Math.max(0,S-y),M=.06*k*k/(1-y)**2;return{f:w.f+Math.cos(B)*Math.cos(r)*R,r:w.r+Math.cos(B)*Math.sin(r)*R,y:w.y+Math.sin(B)*R-M}};o.rod={butt:w,pitch:B,az:r,atRest:y,len:f.len,at:x,tip:x(1)},o.rests=[m,d].map((S,R)=>{let k=Math.hypot(S.f-w.f,S.r-w.r)/Math.cos(B)/f.len,M=x(k),_=R?p:v;return{f:M.f,r:M.r,g:_,u:k,h:M.y-_-(R?.0105:.0155)}});let I=o.rod.tip;o.float={f:I.f,r:I.r,y:I.y-f.hang},o.line={pts:[I,{f:I.f,r:I.r,y:o.float.y+.14}]}}return o}var{sin:Bt,cos:co,PI:Mo,min:Ps,max:oa,abs:Gs}=Math,Xo=Mo*2,Dn=(e,t,n)=>new j(e,t,n),Ns=(e,t,n)=>e+(t-e)*n,ta=(e,t,n)=>{let o=Ps(1,oa(0,(n-e)/(t-e)));return o*o*(3-2*o)},Mu=0,Qu=1,fc=3,a0=4,p3=5,Ru=6,s0=7,Mr=uo.log.len/2,g3=uo.log.r,v3=e=>-Mr+.03+.014*Bt(2*e+.6)+.008*Bt(5*e+2),x3=e=>Mr-.026+.01*Bt(4*e)+.006*Bt(9*e+1);function ku(e,t){let n=oa(0,co(t)),o=oa(0,-co(t)),a=oa(0,e),i=ta(2.35,2.05,Gs(t))*ta(-.2,-.12,e)*ta(.62,.56,e),s=1-.75*i,l=oa(ta(-.012,.012,v3(t)-e),ta(-.012,.012,e-x3(t)));return g3+.01*a+.08*a*a+.014*n*ta(-.45,-.1,e)+.024*o*o-.01*l-.009*i*ta(.35,.9,Gs(t))+s*(.005*Bt(3*t+1.3+e*2.1)+.003*Bt(5*t-e*3.4)+(1-l)*.005*Bt(t*23+2.2*Bt(e*7+t*2))*(.4+.6*Bt(e*11+t*5)**2))}var i0={r:.24,rim:.375,lid:.05,stakes:28,rows:29},Sr=e=>{let t=e/i0.rim;return Ns(.176,.214,t)+.064*Bt(Mo*Ps(1,t**.8))**.9-.006};function y3(e){let t=Li(),n=e.log.pitch,o=Dn(0,Bt(n),co(n)),a=Dn(0,co(n),-Bt(n)),i=Dn(0,e.log.axisY,0),s=(g,E,B)=>{let r=i.clone().addScaledVector(o,g).addScaledVector(a,B*co(E));return r.x+=B*Bt(E),[r.x,r.y,r.z]},l=e.creel,h=Dn(co(l.yaw),Math.tan(l.tiltF),Bt(l.yaw)).normalize(),u=Dn(-Bt(l.yaw),Math.tan(l.tiltR),co(l.yaw)).normalize(),A=u.clone().cross(h).normalize(),f=h.clone().cross(A).normalize(),c=f.clone().cross(A),m=(g,E,B)=>{let r=Dn(l.f,l.y,l.r).addScaledVector(f,E*co(g)).addScaledVector(A,B).addScaledVector(c,E*Bt(g));return[r.x,r.y,r.z]},d=Math.atan2(-c.x*.85-c.z*-.3,-f.x*.85-f.z*-.3),v=g=>{let E=(R,k,M)=>{let _=t.count;return t.net(R,k,M),_};t.id=0,E(g?40:8,g?68:16,(R,k)=>{let M=Ns(-Mr,Mr,k),_=R*Xo-Mo;t.put(s(M,_,ku(M,_)),M,_,Mu)});for(let R of[-1,1])t.id=R<0?0:1,t.net(g?3:1,g?48:16,(k,M)=>{let _=k*Xo*-R-Mo,C=ku(R*Mr,_)*M;t.put(s(R*(Mr+.0012*(1-M)*Bt(_*3)),_,C),C*Bt(_),C*co(_),Qu)});{let R=[-.34,2.36,.19],k=Dn(...s(-.42,2.36,.6)).sub(Dn(...s(...R))).normalize(),M=s(...R),_=g?16:6;t.id=2,t.turned(M,[k.x,k.y,k.z],[[0,.06],[.045,.05],[.07,.041],[.11,.037],[.15,.036]],Mu,_,C=>1+.05*Bt(3*C+1)),t.id=3,t.turned(M,[k.x,k.y,k.z],[[.15,.036],[.1515,.018],[.151,2e-4]],Qu+.5,_)}let{rim:y,stakes:x,rows:I}=i0;t.id=0,t.net(g?6:3,g?28:12,(R,k)=>{let M=Ns(.004,y,k);t.put(m(-R*Xo,Sr(M)-.0085,M),R,k,g?p3:fc+.5)});let S=R=>y+.01+i0.lid*(1-(R/.222)**2);if(!g)t.net(3,12,(R,k)=>{let M=.226*(1-k);t.put(m(-R*Xo,M,S(M)),R,k,fc+.5)});else{let R=(y-.016)/I,k=2,M=2,_=(T,L,F,D,z,P)=>{t.id=T,t.net(k,D,(W,H)=>{let N=W*Xo,G=co(Mo*(x*W+T)),U=(H-.5)*Mo,[q,V,O,Y]=F,te=P*G;t.put(m(-N,q(V)+(O?te+.0052*co(U):z*Bt(U)*.5),V+(O?Bt(U)*z*.56:0)+(O?0:te+.005*co(U))),W*q(V)*Xo,H,fc+.49*(.5+.5*G))})};for(let T=0;T<I;T++)_(T,0,[Sr,.01+R*(T+.5),1,0],x*M,R,.0042);for(let T=0;T<x;T++){let L=-T/x*Xo;t.id=T,t.cord(Array.from({length:6},(F,D)=>{let z=.004+(y-.004)*D/5;return m(L,Sr(z),z)}),.004,a0,4)}for(let[T,L,F,D]of[[Sr(y)-.001,y+.001,.0068,15],[.224,y+.014,.0056,14]])for(let z=0;z<3;z++)t.id=40+z,t.cord(Array.from({length:73},(P,W)=>{let H=W/72*Xo,N=H*D+z*Xo/3;return m(-H,T+F*.72*co(N),L+F*.72*Bt(N))}),F*.78,a0,3);for(let T=0;T<12;T++){let L=.216-T*.0172;t.id=60+T,t.net(2,x*M,(F,D)=>{let z=F*Xo,P=co(Mo*(x*F+T)),W=(D-.5)*Mo,H=oa(.002,L+Bt(W)*.0098);t.put(m(-z,H,S(L)+.0034*P*Ps(1,L/.06)+.0046*co(W)+(L-H)*.3),F*L*Xo,D,fc+.49*(.5+.5*P))})}for(let T=0;T<2;T++)t.id=80+T,t.cord(Array.from({length:33},(L,F)=>{let D=F/32,z=.01+.056*Bt(Mo*D)**.62,P=(D-.5)*.17,W=D*26+T*Mo,H=d+Mo/2,N=.0052*co(W),G=S(Gs(P))-.008+z+.0052*Bt(W);return m(H+Math.atan2(N,P),Math.hypot(P,N),G)}),.0052,a0,5);let C=(T,L,F,D)=>{t.id=D;let z=T.length-1,P=0,W=T.map(H=>Dn(...H));t.net(z,5,(H,N,G,U)=>{let q=W[Ps(z,U+1)].clone().sub(W[oa(0,U-1)]).normalize(),V=Dn(l.f,l.y+.2,l.r),O=W[U].clone().sub(V);O.addScaledVector(q,-O.dot(q)).normalize();let Y=q.clone().cross(O);!G&&U&&(P+=W[U].distanceTo(W[U-1]));let[te,ee]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][G],ae=W[U].clone().addScaledVector(Y,te*L).addScaledVector(O,ee);t.put([ae.x,ae.y,ae.z],P,te,F)})},Q=[];for(let T=0;T<=26;T++){let L=Ns(-.222,.222,T/26);Q.push(m(L<0?d+Mo:d,Gs(L),S(Gs(L))+.0105))}for(let T of[-.017,0,.02,.045,.073,.099,.121]){let L=y-T;Q.push(m(d,Sr(Ps(L,y))+(T<.005?.015:.0118)+(T>.11?.003:0),L))}C(Q,.0135,Ru,0);{let T=y-.063,L=Sr(T)+.015,F=.0205/L,D=[[-F,-.0125],[F,-.0125],[F,.0125],[-F,.0125],[-F,-.0125]];t.id=0,t.cord(D.map(([z,P])=>m(d+z,L,T+P)),.0021,s0,6),t.cord([[-F*.1,.0125],[0,0],[F*.05,-.014]].map(([z,P])=>m(d+z,L+.0022,T+P)),.0014,s0,5)}C(Array.from({length:41},(T,L)=>{let F=L/40,D=d+Ns(-1.62,1.5,F),z=y-.017-.225*Bt(Mo*F)**.75-.018*F;return m(D,Sr(z)+.011+.006*Bt(Mo*F),z)}),.0125,Ru,1);for(let[T,L]of[[d-1.62,y-.017],[d+1.5,y-.035]])t.id=1,t.cord(Array.from({length:17},(F,D)=>{let z=D/16*Xo;return m(T+co(z)*.0165/.22,Sr(L)+.0125,L+Bt(z)*.0165)}),.0023,s0,6)}};v(!0);let p=t.index.length;v(!1);let w=t.mesh("","",null,"","").geometry,b=w.index.array;return{geometry:w,near:new Ne(b.slice(0,p),1),far:new Ne(b.slice(p),1)}}function Tu(e,t,n){let{geometry:o,near:a,far:i}=y3(t),s=new ft({side:ct,fog:!0});o.setIndex(a),s.name="log-and-creel",n(s);let l=s.onBeforeCompile,h=s.customProgramCacheKey.bind(s);s.onBeforeCompile=(A,f)=>{l.call(s,A,f),A.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCamp = vec4(made, own); vCampAt = position; vCampN = normal;`),A.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+w3+A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},s.customProgramCacheKey=()=>h()+"|log-and-creel";let u=new Ie(o,s);return u.name="The log and the creel",u.position.set(e.x,0,e.z),u.castShadow=!0,u.receiveShadow=!1,u.userData.lod={near:a,far:i,on:"near"},u}var w3=`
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
`;var E3=e=>.8*Math.min(1,5/Math.max(e,.1)),Mt={x:42.45,z:-12.6},zn={x0:Mt.x-4.5,x1:Mt.x+9.5,z0:Mt.z-12,z1:Mt.z+12},Du=uo.log.len/2,fn={f:.42,r:.32,w:.28},c0={f:2.6,r:.15,w:.45},Ws=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,b3=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${Mt.x.toFixed(3)}, ${Mt.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-Du).toFixed(3)}), vec2(0.0, ${Du.toFixed(3)})) - ${(uo.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${Ws(ln.creel)}), dKit = length(q - ${Ws(ln.kit)});
  float dPath = stationSeg(q, vec2(${fn.f}, 0.0), vec2(${c0.f}, ${c0.r})) - ${c0.w};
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
`,l0=(e,t,n,o,a,i)=>{let s=a-n,l=i-o,h=Math.max(0,Math.min(1,((e-n)*s+(t-o)*l)/(s*s+l*l)));return Math.hypot(e-n-s*h,t-o-l*h)};function B3(e,t){let n=l0(e,t,fn.f,-fn.r,fn.f,fn.r)-fn.w,o=l0(e,t,-.21,.55,2.3,-.09)-.18,a=l0(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,a)+.08)/.5)))}var I3="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",zu="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",_u="// STATION_ROOT_SCALE";function Lu({scene:e,light:t,water:n=.02,time:o={value:0}}){let a=(E,B,r)=>new j(Mt.x+E,B,Mt.z+r),i=[],l=Math.ceil((zn.x1-zn.x0)/.5),h=Math.ceil((zn.z1-zn.z0)/.5),u=Array.from({length:l*h},()=>[]),A=(E,B)=>[Math.floor((E-zn.x0)/.5),Math.floor((B-zn.z0)/.5)];function f(E){let B=E.geometry.attributes.position,r=E.geometry.index;if(!B)return;E.updateWorldMatrix(!0,!1);let y=[new j,new j,new j],x=r?r.count:B.count;for(let I=0;I<x;I+=3){for(let F=0;F<3;F++)y[F].fromBufferAttribute(B,r?r.getX(I+F):I+F).applyMatrix4(E.matrixWorld);let S=Math.min(y[0].x,y[1].x,y[2].x),R=Math.max(y[0].x,y[1].x,y[2].x),k=Math.min(y[0].z,y[1].z,y[2].z),M=Math.max(y[0].z,y[1].z,y[2].z);if(R<zn.x0||S>zn.x1||M<zn.z0||k>zn.z1)continue;let _=i.length;i.push(y.map(F=>[F.x,F.y,F.z]));let[C,Q]=A(S,k),[T,L]=A(R,M);for(let F=Math.max(0,C);F<=Math.min(l-1,T);F++)for(let D=Math.max(0,Q);D<=Math.min(h-1,L);D++)u[D*l+F].push(_)}}function c(E,B,r=!1){let[y,x]=A(E,B);if(y<0||x<0||y>=l||x>=h)return r?n:null;let I=-1/0,S=1/0,R=n;for(let k of u[x*l+y]){let[M,_,C]=i[k],Q=(_[2]-C[2])*(M[0]-C[0])+(C[0]-_[0])*(M[2]-C[2]);if(Math.abs(Q)>1e-12){let T=((_[2]-C[2])*(E-C[0])+(C[0]-_[0])*(B-C[2]))/Q,L=((C[2]-M[2])*(E-C[0])+(M[0]-C[0])*(B-C[2]))/Q,F=1-T-L;T>=-1e-6&&L>=-1e-6&&F>=-1e-6&&(I=Math.max(I,T*M[1]+L*_[1]+F*C[1]))}if(r)for(let T of i[k]){let L=(T[0]-E)**2+(T[2]-B)**2;L<S&&(S=L,R=T[1])}}return I>-1/0?I:r?R:null}let m=(E,B)=>c(E,B,!0),d=(E,B=16777215)=>{let r=new ft({map:E,color:B,side:ct,fog:!0});return t(r),r},v=(E,B)=>{let r=[],y=[],x=[],I=[],S=new j,R=new yr;for(let C of B)C.updateMatrixWorld(!0),C.traverse(Q=>{if(!Q.isMesh)return;let{position:T,normal:L,color:F}=Q.geometry.attributes,D=r.length/3,z=Q.material.color;R.getNormalMatrix(Q.matrixWorld);for(let P=0;P<T.count;P++)r.push(...S.fromBufferAttribute(T,P).applyMatrix4(Q.matrixWorld)),y.push(...S.fromBufferAttribute(L,P).applyMatrix3(R).normalize()),x.push(z.r*(F?F.getX(P):1),z.g*(F?F.getY(P):1),z.b*(F?F.getZ(P):1));for(let P of Q.geometry.index.array)I.push(D+P);Q.geometry.dispose()});let k=new ot;k.setIndex(I),k.setAttribute("position",new De(r,3)),k.setAttribute("normal",new De(y,3)),k.setAttribute("color",new De(x,3));let M=d(null);M.vertexColors=!0;let _=new Ie(k,M);return _.name=E,_},p=new Ot;p.name="fishing_station";async function w(){if(!i.length)return console.warn("station: no turf sampled round the seat"),null;let E=Su((D,z)=>m(Mt.x+D,Mt.z+z),n);p.add(g.seat=Tu(Mt,E,t));let B=PA({material:D=>new ft({...D,fog:!0}),light:t});B.draw((D,z)=>{let P=E.rod.at(D);return z.set(Mt.x+P.f,P.y,Mt.z+P.r)});let r=new Ot,y=new ft({color:7230779}),x=E.rod.az,I=new j(-Math.sin(x),0,Math.cos(x));for(let D of E.rests){let z=a(D.f,D.g+D.h,D.r),P=new Ie(new jt(.011,.014,D.h+.1,6),y);P.position.copy(z).add(new j(0,-(D.h+.1)/2,0)),r.add(P);for(let W of[-1,1]){let H=new j(0,1,0).addScaledVector(I,W*.75).normalize(),N=new Ie(new jt(.006,.009,.07,5),y);N.position.copy(z).addScaledVector(H,.035),N.quaternion.setFromUnitVectors(new j(0,1,0),H),r.add(N)}}let S=new bA(new ot().setFromPoints(E.line.pts.map(D=>a(D.f,D.y,D.r))),new EA({color:15920868,transparent:!0,opacity:.8,fog:!0})),R=a(E.line.pts[0].f,E.line.pts[0].y,E.line.pts[0].r),k=new j;S.onBeforeRender=(D,z,P)=>{S.material.opacity=E3(k.setFromMatrixPosition(P.matrixWorld).distanceTo(R))};let M=new Ie(NA(12),new ft({color:16777215})),_=E.line.pts[1];M.scale.setScalar(zl),M.position.copy(a(_.f,_.y-HA*zl,_.r));let C=B.group.children[0];B.group.remove(C);let Q=v("rod_fittings",[B.group,M]),T=v("rod_rests",[r]);for(let D of[C,Q,T])D.castShadow=!0;C.frustumCulled=!0,p.add(C,Q,T,S),g.resting=[C,Q,S];let L=[],F=[];for(let D of i){let z=D.map(P=>B3(P[0]-Mt.x,P[2]-Mt.z));if(!(Math.max(...z)<.01&&!D.some(P=>Math.abs(P[0]-Mt.x)<2.2&&Math.abs(P[2]-Mt.z)<2.1)))for(let P=0;P<3;P++)L.push(D[P][0],D[P][1]+.012,D[P][2]),F.push(z[P])}if(L.length){let D=new ot;D.setAttribute("position",new De(L,3)),D.setAttribute("aWorn",new De(F,1)),D.computeVertexNormals();let z=new ft({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(z);let P=z.onBeforeCompile,W=z.customProgramCacheKey.bind(z);z.onBeforeCompile=(N,G)=>{P.call(z,N,G),N.vertexShader=`attribute float aWorn; varying float vWorn; varying vec2 vWornXZ;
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
            diffuseColor.a = max(diffuseColor.a,.65*contact);`)},z.customProgramCacheKey=()=>W()+"|worn";let H=new Ie(D,z);H.renderOrder=1,p.add(H)}return g.picnic=Iu(Mt,m,E,t),p.add(Bu(Mt,m,n,t,o),g.picnic),e.add(p),g.picnic.updateWorldMatrix(!0,!1),g.layout=E,console.info(`station: seat ${E.seat.y.toFixed(2)} m (${(E.seat.y-m(Mt.x,Mt.z)).toFixed(2)} over the turf), log pitched ${(E.log.pitch*57.3).toFixed(1)} deg, net at ${(E.net.up*57.3).toFixed(0)} deg, rod ${(E.rod.pitch*57.3).toFixed(0)} deg, ${i.length} turf triangles`),E}function b(E,B=()=>null){let r=0,y=(I,S)=>{if(!I||I.userData.station)return;I.userData.station=!0;let R=I.onBeforeCompile,k=I.customProgramCacheKey.bind(I);I.onBeforeCompile=(M,_)=>{R.call(I,M,_);for(let[C,Q]of S){if(!M.vertexShader.includes(C)){console.warn("station: meadow anchor missing in",I.name||I.type,C);continue}M.vertexShader=M.vertexShader.replace(C,C+Q)}M.vertexShader=b3+M.vertexShader,S[0][0]===_u&&M.fragmentShader?.includes("vEntryRest")&&(M.fragmentShader=M.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${Mt.x}, ${Mt.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},I.customProgramCacheKey=()=>k()+"|station",I.needsUpdate=!0,r++},x=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return E.traverse(I=>{if(!I.isMesh)return;let S=I.material?.name||"";if(/blade/i.test(S))for(let R of[I.material,B(I.material)])y(R,[[_u,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[I3," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(S)&&(y(I.material,[[zu,x]]),y(I.customDepthMaterial,[[zu,x]]))}),r}let g={sampleGround:f,build:w,clearMeadow:b,ground:m,turfAt:c,group:p,layout:null,resting:[],SEAT:Mt,footprint:{...Mt,rug:Jo,creel:ln.creel}};return g}var Fu=`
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
`;var{sin:Hu,cos:f0,tan:C3,abs:S3,min:Ac,max:M3}=Math,_t=(e,t,n)=>new j(e,t,n),os=.3176,uc=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),Nu=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),er={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},Qr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},Jt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},tr={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},Q3=90,R3=Er;function Pu(e=_t(1,1,1),t=!1,n=()=>Jt.foot){let{piece:o,bolt:a,mesh:i}=La(e,t,Q3),s=_t(1,0,0),l=_t(0,f0(os),-Hu(os));uc.forEach((f,c)=>o(1+c,_t(-f.l+.004*c,f.y,f.z),_t(f.l-.003*c,f.y,f.z),_t(0,0,1),f.w,f.t,{r:.014,rows:26,dark:(m,d,v,p)=>{let w=p>.3?c<2:p<-.3?c>0:!1,b=(d+f.t)/(2*f.t);return(w?1-.72*Ac(1,b*1.8):1)*(d>0?.72:1)}})),Nu.forEach((f,c)=>o(4+c,_t(-f.l,f.y,f.z),_t(f.l,f.y,f.z),l,f.w,f.t,{r:.014,rows:c?26:46,dark:(m,d,v,p)=>p<-.3&&c<2?.62:p>.3&&c>0?.8:1}));for(let f of[-1,1]){let c=C3(os),m=d=>_t(f*er.x,d,er.z0-c*1.013*d);o(f>0?7:8,m(er.y[0]),m(er.y[1]),s,er.w,er.t,{rows:14,r:.013,dark:(d,v,p,w,b)=>((er.y[0]+er.y[1])/2+p*f0(os)<-.1?.72:1)*(b<-.3||b>.3?1:.94)}),o(f>0?9:10,_t(f*Qr.x,Qr.y,Qr.z[0]),_t(f*Qr.x,Qr.y,Qr.z[1]),s,Qr.w,Qr.t,{rows:8,dark:()=>.62}),Jt.z.forEach(([d,v],p)=>{let w=B=>_t(f*Jt.x,B,d+v*(Jt.from-B)),b=()=>{let B=Jt.foot;for(let r=0;r<4;r++)B=M3(Jt.foot-.6,Ac(Jt.foot,n(f*Jt.x,d+v*(Jt.from-B))-.05));return B},g=b(),E=w(Jt.top).distanceTo(w(g))/2;o(11+p*2+(f>0?0:1),w(Jt.top),w(g),s,Jt.w,Jt.t,{rows:8,r:.013,dark:(B,r,y)=>.66+.34*Ac(1,(y+E)/.1)})}),o(f>0?15:16,_t(f*tr.x,tr.y,tr.z[0]),_t(f*tr.x,tr.y,tr.z[1]),s,tr.w,tr.t,{rows:7,r:.01,caps:[0,0],dark:(d,v,p)=>.7+.3*Ac(1,(.2875-S3(p)-.055)/.05)})}let h=0,u=_t(0,Hu(os),f0(os));for(let f of[-1,1]){for(let[c,m]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let d of m)a(_t(f*(.872+.006*R3(h)),uc[c].y+uc[c].t-4e-4,uc[c].z+d),_t(0,1,0),h++);Nu.forEach((c,m)=>{for(let d of m<2?[-.055,.055]:[0])a(_t(f*er.x,c.y,c.z).addScaledVector(l,d).addScaledVector(u,c.t-4e-4),u,h++)});for(let c of[-.288])for(let[m,d]of Jt.z)a(_t(f*(Jt.x+Jt.w-4e-4),c,m+d*(Jt.from-c)),_t(f,0,0),h++);for(let c of[-.119,.426])a(_t(f*(Jt.x+Jt.w-4e-4),tr.y,c),_t(f,0,0),h++)}let A=i();return A.computeBoundingSphere(),A.boundingBox=new pt(_t(-1.081,-.841,-.567),_t(1.08,.839,.564)).applyMatrix4(new tt().makeScale(1/e.x,1/e.y,1/e.z)),A}var Gu=Fa+`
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
`;function Wu(e,t,n,o,a){e.onBeforeCompile=i=>{Object.assign(i.uniforms,{uBenchSun:t,uBenchLive:a,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),i.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),i.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Gu+o+i.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-v480"}function dc(e,t,n){let{x:o,z:a,plate:i,arm:s,hood:l,glass:h,cage:u,foot:A,end:f}=t;e.userData.lantern=t;let c=e.onBeforeCompile,m=e.customProgramCacheKey.bind(e),d="-lantern-v647-"+JSON.stringify(t),v=Math.tan(Math.PI/(n?6:8)).toFixed(7);e.customProgramCacheKey=()=>m()+d,e.onBeforeCompile=(p,w)=>{c(p,w),p.uniforms.uGardenBrush=Ao(),p.vertexShader=`varying vec4 vLantern;
`+p.vertexShader.replace("#include <project_vertex>",`
      vLantern=vec4(0.);
      if(gl_VertexID>=${i} && gl_VertexID<${f}){
        float part=gl_VertexID<${s}?1.:gl_VertexID<${l}?2.:gl_VertexID<${h}?3.:
                   gl_VertexID<${u}?4.:gl_VertexID<${A}?5.:6.;
        vec3 eye=cameraPosition-${n?"vSceneWorld":"gardenWorld"};
        vLantern=vec4(eye*mat3(modelMatrix),part);
        ${n?"vMill=position;":""}
      }
      #include <project_vertex>`),p.fragmentShader=`varying vec4 vLantern;
`+p.fragmentShader.replace("#include <opaque_fragment>",`
      if(vLantern.w>.5){
        vec3 p=${n?"vMill":"vPlank"}-vec3(${o.toFixed(5)},${n?"1.335":"1.645"},${a.toFixed(5)});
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
      #include <opaque_fragment>`)}}var k3=[2.377,1.745,-8.098],T3=e=>e.toFixed(3),ns=`
vec3 porchLight(vec3 p,vec3 n,float away){
  vec3 to=vec3(${k3.map(T3).join(",")})-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away));
}
`;var{abs:na,sin:rs,cos:Uu,pow:Ou,max:Us}=Math;function qu(e){let t=0;for(let n=0;n<e.count;n++){if(na(e.getY(n))>.002)continue;let o=e.getX(n),a=e.getZ(n),i=xt.x[o<0?0:1],s=xt.z[a<0?0:1];na(o-i)>.17||na(a-s)>.13||(e.setX(n,i+(o<0?.082:-.082)),e.setZ(n,s+(a<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function Vu(e,t,n){let s=[],l=[],h=[];function u(d,v,p,w,b){let g=d*e*.5,E=v*n*.5,B=na(g),r=na(E),y=.082,x=Us(0,B-e*.5+y),I=Us(0,r-n*.5+y),S=1-y/Us(y,Math.sqrt(x*x+I*I)),R=Math.exp(-10*(g-.034)*(g-.034)),k=Ou(Us(0,v),6),M=(P,W)=>Us(0,1-na(g-P)/W),_=k*(.023*M(-.49,.094)+.012*M(-.254,.042)+.027*M(.49,.061)+.009*M(.394,.092)),C=.0029*rs(17*g+7*E)+.002*rs(4*g-22*E+.7),Q=Ou(na(d),6),T=t*.5-w+C-.007*R-.003*k-_*b,L=.0023*Uu(32*g+3*E)+.003*rs(12*g+7*E),F=g-d*(p+x*S)-d*Q*(.006+.008*Uu(14*E)+.002*rs(19*E+T*74)),D=E-v*(p+I*S)-k*(.006+.01*R+L+_*b*.69);s.push(F,T,D);let z=(.94+.027*rs(16*g+3*v)+.034*rs(3*g-8*E)+R*.106)*(1-.27*_/.024)*(1+.092*b);return l.push(.52*z,.437*z,.32*z),s.length/3-1}for(let d=0;d<=16;d++)for(let v=0;v<=36;v++){let p=u(2*v/36-1,2*d/16-1,.034,0,0);!v||!d||(v===1&&d===1||v===36&&d===16?h.push(p-37-1,p-1,p,p-37-1,p,p-37):h.push(p-37-1,p-1,p-37,p-37,p-1,p))}let A=[];for(let d=0;d<36;d++)A.push(d);for(let d=0;d<16;d++)A.push(d*37+36);for(let d=36;d>0;d--)A.push(592+d);for(let d=16;d>0;d--)A.push(d*37);let f=A;for(let[d,v,p]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let w=A.map(b=>u(2*(b%37)/36-1,2*Math.floor(b/37)/16-1,d,v,p));for(let b=0;b<w.length;b++){let g=(b+1)%w.length;h.push(f[b],f[g],w[b],f[g],w[g],w[b])}f=w}let c=u(0,0,0,t,0);for(let d=0;d<f.length;d++)h.push(f[d],f[(d+1)%f.length],c);let m=new ot;return m.setAttribute("position",new De(s,3)),m.setAttribute("color",new De(l,3)),m.setIndex(h),m.computeVertexNormals(),m}function Ku(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=Ao(),o.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var Yu=`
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
}`;var D3=`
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
}`,z3=`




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
    return p.y<2.25&&abs(p.x-1.466)<.69?grain.yx:grain;
  }
  float n=floor(at), edge=(.5-abs(at-n-.5))*pitch, foot=fwidth(p.x)+1e-5;
  cut.y=(1.-.62*(1.-smoothstep(.0010,.0030+foot,edge))/(1.+foot*180.))*(1.+.17*(1.-smoothstep(.003,.0085,abs(edge-.0065)))*step(foot,.006));
  return shutter?vec2(p.y+.31*n,p.x*1.4+.173*n):vec2(p.z+.27*n,p.x+.41*n);
}`;function hc(e,t,n,o,a,i=null,s=!1){let l=s&&e.userData?.lantern;e.onBeforeCompile=h=>{Object.assign(h.uniforms,{uGardenSun:t,uGardenLive:a,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s&&(h.uniforms.uTimber=Co(),h.vertexShader=`varying vec3 vPlank;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),h.fragmentShader=`uniform mat4 modelMatrix;
`+ns+Yo+Yu+z3+D3+`varying vec3 vPlank;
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
        }`)),s&&(h.uniforms.uGardenBrush=Ao()),i&&(h.uniforms.uSillFlowerDetail={value:i},h.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      ${i?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!i+"-"+s,l&&dc(e,l,!1)}var _3=`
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
`;function ju(e,t,n,o){let a=e.onBeforeCompile,i=e.customProgramCacheKey.bind(e);e.onBeforeCompile=s=>{a(s),e.isMeshDepthMaterial||u1(s),Object.assign(s.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:n,uSillWorldToLocal:{value:o}}),s.vertexShader=_3+s.vertexShader,s.vertexShader=s.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),s.vertexShader=s.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>i()+"-sill-wind-v369g"}var L3=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp","tree"],F3=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),H3=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookon")||"").split(",").filter(Boolean):[]),N3=new Set(["tree"]),oo=new Set(L3.filter(e=>!F3.has(e)&&(!N3.has(e)||H3.has(e)))),Ju=[...oo].map(e=>{let t="LOOK_"+e.toUpperCase();return`#ifndef ${t}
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
`,Rr=16,An={rect:{value:Array.from({length:Rr},()=>new vt(0,0,-1,-1))},wall:{value:new Float32Array(Rr).fill(-9)},kind:{value:new Float32Array(Rr)},n:0};function Xu(e,t=!1,n=-3.52,o=1.47){if(An.n>=Rr)return;let a=e.max.x-e.min.x,i=e.max.z-e.min.z,s=An.n++;i<a?(An.rect.value[s].set(e.min.x,e.min.y,e.max.x,e.max.y),An.wall.value[s]=e.min.z>n?0:1):(An.rect.value[s].set(-e.max.z,e.min.y,-e.min.z,e.max.y),An.wall.value[s]=e.min.x<o?2:3),An.kind.value[s]=t?1:0}var $u=`uniform vec4 uHwOpen[${Rr}]; uniform float uHwOpenWall[${Rr}], uHwOpenKind[${Rr}];
`,Zu=`{
  float near=hwNear();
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
    for(int i=0;i<${Rr};i++){
      if(abs(uHwOpenWall[i]-wallId)>.5) continue;
      vec4 r=uHwOpen[i];
      vec2 c=.5*(r.xy+r.zw), e=.5*(r.zw-r.xy);
      vec2 d=abs(vec2(along,h)-c)-e;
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
        float hk=hwHash(vec2(k+float(i)*13.,c.y));
        float len=.25+.65*hwHash(vec2(k,float(i)+.5));
        float col=smoothstep(.05,.50,f)*(1.-smoothstep(.50,.95,f))*step(.72,hk)*(1.-smoothstep(.0,len,below));

        float endD=abs(abs(x)-e.x-.015);
        float ends=(1.-smoothstep(.01,.075,endD))*(1.-smoothstep(.0,.55+.45*hwHash(vec2(sign(x)+float(i),2.)),below));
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
}`,ed=`{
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
  vec3 baseTile=texture2D(map,vMapUv).rgb;
  vec3 wash=texture2D(map,vMapUv,5.).rgb;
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
}`,td=`{
  float near=hwNear();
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
}`,od=`{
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
}`,P3=`
vec3 oiledPlank(vec3 c,float mean,vec2 p,float id,float fine){
  float art=clamp(dot(c,vec3(.2126,.7152,.0722))/mean,.30,1.45), shift=17.*id;
  float sway=.010*sin(p.y*2.3+id*1.9)+.006*hwNoise(vec2(p.y*3.1,id*5.));
  float figure=hwNoise(vec2((p.x+sway)*46.+shift,p.y*.9+id*3.)), pores=hwNoise(vec2((p.x+sway)*620.+shift,p.y*9.)), wash=hwNoise(vec2(p.x*9.+shift,p.y*1.7+id));
  vec3 oak=mix(vec3(.300,.098,.022),vec3(.640,.270,.072),clamp(.62+.30*(figure-.5)+.26*(wash-.5)+.26*(hwNoise(vec2(id*7.3,2.1))-.5),0.,1.));
  oak*=1.-.12*fine*smoothstep(.62,.92,pores);
  return oak*1.4*mix(1.,art,.34);
}
`,G3=`{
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
}`;function nd(e,t){let n=new Fe(t.x[1]-t.x[0],t.side*(t.y[1]-t.y[0])),o=`
  if(vDoorEye.z*uDoorSize.y>0.)diffuseColor.rgb*=1.+3.4*porchLight(vec3(${t.x[0].toFixed(3)}+vMapUv.x*uDoorSize.x,${t.y[1].toFixed(3)}-vMapUv.y*abs(uDoorSize.y),-7.700),vec3(0.,0.,-1.),1./gl_FragCoord.w);`;e.onBeforeCompile=a=>{a.uniforms.uTimber=Co(),a.uniforms.uDoorSize={value:n},a.vertexShader=`varying vec3 vDoorEye;
`+a.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 fromLeaf=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
      vDoorEye=vec3(dot(fromLeaf,normalize(modelMatrix[0].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[1].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[2].xyz)));`),a.fragmentShader=`varying vec3 vDoorEye; uniform vec2 uDoorSize;
`+(t.side<0?ns:"")+Yo+ra+P3+a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+G3+(t.side<0?o:""))},e.customProgramCacheKey=()=>"door-light-v647-"+t.side}var rd=oo.has("house");function ad(e,t,n,o,a,i,s=!1){let l=h=>new t.Color(...h.map(u=>u/255)).convertSRGBToLinear();e.onBeforeCompile=h=>{Object.assign(h.uniforms,{uChimneySun:n,uChimneyLive:i,uChimneyLit:{value:l(s?[103,106,98]:rd?[152,120,92]:[169,155,128])},uChimneyShade:{value:l(s?[43,47,43]:rd?[54,41,26]:[49,54,45])},uChimneyMedian:{value:l(s?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),h.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),h.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+ra+a+h.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${s?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${s?"":od}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"weathered-chimney-v568-plain-"+s}var Ho=.05,or=800,as=720,ss=-12,Os=-20,{smoothstep:sd}=Rt;function qs(e,t){return(t===2?.1:.16)*Math.sin(.38*e+t*2.1)+.05*Math.sin(e*1.05+.7)}function Vs(e,t){return t===1?.34+.07*Math.sin(e*.5+1):t===2?.68+.09*Math.sin(.45*e+2):.52+.1*Math.sin(.42*e+.4)}function id(e){let t=367,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=new Float32Array(or*as*2);function a(u,A,f,c,m){let d=(u-ss)/Ho-.5,v=(A-Os)/Ho-.5;for(let p=Math.max(0,Math.ceil(v-11));p<=Math.min(as-1,v+11);p++)for(let w=Math.max(0,Math.ceil(d-11));w<=Math.min(or-1,d+11);w++){let b=(w-d)*Ho,g=(p-v)*Ho,E=b*f+g*c,B=g*f-b*c,r=1-E*E*20-B*B*64,y=1-E*E*3.45-B*B*5.4,x=2*(p*or+w);r>0&&(o[x]+=m*r*r),y>0&&(o[x+1]+=m*y*y)}}for(let[u,A]of e.entries()){let f=0,c=A.slice(1).map(([v,p],w)=>{let[b,g]=A[w],E=v-b,B=p-g,r=Math.hypot(E,B);return f+=r,{x:b,z:g,u:E/r,v:B/r,start:f-r,end:f}}),m=[132,48,138][u],d=[4.3,3.1,1.35][u];for(let v=0;v<m;v++){let p=v%9===0,w=(n()+n()+n()-1.5)*.78+(p?(v%2?1:-1)*1.13:0),b=6.283*n(),g=.51+.21*n(),E=v%2?1:-1,B=0,r=f-n()**2*d;for(let y=n()*g;y<r;y+=g+.11*(n()-.5)){for(;y>c[B].end;)B++;let x=c[B],I=y-x.start,S=u===1?0:1-sd(y,.15,2.2),R=Vs(y,u)+.3*S,k=w+.19*Math.sin(b+y*1.12)+.13*(n()-.5),M=qs(y,u)+R*k+E*(.068+.042*n()),_=x.x+I*x.u-M*x.v,C=x.z+I*x.v+M*x.u;a(_,C,x.u,x.v,(p?.72:1)*(1-sd(y,r-.85,r))),E=-E}}}let i=new Uint8Array(o.length);for(let u=0;u<o.length;u+=2)o[u+1]&&(i[u]=Math.round(255*(1-Math.exp(-.154*o[u]))),i[u+1]=Math.round(255*(1-Math.exp(-.027*o[u+1]))));for(let u=Math.floor((11-Os)/Ho);u<as;u++){let A=Os+(u+.5)*Ho;for(let f=Math.floor((9-ss)/Ho);f<(12-ss)/Ho;f++){let c=ss+(f+.5)*Ho,m=$1(c,A);if(!m)continue;let d=2*(u*or+f);i[d]=Math.max(i[d],Math.round(255*.73*m)),i[d+1]=Math.max(i[d+1],Math.round(255*.84*Math.sqrt(m)))}}o=null;let s=new Ko(i,or,as,vr);s.minFilter=s.magFilter=Wt,s.needsUpdate=!0;let l=new vt(ss,Os,Ho*or,Ho*as);function h(u,A,f=0){let c=(u-ss)/Ho-.5,m=(A-Os)/Ho-.5,d=Math.floor(c),v=Math.floor(m);if(d<0||v<0||d>=or-1||v>=as-1)return 0;let p=(v*or+d)*2+f,w=p+2*or;return((i[p]*(1-c+d)+i[p+2]*(c-d))*(1-m+v)+(i[w]*(1-c+d)+i[w+2]*(c-d))*(m-v))/255}return{texture:s,frame:l,sample:h}}var cd=oo.has("ground"),ld=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],fd=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],Ad=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function W3(e,{N:t,x0:n,z0:o,cw:a,ch:i}){let l=7.839999999999999;for(let h of[ld,Ad,fd])for(let u=1;u<h.length;u++){let[A,f]=h[u-1],[c,m]=h[u],d=c-A,v=m-f,p=d*d+v*v,w=Math.max(0,Math.floor((Math.min(A,c)-2.8-n)/a)),b=Math.min(t-1,Math.ceil((Math.max(A,c)+2.8-n)/a)),g=Math.max(0,Math.floor((Math.min(f,m)-2.8-o)/i)),E=Math.min(t-1,Math.ceil((Math.max(f,m)+2.8-o)/i));for(let B=g;B<=E;B++){let r=o+B*i-f;for(let y=w;y<=b;y++){let x=n+y*a-A,I=Math.max(0,Math.min(1,(x*d+r*v)/p)),S=x-I*d,R=r-I*v,k=S*S+R*R;if(k>=l)continue;let M=(B*t+y)*4;e[M]=Math.max(e[M],Math.round(255*(1-is(1.6,2.8,Math.sqrt(k)))))}}}}var is=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function U3(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function A0(e,t,n,o=0,a=0){let{N:i,x0:s,z0:l,cw:h,ch:u}=e;function A(d,v,p,w){let b=new Int32Array(i),g=new Float64Array(i),E=Math.floor(d*p+w);for(let B=0;B<i;B++){let r=(d+B*v)*p+w,y=Math.floor(r),x=r-y;b[B]=y-E,g[B]=x*x*(3-2*x)}return{first:E,index:b,weight:g,n:b[i-1]+2}}let f=A(s,h,t,o),c=A(l,u,n,a),m=new Float64Array(f.n*c.n);for(let d=0;d<c.n;d++)for(let v=0;v<f.n;v++)m[v+d*f.n]=U3(f.first+v,c.first+d);return(d,v)=>{let p=f.index[d]+c.index[v]*f.n,w=f.weight[d],b=c.weight[v],g=m[p]*(1-w)+m[p+1]*w,E=m[p+f.n]*(1-w)+m[p+f.n+1]*w;return g*(1-b)+E*b}}function O3({N:e,cw:t,ch:n,h:o},a,i,s){let l=(t+n)*.25,h=Math.max(t,n);for(let u=0,A=0;u<e;u++)for(let f=0;f<e;f++,A++){let c=s[A]-i[A],m=Math.abs(c),d=c-Math.sign(c)*Math.min(l,m*.5);if(m<2*h&&f>0&&f<e-1&&u>0&&u<e-1){let v=(o[A+1]-o[A-1])/(2*t),p=(o[A+e]-o[A-e])/(2*n),w=Math.sqrt(v*v+p*p);if(w>.001){let b=Math.max(-m,Math.min(m,(a-o[A])/w));d+=(b-d)*(1-is(h,2*h,m))}}s[A]=Math.max(-8,Math.min(8,d))}return s}function ud(e,t=.02,n={}){let{N:o,x0:a,z0:i,cw:s,ch:l,h}=e,u=Math.hypot(s,l),A=B=>{let r=new Float32Array(o*o);for(let y=0;y<o*o;y++)r[y]=B(y)?1e9:0;for(let y=0;y<o;y++)for(let x=0;x<o;x++){let I=y*o+x;if(!r[I])continue;let S=r[I];x>0&&(S=Math.min(S,r[I-1]+s)),y>0&&(S=Math.min(S,r[I-o]+l),x>0&&(S=Math.min(S,r[I-o-1]+u)),x<o-1&&(S=Math.min(S,r[I-o+1]+u))),r[I]=S}for(let y=o-1;y>=0;y--)for(let x=o-1;x>=0;x--){let I=y*o+x;if(!r[I])continue;let S=r[I];x<o-1&&(S=Math.min(S,r[I+1]+s)),y<o-1&&(S=Math.min(S,r[I+o]+l),x<o-1&&(S=Math.min(S,r[I+o+1]+u)),x>0&&(S=Math.min(S,r[I+o-1]+u))),r[I]=S}return r},f=A(B=>h[B]>t),c=A(B=>!(h[B]>t)),m=O3(e,t,f,c),d=new Uint8Array(o*o*4);W3(d,e);let v=A0(e,.075,.15,1.3,2.1),p=A0(e,.17,.3,5,9),w=oo.has("band")?A0(e,.3,.3):null;for(let B=0;B<o;B++)for(let r=0;r<o;r++){let y=B*o+r,x=a+r*s,I=i+B*l,S=Math.max(r-1,0),R=Math.min(r+1,o-1),k=Math.max(B-1,0),M=Math.min(B+1,o-1),_=(h[B*o+R]-h[B*o+S])/((R-S)*s),C=(h[M*o+r]-h[k*o+r])/((M-k)*l),Q=Math.sqrt(_*_+1+C*C),T=(-_*.84+.242-C*.485)/Q,L=Math.min(Math.max(1+.85*(T/.242-1),.75),1.3),F=.62*(v(r,B)-.5)+.38*(p(r,B)-.5);if(F=Math.tanh(4*F)*.5,L*=1+.3*F,w){let U=Math.hypot(15.3,5.4),q=((x-11.5)*15.3+(I- -7.7)*5.4)/(U*U),V=-5.4/U,O=15.3/U,Y=(x-11.5)*V+(I- -7.7)*O+2.5*(w(r,B)-.5),te=is(-1,1.5,Y)*(1-is(4,14,Y))*is(-.1,.1,q)*(1-is(.92,1.12,q));L*=1-.52*te}let D=Math.min(1,Math.max(0,.5+(L-1)/.84));d[y*4+1]=Math.round(Math.min(f[y]/6,1)*255),d[y*4+2]=Math.round(D*255),d[y*4+3]=Math.round((.5+m[y]/16)*255)}let b=new Ko(d,o,o,Do,fo);b.magFilter=Wt,b.minFilter=Wt,b.generateMipmaps=!1,b.wrapS=b.wrapT=Un,b.flipY=!1,b.needsUpdate=!0;let g=new vt(a-.5*s,i-.5*l,o*s,o*l),E=id([mc,pc,gc]);return{tex:b,wear:E,uniforms:{uBedTile:Qn.bed,uTread:{value:E.texture},uTreadFrame:{value:E.frame},uTreeFoot:{value:new Fe(n.trunk?.[0]??-1e3,n.trunk?.[2]??-1e3)},uStoneFrame:{value:new vt},uStoneHalf:{value:new Fe},uHomeFrame:{value:new vt},uHomeHalf:{value:new Fe},uGround:{value:b},uGroundBox:{value:g}}}}function u0(e){let t=[];for(let n=0;n+1<e.length;n++){let o=e[Math.max(n-1,0)],a=e[n],i=e[n+1],s=e[Math.min(n+2,e.length-1)],l=Math.max(1,Math.ceil(Math.hypot(i[0]-a[0],i[1]-a[1])/.8));for(let h=0;h<l;h++){let u=h/l,A=u*u,f=A*u;t.push([0,1].map(c=>.5*(2*a[c]+(-o[c]+i[c])*u+(2*o[c]-5*a[c]+4*i[c]-s[c])*A+(-o[c]+3*a[c]-3*i[c]+s[c])*f)))}}return t.push(e[e.length-1]),t}var d0=e=>e.slice(1).reduce((t,n,o)=>t+Math.hypot(n[0]-e[o][0],n[1]-e[o][1]),0),mc=u0(ld),pc=u0(Ad),gc=u0(fd),$4=d0(mc),Z4=d0(pc),ew=d0(gc),Ks=Ju,aa=Mn+`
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
`;var No={half:55,near:200,far:700},dd={tan:.012,max:.5},vc=e=>e.toFixed(4),Ys="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",Po=Ks+Mn+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
float sceneDepth(vec2 uv){return dot(texture2D(uShMap,uv),vec4(255./256.)/vec4(16777216.,65536.,256.,1.));}

float sceneCompare(vec2 uv,vec3 c,vec2 slope,float k){







 float shK=4096./uShSize.x;
 return step(c.z+clamp(dot(slope,uv-c.xy),-.0008*shK*k,.0008*shK*k)-.00013*shK,sceneDepth(uv));
}

float sceneBilinear(vec2 uv,vec3 c,vec2 slope,float k){
 vec2 p=(uv*uShSize-.5)/k,b=(floor(p)*k+.5)/uShSize,f=fract(p),t=vec2(k)/uShSize;
 return mix(mix(sceneCompare(b,c,slope,k),sceneCompare(b+vec2(t.x,0.),c,slope,k),f.x),
            mix(sceneCompare(b+vec2(0.,t.y),c,slope,k),sceneCompare(b+t,c,slope,k),f.x),f.y);
}

float scenePcf(vec3 c,vec2 slope,float k){
 vec2 r=vec2(1.5*k)/uShSize;
 return .25*(sceneBilinear(c.xy+r,c,slope,k)+sceneBilinear(c.xy-r,c,slope,k)
             +sceneBilinear(c.xy+vec2(r.x,-r.y),c,slope,k)+sceneBilinear(c.xy+vec2(-r.x,r.y),c,slope,k));
}
#ifdef LOOK_SOFT

void sceneBlocker(vec2 o,vec3 c,vec2 slope,float shK,inout float n,inout float dz,inout float dmin){
 vec2 uv=c.xy+o/uShSize;
 float cap=.0008*shK*max(1.,length(o)/2.5);
 float z=c.z+clamp(dot(slope,uv-c.xy),-cap,cap)-.00013*shK,d=sceneDepth(uv);
 if(d<z){n+=1.;dz+=z-d;dmin=min(dmin,z-d);}
}




float sceneSoft(vec3 c,vec2 slope){
 float shK=4096./uShSize.x,texM=${vc(2*No.half)}/uShSize.x,rFar=${vc(dd.max)}/texM;
 float n=0.,dz=0.,dmin=1.;

 if(uShLite>.5){
  sceneBlocker(vec2(.5,.5)*rFar,c,slope,shK,n,dz,dmin); sceneBlocker(vec2(-.5,.5)*rFar,c,slope,shK,n,dz,dmin);
  sceneBlocker(vec2(-.5,-.5)*rFar,c,slope,shK,n,dz,dmin); sceneBlocker(vec2(.5,-.5)*rFar,c,slope,shK,n,dz,dmin);
 } else {
 sceneBlocker(vec2(rFar,0.),c,slope,shK,n,dz,dmin); sceneBlocker(vec2(-rFar,0.),c,slope,shK,n,dz,dmin);
 sceneBlocker(vec2(0.,rFar),c,slope,shK,n,dz,dmin); sceneBlocker(vec2(0.,-rFar),c,slope,shK,n,dz,dmin);
 sceneBlocker(vec2(.424,.424)*rFar,c,slope,shK,n,dz,dmin); sceneBlocker(vec2(-.424,.424)*rFar,c,slope,shK,n,dz,dmin);
 sceneBlocker(vec2(-.424,-.424)*rFar,c,slope,shK,n,dz,dmin); sceneBlocker(vec2(.424,-.424)*rFar,c,slope,shK,n,dz,dmin);
 }
 sceneBlocker(vec2(0.),c,slope,shK,n,dz,dmin);


 if(n<.5)return scenePcf(c,slope,1.);


 float w=mix(dmin,dz/n,.25)*${vc(No.far-No.near)}*${vc(dd.tan)}/texM;
 float k=clamp(w/2.5,1.,max(1.,rFar/2.5)),lk=log2(k),l0=floor(lk),k0=exp2(l0),fk=lk-l0;
 if(uShLite>.5){
  float fs=smoothstep(.2,.8,fk);
  if(fs<.002)return scenePcf(c,slope,k0);
  if(fs>.998)return scenePcf(c,slope,2.*k0);
  return mix(scenePcf(c,slope,k0),scenePcf(c,slope,2.*k0),fs);
 }
 float v=scenePcf(c,slope,k0);
 if(fk>.002)v=mix(v,scenePcf(c,slope,2.*k0),fk);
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
 outC+=(vec3(.12,.095,.026)*pool.b+vec3(.23,.16,.071)*pool.a)*(1.-.7*across);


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
`,q3=`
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
`,hd="vec3(.97815,0.,.20791)";function un(e,t,n,o,{wind:a=!1,turf:i=!1,glass:s=!1,roof:l=!1,bark:h=!1,soft:u=!1,stiff:A=!1,skim:f=!1,trim:c=!1,leafy:m=!1,houseCentre:d=null,bank:v=null,ground:p=null}={}){let w=!!e.userData.glints,b=e.onBeforeCompile,g=e.customProgramCacheKey.bind(e);e.onBeforeCompile=E=>{b(E),(i||h||c)&&(E.uniforms.uGardenBrush=Ao()),l&&(E.uniforms.uLimeTile=Qn.lime),E.vertexShader=E.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(E.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),c&&(E.uniforms.uHouseCentre={value:d},E.uniforms.uTimber=Co()),i&&p&&Object.assign(E.uniforms,p.uniforms),i&&p&&v&&Object.assign(E.uniforms,{uSea:v.level,uBankTime:v.time});let B=i&&p&&!a;E.vertexShader=(B?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+Ys+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(l?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(a?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+E.vertexShader.replace("#include <project_vertex>",`${l?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${a?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${l?".012":f?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${A?"+uSceneSun*.9":""},1.);`}
   ${B?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(A||f)&&(E.vertexShader=`uniform vec3 uSceneSun;
`+E.vertexShader),h&&(E.vertexShader=`varying vec3 vWoodRest;
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWoodRest=position;`),E.fragmentShader=`varying vec3 vWoodRest;
`+q3+E.fragmentShader);let r=i&&p?`uniform mat4 uShMatrix;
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
   ${i&&p&&v?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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
      float intimate=1.-smoothstep(5.,23.,distance(cameraPosition,vSceneWorld));
      if(intimate>.0) {


        vec2 back=vec2(p.x+.37*p.z,p.z-.58*p.x);
        float flow=.034*sin(2.7*p.y+2.3*back.y)+.045*(wood.g-.5)+.014*splitBark.g;
        vec2 longGrain=(back+vec2(flow,flow*.61)-vec2(.13,-.046)*p.y)*vec2(5.7,6.6);
        float groove=sin(6.28*(longGrain.x+.24*sin(longGrain.y)))+.49*sin(longGrain.y*5.9+p.y);
        float dry=smoothstep(.28,.68,splitBark.g+.21*wood.b);
        float recess=smoothstep(.74,1.32,groove)*dry;
        float side=smoothstep(.45,.78,groove)*(1.-smoothstep(.78,1.15,groove));
        float scale=1.-smoothstep(.005,.046,length(fwidth(p)));
        outgoingLight*=1.+intimate*scale*(side*.17*dry-.29*recess);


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

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${hd})*sign(dot(sceneKey,${hd}))*(1.-smoothstep(9.,18.,away))*step(1.5,vCloth.w);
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
    ${oo.has("house")?ed:"outgoingLight*=1.-.22*roofFar*(1.-smoothstep(.0,.13,fract(v/.95)));"}

    ${td}
    { vec3 along=normalize(cross(vec3(0.,1.,0.),vSlopeNormal)), up=cross(vSlopeNormal,along);
      outgoingLight*=clay(vec2(u*sign(vSlopeNormal.z),v),vec2(dot(sceneKey,along),dot(sceneKey,up)),oldLight);


      vec3 tn=normalize(vSceneNormal); float turned=(1.-smoothstep(-.06,.22,dot(normalize(vSlopeNormal),sceneKey)))*uSceneLive
        *smoothstep(.01,.10,dot(normalize(cameraPosition-vSceneWorld),normalize(vSlopeNormal)));
      float crown=clamp(dot(tn,normalize(vSlopeNormal)),0.,1.), roll=dot(tn,along);
      float open=mix(smoothstep(.35,1.,crown)*(1.+.55*roll),.72,roofFar);
      outgoingLight*=mix(vec3(1.),vec3(1.42,1.20,1.10)+open*vec3(1.10,.92,1.02),turned); }



    if(dot(cameraPosition-vSceneWorld,vSlopeNormal)<0. && vRoofLocal.y>5.1 && abs(vRoofLocal.x-1.466)<6.45)
      outgoingLight=vec3(.03,.016,.012);
   }`:""}
  `,I=s?"vec2 q = vGlassUv;":"#include <opaque_fragment>";E.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(c?Yo+" uniform vec3 uHouseCentre;":"")+(l?" varying vec3 vRoofLocal, vSlopeNormal;"+ra+Fi+LA:"")+`
`+Po+(i&&p?aa:"")+(i&&p&&v?eu:"")+r+y+E.fragmentShader.replace(I,x+I)},e.customProgramCacheKey=()=>g()+"-scene-light-v663-"+(l?"hw-":"")+(A?"stiff-":"")+(f?"skim-":"")+(m?"leafy-":"")+(w?"glints-":"")+[a,i,s,l,h,u,c,!!p,!!(i&&p&&v)].join("-"),e.needsUpdate=!0}function md(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var{abs:cs,min:no,max:sa,sqrt:pd}=Math,_n={x:2.229,z:1.014,w:1.4,d:.62},xc=_n;function Qo(e,t,n,o){let a=sa(cs(e)-n,0),i=sa(cs(t)-o,0);return pd(a*a+i*i)}function V3(e,t){let{x:[n,o],z:[a,i]}=xt,s=Qo(e-(n+o)*.5,t-(a+i)*.5,(o-n)*.5,(i-a)*.5),l=Qo(e-xc.x,t-xc.z,xc.w*.5+.045,xc.d*.5+.048),h=Qo(e-1.466,t+8.19,.94,.54),u=.048+Qo(e-1.466,t+8.708,1.036,.298),A=no(cs(e+1.921),cs(e-5.838)),f=.074+Qo(A,t-.927,.524,.208);return no(s,l,h,u,f)}function ls(e,t,n,o){if(!o||e<-9||e>-2||n<-11||n>-5)return 0;let a=o[0]*e+o[8]*n+o[12]-1.466,i=o[2]*e+o[10]*n+o[14]+8.38,s=no(1,Qo(a,i,1.04,.485)/.53);return no(0,.026-(t+o[13]))*(1-s*s*(3-2*s))}function gd(e,t,n,o,a,i,s,l){if(t>=.6)return ls(e,t,n,o);let h=a(e,n);if(h>=.25)return 0;let u=h-t,A=no(1,(.25-h)/.1),f=A*A*(3-2*A);if(i){let c=1-.54*f;for(let m=s;m<s+2;m++){let d=i.getX(m),v=i.getZ(m),p=i.getY(m);(d*l.x)**2+(v*l.z)**2>.11**2||i.setXYZ(m,d*c,p+no(0,-.016/l.y-p)*f,v*c)}}return(u-sa(.012,no(.023,u)))*f}function js(e,t,n,o){let a=1/0;if(n&&e>-16&&e<14&&t>-19&&t<14&&(a=V3(n[0]*e+n[8]*t+n[12],n[2]*e+n[10]*t+n[14])),t>6&&t<22&&e>4&&e<17&&(a=no(a,.96*sa(0,X1(e,t)))),t<-10&&e<0&&e>-17){let i=e+7.86,s=t+19.78;a=no(a,Qo(.849*i+.529*s,.529*i-.849*s,.622,2.778))}if(e>18&&e<35&&t>-10&&t<6){let i=e-26.71,s=t+2.185,l=cs(.788*i+.6157*s),h=cs(.6157*i-.788*s);a=no(a,Qo(l-.882,h-.338,.112,.111),.249+Qo(l,h,.954,.37))}if(e>2&&e<21&&t>-15&&t<0&&(a=no(a,Qo(e-8.956,t+8.255,.109,.105),Qo(e-14.102,t+7.162,.109,.105))),o&&e>34){let i=e-o.x,s=t-o.z;a=no(a,Qo(i,s,.27,.75),Qo(i-o.rug.f,s-o.rug.r,o.rug.halfF+.03,o.rug.halfR+.03),Qo(i-o.creel.f,s-o.creel.r,.34,.34))}return a}function h0(e,t){return .5+.31*Math.sin(2.32*e+2.83*t+.41*Math.sin(1.1*t-.3*e))+.19*Math.sin(4.17*e-5.16*t)}function vd(e,t,n,o,a){let i=e.attributes.position,s=e.attributes._height??e.attributes._height4,l=o?.tex?.image,h=o?.uniforms.uGroundBox.value,u=l?.data,A=l?.width,f=l?.height,c=t.x,m=t.z;return(d,v,p,w,b,g=0)=>{let E=js(d,p,n,a),B=1/0;if(u&&v<.6){let M=(d-h.x)*A/h.z-1,_=(p-h.y)*f/h.w-1,C=Math.floor(M),Q=Math.floor(_),T=M-C,L=_-Q;if(C>=0&&C<A-1&&Q>=0&&Q<f-1){let F=4*(C+Q*A)+3,D=F+4*A,z=u[F]+(u[F+4]-u[F])*T,P=u[D]+(u[D+4]-u[D])*T,W=8-(z+(P-z)*L)*(16/255);if(W<2.3){if(W<.044)return 0;let H=nc(d,p),N=h0(d,p),G=.075+.403*H-(.6-.36*H)*N,U=W-G;if(U<.133)return 0;E=no(E,U*(.85+.15*no(1,U/.75))),B=.22+.205*N+.54*W}else E=no(E,W)}}if(E<.035)return 0;if(E>5.84||(E-.39)*g>.68)return 32767;let r=0,y=0;for(let M=w;M<w+b;M++){let _=i.getX(M)*c,C=i.getZ(M)*m;r=sa(r,_*_+C*C),y=sa(y,s.getX(M))}let x=pd(r),I=.367*y,S=E-.022,R=x+I,k=S<R?S/R:(S-I)/sa(1e-4,x);return B<1/0&&(y>B&&(k=no(k,B/y)),y*no(1,k)<.115)||k<.081?0:no(32767,Math.floor(k*(32767/8)))}}var{smoothstep:ia}=Rt,yc=[];for(let[e,t]of[mc,pc,gc].entries()){let n=0;for(let o=1;o<t.length;o++){let[a,i]=t[o-1],s=t[o][0]-a,l=t[o][1]-i,h=Math.hypot(s,l);yc.push({x:a,z:i,along:n,route:e,len:h,u:s/h,v:l/h}),n+=h}}function xd(e,t){let n=t===1?1:ia(e,1.14,2.4),o=t===0?ia(e,13,16):t===1?ia(e,14,16):ia(e,10,12);return n*(1-o)}function K3(e,t){let n=2,o,a,i;for(let f of yc){let c=e-f.x,m=t-f.z;if(Math.abs(c)>2||Math.abs(m)>2)continue;let d=c*f.u+m*f.v,v=m*f.u-c*f.v,p=Math.max(0,Math.min(d,f.len)),w=(d-p)**2+v*v;w>=n||(n=w,o=f,a=p,i=v)}if(!o)return 0;let s=o.route,l=o.along+a,h=Math.abs((i<0?-1:1)*Math.sqrt(n)-qs(l,s))/Vs(l,s),u=1-ia(h,.22,1.13),A=ia(h,.75,1.16)*(1-ia(h,1.16,1.86));return xd(l,s)*(-.072*u+A*(.023+.012*Math.sin(l*4.3)))}function Y3(e,t,n,o){e.updateWorldMatrix(!0,!1);let a=e.geometry,i=a.attributes.position,s=a.index.array,l=e.matrixWorld,h=new j(0,1,0).transformDirection(l),u=new j().setFromMatrixScale(l);if(h.y<.999)throw Error("Expected upright island");let A=new Float32Array(i.count*3),f=new Uint8Array(i.count),c=new j,m=new Map;for(let d=0;d<i.count;d++){if(c.fromBufferAttribute(i,d).applyMatrix4(l),c.y<.09&&c.y>-.04){let v=j1(n,c.x,c.y,c.z,o);v!==c.y&&(i.setY(d,i.getY(d)+(v-c.y)/u.y),c.y=v)}if(c.x>-12&&c.x<28&&c.z>-19&&c.z<16&&c.y>.14){let v=K3(c.x,c.z)+ls(c.x,c.y,c.z,t);v!==0&&(i.setY(d,i.getY(d)+v/u.y),c.y+=v,f[d]=1)}n&&c.y<.17&&c.y>-.058&&(c.z>13&&c.z<18&&c.x>8&&c.x<14||c.z<-16&&c.z>-21&&c.x>-11&&c.x<-6)&&(f[d]=1),c.toArray(A,d*3)}i.needsUpdate=!0;for(let d=0;d<s.length;d+=3){if(!(f[s[d]]||f[s[d+1]]||f[s[d+2]]))continue;let v=3*s[d],p=3*s[d+1],w=3*s[d+2],b=A[v],g=A[v+2],E=A[p]-b,B=A[p+2]-g,r=A[w]-b,y=A[w+2]-g,x=E*y-B*r;if(Math.abs(x)<1e-7)continue;let I={i:v,j:p,l:w,x:b,z:g,u:E,v:B,a:r,b:y,det:x};for(let S=Math.floor(b+Math.min(0,E,r));S<=b+Math.max(0,E,r);S++)for(let R=Math.floor(g+Math.min(0,B,y));R<=g+Math.max(0,B,y);R++){let k=128*S+R;m.has(k)||m.set(k,[]),m.get(k).push(I)}}return(d,v)=>{for(let p of m.get(Math.floor(d)*128+Math.floor(v))||[]){let w=d-p.x,b=v-p.z,g=(w*p.b-b*p.a)/p.det,E=(b*p.u-w*p.v)/p.det;if(g>=-1e-5&&E>=-1e-5&&g+E<=1.00001){let B=A[p.i+1],r=A[p.j+1]-B,y=A[p.l+1]-B;return{y:B+g*r+E*y,sx:(r*p.b-y*p.v)/p.det,sz:(y*p.u-r*p.a)/p.det}}}}}function j3([e,t,n],o){let a=Math.atan2(n,e),i=1+.075*Math.cos(3*a+o)+.035*Math.cos(5*a+2.3*o);return[e*i,t>0?t**.34*(1+.1*Math.sin(2.1*e+o)*Math.cos(1.7*n-o)):t,n*i]}function yd(e,t,n,o){let a=Y3(e,t,n,o),i=1366,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,l=[],h=[],u=[],A=[],f=[],c=new lt,m=0;function d(x,I,S,R,k,M,_,C=!1){let Q=a(x,I);if(!Q||Math.abs(Q.sx)+Math.abs(Q.sz)>.65)return;c.set(_);let T=Math.cos(k),L=Math.sin(k);for(let q=0,V=1+5*(S>.12?9:6);q<V;q++)s();let F=Math.imul(Math.round(x*991),73856093)^Math.imul(Math.round(I*991),19349663)|1,D=()=>(F=Math.imul(F,1664525)+1013904223>>>0)/4294967296,z=S>.12,P=z?22:S>=.049?13:7,W=z?6:S>=.049?4:2,H=l.length/3,N=++m*.618034%1,G=ic({lobes:[D()*6.28,D()*6.28,D()*6.28],deep:[.05+.09*D(),.03+.05*D(),.04*D()],lean:(D()-.5)*.5,off:[(D()-.5)*.3,(D()-.5)*.3],big:z}),U=6.28*N;cc(C?(q,V)=>j3(G(q,V),U):G,P,W,H,(q,V,O,Y)=>{let te=T*S*q-L*R*O,ee=L*S*q+T*R*O,ae=Q.y+Q.sx*te+Q.sz*ee,oe=Y===0?a(x+te,I+ee):null;l.push(x+te,oe?Math.min(oe.y,ae)-.012-.05*S:ae+M*V,I+ee),h.push(c.r,c.g,c.b),A.push(C?-S:S),f.push(N,C?1-Math.max(0,Math.cos(-.34+(Math.PI/2+.34)*(Y/W)**.62)):V)},u,C?.62:1)}let v=[11310198,12493958,12034437,9865077,14401427,11702640];for(let x of yc){let I=s()*x.len,S=x.along+I,R=x.route;if(xd(S,R)<.78||s()<.25)continue;let k=s()<.5?-1:1,M=qs(S,R)+k*Vs(S,R)*(.62+s()*.51),_=x.x+x.u*I-x.v*M,C=x.z+x.v*I+x.u*M,Q=Math.atan2(x.v,x.u),T=s()<.39?.122+s()*.1:.052+s()*.05;d(_,C,T*1.12,T*(.8+.26*s()),Q+s()*2-1,.009+.055*T,v[Math.floor(s()*5)],!0)}let p=u.length,w=l.length/3,b=0;if(n){let S=function(R,k,M,_,C,Q){let T=Math.cos(M),L=Math.sin(M);for(let F=0;F<C;F++){let D=F?_*(.09+.49*s()**2):_,z=F?(s()-.5)*Q:0,P=F?(s()-.5)*(.34+.65*D):0,W=R+T*z-L*P,H=k+L*z+T*P,N=a(W,H);if(!N||N.y<o-.23*D||N.y>o+.04||I.some(([q,V,O])=>(W-q)**2+(H-V)**2<(.88*(D+O))**2))continue;I.push([W,H,D]);let G=.002+D*(.21+.24*s()),U=x[Math.floor(s()*x.length)];d(W,H,D,D*(.55+.33*s()),M+.9*(s()-.5),G,U)}};i=941;let x=[8552050,9073496,6643286,9535601,11244652,12692878],I=[];S(9.49,15.72,-.89,.108,18,1.37),S(10.1,15.43,-.76,.037,10,.79),S(11.73,14.64,.34,.065,13,1),S(12.45,15.28,.79,.15,17,1.32),S(12.01,15.11,.66,.048,8,.66),S(-9.76,-17.37,-.7,.106,12,.92),S(-8.09,-18.62,-.58,.096,13,1.17),i=409,b=u.length;for(let R of yc){if(R.route===1)continue;let k=R.route===0?13.6:10.2,M=Vs(R.along,R.route);if(!(R.along<k))for(let _=0;_<2;_++){let C=s()*R.len,Q=_%2?1:-1,T=s()<.34,L=T?.085+.1*s():.026+.045*s(),F=qs(R.along+C,R.route)+Q*M*(.66+.42*s()),D=R.x+R.u*C-R.v*F,z=R.z+R.v*C+R.u*F,P=a(D,z);if(!(!P||P.y<o+.012||I.some(([W,H,N])=>(D-W)**2+(z-H)**2<(L+N)**2))){I.push([D,z,L]),d(D,z,L,L*(.55+.3*s()),s()*6,.01+.17*L,v[Math.floor(s()*5)]);for(let W=0;W<1+(T?1:0);W++){let H=6.28*s(),N=L*1.3+.22*s(),G=.01+.022*s();d(D+N*Math.cos(H),z+N*Math.sin(H),G,G*(.55+.4*s()),s()*5,.005+.3*G,v[Math.floor(s()*6)])}}}}}let g=new ot;g.setAttribute("position",new De(l,3)),g.setAttribute("color",new De(h,3)),g.setAttribute("girth",new De(A,1)),g.setAttribute("worn",new De(f,2)),g.setIndex(u),g.computeVertexNormals();let E=new Ie(g,new ft({vertexColors:!0,side:ct}));E.name="path_shale",E.userData.shingleTriangles=(u.length-p)/3,E.userData.landingTriangles=b?(u.length-b)/3:0;let B=u.length>p;B&&(E.userData.early=!0,E.onBeforeRender=(x,I,S)=>{let{x:R,y:k,z:M}=S.position,_=(R-11)**2+(M-15)**2+k*k<36**2||(R+9)**2+(M+18)**2+k*k<36**2;g.setDrawRange(0,_?u.length:p)});let r=B?`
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
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(v)*vec3(1.16,1.,.76),.45)*k,.74*up); }`)},E}function wd(e,t,n,o,a){let i=[],s=[],l=[],h=[],u=[-1,1],A=2477,f=()=>(A=Math.imul(A,1664525)+1013904223>>>0)/4294967296;function c(m,d){let v=nc(m,d),p=h0(m,d);if(v>.46||f()+.92*v>1.13*p-.28||js(m,d,n,o)<.63)return;let w=e(m-.18,d)-e(m+.18,d),b=e(m,d-.18)-e(m,d+.18),g=Math.atan2(b,w),E=g+.8*(f()-.5),B=Math.cos(g),r=Math.sin(g),y=.62+.25*p+.36*f(),x=new lt(6260064),I=new lt(13752944).lerp(new lt(10009956),f());for(let S=0;S<4;S++){let R=E+(S-1.5)*.69+.46*(f()-.5),k=Math.cos(R),M=Math.sin(R),_=(f()-.5)*.11,C=.039+.043*(S%2),Q=m-B*C-r*_,T=d-r*C+B*_,L=e(Q,T)-.017,F=y*(.094+.097*f()),D=y*(.154+.184*f()),z=y*(.009+.007*f()),P=(.95+.2*f())*F,W=Math.min(.57,Math.sqrt(2.2*P)),H=I.clone().multiplyScalar(.85+.32*f()),N=x.clone().lerp(H,.26),G=x.clone().lerp(H,.61),U=i.length/3,q=S%2?.6:-.6,V=(O,Y,te,ee,ae)=>{let oe=te+q*O*(1-ae)*.28;i.push(Q+k*O-M*oe,L+Y+q*te,T+M*O+k*oe);let Z=te<0?.89:1.06;s.push(ee.r*Z,ee.g*Z,ee.b),l.push(Q,L,T,ae*W)};for(let O of u)V(0,0,O*z*.12,x,0);for(let O of u)V(.23*D,.41*F,O*z*.89,N,.33);for(let O of u)V(.56*D,.755*F,O*z*.53,G,.66);V(D,P,0,H,1);for(let O=U;O<U+4;O+=2)h.push(O,O+2,O+1,O+1,O+2,O+3);h.push(U+4,U+6,U+5)}}if(a){let{N:m,x0:d,z0:v,cw:p,ch:w,h:b}=a,g=.0225;for(let E=0;E<m-1;E++)for(let B=0;B<m-1;B++){let r=B+m*E,y=b[r],x=b[r+1],I=b[r+m],S=d+(B+.5)*p,R=v+(E+.5)*w;y<g!=x<g&&c(S+p*(g-y)/(x-y),R),y<g!=I<g&&c(S,R+w*(g-y)/(I-y))}}return m0(i,s,l,h,t,"path_grass")}function m0(e,t,n,o,a,i,s=null){let l=new ot;l.setAttribute("position",new De(e,3)),l.setAttribute("color",new De(t,3)),l.setAttribute("baseAndT",new De(n,4)),l.setIndex(o);let h=new Float32Array(e.length);for(let f=1;f<h.length;f+=3)h[f]=1;l.setAttribute("normal",new Ne(h,3));let u=new ft({side:ct,vertexColors:!0});u.customProgramCacheKey=()=>s?"verge-near":"verge",u.onBeforeCompile=f=>{f.fragmentShader&&(f.fragmentShader=f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
${s?`      transformed=mix(transformed,base,smoothstep(${s[0].toFixed(1)},${s[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let A=new Ie(l,u);return A.name=i,A}var{min:bc,max:J3,abs:fs,sin:wc,cos:Ec,sqrt:Ed,PI:bd}=Math,X3=.62;function Bd(e,t){return fs(e-_n.x)<_n.w/2+.2&&t>0||fs(e-1.466)<1.16&&t<-7?0:t>0&&bc(fs(e+1.921),fs(e-5.838))<.62?.55:1}function Id(e,t,n,o=!1){let a=[],i=[],s=[],l=[],h=new tt().fromArray(n).invert(),u=4127,A=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,f=new j,c=new j,m=[new lt(6063680),new lt(10011234)],d=[new lt(7310652),new lt(11979872)],v=[new lt(9075524),new lt(15519882)];function p(y,x,I,S,R,k,M,_,[C,Q],T){let L=a.length/3,F=-R,D=S,z=.86+.28*A(),P=(N,G)=>{let U=_*N*N,q=M*G*(N<.01?.45:1),V=C.clone().lerp(Q,N**1.2);a.push(y+S*U+F*q,x+k*N*(1-.13*N*_/k),I+R*U+D*q);let O=z*(G<0?.9:1.05)*(.78+.22*bc(1,N*2.4));i.push(V.r*O,V.g*O,V.b*O),s.push(y,x,I,N*T)},W=o?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[N,G]of W)P(N,-G),P(N,G);P(1,0);let H=L+W.length*2-2;for(let N=L;N<H;N+=2)l.push(N,N+2,N+1,N+1,N+2,N+3);l.push(H,H+2,H+1)}let{x:[w,b],z:[g,E]}=xt;for(let[y,x,I,S,R,k,M]of[[w,E,1,0,0,1,b-w],[w,g,1,0,0,-1,b-w],[w,g,0,1,-1,0,E-g],[b,g,0,1,1,0,E-g]])for(let _=-.04;_<M+.04;_+=.06+.085*A()){let C=.5+.5*wc(_*2.1+y*3+x)*Ec(_*.83+x*2+1),Q=.015+.1*A()*A(),T=y+I*_+R*Q,L=x+S*_+k*Q,F=Bd(T,L),D=A()>.34+.8*C,z=A()<.13,P=A()<.1,W=A();if(!F)continue;f.set(T,0,L).applyMatrix4(h);let H=e(f.x,f.z)+ls(f.x,e(f.x,f.z),f.z,n)-.03,N=D?.1+.07*A():F*(.17+.28*C*(.45+.55*A())),G=o||D?3:z?4:5;for(let U=0;U<G;U++){let q=((U+.5)/G-.5)*bd*.92+(A()-.5)*.35,V=R*Ec(q)+I*wc(q),O=k*Ec(q)+S*wc(q);c.set(V,0,O).transformDirection(h);let Y=P&&U===1,te=N*(Y?1.45:.62+.55*A())*(z?.62:1),ee=Y?.0045:z?.03+.014*A():.014+.013*A();p(f.x+(A()-.5)*.05*c.z,H,f.z-(A()-.5)*.05*c.x,c.x,c.z,te,ee*(o?1.35:1),te*(Y?.22:z?.95:.34+.5*A()),Y?v:W+.3*A()>.58?d:m,bc(.42,Ed(J3(.02,te))*.62))}}for(let[y,x,I,S,R,k,M]of[[w,E,1,0,0,1,b-w],[w,g,1,0,0,-1,b-w],[w,g,0,1,-1,0,E-g],[b,g,0,1,1,0,E-g]]){let _=Math.round(M*(o?30:34));for(let C=0;C<_;C++){let Q=-.5+(M+1)*A(),T=.1+X3*A(),L=y+I*Q+R*T,F=x+S*Q+k*T,D=2*bd*A(),z=A(),P=A(),W=A();if(!Bd(L,F)||k>0&&fs(L-_n.x)<_n.w/2+.4+.5*T||k<0&&fs(L-1.466)<1.3)continue;f.set(L,0,F).applyMatrix4(h);let H=e(f.x,f.z),N=H+ls(f.x,H,f.z,n)-.03,G=(.13+.17*P)*(.7+.55*T);c.set(Ec(D),0,wc(D)),p(f.x,N,f.z,c.x,c.z,G,(.015+.014*P)*(o?1.4:1),G*(.25+.45*W),z>.55?d:m,bc(.42,Ed(G)*.62))}}let B=m0(a,i,s,l,t,"wall_grass"),r=B.geometry.index;return B.userData.lod={near:r,far:new Ne(new r.array.constructor(0),1),on:"near"},B}var Cd=1,Sd=e=>e.toArray?e.toArray():e,$3=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Bc=e=>{let t=Math.hypot(e[0],e[1],e[2]);return[e[0]/t,e[1]/t,e[2]/t]},Md=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],p0=(e,t)=>e[t].kids.reduce((n,o)=>e[o].r>e[n].r?o:n,e[t].kids[0]);function Z3(e,t,n){return p0(e,t)===n?Math.min(e[t].r,e[n].r*1.25):e[n].r*1.08}function Qd(e,t,n,o){let a=(l,h)=>Bc($3(Sd(e[h].p),Sd(e[l].p))),i=a(t,n);if(o===0&&e[t].parent>=0&&p0(e,t)===n){let l=a(e[t].parent,t);i=Bc([i[0]+l[0],i[1]+l[1],i[2]+l[2]])}if(o===1&&e[n].kids.length){let l=a(n,p0(e,n));i=Bc([i[0]+l[0],i[1]+l[1],i[2]+l[2]])}let s=Bc(Md(i,Math.abs(i[1])<.95?[0,1,0]:[1,0,0]));return{t:i,u:s,w:Md(i,s)}}var Rd=e=>{let t=Math.sin(e*12.9898+4.1)*43758.5453;return .05+.95*(t-Math.floor(t))},Ic=`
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
}`;function kd({grown:e,atlas:t,barkMap:n,leafCutout:o,domes:a,sun:i,shadow:s,shadowFrag:l,tree:h,time:u,paint:A,trunk:f,wind:c,sceneSun:m,sceneLive:d}){let{nodes:v,L:p}=e,w=new j(0,1,0),b=i.value.clone().normalize().lerp(new j(.92,.6,-.1).normalize(),.45).normalize(),g=(se,pe)=>{let re=se.clone().normalize(),ie=new j().crossVectors(Math.abs(re.y)<.95?w:new j(1,0,0),re).normalize(),Ce=new j().crossVectors(re,ie),Se=new Map,Be=_e=>Math.floor(_e.dot(ie)/pe)*4096+Math.floor(_e.dot(Ce)/pe);for(let _e of p){let ne=Be(_e.c),ve=_e.c.dot(re),Ae=Se.get(ne);(Ae===void 0||ve>Ae)&&Se.set(ne,ve)}return _e=>{let ne=0,ve=0,Ae=Math.floor(_e.dot(ie)/pe),Qe=Math.floor(_e.dot(Ce)/pe);for(let K=-1;K<=1;K++)for(let fe=-1;fe<=1;fe++){let be=Se.get((Ae+K)*4096+Qe+fe);if(be!==void 0){let Te=K||fe?.5:1;ne+=be*Te,ve+=Te}}return ve?Math.max(0,ne/ve-_e.dot(re)):0}},E=g(b,.35),B=g(new j(.1,1,.05),.45),r=a.map(se=>({c:new j(...se.c),r:new j(...se.r)})),y=se=>{let pe=-1e9,re=w.clone();for(let ie of r){let Ce=se.clone().sub(ie.c).divide(ie.r),Se=1-Ce.length();Se>pe&&(pe=Se,re=Ce.divide(ie.r).normalize())}return re},x=se=>Object.assign(se.uniforms,{uSunG:{value:b},uTrunkSway:h.uTrunk,uTreeBase:h.uBase,uTreeHeight:h.uHeight,uGTime:u,uWindDir:{value:c.dir},uWindAdv:{get value(){return c.adv}},uRock:h.uFlutter,uPaintV:{value:A.tex},uPaintBox:{value:A.box},uShMatrix:s.matrix,uShMap:s.map,uShSize:s.size,uShOn:s.on,uShLite:s.lite}),I=[],S=[],R=[],k=[],M=[],_=[],C=[],Q=[],T=[];p.forEach((se,pe)=>{let re=new j().crossVectors(se.n,se.t).normalize(),ie=se.s*.4,Ce=se.s*.55,Se=Math.exp(-.5*E(se.c)),Be=Math.exp(-.42*B(se.c)),_e=y(se.c),ne=v[se.k].p,ve=Rd(se.k),Ae=se.cell%4/4,Qe=(se.cell/4|0)/4,K=.01,fe=pe*4;for(let[be,Te,Re,nt]of[[-1,-.15,0,0],[1,-.15,1,0],[1,1.85,1,1],[-1,1.85,0,1]])I.push(se.c.x+re.x*be*ie+se.t.x*Te*Ce,se.c.y+re.y*be*ie+se.t.y*Te*Ce,se.c.z+re.z*be*ie+se.t.z*Te*Ce),S.push(Ae+K+Re*(.25-2*K),Qe+K+(1-nt)*(.25-2*K)),R.push(Se,Be),k.push(se.c.x,se.c.y,se.c.z),M.push(se.seed),_.push(se.n.x,se.n.y,se.n.z),C.push(_e.x,_e.y,_e.z),Q.push(ne.x,ne.y,ne.z,ve);T.push(fe,fe+1,fe+2,fe,fe+2,fe+3)});let L=new ot;L.setAttribute("position",new De(I,3)),L.setAttribute("uv",new De(S,2)),L.setAttribute("aLight",new De(R,2)),L.setAttribute("aLeaf",new De(k,3)),L.setAttribute("aSeed",new De(M,1)),L.setAttribute("aLeafN",new De(_,3)),L.setAttribute("aHull",new De(C,3)),L.setAttribute("aClus",new De(Q,4)),L.setIndex(T),L.computeBoundingSphere();let F=new ft({map:t,alphaTest:.5,side:ct});F.onBeforeCompile=se=>{x(se),se.vertexShader=`attribute vec2 aLight; attribute vec3 aLeaf; attribute float aSeed; attribute vec3 aLeafN; attribute vec3 aHull; attribute vec4 aClus;
      uniform vec3 uSunG; uniform mat4 uShMatrix; uniform sampler2D uPaintV; uniform vec4 uPaintBox;
      varying vec4 vShCoord; varying float vLit, vSky, vGlow, vUnder, vSeed, vPaint, vPW, vClus, vFar;
${Ic}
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
      #include <opaque_fragment>`)},F.customProgramCacheKey=()=>"grown-leaves-2";let D=new Ie(L,F);D.name="GrownLeaves",D.castShadow=!0,D.renderOrder=1;let z=(se,pe)=>{let re=new Or({depthPacking:Ur});return re.onBeforeCompile=ie=>{x(ie),ie.vertexShader=se(ie.vertexShader)},re.customProgramCacheKey=()=>pe,re};D.customDepthMaterial=z(se=>`attribute vec3 aLeaf; attribute float aSeed; attribute vec4 aClus;
${Ic}
`+se.replace("#include <project_vertex>",`
      { float h = clamp((aLeaf.y - uTreeBase) / max(uTreeHeight, 1.0), 0.0, 1.0);
        vec3 rel = transformed - aLeaf; float f = .10 * sin(uGTime * 3.1 + aSeed * 37.) * h;
        vec3 q = aLeaf + rel + vec3(0., f * rel.x, f * rel.z * .5);
        q = aClus.xyz + rockAbout(q - aClus.xyz, aClus.xyz, aClus.w);
        transformed = q + trunkShift(aLeaf.y); }
      #include <project_vertex>`),"grown-leaves-depth-v2");let P=[],W=[],H=[],N=[],G=[],U=[],q=[],V=[],O=new Float32Array(v.length);for(let se=1;se<v.length;se++)O[se]=O[v[se].parent]+v[se].p.distanceTo(v[v[se].parent].p);let Y=f.uv.v0+f.uv.dv*(v[0].p.y-f.cutY),te=f.uv.dv,ee=f.uv.u0+.5,ae=new Int32Array(v.length).fill(-1);for(let se=e.hangFrom;se<v.length;se++){let pe=se;for(;pe>=e.hangFrom;)pe=v[pe].parent;ae[se]=pe}let oe=(se,pe)=>[Math.exp(-.5*E(se)),Math.exp(-.42*B(se)),pe],Z=(se,pe,re,ie,Ce,Se,Be)=>{let[_e,ne]=oe(se,re);for(let ve=0;ve<=ie;ve++){let Ae=ve/ie*Math.PI*2,Qe=[0,1,2].map(K=>pe.u[K]*Math.cos(Ae)+pe.w[K]*Math.sin(Ae));Be.push(P.length/3),P.push(se.x+Qe[0]*re,se.y+Qe[1]*re,se.z+Qe[2]*re),W.push(...Qe),H.push(ee+Cd*ve/ie,Ce),N.push(ee+Cd*ve/ie,Ce),G.push(0),U.push(_e,ne,re),q.push(...Se)}};for(let se=1;se<v.length;se++){let pe=v[se],re=pe.parent,ie=v[re];if(pe.p.distanceTo(ie.p)<1e-4)continue;let Ce=Z3(v,re,se),Se=Math.max(Ce,pe.r),Be=Se>.15?16:Se>.08?12:Se>.03?6:4,_e=[],ne=[],ve=ae[se]>=0?[v[ae[se]].p.x,v[ae[se]].p.y,v[ae[se]].p.z,Rd(ae[se])]:[0,0,0,0];Z(ie.p,Qd(v,re,se,0),Ce,Be,Y+te*O[re],ve,_e),Z(pe.p,Qd(v,re,se,1),pe.kids.length?pe.r:pe.r*.12,Be,Y+te*O[se],ve,ne);for(let Ae=0;Ae<Be;Ae++)V.push(_e[Ae],ne[Ae],_e[Ae+1],_e[Ae+1],ne[Ae],ne[Ae+1])}let $=e.junction,me=P.length/3;if($){let se=new j;for(let pe=0;pe<$.count;pe++){se.fromArray($.P,pe*3);let[re,ie]=oe(se,.25);P.push($.P[pe*3],$.P[pe*3+1],$.P[pe*3+2]),W.push($.N[pe*3],$.N[pe*3+1],$.N[pe*3+2]),H.push($.UV[pe*2],$.UV[pe*2+1]),N.push($.UV2[pe*2],$.UV2[pe*2+1]),G.push($.W[pe]),U.push(re,ie,.25),q.push(0,0,0,0)}for(let pe of $.I)V.push(me+pe)}let he=new ot;he.setAttribute("position",new De(P,3)),he.setAttribute("normal",new De(W,3)),he.setAttribute("uv",new De(H,2)),he.setAttribute("aUv2",new De(N,2)),he.setAttribute("aBlend",new De(G,1)),he.setAttribute("aLight",new De(U,3)),he.setAttribute("aRock",new De(q,4)),he.setIndex(V),he.computeBoundingSphere();let ue=new ft({map:n||Object.assign(new Ko(new Uint8Array([140,110,80,255]),1,1),{needsUpdate:!0})});ue.onBeforeCompile=se=>{x(se),Object.assign(se.uniforms,{uSceneSun:m,uSceneLive:d,uForkY:{value:v[0].p.y}}),se.vertexShader=`attribute vec3 aLight; attribute vec2 aUv2; attribute float aBlend; attribute vec4 aRock; uniform mat4 uShMatrix;
      varying vec4 vShCoord; varying float vSunB, vSkyB, vBlend, vGirth; varying vec3 vNB, vWB; varying vec2 vUv2;
${Ic}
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
      #include <opaque_fragment>`)},ue.customProgramCacheKey=()=>"grown-bark-2";let ge=new Ie(he,ue);ge.name="GrownBark",ge.castShadow=!0,ge.customDepthMaterial=z(se=>`attribute vec4 aRock;
${Ic}
`+se.replace("#include <project_vertex>",`
      { vec3 P0 = transformed;
        if (aRock.w > 0.) transformed = aRock.xyz + rockAbout(transformed - aRock.xyz, aRock.xyz, aRock.w);
        transformed += trunkShift(P0.y); }
      #include <project_vertex>`),"grown-bark-depth-v2");let le=new jt(.27,.42,1,10,1,!0),[Me,ze]=[new j(...f.base),v[0].p],ke=new Ie(le,new ft({colorWrite:!1,depthWrite:!1}));ke.position.copy(Me).lerp(ze,.5),ke.scale.set(1,Me.distanceTo(ze),1),ke.quaternion.setFromUnitVectors(w,ze.clone().sub(Me).normalize()),ke.castShadow=!0,ke.name="GrownTrunkShadow";for(let se of[ge,D,ke])se.userData.shadowDynamic=!0;return console.info(`tree: grown, ${v.length} nodes (${v.length-e.hangFrom} hanging), ${p.length} leaves, ${V.length/3} bark triangles (${$?$.I.length/3:0} the fork's)`),[ge,D,ke]}var ev=843534932,tv=80,ov=20,nv=18,rv=18;function Td(e){let t=new DataView(e);if(t.getUint32(0,!0)!==ev)throw new Error("tree-grown.bin: not a grown tree (TRG2)");let n=t.getUint32(4,!0),o=t.getUint32(8,!0),a=[0,1,2].map(m=>t.getFloat32(12+m*4,!0)),i=m=>t.getFloat32(40+m*4,!0),s=t.getUint32(32,!0),l=t.getUint32(36,!0),h={cutY:t.getFloat32(24,!0),hangFrom:t.getUint32(28,!0),run:{u0:i(0),v0:i(1),dv:i(2)},treeBox:[[i(3),i(4),i(5)],[i(6),i(7),i(8)]],nodes:[],L:[],junction:null},{nodes:u,L:A}=h,f=tv;for(let m=0;m<n;m++,f+=ov){let d={p:new j(t.getFloat32(f,!0),t.getFloat32(f+4,!0),t.getFloat32(f+8,!0)),r:t.getFloat32(f+12,!0),parent:t.getInt32(f+16,!0),kids:[]};u.push(d),d.parent>=0&&u[d.parent].kids.push(m)}let c=m=>t.getInt8(f+m)/127;for(let m=0;m<o;m++,f+=nv)A.push({c:new j(a[0]+t.getInt16(f,!0)/1e3,a[1]+t.getInt16(f+2,!0)/1e3,a[2]+t.getInt16(f+4,!0)/1e3),n:new j(c(6),c(7),c(8)).normalize(),t:new j(c(9),c(10),c(11)).normalize(),s:.1+t.getUint8(f+12)/255*.4,cell:t.getUint8(f+13),seed:t.getUint8(f+14)/255,k:t.getUint16(f+16,!0)});if(s){let m=h.junction={count:s,P:new Float32Array(s*3),N:new Float32Array(s*3),UV:new Float32Array(s*2),UV2:new Float32Array(s*2),W:new Float32Array(s),I:new Uint16Array(l)};for(let d=0;d<s;d++,f+=rv){for(let v=0;v<3;v++)m.P[d*3+v]=a[v]+t.getInt16(f+v*2,!0)/1e3,m.N[d*3+v]=t.getInt8(f+6+v)/127;m.W[d]=t.getUint8(f+9)/255;for(let v=0;v<2;v++)m.UV[d*2+v]=t.getInt16(f+10+v*2,!0)/2048,m.UV2[d*2+v]=t.getInt16(f+14+v*2,!0)/2048}for(let d=0;d<l;d++,f+=2)m.I[d]=t.getUint16(f,!0)}return h.origin=a,h}var ca={x0:21.507,x1:37.507000000000005,y0:3.114,y1:21.114,trunk_base_world:[29.507,1.114,-3.097],painted_crown_extent_m:{dx:[-3.4000000000000004,6.9],dy:[4.3,15.2]},reference_trunk_base_px:[3013,1060],px_per_m:30.624,note:"V223: keep-probability of a leaf by its drawn (x, y) in the world; the painting crown relative to its own trunk base, placed on ours (scripts/crown_mask.py)"};var Dd=`
float sideDab(vec2 p, vec2 size, float lo, float px) {
  vec2 s = vec2(.80 * p.x - .60 * p.y, .80 * p.y + .60 * p.x) + .16 * (hwNoise(p * 2.3) - .5); float n = hwNoise(s / size), hair = hwNoise(s * vec2(3.1, 24.));
  float soft = .075 + .5 * min(px, .3); return smoothstep(lo - soft, lo + soft, n + .07 * (hair - .5)) * (.78 + .22 * hair);
}
float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.55, 1.75)) / vec2(1.75, 1.90); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float broad = sideDab(p + 3.7, vec2(.80, .60), .83 - .36 * heap, px), small = sideDab(p + 11.3, vec2(.42, .33), .90 - .30 * heap, px), loose = sideDab(p + 29.1, vec2(.56, .42), .92, px);
  return max(max(broad * .85, small), loose * .70) * smoothstep(.10, .45, p.y);
}
`;var sv=oo.has("house"),zd={front:4.24,rear:4.28};function _d(e,t,n,o,a,i,s){let l=u=>new t.Color(...u.map(A=>A/255)).convertSRGBToLinear(),h={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:l(n.lit_srgb)},uFrontLit:{value:l(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:l(n.shade_srgb)},uRearShade:{value:l(n.rear_shade_srgb)},uPlasterMedian:{value:l(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:l([127,128,110])},uPlasterSun:o,uPlasterLive:s,uLimeTile:Qn.lime,uShMatrix:a.matrix,uShMap:a.map,uShSize:a.size,uShOn:a.on,uShLite:a.lite,uHwOpen:An.rect,uHwOpenWall:An.wall,uHwOpenKind:An.kind};e.onBeforeCompile=u=>{Object.assign(u.uniforms,h),u.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
      if(run>0.) paint.rgb=mix(paint.rgb,mix(texture2D(map,vMapUv,6.+2.5*uGablePaint).rgb,paint.rgb,.20),run);
      diffuseColor*=paint;
      #endif`),u.fragmentShader=`
      vec4 plasterPaint(sampler2D pigmentMap,vec2 uv){


        return texture2D(pigmentMap,uv);
      }
      uniform mat4 uShMatrix; vec4 plasterSh;
      uniform vec3 uPlasterCenter,uFrontLit,uPlasterLit,uPlasterShade,uRearShade,uPlasterMedian,uPlasterSun;
      uniform float uPlasterLive,uSideTextureStrength,uGablePaint; uniform vec3 uGableMedian; varying float vQuietSide; uniform vec4 uWearBounds; varying vec3 vPlasterWorld,vPlasterNormal,vPlasterLocal; varying float vWallAxis;
`+Fi+ra+$u+ns+Dd+i.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+u.fragmentShader.replace("#include <opaque_fragment>",`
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

      ${Zu}
      outgoingLight+=porchLight(vec3(q.x,vPlasterLocal.z,-vPlasterLocal.y),vec3(0.,0.,-1.),1./gl_FragCoord.w)*(behind*(1.-wall)*(1.-.8*light))*vec3(.60,.54,.46)*mix(vec3(1.),pigment,.5);


      { vec4 B=uWearBounds; vec2 span=B.zw-B.xy; float west=step(q.x,.5*(B.x+B.z));


        vec2 mid_=.5*(B.xy+B.zw), walk=q, in_=max(vec2(0.),vec2(.30)-(.5*span-abs(q-mid_)));
        if(min(in_.x,in_.y)>0.){ vec2 turned=.60*atan(in_,in_.yx)/1.570796; walk+=sign(q-mid_)*(wall>.5?vec2(0.,turned.y-in_.y):vec2(turned.x-in_.x,0.)); }
        float round_=wall>.5?mix(walk.y-B.y,span.y+span.x+B.w-walk.y,west):mix(walk.x-B.z,span.y+B.z-walk.x,behind);
        round_*=43.2/(2.*(span.x+span.y));
        vec2 rake=vec2(dot(key,vec3(n.z,0.,-n.x)),key.y);
        outgoingLight*=limeRelief(vec2(round_,vPlasterLocal.z),rake,light); }

      if(wall>.5){ float eyeFar=1./gl_FragCoord.w, lake=smoothstep(34.,100.,eyeFar), own=1.-.9*meld; vec2 side_=vec2(q.y-uWearBounds.y+(q.x>.5*(uWearBounds.x+uWearBounds.z)?17.:0.),vPlasterLocal.z);
        float dab=sideDabs(side_,max(fwidth(side_.x),fwidth(side_.y)));
        outgoingLight*=mix(vec3(1.),mix(vec3(.80,.82,.77),vec3(1.),lake),own);
        outgoingLight*=mix(vec3(1.),mix(vec3(1.17,1.19,1.25),vec3(1.46,1.53,2.00),lake),dab*own); }

      outgoingLight*=mix(vec3(1.),vec3(.88,.825,.75),around*(1.-wall)*yard);


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z));
      ${sv?`{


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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var iv={z:.958,top:4.55},cv={z:.99,top:4.538};function Ld({v:e,tri:t,rod:n,grain:o,mark:a}){let i=Kn[0],s=(i.x[0]+i.x[1])/2,l=9794382,h=7096885,u=5850422,A=12161886,f=(p,w,b,g,E)=>{t(p,w,b,E),t(p,b,g,E)};function c(p,w,b,g,E,B,r,y,x,I,S=!1){let R=_=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([C,Q])=>{let T=C*E/2,L=Q*B/2,F=p(w+T,b+L,g+_);return F.uv=S?[L+b,T+w+_,.8]:[T+w,L+b+_,.8],F}),k=R(0),M=R(r);o(_=>_.uv),f(...M,y),f(...k.slice().reverse(),x);for(let _=0;_<4;_++){let C=(_+1)%4;f(k[_],k[C],M[C],M[_],_===2?I:x)}o(null)}function m(p,w){let b=-6.91+.558*w,g=4.218,E=.683*w,B=(k,M=0)=>{let _=.043-M;return[p(b-_,g+M,k),p(b+_,g+M,k),p(b+_,g+.144,k),p(b-_,g+.144,k)]},r=B(.01),y=B(.244),x=B(.25,.005);for(let k of[0,1,3]){let M=(k+1)%4;o(_=>[_.z+E,(k?_.y:_.x)+.59*E,.8]),f(r[k],r[M],y[M],y[k],h),f(y[k],y[M],x[M],x[k],l)}let I=.33*Math.sin(w*2.64);o(k=>{let M=k.x-s-b,_=M/.038+I;return[E+1.6*M,.37*E+.87*(k.y-g)-.016*_*_,.9]});let S=x[0],R=x[3];for(let k=1;k<=4;k++){let M=x[0].clone().lerp(x[1],k/4),_=x[3].clone().lerp(x[2],k/4);f(S,M,_,R,l),S=M,R=_}o(null)}function d(){let p=(r,y,x)=>e(s+r,y,i.hinge[1]+x),b={x:s+-1.11,z:i.hinge[1]+.235,plate:a()};c(p,-1.11,1.58,.031,.094,.224,.052,u,4470061,A),b.arm=a(),n(p(-1.11,1.65,.054),p(-1.11,1.7,.235),.015,u),n(p(-1.11,1.7,.235),p(-1.11,1.636,.235),.012,A);let g=(r,y,x)=>p(-1.11+x*Math.cos(r*Math.PI/3),y,.235+x*Math.sin(r*Math.PI/3)),E=[[1.274,.005],[1.315,.083],[1.335,.094],[1.55,.115],[1.568,.141],[1.636,.034],[1.656,.023]];function B(r,y){for(let x=r;x<y;x++){let[I,S]=E[x],[R,k]=E[x+1];for(let M=0;M<6;M++)f(g(M,I,S),g(M,R,k),g(M+1,R,k),g(M+1,I,S),[u,A,M%2?16764800:16770722,u,7823428,A][x])}}b.hood=a(),B(3,6),b.glass=a(),B(2,3),b.cage=a();for(let r=0;r<6;r++)n(g(r,1.33,.095),g(r,1.556,.122),.007,u);b.foot=a(),B(0,2),b.end=a();for(let r=0;r<23;r++)m(p,r);return v(e,iv),b}function v(p,{z:w,top:b}){let g=-5.355,E=0;for(;g<8.285;){let B=Math.min(.36+.13*(.5+.5*Math.sin(E*2.39)),8.285-g),r=b+.006*Math.sin(E*1.73),y=.004*Math.sin(E*3.1+.6);c(p,g+B/2,(r+b-.08)/2,w-.03+y,B+.001,r-b+.08,.03,[10324588,10982517,9732452][E%3],8219731,11574396),g+=B,E++}c(p,1.465,b-.041,w-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:d,rear:()=>v((p,w,b)=>e(2.93-p,w,-7.025-b),cv)}}function Fd(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),a=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>a&&o>4.3&&e.setY(t,a)}}var nr={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},As={v:.508,height:.056,run:.42};function Hd(e){let{position:t,uv:n}=e.attributes,o=e.index,a=new Set,i=new Set;for(let l=0;l<o.count;l+=3){let h=[o.getX(l),o.getX(l+1),o.getX(l+2)],u=h.every(A=>(t.getX(A)<-4.95||t.getX(A)>7.87)&&t.getY(A)>4.3&&n.getY(A)>.74&&n.getY(A)<.775);h.forEach(A=>(u?a:i).add(A))}let s=0;for(let l of a)if(!i.has(l)){let h=t.getX(l),u=t.getY(l),A=t.getZ(l),f=u+.8167*Math.abs(A+3.5125)-8.057,c=Math.min(1,Math.max(0,h<0?-4.98-h:h-7.91)/.4);n.setXY(l,A*As.run,As.v+As.height*Math.min(1,Math.max(0,c>.9?.5+f*3.2:c*.5))),s++}return{count:s,shared:a.size-s}}function Nd(e){let{position:t,uv:n}=e.attributes,o=e.index,a=c=>{let m=t.getX(c),d=t.getY(c),v=t.getZ(c);return(m<nr.x[0]||m>nr.x[1])&&d>nr.y[0]&&d<nr.y[1]&&v>nr.z[0]&&v<nr.z[1]},i=c=>t.getX(c)>7.89&&t.getY(c)>.004&&t.getY(c)<.09&&t.getZ(c)>-5.85&&t.getZ(c)<-4.57,s=c=>t.getX(c)>7.88&&t.getX(c)<7.915&&t.getZ(c)>.705&&t.getZ(c)<.74&&t.getY(c)>3.9&&t.getY(c)<4.74,l=new Set,h=new Set,u=0,A=0;for(let c=0;c<o.count;c+=3){let m=[o.getX(c),o.getX(c+1),o.getX(c+2)];if(m.every(i)){for(let v=1;v<3;v++)o.setX(c+v,m[0]);u++}if(m.every(s)){for(let v=1;v<3;v++)o.setX(c+v,m[0]);A++}let d=m.every(a)?l:h;m.forEach(v=>d.add(v))}let f=0;for(let c of l)if(!h.has(c)){let m=t.getX(c),d=t.getY(c),v=t.getZ(c);n.setXY(c,(m+v)*As.run,As.v+As.height*(d-nr.y[0])/(nr.y[1]-nr.y[0])),f++}return{count:f,shared:l.size-f,planks:u,ribbons:A}}function Pd(e,t,n,o,a,i=[]){let s=(r,y,x)=>new e.Vector3(r,y,x),l=[],h=[],u=[],A=[],f=null,c,m=null;function d(r,y,x,I){let S=new e.Color(I),R=l.length/3;m?.all&&m.push(R,R+1,R+2);for(let k of[r,y,x]){k.formNormal&&A.push([l.length/3,k.formNormal]),l.push(k.x,k.y,k.z);let M=k.formTint||S;h.push(M.r,M.g,M.b),f?u.push(...f(k)):u.push(0,0,0)}}function v(r,y,x,I){let S=y.clone().sub(r).normalize(),R=S.clone().cross(Math.abs(S.z)<.9?s(0,0,1):s(0,1,0)).normalize(),k=S.clone().cross(R),M=_=>R.clone().multiplyScalar(x*Math.cos(_*Math.PI/3)).addScaledVector(k,x*Math.sin(_*Math.PI/3));for(let _=0;_<6;_++){let C=M(_),Q=M(_+1),T=r.clone().add(C),L=y.clone().add(C),F=r.clone().add(Q),D=y.clone().add(Q);d(T,F,L,I),d(F,D,L,I),d(y,L,D,I)}}function p(r,y){let x=new e.BufferGeometry;x.setAttribute("position",new e.Float32BufferAttribute(l,3)),x.setAttribute("color",new e.Float32BufferAttribute(h,3)),x.computeVertexNormals(),x.computeBoundingBox(),x.computeBoundingSphere();for(let[R,k]of A)x.attributes.normal.setXYZ(R,k.x,k.y,k.z);A.length=0;let I=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});if(r===a&&(x.setAttribute("mill",new e.Float32BufferAttribute(u,3)),I.customProgramCacheKey=()=>"painted-sills",I.onBeforeCompile=R=>{R.uniforms.uTimber=Co(),R.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+R.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),R.fragmentShader=Yo+`varying vec3 vMill;
`+R.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          ${c?"if(vLantern.w<.5) ":""}diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)}),r!==a&&(I.userData.glints=!0),n(I),r===a&&c&&dc(I,c,!0),r!==a){let R=I.onBeforeCompile,k=I.customProgramCacheKey.bind(I);I.onBeforeCompile=(M,_)=>{R(M,_),M.fragmentShader=M.fragmentShader.replace("#include <opaque_fragment>",`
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
          #include <opaque_fragment>`)},I.customProgramCacheKey=()=>k()+"-lever-catch"}let S=new e.Mesh(x,I);return S.name=y,S.userData.doorHardware=r!==a,S.userData.houseWarp=!0,S.userData.keepPainted=!0,S.receiveShadow=!0,r.add(S),m&&(S.userData.broad=m),m=null,l.length=h.length=u.length=0,S}for(let[r,y]of[o,t].entries()){if(!y)continue;let x=Kn[r],I=x.x[1]-x.x[0],S=x.y[1]-x.y[0];m=[];let R=(k,M,_)=>s(x.x[0]+I*k,x.y[1]-S*M,_);for(let k of[!1,!0]){let D=function(W,H){let N,G=[];W.forEach(([q,V,O,Y,te],ee)=>{let ae=W[Math.max(0,ee-1)],oe=W[Math.min(W.length-1,ee+1)],Z=Math.atan2(ae[0]-oe[0],oe[2]-ae[2]),$=s(oe[0]-ae[0],oe[1]-ae[1],M*(oe[2]-ae[2])),me=(oe[3]-ae[3])/Math.max(1e-4,$.length());$.normalize();let he=[],ue=k?12947025:12883546;function ge(le){let Me=Math.max(0,Math.cos(le-1.07));return new e.Color(ue).multiplyScalar(te*(.6+.31*Math.sin(le)+.66*Me**16+.26*Math.cos(3*le+.5)**8))}for(let le=0;le<H;le++){let Me=le*2*Math.PI/H,ze=Y*Math.cos(Me),ke=Y*Math.sin(Me),se=s(L.x+q+ze*Math.cos(Z),L.y+V+ke,_+M*(O+ze*Math.sin(Z)));if(ee>=9){let pe=s(Math.cos(Me)*Math.cos(Z),Math.sin(Me),M*Math.cos(Me)*Math.sin(Z));se.formNormal=pe.addScaledVector($,-pe.dot($)-me).normalize(),se.formTint=ge(Me)}he.push(se)}if(G.push([]),N)for(let le=0;le<H;le++){let Me=l.length/3;ee===1&&(G[0][le]=Me),G[ee][le]=Me+1;let ze=(le+1)%H,ke=ee>9?ue:ge((le+.5)*2*Math.PI/H);Y>0&&d(N[le],he[le],he[ze],ke),d(N[le],he[ze],N[ze],ke)}N=he});let U=[1,9,13,15,17,20,W.length-1];for(let q=1;q<U.length;q++)for(let V=0;V<H;V+=6){let O=G[U[q-1]],Y=G[U[q]],te=(V+6)%H;m.push(O[V],Y[V],Y[te],O[V],Y[te],O[te])}},M=k?-x.side:x.side,_=k?x.inner:x.hinge[1],C=(W,H,N)=>R(W,H,_+M*N),Q=k?9856308:10975296,T=k?4599331:6899249,L=C(.823,.454,0),F=(W,H,N)=>{let[G,U]=[[-1,-.81],[-.68,-1],[.68,-1],[1,-.81],[1,.81],[.68,1],[-.68,1],[-1,.81]][W%8];return s(L.x+G*(.023-H),L.y+U*(.074-H)-.009,_+M*N)};m.all=!0;for(let W=0;W<8;W++){let H=F(W,0,.001),N=F(W+1,0,.001),G=F(W,.003,.005),U=F(W+1,.003,.005);d(H,N,G,Q),d(G,N,U,W<3?T:Q),d(G,U,C(.823,.454,.005),T)}m.all=!1,D([[0,0,0,.032,.32],[0,0,.006,.032,.37],[0,0,.009,.029,1.24],[0,0,.01,.026,.57],[0,0,.012,.025,1.15],[0,0,.014,.019,.68],[0,0,.017,.016,.45],[0,0,.021,.017,1.16],[0,0,.023,.013,.69],[0,0,.046,.012,.74],[-.003,0,.054,.012,.86],[-.009,.001,.061,.012,1],[-.018,.002,.064,.011,.87],[-.026,.003,.065,.013,1.22],[-.029,.003,.065,.013,.59],[-.034,.003,.065,.011,.86],[-.06,.001,.065,.012,1.08],[-.088,-.005,.065,.014,1],[-.106,-.007,.064,.014,.91],[-.117,-.006,.061,.013,.79],[-.124,-.004,.056,.011,1.1],[-.128,-.003,.05,.008,.79],[-.129,-.003,.046,0,.47]],24);for(let W of[.454-.052/S,.454+.069/S])v(C(.823,W,0),C(.823,W,.008),.005,Q),v(C(.82,W-6e-4,.0082),C(.826,W+6e-4,.0082),72e-5,T);let z=.454+.044/S;v(C(.823,z,.005),C(.823,z,.006),.0058,2431252),d(C(.823,z,.006),C(.818,z+.007,.006),C(.828,z+.007,.006),2431252),m.all=!0;let P=[C(.5,.151,.009),C(.555,.198,.009),C(.5,.245,.009),C(.445,.198,.009)];for(let W=0;W<4;W++)v(P[W],P[(W+1)%4],.008,W<2?T:Q);m.all=!1}m.all=!0;for(let k of[.17,.83]){let M=(C,Q,T)=>R(C,k+Q/S,x.hinge[1]+x.side*T),_=[[.011,-.034],[.083,-.034],[.235,-.014],[.253,-.024],[.284,0],[.253,.024],[.235,.014],[.083,.034],[.011,.034]];for(let C=0;C<_.length;C++){let Q=_[C],T=_[(C+1)%_.length];d(M(.063,0,.017),M(...Q,.014),M(...T,.014),C<4?6047028:5455405),d(M(...Q,0),M(...T,0),M(...T,.014),3155234),d(M(...Q,0),M(...T,.014),M(...Q,.014),C<4?9729101:3155234)}m.all=!1;for(let C of[.061,.137,.25]){v(M(C,0,.014),M(C,0,.019),.011,5322530),v(M(C,0,.019),M(C,0,.023),.009,11700563),v(M(C,0,.023),M(C,0,.024),.0068,14858102);let Q=.0028*Math.sin(38*C);v(M(C-.004,-Q,.0241),M(C+.004,Q,.0241),96e-5,5255716)}m.all=!0,v(M(.018,-.059,.016),M(.018,.059,.016),.015,4469796)}p(y,x.id+"_lever")}let w=r=>{let y=r.geometry.boundingBox;return y.max.x-y.min.x<y.max.z-y.min.z?"gable":y.min.z>-3.52?"front":"rear"},b=0;function g(r,y,x,{door:I,pair:S,wall:R,underEave:k,sunk:M=0}){let _=y/2,C=x/2,Q=I?.092:.066,T=[4601385,11045210,7760717,11835493,5589042];function L(P,W,H,N,G,U,q,V=T){let O=G/2,Y=Math.min(.011,O*.42),te=[[-O,U],[-O,q-Y],[-O+Y,q],[O-Y,q],[O,q-Y],[O,U]],ee=++b*.381;function ae($){return te.map(([me,he])=>{let ue=P?r(W+me,H+$,he):r(W+$,H+me,he);return ue.boardUV=[$+ee,me+he*.46+ee*.37,1],ue})}let oe=ae((P?-1:1)*N/2),Z=ae((P?1:-1)*N/2);f=$=>$.boardUV;for(let $=0;$<5;$++)d(oe[$],oe[$+1],Z[$],V[$]),d(Z[$],oe[$+1],Z[$+1],V[$]),$>0&&$<5&&(d(oe[0],oe[$],oe[$+1],6047541),d(Z[0],Z[$],Z[$+1],7559744));f=null}let F=[3615524,7821113,5325358,8874305,4272676],D=_+(I?.006:-.025),z=2*(D+Q);for(let P of[-1,1]){let W=P*(D+Q/2);L(!0,W,0,x,Q,-.028,.053-M),L(!0,P*(D+.008),0,x,.016,.049,.067,F);for(let H of[C-.072,.082-C])v(r(W,H,.05),r(W,H,.058),.007,5193004)}if(k)R==="front"?(L(!1,0,C+.028,z,.056,-.026,.065),b+=2,L(!1,0,C+.064,z+.056,.022,.008,.094,F)):(b+=3,L(!1,0,C+.069,z+.104,.022,.008,.118,F));else{if(L(!1,0,C+.031,z,.062,-.026,.064),L(!1,0,C+.069,z+.044,.018,-.019,.077,F),L(!1,0,C+.095,z+.106,.034,-.025,I?.16:.108),S&&L(!0,0,0,x,.082,-.012,.063),I||S)return;L(!1,0,C+.117,z+.119,.013,.008,.116,F)}for(let P of[-C*.685,C*.67]){let W=D-.011;v(r(W,P-.042,.071),r(W,P+.042,.071),.012,5784622),v(r(W,P+.028,.071),r(W,P+.043,.071),.013,12095838)}if(R==="front"){L(!1,0,-C-.026,z,.055,-.026,.053);return}L(!1,0,-C-.063,z-.071,.072,-.032,.054,F),L(!1,0,-C-.015,z+.102,.049,-.036,.157),L(!1,0,-C-.047,z+.067,.017,.021,.135,F);for(let P of[-1,1]){let W=P*(_-.053),H=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],N=q=>H.map(([V,O])=>r(W+q*.025,V-C,O)),G=N(-1),U=N(1);for(let q=1;q<G.length;q++)d(G[q-1],U[q-1],G[q],5323305),d(U[q],U[q-1],G[q],6769974),q>1&&(d(G[0],G[q-1],G[q],5654063),d(U[0],U[q-1],U[q],8480330))}}let E=Ld({v:s,tri:d,rod:v,grain:r=>{f=r},mark:()=>l.length/3}),B={};for(let r of[...i].sort((y,x)=>w(y).localeCompare(w(x)))){let T=function(F,D,z,P,W){let H=z*.5,N=[[-P,-.003],[-P,W-.005],[-P*.65,W],[P*.65,W],[P,W-.005],[P,-.003]],G=N.map(([V,O])=>F?Q(D+V,-H,O):Q(-H,D+V,O)),U=N.map(([V,O])=>F?Q(D+V,H,O):Q(H,D+V,O)),q=F?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let V=0;V<5;V++)d(G[V],G[V+1],U[V],q[V]),d(U[V],G[V+1],U[V+1],q[V])},y=w(r),x=B[y]??={start:l.length/3,count:0};if(!x.count&&(y==="front"&&o||y==="rear"&&t)){y==="front"?c=E.porch():E.rear();let F=Kn[y==="front"?0:1];g((D,z,P)=>s((F.x[0]+F.x[1])/2+F.side*D,(F.y[0]+F.y[1])/2+z,F.hinge[1]+F.side*P),F.x[1]-F.x[0],F.y[1]-F.y[0],{door:!0,sunk:y==="rear"?.035:0})}let I=r.geometry.boundingBox,S=I.getCenter(s()),R=I.getSize(s()),k=R.z>R.x,M=k?s(Math.sign(S.x-1.47),0,0):s(0,0,Math.sign(S.z+3.52)),_=s(0,1,0).cross(M),C=Math.max(R.x,R.z),Q=(F,D,z)=>S.clone().addScaledVector(_,F).addScaledVector(M,z).setY(S.y+D);v(Q(-.038,.005,.036),Q(.022,.005,.036),.009,6705206),v(Q(.018,.005,.036),Q(.03,.028,.04),.01,11962696),T(!0,0,.94*R.y,.016*C,.026),T(!1,0,.91*C,.009*R.y,.02);for(let F of[-1,1])T(!0,F*.452*C,.94*R.y,.012*C,.022),T(!1,F*.462*R.y,.92*C,.008*R.y,.023);y==="rear"&&S.y<2.4&&S.x>3?S.x<4.666&&g((F,D,z)=>Q(F-C*.5,D,z),2*C,R.y,{pair:!0}):g(Q,C,R.y,{wall:y,underEave:!k&&S.y>2.4}),x.count=l.length/3-x.start}l.length&&(p(a,"window_beads").userData.sashRanges=B)}var{sin:Js,cos:g0,PI:lv,hypot:Ud,abs:Gd,min:fv,max:Od,floor:Cc}=Math,us=2*lv,ds=[10,-1],Sc={near:320,far:520,last:46},Av=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],Wd=[12890517,11904138,13812648,11117204,12558983,10724766,11776938,11575175],uv=[28,14,7],dv=(e,t,n)=>{let o=fv(1,Od(0,(n-e)/(t-e)));return o*o*(3-2*o)};function hv(e,t){if(Av.some(([a,i,s])=>Ud(e-a,t-i)<s))return 0;let n=e-gt.centre[0],o=t-gt.centre[1];return Gd(n*gt.axis[0]+o*gt.axis[1])<3.4&&Gd(o*gt.axis[0]-n*gt.axis[1])<.95?0:dv(-.42,.55,.62*Js(.41*e+.57*t+1.1)+.38*Js(1.13*t-.74*e+2.3))}function qd(e,t,n=()=>!1,o=!1,a=()=>!1){let i=4580,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,l=[],h=[],u=[],A=[],f=[],c=new Map,m=new lt,d=(y,x)=>Cc(y)*512+Cc(x),v=(y,x,I)=>{for(let S=-1;S<=1;S++)for(let R=-1;R<=1;R++)for(let[k,M,_]of c.get(d(y+S,x+R))||[])if(Ud(y-k,x-M)<.86*(I+_))return!0;return!1},p=0,w=0,b=0;function g(y,x,I){let S=e(y,x);if(S==null||S<t-.055-.3*I||S>t+.075||n(y,x,I)||v(y,x,I))return!1;let R=d(y,x);c.has(R)||c.set(R,[]),c.get(R).push([y,x,I]);let k=I>.14,M=uv[k?0:I>.045?1:2]-(o&&I>.045?k?6:2:0),_=k?o?6:9:I>.045?3:2,C=s()*us,Q=.6+.34*s(),T=I*(k?.36+.3*s():.34+.3*s()),L=[s()*us,s()*us,s()*us],F=[.04+.08*s(),.03+.05*s(),.05*s()],D=(s()-.5)*.7,z=[(s()-.5)*.34,(s()-.5)*.34],P=g0(C),W=Js(C),H=l.length/3,N=m.set(Wd[Cc(s()*Wd.length)]).multiplyScalar(.82+.3*s()).toArray(),G=(p+b)*.618034%1;return a(y,x,I)?(b++,!0):(cc(ic({lobes:L,deep:F,lean:D,off:z,big:k}),M,_,H,(U,q,V)=>{let O=I*U,Y=I*Q*V;l.push(y+P*O-W*Y,S+T*q,x+W*O+P*Y),h.push(...N),u.push(I),A.push(G,q)},f,k?1:.9),p++,I>.14&&w++,!0)}let E=null;for(let y=0;y<us;){let x=g0(y),I=Js(y),S=E===null?12:Od(12,E-3),R=S;for(;R<60;){let F=e(ds[0]+x*R,ds[1]+I*R);if(F==null||F<t)break;S=R,R+=.4}if(R>=60){y+=.02,E=null;continue}for(let F=0;F<7;F++){let D=(S+R)/2,z=e(ds[0]+x*D,ds[1]+I*D);z!=null&&z>=t?S=D:R=D}E=S;let k=ds[0]+x*S,M=ds[1]+I*S,_=hv(k,M),C=.3+.34*s();if(y+=C/S,s()>.72*_)continue;let Q=(F,D)=>[k-I*F+x*D,M+x*F+I*D],T=s();if(_>.3&&T<.12){let F=.15+.19*s()**1.5,D=Q(0,.1+.55*s());if(g(...D,F))for(let z=0;z<3;z++){let P=s()*us,W=.03+.07*s()**2;g(D[0]+g0(P)*(F+W)*1.02,D[1]+Js(P)*(F+W)*1.02,W)}}let L=Cc((o?.5:1)*(1+3.4*_));for(let F=0;F<L;F++)g(...Q((s()-.5)*.9,-.32+1.15*(s()+s())/2),(o?.03:.018)+.1*s()**2.4)}let B=new ot;for(let[y,x,I]of[["position",l,3],["color",h,3],["girth",u,1],["worn",A,2]])B.setAttribute(y,new De(x,I));B.setIndex(f),B.computeVertexNormals();let r=new Ie(B,new ft({vertexColors:!0}));return r.name="shore_stones",r.userData.stones=p,r.userData.boulders=w,mv(r.material,t),r}function mv(e,t){e.customProgramCacheKey=()=>"worn-stones",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn, vWornAt, vWornN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vWorn = vec3(worn, girth); vWornAt = position; vWornN = normal;
      { float away = distance(position, cameraPosition); transformed.y -= (girth * .95 + .03) * smoothstep(${Sc.near}., ${Sc.far}., away * max(1. / girth, ${(Sc.far/Sc.last).toFixed(2)})); }`),n.fragmentShader=`varying vec3 vWorn, vWornAt, vWornN;
`+ts+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = wornStone(vColor.rgb, vWornAt, normalize(vWornN), cameraPosition, vWorn, ${t.toFixed(4)});`)}}function Vd(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let a=new Map,i=[],s=new Int32Array(o.count);for(let g=0;g<o.count;g++){let E=[o.getX(g),o.getY(g),o.getZ(g)],B=E.map(r=>Math.round(r*1e4)).join();a.has(B)||(a.set(B,i.length),i.push(E)),s[g]=a.get(B)}let l=i.length,h=(g,E)=>g<E?g*l+E:E*l+g,u=new Map;for(let g=0;g<n.count;g+=3)for(let E=0;E<3;E++){let B=s[n.getX(g+E)],r=s[n.getX(g+(E+1)%3)];B!==r&&u.set(h(B,r),(u.get(h(B,r))||0)+1)}let A=[...u].filter(([,g])=>g===1).map(([g])=>[Math.floor(g/l),g%l]),f=[...new Set(A.flat())],c=new Map;for(let[g,E]of A){let B=i[g],r=i[E].map((I,S)=>I-B[S]),y=Math.hypot(...r);if(y<2*.004)continue;let x=[];for(let I of f){let S=[i[I][0]-B[0],i[I][1]-B[1],i[I][2]-B[2]],R=(S[0]*r[0]+S[1]*r[1]+S[2]*r[2])/y/y;R*y<.004||(1-R)*y<.004||Math.hypot(S[0]-R*r[0],S[1]-R*r[1],S[2]-R*r[2])<.001&&x.push(I)}x.length&&c.set(h(g,E),x)}if(!c.size)return 0;let m=[],d=[...s],v=[],p=g=>i[d[g]],w=g=>{for(let E=0;E<3;E++){let B=g[E],r=g[(E+1)%3],y=g[(E+2)%3],x=p(B),I=p(r),S=c.get(h(d[B],d[r]))||c.get(g.cut?.[E]);if(!S)continue;let R=I.map((z,P)=>z-x[P]),k=R[0]**2+R[1]**2+R[2]**2,M=z=>((i[z][0]-x[0])*R[0]+(i[z][1]-x[1])*R[1]+(i[z][2]-x[2])*R[2])/k,_=S.map(z=>[M(z),z]).filter(([z])=>z>1e-4&&z<1-1e-4).sort((z,P)=>z[0]-P[0]);if(!_.length)continue;let[C,Q]=_[_.length>>1],T=o.count+m.length,L=g.cut?.[E]??h(d[B],d[r]);m.push([B,r,C]),d.push(Q);let F=[B,T,y],D=[T,r,y];F.cut=[L,void 0,g.cut?.[(E+2)%3]],D.cut=[L,g.cut?.[(E+1)%3],void 0],w(F),w(D);return}v.push(g[0],g[1],g[2])};for(let g=0;g<n.count;g+=3)w([n.getX(g),n.getX(g+1),n.getX(g+2)]);let b=o.count+m.length;for(let[g,E]of Object.entries(e.attributes)){let B=E.itemSize,r=new t(new E.array.constructor(b*B),B,E.normalized);for(let y=0;y<o.count;y++)for(let x=0;x<B;x++)r.setComponent(y,x,E.getComponent(y,x));m.forEach(([y,x,I],S)=>{let R=o.count+S;for(let k=0;k<B;k++)r.setComponent(R,k,g==="position"?i[d[R]][k]:r.getComponent(y,k)*(1-I)+r.getComponent(x,k)*I)}),e.setAttribute(g,r)}return e.setIndex(new t(new(b>65535?Uint32Array:Uint16Array)(v),1)),m.length}function Kd(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,a=Int32Array.from({length:n.count},(A,f)=>f),i=A=>{for(;a[A]!==A;)A=a[A]=a[a[A]];return A};for(let A=0;A<n.count;A++){let f=[n.getX(A),n.getY(A),n.getZ(A)].map(c=>Math.round(c*1e3)).join();o.has(f)?a[i(A)]=i(o.get(f)):o.set(f,A)}for(let A=0;A<t.count;A+=3){let f=i(t.getX(A));a[i(t.getX(A+1))]=f,a[i(t.getX(A+2))]=f}let s=new Map;for(let A=0;A<t.count;A+=3){let f=i(t.getX(A)),c=s.get(f)||s.set(f,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(f);c.n++;for(let m=0;m<3;m++){let d=t.getX(A+m);[n.getX(d),n.getY(d),n.getZ(d)].forEach((v,p)=>{c.lo[p]=Math.min(c.lo[p],v),c.hi[p]=Math.max(c.hi[p],v)})}}let l=A=>{let f=s.get(A),[c,m,d]=f.hi.map((v,p)=>v-f.lo[p]);return f.n<=24&&c<.4&&d<.4&&c>.1&&d>.1&&m>4},h=[];for(let A=0;A<t.count;A+=3)l(i(t.getX(A)))||h.push(t.getX(A),t.getX(A+1),t.getX(A+2));let u=(t.count-h.length)/3;return u&&e.setIndex(new t.constructor(new t.array.constructor(h),1)),u}var Yd={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var v0={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var Mc={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var kr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var ye={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_",treeTable:"WEB_tree_table_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};function x0(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),jd(e)}function jd(e){return(e.parent?e.parent.matrixWorld.clone().invert():new tt).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new pt().setFromObject(e)}async function Jd(e,t){let n=e.geometry,{position:o,normal:a,tangent:i}=n.attributes;if(!o||Object.keys(n.morphAttributes).length)return x0(e);e.updateWorldMatrix(!0,!1);let s=e.matrixWorld,l=new yr().getNormalMatrix(s),h=new j,u=new pt;for(let A=0;A<o.count;A++)A%8192||await t(),h.fromBufferAttribute(o,A).applyMatrix4(s),o.setXYZ(A,h.x,h.y,h.z),u.expandByPoint(h.fromBufferAttribute(o,A));o.needsUpdate=!0;for(let A of[a,i])if(A){for(let f=0;f<A.count;f++)f%8192||await t(),h.fromBufferAttribute(A,f),A===a?h.applyNormalMatrix(l):h.transformDirection(s),A.setXYZ(f,h.x,h.y,h.z);A.needsUpdate=!0}return n.boundingBox=u,n.boundingSphere=u.getBoundingSphere(new Ut),jd(e)}var Qc=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Xd=[],$d=e=>{Xd.push(e)},ro=e=>{for(let t of Xd)t(e);Qc&&window.parent.postMessage({isola:"v1",...e},location.origin)},wv={opening:!1};function Zd(e,t,n){return new Promise(o=>{let a=null,i=!1,s=()=>{clearTimeout(l),removeEventListener("message",h),o(a)},l=setTimeout(()=>{i||s()},2500);function h(u){u.origin!==location.origin||!u.data||(u.data.isola==="ack"?(i=!0,wv.opening=!!u.data.opening):u.data.isola==="go"&&(u.data.world instanceof Blob&&(a=u.data.world),s()))}addEventListener("message",h),ro({type:"hello",glb:e,build:t,bytes:n})})}function eh(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let a=Array.from({length:32},()=>new j),i=new Uint8Array(32),s=new j,l=new Ne(new Float32Array(o.count*3),3);for(let d=0;d<o.count;d++){let v=Math.round(31*o.getX(d));if(v<0||v>31)return null;o.getY(d)<.99&&(a[v].add(s.fromBufferAttribute(n,d).applyMatrix4(e.matrixWorld)),i[v]++)}if(i.some(d=>d!==8))return null;let h=new j(.006,0,.06),u=new Float32Array(32),A=new j,f=0,c=0,m=0;for(let d=0;d<a.length;d++){let v=Math.max(0,(d-2)/29),p=4*v*(1-v);a[d].multiplyScalar(1/i[d]).addScaledVector(h,Rt.smoothstep(v,.9,1)),d&&(s.subVectors(a[d],a[d-1]),u[d]=u[d-1]+s.length(),s.normalize(),A.addScaledVector(s,v-c),f+=s.y*(p-m)),c=v,m=p}if(Math.abs(f)<.01)return null;for(let d=0;d<o.count;d++){let v=Math.round(31*o.getX(d));l.setXYZ(d,Math.max(0,(v-2)/29),u[v],o.getY(d))}return t.setAttribute("cord",l),{eye:a[2],sag:A.divideScalar(f),tie:h}}var th=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,oh=`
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
`;var{sin:hs,cos:Rc,PI:Xs,abs:$o,min:ao,max:Nt,hypot:$s,floor:w0,sign:Ev}=Math,yt=(e,t,n)=>new j(e,t,n),nh={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},bv=1,Bv=2,rh=3,Iv=4,ah=5,Cv=6,sh=7,ih=8,ch=9,lh=10,Sv=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],Mv={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},ms=e=>e<=0?0:e>=12?13:e+.5,Qv=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],fh=(e,t,n,o,a)=>t+.5*a*(n-e+a*(2*e-5*t+4*n-o+a*(3*(t-n)+o-e))),ei=(e,t)=>{if(e<0){let o=ei(0,t),a=ei(1,t);return o.map((i,s)=>2*i-a[s])}if(e>12){let o=ei(12,t),a=ei(11,t);return o.map((i,s)=>2*i-a[s])}if(e===0||e===12){let o=Mv[e?1:-1][t];return[o[0],.0175,o[1]]}let n=Sv[$o(e-6)][t];return[Qv[e],n[0],n[1]]},Rv=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>ei(o-1,t))),dn=(e,t)=>{let n=ao(12.99999,Nt(0,t*13)),o=ao(11,Nt(0,n<1.5?0:w0(n-.5))),a=ms(o),i=ms(o+1),s=i-a,l=(n-a)/s,h=Rv[e],u=(A,f)=>{let c=A?ms(A)-ms(A-1):1.5,m=A<12?ms(A+1)-ms(A):1.5,d=(h[A+1][f]-h[A][f])/c,v=(h[A+2][f]-h[A+1][f])/m;return(d*m+v*c)/(c+m)};return[0,1,2].map(A=>{let f=h[o+1][A],c=h[o+2][A],m=u(o,A)*s,d=u(o+1,A)*s,v=l*l,p=v*l;return(2*p-3*v+1)*f+(p-2*v+l)*m+(3*v-2*p)*c+(p-v)*d})},kv=(e,t)=>e<0?dn(0,t).map((n,o)=>2*n-dn(1,t)[o]):e>6?dn(6,t).map((n,o)=>2*n-dn(5,t)[o]):dn(e,t),rr=(e,t)=>{let n=ao(5,w0(t)),o=t-n,a=[-1,0,1,2].map(i=>kv(n+i,e));return[0,1,2].map(i=>fh(a[0][i],a[1][i],a[2][i],a[3][i],o))},ti=(e,t)=>{let o=rr(Nt(0,e-.004),t),a=rr(ao(1,e+.004),t),i=rr(e,Nt(0,t-.05)),s=rr(e,ao(6,t+.05)),l=yt(a[0]-o[0],a[2]-o[2],a[1]-o[1]);return yt(s[0]-i[0],s[2]-i[2],s[1]-i[1]).cross(l).normalize().multiplyScalar(-1)},y0=e=>{let t=0,n=1;for(let o=0;o<24;o++){let a=(t+n)/2;dn(4,a)[0]<e?t=a:n=a}return(t+n)/2},la=.027,kc=(e,t,n=la)=>{let o=rr(e,t),a=ti(e,t);return yt(o[0]-a.x*n,o[2]-a.y*n,Nt(.004,o[1]-a.z*n))},Zs=e=>{let t=0,n=1;for(let o=0;o<24;o++){let a=(t+n)/2;dn(6,a)[0]<e?t=a:n=a}return dn(6,(t+n)/2)},Ro={x:.48,w:.05,y:.058,t:.0175};function Ah(e=!1){let{put:t,index:n,mesh:o}=La(yt(1,1,1),e,900),[a,i]=nh.c,[s,l]=nh.axis,h=(b,g)=>g?yt(b.x*s-b.z*l,b.y,b.x*l+b.z*s):yt(a+b.x*s-b.z*l,.02+b.y,i+b.x*l+b.z*s),u=(b,g,E,B,r)=>r?n.push(b,E,g,b,B,E):n.push(b,g,E,b,E,B),A=(b,g)=>b*20+g,f=(b,g,E=0)=>{let B=Nt(0,ao(1,(Zs(Nt(-1.2,ao(1.2,b)))[2]-g)/.2)),r=g<Ro.y-.01?.3*Nt(0,1-Nt(0,$o($o(b)-Ro.x)-Ro.w)/.07):0,y=.26*Nt(0,ao(1,($o(b)-.8)/.25));return Nt(.25,1-.38*B-r-y*(.4+.6*B))},c=e?26:46,m=.0062;for(let b of[1,-1])for(let g=0;g<6;g++)for(let E of[0,1]){let B=e?[0,.5,1]:[0,.33,.67,1],r=[],y=E?[...B.map(x=>[x,-la-m*.8*(1-x),0]),[1,-la-m*.8,1]]:[[0,-.001,1],[0,m-.0014,1],...B.map(x=>[x+(x?0:.02),m*(1-x),0])];for(let[x,I,S]of y){let R=[];for(let k=0;k<=c;k++){let M=k/c,_=M,C=ao(6,g+x),Q=rr(_,C),T=ti(_,C),L=ao(1,ao(_,1-_)*14),F=E?I:I*L,D=yt(Q[0]+T.x*F,Q[2]+T.y*F,Nt(E?.003:0,Q[1]+T.z*F)),z=yt(0,1,0).addScaledVector(T,-T.y).normalize(),P=E?S?z.clone():T.clone().multiplyScalar(-1):S?z.clone().multiplyScalar(-1).addScaledVector(T,.35):T.clone();P.normalize(),D.z*=b,P.z*=b;let W=Q[0],H=(x-.5)*2,N=$s(...dn(g+1,_).map((G,U)=>G-dn(g,_)[U]))/2;R.push(t(h(D),h(P,1),[W,H*N,S?1:0,A(E?Bv:bv,g+(b<0?6:0))],[N,1,1.2,E?f(W,Q[2])*(S?.62:1):S?.5:1]))}r.push(R)}for(let x=0;x+1<r.length;x++){if(!E&&x===1)continue;let I=E&&x===r.length-2?b>0:b>0!=!!E;for(let S=0;S<c;S++)u(r[x][S],r[x+1][S],r[x+1][S+1],r[x][S+1],I)}}function d(b,g,E,B,r,{r:y=.004,caps:x=[1,1],shade:I=()=>1,h:S=null}={}){let R=e?1:2,k=4*(R+1),M=[],_=[];for(let D=0;D<=g;D++)_.push(E(D/g));let C=0,Q=_.map(([D,z],P)=>{let W=_[Nt(0,P-1)][0],H=_[ao(g,P+1)][0],N=H.clone().sub(W).normalize(),G=z.clone().addScaledVector(N,-z.dot(N)).normalize();return[D,N,G,N.clone().cross(G)]}),T=_.reduce((D,z,P)=>D+(P?z[0].distanceTo(_[P-1][0]):0),0),L=(D,z)=>{let[P,W,H,N]=Q[D],[G,U]=S?S(D/g):[B,r],q=[],V=ao(y,G*.8,U*.8),O=z?V*.45:0;for(let Y=0;Y<4;Y++)for(let te=0;te<=R;te++){let ee=(Y+te/R)*Xs/2,ae=[1,-1,-1,1][Y],oe=[1,1,-1,-1][Y],Z=Rc(ee),$=hs(ee),me=ae*(G-V-O)+Z*V,he=oe*(U-V-O)+$*V,ue=P.clone().addScaledVector(H,me).addScaledVector(N,he),ge=H.clone().multiplyScalar(Z).addScaledVector(N,$).addScaledVector(W,z*.8).normalize();q.push(t(h(ue),h(ge,1),[C-T/2,me,he,b],[G,U,T/2,I(ue,ge)]))}return q},F=ao(.0035,T/g*.3);for(let D=0;D<=g;D++)if(D&&(C+=_[D][0].distanceTo(_[D-1][0])),D===0&&x[0])M.push(L(0,-1)),Q[0][0]=Q[0][0].clone().addScaledVector(Q[0][1],F),M.push(L(0,0));else if(D===g&&x[1]){let z=Q[g][0].clone();Q[g][0]=z.clone().addScaledVector(Q[g][1],-F),M.push(L(g,0)),Q[g][0]=z,M.push(L(g,1))}else M.push(L(D,0));for(let D=0;D+1<M.length;D++)for(let z=0;z<k;z++)u(M[D][z],M[D][(z+1)%k],M[D+1][(z+1)%k],M[D+1][z]);for(let D of[0,1])if(x[D]){let z=M[D?M.length-1:0],[P,W]=Q[D?g:0],H=W.clone().multiplyScalar(D?1:-1),N=t(h(P),h(H,1),[(D?1:-1)*T/2,0,0,b],[B,r,T/2,I(P,H)]);for(let G=0;G<k;G++)D?n.push(N,z[G],z[(G+1)%k]):n.push(N,z[(G+1)%k],z[G])}}let v=yt(0,0,1),p=yt(0,1,0);{let b=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],g=b.length-1,E=y=>{let x=ao(g-1e-6,y*g),I=w0(x),S=x-I,R=M=>b[Nt(0,ao(g,M))];return[0,1].map(M=>fh(R(I-1)[M],R(I)[M],R(I+1)[M],R(I+2)[M],S))},B=y=>.026+.012*Nt(0,ao(1,($o(y)-.8)/.3)),r=y=>{let x=E(Nt(0,y-.01)),I=E(ao(1,y+.01)),S=$s(I[0]-x[0],I[1]-x[1]);return[-(I[1]-x[1])/S,(I[0]-x[0])/S]};d(A(sh,0),e?40:70,y=>{let x=E(y),I=r(y),S=B(x[0]);return[yt(x[0]+I[0]*S,x[1]+I[1]*S,0),v]},.0175,.03,{r:.006,h:y=>[.0175+.002*Nt(0,$o(y-.5)*2-.93)/.07,B(E(y)[0])]});for(let y of[1,-1])d(A(sh,y>0?1:2),9,x=>{let I=y>0?1:0,S=x*5.9+.05,R=rr(I,S);return[yt(R[0]-y*(.04-.006*x),R[2]+.012*(1-x),0),v]},.023,.016,{r:.004,shade:x=>f(x.x,x.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((b,g)=>{let E=y0(b);d(A(rh,g),e?18:30,B=>{let r=B*2-1,y=$o(r)*5.88,x=kc(E,y,la+.0085);if(y<.9){let I=kc(E,.9,la+.0085);x.y=Nt(x.y,I.y)}return x.z*=Ev(r)||1,$o(r)<.02&&(x.z=0),[x,yt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:B=>f(B.x,B.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([b,g],E)=>{let B=r=>-.0585+.078*r*r+.002*hs(E*2.1);d(A(Iv,E),e?6:12,r=>{let y=(r*2-1)*g;return[yt(y+.008*hs(E*3),B(y),b*(1-.1*(y/g)**2)),v]},.048,.0065,{r:.0035,shade:(r,y)=>f(r.x,r.y+.03)*(y.y<-.3?.5:1)*(1-.22*Nt(0,($o(r.z)-.2)/.06))})});for(let b of[1,-1])d(A(rh,b>0?10:11),e?10:18,g=>{let E=(g*2-1)*.74,B=y0(E),r=3,y=6;for(let I=0;I<18;I++){let S=(r+y)/2;rr(B,S)[2]<.029?r=S:y=S}let x=kc(B,r,la+.021);return x.y=.029,x.z*=b,[x,p]},.0125,.0065,{r:.003,shade:g=>f(g.x,g.y)});for(let b of[1,-1]){let g=y0(b*Ro.x),E=4,B=6;for(let y=0;y<18;y++){let x=(E+B)/2;rr(g,x)[2]<Ro.y?E=x:B=x}let r=kc(g,E,la+.004).z;d(A(ih,b>0?1:0),12,y=>[yt(b*Ro.x,Ro.y+.003*Rc((y-.5)*Xs),(y*2-1)*r),yt(1,0,0)],Ro.w,Ro.t,{r:.006,shade:(y,x)=>(x.y<-.3?.42:1)*(1-.34*Nt(0,($o(y.z)-.28)/.13))});for(let y of[1,-1]){let x=Zs(b*Ro.x);d(A(ih,2+(b>0?2:0)+(y>0?1:0)),6,I=>{let S=I*Xs/2,R=x[2]-Ro.y-.012;return[yt(b*Ro.x,Ro.y+Ro.t+.004+R*(1-Rc(S))*.92,y*(r-.004-.07*(1-hs(S))+.01*I)),yt(1,0,0)]},.0095,.009,{r:.003,h:I=>[.0095,.007+.009*hs(I*Xs)],shade:()=>.86})}}for(let b of[1,-1]){let g=(E,B,r)=>{let y=E,x=dn(6,y),I=ti(y,5.9),S=$s(I.x,I.z)||1,R=yt(I.x/S,0,I.z/S);return yt(x[0]+R.x*B,x[2]+r,Nt(.012,x[1]+R.z*B)*b)};d(A(ah,b>0?0:1),e?30:54,E=>{let B=ti(E,5.9),r=$s(B.x,B.z)||1;return[g(E,-.0145,.0275),yt(B.x/r,.12,b*B.z/r)]},.0295,.0265,{r:.007,shade:(E,B)=>{let r=B.z*b<-.3;return B.y<-.4?.5:r?.74:1}}),d(A(Cv,b>0?0:1),e?30:54,E=>{let B=ti(E,5.8),r=$s(B.x,B.z)||1;return[g(E,.0065,-.0165),yt(0,1,0).addScaledVector(yt(B.x/r,0,b*B.z/r),-.12)]},.0125,.0085,{r:.006,shade:(E,B)=>B.y<-.4?.72:1})}for(let[b,g,E]of[[1,.945,1.225],[-1,.93,1.262]]){let B=e?5:9,r=e?4:8,y=S=>Nt(.003,Zs(b*S)[1]-.03),x=(S,R)=>Zs(b*S)[2]+.03+.008*(1-R*R),I=[];for(let S=0;S<=B;S++){let R=g+(E-g)*S/B,k=[];for(let M=0;M<=r;M++){let _=M/r*2-1,C=S===0?.035*(1-_*_):.035*(1-_*_)*(1-S/B)**2;k.push(t(h(yt(b*(R+C),x(R,_),_*y(R))),h(yt(0,1,.06*_).normalize(),1),[b*(R+C),_*y(R),0,A(ch,b>0?0:1)],[y(R),1,1.3,1-.3*Nt(0,$o(_)-.72)/.28]))}I.push(k)}for(let S=0;S<B;S++)for(let R=0;R<r;R++)u(I[S][R],I[S][R+1],I[S+1][R+1],I[S+1][R],b<0);d(A(ch,b>0?2:3),e?6:12,S=>{let R=S*2-1;return[yt(b*(g+.035*(1-R*R)),x(g,R)-.01,R*(y(g)+.006)),p]},.0125,.007,{r:.004,shade:(S,R)=>R.y<-.3?.5:.95})}for(let b of[1,-1]){let E=Zs(.15),B=E[2]+.054,r=b*(E[1]-.016);d(A(ah,b>0?2:3),4,x=>[yt(.15+(x-.5)*.17,B+.0045,r),v],.023,.0085,{r:.005});let y=x=>{let I=(x-.5)*1.36*Xs;return yt(.15+.024*hs(I)*(1+.1*$o(x-.5)*2),B+.052-.03*Rc(I),r)};d(A(lh,0),e?9:16,x=>[y(x),v],.0052,.0046,{r:.0044}),d(A(lh,1),2,x=>[yt(.15,B+.008+.016*x,r),v],.0064,.0064,{r:.006})}return o()}var uh=`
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
`;var wt={c:{value:new j(0,.02,0)},axis:{value:new Fe(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function dh(e,t={value:.02}){wt.level=t,e.then(n=>{wt.c.value.set(n.center[0],.02,n.center[1]);let o=0,a=[1,0];for(let i of n.polygon)for(let s of n.polygon){let l=s[0]-i[0],h=s[1]-i[1],u=l*l+h*h;u>o&&(o=u,a=[l,h])}wt.axis.value.set(a[0],a[1]).normalize(),wt.ready=!0}).catch(()=>{})}var ps=e=>2*Math.PI/e;function hh(e,t=wt.level.value){wt.heave.value=t-.02+.02*Math.sin(e*ps(4.3))+.008*Math.sin(e*ps(3.1)+1.3),wt.roll.value=.021*Math.sin(e*ps(4.7)+.7)+.009*Math.sin(e*ps(3.3)),wt.pitch.value=.012*Math.sin(e*ps(3.9)+2)+.005*Math.sin(e*ps(5)+.4)}function mh(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&eh(t),a={value:t.matrixWorld.clone().invert()},i=e.onBeforeCompile;e.onBeforeCompile=s=>{i&&i.call(e,s),Object.assign(s.uniforms,{uBoatC:wt.c,uBoatAxis:wt.axis,uBoatHeave:wt.heave,uBoatRoll:wt.roll,uBoatPitch:wt.pitch,uBoatInv:a}),o&&Object.assign(s.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||(s.uniforms.uBoatSea=wt.level);let l=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";s.vertexShader=l+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?th:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),s.fragmentShader=l+(n?"":Fa+uh)+s.fragmentShader.replace("#include <opaque_fragment>",(o?oh:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-"+(o?"mooring":n?"rope":"hull-v482")}var{sin:ar,cos:Tc,PI:Tv,abs:oi,min:ph,max:gh}=Math,Ln=(e,t,n)=>new j(e,t,n),E0=Tv*2,ir={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Fn={t:.335,w:.083,y:[.118,.283]},sr={t:.372,w:.078,y:[.34,.418]},Tr={r:.086,top:.876,foot:-1.25},fa={r:.097,top:.868,tie:.735},b0={s:.092,t:.052,foot:-1.15},Go={s:.128,w:.04,y:[.04,.116],t:.7},vh=200,B0=150,I0=100,Dv=()=>{let e=[],[t,n]=ir.s,o=29,a=t,i=Array.from({length:o},(h,u)=>.15+.062*Er(u+3)),s=Array.from({length:o-1},(h,u)=>.007+.01*Er(u+71)),l=(n-t-s.reduce((h,u)=>h+u,0))/i.reduce((h,u)=>h+u,0);return i.forEach((h,u)=>{e.push({s:a+h*l/2,w:h*l/2,k:u}),a+=h*l+(s[u]||0)}),e};function xh(e=!1){let{piece:t,bolt:n,put:o,index:a,mesh:i}=La(Ln(1,1,1),e,vh),[s,l]=gt.centre,[h,u]=gt.axis,A=Ln(h,0,u),f=Ln(-u,0,h),c=Ln(0,1,0),m=(g,E,B)=>Ln(s+h*g-u*E,B,l+u*g+h*E),d=1;for(let g of[-1,1])t(d++,m(ir.s[0]+.035,g*Fn.t,(Fn.y[0]+Fn.y[1])/2),m(ir.s[1]-.04,g*Fn.t,(Fn.y[0]+Fn.y[1])/2),c,(Fn.y[1]-Fn.y[0])/2,Fn.w,{rows:14,r:.012,dark:(E,B)=>E>.02?.62:B*g>0?.8:.92});d=10;for(let{s:g,w:E,k:B}of Dv()){let r=I=>Er(B*7+I)-.5,y=ir.top-ir.thick/2+.004*r(1),x=ir.t;t(d++,m(g+.006*r(2),-x+.02*r(3),y+.003*r(4)),m(g-.006*r(2),x+.02*r(5),y-.003*r(4)),A,E,ir.thick/2,{rows:9,r:.009,dark:(I,S,R,k)=>oi(R)>x-.014?.5:(oi(k)>.5?.5:1)*(S>0?.55:1)*(1-.3*gh(0,ph(1,(oi(R)-.25)/.05)))})}d=50;for(let g of[-1,1]){let E=g<0?.42:-.36,B=(sr.y[0]+sr.y[1])/2;for(let[r,y]of[[ir.s[0]-.012,E-.004],[E+.004,ir.s[1]+.012]]){let x=Er(d*3)-.5;t(d++,m(r,g*sr.t+.006*x,B),m(y,g*sr.t-.006*x,B+.003*x),f,sr.w,(sr.y[1]-sr.y[0])/2,{rows:16,r:.013,dark:(S,R)=>R>.01?.66:1});let I=Math.round((y-r)/.85);for(let S=0;S<I;S++)n(m(r+(y-r)*(S+.5)/I+.05*(Er(d*5+S)-.5),g*sr.t,sr.y[1]-6e-4),c,d*9+S-450)}}d=60;for(let g of[-1,1])for(let E of[-1,1])t(d++,m(g*gt.end[0],E*gt.end[1],b0.foot),m(g*gt.end[0],E*gt.end[1],Fn.y[0]+.004),A,b0.s,b0.t,{rows:6,r:.012,dark:(B,r,y)=>y>.52?.62:1});for(let g of[-1,1])t(d++,m(g*Go.s,-Go.t-.012*g,(Go.y[0]+Go.y[1])/2),m(g*Go.s,Go.t-.01*g,(Go.y[0]+Go.y[1])/2),A,Go.w,(Go.y[1]-Go.y[0])/2,{rows:9,r:.01,dark:(E,B,r)=>oi(r)<.44?.52:1});let v=60;for(let g of[-1,1])for(let E of[-1,1])n(m(g*(Go.s+Go.w-4e-4),E*gt.middle,.078),A.clone().multiplyScalar(g),v++);d=I0;let p=[[.01,-.006],[-.008,.01]];[-1,1].forEach((g,E)=>t(d++,m(0,g*gt.middle,Tr.foot),m(p[E][0],g*gt.middle+p[E][1],Tr.top-.02*E),A,Tr.r,Tr.r,{round:!0,taper:.045,rows:14,r:.014,dark:(B,r,y)=>{let x=(Tr.foot+Tr.top)/2+y;return x<.42&&x>.1&&r*g<0?.74:1}}));let[w,b]=gt.mooring;t(d++,m(w,b,Tr.foot),m(w-.004,b+.006,fa.top),A,fa.r,fa.r,{round:!0,taper:.03,rows:14,r:.016,dark:(g,E,B)=>{let r=(Tr.foot+fa.top)/2+B;return oi(r-fa.tie+.03)<.075?.66:1}});{let E=e?40:76,B=e?5:8,r=fa.r*.985+.0135*.82,y=2.62,x=Math.atan2(.48-b,2.645-w),I=[],S=0,R=null,k=null;for(let C=0;C<=E;C++){let Q=C/E,T=x-Q*y*E0,L=Ln(w+Tc(T)*(r+.004*ar(Q*40)),b+ar(T)*(r+.004*ar(Q*40)),fa.tie-.003-Q*y*.0135*1.92+.004*ar(T*2+1));I.push(L)}{let C=I[E],Q=x-y*E0,T=Ln(Tc(Q),ar(Q),0),L=Ln(ar(Q),-Tc(Q),0);for(let F=1;F<=10;F++){let D=F/10;I.push(C.clone().addScaledVector(T,.016*ar(D*2.4)).addScaledVector(L,.04*ar(D*1.6)).add(Ln(0,0,-.19*D*(.45+.55*D))))}}let M=[];I.forEach((C,Q)=>{let T=m(C.x,C.y,C.z),L=I[ph(Q+1,I.length-1)],F=I[gh(Q-1,0)],D=m(L.x,L.y,L.z).sub(m(F.x,F.y,F.z)).normalize(),z=Ln(0,0,0);k=(k||c.clone()).addScaledVector(D,-(k||c).dot(D)).normalize(),z.crossVectors(D,k),R&&(S+=T.distanceTo(R)),R=T;let P=Q===I.length-1,W=Q>I.length-3?1.22:1;for(let H=0;H<B;H++){let N=H/B*E0,G=k.clone().multiplyScalar(Tc(N)).addScaledVector(z,ar(N));M.push(o(T.clone().addScaledVector(G,.0135*(P?.55:W)),G,[S,N,0,B0],[.0135,.0135,1,Q<E?.86:1]))}});for(let C=0;C+1<I.length;C++)for(let Q=0;Q<B;Q++){let T=M[C*B+Q],L=M[C*B+(Q+1)%B],F=M[(C+1)*B+Q],D=M[(C+1)*B+(Q+1)%B];a.push(T,L,F,L,D,F)}let _=(I.length-1)*B;for(let C=1;C+1<B;C++)a.push(M[_],M[_+C+1],M[_+C])}return i()}var zv=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${vh-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.170,.165,.150),vec3(.150,.074,.034),.75*rust); return c*(1.-.66*rim);
  }
  if(id>${B0-.5}&&id<${B0+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${I0-.5}&&id<${I0+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
  vec2 own=vec2(bnHash(vec2(id,3.7)),bnHash(vec2(id*1.7,9.1)));
  float endd=h.z-abs(o.x),end=1.-smoothstep(.0015,.0045,endd),turnA=atan(o.z,o.y);
  float arris=round_?endd:min(max(h.x-abs(o.y),h.y-abs(o.z)),max(endd,min(h.x-abs(o.y),h.y-abs(o.z))));
  vec2 heart=round_?h.xy*(own-.5)*.35:h.xy*vec2((own.x-.5)*2.,own.y>.5?1.4+own.x:-1.4-own.x),q=o.yz-heart-.016*vec2(bnNoise(vec2(o.x*1.7+id,1.))-.5,bnNoise(vec2(o.x*1.4,id+4.))-.5);
  float r=length(q),space=.0058+.0030*own.y,turn=r/space+1.2*bnNoise(vec2(r*50.,id*3.))+.6*bnNoise(vec2(o.x*2.1,r*28.+id));
  float s=round_?turnA*h.x+id*.7:o.y+o.z*1.37+id*.37, late=round_?.5+.5*sin(6.2832*(s*46.+1.6*bnNoise(vec2(o.x*2.2,s*9.)))):.5+.5*sin(6.2832*turn);
  float ring=pow(mix(late,.5+.5*sin(6.2832*turn),end),1.9)*(1.-smoothstep(.30,.95,mix(fwidth(round_?s*46.:turn),fwidth(turn),end)));
  float coarse=bnNoise(vec2(o.x*2.3+id*5.,s*68.)),fibre=bnNoise(vec2(o.x*7.5,s*390.)),broad=bnNoise(vec2(o.x*1.0+id*2.,s*11.)); coarse=mix(coarse,.5,end); broad=mix(broad,.55,end); fibre=mix(fibre,bnNoise(o.yz*340.+id),end);

  vec3 tan_=vec3(.232,.178,.098),silver=vec3(.258,.244,.202),c=mix(tan_,silver,clamp(.24+.46*own.y+(round_?.22:.55)*(broad-.5)+.35*(coarse-.5)+(kerb?-.10:0.),0.,1.));
  c*=(plank?.92:.84)+.34*own.x*(plank?1.:.5)+(kerb?.08:0.); c*=.76+.18*coarse+(round_?.12:.26)*broad+(round_?.06:0.); c*=1.+near*.22*(fibre-.5); c*=1.-.20*ring*(1.+.4*end);

  float lane=s*27.+.5*bnNoise(vec2(o.x*2.9,id)),cell=floor(lane),has=bnHash(vec2(cell,id+.5)),mid=(bnHash(vec2(cell+7.,id))-.5)*1.7*h.z,reach=.05+.30*bnHash(vec2(cell,id+2.)),gone=smoothstep(reach,reach*.35,abs(o.x-mid));
  float slit=abs(fract(lane)-.5-.2*(has-.8))/27.,w=.0019*gone; c*=1.-.62*step(.76,has)*(1.-end)*gone*(1.-smoothstep(w,w+.0006+px*.8,slit))/(1.+px*140.);
  if(end>.01){ vec3 e=c*1.02; float a=atan(q.y,q.x); for(int k=0;k<6;k++){ float f=float(k),b=6.2832*bnHash(vec2(f,id+1.)),off=abs(mod(a-b+3.1416+.05*(bnNoise(vec2(r*46.,f+id))-.5),6.2832)-3.1416)*r,open_=(round_?.0026:.0014)*smoothstep(.0,.06,r)*bnNoise(vec2(r*30.,f*3.+id)); e*=1.-.72*(1.-smoothstep(open_,open_+.0006+px*.7,off))*step(.30,bnNoise(vec2(r*15.,f*9.+id))); } e*=.76+.40*bnNoise(o.yz*170.+id); c=mix(c,e,end); }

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
`;function yh(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),o.uniforms.uPierSea=t,o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+Yl+Fa+zv+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-v481"}function wh(e,t){let{geometry:n}=e,{position:o,normal:a}=n.attributes;e.updateWorldMatrix(!0,!1);let i=e.matrixWorld.elements;if(Math.abs(i[1])+Math.abs(i[9])+Math.abs(i[4])+Math.abs(i[6])>.001||i[5]<=0)return;let s=1.538,l=.31,h=s+l,u=0;for(let A=0;A<o.count;A++){let f=o.getY(A)*i[5]+i[13];if(f>h||f<s-.002)continue;let c=o.getX(A)*i[0]+o.getZ(A)*i[8]+i[12],m=o.getX(A)*i[2]+o.getZ(A)*i[10]+i[14],d=s-t(c,m)+.045;if(!(d<=0||d>.61)){if(o.setY(A,o.getY(A)-d*(h-f)/(l*i[5])),a){let v=a.getX(A),p=a.getY(A)/(1+d/l),w=a.getZ(A),b=1/Math.max(1e-4,Math.sqrt(v*v+p*p+w*w));a.setXYZ(A,v*b,p*b,w*b)}u++}}return u&&(o.needsUpdate=!0,a&&(a.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),u}function Eh(e,t,n,o,a,i){let s=e.position,l=e._root3q,h=o.elements,u=s.array,A=l.array;if(!(u instanceof Int16Array&&s.normalized&&A instanceof Int16Array))return()=>null;let f=s.isInterleavedBufferAttribute?s.data.stride:s.itemSize,c=s.offset||0,m=n.x/32767,d=n.y/32767,v=n.z/32767,p=h[0]/32767,w=h[5]/32767,b=h[10]/32767,g=a<=2.04?[2.04]:[1,4,8];function E(B,r,y,x,I,S,R){for(let k=B;k<r;k++){let M=t[k],_=t[k+1];if(M===_)continue;let C=A[M*4+3]*(8/32767);if(!C)continue;let Q=h[12]+A[M*4]*p,T=h[13]+A[M*4+1]*w,L=h[14]+A[M*4+2]*b,F=(A[4*M]+32768>>11)*32+(A[4*M+2]+32768>>11),D=y[F];if(!D){D=new Float64Array(2+g.length*4);for(let q=0;q<D.length;q+=2)D[q]=1/0,D[q+1]=-1/0;y[F]=D,D.number=x.push(D)-1}R[k-B]=D.number,I[0]=Math.min(I[0],Q),I[2]=Math.min(I[2],L),S[0]=Math.max(S[0],Q),S[2]=Math.max(S[2],L);let z=0,P=0,W=0,H=0,N=0,G=0;for(let q=M*f+c,V=_*f+c;q<V;q+=f){let O=u[q],Y=u[q+2];z=Math.min(z,O),P=Math.max(P,O),W=Math.min(W,Y),H=Math.max(H,Y);let te=u[q+1];N=Math.min(N,te),G=Math.max(G,te)}let U=d*Math.min(1,C);D[0]=Math.min(D[0],T+N*U),D[1]=Math.max(D[1],T+G*U);for(let q=0;q<g.length;q++){let V=Math.min(C,g[q]),O=2+q*4;D[O]=Math.min(D[O],Q+z*m*V),D[O+1]=Math.max(D[O+1],Q+P*m*V),D[O+2]=Math.min(D[O+2],L+W*v*V),D[O+3]=Math.max(D[O+3],L+H*v*V)}}}return(B,r)=>{let y=[],x=g.map(()=>[]),I=[1/0,0,1/0],S=[-1/0,0,-1/0],R=new Uint16Array(r-B);E(B,r,[],y,I,S,R);for(let k of y)for(let M=0;M<g.length;M++){let _=new pt,C=2+M*4;_.min.set(k[C]-.39,k[0]-.19,k[C+2]-.39),_.max.set(k[C+1]+.39,k[1]+.02,k[C+3]+.39),x[M].push(_)}return{min:I,max:S,groups:x,knobs:i,tileOf:R}}}var bh={path_shale:.08,path_grass:.07,rod_fittings:.08},ni=[],C0=new Ut;function Bh(e){return ni.length=0,e.traverse(t=>{t.isMesh&&bh[t.name]&&ni.push(t)}),ni}function _v(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),C0.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),C0.center.distanceTo(t)-C0.radius>bh[e.name]*n}function Ih(e,t,n,o=()=>null,a=()=>[],i=null,s=()=>null,l=()=>null){let h=new tt,u=new po,A=[],f=new tt,c=new po,m=new j,d=new Fe,v=0,p=Gi(new tt);function w(){for(;A.length;)A.pop().isolaOccluded=!1}function b(r,y=!1){if(i)for(let x of i.bodies)x.mesh.isolaRanges=!y&&r>0&&x.shown?.[r-1]||null;for(let x of t)x.mesh.isolaRanges=r>0&&x.runs?.[r-1]?.live?x.runs[r-1]:null}let g=e.onBeforeRender,E=e.onAfterShadows,B=e.onAfterRender;return e.onBeforeRender=function(r,y,x){g.apply(this,arguments),v++;let I=n.bladeView!==!1&&!n.lodRangeOff&&x.isPerspectiveCamera&&!x.isArrayCamera;I&&u.setFromProjectionMatrix(h.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse));let S=I&&n.houseHides!==!1?o(x):null,R=I&&n.bankHides!==!1?l(x):null,k=R?S?{hides:C=>R.hides(C)||S.hides(C)}:R:S,M=I&&i?s(x):null;for(let C of t){let{mesh:Q,c:T,width:L}=C;if(!T.cells)continue;let F=(C.runs||=[])[v-1]||={starts:new Int32Array(T.cells.first.length),counts:new Int32Array(T.cells.first.length),count:0,live:!1};F.live=!n.lodRangeOff,!(!F.live||!Q.visible||Q.isolaOccluded)&&(VA(C,T.cells.groups[L],I&&Q.frustumCulled?u:null,Q.frustumCulled?k:null,F),!F.count&&I&&Q.frustumCulled&&(Q.isolaOccluded=!0,A.push(Q)))}let _=null;if(i)for(let C of i.bodies){let{mesh:Q}=C,T=C.shown||=[];I&&C.frame&&C.frame!==_&&(_=C.frame,c.setFromProjectionMatrix(f.copy(C.frame).invert().premultiply(h)),r?.getDrawingBufferSize&&n.roomLevels!==!1?(m.setFromMatrixPosition(x.matrixWorld).applyMatrix4(C.frame),m.grain=YA.px/(.5*x.projectionMatrix.elements[5]*r.getDrawingBufferSize(d).y)):m.grain=0),I&&Q.userData.early&&Q.visible&&Q.onBeforeRender(r,y,x);let L=I&&n.bodyRuns!==!1&&Q.visible&&!Q.isolaOccluded?i.pass(C,v-1,C.frame?c:u,C.indoors?M:C.house&&S?.solid?n.houseSelf===!1?null:S.self||null:S,C.frame?m:null):null;T[v-1]=L,L&&!L.count&&!Q.children.length&&(Q.isolaOccluded=!0,A.push(Q))}if(I&&ni.length&&r?.getDrawingBufferSize&&n.faint!==!1){m.setFromMatrixPosition(x.matrixWorld);let C=.5*Math.abs(x.projectionMatrix.elements[5])*(r.getRenderTarget()?.height||r.getDrawingBufferSize(d).y);for(let Q of ni)Q.visible&&!Q.isolaOccluded&&_v(Q,m,C)&&(Q.isolaOccluded=!0,A.push(Q))}if(S?.solid)for(let{mesh:C,drift:Q}of a())C.visible&&!C.isolaOccluded&&C.geometry.boundingBox&&S.hides(p.local(C,Q))&&(C.isolaOccluded=!0,A.push(C));b(v,!0)},e.onAfterShadows=function(){w(),b(v),E&&E.apply(this,arguments)},e.onAfterRender=function(){B&&B.apply(this,arguments),v=Math.max(0,v-1),b(v)},()=>{w(),v=0,b(0)}}function Dc(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,u])=>u.isInterleavedBufferAttribute||u.isInstancedBufferAttribute||u.isGLBufferAttribute||!u.array||u.count!==n))return e;let o=t.map(([,u])=>({bytes:new Uint8Array(u.array.buffer,u.array.byteOffset,u.array.byteLength),size:u.itemSize*u.array.BYTES_PER_ELEMENT})),a=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),i=a.length-1,s=new(n>65535?Uint32Array:Uint16Array)(n),l=[],h=(u,A)=>{for(let{bytes:f,size:c}of o)for(let m=0,d=u*c,v=A*c;m<c;m++)if(f[d+m]!==f[v+m])return!1;return!0};for(let u=0;u<n;u++){let A=2166136261;for(let{bytes:c,size:m}of o)for(let d=u*m,v=d+m;d<v;d++)A=Math.imul(A^c[d],16777619);let f=(A^A>>>15)&i;for(;a[f]>=0&&!h(u,l[a[f]]);)f=f+1&i;a[f]<0&&(a[f]=l.length,l.push(u)),s[u]=a[f]}if(l.length>n*.9)return e;for(let[u,A]of t){let f=new A.array.constructor(l.length*A.itemSize);l.forEach((c,m)=>f.set(A.array.subarray(c*A.itemSize,(c+1)*A.itemSize),m*A.itemSize)),e.setAttribute(u,new Ne(f,A.itemSize,A.normalized))}return e.setIndex(new Ne(s,1)),e}var ri=-3.52,Ch=.812,zc=.28,Lv=.015,{abs:Fv,floor:Sh,max:Hv,min:Mh,round:Qh}=Math;function Nv(e){let t=xt.x[0]+.12,n=xt.x[1]-.12,o=Mh(ri-xt.z[0],xt.z[1]-ri)-.12,a=Qh((n-t)/zc),i=Qh((o-.06)/zc),s=new j,l=[],h=[],u=[0,1].map(()=>new Float32Array((a+1)*(i+1)).fill(1/0));for(let[A,f]of e)for(let c=0;c<A.count;c++){s.fromBufferAttribute(A,c).applyMatrix4(f);let m=Fv(s.z-ri),d=Sh((s.x-t)/zc),v=Sh((m-.06)/zc),p=s.y+Ch*m,w=u[s.z>ri?1:0];for(let b of[d,d+1])for(let g of[v,v+1])b>=0&&b<=a&&g>=0&&g<=i&&(w[g*(a+1)+b]=Mh(w[g*(a+1)+b],p))}return u.forEach((A,f)=>{let c=l.length/3,m=0;for(let d of A)d<1/0&&(m=Hv(m,d));if(m)for(let d=0;d<=i;d++)for(let v=0;v<=a;v++){let p=A[d*(a+1)+v],w=.06+(o-.06)*d/i;if(l.push(t+(n-t)*v/a,(p<1/0?p:m-.25)-Ch*w-Lv,ri+(f?w:-w)),v&&d){let b=c+d*(a+1)+v;h.push(b,b-1,b-a-1,b-1,b-a-2,b-a-1)}}}),{pos:l,index:h}}function Rh(e,t,n){let o=new tt().copy(n.matrixWorld).invert(),a=[];e.traverse(u=>{let A=u.material?.name,f=u.isMesh&&u.geometry.attributes.position;f&&(A===t.materials.roofPaint1||A===t.materials.roofPaint2)&&(f.array||f.data?.array)&&(u.updateWorldMatrix(!0,!1),a.push([f,o.clone().multiply(u.matrixWorld)]))});let{pos:i,index:s}=Nv(a);if(!s.length)return null;let l=new ot;l.setAttribute("position",new De(i,3)),l.setAttribute("normal",new De(i.map((u,A)=>A%3===1?1:0),3)),l.setIndex(s);let h=new Ie(l,new ft({color:3809557,side:ct}));return h.name="The boards under the tiles",h.userData.houseWarp=h.userData.keepPainted=!0,n.add(h),h}var S0=128,zh=2400,kh=2;function Pv(e,t=zh){let n=e.geometry,o=n?.attributes.position,a=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(a)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var Gv=new tt;function Th(e,t,n,o=e.geometry.attributes.position,a=null){let i=(a?Gv.multiplyMatrices(a,e.matrixWorld):e.matrixWorld).elements,s=t?t.length:o.count,l=o.isInterleavedBufferAttribute?o.data.array:o.array,h=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,u=o.offset||0,A=o.normalized?l instanceof Int16Array?1/32767:l instanceof Uint16Array?1/65535:l instanceof Int8Array?1/127:1/255:1,f=[];for(let c=0;c<s;c+=S0*3){let m=new pt,{min:d,max:v}=m;for(let p=c,w=Math.min(s,c+S0*3);p<w;p++){let b=(t?t[p]:p)*h+u,g=l[b]*A,E=l[b+1]*A,B=l[b+2]*A,r=i[0]*g+i[4]*E+i[8]*B+i[12],y=i[1]*g+i[5]*E+i[9]*B+i[13],x=i[2]*g+i[6]*E+i[10]*B+i[14];r<d.x&&(d.x=r),r>v.x&&(v.x=r),y<d.y&&(d.y=y),y>v.y&&(v.y=y),x<d.z&&(d.z=x),x>v.z&&(v.z=x)}f.push(m.expandByScalar(n))}return f}function _h(){let e=[],t=new WeakSet,n=[],o={};function a(A,f=.02,c=!1){if(t.has(A)||!Pv(A,c?1:zh))return null;t.add(A),A.updateWorldMatrix(!0,!1);let m=A.geometry,d=new Map,v=A.matrixWorld.clone(),p=c?.isMatrix4?n.find(b=>b.equals(c))||n[n.push(c.clone())-1]:null;for(let b of new Set([m.index,A.userData.lod?.near,A.userData.lod?.far,...(A.userData.lod?.fine||[]).map(g=>g.index)])){if(b===void 0||b&&!b.array)continue;let g=Th(A,b?b.array:null,f,void 0,p),E=new pt;for(let B of g)E.union(B),p&&(B.room=!0,B.slack=Math.max(0,f-.02));d.set(b||o,{boxes:g,all:E,bytes:b?b.array.BYTES_PER_ELEMENT:1,count:b?b.count:m.attributes.position.count})}let w={mesh:A,g:m,at:v,levels:d,runs:[],stray:f,indoors:!!c,frame:p,house:!!A.userData.houseWarp,own:A.onBeforeRender!==Da.prototype.onBeforeRender&&!A.userData.early,most:Math.max(...[...d.values()].map(b=>b.boxes.length))};return e.push(w),w}function i(A,f=null){let c=e.find(p=>p.mesh===A),m=A.userData.lod,d=A.geometry.attributes.position;if(!c||!m||!c.at.equals(A.matrixWorld))return;let v=f?{array:f,itemSize:3,count:f.length/3}:d;if(v.isInterleavedBufferAttribute?v.data.array:v.array){for(let p of[m.near,m.far,...(m.fine||[]).map(w=>w.index)])if(p?.array&&!c.levels.has(p)){let w=Th(A,p.array,c.stray,v,c.frame),b=new pt;for(let g of w)b.union(g),c.frame&&(g.room=!0,g.slack=Math.max(0,c.stray-.02));c.levels.set(p,{boxes:w,all:b,bytes:p.array.BYTES_PER_ELEMENT,count:p.count}),w.length>c.most&&(c.most=w.length,c.runs.length=0)}}}function s(A,f,{whole:c,ranges:m,boxes:d,levels:v},p){let w=e.find(E=>E.mesh===A);if(!w||!w.frame||w.own||!w.levels.has(A.geometry.index))return!1;let b=[],g=new pt;for(let E=0;E<d.length;E+=6){let B=new pt;B.min.fromArray(d,E),B.max.fromArray(d,E+3),B.expandByScalar(w.stray),B.room=!0,B.slack=Math.max(0,w.stray-.02),b.push(B),g.union(B)}return w.levels.set(f,{boxes:b,all:g,bytes:f.array.BYTES_PER_ELEMENT,count:c,ranges:m,levels:v,errors:p}),b.length>w.most&&(w.most=b.length,w.runs.length=0),A.geometry.setIndex(f),A.geometry.setDrawRange(0,c),!0}let l={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function h(A,f,c,m,d=null){let{mesh:v,g:p,at:w}=A,b=v.geometry===p?A.levels.get(p.index||o):null;if(!b||!v.frustumCulled||!w.equals(v.matrixWorld))return null;let{boxes:g,bytes:E,count:B}=b,r=A.runs[f]||={starts:new Int32Array(A.most),counts:new Int32Array(A.most),count:0,drawn:0};if(r.count=r.drawn=0,!c.intersectsBox(b.all))return r;if(A.own)return g.some(M=>c.intersectsBox(M)&&!(m&&m.hides(M)))?null:l;if(b.ranges){let{ranges:M,levels:_,errors:C}=b,Q=0,T=-1;for(let L=0;L<g.length;L++){let F=g[L];if(!c.intersectsBox(F)||m&&m.hides(F))continue;let D=0;if(d){let W=Math.max(F.min.x-d.x,0,d.x-F.max.x),H=Math.max(F.min.y-d.y,0,d.y-F.max.y),N=Math.max(F.min.z-d.z,0,d.z-F.max.z),G=Math.sqrt(W*W+H*H+N*N)*d.grain;for(;D<C.length&&C[D]<=G;)D++}let z=M[(L*_+D)*2],P=M[(L*_+D)*2+1];P&&(z===T?r.counts[Q-1]+=P:(r.starts[Q]=z*E,r.counts[Q++]=P),T=z+P,r.drawn+=P)}return r.count=Q,r}let y=Math.max(0,p.drawRange.start),x=Math.min(B,y+p.drawRange.count),I=S0*3,S=0,R=-kh-2,k=0;for(let M=Math.floor(y/I),_=Math.min(g.length,Math.ceil(x/I));M<_;M++){if(!c.intersectsBox(g[M])||m&&m.hides(g[M]))continue;let C=Math.max(y,M*I),Q=Math.min(x,(M+1)*I);S&&M-R<=kh+1?r.counts[S-1]+=Q-k:(r.starts[S]=C*E,r.counts[S++]=Q-C),R=M,k=Q}r.count=S;for(let M=0;M<S;M++)r.drawn+=r.counts[M];return r}return{add:a,boxesNow:A=>e.find(c=>c.mesh===A&&!c.frame)?.levels.get(A.geometry.index||o)?.boxes||null,has:A=>e.some(f=>f.mesh===A),levelsOf:i,graded:s,pass:h,bodies:e}}var Dh={"Kitchen wildflowers":.6,path_shale:.3,"East bank":.05,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function _c(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(Dh[e.name])return Dh[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.32:n===t.materials.pier||n==="WEB_island_mat"?.15:0}var Wv=(e,t,n)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)+2*n;function Lh(e,t,n){let o=new e.Vector3,a=new e.Vector3,i=new Map,s=n.onBeforeRender;n.onBeforeRender=function(u,A,f,c){s.call(this,u,A,f,c),o.setFromMatrixPosition(f.matrixWorld),i.clear()};let l=u=>{let A=i.get(u);if(A===void 0){let f=u.boundingSphere||u.geometry.boundingSphere;A=f?Wv(o,a.copy(f.center).applyMatrix4(u.matrixWorld),f.radius*u.matrixWorld.getMaxScaleOnAxis()):1/0,i.set(u,A)}return A},h=(u,A)=>{if(u.groupOrder!==A.groupOrder)return u.groupOrder-A.groupOrder;if(u.renderOrder!==A.renderOrder)return u.renderOrder-A.renderOrder;let f=l(u.object),c=l(A.object);return f===c?u.material.id-A.material.id||u.id-A.id:f<c?-1:1};return t.setOpaqueSort(h),h}var{abs:Lc,atan2:Fc,ceil:Fh,cos:M0,floor:ai,max:gs,min:Uv,PI:Q0,sin:R0,sqrt:Hh}=Math,Hc=(e,t)=>Hh(e*e+t*t),Wo=300,Dr=.5,Ov=84,si=Fh(Ov/Dr),qv=.06,Vv=.1,k0=.06;function Nh(e,t=.02){let{N:n,x0:o,z0:a,cw:i,ch:s,h:l}=e,h=new Float32Array(Wo*si),u=new Float32Array(Wo),A=NaN,f=0,c=0,m=0,d=2*Q0/Wo,v=0,p=!0,w=(E,B)=>{let r=ai((E-o)/i-.5),y=ai((B-a)/s-.5);if(r<0||y<0||r>=n-1||y>=n-1)return-9;let x=y*n+r;return Uv(l[x],l[x+1],l[x+n],l[x+n+1])};function b(E){if(!(E.y<t-.2))return!1;if(Lc(E.x-A)+Lc(E.y-f)+Lc(E.z-c)<k0)return!0;A=E.x,f=E.y,c=E.z;let B=o+n*i,r=a+n*s;if(v=ai(Hc(gs(o-A,0,A-B),gs(a-c,0,c-r))/Dr)*Dr,p=v<4,m=-Q0,d=2*Q0/Wo,!p){let y=Fc((a+r)/2-c,(o+B)/2-A),x=M0(y),I=R0(y),S=0;for(let R of[o-A,B-A])for(let k of[a-c,r-c])S=gs(S,Lc(Fc(x*k-I*R,x*R+I*k)));m=y-S,d=2*S/(Wo-1)}for(let y=0;y<Wo;y++){let x=M0(m+y*d),I=R0(m+y*d),S=-1/0,R=!0;u[y]=0;for(let k=0,M=y*si;k<si;k++,M++){let _=w(A+x*(v+(k+.5)*Dr),c+I*(v+(k+.5)*Dr));_<t+qv?(S=-1/0,R=!1):(S=gs(S,(_-Vv-f)/(v+(k+1)*Dr)),R&&p&&(u[y]=v+(k+1)*Dr)),h[M]=S}}return!0}function g({min:E,max:B}){let r=gs(E.x-A,0,A-B.x),y=gs(E.z-c,0,c-B.z),x=Hc(r,y)-k0,I=ai((x-v)/Dr)-2;if(I<0||I>=si)return!1;let S=(E.x+B.x)/2-A,R=(E.z+B.z)/2-c,k=Fc(R,S),M=Hc(B.x-E.x,B.z-E.z)/2,_=Hc(S,R);if(_<2*M)return!1;let C=M/Hh(_*_-M*M),Q=_+M,T=(B.y-f+k0)/x,L=p?k-m:Fc(R0(k-m-d*Wo/2),M0(k-m-d*Wo/2))+d*Wo/2,F=ai((L-C)/d)-1,D=Fh((L+C)/d)+1;if(!p&&(F<0||D>=Wo))return!1;for(let z=F;z<=D;z++){let P=(z%Wo+Wo)%Wo;if(!(h[P*si+I]>T)||u[P]&&Q>u[P]-1)return!1}return!0}return{from:b,hides:g}}var Ph=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],Kv=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],Yv=[7,4,9,9,4,11,4,0,11,11,0,13],Nc=[Ph,Kv,Yv];function Gh(e,t){let n=0,o=e.length*16;for(;n<o;){let a=n+o>>1;e[a>>4]>t?o=a:n=a+1}return n*3}function Wh(e,t,n){let o=e.index.array,a=o.length/48;if(!a||a>65536||!Number.isInteger(a))return null;let i=new Uint32Array(a),s=new Float32Array(a);for(let c=0;c<a;c++){let m=c*48,d=o[m];for(let p=1;p<48;p++)if(o[m+p]!==d+Ph[p])return null;let v=Math.min(4095,Math.max(0,t(d)*4096|0));i[c]=v<<16|c}i.sort();for(let c=0;c<a;c++)s[c]=t(o[(i[c]&65535)*48]);let l=Gh(s,n),h=l/48,u=[],A=0;for(let c of Nc)u.push(A),A+=h*c.length;let f=new o.constructor(A);for(let c=0;c<h;c++){let m=o[(i[c]&65535)*48];Nc.forEach((d,v)=>{for(let p=0;p<d.length;p++)f[u[v]+c*d.length+p]=m+d[p]})}return e.setIndex(new e.index.constructor(f,1)),{split:l,seeds:s,at:u}}function T0(e,{split:t,seeds:n,at:o},a,i,s){let l=Gh(n,a)/48,h=s?2:Math.min(2,Math.floor(i)),u=Nc[h].length,A=h<2&&l*48===t?Math.floor(l*(i-h)):0;e.setDrawRange(o[h]+A*u,(l-A)*u+(A?A*Nc[h+1].length:0))}function Uh(e,t){let n=e.index.array,o=n.length/3,a=new Float32Array(o);for(let A=0;A<o;A++)a[A]=t(n[A*3]);let i=4096,s=new Uint32Array(i+1),l=A=>Math.min(i-1,Math.max(0,A*i|0));for(let A=0;A<o;A++)s[l(a[A])+1]++;for(let A=0;A<i;A++)s[A+1]+=s[A];let h=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),u=new Float32Array(o);for(let A=0;A<o;A++){let f=s[l(a[A])]++;h[f*3]=n[A*3],h[f*3+1]=n[A*3+1],h[f*3+2]=n[A*3+2],u[f]=a[A]}return e.setIndex(new Ne(h,1)),u}var Oh=(e,t)=>{let n=0,o=e.length;for(;n<o;){let a=n+o>>1;e[a]>t?o=a:n=a+1}return n*3},vs=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function qh({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:a=null}){let i={uLeafKeep:{value:e},uLeafScale:{value:n}},s=null,l=null,h=e,u=n,A=null,f=0;function c(v,p,w=!1){let b=v.geometry.index.count;if(A=w?Wh(v.geometry,p,e):null,l=A?null:Uh(v.geometry,p),s=v,m(h,u),A){let g=null,E=v.geometry;v.onBeforeShadow=()=>{g={...E.drawRange},T0(E,A,h,1,!0)},v.onAfterShadow=()=>{g&&E.setDrawRange(g.start,g.count),g=null}}console.info(`leaf cards: ${b/3} triangles sorted by seed; the main pass draws ${(v.geometry.drawRange.count/b*100).toFixed(0)} %`)}function m(v,p,w=!1){i.uLeafKeep.value=v,i.uLeafScale.value=p,A?T0(s.geometry,A,v,f,w):s&&s.geometry.setDrawRange(0,Oh(l,v))}function d(v,p=0){if(f=a?vs(10,17,v)+vs(18,30,v):vs(Math.max(10,.017*p),Math.max(18,.034*p),v)+vs(Math.max(28,.049*p),Math.max(52,.096*p),v),a){let w=vs(a.from,a.to,v);h=e+(a.keep-e)*w,u=Math.min(Math.sqrt(.76/h),n)}return h}return{uniforms:i,attach:c,update:d,main:()=>m(h,u),mirror:()=>m(Math.min(t,h*(t/e)),a?u:o,!0),keep:e}}function Vh({near:e=1,far:t=.3,from:n=40,to:o=90}){let a=[];function i(l,h){let u=Uh(l.geometry,h);l.geometry.computeBoundingSphere(),a.push({o:l,seeds:u})}function s(l){for(let{o:h,seeds:u}of a){let A=h.geometry.boundingSphere.center.clone().applyMatrix4(h.matrixWorld),f=Math.hypot(l.position.x-A.x,l.position.z-A.z)-h.geometry.boundingSphere.radius*h.getWorldScale(new j).x;h.geometry.setDrawRange(0,Oh(u,e+(t-e)*vs(n,o,f)))}}return{attach:i,update:s}}var Kh=!1;function cr(e){Kh||(Kh=!0,ro({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function Yh(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function jh(e){addEventListener("error",()=>{Yh()&&cr("The island could not load.")}),addEventListener("unhandledrejection",()=>{Yh()&&cr("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),cr("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function Jh(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}var Lt={uniform:{value:new j(0,0,-1)},reach:5.4,step:.6,on:!0,sync:!1,whole:!1},jv=Lt.step.toFixed(2),Jv=10,D0=8,Zo=36,hn=12,Xv=e=>e!==0&&(e&1)===0,Zh=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,em=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function tm(e,t,n,o,a,i){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let s=o+Math.min(e.getY(t),e.getY(t+1))*i.y-a;if(!(s>.05&&s<.8))return 0;for(let l=t;l<t+2;l++)e.setY(l,e.getY(l)-(s+.02)/i.y);return s}function om(e,t,n){let o=a=>Math.max(-32767,Math.min(32767,Math.round(a)));for(let a=0;a<t.length;a++){let i=3*(t[a]+n[a]-2),s=i+3,l=i-6,h=i-3,u=0,A=0;for(let c=0;c<3;c++){let m=e[i+c]+e[s+c]-e[l+c]-e[h+c],d=e[s+c]-e[i+c];u+=m*m/4,A+=d*d}let f=Math.min(.8,.9*Math.sqrt(A)/Math.max(1,Math.sqrt(u)));for(let c=0;c<3;c++){let m=(e[i+c]+e[s+c])/2,d=m+f*(m-(e[l+c]+e[h+c])/2),v=.03*(e[s+c]-e[i+c]);e[i+c]=o(d-v),e[s+c]=o(d+v)}}}function $v(e,t,n,o){let a=n.length/4,i=0,s=f=>{for(let c=0;c<a;)Xv(n[c*4+3])?((e[(c+6)*3+1]||e[(c+7)*3+1])&&f(c),c+=D0):c++};s(()=>i++);let l=new Int16Array(i*Zo),h=new Uint8Array(i*hn),u=new Float32Array(i),A=0;return s(f=>{let c=A*Zo,m=A*hn;for(let d=f;d<f+D0;d++)l[c++]=e[d*3],l[c++]=e[d*3+1],l[c++]=e[d*3+2],l[c++]=d-f&1?d-f===1?o[f]-32768:0:Math.round(t[d*4+3]*32767/255);for(let d=0;d<4;d++)l[c++]=n[f*4+d];for(let d=f;d<f+D0;d+=2)for(let v=0;v<3;v++)h[m++]=t[d*4+v]+t[d*4+4+v]+1>>1;u[A++]=o[f]/65535}),{count:i,shape:l,tint:h,own:u}}var nm="swA swB swC swD swE swF swG swH".split(" "),rm=`
  uniform vec3 uSward;
  #ifdef SWARD
  uniform vec3 uRootC, uRootH; attribute vec4 _root3q;
  attribute vec4 ${nm.join(", ")}, swT0, swT1, swT2;
  vec3 swPos, swTint; vec4 _height4; float _phase;
  #define position swPos


  void swardPoint() {
    float t = float(gl_VertexID >> 1) / float(SWARD), u = 1. - t, at = 3. * t, off = distance(cameraPosition.xz, uRootC.xz + uRootH.xz * _root3q.xz), far = sqrt(max(uSward.z, .01)) - ${jv}, away = smoothstep(.66 * far, far, off);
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
`,am=`
  #ifdef BLADE_NEAR
  { vec2 off = _root - uSward.xy; bool here = dot(off, off) < uSward.z && mod(floor(_root3q.w * 32767. + .5), 2.) < .5 && uMirror < .5;
    #ifdef SWARD
    here = !here;
    #endif
    if (here) transformed.xyz = vec3(0., -1.0e4, 0.); }
  #endif
`;function Zv(e,t,n,o){let a=c=>{let m=Math.sin(n*917.3+c*78.2)*43758.5;return m-Math.floor(m)},i=1.5*(a(1)-.5),s=Math.cos(i)*(.78+.18*a(2)),l=Math.sin(i)*(.78+.18*a(2)),h=6.2832*a(3),u=.08+.11*a(4),A=.74+.24*a(5);for(let c=t;c<t+32;c+=4){let m=e[c],d=e[c+2];e[c]=s*m+l*d,e[c+1]*=A,e[c+2]=s*d-l*m}e[t+15]=32767;let f=(c,m)=>{e[t+c]=Math.max(-32767,Math.min(32767,e[t+c]+m/o[c-32]))};f(32,u*Math.cos(h)),f(33,-.012),f(34,u*Math.sin(h))}function ex(e,t,n){let o=.8+.09*(n*13.7%1);for(let a=t;a<t+hn;a++)e[a]=Math.round(e[a]*(a%3===(t+2)%3?Math.min(1,o+.07):o))}var Xh=3,mn=12,Uo=1.2,tx=.9,ox=(e,t)=>e*e+t*t<Uo*Uo?0:1+Math.min(mn-1,Math.floor((Math.atan2(t,e)/Math.PI+1)*mn/2)),lr=[2,3],nx=e=>e<lr[0]?0:e<lr[1]?1:2,$h=(e,t)=>e<0?0:e===0?Uo:e>lr.length?t:lr[e-1],rx=(e,t,n=Uo)=>[e,e+1].flatMap(o=>{let a=(o*2/mn-1)*Math.PI;return[n*Math.cos(Math.PI/mn),t/Math.cos(Math.PI/mn)].map(i=>[i*Math.cos(a),i*Math.sin(a)])}),ax=[[-Uo,-Uo],[-Uo,Uo],[Uo,-Uo],[Uo,Uo]];function sx(e,t,n,o,a,i,s,l=Uo){let h=t<0?ax:rx(t,a,l);return e.every(({normal:u,constant:A})=>h.some(([f,c])=>u.x*(n+f)+u.z*(o+c)+Math.max(u.y*i,u.y*s)+A>-tx))}function sm(e,t,{pairs:n=10,reach:o=Lt.reach,thick:a=!1,sync:i=!1}={}){Lt.reach=o,Lt.sync=i;let s=e.getContext(),l=new tt,h=new po,u=new Map,A=new Fe(1e6,1e6),f=null,c=null,m=0,d=[],v=[],p=[],w,b,g=!0,E=0,B=0,r=[];function y(M){let _=[],C=new Ne(new Float32Array(n*6),3);m=M;for(let T=2;T<n*2;T+=2)_.push(T-2,T-1,T,T-1,T+1,T);w=new kl(new Int16Array(M*Zo),Zo),b=new kl(new Uint8Array(M*hn),hn);for(let T of[w,b])T.setUsage(Mi);let Q=new pA(_,1);return Array.from({length:mn+1},()=>Array.from({length:lr.length+1},()=>{let T=new kA;return T.setIndex(Q),T.setAttribute("position",C),T.boundingSphere=new Ut,x(T,0,0),T}))}function x(M,_,C){let Q=_*Zo,T=_*hn;M.instanceCount=C,M.userData.from=_,M.userData.filled=B,nm.forEach((L,F)=>M.setAttribute(L,new qn(w,4,Q+F*4,!0))),M.setAttribute("_root3q",new qn(w,4,Q+32,!0));for(let L=0;L<3;L++)M.setAttribute("swT"+L,new qn(b,4,T+L*4,!0))}function I(M){return c||(c=M.clone(),c.onBeforeCompile=M.onBeforeCompile,Object.hasOwn(M,"customProgramCacheKey")&&(c.customProgramCacheKey=M.customProgramCacheKey),c.defines={...M.defines,SWARD:n-1},c.name=(M.name||"blade")+" sward",c)}function S(M){let _=M.mesh.geometry,C=_.attributes,Q=C.position.count,T=[C.position,C.color,C._root3q,C._phase].map(W=>e.isolaAttributes.get(W)?.buffer);if(T.some(W=>!W))return null;let L=[Q*6,Q*4,Q*8,Q*2],F=L.reduce((W,H)=>W+H),D=s.createBuffer(),z=0;s.bindBuffer(s.COPY_WRITE_BUFFER,D),s.bufferData(s.COPY_WRITE_BUFFER,F,s.STREAM_READ),T.forEach((W,H)=>{s.bindBuffer(s.COPY_READ_BUFFER,W),s.copyBufferSubData(s.COPY_READ_BUFFER,s.COPY_WRITE_BUFFER,0,z,L[H]),z+=L[H]}),s.bindBuffer(s.COPY_READ_BUFFER,null),s.bindBuffer(s.COPY_WRITE_BUFFER,null);let P=Lt.sync?null:s.fenceSync(s.SYNC_GPU_COMMANDS_COMPLETE,0);return s.flush(),{buffer:D,wait:P,n:Q,total:F,seen:E,blades:null}}function R(M){if(M.blades)return!0;if(M.wait){let Q=s.clientWaitSync(M.wait,0,0);if(Q!==s.ALREADY_SIGNALED&&Q!==s.CONDITION_SATISFIED)return!1;s.deleteSync(M.wait)}let _=new ArrayBuffer(M.total),C=M.n;return s.bindBuffer(s.COPY_READ_BUFFER,M.buffer),s.getBufferSubData(s.COPY_READ_BUFFER,0,new Uint8Array(_)),s.bindBuffer(s.COPY_READ_BUFFER,null),s.deleteBuffer(M.buffer),M.buffer=M.wait=null,M.blades=$v(new Int16Array(_,0,C*3),new Uint8Array(_,C*6,C*4),new Int16Array(_,C*10,C*4),new Uint16Array(_,C*18,C)),g=!0,!0}function k(M,_,C){let Q=t.c.value,T=t.h.value,L=[T.x/32767,T.y/32767,T.z/32767],F=Lt.reach*Lt.reach,D=Math.ceil(Lt.reach*3),z=Array.from({length:(mn+1)*D},()=>[]),P=0,W=0;if(C.forEach(({blades:N},G)=>{for(let U=0;U<N.count;U++){let q=U*Zo+32,V=Q.x+L[0]*N.shape[q]-M,O=Q.z+L[2]*N.shape[q+2]-_,Y=V*V+O*O;if(Y>=F)continue;let te=Math.sqrt(Y);N.own[U]<=Math.max(Pi(Math.max(0,te-1)),Pi(te),Pi(te+1))+1e-4&&(z[ox(V,O)*D+Math.floor(te*3)].push(G*65536+U),P+=a?2:1)}}),P>m){for(let N of r.flat())N.dispose();r=y(Math.ceil(P*1.35)),f.children.forEach((N,G)=>{N.geometry=r[G][0]})}let H=lr.length+1;B++,p=Array((mn+1)*H+1).fill(0),d=Array((mn+1)*H).fill(1e9),v=Array((mn+1)*H).fill(-1e9);for(let N=0;N<z.length;N++){let G=N%D,U=Math.floor(N/D)*H+nx((G+.5)/3);(G===0||G===lr[0]*3||G===lr[1]*3)&&(p[U]=W);for(let q of z[N]){let V=C[q>>>16].blades,O=q&65535,Y=Q.y+L[1]*V.shape[O*Zo+33];Y<d[U]&&(d[U]=Y),Y>v[U]&&(v[U]=Y);for(let te=0;te<=+a;te++)w.array.set(V.shape.subarray(O*Zo,(O+1)*Zo),W*Zo),b.array.set(V.tint.subarray(O*hn,(O+1)*hn),W*hn),te&&(Zv(w.array,W*Zo,V.own[O],L),ex(b.array,W*hn,V.own[O])),W++}}for(let[N,G]of[[w,Zo],[b,hn]])N.clearUpdateRanges(),N.addUpdateRange(0,P*G),N.needsUpdate=!0;p[(mn+1)*H]=P,A.set(M,_),g=!1}return{get mesh(){return f},held:u,state:Lt,material:I,update(M){let _=Lt.uniform.value,C=an[0];if(!C?.near||!C.mesh.parent)return;if(!f){f=new Ot,f.name="near_sward",f.matrixAutoUpdate=!1,f.matrix.copy(C.mesh.matrix),C.mesh.parent.add(f),r=y(1024);for(let[N]of r){let G=new Ie(N,I(C.near));G.name="near_sward",G.renderOrder=-1,G.castShadow=G.frustumCulled=G.matrixAutoUpdate=!1,G.raycast=()=>{},G.layers.set(Xh),f.add(G)}f.updateMatrixWorld(!0)}c.clippingPlanes!==C.near.clippingPlanes&&(c.clippingPlanes=C.near.clippingPlanes,c.clipIntersection=C.near.clipIntersection,c.needsUpdate=!0),E++;let{x:Q,y:T,z:L}=M.position,F=Lt.reach+Lt.step,D=[],z=Lt.on,P=!1;if(Lt.on)for(let N of an){let{min:G,max:U}=N.c,q=Math.max(G[0]-Q,0,Q-U[0]),V=Math.max(G[1]-T,0,T-U[1]),O=Math.max(G[2]-L,0,L-U[2]);if(q*q+V*V+O*O>F*F)continue;P=!0;let Y=u.get(N);if(!Y){if(Y=S(N),!Y){z=!1;continue}u.set(N,Y)}Y.seen=E,R(Y)?D.push(Y):z=!1}let W=Math.hypot(Q-A.x,L-A.y);if(z&&P&&(g||W>Lt.step)){k(Q,L,D);for(let[N,G]of u)u.size>Jv&&G.seen!==E&&G.blades&&u.delete(N)}let H=Lt.on&&P&&Math.hypot(Q-A.x,L-A.y)<1.2&&p.at(-1)>0;if(_.set(A.x,A.y,H?Lt.reach*Lt.reach:-1),f.visible=H,H){M.layers.enable(Xh),M.updateMatrixWorld(),h.setFromProjectionMatrix(l.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse));let N=lr.length+1;f.children.forEach((G,U)=>{let q=-1,V=0;for(let ee=0,ae=U*N;ee<N;ee++,ae++)p[ae+1]>p[ae]&&(Lt.whole||sx(h.planes,U-1,A.x,A.y,$h(ee+1,Lt.reach),d[ae]-.05,v[ae],$h(ee,Lt.reach)))&&(q<0&&(q=ee),V=ee);if(G.visible=q>=0,!G.visible)return;let O=r[U][q],Y=p[U*N+q],te=p[U*N+V+1]-Y;(O.userData.from!==Y||O.userData.filled!==B)&&x(O,Y,te),O.instanceCount=te,G.geometry=O})}}}}var ix=2.823529411764706,cx=2,lx=130,z0=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function im(e,t,n=0,o=65536){let{nb:a,cnt:i,pat:s,root:l,phase:h,pos:u,hf:A,col:f}=e,c=new Uint32Array(a+1),m=new Map,d=new Map;for(let B=0;B<a;B++)c[B+1]=c[B]+i[B];let v=B=>s[B]*16+i[B],p=(B,r)=>(B+512)*1024+r+512,w=B=>[l[B*3]*1,l[B*3+2]*.68];for(let B=0;B<a;B++)if(h[B]<t){let[r,y]=w(B),x=p(Math.floor(r/256),Math.floor(y/256)),I=m.get(x);I||m.set(x,I=[]),I.push(B),I=d.get(v(B)),I||d.set(v(B),I=[]),I.push(B)}let b=new Float32Array(a);for(let B=0;B<a;B++)if(h[B]<t){let r=255;for(let y=c[B];y<c[B+1];y++)r=Math.min(r,A[y*4]);b[B]=r*ix}let g=(B,r,y)=>{let x=l[B*3+1]*.033,I=Math.floor(r/256),S=Math.floor(y/256),R=0,k=0;for(let M=I-1;M<=I+1;M++)for(let _=S-1;_<=S+1;_++)for(let C of m.get(p(M,_))||[]){if(b[C]>600)continue;let Q=l[C*3]*1-r,T=l[C*3+2]*.68-y,L=1/(Q*Q+T*T+900);R+=L*(l[C*3+1]*.033-b[C]),k+=L}return k?x-R/k:0},E=0;for(let B=0;B<a;B++){if(h[B]<t||h[B]>=o)continue;let[r,y]=w(B),x=z0(n+B),I=z0(n+B+1540483477),S=x*6.283185307179586,R=380+380*I,k=r+R*Math.cos(S),M=y+R*Math.sin(S),_=v(B),C=-1,Q=1/0,T=Math.floor(k/256),L=Math.floor(M/256),F=g(B,r,y);if(F>lx)continue;for(let G=0;G<=3&&(G-1)*256<Q;G++)for(let U=T-G;U<=T+G;U++)for(let q=L-G;q<=L+G;q++)if(Math.max(Math.abs(U-T),Math.abs(q-L))===G)for(let V of m.get(p(U,q))||[]){if(v(V)!==_)continue;let O=Math.hypot(l[V*3]*1-k,l[V*3+2]*.68-M)+cx*Math.abs(b[V]-F);O<Q&&(Q=O,C=V)}if(C<0){let G=d.get(_);if(!G)continue;C=G[Math.floor(I*G.length)]}let D=(z0(n+B+461845907)-.5)*.9,z=Math.cos(D),P=Math.sin(D),W=c[B]*4,H=c[C]*4,N=i[B]*4;for(let G=0;G<N;G+=4){let U=u[H+G],q=u[H+G+2];u[W+G]=Math.round(z*U+P*q),u[W+G+1]=u[H+G+1],u[W+G+2]=Math.round(z*q-P*U),A[W+G]=A[H+G],f[W+G]=f[H+G],f[W+G+1]=f[H+G+1],f[W+G+2]=f[H+G+2]}E++}return E}var H0="ISOLA_meadow_codec",fx=843271497,L0=11,Pc=1<<L0,cm=1<<23,Gc=64,F0=Gc+88,Ax=0,ux=1,dx=11,hx=12,mx=13,px=14,gx=24,um=32,dm=um+128,hm=dm+64,mm=hm+48,lm=mm+8;var fm=e=>e>>>1^-(e&1),vx=255/720,pm=8192,N0=32768,xx=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function Wc(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function Oc(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function Uc(e,t,n,o,a){let i=Oc(e,t,n,a),s=n-.5-i*o,l=n+.5-i*o,h=s>e[t]?s:e[t],u=l<e[t+1]?l:e[t+1];return h<u?(e[t]=h,e[t+1]=u,!0):(e[t]=s,e[t+1]=l,!1)}var yx=(e,t)=>e>>t&1&&e>>t+1===0;function _0(e,t,n,o,a,i,s){let l=new Float64Array(2),h=!1;for(let u=0;u<n;u++){if(yx(s,u))continue;if(!h){Wc(l,0,e[(t+u)*4+o]),h=!0;continue}let A=e[(t+u)*4+o],f=Oc(l,0,A,i),c=Math.round(f*a+l[0]),m=Math.round(f*a+l[1]);if(A!==c&&(A!==m||m===c)||!Uc(l,0,A,a,i))return 0}return 1}function wx(e,t,n){let o=255;for(let i=0;i<n;i++)e[(t+i)*4]<o&&(o=e[(t+i)*4]);let a=0;for(let i=0;i<n;i++)e[(t+i)*4]===o&&(a|=1<<i);return a}function Ex(e,t,n,o){let{nb:a,cnt:i,pat:s,root:l}=n,h=0,u=0,A=0;for(let c=0;c<a;c++){let m=i[c]=e.res(Ax,8,i[c]);s[c]=e.res(ux+(m<9?m:9),0,s[c]),h=l[c*3]=e.res(dx,h,l[c*3]),u=l[c*3+1]=e.res(hx,u,l[c*3+1]),A=l[c*3+2]=e.res(mx,A,l[c*3+2])}let f=new Uint32Array(a+1);for(let c=0;c<a;c++)f[c+1]=f[c]+i[c];Am(e,n,o,f,!0),t&&Am(t,n,o,f,!1)}function Am(e,t,n,o,a){let{nb:i,cnt:s,pat:l,phase:h,pos:u,hf:A,col:f}=t,c=e.enc,m=n.w,d=n.cw,v=n.cs,p=[n.step[0],n.step[2],n.step[1]],w=p.map(S=>1/S),b=new Float64Array(24),g=new Float64Array(32),E=new Float64Array(6),B=new Float64Array(3),r=[];for(let S of Object.keys(m)){let R=new Float64Array(256);m[S].forEach((k,M)=>{k&&k.forEach((_,C)=>_.forEach((Q,T)=>{R[(M*4+C)*8+T]=Q}))}),r[S]=R}let y=128,x=128,I=128;for(let S=0;S<i;S++){if(h[S]<pm!==a)continue;let R=o[S],k=s[S],M=l[S],_=M===0&&k===8?0:1,C=r[M],Q=d[M],T=e.res(px+(k<9?k:9),3,c?wx(A,R,k):0),L=e.res(gx+_,5,c?_0(u,R,k,0,p[0],w[0],T)|_0(u,R,k,1,p[1],w[1],T)<<1|_0(u,R,k,2,p[2],w[2],T)<<2:0),F=0,D=0,z=0,P=!1;for(let N=0;N<k;N++){let G=(R+N)*4,U=T>>N&1,q=U&&T>>N+1===0,V=um+(_*8+(N<7?N:7))*8;if(q)u[G]=e.res(V+6,-F,u[G]),u[G+2]=e.res(V+6,-z,u[G+2]),u[G+1]=e.res(V+6,-D,u[G+1]);else{if(N===0)B[0]=0,B[1]=0,B[2]=0;else if(C){let ee=b[0],ae=b[1],oe=b[2],Z=N*32;for(let $=1;$<N;$++){let me=g[$*4],he=g[$*4+1],ue=g[$*4+2],ge=C[Z+$-1],le=C[Z+8+$-1];ee+=ge*me-le*ue,oe+=ge*ue+le*me,ae+=C[Z+16+$-1]*he+C[Z+24+$-1]*g[$*4+3]}B[0]=ee,B[1]=ae,B[2]=oe}else B[0]=b[(N-1)*3],B[1]=b[(N-1)*3+1],B[2]=b[(N-1)*3+2];for(let ee=0;ee<3;ee++){let ae=G+ee;if(P&&L>>ee&1){let oe=p[ee],Z=e.res(V+3+ee,Oc(E,ee*2,B[ee],w[ee]),c?Oc(E,ee*2,u[ae],w[ee]):0),$=Z*oe+E[ee*2],me=Z*oe+E[ee*2+1],he=Math.round($),ue=Math.round(me);if(he===ue)u[ae]=he;else{let ge=(he+.5-$)/(me-$),le=ge<0?0:ge>=1?7:Math.floor(ge*8);u[ae]=he+e.res(mm+le,0,u[ae]-he)}}else u[ae]=e.res(V+ee,Math.round(B[ee]),u[ae])}}let O=u[G],Y=u[G+1],te=u[G+2];if(b[N*3]=O,b[N*3+1]=Y,b[N*3+2]=te,N){let ee=O-b[0],ae=te-b[2];g[N*4]=ee,g[N*4+1]=Y-b[1],g[N*4+2]=ae,g[N*4+3]=Math.sqrt(ee*ee+ae*ae)}U&&(F+=O,D+=Y,z+=te),!q&&(P?(L&1&&Uc(E,0,O,p[0],w[0]),L&2&&Uc(E,2,Y,p[1],w[1]),L&4&&Uc(E,4,te,p[2],w[2])):(Wc(E,0,O),Wc(E,2,Y),Wc(E,4,te),P=!0))}let W=-1;for(let N=0;N<k;N++){let G=(R+N)*4,U=T>>N&1,q=dm+(_*8+(N<7?N:7))*4,V;if(U&&W>=0)V=e.res(q,W,A[G]);else{let O=-1,Y=-1;for(let ee=N-1;ee>=0;ee--){let ae=A[(R+ee)*4];if(ae>0&&ae<255){O=ee;break}Y<0&&(Y=ee)}let te=O>=0?1:2;if(O<0&&(O=Y),O>=0){let ee=Math.round(A[(R+O)*4]+vx*(b[N*3+1]-b[O*3+1]));ee=ee<0?0:ee>255?255:ee,V=e.res(q+te,ee,A[G])}else V=e.res(q+3,0,A[G])}A[G]=V,U&&W<0&&(W=V)}let H=R*4;for(let N=0;N<k;N++){let G=(R+N)*4,U=_*8+(N<7?N:7),q=hm+U*3,V=Q&&Q[N],O,Y,te;if(N===0)O=x,Y=y,te=I;else if(V){let me=f[H],he=f[H+1],ue=f[H+2],ge=V[0],le=V[1],Me=V[2];Y=me+ge[N-1],O=he+le[N-1],te=ue+Me[N-1];for(let ze=1;ze<N;ze++){let ke=H+ze*4;Y+=ge[ze-1]*(f[ke]-me),O+=le[ze-1]*(f[ke+1]-he),te+=Me[ze-1]*(f[ke+2]-ue)}}else Y=f[G-4],O=f[G-3],te=f[G-2];let ee=e.res(q+1,Math.round(O),f[G+1]),ae=ee-O,oe=v[U],Z=e.res(q,Math.round(Y+oe[0]*ae),f[G]),$=e.res(q+2,Math.round(te+oe[1]*ae),f[G+2]);f[G]=Z,f[G+1]=ee,f[G+2]=$,N===0&&(y=Z,x=ee,I=$)}}}function gm(e){let t=0,n=()=>{let s=0,l=0,h;do h=e[t++],s+=(h&127)*2**l,l+=7;while(h&128);return s},o=new Uint32Array(lm*F0),a=new Uint8Array(lm*Pc),i=n();for(let s=0;s<i;s++){let l=n(),h=n(),u=0,A=0;for(let f=0;f<h;f++){u+=n();let c=n();o[l*F0+u]=c|A<<16,a.fill(u,l*Pc+A,l*Pc+A+c),A+=c}}return{fc:o,lut:a}}var qc=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,a=o&Pc-1,i=this.lut[t<<L0|a],s=this.fc[t*F0+i];if(o=(s&65535)*(o>>>L0)+a-(s>>>16),o<cm){let u=this.buf;do o=(o<<8|u[this.p++])>>>0;while(o<cm)}if(this.x=o,i<Gc)return n+fm(i);let l=i-Gc,h=l>>2;return n+fm(((4|l&3)<<h|this.raw(h))+Gc-4)}};function vm(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==fx)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),a=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return a.body=8+o,a}function bx(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function xm(e,t,n,o,a,i=!1){let s=bx(n.nb,n.nv);for(let l=0;l<n.nb;l++)s.phase[l]=xx(n.b0+l);return Ex(new qc(e,o.rans,o.bits),a?new qc(e,a.rans,a.bits):null,s,t),i&&!a&&im(s,pm,n.b0,i===!0?65536:i),Bx(s)}var ym={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function Bx(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),a=new Uint8Array(t*4),i=new Uint8Array(t*4);for(let s=0;s<t;s++)n[s*4]=e.root[s*3],n[s*4+1]=e.root[s*3+1],n[s*4+2]=e.root[s*3+2],o[s*2]=e.phase[s],a[s*4]=e.cnt[s],i[s*4]=e.pat[s];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:a.buffer,pattern:i.buffer}}function P0(e,t,n,o){let a=t instanceof Uint8Array?t:new Uint8Array(t),i=e.body+e.tablesLength+o.a,s={rans:a.subarray(i,i+o.aRans),bits:a.subarray(i+o.aRans,i+o.aRans+o.aBits)},l=null;if(n){let h=n instanceof Uint8Array?n:new Uint8Array(n);l={rans:h.subarray(o.b,o.b+o.bRans),bits:h.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a:s,b:l}}function G0(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}function Ix(e){let t={},n=[];for(let[o,[a,i,s]]of Object.entries(ym)){let l=a*i,h=s==="b",u=new Uint8Array((h?e.nb:e.nv)*l);n.push({name:o,dst:u,stride:l,blade:h}),t[o]=u.buffer}return{views:t,put(o,a){let i=e.segments[o];for(let{name:s,dst:l,stride:h,blade:u}of n)l.set(new Uint8Array(a[s]),(u?i.b0:i.v0)*h)}}}var wm=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function Cx(e,t,{workerUrl:n,workers:o=4,twins:a=!1}={}){let i=vm(e),s=i.segments,l=Math.min(s.length,o),h=Ix(i),u=async()=>{let f=gm(G0(i,e));for(let[c,m]of s.entries()){await new Promise(p=>setTimeout(p,0));let{a:d,b:v}=P0(i,e,t,m);h.put(c,xm(f,i.params,m,d,v,a))}return{header:i,views:h.views}};if(!n||l<1||typeof Worker>"u")return u();let A=[];try{await new Promise((f,c)=>{let m=0,d=0,v=p=>{if(m>=s.length)return;let w=m++,{a:b,b:g}=P0(i,e,t,s[w]),E={i:w,seg:s[w],params:i.params,twins:a,a:wm(b),b:wm(g)};p.tables||(E.tables=G0(i,e).slice(),p.tables=!0),p.postMessage(E,[E.a.rans.buffer,E.a.bits.buffer,...E.b?[E.b.rans.buffer,E.b.bits.buffer]:[],...E.tables?[E.tables.buffer]:[]])};for(let p=0;p<l;p++){let w=new Worker(n,{type:"module"});w.onmessage=({data:b})=>{if(b.error){c(new Error("meadow worker: "+b.error));return}try{h.put(b.i,b.views)}catch(g){c(g);return}++d===s.length?f():v(w)},w.onerror=b=>c(b.error||new Error("meadow worker: "+(b.message||"failed to start"))),A.push(w),v(w)}})}catch(f){return console.warn("meadow: decoding on the main thread ("+f.message+")"),u()}finally{for(let f of A)f.terminate()}return{header:i,views:h.views}}var Vc=class{constructor(t,n){this.name=H0,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[H0];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let a=performance.now();return Cx(o,this.opts.rest,this.opts).then(i=>(this.ms=performance.now()-a,i))})),this.decoded.then(o=>o.views[n.stream])):null}};async function Em(e,t,n,o){let a=new Uint32Array(e.count+1),i=new Uint16Array(e.count),s=0;for(let l=0;l<e.count;l++){l&&!(l&16383)&&await o();let h=e.getX(l);a[l+1]=a[l]+h,i[l]=Math.round(t.getX(l)*65535),(!n||i[l]<32768||i[l]===65535)&&(s+=h)}return{fileStart:a,bph:i,capacity:s}}async function bm(e,t,n,o,a=!1){let i=e.position,s=e.color,l=e._height4;if(Object.keys(e).length!==3||!i?.normalized||!s?.normalized||!l?.normalized||i.itemSize!==3||s.itemSize!==3||l.itemSize!==4||i.data?.stride!==4||s.data?.stride!==4||i.offset||s.offset||l.isInterleavedBufferAttribute||i.count!==s.count||i.count!==l.count||!(i.array instanceof Int16Array&&s.array instanceof Uint8Array&&l.array instanceof Uint8Array))return null;let h=i.array,u=s.array,A=l.array,f=t.length-1,c=t[f],m=a||c===i.count,d=m?h:new Int16Array(3*c),v=m?u:new Uint8Array(4*c);function p(w,b){let g=3*t[w],E=4*t[w];for(let B=w;B<b;B++){let r=4*t[B+1];for(let y=4*n[B];E<r;y+=4)d[g++]=h[y],d[g++]=h[y+1],d[g++]=h[y+2],v[E++]=u[y],v[E++]=u[y+1],v[E++]=u[y+2],v[E++]=A[y]}}for(let w=0;w<f;w+=8192)w&&await o(),p(w,Math.min(w+8192,f));return{position:new Ne(d.subarray(0,3*c),3,!0),paint(w,b,g){let E=new wA(v.subarray(4*b,4*g),4);w.setAttribute("color",new qn(E,3,0,!0)),w.setAttribute("_height4",new qn(E,1,3,!0))}}}var Sx=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:o,msg:a,transfer:i}=this.queue.shift();this.workersResolve[e]=o,this.workers[e].postMessage(a,i)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let o=this._getIdleWorker();o!==-1?(this._initWorker(o),this.workerStatus|=1<<o,this.workersResolve[o]=n,this.workers[o].postMessage(e,t)):this.queue.push({resolve:n,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},Mx=0,Bm=2,Qx=1,Im=2,Rx=0,kx=1,Tx=10,Dx=0,Mm=9,Qm=15,Rm=16,km=22,Tm=37,Dm=43,zm=76,_m=83,Lm=97,Fm=100,Hm=103,Nm=109,Pm=165,Gm=166,zx=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},ii=class{constructor(e,t,n,o){this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=o,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,o=0;for(;this._dataView.getUint8(this._offset)!==t&&o<e;)o++,this._offset++;return o<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,o)}},qE=new Uint8Array([0]),vo=[171,75,84,88,32,50,48,187,13,10,26,10];function Cm(e){return typeof TextDecoder<"u"?new TextDecoder().decode(e):Buffer.from(e).toString("utf8")}function _x(e){let t=new Uint8Array(e.buffer,e.byteOffset,vo.length);if(t[0]!==vo[0]||t[1]!==vo[1]||t[2]!==vo[2]||t[3]!==vo[3]||t[4]!==vo[4]||t[5]!==vo[5]||t[6]!==vo[6]||t[7]!==vo[7]||t[8]!==vo[8]||t[9]!==vo[9]||t[10]!==vo[10]||t[11]!==vo[11])throw new Error("Missing KTX 2.0 identifier.");let n=new zx,o=17*Uint32Array.BYTES_PER_ELEMENT,a=new ii(e,vo.length,o,!0);n.vkFormat=a._nextUint32(),n.typeSize=a._nextUint32(),n.pixelWidth=a._nextUint32(),n.pixelHeight=a._nextUint32(),n.pixelDepth=a._nextUint32(),n.layerCount=a._nextUint32(),n.faceCount=a._nextUint32();let i=a._nextUint32();n.supercompressionScheme=a._nextUint32();let s=a._nextUint32(),l=a._nextUint32(),h=a._nextUint32(),u=a._nextUint32(),A=a._nextUint64(),f=a._nextUint64(),c=new ii(e,vo.length+o,3*i*8,!0);for(let T=0;T<i;T++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+c._nextUint64(),c._nextUint64()),uncompressedByteLength:c._nextUint64()});let m=new ii(e,s,l,!0),d={vendorId:m._skip(4)._nextUint16(),descriptorType:m._nextUint16(),versionNumber:m._nextUint16(),descriptorBlockSize:m._nextUint16(),colorModel:m._nextUint8(),colorPrimaries:m._nextUint8(),transferFunction:m._nextUint8(),flags:m._nextUint8(),texelBlockDimension:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],bytesPlane:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],samples:[]},v=(d.descriptorBlockSize/4-6)/4;for(let T=0;T<v;T++){let L={bitOffset:m._nextUint16(),bitLength:m._nextUint8(),channelType:m._nextUint8(),samplePosition:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&L.channelType?(L.sampleLower=m._nextInt32(),L.sampleUpper=m._nextInt32()):(L.sampleLower=m._nextUint32(),L.sampleUpper=m._nextUint32()),d.samples[T]=L}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(d);let p=new ii(e,h,u,!0);for(;p._offset<u;){let T=p._nextUint32(),L=p._scan(T),F=Cm(L),D=p._scan(T-L.byteLength);n.keyValue[F]=F.match(/^ktx/i)?Cm(D):D,p._offset%4&&p._skip(4-p._offset%4)}if(f<=0)return n;let w=new ii(e,A,f,!0),b=w._nextUint16(),g=w._nextUint16(),E=w._nextUint32(),B=w._nextUint32(),r=w._nextUint32(),y=w._nextUint32(),x=[];for(let T=0;T<i;T++)x.push({imageFlags:w._nextUint32(),rgbSliceByteOffset:w._nextUint32(),rgbSliceByteLength:w._nextUint32(),alphaSliceByteOffset:w._nextUint32(),alphaSliceByteLength:w._nextUint32()});let I=A+w._offset,S=I+E,R=S+B,k=R+r,M=new Uint8Array(e.buffer,e.byteOffset+I,E),_=new Uint8Array(e.buffer,e.byteOffset+S,B),C=new Uint8Array(e.buffer,e.byteOffset+R,r),Q=new Uint8Array(e.buffer,e.byteOffset+k,y);return n.globalData={endpointCount:b,selectorCount:g,imageDescs:x,endpointsData:M,selectorsData:_,tablesData:C,extendedData:Q},n}var W0,fr,j0,U0={env:{emscripten_notify_memory_growth:function(e){j0=new Uint8Array(fr.exports.memory.buffer)}}},Lx=class{init(){return W0||(W0=typeof fetch<"u"?fetch("data:application/wasm;base64,"+Sm).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,U0)).then(this._init):WebAssembly.instantiate(Buffer.from(Sm,"base64"),U0).then(this._init),W0)}_init(e){fr=e.instance,U0.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!fr)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,o=fr.exports.malloc(n);j0.set(e,o),t=t||Number(fr.exports.ZSTD_findDecompressedSize(o,n));let a=fr.exports.malloc(t),i=fr.exports.ZSTD_decompress(a,t,o,n),s=j0.slice(a,a+i);return fr.exports.free(o),fr.exports.free(a),s}},Sm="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEEdCAAbiECCyAAQQh2IgEgAkEYbCIAQYwIaigCAGwgAEGICGooAgBqIgJBA3YgAmogAEGACGooAgAgAEGECGooAgAgAWxqSQs3ACAAIAMgBCAFQYAQEDMiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQMgVBuH8LC78DAQN/IwBBIGsiBSQAIAVBCGogAiADEAYiAhADRQRAIAAgAWoiB0F9aiEGIAUgBBAOIARBBGohAiAFLQACIQMDQEEAIAAgBkkgBUEIahAEGwRAIAAgAiAFQQhqIAMQAkECdGoiBC8BADsAACAFQQhqIAQtAAIQASAAIAQtAANqIgQgAiAFQQhqIAMQAkECdGoiAC8BADsAACAFQQhqIAAtAAIQASAEIAAtAANqIQAMAQUgB0F+aiEEA0AgBUEIahAEIAAgBEtyRQRAIAAgAiAFQQhqIAMQAkECdGoiBi8BADsAACAFQQhqIAYtAAIQASAAIAYtAANqIQAMAQsLA0AgACAES0UEQCAAIAIgBUEIaiADEAJBAnRqIgYvAQA7AAAgBUEIaiAGLQACEAEgACAGLQADaiEADAELCwJAIAAgB08NACAAIAIgBUEIaiADEAIiA0ECdGoiAC0AADoAACAALQADQQFGBEAgBUEIaiAALQACEAEMAQsgBSgCDEEfSw0AIAVBCGogAiADQQJ0ai0AAhABIAUoAgxBIUkNACAFQSA2AgwLIAFBbCAFQQhqEAobIQILCwsgBUEgaiQAIAILkgIBBH8jAEFAaiIJJAAgCSADQTQQCyEDAkAgBEECSA0AIAMgBEECdGooAgAhCSADQTxqIAgQIyADQQE6AD8gAyACOgA+QQAhBCADKAI8IQoDQCAEIAlGDQEgACAEQQJ0aiAKNgEAIARBAWohBAwAAAsAC0EAIQkDQCAGIAlGRQRAIAMgBSAJQQF0aiIKLQABIgtBAnRqIgwoAgAhBCADQTxqIAotAABBCHQgCGpB//8DcRAjIANBAjoAPyADIAcgC2siCiACajoAPiAEQQEgASAKa3RqIQogAygCPCELA0AgACAEQQJ0aiALNgEAIARBAWoiBCAKSQ0ACyAMIAo2AgAgCUEBaiEJDAELCyADQUBrJAALowIBCX8jAEHQAGsiCSQAIAlBEGogBUE0EAsaIAcgBmshDyAHIAFrIRADQAJAIAMgCkcEQEEBIAEgByACIApBAXRqIgYtAAEiDGsiCGsiC3QhDSAGLQAAIQ4gCUEQaiAMQQJ0aiIMKAIAIQYgCyAPTwRAIAAgBkECdGogCyAIIAUgCEE0bGogCCAQaiIIQQEgCEEBShsiCCACIAQgCEECdGooAgAiCEEBdGogAyAIayAHIA4QYyAGIA1qIQgMAgsgCUEMaiAOECMgCUEBOgAPIAkgCDoADiAGIA1qIQggCSgCDCELA0AgBiAITw0CIAAgBkECdGogCzYBACAGQQFqIQYMAAALAAsgCUHQAGokAA8LIAwgCDYCACAKQQFqIQoMAAALAAs0ACAAIAMgBCAFEDYiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQNAVBuH8LCyMAIAA/AEEQdGtB//8DakEQdkAAQX9GBEBBAA8LQQAQAEEBCzsBAX8gAgRAA0AgACABIAJBgCAgAkGAIEkbIgMQCyEAIAFBgCBqIQEgAEGAIGohACACIANrIgINAAsLCwYAIAAQAwsLqBUJAEGICAsNAQAAAAEAAAACAAAAAgBBoAgLswYBAAAAAQAAAAIAAAACAAAAJgAAAIIAAAAhBQAASgAAAGcIAAAmAAAAwAEAAIAAAABJBQAASgAAAL4IAAApAAAALAIAAIAAAABJBQAASgAAAL4IAAAvAAAAygIAAIAAAACKBQAASgAAAIQJAAA1AAAAcwMAAIAAAACdBQAASgAAAKAJAAA9AAAAgQMAAIAAAADrBQAASwAAAD4KAABEAAAAngMAAIAAAABNBgAASwAAAKoKAABLAAAAswMAAIAAAADBBgAATQAAAB8NAABNAAAAUwQAAIAAAAAjCAAAUQAAAKYPAABUAAAAmQQAAIAAAABLCQAAVwAAALESAABYAAAA2gQAAIAAAABvCQAAXQAAACMUAABUAAAARQUAAIAAAABUCgAAagAAAIwUAABqAAAArwUAAIAAAAB2CQAAfAAAAE4QAAB8AAAA0gIAAIAAAABjBwAAkQAAAJAHAACSAAAAAAAAAAEAAAABAAAABQAAAA0AAAAdAAAAPQAAAH0AAAD9AAAA/QEAAP0DAAD9BwAA/Q8AAP0fAAD9PwAA/X8AAP3/AAD9/wEA/f8DAP3/BwD9/w8A/f8fAP3/PwD9/38A/f//AP3//wH9//8D/f//B/3//w/9//8f/f//P/3//38AAAAAAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABEAAAASAAAAEwAAABQAAAAVAAAAFgAAABcAAAAYAAAAGQAAABoAAAAbAAAAHAAAAB0AAAAeAAAAHwAAAAMAAAAEAAAABQAAAAYAAAAHAAAACAAAAAkAAAAKAAAACwAAAAwAAAANAAAADgAAAA8AAAAQAAAAEQAAABIAAAATAAAAFAAAABUAAAAWAAAAFwAAABgAAAAZAAAAGgAAABsAAAAcAAAAHQAAAB4AAAAfAAAAIAAAACEAAAAiAAAAIwAAACUAAAAnAAAAKQAAACsAAAAvAAAAMwAAADsAAABDAAAAUwAAAGMAAACDAAAAAwEAAAMCAAADBAAAAwgAAAMQAAADIAAAA0AAAAOAAAADAAEAQeAPC1EBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAEAAAABQAAAAcAAAAIAAAACQAAAAoAAAALAAAADAAAAA0AAAAOAAAADwAAABAAQcQQC4sBAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABIAAAAUAAAAFgAAABgAAAAcAAAAIAAAACgAAAAwAAAAQAAAAIAAAAAAAQAAAAIAAAAEAAAACAAAABAAAAAgAAAAQAAAAIAAAAAAAQBBkBIL5gQBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAAAEAAAAEAAAACAAAAAAAAAABAAEBBgAAAAAAAAQAAAAAEAAABAAAAAAgAAAFAQAAAAAAAAUDAAAAAAAABQQAAAAAAAAFBgAAAAAAAAUHAAAAAAAABQkAAAAAAAAFCgAAAAAAAAUMAAAAAAAABg4AAAAAAAEFEAAAAAAAAQUUAAAAAAABBRYAAAAAAAIFHAAAAAAAAwUgAAAAAAAEBTAAAAAgAAYFQAAAAAAABwWAAAAAAAAIBgABAAAAAAoGAAQAAAAADAYAEAAAIAAABAAAAAAAAAAEAQAAAAAAAAUCAAAAIAAABQQAAAAAAAAFBQAAACAAAAUHAAAAAAAABQgAAAAgAAAFCgAAAAAAAAULAAAAAAAABg0AAAAgAAEFEAAAAAAAAQUSAAAAIAABBRYAAAAAAAIFGAAAACAAAwUgAAAAAAADBSgAAAAAAAYEQAAAABAABgRAAAAAIAAHBYAAAAAAAAkGAAIAAAAACwYACAAAMAAABAAAAAAQAAAEAQAAACAAAAUCAAAAIAAABQMAAAAgAAAFBQAAACAAAAUGAAAAIAAABQgAAAAgAAAFCQAAACAAAAULAAAAIAAABQwAAAAAAAAGDwAAACAAAQUSAAAAIAABBRQAAAAgAAIFGAAAACAAAgUcAAAAIAADBSgAAAAgAAQFMAAAAAAAEAYAAAEAAAAPBgCAAAAAAA4GAEAAAAAADQYAIABBgBcLhwIBAAEBBQAAAAAAAAUAAAAAAAAGBD0AAAAAAAkF/QEAAAAADwX9fwAAAAAVBf3/HwAAAAMFBQAAAAAABwR9AAAAAAAMBf0PAAAAABIF/f8DAAAAFwX9/38AAAAFBR0AAAAAAAgE/QAAAAAADgX9PwAAAAAUBf3/DwAAAAIFAQAAABAABwR9AAAAAAALBf0HAAAAABEF/f8BAAAAFgX9/z8AAAAEBQ0AAAAQAAgE/QAAAAAADQX9HwAAAAATBf3/BwAAAAEFAQAAABAABgQ9AAAAAAAKBf0DAAAAABAF/f8AAAAAHAX9//8PAAAbBf3//wcAABoF/f//AwAAGQX9//8BAAAYBf3//wBBkBkLhgQBAAEBBgAAAAAAAAYDAAAAAAAABAQAAAAgAAAFBQAAAAAAAAUGAAAAAAAABQgAAAAAAAAFCQAAAAAAAAULAAAAAAAABg0AAAAAAAAGEAAAAAAAAAYTAAAAAAAABhYAAAAAAAAGGQAAAAAAAAYcAAAAAAAABh8AAAAAAAAGIgAAAAAAAQYlAAAAAAABBikAAAAAAAIGLwAAAAAAAwY7AAAAAAAEBlMAAAAAAAcGgwAAAAAACQYDAgAAEAAABAQAAAAAAAAEBQAAACAAAAUGAAAAAAAABQcAAAAgAAAFCQAAAAAAAAUKAAAAAAAABgwAAAAAAAAGDwAAAAAAAAYSAAAAAAAABhUAAAAAAAAGGAAAAAAAAAYbAAAAAAAABh4AAAAAAAAGIQAAAAAAAQYjAAAAAAABBicAAAAAAAIGKwAAAAAAAwYzAAAAAAAEBkMAAAAAAAUGYwAAAAAACAYDAQAAIAAABAQAAAAwAAAEBAAAABAAAAQFAAAAIAAABQcAAAAgAAAFCAAAACAAAAUKAAAAIAAABQsAAAAAAAAGDgAAAAAAAAYRAAAAAAAABhQAAAAAAAAGFwAAAAAAAAYaAAAAAAAABh0AAAAAAAAGIAAAAAAAEAYDAAEAAAAPBgOAAAAAAA4GA0AAAAAADQYDIAAAAAAMBgMQAAAAAAsGAwgAAAAACgYDBABBpB0L2QEBAAAAAwAAAAcAAAAPAAAAHwAAAD8AAAB/AAAA/wAAAP8BAAD/AwAA/wcAAP8PAAD/HwAA/z8AAP9/AAD//wAA//8BAP//AwD//wcA//8PAP//HwD//z8A//9/AP///wD///8B////A////wf///8P////H////z////9/AAAAAAEAAAACAAAABAAAAAAAAAACAAAABAAAAAgAAAAAAAAAAQAAAAIAAAABAAAABAAAAAQAAAAEAAAABAAAAAgAAAAIAAAACAAAAAcAAAAIAAAACQAAAAoAAAALAEGgIAsDwBBQ",O0=new WeakMap,q0=0,V0,Aa=class ci extends MA{constructor(t){super(t),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Sx,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return this.workerConfig={astcSupported:await t.hasFeatureAsync("texture-compression-astc"),etc1Supported:await t.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await t.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await t.hasFeatureAsync("texture-compression-bc"),bptcSupported:await t.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await t.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-bc"),bptcSupported:t.hasFeature("texture-compression-bptc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let t=new _i(this.manager);t.setPath(this.transcoderPath),t.setWithCredentials(this.withCredentials);let n=t.loadAsync("basis_transcoder.js"),o=new _i(this.manager);o.setPath(this.transcoderPath),o.setResponseType("arraybuffer"),o.setWithCredentials(this.withCredentials);let a=o.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([n,a]).then(([i,s])=>{let l=ci.BasisWorker.toString(),h=["/* constants */","let _EngineFormat = "+JSON.stringify(ci.EngineFormat),"let _TranscoderFormat = "+JSON.stringify(ci.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(ci.BasisFormat),"/* basis_transcoder.js */",i,"/* worker */",l.substring(l.indexOf("{")+1,l.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([h])),this.transcoderBinary=s,this.workerPool.setWorkerCreator(()=>{let u=new Worker(this.workerSourceURL),A=this.transcoderBinary.slice(0);return u.postMessage({type:"init",config:this.workerConfig,transcoderBinary:A},[A]),u})}),q0>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),q0++}return this.transcoderPending}load(t,n,o,a){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let i=new _i(this.manager);i.setResponseType("arraybuffer"),i.setWithCredentials(this.withCredentials),i.load(t,s=>{if(O0.has(s))return O0.get(s).promise.then(n).catch(a);this._createTexture(s).then(l=>n?n(l):null).catch(a)},o,a)}_createTextureFrom(t,n){let{faces:o,width:a,height:i,format:s,type:l,error:h,dfdFlags:u}=t;if(l==="error")return Promise.reject(h);let A;if(n.faceCount===6)A=new CA(o,s,fo);else{let f=o[0].mipmaps;A=n.layerCount>1?new IA(f,a,i,n.layerCount,s,fo):new Ql(f,a,i,s,fo)}return A.minFilter=o[0].mipmaps.length===1?Wt:Si,A.magFilter=Wt,A.generateMipmaps=!1,A.needsUpdate=!0,A.colorSpace=Wm(n),A.premultiplyAlpha=!!(u&Qx),A}async _createTexture(t,n={}){let o=_x(new Uint8Array(t));if(o.vkFormat!==Dx)return Hx(o);let a=n,i=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:a},[t])).then(s=>this._createTextureFrom(s.data,o));return O0.set(t,{promise:i}),i}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),q0--,this}};Aa.BasisFormat={ETC1S:0,UASTC_4x4:1};Aa.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16};Aa.EngineFormat={RGBAFormat:Do,RGBA_ASTC_4x4_Format:iA,RGBA_BPTC_Format:cA,RGBA_ETC2_EAC_Format:sA,RGBA_PVRTC_4BPPV1_Format:nA,RGBA_S3TC_DXT5_Format:tA,RGB_ETC1_Format:rA,RGB_ETC2_Format:aA,RGB_PVRTC_4BPPV1_Format:oA,RGBA_S3TC_DXT1_Format:eA};Aa.BasisWorker=function(){let e,t,n,o=_EngineFormat,a=_TranscoderFormat,i=_BasisFormat;self.addEventListener("message",function(d){let v=d.data;switch(v.type){case"init":e=v.config,s(v.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:p,buffers:w,width:b,height:g,hasAlpha:E,format:B,dfdFlags:r}=l(v.buffer);self.postMessage({type:"transcode",id:v.id,faces:p,width:b,height:g,hasAlpha:E,format:B,dfdFlags:r},w)}catch(p){console.error(p),self.postMessage({type:"error",id:v.id,error:p.message})}});break}});function s(d){t=new Promise(v=>{n={wasmBinary:d,onRuntimeInitialized:v},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function l(d){let v=new n.KTX2File(new Uint8Array(d));function p(){v.close(),v.delete()}if(!v.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let w=v.isUASTC()?i.UASTC_4x4:i.ETC1S,b=v.getWidth(),g=v.getHeight(),E=v.getLayers()||1,B=v.getLevels(),r=v.getFaces(),y=v.getHasAlpha(),x=v.getDFDFlags(),{transcoderFormat:I,engineFormat:S}=f(w,b,g,y);if(!b||!g||!B)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!v.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");let R=[],k=[];for(let M=0;M<r;M++){let _=[];for(let C=0;C<B;C++){let Q=[],T,L;for(let D=0;D<E;D++){let z=v.getImageLevelInfo(C,D,M);M===0&&C===0&&D===0&&(z.origWidth%4!==0||z.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),B>1?(T=z.origWidth,L=z.origHeight):(T=z.width,L=z.height);let P=new Uint8Array(v.getImageTranscodedSizeInBytes(C,D,0,I));if(!v.transcodeImage(P,C,D,M,I,0,-1,-1))throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");Q.push(P)}let F=m(Q);_.push({data:F,width:T,height:L}),k.push(F.buffer)}R.push({mipmaps:_,width:b,height:g,format:S})}return p(),{faces:R,buffers:k,width:b,height:g,hasAlpha:y,format:S,dfdFlags:x}}let h=[{if:"astcSupported",basisFormat:[i.UASTC_4x4],transcoderFormat:[a.ASTC_4x4,a.ASTC_4x4],engineFormat:[o.RGBA_ASTC_4x4_Format,o.RGBA_ASTC_4x4_Format],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[i.ETC1S,i.UASTC_4x4],transcoderFormat:[a.BC7_M5,a.BC7_M5],engineFormat:[o.RGBA_BPTC_Format,o.RGBA_BPTC_Format],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[i.ETC1S,i.UASTC_4x4],transcoderFormat:[a.BC1,a.BC3],engineFormat:[o.RGBA_S3TC_DXT1_Format,o.RGBA_S3TC_DXT5_Format],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[i.ETC1S,i.UASTC_4x4],transcoderFormat:[a.ETC1,a.ETC2],engineFormat:[o.RGB_ETC2_Format,o.RGBA_ETC2_EAC_Format],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[i.ETC1S,i.UASTC_4x4],transcoderFormat:[a.ETC1],engineFormat:[o.RGB_ETC1_Format],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[i.ETC1S,i.UASTC_4x4],transcoderFormat:[a.PVRTC1_4_RGB,a.PVRTC1_4_RGBA],engineFormat:[o.RGB_PVRTC_4BPPV1_Format,o.RGBA_PVRTC_4BPPV1_Format],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0}],u=h.sort(function(d,v){return d.priorityETC1S-v.priorityETC1S}),A=h.sort(function(d,v){return d.priorityUASTC-v.priorityUASTC});function f(d,v,p,w){let b,g,E=d===i.ETC1S?u:A;for(let B=0;B<E.length;B++){let r=E[B];if(e[r.if]&&r.basisFormat.includes(d)&&!(w&&r.transcoderFormat.length<2)&&!(r.needsPowerOfTwo&&!(c(v)&&c(p))))return b=r.transcoderFormat[w?1:0],g=r.engineFormat[w?1:0],{transcoderFormat:b,engineFormat:g}}return console.warn("THREE.KTX2Loader: No suitable compressed texture format found. Decoding to RGBA32."),b=a.RGBA32,g=o.RGBAFormat,{transcoderFormat:b,engineFormat:g}}function c(d){return d<=2?!0:(d&d-1)===0&&d!==0}function m(d){if(d.length===1)return d[0];let v=0;for(let b=0;b<d.length;b++){let g=d[b];v+=g.byteLength}let p=new Uint8Array(v),w=0;for(let b=0;b<d.length;b++){let g=d[b];p.set(g,w),w+=g.byteLength}return p}};var Fx=new Set([Do,vr,Ta]),K0={[Nm]:Do,[Lm]:Do,[Tm]:Do,[Dm]:Do,[Hm]:vr,[_m]:vr,[Rm]:vr,[km]:vr,[Fm]:Ta,[zm]:Ta,[Qm]:Ta,[Mm]:Ta,[Gm]:Sl,[Pm]:Sl},Y0={[Nm]:Wr,[Lm]:rn,[Tm]:fo,[Dm]:fo,[Hm]:Wr,[_m]:rn,[Rm]:fo,[km]:fo,[Fm]:Wr,[zm]:rn,[Qm]:fo,[Mm]:fo,[Gm]:fo,[Pm]:fo};async function Hx(e){let{vkFormat:t}=e;if(K0[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let n;e.supercompressionScheme===Bm&&(V0||(V0=new Promise(async i=>{let s=new Lx;await s.init(),i(s)})),n=await V0);let o=[];for(let i=0;i<e.levels.length;i++){let s=Math.max(1,e.pixelWidth>>i),l=Math.max(1,e.pixelHeight>>i),h=e.pixelDepth?Math.max(1,e.pixelDepth>>i):0,u=e.levels[i],A;if(e.supercompressionScheme===Mx)A=u.levelData;else if(e.supercompressionScheme===Bm)A=n.decode(u.levelData,u.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let f;Y0[t]===Wr?f=new Float32Array(A.buffer,A.byteOffset,A.byteLength/Float32Array.BYTES_PER_ELEMENT):Y0[t]===rn?f=new Uint16Array(A.buffer,A.byteOffset,A.byteLength/Uint16Array.BYTES_PER_ELEMENT):f=A,o.push({data:f,width:s,height:l,depth:h})}let a;if(Fx.has(K0[t]))a=e.pixelDepth===0?new Ko(o[0].data,e.pixelWidth,e.pixelHeight):new dA(o[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");a=new Ql(o,e.pixelWidth,e.pixelHeight)}return a.mipmaps=o,a.type=Y0[t],a.format=K0[t],a.colorSpace=Wm(e),a.needsUpdate=!0,Promise.resolve(a)}function Wm(e){let t=e.dataFormatDescriptor[0];return t.colorPrimaries===kx?t.transferFunction===Im?mo:lA:t.colorPrimaries===Tx?t.transferFunction===Im?fA:AA:t.colorPrimaries===Rx?xr:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),xr)}var zr=e=>+(e/1048576).toFixed(1),Kc="isola-visit";function Um(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function Nx(e){let t=new Set,n=0,o={};return e.traverse(a=>{if(!a.isMesh||!a.geometry)return;let i=a.geometry,s=0;for(let h of Object.values(i.attributes)){let u=h.isInterleavedBufferAttribute?h.data:h;t.has(u)||(t.add(u),s+=(h.isInterleavedBufferAttribute?u.stride*u.count:h.count*h.itemSize)*Um(h))}i.index&&!t.has(i.index)&&(t.add(i.index),s+=i.index.count*Um(i.index)),n+=s;let l=a.name.replace(/_c\d+(_c\d+)?$/,"")||a.material&&a.material.name||"?";o[l]=(o[l]||0)+s}),{bytes:n,by:o}}function Px(e,t=[]){let n=new Set,o=0,a=[],i=s=>{if(!s||!s.isTexture||s.isRenderTargetTexture||n.has(s)||!s.image)return;n.add(s);let l=s.image,h=l.width||0,u=l.height||0;if(!h||!u)return;let A=h*u*(s.isCompressedTexture?1:4)*(s.generateMipmaps||s.isCompressedTexture&&s.mipmaps&&s.mipmaps.length>1?4/3:1);o+=A,a.push({name:s.name||(l.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:h,h:u,mb:zr(A)})};e.traverse(s=>{let l=s.material?[].concat(s.material):[];for(let h of l){for(let u of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])i(h[u]);if(h.uniforms)for(let u of Object.values(h.uniforms))i(u&&u.value)}});for(let s of t)i(s);return a.sort((s,l)=>l.mb-s.mb),{bytes:o,list:a}}function Om(e){let{renderer:t,scene:n}=e,o=[],a=!1,i=null;try{let A=localStorage.getItem(Kc);(A==="loading"||A==="ready")&&(i="died while "+A),localStorage.setItem(Kc,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(Kc,"left")}catch{}});let s=null,l=-1e9,h=(A=!0)=>{let f=performance.now();(A||!s||f-l>1e4)&&(s={geo:Nx(n),tex:Px(n,e.extraTextures||[])},l=f);let{geo:c,tex:m}=s,d=(e.targets?e.targets():[]).map(r=>({...r,mb:zr(r.w*r.h*r.bpp)})),v=+d.reduce((r,y)=>r+y.mb,0).toFixed(1),p=o.slice().sort((r,y)=>r-y),w=p.length?{median:+p[p.length>>1].toFixed(1),p90:+p[Math.floor(p.length*.9)].toFixed(1),n:p.length}:null,b=performance.memory?zr(performance.memory.usedJSHeapSize):null,g=e.load?e.load():{},E=r=>g[r]===void 0?null:Math.round(g[r]-g.t0),B=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[B.width,B.height],css:[innerWidth,innerHeight],geometryMB:zr(c.bytes),geometryBy:Object.fromEntries(Object.entries(c.by).sort((r,y)=>y[1]-r[1]).slice(0,12).map(([r,y])=>[r,zr(y)])),texturesMB:zr(m.bytes),textures:m.list.slice(0,12),targetsMB:v,targets:d,totalMB:+(zr(c.bytes)+zr(m.bytes)+v+(b||0)).toFixed(0),heapMB:b,frame:w,programs:(t.info.programs||[]).length,load:{fetched:E("fetched"),parsed:E("parsed"),meadow:E("meadow"),visited:E("visited"),ready:E("ready"),meadowFetched:E("meadowFetched"),meadowReady:E("meadowReady")},ready:a,lastVisit:i}};window.STATS=()=>h(!0);let u=null;if(e.overlay){u=document.createElement("pre"),u.id="stats",u.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(u);let A=()=>{let f=h(!1),c=f.tier||{};u.textContent=[`${f.build}  ${c.memory?"phone tier":"desktop tier"}${c.touch?" touch":""}  dpr ${f.dpr}  ${f.canvas[0]}x${f.canvas[1]}`,`gpu  geo ${f.geometryMB} + tex ${f.texturesMB} + targets ${f.targetsMB}${f.heapMB!=null?" + heap "+f.heapMB:""} = ${f.totalMB} MB`,`frame ${f.frame?f.frame.median+" ms (p90 "+f.frame.p90+")":"-"}  programs ${f.programs}${c.applied&&c.applied.length?"  ladder "+JSON.stringify(c.applied):""}`,`load  fetch ${f.load.fetched}  parse ${f.load.parsed}  build ${f.load.visited}  ready ${f.load.ready} ms  meadow ${f.load.meadowReady} ms`,f.lastVisit?`last visit: ${f.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(A,1e3),setTimeout(A,100)}return{frame(A){A>0&&A<500&&(o.push(A),o.length>240&&o.shift())},ready(){a=!0;try{localStorage.setItem(Kc,"ready")}catch{}},snapshot:h}}function qm({camera:e,grid:t,eye:n=1.8,pad:o=1.3}){let a={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o};function i(m){let v=m.geometry.attributes.position;m.updateWorldMatrix(!0,!1);let p=new j,w=new pt().setFromObject(m),b={N:112,x0:w.min.x,z0:w.min.z,cw:(w.max.x-w.min.x)/112,ch:(w.max.z-w.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let g=0;g<v.count;g++){p.fromBufferAttribute(v,g).applyMatrix4(m.matrixWorld);let E=Math.min(111,Math.max(0,Math.floor((p.x-b.x0)/b.cw))),r=Math.min(111,Math.max(0,Math.floor((p.z-b.z0)/b.ch)))*112+E;p.y>b.h[r]&&(b.h[r]=p.y)}for(let g=0;g<6;g++){let E=b.h.slice();for(let B=0;B<112;B++)for(let r=0;r<112;r++){let y=B*112+r;if(E[y]>-1e8)continue;let x=-1e9;for(let[I,S]of[[1,0],[-1,0],[0,1],[0,-1]]){let R=r+I,k=B+S;if(R<0||k<0||R>=112||k>=112)continue;let M=E[k*112+R];M>x&&(x=M)}x>-1e8&&(b.h[y]=x)}}for(let g=0;g<12544;g++)b.h[g]<-1e8&&(b.h[g]=0);a.grid=b}function s(m,d){let v=a.grid;if(!v)return 0;let p=(m-v.x0)/v.cw-.5,w=(d-v.z0)/v.ch-.5;if(p<-1||w<-1||p>v.N||w>v.N)return 0;let b=Math.min(v.N-2,Math.max(0,Math.floor(p))),g=Math.min(v.N-2,Math.max(0,Math.floor(w))),E=Math.min(1,Math.max(0,p-b)),B=Math.min(1,Math.max(0,w-g)),r=v.h,y=v.N,x=r[g*y+b]*(1-E)+r[g*y+b+1]*E,I=r[(g+1)*y+b]*(1-E)+r[(g+1)*y+b+1]*E;return x*(1-B)+I*B}let l=new j,h=new j;function u(m,d,v){m.updateWorldMatrix(!0,!1),m.geometry.computeBoundingBox();let p=new j;m.matrixWorld.decompose(new j,new eo,p);let w=m.geometry.boundingBox.clone();w.min.x-=d/p.x,w.max.x+=d/p.x,w.min.y-=d/p.y,w.max.y+=d/p.y,w.min.z-=d/p.z,w.max.z+=d/p.z,a.boxes.push({mat:m.matrixWorld.clone(),inv:m.matrixWorld.clone().invert(),bb:w,tag:v})}function A(m,d){m.updateWorldMatrix(!0,!1);let v=m.geometry.attributes.position,p=new j,w=[],b=0,g=0,E=-1e9;for(let M=0;M<v.count;M+=Math.max(1,Math.floor(v.count/2e3)))p.fromBufferAttribute(v,M).applyMatrix4(m.matrixWorld),w.push([p.x,p.z]),b+=p.x,g+=p.z,E=Math.max(E,p.y);b/=w.length,g/=w.length;let B=0,r=0,y=0;for(let[M,_]of w)B+=(M-b)**2,r+=(M-b)*(_-g),y+=(_-g)**2;let x=.5*Math.atan2(2*r,B-y),I=Math.cos(x),S=Math.sin(x),R=1e9,k=-1e9;for(let[M,_]of w){let C=(M-b)*I+(_-g)*S;R=Math.min(R,C),k=Math.max(k,C)}a.lines.push({ax:b+I*R,az:g+S*R,bx:b+I*k,bz:g+S*k,r:d,top:E+d})}function f(m,d){let v=m.dot(d);v<0&&m.addScaledVector(d,-v)}function c(m){let d=e.position;for(let w of a.boxes){if(l.copy(d).applyMatrix4(w.inv),!w.bb.containsPoint(l))continue;let b=[l.x-w.bb.min.x,w.bb.max.x-l.x,1/0,w.bb.max.y-l.y,l.z-w.bb.min.z,w.bb.max.z-l.z],g=0;for(let E=1;E<6;E++)b[E]<b[g]&&(g=E);g===0?l.x=w.bb.min.x:g===1?l.x=w.bb.max.x:g===3?l.y=w.bb.max.y:g===4?l.z=w.bb.min.z:l.z=w.bb.max.z,d.copy(l.applyMatrix4(w.mat)),m&&(h.set(g===0?-1:g===1?1:0,g===3?1:0,g===4?-1:g===5?1:0).transformDirection(w.mat),f(m,h))}for(let w of a.lines){if(d.y>w.top)continue;let b=w.bx-w.ax,g=w.bz-w.az,E=b*b+g*g||1,B=Math.min(1,Math.max(0,((d.x-w.ax)*b+(d.z-w.az)*g)/E)),r=d.x-(w.ax+B*b),y=d.z-(w.az+B*g),x=Math.hypot(r,y);if(x<w.r){let I=w.r/Math.max(x,1e-4);d.x=w.ax+B*b+r*I,d.z=w.az+B*g+y*I,m&&x>1e-4&&f(m,h.set(r/x,0,y/x))}}let v=a.trunk;if(v&&d.y<v.top){let w=d.x-v.x,b=d.z-v.z,g=Math.hypot(w,b);if(g<v.r){let E=v.r/Math.max(g,1e-4);d.x=v.x+w*E,d.z=v.z+b*E,m&&g>1e-4&&f(m,h.set(w/g,0,b/g))}}let p=Math.max(1.2,s(d.x,d.z)+a.eye);d.y<p&&(d.y=p,m&&m.y<0&&(m.y=0))}return{COLLIDE:a,groundY:s,registerBox:u,registerLine:A,buildGroundGrid:i,collideCamera:c}}function Vm({camera:e,controls:t,canvas:n,hud:o,stickEl:a,turnEl:i,collideCamera:s,fov0:l,touchFirst:h,onHeroKey:u,groundY:A=null,locked:f=()=>!1}){let c=o,m=0,d={on:!0,vel:new j,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:l};function v(){let L=new j;e.getWorldDirection(L),d.pitch=Math.asin(Rt.clamp(L.y,-1,1)),d.yaw=Math.atan2(-L.x,-L.z),d.roll=0,d.vel.set(0,0,0),d.lookX=d.lookY=0}let p={f:0,r:0},w=!1;function b(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),w=!0,c.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let g=L=>{L.pointerId===d.dragId&&(d.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",L=>{if(!(f()||!d.on||L.button>1)&&(L.pointerType==="touch"&&b(),!d.drag)){d.drag=!0,d.dragId=L.pointerId,d.lastX=L.clientX,d.lastY=L.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(L.pointerId)}catch{}}}),addEventListener("pointermove",L=>{if(f()||!d.on||!d.drag||L.pointerId!==d.dragId)return;let F=L.pointerType==="touch"?.003:.0016,D=z=>Math.max(-150,Math.min(150,z));d.lookX-=D(L.clientX-d.lastX)*F,d.lookY-=D(L.clientY-d.lastY)*F,d.lastX=L.clientX,d.lastY=L.clientY}),addEventListener("pointerup",g),addEventListener("pointercancel",g),n.addEventListener("lostpointercapture",g),n.addEventListener("contextmenu",L=>{L.preventDefault(),d.drag&&g({pointerId:d.dragId})});let E=a.querySelector(".knob"),B={id:-1,cx:0,cy:0,R:40};function r(L){let F=L.clientX-B.cx,D=L.clientY-B.cy,z=Math.hypot(F,D),P=Math.min(z/B.R,1),W=z>0?F/z:0,H=z>0?D/z:0,N=P<.12?0:(P-.12)/.88;p.r=W*N,p.f=-H*N,E.style.transform=`translate(${(W*P*B.R).toFixed(1)}px, ${(H*P*B.R).toFixed(1)}px)`}function y(L){L&&L.pointerId!==B.id||(B.id=-1,p.f=p.r=0,a.classList.remove("live"),E.style.transform="")}a.addEventListener("pointerdown",L=>{if(f()||B.id>=0)return;b();let F=a.getBoundingClientRect();B.cx=F.left+F.width/2,B.cy=F.top+F.height/2,B.id=L.pointerId,a.classList.add("live");try{a.setPointerCapture(L.pointerId)}catch{}r(L),L.preventDefault()}),a.addEventListener("pointermove",L=>{L.pointerId===B.id&&r(L)}),a.addEventListener("pointerup",y),a.addEventListener("pointercancel",y),a.addEventListener("lostpointercapture",y),h&&b();function x(L){if(f())return;let D=L>0&&Math.abs(d.lookX)+Math.abs(d.lookY)<1e-7&&!T()?1:1-Math.exp(-L*14),z=d.lookX*D,P=d.lookY*D;d.lookX-=z,d.lookY-=P,d.yaw+=z,d.pitch=Rt.clamp(d.pitch+P,-1.25,1.25);let W=d.yaw,H=d.pitch,N=Math.cos(H),G=d.ground&&d.ground.update(e.position,L),U=!!(G&&G.walk),q=U?M.set(-Math.sin(W),0,-Math.cos(W)):M.set(-Math.sin(W)*N,Math.sin(H),-Math.cos(W)*N),V=_.set(Math.cos(W),0,-Math.sin(W)),O=C.set(0,0,0);R.w&&O.add(q),R.s&&O.sub(q),R.d&&O.add(V),R.a&&O.sub(V),(p.f||p.r)&&O.addScaledVector(q,p.f).addScaledVector(V,p.r);let Y=O.lengthSq()>0,te=A?A(e.position.x,e.position.z):0,ee=te>.15?1-Math.min(1,Math.max(0,(e.position.y-te-6)/14)):0,ae=G?G.speed:18,oe=ae+(Math.min(ae,9)-ae)*ee;if(Y){let $=O.length();O.multiplyScalar(oe*Math.min($,1)/$)}let Z=Y?4:6;if(Y&&(m+=L,m>=.65&&c.classList.add("used")),d.vel.lerp(O,1-Math.exp(-L*Z)),!Y&&d.vel.lengthSq()<1e-4&&d.vel.set(0,0,0),e.position.addScaledVector(d.vel,L),U)d.ground.constrain(e.position,d.vel,L);else{e.position.y<1.2&&(e.position.y=1.2,d.vel.y<0&&(d.vel.y=0));let $=e.position.x-14.5,me=e.position.z,he=Math.hypot($,me);he>300&&(e.position.x=14.5+$*300/he,e.position.z=me*300/he)}d.roll=0,e.rotation.set(H,W,0,"YXZ"),U||s(d.vel),t.target.copy(e.position).addScaledVector(q,60)}let I=new Set(["w","a","s","d"]);function S(L){return L instanceof Element&&!!L.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",L=>{if(f()||L.repeat||L.isComposing||L.metaKey||L.ctrlKey||L.altKey||S(L.target))return;let F=L.key.toLowerCase();if(F==="h"){d.ground?.guiding||u();return}I.has(F)&&(R[F]=!0,c.querySelector(`[data-key="${F}"]`).classList.add("held"),L.preventDefault())}),addEventListener("keyup",L=>{let F=L.key.toLowerCase();I.has(F)&&(R[F]=!1,c.querySelector(`[data-key="${F}"]`).classList.remove("held"))});let R={w:!1,a:!1,s:!1,d:!1};function k(){for(let L in R)R[L]=!1;c.querySelectorAll(".held").forEach(L=>L.classList.remove("held")),d.drag=!1,document.body.classList.remove("dragging"),d.lookX=d.lookY=0,d.vel.set(0,0,0),y()}addEventListener("blur",k),addEventListener("focusin",L=>{S(L.target)&&k()}),addEventListener("visibilitychange",()=>{document.hidden&&k()});let M=new j,_=new j,C=new j;function Q(L){if(f()||!(R.w||R.a||R.s||R.d)||(e.getWorldDirection(M),M.y=0,M.lengthSq()<1e-6))return;M.normalize(),_.set(-M.z,0,M.x);let F=Math.max(t.getDistance(),8)*.2*L;C.set(0,0,0),R.w&&C.addScaledVector(M,F),R.s&&C.addScaledVector(M,-F),R.d&&C.addScaledVector(_,F),R.a&&C.addScaledVector(_,-F),e.position.add(C),t.target.add(C);let D=t.target.x-14.5,z=t.target.z,P=Math.hypot(D,z);if(P>260){let W=260/P,H=new j(D*(W-1),0,z*(W-1));t.target.add(H),e.position.add(H)}}function T(){return R.w||R.a||R.s||R.d||!!(p.f||p.r)||d.drag||d.vel.lengthSq()>1e-4||Math.abs(d.lookX)+Math.abs(d.lookY)>1e-4}return{FLY:d,MOVE:p,KEYS:R,syncFromCamera:v,fly:x,walk:Q,releaseMovement:k,enableTouch:b,active:T,get touchActive(){return w}}}function Km({renderer:e,q:t,touchFirst:n,dev:o,knobs:a,mirrorTarget:i,onDprChange:s,light:l=!1,hooks:h={}}){let u=n||t.get("tier")==="phone"||l;u&&(a.shadow=2048),o&&t.get("shadow")&&(a.shadow=+t.get("shadow"));let A=C=>Math.min(C,l?1:u?1.5:2),f=A(devicePixelRatio),c=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||f,f)):f,m=c(),d=u?2e6:42e5,v=C=>{let Q=innerWidth*innerHeight*C*C;return Q>d?C*Math.sqrt(d/Q):C},p={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:u?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},w=1/0;function b(){e.setDrawingBufferSize(innerWidth,innerHeight,v(m)),s()}function g(C){m=C,b()}let E,B=!1;function r(){clearTimeout(E),B=!1,E=setTimeout(()=>{B=innerWidth>0&&innerHeight>0},100)}function y(){return B?(B=!1,b(),!0):!1}function x(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{f=A(devicePixelRatio),m=Math.min(c(),w),r(),x()},{once:!0})}x();function I(C){let Q=[];if(C.dpr!==void 0){if(C.dpr>=m)return null;let T=w;w=C.dpr,g(Math.min(m,w)),Q.push(()=>{w=T,g(Math.min(c(),w))})}if(C.mirror){let T=i();if(!T)return null;let L=T.width;T.setSize(C.mirror,C.mirror),Q.push(()=>T.setSize(L,L))}if(C.shadow){let T=a.shadow;a.shadow=Math.min(a.shadow||4096,C.shadow),Q.push(()=>{a.shadow=T})}if(C.mirrorHalf){let T=a.mirrorHalf;a.mirrorHalf=!0,Q.push(()=>{a.mirrorHalf=T})}if(C.shadowHold){let T=a.shadowHold;a.shadowHold=!0,Q.push(()=>{a.shadowHold=T})}if(C.kuwHalf&&h.kuwHalf){let T=h.kuwHalf(!0);Q.push(()=>h.kuwHalf(T))}if(C.samples!==void 0&&h.samples){let T=h.samples(C.samples);Q.push(()=>h.samples(T))}if(C.bladeNear!==void 0&&h.bladeNear){let T=h.bladeNear(C.bladeNear);Q.push(()=>h.bladeNear(T))}return p.applied.push(C),console.info("tier: "+JSON.stringify(C)+" (late frames)"),()=>{for(let T of Q)T();p.applied.splice(p.applied.lastIndexOf(C),1),console.info("tier: back from "+JSON.stringify(C))}}let S=2e3,R=1e4;function k(C){return C.sort((Q,T)=>Q-T),C[Math.floor(C.length*.1)]}if(p.on&&typeof requestAnimationFrame=="function"){let C=[],Q=0,T=performance.now(),L=F=>{let D=F-T;T=F,D>0&&D<200&&(C.push(D),Q+=D),Q>=S&&C.length>=30&&(p.period=Math.min(p.period,k(C)),C.length=0,Q=0),!p.readyAt&&performance.now()-p.t0<6e4&&requestAnimationFrame(L)};requestAnimationFrame(F=>{T=F,requestAnimationFrame(L)})}function M(C,Q,T=20){if(C>=200||(p.dts.push(C),p.span+=C,p.span<S||p.dts.length<30))return;let L=p.dts;p.dts=[],p.span=0,p.period=Math.min(p.period,k(L));let F=Math.max(1.5*p.period,T),D=0;for(let P of L)P>F&&D++;if(p.late=D/L.length,p.late>.2){if(p.calm=0,Q-p.lastDown<4e3&&p.lastStepUp<p.lastDown)return;for(;p.step<p.ladder.length;){let P=p.step++,W=I(p.ladder[P]);if(W){p.undo.push({i:P,undo:W}),p.lastDown=Q;break}}return}p.calm=p.late<.02?p.calm+S:0;let z=p.undo[p.undo.length-1];p.calm<R||!z||(p.ups[z.i]||0)>=2||(p.undo.pop(),z.undo(),p.step=z.i,p.ups[z.i]=(p.ups[z.i]||0)+1,p.calm=0,p.lastStepUp=Q)}return{memory:u,light:l,TIER:p,get dpr(){return m},fitDpr:v,applyDpr:g,tierApply:I,tierStep:M,wholeLadder:()=>{for(let C of p.ladder)I(C);p.step=p.ladder.length},requestResize:r,resizeForFrame:y,get resizePending(){return B}}}function Ym(e){let n=new Uint8Array(131072),o=30263;function a(f,c){let m=new Float32Array(f*c);for(let d=0;d<m.length;d++)o=Math.imul(o,1664525)+1013904223>>>0,m[d]=o/4294967296-.5;return(d,v)=>{let p=d*f/256,w=v*c/256,b=Math.floor(p),g=Math.floor(w),E=p-b,B=w-g,r=y=>m[y*f+b]*(1-E)+m[y*f+(b+1)%f]*E;return r(g)*(1-B)+r((g+1)%c)*B}}let i=a(256,256),s=a(108,132),l=a(36,95),h=a(21,18),u=f=>Math.min(255,Math.max(0,Math.round(127.5+255*f)));for(let f=0;f<256;f++)for(let c=0;c<256;c++){let m=2*(f*256+c),d=l(c,f);n[m]=u(.54*i(c,f)+.67*s(c,f)+.38*d),n[m+1]=u(1.08*h(c,f)+.46*d)}let A=new e.DataTexture(n,256,256,e.RGFormat);return A.wrapS=A.wrapT=e.RepeatWrapping,A.minFilter=A.magFilter=e.LinearFilter,A.needsUpdate=!0,A}function jm({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new wr(2,2,{minFilter:Wt,magFilter:Wt,colorSpace:mo,samples:t});o.depthTexture=new Ti(2,2),o.depthTexture.type=Zf;let a=new za,i=new vA(-1,1,1,-1,0,1),s=new zt({uniforms:{tPaper:{value:Ym(Xe)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uFast:{value:0},uRes:{value:new Fe(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
      void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D tDiffuse;
      uniform sampler2D tDepth, tPaper;
      uniform sampler2D tBox;
      uniform float uFast;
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


        vec3 raw = texture2D(tDiffuse,vUv).rgb;
        float dz=texture2D(tDepth,vUv).r;
        float zLin=uNear*uFar/(uFar-dz*(uFar-uNear));
        if (zLin >= 2100.) {
          gl_FragColor = vec4(raw, 1.0);
          #include <colorspace_fragment>
          return;
        }
        float r = uRadius;
        vec3 mean[4]; vec3 sq[4]; float vr[4];
        for (int k = 0; k < 4; k++){ mean[k] = vec3(0.0); sq[k] = vec3(0.0); vr[k] = 0.0; }
        vec2 off[4];
        off[0] = vec2(-r, -r); off[1] = vec2(0.0, -r);
        off[2] = vec2(-r, 0.0); off[3] = vec2(0.0, 0.0);
        float n = (r + 1.0) * (r + 1.0);
        if (uMix > .001) {
        if (uFast > 0.5) {


          for (int k = 0; k < 4; k++){
            vec4 box = texture2D(tBox, vUv + (off[k] + 2.) * px);
            mean[k] = box.rgb; vr[k] = box.a;
          }
        } else {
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



        vec3 x0=texture2D(tDiffuse,vUv-vec2(px.x,0.)).rgb;
        vec3 x1=texture2D(tDiffuse,vUv+vec2(px.x,0.)).rgb;
        vec3 y0=texture2D(tDiffuse,vUv-vec2(0.,px.y)).rgb;
        vec3 y1=texture2D(tDiffuse,vUv+vec2(0.,px.y)).rgb;
        vec3 around=.25*(x0+x1+y0+y1);
        float value=luma(raw);
        float ax=luma(x1-x0), ay=luma(y1-y0);
        float slope=length(vec2(ax,ay));
        float delta=luma(around)-value;
        float spot=smoothstep(.018,.122,abs(delta)-.38*slope);
        vec2 paper=texture2D(tPaper,gl_FragCoord.xy/256.).rg-.5;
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

        if (uCel > 0.001) {
          float lc = luma(result);
          float lq = floor(lc * 4.0 + 0.5) / 4.0;
          vec3 toon = result * (lq + 0.02) / (lc + 0.02);
          result = mix(result, toon, uCel);
        }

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
      }`});a.add(new Ie(new zo(2,2),s));let l=n,h,u;function A(){let x=l?Wt:On,I={type:rn,minFilter:x,magFilter:x,depthBuffer:!1,generateMipmaps:!1};h?.dispose(),u?.dispose(),h=new wr(2,2,{...I,minFilter:On,magFilter:On}),u=new wr(2,2,I)}A();let f=new zt({glslVersion:Ml,uniforms:{tA:{value:null},uStep:{value:new Fe}},vertexShader:`varying vec2 vUv;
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
      }`}),c=new zt({glslVersion:Ml,uniforms:{tA:{value:null},uStep:{value:new Fe}},vertexShader:f.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),m=new za,d=new za;m.add(new Ie(new zo(2,2),f)),d.add(new Ie(new zo(2,2),c));let v=(()=>{let x=e.getContext();return!!(x.getExtension("EXT_color_buffer_float")||x.getExtension("EXT_color_buffer_half_float"))})();v||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function p(){let x=e.getPixelRatio(),I=Math.floor(innerWidth*x),S=Math.floor(innerHeight*x);o.setSize(I,S);let R=l?.5:1;h.setSize(Math.ceil(I*R),Math.ceil(S*R)),u.setSize(h.width,h.height),s.uniforms.tDepth.value=o.depthTexture,s.uniforms.uRes.value.set(I,S)}p();function w(x,I,S){s.uniforms.uNear.value=I.near,s.uniforms.uFar.value=I.far,e.setRenderTarget(o),e.render(x,I);let R=v&&!S.kuwLoop&&s.uniforms.uRadius.value===4&&s.uniforms.uMix.value>.001;if(R){let k=f.uniforms;k.tA.value=o.texture,k.uStep.value.set(1/o.width,0),e.setRenderTarget(h),e.render(m,i),c.uniforms.tA.value=h.texture,c.uniforms.uStep.value.set(0,1/h.height),e.setRenderTarget(u),e.render(d,i),s.uniforms.tBox.value=u.texture}s.uniforms.uFast.value=R?1:0,e.setRenderTarget(null),e.render(a,i)}async function b(x,I,S=null){let R=e.getRenderTarget();try{e.setRenderTarget(o);let k=S?e.compileAsync(g(S),I,x):e.compileAsync(x,I),M=v&&Promise.all([m,d].map(C=>e.compileAsync(C,i)));e.setRenderTarget(null);let _=e.compileAsync(a,i);await Promise.all([k,M,_])}finally{e.setRenderTarget(R)}}let g=x=>({traverse:I=>x.forEach(I),traverseVisible(){}});function E(x,I,S){let R=e.getRenderTarget();try{e.setRenderTarget(o),e.compile(g([x]),S,I)}finally{e.setRenderTarget(R)}}function B(x){o.samples!==x&&(o.samples=x,o.dispose())}function r(x){l!==!!x&&(l=!!x,A(),p())}return{material:s,resize:p,render:w,prepare:b,prepareOne:E,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:h.width,h:h.height,bpp:16}],setSamples:B,setKuwaharaHalf:r,get kuwaharaHalf(){return l},get samples(){return o.samples},get target(){return o}}}function Yc(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function Jm(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),a=Math.max(n.y-t.z,0,t.z-n.y-n.w),i=Math.hypot(o,a);return i<=8?1:1-Yc(8,32,i)*(1-Yc(.06,.16,(t.y-.02)/i))}function Xm(e,t,n,o){let a=e?.tex?.image,i=e?.uniforms?.uGroundBox?.value;if(!a?.data||!i||t.y>10||t.y<.5)return n;let{width:s,height:l,data:h}=a,u=(t.x-i.x)*s/i.z-1,A=(t.z-i.y)*l/i.w-1;if(!(u>=-.5&&A>=-.5&&u<s-1&&A<l-1))return n;let f=Math.max(0,u),c=Math.max(0,A),m=Math.floor(f),d=Math.floor(c),v=f-m,p=c-d,w=4*(m+d*s)+3,b=w+4*s,g=h[w]+(h[w+4]-h[w])*v,E=h[b]+(h[b+4]-h[b])*v,B=8-(g+(E-g)*p)*(16/255),r=Yc(2.9,6.3,B)*(1-Yc(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*r}var li=class e extends Ie{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Ri;let o=this,a=n.color!==void 0?new lt(n.color):new lt(8355711),i=n.textureWidth||512,s=n.textureHeight||512,l=n.clipBias||0,h=n.shader||e.ReflectorShader,u=n.multisample!==void 0?n.multisample:4,A=new ki,f=new j,c=new j,m=new j,d=new tt,v=new j(0,0,-1),p=new vt,w=new j,b=new j,g=new vt,E=new tt,B=new tt,r=this.camera,y=new wr(i,s,{samples:u,type:rn}),x=new tt;this.projectionInverse=x,n.soft&&(y.texture.generateMipmaps=!0,y.texture.minFilter=Si,y.depthTexture=new Ti(i,s));let I=new zt({name:h.name!==void 0?h.name:"unspecified",uniforms:gA.clone(h.uniforms),fragmentShader:h.fragmentShader,vertexShader:h.vertexShader});I.uniforms.tDiffuse.value=y.texture,I.uniforms.color.value=a,I.uniforms.textureMatrix.value=E,this.material=I,this.onBeforeRender=function(S,R,k){if(o.holdAll&&!o.holdDirection||(c.setFromMatrixPosition(o.matrixWorld),m.setFromMatrixPosition(k.matrixWorld),d.extractRotation(o.matrixWorld),f.set(0,0,1),f.applyMatrix4(d),w.subVectors(c,m),w.dot(f)>0))return;if(w.reflect(f).negate(),w.add(c),d.extractRotation(k.matrixWorld),v.set(0,0,-1),v.applyMatrix4(d),v.add(m),b.subVectors(c,v),b.reflect(f).negate(),b.add(c),r.position.copy(w),o.holdAll){r.updateMatrixWorld(),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(B),E.multiply(r.matrixWorldInverse),E.multiply(o.matrixWorld);return}if(r.up.set(0,1,0),r.up.applyMatrix4(d),r.up.reflect(f),r.lookAt(b),r.far=k.far,r.updateMatrixWorld(),r.projectionMatrix.copy(k.projectionMatrix),r.projectionMatrix.elements[8]*=-1,o.margin>1){let L=r.projectionMatrix.elements,F=o.margin;L[0]/=F,L[5]/=F,L[8]/=F,L[9]/=F}{let L=r.projectionMatrix.elements,F=L[14]/(L[10]-1),D=6e4;L[10]=-(D+F)/(D-F),L[14]=-2*D*F/(D-F)}B.copy(r.projectionMatrix),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(r.projectionMatrix),E.multiply(r.matrixWorldInverse),E.multiply(o.matrixWorld),A.setFromNormalAndCoplanarPoint(f,c),A.applyMatrix4(r.matrixWorldInverse),p.set(A.normal.x,A.normal.y,A.normal.z,A.constant);let M=r.projectionMatrix;if(g.x=(Math.sign(p.x)+M.elements[8])/M.elements[0],g.y=(Math.sign(p.y)+M.elements[9])/M.elements[5],g.z=-1,g.w=(1+M.elements[10])/M.elements[14],p.multiplyScalar(2/p.dot(g)),M.elements[2]=p.x,M.elements[6]=p.y,M.elements[10]=p.z+1-l,M.elements[14]=p.w,o.holdTexture)return;x.copy(M).invert(),o.visible=!1;let _=S.getRenderTarget(),C=S.xr.enabled,Q=S.shadowMap.autoUpdate;S.xr.enabled=!1,S.shadowMap.autoUpdate=!1,S.setRenderTarget(y),S.state.buffers.depth.setMask(!0),S.autoClear===!1&&S.clear(),S.render(R,r),S.xr.enabled=C,S.shadowMap.autoUpdate=Q,S.setRenderTarget(_);let T=k.viewport;T!==void 0&&S.state.viewport(T),o.visible=!0},this.getRenderTarget=function(){return y},this.dispose=function(){y.dispose(),o.material.dispose()}}};li.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function $m(e){let t=null,n=!1,o=!1,a=!1,i=0,s=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(l){return l||(o=a=!1,i=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(a=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),a},begin(l){t||l<i||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(s,t),i=l+(a?75:240)))},end(){n&&(e.endQuery(s),n=!1)}}}function Zm(e,t,n,o,a=!1){return e&&n>=0&&n<(t?330:a?125:o?63:32)}function ep({renderer:e,camera:t,scene:n,memoryTier:o,time:a,shadow:i,boatWaterline:s,sun:l,dev:h=[],ground:u=null,mirror:{MIRROR:A,MIRROR_KEEP:f,LOD:c,knobs:m,applyBladeLod:d,skip:v=[],leaf:p=null,holdFrame:w=null,lods:b=null}}){let g=new li(new zi(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});g.margin=o?1.12:1;{let Q=e.getContext();!Q.getExtension("EXT_color_buffer_float")&&!Q.getExtension("EXT_color_buffer_half_float")&&(g.getRenderTarget().texture.type=fo)}g.rotation.x=-Math.PI/2,g.position.set(14.5,.02,0);let E=g.material;E.uniforms.uTime=a,Object.assign(E.uniforms,{uShMatrix:i.matrix,uShMap:i.map,uShSize:i.size,uShOn:i.on,uShLite:i.lite}),E.uniforms.uBoatPointCount={value:0},E.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new j)},E.uniforms.uBoatCenter={value:new Fe},s.then(Q=>{Gx(Q).forEach((T,L)=>E.uniforms.uBoatPlanes.value[L].set(...T)),E.uniforms.uBoatCenter.value.set(...Q.center),E.uniforms.uBoatPointCount.value=Q.polygon.length}).catch(Q=>console.error(Q));let B=g.getRenderTarget(),r=$m(e.getContext()),y=-1/0;Object.assign(E.uniforms,{tMirrorDepth:{value:B.depthTexture},uMirrorProjInv:{value:g.projectionInverse},uMirrorRad:{value:new Fe(1,1)},uMirrorSize:{value:new Fe(B.width,B.height)},uSoft:{value:new Fe(.008,1)}}),E.uniforms.uSun=l;let x=Array.from({length:6},()=>new vt(0,0,0,0));E.uniforms.uRip={value:x},E.uniforms.uGlitter={value:new vt(.1,.35,.1,.6)},Object.assign(E.uniforms,{uBoatAxis:wt.axis,uBoatHeave:wt.heave,uBoatRoll:wt.roll,uBoatPitch:wt.pitch}),E.uniforms.uCamF={value:new Fe(0,-1)},E.uniforms.uVfov={value:Rt.degToRad(t.fov)},E.uniforms.uCamPitch={value:0},u&&Object.assign(E.uniforms,u.uniforms,{uBedTile:Qn.bed}),o&&(E.defines=Object.assign(E.defines||{},{CHEAP_WATER:""}));for(let Q of h)E.defines=Object.assign(E.defines||{},{["WDEV_"+Q.toUpperCase()]:""});g.updateMatrixWorld(!0),E.uniforms.uSeaWorldInverse={value:g.matrixWorld.clone().invert()},E.polygonOffset=!1,u&&(E.blending=jf,E.blendSrcAlpha=Jf,E.blendDstAlpha=Xf),E.vertexShader=`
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
`+aa+FA:""}
    ${L1}
    ${jl}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${Ys}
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
    }`;{let Q=g.onBeforeRender,T=new po,L=new tt,F=[];g.drawMirror=function(...z){if(m.noMirror)return;let P=m.mirrorHoldMode!=="texture";g.holdAll=S&&P,g.holdDirection=m.mirrorHoldMode==="direction",g.holdTexture=S&&!P;let W=()=>{Q.apply(this,z);let G=g.camera.projectionMatrix.elements;E.uniforms.uMirrorRad.value.set(G[0]/2,G[5]/2),E.uniforms.uMirrorSize.value.set(B.width,B.height)};if(S){(!g.holdAll||g.holdDirection)&&W();return}R.copy(t.matrixWorld),k.copy(t.projectionMatrix),y=performance.now(),b&&b.mirror(),A.value=1;let H=f.value;m.mirrorKeep===void 0&&(f.value=Xm(u,t.position,H,o));let N=m.mirrorKeep===void 0?Jm(u,t.position):0;d(t,f.value,c.value>=.5,m.lodRangeOff,!0,N),p&&p.mirror();for(let G of v)F.push(G.visible),G.visible=!1;try{W()}finally{A.value=0,f.value=H;for(let G=v.length-1;G>=0;G--)v[G].visible=F.pop();p&&p.main(),b&&b.main(),d(t,1,c.value>=.5,m.lodRangeOff)}};let D=n.onAfterShadows;n.onAfterShadows=function(z,P,W){D&&D.apply(this,arguments),!(W!==t||!g.visible)&&(L.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),T.setFromProjectionMatrix(L),(!g.frustumCulled||T.intersectsObject(g))&&g.drawMirror(z,P,W))},g.onBeforeRender=function(z,P,W){W===t&&r.begin(performance.now())},g.onAfterRender=function(z,P,W){W===t&&r.end()}}g.renderOrder=1,n.add(g);let I=new j,S=!1,R=new tt,k=new tt,M=()=>m.mirrorHold!==void 0&&m.mirrorHold!==null?!!m.mirrorHold:(m.mirrorHalf!==void 0?m.mirrorHalf:o)&&!m.mirrorEveryFrame&&!!(w?w():(_++&1)===1),_=0;function C(Q,T,L=!1,F=null){let D=F?Math.hypot(Q.position.x-F.x,Q.position.z-F.z):1/0,z=L?0:Rt.smoothstep(D,3.2,6.4);T.value=g.position.y=.02+z*(Z1(E.uniforms.uTime.value)-.02),g.updateMatrixWorld(),E.uniforms.uSeaWorldInverse.value.copy(g.matrixWorld).invert(),Q.updateWorldMatrix(!0,!1);let P=R.equals(Q.matrixWorld)&&k.equals(Q.projectionMatrix),W=r.update(P),H=performance.now()-y;m.mirrorHold!=null||m.mirrorEveryFrame||m.mirrorHalf===!1?S=M()&&(m.mirrorHold!=null||P):S=Zm(P,W,H,o,M()),!(S&&m.mirrorHoldMode!=="texture")&&(Q.getWorldDirection(I),g.material.uniforms.uCamPitch.value=Math.min(Math.max(-I.y,0),1),g.material.uniforms.uVfov.value=Rt.degToRad(Q.fov),I.y=0,I.lengthSq()>1e-6&&(I.normalize(),g.material.uniforms.uCamF.value.set(I.x,I.z)))}return{mesh:g,updateCamera:C,ripples:x}}function Gx({polygon:e,center:t}){return e.map(([n,o],a)=>{let[i,s]=e[(a+1)%e.length],l=Math.hypot(i-n,s-o);if(!l)return[0,0,1];let h=(s-o)/l,u=(n-i)/l;return[h,u,h*(n-t[0])+u*(o-t[1])]})}var tp=new Set(["_BROOT","_BMETA","_SROOT","_SMETA","_LEAF_PIVOT","_LEAF_AXIS","_LEAF_SEED"]),J0={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},en=(e,t)=>!!(e.attributes[t]||e.attributes[t+"q"]||e.userData.treeRows&&t in J0);function X0(e,t){let n=e.attributes[t];if(n)return n;let o=e.userData.treeRows;if(o&&t in J0){let l=J0[t],h=o.rows,u=o.ids,A=(f,c)=>h[u.getX(f)*20+l+c];return{count:u.count,getX:f=>A(f,0),getY:f=>A(f,1),getZ:f=>A(f,2)}}let a=e.attributes[t+"q"],i=e.userData.quantGpu&&e.userData.quantGpu[t];if(!a||!i)return null;let s=(l,h)=>i.c[h]+i.h[h]*a.getComponent(l,h);return{count:a.count,getX:l=>s(l,0),getY:l=>s(l,1),getZ:l=>s(l,2)}}var jc=new Map;async function op(e,t,n){let o=e.userData.treeTable,a=e.attributes._tree_id;if(!o||!a)return;let i=jc.get(o);if(!i){let s=t.getObjectByName(o),l=s&&(s.geometry||s.children[0]?.geometry);if(!l){console.warn("tree table missing: "+o);return}let h=p=>{let w=p==="_BROOT"?"position":p.toLowerCase(),b=l.attributes[w]||l.attributes[w+"q"],g=l.userData.quant&&l.userData.quant[p==="_BROOT"?"POSITION":p]||l.userData.quantGpu&&l.userData.quantGpu[w],E=b.isInterleavedBufferAttribute?b.data.array:b.array,B=E instanceof Int16Array;return{count:b.count,n:b.itemSize,get:(r,y)=>B?g.c[y]+g.h[y]*b.getComponent(r,y):b.getComponent(r,y)}},u=["_BROOT","_BMETA","_SROOT","_SMETA","_LEAF_PIVOT","_LEAF_AXIS","_LEAF_SEED"].map(h),A=u[0].count,f=new Float32Array(A*20);for(let p=0;p<A;p++){n&&!(p%2048)&&await n();let w=p*20;for(let b of u)for(let g=0;g<b.n;g++)f[w++]=b.get(p,g)}let c=1024,m=Math.ceil(A*5/c),d=new Float32Array(c*m*4);d.set(f.subarray(0,Math.min(f.length,c*m*4)));let v=new Ko(d,c,m,Do,Wr);v.magFilter=v.minFilter=On,v.needsUpdate=!0,i={rows:f,tex:v,n:A,uniforms:{uTreeTab:{value:v},uTreeTabW:{value:c}}},jc.set(o,i),s.visible=!1,s.removeFromParent(),console.info(`tree table ${o}: ${A} records, ${c}x${m} float texels`)}e.userData.treeRows={rows:i.rows,ids:a}}function np(e,t){let n=e.userData.treeRows&&jc.get(e.userData.treeTable);if(!n||t.length!==n.n)return!1;let o=n.tex.image.data;for(let a=0;a<n.n;a++)n.rows[a*20+19]=t[a],a*20+19<o.length&&(o[a*20+19]=t[a]);return n.tex.needsUpdate=!0,!0}var ua=e=>e.userData.treeRows?e.userData.treeRows.rows:null;function $0(e){if(e.userData.treeRows)return{__define:"TREE_TAB",...jc.get(e.userData.treeTable).uniforms};let t=e.userData.quantGpu;if(!t)return null;let n={},o={_broot:"Broot",_bmeta:"Bmeta",_sroot:"Sroot",_smeta:"Smeta",_leaf_pivot:"LeafPivot",_leaf_axis:"LeafAxis",_leaf_seed:"LeafSeed"};for(let[a,i]of Object.entries(o)){let s=t[a];s&&(n["u"+i+"C"]={value:s.c.length===1?s.c[0]:new j(...s.c)},n["u"+i+"H"]={value:s.h.length===1?s.h[0]:new j(...s.h)})}return{__define:"TREE_Q",...n}}var Jc=.008333333333333333,Z0=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function rp(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function sp(){return{remainder:0,trunk:rp(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>rp(.53+.3*Z0(t),.3+.12*Z0(t+9),.95+.35*Z0(t+3),2.2))}}function ap(e,t,n,o){let a=Math.hypot(...t),i=e.drag*a/(1+a*a/36),s=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let l=0;l<2;l++)e.a[l]=i*t[l]-s*e.d[l]-2*e.damping*e.w*e.v[l]-.24*(n?.[l]||0),e.v[l]+=e.a[l]*o,e.d[l]+=e.v[l]*o}function ip(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=Jc;)ap(e.trunk,n,null,Jc),e.branches.forEach((a,i)=>ap(a,o[i],e.trunk.a,Jc)),e.remainder-=Jc}var fi={centers:[[32.04795687668068,15.272394050647152,-2.9930031889886366],[34.04525666965455,13.5469589159488,-2.909783447090909],[30.50718275067227,12.511697835129787,-3.0572012755954545],[28.50988295769841,10.096088646552094,-3.140421017493182],[32.33328541853409,9.751001619612424,-2.9811146544318183],[31.534365501344546,7.737993962464345,-3.0144025511909094]],radii:[[1.4495844681818182,1.8945277778987915,2.2],[1.5729533590909088,1.3044289618319547,2.2],[3.1150644954545457,1.5218337888039473,2.9000000000000004],[2.251482259090909,1.925585610323362,2.9000000000000004],[2.8066422681818177,2.1740482697199246,2.9000000000000004],[.801897790909091,1.0870241348599623,1.2000000000000002]],right:[.999133,0,.04163],depth:[.04163,0,-.999133]};var cp=`varying vec3 vSnag;
float snagHash(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453); }
float snagNoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(snagHash(i),snagHash(i+vec2(1.,0.)),f.x),mix(snagHash(i+vec2(0.,1.)),snagHash(i+vec2(1.,1.)),f.x),f.y); }
`,lp=`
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
`;function fp({wind:e,collide:t,treeDrop:n,names:o,build:a}){let i=null,s={base:3,height:17,cx:24,cz:3,tmp:new Fe,bbox:null,dynamics:sp(),uTrunk:{value:new Fe},uBranch:{value:Array.from({length:6},()=>new Fe)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Fe},uWidth:{value:12},init(w){this.bbox?this.bbox.union(w):this.bbox=w.clone(),w=this.bbox,this.base=w.min.y,this.height=w.max.y-w.min.y,this.cx=(w.min.x+w.max.x)/2,this.cz=(w.min.z+w.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(w.max.x-w.min.x,w.max.z-w.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(w){let b=e();b.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let g=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let E=Array.from({length:6},(B,r)=>{let y=r*2.39996323;return b.at(this.cx+Math.cos(y)*this.uWidth.value*.3,this.base+this.height*(.42+r*.095),this.cz+Math.sin(y)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});ip(this.dynamics,w,g,E),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((B,r)=>B.fromArray(this.dynamics.branches[r].d))}},l={centers:{value:fi.centers.map(w=>new j(w[0],w[1]+n,w[2]))},radii:{value:fi.radii.map(w=>new j(...w))},right:{value:new j(...fi.right)},depth:{value:new j(...fi.depth)}},h=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function u(w){if(w&&w.isCompressedTexture){w.userData.bled=!0;return}if(!w||!w.image||w.userData.bled)return;let b=performance.now(),g=w.image.width,E=w.image.height,B=document.createElement("canvas");B.width=g,B.height=E;let r=B.getContext("2d",{willReadFrequently:!0});r.drawImage(w.image,0,0);let y=r.getImageData(0,0,g,E),x=y.data,I=g*E,S=new Float32Array(I),R=0,k=0,M=0,_=0;for(let F=0;F<I;F++){let D=x[F*4],z=x[F*4+1],P=x[F*4+2],W=(Math.max(D,z,P)-Math.min(D,z,P))/255,H=Math.min(Math.max((W-.05)/.07,0),1),N=H*H*(3-2*H);S[F]=N,N>.95&&(R+=D,k+=z,M+=P,_++)}let C=R/Math.max(_,1),Q=k/Math.max(_,1),T=M/Math.max(_,1),L=228;for(let F=0;F<I;F++){let D=S[F],z=F*4;if(D<.5)x[z]=C,x[z+1]=Q,x[z+2]=T;else if(D<1)for(let P=0;P<3;P++)x[z+P]=Math.min(255,Math.max(0,(x[z+P]-(1-D)*L)/D));x[z+3]=Math.round(D*255)}r.putImageData(y,0,0),w.image=B,w.needsUpdate=!0,w.userData.bled=!0,console.info(`leaf atlas: ${_} leaf texels of ${I}, backdrop -> (${C|0},${Q|0},${T|0}), ${(performance.now()-b).toFixed(0)} ms`)}let A={mask:{value:null},box:{value:new vt(0,0,1,1)}};{let w=ca;A.box.value.set(w.x0,w.y0,1/(w.x1-w.x0),1/(w.y1-w.y0)),i=new Promise((b,g)=>new Vn().load("./tree-crown-mask.png?v="+a,E=>{E.minFilter=Wt,E.magFilter=Wt,E.generateMipmaps=!1,E.wrapS=Un,E.wrapT=Un,E.colorSpace=xr,b(E)},void 0,g)).catch(b=>{console.warn("tree-crown-mask.png did not load; the crown keeps every leaf",b);let g=document.createElement("canvas");g.width=g.height=1;let E=g.getContext("2d");E.fillStyle="rgb(255,128,0)",E.fillRect(0,0,1,1);let B=new Di(g);return B.colorSpace=xr,B})}let f=`uniform sampler2D uCrownMask; uniform vec4 uCrownBox; uniform float uLeafKeep; varying float vLightBias;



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
    }`;async function p(w,b,g,E=null,B=null){let r=null,y=null;if(w.traverse(ne=>{if(!ne.isMesh)return;let ve=ne.material?.name||"";ve.includes(o.bark)&&en(ne.geometry,"_sroot")?r=ne:ve.includes(o.leaf)&&en(ne.geometry,"_leaf_pivot")&&(y=ne)}),!r||!y||!A.mask.value||!g)return null;let x=ua(r.geometry),I=ua(y.geometry);if(!x||!I)return null;let S=performance.now(),R=A.mask.value.image,k=R.width,M=R.height,_=document.createElement("canvas");_.width=k,_.height=M;let C=_.getContext("2d",{willReadFrequently:!0});C.drawImage(R,0,0);let Q=C.getImageData(0,0,k,M).data,T=A.box.value,L=s.uCentre.value,F=ne=>Math.min(Math.max(ne,0),1),D=(ne,ve)=>{let Ae=F((ne-T.x)*T.z),Qe=F((ve-T.y)*T.w),K=Math.min(k-1,Math.floor(Ae*k)),fe=Math.min(M-1,Math.floor((1-Qe)*M));return Q[(fe*k+K)*4]/255},z=(ne,ve)=>{let Ae=F((ne-T.x)*T.z)*k-.5,Qe=(1-F((ve-T.y)*T.w))*M-.5,K=Math.floor(Ae),fe=Math.floor(Qe),be=Ae-K,Te=Qe-fe,Re=(nt,We)=>Q[(Math.min(M-1,Math.max(0,We))*k+Math.min(k-1,Math.max(0,nt)))*4]/255;return(Re(K,fe)*(1-be)+Re(K+1,fe)*be)*(1-Te)+(Re(K,fe+1)*(1-be)+Re(K+1,fe+1)*be)*Te},P=(ne,ve,Ae)=>{let Qe=F((Ae-ne)/(ve-ne));return Qe*Qe*(3-2*Qe)},W=ne=>ne+(ne-L.x)*.18,H=(ne,ve)=>{let Ae=ve-L.y,Qe=1-P(-2,.5,ne-L.x);return ve+(Ae*.18+Ae*.35*Qe)},N=.25,G=2,U=T.x-1,q=T.y-1,V=L.y-8,O=Math.ceil(18/N),Y=Math.ceil(20/N),te=Math.ceil(16/N),ee=new Uint8Array(O*Y*te),ae=new Uint8Array(ee.length),oe=y.geometry.attributes._tree_id,Z=new Uint32Array(g.n1);for(let ne=0;ne<oe.count;ne+=3)Z[oe.getX(ne)]++;let $=new Uint32Array(g.nu),me=0;for(let ne=0;ne<Z.length;ne++){if(B&&!(ne%2048)&&await B(),!Z[ne]||E&&E(ne))continue;let ve=ne*20,Ae=I[ve+18];if(Ae>b)continue;let Qe=I[ve+12],K=I[ve+13],fe=W(Qe);if(Ae>b*P(.1,.35,D(fe,K)))continue;let be=g.unitOf1[ne],Te=H(Qe,I[ve+14]);be===65535?me+=Z[ne]:$[be]+=Z[ne];let Re=Math.floor((fe-U)/N),nt=Math.floor((K-q)/N),We=Math.floor((Te-V)/N);if(Re>=0&&nt>=0&&We>=0&&Re<O&&nt<Y&&We<te){let et=(We*Y+nt)*O+Re;if(ae[et])continue;ae[et]=1}for(let et=-G;et<=G;et++)for(let de=-G;de<=G;de++)for(let Pe=-G;Pe<=G;Pe++){if(et*et+de*de+Pe*Pe>G*G+1)continue;let Ge=Re+et,rt=nt+de,Ve=We+Pe;Ge<0||rt<0||Ve<0||Ge>=O||rt>=Y||Ve>=te||(ee[(Ve*Y+rt)*O+Ge]|=et*et+de*de+Pe*Pe<2?3:1)}}let he=r.geometry.attributes.position,ue=r.geometry.attributes._tree_id,ge=he.count,le=new Float32Array(g.nu*3),Me=new Int16Array(g.nu).fill(-1);for(let ne=0;ne<ge;ne++){let ve=ue.getX(ne),Ae=g.unitOf0[ve];Ae===65535||g.girth[ve]<=Me[Ae]||(Me[Ae]=g.girth[ve],le[Ae*3]=he.getX(ne),le[Ae*3+1]=he.getY(ne),le[Ae*3+2]=he.getZ(ne))}let ze=(ne,ve,Ae,Qe,K)=>{let fe=Math.abs(x[ne+6])>1;return Math.hypot(Ae-(fe?x[ne+6]:le[ve*3]),Qe-(fe?x[ne+7]:le[ve*3+1]),K-(fe?x[ne+8]:le[ve*3+2]))},ke=new Float32Array(ge),se=new Float32Array(g.nu),pe=new Uint32Array(g.nu),re=new Uint32Array(g.nu),ie=new Uint8Array(g.nu),Ce=new Uint8Array(g.nu),Se=T.y+4.5;for(let ne=0;ne<ge;ne++){B&&ne%8192===0&&await B();let ve=ue.getX(ne),Ae=g.unitOf0[ve];if(Ae===65535)continue;let Qe=ve*20,K=x[Qe+11]>=.5;pe[Ae]++,Ce[Ae]||(Ce[Ae]=1,K&&x[Qe+7]>Se&&z(x[Qe+6],x[Qe+7])<.4&&(ie[Ae]=1));let fe=he.getX(ne),be=he.getY(ne),Te=he.getZ(ne);if(be<Se)continue;let Re=W(fe),nt=H(fe,Te),We=Math.floor((Re-U)/N),et=Math.floor((be-q)/N),de=Math.floor((nt-V)/N),Pe=We>=0&&et>=0&&de>=0&&We<O&&et<Y&&de<te,Ge=Pe?ee[(de*Y+et)*O+We]:0,rt=!Ge,Ve=ke[ne]=ze(Qe,Ae,fe,be,Te);if(Ge>1&&Ve>se[Ae]&&(se[Ae]=Ve),D(Re,be)<.45){re[Ae]++;continue}K&&rt&&re[Ae]++}let Be=new Float32Array(g.nu),_e=new Uint32Array(g.nu).fill(4294967295);for(let ne=0;ne<g.n0;ne++)g.unitOf0[ne]!==65535&&(_e[g.unitOf0[ne]]=ne*20);for(let ne=0;ne<g.nu;ne++){let ve=_e[ne],Ae=g.parent[ne]===65535?4294967295:_e[g.parent[ne]];ve!==4294967295&&Ae!==4294967295&&(Be[ne]=ze(Ae,g.parent[ne],x[ve+6],x[ve+7],x[ve+8]))}return{total:pe,out:re,rootOut:ie,far:ke,leafy:se,on:Be,drawn:$,drawnNone:me,ms:Math.round(performance.now()-S)}}return{Tree:s,TREE_VOLUME:l,CROWN:A,LEAF_CUTOUT:h,LEAF_SHAPE_DECL:f,BARK_DECL:c,BARK_SHAPE:d,LEAF_SHAPE:v,bleedLeafAtlas:u,judgeTwigs:p,BARK_GIRTH:m,ready:()=>i.then(w=>{A.mask.value=w})}}var Oo={NONE:65535,ALL:1,CROSS:2,SECONDARY:4,THICK:8},Xc=["all","cross","off"],Ap="cross",Ux=1314017364,Ox=288;function up(e){let t=new DataView(e);if(t.getUint32(0,!0)!==Ux)throw new Error("tree-prune.bin: not a prune file");let n=t.getUint32(8,!0),o=t.getUint32(12,!0),a=t.getUint32(16,!0),i=[0,1,2].map(m=>t.getFloat32(20+4*m,!0)),s=[0,1].map(m=>Array.from({length:8},(d,v)=>{let p=32+m*128+v*16;return[t.getUint32(p,!0),t.getFloat32(p+4,!0),t.getFloat32(p+8,!0),t.getFloat32(p+12,!0)]})),l=Ox,h=m=>{let d=new Uint16Array(e,l,m);return l+=2*m,d},u=h(n),A=h(o),f=h(a),c=new Uint8Array(e,l,a);return l+=a,{n0:n,n1:o,nu:a,flat:i,samples:s,unitOf0:u,unitOf1:A,parent:f,flags:c,girth:new Uint8Array(e,l,n)}}function dp(e,t,n){return!e||!t||!n||t.length!==e.n0*20||n.length!==e.n1*20?!1:[t,n].every((o,a)=>e.samples[a].every(([i,s,l,h])=>Math.abs(o[i*20+6]-s)<.002&&Math.abs(o[i*20+7]-l)<.002&&Math.abs(o[i*20+8]-h)<.002))}function qx(e,t,n,o=.5,a=5){let i=t==="all"?Oo.ALL:t==="cross"?Oo.CROSS:0,s=new Uint8Array(e.nu),l=u=>!!n&&(n.rootOut[u]||n.total[u]>0&&n.out[u]>o*n.total[u])&&(!n.drawn||n.drawn[u]<=a);for(let u=0;u<e.nu;u++)e.flags[u]&Oo.SECONDARY||(s[u]=e.flags[u]&i||l(u)?1:0);let h=new Uint8Array(e.nu);for(let u=0;u<e.nu;u++)!(e.flags[u]&Oo.SECONDARY)&&!s[u]&&e.parent[u]!==Oo.NONE&&(h[e.parent[u]]=1);for(let u=0;u<e.nu;u++)e.flags[u]&Oo.SECONDARY&&(s[u]=l(u)&&!h[u]?1:0);return s}function Vx(e,t,n,o=.3,a=25){if(!t?.far)return n;for(let i=0;i<e.nu;i++){let s=e.parent[i];!n[i]&&s!==Oo.NONE&&t.drawn[i]<=a&&t.on[i]>t.leafy[s]+o&&(n[i]=1)}return n}function Kx(e,t,n,o){if(!t?.far)return null;let{far:a,on:i}=t,s=Float32Array.from(t.leafy),l=new Uint8Array(a.length);for(let h=0;h<e.nu;h++){let u=e.parent[h];!n[h]&&u!==Oo.NONE&&t.leafy[h]>0&&i[h]>s[u]&&(s[u]=i[h])}for(let h=0;h<l.length;h++){let u=e.unitOf0[o[h]];u!==Oo.NONE&&a[h]>s[u]+.05&&(l[h]=1)}return l}function ef(e,t,n,o,a=null){let i=e,s=new i.constructor(i.length),l=0,h=A=>{let f=n[t[A]];return f!==Oo.NONE&&o[f]===1},u=A=>a!==null&&a[i[A]]+a[i[A+1]]+a[i[A+2]]>0;for(let A=0;A<i.length;A+=3)!h(i[A])&&!h(i[A+1])&&!h(i[A+2])&&!u(A)&&(s[l++]=i[A],s[l++]=i[A+1],s[l++]=i[A+2]);return s.slice(0,l)}function hp({data:e,bark:t,leaf:n,leafLod:o,leafRows:a,judge:i=()=>null,keepFull:s=!1}){let l=E=>{if(!E.isInterleavedBufferAttribute)return E.array;let B=new E.data.array.constructor(E.count);for(let r=0;r<E.count;r++)B[r]=E.getX(r);return B},h=l(t.geometry.attributes._tree_id),u=n?l(n.geometry.attributes._tree_id):null,A=t.userData.lod,f=t.geometry.index.constructor,c={near:(A?A.near:t.geometry.index).array,far:A&&A.far?A.far.array:null,leaf:n?n.geometry.index.array:null},m={bark:c.near.length/3,barkFar:c.far?c.far.length/3:0,leaf:c.leaf?c.leaf.length/3:0},d=null,v={},p=new Map,w=E=>p.has(E)?p.get(E):p.set(E,i(E)).get(E),b=E=>a[u[E]*20+18];if(s)for(let E of Xc)w(E);function g(E){if(E===d||!c)return v;let B=performance.now();d=E;let r=w(E),y=Vx(e,r,qx(e,E,r)),x=E==="all"?Oo.ALL:E==="cross"?Oo.CROSS:0,I=Kx(e,r,y,h),S=new f(ef(c.near,h,e.unitOf0,y,I),1),R=t.userData.lod;R?(R.near=S,c.far&&(R.far=new f(ef(c.far,h,e.unitOf0,y,I),1)),t.geometry.setIndex(R.on==="far"&&R.far?R.far:R.near)):t.geometry.setIndex(S);let k=0;n&&(n.geometry.setIndex(new n.geometry.index.constructor(ef(c.leaf,u,e.unitOf1,y),1)),k=n.geometry.index.count/3,o&&o.attach(n,b,!0));let M=p.get("off")||r,_=M?M.drawnNone:0,C=_;if(M)for(let D=0;D<e.nu;D++)_+=M.drawn[D],y[D]||(C+=M.drawn[D]);let Q=0,T=0,L=0,F=0;for(let D=0;D<e.nu;D++){if(e.flags[D]&Oo.SECONDARY){F+=y[D];continue}Q++,T+=y[D],y[D]&&!(e.flags[D]&x)&&L++}return Object.assign(v,{mode:E,shoots:Q,shootsDropped:T,judged:L,secondariesDropped:F,bark:[m.bark,S.count/3],barkFar:R&&c.far?[m.barkFar,R.far.count/3]:null,leaf:n?[m.leaf,k]:null,leavesDrawn:M?+(C/Math.max(_,1)).toFixed(3):null,ms:Math.round(performance.now()-B),judgeMs:r?r.ms:0}),s||(c=null),v}return{apply:g,get mode(){return d},out:v,stats:E=>p.get(E)||null}}var $c=8;function mp({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let a=Array.from({length:$c},()=>new vt(0,0,-1e4,0)),i={uPart:{value:a},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new vt(1,1,-1,-1)}},s=-1e9,l=NaN,h=NaN,u=()=>{for(let f of a)f.set(0,0,-1e4,0);s=-1e9};function A(f,c){if(i.uPartNow.value=c,Math.hypot(f.x-l,f.z-h)>2.5&&u(),l=f.x,h=f.z,f.y-e(f.x,f.z)>2.6)a[0].w=0;else{if(c-s>t&&a[0].w>0&&Math.hypot(f.x-a[1].x,f.z-a[1].y)>.05){for(let d=$c-1;d>1;d--)a[d].copy(a[d-1]);a[1].set(f.x,f.z,c,1),s=c}a[0].set(f.x,f.z,c,1)}let m=i.uPartBox.value;m.set(1e9,1e9,-1e9,-1e9);for(let d of a)d.w>0&&c-d.z<o&&(m.x=Math.min(m.x,d.x-n),m.y=Math.min(m.y,d.y-n),m.z=Math.max(m.z,d.x+n),m.w=Math.max(m.w,d.y+n))}return{uniforms:i,update:A,clear:u,on:i.uPartOn}}var pp=(e=.7,t=1.5)=>`
uniform vec4 uPart[${$c}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${$c-1}; i++) {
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
`;function gp({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:a,knobs:i}){let s=new Ot,l={base:new j(-.84,-.242,-.485).normalize(),light:null,t:.5};{let c=new RA("#ffedd2",.55);c.castShadow=!0,c.shadow.mapSize.set(4096,4096);let m=c.shadow.camera;m.left=-No.half,m.right=No.half,m.top=No.half,m.bottom=-No.half,m.near=No.near,m.far=No.far,c.shadow.bias=-8e-5,c.shadow.normalBias=.055;let d=new Da;d.position.set(8,2,0),s.add(d),c.target=d,s.add(c),s.add(new QA("#f4f2e8","#aeb492",.45)),l.light=c,h(.5)}function h(c){l.t=c;let m=(c-.5)*Math.PI*.85,d=l.base.clone().applyAxisAngle(new j(0,1,0),m);t.value.copy(d).negate(),l.light.position.copy(d.multiplyScalar(-420)).add(l.light.target.position)}function u(c){n.value=c?1:0,o.value=c?1:0,c?e.add(s):e.remove(s)}function A(){if(!l.light)return;let c=i.shadow||4096;if(c!==l.light.shadow.mapSize.x){l.light.shadow.mapSize.set(c,c),l.light.shadow.map&&(l.light.shadow.map.dispose(),l.light.shadow.map=null);let m=4096/c;l.light.shadow.bias=-8e-5*m,l.light.shadow.normalBias=.055*m}}function f(){l.light&&(l.light.shadow.map&&(a.map.value=l.light.shadow.map.texture,a.matrix.value.copy(l.light.shadow.matrix),a.size.value.copy(l.light.shadow.mapSize)),a.on.value=s.parent===e&&l.light.shadow.map?1:0)}return{SUN:l,sunRig:s,placeSun:h,setLiveLight:u,updateShadowMapSize:A,updateShadowUniforms:f}}var Zc=e=>e.userData.castIndex||e.geometry.index;function vp({renderer:e,light:t,knobs:n}){let o=e.shadowMap,a=o.render,i=e.getContext(),s=new Ot,l=new WeakSet,h=new WeakMap,u=[],A=[],f=[],c=[],m=[],d=[],v=null,p=!0,w=[],b=new Ut,g=new j,E=new tt,B=new j,r=!0,y=null,x=2,I=.1,S=3;function R(N,G,U,q,V=!1){let O=N.geometry;if(!O||N.isInstancedMesh||N.isBatchedMesh||N.isSkinnedMesh||N.morphTargetInfluences||(!O.boundingSphere&&O.attributes.position?.array&&O.computeBoundingSphere(),!O.boundingSphere||!isFinite(O.boundingSphere.radius)||!G.camera.isOrthographicCamera))return null;b.copy(O.boundingSphere).applyMatrix4(N.matrixWorld);let Y=G.camera,te=U*Y.zoom/(Y.right-Y.left),ee=q*Y.zoom/(Y.top-Y.bottom),ae=O.attributes._flower_root&&O.attributes.flowerWind?.normalized,oe=ae||V&&!N.customDepthMaterial?.52:x+I*b.radius,Z,$;if((ae||V)&&O.boundingBox&&!O.boundingBox.isEmpty()){E.multiplyMatrices(G.matrix,N.matrixWorld);let le=E.elements;O.boundingBox.getCenter(g).applyMatrix4(E),O.boundingBox.getSize(B).multiplyScalar(.5),Z=(Math.abs(le[0])*B.x+Math.abs(le[4])*B.y+Math.abs(le[8])*B.z)*U+oe*te,$=(Math.abs(le[1])*B.x+Math.abs(le[5])*B.y+Math.abs(le[9])*B.z)*q+oe*ee}else g.copy(b.center).applyMatrix4(G.matrix),Z=(b.radius+oe)*te,$=(b.radius+oe)*ee;let me=Math.max(0,Math.floor(g.x*U-Z)-S),he=Math.min(U,Math.ceil(g.x*U+Z)+S),ue=Math.max(0,Math.floor(g.y*q-$)-S),ge=Math.min(q,Math.ceil(g.y*q+$)+S);return isFinite(me+ue+he+ge)?he>me&&ge>ue?[me,ue,he,ge]:[0,0,0,0]:null}let k=N=>(N[2]-N[0])*(N[3]-N[1]);function M(N,G){N[0]=Math.min(N[0],G[0]),N[1]=Math.min(N[1],G[1]),N[2]=Math.max(N[2],G[2]),N[3]=Math.max(N[3],G[3])}function _(N,G){if(!w.length)return 0;if(w.length===1)return k(w[0])/(N*G);let U=w[0].slice(),q=0;for(let V of w)M(U,V),q+=k(V);return w.length>1&&k(U)<=q&&(w.length=1,w[0]=U,q=k(U)),q/(N*G)}let C={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},Q=()=>{},T=N=>!!(N.userData.shadowDynamic||N.customDepthMaterial&&!N.userData.shadowStatic||N.isSkinnedMesh||N.morphTargetInfluences||l.has(N));function L(N){u.length=A.length=c.length=m.length=0;let G=t.shadow;m.push(G.mapSize.x,G.mapSize.y);for(let U of G.matrix.elements)m.push(U);N.traverseVisible(U=>{if(!U.castShadow||!(U.isMesh||U.isLine||U.isPoints))return;let q=h.get(U);if(q&&!l.has(U)&&!U.matrixWorld.equals(q.matrix)&&l.add(U),T(U)){c.push(U);return}u.push(U);let V=U.geometry,O=Array.isArray(U.material)?U.material:[U.material];q&&q.index!==Zc(U)&&A.push(U),m.push(U,V,V.drawRange.start,V.drawRange.count,U.frustumCulled,U.customDepthMaterial);for(let Y of O)m.push(Y,Y.visible,Y.side,Y.shadowSide,Y.alphaTest,Y.map,Y.alphaMap)}),C.staticCasters=u.length,C.dynamicCasters=c.length}let F=N=>N.isMesh&&!N.isInstancedMesh&&!N.isBatchedMesh&&!Array.isArray(N.material)&&!N.material.displacementMap&&(!N.customDepthMaterial||N.customDepthMaterial.userData.warped);function D(N,G,U){let q=null;for(let V of A){let O=V.userData.lod,Y=h.get(V).index,te=Zc(V);if(!F(V)||!O||!O.far||!(Y===O.far&&te===O.near||Y===O.near&&te===O.far))return null;let ee=R(V,N,G,U,!0);if(!ee||!k(ee))return null;q?M(q,ee):q=ee}return q&&k(q)<.5*G*U?q:null}let z=()=>{if(m.length!==d.length)return!0;for(let N=0;N<m.length;N++)if(m[N]!==d[N])return!0;return!1},P=(N,G)=>{let U=new wr(N,G,{minFilter:On,magFilter:On});return U.texture.name="sun.shadowCache",U},W=(N,G)=>{let U=e.info.render,q=U.triangles,V=U.calls;N(),G.tris=U.triangles-q,G.calls=U.calls-V};return o.render=function(N,G,U){let q=n.shadowCache===!1||this.type===Vf;if(q&&v&&(v.dispose(),v=null,d.length=0),q||!this.enabled||!this.autoUpdate&&!this.needsUpdate||N.length!==1||N[0]!==t)return a.call(this,N,G,U);let V=t.shadow,O=V.mapSize.x,Y=V.mapSize.y,te=e.getRenderTarget(),ee=e.getActiveCubeFace(),ae=e.getActiveMipmapLevel();if(V.map||(V.map=P(O,Y),V.map.texture.name=t.name+".shadowMap",V.camera.updateProjectionMatrix()),V.updateMatrices(t),(!v||v.width!==O||v.height!==Y)&&(v&&v.dispose(),v=P(O,Y),p=!0,C.reason="size"),L(G),z()&&(p=!0,C.reason=C.reason||"casters"),p||A.length){let ue=p||n.shadowPartial===!1?null:D(V,O,Y);if(ue){let[le,Me,ze,ke]=ue;v.scissor.set(le,Me,ze-le,ke-Me),v.scissorTest=!0;for(let se of u){let pe=F(se)&&R(se,V,O,Y,!0);pe&&(pe[0]>=ze||pe[1]>=ke||pe[2]<=le||pe[3]<=Me)&&f.push(se)}}let ge=V.map;V.map=v;for(let le of c)le.castShadow=!1;for(let le of f)le.castShadow=!1;try{this.needsUpdate=!0,W(()=>a.call(this,N,G,U),C.build)}finally{for(let le of c)le.castShadow=!0;for(let le of f)le.castShadow=!0;f.length=0,V.map=ge,v.scissorTest=!1}for(let le of u){let Me=h.get(le);Me?(Me.matrix.copy(le.matrixWorld),Me.index=Zc(le)):h.set(le,{matrix:le.matrixWorld.clone(),index:Zc(le)})}d.length=0;for(let le of m)d.push(le);p=!1,C.builds++,C.builtAt=performance.now(),C.lastReason=C.reason||"indices",C.reason="",ue?w.push(ue):r=!0}let oe=r||n.shadowPartial===!1||V.map!==y?1:_(O,Y),Z=oe>.5;y=V.map,C.copied=Z?1:oe,e.setRenderTarget(V.map);let $=e.properties,me=e.state;if(me.setScissorTest(!1),me.bindFramebuffer(i.READ_FRAMEBUFFER,$.get(v).__webglFramebuffer),me.bindFramebuffer(i.DRAW_FRAMEBUFFER,$.get(V.map).__webglFramebuffer),Z)i.blitFramebuffer(0,0,O,Y,0,0,O,Y,i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT,i.NEAREST);else for(let ue of w)i.blitFramebuffer(ue[0],ue[1],ue[2],ue[3],ue[0],ue[1],ue[2],ue[3],i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT,i.NEAREST);me.bindFramebuffer(i.READ_FRAMEBUFFER,null),me.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),w.length=0,r=!1;for(let ue of c){let ge=R(ue,V,O,Y);if(!ge){r=!0;break}k(ge)&&w.push(ge)}s.children=c;let he=e.clear;e.clear=Q;try{this.needsUpdate=!0,W(()=>a.call(this,N,s,U),C.frame)}finally{e.clear=he,s.children=[]}e.setRenderTarget(te,ee,ae),this.needsUpdate=!1},{stats:C,invalidate:(N="invalidate")=>{p=!0,C.reason=N},get cache(){return v}}}function xp(e,t,n){if(!n.bbox||t.x<=0||!e.isPerspectiveCamera)return!1;let o=e.projectionMatrix.elements;if(!(o[0]>0&&o[5]>0)||o[1]||o[4])return!1;e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements,i=a[0]/o[0],s=a[4]/o[5];if(!(-a[8]+i*o[8]+s*o[9]>Math.abs(i)+Math.abs(s)))return!1;let h=0;for(let A of n.uBranch.value)h=Math.max(h,A.length());let u=5+2*n.uTrunk.value.length()+4*h;return a[12]>n.bbox.max.x+u}var yp={type:"change"},tf={type:"start"},wp={type:"end"},el=new Qi,Ep=new ki,Yx=Math.cos(70*Rt.DEG2RAD),tl=class extends uA{constructor(t,n){super(),this.object=t,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Pr.ROTATE,MIDDLE:Pr.DOLLY,RIGHT:Pr.PAN},this.touches={ONE:Gr.ROTATE,TWO:Gr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return l.phi},this.getAzimuthalAngle=function(){return l.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(K){K.addEventListener("keydown",re),this._domElementKeyEvents=K},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",re),this._domElementKeyEvents=null},this.saveState=function(){o.target0.copy(o.target),o.position0.copy(o.object.position),o.zoom0=o.object.zoom},this.reset=function(){o.target.copy(o.target0),o.object.position.copy(o.position0),o.object.zoom=o.zoom0,o.object.updateProjectionMatrix(),o.dispatchEvent(yp),o.update(),i=a.NONE},this.update=(function(){let K=new j,fe=new eo().setFromUnitVectors(t.up,new j(0,1,0)),be=fe.clone().invert(),Te=new j,Re=new eo,nt=new j,We=2*Math.PI;return function(de=null){let Pe=o.object.position;K.copy(Pe).sub(o.target),K.applyQuaternion(fe),l.setFromVector3(K),o.autoRotate&&i===a.NONE&&k(S(de)),o.enableDamping?(l.theta+=h.theta*o.dampingFactor,l.phi+=h.phi*o.dampingFactor):(l.theta+=h.theta,l.phi+=h.phi);let Ge=o.minAzimuthAngle,rt=o.maxAzimuthAngle;isFinite(Ge)&&isFinite(rt)&&(Ge<-Math.PI?Ge+=We:Ge>Math.PI&&(Ge-=We),rt<-Math.PI?rt+=We:rt>Math.PI&&(rt-=We),Ge<=rt?l.theta=Math.max(Ge,Math.min(rt,l.theta)):l.theta=l.theta>(Ge+rt)/2?Math.max(Ge,l.theta):Math.min(rt,l.theta)),l.phi=Math.max(o.minPolarAngle,Math.min(o.maxPolarAngle,l.phi)),l.makeSafe(),o.enableDamping===!0?o.target.addScaledVector(A,o.dampingFactor):o.target.add(A),o.target.sub(o.cursor),o.target.clampLength(o.minTargetRadius,o.maxTargetRadius),o.target.add(o.cursor);let Ve=!1;if(o.zoomToCursor&&r||o.object.isOrthographicCamera)l.radius=D(l.radius);else{let mt=l.radius;l.radius=D(l.radius*u),Ve=mt!=l.radius}if(K.setFromSpherical(l),K.applyQuaternion(be),Pe.copy(o.target).add(K),o.object.lookAt(o.target),o.enableDamping===!0?(h.theta*=1-o.dampingFactor,h.phi*=1-o.dampingFactor,A.multiplyScalar(1-o.dampingFactor)):(h.set(0,0,0),A.set(0,0,0)),o.zoomToCursor&&r){let mt=null;if(o.object.isPerspectiveCamera){let dt=K.length();mt=D(dt*u);let Pt=dt-mt;o.object.position.addScaledVector(E,Pt),o.object.updateMatrixWorld(),Ve=!!Pt}else if(o.object.isOrthographicCamera){let dt=new j(B.x,B.y,0);dt.unproject(o.object);let Pt=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),o.object.updateProjectionMatrix(),Ve=Pt!==o.object.zoom;let At=new j(B.x,B.y,0);At.unproject(o.object),o.object.position.sub(At).add(dt),o.object.updateMatrixWorld(),mt=K.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),o.zoomToCursor=!1;mt!==null&&(this.screenSpacePanning?o.target.set(0,0,-1).transformDirection(o.object.matrix).multiplyScalar(mt).add(o.object.position):(el.origin.copy(o.object.position),el.direction.set(0,0,-1).transformDirection(o.object.matrix),Math.abs(o.object.up.dot(el.direction))<Yx?t.lookAt(o.target):(Ep.setFromNormalAndCoplanarPoint(o.object.up,o.target),el.intersectPlane(Ep,o.target))))}else if(o.object.isOrthographicCamera){let mt=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),mt!==o.object.zoom&&(o.object.updateProjectionMatrix(),Ve=!0)}return u=1,r=!1,Ve||Te.distanceToSquared(o.object.position)>s||8*(1-Re.dot(o.object.quaternion))>s||nt.distanceToSquared(o.target)>s?(o.dispatchEvent(yp),Te.copy(o.object.position),Re.copy(o.object.quaternion),nt.copy(o.target),!0):!1}})(),this.dispose=function(){o.domElement.removeEventListener("contextmenu",Se),o.domElement.removeEventListener("pointerdown",he),o.domElement.removeEventListener("pointercancel",ge),o.domElement.removeEventListener("wheel",ze),o.domElement.removeEventListener("pointermove",ue),o.domElement.removeEventListener("pointerup",ge),o.domElement.getRootNode().removeEventListener("keydown",se,{capture:!0}),o._domElementKeyEvents!==null&&(o._domElementKeyEvents.removeEventListener("keydown",re),o._domElementKeyEvents=null)};let o=this,a={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},i=a.NONE,s=1e-6,l=new Tl,h=new Tl,u=1,A=new j,f=new Fe,c=new Fe,m=new Fe,d=new Fe,v=new Fe,p=new Fe,w=new Fe,b=new Fe,g=new Fe,E=new j,B=new Fe,r=!1,y=[],x={},I=!1;function S(K){return K!==null?2*Math.PI/60*o.autoRotateSpeed*K:2*Math.PI/60/60*o.autoRotateSpeed}function R(K){let fe=Math.abs(K*.01);return Math.pow(.95,o.zoomSpeed*fe)}function k(K){h.theta-=K}function M(K){h.phi-=K}let _=(function(){let K=new j;return function(be,Te){K.setFromMatrixColumn(Te,0),K.multiplyScalar(-be),A.add(K)}})(),C=(function(){let K=new j;return function(be,Te){o.screenSpacePanning===!0?K.setFromMatrixColumn(Te,1):(K.setFromMatrixColumn(Te,0),K.crossVectors(o.object.up,K)),K.multiplyScalar(be),A.add(K)}})(),Q=(function(){let K=new j;return function(be,Te){let Re=o.domElement;if(o.object.isPerspectiveCamera){let nt=o.object.position;K.copy(nt).sub(o.target);let We=K.length();We*=Math.tan(o.object.fov/2*Math.PI/180),_(2*be*We/Re.clientHeight,o.object.matrix),C(2*Te*We/Re.clientHeight,o.object.matrix)}else o.object.isOrthographicCamera?(_(be*(o.object.right-o.object.left)/o.object.zoom/Re.clientWidth,o.object.matrix),C(Te*(o.object.top-o.object.bottom)/o.object.zoom/Re.clientHeight,o.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),o.enablePan=!1)}})();function T(K){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u/=K:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function L(K){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u*=K:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function F(K,fe){if(!o.zoomToCursor)return;r=!0;let be=o.domElement.getBoundingClientRect(),Te=K-be.left,Re=fe-be.top,nt=be.width,We=be.height;B.x=Te/nt*2-1,B.y=-(Re/We)*2+1,E.set(B.x,B.y,1).unproject(o.object).sub(o.object.position).normalize()}function D(K){return Math.max(o.minDistance,Math.min(o.maxDistance,K))}function z(K){f.set(K.clientX,K.clientY)}function P(K){F(K.clientX,K.clientX),w.set(K.clientX,K.clientY)}function W(K){d.set(K.clientX,K.clientY)}function H(K){c.set(K.clientX,K.clientY),m.subVectors(c,f).multiplyScalar(o.rotateSpeed);let fe=o.domElement;k(2*Math.PI*m.x/fe.clientHeight),M(2*Math.PI*m.y/fe.clientHeight),f.copy(c),o.update()}function N(K){b.set(K.clientX,K.clientY),g.subVectors(b,w),g.y>0?T(R(g.y)):g.y<0&&L(R(g.y)),w.copy(b),o.update()}function G(K){v.set(K.clientX,K.clientY),p.subVectors(v,d).multiplyScalar(o.panSpeed),Q(p.x,p.y),d.copy(v),o.update()}function U(K){F(K.clientX,K.clientY),K.deltaY<0?L(R(K.deltaY)):K.deltaY>0&&T(R(K.deltaY)),o.update()}function q(K){let fe=!1;switch(K.code){case o.keys.UP:K.ctrlKey||K.metaKey||K.shiftKey?M(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):Q(0,o.keyPanSpeed),fe=!0;break;case o.keys.BOTTOM:K.ctrlKey||K.metaKey||K.shiftKey?M(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):Q(0,-o.keyPanSpeed),fe=!0;break;case o.keys.LEFT:K.ctrlKey||K.metaKey||K.shiftKey?k(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):Q(o.keyPanSpeed,0),fe=!0;break;case o.keys.RIGHT:K.ctrlKey||K.metaKey||K.shiftKey?k(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):Q(-o.keyPanSpeed,0),fe=!0;break}fe&&(K.preventDefault(),o.update())}function V(K){if(y.length===1)f.set(K.pageX,K.pageY);else{let fe=Ae(K),be=.5*(K.pageX+fe.x),Te=.5*(K.pageY+fe.y);f.set(be,Te)}}function O(K){if(y.length===1)d.set(K.pageX,K.pageY);else{let fe=Ae(K),be=.5*(K.pageX+fe.x),Te=.5*(K.pageY+fe.y);d.set(be,Te)}}function Y(K){let fe=Ae(K),be=K.pageX-fe.x,Te=K.pageY-fe.y,Re=Math.sqrt(be*be+Te*Te);w.set(0,Re)}function te(K){o.enableZoom&&Y(K),o.enablePan&&O(K)}function ee(K){o.enableZoom&&Y(K),o.enableRotate&&V(K)}function ae(K){if(y.length==1)c.set(K.pageX,K.pageY);else{let be=Ae(K),Te=.5*(K.pageX+be.x),Re=.5*(K.pageY+be.y);c.set(Te,Re)}m.subVectors(c,f).multiplyScalar(o.rotateSpeed);let fe=o.domElement;k(2*Math.PI*m.x/fe.clientHeight),M(2*Math.PI*m.y/fe.clientHeight),f.copy(c)}function oe(K){if(y.length===1)v.set(K.pageX,K.pageY);else{let fe=Ae(K),be=.5*(K.pageX+fe.x),Te=.5*(K.pageY+fe.y);v.set(be,Te)}p.subVectors(v,d).multiplyScalar(o.panSpeed),Q(p.x,p.y),d.copy(v)}function Z(K){let fe=Ae(K),be=K.pageX-fe.x,Te=K.pageY-fe.y,Re=Math.sqrt(be*be+Te*Te);b.set(0,Re),g.set(0,Math.pow(b.y/w.y,o.zoomSpeed)),T(g.y),w.copy(b);let nt=(K.pageX+fe.x)*.5,We=(K.pageY+fe.y)*.5;F(nt,We)}function $(K){o.enableZoom&&Z(K),o.enablePan&&oe(K)}function me(K){o.enableZoom&&Z(K),o.enableRotate&&ae(K)}function he(K){o.enabled!==!1&&(y.length===0&&(o.domElement.setPointerCapture(K.pointerId),o.domElement.addEventListener("pointermove",ue),o.domElement.addEventListener("pointerup",ge)),!ne(K)&&(Be(K),K.pointerType==="touch"?ie(K):le(K)))}function ue(K){o.enabled!==!1&&(K.pointerType==="touch"?Ce(K):Me(K))}function ge(K){switch(_e(K),y.length){case 0:o.domElement.releasePointerCapture(K.pointerId),o.domElement.removeEventListener("pointermove",ue),o.domElement.removeEventListener("pointerup",ge),o.dispatchEvent(wp),i=a.NONE;break;case 1:let fe=y[0],be=x[fe];ie({pointerId:fe,pageX:be.x,pageY:be.y});break}}function le(K){let fe;switch(K.button){case 0:fe=o.mouseButtons.LEFT;break;case 1:fe=o.mouseButtons.MIDDLE;break;case 2:fe=o.mouseButtons.RIGHT;break;default:fe=-1}switch(fe){case Pr.DOLLY:if(o.enableZoom===!1)return;P(K),i=a.DOLLY;break;case Pr.ROTATE:if(K.ctrlKey||K.metaKey||K.shiftKey){if(o.enablePan===!1)return;W(K),i=a.PAN}else{if(o.enableRotate===!1)return;z(K),i=a.ROTATE}break;case Pr.PAN:if(K.ctrlKey||K.metaKey||K.shiftKey){if(o.enableRotate===!1)return;z(K),i=a.ROTATE}else{if(o.enablePan===!1)return;W(K),i=a.PAN}break;default:i=a.NONE}i!==a.NONE&&o.dispatchEvent(tf)}function Me(K){switch(i){case a.ROTATE:if(o.enableRotate===!1)return;H(K);break;case a.DOLLY:if(o.enableZoom===!1)return;N(K);break;case a.PAN:if(o.enablePan===!1)return;G(K);break}}function ze(K){o.enabled===!1||o.enableZoom===!1||i!==a.NONE||(K.preventDefault(),o.dispatchEvent(tf),U(ke(K)),o.dispatchEvent(wp))}function ke(K){let fe=K.deltaMode,be={clientX:K.clientX,clientY:K.clientY,deltaY:K.deltaY};switch(fe){case 1:be.deltaY*=16;break;case 2:be.deltaY*=100;break}return K.ctrlKey&&!I&&(be.deltaY*=10),be}function se(K){K.key==="Control"&&(I=!0,o.domElement.getRootNode().addEventListener("keyup",pe,{passive:!0,capture:!0}))}function pe(K){K.key==="Control"&&(I=!1,o.domElement.getRootNode().removeEventListener("keyup",pe,{passive:!0,capture:!0}))}function re(K){o.enabled===!1||o.enablePan===!1||q(K)}function ie(K){switch(ve(K),y.length){case 1:switch(o.touches.ONE){case Gr.ROTATE:if(o.enableRotate===!1)return;V(K),i=a.TOUCH_ROTATE;break;case Gr.PAN:if(o.enablePan===!1)return;O(K),i=a.TOUCH_PAN;break;default:i=a.NONE}break;case 2:switch(o.touches.TWO){case Gr.DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;te(K),i=a.TOUCH_DOLLY_PAN;break;case Gr.DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;ee(K),i=a.TOUCH_DOLLY_ROTATE;break;default:i=a.NONE}break;default:i=a.NONE}i!==a.NONE&&o.dispatchEvent(tf)}function Ce(K){switch(ve(K),i){case a.TOUCH_ROTATE:if(o.enableRotate===!1)return;ae(K),o.update();break;case a.TOUCH_PAN:if(o.enablePan===!1)return;oe(K),o.update();break;case a.TOUCH_DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;$(K),o.update();break;case a.TOUCH_DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;me(K),o.update();break;default:i=a.NONE}}function Se(K){o.enabled!==!1&&K.preventDefault()}function Be(K){y.push(K.pointerId)}function _e(K){delete x[K.pointerId];for(let fe=0;fe<y.length;fe++)if(y[fe]==K.pointerId){y.splice(fe,1);return}}function ne(K){for(let fe=0;fe<y.length;fe++)if(y[fe]==K.pointerId)return!0;return!1}function ve(K){let fe=x[K.pointerId];fe===void 0&&(fe=new Fe,x[K.pointerId]=fe),fe.set(K.pageX,K.pageY)}function Ae(K){let fe=K.pointerId===y[0]?y[1]:y[0];return x[fe]}o.domElement.addEventListener("contextmenu",Se),o.domElement.addEventListener("pointerdown",he),o.domElement.addEventListener("pointercancel",ge),o.domElement.addEventListener("wheel",ze,{passive:!1}),o.domElement.getRootNode().addEventListener("keydown",se,{passive:!0,capture:!0}),this.update()}};var jx=18/36;function ol(e){return 2*Math.atan(jx/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(ol(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var of=-.135;function Jx(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(of+t*(-.2068-of))*n}var bp=.122,z6={w:3840,h:1600,ax:3840*(.5-of),ay:1600*(.5+bp)};function Bp({canvas:e}){let t=new Ri(ol(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:bp};function o(){t.setViewOffset(innerWidth,innerHeight,Jx(innerWidth/innerHeight)*innerWidth,-n.shift*innerHeight,innerWidth,innerHeight)}o();let a=new j(3,4.45,120),i=new j(8,4.45,0);t.position.copy(a);let s=new tl(t,e);s.target.copy(i),s.enableDamping=!0,s.dampingFactor=.06,s.minDistance=6,s.maxDistance=320,s.maxPolarAngle=Math.PI*.495;let l=null,h=()=>{};function u(v){l=v.FLY,h=()=>v.syncFromCamera()}function A(v,p,w,b,g,E){return t.position.set(v,p,w),t.lookAt(b,g,E),h(),{eye:t.position.toArray(),yaw:l.yaw,pitch:l.pitch}}function f(v){if(l.on=v==="fly",l.on)s.update(),h(),s.enabled=!1;else{let w=new j;t.getWorldDirection(w),s.target.copy(t.position).addScaledVector(w,60),t.rotation.z=0,t.fov=l.fov0,o(),s.enabled=!0,s.update()}let p=document.getElementById("c-cam");p&&p.value!==v&&(p.value=v)}function c(){s.enabled=!1,t.position.copy(a),s.target.copy(i),t.up.set(0,1,0),t.lookAt(i),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=l.fov0=ol(t.aspect),o(),t.updateProjectionMatrix(),l.on=!0,h();let v=document.getElementById("c-cam");v&&(v.value="fly")}let m=1.33;function d(){c(),t.position.lerpVectors(i,a,m),s.target.copy(i)}return{camera:t,controls:s,heroFov:ol,HORIZON:n,applyHorizon:o,HERO_POS:a,HERO_TARGET:i,DEFAULT_PULLBACK:m,LOOKAT:A,setCamMode:f,restoreHero:c,restoreDefault:d,bindFly:u}}var xo=.008333333333333333,Xx=xo*xo,nf=Math.exp(-.7*xo),$x=28,Ai=class{constructor({nx:t,ny:n,positions:o,pins:a}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let u of a)this.inv[u]=0;this.pins=a;let i=[];this.accumulator=0,this.time=0;let s=(u,A,f)=>{let c=Math.hypot(...[0,1,2].map(m=>o[u*3+m]-o[A*3+m]));i.push({a:u,b:A,length:c,compliance:f})};for(let u=0;u<n;u++)for(let A=0;A<t;A++){let f=u*t+A;A+1<t&&s(f,f+1,1e-8),u+1<n&&s(f,f+t,1e-8),A+1<t&&u+1<n&&(s(f,f+t+1,5e-8),s(f+1,f+t,5e-8)),A+2<t&&s(f,f+2,2e-4),u+2<n&&s(f,f+2*t,2e-4)}let l=i.filter(u=>this.inv[u.a]+this.inv[u.b]>0),h=l.length;this.ends=new Int32Array(h*2),this.length=new Float64Array(h),this.alpha=new Float64Array(h),this.lambda=new Float64Array(h),this.share=new Float64Array(h),this.give=new Float64Array(h*2),l.forEach((u,A)=>{this.give[A*2]=this.inv[u.a],this.give[A*2+1]=this.inv[u.b],this.ends[A*2]=u.a*3,this.ends[A*2+1]=u.b*3,this.length[A]=u.length,this.alpha[A]=u.compliance/Xx,this.share[A]=1/(this.inv[u.a]+this.inv[u.b]+this.alpha[A])}),this.taut=i.filter(u=>u.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let u=0;u<this.inv.length;u++){let A=a[0],f=1/0;for(let c of a){let m=Math.hypot(...[0,1,2].map(d=>o[u*3+d]-o[c*3+d]));m<f&&(f=m,A=c)}this.tetherPin[u]=A*3,this.tetherLength[u]=f*1.015}}step(t,n,o=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=xo;)this.substep(n,o),this.accumulator-=xo}substep(t,n){let{x:o,previous:a,velocity:i,inv:s,rest:l,nx:h,ny:u}=this,A=s.length;a.set(o),this.time+=xo;let f=this.time*2.6,c=this.time*4.3;for(let r=0,y=0,x=0;r<A;r++,++x===h&&(x=0,y++)){let I=r*3;if(!s[r]){o[I]=l[I],o[I+1]=l[I+1],o[I+2]=l[I+2],i[I]=i[I+1]=i[I+2]=0;continue}let S=x>0?I-3:I,R=x+1<h?I+3:I,k=y>0?I-3*h:I,M=y+1<u?I+3*h:I,_=a[R]-a[S],C=a[R+1]-a[S+1],Q=a[R+2]-a[S+2],T=a[M]-a[k],L=a[M+1]-a[k+1],F=a[M+2]-a[k+2],D=C*F-Q*L,z=Q*T-_*F,P=_*L-C*T,W=Math.sqrt(D*D+z*z+P*P)||1;D/=W,z/=W,P/=W;let H=t(a[I],a[I+1],a[I+2]),N=H[0],G=H[1],U=N-i[I],q=-i[I+1],V=G-i[I+2],O=U*D+q*z+V*P,Y=Math.sqrt(N*N+G*G),te=Math.max(0,Math.min(1,(3.5-Y)/1.5)),ee=1+3*te*te*(3-2*te),ae=l[I]*.72+l[I+2]*.61,oe=te*Math.min(1.3,Y*1.35)*(.72*Math.sin(f+ae+l[I+1]*.65)+.28*Math.sin(c+ae*1.7-l[I+1]*1.2)),Z=O+oe,$=Math.max(-28,Math.min(28,1.05*ee*Z*Math.abs(Z))),me=(.06+.18*Math.min(10,Math.sqrt(U*U+q*q+V*V)))*(1+1.8*te);i[I]=(i[I]+($*D+me*(U-O*D))*xo)*nf,i[I+1]=(i[I+1]+($*z+me*(q-O*z)-9.81)*xo)*nf,i[I+2]=(i[I+2]+($*P+me*(V-O*P))*xo)*nf,o[I]+=i[I]*xo,o[I+1]+=i[I+1]*xo,o[I+2]+=i[I+2]*xo}let{ends:m,give:d,length:v,alpha:p,lambda:w,share:b,tetherPin:g,tetherLength:E}=this,B=v.length;w.fill(0);for(let r=0;r<$x;r++){for(let y=0;y<B;y++){let x=m[y*2],I=m[y*2+1],S=o[I]-o[x],R=o[I+1]-o[x+1],k=o[I+2]-o[x+2],M=Math.sqrt(S*S+R*R+k*k)||1e-9,_=(v[y]-M-p[y]*w[y])*b[y];w[y]+=_;let C=_/M,Q=d[y*2]*C,T=d[y*2+1]*C;o[x]-=Q*S,o[x+1]-=Q*R,o[x+2]-=Q*k,o[I]+=T*S,o[I+1]+=T*R,o[I+2]+=T*k}for(let y=0;y<A;y++)if(s[y]){let x=y*3,I=g[y],S=E[y],R=o[x]-l[I],k=o[x+1]-l[I+1],M=o[x+2]-l[I+2],_=R*R+k*k+M*M;if(_>S*S){let C=S/Math.sqrt(_);o[x]=l[I]+R*C,o[x+1]=l[I+1]+k*C,o[x+2]=l[I+2]+M*C}o[x+1]<n&&(o[x+1]=n)}}for(let r=0;r<A;r++)if(s[r]){let y=r*3;i[y]=(o[y]-a[y])/xo,i[y+1]=(o[y+1]-a[y+1])/xo,i[y+2]=(o[y+2]-a[y+2])/xo}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function Ip(e,t){let n=new Map,o=[],a=new Float64Array(e.length);for(let i=0;i<t.length;i+=3){let[s,l,h]=[t[i]*3,t[i+1]*3,t[i+2]*3],u=(f,c,m)=>e[f+m]-e[c+m],A=[0,1,2].map(f=>{let c=(f+1)%3,m=(f+2)%3;return u(h,l,c)*u(s,l,m)-u(h,l,m)*u(s,l,c)});for(let f of[s,l,h])for(let c=0;c<3;c++)a[f+c]+=A[c]}for(let i=0;i<a.length;i+=3){let s=1/(Math.hypot(a[i],a[i+1],a[i+2])||1);a[i]*=s,a[i+1]*=s,a[i+2]*=s}for(let i=0;i<e.length/3;i++){let s=Math.round(e[i*3]*2e4)+","+Math.round(e[i*3+1]*2e4)+","+Math.round(e[i*3+2]*2e4),l=n.get(s);if(!l){n.set(s,[[i]]);continue}let h=l.find(([u])=>a[u*3]*a[i*3]+a[u*3+1]*a[i*3+1]+a[u*3+2]*a[i*3+2]>.15);h?h.push(i):l.push([i])}for(let i of n.values())for(let s of i)s.length>1&&o.push(s.length,...s);return Int32Array.from(o)}function Cp(e,t){for(let n=0;n<t.length;n+=t[n]+1){let o=0,a=0,i=0,s=n+1+t[n];for(let h=n+1;h<s;h++){let u=t[h]*3;o+=e[u],a+=e[u+1],i+=e[u+2]}let l=1/(Math.sqrt(o*o+a*a+i*i)||1);o*=l,a*=l,i*=l;for(let h=n+1;h<s;h++){let u=t[h]*3;e[u]=o,e[u+1]=a,e[u+2]=i}}}function Zx(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),a=new Int32Array(4*o.length),i=new Float64Array(a.length),s=new Float64Array(o.length);for(let l=0;l<o.length;l++){let h=n[l];o[l]=h.id,s[l]=h.blend,a.set(h.keys,l*4),i.set(h.weights,l*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:a,weights:i,blend:s}})}var e5=1/30;function Sp(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let a=this.bind(o);for(;!a.next().done;);},async prepare(o,a){let i=this.bind(o),s=performance.now();for(;!i.next().done;)performance.now()-s<4||(await a(),s=performance.now())},*bind(o){let a=o.geometry,i=a.attributes.position,s=Float32Array.from(i.array),l=i.count;o.updateWorldMatrix(!0,!1);for(let C=0;C<l;C++)s[C*3+1]=-i.getZ(C),s[C*3+2]=i.getY(C);let h=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),u=new e.Vector3(1,0,0).transformDirection(h),A=new e.Vector3(u.z,0,-u.x),f=C=>.208+.12*C*C,c=new Uint8Array(l),m=Int32Array.from({length:l},(C,Q)=>Q),d=C=>{for(;m[C]!==C;)m[C]=m[m[C]],C=m[C];return C},v=(C,Q)=>{c[C]&&c[Q]&&(m[d(C)]=d(Q))},p=new Map;for(let C=0;C<l;C++){C%2048||(yield);let Q=s[C*3],T=s[C*3+2];if(c[C]=Math.abs(Q)<.858&&T<f(Q)-.012,!c[C])continue;let L=Q>.704?1:0,F=Math.round(Q*1e4),D=Math.round(s[C*3+1]*1e4),z=Math.round(T*1e4),P=Math.abs(F)<5e4&&Math.abs(D)<5e4&&Math.abs(z)<5e4?(((F+5e4)*100001+(D+5e4))*100001+(z+5e4))*2+L:`${F},${D},${z},${L}`;p.has(P)?v(C,p.get(P)):p.set(P,C)}let w=a.index?.array||Uint32Array.from({length:l},(C,Q)=>Q);for(let C=0;C<w.length;C+=3)for(let Q=0;Q<3;Q++){!Q&&!(C%6144)&&(yield);let T=w[C+Q],L=w[C+(Q+1)%3];s[T*3]>.704==s[L*3]>.704&&v(T,L)}let b=new Map;for(let C=0;C<l;C++){if(C%4096||(yield),!c[C])continue;let Q=d(C);b.has(Q)||b.set(Q,[]),b.get(Q).push(C)}let g=[...b.values()].filter(C=>C.length>150),E=.004,B=.003,r=new Map,y=new Uint8Array(l),x=(C,Q,T)=>Math.abs(C)<5e4&&Math.abs(Q)<5e4&&Math.abs(T)<5e4?((C+5e4)*100001+(Q+5e4))*100001+(T+5e4):`${C},${Q},${T}`,I=0;for(let C=0;C<g.length;C++)for(let Q of g[C]){I++%1024||(yield),y[Q]=1;let T=x(Math.floor(s[Q*3]/E),Math.floor(s[Q*3+1]/E),Math.floor(s[Q*3+2]/E));r.has(T)||r.set(T,[]),r.get(T).push({id:Q,garment:C})}for(let C=0;C<l;C++)if(c[C]&&!y[C]){I++%384||(yield);let Q=s[C*3],T=s[C*3+1],L=s[C*3+2],F=Math.floor(Q/E),D=Math.floor(T/E),z=Math.floor(L/E),P=-1,W=B*B;for(let H=-1;H<=1;H++)for(let N=-1;N<=1;N++)for(let G=-1;G<=1;G++)for(let U of r.get(x(F+H,D+N,z+G))||[]){let q=U.id*3,V=Q-s[q],O=T-s[q+1],Y=L-s[q+2],te=V*V+O*O+Y*Y;te<W&&(W=te,P=U.garment)}P>=0&&g[P].push(C)}yield,x0(o),a.computeBoundingSphere(),o.boundingSphere=a.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let S=new Int8Array(l).fill(-1);g.forEach((C,Q)=>{for(let T of C)S[T]=Q});let R=this.line=S1(a,C=>S[C]>=0);a.index&&a.setIndex(R.thin(a.index)),this.position=a.attributes.position,this.normal=a.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let k=[];for(let C of g){let Q=1/0,T=-1/0,L=1/0;for(let U of C)Q=Math.min(Q,s[U*3]),T=Math.max(T,s[U*3]),L=Math.min(L,s[U*3+2]);let F=h.getMaxScaleOnAxis(),D=(T-Q)*F,z=Math.max(5,Math.ceil(D/.09)+1),P=Math.max(5,Math.ceil((f((Q+T)/2)-L)*F/.09)+1),W=[],H=new e.Vector3;for(let U=0;U<P;U++)for(let q=0;q<z;q++){let V=Q+(T-Q)*q/(z-1),O=U/(P-1);H.set(V,0,f(V)+(L-f(V))*O).applyMatrix4(h),W.push(...H.toArray())}let N=new Ai({nx:z,ny:P,positions:W,pins:[0,z-1]}),G=[];for(let U of C){I++%1024||(yield);let q=s[U*3],V=s[U*3+2],O=Math.max(0,Math.min(z-1.00001,(q-Q)/(T-Q)*(z-1))),Y=Math.max(0,Math.min(P-1.00001,(f(q)-V)/(f(q)-L)*(P-1))),te=Math.floor(O),ee=Math.floor(Y),ae=O-te,oe=Y-ee,Z=[ee*z+te,ee*z+te+1,(ee+1)*z+te,(ee+1)*z+te+1],$=[(1-ae)*(1-oe),ae*(1-oe),(1-ae)*oe,ae*oe],me=(f(q)-V)*F,he=Math.min(1,Math.max(0,(me-.03)/.09));G.push({id:U,keys:Z,weights:$,blend:he})}this.garments.push({patch:N,binding:G,normal:A}),k.push({ids:C,w:(T-Q)*F,x:(Q+T)/2,at:U=>[(s[U*3]-Q)*F,(f(s[U*3])-s[U*3+2])*F]})}yield;let M=E1(l,k.sort((C,Q)=>C.x-Q.x),a.index?.array),_=k.map(C=>{let Q=Math.ceil(C.w*100)+1,T=new Float64Array(Q),L=new Uint16Array(Q);for(let F of C.ids)if(M[F*4+1]<900){let z=Math.min(Q-1,Math.floor(M[F*4]/100));T[z]+=M[F*4+2],L[z]++}return F=>{let D=F*100-.5,z=Math.floor(D),P=W=>{for(let H=0;H<9;H++)for(let N of[W-H,W+H])if(N>=0&&N<Q&&L[N])return T[N]/L[N];return 0};return P(z)+(P(z+1)-P(z))*(D-z)}});for(let C of R.strays){let Q=-1,T=null,L=.1;k.forEach((F,D)=>{let z=F.at(C),P=Math.max(-z[0],z[0]-F.w,0);(P<L||P===L&&Q>=0&&F.w<k[Q].w)&&(L=P,Q=D,T=[Math.min(F.w,Math.max(0,z[0])),Math.max(0,z[1])])}),Q>=0&&(M[C*4]=T[0]*1e4,M[C*4+1]=T[1]*1e4,M[C*4+2]=_[Q](T[0]),M[C*4+3]=Q+2)}a.setAttribute("aCloth",new e.BufferAttribute(M,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((C,Q)=>C+Q.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let a;try{a=new Worker(o.url,{type:"module"})}catch(A){console.warn("cloth worker unavailable, solving on the main thread",A);return}let i=this.mesh.geometry,s=i.index?Int32Array.from(i.index.array):Int32Array.from({length:this.position.count},(A,f)=>f);a.onmessage=A=>{let f=A.data;if(f.type==="ready"){this.affected=f.affected,this.normal.array.set(f.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(f.type==="result"){let c=new Float32Array(f.data),m=this.affected.length*6;if(!this.to)this.from=new Float32Array(m),this.to=new Float32Array(m),this.from.set(c);else{let p=this.from,w=this.to,b=this.alpha;for(let g=0;g<m;g++)p[g]+=(w[g]-p[g])*b}let d=performance.now(),v=this.lastResultAt?(d-this.lastResultAt)/1e3:0;this.lastResultAt=d,this.to.set(c),this.alpha=0,this.blendDt=Math.max(f.dt||0,Math.min(v,.25),.001),this.buffer=f.data,this.inFlight=!1,this.lastMaxStretch=f.maxStretch}},a.onerror=A=>{console.warn("cloth worker failed, solving on the main thread",A.message||A),this.worker=null,this.workerReady=!1,this.inFlight=!1};let l=Float32Array.from(this.rest),h=Zx(this),u=[s.buffer,l.buffer];for(let A of h)u.push(A.keys.buffer,A.weights.buffer,A.blend.buffer,A.ids.buffer);a.postMessage({type:"init",rest:l,index:s,garments:h,dir:o.dir,top:o.top},u),this.worker=a,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+o,e5);let s=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(s&&this.ran>8)){let[l,h]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:l,adv:h,buffer:u},u?[u]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),s)return;let l=this.from,h=this.to,u=this.alpha,A=this.position.array,f=this.normal.array,c=this.affected;for(let m=0;m<c.length;m++){let d=c[m]*3,v=m*6;A[d]=l[v]+(h[v]-l[v])*u,A[d+1]=l[v+1]+(h[v+1]-l[v+1])*u,A[d+2]=l[v+2]+(h[v+2]-l[v+2])*u;let p=l[v+3]+(h[v+3]-l[v+3])*u,w=l[v+4]+(h[v+4]-l[v+4])*u,b=l[v+5]+(h[v+5]-l[v+5])*u,g=Math.sqrt(p*p+w*w+b*b)||1;f[d]=p/g,f[d+1]=w/g,f[d+2]=b/g}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let a=this.position.array,i=this.normal.array;for(let{patch:s,binding:l}of this.garments){s.step(o,t);for(let{id:h,keys:u,weights:A,blend:f}of l)for(let c=0;c<3;c++){let m=0;for(let d=0;d<4;d++)m+=(s.x[u[d]*3+c]-s.rest[u[d]*3+c])*A[d];a[h*3+c]=this.rest[h*3+c]+m*f,i[h*3+c]=this.restNormal[h*3+c]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),Cp(this.normal.array,this.joined||=Ip(this.rest,this.mesh.geometry.index.array))}}}function Mp({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let a={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new j(.9207,.3903,0)}},i=e;function s(w,b){let g=Math.sin(w*127.1+b*311.7)*43758.5453;return g-Math.floor(g)}let l=new Float64Array(256*6).fill(NaN);function h(w,b,g){l[w]=b,l[w+1]=g,l[w+2]=s(b,g),l[w+3]=s(b+1,g),l[w+4]=s(b,g+1),l[w+5]=s(b+1,g+1)}function u(w,b){let g=Math.floor(w),E=Math.floor(b),B=w-g,r=b-E;B=B*B*(3-2*B),r=r*r*(3-2*r);let y=((E&15)*16+(g&15))*6;(l[y]!==g||l[y+1]!==E)&&h(y,g,E);let x=l[y+2],I=l[y+3],S=l[y+4],R=l[y+5];return(x*(1-B)+I*B)*(1-r)+(S*(1-B)+R*B)*r}let A=hA.toHalfFloat;function f(){let w=0,b=0;for(;w===0;)w=Math.random();for(;b===0;)b=Math.random();return Math.sqrt(-2*Math.log(w))*Math.cos(2*Math.PI*b)}let c={x:NaN,y:NaN,z:NaN},m={dir:new Fe(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(w){let g=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*w+g*Math.sqrt(w)*f(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*w,a.spd.value=this.U,a.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(w,b,g,E){return c.x=w,c.y=b,c.z=g,this.atPoint(c,E)},atPoint({x:w,y:b,z:g},E){let B=this.dir,r=w*B.x+g*B.y-this.adv,y=-w*B.y+g*B.x,x=u(r*.04,y*.1),I=u(r*.17+7.3,y*.24-3.1),S=.45+1*x+.35*(I-.5),R=.55+.45*Math.min(Math.max((b-i+.4)/5,0),1),k=this.U*S*R,M=(I-.5)*.45,_=Math.cos(M),C=Math.sin(M);return E.x=k*(B.x*_-B.y*C),E.y=k*(B.x*C+B.y*_),E}},d={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,tmp:new Fe,uMin:{value:new Fe},uSize:{value:new Fe(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(w){this.box=w;let b=this.W*this.H;this.d=new Float32Array(b*2),this.v=new Float32Array(b*2),this.w0=new Float32Array(b);for(let g=0;g<this.H;g++)for(let E=0;E<this.W;E++)this.w0[g*this.W+E]=2*Math.PI*(1.15+.09*(u(E*.11,g*.13)-.5));this.data=new Uint16Array(b*4),this.tex=new Ko(this.data,this.W,this.H,Do,rn),this.tex.minFilter=this.tex.magFilter=Wt,this.tex.wrapS=this.tex.wrapT=Un,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(w.min.x,w.min.z),this.uSize.value.set(w.max.x-w.min.x,w.max.z-w.min.z)},step(w){if(!this.box)return;let{W:b,H:g,d:E,v:B,w0:r,data:y,tmp:x}=this,I=this.uSize.value.x/b,S=this.uSize.value.y/g,R=this.uMin.value.x,k=this.uMin.value.y,M=.38,_=.7,C=.16,Q=3;c.y=i+.4;for(let T=0;T<g;T++){c.z=k+(T+.5)*S;for(let L=0;L<b;L++){let F=T*b+L,D=F*2;c.x=R+(L+.5)*I,m.atPoint(c,x);let z=Math.sqrt(x.x*x.x+x.y*x.y),P=r[F],W=L>0?D-2:D,H=L<b-1?D+2:D,N=T>0?D-2*b:D,G=T<g-1?D+2*b:D,U=E[W]+E[H]+E[N]+E[G]-4*E[D],q=E[W+1]+E[H+1]+E[N+1]+E[G+1]-4*E[D+1],V=_*z*x.x-P*P*E[D]-2*M*P*B[D]+Q*U,O=_*z*x.y-P*P*E[D+1]-2*M*P*B[D+1]+Q*q;B[D]+=V*w,B[D+1]+=O*w,E[D]+=B[D]*w,E[D+1]+=B[D+1]*w;let Y=Math.sqrt(E[D]*E[D]+E[D+1]*E[D+1]);Y>C&&(E[D]*=C/Y,E[D+1]*=C/Y),y[F*4]=A(E[D]),y[F*4+1]=A(E[D+1]),y[F*4+2]=A(z)}}this.tex.needsUpdate=!0}},v=new Fe,p=Sp(Xe,(w,b,g)=>(m.at(w,b,g,v),[v.x,v.y]),n?null:{url:t,dir:m.dir.toArray(),top:i,state:()=>[m.U,m.adv]});return{WIND:a,Wind:m,Grass:d,Cloth:p}}function Qp({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),a=n&&n.querySelector(".pct"),i=-1,s=0,l=0,h=0,u="loading",A=m=>{if(!Number.isFinite(m))return;s=Math.max(s,Math.min(1,m));let d=s===1?100:Math.min(99,Math.round(s*100));d!==i&&(i=d,n?.report?.(d),o&&(o.style.transform="scaleX("+d/100+")"),a&&(a.textContent=d+"%"),n&&n.setAttribute("aria-valuenow",String(d)))},f=m=>{Number.isFinite(m)&&(l=Math.max(l,m),A(l))},c=m=>{clearInterval(h),h=setInterval(()=>{if(s>=m-5e-4){clearInterval(h);return}A(Math.max(l,s+(m-s)*.08))},120)};return A(.02),e(m=>{if(m.type==="progress"&&m.total)f(.02+.43*Math.min(1,m.loaded/m.total));else if(m.type==="stage"){let d={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[m.stage];d&&typeof m.frac=="number"?(clearInterval(h),f(d[0]+(d[1]-d[0])*Math.min(1,m.frac))):d&&(f(d[0]),c(m.stage==="warming"?.855:d[1]))}else m.type==="ready"&&(clearInterval(h),f(1))}),addEventListener("message",m=>{m.origin!==location.origin||m.source!==window.parent||!m.data||u==="done"||m.data.isola==="progress"&&typeof m.data.f=="number"&&f(Math.min(.99,m.data.f))}),{ready(){u!=="done"&&(u="done",clearInterval(h),t())},get state(){return u}}}var t5=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),Rp=e=>Math.atan2(Math.sin(e),Math.cos(e)),kp=1.9;function Tp({camera:e,canvas:t,FLY:n,moving:o,groundY:a,trunk:i,onChange:s,enabled:l}){let h={eye:.62,yawOff:null,pitch:.035},u=()=>{if(h.yawOff!==null)return h.yawOff;let z=Math.min(1,Math.max(0,(innerWidth/innerHeight-1)/1.4));return-2.65+.3*z*z*(3-2*z)},A=null,f=[],c="free",m=null,d=new TA,v=new Fe,p=new j;function w(z){z.updateWorldMatrix(!0,!1);let P=z.geometry;P.boundingBox||P.computeBoundingBox();let W=P.boundingBox.clone(),H=P.attributes.position,N=-1/0,G=new j,U=(W.max.x-W.min.x)*.2,q=(W.min.z+W.max.z)/2;if(H&&H.array)for(let te=0;te<H.count;te++)G.fromBufferAttribute(H,te),Math.abs(G.x)<U&&G.z>q&&G.y>N&&(N=G.y);Number.isFinite(N)||(N=W.min.y+(W.max.y-W.min.y)*.4);let V=z.matrixWorld.clone(),O=new j(0,N,q+(W.max.z-q)*.15).applyMatrix4(V),Y=new j().setFromMatrixColumn(V,2);Y.y=0,Y.normalize(),A={mat:V,inv:V.clone().invert(),bb:W,seat:O,fwd:Y}}function b(z,P=0){z.updateWorldMatrix(!0,!1);let W=z.geometry;W.boundingBox||W.computeBoundingBox();let H=W.boundingBox.clone();P&&H.expandByScalar(-P),f.push({inv:z.matrixWorld.clone().invert(),bb:H})}let g=new j,E=new j,B=new pt,r=new Qi,y=new j;function x(z,P,W,H,N){if(g.copy(W.origin).applyMatrix4(z),E.copy(W.direction).transformDirection(z),B.copy(P),H){let G=new j().setFromMatrixColumn(N,0).length(),U=new j().setFromMatrixColumn(N,1).length(),q=new j().setFromMatrixColumn(N,2).length();B.min.x-=H/G,B.max.x+=H/G,B.min.y-=H/U,B.max.y+=H/U,B.min.z-=H/q,B.max.z+=H/q}return r.set(g,E),r.intersectBox(B,y)?y.applyMatrix4(z.clone().invert()).distanceTo(W.origin):1/0}function I(z,P,W){if(!A||!l())return!1;let H=t.getBoundingClientRect();v.set((z-H.left)/H.width*2-1,-((P-H.top)/H.height)*2+1),e.updateMatrixWorld(),d.setFromCamera(v,e);let N=d.ray,G=A.seat.distanceTo(N.origin),U=H.height/2/Math.tan(e.fov*Math.PI/360),q=Math.max(.05,(W?14:4)*G/U),V=x(A.inv,A.bb,N,q,A.mat);if(!Number.isFinite(V))return!1;for(let O of f)if(x(O.inv,O.bb,N,0,null)<V-.3)return!1;if(i()){let O=i(),Y=N.origin.x-O.x,te=N.origin.z-O.z,ee=N.direction.x,ae=N.direction.z,oe=ee*ee+ae*ae,Z=2*(Y*ee+te*ae),$=Y*Y+te*te-.6*.6,me=Z*Z-4*oe*$;if(oe>1e-9&&me>0){let he=(-Z-Math.sqrt(me))/(2*oe);if(he>0&&he<V-.3&&N.origin.y+N.direction.y*he<O.top)return!1}}return!0}function S(){return{pos:A.seat.clone().add(p.set(0,h.eye,0)),yaw:Rp(Math.atan2(-A.fwd.x,-A.fwd.z)+u()),pitch:h.pitch}}function R(){let z=p.set(-Math.sin(n.yaw),0,-Math.cos(n.yaw)),P=A.seat.clone().applyMatrix4(A.inv),W=z.clone().transformDirection(A.inv),H=new j;A.mat.decompose(new j,new eo,H);let N=1/0;for(let q of["x","z"])Math.abs(W[q])>1e-6&&(N=Math.min(N,((W[q]>0?A.bb.max[q]+kp/H[q]:A.bb.min[q]-kp/H[q])-P[q])/W[q]));let G=P.addScaledVector(W,N).applyMatrix4(A.mat).addScaledVector(z,.35),U=i();if(U){let q=G.x-U.x,V=G.z-U.z,O=Math.hypot(q,V);if(O<U.r+.2){let Y=(U.r+.2)/Math.max(O,.001);G.x=U.x+q*Y,G.z=U.z+V*Y}}return G.y=Math.max(1.2,a(G.x,G.z)+1.8),{pos:G,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}function k(z,P,W){m={from:{pos:e.position.clone(),yaw:n.yaw,pitch:n.pitch},to:z,t:0,T:P,next:W,lift:W==="seated"?Math.min(3,e.position.distanceTo(z.pos)*.06):0}}function M(z){if(!A||c==="in"||c==="seated")return;let P=S(),W=e.position.distanceTo(P.pos);c="in",s(!0),k(P,z?0:Math.min(4.2,1.5+W/45),"seated"),z&&C(0)}function _(){c!=="seated"&&c!=="in"||(c="out",s(!1),k(R(),1,"free"))}function C(z){if(c!=="free"){if((c==="seated"||c==="in")&&o()&&_(),n.vel.set(0,0,0),m){m.t+=z;let P=m.T>0?t5(m.t/m.T):1,W=m.from,H=m.to;e.position.lerpVectors(W.pos,H.pos,P),e.position.y+=m.lift*Math.sin(Math.PI*P),n.yaw=W.yaw+Rp(H.yaw-W.yaw)*P,n.pitch=W.pitch+(H.pitch-W.pitch)*P,n.lookX=n.lookY=0,e.rotation.set(n.pitch,n.yaw,0,"YXZ"),P>=1&&(c=m.next,m=null);return}c==="seated"&&(e.position.copy(S().pos),n.pitch=Math.max(-.2,Math.min(.55,n.pitch)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let Q=null,T=0,L=0,F=!1;t.addEventListener("pointerdown",z=>{z.isPrimary&&z.button===0&&(Q={id:z.pointerId,x:z.clientX,y:z.clientY,t:performance.now()})}),addEventListener("pointerup",z=>{let P=Q;if(Q=null,!P||z.pointerId!==P.id)return;let W=z.pointerType!=="mouse",H=W?12:6;Math.hypot(z.clientX-P.x,z.clientY-P.y)>H||performance.now()-P.t>600||c==="free"&&I(z.clientX,z.clientY,W)&&M(!1)}),t.addEventListener("pointermove",z=>{if(z.pointerType!=="mouse"||z.buttons){F&&D(!1);return}let P=z.clientX,W=z.clientY,H=()=>{T=performance.now(),D(c==="free"&&I(P,W,!1))};clearTimeout(L),performance.now()-T>60?H():L=setTimeout(H,60)}),t.addEventListener("pointerleave",()=>D(!1));function D(z){z!==F&&(F=z,document.body.classList.toggle("over-bench",z))}return{addBench:w,addOccluder:b,tick:C,sit:M,stand:_,holds:()=>c!=="free",release(){c!=="free"&&(c="free",m=null,s(!1))},get state(){return c},get info(){return A&&{seat:A.seat.toArray(),fwd:A.fwd.toArray(),ground:a(A.seat.x,A.seat.z)}},LOOK:h}}function Dp(e,t){let n=e.matrixWorld.clone().invert(),o=new tt,a=Gi(n),i=new po,s=new pt,l=new j,h=new j,u=[],A=new WeakMap;function f(p){if(!p.isPerspectiveCamera||p.isArrayCamera||!e.visible)return 0;p.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,p.matrixWorld),l.setFromMatrixPosition(o);let w=l.z>t.z[1]?1:l.z<t.z[0]?-1:0;if(!w||l.y<.2||l.y>3.2)return 0;let b=t.z[w>0?1:0];if(Math.abs(l.z-b)>5)return 0;o.multiply(p.projectionMatrixInverse);for(let g=0;g<4;g++)if(h.set(g&1?1:-1,g&2?1:-1,-1).applyMatrix4(o),(h.z-b)*w<.1||(h.sub(l),h.z*w>=0)||(h.multiplyScalar((b-.4*w-l.z)/h.z).add(l),!(h.x>t.x[0]+.6&&h.x<t.x[1]-.6&&h.y>-.35&&h.y<3.3)))return 0;return w}function c(p){p?.visible&&(p.visible=!1,u.push(p))}function m(p,w){if(!p.visible||p.castShadow||!p.geometry.boundingBox)return;let b=A.get(p);b||(p.updateWorldMatrix(!0,!1),b=p.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,p.matrixWorld)),A.set(p,b)),(w>0?b.max.z<t.z[1]-1.5:b.min.z>t.z[0]+1.5)&&c(p)}function d(p,w,b,g,E){let B=f(p);if(B){if(c(w),E){o.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse).multiply(e.matrixWorld),i.setFromProjectionMatrix(o);let r=t.z[B>0?1:0],y=(x,I)=>{!x.visible||!x.geometry.boundingBox||(s.copy(a.local(x,I)),B>0?s.min.z=Math.max(s.min.z,r-.45):s.max.z=Math.min(s.max.z,r+.45),(s.isEmpty()||!i.intersectsBox(s))&&a.omit(x))};for(let{mesh:x,drift:I}of E)y(x,I);for(let x of b)y(x.mesh,1.05);for(let x of g)for(let I of x.meshes)y(I,1.05);return}for(let r of b)m(r.mesh,B);for(let r of g)for(let y of r.meshes)m(y,B)}}function v(){for(a.end();u.length;)u.pop().visible=!0}return{covered:f,begin:d,end:v}}var o5="6.0.21",n5="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function zp(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var Np=typeof window>"u";function r5(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),a=n?parseInt(n[1],10):void 0,i=o?parseInt(o[1],10):void 0;return a!==void 0&&i!==void 0?a>=7&&i>a?i:a:a??i}var Ar=(()=>{if(Np)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),a=t==="iPad"||t==="MacIntel"&&n>0,i=/android/i.test(e),s=r5(e,o||a);return{isIpad:a,isMobile:i||o||a,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:s}})(),_p=34962;function a5(e,t,n){if(!n)return[t];let o="801621810",a="8016218135",i="80162181161",s=Ar?.isIpad?[["a7",i,12],["a8",a,15],["a8x",a,15],["a9",a,15],["a9x",a,15],["a10",a,15],["a10x",a,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",i,12],["a8",a,12],["a9",a,15],["a10",a,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(Ar?.iOSVersion!==void 0&&Ar.iOSVersion>=14)){let l=l5(e);if(l==="80162181255")s=s.filter(([,,h])=>h>=14);else{let h=s.filter(([,u])=>u===l);h.length&&(s=h)}}return s=c5(s,Ar?.iOSVersion,!!Ar?.isIpad),s.map(([l])=>`apple ${l} gpu`)}var s5=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function i5(e,t){let n=s5.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function c5(e,t,n){if(!t)return e;let o=i5(t,n);return o?e.filter(([a])=>{if(a.startsWith("m"))return!0;let i=/^a(\d+)/.exec(a);return i?parseInt(i[1],10)>=o:!0}):e}function l5(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let a=e.createBuffer();e.bindBuffer(_p,a),e.bufferData(_p,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let i=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(i,3,5126,!1,0,0),e.enableVertexAttribArray(i),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let s=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,s),e.deleteProgram(o),e.deleteBuffer(a),s.join("")}function f5(e,t,n){return t==="apple gpu"?a5(e,t,n):[t]}function ui(e){"@babel/helpers - typeof";return ui=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},ui(e)}function A5(e,t){if(ui(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(ui(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function u5(e){var t=A5(e,"string");return ui(t)=="symbol"?t:t+""}function d5(e,t,n){return(t=u5(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var Lp=class extends Error{constructor(...e){super(...e),d5(this,"name","OutdatedBenchmarksError")}};function h5(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var rf=[],Fp=[];function m5(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,a=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(a-1);)o--,a--;let i=0;for(;i<o&&e.charCodeAt(i)===t.charCodeAt(i);)i++;if(o-=i,a-=i,o===0)return a;let s,l=0,h,u,A=0,f=0;for(;A<o;)Fp[A]=e.charCodeAt(i+A),rf[A]=++A;for(;f<a;)for(s=t.charCodeAt(i+f),h=f++,l=f,A=0;A<o;A++)u=s===Fp[A]?h:h+1,h=rf[A],l=rf[A]=h>l?u>l?l+1:u:u>h?h+1:u;return l}function p5(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function g5(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function v5(e){return e!=null}var Pp=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:a=!1,benchmarksURL:i=`https://unpkg.com/@pmndrs/detect-gpu@${o5}/dist/benchmarks`}={})=>{let s={},l=!1;if(Np)return{tier:0,type:"SSR"};let{isIpad:h=!!Ar?.isIpad,isMobile:u=!!Ar?.isMobile,screenSize:A=window.screen,loadBenchmarks:f=async r=>{let[y,...x]=await fetch(`${i}/${r}`).then(I=>I.json());if(parseInt(y.split(".")[0],10)<4)throw new Lp("Detect GPU benchmark data is out of date. Please update to version 4x");return x}}=n,{renderer:c}=n,m=r=>{let y=u?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let x of y)if(r.includes(x))return x};async function d(r){let y=m(r);if(!y)return;let x=`${u?"m":"d"}-${y}${h?"-ipad":""}.json`,I=s[x]=s[x]??f(x),S;try{S=await I}catch(W){if(W instanceof Lp)throw W;l=!0;return}let R=h5(r),k=S.filter(([,W])=>W===R);k.length||(k=S.filter(([W])=>W.includes(r)));let M=k.length;if(M===0)return;let _=p5(r),[C,,,,Q]=M>1?k.map(W=>[W,m5(_,W[2])]).sort(([,W],[,H])=>W-H)[0][0]:k[0],T=Number.MAX_VALUE,L,{devicePixelRatio:F}=window,D=A.width*F*A.height*F;for(let W of Q){let[H,N]=W,G=H*N,U=Math.abs(D-G);U<T&&(T=U,L=W)}if(!L)return;let[,,z,P]=L;return[T,z,C,P]}let v=(r,y,x,I,S)=>({device:S,fps:I,gpu:x,isMobile:u,tier:r,type:y}),p,w="";if(c)c=zp(c),p=[c];else{let r=o||g5(Ar?.isSafari12,a);if(!r)return v(0,"WEBGL_UNSUPPORTED");let y=Ar?.isFirefox?null:r.getExtension("WEBGL_debug_renderer_info");if(c=y?r.getParameter(y.UNMASKED_RENDERER_WEBGL):r.getParameter(r.RENDERER),!c)return v(1,"FALLBACK");w=c,c=zp(c),p=f5(r,c,u)}if(!u&&c==="apple gpu")return v(Hp(60,t),"BENCHMARK","apple m-series",60);let b=(await Promise.all(p.map(d))).filter(v5).sort(([r=Number.MAX_VALUE,y],[x=Number.MAX_VALUE,I])=>r===x?y-I:r-x);if(!b.length){let r=c.replace(/,/g,""),y=n5.find(x=>r.includes(x));return y?v(0,"BLOCKLISTED",y):l?v(1,"BENCHMARK_FETCH_FAILED",`${c} (${w})`):v(1,"FALLBACK",`${c} (${w})`)}let[,g,E,B]=b[0];return g===-1?v(0,"BLOCKLISTED",E,g,B):v(Hp(g,u?e:t),"BENCHMARK",E,g,B)};function Hp(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var af=5e4,Gp=e=>e.isInterleavedBufferAttribute?e.data:e,sf=e=>{let t=e.getWorldScale(new j);return Math.max(t.x,t.y,t.z)||1};function Wp(e,t){let n=new Set;for(let a of t){for(let i of Object.values(a.geometry.attributes))n.add(Gp(i));a.geometry.index&&n.add(a.geometry.index)}let o=[];return e.traverse(a=>{a.isMesh&&a.geometry&&Object.values(a.geometry.attributes).some(i=>n.has(Gp(i)))&&o.push(a)}),o}function Up(e,t,{workerUrl:n,ratio:o=.2,error:a=.03,far:i=null,farOnly:s=[],keep:l=new Set}){return new Promise((h,u)=>{let A;try{A=new Worker(n,{type:"module"})}catch(p){u(p);return}let f=[],c=performance.now(),m=0,d=(p,w,b,g)=>{let E=p.geometry,B=E.index,r=E.attributes.position;if(!B||!B.array||!r||E.groups.length)return;let y=r.count,x=new Float32Array(y*3);for(let S=0;S<y;S++)x[S*3]=r.getX(S),x[S*3+1]=r.getY(S),x[S*3+2]=r.getZ(S);let I=new Uint32Array(B.array);f.push({id:m,o:p,level:w,before:I.length/3,n:y}),A.postMessage({id:m++,index:I,positions:x,target:Math.max(3,Math.floor(I.length*b/3)*3),error:g/sf(p),lock:w==="near"},[I.buffer,x.buffer])};for(let p of e)d(p,"near",p.userData.lightenRatio||o,p.userData.lightenError||a),i&&d(p,"far",i.ratio,i.error);if(i)for(let p of s)d(p,"far",i.ratio,i.error);if(!f.length){A.terminate(),h([]);return}let v=new Map;A.onerror=p=>{A.terminate(),u(p.error||new Error(p.message))},A.onmessage=({data:{id:p,index:w}})=>{if(v.set(p,w),v.size<f.length)return;A.terminate();for(let E of t)E.geometry.dispose();let b=new Map;for(let E of f){let B=v.get(E.id),r=new Ne(E.n<=65536?new Uint16Array(B):B,1),y=E.o.userData.lod||(E.o.userData.lod={near:E.o.geometry.index,far:null,on:"near"});E.level==="near"?(E.o.geometry.setIndex(r),y.near=r):y.far=r;let x=b.get(E.o)||b.set(E.o,[E.o.name,E.before,E.before,E.before]).get(E.o);x[E.level==="near"?2:3]=B.length/3}for(let E of t)l.has(E.geometry)||Ha(E,new Set);let g=[...b.values()];g.forEach(E=>E.push(Math.round(performance.now()-c))),h(g)}})}function Op(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,a=new Float32Array(o*3);for(let i=0;i<o;i++)a[i*3]=n.getX(i),a[i*3+1]=n.getY(i),a[i*3+2]=n.getZ(i);return{o:t,positions:a,index:new Uint32Array(t.geometry.index.array),n:o,scale:sf(t)}})}function qp(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:a=null}){return new Promise((i,s)=>{let l;try{l=new Worker(t,{type:"module"})}catch(c){s(c);return}let h=performance.now(),u=new Map,A=[];for(let c of e)if(c.before=c.index.length/3,A.push({j:c,ratio:n,error:o}),a)for(let m of a.errors)A.push({j:c,ratio:0,error:m,fine:!0});let f=A.length;if(!f){l.terminate(),i([]);return}l.onerror=c=>{l.terminate(),s(c.error||new Error(c.message))},l.onmessage=({data:{id:c,index:m}})=>{let{j:d,error:v,fine:p}=A[c],w=new Ne(d.n<=65536?new Uint16Array(m):m,1),b=u.get(d)||u.set(d,[d.o.name,d.before,0]).get(d),g=d.o.userData.lod||(d.o.userData.lod={near:d.o.geometry.index,far:null,on:"near"});if(p?((b.fine||={})[v]=m.length/3,m.length<g.near.count/2&&((g.fine||=[]).push({error:v,index:w}),g.fine.sort((E,B)=>E.error-B.error))):(g.far=w,b[2]=m.length/3),--f===0){if(l.terminate(),a)for(let{o:B}of e){let{near:r,fine:y}=B.userData.lod;y&&y5(B,a.moving.includes(B)?y.at(-1).index:r)}let E=[...u.values()];E.forEach(B=>B.push(Math.round(performance.now()-h))),i(E)}},A.forEach(({j:c,ratio:m,error:d},v)=>{let p=A[v+1]?.j!==c,w=p?c.index:c.index.slice(),b=p?c.positions:c.positions.slice();l.postMessage({id:v,index:w,positions:b,target:Math.max(3,Math.floor(c.before*m)*3),error:d/c.scale,lock:!1},[w.buffer,b.buffer]),p&&(c.index=c.positions=null)})})}var x5=e=>{let t=e.getWorldScale(new j),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function cf(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,a=i=>{let s=new Float32Array(o*i.itemSize);for(let l=0,h=0;l<o;l++)for(let u=0;u<i.itemSize;u++)s[h++]=i.getComponent(l,u);return s};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:a(n.attributes.position),scale:sf(t),stretch:x5(t),attributes:Object.keys(n.attributes).filter(i=>i!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(i)).map(i=>({name:i,size:n.attributes[i].itemSize,array:a(n.attributes[i])}))}})}function lf(e,t=3e3,n=()=>!1){let o=new Map,a=[];return e.traverse(i=>{i.isMesh&&o.set(i.geometry,(o.get(i.geometry)||0)+1)}),e.traverse(i=>{let s=i.geometry;!i.isMesh||!i.frustumCulled||/grass/.test(i.name)||i.isSkinnedMesh||i.isInstancedMesh||i.isBatchedMesh||s.isInstancedBufferGeometry||Array.isArray(i.material)||!s.index||(i.userData.lod?.near||s.index).count<t*3||s.groups.length||s.morphAttributes.position||s.drawRange.start||s.drawRange.count!==1/0||i.onBeforeRender!==Da.prototype.onBeforeRender||o.get(s)>1||s.userData.dynamic||i.userData.dynamic||i.userData.lod?.fine||Object.values(s.attributes).some(l=>l.isInstancedBufferAttribute||l.usage===Mi)||n(i)||a.push(i)}),a}function Vp(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((a,i)=>{if(!e.length){a([]);return}let s;try{s=new Worker(t,{type:"module"})}catch(f){i(f);return}let l=[],h=performance.now(),u=0,A=()=>{let{o:f,index:c,positions:m,attributes:d,scale:v,stretch:p}=e[u];s.postMessage({mesh:{index:c,positions:m,attributes:d,scale:v,stretch:p,errors:n,keep:f.userData.keepThin??.5}})};s.onerror=f=>{s.terminate(),i(f.error||new Error(f.message))},s.onmessage=({data:f})=>{let c=e[u],m=c.o.userData.lod||={near:c.o.geometry.index,far:null,on:"near"},d=m.near.count,v=[c.o.name,c.index.length/3,d/3];f.forEach((p,w)=>{p.length>d/1.5||(d=p.length,v.push(d/3),(m.fine||=[]).push({error:n[w],index:new Ne(c.n<=65536?new Uint16Array(p):p,1)}))}),l.push(v),o(c),c.index=c.positions=c.attributes=null,++u<e.length?A():(s.terminate(),l.ms=Math.round(performance.now()-h),a(l))},A()})}function y5(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function da({at:e=80,back:t=65}){let n=[],o=new j,a=new j;function i(c){c.geometry.boundingSphere||c.geometry.computeBoundingSphere(),n.push(c)}let s=!1;function l(c){s=!1;for(let m of n){let d=m.userData.lod;if(!d||!d.far)continue;o.copy(m.geometry.boundingSphere.center).applyMatrix4(m.matrixWorld),m.getWorldScale(a);let v=o.distanceTo(c.position)-m.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z);d.on==="near"&&v>e?(m.geometry.setIndex(d.far),d.on="far",s=!0):d.on==="far"&&v<t&&(m.geometry.setIndex(d.near),d.on="near",s=!0)}}function h(c){return l(c),s}function u(){for(let c of n){let m=c.userData.lod;m&&m.far&&m.on==="near"&&c.geometry.setIndex(m.far)}}function A(){for(let c of n){let m=c.userData.lod;if(m&&m.far&&m.on==="near"){let d=m.drawn||m.near;c.geometry.index!==d&&c.geometry.setIndex(d)}}}function f(c,m,d=1/3){for(let v of n){let p=v.userData.lod;if(!p.fine)continue;o.copy(v.geometry.boundingSphere.center).applyMatrix4(v.matrixWorld),v.getWorldScale(a);let w=o.distanceTo(c.position)-v.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z),b=p.on==="far"?p.far:p.near;for(let{error:g,index:E}of p.fine)E.count<b.count&&w>(p.drawn===E?.9:1)*g*m/d&&(b=E);p.drawn=b,v.geometry.index!==b&&v.geometry.setIndex(b)}}return{add:i,update:h,meshes:n,mirror:u,main:A,eye:f}}var mr=typeof WebAssembly=="object"&&Dl.supported,Ea=mr?Dl:Lo;mr||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var Nn="v673",xn="v399",i2,w5=new Promise(e=>{i2=e}),ht=new URLSearchParams(location.search).has("dev");ht&&document.body.classList.add("dev");var c2=Promise.resolve(Yd).then(_1),$e=new URLSearchParams(location.search),Ia=matchMedia("(hover: none) and (pointer: coarse)").matches,ut={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0,treePrune:Xc.includes($e.get("treeprune"))?$e.get("treeprune"):Ap};window.KNOBS=ut;ut.slim=WA;var Je=(()=>{try{return new xA({powerPreference:Ia?"high-performance":"default",antialias:$e.has("aa"),preserveDrawingBuffer:$e.has("capture")})}catch(e){throw cr("This browser could not start WebGL 2 for the island."),e}})(),{WORLD_URL:l2,GLB_URL:f2,GLB_ABS:gf,GLB_BYTES:jp,MEADOW_URL:E5,MEADOW_ABS:A2,MEADOW_SOURCE:Mf,MEADOW_REST_URL:b5,MEADOW_REST_ABS:u2}=r1($e,ht,Ia&&mr);window.WORLD_URL=l2;_A(Je,{size:Ia?512:1024});var vl=Qp({onReport:$d,onEnd:()=>{En.readyAt||(En.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),Qc?1800:300)}}),B5=performance.now(),d2=(async()=>{let e=Qc?await Zd(gf,Nn,jp):null;return Ui({url:f2,abs:gf,blob:e,size:jp,cache:!l2&&!ht&&!e?"background":!1},(t,n)=>ro({type:"progress",loaded:t,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),cr("The island could not load."),null));jh(Je);Je.shadowMap.enabled=!0;Je.shadowMap.type=qf;var dr=!Ia&&!$e.get("tier")&&!$e.has("capture")?await Pp({glContext:Je.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,Qf=!!(dr&&dr.type==="BENCHMARK"&&dr.tier<=1),I5=Qf||!mr;mr||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");dr&&console.info(`gpu: ${dr.gpu||"?"} rank ${dr.tier} (${dr.type})${dr.fps?" (~"+dr.fps+" fps in the table)":""}${Qf?" - the light tier":""}`);var h2=!1,Bn=Km({renderer:Je,q:$e,touchFirst:Ia,dev:ht,knobs:ut,mirrorTarget:()=>Pn&&Pn.getRenderTarget(),onDprChange:()=>{h2&&nn.resize()},light:I5,hooks:{samples:e=>{let t=nn.samples;return nn.setSamples(e),t},kuwHalf:e=>{let t=nn.kuwaharaHalf;return nn.setKuwaharaHalf(e),t},bladeNear:e=>{let t=pl.value;return pl.value=e,Ll({near:e,far:Hf.value,from:yi.value.x,to:yi.value.y,feet:Nf.value}),t}}}),qe=Bn.memory,En=Bn.TIER;window.TIER=En;window.applyDpr=Bn.applyDpr;Object.assign(Je.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});Je.setDrawingBufferSize(innerWidth,innerHeight,Bn.fitDpr(Bn.dpr));addEventListener("resize",Bn.requestResize);Je.toneMapping=$f;Je.outputColorSpace=mo;document.getElementById("app").appendChild(Je.domElement);var Ye=new za;$e.has("noorder")||Lh(Xe,Je,Ye);var vf=null,ko=_h(),C5=Ih(Ye,an,ut,e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:vi?.from(e.position)?vi:null},()=>wf,ko,e=>ut.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>vf?.from(e.position)?vf:null);Ye.background=new lt("#8b95ab");Ye.fog=new yA("#98a0b2",900,3400);var m2={value:null},xl={value:new j(.84,.242,.485).normalize()},Rf={value:1},ba=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+Nn)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);let t=await e.arrayBuffer(),o=new DataView(t).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o)).replace(/\0+$/,"")),i=(h,u)=>{let A=new Int16Array(t,u,h.count),f=new Float32Array(h.count);for(let c=0;c<h.count;c++)f[c]=A[c]/a.scale;return{N:h.N,x0:h.x0,z0:h.z0,cw:h.cw,ch:h.ch,h:f}},s=4+o,l=s+a.island.count*2;return{island:i(a.island,s),ground:i(a.ground,l),profile:a.profile}}).catch(e=>{throw cr("The island could not load."),e});vf=Nh(ba.island);var ya={...ba.profile,originalGround:ba.ground},To=cd?ud(ba.island,.02,{trunk:ca.trunk_base_world}):null,p2=ya.offsets[ye.nodes.house],Ke={state:"idle",pending:!1,door:null,load:()=>{}},Xt={value:1};for(let e of Object.values(Mc.views))for(let t of["eye","target"])e[t][1]+=p2;var wa=[],yl={value:new Vn().load("./interior-warm.webp?v="+xn)};qe&&(yl.value.userData.halved=!0);wa.push(yl.value);yl.value.colorSpace=mo;var bi=$e.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,S5=!qe&&(!bi||ht||$e.has("capture")),hr=P1({scene:Ye,build:xn,phone:qe&&!(ht&&$e.get("phonesky")==="0"),visibleSun:xl,visibleSunOn:Rf,billow:S5,still:bi,halve:e=>{qe?Wi(e,1024):ht&&$e.get("sky")==="half"&&Wi(e,1024)}});wa.push(hr.panoTex);hr.billowTex&&wa.push(hr.billowTex);m2.value=hr.panoTex;window.SKY=hr;var g2=Bp({canvas:Je.domElement}),{camera:Oe,controls:kf,heroFov:v2,HORIZON:M5,applyHorizon:x2,LOOKAT:Tf,setCamMode:y2,restoreHero:Df,restoreDefault:w2}=g2,zf=e=>(...t)=>(Ba.release(),e(...t));window.LOOKAT=zf(Tf);window.restoreHero=zf(Df);window.restoreDefault=zf(w2);var{COLLIDE:yo,groundY:lo,registerBox:Jp,registerLine:Q5,buildGroundGrid:R5,collideCamera:E2}=qm({camera:Oe,grid:ba.island}),_f=mp({groundY:lo});window.COLLIDE=yo;window.groundY=lo;var bn=Vm({camera:Oe,controls:kf,groundY:lo,locked:()=>Ke.pending,canvas:Je.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),turnEl:document.getElementById("turn"),collideCamera:e=>{Ba.holds()||E2(e)},fov0:v2(innerWidth/innerHeight),touchFirst:Ia,onHeroKey:()=>{Ba.release(),Df()}});g2.bindFly(bn);var{FLY:In,MOVE:xf,fly:b2,walk:B2}=bn;await new Promise(e=>setTimeout(e,0));var ws=cu({scene:Ye,camera:Oe,groundY:lo,still:bi,lightTier:qe});window.LIFE=ws;await new Promise(e=>setTimeout(e,0));var ml=uu({scene:Ye,camera:Oe,groundY:lo,obstacles:yo,still:bi,visitsAllowed:()=>!window.HOUSE_WALK?.walking&&!so?.busy&&vl.state==="done"});window.SONGBIRD=ml;window.MOVE=xf;var Ba=Tp({camera:Oe,canvas:Je.domElement,FLY:In,groundY:lo,trunk:()=>yo.trunk,moving:()=>bn.KEYS.w||bn.KEYS.a||bn.KEYS.s||bn.KEYS.d||!!(xf.f||xf.r),enabled:()=>vl.state==="done"&&In.on&&!Ke.pending,onChange:e=>document.body.classList.toggle("seated",e)});ht&&(window.OPENING=vl,window.SEAT=Ba);var ma=[],gi=[],on=[],yf,wf=[],vi=null,nl=null,pa=da({at:38,back:32}),fl=da({at:54,back:51}),Ef=da(qe?{at:45,back:40}:{at:90,back:80}),Hn=qe&&mr&&!$e.has("fulldetail")?[]:null,di=qe&&mr&&!$e.has("fulldetail"),ga=!qe&&mr&&!(ht&&$e.get("mirrorlod")==="0")?[]:null,k5=[.003,.01],bf=ga?da({at:1/0,back:-1/0}):null,Lf=qe&&!$e.has("fullmeadow"),gn=[],Pn=null,xi=null,I2=sc(2.45,ya),{WIND:wo,Wind:Is,Grass:wn,Cloth:Et}=Mp({islandTop:I2,clothWorkerUrl:new URL("./cloth-worker.js?v="+Nn,import.meta.url).href,syncCloth:$e.has("syncCloth"),field:qe?[96,48]:[160,80]}),Ff=lu({scene:Ye,camera:Oe,wind:wo,still:bi});qe&&gn.push(Ff.mesh);window.SMOKE=Ff;var C2=fp({wind:()=>Is,collide:yo,treeDrop:ya.offsets[ye.nodes.tree],names:ye.substrings,build:xn});await C2.ready();var{Tree:kt,TREE_VOLUME:rl,CROWN:va,LEAF_CUTOUT:ff,LEAF_SHAPE_DECL:Af,BARK_DECL:T5,BARK_SHAPE:D5,BARK_GIRTH:z5,LEAF_SHAPE:Xp,bleedLeafAtlas:$p,judgeTwigs:_5}=C2,L5=fetch("./tree-prune.bin?v="+xn).then(e=>e.ok?e.arrayBuffer():null).then(e=>e?up(e):null).catch(e=>(console.warn("tree-prune.bin did not load; the crown keeps its pasted shoots",e),null)),Zp={value:new lt(.269,.1863,.1262)},Bs=null,vn=qh(qe?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),Hf={value:qe?.06:.25},yi={value:new Fe(qe?6:5,qe?60:38)},pl={value:qe?.3:1},S2={value:qe?2.04:1e3},Nf={value:qe?.46:0};Ll({near:pl.value,far:Hf.value,from:yi.value.x,to:yi.value.y,feet:Nf.value});var Al=qe?Vh({near:.6,far:.3,from:40,to:90}):null,ur=qe?da({at:80,back:65}):null,ul=qe?da({at:1/0,back:-1/0}):null,hi=null;window.CROWN=va;var _r={level:{value:.02}};dh(c2,_r.level);var al=new pt,Ft=xl,Ht={map:{value:null},matrix:{value:new tt},size:{value:new Fe(2048,2048)},on:{value:0},lite:{value:qe&&!$e.has("fulldetail")&&!(ht&&$e.get("shlite")==="0")?1:0}},M2={value:0},gl={value:1},Pf={value:qe?.35:.25},wi={c:{value:new j},h:{value:new j(1,1,1)}},Gf=sm(Je,wi,{pairs:qe?7:10,reach:qe?4.2:5.4,thick:qe,sync:$e.has("capture")});$e.get("sward")==="0"&&(Lt.on=!1);ht&&(window.SWARD_AT=Gf);var yn={c:{value:new vt(0,0,1,0)},half:{value:new Fe(0,0)},hc:{value:new vt(0,0,1,0)},hh:{value:new Fe(0,0)}};function F5(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],a=e.x+1.75,i=e.z+4.387,s=a*n[0]+i*n[1],l=a*o[0]+i*o[1],h=t.max.y-t.min.y,u=Math.min(1,Math.max(0,(e.y-t.min.y)/h)),A=(g,E,B)=>{let r=Math.min(1,Math.max(0,(B-g)/(E-g)));return r*r*(3-2*r)},f=s/6.87,c=l/4.63,m=g=>Math.min(1.2,Math.max(-1.2,g)),d=-.16*(1-f*f)*A(.45,1,u)+.045*Math.sin(f*5.1+1.3)*A(.4,.62,u),v=.055*u*(.6+.4*Math.sin(f*2.3+.7))*m(c),p=.04*u*(.6+.4*Math.sin(c*2.9+2.1))*m(f),w=o[0]*v+n[0]*p+.018*Math.sin(e.y*1.7+s*.9)*u,b=o[1]*v+n[1]*p+.018*Math.sin(e.y*1.3+l*1.1)*u;return new j(w,d,b)}var H5={value:kr.points.slice(0,-1).map((e,t)=>new vt(...e,...kr.points[t+1]))},N5=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${Ys}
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
  const float ISLAND_TOP = ${I2.toFixed(2)};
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
`,e2=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW;
`,P5=`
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
  #endif`,G5="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function ha(e,t,n=!1,o=[1,1,1],a=!1,i=!1,s=!1,l=null){let[h,u,A]=o.map(f=>f.toFixed(4));t==="tree"&&l&&(e.defines=Object.assign(e.defines||{},{[l.__define]:""})),e.onBeforeCompile=f=>{if((t==="blade"||t==="tree")&&(f.uniforms.uGardenBrush=Ao()),f.uniforms.uWt=wo.t,t==="blade"&&(f.uniforms.uWindMean=wo.spd,f.uniforms.uGustDir=wo.gust,f.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+f.vertexShader),t==="tree"&&l)for(let[c,m]of Object.entries(l))c!=="__define"&&(f.uniforms[c]=m);f.uniforms.uMirror=M2,f.uniforms.uLod=gl,f.uniforms.uLodFar=Hf,f.uniforms.uLodNear=pl,f.uniforms.uLodFeet=Nf,f.uniforms.uLodRamp=yi,f.uniforms.uWidenMax=S2,f.uniforms.uMirrorKeep=Pf,f.uniforms.uMirrorScale=UA,f.uniforms.uStepC=yn.c,f.uniforms.uStepHalf=yn.half,f.uniforms.uHouseC=yn.hc,f.uniforms.uHouseHalf=yn.hh,To&&(t==="blade"||t==="petal")&&(Object.assign(f.uniforms,To.uniforms),f.vertexShader=Ks+aa+f.vertexShader,f.fragmentShader=Ks+aa+f.fragmentShader),t==="tree"&&(f.vertexShader=f.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(f.vertexShader=Fu+f.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(f.vertexShader=du+f.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*branchRotation(_bmeta,.55)*branchRotation(_smeta,.85)*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(f.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+f.vertexShader),t==="petal"&&n&&(f.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+f.vertexShader),t==="petal"&&i&&(f.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+f.fragmentShader.replace("#include <map_fragment>",""),f.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+f.vertexShader,f.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+f.vertexShader),t==="blade"&&a&&(f.vertexShader=`#define HAS_PHASE
#ifndef SWARD
attribute float _phase;
#endif
`+f.vertexShader),t==="blade"&&i&&s?(f.vertexShader=`#define HAS_ROOT
#define ROOT_REL
#ifndef SWARD
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#endif
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+f.vertexShader,f.uniforms.uRootC=wi.c,f.uniforms.uRootH=wi.h,f.vertexShader=f.vertexShader.replace("attribute float _height;",`#ifndef SWARD
attribute vec4 _height4;
#endif
#define _height (_height4.x)`).replace("#include <color_vertex>",`#ifdef SWARD
 swardPoint();
 vColor = swTint;
#else
#include <color_vertex>
#endif`),f.vertexShader=`#define SWARD_SCALE vec3(${h}, ${u}, ${A})
`+rm+f.vertexShader,f.uniforms.uSward=Lt.uniform):t==="blade"&&i&&(f.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+f.vertexShader),f.uniforms.uGrassLean=wn.uLean,f.uniforms.uGrassFlut=wn.uFlut,f.uniforms.uGrassTex=wn.uTex,f.uniforms.uGrassMin=wn.uMin,f.uniforms.uGrassSize=wn.uSize,f.uniforms.uTrunk=kt.uTrunk,f.uniforms.uBranch=kt.uBranch,f.uniforms.uTreeBase=kt.uBase,f.uniforms.uTreeH=kt.uHeight,f.uniforms.uFlutter=kt.uFlutter,f.uniforms.uTreeC=kt.uCentre,f.uniforms.uTreeW=kt.uWidth,f.uniforms.uLeafScale=vn.uniforms.uLeafScale,f.uniforms.uShMatrix=Ht.matrix,f.uniforms.uShMap=Ht.map,f.uniforms.uShSize=Ht.size,f.uniforms.uShOn=Ht.on,f.uniforms.uShLite=Ht.lite,(t==="blade"||t==="petal")&&(Object.assign(f.uniforms,_f.uniforms),f.vertexShader=`#define HAS_PART
`+pp()+f.vertexShader),t==="blade"&&(f.uniforms.uBladeSun=Ft,f.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+e2+f.vertexShader,f.fragmentShader=e2+`uniform vec3 uBladeSun;
`+f.fragmentShader),t!=="tree"&&(f.uniforms.uRearEntry=H5,f.uniforms.uRearEntryBounds={value:new vt(Math.min(...kr.points.map(c=>c[0]))-.6,Math.min(...kr.points.map(c=>c[1]))-.6,Math.max(...kr.points.map(c=>c[0]))+.6,Math.max(...kr.points.map(c=>c[1]))+.6)},f.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="petal"?`${c1}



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
         ${P5}
         ${G5}
         `:""} { float msh = meadowShadow(); diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); }`)),f.vertexShader=N5+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${_l[0].toFixed(1)}, ${_l[1].toFixed(1)}, lodDist)), uLod);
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
                 ${am}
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
      }`)},(t==="blade"||t==="petal"&&i)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}function W5(e,t,n){let o=e.geometry,a=o.attributes._height,i=o.attributes.position;if(a&&!o.userData.bladeRestBaked){let l=e.matrixWorld.elements,h=i.count,u=[];for(let v=0;v<8;v++){let p=t[v],w=t[v+1];u.push(p&&w?[p[0],p[1],w[0],w[1]]:[0,0,0,0])}let A=(v,p,w)=>{let b=Math.min(Math.max((w-v)/(p-v),0),1);return b*b*(3-2*b)},f=1/n.y,c=performance.now(),m=i.array,d=a.array;for(let v=0;v<h;v++){let p=m[v*3],w=m[v*3+1],b=m[v*3+2],g=l[0]*p+l[4]*w+l[8]*b+l[12],E=l[2]*p+l[6]*w+l[10]*b+l[14],B=Math.min(Math.max(d[v],0),1),r=1e3;for(let[Q,T,L,F]of u){let D=L-Q,z=F-T,P=Math.min(Math.max(((g-Q)*D+(E-T)*z)/Math.max(D*D+z*z,1e-5),0),1),W=g-(Q+P*D),H=E-(T+P*z);r=Math.min(r,Math.hypot(W,H))}let y=1-A(.3,1.05,r),x=B*.72*.78*y;B*=1-.78*y;let I=g+1.75014,S=E+4.38657,R=I*.6436-S*.7654,k=-I*.7654-S*.6436,M=Math.max(Math.abs(R)-6.45,0),_=Math.max(Math.abs(k)-4.26,0),C=1-A(.25,2.4,Math.hypot(M,_));x+=B*.72*.43*C,B*=1-.43*C,m[v*3+1]=w-x*f,d[v]=B}i.needsUpdate=!0,a.needsUpdate=!0,o.userData.bladeRestBaked=!0,console.info(`blades: rest-pose corridor + foundation baked into ${h} verts in ${(performance.now()-c).toFixed(0)} ms`)}for(let l of["normal","uv","_flower_flex"])o.attributes[l]&&o.deleteAttribute(l);let s=o.attributes.color;if(s&&s.array instanceof Float32Array){let l=new Uint8Array(s.count*s.itemSize);for(let h=0;h<l.length;h++)l[h]=Math.round(Math.min(Math.max(s.array[h],0),1)*255);o.setAttribute("color",new Ne(l,s.itemSize,!0))}}function U5(e){let t=e.geometry.userData.bladeChunks,n=e.geometry.index;if(!t||t.length<2||!n)return[e];let o=e.geometry,a=o.attributes.position,i=n.array,s=new j,l=t.map(u=>{let A=new ot;for(let[c,m]of Object.entries(o.attributes))A.setAttribute(c,m);A.setIndex(new Ne(i.subarray(u.start,u.start+u.count),1));let f=new pt;if(o.userData.meadowRepack&&u.min&&u.max)f.min.set(...u.min).divide(e.scale),f.max.set(...u.max).divide(e.scale);else for(let c=u.start;c<u.start+u.count;c++)f.expandByPoint(s.fromBufferAttribute(a,i[c]));return A.boundingBox=f,A.boundingSphere=f.getBoundingSphere(new Ut),A.userData=o.userData,A});e.geometry=l[0],o.setIndex(null);for(let u of Object.keys(o.attributes))o.deleteAttribute(u);let h=[e];for(let u=1;u<l.length;u++){let A=new Ie(l[u],e.material);A.name=e.name+"_c"+u,A.userData=e.userData,A.castShadow=e.castShadow,A.receiveShadow=e.receiveShadow,e.parent.add(A),A.position.copy(e.position),A.quaternion.copy(e.quaternion),A.scale.copy(e.scale),ma.push(A),h.push(A)}return console.info(`blades: split into ${l.length} frustum-culled chunks`),h}async function t2(e){let t=performance.now(),n=await Jd(e,tn);return ht&&(je.bake=je.bake||[]).push([e.name,Math.round(performance.now()-t)]),n}var Ei=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));Ea.useWorkers?.(Ei);var Bf=1,O5=()=>{Bf++===0&&Ea.useWorkers?.(Ei);let e=!0;return()=>{e&&--Bf===0&&Ea.useWorkers?.(0),e=!1}},Q2=new MessageChannel,R2=[];Q2.port1.onmessage=()=>R2.shift()();var pn=()=>new Promise(e=>{R2.push(e),Q2.port2.postMessage(0)}),If=0,tn=async e=>{performance.now()-If<4||(e&&ro(e),await pn(),If=performance.now())},je={t0:B5};if(ht){let e=(t,n,o)=>{let a=t[n];a&&(t[n]=function(...i){let s=performance.now();je[o+"First"]||(je[o+"First"]=s),je[o+"N"]=(je[o+"N"]||0)+1;let l=a.apply(this,i);return l&&l.then?l.then(h=>(je[o+"Last"]=performance.now(),h)):l})};e(Ea,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var Es=new Hi().setMeshoptDecoder(Ea),xa=/island_world_phone/.test(f2)?new Aa().setWorkerLimit(Ei).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Je):null;xa&&(Es.setKTX2Loader(xa),xa.init());var $t=$e.get("fish")!=="0"?Lu({scene:Ye,time:wo.t,light:e=>un(e,Ft,Ht,Xt)}):null;$t&&on.push($t.group);var Cf=[],uf=[],so=null,dl=await d2;d2=null;ro({type:"stage",stage:"decoding"});je.fetched=performance.now();var q5=ht&&$e.has("meadowrest")&&!Mf&&!Lf,k2=()=>Promise.all([Ui({url:E5,abs:A2,cache:"background"},()=>{}),q5?Ui({url:b5,abs:u2,cache:"background"},()=>{}):null]);async function o2([e,t],n){je.meadowFetched=performance.now();let o={rest:t,twins:t?0:Lf?N0:65536,workerUrl:new URL("./meadow-worker.js?v="+Nn,import.meta.url).href,workers:n},a=Mf?Es:new Hi().register(i=>o.plugin=new Vc(i,o));try{let i=await a.parseAsync(e,"./");return o.plugin&&(je.meadowDecode=Math.round(o.plugin.ms)),je.meadowParsed=performance.now(),i}finally{o.rest=null}}var sl,bs=dl&&k2();bs&&bs.catch(()=>{});dl&&Es.parse(dl,"./",async e=>{dl=null,je.parsed=performance.now(),!Mf&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!$e.has("interior")&&!navigator.connection?.saveData&&(sl=bs.then(r=>o2(r,1)),sl.catch(()=>{}),bs=null),await w5,ro({type:"stage",stage:"building",frac:0}),await pn();let t=e.scene;e=null,hu(t,Xe,ya);let n=t.getObjectByName(ye.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,a=new Map;{let r=[];t.traverse(y=>{y.isMesh&&y.userData.lodOf!==void 0&&r.push(y)});for(let y of r){let x=a.get(y.userData.lodOf)||{};x[y.userData.lodLevel]=y.geometry.index,a.set(y.userData.lodOf,x),y.removeFromParent()}r.length&&console.info(`phone levels: ${a.size} meshes baked in the file - no simplifier`)}let i=r=>{let y=r;for(;y.parent;)y=y.parent;return y},s=async r=>{if(!r.isMesh)return;let y=r.geometry.userData&&r.geometry.userData.quant;if(y&&!r.geometry.userData.dequantized){r.geometry.userData.dequantized=!0;let G=performance.now();for(let[V,O]of Object.entries(y)){let Y=performance.now(),te=V==="POSITION"?"position":V==="TEXCOORD_0"?"uv":V.startsWith("TEXCOORD_")?"uv"+V.slice(9):V.toLowerCase(),ee=r.geometry.attributes[te];if(!ee)continue;let ae=ee.isInterleavedBufferAttribute?ee.data.array:ee.array;if(!(ae instanceof Int16Array))continue;if(tp.has(V)){r.geometry.setAttribute(te+"q",ee),r.geometry.deleteAttribute(te),(r.geometry.userData.quantGpu=r.geometry.userData.quantGpu||{})[te]={c:O.c.slice(),h:O.h.slice()};continue}let oe=ee.itemSize,Z=ee.count,$=new Float32Array(Z*oe),me=ee.isInterleavedBufferAttribute?ee.data.stride:oe,he=ee.isInterleavedBufferAttribute?ee.offset:0,ue=O.c,ge=O.h.map(le=>le/32767);for(let le=0;le<Z;le+=16384){le&&await tn();let Me=Math.min(Z,le+16384);for(let ze=le,ke=he+le*me;ze<Me;ze++,ke+=me)for(let se=0;se<oe;se++){let pe=ae[ke+se];$[ze*oe+se]=ue[se]+ge[se]*(pe<-32767?-32767:pe)}}r.geometry.setAttribute(te,new Ne($,oe)),ht&&(je.dequantDetail=je.dequantDetail||[]).push([r.name,V,+(performance.now()-Y).toFixed(1),ee.isInterleavedBufferAttribute?"IL":"BA"])}let U=r.material?.name;if(U===ye.materials.houseRoofBoards&&qu(r.geometry.attributes.position),U===ye.materials.houseRoofBoards&&(Nd(r.geometry),Hd(r.geometry)),(U===ye.materials.houseRoofBoards||U===ye.materials.houseRoofEdgeTrim||U?.startsWith(ye.prefixes.housePlaster))&&Fd(r.geometry.attributes.position),U?.startsWith(ye.prefixes.housePlaster)){let V=Kd(r.geometry);ht&&V&&(je.posts=V),Vd(r.geometry,Ne)}let q=performance.now();r.geometry.boundingBox=null,r.geometry.boundingSphere=null,r.geometry.attributes._tree_id||r.geometry.computeBoundingSphere(),ht&&(je.dequant=je.dequant||[]).push([r.name,Math.round(performance.now()-G),"sphere",Math.round(performance.now()-q)])}if(r.geometry.attributes._tree_id&&await op(r.geometry,i(r),tn),r.name.startsWith(ye.prefixes.treeTable)){r.visible=!1;return}if(r.name.includes(ye.substrings.clothes)){let G=r.geometry.attributes.normal;if(G&&!(G.array instanceof Float32Array)){let U=new Float32Array(G.count*3);for(let q=0;q<G.count;q++)for(let V=0;V<3;V++)U[q*3+V]=G.getComponent(q,V);r.geometry.setAttribute("normal",new Ne(U,3))}}if(r.name.includes(ye.substrings.bench)){r.position.set(26.8,r.position.y,-2.3),r.updateWorldMatrix(!0,!1),r.geometry.dispose();let G=r.matrixWorld.elements,U=r.scale;r.geometry=Pu(U,qe,(q,V)=>lo(G[0]*q/U.x+G[8]*V/U.z+G[12],G[2]*q/U.x+G[10]*V/U.z+G[14])-G[13])}r.name.includes(ye.substrings.clothes)&&wh(r,lo),r.material?.name===ye.materials.pier&&(r.geometry.dispose(),r.geometry=xh(qe)),r.material?.name===ye.materials.boat&&(r.geometry.dispose(),r.geometry=Ah(qe));let x=r.material,I=x&&(x.emissiveMap||x.map)||null;I&&(I.colorSpace=mo,r.userData.uniformPlaster=!!x?.name?.startsWith(ye.prefixes.housePlaster),x?.name?.startsWith(ye.prefixes.housePart)&&(I.anisotropy=Math.min(8,Je.capabilities.getMaxAnisotropy()))),oo.has("warp")&&x?.name?.startsWith(ye.prefixes.housePart)&&(r.userData.houseWarp=!0,r.updateWorldMatrix(!0,!1),r.geometry.boundingBox||r.geometry.computeBoundingBox(),al.union(r.geometry.boundingBox.clone().applyMatrix4(r.matrixWorld))),r.geometry.attributes.color_1&&(r.geometry.setAttribute("color",r.geometry.attributes.color_1),r.geometry.deleteAttribute("color_1"));let S=!!r.geometry.attributes.color,R=!!x?.name?.includes(ye.substrings.bark),k=!!x?.name?.includes(ye.substrings.leaf),M=!!x?.name?.endsWith(ye.substrings.oil)&&(R||k);M&&k&&!oo.has("tree")&&(I=mu());let _=k,C=!_&&x&&x.name&&x.name.includes(ye.substrings.petal);if(r.name===ye.nodes.water){xi=ep({renderer:Je,camera:Oe,scene:Ye,memoryTier:qe,time:wo.t,shadow:Ht,boatWaterline:c2,sun:Ft,dev:ht&&$e.get("wdev")?$e.get("wdev").split(","):[],ground:To,mirror:{MIRROR:M2,MIRROR_KEEP:Pf,LOD:gl,knobs:ut,applyBladeLod:Fl,skip:gn,leaf:vn,holdFrame:()=>(Sf&1)===1,lods:ur||bf}}),Pn=xi.mesh,ws.setRipples(xi.ripples),r.visible=!1,r.userData.replaced=!0;return}let Q=new ft({map:I,vertexColors:_||R?S:S&&!I,side:ct,fog:!0});Q.name=x?.name||"",x?.name===ye.materials.pier&&yh(Q,_r.level),x?.name===ye.materials.housePaintRetint&&Q.color.setRGB(.86,.82,.76),x?.userData.tint&&Q.color.setRGB(...x.userData.tint),x?.name===ye.materials.houseRearDoor&&Q.color.setRGB(4.5,2.9,1.9);let T=x?.name===ye.materials.housePaintRetint||x?.name===ye.materials.houseRearDoor;if((T||x?.name?.startsWith(ye.prefixes.houseWindow)&&r.geometry.attributes.position.count===4)&&(r.geometry.boundingBox||r.geometry.computeBoundingBox(),Xu(r.geometry.boundingBox,T)),x?.name===ye.materials.houseRearDoor){let G=r.geometry.attributes.uv;for(let U=0;U<G.count;U++)G.setX(U,1-G.getX(U));G.needsUpdate=!0}if(T&&nd(Q,Kn[x.name===ye.materials.houseRearDoor?1:0]),(x?.name===ye.materials.boat||x?.name===ye.materials.rope)&&mh(Q,r,x.name===ye.materials.rope),!I&&!S&&x&&Q.color.copy(x.emissive&&x.emissive.getHex()?x.emissive:x.color),(C||_)&&(r.renderOrder=1),_&&(r.userData.treeCards=!0),R&&(r.userData.treeBark=!0),_&&(Q.alphaTest=.5,Q.transparent=!1,S||console.warn("tree cards: no COLOR_0 in the GLB - the per-card tint is missing (re-run scripts/export_web.sh)"),I||console.warn("tree cards: no atlas texture in the GLB")),x?.name?.startsWith(ye.prefixes.houseWindow)){r.geometry.boundingBox||r.geometry.computeBoundingBox();let G=T1(r.geometry.boundingBox);r.geometry.attributes.position.count>4&&(Q.polygonOffset=!0,Q.polygonOffsetFactor=1,Q.polygonOffsetUnits=0),Q.onBeforeCompile=U=>{U.uniforms.uWindowSky=m2,U.uniforms.uSkyShift=hr.shift,U.uniforms.uSkyNear=hr.near,U.uniforms.uVisibleSun=xl,U.uniforms.uVisibleSunOn=Rf;let q=Mc.materials[x.name]||{reflection:1,blur:1};U.uniforms.uGlazing={value:new Fe(q.reflection,q.blur)},U.uniforms.uRoomPaint=yl,U.uniforms.uDrape={value:G},U.uniforms.uRoomSettings={value:new Fe(q.interior||0,q.roomVariation||0)},U.uniforms.uBlindOpening={value:q.blindOpening||0},U.uniforms.uFrontDaylight={value:q.frontDaylight||0},U.uniforms.uRoomSun=Ft,U.uniforms.uFrontGlazing={value:q.frontGlazing||0},U.uniforms.uSideCurtains={value:q.sideCurtains||0},U.uniforms.uGlazingLift={value:q.lift||0},U.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+U.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),U.fragmentShader=ec+ql+Vl+z1+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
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
          #include <opaque_fragment>`)},Q.customProgramCacheKey=()=>"painted-window-glass-v368b"}r.userData.uniformPlaster&&_d(Q,Xe,v0,Ft,Ht,Po,Xt);let L=!!x?.name?.startsWith(ye.prefixes.houseChimney),F=!!x?.name?.startsWith(ye.prefixes.houseFlashing);(L||F)&&ad(Q,Xe,Ft,Ht,Po,Xt,F);let D=r.name.includes(ye.substrings.bench);D&&Wu(Q,Ft,Ht,Po,Xt);let z=!!x?.name?.startsWith(ye.prefixes.houseGarden);if(z&&hc(Q,Ft,Ht,Po,Xt,null,x.name===ye.materials.doorStep),x?.name?.startsWith(ye.materials.houseSillFlowers)&&(r.visible=!1,r.userData.replaced=!0),r.material=Q,r.userData.basic=Q,r.userData.oilTree=M,r.userData.keepPainted=z||D||L||F||r.userData.uniformPlaster||S&&!I||C||!M&&(R||k),ma.push(r),md(r.name,x?.name)){if(r.castShadow=!(qe&&(R||r.name.includes(ye.substrings.clothes))),r.receiveShadow=!0,qe&&(R||r.name.includes(ye.substrings.clothes))&&gn.push(r),qe&&R&&(r.userData.lightenRatio=.1,r.userData.lightenError=.06),qe&&r.name.includes(ye.substrings.clothes)&&(r.userData.lightenRatio=.3),r.name.includes(ye.substrings.house)?(Jp(r,yo.pad,"house"),Ba.addOccluder(r)):r.name.includes(ye.substrings.bench)&&Jp(r,1.9),r.name.includes(ye.substrings.bench)){let G=new j(1,0,0).transformDirection(r.matrixWorld),U=new j(0,0,1).transformDirection(r.matrixWorld),q=r.geometry.boundingBox.getCenter(new j).applyMatrix4(r.matrixWorld),V=r.geometry.attributes.position,O=new j,Y=-1e9;for(let ee=0;ee<V.count;ee++)Y=Math.max(Y,O.fromBufferAttribute(V,ee).applyMatrix4(r.matrixWorld).y);let te=new Map;for(let ee=0;ee<V.count;ee++){if(O.fromBufferAttribute(V,ee).applyMatrix4(r.matrixWorld),O.y<Y-.12)continue;let ae=O.clone().sub(q).dot(G),oe=Math.round(ae/.05),Z=te.get(oe);(!Z||O.y>Z.y)&&te.set(oe,{a:oe*.05,y:O.y,f:O.clone().sub(q).dot(U)})}ml.setPerch({c:q,along:G,front:U,bins:[...te.values()].sort((ee,ae)=>ee.a-ae.a)})}else r.name.includes(ye.substrings.clothes)&&Q5(r,1.8);r.name.includes(ye.substrings.bench)&&Ba.addBench(r)}else r.receiveShadow=!0;if(M&&k&&(r.receiveShadow=!0),r.name===ye.nodes.meadow||r.parent?.name===ye.nodes.meadow){let Re=function(de,Pe){let Ge=1/0,rt=1/0,Ve=1/0,mt=-1/0,dt=-1/0,Pt=-1/0;for(let At=de*3;At<Pe*3;At+=3){let it=_e[At],Eo=_e[At+1],Vt=_e[At+2];Ge=Math.min(Ge,it),rt=Math.min(rt,Eo),Ve=Math.min(Ve,Vt),mt=Math.max(mt,it),dt=Math.max(dt,Eo),Pt=Math.max(Pt,Vt)}return{min:[Ge,rt,Ve],max:[mt,dt,Pt]}},G=i(r).getObjectByName(ye.nodes.meadowTable),U=G&&(G.geometry||G.children[0]?.geometry);if(!U){console.warn("meadow repack: no WEB_meadow_table");return}let q=r.geometry,V=q.userData||{};ro({type:"stage",stage:"expanding"});let O=V.patterns||[],Y={root:U.attributes.position,col:U.attributes.color||null,ph:U.attributes._phase,cnt:U.attributes._count,pat:U.attributes._pattern},te=!!q.attributes.color,ee=Y.root.count,ae=q.attributes.position.count,oe=performance.now();G.updateWorldMatrix(!0,!1);let Z=(G.geometry?G:G.children[0]).matrixWorld,$=new j,me=O.map(de=>de.length/3),he=O.map(de=>de.join()===Ni?GA:de),ue=vd(q,r.scale,o,To,$t?.footprint),ge=Lf,{fileStart:le,bph:Me,capacity:ze}=await Em(Y.cnt,Y.ph,ge,tn),ke=new Int16Array(ze*4),se=te?null:new Uint8Array(ze*3),pe=new Uint16Array(ze),re=0,ie=O.map(de=>em(Math.max(...de)+1,de,Ni)),Ce=[],Se=[],Be=new Uint32Array(ee+1),_e=new Float32Array(ee*3);for(let de=0;de<ee;de++){(de&16383)===0&&de&&await tn({type:"stage",stage:"expanding",frac:.6*de/ee});let Pe=Math.round(Y.root.getX(de)*32767),Ge=Math.round(Y.root.getY(de)*32767),rt=Math.round(Y.root.getZ(de)*32767);$.set(Pe,Ge,rt).divideScalar(32767).applyMatrix4(Z),_e[de*3]=$.x,_e[de*3+1]=$.y,_e[de*3+2]=$.z;let Ve=le[de+1]-le[de],mt=Me[de];if(Be[de]=re,Me[de]=mt===65535?0:mt,ge&&Me[de]>=N0)continue;let dt=ue($.x,$.y,$.z,le[de],Ve,Me[de]/65535),Pt=dt?Ve:ge?0:Ve&1;if(!Pt)continue;let At=dt?gd($.x,$.y,$.z,o,lo,q.attributes.position,le[de],r.scale):0,it=Ge+Math.round(At*(32767/Z.elements[5]));dt&&ie[Y.pat.getX(de)]&&(Ce.push(re),Se.push(Ve),tm(q.attributes.position,le[de],Ve,$.y,lo($.x,$.z),r.scale));let Eo=Zh(dt,Ve===8&&O[Y.pat.getX(de)]?.join()===Ni);for(let Vt=0;Vt<Pt;Vt++){let ho=(re+Vt)*4;ke[ho]=Pe,ke[ho+1]=it,ke[ho+2]=rt,ke[ho+3]=Eo,pe[re+Vt]=mt}if(se){let Vt=Math.round(Y.col.getX(de)*255),ho=Math.round(Y.col.getY(de)*255),Lr=Math.round(Y.col.getZ(de)*255);for(let qo=0;qo<Pt;qo++)se[(re+qo)*3]=Vt,se[(re+qo)*3+1]=ho,se[(re+qo)*3+2]=Lr}re+=Pt}Be[ee]=re,le[ee]!==ae&&console.warn("meadow repack: vertex count mismatch",le[ee],ae);let ne=de=>Be[de+1]>Be[de]&&ke[Be[de]*4+3]!==0;{let de=new j,Pe=new eo,Ge=new j;Z.decompose(de,Pe,Ge),Math.abs(Pe.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),wi.c.value.copy(de),wi.h.value.copy(Ge)}q.attributes._height&&!q.attributes._height4&&(q.setAttribute("_height4",q.attributes._height),q.deleteAttribute("_height"));let ve={},Ae=de=>{let Pe=de.isInterleavedBufferAttribute?de.data.array:de.array,Ge=de.itemSize,rt=de.isInterleavedBufferAttribute?de.data.stride:Ge,Ve=de.isInterleavedBufferAttribute?de.offset:0,mt=new Pe.constructor(re*Ge);for(let dt=0;dt<ee;dt++){let Pt=Be[dt+1]-Be[dt];if(!Pt)continue;let At=Be[dt]*Ge,it=le[dt]*rt+Ve;for(let Eo=0;Eo<Pt;Eo++,At+=Ge,it+=rt)for(let Vt=0;Vt<Ge;Vt++)mt[At+Vt]=Pe[it+Vt]}return new Ne(mt,Ge,de.normalized)},Qe=await bm(q.attributes,Be,le,tn,!ge);if(Qe)ve.position=Qe.position,om(Qe.position.array,Ce,Se);else for(let[de,Pe]of Object.entries(q.attributes))ve[de]=re<ae?Ae(Pe):Pe;ge&&await tn(),ve._root3q=new Ne(ke.subarray(0,re*4),4,!0),ve._phase=new Ne(pe.subarray(0,re),1,!0),se&&(ve.color=new Ne(se.subarray(0,re*3),3,!0));let K=(de,Pe,Ge)=>de.isInterleavedBufferAttribute?new qn(de.data,de.itemSize,de.offset+Pe*de.data.stride,de.normalized):new Ne(de.array.subarray(Pe*de.itemSize,Ge*de.itemSize),de.itemSize,de.normalized),fe=U.userData||{},be=Eh(ve,Be,r.scale,Z,S2.value,ut),Te=fe.bladeChunks&&fe.bladeChunks.length?fe.bladeChunks:[{bladeStart:0,bladeCount:ee}],nt=[];for(let de=0;de<Te.length;de++){let Pe=Te[de],Ge=Pe.bladeStart+Pe.bladeCount,{min:rt,max:Ve}=Re(Pe.bladeStart,Ge),mt=Pe.max?[0,1,2].map(it=>Math.max(Pe.max[it]-Ve[it],rt[it]-Pe.min[it],0)):[1,1,1],dt=Math.ceil(Pe.bladeCount/4),Pt=ge?Be:le,At=Pe.bladeStart;for(;At<Ge;){let it=At,Eo=0;for(;it<Ge&&it-At<dt;){let bt=Pt[it+1]-Pt[it];if(Eo+bt>65535)break;Eo+=bt,it++}it===At&&(it=At+1);let Vt=1048576,ho=be(At,it),{tileOf:Lr}=ho,qo=new Float64Array(it-At),bo=0,Cn=0,pr=0;for(let bt=At;bt<it;bt++)ne(bt)&&(qo[bo++]=(Lr[bt-At]*65536+Me[bt])*Vt+(bt-At),Cn+=me[Y.pat.getX(bt)]||0,pr+=he[Y.pat.getX(bt)]?.length||0);qo.subarray(0,bo).sort();let Ca=new Uint16Array(Cn*3+pr),Sa=new Float32Array(bo),Ma=new Uint32Array(bo),Bi=new Uint32Array(bo),Cs=Cn*3,Ss=Be[At],Gn=Be[it],Ms=0,Qa=0,Qs=Cs;ho.first=new Uint32Array(ho.groups[0].length+1).fill(bo),delete ho.tileOf;for(let bt=0;bt<bo;bt++){let J=At+qo[bt]%Vt,X=Me[J];for(;Qa<=Lr[J-At];)ho.first[Qa++]=bt;let ce=O[Y.pat.getX(J)],we=Be[J]-Ss;for(let Le=0;Le<ce.length;Le++)Ca[Ms++]=we+ce[Le];Sa[bt]=Math.fround(X/65535),Ma[bt]=Ms;let Ee=he[Y.pat.getX(J)];for(let Le=0;Le<Ee.length;Le++)Ca[Qs++]=we+Ee[Le];Bi[bt]=Qs}let{min:Ii,max:Ci}=Re(At,it);for(let bt=0;bt<3;bt++)Ii[bt]-=mt[bt],Ci[bt]+=mt[bt];nt.push({vA:Ss,vB:Gn,index:Ca,min:Ii,max:Ci,lodR1:Sa,lodEnd:Ma,slimEnd:Bi,whole:Cs,cells:ho}),At=it}await tn({type:"stage",stage:"expanding",frac:.6+.4*(de+1)/Te.length})}G.removeFromParent(),U.dispose(),je.meadow=performance.now(),console.info(`meadow repack: ${ee} blades, ${re+" of "+ae+(ge?" verts (phone: half the blades)":" verts")}, ${O.length} patterns, ${nt.length} sub-chunks (uint16) expanded in ${(performance.now()-oe).toFixed(0)} ms`),r.updateWorldMatrix(!0,!1);let We=new j;r.matrixWorld.decompose(new j,new eo,We),Q.vertexColors=!0,Q.needsUpdate=!0,ha(Q,"blade",!0,We.toArray(),!0,!0,!0);let et=[];nt.forEach((de,Pe)=>{let Ge=new ot;for(let[mt,dt]of Object.entries(ve))Ge.setAttribute(mt,K(dt,de.vA,de.vB));Qe&&Qe.paint(Ge,de.vA,de.vB),Ge.setIndex(new Ne(de.index,1)),de.index=null;let rt=new pt;rt.min.set(...de.min).divide(r.scale),rt.max.set(...de.max).divide(r.scale),Ge.boundingBox=rt,Ge.boundingSphere=rt.getBoundingSphere(new Ut),Ge.userData=q.userData;let Ve;Pe===0?(Ve=r,r.geometry=Ge):(Ve=new Ie(Ge,r.material),Ve.name=r.name+"_c"+Pe,Ve.userData=r.userData,Ve.castShadow=r.castShadow,Ve.receiveShadow=r.receiveShadow,r.parent.add(Ve),Ve.position.copy(r.position),Ve.quaternion.copy(r.quaternion),Ve.scale.copy(r.scale),ma.push(Ve)),et.push(Ve),an.push({mesh:Ve,c:de})}),q.dispose(),console.info(`blades: ${et.length} frustum-culled sub-chunks`),r.userData.keepPainted=!0,r.userData.shadowRole={material:x?.name,cast:!1,receive:!0,response:"meadow"};return}if(r.name===ye.nodes.meadowTable||r.parent?.name===ye.nodes.meadowTable){r.visible=!1;return}let P=(x?.name||"").startsWith(ye.prefixes.housePart);if(S&&!I&&!z&&!P){r.updateWorldMatrix(!0,!1);let G=new j;r.matrixWorld.decompose(new j,new eo,G),W5(r,kr.points,G),ha(Q,"blade",!!r.geometry.attributes._height,G.toArray(),!!r.geometry.attributes._phase,!!r.geometry.attributes._root),r.geometry.attributes._root||console.warn("meadow: no _root attribute - blade LOD inactive (run scripts/optimize_glb.sh)"),U5(r),r.geometry.attributes._phase||console.warn("meadow: no _phase attribute in the GLB - blades fall back to a patch-scale pseudo-random (re-export for per-blade wind)")}else if(C){r.updateWorldMatrix(!0,!1);let G=new j;r.matrixWorld.decompose(new j,new eo,G);let U=await i1(r,tn);if(U){if(Q.map=null,Q.transparent=!1,ha(Q,"petal",!0,G.toArray(),!1,!0),Al){let V=r.geometry.attributes._flower_root;Al.attach(r,O=>{let Y=Math.sin(V.getX(O)*12.9898+V.getZ(O)*78.233)*43758.5453;return Y-Math.floor(Y)})}r.castShadow=!1;let q=s1(r,U,!!Al);q&&(gi.push(q),ma.push(...q.meshes)),qe&&gn.push(r,...q?.meshes||[])}else Q.alphaTest=.5,Q.forceSinglePass=!0}else if(r.parent&&r.parent.name===ye.nodes.island&&I&&!C){if(To){let G=yd(r,o,ba.island,_r.level.value);un(G.material,Ft,Ht,Xt,{leafy:!0}),Ye.add(G),on.push(G)}$t&&$t.sampleGround(r),yo.grid||setTimeout(()=>{yo.grid||R5(r)},1500)}else if(r.name===ye.nodes.tree||R){let G=await t2(r);kt.init(G),Cf.push(r);{let V=r.geometry.attributes.position,O=G.min.y+.04*(G.max.y-G.min.y),Y=0,te=0,ee=0;for(let ae=0;ae<V.count;ae++)V.getY(ae)<=O&&(Y+=V.getX(ae),te+=V.getZ(ae),ee++);yo.trunk={x:ee?Y/ee:kt.cx,z:ee?te/ee:kt.cz,r:2.2,top:kt.base+.55*kt.height},console.log(`tree: root (${yo.trunk.x.toFixed(2)}, ${yo.trunk.z.toFixed(2)}) from ${ee} verts, crown centre (${kt.cx.toFixed(2)}, ${kt.cz.toFixed(2)}), ${kt.height.toFixed(1)} m tall`)}let U=$0(r.geometry);ha(Q,"tree",!1,[1,1,1],!1,!1,!1,U);let q=new Or({depthPacking:Ur,side:ct});if(ha(q,"tree",!1,[1,1,1],!1,!1,!1,U),q.customProgramCacheKey=()=>"wood-depth-v166",R&&en(r.geometry,"_sroot")){let V=(O,Y)=>{let te=O.onBeforeCompile;O.onBeforeCompile=ee=>{te&&te(ee),ee.uniforms.uCrownMask=va.mask,ee.uniforms.uCrownBox=va.box,ee.uniforms.uLeafKeep=vn.uniforms.uLeafKeep,ee.uniforms.uBarkFlat=Zp,ee.vertexShader=Af+T5+ee.vertexShader.replace("#include <project_vertex>",D5+z5+"#include <project_vertex>"),Y&&(ee.fragmentShader=`uniform vec3 uBarkFlat; varying float vGirth;
`+cp+ee.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`+lp))}};V(Q,!0),V(q,!1),q.customProgramCacheKey=()=>"wood-depth-v346"}r.customDepthMaterial=q}else if(_){let G=await t2(r);kt.init(G),Cf.push(r);let U=$0(r.geometry);ha(Q,"tree",en(r.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,U),M&&k&&$p(I);let q=Q.onBeforeCompile;if(Q.onBeforeCompile=V=>{if(q&&q(V),M){V.uniforms.uOilSun=Ft,V.uniforms.uOilLive=Xt,V.uniforms.uCanopyC=rl.centers,V.uniforms.uCanopyR=rl.radii,V.uniforms.uCanopyRight=rl.right,V.uniforms.uCanopyDepth=rl.depth;let O=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
`,te=en(r.geometry,"_leaf_pivot")?Xp:"";te&&(V.uniforms.uCrownMask=va.mask,V.uniforms.uCrownBox=va.box,V.uniforms.uLeafKeep=vn.uniforms.uLeafKeep);let ee=en(r.geometry,"_leaf_seed");V.vertexShader=Y+(te?Af:"")+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed;
`+V.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`${te}
             vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${en(r.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${ee?"_leaf_seed":"0.5"};
             #include <project_vertex>`),V.fragmentShader=Po+O+pu+`uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed; varying float vLightBias;
            `+V.fragmentShader.replace("#include <map_fragment>",ff).replace("#include <opaque_fragment>",`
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
#endif`)},M){let V=new Or({depthPacking:Ur,map:I,alphaTest:.5,side:ct});ha(V,"tree",en(r.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,U);let O=V.onBeforeCompile;V.onBeforeCompile=Y=>{O(Y),en(r.geometry,"_leaf_pivot")&&(Y.uniforms.uCrownMask=va.mask,Y.uniforms.uCrownBox=va.box,Y.uniforms.uLeafKeep=vn.uniforms.uLeafKeep,Y.vertexShader=Af+Y.vertexShader.replace("#include <project_vertex>",Xp+`
#include <project_vertex>`)),Y.fragmentShader=Y.fragmentShader.replace("#include <map_fragment>",ff)},V.customProgramCacheKey=()=>"leaf-depth-v223-"+r.name,r.customDepthMaterial=V}Q.customProgramCacheKey=()=>"treecards-"+r.name,console.log(`tree cards: ${r.geometry.attributes.position.count} verts, tint ${S?"COLOR_0":"none"}, canopy ${kt.height.toFixed(1)} m x ${kt.uWidth.value.toFixed(1)} m`)}else r.name.includes(ye.substrings.clothes)&&(r.userData.shadowDynamic=!0,b1(Q),Et.pending=r);let W=S&&!I&&!z&&!(x?.name||"").startsWith(ye.prefixes.housePart)||C,H=r.userData.uniformPlaster||L||F||D||z||_||W;H||un(Q,Ft,Ht,Xt,{wind:r.name===ye.nodes.tree||R,turf:r.parent?.name===ye.nodes.island,glass:!!x?.name?.startsWith(ye.prefixes.houseWindow),roof:x?.name===ye.materials.roofPaint1||x?.name===ye.materials.roofPaint2,bark:R,soft:r.name.includes(ye.substrings.clothes),stiff:qe&&r.name.includes(ye.substrings.clothes),skim:x?.name===ye.materials.boat||x?.name===ye.materials.pier,trim:x?.name===ye.materials.houseRoofEdgeTrim,houseCentre:new j(...v0.center),ground:r.parent?.name===ye.nodes.island?To:null,bank:{level:_r.level,time:wo.t}}),r.userData.keepPainted=!0,r.userData.shadowRole={material:x?.name,cast:r.castShadow,receive:r.receiveShadow,response:_?"translucent canopy":W?"meadow":H?"authored sun/fill":"shared sun/fill"};let N=r.geometry.userData.lod&&a.get(r.geometry.userData.lod.id);N&&ur?N.near?r.userData.lodPending={near:N.near,far:N.far||null}:N.far&&(r.userData.lod={near:r.geometry.index,far:N.far,on:"near"},ur.add(r)):Hn&&!N&&!W&&!_&&!C&&r.geometry.index&&r.geometry.index.count>=af*3&&Hn.push(r),ga&&!W&&!_&&!C&&r.geometry.index&&r.geometry.index.count>=af*3&&ga.push(r)},l=[];t.traverse(r=>{r.isMesh&&l.push(r)});let h=[],u=performance.now();for(let r=0;r<l.length;r++){let y=l[r];performance.now()-u>4&&(ro({type:"stage",stage:"building",frac:r/l.length}),await pn(),u=performance.now()),If=performance.now();let x=performance.now();await s(y),ht&&h.push([y.name,Math.round(performance.now()-x)])}ht&&(je.visits=h.sort((r,y)=>y[1]-r[1]).slice(0,8)),je.visited=performance.now(),Ye.add(t),on.push(t),Ke.doors=(()=>{let r=t.getObjectByName(ye.nodes.house);return r?Kn.map(y=>r.localToWorld(new j(...y.at))):[]})(),n&&(Ke.view=Dp(n,xt)),Ke.door=Ke.doors[0]||null;{let r=t.getObjectByName(ye.nodes.house);if(r){r.updateWorldMatrix(!0,!1);let y=r.matrixWorld.clone().invert(),x=new j;ws.setKeepOut((I,S)=>(x.set(I,r.matrixWorld.elements[13],S).applyMatrix4(y),x.x>-5.3&&x.x<8.32&&x.z>-8.18&&x.z<1.16))}}let A,f=!1;Ke.prefetch=()=>{if(f||$e.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;f=!0;let r=n1(di);A=caches.open("isola-world").then(async y=>{if(await y.match(r))return null;let x=await fetch(r,{priority:"low"});if(!x.ok)return null;let I=0,S=di?2222952:1936140,k=await(x.body&&typeof TransformStream=="function"?new Response(x.body.pipeThrough(new TransformStream({transform(M,_){I+=M.byteLength,Ke.state==="loading"&&(Ke.progress=Math.max(Ke.progress||0,.55*Math.min(I/S,1))),_.enqueue(M)}}))):x).blob();return k.size!==(di?2222952:1936140)?null:(y.put(r,new Response(k)).catch(()=>{}),k)}).catch(()=>null),A.then(()=>setTimeout(()=>{A=null},15e3))},Ke.load=async()=>{if(Ke.state!=="idle"||$e.has("nohouse"))return;Ke.state="loading",Ke.t0=performance.now();let r=Ke.T={};Ke.progress=0;let y=A;A=null;let x,I=Es;try{if(x=O5(),di){let R=new Aa().setWorkerLimit(Ei).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Je);I=new Hi().setMeshoptDecoder(Ea).setKTX2Loader(R)}let{loadInterior:S}=await import("./interior-NLP7DPW5.js");await S({approaching:y,yieldTask:pn,THREE:Xe,scene:Ye,loader:I,phone:di,still:ko,levelsWorker:$e.has("nolevels")?null:new URL("./simplify-worker.js?v="+Nn,import.meta.url).href,onProgress:R=>{Ke.T===r&&Ke.state==="loading"&&(Ke.progress=Math.max(Ke.progress,R))},root:t,collide:yo,memoryTier:qe,marks:r,lookat:Tf,pose:$e.get("interior"),renderer:Je,camera:Oe,fly:In,clipAlso:[ye.nodes.meadow,ye.nodes.island],roof:{box:al,names:ye}}),Ke.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-Ke.t0)} ms`),Ke.pending&&(qr().show("100%",null),window.HOUSE_WALK.enter())}catch(S){Ke.state="failed",qr().hide(),console.error("the house failed to load",S)}finally{Ke.pending&&(Ke.pending=!1,bn.releaseMovement()),x?.(),I!==Es&&I.ktx2Loader.dispose()}},$e.has("interior")&&Ke.load();let c=()=>{--Bf===0&&Ea.useWorkers?.(0),xa&&xa.dispose()},m=async()=>{let r=x=>ro({type:"stage",stage:"warming",frac:x}),y;for(let x=0;x<2;x++)try{r(.035),y=await(sl||(bs||k2()).then(I=>o2(I,Ei)));break}catch(I){console.warn("meadow load",I),await Promise.allSettled([Oi(A2),Oi(u2)])}finally{sl=bs=null}if(c(),!y){Jh("The meadow could not load.");return}{r(.09);let x=y.scene;y=null,x.userData.terrainProfile!==ya.version&&console.warn("meadow: terrain profile "+x.userData.terrainProfile+" vs the core's "+ya.version);let I=[];x.traverse(S=>{S.isMesh&&I.push(S)});for(let S of I)await tn(),await s(S);if(r(.19),$t&&$t.clearMeadow(x,OA),Ha(x,new Set),an.length&&!$e.has("capture")){x.updateMatrixWorld(!0);let S=an[0].mesh,R=[...qA(),Gf.material(S.material)].filter(k=>k!==S.material).map(k=>jA(S,k));await Hl(Xe,Je,Ye,x,R,"meadow",null,k=>r(.19+.19*k)).catch(k=>console.warn("meadow staging",k))}Ye.add(x),on.push(x),je.meadowReady=performance.now(),a1().then(S=>{S&&console.info(`cache: ${S} old world file${S>1?"s":""} removed`)})}};{let r=await L5,y=null,x=null;if(t.traverse(I=>{I.isMesh&&I.userData.treeBark&&I.geometry.attributes._tree_id&&(y=I),I.isMesh&&I.userData.treeCards&&I.geometry.index&&en(I.geometry,"_leaf_pivot")&&(x=I)}),y&&r&&dp(r,ua(y.geometry),x&&ua(x.geometry)))if(Zp.value.setRGB(...r.flat),np(y.geometry,Float32Array.from(r.girth,I=>I>=255?1:I/1e3)),y.geometry.userData.pruned===(qe?"phone":"full")){if(je.treePrune={mode:"baked"},x){let I=X0(x.geometry,"_leaf_seed");vn.attach(x,S=>I.getX(S),!0)}}else{let I=k=>_5(t,vn.keep,r,k==="off"?null:M=>{let _=r.unitOf1[M];return _!==65535&&(r.flags[_]&(k==="all"?1:2))!==0},tn),S=new Map;for(let k of ht?Xc:[ut.treePrune])await pn(),S.set(k,await I(k));await pn(),Bs=hp({data:r,bark:y,leaf:x,leafLod:vn,leafRows:x&&ua(x.geometry),judge:k=>S.get(k),keepFull:ht});let R=Bs.apply(ut.treePrune);je.treePrune=R,console.info(`crown (${R.mode}): ${R.shootsDropped} of ${R.shoots} shoots out (${R.judged} judged bare or outside), bark ${R.bark[0]} -> ${R.bark[1]} tris${R.barkFar?`, its far level ${R.barkFar[0]} -> ${R.barkFar[1]}`:""}, leaves ${R.leaf?R.leaf[0]+" -> "+R.leaf[1]:"-"} tris (drawn ${R.leavesDrawn}) in ${R.ms} ms`)}else if(y&&console.warn("tree-prune.bin does not fit this world file; the crown is drawn whole"),x){let I=X0(x.geometry,"_leaf_seed");vn.attach(x,S=>I.getX(S))}if(ht&&(window.CROWN_PRUNE=Bs),y&&!y.castShadow){let I=Q1(y.geometry.attributes.position,ca.trunk_base_world,10.5);I&&(Ye.add(I),gn.push(I))}}je.twigs=performance.now(),await pn();let d=Au(t,ye);if(d){if(oo.has("warp"))for(let r of d.spots)r.add(F5(r,al));ml.setRoof(d.spots,d.yaw)}t.traverse(r=>{r.isMesh&&r.material?.name===ye.materials.chimneyFlue&&r.material.color.setHex(1971729)});{let r=t.getObjectByName(ye.nodes.house),y=null;if(t.traverse(x=>{x.isMesh&&x.material?.name===ye.materials.doorStep&&(y=x)}),r){r.updateWorldMatrix(!0,!1);let x,I,S=[];r.traverse(z=>{z.material?.name?.startsWith(ye.prefixes.houseWindow)&&z.geometry.attributes.position.count===4&&S.push(z),z.material?.name===ye.materials.houseRearDoor&&(x=z),z.material?.name===ye.materials.housePaintRetint&&(I=z)}),Rh(t,ye,r);let R=g1(),k=nl=v1(),M=new yr().setFromMatrix4(r.matrixWorld).invert();for(let z of[R,k])hc(z.material,Ft,Ht,Po,Xt,null,z===k),z.userData.houseWarp=!0,z.castShadow=!0,z.userData.keepPainted=!0,r.add(z),pa.add(z);R.geometry.boundingSphere.radius+=.09,R.customDepthMaterial=new Or({depthPacking:Ur,side:ct});for(let z of[R.material,R.customDepthMaterial])ju(z,wn,wo.t,M);Pd(Xe,x,z=>un(z,Ft,Ht,Xt),I,r,S),r.traverse(z=>{if(z.userData.doorHardware===void 0)return;Dc(z.geometry);let{broad:P}=z.userData,W=z.geometry.index?.array;delete z.userData.broad,P&&W&&ul&&(z.userData.lod={near:z.geometry.index,far:null,on:"near",fine:[{error:.004,index:new Ne(Uint16Array.from(P,H=>W[H]),1)}]},ul.add(z))});let{w:_,d:C}=_n,Q=r.localToWorld(new j(_n.x,0,_n.z)),T=new j(1,0,0).transformDirection(r.matrixWorld),L=new j(0,0,1).transformDirection(r.matrixWorld),F=new Fe(T.x,T.z).normalize();yn.c.value.set(Q.x,Q.z,F.x,F.y),yn.half.value.set(_/2+.06,C/2+.06),To&&(To.uniforms.uStoneFrame.value.copy(yn.c.value),To.uniforms.uStoneHalf.value.set(_/2,C/2));let D=r.localToWorld(new j((xt.x[0]+xt.x[1])/2,0,(xt.z[0]+xt.z[1])/2));if(yn.hc.value.set(D.x,D.z,F.x,F.y),yn.hh.value.set((xt.x[1]-xt.x[0])/2-.42,(xt.z[1]-xt.z[0])/2-.42),To&&(To.uniforms.uHomeFrame.value.copy(yn.hc.value),To.uniforms.uHomeHalf.value.copy(yn.hh.value)),y){y.updateWorldMatrix(!0,!1);let z=y.geometry.index?y.geometry.toNonIndexed():y.geometry.clone(),P=r.matrixWorld.clone().invert().multiply(y.matrixWorld),W=z.attributes.position,H=new j,N=new j,G=[],U=-1e9,q=1e9;for(let O=0;O<W.count;O+=3){let Y=0,te=0;for(let ae=0;ae<3;ae++)H.fromBufferAttribute(W,O+ae).applyMatrix4(P),Y+=H.x/3,te+=H.z/3;if(!(Y>1.3&&Y<3.16&&te>.62&&te<1.56)){G.push(O);continue}for(let ae=0;ae<3;ae++)N.fromBufferAttribute(W,O+ae).applyMatrix4(y.matrixWorld),U=Math.max(U,N.y),q=Math.min(q,N.y)}if(U>-1e8){let O=new ot;for(let[oe,Z]of Object.entries(z.attributes)){let $=new Z.array.constructor(G.length*3*Z.itemSize);G.forEach((me,he)=>$.set(Z.array.subarray(me*Z.itemSize,(me+3)*Z.itemSize),he*3*Z.itemSize)),O.setAttribute(oe,new Ne($,Z.itemSize,Z.normalized))}y.geometry.dispose(),y.geometry=O,q-=.23;let Y=U-q,te=Vu(_,Y,C);te.applyMatrix4(new tt().makeBasis(T,new j(0,1,0),L).setPosition(Q.x,q+Y/2,Q.z)),te.applyMatrix4(y.matrixWorld.clone().invert());let ee=y.material.clone();hc(ee,Ft,Ht,Po,Xt),Ku(ee);let ae=new Ie(te,ee);ae.name="IQ_door_step_stone",ae.castShadow=y.castShadow,ae.receiveShadow=y.receiveShadow,ae.userData={...y.userData},ae.position.copy(y.position),ae.quaternion.copy(y.quaternion),ae.scale.copy(y.scale),y.parent.add(ae)}let V=Kn.find(O=>O.tint&&O.frame===ye.materials.doorStep);if(V){let O=y.geometry.index?y.geometry.toNonIndexed():y.geometry,Y=O.attributes.position,te=r.matrixWorld.clone().invert().multiply(y.matrixWorld),ee=new j,ae=[],oe=[];for(let Z=0;Z<Y.count;Z+=3){let $=0,me=0,he=0,ue=1e9;for(let le=0;le<3;le++)ee.fromBufferAttribute(Y,Z+le).applyMatrix4(te),$+=ee.x/3,me+=ee.y/3,he+=ee.z/3,ue=Math.min(ue,ee.y);($>V.x[0]-.08&&$<V.x[1]+.08&&he>V.hinge[1]-.105&&he<V.hinge[1]+.035&&ue>V.y[0]-.025&&me>V.y[0]+.01?oe:ae).push(Z)}if(oe.length){let Z=ge=>{let le=new ot;for(let[Me,ze]of Object.entries(O.attributes)){let ke=new ze.array.constructor(ge.length*3*ze.itemSize);ge.forEach((se,pe)=>ke.set(ze.array.subarray(se*ze.itemSize,(se+3)*ze.itemSize),pe*3*ze.itemSize)),le.setAttribute(Me,new Ne(ke,ze.itemSize,ze.normalized))}return le},$=Z(ae),me=Z(oe);for(let ge of[$,me])ge.computeBoundingSphere(),ge.computeBoundingBox();O!==y.geometry&&O.dispose(),y.geometry.dispose(),y.geometry=$;let he=y.material.clone();he.onBeforeCompile=y.material.onBeforeCompile,he.customProgramCacheKey=y.material.customProgramCacheKey,he.color.multiply(new lt(...V.tint)),he.name=y.material.name+"_frame";let ue=new Ie(me,he);ue.name="IQ_rear_door_frame",ue.castShadow=y.castShadow,ue.receiveShadow=y.receiveShadow,ue.userData={...y.userData},ue.position.copy(y.position),ue.quaternion.copy(y.quaternion),ue.scale.copy(y.scale),y.parent.add(ue),Dc(me)}}Dc(y.geometry)}}}console.info("shadow-audit-v166 "+JSON.stringify(ma.map(r=>({name:r.name,...r.userData.shadowRole,movingDepth:!!r.customDepthMaterial}))));{let r=t.getObjectByName(ye.nodes.island),y=new pt().setFromObject(r||t);wn.init(y)}if(window.S=Ye,window.RENDERER=Je,window.CAM=Oe,window.CTRL=kf,window.PHYS={Wind:Is,Grass:wn,Tree:kt,Cloth:Et,Part:_f},_2(!0),je.halve0=performance.now(),qe){let r=[];Nl(Ye,y=>r.push(y),wa);for(let y of r)Wi(y,1024)&&await tn()}je.halve=performance.now();let v=Hn&&Hn.length?Wp(Ye,Hn):[],p=ga&&ga.length?Op(ga):null,w=r=>!!r.material?.name?.includes(ye.substrings.bark),b=r=>!!r.userData.sashRanges||(r.name===ye.nodes.island||r.parent?.name===ye.nodes.island)&&!r.userData.lod?.far||!!r.geometry.attributes._leaf_pivot||!!r.geometry.attributes._root3q||r===Et.mesh||r===Et.pending;if(ur&&mr&&!$e.has("fulldetail")){hi=cf(lf(Ye,1500,b));for(let{o:r}of hi)(w(r)||r.name===ye.nodes.island||r.parent?.name===ye.nodes.island)&&(r.userData.keepThin=0)}yf=KA(ma,ye),wf=[...yf,...gi.flatMap(r=>r.meshes).map(r=>({mesh:r,drift:.95}))],nl&&(nl.geometry.computeBoundingBox(),wf.push({mesh:nl,drift:.35}));{let r=t.getObjectByName(ye.nodes.house);r&&(r.updateWorldMatrix(!0,!1),vi=Ds(r.matrixWorld))}Ye.traverse(r=>{let y=_c(r,ye);y&&ko.add(r,y)});let g=Ha(Ye,new Set([(Et.mesh||Et.pending)&&(Et.mesh||Et.pending).geometry,...v.map(r=>r.geometry)]));if(console.info(`memory: ${(g/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),je.release=performance.now(),oo.has("warp")){let r=al,y={uHB0:{value:r.min.clone()},uHB1:{value:r.max.clone()}},x=S=>{Object.assign(S.uniforms,y);let R=/uniform mat4 uShMatrix/.test(S.vertexShader)&&/vShCoord\s*=/.test(S.vertexShader);S.vertexShader=`uniform vec3 uHB0, uHB1;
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
          #include <project_vertex>`)},I=S=>{if(S.userData.warped)return;S.userData.warped=!0;let R=S.onBeforeCompile,k=S.customProgramCacheKey.bind(S);S.onBeforeCompile=(M,_)=>{R&&R(M,_),x(M)},S.customProgramCacheKey=()=>k()+"-warp",S.needsUpdate=!0};Ye.traverse(S=>{if(!(!S.isMesh||!S.userData.houseWarp)){for(let R of Array.isArray(S.material)?S.material:[S.material])I(R);S.castShadow&&(S.customDepthMaterial?I(S.customDepthMaterial):(S.customDepthMaterial=new Or({depthPacking:Ur}),I(S.customDepthMaterial),S.userData.shadowStatic=!0))}})}let E=ma.find(r=>r.userData.treeBark)?.material.map,B=m1(ca.trunk_base_world,lo,E);if(un(B.material,Ft,Ht,Xt,{bark:!0}),B.castShadow=!0,B.userData.shadowStatic=!0,Ye.add(B),on.push(B),ko.add(B,.05),pa.add(B),To&&oo.has("grass")){let r=wd(lo,wn,o,$t?.footprint,ba.island);un(r.material,Ft,Ht,Xt,{leafy:!0}),Ye.add(r),on.push(r),ko.add(r,_c(r,ye));let y=o&&Id(lo,wn,o,qe);y&&(un(y.material,Ft,Ht,Xt,{turf:!0}),Ye.add(y),on.push(y),Ef.add(y),ko.add(y,_c(y,ye)));{let x=qd(lo,_r.level.value,(I,S,R)=>js(I,S,o,$t?.footprint)<R,qe);un(x.material,Ft,Ht,Xt),Ye.add(x),on.push(x),ko.add(x,.05),qe&&gn.push(x)}{let x=au(lo,{level:_r.level,time:wo.t},qe);un(x.material,Ft,Ht,Xt,{leafy:!0}),Ye.add(x),on.push(x),x.userData.lod={near:x.geometry.index,far:new Ne(new x.geometry.index.array.constructor(0),1),on:"near"},fl.add(x),gn.push(x);let I=su(lo,{level:_r.level},qe);I.userData.lod={near:I.geometry.index,far:x.userData.lod.far,on:"near"},Ye.add(I),on.push(I),fl.add(I),gn.push(I)}}if(oo.has("tree")){let[r,y,x,I]=await Promise.all([fetch("./tree-grown.bin?v="+xn).then(Q=>Q.arrayBuffer()).then(Td),fetch("./tree-masses.json?v="+xn).then(Q=>Q.json()),fetch("./tree-paint-value.json?v="+xn).then(Q=>Q.json()),new Vn().loadAsync("./tree-paint-value.png?v="+xn)]);I.colorSpace=xr,I.minFilter=Wt,I.generateMipmaps=!1;let S=ca.trunk_base_world,R=r.cutY,k=null,M=null;if(Ye.traverse(Q=>{if(Q.userData.treeCards&&(k=k||Q.material.map,Q.visible=!1,Q.castShadow=!1),Q.userData.treeBark){M=M||Q.material.map;let T=Q.material,L=T.onBeforeCompile,F=T.customProgramCacheKey.bind(T);T.onBeforeCompile=(D,z)=>{L&&L(D,z),D.vertexShader=`varying float vCutY;
`+D.vertexShader.replace("#include <project_vertex>",`vCutY = (modelMatrix * vec4(transformed, 1.0)).y;
#include <project_vertex>`),D.fragmentShader=`varying float vCutY;
`+D.fragmentShader.replace("void main() {",`void main() {
 if (vCutY > `+R.toFixed(3)+") discard;")},T.customProgramCacheKey=()=>F()+"-cut",T.needsUpdate=!0,Q.castShadow=!1}}),!k){k=xa?await xa.loadAsync("./tree-leaf-atlas.ktx2?v="+xn):await new Vn().loadAsync("./tree-leaf-atlas.webp?v="+xn),k.flipY=!1,k.colorSpace=mo,k.wrapS=k.wrapT=Rs,k.needsUpdate=!0,$p(k);let[Q,T]=r.treeBox;kt.init(new pt(new j(...Q),new j(...T))),yo.trunk&&(yo.trunk.x=S[0],yo.trunk.z=S[2])}let _=x.base,C={tex:I,box:new vt(_[0]+x.x0,_[1]+x.y0,1/(x.x1-x.x0),1/(x.y1-x.y0))};for(let Q of kd({grown:r,atlas:k,barkMap:M,leafCutout:ff,domes:y.masses,sun:Ft,shadow:Ht,shadowFrag:Po,tree:kt,time:wo.t,paint:C,trunk:{cutY:R,uv:r.run,base:S},wind:Is,sceneSun:Ft,sceneLive:Xt}))Ye.add(Q)}(async()=>{ro({type:"stage",stage:"warming"});let r=Promise.resolve(null);$t&&(r=$t.build().catch(C=>(console.error("station failed",C),null)));try{await m()}catch(C){console.error("meadow",C),cr("The meadow could not load.");return}let y=await r;$t&&y&&(pa.add($t.picnic),pa.add($t.seat)),await pn(),pa.update(Oe),Ef.update(Oe),fl.update(Oe);let x=ZA(Xe,Ye,Oe,{hides:vi?.from(Oe.position)?C=>vi.hides(C):null,boxes:C=>ko.boxesNow(C)});try{await nn.prepare(Ye,Oe,x.now)}catch(C){console.warn("compileAsync",C)}je.compiled=performance.now();let I=[];if(Nl(Ye,C=>{!C.isDataTexture&&!C.isVideoTexture&&!C.isCubeTexture&&C.version&&C.image?.width&&C.image?.height&&C.image.complete!==!1&&I.push(C)}),await XA(Je,I,C=>ro({type:"stage",stage:"warming",frac:.415+.15*C})),je.uploaded=performance.now(),je.programs=await t1(Je,pn),je.bindings=performance.now(),!$e.has("capture")){let C=l.filter(Q=>Q.visible&&!Q.isSkinnedMesh&&!Q.geometry.userData.dynamic&&!Array.isArray(Q.material)&&Q.geometry.attributes.position?.count>=16e3);if(C.length){let Q=T=>ro({type:"stage",stage:"warming",frac:.565+.185*T});await Hl(Xe,Je,Ye,new Ot,C,"island",null,Q).catch(T=>console.warn("island staging",T))}}je.staged=performance.now(),ro({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(C=>requestAnimationFrame(C));let S=performance.now();Wf(),je.warm=[Math.round(performance.now()-S)],ro({type:"stage",stage:"warming",frac:.94});let R=$A(Je.getContext());if(Et.pending){let C=Et.pending;await Et.prepare(C,pn),Et.pending=null;let Q=M1(L=>un(L,Ft,Ht,Xt));if(Ye.add(Q),on.push(Q),pa.add(Q),qe&&(Q.castShadow=!1,gn.push(Q)),!C.castShadow){let L=R1(Et);L&&(Ye.add(L),gn.push(L))}let T=C.userData.lodPending;if(T&&ur){C.userData.lodPending=null;for(let L of["near","far"])T[L]&&(T[L]=Et.line.thin(T[L]));C.userData.lod={near:T.near,far:T.far,on:"near"},C.geometry.setIndex(T.near),ur.add(C)}}await R,ro({type:"stage",stage:"warming",frac:1}),await pn(),je.warmed=performance.now(),Pl(Ye,Je,wa),setTimeout(()=>Pl(Ye,Je,wa),15e3),je.ready=performance.now(),setTimeout(()=>e1(Je,x.later,C=>nn.prepareOne(C,Ye,Oe)).then(C=>{je.allPrograms=[C,performance.now()]},C=>console.warn("later shaders",C)),250),!$e.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let C=document.querySelector("meta[name=rooms]")?.getAttribute("content");C&&!$e.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:C,fetchPriority:"low"}))},4e3),$t&&y&&import("./host-3Y7TH72Z.js").then(({createSeat:C})=>{so=C({renderer:Je,camera:Oe,scene:Ye,station:$t,sea:Pn,pano:hr.panoTex,onChange:Q=>{ws.setQuiet(Q),Q||(Oe.fov=In.fov0,Oe.updateProjectionMatrix(),bn.releaseMovement(),bn.syncFromCamera())}}),ht&&(window.FISHSEAT=so),so&&$e.get("fish")==="seat"&&so.sit()}).catch(C=>console.warn("the fishing seat did not load",C)),$t&&ht&&(window.STATION=$t);let k=(C,Q)=>Math.round(je[Q]-je[C]);console.info(`load: fetch ${k("t0","fetched")} ms, parse ${k("fetched","parsed")} ms, build ${k("parsed","visited")} ms, finish ${k("visited","ready")} ms (warm-up included)`),window.T_LOAD=je;let M=document.getElementById("loading");if(M.style.opacity=0,setTimeout(()=>M.remove(),700),ro({type:"ready"}),D2.ready(),ur&&!$e.has("fulldetail")&&Bh(Ye),vl.ready(),ht&&$e.get("off")){let C=new Set($e.get("off").split(","));if(C.has("post")&&z2(!1),C.has("mirror")&&(ut.noMirror=!0),C.has("shadow")&&(Je.shadowMap.enabled=!1),C.has("meadow"))for(let{mesh:Q}of an)Q.visible=!1;C.has("tree")&&Ye.traverse(Q=>{Q.isMesh&&Q.geometry.attributes._tree_id&&(Q.visible=!1)}),C.has("water")&&Pn&&(Pn.visible=!1),console.info("off: "+[...C].join(", "))}if(Es.loadAsync("./fish.glb?v="+xn).then(C=>{let Q=null;C.scene.traverse(T=>{T.isMesh&&!Q&&(Q=T)}),Q&&ws.leap.setModel(Q)}).catch(C=>console.warn("fish.glb did not load; no fish leaps",C)),p){for(let C of p)ko.has(C.o)&&(C.corners=C.positions.slice());je.lightenPending=!0,qp(p,{workerUrl:new URL("./simplify-worker.js?v="+Nn,import.meta.url).href,ratio:.04,error:.4,fine:{errors:k5,moving:ga.filter(C=>C.customDepthMaterial?.customProgramCacheKey?.()==="wood-depth-v346"||C===Et.mesh||C===Et.pending)}}).then(C=>{je.mirrorFar=C;for(let Q of p)Q.o.userData.lod&&bf.add(Q.o),Q.corners&&(ko.levelsOf(Q.o,Q.corners),Q.corners=null);console.info("mirror levels (desktop): "+C.map(Q=>`${Q[0]} ${Q[1]} -> ${Q[2]}`).join("; ")+` in ${C[0]?C[0][3]:0} ms`)},C=>console.warn("mirror levels failed; the mirror keeps every triangle",C)).finally(()=>{je.lightenPending=!1})}let _=()=>{if(!hi)return;let C=lf(Ye,1500,T=>b(T)||hi.some(L=>L.o===T)).filter(T=>T.geometry.attributes.position.array),Q=Et.mesh?.userData.lod?[Et.mesh]:[];Vp([...hi,...cf([...C,...Q])],{workerUrl:new URL("./simplify-worker.js?v="+Nn,import.meta.url).href,each:T=>{T.o.userData.lod.fine&&ul.add(T.o),ko.has(T.o)&&ko.levelsOf(T.o,T.positions)}}).then(T=>{je.eyeLevels=T,console.info("eye levels (phone): "+T.map(L=>L.join(" ")).join("; ")+` in ${T.ms} ms`)},T=>console.warn("no eye levels; the near ones stay",T))};if(Hn?.length||_(),Hn&&Hn.length){je.lightenPending=!0;let C=(Et.mesh||Et.pending)&&(Et.mesh||Et.pending).geometry;Up(Hn,v,{workerUrl:new URL("./simplify-worker.js?v="+Nn,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([C])}).then(Q=>{je.lightened=Q;for(let T of Hn)T.userData.lod&&(ur.add(T),ko.levelsOf(T));console.info("lightened (phone): "+Q.map(T=>`${T[0]} ${T[1]} -> ${T[2]} near / ${T[3]} far tris`).join("; ")+` in ${Q[0]?Q[0][4]:0} ms`)},Q=>{console.warn("lightening failed; the phone keeps every triangle",Q),Ha(Ye,new Set([(Et.mesh||Et.pending)&&(Et.mesh||Et.pending).geometry]))}).finally(()=>{je.lightenPending=!1,je.lighten=performance.now(),_()})}if(En.readyAt||(En.readyAt=performance.now()),qe){let C=new po,Q=new tt,T=new Ut;Et.seen=()=>{let L=Et.mesh;return!L||L.castShadow||!L.visible?!!L&&L.castShadow:(L.geometry.boundingSphere||L.geometry.computeBoundingSphere(),T.copy(L.geometry.boundingSphere).applyMatrix4(L.matrixWorld),T.radius+=1,Q.multiplyMatrices(Oe.projectionMatrix,Oe.matrixWorldInverse),C.setFromProjectionMatrix(Q),C.intersectsSphere(T))}}$e.get("tier")==="phone"&&Bn.wholeLadder()})()},e=>{Oi(gf),console.error("island_world.glb failed to parse",e),cr("The island could not load.")});var T2=!0,nn=jm({renderer:Je,samples:ht&&+$e.get("msaa")||(qe&&!Qf?4:2),halfKuwahara:!1});h2=!0;JA(nn.target);ht&&(window.POST=nn);var D2=Om({renderer:Je,scene:Ye,extraTextures:wa,build:Nn,overlay:$e.has("stats"),tier:()=>({memory:qe,touch:document.body.classList.contains("touch"),applied:En.applied,ladderOn:En.on}),load:()=>je,targets:()=>{let e=Je.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...nn.targets()),Pn){let n=Pn.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return mi.light&&mi.light.shadow.map&&t.push({name:"shadow",w:mi.light.shadow.mapSize.x,h:mi.light.shadow.mapSize.y,bpp:8}),hl.cache&&t.push({name:"shadow cache",w:hl.cache.width,h:hl.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(wo.on=!1);w2();function z2(e){T2=e}var{SUN:mi,placeSun:V5,setLiveLight:_2,updateShadowMapSize:K5,updateShadowUniforms:Y5}=gp({scene:Ye,oilSun:Ft,plasterLive:Xt,visibleSunOn:Rf,shadow:Ht,knobs:ut}),hl=vp({renderer:Je,light:mi.light,knobs:ut});ht&&(window.SHADOW_CACHE=hl);{let e=Je.shadowMap,t=e.render,n=kt,o=new Fe,a=n.uBranch.value.map(()=>new Fe);e.render=function(...i){if(!(qe&&ut.shadowHold&&ut.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,i);let s=n.uFlutter.value,l=[wt.heave.value,wt.roll.value,wt.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((h,u)=>{a[u].copy(h),h.set(0,0)}),n.uFlutter.value=0,wt.heave.value=wt.roll.value=wt.pitch.value=0;try{return t.apply(this,i)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((h,u)=>h.copy(a[u])),n.uFlutter.value=s,[wt.heave.value,wt.roll.value,wt.pitch.value]=l}}}if(ht){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:j,MathUtils:Rt,camera:Oe,FLY:In,setCamMode:y2,restoreHero:Df,LOOKAT:Tf,HOME_DROP:p2,postMat:nn.material,Wind:Is,WIND:wo,placeSun:V5,HORIZON:M5,applyHorizon:x2,COLLIDE:yo,groundY:lo,windowVariants:Mc,TERRAIN_PROFILE:ya,setPainterly:z2,setLiveLight:_2,VISIBLE_SUN:xl,BUILD:Nn})}var j5=document.getElementById("fps"),df=0,hf=performance.now(),pi=performance.now(),xs=0,il=0,ys=Ia;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{pi=performance.now()},{passive:!0});var n2=0,mf=performance.now(),pf=new j;function L2(){if(!Ke.door||Ke.state==="ready"||Ke.pending||$e.has("nohouse"))return;Oe.getWorldDirection(pf);let e=!1;for(let t of Ke.doors){let n=t.x-Oe.position.x,o=t.z-Oe.position.z,a=Math.hypot(n,o);a>30||Math.abs(Oe.position.y-t.y)>3||(Ke.state==="idle"&&a<20&&Ke.prefetch(),a<4.5&&n*pf.x+o*pf.z>.35*a&&(e=!0))}Ke.byDoor=e,e?qr().show(Ke.state==="failed"?"try again":DA.in,()=>{In.on||y2("fly"),bn.releaseMovement(),Ke.pending=!0,qr().show("0%",null),Ke.state==="failed"&&(Ke.state="idle"),Ke.load()}):qr().hide()}var cl=o1(Je.getContext()),r2={position:new j,rotation:new eo,projection:new tt,w:0,h:0,remember(){this.position.copy(Oe.position),this.rotation.copy(Oe.quaternion),this.projection.copy(Oe.projectionMatrix),this.w=Je.domElement.width,this.h=Je.domElement.height},unchanged(){return this.w===Je.domElement.width&&this.h===Je.domElement.height&&this.position.distanceToSquared(Oe.position)<1e-8&&1-Math.abs(this.rotation.dot(Oe.quaternion))<1e-10&&this.projection.equals(Oe.projectionMatrix)}};Je.setAnimationLoop(e=>{if(!je.ready)return;let t=cl.ready(),n=performance.now(),o=Ke.pending&&Ke.state==="loading";if(o&&(qr().show(Math.min(99,Math.round(100*Ke.progress))+"%",null),(!t||!Bn.resizePending)&&r2.unchanged()&&(cl.slow||Ke.view?.covered(Oe)))){il=xs=0,mf=n;return}bn.active()&&(pi=n);let a=!(so&&so.busy)&&n-pi>(ys?2e4:2e3),i=ut.dragFps!==!1&&n-pi<400,l=a&&window.HOUSE_WALK?.cat?.inAction()?ys?1e3/30:1e3/60:ys?1e3/20:1e3/30,h=o?1e3/12:a?l:ys&&!i?1e3/30:0;if(ht&&(window.__rest={idle:a,minInterval:h,sinceInput:Math.round(n-pi),touch:ys}),e>0||(e=n),h||(xs=0),h){if(e<xs-4)return;xs=e-xs>h?e+h:xs+h}let u=performance.now(),A=il?e-il:u-mf;il=e;let f=A/1e3,c=Math.min(f,a?1/15:1/30),m=Math.min(f,.1);En.on&&En.readyAt&&u-En.readyAt>3e3&&!a&&!o&&Bn.tierStep(A,u,ys?40:20),En.readyAt&&D2.frame(A),mf=u,wo.on&&(n2+=c,Is.step(c),wn.step(c),kt.step(c),Et.step(c)),wo.t.value=n2,hr.update(m),ws.update(m),Ff.update(m),ml.update(m),t&&F2(),so&&so.busy?so.tick(m):(In.on?b2(m):B2(m),L2(),Ba.tick(m)),_f.update(Oe.position,u/1e3),u-hf>=500&&(j5.textContent=`${Math.round(df*1e3/(u-hf))} fps \xB7 wind ${Is.U.toFixed(1)} m/s`,df=0,hf=u),!In.on&&!(so&&so.busy)&&(kf.update(),E2(null)),so&&so.near(Oe.position),t&&(df++,Wf(e),Ke.state==="loading"||Ke.state==="idle"&&Ke.byDoor?(r2.remember(),cl.submitted()):cl.clear())});var ll=!0,a2=-1,s2=0,Sf=0;function F2(){Bn.resizeForFrame()&&(Oe.aspect=innerWidth/innerHeight,In.fov0=v2(Oe.aspect),so?.busy||(Oe.fov=In.fov0),x2())}function Wf(e=performance.now()){Bn.resizePending&&F2(),window.HOUSE_WALK?.cat?.advance(e),Bs&&ut.treePrune!==Bs.mode&&Bs.apply(ut.treePrune),Sf++;let t=.5*Je.domElement.height*Math.abs(Oe.projectionMatrix.elements[5]),n=vn.update(Math.hypot(Oe.position.x-kt.cx,Oe.position.z-kt.cz),t);if(vn.main(),qe){Al.update(Oe);let l=ur.update(Oe),h=performance.now();(ut.shadowHold&&ut.shadowEveryFrame!==!0?l||Math.abs(n-a2)>.05||h-s2>4e3:ut.shadowEveryFrame!==!1||(Sf&1)===1)&&(ll=!0,a2=n,s2=h),Je.shadowMap.autoUpdate=!1,Je.shadowMap.needsUpdate=ll,ll=!1}pa.update(Oe)&&(ll=!0),ut.eyeLevel!==!1&&(bf||ul)?.eye(Oe,t,ut.eyePx),Ef.update(Oe),fl.update(Oe);for(let l of gi)l.update(Oe);xi&&xi.updateCamera(Oe,_r.level,so?.busy,so&&$t.SEAT),K5(),Y5(),hh(wo.t.value),gl.value=ut.lodOff?0:1,ut.mirrorKeep!==void 0&&(Pf.value=ut.mirrorKeep),Fl(Oe,1,gl.value>=.5,ut.lodRangeOff),Gf.update(Oe);let o=window.HOUSE_WALK,a=(o?o.byClosedWall:Ke.byDoor)&&ut.doorView!==!1&&Ke.view,i=ut.roomView!==!1&&o?.windows,s=so?.seated&&!qe&&Je.shadowMap.autoUpdate&&ut.bankShadows!==!1&&xp(Oe,Ft.value,kt);try{if(s)for(let h of Cf)h.castShadow&&(uf.push(h),h.castShadow=!1);let l=ut.sightLines===!1?null:yf;a&&a.begin(Oe,Pn,an,gi,l),i&&i.begin(Oe,o.doors,Je.shadowMap,on,Pn,an,gi,ut.roomInMirror?null:gn,ut.roomRanges!==!1,l,Ke.view,ut.storeys!==!1?o.storeys:null),T2?nn.render(Ye,Oe,ut):Je.render(Ye,Oe)}finally{for(;uf.length;)uf.pop().castShadow=!0;C5(),i&&i.end(),a&&a.end()}}window.RENDER_ONCE=Wf;ht&&(window.BODIES=ko);window.STEP=e=>{In.on?b2(e):B2(e),L2()};window.HOUSE=Ke;i2();
