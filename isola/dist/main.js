import{$ as Ll,A as _a,B as La,C as rn,D as Dl,E as zl,F as Hi,G as PA,H as GA,I as Ni,J as WA,K as UA,L as OA,M as _l,N as qA,O as VA,P as Pi,S as KA,X as YA,Z as jA,a as Kn,aa as JA,b as xt,ba as XA,c as TA,ca as $A,d as qr,da as ZA,fa as Fa,g as xe,ga as Fl,h as It,ha as Gi,i as Vr,ia as Hl,j as DA,ja as e1,ka as t1,l as Co,la as Wi,ma as o1,n as Yo,na as Ui,o as Ao,p as Mn,t as _i,u as Qn,v as zA,w as Li,x as _A,y as LA,z as Er}from"./chunk-SNDXCPCD.js";import{a as Fi,b as kl,c as FA,d as Tl,e as HA,f as NA}from"./chunk-HOPYS33Z.js";import{$ as AA,A as To,Ab as zi,B as ka,Ba as pA,Bb as Vn,C as vr,Ca as zt,Cb as MA,D as Zf,Da as Qi,E as eA,Ea as Ri,F as tA,Fa as po,Fb as QA,G as oA,Ga as Do,H as nA,Hb as RA,I as rA,Ia as gA,J as aA,Ja as ki,K as sA,Ka as Or,Kb as Ql,L as Il,La as Ot,Lb as kA,M as iA,Ma as vA,Mb as Rl,Na as xA,Nb as Je,Oa as Da,Pa as yA,Qa as qn,S as Ur,T as xr,U as mo,Ua as Ko,V as cA,W as lA,X as fA,Ya as wA,Z as Si,Za as EA,_ as Cl,a as Pr,aa as Rt,b as Gr,ba as Fe,bb as bA,c as Of,ca as yr,cb as Sl,d as qf,db as BA,eb as IA,f as Bl,fa as vt,fb as Ti,g as ct,ga as wr,gb as CA,h as Vf,ha as uA,i as Kf,ia as eo,ib as Di,j as Yf,ja as j,jb as jt,k as jf,ka as pt,kb as Ml,l as Jf,la as Ut,m as Xf,ma as Mi,n as Rs,na as tt,o as Un,ob as za,pa as Ta,q as On,qa as lt,sa as ft,t as Wt,ta as dA,ua as Ne,v as Ci,va as hA,w as fo,wa as mA,x as $f,xa as De,y as Wr,ya as ot,z as nn,za as Ie,zb as SA}from"./chunk-URGGDP5H.js";import"./chunk-WOT6VMZA.js";function n1(e,t,n=!0){let o=e.geometry,a=o.attributes._flower_root,i=o.index;if(!a||!i)return null;let s=[],l=[],h=new Map,u=o.attributes.position,A=new j;for(let w=0;w<i.count;w+=3){let b=i.getX(w),v=Math.floor(a.getX(b)/12)*128+Math.floor(a.getZ(b)/12),E=h.get(v);E||(E={box:new pt,indices:[],ordinal:[],far:[],starts:[]},h.set(v,E));let B=t?.get(b);if(B){for(let r=0;r<B.length;r+=3)l.push(w),E.starts.push(w);E.far.push(...B),s.push(...B)}E.ordinal.push(w);for(let r=w;r<w+3;r++){let x=i.getX(r);E.box.expandByPoint(A.fromBufferAttribute(u,x)),E.indices.push(x)}}if(h.size<2)return null;let f=s.length?Uint32Array.from(l):null;f&&o.setIndex(new Ne(new i.array.constructor(s),1));let c=e.matrixWorld.getMaxScaleOnAxis(),m=[];for(let[w,b]of h){let v=new ot;for(let[I,S]of Object.entries(o.attributes))v.setAttribute(I,S);let E=b.indices.length,B=new i.array.constructor(E+b.far.length);B.set(b.indices),B.set(b.far,E),v.setIndex(new Ne(B,1)),v.setDrawRange(0,E),v.boundingBox=b.box,v.boundingSphere=b.box.getBoundingSphere(new Ut);let r=b.box.clone().applyMatrix4(e.matrixWorld).getSize(A);v.boundingSphere.radius=(r.length()*.5+.52)/c;let x=new Ie(v,e.material);x.name=e.name+"_field_"+w,x.position.copy(e.position),x.quaternion.copy(e.quaternion),x.scale.copy(e.scale),x.updateMatrix(),x.matrixAutoUpdate=!1,x.customDepthMaterial=e.customDepthMaterial,x.castShadow=e.castShadow,x.receiveShadow=e.receiveShadow,x.renderOrder=e.renderOrder,x.userData=e.userData,e.parent.add(x);let y=b.box.clone().applyMatrix4(e.matrixWorld);m.push({mesh:x,ordinal:Uint32Array.from(b.ordinal),offset:E,region:y,far:b.starts.length?Uint32Array.from(b.starts):null,small:!1})}o.boundingSphere||o.computeBoundingSphere();let d=o.boundingSphere.clone().applyMatrix4(e.matrixWorld);function g(w,b){let v=0,E=w.length;for(;v<E;){let B=v+E>>>1;w[B]<b?v=B+1:E=B}return v*3}function p(w){let b=n?o.drawRange.count:1/0,v=w.position.distanceTo(d.center)>d.radius+21;e.visible=v,v&&f&&o.setDrawRange(0,g(f,b));for(let E of m){let{mesh:B,ordinal:r,offset:x,region:y,far:I}=E;if(v){E.small=!!I,B.visible=!1;continue}E.small=I&&y.distanceToPoint(w.position)>(n?E.small?10:13:E.small?15:19);let S=g(E.small?I:r,b);B.geometry.setDrawRange(E.small?x:0,S),B.visible=S!==0}}return{meshes:m.map(w=>w.mesh),update:p}}var ks=2*Math.PI,{sin:an,cos:Ha}=Math,Kr=e=>e-Math.floor(e),Na=e=>Math.min(1,Math.max(0,e));function G2(e){let t=atob(e),n=new Uint8Array(t.length);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);let o=new Float32Array(n.buffer),a=[];for(let i=0;i<o.length;i+=8)a.push({x:o[i],y:o[i+1],z:o[i+2],n:o[i+3],dx:o[i+4],h:o[i+5],dz:o[i+6],yellow:o[i+7]<0?void 0:o[i+7]>0});return a}async function r1(e,t){let n=e.geometry;if(!n.userData.plants)return!1;let o=new Map,a=G2(n.userData.plants),i=new j,s=e.matrixWorld.clone().invert(),l=a.length*86,h=new Float32Array(l*3),u=new Float32Array(l*3),A=new Uint16Array(l*2),f=new Uint16Array(l),c=new Uint8Array(l),m=new Uint8Array(l),d=new Uint8Array(l),g=new Uint32Array(a.length*3*80),p=0,w=0,b=0;function v(B,r,x){g[w++]=B,g[w++]=r,g[w++]=x}for(let B of a){let te=function(ne,ve,Ae,Qe,K,fe,be,Te){let Re=p++;return i.set(ne,ve,Ae).applyMatrix4(s),h[Re*3]=i.x,h[Re*3+1]=i.y,h[Re*3+2]=i.z,u[Re*3]=r,u[Re*3+1]=x,u[Re*3+2]=y,A[2*Re]=Math.round(65535*Na(fe)),A[2*Re+1]=Math.round(65535*Na(be)),f[Re]=Math.round(65535*Na(Qe)),c[Re]=K,d[Re]=F,m[Re]=Math.round(255*Na(Te/1.5)),Re},$=function(ne,ve,Ae,Qe,K){let fe=te(ne,ve,Ae,Qe,0,0,K,.74);te(ne,ve,Ae,Qe,0,1,K,1.08),Z>=0&&(v(Z,Z+1,fe),v(fe,Z+1,fe+1)),(K===0||K===.61||K===.95||K===1)&&oe.push(fe),Z=fe},ge=function(ne,ve,Ae,Qe,K,fe,be,Te){let Re=Ha(ne),nt=an(ne),We=ve*Re-Ae*nt,et=ve*nt+Ae*Re,de=We*he+Qe*ue;return te(V+W*(M*de-k*et),O+W*(Qe*he-We*ue),Y+W*(k*de+M*et),1,K,fe,be,Te)};b&&!(b%32)&&await t(),b++;let{x:r,y:x,z:y}=B,I=Kr(an(21.92*r+43.17*y)*31415.926),S=Kr(I*23.47),Q=Kr(I*137.16),T=Kr(I*317.13)*ks,M=Ha(T),k=an(T),C=an(1.13*r+.62*y)*an(.84*y-.45*r),R=I<.1+.15*Math.max(0,C)?3:I>.96+.1*Math.min(0,C)?4:B.yellow??S>.5?2:1,_=R===4,L=R===2,H=R===3,D=B.n&&B.h/B.n>.13&&B.h/B.n<.65,G=(D?B.h/B.n:.32+.1*S)*(.96+.28*(Q-.42)+.068*C+(_?.19:L?-.04:H?-.08:0)),W=(.046+.018*S)*Na(G*3.8+.14)*(_?.66:H?.77:L?.87:1),F=Math.round(255*Na(G*2.45)),N=D?Math.min(.76,.57*G/Math.max(.001,Math.hypot(B.dx,B.dz)/B.n)):0,P=D?B.dx*N/B.n:.07*M,U=D?B.dz*N/B.n:.07*k,q=(_?.07:.022)+.012*S,V=r+P+M*q,O=x+G,Y=y+U+k*q,ee=p,ae=[],oe=[];o.set(ee,ae);let Z=-1;for(let ne of[0,.32,.61,.82]){let ve=ne*ne,Ae=ne*(1.16-.16*ne),Qe=_?.028*ve:q*ve,K=r+P*Ae+M*Qe,fe=x+ne*G,be=y+U*Ae+k*Qe;if($(K,fe,be,ve,ne),ne===0||ne>.7)continue;let Te=T+(ne<.5?2.56:-.42)+Q*.8,Re=Ha(Te),nt=an(Te),We=(ne<.5?.096:.072)*(.71+.49*S),et=(mt,dt,Pt,At)=>te(K+(Re*mt-nt*dt)*We,fe+Pt*We,be+(nt*mt+Re*dt)*We,ve,6,.5+dt*1.98,mt,At),de=et(0,0,0,.67),Pe=et(.51,-.24,.37,.87),Ge=et(.52,0,.31,1.18),rt=et(.55,.22,.4,.74),qe=et(1,0,.73+Q*.19,1.21);ae.push(de,Pe,qe,de,qe,rt),v(de,Pe,Ge),v(de,Ge,rt),v(Pe,qe,Ge),v(Ge,qe,rt)}_&&($(V-.073*M,O+.002,Y-.073*k,.86,.91),$(V-.046*M,O+.026,Y-.046*k,.96,.95),$(V-.022*M,O+.014,Y-.022*k,.995,.98)),$(V,O,Y,1,1);for(let ne=1;ne<oe.length;ne++){let ve=oe[ne-1],Ae=oe[ne];ae.push(ve,ve+1,Ae,Ae,ve+1,Ae+1)}let me=_?1.85+.28*S:.108+.5*Kr(I*52.1),he=Ha(me),ue=an(me),le=ge(0,0,0,-.145,7,.5,0,.68),Me=p;for(let ne=0;ne<5;ne++)ge(ne*ks/5,.306,0,.066,7,ne/4,1,.89+.19*an(ne*3+T));for(let ne=0;ne<5;ne++)v(le,Me+ne,Me+(ne+1)%5);let ze=_||L||H?5:8,ke=_?1.25:L?.71:H?.28:.31+.12*Q,se=ge(0,0,0,0,R,.5,0,.73),pe=[];for(let ne=0;ne<ze;ne++){let ve=I*ks+ks*ne/ze,Ae=.91+.167*Kr(I*27+9.13*ne),Qe=(H?.335:_?.548:L?.5:.271)*Ae,K=ke*(.77+.47*Kr(ne*4.31+17*I)),fe=.99+.161*Ha(ve+T-.45)+.103*an(ne*71.3+I),be=(Pe,Ge,rt,qe)=>ge(ve,Pe*Ae,Ge*Qe,rt,R,.5+.5*Ge,Pe,qe*fe),Te=be(.43,-.89,.39*K,.85),Re=be(.45,.91,.42*K,.98),nt=be(.748,-1,.8*K+.09,1.12),We=be(.787,.98,.82*K+.073,.96),et=be(.96,-.491,K+.032,1.18),de=be(1,.4,.906*K,1.02);if(pe.push(nt,de),L||_){let Pe=be(.591,0,.34*K,.81);v(se,Te,Pe),v(se,Pe,Re),v(Te,nt,Pe),v(nt,et,Pe),v(Pe,et,de),v(Pe,de,We),v(Pe,We,Re)}else v(se,Te,Re),v(Te,nt,et),v(Te,et,Re),v(Re,et,de),v(Re,de,We)}for(let ne=0;ne<pe.length;ne++)ae.push(se,pe[ne],pe[(ne+1)%pe.length]);let re=ge(0,0,0,0,5,.5,.5,.48),ie=ge(0,0,0,_?.53:L?.302:.244,5,.5,.5,1.19),Ce=p,Se=_?5:L?6:8,Be=_?.107:L?.163:.193+.022*S,_e=_?.344:L?.192:.122;for(let ne=0;ne<Se;ne++){let ve=ks*ne/Se;ge(ve,Be,0,_e+.025*(ne%2),5,.5+.5*Ha(ve),.5+.5*an(ve),.89+.137*an(ve))}for(let ne=0;ne<Se;ne++){let ve=Ce+ne,Ae=Ce+(ne+1)%Se;v(ie,ve,Ae),v(re,Ae,ve)}}if(p>l||w>g.length)throw Error("Flower field exceeded its bounds");let E=(B,r,x,y=!1)=>n.setAttribute(B,new Ne(r.subarray(0,p*x),x,y));return E("position",h,3),E("_flower_root",u,3),E("uv",A,2,!0),E("_flower_flex",f,1,!0),E("flowerForm",c,1),E("flowerWind",d,1,!0),E("flowerTone",m,1,!0),n.deleteAttribute("normal"),n.setIndex(new Ne(p<=65535?Uint16Array.from(g.subarray(0,w)):g.subarray(0,w),1)),n.computeBoundingBox(),n.computeBoundingSphere(),o}var a1=`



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
`;var W2=.35,U2=.7,Ts={top:7.75,fall:.812,ridge:-3.52};function O2(e=0){let t=W2+e,[n,o]=xt.x,[a,i]=xt.z,s=Math.SQRT1_2,l=Math.hypot(1,Ts.fall),h=[[1,0,0,o-t],[-1,0,0,-n-t],[0,0,1,i-t],[0,0,-1,-a-t],[0,-1,0,-.05]];for(let u of[1,-1])for(let A of[1,-1]){let f=u>0?o-t:n+t,c=A>0?i-t:a+t;h.push([u*s,0,A*s,s*(u*f+A*c-U2)])}for(let u of[1,-1])h.push([0,1/l,u*Ts.fall/l,(Ts.top-1.3*e+u*Ts.fall*Ts.ridge)/l]);return h}var q2=.55;function Ds(e,t=0){let n=t?null:Ds(e,q2),o=new yr().setFromMatrix4(e),a=new j().setFromMatrixPosition(e),i=new j,s=O2(t).map(([w,b,v,E])=>(i.set(w,b,v).applyMatrix3(o),[i.x,i.y,i.z,E+i.dot(a)])),l=s.length,h=new Float64Array(l),u=Float64Array.from(s.flat()),A=e.clone().invert(),f=0,c=0,m=0;function d(w){if(i.copy(w).applyMatrix4(A),i.x>xt.x[0]-.1&&i.x<xt.x[1]+.1&&i.z>xt.z[0]-.1&&i.z<xt.z[1]+.1)return!1;n?.from(w),f=w.x,c=w.y,m=w.z;for(let b=0;b<l;b++)h[b]=s[b][0]*f+s[b][1]*c+s[b][2]*m-s[b][3];return!0}function g(w,b,v){let E=0,B=1;for(let r=0,x=0;r<l;r++,x+=4){let y=h[r],I=u[x]*w+u[x+1]*b+u[x+2]*v-u[x+3];if(y>0){if(I>=0)return!1;let S=y/(y-I);S>E&&(E=S)}else if(I>0){let S=y/(y-I);S<B&&(B=S)}if(E>=B)return!1}return!0}function p({min:w,max:b}){if(!g((w.x+b.x)/2,(w.y+b.y)/2,(w.z+b.z)/2))return!1;for(let v=0;v<8;v++)if(!g(v&1?b.x:w.x,v&2?b.y:w.y,v&4?b.z:w.z))return!1;return!0}return{from:d,hides:p,through:g,solid:!0,self:n}}var{cos:Oi,sin:Pa,abs:s1,PI:V2}=Math,Yn=-1.921;function i1(e,t,n){function l(A,f,c,m,d,g,p=.004){let w=xe(...A),b=xe(...f).sub(w),v=b.length();b.normalize();let E=(s1(b.y)>.92?xe(0,0,1):xe(0,1,0)).cross(b).normalize(),B=b.clone().cross(E),r=c/2,x=m/2,y=p,I=[[-r,-x+y],[-r+y,-x],[r-y,-x],[r,-x+y],[r,x-y],[r-y,x],[-r+y,x],[-r,x-y]],S=Pa(8*g)*.246,Q=Oi(7*g)*.726,T=(k,C)=>{let[R,_]=I[C%8],L=w.clone().addScaledVector(b,v*k).addScaledVector(E,R).addScaledVector(B,_),H=L.z<.798?.63:1,D=.53+.29*(1+_/x)+.18*s1(R)/r+.06*Oi(g);return t(L,d,H*D,v*(k-.5)+S,Q+.73*_+.64*R,-42,g)},M=e.mark().vertex;for(let k=0;k<8;k++)T(0,k),T(1,k);for(let k=0;k<8;k++){let C=M+k*2,R=M+(k+1)%8*2;e.face(C,R,C+1,R+1,!1),k>0&&k<7&&(e.face(M,R,C,void 0,!1),e.face(M+1,C+1,R+1,void 0,!1))}for(let k=0;k<16;k+=4){let C=M+k,R=M+(k+4)%16;e.farFace(C,R,C+1,R+1)}e.farFace(M,M+12,M+4,M+8),e.farFace(M+1,M+5,M+13,M+9)}function h(A,f,c,m){e.grid(3,8,(d,g)=>{let p=It*d,w=m*(1-.93*g*g*g),b=xe(A+w*Oi(p),f+w*Pa(p),c+m*(1.71*g-1.56*g*g)-.001);t(b,g===1?5650464:g>0?13215074:5390387,.95+.31*Pa(p))},!1)}let u=Yn;for(let A of[-1,1]){let f=u+A*.322;l([f,.239,.746],[f,.436,.746],.049,.093,6571570,2),l([f,.386,.738],[f,.386,1.062],.062,.034,7557691,5),l([f,.267,.77],[f,.379,.997],.041,.036,7557691,6),h(f,.252,.793,.007)}l([u-.482,.413,.888],[u+.482,.413,.888],.328,.028,7557691,4),l([u-.478,.504,.769],[u+.478,.504,.769],.031,.153,6571570,1);for(let A of[-1,1]){let f=u+A*.474;l([f,.497,.747],[f,.497,1.023],.036,.177,8476727,A+4),l([f,.59,.74],[f,.59,1.028],.058,.03,9727815,A+7)}l([u-.492,.459,1.038],[u+.492,.459,1.038],.038,.084,8476727,3),l([u-.492,.544,1.038],[u+.492,.544,1.038],.038,.084,8476727,6),l([u-.5,.421,1.042],[u+.5,.421,1.042],.049,.021,6767919,8),l([u-.512,.59,1.043],[u+.512,.59,1.043],.058,.03,9727815,7);for(let A of[-1,1])for(let f of[.461,.536])h(u+A*.466,f,1.057,.006);e.grid(5,21,(A,f)=>{let c=.562+.008*Pa(V2*f)+.004*Pa(27*A+4*f)+.003*Oi(28*f+A),m=xe(u+(A-.5)*.932,c,1.026-.247*f);t(m,n(4732704,6309936,f),.64+.18*Pa(13*A+6*f),2*A-1,f,-85,0)},[3,2])}var{cos:st,sin:Ue,abs:qi,PI:go}=Math,K2=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],Nl=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],Y2=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function Ga(e,t,n,o){return a=>{let i=1-a;return e.clone().multiplyScalar(i*i*i).addScaledVector(t,3*i*i*a).addScaledVector(n,3*i*a*a).addScaledVector(o,a*a*a)}}function c1(e,t=[]){let n=[],o=new lt,a=new lt,i=[{vertex:0,near:0,far:0}],s=(v,E,B)=>o.set(v).lerp(a.set(E),B),l=xe(0,0,0),h=0,u=0;function A(v,E,B=1,r=0,x=0,y=0,I=0){let S=e.point(l.set(v.x+h,v.y-u,v.z),E,B);return n.push(Math.round(127*r),Math.round(127*x),y,Math.round(125*Ue(I*19.3))),S}function f(v,E,B,r,x){let y,I,S;e.grid(r,4,(Q,T,M)=>{if(!M){y=v(T);let _=v(T+.001).sub(v(T-.001)).normalize();I=_.clone().cross(xe(1,0,.47)).normalize(),S=_.cross(I)}let k=It*Q,C=E+(B-E)*T,R=y.clone().addScaledVector(I,C*st(k)).addScaledVector(S,C*Ue(k));A(R,s(4608817,9349972,T),.86+.26*st(k+.5),2*Q-1,T,0,x)},[1,r>7?4:3])}function c(v,E,B,r,x,y,I=!1){let S=st(E),Q=Ue(E),T=.59*Ue(y*7),M=Ue(y*3.4)>.26,k=I?M?5276754:9675598:M?7379288:10990417,C=I?4:B>.105?7:5,R=I?2:4;e.grid(C,R,(_,L)=>{let H=2*_-1,D=qi(H),z=Ue(go*(.005+.99*L)),G=.96+.046*Ue(L*27+y)+.043*Ue(L*35+H),W=I?1+.13*Ue(11*L+y)+.086*st(7*L):1,F=r*W*z**(I?.62:.86)*(.54+.97*L)*H*G,N=L*B,P=.218*B*Ue(y*4)*L*L,U=T+.53*Ue(y*6+.7)*L+.128*Ue(7*L+y),q=F*st(U)+P,V=x*L+B*(.26*Ue(L*go*.97)-.095*L*L)+F*Ue(U)+r*z*(.163*D+.132*Ue(L*8+y)*H),O=v.clone().add(xe(S*N-Q*q,V,Q*N+S*q));O.z=Math.max(.818,O.z);let Y=M?1129520:1327920,te=(.192+.73*L)*(.93+.15*Ue(y)),ee=.61+.28*L+.23*st(E),ae=(I?.98:1.06)*ee*(1-.22*H+.14*D+.09*Ue(L*7+y))*(.58+.51*Math.min(1,Math.max(0,(O.y-.54)*6.9)));A(O,s(Y,k,te),ae,H,L,42,y)},[R,Math.ceil(C/2)])}function m(v,E,B){let[r,x,y,I,S,Q,T,M,k,C]=v,R=C>1,_=xe(Yn+r,x,y),L=xe(I,S,Q).normalize(),H=xe(0,1,0).cross(L).normalize(),D=L.clone().cross(H),z=O=>H.clone().multiplyScalar(st(O)).addScaledVector(D,Ue(O)),G=(O,Y,te)=>_.clone().addScaledVector(L,T*Y).addScaledVector(z(O),T*te),W=B*3.81,F=E.clone().lerp(_,.43).add(xe(.03*Ue(B),.024,-.019*st(B*4))),N=Ga(E,F,G(0,-1.06,0),_);f(N,.0039,.0027,8,B);let P=Math.atan2(y-E.z,Yn+r-E.x);for(let O=0;O<(R?1:3);O++){let Y=.229+O*.176+.026*Ue(B),te=.096+.021*st(B*7+O)-.017*O,ee=P+(O%2?1:-1)*(1.14+.45*st(B+O));c(N(Y),ee,te,te*(.298-.022*O),.034-.005*O+.022*st(B*6+O),B+2.16*O)}for(let O=0;O<5;O++){let Y=W+O*It/5,te=z(Y-go/2);e.grid(4,2,(ee,ae)=>{let oe=2*ee-1,Z=-.195+.255*ae+(R?.56*ae*ae:-.082*ae*ae),$=.036+(R?.388:.516)*Ue(ae*1.78),me=G(Y,Z,$).addScaledVector(te,T*.15*oe*(.04+Ue(ae*go)));A(me,s(3167288,9083457,ae),ee===.5?1.14:.81,oe,ae,0,Y)},!1)}let[U,q,V]=K2[M];for(let O=0;O<k;O++){let Y=W+2.49*O,te=W+O*It/k+.078*st(Y*6),ee=z(te-go/2),ae=z(te),oe=.973+.064*st(Y*3),Z=(R?.317:Ue(go/k)*.99)*(.94+.14*Ue(Y*7)),$=C+.11*Ue(Y*4)+.103*(O%2),me=.129*st(Y*5);e.grid(R?4:8,R?4:8,(he,ue)=>{let ge=2*he-1,le=qi(ge),Me=ge*ge,ze=Z*(.049+Ue(go*(.009+.958*ue))**.59)*(.61+.798*ue),ke=ue*ue*ue,se=.045*(1-le)**3,pe=.021*st(ge*6+Y)+.011*Ue(ge*14+Y*4)-se,re=.038+oe*ue+ke*(pe-.044*Me),ie=.012+ue*(.14+$*ue)+ke*(me+.063*Ue(ge*6+Y)-.19)+Me*ze*(.33+.14*st(Y))+.119*ze*ge*(Ue(Y*8)+.61)+.011*ue*Ue(9*ge+Y*3);R&&(re=.032+.38*Ue(2.55*ue),ie=.012+ue*1.04-.079*ke*Me);let Ce=_.clone().addScaledVector(ae,T*re).addScaledVector(ee,T*ze*ge).addScaledVector(L,T*ie),Se=ue<.5?s(U,q,Math.min(1,2.3*ue)):s(q,V,2*ue-1),Be=(.86+.052*ue+.081*st(te))*(.96+.129*ge+.087*st(2*go*ge+Y)*ue-.172*le**4);A(Ce,Se,Be,ge,ue,85,Y)},R?[2,2]:[4,3])}if(R){e.grid(3,8,(O,Y)=>{let te=G(O*It,.788+.279*Y,.245*st(go*.5*Y));A(te,s(U,q,Y),.69+.26*Y)},[2,3]);return}e.grid(4,12,(O,Y)=>{let te=O*It,ee=G(te,.026+.172*Ue(go*.5*Y),.186*st(go*.5*Y));A(ee,s(9782044,M===0?16761134:16230950,Y),.76+.42*Y+.12*Ue(te),2*O-1,Y,127,W)},[3,2]);for(let O=0;O<15;O++){let Y=W+O*It/15+.066*Ue(O*7),te=.029+.008*st(Y*8),ee=G(Y,.145+.044*Ue(Y*7),.234+.035*st(Y*7+W)),ae=G(Y,.032,.14),oe=z(Y-go/2),Z=ee.clone().addScaledVector(L,T*.034),$=ee.clone().addScaledVector(L,-T*.034),me=A(ae.clone().addScaledVector(oe,-T*.013),11883814),he=A(ae.clone().addScaledVector(oe,T*.013),11883814),ue=A(ee.clone().addScaledVector(oe,-T*.013),16766055),ge=A(ee.clone().addScaledVector(oe,T*.013),16766055);e.face(me,he,ue,ge,!1);let le=A(Z,16772225,1.34),Me=A($,12938258),ze=O%3===1?16759848:16765510;for(let ke=0;ke<4;ke++)A(ee.clone().addScaledVector(z(Y+ke*go/2),te*T),ze,.98+.14*Ue(Y+ke));for(let ke=0;ke<4;ke++){let se=Me+1+ke,pe=Me+1+(ke+1)%4;e.face(se,pe,le,void 0,!1),e.face(pe,se,Me,void 0,!1)}}}function d(v,E,B){let[r,x,y]=E,I=Math.atan2(y,r),S=xe(v.x+r,x,v.z+y),Q=Ga(v,v.clone().add(xe(.065*r,.104,.017)),S.clone().add(xe(-.36*r,.027,-.26*y)),S);f(Q,.004,.0021,5,B);for(let T=0;T<6;T++){let M=T*2.4+B,k=T>>1,C=.387+.227*k+.037*(T%2),R=.113+.023*st(M)-.009*k,_=.052-.011*k+.038*Ue(4*M),L=I+(T%2?1:-1)*(.765+.481*st(M)+.26*k)+.298*Ue(B);c(Q(C),L,R,R*(.287+.059*st(3*M)),_,M)}c(S,I+.132*Ue(B),.097+.028*Ue(B*8),.03,.016+.027*st(B),B)}function g(v){for(let{x:B,z:r,seed:x,shoots:y,heads:I,buds:S}of v){i.push(e.mark());let Q=xe(Yn+B,.541,r),T=Ga(Q,xe(Q.x,.584,r+.011),xe(Q.x-.025*Ue(x),.617,r),xe(Q.x+.025*st(x),.655,r+.026));f(T,.0061,.0042,5,x);for(let M=0;M<y.length;M++){let k=x+M*.896,C=Q.clone().add(xe(.043*st(k*3),0,.048*Ue(k)));d(C,y[M],k)}for(let M=0;M<S.length;M++)m([...S[M],5,1.18],T(.46+M*.16),x+2.35+M);for(let M=0;M<I.length;M++)m(I[M],T(.52+.148*M),x+.91*M)}for(let B=0;B<8;B++){let r=B*2.48+(v===Nl?.9:1.8),x=xe(Yn-.397+.112*B,.548,.969+.019*Ue(r)),y=x.clone().add(xe(.026*st(r),.097+.025*Ue(r*23),.051)),I=Ga(x,x.clone().add(xe(0,.059,.01)),y.clone().add(xe(.021,0,-.03)),y);f(I,.0029,.0023,4,r);for(let S=0;S<5;S++){let Q=r+S*2.379;c(I(.641+.089*S),1.57+2.49*st(Q),.096+.022*Ue(Q),.032,.017+.013*st(Q*3),Q,!0)}}i.push(e.mark());let E=v===Nl?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[B,r,x,y]of E){let I=xe(Yn+B,.548,.951),S=xe(I.x+.332*x,.623,1.094),Q=Ga(I,I.clone().add(xe(.014,.151,.061)),S.clone().add(xe(-.005,.046,0)),S),T=xe(I.x+x,r,1.104+.021*st(y)),M=Ga(S,S.clone().add(xe(.017,.48*(r-.623),.021)),T.clone().add(xe(.035*Ue(y),.031,.013)),T);f(Q,.003,.0026,6,y),f(M,.0026,.0013,6,y);for(let C=0;C<3;C++){let R=y+2.4*C;c(Q(.31+.189*C),1.57+Ue(R),.094+.019*Ue(R),.033,.006+.026*st(R),R)}let k=Math.ceil((.66-r)*29);for(let C=0;C<=k;C++){let R=C/k,_=M(R),L=y+3.71*C,H=(.054+.014*st(L))*(1-.32*R),D=C===k?.21*Ue(L):(C%2?1:-1)*(.794+.35*Ue(L)),z=-.143+.63*st(L*3);e.grid(5,4,(G,W)=>{let F=2*G-1,N=F*.413*H*Ue(go*(.005+.99*W))**.66*(1.36-.767*W),P=H*W-.29*qi(N),U=xe(_.x+Ue(D)*P+st(D)*N,_.y-st(D)*P+Ue(D)*N,_.z+.28*H*Ue(go*W)+.24*qi(N)+z*N+.25*P),V=C>=k-2?10795347:st(L)>.49?7442767:6133577;A(U,s(1654311,V,.36+.63*W),.834-.197*F+.127*Ue(L*7),F,W,42,L)},[4,3])}}i1(e,A,s)}g(Nl),h=5.838-Yn,u=.043,g(Y2);let p=e.finish("Kitchen wildflowers"),w=p.geometry,b=new Int8Array(4*w.attributes.position.count);b.set(n,i[1].vertex*4);for(let v=0;v<t.length;v+=5)b.set([Math.round(127*t[v+1]),Math.round(127*Math.min(1,t[v+2])),t[v+3],Math.round(125*Ue(t[v+4]*19.3))],t[v]*4);return w.setAttribute("floret",new hA(b,4,!0)),j2(p,i,e.mark()),p}function j2(e,t,n){let o=e.geometry,a=o.attributes.position,i=xe(0,0,0),s=new tt,l=new po;for(let B=0;B<t.length;B++){let r=t[B],x=(t[B+1]??n).vertex;r.box=new pt;for(let y=r.vertex;y<x;y++)r.box.expandByPoint(i.fromBufferAttribute(a,y));r.box.expandByScalar(.195),r.wide=r.box.clone().expandByScalar(.15)}let h=null;e.onBeforeShadow=()=>{let B=e.userData.lod;B.near===o.index&&!o.drawRange.start&&o.drawRange.count===1/0&&(h=o.index,o.setIndex(B.far))},e.onAfterShadow=()=>{h&&o.setIndex(h),h=null};let{near:u,far:A}=e.userData.lod,f=t[1].near-t[1].far,c=new Ne(new u.array.constructor(A.count+f),1);c.array.set(u.array.subarray(0,t[1].near)),c.array.set(A.array.subarray(t[1].far),t[1].near);for(let B of[...t,n])B.mixed=B.far?B.far+f:0;let m=xe(Yn,.705,.924),d=xe(5.838,.662,.924),g=xe(0,0,0),p=!1,w=!1,b=null,v=xe(4.666,1.216,-8.097),E=(B,r)=>i.copy(B).applyMatrix4(e.matrixWorld).distanceToSquared(g)>r*r;e.onBeforeRender=(B,r,x)=>{if(o.drawRange.start||o.drawRange.count!==1/0||x.isArrayCamera||o.index!==u&&o.index!==A)return;let y=o.index===u?"near":"far";g.setFromMatrixPosition(x.matrixWorld),y==="near"&&E(m,6)&&E(d,6)&&(y=E(v,6)?"far":"mixed",o.setIndex(y==="far"?A:c),w=!0),s.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse).multiply(e.matrixWorld),l.setFromProjectionMatrix(s);let I=0,S=t.length;b||=Ds(new tt);let Q=b.from(i.copy(g).applyMatrix4(s.copy(e.matrixWorld).invert())),T=k=>!l.intersectsBox(k.box)||Q&&b.self.hides(k.wide);for(;I<S&&T(t[I]);)I++;for(;S>I+1&&T(t[S-1]);)S--;if(!I&&S===t.length)return;let M=(t[I]??n)[y];o.setDrawRange(M,(t[S]??n)[y]-M),p=!0},e.onAfterRender=()=>{w&&o.setIndex(u),w=!1,p&&o.setDrawRange(0,1/0),p=!1}}function l1(e){e.uniforms.uGardenBrush=Ao(),e.uniforms.uTimber=Co(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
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
    }`)}var{sin:He,cos:Ct,pow:f1,PI:br}=Math,zs={x:1.466,y:2.511,z:-8.026,pitch:.36};function u1([e,,t],n,o=null){let a=Vr({lod:!0}),i=[];[[-.19,2.44,1.52,.41,.23,-.56],[.78,2.17,1.22,.34,-.12,.44],[1.53,2.66,1.66,.43,.24,-.56],[2.44,2.04,1.27,.4,-.14,.55],[3.26,1.94,1.49,.34,.19,-.61],[4.13,2.55,1.63,.44,-.22,.48],[4.84,1.85,1.12,.29,.11,-.68],[5.43,2.21,1.3,.37,-.15,.5]].forEach(([h,u,A,f,c,m],d)=>{function g(v){let E=.135+u*v,B=c*(He(5*v)*v+.24*He(10*v));return xe(e+.156*(1-v)**5+E*Ct(h)-B*He(h),0,t+E*He(h)+B*Ct(h))}function p(v,E,B,r,x){a.grid(x?12:25,x?10:22,(y,I)=>{let S=2*y-1,Q=v(I),T=He(15*I+d*13)*He(br*I),M=He(12*y+.6*He(5*I+d)+d)*(1-S*S),k=S*B*(1.12-I*.8)*(1+.07*T);Q.x-=k*He(E),Q.z+=k*Ct(E);let C=f1(1-I,x?1.7:5.2),R=f1(Math.max(0,1-S*S),.92),_=r*(.8*C+.17*(1-I))+.04*T,L=R*(_+.098)*(1+.055*M)-.086-.19*I**3;Q.y=n(Q.x,Q.z)+L;let H=L<.084+.035*M+.041*T&&I>.29,D=.94+.084*M+.055*He(49*y+d+3*I)+.083*T,z=o?H?14014367:16775662:H?9602121:8807239;a.point(Q,z,D*(.72+.32*R+.043*S)),i.push(.02+.067*d+y*B*.59+.009*He(7*I+d),.05+.89*I-.017*M)})}p(g,h,f,A,!1);let w=g(.3+.047*He(17*d)),b=h+m;d%2===0&&p(v=>w.clone().add(xe(Ct(b)*1.29*v+c*He(7*v)*v,0,He(b)*1.29*v+.08*He(5*v))),b,.178,.287,!0)});let l=a.finish("Exposed tree roots");return o&&(l.geometry.setAttribute("uv",new De(i,2)),l.material.map=o),l}var J2=[.12,.42,.68,.88,.99,1,.86,.4],X2=[.1,.42,.74,.93,.97,.78,.46,.02];function d1(e,t,n,o,a,i,s,l,h,u=!1){let A=u?J2:X2,f=A.length-1;e.grid(f,4,(c,m,d,g)=>{let p=2*c-1,w=Math.abs(p),b=u?0:.05*He(m*23+h)+.04*He(m*37+p*2),v=A[g]*(1+b*w),E=m*m*m,B=u?m+E*(.05*w-.075*(1-w)**2+.02*He(p*7+h)):m-.03*w*m,r=u?(.52*p*p*v+m*m)*.64+E*(.1*He(p*4+h)-.16*w*w)+.06*He(h*3)*p:(.3*w*v+m*m)*.64+.1*w*He(m*15+h+p*2)*v,x=n.clone().addScaledVector(o,B).addScaledVector(a,p*v).addScaledVector(i,r);t(e.point(x,Vi(s,l,m),(u?.98+.05*p:1.04-.09*p-.05*w)*(.78+.3*m)),p,m,u?85:42,h)},[4,u?5:4])}var $2=new lt,Z2=new lt,Vi=(e,t,n)=>$2.set(e).lerp(Z2.set(t),Math.min(1,n*1.55)),A1=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function eg(e,t,n,o,a,i,s,l,h,u){e.grid(A1.length-1,2,(A,f,c,m)=>{let[d,g]=A1[m],p=2*A-1,w=c===1?Math.max(0,d):d,b=.2*He(br*Math.max(0,d))-.17*d*d,v=n.clone().addScaledVector(a,s*w).addScaledVector(o,s*g*p).addScaledVector(i,s*(b-.24*g*Math.abs(p)));t(e.point(v,Vi(l,h,.18+.62*g*Math.abs(p)+.3*Math.max(0,d)),(c===1?1.26:.88+.14*p)*(.86+.12*Ct(u*5))),p,Math.max(0,d),42,u)},[2,3])}function tg(e,t,n,o,a,i,s,l=5){let h=o.clone().normalize(),u=xe(0,1,0).cross(h).normalize(),A=h.clone().cross(u);for(let c=0;c<l;c++){let m=It*c/l+s,d=a*(l===5?.54:.31),g=u.clone().multiplyScalar(Ct(m)).addScaledVector(A,He(m)).multiplyScalar(a*(1+.13*He(c*13+s))),p=A.clone().multiplyScalar(Ct(m)*d).addScaledVector(u,-He(m)*d);d1(e,t,n,g,p,h.clone().multiplyScalar(a*(.39+.26*Ct(5*c+s))),...i,s+c*2.4,!0)}let f=(c,m,d)=>n.clone().addScaledVector(h,a*m).addScaledVector(u,a*d*Ct(c)).addScaledVector(A,a*d*He(c));e.grid(3,8,(c,m)=>{let d=c*It;t(e.point(f(d,.02+.17*He(br*.5*m),.19*Ct(br*.5*m)),Vi(10115614,15905340,m),.78+.36*m+.1*He(d)),2*c-1,m,127,s)},[2,3]);for(let c=0;c<11;c++){let m=c*It/11+s,d=.17+.05*He(c*7),g=.27+.04*Ct(c*5+s),p=e.point(f(m,d-.03,g-.045),14257954,.9),w=e.point(f(m-.13,d+.02,g),16764764,1),b=e.point(f(m+.13,d+.02,g),15773754,1),v=e.point(f(m,d+.05,g+.045),16770442,1.1);e.face(p,w,b,v,!1)}}function h1(){let e=Vr({lod:!0}),t=[],n=(s,l,h,u,A)=>t.push(s,l,h,u,A),o=[14268539,16773589],a=[12546915,15314325],i=1.09;e.grid(3,24,(s,l)=>{n(e.point(xe(3.71+1.91*s,i+.007*He(br*l)+.0035*He(41*s+4*l)+.003*Ct(29*l+23*s),-8.178+.332*l),Vi(4140828,5915949,l),.62+.17*He(31*s+6*l)),2*s-1,l,-85,0)},[3,3]);for(let[s,l,h,u,A]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let f=xe(s,1.137,-8.051+.034*He(u)),c=xe(s,i-.004,f.z);for(let m=0;m<18;m++){let d=u+m*2.4,g=.095+.07*(.5+.5*He(m*4+u)),p=xe(g*He(d)+h*.5,l*(.48+.48*Ct(m*3.7))+.055,g*Ct(d)-.042),w=f.clone().addScaledVector(p,.31);e.tube(c,w,.0038,.0024,6844732,4,!1);let b=.029+.012*(.5+.5*He(m*2.3+u));d1(e,n,w,p,xe(b*Ct(d),.012*He(m),-b*He(d)),xe(.002,-.105,-.029),m%3?4807993:4875079,m%3?9281112:9218677,d)}for(let m of A){let d=f.clone().add(xe(h*.36+.055*Ct(m),.141,-.06+.033*He(m))),g=d.clone().add(xe(.073*He(m)+h,l+.053*Ct(4*m),-.084+.063*Ct(m)));e.tube(c,d,.004,.003,7963731,5,!1),e.tube(d,g,.003,.002,9543773,5,!1),DA(e,d,m,.017,.054,.083,5598023,10200425,.019);let p=u===3||u===5||u===7||u===15;tg(e,n,g,xe(.72*He(m),.61+.44*He(3*m),-.87),.037+.011*Ct(7*m),p?a:o,m,p?5:8)}}for(let[s,l,h,u]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let A=c=>xe(s+h*c+.024*He(c*6+s*4),1.205+.035*He(br*Math.min(1,c*5))-l*c,-8.185-.095*Math.min(1,c*5)-.012*He(c*7+s*9)),f=A(0);e.tube(xe(s-.01,i-.004,-8.115),f,.0036,.0034,7039551,4,!1);for(let c=1;c<=u;c++){let m=c/u,d=A(m),g=c*2.4+s*31,p=c%2?1:-1;e.tube(f,d,.0034-.0016*m,.0032-.0018*m,7039551,4,!1);let w=(.066-.026*m)*(1+.16*He(g)),b=p*(.62+.34*He(g*1.7))*(1-.45*(c===u)),v=xe(Ct(b),-He(b),.16*He(g*2.3)).normalize(),E=xe(.25*p*Ct(g),.34+.16*He(g*3),-1).normalize(),B=E.clone().cross(v).normalize();B.y>0&&B.negate();let r=d.clone().addScaledVector(v,p*(.026-.012*m)).add(xe(0,.006,-.012-.006*He(g)));eg(e,n,r,v,B,E,w,m>.8?6586943:c%2?2902581:4088640,m>.8?11846760:c%2?6061385:9415004,g),f=d}}return c1(e,t)}function m1(){let e=Vr({lod:!0}),t=5260085,n=8743241;function o(A,f,c,m,d,g,p,w=0){let b=[];for(let E of[-1,1])for(let B of[-1,1])for(let r of[-1,1]){let x=B*d*.5,y=r*g*.5;b.push(xe(A+E*m*.5,f+x*Ct(w)-y*He(w),c+y*Ct(w)+x*He(w)))}function v(E,B,r,x,y){let I=e.point(b[E],p,y),S=e.point(b[B],p,y);e.face(I,S,e.point(b[r],p,y),e.point(b[x],p,y))}v(0,2,4,6,1),v(1,5,3,7,.68),v(0,1,2,3,.61),v(4,6,5,7,.84),v(2,3,6,7,1.23),v(0,4,1,5,.45)}let a=[8685940,8292471,8555900,7898229,8884603];for(let A of[4.6655,-1.6345])for(let f of[-1,1]){let c=A+f*.857,m=2.815+.011*He(6*c);for(let d=0;d<5;d++){let g=d*13+c,p=c+(d-2)*.099,w=m+.009*Ct(g*4),b=1.277+.012*He(g*7);o(p,w+b*.5,-7.854,.097,b,.061,a[(d+(f===1?2:0))%5]);for(let v=0;v<7;v++){let E=p+.043*He(7*v+g),B=w+(v%2?1.276:0),r=(v%2?-1:1)*(.062+.057*He(3*v+g)),x=-7.8856,y=e.point(xe(E-.008,B,x),11442037),I=e.point(xe(E+.006,B,x),11836280);e.face(y,I,e.point(xe(E+.003,B+r,x),9011560))}}for(let d of[.19,1.071]){let g=m+d;o(c,g,-7.901,.5,.079,.039,7633766),o(c,g+.038,-7.926,.5,.009,.009,10921346),o(c-f*.117,g,-7.926,.31,.028,.011,t),e.tube(xe(c-f*.267,g-.038,-7.92),xe(c-f*.267,g+.038,-7.92),.014,.014,t,7);for(let p of[0,.19])e.blob(c-f*p,g,-7.935,.01,.01,.005,10059869,0,4)}}let i=zs.x;for(let A of[-1,1]){let f=i+.643*A;o(f,2.33,-7.837,.063,.394,.081,6902584),o(f,2.449,-8.046,.058,.062,.47,8020550,-zs.pitch),o(f,2.321,-8.036,.064,.063,.428,n,.56)}for(let A=0;A<10;A++){let f=i+(A-4.5)*.165,c=.011*Ct(A*1.35)-.016*He(A*br/9);o(f,zs.y+c*.4,zs.z,.163,.044,.598+.016*He(A*3),[8744275,9599835,9008734][A%3],-zs.pitch)}o(i,2.373,-8.289,1.683,.079,.054,7757896),o(i,2.417,-8.302,1.695,.019,.058,10127725);let s=2.377,l=-8.098,h={x:s,z:l,plate:e.mark().vertex};o(s,2.027,-7.824,.105,.239,.064,t),h.arm=e.mark().vertex,o(s,2.082,-7.962,.032,.034,.341,t),e.tube(xe(s,2.08,l),xe(s,1.961,l),.012,.012,t),h.hood=e.mark().vertex,e.tube(xe(s,1.89,l),xe(s,1.993,l),.167,.029,6969410,8),h.glass=e.mark().vertex,e.tube(xe(s,1.626,l),xe(s,1.895,l),.096,.126,14797206,8),h.cage=e.mark().vertex;for(let A=0;A<8;A++){let f=A*br/4;e.tube(xe(s+.096*Ct(f),1.627,l+.096*He(f)),xe(s+.126*Ct(f),1.89,l+.126*He(f)),.009,.009,t,5)}h.foot=e.mark().vertex,e.tube(xe(s,1.581,l),xe(s,1.645,l),.048,.119,t,8),h.end=e.mark().vertex;let u=e.finish("Weathered shutters, rain board and lantern");return u.material.userData.lantern=h,u}var Ki=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],p1=[3.215,3.375],og=.112;var Rn=e=>e.toFixed(4),g1=({foot:e,lean:t})=>`vec2(${Rn(e[0])}, ${Rn(e[2])}) + vec2(${Rn(t[0])}, ${Rn(t[1])}) * (p.y - ${Rn(e[1])})`,v1=`
uniform sampler2D uTimber;
vec3 linePosts(vec3 c, vec3 calm, vec3 p, float near) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${g1(Ki[1])} : ${g1(Ki[0])}); float r = length(d), up = p.y - (second > .5 ? ${Rn(Ki[1].ground)} : ${Rn(Ki[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${Rn(og)} || p.y > 3.62) return c;

  vec2 t = vec2(-d.y, d.x) / max(dot(d, d), .0004) / 6.2831853, gx = vec2(dx.y, dot(t, dx.xz)), gy = vec2(dy.y, dot(t, dy.xz)), q = vec2(p.y + second * 3.7, turn);
  float round_ = turn + .5, inLash = step(${Rn(p1[0])}, p.y) * step(p.y, ${Rn(p1[1])}) * smoothstep(.081, .085, r);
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
`;var Yi=1e-4,jn=48;function x1(e,t,n=[]){let o=new Int16Array(e*4);for(let s=0;s<e;s++)o[s*4+3]=1;let a=new Int8Array(e).fill(-1),i=new Uint32Array(e);return t.forEach(({ids:s},l)=>s.forEach((h,u)=>{a[h]=l,i[h]=u})),t.forEach(({ids:s,at:l},h)=>{let u=s.map(l),A=0,f=0;for(let[r,x]of u)A=Math.max(A,r),f=Math.max(f,x);let c=new Float32Array(jn).fill(-1),m=new Float32Array(jn).fill(9),d=new Float32Array(jn).fill(-9),g=(r,x)=>Math.min(jn-1,Math.max(0,Math.floor(r/x*jn))),p=(r,x)=>{let y=g(r,A),I=g(x,f);c[y]=Math.max(c[y],x),m[I]=Math.min(m[I],r),d[I]=Math.max(d[I],r)};for(let[r,x]of u)p(r,x);for(let r=0;r<n.length;r++){let x=n[r],y=n[r%3===2?r-2:r+1];if(x>y||a[x]!==h||a[y]!==h)continue;let[I,S]=u[i[x]],[Q,T]=u[i[y]],M=Math.ceil(2*jn*Math.max(Math.abs(Q-I)/A,Math.abs(T-S)/f));for(let k=1;k<M;k++)p(I+(Q-I)*k/M,S+(T-S)*k/M)}let w=r=>r.map((x,y)=>{let I=[r[y-1],x,r[y+1]].filter(S=>S!==void 0&&Math.abs(S-x)<.03);return I.reduce((S,Q)=>S+Q,0)/I.length}),b=w(c),v=w(m),E=w(d),B=(r,x,y)=>{let I=Math.min(jn-1,Math.max(0,x/y*jn-.5)),S=Math.floor(I),Q=Math.min(jn-1,S+1);return Math.abs(r[S]-r[Q])>.05?r[g(x,y)]:r[S]+(r[Q]-r[S])*(I-S)};u.forEach(([r,x],y)=>{let I=Math.max(0,Math.min(B(b,r,A)-x,r-B(v,x,f),B(E,x,f)-r)),S=s[y]*4;o[S]=r/Yi,o[S+1]=x/Yi,o[S+2]=I/Yi,o[S+3]=h+2})}),o}var ng=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${v1}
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
`;function y1(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,a)=>{t?.call(e,o,a),o.uniforms.uTimber=Co(),o.vertexShader=`attribute vec4 aCloth; attribute vec4 aDye; varying highp vec4 vCloth; varying vec4 vDye;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${Yi}, aCloth.w); vDye = vec4(aDye.rgb * aDye.rgb, aDye.a);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);`),o.fragmentShader=`varying highp vec4 vCloth; varying vec4 vDye;
`+ng+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(mix(vDye.rgb, diffuseColor.rgb, vDye.a), mix(vDye.rgb, diffuse * texture2D(map, vMapUv, 2.).rgb, vDye.a), vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:Yr,cos:Wa,PI:b1,min:jr,max:Jr,abs:Ua,hypot:Pl,asin:rg,floor:ag}=Math,Gl=b1*2,Oa=(e,t,n)=>{let o=jr(1,Jr(0,(n-e)/(t-e)));return o*o*(3-2*o)},to={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},sg=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],ji=e=>{let t=jr(21.9999,Jr(0,(e+2.75)/.25)),n=ag(t),o=t-n,a=u=>sg[jr(22,Jr(0,u))],[i,s,l,h]=[a(n-1),a(n),a(n+1),a(n+2)];return s+.5*o*(l-i+o*(2*i-5*s+4*l-h+o*(3*(s-l)+h-i)))},Br=[[.6,.57,.49],[.68,.62,.52]],Wl=[[-2.43,.05,.03,[.609,.4,.052],[.6,.375,.048]],[-2.076,-.07,-.02,[.599,.405,.07],[.56,.35,.04]],[-1.765,.04,.05,...Br],[-1.256,-.09,.02,...Br],[-.844,.06,-.04,...Br],[-.378,-.03,.03,...Br],[-.187,.08,.02,...Br],[.529,-.05,-.04,...Br],[.859,.03,.04,[.349,.101,.094],[.539,.169,.141]],[1.162,-.08,-.02,[.389,.111,.109],[.557,.182,.148]],[1.467,.07,.03,...Br],[2.023,.02,-.05,...Br],[2.212,-.06,.03,[.68,.6,.47],[.8,.71,.55]]],Jn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},ig=(e,t,n)=>{let o=e-to.mid[0],a=n-to.mid[1],i=o*to.along[0]+a*to.along[1];return[i,o*to.across[0]+a*to.across[1]-to.off,t-ji(i)]},Ji=(e,t,n)=>[to.mid[0]+e*to.along[0]+(t+to.off)*to.across[0],n+ji(e),to.mid[1]+e*to.along[1]+(t+to.off)*to.across[1]];function B1(e,t){let n=e.attributes.position,o=n.count,a=new Uint8Array(o),i=new Uint8Array(o*4).fill(255),s=[];for(let l=0;l<o;l++){let[h,u,A]=ig(n.getX(l),n.getY(l),n.getZ(l));if(Ua(h)>2.6||A<-.2||A>.075||Ua(u)>.11)continue;let f=Wl[0];for(let v of Wl)Ua(v[0]-h)<Ua(f[0]-h)&&(f=v);let c=Ua(h-f[0]),m=t(l),d=h>2.262||h<-2.475,g=(!m||d)&&Pl(u,A)<(d?.024:.0175),p=!m&&c<.034&&A>.004;if(g||p){a[l]=1;let v=jr(1,.0028/Jr(1e-4,Pl(u,A))),E=c<(d?.3:.17)?f[0]+Math.sign(h-f[0])*jr(c,.016):h;n.setXYZ(l,...Ji(E,u*v,A*v))}else{let v=(1-Oa(.013,.062,c))*(1-Oa(-.08,-.165,A));if(v>0){let E=Jr(-Jn.nip,jr(Jn.nip,u*.16));n.setXYZ(l,...Ji(h,u+(E-u)*v,A))}}!m&&c<(Ua(h)>2.45?.07:.3)&&s.push(l);let w=Jr((1-Oa(.03,.046,c))*(1-Oa(-.078,-.112,A)),a[l]?1:1-Oa(.018,.03,Pl(u,A)));if(w<=0||c>.3)continue;let b=f[u>0?3:4];for(let v=0;v<3;v++)i[l*4+v]=255*Math.sqrt(b[v]);i[l*4+3]=255*(1-w)}return e.setAttribute("aDye",new Ne(i,4,!0)),n.needsUpdate=!0,{strays:s,gone:a,thin:l=>{let h=l.array,u=[];for(let A=0;A<h.length;A+=3)a[h[A]]&&a[h[A+1]]&&a[h[A+2]]||u.push(h[A],h[A+1],h[A+2]);return new Ne(new h.constructor(u),1)}}}var w1=0,E1=1,cg=2,lg=3;function fg(){let e=_i(),t=Jn.r,n=s=>{let l=s?14:6;Wl.forEach(([A,f,c],m)=>{e.id=m;let d=1+.05*Yr(m*5.1),g=Wa(f),p=Yr(f),w=Wa(c),b=Yr(c);e.shift=([B,r,x])=>{let y=B*g-x*p,I=B*p+x*g;return Ji(A+y,r*w-I*b,r*b+I*w+ji(A)-ji(A+y))};let v=Jn.head*d,E=s?[[v,1e-4],[v-6e-4,.004],[v-.0024,.0073],[v-.0054,.0094],[v-.0086,.0098],[v-.0118,.0088],[v-.0142,.007],[v-.0162,.0064],[v-.0184,.0067],[v-.022,.008],[.019,t],[.015,t],[Jn.crotch,t]]:[[v,1e-4],[v-.004,.0088],[v-.01,.0096],[v-.016,.0064],[Jn.crotch,t]];e.net(E.length-1,l,(B,r,x,y)=>{let[I,S]=E[y],Q=B*Gl;e.put([S*Wa(Q),S*Yr(Q),I],B,I,w1)}),s&&e.net(3,l,(B,r,x,y)=>{let I=B*Gl,S=t+[2e-4,.001,.001,2e-4][y];e.put([S*Wa(I),S*Yr(I),[.0108,.011,.0182,.0184][y]],B,y/3,cg)});for(let B of[-1,1]){let r=s?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],x=(y,I)=>{let S=Jn.crotch+(Jn.foot*d-Jn.crotch)*y,Q=t*(1-.1*y)*(y>.9?Math.sqrt(Jr(.1,1-((y-.9)/.108)**2)):1),T=.004+.003*Oa(.55,1,y),M=rg(jr(.94,.003/Q)),k=M+(b1-2*M)*I;return[Q*Wa(k),B*(T+Q*Yr(k)-.003),S]};e.net(r.length-1,s?10:4,(y,I,S,Q)=>e.put(x(r[Q],y),.5+B*(.05+.4*y),x(r[Q],y)[2],w1)),e.net(r.length-1,1,(y,I,S,Q)=>e.put(x(r[Q],y),y,x(r[Q],y)[2],E1)),s&&e.net(1,10,(y,I)=>{let S=x(1,y),Q=x(1,.5);e.put(I?[0,(S[1]+Q[1])/2,S[2]-8e-4]:S,y,I,E1)})}}),e.shift=A=>A,e.id=20;let h=s?150:40,u=s?9:4;e.net(h,u,(A,f)=>{let c=to.end*(2*f-1),m=A*Gl;e.put(Ji(c,to.r*Wa(m),to.r*Yr(m)),A,c,lg)})};n(!0);let o=e.index.length;n(!1);let a=e.mesh("","",null,"","").geometry,i=a.index.array;return{geometry:a,near:new Ne(i.slice(0,o),1),far:new Ne(i.slice(o),1)}}var Ag=`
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
`;function I1(e){let{geometry:t,near:n,far:o}=fg(),a=new ft({side:ct,fog:!0});t.setIndex(n),t.computeBoundingSphere(),a.name="line-pegs",e(a);let i=a.onBeforeCompile,s=a.customProgramCacheKey.bind(a);a.onBeforeCompile=(h,u)=>{i.call(a,h,u),h.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),h.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+Ag+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},a.customProgramCacheKey=()=>s()+"|line-pegs";let l=new Ie(t,a);return l.name="The line and its pegs",l.castShadow=!0,l.receiveShadow=!1,l.userData.keepPainted=!0,l.userData.lod={near:n,far:o,on:"near"},l}var Xi=.5,Ir=8;function ug(e,t,n){let[o,a,i]=t,s=Array.from({length:Math.ceil((n-a)/Xi)},()=>[]);for(let f=0;f<e.count;f++){let c=e.getY(f);if(c<=a||c>=n)continue;let m=e.getX(f),d=e.getZ(f);Math.hypot(m-o,d-i)<4&&s[Math.floor((c-a)/Xi)]?.push(m,d)}let l=[],h=o,u=i,A=1;return s.forEach((f,c)=>{for(let m=0;m<4;m++){let d=[];for(let w=0;w<f.length;w+=2)Math.hypot(f[w]-h,f[w+1]-u)<A*1.45+.08&&d.push(f[w],f[w+1]);if(d.length<16)return;let g=w=>{let b=d.filter((v,E)=>E%2===w).sort((v,E)=>v-E);return(b[Math.floor(b.length*.03)]+b[Math.floor(b.length*.97)])/2};h=g(0),u=g(1);let p=[];for(let w=0;w<d.length;w+=2)p.push(Math.hypot(d[w]-h,d[w+1]-u));A=p.sort((w,b)=>w-b)[p.length>>1]}l.push([h,a+(c+.5)*Xi,u,A])}),l}function C1(e,t,n){let o=ug(e,t,n);if(o.length<4)return null;let[a,i]=[o[0],o[o.length-1]];o.unshift([a[0],a[1]-1,a[2],a[3]*1.15]),o.push([i[0],i[1]+Xi,i[2],i[3]*.8]);let s=[],l=[];return o.forEach(([h,u,A,f],c)=>{for(let m=0;m<Ir;m++){let d=m/Ir*Math.PI*2;if(s.push(h+f*Math.cos(d),u,A+f*Math.sin(d)),!c)continue;let g=(c-1)*Ir+m,p=(c-1)*Ir+(m+1)%Ir;l.push(g,g+Ir,p,p,g+Ir,p+Ir)}}),M1("Trunk shade",s,l)}function S1({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],a=new Set;for(let{patch:u,binding:A}of e){let{nx:f,ny:c}=u,m=n.length/3,d=new Set;for(let{id:g,keys:p,blend:w}of A)a.add(g),w>.3&&d.add(p[0]);n.push(...u.rest);for(let g=0;g<c-1;g++)for(let p=0;p<f-1;p++){let w=g*f+p;d.has(w)&&o.push(m+w,m+w+f,m+w+1,m+w+1,m+w+f,m+w+f+1)}}let i=t.length/3,s=[[],[]],l=1/0,h=-1/0;for(let u=0;u<i;u++)l=Math.min(l,t[u*3]),h=Math.max(h,t[u*3]);for(let u=0;u<i;u++){let A=t[u*3];!a.has(u)&&(A-l<.16||h-A<.16)&&s[A-l<.16?0:1].push(u)}for(let u of s){if(u.length<8)continue;let A=b=>{let v=u.map(E=>t[E*3+b]).sort((E,B)=>E-B);return[v[Math.floor(v.length*.05)],v[Math.floor(v.length*.95)],v[0],v[v.length-1]]},[f,c]=A(0),[,,m,d]=A(1),[g,p]=A(2),w=n.length/3;for(let b of[m,d])n.push(f,b,g,c,b,g,c,b,p,f,b,p);for(let b=0;b<4;b++){let v=(b+1)%4;o.push(w+b,w+b+4,w+v,w+v,w+b+4,w+v+4)}o.push(w+4,w+7,w+5,w+5,w+7,w+6)}return M1("Laundry shade",n,o)}function M1(e,t,n){let o=new ot;o.setAttribute("position",new De(t,3)),o.setIndex(n);let a=new Ie(o,new ft({colorWrite:!1,depthWrite:!1,side:ct}));return a.name=e,a.castShadow=!0,a.userData.shadowStatic=!0,a}function Q1(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var R1=`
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
`;var k1=`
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
`;var _o={};_o.supported=!0;_o.ready=Promise.resolve();function zo(e){if(!e)throw new Error("Assertion failed")}function $i(e){return(e&1)!==0?~(e>>>1):e>>>1}_o.decodeVertexBuffer=(e,t,n,o,a)=>{zo(o[0]===160||o[0]===161);let i=o[0]&15,s=Math.min(8192/n&-16,256),l=new Uint8Array(s*n),h=i===0?n:n+n/4,u=o.length-h,A=o.slice(u,u+n),f=i===0?null:o.slice(u+n,u+h),c=1,m=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let g=0;g<t;g+=s){let p=Math.min(t-g,s),w=(p+15&-16)>>>4,b=(w+3&-4)>>>2,v=c;c+=i===0?0:n/4,l.fill(0);for(let E=0;E<n;E++){let B=E*p,r=i===0?0:o[v+(E>>>2)]>>>((E&3)<<1)&3;if(r===2)continue;if(r===3){l.set(o.subarray(c,c+p),B),c+=p;continue}let x=c;c+=b;for(let y=0;y<w;y++){let I=o[x+(y>>>2)]>>>((y&3)<<1)&3,S=m[i===0?0:r+1][I],Q=B+(y<<4);if(S!==0)if(S===1){let T=c;c+=2;for(let M=0;M<16;M++){let k=M&7,C=o[T+(M>>>3)]>>>k&1;C===1&&(C=o[c++]),l[Q+M]=C}}else if(S===2){let T=c;c+=4;for(let M=0;M<16;M++){let k=6-((M&3)<<1),C=o[T+(M>>>2)]>>>k&3;C===3&&(C=o[c++]),l[Q+M]=C}}else if(S===4){let T=c;c+=8;for(let M=0;M<16;M++){let k=4-((M&1)<<2),C=o[T+(M>>>1)]>>>k&15;C===15&&(C=o[c++]),l[Q+M]=C}}else l.set(o.subarray(c,c+16),Q),c+=16}}for(let E=0;E<p;E++){let B=g+E;for(let r=0;r<n;r+=4){let x=i===0?0:f[r>>>2]&3;if(zo(x!==3),x===0)for(let y=r;y<r+4;y++){let I=$i(l[y*p+E]),S=A[y]+I&255,Q=B*n+y;e[Q]=A[y]=S}else if(x===1)for(let y=r;y<r+4;y+=2){let I=$i(l[y*p+E]+(l[(y+1)*p+E]<<8)),S=A[y]+(A[y+1]<<8);S=S+I&65535;let Q=B*n+y;e[Q]=A[y]=S&255,e[Q+1]=A[y+1]=S>>>8}else if(x===2){let y=r,I=l[y*p+E]+(l[(y+1)*p+E]<<8)+(l[(y+2)*p+E]<<16)+(l[(y+3)*p+E]<<24),S=A[y]+(A[y+1]<<8)+(A[y+2]<<16)+(A[y+3]<<24),Q=f[r>>>2]>>>4;S=S^(I>>>Q|I<<32-Q);let T=B*n+y;e[T]=A[y]=S&255,e[T+1]=A[y+1]=S>>>8&255,e[T+2]=A[y+2]=S>>>16&255,e[T+3]=A[y+3]=S>>>24}}}}let d=Math.max(h,i===0?32:24);if(zo(c==o.length-d),a==="OCTAHEDRAL"){zo(n===4||n===8);let g=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer),p=n===4?127:32767;for(let w=0;w<4*t;w+=4){let b=g[w+0],v=g[w+1],E=g[w+2];b/=E,v/=E;let B=1-Math.abs(b)-Math.abs(v),r=Math.max(-B,0);b-=b>=0?r:-r,v-=v>=0?r:-r;let x=p/Math.hypot(b,v,B);g[w+0]=Math.round(b*x),g[w+1]=Math.round(v*x),g[w+2]=Math.round(B*x)}}else if(a==="QUATERNION"){zo(n===8);let g=new Int16Array(e.buffer);for(let p=0;p<4*t;p+=4){let w=g[p+3],b=w&3,v=Math.SQRT1_2/(w|3),E=g[p+0]*v,B=g[p+1]*v,r=g[p+2]*v,x=Math.sqrt(Math.max(0,1-E**2-B**2-r**2));g[p+(b+1)%4]=Math.round(E*32767),g[p+(b+2)%4]=Math.round(B*32767),g[p+(b+3)%4]=Math.round(r*32767),g[p+(b+0)%4]=Math.round(x*32767)}}else if(a==="EXPONENTIAL"){zo((n&3)===0);let g=new Int32Array(e.buffer),p=new Float32Array(e.buffer);for(let w=0;w<n*t/4;w++){let b=g[w],v=b>>24,E=b<<8>>8;p[w]=2**v*E}}else if(a==="COLOR"){zo(n===4||n===8);let g=(1<<n*2)-1,p=n===4?new Uint8Array(e.buffer):new Uint16Array(e.buffer,0,t*4),w=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer,0,t*4);for(let b=0;b<t*4;b+=4){let v=p[b+0],E=w[b+1],B=w[b+2],r=p[b+3],y=(1<<31-Math.clz32(r)+1)-1,I=v+E-B,S=v+B,Q=v-E-B,T=r&y>>1;T=T<<1|T&1;let M=g/y;p[b+0]=Math.round(I*M),p[b+1]=Math.round(S*M),p[b+2]=Math.round(Q*M),p[b+3]=Math.round(T*M)}}};function qt(e,t){for(let n=e.length-1;n>0;n--)e[n]=e[n-1];e[0]=t}_o.decodeIndexBuffer=(e,t,n,o)=>{zo(o[0]===225),zo(t%3===0),zo(n===2||n===4);let a;n===2?a=new Uint16Array(e.buffer):a=new Uint32Array(e.buffer);let i=t/3,s=1,l=s+i,h=o.length-16;function u(){let p=0;for(let w=0;;w+=7){let b=o[l++];if(p|=(b&127)<<w,b<128)return p}}let A=0,f=0,c=new Uint32Array(32),m=new Uint32Array(16);function d(p){return f+=$i(p)}let g=0;for(let p=0;p<i;p++){let w=o[s++],b=w>>>4,v=w&15;if(b<15){let E=c[(b<<1)+0],B=c[(b<<1)+1],r=-1;if(v===0)r=A++,qt(m,r);else if(v<13)r=m[v];else if(v===13)r=--f,qt(m,r);else if(v===14)r=++f,qt(m,r);else if(v===15){let x=u();r=d(x),qt(m,r)}qt(c,B),qt(c,r),qt(c,r),qt(c,E),a[g++]=E,a[g++]=B,a[g++]=r}else{let E=-1,B=-1,r=-1;if(v<14){let x=o[h+v],y=x>>>4,I=x&15;E=A++,y===0?B=A++:B=m[y-1],I===0?r=A++:r=m[I-1],qt(m,E),y===0&&qt(m,B),I===0&&qt(m,r)}else{let x=o[l++];x===0&&(A=0);let y=x>>>4,I=x&15;v===14?E=A++:E=d(u()),y===0?B=A++:y===15?B=d(u()):B=m[y-1],I===0?r=A++:I===15?r=d(u()):r=m[I-1],qt(m,E),(y===0||y===15)&&qt(m,B),(I===0||I===15)&&qt(m,r)}qt(c,E),qt(c,B),qt(c,B),qt(c,r),qt(c,r),qt(c,E),a[g++]=E,a[g++]=B,a[g++]=r}}};_o.decodeIndexSequence=(e,t,n,o)=>{zo(o[0]===209),zo(n===2||n===4);let a;n===2?a=new Uint16Array(e.buffer):a=new Uint32Array(e.buffer);let i=1;function s(){let h=0;for(let u=0;;u+=7){let A=o[i++];if(h|=(A&127)<<u,A<128)return h}}let l=new Uint32Array(2);for(let h=0;h<t;h++){let u=s(),A=u&1,f=$i(u>>>1);a[h]=l[A]+=f}};_o.decodeGltfBuffer=(e,t,n,o,a,i)=>{let s={ATTRIBUTES:_o.decodeVertexBuffer,TRIANGLES:_o.decodeIndexBuffer,INDICES:_o.decodeIndexSequence};zo(s[a]!==void 0),s[a](e,t,n,o,i)};_o.decodeGltfBufferAsync=(e,t,n,o,a)=>{let i=new Uint8Array(e*t);return _o.decodeGltfBuffer(i,e,t,n,o,a),Promise.resolve(i)};function T1(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!dg(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function dg(e,t){return t.every((n,o)=>{let a=t[(o+1)%t.length];return(a[0]-n[0])*(e[1]-n[1])-(a[1]-n[1])*(e[0]-n[0])>=-1e-7})}var D1=`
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
`;var Zi=`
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
`;var _s={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var mg=1.5,z1=[378,137],_1=[.85,.15],pg=2.35,gg=[31,47,71],ec=e=>e.toFixed(5),vg="float skyRate(float v){ float r = "+ec(_s.rateStops[0][1])+`;
`+_s.rateStops.slice(1).map(([e,t],n)=>{let[o]=_s.rateStops[n];return` r = mix(r, ${ec(t)}, clamp((v - ${ec(o)}) / ${ec(e-o)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,Ul=`uniform float uSkyShift, uSkyNear;
`+vg+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,Ol=`vec3 skyJoin(vec3 c, vec2 p){
  float u = fract(p.x), v = p.y;
  float left = (1. - smoothstep(.394, .420, u)) * smoothstep(.29, .40, u) * smoothstep(.36, .42, v) * mix(.6, 1., smoothstep(.48, .57, v)) * (1. - smoothstep(.61, .72, v));
  float right = smoothstep(.630, .654, u) * (1. - smoothstep(.65, .76, u)) * smoothstep(.30, .525, v) * clamp((.655 - v) / .11, 0., 1.);
  float air = smoothstep(.05, .25, c.b - c.r);
  return c * (1. - air * (left * vec3(.10, .19, .21) + right * vec3(.48, .33, .25)));
}
`,tc=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],L1=e=>`vec3(${[e>>16,e>>8&255,e&255].map(t=>t.toFixed(1)).join(",")})`,xg=`uniform sampler2D uAirTile; uniform float uAirDrift; uniform vec3 uVisibleSun; varying vec3 vDomeDirection;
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
`,yg=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${L1(tc[0][1])};
  ${tc.slice(1).map(([e,t],n)=>`c = mix(c, ${L1(t)}, clamp((t - ${tc[n][0].toFixed(2)}) / ${(e-tc[n][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`;function F1({scene:e,build:t,phone:n=!1,halve:o,visibleSun:a,visibleSunOn:i,billow:s=!0,still:l=!1}){let h=new Ie(new za(2900,48,32),new ft({side:Bl,fog:!1,depthWrite:!1}));h.material.defines={USE_UV:""};let u={value:0};h.material.onBeforeCompile=k=>{k.uniforms.uAirTile=Qn.air,k.uniforms.uAirDrift=u,k.uniforms.uVisibleSun=a,k.vertexShader=`varying vec3 vDomeDirection;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),k.fragmentShader=xg+yg+k.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);`)},h.material.customProgramCacheKey=()=>"sky-dome",h.renderOrder=2,e.add(h);let A=new Vn().load((n?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+t,k=>{o&&!n&&o(k)});n&&(A.userData.halved=!0),A.colorSpace=mo,A.wrapS=Rs;let f={value:0},c={value:0},m={value:new j},d=null;s&&(d=new Vn().load("./sky_billow.png?v="+t),d.wrapS=Rs,d.wrapT=Un,d.minFilter=Wt,d.generateMipmaps=!1);let g=2500,p=Math.tan(28.74*Math.PI/180),w=Math.tan(-12.196*Math.PI/180),b=g*.747*(p-w),v=new ft({map:A,side:Bl,fog:!1,depthWrite:!1,transparent:!0});v.onBeforeCompile=k=>{k.uniforms.uVisibleSun=a,k.uniforms.uVisibleSunOn=i,k.uniforms.uSkyShift=f,k.uniforms.uSkyNear=c,d&&(k.uniforms.uSkyBillow=m,k.uniforms.uSkyBillowMap={value:d}),k.vertexShader=`varying vec3 vSkyDirection;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),k.fragmentShader=Zi+`varying vec3 vSkyDirection;
`+Ul+Ol+(d?`#define SKY_BILLOW
uniform vec3 uSkyBillow; uniform sampler2D uSkyBillowMap;
`:"")+k.fragmentShader,k.fragmentShader=k.fragmentShader.replace("#include <map_fragment>",`{ float hv = 0.717; float v = vMapUv.y;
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
         diffuseColor *= sampledDiffuseColor; }`),k.fragmentShader=k.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
       diffuseColor.a *= 1.0 - smoothstep(0.72, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, 0.16, vMapUv.y);   // bottom seam too`)};let E=new Ie(new jt(g,g,b,96,1,!0),v);E.position.y=g*.747*w+b/2,E.renderOrder=-2,E.onBeforeRender=(k,C,R)=>{let _=R.matrixWorld.elements;c.value=1-Rt.smoothstep(Math.hypot(_[12]-14,_[14]),45,100)},e.add(E);let B=h.geometry.index.array,r=h.geometry.parameters.widthSegments*6,x=13.5*r,y=B.slice(x,x+2*r);B.copyWithin(x,x+2*r),B.set(y.subarray(r),B.length-2*r),B.set(y.subarray(0,r),B.length-r),h.material.onBeforeRender=(k,C,R,_)=>{let L=R.matrixWorld.elements,H=0;if(A.version&&E.visible&&v.visible&&v.opacity===1&&E.layers.test(R.layers)&&R.isPerspectiveCamera&&R.near<5&&L[12]**2+L[14]**2<1e6&&L[13]>-100&&L[13]<500){let D=R.projectionMatrix.elements;H=L[13]<0||D[2]||D[6]?1:2}_.setDrawRange(0,_.index.count-r*H)};let I=0,S=Math.PI*2,Q=pg*_s.billowPeak/Math.sqrt(1.5);function T(k){I=k;let C=_1[0]*Math.sin(S*I/z1[0])+_1[1]*Math.sin(S*I/z1[1]);f.value=mg/360*C,u.value=I/9e3,m.value.set(...gg.map(R=>Q*Math.sin(S*I/R)))}function M(k){l||T(I+k)}return{panoTex:A,billowTex:d,dome:h,band:E,shift:f,near:c,update:M,setTime:T,get t(){return I}}}var Xn=.02,qa=9.8,H1=new j(.84,.24,.485).normalize(),wg=`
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
  }`,Eg=`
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
  }`,N1=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,bg=`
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
  }`,Bg=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying float vV;
  ${N1}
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
  }`,Ig=`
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
  }`,Cg=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,Sg=`
  uniform float uAge, uOpacity; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,Mg=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,Qg=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${N1}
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
  }`;function P1({scene:e,camera:t,rand:n=Math.random}){let o=(oe,Z)=>oe+(Z-oe)*n(),a=0,i=[0,1,2].map(()=>{let oe={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uMap:{value:null},uSun:{value:H1},uSea:{value:Xn},uWet:{value:1}},Z=new Ie(new ot,new zt({uniforms:oe,vertexShader:wg,fragmentShader:Eg,side:ct,fog:!1}));return Z.visible=!1,Z.frustumCulled=!1,e.add(Z),{mesh:Z,u:oe,leap:null}}),s=i[0].mesh,l=!1;function h(oe){oe.material.map&&(oe.material.map.colorSpace=mo);for(let Z of i)Z.mesh.geometry=oe.geometry,Z.u.uMap.value=oe.material.map;l=!0}let u=new jt(1,1,1,48,8,!0),A=Array.from({length:6},()=>{let oe={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:H1},uC:{value:new j}},Z=new Ie(u,new zt({uniforms:oe,vertexShader:bg,fragmentShader:Bg,transparent:!0,depthWrite:!1,side:ct,fog:!1}));return Z.visible=!1,Z.frustumCulled=!1,e.add(Z),{mesh:Z,u:oe,t0:-1e9,life:1}}),f=new Di(.5,40).rotateX(-Math.PI/2),c=Array.from({length:6},()=>{let oe={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new j}},Z=new Ie(f,new zt({uniforms:oe,vertexShader:Mg,fragmentShader:Qg,transparent:!0,depthWrite:!1,fog:!1}));return Z.visible=!1,Z.frustumCulled=!1,Z.renderOrder=-1,e.add(Z),{mesh:Z,u:oe,t0:-1e9,life:1,r:.5}}),m=new Do(1,1),d=Array.from({length:8},()=>{let oe={uAge:{value:0},uOpacity:{value:.2}},Z=new Ie(m,new zt({uniforms:oe,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:Sg,transparent:!0,depthWrite:!1,fog:!1}));return Z.visible=!1,Z.frustumCulled=!1,e.add(Z),{mesh:Z,u:oe,t0:-1e9,life:1.3,p:new j,size:.4}}),g=160,p=new ot,w=new Float32Array(g*12),b=[];for(let oe=0;oe<g;oe++){w.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],oe*12);let Z=oe*4;b.push(Z,Z+1,Z+2,Z,Z+2,Z+3)}p.setAttribute("position",new Ne(w,3)),p.setIndex(b),p.userData.dynamic=!0;let v=new Ne(new Float32Array(g*12),3),E=new Ne(new Float32Array(g*12),3),B=new Ne(new Float32Array(g*4).fill(-1e9),1),r=new Ne(new Float32Array(g*4),1);p.setAttribute("aP0",v),p.setAttribute("aV0",E),p.setAttribute("aT0",B),p.setAttribute("aSize",r);let x={uT:{value:0},uPx:{value:.001},uSea:{value:Xn}},y=new Ie(p,new zt({uniforms:x,vertexShader:Ig,fragmentShader:Cg,transparent:!0,depthWrite:!1,side:ct,fog:!1}));y.frustumCulled=!1,y.visible=!1,e.add(y);let I=0,S=-1;function Q(oe,Z,$,me=a){let he=I;I=(I+1)%g;for(let ue=he*4;ue<he*4+4;ue++)v.setXYZ(ue,oe.x,oe.y,oe.z),E.setXYZ(ue,Z.x,Z.y,Z.z),B.setX(ue,me),r.setX(ue,$);v.needsUpdate=E.needsUpdate=B.needsUpdate=r.needsUpdate=!0,S=Math.max(S,me+1.7)}let T=null,M=0,k=[-1e9,-1e9,-1e9,-1e9];function C(oe){T=oe}let R=oe=>oe.reduce((Z,$)=>a-$.t0>$.life?$:a-Z.t0>a-$.t0?Z:$,oe[0]),_=new j,L=new j;function H(oe,Z,$,me,he=0){let ue=$?1+.6*he:.45,ge=$?.8:.4,le=R(A);le.t0=a,le.life=ge,le.mesh.position.set(oe,Xn-.01,Z),le.mesh.visible=!0,le.u.uR0.value=$?.08:.04,le.u.uR1.value=$?.15*ue:.08,le.u.uH.value=$?o(.4,.52)*ue:o(.22,.3),le.u.uSeed.value=n(),le.u.uC.value.set(oe,Xn,Z);let Me=R(c);Me.t0=a,Me.life=$?3.2:2,Me.r=$?.55*ue:.3,Me.mesh.position.set(oe,Xn+.004,Z),Me.mesh.visible=!0,Me.u.uSeed.value=n(),Me.u.uC.value.set(oe,Xn,Z);let ze=Math.round($?o(22,34)*Math.min(ue,1.4):o(8,12)),ke=le.u.uR1.value;for(let se=0;se<ze;se++){let pe=o(0,Math.PI*2),re=o(55,80)*Math.PI/180,ie=$?o(1.5,3):o(1.1,2.2);_.set(oe+Math.cos(pe)*ke*.8,Xn+o(.02,.12),Z+Math.sin(pe)*ke*.8),L.set(Math.cos(pe)*Math.cos(re)*ie+me.x*.15,Math.sin(re)*ie,Math.sin(pe)*Math.cos(re)*ie+me.z*.15),Q(_,L,o(.015,.03),a+($?.06:0)+o(0,.05))}if($)for(let se=0;se<3;se++){let pe=R(d);pe.t0=a+.05*se,pe.life=o(1,1.5),pe.size=o(.35,.6)*ue,pe.p.set(oe+o(-.15,.15),Xn+o(.1,.25),Z+o(-.15,.15)),pe.u.uOpacity.value=o(.05,.1)}if(T){let se=M;M=(M+1)%4,T[se].set(oe,Z,0,$?1:.6),k[se]=a}}let D=new eo,z=new eo,G=new tt,W=new j(0,1,0),F=new j(0,0,1),N=new j,P=new j,U=new j;function q(oe,Z,$=o(0,Math.PI*2)){let me=l&&i.find(Ce=>!Ce.leap);if(!me)return!1;let he=o(.5,.66),ue=o(.4,.75),ge=.55*he,le=ue+ge,Me=Math.sqrt(2*le/qa),ze=2*Me,ke=qa*Me,se=o(1.7,2.6),pe=se/ze,re=(ke-Math.sqrt(ke*ke-2*qa*ge))/qa,ie=n()<.55?o(.6,1):o(0,.3);return me.leap={t0:a,L:he,dur:ze,vy:ke,vh:pe,dir:new j(Math.cos($),0,Math.sin($)),x0:oe,z0:Z,depth:ge,tOut:re,tIn:ze-re,roll:(n()<.5?-1:1)*(.15+.75*ie),slap:ie,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},me.mesh.scale.setScalar(he),me.mesh.visible=!0,!0}let V=[];function O(oe){if(!l)return!1;let Z=a,$=o(0,Math.PI*2),me=null;for(let he of oe){let ue=he===me;me=he,ue||($=o(0,Math.PI*2)),V.push({at:Z,x:he.x+(ue?o(-1.6,1.6):0),z:he.z+(ue?o(-1.6,1.6):0),a:$+o(-.5,.5)}),Z+=ue?o(.25,1.1):o(.4,2.2)}return!0}function Y(oe,Z,$){return $.set(oe.x0+oe.dir.x*oe.vh*Z,Xn-oe.depth+oe.vy*Z-.5*qa*Z*Z,oe.z0+oe.dir.z*oe.vh*Z)}function te(oe,Z){let $=oe.leap,me=a-$.t0,he=oe.u;if(me>$.dur+.25){oe.leap=null,oe.mesh.visible=!1;return}Y($,me,oe.mesh.position);let ue=Math.max(0,me-.05);P.set($.dir.x*$.vh,$.vy-qa*ue,$.dir.z*$.vh),G.lookAt(P,N,W),D.setFromRotationMatrix(G);let ge=Math.min(1,Math.max(0,(me-$.tOut)/Math.max($.tIn-$.tOut,.01)));D.multiply(z.setFromAxisAngle(F,$.roll*(ge*ge*(3-2*ge)))),oe.mesh.quaternion.copy(D);let le=me-$.tOut,Me=me<$.tOut?1:Math.exp(-Math.max(0,le)/.12);$.phase+=Z*(me<$.tOut?8:5)*6.2832,he.uPhase.value=$.phase,he.uAmp.value=.1*Me+.012,he.uFlex.value=$.kick*.5*(.15*ee(.55,.95,ge)-.1*Math.exp(-Math.max(0,le)/.1)*(me>$.tOut?1:0)),le>0&&le<.22&&n()<Math.min(1,Z*50)&&(oe.mesh.localToWorld(U.set(0,0,-.42)),Q(U,P.clone().multiplyScalar(.5).add(L.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),$.crossed===0&&me>=$.tOut&&($.crossed=1,Y($,$.tOut,_),H(_.x,_.z,!1,P)),$.crossed===1&&me>=$.tIn&&($.crossed=2,Y($,$.tIn,_),H(_.x,_.z,!0,P,$.slap))}function ee(oe,Z,$){let me=Math.min(1,Math.max(0,($-oe)/(Z-oe)));return me*me*(3-2*me)}function ae(oe){a+=oe;for(let Z=V.length-1;Z>=0;Z--)if(a>=V[Z].at){let $=V.splice(Z,1)[0];q($.x,$.z,$.a)}for(let Z of i)Z.leap&&te(Z,oe);for(let Z of A){let $=(a-Z.t0)/Z.life;Z.mesh.visible=$>=0&&$<=1,Z.mesh.visible&&(Z.u.uAge.value=$)}for(let Z of c){let $=(a-Z.t0)/Z.life;Z.mesh.visible=$>=0&&$<=1,Z.mesh.visible&&(Z.u.uAge.value=$,Z.mesh.scale.setScalar(2*Z.r*(.45+.55*(1-Math.pow(1-Math.min(1,$*3),2)))))}for(let Z of d){let $=(a-Z.t0)/Z.life;Z.mesh.visible=$>=0&&$<=1,Z.mesh.visible&&(Z.u.uAge.value=$,Z.mesh.position.copy(Z.p).y+=.12*$*Z.life,Z.mesh.quaternion.copy(t.quaternion),Z.mesh.scale.setScalar(Z.size*(.7+.6*$)))}if(y.visible=a<S,x.uT.value=a,y.visible&&(x.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),T)for(let Z=0;Z<4;Z++){let $=a-k[Z];$>4.5?T[Z].w=0:T[Z].z=$}}return{fish:s,fishes:i.map(oe=>oe.mesh),setModel:h,setRipples:C,start:q,school:O,update:ae,splash:H,parts:{crowns:A,foams:c,mists:d,drops:y},get active(){return V.length>0||i.some(oe=>oe.leap)},get ready(){return l}}}var{sin:Va,cos:Ls,PI:Ka,min:Xr,max:$r,hypot:Rg,abs:U1}=Math,ql=2*Ka,kg=(e,t,n)=>e+(t-e)*n;var So=6,Ya=7,G1=[.9,1.02,1.08,1.04,.92,.66],Tg=.088,W1={full:[0,3,1,4,0,2,5,So,So,So,So,So,Ya,Ya],light:[0,3,1,4,2,So,So,So,Ya,Ya]},Dg=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],zg=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],_g=(e,t)=>{let n=e.length-1,o=Xr(n-1e-6,$r(0,t*n)),a=Math.floor(o),i=o-a,s=l=>e[$r(0,Xr(n,l))];return[0,1].map(l=>{let h=s(a-1)[l],u=s(a)[l],A=s(a+1)[l],f=s(a+2)[l];return .5*(2*u+(A-h)*i+(2*h-5*u+4*A-f)*i*i+(3*u-h-3*A+f)*i*i*i)})};function Lg(e,t,n){let o=_g(t?zg:Dg,n),a=(l,h)=>$r(0,1-U1(n-l)/h),i=$r(0,Xr(1,(o[0]-.35)/.3)),s=1;return e===1&&(s+=t?.13*a(.5,.09):.1*a(.34,.07)-.05*a(.46,.12)),e>=2&&e<=4&&(s+=i*(t?.022*Ls(n*ql*11)+(e===2?0:.1*a(.5,.06)):.016*Ls(n*ql*14)+.055*a(.41,.05)-.045*a(.56,.1))),e===5&&(s-=t?.05:.03*a(.4,.2)),[o[0]*s,o[1]*s]}function Fg(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(s,l,h,u,A)=>(s.pos.push(...l),s.nor.push(...h),s.part.push(...u),s.ink.push(...A),s.pos.length/3-1);e.forEach((s,l)=>{let h=l*7%10/10,u=(f,c)=>f.forEach(([m,d,g,p,w],b)=>{let v=f[$r(0,b-1)],E=f[Xr(f.length-1,b+1)],B=-(E[1]-v[1])/(U1(E[0]-v[0])+1e-6);for(let r=0;r<c;r++){let x=r/c*ql,y=Rg(1,B),I=o(t,[d*Ls(x),p+g*Va(x),m],[Ls(x)/y,Va(x)/y,B/y],[l,0,h,s],w);if(b){let S=I-c,Q=I-r+(r+1)%c;t.index.push(S,Q-c,I,Q-c,Q,I)}}}),A=(f,c,m)=>f.forEach((d,g)=>{let p=o(t,[d[0]-c,d[1],d[2]],[0,1,0],[l,0,h,s],m);o(t,[d[0]+c,d[1]+c,d[2]],[0,1,0],[l,0,h,s],m),g&&t.index.push(p-2,p-1,p,p-1,p+1,p)});if(s<6){let f=Tg*G1[s],c=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][s],m=c.map(g=>g*.42),d=G1[s];u([[-.03,3e-4,3e-4,0,m],[-.0285,.0026,.0024,0,m],[-.024,.0033,.003,0,m],[-.0205,.0024,.0024,0,m],[-.016,.0044,.0044,4e-4,c],[-.008,.0054,.0052,6e-4,c],[-.001,.004,.004,0,c],[.004,.0032,.0031,0,m],[.014,.0036,.0034,-4e-4,m],[.026,.0026,.0025,-.0012,m],[.035,4e-4,4e-4,-.002,m]].map(([g,p,w,b,v])=>[g*d,p*d,w*d,b*d,v]),8);for(let g of[-1,1]){A([[g*.0014,.002,-.0275],[g*.007,.006,-.0385],[g*.012,.0085,-.048]].map(p=>p.map(w=>w*d)),42e-5*d,[.1,.075,.055]),A([[g*.0118,.0084,-.0476],[g*.013,.009,-.05]].map(p=>p.map(w=>w*d)),.0011*d,[.16,.1,.05]);for(let p of[-.016,-.009,-.003])A([[g*.003,-.003,p],[g*.009,-.004,p-.003],[g*.012,-.013,p-.001]].map(w=>w.map(b=>b*d)),4e-4*d,[.08,.06,.045])}for(let g of[-1,1])for(let p of[1,0]){let b=[.34,.72,1],v=p?5e-4:-.0085,E=o(t,[g*.0028*d,.0016,v*d],[0,1,0],[l,g*(1+p),0,s],[0,0,0]),B=b.map(r=>Array.from({length:27},(x,y)=>{let[I,S]=Lg(s,p,y/26).map(T=>T*r),Q=.055*Va(Xr(1,I)*Ka)+(p?0:.01);return o(t,[g*(.0028*d+I*f),.0016+Q*f,v*d-S*f],[-g*.16*Ls(Xr(1,I)*Ka),1,0],[l,g*(1+p),r,s],[I,S,y/26])}));for(let r=0;r<26;r++){t.index.push(E,B[0][r],B[0][r+1]);for(let x of[0,1])t.index.push(B[x][r],B[x+1][r],B[x][r+1],B[x][r+1],B[x+1][r],B[x+1][r+1])}}}else if(s===So){let f=[.016,.014,.013],c=[.62,.37,.03],m=[.72,.68,.58];u([[-.018,3e-4,3e-4,-.001,f],[-.0172,.0034,.0032,-.001,f],[-.0135,.0043,.0042,-6e-4,f],[-.0112,.004,.004,0,c],[-.0085,.0068,.0066,8e-4,c],[-.0062,.0077,.0075,.001,f],[-.001,.0076,.0074,8e-4,f],[.0015,.0066,.0064,4e-4,c],[.004,.008,.0076,2e-4,c],[.0058,.0085,.0081,0,f],[.011,.0084,.0079,-8e-4,f],[.0128,.0078,.0074,-.0012,m],[.0168,.0052,.005,-.0024,m],[.019,4e-4,4e-4,-.0032,m]],10);for(let d of[-1,1]){A([[d*.0012,.0016,-.0168],[d*.0036,.0052,-.0205],[d*.0052,.0034,-.0238]],45e-5,f),[-.008,-.004,.001].forEach((g,p)=>A([[d*.0045,-.004,g],[d*.0085,-.0075,g+.001+.002*p],[d*.0075,-.0125,g+.003+.003*p]],p===2?.0013:7e-4,p===2?[.42,.22,.02]:f));for(let g of[0,1])a(l,d,g,g?.0125:.0185,g?.0052:.0068,[d*.0052,.0062,g?-.001:-.004],s,.28)}}else{let f=[.1,.3,.06],c=[.02,.2,.52],m=[.012,.022,.03],d=[.03,.16,.12],g=[[-.033,4e-4,4e-4,0,d],[-.032,.0048,.0036,0,d],[-.0285,.0062,.0046,0,d],[-.025,.005,.004,0,d],[-.0238,.0022,.0022,0,m],[-.0215,.0046,.0048,2e-4,f],[-.014,.0062,.0068,8e-4,f],[-.007,.0052,.0056,4e-4,f],[-.003,.0034,.0034,0,m]];for(let p=0;p<=18;p++){let w=p/18;g.push([w*.078,kg(.0032,.0021,w**.6)*(1+.22*$r(0,w-.8)*5),.0024,-.0016*Va(w*Ka*.9)-.004*w*w,p%2?c:p%4?[.016,.11,.3]:m])}g.push([.08,3e-4,3e-4,-.004,m]),u(g,8);for(let p of[-1,1]){A([[p*.001,-.004,.078],[p*.0026,-.0042,.0865]],9e-4,m);for(let w of[0,1])a(l,p,w,.064,w?.0185:.015,[p*.003,.0062,w?-.005:-.015],s,w?-.1:.1)}}});function a(s,l,h,u,A,f,c,m){let d=c===So?7:12,g=-1;for(let p=0;p<=d;p++){let w=p/d,b=A*(c===So?Va(Ka*(.08+.88*w))**.7:Xr(1,.22+3.2*w)**.7*(1-$r(0,(w-.72)/.28)**2.2)**.5*(h?1-.25*w:.78+.22*w)),v=-m*u*w,E=[.38,-.62].map(B=>o(n,[f[0]+l*w*u,f[1]+.04*u*Va(w*Ka),f[2]+v-B*b],[0,1,0],[s,l*(1+h),w,c],[w*u,B*b,B>0?0:1]));g>=0&&n.index.push(g,g+1,E[0],g+1,E[1],E[0]),g=E[0]}}let i=s=>{let l=new ot;for(let[h,u,A]of[["position",3,s.pos],["normal",3,s.nor],["part",4,s.part],["ink",3,s.ink]])l.setAttribute(h,new De(A,u));return l.setIndex(s.index),l.boundingSphere=new Ut(new j,1e4),l};return{solid:i(t),clear:i(n)}}var Hg=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,O1=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,Ng=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,Pg=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${O1}
${Ng}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),Gg=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${O1}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function q1({scene:e,phone:t=!1}){let n=t?W1.light:W1.full,o=n.length,a=Array.from({length:o},()=>new vt),i=Array.from({length:o},()=>new vt),s={value:0},{solid:l,clear:h}=Fg(n),u={flyAt:{value:a},flyHow:{value:i},flyClock:s},A=(g,p,w)=>{let b=new Ie(g,new zt({uniforms:u,vertexShader:Hg(o),fragmentShader:p,side:ct,fog:!1,...w}));return b.frustumCulled=!1,b.visible=!1,b.matrixAutoUpdate=!1,e.add(b),b},f=A(l,Pg,{}),c=A(h,Gg,{transparent:!0,depthWrite:!1});f.name="insects",c.name="insect_wings",c.renderOrder=3;let m=g=>n.flatMap((p,w)=>(g==="butterfly"?p<6:p===g)?[w]:[]);function d(g,p,w,b,v,E,B,r,x=1){a[g].set(p,w,b,v),i[g].set(E,B,r,x)}return{mesh:f,wings:c,roll:n,of:m,pose:d,at:a,how:i,clock:s,held:!1,away:g=>{i[g].w=0},show(){f.visible=i.some(g=>g.w>0),c.visible=n.some((g,p)=>g>=So&&i[p].w>0)}}}var Wg=e=>Math.min(1,Math.max(0,e));function jo(e){let t=Wg(e);return t*t*(3-2*t)}function V1(e,t,n,o,a=.02){let i=n-a;if(!e||i<-.05||i>.055)return n;let s=(t-e.x0)/e.cw-.5,l=(o-e.z0)/e.ch-.5,h=Math.floor(s),u=Math.floor(l),A=e.N;if(h<2||h>=A-3||u<2||u>=A-3)return n;let f=s-h,c=l-u,m=0;for(let g=0,p=h-2+A*(u-2);g<6;g++,p+=A){let w=g===0?1-c:g===1?4-3*c:g===2?6-2*c:g===3?4+2*c:g===4?1+3*c:c,b=e.h;m+=w*((1-f)*b[p]+(4-3*f)*b[p+1]+(6-2*f)*b[p+2]+(4+2*f)*b[p+3]+(1+3*f)*b[p+4]+f*b[p+5])}let d=m/256-n;return n+Math.max(-.011,Math.min(.011,d))*jo((.054-i)/.035)*jo((i+.05)/.031)*jo((.036-Math.abs(d))/.02)}function oc(e,t){let n=Math.sqrt(Math.min((e-10.75)**2+(t-15.08)**2,(e+8.9)**2+(t+18.1)**2)),o=.57*Math.sin(.63*e+.42*t)+.43*Math.sin(1.37*t-.89*e+1.6);return 1-jo((n-1.16)/1.81)*(1-.68*jo((o-.22)/.69))}function K1(e,t){let n=jo((t-13.55)/1.67),o=10.6-.29*jo((t-11.45)/2.75)+.06*n;return Math.abs(e-o)-(.27+.13*n)}function Y1(e,t){return Math.max(11.85-t,t-15.66,K1(e,t))}function Ug(e,t){let n=e<10.45?1.7:4.4,o=jo((t-12.2)/.9);return K1(e,t)+o*(.085*Math.sin(2.7*t+n)+.045*Math.sin(6.1*t+2.3*n))-.4*jo((t-14.05)/1.05)}function j1(e,t){return jo((t-11.65)/1.3)*jo((15.7-t)/.45)*(1-jo(Ug(e,t)/.31))}function J1(e){return .02+.0027*Math.sin(.89*e)+.00125*Math.sin(1.53*e+.52)+55e-5*Math.sin(.49*e+2.2)}var gt={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},Vl=`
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
`,Kl=Vl+`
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
`,X1=`
${Kl}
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
`;var{sin:Lo,cos:Cr,PI:jl,min:Og,max:qg,abs:Jl,hypot:$1,sqrt:eu}=Math,ja=2*jl,Vg=(e,t,n)=>e+(t-e)*n,nc=[36,52],kn=.02,Xl=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],Kg=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],Yg=(e,t)=>{let n=e-gt.centre[0],o=t-gt.centre[1];return Jl(n*gt.axis[0]+o*gt.axis[1])<5.5&&Jl(o*gt.axis[0]-n*gt.axis[1])<2.4},Z1=[-.72,-.17];function tu(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let a of Xl){let i=[];for(let s=0;s<9e3&&i.length<a.pads;s++){let l=n()*ja,h=a.r*eu(n()),u=a.at[0]+Cr(l)*h*1.25,A=a.at[1]+Lo(l)*h,f=n()*ja,c=n(),m=e(u,A);if(m==null||m<Z1[0]||m>Z1[1]||Kg.some(([g,p,w])=>$1(u-g,A-p)<w)||Yg(u,A))continue;let d=.085+.085*c**1.3;i.some(g=>$1(g[0]-u,g[2]-A)<.98*(g[3]+d))||i.push([u,m,A,d,f,c])}o.push(...i)}return{pads:o}}function ou(e,{level:t,time:n},o=!1){let a=tu(e).pads,i=[],s=[],l=[],h=[],u=o?16:22,A=(g,p,w)=>(i.push(...g),s.push(p[0],p[1]),l.push(...w),i.length/3-1);for(let[g,,p,w,b,v]of a){let E=v>.82?.02:.004,B=[0,.5,.86,1],r=i.length/3;B.forEach((x,y)=>{for(let I=0;I<=u;I++){let S=b+.2+(ja-.4)*I/u,Q=1+.03*Lo(S*5+v*30)+.02*Lo(S*9),T=w*x*(y?Q:0),M=y?1:0;A([g+Cr(S)*T*M,kn+.007+E*x**4*(1+.5*Lo(S*3+v*9))+.0025*x*x*Lo(S*4+v*20),p+Lo(S)*T*M],[g,p],[v*.9,(S-b)/ja,x])}});for(let x=0;x<B.length-1;x++)for(let y=0;y<u;y++){let I=r+x*(u+1)+y;x&&h.push(I,I+1,I+u+1),h.push(I+1,I+u+2,I+u+1)}}let f=a.filter((g,p)=>p%4===1&&g[5]<.8);f.forEach(([g,,p,w,b,v],E)=>{let B=b+3,r=g+Cr(B)*w*1.05,x=p+Lo(B)*w*1.05,y=.07+.02*(v*7.3%1),I=E%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([Q,T,M,k,C],R)=>{for(let _=0;_<Q;_++){let L=b+(_+R*.37)/Q*ja,H=y*T,D=Vg(1.35,M,I),z=Cr(L),G=Lo(L),W=i.length/3;for(let F=0;F<=3;F++)for(let N=-1;N<=1;N++){let P=F/3,U=k/.024*.3*y*Lo(jl*Og(1,.12+P*.8))**.8*(F===3?.1:1)*N,q=H*Lo(D)*P+H*.22*P*P-H*.16*(1-Jl(N))*Lo(jl*P);A([r+z*(H*Cr(D)*P+.006)-G*U,kn+.012+.004*R+q,x+G*(H*Cr(D)*P+.006)+z*U],[g,p],[C+v*.9,N,P])}for(let F=0;F<3;F++)for(let N=0;N<2;N++){let P=W+F*3+N;h.push(P,P+1,P+3,P+1,P+4,P+3)}}}),I===1)for(let Q=0;Q<14;Q++){let T=Q*2.4,M=.004+.016*eu(Q/14),k=Cr(T),C=Lo(T),R=kn+.03+.014*(1-Q/20),_=i.length/3;A([r+k*M*.5-C*.002,kn+.018,x+C*M*.5+k*.002],[g,p],[3,0,0]),A([r+k*M*.5+C*.002,kn+.018,x+C*M*.5-k*.002],[g,p],[3,0,0]),A([r+k*M*1.3,R,x+C*M*1.3],[g,p],[3,0,1]),h.push(_,_+1,_+2)}});let c=new ot;c.setAttribute("position",new De(i,3)),c.setAttribute("floats",new De(s,2)),c.setAttribute("made",new De(l,3)),c.setIndex(h),c.computeVertexNormals();{let g=c.attributes.normal;for(let p=0;p<g.count;p++)g.getY(p)<0&&g.setXYZ(p,-g.getX(p),-g.getY(p),-g.getZ(p))}let m=new ft({side:ct});m.name="water_lilies",m.customProgramCacheKey=()=>"water-lilies",m.onBeforeCompile=g=>{Object.assign(g.uniforms,{lilyLevel:t,lilyTime:n}),g.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+g.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${kn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(kn-.05).toFixed(3)}, floats.y), smoothstep(${nc[0].toFixed(1)}, ${nc[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),g.fragmentShader=`varying vec3 vLily;
`+g.fragmentShader.replace("#include <color_fragment>",jg)};let d=new Ie(c,m);return d.name="water_lilies",d.userData.pads=a.length,d.userData.flowers=f.length,c.computeBoundingSphere(),d}var Yl={toward:[-.866,-.5],run:1.02};function nu(e,{level:t},n=!1){let o=n?9:14,a=[],i=[],s=[];for(let[A,,f,c,m]of tu(e).pads){let d=qg(.03,kn-e(A,f)),g=d*Yl.run;for(let[p,w,b,v,E,B]of[[-.012,-.008,1.02,1.2,0,.34],[Yl.toward[0]*g,Yl.toward[1]*g,.84,1.1+.35*d,d/1.33,.52*Math.exp(-d*.9)]]){let r=a.length/3,x=A+p,y=f+w,I=(S,Q,T)=>{a.push(x+Cr(Q)*c*S,kn+.0035,y+Lo(Q)*c*S),i.push(E,T)};I(0,0,B);for(let[S,Q]of[[b*.82,B],[b*v,0]])for(let T=0;T<o;T++)I(S,m+T/o*ja,Q);for(let S=0;S<o;S++){let Q=r+1+S,T=r+1+(S+1)%o;s.push(r,T,Q,Q,T,Q+o,T,T+o,Q+o)}}}let l=new ot;l.setAttribute("position",new De(a,3)),l.setAttribute("shade",new De(i,2)),l.setIndex(s),l.computeBoundingSphere();let h=new zt({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:ct,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${kn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(nc[0]*.7).toFixed(1)}, ${nc[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),u=new Ie(l,h);return u.name="lily_shade",u.renderOrder=2,u}var jg=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var $n=.02,$l=new j(14,0,0),Ja={c:new j(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function ru(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Xa=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function rc(e,t={},{side:n=ct,blending:o=Vf}={}){return new zt({uniforms:{uColor:{value:new lt},uColor2:{value:new lt},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function au({scene:e,camera:t,groundY:n,still:o=!1,lightTier:a=!1,seed:i=Math.random()*1e9|0}){let s=ru(i),l=(J,X)=>J+(X-J)*s(),h=0,u=new j,A=new j;function f(J,X,ce=.7){t.getWorldDirection(u),u.y=0,u.lengthSq()<1e-6&&u.set(0,0,-1),u.normalize();let we=Math.atan2(u.x,u.z)+(s()-.5)*ce,Ee=l(J,X);return new j(t.position.x+Math.sin(we)*Ee,0,t.position.z+Math.cos(we)*Ee)}let c=q1({scene:e,phone:a}),m=c.of("butterfly").map(J=>({id:J,ph:s()*10,pos:new j,vel:new j,goal:null,rest:0,h:.85,yaw:s()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),d=[],g={x0:-14,x1:38,z0:-20,z1:18},p=()=>!1;function w(J,X,ce){for(let we=0;we<30;we++){let Ee=J?new j(J.x+l(-ce,ce),0,J.z+l(-ce,ce)):new j(l(g.x0,g.x1),0,l(g.z0,g.z1));if(!(J&&Math.hypot(Ee.x-J.x,Ee.z-J.z)<X)&&n(Ee.x,Ee.z)>.25&&!p(Ee.x,Ee.z))return Ee}return null}let b=!1,v=!1,E=l(15,35);function B(J){let X=m[0],ce=J?new j(J.x,0,J.z):w(f(5,8,.3),0,1.5);return ce?(X.pos.set(ce.x,n(ce.x,ce.z)+X.h,ce.z),X.goal=w(ce,1,3),v=!0,!0):!1}let r=(J,X)=>(J[0]-X[0])**2+(J[1]-X[1])**2+(J[2]-X[2])**2;function x(J,X){let ce=d.filter(we=>we[3]>1&&!m.some(Ee=>Ee!==J&&Ee.perch&&r(Ee.perch,we)<.06));return ce.length?(J.perch=X||ce[Math.floor(s()*ce.length)],J.sat=0,J.stay=l(9,26),!0):!1}function y(J,X,ce,we){let Ee=J.perch,Le=A.set(Ee[0]-J.pos.x,0,Ee[2]-J.pos.z),Ze=Le.length(),Tt=Ee[1]+.012;if(J.sat){J.sat+=X,J.pos.lerp(A.set(Ee[0],Tt,Ee[2]),Math.min(1,X*5));let Qt=.16+1.3*Xa(-.1,.75,Math.sin(ce*.55)+.35*Math.sin(ce*1.9));J.open+=(Qt-J.open)*Math.min(1,X*3.2),(J.sat>J.stay||t.position.distanceToSquared(J.pos)<.12)&&(J.perch=null,J.rest=0,J.goal=w(J.pos,2,6)||w()||J.goal,J.vel.set(0,0,.6))}else{let Qt=Math.min(1.1,.25+Ze*.9),Bo=Math.atan2(Le.z,Le.x)+Math.min(1,Ze)*(.8*Math.sin(ce*.9)+.5*Math.sin(ce*2.3));J.vel.lerp(A.set(Math.cos(Bo)*Qt,0,Math.sin(Bo)*Qt),Math.min(1,X*4)),Ze<.25?(J.pos.x+=(Ee[0]-J.pos.x)*Math.min(1,X*3.5),J.pos.z+=(Ee[2]-J.pos.z)*Math.min(1,X*3.5)):J.pos.addScaledVector(J.vel,X);let Dt=Tt+Math.min(.7,Ze*.6)+.06*Math.sin(ce*3.1)*Math.min(1,Ze);J.pos.y+=(Dt-J.pos.y)*Math.min(1,X*3),J.vel.lengthSq()>1e-4&&Ze>.12&&(J.yaw=Math.atan2(-J.vel.x,-J.vel.z)),J.open=.22+1.02*(.5+.5*Math.sin(ce*24)),Ze<.02&&Math.abs(Tt-J.pos.y)<.02&&(J.sat=.001)}c.pose(J.id,J.pos.x,J.pos.y,J.pos.z,J.yaw,.03*Math.sin(ce*1.3),J.sat?.22:.1,J.open,we)}let I=c.of(So).map(J=>({id:J,from:null,to:null,t0:0,fly:1,hold:1,ph:s()*9,yaw:0}));function S(J){let X=J.to||d[Math.floor(s()*d.length)],ce=null;for(let we=0;we<14;we++){let Ee=d[Math.floor(s()*d.length)],Le=r(Ee,X);Le>.004&&!I.some(Ze=>Ze.to===Ee)&&(!ce||Le<r(ce,X)&&s()<.85)&&(ce=Ee)}J.from=X,J.to=ce||X,J.t0=h,J.fly=.7+Math.sqrt(r(J.from,J.to))/.85,J.hold=l(1.2,5)}function Q(){if(!d.length||o&&!T){I.forEach(J=>c.away(J.id));return}for(let J of I){(!J.to||h-J.t0>J.fly+J.hold)&&S(J);let X=Math.min(1,(h-J.t0)/J.fly),ce=Xa(0,1,X),we=Math.sin(X*Math.PI),Ee=h*1.7+J.ph,Le=[0,1,2].map(Qt=>J.to[Qt]-J.from[Qt]),Ze=X>=1,Tt=Ze?.9*Math.sin(Ee*.8):0;if(X<.85&&Le[0]*Le[0]+Le[2]*Le[2]>1e-4){let Qt=Math.atan2(-Le[0],-Le[2]);J.yaw+=Math.atan2(Math.sin(Qt-J.yaw),Math.cos(Qt-J.yaw))*.12}c.pose(J.id,J.from[0]+Le[0]*ce+.05*we*Math.sin(Ee*3.1),J.from[1]+Le[1]*ce+.012+we*(.07+.05*Math.sin(Ee*2.3)),J.from[2]+Le[2]*ce+.05*we*Math.cos(Ee*2.7),J.yaw+Tt,.1*we*Math.sin(Ee*3.1),Ze?.35+.08*Math.sin(Ee*4):-.12,Ze?0:1)}}let T=!1;function M(J){if(b||(b=!0,m.forEach(X=>{let ce=w();ce&&(X.pos.set(ce.x,n(ce.x,ce.z)+.85,ce.z),X.goal=w(ce,2,8))})),o&&!v){m.forEach(X=>c.away(X.id));return}if(!o&&h>=E){let X=m[Math.floor(s()*m.length)],ce=w(f(4,9,.5),0,1.5);ce&&(X.goal=ce),E=h+l(30,70)}m.forEach((X,ce)=>{if(!X.goal)return;let we=h+X.ph,Ee=!o||X===m[0]||X.stay>1e5?1:0;if(X.perch){y(X,J,we,Ee);return}let Le=A.set(X.goal.x-X.pos.x,0,X.goal.z-X.pos.z),Ze=Le.length();if(Ze<.6&&(X.rest+=J,X.rest>l(.5,3))){if(d.length&&s()<.3&&x(X))return;X.goal=s()<.75?w(X.pos,2,7)||X.goal:w()||X.goal,X.rest=0}let Tt=Math.atan2(Le.z,Le.x)+1.1*Math.sin(we*.9)+.6*Math.sin(we*2.3+ce),Qt=(Ze<.6?.35:1.1)*(.75+.35*Math.sin(we*3.1));if(X.vel.lerp(new j(Math.cos(Tt)*Qt,0,Math.sin(Tt)*Qt),Math.min(1,J*3)),p(X.pos.x,X.pos.z)){let Kt=w();Kt&&(X.pos.set(Kt.x,n(Kt.x,Kt.z)+X.h,Kt.z),X.goal=w(Kt,2,8)||Kt)}else p(X.pos.x+X.vel.x*J,X.pos.z+X.vel.z*J)?(X.vel.multiplyScalar(-.6),X.goal=w(X.pos,2,7)||w()||X.goal):X.pos.addScaledVector(X.vel,J);p(X.goal.x,X.goal.z)&&(X.goal=w(X.pos,2,7)||w()||X.goal);let Bo=Math.sin(we*24)*(Math.sin(we*.7+ce)>-.55?1:.12),Dt=n(X.pos.x,X.pos.z);!(Dt>.1)&&X.goal&&(X.goal=w(X.pos,0,4)||w()),X.pos.y+=(Math.max(Dt,.02)+X.h+.3*Math.sin(we*.8+ce)+.08*Bo-X.pos.y)*Math.min(1,J*4),X.vel.lengthSq()>1e-6&&(X.yaw=Math.atan2(-X.vel.x,-X.vel.z)),X.open=.22+1.02*(.5+.5*Bo),c.pose(X.id,X.pos.x,X.pos.y,X.pos.z,X.yaw,.15*Math.sin(we*1.7),.12,X.open,Ee)})}let k=c.of(Ya).map(J=>({id:J,pos:new j,yaw:0,from:new j,to:new j,t0:0,hold:0})),C=null,R=l(8,18);function _(){t.getWorldDirection(u);let J=Xl.filter(({at:[X,ce]})=>{let we=X-t.position.x,Ee=ce-t.position.z,Le=Math.hypot(we,Ee);return Le>2&&Le<24&&(we*u.x+Ee*u.z)/Le>.3});if(J.length){let{at:[X,ce]}=J[Math.floor(s()*J.length)];return new j(X,$n,ce)}for(let X=0;X<24;X++){let ce=f(3,16,1.1),we=n(ce.x,ce.z);if(we>-.25&&we<.18)return ce.y=Math.max(we,$n),ce}return null}function L(J){let X=J||_();if(!X)return!1;let ce=s()<.6?1:2;return C={t0:h,dur:l(26,48),c:X,n:ce},k.forEach((we,Ee)=>{we.from.set(X.x+l(-1,1),X.y+l(.9,1.4),X.z+l(-1,1)),we.to.copy(we.from),we.t0=h,we.hold=l(.6,2),we.pos.copy(we.from),Ee>=ce&&c.away(we.id)}),!0}function H(){if(!C){!o&&h>=R&&!L()&&(R=h+10);return}let J=h-C.t0;if(J>C.dur){C=null,k.forEach(X=>c.away(X.id)),R=h+l(14,40);return}k.forEach((X,ce)=>{if(ce>=C.n)return;let we=(h-X.t0)/.45;if(we>=1&&h-X.t0>.45+X.hold){X.from.copy(X.pos);let Tt=C.c;X.to.set(Tt.x+l(-2.2,2.2),0,Tt.z+l(-2.2,2.2)),X.to.y=Math.max(n(X.to.x,X.to.z),$n)+l(.85,1.5),J>C.dur-2&&(X.to.y+=6),X.t0=h,X.hold=l(.5,2.2)}let Ee=Xa(0,1,Math.min(1,we));X.pos.lerpVectors(X.from,X.to,Ee),X.pos.y+=.02*Math.sin(h*7+ce);let Le=X.to.clone().sub(X.from);if(Le.lengthSq()>1e-6){let Tt=Math.atan2(-Le.x,-Le.z);X.yaw+=Math.atan2(Math.sin(Tt-X.yaw),Math.cos(Tt-X.yaw))*.2}let Ze=we>0&&we<1?Math.sin(we*Math.PI):0;c.pose(X.id,X.pos.x,X.pos.y,X.pos.z,X.yaw,.12*Math.sin(h*2.1+ce)*(1-Ze),-.3*Ze,1,Math.max(0,Math.min(1,J/.8,(C.dur-J)/.8)))})}let D=P1({scene:e,camera:t,rand:s}),z=l(4,7),G=new po,W=new tt,F=new j(10,$n+.4,0),N=(J,X)=>{let ce=n(J,X);return ce===0||ce<-.2},P=[0,1,2,3,4,5,6,7].map(J=>[7*Math.cos(J*Math.PI/4),7*Math.sin(J*Math.PI/4)]),U=[10.75,15.08],q=J=>N(J.x,J.z)&&Math.hypot(J.x-U[0],J.z-U[1])>20&&P.every(([X,ce])=>n(J.x+X,J.z+ce)<.05),V=J=>[0,1,2,3,4,5,6,7].some(X=>{let ce=X*Math.PI/4;return[11,16,21].some(we=>n(J.x+Math.cos(ce)*we,J.z+Math.sin(ce)*we)>.05)});function O(){for(let J=0;J<80;J++){let X=new j(l(-40,62),$n+.4,l(-38,48)),ce=X.distanceTo(t.position);if(G.containsPoint(X)&&ce>8&&ce<F.distanceTo(t.position)+4&&q(X)&&V(X))return X}for(let J=0;J<24;J++){let X=f(12,40,.8);if(q(X))return X}return null}function Y(J){t.updateMatrixWorld(),W.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),G.setFromProjectionMatrix(W);let X=J||O();if(!X)return!1;let ce=s()<.35?1:s()<.55?2:3,we=[X];for(let Ee=1;Ee<ce;Ee++)we.push(s()<.45?we[Ee-1]:O()||we[Ee-1]);return D.school(we)}let te=!1;function ee(J){if(te=J,J)for(let X of[...D.fishes,...Object.values(D.parts).flat().map(ce=>ce.mesh)])X&&(X.visible=!1)}function ae(J){te||(D.update(J),!D.active&&!o&&h>=z&&(z=h+(Y()?l(12,22):2)))}let oe=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,Z=Array.from({length:5},()=>{let J=rc(oe),X=new Ie(new Do(.13,.21),J);return X.visible=!1,e.add(X),{l:X,m:J,st:null}}),$=l(4,10);function me(J){let X=Z.find(Le=>!Le.st);if(!X)return;let ce=l(0,Math.PI*2),we=Ja.r*Math.sqrt(s()),Ee=J||new j(Ja.c.x+Math.cos(ce)*we,l(Ja.y0,Ja.y1),Ja.c.z+Math.sin(ce)*we);X.st={t0:h,p0:Ee.clone(),fall:l(.55,.85),sway:l(.25,.5),per:l(1.3,2.2),ph:l(0,6),spin:l(2,5),drift:new Fe(l(.15,.45),l(-.15,.15)),landed:-1},X.m.uniforms.uColor.value.set(s()<.6?"#7d9a3c":s()<.5?"#b7a640":"#a7863a"),X.l.visible=!0,X.l.position.copy(Ee)}function he(){!o&&h>=$&&(t.position.distanceTo(Ja.c)<70&&me(),$=h+l(6,16)),Z.forEach(J=>{let X=J.st;if(!X)return;let ce=h-X.t0;if(X.landed<0){let we=X.p0.y-X.fall*ce,Ee=X.p0.x+X.drift.x*ce+X.sway*Math.sin(ce*6.283/X.per+X.ph),Le=X.p0.z+X.drift.y*ce+X.sway*.6*Math.cos(ce*6.283/X.per+X.ph),Ze=n(Ee,Le)+.03;J.l.position.set(Ee,Math.max(we,Ze),Le),J.l.rotation.set(ce*X.spin,ce*X.spin*.7+X.ph,.9*Math.sin(ce*6.283/X.per+X.ph)),we<=Ze&&(X.landed=h,J.l.rotation.set(-Math.PI/2+l(-.3,.3),0,l(0,6)))}else{let we=(h-X.landed)/6;J.m.uniforms.uAlpha.value=1-Xa(.5,1,we),we>1&&(J.st=null,J.l.visible=!1,J.m.uniforms.uAlpha.value=1)}})}let ue=1.45;function ge(){let J=[],X=[],ce=[],we=[],Ee=[],Le=at=>new lt(at),Ze=Le("#f3f4f2"),Tt=Le("#a4adb5"),Qt=Le("#e9bd3c"),Bo=Le("#1c1c1c");function Dt(at,Gt,Io,Zt){return J.push(at[0],at[1],at[2]),X.push(Gt.r,Gt.g,Gt.b),ce.push(Io),we.push(Zt[0],Zt[1],Zt[2]),J.length/3-1}function io(at,Gt,Io,Zt,Yt,gr,Sn=12,Hr=10,yl=0){let F2=J.length/3;for(let Nr=0;Nr<=Hr;Nr++){let Qa=Nr/Hr*Math.PI,Wn=Math.cos(Qa),Ra=Math.sin(Qa);for(let wl=0;wl<=Sn;wl++){let Wf=wl/Sn*Math.PI*2,El=Ra*Math.cos(Wf),bl=Ra*Math.sin(Wf),H2=typeof gr=="function"?gr(El,bl,Wn):gr,Uf=1-yl*Math.max(0,-Wn);Dt([El*Zt*Uf,Gt+bl*Yt*Uf,at+Wn*Io],H2,-9,[El/Zt,bl/Yt,Wn/Io].map((N2,Y5,P2)=>N2/Math.hypot(...P2)))}}for(let Nr=0;Nr<Hr;Nr++)for(let Qa=0;Qa<Sn;Qa++){let Wn=F2+Nr*(Sn+1)+Qa,Ra=Wn+Sn+1;Ee.push(Wn,Ra,Wn+1,Wn+1,Ra,Ra+1)}}io(0,0,.26,.062,.06,(at,Gt)=>Gt>.35&&Math.abs(at)<.85?Tt:Ze,12,10,.45),io(.265,.04,.06,.042,.045,(at,Gt,Io)=>Io>.2&&Gt>.25&&Math.abs(at)>.55&&Math.abs(at)<.85?Bo:Ze,8,6),io(.345,.03,.05,.012,.016,Qt,6,5);{let at=J.length/3,Gt=[0,1,0];Dt([0,.012,-.18],Ze,-9,Gt),Dt([-.065,.006,-.33],Ze,-9,Gt),Dt([.065,.006,-.33],Ze,-9,Gt),Dt([0,.006,-.315],Ze,-9,Gt),Ee.push(at,at+1,at+3,at,at+3,at+2)}let Kt=ue/2,Vo=.36,xl=at=>at<Vo?.06+.04*at/Vo:.1-.62*(at-Vo),L2=at=>at<Vo?-.12+.005*at/Vo:-.115-.3*(at-Vo);for(let at of[1,-1]){let Gt=J.length/3,Io=14;for(let Zt=0;Zt<=Io;Zt++){let Yt=.05+(Kt-.05)*Zt/Io,gr=xl(Yt),Sn=L2(Yt),Hr=Math.max(0,(Yt-(Kt-.16))/.16),yl=Sn+(gr-Sn)*Math.pow(Hr,1.5)*.92;Dt([at*Yt,.03,gr],Ze,at*Yt,[0,1,0]),Dt([at*Yt,.03,yl],Ze,at*Yt,[0,1,0])}for(let Zt=0;Zt<Io;Zt++){let Yt=Gt+2*Zt;Ee.push(Yt,Yt+1,Yt+2,Yt+1,Yt+3,Yt+2)}}for(let at=0;at<Ee.length;at+=3){let[Gt,Io,Zt]=[Ee[at],Ee[at+1],Ee[at+2]];if(ce[Gt]===-9)continue;let Yt=J[Io*3]-J[Gt*3],gr=J[Io*3+2]-J[Gt*3+2],Sn=J[Zt*3]-J[Gt*3],Hr=J[Zt*3+2]-J[Gt*3+2];gr*Sn-Yt*Hr<0&&(Ee[at+1]=Zt,Ee[at+2]=Io)}let Fr=new ot;return Fr.setAttribute("position",new De(J,3)),Fr.setAttribute("color",new De(X,3)),Fr.setAttribute("span",new De(ce,1)),Fr.setAttribute("normal",new De(we,3)),Fr.setIndex(Ee),Fr.boundingSphere=new Ut(new j,1),Fr}let le=`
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
    }`,ze=ge(),ke=5,se=new zt({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new j(.84,.24,.485).normalize()}},vertexShader:le,fragmentShader:Me,side:ct,fog:!1}),pe=new Ot;pe.visible=!1,e.add(pe);let re=Array.from({length:ke},()=>{let J=se.clone(),X=new Ie(ze,J);return X.frustumCulled=!1,pe.add(X),{g:X,m:J,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:s()*6.28}}),ie=null,Ce=l(6,12),Se=new j,Be=new j,_e=new j,ne=new j,ve=new j,Ae=new j,Qe=new tt,K=new j(0,1,0),fe=new eo,be=new j(0,0,1);function Te(){t.getWorldDirection(u),u.y=0,u.lengthSq()<1e-6&&u.set(0,0,-1),u.normalize();let J=$l.clone().sub(t.position).setY(0);J.lengthSq()<1&&J.copy(u),J.normalize();let X=new j(-J.z,0,J.x),ce=$l.clone().addScaledVector(J,l(80,110)).addScaledVector(X,l(-5,15)).setY(0),we=s()<.35,Ee=$l.clone().addScaledVector(X,we?l(2,16):l(24,34)).addScaledVector(J,l(-8,8)).setY(0),Le=2+Math.floor(s()*(ke-2)),Ze=ce.distanceTo(Ee),Tt=X.clone().multiplyScalar(.12).addScaledVector(J,-1).normalize(),Qt=l(3.4,4.4),Bo=l(5,9);ie={t0:h,n:Le,from:ce,mid:Ee,L1:Ze,on:Tt,speed:Qt,hold:Bo,h0:l(12,16),h1:l(9,13),dur:Bo+3+(Ze+60)/Qt},re.forEach((Dt,io)=>{Dt.g.visible=io<Le,Dt.r=l(5,10),Dt.w=(s()<.75?1:-1)*l(6.5,8.5)/Dt.r,Dt.ph=l(0,6.28),Dt.y=l(-2,2),Dt.bout=h+l(0,6),Dt.boutLen=l(1.6,3.2),Dt.off=[l(-6,6),l(-6,6)]}),pe.visible=!0}function Re(J,X,ce){let we=X-ie.hold,Ee=.3*X+(we<=0?0:we<6?ie.speed*we*we/12:ie.speed*(we-3)),Le=Ee<ie.L1?ie.from.clone().lerp(ie.mid,Ee/ie.L1):ie.mid.clone().addScaledVector(ie.on,Ee-ie.L1),Ze=Math.min(1,Ee/ie.L1),Tt=ie.h0+(ie.h1-ie.h0)*Ze*Ze*(3-2*Ze),Qt=J.ph+J.w*X;return ce.set(Le.x+J.off[0]+J.r*Math.cos(Qt),Tt+J.y+.8*Math.sin(X*.4+J.ph),Le.z+J.off[1]+J.r*Math.sin(Qt))}function nt(){if(!ie)if(!o&&h>=Ce)Te();else return;let J=h-ie.t0;if(J>ie.dur){ie=null,pe.visible=!1,Ce=h+l(25,50);return}for(let X=0;X<ie.n;X++){let ce=re[X];Re(ce,J,ce.g.position),Re(ce,J-.1,Se),Re(ce,J+.1,Be),Ae.subVectors(Be,Se).multiplyScalar(5),_e.copy(Be).add(Se).addScaledVector(ce.g.position,-2).multiplyScalar(100),Qe.lookAt(Ae,ve,K),ce.g.quaternion.setFromRotationMatrix(Qe),ne.setFromMatrixColumn(Qe,0),ce.g.quaternion.multiply(fe.setFromAxisAngle(be,-Math.atan2(_e.dot(ne),9.8))),ce.g.scale.setScalar(Math.min(1.5,Math.max(1,ce.g.position.distanceTo(t.position)/90))),h>ce.bout+ce.boutLen&&(ce.bout=h+l(3,9),ce.boutLen=l(1.4,3));let we=Xa(ce.bout,ce.bout+.3,h)*(1-Xa(ce.bout+ce.boutLen-.3,ce.bout+ce.boutLen,h)),Ee=(h-ce.bout)*2.6*6.283+ce.flapPh,Le=Math.sin(Ee);ce.m.uniforms.uArm.value=.13+.03*Math.sin(h*.7+X)+we*.48*Le,ce.m.uniforms.uHand.value=-.22+we*(.3*Math.sin(Ee-.7)-.05)}}let We=new Ot,et=new zt({uniforms:{uSun:{value:new j(.84,.24,.48).normalize()}},vertexShader:"varying vec3 vN, vV; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 uSun; varying vec3 vN, vV;
      void main(){ vec3 n = normalize(vN); float f = pow(1. - abs(dot(n, vV)), 2.);
        float spec = pow(max(dot(reflect(-uSun, n), vV), 0.), 40.);
        vec3 c = mix(vec3(.18, .36, .26), vec3(.55, .78, .62), f) + vec3(1., .97, .9) * spec * 1.4;
        gl_FragColor = vec4(c, .55 + .4 * f + spec);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1}),de=new Ie(new jt(.038,.04,.17,14,1,!1),et),Pe=new Ie(new jt(.016,.038,.045,14,1,!0),et);Pe.position.y=.1075;let Ge=new Ie(new jt(.015,.016,.05,12,1,!0),et);Ge.position.y=.155;let rt=new Ie(new jt(.0135,.0125,.03,10),new ft({color:"#9a7350"}));rt.position.y=.185;let qe=new Ie(new jt(.018,.018,.12,10),new ft({color:"#e8dcc0"}));qe.position.y=0;let mt=new Ie(new jt(.0195,.0195,.008,10),new ft({color:"#a8423a"})),dt=new Ot;dt.add(qe,mt,de,Pe,Ge,rt),dt.rotation.z=Math.PI/2-.12,We.add(dt);let At=rc(`
    vec2 q = abs(p - .5) * 2.;
    float s = max(1. - smoothstep(.0, .08, q.y) * 1. - q.x, 0.) + max(1. - smoothstep(.0, .08, q.x) - q.y, 0.);
    o.a = clamp(s + (1. - smoothstep(.0, .35, length(q))) * .8, 0., 1.);
    o.rgb = vec3(1., .98, .9);`,{},{blending:Kf}),it=new Ie(new Do(.4,.4),At);it.visible=!1,We.scale.setScalar(2.6),e.add(We,it),We.visible=!1;let Eo=0,Vt=`
    vec2 q = (p - .5) * 2.; float r = length(q * vec2(1., 2.6));
    float body = 1. - smoothstep(.30, .46, r);
    o.a = body * .34 * uAlpha; o.rgb = vec3(.10, .20, .17);`,ho=`
    vec2 q = (p - .5) * 2.; float r = length(q), an = atan(q.y, q.x);
    float rr = r + .006 * sin(an * 3. + uColor2.r * 30.) + .004 * sin(an * 5. - uColor2.r * 11.);
    float crest = exp(-pow((rr - .80) / .03, 2.)), trough = exp(-pow((rr - .73) / .04, 2.));
    o.a = (crest * .15 + trough * .12) * uAlpha * (1. - smoothstep(.92, 1., r));
    o.rgb = mix(vec3(.24, .31, .35), vec3(.86, .90, .92), crest / max(crest + trough, .001));`,Lr=[0,1].map(()=>{let J=rc(ho);J.uniforms.uColor2.value.setRGB(s(),0,0);let X=new Ie(new Do(1,1).rotateX(-Math.PI/2),J);return X.visible=!1,e.add(X),{r:X,m:J}}),qo=rc(Vt),bo=new Ie(new Do(2.2,2.2).rotateX(-Math.PI/2),qo);bo.visible=!1,e.add(bo);let Cn=null,pr=0,Ia=l(5,10),Ca=[-1e9,-1e9],Sa=[new Fe,new Fe];function bi(J){Cn=J,D.setRipples(J)}let Cs=new j(35,$n,23);function Ss(J){if(o||(Eo+=J),o&&!We.userData.shown){We.visible=!1,it.visible=!1,bo.visible=!1,Lr.forEach(io=>{io.r.visible=!1});return}let X=Eo*.004,ce=Cs.x+2*Math.sin(X*6.283)+.6*Math.sin(X*17.1),we=Cs.z+1.2*Math.sin(X*12.566+.7)+.4*Math.cos(X*23.3),Ee=2*6.283*Math.cos(X*6.283),Le=1.2*12.566*Math.cos(X*12.566+.7);We.visible=!0;let Ze=2*Math.PI/5.2,Tt=2*Math.PI/2.3,Qt=2*Math.PI/3.7;if(We.position.set(ce,$n+.005+.01*Math.sin(h*Ze)+.003*Math.sin(h*Tt+1),we),We.rotation.set(.012*Math.sin(h*Ze+1.4),Math.atan2(-Le,Ee)+.6*Math.sin(h*.05),.03*Math.sin(h*Qt+.5)),bo.visible=!0,bo.position.set(ce,$n+.006,we),bo.rotation.y=We.rotation.y,qo.uniforms.uAlpha.value=1,h>=Ia&&(pr=1-pr,Ca[pr]=h,Ia=h+l(7,14),Sa[pr].set(ce,we),Cn&&Cn[4+pr].set(ce,we,.5,.25)),Cn)for(let io of[0,1]){let Kt=h-Ca[io];Kt>4?Cn[4+io].w=0:Cn[4+io].z=.5+Kt}for(let io of[0,1]){let Kt=h-Ca[io],Vo=Lr[io];if(Vo.r.visible=Kt>=0&&Kt<4,Vo.r.visible){let xl=.45+.42*Kt;Vo.r.position.set(Sa[io].x,$n+.005,Sa[io].y),Vo.r.scale.setScalar(xl/.8*2),Vo.m.uniforms.uAlpha.value=.6*Math.min(1,Kt*3)*(1-Kt/4)}}let Bo=Math.max(0,Math.sin(h*.9))**24,Dt=t.position.distanceTo(We.position);it.visible=Bo>.02&&Dt<160,it.visible&&(it.position.copy(We.position).y+=.13,it.quaternion.copy(t.quaternion),it.scale.setScalar((.6+.4*Bo)*Math.max(1,Dt/25)),At.uniforms.uAlpha.value=Bo)}let Gn=null,Ms=!1;function Ma(){let J=t.position,X=(!o||Ms)&&!te&&J.x>6&&J.x<39&&J.y<9&&Math.abs(J.z)<18;if(!Gn&&X){let ce=ru(361),we=[];for(let Le=0;Le<(a?44:92);Le++){let Ze=12+17*ce(),Tt=15*ce()-8,Qt=n(Ze,Tt);Qt>.2&&we.push(Ze,Qt+.33,Tt)}if(!we.length)return;let Ee=new ot;Ee.setAttribute("position",new De(we,3)),Ee.computeBoundingSphere(),Ee.boundingSphere.radius+=2.5,Gn=new bA(Ee,new zt({uniforms:{seconds:{value:h}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),Gn.name="meadow_seeds",e.add(Gn)}Gn&&(Gn.visible=X,Gn.material.uniforms.seconds.value=h)}function Qs(J){c.held||(c.clock.value=h%512,M(J),Q(),H(),c.show())}function Bi(J){o||(h+=J),Ma(),Qs(J),ae(o?0:J),he(),nt(),Ss(J)}function Ii(J,X){J==="seeds"?(Ms=!0,Ma()):J==="butterflies"?B(X&&new j(...X)):J==="bees"?T=!0:J==="settle"?m.forEach((ce,we)=>{let Ee=d.filter(Le=>Le[3]>1)[we*9+3];Ee&&(v=!0,ce.goal=new j(...Ee),ce.pos.set(Ee[0],Ee[1]+.012,Ee[2]),ce.yaw=we*2.1,x(ce,Ee),ce.sat=.001,ce.stay=1e6,ce.pos.y=Ee[1])}):J==="dragonflies"?L(X&&new j(...X)):J==="fish"?Y(X&&new j(...X)):J==="leaf"?me(X&&new j(...X)):J==="flock"?Te():J==="bottle"&&(We.userData.shown=!0,X&&(Eo=X[0]*250))}function bt(J){h+=J,Ma(),Qs(J),ae(J),he(),nt(),Ss(0)}return{update:Bi,show:Ii,step:bt,setRipples:bi,setQuiet:ee,setKeepOut(J){p=J},setPerches(J){d=J},insects:c,get t(){return h},leap:D,parts:{flies:m,darters:k,bees:I,fish:D.fish,leaves:Z,flock:pe,bottle:We},get bottleAt(){return We.position.toArray().map(J=>+J.toFixed(2))}}}var sn={at:[-3.785,10.4,-1.965],puffs:44,rise:4.3,drift:7.5,near:44,far:72,life:17},Zr=e=>e.toFixed(3),Jg=`attribute vec2 how; uniform vec3 uFlow; uniform float uClock; varying vec2 vAt, vSun; varying vec3 vOwn;
void main() {
  float turn = uClock / ${Zr(sn.life)} + how.x, p = fract(turn), born = floor(turn) * 7.31 + how.y * 13.7, s = (exp(2.1 * p) - 1.) / ${Zr(Math.exp(2.1)-1)}, a = uClock - p * ${Zr(sn.life)};

  vec2 way = uFlow.xy, across = vec2(-way.y, way.x);
  float up = ${Zr(sn.rise)} * (1. - exp(-2.1 * s)) / ${Zr(1-Math.exp(-2.1))} * mix(1.25, 1., min(uFlow.z, 1.4)), off = ${Zr(sn.drift)} * uFlow.z * pow(s, 1.55), sway = s * (.62 * sin(a * .61) + .28 * sin(a * 1.13 + 1.7)), r = mix(.17, 1.02, pow(s, .74));
  vec3 c = vec3(${sn.at.map(Zr).join(", ")}) + vec3(way.x, 0., way.y) * (off + .30 * sway) + vec3(across.x, 0., across.y) * sway + vec3(0., up + .30 * s * sin(a * .47 + .6), 0.);
  vec4 e = viewMatrix * vec4(c, 1.); e.xy += position.xy * r; vAt = position.xy; vOwn = vec3(s, born, smoothstep(0., .05, p) * (1. - smoothstep(.34, .98, p)));
  vSun = (viewMatrix * vec4(.840, .242, .485, 0.)).xy; gl_Position = projectionMatrix * e;
}`,Xg=`uniform float uShow; varying vec2 vAt, vSun; varying vec3 vOwn;
float sHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float sNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(sHash(i), sHash(i + vec2(1., 0.)), u.x), mix(sHash(i + vec2(0., 1.)), sHash(i + 1.), u.x), u.y); }
void main() {
  float d = length(vAt); if (d > 1.) discard;
  float n = sNoise(vAt * 1.5 + vOwn.y * vec2(3.1, 1.7) + 40.), torn = smoothstep(.05, .75, vOwn.x), a = 1. - smoothstep(.15, 1., d + (n - .5) * .9 * torn);
  a *= mix(1., smoothstep(.25, .75, n), .75 * torn) * (1. - smoothstep(.8, 1., d)) * vOwn.z * uShow * .32; if (a < .004) discard;
  gl_FragColor = vec4(mix(vec3(.50, .42, .47), vec3(1.02, .87, .68), smoothstep(-.60, .60, dot(vAt, vSun) + (n - .5) * .5)), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function $g(e=sn.puffs){let t=[],n=[],o=[];for(let i=0;i<e;i++){let s=i*4;t.push(-1,-1,0,1,-1,0,1,1,0,-1,1,0);for(let l=0;l<4;l++)n.push(i/e,i*.618%1);o.push(s,s+1,s+2,s,s+2,s+3)}let a=new ot;return a.setAttribute("position",new De(t,3)),a.setAttribute("how",new De(n,2)),a.setIndex(o),a}function su({scene:e,camera:t,wind:n,still:o=!1}){let a={uFlow:{value:new j(.92,.39,1)},uClock:{value:40},uShow:{value:0}},i=new j(...sn.at),s=sn.life*300,l=new Ie($g(),new zt({uniforms:a,vertexShader:Jg,fragmentShader:Xg,transparent:!0,depthWrite:!1,fog:!1}));l.name="chimney smoke",l.frustumCulled=!1,l.renderOrder=2,l.visible=!1,e.add(l);let h=a.uFlow.value,u={mesh:l,still:o,update:f},A=1;return u;function f(c){let m=t.position.distanceTo(i),d=u.still?0:1-Math.min(1,Math.max(0,(m-sn.near)/(sn.far-sn.near)));if(l.visible=d>0,!l.visible)return;let g=n.gust.value,p=Math.hypot(g.x,g.y)||1;A+=(Math.min(1.6,n.on?n.spd.value/1.8:0)-A)*Math.min(1,c*.25),h.set(g.x/p,g.y/p,A),a.uClock.value+=c,a.uClock.value>s*2&&(a.uClock.value-=s),a.uShow.value=d*d*(3-2*d)}}function Zl(e,t){if(!t)return!1;let{x:n,y:o,z:a}=e.position,i=t(n,a);return i>.04&&o-i>.8&&o-i<4.4}var Fs=new j;function Zg(e,t,n){let{x:o,y:a,z:i}=e;if(a<Math.max(.04,n(o,i))+.68)return!1;if(!t)return!0;let s=t.trunk;if(s&&Math.hypot(o-s.x,i-s.z)<(a>s.top-3?6.8:s.r+.35))return!1;for(let l of t.lines){let h=l.bx-l.ax,u=l.bz-l.az,A=Rt.clamp(((o-l.ax)*h+(i-l.az)*u)/(h*h+u*u||1),0,1);if(Math.hypot(o-l.ax-h*A,i-l.az-u*A)<l.r+.35)return!1}for(let{inv:l,bb:h}of t.boxes)if(Fs.copy(e).applyMatrix4(l),Fs.x>h.min.x&&Fs.x<h.max.x&&Fs.z>h.min.z&&Fs.z<h.max.z)return!1;return!0}function iu(e,t,n,o,a){if(!Zl(e,t))return null;let i=e.position,s=e.getWorldDirection(new j);if(Math.abs(s.y)>.78)return null;let l=Rt.clamp(s.y*2.6,-.66,.52);s.setY(0).normalize();let h=new j(-s.z,0,s.x),u=[[-9,9,2.2],[-4,6,.82],[-1.4,4,.18],[.32,3.2,-.15],[2.45,1.7,.13],[3,-.4,.69],[1.7,-2.6,.94],[-1.6,-2.8,.51],[-3,.2,-.04],[-2.3,2.6,-.4],[.15,3.8,.03],[2.5,4.6,.88],[5.7,6.5,2.1],[13,15,4.6]],A=[[-8,.5,2.1],[-5,3.4,.85],...u.slice(2,12),[5.4,4.6,2.1],[9,1,3.8]],f=[[-6,8,1.7],[-2.3,5.2,.54],[0,3.3,-.08],[2.8,3.5,.21],[3.6,5,.91],[2.4,6.4,.69],[.15,5.6,-.4],[-2.8,5.2,.15],[-8,10,3.3]];for(let c of[u,A,f])for(let m of[o,-o]){let d=c.map(([E,B,r])=>i.clone().addScaledVector(s,B*a).addScaledVector(h,E*m*a).setY(i.y+l+r)),g=new CA(d),p=g.getLength(),w=Math.ceil(p/.22),b=!0,v=new j;for(let E=0;E<=w;E++)if(g.getPointAt(E/w,v),v.distanceTo(i)<2.25||!Zg(v,n,t)){b=!1;break}if(b)return{curve:g,length:p,kind:c===f?"skim":"orbit"}}return null}function cu(e,t){let n=[],o=[],a=new j,i=c=>.6436*(c.x+1.75)-.7654*(c.z+4.387),s=-1/0;if(e.traverse(c=>{if(!c.isMesh||!c.geometry.attributes.position?.array)return;let m=c.material?.name||"";if(m===t.materials.roofPaint1||m===t.materials.roofPaint2){c.updateWorldMatrix(!0,!1);let d=c.geometry.attributes.position,g=c.matrixWorld,p=g.elements,w=p[1]===0&&p[9]===0;if(n.push({p:d,world:g,upright:w}),w)for(let b=0;b<d.count;b++)s=Math.max(s,d.getY(b)*p[5]+p[13]);else for(let b=0;b<d.count;b++)s=Math.max(s,a.fromBufferAttribute(d,b).applyMatrix4(g).y)}else m.startsWith(t.prefixes.houseChimney)&&(c.updateWorldMatrix(!0,!1),o.push(i(new pt().setFromObject(c).getCenter(a))))}),!Number.isFinite(s))return null;let l=[],h=[],u=s-.08,A=1/0,f=-1/0;for(let{p:c,world:m,upright:d}of n){let g=m.elements;for(let p=0;p<c.count;p++){if(d&&c.getY(p)*g[5]+g[13]<=u||(a.fromBufferAttribute(c,p).applyMatrix4(m),a.y<=u))continue;let w=i(a);l.push({x:a.x,y:a.y,z:a.z,a:w}),A=Math.min(A,w),f=Math.max(f,w)}}for(let c=A+.8;c<=f-.8;c+=.3){if(o.some(p=>Math.abs(p-c)<1))continue;let m=new j,d=0,g=-1/0;for(let p of l)Math.abs(p.a-c)>=.06||(m.add(p),g=Math.max(g,p.y),d++);d&&h.push(m.divideScalar(d).setY(g))}return{spots:h,yaw:Math.atan2(.7654,.6436)}}var e3=new j(.84,.24,.485).normalize(),ea=1.9,Tn=(e,t,n)=>e+(t-e)*n,St=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)},t3=`varying vec3 vN, vL, vW; varying vec2 vUv;
  void main(){ vL = position; vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,o3=`uniform vec3 uKey, uCol, uCol2; uniform int uMode; uniform float uBlink; varying vec3 vN, vL, vW; varying vec2 vUv;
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
  }`;function Zn(e,t=0,n=e){return new zt({uniforms:{uKey:{value:e3},uCol:{value:new lt(e)},uCol2:{value:new lt(n)},uMode:{value:t},uBlink:{value:0}},vertexShader:t3,fragmentShader:o3,side:ct})}function n3(){let e=[[0,-10,0,15],[9,-12,4,25],[16,-13,11,33],[23,-14,20,37],[29,-16,30,39],[35,-18,40,40],[41,-20,50,40],[47,-22,61,39],[53,-23,73,38],[59,-24,85,35],[65,-24,97,32],[72,-23,109,28],[79,-21,121,22],[88,-18,129,15],[97,-14,133,8],[106,-9,127,0],[113,-5,113,-5]],t=[0,.065,.22,.44,.68,.86,1,.86,.68,.44,.22,.065],n=[],o=[],a=[],i=t.length;for(let l=0;l<e.length-1;l++){let h=e[l],u=e[l+1],A=u[2]-h[2],f=u[3]-h[3],c=Math.hypot(A,f);for(let m of[0,.21,.54,.82,1]){let d=h[0]+m*(u[0]-h[0]),g=h[1]+m*(u[1]-h[1]),p=Math.sin(m*Math.PI),w=St(6,14,l),b=(1-p)*(.75+3.5*w),v=h[2]+m*A+b*f/c,E=h[3]+m*f-b*A/c,B=Math.min(1,(l+m)/2,(16-l-m)/1.5);for(let r=0;r<i;r++){let x=t[r],y=r<=i/2,I=Math.sin(Math.PI*x),S=(y?1:-1)*5.2*Math.sqrt(I)*(1-x)**2,Q=4.4*I+S+p*(.58+w*.41)*x,T=3.2*Math.sin(d*.042)-.034*d,M=St(.82,1,x)*(.5-m)*(.04+.21*w),k=n.length/3;if(n.push((d+(v-d)*x+A*M)*.001,(T+B*Q)*.001,(g+(E-g)*x+f*M)*.001),o.push(l+m,x),m>0){let C=r===i-1?k-r:k+1;a.push(k-i,C-i,k,k,C-i,C)}}}}let s=new ot;return s.setAttribute("position",new De(n,3)),s.setAttribute("uv",new De(o,2)),s.setIndex(a),s.computeVertexNormals(),s.boundingSphere=new Ut(new j,.16),s}var r3=`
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
  }`;function a3(){let e=new Do(1,1,16,5),t=e.attributes.position,n=e.attributes.uv;for(let o=0;o<t.count;o++){let a=2*n.getX(o)-1,i=n.getY(o),s=.051+.009*Math.abs(a)-.002*Math.cos(8*Math.PI*a);t.setXYZ(o,a*(.011+.011*i),.004*a*a-.003*i*(1-i),i*s)}return e.computeVertexNormals(),e}function s3(){let e=[],t=[],n=[];for(let a of[-1,1])for(let i=0;i<=20;i++){let s=i/20,l=Math.sqrt(1-(2*s-1)**2)*(1.22-.71*s);for(let h=0;h<=10;h++){let u=h/5-1,A=-.032+.105*s,f=u*l*.68+.21-.24*s,c=Math.max(.035*Math.sqrt(Math.max(0,1-(A/.062)**2)),.028-.021*s*s)+.0048*l*(1-u*u);e.push(a*c*Math.cos(f),c*Math.sin(f),A),t.push(s,h/10);let m=t.length/2-1;i&&h&&n.push(m-12,m-1,m,m-12,m,m-11)}}let o=new ot;return o.setAttribute("position",new De(e,3)),o.setAttribute("uv",new De(t,2)),o.setIndex(n),o.computeVertexNormals(),o}function lu({scene:e,camera:t,groundY:n,obstacles:o,visitsAllowed:a=()=>!0,still:i=!1,seed:s=Math.random()*1e9|0}){let l=s>>>0,h=()=>{l=l+1831565813>>>0;let re=l;return re=Math.imul(re^re>>>15,re|1),re^=re+Math.imul(re^re>>>7,re|61),((re^re>>>14)>>>0)/4294967296},u=(re,ie)=>re+(ie-re)*h(),A="#f4b410",f="#ffe39b",c=new Ot,m=new Ot,d=new Ot,g=new Ot;c.add(m);let p=new Ie(new za(1,28,20),Zn(A,1,f));p.scale.set(.034,.034,.062),m.add(p),m.position.set(0,.05,0),d.position.set(0,.028,-.048),m.add(d);let w=new Ie(new za(1,24,18),Zn(A,2));w.scale.set(.028,.027,.03),d.add(w);let b=new Ie(new Ml(.0095,.02,16),Zn("#e9ab88",6));b.rotation.x=-Math.PI/2,b.position.set(0,-.003,-.036),d.add(b);let v=[];for(let re of[-1,1]){let ie=new Ie(new za(.0063,18,14),Zn("#0b0908",5));ie.position.set(re*.0205,.004,-.0148),d.add(ie),v.push(ie)}let E=new Ie(s3(),Zn(A,7));m.add(E);let B=n3(),r=Zn(A,3),x=new vt;r.uniforms.uPose={value:x},r.vertexShader=r3;let y=[-1,1].map(re=>{let ie=new Ie(B,r);return ie.position.set(re*.016,.011,-.015),ie.scale.x=re,m.add(ie),ie});g.position.set(0,.008,.05),m.add(g),g.add(new Ie(a3(),Zn("#111",4)));let I=Zn("#a98478"),S=new jt(.0013,.0022,1,6).translate(0,.5,0).rotateX(-Math.PI/2),Q=Zn("#2a2220"),T=[-1,1].map(re=>{let ie=new Ie(new jt(.0024,.0028,.032,6),I);ie.position.set(re*.012,.016,.002),c.add(ie);for(let[Ce,Se]of[[-.42,.017],[0,.02],[.42,.017],[Math.PI,.013]]){let Be=new Ie(S,I);Be.scale.set(1,1,Se),Be.position.set(0,-.0145,0),Be.rotation.set(0,Ce+re*.08,0,"YXZ");let _e=new Ie(new Ml(.0011,.004,5).rotateX(-Math.PI/2-.35),Q);_e.position.set(0,-2e-4,-1),_e.scale.set(1,1,1/Se),Be.add(_e),ie.add(Be)}return ie});c.scale.setScalar(ea),c.visible=!1,e.add(c);function M(re,ie,Ce=0){let Se=ie*re,Be=St(-.28,.92,Ce)*re;x.set(re,Se,(-.13-.46*Ce-.17*ie)*re,Be);for(let _e of y)_e.visible=re>.002;E.scale.x=1-.32*St(.04,.61,re),E.visible=re<.65}let k=null,C=[],R=0;function _(re){k={...re,p:re.c.clone()}}function L(re,ie){C=re.map(Ce=>Ce.clone().setY(Ce.y+H)),R=ie}let H=(.0022-.0015)*ea+3e-4;function D(re){let ie=k.bins.reduce((Se,Be)=>Math.abs(Be.a-re)<Math.abs(Se.a-re)?Be:Se,k.bins[0]),Ce=Math.max(...k.bins.filter(Se=>Math.abs(Se.a-ie.a)<=.07).map(Se=>Se.y));return k.c.clone().addScaledVector(k.along,ie.a).addScaledVector(k.front,ie.f).setY(Ce+H)}let z=()=>{let re=k.bins.map(ie=>ie.a);return[Math.min(...re)+.15,Math.max(...re)-.15]},G=0,W="away",F={},N=u(18,35),P=!1,U=new j,q=new j,V=(re,ie,Ce,Se,Be)=>Be.set(0,0,0).addScaledVector(re,(1-Se)*(1-Se)).addScaledVector(ie,2*Se*(1-Se)).addScaledVector(Ce,Se*Se),O=()=>Math.atan2(-k.front.x,-k.front.z);function Y(re,ie,Ce,Se,Be){let _e=ie.clone().lerp(re,.45);_e.y=Math.max(ie.y,re.y)+1,W="in",F={t0:G,fromYaw:F.yaw,look:F.look,tilt:F.tilt,dur:Be,from:re.clone(),ctrl:_e,spot:ie,yaw:Ce,where:Se,crouch:Se==="roof"?.22:0},c.visible=!0}function te(){if(!k)return!1;let[re,ie]=z(),Ce=D(u(re,ie)),Se=k.front.clone().applyAxisAngle(new j(0,1,0),u(-1.2,1.2)),Be=Ce.clone().addScaledVector(Se,u(14,20));return Be.y+=u(3,6),Y(Be,Ce,O()+u(-.6,.6),"bench",u(2.6,3.4)),!0}function ee(re,ie,Ce){W="perch",F={t0:G,dur:Ce==="roof"?u(120,240):u(9,16),spot:re.clone(),yaw:ie,where:Ce,hop:null,nextAct:G+u(.4,1),look:0,lookTo:0,tailK:0,tilt:0,tiltTo:0}}function ae(){let re=C[Math.floor(h()*C.length)].clone();Y(F.spot,re,R+(h()<.5?0:Math.PI)+u(-.4,.4),"roof",u(2.4,3))}function oe(){let re=F.spot.clone().sub(t.position).setY(0).normalize().applyAxisAngle(new j(0,1,0),u(-.8,.8)),ie=F.spot.clone().addScaledVector(re,u(24,32));ie.y+=u(5,9);let Ce=F.spot.clone().lerp(ie,.35);Ce.y=F.spot.y+.6,W="out",F={t0:G,fromYaw:F.yaw,look:F.look,tilt:F.tilt,dur:u(2.8,3.6),from:F.spot.clone(),ctrl:Ce,to:ie,crouch:.22}}function Z(re){let ie=re/F.crouch;m.rotation.z=0;let Se=Math.atan2(F.from.x-F.ctrl.x,F.from.z-F.ctrl.z)-F.fromYaw;c.rotation.y=F.fromYaw+Math.atan2(Math.sin(Se),Math.cos(Se))*St(0,1,ie),c.position.copy(F.from);for(let Be of T)Be.visible=!0;c.position.y-=.02*Math.sin(ie*Math.PI),m.rotation.set(.42-.35*ie,0,0),d.rotation.set(-.38*(1-ie),F.look*(1-ie),F.tilt*(1-ie)),g.rotation.set(-.05+.1*ie,0,0),M(.55*ie,.65*ie)}function $(re,ie,Ce,Se){let Be=(re+.12)%.62,_e=re*Math.PI*2*5/.62+.82,ne=St(0,.12,Be)*(1-St(.414,.55,Be)),ve=F.crouch?1-St(0,.065,re):0,Ae=Se?St(.825,.91,ie):0,Qe=Se?St(.94,1,ie):0,K=(re-.825*F.dur)*30,fe=Tn(Tn(Math.sin(_e),.65,ve),.56+.43*Math.sin(K),Ae),be=Tn(Math.cos(_e),.43*Math.cos(K),Ae)*(1-ve),Te=Tn(Tn(ne,.55,ve),1,Ae)*(1-Qe),Re=W==="visit"?St(.18,.235,ie)*(1-St(.28,.335,ie)):0;M(Tn(Te,.94,Re),Tn(fe,.21,Re),be*(1-Re));let nt=.05*Math.sin(2*Math.PI*Be/.62-.78);if(c.position.y+=nt*(1-Ae)*St(0,.1,re),Ce.lengthSq()>1e-10&&(c.rotation.y=Math.atan2(-Ce.x,-Ce.z)),Ae){let et=F.yaw-c.rotation.y;c.rotation.y+=Math.atan2(Math.sin(et),Math.cos(et))*St(.845,.984,ie)}let We=Tn(.05-.13*(1-ne),.86-.44*Qe,Ae);m.rotation.set(We,0,0),g.rotation.set(Tn(.05,.33-.38*Qe,Ae),0,0),g.scale.x=1+.43*Ae*(1-Qe);for(let et of T)et.visible=Se&&ie>.902;d.rotation.set((-.65+.27*Qe)*Ae,0,0)}let me=7,he=0,ue=new j,ge=new j,le=new j;function Me(){let re=iu(t,n,o,h()<.5?1:-1,u(.93,1.13));return re?(W="visit",F={...re,t0:G,dur:re.length/u(4.7,5.7),dodge:0},c.visible=!0,!0):!1}function ze(re,ie){let Ce=Math.min(1,re/F.dur),Se=F.curve,Be=Ce+.034*Math.sin(4*Math.PI*Ce);Se.getPointAt(Be,c.position),Se.getPointAt(Math.max(0,Be-.018),ue),Se.getPointAt(Math.min(1,Be+.018),ge),q.subVectors(ge,ue).normalize(),ue.subVectors(c.position,ue).normalize(),ge.sub(c.position).normalize();let _e=Rt.clamp(2.3*(ue.z*ge.x-ue.x*ge.z),-.8,.8),ne=Math.hypot(t.position.x-c.position.x,t.position.z-c.position.z),ve=(1-St(.9,2.3,ne))*Math.max(0,t.position.y+1.7-c.position.y);F.dodge+=(Math.min(2.6,ve)-F.dodge)*(1-Math.exp(-ie*9)),c.position.y+=F.dodge,$(re,Ce,q,!1);let Ae=_e*St(0,.08,Ce)*(1-St(.88,1,Ce));m.rotation.z=Ae,m.rotation.x+=Math.asin(Rt.clamp(q.y,-.65,.65))*.81,g.rotation.y=.27*Ae,g.scale.x=1+.42*Math.abs(Ae);let Qe=(1-St(3,6,ne))*St(0,.7,re);le.subVectors(t.position,c.position).normalize(),d.rotation.y=.76*Qe*(q.z*le.x-q.x*le.z),d.rotation.z=-Ae*.71,d.rotation.x=-.22*q.y+Qe*.33*le.y,c.scale.setScalar(ea*St(0,.075,Ce)*(1-St(.9,1,Ce))),Ce>=1&&(c.visible=!1,c.scale.setScalar(ea),W="away",N=G+u(8,17),me=G+u(50,90))}function ke(re){if(i||(G+=re),i&&!P){c.visible=!1;return}if(W==="away"){if(!i&&k&&G>=me&&G>=he&&a()&&(he=G+3,Me())){ze(0,0);return}!i&&G>=N&&!te()&&(N=G+10);return}let ie=G-F.t0,Ce=(ie+.13*Math.sin(.83*ie))%4.7,Se=W==="perch"?St(2.33,2.4,Ce)*(1-St(2.4,2.51,Ce)):0;w.material.uniforms.uBlink.value=Se;for(let Be of v)Be.scale.y=1-.85*Se;if(W==="visit"){ze(ie,re);return}if(W==="in"){if(ie<F.crouch){Z(ie);return}let Be=Math.min(1,(ie-F.crouch)/F.dur),_e=1-Math.pow(1-Be,1.6);V(F.from,F.ctrl,F.spot,_e,U),V(F.from,F.ctrl,F.spot,Math.min(1,_e+.02),q),q.sub(U),c.position.copy(U),$(ie-F.crouch,Be,q,!0),Be>=1&&ee(F.spot,F.yaw,F.where);return}if(W==="perch"){if(g.scale.x=1,T.forEach(Ae=>{Ae.visible=!0}),G>=F.nextAct){let Ae=h();if(Ae<.45)F.lookTo=u(-1,1);else if(Ae<.62)F.tiltTo=u(-.45,.45);else if(Ae<.85&&!F.hop)if(F.where==="bench"){let Qe=F.spot.clone().sub(k.c).dot(k.along)+u(.1,.22)*(h()<.5?-1:1),[K,fe]=z();Qe>K&&Qe<fe&&(F.hop={t0:G,from:F.spot.clone(),to:D(Qe),turn:h()<.3?Math.PI*(h()<.5?1:-1)*.5:0})}else F.hop={t0:G,from:F.spot.clone(),to:F.spot.clone(),turn:Math.PI*(h()<.5?1:-1)*u(.3,1)};else F.tailK=1;F.nextAct=G+u(.35,1.4)}F.look+=(F.lookTo-F.look)*Math.min(1,re*14),F.tilt+=(F.tiltTo-F.tilt)*Math.min(1,re*10),F.tailK=Math.max(0,F.tailK-re*5);let Be=0,_e=0;if(F.hop){let Ae=(G-F.hop.t0)/.24;Ae>=1?(F.spot.copy(F.hop.to),F.yaw+=F.hop.turn,F.hop=null):(c.position.lerpVectors(F.hop.from,F.hop.to,Ae),Be=.05*Math.sin(Ae*Math.PI),_e=.35*Math.sin(Ae*Math.PI),c.rotation.y=F.yaw+F.hop.turn*Ae)}if(F.hop||(c.position.copy(F.spot),c.rotation.y=F.yaw),c.position.y+=Be,m.position.y=.05+.003*Math.sin(G*2.2),M(_e,.3*_e),m.rotation.set(.42+.03*Math.sin(G*2.2),0,0),d.rotation.set(-.38+.05*Math.sin(G*1.3),F.look,F.tilt),g.rotation.set(-.05-.45*Math.sin(F.tailK*Math.PI),0,0),!F.hop){let Ae=ie%8.4,Qe=(nt,We)=>1-St(0,We,Math.abs(Ae-nt)),K=Qe(1.28,.19)+.81*Qe(1.69,.16),fe=St(1.9,2.24,Ae)*(1-St(3.23,3.61,Ae)),be=Qe(5.28,.45),Te=fe*(1-St(3,14,t.position.distanceTo(F.spot)));le.subVectors(t.position,c.position).normalize();let Re=Math.atan2(-le.x,-le.z)-F.yaw;m.rotation.x-=.91*K,m.position.y-=.01*K,d.rotation.x-=.36*K,d.rotation.y=Tn(d.rotation.y,Rt.clamp(Math.atan2(Math.sin(Re),Math.cos(Re)),-1,1),Te),d.rotation.z+=.32*fe,g.rotation.x-=.31*K,m.rotation.z=.095*be*Math.sin(Ae*41),be&&M(be*(.27+.095*Math.sin(Ae*38)),.44)}let ne=t.position.distanceTo(F.spot)<(F.where==="roof"?9:3.2),ve=F.where==="roof"&&ie>14&&G>me&&a()&&Zl(t,n);!i&&!F.hop&&(ie>F.dur||ne||ve)&&(F.where==="bench"&&C.length?ae():oe());return}if(W==="out"){if(ie<F.crouch){Z(ie);return}let Be=Math.min(1,(ie-F.crouch)/F.dur),_e=Math.pow(Be,1.3);V(F.from,F.ctrl,F.to,_e,U),V(F.from,F.ctrl,F.to,Math.min(1,_e+.02),q),q.sub(U),c.position.copy(U),$(ie-F.crouch,Be,q,!1),c.scale.setScalar(ea*Math.min(1,(1-Be)*6)),Be>=1&&(W="away",c.visible=!1,c.scale.setScalar(ea),N=G+u(45,110),he=G+5)}}function se(re="perch",ie=0){if(P=!0,c.visible=!0,c.scale.setScalar(ea),re==="visit")return Me()?(F.t0=G-ie*F.dur,ke(0),!0):(c.visible=!1,W="away",!1);k&&(re==="in"?(te(),F.t0=G-ie*F.dur):re==="roof"&&C.length?(ee(C[Math.floor(C.length/2)],R,"roof"),F.dur=1e9):re==="toroof"?(ee(D(0),O()-.5,"bench"),ae(),F.t0=G-ie*(F.dur+F.crouch)):(ee(D(0),O()-.5,"bench"),F.dur=1e9),ke(0))}function pe(re){G+=re,ke(0)}return{update:ke,show:se,step:pe,setPerch:_,setRoof:L,root:c,get state(){return W},get where(){return W==="away"?void 0:F.where||F.kind},get roofSpots(){return C}}}var fu=`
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
`;function ac(e,t){let[n,o]=t.transition,a=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*a*a*(3-2*a))}function i3(e,t,n){let o=n.originalGround,a=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),i=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),s=Math.min(o.N-2,Math.floor(a)),l=Math.min(o.N-2,Math.floor(i)),h=a-s,u=i-l,A=o.h[l*o.N+s],f=o.h[l*o.N+s+1],c=o.h[(l+1)*o.N+s],m=o.h[(l+1)*o.N+s+1];return(A+(f-A)*h)*(1-u)+(c+(m-c)*h)*u}function Au(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[i,s]of Object.entries(n.offsets)){let l=e.getObjectByName(i);if(!l)throw Error("Missing grounded landmark: "+i);let h=new t.Vector3(0,s,0);if(l.parent){let u=l.parent.matrixWorld.clone().invert();h.applyMatrix3(new t.Matrix3().setFromMatrix4(u))}l.position.add(h),i==="WEB_HM_tree_og"&&l.traverse(u=>{if(u.isMesh)for(let A of["_broot","_sroot","_leaf_pivot"]){let f=u.geometry.attributes[A];if(f){for(let c=0;c<f.count;c++)f.setY(c,f.getY(c)+s);f.needsUpdate=!0}}})}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let a=new t.Vector3;o.traverse(i=>{if(!i.isMesh)return;let s=i.material.name==="WEB_island_mat",l=i.matrixWorld.clone().invert(),h=i.geometry.attributes.position;for(let u=0;u<h.count;u++){if(a.fromBufferAttribute(h,u).applyMatrix4(i.matrixWorld),s)a.y=ac(a.y,n);else{let A=i3(a.x,a.z,n);a.y+=ac(A,n)-A}a.applyMatrix4(l),h.setXYZ(u,a.x,a.y,a.z)}h.needsUpdate=!0,s&&i.geometry.computeVertexNormals(),i.geometry.computeBoundingBox(),i.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function uu(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let n=366,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function a(l,h,u,A,f,c){t.beginPath(),t.moveTo(l,h),t.lineTo(u,A),t.lineWidth=f,t.strokeStyle=c,t.stroke()}function i(l,h,u,A,f){let c=Math.hypot(u-l,A-h),m=(o()-.5)*f*.79;t.save(),t.translate(l,h),t.rotate(Math.atan2(A-h,u-l));let d=p=>m*4*p*(1-p),g=47+o()*24;for(let p of[-1,1]){let w=p<0?1.21:.85,b=f*(.84+.26*o()),v=r=>b*Math.pow(Math.sin(Math.PI*r),.69)*(1.19-.46*r);t.beginPath(),t.moveTo(0,0);for(let r=1;r<=20;r++){let x=r/20;t.lineTo(x*c,d(x)+p*v(x)*(r%2?.91+o()*.075:1))}t.quadraticCurveTo(c*.5,m*2,-1,0);let E=t.createLinearGradient(0,0,c,0),B=(r,x,y)=>"rgb("+g*w*r+","+g*w*x+","+g*w*y+")";E.addColorStop(0,B(1.34,1.96,1.05)),E.addColorStop(.56,B(1.9,2.36,1.09)),E.addColorStop(1,B(2.55,2.78,1.23)),t.fillStyle=E,t.fill(),t.save(),t.clip();for(let r=0;r<17;r++){let x=o()*.8,y=p*f*o()*.8;a(x*c,d(x)+y,(x+.25)*c,d(x+.25)+y+p*f*.4,.8+o()*5,r%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let r=1;r<5;r++){let x=r*.15;t.beginPath(),t.moveTo(x*c,d(x)),t.quadraticCurveTo((x+.073)*c,d(x)+p*v(x)*.65,(x+.26)*c,d(x+.26)+p*v(x+.26)),t.lineWidth=.93,t.strokeStyle=p>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(c*.5,m*2,c*.88,d(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let l=0;l<16;l++){t.save(),t.translate(l%4*192,Math.floor(l/4)*192);let h=(o()-.5)*29,u=l%3===0?2:3,A=f=>96+h*Math.sin((186-f)*.018);for(let f=186;f>83;f-=4)a(A(f),f,A(f-4),f-4,2.9,"#826533");for(let f=0;f<u;f++)for(let c of[-1,1]){let m=163-65*f/(u-1)-o()*16;i(A(m),m,96+c*(70+o()*14-10*f),m-18-o()*30-10*f,15+o()*8)}i(A(87),87,67+o()*58,7+o()*9,18+o()*8),t.restore()}let s=new Ti(e);return s.anisotropy=2,s.flipY=!1,s.colorSpace=mo,s.userData.bled=!0,s}var du=`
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
`;var{sin:$a,cos:Za,PI:e0,abs:hu,max:Hs,sqrt:mu}=Math,c3=2*e0,t0=(e,t=.04)=>.5*(e+mu(e*e+t));function sc({lobes:e,deep:t,lean:n=0,off:o,big:a}){let i=a?[0,1,2,3].map(s=>{let l=e[0]+s*1.62+.5*$a(e[1]+s*2),h=s?.16+.34*hu($a(e[2]+s*1.7)):.93,u=mu(1-h*h);return[u*Za(l),h,u*$a(l),(s?.84:.93)+.08*$a(e[1]*3+s*2.3)]}):[];return(s,l)=>{let h=Za(l),u=$a(l),A=a?.86:.92,f=Hs(0,h)**A,c=1+t[0]*.7*Za(2*s+e[0])+.5*t[1]*Za(3*s+e[1]+u)+(a?t[2]*.5*Za(5*s+e[2]+2*u):0),m=f*Za(s)*c+o[0]*.6*Hs(0,u)*(1-Hs(0,u)**3),d=Math.sign(u)*hu(u)**A,g=f*$a(s)*c+o[1]*.6*Hs(0,u)*(1-Hs(0,u)**3);for(let[p,w,b,v]of i){let E=t0(m*p+d*w+g*b-v)*.8;m-=p*E,d-=w*E,g-=b*E}return[m,d*(1+n*m*.55),g]}}function ic(e,t,n,o,a,i,s=1){let l=(A,f,c)=>a(...e(A,f),c);for(let A=0;A<n;A++)for(let f=0;f<t;f++)l((f+A%2*.5)/t*c3,-.34+(e0/2+.34)*(A/n)**s,A);l(0,e0/2,n);for(let A=0;A+1<n;A++)for(let f=0;f<t;f++){let c=(f+1)%t,m=o+A*t;A%2?i.push(m+f,m+t+f,m+t+c,m+f,m+t+c,m+c):i.push(m+f,m+t+f,m+c,m+c,m+t+f,m+t+c)}let h=o+(n-1)*t,u=o+n*t;for(let A=0;A<t;A++)i.push(h+A,u,h+(A+1)%t)}var es=`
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
`;var l3=(e,t,n)=>Math.max(t,Math.min(n,e)),cc=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function pu(e,t,n,o,[a,i,s],l,h,u){let A=Math.max(a,s),f=A>.23?26:A>.1?16:8,c=A>.23?9:A>.1?6:4,m=[];for(let p=0;p<6;p++){let w=It*(p+.7*cc(h,p))/5,b=p===5?.95:.08+.5*cc(h,p+11),v=Math.sqrt(1-b*b);m.push([xe(v*Math.cos(w),b,v*Math.sin(w)),p===5?.76+.1*cc(h,31):.74+.16*cc(h,p+23)+.36*(b-.08)])}let d=xe(0,0,0);return{start:e.grid(c,f,(p,w)=>{let b=-p*It,v=-.52+w*(Math.PI/2+.52);d.set(Math.cos(v)*Math.cos(b),Math.sin(v),Math.cos(v)*Math.sin(b)),d.multiplyScalar(1+.045*Math.sin(2*b+h)+.03*Math.sin(3*b+2.3*h));for(let[B,r]of m)d.addScaledVector(B,-.86*t0(d.dot(B)-r,.024));let E=xe(t+d.x*a,n+d.y*i,o+d.z*s);e.point(E,l,.58+.42*l3(u(E)/(.05+.24*A),0,1))}),cols:f,rows:c}}function gu(e,t){let n=e.attributes.normal,o=xe(0,0,0),a=xe(0,0,0),i=s=>{o.set(0,0,0);for(let l of s)o.add(a.fromBufferAttribute(n,l));o.normalize();for(let l of s)n.setXYZ(l,o.x,o.y,o.z)};for(let{start:s,cols:l,rows:h}of t){for(let u=0;u<h;u++)i([s+u*(l+1),s+u*(l+1)+l]);i(Array.from({length:l+1},(u,A)=>s+h*(l+1)+A))}}var vu=Mn+`varying float vStone; uniform float bankTime;
`+es,xu=e=>`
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
  }`,yu=`
  if(vStone>.5){
    vec3 sn=normalize(vSceneNormal);
    float sun=sceneFacing(sn,sceneKey)*sceneVisibility;

    outgoingLight*=mix(vec3(.70,.76,.90),vec3(1.26,1.15,.98),smoothstep(.06,.72,.74*sun+.34*max(sn.y,0.)));
  }`;function wu(e,t,n,o,a){let i=Vr(),s=[],l=661,h=()=>(l=l*16807%2147483647)/2147483647,u=(p,w)=>t(e.x+p,e.z+w);function A(p,w,b){let v=u(p,w)-b*.18,E=[11377027,8685185,7240060,12431511,7895157,9668989],B=b*(.8+.6*h()),r=E[Math.floor(h()*6)];s.push(pu(i,p,v,w,[b*1.15,b*.76,B],r,s.length,x=>x.y-u(x.x,x.z)))}for(let p of[-1,1]){for(let w=0;w<72;w++){let b=p*(.54+h()**.65*4.3),v=1.55+h()*2.2-.07*b*b,E=(.045+h()**3*.42)*Math.min(1,Math.abs(b)*.68),B=u(v,b)-n;w%3===0&&B<.05&&B>-.22&&A(v,b,E)}l=p<0?1887925979:1140348009}for(let p=0;p<48;p++){let w=-1.5+h()*3.6,b=(h()-.5)*1.6,v=.024+h()*.052;(w>-.45||b>.06)&&w>1.6&&u(w,b)-n<.05&&A(w,b,v)}let f=i.finish("East bank");gu(f.geometry,s),f.position.set(e.x,0,e.z);let c=f.material;o(c);let m=c.onBeforeCompile,d=c.customProgramCacheKey.bind(c),g=new Float32Array(f.geometry.attributes.position.count);return s.forEach(({start:p,cols:w,rows:b},v)=>g.fill(-1-v/256,p,p+(b+1)*(w+1))),f.geometry.setAttribute("laid",new Ne(g,1)),c.onBeforeCompile=(p,w)=>{m.call(c,p,w),p.uniforms.bankTime=a,p.uniforms.uGardenBrush=Ao(),p.fragmentShader=p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
      ${xu(n)}`),p.fragmentShader=vu+p.fragmentShader,p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`
      ${yu}
      float haze=smoothstep(32.,78.,distance(cameraPosition,vSceneWorld));
      outgoingLight=mix(outgoingLight,min(outgoingLight,vStone>.5?vec3(.150,.134,.130):vec3(.32,.33,.19)),haze);
      #include <opaque_fragment>`),p.vertexShader=`attribute float laid; varying float vStone;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vStone=max(0.,-laid);
      `)},c.customProgramCacheKey=()=>d()+"-stones",f}var f3=`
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
`,Jo={f:-1.21,r:-.865,halfF:.568,halfR:.824};function Eu(e,t,n,o){let a=Vr({lod:!0}),{sin:i,cos:s,hypot:l}=Math,h=(D,z)=>t(e.x+D,e.z+z),u=[-1.435,-.37],A=[-.94,-.3],f=(D,z)=>h(D,z)+.024+.004*i(25*D+10*z)+.005*i(16*z-9*D)+.003*s(39*z+D);function c(D,z){let G=Jo.f+Jo.halfF*(2*z-1)+.03*(2*D-1)+.014*i(D*13+z*4),W=Jo.r+Jo.halfR*(2*D-1)-.03*(2*z-1)+.012*i(17*z+D*3);return xe(G,f(G,W),W)}let m=[];a.grid(24,36,(D,z)=>{let G=c(D,z),W=G.x,F=G.z,N=(U,q,V)=>Math.max(0,Math.min(1,(V-l(W-U,F-q))/(.39*V))),P=.48*N(...u,.29)+.54*N(...A,.117)+.47*N(n.kit.f,n.kit.r-.095,.37)+.6*N(-1.405,-.89,.187);a.point(G,16048049,(1-P)*(.91+.07*i(24*W+F*12)+.04*i(22*F-5*W))),m.push(D,z)});for(let D of[0,1])for(let z=0;z<49;z++){let G=c((z+.5)/49,D),W=(2*D-1)*(.043+.013*i(z*17));a.grid(2,1,(F,N)=>{let P=G.x+N*W,U=G.z+(F-.5)*.017+.01*i(z)*N;a.point(xe(P,f(P,U)-.012*N,U),z%3?14796439:12878945,1-.23*N)})}function d(D,z){let G=-.103+.62*D+.017*i(z*5.2+D*3),W=(z-.5)*4.14+.053*s(D*12),F=Math.max(0,Math.abs(W)-1.57),N=.008*i(25*D+z*4)+.004*s(53*D-z*9),P=.253+.117*G*G+N,U=.272+.148*G*G+N,q=i(Math.max(-1.57,Math.min(1.57,W)))*(P+.034*F),V=n.log.axisY+U*s(W)+G*Math.tan(n.log.pitch);return xe(q,V,G)}let g=[],p=a.grid(36,32,(D,z,G,W)=>{let F=Math.min(W,36-W),N=Math.min(G,32-G),P=F===2||N===2?16771253:F===4?14722638:N<2||F<2?3761253:5344144;a.point(d(D,z),P,.81+.18*s((z-.5)*4.14)+.096*i(D*25+4*z)+.048*s(D*76))});for(let D=0;D<=36;D++)for(let z=0;z<=32;z++)g[p+D*33+z]=[z/32-3,D/36];for(let D of[0,1])for(let z=0;z<30;z++){let G=d((z+.5)/30,D);a.grid(2,1,(W,F)=>{a.point(G.clone().add(xe(.008*F*s(z),-F*(.041+.01*i(z*5)),.012*(W-.5)+.008*i(z)*F)),z%3?15125917:8432293,.88-.2*F)})}let[w,b]=u,v=f(w,b),E=(h(w+.18,b)-h(w-.18,b))/.36,B=(h(w,b+.18)-h(w,b-.18))/.36;function r(D,z,G){let W=z*s(D),F=z*1.065*i(D);return xe(w+W,v+G+W*E+F*B,b+F)}a.grid(16,40,(D,z,G,W)=>{let F=It*D,N=.233*z*(1+.029*i(3*F)+.016*s(5*F)),P=.016+z*z*(.023+.019*i(2*F+.6)+.017*i(F*3));a.point(r(F,N,P),W===16?13080658:15779444,(W%2?.84:1)*(.88+.08*i(11*F)+.13*z)),g[a.mark().vertex-1]=[.233*z-9,1.2*D]});let x=[[.119,.019],[.12,.032],[.116,.064],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],y=0;a.grid(x.length-1,36,(D,z,G,W)=>{let[F,N]=x[W],P=-It*D;!G&&W&&(y+=l(F-x[W-1][0],N-x[W-1][1]));let U=a.point(r(P,F*(1+.027*i(3*P)),N+.003*s(2*P)),W===1||W===2?9913399:15251816,.89+.085*i(P*19)+.08*s(P*5)+.1*z);W>2&&(g[U]=[y-8.7,1.2*D])});for(let D of[-1,1])a.grid(7,2,(z,G)=>{let W=2.53+D*G*.42;a.point(r(W,.115+.021*(z-.5)+.062*G,.061-.017*G+.009*i(5*G)),11227201,.9+.17*i(G*4))});let[I,S]=A,Q=f(I,S)-.003,T=[[.046,0],[.054,.009],[.06,.108],[.062,.111],[.061,.116],[.056,.116],[.055,.094],[.052,.091],[0,.091]];a.grid(T.length-1,24,(D,z,G,W)=>{let[F,N]=T[W],P=-It*D;a.point(xe(I+F*s(P),Q+N,S+F*i(P)),W>=7?9783584:W>=3&&W<=5?3431268:16773072,W<7?.94+.13*s(P)+.06*i(P):.72+.3*s(P))}),a.grid(12,7,(D,z)=>{let G=z*3.6-.24,W=D*It,F=.037+.009*s(W);a.point(xe(I+.009*i(W),Q+.057+F*s(G),S+.054+F*i(G)),16771013,.86+.16*s(W))}),A3(a,n),u3(a,n.kit,f,g);let M=-1.405,k=-.89;d3(a,M,f(M,k)-.003,k);let C=a.finish("Tea on the fishing bank");C.position.set(e.x,0,e.z),C.castShadow=!0;let R=new Float32Array(C.geometry.attributes.position.count*2).fill(-1);R.set(m),g.forEach((D,z)=>R.set(D,2*z)),C.geometry.setAttribute("blanket",new Ne(R,2));let _=C.material;o(_);let L=_.onBeforeCompile,H=_.customProgramCacheKey.bind(_);return _.onBeforeCompile=(D,z)=>{L.call(_,D,z),D.uniforms.uTimber=Co(),D.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket;
`+D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket;`),D.fragmentShader=`varying vec2 vBlanket;
`+Yo+f3+D.fragmentShader.replace("#include <color_fragment>",`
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
      }`)},_.customProgramCacheKey=()=>H()+"-blanket",C}function A3(e,{net:t,log:n}){let{sin:o,cos:a}=Math,i=xe(a(t.up),o(t.up),0),s=xe(0,o(n.pitch),a(n.pitch));s.addScaledVector(i,-s.dot(i)).normalize();let l=i.clone().cross(s),h=xe(t.butt.f,t.butt.y,t.butt.r),u=c=>h.clone().addScaledVector(i,c);e.tube(h,u(t.handle+.045),.017,.012,9791547),e.tube(h,u(.23),.021,.02,6636586);for(let c of[.01,.215,.87,.925,.952])e.tube(u(c),u(c+.012),.022,.022,14265703);let A=t.hoop*.5,f=u(t.handle+A);e.grid(48,8,(c,m,d,g)=>{let p=It*m,w=It*c,b=A+.014*a(w),v=f.clone().addScaledVector(i,b*a(p)).addScaledVector(s,b*o(p)).addScaledVector(l,.014*o(w));e.point(v,g%4===0?15057795:10843200,.87+.21*o(w)+.08*a(3*w))});for(let c of[-1,1])for(let m=0;m<14;m++){let d=(m-6.5)/7,g=Math.sqrt(1-d*d);e.grid(16,1,(p,w)=>{let b=(2*w-1)*g,v=d+(p-.5)*.014,E=.218*(1-b*b-d*d),B=f.clone().addScaledVector(i,A*.7071*(b+v)).addScaledVector(s,A*.7071*(b-v)*c);B.y-=E,e.point(B,c===1?12098153:8874570,.94-.9*E)})}}function u3(e,t,n,o){let{sin:a,cos:i}=Math,s=t.yaw+.27,l=t.f+.012,h=t.r-.095,u=n(l,h),A=(p,w,b)=>{let v=p*i(s)-b*a(s),E=p*a(s)+b*i(s);return xe(l+v,u+w+v*Math.tan(t.tiltF)+E*Math.tan(t.tiltR),h+E)},f=0;function c(p,w,b,v,E,B,r,x=0){let y=[],I=[v,E,B],S=I.indexOf(Math.max(v,E,B)),Q=r!==m&&++f;for(let T of[-.5,.5])for(let M of[-.5,.5])for(let k of[-.5,.5])y.push(A(p+T*v*i(x)-M*E*a(x),w+M*E*i(x)+T*v*a(x),b+k*B));for(let[T,M,k,C,R]of[[0,1,2,3,.82],[4,6,5,7,1],[0,2,4,6,.86],[1,5,3,7,1.05],[2,3,6,7,1.19],[0,4,1,5,.64]])e.face(...[T,M,k,C].map(_=>{let L=e.point(y[_],r,R),H=[_&4?.5:-.5,_&2?.5:-.5,_&1?.5:-.5].map((D,z)=>D*I[z]);return Q&&(o[L]=[H[S]-20-f*.37%5,H[0]+H[1]+H[2]-H[S]+f*.119]),L}))}let m=13542229,d=9852985,g=14064221;c(0,.078,0,.302,.16,.51,7357482),c(0,.164,0,.296,.013,.494,5321250);for(let p of[-1,1]){for(let w=0;w<3;w++)c(.15*p,.038+w*.07,0,.022,.068,.52,[9918519,11627583,11100219][w]);c(.15*p,.217,0,.025,.012,.524,g),c(0,.114,.255*p,.3,.212,.023,d),c(0,.217,.255*p,.3,.014,.025,g),c(.191,.362,p*.249,.041,.298,.028,g,-.23),c(-.163,.105,p*.218,.008,.193,.027,5850170);for(let w of[.038,.165])e.tube(A(-.166,w,p*.218),A(-.172,w,p*.218),.006,.006,m,6);c(.145,.22,.175*p,.038,.025,.056,m)}c(.202,.362,0,.024,.3,.518,d,-.23),c(.221,.508,0,.052,.02,.52,g,-.23),c(-.17,.169,0,.018,.061,.052,m),c(-.182,.173,0,.012,.023,.031,7755321),c(-.012,.2,.018,.276,.058,.013,g);for(let[p,w,b]of[[-.05,-.15,6585974],[.064,-.077,11765842]])for(let[v,E,B,r]of[[.171,.012,.059,g],[.183,.068,.048,b],[.251,.01,.059,g],[.261,.002,.013,5714463]])e.tube(A(p,v,w),A(p,v+E,w),B,B,r,12);for(let p=0;p<3;p++){let w=p*.075-.075;e.tube(A(w,.199,.056),A(w,.199,.216),.006,.006,g,5),e.tube(A(w,.199,.081),A(w,.199,.135),.009,.031,16178867),e.tube(A(w,.199,.135),A(w,.199,.173),.031,.008,p===1?14719551:12273200)}}function d3(e,t,n,o){let{sin:a,cos:i}=Math,s=15785138,l=3693920,h=7619623,u=[[.09,0,l],[.117,.01,l],[.132,.036,s],[.139,.107,s],[.125,.172,s],[.096,.197,s],[.102,.201,l],[.101,.21,l],[.09,.216,s],[.062,.23,s],[0,.235,s]];e.grid(u.length-1,28,(A,f,c,m)=>{let[d,g,p]=u[m],w=-A*It;e.point(xe(t+d*i(w),n+g,o+d*a(w)),p,.91+.16*i(w)+.07*a(2*w))}),e.tube(xe(t,n+.228,o),xe(t,n+.256,o),.015,.019,h),e.blob(t,n+.261,o,.035,.015,.035,h),e.grid(12,12,(A,f)=>{let c=A*It,m=.052-.032*f+.006*f**12;e.point(xe(t-.091-.144*f+.69*m*a(c),n+.073+.13*f-.021*a(It*f)+.73*m*a(c),o+m*i(c)),f>.95?l:s,.92+.14*a(c))}),e.tube(xe(t-.235,n+.203,o),xe(t-.237,n+.205,o),.019,.019,3944484),e.grid(28,8,(A,f)=>{let c=Math.PI*f,m=It*A,d=f>.33&&f<.67,g=d?.017:.006;e.point(xe(t+i(m)*g,n+.15+(.209+g*a(m))*a(c),o+(.132+g*a(m))*i(c)),d?h:l,.91+.22*a(m))})}var uo={log:{len:1.44,r:.24,axisUp:.27,sink:.05},creel:{w:.5,d:.47},kit:{w:.62,d:.8},net:{hoop:.52,handle:.95,handleR:.014,rests:.62},rod:{len:2.6,butt:.12,rest:.62,hang:.32}},cn={creel:{f:-.05,r:-(uo.log.len/2+.4),yaw:.5},kit:{f:-1.05,r:-1.05,yaw:-.55}},o0=(e,t,n)=>Math.max(t,Math.min(n,e));function bu(e,t,n,o,a,i,s=.09){let l=Math.cos(o),h=Math.sin(o),u=[];for(let[g,p]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let w=g*i/2,b=p*a/2;u.push({lf:w,lr:b,g:e(t+w*l-b*h,n+w*h+b*l)})}let A=(u[1].g+u[2].g-(u[0].g+u[3].g))/(2*i),f=(u[2].g+u[3].g-(u[0].g+u[1].g))/(2*a),c=o0(Math.atan(A),-s,s),m=o0(Math.atan(f),-s,s),d=-1/0;for(let g of u)d=Math.max(d,g.g-(g.lf*Math.tan(c)+g.lr*Math.tan(m)));return{f:t,r:n,y:d,yaw:o,tiltF:c,tiltR:m}}function Bu(e,t=.02){let n=uo.log,o={},a=(f,c)=>{let m=-1/0;for(let d=0;d<=8;d++){let g=f+(c-f)*d/8;m=Math.max(m,e(0,g))}return m},i=a(-n.len/2,0),s=a(0,n.len/2),l=i+n.axisUp-n.sink,h=s+n.axisUp-n.sink,u=Math.atan2(h-l,n.len/2),A=(l+h)/2;o.log={f:0,r:0,y:A-n.axisUp,pitch:u,axisY:A},o.seat={f:0,r:0,y:A+n.r},o.creel=bu(e,cn.creel.f,cn.creel.r,cn.creel.yaw,uo.creel.w,uo.creel.d),o.kit=bu(e,cn.kit.f,cn.kit.r,cn.kit.yaw,uo.kit.w,uo.kit.d);{let f=uo.net,c=-(n.len/2-f.hoop/2+.13),m=n.r+f.handleR,d=f.rests,g=Math.hypot(d,m),p=d,w=e(-p,c),b=A-w;for(let r=0;r<6;r++)p=Math.sqrt(Math.max(.01,g*g-b*b)),w=e(-p,c),b=A-w;let v=Math.atan2(b,p),E=Math.asin(o0(m/g,-1,1)),B=v+E;o.net={butt:{f:-p,r:c,y:w},up:B,toward:1,hoop:f.hoop,handle:f.handle,reach:d,contact:{f:-p+d*Math.cos(B),y:w+d*Math.sin(B)}}}{let f=uo.rod,c=.62,m={f:.35,r:c},d={f:1.4,r:c+.28},g=e(m.f,m.r),p=e(d.f,d.r),w={f:m.f-.05,r:m.r-.01,y:g+f.butt},b={f:d.f,r:d.r,y:p+f.rest},v=Math.hypot(b.f-w.f,b.r-w.r),E=b.y-w.y,B=Math.atan2(E,v),r=Math.atan2(b.r-w.r,b.f-w.f),x=Math.hypot(v,E)/f.len,y=S=>{let Q=S*f.len,T=Math.max(0,S-x),M=.06*T*T/(1-x)**2;return{f:w.f+Math.cos(B)*Math.cos(r)*Q,r:w.r+Math.cos(B)*Math.sin(r)*Q,y:w.y+Math.sin(B)*Q-M}};o.rod={butt:w,pitch:B,az:r,atRest:x,len:f.len,at:y,tip:y(1)},o.rests=[m,d].map((S,Q)=>{let T=Math.hypot(S.f-w.f,S.r-w.r)/Math.cos(B)/f.len,M=y(T),k=Q?p:g;return{f:M.f,r:M.r,g:k,u:T,h:M.y-k-(Q?.0105:.0155)}});let I=o.rod.tip;o.float={f:I.f,r:I.r,y:I.y-f.hang},o.line={pts:[I,{f:I.f,r:I.r,y:o.float.y+.14}]}}return o}var{sin:Bt,cos:co,PI:Mo,min:Ps,max:oa,abs:Gs}=Math,Xo=Mo*2,Dn=(e,t,n)=>new j(e,t,n),Ns=(e,t,n)=>e+(t-e)*n,ta=(e,t,n)=>{let o=Ps(1,oa(0,(n-e)/(t-e)));return o*o*(3-2*o)},Iu=0,Cu=1,lc=3,n0=4,h3=5,Su=6,r0=7,Mr=uo.log.len/2,m3=uo.log.r,p3=e=>-Mr+.03+.014*Bt(2*e+.6)+.008*Bt(5*e+2),g3=e=>Mr-.026+.01*Bt(4*e)+.006*Bt(9*e+1);function Mu(e,t){let n=oa(0,co(t)),o=oa(0,-co(t)),a=oa(0,e),i=ta(2.35,2.05,Gs(t))*ta(-.2,-.12,e)*ta(.62,.56,e),s=1-.75*i,l=oa(ta(-.012,.012,p3(t)-e),ta(-.012,.012,e-g3(t)));return m3+.01*a+.08*a*a+.014*n*ta(-.45,-.1,e)+.024*o*o-.01*l-.009*i*ta(.35,.9,Gs(t))+s*(.005*Bt(3*t+1.3+e*2.1)+.003*Bt(5*t-e*3.4)+(1-l)*.005*Bt(t*23+2.2*Bt(e*7+t*2))*(.4+.6*Bt(e*11+t*5)**2))}var a0={r:.24,rim:.375,lid:.05,stakes:28,rows:29},Sr=e=>{let t=e/a0.rim;return Ns(.176,.214,t)+.064*Bt(Mo*Ps(1,t**.8))**.9-.006};function v3(e){let t=_i(),n=e.log.pitch,o=Dn(0,Bt(n),co(n)),a=Dn(0,co(n),-Bt(n)),i=Dn(0,e.log.axisY,0),s=(v,E,B)=>{let r=i.clone().addScaledVector(o,v).addScaledVector(a,B*co(E));return r.x+=B*Bt(E),[r.x,r.y,r.z]},l=e.creel,h=Dn(co(l.yaw),Math.tan(l.tiltF),Bt(l.yaw)).normalize(),u=Dn(-Bt(l.yaw),Math.tan(l.tiltR),co(l.yaw)).normalize(),A=u.clone().cross(h).normalize(),f=h.clone().cross(A).normalize(),c=f.clone().cross(A),m=(v,E,B)=>{let r=Dn(l.f,l.y,l.r).addScaledVector(f,E*co(v)).addScaledVector(A,B).addScaledVector(c,E*Bt(v));return[r.x,r.y,r.z]},d=Math.atan2(-c.x*.85-c.z*-.3,-f.x*.85-f.z*-.3),g=v=>{let E=(Q,T,M)=>{let k=t.count;return t.net(Q,T,M),k};t.id=0,E(v?40:8,v?68:16,(Q,T)=>{let M=Ns(-Mr,Mr,T),k=Q*Xo-Mo;t.put(s(M,k,Mu(M,k)),M,k,Iu)});for(let Q of[-1,1])t.id=Q<0?0:1,t.net(v?3:1,v?48:16,(T,M)=>{let k=T*Xo*-Q-Mo,C=Mu(Q*Mr,k)*M;t.put(s(Q*(Mr+.0012*(1-M)*Bt(k*3)),k,C),C*Bt(k),C*co(k),Cu)});{let Q=[-.34,2.36,.19],T=Dn(...s(-.42,2.36,.6)).sub(Dn(...s(...Q))).normalize(),M=s(...Q),k=v?16:6;t.id=2,t.turned(M,[T.x,T.y,T.z],[[0,.06],[.045,.05],[.07,.041],[.11,.037],[.15,.036]],Iu,k,C=>1+.05*Bt(3*C+1)),t.id=3,t.turned(M,[T.x,T.y,T.z],[[.15,.036],[.1515,.018],[.151,2e-4]],Cu+.5,k)}let{rim:x,stakes:y,rows:I}=a0;t.id=0,t.net(v?6:3,v?28:12,(Q,T)=>{let M=Ns(.004,x,T);t.put(m(-Q*Xo,Sr(M)-.0085,M),Q,T,v?h3:lc+.5)});let S=Q=>x+.01+a0.lid*(1-(Q/.222)**2);if(!v)t.net(3,12,(Q,T)=>{let M=.226*(1-T);t.put(m(-Q*Xo,M,S(M)),Q,T,lc+.5)});else{let Q=(x-.016)/I,T=2,M=2,k=(_,L,H,D,z,G)=>{t.id=_,t.net(T,D,(W,F)=>{let N=W*Xo,P=co(Mo*(y*W+_)),U=(F-.5)*Mo,[q,V,O,Y]=H,te=G*P;t.put(m(-N,q(V)+(O?te+.0052*co(U):z*Bt(U)*.5),V+(O?Bt(U)*z*.56:0)+(O?0:te+.005*co(U))),W*q(V)*Xo,F,lc+.49*(.5+.5*P))})};for(let _=0;_<I;_++)k(_,0,[Sr,.01+Q*(_+.5),1,0],y*M,Q,.0042);for(let _=0;_<y;_++){let L=-_/y*Xo;t.id=_,t.cord(Array.from({length:6},(H,D)=>{let z=.004+(x-.004)*D/5;return m(L,Sr(z),z)}),.004,n0,4)}for(let[_,L,H,D]of[[Sr(x)-.001,x+.001,.0068,15],[.224,x+.014,.0056,14]])for(let z=0;z<3;z++)t.id=40+z,t.cord(Array.from({length:73},(G,W)=>{let F=W/72*Xo,N=F*D+z*Xo/3;return m(-F,_+H*.72*co(N),L+H*.72*Bt(N))}),H*.78,n0,3);for(let _=0;_<12;_++){let L=.216-_*.0172;t.id=60+_,t.net(2,y*M,(H,D)=>{let z=H*Xo,G=co(Mo*(y*H+_)),W=(D-.5)*Mo,F=oa(.002,L+Bt(W)*.0098);t.put(m(-z,F,S(L)+.0034*G*Ps(1,L/.06)+.0046*co(W)+(L-F)*.3),H*L*Xo,D,lc+.49*(.5+.5*G))})}for(let _=0;_<2;_++)t.id=80+_,t.cord(Array.from({length:33},(L,H)=>{let D=H/32,z=.01+.056*Bt(Mo*D)**.62,G=(D-.5)*.17,W=D*26+_*Mo,F=d+Mo/2,N=.0052*co(W),P=S(Gs(G))-.008+z+.0052*Bt(W);return m(F+Math.atan2(N,G),Math.hypot(G,N),P)}),.0052,n0,5);let C=(_,L,H,D)=>{t.id=D;let z=_.length-1,G=0,W=_.map(F=>Dn(...F));t.net(z,5,(F,N,P,U)=>{let q=W[Ps(z,U+1)].clone().sub(W[oa(0,U-1)]).normalize(),V=Dn(l.f,l.y+.2,l.r),O=W[U].clone().sub(V);O.addScaledVector(q,-O.dot(q)).normalize();let Y=q.clone().cross(O);!P&&U&&(G+=W[U].distanceTo(W[U-1]));let[te,ee]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][P],ae=W[U].clone().addScaledVector(Y,te*L).addScaledVector(O,ee);t.put([ae.x,ae.y,ae.z],G,te,H)})},R=[];for(let _=0;_<=26;_++){let L=Ns(-.222,.222,_/26);R.push(m(L<0?d+Mo:d,Gs(L),S(Gs(L))+.0105))}for(let _ of[-.017,0,.02,.045,.073,.099,.121]){let L=x-_;R.push(m(d,Sr(Ps(L,x))+(_<.005?.015:.0118)+(_>.11?.003:0),L))}C(R,.0135,Su,0);{let _=x-.063,L=Sr(_)+.015,H=.0205/L,D=[[-H,-.0125],[H,-.0125],[H,.0125],[-H,.0125],[-H,-.0125]];t.id=0,t.cord(D.map(([z,G])=>m(d+z,L,_+G)),.0021,r0,6),t.cord([[-H*.1,.0125],[0,0],[H*.05,-.014]].map(([z,G])=>m(d+z,L+.0022,_+G)),.0014,r0,5)}C(Array.from({length:41},(_,L)=>{let H=L/40,D=d+Ns(-1.62,1.5,H),z=x-.017-.225*Bt(Mo*H)**.75-.018*H;return m(D,Sr(z)+.011+.006*Bt(Mo*H),z)}),.0125,Su,1);for(let[_,L]of[[d-1.62,x-.017],[d+1.5,x-.035]])t.id=1,t.cord(Array.from({length:17},(H,D)=>{let z=D/16*Xo;return m(_+co(z)*.0165/.22,Sr(L)+.0125,L+Bt(z)*.0165)}),.0023,r0,6)}};g(!0);let p=t.index.length;g(!1);let w=t.mesh("","",null,"","").geometry,b=w.index.array;return{geometry:w,near:new Ne(b.slice(0,p),1),far:new Ne(b.slice(p),1)}}function Qu(e,t,n){let{geometry:o,near:a,far:i}=v3(t),s=new ft({side:ct,fog:!0});o.setIndex(a),s.name="log-and-creel",n(s);let l=s.onBeforeCompile,h=s.customProgramCacheKey.bind(s);s.onBeforeCompile=(A,f)=>{l.call(s,A,f),A.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCamp = vec4(made, own); vCampAt = position; vCampN = normal;`),A.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+x3+A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},s.customProgramCacheKey=()=>h()+"|log-and-creel";let u=new Ie(o,s);return u.name="The log and the creel",u.position.set(e.x,0,e.z),u.castShadow=!0,u.receiveShadow=!1,u.userData.lod={near:a,far:i,on:"near"},u}var x3=`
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
`;var y3=e=>.8*Math.min(1,5/Math.max(e,.1)),Mt={x:42.45,z:-12.6},zn={x0:Mt.x-4.5,x1:Mt.x+9.5,z0:Mt.z-12,z1:Mt.z+12},Ru=uo.log.len/2,ln={f:.42,r:.32,w:.28},s0={f:2.6,r:.15,w:.45},Ws=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,w3=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${Mt.x.toFixed(3)}, ${Mt.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-Ru).toFixed(3)}), vec2(0.0, ${Ru.toFixed(3)})) - ${(uo.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${Ws(cn.creel)}), dKit = length(q - ${Ws(cn.kit)});
  float dPath = stationSeg(q, vec2(${ln.f}, 0.0), vec2(${s0.f}, ${s0.r})) - ${s0.w};
  vec2 rug = abs(q - ${Ws(Jo)}) - vec2(${Jo.halfF}, ${Jo.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${ln.f}, ${-ln.r}), vec2(${ln.f}, ${ln.r})) - ${ln.w},
              min(dRug,min(dCreel - ${(uo.creel.w/2+.02).toFixed(3)}, dKit - ${(uo.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,i0=(e,t,n,o,a,i)=>{let s=a-n,l=i-o,h=Math.max(0,Math.min(1,((e-n)*s+(t-o)*l)/(s*s+l*l)));return Math.hypot(e-n-s*h,t-o-l*h)};function E3(e,t){let n=i0(e,t,ln.f,-ln.r,ln.f,ln.r)-ln.w,o=i0(e,t,-.21,.55,2.3,-.09)-.18,a=i0(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,a)+.08)/.5)))}var b3="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",ku="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",Tu="// STATION_ROOT_SCALE";function Du({scene:e,light:t,water:n=.02,time:o={value:0}}){let a=(E,B,r)=>new j(Mt.x+E,B,Mt.z+r),i=[],l=Math.ceil((zn.x1-zn.x0)/.5),h=Math.ceil((zn.z1-zn.z0)/.5),u=Array.from({length:l*h},()=>[]),A=(E,B)=>[Math.floor((E-zn.x0)/.5),Math.floor((B-zn.z0)/.5)];function f(E){let B=E.geometry.attributes.position,r=E.geometry.index;if(!B)return;E.updateWorldMatrix(!0,!1);let x=[new j,new j,new j],y=r?r.count:B.count;for(let I=0;I<y;I+=3){for(let H=0;H<3;H++)x[H].fromBufferAttribute(B,r?r.getX(I+H):I+H).applyMatrix4(E.matrixWorld);let S=Math.min(x[0].x,x[1].x,x[2].x),Q=Math.max(x[0].x,x[1].x,x[2].x),T=Math.min(x[0].z,x[1].z,x[2].z),M=Math.max(x[0].z,x[1].z,x[2].z);if(Q<zn.x0||S>zn.x1||M<zn.z0||T>zn.z1)continue;let k=i.length;i.push(x.map(H=>[H.x,H.y,H.z]));let[C,R]=A(S,T),[_,L]=A(Q,M);for(let H=Math.max(0,C);H<=Math.min(l-1,_);H++)for(let D=Math.max(0,R);D<=Math.min(h-1,L);D++)u[D*l+H].push(k)}}function c(E,B,r=!1){let[x,y]=A(E,B);if(x<0||y<0||x>=l||y>=h)return r?n:null;let I=-1/0,S=1/0,Q=n;for(let T of u[y*l+x]){let[M,k,C]=i[T],R=(k[2]-C[2])*(M[0]-C[0])+(C[0]-k[0])*(M[2]-C[2]);if(Math.abs(R)>1e-12){let _=((k[2]-C[2])*(E-C[0])+(C[0]-k[0])*(B-C[2]))/R,L=((C[2]-M[2])*(E-C[0])+(M[0]-C[0])*(B-C[2]))/R,H=1-_-L;_>=-1e-6&&L>=-1e-6&&H>=-1e-6&&(I=Math.max(I,_*M[1]+L*k[1]+H*C[1]))}if(r)for(let _ of i[T]){let L=(_[0]-E)**2+(_[2]-B)**2;L<S&&(S=L,Q=_[1])}}return I>-1/0?I:r?Q:null}let m=(E,B)=>c(E,B,!0),d=(E,B=16777215)=>{let r=new ft({map:E,color:B,side:ct,fog:!0});return t(r),r},g=(E,B)=>{let r=[],x=[],y=[],I=[],S=new j,Q=new yr;for(let C of B)C.updateMatrixWorld(!0),C.traverse(R=>{if(!R.isMesh)return;let{position:_,normal:L,color:H}=R.geometry.attributes,D=r.length/3,z=R.material.color;Q.getNormalMatrix(R.matrixWorld);for(let G=0;G<_.count;G++)r.push(...S.fromBufferAttribute(_,G).applyMatrix4(R.matrixWorld)),x.push(...S.fromBufferAttribute(L,G).applyMatrix3(Q).normalize()),y.push(z.r*(H?H.getX(G):1),z.g*(H?H.getY(G):1),z.b*(H?H.getZ(G):1));for(let G of R.geometry.index.array)I.push(D+G);R.geometry.dispose()});let T=new ot;T.setIndex(I),T.setAttribute("position",new De(r,3)),T.setAttribute("normal",new De(x,3)),T.setAttribute("color",new De(y,3));let M=d(null);M.vertexColors=!0;let k=new Ie(T,M);return k.name=E,k},p=new Ot;p.name="fishing_station";async function w(){if(!i.length)return console.warn("station: no turf sampled round the seat"),null;let E=Bu((D,z)=>m(Mt.x+D,Mt.z+z),n);p.add(v.seat=Qu(Mt,E,t));let B=NA({material:D=>new ft({...D,fog:!0}),light:t});B.draw((D,z)=>{let G=E.rod.at(D);return z.set(Mt.x+G.f,G.y,Mt.z+G.r)});let r=new Ot,x=new ft({color:7230779}),y=E.rod.az,I=new j(-Math.sin(y),0,Math.cos(y));for(let D of E.rests){let z=a(D.f,D.g+D.h,D.r),G=new Ie(new jt(.011,.014,D.h+.1,6),x);G.position.copy(z).add(new j(0,-(D.h+.1)/2,0)),r.add(G);for(let W of[-1,1]){let F=new j(0,1,0).addScaledVector(I,W*.75).normalize(),N=new Ie(new jt(.006,.009,.07,5),x);N.position.copy(z).addScaledVector(F,.035),N.quaternion.setFromUnitVectors(new j(0,1,0),F),r.add(N)}}let S=new EA(new ot().setFromPoints(E.line.pts.map(D=>a(D.f,D.y,D.r))),new wA({color:15920868,transparent:!0,opacity:.8,fog:!0})),Q=a(E.line.pts[0].f,E.line.pts[0].y,E.line.pts[0].r),T=new j;S.onBeforeRender=(D,z,G)=>{S.material.opacity=y3(T.setFromMatrixPosition(G.matrixWorld).distanceTo(Q))};let M=new Ie(HA(12),new ft({color:16777215})),k=E.line.pts[1];M.scale.setScalar(Tl),M.position.copy(a(k.f,k.y-FA*Tl,k.r));let C=B.group.children[0];B.group.remove(C);let R=g("rod_fittings",[B.group,M]),_=g("rod_rests",[r]);for(let D of[C,R,_])D.castShadow=!0;C.frustumCulled=!0,p.add(C,R,_,S),v.resting=[C,R,S];let L=[],H=[];for(let D of i){let z=D.map(G=>E3(G[0]-Mt.x,G[2]-Mt.z));if(!(Math.max(...z)<.01&&!D.some(G=>Math.abs(G[0]-Mt.x)<2.2&&Math.abs(G[2]-Mt.z)<2.1)))for(let G=0;G<3;G++)L.push(D[G][0],D[G][1]+.012,D[G][2]),H.push(z[G])}if(L.length){let D=new ot;D.setAttribute("position",new De(L,3)),D.setAttribute("aWorn",new De(H,1)),D.computeVertexNormals();let z=new ft({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(z);let G=z.onBeforeCompile,W=z.customProgramCacheKey.bind(z);z.onBeforeCompile=(N,P)=>{G.call(z,N,P),N.vertexShader=`attribute float aWorn; varying float vWorn; varying vec2 vWornXZ;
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
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${Ws(cn.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact);`)},z.customProgramCacheKey=()=>W()+"|worn";let F=new Ie(D,z);F.renderOrder=1,p.add(F)}return v.picnic=Eu(Mt,m,E,t),p.add(wu(Mt,m,n,t,o),v.picnic),e.add(p),v.picnic.updateWorldMatrix(!0,!1),v.layout=E,console.info(`station: seat ${E.seat.y.toFixed(2)} m (${(E.seat.y-m(Mt.x,Mt.z)).toFixed(2)} over the turf), log pitched ${(E.log.pitch*57.3).toFixed(1)} deg, net at ${(E.net.up*57.3).toFixed(0)} deg, rod ${(E.rod.pitch*57.3).toFixed(0)} deg, ${i.length} turf triangles`),E}function b(E,B=()=>null){let r=0,x=(I,S)=>{if(!I||I.userData.station)return;I.userData.station=!0;let Q=I.onBeforeCompile,T=I.customProgramCacheKey.bind(I);I.onBeforeCompile=(M,k)=>{Q.call(I,M,k);for(let[C,R]of S){if(!M.vertexShader.includes(C)){console.warn("station: meadow anchor missing in",I.name||I.type,C);continue}M.vertexShader=M.vertexShader.replace(C,C+R)}M.vertexShader=w3+M.vertexShader,S[0][0]===Tu&&M.fragmentShader?.includes("vEntryRest")&&(M.fragmentShader=M.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${Mt.x}, ${Mt.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},I.customProgramCacheKey=()=>T()+"|station",I.needsUpdate=!0,r++},y=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return E.traverse(I=>{if(!I.isMesh)return;let S=I.material?.name||"";if(/blade/i.test(S))for(let Q of[I.material,B(I.material)])x(Q,[[Tu,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[b3," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(S)&&(x(I.material,[[ku,y]]),x(I.customDepthMaterial,[[ku,y]]))}),r}let v={sampleGround:f,build:w,clearMeadow:b,ground:m,turfAt:c,group:p,layout:null,resting:[],SEAT:Mt,footprint:{...Mt,rug:Jo,creel:cn.creel}};return v}var zu=`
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
`;var{sin:_u,cos:c0,tan:B3,abs:I3,min:fc,max:C3}=Math,_t=(e,t,n)=>new j(e,t,n),ts=.3176,Ac=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),Lu=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),er={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},Qr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},Jt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},tr={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},S3=90,M3=Er;function Fu(e=_t(1,1,1),t=!1,n=()=>Jt.foot){let{piece:o,bolt:a,mesh:i}=_a(e,t,S3),s=_t(1,0,0),l=_t(0,c0(ts),-_u(ts));Ac.forEach((f,c)=>o(1+c,_t(-f.l+.004*c,f.y,f.z),_t(f.l-.003*c,f.y,f.z),_t(0,0,1),f.w,f.t,{r:.014,rows:26,dark:(m,d,g,p)=>{let w=p>.3?c<2:p<-.3?c>0:!1,b=(d+f.t)/(2*f.t);return(w?1-.72*fc(1,b*1.8):1)*(d>0?.72:1)}})),Lu.forEach((f,c)=>o(4+c,_t(-f.l,f.y,f.z),_t(f.l,f.y,f.z),l,f.w,f.t,{r:.014,rows:c?26:46,dark:(m,d,g,p)=>p<-.3&&c<2?.62:p>.3&&c>0?.8:1}));for(let f of[-1,1]){let c=B3(ts),m=d=>_t(f*er.x,d,er.z0-c*1.013*d);o(f>0?7:8,m(er.y[0]),m(er.y[1]),s,er.w,er.t,{rows:14,r:.013,dark:(d,g,p,w,b)=>((er.y[0]+er.y[1])/2+p*c0(ts)<-.1?.72:1)*(b<-.3||b>.3?1:.94)}),o(f>0?9:10,_t(f*Qr.x,Qr.y,Qr.z[0]),_t(f*Qr.x,Qr.y,Qr.z[1]),s,Qr.w,Qr.t,{rows:8,dark:()=>.62}),Jt.z.forEach(([d,g],p)=>{let w=B=>_t(f*Jt.x,B,d+g*(Jt.from-B)),b=()=>{let B=Jt.foot;for(let r=0;r<4;r++)B=C3(Jt.foot-.6,fc(Jt.foot,n(f*Jt.x,d+g*(Jt.from-B))-.05));return B},v=b(),E=w(Jt.top).distanceTo(w(v))/2;o(11+p*2+(f>0?0:1),w(Jt.top),w(v),s,Jt.w,Jt.t,{rows:8,r:.013,dark:(B,r,x)=>.66+.34*fc(1,(x+E)/.1)})}),o(f>0?15:16,_t(f*tr.x,tr.y,tr.z[0]),_t(f*tr.x,tr.y,tr.z[1]),s,tr.w,tr.t,{rows:7,r:.01,caps:[0,0],dark:(d,g,p)=>.7+.3*fc(1,(.2875-I3(p)-.055)/.05)})}let h=0,u=_t(0,_u(ts),c0(ts));for(let f of[-1,1]){for(let[c,m]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let d of m)a(_t(f*(.872+.006*M3(h)),Ac[c].y+Ac[c].t-4e-4,Ac[c].z+d),_t(0,1,0),h++);Lu.forEach((c,m)=>{for(let d of m<2?[-.055,.055]:[0])a(_t(f*er.x,c.y,c.z).addScaledVector(l,d).addScaledVector(u,c.t-4e-4),u,h++)});for(let c of[-.288])for(let[m,d]of Jt.z)a(_t(f*(Jt.x+Jt.w-4e-4),c,m+d*(Jt.from-c)),_t(f,0,0),h++);for(let c of[-.119,.426])a(_t(f*(Jt.x+Jt.w-4e-4),tr.y,c),_t(f,0,0),h++)}let A=i();return A.computeBoundingSphere(),A.boundingBox=new pt(_t(-1.081,-.841,-.567),_t(1.08,.839,.564)).applyMatrix4(new tt().makeScale(1/e.x,1/e.y,1/e.z)),A}var Hu=La+`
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
`;function Nu(e,t,n,o,a){e.onBeforeCompile=i=>{Object.assign(i.uniforms,{uBenchSun:t,uBenchLive:a,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),i.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),i.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Hu+o+i.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-v480"}function uc(e,t,n){let{x:o,z:a,plate:i,arm:s,hood:l,glass:h,cage:u,foot:A,end:f}=t;e.userData.lantern=t;let c=e.onBeforeCompile,m=e.customProgramCacheKey.bind(e),d="-lantern-v647-"+JSON.stringify(t),g=Math.tan(Math.PI/(n?6:8)).toFixed(7);e.customProgramCacheKey=()=>m()+d,e.onBeforeCompile=(p,w)=>{c(p,w),p.uniforms.uGardenBrush=Ao(),p.vertexShader=`varying vec4 vLantern;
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
      #include <opaque_fragment>`)}}var Q3=[2.377,1.745,-8.098],R3=e=>e.toFixed(3),os=`
vec3 porchLight(vec3 p,vec3 n,float away){
  vec3 to=vec3(${Q3.map(R3).join(",")})-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away));
}
`;var{abs:na,sin:ns,cos:Pu,pow:Gu,max:Us}=Math;function Wu(e){let t=0;for(let n=0;n<e.count;n++){if(na(e.getY(n))>.002)continue;let o=e.getX(n),a=e.getZ(n),i=xt.x[o<0?0:1],s=xt.z[a<0?0:1];na(o-i)>.17||na(a-s)>.13||(e.setX(n,i+(o<0?.082:-.082)),e.setZ(n,s+(a<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function Uu(e,t,n){let s=[],l=[],h=[];function u(d,g,p,w,b){let v=d*e*.5,E=g*n*.5,B=na(v),r=na(E),x=.082,y=Us(0,B-e*.5+x),I=Us(0,r-n*.5+x),S=1-x/Us(x,Math.sqrt(y*y+I*I)),Q=Math.exp(-10*(v-.034)*(v-.034)),T=Gu(Us(0,g),6),M=(G,W)=>Us(0,1-na(v-G)/W),k=T*(.023*M(-.49,.094)+.012*M(-.254,.042)+.027*M(.49,.061)+.009*M(.394,.092)),C=.0029*ns(17*v+7*E)+.002*ns(4*v-22*E+.7),R=Gu(na(d),6),_=t*.5-w+C-.007*Q-.003*T-k*b,L=.0023*Pu(32*v+3*E)+.003*ns(12*v+7*E),H=v-d*(p+y*S)-d*R*(.006+.008*Pu(14*E)+.002*ns(19*E+_*74)),D=E-g*(p+I*S)-T*(.006+.01*Q+L+k*b*.69);s.push(H,_,D);let z=(.94+.027*ns(16*v+3*g)+.034*ns(3*v-8*E)+Q*.106)*(1-.27*k/.024)*(1+.092*b);return l.push(.52*z,.437*z,.32*z),s.length/3-1}for(let d=0;d<=16;d++)for(let g=0;g<=36;g++){let p=u(2*g/36-1,2*d/16-1,.034,0,0);!g||!d||(g===1&&d===1||g===36&&d===16?h.push(p-37-1,p-1,p,p-37-1,p,p-37):h.push(p-37-1,p-1,p-37,p-37,p-1,p))}let A=[];for(let d=0;d<36;d++)A.push(d);for(let d=0;d<16;d++)A.push(d*37+36);for(let d=36;d>0;d--)A.push(592+d);for(let d=16;d>0;d--)A.push(d*37);let f=A;for(let[d,g,p]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let w=A.map(b=>u(2*(b%37)/36-1,2*Math.floor(b/37)/16-1,d,g,p));for(let b=0;b<w.length;b++){let v=(b+1)%w.length;h.push(f[b],f[v],w[b],f[v],w[v],w[b])}f=w}let c=u(0,0,0,t,0);for(let d=0;d<f.length;d++)h.push(f[d],f[(d+1)%f.length],c);let m=new ot;return m.setAttribute("position",new De(s,3)),m.setAttribute("color",new De(l,3)),m.setIndex(h),m.computeVertexNormals(),m}function Ou(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=Ao(),o.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var qu=`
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
}`;var k3=`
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
}`,T3=`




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
}`;function dc(e,t,n,o,a,i=null,s=!1){let l=s&&e.userData?.lantern;e.onBeforeCompile=h=>{Object.assign(h.uniforms,{uGardenSun:t,uGardenLive:a,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s&&(h.uniforms.uTimber=Co(),h.vertexShader=`varying vec3 vPlank;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),h.fragmentShader=`uniform mat4 modelMatrix;
`+os+Yo+qu+T3+k3+`varying vec3 vPlank;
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!i+"-"+s,l&&uc(e,l,!1)}var D3=`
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
`;function Vu(e,t,n,o){let a=e.onBeforeCompile,i=e.customProgramCacheKey.bind(e);e.onBeforeCompile=s=>{a(s),e.isMeshDepthMaterial||l1(s),Object.assign(s.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:n,uSillWorldToLocal:{value:o}}),s.vertexShader=D3+s.vertexShader,s.vertexShader=s.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),s.vertexShader=s.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>i()+"-sill-wind-v369g"}var z3=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp","tree"],_3=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),L3=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookon")||"").split(",").filter(Boolean):[]),F3=new Set(["tree"]),oo=new Set(z3.filter(e=>!_3.has(e)&&(!F3.has(e)||L3.has(e)))),Ku=[...oo].map(e=>{let t="LOOK_"+e.toUpperCase();return`#ifndef ${t}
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
`,Rr=16,fn={rect:{value:Array.from({length:Rr},()=>new vt(0,0,-1,-1))},wall:{value:new Float32Array(Rr).fill(-9)},kind:{value:new Float32Array(Rr)},n:0};function Yu(e,t=!1,n=-3.52,o=1.47){if(fn.n>=Rr)return;let a=e.max.x-e.min.x,i=e.max.z-e.min.z,s=fn.n++;i<a?(fn.rect.value[s].set(e.min.x,e.min.y,e.max.x,e.max.y),fn.wall.value[s]=e.min.z>n?0:1):(fn.rect.value[s].set(-e.max.z,e.min.y,-e.min.z,e.max.y),fn.wall.value[s]=e.min.x<o?2:3),fn.kind.value[s]=t?1:0}var ju=`uniform vec4 uHwOpen[${Rr}]; uniform float uHwOpenWall[${Rr}], uHwOpenKind[${Rr}];
`,Ju=`{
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
}`,Xu=`{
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
}`,$u=`{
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
}`,Zu=`{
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
}`,H3=`
vec3 oiledPlank(vec3 c,float mean,vec2 p,float id,float fine){
  float art=clamp(dot(c,vec3(.2126,.7152,.0722))/mean,.30,1.45), shift=17.*id;
  float sway=.010*sin(p.y*2.3+id*1.9)+.006*hwNoise(vec2(p.y*3.1,id*5.));
  float figure=hwNoise(vec2((p.x+sway)*46.+shift,p.y*.9+id*3.)), pores=hwNoise(vec2((p.x+sway)*620.+shift,p.y*9.)), wash=hwNoise(vec2(p.x*9.+shift,p.y*1.7+id));
  vec3 oak=mix(vec3(.300,.098,.022),vec3(.640,.270,.072),clamp(.62+.30*(figure-.5)+.26*(wash-.5)+.26*(hwNoise(vec2(id*7.3,2.1))-.5),0.,1.));
  oak*=1.-.12*fine*smoothstep(.62,.92,pores);
  return oak*1.4*mix(1.,art,.34);
}
`,N3=`{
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
}`;function ed(e,t){let n=new Fe(t.x[1]-t.x[0],t.side*(t.y[1]-t.y[0])),o=`
  if(vDoorEye.z*uDoorSize.y>0.)diffuseColor.rgb*=1.+3.4*porchLight(vec3(${t.x[0].toFixed(3)}+vMapUv.x*uDoorSize.x,${t.y[1].toFixed(3)}-vMapUv.y*abs(uDoorSize.y),-7.700),vec3(0.,0.,-1.),1./gl_FragCoord.w);`;e.onBeforeCompile=a=>{a.uniforms.uTimber=Co(),a.uniforms.uDoorSize={value:n},a.vertexShader=`varying vec3 vDoorEye;
`+a.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 fromLeaf=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
      vDoorEye=vec3(dot(fromLeaf,normalize(modelMatrix[0].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[1].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[2].xyz)));`),a.fragmentShader=`varying vec3 vDoorEye; uniform vec2 uDoorSize;
`+(t.side<0?os:"")+Yo+ra+H3+a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+N3+(t.side<0?o:""))},e.customProgramCacheKey=()=>"door-light-v647-"+t.side}var td=oo.has("house");function od(e,t,n,o,a,i,s=!1){let l=h=>new t.Color(...h.map(u=>u/255)).convertSRGBToLinear();e.onBeforeCompile=h=>{Object.assign(h.uniforms,{uChimneySun:n,uChimneyLive:i,uChimneyLit:{value:l(s?[103,106,98]:td?[152,120,92]:[169,155,128])},uChimneyShade:{value:l(s?[43,47,43]:td?[54,41,26]:[49,54,45])},uChimneyMedian:{value:l(s?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),h.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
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
   ${s?"":Zu}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"weathered-chimney-v568-plain-"+s}var Fo=.05,or=800,rs=720,as=-12,Os=-20,{smoothstep:nd}=Rt;function qs(e,t){return(t===2?.1:.16)*Math.sin(.38*e+t*2.1)+.05*Math.sin(e*1.05+.7)}function Vs(e,t){return t===1?.34+.07*Math.sin(e*.5+1):t===2?.68+.09*Math.sin(.45*e+2):.52+.1*Math.sin(.42*e+.4)}function rd(e){let t=367,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=new Float32Array(or*rs*2);function a(u,A,f,c,m){let d=(u-as)/Fo-.5,g=(A-Os)/Fo-.5;for(let p=Math.max(0,Math.ceil(g-11));p<=Math.min(rs-1,g+11);p++)for(let w=Math.max(0,Math.ceil(d-11));w<=Math.min(or-1,d+11);w++){let b=(w-d)*Fo,v=(p-g)*Fo,E=b*f+v*c,B=v*f-b*c,r=1-E*E*20-B*B*64,x=1-E*E*3.45-B*B*5.4,y=2*(p*or+w);r>0&&(o[y]+=m*r*r),x>0&&(o[y+1]+=m*x*x)}}for(let[u,A]of e.entries()){let f=0,c=A.slice(1).map(([g,p],w)=>{let[b,v]=A[w],E=g-b,B=p-v,r=Math.hypot(E,B);return f+=r,{x:b,z:v,u:E/r,v:B/r,start:f-r,end:f}}),m=[132,48,138][u],d=[4.3,3.1,1.35][u];for(let g=0;g<m;g++){let p=g%9===0,w=(n()+n()+n()-1.5)*.78+(p?(g%2?1:-1)*1.13:0),b=6.283*n(),v=.51+.21*n(),E=g%2?1:-1,B=0,r=f-n()**2*d;for(let x=n()*v;x<r;x+=v+.11*(n()-.5)){for(;x>c[B].end;)B++;let y=c[B],I=x-y.start,S=u===1?0:1-nd(x,.15,2.2),Q=Vs(x,u)+.3*S,T=w+.19*Math.sin(b+x*1.12)+.13*(n()-.5),M=qs(x,u)+Q*T+E*(.068+.042*n()),k=y.x+I*y.u-M*y.v,C=y.z+I*y.v+M*y.u;a(k,C,y.u,y.v,(p?.72:1)*(1-nd(x,r-.85,r))),E=-E}}}let i=new Uint8Array(o.length);for(let u=0;u<o.length;u+=2)o[u+1]&&(i[u]=Math.round(255*(1-Math.exp(-.154*o[u]))),i[u+1]=Math.round(255*(1-Math.exp(-.027*o[u+1]))));for(let u=Math.floor((11-Os)/Fo);u<rs;u++){let A=Os+(u+.5)*Fo;for(let f=Math.floor((9-as)/Fo);f<(12-as)/Fo;f++){let c=as+(f+.5)*Fo,m=j1(c,A);if(!m)continue;let d=2*(u*or+f);i[d]=Math.max(i[d],Math.round(255*.73*m)),i[d+1]=Math.max(i[d+1],Math.round(255*.84*Math.sqrt(m)))}}o=null;let s=new Ko(i,or,rs,vr);s.minFilter=s.magFilter=Wt,s.needsUpdate=!0;let l=new vt(as,Os,Fo*or,Fo*rs);function h(u,A,f=0){let c=(u-as)/Fo-.5,m=(A-Os)/Fo-.5,d=Math.floor(c),g=Math.floor(m);if(d<0||g<0||d>=or-1||g>=rs-1)return 0;let p=(g*or+d)*2+f,w=p+2*or;return((i[p]*(1-c+d)+i[p+2]*(c-d))*(1-m+g)+(i[w]*(1-c+d)+i[w+2]*(c-d))*(m-g))/255}return{texture:s,frame:l,sample:h}}var ad=oo.has("ground"),sd=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],id=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],cd=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function P3(e,{N:t,x0:n,z0:o,cw:a,ch:i}){let l=7.839999999999999;for(let h of[sd,cd,id])for(let u=1;u<h.length;u++){let[A,f]=h[u-1],[c,m]=h[u],d=c-A,g=m-f,p=d*d+g*g,w=Math.max(0,Math.floor((Math.min(A,c)-2.8-n)/a)),b=Math.min(t-1,Math.ceil((Math.max(A,c)+2.8-n)/a)),v=Math.max(0,Math.floor((Math.min(f,m)-2.8-o)/i)),E=Math.min(t-1,Math.ceil((Math.max(f,m)+2.8-o)/i));for(let B=v;B<=E;B++){let r=o+B*i-f;for(let x=w;x<=b;x++){let y=n+x*a-A,I=Math.max(0,Math.min(1,(y*d+r*g)/p)),S=y-I*d,Q=r-I*g,T=S*S+Q*Q;if(T>=l)continue;let M=(B*t+x)*4;e[M]=Math.max(e[M],Math.round(255*(1-ss(1.6,2.8,Math.sqrt(T)))))}}}}var ss=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function G3(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function l0(e,t,n,o=0,a=0){let{N:i,x0:s,z0:l,cw:h,ch:u}=e;function A(d,g,p,w){let b=new Int32Array(i),v=new Float64Array(i),E=Math.floor(d*p+w);for(let B=0;B<i;B++){let r=(d+B*g)*p+w,x=Math.floor(r),y=r-x;b[B]=x-E,v[B]=y*y*(3-2*y)}return{first:E,index:b,weight:v,n:b[i-1]+2}}let f=A(s,h,t,o),c=A(l,u,n,a),m=new Float64Array(f.n*c.n);for(let d=0;d<c.n;d++)for(let g=0;g<f.n;g++)m[g+d*f.n]=G3(f.first+g,c.first+d);return(d,g)=>{let p=f.index[d]+c.index[g]*f.n,w=f.weight[d],b=c.weight[g],v=m[p]*(1-w)+m[p+1]*w,E=m[p+f.n]*(1-w)+m[p+f.n+1]*w;return v*(1-b)+E*b}}function W3({N:e,cw:t,ch:n,h:o},a,i,s){let l=(t+n)*.25,h=Math.max(t,n);for(let u=0,A=0;u<e;u++)for(let f=0;f<e;f++,A++){let c=s[A]-i[A],m=Math.abs(c),d=c-Math.sign(c)*Math.min(l,m*.5);if(m<2*h&&f>0&&f<e-1&&u>0&&u<e-1){let g=(o[A+1]-o[A-1])/(2*t),p=(o[A+e]-o[A-e])/(2*n),w=Math.sqrt(g*g+p*p);if(w>.001){let b=Math.max(-m,Math.min(m,(a-o[A])/w));d+=(b-d)*(1-ss(h,2*h,m))}}s[A]=Math.max(-8,Math.min(8,d))}return s}function ld(e,t=.02,n={}){let{N:o,x0:a,z0:i,cw:s,ch:l,h}=e,u=Math.hypot(s,l),A=B=>{let r=new Float32Array(o*o);for(let x=0;x<o*o;x++)r[x]=B(x)?1e9:0;for(let x=0;x<o;x++)for(let y=0;y<o;y++){let I=x*o+y;if(!r[I])continue;let S=r[I];y>0&&(S=Math.min(S,r[I-1]+s)),x>0&&(S=Math.min(S,r[I-o]+l),y>0&&(S=Math.min(S,r[I-o-1]+u)),y<o-1&&(S=Math.min(S,r[I-o+1]+u))),r[I]=S}for(let x=o-1;x>=0;x--)for(let y=o-1;y>=0;y--){let I=x*o+y;if(!r[I])continue;let S=r[I];y<o-1&&(S=Math.min(S,r[I+1]+s)),x<o-1&&(S=Math.min(S,r[I+o]+l),y<o-1&&(S=Math.min(S,r[I+o+1]+u)),y>0&&(S=Math.min(S,r[I+o-1]+u))),r[I]=S}return r},f=A(B=>h[B]>t),c=A(B=>!(h[B]>t)),m=W3(e,t,f,c),d=new Uint8Array(o*o*4);P3(d,e);let g=l0(e,.075,.15,1.3,2.1),p=l0(e,.17,.3,5,9),w=oo.has("band")?l0(e,.3,.3):null;for(let B=0;B<o;B++)for(let r=0;r<o;r++){let x=B*o+r,y=a+r*s,I=i+B*l,S=Math.max(r-1,0),Q=Math.min(r+1,o-1),T=Math.max(B-1,0),M=Math.min(B+1,o-1),k=(h[B*o+Q]-h[B*o+S])/((Q-S)*s),C=(h[M*o+r]-h[T*o+r])/((M-T)*l),R=Math.sqrt(k*k+1+C*C),_=(-k*.84+.242-C*.485)/R,L=Math.min(Math.max(1+.85*(_/.242-1),.75),1.3),H=.62*(g(r,B)-.5)+.38*(p(r,B)-.5);if(H=Math.tanh(4*H)*.5,L*=1+.3*H,w){let U=Math.hypot(15.3,5.4),q=((y-11.5)*15.3+(I- -7.7)*5.4)/(U*U),V=-5.4/U,O=15.3/U,Y=(y-11.5)*V+(I- -7.7)*O+2.5*(w(r,B)-.5),te=ss(-1,1.5,Y)*(1-ss(4,14,Y))*ss(-.1,.1,q)*(1-ss(.92,1.12,q));L*=1-.52*te}let D=Math.min(1,Math.max(0,.5+(L-1)/.84));d[x*4+1]=Math.round(Math.min(f[x]/6,1)*255),d[x*4+2]=Math.round(D*255),d[x*4+3]=Math.round((.5+m[x]/16)*255)}let b=new Ko(d,o,o,To,fo);b.magFilter=Wt,b.minFilter=Wt,b.generateMipmaps=!1,b.wrapS=b.wrapT=Un,b.flipY=!1,b.needsUpdate=!0;let v=new vt(a-.5*s,i-.5*l,o*s,o*l),E=rd([hc,mc,pc]);return{tex:b,wear:E,uniforms:{uBedTile:Qn.bed,uTread:{value:E.texture},uTreadFrame:{value:E.frame},uTreeFoot:{value:new Fe(n.trunk?.[0]??-1e3,n.trunk?.[2]??-1e3)},uStoneFrame:{value:new vt},uStoneHalf:{value:new Fe},uHomeFrame:{value:new vt},uHomeHalf:{value:new Fe},uGround:{value:b},uGroundBox:{value:v}}}}function f0(e){let t=[];for(let n=0;n+1<e.length;n++){let o=e[Math.max(n-1,0)],a=e[n],i=e[n+1],s=e[Math.min(n+2,e.length-1)],l=Math.max(1,Math.ceil(Math.hypot(i[0]-a[0],i[1]-a[1])/.8));for(let h=0;h<l;h++){let u=h/l,A=u*u,f=A*u;t.push([0,1].map(c=>.5*(2*a[c]+(-o[c]+i[c])*u+(2*o[c]-5*a[c]+4*i[c]-s[c])*A+(-o[c]+3*a[c]-3*i[c]+s[c])*f)))}}return t.push(e[e.length-1]),t}var A0=e=>e.slice(1).reduce((t,n,o)=>t+Math.hypot(n[0]-e[o][0],n[1]-e[o][1]),0),hc=f0(sd),mc=f0(cd),pc=f0(id),J4=A0(hc),X4=A0(mc),$4=A0(pc),Ks=Ku,aa=Mn+`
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
`;var Ho={half:55,near:200,far:700},fd={tan:.012,max:.5},gc=e=>e.toFixed(4),Ys="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",No=Ks+Mn+`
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
 float shK=4096./uShSize.x,texM=${gc(2*Ho.half)}/uShSize.x,rFar=${gc(fd.max)}/texM;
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


 float w=mix(dmin,dz/n,.25)*${gc(Ho.far-Ho.near)}*${gc(fd.tan)}/texM;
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
`,U3=`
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
`,Ad="vec3(.97815,0.,.20791)";function An(e,t,n,o,{wind:a=!1,turf:i=!1,glass:s=!1,roof:l=!1,bark:h=!1,soft:u=!1,stiff:A=!1,skim:f=!1,trim:c=!1,leafy:m=!1,houseCentre:d=null,bank:g=null,ground:p=null}={}){let w=!!e.userData.glints,b=e.onBeforeCompile,v=e.customProgramCacheKey.bind(e);e.onBeforeCompile=E=>{b(E),(i||h||c)&&(E.uniforms.uGardenBrush=Ao()),l&&(E.uniforms.uLimeTile=Qn.lime),E.vertexShader=E.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(E.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),c&&(E.uniforms.uHouseCentre={value:d},E.uniforms.uTimber=Co()),i&&p&&Object.assign(E.uniforms,p.uniforms),i&&p&&g&&Object.assign(E.uniforms,{uSea:g.level,uBankTime:g.time});let B=i&&p&&!a;E.vertexShader=(B?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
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
`+U3+E.fragmentShader);let r=i&&p?`uniform mat4 uShMatrix;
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
`:"",x=f?`uniform mat4 uShMatrix;
  float timberShadow(){
    if(uShOn<.5||shFaces<=0.)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    vec2 slope=abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.);
    return scenePcf(c,slope,1.6);
  }
`:"",y=`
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

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${Ad})*sign(dot(sceneKey,${Ad}))*(1.-smoothstep(9.,18.,away))*step(1.5,vCloth.w);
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
    ${oo.has("house")?Xu:"outgoingLight*=1.-.22*roofFar*(1.-smoothstep(.0,.13,fract(v/.95)));"}

    ${$u}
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
  `,I=s?"vec2 q = vGlassUv;":"#include <opaque_fragment>";E.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(c?Yo+" uniform vec3 uHouseCentre;":"")+(l?" varying vec3 vRoofLocal, vSlopeNormal;"+ra+Li+_A:"")+`
`+No+(i&&p?aa:"")+(i&&p&&g?X1:"")+r+x+E.fragmentShader.replace(I,y+I)},e.customProgramCacheKey=()=>v()+"-scene-light-v663-"+(l?"hw-":"")+(A?"stiff-":"")+(f?"skim-":"")+(m?"leafy-":"")+(w?"glints-":"")+[a,i,s,l,h,u,c,!!p,!!(i&&p&&g)].join("-"),e.needsUpdate=!0}function ud(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var{abs:is,min:no,max:sa,sqrt:dd}=Math,_n={x:2.229,z:1.014,w:1.4,d:.62},vc=_n;function Qo(e,t,n,o){let a=sa(is(e)-n,0),i=sa(is(t)-o,0);return dd(a*a+i*i)}function O3(e,t){let{x:[n,o],z:[a,i]}=xt,s=Qo(e-(n+o)*.5,t-(a+i)*.5,(o-n)*.5,(i-a)*.5),l=Qo(e-vc.x,t-vc.z,vc.w*.5+.045,vc.d*.5+.048),h=Qo(e-1.466,t+8.19,.94,.54),u=.048+Qo(e-1.466,t+8.708,1.036,.298),A=no(is(e+1.921),is(e-5.838)),f=.074+Qo(A,t-.927,.524,.208);return no(s,l,h,u,f)}function cs(e,t,n,o){if(!o||e<-9||e>-2||n<-11||n>-5)return 0;let a=o[0]*e+o[8]*n+o[12]-1.466,i=o[2]*e+o[10]*n+o[14]+8.38,s=no(1,Qo(a,i,1.04,.485)/.53);return no(0,.026-(t+o[13]))*(1-s*s*(3-2*s))}function hd(e,t,n,o,a,i,s,l){if(t>=.6)return cs(e,t,n,o);let h=a(e,n);if(h>=.25)return 0;let u=h-t,A=no(1,(.25-h)/.1),f=A*A*(3-2*A);if(i){let c=1-.54*f;for(let m=s;m<s+2;m++){let d=i.getX(m),g=i.getZ(m),p=i.getY(m);(d*l.x)**2+(g*l.z)**2>.11**2||i.setXYZ(m,d*c,p+no(0,-.016/l.y-p)*f,g*c)}}return(u-sa(.012,no(.023,u)))*f}function js(e,t,n,o){let a=1/0;if(n&&e>-16&&e<14&&t>-19&&t<14&&(a=O3(n[0]*e+n[8]*t+n[12],n[2]*e+n[10]*t+n[14])),t>6&&t<22&&e>4&&e<17&&(a=no(a,.96*sa(0,Y1(e,t)))),t<-10&&e<0&&e>-17){let i=e+7.86,s=t+19.78;a=no(a,Qo(.849*i+.529*s,.529*i-.849*s,.622,2.778))}if(e>18&&e<35&&t>-10&&t<6){let i=e-26.71,s=t+2.185,l=is(.788*i+.6157*s),h=is(.6157*i-.788*s);a=no(a,Qo(l-.882,h-.338,.112,.111),.249+Qo(l,h,.954,.37))}if(e>2&&e<21&&t>-15&&t<0&&(a=no(a,Qo(e-8.956,t+8.255,.109,.105),Qo(e-14.102,t+7.162,.109,.105))),o&&e>34){let i=e-o.x,s=t-o.z;a=no(a,Qo(i,s,.27,.75),Qo(i-o.rug.f,s-o.rug.r,o.rug.halfF+.03,o.rug.halfR+.03),Qo(i-o.creel.f,s-o.creel.r,.34,.34))}return a}function u0(e,t){return .5+.31*Math.sin(2.32*e+2.83*t+.41*Math.sin(1.1*t-.3*e))+.19*Math.sin(4.17*e-5.16*t)}function md(e,t,n,o,a){let i=e.attributes.position,s=e.attributes._height??e.attributes._height4,l=o?.tex?.image,h=o?.uniforms.uGroundBox.value,u=l?.data,A=l?.width,f=l?.height,c=t.x,m=t.z;return(d,g,p,w,b,v=0)=>{let E=js(d,p,n,a),B=1/0;if(u&&g<.6){let M=(d-h.x)*A/h.z-1,k=(p-h.y)*f/h.w-1,C=Math.floor(M),R=Math.floor(k),_=M-C,L=k-R;if(C>=0&&C<A-1&&R>=0&&R<f-1){let H=4*(C+R*A)+3,D=H+4*A,z=u[H]+(u[H+4]-u[H])*_,G=u[D]+(u[D+4]-u[D])*_,W=8-(z+(G-z)*L)*(16/255);if(W<2.3){if(W<.044)return 0;let F=oc(d,p),N=u0(d,p),P=.075+.403*F-(.6-.36*F)*N,U=W-P;if(U<.133)return 0;E=no(E,U*(.85+.15*no(1,U/.75))),B=.22+.205*N+.54*W}else E=no(E,W)}}if(E<.035)return 0;if(E>5.84||(E-.39)*v>.68)return 32767;let r=0,x=0;for(let M=w;M<w+b;M++){let k=i.getX(M)*c,C=i.getZ(M)*m;r=sa(r,k*k+C*C),x=sa(x,s.getX(M))}let y=dd(r),I=.367*x,S=E-.022,Q=y+I,T=S<Q?S/Q:(S-I)/sa(1e-4,y);return B<1/0&&(x>B&&(T=no(T,B/x)),x*no(1,T)<.115)||T<.081?0:no(32767,Math.floor(T*(32767/8)))}}var{smoothstep:ia}=Rt,xc=[];for(let[e,t]of[hc,mc,pc].entries()){let n=0;for(let o=1;o<t.length;o++){let[a,i]=t[o-1],s=t[o][0]-a,l=t[o][1]-i,h=Math.hypot(s,l);xc.push({x:a,z:i,along:n,route:e,len:h,u:s/h,v:l/h}),n+=h}}function pd(e,t){let n=t===1?1:ia(e,1.14,2.4),o=t===0?ia(e,13,16):t===1?ia(e,14,16):ia(e,10,12);return n*(1-o)}function q3(e,t){let n=2,o,a,i;for(let f of xc){let c=e-f.x,m=t-f.z;if(Math.abs(c)>2||Math.abs(m)>2)continue;let d=c*f.u+m*f.v,g=m*f.u-c*f.v,p=Math.max(0,Math.min(d,f.len)),w=(d-p)**2+g*g;w>=n||(n=w,o=f,a=p,i=g)}if(!o)return 0;let s=o.route,l=o.along+a,h=Math.abs((i<0?-1:1)*Math.sqrt(n)-qs(l,s))/Vs(l,s),u=1-ia(h,.22,1.13),A=ia(h,.75,1.16)*(1-ia(h,1.16,1.86));return pd(l,s)*(-.072*u+A*(.023+.012*Math.sin(l*4.3)))}function V3(e,t,n,o){e.updateWorldMatrix(!0,!1);let a=e.geometry,i=a.attributes.position,s=a.index.array,l=e.matrixWorld,h=new j(0,1,0).transformDirection(l),u=new j().setFromMatrixScale(l);if(h.y<.999)throw Error("Expected upright island");let A=new Float32Array(i.count*3),f=new Uint8Array(i.count),c=new j,m=new Map;for(let d=0;d<i.count;d++){if(c.fromBufferAttribute(i,d).applyMatrix4(l),c.y<.09&&c.y>-.04){let g=V1(n,c.x,c.y,c.z,o);g!==c.y&&(i.setY(d,i.getY(d)+(g-c.y)/u.y),c.y=g)}if(c.x>-12&&c.x<28&&c.z>-19&&c.z<16&&c.y>.14){let g=q3(c.x,c.z)+cs(c.x,c.y,c.z,t);g!==0&&(i.setY(d,i.getY(d)+g/u.y),c.y+=g,f[d]=1)}n&&c.y<.17&&c.y>-.058&&(c.z>13&&c.z<18&&c.x>8&&c.x<14||c.z<-16&&c.z>-21&&c.x>-11&&c.x<-6)&&(f[d]=1),c.toArray(A,d*3)}i.needsUpdate=!0;for(let d=0;d<s.length;d+=3){if(!(f[s[d]]||f[s[d+1]]||f[s[d+2]]))continue;let g=3*s[d],p=3*s[d+1],w=3*s[d+2],b=A[g],v=A[g+2],E=A[p]-b,B=A[p+2]-v,r=A[w]-b,x=A[w+2]-v,y=E*x-B*r;if(Math.abs(y)<1e-7)continue;let I={i:g,j:p,l:w,x:b,z:v,u:E,v:B,a:r,b:x,det:y};for(let S=Math.floor(b+Math.min(0,E,r));S<=b+Math.max(0,E,r);S++)for(let Q=Math.floor(v+Math.min(0,B,x));Q<=v+Math.max(0,B,x);Q++){let T=128*S+Q;m.has(T)||m.set(T,[]),m.get(T).push(I)}}return(d,g)=>{for(let p of m.get(Math.floor(d)*128+Math.floor(g))||[]){let w=d-p.x,b=g-p.z,v=(w*p.b-b*p.a)/p.det,E=(b*p.u-w*p.v)/p.det;if(v>=-1e-5&&E>=-1e-5&&v+E<=1.00001){let B=A[p.i+1],r=A[p.j+1]-B,x=A[p.l+1]-B;return{y:B+v*r+E*x,sx:(r*p.b-x*p.v)/p.det,sz:(x*p.u-r*p.a)/p.det}}}}}function K3([e,t,n],o){let a=Math.atan2(n,e),i=1+.075*Math.cos(3*a+o)+.035*Math.cos(5*a+2.3*o);return[e*i,t>0?t**.34*(1+.1*Math.sin(2.1*e+o)*Math.cos(1.7*n-o)):t,n*i]}function gd(e,t,n,o){let a=V3(e,t,n,o),i=1366,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,l=[],h=[],u=[],A=[],f=[],c=new lt,m=0;function d(y,I,S,Q,T,M,k,C=!1){let R=a(y,I);if(!R||Math.abs(R.sx)+Math.abs(R.sz)>.65)return;c.set(k);let _=Math.cos(T),L=Math.sin(T);for(let q=0,V=1+5*(S>.12?9:6);q<V;q++)s();let H=Math.imul(Math.round(y*991),73856093)^Math.imul(Math.round(I*991),19349663)|1,D=()=>(H=Math.imul(H,1664525)+1013904223>>>0)/4294967296,z=S>.12,G=z?22:S>=.049?13:7,W=z?6:S>=.049?4:2,F=l.length/3,N=++m*.618034%1,P=sc({lobes:[D()*6.28,D()*6.28,D()*6.28],deep:[.05+.09*D(),.03+.05*D(),.04*D()],lean:(D()-.5)*.5,off:[(D()-.5)*.3,(D()-.5)*.3],big:z}),U=6.28*N;ic(C?(q,V)=>K3(P(q,V),U):P,G,W,F,(q,V,O,Y)=>{let te=_*S*q-L*Q*O,ee=L*S*q+_*Q*O,ae=R.y+R.sx*te+R.sz*ee,oe=Y===0?a(y+te,I+ee):null;l.push(y+te,oe?Math.min(oe.y,ae)-.012-.05*S:ae+M*V,I+ee),h.push(c.r,c.g,c.b),A.push(C?-S:S),f.push(N,C?1-Math.max(0,Math.cos(-.34+(Math.PI/2+.34)*(Y/W)**.62)):V)},u,C?.62:1)}let g=[11310198,12493958,12034437,9865077,14401427,11702640];for(let y of xc){let I=s()*y.len,S=y.along+I,Q=y.route;if(pd(S,Q)<.78||s()<.25)continue;let T=s()<.5?-1:1,M=qs(S,Q)+T*Vs(S,Q)*(.62+s()*.51),k=y.x+y.u*I-y.v*M,C=y.z+y.v*I+y.u*M,R=Math.atan2(y.v,y.u),_=s()<.39?.122+s()*.1:.052+s()*.05;d(k,C,_*1.12,_*(.8+.26*s()),R+s()*2-1,.009+.055*_,g[Math.floor(s()*5)],!0)}let p=u.length,w=l.length/3,b=0;if(n){let S=function(Q,T,M,k,C,R){let _=Math.cos(M),L=Math.sin(M);for(let H=0;H<C;H++){let D=H?k*(.09+.49*s()**2):k,z=H?(s()-.5)*R:0,G=H?(s()-.5)*(.34+.65*D):0,W=Q+_*z-L*G,F=T+L*z+_*G,N=a(W,F);if(!N||N.y<o-.23*D||N.y>o+.04||I.some(([q,V,O])=>(W-q)**2+(F-V)**2<(.88*(D+O))**2))continue;I.push([W,F,D]);let P=.002+D*(.21+.24*s()),U=y[Math.floor(s()*y.length)];d(W,F,D,D*(.55+.33*s()),M+.9*(s()-.5),P,U)}};i=941;let y=[8552050,9073496,6643286,9535601,11244652,12692878],I=[];S(9.49,15.72,-.89,.108,18,1.37),S(10.1,15.43,-.76,.037,10,.79),S(11.73,14.64,.34,.065,13,1),S(12.45,15.28,.79,.15,17,1.32),S(12.01,15.11,.66,.048,8,.66),S(-9.76,-17.37,-.7,.106,12,.92),S(-8.09,-18.62,-.58,.096,13,1.17),i=409,b=u.length;for(let Q of xc){if(Q.route===1)continue;let T=Q.route===0?13.6:10.2,M=Vs(Q.along,Q.route);if(!(Q.along<T))for(let k=0;k<2;k++){let C=s()*Q.len,R=k%2?1:-1,_=s()<.34,L=_?.085+.1*s():.026+.045*s(),H=qs(Q.along+C,Q.route)+R*M*(.66+.42*s()),D=Q.x+Q.u*C-Q.v*H,z=Q.z+Q.v*C+Q.u*H,G=a(D,z);if(!(!G||G.y<o+.012||I.some(([W,F,N])=>(D-W)**2+(z-F)**2<(L+N)**2))){I.push([D,z,L]),d(D,z,L,L*(.55+.3*s()),s()*6,.01+.17*L,g[Math.floor(s()*5)]);for(let W=0;W<1+(_?1:0);W++){let F=6.28*s(),N=L*1.3+.22*s(),P=.01+.022*s();d(D+N*Math.cos(F),z+N*Math.sin(F),P,P*(.55+.4*s()),s()*5,.005+.3*P,g[Math.floor(s()*6)])}}}}}let v=new ot;v.setAttribute("position",new De(l,3)),v.setAttribute("color",new De(h,3)),v.setAttribute("girth",new De(A,1)),v.setAttribute("worn",new De(f,2)),v.setIndex(u),v.computeVertexNormals();let E=new Ie(v,new ft({vertexColors:!0,side:ct}));E.name="path_shale",E.userData.shingleTriangles=(u.length-p)/3,E.userData.landingTriangles=b?(u.length-b)/3:0;let B=u.length>p;B&&(E.userData.early=!0,E.onBeforeRender=(y,I,S)=>{let{x:Q,y:T,z:M}=S.position,k=(Q-11)**2+(M-15)**2+T*T<36**2||(Q+9)**2+(M+18)**2+T*T<36**2;v.setDrawRange(0,k?u.length:p)});let r=B?`
    if(gl_VertexID>=${w}){
      vec3 offset=position-cameraPosition;
      transformed.y-=.112*smoothstep(400.,1024.,dot(offset,offset));
    }`:"",x=E.material;return x.customProgramCacheKey=()=>"worn-path-"+w,x.onBeforeCompile=y=>{y.uniforms.uGardenBrush=Ao(),y.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn,vWornAt,vWornN;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      ${r}
      vWorn=vec3(worn,girth);vWornAt=position;vWornN=normal;`),y.fragmentShader=Mn+`varying vec3 vWorn,vWornAt,vWornN;
`+es+y.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(v)*vec3(1.16,1.,.76),.45)*k,.74*up); }`)},E}function vd(e,t,n,o,a){let i=[],s=[],l=[],h=[],u=[-1,1],A=2477,f=()=>(A=Math.imul(A,1664525)+1013904223>>>0)/4294967296;function c(m,d){let g=oc(m,d),p=u0(m,d);if(g>.46||f()+.92*g>1.13*p-.28||js(m,d,n,o)<.63)return;let w=e(m-.18,d)-e(m+.18,d),b=e(m,d-.18)-e(m,d+.18),v=Math.atan2(b,w),E=v+.8*(f()-.5),B=Math.cos(v),r=Math.sin(v),x=.62+.25*p+.36*f(),y=new lt(6260064),I=new lt(13752944).lerp(new lt(10009956),f());for(let S=0;S<4;S++){let Q=E+(S-1.5)*.69+.46*(f()-.5),T=Math.cos(Q),M=Math.sin(Q),k=(f()-.5)*.11,C=.039+.043*(S%2),R=m-B*C-r*k,_=d-r*C+B*k,L=e(R,_)-.017,H=x*(.094+.097*f()),D=x*(.154+.184*f()),z=x*(.009+.007*f()),G=(.95+.2*f())*H,W=Math.min(.57,Math.sqrt(2.2*G)),F=I.clone().multiplyScalar(.85+.32*f()),N=y.clone().lerp(F,.26),P=y.clone().lerp(F,.61),U=i.length/3,q=S%2?.6:-.6,V=(O,Y,te,ee,ae)=>{let oe=te+q*O*(1-ae)*.28;i.push(R+T*O-M*oe,L+Y+q*te,_+M*O+T*oe);let Z=te<0?.89:1.06;s.push(ee.r*Z,ee.g*Z,ee.b),l.push(R,L,_,ae*W)};for(let O of u)V(0,0,O*z*.12,y,0);for(let O of u)V(.23*D,.41*H,O*z*.89,N,.33);for(let O of u)V(.56*D,.755*H,O*z*.53,P,.66);V(D,G,0,F,1);for(let O=U;O<U+4;O+=2)h.push(O,O+2,O+1,O+1,O+2,O+3);h.push(U+4,U+6,U+5)}}if(a){let{N:m,x0:d,z0:g,cw:p,ch:w,h:b}=a,v=.0225;for(let E=0;E<m-1;E++)for(let B=0;B<m-1;B++){let r=B+m*E,x=b[r],y=b[r+1],I=b[r+m],S=d+(B+.5)*p,Q=g+(E+.5)*w;x<v!=y<v&&c(S+p*(v-x)/(y-x),Q),x<v!=I<v&&c(S,Q+w*(v-x)/(I-x))}}return d0(i,s,l,h,t,"path_grass")}function d0(e,t,n,o,a,i,s=null){let l=new ot;l.setAttribute("position",new De(e,3)),l.setAttribute("color",new De(t,3)),l.setAttribute("baseAndT",new De(n,4)),l.setIndex(o);let h=new Float32Array(e.length);for(let f=1;f<h.length;f+=3)h[f]=1;l.setAttribute("normal",new Ne(h,3));let u=new ft({side:ct,vertexColors:!0});u.customProgramCacheKey=()=>s?"verge-near":"verge",u.onBeforeCompile=f=>{f.fragmentShader&&(f.fragmentShader=f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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

    `)};let A=new Ie(l,u);return A.name=i,A}var{min:Ec,max:Y3,abs:ls,sin:yc,cos:wc,sqrt:xd,PI:yd}=Math,j3=.62;function wd(e,t){return ls(e-_n.x)<_n.w/2+.2&&t>0||ls(e-1.466)<1.16&&t<-7?0:t>0&&Ec(ls(e+1.921),ls(e-5.838))<.62?.55:1}function Ed(e,t,n,o=!1){let a=[],i=[],s=[],l=[],h=new tt().fromArray(n).invert(),u=4127,A=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,f=new j,c=new j,m=[new lt(6063680),new lt(10011234)],d=[new lt(7310652),new lt(11979872)],g=[new lt(9075524),new lt(15519882)];function p(x,y,I,S,Q,T,M,k,[C,R],_){let L=a.length/3,H=-Q,D=S,z=.86+.28*A(),G=(N,P)=>{let U=k*N*N,q=M*P*(N<.01?.45:1),V=C.clone().lerp(R,N**1.2);a.push(x+S*U+H*q,y+T*N*(1-.13*N*k/T),I+Q*U+D*q);let O=z*(P<0?.9:1.05)*(.78+.22*Ec(1,N*2.4));i.push(V.r*O,V.g*O,V.b*O),s.push(x,y,I,N*_)},W=o?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[N,P]of W)G(N,-P),G(N,P);G(1,0);let F=L+W.length*2-2;for(let N=L;N<F;N+=2)l.push(N,N+2,N+1,N+1,N+2,N+3);l.push(F,F+2,F+1)}let{x:[w,b],z:[v,E]}=xt;for(let[x,y,I,S,Q,T,M]of[[w,E,1,0,0,1,b-w],[w,v,1,0,0,-1,b-w],[w,v,0,1,-1,0,E-v],[b,v,0,1,1,0,E-v]])for(let k=-.04;k<M+.04;k+=.06+.085*A()){let C=.5+.5*yc(k*2.1+x*3+y)*wc(k*.83+y*2+1),R=.015+.1*A()*A(),_=x+I*k+Q*R,L=y+S*k+T*R,H=wd(_,L),D=A()>.34+.8*C,z=A()<.13,G=A()<.1,W=A();if(!H)continue;f.set(_,0,L).applyMatrix4(h);let F=e(f.x,f.z)+cs(f.x,e(f.x,f.z),f.z,n)-.03,N=D?.1+.07*A():H*(.17+.28*C*(.45+.55*A())),P=o||D?3:z?4:5;for(let U=0;U<P;U++){let q=((U+.5)/P-.5)*yd*.92+(A()-.5)*.35,V=Q*wc(q)+I*yc(q),O=T*wc(q)+S*yc(q);c.set(V,0,O).transformDirection(h);let Y=G&&U===1,te=N*(Y?1.45:.62+.55*A())*(z?.62:1),ee=Y?.0045:z?.03+.014*A():.014+.013*A();p(f.x+(A()-.5)*.05*c.z,F,f.z-(A()-.5)*.05*c.x,c.x,c.z,te,ee*(o?1.35:1),te*(Y?.22:z?.95:.34+.5*A()),Y?g:W+.3*A()>.58?d:m,Ec(.42,xd(Y3(.02,te))*.62))}}for(let[x,y,I,S,Q,T,M]of[[w,E,1,0,0,1,b-w],[w,v,1,0,0,-1,b-w],[w,v,0,1,-1,0,E-v],[b,v,0,1,1,0,E-v]]){let k=Math.round(M*(o?30:34));for(let C=0;C<k;C++){let R=-.5+(M+1)*A(),_=.1+j3*A(),L=x+I*R+Q*_,H=y+S*R+T*_,D=2*yd*A(),z=A(),G=A(),W=A();if(!wd(L,H)||T>0&&ls(L-_n.x)<_n.w/2+.4+.5*_||T<0&&ls(L-1.466)<1.3)continue;f.set(L,0,H).applyMatrix4(h);let F=e(f.x,f.z),N=F+cs(f.x,F,f.z,n)-.03,P=(.13+.17*G)*(.7+.55*_);c.set(wc(D),0,yc(D)),p(f.x,N,f.z,c.x,c.z,P,(.015+.014*G)*(o?1.4:1),P*(.25+.45*W),z>.55?d:m,Ec(.42,xd(P)*.62))}}let B=d0(a,i,s,l,t,"wall_grass"),r=B.geometry.index;return B.userData.lod={near:r,far:new Ne(new r.array.constructor(0),1),on:"near"},B}var bd=1,Bd=e=>e.toArray?e.toArray():e,J3=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],bc=e=>{let t=Math.hypot(e[0],e[1],e[2]);return[e[0]/t,e[1]/t,e[2]/t]},Id=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],h0=(e,t)=>e[t].kids.reduce((n,o)=>e[o].r>e[n].r?o:n,e[t].kids[0]);function X3(e,t,n){return h0(e,t)===n?Math.min(e[t].r,e[n].r*1.25):e[n].r*1.08}function Cd(e,t,n,o){let a=(l,h)=>bc(J3(Bd(e[h].p),Bd(e[l].p))),i=a(t,n);if(o===0&&e[t].parent>=0&&h0(e,t)===n){let l=a(e[t].parent,t);i=bc([i[0]+l[0],i[1]+l[1],i[2]+l[2]])}if(o===1&&e[n].kids.length){let l=a(n,h0(e,n));i=bc([i[0]+l[0],i[1]+l[1],i[2]+l[2]])}let s=bc(Id(i,Math.abs(i[1])<.95?[0,1,0]:[1,0,0]));return{t:i,u:s,w:Id(i,s)}}var Sd=e=>{let t=Math.sin(e*12.9898+4.1)*43758.5453;return .05+.95*(t-Math.floor(t))},Bc=`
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
}`;function Md({grown:e,atlas:t,barkMap:n,leafCutout:o,domes:a,sun:i,shadow:s,shadowFrag:l,tree:h,time:u,paint:A,trunk:f,wind:c,sceneSun:m,sceneLive:d}){let{nodes:g,L:p}=e,w=new j(0,1,0),b=i.value.clone().normalize().lerp(new j(.92,.6,-.1).normalize(),.45).normalize(),v=(se,pe)=>{let re=se.clone().normalize(),ie=new j().crossVectors(Math.abs(re.y)<.95?w:new j(1,0,0),re).normalize(),Ce=new j().crossVectors(re,ie),Se=new Map,Be=_e=>Math.floor(_e.dot(ie)/pe)*4096+Math.floor(_e.dot(Ce)/pe);for(let _e of p){let ne=Be(_e.c),ve=_e.c.dot(re),Ae=Se.get(ne);(Ae===void 0||ve>Ae)&&Se.set(ne,ve)}return _e=>{let ne=0,ve=0,Ae=Math.floor(_e.dot(ie)/pe),Qe=Math.floor(_e.dot(Ce)/pe);for(let K=-1;K<=1;K++)for(let fe=-1;fe<=1;fe++){let be=Se.get((Ae+K)*4096+Qe+fe);if(be!==void 0){let Te=K||fe?.5:1;ne+=be*Te,ve+=Te}}return ve?Math.max(0,ne/ve-_e.dot(re)):0}},E=v(b,.35),B=v(new j(.1,1,.05),.45),r=a.map(se=>({c:new j(...se.c),r:new j(...se.r)})),x=se=>{let pe=-1e9,re=w.clone();for(let ie of r){let Ce=se.clone().sub(ie.c).divide(ie.r),Se=1-Ce.length();Se>pe&&(pe=Se,re=Ce.divide(ie.r).normalize())}return re},y=se=>Object.assign(se.uniforms,{uSunG:{value:b},uTrunkSway:h.uTrunk,uTreeBase:h.uBase,uTreeHeight:h.uHeight,uGTime:u,uWindDir:{value:c.dir},uWindAdv:{get value(){return c.adv}},uRock:h.uFlutter,uPaintV:{value:A.tex},uPaintBox:{value:A.box},uShMatrix:s.matrix,uShMap:s.map,uShSize:s.size,uShOn:s.on,uShLite:s.lite}),I=[],S=[],Q=[],T=[],M=[],k=[],C=[],R=[],_=[];p.forEach((se,pe)=>{let re=new j().crossVectors(se.n,se.t).normalize(),ie=se.s*.4,Ce=se.s*.55,Se=Math.exp(-.5*E(se.c)),Be=Math.exp(-.42*B(se.c)),_e=x(se.c),ne=g[se.k].p,ve=Sd(se.k),Ae=se.cell%4/4,Qe=(se.cell/4|0)/4,K=.01,fe=pe*4;for(let[be,Te,Re,nt]of[[-1,-.15,0,0],[1,-.15,1,0],[1,1.85,1,1],[-1,1.85,0,1]])I.push(se.c.x+re.x*be*ie+se.t.x*Te*Ce,se.c.y+re.y*be*ie+se.t.y*Te*Ce,se.c.z+re.z*be*ie+se.t.z*Te*Ce),S.push(Ae+K+Re*(.25-2*K),Qe+K+(1-nt)*(.25-2*K)),Q.push(Se,Be),T.push(se.c.x,se.c.y,se.c.z),M.push(se.seed),k.push(se.n.x,se.n.y,se.n.z),C.push(_e.x,_e.y,_e.z),R.push(ne.x,ne.y,ne.z,ve);_.push(fe,fe+1,fe+2,fe,fe+2,fe+3)});let L=new ot;L.setAttribute("position",new De(I,3)),L.setAttribute("uv",new De(S,2)),L.setAttribute("aLight",new De(Q,2)),L.setAttribute("aLeaf",new De(T,3)),L.setAttribute("aSeed",new De(M,1)),L.setAttribute("aLeafN",new De(k,3)),L.setAttribute("aHull",new De(C,3)),L.setAttribute("aClus",new De(R,4)),L.setIndex(_),L.computeBoundingSphere();let H=new ft({map:t,alphaTest:.5,side:ct});H.onBeforeCompile=se=>{y(se),se.vertexShader=`attribute vec2 aLight; attribute vec3 aLeaf; attribute float aSeed; attribute vec3 aLeafN; attribute vec3 aHull; attribute vec4 aClus;
      uniform vec3 uSunG; uniform mat4 uShMatrix; uniform sampler2D uPaintV; uniform vec4 uPaintBox;
      varying vec4 vShCoord; varying float vLit, vSky, vGlow, vUnder, vSeed, vPaint, vPW, vClus, vFar;
${Bc}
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
      #include <opaque_fragment>`)},H.customProgramCacheKey=()=>"grown-leaves-2";let D=new Ie(L,H);D.name="GrownLeaves",D.castShadow=!0,D.renderOrder=1;let z=(se,pe)=>{let re=new Or({depthPacking:Ur});return re.onBeforeCompile=ie=>{y(ie),ie.vertexShader=se(ie.vertexShader)},re.customProgramCacheKey=()=>pe,re};D.customDepthMaterial=z(se=>`attribute vec3 aLeaf; attribute float aSeed; attribute vec4 aClus;
${Bc}
`+se.replace("#include <project_vertex>",`
      { float h = clamp((aLeaf.y - uTreeBase) / max(uTreeHeight, 1.0), 0.0, 1.0);
        vec3 rel = transformed - aLeaf; float f = .10 * sin(uGTime * 3.1 + aSeed * 37.) * h;
        vec3 q = aLeaf + rel + vec3(0., f * rel.x, f * rel.z * .5);
        q = aClus.xyz + rockAbout(q - aClus.xyz, aClus.xyz, aClus.w);
        transformed = q + trunkShift(aLeaf.y); }
      #include <project_vertex>`),"grown-leaves-depth-v2");let G=[],W=[],F=[],N=[],P=[],U=[],q=[],V=[],O=new Float32Array(g.length);for(let se=1;se<g.length;se++)O[se]=O[g[se].parent]+g[se].p.distanceTo(g[g[se].parent].p);let Y=f.uv.v0+f.uv.dv*(g[0].p.y-f.cutY),te=f.uv.dv,ee=f.uv.u0+.5,ae=new Int32Array(g.length).fill(-1);for(let se=e.hangFrom;se<g.length;se++){let pe=se;for(;pe>=e.hangFrom;)pe=g[pe].parent;ae[se]=pe}let oe=(se,pe)=>[Math.exp(-.5*E(se)),Math.exp(-.42*B(se)),pe],Z=(se,pe,re,ie,Ce,Se,Be)=>{let[_e,ne]=oe(se,re);for(let ve=0;ve<=ie;ve++){let Ae=ve/ie*Math.PI*2,Qe=[0,1,2].map(K=>pe.u[K]*Math.cos(Ae)+pe.w[K]*Math.sin(Ae));Be.push(G.length/3),G.push(se.x+Qe[0]*re,se.y+Qe[1]*re,se.z+Qe[2]*re),W.push(...Qe),F.push(ee+bd*ve/ie,Ce),N.push(ee+bd*ve/ie,Ce),P.push(0),U.push(_e,ne,re),q.push(...Se)}};for(let se=1;se<g.length;se++){let pe=g[se],re=pe.parent,ie=g[re];if(pe.p.distanceTo(ie.p)<1e-4)continue;let Ce=X3(g,re,se),Se=Math.max(Ce,pe.r),Be=Se>.15?16:Se>.08?12:Se>.03?6:4,_e=[],ne=[],ve=ae[se]>=0?[g[ae[se]].p.x,g[ae[se]].p.y,g[ae[se]].p.z,Sd(ae[se])]:[0,0,0,0];Z(ie.p,Cd(g,re,se,0),Ce,Be,Y+te*O[re],ve,_e),Z(pe.p,Cd(g,re,se,1),pe.kids.length?pe.r:pe.r*.12,Be,Y+te*O[se],ve,ne);for(let Ae=0;Ae<Be;Ae++)V.push(_e[Ae],ne[Ae],_e[Ae+1],_e[Ae+1],ne[Ae],ne[Ae+1])}let $=e.junction,me=G.length/3;if($){let se=new j;for(let pe=0;pe<$.count;pe++){se.fromArray($.P,pe*3);let[re,ie]=oe(se,.25);G.push($.P[pe*3],$.P[pe*3+1],$.P[pe*3+2]),W.push($.N[pe*3],$.N[pe*3+1],$.N[pe*3+2]),F.push($.UV[pe*2],$.UV[pe*2+1]),N.push($.UV2[pe*2],$.UV2[pe*2+1]),P.push($.W[pe]),U.push(re,ie,.25),q.push(0,0,0,0)}for(let pe of $.I)V.push(me+pe)}let he=new ot;he.setAttribute("position",new De(G,3)),he.setAttribute("normal",new De(W,3)),he.setAttribute("uv",new De(F,2)),he.setAttribute("aUv2",new De(N,2)),he.setAttribute("aBlend",new De(P,1)),he.setAttribute("aLight",new De(U,3)),he.setAttribute("aRock",new De(q,4)),he.setIndex(V),he.computeBoundingSphere();let ue=new ft({map:n||Object.assign(new Ko(new Uint8Array([140,110,80,255]),1,1),{needsUpdate:!0})});ue.onBeforeCompile=se=>{y(se),Object.assign(se.uniforms,{uSceneSun:m,uSceneLive:d,uForkY:{value:g[0].p.y}}),se.vertexShader=`attribute vec3 aLight; attribute vec2 aUv2; attribute float aBlend; attribute vec4 aRock; uniform mat4 uShMatrix;
      varying vec4 vShCoord; varying float vSunB, vSkyB, vBlend, vGirth; varying vec3 vNB, vWB; varying vec2 vUv2;
${Bc}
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
${Bc}
`+se.replace("#include <project_vertex>",`
      { vec3 P0 = transformed;
        if (aRock.w > 0.) transformed = aRock.xyz + rockAbout(transformed - aRock.xyz, aRock.xyz, aRock.w);
        transformed += trunkShift(P0.y); }
      #include <project_vertex>`),"grown-bark-depth-v2");let le=new jt(.27,.42,1,10,1,!0),[Me,ze]=[new j(...f.base),g[0].p],ke=new Ie(le,new ft({colorWrite:!1,depthWrite:!1}));ke.position.copy(Me).lerp(ze,.5),ke.scale.set(1,Me.distanceTo(ze),1),ke.quaternion.setFromUnitVectors(w,ze.clone().sub(Me).normalize()),ke.castShadow=!0,ke.name="GrownTrunkShadow";for(let se of[ge,D,ke])se.userData.shadowDynamic=!0;return console.info(`tree: grown, ${g.length} nodes (${g.length-e.hangFrom} hanging), ${p.length} leaves, ${V.length/3} bark triangles (${$?$.I.length/3:0} the fork's)`),[ge,D,ke]}var $3=843534932,Z3=80,ev=20,tv=18,ov=18;function Qd(e){let t=new DataView(e);if(t.getUint32(0,!0)!==$3)throw new Error("tree-grown.bin: not a grown tree (TRG2)");let n=t.getUint32(4,!0),o=t.getUint32(8,!0),a=[0,1,2].map(m=>t.getFloat32(12+m*4,!0)),i=m=>t.getFloat32(40+m*4,!0),s=t.getUint32(32,!0),l=t.getUint32(36,!0),h={cutY:t.getFloat32(24,!0),hangFrom:t.getUint32(28,!0),run:{u0:i(0),v0:i(1),dv:i(2)},treeBox:[[i(3),i(4),i(5)],[i(6),i(7),i(8)]],nodes:[],L:[],junction:null},{nodes:u,L:A}=h,f=Z3;for(let m=0;m<n;m++,f+=ev){let d={p:new j(t.getFloat32(f,!0),t.getFloat32(f+4,!0),t.getFloat32(f+8,!0)),r:t.getFloat32(f+12,!0),parent:t.getInt32(f+16,!0),kids:[]};u.push(d),d.parent>=0&&u[d.parent].kids.push(m)}let c=m=>t.getInt8(f+m)/127;for(let m=0;m<o;m++,f+=tv)A.push({c:new j(a[0]+t.getInt16(f,!0)/1e3,a[1]+t.getInt16(f+2,!0)/1e3,a[2]+t.getInt16(f+4,!0)/1e3),n:new j(c(6),c(7),c(8)).normalize(),t:new j(c(9),c(10),c(11)).normalize(),s:.1+t.getUint8(f+12)/255*.4,cell:t.getUint8(f+13),seed:t.getUint8(f+14)/255,k:t.getUint16(f+16,!0)});if(s){let m=h.junction={count:s,P:new Float32Array(s*3),N:new Float32Array(s*3),UV:new Float32Array(s*2),UV2:new Float32Array(s*2),W:new Float32Array(s),I:new Uint16Array(l)};for(let d=0;d<s;d++,f+=ov){for(let g=0;g<3;g++)m.P[d*3+g]=a[g]+t.getInt16(f+g*2,!0)/1e3,m.N[d*3+g]=t.getInt8(f+6+g)/127;m.W[d]=t.getUint8(f+9)/255;for(let g=0;g<2;g++)m.UV[d*2+g]=t.getInt16(f+10+g*2,!0)/2048,m.UV2[d*2+g]=t.getInt16(f+14+g*2,!0)/2048}for(let d=0;d<l;d++,f+=2)m.I[d]=t.getUint16(f,!0)}return h.origin=a,h}var ca={x0:21.507,x1:37.507000000000005,y0:3.114,y1:21.114,trunk_base_world:[29.507,1.114,-3.097],painted_crown_extent_m:{dx:[-3.4000000000000004,6.9],dy:[4.3,15.2]},reference_trunk_base_px:[3013,1060],px_per_m:30.624,note:"V223: keep-probability of a leaf by its drawn (x, y) in the world; the painting crown relative to its own trunk base, placed on ours (scripts/crown_mask.py)"};var Rd=`
float sideDab(vec2 p, vec2 size, float lo, float px) {
  vec2 s = vec2(.80 * p.x - .60 * p.y, .80 * p.y + .60 * p.x) + .16 * (hwNoise(p * 2.3) - .5); float n = hwNoise(s / size), hair = hwNoise(s * vec2(3.1, 24.));
  float soft = .075 + .5 * min(px, .3); return smoothstep(lo - soft, lo + soft, n + .07 * (hair - .5)) * (.78 + .22 * hair);
}
float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.55, 1.75)) / vec2(1.75, 1.90); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float broad = sideDab(p + 3.7, vec2(.80, .60), .83 - .36 * heap, px), small = sideDab(p + 11.3, vec2(.42, .33), .90 - .30 * heap, px), loose = sideDab(p + 29.1, vec2(.56, .42), .92, px);
  return max(max(broad * .85, small), loose * .70) * smoothstep(.10, .45, p.y);
}
`;var rv=oo.has("house"),kd={front:4.24,rear:4.28};function Td(e,t,n,o,a,i,s){let l=u=>new t.Color(...u.map(A=>A/255)).convertSRGBToLinear(),h={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:l(n.lit_srgb)},uFrontLit:{value:l(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:l(n.shade_srgb)},uRearShade:{value:l(n.rear_shade_srgb)},uPlasterMedian:{value:l(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:l([127,128,110])},uPlasterSun:o,uPlasterLive:s,uLimeTile:Qn.lime,uShMatrix:a.matrix,uShMap:a.map,uShSize:a.size,uShOn:a.on,uShLite:a.lite,uHwOpen:fn.rect,uHwOpenWall:fn.wall,uHwOpenKind:fn.kind};e.onBeforeCompile=u=>{Object.assign(u.uniforms,h),u.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+Li+ra+ju+os+Rd+i.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+u.fragmentShader.replace("#include <opaque_fragment>",`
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

      ${Ju}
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
      ${rv?`{


        float far=smoothstep(30.,55.,max(1./gl_FragCoord.w,60.));


        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${kd.rear},${kd.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var av={z:.958,top:4.55},sv={z:.99,top:4.538};function Dd({v:e,tri:t,rod:n,grain:o,mark:a}){let i=Kn[0],s=(i.x[0]+i.x[1])/2,l=9794382,h=7096885,u=5850422,A=12161886,f=(p,w,b,v,E)=>{t(p,w,b,E),t(p,b,v,E)};function c(p,w,b,v,E,B,r,x,y,I,S=!1){let Q=k=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([C,R])=>{let _=C*E/2,L=R*B/2,H=p(w+_,b+L,v+k);return H.uv=S?[L+b,_+w+k,.8]:[_+w,L+b+k,.8],H}),T=Q(0),M=Q(r);o(k=>k.uv),f(...M,x),f(...T.slice().reverse(),y);for(let k=0;k<4;k++){let C=(k+1)%4;f(T[k],T[C],M[C],M[k],k===2?I:y)}o(null)}function m(p,w){let b=-6.91+.558*w,v=4.218,E=.683*w,B=(T,M=0)=>{let k=.043-M;return[p(b-k,v+M,T),p(b+k,v+M,T),p(b+k,v+.144,T),p(b-k,v+.144,T)]},r=B(.01),x=B(.244),y=B(.25,.005);for(let T of[0,1,3]){let M=(T+1)%4;o(k=>[k.z+E,(T?k.y:k.x)+.59*E,.8]),f(r[T],r[M],x[M],x[T],h),f(x[T],x[M],y[M],y[T],l)}let I=.33*Math.sin(w*2.64);o(T=>{let M=T.x-s-b,k=M/.038+I;return[E+1.6*M,.37*E+.87*(T.y-v)-.016*k*k,.9]});let S=y[0],Q=y[3];for(let T=1;T<=4;T++){let M=y[0].clone().lerp(y[1],T/4),k=y[3].clone().lerp(y[2],T/4);f(S,M,k,Q,l),S=M,Q=k}o(null)}function d(){let p=(r,x,y)=>e(s+r,x,i.hinge[1]+y),b={x:s+-1.11,z:i.hinge[1]+.235,plate:a()};c(p,-1.11,1.58,.031,.094,.224,.052,u,4470061,A),b.arm=a(),n(p(-1.11,1.65,.054),p(-1.11,1.7,.235),.015,u),n(p(-1.11,1.7,.235),p(-1.11,1.636,.235),.012,A);let v=(r,x,y)=>p(-1.11+y*Math.cos(r*Math.PI/3),x,.235+y*Math.sin(r*Math.PI/3)),E=[[1.274,.005],[1.315,.083],[1.335,.094],[1.55,.115],[1.568,.141],[1.636,.034],[1.656,.023]];function B(r,x){for(let y=r;y<x;y++){let[I,S]=E[y],[Q,T]=E[y+1];for(let M=0;M<6;M++)f(v(M,I,S),v(M,Q,T),v(M+1,Q,T),v(M+1,I,S),[u,A,M%2?16764800:16770722,u,7823428,A][y])}}b.hood=a(),B(3,6),b.glass=a(),B(2,3),b.cage=a();for(let r=0;r<6;r++)n(v(r,1.33,.095),v(r,1.556,.122),.007,u);b.foot=a(),B(0,2),b.end=a();for(let r=0;r<23;r++)m(p,r);return g(e,av),b}function g(p,{z:w,top:b}){let v=-5.355,E=0;for(;v<8.285;){let B=Math.min(.36+.13*(.5+.5*Math.sin(E*2.39)),8.285-v),r=b+.006*Math.sin(E*1.73),x=.004*Math.sin(E*3.1+.6);c(p,v+B/2,(r+b-.08)/2,w-.03+x,B+.001,r-b+.08,.03,[10324588,10982517,9732452][E%3],8219731,11574396),v+=B,E++}c(p,1.465,b-.041,w-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:d,rear:()=>g((p,w,b)=>e(2.93-p,w,-7.025-b),sv)}}function zd(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),a=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>a&&o>4.3&&e.setY(t,a)}}var nr={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},fs={v:.508,height:.056,run:.42};function _d(e){let{position:t,uv:n}=e.attributes,o=e.index,a=new Set,i=new Set;for(let l=0;l<o.count;l+=3){let h=[o.getX(l),o.getX(l+1),o.getX(l+2)],u=h.every(A=>(t.getX(A)<-4.95||t.getX(A)>7.87)&&t.getY(A)>4.3&&n.getY(A)>.74&&n.getY(A)<.775);h.forEach(A=>(u?a:i).add(A))}let s=0;for(let l of a)if(!i.has(l)){let h=t.getX(l),u=t.getY(l),A=t.getZ(l),f=u+.8167*Math.abs(A+3.5125)-8.057,c=Math.min(1,Math.max(0,h<0?-4.98-h:h-7.91)/.4);n.setXY(l,A*fs.run,fs.v+fs.height*Math.min(1,Math.max(0,c>.9?.5+f*3.2:c*.5))),s++}return{count:s,shared:a.size-s}}function Ld(e){let{position:t,uv:n}=e.attributes,o=e.index,a=c=>{let m=t.getX(c),d=t.getY(c),g=t.getZ(c);return(m<nr.x[0]||m>nr.x[1])&&d>nr.y[0]&&d<nr.y[1]&&g>nr.z[0]&&g<nr.z[1]},i=c=>t.getX(c)>7.89&&t.getY(c)>.004&&t.getY(c)<.09&&t.getZ(c)>-5.85&&t.getZ(c)<-4.57,s=c=>t.getX(c)>7.88&&t.getX(c)<7.915&&t.getZ(c)>.705&&t.getZ(c)<.74&&t.getY(c)>3.9&&t.getY(c)<4.74,l=new Set,h=new Set,u=0,A=0;for(let c=0;c<o.count;c+=3){let m=[o.getX(c),o.getX(c+1),o.getX(c+2)];if(m.every(i)){for(let g=1;g<3;g++)o.setX(c+g,m[0]);u++}if(m.every(s)){for(let g=1;g<3;g++)o.setX(c+g,m[0]);A++}let d=m.every(a)?l:h;m.forEach(g=>d.add(g))}let f=0;for(let c of l)if(!h.has(c)){let m=t.getX(c),d=t.getY(c),g=t.getZ(c);n.setXY(c,(m+g)*fs.run,fs.v+fs.height*(d-nr.y[0])/(nr.y[1]-nr.y[0])),f++}return{count:f,shared:l.size-f,planks:u,ribbons:A}}function Fd(e,t,n,o,a,i=[]){let s=(r,x,y)=>new e.Vector3(r,x,y),l=[],h=[],u=[],A=[],f=null,c,m=null;function d(r,x,y,I){let S=new e.Color(I),Q=l.length/3;m?.all&&m.push(Q,Q+1,Q+2);for(let T of[r,x,y]){T.formNormal&&A.push([l.length/3,T.formNormal]),l.push(T.x,T.y,T.z);let M=T.formTint||S;h.push(M.r,M.g,M.b),f?u.push(...f(T)):u.push(0,0,0)}}function g(r,x,y,I){let S=x.clone().sub(r).normalize(),Q=S.clone().cross(Math.abs(S.z)<.9?s(0,0,1):s(0,1,0)).normalize(),T=S.clone().cross(Q),M=k=>Q.clone().multiplyScalar(y*Math.cos(k*Math.PI/3)).addScaledVector(T,y*Math.sin(k*Math.PI/3));for(let k=0;k<6;k++){let C=M(k),R=M(k+1),_=r.clone().add(C),L=x.clone().add(C),H=r.clone().add(R),D=x.clone().add(R);d(_,H,L,I),d(H,D,L,I),d(x,L,D,I)}}function p(r,x){let y=new e.BufferGeometry;y.setAttribute("position",new e.Float32BufferAttribute(l,3)),y.setAttribute("color",new e.Float32BufferAttribute(h,3)),y.computeVertexNormals(),y.computeBoundingBox(),y.computeBoundingSphere();for(let[Q,T]of A)y.attributes.normal.setXYZ(Q,T.x,T.y,T.z);A.length=0;let I=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});if(r===a&&(y.setAttribute("mill",new e.Float32BufferAttribute(u,3)),I.customProgramCacheKey=()=>"painted-sills",I.onBeforeCompile=Q=>{Q.uniforms.uTimber=Co(),Q.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),Q.fragmentShader=Yo+`varying vec3 vMill;
`+Q.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          ${c?"if(vLantern.w<.5) ":""}diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)}),r!==a&&(I.userData.glints=!0),n(I),r===a&&c&&uc(I,c,!0),r!==a){let Q=I.onBeforeCompile,T=I.customProgramCacheKey.bind(I);I.onBeforeCompile=(M,k)=>{Q(M,k),M.fragmentShader=M.fragmentShader.replace("#include <opaque_fragment>",`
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
          #include <opaque_fragment>`)},I.customProgramCacheKey=()=>T()+"-lever-catch"}let S=new e.Mesh(y,I);return S.name=x,S.userData.doorHardware=r!==a,S.userData.houseWarp=!0,S.userData.keepPainted=!0,S.receiveShadow=!0,r.add(S),m&&(S.userData.broad=m),m=null,l.length=h.length=u.length=0,S}for(let[r,x]of[o,t].entries()){if(!x)continue;let y=Kn[r],I=y.x[1]-y.x[0],S=y.y[1]-y.y[0];m=[];let Q=(T,M,k)=>s(y.x[0]+I*T,y.y[1]-S*M,k);for(let T of[!1,!0]){let D=function(W,F){let N,P=[];W.forEach(([q,V,O,Y,te],ee)=>{let ae=W[Math.max(0,ee-1)],oe=W[Math.min(W.length-1,ee+1)],Z=Math.atan2(ae[0]-oe[0],oe[2]-ae[2]),$=s(oe[0]-ae[0],oe[1]-ae[1],M*(oe[2]-ae[2])),me=(oe[3]-ae[3])/Math.max(1e-4,$.length());$.normalize();let he=[],ue=T?12947025:12883546;function ge(le){let Me=Math.max(0,Math.cos(le-1.07));return new e.Color(ue).multiplyScalar(te*(.6+.31*Math.sin(le)+.66*Me**16+.26*Math.cos(3*le+.5)**8))}for(let le=0;le<F;le++){let Me=le*2*Math.PI/F,ze=Y*Math.cos(Me),ke=Y*Math.sin(Me),se=s(L.x+q+ze*Math.cos(Z),L.y+V+ke,k+M*(O+ze*Math.sin(Z)));if(ee>=9){let pe=s(Math.cos(Me)*Math.cos(Z),Math.sin(Me),M*Math.cos(Me)*Math.sin(Z));se.formNormal=pe.addScaledVector($,-pe.dot($)-me).normalize(),se.formTint=ge(Me)}he.push(se)}if(P.push([]),N)for(let le=0;le<F;le++){let Me=l.length/3;ee===1&&(P[0][le]=Me),P[ee][le]=Me+1;let ze=(le+1)%F,ke=ee>9?ue:ge((le+.5)*2*Math.PI/F);Y>0&&d(N[le],he[le],he[ze],ke),d(N[le],he[ze],N[ze],ke)}N=he});let U=[1,9,13,15,17,20,W.length-1];for(let q=1;q<U.length;q++)for(let V=0;V<F;V+=6){let O=P[U[q-1]],Y=P[U[q]],te=(V+6)%F;m.push(O[V],Y[V],Y[te],O[V],Y[te],O[te])}},M=T?-y.side:y.side,k=T?y.inner:y.hinge[1],C=(W,F,N)=>Q(W,F,k+M*N),R=T?9856308:10975296,_=T?4599331:6899249,L=C(.823,.454,0),H=(W,F,N)=>{let[P,U]=[[-1,-.81],[-.68,-1],[.68,-1],[1,-.81],[1,.81],[.68,1],[-.68,1],[-1,.81]][W%8];return s(L.x+P*(.023-F),L.y+U*(.074-F)-.009,k+M*N)};m.all=!0;for(let W=0;W<8;W++){let F=H(W,0,.001),N=H(W+1,0,.001),P=H(W,.003,.005),U=H(W+1,.003,.005);d(F,N,P,R),d(P,N,U,W<3?_:R),d(P,U,C(.823,.454,.005),_)}m.all=!1,D([[0,0,0,.032,.32],[0,0,.006,.032,.37],[0,0,.009,.029,1.24],[0,0,.01,.026,.57],[0,0,.012,.025,1.15],[0,0,.014,.019,.68],[0,0,.017,.016,.45],[0,0,.021,.017,1.16],[0,0,.023,.013,.69],[0,0,.046,.012,.74],[-.003,0,.054,.012,.86],[-.009,.001,.061,.012,1],[-.018,.002,.064,.011,.87],[-.026,.003,.065,.013,1.22],[-.029,.003,.065,.013,.59],[-.034,.003,.065,.011,.86],[-.06,.001,.065,.012,1.08],[-.088,-.005,.065,.014,1],[-.106,-.007,.064,.014,.91],[-.117,-.006,.061,.013,.79],[-.124,-.004,.056,.011,1.1],[-.128,-.003,.05,.008,.79],[-.129,-.003,.046,0,.47]],24);for(let W of[.454-.052/S,.454+.069/S])g(C(.823,W,0),C(.823,W,.008),.005,R),g(C(.82,W-6e-4,.0082),C(.826,W+6e-4,.0082),72e-5,_);let z=.454+.044/S;g(C(.823,z,.005),C(.823,z,.006),.0058,2431252),d(C(.823,z,.006),C(.818,z+.007,.006),C(.828,z+.007,.006),2431252),m.all=!0;let G=[C(.5,.151,.009),C(.555,.198,.009),C(.5,.245,.009),C(.445,.198,.009)];for(let W=0;W<4;W++)g(G[W],G[(W+1)%4],.008,W<2?_:R);m.all=!1}m.all=!0;for(let T of[.17,.83]){let M=(C,R,_)=>Q(C,T+R/S,y.hinge[1]+y.side*_),k=[[.011,-.034],[.083,-.034],[.235,-.014],[.253,-.024],[.284,0],[.253,.024],[.235,.014],[.083,.034],[.011,.034]];for(let C=0;C<k.length;C++){let R=k[C],_=k[(C+1)%k.length];d(M(.063,0,.017),M(...R,.014),M(..._,.014),C<4?6047028:5455405),d(M(...R,0),M(..._,0),M(..._,.014),3155234),d(M(...R,0),M(..._,.014),M(...R,.014),C<4?9729101:3155234)}m.all=!1;for(let C of[.061,.137,.25]){g(M(C,0,.014),M(C,0,.019),.011,5322530),g(M(C,0,.019),M(C,0,.023),.009,11700563),g(M(C,0,.023),M(C,0,.024),.0068,14858102);let R=.0028*Math.sin(38*C);g(M(C-.004,-R,.0241),M(C+.004,R,.0241),96e-5,5255716)}m.all=!0,g(M(.018,-.059,.016),M(.018,.059,.016),.015,4469796)}p(x,y.id+"_lever")}let w=r=>{let x=r.geometry.boundingBox;return x.max.x-x.min.x<x.max.z-x.min.z?"gable":x.min.z>-3.52?"front":"rear"},b=0;function v(r,x,y,{door:I,pair:S,wall:Q,underEave:T,sunk:M=0}){let k=x/2,C=y/2,R=I?.092:.066,_=[4601385,11045210,7760717,11835493,5589042];function L(G,W,F,N,P,U,q,V=_){let O=P/2,Y=Math.min(.011,O*.42),te=[[-O,U],[-O,q-Y],[-O+Y,q],[O-Y,q],[O,q-Y],[O,U]],ee=++b*.381;function ae($){return te.map(([me,he])=>{let ue=G?r(W+me,F+$,he):r(W+$,F+me,he);return ue.boardUV=[$+ee,me+he*.46+ee*.37,1],ue})}let oe=ae((G?-1:1)*N/2),Z=ae((G?1:-1)*N/2);f=$=>$.boardUV;for(let $=0;$<5;$++)d(oe[$],oe[$+1],Z[$],V[$]),d(Z[$],oe[$+1],Z[$+1],V[$]),$>0&&$<5&&(d(oe[0],oe[$],oe[$+1],6047541),d(Z[0],Z[$],Z[$+1],7559744));f=null}let H=[3615524,7821113,5325358,8874305,4272676],D=k+(I?.006:-.025),z=2*(D+R);for(let G of[-1,1]){let W=G*(D+R/2);L(!0,W,0,y,R,-.028,.053-M),L(!0,G*(D+.008),0,y,.016,.049,.067,H);for(let F of[C-.072,.082-C])g(r(W,F,.05),r(W,F,.058),.007,5193004)}if(T)Q==="front"?(L(!1,0,C+.028,z,.056,-.026,.065),b+=2,L(!1,0,C+.064,z+.056,.022,.008,.094,H)):(b+=3,L(!1,0,C+.069,z+.104,.022,.008,.118,H));else{if(L(!1,0,C+.031,z,.062,-.026,.064),L(!1,0,C+.069,z+.044,.018,-.019,.077,H),L(!1,0,C+.095,z+.106,.034,-.025,I?.16:.108),S&&L(!0,0,0,y,.082,-.012,.063),I||S)return;L(!1,0,C+.117,z+.119,.013,.008,.116,H)}for(let G of[-C*.685,C*.67]){let W=D-.011;g(r(W,G-.042,.071),r(W,G+.042,.071),.012,5784622),g(r(W,G+.028,.071),r(W,G+.043,.071),.013,12095838)}if(Q==="front"){L(!1,0,-C-.026,z,.055,-.026,.053);return}L(!1,0,-C-.063,z-.071,.072,-.032,.054,H),L(!1,0,-C-.015,z+.102,.049,-.036,.157),L(!1,0,-C-.047,z+.067,.017,.021,.135,H);for(let G of[-1,1]){let W=G*(k-.053),F=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],N=q=>F.map(([V,O])=>r(W+q*.025,V-C,O)),P=N(-1),U=N(1);for(let q=1;q<P.length;q++)d(P[q-1],U[q-1],P[q],5323305),d(U[q],U[q-1],P[q],6769974),q>1&&(d(P[0],P[q-1],P[q],5654063),d(U[0],U[q-1],U[q],8480330))}}let E=Dd({v:s,tri:d,rod:g,grain:r=>{f=r},mark:()=>l.length/3}),B={};for(let r of[...i].sort((x,y)=>w(x).localeCompare(w(y)))){let _=function(H,D,z,G,W){let F=z*.5,N=[[-G,-.003],[-G,W-.005],[-G*.65,W],[G*.65,W],[G,W-.005],[G,-.003]],P=N.map(([V,O])=>H?R(D+V,-F,O):R(-F,D+V,O)),U=N.map(([V,O])=>H?R(D+V,F,O):R(F,D+V,O)),q=H?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let V=0;V<5;V++)d(P[V],P[V+1],U[V],q[V]),d(U[V],P[V+1],U[V+1],q[V])},x=w(r),y=B[x]??={start:l.length/3,count:0};if(!y.count&&(x==="front"&&o||x==="rear"&&t)){x==="front"?c=E.porch():E.rear();let H=Kn[x==="front"?0:1];v((D,z,G)=>s((H.x[0]+H.x[1])/2+H.side*D,(H.y[0]+H.y[1])/2+z,H.hinge[1]+H.side*G),H.x[1]-H.x[0],H.y[1]-H.y[0],{door:!0,sunk:x==="rear"?.035:0})}let I=r.geometry.boundingBox,S=I.getCenter(s()),Q=I.getSize(s()),T=Q.z>Q.x,M=T?s(Math.sign(S.x-1.47),0,0):s(0,0,Math.sign(S.z+3.52)),k=s(0,1,0).cross(M),C=Math.max(Q.x,Q.z),R=(H,D,z)=>S.clone().addScaledVector(k,H).addScaledVector(M,z).setY(S.y+D);g(R(-.038,.005,.036),R(.022,.005,.036),.009,6705206),g(R(.018,.005,.036),R(.03,.028,.04),.01,11962696),_(!0,0,.94*Q.y,.016*C,.026),_(!1,0,.91*C,.009*Q.y,.02);for(let H of[-1,1])_(!0,H*.452*C,.94*Q.y,.012*C,.022),_(!1,H*.462*Q.y,.92*C,.008*Q.y,.023);x==="rear"&&S.y<2.4&&S.x>3?S.x<4.666&&v((H,D,z)=>R(H-C*.5,D,z),2*C,Q.y,{pair:!0}):v(R,C,Q.y,{wall:x,underEave:!T&&S.y>2.4}),y.count=l.length/3-y.start}l.length&&(p(a,"window_beads").userData.sashRanges=B)}var{sin:Js,cos:m0,PI:iv,hypot:Pd,abs:Hd,min:cv,max:Gd,floor:Ic}=Math,As=2*iv,us=[10,-1],Cc={near:320,far:520,last:46},lv=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],Nd=[12890517,11904138,13812648,11117204,12558983,10724766,11776938,11575175],fv=[28,14,7],Av=(e,t,n)=>{let o=cv(1,Gd(0,(n-e)/(t-e)));return o*o*(3-2*o)};function uv(e,t){if(lv.some(([a,i,s])=>Pd(e-a,t-i)<s))return 0;let n=e-gt.centre[0],o=t-gt.centre[1];return Hd(n*gt.axis[0]+o*gt.axis[1])<3.4&&Hd(o*gt.axis[0]-n*gt.axis[1])<.95?0:Av(-.42,.55,.62*Js(.41*e+.57*t+1.1)+.38*Js(1.13*t-.74*e+2.3))}function Wd(e,t,n=()=>!1,o=!1,a=()=>!1){let i=4580,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,l=[],h=[],u=[],A=[],f=[],c=new Map,m=new lt,d=(x,y)=>Ic(x)*512+Ic(y),g=(x,y,I)=>{for(let S=-1;S<=1;S++)for(let Q=-1;Q<=1;Q++)for(let[T,M,k]of c.get(d(x+S,y+Q))||[])if(Pd(x-T,y-M)<.86*(I+k))return!0;return!1},p=0,w=0,b=0;function v(x,y,I){let S=e(x,y);if(S==null||S<t-.055-.3*I||S>t+.075||n(x,y,I)||g(x,y,I))return!1;let Q=d(x,y);c.has(Q)||c.set(Q,[]),c.get(Q).push([x,y,I]);let T=I>.14,M=fv[T?0:I>.045?1:2]-(o&&I>.045?T?6:2:0),k=T?o?6:9:I>.045?3:2,C=s()*As,R=.6+.34*s(),_=I*(T?.36+.3*s():.34+.3*s()),L=[s()*As,s()*As,s()*As],H=[.04+.08*s(),.03+.05*s(),.05*s()],D=(s()-.5)*.7,z=[(s()-.5)*.34,(s()-.5)*.34],G=m0(C),W=Js(C),F=l.length/3,N=m.set(Nd[Ic(s()*Nd.length)]).multiplyScalar(.82+.3*s()).toArray(),P=(p+b)*.618034%1;return a(x,y,I)?(b++,!0):(ic(sc({lobes:L,deep:H,lean:D,off:z,big:T}),M,k,F,(U,q,V)=>{let O=I*U,Y=I*R*V;l.push(x+G*O-W*Y,S+_*q,y+W*O+G*Y),h.push(...N),u.push(I),A.push(P,q)},f,T?1:.9),p++,I>.14&&w++,!0)}let E=null;for(let x=0;x<As;){let y=m0(x),I=Js(x),S=E===null?12:Gd(12,E-3),Q=S;for(;Q<60;){let H=e(us[0]+y*Q,us[1]+I*Q);if(H==null||H<t)break;S=Q,Q+=.4}if(Q>=60){x+=.02,E=null;continue}for(let H=0;H<7;H++){let D=(S+Q)/2,z=e(us[0]+y*D,us[1]+I*D);z!=null&&z>=t?S=D:Q=D}E=S;let T=us[0]+y*S,M=us[1]+I*S,k=uv(T,M),C=.3+.34*s();if(x+=C/S,s()>.72*k)continue;let R=(H,D)=>[T-I*H+y*D,M+y*H+I*D],_=s();if(k>.3&&_<.12){let H=.15+.19*s()**1.5,D=R(0,.1+.55*s());if(v(...D,H))for(let z=0;z<3;z++){let G=s()*As,W=.03+.07*s()**2;v(D[0]+m0(G)*(H+W)*1.02,D[1]+Js(G)*(H+W)*1.02,W)}}let L=Ic((o?.5:1)*(1+3.4*k));for(let H=0;H<L;H++)v(...R((s()-.5)*.9,-.32+1.15*(s()+s())/2),(o?.03:.018)+.1*s()**2.4)}let B=new ot;for(let[x,y,I]of[["position",l,3],["color",h,3],["girth",u,1],["worn",A,2]])B.setAttribute(x,new De(y,I));B.setIndex(f),B.computeVertexNormals();let r=new Ie(B,new ft({vertexColors:!0}));return r.name="shore_stones",r.userData.stones=p,r.userData.boulders=w,dv(r.material,t),r}function dv(e,t){e.customProgramCacheKey=()=>"worn-stones",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn, vWornAt, vWornN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vWorn = vec3(worn, girth); vWornAt = position; vWornN = normal;
      { float away = distance(position, cameraPosition); transformed.y -= (girth * .95 + .03) * smoothstep(${Cc.near}., ${Cc.far}., away * max(1. / girth, ${(Cc.far/Cc.last).toFixed(2)})); }`),n.fragmentShader=`varying vec3 vWorn, vWornAt, vWornN;
`+es+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = wornStone(vColor.rgb, vWornAt, normalize(vWornN), cameraPosition, vWorn, ${t.toFixed(4)});`)}}function Ud(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let a=new Map,i=[],s=new Int32Array(o.count);for(let v=0;v<o.count;v++){let E=[o.getX(v),o.getY(v),o.getZ(v)],B=E.map(r=>Math.round(r*1e4)).join();a.has(B)||(a.set(B,i.length),i.push(E)),s[v]=a.get(B)}let l=i.length,h=(v,E)=>v<E?v*l+E:E*l+v,u=new Map;for(let v=0;v<n.count;v+=3)for(let E=0;E<3;E++){let B=s[n.getX(v+E)],r=s[n.getX(v+(E+1)%3)];B!==r&&u.set(h(B,r),(u.get(h(B,r))||0)+1)}let A=[...u].filter(([,v])=>v===1).map(([v])=>[Math.floor(v/l),v%l]),f=[...new Set(A.flat())],c=new Map;for(let[v,E]of A){let B=i[v],r=i[E].map((I,S)=>I-B[S]),x=Math.hypot(...r);if(x<2*.004)continue;let y=[];for(let I of f){let S=[i[I][0]-B[0],i[I][1]-B[1],i[I][2]-B[2]],Q=(S[0]*r[0]+S[1]*r[1]+S[2]*r[2])/x/x;Q*x<.004||(1-Q)*x<.004||Math.hypot(S[0]-Q*r[0],S[1]-Q*r[1],S[2]-Q*r[2])<.001&&y.push(I)}y.length&&c.set(h(v,E),y)}if(!c.size)return 0;let m=[],d=[...s],g=[],p=v=>i[d[v]],w=v=>{for(let E=0;E<3;E++){let B=v[E],r=v[(E+1)%3],x=v[(E+2)%3],y=p(B),I=p(r),S=c.get(h(d[B],d[r]))||c.get(v.cut?.[E]);if(!S)continue;let Q=I.map((z,G)=>z-y[G]),T=Q[0]**2+Q[1]**2+Q[2]**2,M=z=>((i[z][0]-y[0])*Q[0]+(i[z][1]-y[1])*Q[1]+(i[z][2]-y[2])*Q[2])/T,k=S.map(z=>[M(z),z]).filter(([z])=>z>1e-4&&z<1-1e-4).sort((z,G)=>z[0]-G[0]);if(!k.length)continue;let[C,R]=k[k.length>>1],_=o.count+m.length,L=v.cut?.[E]??h(d[B],d[r]);m.push([B,r,C]),d.push(R);let H=[B,_,x],D=[_,r,x];H.cut=[L,void 0,v.cut?.[(E+2)%3]],D.cut=[L,v.cut?.[(E+1)%3],void 0],w(H),w(D);return}g.push(v[0],v[1],v[2])};for(let v=0;v<n.count;v+=3)w([n.getX(v),n.getX(v+1),n.getX(v+2)]);let b=o.count+m.length;for(let[v,E]of Object.entries(e.attributes)){let B=E.itemSize,r=new t(new E.array.constructor(b*B),B,E.normalized);for(let x=0;x<o.count;x++)for(let y=0;y<B;y++)r.setComponent(x,y,E.getComponent(x,y));m.forEach(([x,y,I],S)=>{let Q=o.count+S;for(let T=0;T<B;T++)r.setComponent(Q,T,v==="position"?i[d[Q]][T]:r.getComponent(x,T)*(1-I)+r.getComponent(y,T)*I)}),e.setAttribute(v,r)}return e.setIndex(new t(new(b>65535?Uint32Array:Uint16Array)(g),1)),m.length}function Od(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,a=Int32Array.from({length:n.count},(A,f)=>f),i=A=>{for(;a[A]!==A;)A=a[A]=a[a[A]];return A};for(let A=0;A<n.count;A++){let f=[n.getX(A),n.getY(A),n.getZ(A)].map(c=>Math.round(c*1e3)).join();o.has(f)?a[i(A)]=i(o.get(f)):o.set(f,A)}for(let A=0;A<t.count;A+=3){let f=i(t.getX(A));a[i(t.getX(A+1))]=f,a[i(t.getX(A+2))]=f}let s=new Map;for(let A=0;A<t.count;A+=3){let f=i(t.getX(A)),c=s.get(f)||s.set(f,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(f);c.n++;for(let m=0;m<3;m++){let d=t.getX(A+m);[n.getX(d),n.getY(d),n.getZ(d)].forEach((g,p)=>{c.lo[p]=Math.min(c.lo[p],g),c.hi[p]=Math.max(c.hi[p],g)})}}let l=A=>{let f=s.get(A),[c,m,d]=f.hi.map((g,p)=>g-f.lo[p]);return f.n<=24&&c<.4&&d<.4&&c>.1&&d>.1&&m>4},h=[];for(let A=0;A<t.count;A+=3)l(i(t.getX(A)))||h.push(t.getX(A),t.getX(A+1),t.getX(A+2));let u=(t.count-h.length)/3;return u&&e.setIndex(new t.constructor(new t.array.constructor(h),1)),u}var qd={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var p0={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var Sc={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var kr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var ye={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_",treeTable:"WEB_tree_table_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};function g0(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),Vd(e)}function Vd(e){return(e.parent?e.parent.matrixWorld.clone().invert():new tt).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new pt().setFromObject(e)}async function Kd(e,t){let n=e.geometry,{position:o,normal:a,tangent:i}=n.attributes;if(!o||Object.keys(n.morphAttributes).length)return g0(e);e.updateWorldMatrix(!0,!1);let s=e.matrixWorld,l=new yr().getNormalMatrix(s),h=new j,u=new pt;for(let A=0;A<o.count;A++)A%8192||await t(),h.fromBufferAttribute(o,A).applyMatrix4(s),o.setXYZ(A,h.x,h.y,h.z),u.expandByPoint(h.fromBufferAttribute(o,A));o.needsUpdate=!0;for(let A of[a,i])if(A){for(let f=0;f<A.count;f++)f%8192||await t(),h.fromBufferAttribute(A,f),A===a?h.applyNormalMatrix(l):h.transformDirection(s),A.setXYZ(f,h.x,h.y,h.z);A.needsUpdate=!0}return n.boundingBox=u,n.boundingSphere=u.getBoundingSphere(new Ut),Vd(e)}var Mc=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Yd=[],jd=e=>{Yd.push(e)},ro=e=>{for(let t of Yd)t(e);Mc&&window.parent.postMessage({isola:"v1",...e},location.origin)},xv={opening:!1};function Jd(e,t,n){return new Promise(o=>{let a=null,i=!1,s=()=>{clearTimeout(l),removeEventListener("message",h),o(a)},l=setTimeout(()=>{i||s()},2500);function h(u){u.origin!==location.origin||!u.data||(u.data.isola==="ack"?(i=!0,xv.opening=!!u.data.opening):u.data.isola==="go"&&(u.data.world instanceof Blob&&(a=u.data.world),s()))}addEventListener("message",h),ro({type:"hello",glb:e,build:t,bytes:n})})}function Xd(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let a=Array.from({length:32},()=>new j),i=new Uint8Array(32),s=new j,l=new Ne(new Float32Array(o.count*3),3);for(let d=0;d<o.count;d++){let g=Math.round(31*o.getX(d));if(g<0||g>31)return null;o.getY(d)<.99&&(a[g].add(s.fromBufferAttribute(n,d).applyMatrix4(e.matrixWorld)),i[g]++)}if(i.some(d=>d!==8))return null;let h=new j(.006,0,.06),u=new Float32Array(32),A=new j,f=0,c=0,m=0;for(let d=0;d<a.length;d++){let g=Math.max(0,(d-2)/29),p=4*g*(1-g);a[d].multiplyScalar(1/i[d]).addScaledVector(h,Rt.smoothstep(g,.9,1)),d&&(s.subVectors(a[d],a[d-1]),u[d]=u[d-1]+s.length(),s.normalize(),A.addScaledVector(s,g-c),f+=s.y*(p-m)),c=g,m=p}if(Math.abs(f)<.01)return null;for(let d=0;d<o.count;d++){let g=Math.round(31*o.getX(d));l.setXYZ(d,Math.max(0,(g-2)/29),u[g],o.getY(d))}return t.setAttribute("cord",l),{eye:a[2],sag:A.divideScalar(f),tie:h}}var $d=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,Zd=`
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
`;var{sin:ds,cos:Qc,PI:Xs,abs:$o,min:ao,max:Nt,hypot:$s,floor:x0,sign:yv}=Math,yt=(e,t,n)=>new j(e,t,n),eh={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},wv=1,Ev=2,th=3,bv=4,oh=5,Bv=6,nh=7,rh=8,ah=9,sh=10,Iv=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],Cv={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},hs=e=>e<=0?0:e>=12?13:e+.5,Sv=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],ih=(e,t,n,o,a)=>t+.5*a*(n-e+a*(2*e-5*t+4*n-o+a*(3*(t-n)+o-e))),ei=(e,t)=>{if(e<0){let o=ei(0,t),a=ei(1,t);return o.map((i,s)=>2*i-a[s])}if(e>12){let o=ei(12,t),a=ei(11,t);return o.map((i,s)=>2*i-a[s])}if(e===0||e===12){let o=Cv[e?1:-1][t];return[o[0],.0175,o[1]]}let n=Iv[$o(e-6)][t];return[Sv[e],n[0],n[1]]},Mv=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>ei(o-1,t))),un=(e,t)=>{let n=ao(12.99999,Nt(0,t*13)),o=ao(11,Nt(0,n<1.5?0:x0(n-.5))),a=hs(o),i=hs(o+1),s=i-a,l=(n-a)/s,h=Mv[e],u=(A,f)=>{let c=A?hs(A)-hs(A-1):1.5,m=A<12?hs(A+1)-hs(A):1.5,d=(h[A+1][f]-h[A][f])/c,g=(h[A+2][f]-h[A+1][f])/m;return(d*m+g*c)/(c+m)};return[0,1,2].map(A=>{let f=h[o+1][A],c=h[o+2][A],m=u(o,A)*s,d=u(o+1,A)*s,g=l*l,p=g*l;return(2*p-3*g+1)*f+(p-2*g+l)*m+(3*g-2*p)*c+(p-g)*d})},Qv=(e,t)=>e<0?un(0,t).map((n,o)=>2*n-un(1,t)[o]):e>6?un(6,t).map((n,o)=>2*n-un(5,t)[o]):un(e,t),rr=(e,t)=>{let n=ao(5,x0(t)),o=t-n,a=[-1,0,1,2].map(i=>Qv(n+i,e));return[0,1,2].map(i=>ih(a[0][i],a[1][i],a[2][i],a[3][i],o))},ti=(e,t)=>{let o=rr(Nt(0,e-.004),t),a=rr(ao(1,e+.004),t),i=rr(e,Nt(0,t-.05)),s=rr(e,ao(6,t+.05)),l=yt(a[0]-o[0],a[2]-o[2],a[1]-o[1]);return yt(s[0]-i[0],s[2]-i[2],s[1]-i[1]).cross(l).normalize().multiplyScalar(-1)},v0=e=>{let t=0,n=1;for(let o=0;o<24;o++){let a=(t+n)/2;un(4,a)[0]<e?t=a:n=a}return(t+n)/2},la=.027,Rc=(e,t,n=la)=>{let o=rr(e,t),a=ti(e,t);return yt(o[0]-a.x*n,o[2]-a.y*n,Nt(.004,o[1]-a.z*n))},Zs=e=>{let t=0,n=1;for(let o=0;o<24;o++){let a=(t+n)/2;un(6,a)[0]<e?t=a:n=a}return un(6,(t+n)/2)},Ro={x:.48,w:.05,y:.058,t:.0175};function ch(e=!1){let{put:t,index:n,mesh:o}=_a(yt(1,1,1),e,900),[a,i]=eh.c,[s,l]=eh.axis,h=(b,v)=>v?yt(b.x*s-b.z*l,b.y,b.x*l+b.z*s):yt(a+b.x*s-b.z*l,.02+b.y,i+b.x*l+b.z*s),u=(b,v,E,B,r)=>r?n.push(b,E,v,b,B,E):n.push(b,v,E,b,E,B),A=(b,v)=>b*20+v,f=(b,v,E=0)=>{let B=Nt(0,ao(1,(Zs(Nt(-1.2,ao(1.2,b)))[2]-v)/.2)),r=v<Ro.y-.01?.3*Nt(0,1-Nt(0,$o($o(b)-Ro.x)-Ro.w)/.07):0,x=.26*Nt(0,ao(1,($o(b)-.8)/.25));return Nt(.25,1-.38*B-r-x*(.4+.6*B))},c=e?26:46,m=.0062;for(let b of[1,-1])for(let v=0;v<6;v++)for(let E of[0,1]){let B=e?[0,.5,1]:[0,.33,.67,1],r=[],x=E?[...B.map(y=>[y,-la-m*.8*(1-y),0]),[1,-la-m*.8,1]]:[[0,-.001,1],[0,m-.0014,1],...B.map(y=>[y+(y?0:.02),m*(1-y),0])];for(let[y,I,S]of x){let Q=[];for(let T=0;T<=c;T++){let M=T/c,k=M,C=ao(6,v+y),R=rr(k,C),_=ti(k,C),L=ao(1,ao(k,1-k)*14),H=E?I:I*L,D=yt(R[0]+_.x*H,R[2]+_.y*H,Nt(E?.003:0,R[1]+_.z*H)),z=yt(0,1,0).addScaledVector(_,-_.y).normalize(),G=E?S?z.clone():_.clone().multiplyScalar(-1):S?z.clone().multiplyScalar(-1).addScaledVector(_,.35):_.clone();G.normalize(),D.z*=b,G.z*=b;let W=R[0],F=(y-.5)*2,N=$s(...un(v+1,k).map((P,U)=>P-un(v,k)[U]))/2;Q.push(t(h(D),h(G,1),[W,F*N,S?1:0,A(E?Ev:wv,v+(b<0?6:0))],[N,1,1.2,E?f(W,R[2])*(S?.62:1):S?.5:1]))}r.push(Q)}for(let y=0;y+1<r.length;y++){if(!E&&y===1)continue;let I=E&&y===r.length-2?b>0:b>0!=!!E;for(let S=0;S<c;S++)u(r[y][S],r[y+1][S],r[y+1][S+1],r[y][S+1],I)}}function d(b,v,E,B,r,{r:x=.004,caps:y=[1,1],shade:I=()=>1,h:S=null}={}){let Q=e?1:2,T=4*(Q+1),M=[],k=[];for(let D=0;D<=v;D++)k.push(E(D/v));let C=0,R=k.map(([D,z],G)=>{let W=k[Nt(0,G-1)][0],F=k[ao(v,G+1)][0],N=F.clone().sub(W).normalize(),P=z.clone().addScaledVector(N,-z.dot(N)).normalize();return[D,N,P,N.clone().cross(P)]}),_=k.reduce((D,z,G)=>D+(G?z[0].distanceTo(k[G-1][0]):0),0),L=(D,z)=>{let[G,W,F,N]=R[D],[P,U]=S?S(D/v):[B,r],q=[],V=ao(x,P*.8,U*.8),O=z?V*.45:0;for(let Y=0;Y<4;Y++)for(let te=0;te<=Q;te++){let ee=(Y+te/Q)*Xs/2,ae=[1,-1,-1,1][Y],oe=[1,1,-1,-1][Y],Z=Qc(ee),$=ds(ee),me=ae*(P-V-O)+Z*V,he=oe*(U-V-O)+$*V,ue=G.clone().addScaledVector(F,me).addScaledVector(N,he),ge=F.clone().multiplyScalar(Z).addScaledVector(N,$).addScaledVector(W,z*.8).normalize();q.push(t(h(ue),h(ge,1),[C-_/2,me,he,b],[P,U,_/2,I(ue,ge)]))}return q},H=ao(.0035,_/v*.3);for(let D=0;D<=v;D++)if(D&&(C+=k[D][0].distanceTo(k[D-1][0])),D===0&&y[0])M.push(L(0,-1)),R[0][0]=R[0][0].clone().addScaledVector(R[0][1],H),M.push(L(0,0));else if(D===v&&y[1]){let z=R[v][0].clone();R[v][0]=z.clone().addScaledVector(R[v][1],-H),M.push(L(v,0)),R[v][0]=z,M.push(L(v,1))}else M.push(L(D,0));for(let D=0;D+1<M.length;D++)for(let z=0;z<T;z++)u(M[D][z],M[D][(z+1)%T],M[D+1][(z+1)%T],M[D+1][z]);for(let D of[0,1])if(y[D]){let z=M[D?M.length-1:0],[G,W]=R[D?v:0],F=W.clone().multiplyScalar(D?1:-1),N=t(h(G),h(F,1),[(D?1:-1)*_/2,0,0,b],[B,r,_/2,I(G,F)]);for(let P=0;P<T;P++)D?n.push(N,z[P],z[(P+1)%T]):n.push(N,z[(P+1)%T],z[P])}}let g=yt(0,0,1),p=yt(0,1,0);{let b=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],v=b.length-1,E=x=>{let y=ao(v-1e-6,x*v),I=x0(y),S=y-I,Q=M=>b[Nt(0,ao(v,M))];return[0,1].map(M=>ih(Q(I-1)[M],Q(I)[M],Q(I+1)[M],Q(I+2)[M],S))},B=x=>.026+.012*Nt(0,ao(1,($o(x)-.8)/.3)),r=x=>{let y=E(Nt(0,x-.01)),I=E(ao(1,x+.01)),S=$s(I[0]-y[0],I[1]-y[1]);return[-(I[1]-y[1])/S,(I[0]-y[0])/S]};d(A(nh,0),e?40:70,x=>{let y=E(x),I=r(x),S=B(y[0]);return[yt(y[0]+I[0]*S,y[1]+I[1]*S,0),g]},.0175,.03,{r:.006,h:x=>[.0175+.002*Nt(0,$o(x-.5)*2-.93)/.07,B(E(x)[0])]});for(let x of[1,-1])d(A(nh,x>0?1:2),9,y=>{let I=x>0?1:0,S=y*5.9+.05,Q=rr(I,S);return[yt(Q[0]-x*(.04-.006*y),Q[2]+.012*(1-y),0),g]},.023,.016,{r:.004,shade:y=>f(y.x,y.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((b,v)=>{let E=v0(b);d(A(th,v),e?18:30,B=>{let r=B*2-1,x=$o(r)*5.88,y=Rc(E,x,la+.0085);if(x<.9){let I=Rc(E,.9,la+.0085);y.y=Nt(y.y,I.y)}return y.z*=yv(r)||1,$o(r)<.02&&(y.z=0),[y,yt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:B=>f(B.x,B.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([b,v],E)=>{let B=r=>-.0585+.078*r*r+.002*ds(E*2.1);d(A(bv,E),e?6:12,r=>{let x=(r*2-1)*v;return[yt(x+.008*ds(E*3),B(x),b*(1-.1*(x/v)**2)),g]},.048,.0065,{r:.0035,shade:(r,x)=>f(r.x,r.y+.03)*(x.y<-.3?.5:1)*(1-.22*Nt(0,($o(r.z)-.2)/.06))})});for(let b of[1,-1])d(A(th,b>0?10:11),e?10:18,v=>{let E=(v*2-1)*.74,B=v0(E),r=3,x=6;for(let I=0;I<18;I++){let S=(r+x)/2;rr(B,S)[2]<.029?r=S:x=S}let y=Rc(B,r,la+.021);return y.y=.029,y.z*=b,[y,p]},.0125,.0065,{r:.003,shade:v=>f(v.x,v.y)});for(let b of[1,-1]){let v=v0(b*Ro.x),E=4,B=6;for(let x=0;x<18;x++){let y=(E+B)/2;rr(v,y)[2]<Ro.y?E=y:B=y}let r=Rc(v,E,la+.004).z;d(A(rh,b>0?1:0),12,x=>[yt(b*Ro.x,Ro.y+.003*Qc((x-.5)*Xs),(x*2-1)*r),yt(1,0,0)],Ro.w,Ro.t,{r:.006,shade:(x,y)=>(y.y<-.3?.42:1)*(1-.34*Nt(0,($o(x.z)-.28)/.13))});for(let x of[1,-1]){let y=Zs(b*Ro.x);d(A(rh,2+(b>0?2:0)+(x>0?1:0)),6,I=>{let S=I*Xs/2,Q=y[2]-Ro.y-.012;return[yt(b*Ro.x,Ro.y+Ro.t+.004+Q*(1-Qc(S))*.92,x*(r-.004-.07*(1-ds(S))+.01*I)),yt(1,0,0)]},.0095,.009,{r:.003,h:I=>[.0095,.007+.009*ds(I*Xs)],shade:()=>.86})}}for(let b of[1,-1]){let v=(E,B,r)=>{let x=E,y=un(6,x),I=ti(x,5.9),S=$s(I.x,I.z)||1,Q=yt(I.x/S,0,I.z/S);return yt(y[0]+Q.x*B,y[2]+r,Nt(.012,y[1]+Q.z*B)*b)};d(A(oh,b>0?0:1),e?30:54,E=>{let B=ti(E,5.9),r=$s(B.x,B.z)||1;return[v(E,-.0145,.0275),yt(B.x/r,.12,b*B.z/r)]},.0295,.0265,{r:.007,shade:(E,B)=>{let r=B.z*b<-.3;return B.y<-.4?.5:r?.74:1}}),d(A(Bv,b>0?0:1),e?30:54,E=>{let B=ti(E,5.8),r=$s(B.x,B.z)||1;return[v(E,.0065,-.0165),yt(0,1,0).addScaledVector(yt(B.x/r,0,b*B.z/r),-.12)]},.0125,.0085,{r:.006,shade:(E,B)=>B.y<-.4?.72:1})}for(let[b,v,E]of[[1,.945,1.225],[-1,.93,1.262]]){let B=e?5:9,r=e?4:8,x=S=>Nt(.003,Zs(b*S)[1]-.03),y=(S,Q)=>Zs(b*S)[2]+.03+.008*(1-Q*Q),I=[];for(let S=0;S<=B;S++){let Q=v+(E-v)*S/B,T=[];for(let M=0;M<=r;M++){let k=M/r*2-1,C=S===0?.035*(1-k*k):.035*(1-k*k)*(1-S/B)**2;T.push(t(h(yt(b*(Q+C),y(Q,k),k*x(Q))),h(yt(0,1,.06*k).normalize(),1),[b*(Q+C),k*x(Q),0,A(ah,b>0?0:1)],[x(Q),1,1.3,1-.3*Nt(0,$o(k)-.72)/.28]))}I.push(T)}for(let S=0;S<B;S++)for(let Q=0;Q<r;Q++)u(I[S][Q],I[S][Q+1],I[S+1][Q+1],I[S+1][Q],b<0);d(A(ah,b>0?2:3),e?6:12,S=>{let Q=S*2-1;return[yt(b*(v+.035*(1-Q*Q)),y(v,Q)-.01,Q*(x(v)+.006)),p]},.0125,.007,{r:.004,shade:(S,Q)=>Q.y<-.3?.5:.95})}for(let b of[1,-1]){let E=Zs(.15),B=E[2]+.054,r=b*(E[1]-.016);d(A(oh,b>0?2:3),4,y=>[yt(.15+(y-.5)*.17,B+.0045,r),g],.023,.0085,{r:.005});let x=y=>{let I=(y-.5)*1.36*Xs;return yt(.15+.024*ds(I)*(1+.1*$o(y-.5)*2),B+.052-.03*Qc(I),r)};d(A(sh,0),e?9:16,y=>[x(y),g],.0052,.0046,{r:.0044}),d(A(sh,1),2,y=>[yt(.15,B+.008+.016*y,r),g],.0064,.0064,{r:.006})}return o()}var lh=`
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
`;var wt={c:{value:new j(0,.02,0)},axis:{value:new Fe(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function fh(e,t={value:.02}){wt.level=t,e.then(n=>{wt.c.value.set(n.center[0],.02,n.center[1]);let o=0,a=[1,0];for(let i of n.polygon)for(let s of n.polygon){let l=s[0]-i[0],h=s[1]-i[1],u=l*l+h*h;u>o&&(o=u,a=[l,h])}wt.axis.value.set(a[0],a[1]).normalize(),wt.ready=!0}).catch(()=>{})}var ms=e=>2*Math.PI/e;function Ah(e,t=wt.level.value){wt.heave.value=t-.02+.02*Math.sin(e*ms(4.3))+.008*Math.sin(e*ms(3.1)+1.3),wt.roll.value=.021*Math.sin(e*ms(4.7)+.7)+.009*Math.sin(e*ms(3.3)),wt.pitch.value=.012*Math.sin(e*ms(3.9)+2)+.005*Math.sin(e*ms(5)+.4)}function uh(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&Xd(t),a={value:t.matrixWorld.clone().invert()},i=e.onBeforeCompile;e.onBeforeCompile=s=>{i&&i.call(e,s),Object.assign(s.uniforms,{uBoatC:wt.c,uBoatAxis:wt.axis,uBoatHeave:wt.heave,uBoatRoll:wt.roll,uBoatPitch:wt.pitch,uBoatInv:a}),o&&Object.assign(s.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||(s.uniforms.uBoatSea=wt.level);let l=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";s.vertexShader=l+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?$d:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),s.fragmentShader=l+(n?"":La+lh)+s.fragmentShader.replace("#include <opaque_fragment>",(o?Zd:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-"+(o?"mooring":n?"rope":"hull-v482")}var{sin:ar,cos:kc,PI:Rv,abs:oi,min:dh,max:hh}=Math,Ln=(e,t,n)=>new j(e,t,n),y0=Rv*2,ir={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Fn={t:.335,w:.083,y:[.118,.283]},sr={t:.372,w:.078,y:[.34,.418]},Tr={r:.086,top:.876,foot:-1.25},fa={r:.097,top:.868,tie:.735},w0={s:.092,t:.052,foot:-1.15},Po={s:.128,w:.04,y:[.04,.116],t:.7},mh=200,E0=150,b0=100,kv=()=>{let e=[],[t,n]=ir.s,o=29,a=t,i=Array.from({length:o},(h,u)=>.15+.062*Er(u+3)),s=Array.from({length:o-1},(h,u)=>.007+.01*Er(u+71)),l=(n-t-s.reduce((h,u)=>h+u,0))/i.reduce((h,u)=>h+u,0);return i.forEach((h,u)=>{e.push({s:a+h*l/2,w:h*l/2,k:u}),a+=h*l+(s[u]||0)}),e};function ph(e=!1){let{piece:t,bolt:n,put:o,index:a,mesh:i}=_a(Ln(1,1,1),e,mh),[s,l]=gt.centre,[h,u]=gt.axis,A=Ln(h,0,u),f=Ln(-u,0,h),c=Ln(0,1,0),m=(v,E,B)=>Ln(s+h*v-u*E,B,l+u*v+h*E),d=1;for(let v of[-1,1])t(d++,m(ir.s[0]+.035,v*Fn.t,(Fn.y[0]+Fn.y[1])/2),m(ir.s[1]-.04,v*Fn.t,(Fn.y[0]+Fn.y[1])/2),c,(Fn.y[1]-Fn.y[0])/2,Fn.w,{rows:14,r:.012,dark:(E,B)=>E>.02?.62:B*v>0?.8:.92});d=10;for(let{s:v,w:E,k:B}of kv()){let r=I=>Er(B*7+I)-.5,x=ir.top-ir.thick/2+.004*r(1),y=ir.t;t(d++,m(v+.006*r(2),-y+.02*r(3),x+.003*r(4)),m(v-.006*r(2),y+.02*r(5),x-.003*r(4)),A,E,ir.thick/2,{rows:9,r:.009,dark:(I,S,Q,T)=>oi(Q)>y-.014?.5:(oi(T)>.5?.5:1)*(S>0?.55:1)*(1-.3*hh(0,dh(1,(oi(Q)-.25)/.05)))})}d=50;for(let v of[-1,1]){let E=v<0?.42:-.36,B=(sr.y[0]+sr.y[1])/2;for(let[r,x]of[[ir.s[0]-.012,E-.004],[E+.004,ir.s[1]+.012]]){let y=Er(d*3)-.5;t(d++,m(r,v*sr.t+.006*y,B),m(x,v*sr.t-.006*y,B+.003*y),f,sr.w,(sr.y[1]-sr.y[0])/2,{rows:16,r:.013,dark:(S,Q)=>Q>.01?.66:1});let I=Math.round((x-r)/.85);for(let S=0;S<I;S++)n(m(r+(x-r)*(S+.5)/I+.05*(Er(d*5+S)-.5),v*sr.t,sr.y[1]-6e-4),c,d*9+S-450)}}d=60;for(let v of[-1,1])for(let E of[-1,1])t(d++,m(v*gt.end[0],E*gt.end[1],w0.foot),m(v*gt.end[0],E*gt.end[1],Fn.y[0]+.004),A,w0.s,w0.t,{rows:6,r:.012,dark:(B,r,x)=>x>.52?.62:1});for(let v of[-1,1])t(d++,m(v*Po.s,-Po.t-.012*v,(Po.y[0]+Po.y[1])/2),m(v*Po.s,Po.t-.01*v,(Po.y[0]+Po.y[1])/2),A,Po.w,(Po.y[1]-Po.y[0])/2,{rows:9,r:.01,dark:(E,B,r)=>oi(r)<.44?.52:1});let g=60;for(let v of[-1,1])for(let E of[-1,1])n(m(v*(Po.s+Po.w-4e-4),E*gt.middle,.078),A.clone().multiplyScalar(v),g++);d=b0;let p=[[.01,-.006],[-.008,.01]];[-1,1].forEach((v,E)=>t(d++,m(0,v*gt.middle,Tr.foot),m(p[E][0],v*gt.middle+p[E][1],Tr.top-.02*E),A,Tr.r,Tr.r,{round:!0,taper:.045,rows:14,r:.014,dark:(B,r,x)=>{let y=(Tr.foot+Tr.top)/2+x;return y<.42&&y>.1&&r*v<0?.74:1}}));let[w,b]=gt.mooring;t(d++,m(w,b,Tr.foot),m(w-.004,b+.006,fa.top),A,fa.r,fa.r,{round:!0,taper:.03,rows:14,r:.016,dark:(v,E,B)=>{let r=(Tr.foot+fa.top)/2+B;return oi(r-fa.tie+.03)<.075?.66:1}});{let E=e?40:76,B=e?5:8,r=fa.r*.985+.0135*.82,x=2.62,y=Math.atan2(.48-b,2.645-w),I=[],S=0,Q=null,T=null;for(let C=0;C<=E;C++){let R=C/E,_=y-R*x*y0,L=Ln(w+kc(_)*(r+.004*ar(R*40)),b+ar(_)*(r+.004*ar(R*40)),fa.tie-.003-R*x*.0135*1.92+.004*ar(_*2+1));I.push(L)}{let C=I[E],R=y-x*y0,_=Ln(kc(R),ar(R),0),L=Ln(ar(R),-kc(R),0);for(let H=1;H<=10;H++){let D=H/10;I.push(C.clone().addScaledVector(_,.016*ar(D*2.4)).addScaledVector(L,.04*ar(D*1.6)).add(Ln(0,0,-.19*D*(.45+.55*D))))}}let M=[];I.forEach((C,R)=>{let _=m(C.x,C.y,C.z),L=I[dh(R+1,I.length-1)],H=I[hh(R-1,0)],D=m(L.x,L.y,L.z).sub(m(H.x,H.y,H.z)).normalize(),z=Ln(0,0,0);T=(T||c.clone()).addScaledVector(D,-(T||c).dot(D)).normalize(),z.crossVectors(D,T),Q&&(S+=_.distanceTo(Q)),Q=_;let G=R===I.length-1,W=R>I.length-3?1.22:1;for(let F=0;F<B;F++){let N=F/B*y0,P=T.clone().multiplyScalar(kc(N)).addScaledVector(z,ar(N));M.push(o(_.clone().addScaledVector(P,.0135*(G?.55:W)),P,[S,N,0,E0],[.0135,.0135,1,R<E?.86:1]))}});for(let C=0;C+1<I.length;C++)for(let R=0;R<B;R++){let _=M[C*B+R],L=M[C*B+(R+1)%B],H=M[(C+1)*B+R],D=M[(C+1)*B+(R+1)%B];a.push(_,L,H,L,D,H)}let k=(I.length-1)*B;for(let C=1;C+1<B;C++)a.push(M[k],M[k+C+1],M[k+C])}return i()}var Tv=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${mh-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.170,.165,.150),vec3(.150,.074,.034),.75*rust); return c*(1.-.66*rim);
  }
  if(id>${E0-.5}&&id<${E0+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${b0-.5}&&id<${b0+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
`;function gh(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),o.uniforms.uPierSea=t,o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+Vl+La+Tv+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-v481"}function vh(e,t){let{geometry:n}=e,{position:o,normal:a}=n.attributes;e.updateWorldMatrix(!0,!1);let i=e.matrixWorld.elements;if(Math.abs(i[1])+Math.abs(i[9])+Math.abs(i[4])+Math.abs(i[6])>.001||i[5]<=0)return;let s=1.538,l=.31,h=s+l,u=0;for(let A=0;A<o.count;A++){let f=o.getY(A)*i[5]+i[13];if(f>h||f<s-.002)continue;let c=o.getX(A)*i[0]+o.getZ(A)*i[8]+i[12],m=o.getX(A)*i[2]+o.getZ(A)*i[10]+i[14],d=s-t(c,m)+.045;if(!(d<=0||d>.61)){if(o.setY(A,o.getY(A)-d*(h-f)/(l*i[5])),a){let g=a.getX(A),p=a.getY(A)/(1+d/l),w=a.getZ(A),b=1/Math.max(1e-4,Math.sqrt(g*g+p*p+w*w));a.setXYZ(A,g*b,p*b,w*b)}u++}}return u&&(o.needsUpdate=!0,a&&(a.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),u}function xh(e,t,n,o,a,i){let s=e.position,l=e._root3q,h=o.elements,u=s.array,A=l.array;if(!(u instanceof Int16Array&&s.normalized&&A instanceof Int16Array))return()=>null;let f=s.isInterleavedBufferAttribute?s.data.stride:s.itemSize,c=s.offset||0,m=n.x/32767,d=n.y/32767,g=n.z/32767,p=h[0]/32767,w=h[5]/32767,b=h[10]/32767,v=a<=2.04?[2.04]:[1,4,8];function E(B,r,x,y,I,S,Q){for(let T=B;T<r;T++){let M=t[T],k=t[T+1];if(M===k)continue;let C=A[M*4+3]*(8/32767);if(!C)continue;let R=h[12]+A[M*4]*p,_=h[13]+A[M*4+1]*w,L=h[14]+A[M*4+2]*b,H=(A[4*M]+32768>>11)*32+(A[4*M+2]+32768>>11),D=x[H];if(!D){D=new Float64Array(2+v.length*4);for(let q=0;q<D.length;q+=2)D[q]=1/0,D[q+1]=-1/0;x[H]=D,D.number=y.push(D)-1}Q[T-B]=D.number,I[0]=Math.min(I[0],R),I[2]=Math.min(I[2],L),S[0]=Math.max(S[0],R),S[2]=Math.max(S[2],L);let z=0,G=0,W=0,F=0,N=0,P=0;for(let q=M*f+c,V=k*f+c;q<V;q+=f){let O=u[q],Y=u[q+2];z=Math.min(z,O),G=Math.max(G,O),W=Math.min(W,Y),F=Math.max(F,Y);let te=u[q+1];N=Math.min(N,te),P=Math.max(P,te)}let U=d*Math.min(1,C);D[0]=Math.min(D[0],_+N*U),D[1]=Math.max(D[1],_+P*U);for(let q=0;q<v.length;q++){let V=Math.min(C,v[q]),O=2+q*4;D[O]=Math.min(D[O],R+z*m*V),D[O+1]=Math.max(D[O+1],R+G*m*V),D[O+2]=Math.min(D[O+2],L+W*g*V),D[O+3]=Math.max(D[O+3],L+F*g*V)}}}return(B,r)=>{let x=[],y=v.map(()=>[]),I=[1/0,0,1/0],S=[-1/0,0,-1/0],Q=new Uint16Array(r-B);E(B,r,[],x,I,S,Q);for(let T of x)for(let M=0;M<v.length;M++){let k=new pt,C=2+M*4;k.min.set(T[C]-.39,T[0]-.19,T[C+2]-.39),k.max.set(T[C+1]+.39,T[1]+.02,T[C+3]+.39),y[M].push(k)}return{min:I,max:S,groups:y,knobs:i,tileOf:Q}}}var yh={path_shale:.08,path_grass:.07,rod_fittings:.08},ni=[],B0=new Ut;function wh(e){return ni.length=0,e.traverse(t=>{t.isMesh&&yh[t.name]&&ni.push(t)}),ni}function Dv(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),B0.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),B0.center.distanceTo(t)-B0.radius>yh[e.name]*n}function Eh(e,t,n,o=()=>null,a=()=>[],i=null,s=()=>null,l=()=>null){let h=new tt,u=new po,A=[],f=new tt,c=new po,m=new j,d=new Fe,g=0,p=Pi(new tt);function w(){for(;A.length;)A.pop().isolaOccluded=!1}function b(r,x=!1){if(i)for(let y of i.bodies)y.mesh.isolaRanges=!x&&r>0&&y.shown?.[r-1]||null;for(let y of t)y.mesh.isolaRanges=r>0&&y.runs?.[r-1]?.live?y.runs[r-1]:null}let v=e.onBeforeRender,E=e.onAfterShadows,B=e.onAfterRender;return e.onBeforeRender=function(r,x,y){v.apply(this,arguments),g++;let I=n.bladeView!==!1&&!n.lodRangeOff&&y.isPerspectiveCamera&&!y.isArrayCamera;I&&u.setFromProjectionMatrix(h.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse));let S=I&&n.houseHides!==!1?o(y):null,Q=I&&n.bankHides!==!1?l(y):null,T=Q?S?{hides:C=>Q.hides(C)||S.hides(C)}:Q:S,M=I&&i?s(y):null;for(let C of t){let{mesh:R,c:_,width:L}=C;if(!_.cells)continue;let H=(C.runs||=[])[g-1]||={starts:new Int32Array(_.cells.first.length),counts:new Int32Array(_.cells.first.length),count:0,live:!1};H.live=!n.lodRangeOff,!(!H.live||!R.visible||R.isolaOccluded)&&(qA(C,_.cells.groups[L],I&&R.frustumCulled?u:null,R.frustumCulled?T:null,H),!H.count&&I&&R.frustumCulled&&(R.isolaOccluded=!0,A.push(R)))}let k=null;if(i)for(let C of i.bodies){let{mesh:R}=C,_=C.shown||=[];I&&C.frame&&C.frame!==k&&(k=C.frame,c.setFromProjectionMatrix(f.copy(C.frame).invert().premultiply(h)),r?.getDrawingBufferSize&&n.roomLevels!==!1?(m.setFromMatrixPosition(y.matrixWorld).applyMatrix4(C.frame),m.grain=KA.px/(.5*y.projectionMatrix.elements[5]*r.getDrawingBufferSize(d).y)):m.grain=0),I&&R.userData.early&&R.visible&&R.onBeforeRender(r,x,y);let L=I&&n.bodyRuns!==!1&&R.visible&&!R.isolaOccluded?i.pass(C,g-1,C.frame?c:u,C.indoors?M:C.house&&S?.solid?n.houseSelf===!1?null:S.self||null:S,C.frame?m:null):null;_[g-1]=L,L&&!L.count&&!R.children.length&&(R.isolaOccluded=!0,A.push(R))}if(I&&ni.length&&r?.getDrawingBufferSize&&n.faint!==!1){m.setFromMatrixPosition(y.matrixWorld);let C=.5*Math.abs(y.projectionMatrix.elements[5])*(r.getRenderTarget()?.height||r.getDrawingBufferSize(d).y);for(let R of ni)R.visible&&!R.isolaOccluded&&Dv(R,m,C)&&(R.isolaOccluded=!0,A.push(R))}if(S?.solid)for(let{mesh:C,drift:R}of a())C.visible&&!C.isolaOccluded&&C.geometry.boundingBox&&S.hides(p.local(C,R))&&(C.isolaOccluded=!0,A.push(C));b(g,!0)},e.onAfterShadows=function(){w(),b(g),E&&E.apply(this,arguments)},e.onAfterRender=function(){B&&B.apply(this,arguments),g=Math.max(0,g-1),b(g)},()=>{w(),g=0,b(0)}}function Tc(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,u])=>u.isInterleavedBufferAttribute||u.isInstancedBufferAttribute||u.isGLBufferAttribute||!u.array||u.count!==n))return e;let o=t.map(([,u])=>({bytes:new Uint8Array(u.array.buffer,u.array.byteOffset,u.array.byteLength),size:u.itemSize*u.array.BYTES_PER_ELEMENT})),a=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),i=a.length-1,s=new(n>65535?Uint32Array:Uint16Array)(n),l=[],h=(u,A)=>{for(let{bytes:f,size:c}of o)for(let m=0,d=u*c,g=A*c;m<c;m++)if(f[d+m]!==f[g+m])return!1;return!0};for(let u=0;u<n;u++){let A=2166136261;for(let{bytes:c,size:m}of o)for(let d=u*m,g=d+m;d<g;d++)A=Math.imul(A^c[d],16777619);let f=(A^A>>>15)&i;for(;a[f]>=0&&!h(u,l[a[f]]);)f=f+1&i;a[f]<0&&(a[f]=l.length,l.push(u)),s[u]=a[f]}if(l.length>n*.9)return e;for(let[u,A]of t){let f=new A.array.constructor(l.length*A.itemSize);l.forEach((c,m)=>f.set(A.array.subarray(c*A.itemSize,(c+1)*A.itemSize),m*A.itemSize)),e.setAttribute(u,new Ne(f,A.itemSize,A.normalized))}return e.setIndex(new Ne(s,1)),e}var ri=-3.52,bh=.812,Dc=.28,zv=.015,{abs:_v,floor:Bh,max:Lv,min:Ih,round:Ch}=Math;function Fv(e){let t=xt.x[0]+.12,n=xt.x[1]-.12,o=Ih(ri-xt.z[0],xt.z[1]-ri)-.12,a=Ch((n-t)/Dc),i=Ch((o-.06)/Dc),s=new j,l=[],h=[],u=[0,1].map(()=>new Float32Array((a+1)*(i+1)).fill(1/0));for(let[A,f]of e)for(let c=0;c<A.count;c++){s.fromBufferAttribute(A,c).applyMatrix4(f);let m=_v(s.z-ri),d=Bh((s.x-t)/Dc),g=Bh((m-.06)/Dc),p=s.y+bh*m,w=u[s.z>ri?1:0];for(let b of[d,d+1])for(let v of[g,g+1])b>=0&&b<=a&&v>=0&&v<=i&&(w[v*(a+1)+b]=Ih(w[v*(a+1)+b],p))}return u.forEach((A,f)=>{let c=l.length/3,m=0;for(let d of A)d<1/0&&(m=Lv(m,d));if(m)for(let d=0;d<=i;d++)for(let g=0;g<=a;g++){let p=A[d*(a+1)+g],w=.06+(o-.06)*d/i;if(l.push(t+(n-t)*g/a,(p<1/0?p:m-.25)-bh*w-zv,ri+(f?w:-w)),g&&d){let b=c+d*(a+1)+g;h.push(b,b-1,b-a-1,b-1,b-a-2,b-a-1)}}}),{pos:l,index:h}}function Sh(e,t,n){let o=new tt().copy(n.matrixWorld).invert(),a=[];e.traverse(u=>{let A=u.material?.name,f=u.isMesh&&u.geometry.attributes.position;f&&(A===t.materials.roofPaint1||A===t.materials.roofPaint2)&&(f.array||f.data?.array)&&(u.updateWorldMatrix(!0,!1),a.push([f,o.clone().multiply(u.matrixWorld)]))});let{pos:i,index:s}=Fv(a);if(!s.length)return null;let l=new ot;l.setAttribute("position",new De(i,3)),l.setAttribute("normal",new De(i.map((u,A)=>A%3===1?1:0),3)),l.setIndex(s);let h=new Ie(l,new ft({color:3809557,side:ct}));return h.name="The boards under the tiles",h.userData.houseWarp=h.userData.keepPainted=!0,n.add(h),h}var I0=128,kh=2400,Mh=2;function Hv(e,t=kh){let n=e.geometry,o=n?.attributes.position,a=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(a)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var Nv=new tt;function Qh(e,t,n,o=e.geometry.attributes.position,a=null){let i=(a?Nv.multiplyMatrices(a,e.matrixWorld):e.matrixWorld).elements,s=t?t.length:o.count,l=o.isInterleavedBufferAttribute?o.data.array:o.array,h=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,u=o.offset||0,A=o.normalized?l instanceof Int16Array?1/32767:l instanceof Uint16Array?1/65535:l instanceof Int8Array?1/127:1/255:1,f=[];for(let c=0;c<s;c+=I0*3){let m=new pt,{min:d,max:g}=m;for(let p=c,w=Math.min(s,c+I0*3);p<w;p++){let b=(t?t[p]:p)*h+u,v=l[b]*A,E=l[b+1]*A,B=l[b+2]*A,r=i[0]*v+i[4]*E+i[8]*B+i[12],x=i[1]*v+i[5]*E+i[9]*B+i[13],y=i[2]*v+i[6]*E+i[10]*B+i[14];r<d.x&&(d.x=r),r>g.x&&(g.x=r),x<d.y&&(d.y=x),x>g.y&&(g.y=x),y<d.z&&(d.z=y),y>g.z&&(g.z=y)}f.push(m.expandByScalar(n))}return f}function Th(){let e=[],t=new WeakSet,n=[],o={};function a(u,A=.02,f=!1){if(t.has(u)||!Hv(u,f?1:kh))return null;t.add(u),u.updateWorldMatrix(!0,!1);let c=u.geometry,m=new Map,d=u.matrixWorld.clone(),g=f?.isMatrix4?n.find(w=>w.equals(f))||n[n.push(f.clone())-1]:null;for(let w of new Set([c.index,u.userData.lod?.near,u.userData.lod?.far,...(u.userData.lod?.fine||[]).map(b=>b.index)])){if(w===void 0||w&&!w.array)continue;let b=Qh(u,w?w.array:null,A,void 0,g),v=new pt;for(let E of b)v.union(E),g&&(E.room=!0,E.slack=Math.max(0,A-.02));m.set(w||o,{boxes:b,all:v,bytes:w?w.array.BYTES_PER_ELEMENT:1,count:w?w.count:c.attributes.position.count})}let p={mesh:u,g:c,at:d,levels:m,runs:[],stray:A,indoors:!!f,frame:g,house:!!u.userData.houseWarp,own:u.onBeforeRender!==Ta.prototype.onBeforeRender&&!u.userData.early,most:Math.max(...[...m.values()].map(w=>w.boxes.length))};return e.push(p),p}function i(u,A=null){let f=e.find(g=>g.mesh===u),c=u.userData.lod,m=u.geometry.attributes.position;if(!f||!c||!f.at.equals(u.matrixWorld))return;let d=A?{array:A,itemSize:3,count:A.length/3}:m;if(d.isInterleavedBufferAttribute?d.data.array:d.array){for(let g of[c.near,c.far,...(c.fine||[]).map(p=>p.index)])if(g?.array&&!f.levels.has(g)){let p=Qh(u,g.array,f.stray,d,f.frame),w=new pt;for(let b of p)w.union(b),f.frame&&(b.room=!0,b.slack=Math.max(0,f.stray-.02));f.levels.set(g,{boxes:p,all:w,bytes:g.array.BYTES_PER_ELEMENT,count:g.count}),p.length>f.most&&(f.most=p.length,f.runs.length=0)}}}function s(u,A,{whole:f,ranges:c,boxes:m,levels:d},g){let p=e.find(v=>v.mesh===u);if(!p||!p.frame||p.own||!p.levels.has(u.geometry.index))return!1;let w=[],b=new pt;for(let v=0;v<m.length;v+=6){let E=new pt;E.min.fromArray(m,v),E.max.fromArray(m,v+3),E.expandByScalar(p.stray),E.room=!0,E.slack=Math.max(0,p.stray-.02),w.push(E),b.union(E)}return p.levels.set(A,{boxes:w,all:b,bytes:A.array.BYTES_PER_ELEMENT,count:f,ranges:c,levels:d,errors:g}),w.length>p.most&&(p.most=w.length,p.runs.length=0),u.geometry.setIndex(A),u.geometry.setDrawRange(0,f),!0}let l={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function h(u,A,f,c,m=null){let{mesh:d,g,at:p}=u,w=d.geometry===g?u.levels.get(g.index||o):null;if(!w||!d.frustumCulled||!p.equals(d.matrixWorld))return null;let{boxes:b,bytes:v,count:E}=w,B=u.runs[A]||={starts:new Int32Array(u.most),counts:new Int32Array(u.most),count:0,drawn:0};if(B.count=B.drawn=0,!f.intersectsBox(w.all))return B;if(u.own)return b.some(T=>f.intersectsBox(T)&&!(c&&c.hides(T)))?null:l;if(w.ranges){let{ranges:T,levels:M,errors:k}=w,C=0,R=-1;for(let _=0;_<b.length;_++){let L=b[_];if(!f.intersectsBox(L)||c&&c.hides(L))continue;let H=0;if(m){let G=Math.max(L.min.x-m.x,0,m.x-L.max.x),W=Math.max(L.min.y-m.y,0,m.y-L.max.y),F=Math.max(L.min.z-m.z,0,m.z-L.max.z),N=Math.sqrt(G*G+W*W+F*F)*m.grain;for(;H<k.length&&k[H]<=N;)H++}let D=T[(_*M+H)*2],z=T[(_*M+H)*2+1];z&&(D===R?B.counts[C-1]+=z:(B.starts[C]=D*v,B.counts[C++]=z),R=D+z,B.drawn+=z)}return B.count=C,B}let r=Math.max(0,g.drawRange.start),x=Math.min(E,r+g.drawRange.count),y=I0*3,I=0,S=-Mh-2,Q=0;for(let T=Math.floor(r/y),M=Math.min(b.length,Math.ceil(x/y));T<M;T++){if(!f.intersectsBox(b[T])||c&&c.hides(b[T]))continue;let k=Math.max(r,T*y),C=Math.min(x,(T+1)*y);I&&T-S<=Mh+1?B.counts[I-1]+=C-Q:(B.starts[I]=k*v,B.counts[I++]=C-k),S=T,Q=C}B.count=I;for(let T=0;T<I;T++)B.drawn+=B.counts[T];return B}return{add:a,has:u=>e.some(A=>A.mesh===u),levelsOf:i,graded:s,pass:h,bodies:e}}var Rh={"Kitchen wildflowers":.6,path_shale:.3,"East bank":.05,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function zc(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(Rh[e.name])return Rh[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.32:n===t.materials.pier||n==="WEB_island_mat"?.15:0}var Pv=(e,t,n)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)+2*n;function Dh(e,t,n){let o=new e.Vector3,a=new e.Vector3,i=new Map,s=n.onBeforeRender;n.onBeforeRender=function(u,A,f,c){s.call(this,u,A,f,c),o.setFromMatrixPosition(f.matrixWorld),i.clear()};let l=u=>{let A=i.get(u);if(A===void 0){let f=u.boundingSphere||u.geometry.boundingSphere;A=f?Pv(o,a.copy(f.center).applyMatrix4(u.matrixWorld),f.radius*u.matrixWorld.getMaxScaleOnAxis()):1/0,i.set(u,A)}return A},h=(u,A)=>{if(u.groupOrder!==A.groupOrder)return u.groupOrder-A.groupOrder;if(u.renderOrder!==A.renderOrder)return u.renderOrder-A.renderOrder;let f=l(u.object),c=l(A.object);return f===c?u.material.id-A.material.id||u.id-A.id:f<c?-1:1};return t.setOpaqueSort(h),h}var{abs:_c,atan2:Lc,ceil:zh,cos:C0,floor:ai,max:ps,min:Gv,PI:S0,sin:M0,sqrt:_h}=Math,Fc=(e,t)=>_h(e*e+t*t),Go=300,Dr=.5,Wv=84,si=zh(Wv/Dr),Uv=.06,Ov=.1,Q0=.06;function Lh(e,t=.02){let{N:n,x0:o,z0:a,cw:i,ch:s,h:l}=e,h=new Float32Array(Go*si),u=new Float32Array(Go),A=NaN,f=0,c=0,m=0,d=2*S0/Go,g=0,p=!0,w=(E,B)=>{let r=ai((E-o)/i-.5),x=ai((B-a)/s-.5);if(r<0||x<0||r>=n-1||x>=n-1)return-9;let y=x*n+r;return Gv(l[y],l[y+1],l[y+n],l[y+n+1])};function b(E){if(!(E.y<t-.2))return!1;if(_c(E.x-A)+_c(E.y-f)+_c(E.z-c)<Q0)return!0;A=E.x,f=E.y,c=E.z;let B=o+n*i,r=a+n*s;if(g=ai(Fc(ps(o-A,0,A-B),ps(a-c,0,c-r))/Dr)*Dr,p=g<4,m=-S0,d=2*S0/Go,!p){let x=Lc((a+r)/2-c,(o+B)/2-A),y=C0(x),I=M0(x),S=0;for(let Q of[o-A,B-A])for(let T of[a-c,r-c])S=ps(S,_c(Lc(y*T-I*Q,y*Q+I*T)));m=x-S,d=2*S/(Go-1)}for(let x=0;x<Go;x++){let y=C0(m+x*d),I=M0(m+x*d),S=-1/0,Q=!0;u[x]=0;for(let T=0,M=x*si;T<si;T++,M++){let k=w(A+y*(g+(T+.5)*Dr),c+I*(g+(T+.5)*Dr));k<t+Uv?(S=-1/0,Q=!1):(S=ps(S,(k-Ov-f)/(g+(T+1)*Dr)),Q&&p&&(u[x]=g+(T+1)*Dr)),h[M]=S}}return!0}function v({min:E,max:B}){let r=ps(E.x-A,0,A-B.x),x=ps(E.z-c,0,c-B.z),y=Fc(r,x)-Q0,I=ai((y-g)/Dr)-2;if(I<0||I>=si)return!1;let S=(E.x+B.x)/2-A,Q=(E.z+B.z)/2-c,T=Lc(Q,S),M=Fc(B.x-E.x,B.z-E.z)/2,k=Fc(S,Q);if(k<2*M)return!1;let C=M/_h(k*k-M*M),R=k+M,_=(B.y-f+Q0)/y,L=p?T-m:Lc(M0(T-m-d*Go/2),C0(T-m-d*Go/2))+d*Go/2,H=ai((L-C)/d)-1,D=zh((L+C)/d)+1;if(!p&&(H<0||D>=Go))return!1;for(let z=H;z<=D;z++){let G=(z%Go+Go)%Go;if(!(h[G*si+I]>_)||u[G]&&R>u[G]-1)return!1}return!0}return{from:b,hides:v}}var Fh=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],qv=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],Vv=[7,4,9,9,4,11,4,0,11,11,0,13],Hc=[Fh,qv,Vv];function Hh(e,t){let n=0,o=e.length*16;for(;n<o;){let a=n+o>>1;e[a>>4]>t?o=a:n=a+1}return n*3}function Nh(e,t,n){let o=e.index.array,a=o.length/48;if(!a||a>65536||!Number.isInteger(a))return null;let i=new Uint32Array(a),s=new Float32Array(a);for(let c=0;c<a;c++){let m=c*48,d=o[m];for(let p=1;p<48;p++)if(o[m+p]!==d+Fh[p])return null;let g=Math.min(4095,Math.max(0,t(d)*4096|0));i[c]=g<<16|c}i.sort();for(let c=0;c<a;c++)s[c]=t(o[(i[c]&65535)*48]);let l=Hh(s,n),h=l/48,u=[],A=0;for(let c of Hc)u.push(A),A+=h*c.length;let f=new o.constructor(A);for(let c=0;c<h;c++){let m=o[(i[c]&65535)*48];Hc.forEach((d,g)=>{for(let p=0;p<d.length;p++)f[u[g]+c*d.length+p]=m+d[p]})}return e.setIndex(new e.index.constructor(f,1)),{split:l,seeds:s,at:u}}function R0(e,{split:t,seeds:n,at:o},a,i,s){let l=Hh(n,a)/48,h=s?2:Math.min(2,Math.floor(i)),u=Hc[h].length,A=h<2&&l*48===t?Math.floor(l*(i-h)):0;e.setDrawRange(o[h]+A*u,(l-A)*u+(A?A*Hc[h+1].length:0))}function Ph(e,t){let n=e.index.array,o=n.length/3,a=new Float32Array(o);for(let A=0;A<o;A++)a[A]=t(n[A*3]);let i=4096,s=new Uint32Array(i+1),l=A=>Math.min(i-1,Math.max(0,A*i|0));for(let A=0;A<o;A++)s[l(a[A])+1]++;for(let A=0;A<i;A++)s[A+1]+=s[A];let h=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),u=new Float32Array(o);for(let A=0;A<o;A++){let f=s[l(a[A])]++;h[f*3]=n[A*3],h[f*3+1]=n[A*3+1],h[f*3+2]=n[A*3+2],u[f]=a[A]}return e.setIndex(new Ne(h,1)),u}var Gh=(e,t)=>{let n=0,o=e.length;for(;n<o;){let a=n+o>>1;e[a]>t?o=a:n=a+1}return n*3},gs=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function Wh({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:a=null}){let i={uLeafKeep:{value:e},uLeafScale:{value:n}},s=null,l=null,h=e,u=n,A=null,f=0;function c(g,p,w=!1){let b=g.geometry.index.count;if(A=w?Nh(g.geometry,p,e):null,l=A?null:Ph(g.geometry,p),s=g,m(h,u),A){let v=null,E=g.geometry;g.onBeforeShadow=()=>{v={...E.drawRange},R0(E,A,h,1,!0)},g.onAfterShadow=()=>{v&&E.setDrawRange(v.start,v.count),v=null}}console.info(`leaf cards: ${b/3} triangles sorted by seed; the main pass draws ${(g.geometry.drawRange.count/b*100).toFixed(0)} %`)}function m(g,p,w=!1){i.uLeafKeep.value=g,i.uLeafScale.value=p,A?R0(s.geometry,A,g,f,w):s&&s.geometry.setDrawRange(0,Gh(l,g))}function d(g,p=0){if(f=a?gs(10,17,g)+gs(18,30,g):gs(Math.max(10,.017*p),Math.max(18,.034*p),g)+gs(Math.max(28,.049*p),Math.max(52,.096*p),g),a){let w=gs(a.from,a.to,g);h=e+(a.keep-e)*w,u=Math.min(Math.sqrt(.76/h),n)}return h}return{uniforms:i,attach:c,update:d,main:()=>m(h,u),mirror:()=>m(Math.min(t,h*(t/e)),a?u:o,!0),keep:e}}function Uh({near:e=1,far:t=.3,from:n=40,to:o=90}){let a=[];function i(l,h){let u=Ph(l.geometry,h);l.geometry.computeBoundingSphere(),a.push({o:l,seeds:u})}function s(l){for(let{o:h,seeds:u}of a){let A=h.geometry.boundingSphere.center.clone().applyMatrix4(h.matrixWorld),f=Math.hypot(l.position.x-A.x,l.position.z-A.z)-h.geometry.boundingSphere.radius*h.getWorldScale(new j).x;h.geometry.setDrawRange(0,Gh(u,e+(t-e)*gs(n,o,f)))}}return{attach:i,update:s}}var Oh=!1;function cr(e){Oh||(Oh=!0,ro({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function qh(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function Vh(e){addEventListener("error",()=>{qh()&&cr("The island could not load.")}),addEventListener("unhandledrejection",()=>{qh()&&cr("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),cr("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function Kh(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}var Lt={uniform:{value:new j(0,0,-1)},reach:5.4,step:.6,on:!0,sync:!1,whole:!1},Kv=Lt.step.toFixed(2),Yv=10,k0=8,Zo=36,dn=12,jv=e=>e!==0&&(e&1)===0,Jh=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,Xh=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function $h(e,t,n,o,a,i){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let s=o+Math.min(e.getY(t),e.getY(t+1))*i.y-a;if(!(s>.05&&s<.8))return 0;for(let l=t;l<t+2;l++)e.setY(l,e.getY(l)-(s+.02)/i.y);return s}function Zh(e,t,n){let o=a=>Math.max(-32767,Math.min(32767,Math.round(a)));for(let a=0;a<t.length;a++){let i=3*(t[a]+n[a]-2),s=i+3,l=i-6,h=i-3,u=0,A=0;for(let c=0;c<3;c++){let m=e[i+c]+e[s+c]-e[l+c]-e[h+c],d=e[s+c]-e[i+c];u+=m*m/4,A+=d*d}let f=Math.min(.8,.9*Math.sqrt(A)/Math.max(1,Math.sqrt(u)));for(let c=0;c<3;c++){let m=(e[i+c]+e[s+c])/2,d=m+f*(m-(e[l+c]+e[h+c])/2),g=.03*(e[s+c]-e[i+c]);e[i+c]=o(d-g),e[s+c]=o(d+g)}}}function Jv(e,t,n,o){let a=n.length/4,i=0,s=f=>{for(let c=0;c<a;)jv(n[c*4+3])?((e[(c+6)*3+1]||e[(c+7)*3+1])&&f(c),c+=k0):c++};s(()=>i++);let l=new Int16Array(i*Zo),h=new Uint8Array(i*dn),u=new Float32Array(i),A=0;return s(f=>{let c=A*Zo,m=A*dn;for(let d=f;d<f+k0;d++)l[c++]=e[d*3],l[c++]=e[d*3+1],l[c++]=e[d*3+2],l[c++]=d-f&1?d-f===1?o[f]-32768:0:Math.round(t[d*4+3]*32767/255);for(let d=0;d<4;d++)l[c++]=n[f*4+d];for(let d=f;d<f+k0;d+=2)for(let g=0;g<3;g++)h[m++]=t[d*4+g]+t[d*4+4+g]+1>>1;u[A++]=o[f]/65535}),{count:i,shape:l,tint:h,own:u}}var em="swA swB swC swD swE swF swG swH".split(" "),tm=`
  uniform vec3 uSward;
  #ifdef SWARD
  uniform vec3 uRootC, uRootH; attribute vec4 _root3q;
  attribute vec4 ${em.join(", ")}, swT0, swT1, swT2;
  vec3 swPos, swTint; vec4 _height4; float _phase;
  #define position swPos


  void swardPoint() {
    float t = float(gl_VertexID >> 1) / float(SWARD), u = 1. - t, at = 3. * t, off = distance(cameraPosition.xz, uRootC.xz + uRootH.xz * _root3q.xz), far = sqrt(max(uSward.z, .01)) - ${Kv}, away = smoothstep(.66 * far, far, off);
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
`,om=`
  #ifdef BLADE_NEAR
  { vec2 off = _root - uSward.xy; bool here = dot(off, off) < uSward.z && mod(floor(_root3q.w * 32767. + .5), 2.) < .5 && uMirror < .5;
    #ifdef SWARD
    here = !here;
    #endif
    if (here) transformed.xyz = vec3(0., -1.0e4, 0.); }
  #endif
`;function Xv(e,t,n,o){let a=c=>{let m=Math.sin(n*917.3+c*78.2)*43758.5;return m-Math.floor(m)},i=1.5*(a(1)-.5),s=Math.cos(i)*(.78+.18*a(2)),l=Math.sin(i)*(.78+.18*a(2)),h=6.2832*a(3),u=.08+.11*a(4),A=.74+.24*a(5);for(let c=t;c<t+32;c+=4){let m=e[c],d=e[c+2];e[c]=s*m+l*d,e[c+1]*=A,e[c+2]=s*d-l*m}e[t+15]=32767;let f=(c,m)=>{e[t+c]=Math.max(-32767,Math.min(32767,e[t+c]+m/o[c-32]))};f(32,u*Math.cos(h)),f(33,-.012),f(34,u*Math.sin(h))}function $v(e,t,n){let o=.8+.09*(n*13.7%1);for(let a=t;a<t+dn;a++)e[a]=Math.round(e[a]*(a%3===(t+2)%3?Math.min(1,o+.07):o))}var Yh=3,hn=12,Wo=1.2,Zv=.9,ex=(e,t)=>e*e+t*t<Wo*Wo?0:1+Math.min(hn-1,Math.floor((Math.atan2(t,e)/Math.PI+1)*hn/2)),lr=[2,3],tx=e=>e<lr[0]?0:e<lr[1]?1:2,jh=(e,t)=>e<0?0:e===0?Wo:e>lr.length?t:lr[e-1],ox=(e,t,n=Wo)=>[e,e+1].flatMap(o=>{let a=(o*2/hn-1)*Math.PI;return[n*Math.cos(Math.PI/hn),t/Math.cos(Math.PI/hn)].map(i=>[i*Math.cos(a),i*Math.sin(a)])}),nx=[[-Wo,-Wo],[-Wo,Wo],[Wo,-Wo],[Wo,Wo]];function rx(e,t,n,o,a,i,s,l=Wo){let h=t<0?nx:ox(t,a,l);return e.every(({normal:u,constant:A})=>h.some(([f,c])=>u.x*(n+f)+u.z*(o+c)+Math.max(u.y*i,u.y*s)+A>-Zv))}function nm(e,t,{pairs:n=10,reach:o=Lt.reach,thick:a=!1,sync:i=!1}={}){Lt.reach=o,Lt.sync=i;let s=e.getContext(),l=new tt,h=new po,u=new Map,A=new Fe(1e6,1e6),f=null,c=null,m=0,d=[],g=[],p=[],w,b,v=!0,E=0,B=0,r=[];function x(M){let k=[],C=new Ne(new Float32Array(n*6),3);m=M;for(let _=2;_<n*2;_+=2)k.push(_-2,_-1,_,_-1,_+1,_);w=new Ql(new Int16Array(M*Zo),Zo),b=new Ql(new Uint8Array(M*dn),dn);for(let _ of[w,b])_.setUsage(Si);let R=new mA(k,1);return Array.from({length:hn+1},()=>Array.from({length:lr.length+1},()=>{let _=new RA;return _.setIndex(R),_.setAttribute("position",C),_.boundingSphere=new Ut,y(_,0,0),_}))}function y(M,k,C){let R=k*Zo,_=k*dn;M.instanceCount=C,M.userData.from=k,M.userData.filled=B,em.forEach((L,H)=>M.setAttribute(L,new qn(w,4,R+H*4,!0))),M.setAttribute("_root3q",new qn(w,4,R+32,!0));for(let L=0;L<3;L++)M.setAttribute("swT"+L,new qn(b,4,_+L*4,!0))}function I(M){return c||(c=M.clone(),c.onBeforeCompile=M.onBeforeCompile,Object.hasOwn(M,"customProgramCacheKey")&&(c.customProgramCacheKey=M.customProgramCacheKey),c.defines={...M.defines,SWARD:n-1},c.name=(M.name||"blade")+" sward",c)}function S(M){let k=M.mesh.geometry,C=k.attributes,R=C.position.count,_=[C.position,C.color,C._root3q,C._phase].map(W=>e.isolaAttributes.get(W)?.buffer);if(_.some(W=>!W))return null;let L=[R*6,R*4,R*8,R*2],H=L.reduce((W,F)=>W+F),D=s.createBuffer(),z=0;s.bindBuffer(s.COPY_WRITE_BUFFER,D),s.bufferData(s.COPY_WRITE_BUFFER,H,s.STREAM_READ),_.forEach((W,F)=>{s.bindBuffer(s.COPY_READ_BUFFER,W),s.copyBufferSubData(s.COPY_READ_BUFFER,s.COPY_WRITE_BUFFER,0,z,L[F]),z+=L[F]}),s.bindBuffer(s.COPY_READ_BUFFER,null),s.bindBuffer(s.COPY_WRITE_BUFFER,null);let G=Lt.sync?null:s.fenceSync(s.SYNC_GPU_COMMANDS_COMPLETE,0);return s.flush(),{buffer:D,wait:G,n:R,total:H,seen:E,blades:null}}function Q(M){if(M.blades)return!0;if(M.wait){let R=s.clientWaitSync(M.wait,0,0);if(R!==s.ALREADY_SIGNALED&&R!==s.CONDITION_SATISFIED)return!1;s.deleteSync(M.wait)}let k=new ArrayBuffer(M.total),C=M.n;return s.bindBuffer(s.COPY_READ_BUFFER,M.buffer),s.getBufferSubData(s.COPY_READ_BUFFER,0,new Uint8Array(k)),s.bindBuffer(s.COPY_READ_BUFFER,null),s.deleteBuffer(M.buffer),M.buffer=M.wait=null,M.blades=Jv(new Int16Array(k,0,C*3),new Uint8Array(k,C*6,C*4),new Int16Array(k,C*10,C*4),new Uint16Array(k,C*18,C)),v=!0,!0}function T(M,k,C){let R=t.c.value,_=t.h.value,L=[_.x/32767,_.y/32767,_.z/32767],H=Lt.reach*Lt.reach,D=Math.ceil(Lt.reach*3),z=Array.from({length:(hn+1)*D},()=>[]),G=0,W=0;if(C.forEach(({blades:N},P)=>{for(let U=0;U<N.count;U++){let q=U*Zo+32,V=R.x+L[0]*N.shape[q]-M,O=R.z+L[2]*N.shape[q+2]-k,Y=V*V+O*O;if(Y>=H)continue;let te=Math.sqrt(Y);N.own[U]<=Math.max(Ni(Math.max(0,te-1)),Ni(te),Ni(te+1))+1e-4&&(z[ex(V,O)*D+Math.floor(te*3)].push(P*65536+U),G+=a?2:1)}}),G>m){for(let N of r.flat())N.dispose();r=x(Math.ceil(G*1.35)),f.children.forEach((N,P)=>{N.geometry=r[P][0]})}let F=lr.length+1;B++,p=Array((hn+1)*F+1).fill(0),d=Array((hn+1)*F).fill(1e9),g=Array((hn+1)*F).fill(-1e9);for(let N=0;N<z.length;N++){let P=N%D,U=Math.floor(N/D)*F+tx((P+.5)/3);(P===0||P===lr[0]*3||P===lr[1]*3)&&(p[U]=W);for(let q of z[N]){let V=C[q>>>16].blades,O=q&65535,Y=R.y+L[1]*V.shape[O*Zo+33];Y<d[U]&&(d[U]=Y),Y>g[U]&&(g[U]=Y);for(let te=0;te<=+a;te++)w.array.set(V.shape.subarray(O*Zo,(O+1)*Zo),W*Zo),b.array.set(V.tint.subarray(O*dn,(O+1)*dn),W*dn),te&&(Xv(w.array,W*Zo,V.own[O],L),$v(b.array,W*dn,V.own[O])),W++}}for(let[N,P]of[[w,Zo],[b,dn]])N.clearUpdateRanges(),N.addUpdateRange(0,G*P),N.needsUpdate=!0;p[(hn+1)*F]=G,A.set(M,k),v=!1}return{get mesh(){return f},held:u,state:Lt,material:I,update(M){let k=Lt.uniform.value,C=rn[0];if(!C?.near||!C.mesh.parent)return;if(!f){f=new Ot,f.name="near_sward",f.matrixAutoUpdate=!1,f.matrix.copy(C.mesh.matrix),C.mesh.parent.add(f),r=x(1024);for(let[N]of r){let P=new Ie(N,I(C.near));P.name="near_sward",P.renderOrder=-1,P.castShadow=P.frustumCulled=P.matrixAutoUpdate=!1,P.raycast=()=>{},P.layers.set(Yh),f.add(P)}f.updateMatrixWorld(!0)}c.clippingPlanes!==C.near.clippingPlanes&&(c.clippingPlanes=C.near.clippingPlanes,c.clipIntersection=C.near.clipIntersection,c.needsUpdate=!0),E++;let{x:R,y:_,z:L}=M.position,H=Lt.reach+Lt.step,D=[],z=Lt.on,G=!1;if(Lt.on)for(let N of rn){let{min:P,max:U}=N.c,q=Math.max(P[0]-R,0,R-U[0]),V=Math.max(P[1]-_,0,_-U[1]),O=Math.max(P[2]-L,0,L-U[2]);if(q*q+V*V+O*O>H*H)continue;G=!0;let Y=u.get(N);if(!Y){if(Y=S(N),!Y){z=!1;continue}u.set(N,Y)}Y.seen=E,Q(Y)?D.push(Y):z=!1}let W=Math.hypot(R-A.x,L-A.y);if(z&&G&&(v||W>Lt.step)){T(R,L,D);for(let[N,P]of u)u.size>Yv&&P.seen!==E&&P.blades&&u.delete(N)}let F=Lt.on&&G&&Math.hypot(R-A.x,L-A.y)<1.2&&p.at(-1)>0;if(k.set(A.x,A.y,F?Lt.reach*Lt.reach:-1),f.visible=F,F){M.layers.enable(Yh),M.updateMatrixWorld(),h.setFromProjectionMatrix(l.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse));let N=lr.length+1;f.children.forEach((P,U)=>{let q=-1,V=0;for(let ee=0,ae=U*N;ee<N;ee++,ae++)p[ae+1]>p[ae]&&(Lt.whole||rx(h.planes,U-1,A.x,A.y,jh(ee+1,Lt.reach),d[ae]-.05,g[ae],jh(ee,Lt.reach)))&&(q<0&&(q=ee),V=ee);if(P.visible=q>=0,!P.visible)return;let O=r[U][q],Y=p[U*N+q],te=p[U*N+V+1]-Y;(O.userData.from!==Y||O.userData.filled!==B)&&y(O,Y,te),O.instanceCount=te,P.geometry=O})}}}}var ax=2.823529411764706,sx=2,ix=130,T0=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function rm(e,t,n=0,o=65536){let{nb:a,cnt:i,pat:s,root:l,phase:h,pos:u,hf:A,col:f}=e,c=new Uint32Array(a+1),m=new Map,d=new Map;for(let B=0;B<a;B++)c[B+1]=c[B]+i[B];let g=B=>s[B]*16+i[B],p=(B,r)=>(B+512)*1024+r+512,w=B=>[l[B*3]*1,l[B*3+2]*.68];for(let B=0;B<a;B++)if(h[B]<t){let[r,x]=w(B),y=p(Math.floor(r/256),Math.floor(x/256)),I=m.get(y);I||m.set(y,I=[]),I.push(B),I=d.get(g(B)),I||d.set(g(B),I=[]),I.push(B)}let b=new Float32Array(a);for(let B=0;B<a;B++)if(h[B]<t){let r=255;for(let x=c[B];x<c[B+1];x++)r=Math.min(r,A[x*4]);b[B]=r*ax}let v=(B,r,x)=>{let y=l[B*3+1]*.033,I=Math.floor(r/256),S=Math.floor(x/256),Q=0,T=0;for(let M=I-1;M<=I+1;M++)for(let k=S-1;k<=S+1;k++)for(let C of m.get(p(M,k))||[]){if(b[C]>600)continue;let R=l[C*3]*1-r,_=l[C*3+2]*.68-x,L=1/(R*R+_*_+900);Q+=L*(l[C*3+1]*.033-b[C]),T+=L}return T?y-Q/T:0},E=0;for(let B=0;B<a;B++){if(h[B]<t||h[B]>=o)continue;let[r,x]=w(B),y=T0(n+B),I=T0(n+B+1540483477),S=y*6.283185307179586,Q=380+380*I,T=r+Q*Math.cos(S),M=x+Q*Math.sin(S),k=g(B),C=-1,R=1/0,_=Math.floor(T/256),L=Math.floor(M/256),H=v(B,r,x);if(H>ix)continue;for(let P=0;P<=3&&(P-1)*256<R;P++)for(let U=_-P;U<=_+P;U++)for(let q=L-P;q<=L+P;q++)if(Math.max(Math.abs(U-_),Math.abs(q-L))===P)for(let V of m.get(p(U,q))||[]){if(g(V)!==k)continue;let O=Math.hypot(l[V*3]*1-T,l[V*3+2]*.68-M)+sx*Math.abs(b[V]-H);O<R&&(R=O,C=V)}if(C<0){let P=d.get(k);if(!P)continue;C=P[Math.floor(I*P.length)]}let D=(T0(n+B+461845907)-.5)*.9,z=Math.cos(D),G=Math.sin(D),W=c[B]*4,F=c[C]*4,N=i[B]*4;for(let P=0;P<N;P+=4){let U=u[F+P],q=u[F+P+2];u[W+P]=Math.round(z*U+G*q),u[W+P+1]=u[F+P+1],u[W+P+2]=Math.round(z*q-G*U),A[W+P]=A[F+P],f[W+P]=f[F+P],f[W+P+1]=f[F+P+1],f[W+P+2]=f[F+P+2]}E++}return E}var L0="ISOLA_meadow_codec",cx=843271497,z0=11,Nc=1<<z0,am=1<<23,Pc=64,_0=Pc+88,lx=0,fx=1,Ax=11,ux=12,dx=13,hx=14,mx=24,lm=32,fm=lm+128,Am=fm+64,um=Am+48,sm=um+8;var im=e=>e>>>1^-(e&1),px=255/720,dm=8192,F0=32768,gx=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function Gc(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function Uc(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function Wc(e,t,n,o,a){let i=Uc(e,t,n,a),s=n-.5-i*o,l=n+.5-i*o,h=s>e[t]?s:e[t],u=l<e[t+1]?l:e[t+1];return h<u?(e[t]=h,e[t+1]=u,!0):(e[t]=s,e[t+1]=l,!1)}var vx=(e,t)=>e>>t&1&&e>>t+1===0;function D0(e,t,n,o,a,i,s){let l=new Float64Array(2),h=!1;for(let u=0;u<n;u++){if(vx(s,u))continue;if(!h){Gc(l,0,e[(t+u)*4+o]),h=!0;continue}let A=e[(t+u)*4+o],f=Uc(l,0,A,i),c=Math.round(f*a+l[0]),m=Math.round(f*a+l[1]);if(A!==c&&(A!==m||m===c)||!Wc(l,0,A,a,i))return 0}return 1}function xx(e,t,n){let o=255;for(let i=0;i<n;i++)e[(t+i)*4]<o&&(o=e[(t+i)*4]);let a=0;for(let i=0;i<n;i++)e[(t+i)*4]===o&&(a|=1<<i);return a}function yx(e,t,n,o){let{nb:a,cnt:i,pat:s,root:l}=n,h=0,u=0,A=0;for(let c=0;c<a;c++){let m=i[c]=e.res(lx,8,i[c]);s[c]=e.res(fx+(m<9?m:9),0,s[c]),h=l[c*3]=e.res(Ax,h,l[c*3]),u=l[c*3+1]=e.res(ux,u,l[c*3+1]),A=l[c*3+2]=e.res(dx,A,l[c*3+2])}let f=new Uint32Array(a+1);for(let c=0;c<a;c++)f[c+1]=f[c]+i[c];cm(e,n,o,f,!0),t&&cm(t,n,o,f,!1)}function cm(e,t,n,o,a){let{nb:i,cnt:s,pat:l,phase:h,pos:u,hf:A,col:f}=t,c=e.enc,m=n.w,d=n.cw,g=n.cs,p=[n.step[0],n.step[2],n.step[1]],w=p.map(S=>1/S),b=new Float64Array(24),v=new Float64Array(32),E=new Float64Array(6),B=new Float64Array(3),r=[];for(let S of Object.keys(m)){let Q=new Float64Array(256);m[S].forEach((T,M)=>{T&&T.forEach((k,C)=>k.forEach((R,_)=>{Q[(M*4+C)*8+_]=R}))}),r[S]=Q}let x=128,y=128,I=128;for(let S=0;S<i;S++){if(h[S]<dm!==a)continue;let Q=o[S],T=s[S],M=l[S],k=M===0&&T===8?0:1,C=r[M],R=d[M],_=e.res(hx+(T<9?T:9),3,c?xx(A,Q,T):0),L=e.res(mx+k,5,c?D0(u,Q,T,0,p[0],w[0],_)|D0(u,Q,T,1,p[1],w[1],_)<<1|D0(u,Q,T,2,p[2],w[2],_)<<2:0),H=0,D=0,z=0,G=!1;for(let N=0;N<T;N++){let P=(Q+N)*4,U=_>>N&1,q=U&&_>>N+1===0,V=lm+(k*8+(N<7?N:7))*8;if(q)u[P]=e.res(V+6,-H,u[P]),u[P+2]=e.res(V+6,-z,u[P+2]),u[P+1]=e.res(V+6,-D,u[P+1]);else{if(N===0)B[0]=0,B[1]=0,B[2]=0;else if(C){let ee=b[0],ae=b[1],oe=b[2],Z=N*32;for(let $=1;$<N;$++){let me=v[$*4],he=v[$*4+1],ue=v[$*4+2],ge=C[Z+$-1],le=C[Z+8+$-1];ee+=ge*me-le*ue,oe+=ge*ue+le*me,ae+=C[Z+16+$-1]*he+C[Z+24+$-1]*v[$*4+3]}B[0]=ee,B[1]=ae,B[2]=oe}else B[0]=b[(N-1)*3],B[1]=b[(N-1)*3+1],B[2]=b[(N-1)*3+2];for(let ee=0;ee<3;ee++){let ae=P+ee;if(G&&L>>ee&1){let oe=p[ee],Z=e.res(V+3+ee,Uc(E,ee*2,B[ee],w[ee]),c?Uc(E,ee*2,u[ae],w[ee]):0),$=Z*oe+E[ee*2],me=Z*oe+E[ee*2+1],he=Math.round($),ue=Math.round(me);if(he===ue)u[ae]=he;else{let ge=(he+.5-$)/(me-$),le=ge<0?0:ge>=1?7:Math.floor(ge*8);u[ae]=he+e.res(um+le,0,u[ae]-he)}}else u[ae]=e.res(V+ee,Math.round(B[ee]),u[ae])}}let O=u[P],Y=u[P+1],te=u[P+2];if(b[N*3]=O,b[N*3+1]=Y,b[N*3+2]=te,N){let ee=O-b[0],ae=te-b[2];v[N*4]=ee,v[N*4+1]=Y-b[1],v[N*4+2]=ae,v[N*4+3]=Math.sqrt(ee*ee+ae*ae)}U&&(H+=O,D+=Y,z+=te),!q&&(G?(L&1&&Wc(E,0,O,p[0],w[0]),L&2&&Wc(E,2,Y,p[1],w[1]),L&4&&Wc(E,4,te,p[2],w[2])):(Gc(E,0,O),Gc(E,2,Y),Gc(E,4,te),G=!0))}let W=-1;for(let N=0;N<T;N++){let P=(Q+N)*4,U=_>>N&1,q=fm+(k*8+(N<7?N:7))*4,V;if(U&&W>=0)V=e.res(q,W,A[P]);else{let O=-1,Y=-1;for(let ee=N-1;ee>=0;ee--){let ae=A[(Q+ee)*4];if(ae>0&&ae<255){O=ee;break}Y<0&&(Y=ee)}let te=O>=0?1:2;if(O<0&&(O=Y),O>=0){let ee=Math.round(A[(Q+O)*4]+px*(b[N*3+1]-b[O*3+1]));ee=ee<0?0:ee>255?255:ee,V=e.res(q+te,ee,A[P])}else V=e.res(q+3,0,A[P])}A[P]=V,U&&W<0&&(W=V)}let F=Q*4;for(let N=0;N<T;N++){let P=(Q+N)*4,U=k*8+(N<7?N:7),q=Am+U*3,V=R&&R[N],O,Y,te;if(N===0)O=y,Y=x,te=I;else if(V){let me=f[F],he=f[F+1],ue=f[F+2],ge=V[0],le=V[1],Me=V[2];Y=me+ge[N-1],O=he+le[N-1],te=ue+Me[N-1];for(let ze=1;ze<N;ze++){let ke=F+ze*4;Y+=ge[ze-1]*(f[ke]-me),O+=le[ze-1]*(f[ke+1]-he),te+=Me[ze-1]*(f[ke+2]-ue)}}else Y=f[P-4],O=f[P-3],te=f[P-2];let ee=e.res(q+1,Math.round(O),f[P+1]),ae=ee-O,oe=g[U],Z=e.res(q,Math.round(Y+oe[0]*ae),f[P]),$=e.res(q+2,Math.round(te+oe[1]*ae),f[P+2]);f[P]=Z,f[P+1]=ee,f[P+2]=$,N===0&&(x=Z,y=ee,I=$)}}}function hm(e){let t=0,n=()=>{let s=0,l=0,h;do h=e[t++],s+=(h&127)*2**l,l+=7;while(h&128);return s},o=new Uint32Array(sm*_0),a=new Uint8Array(sm*Nc),i=n();for(let s=0;s<i;s++){let l=n(),h=n(),u=0,A=0;for(let f=0;f<h;f++){u+=n();let c=n();o[l*_0+u]=c|A<<16,a.fill(u,l*Nc+A,l*Nc+A+c),A+=c}}return{fc:o,lut:a}}var Oc=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,a=o&Nc-1,i=this.lut[t<<z0|a],s=this.fc[t*_0+i];if(o=(s&65535)*(o>>>z0)+a-(s>>>16),o<am){let u=this.buf;do o=(o<<8|u[this.p++])>>>0;while(o<am)}if(this.x=o,i<Pc)return n+im(i);let l=i-Pc,h=l>>2;return n+im(((4|l&3)<<h|this.raw(h))+Pc-4)}};function mm(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==cx)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),a=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return a.body=8+o,a}function wx(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function pm(e,t,n,o,a,i=!1){let s=wx(n.nb,n.nv);for(let l=0;l<n.nb;l++)s.phase[l]=gx(n.b0+l);return yx(new Oc(e,o.rans,o.bits),a?new Oc(e,a.rans,a.bits):null,s,t),i&&!a&&rm(s,dm,n.b0,i===!0?65536:i),Ex(s)}var gm={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function Ex(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),a=new Uint8Array(t*4),i=new Uint8Array(t*4);for(let s=0;s<t;s++)n[s*4]=e.root[s*3],n[s*4+1]=e.root[s*3+1],n[s*4+2]=e.root[s*3+2],o[s*2]=e.phase[s],a[s*4]=e.cnt[s],i[s*4]=e.pat[s];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:a.buffer,pattern:i.buffer}}function H0(e,t,n,o){let a=t instanceof Uint8Array?t:new Uint8Array(t),i=e.body+e.tablesLength+o.a,s={rans:a.subarray(i,i+o.aRans),bits:a.subarray(i+o.aRans,i+o.aRans+o.aBits)},l=null;if(n){let h=n instanceof Uint8Array?n:new Uint8Array(n);l={rans:h.subarray(o.b,o.b+o.bRans),bits:h.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a:s,b:l}}function N0(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}function bx(e){let t={},n=[];for(let[o,[a,i,s]]of Object.entries(gm)){let l=a*i,h=s==="b",u=new Uint8Array((h?e.nb:e.nv)*l);n.push({name:o,dst:u,stride:l,blade:h}),t[o]=u.buffer}return{views:t,put(o,a){let i=e.segments[o];for(let{name:s,dst:l,stride:h,blade:u}of n)l.set(new Uint8Array(a[s]),(u?i.b0:i.v0)*h)}}}var vm=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function Bx(e,t,{workerUrl:n,workers:o=4,twins:a=!1}={}){let i=mm(e),s=i.segments,l=Math.min(s.length,o),h=bx(i),u=async()=>{let f=hm(N0(i,e));for(let[c,m]of s.entries()){await new Promise(p=>setTimeout(p,0));let{a:d,b:g}=H0(i,e,t,m);h.put(c,pm(f,i.params,m,d,g,a))}return{header:i,views:h.views}};if(!n||l<1||typeof Worker>"u")return u();let A=[];try{await new Promise((f,c)=>{let m=0,d=0,g=p=>{if(m>=s.length)return;let w=m++,{a:b,b:v}=H0(i,e,t,s[w]),E={i:w,seg:s[w],params:i.params,twins:a,a:vm(b),b:vm(v)};p.tables||(E.tables=N0(i,e).slice(),p.tables=!0),p.postMessage(E,[E.a.rans.buffer,E.a.bits.buffer,...E.b?[E.b.rans.buffer,E.b.bits.buffer]:[],...E.tables?[E.tables.buffer]:[]])};for(let p=0;p<l;p++){let w=new Worker(n,{type:"module"});w.onmessage=({data:b})=>{if(b.error){c(new Error("meadow worker: "+b.error));return}try{h.put(b.i,b.views)}catch(v){c(v);return}++d===s.length?f():g(w)},w.onerror=b=>c(b.error||new Error("meadow worker: "+(b.message||"failed to start"))),A.push(w),g(w)}})}catch(f){return console.warn("meadow: decoding on the main thread ("+f.message+")"),u()}finally{for(let f of A)f.terminate()}return{header:i,views:h.views}}var qc=class{constructor(t,n){this.name=L0,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[L0];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let a=performance.now();return Bx(o,this.opts.rest,this.opts).then(i=>(this.ms=performance.now()-a,i))})),this.decoded.then(o=>o.views[n.stream])):null}};async function xm(e,t,n,o){let a=new Uint32Array(e.count+1),i=new Uint16Array(e.count),s=0;for(let l=0;l<e.count;l++){l&&!(l&16383)&&await o();let h=e.getX(l);a[l+1]=a[l]+h,i[l]=Math.round(t.getX(l)*65535),(!n||i[l]<32768||i[l]===65535)&&(s+=h)}return{fileStart:a,bph:i,capacity:s}}async function ym(e,t,n,o,a=!1){let i=e.position,s=e.color,l=e._height4;if(Object.keys(e).length!==3||!i?.normalized||!s?.normalized||!l?.normalized||i.itemSize!==3||s.itemSize!==3||l.itemSize!==4||i.data?.stride!==4||s.data?.stride!==4||i.offset||s.offset||l.isInterleavedBufferAttribute||i.count!==s.count||i.count!==l.count||!(i.array instanceof Int16Array&&s.array instanceof Uint8Array&&l.array instanceof Uint8Array))return null;let h=i.array,u=s.array,A=l.array,f=t.length-1,c=t[f],m=a||c===i.count,d=m?h:new Int16Array(3*c),g=m?u:new Uint8Array(4*c);function p(w,b){let v=3*t[w],E=4*t[w];for(let B=w;B<b;B++){let r=4*t[B+1];for(let x=4*n[B];E<r;x+=4)d[v++]=h[x],d[v++]=h[x+1],d[v++]=h[x+2],g[E++]=u[x],g[E++]=u[x+1],g[E++]=u[x+2],g[E++]=A[x]}}for(let w=0;w<f;w+=8192)w&&await o(),p(w,Math.min(w+8192,f));return{position:new Ne(d.subarray(0,3*c),3,!0),paint(w,b,v){let E=new yA(g.subarray(4*b,4*v),4);w.setAttribute("color",new qn(E,3,0,!0)),w.setAttribute("_height4",new qn(E,1,3,!0))}}}var Ix=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:o,msg:a,transfer:i}=this.queue.shift();this.workersResolve[e]=o,this.workers[e].postMessage(a,i)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let o=this._getIdleWorker();o!==-1?(this._initWorker(o),this.workerStatus|=1<<o,this.workersResolve[o]=n,this.workers[o].postMessage(e,t)):this.queue.push({resolve:n,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},Cx=0,wm=2,Sx=1,Em=2,Mx=0,Qx=1,Rx=10,kx=0,Im=9,Cm=15,Sm=16,Mm=22,Qm=37,Rm=43,km=76,Tm=83,Dm=97,zm=100,_m=103,Lm=109,Fm=165,Hm=166,Tx=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},ii=class{constructor(e,t,n,o){this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=o,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,o=0;for(;this._dataView.getUint8(this._offset)!==t&&o<e;)o++,this._offset++;return o<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,o)}},UE=new Uint8Array([0]),vo=[171,75,84,88,32,50,48,187,13,10,26,10];function bm(e){return typeof TextDecoder<"u"?new TextDecoder().decode(e):Buffer.from(e).toString("utf8")}function Dx(e){let t=new Uint8Array(e.buffer,e.byteOffset,vo.length);if(t[0]!==vo[0]||t[1]!==vo[1]||t[2]!==vo[2]||t[3]!==vo[3]||t[4]!==vo[4]||t[5]!==vo[5]||t[6]!==vo[6]||t[7]!==vo[7]||t[8]!==vo[8]||t[9]!==vo[9]||t[10]!==vo[10]||t[11]!==vo[11])throw new Error("Missing KTX 2.0 identifier.");let n=new Tx,o=17*Uint32Array.BYTES_PER_ELEMENT,a=new ii(e,vo.length,o,!0);n.vkFormat=a._nextUint32(),n.typeSize=a._nextUint32(),n.pixelWidth=a._nextUint32(),n.pixelHeight=a._nextUint32(),n.pixelDepth=a._nextUint32(),n.layerCount=a._nextUint32(),n.faceCount=a._nextUint32();let i=a._nextUint32();n.supercompressionScheme=a._nextUint32();let s=a._nextUint32(),l=a._nextUint32(),h=a._nextUint32(),u=a._nextUint32(),A=a._nextUint64(),f=a._nextUint64(),c=new ii(e,vo.length+o,3*i*8,!0);for(let _=0;_<i;_++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+c._nextUint64(),c._nextUint64()),uncompressedByteLength:c._nextUint64()});let m=new ii(e,s,l,!0),d={vendorId:m._skip(4)._nextUint16(),descriptorType:m._nextUint16(),versionNumber:m._nextUint16(),descriptorBlockSize:m._nextUint16(),colorModel:m._nextUint8(),colorPrimaries:m._nextUint8(),transferFunction:m._nextUint8(),flags:m._nextUint8(),texelBlockDimension:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],bytesPlane:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],samples:[]},g=(d.descriptorBlockSize/4-6)/4;for(let _=0;_<g;_++){let L={bitOffset:m._nextUint16(),bitLength:m._nextUint8(),channelType:m._nextUint8(),samplePosition:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&L.channelType?(L.sampleLower=m._nextInt32(),L.sampleUpper=m._nextInt32()):(L.sampleLower=m._nextUint32(),L.sampleUpper=m._nextUint32()),d.samples[_]=L}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(d);let p=new ii(e,h,u,!0);for(;p._offset<u;){let _=p._nextUint32(),L=p._scan(_),H=bm(L),D=p._scan(_-L.byteLength);n.keyValue[H]=H.match(/^ktx/i)?bm(D):D,p._offset%4&&p._skip(4-p._offset%4)}if(f<=0)return n;let w=new ii(e,A,f,!0),b=w._nextUint16(),v=w._nextUint16(),E=w._nextUint32(),B=w._nextUint32(),r=w._nextUint32(),x=w._nextUint32(),y=[];for(let _=0;_<i;_++)y.push({imageFlags:w._nextUint32(),rgbSliceByteOffset:w._nextUint32(),rgbSliceByteLength:w._nextUint32(),alphaSliceByteOffset:w._nextUint32(),alphaSliceByteLength:w._nextUint32()});let I=A+w._offset,S=I+E,Q=S+B,T=Q+r,M=new Uint8Array(e.buffer,e.byteOffset+I,E),k=new Uint8Array(e.buffer,e.byteOffset+S,B),C=new Uint8Array(e.buffer,e.byteOffset+Q,r),R=new Uint8Array(e.buffer,e.byteOffset+T,x);return n.globalData={endpointCount:b,selectorCount:v,imageDescs:y,endpointsData:M,selectorsData:k,tablesData:C,extendedData:R},n}var P0,fr,K0,G0={env:{emscripten_notify_memory_growth:function(e){K0=new Uint8Array(fr.exports.memory.buffer)}}},zx=class{init(){return P0||(P0=typeof fetch<"u"?fetch("data:application/wasm;base64,"+Bm).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,G0)).then(this._init):WebAssembly.instantiate(Buffer.from(Bm,"base64"),G0).then(this._init),P0)}_init(e){fr=e.instance,G0.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!fr)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,o=fr.exports.malloc(n);K0.set(e,o),t=t||Number(fr.exports.ZSTD_findDecompressedSize(o,n));let a=fr.exports.malloc(t),i=fr.exports.ZSTD_decompress(a,t,o,n),s=K0.slice(a,a+i);return fr.exports.free(o),fr.exports.free(a),s}},Bm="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",W0=new WeakMap,U0=0,O0,Aa=class ci extends SA{constructor(t){super(t),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Ix,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return this.workerConfig={astcSupported:await t.hasFeatureAsync("texture-compression-astc"),etc1Supported:await t.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await t.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await t.hasFeatureAsync("texture-compression-bc"),bptcSupported:await t.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await t.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-bc"),bptcSupported:t.hasFeature("texture-compression-bptc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let t=new zi(this.manager);t.setPath(this.transcoderPath),t.setWithCredentials(this.withCredentials);let n=t.loadAsync("basis_transcoder.js"),o=new zi(this.manager);o.setPath(this.transcoderPath),o.setResponseType("arraybuffer"),o.setWithCredentials(this.withCredentials);let a=o.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([n,a]).then(([i,s])=>{let l=ci.BasisWorker.toString(),h=["/* constants */","let _EngineFormat = "+JSON.stringify(ci.EngineFormat),"let _TranscoderFormat = "+JSON.stringify(ci.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(ci.BasisFormat),"/* basis_transcoder.js */",i,"/* worker */",l.substring(l.indexOf("{")+1,l.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([h])),this.transcoderBinary=s,this.workerPool.setWorkerCreator(()=>{let u=new Worker(this.workerSourceURL),A=this.transcoderBinary.slice(0);return u.postMessage({type:"init",config:this.workerConfig,transcoderBinary:A},[A]),u})}),U0>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),U0++}return this.transcoderPending}load(t,n,o,a){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let i=new zi(this.manager);i.setResponseType("arraybuffer"),i.setWithCredentials(this.withCredentials),i.load(t,s=>{if(W0.has(s))return W0.get(s).promise.then(n).catch(a);this._createTexture(s).then(l=>n?n(l):null).catch(a)},o,a)}_createTextureFrom(t,n){let{faces:o,width:a,height:i,format:s,type:l,error:h,dfdFlags:u}=t;if(l==="error")return Promise.reject(h);let A;if(n.faceCount===6)A=new IA(o,s,fo);else{let f=o[0].mipmaps;A=n.layerCount>1?new BA(f,a,i,n.layerCount,s,fo):new Sl(f,a,i,s,fo)}return A.minFilter=o[0].mipmaps.length===1?Wt:Ci,A.magFilter=Wt,A.generateMipmaps=!1,A.needsUpdate=!0,A.colorSpace=Nm(n),A.premultiplyAlpha=!!(u&Sx),A}async _createTexture(t,n={}){let o=Dx(new Uint8Array(t));if(o.vkFormat!==kx)return Lx(o);let a=n,i=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:a},[t])).then(s=>this._createTextureFrom(s.data,o));return W0.set(t,{promise:i}),i}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),U0--,this}};Aa.BasisFormat={ETC1S:0,UASTC_4x4:1};Aa.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16};Aa.EngineFormat={RGBAFormat:To,RGBA_ASTC_4x4_Format:sA,RGBA_BPTC_Format:iA,RGBA_ETC2_EAC_Format:aA,RGBA_PVRTC_4BPPV1_Format:oA,RGBA_S3TC_DXT5_Format:eA,RGB_ETC1_Format:nA,RGB_ETC2_Format:rA,RGB_PVRTC_4BPPV1_Format:tA,RGBA_S3TC_DXT1_Format:Zf};Aa.BasisWorker=function(){let e,t,n,o=_EngineFormat,a=_TranscoderFormat,i=_BasisFormat;self.addEventListener("message",function(d){let g=d.data;switch(g.type){case"init":e=g.config,s(g.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:p,buffers:w,width:b,height:v,hasAlpha:E,format:B,dfdFlags:r}=l(g.buffer);self.postMessage({type:"transcode",id:g.id,faces:p,width:b,height:v,hasAlpha:E,format:B,dfdFlags:r},w)}catch(p){console.error(p),self.postMessage({type:"error",id:g.id,error:p.message})}});break}});function s(d){t=new Promise(g=>{n={wasmBinary:d,onRuntimeInitialized:g},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function l(d){let g=new n.KTX2File(new Uint8Array(d));function p(){g.close(),g.delete()}if(!g.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let w=g.isUASTC()?i.UASTC_4x4:i.ETC1S,b=g.getWidth(),v=g.getHeight(),E=g.getLayers()||1,B=g.getLevels(),r=g.getFaces(),x=g.getHasAlpha(),y=g.getDFDFlags(),{transcoderFormat:I,engineFormat:S}=f(w,b,v,x);if(!b||!v||!B)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!g.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");let Q=[],T=[];for(let M=0;M<r;M++){let k=[];for(let C=0;C<B;C++){let R=[],_,L;for(let D=0;D<E;D++){let z=g.getImageLevelInfo(C,D,M);M===0&&C===0&&D===0&&(z.origWidth%4!==0||z.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),B>1?(_=z.origWidth,L=z.origHeight):(_=z.width,L=z.height);let G=new Uint8Array(g.getImageTranscodedSizeInBytes(C,D,0,I));if(!g.transcodeImage(G,C,D,M,I,0,-1,-1))throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");R.push(G)}let H=m(R);k.push({data:H,width:_,height:L}),T.push(H.buffer)}Q.push({mipmaps:k,width:b,height:v,format:S})}return p(),{faces:Q,buffers:T,width:b,height:v,hasAlpha:x,format:S,dfdFlags:y}}let h=[{if:"astcSupported",basisFormat:[i.UASTC_4x4],transcoderFormat:[a.ASTC_4x4,a.ASTC_4x4],engineFormat:[o.RGBA_ASTC_4x4_Format,o.RGBA_ASTC_4x4_Format],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[i.ETC1S,i.UASTC_4x4],transcoderFormat:[a.BC7_M5,a.BC7_M5],engineFormat:[o.RGBA_BPTC_Format,o.RGBA_BPTC_Format],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[i.ETC1S,i.UASTC_4x4],transcoderFormat:[a.BC1,a.BC3],engineFormat:[o.RGBA_S3TC_DXT1_Format,o.RGBA_S3TC_DXT5_Format],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[i.ETC1S,i.UASTC_4x4],transcoderFormat:[a.ETC1,a.ETC2],engineFormat:[o.RGB_ETC2_Format,o.RGBA_ETC2_EAC_Format],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[i.ETC1S,i.UASTC_4x4],transcoderFormat:[a.ETC1],engineFormat:[o.RGB_ETC1_Format],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[i.ETC1S,i.UASTC_4x4],transcoderFormat:[a.PVRTC1_4_RGB,a.PVRTC1_4_RGBA],engineFormat:[o.RGB_PVRTC_4BPPV1_Format,o.RGBA_PVRTC_4BPPV1_Format],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0}],u=h.sort(function(d,g){return d.priorityETC1S-g.priorityETC1S}),A=h.sort(function(d,g){return d.priorityUASTC-g.priorityUASTC});function f(d,g,p,w){let b,v,E=d===i.ETC1S?u:A;for(let B=0;B<E.length;B++){let r=E[B];if(e[r.if]&&r.basisFormat.includes(d)&&!(w&&r.transcoderFormat.length<2)&&!(r.needsPowerOfTwo&&!(c(g)&&c(p))))return b=r.transcoderFormat[w?1:0],v=r.engineFormat[w?1:0],{transcoderFormat:b,engineFormat:v}}return console.warn("THREE.KTX2Loader: No suitable compressed texture format found. Decoding to RGBA32."),b=a.RGBA32,v=o.RGBAFormat,{transcoderFormat:b,engineFormat:v}}function c(d){return d<=2?!0:(d&d-1)===0&&d!==0}function m(d){if(d.length===1)return d[0];let g=0;for(let b=0;b<d.length;b++){let v=d[b];g+=v.byteLength}let p=new Uint8Array(g),w=0;for(let b=0;b<d.length;b++){let v=d[b];p.set(v,w),w+=v.byteLength}return p}};var _x=new Set([To,vr,ka]),q0={[Lm]:To,[Dm]:To,[Qm]:To,[Rm]:To,[_m]:vr,[Tm]:vr,[Sm]:vr,[Mm]:vr,[zm]:ka,[km]:ka,[Cm]:ka,[Im]:ka,[Hm]:Il,[Fm]:Il},V0={[Lm]:Wr,[Dm]:nn,[Qm]:fo,[Rm]:fo,[_m]:Wr,[Tm]:nn,[Sm]:fo,[Mm]:fo,[zm]:Wr,[km]:nn,[Cm]:fo,[Im]:fo,[Hm]:fo,[Fm]:fo};async function Lx(e){let{vkFormat:t}=e;if(q0[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let n;e.supercompressionScheme===wm&&(O0||(O0=new Promise(async i=>{let s=new zx;await s.init(),i(s)})),n=await O0);let o=[];for(let i=0;i<e.levels.length;i++){let s=Math.max(1,e.pixelWidth>>i),l=Math.max(1,e.pixelHeight>>i),h=e.pixelDepth?Math.max(1,e.pixelDepth>>i):0,u=e.levels[i],A;if(e.supercompressionScheme===Cx)A=u.levelData;else if(e.supercompressionScheme===wm)A=n.decode(u.levelData,u.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let f;V0[t]===Wr?f=new Float32Array(A.buffer,A.byteOffset,A.byteLength/Float32Array.BYTES_PER_ELEMENT):V0[t]===nn?f=new Uint16Array(A.buffer,A.byteOffset,A.byteLength/Uint16Array.BYTES_PER_ELEMENT):f=A,o.push({data:f,width:s,height:l,depth:h})}let a;if(_x.has(q0[t]))a=e.pixelDepth===0?new Ko(o[0].data,e.pixelWidth,e.pixelHeight):new uA(o[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");a=new Sl(o,e.pixelWidth,e.pixelHeight)}return a.mipmaps=o,a.type=V0[t],a.format=q0[t],a.colorSpace=Nm(e),a.needsUpdate=!0,Promise.resolve(a)}function Nm(e){let t=e.dataFormatDescriptor[0];return t.colorPrimaries===Qx?t.transferFunction===Em?mo:cA:t.colorPrimaries===Rx?t.transferFunction===Em?lA:fA:t.colorPrimaries===Mx?xr:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),xr)}var zr=e=>+(e/1048576).toFixed(1),Vc="isola-visit";function Pm(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function Fx(e){let t=new Set,n=0,o={};return e.traverse(a=>{if(!a.isMesh||!a.geometry)return;let i=a.geometry,s=0;for(let h of Object.values(i.attributes)){let u=h.isInterleavedBufferAttribute?h.data:h;t.has(u)||(t.add(u),s+=(h.isInterleavedBufferAttribute?u.stride*u.count:h.count*h.itemSize)*Pm(h))}i.index&&!t.has(i.index)&&(t.add(i.index),s+=i.index.count*Pm(i.index)),n+=s;let l=a.name.replace(/_c\d+(_c\d+)?$/,"")||a.material&&a.material.name||"?";o[l]=(o[l]||0)+s}),{bytes:n,by:o}}function Hx(e,t=[]){let n=new Set,o=0,a=[],i=s=>{if(!s||!s.isTexture||s.isRenderTargetTexture||n.has(s)||!s.image)return;n.add(s);let l=s.image,h=l.width||0,u=l.height||0;if(!h||!u)return;let A=h*u*(s.isCompressedTexture?1:4)*(s.generateMipmaps||s.isCompressedTexture&&s.mipmaps&&s.mipmaps.length>1?4/3:1);o+=A,a.push({name:s.name||(l.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:h,h:u,mb:zr(A)})};e.traverse(s=>{let l=s.material?[].concat(s.material):[];for(let h of l){for(let u of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])i(h[u]);if(h.uniforms)for(let u of Object.values(h.uniforms))i(u&&u.value)}});for(let s of t)i(s);return a.sort((s,l)=>l.mb-s.mb),{bytes:o,list:a}}function Gm(e){let{renderer:t,scene:n}=e,o=[],a=!1,i=null;try{let A=localStorage.getItem(Vc);(A==="loading"||A==="ready")&&(i="died while "+A),localStorage.setItem(Vc,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(Vc,"left")}catch{}});let s=null,l=-1e9,h=(A=!0)=>{let f=performance.now();(A||!s||f-l>1e4)&&(s={geo:Fx(n),tex:Hx(n,e.extraTextures||[])},l=f);let{geo:c,tex:m}=s,d=(e.targets?e.targets():[]).map(r=>({...r,mb:zr(r.w*r.h*r.bpp)})),g=+d.reduce((r,x)=>r+x.mb,0).toFixed(1),p=o.slice().sort((r,x)=>r-x),w=p.length?{median:+p[p.length>>1].toFixed(1),p90:+p[Math.floor(p.length*.9)].toFixed(1),n:p.length}:null,b=performance.memory?zr(performance.memory.usedJSHeapSize):null,v=e.load?e.load():{},E=r=>v[r]===void 0?null:Math.round(v[r]-v.t0),B=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[B.width,B.height],css:[innerWidth,innerHeight],geometryMB:zr(c.bytes),geometryBy:Object.fromEntries(Object.entries(c.by).sort((r,x)=>x[1]-r[1]).slice(0,12).map(([r,x])=>[r,zr(x)])),texturesMB:zr(m.bytes),textures:m.list.slice(0,12),targetsMB:g,targets:d,totalMB:+(zr(c.bytes)+zr(m.bytes)+g+(b||0)).toFixed(0),heapMB:b,frame:w,programs:(t.info.programs||[]).length,load:{fetched:E("fetched"),parsed:E("parsed"),meadow:E("meadow"),visited:E("visited"),ready:E("ready"),meadowFetched:E("meadowFetched"),meadowReady:E("meadowReady")},ready:a,lastVisit:i}};window.STATS=()=>h(!0);let u=null;if(e.overlay){u=document.createElement("pre"),u.id="stats",u.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(u);let A=()=>{let f=h(!1),c=f.tier||{};u.textContent=[`${f.build}  ${c.memory?"phone tier":"desktop tier"}${c.touch?" touch":""}  dpr ${f.dpr}  ${f.canvas[0]}x${f.canvas[1]}`,`gpu  geo ${f.geometryMB} + tex ${f.texturesMB} + targets ${f.targetsMB}${f.heapMB!=null?" + heap "+f.heapMB:""} = ${f.totalMB} MB`,`frame ${f.frame?f.frame.median+" ms (p90 "+f.frame.p90+")":"-"}  programs ${f.programs}${c.applied&&c.applied.length?"  ladder "+JSON.stringify(c.applied):""}`,`load  fetch ${f.load.fetched}  parse ${f.load.parsed}  build ${f.load.visited}  ready ${f.load.ready} ms  meadow ${f.load.meadowReady} ms`,f.lastVisit?`last visit: ${f.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(A,1e3),setTimeout(A,100)}return{frame(A){A>0&&A<500&&(o.push(A),o.length>240&&o.shift())},ready(){a=!0;try{localStorage.setItem(Vc,"ready")}catch{}},snapshot:h}}function Wm({camera:e,grid:t,eye:n=1.8,pad:o=1.3}){let a={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o};function i(m){let g=m.geometry.attributes.position;m.updateWorldMatrix(!0,!1);let p=new j,w=new pt().setFromObject(m),b={N:112,x0:w.min.x,z0:w.min.z,cw:(w.max.x-w.min.x)/112,ch:(w.max.z-w.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let v=0;v<g.count;v++){p.fromBufferAttribute(g,v).applyMatrix4(m.matrixWorld);let E=Math.min(111,Math.max(0,Math.floor((p.x-b.x0)/b.cw))),r=Math.min(111,Math.max(0,Math.floor((p.z-b.z0)/b.ch)))*112+E;p.y>b.h[r]&&(b.h[r]=p.y)}for(let v=0;v<6;v++){let E=b.h.slice();for(let B=0;B<112;B++)for(let r=0;r<112;r++){let x=B*112+r;if(E[x]>-1e8)continue;let y=-1e9;for(let[I,S]of[[1,0],[-1,0],[0,1],[0,-1]]){let Q=r+I,T=B+S;if(Q<0||T<0||Q>=112||T>=112)continue;let M=E[T*112+Q];M>y&&(y=M)}y>-1e8&&(b.h[x]=y)}}for(let v=0;v<12544;v++)b.h[v]<-1e8&&(b.h[v]=0);a.grid=b}function s(m,d){let g=a.grid;if(!g)return 0;let p=(m-g.x0)/g.cw-.5,w=(d-g.z0)/g.ch-.5;if(p<-1||w<-1||p>g.N||w>g.N)return 0;let b=Math.min(g.N-2,Math.max(0,Math.floor(p))),v=Math.min(g.N-2,Math.max(0,Math.floor(w))),E=Math.min(1,Math.max(0,p-b)),B=Math.min(1,Math.max(0,w-v)),r=g.h,x=g.N,y=r[v*x+b]*(1-E)+r[v*x+b+1]*E,I=r[(v+1)*x+b]*(1-E)+r[(v+1)*x+b+1]*E;return y*(1-B)+I*B}let l=new j,h=new j;function u(m,d,g){m.updateWorldMatrix(!0,!1),m.geometry.computeBoundingBox();let p=new j;m.matrixWorld.decompose(new j,new eo,p);let w=m.geometry.boundingBox.clone();w.min.x-=d/p.x,w.max.x+=d/p.x,w.min.y-=d/p.y,w.max.y+=d/p.y,w.min.z-=d/p.z,w.max.z+=d/p.z,a.boxes.push({mat:m.matrixWorld.clone(),inv:m.matrixWorld.clone().invert(),bb:w,tag:g})}function A(m,d){m.updateWorldMatrix(!0,!1);let g=m.geometry.attributes.position,p=new j,w=[],b=0,v=0,E=-1e9;for(let M=0;M<g.count;M+=Math.max(1,Math.floor(g.count/2e3)))p.fromBufferAttribute(g,M).applyMatrix4(m.matrixWorld),w.push([p.x,p.z]),b+=p.x,v+=p.z,E=Math.max(E,p.y);b/=w.length,v/=w.length;let B=0,r=0,x=0;for(let[M,k]of w)B+=(M-b)**2,r+=(M-b)*(k-v),x+=(k-v)**2;let y=.5*Math.atan2(2*r,B-x),I=Math.cos(y),S=Math.sin(y),Q=1e9,T=-1e9;for(let[M,k]of w){let C=(M-b)*I+(k-v)*S;Q=Math.min(Q,C),T=Math.max(T,C)}a.lines.push({ax:b+I*Q,az:v+S*Q,bx:b+I*T,bz:v+S*T,r:d,top:E+d})}function f(m,d){let g=m.dot(d);g<0&&m.addScaledVector(d,-g)}function c(m){let d=e.position;for(let w of a.boxes){if(l.copy(d).applyMatrix4(w.inv),!w.bb.containsPoint(l))continue;let b=[l.x-w.bb.min.x,w.bb.max.x-l.x,1/0,w.bb.max.y-l.y,l.z-w.bb.min.z,w.bb.max.z-l.z],v=0;for(let E=1;E<6;E++)b[E]<b[v]&&(v=E);v===0?l.x=w.bb.min.x:v===1?l.x=w.bb.max.x:v===3?l.y=w.bb.max.y:v===4?l.z=w.bb.min.z:l.z=w.bb.max.z,d.copy(l.applyMatrix4(w.mat)),m&&(h.set(v===0?-1:v===1?1:0,v===3?1:0,v===4?-1:v===5?1:0).transformDirection(w.mat),f(m,h))}for(let w of a.lines){if(d.y>w.top)continue;let b=w.bx-w.ax,v=w.bz-w.az,E=b*b+v*v||1,B=Math.min(1,Math.max(0,((d.x-w.ax)*b+(d.z-w.az)*v)/E)),r=d.x-(w.ax+B*b),x=d.z-(w.az+B*v),y=Math.hypot(r,x);if(y<w.r){let I=w.r/Math.max(y,1e-4);d.x=w.ax+B*b+r*I,d.z=w.az+B*v+x*I,m&&y>1e-4&&f(m,h.set(r/y,0,x/y))}}let g=a.trunk;if(g&&d.y<g.top){let w=d.x-g.x,b=d.z-g.z,v=Math.hypot(w,b);if(v<g.r){let E=g.r/Math.max(v,1e-4);d.x=g.x+w*E,d.z=g.z+b*E,m&&v>1e-4&&f(m,h.set(w/v,0,b/v))}}let p=Math.max(1.2,s(d.x,d.z)+a.eye);d.y<p&&(d.y=p,m&&m.y<0&&(m.y=0))}return{COLLIDE:a,groundY:s,registerBox:u,registerLine:A,buildGroundGrid:i,collideCamera:c}}function Um({camera:e,controls:t,canvas:n,hud:o,stickEl:a,turnEl:i,collideCamera:s,fov0:l,touchFirst:h,onHeroKey:u,groundY:A=null,locked:f=()=>!1}){let c=o,m=0,d={on:!0,vel:new j,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:l};function g(){let L=new j;e.getWorldDirection(L),d.pitch=Math.asin(Rt.clamp(L.y,-1,1)),d.yaw=Math.atan2(-L.x,-L.z),d.roll=0,d.vel.set(0,0,0),d.lookX=d.lookY=0}let p={f:0,r:0},w=!1;function b(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),w=!0,c.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let v=L=>{L.pointerId===d.dragId&&(d.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",L=>{if(!(f()||!d.on||L.button>1)&&(L.pointerType==="touch"&&b(),!d.drag)){d.drag=!0,d.dragId=L.pointerId,d.lastX=L.clientX,d.lastY=L.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(L.pointerId)}catch{}}}),addEventListener("pointermove",L=>{if(f()||!d.on||!d.drag||L.pointerId!==d.dragId)return;let H=L.pointerType==="touch"?.003:.0016,D=z=>Math.max(-150,Math.min(150,z));d.lookX-=D(L.clientX-d.lastX)*H,d.lookY-=D(L.clientY-d.lastY)*H,d.lastX=L.clientX,d.lastY=L.clientY}),addEventListener("pointerup",v),addEventListener("pointercancel",v),n.addEventListener("lostpointercapture",v),n.addEventListener("contextmenu",L=>{L.preventDefault(),d.drag&&v({pointerId:d.dragId})});let E=a.querySelector(".knob"),B={id:-1,cx:0,cy:0,R:40};function r(L){let H=L.clientX-B.cx,D=L.clientY-B.cy,z=Math.hypot(H,D),G=Math.min(z/B.R,1),W=z>0?H/z:0,F=z>0?D/z:0,N=G<.12?0:(G-.12)/.88;p.r=W*N,p.f=-F*N,E.style.transform=`translate(${(W*G*B.R).toFixed(1)}px, ${(F*G*B.R).toFixed(1)}px)`}function x(L){L&&L.pointerId!==B.id||(B.id=-1,p.f=p.r=0,a.classList.remove("live"),E.style.transform="")}a.addEventListener("pointerdown",L=>{if(f()||B.id>=0)return;b();let H=a.getBoundingClientRect();B.cx=H.left+H.width/2,B.cy=H.top+H.height/2,B.id=L.pointerId,a.classList.add("live");try{a.setPointerCapture(L.pointerId)}catch{}r(L),L.preventDefault()}),a.addEventListener("pointermove",L=>{L.pointerId===B.id&&r(L)}),a.addEventListener("pointerup",x),a.addEventListener("pointercancel",x),a.addEventListener("lostpointercapture",x),h&&b();function y(L){if(f())return;let D=L>0&&Math.abs(d.lookX)+Math.abs(d.lookY)<1e-7&&!_()?1:1-Math.exp(-L*14),z=d.lookX*D,G=d.lookY*D;d.lookX-=z,d.lookY-=G,d.yaw+=z,d.pitch=Rt.clamp(d.pitch+G,-1.25,1.25);let W=d.yaw,F=d.pitch,N=Math.cos(F),P=d.ground&&d.ground.update(e.position,L),U=!!(P&&P.walk),q=U?M.set(-Math.sin(W),0,-Math.cos(W)):M.set(-Math.sin(W)*N,Math.sin(F),-Math.cos(W)*N),V=k.set(Math.cos(W),0,-Math.sin(W)),O=C.set(0,0,0);Q.w&&O.add(q),Q.s&&O.sub(q),Q.d&&O.add(V),Q.a&&O.sub(V),(p.f||p.r)&&O.addScaledVector(q,p.f).addScaledVector(V,p.r);let Y=O.lengthSq()>0,te=A?A(e.position.x,e.position.z):0,ee=te>.15?1-Math.min(1,Math.max(0,(e.position.y-te-6)/14)):0,ae=P?P.speed:18,oe=ae+(Math.min(ae,9)-ae)*ee;if(Y){let $=O.length();O.multiplyScalar(oe*Math.min($,1)/$)}let Z=Y?4:6;if(Y&&(m+=L,m>=.65&&c.classList.add("used")),d.vel.lerp(O,1-Math.exp(-L*Z)),!Y&&d.vel.lengthSq()<1e-4&&d.vel.set(0,0,0),e.position.addScaledVector(d.vel,L),U)d.ground.constrain(e.position,d.vel,L);else{e.position.y<1.2&&(e.position.y=1.2,d.vel.y<0&&(d.vel.y=0));let $=e.position.x-14.5,me=e.position.z,he=Math.hypot($,me);he>300&&(e.position.x=14.5+$*300/he,e.position.z=me*300/he)}d.roll=0,e.rotation.set(F,W,0,"YXZ"),U||s(d.vel),t.target.copy(e.position).addScaledVector(q,60)}let I=new Set(["w","a","s","d"]);function S(L){return L instanceof Element&&!!L.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",L=>{if(f()||L.repeat||L.isComposing||L.metaKey||L.ctrlKey||L.altKey||S(L.target))return;let H=L.key.toLowerCase();if(H==="h"){d.ground?.guiding||u();return}I.has(H)&&(Q[H]=!0,c.querySelector(`[data-key="${H}"]`).classList.add("held"),L.preventDefault())}),addEventListener("keyup",L=>{let H=L.key.toLowerCase();I.has(H)&&(Q[H]=!1,c.querySelector(`[data-key="${H}"]`).classList.remove("held"))});let Q={w:!1,a:!1,s:!1,d:!1};function T(){for(let L in Q)Q[L]=!1;c.querySelectorAll(".held").forEach(L=>L.classList.remove("held")),d.drag=!1,document.body.classList.remove("dragging"),d.lookX=d.lookY=0,d.vel.set(0,0,0),x()}addEventListener("blur",T),addEventListener("focusin",L=>{S(L.target)&&T()}),addEventListener("visibilitychange",()=>{document.hidden&&T()});let M=new j,k=new j,C=new j;function R(L){if(f()||!(Q.w||Q.a||Q.s||Q.d)||(e.getWorldDirection(M),M.y=0,M.lengthSq()<1e-6))return;M.normalize(),k.set(-M.z,0,M.x);let H=Math.max(t.getDistance(),8)*.2*L;C.set(0,0,0),Q.w&&C.addScaledVector(M,H),Q.s&&C.addScaledVector(M,-H),Q.d&&C.addScaledVector(k,H),Q.a&&C.addScaledVector(k,-H),e.position.add(C),t.target.add(C);let D=t.target.x-14.5,z=t.target.z,G=Math.hypot(D,z);if(G>260){let W=260/G,F=new j(D*(W-1),0,z*(W-1));t.target.add(F),e.position.add(F)}}function _(){return Q.w||Q.a||Q.s||Q.d||!!(p.f||p.r)||d.drag||d.vel.lengthSq()>1e-4||Math.abs(d.lookX)+Math.abs(d.lookY)>1e-4}return{FLY:d,MOVE:p,KEYS:Q,syncFromCamera:g,fly:y,walk:R,releaseMovement:T,enableTouch:b,active:_,get touchActive(){return w}}}function Om({renderer:e,q:t,touchFirst:n,dev:o,knobs:a,mirrorTarget:i,onDprChange:s,light:l=!1,hooks:h={}}){let u=n||t.get("tier")==="phone"||l;u&&(a.shadow=2048),o&&t.get("shadow")&&(a.shadow=+t.get("shadow"));let A=C=>Math.min(C,l?1:u?1.5:2),f=A(devicePixelRatio),c=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||f,f)):f,m=c(),d=u?2e6:42e5,g=C=>{let R=innerWidth*innerHeight*C*C;return R>d?C*Math.sqrt(d/R):C},p={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:u?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},w=1/0;function b(){e.setDrawingBufferSize(innerWidth,innerHeight,g(m)),s()}function v(C){m=C,b()}let E,B=!1;function r(){clearTimeout(E),B=!1,E=setTimeout(()=>{B=innerWidth>0&&innerHeight>0},100)}function x(){return B?(B=!1,b(),!0):!1}function y(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{f=A(devicePixelRatio),m=Math.min(c(),w),r(),y()},{once:!0})}y();function I(C){let R=[];if(C.dpr!==void 0){if(C.dpr>=m)return null;let _=w;w=C.dpr,v(Math.min(m,w)),R.push(()=>{w=_,v(Math.min(c(),w))})}if(C.mirror){let _=i();if(!_)return null;let L=_.width;_.setSize(C.mirror,C.mirror),R.push(()=>_.setSize(L,L))}if(C.shadow){let _=a.shadow;a.shadow=Math.min(a.shadow||4096,C.shadow),R.push(()=>{a.shadow=_})}if(C.mirrorHalf){let _=a.mirrorHalf;a.mirrorHalf=!0,R.push(()=>{a.mirrorHalf=_})}if(C.shadowHold){let _=a.shadowHold;a.shadowHold=!0,R.push(()=>{a.shadowHold=_})}if(C.kuwHalf&&h.kuwHalf){let _=h.kuwHalf(!0);R.push(()=>h.kuwHalf(_))}if(C.samples!==void 0&&h.samples){let _=h.samples(C.samples);R.push(()=>h.samples(_))}if(C.bladeNear!==void 0&&h.bladeNear){let _=h.bladeNear(C.bladeNear);R.push(()=>h.bladeNear(_))}return p.applied.push(C),console.info("tier: "+JSON.stringify(C)+" (late frames)"),()=>{for(let _ of R)_();p.applied.splice(p.applied.lastIndexOf(C),1),console.info("tier: back from "+JSON.stringify(C))}}let S=2e3,Q=1e4;function T(C){return C.sort((R,_)=>R-_),C[Math.floor(C.length*.1)]}if(p.on&&typeof requestAnimationFrame=="function"){let C=[],R=0,_=performance.now(),L=H=>{let D=H-_;_=H,D>0&&D<200&&(C.push(D),R+=D),R>=S&&C.length>=30&&(p.period=Math.min(p.period,T(C)),C.length=0,R=0),!p.readyAt&&performance.now()-p.t0<6e4&&requestAnimationFrame(L)};requestAnimationFrame(H=>{_=H,requestAnimationFrame(L)})}function M(C,R,_=20){if(C>=200||(p.dts.push(C),p.span+=C,p.span<S||p.dts.length<30))return;let L=p.dts;p.dts=[],p.span=0,p.period=Math.min(p.period,T(L));let H=Math.max(1.5*p.period,_),D=0;for(let G of L)G>H&&D++;if(p.late=D/L.length,p.late>.2){if(p.calm=0,R-p.lastDown<4e3&&p.lastStepUp<p.lastDown)return;for(;p.step<p.ladder.length;){let G=p.step++,W=I(p.ladder[G]);if(W){p.undo.push({i:G,undo:W}),p.lastDown=R;break}}return}p.calm=p.late<.02?p.calm+S:0;let z=p.undo[p.undo.length-1];p.calm<Q||!z||(p.ups[z.i]||0)>=2||(p.undo.pop(),z.undo(),p.step=z.i,p.ups[z.i]=(p.ups[z.i]||0)+1,p.calm=0,p.lastStepUp=R)}return{memory:u,light:l,TIER:p,get dpr(){return m},fitDpr:g,applyDpr:v,tierApply:I,tierStep:M,wholeLadder:()=>{for(let C of p.ladder)I(C);p.step=p.ladder.length},requestResize:r,resizeForFrame:x,get resizePending(){return B}}}function qm(e){let n=new Uint8Array(131072),o=30263;function a(f,c){let m=new Float32Array(f*c);for(let d=0;d<m.length;d++)o=Math.imul(o,1664525)+1013904223>>>0,m[d]=o/4294967296-.5;return(d,g)=>{let p=d*f/256,w=g*c/256,b=Math.floor(p),v=Math.floor(w),E=p-b,B=w-v,r=x=>m[x*f+b]*(1-E)+m[x*f+(b+1)%f]*E;return r(v)*(1-B)+r((v+1)%c)*B}}let i=a(256,256),s=a(108,132),l=a(36,95),h=a(21,18),u=f=>Math.min(255,Math.max(0,Math.round(127.5+255*f)));for(let f=0;f<256;f++)for(let c=0;c<256;c++){let m=2*(f*256+c),d=l(c,f);n[m]=u(.54*i(c,f)+.67*s(c,f)+.38*d),n[m+1]=u(1.08*h(c,f)+.46*d)}let A=new e.DataTexture(n,256,256,e.RGFormat);return A.wrapS=A.wrapT=e.RepeatWrapping,A.minFilter=A.magFilter=e.LinearFilter,A.needsUpdate=!0,A}function Vm({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new wr(2,2,{minFilter:Wt,magFilter:Wt,colorSpace:mo,samples:t});o.depthTexture=new ki(2,2),o.depthTexture.type=$f;let a=new Da,i=new gA(-1,1,1,-1,0,1),s=new zt({uniforms:{tPaper:{value:qm(Je)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uFast:{value:0},uRes:{value:new Fe(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});a.add(new Ie(new Do(2,2),s));let l=n,h,u;function A(){let r=l?Wt:On,x={type:nn,minFilter:r,magFilter:r,depthBuffer:!1,generateMipmaps:!1};h?.dispose(),u?.dispose(),h=new wr(2,2,{...x,minFilter:On,magFilter:On}),u=new wr(2,2,x)}A();let f=new zt({glslVersion:Cl,uniforms:{tA:{value:null},uStep:{value:new Fe}},vertexShader:`varying vec2 vUv;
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
      }`}),c=new zt({glslVersion:Cl,uniforms:{tA:{value:null},uStep:{value:new Fe}},vertexShader:f.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),m=new Da,d=new Da;m.add(new Ie(new Do(2,2),f)),d.add(new Ie(new Do(2,2),c));let g=(()=>{let r=e.getContext();return!!(r.getExtension("EXT_color_buffer_float")||r.getExtension("EXT_color_buffer_half_float"))})();g||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function p(){let r=e.getPixelRatio(),x=Math.floor(innerWidth*r),y=Math.floor(innerHeight*r);o.setSize(x,y);let I=l?.5:1;h.setSize(Math.ceil(x*I),Math.ceil(y*I)),u.setSize(h.width,h.height),s.uniforms.tDepth.value=o.depthTexture,s.uniforms.uRes.value.set(x,y)}p();function w(r,x,y){s.uniforms.uNear.value=x.near,s.uniforms.uFar.value=x.far,e.setRenderTarget(o),e.render(r,x);let I=g&&!y.kuwLoop&&s.uniforms.uRadius.value===4&&s.uniforms.uMix.value>.001;if(I){let S=f.uniforms;S.tA.value=o.texture,S.uStep.value.set(1/o.width,0),e.setRenderTarget(h),e.render(m,i),c.uniforms.tA.value=h.texture,c.uniforms.uStep.value.set(0,1/h.height),e.setRenderTarget(u),e.render(d,i),s.uniforms.tBox.value=u.texture}s.uniforms.uFast.value=I?1:0,e.setRenderTarget(null),e.render(a,i)}async function b(r,x){let y=e.getRenderTarget();try{e.setRenderTarget(o);let I=e.compileAsync(r,x),S=g&&Promise.all([m,d].map(T=>e.compileAsync(T,i)));e.setRenderTarget(null);let Q=e.compileAsync(a,i);await Promise.all([I,S,Q])}finally{e.setRenderTarget(y)}}function v(r){o.samples!==r&&(o.samples=r,o.dispose())}function E(r){l!==!!r&&(l=!!r,A(),p())}return{material:s,resize:p,render:w,prepare:b,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:h.width,h:h.height,bpp:16}],setSamples:v,setKuwaharaHalf:E,get kuwaharaHalf(){return l},get samples(){return o.samples},get target(){return o}}}function Kc(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function Km(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),a=Math.max(n.y-t.z,0,t.z-n.y-n.w),i=Math.hypot(o,a);return i<=8?1:1-Kc(8,32,i)*(1-Kc(.06,.16,(t.y-.02)/i))}function Ym(e,t,n,o){let a=e?.tex?.image,i=e?.uniforms?.uGroundBox?.value;if(!a?.data||!i||t.y>10||t.y<.5)return n;let{width:s,height:l,data:h}=a,u=(t.x-i.x)*s/i.z-1,A=(t.z-i.y)*l/i.w-1;if(!(u>=-.5&&A>=-.5&&u<s-1&&A<l-1))return n;let f=Math.max(0,u),c=Math.max(0,A),m=Math.floor(f),d=Math.floor(c),g=f-m,p=c-d,w=4*(m+d*s)+3,b=w+4*s,v=h[w]+(h[w+4]-h[w])*g,E=h[b]+(h[b+4]-h[b])*g,B=8-(v+(E-v)*p)*(16/255),r=Kc(2.9,6.3,B)*(1-Kc(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*r}var li=class e extends Ie{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Qi;let o=this,a=n.color!==void 0?new lt(n.color):new lt(8355711),i=n.textureWidth||512,s=n.textureHeight||512,l=n.clipBias||0,h=n.shader||e.ReflectorShader,u=n.multisample!==void 0?n.multisample:4,A=new Ri,f=new j,c=new j,m=new j,d=new tt,g=new j(0,0,-1),p=new vt,w=new j,b=new j,v=new vt,E=new tt,B=new tt,r=this.camera,x=new wr(i,s,{samples:u,type:nn}),y=new tt;this.projectionInverse=y,n.soft&&(x.texture.generateMipmaps=!0,x.texture.minFilter=Ci,x.depthTexture=new ki(i,s));let I=new zt({name:h.name!==void 0?h.name:"unspecified",uniforms:pA.clone(h.uniforms),fragmentShader:h.fragmentShader,vertexShader:h.vertexShader});I.uniforms.tDiffuse.value=x.texture,I.uniforms.color.value=a,I.uniforms.textureMatrix.value=E,this.material=I,this.onBeforeRender=function(S,Q,T){if(o.holdAll&&!o.holdDirection||(c.setFromMatrixPosition(o.matrixWorld),m.setFromMatrixPosition(T.matrixWorld),d.extractRotation(o.matrixWorld),f.set(0,0,1),f.applyMatrix4(d),w.subVectors(c,m),w.dot(f)>0))return;if(w.reflect(f).negate(),w.add(c),d.extractRotation(T.matrixWorld),g.set(0,0,-1),g.applyMatrix4(d),g.add(m),b.subVectors(c,g),b.reflect(f).negate(),b.add(c),r.position.copy(w),o.holdAll){r.updateMatrixWorld(),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(B),E.multiply(r.matrixWorldInverse),E.multiply(o.matrixWorld);return}if(r.up.set(0,1,0),r.up.applyMatrix4(d),r.up.reflect(f),r.lookAt(b),r.far=T.far,r.updateMatrixWorld(),r.projectionMatrix.copy(T.projectionMatrix),r.projectionMatrix.elements[8]*=-1,o.margin>1){let L=r.projectionMatrix.elements,H=o.margin;L[0]/=H,L[5]/=H,L[8]/=H,L[9]/=H}{let L=r.projectionMatrix.elements,H=L[14]/(L[10]-1),D=6e4;L[10]=-(D+H)/(D-H),L[14]=-2*D*H/(D-H)}B.copy(r.projectionMatrix),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(r.projectionMatrix),E.multiply(r.matrixWorldInverse),E.multiply(o.matrixWorld),A.setFromNormalAndCoplanarPoint(f,c),A.applyMatrix4(r.matrixWorldInverse),p.set(A.normal.x,A.normal.y,A.normal.z,A.constant);let M=r.projectionMatrix;if(v.x=(Math.sign(p.x)+M.elements[8])/M.elements[0],v.y=(Math.sign(p.y)+M.elements[9])/M.elements[5],v.z=-1,v.w=(1+M.elements[10])/M.elements[14],p.multiplyScalar(2/p.dot(v)),M.elements[2]=p.x,M.elements[6]=p.y,M.elements[10]=p.z+1-l,M.elements[14]=p.w,o.holdTexture)return;y.copy(M).invert(),o.visible=!1;let k=S.getRenderTarget(),C=S.xr.enabled,R=S.shadowMap.autoUpdate;S.xr.enabled=!1,S.shadowMap.autoUpdate=!1,S.setRenderTarget(x),S.state.buffers.depth.setMask(!0),S.autoClear===!1&&S.clear(),S.render(Q,r),S.xr.enabled=C,S.shadowMap.autoUpdate=R,S.setRenderTarget(k);let _=T.viewport;_!==void 0&&S.state.viewport(_),o.visible=!0},this.getRenderTarget=function(){return x},this.dispose=function(){x.dispose(),o.material.dispose()}}};li.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function jm(e){let t=null,n=!1,o=!1,a=!1,i=0,s=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(l){return l||(o=a=!1,i=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(a=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),a},begin(l){t||l<i||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(s,t),i=l+(a?75:240)))},end(){n&&(e.endQuery(s),n=!1)}}}function Jm(e,t,n,o,a=!1){return e&&n>=0&&n<(t?330:a?125:o?63:32)}function Xm({renderer:e,camera:t,scene:n,memoryTier:o,time:a,shadow:i,boatWaterline:s,sun:l,dev:h=[],ground:u=null,mirror:{MIRROR:A,MIRROR_KEEP:f,LOD:c,knobs:m,applyBladeLod:d,skip:g=[],leaf:p=null,holdFrame:w=null,lods:b=null}}){let v=new li(new Di(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});v.margin=o?1.12:1;{let R=e.getContext();!R.getExtension("EXT_color_buffer_float")&&!R.getExtension("EXT_color_buffer_half_float")&&(v.getRenderTarget().texture.type=fo)}v.rotation.x=-Math.PI/2,v.position.set(14.5,.02,0);let E=v.material;E.uniforms.uTime=a,Object.assign(E.uniforms,{uShMatrix:i.matrix,uShMap:i.map,uShSize:i.size,uShOn:i.on,uShLite:i.lite}),E.uniforms.uBoatPointCount={value:0},E.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new j)},E.uniforms.uBoatCenter={value:new Fe},s.then(R=>{Nx(R).forEach((_,L)=>E.uniforms.uBoatPlanes.value[L].set(..._)),E.uniforms.uBoatCenter.value.set(...R.center),E.uniforms.uBoatPointCount.value=R.polygon.length}).catch(R=>console.error(R));let B=v.getRenderTarget(),r=jm(e.getContext()),x=-1/0;Object.assign(E.uniforms,{tMirrorDepth:{value:B.depthTexture},uMirrorProjInv:{value:v.projectionInverse},uMirrorRad:{value:new Fe(1,1)},uMirrorSize:{value:new Fe(B.width,B.height)},uSoft:{value:new Fe(.008,1)}}),E.uniforms.uSun=l;let y=Array.from({length:6},()=>new vt(0,0,0,0));E.uniforms.uRip={value:y},E.uniforms.uGlitter={value:new vt(.1,.35,.1,.6)},Object.assign(E.uniforms,{uBoatAxis:wt.axis,uBoatHeave:wt.heave,uBoatRoll:wt.roll,uBoatPitch:wt.pitch}),E.uniforms.uCamF={value:new Fe(0,-1)},E.uniforms.uVfov={value:Rt.degToRad(t.fov)},E.uniforms.uCamPitch={value:0},u&&Object.assign(E.uniforms,u.uniforms,{uBedTile:Qn.bed}),o&&(E.defines=Object.assign(E.defines||{},{CHEAP_WATER:""}));for(let R of h)E.defines=Object.assign(E.defines||{},{["WDEV_"+R.toUpperCase()]:""});v.updateMatrixWorld(!0),E.uniforms.uSeaWorldInverse={value:v.matrixWorld.clone().invert()},E.polygonOffset=!1,u&&(E.blending=Yf,E.blendSrcAlpha=jf,E.blendDstAlpha=Jf),E.vertexShader=`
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
      radius+=vec2(1.52/${(2*Ho.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,E.fragmentShader=`
    ${No}
    ${u?`#define WATER_GROUND
`+aa+LA:""}
    ${D1}
    ${Kl}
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
          const float BOX = ${(2*Ho.half).toFixed(1)};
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
    }`;{let R=v.onBeforeRender,_=new po,L=new tt,H=[];v.drawMirror=function(...z){if(m.noMirror)return;let G=m.mirrorHoldMode!=="texture";v.holdAll=S&&G,v.holdDirection=m.mirrorHoldMode==="direction",v.holdTexture=S&&!G;let W=()=>{R.apply(this,z);let P=v.camera.projectionMatrix.elements;E.uniforms.uMirrorRad.value.set(P[0]/2,P[5]/2),E.uniforms.uMirrorSize.value.set(B.width,B.height)};if(S){(!v.holdAll||v.holdDirection)&&W();return}Q.copy(t.matrixWorld),T.copy(t.projectionMatrix),x=performance.now(),b&&b.mirror(),A.value=1;let F=f.value;m.mirrorKeep===void 0&&(f.value=Ym(u,t.position,F,o));let N=m.mirrorKeep===void 0?Km(u,t.position):0;d(t,f.value,c.value>=.5,m.lodRangeOff,!0,N),p&&p.mirror();for(let P of g)H.push(P.visible),P.visible=!1;try{W()}finally{A.value=0,f.value=F;for(let P=g.length-1;P>=0;P--)g[P].visible=H.pop();p&&p.main(),b&&b.main(),d(t,1,c.value>=.5,m.lodRangeOff)}};let D=n.onAfterShadows;n.onAfterShadows=function(z,G,W){D&&D.apply(this,arguments),!(W!==t||!v.visible)&&(L.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),_.setFromProjectionMatrix(L),(!v.frustumCulled||_.intersectsObject(v))&&v.drawMirror(z,G,W))},v.onBeforeRender=function(z,G,W){W===t&&r.begin(performance.now())},v.onAfterRender=function(z,G,W){W===t&&r.end()}}v.renderOrder=1,n.add(v);let I=new j,S=!1,Q=new tt,T=new tt,M=()=>m.mirrorHold!==void 0&&m.mirrorHold!==null?!!m.mirrorHold:(m.mirrorHalf!==void 0?m.mirrorHalf:o)&&!m.mirrorEveryFrame&&!!(w?w():(k++&1)===1),k=0;function C(R,_,L=!1,H=null){let D=H?Math.hypot(R.position.x-H.x,R.position.z-H.z):1/0,z=L?0:Rt.smoothstep(D,3.2,6.4);_.value=v.position.y=.02+z*(J1(E.uniforms.uTime.value)-.02),v.updateMatrixWorld(),E.uniforms.uSeaWorldInverse.value.copy(v.matrixWorld).invert(),R.updateWorldMatrix(!0,!1);let G=Q.equals(R.matrixWorld)&&T.equals(R.projectionMatrix),W=r.update(G),F=performance.now()-x;m.mirrorHold!=null||m.mirrorEveryFrame||m.mirrorHalf===!1?S=M()&&(m.mirrorHold!=null||G):S=Jm(G,W,F,o,M()),!(S&&m.mirrorHoldMode!=="texture")&&(R.getWorldDirection(I),v.material.uniforms.uCamPitch.value=Math.min(Math.max(-I.y,0),1),v.material.uniforms.uVfov.value=Rt.degToRad(R.fov),I.y=0,I.lengthSq()>1e-6&&(I.normalize(),v.material.uniforms.uCamF.value.set(I.x,I.z)))}return{mesh:v,updateCamera:C,ripples:y}}function Nx({polygon:e,center:t}){return e.map(([n,o],a)=>{let[i,s]=e[(a+1)%e.length],l=Math.hypot(i-n,s-o);if(!l)return[0,0,1];let h=(s-o)/l,u=(n-i)/l;return[h,u,h*(n-t[0])+u*(o-t[1])]})}var $m=new Set(["_BROOT","_BMETA","_SROOT","_SMETA","_LEAF_PIVOT","_LEAF_AXIS","_LEAF_SEED"]),Y0={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},en=(e,t)=>!!(e.attributes[t]||e.attributes[t+"q"]||e.userData.treeRows&&t in Y0);function j0(e,t){let n=e.attributes[t];if(n)return n;let o=e.userData.treeRows;if(o&&t in Y0){let l=Y0[t],h=o.rows,u=o.ids,A=(f,c)=>h[u.getX(f)*20+l+c];return{count:u.count,getX:f=>A(f,0),getY:f=>A(f,1),getZ:f=>A(f,2)}}let a=e.attributes[t+"q"],i=e.userData.quantGpu&&e.userData.quantGpu[t];if(!a||!i)return null;let s=(l,h)=>i.c[h]+i.h[h]*a.getComponent(l,h);return{count:a.count,getX:l=>s(l,0),getY:l=>s(l,1),getZ:l=>s(l,2)}}var Yc=new Map;async function Zm(e,t,n){let o=e.userData.treeTable,a=e.attributes._tree_id;if(!o||!a)return;let i=Yc.get(o);if(!i){let s=t.getObjectByName(o),l=s&&(s.geometry||s.children[0]?.geometry);if(!l){console.warn("tree table missing: "+o);return}let h=p=>{let w=p==="_BROOT"?"position":p.toLowerCase(),b=l.attributes[w]||l.attributes[w+"q"],v=l.userData.quant&&l.userData.quant[p==="_BROOT"?"POSITION":p]||l.userData.quantGpu&&l.userData.quantGpu[w],E=b.isInterleavedBufferAttribute?b.data.array:b.array,B=E instanceof Int16Array;return{count:b.count,n:b.itemSize,get:(r,x)=>B?v.c[x]+v.h[x]*b.getComponent(r,x):b.getComponent(r,x)}},u=["_BROOT","_BMETA","_SROOT","_SMETA","_LEAF_PIVOT","_LEAF_AXIS","_LEAF_SEED"].map(h),A=u[0].count,f=new Float32Array(A*20);for(let p=0;p<A;p++){n&&!(p%2048)&&await n();let w=p*20;for(let b of u)for(let v=0;v<b.n;v++)f[w++]=b.get(p,v)}let c=1024,m=Math.ceil(A*5/c),d=new Float32Array(c*m*4);d.set(f.subarray(0,Math.min(f.length,c*m*4)));let g=new Ko(d,c,m,To,Wr);g.magFilter=g.minFilter=On,g.needsUpdate=!0,i={rows:f,tex:g,n:A,uniforms:{uTreeTab:{value:g},uTreeTabW:{value:c}}},Yc.set(o,i),s.visible=!1,s.removeFromParent(),console.info(`tree table ${o}: ${A} records, ${c}x${m} float texels`)}e.userData.treeRows={rows:i.rows,ids:a}}function ep(e,t){let n=e.userData.treeRows&&Yc.get(e.userData.treeTable);if(!n||t.length!==n.n)return!1;let o=n.tex.image.data;for(let a=0;a<n.n;a++)n.rows[a*20+19]=t[a],a*20+19<o.length&&(o[a*20+19]=t[a]);return n.tex.needsUpdate=!0,!0}var ua=e=>e.userData.treeRows?e.userData.treeRows.rows:null;function J0(e){if(e.userData.treeRows)return{__define:"TREE_TAB",...Yc.get(e.userData.treeTable).uniforms};let t=e.userData.quantGpu;if(!t)return null;let n={},o={_broot:"Broot",_bmeta:"Bmeta",_sroot:"Sroot",_smeta:"Smeta",_leaf_pivot:"LeafPivot",_leaf_axis:"LeafAxis",_leaf_seed:"LeafSeed"};for(let[a,i]of Object.entries(o)){let s=t[a];s&&(n["u"+i+"C"]={value:s.c.length===1?s.c[0]:new j(...s.c)},n["u"+i+"H"]={value:s.h.length===1?s.h[0]:new j(...s.h)})}return{__define:"TREE_Q",...n}}var jc=.008333333333333333,X0=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function tp(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function np(){return{remainder:0,trunk:tp(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>tp(.53+.3*X0(t),.3+.12*X0(t+9),.95+.35*X0(t+3),2.2))}}function op(e,t,n,o){let a=Math.hypot(...t),i=e.drag*a/(1+a*a/36),s=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let l=0;l<2;l++)e.a[l]=i*t[l]-s*e.d[l]-2*e.damping*e.w*e.v[l]-.24*(n?.[l]||0),e.v[l]+=e.a[l]*o,e.d[l]+=e.v[l]*o}function rp(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=jc;)op(e.trunk,n,null,jc),e.branches.forEach((a,i)=>op(a,o[i],e.trunk.a,jc)),e.remainder-=jc}var fi={centers:[[32.04795687668068,15.272394050647152,-2.9930031889886366],[34.04525666965455,13.5469589159488,-2.909783447090909],[30.50718275067227,12.511697835129787,-3.0572012755954545],[28.50988295769841,10.096088646552094,-3.140421017493182],[32.33328541853409,9.751001619612424,-2.9811146544318183],[31.534365501344546,7.737993962464345,-3.0144025511909094]],radii:[[1.4495844681818182,1.8945277778987915,2.2],[1.5729533590909088,1.3044289618319547,2.2],[3.1150644954545457,1.5218337888039473,2.9000000000000004],[2.251482259090909,1.925585610323362,2.9000000000000004],[2.8066422681818177,2.1740482697199246,2.9000000000000004],[.801897790909091,1.0870241348599623,1.2000000000000002]],right:[.999133,0,.04163],depth:[.04163,0,-.999133]};var ap=`varying vec3 vSnag;
float snagHash(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453); }
float snagNoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(snagHash(i),snagHash(i+vec2(1.,0.)),f.x),mix(snagHash(i+vec2(0.,1.)),snagHash(i+vec2(1.,1.)),f.x),f.y); }
`,sp=`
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
`;function ip({wind:e,collide:t,treeDrop:n,names:o,build:a}){let i=null,s={base:3,height:17,cx:24,cz:3,tmp:new Fe,bbox:null,dynamics:np(),uTrunk:{value:new Fe},uBranch:{value:Array.from({length:6},()=>new Fe)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Fe},uWidth:{value:12},init(w){this.bbox?this.bbox.union(w):this.bbox=w.clone(),w=this.bbox,this.base=w.min.y,this.height=w.max.y-w.min.y,this.cx=(w.min.x+w.max.x)/2,this.cz=(w.min.z+w.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(w.max.x-w.min.x,w.max.z-w.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(w){let b=e();b.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let v=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let E=Array.from({length:6},(B,r)=>{let x=r*2.39996323;return b.at(this.cx+Math.cos(x)*this.uWidth.value*.3,this.base+this.height*(.42+r*.095),this.cz+Math.sin(x)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});rp(this.dynamics,w,v,E),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((B,r)=>B.fromArray(this.dynamics.branches[r].d))}},l={centers:{value:fi.centers.map(w=>new j(w[0],w[1]+n,w[2]))},radii:{value:fi.radii.map(w=>new j(...w))},right:{value:new j(...fi.right)},depth:{value:new j(...fi.depth)}},h=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function u(w){if(w&&w.isCompressedTexture){w.userData.bled=!0;return}if(!w||!w.image||w.userData.bled)return;let b=performance.now(),v=w.image.width,E=w.image.height,B=document.createElement("canvas");B.width=v,B.height=E;let r=B.getContext("2d",{willReadFrequently:!0});r.drawImage(w.image,0,0);let x=r.getImageData(0,0,v,E),y=x.data,I=v*E,S=new Float32Array(I),Q=0,T=0,M=0,k=0;for(let H=0;H<I;H++){let D=y[H*4],z=y[H*4+1],G=y[H*4+2],W=(Math.max(D,z,G)-Math.min(D,z,G))/255,F=Math.min(Math.max((W-.05)/.07,0),1),N=F*F*(3-2*F);S[H]=N,N>.95&&(Q+=D,T+=z,M+=G,k++)}let C=Q/Math.max(k,1),R=T/Math.max(k,1),_=M/Math.max(k,1),L=228;for(let H=0;H<I;H++){let D=S[H],z=H*4;if(D<.5)y[z]=C,y[z+1]=R,y[z+2]=_;else if(D<1)for(let G=0;G<3;G++)y[z+G]=Math.min(255,Math.max(0,(y[z+G]-(1-D)*L)/D));y[z+3]=Math.round(D*255)}r.putImageData(x,0,0),w.image=B,w.needsUpdate=!0,w.userData.bled=!0,console.info(`leaf atlas: ${k} leaf texels of ${I}, backdrop -> (${C|0},${R|0},${_|0}), ${(performance.now()-b).toFixed(0)} ms`)}let A={mask:{value:null},box:{value:new vt(0,0,1,1)}};{let w=ca;A.box.value.set(w.x0,w.y0,1/(w.x1-w.x0),1/(w.y1-w.y0)),i=new Promise((b,v)=>new Vn().load("./tree-crown-mask.png?v="+a,E=>{E.minFilter=Wt,E.magFilter=Wt,E.generateMipmaps=!1,E.wrapS=Un,E.wrapT=Un,E.colorSpace=xr,b(E)},void 0,v)).catch(b=>{console.warn("tree-crown-mask.png did not load; the crown keeps every leaf",b);let v=document.createElement("canvas");v.width=v.height=1;let E=v.getContext("2d");E.fillStyle="rgb(255,128,0)",E.fillRect(0,0,1,1);let B=new Ti(v);return B.colorSpace=xr,B})}let f=`uniform sampler2D uCrownMask; uniform vec4 uCrownBox; uniform float uLeafKeep; varying float vLightBias;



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
    }`;async function p(w,b,v,E=null,B=null){let r=null,x=null;if(w.traverse(ne=>{if(!ne.isMesh)return;let ve=ne.material?.name||"";ve.includes(o.bark)&&en(ne.geometry,"_sroot")?r=ne:ve.includes(o.leaf)&&en(ne.geometry,"_leaf_pivot")&&(x=ne)}),!r||!x||!A.mask.value||!v)return null;let y=ua(r.geometry),I=ua(x.geometry);if(!y||!I)return null;let S=performance.now(),Q=A.mask.value.image,T=Q.width,M=Q.height,k=document.createElement("canvas");k.width=T,k.height=M;let C=k.getContext("2d",{willReadFrequently:!0});C.drawImage(Q,0,0);let R=C.getImageData(0,0,T,M).data,_=A.box.value,L=s.uCentre.value,H=ne=>Math.min(Math.max(ne,0),1),D=(ne,ve)=>{let Ae=H((ne-_.x)*_.z),Qe=H((ve-_.y)*_.w),K=Math.min(T-1,Math.floor(Ae*T)),fe=Math.min(M-1,Math.floor((1-Qe)*M));return R[(fe*T+K)*4]/255},z=(ne,ve)=>{let Ae=H((ne-_.x)*_.z)*T-.5,Qe=(1-H((ve-_.y)*_.w))*M-.5,K=Math.floor(Ae),fe=Math.floor(Qe),be=Ae-K,Te=Qe-fe,Re=(nt,We)=>R[(Math.min(M-1,Math.max(0,We))*T+Math.min(T-1,Math.max(0,nt)))*4]/255;return(Re(K,fe)*(1-be)+Re(K+1,fe)*be)*(1-Te)+(Re(K,fe+1)*(1-be)+Re(K+1,fe+1)*be)*Te},G=(ne,ve,Ae)=>{let Qe=H((Ae-ne)/(ve-ne));return Qe*Qe*(3-2*Qe)},W=ne=>ne+(ne-L.x)*.18,F=(ne,ve)=>{let Ae=ve-L.y,Qe=1-G(-2,.5,ne-L.x);return ve+(Ae*.18+Ae*.35*Qe)},N=.25,P=2,U=_.x-1,q=_.y-1,V=L.y-8,O=Math.ceil(18/N),Y=Math.ceil(20/N),te=Math.ceil(16/N),ee=new Uint8Array(O*Y*te),ae=new Uint8Array(ee.length),oe=x.geometry.attributes._tree_id,Z=new Uint32Array(v.n1);for(let ne=0;ne<oe.count;ne+=3)Z[oe.getX(ne)]++;let $=new Uint32Array(v.nu),me=0;for(let ne=0;ne<Z.length;ne++){if(B&&!(ne%2048)&&await B(),!Z[ne]||E&&E(ne))continue;let ve=ne*20,Ae=I[ve+18];if(Ae>b)continue;let Qe=I[ve+12],K=I[ve+13],fe=W(Qe);if(Ae>b*G(.1,.35,D(fe,K)))continue;let be=v.unitOf1[ne],Te=F(Qe,I[ve+14]);be===65535?me+=Z[ne]:$[be]+=Z[ne];let Re=Math.floor((fe-U)/N),nt=Math.floor((K-q)/N),We=Math.floor((Te-V)/N);if(Re>=0&&nt>=0&&We>=0&&Re<O&&nt<Y&&We<te){let et=(We*Y+nt)*O+Re;if(ae[et])continue;ae[et]=1}for(let et=-P;et<=P;et++)for(let de=-P;de<=P;de++)for(let Pe=-P;Pe<=P;Pe++){if(et*et+de*de+Pe*Pe>P*P+1)continue;let Ge=Re+et,rt=nt+de,qe=We+Pe;Ge<0||rt<0||qe<0||Ge>=O||rt>=Y||qe>=te||(ee[(qe*Y+rt)*O+Ge]|=et*et+de*de+Pe*Pe<2?3:1)}}let he=r.geometry.attributes.position,ue=r.geometry.attributes._tree_id,ge=he.count,le=new Float32Array(v.nu*3),Me=new Int16Array(v.nu).fill(-1);for(let ne=0;ne<ge;ne++){let ve=ue.getX(ne),Ae=v.unitOf0[ve];Ae===65535||v.girth[ve]<=Me[Ae]||(Me[Ae]=v.girth[ve],le[Ae*3]=he.getX(ne),le[Ae*3+1]=he.getY(ne),le[Ae*3+2]=he.getZ(ne))}let ze=(ne,ve,Ae,Qe,K)=>{let fe=Math.abs(y[ne+6])>1;return Math.hypot(Ae-(fe?y[ne+6]:le[ve*3]),Qe-(fe?y[ne+7]:le[ve*3+1]),K-(fe?y[ne+8]:le[ve*3+2]))},ke=new Float32Array(ge),se=new Float32Array(v.nu),pe=new Uint32Array(v.nu),re=new Uint32Array(v.nu),ie=new Uint8Array(v.nu),Ce=new Uint8Array(v.nu),Se=_.y+4.5;for(let ne=0;ne<ge;ne++){B&&ne%8192===0&&await B();let ve=ue.getX(ne),Ae=v.unitOf0[ve];if(Ae===65535)continue;let Qe=ve*20,K=y[Qe+11]>=.5;pe[Ae]++,Ce[Ae]||(Ce[Ae]=1,K&&y[Qe+7]>Se&&z(y[Qe+6],y[Qe+7])<.4&&(ie[Ae]=1));let fe=he.getX(ne),be=he.getY(ne),Te=he.getZ(ne);if(be<Se)continue;let Re=W(fe),nt=F(fe,Te),We=Math.floor((Re-U)/N),et=Math.floor((be-q)/N),de=Math.floor((nt-V)/N),Pe=We>=0&&et>=0&&de>=0&&We<O&&et<Y&&de<te,Ge=Pe?ee[(de*Y+et)*O+We]:0,rt=!Ge,qe=ke[ne]=ze(Qe,Ae,fe,be,Te);if(Ge>1&&qe>se[Ae]&&(se[Ae]=qe),D(Re,be)<.45){re[Ae]++;continue}K&&rt&&re[Ae]++}let Be=new Float32Array(v.nu),_e=new Uint32Array(v.nu).fill(4294967295);for(let ne=0;ne<v.n0;ne++)v.unitOf0[ne]!==65535&&(_e[v.unitOf0[ne]]=ne*20);for(let ne=0;ne<v.nu;ne++){let ve=_e[ne],Ae=v.parent[ne]===65535?4294967295:_e[v.parent[ne]];ve!==4294967295&&Ae!==4294967295&&(Be[ne]=ze(Ae,v.parent[ne],y[ve+6],y[ve+7],y[ve+8]))}return{total:pe,out:re,rootOut:ie,far:ke,leafy:se,on:Be,drawn:$,drawnNone:me,ms:Math.round(performance.now()-S)}}return{Tree:s,TREE_VOLUME:l,CROWN:A,LEAF_CUTOUT:h,LEAF_SHAPE_DECL:f,BARK_DECL:c,BARK_SHAPE:d,LEAF_SHAPE:g,bleedLeafAtlas:u,judgeTwigs:p,BARK_GIRTH:m,ready:()=>i.then(w=>{A.mask.value=w})}}var Uo={NONE:65535,ALL:1,CROSS:2,SECONDARY:4,THICK:8},Jc=["all","cross","off"],cp="cross",Gx=1314017364,Wx=288;function lp(e){let t=new DataView(e);if(t.getUint32(0,!0)!==Gx)throw new Error("tree-prune.bin: not a prune file");let n=t.getUint32(8,!0),o=t.getUint32(12,!0),a=t.getUint32(16,!0),i=[0,1,2].map(m=>t.getFloat32(20+4*m,!0)),s=[0,1].map(m=>Array.from({length:8},(d,g)=>{let p=32+m*128+g*16;return[t.getUint32(p,!0),t.getFloat32(p+4,!0),t.getFloat32(p+8,!0),t.getFloat32(p+12,!0)]})),l=Wx,h=m=>{let d=new Uint16Array(e,l,m);return l+=2*m,d},u=h(n),A=h(o),f=h(a),c=new Uint8Array(e,l,a);return l+=a,{n0:n,n1:o,nu:a,flat:i,samples:s,unitOf0:u,unitOf1:A,parent:f,flags:c,girth:new Uint8Array(e,l,n)}}function fp(e,t,n){return!e||!t||!n||t.length!==e.n0*20||n.length!==e.n1*20?!1:[t,n].every((o,a)=>e.samples[a].every(([i,s,l,h])=>Math.abs(o[i*20+6]-s)<.002&&Math.abs(o[i*20+7]-l)<.002&&Math.abs(o[i*20+8]-h)<.002))}function Ux(e,t,n,o=.5,a=5){let i=t==="all"?Uo.ALL:t==="cross"?Uo.CROSS:0,s=new Uint8Array(e.nu),l=u=>!!n&&(n.rootOut[u]||n.total[u]>0&&n.out[u]>o*n.total[u])&&(!n.drawn||n.drawn[u]<=a);for(let u=0;u<e.nu;u++)e.flags[u]&Uo.SECONDARY||(s[u]=e.flags[u]&i||l(u)?1:0);let h=new Uint8Array(e.nu);for(let u=0;u<e.nu;u++)!(e.flags[u]&Uo.SECONDARY)&&!s[u]&&e.parent[u]!==Uo.NONE&&(h[e.parent[u]]=1);for(let u=0;u<e.nu;u++)e.flags[u]&Uo.SECONDARY&&(s[u]=l(u)&&!h[u]?1:0);return s}function Ox(e,t,n,o=.3,a=25){if(!t?.far)return n;for(let i=0;i<e.nu;i++){let s=e.parent[i];!n[i]&&s!==Uo.NONE&&t.drawn[i]<=a&&t.on[i]>t.leafy[s]+o&&(n[i]=1)}return n}function qx(e,t,n,o){if(!t?.far)return null;let{far:a,on:i}=t,s=Float32Array.from(t.leafy),l=new Uint8Array(a.length);for(let h=0;h<e.nu;h++){let u=e.parent[h];!n[h]&&u!==Uo.NONE&&t.leafy[h]>0&&i[h]>s[u]&&(s[u]=i[h])}for(let h=0;h<l.length;h++){let u=e.unitOf0[o[h]];u!==Uo.NONE&&a[h]>s[u]+.05&&(l[h]=1)}return l}function $0(e,t,n,o,a=null){let i=e,s=new i.constructor(i.length),l=0,h=A=>{let f=n[t[A]];return f!==Uo.NONE&&o[f]===1},u=A=>a!==null&&a[i[A]]+a[i[A+1]]+a[i[A+2]]>0;for(let A=0;A<i.length;A+=3)!h(i[A])&&!h(i[A+1])&&!h(i[A+2])&&!u(A)&&(s[l++]=i[A],s[l++]=i[A+1],s[l++]=i[A+2]);return s.slice(0,l)}function Ap({data:e,bark:t,leaf:n,leafLod:o,leafRows:a,judge:i=()=>null,keepFull:s=!1}){let l=E=>{if(!E.isInterleavedBufferAttribute)return E.array;let B=new E.data.array.constructor(E.count);for(let r=0;r<E.count;r++)B[r]=E.getX(r);return B},h=l(t.geometry.attributes._tree_id),u=n?l(n.geometry.attributes._tree_id):null,A=t.userData.lod,f=t.geometry.index.constructor,c={near:(A?A.near:t.geometry.index).array,far:A&&A.far?A.far.array:null,leaf:n?n.geometry.index.array:null},m={bark:c.near.length/3,barkFar:c.far?c.far.length/3:0,leaf:c.leaf?c.leaf.length/3:0},d=null,g={},p=new Map,w=E=>p.has(E)?p.get(E):p.set(E,i(E)).get(E),b=E=>a[u[E]*20+18];if(s)for(let E of Jc)w(E);function v(E){if(E===d||!c)return g;let B=performance.now();d=E;let r=w(E),x=Ox(e,r,Ux(e,E,r)),y=E==="all"?Uo.ALL:E==="cross"?Uo.CROSS:0,I=qx(e,r,x,h),S=new f($0(c.near,h,e.unitOf0,x,I),1),Q=t.userData.lod;Q?(Q.near=S,c.far&&(Q.far=new f($0(c.far,h,e.unitOf0,x,I),1)),t.geometry.setIndex(Q.on==="far"&&Q.far?Q.far:Q.near)):t.geometry.setIndex(S);let T=0;n&&(n.geometry.setIndex(new n.geometry.index.constructor($0(c.leaf,u,e.unitOf1,x),1)),T=n.geometry.index.count/3,o&&o.attach(n,b,!0));let M=p.get("off")||r,k=M?M.drawnNone:0,C=k;if(M)for(let D=0;D<e.nu;D++)k+=M.drawn[D],x[D]||(C+=M.drawn[D]);let R=0,_=0,L=0,H=0;for(let D=0;D<e.nu;D++){if(e.flags[D]&Uo.SECONDARY){H+=x[D];continue}R++,_+=x[D],x[D]&&!(e.flags[D]&y)&&L++}return Object.assign(g,{mode:E,shoots:R,shootsDropped:_,judged:L,secondariesDropped:H,bark:[m.bark,S.count/3],barkFar:Q&&c.far?[m.barkFar,Q.far.count/3]:null,leaf:n?[m.leaf,T]:null,leavesDrawn:M?+(C/Math.max(k,1)).toFixed(3):null,ms:Math.round(performance.now()-B),judgeMs:r?r.ms:0}),s||(c=null),g}return{apply:v,get mode(){return d},out:g,stats:E=>p.get(E)||null}}var Xc=8;function up({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let a=Array.from({length:Xc},()=>new vt(0,0,-1e4,0)),i={uPart:{value:a},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new vt(1,1,-1,-1)}},s=-1e9,l=NaN,h=NaN,u=()=>{for(let f of a)f.set(0,0,-1e4,0);s=-1e9};function A(f,c){if(i.uPartNow.value=c,Math.hypot(f.x-l,f.z-h)>2.5&&u(),l=f.x,h=f.z,f.y-e(f.x,f.z)>2.6)a[0].w=0;else{if(c-s>t&&a[0].w>0&&Math.hypot(f.x-a[1].x,f.z-a[1].y)>.05){for(let d=Xc-1;d>1;d--)a[d].copy(a[d-1]);a[1].set(f.x,f.z,c,1),s=c}a[0].set(f.x,f.z,c,1)}let m=i.uPartBox.value;m.set(1e9,1e9,-1e9,-1e9);for(let d of a)d.w>0&&c-d.z<o&&(m.x=Math.min(m.x,d.x-n),m.y=Math.min(m.y,d.y-n),m.z=Math.max(m.z,d.x+n),m.w=Math.max(m.w,d.y+n))}return{uniforms:i,update:A,clear:u,on:i.uPartOn}}var dp=(e=.7,t=1.5)=>`
uniform vec4 uPart[${Xc}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${Xc-1}; i++) {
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
`;function hp({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:a,knobs:i}){let s=new Ot,l={base:new j(-.84,-.242,-.485).normalize(),light:null,t:.5};{let c=new QA("#ffedd2",.55);c.castShadow=!0,c.shadow.mapSize.set(4096,4096);let m=c.shadow.camera;m.left=-Ho.half,m.right=Ho.half,m.top=Ho.half,m.bottom=-Ho.half,m.near=Ho.near,m.far=Ho.far,c.shadow.bias=-8e-5,c.shadow.normalBias=.055;let d=new Ta;d.position.set(8,2,0),s.add(d),c.target=d,s.add(c),s.add(new MA("#f4f2e8","#aeb492",.45)),l.light=c,h(.5)}function h(c){l.t=c;let m=(c-.5)*Math.PI*.85,d=l.base.clone().applyAxisAngle(new j(0,1,0),m);t.value.copy(d).negate(),l.light.position.copy(d.multiplyScalar(-420)).add(l.light.target.position)}function u(c){n.value=c?1:0,o.value=c?1:0,c?e.add(s):e.remove(s)}function A(){if(!l.light)return;let c=i.shadow||4096;if(c!==l.light.shadow.mapSize.x){l.light.shadow.mapSize.set(c,c),l.light.shadow.map&&(l.light.shadow.map.dispose(),l.light.shadow.map=null);let m=4096/c;l.light.shadow.bias=-8e-5*m,l.light.shadow.normalBias=.055*m}}function f(){l.light&&(l.light.shadow.map&&(a.map.value=l.light.shadow.map.texture,a.matrix.value.copy(l.light.shadow.matrix),a.size.value.copy(l.light.shadow.mapSize)),a.on.value=s.parent===e&&l.light.shadow.map?1:0)}return{SUN:l,sunRig:s,placeSun:h,setLiveLight:u,updateShadowMapSize:A,updateShadowUniforms:f}}var $c=e=>e.userData.castIndex||e.geometry.index;function mp({renderer:e,light:t,knobs:n}){let o=e.shadowMap,a=o.render,i=e.getContext(),s=new Ot,l=new WeakSet,h=new WeakMap,u=[],A=[],f=[],c=[],m=[],d=[],g=null,p=!0,w=[],b=new Ut,v=new j,E=new tt,B=new j,r=!0,x=null,y=2,I=.1,S=3;function Q(N,P,U,q,V=!1){let O=N.geometry;if(!O||N.isInstancedMesh||N.isBatchedMesh||N.isSkinnedMesh||N.morphTargetInfluences||(!O.boundingSphere&&O.attributes.position?.array&&O.computeBoundingSphere(),!O.boundingSphere||!isFinite(O.boundingSphere.radius)||!P.camera.isOrthographicCamera))return null;b.copy(O.boundingSphere).applyMatrix4(N.matrixWorld);let Y=P.camera,te=U*Y.zoom/(Y.right-Y.left),ee=q*Y.zoom/(Y.top-Y.bottom),ae=O.attributes._flower_root&&O.attributes.flowerWind?.normalized,oe=ae||V&&!N.customDepthMaterial?.52:y+I*b.radius,Z,$;if((ae||V)&&O.boundingBox&&!O.boundingBox.isEmpty()){E.multiplyMatrices(P.matrix,N.matrixWorld);let le=E.elements;O.boundingBox.getCenter(v).applyMatrix4(E),O.boundingBox.getSize(B).multiplyScalar(.5),Z=(Math.abs(le[0])*B.x+Math.abs(le[4])*B.y+Math.abs(le[8])*B.z)*U+oe*te,$=(Math.abs(le[1])*B.x+Math.abs(le[5])*B.y+Math.abs(le[9])*B.z)*q+oe*ee}else v.copy(b.center).applyMatrix4(P.matrix),Z=(b.radius+oe)*te,$=(b.radius+oe)*ee;let me=Math.max(0,Math.floor(v.x*U-Z)-S),he=Math.min(U,Math.ceil(v.x*U+Z)+S),ue=Math.max(0,Math.floor(v.y*q-$)-S),ge=Math.min(q,Math.ceil(v.y*q+$)+S);return isFinite(me+ue+he+ge)?he>me&&ge>ue?[me,ue,he,ge]:[0,0,0,0]:null}let T=N=>(N[2]-N[0])*(N[3]-N[1]);function M(N,P){N[0]=Math.min(N[0],P[0]),N[1]=Math.min(N[1],P[1]),N[2]=Math.max(N[2],P[2]),N[3]=Math.max(N[3],P[3])}function k(N,P){if(!w.length)return 0;if(w.length===1)return T(w[0])/(N*P);let U=w[0].slice(),q=0;for(let V of w)M(U,V),q+=T(V);return w.length>1&&T(U)<=q&&(w.length=1,w[0]=U,q=T(U)),q/(N*P)}let C={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},R=()=>{},_=N=>!!(N.userData.shadowDynamic||N.customDepthMaterial&&!N.userData.shadowStatic||N.isSkinnedMesh||N.morphTargetInfluences||l.has(N));function L(N){u.length=A.length=c.length=m.length=0;let P=t.shadow;m.push(P.mapSize.x,P.mapSize.y);for(let U of P.matrix.elements)m.push(U);N.traverseVisible(U=>{if(!U.castShadow||!(U.isMesh||U.isLine||U.isPoints))return;let q=h.get(U);if(q&&!l.has(U)&&!U.matrixWorld.equals(q.matrix)&&l.add(U),_(U)){c.push(U);return}u.push(U);let V=U.geometry,O=Array.isArray(U.material)?U.material:[U.material];q&&q.index!==$c(U)&&A.push(U),m.push(U,V,V.drawRange.start,V.drawRange.count,U.frustumCulled,U.customDepthMaterial);for(let Y of O)m.push(Y,Y.visible,Y.side,Y.shadowSide,Y.alphaTest,Y.map,Y.alphaMap)}),C.staticCasters=u.length,C.dynamicCasters=c.length}let H=N=>N.isMesh&&!N.isInstancedMesh&&!N.isBatchedMesh&&!Array.isArray(N.material)&&!N.material.displacementMap&&(!N.customDepthMaterial||N.customDepthMaterial.userData.warped);function D(N,P,U){let q=null;for(let V of A){let O=V.userData.lod,Y=h.get(V).index,te=$c(V);if(!H(V)||!O||!O.far||!(Y===O.far&&te===O.near||Y===O.near&&te===O.far))return null;let ee=Q(V,N,P,U,!0);if(!ee||!T(ee))return null;q?M(q,ee):q=ee}return q&&T(q)<.5*P*U?q:null}let z=()=>{if(m.length!==d.length)return!0;for(let N=0;N<m.length;N++)if(m[N]!==d[N])return!0;return!1},G=(N,P)=>{let U=new wr(N,P,{minFilter:On,magFilter:On});return U.texture.name="sun.shadowCache",U},W=(N,P)=>{let U=e.info.render,q=U.triangles,V=U.calls;N(),P.tris=U.triangles-q,P.calls=U.calls-V};return o.render=function(N,P,U){let q=n.shadowCache===!1||this.type===qf;if(q&&g&&(g.dispose(),g=null,d.length=0),q||!this.enabled||!this.autoUpdate&&!this.needsUpdate||N.length!==1||N[0]!==t)return a.call(this,N,P,U);let V=t.shadow,O=V.mapSize.x,Y=V.mapSize.y,te=e.getRenderTarget(),ee=e.getActiveCubeFace(),ae=e.getActiveMipmapLevel();if(V.map||(V.map=G(O,Y),V.map.texture.name=t.name+".shadowMap",V.camera.updateProjectionMatrix()),V.updateMatrices(t),(!g||g.width!==O||g.height!==Y)&&(g&&g.dispose(),g=G(O,Y),p=!0,C.reason="size"),L(P),z()&&(p=!0,C.reason=C.reason||"casters"),p||A.length){let ue=p||n.shadowPartial===!1?null:D(V,O,Y);if(ue){let[le,Me,ze,ke]=ue;g.scissor.set(le,Me,ze-le,ke-Me),g.scissorTest=!0;for(let se of u){let pe=H(se)&&Q(se,V,O,Y,!0);pe&&(pe[0]>=ze||pe[1]>=ke||pe[2]<=le||pe[3]<=Me)&&f.push(se)}}let ge=V.map;V.map=g;for(let le of c)le.castShadow=!1;for(let le of f)le.castShadow=!1;try{this.needsUpdate=!0,W(()=>a.call(this,N,P,U),C.build)}finally{for(let le of c)le.castShadow=!0;for(let le of f)le.castShadow=!0;f.length=0,V.map=ge,g.scissorTest=!1}for(let le of u){let Me=h.get(le);Me?(Me.matrix.copy(le.matrixWorld),Me.index=$c(le)):h.set(le,{matrix:le.matrixWorld.clone(),index:$c(le)})}d.length=0;for(let le of m)d.push(le);p=!1,C.builds++,C.builtAt=performance.now(),C.lastReason=C.reason||"indices",C.reason="",ue?w.push(ue):r=!0}let oe=r||n.shadowPartial===!1||V.map!==x?1:k(O,Y),Z=oe>.5;x=V.map,C.copied=Z?1:oe,e.setRenderTarget(V.map);let $=e.properties,me=e.state;if(me.setScissorTest(!1),me.bindFramebuffer(i.READ_FRAMEBUFFER,$.get(g).__webglFramebuffer),me.bindFramebuffer(i.DRAW_FRAMEBUFFER,$.get(V.map).__webglFramebuffer),Z)i.blitFramebuffer(0,0,O,Y,0,0,O,Y,i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT,i.NEAREST);else for(let ue of w)i.blitFramebuffer(ue[0],ue[1],ue[2],ue[3],ue[0],ue[1],ue[2],ue[3],i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT,i.NEAREST);me.bindFramebuffer(i.READ_FRAMEBUFFER,null),me.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),w.length=0,r=!1;for(let ue of c){let ge=Q(ue,V,O,Y);if(!ge){r=!0;break}T(ge)&&w.push(ge)}s.children=c;let he=e.clear;e.clear=R;try{this.needsUpdate=!0,W(()=>a.call(this,N,s,U),C.frame)}finally{e.clear=he,s.children=[]}e.setRenderTarget(te,ee,ae),this.needsUpdate=!1},{stats:C,invalidate:(N="invalidate")=>{p=!0,C.reason=N},get cache(){return g}}}function pp(e,t,n){if(!n.bbox||t.x<=0||!e.isPerspectiveCamera)return!1;let o=e.projectionMatrix.elements;if(!(o[0]>0&&o[5]>0)||o[1]||o[4])return!1;e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements,i=a[0]/o[0],s=a[4]/o[5];if(!(-a[8]+i*o[8]+s*o[9]>Math.abs(i)+Math.abs(s)))return!1;let h=0;for(let A of n.uBranch.value)h=Math.max(h,A.length());let u=5+2*n.uTrunk.value.length()+4*h;return a[12]>n.bbox.max.x+u}var gp={type:"change"},Z0={type:"start"},vp={type:"end"},Zc=new Mi,xp=new Ri,Vx=Math.cos(70*Rt.DEG2RAD),el=class extends AA{constructor(t,n){super(),this.object=t,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Pr.ROTATE,MIDDLE:Pr.DOLLY,RIGHT:Pr.PAN},this.touches={ONE:Gr.ROTATE,TWO:Gr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return l.phi},this.getAzimuthalAngle=function(){return l.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(K){K.addEventListener("keydown",re),this._domElementKeyEvents=K},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",re),this._domElementKeyEvents=null},this.saveState=function(){o.target0.copy(o.target),o.position0.copy(o.object.position),o.zoom0=o.object.zoom},this.reset=function(){o.target.copy(o.target0),o.object.position.copy(o.position0),o.object.zoom=o.zoom0,o.object.updateProjectionMatrix(),o.dispatchEvent(gp),o.update(),i=a.NONE},this.update=(function(){let K=new j,fe=new eo().setFromUnitVectors(t.up,new j(0,1,0)),be=fe.clone().invert(),Te=new j,Re=new eo,nt=new j,We=2*Math.PI;return function(de=null){let Pe=o.object.position;K.copy(Pe).sub(o.target),K.applyQuaternion(fe),l.setFromVector3(K),o.autoRotate&&i===a.NONE&&T(S(de)),o.enableDamping?(l.theta+=h.theta*o.dampingFactor,l.phi+=h.phi*o.dampingFactor):(l.theta+=h.theta,l.phi+=h.phi);let Ge=o.minAzimuthAngle,rt=o.maxAzimuthAngle;isFinite(Ge)&&isFinite(rt)&&(Ge<-Math.PI?Ge+=We:Ge>Math.PI&&(Ge-=We),rt<-Math.PI?rt+=We:rt>Math.PI&&(rt-=We),Ge<=rt?l.theta=Math.max(Ge,Math.min(rt,l.theta)):l.theta=l.theta>(Ge+rt)/2?Math.max(Ge,l.theta):Math.min(rt,l.theta)),l.phi=Math.max(o.minPolarAngle,Math.min(o.maxPolarAngle,l.phi)),l.makeSafe(),o.enableDamping===!0?o.target.addScaledVector(A,o.dampingFactor):o.target.add(A),o.target.sub(o.cursor),o.target.clampLength(o.minTargetRadius,o.maxTargetRadius),o.target.add(o.cursor);let qe=!1;if(o.zoomToCursor&&r||o.object.isOrthographicCamera)l.radius=D(l.radius);else{let mt=l.radius;l.radius=D(l.radius*u),qe=mt!=l.radius}if(K.setFromSpherical(l),K.applyQuaternion(be),Pe.copy(o.target).add(K),o.object.lookAt(o.target),o.enableDamping===!0?(h.theta*=1-o.dampingFactor,h.phi*=1-o.dampingFactor,A.multiplyScalar(1-o.dampingFactor)):(h.set(0,0,0),A.set(0,0,0)),o.zoomToCursor&&r){let mt=null;if(o.object.isPerspectiveCamera){let dt=K.length();mt=D(dt*u);let Pt=dt-mt;o.object.position.addScaledVector(E,Pt),o.object.updateMatrixWorld(),qe=!!Pt}else if(o.object.isOrthographicCamera){let dt=new j(B.x,B.y,0);dt.unproject(o.object);let Pt=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),o.object.updateProjectionMatrix(),qe=Pt!==o.object.zoom;let At=new j(B.x,B.y,0);At.unproject(o.object),o.object.position.sub(At).add(dt),o.object.updateMatrixWorld(),mt=K.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),o.zoomToCursor=!1;mt!==null&&(this.screenSpacePanning?o.target.set(0,0,-1).transformDirection(o.object.matrix).multiplyScalar(mt).add(o.object.position):(Zc.origin.copy(o.object.position),Zc.direction.set(0,0,-1).transformDirection(o.object.matrix),Math.abs(o.object.up.dot(Zc.direction))<Vx?t.lookAt(o.target):(xp.setFromNormalAndCoplanarPoint(o.object.up,o.target),Zc.intersectPlane(xp,o.target))))}else if(o.object.isOrthographicCamera){let mt=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),mt!==o.object.zoom&&(o.object.updateProjectionMatrix(),qe=!0)}return u=1,r=!1,qe||Te.distanceToSquared(o.object.position)>s||8*(1-Re.dot(o.object.quaternion))>s||nt.distanceToSquared(o.target)>s?(o.dispatchEvent(gp),Te.copy(o.object.position),Re.copy(o.object.quaternion),nt.copy(o.target),!0):!1}})(),this.dispose=function(){o.domElement.removeEventListener("contextmenu",Se),o.domElement.removeEventListener("pointerdown",he),o.domElement.removeEventListener("pointercancel",ge),o.domElement.removeEventListener("wheel",ze),o.domElement.removeEventListener("pointermove",ue),o.domElement.removeEventListener("pointerup",ge),o.domElement.getRootNode().removeEventListener("keydown",se,{capture:!0}),o._domElementKeyEvents!==null&&(o._domElementKeyEvents.removeEventListener("keydown",re),o._domElementKeyEvents=null)};let o=this,a={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},i=a.NONE,s=1e-6,l=new Rl,h=new Rl,u=1,A=new j,f=new Fe,c=new Fe,m=new Fe,d=new Fe,g=new Fe,p=new Fe,w=new Fe,b=new Fe,v=new Fe,E=new j,B=new Fe,r=!1,x=[],y={},I=!1;function S(K){return K!==null?2*Math.PI/60*o.autoRotateSpeed*K:2*Math.PI/60/60*o.autoRotateSpeed}function Q(K){let fe=Math.abs(K*.01);return Math.pow(.95,o.zoomSpeed*fe)}function T(K){h.theta-=K}function M(K){h.phi-=K}let k=(function(){let K=new j;return function(be,Te){K.setFromMatrixColumn(Te,0),K.multiplyScalar(-be),A.add(K)}})(),C=(function(){let K=new j;return function(be,Te){o.screenSpacePanning===!0?K.setFromMatrixColumn(Te,1):(K.setFromMatrixColumn(Te,0),K.crossVectors(o.object.up,K)),K.multiplyScalar(be),A.add(K)}})(),R=(function(){let K=new j;return function(be,Te){let Re=o.domElement;if(o.object.isPerspectiveCamera){let nt=o.object.position;K.copy(nt).sub(o.target);let We=K.length();We*=Math.tan(o.object.fov/2*Math.PI/180),k(2*be*We/Re.clientHeight,o.object.matrix),C(2*Te*We/Re.clientHeight,o.object.matrix)}else o.object.isOrthographicCamera?(k(be*(o.object.right-o.object.left)/o.object.zoom/Re.clientWidth,o.object.matrix),C(Te*(o.object.top-o.object.bottom)/o.object.zoom/Re.clientHeight,o.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),o.enablePan=!1)}})();function _(K){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u/=K:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function L(K){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u*=K:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function H(K,fe){if(!o.zoomToCursor)return;r=!0;let be=o.domElement.getBoundingClientRect(),Te=K-be.left,Re=fe-be.top,nt=be.width,We=be.height;B.x=Te/nt*2-1,B.y=-(Re/We)*2+1,E.set(B.x,B.y,1).unproject(o.object).sub(o.object.position).normalize()}function D(K){return Math.max(o.minDistance,Math.min(o.maxDistance,K))}function z(K){f.set(K.clientX,K.clientY)}function G(K){H(K.clientX,K.clientX),w.set(K.clientX,K.clientY)}function W(K){d.set(K.clientX,K.clientY)}function F(K){c.set(K.clientX,K.clientY),m.subVectors(c,f).multiplyScalar(o.rotateSpeed);let fe=o.domElement;T(2*Math.PI*m.x/fe.clientHeight),M(2*Math.PI*m.y/fe.clientHeight),f.copy(c),o.update()}function N(K){b.set(K.clientX,K.clientY),v.subVectors(b,w),v.y>0?_(Q(v.y)):v.y<0&&L(Q(v.y)),w.copy(b),o.update()}function P(K){g.set(K.clientX,K.clientY),p.subVectors(g,d).multiplyScalar(o.panSpeed),R(p.x,p.y),d.copy(g),o.update()}function U(K){H(K.clientX,K.clientY),K.deltaY<0?L(Q(K.deltaY)):K.deltaY>0&&_(Q(K.deltaY)),o.update()}function q(K){let fe=!1;switch(K.code){case o.keys.UP:K.ctrlKey||K.metaKey||K.shiftKey?M(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):R(0,o.keyPanSpeed),fe=!0;break;case o.keys.BOTTOM:K.ctrlKey||K.metaKey||K.shiftKey?M(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):R(0,-o.keyPanSpeed),fe=!0;break;case o.keys.LEFT:K.ctrlKey||K.metaKey||K.shiftKey?T(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):R(o.keyPanSpeed,0),fe=!0;break;case o.keys.RIGHT:K.ctrlKey||K.metaKey||K.shiftKey?T(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):R(-o.keyPanSpeed,0),fe=!0;break}fe&&(K.preventDefault(),o.update())}function V(K){if(x.length===1)f.set(K.pageX,K.pageY);else{let fe=Ae(K),be=.5*(K.pageX+fe.x),Te=.5*(K.pageY+fe.y);f.set(be,Te)}}function O(K){if(x.length===1)d.set(K.pageX,K.pageY);else{let fe=Ae(K),be=.5*(K.pageX+fe.x),Te=.5*(K.pageY+fe.y);d.set(be,Te)}}function Y(K){let fe=Ae(K),be=K.pageX-fe.x,Te=K.pageY-fe.y,Re=Math.sqrt(be*be+Te*Te);w.set(0,Re)}function te(K){o.enableZoom&&Y(K),o.enablePan&&O(K)}function ee(K){o.enableZoom&&Y(K),o.enableRotate&&V(K)}function ae(K){if(x.length==1)c.set(K.pageX,K.pageY);else{let be=Ae(K),Te=.5*(K.pageX+be.x),Re=.5*(K.pageY+be.y);c.set(Te,Re)}m.subVectors(c,f).multiplyScalar(o.rotateSpeed);let fe=o.domElement;T(2*Math.PI*m.x/fe.clientHeight),M(2*Math.PI*m.y/fe.clientHeight),f.copy(c)}function oe(K){if(x.length===1)g.set(K.pageX,K.pageY);else{let fe=Ae(K),be=.5*(K.pageX+fe.x),Te=.5*(K.pageY+fe.y);g.set(be,Te)}p.subVectors(g,d).multiplyScalar(o.panSpeed),R(p.x,p.y),d.copy(g)}function Z(K){let fe=Ae(K),be=K.pageX-fe.x,Te=K.pageY-fe.y,Re=Math.sqrt(be*be+Te*Te);b.set(0,Re),v.set(0,Math.pow(b.y/w.y,o.zoomSpeed)),_(v.y),w.copy(b);let nt=(K.pageX+fe.x)*.5,We=(K.pageY+fe.y)*.5;H(nt,We)}function $(K){o.enableZoom&&Z(K),o.enablePan&&oe(K)}function me(K){o.enableZoom&&Z(K),o.enableRotate&&ae(K)}function he(K){o.enabled!==!1&&(x.length===0&&(o.domElement.setPointerCapture(K.pointerId),o.domElement.addEventListener("pointermove",ue),o.domElement.addEventListener("pointerup",ge)),!ne(K)&&(Be(K),K.pointerType==="touch"?ie(K):le(K)))}function ue(K){o.enabled!==!1&&(K.pointerType==="touch"?Ce(K):Me(K))}function ge(K){switch(_e(K),x.length){case 0:o.domElement.releasePointerCapture(K.pointerId),o.domElement.removeEventListener("pointermove",ue),o.domElement.removeEventListener("pointerup",ge),o.dispatchEvent(vp),i=a.NONE;break;case 1:let fe=x[0],be=y[fe];ie({pointerId:fe,pageX:be.x,pageY:be.y});break}}function le(K){let fe;switch(K.button){case 0:fe=o.mouseButtons.LEFT;break;case 1:fe=o.mouseButtons.MIDDLE;break;case 2:fe=o.mouseButtons.RIGHT;break;default:fe=-1}switch(fe){case Pr.DOLLY:if(o.enableZoom===!1)return;G(K),i=a.DOLLY;break;case Pr.ROTATE:if(K.ctrlKey||K.metaKey||K.shiftKey){if(o.enablePan===!1)return;W(K),i=a.PAN}else{if(o.enableRotate===!1)return;z(K),i=a.ROTATE}break;case Pr.PAN:if(K.ctrlKey||K.metaKey||K.shiftKey){if(o.enableRotate===!1)return;z(K),i=a.ROTATE}else{if(o.enablePan===!1)return;W(K),i=a.PAN}break;default:i=a.NONE}i!==a.NONE&&o.dispatchEvent(Z0)}function Me(K){switch(i){case a.ROTATE:if(o.enableRotate===!1)return;F(K);break;case a.DOLLY:if(o.enableZoom===!1)return;N(K);break;case a.PAN:if(o.enablePan===!1)return;P(K);break}}function ze(K){o.enabled===!1||o.enableZoom===!1||i!==a.NONE||(K.preventDefault(),o.dispatchEvent(Z0),U(ke(K)),o.dispatchEvent(vp))}function ke(K){let fe=K.deltaMode,be={clientX:K.clientX,clientY:K.clientY,deltaY:K.deltaY};switch(fe){case 1:be.deltaY*=16;break;case 2:be.deltaY*=100;break}return K.ctrlKey&&!I&&(be.deltaY*=10),be}function se(K){K.key==="Control"&&(I=!0,o.domElement.getRootNode().addEventListener("keyup",pe,{passive:!0,capture:!0}))}function pe(K){K.key==="Control"&&(I=!1,o.domElement.getRootNode().removeEventListener("keyup",pe,{passive:!0,capture:!0}))}function re(K){o.enabled===!1||o.enablePan===!1||q(K)}function ie(K){switch(ve(K),x.length){case 1:switch(o.touches.ONE){case Gr.ROTATE:if(o.enableRotate===!1)return;V(K),i=a.TOUCH_ROTATE;break;case Gr.PAN:if(o.enablePan===!1)return;O(K),i=a.TOUCH_PAN;break;default:i=a.NONE}break;case 2:switch(o.touches.TWO){case Gr.DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;te(K),i=a.TOUCH_DOLLY_PAN;break;case Gr.DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;ee(K),i=a.TOUCH_DOLLY_ROTATE;break;default:i=a.NONE}break;default:i=a.NONE}i!==a.NONE&&o.dispatchEvent(Z0)}function Ce(K){switch(ve(K),i){case a.TOUCH_ROTATE:if(o.enableRotate===!1)return;ae(K),o.update();break;case a.TOUCH_PAN:if(o.enablePan===!1)return;oe(K),o.update();break;case a.TOUCH_DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;$(K),o.update();break;case a.TOUCH_DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;me(K),o.update();break;default:i=a.NONE}}function Se(K){o.enabled!==!1&&K.preventDefault()}function Be(K){x.push(K.pointerId)}function _e(K){delete y[K.pointerId];for(let fe=0;fe<x.length;fe++)if(x[fe]==K.pointerId){x.splice(fe,1);return}}function ne(K){for(let fe=0;fe<x.length;fe++)if(x[fe]==K.pointerId)return!0;return!1}function ve(K){let fe=y[K.pointerId];fe===void 0&&(fe=new Fe,y[K.pointerId]=fe),fe.set(K.pageX,K.pageY)}function Ae(K){let fe=K.pointerId===x[0]?x[1]:x[0];return y[fe]}o.domElement.addEventListener("contextmenu",Se),o.domElement.addEventListener("pointerdown",he),o.domElement.addEventListener("pointercancel",ge),o.domElement.addEventListener("wheel",ze,{passive:!1}),o.domElement.getRootNode().addEventListener("keydown",se,{passive:!0,capture:!0}),this.update()}};var Kx=18/36;function tl(e){return 2*Math.atan(Kx/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(tl(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var ef=-.135;function Yx(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(ef+t*(-.2068-ef))*n}var yp=.122,T6={w:3840,h:1600,ax:3840*(.5-ef),ay:1600*(.5+yp)};function wp({canvas:e}){let t=new Qi(tl(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:yp};function o(){t.setViewOffset(innerWidth,innerHeight,Yx(innerWidth/innerHeight)*innerWidth,-n.shift*innerHeight,innerWidth,innerHeight)}o();let a=new j(3,4.45,120),i=new j(8,4.45,0);t.position.copy(a);let s=new el(t,e);s.target.copy(i),s.enableDamping=!0,s.dampingFactor=.06,s.minDistance=6,s.maxDistance=320,s.maxPolarAngle=Math.PI*.495;let l=null,h=()=>{};function u(g){l=g.FLY,h=()=>g.syncFromCamera()}function A(g,p,w,b,v,E){return t.position.set(g,p,w),t.lookAt(b,v,E),h(),{eye:t.position.toArray(),yaw:l.yaw,pitch:l.pitch}}function f(g){if(l.on=g==="fly",l.on)s.update(),h(),s.enabled=!1;else{let w=new j;t.getWorldDirection(w),s.target.copy(t.position).addScaledVector(w,60),t.rotation.z=0,t.fov=l.fov0,o(),s.enabled=!0,s.update()}let p=document.getElementById("c-cam");p&&p.value!==g&&(p.value=g)}function c(){s.enabled=!1,t.position.copy(a),s.target.copy(i),t.up.set(0,1,0),t.lookAt(i),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=l.fov0=tl(t.aspect),o(),t.updateProjectionMatrix(),l.on=!0,h();let g=document.getElementById("c-cam");g&&(g.value="fly")}let m=1.33;function d(){c(),t.position.lerpVectors(i,a,m),s.target.copy(i)}return{camera:t,controls:s,heroFov:tl,HORIZON:n,applyHorizon:o,HERO_POS:a,HERO_TARGET:i,DEFAULT_PULLBACK:m,LOOKAT:A,setCamMode:f,restoreHero:c,restoreDefault:d,bindFly:u}}var xo=.008333333333333333,jx=xo*xo,tf=Math.exp(-.7*xo),Jx=28,Ai=class{constructor({nx:t,ny:n,positions:o,pins:a}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let u of a)this.inv[u]=0;this.pins=a;let i=[];this.accumulator=0,this.time=0;let s=(u,A,f)=>{let c=Math.hypot(...[0,1,2].map(m=>o[u*3+m]-o[A*3+m]));i.push({a:u,b:A,length:c,compliance:f})};for(let u=0;u<n;u++)for(let A=0;A<t;A++){let f=u*t+A;A+1<t&&s(f,f+1,1e-8),u+1<n&&s(f,f+t,1e-8),A+1<t&&u+1<n&&(s(f,f+t+1,5e-8),s(f+1,f+t,5e-8)),A+2<t&&s(f,f+2,2e-4),u+2<n&&s(f,f+2*t,2e-4)}let l=i.filter(u=>this.inv[u.a]+this.inv[u.b]>0),h=l.length;this.ends=new Int32Array(h*2),this.length=new Float64Array(h),this.alpha=new Float64Array(h),this.lambda=new Float64Array(h),this.share=new Float64Array(h),this.give=new Float64Array(h*2),l.forEach((u,A)=>{this.give[A*2]=this.inv[u.a],this.give[A*2+1]=this.inv[u.b],this.ends[A*2]=u.a*3,this.ends[A*2+1]=u.b*3,this.length[A]=u.length,this.alpha[A]=u.compliance/jx,this.share[A]=1/(this.inv[u.a]+this.inv[u.b]+this.alpha[A])}),this.taut=i.filter(u=>u.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let u=0;u<this.inv.length;u++){let A=a[0],f=1/0;for(let c of a){let m=Math.hypot(...[0,1,2].map(d=>o[u*3+d]-o[c*3+d]));m<f&&(f=m,A=c)}this.tetherPin[u]=A*3,this.tetherLength[u]=f*1.015}}step(t,n,o=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=xo;)this.substep(n,o),this.accumulator-=xo}substep(t,n){let{x:o,previous:a,velocity:i,inv:s,rest:l,nx:h,ny:u}=this,A=s.length;a.set(o),this.time+=xo;let f=this.time*2.6,c=this.time*4.3;for(let r=0,x=0,y=0;r<A;r++,++y===h&&(y=0,x++)){let I=r*3;if(!s[r]){o[I]=l[I],o[I+1]=l[I+1],o[I+2]=l[I+2],i[I]=i[I+1]=i[I+2]=0;continue}let S=y>0?I-3:I,Q=y+1<h?I+3:I,T=x>0?I-3*h:I,M=x+1<u?I+3*h:I,k=a[Q]-a[S],C=a[Q+1]-a[S+1],R=a[Q+2]-a[S+2],_=a[M]-a[T],L=a[M+1]-a[T+1],H=a[M+2]-a[T+2],D=C*H-R*L,z=R*_-k*H,G=k*L-C*_,W=Math.sqrt(D*D+z*z+G*G)||1;D/=W,z/=W,G/=W;let F=t(a[I],a[I+1],a[I+2]),N=F[0],P=F[1],U=N-i[I],q=-i[I+1],V=P-i[I+2],O=U*D+q*z+V*G,Y=Math.sqrt(N*N+P*P),te=Math.max(0,Math.min(1,(3.5-Y)/1.5)),ee=1+3*te*te*(3-2*te),ae=l[I]*.72+l[I+2]*.61,oe=te*Math.min(1.3,Y*1.35)*(.72*Math.sin(f+ae+l[I+1]*.65)+.28*Math.sin(c+ae*1.7-l[I+1]*1.2)),Z=O+oe,$=Math.max(-28,Math.min(28,1.05*ee*Z*Math.abs(Z))),me=(.06+.18*Math.min(10,Math.sqrt(U*U+q*q+V*V)))*(1+1.8*te);i[I]=(i[I]+($*D+me*(U-O*D))*xo)*tf,i[I+1]=(i[I+1]+($*z+me*(q-O*z)-9.81)*xo)*tf,i[I+2]=(i[I+2]+($*G+me*(V-O*G))*xo)*tf,o[I]+=i[I]*xo,o[I+1]+=i[I+1]*xo,o[I+2]+=i[I+2]*xo}let{ends:m,give:d,length:g,alpha:p,lambda:w,share:b,tetherPin:v,tetherLength:E}=this,B=g.length;w.fill(0);for(let r=0;r<Jx;r++){for(let x=0;x<B;x++){let y=m[x*2],I=m[x*2+1],S=o[I]-o[y],Q=o[I+1]-o[y+1],T=o[I+2]-o[y+2],M=Math.sqrt(S*S+Q*Q+T*T)||1e-9,k=(g[x]-M-p[x]*w[x])*b[x];w[x]+=k;let C=k/M,R=d[x*2]*C,_=d[x*2+1]*C;o[y]-=R*S,o[y+1]-=R*Q,o[y+2]-=R*T,o[I]+=_*S,o[I+1]+=_*Q,o[I+2]+=_*T}for(let x=0;x<A;x++)if(s[x]){let y=x*3,I=v[x],S=E[x],Q=o[y]-l[I],T=o[y+1]-l[I+1],M=o[y+2]-l[I+2],k=Q*Q+T*T+M*M;if(k>S*S){let C=S/Math.sqrt(k);o[y]=l[I]+Q*C,o[y+1]=l[I+1]+T*C,o[y+2]=l[I+2]+M*C}o[y+1]<n&&(o[y+1]=n)}}for(let r=0;r<A;r++)if(s[r]){let x=r*3;i[x]=(o[x]-a[x])/xo,i[x+1]=(o[x+1]-a[x+1])/xo,i[x+2]=(o[x+2]-a[x+2])/xo}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function Ep(e,t){let n=new Map,o=[],a=new Float64Array(e.length);for(let i=0;i<t.length;i+=3){let[s,l,h]=[t[i]*3,t[i+1]*3,t[i+2]*3],u=(f,c,m)=>e[f+m]-e[c+m],A=[0,1,2].map(f=>{let c=(f+1)%3,m=(f+2)%3;return u(h,l,c)*u(s,l,m)-u(h,l,m)*u(s,l,c)});for(let f of[s,l,h])for(let c=0;c<3;c++)a[f+c]+=A[c]}for(let i=0;i<a.length;i+=3){let s=1/(Math.hypot(a[i],a[i+1],a[i+2])||1);a[i]*=s,a[i+1]*=s,a[i+2]*=s}for(let i=0;i<e.length/3;i++){let s=Math.round(e[i*3]*2e4)+","+Math.round(e[i*3+1]*2e4)+","+Math.round(e[i*3+2]*2e4),l=n.get(s);if(!l){n.set(s,[[i]]);continue}let h=l.find(([u])=>a[u*3]*a[i*3]+a[u*3+1]*a[i*3+1]+a[u*3+2]*a[i*3+2]>.15);h?h.push(i):l.push([i])}for(let i of n.values())for(let s of i)s.length>1&&o.push(s.length,...s);return Int32Array.from(o)}function bp(e,t){for(let n=0;n<t.length;n+=t[n]+1){let o=0,a=0,i=0,s=n+1+t[n];for(let h=n+1;h<s;h++){let u=t[h]*3;o+=e[u],a+=e[u+1],i+=e[u+2]}let l=1/(Math.sqrt(o*o+a*a+i*i)||1);o*=l,a*=l,i*=l;for(let h=n+1;h<s;h++){let u=t[h]*3;e[u]=o,e[u+1]=a,e[u+2]=i}}}function Xx(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),a=new Int32Array(4*o.length),i=new Float64Array(a.length),s=new Float64Array(o.length);for(let l=0;l<o.length;l++){let h=n[l];o[l]=h.id,s[l]=h.blend,a.set(h.keys,l*4),i.set(h.weights,l*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:a,weights:i,blend:s}})}var $x=1/30;function Bp(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let a=this.bind(o);for(;!a.next().done;);},async prepare(o,a){let i=this.bind(o),s=performance.now();for(;!i.next().done;)performance.now()-s<4||(await a(),s=performance.now())},*bind(o){let a=o.geometry,i=a.attributes.position,s=Float32Array.from(i.array),l=i.count;o.updateWorldMatrix(!0,!1);for(let C=0;C<l;C++)s[C*3+1]=-i.getZ(C),s[C*3+2]=i.getY(C);let h=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),u=new e.Vector3(1,0,0).transformDirection(h),A=new e.Vector3(u.z,0,-u.x),f=C=>.208+.12*C*C,c=new Uint8Array(l),m=Int32Array.from({length:l},(C,R)=>R),d=C=>{for(;m[C]!==C;)m[C]=m[m[C]],C=m[C];return C},g=(C,R)=>{c[C]&&c[R]&&(m[d(C)]=d(R))},p=new Map;for(let C=0;C<l;C++){C%2048||(yield);let R=s[C*3],_=s[C*3+2];if(c[C]=Math.abs(R)<.858&&_<f(R)-.012,!c[C])continue;let L=R>.704?1:0,H=Math.round(R*1e4),D=Math.round(s[C*3+1]*1e4),z=Math.round(_*1e4),G=Math.abs(H)<5e4&&Math.abs(D)<5e4&&Math.abs(z)<5e4?(((H+5e4)*100001+(D+5e4))*100001+(z+5e4))*2+L:`${H},${D},${z},${L}`;p.has(G)?g(C,p.get(G)):p.set(G,C)}let w=a.index?.array||Uint32Array.from({length:l},(C,R)=>R);for(let C=0;C<w.length;C+=3)for(let R=0;R<3;R++){!R&&!(C%6144)&&(yield);let _=w[C+R],L=w[C+(R+1)%3];s[_*3]>.704==s[L*3]>.704&&g(_,L)}let b=new Map;for(let C=0;C<l;C++){if(C%4096||(yield),!c[C])continue;let R=d(C);b.has(R)||b.set(R,[]),b.get(R).push(C)}let v=[...b.values()].filter(C=>C.length>150),E=.004,B=.003,r=new Map,x=new Uint8Array(l),y=(C,R,_)=>Math.abs(C)<5e4&&Math.abs(R)<5e4&&Math.abs(_)<5e4?((C+5e4)*100001+(R+5e4))*100001+(_+5e4):`${C},${R},${_}`,I=0;for(let C=0;C<v.length;C++)for(let R of v[C]){I++%1024||(yield),x[R]=1;let _=y(Math.floor(s[R*3]/E),Math.floor(s[R*3+1]/E),Math.floor(s[R*3+2]/E));r.has(_)||r.set(_,[]),r.get(_).push({id:R,garment:C})}for(let C=0;C<l;C++)if(c[C]&&!x[C]){I++%384||(yield);let R=s[C*3],_=s[C*3+1],L=s[C*3+2],H=Math.floor(R/E),D=Math.floor(_/E),z=Math.floor(L/E),G=-1,W=B*B;for(let F=-1;F<=1;F++)for(let N=-1;N<=1;N++)for(let P=-1;P<=1;P++)for(let U of r.get(y(H+F,D+N,z+P))||[]){let q=U.id*3,V=R-s[q],O=_-s[q+1],Y=L-s[q+2],te=V*V+O*O+Y*Y;te<W&&(W=te,G=U.garment)}G>=0&&v[G].push(C)}yield,g0(o),a.computeBoundingSphere(),o.boundingSphere=a.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let S=new Int8Array(l).fill(-1);v.forEach((C,R)=>{for(let _ of C)S[_]=R});let Q=this.line=B1(a,C=>S[C]>=0);a.index&&a.setIndex(Q.thin(a.index)),this.position=a.attributes.position,this.normal=a.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let T=[];for(let C of v){let R=1/0,_=-1/0,L=1/0;for(let U of C)R=Math.min(R,s[U*3]),_=Math.max(_,s[U*3]),L=Math.min(L,s[U*3+2]);let H=h.getMaxScaleOnAxis(),D=(_-R)*H,z=Math.max(5,Math.ceil(D/.09)+1),G=Math.max(5,Math.ceil((f((R+_)/2)-L)*H/.09)+1),W=[],F=new e.Vector3;for(let U=0;U<G;U++)for(let q=0;q<z;q++){let V=R+(_-R)*q/(z-1),O=U/(G-1);F.set(V,0,f(V)+(L-f(V))*O).applyMatrix4(h),W.push(...F.toArray())}let N=new Ai({nx:z,ny:G,positions:W,pins:[0,z-1]}),P=[];for(let U of C){I++%1024||(yield);let q=s[U*3],V=s[U*3+2],O=Math.max(0,Math.min(z-1.00001,(q-R)/(_-R)*(z-1))),Y=Math.max(0,Math.min(G-1.00001,(f(q)-V)/(f(q)-L)*(G-1))),te=Math.floor(O),ee=Math.floor(Y),ae=O-te,oe=Y-ee,Z=[ee*z+te,ee*z+te+1,(ee+1)*z+te,(ee+1)*z+te+1],$=[(1-ae)*(1-oe),ae*(1-oe),(1-ae)*oe,ae*oe],me=(f(q)-V)*H,he=Math.min(1,Math.max(0,(me-.03)/.09));P.push({id:U,keys:Z,weights:$,blend:he})}this.garments.push({patch:N,binding:P,normal:A}),T.push({ids:C,w:(_-R)*H,x:(R+_)/2,at:U=>[(s[U*3]-R)*H,(f(s[U*3])-s[U*3+2])*H]})}yield;let M=x1(l,T.sort((C,R)=>C.x-R.x),a.index?.array),k=T.map(C=>{let R=Math.ceil(C.w*100)+1,_=new Float64Array(R),L=new Uint16Array(R);for(let H of C.ids)if(M[H*4+1]<900){let z=Math.min(R-1,Math.floor(M[H*4]/100));_[z]+=M[H*4+2],L[z]++}return H=>{let D=H*100-.5,z=Math.floor(D),G=W=>{for(let F=0;F<9;F++)for(let N of[W-F,W+F])if(N>=0&&N<R&&L[N])return _[N]/L[N];return 0};return G(z)+(G(z+1)-G(z))*(D-z)}});for(let C of Q.strays){let R=-1,_=null,L=.1;T.forEach((H,D)=>{let z=H.at(C),G=Math.max(-z[0],z[0]-H.w,0);(G<L||G===L&&R>=0&&H.w<T[R].w)&&(L=G,R=D,_=[Math.min(H.w,Math.max(0,z[0])),Math.max(0,z[1])])}),R>=0&&(M[C*4]=_[0]*1e4,M[C*4+1]=_[1]*1e4,M[C*4+2]=k[R](_[0]),M[C*4+3]=R+2)}a.setAttribute("aCloth",new e.BufferAttribute(M,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((C,R)=>C+R.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let a;try{a=new Worker(o.url,{type:"module"})}catch(A){console.warn("cloth worker unavailable, solving on the main thread",A);return}let i=this.mesh.geometry,s=i.index?Int32Array.from(i.index.array):Int32Array.from({length:this.position.count},(A,f)=>f);a.onmessage=A=>{let f=A.data;if(f.type==="ready"){this.affected=f.affected,this.normal.array.set(f.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(f.type==="result"){let c=new Float32Array(f.data),m=this.affected.length*6;if(!this.to)this.from=new Float32Array(m),this.to=new Float32Array(m),this.from.set(c);else{let p=this.from,w=this.to,b=this.alpha;for(let v=0;v<m;v++)p[v]+=(w[v]-p[v])*b}let d=performance.now(),g=this.lastResultAt?(d-this.lastResultAt)/1e3:0;this.lastResultAt=d,this.to.set(c),this.alpha=0,this.blendDt=Math.max(f.dt||0,Math.min(g,.25),.001),this.buffer=f.data,this.inFlight=!1,this.lastMaxStretch=f.maxStretch}},a.onerror=A=>{console.warn("cloth worker failed, solving on the main thread",A.message||A),this.worker=null,this.workerReady=!1,this.inFlight=!1};let l=Float32Array.from(this.rest),h=Xx(this),u=[s.buffer,l.buffer];for(let A of h)u.push(A.keys.buffer,A.weights.buffer,A.blend.buffer,A.ids.buffer);a.postMessage({type:"init",rest:l,index:s,garments:h,dir:o.dir,top:o.top},u),this.worker=a,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+o,$x);let s=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(s&&this.ran>8)){let[l,h]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:l,adv:h,buffer:u},u?[u]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),s)return;let l=this.from,h=this.to,u=this.alpha,A=this.position.array,f=this.normal.array,c=this.affected;for(let m=0;m<c.length;m++){let d=c[m]*3,g=m*6;A[d]=l[g]+(h[g]-l[g])*u,A[d+1]=l[g+1]+(h[g+1]-l[g+1])*u,A[d+2]=l[g+2]+(h[g+2]-l[g+2])*u;let p=l[g+3]+(h[g+3]-l[g+3])*u,w=l[g+4]+(h[g+4]-l[g+4])*u,b=l[g+5]+(h[g+5]-l[g+5])*u,v=Math.sqrt(p*p+w*w+b*b)||1;f[d]=p/v,f[d+1]=w/v,f[d+2]=b/v}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let a=this.position.array,i=this.normal.array;for(let{patch:s,binding:l}of this.garments){s.step(o,t);for(let{id:h,keys:u,weights:A,blend:f}of l)for(let c=0;c<3;c++){let m=0;for(let d=0;d<4;d++)m+=(s.x[u[d]*3+c]-s.rest[u[d]*3+c])*A[d];a[h*3+c]=this.rest[h*3+c]+m*f,i[h*3+c]=this.restNormal[h*3+c]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),bp(this.normal.array,this.joined||=Ep(this.rest,this.mesh.geometry.index.array))}}}function Ip({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let a={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new j(.9207,.3903,0)}},i=e;function s(w,b){let v=Math.sin(w*127.1+b*311.7)*43758.5453;return v-Math.floor(v)}let l=new Float64Array(256*6).fill(NaN);function h(w,b,v){l[w]=b,l[w+1]=v,l[w+2]=s(b,v),l[w+3]=s(b+1,v),l[w+4]=s(b,v+1),l[w+5]=s(b+1,v+1)}function u(w,b){let v=Math.floor(w),E=Math.floor(b),B=w-v,r=b-E;B=B*B*(3-2*B),r=r*r*(3-2*r);let x=((E&15)*16+(v&15))*6;(l[x]!==v||l[x+1]!==E)&&h(x,v,E);let y=l[x+2],I=l[x+3],S=l[x+4],Q=l[x+5];return(y*(1-B)+I*B)*(1-r)+(S*(1-B)+Q*B)*r}let A=dA.toHalfFloat;function f(){let w=0,b=0;for(;w===0;)w=Math.random();for(;b===0;)b=Math.random();return Math.sqrt(-2*Math.log(w))*Math.cos(2*Math.PI*b)}let c={x:NaN,y:NaN,z:NaN},m={dir:new Fe(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(w){let v=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*w+v*Math.sqrt(w)*f(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*w,a.spd.value=this.U,a.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(w,b,v,E){return c.x=w,c.y=b,c.z=v,this.atPoint(c,E)},atPoint({x:w,y:b,z:v},E){let B=this.dir,r=w*B.x+v*B.y-this.adv,x=-w*B.y+v*B.x,y=u(r*.04,x*.1),I=u(r*.17+7.3,x*.24-3.1),S=.45+1*y+.35*(I-.5),Q=.55+.45*Math.min(Math.max((b-i+.4)/5,0),1),T=this.U*S*Q,M=(I-.5)*.45,k=Math.cos(M),C=Math.sin(M);return E.x=T*(B.x*k-B.y*C),E.y=T*(B.x*C+B.y*k),E}},d={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,tmp:new Fe,uMin:{value:new Fe},uSize:{value:new Fe(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(w){this.box=w;let b=this.W*this.H;this.d=new Float32Array(b*2),this.v=new Float32Array(b*2),this.w0=new Float32Array(b);for(let v=0;v<this.H;v++)for(let E=0;E<this.W;E++)this.w0[v*this.W+E]=2*Math.PI*(1.15+.09*(u(E*.11,v*.13)-.5));this.data=new Uint16Array(b*4),this.tex=new Ko(this.data,this.W,this.H,To,nn),this.tex.minFilter=this.tex.magFilter=Wt,this.tex.wrapS=this.tex.wrapT=Un,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(w.min.x,w.min.z),this.uSize.value.set(w.max.x-w.min.x,w.max.z-w.min.z)},step(w){if(!this.box)return;let{W:b,H:v,d:E,v:B,w0:r,data:x,tmp:y}=this,I=this.uSize.value.x/b,S=this.uSize.value.y/v,Q=this.uMin.value.x,T=this.uMin.value.y,M=.38,k=.7,C=.16,R=3;c.y=i+.4;for(let _=0;_<v;_++){c.z=T+(_+.5)*S;for(let L=0;L<b;L++){let H=_*b+L,D=H*2;c.x=Q+(L+.5)*I,m.atPoint(c,y);let z=Math.sqrt(y.x*y.x+y.y*y.y),G=r[H],W=L>0?D-2:D,F=L<b-1?D+2:D,N=_>0?D-2*b:D,P=_<v-1?D+2*b:D,U=E[W]+E[F]+E[N]+E[P]-4*E[D],q=E[W+1]+E[F+1]+E[N+1]+E[P+1]-4*E[D+1],V=k*z*y.x-G*G*E[D]-2*M*G*B[D]+R*U,O=k*z*y.y-G*G*E[D+1]-2*M*G*B[D+1]+R*q;B[D]+=V*w,B[D+1]+=O*w,E[D]+=B[D]*w,E[D+1]+=B[D+1]*w;let Y=Math.sqrt(E[D]*E[D]+E[D+1]*E[D+1]);Y>C&&(E[D]*=C/Y,E[D+1]*=C/Y),x[H*4]=A(E[D]),x[H*4+1]=A(E[D+1]),x[H*4+2]=A(z)}}this.tex.needsUpdate=!0}},g=new Fe,p=Bp(Je,(w,b,v)=>(m.at(w,b,v,g),[g.x,g.y]),n?null:{url:t,dir:m.dir.toArray(),top:i,state:()=>[m.U,m.adv]});return{WIND:a,Wind:m,Grass:d,Cloth:p}}function Cp({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),a=n&&n.querySelector(".pct"),i=-1,s=0,l=0,h=0,u="loading",A=m=>{if(!Number.isFinite(m))return;s=Math.max(s,Math.min(1,m));let d=s===1?100:Math.min(99,Math.round(s*100));d!==i&&(i=d,n?.report?.(d),o&&(o.style.transform="scaleX("+d/100+")"),a&&(a.textContent=d+"%"),n&&n.setAttribute("aria-valuenow",String(d)))},f=m=>{Number.isFinite(m)&&(l=Math.max(l,m),A(l))},c=m=>{clearInterval(h),h=setInterval(()=>{if(s>=m-5e-4){clearInterval(h);return}A(Math.max(l,s+(m-s)*.08))},120)};return A(.02),e(m=>{if(m.type==="progress"&&m.total)f(.02+.43*Math.min(1,m.loaded/m.total));else if(m.type==="stage"){let d={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[m.stage];d&&typeof m.frac=="number"?(clearInterval(h),f(d[0]+(d[1]-d[0])*Math.min(1,m.frac))):d&&(f(d[0]),c(m.stage==="warming"?.855:d[1]))}else m.type==="ready"&&(clearInterval(h),f(1))}),addEventListener("message",m=>{m.origin!==location.origin||m.source!==window.parent||!m.data||u==="done"||m.data.isola==="progress"&&typeof m.data.f=="number"&&f(Math.min(.99,m.data.f))}),{ready(){u!=="done"&&(u="done",clearInterval(h),t())},get state(){return u}}}var Zx=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),Sp=e=>Math.atan2(Math.sin(e),Math.cos(e)),Mp=1.9;function Qp({camera:e,canvas:t,FLY:n,moving:o,groundY:a,trunk:i,onChange:s,enabled:l}){let h={eye:.62,yawOff:null,pitch:.035},u=()=>{if(h.yawOff!==null)return h.yawOff;let z=Math.min(1,Math.max(0,(innerWidth/innerHeight-1)/1.4));return-2.65+.3*z*z*(3-2*z)},A=null,f=[],c="free",m=null,d=new kA,g=new Fe,p=new j;function w(z){z.updateWorldMatrix(!0,!1);let G=z.geometry;G.boundingBox||G.computeBoundingBox();let W=G.boundingBox.clone(),F=G.attributes.position,N=-1/0,P=new j,U=(W.max.x-W.min.x)*.2,q=(W.min.z+W.max.z)/2;if(F&&F.array)for(let te=0;te<F.count;te++)P.fromBufferAttribute(F,te),Math.abs(P.x)<U&&P.z>q&&P.y>N&&(N=P.y);Number.isFinite(N)||(N=W.min.y+(W.max.y-W.min.y)*.4);let V=z.matrixWorld.clone(),O=new j(0,N,q+(W.max.z-q)*.15).applyMatrix4(V),Y=new j().setFromMatrixColumn(V,2);Y.y=0,Y.normalize(),A={mat:V,inv:V.clone().invert(),bb:W,seat:O,fwd:Y}}function b(z,G=0){z.updateWorldMatrix(!0,!1);let W=z.geometry;W.boundingBox||W.computeBoundingBox();let F=W.boundingBox.clone();G&&F.expandByScalar(-G),f.push({inv:z.matrixWorld.clone().invert(),bb:F})}let v=new j,E=new j,B=new pt,r=new Mi,x=new j;function y(z,G,W,F,N){if(v.copy(W.origin).applyMatrix4(z),E.copy(W.direction).transformDirection(z),B.copy(G),F){let P=new j().setFromMatrixColumn(N,0).length(),U=new j().setFromMatrixColumn(N,1).length(),q=new j().setFromMatrixColumn(N,2).length();B.min.x-=F/P,B.max.x+=F/P,B.min.y-=F/U,B.max.y+=F/U,B.min.z-=F/q,B.max.z+=F/q}return r.set(v,E),r.intersectBox(B,x)?x.applyMatrix4(z.clone().invert()).distanceTo(W.origin):1/0}function I(z,G,W){if(!A||!l())return!1;let F=t.getBoundingClientRect();g.set((z-F.left)/F.width*2-1,-((G-F.top)/F.height)*2+1),e.updateMatrixWorld(),d.setFromCamera(g,e);let N=d.ray,P=A.seat.distanceTo(N.origin),U=F.height/2/Math.tan(e.fov*Math.PI/360),q=Math.max(.05,(W?14:4)*P/U),V=y(A.inv,A.bb,N,q,A.mat);if(!Number.isFinite(V))return!1;for(let O of f)if(y(O.inv,O.bb,N,0,null)<V-.3)return!1;if(i()){let O=i(),Y=N.origin.x-O.x,te=N.origin.z-O.z,ee=N.direction.x,ae=N.direction.z,oe=ee*ee+ae*ae,Z=2*(Y*ee+te*ae),$=Y*Y+te*te-.6*.6,me=Z*Z-4*oe*$;if(oe>1e-9&&me>0){let he=(-Z-Math.sqrt(me))/(2*oe);if(he>0&&he<V-.3&&N.origin.y+N.direction.y*he<O.top)return!1}}return!0}function S(){return{pos:A.seat.clone().add(p.set(0,h.eye,0)),yaw:Sp(Math.atan2(-A.fwd.x,-A.fwd.z)+u()),pitch:h.pitch}}function Q(){let z=p.set(-Math.sin(n.yaw),0,-Math.cos(n.yaw)),G=A.seat.clone().applyMatrix4(A.inv),W=z.clone().transformDirection(A.inv),F=new j;A.mat.decompose(new j,new eo,F);let N=1/0;for(let q of["x","z"])Math.abs(W[q])>1e-6&&(N=Math.min(N,((W[q]>0?A.bb.max[q]+Mp/F[q]:A.bb.min[q]-Mp/F[q])-G[q])/W[q]));let P=G.addScaledVector(W,N).applyMatrix4(A.mat).addScaledVector(z,.35),U=i();if(U){let q=P.x-U.x,V=P.z-U.z,O=Math.hypot(q,V);if(O<U.r+.2){let Y=(U.r+.2)/Math.max(O,.001);P.x=U.x+q*Y,P.z=U.z+V*Y}}return P.y=Math.max(1.2,a(P.x,P.z)+1.8),{pos:P,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}function T(z,G,W){m={from:{pos:e.position.clone(),yaw:n.yaw,pitch:n.pitch},to:z,t:0,T:G,next:W,lift:W==="seated"?Math.min(3,e.position.distanceTo(z.pos)*.06):0}}function M(z){if(!A||c==="in"||c==="seated")return;let G=S(),W=e.position.distanceTo(G.pos);c="in",s(!0),T(G,z?0:Math.min(4.2,1.5+W/45),"seated"),z&&C(0)}function k(){c!=="seated"&&c!=="in"||(c="out",s(!1),T(Q(),1,"free"))}function C(z){if(c!=="free"){if((c==="seated"||c==="in")&&o()&&k(),n.vel.set(0,0,0),m){m.t+=z;let G=m.T>0?Zx(m.t/m.T):1,W=m.from,F=m.to;e.position.lerpVectors(W.pos,F.pos,G),e.position.y+=m.lift*Math.sin(Math.PI*G),n.yaw=W.yaw+Sp(F.yaw-W.yaw)*G,n.pitch=W.pitch+(F.pitch-W.pitch)*G,n.lookX=n.lookY=0,e.rotation.set(n.pitch,n.yaw,0,"YXZ"),G>=1&&(c=m.next,m=null);return}c==="seated"&&(e.position.copy(S().pos),n.pitch=Math.max(-.2,Math.min(.55,n.pitch)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let R=null,_=0,L=0,H=!1;t.addEventListener("pointerdown",z=>{z.isPrimary&&z.button===0&&(R={id:z.pointerId,x:z.clientX,y:z.clientY,t:performance.now()})}),addEventListener("pointerup",z=>{let G=R;if(R=null,!G||z.pointerId!==G.id)return;let W=z.pointerType!=="mouse",F=W?12:6;Math.hypot(z.clientX-G.x,z.clientY-G.y)>F||performance.now()-G.t>600||c==="free"&&I(z.clientX,z.clientY,W)&&M(!1)}),t.addEventListener("pointermove",z=>{if(z.pointerType!=="mouse"||z.buttons){H&&D(!1);return}let G=z.clientX,W=z.clientY,F=()=>{_=performance.now(),D(c==="free"&&I(G,W,!1))};clearTimeout(L),performance.now()-_>60?F():L=setTimeout(F,60)}),t.addEventListener("pointerleave",()=>D(!1));function D(z){z!==H&&(H=z,document.body.classList.toggle("over-bench",z))}return{addBench:w,addOccluder:b,tick:C,sit:M,stand:k,holds:()=>c!=="free",release(){c!=="free"&&(c="free",m=null,s(!1))},get state(){return c},get info(){return A&&{seat:A.seat.toArray(),fwd:A.fwd.toArray(),ground:a(A.seat.x,A.seat.z)}},LOOK:h}}function Rp(e,t){let n=e.matrixWorld.clone().invert(),o=new tt,a=Pi(n),i=new po,s=new pt,l=new j,h=new j,u=[],A=new WeakMap;function f(p){if(!p.isPerspectiveCamera||p.isArrayCamera||!e.visible)return 0;p.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,p.matrixWorld),l.setFromMatrixPosition(o);let w=l.z>t.z[1]?1:l.z<t.z[0]?-1:0;if(!w||l.y<.2||l.y>3.2)return 0;let b=t.z[w>0?1:0];if(Math.abs(l.z-b)>5)return 0;o.multiply(p.projectionMatrixInverse);for(let v=0;v<4;v++)if(h.set(v&1?1:-1,v&2?1:-1,-1).applyMatrix4(o),(h.z-b)*w<.1||(h.sub(l),h.z*w>=0)||(h.multiplyScalar((b-.4*w-l.z)/h.z).add(l),!(h.x>t.x[0]+.6&&h.x<t.x[1]-.6&&h.y>-.35&&h.y<3.3)))return 0;return w}function c(p){p?.visible&&(p.visible=!1,u.push(p))}function m(p,w){if(!p.visible||p.castShadow||!p.geometry.boundingBox)return;let b=A.get(p);b||(p.updateWorldMatrix(!0,!1),b=p.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,p.matrixWorld)),A.set(p,b)),(w>0?b.max.z<t.z[1]-1.5:b.min.z>t.z[0]+1.5)&&c(p)}function d(p,w,b,v,E){let B=f(p);if(B){if(c(w),E){o.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse).multiply(e.matrixWorld),i.setFromProjectionMatrix(o);let r=t.z[B>0?1:0],x=(y,I)=>{!y.visible||!y.geometry.boundingBox||(s.copy(a.local(y,I)),B>0?s.min.z=Math.max(s.min.z,r-.45):s.max.z=Math.min(s.max.z,r+.45),(s.isEmpty()||!i.intersectsBox(s))&&a.omit(y))};for(let{mesh:y,drift:I}of E)x(y,I);for(let y of b)x(y.mesh,1.05);for(let y of v)for(let I of y.meshes)x(I,1.05);return}for(let r of b)m(r.mesh,B);for(let r of v)for(let x of r.meshes)m(x,B)}}function g(){for(a.end();u.length;)u.pop().visible=!0}return{covered:f,begin:d,end:g}}var e5="6.0.21",t5="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function kp(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var Lp=typeof window>"u";function o5(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),a=n?parseInt(n[1],10):void 0,i=o?parseInt(o[1],10):void 0;return a!==void 0&&i!==void 0?a>=7&&i>a?i:a:a??i}var Ar=(()=>{if(Lp)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),a=t==="iPad"||t==="MacIntel"&&n>0,i=/android/i.test(e),s=o5(e,o||a);return{isIpad:a,isMobile:i||o||a,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:s}})(),Tp=34962;function n5(e,t,n){if(!n)return[t];let o="801621810",a="8016218135",i="80162181161",s=Ar?.isIpad?[["a7",i,12],["a8",a,15],["a8x",a,15],["a9",a,15],["a9x",a,15],["a10",a,15],["a10x",a,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",i,12],["a8",a,12],["a9",a,15],["a10",a,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(Ar?.iOSVersion!==void 0&&Ar.iOSVersion>=14)){let l=i5(e);if(l==="80162181255")s=s.filter(([,,h])=>h>=14);else{let h=s.filter(([,u])=>u===l);h.length&&(s=h)}}return s=s5(s,Ar?.iOSVersion,!!Ar?.isIpad),s.map(([l])=>`apple ${l} gpu`)}var r5=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function a5(e,t){let n=r5.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function s5(e,t,n){if(!t)return e;let o=a5(t,n);return o?e.filter(([a])=>{if(a.startsWith("m"))return!0;let i=/^a(\d+)/.exec(a);return i?parseInt(i[1],10)>=o:!0}):e}function i5(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let a=e.createBuffer();e.bindBuffer(Tp,a),e.bufferData(Tp,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let i=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(i,3,5126,!1,0,0),e.enableVertexAttribArray(i),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let s=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,s),e.deleteProgram(o),e.deleteBuffer(a),s.join("")}function c5(e,t,n){return t==="apple gpu"?n5(e,t,n):[t]}function ui(e){"@babel/helpers - typeof";return ui=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},ui(e)}function l5(e,t){if(ui(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(ui(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function f5(e){var t=l5(e,"string");return ui(t)=="symbol"?t:t+""}function A5(e,t,n){return(t=f5(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var Dp=class extends Error{constructor(...e){super(...e),A5(this,"name","OutdatedBenchmarksError")}};function u5(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var of=[],zp=[];function d5(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,a=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(a-1);)o--,a--;let i=0;for(;i<o&&e.charCodeAt(i)===t.charCodeAt(i);)i++;if(o-=i,a-=i,o===0)return a;let s,l=0,h,u,A=0,f=0;for(;A<o;)zp[A]=e.charCodeAt(i+A),of[A]=++A;for(;f<a;)for(s=t.charCodeAt(i+f),h=f++,l=f,A=0;A<o;A++)u=s===zp[A]?h:h+1,h=of[A],l=of[A]=h>l?u>l?l+1:u:u>h?h+1:u;return l}function h5(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function m5(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function p5(e){return e!=null}var Fp=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:a=!1,benchmarksURL:i=`https://unpkg.com/@pmndrs/detect-gpu@${e5}/dist/benchmarks`}={})=>{let s={},l=!1;if(Lp)return{tier:0,type:"SSR"};let{isIpad:h=!!Ar?.isIpad,isMobile:u=!!Ar?.isMobile,screenSize:A=window.screen,loadBenchmarks:f=async r=>{let[x,...y]=await fetch(`${i}/${r}`).then(I=>I.json());if(parseInt(x.split(".")[0],10)<4)throw new Dp("Detect GPU benchmark data is out of date. Please update to version 4x");return y}}=n,{renderer:c}=n,m=r=>{let x=u?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let y of x)if(r.includes(y))return y};async function d(r){let x=m(r);if(!x)return;let y=`${u?"m":"d"}-${x}${h?"-ipad":""}.json`,I=s[y]=s[y]??f(y),S;try{S=await I}catch(W){if(W instanceof Dp)throw W;l=!0;return}let Q=u5(r),T=S.filter(([,W])=>W===Q);T.length||(T=S.filter(([W])=>W.includes(r)));let M=T.length;if(M===0)return;let k=h5(r),[C,,,,R]=M>1?T.map(W=>[W,d5(k,W[2])]).sort(([,W],[,F])=>W-F)[0][0]:T[0],_=Number.MAX_VALUE,L,{devicePixelRatio:H}=window,D=A.width*H*A.height*H;for(let W of R){let[F,N]=W,P=F*N,U=Math.abs(D-P);U<_&&(_=U,L=W)}if(!L)return;let[,,z,G]=L;return[_,z,C,G]}let g=(r,x,y,I,S)=>({device:S,fps:I,gpu:y,isMobile:u,tier:r,type:x}),p,w="";if(c)c=kp(c),p=[c];else{let r=o||m5(Ar?.isSafari12,a);if(!r)return g(0,"WEBGL_UNSUPPORTED");let x=Ar?.isFirefox?null:r.getExtension("WEBGL_debug_renderer_info");if(c=x?r.getParameter(x.UNMASKED_RENDERER_WEBGL):r.getParameter(r.RENDERER),!c)return g(1,"FALLBACK");w=c,c=kp(c),p=c5(r,c,u)}if(!u&&c==="apple gpu")return g(_p(60,t),"BENCHMARK","apple m-series",60);let b=(await Promise.all(p.map(d))).filter(p5).sort(([r=Number.MAX_VALUE,x],[y=Number.MAX_VALUE,I])=>r===y?x-I:r-y);if(!b.length){let r=c.replace(/,/g,""),x=t5.find(y=>r.includes(y));return x?g(0,"BLOCKLISTED",x):l?g(1,"BENCHMARK_FETCH_FAILED",`${c} (${w})`):g(1,"FALLBACK",`${c} (${w})`)}let[,v,E,B]=b[0];return v===-1?g(0,"BLOCKLISTED",E,v,B):g(_p(v,u?e:t),"BENCHMARK",E,v,B)};function _p(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var nf=5e4,Hp=e=>e.isInterleavedBufferAttribute?e.data:e,rf=e=>{let t=e.getWorldScale(new j);return Math.max(t.x,t.y,t.z)||1};function Np(e,t){let n=new Set;for(let a of t){for(let i of Object.values(a.geometry.attributes))n.add(Hp(i));a.geometry.index&&n.add(a.geometry.index)}let o=[];return e.traverse(a=>{a.isMesh&&a.geometry&&Object.values(a.geometry.attributes).some(i=>n.has(Hp(i)))&&o.push(a)}),o}function Pp(e,t,{workerUrl:n,ratio:o=.2,error:a=.03,far:i=null,farOnly:s=[],keep:l=new Set}){return new Promise((h,u)=>{let A;try{A=new Worker(n,{type:"module"})}catch(p){u(p);return}let f=[],c=performance.now(),m=0,d=(p,w,b,v)=>{let E=p.geometry,B=E.index,r=E.attributes.position;if(!B||!B.array||!r||E.groups.length)return;let x=r.count,y=new Float32Array(x*3);for(let S=0;S<x;S++)y[S*3]=r.getX(S),y[S*3+1]=r.getY(S),y[S*3+2]=r.getZ(S);let I=new Uint32Array(B.array);f.push({id:m,o:p,level:w,before:I.length/3,n:x}),A.postMessage({id:m++,index:I,positions:y,target:Math.max(3,Math.floor(I.length*b/3)*3),error:v/rf(p),lock:w==="near"},[I.buffer,y.buffer])};for(let p of e)d(p,"near",p.userData.lightenRatio||o,p.userData.lightenError||a),i&&d(p,"far",i.ratio,i.error);if(i)for(let p of s)d(p,"far",i.ratio,i.error);if(!f.length){A.terminate(),h([]);return}let g=new Map;A.onerror=p=>{A.terminate(),u(p.error||new Error(p.message))},A.onmessage=({data:{id:p,index:w}})=>{if(g.set(p,w),g.size<f.length)return;A.terminate();for(let E of t)E.geometry.dispose();let b=new Map;for(let E of f){let B=g.get(E.id),r=new Ne(E.n<=65536?new Uint16Array(B):B,1),x=E.o.userData.lod||(E.o.userData.lod={near:E.o.geometry.index,far:null,on:"near"});E.level==="near"?(E.o.geometry.setIndex(r),x.near=r):x.far=r;let y=b.get(E.o)||b.set(E.o,[E.o.name,E.before,E.before,E.before]).get(E.o);y[E.level==="near"?2:3]=B.length/3}for(let E of t)l.has(E.geometry)||Fa(E,new Set);let v=[...b.values()];v.forEach(E=>E.push(Math.round(performance.now()-c))),h(v)}})}function Gp(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,a=new Float32Array(o*3);for(let i=0;i<o;i++)a[i*3]=n.getX(i),a[i*3+1]=n.getY(i),a[i*3+2]=n.getZ(i);return{o:t,positions:a,index:new Uint32Array(t.geometry.index.array),n:o,scale:rf(t)}})}function Wp(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:a=null}){return new Promise((i,s)=>{let l;try{l=new Worker(t,{type:"module"})}catch(c){s(c);return}let h=performance.now(),u=new Map,A=[];for(let c of e)if(c.before=c.index.length/3,A.push({j:c,ratio:n,error:o}),a)for(let m of a.errors)A.push({j:c,ratio:0,error:m,fine:!0});let f=A.length;if(!f){l.terminate(),i([]);return}l.onerror=c=>{l.terminate(),s(c.error||new Error(c.message))},l.onmessage=({data:{id:c,index:m}})=>{let{j:d,error:g,fine:p}=A[c],w=new Ne(d.n<=65536?new Uint16Array(m):m,1),b=u.get(d)||u.set(d,[d.o.name,d.before,0]).get(d),v=d.o.userData.lod||(d.o.userData.lod={near:d.o.geometry.index,far:null,on:"near"});if(p?((b.fine||={})[g]=m.length/3,m.length<v.near.count/2&&((v.fine||=[]).push({error:g,index:w}),v.fine.sort((E,B)=>E.error-B.error))):(v.far=w,b[2]=m.length/3),--f===0){if(l.terminate(),a)for(let{o:B}of e){let{near:r,fine:x}=B.userData.lod;x&&v5(B,a.moving.includes(B)?x.at(-1).index:r)}let E=[...u.values()];E.forEach(B=>B.push(Math.round(performance.now()-h))),i(E)}},A.forEach(({j:c,ratio:m,error:d},g)=>{let p=A[g+1]?.j!==c,w=p?c.index:c.index.slice(),b=p?c.positions:c.positions.slice();l.postMessage({id:g,index:w,positions:b,target:Math.max(3,Math.floor(c.before*m)*3),error:d/c.scale,lock:!1},[w.buffer,b.buffer]),p&&(c.index=c.positions=null)})})}var g5=e=>{let t=e.getWorldScale(new j),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function af(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,a=i=>{let s=new Float32Array(o*i.itemSize);for(let l=0,h=0;l<o;l++)for(let u=0;u<i.itemSize;u++)s[h++]=i.getComponent(l,u);return s};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:a(n.attributes.position),scale:rf(t),stretch:g5(t),attributes:Object.keys(n.attributes).filter(i=>i!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(i)).map(i=>({name:i,size:n.attributes[i].itemSize,array:a(n.attributes[i])}))}})}function sf(e,t=3e3,n=()=>!1){let o=new Map,a=[];return e.traverse(i=>{i.isMesh&&o.set(i.geometry,(o.get(i.geometry)||0)+1)}),e.traverse(i=>{let s=i.geometry;!i.isMesh||!i.frustumCulled||/grass/.test(i.name)||i.isSkinnedMesh||i.isInstancedMesh||i.isBatchedMesh||s.isInstancedBufferGeometry||Array.isArray(i.material)||!s.index||(i.userData.lod?.near||s.index).count<t*3||s.groups.length||s.morphAttributes.position||s.drawRange.start||s.drawRange.count!==1/0||i.onBeforeRender!==Ta.prototype.onBeforeRender||o.get(s)>1||s.userData.dynamic||i.userData.dynamic||i.userData.lod?.fine||Object.values(s.attributes).some(l=>l.isInstancedBufferAttribute||l.usage===Si)||n(i)||a.push(i)}),a}function Up(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((a,i)=>{if(!e.length){a([]);return}let s;try{s=new Worker(t,{type:"module"})}catch(f){i(f);return}let l=[],h=performance.now(),u=0,A=()=>{let{o:f,index:c,positions:m,attributes:d,scale:g,stretch:p}=e[u];s.postMessage({mesh:{index:c,positions:m,attributes:d,scale:g,stretch:p,errors:n,keep:f.userData.keepThin??.5}})};s.onerror=f=>{s.terminate(),i(f.error||new Error(f.message))},s.onmessage=({data:f})=>{let c=e[u],m=c.o.userData.lod||={near:c.o.geometry.index,far:null,on:"near"},d=m.near.count,g=[c.o.name,c.index.length/3,d/3];f.forEach((p,w)=>{p.length>d/1.5||(d=p.length,g.push(d/3),(m.fine||=[]).push({error:n[w],index:new Ne(c.n<=65536?new Uint16Array(p):p,1)}))}),l.push(g),o(c),c.index=c.positions=c.attributes=null,++u<e.length?A():(s.terminate(),l.ms=Math.round(performance.now()-h),a(l))},A()})}function v5(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function da({at:e=80,back:t=65}){let n=[],o=new j,a=new j;function i(c){c.geometry.boundingSphere||c.geometry.computeBoundingSphere(),n.push(c)}let s=!1;function l(c){s=!1;for(let m of n){let d=m.userData.lod;if(!d||!d.far)continue;o.copy(m.geometry.boundingSphere.center).applyMatrix4(m.matrixWorld),m.getWorldScale(a);let g=o.distanceTo(c.position)-m.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z);d.on==="near"&&g>e?(m.geometry.setIndex(d.far),d.on="far",s=!0):d.on==="far"&&g<t&&(m.geometry.setIndex(d.near),d.on="near",s=!0)}}function h(c){return l(c),s}function u(){for(let c of n){let m=c.userData.lod;m&&m.far&&m.on==="near"&&c.geometry.setIndex(m.far)}}function A(){for(let c of n){let m=c.userData.lod;if(m&&m.far&&m.on==="near"){let d=m.drawn||m.near;c.geometry.index!==d&&c.geometry.setIndex(d)}}}function f(c,m,d=1/3){for(let g of n){let p=g.userData.lod;if(!p.fine)continue;o.copy(g.geometry.boundingSphere.center).applyMatrix4(g.matrixWorld),g.getWorldScale(a);let w=o.distanceTo(c.position)-g.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z),b=p.on==="far"?p.far:p.near;for(let{error:v,index:E}of p.fine)E.count<b.count&&w>(p.drawn===E?.9:1)*v*m/d&&(b=E);p.drawn=b,g.geometry.index!==b&&g.geometry.setIndex(b)}}return{add:i,update:h,meshes:n,mirror:u,main:A,eye:f}}var mr=typeof WebAssembly=="object"&&kl.supported,wa=mr?kl:_o;mr||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var Nn="v671",vn="v399",r2,x5=new Promise(e=>{r2=e}),ht=new URLSearchParams(location.search).has("dev");ht&&document.body.classList.add("dev");var a2=Promise.resolve(qd).then(T1),$e=new URLSearchParams(location.search),Ba=matchMedia("(hover: none) and (pointer: coarse)").matches,ut={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0,treePrune:Jc.includes($e.get("treeprune"))?$e.get("treeprune"):cp};window.KNOBS=ut;ut.slim=GA;var je=(()=>{try{return new vA({powerPreference:Ba?"high-performance":"default",antialias:$e.has("aa"),preserveDrawingBuffer:$e.has("capture")})}catch(e){throw cr("This browser could not start WebGL 2 for the island."),e}})(),{WORLD_URL:s2,GLB_URL:i2,GLB_ABS:mf,GLB_BYTES:Vp,MEADOW_URL:y5,MEADOW_ABS:c2,MEADOW_SOURCE:Sf,MEADOW_REST_URL:w5,MEADOW_REST_ABS:l2}=t1($e,ht,Ba&&mr);window.WORLD_URL=s2;zA(je,{size:Ba?512:1024});var pl=Cp({onReport:jd,onEnd:()=>{En.readyAt||(En.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),Mc?1800:300)}}),E5=performance.now(),f2=(async()=>{let e=Mc?await Jd(mf,Nn,Vp):null;return Wi({url:i2,abs:mf,blob:e,size:Vp,cache:!s2&&!ht&&!e?"background":!1},(t,n)=>ro({type:"progress",loaded:t,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),cr("The island could not load."),null));Vh(je);je.shadowMap.enabled=!0;je.shadowMap.type=Of;var dr=!Ba&&!$e.get("tier")&&!$e.has("capture")?await Fp({glContext:je.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,Mf=!!(dr&&dr.type==="BENCHMARK"&&dr.tier<=1),b5=Mf||!mr;mr||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");dr&&console.info(`gpu: ${dr.gpu||"?"} rank ${dr.tier} (${dr.type})${dr.fps?" (~"+dr.fps+" fps in the table)":""}${Mf?" - the light tier":""}`);var A2=!1,Bn=Om({renderer:je,q:$e,touchFirst:Ba,dev:ht,knobs:ut,mirrorTarget:()=>Pn&&Pn.getRenderTarget(),onDprChange:()=>{A2&&wn.resize()},light:b5,hooks:{samples:e=>{let t=wn.samples;return wn.setSamples(e),t},kuwHalf:e=>{let t=wn.kuwaharaHalf;return wn.setKuwaharaHalf(e),t},bladeNear:e=>{let t=hl.value;return hl.value=e,zl({near:e,far:Ff.value,from:xi.value.x,to:xi.value.y,feet:Hf.value}),t}}}),Oe=Bn.memory,En=Bn.TIER;window.TIER=En;window.applyDpr=Bn.applyDpr;Object.assign(je.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});je.setDrawingBufferSize(innerWidth,innerHeight,Bn.fitDpr(Bn.dpr));addEventListener("resize",Bn.requestResize);je.toneMapping=Xf;je.outputColorSpace=mo;document.getElementById("app").appendChild(je.domElement);var Xe=new Da;$e.has("noorder")||Dh(Je,je,Xe);var pf=null,Oo=Th(),B5=Eh(Xe,rn,ut,e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:yf?.from(e.position)?yf:null},()=>xf,Oo,e=>ut.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>pf?.from(e.position)?pf:null);Xe.background=new lt("#8b95ab");Xe.fog=new xA("#98a0b2",900,3400);var u2={value:null},gl={value:new j(.84,.242,.485).normalize()},Qf={value:1},Ea=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+Nn)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);let t=await e.arrayBuffer(),o=new DataView(t).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o)).replace(/\0+$/,"")),i=(h,u)=>{let A=new Int16Array(t,u,h.count),f=new Float32Array(h.count);for(let c=0;c<h.count;c++)f[c]=A[c]/a.scale;return{N:h.N,x0:h.x0,z0:h.z0,cw:h.cw,ch:h.ch,h:f}},s=4+o,l=s+a.island.count*2;return{island:i(a.island,s),ground:i(a.ground,l),profile:a.profile}}).catch(e=>{throw cr("The island could not load."),e});pf=Lh(Ea.island);var xa={...Ea.profile,originalGround:Ea.ground},ko=ad?ld(Ea.island,.02,{trunk:ca.trunk_base_world}):null,d2=xa.offsets[ye.nodes.house],Ve={state:"idle",pending:!1,door:null,load:()=>{}},Xt={value:1};for(let e of Object.values(Sc.views))for(let t of["eye","target"])e[t][1]+=d2;var ya=[],vl={value:new Vn().load("./interior-warm.webp?v="+vn)};Oe&&(vl.value.userData.halved=!0);ya.push(vl.value);vl.value.colorSpace=mo;var Ei=$e.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,I5=!Oe&&(!Ei||ht||$e.has("capture")),hr=F1({scene:Xe,build:vn,phone:Oe&&!(ht&&$e.get("phonesky")==="0"),visibleSun:gl,visibleSunOn:Qf,billow:I5,still:Ei,halve:e=>{Oe?Gi(e,1024):ht&&$e.get("sky")==="half"&&Gi(e,1024)}});ya.push(hr.panoTex);hr.billowTex&&ya.push(hr.billowTex);u2.value=hr.panoTex;window.SKY=hr;var h2=wp({canvas:je.domElement}),{camera:Ke,controls:Rf,heroFov:m2,HORIZON:C5,applyHorizon:p2,LOOKAT:kf,setCamMode:g2,restoreHero:Tf,restoreDefault:v2}=h2,Df=e=>(...t)=>(ba.release(),e(...t));window.LOOKAT=Df(kf);window.restoreHero=Df(Tf);window.restoreDefault=Df(v2);var{COLLIDE:yo,groundY:lo,registerBox:Kp,registerLine:S5,buildGroundGrid:M5,collideCamera:x2}=Wm({camera:Ke,grid:Ea.island}),zf=up({groundY:lo});window.COLLIDE=yo;window.groundY=lo;var bn=Um({camera:Ke,controls:Rf,groundY:lo,locked:()=>Ve.pending,canvas:je.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),turnEl:document.getElementById("turn"),collideCamera:e=>{ba.holds()||x2(e)},fov0:m2(innerWidth/innerHeight),touchFirst:Ba,onHeroKey:()=>{ba.release(),Tf()}});h2.bindFly(bn);var{FLY:In,MOVE:gf,fly:y2,walk:w2}=bn;await new Promise(e=>setTimeout(e,0));var ws=au({scene:Xe,camera:Ke,groundY:lo,still:Ei,lightTier:Oe});window.LIFE=ws;await new Promise(e=>setTimeout(e,0));var dl=lu({scene:Xe,camera:Ke,groundY:lo,obstacles:yo,still:Ei,visitsAllowed:()=>!window.HOUSE_WALK?.walking&&!so?.busy&&pl.state==="done"});window.SONGBIRD=dl;window.MOVE=gf;var ba=Qp({camera:Ke,canvas:je.domElement,FLY:In,groundY:lo,trunk:()=>yo.trunk,moving:()=>bn.KEYS.w||bn.KEYS.a||bn.KEYS.s||bn.KEYS.d||!!(gf.f||gf.r),enabled:()=>pl.state==="done"&&In.on&&!Ve.pending,onChange:e=>document.body.classList.toggle("seated",e)});ht&&(window.OPENING=pl,window.SEAT=ba);var ma=[],gi=[],on=[],vf,xf=[],yf=null,ol=null,ys=da({at:38,back:32}),wf=da({at:54,back:51}),E2=da(Oe?{at:45,back:40}:{at:90,back:80}),Hn=Oe&&mr&&!$e.has("fulldetail")?[]:null,di=Oe&&mr&&!$e.has("fulldetail"),pa=!Oe&&mr&&!(ht&&$e.get("mirrorlod")==="0")?[]:null,Q5=[.003,.01],Ef=pa?da({at:1/0,back:-1/0}):null,_f=Oe&&!$e.has("fullmeadow"),pn=[],Pn=null,vi=null,b2=ac(2.45,xa),{WIND:wo,Wind:Is,Grass:yn,Cloth:Et}=Ip({islandTop:b2,clothWorkerUrl:new URL("./cloth-worker.js?v="+Nn,import.meta.url).href,syncCloth:$e.has("syncCloth"),field:Oe?[96,48]:[160,80]}),Lf=su({scene:Xe,camera:Ke,wind:wo,still:Ei});Oe&&pn.push(Lf.mesh);window.SMOKE=Lf;var B2=ip({wind:()=>Is,collide:yo,treeDrop:xa.offsets[ye.nodes.tree],names:ye.substrings,build:vn});await B2.ready();var{Tree:kt,TREE_VOLUME:nl,CROWN:ga,LEAF_CUTOUT:cf,LEAF_SHAPE_DECL:lf,BARK_DECL:R5,BARK_SHAPE:k5,BARK_GIRTH:T5,LEAF_SHAPE:Yp,bleedLeafAtlas:jp,judgeTwigs:D5}=B2,z5=fetch("./tree-prune.bin?v="+vn).then(e=>e.ok?e.arrayBuffer():null).then(e=>e?lp(e):null).catch(e=>(console.warn("tree-prune.bin did not load; the crown keeps its pasted shoots",e),null)),Jp={value:new lt(.269,.1863,.1262)},Bs=null,gn=Wh(Oe?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),Ff={value:Oe?.06:.25},xi={value:new Fe(Oe?6:5,Oe?60:38)},hl={value:Oe?.3:1},I2={value:Oe?2.04:1e3},Hf={value:Oe?.46:0};zl({near:hl.value,far:Ff.value,from:xi.value.x,to:xi.value.y,feet:Hf.value});var ll=Oe?Uh({near:.6,far:.3,from:40,to:90}):null,ur=Oe?da({at:80,back:65}):null,fl=Oe?da({at:1/0,back:-1/0}):null,hi=null;window.CROWN=ga;var _r={level:{value:.02}};fh(a2,_r.level);var rl=new pt,Ft=gl,Ht={map:{value:null},matrix:{value:new tt},size:{value:new Fe(2048,2048)},on:{value:0},lite:{value:Oe&&!$e.has("fulldetail")&&!(ht&&$e.get("shlite")==="0")?1:0}},C2={value:0},ml={value:1},Nf={value:Oe?.35:.25},yi={c:{value:new j},h:{value:new j(1,1,1)}},Pf=nm(je,yi,{pairs:Oe?7:10,reach:Oe?4.2:5.4,thick:Oe,sync:$e.has("capture")});$e.get("sward")==="0"&&(Lt.on=!1);ht&&(window.SWARD_AT=Pf);var xn={c:{value:new vt(0,0,1,0)},half:{value:new Fe(0,0)},hc:{value:new vt(0,0,1,0)},hh:{value:new Fe(0,0)}};function _5(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],a=e.x+1.75,i=e.z+4.387,s=a*n[0]+i*n[1],l=a*o[0]+i*o[1],h=t.max.y-t.min.y,u=Math.min(1,Math.max(0,(e.y-t.min.y)/h)),A=(v,E,B)=>{let r=Math.min(1,Math.max(0,(B-v)/(E-v)));return r*r*(3-2*r)},f=s/6.87,c=l/4.63,m=v=>Math.min(1.2,Math.max(-1.2,v)),d=-.16*(1-f*f)*A(.45,1,u)+.045*Math.sin(f*5.1+1.3)*A(.4,.62,u),g=.055*u*(.6+.4*Math.sin(f*2.3+.7))*m(c),p=.04*u*(.6+.4*Math.sin(c*2.9+2.1))*m(f),w=o[0]*g+n[0]*p+.018*Math.sin(e.y*1.7+s*.9)*u,b=o[1]*g+n[1]*p+.018*Math.sin(e.y*1.3+l*1.1)*u;return new j(w,d,b)}var L5={value:kr.points.slice(0,-1).map((e,t)=>new vt(...e,...kr.points[t+1]))},F5=`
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
  const float ISLAND_TOP = ${b2.toFixed(2)};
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
`,Xp=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW;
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
  #endif`,N5="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function ha(e,t,n=!1,o=[1,1,1],a=!1,i=!1,s=!1,l=null){let[h,u,A]=o.map(f=>f.toFixed(4));t==="tree"&&l&&(e.defines=Object.assign(e.defines||{},{[l.__define]:""})),e.onBeforeCompile=f=>{if((t==="blade"||t==="tree")&&(f.uniforms.uGardenBrush=Ao()),f.uniforms.uWt=wo.t,t==="blade"&&(f.uniforms.uWindMean=wo.spd,f.uniforms.uGustDir=wo.gust,f.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+f.vertexShader),t==="tree"&&l)for(let[c,m]of Object.entries(l))c!=="__define"&&(f.uniforms[c]=m);f.uniforms.uMirror=C2,f.uniforms.uLod=ml,f.uniforms.uLodFar=Ff,f.uniforms.uLodNear=hl,f.uniforms.uLodFeet=Hf,f.uniforms.uLodRamp=xi,f.uniforms.uWidenMax=I2,f.uniforms.uMirrorKeep=Nf,f.uniforms.uMirrorScale=WA,f.uniforms.uStepC=xn.c,f.uniforms.uStepHalf=xn.half,f.uniforms.uHouseC=xn.hc,f.uniforms.uHouseHalf=xn.hh,ko&&(t==="blade"||t==="petal")&&(Object.assign(f.uniforms,ko.uniforms),f.vertexShader=Ks+aa+f.vertexShader,f.fragmentShader=Ks+aa+f.fragmentShader),t==="tree"&&(f.vertexShader=f.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(f.vertexShader=zu+f.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(f.vertexShader=fu+f.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*branchRotation(_bmeta,.55)*branchRotation(_smeta,.85)*objectNormal;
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
`+f.vertexShader,f.uniforms.uRootC=yi.c,f.uniforms.uRootH=yi.h,f.vertexShader=f.vertexShader.replace("attribute float _height;",`#ifndef SWARD
attribute vec4 _height4;
#endif
#define _height (_height4.x)`).replace("#include <color_vertex>",`#ifdef SWARD
 swardPoint();
 vColor = swTint;
#else
#include <color_vertex>
#endif`),f.vertexShader=`#define SWARD_SCALE vec3(${h}, ${u}, ${A})
`+tm+f.vertexShader,f.uniforms.uSward=Lt.uniform):t==="blade"&&i&&(f.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+f.vertexShader),f.uniforms.uGrassLean=yn.uLean,f.uniforms.uGrassFlut=yn.uFlut,f.uniforms.uGrassTex=yn.uTex,f.uniforms.uGrassMin=yn.uMin,f.uniforms.uGrassSize=yn.uSize,f.uniforms.uTrunk=kt.uTrunk,f.uniforms.uBranch=kt.uBranch,f.uniforms.uTreeBase=kt.uBase,f.uniforms.uTreeH=kt.uHeight,f.uniforms.uFlutter=kt.uFlutter,f.uniforms.uTreeC=kt.uCentre,f.uniforms.uTreeW=kt.uWidth,f.uniforms.uLeafScale=gn.uniforms.uLeafScale,f.uniforms.uShMatrix=Ht.matrix,f.uniforms.uShMap=Ht.map,f.uniforms.uShSize=Ht.size,f.uniforms.uShOn=Ht.on,f.uniforms.uShLite=Ht.lite,(t==="blade"||t==="petal")&&(Object.assign(f.uniforms,zf.uniforms),f.vertexShader=`#define HAS_PART
`+dp()+f.vertexShader),t==="blade"&&(f.uniforms.uBladeSun=Ft,f.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+Xp+f.vertexShader,f.fragmentShader=Xp+`uniform vec3 uBladeSun;
`+f.fragmentShader),t!=="tree"&&(f.uniforms.uRearEntry=L5,f.uniforms.uRearEntryBounds={value:new vt(Math.min(...kr.points.map(c=>c[0]))-.6,Math.min(...kr.points.map(c=>c[1]))-.6,Math.max(...kr.points.map(c=>c[0]))+.6,Math.max(...kr.points.map(c=>c[1]))+.6)},f.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="petal"&&ko?`
        #ifdef LOOK_GROUND
        vec2 rootDelta=vEntryRest-uTreeFoot;
        if(dot(rootDelta,rootDelta)<2.62) discard;
        if(groundMask(vEntryRest).r>.004 && footTraffic(vEntryRest).g>.128) discard;
        #endif
        #ifdef LOOK_LAWN


        if(fract(sin(dot(floor(vEntryRest*8.),vec2(12.99,78.23)))*43758.55) < .64*smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest))) discard;
        #endif
        `:""}
        ${t==="petal"?`${a1}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),f.fragmentShader=No+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${H5}
         ${N5}
         `:""} { float msh = meadowShadow(); diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); }`)),f.vertexShader=F5+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${Dl[0].toFixed(1)}, ${Dl[1].toFixed(1)}, lodDist)), uLod);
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
                 ${om}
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
      }`)},(t==="blade"||t==="petal"&&i)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}function P5(e,t,n){let o=e.geometry,a=o.attributes._height,i=o.attributes.position;if(a&&!o.userData.bladeRestBaked){let l=e.matrixWorld.elements,h=i.count,u=[];for(let g=0;g<8;g++){let p=t[g],w=t[g+1];u.push(p&&w?[p[0],p[1],w[0],w[1]]:[0,0,0,0])}let A=(g,p,w)=>{let b=Math.min(Math.max((w-g)/(p-g),0),1);return b*b*(3-2*b)},f=1/n.y,c=performance.now(),m=i.array,d=a.array;for(let g=0;g<h;g++){let p=m[g*3],w=m[g*3+1],b=m[g*3+2],v=l[0]*p+l[4]*w+l[8]*b+l[12],E=l[2]*p+l[6]*w+l[10]*b+l[14],B=Math.min(Math.max(d[g],0),1),r=1e3;for(let[R,_,L,H]of u){let D=L-R,z=H-_,G=Math.min(Math.max(((v-R)*D+(E-_)*z)/Math.max(D*D+z*z,1e-5),0),1),W=v-(R+G*D),F=E-(_+G*z);r=Math.min(r,Math.hypot(W,F))}let x=1-A(.3,1.05,r),y=B*.72*.78*x;B*=1-.78*x;let I=v+1.75014,S=E+4.38657,Q=I*.6436-S*.7654,T=-I*.7654-S*.6436,M=Math.max(Math.abs(Q)-6.45,0),k=Math.max(Math.abs(T)-4.26,0),C=1-A(.25,2.4,Math.hypot(M,k));y+=B*.72*.43*C,B*=1-.43*C,m[g*3+1]=w-y*f,d[g]=B}i.needsUpdate=!0,a.needsUpdate=!0,o.userData.bladeRestBaked=!0,console.info(`blades: rest-pose corridor + foundation baked into ${h} verts in ${(performance.now()-c).toFixed(0)} ms`)}for(let l of["normal","uv","_flower_flex"])o.attributes[l]&&o.deleteAttribute(l);let s=o.attributes.color;if(s&&s.array instanceof Float32Array){let l=new Uint8Array(s.count*s.itemSize);for(let h=0;h<l.length;h++)l[h]=Math.round(Math.min(Math.max(s.array[h],0),1)*255);o.setAttribute("color",new Ne(l,s.itemSize,!0))}}function G5(e){let t=e.geometry.userData.bladeChunks,n=e.geometry.index;if(!t||t.length<2||!n)return[e];let o=e.geometry,a=o.attributes.position,i=n.array,s=new j,l=t.map(u=>{let A=new ot;for(let[c,m]of Object.entries(o.attributes))A.setAttribute(c,m);A.setIndex(new Ne(i.subarray(u.start,u.start+u.count),1));let f=new pt;if(o.userData.meadowRepack&&u.min&&u.max)f.min.set(...u.min).divide(e.scale),f.max.set(...u.max).divide(e.scale);else for(let c=u.start;c<u.start+u.count;c++)f.expandByPoint(s.fromBufferAttribute(a,i[c]));return A.boundingBox=f,A.boundingSphere=f.getBoundingSphere(new Ut),A.userData=o.userData,A});e.geometry=l[0],o.setIndex(null);for(let u of Object.keys(o.attributes))o.deleteAttribute(u);let h=[e];for(let u=1;u<l.length;u++){let A=new Ie(l[u],e.material);A.name=e.name+"_c"+u,A.userData=e.userData,A.castShadow=e.castShadow,A.receiveShadow=e.receiveShadow,e.parent.add(A),A.position.copy(e.position),A.quaternion.copy(e.quaternion),A.scale.copy(e.scale),ma.push(A),h.push(A)}return console.info(`blades: split into ${l.length} frustum-culled chunks`),h}async function $p(e){let t=performance.now(),n=await Kd(e,tn);return ht&&(Ye.bake=Ye.bake||[]).push([e.name,Math.round(performance.now()-t)]),n}var wi=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));wa.useWorkers?.(wi);var bf=1,W5=()=>{bf++===0&&wa.useWorkers?.(wi);let e=!0;return()=>{e&&--bf===0&&wa.useWorkers?.(0),e=!1}},S2=new MessageChannel,M2=[];S2.port1.onmessage=()=>M2.shift()();var mn=()=>new Promise(e=>{M2.push(e),S2.port2.postMessage(0)}),Bf=0,tn=async e=>{performance.now()-Bf<4||(e&&ro(e),await mn(),Bf=performance.now())},Ye={t0:E5};if(ht){let e=(t,n,o)=>{let a=t[n];a&&(t[n]=function(...i){let s=performance.now();Ye[o+"First"]||(Ye[o+"First"]=s),Ye[o+"N"]=(Ye[o+"N"]||0)+1;let l=a.apply(this,i);return l&&l.then?l.then(h=>(Ye[o+"Last"]=performance.now(),h)):l})};e(wa,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var Es=new Fi().setMeshoptDecoder(wa),va=/island_world_phone/.test(i2)?new Aa().setWorkerLimit(wi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(je):null;va&&(Es.setKTX2Loader(va),va.init());var $t=$e.get("fish")!=="0"?Du({scene:Xe,time:wo.t,light:e=>An(e,Ft,Ht,Xt)}):null;$t&&on.push($t.group);var If=[],ff=[],so=null,Al=await f2;f2=null;ro({type:"stage",stage:"decoding"});Ye.fetched=performance.now();var U5=ht&&$e.has("meadowrest")&&!Sf&&!_f,Q2=()=>Promise.all([Wi({url:y5,abs:c2,cache:"background"},()=>{}),U5?Wi({url:w5,abs:l2,cache:"background"},()=>{}):null]);async function Zp([e,t],n){Ye.meadowFetched=performance.now();let o={rest:t,twins:t?0:_f?F0:65536,workerUrl:new URL("./meadow-worker.js?v="+Nn,import.meta.url).href,workers:n},a=Sf?Es:new Fi().register(i=>o.plugin=new qc(i,o));try{let i=await a.parseAsync(e,"./");return o.plugin&&(Ye.meadowDecode=Math.round(o.plugin.ms)),Ye.meadowParsed=performance.now(),i}finally{o.rest=null}}var al,bs=Al&&Q2();bs&&bs.catch(()=>{});Al&&Es.parse(Al,"./",async e=>{Al=null,Ye.parsed=performance.now(),!Sf&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!$e.has("interior")&&!navigator.connection?.saveData&&(al=bs.then(r=>Zp(r,1)),al.catch(()=>{}),bs=null),await x5,ro({type:"stage",stage:"building",frac:0}),await mn();let t=e.scene;e=null,Au(t,Je,xa);let n=t.getObjectByName(ye.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,a=new Map;{let r=[];t.traverse(x=>{x.isMesh&&x.userData.lodOf!==void 0&&r.push(x)});for(let x of r){let y=a.get(x.userData.lodOf)||{};y[x.userData.lodLevel]=x.geometry.index,a.set(x.userData.lodOf,y),x.removeFromParent()}r.length&&console.info(`phone levels: ${a.size} meshes baked in the file - no simplifier`)}let i=r=>{let x=r;for(;x.parent;)x=x.parent;return x},s=async r=>{if(!r.isMesh)return;let x=r.geometry.userData&&r.geometry.userData.quant;if(x&&!r.geometry.userData.dequantized){r.geometry.userData.dequantized=!0;let P=performance.now();for(let[V,O]of Object.entries(x)){let Y=performance.now(),te=V==="POSITION"?"position":V==="TEXCOORD_0"?"uv":V.startsWith("TEXCOORD_")?"uv"+V.slice(9):V.toLowerCase(),ee=r.geometry.attributes[te];if(!ee)continue;let ae=ee.isInterleavedBufferAttribute?ee.data.array:ee.array;if(!(ae instanceof Int16Array))continue;if($m.has(V)){r.geometry.setAttribute(te+"q",ee),r.geometry.deleteAttribute(te),(r.geometry.userData.quantGpu=r.geometry.userData.quantGpu||{})[te]={c:O.c.slice(),h:O.h.slice()};continue}let oe=ee.itemSize,Z=ee.count,$=new Float32Array(Z*oe),me=ee.isInterleavedBufferAttribute?ee.data.stride:oe,he=ee.isInterleavedBufferAttribute?ee.offset:0,ue=O.c,ge=O.h.map(le=>le/32767);for(let le=0;le<Z;le+=16384){le&&await tn();let Me=Math.min(Z,le+16384);for(let ze=le,ke=he+le*me;ze<Me;ze++,ke+=me)for(let se=0;se<oe;se++){let pe=ae[ke+se];$[ze*oe+se]=ue[se]+ge[se]*(pe<-32767?-32767:pe)}}r.geometry.setAttribute(te,new Ne($,oe)),ht&&(Ye.dequantDetail=Ye.dequantDetail||[]).push([r.name,V,+(performance.now()-Y).toFixed(1),ee.isInterleavedBufferAttribute?"IL":"BA"])}let U=r.material?.name;if(U===ye.materials.houseRoofBoards&&Wu(r.geometry.attributes.position),U===ye.materials.houseRoofBoards&&(Ld(r.geometry),_d(r.geometry)),(U===ye.materials.houseRoofBoards||U===ye.materials.houseRoofEdgeTrim||U?.startsWith(ye.prefixes.housePlaster))&&zd(r.geometry.attributes.position),U?.startsWith(ye.prefixes.housePlaster)){let V=Od(r.geometry);ht&&V&&(Ye.posts=V),Ud(r.geometry,Ne)}let q=performance.now();r.geometry.boundingBox=null,r.geometry.boundingSphere=null,r.geometry.attributes._tree_id||r.geometry.computeBoundingSphere(),ht&&(Ye.dequant=Ye.dequant||[]).push([r.name,Math.round(performance.now()-P),"sphere",Math.round(performance.now()-q)])}if(r.geometry.attributes._tree_id&&await Zm(r.geometry,i(r),tn),r.name.startsWith(ye.prefixes.treeTable)){r.visible=!1;return}if(r.name.includes(ye.substrings.clothes)){let P=r.geometry.attributes.normal;if(P&&!(P.array instanceof Float32Array)){let U=new Float32Array(P.count*3);for(let q=0;q<P.count;q++)for(let V=0;V<3;V++)U[q*3+V]=P.getComponent(q,V);r.geometry.setAttribute("normal",new Ne(U,3))}}if(r.name.includes(ye.substrings.bench)){r.position.set(26.8,r.position.y,-2.3),r.updateWorldMatrix(!0,!1),r.geometry.dispose();let P=r.matrixWorld.elements,U=r.scale;r.geometry=Fu(U,Oe,(q,V)=>lo(P[0]*q/U.x+P[8]*V/U.z+P[12],P[2]*q/U.x+P[10]*V/U.z+P[14])-P[13])}r.name.includes(ye.substrings.clothes)&&vh(r,lo),r.material?.name===ye.materials.pier&&(r.geometry.dispose(),r.geometry=ph(Oe)),r.material?.name===ye.materials.boat&&(r.geometry.dispose(),r.geometry=ch(Oe));let y=r.material,I=y&&(y.emissiveMap||y.map)||null;I&&(I.colorSpace=mo,r.userData.uniformPlaster=!!y?.name?.startsWith(ye.prefixes.housePlaster),y?.name?.startsWith(ye.prefixes.housePart)&&(I.anisotropy=Math.min(8,je.capabilities.getMaxAnisotropy()))),oo.has("warp")&&y?.name?.startsWith(ye.prefixes.housePart)&&(r.userData.houseWarp=!0,r.updateWorldMatrix(!0,!1),r.geometry.boundingBox||r.geometry.computeBoundingBox(),rl.union(r.geometry.boundingBox.clone().applyMatrix4(r.matrixWorld))),r.geometry.attributes.color_1&&(r.geometry.setAttribute("color",r.geometry.attributes.color_1),r.geometry.deleteAttribute("color_1"));let S=!!r.geometry.attributes.color,Q=!!y?.name?.includes(ye.substrings.bark),T=!!y?.name?.includes(ye.substrings.leaf),M=!!y?.name?.endsWith(ye.substrings.oil)&&(Q||T);M&&T&&!oo.has("tree")&&(I=uu());let k=T,C=!k&&y&&y.name&&y.name.includes(ye.substrings.petal);if(r.name===ye.nodes.water){vi=Xm({renderer:je,camera:Ke,scene:Xe,memoryTier:Oe,time:wo.t,shadow:Ht,boatWaterline:a2,sun:Ft,dev:ht&&$e.get("wdev")?$e.get("wdev").split(","):[],ground:ko,mirror:{MIRROR:C2,MIRROR_KEEP:Nf,LOD:ml,knobs:ut,applyBladeLod:_l,skip:pn,leaf:gn,holdFrame:()=>(Cf&1)===1,lods:ur||Ef}}),Pn=vi.mesh,ws.setRipples(vi.ripples),r.visible=!1;return}let R=new ft({map:I,vertexColors:k||Q?S:S&&!I,side:ct,fog:!0});R.name=y?.name||"",y?.name===ye.materials.pier&&gh(R,_r.level),y?.name===ye.materials.housePaintRetint&&R.color.setRGB(.86,.82,.76),y?.userData.tint&&R.color.setRGB(...y.userData.tint),y?.name===ye.materials.houseRearDoor&&R.color.setRGB(4.5,2.9,1.9);let _=y?.name===ye.materials.housePaintRetint||y?.name===ye.materials.houseRearDoor;if((_||y?.name?.startsWith(ye.prefixes.houseWindow)&&r.geometry.attributes.position.count===4)&&(r.geometry.boundingBox||r.geometry.computeBoundingBox(),Yu(r.geometry.boundingBox,_)),y?.name===ye.materials.houseRearDoor){let P=r.geometry.attributes.uv;for(let U=0;U<P.count;U++)P.setX(U,1-P.getX(U));P.needsUpdate=!0}if(_&&ed(R,Kn[y.name===ye.materials.houseRearDoor?1:0]),(y?.name===ye.materials.boat||y?.name===ye.materials.rope)&&uh(R,r,y.name===ye.materials.rope),!I&&!S&&y&&R.color.copy(y.emissive&&y.emissive.getHex()?y.emissive:y.color),(C||k)&&(r.renderOrder=1),k&&(r.userData.treeCards=!0),Q&&(r.userData.treeBark=!0),k&&(R.alphaTest=.5,R.transparent=!1,S||console.warn("tree cards: no COLOR_0 in the GLB - the per-card tint is missing (re-run scripts/export_web.sh)"),I||console.warn("tree cards: no atlas texture in the GLB")),y?.name?.startsWith(ye.prefixes.houseWindow)){r.geometry.boundingBox||r.geometry.computeBoundingBox();let P=Q1(r.geometry.boundingBox);r.geometry.attributes.position.count>4&&(R.polygonOffset=!0,R.polygonOffsetFactor=1,R.polygonOffsetUnits=0),R.onBeforeCompile=U=>{U.uniforms.uWindowSky=u2,U.uniforms.uSkyShift=hr.shift,U.uniforms.uSkyNear=hr.near,U.uniforms.uVisibleSun=gl,U.uniforms.uVisibleSunOn=Qf;let q=Sc.materials[y.name]||{reflection:1,blur:1};U.uniforms.uGlazing={value:new Fe(q.reflection,q.blur)},U.uniforms.uRoomPaint=vl,U.uniforms.uDrape={value:P},U.uniforms.uRoomSettings={value:new Fe(q.interior||0,q.roomVariation||0)},U.uniforms.uBlindOpening={value:q.blindOpening||0},U.uniforms.uFrontDaylight={value:q.frontDaylight||0},U.uniforms.uRoomSun=Ft,U.uniforms.uFrontGlazing={value:q.frontGlazing||0},U.uniforms.uSideCurtains={value:q.sideCurtains||0},U.uniforms.uGlazingLift={value:q.lift||0},U.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+U.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),U.fragmentShader=Zi+Ul+Ol+k1+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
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
            ${R1}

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
          #include <opaque_fragment>`)},R.customProgramCacheKey=()=>"painted-window-glass-v368b"}r.userData.uniformPlaster&&Td(R,Je,p0,Ft,Ht,No,Xt);let L=!!y?.name?.startsWith(ye.prefixes.houseChimney),H=!!y?.name?.startsWith(ye.prefixes.houseFlashing);(L||H)&&od(R,Je,Ft,Ht,No,Xt,H);let D=r.name.includes(ye.substrings.bench);D&&Nu(R,Ft,Ht,No,Xt);let z=!!y?.name?.startsWith(ye.prefixes.houseGarden);if(z&&dc(R,Ft,Ht,No,Xt,null,y.name===ye.materials.doorStep),y?.name?.startsWith(ye.materials.houseSillFlowers)&&(r.visible=!1),r.material=R,r.userData.basic=R,r.userData.oilTree=M,r.userData.keepPainted=z||D||L||H||r.userData.uniformPlaster||S&&!I||C||!M&&(Q||T),ma.push(r),ud(r.name,y?.name)){if(r.castShadow=!(Oe&&(Q||r.name.includes(ye.substrings.clothes))),r.receiveShadow=!0,Oe&&(Q||r.name.includes(ye.substrings.clothes))&&pn.push(r),Oe&&Q&&(r.userData.lightenRatio=.1,r.userData.lightenError=.06),Oe&&r.name.includes(ye.substrings.clothes)&&(r.userData.lightenRatio=.3),r.name.includes(ye.substrings.house)?(Kp(r,yo.pad,"house"),ba.addOccluder(r)):r.name.includes(ye.substrings.bench)&&Kp(r,1.9),r.name.includes(ye.substrings.bench)){let P=new j(1,0,0).transformDirection(r.matrixWorld),U=new j(0,0,1).transformDirection(r.matrixWorld),q=r.geometry.boundingBox.getCenter(new j).applyMatrix4(r.matrixWorld),V=r.geometry.attributes.position,O=new j,Y=-1e9;for(let ee=0;ee<V.count;ee++)Y=Math.max(Y,O.fromBufferAttribute(V,ee).applyMatrix4(r.matrixWorld).y);let te=new Map;for(let ee=0;ee<V.count;ee++){if(O.fromBufferAttribute(V,ee).applyMatrix4(r.matrixWorld),O.y<Y-.12)continue;let ae=O.clone().sub(q).dot(P),oe=Math.round(ae/.05),Z=te.get(oe);(!Z||O.y>Z.y)&&te.set(oe,{a:oe*.05,y:O.y,f:O.clone().sub(q).dot(U)})}dl.setPerch({c:q,along:P,front:U,bins:[...te.values()].sort((ee,ae)=>ee.a-ae.a)})}else r.name.includes(ye.substrings.clothes)&&S5(r,1.8);r.name.includes(ye.substrings.bench)&&ba.addBench(r)}else r.receiveShadow=!0;if(M&&T&&(r.receiveShadow=!0),r.name===ye.nodes.meadow||r.parent?.name===ye.nodes.meadow){let Re=function(de,Pe){let Ge=1/0,rt=1/0,qe=1/0,mt=-1/0,dt=-1/0,Pt=-1/0;for(let At=de*3;At<Pe*3;At+=3){let it=_e[At],Eo=_e[At+1],Vt=_e[At+2];Ge=Math.min(Ge,it),rt=Math.min(rt,Eo),qe=Math.min(qe,Vt),mt=Math.max(mt,it),dt=Math.max(dt,Eo),Pt=Math.max(Pt,Vt)}return{min:[Ge,rt,qe],max:[mt,dt,Pt]}},P=i(r).getObjectByName(ye.nodes.meadowTable),U=P&&(P.geometry||P.children[0]?.geometry);if(!U){console.warn("meadow repack: no WEB_meadow_table");return}let q=r.geometry,V=q.userData||{};ro({type:"stage",stage:"expanding"});let O=V.patterns||[],Y={root:U.attributes.position,col:U.attributes.color||null,ph:U.attributes._phase,cnt:U.attributes._count,pat:U.attributes._pattern},te=!!q.attributes.color,ee=Y.root.count,ae=q.attributes.position.count,oe=performance.now();P.updateWorldMatrix(!0,!1);let Z=(P.geometry?P:P.children[0]).matrixWorld,$=new j,me=O.map(de=>de.length/3),he=O.map(de=>de.join()===Hi?PA:de),ue=md(q,r.scale,o,ko,$t?.footprint),ge=_f,{fileStart:le,bph:Me,capacity:ze}=await xm(Y.cnt,Y.ph,ge,tn),ke=new Int16Array(ze*4),se=te?null:new Uint8Array(ze*3),pe=new Uint16Array(ze),re=0,ie=O.map(de=>Xh(Math.max(...de)+1,de,Hi)),Ce=[],Se=[],Be=new Uint32Array(ee+1),_e=new Float32Array(ee*3);for(let de=0;de<ee;de++){(de&16383)===0&&de&&await tn({type:"stage",stage:"expanding",frac:.6*de/ee});let Pe=Math.round(Y.root.getX(de)*32767),Ge=Math.round(Y.root.getY(de)*32767),rt=Math.round(Y.root.getZ(de)*32767);$.set(Pe,Ge,rt).divideScalar(32767).applyMatrix4(Z),_e[de*3]=$.x,_e[de*3+1]=$.y,_e[de*3+2]=$.z;let qe=le[de+1]-le[de],mt=Me[de];if(Be[de]=re,Me[de]=mt===65535?0:mt,ge&&Me[de]>=F0)continue;let dt=ue($.x,$.y,$.z,le[de],qe,Me[de]/65535),Pt=dt?qe:ge?0:qe&1;if(!Pt)continue;let At=dt?hd($.x,$.y,$.z,o,lo,q.attributes.position,le[de],r.scale):0,it=Ge+Math.round(At*(32767/Z.elements[5]));dt&&ie[Y.pat.getX(de)]&&(Ce.push(re),Se.push(qe),$h(q.attributes.position,le[de],qe,$.y,lo($.x,$.z),r.scale));let Eo=Jh(dt,qe===8&&O[Y.pat.getX(de)]?.join()===Hi);for(let Vt=0;Vt<Pt;Vt++){let ho=(re+Vt)*4;ke[ho]=Pe,ke[ho+1]=it,ke[ho+2]=rt,ke[ho+3]=Eo,pe[re+Vt]=mt}if(se){let Vt=Math.round(Y.col.getX(de)*255),ho=Math.round(Y.col.getY(de)*255),Lr=Math.round(Y.col.getZ(de)*255);for(let qo=0;qo<Pt;qo++)se[(re+qo)*3]=Vt,se[(re+qo)*3+1]=ho,se[(re+qo)*3+2]=Lr}re+=Pt}Be[ee]=re,le[ee]!==ae&&console.warn("meadow repack: vertex count mismatch",le[ee],ae);let ne=de=>Be[de+1]>Be[de]&&ke[Be[de]*4+3]!==0;{let de=new j,Pe=new eo,Ge=new j;Z.decompose(de,Pe,Ge),Math.abs(Pe.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),yi.c.value.copy(de),yi.h.value.copy(Ge)}q.attributes._height&&!q.attributes._height4&&(q.setAttribute("_height4",q.attributes._height),q.deleteAttribute("_height"));let ve={},Ae=de=>{let Pe=de.isInterleavedBufferAttribute?de.data.array:de.array,Ge=de.itemSize,rt=de.isInterleavedBufferAttribute?de.data.stride:Ge,qe=de.isInterleavedBufferAttribute?de.offset:0,mt=new Pe.constructor(re*Ge);for(let dt=0;dt<ee;dt++){let Pt=Be[dt+1]-Be[dt];if(!Pt)continue;let At=Be[dt]*Ge,it=le[dt]*rt+qe;for(let Eo=0;Eo<Pt;Eo++,At+=Ge,it+=rt)for(let Vt=0;Vt<Ge;Vt++)mt[At+Vt]=Pe[it+Vt]}return new Ne(mt,Ge,de.normalized)},Qe=await ym(q.attributes,Be,le,tn,!ge);if(Qe)ve.position=Qe.position,Zh(Qe.position.array,Ce,Se);else for(let[de,Pe]of Object.entries(q.attributes))ve[de]=re<ae?Ae(Pe):Pe;ge&&await tn(),ve._root3q=new Ne(ke.subarray(0,re*4),4,!0),ve._phase=new Ne(pe.subarray(0,re),1,!0),se&&(ve.color=new Ne(se.subarray(0,re*3),3,!0));let K=(de,Pe,Ge)=>de.isInterleavedBufferAttribute?new qn(de.data,de.itemSize,de.offset+Pe*de.data.stride,de.normalized):new Ne(de.array.subarray(Pe*de.itemSize,Ge*de.itemSize),de.itemSize,de.normalized),fe=U.userData||{},be=xh(ve,Be,r.scale,Z,I2.value,ut),Te=fe.bladeChunks&&fe.bladeChunks.length?fe.bladeChunks:[{bladeStart:0,bladeCount:ee}],nt=[];for(let de=0;de<Te.length;de++){let Pe=Te[de],Ge=Pe.bladeStart+Pe.bladeCount,{min:rt,max:qe}=Re(Pe.bladeStart,Ge),mt=Pe.max?[0,1,2].map(it=>Math.max(Pe.max[it]-qe[it],rt[it]-Pe.min[it],0)):[1,1,1],dt=Math.ceil(Pe.bladeCount/4),Pt=ge?Be:le,At=Pe.bladeStart;for(;At<Ge;){let it=At,Eo=0;for(;it<Ge&&it-At<dt;){let bt=Pt[it+1]-Pt[it];if(Eo+bt>65535)break;Eo+=bt,it++}it===At&&(it=At+1);let Vt=1048576,ho=be(At,it),{tileOf:Lr}=ho,qo=new Float64Array(it-At),bo=0,Cn=0,pr=0;for(let bt=At;bt<it;bt++)ne(bt)&&(qo[bo++]=(Lr[bt-At]*65536+Me[bt])*Vt+(bt-At),Cn+=me[Y.pat.getX(bt)]||0,pr+=he[Y.pat.getX(bt)]?.length||0);qo.subarray(0,bo).sort();let Ia=new Uint16Array(Cn*3+pr),Ca=new Float32Array(bo),Sa=new Uint32Array(bo),bi=new Uint32Array(bo),Cs=Cn*3,Ss=Be[At],Gn=Be[it],Ms=0,Ma=0,Qs=Cs;ho.first=new Uint32Array(ho.groups[0].length+1).fill(bo),delete ho.tileOf;for(let bt=0;bt<bo;bt++){let J=At+qo[bt]%Vt,X=Me[J];for(;Ma<=Lr[J-At];)ho.first[Ma++]=bt;let ce=O[Y.pat.getX(J)],we=Be[J]-Ss;for(let Le=0;Le<ce.length;Le++)Ia[Ms++]=we+ce[Le];Ca[bt]=Math.fround(X/65535),Sa[bt]=Ms;let Ee=he[Y.pat.getX(J)];for(let Le=0;Le<Ee.length;Le++)Ia[Qs++]=we+Ee[Le];bi[bt]=Qs}let{min:Bi,max:Ii}=Re(At,it);for(let bt=0;bt<3;bt++)Bi[bt]-=mt[bt],Ii[bt]+=mt[bt];nt.push({vA:Ss,vB:Gn,index:Ia,min:Bi,max:Ii,lodR1:Ca,lodEnd:Sa,slimEnd:bi,whole:Cs,cells:ho}),At=it}await tn({type:"stage",stage:"expanding",frac:.6+.4*(de+1)/Te.length})}P.removeFromParent(),U.dispose(),Ye.meadow=performance.now(),console.info(`meadow repack: ${ee} blades, ${re+" of "+ae+(ge?" verts (phone: half the blades)":" verts")}, ${O.length} patterns, ${nt.length} sub-chunks (uint16) expanded in ${(performance.now()-oe).toFixed(0)} ms`),r.updateWorldMatrix(!0,!1);let We=new j;r.matrixWorld.decompose(new j,new eo,We),R.vertexColors=!0,R.needsUpdate=!0,ha(R,"blade",!0,We.toArray(),!0,!0,!0);let et=[];nt.forEach((de,Pe)=>{let Ge=new ot;for(let[mt,dt]of Object.entries(ve))Ge.setAttribute(mt,K(dt,de.vA,de.vB));Qe&&Qe.paint(Ge,de.vA,de.vB),Ge.setIndex(new Ne(de.index,1)),de.index=null;let rt=new pt;rt.min.set(...de.min).divide(r.scale),rt.max.set(...de.max).divide(r.scale),Ge.boundingBox=rt,Ge.boundingSphere=rt.getBoundingSphere(new Ut),Ge.userData=q.userData;let qe;Pe===0?(qe=r,r.geometry=Ge):(qe=new Ie(Ge,r.material),qe.name=r.name+"_c"+Pe,qe.userData=r.userData,qe.castShadow=r.castShadow,qe.receiveShadow=r.receiveShadow,r.parent.add(qe),qe.position.copy(r.position),qe.quaternion.copy(r.quaternion),qe.scale.copy(r.scale),ma.push(qe)),et.push(qe),rn.push({mesh:qe,c:de})}),q.dispose(),console.info(`blades: ${et.length} frustum-culled sub-chunks`),r.userData.keepPainted=!0,r.userData.shadowRole={material:y?.name,cast:!1,receive:!0,response:"meadow"};return}if(r.name===ye.nodes.meadowTable||r.parent?.name===ye.nodes.meadowTable){r.visible=!1;return}let G=(y?.name||"").startsWith(ye.prefixes.housePart);if(S&&!I&&!z&&!G){r.updateWorldMatrix(!0,!1);let P=new j;r.matrixWorld.decompose(new j,new eo,P),P5(r,kr.points,P),ha(R,"blade",!!r.geometry.attributes._height,P.toArray(),!!r.geometry.attributes._phase,!!r.geometry.attributes._root),r.geometry.attributes._root||console.warn("meadow: no _root attribute - blade LOD inactive (run scripts/optimize_glb.sh)"),G5(r),r.geometry.attributes._phase||console.warn("meadow: no _phase attribute in the GLB - blades fall back to a patch-scale pseudo-random (re-export for per-blade wind)")}else if(C){r.updateWorldMatrix(!0,!1);let P=new j;r.matrixWorld.decompose(new j,new eo,P);let U=await r1(r,tn);if(U){if(R.map=null,R.transparent=!1,ha(R,"petal",!0,P.toArray(),!1,!0),ll){let V=r.geometry.attributes._flower_root;ll.attach(r,O=>{let Y=Math.sin(V.getX(O)*12.9898+V.getZ(O)*78.233)*43758.5453;return Y-Math.floor(Y)})}r.castShadow=!1;let q=n1(r,U,!!ll);q&&(gi.push(q),ma.push(...q.meshes)),Oe&&pn.push(r,...q?.meshes||[])}else R.alphaTest=.5,R.forceSinglePass=!0}else if(r.parent&&r.parent.name===ye.nodes.island&&I&&!C){if(ko){let P=gd(r,o,Ea.island,_r.level.value);An(P.material,Ft,Ht,Xt,{leafy:!0}),Xe.add(P),on.push(P)}$t&&$t.sampleGround(r),yo.grid||setTimeout(()=>{yo.grid||M5(r)},1500)}else if(r.name===ye.nodes.tree||Q){let P=await $p(r);kt.init(P),If.push(r);{let V=r.geometry.attributes.position,O=P.min.y+.04*(P.max.y-P.min.y),Y=0,te=0,ee=0;for(let ae=0;ae<V.count;ae++)V.getY(ae)<=O&&(Y+=V.getX(ae),te+=V.getZ(ae),ee++);yo.trunk={x:ee?Y/ee:kt.cx,z:ee?te/ee:kt.cz,r:2.2,top:kt.base+.55*kt.height},console.log(`tree: root (${yo.trunk.x.toFixed(2)}, ${yo.trunk.z.toFixed(2)}) from ${ee} verts, crown centre (${kt.cx.toFixed(2)}, ${kt.cz.toFixed(2)}), ${kt.height.toFixed(1)} m tall`)}let U=J0(r.geometry);ha(R,"tree",!1,[1,1,1],!1,!1,!1,U);let q=new Or({depthPacking:Ur,side:ct});if(ha(q,"tree",!1,[1,1,1],!1,!1,!1,U),q.customProgramCacheKey=()=>"wood-depth-v166",Q&&en(r.geometry,"_sroot")){let V=(O,Y)=>{let te=O.onBeforeCompile;O.onBeforeCompile=ee=>{te&&te(ee),ee.uniforms.uCrownMask=ga.mask,ee.uniforms.uCrownBox=ga.box,ee.uniforms.uLeafKeep=gn.uniforms.uLeafKeep,ee.uniforms.uBarkFlat=Jp,ee.vertexShader=lf+R5+ee.vertexShader.replace("#include <project_vertex>",k5+T5+"#include <project_vertex>"),Y&&(ee.fragmentShader=`uniform vec3 uBarkFlat; varying float vGirth;
`+ap+ee.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`+sp))}};V(R,!0),V(q,!1),q.customProgramCacheKey=()=>"wood-depth-v346"}r.customDepthMaterial=q}else if(k){let P=await $p(r);kt.init(P),If.push(r);let U=J0(r.geometry);ha(R,"tree",en(r.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,U),M&&T&&jp(I);let q=R.onBeforeCompile;if(R.onBeforeCompile=V=>{if(q&&q(V),M){V.uniforms.uOilSun=Ft,V.uniforms.uOilLive=Xt,V.uniforms.uCanopyC=nl.centers,V.uniforms.uCanopyR=nl.radii,V.uniforms.uCanopyRight=nl.right,V.uniforms.uCanopyDepth=nl.depth;let O=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
`,te=en(r.geometry,"_leaf_pivot")?Yp:"";te&&(V.uniforms.uCrownMask=ga.mask,V.uniforms.uCrownBox=ga.box,V.uniforms.uLeafKeep=gn.uniforms.uLeafKeep);let ee=en(r.geometry,"_leaf_seed");V.vertexShader=Y+(te?lf:"")+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed;
`+V.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`${te}
             vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${en(r.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${ee?"_leaf_seed":"0.5"};
             #include <project_vertex>`),V.fragmentShader=No+O+du+`uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed; varying float vLightBias;
            `+V.fragmentShader.replace("#include <map_fragment>",cf).replace("#include <opaque_fragment>",`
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
#endif`)},M){let V=new Or({depthPacking:Ur,map:I,alphaTest:.5,side:ct});ha(V,"tree",en(r.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,U);let O=V.onBeforeCompile;V.onBeforeCompile=Y=>{O(Y),en(r.geometry,"_leaf_pivot")&&(Y.uniforms.uCrownMask=ga.mask,Y.uniforms.uCrownBox=ga.box,Y.uniforms.uLeafKeep=gn.uniforms.uLeafKeep,Y.vertexShader=lf+Y.vertexShader.replace("#include <project_vertex>",Yp+`
#include <project_vertex>`)),Y.fragmentShader=Y.fragmentShader.replace("#include <map_fragment>",cf)},V.customProgramCacheKey=()=>"leaf-depth-v223-"+r.name,r.customDepthMaterial=V}R.customProgramCacheKey=()=>"treecards-"+r.name,console.log(`tree cards: ${r.geometry.attributes.position.count} verts, tint ${S?"COLOR_0":"none"}, canopy ${kt.height.toFixed(1)} m x ${kt.uWidth.value.toFixed(1)} m`)}else r.name.includes(ye.substrings.clothes)&&(r.userData.shadowDynamic=!0,y1(R),Et.pending=r);let W=S&&!I&&!z&&!(y?.name||"").startsWith(ye.prefixes.housePart)||C,F=r.userData.uniformPlaster||L||H||D||z||k||W;F||An(R,Ft,Ht,Xt,{wind:r.name===ye.nodes.tree||Q,turf:r.parent?.name===ye.nodes.island,glass:!!y?.name?.startsWith(ye.prefixes.houseWindow),roof:y?.name===ye.materials.roofPaint1||y?.name===ye.materials.roofPaint2,bark:Q,soft:r.name.includes(ye.substrings.clothes),stiff:Oe&&r.name.includes(ye.substrings.clothes),skim:y?.name===ye.materials.boat||y?.name===ye.materials.pier,trim:y?.name===ye.materials.houseRoofEdgeTrim,houseCentre:new j(...p0.center),ground:r.parent?.name===ye.nodes.island?ko:null,bank:{level:_r.level,time:wo.t}}),r.userData.keepPainted=!0,r.userData.shadowRole={material:y?.name,cast:r.castShadow,receive:r.receiveShadow,response:k?"translucent canopy":W?"meadow":F?"authored sun/fill":"shared sun/fill"};let N=r.geometry.userData.lod&&a.get(r.geometry.userData.lod.id);N&&ur?N.near?r.userData.lodPending={near:N.near,far:N.far||null}:N.far&&(r.userData.lod={near:r.geometry.index,far:N.far,on:"near"},ur.add(r)):Hn&&!N&&!W&&!k&&!C&&r.geometry.index&&r.geometry.index.count>=nf*3&&Hn.push(r),pa&&!W&&!k&&!C&&r.geometry.index&&r.geometry.index.count>=nf*3&&pa.push(r)},l=[];t.traverse(r=>{r.isMesh&&l.push(r)});let h=[],u=performance.now();for(let r=0;r<l.length;r++){let x=l[r];performance.now()-u>4&&(ro({type:"stage",stage:"building",frac:r/l.length}),await mn(),u=performance.now()),Bf=performance.now();let y=performance.now();await s(x),ht&&h.push([x.name,Math.round(performance.now()-y)])}ht&&(Ye.visits=h.sort((r,x)=>x[1]-r[1]).slice(0,8)),Ye.visited=performance.now(),Xe.add(t),on.push(t),Ve.doors=(()=>{let r=t.getObjectByName(ye.nodes.house);return r?Kn.map(x=>r.localToWorld(new j(...x.at))):[]})(),n&&(Ve.view=Rp(n,xt)),Ve.door=Ve.doors[0]||null;{let r=t.getObjectByName(ye.nodes.house);if(r){r.updateWorldMatrix(!0,!1);let x=r.matrixWorld.clone().invert(),y=new j;ws.setKeepOut((I,S)=>(y.set(I,r.matrixWorld.elements[13],S).applyMatrix4(x),y.x>-5.3&&y.x<8.32&&y.z>-8.18&&y.z<1.16))}}let A,f=!1;Ve.prefetch=()=>{if(f||$e.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;f=!0;let r=e1(di);A=caches.open("isola-world").then(async x=>{if(await x.match(r))return null;let y=await fetch(r,{priority:"low"});if(!y.ok)return null;let I=0,S=di?2262132:1975320,T=await(y.body&&typeof TransformStream=="function"?new Response(y.body.pipeThrough(new TransformStream({transform(M,k){I+=M.byteLength,Ve.state==="loading"&&(Ve.progress=Math.max(Ve.progress||0,.55*Math.min(I/S,1))),k.enqueue(M)}}))):y).blob();return T.size!==(di?2262132:1975320)?null:(x.put(r,new Response(T)).catch(()=>{}),T)}).catch(()=>null),A.then(()=>setTimeout(()=>{A=null},15e3))},Ve.load=async()=>{if(Ve.state!=="idle"||$e.has("nohouse"))return;Ve.state="loading",Ve.t0=performance.now();let r=Ve.T={};Ve.progress=0;let x=A;A=null;let y,I=Es;try{if(y=W5(),di){let Q=new Aa().setWorkerLimit(wi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(je);I=new Fi().setMeshoptDecoder(wa).setKTX2Loader(Q)}let{loadInterior:S}=await import("./interior-TYPZ3LB5.js");await S({approaching:x,yieldTask:mn,THREE:Je,scene:Xe,loader:I,phone:di,still:Oo,levelsWorker:$e.has("nolevels")?null:new URL("./simplify-worker.js?v="+Nn,import.meta.url).href,onProgress:Q=>{Ve.T===r&&Ve.state==="loading"&&(Ve.progress=Math.max(Ve.progress,Q))},root:t,collide:yo,memoryTier:Oe,marks:r,lookat:kf,pose:$e.get("interior"),renderer:je,camera:Ke,fly:In,clipAlso:[ye.nodes.meadow,ye.nodes.island],roof:{box:rl,names:ye}}),Ve.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-Ve.t0)} ms`),Ve.pending&&(qr().show("100%",null),window.HOUSE_WALK.enter())}catch(S){Ve.state="failed",qr().hide(),console.error("the house failed to load",S)}finally{Ve.pending&&(Ve.pending=!1,bn.releaseMovement()),y?.(),I!==Es&&I.ktx2Loader.dispose()}},$e.has("interior")&&Ve.load();let c=()=>{--bf===0&&wa.useWorkers?.(0),va&&va.dispose()},m=async()=>{let r=y=>ro({type:"stage",stage:"warming",frac:y}),x;for(let y=0;y<2;y++)try{r(.035),x=await(al||(bs||Q2()).then(I=>Zp(I,wi)));break}catch(I){console.warn("meadow load",I),await Promise.allSettled([Ui(c2),Ui(l2)])}finally{al=bs=null}if(c(),!x){Kh("The meadow could not load.");return}{r(.09);let y=x.scene;x=null,y.userData.terrainProfile!==xa.version&&console.warn("meadow: terrain profile "+y.userData.terrainProfile+" vs the core's "+xa.version);let I=[];y.traverse(S=>{S.isMesh&&I.push(S)});for(let S of I)await tn(),await s(S);if(r(.19),$t&&$t.clearMeadow(y,UA),Fa(y,new Set),rn.length&&!$e.has("capture")){y.updateMatrixWorld(!0);let S=rn[0].mesh,Q=[...OA(),Pf.material(S.material)].filter(T=>T!==S.material).map(T=>YA(S,T));await Ll(Je,je,Xe,y,Q,"meadow",null,T=>r(.19+.19*T)).catch(T=>console.warn("meadow staging",T))}Xe.add(y),on.push(y),Ye.meadowReady=performance.now(),o1().then(S=>{S&&console.info(`cache: ${S} old world file${S>1?"s":""} removed`)})}};{let r=await z5,x=null,y=null;if(t.traverse(I=>{I.isMesh&&I.userData.treeBark&&I.geometry.attributes._tree_id&&(x=I),I.isMesh&&I.userData.treeCards&&I.geometry.index&&en(I.geometry,"_leaf_pivot")&&(y=I)}),x&&r&&fp(r,ua(x.geometry),y&&ua(y.geometry)))if(Jp.value.setRGB(...r.flat),ep(x.geometry,Float32Array.from(r.girth,I=>I>=255?1:I/1e3)),x.geometry.userData.pruned===(Oe?"phone":"full")){if(Ye.treePrune={mode:"baked"},y){let I=j0(y.geometry,"_leaf_seed");gn.attach(y,S=>I.getX(S),!0)}}else{let I=T=>D5(t,gn.keep,r,T==="off"?null:M=>{let k=r.unitOf1[M];return k!==65535&&(r.flags[k]&(T==="all"?1:2))!==0},tn),S=new Map;for(let T of ht?Jc:[ut.treePrune])await mn(),S.set(T,await I(T));await mn(),Bs=Ap({data:r,bark:x,leaf:y,leafLod:gn,leafRows:y&&ua(y.geometry),judge:T=>S.get(T),keepFull:ht});let Q=Bs.apply(ut.treePrune);Ye.treePrune=Q,console.info(`crown (${Q.mode}): ${Q.shootsDropped} of ${Q.shoots} shoots out (${Q.judged} judged bare or outside), bark ${Q.bark[0]} -> ${Q.bark[1]} tris${Q.barkFar?`, its far level ${Q.barkFar[0]} -> ${Q.barkFar[1]}`:""}, leaves ${Q.leaf?Q.leaf[0]+" -> "+Q.leaf[1]:"-"} tris (drawn ${Q.leavesDrawn}) in ${Q.ms} ms`)}else if(x&&console.warn("tree-prune.bin does not fit this world file; the crown is drawn whole"),y){let I=j0(y.geometry,"_leaf_seed");gn.attach(y,S=>I.getX(S))}if(ht&&(window.CROWN_PRUNE=Bs),x&&!x.castShadow){let I=C1(x.geometry.attributes.position,ca.trunk_base_world,10.5);I&&(Xe.add(I),pn.push(I))}}Ye.twigs=performance.now(),await mn();let d=cu(t,ye);if(d){if(oo.has("warp"))for(let r of d.spots)r.add(_5(r,rl));dl.setRoof(d.spots,d.yaw)}t.traverse(r=>{r.isMesh&&r.material?.name===ye.materials.chimneyFlue&&r.material.color.setHex(1971729)});{let r=t.getObjectByName(ye.nodes.house),x=null;if(t.traverse(y=>{y.isMesh&&y.material?.name===ye.materials.doorStep&&(x=y)}),r){r.updateWorldMatrix(!0,!1);let y,I,S=[];r.traverse(z=>{z.material?.name?.startsWith(ye.prefixes.houseWindow)&&z.geometry.attributes.position.count===4&&S.push(z),z.material?.name===ye.materials.houseRearDoor&&(y=z),z.material?.name===ye.materials.housePaintRetint&&(I=z)}),Sh(t,ye,r);let Q=h1(),T=ol=m1(),M=new yr().setFromMatrix4(r.matrixWorld).invert();for(let z of[Q,T])dc(z.material,Ft,Ht,No,Xt,null,z===T),z.userData.houseWarp=!0,z.castShadow=!0,z.userData.keepPainted=!0,r.add(z),ys.add(z);Q.geometry.boundingSphere.radius+=.09,Q.customDepthMaterial=new Or({depthPacking:Ur,side:ct});for(let z of[Q.material,Q.customDepthMaterial])Vu(z,yn,wo.t,M);Fd(Je,y,z=>An(z,Ft,Ht,Xt),I,r,S),r.traverse(z=>{if(z.userData.doorHardware===void 0)return;Tc(z.geometry);let{broad:G}=z.userData,W=z.geometry.index?.array;delete z.userData.broad,G&&W&&fl&&(z.userData.lod={near:z.geometry.index,far:null,on:"near",fine:[{error:.004,index:new Ne(Uint16Array.from(G,F=>W[F]),1)}]},fl.add(z))});let{w:k,d:C}=_n,R=r.localToWorld(new j(_n.x,0,_n.z)),_=new j(1,0,0).transformDirection(r.matrixWorld),L=new j(0,0,1).transformDirection(r.matrixWorld),H=new Fe(_.x,_.z).normalize();xn.c.value.set(R.x,R.z,H.x,H.y),xn.half.value.set(k/2+.06,C/2+.06),ko&&(ko.uniforms.uStoneFrame.value.copy(xn.c.value),ko.uniforms.uStoneHalf.value.set(k/2,C/2));let D=r.localToWorld(new j((xt.x[0]+xt.x[1])/2,0,(xt.z[0]+xt.z[1])/2));if(xn.hc.value.set(D.x,D.z,H.x,H.y),xn.hh.value.set((xt.x[1]-xt.x[0])/2-.42,(xt.z[1]-xt.z[0])/2-.42),ko&&(ko.uniforms.uHomeFrame.value.copy(xn.hc.value),ko.uniforms.uHomeHalf.value.copy(xn.hh.value)),x){x.updateWorldMatrix(!0,!1);let z=x.geometry.index?x.geometry.toNonIndexed():x.geometry.clone(),G=r.matrixWorld.clone().invert().multiply(x.matrixWorld),W=z.attributes.position,F=new j,N=new j,P=[],U=-1e9,q=1e9;for(let O=0;O<W.count;O+=3){let Y=0,te=0;for(let ae=0;ae<3;ae++)F.fromBufferAttribute(W,O+ae).applyMatrix4(G),Y+=F.x/3,te+=F.z/3;if(!(Y>1.3&&Y<3.16&&te>.62&&te<1.56)){P.push(O);continue}for(let ae=0;ae<3;ae++)N.fromBufferAttribute(W,O+ae).applyMatrix4(x.matrixWorld),U=Math.max(U,N.y),q=Math.min(q,N.y)}if(U>-1e8){let O=new ot;for(let[oe,Z]of Object.entries(z.attributes)){let $=new Z.array.constructor(P.length*3*Z.itemSize);P.forEach((me,he)=>$.set(Z.array.subarray(me*Z.itemSize,(me+3)*Z.itemSize),he*3*Z.itemSize)),O.setAttribute(oe,new Ne($,Z.itemSize,Z.normalized))}x.geometry.dispose(),x.geometry=O,q-=.23;let Y=U-q,te=Uu(k,Y,C);te.applyMatrix4(new tt().makeBasis(_,new j(0,1,0),L).setPosition(R.x,q+Y/2,R.z)),te.applyMatrix4(x.matrixWorld.clone().invert());let ee=x.material.clone();dc(ee,Ft,Ht,No,Xt),Ou(ee);let ae=new Ie(te,ee);ae.name="IQ_door_step_stone",ae.castShadow=x.castShadow,ae.receiveShadow=x.receiveShadow,ae.userData={...x.userData},ae.position.copy(x.position),ae.quaternion.copy(x.quaternion),ae.scale.copy(x.scale),x.parent.add(ae)}let V=Kn.find(O=>O.tint&&O.frame===ye.materials.doorStep);if(V){let O=x.geometry.index?x.geometry.toNonIndexed():x.geometry,Y=O.attributes.position,te=r.matrixWorld.clone().invert().multiply(x.matrixWorld),ee=new j,ae=[],oe=[];for(let Z=0;Z<Y.count;Z+=3){let $=0,me=0,he=0,ue=1e9;for(let le=0;le<3;le++)ee.fromBufferAttribute(Y,Z+le).applyMatrix4(te),$+=ee.x/3,me+=ee.y/3,he+=ee.z/3,ue=Math.min(ue,ee.y);($>V.x[0]-.08&&$<V.x[1]+.08&&he>V.hinge[1]-.105&&he<V.hinge[1]+.035&&ue>V.y[0]-.025&&me>V.y[0]+.01?oe:ae).push(Z)}if(oe.length){let Z=ge=>{let le=new ot;for(let[Me,ze]of Object.entries(O.attributes)){let ke=new ze.array.constructor(ge.length*3*ze.itemSize);ge.forEach((se,pe)=>ke.set(ze.array.subarray(se*ze.itemSize,(se+3)*ze.itemSize),pe*3*ze.itemSize)),le.setAttribute(Me,new Ne(ke,ze.itemSize,ze.normalized))}return le},$=Z(ae),me=Z(oe);for(let ge of[$,me])ge.computeBoundingSphere(),ge.computeBoundingBox();O!==x.geometry&&O.dispose(),x.geometry.dispose(),x.geometry=$;let he=x.material.clone();he.onBeforeCompile=x.material.onBeforeCompile,he.customProgramCacheKey=x.material.customProgramCacheKey,he.color.multiply(new lt(...V.tint)),he.name=x.material.name+"_frame";let ue=new Ie(me,he);ue.name="IQ_rear_door_frame",ue.castShadow=x.castShadow,ue.receiveShadow=x.receiveShadow,ue.userData={...x.userData},ue.position.copy(x.position),ue.quaternion.copy(x.quaternion),ue.scale.copy(x.scale),x.parent.add(ue),Tc(me)}}Tc(x.geometry)}}}console.info("shadow-audit-v166 "+JSON.stringify(ma.map(r=>({name:r.name,...r.userData.shadowRole,movingDepth:!!r.customDepthMaterial}))));{let r=t.getObjectByName(ye.nodes.island),x=new pt().setFromObject(r||t);yn.init(x)}if(window.S=Xe,window.RENDERER=je,window.CAM=Ke,window.CTRL=Rf,window.PHYS={Wind:Is,Grass:yn,Tree:kt,Cloth:Et,Part:zf},D2(!0),Ye.halve0=performance.now(),Oe){let r=[];Fl(Xe,x=>r.push(x),ya);for(let x of r)Gi(x,1024)&&await tn()}Ye.halve=performance.now();let g=Hn&&Hn.length?Np(Xe,Hn):[],p=pa&&pa.length?Gp(pa):null,w=r=>!!r.material?.name?.includes(ye.substrings.bark),b=r=>!!r.userData.sashRanges||(r.name===ye.nodes.island||r.parent?.name===ye.nodes.island)&&!r.userData.lod?.far||!!r.geometry.attributes._leaf_pivot||!!r.geometry.attributes._root3q||r===Et.mesh||r===Et.pending;if(ur&&mr&&!$e.has("fulldetail")){hi=af(sf(Xe,1500,b));for(let{o:r}of hi)(w(r)||r.name===ye.nodes.island||r.parent?.name===ye.nodes.island)&&(r.userData.keepThin=0)}vf=VA(ma,ye),xf=[...vf,...gi.flatMap(r=>r.meshes).map(r=>({mesh:r,drift:.95}))],ol&&(ol.geometry.computeBoundingBox(),xf.push({mesh:ol,drift:.35}));{let r=t.getObjectByName(ye.nodes.house);r&&(r.updateWorldMatrix(!0,!1),yf=Ds(r.matrixWorld))}Xe.traverse(r=>{let x=zc(r,ye);x&&Oo.add(r,x)});let v=Fa(Xe,new Set([(Et.mesh||Et.pending)&&(Et.mesh||Et.pending).geometry,...g.map(r=>r.geometry)]));if(console.info(`memory: ${(v/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Ye.release=performance.now(),oo.has("warp")){let r=rl,x={uHB0:{value:r.min.clone()},uHB1:{value:r.max.clone()}},y=S=>{Object.assign(S.uniforms,x);let Q=/uniform mat4 uShMatrix/.test(S.vertexShader)&&/vShCoord\s*=/.test(S.vertexShader);S.vertexShader=`uniform vec3 uHB0, uHB1;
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
          #include <project_vertex>`)},I=S=>{if(S.userData.warped)return;S.userData.warped=!0;let Q=S.onBeforeCompile,T=S.customProgramCacheKey.bind(S);S.onBeforeCompile=(M,k)=>{Q&&Q(M,k),y(M)},S.customProgramCacheKey=()=>T()+"-warp",S.needsUpdate=!0};Xe.traverse(S=>{if(!(!S.isMesh||!S.userData.houseWarp)){for(let Q of Array.isArray(S.material)?S.material:[S.material])I(Q);S.castShadow&&(S.customDepthMaterial?I(S.customDepthMaterial):(S.customDepthMaterial=new Or({depthPacking:Ur}),I(S.customDepthMaterial),S.userData.shadowStatic=!0))}})}let E=ma.find(r=>r.userData.treeBark)?.material.map,B=u1(ca.trunk_base_world,lo,E);if(An(B.material,Ft,Ht,Xt,{bark:!0}),B.castShadow=!0,B.userData.shadowStatic=!0,Xe.add(B),on.push(B),Oo.add(B,.05),ys.add(B),ko&&oo.has("grass")){let r=vd(lo,yn,o,$t?.footprint,Ea.island);An(r.material,Ft,Ht,Xt,{leafy:!0}),Xe.add(r),on.push(r),Oo.add(r,zc(r,ye));let x=o&&Ed(lo,yn,o,Oe);x&&(An(x.material,Ft,Ht,Xt,{turf:!0}),Xe.add(x),on.push(x),E2.add(x),Oo.add(x,zc(x,ye)));{let y=Wd(lo,_r.level.value,(I,S,Q)=>js(I,S,o,$t?.footprint)<Q,Oe);An(y.material,Ft,Ht,Xt),Xe.add(y),on.push(y),Oo.add(y,.05),Oe&&pn.push(y)}{let y=ou(lo,{level:_r.level,time:wo.t},Oe);An(y.material,Ft,Ht,Xt,{leafy:!0}),Xe.add(y),on.push(y),y.userData.lod={near:y.geometry.index,far:new Ne(new y.geometry.index.array.constructor(0),1),on:"near"},wf.add(y),pn.push(y);let I=nu(lo,{level:_r.level},Oe);I.userData.lod={near:I.geometry.index,far:y.userData.lod.far,on:"near"},Xe.add(I),on.push(I),wf.add(I),pn.push(I)}}if(oo.has("tree")){let[r,x,y,I]=await Promise.all([fetch("./tree-grown.bin?v="+vn).then(R=>R.arrayBuffer()).then(Qd),fetch("./tree-masses.json?v="+vn).then(R=>R.json()),fetch("./tree-paint-value.json?v="+vn).then(R=>R.json()),new Vn().loadAsync("./tree-paint-value.png?v="+vn)]);I.colorSpace=xr,I.minFilter=Wt,I.generateMipmaps=!1;let S=ca.trunk_base_world,Q=r.cutY,T=null,M=null;if(Xe.traverse(R=>{if(R.userData.treeCards&&(T=T||R.material.map,R.visible=!1,R.castShadow=!1),R.userData.treeBark){M=M||R.material.map;let _=R.material,L=_.onBeforeCompile,H=_.customProgramCacheKey.bind(_);_.onBeforeCompile=(D,z)=>{L&&L(D,z),D.vertexShader=`varying float vCutY;
`+D.vertexShader.replace("#include <project_vertex>",`vCutY = (modelMatrix * vec4(transformed, 1.0)).y;
#include <project_vertex>`),D.fragmentShader=`varying float vCutY;
`+D.fragmentShader.replace("void main() {",`void main() {
 if (vCutY > `+Q.toFixed(3)+") discard;")},_.customProgramCacheKey=()=>H()+"-cut",_.needsUpdate=!0,R.castShadow=!1}}),!T){T=va?await va.loadAsync("./tree-leaf-atlas.ktx2?v="+vn):await new Vn().loadAsync("./tree-leaf-atlas.webp?v="+vn),T.flipY=!1,T.colorSpace=mo,T.wrapS=T.wrapT=Rs,T.needsUpdate=!0,jp(T);let[R,_]=r.treeBox;kt.init(new pt(new j(...R),new j(..._))),yo.trunk&&(yo.trunk.x=S[0],yo.trunk.z=S[2])}let k=y.base,C={tex:I,box:new vt(k[0]+y.x0,k[1]+y.y0,1/(y.x1-y.x0),1/(y.y1-y.y0))};for(let R of Md({grown:r,atlas:T,barkMap:M,leafCutout:cf,domes:x.masses,sun:Ft,shadow:Ht,shadowFrag:No,tree:kt,time:wo.t,paint:C,trunk:{cutY:Q,uv:r.run,base:S},wind:Is,sceneSun:Ft,sceneLive:Xt}))Xe.add(R)}(async()=>{ro({type:"stage",stage:"warming"});let r=Promise.resolve(null);$t&&(r=$t.build().catch(k=>(console.error("station failed",k),null)));try{await m()}catch(k){console.error("meadow",k),cr("The meadow could not load.");return}let x=await r;$t&&x&&(ys.add($t.picnic),ys.add($t.seat)),await mn();try{await wn.prepare(Xe,Ke)}catch(k){console.warn("compileAsync",k)}Ye.compiled=performance.now();let y=[];if(Fl(Xe,k=>{!k.isDataTexture&&!k.isVideoTexture&&!k.isCubeTexture&&k.version&&k.image?.width&&k.image?.height&&k.image.complete!==!1&&y.push(k)}),await JA(je,y,k=>ro({type:"stage",stage:"warming",frac:.415+.15*k})),Ye.uploaded=performance.now(),Ye.programs=await $A(je,mn),Ye.bindings=performance.now(),!$e.has("capture")){let k=l.filter(C=>C.visible&&!C.isSkinnedMesh&&!C.geometry.userData.dynamic&&!Array.isArray(C.material)&&C.geometry.attributes.position?.count>=16e3);if(k.length){let C=R=>ro({type:"stage",stage:"warming",frac:.565+.185*R});await Ll(Je,je,Xe,new Ot,k,"island",null,C).catch(R=>console.warn("island staging",R))}}Ye.staged=performance.now(),ro({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(k=>requestAnimationFrame(k));let I=performance.now();Gf(),Ye.warm=[Math.round(performance.now()-I)],ro({type:"stage",stage:"warming",frac:.94});let S=XA(je.getContext());if(Et.pending){let k=Et.pending;await Et.prepare(k,mn),Et.pending=null;let C=I1(_=>An(_,Ft,Ht,Xt));if(Xe.add(C),on.push(C),ys.add(C),Oe&&(C.castShadow=!1,pn.push(C)),!k.castShadow){let _=S1(Et);_&&(Xe.add(_),pn.push(_))}let R=k.userData.lodPending;if(R&&ur){k.userData.lodPending=null;for(let _ of["near","far"])R[_]&&(R[_]=Et.line.thin(R[_]));k.userData.lod={near:R.near,far:R.far,on:"near"},k.geometry.setIndex(R.near),ur.add(k)}}await S,ro({type:"stage",stage:"warming",frac:1}),await mn(),Ye.warmed=performance.now(),Hl(Xe,je,ya),setTimeout(()=>Hl(Xe,je,ya),15e3),Ye.ready=performance.now(),!$e.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let k=document.querySelector("meta[name=rooms]")?.getAttribute("content");k&&!$e.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:k,fetchPriority:"low"}))},4e3),$t&&x&&import("./host-3Y7TH72Z.js").then(({createSeat:k})=>{so=k({renderer:je,camera:Ke,scene:Xe,station:$t,sea:Pn,pano:hr.panoTex,onChange:C=>{ws.setQuiet(C),C||(Ke.fov=In.fov0,Ke.updateProjectionMatrix(),bn.releaseMovement(),bn.syncFromCamera())}}),ht&&(window.FISHSEAT=so),so&&$e.get("fish")==="seat"&&so.sit()}).catch(k=>console.warn("the fishing seat did not load",k)),$t&&ht&&(window.STATION=$t);let Q=(k,C)=>Math.round(Ye[C]-Ye[k]);console.info(`load: fetch ${Q("t0","fetched")} ms, parse ${Q("fetched","parsed")} ms, build ${Q("parsed","visited")} ms, finish ${Q("visited","ready")} ms (warm-up included)`),window.T_LOAD=Ye;let T=document.getElementById("loading");if(T.style.opacity=0,setTimeout(()=>T.remove(),700),ro({type:"ready"}),k2.ready(),ur&&!$e.has("fulldetail")&&wh(Xe),pl.ready(),ht&&$e.get("off")){let k=new Set($e.get("off").split(","));if(k.has("post")&&T2(!1),k.has("mirror")&&(ut.noMirror=!0),k.has("shadow")&&(je.shadowMap.enabled=!1),k.has("meadow"))for(let{mesh:C}of rn)C.visible=!1;k.has("tree")&&Xe.traverse(C=>{C.isMesh&&C.geometry.attributes._tree_id&&(C.visible=!1)}),k.has("water")&&Pn&&(Pn.visible=!1),console.info("off: "+[...k].join(", "))}if(Es.loadAsync("./fish.glb?v="+vn).then(k=>{let C=null;k.scene.traverse(R=>{R.isMesh&&!C&&(C=R)}),C&&ws.leap.setModel(C)}).catch(k=>console.warn("fish.glb did not load; no fish leaps",k)),p){for(let k of p)Oo.has(k.o)&&(k.corners=k.positions.slice());Ye.lightenPending=!0,Wp(p,{workerUrl:new URL("./simplify-worker.js?v="+Nn,import.meta.url).href,ratio:.04,error:.4,fine:{errors:Q5,moving:pa.filter(k=>k.customDepthMaterial?.customProgramCacheKey?.()==="wood-depth-v346"||k===Et.mesh||k===Et.pending)}}).then(k=>{Ye.mirrorFar=k;for(let C of p)C.o.userData.lod&&Ef.add(C.o),C.corners&&(Oo.levelsOf(C.o,C.corners),C.corners=null);console.info("mirror levels (desktop): "+k.map(C=>`${C[0]} ${C[1]} -> ${C[2]}`).join("; ")+` in ${k[0]?k[0][3]:0} ms`)},k=>console.warn("mirror levels failed; the mirror keeps every triangle",k)).finally(()=>{Ye.lightenPending=!1})}let M=()=>{if(!hi)return;let k=sf(Xe,1500,R=>b(R)||hi.some(_=>_.o===R)).filter(R=>R.geometry.attributes.position.array),C=Et.mesh?.userData.lod?[Et.mesh]:[];Up([...hi,...af([...k,...C])],{workerUrl:new URL("./simplify-worker.js?v="+Nn,import.meta.url).href,each:R=>{R.o.userData.lod.fine&&fl.add(R.o),Oo.has(R.o)&&Oo.levelsOf(R.o,R.positions)}}).then(R=>{Ye.eyeLevels=R,console.info("eye levels (phone): "+R.map(_=>_.join(" ")).join("; ")+` in ${R.ms} ms`)},R=>console.warn("no eye levels; the near ones stay",R))};if(Hn?.length||M(),Hn&&Hn.length){Ye.lightenPending=!0;let k=(Et.mesh||Et.pending)&&(Et.mesh||Et.pending).geometry;Pp(Hn,g,{workerUrl:new URL("./simplify-worker.js?v="+Nn,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([k])}).then(C=>{Ye.lightened=C;for(let R of Hn)R.userData.lod&&(ur.add(R),Oo.levelsOf(R));console.info("lightened (phone): "+C.map(R=>`${R[0]} ${R[1]} -> ${R[2]} near / ${R[3]} far tris`).join("; ")+` in ${C[0]?C[0][4]:0} ms`)},C=>{console.warn("lightening failed; the phone keeps every triangle",C),Fa(Xe,new Set([(Et.mesh||Et.pending)&&(Et.mesh||Et.pending).geometry]))}).finally(()=>{Ye.lightenPending=!1,Ye.lighten=performance.now(),M()})}if(En.readyAt||(En.readyAt=performance.now()),Oe){let k=new po,C=new tt,R=new Ut;Et.seen=()=>{let _=Et.mesh;return!_||_.castShadow||!_.visible?!!_&&_.castShadow:(_.geometry.boundingSphere||_.geometry.computeBoundingSphere(),R.copy(_.geometry.boundingSphere).applyMatrix4(_.matrixWorld),R.radius+=1,C.multiplyMatrices(Ke.projectionMatrix,Ke.matrixWorldInverse),k.setFromProjectionMatrix(C),k.intersectsSphere(R))}}$e.get("tier")==="phone"&&Bn.wholeLadder()})()},e=>{Ui(mf),console.error("island_world.glb failed to parse",e),cr("The island could not load.")});var R2=!0,wn=Vm({renderer:je,samples:ht&&+$e.get("msaa")||(Oe&&!Mf?4:2),halfKuwahara:!1});A2=!0;jA(wn.target);ht&&(window.POST=wn);var k2=Gm({renderer:je,scene:Xe,extraTextures:ya,build:Nn,overlay:$e.has("stats"),tier:()=>({memory:Oe,touch:document.body.classList.contains("touch"),applied:En.applied,ladderOn:En.on}),load:()=>Ye,targets:()=>{let e=je.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...wn.targets()),Pn){let n=Pn.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return mi.light&&mi.light.shadow.map&&t.push({name:"shadow",w:mi.light.shadow.mapSize.x,h:mi.light.shadow.mapSize.y,bpp:8}),ul.cache&&t.push({name:"shadow cache",w:ul.cache.width,h:ul.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(wo.on=!1);v2();function T2(e){R2=e}var{SUN:mi,placeSun:O5,setLiveLight:D2,updateShadowMapSize:q5,updateShadowUniforms:V5}=hp({scene:Xe,oilSun:Ft,plasterLive:Xt,visibleSunOn:Qf,shadow:Ht,knobs:ut}),ul=mp({renderer:je,light:mi.light,knobs:ut});ht&&(window.SHADOW_CACHE=ul);{let e=je.shadowMap,t=e.render,n=kt,o=new Fe,a=n.uBranch.value.map(()=>new Fe);e.render=function(...i){if(!(Oe&&ut.shadowHold&&ut.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,i);let s=n.uFlutter.value,l=[wt.heave.value,wt.roll.value,wt.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((h,u)=>{a[u].copy(h),h.set(0,0)}),n.uFlutter.value=0,wt.heave.value=wt.roll.value=wt.pitch.value=0;try{return t.apply(this,i)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((h,u)=>h.copy(a[u])),n.uFlutter.value=s,[wt.heave.value,wt.roll.value,wt.pitch.value]=l}}}if(ht){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:j,MathUtils:Rt,camera:Ke,FLY:In,setCamMode:g2,restoreHero:Tf,LOOKAT:kf,HOME_DROP:d2,postMat:wn.material,Wind:Is,WIND:wo,placeSun:O5,HORIZON:C5,applyHorizon:p2,COLLIDE:yo,groundY:lo,windowVariants:Sc,TERRAIN_PROFILE:xa,setPainterly:T2,setLiveLight:D2,VISIBLE_SUN:gl,BUILD:Nn})}var K5=document.getElementById("fps"),Af=0,uf=performance.now(),pi=performance.now(),vs=0,sl=0,xs=Ba;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{pi=performance.now()},{passive:!0});var e2=0,df=performance.now(),hf=new j;function z2(){if(!Ve.door||Ve.state==="ready"||Ve.pending||$e.has("nohouse"))return;Ke.getWorldDirection(hf);let e=!1;for(let t of Ve.doors){let n=t.x-Ke.position.x,o=t.z-Ke.position.z,a=Math.hypot(n,o);a>30||Math.abs(Ke.position.y-t.y)>3||(Ve.state==="idle"&&a<20&&Ve.prefetch(),a<4.5&&n*hf.x+o*hf.z>.35*a&&(e=!0))}Ve.byDoor=e,e?qr().show(Ve.state==="failed"?"try again":TA.in,()=>{In.on||g2("fly"),bn.releaseMovement(),Ve.pending=!0,qr().show("0%",null),Ve.state==="failed"&&(Ve.state="idle"),Ve.load()}):qr().hide()}var il=ZA(je.getContext()),t2={position:new j,rotation:new eo,projection:new tt,w:0,h:0,remember(){this.position.copy(Ke.position),this.rotation.copy(Ke.quaternion),this.projection.copy(Ke.projectionMatrix),this.w=je.domElement.width,this.h=je.domElement.height},unchanged(){return this.w===je.domElement.width&&this.h===je.domElement.height&&this.position.distanceToSquared(Ke.position)<1e-8&&1-Math.abs(this.rotation.dot(Ke.quaternion))<1e-10&&this.projection.equals(Ke.projectionMatrix)}};je.setAnimationLoop(e=>{if(!Ye.ready)return;let t=il.ready(),n=performance.now(),o=Ve.pending&&Ve.state==="loading";if(o&&(qr().show(Math.min(99,Math.round(100*Ve.progress))+"%",null),(!t||!Bn.resizePending)&&t2.unchanged()&&(il.slow||Ve.view?.covered(Ke)))){sl=vs=0,df=n;return}bn.active()&&(pi=n);let a=!(so&&so.busy)&&n-pi>(xs?2e4:2e3),i=ut.dragFps!==!1&&n-pi<400,l=a&&window.HOUSE_WALK?.cat?.inAction()?xs?1e3/30:1e3/60:xs?1e3/20:1e3/30,h=o?1e3/12:a?l:xs&&!i?1e3/30:0;if(ht&&(window.__rest={idle:a,minInterval:h,sinceInput:Math.round(n-pi),touch:xs}),e>0||(e=n),h||(vs=0),h){if(e<vs-4)return;vs=e-vs>h?e+h:vs+h}let u=performance.now(),A=sl?e-sl:u-df;sl=e;let f=A/1e3,c=Math.min(f,a?1/15:1/30),m=Math.min(f,.1);En.on&&En.readyAt&&u-En.readyAt>3e3&&!a&&!o&&Bn.tierStep(A,u,xs?40:20),En.readyAt&&k2.frame(A),df=u,wo.on&&(e2+=c,Is.step(c),yn.step(c),kt.step(c),Et.step(c)),wo.t.value=e2,hr.update(m),ws.update(m),Lf.update(m),dl.update(m),t&&_2(),so&&so.busy?so.tick(m):(In.on?y2(m):w2(m),z2(),ba.tick(m)),zf.update(Ke.position,u/1e3),u-uf>=500&&(K5.textContent=`${Math.round(Af*1e3/(u-uf))} fps \xB7 wind ${Is.U.toFixed(1)} m/s`,Af=0,uf=u),!In.on&&!(so&&so.busy)&&(Rf.update(),x2(null)),so&&so.near(Ke.position),t&&(Af++,Gf(e),Ve.state==="loading"||Ve.state==="idle"&&Ve.byDoor?(t2.remember(),il.submitted()):il.clear())});var cl=!0,o2=-1,n2=0,Cf=0;function _2(){Bn.resizeForFrame()&&(Ke.aspect=innerWidth/innerHeight,In.fov0=m2(Ke.aspect),so?.busy||(Ke.fov=In.fov0),p2())}function Gf(e=performance.now()){Bn.resizePending&&_2(),window.HOUSE_WALK?.cat?.advance(e),Bs&&ut.treePrune!==Bs.mode&&Bs.apply(ut.treePrune),Cf++;let t=.5*je.domElement.height*Math.abs(Ke.projectionMatrix.elements[5]),n=gn.update(Math.hypot(Ke.position.x-kt.cx,Ke.position.z-kt.cz),t);if(gn.main(),Oe){ll.update(Ke);let l=ur.update(Ke),h=performance.now();(ut.shadowHold&&ut.shadowEveryFrame!==!0?l||Math.abs(n-o2)>.05||h-n2>4e3:ut.shadowEveryFrame!==!1||(Cf&1)===1)&&(cl=!0,o2=n,n2=h),je.shadowMap.autoUpdate=!1,je.shadowMap.needsUpdate=cl,cl=!1}ys.update(Ke)&&(cl=!0),ut.eyeLevel!==!1&&(Ef||fl)?.eye(Ke,t,ut.eyePx),E2.update(Ke),wf.update(Ke);for(let l of gi)l.update(Ke);vi&&vi.updateCamera(Ke,_r.level,so?.busy,so&&$t.SEAT),q5(),V5(),Ah(wo.t.value),ml.value=ut.lodOff?0:1,ut.mirrorKeep!==void 0&&(Nf.value=ut.mirrorKeep),_l(Ke,1,ml.value>=.5,ut.lodRangeOff),Pf.update(Ke);let o=window.HOUSE_WALK,a=(o?o.byClosedWall:Ve.byDoor)&&ut.doorView!==!1&&Ve.view,i=ut.roomView!==!1&&o?.windows,s=so?.seated&&!Oe&&je.shadowMap.autoUpdate&&ut.bankShadows!==!1&&pp(Ke,Ft.value,kt);try{if(s)for(let h of If)h.castShadow&&(ff.push(h),h.castShadow=!1);let l=ut.sightLines===!1?null:vf;a&&a.begin(Ke,Pn,rn,gi,l),i&&i.begin(Ke,o.doors,je.shadowMap,on,Pn,rn,gi,ut.roomInMirror?null:pn,ut.roomRanges!==!1,l,Ve.view,ut.storeys!==!1?o.storeys:null),R2?wn.render(Xe,Ke,ut):je.render(Xe,Ke)}finally{for(;ff.length;)ff.pop().castShadow=!0;B5(),i&&i.end(),a&&a.end()}}window.RENDER_ONCE=Gf;ht&&(window.BODIES=Oo);window.STEP=e=>{In.on?y2(e):w2(e),z2()};window.HOUSE=Ve;r2();
