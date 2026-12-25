import{$ as Tl,A as Da,B as za,C as rn,D as Ql,E as Rl,F as _i,G as zA,H as _A,I as Li,J as LA,K as FA,L as HA,M as kl,N as NA,O as PA,P as Fi,S as GA,X as UA,Z as WA,a as Vn,aa as OA,b as xt,ba as qA,c as MA,ca as VA,d as Or,da as KA,fa as _a,g as ye,ga as Dl,h as It,ha as Hi,i as qr,ia as zl,j as QA,ja as YA,ka as jA,l as Io,la as Ni,ma as JA,n as Yo,na as Pi,o as Ao,p as Cn,t as Ti,u as Sn,v as RA,w as Di,x as kA,y as TA,z as Er}from"./chunk-42EHLGPV.js";import{a as zi,b as Ml,c as DA}from"./chunk-OKURIBEI.js";import{$ as iA,A as To,Ab as ki,B as Ra,Ba as uA,Bb as qn,C as gr,Ca as Ht,Cb as BA,D as jf,Da as Ci,E as Jf,Ea as Si,F as Xf,Fa as po,Fb as IA,G as $f,Ga as Do,H as Zf,Hb as CA,I as eA,Ia as dA,J as tA,Ja as Mi,K as oA,Ka as Wr,Kb as Cl,L as El,La as Wt,Lb as SA,M as nA,Ma as hA,Mb as Sl,Na as mA,Nb as Je,Oa as Ta,Pa as pA,Qa as On,S as Ur,T as vr,U as mo,Ua as Ko,V as rA,W as aA,X as sA,Ya as gA,Z as Bi,Za as vA,_ as bl,a as Nr,aa as Qt,b as Pr,ba as Fe,bb as xA,c as Pf,ca as xr,cb as Bl,d as Gf,db as yA,eb as wA,f as wl,fa as vt,fb as Qi,g as lt,ga as yr,gb as EA,h as Uf,ha as cA,i as Wf,ia as eo,ib as Ri,j as Of,ja as J,jb as qt,k as qf,ka as pt,kb as Il,l as Vf,la as Ot,m as Kf,ma as Ii,n as Ms,na as tt,o as Un,ob as wr,pa as ka,q as Wn,qa as ft,sa as it,t as Ut,ta as lA,ua as He,v as bi,va as fA,w as fo,wa as AA,x as Yf,xa as _e,y as Gr,ya as at,z as nn,za as Ie,zb as bA}from"./chunk-URGGDP5H.js";import"./chunk-WOT6VMZA.js";function XA(e,t,n=!0){let o=e.geometry,a=o.attributes._flower_root,s=o.index;if(!a||!s)return null;let i=[],f=[],d=new Map,u=o.attributes.position,A=new J;for(let w=0;w<s.count;w+=3){let b=s.getX(w),g=Math.floor(a.getX(b)/12)*128+Math.floor(a.getZ(b)/12),E=d.get(g);E||(E={box:new pt,indices:[],ordinal:[],far:[],starts:[]},d.set(g,E));let B=t?.get(b);if(B){for(let r=0;r<B.length;r+=3)f.push(w),E.starts.push(w);E.far.push(...B),i.push(...B)}E.ordinal.push(w);for(let r=w;r<w+3;r++){let x=s.getX(r);E.box.expandByPoint(A.fromBufferAttribute(u,x)),E.indices.push(x)}}if(d.size<2)return null;let c=i.length?Uint32Array.from(f):null;c&&o.setIndex(new He(new s.array.constructor(i),1));let l=e.matrixWorld.getMaxScaleOnAxis(),m=[];for(let[w,b]of d){let g=new at;for(let[I,S]of Object.entries(o.attributes))g.setAttribute(I,S);let E=b.indices.length,B=new s.array.constructor(E+b.far.length);B.set(b.indices),B.set(b.far,E),g.setIndex(new He(B,1)),g.setDrawRange(0,E),g.boundingBox=b.box,g.boundingSphere=b.box.getBoundingSphere(new Ot);let r=b.box.clone().applyMatrix4(e.matrixWorld).getSize(A);g.boundingSphere.radius=(r.length()*.5+.52)/l;let x=new Ie(g,e.material);x.name=e.name+"_field_"+w,x.position.copy(e.position),x.quaternion.copy(e.quaternion),x.scale.copy(e.scale),x.updateMatrix(),x.matrixAutoUpdate=!1,x.customDepthMaterial=e.customDepthMaterial,x.castShadow=e.castShadow,x.receiveShadow=e.receiveShadow,x.renderOrder=e.renderOrder,x.userData=e.userData,e.parent.add(x);let y=b.box.clone().applyMatrix4(e.matrixWorld);m.push({mesh:x,ordinal:Uint32Array.from(b.ordinal),offset:E,region:y,far:b.starts.length?Uint32Array.from(b.starts):null,small:!1})}o.boundingSphere||o.computeBoundingSphere();let h=o.boundingSphere.clone().applyMatrix4(e.matrixWorld);function v(w,b){let g=0,E=w.length;for(;g<E;){let B=g+E>>>1;w[B]<b?g=B+1:E=B}return g*3}function p(w){let b=n?o.drawRange.count:1/0,g=w.position.distanceTo(h.center)>h.radius+21;e.visible=g,g&&c&&o.setDrawRange(0,v(c,b));for(let E of m){let{mesh:B,ordinal:r,offset:x,region:y,far:I}=E;if(g){E.small=!!I,B.visible=!1;continue}E.small=I&&y.distanceToPoint(w.position)>(n?E.small?10:13:E.small?15:19);let S=v(E.small?I:r,b);B.geometry.setDrawRange(E.small?x:0,S),B.visible=S!==0}}return{meshes:m.map(w=>w.mesh),update:p}}var Qs=2*Math.PI,{sin:an,cos:La}=Math,Vr=e=>e-Math.floor(e),Fa=e=>Math.min(1,Math.max(0,e));function T2(e){let t=atob(e),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);let o=new Float32Array(n.buffer),a=[];for(let s=0;s<o.length;s+=8)a.push({x:o[s],y:o[s+1],z:o[s+2],n:o[s+3],dx:o[s+4],h:o[s+5],dz:o[s+6],yellow:o[s+7]<0?void 0:o[s+7]>0});return a}async function $A(e,t){let n=e.geometry;if(!n.userData.plants)return!1;let o=new Map,a=T2(n.userData.plants),s=new J,i=e.matrixWorld.clone().invert(),f=a.length*86,d=new Float32Array(f*3),u=new Float32Array(f*3),A=new Uint16Array(f*2),c=new Uint16Array(f),l=new Uint8Array(f),m=new Uint8Array(f),h=new Uint8Array(f),v=new Uint32Array(a.length*3*80),p=0,w=0,b=0;function g(B,r,x){v[w++]=B,v[w++]=r,v[w++]=x}for(let B of a){let te=function(ne,ve,Ae,Qe,K,fe,be,Te){let Re=p++;return s.set(ne,ve,Ae).applyMatrix4(i),d[Re*3]=s.x,d[Re*3+1]=s.y,d[Re*3+2]=s.z,u[Re*3]=r,u[Re*3+1]=x,u[Re*3+2]=y,A[2*Re]=Math.round(65535*Fa(fe)),A[2*Re+1]=Math.round(65535*Fa(be)),c[Re]=Math.round(65535*Fa(Qe)),l[Re]=K,h[Re]=H,m[Re]=Math.round(255*Fa(Te/1.5)),Re},$=function(ne,ve,Ae,Qe,K){let fe=te(ne,ve,Ae,Qe,0,0,K,.74);te(ne,ve,Ae,Qe,0,1,K,1.08),Z>=0&&(g(Z,Z+1,fe),g(fe,Z+1,fe+1)),(K===0||K===.61||K===.95||K===1)&&oe.push(fe),Z=fe},ge=function(ne,ve,Ae,Qe,K,fe,be,Te){let Re=La(ne),ot=an(ne),Ue=ve*Re-Ae*ot,et=ve*ot+Ae*Re,de=Ue*he+Qe*ue;return te(V+G*(M*de-k*et),O+G*(Qe*he-Ue*ue),Y+G*(k*de+M*et),1,K,fe,be,Te)};b&&!(b%32)&&await t(),b++;let{x:r,y:x,z:y}=B,I=Vr(an(21.92*r+43.17*y)*31415.926),S=Vr(I*23.47),Q=Vr(I*137.16),T=Vr(I*317.13)*Qs,M=La(T),k=an(T),C=an(1.13*r+.62*y)*an(.84*y-.45*r),R=I<.1+.15*Math.max(0,C)?3:I>.96+.1*Math.min(0,C)?4:B.yellow??S>.5?2:1,_=R===4,L=R===2,F=R===3,z=B.n&&B.h/B.n>.13&&B.h/B.n<.65,U=(z?B.h/B.n:.32+.1*S)*(.96+.28*(Q-.42)+.068*C+(_?.19:L?-.04:F?-.08:0)),G=(.046+.018*S)*Fa(U*3.8+.14)*(_?.66:F?.77:L?.87:1),H=Math.round(255*Fa(U*2.45)),P=z?Math.min(.76,.57*U/Math.max(.001,Math.hypot(B.dx,B.dz)/B.n)):0,N=z?B.dx*P/B.n:.07*M,W=z?B.dz*P/B.n:.07*k,q=(_?.07:.022)+.012*S,V=r+N+M*q,O=x+U,Y=y+W+k*q,ee=p,ae=[],oe=[];o.set(ee,ae);let Z=-1;for(let ne of[0,.32,.61,.82]){let ve=ne*ne,Ae=ne*(1.16-.16*ne),Qe=_?.028*ve:q*ve,K=r+N*Ae+M*Qe,fe=x+ne*U,be=y+W*Ae+k*Qe;if($(K,fe,be,ve,ne),ne===0||ne>.7)continue;let Te=T+(ne<.5?2.56:-.42)+Q*.8,Re=La(Te),ot=an(Te),Ue=(ne<.5?.096:.072)*(.71+.49*S),et=(mt,dt,Pt,At)=>te(K+(Re*mt-ot*dt)*Ue,fe+Pt*Ue,be+(ot*mt+Re*dt)*Ue,ve,6,.5+dt*1.98,mt,At),de=et(0,0,0,.67),Ne=et(.51,-.24,.37,.87),Pe=et(.52,0,.31,1.18),nt=et(.55,.22,.4,.74),Oe=et(1,0,.73+Q*.19,1.21);ae.push(de,Ne,Oe,de,Oe,nt),g(de,Ne,Pe),g(de,Pe,nt),g(Ne,Oe,Pe),g(Pe,Oe,nt)}_&&($(V-.073*M,O+.002,Y-.073*k,.86,.91),$(V-.046*M,O+.026,Y-.046*k,.96,.95),$(V-.022*M,O+.014,Y-.022*k,.995,.98)),$(V,O,Y,1,1);for(let ne=1;ne<oe.length;ne++){let ve=oe[ne-1],Ae=oe[ne];ae.push(ve,ve+1,Ae,Ae,ve+1,Ae+1)}let me=_?1.85+.28*S:.108+.5*Vr(I*52.1),he=La(me),ue=an(me),le=ge(0,0,0,-.145,7,.5,0,.68),Me=p;for(let ne=0;ne<5;ne++)ge(ne*Qs/5,.306,0,.066,7,ne/4,1,.89+.19*an(ne*3+T));for(let ne=0;ne<5;ne++)g(le,Me+ne,Me+(ne+1)%5);let De=_||L||F?5:8,ke=_?1.25:L?.71:F?.28:.31+.12*Q,se=ge(0,0,0,0,R,.5,0,.73),pe=[];for(let ne=0;ne<De;ne++){let ve=I*Qs+Qs*ne/De,Ae=.91+.167*Vr(I*27+9.13*ne),Qe=(F?.335:_?.548:L?.5:.271)*Ae,K=ke*(.77+.47*Vr(ne*4.31+17*I)),fe=.99+.161*La(ve+T-.45)+.103*an(ne*71.3+I),be=(Ne,Pe,nt,Oe)=>ge(ve,Ne*Ae,Pe*Qe,nt,R,.5+.5*Pe,Ne,Oe*fe),Te=be(.43,-.89,.39*K,.85),Re=be(.45,.91,.42*K,.98),ot=be(.748,-1,.8*K+.09,1.12),Ue=be(.787,.98,.82*K+.073,.96),et=be(.96,-.491,K+.032,1.18),de=be(1,.4,.906*K,1.02);if(pe.push(ot,de),L||_){let Ne=be(.591,0,.34*K,.81);g(se,Te,Ne),g(se,Ne,Re),g(Te,ot,Ne),g(ot,et,Ne),g(Ne,et,de),g(Ne,de,Ue),g(Ne,Ue,Re)}else g(se,Te,Re),g(Te,ot,et),g(Te,et,Re),g(Re,et,de),g(Re,de,Ue)}for(let ne=0;ne<pe.length;ne++)ae.push(se,pe[ne],pe[(ne+1)%pe.length]);let re=ge(0,0,0,0,5,.5,.5,.48),ie=ge(0,0,0,_?.53:L?.302:.244,5,.5,.5,1.19),Ce=p,Se=_?5:L?6:8,Be=_?.107:L?.163:.193+.022*S,ze=_?.344:L?.192:.122;for(let ne=0;ne<Se;ne++){let ve=Qs*ne/Se;ge(ve,Be,0,ze+.025*(ne%2),5,.5+.5*La(ve),.5+.5*an(ve),.89+.137*an(ve))}for(let ne=0;ne<Se;ne++){let ve=Ce+ne,Ae=Ce+(ne+1)%Se;g(ie,ve,Ae),g(re,Ae,ve)}}if(p>f||w>v.length)throw Error("Flower field exceeded its bounds");let E=(B,r,x,y=!1)=>n.setAttribute(B,new He(r.subarray(0,p*x),x,y));return E("position",d,3),E("_flower_root",u,3),E("uv",A,2,!0),E("_flower_flex",c,1,!0),E("flowerForm",l,1),E("flowerWind",h,1,!0),E("flowerTone",m,1,!0),n.deleteAttribute("normal"),n.setIndex(new He(p<=65535?Uint16Array.from(v.subarray(0,w)):v.subarray(0,w),1)),n.computeBoundingBox(),n.computeBoundingSphere(),o}var ZA=`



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
`;var D2=.35,z2=.7,Rs={top:7.75,fall:.812,ridge:-3.52};function _2(e=0){let t=D2+e,[n,o]=xt.x,[a,s]=xt.z,i=Math.SQRT1_2,f=Math.hypot(1,Rs.fall),d=[[1,0,0,o-t],[-1,0,0,-n-t],[0,0,1,s-t],[0,0,-1,-a-t],[0,-1,0,-.05]];for(let u of[1,-1])for(let A of[1,-1]){let c=u>0?o-t:n+t,l=A>0?s-t:a+t;d.push([u*i,0,A*i,i*(u*c+A*l-z2)])}for(let u of[1,-1])d.push([0,1/f,u*Rs.fall/f,(Rs.top-1.3*e+u*Rs.fall*Rs.ridge)/f]);return d}var L2=.55;function ks(e,t=0){let n=t?null:ks(e,L2),o=new xr().setFromMatrix4(e),a=new J().setFromMatrixPosition(e),s=new J,i=_2(t).map(([w,b,g,E])=>(s.set(w,b,g).applyMatrix3(o),[s.x,s.y,s.z,E+s.dot(a)])),f=i.length,d=new Float64Array(f),u=Float64Array.from(i.flat()),A=e.clone().invert(),c=0,l=0,m=0;function h(w){if(s.copy(w).applyMatrix4(A),s.x>xt.x[0]-.1&&s.x<xt.x[1]+.1&&s.z>xt.z[0]-.1&&s.z<xt.z[1]+.1)return!1;n?.from(w),c=w.x,l=w.y,m=w.z;for(let b=0;b<f;b++)d[b]=i[b][0]*c+i[b][1]*l+i[b][2]*m-i[b][3];return!0}function v(w,b,g){let E=0,B=1;for(let r=0,x=0;r<f;r++,x+=4){let y=d[r],I=u[x]*w+u[x+1]*b+u[x+2]*g-u[x+3];if(y>0){if(I>=0)return!1;let S=y/(y-I);S>E&&(E=S)}else if(I>0){let S=y/(y-I);S<B&&(B=S)}if(E>=B)return!1}return!0}function p({min:w,max:b}){if(!v((w.x+b.x)/2,(w.y+b.y)/2,(w.z+b.z)/2))return!1;for(let g=0;g<8;g++)if(!v(g&1?b.x:w.x,g&2?b.y:w.y,g&4?b.z:w.z))return!1;return!0}return{from:h,hides:p,through:v,solid:!0,self:n}}var{cos:Gi,sin:Ha,abs:e1,PI:F2}=Math,Kn=-1.921;function t1(e,t,n){function f(A,c,l,m,h,v,p=.004){let w=ye(...A),b=ye(...c).sub(w),g=b.length();b.normalize();let E=(e1(b.y)>.92?ye(0,0,1):ye(0,1,0)).cross(b).normalize(),B=b.clone().cross(E),r=l/2,x=m/2,y=p,I=[[-r,-x+y],[-r+y,-x],[r-y,-x],[r,-x+y],[r,x-y],[r-y,x],[-r+y,x],[-r,x-y]],S=Ha(8*v)*.246,Q=Gi(7*v)*.726,T=(k,C)=>{let[R,_]=I[C%8],L=w.clone().addScaledVector(b,g*k).addScaledVector(E,R).addScaledVector(B,_),F=L.z<.798?.63:1,z=.53+.29*(1+_/x)+.18*e1(R)/r+.06*Gi(v);return t(L,h,F*z,g*(k-.5)+S,Q+.73*_+.64*R,-42,v)},M=e.mark().vertex;for(let k=0;k<8;k++)T(0,k),T(1,k);for(let k=0;k<8;k++){let C=M+k*2,R=M+(k+1)%8*2;e.face(C,R,C+1,R+1,!1),k>0&&k<7&&(e.face(M,R,C,void 0,!1),e.face(M+1,C+1,R+1,void 0,!1))}for(let k=0;k<16;k+=4){let C=M+k,R=M+(k+4)%16;e.farFace(C,R,C+1,R+1)}e.farFace(M,M+12,M+4,M+8),e.farFace(M+1,M+5,M+13,M+9)}function d(A,c,l,m){e.grid(3,8,(h,v)=>{let p=It*h,w=m*(1-.93*v*v*v),b=ye(A+w*Gi(p),c+w*Ha(p),l+m*(1.71*v-1.56*v*v)-.001);t(b,v===1?5650464:v>0?13215074:5390387,.95+.31*Ha(p))},!1)}let u=Kn;for(let A of[-1,1]){let c=u+A*.322;f([c,.239,.746],[c,.436,.746],.049,.093,6571570,2),f([c,.386,.738],[c,.386,1.062],.062,.034,7557691,5),f([c,.267,.77],[c,.379,.997],.041,.036,7557691,6),d(c,.252,.793,.007)}f([u-.482,.413,.888],[u+.482,.413,.888],.328,.028,7557691,4),f([u-.478,.504,.769],[u+.478,.504,.769],.031,.153,6571570,1);for(let A of[-1,1]){let c=u+A*.474;f([c,.497,.747],[c,.497,1.023],.036,.177,8476727,A+4),f([c,.59,.74],[c,.59,1.028],.058,.03,9727815,A+7)}f([u-.492,.459,1.038],[u+.492,.459,1.038],.038,.084,8476727,3),f([u-.492,.544,1.038],[u+.492,.544,1.038],.038,.084,8476727,6),f([u-.5,.421,1.042],[u+.5,.421,1.042],.049,.021,6767919,8),f([u-.512,.59,1.043],[u+.512,.59,1.043],.058,.03,9727815,7);for(let A of[-1,1])for(let c of[.461,.536])d(u+A*.466,c,1.057,.006);e.grid(5,21,(A,c)=>{let l=.562+.008*Ha(F2*c)+.004*Ha(27*A+4*c)+.003*Gi(28*c+A),m=ye(u+(A-.5)*.932,l,1.026-.247*c);t(m,n(4732704,6309936,c),.64+.18*Ha(13*A+6*c),2*A-1,c,-85,0)},[3,2])}var{cos:st,sin:We,abs:Ui,PI:go}=Math,H2=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],_l=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],N2=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function Na(e,t,n,o){return a=>{let s=1-a;return e.clone().multiplyScalar(s*s*s).addScaledVector(t,3*s*s*a).addScaledVector(n,3*s*a*a).addScaledVector(o,a*a*a)}}function o1(e,t=[]){let n=[],o=new ft,a=new ft,s=[{vertex:0,near:0,far:0}],i=(g,E,B)=>o.set(g).lerp(a.set(E),B),f=ye(0,0,0),d=0,u=0;function A(g,E,B=1,r=0,x=0,y=0,I=0){let S=e.point(f.set(g.x+d,g.y-u,g.z),E,B);return n.push(Math.round(127*r),Math.round(127*x),y,Math.round(125*We(I*19.3))),S}function c(g,E,B,r,x){let y,I,S;e.grid(r,4,(Q,T,M)=>{if(!M){y=g(T);let _=g(T+.001).sub(g(T-.001)).normalize();I=_.clone().cross(ye(1,0,.47)).normalize(),S=_.cross(I)}let k=It*Q,C=E+(B-E)*T,R=y.clone().addScaledVector(I,C*st(k)).addScaledVector(S,C*We(k));A(R,i(4608817,9349972,T),.86+.26*st(k+.5),2*Q-1,T,0,x)},[1,r>7?4:3])}function l(g,E,B,r,x,y,I=!1){let S=st(E),Q=We(E),T=.59*We(y*7),M=We(y*3.4)>.26,k=I?M?5276754:9675598:M?7379288:10990417,C=I?4:B>.105?7:5,R=I?2:4;e.grid(C,R,(_,L)=>{let F=2*_-1,z=Ui(F),D=We(go*(.005+.99*L)),U=.96+.046*We(L*27+y)+.043*We(L*35+F),G=I?1+.13*We(11*L+y)+.086*st(7*L):1,H=r*G*D**(I?.62:.86)*(.54+.97*L)*F*U,P=L*B,N=.218*B*We(y*4)*L*L,W=T+.53*We(y*6+.7)*L+.128*We(7*L+y),q=H*st(W)+N,V=x*L+B*(.26*We(L*go*.97)-.095*L*L)+H*We(W)+r*D*(.163*z+.132*We(L*8+y)*F),O=g.clone().add(ye(S*P-Q*q,V,Q*P+S*q));O.z=Math.max(.818,O.z);let Y=M?1129520:1327920,te=(.192+.73*L)*(.93+.15*We(y)),ee=.61+.28*L+.23*st(E),ae=(I?.98:1.06)*ee*(1-.22*F+.14*z+.09*We(L*7+y))*(.58+.51*Math.min(1,Math.max(0,(O.y-.54)*6.9)));A(O,i(Y,k,te),ae,F,L,42,y)},[R,Math.ceil(C/2)])}function m(g,E,B){let[r,x,y,I,S,Q,T,M,k,C]=g,R=C>1,_=ye(Kn+r,x,y),L=ye(I,S,Q).normalize(),F=ye(0,1,0).cross(L).normalize(),z=L.clone().cross(F),D=O=>F.clone().multiplyScalar(st(O)).addScaledVector(z,We(O)),U=(O,Y,te)=>_.clone().addScaledVector(L,T*Y).addScaledVector(D(O),T*te),G=B*3.81,H=E.clone().lerp(_,.43).add(ye(.03*We(B),.024,-.019*st(B*4))),P=Na(E,H,U(0,-1.06,0),_);c(P,.0039,.0027,8,B);let N=Math.atan2(y-E.z,Kn+r-E.x);for(let O=0;O<(R?1:3);O++){let Y=.229+O*.176+.026*We(B),te=.096+.021*st(B*7+O)-.017*O,ee=N+(O%2?1:-1)*(1.14+.45*st(B+O));l(P(Y),ee,te,te*(.298-.022*O),.034-.005*O+.022*st(B*6+O),B+2.16*O)}for(let O=0;O<5;O++){let Y=G+O*It/5,te=D(Y-go/2);e.grid(4,2,(ee,ae)=>{let oe=2*ee-1,Z=-.195+.255*ae+(R?.56*ae*ae:-.082*ae*ae),$=.036+(R?.388:.516)*We(ae*1.78),me=U(Y,Z,$).addScaledVector(te,T*.15*oe*(.04+We(ae*go)));A(me,i(3167288,9083457,ae),ee===.5?1.14:.81,oe,ae,0,Y)},!1)}let[W,q,V]=H2[M];for(let O=0;O<k;O++){let Y=G+2.49*O,te=G+O*It/k+.078*st(Y*6),ee=D(te-go/2),ae=D(te),oe=.973+.064*st(Y*3),Z=(R?.317:We(go/k)*.99)*(.94+.14*We(Y*7)),$=C+.11*We(Y*4)+.103*(O%2),me=.129*st(Y*5);e.grid(R?4:8,R?4:8,(he,ue)=>{let ge=2*he-1,le=Ui(ge),Me=ge*ge,De=Z*(.049+We(go*(.009+.958*ue))**.59)*(.61+.798*ue),ke=ue*ue*ue,se=.045*(1-le)**3,pe=.021*st(ge*6+Y)+.011*We(ge*14+Y*4)-se,re=.038+oe*ue+ke*(pe-.044*Me),ie=.012+ue*(.14+$*ue)+ke*(me+.063*We(ge*6+Y)-.19)+Me*De*(.33+.14*st(Y))+.119*De*ge*(We(Y*8)+.61)+.011*ue*We(9*ge+Y*3);R&&(re=.032+.38*We(2.55*ue),ie=.012+ue*1.04-.079*ke*Me);let Ce=_.clone().addScaledVector(ae,T*re).addScaledVector(ee,T*De*ge).addScaledVector(L,T*ie),Se=ue<.5?i(W,q,Math.min(1,2.3*ue)):i(q,V,2*ue-1),Be=(.86+.052*ue+.081*st(te))*(.96+.129*ge+.087*st(2*go*ge+Y)*ue-.172*le**4);A(Ce,Se,Be,ge,ue,85,Y)},R?[2,2]:[4,3])}if(R){e.grid(3,8,(O,Y)=>{let te=U(O*It,.788+.279*Y,.245*st(go*.5*Y));A(te,i(W,q,Y),.69+.26*Y)},[2,3]);return}e.grid(4,12,(O,Y)=>{let te=O*It,ee=U(te,.026+.172*We(go*.5*Y),.186*st(go*.5*Y));A(ee,i(9782044,M===0?16761134:16230950,Y),.76+.42*Y+.12*We(te),2*O-1,Y,127,G)},[3,2]);for(let O=0;O<15;O++){let Y=G+O*It/15+.066*We(O*7),te=.029+.008*st(Y*8),ee=U(Y,.145+.044*We(Y*7),.234+.035*st(Y*7+G)),ae=U(Y,.032,.14),oe=D(Y-go/2),Z=ee.clone().addScaledVector(L,T*.034),$=ee.clone().addScaledVector(L,-T*.034),me=A(ae.clone().addScaledVector(oe,-T*.013),11883814),he=A(ae.clone().addScaledVector(oe,T*.013),11883814),ue=A(ee.clone().addScaledVector(oe,-T*.013),16766055),ge=A(ee.clone().addScaledVector(oe,T*.013),16766055);e.face(me,he,ue,ge,!1);let le=A(Z,16772225,1.34),Me=A($,12938258),De=O%3===1?16759848:16765510;for(let ke=0;ke<4;ke++)A(ee.clone().addScaledVector(D(Y+ke*go/2),te*T),De,.98+.14*We(Y+ke));for(let ke=0;ke<4;ke++){let se=Me+1+ke,pe=Me+1+(ke+1)%4;e.face(se,pe,le,void 0,!1),e.face(pe,se,Me,void 0,!1)}}}function h(g,E,B){let[r,x,y]=E,I=Math.atan2(y,r),S=ye(g.x+r,x,g.z+y),Q=Na(g,g.clone().add(ye(.065*r,.104,.017)),S.clone().add(ye(-.36*r,.027,-.26*y)),S);c(Q,.004,.0021,5,B);for(let T=0;T<6;T++){let M=T*2.4+B,k=T>>1,C=.387+.227*k+.037*(T%2),R=.113+.023*st(M)-.009*k,_=.052-.011*k+.038*We(4*M),L=I+(T%2?1:-1)*(.765+.481*st(M)+.26*k)+.298*We(B);l(Q(C),L,R,R*(.287+.059*st(3*M)),_,M)}l(S,I+.132*We(B),.097+.028*We(B*8),.03,.016+.027*st(B),B)}function v(g){for(let{x:B,z:r,seed:x,shoots:y,heads:I,buds:S}of g){s.push(e.mark());let Q=ye(Kn+B,.541,r),T=Na(Q,ye(Q.x,.584,r+.011),ye(Q.x-.025*We(x),.617,r),ye(Q.x+.025*st(x),.655,r+.026));c(T,.0061,.0042,5,x);for(let M=0;M<y.length;M++){let k=x+M*.896,C=Q.clone().add(ye(.043*st(k*3),0,.048*We(k)));h(C,y[M],k)}for(let M=0;M<S.length;M++)m([...S[M],5,1.18],T(.46+M*.16),x+2.35+M);for(let M=0;M<I.length;M++)m(I[M],T(.52+.148*M),x+.91*M)}for(let B=0;B<8;B++){let r=B*2.48+(g===_l?.9:1.8),x=ye(Kn-.397+.112*B,.548,.969+.019*We(r)),y=x.clone().add(ye(.026*st(r),.097+.025*We(r*23),.051)),I=Na(x,x.clone().add(ye(0,.059,.01)),y.clone().add(ye(.021,0,-.03)),y);c(I,.0029,.0023,4,r);for(let S=0;S<5;S++){let Q=r+S*2.379;l(I(.641+.089*S),1.57+2.49*st(Q),.096+.022*We(Q),.032,.017+.013*st(Q*3),Q,!0)}}s.push(e.mark());let E=g===_l?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[B,r,x,y]of E){let I=ye(Kn+B,.548,.951),S=ye(I.x+.332*x,.623,1.094),Q=Na(I,I.clone().add(ye(.014,.151,.061)),S.clone().add(ye(-.005,.046,0)),S),T=ye(I.x+x,r,1.104+.021*st(y)),M=Na(S,S.clone().add(ye(.017,.48*(r-.623),.021)),T.clone().add(ye(.035*We(y),.031,.013)),T);c(Q,.003,.0026,6,y),c(M,.0026,.0013,6,y);for(let C=0;C<3;C++){let R=y+2.4*C;l(Q(.31+.189*C),1.57+We(R),.094+.019*We(R),.033,.006+.026*st(R),R)}let k=Math.ceil((.66-r)*29);for(let C=0;C<=k;C++){let R=C/k,_=M(R),L=y+3.71*C,F=(.054+.014*st(L))*(1-.32*R),z=C===k?.21*We(L):(C%2?1:-1)*(.794+.35*We(L)),D=-.143+.63*st(L*3);e.grid(5,4,(U,G)=>{let H=2*U-1,P=H*.413*F*We(go*(.005+.99*G))**.66*(1.36-.767*G),N=F*G-.29*Ui(P),W=ye(_.x+We(z)*N+st(z)*P,_.y-st(z)*N+We(z)*P,_.z+.28*F*We(go*G)+.24*Ui(P)+D*P+.25*N),V=C>=k-2?10795347:st(L)>.49?7442767:6133577;A(W,i(1654311,V,.36+.63*G),.834-.197*H+.127*We(L*7),H,G,42,L)},[4,3])}}t1(e,A,i)}v(_l),d=5.838-Kn,u=.043,v(N2);let p=e.finish("Kitchen wildflowers"),w=p.geometry,b=new Int8Array(4*w.attributes.position.count);b.set(n,s[1].vertex*4);for(let g=0;g<t.length;g+=5)b.set([Math.round(127*t[g+1]),Math.round(127*Math.min(1,t[g+2])),t[g+3],Math.round(125*We(t[g+4]*19.3))],t[g]*4);return w.setAttribute("floret",new fA(b,4,!0)),P2(p,s,e.mark()),p}function P2(e,t,n){let o=e.geometry,a=o.attributes.position,s=ye(0,0,0),i=new tt,f=new po;for(let B=0;B<t.length;B++){let r=t[B],x=(t[B+1]??n).vertex;r.box=new pt;for(let y=r.vertex;y<x;y++)r.box.expandByPoint(s.fromBufferAttribute(a,y));r.box.expandByScalar(.195),r.wide=r.box.clone().expandByScalar(.15)}let d=null;e.onBeforeShadow=()=>{let B=e.userData.lod;B.near===o.index&&!o.drawRange.start&&o.drawRange.count===1/0&&(d=o.index,o.setIndex(B.far))},e.onAfterShadow=()=>{d&&o.setIndex(d),d=null};let{near:u,far:A}=e.userData.lod,c=t[1].near-t[1].far,l=new He(new u.array.constructor(A.count+c),1);l.array.set(u.array.subarray(0,t[1].near)),l.array.set(A.array.subarray(t[1].far),t[1].near);for(let B of[...t,n])B.mixed=B.far?B.far+c:0;let m=ye(Kn,.705,.924),h=ye(5.838,.662,.924),v=ye(0,0,0),p=!1,w=!1,b=null,g=ye(4.666,1.216,-8.097),E=(B,r)=>s.copy(B).applyMatrix4(e.matrixWorld).distanceToSquared(v)>r*r;e.onBeforeRender=(B,r,x)=>{if(o.drawRange.start||o.drawRange.count!==1/0||x.isArrayCamera||o.index!==u&&o.index!==A)return;let y=o.index===u?"near":"far";v.setFromMatrixPosition(x.matrixWorld),y==="near"&&E(m,6)&&E(h,6)&&(y=E(g,6)?"far":"mixed",o.setIndex(y==="far"?A:l),w=!0),i.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse).multiply(e.matrixWorld),f.setFromProjectionMatrix(i);let I=0,S=t.length;b||=ks(new tt);let Q=b.from(s.copy(v).applyMatrix4(i.copy(e.matrixWorld).invert())),T=k=>!f.intersectsBox(k.box)||Q&&b.self.hides(k.wide);for(;I<S&&T(t[I]);)I++;for(;S>I+1&&T(t[S-1]);)S--;if(!I&&S===t.length)return;let M=(t[I]??n)[y];o.setDrawRange(M,(t[S]??n)[y]-M),p=!0},e.onAfterRender=()=>{w&&o.setIndex(u),w=!1,p&&o.setDrawRange(0,1/0),p=!1}}function n1(e){e.uniforms.uGardenBrush=Ao(),e.uniforms.uTimber=Io(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=Cn+Yo+`varying vec4 vFloret;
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
    }`)}var{sin:Ge,cos:Rt,pow:r1,PI:Kr}=Math,Ts={x:1.466,y:2.511,z:-8.026,pitch:.36};function s1([e,,t],n,o=null){let a=qr({lod:!0}),s=[];[[-.19,2.44,1.52,.41,.23,-.56],[.78,2.17,1.22,.34,-.12,.44],[1.53,2.66,1.66,.43,.24,-.56],[2.44,2.04,1.27,.4,-.14,.55],[3.26,1.94,1.49,.34,.19,-.61],[4.13,2.55,1.63,.44,-.22,.48],[4.84,1.85,1.12,.29,.11,-.68],[5.43,2.21,1.3,.37,-.15,.5]].forEach(([d,u,A,c,l,m],h)=>{function v(g){let E=.135+u*g,B=l*(Ge(5*g)*g+.24*Ge(10*g));return ye(e+.156*(1-g)**5+E*Rt(d)-B*Ge(d),0,t+E*Ge(d)+B*Rt(d))}function p(g,E,B,r,x){a.grid(x?12:25,x?10:22,(y,I)=>{let S=2*y-1,Q=g(I),T=Ge(15*I+h*13)*Ge(Kr*I),M=Ge(12*y+.6*Ge(5*I+h)+h)*(1-S*S),k=S*B*(1.12-I*.8)*(1+.07*T);Q.x-=k*Ge(E),Q.z+=k*Rt(E);let C=r1(1-I,x?1.7:5.2),R=r1(Math.max(0,1-S*S),.92),_=r*(.8*C+.17*(1-I))+.04*T,L=R*(_+.098)*(1+.055*M)-.086-.19*I**3;Q.y=n(Q.x,Q.z)+L;let F=L<.084+.035*M+.041*T&&I>.29,z=.94+.084*M+.055*Ge(49*y+h+3*I)+.083*T,D=o?F?14014367:16775662:F?9602121:8807239;a.point(Q,D,z*(.72+.32*R+.043*S)),s.push(.02+.067*h+y*B*.59+.009*Ge(7*I+h),.05+.89*I-.017*M)})}p(v,d,c,A,!1);let w=v(.3+.047*Ge(17*h)),b=d+m;h%2===0&&p(g=>w.clone().add(ye(Rt(b)*1.29*g+l*Ge(7*g)*g,0,Ge(b)*1.29*g+.08*Ge(5*g))),b,.178,.287,!0)});let f=a.finish("Exposed tree roots");return o&&(f.geometry.setAttribute("uv",new _e(s,2)),f.material.map=o),f}var G2=[.12,.42,.68,.88,.99,1,.86,.4],U2=[.1,.42,.74,.93,.97,.78,.46,.02];function i1(e,t,n,o,a,s,i,f,d,u=!1){let A=u?G2:U2,c=A.length-1;e.grid(c,4,(l,m,h,v)=>{let p=2*l-1,w=Math.abs(p),b=u?0:.05*Ge(m*23+d)+.04*Ge(m*37+p*2),g=A[v]*(1+b*w),E=m*m*m,B=u?m+E*(.05*w-.075*(1-w)**2+.02*Ge(p*7+d)):m-.03*w*m,r=u?(.52*p*p*g+m*m)*.64+E*(.1*Ge(p*4+d)-.16*w*w)+.06*Ge(d*3)*p:(.3*w*g+m*m)*.64+.1*w*Ge(m*15+d+p*2)*g,x=n.clone().addScaledVector(o,B).addScaledVector(a,p*g).addScaledVector(s,r);t(e.point(x,Ll(i,f,m),(u?.98+.05*p:1.04-.09*p-.05*w)*(.78+.3*m)),p,m,u?85:42,d)},[4,u?5:4])}var W2=new ft,O2=new ft,Ll=(e,t,n)=>W2.set(e).lerp(O2.set(t),Math.min(1,n*1.55)),a1=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function q2(e,t,n,o,a,s,i,f,d,u){e.grid(a1.length-1,2,(A,c,l,m)=>{let[h,v]=a1[m],p=2*A-1,w=l===1?Math.max(0,h):h,b=.2*Ge(Kr*Math.max(0,h))-.17*h*h,g=n.clone().addScaledVector(a,i*w).addScaledVector(o,i*v*p).addScaledVector(s,i*(b-.24*v*Math.abs(p)));t(e.point(g,Ll(f,d,.18+.62*v*Math.abs(p)+.3*Math.max(0,h)),(l===1?1.26:.88+.14*p)*(.86+.12*Rt(u*5))),p,Math.max(0,h),42,u)},[2,3])}function V2(e,t,n,o,a,s,i,f=5){let d=o.clone().normalize(),u=ye(0,1,0).cross(d).normalize(),A=d.clone().cross(u);for(let l=0;l<f;l++){let m=It*l/f+i,h=a*(f===5?.54:.31),v=u.clone().multiplyScalar(Rt(m)).addScaledVector(A,Ge(m)).multiplyScalar(a*(1+.13*Ge(l*13+i))),p=A.clone().multiplyScalar(Rt(m)*h).addScaledVector(u,-Ge(m)*h);i1(e,t,n,v,p,d.clone().multiplyScalar(a*(.39+.26*Rt(5*l+i))),...s,i+l*2.4,!0)}let c=(l,m,h)=>n.clone().addScaledVector(d,a*m).addScaledVector(u,a*h*Rt(l)).addScaledVector(A,a*h*Ge(l));e.grid(3,8,(l,m)=>{let h=l*It;t(e.point(c(h,.02+.17*Ge(Kr*.5*m),.19*Rt(Kr*.5*m)),Ll(10115614,15905340,m),.78+.36*m+.1*Ge(h)),2*l-1,m,127,i)},[2,3]);for(let l=0;l<11;l++){let m=l*It/11+i,h=.17+.05*Ge(l*7),v=.27+.04*Rt(l*5+i),p=e.point(c(m,h-.03,v-.045),14257954,.9),w=e.point(c(m-.13,h+.02,v),16764764,1),b=e.point(c(m+.13,h+.02,v),15773754,1),g=e.point(c(m,h+.05,v+.045),16770442,1.1);e.face(p,w,b,g,!1)}}function c1(){let e=qr({lod:!0}),t=[],n=(s,i,f,d,u)=>t.push(s,i,f,d,u),o=[14268539,16773589],a=[12546915,15314325];for(let[s,i,f,d,u]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let A=ye(s,1.137,-8.051+.034*Ge(d));for(let c=0;c<18;c++){let l=d+c*2.4,m=.095+.07*(.5+.5*Ge(c*4+d)),h=ye(m*Ge(l)+f*.5,i*(.48+.48*Rt(c*3.7))+.055,m*Rt(l)-.042),v=A.clone().addScaledVector(h,.31);e.tube(A,v,.0038,.0024,6844732,4,!1);let p=.029+.012*(.5+.5*Ge(c*2.3+d));i1(e,n,v,h,ye(p*Rt(l),.012*Ge(c),-p*Ge(l)),ye(.002,-.105,-.029),c%3?4807993:4875079,c%3?9281112:9218677,l)}for(let c of u){let l=A.clone().add(ye(f*.36+.055*Rt(c),.141,-.06+.033*Ge(c))),m=l.clone().add(ye(.073*Ge(c)+f,i+.053*Rt(4*c),-.084+.063*Rt(c)));e.tube(A,l,.004,.003,7963731,5,!1),e.tube(l,m,.003,.002,9543773,5,!1),QA(e,l,c,.017,.054,.083,5598023,10200425,.019);let h=d===3||d===5||d===7||d===15;V2(e,n,m,ye(.72*Ge(c),.61+.44*Ge(3*c),-.87),.037+.011*Rt(7*c),h?a:o,c,h?5:8)}}for(let[s,i,f,d]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let u=c=>ye(s+f*c+.024*Ge(c*6+s*4),1.205+.035*Ge(Kr*Math.min(1,c*5))-i*c,-8.185-.095*Math.min(1,c*5)-.012*Ge(c*7+s*9)),A=u(0);for(let c=1;c<=d;c++){let l=c/d,m=u(l),h=c*2.4+s*31,v=c%2?1:-1;e.tube(A,m,.0034-.0016*l,.0032-.0018*l,7039551,4,!1);let p=(.066-.026*l)*(1+.16*Ge(h)),w=v*(.62+.34*Ge(h*1.7))*(1-.45*(c===d)),b=ye(Rt(w),-Ge(w),.16*Ge(h*2.3)).normalize(),g=ye(.25*v*Rt(h),.34+.16*Ge(h*3),-1).normalize(),E=g.clone().cross(b).normalize();E.y>0&&E.negate();let B=m.clone().addScaledVector(b,v*(.026-.012*l)).add(ye(0,.006,-.012-.006*Ge(h)));q2(e,n,B,b,E,g,p,l>.8?6586943:c%2?2902581:4088640,l>.8?11846760:c%2?6061385:9415004,h),A=m}}return o1(e,t)}function l1(){let e=qr({lod:!0}),t=5260085,n=8743241;function o(A,c,l,m,h,v,p,w=0){let b=[];for(let E of[-1,1])for(let B of[-1,1])for(let r of[-1,1]){let x=B*h*.5,y=r*v*.5;b.push(ye(A+E*m*.5,c+x*Rt(w)-y*Ge(w),l+y*Rt(w)+x*Ge(w)))}function g(E,B,r,x,y){let I=e.point(b[E],p,y),S=e.point(b[B],p,y);e.face(I,S,e.point(b[r],p,y),e.point(b[x],p,y))}g(0,2,4,6,1),g(1,5,3,7,.68),g(0,1,2,3,.61),g(4,6,5,7,.84),g(2,3,6,7,1.23),g(0,4,1,5,.45)}let a=[8685940,8292471,8555900,7898229,8884603];for(let A of[4.6655,-1.6345])for(let c of[-1,1]){let l=A+c*.857,m=2.815+.011*Ge(6*l);for(let h=0;h<5;h++){let v=h*13+l,p=l+(h-2)*.099,w=m+.009*Rt(v*4),b=1.277+.012*Ge(v*7);o(p,w+b*.5,-7.854,.097,b,.061,a[(h+(c===1?2:0))%5]);for(let g=0;g<7;g++){let E=p+.043*Ge(7*g+v),B=w+(g%2?1.276:0),r=(g%2?-1:1)*(.062+.057*Ge(3*g+v)),x=-7.8856,y=e.point(ye(E-.008,B,x),11442037),I=e.point(ye(E+.006,B,x),11836280);e.face(y,I,e.point(ye(E+.003,B+r,x),9011560))}}for(let h of[.19,1.071]){let v=m+h;o(l,v,-7.901,.5,.079,.039,7633766),o(l,v+.038,-7.926,.5,.009,.009,10921346),o(l-c*.117,v,-7.926,.31,.028,.011,t),e.tube(ye(l-c*.267,v-.038,-7.92),ye(l-c*.267,v+.038,-7.92),.014,.014,t,7);for(let p of[0,.19])e.blob(l-c*p,v,-7.935,.01,.01,.005,10059869,0,4)}}let s=Ts.x;for(let A of[-1,1]){let c=s+.643*A;o(c,2.33,-7.837,.063,.394,.081,6902584),o(c,2.449,-8.046,.058,.062,.47,8020550,-Ts.pitch),o(c,2.321,-8.036,.064,.063,.428,n,.56)}for(let A=0;A<10;A++){let c=s+(A-4.5)*.165,l=.011*Rt(A*1.35)-.016*Ge(A*Kr/9);o(c,Ts.y+l*.4,Ts.z,.163,.044,.598+.016*Ge(A*3),[8744275,9599835,9008734][A%3],-Ts.pitch)}o(s,2.373,-8.289,1.683,.079,.054,7757896),o(s,2.417,-8.302,1.695,.019,.058,10127725);let i=2.377,f=-8.098,d={x:i,z:f,plate:e.mark().vertex};o(i,2.027,-7.824,.105,.239,.064,t),d.arm=e.mark().vertex,o(i,2.082,-7.962,.032,.034,.341,t),e.tube(ye(i,2.08,f),ye(i,1.961,f),.012,.012,t),d.hood=e.mark().vertex,e.tube(ye(i,1.89,f),ye(i,1.993,f),.167,.029,6969410,8),d.glass=e.mark().vertex,e.tube(ye(i,1.626,f),ye(i,1.895,f),.096,.126,14797206,8),d.cage=e.mark().vertex;for(let A=0;A<8;A++){let c=A*Kr/4;e.tube(ye(i+.096*Rt(c),1.627,f+.096*Ge(c)),ye(i+.126*Rt(c),1.89,f+.126*Ge(c)),.009,.009,t,5)}d.foot=e.mark().vertex,e.tube(ye(i,1.581,f),ye(i,1.645,f),.048,.119,t,8),d.end=e.mark().vertex;let u=e.finish("Weathered shutters, rain board and lantern");return u.material.userData.lantern=d,u}var Wi=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],f1=[3.215,3.375],K2=.112;var Mn=e=>e.toFixed(4),A1=({foot:e,lean:t})=>`vec2(${Mn(e[0])}, ${Mn(e[2])}) + vec2(${Mn(t[0])}, ${Mn(t[1])}) * (p.y - ${Mn(e[1])})`,u1=`
uniform sampler2D uTimber;
vec3 linePosts(vec3 c, vec3 calm, vec3 p, float near) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${A1(Wi[1])} : ${A1(Wi[0])}); float r = length(d), up = p.y - (second > .5 ? ${Mn(Wi[1].ground)} : ${Mn(Wi[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${Mn(K2)} || p.y > 3.62) return c;

  vec2 t = vec2(-d.y, d.x) / max(dot(d, d), .0004) / 6.2831853, gx = vec2(dx.y, dot(t, dx.xz)), gy = vec2(dy.y, dot(t, dy.xz)), q = vec2(p.y + second * 3.7, turn);
  float round_ = turn + .5, inLash = step(${Mn(f1[0])}, p.y) * step(p.y, ${Mn(f1[1])}) * smoothstep(.081, .085, r);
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
`;var Oi=1e-4,Yn=48;function d1(e,t,n=[]){let o=new Int16Array(e*4);for(let i=0;i<e;i++)o[i*4+3]=1;let a=new Int8Array(e).fill(-1),s=new Uint32Array(e);return t.forEach(({ids:i},f)=>i.forEach((d,u)=>{a[d]=f,s[d]=u})),t.forEach(({ids:i,at:f},d)=>{let u=i.map(f),A=0,c=0;for(let[r,x]of u)A=Math.max(A,r),c=Math.max(c,x);let l=new Float32Array(Yn).fill(-1),m=new Float32Array(Yn).fill(9),h=new Float32Array(Yn).fill(-9),v=(r,x)=>Math.min(Yn-1,Math.max(0,Math.floor(r/x*Yn))),p=(r,x)=>{let y=v(r,A),I=v(x,c);l[y]=Math.max(l[y],x),m[I]=Math.min(m[I],r),h[I]=Math.max(h[I],r)};for(let[r,x]of u)p(r,x);for(let r=0;r<n.length;r++){let x=n[r],y=n[r%3===2?r-2:r+1];if(x>y||a[x]!==d||a[y]!==d)continue;let[I,S]=u[s[x]],[Q,T]=u[s[y]],M=Math.ceil(2*Yn*Math.max(Math.abs(Q-I)/A,Math.abs(T-S)/c));for(let k=1;k<M;k++)p(I+(Q-I)*k/M,S+(T-S)*k/M)}let w=r=>r.map((x,y)=>{let I=[r[y-1],x,r[y+1]].filter(S=>S!==void 0&&Math.abs(S-x)<.03);return I.reduce((S,Q)=>S+Q,0)/I.length}),b=w(l),g=w(m),E=w(h),B=(r,x,y)=>{let I=Math.min(Yn-1,Math.max(0,x/y*Yn-.5)),S=Math.floor(I),Q=Math.min(Yn-1,S+1);return Math.abs(r[S]-r[Q])>.05?r[v(x,y)]:r[S]+(r[Q]-r[S])*(I-S)};u.forEach(([r,x],y)=>{let I=Math.max(0,Math.min(B(b,r,A)-x,r-B(g,x,c),B(E,x,c)-r)),S=i[y]*4;o[S]=r/Oi,o[S+1]=x/Oi,o[S+2]=I/Oi,o[S+3]=d+2})}),o}var Y2=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${u1}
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
`;function h1(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,a)=>{t?.call(e,o,a),o.uniforms.uTimber=Io(),o.vertexShader=`attribute vec4 aCloth; attribute vec4 aDye; varying highp vec4 vCloth; varying vec4 vDye;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${Oi}, aCloth.w); vDye = vec4(aDye.rgb * aDye.rgb, aDye.a);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);`),o.fragmentShader=`varying highp vec4 vCloth; varying vec4 vDye;
`+Y2+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(mix(vDye.rgb, diffuseColor.rgb, vDye.a), mix(vDye.rgb, diffuse * texture2D(map, vMapUv, 2.).rgb, vDye.a), vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:Yr,cos:Pa,PI:g1,min:jr,max:Jr,abs:Ga,hypot:Fl,asin:j2,floor:J2}=Math,Hl=g1*2,Ua=(e,t,n)=>{let o=jr(1,Jr(0,(n-e)/(t-e)));return o*o*(3-2*o)},to={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},X2=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],qi=e=>{let t=jr(21.9999,Jr(0,(e+2.75)/.25)),n=J2(t),o=t-n,a=u=>X2[jr(22,Jr(0,u))],[s,i,f,d]=[a(n-1),a(n),a(n+1),a(n+2)];return i+.5*o*(f-s+o*(2*s-5*i+4*f-d+o*(3*(i-f)+d-s)))},br=[[.6,.57,.49],[.68,.62,.52]],Nl=[[-2.43,.05,.03,[.609,.4,.052],[.6,.375,.048]],[-2.076,-.07,-.02,[.599,.405,.07],[.56,.35,.04]],[-1.765,.04,.05,...br],[-1.256,-.09,.02,...br],[-.844,.06,-.04,...br],[-.378,-.03,.03,...br],[-.187,.08,.02,...br],[.529,-.05,-.04,...br],[.859,.03,.04,[.349,.101,.094],[.539,.169,.141]],[1.162,-.08,-.02,[.389,.111,.109],[.557,.182,.148]],[1.467,.07,.03,...br],[2.023,.02,-.05,...br],[2.212,-.06,.03,[.68,.6,.47],[.8,.71,.55]]],jn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},$2=(e,t,n)=>{let o=e-to.mid[0],a=n-to.mid[1],s=o*to.along[0]+a*to.along[1];return[s,o*to.across[0]+a*to.across[1]-to.off,t-qi(s)]},Vi=(e,t,n)=>[to.mid[0]+e*to.along[0]+(t+to.off)*to.across[0],n+qi(e),to.mid[1]+e*to.along[1]+(t+to.off)*to.across[1]];function v1(e,t){let n=e.attributes.position,o=n.count,a=new Uint8Array(o),s=new Uint8Array(o*4).fill(255),i=[];for(let f=0;f<o;f++){let[d,u,A]=$2(n.getX(f),n.getY(f),n.getZ(f));if(Ga(d)>2.6||A<-.2||A>.075||Ga(u)>.11)continue;let c=Nl[0];for(let g of Nl)Ga(g[0]-d)<Ga(c[0]-d)&&(c=g);let l=Ga(d-c[0]),m=t(f),h=d>2.262||d<-2.475,v=(!m||h)&&Fl(u,A)<(h?.024:.0175),p=!m&&l<.034&&A>.004;if(v||p){a[f]=1;let g=jr(1,.0028/Jr(1e-4,Fl(u,A))),E=l<(h?.3:.17)?c[0]+Math.sign(d-c[0])*jr(l,.016):d;n.setXYZ(f,...Vi(E,u*g,A*g))}else{let g=(1-Ua(.013,.062,l))*(1-Ua(-.08,-.165,A));if(g>0){let E=Jr(-jn.nip,jr(jn.nip,u*.16));n.setXYZ(f,...Vi(d,u+(E-u)*g,A))}}!m&&l<(Ga(d)>2.45?.07:.3)&&i.push(f);let w=Jr((1-Ua(.03,.046,l))*(1-Ua(-.078,-.112,A)),a[f]?1:1-Ua(.018,.03,Fl(u,A)));if(w<=0||l>.3)continue;let b=c[u>0?3:4];for(let g=0;g<3;g++)s[f*4+g]=255*Math.sqrt(b[g]);s[f*4+3]=255*(1-w)}return e.setAttribute("aDye",new He(s,4,!0)),n.needsUpdate=!0,{strays:i,gone:a,thin:f=>{let d=f.array,u=[];for(let A=0;A<d.length;A+=3)a[d[A]]&&a[d[A+1]]&&a[d[A+2]]||u.push(d[A],d[A+1],d[A+2]);return new He(new d.constructor(u),1)}}}var m1=0,p1=1,Z2=2,eg=3;function tg(){let e=Ti(),t=jn.r,n=i=>{let f=i?14:6;Nl.forEach(([A,c,l],m)=>{e.id=m;let h=1+.05*Yr(m*5.1),v=Pa(c),p=Yr(c),w=Pa(l),b=Yr(l);e.shift=([B,r,x])=>{let y=B*v-x*p,I=B*p+x*v;return Vi(A+y,r*w-I*b,r*b+I*w+qi(A)-qi(A+y))};let g=jn.head*h,E=i?[[g,1e-4],[g-6e-4,.004],[g-.0024,.0073],[g-.0054,.0094],[g-.0086,.0098],[g-.0118,.0088],[g-.0142,.007],[g-.0162,.0064],[g-.0184,.0067],[g-.022,.008],[.019,t],[.015,t],[jn.crotch,t]]:[[g,1e-4],[g-.004,.0088],[g-.01,.0096],[g-.016,.0064],[jn.crotch,t]];e.net(E.length-1,f,(B,r,x,y)=>{let[I,S]=E[y],Q=B*Hl;e.put([S*Pa(Q),S*Yr(Q),I],B,I,m1)}),i&&e.net(3,f,(B,r,x,y)=>{let I=B*Hl,S=t+[2e-4,.001,.001,2e-4][y];e.put([S*Pa(I),S*Yr(I),[.0108,.011,.0182,.0184][y]],B,y/3,Z2)});for(let B of[-1,1]){let r=i?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],x=(y,I)=>{let S=jn.crotch+(jn.foot*h-jn.crotch)*y,Q=t*(1-.1*y)*(y>.9?Math.sqrt(Jr(.1,1-((y-.9)/.108)**2)):1),T=.004+.003*Ua(.55,1,y),M=j2(jr(.94,.003/Q)),k=M+(g1-2*M)*I;return[Q*Pa(k),B*(T+Q*Yr(k)-.003),S]};e.net(r.length-1,i?10:4,(y,I,S,Q)=>e.put(x(r[Q],y),.5+B*(.05+.4*y),x(r[Q],y)[2],m1)),e.net(r.length-1,1,(y,I,S,Q)=>e.put(x(r[Q],y),y,x(r[Q],y)[2],p1)),i&&e.net(1,10,(y,I)=>{let S=x(1,y),Q=x(1,.5);e.put(I?[0,(S[1]+Q[1])/2,S[2]-8e-4]:S,y,I,p1)})}}),e.shift=A=>A,e.id=20;let d=i?150:40,u=i?9:4;e.net(d,u,(A,c)=>{let l=to.end*(2*c-1),m=A*Hl;e.put(Vi(l,to.r*Pa(m),to.r*Yr(m)),A,l,eg)})};n(!0);let o=e.index.length;n(!1);let a=e.mesh("","",null,"","").geometry,s=a.index.array;return{geometry:a,near:new He(s.slice(0,o),1),far:new He(s.slice(o),1)}}var og=`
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
`;function x1(e){let{geometry:t,near:n,far:o}=tg(),a=new it({side:lt,fog:!0});t.setIndex(n),t.computeBoundingSphere(),a.name="line-pegs",e(a);let s=a.onBeforeCompile,i=a.customProgramCacheKey.bind(a);a.onBeforeCompile=(d,u)=>{s.call(a,d,u),d.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),d.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+og+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},a.customProgramCacheKey=()=>i()+"|line-pegs";let f=new Ie(t,a);return f.name="The line and its pegs",f.castShadow=!0,f.receiveShadow=!1,f.userData.keepPainted=!0,f.userData.lod={near:n,far:o,on:"near"},f}var Ki=.5,Br=8;function ng(e,t,n){let[o,a,s]=t,i=Array.from({length:Math.ceil((n-a)/Ki)},()=>[]);for(let c=0;c<e.count;c++){let l=e.getY(c);if(l<=a||l>=n)continue;let m=e.getX(c),h=e.getZ(c);Math.hypot(m-o,h-s)<4&&i[Math.floor((l-a)/Ki)]?.push(m,h)}let f=[],d=o,u=s,A=1;return i.forEach((c,l)=>{for(let m=0;m<4;m++){let h=[];for(let w=0;w<c.length;w+=2)Math.hypot(c[w]-d,c[w+1]-u)<A*1.45+.08&&h.push(c[w],c[w+1]);if(h.length<16)return;let v=w=>{let b=h.filter((g,E)=>E%2===w).sort((g,E)=>g-E);return(b[Math.floor(b.length*.03)]+b[Math.floor(b.length*.97)])/2};d=v(0),u=v(1);let p=[];for(let w=0;w<h.length;w+=2)p.push(Math.hypot(h[w]-d,h[w+1]-u));A=p.sort((w,b)=>w-b)[p.length>>1]}f.push([d,a+(l+.5)*Ki,u,A])}),f}function y1(e,t,n){let o=ng(e,t,n);if(o.length<4)return null;let[a,s]=[o[0],o[o.length-1]];o.unshift([a[0],a[1]-1,a[2],a[3]*1.15]),o.push([s[0],s[1]+Ki,s[2],s[3]*.8]);let i=[],f=[];return o.forEach(([d,u,A,c],l)=>{for(let m=0;m<Br;m++){let h=m/Br*Math.PI*2;if(i.push(d+c*Math.cos(h),u,A+c*Math.sin(h)),!l)continue;let v=(l-1)*Br+m,p=(l-1)*Br+(m+1)%Br;f.push(v,v+Br,p,p,v+Br,p+Br)}}),E1("Trunk shade",i,f)}function w1({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],a=new Set;for(let{patch:u,binding:A}of e){let{nx:c,ny:l}=u,m=n.length/3,h=new Set;for(let{id:v,keys:p,blend:w}of A)a.add(v),w>.3&&h.add(p[0]);n.push(...u.rest);for(let v=0;v<l-1;v++)for(let p=0;p<c-1;p++){let w=v*c+p;h.has(w)&&o.push(m+w,m+w+c,m+w+1,m+w+1,m+w+c,m+w+c+1)}}let s=t.length/3,i=[[],[]],f=1/0,d=-1/0;for(let u=0;u<s;u++)f=Math.min(f,t[u*3]),d=Math.max(d,t[u*3]);for(let u=0;u<s;u++){let A=t[u*3];!a.has(u)&&(A-f<.16||d-A<.16)&&i[A-f<.16?0:1].push(u)}for(let u of i){if(u.length<8)continue;let A=b=>{let g=u.map(E=>t[E*3+b]).sort((E,B)=>E-B);return[g[Math.floor(g.length*.05)],g[Math.floor(g.length*.95)],g[0],g[g.length-1]]},[c,l]=A(0),[,,m,h]=A(1),[v,p]=A(2),w=n.length/3;for(let b of[m,h])n.push(c,b,v,l,b,v,l,b,p,c,b,p);for(let b=0;b<4;b++){let g=(b+1)%4;o.push(w+b,w+b+4,w+g,w+g,w+b+4,w+g+4)}o.push(w+4,w+7,w+5,w+5,w+7,w+6)}return E1("Laundry shade",n,o)}function E1(e,t,n){let o=new at;o.setAttribute("position",new _e(t,3)),o.setIndex(n);let a=new Ie(o,new it({colorWrite:!1,depthWrite:!1,side:lt}));return a.name=e,a.castShadow=!0,a.userData.shadowStatic=!0,a}function b1(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var B1=`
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
`;var _o={};_o.supported=!0;_o.ready=Promise.resolve();function zo(e){if(!e)throw new Error("Assertion failed")}function Yi(e){return(e&1)!==0?~(e>>>1):e>>>1}_o.decodeVertexBuffer=(e,t,n,o,a)=>{zo(o[0]===160||o[0]===161);let s=o[0]&15,i=Math.min(8192/n&-16,256),f=new Uint8Array(i*n),d=s===0?n:n+n/4,u=o.length-d,A=o.slice(u,u+n),c=s===0?null:o.slice(u+n,u+d),l=1,m=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let v=0;v<t;v+=i){let p=Math.min(t-v,i),w=(p+15&-16)>>>4,b=(w+3&-4)>>>2,g=l;l+=s===0?0:n/4,f.fill(0);for(let E=0;E<n;E++){let B=E*p,r=s===0?0:o[g+(E>>>2)]>>>((E&3)<<1)&3;if(r===2)continue;if(r===3){f.set(o.subarray(l,l+p),B),l+=p;continue}let x=l;l+=b;for(let y=0;y<w;y++){let I=o[x+(y>>>2)]>>>((y&3)<<1)&3,S=m[s===0?0:r+1][I],Q=B+(y<<4);if(S!==0)if(S===1){let T=l;l+=2;for(let M=0;M<16;M++){let k=M&7,C=o[T+(M>>>3)]>>>k&1;C===1&&(C=o[l++]),f[Q+M]=C}}else if(S===2){let T=l;l+=4;for(let M=0;M<16;M++){let k=6-((M&3)<<1),C=o[T+(M>>>2)]>>>k&3;C===3&&(C=o[l++]),f[Q+M]=C}}else if(S===4){let T=l;l+=8;for(let M=0;M<16;M++){let k=4-((M&1)<<2),C=o[T+(M>>>1)]>>>k&15;C===15&&(C=o[l++]),f[Q+M]=C}}else f.set(o.subarray(l,l+16),Q),l+=16}}for(let E=0;E<p;E++){let B=v+E;for(let r=0;r<n;r+=4){let x=s===0?0:c[r>>>2]&3;if(zo(x!==3),x===0)for(let y=r;y<r+4;y++){let I=Yi(f[y*p+E]),S=A[y]+I&255,Q=B*n+y;e[Q]=A[y]=S}else if(x===1)for(let y=r;y<r+4;y+=2){let I=Yi(f[y*p+E]+(f[(y+1)*p+E]<<8)),S=A[y]+(A[y+1]<<8);S=S+I&65535;let Q=B*n+y;e[Q]=A[y]=S&255,e[Q+1]=A[y+1]=S>>>8}else if(x===2){let y=r,I=f[y*p+E]+(f[(y+1)*p+E]<<8)+(f[(y+2)*p+E]<<16)+(f[(y+3)*p+E]<<24),S=A[y]+(A[y+1]<<8)+(A[y+2]<<16)+(A[y+3]<<24),Q=c[r>>>2]>>>4;S=S^(I>>>Q|I<<32-Q);let T=B*n+y;e[T]=A[y]=S&255,e[T+1]=A[y+1]=S>>>8&255,e[T+2]=A[y+2]=S>>>16&255,e[T+3]=A[y+3]=S>>>24}}}}let h=Math.max(d,s===0?32:24);if(zo(l==o.length-h),a==="OCTAHEDRAL"){zo(n===4||n===8);let v=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer),p=n===4?127:32767;for(let w=0;w<4*t;w+=4){let b=v[w+0],g=v[w+1],E=v[w+2];b/=E,g/=E;let B=1-Math.abs(b)-Math.abs(g),r=Math.max(-B,0);b-=b>=0?r:-r,g-=g>=0?r:-r;let x=p/Math.hypot(b,g,B);v[w+0]=Math.round(b*x),v[w+1]=Math.round(g*x),v[w+2]=Math.round(B*x)}}else if(a==="QUATERNION"){zo(n===8);let v=new Int16Array(e.buffer);for(let p=0;p<4*t;p+=4){let w=v[p+3],b=w&3,g=Math.SQRT1_2/(w|3),E=v[p+0]*g,B=v[p+1]*g,r=v[p+2]*g,x=Math.sqrt(Math.max(0,1-E**2-B**2-r**2));v[p+(b+1)%4]=Math.round(E*32767),v[p+(b+2)%4]=Math.round(B*32767),v[p+(b+3)%4]=Math.round(r*32767),v[p+(b+0)%4]=Math.round(x*32767)}}else if(a==="EXPONENTIAL"){zo((n&3)===0);let v=new Int32Array(e.buffer),p=new Float32Array(e.buffer);for(let w=0;w<n*t/4;w++){let b=v[w],g=b>>24,E=b<<8>>8;p[w]=2**g*E}}else if(a==="COLOR"){zo(n===4||n===8);let v=(1<<n*2)-1,p=n===4?new Uint8Array(e.buffer):new Uint16Array(e.buffer,0,t*4),w=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer,0,t*4);for(let b=0;b<t*4;b+=4){let g=p[b+0],E=w[b+1],B=w[b+2],r=p[b+3],y=(1<<31-Math.clz32(r)+1)-1,I=g+E-B,S=g+B,Q=g-E-B,T=r&y>>1;T=T<<1|T&1;let M=v/y;p[b+0]=Math.round(I*M),p[b+1]=Math.round(S*M),p[b+2]=Math.round(Q*M),p[b+3]=Math.round(T*M)}}};function Vt(e,t){for(let n=e.length-1;n>0;n--)e[n]=e[n-1];e[0]=t}_o.decodeIndexBuffer=(e,t,n,o)=>{zo(o[0]===225),zo(t%3===0),zo(n===2||n===4);let a;n===2?a=new Uint16Array(e.buffer):a=new Uint32Array(e.buffer);let s=t/3,i=1,f=i+s,d=o.length-16;function u(){let p=0;for(let w=0;;w+=7){let b=o[f++];if(p|=(b&127)<<w,b<128)return p}}let A=0,c=0,l=new Uint32Array(32),m=new Uint32Array(16);function h(p){return c+=Yi(p)}let v=0;for(let p=0;p<s;p++){let w=o[i++],b=w>>>4,g=w&15;if(b<15){let E=l[(b<<1)+0],B=l[(b<<1)+1],r=-1;if(g===0)r=A++,Vt(m,r);else if(g<13)r=m[g];else if(g===13)r=--c,Vt(m,r);else if(g===14)r=++c,Vt(m,r);else if(g===15){let x=u();r=h(x),Vt(m,r)}Vt(l,B),Vt(l,r),Vt(l,r),Vt(l,E),a[v++]=E,a[v++]=B,a[v++]=r}else{let E=-1,B=-1,r=-1;if(g<14){let x=o[d+g],y=x>>>4,I=x&15;E=A++,y===0?B=A++:B=m[y-1],I===0?r=A++:r=m[I-1],Vt(m,E),y===0&&Vt(m,B),I===0&&Vt(m,r)}else{let x=o[f++];x===0&&(A=0);let y=x>>>4,I=x&15;g===14?E=A++:E=h(u()),y===0?B=A++:y===15?B=h(u()):B=m[y-1],I===0?r=A++:I===15?r=h(u()):r=m[I-1],Vt(m,E),(y===0||y===15)&&Vt(m,B),(I===0||I===15)&&Vt(m,r)}Vt(l,E),Vt(l,B),Vt(l,B),Vt(l,r),Vt(l,r),Vt(l,E),a[v++]=E,a[v++]=B,a[v++]=r}}};_o.decodeIndexSequence=(e,t,n,o)=>{zo(o[0]===209),zo(n===2||n===4);let a;n===2?a=new Uint16Array(e.buffer):a=new Uint32Array(e.buffer);let s=1;function i(){let d=0;for(let u=0;;u+=7){let A=o[s++];if(d|=(A&127)<<u,A<128)return d}}let f=new Uint32Array(2);for(let d=0;d<t;d++){let u=i(),A=u&1,c=Yi(u>>>1);a[d]=f[A]+=c}};_o.decodeGltfBuffer=(e,t,n,o,a,s)=>{let i={ATTRIBUTES:_o.decodeVertexBuffer,TRIANGLES:_o.decodeIndexBuffer,INDICES:_o.decodeIndexSequence};zo(i[a]!==void 0),i[a](e,t,n,o,s)};_o.decodeGltfBufferAsync=(e,t,n,o,a)=>{let s=new Uint8Array(e*t);return _o.decodeGltfBuffer(s,e,t,n,o,a),Promise.resolve(s)};function I1(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!rg(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function rg(e,t){return t.every((n,o)=>{let a=t[(o+1)%t.length];return(a[0]-n[0])*(e[1]-n[1])-(a[1]-n[1])*(e[0]-n[0])>=-1e-7})}var C1=`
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
`;var ji=`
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
`;var Ds={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var sg=1.5,S1=[378,137],M1=[.85,.15],ig=2.35,cg=[31,47,71],Ji=e=>e.toFixed(5),lg="float skyRate(float v){ float r = "+Ji(Ds.rateStops[0][1])+`;
`+Ds.rateStops.slice(1).map(([e,t],n)=>{let[o]=Ds.rateStops[n];return` r = mix(r, ${Ji(t)}, clamp((v - ${Ji(o)}) / ${Ji(e-o)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,Pl=`uniform float uSkyShift, uSkyNear;
`+lg+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,Gl=`vec3 skyJoin(vec3 c, vec2 p){
  float u = fract(p.x), v = p.y;
  float left = (1. - smoothstep(.394, .420, u)) * smoothstep(.29, .40, u) * smoothstep(.36, .42, v) * mix(.6, 1., smoothstep(.48, .57, v)) * (1. - smoothstep(.61, .72, v));
  float right = smoothstep(.630, .654, u) * (1. - smoothstep(.65, .76, u)) * smoothstep(.30, .525, v) * clamp((.655 - v) / .11, 0., 1.);
  float air = smoothstep(.05, .25, c.b - c.r);
  return c * (1. - air * (left * vec3(.10, .19, .21) + right * vec3(.48, .33, .25)));
}
`,Xi=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],Q1=e=>`vec3(${[e>>16,e>>8&255,e&255].map(t=>t.toFixed(1)).join(",")})`,fg=`uniform sampler2D uAirTile; uniform float uAirDrift; uniform vec3 uVisibleSun; varying vec3 vDomeDirection;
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
`,Ag=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${Q1(Xi[0][1])};
  ${Xi.slice(1).map(([e,t],n)=>`c = mix(c, ${Q1(t)}, clamp((t - ${Xi[n][0].toFixed(2)}) / ${(e-Xi[n][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`;function R1({scene:e,build:t,phone:n=!1,halve:o,visibleSun:a,visibleSunOn:s,billow:i=!0,still:f=!1}){let d=new Ie(new wr(2900,48,32),new it({side:wl,fog:!1,depthWrite:!1}));d.material.defines={USE_UV:""};let u={value:0};d.material.onBeforeCompile=k=>{k.uniforms.uAirTile=Sn.air,k.uniforms.uAirDrift=u,k.uniforms.uVisibleSun=a,k.vertexShader=`varying vec3 vDomeDirection;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),k.fragmentShader=fg+Ag+k.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);`)},d.material.customProgramCacheKey=()=>"sky-dome",d.renderOrder=2,e.add(d);let A=new qn().load((n?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+t,k=>{o&&!n&&o(k)});n&&(A.userData.halved=!0),A.colorSpace=mo,A.wrapS=Ms;let c={value:0},l={value:0},m={value:new J},h=null;i&&(h=new qn().load("./sky_billow.png?v="+t),h.wrapS=Ms,h.wrapT=Un,h.minFilter=Ut,h.generateMipmaps=!1);let v=2500,p=Math.tan(28.74*Math.PI/180),w=Math.tan(-12.196*Math.PI/180),b=v*.747*(p-w),g=new it({map:A,side:wl,fog:!1,depthWrite:!1,transparent:!0});g.onBeforeCompile=k=>{k.uniforms.uVisibleSun=a,k.uniforms.uVisibleSunOn=s,k.uniforms.uSkyShift=c,k.uniforms.uSkyNear=l,h&&(k.uniforms.uSkyBillow=m,k.uniforms.uSkyBillowMap={value:h}),k.vertexShader=`varying vec3 vSkyDirection;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),k.fragmentShader=ji+`varying vec3 vSkyDirection;
`+Pl+Gl+(h?`#define SKY_BILLOW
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
       diffuseColor.a *= smoothstep(0.02, 0.16, vMapUv.y);   // bottom seam too`)};let E=new Ie(new qt(v,v,b,96,1,!0),g);E.position.y=v*.747*w+b/2,E.renderOrder=-2,E.onBeforeRender=(k,C,R)=>{let _=R.matrixWorld.elements;l.value=1-Qt.smoothstep(Math.hypot(_[12]-14,_[14]),45,100)},e.add(E);let B=d.geometry.index.array,r=d.geometry.parameters.widthSegments*6,x=13.5*r,y=B.slice(x,x+2*r);B.copyWithin(x,x+2*r),B.set(y.subarray(r),B.length-2*r),B.set(y.subarray(0,r),B.length-r),d.material.onBeforeRender=(k,C,R,_)=>{let L=R.matrixWorld.elements,F=0;if(A.version&&E.visible&&g.visible&&g.opacity===1&&E.layers.test(R.layers)&&R.isPerspectiveCamera&&R.near<5&&L[12]**2+L[14]**2<1e6&&L[13]>-100&&L[13]<500){let z=R.projectionMatrix.elements;F=L[13]<0||z[2]||z[6]?1:2}_.setDrawRange(0,_.index.count-r*F)};let I=0,S=Math.PI*2,Q=ig*Ds.billowPeak/Math.sqrt(1.5);function T(k){I=k;let C=M1[0]*Math.sin(S*I/S1[0])+M1[1]*Math.sin(S*I/S1[1]);c.value=sg/360*C,u.value=I/9e3,m.value.set(...cg.map(R=>Q*Math.sin(S*I/R)))}function M(k){f||T(I+k)}return{panoTex:A,billowTex:h,dome:d,band:E,shift:c,near:l,update:M,setTime:T,get t(){return I}}}var Jn=.02,Wa=9.8,k1=new J(.84,.24,.485).normalize(),ug=`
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
  }`,dg=`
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
  }`,T1=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,hg=`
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
  }`,mg=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying float vV;
  ${T1}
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
  }`,pg=`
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
  }`,gg=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,vg=`
  uniform float uAge, uOpacity; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,xg=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,yg=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${T1}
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
  }`;function D1({scene:e,camera:t,rand:n=Math.random}){let o=(oe,Z)=>oe+(Z-oe)*n(),a=0,s=[0,1,2].map(()=>{let oe={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uMap:{value:null},uSun:{value:k1},uSea:{value:Jn},uWet:{value:1}},Z=new Ie(new at,new Ht({uniforms:oe,vertexShader:ug,fragmentShader:dg,side:lt,fog:!1}));return Z.visible=!1,Z.frustumCulled=!1,e.add(Z),{mesh:Z,u:oe,leap:null}}),i=s[0].mesh,f=!1;function d(oe){oe.material.map&&(oe.material.map.colorSpace=mo);for(let Z of s)Z.mesh.geometry=oe.geometry,Z.u.uMap.value=oe.material.map;f=!0}let u=new qt(1,1,1,48,8,!0),A=Array.from({length:6},()=>{let oe={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:k1},uC:{value:new J}},Z=new Ie(u,new Ht({uniforms:oe,vertexShader:hg,fragmentShader:mg,transparent:!0,depthWrite:!1,side:lt,fog:!1}));return Z.visible=!1,Z.frustumCulled=!1,e.add(Z),{mesh:Z,u:oe,t0:-1e9,life:1}}),c=new Ri(.5,40).rotateX(-Math.PI/2),l=Array.from({length:6},()=>{let oe={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new J}},Z=new Ie(c,new Ht({uniforms:oe,vertexShader:xg,fragmentShader:yg,transparent:!0,depthWrite:!1,fog:!1}));return Z.visible=!1,Z.frustumCulled=!1,Z.renderOrder=-1,e.add(Z),{mesh:Z,u:oe,t0:-1e9,life:1,r:.5}}),m=new Do(1,1),h=Array.from({length:8},()=>{let oe={uAge:{value:0},uOpacity:{value:.2}},Z=new Ie(m,new Ht({uniforms:oe,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:vg,transparent:!0,depthWrite:!1,fog:!1}));return Z.visible=!1,Z.frustumCulled=!1,e.add(Z),{mesh:Z,u:oe,t0:-1e9,life:1.3,p:new J,size:.4}}),v=160,p=new at,w=new Float32Array(v*12),b=[];for(let oe=0;oe<v;oe++){w.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],oe*12);let Z=oe*4;b.push(Z,Z+1,Z+2,Z,Z+2,Z+3)}p.setAttribute("position",new He(w,3)),p.setIndex(b),p.userData.dynamic=!0;let g=new He(new Float32Array(v*12),3),E=new He(new Float32Array(v*12),3),B=new He(new Float32Array(v*4).fill(-1e9),1),r=new He(new Float32Array(v*4),1);p.setAttribute("aP0",g),p.setAttribute("aV0",E),p.setAttribute("aT0",B),p.setAttribute("aSize",r);let x={uT:{value:0},uPx:{value:.001},uSea:{value:Jn}},y=new Ie(p,new Ht({uniforms:x,vertexShader:pg,fragmentShader:gg,transparent:!0,depthWrite:!1,side:lt,fog:!1}));y.frustumCulled=!1,y.visible=!1,e.add(y);let I=0,S=-1;function Q(oe,Z,$,me=a){let he=I;I=(I+1)%v;for(let ue=he*4;ue<he*4+4;ue++)g.setXYZ(ue,oe.x,oe.y,oe.z),E.setXYZ(ue,Z.x,Z.y,Z.z),B.setX(ue,me),r.setX(ue,$);g.needsUpdate=E.needsUpdate=B.needsUpdate=r.needsUpdate=!0,S=Math.max(S,me+1.7)}let T=null,M=0,k=[-1e9,-1e9,-1e9,-1e9];function C(oe){T=oe}let R=oe=>oe.reduce((Z,$)=>a-$.t0>$.life?$:a-Z.t0>a-$.t0?Z:$,oe[0]),_=new J,L=new J;function F(oe,Z,$,me,he=0){let ue=$?1+.6*he:.45,ge=$?.8:.4,le=R(A);le.t0=a,le.life=ge,le.mesh.position.set(oe,Jn-.01,Z),le.mesh.visible=!0,le.u.uR0.value=$?.08:.04,le.u.uR1.value=$?.15*ue:.08,le.u.uH.value=$?o(.4,.52)*ue:o(.22,.3),le.u.uSeed.value=n(),le.u.uC.value.set(oe,Jn,Z);let Me=R(l);Me.t0=a,Me.life=$?3.2:2,Me.r=$?.55*ue:.3,Me.mesh.position.set(oe,Jn+.004,Z),Me.mesh.visible=!0,Me.u.uSeed.value=n(),Me.u.uC.value.set(oe,Jn,Z);let De=Math.round($?o(22,34)*Math.min(ue,1.4):o(8,12)),ke=le.u.uR1.value;for(let se=0;se<De;se++){let pe=o(0,Math.PI*2),re=o(55,80)*Math.PI/180,ie=$?o(1.5,3):o(1.1,2.2);_.set(oe+Math.cos(pe)*ke*.8,Jn+o(.02,.12),Z+Math.sin(pe)*ke*.8),L.set(Math.cos(pe)*Math.cos(re)*ie+me.x*.15,Math.sin(re)*ie,Math.sin(pe)*Math.cos(re)*ie+me.z*.15),Q(_,L,o(.015,.03),a+($?.06:0)+o(0,.05))}if($)for(let se=0;se<3;se++){let pe=R(h);pe.t0=a+.05*se,pe.life=o(1,1.5),pe.size=o(.35,.6)*ue,pe.p.set(oe+o(-.15,.15),Jn+o(.1,.25),Z+o(-.15,.15)),pe.u.uOpacity.value=o(.05,.1)}if(T){let se=M;M=(M+1)%4,T[se].set(oe,Z,0,$?1:.6),k[se]=a}}let z=new eo,D=new eo,U=new tt,G=new J(0,1,0),H=new J(0,0,1),P=new J,N=new J,W=new J;function q(oe,Z,$=o(0,Math.PI*2)){let me=f&&s.find(Ce=>!Ce.leap);if(!me)return!1;let he=o(.5,.66),ue=o(.4,.75),ge=.55*he,le=ue+ge,Me=Math.sqrt(2*le/Wa),De=2*Me,ke=Wa*Me,se=o(1.7,2.6),pe=se/De,re=(ke-Math.sqrt(ke*ke-2*Wa*ge))/Wa,ie=n()<.55?o(.6,1):o(0,.3);return me.leap={t0:a,L:he,dur:De,vy:ke,vh:pe,dir:new J(Math.cos($),0,Math.sin($)),x0:oe,z0:Z,depth:ge,tOut:re,tIn:De-re,roll:(n()<.5?-1:1)*(.15+.75*ie),slap:ie,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},me.mesh.scale.setScalar(he),me.mesh.visible=!0,!0}let V=[];function O(oe){if(!f)return!1;let Z=a,$=o(0,Math.PI*2),me=null;for(let he of oe){let ue=he===me;me=he,ue||($=o(0,Math.PI*2)),V.push({at:Z,x:he.x+(ue?o(-1.6,1.6):0),z:he.z+(ue?o(-1.6,1.6):0),a:$+o(-.5,.5)}),Z+=ue?o(.25,1.1):o(.4,2.2)}return!0}function Y(oe,Z,$){return $.set(oe.x0+oe.dir.x*oe.vh*Z,Jn-oe.depth+oe.vy*Z-.5*Wa*Z*Z,oe.z0+oe.dir.z*oe.vh*Z)}function te(oe,Z){let $=oe.leap,me=a-$.t0,he=oe.u;if(me>$.dur+.25){oe.leap=null,oe.mesh.visible=!1;return}Y($,me,oe.mesh.position);let ue=Math.max(0,me-.05);N.set($.dir.x*$.vh,$.vy-Wa*ue,$.dir.z*$.vh),U.lookAt(N,P,G),z.setFromRotationMatrix(U);let ge=Math.min(1,Math.max(0,(me-$.tOut)/Math.max($.tIn-$.tOut,.01)));z.multiply(D.setFromAxisAngle(H,$.roll*(ge*ge*(3-2*ge)))),oe.mesh.quaternion.copy(z);let le=me-$.tOut,Me=me<$.tOut?1:Math.exp(-Math.max(0,le)/.12);$.phase+=Z*(me<$.tOut?8:5)*6.2832,he.uPhase.value=$.phase,he.uAmp.value=.1*Me+.012,he.uFlex.value=$.kick*.5*(.15*ee(.55,.95,ge)-.1*Math.exp(-Math.max(0,le)/.1)*(me>$.tOut?1:0)),le>0&&le<.22&&n()<Math.min(1,Z*50)&&(oe.mesh.localToWorld(W.set(0,0,-.42)),Q(W,N.clone().multiplyScalar(.5).add(L.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),$.crossed===0&&me>=$.tOut&&($.crossed=1,Y($,$.tOut,_),F(_.x,_.z,!1,N)),$.crossed===1&&me>=$.tIn&&($.crossed=2,Y($,$.tIn,_),F(_.x,_.z,!0,N,$.slap))}function ee(oe,Z,$){let me=Math.min(1,Math.max(0,($-oe)/(Z-oe)));return me*me*(3-2*me)}function ae(oe){a+=oe;for(let Z=V.length-1;Z>=0;Z--)if(a>=V[Z].at){let $=V.splice(Z,1)[0];q($.x,$.z,$.a)}for(let Z of s)Z.leap&&te(Z,oe);for(let Z of A){let $=(a-Z.t0)/Z.life;Z.mesh.visible=$>=0&&$<=1,Z.mesh.visible&&(Z.u.uAge.value=$)}for(let Z of l){let $=(a-Z.t0)/Z.life;Z.mesh.visible=$>=0&&$<=1,Z.mesh.visible&&(Z.u.uAge.value=$,Z.mesh.scale.setScalar(2*Z.r*(.45+.55*(1-Math.pow(1-Math.min(1,$*3),2)))))}for(let Z of h){let $=(a-Z.t0)/Z.life;Z.mesh.visible=$>=0&&$<=1,Z.mesh.visible&&(Z.u.uAge.value=$,Z.mesh.position.copy(Z.p).y+=.12*$*Z.life,Z.mesh.quaternion.copy(t.quaternion),Z.mesh.scale.setScalar(Z.size*(.7+.6*$)))}if(y.visible=a<S,x.uT.value=a,y.visible&&(x.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),T)for(let Z=0;Z<4;Z++){let $=a-k[Z];$>4.5?T[Z].w=0:T[Z].z=$}}return{fish:i,fishes:s.map(oe=>oe.mesh),setModel:d,setRipples:C,start:q,school:O,update:ae,splash:F,parts:{crowns:A,foams:l,mists:h,drops:y},get active(){return V.length>0||s.some(oe=>oe.leap)},get ready(){return f}}}var{sin:Oa,cos:zs,PI:qa,min:Xr,max:$r,hypot:wg,abs:L1}=Math,Ul=2*qa,Eg=(e,t,n)=>e+(t-e)*n;var Co=6,Va=7,z1=[.9,1.02,1.08,1.04,.92,.66],bg=.088,_1={full:[0,3,1,4,0,2,5,Co,Co,Co,Co,Co,Va,Va],light:[0,3,1,4,2,Co,Co,Co,Va,Va]},Bg=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],Ig=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],Cg=(e,t)=>{let n=e.length-1,o=Xr(n-1e-6,$r(0,t*n)),a=Math.floor(o),s=o-a,i=f=>e[$r(0,Xr(n,f))];return[0,1].map(f=>{let d=i(a-1)[f],u=i(a)[f],A=i(a+1)[f],c=i(a+2)[f];return .5*(2*u+(A-d)*s+(2*d-5*u+4*A-c)*s*s+(3*u-d-3*A+c)*s*s*s)})};function Sg(e,t,n){let o=Cg(t?Ig:Bg,n),a=(f,d)=>$r(0,1-L1(n-f)/d),s=$r(0,Xr(1,(o[0]-.35)/.3)),i=1;return e===1&&(i+=t?.13*a(.5,.09):.1*a(.34,.07)-.05*a(.46,.12)),e>=2&&e<=4&&(i+=s*(t?.022*zs(n*Ul*11)+(e===2?0:.1*a(.5,.06)):.016*zs(n*Ul*14)+.055*a(.41,.05)-.045*a(.56,.1))),e===5&&(i-=t?.05:.03*a(.4,.2)),[o[0]*i,o[1]*i]}function Mg(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(i,f,d,u,A)=>(i.pos.push(...f),i.nor.push(...d),i.part.push(...u),i.ink.push(...A),i.pos.length/3-1);e.forEach((i,f)=>{let d=f*7%10/10,u=(c,l)=>c.forEach(([m,h,v,p,w],b)=>{let g=c[$r(0,b-1)],E=c[Xr(c.length-1,b+1)],B=-(E[1]-g[1])/(L1(E[0]-g[0])+1e-6);for(let r=0;r<l;r++){let x=r/l*Ul,y=wg(1,B),I=o(t,[h*zs(x),p+v*Oa(x),m],[zs(x)/y,Oa(x)/y,B/y],[f,0,d,i],w);if(b){let S=I-l,Q=I-r+(r+1)%l;t.index.push(S,Q-l,I,Q-l,Q,I)}}}),A=(c,l,m)=>c.forEach((h,v)=>{let p=o(t,[h[0]-l,h[1],h[2]],[0,1,0],[f,0,d,i],m);o(t,[h[0]+l,h[1]+l,h[2]],[0,1,0],[f,0,d,i],m),v&&t.index.push(p-2,p-1,p,p-1,p+1,p)});if(i<6){let c=bg*z1[i],l=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][i],m=l.map(v=>v*.42),h=z1[i];u([[-.03,3e-4,3e-4,0,m],[-.0285,.0026,.0024,0,m],[-.024,.0033,.003,0,m],[-.0205,.0024,.0024,0,m],[-.016,.0044,.0044,4e-4,l],[-.008,.0054,.0052,6e-4,l],[-.001,.004,.004,0,l],[.004,.0032,.0031,0,m],[.014,.0036,.0034,-4e-4,m],[.026,.0026,.0025,-.0012,m],[.035,4e-4,4e-4,-.002,m]].map(([v,p,w,b,g])=>[v*h,p*h,w*h,b*h,g]),8);for(let v of[-1,1]){A([[v*.0014,.002,-.0275],[v*.007,.006,-.0385],[v*.012,.0085,-.048]].map(p=>p.map(w=>w*h)),42e-5*h,[.1,.075,.055]),A([[v*.0118,.0084,-.0476],[v*.013,.009,-.05]].map(p=>p.map(w=>w*h)),.0011*h,[.16,.1,.05]);for(let p of[-.016,-.009,-.003])A([[v*.003,-.003,p],[v*.009,-.004,p-.003],[v*.012,-.013,p-.001]].map(w=>w.map(b=>b*h)),4e-4*h,[.08,.06,.045])}for(let v of[-1,1])for(let p of[1,0]){let b=[.34,.72,1],g=p?5e-4:-.0085,E=o(t,[v*.0028*h,.0016,g*h],[0,1,0],[f,v*(1+p),0,i],[0,0,0]),B=b.map(r=>Array.from({length:27},(x,y)=>{let[I,S]=Sg(i,p,y/26).map(T=>T*r),Q=.055*Oa(Xr(1,I)*qa)+(p?0:.01);return o(t,[v*(.0028*h+I*c),.0016+Q*c,g*h-S*c],[-v*.16*zs(Xr(1,I)*qa),1,0],[f,v*(1+p),r,i],[I,S,y/26])}));for(let r=0;r<26;r++){t.index.push(E,B[0][r],B[0][r+1]);for(let x of[0,1])t.index.push(B[x][r],B[x+1][r],B[x][r+1],B[x][r+1],B[x+1][r],B[x+1][r+1])}}}else if(i===Co){let c=[.016,.014,.013],l=[.62,.37,.03],m=[.72,.68,.58];u([[-.018,3e-4,3e-4,-.001,c],[-.0172,.0034,.0032,-.001,c],[-.0135,.0043,.0042,-6e-4,c],[-.0112,.004,.004,0,l],[-.0085,.0068,.0066,8e-4,l],[-.0062,.0077,.0075,.001,c],[-.001,.0076,.0074,8e-4,c],[.0015,.0066,.0064,4e-4,l],[.004,.008,.0076,2e-4,l],[.0058,.0085,.0081,0,c],[.011,.0084,.0079,-8e-4,c],[.0128,.0078,.0074,-.0012,m],[.0168,.0052,.005,-.0024,m],[.019,4e-4,4e-4,-.0032,m]],10);for(let h of[-1,1]){A([[h*.0012,.0016,-.0168],[h*.0036,.0052,-.0205],[h*.0052,.0034,-.0238]],45e-5,c),[-.008,-.004,.001].forEach((v,p)=>A([[h*.0045,-.004,v],[h*.0085,-.0075,v+.001+.002*p],[h*.0075,-.0125,v+.003+.003*p]],p===2?.0013:7e-4,p===2?[.42,.22,.02]:c));for(let v of[0,1])a(f,h,v,v?.0125:.0185,v?.0052:.0068,[h*.0052,.0062,v?-.001:-.004],i,.28)}}else{let c=[.1,.3,.06],l=[.02,.2,.52],m=[.012,.022,.03],h=[.03,.16,.12],v=[[-.033,4e-4,4e-4,0,h],[-.032,.0048,.0036,0,h],[-.0285,.0062,.0046,0,h],[-.025,.005,.004,0,h],[-.0238,.0022,.0022,0,m],[-.0215,.0046,.0048,2e-4,c],[-.014,.0062,.0068,8e-4,c],[-.007,.0052,.0056,4e-4,c],[-.003,.0034,.0034,0,m]];for(let p=0;p<=18;p++){let w=p/18;v.push([w*.078,Eg(.0032,.0021,w**.6)*(1+.22*$r(0,w-.8)*5),.0024,-.0016*Oa(w*qa*.9)-.004*w*w,p%2?l:p%4?[.016,.11,.3]:m])}v.push([.08,3e-4,3e-4,-.004,m]),u(v,8);for(let p of[-1,1]){A([[p*.001,-.004,.078],[p*.0026,-.0042,.0865]],9e-4,m);for(let w of[0,1])a(f,p,w,.064,w?.0185:.015,[p*.003,.0062,w?-.005:-.015],i,w?-.1:.1)}}});function a(i,f,d,u,A,c,l,m){let h=l===Co?7:12,v=-1;for(let p=0;p<=h;p++){let w=p/h,b=A*(l===Co?Oa(qa*(.08+.88*w))**.7:Xr(1,.22+3.2*w)**.7*(1-$r(0,(w-.72)/.28)**2.2)**.5*(d?1-.25*w:.78+.22*w)),g=-m*u*w,E=[.38,-.62].map(B=>o(n,[c[0]+f*w*u,c[1]+.04*u*Oa(w*qa),c[2]+g-B*b],[0,1,0],[i,f*(1+d),w,l],[w*u,B*b,B>0?0:1]));v>=0&&n.index.push(v,v+1,E[0],v+1,E[1],E[0]),v=E[0]}}let s=i=>{let f=new at;for(let[d,u,A]of[["position",3,i.pos],["normal",3,i.nor],["part",4,i.part],["ink",3,i.ink]])f.setAttribute(d,new _e(A,u));return f.setIndex(i.index),f.boundingSphere=new Ot(new J,1e4),f};return{solid:s(t),clear:s(n)}}var Qg=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,F1=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,Rg=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,kg=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${F1}
${Rg}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),Tg=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${F1}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function H1({scene:e,phone:t=!1}){let n=t?_1.light:_1.full,o=n.length,a=Array.from({length:o},()=>new vt),s=Array.from({length:o},()=>new vt),i={value:0},{solid:f,clear:d}=Mg(n),u={flyAt:{value:a},flyHow:{value:s},flyClock:i},A=(v,p,w)=>{let b=new Ie(v,new Ht({uniforms:u,vertexShader:Qg(o),fragmentShader:p,side:lt,fog:!1,...w}));return b.frustumCulled=!1,b.visible=!1,b.matrixAutoUpdate=!1,e.add(b),b},c=A(f,kg,{}),l=A(d,Tg,{transparent:!0,depthWrite:!1});c.name="insects",l.name="insect_wings",l.renderOrder=3;let m=v=>n.flatMap((p,w)=>(v==="butterfly"?p<6:p===v)?[w]:[]);function h(v,p,w,b,g,E,B,r,x=1){a[v].set(p,w,b,g),s[v].set(E,B,r,x)}return{mesh:c,wings:l,roll:n,of:m,pose:h,at:a,how:s,clock:i,held:!1,away:v=>{s[v].w=0},show(){c.visible=s.some(v=>v.w>0),l.visible=n.some((v,p)=>v>=Co&&s[p].w>0)}}}var Dg=e=>Math.min(1,Math.max(0,e));function jo(e){let t=Dg(e);return t*t*(3-2*t)}function N1(e,t,n,o,a=.02){let s=n-a;if(!e||s<-.05||s>.055)return n;let i=(t-e.x0)/e.cw-.5,f=(o-e.z0)/e.ch-.5,d=Math.floor(i),u=Math.floor(f),A=e.N;if(d<2||d>=A-3||u<2||u>=A-3)return n;let c=i-d,l=f-u,m=0;for(let v=0,p=d-2+A*(u-2);v<6;v++,p+=A){let w=v===0?1-l:v===1?4-3*l:v===2?6-2*l:v===3?4+2*l:v===4?1+3*l:l,b=e.h;m+=w*((1-c)*b[p]+(4-3*c)*b[p+1]+(6-2*c)*b[p+2]+(4+2*c)*b[p+3]+(1+3*c)*b[p+4]+c*b[p+5])}let h=m/256-n;return n+Math.max(-.011,Math.min(.011,h))*jo((.054-s)/.035)*jo((s+.05)/.031)*jo((.036-Math.abs(h))/.02)}function $i(e,t){let n=Math.sqrt(Math.min((e-10.75)**2+(t-15.08)**2,(e+8.9)**2+(t+18.1)**2)),o=.57*Math.sin(.63*e+.42*t)+.43*Math.sin(1.37*t-.89*e+1.6);return 1-jo((n-1.16)/1.81)*(1-.68*jo((o-.22)/.69))}function P1(e,t){let n=jo((t-13.55)/1.67),o=10.6-.29*jo((t-11.45)/2.75)+.06*n;return Math.abs(e-o)-(.27+.13*n)}function G1(e,t){return Math.max(11.85-t,t-15.66,P1(e,t))}function zg(e,t){let n=e<10.45?1.7:4.4,o=jo((t-12.2)/.9);return P1(e,t)+o*(.085*Math.sin(2.7*t+n)+.045*Math.sin(6.1*t+2.3*n))-.4*jo((t-14.05)/1.05)}function U1(e,t){return jo((t-11.65)/1.3)*jo((15.7-t)/.45)*(1-jo(zg(e,t)/.31))}function W1(e){return .02+.0027*Math.sin(.89*e)+.00125*Math.sin(1.53*e+.52)+55e-5*Math.sin(.49*e+2.2)}var gt={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},Wl=`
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
`,Ol=Wl+`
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
`,O1=`
${Ol}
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
`;var{sin:Lo,cos:Ir,PI:Vl,min:_g,max:Lg,abs:Kl,hypot:q1,sqrt:K1}=Math,Ka=2*Vl,Fg=(e,t,n)=>e+(t-e)*n,Zi=[36,52],Qn=.02,Yl=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],Hg=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],Ng=(e,t)=>{let n=e-gt.centre[0],o=t-gt.centre[1];return Kl(n*gt.axis[0]+o*gt.axis[1])<5.5&&Kl(o*gt.axis[0]-n*gt.axis[1])<2.4},V1=[-.72,-.17];function Y1(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let a of Yl){let s=[];for(let i=0;i<9e3&&s.length<a.pads;i++){let f=n()*Ka,d=a.r*K1(n()),u=a.at[0]+Ir(f)*d*1.25,A=a.at[1]+Lo(f)*d,c=n()*Ka,l=n(),m=e(u,A);if(m==null||m<V1[0]||m>V1[1]||Hg.some(([v,p,w])=>q1(u-v,A-p)<w)||Ng(u,A))continue;let h=.085+.085*l**1.3;s.some(v=>q1(v[0]-u,v[2]-A)<.98*(v[3]+h))||s.push([u,m,A,h,c,l])}o.push(...s)}return{pads:o}}function j1(e,{level:t,time:n},o=!1){let a=Y1(e).pads,s=[],i=[],f=[],d=[],u=o?16:22,A=(v,p,w)=>(s.push(...v),i.push(p[0],p[1]),f.push(...w),s.length/3-1);for(let[v,,p,w,b,g]of a){let E=g>.82?.02:.004,B=[0,.5,.86,1],r=s.length/3;B.forEach((x,y)=>{for(let I=0;I<=u;I++){let S=b+.2+(Ka-.4)*I/u,Q=1+.03*Lo(S*5+g*30)+.02*Lo(S*9),T=w*x*(y?Q:0),M=y?1:0;A([v+Ir(S)*T*M,Qn+.007+E*x**4*(1+.5*Lo(S*3+g*9))+.0025*x*x*Lo(S*4+g*20),p+Lo(S)*T*M],[v,p],[g*.9,(S-b)/Ka,x])}});for(let x=0;x<B.length-1;x++)for(let y=0;y<u;y++){let I=r+x*(u+1)+y;x&&d.push(I,I+1,I+u+1),d.push(I+1,I+u+2,I+u+1)}}let c=a.filter((v,p)=>p%4===1&&v[5]<.8);c.forEach(([v,,p,w,b,g],E)=>{let B=b+3,r=v+Ir(B)*w*1.05,x=p+Lo(B)*w*1.05,y=.07+.02*(g*7.3%1),I=E%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([Q,T,M,k,C],R)=>{for(let _=0;_<Q;_++){let L=b+(_+R*.37)/Q*Ka,F=y*T,z=Fg(1.35,M,I),D=Ir(L),U=Lo(L),G=s.length/3;for(let H=0;H<=3;H++)for(let P=-1;P<=1;P++){let N=H/3,W=k/.024*.3*y*Lo(Vl*_g(1,.12+N*.8))**.8*(H===3?.1:1)*P,q=F*Lo(z)*N+F*.22*N*N-F*.16*(1-Kl(P))*Lo(Vl*N);A([r+D*(F*Ir(z)*N+.006)-U*W,Qn+.012+.004*R+q,x+U*(F*Ir(z)*N+.006)+D*W],[v,p],[C+g*.9,P,N])}for(let H=0;H<3;H++)for(let P=0;P<2;P++){let N=G+H*3+P;d.push(N,N+1,N+3,N+1,N+4,N+3)}}}),I===1)for(let Q=0;Q<14;Q++){let T=Q*2.4,M=.004+.016*K1(Q/14),k=Ir(T),C=Lo(T),R=Qn+.03+.014*(1-Q/20),_=s.length/3;A([r+k*M*.5-C*.002,Qn+.018,x+C*M*.5+k*.002],[v,p],[3,0,0]),A([r+k*M*.5+C*.002,Qn+.018,x+C*M*.5-k*.002],[v,p],[3,0,0]),A([r+k*M*1.3,R,x+C*M*1.3],[v,p],[3,0,1]),d.push(_,_+1,_+2)}});let l=new at;l.setAttribute("position",new _e(s,3)),l.setAttribute("floats",new _e(i,2)),l.setAttribute("made",new _e(f,3)),l.setIndex(d),l.computeVertexNormals();{let v=l.attributes.normal;for(let p=0;p<v.count;p++)v.getY(p)<0&&v.setXYZ(p,-v.getX(p),-v.getY(p),-v.getZ(p))}let m=new it({side:lt});m.name="water_lilies",m.customProgramCacheKey=()=>"water-lilies",m.onBeforeCompile=v=>{Object.assign(v.uniforms,{lilyLevel:t,lilyTime:n}),v.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+v.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${Qn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(Qn-.05).toFixed(3)}, floats.y), smoothstep(${Zi[0].toFixed(1)}, ${Zi[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),v.fragmentShader=`varying vec3 vLily;
`+v.fragmentShader.replace("#include <color_fragment>",Pg)};let h=new Ie(l,m);return h.name="water_lilies",h.userData.pads=a.length,h.userData.flowers=c.length,l.computeBoundingSphere(),h}var ql={toward:[-.866,-.5],run:1.02};function J1(e,{level:t},n=!1){let o=n?9:14,a=[],s=[],i=[];for(let[A,,c,l,m]of Y1(e).pads){let h=Lg(.03,Qn-e(A,c)),v=h*ql.run;for(let[p,w,b,g,E,B]of[[-.012,-.008,1.02,1.2,0,.34],[ql.toward[0]*v,ql.toward[1]*v,.84,1.1+.35*h,h/1.33,.52*Math.exp(-h*.9)]]){let r=a.length/3,x=A+p,y=c+w,I=(S,Q,T)=>{a.push(x+Ir(Q)*l*S,Qn+.0035,y+Lo(Q)*l*S),s.push(E,T)};I(0,0,B);for(let[S,Q]of[[b*.82,B],[b*g,0]])for(let T=0;T<o;T++)I(S,m+T/o*Ka,Q);for(let S=0;S<o;S++){let Q=r+1+S,T=r+1+(S+1)%o;i.push(r,T,Q,Q,T,Q+o,T,T+o,Q+o)}}}let f=new at;f.setAttribute("position",new _e(a,3)),f.setAttribute("shade",new _e(s,2)),f.setIndex(i),f.computeBoundingSphere();let d=new Ht({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:lt,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${Qn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Zi[0]*.7).toFixed(1)}, ${Zi[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),u=new Ie(f,d);return u.name="lily_shade",u.renderOrder=2,u}var Pg=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var Xn=.02,jl=new J(14,0,0),Ya={c:new J(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function X1(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var ja=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function ec(e,t={},{side:n=lt,blending:o=Uf}={}){return new Ht({uniforms:{uColor:{value:new ft},uColor2:{value:new ft},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function $1({scene:e,camera:t,groundY:n,still:o=!1,lightTier:a=!1,seed:s=Math.random()*1e9|0}){let i=X1(s),f=(j,X)=>j+(X-j)*i(),d=0,u=new J,A=new J;function c(j,X,ce=.7){t.getWorldDirection(u),u.y=0,u.lengthSq()<1e-6&&u.set(0,0,-1),u.normalize();let we=Math.atan2(u.x,u.z)+(i()-.5)*ce,Ee=f(j,X);return new J(t.position.x+Math.sin(we)*Ee,0,t.position.z+Math.cos(we)*Ee)}let l=H1({scene:e,phone:a}),m=l.of("butterfly").map(j=>({id:j,ph:i()*10,pos:new J,vel:new J,goal:null,rest:0,h:.85,yaw:i()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),h=[],v={x0:-14,x1:38,z0:-20,z1:18},p=()=>!1;function w(j,X,ce){for(let we=0;we<30;we++){let Ee=j?new J(j.x+f(-ce,ce),0,j.z+f(-ce,ce)):new J(f(v.x0,v.x1),0,f(v.z0,v.z1));if(!(j&&Math.hypot(Ee.x-j.x,Ee.z-j.z)<X)&&n(Ee.x,Ee.z)>.25&&!p(Ee.x,Ee.z))return Ee}return null}let b=!1,g=!1,E=f(15,35);function B(j){let X=m[0],ce=j?new J(j.x,0,j.z):w(c(5,8,.3),0,1.5);return ce?(X.pos.set(ce.x,n(ce.x,ce.z)+X.h,ce.z),X.goal=w(ce,1,3),g=!0,!0):!1}let r=(j,X)=>(j[0]-X[0])**2+(j[1]-X[1])**2+(j[2]-X[2])**2;function x(j,X){let ce=h.filter(we=>we[3]>1&&!m.some(Ee=>Ee!==j&&Ee.perch&&r(Ee.perch,we)<.06));return ce.length?(j.perch=X||ce[Math.floor(i()*ce.length)],j.sat=0,j.stay=f(9,26),!0):!1}function y(j,X,ce,we){let Ee=j.perch,Le=A.set(Ee[0]-j.pos.x,0,Ee[2]-j.pos.z),Ze=Le.length(),Tt=Ee[1]+.012;if(j.sat){j.sat+=X,j.pos.lerp(A.set(Ee[0],Tt,Ee[2]),Math.min(1,X*5));let Mt=.16+1.3*ja(-.1,.75,Math.sin(ce*.55)+.35*Math.sin(ce*1.9));j.open+=(Mt-j.open)*Math.min(1,X*3.2),(j.sat>j.stay||t.position.distanceToSquared(j.pos)<.12)&&(j.perch=null,j.rest=0,j.goal=w(j.pos,2,6)||w()||j.goal,j.vel.set(0,0,.6))}else{let Mt=Math.min(1.1,.25+Ze*.9),bo=Math.atan2(Le.z,Le.x)+Math.min(1,Ze)*(.8*Math.sin(ce*.9)+.5*Math.sin(ce*2.3));j.vel.lerp(A.set(Math.cos(bo)*Mt,0,Math.sin(bo)*Mt),Math.min(1,X*4)),Ze<.25?(j.pos.x+=(Ee[0]-j.pos.x)*Math.min(1,X*3.5),j.pos.z+=(Ee[2]-j.pos.z)*Math.min(1,X*3.5)):j.pos.addScaledVector(j.vel,X);let Dt=Tt+Math.min(.7,Ze*.6)+.06*Math.sin(ce*3.1)*Math.min(1,Ze);j.pos.y+=(Dt-j.pos.y)*Math.min(1,X*3),j.vel.lengthSq()>1e-4&&Ze>.12&&(j.yaw=Math.atan2(-j.vel.x,-j.vel.z)),j.open=.22+1.02*(.5+.5*Math.sin(ce*24)),Ze<.02&&Math.abs(Tt-j.pos.y)<.02&&(j.sat=.001)}l.pose(j.id,j.pos.x,j.pos.y,j.pos.z,j.yaw,.03*Math.sin(ce*1.3),j.sat?.22:.1,j.open,we)}let I=l.of(Co).map(j=>({id:j,from:null,to:null,t0:0,fly:1,hold:1,ph:i()*9,yaw:0}));function S(j){let X=j.to||h[Math.floor(i()*h.length)],ce=null;for(let we=0;we<14;we++){let Ee=h[Math.floor(i()*h.length)],Le=r(Ee,X);Le>.004&&!I.some(Ze=>Ze.to===Ee)&&(!ce||Le<r(ce,X)&&i()<.85)&&(ce=Ee)}j.from=X,j.to=ce||X,j.t0=d,j.fly=.7+Math.sqrt(r(j.from,j.to))/.85,j.hold=f(1.2,5)}function Q(){if(!h.length||o&&!T){I.forEach(j=>l.away(j.id));return}for(let j of I){(!j.to||d-j.t0>j.fly+j.hold)&&S(j);let X=Math.min(1,(d-j.t0)/j.fly),ce=ja(0,1,X),we=Math.sin(X*Math.PI),Ee=d*1.7+j.ph,Le=[0,1,2].map(Mt=>j.to[Mt]-j.from[Mt]),Ze=X>=1,Tt=Ze?.9*Math.sin(Ee*.8):0;if(X<.85&&Le[0]*Le[0]+Le[2]*Le[2]>1e-4){let Mt=Math.atan2(-Le[0],-Le[2]);j.yaw+=Math.atan2(Math.sin(Mt-j.yaw),Math.cos(Mt-j.yaw))*.12}l.pose(j.id,j.from[0]+Le[0]*ce+.05*we*Math.sin(Ee*3.1),j.from[1]+Le[1]*ce+.012+we*(.07+.05*Math.sin(Ee*2.3)),j.from[2]+Le[2]*ce+.05*we*Math.cos(Ee*2.7),j.yaw+Tt,.1*we*Math.sin(Ee*3.1),Ze?.35+.08*Math.sin(Ee*4):-.12,Ze?0:1)}}let T=!1;function M(j){if(b||(b=!0,m.forEach(X=>{let ce=w();ce&&(X.pos.set(ce.x,n(ce.x,ce.z)+.85,ce.z),X.goal=w(ce,2,8))})),o&&!g){m.forEach(X=>l.away(X.id));return}if(!o&&d>=E){let X=m[Math.floor(i()*m.length)],ce=w(c(4,9,.5),0,1.5);ce&&(X.goal=ce),E=d+f(30,70)}m.forEach((X,ce)=>{if(!X.goal)return;let we=d+X.ph,Ee=!o||X===m[0]||X.stay>1e5?1:0;if(X.perch){y(X,j,we,Ee);return}let Le=A.set(X.goal.x-X.pos.x,0,X.goal.z-X.pos.z),Ze=Le.length();if(Ze<.6&&(X.rest+=j,X.rest>f(.5,3))){if(h.length&&i()<.3&&x(X))return;X.goal=i()<.75?w(X.pos,2,7)||X.goal:w()||X.goal,X.rest=0}let Tt=Math.atan2(Le.z,Le.x)+1.1*Math.sin(we*.9)+.6*Math.sin(we*2.3+ce),Mt=(Ze<.6?.35:1.1)*(.75+.35*Math.sin(we*3.1));if(X.vel.lerp(new J(Math.cos(Tt)*Mt,0,Math.sin(Tt)*Mt),Math.min(1,j*3)),p(X.pos.x,X.pos.z)){let Yt=w();Yt&&(X.pos.set(Yt.x,n(Yt.x,Yt.z)+X.h,Yt.z),X.goal=w(Yt,2,8)||Yt)}else p(X.pos.x+X.vel.x*j,X.pos.z+X.vel.z*j)?(X.vel.multiplyScalar(-.6),X.goal=w(X.pos,2,7)||w()||X.goal):X.pos.addScaledVector(X.vel,j);p(X.goal.x,X.goal.z)&&(X.goal=w(X.pos,2,7)||w()||X.goal);let bo=Math.sin(we*24)*(Math.sin(we*.7+ce)>-.55?1:.12),Dt=n(X.pos.x,X.pos.z);!(Dt>.1)&&X.goal&&(X.goal=w(X.pos,0,4)||w()),X.pos.y+=(Math.max(Dt,.02)+X.h+.3*Math.sin(we*.8+ce)+.08*bo-X.pos.y)*Math.min(1,j*4),X.vel.lengthSq()>1e-6&&(X.yaw=Math.atan2(-X.vel.x,-X.vel.z)),X.open=.22+1.02*(.5+.5*bo),l.pose(X.id,X.pos.x,X.pos.y,X.pos.z,X.yaw,.15*Math.sin(we*1.7),.12,X.open,Ee)})}let k=l.of(Va).map(j=>({id:j,pos:new J,yaw:0,from:new J,to:new J,t0:0,hold:0})),C=null,R=f(8,18);function _(){t.getWorldDirection(u);let j=Yl.filter(({at:[X,ce]})=>{let we=X-t.position.x,Ee=ce-t.position.z,Le=Math.hypot(we,Ee);return Le>2&&Le<24&&(we*u.x+Ee*u.z)/Le>.3});if(j.length){let{at:[X,ce]}=j[Math.floor(i()*j.length)];return new J(X,Xn,ce)}for(let X=0;X<24;X++){let ce=c(3,16,1.1),we=n(ce.x,ce.z);if(we>-.25&&we<.18)return ce.y=Math.max(we,Xn),ce}return null}function L(j){let X=j||_();if(!X)return!1;let ce=i()<.6?1:2;return C={t0:d,dur:f(26,48),c:X,n:ce},k.forEach((we,Ee)=>{we.from.set(X.x+f(-1,1),X.y+f(.9,1.4),X.z+f(-1,1)),we.to.copy(we.from),we.t0=d,we.hold=f(.6,2),we.pos.copy(we.from),Ee>=ce&&l.away(we.id)}),!0}function F(){if(!C){!o&&d>=R&&!L()&&(R=d+10);return}let j=d-C.t0;if(j>C.dur){C=null,k.forEach(X=>l.away(X.id)),R=d+f(14,40);return}k.forEach((X,ce)=>{if(ce>=C.n)return;let we=(d-X.t0)/.45;if(we>=1&&d-X.t0>.45+X.hold){X.from.copy(X.pos);let Tt=C.c;X.to.set(Tt.x+f(-2.2,2.2),0,Tt.z+f(-2.2,2.2)),X.to.y=Math.max(n(X.to.x,X.to.z),Xn)+f(.85,1.5),j>C.dur-2&&(X.to.y+=6),X.t0=d,X.hold=f(.5,2.2)}let Ee=ja(0,1,Math.min(1,we));X.pos.lerpVectors(X.from,X.to,Ee),X.pos.y+=.02*Math.sin(d*7+ce);let Le=X.to.clone().sub(X.from);if(Le.lengthSq()>1e-6){let Tt=Math.atan2(-Le.x,-Le.z);X.yaw+=Math.atan2(Math.sin(Tt-X.yaw),Math.cos(Tt-X.yaw))*.2}let Ze=we>0&&we<1?Math.sin(we*Math.PI):0;l.pose(X.id,X.pos.x,X.pos.y,X.pos.z,X.yaw,.12*Math.sin(d*2.1+ce)*(1-Ze),-.3*Ze,1,Math.max(0,Math.min(1,j/.8,(C.dur-j)/.8)))})}let z=D1({scene:e,camera:t,rand:i}),D=f(4,7),U=new po,G=new tt,H=new J(10,Xn+.4,0),P=(j,X)=>{let ce=n(j,X);return ce===0||ce<-.2},N=[0,1,2,3,4,5,6,7].map(j=>[7*Math.cos(j*Math.PI/4),7*Math.sin(j*Math.PI/4)]),W=[10.75,15.08],q=j=>P(j.x,j.z)&&Math.hypot(j.x-W[0],j.z-W[1])>20&&N.every(([X,ce])=>n(j.x+X,j.z+ce)<.05),V=j=>[0,1,2,3,4,5,6,7].some(X=>{let ce=X*Math.PI/4;return[11,16,21].some(we=>n(j.x+Math.cos(ce)*we,j.z+Math.sin(ce)*we)>.05)});function O(){for(let j=0;j<80;j++){let X=new J(f(-40,62),Xn+.4,f(-38,48)),ce=X.distanceTo(t.position);if(U.containsPoint(X)&&ce>8&&ce<H.distanceTo(t.position)+4&&q(X)&&V(X))return X}for(let j=0;j<24;j++){let X=c(12,40,.8);if(q(X))return X}return null}function Y(j){t.updateMatrixWorld(),G.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),U.setFromProjectionMatrix(G);let X=j||O();if(!X)return!1;let ce=i()<.35?1:i()<.55?2:3,we=[X];for(let Ee=1;Ee<ce;Ee++)we.push(i()<.45?we[Ee-1]:O()||we[Ee-1]);return z.school(we)}let te=!1;function ee(j){if(te=j,j)for(let X of[...z.fishes,...Object.values(z.parts).flat().map(ce=>ce.mesh)])X&&(X.visible=!1)}function ae(j){te||(z.update(j),!z.active&&!o&&d>=D&&(D=d+(Y()?f(12,22):2)))}let oe=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,Z=Array.from({length:5},()=>{let j=ec(oe),X=new Ie(new Do(.13,.21),j);return X.visible=!1,e.add(X),{l:X,m:j,st:null}}),$=f(4,10);function me(j){let X=Z.find(Le=>!Le.st);if(!X)return;let ce=f(0,Math.PI*2),we=Ya.r*Math.sqrt(i()),Ee=j||new J(Ya.c.x+Math.cos(ce)*we,f(Ya.y0,Ya.y1),Ya.c.z+Math.sin(ce)*we);X.st={t0:d,p0:Ee.clone(),fall:f(.55,.85),sway:f(.25,.5),per:f(1.3,2.2),ph:f(0,6),spin:f(2,5),drift:new Fe(f(.15,.45),f(-.15,.15)),landed:-1},X.m.uniforms.uColor.value.set(i()<.6?"#7d9a3c":i()<.5?"#b7a640":"#a7863a"),X.l.visible=!0,X.l.position.copy(Ee)}function he(){!o&&d>=$&&(t.position.distanceTo(Ya.c)<70&&me(),$=d+f(6,16)),Z.forEach(j=>{let X=j.st;if(!X)return;let ce=d-X.t0;if(X.landed<0){let we=X.p0.y-X.fall*ce,Ee=X.p0.x+X.drift.x*ce+X.sway*Math.sin(ce*6.283/X.per+X.ph),Le=X.p0.z+X.drift.y*ce+X.sway*.6*Math.cos(ce*6.283/X.per+X.ph),Ze=n(Ee,Le)+.03;j.l.position.set(Ee,Math.max(we,Ze),Le),j.l.rotation.set(ce*X.spin,ce*X.spin*.7+X.ph,.9*Math.sin(ce*6.283/X.per+X.ph)),we<=Ze&&(X.landed=d,j.l.rotation.set(-Math.PI/2+f(-.3,.3),0,f(0,6)))}else{let we=(d-X.landed)/6;j.m.uniforms.uAlpha.value=1-ja(.5,1,we),we>1&&(j.st=null,j.l.visible=!1,j.m.uniforms.uAlpha.value=1)}})}let ue=1.45;function ge(){let j=[],X=[],ce=[],we=[],Ee=[],Le=rt=>new ft(rt),Ze=Le("#f3f4f2"),Tt=Le("#a4adb5"),Mt=Le("#e9bd3c"),bo=Le("#1c1c1c");function Dt(rt,Gt,Bo,Zt){return j.push(rt[0],rt[1],rt[2]),X.push(Gt.r,Gt.g,Gt.b),ce.push(Bo),we.push(Zt[0],Zt[1],Zt[2]),j.length/3-1}function io(rt,Gt,Bo,Zt,jt,pr,In=12,Fr=10,gl=0){let M2=j.length/3;for(let Hr=0;Hr<=Fr;Hr++){let Ma=Hr/Fr*Math.PI,Gn=Math.cos(Ma),Qa=Math.sin(Ma);for(let vl=0;vl<=In;vl++){let Hf=vl/In*Math.PI*2,xl=Qa*Math.cos(Hf),yl=Qa*Math.sin(Hf),Q2=typeof pr=="function"?pr(xl,yl,Gn):pr,Nf=1-gl*Math.max(0,-Gn);Dt([xl*Zt*Nf,Gt+yl*jt*Nf,rt+Gn*Bo],Q2,-9,[xl/Zt,yl/jt,Gn/Bo].map((R2,_5,k2)=>R2/Math.hypot(...k2)))}}for(let Hr=0;Hr<Fr;Hr++)for(let Ma=0;Ma<In;Ma++){let Gn=M2+Hr*(In+1)+Ma,Qa=Gn+In+1;Ee.push(Gn,Qa,Gn+1,Gn+1,Qa,Qa+1)}}io(0,0,.26,.062,.06,(rt,Gt)=>Gt>.35&&Math.abs(rt)<.85?Tt:Ze,12,10,.45),io(.265,.04,.06,.042,.045,(rt,Gt,Bo)=>Bo>.2&&Gt>.25&&Math.abs(rt)>.55&&Math.abs(rt)<.85?bo:Ze,8,6),io(.345,.03,.05,.012,.016,Mt,6,5);{let rt=j.length/3,Gt=[0,1,0];Dt([0,.012,-.18],Ze,-9,Gt),Dt([-.065,.006,-.33],Ze,-9,Gt),Dt([.065,.006,-.33],Ze,-9,Gt),Dt([0,.006,-.315],Ze,-9,Gt),Ee.push(rt,rt+1,rt+3,rt,rt+3,rt+2)}let Yt=ue/2,Vo=.36,pl=rt=>rt<Vo?.06+.04*rt/Vo:.1-.62*(rt-Vo),S2=rt=>rt<Vo?-.12+.005*rt/Vo:-.115-.3*(rt-Vo);for(let rt of[1,-1]){let Gt=j.length/3,Bo=14;for(let Zt=0;Zt<=Bo;Zt++){let jt=.05+(Yt-.05)*Zt/Bo,pr=pl(jt),In=S2(jt),Fr=Math.max(0,(jt-(Yt-.16))/.16),gl=In+(pr-In)*Math.pow(Fr,1.5)*.92;Dt([rt*jt,.03,pr],Ze,rt*jt,[0,1,0]),Dt([rt*jt,.03,gl],Ze,rt*jt,[0,1,0])}for(let Zt=0;Zt<Bo;Zt++){let jt=Gt+2*Zt;Ee.push(jt,jt+1,jt+2,jt+1,jt+3,jt+2)}}for(let rt=0;rt<Ee.length;rt+=3){let[Gt,Bo,Zt]=[Ee[rt],Ee[rt+1],Ee[rt+2]];if(ce[Gt]===-9)continue;let jt=j[Bo*3]-j[Gt*3],pr=j[Bo*3+2]-j[Gt*3+2],In=j[Zt*3]-j[Gt*3],Fr=j[Zt*3+2]-j[Gt*3+2];pr*In-jt*Fr<0&&(Ee[rt+1]=Zt,Ee[rt+2]=Bo)}let Lr=new at;return Lr.setAttribute("position",new _e(j,3)),Lr.setAttribute("color",new _e(X,3)),Lr.setAttribute("span",new _e(ce,1)),Lr.setAttribute("normal",new _e(we,3)),Lr.setIndex(Ee),Lr.boundingSphere=new Ot(new J,1),Lr}let le=`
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
    }`,De=ge(),ke=5,se=new Ht({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new J(.84,.24,.485).normalize()}},vertexShader:le,fragmentShader:Me,side:lt,fog:!1}),pe=new Wt;pe.visible=!1,e.add(pe);let re=Array.from({length:ke},()=>{let j=se.clone(),X=new Ie(De,j);return X.frustumCulled=!1,pe.add(X),{g:X,m:j,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:i()*6.28}}),ie=null,Ce=f(6,12),Se=new J,Be=new J,ze=new J,ne=new J,ve=new J,Ae=new J,Qe=new tt,K=new J(0,1,0),fe=new eo,be=new J(0,0,1);function Te(){t.getWorldDirection(u),u.y=0,u.lengthSq()<1e-6&&u.set(0,0,-1),u.normalize();let j=jl.clone().sub(t.position).setY(0);j.lengthSq()<1&&j.copy(u),j.normalize();let X=new J(-j.z,0,j.x),ce=jl.clone().addScaledVector(j,f(80,110)).addScaledVector(X,f(-5,15)).setY(0),we=i()<.35,Ee=jl.clone().addScaledVector(X,we?f(2,16):f(24,34)).addScaledVector(j,f(-8,8)).setY(0),Le=2+Math.floor(i()*(ke-2)),Ze=ce.distanceTo(Ee),Tt=X.clone().multiplyScalar(.12).addScaledVector(j,-1).normalize(),Mt=f(3.4,4.4),bo=f(5,9);ie={t0:d,n:Le,from:ce,mid:Ee,L1:Ze,on:Tt,speed:Mt,hold:bo,h0:f(12,16),h1:f(9,13),dur:bo+3+(Ze+60)/Mt},re.forEach((Dt,io)=>{Dt.g.visible=io<Le,Dt.r=f(5,10),Dt.w=(i()<.75?1:-1)*f(6.5,8.5)/Dt.r,Dt.ph=f(0,6.28),Dt.y=f(-2,2),Dt.bout=d+f(0,6),Dt.boutLen=f(1.6,3.2),Dt.off=[f(-6,6),f(-6,6)]}),pe.visible=!0}function Re(j,X,ce){let we=X-ie.hold,Ee=.3*X+(we<=0?0:we<6?ie.speed*we*we/12:ie.speed*(we-3)),Le=Ee<ie.L1?ie.from.clone().lerp(ie.mid,Ee/ie.L1):ie.mid.clone().addScaledVector(ie.on,Ee-ie.L1),Ze=Math.min(1,Ee/ie.L1),Tt=ie.h0+(ie.h1-ie.h0)*Ze*Ze*(3-2*Ze),Mt=j.ph+j.w*X;return ce.set(Le.x+j.off[0]+j.r*Math.cos(Mt),Tt+j.y+.8*Math.sin(X*.4+j.ph),Le.z+j.off[1]+j.r*Math.sin(Mt))}function ot(){if(!ie)if(!o&&d>=Ce)Te();else return;let j=d-ie.t0;if(j>ie.dur){ie=null,pe.visible=!1,Ce=d+f(25,50);return}for(let X=0;X<ie.n;X++){let ce=re[X];Re(ce,j,ce.g.position),Re(ce,j-.1,Se),Re(ce,j+.1,Be),Ae.subVectors(Be,Se).multiplyScalar(5),ze.copy(Be).add(Se).addScaledVector(ce.g.position,-2).multiplyScalar(100),Qe.lookAt(Ae,ve,K),ce.g.quaternion.setFromRotationMatrix(Qe),ne.setFromMatrixColumn(Qe,0),ce.g.quaternion.multiply(fe.setFromAxisAngle(be,-Math.atan2(ze.dot(ne),9.8))),ce.g.scale.setScalar(Math.min(1.5,Math.max(1,ce.g.position.distanceTo(t.position)/90))),d>ce.bout+ce.boutLen&&(ce.bout=d+f(3,9),ce.boutLen=f(1.4,3));let we=ja(ce.bout,ce.bout+.3,d)*(1-ja(ce.bout+ce.boutLen-.3,ce.bout+ce.boutLen,d)),Ee=(d-ce.bout)*2.6*6.283+ce.flapPh,Le=Math.sin(Ee);ce.m.uniforms.uArm.value=.13+.03*Math.sin(d*.7+X)+we*.48*Le,ce.m.uniforms.uHand.value=-.22+we*(.3*Math.sin(Ee-.7)-.05)}}let Ue=new Wt,et=new Ht({uniforms:{uSun:{value:new J(.84,.24,.48).normalize()}},vertexShader:"varying vec3 vN, vV; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 uSun; varying vec3 vN, vV;
      void main(){ vec3 n = normalize(vN); float f = pow(1. - abs(dot(n, vV)), 2.);
        float spec = pow(max(dot(reflect(-uSun, n), vV), 0.), 40.);
        vec3 c = mix(vec3(.18, .36, .26), vec3(.55, .78, .62), f) + vec3(1., .97, .9) * spec * 1.4;
        gl_FragColor = vec4(c, .55 + .4 * f + spec);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1}),de=new Ie(new qt(.038,.04,.17,14,1,!1),et),Ne=new Ie(new qt(.016,.038,.045,14,1,!0),et);Ne.position.y=.1075;let Pe=new Ie(new qt(.015,.016,.05,12,1,!0),et);Pe.position.y=.155;let nt=new Ie(new qt(.0135,.0125,.03,10),new it({color:"#9a7350"}));nt.position.y=.185;let Oe=new Ie(new qt(.018,.018,.12,10),new it({color:"#e8dcc0"}));Oe.position.y=0;let mt=new Ie(new qt(.0195,.0195,.008,10),new it({color:"#a8423a"})),dt=new Wt;dt.add(Oe,mt,de,Ne,Pe,nt),dt.rotation.z=Math.PI/2-.12,Ue.add(dt);let At=ec(`
    vec2 q = abs(p - .5) * 2.;
    float s = max(1. - smoothstep(.0, .08, q.y) * 1. - q.x, 0.) + max(1. - smoothstep(.0, .08, q.x) - q.y, 0.);
    o.a = clamp(s + (1. - smoothstep(.0, .35, length(q))) * .8, 0., 1.);
    o.rgb = vec3(1., .98, .9);`,{},{blending:Wf}),ct=new Ie(new Do(.4,.4),At);ct.visible=!1,Ue.scale.setScalar(2.6),e.add(Ue,ct),Ue.visible=!1;let wo=0,Kt=`
    vec2 q = (p - .5) * 2.; float r = length(q * vec2(1., 2.6));
    float body = 1. - smoothstep(.30, .46, r);
    o.a = body * .34 * uAlpha; o.rgb = vec3(.10, .20, .17);`,ho=`
    vec2 q = (p - .5) * 2.; float r = length(q), an = atan(q.y, q.x);
    float rr = r + .006 * sin(an * 3. + uColor2.r * 30.) + .004 * sin(an * 5. - uColor2.r * 11.);
    float crest = exp(-pow((rr - .80) / .03, 2.)), trough = exp(-pow((rr - .73) / .04, 2.));
    o.a = (crest * .15 + trough * .12) * uAlpha * (1. - smoothstep(.92, 1., r));
    o.rgb = mix(vec3(.24, .31, .35), vec3(.86, .90, .92), crest / max(crest + trough, .001));`,_r=[0,1].map(()=>{let j=ec(ho);j.uniforms.uColor2.value.setRGB(i(),0,0);let X=new Ie(new Do(1,1).rotateX(-Math.PI/2),j);return X.visible=!1,e.add(X),{r:X,m:j}}),qo=ec(Kt),Eo=new Ie(new Do(2.2,2.2).rotateX(-Math.PI/2),qo);Eo.visible=!1,e.add(Eo);let Bn=null,mr=0,Ba=f(5,10),Ia=[-1e9,-1e9],Ca=[new Fe,new Fe];function yi(j){Bn=j,z.setRipples(j)}let Bs=new J(35,Xn,23);function Is(j){if(o||(wo+=j),o&&!Ue.userData.shown){Ue.visible=!1,ct.visible=!1,Eo.visible=!1,_r.forEach(io=>{io.r.visible=!1});return}let X=wo*.004,ce=Bs.x+2*Math.sin(X*6.283)+.6*Math.sin(X*17.1),we=Bs.z+1.2*Math.sin(X*12.566+.7)+.4*Math.cos(X*23.3),Ee=2*6.283*Math.cos(X*6.283),Le=1.2*12.566*Math.cos(X*12.566+.7);Ue.visible=!0;let Ze=2*Math.PI/5.2,Tt=2*Math.PI/2.3,Mt=2*Math.PI/3.7;if(Ue.position.set(ce,Xn+.005+.01*Math.sin(d*Ze)+.003*Math.sin(d*Tt+1),we),Ue.rotation.set(.012*Math.sin(d*Ze+1.4),Math.atan2(-Le,Ee)+.6*Math.sin(d*.05),.03*Math.sin(d*Mt+.5)),Eo.visible=!0,Eo.position.set(ce,Xn+.006,we),Eo.rotation.y=Ue.rotation.y,qo.uniforms.uAlpha.value=1,d>=Ba&&(mr=1-mr,Ia[mr]=d,Ba=d+f(7,14),Ca[mr].set(ce,we),Bn&&Bn[4+mr].set(ce,we,.5,.25)),Bn)for(let io of[0,1]){let Yt=d-Ia[io];Yt>4?Bn[4+io].w=0:Bn[4+io].z=.5+Yt}for(let io of[0,1]){let Yt=d-Ia[io],Vo=_r[io];if(Vo.r.visible=Yt>=0&&Yt<4,Vo.r.visible){let pl=.45+.42*Yt;Vo.r.position.set(Ca[io].x,Xn+.005,Ca[io].y),Vo.r.scale.setScalar(pl/.8*2),Vo.m.uniforms.uAlpha.value=.6*Math.min(1,Yt*3)*(1-Yt/4)}}let bo=Math.max(0,Math.sin(d*.9))**24,Dt=t.position.distanceTo(Ue.position);ct.visible=bo>.02&&Dt<160,ct.visible&&(ct.position.copy(Ue.position).y+=.13,ct.quaternion.copy(t.quaternion),ct.scale.setScalar((.6+.4*bo)*Math.max(1,Dt/25)),At.uniforms.uAlpha.value=bo)}let Pn=null,Cs=!1;function Sa(){let j=t.position,X=(!o||Cs)&&!te&&j.x>6&&j.x<39&&j.y<9&&Math.abs(j.z)<18;if(!Pn&&X){let ce=X1(361),we=[];for(let Le=0;Le<(a?44:92);Le++){let Ze=12+17*ce(),Tt=15*ce()-8,Mt=n(Ze,Tt);Mt>.2&&we.push(Ze,Mt+.33,Tt)}if(!we.length)return;let Ee=new at;Ee.setAttribute("position",new _e(we,3)),Ee.computeBoundingSphere(),Ee.boundingSphere.radius+=2.5,Pn=new xA(Ee,new Ht({uniforms:{seconds:{value:d}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),Pn.name="meadow_seeds",e.add(Pn)}Pn&&(Pn.visible=X,Pn.material.uniforms.seconds.value=d)}function Ss(j){l.held||(l.clock.value=d%512,M(j),Q(),F(),l.show())}function wi(j){o||(d+=j),Sa(),Ss(j),ae(o?0:j),he(),ot(),Is(j)}function Ei(j,X){j==="seeds"?(Cs=!0,Sa()):j==="butterflies"?B(X&&new J(...X)):j==="bees"?T=!0:j==="settle"?m.forEach((ce,we)=>{let Ee=h.filter(Le=>Le[3]>1)[we*9+3];Ee&&(g=!0,ce.goal=new J(...Ee),ce.pos.set(Ee[0],Ee[1]+.012,Ee[2]),ce.yaw=we*2.1,x(ce,Ee),ce.sat=.001,ce.stay=1e6,ce.pos.y=Ee[1])}):j==="dragonflies"?L(X&&new J(...X)):j==="fish"?Y(X&&new J(...X)):j==="leaf"?me(X&&new J(...X)):j==="flock"?Te():j==="bottle"&&(Ue.userData.shown=!0,X&&(wo=X[0]*250))}function bt(j){d+=j,Sa(),Ss(j),ae(j),he(),ot(),Is(0)}return{update:wi,show:Ei,step:bt,setRipples:yi,setQuiet:ee,setKeepOut(j){p=j},setPerches(j){h=j},insects:l,get t(){return d},leap:z,parts:{flies:m,darters:k,bees:I,fish:z.fish,leaves:Z,flock:pe,bottle:Ue},get bottleAt(){return Ue.position.toArray().map(j=>+j.toFixed(2))}}}function Jl(e,t){if(!t)return!1;let{x:n,y:o,z:a}=e.position,s=t(n,a);return s>.04&&o-s>.8&&o-s<4.4}var _s=new J;function Gg(e,t,n){let{x:o,y:a,z:s}=e;if(a<Math.max(.04,n(o,s))+.68)return!1;if(!t)return!0;let i=t.trunk;if(i&&Math.hypot(o-i.x,s-i.z)<(a>i.top-3?6.8:i.r+.35))return!1;for(let f of t.lines){let d=f.bx-f.ax,u=f.bz-f.az,A=Qt.clamp(((o-f.ax)*d+(s-f.az)*u)/(d*d+u*u||1),0,1);if(Math.hypot(o-f.ax-d*A,s-f.az-u*A)<f.r+.35)return!1}for(let{inv:f,bb:d}of t.boxes)if(_s.copy(e).applyMatrix4(f),_s.x>d.min.x&&_s.x<d.max.x&&_s.z>d.min.z&&_s.z<d.max.z)return!1;return!0}function Z1(e,t,n,o,a){if(!Jl(e,t))return null;let s=e.position,i=e.getWorldDirection(new J);if(Math.abs(i.y)>.78)return null;let f=Qt.clamp(i.y*2.6,-.66,.52);i.setY(0).normalize();let d=new J(-i.z,0,i.x),u=[[-9,9,2.2],[-4,6,.82],[-1.4,4,.18],[.32,3.2,-.15],[2.45,1.7,.13],[3,-.4,.69],[1.7,-2.6,.94],[-1.6,-2.8,.51],[-3,.2,-.04],[-2.3,2.6,-.4],[.15,3.8,.03],[2.5,4.6,.88],[5.7,6.5,2.1],[13,15,4.6]],A=[[-8,.5,2.1],[-5,3.4,.85],...u.slice(2,12),[5.4,4.6,2.1],[9,1,3.8]],c=[[-6,8,1.7],[-2.3,5.2,.54],[0,3.3,-.08],[2.8,3.5,.21],[3.6,5,.91],[2.4,6.4,.69],[.15,5.6,-.4],[-2.8,5.2,.15],[-8,10,3.3]];for(let l of[u,A,c])for(let m of[o,-o]){let h=l.map(([E,B,r])=>s.clone().addScaledVector(i,B*a).addScaledVector(d,E*m*a).setY(s.y+f+r)),v=new EA(h),p=v.getLength(),w=Math.ceil(p/.22),b=!0,g=new J;for(let E=0;E<=w;E++)if(v.getPointAt(E/w,g),g.distanceTo(s)<2.25||!Gg(g,n,t)){b=!1;break}if(b)return{curve:v,length:p,kind:l===c?"skim":"orbit"}}return null}function eu(e,t){let n=[],o=[],a=new J,s=l=>.6436*(l.x+1.75)-.7654*(l.z+4.387),i=-1/0;if(e.traverse(l=>{if(!l.isMesh||!l.geometry.attributes.position?.array)return;let m=l.material?.name||"";if(m===t.materials.roofPaint1||m===t.materials.roofPaint2){l.updateWorldMatrix(!0,!1);let h=l.geometry.attributes.position,v=l.matrixWorld,p=v.elements,w=p[1]===0&&p[9]===0;if(n.push({p:h,world:v,upright:w}),w)for(let b=0;b<h.count;b++)i=Math.max(i,h.getY(b)*p[5]+p[13]);else for(let b=0;b<h.count;b++)i=Math.max(i,a.fromBufferAttribute(h,b).applyMatrix4(v).y)}else m.startsWith(t.prefixes.houseChimney)&&(l.updateWorldMatrix(!0,!1),o.push(s(new pt().setFromObject(l).getCenter(a))))}),!Number.isFinite(i))return null;let f=[],d=[],u=i-.08,A=1/0,c=-1/0;for(let{p:l,world:m,upright:h}of n){let v=m.elements;for(let p=0;p<l.count;p++){if(h&&l.getY(p)*v[5]+v[13]<=u||(a.fromBufferAttribute(l,p).applyMatrix4(m),a.y<=u))continue;let w=s(a);f.push({x:a.x,y:a.y,z:a.z,a:w}),A=Math.min(A,w),c=Math.max(c,w)}}for(let l=A+.8;l<=c-.8;l+=.3){if(o.some(p=>Math.abs(p-l)<1))continue;let m=new J,h=0,v=-1/0;for(let p of f)Math.abs(p.a-l)>=.06||(m.add(p),v=Math.max(v,p.y),h++);h&&d.push(m.divideScalar(h).setY(v))}return{spots:d,yaw:Math.atan2(.7654,.6436)}}var Ug=new J(.84,.24,.485).normalize(),Zr=1.9,Rn=(e,t,n)=>e+(t-e)*n,Ct=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)},Wg=`varying vec3 vN, vL, vW; varying vec2 vUv;
  void main(){ vL = position; vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,Og=`uniform vec3 uKey, uCol, uCol2; uniform int uMode; uniform float uBlink; varying vec3 vN, vL, vW; varying vec2 vUv;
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
  }`;function $n(e,t=0,n=e){return new Ht({uniforms:{uKey:{value:Ug},uCol:{value:new ft(e)},uCol2:{value:new ft(n)},uMode:{value:t},uBlink:{value:0}},vertexShader:Wg,fragmentShader:Og,side:lt})}function qg(){let e=[[0,-10,0,15],[9,-12,4,25],[16,-13,11,33],[23,-14,20,37],[29,-16,30,39],[35,-18,40,40],[41,-20,50,40],[47,-22,61,39],[53,-23,73,38],[59,-24,85,35],[65,-24,97,32],[72,-23,109,28],[79,-21,121,22],[88,-18,129,15],[97,-14,133,8],[106,-9,127,0],[113,-5,113,-5]],t=[0,.065,.22,.44,.68,.86,1,.86,.68,.44,.22,.065],n=[],o=[],a=[],s=t.length;for(let f=0;f<e.length-1;f++){let d=e[f],u=e[f+1],A=u[2]-d[2],c=u[3]-d[3],l=Math.hypot(A,c);for(let m of[0,.21,.54,.82,1]){let h=d[0]+m*(u[0]-d[0]),v=d[1]+m*(u[1]-d[1]),p=Math.sin(m*Math.PI),w=Ct(6,14,f),b=(1-p)*(.75+3.5*w),g=d[2]+m*A+b*c/l,E=d[3]+m*c-b*A/l,B=Math.min(1,(f+m)/2,(16-f-m)/1.5);for(let r=0;r<s;r++){let x=t[r],y=r<=s/2,I=Math.sin(Math.PI*x),S=(y?1:-1)*5.2*Math.sqrt(I)*(1-x)**2,Q=4.4*I+S+p*(.58+w*.41)*x,T=3.2*Math.sin(h*.042)-.034*h,M=Ct(.82,1,x)*(.5-m)*(.04+.21*w),k=n.length/3;if(n.push((h+(g-h)*x+A*M)*.001,(T+B*Q)*.001,(v+(E-v)*x+c*M)*.001),o.push(f+m,x),m>0){let C=r===s-1?k-r:k+1;a.push(k-s,C-s,k,k,C-s,C)}}}}let i=new at;return i.setAttribute("position",new _e(n,3)),i.setAttribute("uv",new _e(o,2)),i.setIndex(a),i.computeVertexNormals(),i.boundingSphere=new Ot(new J,.16),i}var Vg=`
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
  }`;function Kg(){let e=new Do(1,1,16,5),t=e.attributes.position,n=e.attributes.uv;for(let o=0;o<t.count;o++){let a=2*n.getX(o)-1,s=n.getY(o),i=.051+.009*Math.abs(a)-.002*Math.cos(8*Math.PI*a);t.setXYZ(o,a*(.011+.011*s),.004*a*a-.003*s*(1-s),s*i)}return e.computeVertexNormals(),e}function Yg(){let e=[],t=[],n=[];for(let a of[-1,1])for(let s=0;s<=20;s++){let i=s/20,f=Math.sqrt(1-(2*i-1)**2)*(1.22-.71*i);for(let d=0;d<=10;d++){let u=d/5-1,A=-.032+.105*i,c=u*f*.68+.21-.24*i,l=Math.max(.035*Math.sqrt(Math.max(0,1-(A/.062)**2)),.028-.021*i*i)+.0048*f*(1-u*u);e.push(a*l*Math.cos(c),l*Math.sin(c),A),t.push(i,d/10);let m=t.length/2-1;s&&d&&n.push(m-12,m-1,m,m-12,m,m-11)}}let o=new at;return o.setAttribute("position",new _e(e,3)),o.setAttribute("uv",new _e(t,2)),o.setIndex(n),o.computeVertexNormals(),o}function tu({scene:e,camera:t,groundY:n,obstacles:o,visitsAllowed:a=()=>!0,still:s=!1,seed:i=Math.random()*1e9|0}){let f=i>>>0,d=()=>{f=f+1831565813>>>0;let re=f;return re=Math.imul(re^re>>>15,re|1),re^=re+Math.imul(re^re>>>7,re|61),((re^re>>>14)>>>0)/4294967296},u=(re,ie)=>re+(ie-re)*d(),A="#f4b410",c="#ffe39b",l=new Wt,m=new Wt,h=new Wt,v=new Wt;l.add(m);let p=new Ie(new wr(1,28,20),$n(A,1,c));p.scale.set(.034,.034,.062),m.add(p),m.position.set(0,.05,0),h.position.set(0,.028,-.048),m.add(h);let w=new Ie(new wr(1,24,18),$n(A,2));w.scale.set(.028,.027,.03),h.add(w);let b=new Ie(new Il(.0095,.02,16),$n("#e9ab88",6));b.rotation.x=-Math.PI/2,b.position.set(0,-.003,-.036),h.add(b);let g=[];for(let re of[-1,1]){let ie=new Ie(new wr(.0063,18,14),$n("#0b0908",5));ie.position.set(re*.0205,.004,-.0148),h.add(ie),g.push(ie)}let E=new Ie(Yg(),$n(A,7));m.add(E);let B=qg(),r=$n(A,3),x=new vt;r.uniforms.uPose={value:x},r.vertexShader=Vg;let y=[-1,1].map(re=>{let ie=new Ie(B,r);return ie.position.set(re*.016,.011,-.015),ie.scale.x=re,m.add(ie),ie});v.position.set(0,.008,.05),m.add(v),v.add(new Ie(Kg(),$n("#111",4)));let I=$n("#a98478"),S=new qt(.0013,.0022,1,6).translate(0,.5,0).rotateX(-Math.PI/2),Q=$n("#2a2220"),T=[-1,1].map(re=>{let ie=new Ie(new qt(.0024,.0028,.032,6),I);ie.position.set(re*.012,.016,.002),l.add(ie);for(let[Ce,Se]of[[-.42,.017],[0,.02],[.42,.017],[Math.PI,.013]]){let Be=new Ie(S,I);Be.scale.set(1,1,Se),Be.position.set(0,-.0145,0),Be.rotation.set(0,Ce+re*.08,0,"YXZ");let ze=new Ie(new Il(.0011,.004,5).rotateX(-Math.PI/2-.35),Q);ze.position.set(0,-2e-4,-1),ze.scale.set(1,1,1/Se),Be.add(ze),ie.add(Be)}return ie});l.scale.setScalar(Zr),l.visible=!1,e.add(l);function M(re,ie,Ce=0){let Se=ie*re,Be=Ct(-.28,.92,Ce)*re;x.set(re,Se,(-.13-.46*Ce-.17*ie)*re,Be);for(let ze of y)ze.visible=re>.002;E.scale.x=1-.32*Ct(.04,.61,re),E.visible=re<.65}let k=null,C=[],R=0;function _(re){k={...re,p:re.c.clone()}}function L(re,ie){C=re.map(Ce=>Ce.clone().setY(Ce.y+F)),R=ie}let F=(.0022-.0015)*Zr+3e-4;function z(re){let ie=k.bins.reduce((Se,Be)=>Math.abs(Be.a-re)<Math.abs(Se.a-re)?Be:Se,k.bins[0]),Ce=Math.max(...k.bins.filter(Se=>Math.abs(Se.a-ie.a)<=.07).map(Se=>Se.y));return k.c.clone().addScaledVector(k.along,ie.a).addScaledVector(k.front,ie.f).setY(Ce+F)}let D=()=>{let re=k.bins.map(ie=>ie.a);return[Math.min(...re)+.15,Math.max(...re)-.15]},U=0,G="away",H={},P=u(18,35),N=!1,W=new J,q=new J,V=(re,ie,Ce,Se,Be)=>Be.set(0,0,0).addScaledVector(re,(1-Se)*(1-Se)).addScaledVector(ie,2*Se*(1-Se)).addScaledVector(Ce,Se*Se),O=()=>Math.atan2(-k.front.x,-k.front.z);function Y(re,ie,Ce,Se,Be){let ze=ie.clone().lerp(re,.45);ze.y=Math.max(ie.y,re.y)+1,G="in",H={t0:U,fromYaw:H.yaw,look:H.look,tilt:H.tilt,dur:Be,from:re.clone(),ctrl:ze,spot:ie,yaw:Ce,where:Se,crouch:Se==="roof"?.22:0},l.visible=!0}function te(){if(!k)return!1;let[re,ie]=D(),Ce=z(u(re,ie)),Se=k.front.clone().applyAxisAngle(new J(0,1,0),u(-1.2,1.2)),Be=Ce.clone().addScaledVector(Se,u(14,20));return Be.y+=u(3,6),Y(Be,Ce,O()+u(-.6,.6),"bench",u(2.6,3.4)),!0}function ee(re,ie,Ce){G="perch",H={t0:U,dur:Ce==="roof"?u(120,240):u(9,16),spot:re.clone(),yaw:ie,where:Ce,hop:null,nextAct:U+u(.4,1),look:0,lookTo:0,tailK:0,tilt:0,tiltTo:0}}function ae(){let re=C[Math.floor(d()*C.length)].clone();Y(H.spot,re,R+(d()<.5?0:Math.PI)+u(-.4,.4),"roof",u(2.4,3))}function oe(){let re=H.spot.clone().sub(t.position).setY(0).normalize().applyAxisAngle(new J(0,1,0),u(-.8,.8)),ie=H.spot.clone().addScaledVector(re,u(24,32));ie.y+=u(5,9);let Ce=H.spot.clone().lerp(ie,.35);Ce.y=H.spot.y+.6,G="out",H={t0:U,fromYaw:H.yaw,look:H.look,tilt:H.tilt,dur:u(2.8,3.6),from:H.spot.clone(),ctrl:Ce,to:ie,crouch:.22}}function Z(re){let ie=re/H.crouch;m.rotation.z=0;let Se=Math.atan2(H.from.x-H.ctrl.x,H.from.z-H.ctrl.z)-H.fromYaw;l.rotation.y=H.fromYaw+Math.atan2(Math.sin(Se),Math.cos(Se))*Ct(0,1,ie),l.position.copy(H.from);for(let Be of T)Be.visible=!0;l.position.y-=.02*Math.sin(ie*Math.PI),m.rotation.set(.42-.35*ie,0,0),h.rotation.set(-.38*(1-ie),H.look*(1-ie),H.tilt*(1-ie)),v.rotation.set(-.05+.1*ie,0,0),M(.55*ie,.65*ie)}function $(re,ie,Ce,Se){let Be=(re+.12)%.62,ze=re*Math.PI*2*5/.62+.82,ne=Ct(0,.12,Be)*(1-Ct(.414,.55,Be)),ve=H.crouch?1-Ct(0,.065,re):0,Ae=Se?Ct(.825,.91,ie):0,Qe=Se?Ct(.94,1,ie):0,K=(re-.825*H.dur)*30,fe=Rn(Rn(Math.sin(ze),.65,ve),.56+.43*Math.sin(K),Ae),be=Rn(Math.cos(ze),.43*Math.cos(K),Ae)*(1-ve),Te=Rn(Rn(ne,.55,ve),1,Ae)*(1-Qe),Re=G==="visit"?Ct(.18,.235,ie)*(1-Ct(.28,.335,ie)):0;M(Rn(Te,.94,Re),Rn(fe,.21,Re),be*(1-Re));let ot=.05*Math.sin(2*Math.PI*Be/.62-.78);if(l.position.y+=ot*(1-Ae)*Ct(0,.1,re),Ce.lengthSq()>1e-10&&(l.rotation.y=Math.atan2(-Ce.x,-Ce.z)),Ae){let et=H.yaw-l.rotation.y;l.rotation.y+=Math.atan2(Math.sin(et),Math.cos(et))*Ct(.845,.984,ie)}let Ue=Rn(.05-.13*(1-ne),.86-.44*Qe,Ae);m.rotation.set(Ue,0,0),v.rotation.set(Rn(.05,.33-.38*Qe,Ae),0,0),v.scale.x=1+.43*Ae*(1-Qe);for(let et of T)et.visible=Se&&ie>.902;h.rotation.set((-.65+.27*Qe)*Ae,0,0)}let me=7,he=0,ue=new J,ge=new J,le=new J;function Me(){let re=Z1(t,n,o,d()<.5?1:-1,u(.93,1.13));return re?(G="visit",H={...re,t0:U,dur:re.length/u(4.7,5.7),dodge:0},l.visible=!0,!0):!1}function De(re,ie){let Ce=Math.min(1,re/H.dur),Se=H.curve,Be=Ce+.034*Math.sin(4*Math.PI*Ce);Se.getPointAt(Be,l.position),Se.getPointAt(Math.max(0,Be-.018),ue),Se.getPointAt(Math.min(1,Be+.018),ge),q.subVectors(ge,ue).normalize(),ue.subVectors(l.position,ue).normalize(),ge.sub(l.position).normalize();let ze=Qt.clamp(2.3*(ue.z*ge.x-ue.x*ge.z),-.8,.8),ne=Math.hypot(t.position.x-l.position.x,t.position.z-l.position.z),ve=(1-Ct(.9,2.3,ne))*Math.max(0,t.position.y+1.7-l.position.y);H.dodge+=(Math.min(2.6,ve)-H.dodge)*(1-Math.exp(-ie*9)),l.position.y+=H.dodge,$(re,Ce,q,!1);let Ae=ze*Ct(0,.08,Ce)*(1-Ct(.88,1,Ce));m.rotation.z=Ae,m.rotation.x+=Math.asin(Qt.clamp(q.y,-.65,.65))*.81,v.rotation.y=.27*Ae,v.scale.x=1+.42*Math.abs(Ae);let Qe=(1-Ct(3,6,ne))*Ct(0,.7,re);le.subVectors(t.position,l.position).normalize(),h.rotation.y=.76*Qe*(q.z*le.x-q.x*le.z),h.rotation.z=-Ae*.71,h.rotation.x=-.22*q.y+Qe*.33*le.y,l.scale.setScalar(Zr*Ct(0,.075,Ce)*(1-Ct(.9,1,Ce))),Ce>=1&&(l.visible=!1,l.scale.setScalar(Zr),G="away",P=U+u(8,17),me=U+u(50,90))}function ke(re){if(s||(U+=re),s&&!N){l.visible=!1;return}if(G==="away"){if(!s&&k&&U>=me&&U>=he&&a()&&(he=U+3,Me())){De(0,0);return}!s&&U>=P&&!te()&&(P=U+10);return}let ie=U-H.t0,Ce=(ie+.13*Math.sin(.83*ie))%4.7,Se=G==="perch"?Ct(2.33,2.4,Ce)*(1-Ct(2.4,2.51,Ce)):0;w.material.uniforms.uBlink.value=Se;for(let Be of g)Be.scale.y=1-.85*Se;if(G==="visit"){De(ie,re);return}if(G==="in"){if(ie<H.crouch){Z(ie);return}let Be=Math.min(1,(ie-H.crouch)/H.dur),ze=1-Math.pow(1-Be,1.6);V(H.from,H.ctrl,H.spot,ze,W),V(H.from,H.ctrl,H.spot,Math.min(1,ze+.02),q),q.sub(W),l.position.copy(W),$(ie-H.crouch,Be,q,!0),Be>=1&&ee(H.spot,H.yaw,H.where);return}if(G==="perch"){if(v.scale.x=1,T.forEach(Ae=>{Ae.visible=!0}),U>=H.nextAct){let Ae=d();if(Ae<.45)H.lookTo=u(-1,1);else if(Ae<.62)H.tiltTo=u(-.45,.45);else if(Ae<.85&&!H.hop)if(H.where==="bench"){let Qe=H.spot.clone().sub(k.c).dot(k.along)+u(.1,.22)*(d()<.5?-1:1),[K,fe]=D();Qe>K&&Qe<fe&&(H.hop={t0:U,from:H.spot.clone(),to:z(Qe),turn:d()<.3?Math.PI*(d()<.5?1:-1)*.5:0})}else H.hop={t0:U,from:H.spot.clone(),to:H.spot.clone(),turn:Math.PI*(d()<.5?1:-1)*u(.3,1)};else H.tailK=1;H.nextAct=U+u(.35,1.4)}H.look+=(H.lookTo-H.look)*Math.min(1,re*14),H.tilt+=(H.tiltTo-H.tilt)*Math.min(1,re*10),H.tailK=Math.max(0,H.tailK-re*5);let Be=0,ze=0;if(H.hop){let Ae=(U-H.hop.t0)/.24;Ae>=1?(H.spot.copy(H.hop.to),H.yaw+=H.hop.turn,H.hop=null):(l.position.lerpVectors(H.hop.from,H.hop.to,Ae),Be=.05*Math.sin(Ae*Math.PI),ze=.35*Math.sin(Ae*Math.PI),l.rotation.y=H.yaw+H.hop.turn*Ae)}if(H.hop||(l.position.copy(H.spot),l.rotation.y=H.yaw),l.position.y+=Be,m.position.y=.05+.003*Math.sin(U*2.2),M(ze,.3*ze),m.rotation.set(.42+.03*Math.sin(U*2.2),0,0),h.rotation.set(-.38+.05*Math.sin(U*1.3),H.look,H.tilt),v.rotation.set(-.05-.45*Math.sin(H.tailK*Math.PI),0,0),!H.hop){let Ae=ie%8.4,Qe=(ot,Ue)=>1-Ct(0,Ue,Math.abs(Ae-ot)),K=Qe(1.28,.19)+.81*Qe(1.69,.16),fe=Ct(1.9,2.24,Ae)*(1-Ct(3.23,3.61,Ae)),be=Qe(5.28,.45),Te=fe*(1-Ct(3,14,t.position.distanceTo(H.spot)));le.subVectors(t.position,l.position).normalize();let Re=Math.atan2(-le.x,-le.z)-H.yaw;m.rotation.x-=.91*K,m.position.y-=.01*K,h.rotation.x-=.36*K,h.rotation.y=Rn(h.rotation.y,Qt.clamp(Math.atan2(Math.sin(Re),Math.cos(Re)),-1,1),Te),h.rotation.z+=.32*fe,v.rotation.x-=.31*K,m.rotation.z=.095*be*Math.sin(Ae*41),be&&M(be*(.27+.095*Math.sin(Ae*38)),.44)}let ne=t.position.distanceTo(H.spot)<(H.where==="roof"?9:3.2),ve=H.where==="roof"&&ie>14&&U>me&&a()&&Jl(t,n);!s&&!H.hop&&(ie>H.dur||ne||ve)&&(H.where==="bench"&&C.length?ae():oe());return}if(G==="out"){if(ie<H.crouch){Z(ie);return}let Be=Math.min(1,(ie-H.crouch)/H.dur),ze=Math.pow(Be,1.3);V(H.from,H.ctrl,H.to,ze,W),V(H.from,H.ctrl,H.to,Math.min(1,ze+.02),q),q.sub(W),l.position.copy(W),$(ie-H.crouch,Be,q,!1),l.scale.setScalar(Zr*Math.min(1,(1-Be)*6)),Be>=1&&(G="away",l.visible=!1,l.scale.setScalar(Zr),P=U+u(45,110),he=U+5)}}function se(re="perch",ie=0){if(N=!0,l.visible=!0,l.scale.setScalar(Zr),re==="visit")return Me()?(H.t0=U-ie*H.dur,ke(0),!0):(l.visible=!1,G="away",!1);k&&(re==="in"?(te(),H.t0=U-ie*H.dur):re==="roof"&&C.length?(ee(C[Math.floor(C.length/2)],R,"roof"),H.dur=1e9):re==="toroof"?(ee(z(0),O()-.5,"bench"),ae(),H.t0=U-ie*(H.dur+H.crouch)):(ee(z(0),O()-.5,"bench"),H.dur=1e9),ke(0))}function pe(re){U+=re,ke(0)}return{update:ke,show:se,step:pe,setPerch:_,setRoof:L,root:l,get state(){return G},get where(){return G==="away"?void 0:H.where||H.kind},get roofSpots(){return C}}}var ou=`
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
`;function tc(e,t){let[n,o]=t.transition,a=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*a*a*(3-2*a))}function jg(e,t,n){let o=n.originalGround,a=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),s=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),i=Math.min(o.N-2,Math.floor(a)),f=Math.min(o.N-2,Math.floor(s)),d=a-i,u=s-f,A=o.h[f*o.N+i],c=o.h[f*o.N+i+1],l=o.h[(f+1)*o.N+i],m=o.h[(f+1)*o.N+i+1];return(A+(c-A)*d)*(1-u)+(l+(m-l)*d)*u}function nu(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[s,i]of Object.entries(n.offsets)){let f=e.getObjectByName(s);if(!f)throw Error("Missing grounded landmark: "+s);let d=new t.Vector3(0,i,0);if(f.parent){let u=f.parent.matrixWorld.clone().invert();d.applyMatrix3(new t.Matrix3().setFromMatrix4(u))}f.position.add(d),s==="WEB_HM_tree_og"&&f.traverse(u=>{if(u.isMesh)for(let A of["_broot","_sroot","_leaf_pivot"]){let c=u.geometry.attributes[A];if(c){for(let l=0;l<c.count;l++)c.setY(l,c.getY(l)+i);c.needsUpdate=!0}}})}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let a=new t.Vector3;o.traverse(s=>{if(!s.isMesh)return;let i=s.material.name==="WEB_island_mat",f=s.matrixWorld.clone().invert(),d=s.geometry.attributes.position;for(let u=0;u<d.count;u++){if(a.fromBufferAttribute(d,u).applyMatrix4(s.matrixWorld),i)a.y=tc(a.y,n);else{let A=jg(a.x,a.z,n);a.y+=tc(A,n)-A}a.applyMatrix4(f),d.setXYZ(u,a.x,a.y,a.z)}d.needsUpdate=!0,i&&s.geometry.computeVertexNormals(),s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function ru(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let n=366,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function a(f,d,u,A,c,l){t.beginPath(),t.moveTo(f,d),t.lineTo(u,A),t.lineWidth=c,t.strokeStyle=l,t.stroke()}function s(f,d,u,A,c){let l=Math.hypot(u-f,A-d),m=(o()-.5)*c*.79;t.save(),t.translate(f,d),t.rotate(Math.atan2(A-d,u-f));let h=p=>m*4*p*(1-p),v=47+o()*24;for(let p of[-1,1]){let w=p<0?1.21:.85,b=c*(.84+.26*o()),g=r=>b*Math.pow(Math.sin(Math.PI*r),.69)*(1.19-.46*r);t.beginPath(),t.moveTo(0,0);for(let r=1;r<=20;r++){let x=r/20;t.lineTo(x*l,h(x)+p*g(x)*(r%2?.91+o()*.075:1))}t.quadraticCurveTo(l*.5,m*2,-1,0);let E=t.createLinearGradient(0,0,l,0),B=(r,x,y)=>"rgb("+v*w*r+","+v*w*x+","+v*w*y+")";E.addColorStop(0,B(1.34,1.96,1.05)),E.addColorStop(.56,B(1.9,2.36,1.09)),E.addColorStop(1,B(2.55,2.78,1.23)),t.fillStyle=E,t.fill(),t.save(),t.clip();for(let r=0;r<17;r++){let x=o()*.8,y=p*c*o()*.8;a(x*l,h(x)+y,(x+.25)*l,h(x+.25)+y+p*c*.4,.8+o()*5,r%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let r=1;r<5;r++){let x=r*.15;t.beginPath(),t.moveTo(x*l,h(x)),t.quadraticCurveTo((x+.073)*l,h(x)+p*g(x)*.65,(x+.26)*l,h(x+.26)+p*g(x+.26)),t.lineWidth=.93,t.strokeStyle=p>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(l*.5,m*2,l*.88,h(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let f=0;f<16;f++){t.save(),t.translate(f%4*192,Math.floor(f/4)*192);let d=(o()-.5)*29,u=f%3===0?2:3,A=c=>96+d*Math.sin((186-c)*.018);for(let c=186;c>83;c-=4)a(A(c),c,A(c-4),c-4,2.9,"#826533");for(let c=0;c<u;c++)for(let l of[-1,1]){let m=163-65*c/(u-1)-o()*16;s(A(m),m,96+l*(70+o()*14-10*c),m-18-o()*30-10*c,15+o()*8)}s(A(87),87,67+o()*58,7+o()*9,18+o()*8),t.restore()}let i=new Qi(e);return i.anisotropy=2,i.flipY=!1,i.colorSpace=mo,i.userData.bled=!0,i}var au=`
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
`;var{sin:Ja,cos:Xa,PI:Xl,abs:su,max:Ls,sqrt:iu}=Math,Jg=2*Xl,$l=(e,t=.04)=>.5*(e+iu(e*e+t));function oc({lobes:e,deep:t,lean:n=0,off:o,big:a}){let s=a?[0,1,2,3].map(i=>{let f=e[0]+i*1.62+.5*Ja(e[1]+i*2),d=i?.16+.34*su(Ja(e[2]+i*1.7)):.93,u=iu(1-d*d);return[u*Xa(f),d,u*Ja(f),(i?.84:.93)+.08*Ja(e[1]*3+i*2.3)]}):[];return(i,f)=>{let d=Xa(f),u=Ja(f),A=a?.86:.92,c=Ls(0,d)**A,l=1+t[0]*.7*Xa(2*i+e[0])+.5*t[1]*Xa(3*i+e[1]+u)+(a?t[2]*.5*Xa(5*i+e[2]+2*u):0),m=c*Xa(i)*l+o[0]*.6*Ls(0,u)*(1-Ls(0,u)**3),h=Math.sign(u)*su(u)**A,v=c*Ja(i)*l+o[1]*.6*Ls(0,u)*(1-Ls(0,u)**3);for(let[p,w,b,g]of s){let E=$l(m*p+h*w+v*b-g)*.8;m-=p*E,h-=w*E,v-=b*E}return[m,h*(1+n*m*.55),v]}}function nc(e,t,n,o,a,s,i=1){let f=(A,c,l)=>a(...e(A,c),l);for(let A=0;A<n;A++)for(let c=0;c<t;c++)f((c+A%2*.5)/t*Jg,-.34+(Xl/2+.34)*(A/n)**i,A);f(0,Xl/2,n);for(let A=0;A+1<n;A++)for(let c=0;c<t;c++){let l=(c+1)%t,m=o+A*t;A%2?s.push(m+c,m+t+c,m+t+l,m+c,m+t+l,m+l):s.push(m+c,m+t+c,m+l,m+l,m+t+c,m+t+l)}let d=o+(n-1)*t,u=o+n*t;for(let A=0;A<t;A++)s.push(d+A,u,d+(A+1)%t)}var $a=`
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
`;var Xg=(e,t,n)=>Math.max(t,Math.min(n,e)),rc=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function cu(e,t,n,o,[a,s,i],f,d,u){let A=Math.max(a,i),c=A>.23?26:A>.1?16:8,l=A>.23?9:A>.1?6:4,m=[];for(let p=0;p<6;p++){let w=It*(p+.7*rc(d,p))/5,b=p===5?.95:.08+.5*rc(d,p+11),g=Math.sqrt(1-b*b);m.push([ye(g*Math.cos(w),b,g*Math.sin(w)),p===5?.76+.1*rc(d,31):.74+.16*rc(d,p+23)+.36*(b-.08)])}let h=ye(0,0,0);return{start:e.grid(l,c,(p,w)=>{let b=-p*It,g=-.52+w*(Math.PI/2+.52);h.set(Math.cos(g)*Math.cos(b),Math.sin(g),Math.cos(g)*Math.sin(b)),h.multiplyScalar(1+.045*Math.sin(2*b+d)+.03*Math.sin(3*b+2.3*d));for(let[B,r]of m)h.addScaledVector(B,-.86*$l(h.dot(B)-r,.024));let E=ye(t+h.x*a,n+h.y*s,o+h.z*i);e.point(E,f,.58+.42*Xg(u(E)/(.05+.24*A),0,1))}),cols:c,rows:l}}function lu(e,t){let n=e.attributes.normal,o=ye(0,0,0),a=ye(0,0,0),s=i=>{o.set(0,0,0);for(let f of i)o.add(a.fromBufferAttribute(n,f));o.normalize();for(let f of i)n.setXYZ(f,o.x,o.y,o.z)};for(let{start:i,cols:f,rows:d}of t){for(let u=0;u<d;u++)s([i+u*(f+1),i+u*(f+1)+f]);s(Array.from({length:f+1},(u,A)=>i+d*(f+1)+A))}}var fu=Cn+`varying float vStone; uniform float bankTime;
`+$a,Au=e=>`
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
  }`,uu=`
  if(vStone>.5){
    vec3 sn=normalize(vSceneNormal);
    float sun=sceneFacing(sn,sceneKey)*sceneVisibility;

    outgoingLight*=mix(vec3(.70,.76,.90),vec3(1.26,1.15,.98),smoothstep(.06,.72,.74*sun+.34*max(sn.y,0.)));
  }`;function du(e,t,n,o,a){let s=qr(),i=[],f=661,d=()=>(f=f*16807%2147483647)/2147483647,u=(p,w)=>t(e.x+p,e.z+w);function A(p,w,b){let g=u(p,w)-b*.18,E=[11377027,8685185,7240060,12431511,7895157,9668989],B=b*(.8+.6*d()),r=E[Math.floor(d()*6)];i.push(cu(s,p,g,w,[b*1.15,b*.76,B],r,i.length,x=>x.y-u(x.x,x.z)))}for(let p of[-1,1]){for(let w=0;w<72;w++){let b=p*(.54+d()**.65*4.3),g=1.55+d()*2.2-.07*b*b,E=(.045+d()**3*.42)*Math.min(1,Math.abs(b)*.68),B=u(g,b)-n;w%3===0&&B<.05&&B>-.22&&A(g,b,E)}f=p<0?1887925979:1140348009}for(let p=0;p<48;p++){let w=-1.5+d()*3.6,b=(d()-.5)*1.6,g=.024+d()*.052;(w>-.45||b>.06)&&w>1.6&&u(w,b)-n<.05&&A(w,b,g)}let c=s.finish("East bank");lu(c.geometry,i),c.position.set(e.x,0,e.z);let l=c.material;o(l);let m=l.onBeforeCompile,h=l.customProgramCacheKey.bind(l),v=new Float32Array(c.geometry.attributes.position.count);return i.forEach(({start:p,cols:w,rows:b},g)=>v.fill(-1-g/256,p,p+(b+1)*(w+1))),c.geometry.setAttribute("laid",new He(v,1)),l.onBeforeCompile=(p,w)=>{m.call(l,p,w),p.uniforms.bankTime=a,p.uniforms.uGardenBrush=Ao(),p.fragmentShader=p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
      ${Au(n)}`),p.fragmentShader=fu+p.fragmentShader,p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`
      ${uu}
      float haze=smoothstep(32.,78.,distance(cameraPosition,vSceneWorld));
      outgoingLight=mix(outgoingLight,min(outgoingLight,vStone>.5?vec3(.150,.134,.130):vec3(.32,.33,.19)),haze);
      #include <opaque_fragment>`),p.vertexShader=`attribute float laid; varying float vStone;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vStone=max(0.,-laid);
      `)},l.customProgramCacheKey=()=>h()+"-stones",c}var $g=`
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
`,Jo={f:-1.21,r:-.865,halfF:.568,halfR:.824};function hu(e,t,n,o){let a=qr({lod:!0}),{sin:s,cos:i,hypot:f}=Math,d=(z,D)=>t(e.x+z,e.z+D),u=[-1.435,-.37],A=[-.94,-.3],c=(z,D)=>d(z,D)+.024+.004*s(25*z+10*D)+.005*s(16*D-9*z)+.003*i(39*D+z);function l(z,D){let U=Jo.f+Jo.halfF*(2*D-1)+.03*(2*z-1)+.014*s(z*13+D*4),G=Jo.r+Jo.halfR*(2*z-1)-.03*(2*D-1)+.012*s(17*D+z*3);return ye(U,c(U,G),G)}let m=[];a.grid(24,36,(z,D)=>{let U=l(z,D),G=U.x,H=U.z,P=(W,q,V)=>Math.max(0,Math.min(1,(V-f(G-W,H-q))/(.39*V))),N=.48*P(...u,.29)+.54*P(...A,.117)+.47*P(n.kit.f,n.kit.r-.095,.37)+.6*P(-1.405,-.89,.187);a.point(U,16048049,(1-N)*(.91+.07*s(24*G+H*12)+.04*s(22*H-5*G))),m.push(z,D)});for(let z of[0,1])for(let D=0;D<49;D++){let U=l((D+.5)/49,z),G=(2*z-1)*(.043+.013*s(D*17));a.grid(2,1,(H,P)=>{let N=U.x+P*G,W=U.z+(H-.5)*.017+.01*s(D)*P;a.point(ye(N,c(N,W)-.012*P,W),D%3?14796439:12878945,1-.23*P)})}function h(z,D){let U=-.103+.62*z+.017*s(D*5.2+z*3),G=(D-.5)*4.14+.053*i(z*12),H=Math.max(0,Math.abs(G)-1.57),P=.008*s(25*z+D*4)+.004*i(53*z-D*9),N=.253+.117*U*U+P,W=.272+.148*U*U+P,q=s(Math.max(-1.57,Math.min(1.57,G)))*(N+.034*H),V=n.log.axisY+W*i(G)+U*Math.tan(n.log.pitch);return ye(q,V,U)}let v=[],p=a.grid(36,32,(z,D,U,G)=>{let H=Math.min(G,36-G),P=Math.min(U,32-U),N=H===2||P===2?16771253:H===4?14722638:P<2||H<2?3761253:5344144;a.point(h(z,D),N,.81+.18*i((D-.5)*4.14)+.096*s(z*25+4*D)+.048*i(z*76))});for(let z=0;z<=36;z++)for(let D=0;D<=32;D++)v[p+z*33+D]=[D/32-3,z/36];for(let z of[0,1])for(let D=0;D<30;D++){let U=h((D+.5)/30,z);a.grid(2,1,(G,H)=>{a.point(U.clone().add(ye(.008*H*i(D),-H*(.041+.01*s(D*5)),.012*(G-.5)+.008*s(D)*H)),D%3?15125917:8432293,.88-.2*H)})}let[w,b]=u,g=c(w,b),E=(d(w+.18,b)-d(w-.18,b))/.36,B=(d(w,b+.18)-d(w,b-.18))/.36;function r(z,D,U){let G=D*i(z),H=D*1.065*s(z);return ye(w+G,g+U+G*E+H*B,b+H)}a.grid(16,40,(z,D,U,G)=>{let H=It*z,P=.233*D*(1+.029*s(3*H)+.016*i(5*H)),N=.016+D*D*(.023+.019*s(2*H+.6)+.017*s(H*3));a.point(r(H,P,N),G===16?13080658:15779444,(G%2?.84:1)*(.88+.08*s(11*H)+.13*D)),v[a.mark().vertex-1]=[.233*D-9,1.2*z]});let x=[[.119,.019],[.12,.032],[.116,.064],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],y=0;a.grid(x.length-1,36,(z,D,U,G)=>{let[H,P]=x[G],N=-It*z;!U&&G&&(y+=f(H-x[G-1][0],P-x[G-1][1]));let W=a.point(r(N,H*(1+.027*s(3*N)),P+.003*i(2*N)),G===1||G===2?9913399:15251816,.89+.085*s(N*19)+.08*i(N*5)+.1*D);G>2&&(v[W]=[y-8.7,1.2*z])});for(let z of[-1,1])a.grid(7,2,(D,U)=>{let G=2.53+z*U*.42;a.point(r(G,.115+.021*(D-.5)+.062*U,.061-.017*U+.009*s(5*U)),11227201,.9+.17*s(U*4))});let[I,S]=A,Q=c(I,S)-.003,T=[[.046,0],[.054,.009],[.06,.108],[.062,.111],[.061,.116],[.056,.116],[.055,.094],[.052,.091],[0,.091]];a.grid(T.length-1,24,(z,D,U,G)=>{let[H,P]=T[G],N=-It*z;a.point(ye(I+H*i(N),Q+P,S+H*s(N)),G>=7?9783584:G>=3&&G<=5?3431268:16773072,G<7?.94+.13*i(N)+.06*s(N):.72+.3*i(N))}),a.grid(12,7,(z,D)=>{let U=D*3.6-.24,G=z*It,H=.037+.009*i(G);a.point(ye(I+.009*s(G),Q+.057+H*i(U),S+.054+H*s(U)),16771013,.86+.16*i(G))}),Zg(a,n),e3(a,n.kit,c,v);let M=-1.405,k=-.89;t3(a,M,c(M,k)-.003,k);let C=a.finish("Tea on the fishing bank");C.position.set(e.x,0,e.z),C.castShadow=!0;let R=new Float32Array(C.geometry.attributes.position.count*2).fill(-1);R.set(m),v.forEach((z,D)=>R.set(z,2*D)),C.geometry.setAttribute("blanket",new He(R,2));let _=C.material;o(_);let L=_.onBeforeCompile,F=_.customProgramCacheKey.bind(_);return _.onBeforeCompile=(z,D)=>{L.call(_,z,D),z.uniforms.uTimber=Io(),z.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket;
`+z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket;`),z.fragmentShader=`varying vec2 vBlanket;
`+Yo+$g+z.fragmentShader.replace("#include <color_fragment>",`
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
      }`)},_.customProgramCacheKey=()=>F()+"-blanket",C}function Zg(e,{net:t,log:n}){let{sin:o,cos:a}=Math,s=ye(a(t.up),o(t.up),0),i=ye(0,o(n.pitch),a(n.pitch));i.addScaledVector(s,-i.dot(s)).normalize();let f=s.clone().cross(i),d=ye(t.butt.f,t.butt.y,t.butt.r),u=l=>d.clone().addScaledVector(s,l);e.tube(d,u(t.handle+.045),.017,.012,9791547),e.tube(d,u(.23),.021,.02,6636586);for(let l of[.01,.215,.87,.925,.952])e.tube(u(l),u(l+.012),.022,.022,14265703);let A=t.hoop*.5,c=u(t.handle+A);e.grid(48,8,(l,m,h,v)=>{let p=It*m,w=It*l,b=A+.014*a(w),g=c.clone().addScaledVector(s,b*a(p)).addScaledVector(i,b*o(p)).addScaledVector(f,.014*o(w));e.point(g,v%4===0?15057795:10843200,.87+.21*o(w)+.08*a(3*w))});for(let l of[-1,1])for(let m=0;m<14;m++){let h=(m-6.5)/7,v=Math.sqrt(1-h*h);e.grid(16,1,(p,w)=>{let b=(2*w-1)*v,g=h+(p-.5)*.014,E=.218*(1-b*b-h*h),B=c.clone().addScaledVector(s,A*.7071*(b+g)).addScaledVector(i,A*.7071*(b-g)*l);B.y-=E,e.point(B,l===1?12098153:8874570,.94-.9*E)})}}function e3(e,t,n,o){let{sin:a,cos:s}=Math,i=t.yaw+.27,f=t.f+.012,d=t.r-.095,u=n(f,d),A=(p,w,b)=>{let g=p*s(i)-b*a(i),E=p*a(i)+b*s(i);return ye(f+g,u+w+g*Math.tan(t.tiltF)+E*Math.tan(t.tiltR),d+E)},c=0;function l(p,w,b,g,E,B,r,x=0){let y=[],I=[g,E,B],S=I.indexOf(Math.max(g,E,B)),Q=r!==m&&++c;for(let T of[-.5,.5])for(let M of[-.5,.5])for(let k of[-.5,.5])y.push(A(p+T*g*s(x)-M*E*a(x),w+M*E*s(x)+T*g*a(x),b+k*B));for(let[T,M,k,C,R]of[[0,1,2,3,.82],[4,6,5,7,1],[0,2,4,6,.86],[1,5,3,7,1.05],[2,3,6,7,1.19],[0,4,1,5,.64]])e.face(...[T,M,k,C].map(_=>{let L=e.point(y[_],r,R),F=[_&4?.5:-.5,_&2?.5:-.5,_&1?.5:-.5].map((z,D)=>z*I[D]);return Q&&(o[L]=[F[S]-20-c*.37%5,F[0]+F[1]+F[2]-F[S]+c*.119]),L}))}let m=13542229,h=9852985,v=14064221;l(0,.078,0,.302,.16,.51,7357482),l(0,.164,0,.296,.013,.494,5321250);for(let p of[-1,1]){for(let w=0;w<3;w++)l(.15*p,.038+w*.07,0,.022,.068,.52,[9918519,11627583,11100219][w]);l(.15*p,.217,0,.025,.012,.524,v),l(0,.114,.255*p,.3,.212,.023,h),l(0,.217,.255*p,.3,.014,.025,v),l(.191,.362,p*.249,.041,.298,.028,v,-.23),l(-.163,.105,p*.218,.008,.193,.027,5850170);for(let w of[.038,.165])e.tube(A(-.166,w,p*.218),A(-.172,w,p*.218),.006,.006,m,6);l(.145,.22,.175*p,.038,.025,.056,m)}l(.202,.362,0,.024,.3,.518,h,-.23),l(.221,.508,0,.052,.02,.52,v,-.23),l(-.17,.169,0,.018,.061,.052,m),l(-.182,.173,0,.012,.023,.031,7755321),l(-.012,.2,.018,.276,.058,.013,v);for(let[p,w,b]of[[-.05,-.15,6585974],[.064,-.077,11765842]])for(let[g,E,B,r]of[[.171,.012,.059,v],[.183,.068,.048,b],[.251,.01,.059,v],[.261,.002,.013,5714463]])e.tube(A(p,g,w),A(p,g+E,w),B,B,r,12);for(let p=0;p<3;p++){let w=p*.075-.075;e.tube(A(w,.199,.056),A(w,.199,.216),.006,.006,v,5),e.tube(A(w,.199,.081),A(w,.199,.135),.009,.031,16178867),e.tube(A(w,.199,.135),A(w,.199,.173),.031,.008,p===1?14719551:12273200)}}function t3(e,t,n,o){let{sin:a,cos:s}=Math,i=15785138,f=3693920,d=7619623,u=[[.09,0,f],[.117,.01,f],[.132,.036,i],[.139,.107,i],[.125,.172,i],[.096,.197,i],[.102,.201,f],[.101,.21,f],[.09,.216,i],[.062,.23,i],[0,.235,i]];e.grid(u.length-1,28,(A,c,l,m)=>{let[h,v,p]=u[m],w=-A*It;e.point(ye(t+h*s(w),n+v,o+h*a(w)),p,.91+.16*s(w)+.07*a(2*w))}),e.tube(ye(t,n+.228,o),ye(t,n+.256,o),.015,.019,d),e.blob(t,n+.261,o,.035,.015,.035,d),e.grid(12,12,(A,c)=>{let l=A*It,m=.052-.032*c+.006*c**12;e.point(ye(t-.091-.144*c+.69*m*a(l),n+.073+.13*c-.021*a(It*c)+.73*m*a(l),o+m*s(l)),c>.95?f:i,.92+.14*a(l))}),e.tube(ye(t-.235,n+.203,o),ye(t-.237,n+.205,o),.019,.019,3944484),e.grid(28,8,(A,c)=>{let l=Math.PI*c,m=It*A,h=c>.33&&c<.67,v=h?.017:.006;e.point(ye(t+s(m)*v,n+.15+(.209+v*a(m))*a(l),o+(.132+v*a(m))*s(l)),h?d:f,.91+.22*a(m))})}var uo={log:{len:1.44,r:.24,axisUp:.27,sink:.05},creel:{w:.5,d:.47},kit:{w:.62,d:.8},net:{hoop:.52,handle:.95,handleR:.014,rests:.62},rod:{len:2.6,butt:.12,rest:.62,hang:.32}},sn={creel:{f:-.05,r:-(uo.log.len/2+.4),yaw:.5},kit:{f:-1.05,r:-1.05,yaw:-.55}},Zl=(e,t,n)=>Math.max(t,Math.min(n,e));function mu(e,t,n,o,a,s,i=.09){let f=Math.cos(o),d=Math.sin(o),u=[];for(let[v,p]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let w=v*s/2,b=p*a/2;u.push({lf:w,lr:b,g:e(t+w*f-b*d,n+w*d+b*f)})}let A=(u[1].g+u[2].g-(u[0].g+u[3].g))/(2*s),c=(u[2].g+u[3].g-(u[0].g+u[1].g))/(2*a),l=Zl(Math.atan(A),-i,i),m=Zl(Math.atan(c),-i,i),h=-1/0;for(let v of u)h=Math.max(h,v.g-(v.lf*Math.tan(l)+v.lr*Math.tan(m)));return{f:t,r:n,y:h,yaw:o,tiltF:l,tiltR:m}}function pu(e,t=.02){let n=uo.log,o={},a=(c,l)=>{let m=-1/0;for(let h=0;h<=8;h++){let v=c+(l-c)*h/8;m=Math.max(m,e(0,v))}return m},s=a(-n.len/2,0),i=a(0,n.len/2),f=s+n.axisUp-n.sink,d=i+n.axisUp-n.sink,u=Math.atan2(d-f,n.len/2),A=(f+d)/2;o.log={f:0,r:0,y:A-n.axisUp,pitch:u,axisY:A},o.seat={f:0,r:0,y:A+n.r},o.creel=mu(e,sn.creel.f,sn.creel.r,sn.creel.yaw,uo.creel.w,uo.creel.d),o.kit=mu(e,sn.kit.f,sn.kit.r,sn.kit.yaw,uo.kit.w,uo.kit.d);{let c=uo.net,l=-(n.len/2-c.hoop/2+.13),m=n.r+c.handleR,h=c.rests,v=Math.hypot(h,m),p=h,w=e(-p,l),b=A-w;for(let r=0;r<6;r++)p=Math.sqrt(Math.max(.01,v*v-b*b)),w=e(-p,l),b=A-w;let g=Math.atan2(b,p),E=Math.asin(Zl(m/v,-1,1)),B=g+E;o.net={butt:{f:-p,r:l,y:w},up:B,toward:1,hoop:c.hoop,handle:c.handle,reach:h,contact:{f:-p+h*Math.cos(B),y:w+h*Math.sin(B)}}}{let c=uo.rod,l=.62,m={f:.35,r:l},h={f:1.4,r:l+.28},v=e(m.f,m.r),p=e(h.f,h.r),w={f:m.f-.05,r:m.r-.01,y:v+c.butt},b={f:h.f,r:h.r,y:p+c.rest},g=Math.hypot(b.f-w.f,b.r-w.r),E=b.y-w.y,B=Math.atan2(E,g),r=Math.atan2(b.r-w.r,b.f-w.f),x=Math.hypot(g,E)/c.len,y=S=>{let Q=S*c.len,T=Math.max(0,S-x),M=.06*T*T/(1-x)**2;return{f:w.f+Math.cos(B)*Math.cos(r)*Q,r:w.r+Math.cos(B)*Math.sin(r)*Q,y:w.y+Math.sin(B)*Q-M}};o.rod={butt:w,pitch:B,az:r,atRest:x,len:c.len,at:y,tip:y(1)},o.rests=[m,h].map((S,Q)=>{let T=Math.hypot(S.f-w.f,S.r-w.r)/Math.cos(B)/c.len,M=y(T),k=Q?p:v;return{f:M.f,r:M.r,g:k,u:T,h:M.y-k-(Q?.0105:.0155)}});let I=o.rod.tip;o.float={f:I.f,r:I.r,y:I.y-c.hang},o.line={pts:[I,{f:I.f,r:I.r,y:o.float.y+.14}]}}return o}var{sin:Bt,cos:co,PI:So,min:Hs,max:ta,abs:Ns}=Math,Xo=So*2,kn=(e,t,n)=>new J(e,t,n),Fs=(e,t,n)=>e+(t-e)*n,ea=(e,t,n)=>{let o=Hs(1,ta(0,(n-e)/(t-e)));return o*o*(3-2*o)},gu=0,vu=1,ac=3,e0=4,o3=5,xu=6,t0=7,Sr=uo.log.len/2,n3=uo.log.r,r3=e=>-Sr+.03+.014*Bt(2*e+.6)+.008*Bt(5*e+2),a3=e=>Sr-.026+.01*Bt(4*e)+.006*Bt(9*e+1);function yu(e,t){let n=ta(0,co(t)),o=ta(0,-co(t)),a=ta(0,e),s=ea(2.35,2.05,Ns(t))*ea(-.2,-.12,e)*ea(.62,.56,e),i=1-.75*s,f=ta(ea(-.012,.012,r3(t)-e),ea(-.012,.012,e-a3(t)));return n3+.01*a+.08*a*a+.014*n*ea(-.45,-.1,e)+.024*o*o-.01*f-.009*s*ea(.35,.9,Ns(t))+i*(.005*Bt(3*t+1.3+e*2.1)+.003*Bt(5*t-e*3.4)+(1-f)*.005*Bt(t*23+2.2*Bt(e*7+t*2))*(.4+.6*Bt(e*11+t*5)**2))}var o0={r:.24,rim:.375,lid:.05,stakes:28,rows:29},Cr=e=>{let t=e/o0.rim;return Fs(.176,.214,t)+.064*Bt(So*Hs(1,t**.8))**.9-.006};function s3(e){let t=Ti(),n=e.log.pitch,o=kn(0,Bt(n),co(n)),a=kn(0,co(n),-Bt(n)),s=kn(0,e.log.axisY,0),i=(g,E,B)=>{let r=s.clone().addScaledVector(o,g).addScaledVector(a,B*co(E));return r.x+=B*Bt(E),[r.x,r.y,r.z]},f=e.creel,d=kn(co(f.yaw),Math.tan(f.tiltF),Bt(f.yaw)).normalize(),u=kn(-Bt(f.yaw),Math.tan(f.tiltR),co(f.yaw)).normalize(),A=u.clone().cross(d).normalize(),c=d.clone().cross(A).normalize(),l=c.clone().cross(A),m=(g,E,B)=>{let r=kn(f.f,f.y,f.r).addScaledVector(c,E*co(g)).addScaledVector(A,B).addScaledVector(l,E*Bt(g));return[r.x,r.y,r.z]},h=Math.atan2(-l.x*.85-l.z*-.3,-c.x*.85-c.z*-.3),v=g=>{let E=(Q,T,M)=>{let k=t.count;return t.net(Q,T,M),k};t.id=0,E(g?40:8,g?68:16,(Q,T)=>{let M=Fs(-Sr,Sr,T),k=Q*Xo-So;t.put(i(M,k,yu(M,k)),M,k,gu)});for(let Q of[-1,1])t.id=Q<0?0:1,t.net(g?3:1,g?48:16,(T,M)=>{let k=T*Xo*-Q-So,C=yu(Q*Sr,k)*M;t.put(i(Q*(Sr+.0012*(1-M)*Bt(k*3)),k,C),C*Bt(k),C*co(k),vu)});{let Q=[-.34,2.36,.19],T=kn(...i(-.42,2.36,.6)).sub(kn(...i(...Q))).normalize(),M=i(...Q),k=g?16:6;t.id=2,t.turned(M,[T.x,T.y,T.z],[[0,.06],[.045,.05],[.07,.041],[.11,.037],[.15,.036]],gu,k,C=>1+.05*Bt(3*C+1)),t.id=3,t.turned(M,[T.x,T.y,T.z],[[.15,.036],[.1515,.018],[.151,2e-4]],vu+.5,k)}let{rim:x,stakes:y,rows:I}=o0;t.id=0,t.net(g?6:3,g?28:12,(Q,T)=>{let M=Fs(.004,x,T);t.put(m(-Q*Xo,Cr(M)-.0085,M),Q,T,g?o3:ac+.5)});let S=Q=>x+.01+o0.lid*(1-(Q/.222)**2);if(!g)t.net(3,12,(Q,T)=>{let M=.226*(1-T);t.put(m(-Q*Xo,M,S(M)),Q,T,ac+.5)});else{let Q=(x-.016)/I,T=2,M=2,k=(_,L,F,z,D,U)=>{t.id=_,t.net(T,z,(G,H)=>{let P=G*Xo,N=co(So*(y*G+_)),W=(H-.5)*So,[q,V,O,Y]=F,te=U*N;t.put(m(-P,q(V)+(O?te+.0052*co(W):D*Bt(W)*.5),V+(O?Bt(W)*D*.56:0)+(O?0:te+.005*co(W))),G*q(V)*Xo,H,ac+.49*(.5+.5*N))})};for(let _=0;_<I;_++)k(_,0,[Cr,.01+Q*(_+.5),1,0],y*M,Q,.0042);for(let _=0;_<y;_++){let L=-_/y*Xo;t.id=_,t.cord(Array.from({length:6},(F,z)=>{let D=.004+(x-.004)*z/5;return m(L,Cr(D),D)}),.004,e0,4)}for(let[_,L,F,z]of[[Cr(x)-.001,x+.001,.0068,15],[.224,x+.014,.0056,14]])for(let D=0;D<3;D++)t.id=40+D,t.cord(Array.from({length:73},(U,G)=>{let H=G/72*Xo,P=H*z+D*Xo/3;return m(-H,_+F*.72*co(P),L+F*.72*Bt(P))}),F*.78,e0,3);for(let _=0;_<12;_++){let L=.216-_*.0172;t.id=60+_,t.net(2,y*M,(F,z)=>{let D=F*Xo,U=co(So*(y*F+_)),G=(z-.5)*So,H=ta(.002,L+Bt(G)*.0098);t.put(m(-D,H,S(L)+.0034*U*Hs(1,L/.06)+.0046*co(G)+(L-H)*.3),F*L*Xo,z,ac+.49*(.5+.5*U))})}for(let _=0;_<2;_++)t.id=80+_,t.cord(Array.from({length:33},(L,F)=>{let z=F/32,D=.01+.056*Bt(So*z)**.62,U=(z-.5)*.17,G=z*26+_*So,H=h+So/2,P=.0052*co(G),N=S(Ns(U))-.008+D+.0052*Bt(G);return m(H+Math.atan2(P,U),Math.hypot(U,P),N)}),.0052,e0,5);let C=(_,L,F,z)=>{t.id=z;let D=_.length-1,U=0,G=_.map(H=>kn(...H));t.net(D,5,(H,P,N,W)=>{let q=G[Hs(D,W+1)].clone().sub(G[ta(0,W-1)]).normalize(),V=kn(f.f,f.y+.2,f.r),O=G[W].clone().sub(V);O.addScaledVector(q,-O.dot(q)).normalize();let Y=q.clone().cross(O);!N&&W&&(U+=G[W].distanceTo(G[W-1]));let[te,ee]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][N],ae=G[W].clone().addScaledVector(Y,te*L).addScaledVector(O,ee);t.put([ae.x,ae.y,ae.z],U,te,F)})},R=[];for(let _=0;_<=26;_++){let L=Fs(-.222,.222,_/26);R.push(m(L<0?h+So:h,Ns(L),S(Ns(L))+.0105))}for(let _ of[-.017,0,.02,.045,.073,.099,.121]){let L=x-_;R.push(m(h,Cr(Hs(L,x))+(_<.005?.015:.0118)+(_>.11?.003:0),L))}C(R,.0135,xu,0);{let _=x-.063,L=Cr(_)+.015,F=.0205/L,z=[[-F,-.0125],[F,-.0125],[F,.0125],[-F,.0125],[-F,-.0125]];t.id=0,t.cord(z.map(([D,U])=>m(h+D,L,_+U)),.0021,t0,6),t.cord([[-F*.1,.0125],[0,0],[F*.05,-.014]].map(([D,U])=>m(h+D,L+.0022,_+U)),.0014,t0,5)}C(Array.from({length:41},(_,L)=>{let F=L/40,z=h+Fs(-1.62,1.5,F),D=x-.017-.225*Bt(So*F)**.75-.018*F;return m(z,Cr(D)+.011+.006*Bt(So*F),D)}),.0125,xu,1);for(let[_,L]of[[h-1.62,x-.017],[h+1.5,x-.035]])t.id=1,t.cord(Array.from({length:17},(F,z)=>{let D=z/16*Xo;return m(_+co(D)*.0165/.22,Cr(L)+.0125,L+Bt(D)*.0165)}),.0023,t0,6)}};v(!0);let p=t.index.length;v(!1);let w=t.mesh("","",null,"","").geometry,b=w.index.array;return{geometry:w,near:new He(b.slice(0,p),1),far:new He(b.slice(p),1)}}function wu(e,t,n){let{geometry:o,near:a,far:s}=s3(t),i=new it({side:lt,fog:!0});o.setIndex(a),i.name="log-and-creel",n(i);let f=i.onBeforeCompile,d=i.customProgramCacheKey.bind(i);i.onBeforeCompile=(A,c)=>{f.call(i,A,c),A.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCamp = vec4(made, own); vCampAt = position; vCampN = normal;`),A.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+i3+A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},i.customProgramCacheKey=()=>d()+"|log-and-creel";let u=new Ie(o,i);return u.name="The log and the creel",u.position.set(e.x,0,e.z),u.castShadow=!0,u.receiveShadow=!1,u.userData.lod={near:a,far:s,on:"near"},u}var i3=`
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
    float to = -${(Sr-.03).toFixed(3)} + .014 * sin(2. * a + .6) + .008 * sin(5. * a + 2.), from_ = ${(Sr-.026).toFixed(3)} + .010 * sin(4. * a) + .006 * sin(9. * a + 1.), edge = max(to - x, x - from_) + ragged * .35; if (stub > .5) edge = -.2;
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
`;var St={x:42.45,z:-12.6},Tn={x0:St.x-4.5,x1:St.x+9.5,z0:St.z-12,z1:St.z+12},Eu=uo.log.len/2,cn={f:.42,r:.32,w:.28},n0={f:2.6,r:.15,w:.45},Ps=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,c3=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${St.x.toFixed(3)}, ${St.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-Eu).toFixed(3)}), vec2(0.0, ${Eu.toFixed(3)})) - ${(uo.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${Ps(sn.creel)}), dKit = length(q - ${Ps(sn.kit)});
  float dPath = stationSeg(q, vec2(${cn.f}, 0.0), vec2(${n0.f}, ${n0.r})) - ${n0.w};
  vec2 rug = abs(q - ${Ps(Jo)}) - vec2(${Jo.halfF}, ${Jo.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${cn.f}, ${-cn.r}), vec2(${cn.f}, ${cn.r})) - ${cn.w},
              min(dRug,min(dCreel - ${(uo.creel.w/2+.02).toFixed(3)}, dKit - ${(uo.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,r0=(e,t,n,o,a,s)=>{let i=a-n,f=s-o,d=Math.max(0,Math.min(1,((e-n)*i+(t-o)*f)/(i*i+f*f)));return Math.hypot(e-n-i*d,t-o-f*d)};function l3(e,t){let n=r0(e,t,cn.f,-cn.r,cn.f,cn.r)-cn.w,o=r0(e,t,-.21,.55,2.3,-.09)-.18,a=r0(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,a)+.08)/.5)))}var f3="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",bu="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",Bu="// STATION_ROOT_SCALE";function Iu({scene:e,light:t,water:n=.02,time:o={value:0}}){let a=(E,B,r)=>new J(St.x+E,B,St.z+r),s=[],f=Math.ceil((Tn.x1-Tn.x0)/.5),d=Math.ceil((Tn.z1-Tn.z0)/.5),u=Array.from({length:f*d},()=>[]),A=(E,B)=>[Math.floor((E-Tn.x0)/.5),Math.floor((B-Tn.z0)/.5)];function c(E){let B=E.geometry.attributes.position,r=E.geometry.index;if(!B)return;E.updateWorldMatrix(!0,!1);let x=[new J,new J,new J],y=r?r.count:B.count;for(let I=0;I<y;I+=3){for(let F=0;F<3;F++)x[F].fromBufferAttribute(B,r?r.getX(I+F):I+F).applyMatrix4(E.matrixWorld);let S=Math.min(x[0].x,x[1].x,x[2].x),Q=Math.max(x[0].x,x[1].x,x[2].x),T=Math.min(x[0].z,x[1].z,x[2].z),M=Math.max(x[0].z,x[1].z,x[2].z);if(Q<Tn.x0||S>Tn.x1||M<Tn.z0||T>Tn.z1)continue;let k=s.length;s.push(x.map(F=>[F.x,F.y,F.z]));let[C,R]=A(S,T),[_,L]=A(Q,M);for(let F=Math.max(0,C);F<=Math.min(f-1,_);F++)for(let z=Math.max(0,R);z<=Math.min(d-1,L);z++)u[z*f+F].push(k)}}function l(E,B,r=!1){let[x,y]=A(E,B);if(x<0||y<0||x>=f||y>=d)return r?n:null;let I=-1/0,S=1/0,Q=n;for(let T of u[y*f+x]){let[M,k,C]=s[T],R=(k[2]-C[2])*(M[0]-C[0])+(C[0]-k[0])*(M[2]-C[2]);if(Math.abs(R)>1e-12){let _=((k[2]-C[2])*(E-C[0])+(C[0]-k[0])*(B-C[2]))/R,L=((C[2]-M[2])*(E-C[0])+(M[0]-C[0])*(B-C[2]))/R,F=1-_-L;_>=-1e-6&&L>=-1e-6&&F>=-1e-6&&(I=Math.max(I,_*M[1]+L*k[1]+F*C[1]))}if(r)for(let _ of s[T]){let L=(_[0]-E)**2+(_[2]-B)**2;L<S&&(S=L,Q=_[1])}}return I>-1/0?I:r?Q:null}let m=(E,B)=>l(E,B,!0),h=(E,B=16777215)=>{let r=new it({map:E,color:B,side:lt,fog:!0});return t(r),r},v=(E,B)=>{let r=[],x=[],y=[],I=[],S=new J,Q=new xr;for(let C of B)C.updateMatrixWorld(!0),C.traverse(R=>{if(!R.isMesh)return;let{position:_,normal:L}=R.geometry.attributes,F=r.length/3,z=R.material.color;Q.getNormalMatrix(R.matrixWorld);for(let D=0;D<_.count;D++)r.push(...S.fromBufferAttribute(_,D).applyMatrix4(R.matrixWorld)),x.push(...S.fromBufferAttribute(L,D).applyMatrix3(Q).normalize()),y.push(z.r,z.g,z.b);for(let D of R.geometry.index.array)I.push(F+D);R.geometry.dispose()});let T=new at;T.setIndex(I),T.setAttribute("position",new _e(r,3)),T.setAttribute("normal",new _e(x,3)),T.setAttribute("color",new _e(y,3));let M=h(null);M.vertexColors=!0;let k=new Ie(T,M);return k.name=E,k},p=new Wt;p.name="fishing_station";async function w(){if(!s.length)return console.warn("station: no turf sampled round the seat"),null;let E=pu((F,z)=>m(St.x+F,St.z+z),n);p.add(g.seat=wu(St,E,t));let B=DA({material:F=>new it({...F,fog:!0}),light:t});B.draw((F,z)=>{let D=E.rod.at(F);return z.set(St.x+D.f,D.y,St.z+D.r)});let r=new Wt,x=new it({color:7230779}),y=E.rod.az,I=new J(-Math.sin(y),0,Math.cos(y));for(let F of E.rests){let z=a(F.f,F.g+F.h,F.r),D=new Ie(new qt(.011,.014,F.h+.1,6),x);D.position.copy(z).add(new J(0,-(F.h+.1)/2,0)),r.add(D);for(let U of[-1,1]){let G=new J(0,1,0).addScaledVector(I,U*.75).normalize(),H=new Ie(new qt(.006,.009,.07,5),x);H.position.copy(z).addScaledVector(G,.035),H.quaternion.setFromUnitVectors(new J(0,1,0),G),r.add(H)}}let S=new vA(new at().setFromPoints(E.line.pts.map(F=>a(F.f,F.y,F.r))),new gA({color:15920868,transparent:!0,opacity:.8,fog:!0})),Q=new Wt,T=new Ie(new wr(1,18,12),new it({color:16052195}));T.scale.set(.03,.065,.03),T.position.y=0;let M=new Ie(new qt(.006,.009,.075,8),new it({color:14704687}));M.position.y=.1,Q.add(T,M),Q.position.copy(a(E.float.f,E.float.y,E.float.r));let k=B.group.children[0];B.group.remove(k);let C=v("rod_fittings",[B.group,Q]),R=v("rod_rests",[r]);for(let F of[k,C,R])F.castShadow=!0;k.frustumCulled=!0,p.add(k,C,R,S),g.resting=[k,C,S];let _=[],L=[];for(let F of s){let z=F.map(D=>l3(D[0]-St.x,D[2]-St.z));if(!(Math.max(...z)<.01&&!F.some(D=>Math.abs(D[0]-St.x)<2.2&&Math.abs(D[2]-St.z)<2.1)))for(let D=0;D<3;D++)_.push(F[D][0],F[D][1]+.012,F[D][2]),L.push(z[D])}if(_.length){let F=new at;F.setAttribute("position",new _e(_,3)),F.setAttribute("aWorn",new _e(L,1)),F.computeVertexNormals();let z=new it({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(z);let D=z.onBeforeCompile,U=z.customProgramCacheKey.bind(z);z.onBeforeCompile=(H,P)=>{D.call(z,H,P),H.vertexShader=`attribute float aWorn; varying float vWorn; varying vec2 vWornXZ;
`+H.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz;`),H.fragmentShader=`varying float vWorn; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+H.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${St.x},${St.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${Ps(Jo)}) - vec2(${Jo.halfF},${Jo.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${Ps(sn.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact);`)},z.customProgramCacheKey=()=>U()+"|worn";let G=new Ie(F,z);G.renderOrder=1,p.add(G)}return g.picnic=hu(St,m,E,t),p.add(du(St,m,n,t,o),g.picnic),e.add(p),g.picnic.updateWorldMatrix(!0,!1),g.layout=E,console.info(`station: seat ${E.seat.y.toFixed(2)} m (${(E.seat.y-m(St.x,St.z)).toFixed(2)} over the turf), log pitched ${(E.log.pitch*57.3).toFixed(1)} deg, net at ${(E.net.up*57.3).toFixed(0)} deg, rod ${(E.rod.pitch*57.3).toFixed(0)} deg, ${s.length} turf triangles`),E}function b(E,B=()=>null){let r=0,x=(I,S)=>{if(!I||I.userData.station)return;I.userData.station=!0;let Q=I.onBeforeCompile,T=I.customProgramCacheKey.bind(I);I.onBeforeCompile=(M,k)=>{Q.call(I,M,k);for(let[C,R]of S){if(!M.vertexShader.includes(C)){console.warn("station: meadow anchor missing in",I.name||I.type,C);continue}M.vertexShader=M.vertexShader.replace(C,C+R)}M.vertexShader=c3+M.vertexShader,S[0][0]===Bu&&M.fragmentShader?.includes("vEntryRest")&&(M.fragmentShader=M.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${St.x}, ${St.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},I.customProgramCacheKey=()=>T()+"|station",I.needsUpdate=!0,r++},y=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return E.traverse(I=>{if(!I.isMesh)return;let S=I.material?.name||"";if(/blade/i.test(S))for(let Q of[I.material,B(I.material)])x(Q,[[Bu,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[f3," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(S)&&(x(I.material,[[bu,y]]),x(I.customDepthMaterial,[[bu,y]]))}),r}let g={sampleGround:c,build:w,clearMeadow:b,ground:m,turfAt:l,group:p,layout:null,resting:[],SEAT:St,footprint:{...St,rug:Jo,creel:sn.creel}};return g}var Cu=`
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
`;var{sin:Su,cos:a0,tan:A3,abs:u3,min:sc,max:d3}=Math,zt=(e,t,n)=>new J(e,t,n),Za=.3176,ic=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),Mu=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Zn={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},Mr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},Jt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},er={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},h3=90,m3=Er;function Qu(e=zt(1,1,1),t=!1,n=()=>Jt.foot){let{piece:o,bolt:a,mesh:s}=Da(e,t,h3),i=zt(1,0,0),f=zt(0,a0(Za),-Su(Za));ic.forEach((c,l)=>o(1+l,zt(-c.l+.004*l,c.y,c.z),zt(c.l-.003*l,c.y,c.z),zt(0,0,1),c.w,c.t,{r:.014,rows:26,dark:(m,h,v,p)=>{let w=p>.3?l<2:p<-.3?l>0:!1,b=(h+c.t)/(2*c.t);return(w?1-.72*sc(1,b*1.8):1)*(h>0?.72:1)}})),Mu.forEach((c,l)=>o(4+l,zt(-c.l,c.y,c.z),zt(c.l,c.y,c.z),f,c.w,c.t,{r:.014,rows:l?26:46,dark:(m,h,v,p)=>p<-.3&&l<2?.62:p>.3&&l>0?.8:1}));for(let c of[-1,1]){let l=A3(Za),m=h=>zt(c*Zn.x,h,Zn.z0-l*1.013*h);o(c>0?7:8,m(Zn.y[0]),m(Zn.y[1]),i,Zn.w,Zn.t,{rows:14,r:.013,dark:(h,v,p,w,b)=>((Zn.y[0]+Zn.y[1])/2+p*a0(Za)<-.1?.72:1)*(b<-.3||b>.3?1:.94)}),o(c>0?9:10,zt(c*Mr.x,Mr.y,Mr.z[0]),zt(c*Mr.x,Mr.y,Mr.z[1]),i,Mr.w,Mr.t,{rows:8,dark:()=>.62}),Jt.z.forEach(([h,v],p)=>{let w=B=>zt(c*Jt.x,B,h+v*(Jt.from-B)),b=()=>{let B=Jt.foot;for(let r=0;r<4;r++)B=d3(Jt.foot-.6,sc(Jt.foot,n(c*Jt.x,h+v*(Jt.from-B))-.05));return B},g=b(),E=w(Jt.top).distanceTo(w(g))/2;o(11+p*2+(c>0?0:1),w(Jt.top),w(g),i,Jt.w,Jt.t,{rows:8,r:.013,dark:(B,r,x)=>.66+.34*sc(1,(x+E)/.1)})}),o(c>0?15:16,zt(c*er.x,er.y,er.z[0]),zt(c*er.x,er.y,er.z[1]),i,er.w,er.t,{rows:7,r:.01,caps:[0,0],dark:(h,v,p)=>.7+.3*sc(1,(.2875-u3(p)-.055)/.05)})}let d=0,u=zt(0,Su(Za),a0(Za));for(let c of[-1,1]){for(let[l,m]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let h of m)a(zt(c*(.872+.006*m3(d)),ic[l].y+ic[l].t-4e-4,ic[l].z+h),zt(0,1,0),d++);Mu.forEach((l,m)=>{for(let h of m<2?[-.055,.055]:[0])a(zt(c*Zn.x,l.y,l.z).addScaledVector(f,h).addScaledVector(u,l.t-4e-4),u,d++)});for(let l of[-.288])for(let[m,h]of Jt.z)a(zt(c*(Jt.x+Jt.w-4e-4),l,m+h*(Jt.from-l)),zt(c,0,0),d++);for(let l of[-.119,.426])a(zt(c*(Jt.x+Jt.w-4e-4),er.y,l),zt(c,0,0),d++)}let A=s();return A.computeBoundingSphere(),A.boundingBox=new pt(zt(-1.081,-.841,-.567),zt(1.08,.839,.564)).applyMatrix4(new tt().makeScale(1/e.x,1/e.y,1/e.z)),A}var Ru=za+`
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
`;function ku(e,t,n,o,a){e.onBeforeCompile=s=>{Object.assign(s.uniforms,{uBenchSun:t,uBenchLive:a,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),s.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Ru+o+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-v480"}function cc(e,t,n){let{x:o,z:a,plate:s,arm:i,hood:f,glass:d,cage:u,foot:A,end:c}=t;e.userData.lantern=t;let l=e.onBeforeCompile,m=e.customProgramCacheKey.bind(e),h="-lantern-v647-"+JSON.stringify(t),v=Math.tan(Math.PI/(n?6:8)).toFixed(7);e.customProgramCacheKey=()=>m()+h,e.onBeforeCompile=(p,w)=>{l(p,w),p.uniforms.uGardenBrush=Ao(),p.vertexShader=`varying vec4 vLantern;
`+p.vertexShader.replace("#include <project_vertex>",`
      vLantern=vec4(0.);
      if(gl_VertexID>=${s} && gl_VertexID<${c}){
        float part=gl_VertexID<${i}?1.:gl_VertexID<${f}?2.:gl_VertexID<${d}?3.:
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
      #include <opaque_fragment>`)}}var p3=[2.377,1.745,-8.098],g3=e=>e.toFixed(3),es=`
vec3 porchLight(vec3 p,vec3 n,float away){
  vec3 to=vec3(${p3.map(g3).join(",")})-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away));
}
`;var{abs:oa,sin:ts,cos:Tu,pow:Du,max:Gs}=Math;function zu(e){let t=0;for(let n=0;n<e.count;n++){if(oa(e.getY(n))>.002)continue;let o=e.getX(n),a=e.getZ(n),s=xt.x[o<0?0:1],i=xt.z[a<0?0:1];oa(o-s)>.17||oa(a-i)>.13||(e.setX(n,s+(o<0?.082:-.082)),e.setZ(n,i+(a<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function _u(e,t,n){let i=[],f=[],d=[];function u(h,v,p,w,b){let g=h*e*.5,E=v*n*.5,B=oa(g),r=oa(E),x=.082,y=Gs(0,B-e*.5+x),I=Gs(0,r-n*.5+x),S=1-x/Gs(x,Math.sqrt(y*y+I*I)),Q=Math.exp(-10*(g-.034)*(g-.034)),T=Du(Gs(0,v),6),M=(U,G)=>Gs(0,1-oa(g-U)/G),k=T*(.023*M(-.49,.094)+.012*M(-.254,.042)+.027*M(.49,.061)+.009*M(.394,.092)),C=.0029*ts(17*g+7*E)+.002*ts(4*g-22*E+.7),R=Du(oa(h),6),_=t*.5-w+C-.007*Q-.003*T-k*b,L=.0023*Tu(32*g+3*E)+.003*ts(12*g+7*E),F=g-h*(p+y*S)-h*R*(.006+.008*Tu(14*E)+.002*ts(19*E+_*74)),z=E-v*(p+I*S)-T*(.006+.01*Q+L+k*b*.69);i.push(F,_,z);let D=(.94+.027*ts(16*g+3*v)+.034*ts(3*g-8*E)+Q*.106)*(1-.27*k/.024)*(1+.092*b);return f.push(.52*D,.437*D,.32*D),i.length/3-1}for(let h=0;h<=16;h++)for(let v=0;v<=36;v++){let p=u(2*v/36-1,2*h/16-1,.034,0,0);!v||!h||(v===1&&h===1||v===36&&h===16?d.push(p-37-1,p-1,p,p-37-1,p,p-37):d.push(p-37-1,p-1,p-37,p-37,p-1,p))}let A=[];for(let h=0;h<36;h++)A.push(h);for(let h=0;h<16;h++)A.push(h*37+36);for(let h=36;h>0;h--)A.push(592+h);for(let h=16;h>0;h--)A.push(h*37);let c=A;for(let[h,v,p]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let w=A.map(b=>u(2*(b%37)/36-1,2*Math.floor(b/37)/16-1,h,v,p));for(let b=0;b<w.length;b++){let g=(b+1)%w.length;d.push(c[b],c[g],w[b],c[g],w[g],w[b])}c=w}let l=u(0,0,0,t,0);for(let h=0;h<c.length;h++)d.push(c[h],c[(h+1)%c.length],l);let m=new at;return m.setAttribute("position",new _e(i,3)),m.setAttribute("color",new _e(f,3)),m.setIndex(d),m.computeVertexNormals(),m}function Lu(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=Ao(),o.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var Fu=`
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
}`;var v3=`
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
}`,x3=`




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
}`;function lc(e,t,n,o,a,s=null,i=!1){let f=i&&e.userData?.lantern;e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uGardenSun:t,uGardenLive:a,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),i&&(d.uniforms.uTimber=Io(),d.vertexShader=`varying vec3 vPlank;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),d.fragmentShader=`uniform mat4 modelMatrix;
`+es+Yo+Fu+x3+v3+`varying vec3 vPlank;
`+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vPlank.z< -7.766&&vPlank.z> -8.72&&abs(vPlank.x-1.466)<.951&&vPlank.y<.254){
          diffuseColor.rgb=stepOak(vPlank,diffuseColor.rgb);
        }else if(vPlank.z < -7.5 && vPlank.y>.26${f?" && vLantern.w<.5":""}){
          vec2 cut, along=rearGrain(vPlank,cut);
          #ifdef USE_MAP
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))diffuseColor.rgb=wornOak(diffuseColor.rgb,texture2D(map,vMapUv,3.1).rgb*diffuse,vMapUv,vPlank,vGardenNormal);
          else
          #endif
          diffuseColor.rgb=timberFinish(diffuseColor.rgb,along,cut.x)*cut.y;
        }`)),i&&(d.uniforms.uGardenBrush=Ao()),s&&(d.uniforms.uSillFlowerDetail={value:s},d.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),d.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+d.fragmentShader),d.vertexShader=d.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),d.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+d.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),d.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+o+d.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uGardenSun,uGardenLive));
      float facing=sceneFacing(vGardenNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uGardenLive);
      outgoingLight=diffuseColor.rgb*(.72+.60*facing*visibility)*sceneShadowContrast(facing*visibility);
      ${i?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${s?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!s+"-"+i,f&&cc(e,f,!1)}var y3=`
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
`;function Hu(e,t,n,o){let a=e.onBeforeCompile,s=e.customProgramCacheKey.bind(e);e.onBeforeCompile=i=>{a(i),e.isMeshDepthMaterial||n1(i),Object.assign(i.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:n,uSillWorldToLocal:{value:o}}),i.vertexShader=y3+i.vertexShader,i.vertexShader=i.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),i.vertexShader=i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>s()+"-sill-wind-v369g"}var w3=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp","tree"],E3=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),b3=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookon")||"").split(",").filter(Boolean):[]),B3=new Set(["tree"]),oo=new Set(w3.filter(e=>!E3.has(e)&&(!B3.has(e)||b3.has(e)))),Nu=[...oo].map(e=>{let t="LOOK_"+e.toUpperCase();return`#ifndef ${t}
#define ${t}
#endif
`}).join("");var na=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }


float hwNear(){
  float d=1./gl_FragCoord.w;
  return .104*(1.-smoothstep(60.,65.,d))+.77*(1.-smoothstep(9.,44.,d));
}
`,Qr=16,ln={rect:{value:Array.from({length:Qr},()=>new vt(0,0,-1,-1))},wall:{value:new Float32Array(Qr).fill(-9)},kind:{value:new Float32Array(Qr)},n:0};function Pu(e,t=!1,n=-3.52,o=1.47){if(ln.n>=Qr)return;let a=e.max.x-e.min.x,s=e.max.z-e.min.z,i=ln.n++;s<a?(ln.rect.value[i].set(e.min.x,e.min.y,e.max.x,e.max.y),ln.wall.value[i]=e.min.z>n?0:1):(ln.rect.value[i].set(-e.max.z,e.min.y,-e.min.z,e.max.y),ln.wall.value[i]=e.min.x<o?2:3),ln.kind.value[i]=t?1:0}var Gu=`uniform vec4 uHwOpen[${Qr}]; uniform float uHwOpenWall[${Qr}], uHwOpenKind[${Qr}];
`,Uu=`{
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
    for(int i=0;i<${Qr};i++){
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
}`,Wu=`{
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
}`,Ou=`{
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
}`,qu=`{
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
}`,I3=`
vec3 oiledPlank(vec3 c,float mean,vec2 p,float id,float fine){
  float art=clamp(dot(c,vec3(.2126,.7152,.0722))/mean,.30,1.45), shift=17.*id;
  float sway=.010*sin(p.y*2.3+id*1.9)+.006*hwNoise(vec2(p.y*3.1,id*5.));
  float figure=hwNoise(vec2((p.x+sway)*46.+shift,p.y*.9+id*3.)), pores=hwNoise(vec2((p.x+sway)*620.+shift,p.y*9.)), wash=hwNoise(vec2(p.x*9.+shift,p.y*1.7+id));
  vec3 oak=mix(vec3(.300,.098,.022),vec3(.640,.270,.072),clamp(.62+.30*(figure-.5)+.26*(wash-.5)+.26*(hwNoise(vec2(id*7.3,2.1))-.5),0.,1.));
  oak*=1.-.12*fine*smoothstep(.62,.92,pores);
  return oak*1.4*mix(1.,art,.34);
}
`,C3=`{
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
}`;function Vu(e,t){let n=new Fe(t.x[1]-t.x[0],t.side*(t.y[1]-t.y[0])),o=`
  if(vDoorEye.z*uDoorSize.y>0.)diffuseColor.rgb*=1.+3.4*porchLight(vec3(${t.x[0].toFixed(3)}+vMapUv.x*uDoorSize.x,${t.y[1].toFixed(3)}-vMapUv.y*abs(uDoorSize.y),-7.700),vec3(0.,0.,-1.),1./gl_FragCoord.w);`;e.onBeforeCompile=a=>{a.uniforms.uTimber=Io(),a.uniforms.uDoorSize={value:n},a.vertexShader=`varying vec3 vDoorEye;
`+a.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 fromLeaf=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
      vDoorEye=vec3(dot(fromLeaf,normalize(modelMatrix[0].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[1].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[2].xyz)));`),a.fragmentShader=`varying vec3 vDoorEye; uniform vec2 uDoorSize;
`+(t.side<0?es:"")+Yo+na+I3+a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+C3+(t.side<0?o:""))},e.customProgramCacheKey=()=>"door-light-v647-"+t.side}var Ku=oo.has("house");function Yu(e,t,n,o,a,s,i=!1){let f=d=>new t.Color(...d.map(u=>u/255)).convertSRGBToLinear();e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uChimneySun:n,uChimneyLive:s,uChimneyLit:{value:f(i?[103,106,98]:Ku?[152,120,92]:[169,155,128])},uChimneyShade:{value:f(i?[43,47,43]:Ku?[54,41,26]:[49,54,45])},uChimneyMedian:{value:f(i?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),d.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),d.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+na+a+d.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${i?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${i?"":qu}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"weathered-chimney-v568-plain-"+i}var Fo=.05,tr=800,os=720,ns=-12,Us=-20,{smoothstep:ju}=Qt;function Ws(e,t){return(t===2?.1:.16)*Math.sin(.38*e+t*2.1)+.05*Math.sin(e*1.05+.7)}function Os(e,t){return t===1?.34+.07*Math.sin(e*.5+1):t===2?.68+.09*Math.sin(.45*e+2):.52+.1*Math.sin(.42*e+.4)}function Ju(e){let t=367,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=new Float32Array(tr*os*2);function a(u,A,c,l,m){let h=(u-ns)/Fo-.5,v=(A-Us)/Fo-.5;for(let p=Math.max(0,Math.ceil(v-11));p<=Math.min(os-1,v+11);p++)for(let w=Math.max(0,Math.ceil(h-11));w<=Math.min(tr-1,h+11);w++){let b=(w-h)*Fo,g=(p-v)*Fo,E=b*c+g*l,B=g*c-b*l,r=1-E*E*20-B*B*64,x=1-E*E*3.45-B*B*5.4,y=2*(p*tr+w);r>0&&(o[y]+=m*r*r),x>0&&(o[y+1]+=m*x*x)}}for(let[u,A]of e.entries()){let c=0,l=A.slice(1).map(([v,p],w)=>{let[b,g]=A[w],E=v-b,B=p-g,r=Math.hypot(E,B);return c+=r,{x:b,z:g,u:E/r,v:B/r,start:c-r,end:c}}),m=[132,48,138][u],h=[4.3,3.1,1.35][u];for(let v=0;v<m;v++){let p=v%9===0,w=(n()+n()+n()-1.5)*.78+(p?(v%2?1:-1)*1.13:0),b=6.283*n(),g=.51+.21*n(),E=v%2?1:-1,B=0,r=c-n()**2*h;for(let x=n()*g;x<r;x+=g+.11*(n()-.5)){for(;x>l[B].end;)B++;let y=l[B],I=x-y.start,S=u===1?0:1-ju(x,.15,2.2),Q=Os(x,u)+.3*S,T=w+.19*Math.sin(b+x*1.12)+.13*(n()-.5),M=Ws(x,u)+Q*T+E*(.068+.042*n()),k=y.x+I*y.u-M*y.v,C=y.z+I*y.v+M*y.u;a(k,C,y.u,y.v,(p?.72:1)*(1-ju(x,r-.85,r))),E=-E}}}let s=new Uint8Array(o.length);for(let u=0;u<o.length;u+=2)o[u+1]&&(s[u]=Math.round(255*(1-Math.exp(-.154*o[u]))),s[u+1]=Math.round(255*(1-Math.exp(-.027*o[u+1]))));for(let u=Math.floor((11-Us)/Fo);u<os;u++){let A=Us+(u+.5)*Fo;for(let c=Math.floor((9-ns)/Fo);c<(12-ns)/Fo;c++){let l=ns+(c+.5)*Fo,m=U1(l,A);if(!m)continue;let h=2*(u*tr+c);s[h]=Math.max(s[h],Math.round(255*.73*m)),s[h+1]=Math.max(s[h+1],Math.round(255*.84*Math.sqrt(m)))}}o=null;let i=new Ko(s,tr,os,gr);i.minFilter=i.magFilter=Ut,i.needsUpdate=!0;let f=new vt(ns,Us,Fo*tr,Fo*os);function d(u,A,c=0){let l=(u-ns)/Fo-.5,m=(A-Us)/Fo-.5,h=Math.floor(l),v=Math.floor(m);if(h<0||v<0||h>=tr-1||v>=os-1)return 0;let p=(v*tr+h)*2+c,w=p+2*tr;return((s[p]*(1-l+h)+s[p+2]*(l-h))*(1-m+v)+(s[w]*(1-l+h)+s[w+2]*(l-h))*(m-v))/255}return{texture:i,frame:f,sample:d}}var Xu=oo.has("ground"),$u=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],Zu=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],ed=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function S3(e,{N:t,x0:n,z0:o,cw:a,ch:s}){let f=7.839999999999999;for(let d of[$u,ed,Zu])for(let u=1;u<d.length;u++){let[A,c]=d[u-1],[l,m]=d[u],h=l-A,v=m-c,p=h*h+v*v,w=Math.max(0,Math.floor((Math.min(A,l)-2.8-n)/a)),b=Math.min(t-1,Math.ceil((Math.max(A,l)+2.8-n)/a)),g=Math.max(0,Math.floor((Math.min(c,m)-2.8-o)/s)),E=Math.min(t-1,Math.ceil((Math.max(c,m)+2.8-o)/s));for(let B=g;B<=E;B++){let r=o+B*s-c;for(let x=w;x<=b;x++){let y=n+x*a-A,I=Math.max(0,Math.min(1,(y*h+r*v)/p)),S=y-I*h,Q=r-I*v,T=S*S+Q*Q;if(T>=f)continue;let M=(B*t+x)*4;e[M]=Math.max(e[M],Math.round(255*(1-rs(1.6,2.8,Math.sqrt(T)))))}}}}var rs=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function M3(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function s0(e,t,n,o=0,a=0){let{N:s,x0:i,z0:f,cw:d,ch:u}=e;function A(h,v,p,w){let b=new Int32Array(s),g=new Float64Array(s),E=Math.floor(h*p+w);for(let B=0;B<s;B++){let r=(h+B*v)*p+w,x=Math.floor(r),y=r-x;b[B]=x-E,g[B]=y*y*(3-2*y)}return{first:E,index:b,weight:g,n:b[s-1]+2}}let c=A(i,d,t,o),l=A(f,u,n,a),m=new Float64Array(c.n*l.n);for(let h=0;h<l.n;h++)for(let v=0;v<c.n;v++)m[v+h*c.n]=M3(c.first+v,l.first+h);return(h,v)=>{let p=c.index[h]+l.index[v]*c.n,w=c.weight[h],b=l.weight[v],g=m[p]*(1-w)+m[p+1]*w,E=m[p+c.n]*(1-w)+m[p+c.n+1]*w;return g*(1-b)+E*b}}function Q3({N:e,cw:t,ch:n,h:o},a,s,i){let f=(t+n)*.25,d=Math.max(t,n);for(let u=0,A=0;u<e;u++)for(let c=0;c<e;c++,A++){let l=i[A]-s[A],m=Math.abs(l),h=l-Math.sign(l)*Math.min(f,m*.5);if(m<2*d&&c>0&&c<e-1&&u>0&&u<e-1){let v=(o[A+1]-o[A-1])/(2*t),p=(o[A+e]-o[A-e])/(2*n),w=Math.sqrt(v*v+p*p);if(w>.001){let b=Math.max(-m,Math.min(m,(a-o[A])/w));h+=(b-h)*(1-rs(d,2*d,m))}}i[A]=Math.max(-8,Math.min(8,h))}return i}function td(e,t=.02,n={}){let{N:o,x0:a,z0:s,cw:i,ch:f,h:d}=e,u=Math.hypot(i,f),A=B=>{let r=new Float32Array(o*o);for(let x=0;x<o*o;x++)r[x]=B(x)?1e9:0;for(let x=0;x<o;x++)for(let y=0;y<o;y++){let I=x*o+y;if(!r[I])continue;let S=r[I];y>0&&(S=Math.min(S,r[I-1]+i)),x>0&&(S=Math.min(S,r[I-o]+f),y>0&&(S=Math.min(S,r[I-o-1]+u)),y<o-1&&(S=Math.min(S,r[I-o+1]+u))),r[I]=S}for(let x=o-1;x>=0;x--)for(let y=o-1;y>=0;y--){let I=x*o+y;if(!r[I])continue;let S=r[I];y<o-1&&(S=Math.min(S,r[I+1]+i)),x<o-1&&(S=Math.min(S,r[I+o]+f),y<o-1&&(S=Math.min(S,r[I+o+1]+u)),y>0&&(S=Math.min(S,r[I+o-1]+u))),r[I]=S}return r},c=A(B=>d[B]>t),l=A(B=>!(d[B]>t)),m=Q3(e,t,c,l),h=new Uint8Array(o*o*4);S3(h,e);let v=s0(e,.075,.15,1.3,2.1),p=s0(e,.17,.3,5,9),w=oo.has("band")?s0(e,.3,.3):null;for(let B=0;B<o;B++)for(let r=0;r<o;r++){let x=B*o+r,y=a+r*i,I=s+B*f,S=Math.max(r-1,0),Q=Math.min(r+1,o-1),T=Math.max(B-1,0),M=Math.min(B+1,o-1),k=(d[B*o+Q]-d[B*o+S])/((Q-S)*i),C=(d[M*o+r]-d[T*o+r])/((M-T)*f),R=Math.sqrt(k*k+1+C*C),_=(-k*.84+.242-C*.485)/R,L=Math.min(Math.max(1+.85*(_/.242-1),.75),1.3),F=.62*(v(r,B)-.5)+.38*(p(r,B)-.5);if(F=Math.tanh(4*F)*.5,L*=1+.3*F,w){let W=Math.hypot(15.3,5.4),q=((y-11.5)*15.3+(I- -7.7)*5.4)/(W*W),V=-5.4/W,O=15.3/W,Y=(y-11.5)*V+(I- -7.7)*O+2.5*(w(r,B)-.5),te=rs(-1,1.5,Y)*(1-rs(4,14,Y))*rs(-.1,.1,q)*(1-rs(.92,1.12,q));L*=1-.52*te}let z=Math.min(1,Math.max(0,.5+(L-1)/.84));h[x*4+1]=Math.round(Math.min(c[x]/6,1)*255),h[x*4+2]=Math.round(z*255),h[x*4+3]=Math.round((.5+m[x]/16)*255)}let b=new Ko(h,o,o,To,fo);b.magFilter=Ut,b.minFilter=Ut,b.generateMipmaps=!1,b.wrapS=b.wrapT=Un,b.flipY=!1,b.needsUpdate=!0;let g=new vt(a-.5*i,s-.5*f,o*i,o*f),E=Ju([fc,Ac,uc]);return{tex:b,wear:E,uniforms:{uBedTile:Sn.bed,uTread:{value:E.texture},uTreadFrame:{value:E.frame},uTreeFoot:{value:new Fe(n.trunk?.[0]??-1e3,n.trunk?.[2]??-1e3)},uStoneFrame:{value:new vt},uStoneHalf:{value:new Fe},uHomeFrame:{value:new vt},uHomeHalf:{value:new Fe},uGround:{value:b},uGroundBox:{value:g}}}}function i0(e){let t=[];for(let n=0;n+1<e.length;n++){let o=e[Math.max(n-1,0)],a=e[n],s=e[n+1],i=e[Math.min(n+2,e.length-1)],f=Math.max(1,Math.ceil(Math.hypot(s[0]-a[0],s[1]-a[1])/.8));for(let d=0;d<f;d++){let u=d/f,A=u*u,c=A*u;t.push([0,1].map(l=>.5*(2*a[l]+(-o[l]+s[l])*u+(2*o[l]-5*a[l]+4*s[l]-i[l])*A+(-o[l]+3*a[l]-3*s[l]+i[l])*c)))}}return t.push(e[e.length-1]),t}var c0=e=>e.slice(1).reduce((t,n,o)=>t+Math.hypot(n[0]-e[o][0],n[1]-e[o][1]),0),fc=i0($u),Ac=i0(ed),uc=i0(Zu),z4=c0(fc),_4=c0(Ac),L4=c0(uc),qs=Nu,ra=Cn+`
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
`;var Ho={half:55,near:200,far:700},od={tan:.012,max:.5},dc=e=>e.toFixed(4),Vs="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",No=qs+Cn+`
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
 float shK=4096./uShSize.x,texM=${dc(2*Ho.half)}/uShSize.x,rFar=${dc(od.max)}/texM;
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


 float w=mix(dmin,dz/n,.25)*${dc(Ho.far-Ho.near)}*${dc(od.tan)}/texM;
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
`,R3=`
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
`,nd="vec3(.97815,0.,.20791)";function fn(e,t,n,o,{wind:a=!1,turf:s=!1,glass:i=!1,roof:f=!1,bark:d=!1,soft:u=!1,stiff:A=!1,skim:c=!1,trim:l=!1,leafy:m=!1,houseCentre:h=null,bank:v=null,ground:p=null}={}){let w=!!e.userData.glints,b=e.onBeforeCompile,g=e.customProgramCacheKey.bind(e);e.onBeforeCompile=E=>{b(E),(s||d||l)&&(E.uniforms.uGardenBrush=Ao()),f&&(E.uniforms.uLimeTile=Sn.lime),E.vertexShader=E.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(E.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),l&&(E.uniforms.uHouseCentre={value:h},E.uniforms.uTimber=Io()),s&&p&&Object.assign(E.uniforms,p.uniforms),s&&p&&v&&Object.assign(E.uniforms,{uSea:v.level,uBankTime:v.time});let B=s&&p&&!a;E.vertexShader=(B?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+Vs+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(f?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(a?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+E.vertexShader.replace("#include <project_vertex>",`${f?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${a?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${f?".012":c?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${A?"+uSceneSun*.9":""},1.);`}
   ${B?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(A||c)&&(E.vertexShader=`uniform vec3 uSceneSun;
`+E.vertexShader),d&&(E.vertexShader=`varying vec3 vWoodRest;
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWoodRest=position;`),E.fragmentShader=`varying vec3 vWoodRest;
`+R3+E.fragmentShader);let r=s&&p?`uniform mat4 uShMatrix;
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
`:"",x=c?`uniform mat4 uShMatrix;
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
   ${s||d||m||w?"":`shFaces=${f?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   float sceneVisibility=mix(1.,${s&&p?"apronShadow(vSceneGround)":c?"timberShadow()":"meadowShadow()"},uSceneLive);
   ${s?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${s&&p?"outgoingLight=gardenContact(groundDirt(groundPaint(outgoingLight,vSceneGround),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${s&&p&&v?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
   ${d?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;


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

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${nd})*sign(dot(sceneKey,${nd}))*(1.-smoothstep(9.,18.,away))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*(1.-smoothstep(16.,40.,away))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:m?`{
      float up=sceneFacing(vSceneNormal,sceneKey);
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      vec3 look=vSceneWorld-cameraPosition; float away=length(look), against=max(0.,dot(look/away,sceneKey));
      float through=against*against*against*sceneVisibility*(1.-smoothstep(9.,26.,away));
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22)),uSceneLive); }`:`outgoingLight *= mix(1.,${s?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${s?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);`}
   ${l?`{ vec3 tn=normalize(vSceneNormal);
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
    ${oo.has("house")?Wu:"outgoingLight*=1.-.22*roofFar*(1.-smoothstep(.0,.13,fract(v/.95)));"}

    ${Ou}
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
  `,I=i?"vec2 q = vGlassUv;":"#include <opaque_fragment>";E.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(l?Yo+" uniform vec3 uHouseCentre;":"")+(f?" varying vec3 vRoofLocal, vSlopeNormal;"+na+Di+kA:"")+`
`+No+(s&&p?ra:"")+(s&&p&&v?O1:"")+r+x+E.fragmentShader.replace(I,y+I)},e.customProgramCacheKey=()=>g()+"-scene-light-v663-"+(f?"hw-":"")+(A?"stiff-":"")+(c?"skim-":"")+(m?"leafy-":"")+(w?"glints-":"")+[a,s,i,f,d,u,l,!!p,!!(s&&p&&v)].join("-"),e.needsUpdate=!0}function rd(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var{abs:as,min:no,max:aa,sqrt:ad}=Math,Dn={x:2.229,z:1.014,w:1.4,d:.62},hc=Dn;function Mo(e,t,n,o){let a=aa(as(e)-n,0),s=aa(as(t)-o,0);return ad(a*a+s*s)}function k3(e,t){let{x:[n,o],z:[a,s]}=xt,i=Mo(e-(n+o)*.5,t-(a+s)*.5,(o-n)*.5,(s-a)*.5),f=Mo(e-hc.x,t-hc.z,hc.w*.5+.045,hc.d*.5+.048),d=Mo(e-1.466,t+8.19,.94,.54),u=.048+Mo(e-1.466,t+8.708,1.036,.298),A=no(as(e+1.921),as(e-5.838)),c=.074+Mo(A,t-.927,.524,.208);return no(i,f,d,u,c)}function ss(e,t,n,o){if(!o||e<-9||e>-2||n<-11||n>-5)return 0;let a=o[0]*e+o[8]*n+o[12]-1.466,s=o[2]*e+o[10]*n+o[14]+8.38,i=no(1,Mo(a,s,1.04,.485)/.53);return no(0,.026-(t+o[13]))*(1-i*i*(3-2*i))}function sd(e,t,n,o,a,s,i,f){if(t>=.6)return ss(e,t,n,o);let d=a(e,n);if(d>=.25)return 0;let u=d-t,A=no(1,(.25-d)/.1),c=A*A*(3-2*A);if(s){let l=1-.54*c;for(let m=i;m<i+2;m++){let h=s.getX(m),v=s.getZ(m),p=s.getY(m);(h*f.x)**2+(v*f.z)**2>.11**2||s.setXYZ(m,h*l,p+no(0,-.016/f.y-p)*c,v*l)}}return(u-aa(.012,no(.023,u)))*c}function Ks(e,t,n,o){let a=1/0;if(n&&e>-16&&e<14&&t>-19&&t<14&&(a=k3(n[0]*e+n[8]*t+n[12],n[2]*e+n[10]*t+n[14])),t>6&&t<22&&e>4&&e<17&&(a=no(a,.96*aa(0,G1(e,t)))),t<-10&&e<0&&e>-17){let s=e+7.86,i=t+19.78;a=no(a,Mo(.849*s+.529*i,.529*s-.849*i,.622,2.778))}if(e>18&&e<35&&t>-10&&t<6){let s=e-26.71,i=t+2.185,f=as(.788*s+.6157*i),d=as(.6157*s-.788*i);a=no(a,Mo(f-.882,d-.338,.112,.111),.249+Mo(f,d,.954,.37))}if(e>2&&e<21&&t>-15&&t<0&&(a=no(a,Mo(e-8.956,t+8.255,.109,.105),Mo(e-14.102,t+7.162,.109,.105))),o&&e>34){let s=e-o.x,i=t-o.z;a=no(a,Mo(s,i,.27,.75),Mo(s-o.rug.f,i-o.rug.r,o.rug.halfF+.03,o.rug.halfR+.03),Mo(s-o.creel.f,i-o.creel.r,.34,.34))}return a}function l0(e,t){return .5+.31*Math.sin(2.32*e+2.83*t+.41*Math.sin(1.1*t-.3*e))+.19*Math.sin(4.17*e-5.16*t)}function id(e,t,n,o,a){let s=e.attributes.position,i=e.attributes._height??e.attributes._height4,f=o?.tex?.image,d=o?.uniforms.uGroundBox.value,u=f?.data,A=f?.width,c=f?.height,l=t.x,m=t.z;return(h,v,p,w,b,g=0)=>{let E=Ks(h,p,n,a),B=1/0;if(u&&v<.6){let M=(h-d.x)*A/d.z-1,k=(p-d.y)*c/d.w-1,C=Math.floor(M),R=Math.floor(k),_=M-C,L=k-R;if(C>=0&&C<A-1&&R>=0&&R<c-1){let F=4*(C+R*A)+3,z=F+4*A,D=u[F]+(u[F+4]-u[F])*_,U=u[z]+(u[z+4]-u[z])*_,G=8-(D+(U-D)*L)*(16/255);if(G<2.3){if(G<.044)return 0;let H=$i(h,p),P=l0(h,p),N=.075+.403*H-(.6-.36*H)*P,W=G-N;if(W<.133)return 0;E=no(E,W*(.85+.15*no(1,W/.75))),B=.22+.205*P+.54*G}else E=no(E,G)}}if(E<.035)return 0;if(E>5.84||(E-.39)*g>.68)return 32767;let r=0,x=0;for(let M=w;M<w+b;M++){let k=s.getX(M)*l,C=s.getZ(M)*m;r=aa(r,k*k+C*C),x=aa(x,i.getX(M))}let y=ad(r),I=.367*x,S=E-.022,Q=y+I,T=S<Q?S/Q:(S-I)/aa(1e-4,y);return B<1/0&&(x>B&&(T=no(T,B/x)),x*no(1,T)<.115)||T<.081?0:no(32767,Math.floor(T*(32767/8)))}}var{smoothstep:sa}=Qt,mc=[];for(let[e,t]of[fc,Ac,uc].entries()){let n=0;for(let o=1;o<t.length;o++){let[a,s]=t[o-1],i=t[o][0]-a,f=t[o][1]-s,d=Math.hypot(i,f);mc.push({x:a,z:s,along:n,route:e,len:d,u:i/d,v:f/d}),n+=d}}function cd(e,t){let n=t===1?1:sa(e,1.14,2.4),o=t===0?sa(e,13,16):t===1?sa(e,14,16):sa(e,10,12);return n*(1-o)}function T3(e,t){let n=2,o,a,s;for(let c of mc){let l=e-c.x,m=t-c.z;if(Math.abs(l)>2||Math.abs(m)>2)continue;let h=l*c.u+m*c.v,v=m*c.u-l*c.v,p=Math.max(0,Math.min(h,c.len)),w=(h-p)**2+v*v;w>=n||(n=w,o=c,a=p,s=v)}if(!o)return 0;let i=o.route,f=o.along+a,d=Math.abs((s<0?-1:1)*Math.sqrt(n)-Ws(f,i))/Os(f,i),u=1-sa(d,.22,1.13),A=sa(d,.75,1.16)*(1-sa(d,1.16,1.86));return cd(f,i)*(-.072*u+A*(.023+.012*Math.sin(f*4.3)))}function D3(e,t,n,o){e.updateWorldMatrix(!0,!1);let a=e.geometry,s=a.attributes.position,i=a.index.array,f=e.matrixWorld,d=new J(0,1,0).transformDirection(f),u=new J().setFromMatrixScale(f);if(d.y<.999)throw Error("Expected upright island");let A=new Float32Array(s.count*3),c=new Uint8Array(s.count),l=new J,m=new Map;for(let h=0;h<s.count;h++){if(l.fromBufferAttribute(s,h).applyMatrix4(f),l.y<.09&&l.y>-.04){let v=N1(n,l.x,l.y,l.z,o);v!==l.y&&(s.setY(h,s.getY(h)+(v-l.y)/u.y),l.y=v)}if(l.x>-12&&l.x<28&&l.z>-19&&l.z<16&&l.y>.14){let v=T3(l.x,l.z)+ss(l.x,l.y,l.z,t);v!==0&&(s.setY(h,s.getY(h)+v/u.y),l.y+=v,c[h]=1)}n&&l.y<.17&&l.y>-.058&&(l.z>13&&l.z<18&&l.x>8&&l.x<14||l.z<-16&&l.z>-21&&l.x>-11&&l.x<-6)&&(c[h]=1),l.toArray(A,h*3)}s.needsUpdate=!0;for(let h=0;h<i.length;h+=3){if(!(c[i[h]]||c[i[h+1]]||c[i[h+2]]))continue;let v=3*i[h],p=3*i[h+1],w=3*i[h+2],b=A[v],g=A[v+2],E=A[p]-b,B=A[p+2]-g,r=A[w]-b,x=A[w+2]-g,y=E*x-B*r;if(Math.abs(y)<1e-7)continue;let I={i:v,j:p,l:w,x:b,z:g,u:E,v:B,a:r,b:x,det:y};for(let S=Math.floor(b+Math.min(0,E,r));S<=b+Math.max(0,E,r);S++)for(let Q=Math.floor(g+Math.min(0,B,x));Q<=g+Math.max(0,B,x);Q++){let T=128*S+Q;m.has(T)||m.set(T,[]),m.get(T).push(I)}}return(h,v)=>{for(let p of m.get(Math.floor(h)*128+Math.floor(v))||[]){let w=h-p.x,b=v-p.z,g=(w*p.b-b*p.a)/p.det,E=(b*p.u-w*p.v)/p.det;if(g>=-1e-5&&E>=-1e-5&&g+E<=1.00001){let B=A[p.i+1],r=A[p.j+1]-B,x=A[p.l+1]-B;return{y:B+g*r+E*x,sx:(r*p.b-x*p.v)/p.det,sz:(x*p.u-r*p.a)/p.det}}}}}function z3([e,t,n],o){let a=Math.atan2(n,e),s=1+.075*Math.cos(3*a+o)+.035*Math.cos(5*a+2.3*o);return[e*s,t>0?t**.34*(1+.1*Math.sin(2.1*e+o)*Math.cos(1.7*n-o)):t,n*s]}function ld(e,t,n,o){let a=D3(e,t,n,o),s=1366,i=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,f=[],d=[],u=[],A=[],c=[],l=new ft,m=0;function h(y,I,S,Q,T,M,k,C=!1){let R=a(y,I);if(!R||Math.abs(R.sx)+Math.abs(R.sz)>.65)return;l.set(k);let _=Math.cos(T),L=Math.sin(T);for(let q=0,V=1+5*(S>.12?9:6);q<V;q++)i();let F=Math.imul(Math.round(y*991),73856093)^Math.imul(Math.round(I*991),19349663)|1,z=()=>(F=Math.imul(F,1664525)+1013904223>>>0)/4294967296,D=S>.12,U=D?22:S>=.049?13:7,G=D?6:S>=.049?4:2,H=f.length/3,P=++m*.618034%1,N=oc({lobes:[z()*6.28,z()*6.28,z()*6.28],deep:[.05+.09*z(),.03+.05*z(),.04*z()],lean:(z()-.5)*.5,off:[(z()-.5)*.3,(z()-.5)*.3],big:D}),W=6.28*P;nc(C?(q,V)=>z3(N(q,V),W):N,U,G,H,(q,V,O,Y)=>{let te=_*S*q-L*Q*O,ee=L*S*q+_*Q*O,ae=R.y+R.sx*te+R.sz*ee,oe=Y===0?a(y+te,I+ee):null;f.push(y+te,oe?Math.min(oe.y,ae)-.012-.05*S:ae+M*V,I+ee),d.push(l.r,l.g,l.b),A.push(C?-S:S),c.push(P,C?1-Math.max(0,Math.cos(-.34+(Math.PI/2+.34)*(Y/G)**.62)):V)},u,C?.62:1)}let v=[11310198,12493958,12034437,9865077,14401427,11702640];for(let y of mc){let I=i()*y.len,S=y.along+I,Q=y.route;if(cd(S,Q)<.78||i()<.25)continue;let T=i()<.5?-1:1,M=Ws(S,Q)+T*Os(S,Q)*(.62+i()*.51),k=y.x+y.u*I-y.v*M,C=y.z+y.v*I+y.u*M,R=Math.atan2(y.v,y.u),_=i()<.39?.122+i()*.1:.052+i()*.05;h(k,C,_*1.12,_*(.8+.26*i()),R+i()*2-1,.009+.055*_,v[Math.floor(i()*5)],!0)}let p=u.length,w=f.length/3,b=0;if(n){let S=function(Q,T,M,k,C,R){let _=Math.cos(M),L=Math.sin(M);for(let F=0;F<C;F++){let z=F?k*(.09+.49*i()**2):k,D=F?(i()-.5)*R:0,U=F?(i()-.5)*(.34+.65*z):0,G=Q+_*D-L*U,H=T+L*D+_*U,P=a(G,H);if(!P||P.y<o-.23*z||P.y>o+.04||I.some(([q,V,O])=>(G-q)**2+(H-V)**2<(.88*(z+O))**2))continue;I.push([G,H,z]);let N=.002+z*(.21+.24*i()),W=y[Math.floor(i()*y.length)];h(G,H,z,z*(.55+.33*i()),M+.9*(i()-.5),N,W)}};s=941;let y=[8552050,9073496,6643286,9535601,11244652,12692878],I=[];S(9.49,15.72,-.89,.108,18,1.37),S(10.1,15.43,-.76,.037,10,.79),S(11.73,14.64,.34,.065,13,1),S(12.45,15.28,.79,.15,17,1.32),S(12.01,15.11,.66,.048,8,.66),S(-9.76,-17.37,-.7,.106,12,.92),S(-8.09,-18.62,-.58,.096,13,1.17),s=409,b=u.length;for(let Q of mc){if(Q.route===1)continue;let T=Q.route===0?13.6:10.2,M=Os(Q.along,Q.route);if(!(Q.along<T))for(let k=0;k<2;k++){let C=i()*Q.len,R=k%2?1:-1,_=i()<.34,L=_?.085+.1*i():.026+.045*i(),F=Ws(Q.along+C,Q.route)+R*M*(.66+.42*i()),z=Q.x+Q.u*C-Q.v*F,D=Q.z+Q.v*C+Q.u*F,U=a(z,D);if(!(!U||U.y<o+.012||I.some(([G,H,P])=>(z-G)**2+(D-H)**2<(L+P)**2))){I.push([z,D,L]),h(z,D,L,L*(.55+.3*i()),i()*6,.01+.17*L,v[Math.floor(i()*5)]);for(let G=0;G<1+(_?1:0);G++){let H=6.28*i(),P=L*1.3+.22*i(),N=.01+.022*i();h(z+P*Math.cos(H),D+P*Math.sin(H),N,N*(.55+.4*i()),i()*5,.005+.3*N,v[Math.floor(i()*6)])}}}}}let g=new at;g.setAttribute("position",new _e(f,3)),g.setAttribute("color",new _e(d,3)),g.setAttribute("girth",new _e(A,1)),g.setAttribute("worn",new _e(c,2)),g.setIndex(u),g.computeVertexNormals();let E=new Ie(g,new it({vertexColors:!0,side:lt}));E.name="path_shale",E.userData.shingleTriangles=(u.length-p)/3,E.userData.landingTriangles=b?(u.length-b)/3:0;let B=u.length>p;B&&(E.userData.early=!0,E.onBeforeRender=(y,I,S)=>{let{x:Q,y:T,z:M}=S.position,k=(Q-11)**2+(M-15)**2+T*T<36**2||(Q+9)**2+(M+18)**2+T*T<36**2;g.setDrawRange(0,k?u.length:p)});let r=B?`
    if(gl_VertexID>=${w}){
      vec3 offset=position-cameraPosition;
      transformed.y-=.112*smoothstep(400.,1024.,dot(offset,offset));
    }`:"",x=E.material;return x.customProgramCacheKey=()=>"worn-path-"+w,x.onBeforeCompile=y=>{y.uniforms.uGardenBrush=Ao(),y.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn,vWornAt,vWornN;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      ${r}
      vWorn=vec3(worn,girth);vWornAt=position;vWornN=normal;`),y.fragmentShader=Cn+`varying vec3 vWorn,vWornAt,vWornN;
`+$a+y.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(v)*vec3(1.16,1.,.76),.45)*k,.74*up); }`)},E}function fd(e,t,n,o,a){let s=[],i=[],f=[],d=[],u=[-1,1],A=2477,c=()=>(A=Math.imul(A,1664525)+1013904223>>>0)/4294967296;function l(m,h){let v=$i(m,h),p=l0(m,h);if(v>.46||c()+.92*v>1.13*p-.28||Ks(m,h,n,o)<.63)return;let w=e(m-.18,h)-e(m+.18,h),b=e(m,h-.18)-e(m,h+.18),g=Math.atan2(b,w),E=g+.8*(c()-.5),B=Math.cos(g),r=Math.sin(g),x=.62+.25*p+.36*c(),y=new ft(6260064),I=new ft(13752944).lerp(new ft(10009956),c());for(let S=0;S<4;S++){let Q=E+(S-1.5)*.69+.46*(c()-.5),T=Math.cos(Q),M=Math.sin(Q),k=(c()-.5)*.11,C=.039+.043*(S%2),R=m-B*C-r*k,_=h-r*C+B*k,L=e(R,_)-.017,F=x*(.094+.097*c()),z=x*(.154+.184*c()),D=x*(.009+.007*c()),U=(.95+.2*c())*F,G=Math.min(.57,Math.sqrt(2.2*U)),H=I.clone().multiplyScalar(.85+.32*c()),P=y.clone().lerp(H,.26),N=y.clone().lerp(H,.61),W=s.length/3,q=S%2?.6:-.6,V=(O,Y,te,ee,ae)=>{let oe=te+q*O*(1-ae)*.28;s.push(R+T*O-M*oe,L+Y+q*te,_+M*O+T*oe);let Z=te<0?.89:1.06;i.push(ee.r*Z,ee.g*Z,ee.b),f.push(R,L,_,ae*G)};for(let O of u)V(0,0,O*D*.12,y,0);for(let O of u)V(.23*z,.41*F,O*D*.89,P,.33);for(let O of u)V(.56*z,.755*F,O*D*.53,N,.66);V(z,U,0,H,1);for(let O=W;O<W+4;O+=2)d.push(O,O+2,O+1,O+1,O+2,O+3);d.push(W+4,W+6,W+5)}}if(a){let{N:m,x0:h,z0:v,cw:p,ch:w,h:b}=a,g=.0225;for(let E=0;E<m-1;E++)for(let B=0;B<m-1;B++){let r=B+m*E,x=b[r],y=b[r+1],I=b[r+m],S=h+(B+.5)*p,Q=v+(E+.5)*w;x<g!=y<g&&l(S+p*(g-x)/(y-x),Q),x<g!=I<g&&l(S,Q+w*(g-x)/(I-x))}}return f0(s,i,f,d,t,"path_grass")}function f0(e,t,n,o,a,s,i=null){let f=new at;f.setAttribute("position",new _e(e,3)),f.setAttribute("color",new _e(t,3)),f.setAttribute("baseAndT",new _e(n,4)),f.setIndex(o);let d=new Float32Array(e.length);for(let c=1;c<d.length;c+=3)d[c]=1;f.setAttribute("normal",new He(d,3));let u=new it({side:lt,vertexColors:!0});u.customProgramCacheKey=()=>i?"verge-near":"verge",u.onBeforeCompile=c=>{c.fragmentShader&&(c.fragmentShader=c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);`)),Object.assign(c.uniforms,{field:a.uTex,fieldMin:a.uMin,fieldSize:a.uSize,lean:a.uLean}),c.vertexShader=`attribute vec4 baseAndT;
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

    `)};let A=new Ie(f,u);return A.name=s,A}var{min:vc,max:_3,abs:is,sin:pc,cos:gc,sqrt:Ad,PI:ud}=Math,L3=.62;function dd(e,t){return is(e-Dn.x)<Dn.w/2+.2&&t>0||is(e-1.466)<1.16&&t<-7?0:t>0&&vc(is(e+1.921),is(e-5.838))<.62?.55:1}function hd(e,t,n,o=!1){let a=[],s=[],i=[],f=[],d=new tt().fromArray(n).invert(),u=4127,A=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,c=new J,l=new J,m=[new ft(6063680),new ft(10011234)],h=[new ft(7310652),new ft(11979872)],v=[new ft(9075524),new ft(15519882)];function p(x,y,I,S,Q,T,M,k,[C,R],_){let L=a.length/3,F=-Q,z=S,D=.86+.28*A(),U=(P,N)=>{let W=k*P*P,q=M*N*(P<.01?.45:1),V=C.clone().lerp(R,P**1.2);a.push(x+S*W+F*q,y+T*P*(1-.13*P*k/T),I+Q*W+z*q);let O=D*(N<0?.9:1.05)*(.78+.22*vc(1,P*2.4));s.push(V.r*O,V.g*O,V.b*O),i.push(x,y,I,P*_)},G=o?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[P,N]of G)U(P,-N),U(P,N);U(1,0);let H=L+G.length*2-2;for(let P=L;P<H;P+=2)f.push(P,P+2,P+1,P+1,P+2,P+3);f.push(H,H+2,H+1)}let{x:[w,b],z:[g,E]}=xt;for(let[x,y,I,S,Q,T,M]of[[w,E,1,0,0,1,b-w],[w,g,1,0,0,-1,b-w],[w,g,0,1,-1,0,E-g],[b,g,0,1,1,0,E-g]])for(let k=-.04;k<M+.04;k+=.06+.085*A()){let C=.5+.5*pc(k*2.1+x*3+y)*gc(k*.83+y*2+1),R=.015+.1*A()*A(),_=x+I*k+Q*R,L=y+S*k+T*R,F=dd(_,L),z=A()>.34+.8*C,D=A()<.13,U=A()<.1,G=A();if(!F)continue;c.set(_,0,L).applyMatrix4(d);let H=e(c.x,c.z)+ss(c.x,e(c.x,c.z),c.z,n)-.03,P=z?.1+.07*A():F*(.17+.28*C*(.45+.55*A())),N=o||z?3:D?4:5;for(let W=0;W<N;W++){let q=((W+.5)/N-.5)*ud*.92+(A()-.5)*.35,V=Q*gc(q)+I*pc(q),O=T*gc(q)+S*pc(q);l.set(V,0,O).transformDirection(d);let Y=U&&W===1,te=P*(Y?1.45:.62+.55*A())*(D?.62:1),ee=Y?.0045:D?.03+.014*A():.014+.013*A();p(c.x+(A()-.5)*.05*l.z,H,c.z-(A()-.5)*.05*l.x,l.x,l.z,te,ee*(o?1.35:1),te*(Y?.22:D?.95:.34+.5*A()),Y?v:G+.3*A()>.58?h:m,vc(.42,Ad(_3(.02,te))*.62))}}for(let[x,y,I,S,Q,T,M]of[[w,E,1,0,0,1,b-w],[w,g,1,0,0,-1,b-w],[w,g,0,1,-1,0,E-g],[b,g,0,1,1,0,E-g]]){let k=Math.round(M*(o?30:34));for(let C=0;C<k;C++){let R=-.5+(M+1)*A(),_=.1+L3*A(),L=x+I*R+Q*_,F=y+S*R+T*_,z=2*ud*A(),D=A(),U=A(),G=A();if(!dd(L,F)||T>0&&is(L-Dn.x)<Dn.w/2+.4+.5*_||T<0&&is(L-1.466)<1.3)continue;c.set(L,0,F).applyMatrix4(d);let H=e(c.x,c.z),P=H+ss(c.x,H,c.z,n)-.03,N=(.13+.17*U)*(.7+.55*_);l.set(gc(z),0,pc(z)),p(c.x,P,c.z,l.x,l.z,N,(.015+.014*U)*(o?1.4:1),N*(.25+.45*G),D>.55?h:m,vc(.42,Ad(N)*.62))}}let B=f0(a,s,i,f,t,"wall_grass"),r=B.geometry.index;return B.userData.lod={near:r,far:new He(new r.array.constructor(0),1),on:"near"},B}var md=1,pd=e=>e.toArray?e.toArray():e,F3=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],xc=e=>{let t=Math.hypot(e[0],e[1],e[2]);return[e[0]/t,e[1]/t,e[2]/t]},gd=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],A0=(e,t)=>e[t].kids.reduce((n,o)=>e[o].r>e[n].r?o:n,e[t].kids[0]);function H3(e,t,n){return A0(e,t)===n?Math.min(e[t].r,e[n].r*1.25):e[n].r*1.08}function vd(e,t,n,o){let a=(f,d)=>xc(F3(pd(e[d].p),pd(e[f].p))),s=a(t,n);if(o===0&&e[t].parent>=0&&A0(e,t)===n){let f=a(e[t].parent,t);s=xc([s[0]+f[0],s[1]+f[1],s[2]+f[2]])}if(o===1&&e[n].kids.length){let f=a(n,A0(e,n));s=xc([s[0]+f[0],s[1]+f[1],s[2]+f[2]])}let i=xc(gd(s,Math.abs(s[1])<.95?[0,1,0]:[1,0,0]));return{t:s,u:i,w:gd(s,i)}}var xd=e=>{let t=Math.sin(e*12.9898+4.1)*43758.5453;return .05+.95*(t-Math.floor(t))},yc=`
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
}`;function yd({grown:e,atlas:t,barkMap:n,leafCutout:o,domes:a,sun:s,shadow:i,shadowFrag:f,tree:d,time:u,paint:A,trunk:c,wind:l,sceneSun:m,sceneLive:h}){let{nodes:v,L:p}=e,w=new J(0,1,0),b=s.value.clone().normalize().lerp(new J(.92,.6,-.1).normalize(),.45).normalize(),g=(se,pe)=>{let re=se.clone().normalize(),ie=new J().crossVectors(Math.abs(re.y)<.95?w:new J(1,0,0),re).normalize(),Ce=new J().crossVectors(re,ie),Se=new Map,Be=ze=>Math.floor(ze.dot(ie)/pe)*4096+Math.floor(ze.dot(Ce)/pe);for(let ze of p){let ne=Be(ze.c),ve=ze.c.dot(re),Ae=Se.get(ne);(Ae===void 0||ve>Ae)&&Se.set(ne,ve)}return ze=>{let ne=0,ve=0,Ae=Math.floor(ze.dot(ie)/pe),Qe=Math.floor(ze.dot(Ce)/pe);for(let K=-1;K<=1;K++)for(let fe=-1;fe<=1;fe++){let be=Se.get((Ae+K)*4096+Qe+fe);if(be!==void 0){let Te=K||fe?.5:1;ne+=be*Te,ve+=Te}}return ve?Math.max(0,ne/ve-ze.dot(re)):0}},E=g(b,.35),B=g(new J(.1,1,.05),.45),r=a.map(se=>({c:new J(...se.c),r:new J(...se.r)})),x=se=>{let pe=-1e9,re=w.clone();for(let ie of r){let Ce=se.clone().sub(ie.c).divide(ie.r),Se=1-Ce.length();Se>pe&&(pe=Se,re=Ce.divide(ie.r).normalize())}return re},y=se=>Object.assign(se.uniforms,{uSunG:{value:b},uTrunkSway:d.uTrunk,uTreeBase:d.uBase,uTreeHeight:d.uHeight,uGTime:u,uWindDir:{value:l.dir},uWindAdv:{get value(){return l.adv}},uRock:d.uFlutter,uPaintV:{value:A.tex},uPaintBox:{value:A.box},uShMatrix:i.matrix,uShMap:i.map,uShSize:i.size,uShOn:i.on,uShLite:i.lite}),I=[],S=[],Q=[],T=[],M=[],k=[],C=[],R=[],_=[];p.forEach((se,pe)=>{let re=new J().crossVectors(se.n,se.t).normalize(),ie=se.s*.4,Ce=se.s*.55,Se=Math.exp(-.5*E(se.c)),Be=Math.exp(-.42*B(se.c)),ze=x(se.c),ne=v[se.k].p,ve=xd(se.k),Ae=se.cell%4/4,Qe=(se.cell/4|0)/4,K=.01,fe=pe*4;for(let[be,Te,Re,ot]of[[-1,-.15,0,0],[1,-.15,1,0],[1,1.85,1,1],[-1,1.85,0,1]])I.push(se.c.x+re.x*be*ie+se.t.x*Te*Ce,se.c.y+re.y*be*ie+se.t.y*Te*Ce,se.c.z+re.z*be*ie+se.t.z*Te*Ce),S.push(Ae+K+Re*(.25-2*K),Qe+K+(1-ot)*(.25-2*K)),Q.push(Se,Be),T.push(se.c.x,se.c.y,se.c.z),M.push(se.seed),k.push(se.n.x,se.n.y,se.n.z),C.push(ze.x,ze.y,ze.z),R.push(ne.x,ne.y,ne.z,ve);_.push(fe,fe+1,fe+2,fe,fe+2,fe+3)});let L=new at;L.setAttribute("position",new _e(I,3)),L.setAttribute("uv",new _e(S,2)),L.setAttribute("aLight",new _e(Q,2)),L.setAttribute("aLeaf",new _e(T,3)),L.setAttribute("aSeed",new _e(M,1)),L.setAttribute("aLeafN",new _e(k,3)),L.setAttribute("aHull",new _e(C,3)),L.setAttribute("aClus",new _e(R,4)),L.setIndex(_),L.computeBoundingSphere();let F=new it({map:t,alphaTest:.5,side:lt});F.onBeforeCompile=se=>{y(se),se.vertexShader=`attribute vec2 aLight; attribute vec3 aLeaf; attribute float aSeed; attribute vec3 aLeafN; attribute vec3 aHull; attribute vec4 aClus;
      uniform vec3 uSunG; uniform mat4 uShMatrix; uniform sampler2D uPaintV; uniform vec4 uPaintBox;
      varying vec4 vShCoord; varying float vLit, vSky, vGlow, vUnder, vSeed, vPaint, vPW, vClus, vFar;
${yc}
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
`+f+se.fragmentShader.replace("#include <map_fragment>",o).replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},F.customProgramCacheKey=()=>"grown-leaves-2";let z=new Ie(L,F);z.name="GrownLeaves",z.castShadow=!0,z.renderOrder=1;let D=(se,pe)=>{let re=new Wr({depthPacking:Ur});return re.onBeforeCompile=ie=>{y(ie),ie.vertexShader=se(ie.vertexShader)},re.customProgramCacheKey=()=>pe,re};z.customDepthMaterial=D(se=>`attribute vec3 aLeaf; attribute float aSeed; attribute vec4 aClus;
${yc}
`+se.replace("#include <project_vertex>",`
      { float h = clamp((aLeaf.y - uTreeBase) / max(uTreeHeight, 1.0), 0.0, 1.0);
        vec3 rel = transformed - aLeaf; float f = .10 * sin(uGTime * 3.1 + aSeed * 37.) * h;
        vec3 q = aLeaf + rel + vec3(0., f * rel.x, f * rel.z * .5);
        q = aClus.xyz + rockAbout(q - aClus.xyz, aClus.xyz, aClus.w);
        transformed = q + trunkShift(aLeaf.y); }
      #include <project_vertex>`),"grown-leaves-depth-v2");let U=[],G=[],H=[],P=[],N=[],W=[],q=[],V=[],O=new Float32Array(v.length);for(let se=1;se<v.length;se++)O[se]=O[v[se].parent]+v[se].p.distanceTo(v[v[se].parent].p);let Y=c.uv.v0+c.uv.dv*(v[0].p.y-c.cutY),te=c.uv.dv,ee=c.uv.u0+.5,ae=new Int32Array(v.length).fill(-1);for(let se=e.hangFrom;se<v.length;se++){let pe=se;for(;pe>=e.hangFrom;)pe=v[pe].parent;ae[se]=pe}let oe=(se,pe)=>[Math.exp(-.5*E(se)),Math.exp(-.42*B(se)),pe],Z=(se,pe,re,ie,Ce,Se,Be)=>{let[ze,ne]=oe(se,re);for(let ve=0;ve<=ie;ve++){let Ae=ve/ie*Math.PI*2,Qe=[0,1,2].map(K=>pe.u[K]*Math.cos(Ae)+pe.w[K]*Math.sin(Ae));Be.push(U.length/3),U.push(se.x+Qe[0]*re,se.y+Qe[1]*re,se.z+Qe[2]*re),G.push(...Qe),H.push(ee+md*ve/ie,Ce),P.push(ee+md*ve/ie,Ce),N.push(0),W.push(ze,ne,re),q.push(...Se)}};for(let se=1;se<v.length;se++){let pe=v[se],re=pe.parent,ie=v[re];if(pe.p.distanceTo(ie.p)<1e-4)continue;let Ce=H3(v,re,se),Se=Math.max(Ce,pe.r),Be=Se>.15?16:Se>.08?12:Se>.03?6:4,ze=[],ne=[],ve=ae[se]>=0?[v[ae[se]].p.x,v[ae[se]].p.y,v[ae[se]].p.z,xd(ae[se])]:[0,0,0,0];Z(ie.p,vd(v,re,se,0),Ce,Be,Y+te*O[re],ve,ze),Z(pe.p,vd(v,re,se,1),pe.kids.length?pe.r:pe.r*.12,Be,Y+te*O[se],ve,ne);for(let Ae=0;Ae<Be;Ae++)V.push(ze[Ae],ne[Ae],ze[Ae+1],ze[Ae+1],ne[Ae],ne[Ae+1])}let $=e.junction,me=U.length/3;if($){let se=new J;for(let pe=0;pe<$.count;pe++){se.fromArray($.P,pe*3);let[re,ie]=oe(se,.25);U.push($.P[pe*3],$.P[pe*3+1],$.P[pe*3+2]),G.push($.N[pe*3],$.N[pe*3+1],$.N[pe*3+2]),H.push($.UV[pe*2],$.UV[pe*2+1]),P.push($.UV2[pe*2],$.UV2[pe*2+1]),N.push($.W[pe]),W.push(re,ie,.25),q.push(0,0,0,0)}for(let pe of $.I)V.push(me+pe)}let he=new at;he.setAttribute("position",new _e(U,3)),he.setAttribute("normal",new _e(G,3)),he.setAttribute("uv",new _e(H,2)),he.setAttribute("aUv2",new _e(P,2)),he.setAttribute("aBlend",new _e(N,1)),he.setAttribute("aLight",new _e(W,3)),he.setAttribute("aRock",new _e(q,4)),he.setIndex(V),he.computeBoundingSphere();let ue=new it({map:n||Object.assign(new Ko(new Uint8Array([140,110,80,255]),1,1),{needsUpdate:!0})});ue.onBeforeCompile=se=>{y(se),Object.assign(se.uniforms,{uSceneSun:m,uSceneLive:h,uForkY:{value:v[0].p.y}}),se.vertexShader=`attribute vec3 aLight; attribute vec2 aUv2; attribute float aBlend; attribute vec4 aRock; uniform mat4 uShMatrix;
      varying vec4 vShCoord; varying float vSunB, vSkyB, vBlend, vGirth; varying vec3 vNB, vWB; varying vec2 vUv2;
${yc}
`+se.vertexShader.replace("#include <project_vertex>",`
      { vec3 P0 = transformed;
        if (aRock.w > 0.) transformed = aRock.xyz + rockAbout(transformed - aRock.xyz, aRock.xyz, aRock.w);
        transformed += trunkShift(P0.y);
        vNB = normalize(normal); vWB = P0; vSunB = aLight.x; vSkyB = aLight.y; vGirth = aLight.z; vUv2 = aUv2; vBlend = aBlend; vShCoord = uShMatrix * vec4(transformed, 1.); }
      #include <project_vertex>`),se.fragmentShader=`uniform vec3 uSunG, uSceneSun; uniform float uSceneLive, uForkY; varying float vSunB, vSkyB, vBlend, vGirth; varying vec3 vNB, vWB; varying vec2 vUv2;
`+f+se.fragmentShader.replace("#include <map_fragment>","vec3 barkTex = mix(texture2D(map, vMapUv).rgb, texture2D(map, vUv2).rgb, vBlend);").replace("#include <opaque_fragment>",`
      float shadow = meadowShadow();
      vec3 key = normalize(mix(vec3(.840, .242, .485), uSceneSun, uSceneLive));
      float fs = sceneFacing(vNB, key) * mix(1., shadow, uSceneLive);
      vec3 trunkLook = barkTex * vec3(.94, .94, .91) * mix(1., (.40 + .72 * fs) * sceneShadowContrast(fs), uSceneLive);
      float f = smoothstep(-.1, .7, dot(normalize(vNB), uSunG)) * vSunB * mix(1., shadow, .6);
      vec3 crownLook = (mix(vec3(.050, .044, .040), vec3(.30, .24, .17), f) + vec3(.02, .03, .045) * vSkyB)
                     * clamp(.95 + .30 * (dot(barkTex, vec3(.2126, .7152, .0722)) / .20 - 1.), .70, 1.25);
      outgoingLight = mix(trunkLook, crownLook, max(smoothstep(uForkY + .3, uForkY + 1.8, vWB.y), 1. - smoothstep(.04, .09, vGirth)));
      #include <opaque_fragment>`)},ue.customProgramCacheKey=()=>"grown-bark-2";let ge=new Ie(he,ue);ge.name="GrownBark",ge.castShadow=!0,ge.customDepthMaterial=D(se=>`attribute vec4 aRock;
${yc}
`+se.replace("#include <project_vertex>",`
      { vec3 P0 = transformed;
        if (aRock.w > 0.) transformed = aRock.xyz + rockAbout(transformed - aRock.xyz, aRock.xyz, aRock.w);
        transformed += trunkShift(P0.y); }
      #include <project_vertex>`),"grown-bark-depth-v2");let le=new qt(.27,.42,1,10,1,!0),[Me,De]=[new J(...c.base),v[0].p],ke=new Ie(le,new it({colorWrite:!1,depthWrite:!1}));ke.position.copy(Me).lerp(De,.5),ke.scale.set(1,Me.distanceTo(De),1),ke.quaternion.setFromUnitVectors(w,De.clone().sub(Me).normalize()),ke.castShadow=!0,ke.name="GrownTrunkShadow";for(let se of[ge,z,ke])se.userData.shadowDynamic=!0;return console.info(`tree: grown, ${v.length} nodes (${v.length-e.hangFrom} hanging), ${p.length} leaves, ${V.length/3} bark triangles (${$?$.I.length/3:0} the fork's)`),[ge,z,ke]}var N3=843534932,P3=80,G3=20,U3=18,W3=18;function wd(e){let t=new DataView(e);if(t.getUint32(0,!0)!==N3)throw new Error("tree-grown.bin: not a grown tree (TRG2)");let n=t.getUint32(4,!0),o=t.getUint32(8,!0),a=[0,1,2].map(m=>t.getFloat32(12+m*4,!0)),s=m=>t.getFloat32(40+m*4,!0),i=t.getUint32(32,!0),f=t.getUint32(36,!0),d={cutY:t.getFloat32(24,!0),hangFrom:t.getUint32(28,!0),run:{u0:s(0),v0:s(1),dv:s(2)},treeBox:[[s(3),s(4),s(5)],[s(6),s(7),s(8)]],nodes:[],L:[],junction:null},{nodes:u,L:A}=d,c=P3;for(let m=0;m<n;m++,c+=G3){let h={p:new J(t.getFloat32(c,!0),t.getFloat32(c+4,!0),t.getFloat32(c+8,!0)),r:t.getFloat32(c+12,!0),parent:t.getInt32(c+16,!0),kids:[]};u.push(h),h.parent>=0&&u[h.parent].kids.push(m)}let l=m=>t.getInt8(c+m)/127;for(let m=0;m<o;m++,c+=U3)A.push({c:new J(a[0]+t.getInt16(c,!0)/1e3,a[1]+t.getInt16(c+2,!0)/1e3,a[2]+t.getInt16(c+4,!0)/1e3),n:new J(l(6),l(7),l(8)).normalize(),t:new J(l(9),l(10),l(11)).normalize(),s:.1+t.getUint8(c+12)/255*.4,cell:t.getUint8(c+13),seed:t.getUint8(c+14)/255,k:t.getUint16(c+16,!0)});if(i){let m=d.junction={count:i,P:new Float32Array(i*3),N:new Float32Array(i*3),UV:new Float32Array(i*2),UV2:new Float32Array(i*2),W:new Float32Array(i),I:new Uint16Array(f)};for(let h=0;h<i;h++,c+=W3){for(let v=0;v<3;v++)m.P[h*3+v]=a[v]+t.getInt16(c+v*2,!0)/1e3,m.N[h*3+v]=t.getInt8(c+6+v)/127;m.W[h]=t.getUint8(c+9)/255;for(let v=0;v<2;v++)m.UV[h*2+v]=t.getInt16(c+10+v*2,!0)/2048,m.UV2[h*2+v]=t.getInt16(c+14+v*2,!0)/2048}for(let h=0;h<f;h++,c+=2)m.I[h]=t.getUint16(c,!0)}return d.origin=a,d}var ia={x0:21.507,x1:37.507000000000005,y0:3.114,y1:21.114,trunk_base_world:[29.507,1.114,-3.097],painted_crown_extent_m:{dx:[-3.4000000000000004,6.9],dy:[4.3,15.2]},reference_trunk_base_px:[3013,1060],px_per_m:30.624,note:"V223: keep-probability of a leaf by its drawn (x, y) in the world; the painting crown relative to its own trunk base, placed on ours (scripts/crown_mask.py)"};var q3=oo.has("house"),Ed={front:4.24,rear:4.28};function bd(e,t,n,o,a,s,i){let f=u=>new t.Color(...u.map(A=>A/255)).convertSRGBToLinear(),d={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:f(n.lit_srgb)},uFrontLit:{value:f(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:f(n.shade_srgb)},uRearShade:{value:f(n.rear_shade_srgb)},uPlasterMedian:{value:f(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:f([127,128,110])},uPlasterSun:o,uPlasterLive:i,uLimeTile:Sn.lime,uShMatrix:a.matrix,uShMap:a.map,uShSize:a.size,uShOn:a.on,uShLite:a.lite,uHwOpen:ln.rect,uHwOpenWall:ln.wall,uHwOpenKind:ln.kind};e.onBeforeCompile=u=>{Object.assign(u.uniforms,d),u.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+Di+na+Gu+es+s.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+u.fragmentShader.replace("#include <opaque_fragment>",`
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
      vec3 lit=mix(uPlasterLit,uFrontLit,front*(1.-.60*yard));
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

      ${Uu}
      outgoingLight+=porchLight(vec3(q.x,vPlasterLocal.z,-vPlasterLocal.y),vec3(0.,0.,-1.),1./gl_FragCoord.w)*(behind*(1.-wall)*(1.-.8*light))*vec3(.60,.54,.46)*mix(vec3(1.),pigment,.5);


      { vec4 B=uWearBounds; vec2 span=B.zw-B.xy; float west=step(q.x,.5*(B.x+B.z));


        vec2 mid_=.5*(B.xy+B.zw), walk=q, in_=max(vec2(0.),vec2(.30)-(.5*span-abs(q-mid_)));
        if(min(in_.x,in_.y)>0.){ vec2 turned=.60*atan(in_,in_.yx)/1.570796; walk+=sign(q-mid_)*(wall>.5?vec2(0.,turned.y-in_.y):vec2(turned.x-in_.x,0.)); }
        float round_=wall>.5?mix(walk.y-B.y,span.y+span.x+B.w-walk.y,west):mix(walk.x-B.z,span.y+B.z-walk.x,behind);
        round_*=43.2/(2.*(span.x+span.y));
        vec2 rake=vec2(dot(key,vec3(n.z,0.,-n.x)),key.y);
        outgoingLight*=limeRelief(vec2(round_,vPlasterLocal.z),rake,light); }


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z));
      ${q3?`{


        float far=smoothstep(30.,55.,max(1./gl_FragCoord.w,60.));


        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${Ed.rear},${Ed.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var V3={z:.958,top:4.55},K3={z:.99,top:4.538};function Bd({v:e,tri:t,rod:n,grain:o,mark:a}){let s=Vn[0],i=(s.x[0]+s.x[1])/2,f=9794382,d=7096885,u=5850422,A=12161886,c=(p,w,b,g,E)=>{t(p,w,b,E),t(p,b,g,E)};function l(p,w,b,g,E,B,r,x,y,I,S=!1){let Q=k=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([C,R])=>{let _=C*E/2,L=R*B/2,F=p(w+_,b+L,g+k);return F.uv=S?[L+b,_+w+k,.8]:[_+w,L+b+k,.8],F}),T=Q(0),M=Q(r);o(k=>k.uv),c(...M,x),c(...T.slice().reverse(),y);for(let k=0;k<4;k++){let C=(k+1)%4;c(T[k],T[C],M[C],M[k],k===2?I:y)}o(null)}function m(p,w){let b=-6.91+.558*w,g=4.218,E=.683*w,B=(T,M=0)=>{let k=.043-M;return[p(b-k,g+M,T),p(b+k,g+M,T),p(b+k,g+.144,T),p(b-k,g+.144,T)]},r=B(.01),x=B(.244),y=B(.25,.005);for(let T of[0,1,3]){let M=(T+1)%4;o(k=>[k.z+E,(T?k.y:k.x)+.59*E,.8]),c(r[T],r[M],x[M],x[T],d),c(x[T],x[M],y[M],y[T],f)}let I=.33*Math.sin(w*2.64);o(T=>{let M=T.x-i-b,k=M/.038+I;return[E+1.6*M,.37*E+.87*(T.y-g)-.016*k*k,.9]});let S=y[0],Q=y[3];for(let T=1;T<=4;T++){let M=y[0].clone().lerp(y[1],T/4),k=y[3].clone().lerp(y[2],T/4);c(S,M,k,Q,f),S=M,Q=k}o(null)}function h(){let p=(r,x,y)=>e(i+r,x,s.hinge[1]+y),b={x:i+-1.11,z:s.hinge[1]+.235,plate:a()};l(p,-1.11,1.58,.031,.094,.224,.052,u,4470061,A),b.arm=a(),n(p(-1.11,1.65,.054),p(-1.11,1.7,.235),.015,u),n(p(-1.11,1.7,.235),p(-1.11,1.636,.235),.012,A);let g=(r,x,y)=>p(-1.11+y*Math.cos(r*Math.PI/3),x,.235+y*Math.sin(r*Math.PI/3)),E=[[1.274,.005],[1.315,.083],[1.335,.094],[1.55,.115],[1.568,.141],[1.636,.034],[1.656,.023]];function B(r,x){for(let y=r;y<x;y++){let[I,S]=E[y],[Q,T]=E[y+1];for(let M=0;M<6;M++)c(g(M,I,S),g(M,Q,T),g(M+1,Q,T),g(M+1,I,S),[u,A,M%2?16764800:16770722,u,7823428,A][y])}}b.hood=a(),B(3,6),b.glass=a(),B(2,3),b.cage=a();for(let r=0;r<6;r++)n(g(r,1.33,.095),g(r,1.556,.122),.007,u);b.foot=a(),B(0,2),b.end=a();for(let r=0;r<23;r++)m(p,r);return v(e,V3),b}function v(p,{z:w,top:b}){let g=-5.355,E=0;for(;g<8.285;){let B=Math.min(.36+.13*(.5+.5*Math.sin(E*2.39)),8.285-g),r=b+.006*Math.sin(E*1.73),x=.004*Math.sin(E*3.1+.6);l(p,g+B/2,(r+b-.08)/2,w-.03+x,B+.001,r-b+.08,.03,[10324588,10982517,9732452][E%3],8219731,11574396),g+=B,E++}l(p,1.465,b-.041,w-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:h,rear:()=>v((p,w,b)=>e(2.93-p,w,-7.025-b),K3)}}function Id(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),a=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>a&&o>4.3&&e.setY(t,a)}}var or={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},cs={v:.508,height:.056,run:.42};function Cd(e){let{position:t,uv:n}=e.attributes,o=e.index,a=new Set,s=new Set;for(let f=0;f<o.count;f+=3){let d=[o.getX(f),o.getX(f+1),o.getX(f+2)],u=d.every(A=>(t.getX(A)<-4.95||t.getX(A)>7.87)&&t.getY(A)>4.3&&n.getY(A)>.74&&n.getY(A)<.775);d.forEach(A=>(u?a:s).add(A))}let i=0;for(let f of a)if(!s.has(f)){let d=t.getX(f),u=t.getY(f),A=t.getZ(f),c=u+.8167*Math.abs(A+3.5125)-8.057,l=Math.min(1,Math.max(0,d<0?-4.98-d:d-7.91)/.4);n.setXY(f,A*cs.run,cs.v+cs.height*Math.min(1,Math.max(0,l>.9?.5+c*3.2:l*.5))),i++}return{count:i,shared:a.size-i}}function Sd(e){let{position:t,uv:n}=e.attributes,o=e.index,a=l=>{let m=t.getX(l),h=t.getY(l),v=t.getZ(l);return(m<or.x[0]||m>or.x[1])&&h>or.y[0]&&h<or.y[1]&&v>or.z[0]&&v<or.z[1]},s=l=>t.getX(l)>7.89&&t.getY(l)>.004&&t.getY(l)<.09&&t.getZ(l)>-5.85&&t.getZ(l)<-4.57,i=l=>t.getX(l)>7.88&&t.getX(l)<7.915&&t.getZ(l)>.705&&t.getZ(l)<.74&&t.getY(l)>3.9&&t.getY(l)<4.74,f=new Set,d=new Set,u=0,A=0;for(let l=0;l<o.count;l+=3){let m=[o.getX(l),o.getX(l+1),o.getX(l+2)];if(m.every(s)){for(let v=1;v<3;v++)o.setX(l+v,m[0]);u++}if(m.every(i)){for(let v=1;v<3;v++)o.setX(l+v,m[0]);A++}let h=m.every(a)?f:d;m.forEach(v=>h.add(v))}let c=0;for(let l of f)if(!d.has(l)){let m=t.getX(l),h=t.getY(l),v=t.getZ(l);n.setXY(l,(m+v)*cs.run,cs.v+cs.height*(h-or.y[0])/(or.y[1]-or.y[0])),c++}return{count:c,shared:f.size-c,planks:u,ribbons:A}}function Md(e,t,n,o,a,s=[]){let i=(r,x,y)=>new e.Vector3(r,x,y),f=[],d=[],u=[],A=[],c=null,l,m=null;function h(r,x,y,I){let S=new e.Color(I),Q=f.length/3;m?.all&&m.push(Q,Q+1,Q+2);for(let T of[r,x,y]){T.formNormal&&A.push([f.length/3,T.formNormal]),f.push(T.x,T.y,T.z);let M=T.formTint||S;d.push(M.r,M.g,M.b),c?u.push(...c(T)):u.push(0,0,0)}}function v(r,x,y,I){let S=x.clone().sub(r).normalize(),Q=S.clone().cross(Math.abs(S.z)<.9?i(0,0,1):i(0,1,0)).normalize(),T=S.clone().cross(Q),M=k=>Q.clone().multiplyScalar(y*Math.cos(k*Math.PI/3)).addScaledVector(T,y*Math.sin(k*Math.PI/3));for(let k=0;k<6;k++){let C=M(k),R=M(k+1),_=r.clone().add(C),L=x.clone().add(C),F=r.clone().add(R),z=x.clone().add(R);h(_,F,L,I),h(F,z,L,I),h(x,L,z,I)}}function p(r,x){let y=new e.BufferGeometry;y.setAttribute("position",new e.Float32BufferAttribute(f,3)),y.setAttribute("color",new e.Float32BufferAttribute(d,3)),y.computeVertexNormals(),y.computeBoundingBox(),y.computeBoundingSphere();for(let[Q,T]of A)y.attributes.normal.setXYZ(Q,T.x,T.y,T.z);A.length=0;let I=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});if(r===a&&(y.setAttribute("mill",new e.Float32BufferAttribute(u,3)),I.customProgramCacheKey=()=>"painted-sills",I.onBeforeCompile=Q=>{Q.uniforms.uTimber=Io(),Q.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),Q.fragmentShader=Yo+`varying vec3 vMill;
`+Q.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          ${l?"if(vLantern.w<.5) ":""}diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)}),r!==a&&(I.userData.glints=!0),n(I),r===a&&l&&cc(I,l,!0),r!==a){let Q=I.onBeforeCompile,T=I.customProgramCacheKey.bind(I);I.onBeforeCompile=(M,k)=>{Q(M,k),M.fragmentShader=M.fragmentShader.replace("#include <opaque_fragment>",`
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
          #include <opaque_fragment>`)},I.customProgramCacheKey=()=>T()+"-lever-catch"}let S=new e.Mesh(y,I);return S.name=x,S.userData.doorHardware=r!==a,S.userData.houseWarp=!0,S.userData.keepPainted=!0,S.receiveShadow=!0,r.add(S),m&&(S.userData.broad=m),m=null,f.length=d.length=u.length=0,S}for(let[r,x]of[o,t].entries()){if(!x)continue;let y=Vn[r],I=y.x[1]-y.x[0],S=y.y[1]-y.y[0];m=[];let Q=(T,M,k)=>i(y.x[0]+I*T,y.y[1]-S*M,k);for(let T of[!1,!0]){let z=function(G,H){let P,N=[];G.forEach(([q,V,O,Y,te],ee)=>{let ae=G[Math.max(0,ee-1)],oe=G[Math.min(G.length-1,ee+1)],Z=Math.atan2(ae[0]-oe[0],oe[2]-ae[2]),$=i(oe[0]-ae[0],oe[1]-ae[1],M*(oe[2]-ae[2])),me=(oe[3]-ae[3])/Math.max(1e-4,$.length());$.normalize();let he=[],ue=T?12947025:12883546;function ge(le){let Me=Math.max(0,Math.cos(le-1.07));return new e.Color(ue).multiplyScalar(te*(.6+.31*Math.sin(le)+.66*Me**16+.26*Math.cos(3*le+.5)**8))}for(let le=0;le<H;le++){let Me=le*2*Math.PI/H,De=Y*Math.cos(Me),ke=Y*Math.sin(Me),se=i(L.x+q+De*Math.cos(Z),L.y+V+ke,k+M*(O+De*Math.sin(Z)));if(ee>=9){let pe=i(Math.cos(Me)*Math.cos(Z),Math.sin(Me),M*Math.cos(Me)*Math.sin(Z));se.formNormal=pe.addScaledVector($,-pe.dot($)-me).normalize(),se.formTint=ge(Me)}he.push(se)}if(N.push([]),P)for(let le=0;le<H;le++){let Me=f.length/3;ee===1&&(N[0][le]=Me),N[ee][le]=Me+1;let De=(le+1)%H,ke=ee>9?ue:ge((le+.5)*2*Math.PI/H);Y>0&&h(P[le],he[le],he[De],ke),h(P[le],he[De],P[De],ke)}P=he});let W=[1,9,13,15,17,20,G.length-1];for(let q=1;q<W.length;q++)for(let V=0;V<H;V+=6){let O=N[W[q-1]],Y=N[W[q]],te=(V+6)%H;m.push(O[V],Y[V],Y[te],O[V],Y[te],O[te])}},M=T?-y.side:y.side,k=T?y.inner:y.hinge[1],C=(G,H,P)=>Q(G,H,k+M*P),R=T?9856308:10975296,_=T?4599331:6899249,L=C(.823,.454,0),F=(G,H,P)=>{let[N,W]=[[-1,-.81],[-.68,-1],[.68,-1],[1,-.81],[1,.81],[.68,1],[-.68,1],[-1,.81]][G%8];return i(L.x+N*(.023-H),L.y+W*(.074-H)-.009,k+M*P)};m.all=!0;for(let G=0;G<8;G++){let H=F(G,0,.001),P=F(G+1,0,.001),N=F(G,.003,.005),W=F(G+1,.003,.005);h(H,P,N,R),h(N,P,W,G<3?_:R),h(N,W,C(.823,.454,.005),_)}m.all=!1,z([[0,0,0,.032,.32],[0,0,.006,.032,.37],[0,0,.009,.029,1.24],[0,0,.01,.026,.57],[0,0,.012,.025,1.15],[0,0,.014,.019,.68],[0,0,.017,.016,.45],[0,0,.021,.017,1.16],[0,0,.023,.013,.69],[0,0,.046,.012,.74],[-.003,0,.054,.012,.86],[-.009,.001,.061,.012,1],[-.018,.002,.064,.011,.87],[-.026,.003,.065,.013,1.22],[-.029,.003,.065,.013,.59],[-.034,.003,.065,.011,.86],[-.06,.001,.065,.012,1.08],[-.088,-.005,.065,.014,1],[-.106,-.007,.064,.014,.91],[-.117,-.006,.061,.013,.79],[-.124,-.004,.056,.011,1.1],[-.128,-.003,.05,.008,.79],[-.129,-.003,.046,0,.47]],24);for(let G of[.454-.052/S,.454+.069/S])v(C(.823,G,0),C(.823,G,.008),.005,R),v(C(.82,G-6e-4,.0082),C(.826,G+6e-4,.0082),72e-5,_);let D=.454+.044/S;v(C(.823,D,.005),C(.823,D,.006),.0058,2431252),h(C(.823,D,.006),C(.818,D+.007,.006),C(.828,D+.007,.006),2431252),m.all=!0;let U=[C(.5,.151,.009),C(.555,.198,.009),C(.5,.245,.009),C(.445,.198,.009)];for(let G=0;G<4;G++)v(U[G],U[(G+1)%4],.008,G<2?_:R);m.all=!1}m.all=!0;for(let T of[.17,.83]){let M=(C,R,_)=>Q(C,T+R/S,y.hinge[1]+y.side*_),k=[[.011,-.034],[.083,-.034],[.235,-.014],[.253,-.024],[.284,0],[.253,.024],[.235,.014],[.083,.034],[.011,.034]];for(let C=0;C<k.length;C++){let R=k[C],_=k[(C+1)%k.length];h(M(.063,0,.017),M(...R,.014),M(..._,.014),C<4?6047028:5455405),h(M(...R,0),M(..._,0),M(..._,.014),3155234),h(M(...R,0),M(..._,.014),M(...R,.014),C<4?9729101:3155234)}m.all=!1;for(let C of[.061,.137,.25]){v(M(C,0,.014),M(C,0,.019),.011,5322530),v(M(C,0,.019),M(C,0,.023),.009,11700563),v(M(C,0,.023),M(C,0,.024),.0068,14858102);let R=.0028*Math.sin(38*C);v(M(C-.004,-R,.0241),M(C+.004,R,.0241),96e-5,5255716)}m.all=!0,v(M(.018,-.059,.016),M(.018,.059,.016),.015,4469796)}p(x,y.id+"_lever")}let w=r=>{let x=r.geometry.boundingBox;return x.max.x-x.min.x<x.max.z-x.min.z?"gable":x.min.z>-3.52?"front":"rear"},b=0;function g(r,x,y,{door:I,pair:S,wall:Q,underEave:T,sunk:M=0}){let k=x/2,C=y/2,R=I?.092:.066,_=[4601385,11045210,7760717,11835493,5589042];function L(U,G,H,P,N,W,q,V=_){let O=N/2,Y=Math.min(.011,O*.42),te=[[-O,W],[-O,q-Y],[-O+Y,q],[O-Y,q],[O,q-Y],[O,W]],ee=++b*.381;function ae($){return te.map(([me,he])=>{let ue=U?r(G+me,H+$,he):r(G+$,H+me,he);return ue.boardUV=[$+ee,me+he*.46+ee*.37,1],ue})}let oe=ae((U?-1:1)*P/2),Z=ae((U?1:-1)*P/2);c=$=>$.boardUV;for(let $=0;$<5;$++)h(oe[$],oe[$+1],Z[$],V[$]),h(Z[$],oe[$+1],Z[$+1],V[$]),$>0&&$<5&&(h(oe[0],oe[$],oe[$+1],6047541),h(Z[0],Z[$],Z[$+1],7559744));c=null}let F=[3615524,7821113,5325358,8874305,4272676],z=k+(I?.006:-.025),D=2*(z+R);for(let U of[-1,1]){let G=U*(z+R/2);L(!0,G,0,y,R,-.028,.053-M),L(!0,U*(z+.008),0,y,.016,.049,.067,F);for(let H of[C-.072,.082-C])v(r(G,H,.05),r(G,H,.058),.007,5193004)}if(T)Q==="front"?(L(!1,0,C+.028,D,.056,-.026,.065),b+=2,L(!1,0,C+.064,D+.056,.022,.008,.094,F)):(b+=3,L(!1,0,C+.069,D+.104,.022,.008,.118,F));else{if(L(!1,0,C+.031,D,.062,-.026,.064),L(!1,0,C+.069,D+.044,.018,-.019,.077,F),L(!1,0,C+.095,D+.106,.034,-.025,I?.16:.108),S&&L(!0,0,0,y,.082,-.012,.063),I||S)return;L(!1,0,C+.117,D+.119,.013,.008,.116,F)}for(let U of[-C*.685,C*.67]){let G=z-.011;v(r(G,U-.042,.071),r(G,U+.042,.071),.012,5784622),v(r(G,U+.028,.071),r(G,U+.043,.071),.013,12095838)}if(Q==="front"){L(!1,0,-C-.026,D,.055,-.026,.053);return}L(!1,0,-C-.063,D-.071,.072,-.032,.054,F),L(!1,0,-C-.015,D+.102,.049,-.036,.157),L(!1,0,-C-.047,D+.067,.017,.021,.135,F);for(let U of[-1,1]){let G=U*(k-.053),H=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],P=q=>H.map(([V,O])=>r(G+q*.025,V-C,O)),N=P(-1),W=P(1);for(let q=1;q<N.length;q++)h(N[q-1],W[q-1],N[q],5323305),h(W[q],W[q-1],N[q],6769974),q>1&&(h(N[0],N[q-1],N[q],5654063),h(W[0],W[q-1],W[q],8480330))}}let E=Bd({v:i,tri:h,rod:v,grain:r=>{c=r},mark:()=>f.length/3}),B={};for(let r of[...s].sort((x,y)=>w(x).localeCompare(w(y)))){let _=function(F,z,D,U,G){let H=D*.5,P=[[-U,-.003],[-U,G-.005],[-U*.65,G],[U*.65,G],[U,G-.005],[U,-.003]],N=P.map(([V,O])=>F?R(z+V,-H,O):R(-H,z+V,O)),W=P.map(([V,O])=>F?R(z+V,H,O):R(H,z+V,O)),q=F?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let V=0;V<5;V++)h(N[V],N[V+1],W[V],q[V]),h(W[V],N[V+1],W[V+1],q[V])},x=w(r),y=B[x]??={start:f.length/3,count:0};if(!y.count&&(x==="front"&&o||x==="rear"&&t)){x==="front"?l=E.porch():E.rear();let F=Vn[x==="front"?0:1];g((z,D,U)=>i((F.x[0]+F.x[1])/2+F.side*z,(F.y[0]+F.y[1])/2+D,F.hinge[1]+F.side*U),F.x[1]-F.x[0],F.y[1]-F.y[0],{door:!0,sunk:x==="rear"?.035:0})}let I=r.geometry.boundingBox,S=I.getCenter(i()),Q=I.getSize(i()),T=Q.z>Q.x,M=T?i(Math.sign(S.x-1.47),0,0):i(0,0,Math.sign(S.z+3.52)),k=i(0,1,0).cross(M),C=Math.max(Q.x,Q.z),R=(F,z,D)=>S.clone().addScaledVector(k,F).addScaledVector(M,D).setY(S.y+z);v(R(-.038,.005,.036),R(.022,.005,.036),.009,6705206),v(R(.018,.005,.036),R(.03,.028,.04),.01,11962696),_(!0,0,.94*Q.y,.016*C,.026),_(!1,0,.91*C,.009*Q.y,.02);for(let F of[-1,1])_(!0,F*.452*C,.94*Q.y,.012*C,.022),_(!1,F*.462*Q.y,.92*C,.008*Q.y,.023);x==="rear"&&S.y<2.4&&S.x>3?S.x<4.666&&g((F,z,D)=>R(F-C*.5,z,D),2*C,Q.y,{pair:!0}):g(R,C,Q.y,{wall:x,underEave:!T&&S.y>2.4}),y.count=f.length/3-y.start}f.length&&(p(a,"window_beads").userData.sashRanges=B)}var{sin:Ys,cos:u0,PI:Y3,hypot:kd,abs:Qd,min:j3,max:Td,floor:wc}=Math,ls=2*Y3,fs=[10,-1],Ec={near:320,far:520,last:46},J3=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],Rd=[12890517,11904138,13812648,11117204,12558983,10724766,11776938,11575175],X3=[28,14,7],$3=(e,t,n)=>{let o=j3(1,Td(0,(n-e)/(t-e)));return o*o*(3-2*o)};function Z3(e,t){if(J3.some(([a,s,i])=>kd(e-a,t-s)<i))return 0;let n=e-gt.centre[0],o=t-gt.centre[1];return Qd(n*gt.axis[0]+o*gt.axis[1])<3.4&&Qd(o*gt.axis[0]-n*gt.axis[1])<.95?0:$3(-.42,.55,.62*Ys(.41*e+.57*t+1.1)+.38*Ys(1.13*t-.74*e+2.3))}function Dd(e,t,n=()=>!1,o=!1,a=()=>!1){let s=4580,i=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,f=[],d=[],u=[],A=[],c=[],l=new Map,m=new ft,h=(x,y)=>wc(x)*512+wc(y),v=(x,y,I)=>{for(let S=-1;S<=1;S++)for(let Q=-1;Q<=1;Q++)for(let[T,M,k]of l.get(h(x+S,y+Q))||[])if(kd(x-T,y-M)<.86*(I+k))return!0;return!1},p=0,w=0,b=0;function g(x,y,I){let S=e(x,y);if(S==null||S<t-.055-.3*I||S>t+.075||n(x,y,I)||v(x,y,I))return!1;let Q=h(x,y);l.has(Q)||l.set(Q,[]),l.get(Q).push([x,y,I]);let T=I>.14,M=X3[T?0:I>.045?1:2]-(o&&I>.045?T?6:2:0),k=T?o?6:9:I>.045?3:2,C=i()*ls,R=.6+.34*i(),_=I*(T?.36+.3*i():.34+.3*i()),L=[i()*ls,i()*ls,i()*ls],F=[.04+.08*i(),.03+.05*i(),.05*i()],z=(i()-.5)*.7,D=[(i()-.5)*.34,(i()-.5)*.34],U=u0(C),G=Ys(C),H=f.length/3,P=m.set(Rd[wc(i()*Rd.length)]).multiplyScalar(.82+.3*i()).toArray(),N=(p+b)*.618034%1;return a(x,y,I)?(b++,!0):(nc(oc({lobes:L,deep:F,lean:z,off:D,big:T}),M,k,H,(W,q,V)=>{let O=I*W,Y=I*R*V;f.push(x+U*O-G*Y,S+_*q,y+G*O+U*Y),d.push(...P),u.push(I),A.push(N,q)},c,T?1:.9),p++,I>.14&&w++,!0)}let E=null;for(let x=0;x<ls;){let y=u0(x),I=Ys(x),S=E===null?12:Td(12,E-3),Q=S;for(;Q<60;){let F=e(fs[0]+y*Q,fs[1]+I*Q);if(F==null||F<t)break;S=Q,Q+=.4}if(Q>=60){x+=.02,E=null;continue}for(let F=0;F<7;F++){let z=(S+Q)/2,D=e(fs[0]+y*z,fs[1]+I*z);D!=null&&D>=t?S=z:Q=z}E=S;let T=fs[0]+y*S,M=fs[1]+I*S,k=Z3(T,M),C=.3+.34*i();if(x+=C/S,i()>.72*k)continue;let R=(F,z)=>[T-I*F+y*z,M+y*F+I*z],_=i();if(k>.3&&_<.12){let F=.15+.19*i()**1.5,z=R(0,.1+.55*i());if(g(...z,F))for(let D=0;D<3;D++){let U=i()*ls,G=.03+.07*i()**2;g(z[0]+u0(U)*(F+G)*1.02,z[1]+Ys(U)*(F+G)*1.02,G)}}let L=wc((o?.5:1)*(1+3.4*k));for(let F=0;F<L;F++)g(...R((i()-.5)*.9,-.32+1.15*(i()+i())/2),(o?.03:.018)+.1*i()**2.4)}let B=new at;for(let[x,y,I]of[["position",f,3],["color",d,3],["girth",u,1],["worn",A,2]])B.setAttribute(x,new _e(y,I));B.setIndex(c),B.computeVertexNormals();let r=new Ie(B,new it({vertexColors:!0}));return r.name="shore_stones",r.userData.stones=p,r.userData.boulders=w,ev(r.material,t),r}function ev(e,t){e.customProgramCacheKey=()=>"worn-stones",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn, vWornAt, vWornN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vWorn = vec3(worn, girth); vWornAt = position; vWornN = normal;
      { float away = distance(position, cameraPosition); transformed.y -= (girth * .95 + .03) * smoothstep(${Ec.near}., ${Ec.far}., away * max(1. / girth, ${(Ec.far/Ec.last).toFixed(2)})); }`),n.fragmentShader=`varying vec3 vWorn, vWornAt, vWornN;
`+$a+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = wornStone(vColor.rgb, vWornAt, normalize(vWornN), cameraPosition, vWorn, ${t.toFixed(4)});`)}}function zd(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let a=new Map,s=[],i=new Int32Array(o.count);for(let g=0;g<o.count;g++){let E=[o.getX(g),o.getY(g),o.getZ(g)],B=E.map(r=>Math.round(r*1e4)).join();a.has(B)||(a.set(B,s.length),s.push(E)),i[g]=a.get(B)}let f=s.length,d=(g,E)=>g<E?g*f+E:E*f+g,u=new Map;for(let g=0;g<n.count;g+=3)for(let E=0;E<3;E++){let B=i[n.getX(g+E)],r=i[n.getX(g+(E+1)%3)];B!==r&&u.set(d(B,r),(u.get(d(B,r))||0)+1)}let A=[...u].filter(([,g])=>g===1).map(([g])=>[Math.floor(g/f),g%f]),c=[...new Set(A.flat())],l=new Map;for(let[g,E]of A){let B=s[g],r=s[E].map((I,S)=>I-B[S]),x=Math.hypot(...r);if(x<2*.004)continue;let y=[];for(let I of c){let S=[s[I][0]-B[0],s[I][1]-B[1],s[I][2]-B[2]],Q=(S[0]*r[0]+S[1]*r[1]+S[2]*r[2])/x/x;Q*x<.004||(1-Q)*x<.004||Math.hypot(S[0]-Q*r[0],S[1]-Q*r[1],S[2]-Q*r[2])<.001&&y.push(I)}y.length&&l.set(d(g,E),y)}if(!l.size)return 0;let m=[],h=[...i],v=[],p=g=>s[h[g]],w=g=>{for(let E=0;E<3;E++){let B=g[E],r=g[(E+1)%3],x=g[(E+2)%3],y=p(B),I=p(r),S=l.get(d(h[B],h[r]))||l.get(g.cut?.[E]);if(!S)continue;let Q=I.map((D,U)=>D-y[U]),T=Q[0]**2+Q[1]**2+Q[2]**2,M=D=>((s[D][0]-y[0])*Q[0]+(s[D][1]-y[1])*Q[1]+(s[D][2]-y[2])*Q[2])/T,k=S.map(D=>[M(D),D]).filter(([D])=>D>1e-4&&D<1-1e-4).sort((D,U)=>D[0]-U[0]);if(!k.length)continue;let[C,R]=k[k.length>>1],_=o.count+m.length,L=g.cut?.[E]??d(h[B],h[r]);m.push([B,r,C]),h.push(R);let F=[B,_,x],z=[_,r,x];F.cut=[L,void 0,g.cut?.[(E+2)%3]],z.cut=[L,g.cut?.[(E+1)%3],void 0],w(F),w(z);return}v.push(g[0],g[1],g[2])};for(let g=0;g<n.count;g+=3)w([n.getX(g),n.getX(g+1),n.getX(g+2)]);let b=o.count+m.length;for(let[g,E]of Object.entries(e.attributes)){let B=E.itemSize,r=new t(new E.array.constructor(b*B),B,E.normalized);for(let x=0;x<o.count;x++)for(let y=0;y<B;y++)r.setComponent(x,y,E.getComponent(x,y));m.forEach(([x,y,I],S)=>{let Q=o.count+S;for(let T=0;T<B;T++)r.setComponent(Q,T,g==="position"?s[h[Q]][T]:r.getComponent(x,T)*(1-I)+r.getComponent(y,T)*I)}),e.setAttribute(g,r)}return e.setIndex(new t(new(b>65535?Uint32Array:Uint16Array)(v),1)),m.length}function _d(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,a=Int32Array.from({length:n.count},(A,c)=>c),s=A=>{for(;a[A]!==A;)A=a[A]=a[a[A]];return A};for(let A=0;A<n.count;A++){let c=[n.getX(A),n.getY(A),n.getZ(A)].map(l=>Math.round(l*1e3)).join();o.has(c)?a[s(A)]=s(o.get(c)):o.set(c,A)}for(let A=0;A<t.count;A+=3){let c=s(t.getX(A));a[s(t.getX(A+1))]=c,a[s(t.getX(A+2))]=c}let i=new Map;for(let A=0;A<t.count;A+=3){let c=s(t.getX(A)),l=i.get(c)||i.set(c,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(c);l.n++;for(let m=0;m<3;m++){let h=t.getX(A+m);[n.getX(h),n.getY(h),n.getZ(h)].forEach((v,p)=>{l.lo[p]=Math.min(l.lo[p],v),l.hi[p]=Math.max(l.hi[p],v)})}}let f=A=>{let c=i.get(A),[l,m,h]=c.hi.map((v,p)=>v-c.lo[p]);return c.n<=24&&l<.4&&h<.4&&l>.1&&h>.1&&m>4},d=[];for(let A=0;A<t.count;A+=3)f(s(t.getX(A)))||d.push(t.getX(A),t.getX(A+1),t.getX(A+2));let u=(t.count-d.length)/3;return u&&e.setIndex(new t.constructor(new t.array.constructor(d),1)),u}var Ld={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var d0={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var bc={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Rr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var xe={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_",treeTable:"WEB_tree_table_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};function h0(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),Fd(e)}function Fd(e){return(e.parent?e.parent.matrixWorld.clone().invert():new tt).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new pt().setFromObject(e)}async function Hd(e,t){let n=e.geometry,{position:o,normal:a,tangent:s}=n.attributes;if(!o||Object.keys(n.morphAttributes).length)return h0(e);e.updateWorldMatrix(!0,!1);let i=e.matrixWorld,f=new xr().getNormalMatrix(i),d=new J,u=new pt;for(let A=0;A<o.count;A++)A%8192||await t(),d.fromBufferAttribute(o,A).applyMatrix4(i),o.setXYZ(A,d.x,d.y,d.z),u.expandByPoint(d.fromBufferAttribute(o,A));o.needsUpdate=!0;for(let A of[a,s])if(A){for(let c=0;c<A.count;c++)c%8192||await t(),d.fromBufferAttribute(A,c),A===a?d.applyNormalMatrix(f):d.transformDirection(i),A.setXYZ(c,d.x,d.y,d.z);A.needsUpdate=!0}return n.boundingBox=u,n.boundingSphere=u.getBoundingSphere(new Ot),Fd(e)}var Bc=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Nd=[],Pd=e=>{Nd.push(e)},ro=e=>{for(let t of Nd)t(e);Bc&&window.parent.postMessage({isola:"v1",...e},location.origin)},sv={opening:!1};function Gd(e,t,n){return new Promise(o=>{let a=null,s=!1,i=()=>{clearTimeout(f),removeEventListener("message",d),o(a)},f=setTimeout(()=>{s||i()},2500);function d(u){u.origin!==location.origin||!u.data||(u.data.isola==="ack"?(s=!0,sv.opening=!!u.data.opening):u.data.isola==="go"&&(u.data.world instanceof Blob&&(a=u.data.world),i()))}addEventListener("message",d),ro({type:"hello",glb:e,build:t,bytes:n})})}function Ud(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let a=Array.from({length:32},()=>new J),s=new Uint8Array(32),i=new J,f=new He(new Float32Array(o.count*3),3);for(let h=0;h<o.count;h++){let v=Math.round(31*o.getX(h));if(v<0||v>31)return null;o.getY(h)<.99&&(a[v].add(i.fromBufferAttribute(n,h).applyMatrix4(e.matrixWorld)),s[v]++)}if(s.some(h=>h!==8))return null;let d=new J(.006,0,.06),u=new Float32Array(32),A=new J,c=0,l=0,m=0;for(let h=0;h<a.length;h++){let v=Math.max(0,(h-2)/29),p=4*v*(1-v);a[h].multiplyScalar(1/s[h]).addScaledVector(d,Qt.smoothstep(v,.9,1)),h&&(i.subVectors(a[h],a[h-1]),u[h]=u[h-1]+i.length(),i.normalize(),A.addScaledVector(i,v-l),c+=i.y*(p-m)),l=v,m=p}if(Math.abs(c)<.01)return null;for(let h=0;h<o.count;h++){let v=Math.round(31*o.getX(h));f.setXYZ(h,Math.max(0,(v-2)/29),u[v],o.getY(h))}return t.setAttribute("cord",f),{eye:a[2],sag:A.divideScalar(c),tie:d}}var Wd=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,Od=`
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
`;var{sin:As,cos:Ic,PI:js,abs:$o,min:ao,max:Nt,hypot:Js,floor:p0,sign:iv}=Math,yt=(e,t,n)=>new J(e,t,n),qd={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},cv=1,lv=2,Vd=3,fv=4,Kd=5,Av=6,Yd=7,jd=8,Jd=9,Xd=10,uv=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],dv={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},us=e=>e<=0?0:e>=12?13:e+.5,hv=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],$d=(e,t,n,o,a)=>t+.5*a*(n-e+a*(2*e-5*t+4*n-o+a*(3*(t-n)+o-e))),$s=(e,t)=>{if(e<0){let o=$s(0,t),a=$s(1,t);return o.map((s,i)=>2*s-a[i])}if(e>12){let o=$s(12,t),a=$s(11,t);return o.map((s,i)=>2*s-a[i])}if(e===0||e===12){let o=dv[e?1:-1][t];return[o[0],.0175,o[1]]}let n=uv[$o(e-6)][t];return[hv[e],n[0],n[1]]},mv=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>$s(o-1,t))),An=(e,t)=>{let n=ao(12.99999,Nt(0,t*13)),o=ao(11,Nt(0,n<1.5?0:p0(n-.5))),a=us(o),s=us(o+1),i=s-a,f=(n-a)/i,d=mv[e],u=(A,c)=>{let l=A?us(A)-us(A-1):1.5,m=A<12?us(A+1)-us(A):1.5,h=(d[A+1][c]-d[A][c])/l,v=(d[A+2][c]-d[A+1][c])/m;return(h*m+v*l)/(l+m)};return[0,1,2].map(A=>{let c=d[o+1][A],l=d[o+2][A],m=u(o,A)*i,h=u(o+1,A)*i,v=f*f,p=v*f;return(2*p-3*v+1)*c+(p-2*v+f)*m+(3*v-2*p)*l+(p-v)*h})},pv=(e,t)=>e<0?An(0,t).map((n,o)=>2*n-An(1,t)[o]):e>6?An(6,t).map((n,o)=>2*n-An(5,t)[o]):An(e,t),nr=(e,t)=>{let n=ao(5,p0(t)),o=t-n,a=[-1,0,1,2].map(s=>pv(n+s,e));return[0,1,2].map(s=>$d(a[0][s],a[1][s],a[2][s],a[3][s],o))},Zs=(e,t)=>{let o=nr(Nt(0,e-.004),t),a=nr(ao(1,e+.004),t),s=nr(e,Nt(0,t-.05)),i=nr(e,ao(6,t+.05)),f=yt(a[0]-o[0],a[2]-o[2],a[1]-o[1]);return yt(i[0]-s[0],i[2]-s[2],i[1]-s[1]).cross(f).normalize().multiplyScalar(-1)},m0=e=>{let t=0,n=1;for(let o=0;o<24;o++){let a=(t+n)/2;An(4,a)[0]<e?t=a:n=a}return(t+n)/2},ca=.027,Cc=(e,t,n=ca)=>{let o=nr(e,t),a=Zs(e,t);return yt(o[0]-a.x*n,o[2]-a.y*n,Nt(.004,o[1]-a.z*n))},Xs=e=>{let t=0,n=1;for(let o=0;o<24;o++){let a=(t+n)/2;An(6,a)[0]<e?t=a:n=a}return An(6,(t+n)/2)},Qo={x:.48,w:.05,y:.058,t:.0175};function Zd(e=!1){let{put:t,index:n,mesh:o}=Da(yt(1,1,1),e,900),[a,s]=qd.c,[i,f]=qd.axis,d=(b,g)=>g?yt(b.x*i-b.z*f,b.y,b.x*f+b.z*i):yt(a+b.x*i-b.z*f,.02+b.y,s+b.x*f+b.z*i),u=(b,g,E,B,r)=>r?n.push(b,E,g,b,B,E):n.push(b,g,E,b,E,B),A=(b,g)=>b*20+g,c=(b,g,E=0)=>{let B=Nt(0,ao(1,(Xs(Nt(-1.2,ao(1.2,b)))[2]-g)/.2)),r=g<Qo.y-.01?.3*Nt(0,1-Nt(0,$o($o(b)-Qo.x)-Qo.w)/.07):0,x=.26*Nt(0,ao(1,($o(b)-.8)/.25));return Nt(.25,1-.38*B-r-x*(.4+.6*B))},l=e?26:46,m=.0062;for(let b of[1,-1])for(let g=0;g<6;g++)for(let E of[0,1]){let B=e?[0,.5,1]:[0,.33,.67,1],r=[],x=E?[...B.map(y=>[y,-ca-m*.8*(1-y),0]),[1,-ca-m*.8,1]]:[[0,-.001,1],[0,m-.0014,1],...B.map(y=>[y+(y?0:.02),m*(1-y),0])];for(let[y,I,S]of x){let Q=[];for(let T=0;T<=l;T++){let M=T/l,k=M,C=ao(6,g+y),R=nr(k,C),_=Zs(k,C),L=ao(1,ao(k,1-k)*14),F=E?I:I*L,z=yt(R[0]+_.x*F,R[2]+_.y*F,Nt(E?.003:0,R[1]+_.z*F)),D=yt(0,1,0).addScaledVector(_,-_.y).normalize(),U=E?S?D.clone():_.clone().multiplyScalar(-1):S?D.clone().multiplyScalar(-1).addScaledVector(_,.35):_.clone();U.normalize(),z.z*=b,U.z*=b;let G=R[0],H=(y-.5)*2,P=Js(...An(g+1,k).map((N,W)=>N-An(g,k)[W]))/2;Q.push(t(d(z),d(U,1),[G,H*P,S?1:0,A(E?lv:cv,g+(b<0?6:0))],[P,1,1.2,E?c(G,R[2])*(S?.62:1):S?.5:1]))}r.push(Q)}for(let y=0;y+1<r.length;y++){if(!E&&y===1)continue;let I=E&&y===r.length-2?b>0:b>0!=!!E;for(let S=0;S<l;S++)u(r[y][S],r[y+1][S],r[y+1][S+1],r[y][S+1],I)}}function h(b,g,E,B,r,{r:x=.004,caps:y=[1,1],shade:I=()=>1,h:S=null}={}){let Q=e?1:2,T=4*(Q+1),M=[],k=[];for(let z=0;z<=g;z++)k.push(E(z/g));let C=0,R=k.map(([z,D],U)=>{let G=k[Nt(0,U-1)][0],H=k[ao(g,U+1)][0],P=H.clone().sub(G).normalize(),N=D.clone().addScaledVector(P,-D.dot(P)).normalize();return[z,P,N,P.clone().cross(N)]}),_=k.reduce((z,D,U)=>z+(U?D[0].distanceTo(k[U-1][0]):0),0),L=(z,D)=>{let[U,G,H,P]=R[z],[N,W]=S?S(z/g):[B,r],q=[],V=ao(x,N*.8,W*.8),O=D?V*.45:0;for(let Y=0;Y<4;Y++)for(let te=0;te<=Q;te++){let ee=(Y+te/Q)*js/2,ae=[1,-1,-1,1][Y],oe=[1,1,-1,-1][Y],Z=Ic(ee),$=As(ee),me=ae*(N-V-O)+Z*V,he=oe*(W-V-O)+$*V,ue=U.clone().addScaledVector(H,me).addScaledVector(P,he),ge=H.clone().multiplyScalar(Z).addScaledVector(P,$).addScaledVector(G,D*.8).normalize();q.push(t(d(ue),d(ge,1),[C-_/2,me,he,b],[N,W,_/2,I(ue,ge)]))}return q},F=ao(.0035,_/g*.3);for(let z=0;z<=g;z++)if(z&&(C+=k[z][0].distanceTo(k[z-1][0])),z===0&&y[0])M.push(L(0,-1)),R[0][0]=R[0][0].clone().addScaledVector(R[0][1],F),M.push(L(0,0));else if(z===g&&y[1]){let D=R[g][0].clone();R[g][0]=D.clone().addScaledVector(R[g][1],-F),M.push(L(g,0)),R[g][0]=D,M.push(L(g,1))}else M.push(L(z,0));for(let z=0;z+1<M.length;z++)for(let D=0;D<T;D++)u(M[z][D],M[z][(D+1)%T],M[z+1][(D+1)%T],M[z+1][D]);for(let z of[0,1])if(y[z]){let D=M[z?M.length-1:0],[U,G]=R[z?g:0],H=G.clone().multiplyScalar(z?1:-1),P=t(d(U),d(H,1),[(z?1:-1)*_/2,0,0,b],[B,r,_/2,I(U,H)]);for(let N=0;N<T;N++)z?n.push(P,D[N],D[(N+1)%T]):n.push(P,D[(N+1)%T],D[N])}}let v=yt(0,0,1),p=yt(0,1,0);{let b=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],g=b.length-1,E=x=>{let y=ao(g-1e-6,x*g),I=p0(y),S=y-I,Q=M=>b[Nt(0,ao(g,M))];return[0,1].map(M=>$d(Q(I-1)[M],Q(I)[M],Q(I+1)[M],Q(I+2)[M],S))},B=x=>.026+.012*Nt(0,ao(1,($o(x)-.8)/.3)),r=x=>{let y=E(Nt(0,x-.01)),I=E(ao(1,x+.01)),S=Js(I[0]-y[0],I[1]-y[1]);return[-(I[1]-y[1])/S,(I[0]-y[0])/S]};h(A(Yd,0),e?40:70,x=>{let y=E(x),I=r(x),S=B(y[0]);return[yt(y[0]+I[0]*S,y[1]+I[1]*S,0),v]},.0175,.03,{r:.006,h:x=>[.0175+.002*Nt(0,$o(x-.5)*2-.93)/.07,B(E(x)[0])]});for(let x of[1,-1])h(A(Yd,x>0?1:2),9,y=>{let I=x>0?1:0,S=y*5.9+.05,Q=nr(I,S);return[yt(Q[0]-x*(.04-.006*y),Q[2]+.012*(1-y),0),v]},.023,.016,{r:.004,shade:y=>c(y.x,y.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((b,g)=>{let E=m0(b);h(A(Vd,g),e?18:30,B=>{let r=B*2-1,x=$o(r)*5.88,y=Cc(E,x,ca+.0085);if(x<.9){let I=Cc(E,.9,ca+.0085);y.y=Nt(y.y,I.y)}return y.z*=iv(r)||1,$o(r)<.02&&(y.z=0),[y,yt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:B=>c(B.x,B.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([b,g],E)=>{let B=r=>-.0585+.078*r*r+.002*As(E*2.1);h(A(fv,E),e?6:12,r=>{let x=(r*2-1)*g;return[yt(x+.008*As(E*3),B(x),b*(1-.1*(x/g)**2)),v]},.048,.0065,{r:.0035,shade:(r,x)=>c(r.x,r.y+.03)*(x.y<-.3?.5:1)*(1-.22*Nt(0,($o(r.z)-.2)/.06))})});for(let b of[1,-1])h(A(Vd,b>0?10:11),e?10:18,g=>{let E=(g*2-1)*.74,B=m0(E),r=3,x=6;for(let I=0;I<18;I++){let S=(r+x)/2;nr(B,S)[2]<.029?r=S:x=S}let y=Cc(B,r,ca+.021);return y.y=.029,y.z*=b,[y,p]},.0125,.0065,{r:.003,shade:g=>c(g.x,g.y)});for(let b of[1,-1]){let g=m0(b*Qo.x),E=4,B=6;for(let x=0;x<18;x++){let y=(E+B)/2;nr(g,y)[2]<Qo.y?E=y:B=y}let r=Cc(g,E,ca+.004).z;h(A(jd,b>0?1:0),12,x=>[yt(b*Qo.x,Qo.y+.003*Ic((x-.5)*js),(x*2-1)*r),yt(1,0,0)],Qo.w,Qo.t,{r:.006,shade:(x,y)=>(y.y<-.3?.42:1)*(1-.34*Nt(0,($o(x.z)-.28)/.13))});for(let x of[1,-1]){let y=Xs(b*Qo.x);h(A(jd,2+(b>0?2:0)+(x>0?1:0)),6,I=>{let S=I*js/2,Q=y[2]-Qo.y-.012;return[yt(b*Qo.x,Qo.y+Qo.t+.004+Q*(1-Ic(S))*.92,x*(r-.004-.07*(1-As(S))+.01*I)),yt(1,0,0)]},.0095,.009,{r:.003,h:I=>[.0095,.007+.009*As(I*js)],shade:()=>.86})}}for(let b of[1,-1]){let g=(E,B,r)=>{let x=E,y=An(6,x),I=Zs(x,5.9),S=Js(I.x,I.z)||1,Q=yt(I.x/S,0,I.z/S);return yt(y[0]+Q.x*B,y[2]+r,Nt(.012,y[1]+Q.z*B)*b)};h(A(Kd,b>0?0:1),e?30:54,E=>{let B=Zs(E,5.9),r=Js(B.x,B.z)||1;return[g(E,-.0145,.0275),yt(B.x/r,.12,b*B.z/r)]},.0295,.0265,{r:.007,shade:(E,B)=>{let r=B.z*b<-.3;return B.y<-.4?.5:r?.74:1}}),h(A(Av,b>0?0:1),e?30:54,E=>{let B=Zs(E,5.8),r=Js(B.x,B.z)||1;return[g(E,.0065,-.0165),yt(0,1,0).addScaledVector(yt(B.x/r,0,b*B.z/r),-.12)]},.0125,.0085,{r:.006,shade:(E,B)=>B.y<-.4?.72:1})}for(let[b,g,E]of[[1,.945,1.225],[-1,.93,1.262]]){let B=e?5:9,r=e?4:8,x=S=>Nt(.003,Xs(b*S)[1]-.03),y=(S,Q)=>Xs(b*S)[2]+.03+.008*(1-Q*Q),I=[];for(let S=0;S<=B;S++){let Q=g+(E-g)*S/B,T=[];for(let M=0;M<=r;M++){let k=M/r*2-1,C=S===0?.035*(1-k*k):.035*(1-k*k)*(1-S/B)**2;T.push(t(d(yt(b*(Q+C),y(Q,k),k*x(Q))),d(yt(0,1,.06*k).normalize(),1),[b*(Q+C),k*x(Q),0,A(Jd,b>0?0:1)],[x(Q),1,1.3,1-.3*Nt(0,$o(k)-.72)/.28]))}I.push(T)}for(let S=0;S<B;S++)for(let Q=0;Q<r;Q++)u(I[S][Q],I[S][Q+1],I[S+1][Q+1],I[S+1][Q],b<0);h(A(Jd,b>0?2:3),e?6:12,S=>{let Q=S*2-1;return[yt(b*(g+.035*(1-Q*Q)),y(g,Q)-.01,Q*(x(g)+.006)),p]},.0125,.007,{r:.004,shade:(S,Q)=>Q.y<-.3?.5:.95})}for(let b of[1,-1]){let E=Xs(.15),B=E[2]+.054,r=b*(E[1]-.016);h(A(Kd,b>0?2:3),4,y=>[yt(.15+(y-.5)*.17,B+.0045,r),v],.023,.0085,{r:.005});let x=y=>{let I=(y-.5)*1.36*js;return yt(.15+.024*As(I)*(1+.1*$o(y-.5)*2),B+.052-.03*Ic(I),r)};h(A(Xd,0),e?9:16,y=>[x(y),v],.0052,.0046,{r:.0044}),h(A(Xd,1),2,y=>[yt(.15,B+.008+.016*y,r),v],.0064,.0064,{r:.006})}return o()}var eh=`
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
`;var wt={c:{value:new J(0,.02,0)},axis:{value:new Fe(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function th(e,t={value:.02}){wt.level=t,e.then(n=>{wt.c.value.set(n.center[0],.02,n.center[1]);let o=0,a=[1,0];for(let s of n.polygon)for(let i of n.polygon){let f=i[0]-s[0],d=i[1]-s[1],u=f*f+d*d;u>o&&(o=u,a=[f,d])}wt.axis.value.set(a[0],a[1]).normalize(),wt.ready=!0}).catch(()=>{})}var ds=e=>2*Math.PI/e;function oh(e,t=wt.level.value){wt.heave.value=t-.02+.02*Math.sin(e*ds(4.3))+.008*Math.sin(e*ds(3.1)+1.3),wt.roll.value=.021*Math.sin(e*ds(4.7)+.7)+.009*Math.sin(e*ds(3.3)),wt.pitch.value=.012*Math.sin(e*ds(3.9)+2)+.005*Math.sin(e*ds(5)+.4)}function nh(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&Ud(t),a={value:t.matrixWorld.clone().invert()},s=e.onBeforeCompile;e.onBeforeCompile=i=>{s&&s.call(e,i),Object.assign(i.uniforms,{uBoatC:wt.c,uBoatAxis:wt.axis,uBoatHeave:wt.heave,uBoatRoll:wt.roll,uBoatPitch:wt.pitch,uBoatInv:a}),o&&Object.assign(i.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||(i.uniforms.uBoatSea=wt.level);let f=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";i.vertexShader=f+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?Wd:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),i.fragmentShader=f+(n?"":za+eh)+i.fragmentShader.replace("#include <opaque_fragment>",(o?Od:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-"+(o?"mooring":n?"rope":"hull-v482")}var{sin:rr,cos:Sc,PI:gv,abs:ei,min:rh,max:ah}=Math,zn=(e,t,n)=>new J(e,t,n),g0=gv*2,sr={s:[-2.735,2.7],t:.446,top:.342,thick:.058},_n={t:.335,w:.083,y:[.118,.283]},ar={t:.372,w:.078,y:[.34,.418]},kr={r:.086,top:.876,foot:-1.25},la={r:.097,top:.868,tie:.735},v0={s:.092,t:.052,foot:-1.15},Po={s:.128,w:.04,y:[.04,.116],t:.7},sh=200,x0=150,y0=100,vv=()=>{let e=[],[t,n]=sr.s,o=29,a=t,s=Array.from({length:o},(d,u)=>.15+.062*Er(u+3)),i=Array.from({length:o-1},(d,u)=>.007+.01*Er(u+71)),f=(n-t-i.reduce((d,u)=>d+u,0))/s.reduce((d,u)=>d+u,0);return s.forEach((d,u)=>{e.push({s:a+d*f/2,w:d*f/2,k:u}),a+=d*f+(i[u]||0)}),e};function ih(e=!1){let{piece:t,bolt:n,put:o,index:a,mesh:s}=Da(zn(1,1,1),e,sh),[i,f]=gt.centre,[d,u]=gt.axis,A=zn(d,0,u),c=zn(-u,0,d),l=zn(0,1,0),m=(g,E,B)=>zn(i+d*g-u*E,B,f+u*g+d*E),h=1;for(let g of[-1,1])t(h++,m(sr.s[0]+.035,g*_n.t,(_n.y[0]+_n.y[1])/2),m(sr.s[1]-.04,g*_n.t,(_n.y[0]+_n.y[1])/2),l,(_n.y[1]-_n.y[0])/2,_n.w,{rows:14,r:.012,dark:(E,B)=>E>.02?.62:B*g>0?.8:.92});h=10;for(let{s:g,w:E,k:B}of vv()){let r=I=>Er(B*7+I)-.5,x=sr.top-sr.thick/2+.004*r(1),y=sr.t;t(h++,m(g+.006*r(2),-y+.02*r(3),x+.003*r(4)),m(g-.006*r(2),y+.02*r(5),x-.003*r(4)),A,E,sr.thick/2,{rows:9,r:.009,dark:(I,S,Q,T)=>ei(Q)>y-.014?.5:(ei(T)>.5?.5:1)*(S>0?.55:1)*(1-.3*ah(0,rh(1,(ei(Q)-.25)/.05)))})}h=50;for(let g of[-1,1]){let E=g<0?.42:-.36,B=(ar.y[0]+ar.y[1])/2;for(let[r,x]of[[sr.s[0]-.012,E-.004],[E+.004,sr.s[1]+.012]]){let y=Er(h*3)-.5;t(h++,m(r,g*ar.t+.006*y,B),m(x,g*ar.t-.006*y,B+.003*y),c,ar.w,(ar.y[1]-ar.y[0])/2,{rows:16,r:.013,dark:(S,Q)=>Q>.01?.66:1});let I=Math.round((x-r)/.85);for(let S=0;S<I;S++)n(m(r+(x-r)*(S+.5)/I+.05*(Er(h*5+S)-.5),g*ar.t,ar.y[1]-6e-4),l,h*9+S-450)}}h=60;for(let g of[-1,1])for(let E of[-1,1])t(h++,m(g*gt.end[0],E*gt.end[1],v0.foot),m(g*gt.end[0],E*gt.end[1],_n.y[0]+.004),A,v0.s,v0.t,{rows:6,r:.012,dark:(B,r,x)=>x>.52?.62:1});for(let g of[-1,1])t(h++,m(g*Po.s,-Po.t-.012*g,(Po.y[0]+Po.y[1])/2),m(g*Po.s,Po.t-.01*g,(Po.y[0]+Po.y[1])/2),A,Po.w,(Po.y[1]-Po.y[0])/2,{rows:9,r:.01,dark:(E,B,r)=>ei(r)<.44?.52:1});let v=60;for(let g of[-1,1])for(let E of[-1,1])n(m(g*(Po.s+Po.w-4e-4),E*gt.middle,.078),A.clone().multiplyScalar(g),v++);h=y0;let p=[[.01,-.006],[-.008,.01]];[-1,1].forEach((g,E)=>t(h++,m(0,g*gt.middle,kr.foot),m(p[E][0],g*gt.middle+p[E][1],kr.top-.02*E),A,kr.r,kr.r,{round:!0,taper:.045,rows:14,r:.014,dark:(B,r,x)=>{let y=(kr.foot+kr.top)/2+x;return y<.42&&y>.1&&r*g<0?.74:1}}));let[w,b]=gt.mooring;t(h++,m(w,b,kr.foot),m(w-.004,b+.006,la.top),A,la.r,la.r,{round:!0,taper:.03,rows:14,r:.016,dark:(g,E,B)=>{let r=(kr.foot+la.top)/2+B;return ei(r-la.tie+.03)<.075?.66:1}});{let E=e?40:76,B=e?5:8,r=la.r*.985+.0135*.82,x=2.62,y=Math.atan2(.48-b,2.645-w),I=[],S=0,Q=null,T=null;for(let C=0;C<=E;C++){let R=C/E,_=y-R*x*g0,L=zn(w+Sc(_)*(r+.004*rr(R*40)),b+rr(_)*(r+.004*rr(R*40)),la.tie-.003-R*x*.0135*1.92+.004*rr(_*2+1));I.push(L)}{let C=I[E],R=y-x*g0,_=zn(Sc(R),rr(R),0),L=zn(rr(R),-Sc(R),0);for(let F=1;F<=10;F++){let z=F/10;I.push(C.clone().addScaledVector(_,.016*rr(z*2.4)).addScaledVector(L,.04*rr(z*1.6)).add(zn(0,0,-.19*z*(.45+.55*z))))}}let M=[];I.forEach((C,R)=>{let _=m(C.x,C.y,C.z),L=I[rh(R+1,I.length-1)],F=I[ah(R-1,0)],z=m(L.x,L.y,L.z).sub(m(F.x,F.y,F.z)).normalize(),D=zn(0,0,0);T=(T||l.clone()).addScaledVector(z,-(T||l).dot(z)).normalize(),D.crossVectors(z,T),Q&&(S+=_.distanceTo(Q)),Q=_;let U=R===I.length-1,G=R>I.length-3?1.22:1;for(let H=0;H<B;H++){let P=H/B*g0,N=T.clone().multiplyScalar(Sc(P)).addScaledVector(D,rr(P));M.push(o(_.clone().addScaledVector(N,.0135*(U?.55:G)),N,[S,P,0,x0],[.0135,.0135,1,R<E?.86:1]))}});for(let C=0;C+1<I.length;C++)for(let R=0;R<B;R++){let _=M[C*B+R],L=M[C*B+(R+1)%B],F=M[(C+1)*B+R],z=M[(C+1)*B+(R+1)%B];a.push(_,L,F,L,z,F)}let k=(I.length-1)*B;for(let C=1;C+1<B;C++)a.push(M[k],M[k+C+1],M[k+C])}return s()}var xv=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${sh-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.170,.165,.150),vec3(.150,.074,.034),.75*rust); return c*(1.-.66*rim);
  }
  if(id>${x0-.5}&&id<${x0+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${y0-.5}&&id<${y0+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
`;function ch(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),o.uniforms.uPierSea=t,o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+Wl+za+xv+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-v481"}function lh(e,t){let{geometry:n}=e,{position:o,normal:a}=n.attributes;e.updateWorldMatrix(!0,!1);let s=e.matrixWorld.elements;if(Math.abs(s[1])+Math.abs(s[9])+Math.abs(s[4])+Math.abs(s[6])>.001||s[5]<=0)return;let i=1.538,f=.31,d=i+f,u=0;for(let A=0;A<o.count;A++){let c=o.getY(A)*s[5]+s[13];if(c>d||c<i-.002)continue;let l=o.getX(A)*s[0]+o.getZ(A)*s[8]+s[12],m=o.getX(A)*s[2]+o.getZ(A)*s[10]+s[14],h=i-t(l,m)+.045;if(!(h<=0||h>.61)){if(o.setY(A,o.getY(A)-h*(d-c)/(f*s[5])),a){let v=a.getX(A),p=a.getY(A)/(1+h/f),w=a.getZ(A),b=1/Math.max(1e-4,Math.sqrt(v*v+p*p+w*w));a.setXYZ(A,v*b,p*b,w*b)}u++}}return u&&(o.needsUpdate=!0,a&&(a.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),u}function fh(e,t,n,o,a,s){let i=e.position,f=e._root3q,d=o.elements,u=i.array,A=f.array;if(!(u instanceof Int16Array&&i.normalized&&A instanceof Int16Array))return()=>null;let c=i.isInterleavedBufferAttribute?i.data.stride:i.itemSize,l=i.offset||0,m=n.x/32767,h=n.y/32767,v=n.z/32767,p=d[0]/32767,w=d[5]/32767,b=d[10]/32767,g=a<=2.04?[2.04]:[1,4,8];function E(B,r,x,y,I,S,Q){for(let T=B;T<r;T++){let M=t[T],k=t[T+1];if(M===k)continue;let C=A[M*4+3]*(8/32767);if(!C)continue;let R=d[12]+A[M*4]*p,_=d[13]+A[M*4+1]*w,L=d[14]+A[M*4+2]*b,F=(A[4*M]+32768>>11)*32+(A[4*M+2]+32768>>11),z=x[F];if(!z){z=new Float64Array(2+g.length*4);for(let q=0;q<z.length;q+=2)z[q]=1/0,z[q+1]=-1/0;x[F]=z,z.number=y.push(z)-1}Q[T-B]=z.number,I[0]=Math.min(I[0],R),I[2]=Math.min(I[2],L),S[0]=Math.max(S[0],R),S[2]=Math.max(S[2],L);let D=0,U=0,G=0,H=0,P=0,N=0;for(let q=M*c+l,V=k*c+l;q<V;q+=c){let O=u[q],Y=u[q+2];D=Math.min(D,O),U=Math.max(U,O),G=Math.min(G,Y),H=Math.max(H,Y);let te=u[q+1];P=Math.min(P,te),N=Math.max(N,te)}let W=h*Math.min(1,C);z[0]=Math.min(z[0],_+P*W),z[1]=Math.max(z[1],_+N*W);for(let q=0;q<g.length;q++){let V=Math.min(C,g[q]),O=2+q*4;z[O]=Math.min(z[O],R+D*m*V),z[O+1]=Math.max(z[O+1],R+U*m*V),z[O+2]=Math.min(z[O+2],L+G*v*V),z[O+3]=Math.max(z[O+3],L+H*v*V)}}}return(B,r)=>{let x=[],y=g.map(()=>[]),I=[1/0,0,1/0],S=[-1/0,0,-1/0],Q=new Uint16Array(r-B);E(B,r,[],x,I,S,Q);for(let T of x)for(let M=0;M<g.length;M++){let k=new pt,C=2+M*4;k.min.set(T[C]-.39,T[0]-.19,T[C+2]-.39),k.max.set(T[C+1]+.39,T[1]+.02,T[C+3]+.39),y[M].push(k)}return{min:I,max:S,groups:y,knobs:s,tileOf:Q}}}var Ah={path_shale:.08,path_grass:.07,rod_fittings:.08},ti=[],w0=new Ot;function uh(e){return ti.length=0,e.traverse(t=>{t.isMesh&&Ah[t.name]&&ti.push(t)}),ti}function yv(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),w0.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),w0.center.distanceTo(t)-w0.radius>Ah[e.name]*n}function dh(e,t,n,o=()=>null,a=()=>[],s=null,i=()=>null,f=()=>null){let d=new tt,u=new po,A=[],c=new tt,l=new po,m=new J,h=new Fe,v=0,p=Fi(new tt);function w(){for(;A.length;)A.pop().isolaOccluded=!1}function b(r,x=!1){if(s)for(let y of s.bodies)y.mesh.isolaRanges=!x&&r>0&&y.shown?.[r-1]||null;for(let y of t)y.mesh.isolaRanges=r>0&&y.runs?.[r-1]?.live?y.runs[r-1]:null}let g=e.onBeforeRender,E=e.onAfterShadows,B=e.onAfterRender;return e.onBeforeRender=function(r,x,y){g.apply(this,arguments),v++;let I=n.bladeView!==!1&&!n.lodRangeOff&&y.isPerspectiveCamera&&!y.isArrayCamera;I&&u.setFromProjectionMatrix(d.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse));let S=I&&n.houseHides!==!1?o(y):null,Q=I&&n.bankHides!==!1?f(y):null,T=Q?S?{hides:C=>Q.hides(C)||S.hides(C)}:Q:S,M=I&&s?i(y):null;for(let C of t){let{mesh:R,c:_,width:L}=C;if(!_.cells)continue;let F=(C.runs||=[])[v-1]||={starts:new Int32Array(_.cells.first.length),counts:new Int32Array(_.cells.first.length),count:0,live:!1};F.live=!n.lodRangeOff,!(!F.live||!R.visible||R.isolaOccluded)&&(NA(C,_.cells.groups[L],I&&R.frustumCulled?u:null,R.frustumCulled?T:null,F),!F.count&&I&&R.frustumCulled&&(R.isolaOccluded=!0,A.push(R)))}let k=null;if(s)for(let C of s.bodies){let{mesh:R}=C,_=C.shown||=[];I&&C.frame&&C.frame!==k&&(k=C.frame,l.setFromProjectionMatrix(c.copy(C.frame).invert().premultiply(d)),r?.getDrawingBufferSize&&n.roomLevels!==!1?(m.setFromMatrixPosition(y.matrixWorld).applyMatrix4(C.frame),m.grain=GA.px/(.5*y.projectionMatrix.elements[5]*r.getDrawingBufferSize(h).y)):m.grain=0),I&&R.userData.early&&R.visible&&R.onBeforeRender(r,x,y);let L=I&&n.bodyRuns!==!1&&R.visible&&!R.isolaOccluded?s.pass(C,v-1,C.frame?l:u,C.indoors?M:C.house&&S?.solid?n.houseSelf===!1?null:S.self||null:S,C.frame?m:null):null;_[v-1]=L,L&&!L.count&&!R.children.length&&(R.isolaOccluded=!0,A.push(R))}if(I&&ti.length&&r?.getDrawingBufferSize&&n.faint!==!1){m.setFromMatrixPosition(y.matrixWorld);let C=.5*Math.abs(y.projectionMatrix.elements[5])*(r.getRenderTarget()?.height||r.getDrawingBufferSize(h).y);for(let R of ti)R.visible&&!R.isolaOccluded&&yv(R,m,C)&&(R.isolaOccluded=!0,A.push(R))}if(S?.solid)for(let{mesh:C,drift:R}of a())C.visible&&!C.isolaOccluded&&C.geometry.boundingBox&&S.hides(p.local(C,R))&&(C.isolaOccluded=!0,A.push(C));b(v,!0)},e.onAfterShadows=function(){w(),b(v),E&&E.apply(this,arguments)},e.onAfterRender=function(){B&&B.apply(this,arguments),v=Math.max(0,v-1),b(v)},()=>{w(),v=0,b(0)}}function Mc(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,u])=>u.isInterleavedBufferAttribute||u.isInstancedBufferAttribute||u.isGLBufferAttribute||!u.array||u.count!==n))return e;let o=t.map(([,u])=>({bytes:new Uint8Array(u.array.buffer,u.array.byteOffset,u.array.byteLength),size:u.itemSize*u.array.BYTES_PER_ELEMENT})),a=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),s=a.length-1,i=new(n>65535?Uint32Array:Uint16Array)(n),f=[],d=(u,A)=>{for(let{bytes:c,size:l}of o)for(let m=0,h=u*l,v=A*l;m<l;m++)if(c[h+m]!==c[v+m])return!1;return!0};for(let u=0;u<n;u++){let A=2166136261;for(let{bytes:l,size:m}of o)for(let h=u*m,v=h+m;h<v;h++)A=Math.imul(A^l[h],16777619);let c=(A^A>>>15)&s;for(;a[c]>=0&&!d(u,f[a[c]]);)c=c+1&s;a[c]<0&&(a[c]=f.length,f.push(u)),i[u]=a[c]}if(f.length>n*.9)return e;for(let[u,A]of t){let c=new A.array.constructor(f.length*A.itemSize);f.forEach((l,m)=>c.set(A.array.subarray(l*A.itemSize,(l+1)*A.itemSize),m*A.itemSize)),e.setAttribute(u,new He(c,A.itemSize,A.normalized))}return e.setIndex(new He(i,1)),e}var oi=-3.52,hh=.812,Qc=.28,wv=.015,{abs:Ev,floor:mh,max:bv,min:ph,round:gh}=Math;function Bv(e){let t=xt.x[0]+.12,n=xt.x[1]-.12,o=ph(oi-xt.z[0],xt.z[1]-oi)-.12,a=gh((n-t)/Qc),s=gh((o-.06)/Qc),i=new J,f=[],d=[],u=[0,1].map(()=>new Float32Array((a+1)*(s+1)).fill(1/0));for(let[A,c]of e)for(let l=0;l<A.count;l++){i.fromBufferAttribute(A,l).applyMatrix4(c);let m=Ev(i.z-oi),h=mh((i.x-t)/Qc),v=mh((m-.06)/Qc),p=i.y+hh*m,w=u[i.z>oi?1:0];for(let b of[h,h+1])for(let g of[v,v+1])b>=0&&b<=a&&g>=0&&g<=s&&(w[g*(a+1)+b]=ph(w[g*(a+1)+b],p))}return u.forEach((A,c)=>{let l=f.length/3,m=0;for(let h of A)h<1/0&&(m=bv(m,h));if(m)for(let h=0;h<=s;h++)for(let v=0;v<=a;v++){let p=A[h*(a+1)+v],w=.06+(o-.06)*h/s;if(f.push(t+(n-t)*v/a,(p<1/0?p:m-.25)-hh*w-wv,oi+(c?w:-w)),v&&h){let b=l+h*(a+1)+v;d.push(b,b-1,b-a-1,b-1,b-a-2,b-a-1)}}}),{pos:f,index:d}}function vh(e,t,n){let o=new tt().copy(n.matrixWorld).invert(),a=[];e.traverse(u=>{let A=u.material?.name,c=u.isMesh&&u.geometry.attributes.position;c&&(A===t.materials.roofPaint1||A===t.materials.roofPaint2)&&(c.array||c.data?.array)&&(u.updateWorldMatrix(!0,!1),a.push([c,o.clone().multiply(u.matrixWorld)]))});let{pos:s,index:i}=Bv(a);if(!i.length)return null;let f=new at;f.setAttribute("position",new _e(s,3)),f.setAttribute("normal",new _e(s.map((u,A)=>A%3===1?1:0),3)),f.setIndex(i);let d=new Ie(f,new it({color:3809557,side:lt}));return d.name="The boards under the tiles",d.userData.houseWarp=d.userData.keepPainted=!0,n.add(d),d}var E0=128,Eh=2400,xh=2;function Iv(e,t=Eh){let n=e.geometry,o=n?.attributes.position,a=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(a)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var Cv=new tt;function yh(e,t,n,o=e.geometry.attributes.position,a=null){let s=(a?Cv.multiplyMatrices(a,e.matrixWorld):e.matrixWorld).elements,i=t?t.length:o.count,f=o.isInterleavedBufferAttribute?o.data.array:o.array,d=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,u=o.offset||0,A=o.normalized?f instanceof Int16Array?1/32767:f instanceof Uint16Array?1/65535:f instanceof Int8Array?1/127:1/255:1,c=[];for(let l=0;l<i;l+=E0*3){let m=new pt,{min:h,max:v}=m;for(let p=l,w=Math.min(i,l+E0*3);p<w;p++){let b=(t?t[p]:p)*d+u,g=f[b]*A,E=f[b+1]*A,B=f[b+2]*A,r=s[0]*g+s[4]*E+s[8]*B+s[12],x=s[1]*g+s[5]*E+s[9]*B+s[13],y=s[2]*g+s[6]*E+s[10]*B+s[14];r<h.x&&(h.x=r),r>v.x&&(v.x=r),x<h.y&&(h.y=x),x>v.y&&(v.y=x),y<h.z&&(h.z=y),y>v.z&&(v.z=y)}c.push(m.expandByScalar(n))}return c}function bh(){let e=[],t=new WeakSet,n=[],o={};function a(u,A=.02,c=!1){if(t.has(u)||!Iv(u,c?1:Eh))return null;t.add(u),u.updateWorldMatrix(!0,!1);let l=u.geometry,m=new Map,h=u.matrixWorld.clone(),v=c?.isMatrix4?n.find(w=>w.equals(c))||n[n.push(c.clone())-1]:null;for(let w of new Set([l.index,u.userData.lod?.near,u.userData.lod?.far,...(u.userData.lod?.fine||[]).map(b=>b.index)])){if(w===void 0||w&&!w.array)continue;let b=yh(u,w?w.array:null,A,void 0,v),g=new pt;for(let E of b)g.union(E),v&&(E.room=!0,E.slack=Math.max(0,A-.02));m.set(w||o,{boxes:b,all:g,bytes:w?w.array.BYTES_PER_ELEMENT:1,count:w?w.count:l.attributes.position.count})}let p={mesh:u,g:l,at:h,levels:m,runs:[],stray:A,indoors:!!c,frame:v,house:!!u.userData.houseWarp,own:u.onBeforeRender!==ka.prototype.onBeforeRender&&!u.userData.early,most:Math.max(...[...m.values()].map(w=>w.boxes.length))};return e.push(p),p}function s(u,A=null){let c=e.find(v=>v.mesh===u),l=u.userData.lod,m=u.geometry.attributes.position;if(!c||!l||!c.at.equals(u.matrixWorld))return;let h=A?{array:A,itemSize:3,count:A.length/3}:m;if(h.isInterleavedBufferAttribute?h.data.array:h.array){for(let v of[l.near,l.far,...(l.fine||[]).map(p=>p.index)])if(v?.array&&!c.levels.has(v)){let p=yh(u,v.array,c.stray,h,c.frame),w=new pt;for(let b of p)w.union(b),c.frame&&(b.room=!0,b.slack=Math.max(0,c.stray-.02));c.levels.set(v,{boxes:p,all:w,bytes:v.array.BYTES_PER_ELEMENT,count:v.count}),p.length>c.most&&(c.most=p.length,c.runs.length=0)}}}function i(u,A,{whole:c,ranges:l,boxes:m,levels:h},v){let p=e.find(g=>g.mesh===u);if(!p||!p.frame||p.own||!p.levels.has(u.geometry.index))return!1;let w=[],b=new pt;for(let g=0;g<m.length;g+=6){let E=new pt;E.min.fromArray(m,g),E.max.fromArray(m,g+3),E.expandByScalar(p.stray),E.room=!0,E.slack=Math.max(0,p.stray-.02),w.push(E),b.union(E)}return p.levels.set(A,{boxes:w,all:b,bytes:A.array.BYTES_PER_ELEMENT,count:c,ranges:l,levels:h,errors:v}),w.length>p.most&&(p.most=w.length,p.runs.length=0),u.geometry.setIndex(A),u.geometry.setDrawRange(0,c),!0}let f={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function d(u,A,c,l,m=null){let{mesh:h,g:v,at:p}=u,w=h.geometry===v?u.levels.get(v.index||o):null;if(!w||!h.frustumCulled||!p.equals(h.matrixWorld))return null;let{boxes:b,bytes:g,count:E}=w,B=u.runs[A]||={starts:new Int32Array(u.most),counts:new Int32Array(u.most),count:0,drawn:0};if(B.count=B.drawn=0,!c.intersectsBox(w.all))return B;if(u.own)return b.some(T=>c.intersectsBox(T)&&!(l&&l.hides(T)))?null:f;if(w.ranges){let{ranges:T,levels:M,errors:k}=w,C=0,R=-1;for(let _=0;_<b.length;_++){let L=b[_];if(!c.intersectsBox(L)||l&&l.hides(L))continue;let F=0;if(m){let U=Math.max(L.min.x-m.x,0,m.x-L.max.x),G=Math.max(L.min.y-m.y,0,m.y-L.max.y),H=Math.max(L.min.z-m.z,0,m.z-L.max.z),P=Math.sqrt(U*U+G*G+H*H)*m.grain;for(;F<k.length&&k[F]<=P;)F++}let z=T[(_*M+F)*2],D=T[(_*M+F)*2+1];D&&(z===R?B.counts[C-1]+=D:(B.starts[C]=z*g,B.counts[C++]=D),R=z+D,B.drawn+=D)}return B.count=C,B}let r=Math.max(0,v.drawRange.start),x=Math.min(E,r+v.drawRange.count),y=E0*3,I=0,S=-xh-2,Q=0;for(let T=Math.floor(r/y),M=Math.min(b.length,Math.ceil(x/y));T<M;T++){if(!c.intersectsBox(b[T])||l&&l.hides(b[T]))continue;let k=Math.max(r,T*y),C=Math.min(x,(T+1)*y);I&&T-S<=xh+1?B.counts[I-1]+=C-Q:(B.starts[I]=k*g,B.counts[I++]=C-k),S=T,Q=C}B.count=I;for(let T=0;T<I;T++)B.drawn+=B.counts[T];return B}return{add:a,has:u=>e.some(A=>A.mesh===u),levelsOf:s,graded:i,pass:d,bodies:e}}var wh={"Kitchen wildflowers":.6,path_shale:.3,"East bank":.05,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Rc(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(wh[e.name])return wh[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.32:n===t.materials.pier||n==="WEB_island_mat"?.15:0}var Sv=(e,t,n)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)+2*n;function Bh(e,t,n){let o=new e.Vector3,a=new e.Vector3,s=new Map,i=n.onBeforeRender;n.onBeforeRender=function(u,A,c,l){i.call(this,u,A,c,l),o.setFromMatrixPosition(c.matrixWorld),s.clear()};let f=u=>{let A=s.get(u);if(A===void 0){let c=u.boundingSphere||u.geometry.boundingSphere;A=c?Sv(o,a.copy(c.center).applyMatrix4(u.matrixWorld),c.radius*u.matrixWorld.getMaxScaleOnAxis()):1/0,s.set(u,A)}return A},d=(u,A)=>{if(u.groupOrder!==A.groupOrder)return u.groupOrder-A.groupOrder;if(u.renderOrder!==A.renderOrder)return u.renderOrder-A.renderOrder;let c=f(u.object),l=f(A.object);return c===l?u.material.id-A.material.id||u.id-A.id:c<l?-1:1};return t.setOpaqueSort(d),d}var{abs:kc,atan2:Tc,ceil:Ih,cos:b0,floor:ni,max:hs,min:Mv,PI:B0,sin:I0,sqrt:Ch}=Math,Dc=(e,t)=>Ch(e*e+t*t),Go=300,Tr=.5,Qv=84,ri=Ih(Qv/Tr),Rv=.06,kv=.1,C0=.06;function Sh(e,t=.02){let{N:n,x0:o,z0:a,cw:s,ch:i,h:f}=e,d=new Float32Array(Go*ri),u=new Float32Array(Go),A=NaN,c=0,l=0,m=0,h=2*B0/Go,v=0,p=!0,w=(E,B)=>{let r=ni((E-o)/s-.5),x=ni((B-a)/i-.5);if(r<0||x<0||r>=n-1||x>=n-1)return-9;let y=x*n+r;return Mv(f[y],f[y+1],f[y+n],f[y+n+1])};function b(E){if(!(E.y<t-.2))return!1;if(kc(E.x-A)+kc(E.y-c)+kc(E.z-l)<C0)return!0;A=E.x,c=E.y,l=E.z;let B=o+n*s,r=a+n*i;if(v=ni(Dc(hs(o-A,0,A-B),hs(a-l,0,l-r))/Tr)*Tr,p=v<4,m=-B0,h=2*B0/Go,!p){let x=Tc((a+r)/2-l,(o+B)/2-A),y=b0(x),I=I0(x),S=0;for(let Q of[o-A,B-A])for(let T of[a-l,r-l])S=hs(S,kc(Tc(y*T-I*Q,y*Q+I*T)));m=x-S,h=2*S/(Go-1)}for(let x=0;x<Go;x++){let y=b0(m+x*h),I=I0(m+x*h),S=-1/0,Q=!0;u[x]=0;for(let T=0,M=x*ri;T<ri;T++,M++){let k=w(A+y*(v+(T+.5)*Tr),l+I*(v+(T+.5)*Tr));k<t+Rv?(S=-1/0,Q=!1):(S=hs(S,(k-kv-c)/(v+(T+1)*Tr)),Q&&p&&(u[x]=v+(T+1)*Tr)),d[M]=S}}return!0}function g({min:E,max:B}){let r=hs(E.x-A,0,A-B.x),x=hs(E.z-l,0,l-B.z),y=Dc(r,x)-C0,I=ni((y-v)/Tr)-2;if(I<0||I>=ri)return!1;let S=(E.x+B.x)/2-A,Q=(E.z+B.z)/2-l,T=Tc(Q,S),M=Dc(B.x-E.x,B.z-E.z)/2,k=Dc(S,Q);if(k<2*M)return!1;let C=M/Ch(k*k-M*M),R=k+M,_=(B.y-c+C0)/y,L=p?T-m:Tc(I0(T-m-h*Go/2),b0(T-m-h*Go/2))+h*Go/2,F=ni((L-C)/h)-1,z=Ih((L+C)/h)+1;if(!p&&(F<0||z>=Go))return!1;for(let D=F;D<=z;D++){let U=(D%Go+Go)%Go;if(!(d[U*ri+I]>_)||u[U]&&R>u[U]-1)return!1}return!0}return{from:b,hides:g}}var Mh=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],Tv=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],Dv=[7,4,9,9,4,11,4,0,11,11,0,13],zc=[Mh,Tv,Dv];function Qh(e,t){let n=0,o=e.length*16;for(;n<o;){let a=n+o>>1;e[a>>4]>t?o=a:n=a+1}return n*3}function Rh(e,t,n){let o=e.index.array,a=o.length/48;if(!a||a>65536||!Number.isInteger(a))return null;let s=new Uint32Array(a),i=new Float32Array(a);for(let l=0;l<a;l++){let m=l*48,h=o[m];for(let p=1;p<48;p++)if(o[m+p]!==h+Mh[p])return null;let v=Math.min(4095,Math.max(0,t(h)*4096|0));s[l]=v<<16|l}s.sort();for(let l=0;l<a;l++)i[l]=t(o[(s[l]&65535)*48]);let f=Qh(i,n),d=f/48,u=[],A=0;for(let l of zc)u.push(A),A+=d*l.length;let c=new o.constructor(A);for(let l=0;l<d;l++){let m=o[(s[l]&65535)*48];zc.forEach((h,v)=>{for(let p=0;p<h.length;p++)c[u[v]+l*h.length+p]=m+h[p]})}return e.setIndex(new e.index.constructor(c,1)),{split:f,seeds:i,at:u}}function S0(e,{split:t,seeds:n,at:o},a,s,i){let f=Qh(n,a)/48,d=i?2:Math.min(2,Math.floor(s)),u=zc[d].length,A=d<2&&f*48===t?Math.floor(f*(s-d)):0;e.setDrawRange(o[d]+A*u,(f-A)*u+(A?A*zc[d+1].length:0))}function kh(e,t){let n=e.index.array,o=n.length/3,a=new Float32Array(o);for(let A=0;A<o;A++)a[A]=t(n[A*3]);let s=4096,i=new Uint32Array(s+1),f=A=>Math.min(s-1,Math.max(0,A*s|0));for(let A=0;A<o;A++)i[f(a[A])+1]++;for(let A=0;A<s;A++)i[A+1]+=i[A];let d=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),u=new Float32Array(o);for(let A=0;A<o;A++){let c=i[f(a[A])]++;d[c*3]=n[A*3],d[c*3+1]=n[A*3+1],d[c*3+2]=n[A*3+2],u[c]=a[A]}return e.setIndex(new He(d,1)),u}var Th=(e,t)=>{let n=0,o=e.length;for(;n<o;){let a=n+o>>1;e[a]>t?o=a:n=a+1}return n*3},ms=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function Dh({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:a=null}){let s={uLeafKeep:{value:e},uLeafScale:{value:n}},i=null,f=null,d=e,u=n,A=null,c=0;function l(v,p,w=!1){let b=v.geometry.index.count;if(A=w?Rh(v.geometry,p,e):null,f=A?null:kh(v.geometry,p),i=v,m(d,u),A){let g=null,E=v.geometry;v.onBeforeShadow=()=>{g={...E.drawRange},S0(E,A,d,1,!0)},v.onAfterShadow=()=>{g&&E.setDrawRange(g.start,g.count),g=null}}console.info(`leaf cards: ${b/3} triangles sorted by seed; the main pass draws ${(v.geometry.drawRange.count/b*100).toFixed(0)} %`)}function m(v,p,w=!1){s.uLeafKeep.value=v,s.uLeafScale.value=p,A?S0(i.geometry,A,v,c,w):i&&i.geometry.setDrawRange(0,Th(f,v))}function h(v,p=0){if(c=a?ms(10,17,v)+ms(18,30,v):ms(Math.max(10,.017*p),Math.max(18,.034*p),v)+ms(Math.max(28,.049*p),Math.max(52,.096*p),v),a){let w=ms(a.from,a.to,v);d=e+(a.keep-e)*w,u=Math.min(Math.sqrt(.76/d),n)}return d}return{uniforms:s,attach:l,update:h,main:()=>m(d,u),mirror:()=>m(Math.min(t,d*(t/e)),a?u:o,!0),keep:e}}function zh({near:e=1,far:t=.3,from:n=40,to:o=90}){let a=[];function s(f,d){let u=kh(f.geometry,d);f.geometry.computeBoundingSphere(),a.push({o:f,seeds:u})}function i(f){for(let{o:d,seeds:u}of a){let A=d.geometry.boundingSphere.center.clone().applyMatrix4(d.matrixWorld),c=Math.hypot(f.position.x-A.x,f.position.z-A.z)-d.geometry.boundingSphere.radius*d.getWorldScale(new J).x;d.geometry.setDrawRange(0,Th(u,e+(t-e)*ms(n,o,c)))}}return{attach:s,update:i}}var _h=!1;function ir(e){_h||(_h=!0,ro({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function Lh(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function Fh(e){addEventListener("error",()=>{Lh()&&ir("The island could not load.")}),addEventListener("unhandledrejection",()=>{Lh()&&ir("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),ir("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function Hh(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}var _t={uniform:{value:new J(0,0,-1)},reach:5.4,step:.6,on:!0,sync:!1,whole:!1},zv=_t.step.toFixed(2),_v=10,M0=8,Zo=36,un=12,Lv=e=>e!==0&&(e&1)===0,Gh=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,Uh=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function Wh(e,t,n,o,a,s){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let i=o+Math.min(e.getY(t),e.getY(t+1))*s.y-a;if(!(i>.05&&i<.8))return 0;for(let f=t;f<t+2;f++)e.setY(f,e.getY(f)-(i+.02)/s.y);return i}function Oh(e,t,n){let o=a=>Math.max(-32767,Math.min(32767,Math.round(a)));for(let a=0;a<t.length;a++){let s=3*(t[a]+n[a]-2),i=s+3,f=s-6,d=s-3,u=0,A=0;for(let l=0;l<3;l++){let m=e[s+l]+e[i+l]-e[f+l]-e[d+l],h=e[i+l]-e[s+l];u+=m*m/4,A+=h*h}let c=Math.min(.8,.9*Math.sqrt(A)/Math.max(1,Math.sqrt(u)));for(let l=0;l<3;l++){let m=(e[s+l]+e[i+l])/2,h=m+c*(m-(e[f+l]+e[d+l])/2),v=.03*(e[i+l]-e[s+l]);e[s+l]=o(h-v),e[i+l]=o(h+v)}}}function Fv(e,t,n,o){let a=n.length/4,s=0,i=c=>{for(let l=0;l<a;)Lv(n[l*4+3])?((e[(l+6)*3+1]||e[(l+7)*3+1])&&c(l),l+=M0):l++};i(()=>s++);let f=new Int16Array(s*Zo),d=new Uint8Array(s*un),u=new Float32Array(s),A=0;return i(c=>{let l=A*Zo,m=A*un;for(let h=c;h<c+M0;h++)f[l++]=e[h*3],f[l++]=e[h*3+1],f[l++]=e[h*3+2],f[l++]=h-c&1?h-c===1?o[c]-32768:0:Math.round(t[h*4+3]*32767/255);for(let h=0;h<4;h++)f[l++]=n[c*4+h];for(let h=c;h<c+M0;h+=2)for(let v=0;v<3;v++)d[m++]=t[h*4+v]+t[h*4+4+v]+1>>1;u[A++]=o[c]/65535}),{count:s,shape:f,tint:d,own:u}}var qh="swA swB swC swD swE swF swG swH".split(" "),Vh=`
  uniform vec3 uSward;
  #ifdef SWARD
  uniform vec3 uRootC, uRootH; attribute vec4 _root3q;
  attribute vec4 ${qh.join(", ")}, swT0, swT1, swT2;
  vec3 swPos, swTint; vec4 _height4; float _phase;
  #define position swPos


  void swardPoint() {
    float t = float(gl_VertexID >> 1) / float(SWARD), u = 1. - t, at = 3. * t, off = distance(cameraPosition.xz, uRootC.xz + uRootH.xz * _root3q.xz), far = sqrt(max(uSward.z, .01)) - ${zv}, away = smoothstep(.66 * far, far, off);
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
`,Kh=`
  #ifdef BLADE_NEAR
  { vec2 off = _root - uSward.xy; bool here = dot(off, off) < uSward.z && mod(floor(_root3q.w * 32767. + .5), 2.) < .5 && uMirror < .5;
    #ifdef SWARD
    here = !here;
    #endif
    if (here) transformed.xyz = vec3(0., -1.0e4, 0.); }
  #endif
`;function Hv(e,t,n,o){let a=l=>{let m=Math.sin(n*917.3+l*78.2)*43758.5;return m-Math.floor(m)},s=1.5*(a(1)-.5),i=Math.cos(s)*(.78+.18*a(2)),f=Math.sin(s)*(.78+.18*a(2)),d=6.2832*a(3),u=.08+.11*a(4),A=.74+.24*a(5);for(let l=t;l<t+32;l+=4){let m=e[l],h=e[l+2];e[l]=i*m+f*h,e[l+1]*=A,e[l+2]=i*h-f*m}e[t+15]=32767;let c=(l,m)=>{e[t+l]=Math.max(-32767,Math.min(32767,e[t+l]+m/o[l-32]))};c(32,u*Math.cos(d)),c(33,-.012),c(34,u*Math.sin(d))}function Nv(e,t,n){let o=.8+.09*(n*13.7%1);for(let a=t;a<t+un;a++)e[a]=Math.round(e[a]*(a%3===(t+2)%3?Math.min(1,o+.07):o))}var Nh=3,dn=12,Uo=1.2,Pv=.9,Gv=(e,t)=>e*e+t*t<Uo*Uo?0:1+Math.min(dn-1,Math.floor((Math.atan2(t,e)/Math.PI+1)*dn/2)),cr=[2,3],Uv=e=>e<cr[0]?0:e<cr[1]?1:2,Ph=(e,t)=>e<0?0:e===0?Uo:e>cr.length?t:cr[e-1],Wv=(e,t,n=Uo)=>[e,e+1].flatMap(o=>{let a=(o*2/dn-1)*Math.PI;return[n*Math.cos(Math.PI/dn),t/Math.cos(Math.PI/dn)].map(s=>[s*Math.cos(a),s*Math.sin(a)])}),Ov=[[-Uo,-Uo],[-Uo,Uo],[Uo,-Uo],[Uo,Uo]];function qv(e,t,n,o,a,s,i,f=Uo){let d=t<0?Ov:Wv(t,a,f);return e.every(({normal:u,constant:A})=>d.some(([c,l])=>u.x*(n+c)+u.z*(o+l)+Math.max(u.y*s,u.y*i)+A>-Pv))}function Yh(e,t,{pairs:n=10,reach:o=_t.reach,thick:a=!1,sync:s=!1}={}){_t.reach=o,_t.sync=s;let i=e.getContext(),f=new tt,d=new po,u=new Map,A=new Fe(1e6,1e6),c=null,l=null,m=0,h=[],v=[],p=[],w,b,g=!0,E=0,B=0,r=[];function x(M){let k=[],C=new He(new Float32Array(n*6),3);m=M;for(let _=2;_<n*2;_+=2)k.push(_-2,_-1,_,_-1,_+1,_);w=new Cl(new Int16Array(M*Zo),Zo),b=new Cl(new Uint8Array(M*un),un);for(let _ of[w,b])_.setUsage(Bi);let R=new AA(k,1);return Array.from({length:dn+1},()=>Array.from({length:cr.length+1},()=>{let _=new CA;return _.setIndex(R),_.setAttribute("position",C),_.boundingSphere=new Ot,y(_,0,0),_}))}function y(M,k,C){let R=k*Zo,_=k*un;M.instanceCount=C,M.userData.from=k,M.userData.filled=B,qh.forEach((L,F)=>M.setAttribute(L,new On(w,4,R+F*4,!0))),M.setAttribute("_root3q",new On(w,4,R+32,!0));for(let L=0;L<3;L++)M.setAttribute("swT"+L,new On(b,4,_+L*4,!0))}function I(M){return l||(l=M.clone(),l.onBeforeCompile=M.onBeforeCompile,Object.hasOwn(M,"customProgramCacheKey")&&(l.customProgramCacheKey=M.customProgramCacheKey),l.defines={...M.defines,SWARD:n-1},l.name=(M.name||"blade")+" sward",l)}function S(M){let k=M.mesh.geometry,C=k.attributes,R=C.position.count,_=[C.position,C.color,C._root3q,C._phase].map(G=>e.isolaAttributes.get(G)?.buffer);if(_.some(G=>!G))return null;let L=[R*6,R*4,R*8,R*2],F=L.reduce((G,H)=>G+H),z=i.createBuffer(),D=0;i.bindBuffer(i.COPY_WRITE_BUFFER,z),i.bufferData(i.COPY_WRITE_BUFFER,F,i.STREAM_READ),_.forEach((G,H)=>{i.bindBuffer(i.COPY_READ_BUFFER,G),i.copyBufferSubData(i.COPY_READ_BUFFER,i.COPY_WRITE_BUFFER,0,D,L[H]),D+=L[H]}),i.bindBuffer(i.COPY_READ_BUFFER,null),i.bindBuffer(i.COPY_WRITE_BUFFER,null);let U=_t.sync?null:i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0);return i.flush(),{buffer:z,wait:U,n:R,total:F,seen:E,blades:null}}function Q(M){if(M.blades)return!0;if(M.wait){let R=i.clientWaitSync(M.wait,0,0);if(R!==i.ALREADY_SIGNALED&&R!==i.CONDITION_SATISFIED)return!1;i.deleteSync(M.wait)}let k=new ArrayBuffer(M.total),C=M.n;return i.bindBuffer(i.COPY_READ_BUFFER,M.buffer),i.getBufferSubData(i.COPY_READ_BUFFER,0,new Uint8Array(k)),i.bindBuffer(i.COPY_READ_BUFFER,null),i.deleteBuffer(M.buffer),M.buffer=M.wait=null,M.blades=Fv(new Int16Array(k,0,C*3),new Uint8Array(k,C*6,C*4),new Int16Array(k,C*10,C*4),new Uint16Array(k,C*18,C)),g=!0,!0}function T(M,k,C){let R=t.c.value,_=t.h.value,L=[_.x/32767,_.y/32767,_.z/32767],F=_t.reach*_t.reach,z=Math.ceil(_t.reach*3),D=Array.from({length:(dn+1)*z},()=>[]),U=0,G=0;if(C.forEach(({blades:P},N)=>{for(let W=0;W<P.count;W++){let q=W*Zo+32,V=R.x+L[0]*P.shape[q]-M,O=R.z+L[2]*P.shape[q+2]-k,Y=V*V+O*O;if(Y>=F)continue;let te=Math.sqrt(Y);P.own[W]<=Math.max(Li(Math.max(0,te-1)),Li(te),Li(te+1))+1e-4&&(D[Gv(V,O)*z+Math.floor(te*3)].push(N*65536+W),U+=a?2:1)}}),U>m){for(let P of r.flat())P.dispose();r=x(Math.ceil(U*1.35)),c.children.forEach((P,N)=>{P.geometry=r[N][0]})}let H=cr.length+1;B++,p=Array((dn+1)*H+1).fill(0),h=Array((dn+1)*H).fill(1e9),v=Array((dn+1)*H).fill(-1e9);for(let P=0;P<D.length;P++){let N=P%z,W=Math.floor(P/z)*H+Uv((N+.5)/3);(N===0||N===cr[0]*3||N===cr[1]*3)&&(p[W]=G);for(let q of D[P]){let V=C[q>>>16].blades,O=q&65535,Y=R.y+L[1]*V.shape[O*Zo+33];Y<h[W]&&(h[W]=Y),Y>v[W]&&(v[W]=Y);for(let te=0;te<=+a;te++)w.array.set(V.shape.subarray(O*Zo,(O+1)*Zo),G*Zo),b.array.set(V.tint.subarray(O*un,(O+1)*un),G*un),te&&(Hv(w.array,G*Zo,V.own[O],L),Nv(b.array,G*un,V.own[O])),G++}}for(let[P,N]of[[w,Zo],[b,un]])P.clearUpdateRanges(),P.addUpdateRange(0,U*N),P.needsUpdate=!0;p[(dn+1)*H]=U,A.set(M,k),g=!1}return{get mesh(){return c},held:u,state:_t,material:I,update(M){let k=_t.uniform.value,C=rn[0];if(!C?.near||!C.mesh.parent)return;if(!c){c=new Wt,c.name="near_sward",c.matrixAutoUpdate=!1,c.matrix.copy(C.mesh.matrix),C.mesh.parent.add(c),r=x(1024);for(let[P]of r){let N=new Ie(P,I(C.near));N.name="near_sward",N.renderOrder=-1,N.castShadow=N.frustumCulled=N.matrixAutoUpdate=!1,N.raycast=()=>{},N.layers.set(Nh),c.add(N)}c.updateMatrixWorld(!0)}l.clippingPlanes!==C.near.clippingPlanes&&(l.clippingPlanes=C.near.clippingPlanes,l.clipIntersection=C.near.clipIntersection,l.needsUpdate=!0),E++;let{x:R,y:_,z:L}=M.position,F=_t.reach+_t.step,z=[],D=_t.on,U=!1;if(_t.on)for(let P of rn){let{min:N,max:W}=P.c,q=Math.max(N[0]-R,0,R-W[0]),V=Math.max(N[1]-_,0,_-W[1]),O=Math.max(N[2]-L,0,L-W[2]);if(q*q+V*V+O*O>F*F)continue;U=!0;let Y=u.get(P);if(!Y){if(Y=S(P),!Y){D=!1;continue}u.set(P,Y)}Y.seen=E,Q(Y)?z.push(Y):D=!1}let G=Math.hypot(R-A.x,L-A.y);if(D&&U&&(g||G>_t.step)){T(R,L,z);for(let[P,N]of u)u.size>_v&&N.seen!==E&&N.blades&&u.delete(P)}let H=_t.on&&U&&Math.hypot(R-A.x,L-A.y)<1.2&&p.at(-1)>0;if(k.set(A.x,A.y,H?_t.reach*_t.reach:-1),c.visible=H,H){M.layers.enable(Nh),M.updateMatrixWorld(),d.setFromProjectionMatrix(f.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse));let P=cr.length+1;c.children.forEach((N,W)=>{let q=-1,V=0;for(let ee=0,ae=W*P;ee<P;ee++,ae++)p[ae+1]>p[ae]&&(_t.whole||qv(d.planes,W-1,A.x,A.y,Ph(ee+1,_t.reach),h[ae]-.05,v[ae],Ph(ee,_t.reach)))&&(q<0&&(q=ee),V=ee);if(N.visible=q>=0,!N.visible)return;let O=r[W][q],Y=p[W*P+q],te=p[W*P+V+1]-Y;(O.userData.from!==Y||O.userData.filled!==B)&&y(O,Y,te),O.instanceCount=te,N.geometry=O})}}}}var Vv=2.823529411764706,Kv=2,Yv=130,Q0=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function jh(e,t,n=0,o=65536){let{nb:a,cnt:s,pat:i,root:f,phase:d,pos:u,hf:A,col:c}=e,l=new Uint32Array(a+1),m=new Map,h=new Map;for(let B=0;B<a;B++)l[B+1]=l[B]+s[B];let v=B=>i[B]*16+s[B],p=(B,r)=>(B+512)*1024+r+512,w=B=>[f[B*3]*1,f[B*3+2]*.68];for(let B=0;B<a;B++)if(d[B]<t){let[r,x]=w(B),y=p(Math.floor(r/256),Math.floor(x/256)),I=m.get(y);I||m.set(y,I=[]),I.push(B),I=h.get(v(B)),I||h.set(v(B),I=[]),I.push(B)}let b=new Float32Array(a);for(let B=0;B<a;B++)if(d[B]<t){let r=255;for(let x=l[B];x<l[B+1];x++)r=Math.min(r,A[x*4]);b[B]=r*Vv}let g=(B,r,x)=>{let y=f[B*3+1]*.033,I=Math.floor(r/256),S=Math.floor(x/256),Q=0,T=0;for(let M=I-1;M<=I+1;M++)for(let k=S-1;k<=S+1;k++)for(let C of m.get(p(M,k))||[]){if(b[C]>600)continue;let R=f[C*3]*1-r,_=f[C*3+2]*.68-x,L=1/(R*R+_*_+900);Q+=L*(f[C*3+1]*.033-b[C]),T+=L}return T?y-Q/T:0},E=0;for(let B=0;B<a;B++){if(d[B]<t||d[B]>=o)continue;let[r,x]=w(B),y=Q0(n+B),I=Q0(n+B+1540483477),S=y*6.283185307179586,Q=380+380*I,T=r+Q*Math.cos(S),M=x+Q*Math.sin(S),k=v(B),C=-1,R=1/0,_=Math.floor(T/256),L=Math.floor(M/256),F=g(B,r,x);if(F>Yv)continue;for(let N=0;N<=3&&(N-1)*256<R;N++)for(let W=_-N;W<=_+N;W++)for(let q=L-N;q<=L+N;q++)if(Math.max(Math.abs(W-_),Math.abs(q-L))===N)for(let V of m.get(p(W,q))||[]){if(v(V)!==k)continue;let O=Math.hypot(f[V*3]*1-T,f[V*3+2]*.68-M)+Kv*Math.abs(b[V]-F);O<R&&(R=O,C=V)}if(C<0){let N=h.get(k);if(!N)continue;C=N[Math.floor(I*N.length)]}let z=(Q0(n+B+461845907)-.5)*.9,D=Math.cos(z),U=Math.sin(z),G=l[B]*4,H=l[C]*4,P=s[B]*4;for(let N=0;N<P;N+=4){let W=u[H+N],q=u[H+N+2];u[G+N]=Math.round(D*W+U*q),u[G+N+1]=u[H+N+1],u[G+N+2]=Math.round(D*q-U*W),A[G+N]=A[H+N],c[G+N]=c[H+N],c[G+N+1]=c[H+N+1],c[G+N+2]=c[H+N+2]}E++}return E}var D0="ISOLA_meadow_codec",jv=843271497,k0=11,_c=1<<k0,Jh=1<<23,Lc=64,T0=Lc+88,Jv=0,Xv=1,$v=11,Zv=12,ex=13,tx=14,ox=24,em=32,tm=em+128,om=tm+64,nm=om+48,Xh=nm+8;var $h=e=>e>>>1^-(e&1),nx=255/720,rm=8192,z0=32768,rx=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function Fc(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function Nc(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function Hc(e,t,n,o,a){let s=Nc(e,t,n,a),i=n-.5-s*o,f=n+.5-s*o,d=i>e[t]?i:e[t],u=f<e[t+1]?f:e[t+1];return d<u?(e[t]=d,e[t+1]=u,!0):(e[t]=i,e[t+1]=f,!1)}var ax=(e,t)=>e>>t&1&&e>>t+1===0;function R0(e,t,n,o,a,s,i){let f=new Float64Array(2),d=!1;for(let u=0;u<n;u++){if(ax(i,u))continue;if(!d){Fc(f,0,e[(t+u)*4+o]),d=!0;continue}let A=e[(t+u)*4+o],c=Nc(f,0,A,s),l=Math.round(c*a+f[0]),m=Math.round(c*a+f[1]);if(A!==l&&(A!==m||m===l)||!Hc(f,0,A,a,s))return 0}return 1}function sx(e,t,n){let o=255;for(let s=0;s<n;s++)e[(t+s)*4]<o&&(o=e[(t+s)*4]);let a=0;for(let s=0;s<n;s++)e[(t+s)*4]===o&&(a|=1<<s);return a}function ix(e,t,n,o){let{nb:a,cnt:s,pat:i,root:f}=n,d=0,u=0,A=0;for(let l=0;l<a;l++){let m=s[l]=e.res(Jv,8,s[l]);i[l]=e.res(Xv+(m<9?m:9),0,i[l]),d=f[l*3]=e.res($v,d,f[l*3]),u=f[l*3+1]=e.res(Zv,u,f[l*3+1]),A=f[l*3+2]=e.res(ex,A,f[l*3+2])}let c=new Uint32Array(a+1);for(let l=0;l<a;l++)c[l+1]=c[l]+s[l];Zh(e,n,o,c,!0),t&&Zh(t,n,o,c,!1)}function Zh(e,t,n,o,a){let{nb:s,cnt:i,pat:f,phase:d,pos:u,hf:A,col:c}=t,l=e.enc,m=n.w,h=n.cw,v=n.cs,p=[n.step[0],n.step[2],n.step[1]],w=p.map(S=>1/S),b=new Float64Array(24),g=new Float64Array(32),E=new Float64Array(6),B=new Float64Array(3),r=[];for(let S of Object.keys(m)){let Q=new Float64Array(256);m[S].forEach((T,M)=>{T&&T.forEach((k,C)=>k.forEach((R,_)=>{Q[(M*4+C)*8+_]=R}))}),r[S]=Q}let x=128,y=128,I=128;for(let S=0;S<s;S++){if(d[S]<rm!==a)continue;let Q=o[S],T=i[S],M=f[S],k=M===0&&T===8?0:1,C=r[M],R=h[M],_=e.res(tx+(T<9?T:9),3,l?sx(A,Q,T):0),L=e.res(ox+k,5,l?R0(u,Q,T,0,p[0],w[0],_)|R0(u,Q,T,1,p[1],w[1],_)<<1|R0(u,Q,T,2,p[2],w[2],_)<<2:0),F=0,z=0,D=0,U=!1;for(let P=0;P<T;P++){let N=(Q+P)*4,W=_>>P&1,q=W&&_>>P+1===0,V=em+(k*8+(P<7?P:7))*8;if(q)u[N]=e.res(V+6,-F,u[N]),u[N+2]=e.res(V+6,-D,u[N+2]),u[N+1]=e.res(V+6,-z,u[N+1]);else{if(P===0)B[0]=0,B[1]=0,B[2]=0;else if(C){let ee=b[0],ae=b[1],oe=b[2],Z=P*32;for(let $=1;$<P;$++){let me=g[$*4],he=g[$*4+1],ue=g[$*4+2],ge=C[Z+$-1],le=C[Z+8+$-1];ee+=ge*me-le*ue,oe+=ge*ue+le*me,ae+=C[Z+16+$-1]*he+C[Z+24+$-1]*g[$*4+3]}B[0]=ee,B[1]=ae,B[2]=oe}else B[0]=b[(P-1)*3],B[1]=b[(P-1)*3+1],B[2]=b[(P-1)*3+2];for(let ee=0;ee<3;ee++){let ae=N+ee;if(U&&L>>ee&1){let oe=p[ee],Z=e.res(V+3+ee,Nc(E,ee*2,B[ee],w[ee]),l?Nc(E,ee*2,u[ae],w[ee]):0),$=Z*oe+E[ee*2],me=Z*oe+E[ee*2+1],he=Math.round($),ue=Math.round(me);if(he===ue)u[ae]=he;else{let ge=(he+.5-$)/(me-$),le=ge<0?0:ge>=1?7:Math.floor(ge*8);u[ae]=he+e.res(nm+le,0,u[ae]-he)}}else u[ae]=e.res(V+ee,Math.round(B[ee]),u[ae])}}let O=u[N],Y=u[N+1],te=u[N+2];if(b[P*3]=O,b[P*3+1]=Y,b[P*3+2]=te,P){let ee=O-b[0],ae=te-b[2];g[P*4]=ee,g[P*4+1]=Y-b[1],g[P*4+2]=ae,g[P*4+3]=Math.sqrt(ee*ee+ae*ae)}W&&(F+=O,z+=Y,D+=te),!q&&(U?(L&1&&Hc(E,0,O,p[0],w[0]),L&2&&Hc(E,2,Y,p[1],w[1]),L&4&&Hc(E,4,te,p[2],w[2])):(Fc(E,0,O),Fc(E,2,Y),Fc(E,4,te),U=!0))}let G=-1;for(let P=0;P<T;P++){let N=(Q+P)*4,W=_>>P&1,q=tm+(k*8+(P<7?P:7))*4,V;if(W&&G>=0)V=e.res(q,G,A[N]);else{let O=-1,Y=-1;for(let ee=P-1;ee>=0;ee--){let ae=A[(Q+ee)*4];if(ae>0&&ae<255){O=ee;break}Y<0&&(Y=ee)}let te=O>=0?1:2;if(O<0&&(O=Y),O>=0){let ee=Math.round(A[(Q+O)*4]+nx*(b[P*3+1]-b[O*3+1]));ee=ee<0?0:ee>255?255:ee,V=e.res(q+te,ee,A[N])}else V=e.res(q+3,0,A[N])}A[N]=V,W&&G<0&&(G=V)}let H=Q*4;for(let P=0;P<T;P++){let N=(Q+P)*4,W=k*8+(P<7?P:7),q=om+W*3,V=R&&R[P],O,Y,te;if(P===0)O=y,Y=x,te=I;else if(V){let me=c[H],he=c[H+1],ue=c[H+2],ge=V[0],le=V[1],Me=V[2];Y=me+ge[P-1],O=he+le[P-1],te=ue+Me[P-1];for(let De=1;De<P;De++){let ke=H+De*4;Y+=ge[De-1]*(c[ke]-me),O+=le[De-1]*(c[ke+1]-he),te+=Me[De-1]*(c[ke+2]-ue)}}else Y=c[N-4],O=c[N-3],te=c[N-2];let ee=e.res(q+1,Math.round(O),c[N+1]),ae=ee-O,oe=v[W],Z=e.res(q,Math.round(Y+oe[0]*ae),c[N]),$=e.res(q+2,Math.round(te+oe[1]*ae),c[N+2]);c[N]=Z,c[N+1]=ee,c[N+2]=$,P===0&&(x=Z,y=ee,I=$)}}}function am(e){let t=0,n=()=>{let i=0,f=0,d;do d=e[t++],i+=(d&127)*2**f,f+=7;while(d&128);return i},o=new Uint32Array(Xh*T0),a=new Uint8Array(Xh*_c),s=n();for(let i=0;i<s;i++){let f=n(),d=n(),u=0,A=0;for(let c=0;c<d;c++){u+=n();let l=n();o[f*T0+u]=l|A<<16,a.fill(u,f*_c+A,f*_c+A+l),A+=l}}return{fc:o,lut:a}}var Pc=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,a=o&_c-1,s=this.lut[t<<k0|a],i=this.fc[t*T0+s];if(o=(i&65535)*(o>>>k0)+a-(i>>>16),o<Jh){let u=this.buf;do o=(o<<8|u[this.p++])>>>0;while(o<Jh)}if(this.x=o,s<Lc)return n+$h(s);let f=s-Lc,d=f>>2;return n+$h(((4|f&3)<<d|this.raw(d))+Lc-4)}};function sm(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==jv)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),a=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return a.body=8+o,a}function cx(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function im(e,t,n,o,a,s=!1){let i=cx(n.nb,n.nv);for(let f=0;f<n.nb;f++)i.phase[f]=rx(n.b0+f);return ix(new Pc(e,o.rans,o.bits),a?new Pc(e,a.rans,a.bits):null,i,t),s&&!a&&jh(i,rm,n.b0,s===!0?65536:s),lx(i)}var cm={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function lx(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),a=new Uint8Array(t*4),s=new Uint8Array(t*4);for(let i=0;i<t;i++)n[i*4]=e.root[i*3],n[i*4+1]=e.root[i*3+1],n[i*4+2]=e.root[i*3+2],o[i*2]=e.phase[i],a[i*4]=e.cnt[i],s[i*4]=e.pat[i];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:a.buffer,pattern:s.buffer}}function _0(e,t,n,o){let a=t instanceof Uint8Array?t:new Uint8Array(t),s=e.body+e.tablesLength+o.a,i={rans:a.subarray(s,s+o.aRans),bits:a.subarray(s+o.aRans,s+o.aRans+o.aBits)},f=null;if(n){let d=n instanceof Uint8Array?n:new Uint8Array(n);f={rans:d.subarray(o.b,o.b+o.bRans),bits:d.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a:i,b:f}}function L0(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}function fx(e){let t={},n=[];for(let[o,[a,s,i]]of Object.entries(cm)){let f=a*s,d=i==="b",u=new Uint8Array((d?e.nb:e.nv)*f);n.push({name:o,dst:u,stride:f,blade:d}),t[o]=u.buffer}return{views:t,put(o,a){let s=e.segments[o];for(let{name:i,dst:f,stride:d,blade:u}of n)f.set(new Uint8Array(a[i]),(u?s.b0:s.v0)*d)}}}var lm=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function Ax(e,t,{workerUrl:n,workers:o=4,twins:a=!1}={}){let s=sm(e),i=s.segments,f=Math.min(i.length,o),d=fx(s),u=async()=>{let c=am(L0(s,e));for(let[l,m]of i.entries()){await new Promise(p=>setTimeout(p,0));let{a:h,b:v}=_0(s,e,t,m);d.put(l,im(c,s.params,m,h,v,a))}return{header:s,views:d.views}};if(!n||f<1||typeof Worker>"u")return u();let A=[];try{await new Promise((c,l)=>{let m=0,h=0,v=p=>{if(m>=i.length)return;let w=m++,{a:b,b:g}=_0(s,e,t,i[w]),E={i:w,seg:i[w],params:s.params,twins:a,a:lm(b),b:lm(g)};p.tables||(E.tables=L0(s,e).slice(),p.tables=!0),p.postMessage(E,[E.a.rans.buffer,E.a.bits.buffer,...E.b?[E.b.rans.buffer,E.b.bits.buffer]:[],...E.tables?[E.tables.buffer]:[]])};for(let p=0;p<f;p++){let w=new Worker(n,{type:"module"});w.onmessage=({data:b})=>{if(b.error){l(new Error("meadow worker: "+b.error));return}try{d.put(b.i,b.views)}catch(g){l(g);return}++h===i.length?c():v(w)},w.onerror=b=>l(b.error||new Error("meadow worker: "+(b.message||"failed to start"))),A.push(w),v(w)}})}catch(c){return console.warn("meadow: decoding on the main thread ("+c.message+")"),u()}finally{for(let c of A)c.terminate()}return{header:s,views:d.views}}var Gc=class{constructor(t,n){this.name=D0,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[D0];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let a=performance.now();return Ax(o,this.opts.rest,this.opts).then(s=>(this.ms=performance.now()-a,s))})),this.decoded.then(o=>o.views[n.stream])):null}};async function fm(e,t,n,o){let a=new Uint32Array(e.count+1),s=new Uint16Array(e.count),i=0;for(let f=0;f<e.count;f++){f&&!(f&16383)&&await o();let d=e.getX(f);a[f+1]=a[f]+d,s[f]=Math.round(t.getX(f)*65535),(!n||s[f]<32768||s[f]===65535)&&(i+=d)}return{fileStart:a,bph:s,capacity:i}}async function Am(e,t,n,o,a=!1){let s=e.position,i=e.color,f=e._height4;if(Object.keys(e).length!==3||!s?.normalized||!i?.normalized||!f?.normalized||s.itemSize!==3||i.itemSize!==3||f.itemSize!==4||s.data?.stride!==4||i.data?.stride!==4||s.offset||i.offset||f.isInterleavedBufferAttribute||s.count!==i.count||s.count!==f.count||!(s.array instanceof Int16Array&&i.array instanceof Uint8Array&&f.array instanceof Uint8Array))return null;let d=s.array,u=i.array,A=f.array,c=t.length-1,l=t[c],m=a||l===s.count,h=m?d:new Int16Array(3*l),v=m?u:new Uint8Array(4*l);function p(w,b){let g=3*t[w],E=4*t[w];for(let B=w;B<b;B++){let r=4*t[B+1];for(let x=4*n[B];E<r;x+=4)h[g++]=d[x],h[g++]=d[x+1],h[g++]=d[x+2],v[E++]=u[x],v[E++]=u[x+1],v[E++]=u[x+2],v[E++]=A[x]}}for(let w=0;w<c;w+=8192)w&&await o(),p(w,Math.min(w+8192,c));return{position:new He(h.subarray(0,3*l),3,!0),paint(w,b,g){let E=new pA(v.subarray(4*b,4*g),4);w.setAttribute("color",new On(E,3,0,!0)),w.setAttribute("_height4",new On(E,1,3,!0))}}}var ux=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:o,msg:a,transfer:s}=this.queue.shift();this.workersResolve[e]=o,this.workers[e].postMessage(a,s)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let o=this._getIdleWorker();o!==-1?(this._initWorker(o),this.workerStatus|=1<<o,this.workersResolve[o]=n,this.workers[o].postMessage(e,t)):this.queue.push({resolve:n,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},dx=0,um=2,hx=1,dm=2,mx=0,px=1,gx=10,vx=0,pm=9,gm=15,vm=16,xm=22,ym=37,wm=43,Em=76,bm=83,Bm=97,Im=100,Cm=103,Sm=109,Mm=165,Qm=166,xx=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},ai=class{constructor(e,t,n,o){this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=o,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,o=0;for(;this._dataView.getUint8(this._offset)!==t&&o<e;)o++,this._offset++;return o<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,o)}},IE=new Uint8Array([0]),vo=[171,75,84,88,32,50,48,187,13,10,26,10];function hm(e){return typeof TextDecoder<"u"?new TextDecoder().decode(e):Buffer.from(e).toString("utf8")}function yx(e){let t=new Uint8Array(e.buffer,e.byteOffset,vo.length);if(t[0]!==vo[0]||t[1]!==vo[1]||t[2]!==vo[2]||t[3]!==vo[3]||t[4]!==vo[4]||t[5]!==vo[5]||t[6]!==vo[6]||t[7]!==vo[7]||t[8]!==vo[8]||t[9]!==vo[9]||t[10]!==vo[10]||t[11]!==vo[11])throw new Error("Missing KTX 2.0 identifier.");let n=new xx,o=17*Uint32Array.BYTES_PER_ELEMENT,a=new ai(e,vo.length,o,!0);n.vkFormat=a._nextUint32(),n.typeSize=a._nextUint32(),n.pixelWidth=a._nextUint32(),n.pixelHeight=a._nextUint32(),n.pixelDepth=a._nextUint32(),n.layerCount=a._nextUint32(),n.faceCount=a._nextUint32();let s=a._nextUint32();n.supercompressionScheme=a._nextUint32();let i=a._nextUint32(),f=a._nextUint32(),d=a._nextUint32(),u=a._nextUint32(),A=a._nextUint64(),c=a._nextUint64(),l=new ai(e,vo.length+o,3*s*8,!0);for(let _=0;_<s;_++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+l._nextUint64(),l._nextUint64()),uncompressedByteLength:l._nextUint64()});let m=new ai(e,i,f,!0),h={vendorId:m._skip(4)._nextUint16(),descriptorType:m._nextUint16(),versionNumber:m._nextUint16(),descriptorBlockSize:m._nextUint16(),colorModel:m._nextUint8(),colorPrimaries:m._nextUint8(),transferFunction:m._nextUint8(),flags:m._nextUint8(),texelBlockDimension:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],bytesPlane:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],samples:[]},v=(h.descriptorBlockSize/4-6)/4;for(let _=0;_<v;_++){let L={bitOffset:m._nextUint16(),bitLength:m._nextUint8(),channelType:m._nextUint8(),samplePosition:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&L.channelType?(L.sampleLower=m._nextInt32(),L.sampleUpper=m._nextInt32()):(L.sampleLower=m._nextUint32(),L.sampleUpper=m._nextUint32()),h.samples[_]=L}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(h);let p=new ai(e,d,u,!0);for(;p._offset<u;){let _=p._nextUint32(),L=p._scan(_),F=hm(L),z=p._scan(_-L.byteLength);n.keyValue[F]=F.match(/^ktx/i)?hm(z):z,p._offset%4&&p._skip(4-p._offset%4)}if(c<=0)return n;let w=new ai(e,A,c,!0),b=w._nextUint16(),g=w._nextUint16(),E=w._nextUint32(),B=w._nextUint32(),r=w._nextUint32(),x=w._nextUint32(),y=[];for(let _=0;_<s;_++)y.push({imageFlags:w._nextUint32(),rgbSliceByteOffset:w._nextUint32(),rgbSliceByteLength:w._nextUint32(),alphaSliceByteOffset:w._nextUint32(),alphaSliceByteLength:w._nextUint32()});let I=A+w._offset,S=I+E,Q=S+B,T=Q+r,M=new Uint8Array(e.buffer,e.byteOffset+I,E),k=new Uint8Array(e.buffer,e.byteOffset+S,B),C=new Uint8Array(e.buffer,e.byteOffset+Q,r),R=new Uint8Array(e.buffer,e.byteOffset+T,x);return n.globalData={endpointCount:b,selectorCount:g,imageDescs:y,endpointsData:M,selectorsData:k,tablesData:C,extendedData:R},n}var F0,lr,O0,H0={env:{emscripten_notify_memory_growth:function(e){O0=new Uint8Array(lr.exports.memory.buffer)}}},wx=class{init(){return F0||(F0=typeof fetch<"u"?fetch("data:application/wasm;base64,"+mm).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,H0)).then(this._init):WebAssembly.instantiate(Buffer.from(mm,"base64"),H0).then(this._init),F0)}_init(e){lr=e.instance,H0.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!lr)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,o=lr.exports.malloc(n);O0.set(e,o),t=t||Number(lr.exports.ZSTD_findDecompressedSize(o,n));let a=lr.exports.malloc(t),s=lr.exports.ZSTD_decompress(a,t,o,n),i=O0.slice(a,a+s);return lr.exports.free(o),lr.exports.free(a),i}},mm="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",N0=new WeakMap,P0=0,G0,fa=class si extends bA{constructor(t){super(t),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new ux,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return this.workerConfig={astcSupported:await t.hasFeatureAsync("texture-compression-astc"),etc1Supported:await t.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await t.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await t.hasFeatureAsync("texture-compression-bc"),bptcSupported:await t.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await t.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-bc"),bptcSupported:t.hasFeature("texture-compression-bptc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let t=new ki(this.manager);t.setPath(this.transcoderPath),t.setWithCredentials(this.withCredentials);let n=t.loadAsync("basis_transcoder.js"),o=new ki(this.manager);o.setPath(this.transcoderPath),o.setResponseType("arraybuffer"),o.setWithCredentials(this.withCredentials);let a=o.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([n,a]).then(([s,i])=>{let f=si.BasisWorker.toString(),d=["/* constants */","let _EngineFormat = "+JSON.stringify(si.EngineFormat),"let _TranscoderFormat = "+JSON.stringify(si.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(si.BasisFormat),"/* basis_transcoder.js */",s,"/* worker */",f.substring(f.indexOf("{")+1,f.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([d])),this.transcoderBinary=i,this.workerPool.setWorkerCreator(()=>{let u=new Worker(this.workerSourceURL),A=this.transcoderBinary.slice(0);return u.postMessage({type:"init",config:this.workerConfig,transcoderBinary:A},[A]),u})}),P0>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),P0++}return this.transcoderPending}load(t,n,o,a){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let s=new ki(this.manager);s.setResponseType("arraybuffer"),s.setWithCredentials(this.withCredentials),s.load(t,i=>{if(N0.has(i))return N0.get(i).promise.then(n).catch(a);this._createTexture(i).then(f=>n?n(f):null).catch(a)},o,a)}_createTextureFrom(t,n){let{faces:o,width:a,height:s,format:i,type:f,error:d,dfdFlags:u}=t;if(f==="error")return Promise.reject(d);let A;if(n.faceCount===6)A=new wA(o,i,fo);else{let c=o[0].mipmaps;A=n.layerCount>1?new yA(c,a,s,n.layerCount,i,fo):new Bl(c,a,s,i,fo)}return A.minFilter=o[0].mipmaps.length===1?Ut:bi,A.magFilter=Ut,A.generateMipmaps=!1,A.needsUpdate=!0,A.colorSpace=Rm(n),A.premultiplyAlpha=!!(u&hx),A}async _createTexture(t,n={}){let o=yx(new Uint8Array(t));if(o.vkFormat!==vx)return bx(o);let a=n,s=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:a},[t])).then(i=>this._createTextureFrom(i.data,o));return N0.set(t,{promise:s}),s}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),P0--,this}};fa.BasisFormat={ETC1S:0,UASTC_4x4:1};fa.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16};fa.EngineFormat={RGBAFormat:To,RGBA_ASTC_4x4_Format:oA,RGBA_BPTC_Format:nA,RGBA_ETC2_EAC_Format:tA,RGBA_PVRTC_4BPPV1_Format:$f,RGBA_S3TC_DXT5_Format:Jf,RGB_ETC1_Format:Zf,RGB_ETC2_Format:eA,RGB_PVRTC_4BPPV1_Format:Xf,RGBA_S3TC_DXT1_Format:jf};fa.BasisWorker=function(){let e,t,n,o=_EngineFormat,a=_TranscoderFormat,s=_BasisFormat;self.addEventListener("message",function(h){let v=h.data;switch(v.type){case"init":e=v.config,i(v.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:p,buffers:w,width:b,height:g,hasAlpha:E,format:B,dfdFlags:r}=f(v.buffer);self.postMessage({type:"transcode",id:v.id,faces:p,width:b,height:g,hasAlpha:E,format:B,dfdFlags:r},w)}catch(p){console.error(p),self.postMessage({type:"error",id:v.id,error:p.message})}});break}});function i(h){t=new Promise(v=>{n={wasmBinary:h,onRuntimeInitialized:v},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function f(h){let v=new n.KTX2File(new Uint8Array(h));function p(){v.close(),v.delete()}if(!v.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let w=v.isUASTC()?s.UASTC_4x4:s.ETC1S,b=v.getWidth(),g=v.getHeight(),E=v.getLayers()||1,B=v.getLevels(),r=v.getFaces(),x=v.getHasAlpha(),y=v.getDFDFlags(),{transcoderFormat:I,engineFormat:S}=c(w,b,g,x);if(!b||!g||!B)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!v.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");let Q=[],T=[];for(let M=0;M<r;M++){let k=[];for(let C=0;C<B;C++){let R=[],_,L;for(let z=0;z<E;z++){let D=v.getImageLevelInfo(C,z,M);M===0&&C===0&&z===0&&(D.origWidth%4!==0||D.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),B>1?(_=D.origWidth,L=D.origHeight):(_=D.width,L=D.height);let U=new Uint8Array(v.getImageTranscodedSizeInBytes(C,z,0,I));if(!v.transcodeImage(U,C,z,M,I,0,-1,-1))throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");R.push(U)}let F=m(R);k.push({data:F,width:_,height:L}),T.push(F.buffer)}Q.push({mipmaps:k,width:b,height:g,format:S})}return p(),{faces:Q,buffers:T,width:b,height:g,hasAlpha:x,format:S,dfdFlags:y}}let d=[{if:"astcSupported",basisFormat:[s.UASTC_4x4],transcoderFormat:[a.ASTC_4x4,a.ASTC_4x4],engineFormat:[o.RGBA_ASTC_4x4_Format,o.RGBA_ASTC_4x4_Format],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[s.ETC1S,s.UASTC_4x4],transcoderFormat:[a.BC7_M5,a.BC7_M5],engineFormat:[o.RGBA_BPTC_Format,o.RGBA_BPTC_Format],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[s.ETC1S,s.UASTC_4x4],transcoderFormat:[a.BC1,a.BC3],engineFormat:[o.RGBA_S3TC_DXT1_Format,o.RGBA_S3TC_DXT5_Format],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[s.ETC1S,s.UASTC_4x4],transcoderFormat:[a.ETC1,a.ETC2],engineFormat:[o.RGB_ETC2_Format,o.RGBA_ETC2_EAC_Format],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[s.ETC1S,s.UASTC_4x4],transcoderFormat:[a.ETC1],engineFormat:[o.RGB_ETC1_Format],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[s.ETC1S,s.UASTC_4x4],transcoderFormat:[a.PVRTC1_4_RGB,a.PVRTC1_4_RGBA],engineFormat:[o.RGB_PVRTC_4BPPV1_Format,o.RGBA_PVRTC_4BPPV1_Format],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0}],u=d.sort(function(h,v){return h.priorityETC1S-v.priorityETC1S}),A=d.sort(function(h,v){return h.priorityUASTC-v.priorityUASTC});function c(h,v,p,w){let b,g,E=h===s.ETC1S?u:A;for(let B=0;B<E.length;B++){let r=E[B];if(e[r.if]&&r.basisFormat.includes(h)&&!(w&&r.transcoderFormat.length<2)&&!(r.needsPowerOfTwo&&!(l(v)&&l(p))))return b=r.transcoderFormat[w?1:0],g=r.engineFormat[w?1:0],{transcoderFormat:b,engineFormat:g}}return console.warn("THREE.KTX2Loader: No suitable compressed texture format found. Decoding to RGBA32."),b=a.RGBA32,g=o.RGBAFormat,{transcoderFormat:b,engineFormat:g}}function l(h){return h<=2?!0:(h&h-1)===0&&h!==0}function m(h){if(h.length===1)return h[0];let v=0;for(let b=0;b<h.length;b++){let g=h[b];v+=g.byteLength}let p=new Uint8Array(v),w=0;for(let b=0;b<h.length;b++){let g=h[b];p.set(g,w),w+=g.byteLength}return p}};var Ex=new Set([To,gr,Ra]),U0={[Sm]:To,[Bm]:To,[ym]:To,[wm]:To,[Cm]:gr,[bm]:gr,[vm]:gr,[xm]:gr,[Im]:Ra,[Em]:Ra,[gm]:Ra,[pm]:Ra,[Qm]:El,[Mm]:El},W0={[Sm]:Gr,[Bm]:nn,[ym]:fo,[wm]:fo,[Cm]:Gr,[bm]:nn,[vm]:fo,[xm]:fo,[Im]:Gr,[Em]:nn,[gm]:fo,[pm]:fo,[Qm]:fo,[Mm]:fo};async function bx(e){let{vkFormat:t}=e;if(U0[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let n;e.supercompressionScheme===um&&(G0||(G0=new Promise(async s=>{let i=new wx;await i.init(),s(i)})),n=await G0);let o=[];for(let s=0;s<e.levels.length;s++){let i=Math.max(1,e.pixelWidth>>s),f=Math.max(1,e.pixelHeight>>s),d=e.pixelDepth?Math.max(1,e.pixelDepth>>s):0,u=e.levels[s],A;if(e.supercompressionScheme===dx)A=u.levelData;else if(e.supercompressionScheme===um)A=n.decode(u.levelData,u.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let c;W0[t]===Gr?c=new Float32Array(A.buffer,A.byteOffset,A.byteLength/Float32Array.BYTES_PER_ELEMENT):W0[t]===nn?c=new Uint16Array(A.buffer,A.byteOffset,A.byteLength/Uint16Array.BYTES_PER_ELEMENT):c=A,o.push({data:c,width:i,height:f,depth:d})}let a;if(Ex.has(U0[t]))a=e.pixelDepth===0?new Ko(o[0].data,e.pixelWidth,e.pixelHeight):new cA(o[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");a=new Bl(o,e.pixelWidth,e.pixelHeight)}return a.mipmaps=o,a.type=W0[t],a.format=U0[t],a.colorSpace=Rm(e),a.needsUpdate=!0,Promise.resolve(a)}function Rm(e){let t=e.dataFormatDescriptor[0];return t.colorPrimaries===px?t.transferFunction===dm?mo:rA:t.colorPrimaries===gx?t.transferFunction===dm?aA:sA:t.colorPrimaries===mx?vr:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),vr)}var Dr=e=>+(e/1048576).toFixed(1),Uc="isola-visit";function km(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function Bx(e){let t=new Set,n=0,o={};return e.traverse(a=>{if(!a.isMesh||!a.geometry)return;let s=a.geometry,i=0;for(let d of Object.values(s.attributes)){let u=d.isInterleavedBufferAttribute?d.data:d;t.has(u)||(t.add(u),i+=(d.isInterleavedBufferAttribute?u.stride*u.count:d.count*d.itemSize)*km(d))}s.index&&!t.has(s.index)&&(t.add(s.index),i+=s.index.count*km(s.index)),n+=i;let f=a.name.replace(/_c\d+(_c\d+)?$/,"")||a.material&&a.material.name||"?";o[f]=(o[f]||0)+i}),{bytes:n,by:o}}function Ix(e,t=[]){let n=new Set,o=0,a=[],s=i=>{if(!i||!i.isTexture||i.isRenderTargetTexture||n.has(i)||!i.image)return;n.add(i);let f=i.image,d=f.width||0,u=f.height||0;if(!d||!u)return;let A=d*u*(i.isCompressedTexture?1:4)*(i.generateMipmaps||i.isCompressedTexture&&i.mipmaps&&i.mipmaps.length>1?4/3:1);o+=A,a.push({name:i.name||(f.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:d,h:u,mb:Dr(A)})};e.traverse(i=>{let f=i.material?[].concat(i.material):[];for(let d of f){for(let u of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])s(d[u]);if(d.uniforms)for(let u of Object.values(d.uniforms))s(u&&u.value)}});for(let i of t)s(i);return a.sort((i,f)=>f.mb-i.mb),{bytes:o,list:a}}function Tm(e){let{renderer:t,scene:n}=e,o=[],a=!1,s=null;try{let A=localStorage.getItem(Uc);(A==="loading"||A==="ready")&&(s="died while "+A),localStorage.setItem(Uc,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(Uc,"left")}catch{}});let i=null,f=-1e9,d=(A=!0)=>{let c=performance.now();(A||!i||c-f>1e4)&&(i={geo:Bx(n),tex:Ix(n,e.extraTextures||[])},f=c);let{geo:l,tex:m}=i,h=(e.targets?e.targets():[]).map(r=>({...r,mb:Dr(r.w*r.h*r.bpp)})),v=+h.reduce((r,x)=>r+x.mb,0).toFixed(1),p=o.slice().sort((r,x)=>r-x),w=p.length?{median:+p[p.length>>1].toFixed(1),p90:+p[Math.floor(p.length*.9)].toFixed(1),n:p.length}:null,b=performance.memory?Dr(performance.memory.usedJSHeapSize):null,g=e.load?e.load():{},E=r=>g[r]===void 0?null:Math.round(g[r]-g.t0),B=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[B.width,B.height],css:[innerWidth,innerHeight],geometryMB:Dr(l.bytes),geometryBy:Object.fromEntries(Object.entries(l.by).sort((r,x)=>x[1]-r[1]).slice(0,12).map(([r,x])=>[r,Dr(x)])),texturesMB:Dr(m.bytes),textures:m.list.slice(0,12),targetsMB:v,targets:h,totalMB:+(Dr(l.bytes)+Dr(m.bytes)+v+(b||0)).toFixed(0),heapMB:b,frame:w,programs:(t.info.programs||[]).length,load:{fetched:E("fetched"),parsed:E("parsed"),meadow:E("meadow"),visited:E("visited"),ready:E("ready"),meadowFetched:E("meadowFetched"),meadowReady:E("meadowReady")},ready:a,lastVisit:s}};window.STATS=()=>d(!0);let u=null;if(e.overlay){u=document.createElement("pre"),u.id="stats",u.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(u);let A=()=>{let c=d(!1),l=c.tier||{};u.textContent=[`${c.build}  ${l.memory?"phone tier":"desktop tier"}${l.touch?" touch":""}  dpr ${c.dpr}  ${c.canvas[0]}x${c.canvas[1]}`,`gpu  geo ${c.geometryMB} + tex ${c.texturesMB} + targets ${c.targetsMB}${c.heapMB!=null?" + heap "+c.heapMB:""} = ${c.totalMB} MB`,`frame ${c.frame?c.frame.median+" ms (p90 "+c.frame.p90+")":"-"}  programs ${c.programs}${l.applied&&l.applied.length?"  ladder "+JSON.stringify(l.applied):""}`,`load  fetch ${c.load.fetched}  parse ${c.load.parsed}  build ${c.load.visited}  ready ${c.load.ready} ms  meadow ${c.load.meadowReady} ms`,c.lastVisit?`last visit: ${c.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(A,1e3),setTimeout(A,100)}return{frame(A){A>0&&A<500&&(o.push(A),o.length>240&&o.shift())},ready(){a=!0;try{localStorage.setItem(Uc,"ready")}catch{}},snapshot:d}}function Dm({camera:e,grid:t,eye:n=1.8,pad:o=1.3}){let a={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o};function s(m){let v=m.geometry.attributes.position;m.updateWorldMatrix(!0,!1);let p=new J,w=new pt().setFromObject(m),b={N:112,x0:w.min.x,z0:w.min.z,cw:(w.max.x-w.min.x)/112,ch:(w.max.z-w.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let g=0;g<v.count;g++){p.fromBufferAttribute(v,g).applyMatrix4(m.matrixWorld);let E=Math.min(111,Math.max(0,Math.floor((p.x-b.x0)/b.cw))),r=Math.min(111,Math.max(0,Math.floor((p.z-b.z0)/b.ch)))*112+E;p.y>b.h[r]&&(b.h[r]=p.y)}for(let g=0;g<6;g++){let E=b.h.slice();for(let B=0;B<112;B++)for(let r=0;r<112;r++){let x=B*112+r;if(E[x]>-1e8)continue;let y=-1e9;for(let[I,S]of[[1,0],[-1,0],[0,1],[0,-1]]){let Q=r+I,T=B+S;if(Q<0||T<0||Q>=112||T>=112)continue;let M=E[T*112+Q];M>y&&(y=M)}y>-1e8&&(b.h[x]=y)}}for(let g=0;g<12544;g++)b.h[g]<-1e8&&(b.h[g]=0);a.grid=b}function i(m,h){let v=a.grid;if(!v)return 0;let p=(m-v.x0)/v.cw-.5,w=(h-v.z0)/v.ch-.5;if(p<-1||w<-1||p>v.N||w>v.N)return 0;let b=Math.min(v.N-2,Math.max(0,Math.floor(p))),g=Math.min(v.N-2,Math.max(0,Math.floor(w))),E=Math.min(1,Math.max(0,p-b)),B=Math.min(1,Math.max(0,w-g)),r=v.h,x=v.N,y=r[g*x+b]*(1-E)+r[g*x+b+1]*E,I=r[(g+1)*x+b]*(1-E)+r[(g+1)*x+b+1]*E;return y*(1-B)+I*B}let f=new J,d=new J;function u(m,h,v){m.updateWorldMatrix(!0,!1),m.geometry.computeBoundingBox();let p=new J;m.matrixWorld.decompose(new J,new eo,p);let w=m.geometry.boundingBox.clone();w.min.x-=h/p.x,w.max.x+=h/p.x,w.min.y-=h/p.y,w.max.y+=h/p.y,w.min.z-=h/p.z,w.max.z+=h/p.z,a.boxes.push({mat:m.matrixWorld.clone(),inv:m.matrixWorld.clone().invert(),bb:w,tag:v})}function A(m,h){m.updateWorldMatrix(!0,!1);let v=m.geometry.attributes.position,p=new J,w=[],b=0,g=0,E=-1e9;for(let M=0;M<v.count;M+=Math.max(1,Math.floor(v.count/2e3)))p.fromBufferAttribute(v,M).applyMatrix4(m.matrixWorld),w.push([p.x,p.z]),b+=p.x,g+=p.z,E=Math.max(E,p.y);b/=w.length,g/=w.length;let B=0,r=0,x=0;for(let[M,k]of w)B+=(M-b)**2,r+=(M-b)*(k-g),x+=(k-g)**2;let y=.5*Math.atan2(2*r,B-x),I=Math.cos(y),S=Math.sin(y),Q=1e9,T=-1e9;for(let[M,k]of w){let C=(M-b)*I+(k-g)*S;Q=Math.min(Q,C),T=Math.max(T,C)}a.lines.push({ax:b+I*Q,az:g+S*Q,bx:b+I*T,bz:g+S*T,r:h,top:E+h})}function c(m,h){let v=m.dot(h);v<0&&m.addScaledVector(h,-v)}function l(m){let h=e.position;for(let w of a.boxes){if(f.copy(h).applyMatrix4(w.inv),!w.bb.containsPoint(f))continue;let b=[f.x-w.bb.min.x,w.bb.max.x-f.x,1/0,w.bb.max.y-f.y,f.z-w.bb.min.z,w.bb.max.z-f.z],g=0;for(let E=1;E<6;E++)b[E]<b[g]&&(g=E);g===0?f.x=w.bb.min.x:g===1?f.x=w.bb.max.x:g===3?f.y=w.bb.max.y:g===4?f.z=w.bb.min.z:f.z=w.bb.max.z,h.copy(f.applyMatrix4(w.mat)),m&&(d.set(g===0?-1:g===1?1:0,g===3?1:0,g===4?-1:g===5?1:0).transformDirection(w.mat),c(m,d))}for(let w of a.lines){if(h.y>w.top)continue;let b=w.bx-w.ax,g=w.bz-w.az,E=b*b+g*g||1,B=Math.min(1,Math.max(0,((h.x-w.ax)*b+(h.z-w.az)*g)/E)),r=h.x-(w.ax+B*b),x=h.z-(w.az+B*g),y=Math.hypot(r,x);if(y<w.r){let I=w.r/Math.max(y,1e-4);h.x=w.ax+B*b+r*I,h.z=w.az+B*g+x*I,m&&y>1e-4&&c(m,d.set(r/y,0,x/y))}}let v=a.trunk;if(v&&h.y<v.top){let w=h.x-v.x,b=h.z-v.z,g=Math.hypot(w,b);if(g<v.r){let E=v.r/Math.max(g,1e-4);h.x=v.x+w*E,h.z=v.z+b*E,m&&g>1e-4&&c(m,d.set(w/g,0,b/g))}}let p=Math.max(1.2,i(h.x,h.z)+a.eye);h.y<p&&(h.y=p,m&&m.y<0&&(m.y=0))}return{COLLIDE:a,groundY:i,registerBox:u,registerLine:A,buildGroundGrid:s,collideCamera:l}}function zm({camera:e,controls:t,canvas:n,hud:o,stickEl:a,turnEl:s,collideCamera:i,fov0:f,touchFirst:d,onHeroKey:u,groundY:A=null,locked:c=()=>!1}){let l=o,m=0,h={on:!0,vel:new J,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:f};function v(){let L=new J;e.getWorldDirection(L),h.pitch=Math.asin(Qt.clamp(L.y,-1,1)),h.yaw=Math.atan2(-L.x,-L.z),h.roll=0,h.vel.set(0,0,0),h.lookX=h.lookY=0}let p={f:0,r:0},w=!1;function b(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),w=!0,l.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let g=L=>{L.pointerId===h.dragId&&(h.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",L=>{if(!(c()||!h.on||L.button>1)&&(L.pointerType==="touch"&&b(),!h.drag)){h.drag=!0,h.dragId=L.pointerId,h.lastX=L.clientX,h.lastY=L.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(L.pointerId)}catch{}}}),addEventListener("pointermove",L=>{if(c()||!h.on||!h.drag||L.pointerId!==h.dragId)return;let F=L.pointerType==="touch"?.003:.0016,z=D=>Math.max(-150,Math.min(150,D));h.lookX-=z(L.clientX-h.lastX)*F,h.lookY-=z(L.clientY-h.lastY)*F,h.lastX=L.clientX,h.lastY=L.clientY}),addEventListener("pointerup",g),addEventListener("pointercancel",g),n.addEventListener("lostpointercapture",g),n.addEventListener("contextmenu",L=>{L.preventDefault(),h.drag&&g({pointerId:h.dragId})});let E=a.querySelector(".knob"),B={id:-1,cx:0,cy:0,R:40};function r(L){let F=L.clientX-B.cx,z=L.clientY-B.cy,D=Math.hypot(F,z),U=Math.min(D/B.R,1),G=D>0?F/D:0,H=D>0?z/D:0,P=U<.12?0:(U-.12)/.88;p.r=G*P,p.f=-H*P,E.style.transform=`translate(${(G*U*B.R).toFixed(1)}px, ${(H*U*B.R).toFixed(1)}px)`}function x(L){L&&L.pointerId!==B.id||(B.id=-1,p.f=p.r=0,a.classList.remove("live"),E.style.transform="")}a.addEventListener("pointerdown",L=>{if(c()||B.id>=0)return;b();let F=a.getBoundingClientRect();B.cx=F.left+F.width/2,B.cy=F.top+F.height/2,B.id=L.pointerId,a.classList.add("live");try{a.setPointerCapture(L.pointerId)}catch{}r(L),L.preventDefault()}),a.addEventListener("pointermove",L=>{L.pointerId===B.id&&r(L)}),a.addEventListener("pointerup",x),a.addEventListener("pointercancel",x),a.addEventListener("lostpointercapture",x),d&&b();function y(L){if(c())return;let z=L>0&&Math.abs(h.lookX)+Math.abs(h.lookY)<1e-7&&!_()?1:1-Math.exp(-L*14),D=h.lookX*z,U=h.lookY*z;h.lookX-=D,h.lookY-=U,h.yaw+=D,h.pitch=Qt.clamp(h.pitch+U,-1.25,1.25);let G=h.yaw,H=h.pitch,P=Math.cos(H),N=h.ground&&h.ground.update(e.position,L),W=!!(N&&N.walk),q=W?M.set(-Math.sin(G),0,-Math.cos(G)):M.set(-Math.sin(G)*P,Math.sin(H),-Math.cos(G)*P),V=k.set(Math.cos(G),0,-Math.sin(G)),O=C.set(0,0,0);Q.w&&O.add(q),Q.s&&O.sub(q),Q.d&&O.add(V),Q.a&&O.sub(V),(p.f||p.r)&&O.addScaledVector(q,p.f).addScaledVector(V,p.r);let Y=O.lengthSq()>0,te=A?A(e.position.x,e.position.z):0,ee=te>.15?1-Math.min(1,Math.max(0,(e.position.y-te-6)/14)):0,ae=N?N.speed:18,oe=ae+(Math.min(ae,9)-ae)*ee;if(Y){let $=O.length();O.multiplyScalar(oe*Math.min($,1)/$)}let Z=Y?4:6;if(Y&&(m+=L,m>=.65&&l.classList.add("used")),h.vel.lerp(O,1-Math.exp(-L*Z)),!Y&&h.vel.lengthSq()<1e-4&&h.vel.set(0,0,0),e.position.addScaledVector(h.vel,L),W)h.ground.constrain(e.position,h.vel,L);else{e.position.y<1.2&&(e.position.y=1.2,h.vel.y<0&&(h.vel.y=0));let $=e.position.x-14.5,me=e.position.z,he=Math.hypot($,me);he>300&&(e.position.x=14.5+$*300/he,e.position.z=me*300/he)}h.roll=0,e.rotation.set(H,G,0,"YXZ"),W||i(h.vel),t.target.copy(e.position).addScaledVector(q,60)}let I=new Set(["w","a","s","d"]);function S(L){return L instanceof Element&&!!L.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",L=>{if(c()||L.repeat||L.isComposing||L.metaKey||L.ctrlKey||L.altKey||S(L.target))return;let F=L.key.toLowerCase();if(F==="h"){h.ground?.guiding||u();return}I.has(F)&&(Q[F]=!0,l.querySelector(`[data-key="${F}"]`).classList.add("held"),L.preventDefault())}),addEventListener("keyup",L=>{let F=L.key.toLowerCase();I.has(F)&&(Q[F]=!1,l.querySelector(`[data-key="${F}"]`).classList.remove("held"))});let Q={w:!1,a:!1,s:!1,d:!1};function T(){for(let L in Q)Q[L]=!1;l.querySelectorAll(".held").forEach(L=>L.classList.remove("held")),h.drag=!1,document.body.classList.remove("dragging"),h.lookX=h.lookY=0,h.vel.set(0,0,0),x()}addEventListener("blur",T),addEventListener("focusin",L=>{S(L.target)&&T()}),addEventListener("visibilitychange",()=>{document.hidden&&T()});let M=new J,k=new J,C=new J;function R(L){if(c()||!(Q.w||Q.a||Q.s||Q.d)||(e.getWorldDirection(M),M.y=0,M.lengthSq()<1e-6))return;M.normalize(),k.set(-M.z,0,M.x);let F=Math.max(t.getDistance(),8)*.2*L;C.set(0,0,0),Q.w&&C.addScaledVector(M,F),Q.s&&C.addScaledVector(M,-F),Q.d&&C.addScaledVector(k,F),Q.a&&C.addScaledVector(k,-F),e.position.add(C),t.target.add(C);let z=t.target.x-14.5,D=t.target.z,U=Math.hypot(z,D);if(U>260){let G=260/U,H=new J(z*(G-1),0,D*(G-1));t.target.add(H),e.position.add(H)}}function _(){return Q.w||Q.a||Q.s||Q.d||!!(p.f||p.r)||h.drag||h.vel.lengthSq()>1e-4||Math.abs(h.lookX)+Math.abs(h.lookY)>1e-4}return{FLY:h,MOVE:p,KEYS:Q,syncFromCamera:v,fly:y,walk:R,releaseMovement:T,enableTouch:b,active:_,get touchActive(){return w}}}function _m({renderer:e,q:t,touchFirst:n,dev:o,knobs:a,mirrorTarget:s,onDprChange:i,light:f=!1,hooks:d={}}){let u=n||t.get("tier")==="phone"||f;u&&(a.shadow=2048),o&&t.get("shadow")&&(a.shadow=+t.get("shadow"));let A=C=>Math.min(C,f?1:u?1.5:2),c=A(devicePixelRatio),l=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||c,c)):c,m=l(),h=u?2e6:42e5,v=C=>{let R=innerWidth*innerHeight*C*C;return R>h?C*Math.sqrt(h/R):C},p={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:u?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},w=1/0;function b(){e.setDrawingBufferSize(innerWidth,innerHeight,v(m)),i()}function g(C){m=C,b()}let E,B=!1;function r(){clearTimeout(E),B=!1,E=setTimeout(()=>{B=innerWidth>0&&innerHeight>0},100)}function x(){return B?(B=!1,b(),!0):!1}function y(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{c=A(devicePixelRatio),m=Math.min(l(),w),r(),y()},{once:!0})}y();function I(C){let R=[];if(C.dpr!==void 0){if(C.dpr>=m)return null;let _=w;w=C.dpr,g(Math.min(m,w)),R.push(()=>{w=_,g(Math.min(l(),w))})}if(C.mirror){let _=s();if(!_)return null;let L=_.width;_.setSize(C.mirror,C.mirror),R.push(()=>_.setSize(L,L))}if(C.shadow){let _=a.shadow;a.shadow=Math.min(a.shadow||4096,C.shadow),R.push(()=>{a.shadow=_})}if(C.mirrorHalf){let _=a.mirrorHalf;a.mirrorHalf=!0,R.push(()=>{a.mirrorHalf=_})}if(C.shadowHold){let _=a.shadowHold;a.shadowHold=!0,R.push(()=>{a.shadowHold=_})}if(C.kuwHalf&&d.kuwHalf){let _=d.kuwHalf(!0);R.push(()=>d.kuwHalf(_))}if(C.samples!==void 0&&d.samples){let _=d.samples(C.samples);R.push(()=>d.samples(_))}if(C.bladeNear!==void 0&&d.bladeNear){let _=d.bladeNear(C.bladeNear);R.push(()=>d.bladeNear(_))}return p.applied.push(C),console.info("tier: "+JSON.stringify(C)+" (late frames)"),()=>{for(let _ of R)_();p.applied.splice(p.applied.lastIndexOf(C),1),console.info("tier: back from "+JSON.stringify(C))}}let S=2e3,Q=1e4;function T(C){return C.sort((R,_)=>R-_),C[Math.floor(C.length*.1)]}if(p.on&&typeof requestAnimationFrame=="function"){let C=[],R=0,_=performance.now(),L=F=>{let z=F-_;_=F,z>0&&z<200&&(C.push(z),R+=z),R>=S&&C.length>=30&&(p.period=Math.min(p.period,T(C)),C.length=0,R=0),!p.readyAt&&performance.now()-p.t0<6e4&&requestAnimationFrame(L)};requestAnimationFrame(F=>{_=F,requestAnimationFrame(L)})}function M(C,R,_=20){if(C>=200||(p.dts.push(C),p.span+=C,p.span<S||p.dts.length<30))return;let L=p.dts;p.dts=[],p.span=0,p.period=Math.min(p.period,T(L));let F=Math.max(1.5*p.period,_),z=0;for(let U of L)U>F&&z++;if(p.late=z/L.length,p.late>.2){if(p.calm=0,R-p.lastDown<4e3&&p.lastStepUp<p.lastDown)return;for(;p.step<p.ladder.length;){let U=p.step++,G=I(p.ladder[U]);if(G){p.undo.push({i:U,undo:G}),p.lastDown=R;break}}return}p.calm=p.late<.02?p.calm+S:0;let D=p.undo[p.undo.length-1];p.calm<Q||!D||(p.ups[D.i]||0)>=2||(p.undo.pop(),D.undo(),p.step=D.i,p.ups[D.i]=(p.ups[D.i]||0)+1,p.calm=0,p.lastStepUp=R)}return{memory:u,light:f,TIER:p,get dpr(){return m},fitDpr:v,applyDpr:g,tierApply:I,tierStep:M,wholeLadder:()=>{for(let C of p.ladder)I(C);p.step=p.ladder.length},requestResize:r,resizeForFrame:x,get resizePending(){return B}}}function Lm(e){let n=new Uint8Array(131072),o=30263;function a(c,l){let m=new Float32Array(c*l);for(let h=0;h<m.length;h++)o=Math.imul(o,1664525)+1013904223>>>0,m[h]=o/4294967296-.5;return(h,v)=>{let p=h*c/256,w=v*l/256,b=Math.floor(p),g=Math.floor(w),E=p-b,B=w-g,r=x=>m[x*c+b]*(1-E)+m[x*c+(b+1)%c]*E;return r(g)*(1-B)+r((g+1)%l)*B}}let s=a(256,256),i=a(108,132),f=a(36,95),d=a(21,18),u=c=>Math.min(255,Math.max(0,Math.round(127.5+255*c)));for(let c=0;c<256;c++)for(let l=0;l<256;l++){let m=2*(c*256+l),h=f(l,c);n[m]=u(.54*s(l,c)+.67*i(l,c)+.38*h),n[m+1]=u(1.08*d(l,c)+.46*h)}let A=new e.DataTexture(n,256,256,e.RGFormat);return A.wrapS=A.wrapT=e.RepeatWrapping,A.minFilter=A.magFilter=e.LinearFilter,A.needsUpdate=!0,A}function Fm({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new yr(2,2,{minFilter:Ut,magFilter:Ut,colorSpace:mo,samples:t});o.depthTexture=new Mi(2,2),o.depthTexture.type=Yf;let a=new Ta,s=new dA(-1,1,1,-1,0,1),i=new Ht({uniforms:{tPaper:{value:Lm(Je)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uFast:{value:0},uRes:{value:new Fe(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});a.add(new Ie(new Do(2,2),i));let f=n,d,u;function A(){let r=f?Ut:Wn,x={type:nn,minFilter:r,magFilter:r,depthBuffer:!1,generateMipmaps:!1};d?.dispose(),u?.dispose(),d=new yr(2,2,{...x,minFilter:Wn,magFilter:Wn}),u=new yr(2,2,x)}A();let c=new Ht({glslVersion:bl,uniforms:{tA:{value:null},uStep:{value:new Fe}},vertexShader:`varying vec2 vUv;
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
      }`}),l=new Ht({glslVersion:bl,uniforms:{tA:{value:null},uStep:{value:new Fe}},vertexShader:c.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),m=new Ta,h=new Ta;m.add(new Ie(new Do(2,2),c)),h.add(new Ie(new Do(2,2),l));let v=(()=>{let r=e.getContext();return!!(r.getExtension("EXT_color_buffer_float")||r.getExtension("EXT_color_buffer_half_float"))})();v||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function p(){let r=e.getPixelRatio(),x=Math.floor(innerWidth*r),y=Math.floor(innerHeight*r);o.setSize(x,y);let I=f?.5:1;d.setSize(Math.ceil(x*I),Math.ceil(y*I)),u.setSize(d.width,d.height),i.uniforms.tDepth.value=o.depthTexture,i.uniforms.uRes.value.set(x,y)}p();function w(r,x,y){i.uniforms.uNear.value=x.near,i.uniforms.uFar.value=x.far,e.setRenderTarget(o),e.render(r,x);let I=v&&!y.kuwLoop&&i.uniforms.uRadius.value===4&&i.uniforms.uMix.value>.001;if(I){let S=c.uniforms;S.tA.value=o.texture,S.uStep.value.set(1/o.width,0),e.setRenderTarget(d),e.render(m,s),l.uniforms.tA.value=d.texture,l.uniforms.uStep.value.set(0,1/d.height),e.setRenderTarget(u),e.render(h,s),i.uniforms.tBox.value=u.texture}i.uniforms.uFast.value=I?1:0,e.setRenderTarget(null),e.render(a,s)}async function b(r,x){let y=e.getRenderTarget();try{e.setRenderTarget(o);let I=e.compileAsync(r,x),S=v&&Promise.all([m,h].map(T=>e.compileAsync(T,s)));e.setRenderTarget(null);let Q=e.compileAsync(a,s);await Promise.all([I,S,Q])}finally{e.setRenderTarget(y)}}function g(r){o.samples!==r&&(o.samples=r,o.dispose())}function E(r){f!==!!r&&(f=!!r,A(),p())}return{material:i,resize:p,render:w,prepare:b,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:d.width,h:d.height,bpp:16}],setSamples:g,setKuwaharaHalf:E,get kuwaharaHalf(){return f},get samples(){return o.samples},get target(){return o}}}function Wc(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function Hm(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),a=Math.max(n.y-t.z,0,t.z-n.y-n.w),s=Math.hypot(o,a);return s<=8?1:1-Wc(8,32,s)*(1-Wc(.06,.16,(t.y-.02)/s))}function Nm(e,t,n,o){let a=e?.tex?.image,s=e?.uniforms?.uGroundBox?.value;if(!a?.data||!s||t.y>10||t.y<.5)return n;let{width:i,height:f,data:d}=a,u=(t.x-s.x)*i/s.z-1,A=(t.z-s.y)*f/s.w-1;if(!(u>=-.5&&A>=-.5&&u<i-1&&A<f-1))return n;let c=Math.max(0,u),l=Math.max(0,A),m=Math.floor(c),h=Math.floor(l),v=c-m,p=l-h,w=4*(m+h*i)+3,b=w+4*i,g=d[w]+(d[w+4]-d[w])*v,E=d[b]+(d[b+4]-d[b])*v,B=8-(g+(E-g)*p)*(16/255),r=Wc(2.9,6.3,B)*(1-Wc(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*r}var ii=class e extends Ie{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Ci;let o=this,a=n.color!==void 0?new ft(n.color):new ft(8355711),s=n.textureWidth||512,i=n.textureHeight||512,f=n.clipBias||0,d=n.shader||e.ReflectorShader,u=n.multisample!==void 0?n.multisample:4,A=new Si,c=new J,l=new J,m=new J,h=new tt,v=new J(0,0,-1),p=new vt,w=new J,b=new J,g=new vt,E=new tt,B=new tt,r=this.camera,x=new yr(s,i,{samples:u,type:nn}),y=new tt;this.projectionInverse=y,n.soft&&(x.texture.generateMipmaps=!0,x.texture.minFilter=bi,x.depthTexture=new Mi(s,i));let I=new Ht({name:d.name!==void 0?d.name:"unspecified",uniforms:uA.clone(d.uniforms),fragmentShader:d.fragmentShader,vertexShader:d.vertexShader});I.uniforms.tDiffuse.value=x.texture,I.uniforms.color.value=a,I.uniforms.textureMatrix.value=E,this.material=I,this.onBeforeRender=function(S,Q,T){if(o.holdAll&&!o.holdDirection||(l.setFromMatrixPosition(o.matrixWorld),m.setFromMatrixPosition(T.matrixWorld),h.extractRotation(o.matrixWorld),c.set(0,0,1),c.applyMatrix4(h),w.subVectors(l,m),w.dot(c)>0))return;if(w.reflect(c).negate(),w.add(l),h.extractRotation(T.matrixWorld),v.set(0,0,-1),v.applyMatrix4(h),v.add(m),b.subVectors(l,v),b.reflect(c).negate(),b.add(l),r.position.copy(w),o.holdAll){r.updateMatrixWorld(),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(B),E.multiply(r.matrixWorldInverse),E.multiply(o.matrixWorld);return}if(r.up.set(0,1,0),r.up.applyMatrix4(h),r.up.reflect(c),r.lookAt(b),r.far=T.far,r.updateMatrixWorld(),r.projectionMatrix.copy(T.projectionMatrix),r.projectionMatrix.elements[8]*=-1,o.margin>1){let L=r.projectionMatrix.elements,F=o.margin;L[0]/=F,L[5]/=F,L[8]/=F,L[9]/=F}{let L=r.projectionMatrix.elements,F=L[14]/(L[10]-1),z=6e4;L[10]=-(z+F)/(z-F),L[14]=-2*z*F/(z-F)}B.copy(r.projectionMatrix),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(r.projectionMatrix),E.multiply(r.matrixWorldInverse),E.multiply(o.matrixWorld),A.setFromNormalAndCoplanarPoint(c,l),A.applyMatrix4(r.matrixWorldInverse),p.set(A.normal.x,A.normal.y,A.normal.z,A.constant);let M=r.projectionMatrix;if(g.x=(Math.sign(p.x)+M.elements[8])/M.elements[0],g.y=(Math.sign(p.y)+M.elements[9])/M.elements[5],g.z=-1,g.w=(1+M.elements[10])/M.elements[14],p.multiplyScalar(2/p.dot(g)),M.elements[2]=p.x,M.elements[6]=p.y,M.elements[10]=p.z+1-f,M.elements[14]=p.w,o.holdTexture)return;y.copy(M).invert(),o.visible=!1;let k=S.getRenderTarget(),C=S.xr.enabled,R=S.shadowMap.autoUpdate;S.xr.enabled=!1,S.shadowMap.autoUpdate=!1,S.setRenderTarget(x),S.state.buffers.depth.setMask(!0),S.autoClear===!1&&S.clear(),S.render(Q,r),S.xr.enabled=C,S.shadowMap.autoUpdate=R,S.setRenderTarget(k);let _=T.viewport;_!==void 0&&S.state.viewport(_),o.visible=!0},this.getRenderTarget=function(){return x},this.dispose=function(){x.dispose(),o.material.dispose()}}};ii.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Pm(e){let t=null,n=!1,o=!1,a=!1,s=0,i=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(f){return f||(o=a=!1,s=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(a=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),a},begin(f){t||f<s||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(i,t),s=f+(a?75:240)))},end(){n&&(e.endQuery(i),n=!1)}}}function Gm(e,t,n,o,a=!1){return e&&n>=0&&n<(t?330:a?125:o?63:32)}function Um({renderer:e,camera:t,scene:n,memoryTier:o,time:a,shadow:s,boatWaterline:i,sun:f,dev:d=[],ground:u=null,mirror:{MIRROR:A,MIRROR_KEEP:c,LOD:l,knobs:m,applyBladeLod:h,skip:v=[],leaf:p=null,holdFrame:w=null,lods:b=null}}){let g=new ii(new Ri(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});g.margin=o?1.12:1;{let R=e.getContext();!R.getExtension("EXT_color_buffer_float")&&!R.getExtension("EXT_color_buffer_half_float")&&(g.getRenderTarget().texture.type=fo)}g.rotation.x=-Math.PI/2,g.position.set(14.5,.02,0);let E=g.material;E.uniforms.uTime=a,Object.assign(E.uniforms,{uShMatrix:s.matrix,uShMap:s.map,uShSize:s.size,uShOn:s.on,uShLite:s.lite}),E.uniforms.uBoatPointCount={value:0},E.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new J)},E.uniforms.uBoatCenter={value:new Fe},i.then(R=>{Cx(R).forEach((_,L)=>E.uniforms.uBoatPlanes.value[L].set(..._)),E.uniforms.uBoatCenter.value.set(...R.center),E.uniforms.uBoatPointCount.value=R.polygon.length}).catch(R=>console.error(R));let B=g.getRenderTarget(),r=Pm(e.getContext()),x=-1/0;Object.assign(E.uniforms,{tMirrorDepth:{value:B.depthTexture},uMirrorProjInv:{value:g.projectionInverse},uMirrorRad:{value:new Fe(1,1)},uMirrorSize:{value:new Fe(B.width,B.height)},uSoft:{value:new Fe(.008,1)}}),E.uniforms.uSun=f;let y=Array.from({length:6},()=>new vt(0,0,0,0));E.uniforms.uRip={value:y},E.uniforms.uGlitter={value:new vt(.1,.35,.1,.6)},Object.assign(E.uniforms,{uBoatAxis:wt.axis,uBoatHeave:wt.heave,uBoatRoll:wt.roll,uBoatPitch:wt.pitch}),E.uniforms.uCamF={value:new Fe(0,-1)},E.uniforms.uVfov={value:Qt.degToRad(t.fov)},E.uniforms.uCamPitch={value:0},u&&Object.assign(E.uniforms,u.uniforms,{uBedTile:Sn.bed}),o&&(E.defines=Object.assign(E.defines||{},{CHEAP_WATER:""}));for(let R of d)E.defines=Object.assign(E.defines||{},{["WDEV_"+R.toUpperCase()]:""});g.updateMatrixWorld(!0),E.uniforms.uSeaWorldInverse={value:g.matrixWorld.clone().invert()},E.polygonOffset=!1,u&&(E.blending=Of,E.blendSrcAlpha=qf,E.blendDstAlpha=Vf),E.vertexShader=`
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
`+ra+TA:""}
    ${C1}
    ${Ol}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${Vs}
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
    }`;{let R=g.onBeforeRender,_=new po,L=new tt,F=[];g.drawMirror=function(...D){if(m.noMirror)return;let U=m.mirrorHoldMode!=="texture";g.holdAll=S&&U,g.holdDirection=m.mirrorHoldMode==="direction",g.holdTexture=S&&!U;let G=()=>{R.apply(this,D);let N=g.camera.projectionMatrix.elements;E.uniforms.uMirrorRad.value.set(N[0]/2,N[5]/2),E.uniforms.uMirrorSize.value.set(B.width,B.height)};if(S){(!g.holdAll||g.holdDirection)&&G();return}Q.copy(t.matrixWorld),T.copy(t.projectionMatrix),x=performance.now(),b&&b.mirror(),A.value=1;let H=c.value;m.mirrorKeep===void 0&&(c.value=Nm(u,t.position,H,o));let P=m.mirrorKeep===void 0?Hm(u,t.position):0;h(t,c.value,l.value>=.5,m.lodRangeOff,!0,P),p&&p.mirror();for(let N of v)F.push(N.visible),N.visible=!1;try{G()}finally{A.value=0,c.value=H;for(let N=v.length-1;N>=0;N--)v[N].visible=F.pop();p&&p.main(),b&&b.main(),h(t,1,l.value>=.5,m.lodRangeOff)}};let z=n.onAfterShadows;n.onAfterShadows=function(D,U,G){z&&z.apply(this,arguments),!(G!==t||!g.visible)&&(L.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),_.setFromProjectionMatrix(L),(!g.frustumCulled||_.intersectsObject(g))&&g.drawMirror(D,U,G))},g.onBeforeRender=function(D,U,G){G===t&&r.begin(performance.now())},g.onAfterRender=function(D,U,G){G===t&&r.end()}}g.renderOrder=1,n.add(g);let I=new J,S=!1,Q=new tt,T=new tt,M=()=>m.mirrorHold!==void 0&&m.mirrorHold!==null?!!m.mirrorHold:(m.mirrorHalf!==void 0?m.mirrorHalf:o)&&!m.mirrorEveryFrame&&!!(w?w():(k++&1)===1),k=0;function C(R,_,L=!1,F=null){let z=F?Math.hypot(R.position.x-F.x,R.position.z-F.z):1/0,D=L?0:Qt.smoothstep(z,3.2,6.4);_.value=g.position.y=.02+D*(W1(E.uniforms.uTime.value)-.02),g.updateMatrixWorld(),E.uniforms.uSeaWorldInverse.value.copy(g.matrixWorld).invert(),R.updateWorldMatrix(!0,!1);let U=Q.equals(R.matrixWorld)&&T.equals(R.projectionMatrix),G=r.update(U),H=performance.now()-x;m.mirrorHold!=null||m.mirrorEveryFrame||m.mirrorHalf===!1?S=M()&&(m.mirrorHold!=null||U):S=Gm(U,G,H,o,M()),!(S&&m.mirrorHoldMode!=="texture")&&(R.getWorldDirection(I),g.material.uniforms.uCamPitch.value=Math.min(Math.max(-I.y,0),1),g.material.uniforms.uVfov.value=Qt.degToRad(R.fov),I.y=0,I.lengthSq()>1e-6&&(I.normalize(),g.material.uniforms.uCamF.value.set(I.x,I.z)))}return{mesh:g,updateCamera:C,ripples:y}}function Cx({polygon:e,center:t}){return e.map(([n,o],a)=>{let[s,i]=e[(a+1)%e.length],f=Math.hypot(s-n,i-o);if(!f)return[0,0,1];let d=(i-o)/f,u=(n-s)/f;return[d,u,d*(n-t[0])+u*(o-t[1])]})}var Wm=new Set(["_BROOT","_BMETA","_SROOT","_SMETA","_LEAF_PIVOT","_LEAF_AXIS","_LEAF_SEED"]),q0={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},en=(e,t)=>!!(e.attributes[t]||e.attributes[t+"q"]||e.userData.treeRows&&t in q0);function V0(e,t){let n=e.attributes[t];if(n)return n;let o=e.userData.treeRows;if(o&&t in q0){let f=q0[t],d=o.rows,u=o.ids,A=(c,l)=>d[u.getX(c)*20+f+l];return{count:u.count,getX:c=>A(c,0),getY:c=>A(c,1),getZ:c=>A(c,2)}}let a=e.attributes[t+"q"],s=e.userData.quantGpu&&e.userData.quantGpu[t];if(!a||!s)return null;let i=(f,d)=>s.c[d]+s.h[d]*a.getComponent(f,d);return{count:a.count,getX:f=>i(f,0),getY:f=>i(f,1),getZ:f=>i(f,2)}}var Oc=new Map;async function Om(e,t,n){let o=e.userData.treeTable,a=e.attributes._tree_id;if(!o||!a)return;let s=Oc.get(o);if(!s){let i=t.getObjectByName(o),f=i&&(i.geometry||i.children[0]?.geometry);if(!f){console.warn("tree table missing: "+o);return}let d=p=>{let w=p==="_BROOT"?"position":p.toLowerCase(),b=f.attributes[w]||f.attributes[w+"q"],g=f.userData.quant&&f.userData.quant[p==="_BROOT"?"POSITION":p]||f.userData.quantGpu&&f.userData.quantGpu[w],E=b.isInterleavedBufferAttribute?b.data.array:b.array,B=E instanceof Int16Array;return{count:b.count,n:b.itemSize,get:(r,x)=>B?g.c[x]+g.h[x]*b.getComponent(r,x):b.getComponent(r,x)}},u=["_BROOT","_BMETA","_SROOT","_SMETA","_LEAF_PIVOT","_LEAF_AXIS","_LEAF_SEED"].map(d),A=u[0].count,c=new Float32Array(A*20);for(let p=0;p<A;p++){n&&!(p%2048)&&await n();let w=p*20;for(let b of u)for(let g=0;g<b.n;g++)c[w++]=b.get(p,g)}let l=1024,m=Math.ceil(A*5/l),h=new Float32Array(l*m*4);h.set(c.subarray(0,Math.min(c.length,l*m*4)));let v=new Ko(h,l,m,To,Gr);v.magFilter=v.minFilter=Wn,v.needsUpdate=!0,s={rows:c,tex:v,n:A,uniforms:{uTreeTab:{value:v},uTreeTabW:{value:l}}},Oc.set(o,s),i.visible=!1,i.removeFromParent(),console.info(`tree table ${o}: ${A} records, ${l}x${m} float texels`)}e.userData.treeRows={rows:s.rows,ids:a}}function qm(e,t){let n=e.userData.treeRows&&Oc.get(e.userData.treeTable);if(!n||t.length!==n.n)return!1;let o=n.tex.image.data;for(let a=0;a<n.n;a++)n.rows[a*20+19]=t[a],a*20+19<o.length&&(o[a*20+19]=t[a]);return n.tex.needsUpdate=!0,!0}var Aa=e=>e.userData.treeRows?e.userData.treeRows.rows:null;function K0(e){if(e.userData.treeRows)return{__define:"TREE_TAB",...Oc.get(e.userData.treeTable).uniforms};let t=e.userData.quantGpu;if(!t)return null;let n={},o={_broot:"Broot",_bmeta:"Bmeta",_sroot:"Sroot",_smeta:"Smeta",_leaf_pivot:"LeafPivot",_leaf_axis:"LeafAxis",_leaf_seed:"LeafSeed"};for(let[a,s]of Object.entries(o)){let i=t[a];i&&(n["u"+s+"C"]={value:i.c.length===1?i.c[0]:new J(...i.c)},n["u"+s+"H"]={value:i.h.length===1?i.h[0]:new J(...i.h)})}return{__define:"TREE_Q",...n}}var qc=.008333333333333333,Y0=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function Vm(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function Ym(){return{remainder:0,trunk:Vm(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>Vm(.53+.3*Y0(t),.3+.12*Y0(t+9),.95+.35*Y0(t+3),2.2))}}function Km(e,t,n,o){let a=Math.hypot(...t),s=e.drag*a/(1+a*a/36),i=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let f=0;f<2;f++)e.a[f]=s*t[f]-i*e.d[f]-2*e.damping*e.w*e.v[f]-.24*(n?.[f]||0),e.v[f]+=e.a[f]*o,e.d[f]+=e.v[f]*o}function jm(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=qc;)Km(e.trunk,n,null,qc),e.branches.forEach((a,s)=>Km(a,o[s],e.trunk.a,qc)),e.remainder-=qc}var ci={centers:[[32.04795687668068,15.272394050647152,-2.9930031889886366],[34.04525666965455,13.5469589159488,-2.909783447090909],[30.50718275067227,12.511697835129787,-3.0572012755954545],[28.50988295769841,10.096088646552094,-3.140421017493182],[32.33328541853409,9.751001619612424,-2.9811146544318183],[31.534365501344546,7.737993962464345,-3.0144025511909094]],radii:[[1.4495844681818182,1.8945277778987915,2.2],[1.5729533590909088,1.3044289618319547,2.2],[3.1150644954545457,1.5218337888039473,2.9000000000000004],[2.251482259090909,1.925585610323362,2.9000000000000004],[2.8066422681818177,2.1740482697199246,2.9000000000000004],[.801897790909091,1.0870241348599623,1.2000000000000002]],right:[.999133,0,.04163],depth:[.04163,0,-.999133]};var Jm=`varying vec3 vSnag;
float snagHash(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453); }
float snagNoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(snagHash(i),snagHash(i+vec2(1.,0.)),f.x),mix(snagHash(i+vec2(0.,1.)),snagHash(i+vec2(1.,1.)),f.x),f.y); }
`,Xm=`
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
`;function $m({wind:e,collide:t,treeDrop:n,names:o,build:a}){let s=null,i={base:3,height:17,cx:24,cz:3,tmp:new Fe,bbox:null,dynamics:Ym(),uTrunk:{value:new Fe},uBranch:{value:Array.from({length:6},()=>new Fe)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Fe},uWidth:{value:12},init(w){this.bbox?this.bbox.union(w):this.bbox=w.clone(),w=this.bbox,this.base=w.min.y,this.height=w.max.y-w.min.y,this.cx=(w.min.x+w.max.x)/2,this.cz=(w.min.z+w.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(w.max.x-w.min.x,w.max.z-w.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(w){let b=e();b.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let g=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let E=Array.from({length:6},(B,r)=>{let x=r*2.39996323;return b.at(this.cx+Math.cos(x)*this.uWidth.value*.3,this.base+this.height*(.42+r*.095),this.cz+Math.sin(x)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});jm(this.dynamics,w,g,E),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((B,r)=>B.fromArray(this.dynamics.branches[r].d))}},f={centers:{value:ci.centers.map(w=>new J(w[0],w[1]+n,w[2]))},radii:{value:ci.radii.map(w=>new J(...w))},right:{value:new J(...ci.right)},depth:{value:new J(...ci.depth)}},d=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function u(w){if(w&&w.isCompressedTexture){w.userData.bled=!0;return}if(!w||!w.image||w.userData.bled)return;let b=performance.now(),g=w.image.width,E=w.image.height,B=document.createElement("canvas");B.width=g,B.height=E;let r=B.getContext("2d",{willReadFrequently:!0});r.drawImage(w.image,0,0);let x=r.getImageData(0,0,g,E),y=x.data,I=g*E,S=new Float32Array(I),Q=0,T=0,M=0,k=0;for(let F=0;F<I;F++){let z=y[F*4],D=y[F*4+1],U=y[F*4+2],G=(Math.max(z,D,U)-Math.min(z,D,U))/255,H=Math.min(Math.max((G-.05)/.07,0),1),P=H*H*(3-2*H);S[F]=P,P>.95&&(Q+=z,T+=D,M+=U,k++)}let C=Q/Math.max(k,1),R=T/Math.max(k,1),_=M/Math.max(k,1),L=228;for(let F=0;F<I;F++){let z=S[F],D=F*4;if(z<.5)y[D]=C,y[D+1]=R,y[D+2]=_;else if(z<1)for(let U=0;U<3;U++)y[D+U]=Math.min(255,Math.max(0,(y[D+U]-(1-z)*L)/z));y[D+3]=Math.round(z*255)}r.putImageData(x,0,0),w.image=B,w.needsUpdate=!0,w.userData.bled=!0,console.info(`leaf atlas: ${k} leaf texels of ${I}, backdrop -> (${C|0},${R|0},${_|0}), ${(performance.now()-b).toFixed(0)} ms`)}let A={mask:{value:null},box:{value:new vt(0,0,1,1)}};{let w=ia;A.box.value.set(w.x0,w.y0,1/(w.x1-w.x0),1/(w.y1-w.y0)),s=new Promise((b,g)=>new qn().load("./tree-crown-mask.png?v="+a,E=>{E.minFilter=Ut,E.magFilter=Ut,E.generateMipmaps=!1,E.wrapS=Un,E.wrapT=Un,E.colorSpace=vr,b(E)},void 0,g)).catch(b=>{console.warn("tree-crown-mask.png did not load; the crown keeps every leaf",b);let g=document.createElement("canvas");g.width=g.height=1;let E=g.getContext("2d");E.fillStyle="rgb(255,128,0)",E.fillRect(0,0,1,1);let B=new Qi(g);return B.colorSpace=vr,B})}let c=`uniform sampler2D uCrownMask; uniform vec4 uCrownBox; uniform float uLeafKeep; varying float vLightBias;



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
  `,l=`varying float vGirth; varying vec3 vSnag;
`,m=`
 vSnag = position-vec3(29.601,5.352,-3.012);
#ifdef TREE_TAB
 vGirth = treeRow(4).w > 0.0 ? treeRow(4).w : 1.0;   // (0: no sidecar - thick)
#else
 vGirth = 1.0;
#endif
`,h=`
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
    }`;async function p(w,b,g,E=null,B=null){let r=null,x=null;if(w.traverse(ne=>{if(!ne.isMesh)return;let ve=ne.material?.name||"";ve.includes(o.bark)&&en(ne.geometry,"_sroot")?r=ne:ve.includes(o.leaf)&&en(ne.geometry,"_leaf_pivot")&&(x=ne)}),!r||!x||!A.mask.value||!g)return null;let y=Aa(r.geometry),I=Aa(x.geometry);if(!y||!I)return null;let S=performance.now(),Q=A.mask.value.image,T=Q.width,M=Q.height,k=document.createElement("canvas");k.width=T,k.height=M;let C=k.getContext("2d",{willReadFrequently:!0});C.drawImage(Q,0,0);let R=C.getImageData(0,0,T,M).data,_=A.box.value,L=i.uCentre.value,F=ne=>Math.min(Math.max(ne,0),1),z=(ne,ve)=>{let Ae=F((ne-_.x)*_.z),Qe=F((ve-_.y)*_.w),K=Math.min(T-1,Math.floor(Ae*T)),fe=Math.min(M-1,Math.floor((1-Qe)*M));return R[(fe*T+K)*4]/255},D=(ne,ve)=>{let Ae=F((ne-_.x)*_.z)*T-.5,Qe=(1-F((ve-_.y)*_.w))*M-.5,K=Math.floor(Ae),fe=Math.floor(Qe),be=Ae-K,Te=Qe-fe,Re=(ot,Ue)=>R[(Math.min(M-1,Math.max(0,Ue))*T+Math.min(T-1,Math.max(0,ot)))*4]/255;return(Re(K,fe)*(1-be)+Re(K+1,fe)*be)*(1-Te)+(Re(K,fe+1)*(1-be)+Re(K+1,fe+1)*be)*Te},U=(ne,ve,Ae)=>{let Qe=F((Ae-ne)/(ve-ne));return Qe*Qe*(3-2*Qe)},G=ne=>ne+(ne-L.x)*.18,H=(ne,ve)=>{let Ae=ve-L.y,Qe=1-U(-2,.5,ne-L.x);return ve+(Ae*.18+Ae*.35*Qe)},P=.25,N=2,W=_.x-1,q=_.y-1,V=L.y-8,O=Math.ceil(18/P),Y=Math.ceil(20/P),te=Math.ceil(16/P),ee=new Uint8Array(O*Y*te),ae=new Uint8Array(ee.length),oe=x.geometry.attributes._tree_id,Z=new Uint32Array(g.n1);for(let ne=0;ne<oe.count;ne+=3)Z[oe.getX(ne)]++;let $=new Uint32Array(g.nu),me=0;for(let ne=0;ne<Z.length;ne++){if(B&&!(ne%2048)&&await B(),!Z[ne]||E&&E(ne))continue;let ve=ne*20,Ae=I[ve+18];if(Ae>b)continue;let Qe=I[ve+12],K=I[ve+13],fe=G(Qe);if(Ae>b*U(.1,.35,z(fe,K)))continue;let be=g.unitOf1[ne],Te=H(Qe,I[ve+14]);be===65535?me+=Z[ne]:$[be]+=Z[ne];let Re=Math.floor((fe-W)/P),ot=Math.floor((K-q)/P),Ue=Math.floor((Te-V)/P);if(Re>=0&&ot>=0&&Ue>=0&&Re<O&&ot<Y&&Ue<te){let et=(Ue*Y+ot)*O+Re;if(ae[et])continue;ae[et]=1}for(let et=-N;et<=N;et++)for(let de=-N;de<=N;de++)for(let Ne=-N;Ne<=N;Ne++){if(et*et+de*de+Ne*Ne>N*N+1)continue;let Pe=Re+et,nt=ot+de,Oe=Ue+Ne;Pe<0||nt<0||Oe<0||Pe>=O||nt>=Y||Oe>=te||(ee[(Oe*Y+nt)*O+Pe]|=et*et+de*de+Ne*Ne<2?3:1)}}let he=r.geometry.attributes.position,ue=r.geometry.attributes._tree_id,ge=he.count,le=new Float32Array(g.nu*3),Me=new Int16Array(g.nu).fill(-1);for(let ne=0;ne<ge;ne++){let ve=ue.getX(ne),Ae=g.unitOf0[ve];Ae===65535||g.girth[ve]<=Me[Ae]||(Me[Ae]=g.girth[ve],le[Ae*3]=he.getX(ne),le[Ae*3+1]=he.getY(ne),le[Ae*3+2]=he.getZ(ne))}let De=(ne,ve,Ae,Qe,K)=>{let fe=Math.abs(y[ne+6])>1;return Math.hypot(Ae-(fe?y[ne+6]:le[ve*3]),Qe-(fe?y[ne+7]:le[ve*3+1]),K-(fe?y[ne+8]:le[ve*3+2]))},ke=new Float32Array(ge),se=new Float32Array(g.nu),pe=new Uint32Array(g.nu),re=new Uint32Array(g.nu),ie=new Uint8Array(g.nu),Ce=new Uint8Array(g.nu),Se=_.y+4.5;for(let ne=0;ne<ge;ne++){B&&ne%8192===0&&await B();let ve=ue.getX(ne),Ae=g.unitOf0[ve];if(Ae===65535)continue;let Qe=ve*20,K=y[Qe+11]>=.5;pe[Ae]++,Ce[Ae]||(Ce[Ae]=1,K&&y[Qe+7]>Se&&D(y[Qe+6],y[Qe+7])<.4&&(ie[Ae]=1));let fe=he.getX(ne),be=he.getY(ne),Te=he.getZ(ne);if(be<Se)continue;let Re=G(fe),ot=H(fe,Te),Ue=Math.floor((Re-W)/P),et=Math.floor((be-q)/P),de=Math.floor((ot-V)/P),Ne=Ue>=0&&et>=0&&de>=0&&Ue<O&&et<Y&&de<te,Pe=Ne?ee[(de*Y+et)*O+Ue]:0,nt=!Pe,Oe=ke[ne]=De(Qe,Ae,fe,be,Te);if(Pe>1&&Oe>se[Ae]&&(se[Ae]=Oe),z(Re,be)<.45){re[Ae]++;continue}K&&nt&&re[Ae]++}let Be=new Float32Array(g.nu),ze=new Uint32Array(g.nu).fill(4294967295);for(let ne=0;ne<g.n0;ne++)g.unitOf0[ne]!==65535&&(ze[g.unitOf0[ne]]=ne*20);for(let ne=0;ne<g.nu;ne++){let ve=ze[ne],Ae=g.parent[ne]===65535?4294967295:ze[g.parent[ne]];ve!==4294967295&&Ae!==4294967295&&(Be[ne]=De(Ae,g.parent[ne],y[ve+6],y[ve+7],y[ve+8]))}return{total:pe,out:re,rootOut:ie,far:ke,leafy:se,on:Be,drawn:$,drawnNone:me,ms:Math.round(performance.now()-S)}}return{Tree:i,TREE_VOLUME:f,CROWN:A,LEAF_CUTOUT:d,LEAF_SHAPE_DECL:c,BARK_DECL:l,BARK_SHAPE:h,LEAF_SHAPE:v,bleedLeafAtlas:u,judgeTwigs:p,BARK_GIRTH:m,ready:()=>s.then(w=>{A.mask.value=w})}}var Wo={NONE:65535,ALL:1,CROSS:2,SECONDARY:4,THICK:8},Vc=["all","cross","off"],Zm="cross",Mx=1314017364,Qx=288;function ep(e){let t=new DataView(e);if(t.getUint32(0,!0)!==Mx)throw new Error("tree-prune.bin: not a prune file");let n=t.getUint32(8,!0),o=t.getUint32(12,!0),a=t.getUint32(16,!0),s=[0,1,2].map(m=>t.getFloat32(20+4*m,!0)),i=[0,1].map(m=>Array.from({length:8},(h,v)=>{let p=32+m*128+v*16;return[t.getUint32(p,!0),t.getFloat32(p+4,!0),t.getFloat32(p+8,!0),t.getFloat32(p+12,!0)]})),f=Qx,d=m=>{let h=new Uint16Array(e,f,m);return f+=2*m,h},u=d(n),A=d(o),c=d(a),l=new Uint8Array(e,f,a);return f+=a,{n0:n,n1:o,nu:a,flat:s,samples:i,unitOf0:u,unitOf1:A,parent:c,flags:l,girth:new Uint8Array(e,f,n)}}function tp(e,t,n){return!e||!t||!n||t.length!==e.n0*20||n.length!==e.n1*20?!1:[t,n].every((o,a)=>e.samples[a].every(([s,i,f,d])=>Math.abs(o[s*20+6]-i)<.002&&Math.abs(o[s*20+7]-f)<.002&&Math.abs(o[s*20+8]-d)<.002))}function Rx(e,t,n,o=.5,a=5){let s=t==="all"?Wo.ALL:t==="cross"?Wo.CROSS:0,i=new Uint8Array(e.nu),f=u=>!!n&&(n.rootOut[u]||n.total[u]>0&&n.out[u]>o*n.total[u])&&(!n.drawn||n.drawn[u]<=a);for(let u=0;u<e.nu;u++)e.flags[u]&Wo.SECONDARY||(i[u]=e.flags[u]&s||f(u)?1:0);let d=new Uint8Array(e.nu);for(let u=0;u<e.nu;u++)!(e.flags[u]&Wo.SECONDARY)&&!i[u]&&e.parent[u]!==Wo.NONE&&(d[e.parent[u]]=1);for(let u=0;u<e.nu;u++)e.flags[u]&Wo.SECONDARY&&(i[u]=f(u)&&!d[u]?1:0);return i}function kx(e,t,n,o=.3,a=25){if(!t?.far)return n;for(let s=0;s<e.nu;s++){let i=e.parent[s];!n[s]&&i!==Wo.NONE&&t.drawn[s]<=a&&t.on[s]>t.leafy[i]+o&&(n[s]=1)}return n}function Tx(e,t,n,o){if(!t?.far)return null;let{far:a,on:s}=t,i=Float32Array.from(t.leafy),f=new Uint8Array(a.length);for(let d=0;d<e.nu;d++){let u=e.parent[d];!n[d]&&u!==Wo.NONE&&t.leafy[d]>0&&s[d]>i[u]&&(i[u]=s[d])}for(let d=0;d<f.length;d++){let u=e.unitOf0[o[d]];u!==Wo.NONE&&a[d]>i[u]+.05&&(f[d]=1)}return f}function j0(e,t,n,o,a=null){let s=e,i=new s.constructor(s.length),f=0,d=A=>{let c=n[t[A]];return c!==Wo.NONE&&o[c]===1},u=A=>a!==null&&a[s[A]]+a[s[A+1]]+a[s[A+2]]>0;for(let A=0;A<s.length;A+=3)!d(s[A])&&!d(s[A+1])&&!d(s[A+2])&&!u(A)&&(i[f++]=s[A],i[f++]=s[A+1],i[f++]=s[A+2]);return i.slice(0,f)}function op({data:e,bark:t,leaf:n,leafLod:o,leafRows:a,judge:s=()=>null,keepFull:i=!1}){let f=E=>{if(!E.isInterleavedBufferAttribute)return E.array;let B=new E.data.array.constructor(E.count);for(let r=0;r<E.count;r++)B[r]=E.getX(r);return B},d=f(t.geometry.attributes._tree_id),u=n?f(n.geometry.attributes._tree_id):null,A=t.userData.lod,c=t.geometry.index.constructor,l={near:(A?A.near:t.geometry.index).array,far:A&&A.far?A.far.array:null,leaf:n?n.geometry.index.array:null},m={bark:l.near.length/3,barkFar:l.far?l.far.length/3:0,leaf:l.leaf?l.leaf.length/3:0},h=null,v={},p=new Map,w=E=>p.has(E)?p.get(E):p.set(E,s(E)).get(E),b=E=>a[u[E]*20+18];if(i)for(let E of Vc)w(E);function g(E){if(E===h||!l)return v;let B=performance.now();h=E;let r=w(E),x=kx(e,r,Rx(e,E,r)),y=E==="all"?Wo.ALL:E==="cross"?Wo.CROSS:0,I=Tx(e,r,x,d),S=new c(j0(l.near,d,e.unitOf0,x,I),1),Q=t.userData.lod;Q?(Q.near=S,l.far&&(Q.far=new c(j0(l.far,d,e.unitOf0,x,I),1)),t.geometry.setIndex(Q.on==="far"&&Q.far?Q.far:Q.near)):t.geometry.setIndex(S);let T=0;n&&(n.geometry.setIndex(new n.geometry.index.constructor(j0(l.leaf,u,e.unitOf1,x),1)),T=n.geometry.index.count/3,o&&o.attach(n,b,!0));let M=p.get("off")||r,k=M?M.drawnNone:0,C=k;if(M)for(let z=0;z<e.nu;z++)k+=M.drawn[z],x[z]||(C+=M.drawn[z]);let R=0,_=0,L=0,F=0;for(let z=0;z<e.nu;z++){if(e.flags[z]&Wo.SECONDARY){F+=x[z];continue}R++,_+=x[z],x[z]&&!(e.flags[z]&y)&&L++}return Object.assign(v,{mode:E,shoots:R,shootsDropped:_,judged:L,secondariesDropped:F,bark:[m.bark,S.count/3],barkFar:Q&&l.far?[m.barkFar,Q.far.count/3]:null,leaf:n?[m.leaf,T]:null,leavesDrawn:M?+(C/Math.max(k,1)).toFixed(3):null,ms:Math.round(performance.now()-B),judgeMs:r?r.ms:0}),i||(l=null),v}return{apply:g,get mode(){return h},out:v,stats:E=>p.get(E)||null}}var Kc=8;function np({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let a=Array.from({length:Kc},()=>new vt(0,0,-1e4,0)),s={uPart:{value:a},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new vt(1,1,-1,-1)}},i=-1e9,f=NaN,d=NaN,u=()=>{for(let c of a)c.set(0,0,-1e4,0);i=-1e9};function A(c,l){if(s.uPartNow.value=l,Math.hypot(c.x-f,c.z-d)>2.5&&u(),f=c.x,d=c.z,c.y-e(c.x,c.z)>2.6)a[0].w=0;else{if(l-i>t&&a[0].w>0&&Math.hypot(c.x-a[1].x,c.z-a[1].y)>.05){for(let h=Kc-1;h>1;h--)a[h].copy(a[h-1]);a[1].set(c.x,c.z,l,1),i=l}a[0].set(c.x,c.z,l,1)}let m=s.uPartBox.value;m.set(1e9,1e9,-1e9,-1e9);for(let h of a)h.w>0&&l-h.z<o&&(m.x=Math.min(m.x,h.x-n),m.y=Math.min(m.y,h.y-n),m.z=Math.max(m.z,h.x+n),m.w=Math.max(m.w,h.y+n))}return{uniforms:s,update:A,clear:u,on:s.uPartOn}}var rp=(e=.7,t=1.5)=>`
uniform vec4 uPart[${Kc}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${Kc-1}; i++) {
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
`;function ap({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:a,knobs:s}){let i=new Wt,f={base:new J(-.84,-.242,-.485).normalize(),light:null,t:.5};{let l=new IA("#ffedd2",.55);l.castShadow=!0,l.shadow.mapSize.set(4096,4096);let m=l.shadow.camera;m.left=-Ho.half,m.right=Ho.half,m.top=Ho.half,m.bottom=-Ho.half,m.near=Ho.near,m.far=Ho.far,l.shadow.bias=-8e-5,l.shadow.normalBias=.055;let h=new ka;h.position.set(8,2,0),i.add(h),l.target=h,i.add(l),i.add(new BA("#f4f2e8","#aeb492",.45)),f.light=l,d(.5)}function d(l){f.t=l;let m=(l-.5)*Math.PI*.85,h=f.base.clone().applyAxisAngle(new J(0,1,0),m);t.value.copy(h).negate(),f.light.position.copy(h.multiplyScalar(-420)).add(f.light.target.position)}function u(l){n.value=l?1:0,o.value=l?1:0,l?e.add(i):e.remove(i)}function A(){if(!f.light)return;let l=s.shadow||4096;if(l!==f.light.shadow.mapSize.x){f.light.shadow.mapSize.set(l,l),f.light.shadow.map&&(f.light.shadow.map.dispose(),f.light.shadow.map=null);let m=4096/l;f.light.shadow.bias=-8e-5*m,f.light.shadow.normalBias=.055*m}}function c(){f.light&&(f.light.shadow.map&&(a.map.value=f.light.shadow.map.texture,a.matrix.value.copy(f.light.shadow.matrix),a.size.value.copy(f.light.shadow.mapSize)),a.on.value=i.parent===e&&f.light.shadow.map?1:0)}return{SUN:f,sunRig:i,placeSun:d,setLiveLight:u,updateShadowMapSize:A,updateShadowUniforms:c}}var Yc=e=>e.userData.castIndex||e.geometry.index;function sp({renderer:e,light:t,knobs:n}){let o=e.shadowMap,a=o.render,s=e.getContext(),i=new Wt,f=new WeakSet,d=new WeakMap,u=[],A=[],c=[],l=[],m=[],h=[],v=null,p=!0,w=[],b=new Ot,g=new J,E=new tt,B=new J,r=!0,x=null,y=2,I=.1,S=3;function Q(P,N,W,q,V=!1){let O=P.geometry;if(!O||P.isInstancedMesh||P.isBatchedMesh||P.isSkinnedMesh||P.morphTargetInfluences||(!O.boundingSphere&&O.attributes.position?.array&&O.computeBoundingSphere(),!O.boundingSphere||!isFinite(O.boundingSphere.radius)||!N.camera.isOrthographicCamera))return null;b.copy(O.boundingSphere).applyMatrix4(P.matrixWorld);let Y=N.camera,te=W*Y.zoom/(Y.right-Y.left),ee=q*Y.zoom/(Y.top-Y.bottom),ae=O.attributes._flower_root&&O.attributes.flowerWind?.normalized,oe=ae||V&&!P.customDepthMaterial?.52:y+I*b.radius,Z,$;if((ae||V)&&O.boundingBox&&!O.boundingBox.isEmpty()){E.multiplyMatrices(N.matrix,P.matrixWorld);let le=E.elements;O.boundingBox.getCenter(g).applyMatrix4(E),O.boundingBox.getSize(B).multiplyScalar(.5),Z=(Math.abs(le[0])*B.x+Math.abs(le[4])*B.y+Math.abs(le[8])*B.z)*W+oe*te,$=(Math.abs(le[1])*B.x+Math.abs(le[5])*B.y+Math.abs(le[9])*B.z)*q+oe*ee}else g.copy(b.center).applyMatrix4(N.matrix),Z=(b.radius+oe)*te,$=(b.radius+oe)*ee;let me=Math.max(0,Math.floor(g.x*W-Z)-S),he=Math.min(W,Math.ceil(g.x*W+Z)+S),ue=Math.max(0,Math.floor(g.y*q-$)-S),ge=Math.min(q,Math.ceil(g.y*q+$)+S);return isFinite(me+ue+he+ge)?he>me&&ge>ue?[me,ue,he,ge]:[0,0,0,0]:null}let T=P=>(P[2]-P[0])*(P[3]-P[1]);function M(P,N){P[0]=Math.min(P[0],N[0]),P[1]=Math.min(P[1],N[1]),P[2]=Math.max(P[2],N[2]),P[3]=Math.max(P[3],N[3])}function k(P,N){if(!w.length)return 0;if(w.length===1)return T(w[0])/(P*N);let W=w[0].slice(),q=0;for(let V of w)M(W,V),q+=T(V);return w.length>1&&T(W)<=q&&(w.length=1,w[0]=W,q=T(W)),q/(P*N)}let C={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},R=()=>{},_=P=>!!(P.userData.shadowDynamic||P.customDepthMaterial&&!P.userData.shadowStatic||P.isSkinnedMesh||P.morphTargetInfluences||f.has(P));function L(P){u.length=A.length=l.length=m.length=0;let N=t.shadow;m.push(N.mapSize.x,N.mapSize.y);for(let W of N.matrix.elements)m.push(W);P.traverseVisible(W=>{if(!W.castShadow||!(W.isMesh||W.isLine||W.isPoints))return;let q=d.get(W);if(q&&!f.has(W)&&!W.matrixWorld.equals(q.matrix)&&f.add(W),_(W)){l.push(W);return}u.push(W);let V=W.geometry,O=Array.isArray(W.material)?W.material:[W.material];q&&q.index!==Yc(W)&&A.push(W),m.push(W,V,V.drawRange.start,V.drawRange.count,W.frustumCulled,W.customDepthMaterial);for(let Y of O)m.push(Y,Y.visible,Y.side,Y.shadowSide,Y.alphaTest,Y.map,Y.alphaMap)}),C.staticCasters=u.length,C.dynamicCasters=l.length}let F=P=>P.isMesh&&!P.isInstancedMesh&&!P.isBatchedMesh&&!Array.isArray(P.material)&&!P.material.displacementMap&&(!P.customDepthMaterial||P.customDepthMaterial.userData.warped);function z(P,N,W){let q=null;for(let V of A){let O=V.userData.lod,Y=d.get(V).index,te=Yc(V);if(!F(V)||!O||!O.far||!(Y===O.far&&te===O.near||Y===O.near&&te===O.far))return null;let ee=Q(V,P,N,W,!0);if(!ee||!T(ee))return null;q?M(q,ee):q=ee}return q&&T(q)<.5*N*W?q:null}let D=()=>{if(m.length!==h.length)return!0;for(let P=0;P<m.length;P++)if(m[P]!==h[P])return!0;return!1},U=(P,N)=>{let W=new yr(P,N,{minFilter:Wn,magFilter:Wn});return W.texture.name="sun.shadowCache",W},G=(P,N)=>{let W=e.info.render,q=W.triangles,V=W.calls;P(),N.tris=W.triangles-q,N.calls=W.calls-V};return o.render=function(P,N,W){let q=n.shadowCache===!1||this.type===Gf;if(q&&v&&(v.dispose(),v=null,h.length=0),q||!this.enabled||!this.autoUpdate&&!this.needsUpdate||P.length!==1||P[0]!==t)return a.call(this,P,N,W);let V=t.shadow,O=V.mapSize.x,Y=V.mapSize.y,te=e.getRenderTarget(),ee=e.getActiveCubeFace(),ae=e.getActiveMipmapLevel();if(V.map||(V.map=U(O,Y),V.map.texture.name=t.name+".shadowMap",V.camera.updateProjectionMatrix()),V.updateMatrices(t),(!v||v.width!==O||v.height!==Y)&&(v&&v.dispose(),v=U(O,Y),p=!0,C.reason="size"),L(N),D()&&(p=!0,C.reason=C.reason||"casters"),p||A.length){let ue=p||n.shadowPartial===!1?null:z(V,O,Y);if(ue){let[le,Me,De,ke]=ue;v.scissor.set(le,Me,De-le,ke-Me),v.scissorTest=!0;for(let se of u){let pe=F(se)&&Q(se,V,O,Y,!0);pe&&(pe[0]>=De||pe[1]>=ke||pe[2]<=le||pe[3]<=Me)&&c.push(se)}}let ge=V.map;V.map=v;for(let le of l)le.castShadow=!1;for(let le of c)le.castShadow=!1;try{this.needsUpdate=!0,G(()=>a.call(this,P,N,W),C.build)}finally{for(let le of l)le.castShadow=!0;for(let le of c)le.castShadow=!0;c.length=0,V.map=ge,v.scissorTest=!1}for(let le of u){let Me=d.get(le);Me?(Me.matrix.copy(le.matrixWorld),Me.index=Yc(le)):d.set(le,{matrix:le.matrixWorld.clone(),index:Yc(le)})}h.length=0;for(let le of m)h.push(le);p=!1,C.builds++,C.builtAt=performance.now(),C.lastReason=C.reason||"indices",C.reason="",ue?w.push(ue):r=!0}let oe=r||n.shadowPartial===!1||V.map!==x?1:k(O,Y),Z=oe>.5;x=V.map,C.copied=Z?1:oe,e.setRenderTarget(V.map);let $=e.properties,me=e.state;if(me.setScissorTest(!1),me.bindFramebuffer(s.READ_FRAMEBUFFER,$.get(v).__webglFramebuffer),me.bindFramebuffer(s.DRAW_FRAMEBUFFER,$.get(V.map).__webglFramebuffer),Z)s.blitFramebuffer(0,0,O,Y,0,0,O,Y,s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT,s.NEAREST);else for(let ue of w)s.blitFramebuffer(ue[0],ue[1],ue[2],ue[3],ue[0],ue[1],ue[2],ue[3],s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT,s.NEAREST);me.bindFramebuffer(s.READ_FRAMEBUFFER,null),me.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),w.length=0,r=!1;for(let ue of l){let ge=Q(ue,V,O,Y);if(!ge){r=!0;break}T(ge)&&w.push(ge)}i.children=l;let he=e.clear;e.clear=R;try{this.needsUpdate=!0,G(()=>a.call(this,P,i,W),C.frame)}finally{e.clear=he,i.children=[]}e.setRenderTarget(te,ee,ae),this.needsUpdate=!1},{stats:C,invalidate:(P="invalidate")=>{p=!0,C.reason=P},get cache(){return v}}}function ip(e,t,n){if(!n.bbox||t.x<=0||!e.isPerspectiveCamera)return!1;let o=e.projectionMatrix.elements;if(!(o[0]>0&&o[5]>0)||o[1]||o[4])return!1;e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements,s=a[0]/o[0],i=a[4]/o[5];if(!(-a[8]+s*o[8]+i*o[9]>Math.abs(s)+Math.abs(i)))return!1;let d=0;for(let A of n.uBranch.value)d=Math.max(d,A.length());let u=5+2*n.uTrunk.value.length()+4*d;return a[12]>n.bbox.max.x+u}var cp={type:"change"},J0={type:"start"},lp={type:"end"},jc=new Ii,fp=new Si,Dx=Math.cos(70*Qt.DEG2RAD),Jc=class extends iA{constructor(t,n){super(),this.object=t,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new J,this.cursor=new J,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Nr.ROTATE,MIDDLE:Nr.DOLLY,RIGHT:Nr.PAN},this.touches={ONE:Pr.ROTATE,TWO:Pr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return f.phi},this.getAzimuthalAngle=function(){return f.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(K){K.addEventListener("keydown",re),this._domElementKeyEvents=K},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",re),this._domElementKeyEvents=null},this.saveState=function(){o.target0.copy(o.target),o.position0.copy(o.object.position),o.zoom0=o.object.zoom},this.reset=function(){o.target.copy(o.target0),o.object.position.copy(o.position0),o.object.zoom=o.zoom0,o.object.updateProjectionMatrix(),o.dispatchEvent(cp),o.update(),s=a.NONE},this.update=(function(){let K=new J,fe=new eo().setFromUnitVectors(t.up,new J(0,1,0)),be=fe.clone().invert(),Te=new J,Re=new eo,ot=new J,Ue=2*Math.PI;return function(de=null){let Ne=o.object.position;K.copy(Ne).sub(o.target),K.applyQuaternion(fe),f.setFromVector3(K),o.autoRotate&&s===a.NONE&&T(S(de)),o.enableDamping?(f.theta+=d.theta*o.dampingFactor,f.phi+=d.phi*o.dampingFactor):(f.theta+=d.theta,f.phi+=d.phi);let Pe=o.minAzimuthAngle,nt=o.maxAzimuthAngle;isFinite(Pe)&&isFinite(nt)&&(Pe<-Math.PI?Pe+=Ue:Pe>Math.PI&&(Pe-=Ue),nt<-Math.PI?nt+=Ue:nt>Math.PI&&(nt-=Ue),Pe<=nt?f.theta=Math.max(Pe,Math.min(nt,f.theta)):f.theta=f.theta>(Pe+nt)/2?Math.max(Pe,f.theta):Math.min(nt,f.theta)),f.phi=Math.max(o.minPolarAngle,Math.min(o.maxPolarAngle,f.phi)),f.makeSafe(),o.enableDamping===!0?o.target.addScaledVector(A,o.dampingFactor):o.target.add(A),o.target.sub(o.cursor),o.target.clampLength(o.minTargetRadius,o.maxTargetRadius),o.target.add(o.cursor);let Oe=!1;if(o.zoomToCursor&&r||o.object.isOrthographicCamera)f.radius=z(f.radius);else{let mt=f.radius;f.radius=z(f.radius*u),Oe=mt!=f.radius}if(K.setFromSpherical(f),K.applyQuaternion(be),Ne.copy(o.target).add(K),o.object.lookAt(o.target),o.enableDamping===!0?(d.theta*=1-o.dampingFactor,d.phi*=1-o.dampingFactor,A.multiplyScalar(1-o.dampingFactor)):(d.set(0,0,0),A.set(0,0,0)),o.zoomToCursor&&r){let mt=null;if(o.object.isPerspectiveCamera){let dt=K.length();mt=z(dt*u);let Pt=dt-mt;o.object.position.addScaledVector(E,Pt),o.object.updateMatrixWorld(),Oe=!!Pt}else if(o.object.isOrthographicCamera){let dt=new J(B.x,B.y,0);dt.unproject(o.object);let Pt=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),o.object.updateProjectionMatrix(),Oe=Pt!==o.object.zoom;let At=new J(B.x,B.y,0);At.unproject(o.object),o.object.position.sub(At).add(dt),o.object.updateMatrixWorld(),mt=K.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),o.zoomToCursor=!1;mt!==null&&(this.screenSpacePanning?o.target.set(0,0,-1).transformDirection(o.object.matrix).multiplyScalar(mt).add(o.object.position):(jc.origin.copy(o.object.position),jc.direction.set(0,0,-1).transformDirection(o.object.matrix),Math.abs(o.object.up.dot(jc.direction))<Dx?t.lookAt(o.target):(fp.setFromNormalAndCoplanarPoint(o.object.up,o.target),jc.intersectPlane(fp,o.target))))}else if(o.object.isOrthographicCamera){let mt=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),mt!==o.object.zoom&&(o.object.updateProjectionMatrix(),Oe=!0)}return u=1,r=!1,Oe||Te.distanceToSquared(o.object.position)>i||8*(1-Re.dot(o.object.quaternion))>i||ot.distanceToSquared(o.target)>i?(o.dispatchEvent(cp),Te.copy(o.object.position),Re.copy(o.object.quaternion),ot.copy(o.target),!0):!1}})(),this.dispose=function(){o.domElement.removeEventListener("contextmenu",Se),o.domElement.removeEventListener("pointerdown",he),o.domElement.removeEventListener("pointercancel",ge),o.domElement.removeEventListener("wheel",De),o.domElement.removeEventListener("pointermove",ue),o.domElement.removeEventListener("pointerup",ge),o.domElement.getRootNode().removeEventListener("keydown",se,{capture:!0}),o._domElementKeyEvents!==null&&(o._domElementKeyEvents.removeEventListener("keydown",re),o._domElementKeyEvents=null)};let o=this,a={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},s=a.NONE,i=1e-6,f=new Sl,d=new Sl,u=1,A=new J,c=new Fe,l=new Fe,m=new Fe,h=new Fe,v=new Fe,p=new Fe,w=new Fe,b=new Fe,g=new Fe,E=new J,B=new Fe,r=!1,x=[],y={},I=!1;function S(K){return K!==null?2*Math.PI/60*o.autoRotateSpeed*K:2*Math.PI/60/60*o.autoRotateSpeed}function Q(K){let fe=Math.abs(K*.01);return Math.pow(.95,o.zoomSpeed*fe)}function T(K){d.theta-=K}function M(K){d.phi-=K}let k=(function(){let K=new J;return function(be,Te){K.setFromMatrixColumn(Te,0),K.multiplyScalar(-be),A.add(K)}})(),C=(function(){let K=new J;return function(be,Te){o.screenSpacePanning===!0?K.setFromMatrixColumn(Te,1):(K.setFromMatrixColumn(Te,0),K.crossVectors(o.object.up,K)),K.multiplyScalar(be),A.add(K)}})(),R=(function(){let K=new J;return function(be,Te){let Re=o.domElement;if(o.object.isPerspectiveCamera){let ot=o.object.position;K.copy(ot).sub(o.target);let Ue=K.length();Ue*=Math.tan(o.object.fov/2*Math.PI/180),k(2*be*Ue/Re.clientHeight,o.object.matrix),C(2*Te*Ue/Re.clientHeight,o.object.matrix)}else o.object.isOrthographicCamera?(k(be*(o.object.right-o.object.left)/o.object.zoom/Re.clientWidth,o.object.matrix),C(Te*(o.object.top-o.object.bottom)/o.object.zoom/Re.clientHeight,o.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),o.enablePan=!1)}})();function _(K){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u/=K:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function L(K){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u*=K:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function F(K,fe){if(!o.zoomToCursor)return;r=!0;let be=o.domElement.getBoundingClientRect(),Te=K-be.left,Re=fe-be.top,ot=be.width,Ue=be.height;B.x=Te/ot*2-1,B.y=-(Re/Ue)*2+1,E.set(B.x,B.y,1).unproject(o.object).sub(o.object.position).normalize()}function z(K){return Math.max(o.minDistance,Math.min(o.maxDistance,K))}function D(K){c.set(K.clientX,K.clientY)}function U(K){F(K.clientX,K.clientX),w.set(K.clientX,K.clientY)}function G(K){h.set(K.clientX,K.clientY)}function H(K){l.set(K.clientX,K.clientY),m.subVectors(l,c).multiplyScalar(o.rotateSpeed);let fe=o.domElement;T(2*Math.PI*m.x/fe.clientHeight),M(2*Math.PI*m.y/fe.clientHeight),c.copy(l),o.update()}function P(K){b.set(K.clientX,K.clientY),g.subVectors(b,w),g.y>0?_(Q(g.y)):g.y<0&&L(Q(g.y)),w.copy(b),o.update()}function N(K){v.set(K.clientX,K.clientY),p.subVectors(v,h).multiplyScalar(o.panSpeed),R(p.x,p.y),h.copy(v),o.update()}function W(K){F(K.clientX,K.clientY),K.deltaY<0?L(Q(K.deltaY)):K.deltaY>0&&_(Q(K.deltaY)),o.update()}function q(K){let fe=!1;switch(K.code){case o.keys.UP:K.ctrlKey||K.metaKey||K.shiftKey?M(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):R(0,o.keyPanSpeed),fe=!0;break;case o.keys.BOTTOM:K.ctrlKey||K.metaKey||K.shiftKey?M(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):R(0,-o.keyPanSpeed),fe=!0;break;case o.keys.LEFT:K.ctrlKey||K.metaKey||K.shiftKey?T(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):R(o.keyPanSpeed,0),fe=!0;break;case o.keys.RIGHT:K.ctrlKey||K.metaKey||K.shiftKey?T(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):R(-o.keyPanSpeed,0),fe=!0;break}fe&&(K.preventDefault(),o.update())}function V(K){if(x.length===1)c.set(K.pageX,K.pageY);else{let fe=Ae(K),be=.5*(K.pageX+fe.x),Te=.5*(K.pageY+fe.y);c.set(be,Te)}}function O(K){if(x.length===1)h.set(K.pageX,K.pageY);else{let fe=Ae(K),be=.5*(K.pageX+fe.x),Te=.5*(K.pageY+fe.y);h.set(be,Te)}}function Y(K){let fe=Ae(K),be=K.pageX-fe.x,Te=K.pageY-fe.y,Re=Math.sqrt(be*be+Te*Te);w.set(0,Re)}function te(K){o.enableZoom&&Y(K),o.enablePan&&O(K)}function ee(K){o.enableZoom&&Y(K),o.enableRotate&&V(K)}function ae(K){if(x.length==1)l.set(K.pageX,K.pageY);else{let be=Ae(K),Te=.5*(K.pageX+be.x),Re=.5*(K.pageY+be.y);l.set(Te,Re)}m.subVectors(l,c).multiplyScalar(o.rotateSpeed);let fe=o.domElement;T(2*Math.PI*m.x/fe.clientHeight),M(2*Math.PI*m.y/fe.clientHeight),c.copy(l)}function oe(K){if(x.length===1)v.set(K.pageX,K.pageY);else{let fe=Ae(K),be=.5*(K.pageX+fe.x),Te=.5*(K.pageY+fe.y);v.set(be,Te)}p.subVectors(v,h).multiplyScalar(o.panSpeed),R(p.x,p.y),h.copy(v)}function Z(K){let fe=Ae(K),be=K.pageX-fe.x,Te=K.pageY-fe.y,Re=Math.sqrt(be*be+Te*Te);b.set(0,Re),g.set(0,Math.pow(b.y/w.y,o.zoomSpeed)),_(g.y),w.copy(b);let ot=(K.pageX+fe.x)*.5,Ue=(K.pageY+fe.y)*.5;F(ot,Ue)}function $(K){o.enableZoom&&Z(K),o.enablePan&&oe(K)}function me(K){o.enableZoom&&Z(K),o.enableRotate&&ae(K)}function he(K){o.enabled!==!1&&(x.length===0&&(o.domElement.setPointerCapture(K.pointerId),o.domElement.addEventListener("pointermove",ue),o.domElement.addEventListener("pointerup",ge)),!ne(K)&&(Be(K),K.pointerType==="touch"?ie(K):le(K)))}function ue(K){o.enabled!==!1&&(K.pointerType==="touch"?Ce(K):Me(K))}function ge(K){switch(ze(K),x.length){case 0:o.domElement.releasePointerCapture(K.pointerId),o.domElement.removeEventListener("pointermove",ue),o.domElement.removeEventListener("pointerup",ge),o.dispatchEvent(lp),s=a.NONE;break;case 1:let fe=x[0],be=y[fe];ie({pointerId:fe,pageX:be.x,pageY:be.y});break}}function le(K){let fe;switch(K.button){case 0:fe=o.mouseButtons.LEFT;break;case 1:fe=o.mouseButtons.MIDDLE;break;case 2:fe=o.mouseButtons.RIGHT;break;default:fe=-1}switch(fe){case Nr.DOLLY:if(o.enableZoom===!1)return;U(K),s=a.DOLLY;break;case Nr.ROTATE:if(K.ctrlKey||K.metaKey||K.shiftKey){if(o.enablePan===!1)return;G(K),s=a.PAN}else{if(o.enableRotate===!1)return;D(K),s=a.ROTATE}break;case Nr.PAN:if(K.ctrlKey||K.metaKey||K.shiftKey){if(o.enableRotate===!1)return;D(K),s=a.ROTATE}else{if(o.enablePan===!1)return;G(K),s=a.PAN}break;default:s=a.NONE}s!==a.NONE&&o.dispatchEvent(J0)}function Me(K){switch(s){case a.ROTATE:if(o.enableRotate===!1)return;H(K);break;case a.DOLLY:if(o.enableZoom===!1)return;P(K);break;case a.PAN:if(o.enablePan===!1)return;N(K);break}}function De(K){o.enabled===!1||o.enableZoom===!1||s!==a.NONE||(K.preventDefault(),o.dispatchEvent(J0),W(ke(K)),o.dispatchEvent(lp))}function ke(K){let fe=K.deltaMode,be={clientX:K.clientX,clientY:K.clientY,deltaY:K.deltaY};switch(fe){case 1:be.deltaY*=16;break;case 2:be.deltaY*=100;break}return K.ctrlKey&&!I&&(be.deltaY*=10),be}function se(K){K.key==="Control"&&(I=!0,o.domElement.getRootNode().addEventListener("keyup",pe,{passive:!0,capture:!0}))}function pe(K){K.key==="Control"&&(I=!1,o.domElement.getRootNode().removeEventListener("keyup",pe,{passive:!0,capture:!0}))}function re(K){o.enabled===!1||o.enablePan===!1||q(K)}function ie(K){switch(ve(K),x.length){case 1:switch(o.touches.ONE){case Pr.ROTATE:if(o.enableRotate===!1)return;V(K),s=a.TOUCH_ROTATE;break;case Pr.PAN:if(o.enablePan===!1)return;O(K),s=a.TOUCH_PAN;break;default:s=a.NONE}break;case 2:switch(o.touches.TWO){case Pr.DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;te(K),s=a.TOUCH_DOLLY_PAN;break;case Pr.DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;ee(K),s=a.TOUCH_DOLLY_ROTATE;break;default:s=a.NONE}break;default:s=a.NONE}s!==a.NONE&&o.dispatchEvent(J0)}function Ce(K){switch(ve(K),s){case a.TOUCH_ROTATE:if(o.enableRotate===!1)return;ae(K),o.update();break;case a.TOUCH_PAN:if(o.enablePan===!1)return;oe(K),o.update();break;case a.TOUCH_DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;$(K),o.update();break;case a.TOUCH_DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;me(K),o.update();break;default:s=a.NONE}}function Se(K){o.enabled!==!1&&K.preventDefault()}function Be(K){x.push(K.pointerId)}function ze(K){delete y[K.pointerId];for(let fe=0;fe<x.length;fe++)if(x[fe]==K.pointerId){x.splice(fe,1);return}}function ne(K){for(let fe=0;fe<x.length;fe++)if(x[fe]==K.pointerId)return!0;return!1}function ve(K){let fe=y[K.pointerId];fe===void 0&&(fe=new Fe,y[K.pointerId]=fe),fe.set(K.pageX,K.pageY)}function Ae(K){let fe=K.pointerId===x[0]?x[1]:x[0];return y[fe]}o.domElement.addEventListener("contextmenu",Se),o.domElement.addEventListener("pointerdown",he),o.domElement.addEventListener("pointercancel",ge),o.domElement.addEventListener("wheel",De,{passive:!1}),o.domElement.getRootNode().addEventListener("keydown",se,{passive:!0,capture:!0}),this.update()}};var zx=18/36;function Xc(e){return 2*Math.atan(zx/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(Xc(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var X0=-.135;function _x(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(X0+t*(-.2068-X0))*n}var Ap=.122,h6={w:3840,h:1600,ax:3840*(.5-X0),ay:1600*(.5+Ap)};function up({canvas:e}){let t=new Ci(Xc(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:Ap};function o(){t.setViewOffset(innerWidth,innerHeight,_x(innerWidth/innerHeight)*innerWidth,-n.shift*innerHeight,innerWidth,innerHeight)}o();let a=new J(3,4.45,120),s=new J(8,4.45,0);t.position.copy(a);let i=new Jc(t,e);i.target.copy(s),i.enableDamping=!0,i.dampingFactor=.06,i.minDistance=6,i.maxDistance=320,i.maxPolarAngle=Math.PI*.495;let f=null,d=()=>{};function u(v){f=v.FLY,d=()=>v.syncFromCamera()}function A(v,p,w,b,g,E){return t.position.set(v,p,w),t.lookAt(b,g,E),d(),{eye:t.position.toArray(),yaw:f.yaw,pitch:f.pitch}}function c(v){if(f.on=v==="fly",f.on)i.update(),d(),i.enabled=!1;else{let w=new J;t.getWorldDirection(w),i.target.copy(t.position).addScaledVector(w,60),t.rotation.z=0,t.fov=f.fov0,o(),i.enabled=!0,i.update()}let p=document.getElementById("c-cam");p&&p.value!==v&&(p.value=v)}function l(){i.enabled=!1,t.position.copy(a),i.target.copy(s),t.up.set(0,1,0),t.lookAt(s),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=f.fov0=Xc(t.aspect),o(),t.updateProjectionMatrix(),f.on=!0,d();let v=document.getElementById("c-cam");v&&(v.value="fly")}let m=1.33;function h(){l(),t.position.lerpVectors(s,a,m),i.target.copy(s)}return{camera:t,controls:i,heroFov:Xc,HORIZON:n,applyHorizon:o,HERO_POS:a,HERO_TARGET:s,DEFAULT_PULLBACK:m,LOOKAT:A,setCamMode:c,restoreHero:l,restoreDefault:h,bindFly:u}}var xo=.008333333333333333,Lx=xo*xo,$0=Math.exp(-.7*xo),Fx=28,li=class{constructor({nx:t,ny:n,positions:o,pins:a}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let u of a)this.inv[u]=0;this.pins=a;let s=[];this.accumulator=0,this.time=0;let i=(u,A,c)=>{let l=Math.hypot(...[0,1,2].map(m=>o[u*3+m]-o[A*3+m]));s.push({a:u,b:A,length:l,compliance:c})};for(let u=0;u<n;u++)for(let A=0;A<t;A++){let c=u*t+A;A+1<t&&i(c,c+1,1e-8),u+1<n&&i(c,c+t,1e-8),A+1<t&&u+1<n&&(i(c,c+t+1,5e-8),i(c+1,c+t,5e-8)),A+2<t&&i(c,c+2,2e-4),u+2<n&&i(c,c+2*t,2e-4)}let f=s.filter(u=>this.inv[u.a]+this.inv[u.b]>0),d=f.length;this.ends=new Int32Array(d*2),this.length=new Float64Array(d),this.alpha=new Float64Array(d),this.lambda=new Float64Array(d),this.share=new Float64Array(d),this.give=new Float64Array(d*2),f.forEach((u,A)=>{this.give[A*2]=this.inv[u.a],this.give[A*2+1]=this.inv[u.b],this.ends[A*2]=u.a*3,this.ends[A*2+1]=u.b*3,this.length[A]=u.length,this.alpha[A]=u.compliance/Lx,this.share[A]=1/(this.inv[u.a]+this.inv[u.b]+this.alpha[A])}),this.taut=s.filter(u=>u.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let u=0;u<this.inv.length;u++){let A=a[0],c=1/0;for(let l of a){let m=Math.hypot(...[0,1,2].map(h=>o[u*3+h]-o[l*3+h]));m<c&&(c=m,A=l)}this.tetherPin[u]=A*3,this.tetherLength[u]=c*1.015}}step(t,n,o=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=xo;)this.substep(n,o),this.accumulator-=xo}substep(t,n){let{x:o,previous:a,velocity:s,inv:i,rest:f,nx:d,ny:u}=this,A=i.length;a.set(o),this.time+=xo;let c=this.time*2.6,l=this.time*4.3;for(let r=0,x=0,y=0;r<A;r++,++y===d&&(y=0,x++)){let I=r*3;if(!i[r]){o[I]=f[I],o[I+1]=f[I+1],o[I+2]=f[I+2],s[I]=s[I+1]=s[I+2]=0;continue}let S=y>0?I-3:I,Q=y+1<d?I+3:I,T=x>0?I-3*d:I,M=x+1<u?I+3*d:I,k=a[Q]-a[S],C=a[Q+1]-a[S+1],R=a[Q+2]-a[S+2],_=a[M]-a[T],L=a[M+1]-a[T+1],F=a[M+2]-a[T+2],z=C*F-R*L,D=R*_-k*F,U=k*L-C*_,G=Math.sqrt(z*z+D*D+U*U)||1;z/=G,D/=G,U/=G;let H=t(a[I],a[I+1],a[I+2]),P=H[0],N=H[1],W=P-s[I],q=-s[I+1],V=N-s[I+2],O=W*z+q*D+V*U,Y=Math.sqrt(P*P+N*N),te=Math.max(0,Math.min(1,(3.5-Y)/1.5)),ee=1+3*te*te*(3-2*te),ae=f[I]*.72+f[I+2]*.61,oe=te*Math.min(1.3,Y*1.35)*(.72*Math.sin(c+ae+f[I+1]*.65)+.28*Math.sin(l+ae*1.7-f[I+1]*1.2)),Z=O+oe,$=Math.max(-28,Math.min(28,1.05*ee*Z*Math.abs(Z))),me=(.06+.18*Math.min(10,Math.sqrt(W*W+q*q+V*V)))*(1+1.8*te);s[I]=(s[I]+($*z+me*(W-O*z))*xo)*$0,s[I+1]=(s[I+1]+($*D+me*(q-O*D)-9.81)*xo)*$0,s[I+2]=(s[I+2]+($*U+me*(V-O*U))*xo)*$0,o[I]+=s[I]*xo,o[I+1]+=s[I+1]*xo,o[I+2]+=s[I+2]*xo}let{ends:m,give:h,length:v,alpha:p,lambda:w,share:b,tetherPin:g,tetherLength:E}=this,B=v.length;w.fill(0);for(let r=0;r<Fx;r++){for(let x=0;x<B;x++){let y=m[x*2],I=m[x*2+1],S=o[I]-o[y],Q=o[I+1]-o[y+1],T=o[I+2]-o[y+2],M=Math.sqrt(S*S+Q*Q+T*T)||1e-9,k=(v[x]-M-p[x]*w[x])*b[x];w[x]+=k;let C=k/M,R=h[x*2]*C,_=h[x*2+1]*C;o[y]-=R*S,o[y+1]-=R*Q,o[y+2]-=R*T,o[I]+=_*S,o[I+1]+=_*Q,o[I+2]+=_*T}for(let x=0;x<A;x++)if(i[x]){let y=x*3,I=g[x],S=E[x],Q=o[y]-f[I],T=o[y+1]-f[I+1],M=o[y+2]-f[I+2],k=Q*Q+T*T+M*M;if(k>S*S){let C=S/Math.sqrt(k);o[y]=f[I]+Q*C,o[y+1]=f[I+1]+T*C,o[y+2]=f[I+2]+M*C}o[y+1]<n&&(o[y+1]=n)}}for(let r=0;r<A;r++)if(i[r]){let x=r*3;s[x]=(o[x]-a[x])/xo,s[x+1]=(o[x+1]-a[x+1])/xo,s[x+2]=(o[x+2]-a[x+2])/xo}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function dp(e,t){let n=new Map,o=[],a=new Float64Array(e.length);for(let s=0;s<t.length;s+=3){let[i,f,d]=[t[s]*3,t[s+1]*3,t[s+2]*3],u=(c,l,m)=>e[c+m]-e[l+m],A=[0,1,2].map(c=>{let l=(c+1)%3,m=(c+2)%3;return u(d,f,l)*u(i,f,m)-u(d,f,m)*u(i,f,l)});for(let c of[i,f,d])for(let l=0;l<3;l++)a[c+l]+=A[l]}for(let s=0;s<a.length;s+=3){let i=1/(Math.hypot(a[s],a[s+1],a[s+2])||1);a[s]*=i,a[s+1]*=i,a[s+2]*=i}for(let s=0;s<e.length/3;s++){let i=Math.round(e[s*3]*2e4)+","+Math.round(e[s*3+1]*2e4)+","+Math.round(e[s*3+2]*2e4),f=n.get(i);if(!f){n.set(i,[[s]]);continue}let d=f.find(([u])=>a[u*3]*a[s*3]+a[u*3+1]*a[s*3+1]+a[u*3+2]*a[s*3+2]>.15);d?d.push(s):f.push([s])}for(let s of n.values())for(let i of s)i.length>1&&o.push(i.length,...i);return Int32Array.from(o)}function hp(e,t){for(let n=0;n<t.length;n+=t[n]+1){let o=0,a=0,s=0,i=n+1+t[n];for(let d=n+1;d<i;d++){let u=t[d]*3;o+=e[u],a+=e[u+1],s+=e[u+2]}let f=1/(Math.sqrt(o*o+a*a+s*s)||1);o*=f,a*=f,s*=f;for(let d=n+1;d<i;d++){let u=t[d]*3;e[u]=o,e[u+1]=a,e[u+2]=s}}}function Hx(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),a=new Int32Array(4*o.length),s=new Float64Array(a.length),i=new Float64Array(o.length);for(let f=0;f<o.length;f++){let d=n[f];o[f]=d.id,i[f]=d.blend,a.set(d.keys,f*4),s.set(d.weights,f*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:a,weights:s,blend:i}})}var Nx=1/30;function mp(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let a=this.bind(o);for(;!a.next().done;);},async prepare(o,a){let s=this.bind(o),i=performance.now();for(;!s.next().done;)performance.now()-i<4||(await a(),i=performance.now())},*bind(o){let a=o.geometry,s=a.attributes.position,i=Float32Array.from(s.array),f=s.count;o.updateWorldMatrix(!0,!1);for(let C=0;C<f;C++)i[C*3+1]=-s.getZ(C),i[C*3+2]=s.getY(C);let d=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),u=new e.Vector3(1,0,0).transformDirection(d),A=new e.Vector3(u.z,0,-u.x),c=C=>.208+.12*C*C,l=new Uint8Array(f),m=Int32Array.from({length:f},(C,R)=>R),h=C=>{for(;m[C]!==C;)m[C]=m[m[C]],C=m[C];return C},v=(C,R)=>{l[C]&&l[R]&&(m[h(C)]=h(R))},p=new Map;for(let C=0;C<f;C++){C%2048||(yield);let R=i[C*3],_=i[C*3+2];if(l[C]=Math.abs(R)<.858&&_<c(R)-.012,!l[C])continue;let L=R>.704?1:0,F=Math.round(R*1e4),z=Math.round(i[C*3+1]*1e4),D=Math.round(_*1e4),U=Math.abs(F)<5e4&&Math.abs(z)<5e4&&Math.abs(D)<5e4?(((F+5e4)*100001+(z+5e4))*100001+(D+5e4))*2+L:`${F},${z},${D},${L}`;p.has(U)?v(C,p.get(U)):p.set(U,C)}let w=a.index?.array||Uint32Array.from({length:f},(C,R)=>R);for(let C=0;C<w.length;C+=3)for(let R=0;R<3;R++){!R&&!(C%6144)&&(yield);let _=w[C+R],L=w[C+(R+1)%3];i[_*3]>.704==i[L*3]>.704&&v(_,L)}let b=new Map;for(let C=0;C<f;C++){if(C%4096||(yield),!l[C])continue;let R=h(C);b.has(R)||b.set(R,[]),b.get(R).push(C)}let g=[...b.values()].filter(C=>C.length>150),E=.004,B=.003,r=new Map,x=new Uint8Array(f),y=(C,R,_)=>Math.abs(C)<5e4&&Math.abs(R)<5e4&&Math.abs(_)<5e4?((C+5e4)*100001+(R+5e4))*100001+(_+5e4):`${C},${R},${_}`,I=0;for(let C=0;C<g.length;C++)for(let R of g[C]){I++%1024||(yield),x[R]=1;let _=y(Math.floor(i[R*3]/E),Math.floor(i[R*3+1]/E),Math.floor(i[R*3+2]/E));r.has(_)||r.set(_,[]),r.get(_).push({id:R,garment:C})}for(let C=0;C<f;C++)if(l[C]&&!x[C]){I++%384||(yield);let R=i[C*3],_=i[C*3+1],L=i[C*3+2],F=Math.floor(R/E),z=Math.floor(_/E),D=Math.floor(L/E),U=-1,G=B*B;for(let H=-1;H<=1;H++)for(let P=-1;P<=1;P++)for(let N=-1;N<=1;N++)for(let W of r.get(y(F+H,z+P,D+N))||[]){let q=W.id*3,V=R-i[q],O=_-i[q+1],Y=L-i[q+2],te=V*V+O*O+Y*Y;te<G&&(G=te,U=W.garment)}U>=0&&g[U].push(C)}yield,h0(o),a.computeBoundingSphere(),o.boundingSphere=a.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let S=new Int8Array(f).fill(-1);g.forEach((C,R)=>{for(let _ of C)S[_]=R});let Q=this.line=v1(a,C=>S[C]>=0);a.index&&a.setIndex(Q.thin(a.index)),this.position=a.attributes.position,this.normal=a.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let T=[];for(let C of g){let R=1/0,_=-1/0,L=1/0;for(let W of C)R=Math.min(R,i[W*3]),_=Math.max(_,i[W*3]),L=Math.min(L,i[W*3+2]);let F=d.getMaxScaleOnAxis(),z=(_-R)*F,D=Math.max(5,Math.ceil(z/.09)+1),U=Math.max(5,Math.ceil((c((R+_)/2)-L)*F/.09)+1),G=[],H=new e.Vector3;for(let W=0;W<U;W++)for(let q=0;q<D;q++){let V=R+(_-R)*q/(D-1),O=W/(U-1);H.set(V,0,c(V)+(L-c(V))*O).applyMatrix4(d),G.push(...H.toArray())}let P=new li({nx:D,ny:U,positions:G,pins:[0,D-1]}),N=[];for(let W of C){I++%1024||(yield);let q=i[W*3],V=i[W*3+2],O=Math.max(0,Math.min(D-1.00001,(q-R)/(_-R)*(D-1))),Y=Math.max(0,Math.min(U-1.00001,(c(q)-V)/(c(q)-L)*(U-1))),te=Math.floor(O),ee=Math.floor(Y),ae=O-te,oe=Y-ee,Z=[ee*D+te,ee*D+te+1,(ee+1)*D+te,(ee+1)*D+te+1],$=[(1-ae)*(1-oe),ae*(1-oe),(1-ae)*oe,ae*oe],me=(c(q)-V)*F,he=Math.min(1,Math.max(0,(me-.03)/.09));N.push({id:W,keys:Z,weights:$,blend:he})}this.garments.push({patch:P,binding:N,normal:A}),T.push({ids:C,w:(_-R)*F,x:(R+_)/2,at:W=>[(i[W*3]-R)*F,(c(i[W*3])-i[W*3+2])*F]})}yield;let M=d1(f,T.sort((C,R)=>C.x-R.x),a.index?.array),k=T.map(C=>{let R=Math.ceil(C.w*100)+1,_=new Float64Array(R),L=new Uint16Array(R);for(let F of C.ids)if(M[F*4+1]<900){let D=Math.min(R-1,Math.floor(M[F*4]/100));_[D]+=M[F*4+2],L[D]++}return F=>{let z=F*100-.5,D=Math.floor(z),U=G=>{for(let H=0;H<9;H++)for(let P of[G-H,G+H])if(P>=0&&P<R&&L[P])return _[P]/L[P];return 0};return U(D)+(U(D+1)-U(D))*(z-D)}});for(let C of Q.strays){let R=-1,_=null,L=.1;T.forEach((F,z)=>{let D=F.at(C),U=Math.max(-D[0],D[0]-F.w,0);(U<L||U===L&&R>=0&&F.w<T[R].w)&&(L=U,R=z,_=[Math.min(F.w,Math.max(0,D[0])),Math.max(0,D[1])])}),R>=0&&(M[C*4]=_[0]*1e4,M[C*4+1]=_[1]*1e4,M[C*4+2]=k[R](_[0]),M[C*4+3]=R+2)}a.setAttribute("aCloth",new e.BufferAttribute(M,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((C,R)=>C+R.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let a;try{a=new Worker(o.url,{type:"module"})}catch(A){console.warn("cloth worker unavailable, solving on the main thread",A);return}let s=this.mesh.geometry,i=s.index?Int32Array.from(s.index.array):Int32Array.from({length:this.position.count},(A,c)=>c);a.onmessage=A=>{let c=A.data;if(c.type==="ready"){this.affected=c.affected,this.normal.array.set(c.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(c.type==="result"){let l=new Float32Array(c.data),m=this.affected.length*6;if(!this.to)this.from=new Float32Array(m),this.to=new Float32Array(m),this.from.set(l);else{let p=this.from,w=this.to,b=this.alpha;for(let g=0;g<m;g++)p[g]+=(w[g]-p[g])*b}let h=performance.now(),v=this.lastResultAt?(h-this.lastResultAt)/1e3:0;this.lastResultAt=h,this.to.set(l),this.alpha=0,this.blendDt=Math.max(c.dt||0,Math.min(v,.25),.001),this.buffer=c.data,this.inFlight=!1,this.lastMaxStretch=c.maxStretch}},a.onerror=A=>{console.warn("cloth worker failed, solving on the main thread",A.message||A),this.worker=null,this.workerReady=!1,this.inFlight=!1};let f=Float32Array.from(this.rest),d=Hx(this),u=[i.buffer,f.buffer];for(let A of d)u.push(A.keys.buffer,A.weights.buffer,A.blend.buffer,A.ids.buffer);a.postMessage({type:"init",rest:f,index:i,garments:d,dir:o.dir,top:o.top},u),this.worker=a,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+o,Nx);let i=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(i&&this.ran>8)){let[f,d]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:f,adv:d,buffer:u},u?[u]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),i)return;let f=this.from,d=this.to,u=this.alpha,A=this.position.array,c=this.normal.array,l=this.affected;for(let m=0;m<l.length;m++){let h=l[m]*3,v=m*6;A[h]=f[v]+(d[v]-f[v])*u,A[h+1]=f[v+1]+(d[v+1]-f[v+1])*u,A[h+2]=f[v+2]+(d[v+2]-f[v+2])*u;let p=f[v+3]+(d[v+3]-f[v+3])*u,w=f[v+4]+(d[v+4]-f[v+4])*u,b=f[v+5]+(d[v+5]-f[v+5])*u,g=Math.sqrt(p*p+w*w+b*b)||1;c[h]=p/g,c[h+1]=w/g,c[h+2]=b/g}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let a=this.position.array,s=this.normal.array;for(let{patch:i,binding:f}of this.garments){i.step(o,t);for(let{id:d,keys:u,weights:A,blend:c}of f)for(let l=0;l<3;l++){let m=0;for(let h=0;h<4;h++)m+=(i.x[u[h]*3+l]-i.rest[u[h]*3+l])*A[h];a[d*3+l]=this.rest[d*3+l]+m*c,s[d*3+l]=this.restNormal[d*3+l]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),hp(this.normal.array,this.joined||=dp(this.rest,this.mesh.geometry.index.array))}}}function pp({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let a={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new J(.9207,.3903,0)}},s=e;function i(w,b){let g=Math.sin(w*127.1+b*311.7)*43758.5453;return g-Math.floor(g)}let f=new Float64Array(256*6).fill(NaN);function d(w,b,g){f[w]=b,f[w+1]=g,f[w+2]=i(b,g),f[w+3]=i(b+1,g),f[w+4]=i(b,g+1),f[w+5]=i(b+1,g+1)}function u(w,b){let g=Math.floor(w),E=Math.floor(b),B=w-g,r=b-E;B=B*B*(3-2*B),r=r*r*(3-2*r);let x=((E&15)*16+(g&15))*6;(f[x]!==g||f[x+1]!==E)&&d(x,g,E);let y=f[x+2],I=f[x+3],S=f[x+4],Q=f[x+5];return(y*(1-B)+I*B)*(1-r)+(S*(1-B)+Q*B)*r}let A=lA.toHalfFloat;function c(){let w=0,b=0;for(;w===0;)w=Math.random();for(;b===0;)b=Math.random();return Math.sqrt(-2*Math.log(w))*Math.cos(2*Math.PI*b)}let l={x:NaN,y:NaN,z:NaN},m={dir:new Fe(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(w){let g=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*w+g*Math.sqrt(w)*c(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*w,a.spd.value=this.U,a.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(w,b,g,E){return l.x=w,l.y=b,l.z=g,this.atPoint(l,E)},atPoint({x:w,y:b,z:g},E){let B=this.dir,r=w*B.x+g*B.y-this.adv,x=-w*B.y+g*B.x,y=u(r*.04,x*.1),I=u(r*.17+7.3,x*.24-3.1),S=.45+1*y+.35*(I-.5),Q=.55+.45*Math.min(Math.max((b-s+.4)/5,0),1),T=this.U*S*Q,M=(I-.5)*.45,k=Math.cos(M),C=Math.sin(M);return E.x=T*(B.x*k-B.y*C),E.y=T*(B.x*C+B.y*k),E}},h={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,tmp:new Fe,uMin:{value:new Fe},uSize:{value:new Fe(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(w){this.box=w;let b=this.W*this.H;this.d=new Float32Array(b*2),this.v=new Float32Array(b*2),this.w0=new Float32Array(b);for(let g=0;g<this.H;g++)for(let E=0;E<this.W;E++)this.w0[g*this.W+E]=2*Math.PI*(1.15+.09*(u(E*.11,g*.13)-.5));this.data=new Uint16Array(b*4),this.tex=new Ko(this.data,this.W,this.H,To,nn),this.tex.minFilter=this.tex.magFilter=Ut,this.tex.wrapS=this.tex.wrapT=Un,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(w.min.x,w.min.z),this.uSize.value.set(w.max.x-w.min.x,w.max.z-w.min.z)},step(w){if(!this.box)return;let{W:b,H:g,d:E,v:B,w0:r,data:x,tmp:y}=this,I=this.uSize.value.x/b,S=this.uSize.value.y/g,Q=this.uMin.value.x,T=this.uMin.value.y,M=.38,k=.7,C=.16,R=3;l.y=s+.4;for(let _=0;_<g;_++){l.z=T+(_+.5)*S;for(let L=0;L<b;L++){let F=_*b+L,z=F*2;l.x=Q+(L+.5)*I,m.atPoint(l,y);let D=Math.sqrt(y.x*y.x+y.y*y.y),U=r[F],G=L>0?z-2:z,H=L<b-1?z+2:z,P=_>0?z-2*b:z,N=_<g-1?z+2*b:z,W=E[G]+E[H]+E[P]+E[N]-4*E[z],q=E[G+1]+E[H+1]+E[P+1]+E[N+1]-4*E[z+1],V=k*D*y.x-U*U*E[z]-2*M*U*B[z]+R*W,O=k*D*y.y-U*U*E[z+1]-2*M*U*B[z+1]+R*q;B[z]+=V*w,B[z+1]+=O*w,E[z]+=B[z]*w,E[z+1]+=B[z+1]*w;let Y=Math.sqrt(E[z]*E[z]+E[z+1]*E[z+1]);Y>C&&(E[z]*=C/Y,E[z+1]*=C/Y),x[F*4]=A(E[z]),x[F*4+1]=A(E[z+1]),x[F*4+2]=A(D)}}this.tex.needsUpdate=!0}},v=new Fe,p=mp(Je,(w,b,g)=>(m.at(w,b,g,v),[v.x,v.y]),n?null:{url:t,dir:m.dir.toArray(),top:s,state:()=>[m.U,m.adv]});return{WIND:a,Wind:m,Grass:h,Cloth:p}}function gp({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),a=n&&n.querySelector(".pct"),s=-1,i=0,f=0,d=0,u="loading",A=m=>{if(!Number.isFinite(m))return;i=Math.max(i,Math.min(1,m));let h=i===1?100:Math.min(99,Math.round(i*100));h!==s&&(s=h,n?.report?.(h),o&&(o.style.transform="scaleX("+h/100+")"),a&&(a.textContent=h+"%"),n&&n.setAttribute("aria-valuenow",String(h)))},c=m=>{Number.isFinite(m)&&(f=Math.max(f,m),A(f))},l=m=>{clearInterval(d),d=setInterval(()=>{if(i>=m-5e-4){clearInterval(d);return}A(Math.max(f,i+(m-i)*.08))},120)};return A(.02),e(m=>{if(m.type==="progress"&&m.total)c(.02+.43*Math.min(1,m.loaded/m.total));else if(m.type==="stage"){let h={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[m.stage];h&&typeof m.frac=="number"?(clearInterval(d),c(h[0]+(h[1]-h[0])*Math.min(1,m.frac))):h&&(c(h[0]),l(m.stage==="warming"?.855:h[1]))}else m.type==="ready"&&(clearInterval(d),c(1))}),addEventListener("message",m=>{m.origin!==location.origin||m.source!==window.parent||!m.data||u==="done"||m.data.isola==="progress"&&typeof m.data.f=="number"&&c(Math.min(.99,m.data.f))}),{ready(){u!=="done"&&(u="done",clearInterval(d),t())},get state(){return u}}}var Px=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),vp=e=>Math.atan2(Math.sin(e),Math.cos(e)),xp=1.9;function yp({camera:e,canvas:t,FLY:n,moving:o,groundY:a,trunk:s,onChange:i,enabled:f}){let d={eye:.62,yawOff:null,pitch:.035},u=()=>{if(d.yawOff!==null)return d.yawOff;let D=Math.min(1,Math.max(0,(innerWidth/innerHeight-1)/1.4));return-2.65+.3*D*D*(3-2*D)},A=null,c=[],l="free",m=null,h=new SA,v=new Fe,p=new J;function w(D){D.updateWorldMatrix(!0,!1);let U=D.geometry;U.boundingBox||U.computeBoundingBox();let G=U.boundingBox.clone(),H=U.attributes.position,P=-1/0,N=new J,W=(G.max.x-G.min.x)*.2,q=(G.min.z+G.max.z)/2;if(H&&H.array)for(let te=0;te<H.count;te++)N.fromBufferAttribute(H,te),Math.abs(N.x)<W&&N.z>q&&N.y>P&&(P=N.y);Number.isFinite(P)||(P=G.min.y+(G.max.y-G.min.y)*.4);let V=D.matrixWorld.clone(),O=new J(0,P,q+(G.max.z-q)*.15).applyMatrix4(V),Y=new J().setFromMatrixColumn(V,2);Y.y=0,Y.normalize(),A={mat:V,inv:V.clone().invert(),bb:G,seat:O,fwd:Y}}function b(D,U=0){D.updateWorldMatrix(!0,!1);let G=D.geometry;G.boundingBox||G.computeBoundingBox();let H=G.boundingBox.clone();U&&H.expandByScalar(-U),c.push({inv:D.matrixWorld.clone().invert(),bb:H})}let g=new J,E=new J,B=new pt,r=new Ii,x=new J;function y(D,U,G,H,P){if(g.copy(G.origin).applyMatrix4(D),E.copy(G.direction).transformDirection(D),B.copy(U),H){let N=new J().setFromMatrixColumn(P,0).length(),W=new J().setFromMatrixColumn(P,1).length(),q=new J().setFromMatrixColumn(P,2).length();B.min.x-=H/N,B.max.x+=H/N,B.min.y-=H/W,B.max.y+=H/W,B.min.z-=H/q,B.max.z+=H/q}return r.set(g,E),r.intersectBox(B,x)?x.applyMatrix4(D.clone().invert()).distanceTo(G.origin):1/0}function I(D,U,G){if(!A||!f())return!1;let H=t.getBoundingClientRect();v.set((D-H.left)/H.width*2-1,-((U-H.top)/H.height)*2+1),e.updateMatrixWorld(),h.setFromCamera(v,e);let P=h.ray,N=A.seat.distanceTo(P.origin),W=H.height/2/Math.tan(e.fov*Math.PI/360),q=Math.max(.05,(G?14:4)*N/W),V=y(A.inv,A.bb,P,q,A.mat);if(!Number.isFinite(V))return!1;for(let O of c)if(y(O.inv,O.bb,P,0,null)<V-.3)return!1;if(s()){let O=s(),Y=P.origin.x-O.x,te=P.origin.z-O.z,ee=P.direction.x,ae=P.direction.z,oe=ee*ee+ae*ae,Z=2*(Y*ee+te*ae),$=Y*Y+te*te-.6*.6,me=Z*Z-4*oe*$;if(oe>1e-9&&me>0){let he=(-Z-Math.sqrt(me))/(2*oe);if(he>0&&he<V-.3&&P.origin.y+P.direction.y*he<O.top)return!1}}return!0}function S(){return{pos:A.seat.clone().add(p.set(0,d.eye,0)),yaw:vp(Math.atan2(-A.fwd.x,-A.fwd.z)+u()),pitch:d.pitch}}function Q(){let D=p.set(-Math.sin(n.yaw),0,-Math.cos(n.yaw)),U=A.seat.clone().applyMatrix4(A.inv),G=D.clone().transformDirection(A.inv),H=new J;A.mat.decompose(new J,new eo,H);let P=1/0;for(let q of["x","z"])Math.abs(G[q])>1e-6&&(P=Math.min(P,((G[q]>0?A.bb.max[q]+xp/H[q]:A.bb.min[q]-xp/H[q])-U[q])/G[q]));let N=U.addScaledVector(G,P).applyMatrix4(A.mat).addScaledVector(D,.35),W=s();if(W){let q=N.x-W.x,V=N.z-W.z,O=Math.hypot(q,V);if(O<W.r+.2){let Y=(W.r+.2)/Math.max(O,.001);N.x=W.x+q*Y,N.z=W.z+V*Y}}return N.y=Math.max(1.2,a(N.x,N.z)+1.8),{pos:N,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}function T(D,U,G){m={from:{pos:e.position.clone(),yaw:n.yaw,pitch:n.pitch},to:D,t:0,T:U,next:G,lift:G==="seated"?Math.min(3,e.position.distanceTo(D.pos)*.06):0}}function M(D){if(!A||l==="in"||l==="seated")return;let U=S(),G=e.position.distanceTo(U.pos);l="in",i(!0),T(U,D?0:Math.min(4.2,1.5+G/45),"seated"),D&&C(0)}function k(){l!=="seated"&&l!=="in"||(l="out",i(!1),T(Q(),1,"free"))}function C(D){if(l!=="free"){if((l==="seated"||l==="in")&&o()&&k(),n.vel.set(0,0,0),m){m.t+=D;let U=m.T>0?Px(m.t/m.T):1,G=m.from,H=m.to;e.position.lerpVectors(G.pos,H.pos,U),e.position.y+=m.lift*Math.sin(Math.PI*U),n.yaw=G.yaw+vp(H.yaw-G.yaw)*U,n.pitch=G.pitch+(H.pitch-G.pitch)*U,n.lookX=n.lookY=0,e.rotation.set(n.pitch,n.yaw,0,"YXZ"),U>=1&&(l=m.next,m=null);return}l==="seated"&&(e.position.copy(S().pos),n.pitch=Math.max(-.2,Math.min(.55,n.pitch)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let R=null,_=0,L=0,F=!1;t.addEventListener("pointerdown",D=>{D.isPrimary&&D.button===0&&(R={id:D.pointerId,x:D.clientX,y:D.clientY,t:performance.now()})}),addEventListener("pointerup",D=>{let U=R;if(R=null,!U||D.pointerId!==U.id)return;let G=D.pointerType!=="mouse",H=G?12:6;Math.hypot(D.clientX-U.x,D.clientY-U.y)>H||performance.now()-U.t>600||l==="free"&&I(D.clientX,D.clientY,G)&&M(!1)}),t.addEventListener("pointermove",D=>{if(D.pointerType!=="mouse"||D.buttons){F&&z(!1);return}let U=D.clientX,G=D.clientY,H=()=>{_=performance.now(),z(l==="free"&&I(U,G,!1))};clearTimeout(L),performance.now()-_>60?H():L=setTimeout(H,60)}),t.addEventListener("pointerleave",()=>z(!1));function z(D){D!==F&&(F=D,document.body.classList.toggle("over-bench",D))}return{addBench:w,addOccluder:b,tick:C,sit:M,stand:k,holds:()=>l!=="free",release(){l!=="free"&&(l="free",m=null,i(!1))},get state(){return l},get info(){return A&&{seat:A.seat.toArray(),fwd:A.fwd.toArray(),ground:a(A.seat.x,A.seat.z)}},LOOK:d}}function wp(e,t){let n=e.matrixWorld.clone().invert(),o=new tt,a=Fi(n),s=new po,i=new pt,f=new J,d=new J,u=[],A=new WeakMap;function c(p){if(!p.isPerspectiveCamera||p.isArrayCamera||!e.visible)return 0;p.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,p.matrixWorld),f.setFromMatrixPosition(o);let w=f.z>t.z[1]?1:f.z<t.z[0]?-1:0;if(!w||f.y<.2||f.y>3.2)return 0;let b=t.z[w>0?1:0];if(Math.abs(f.z-b)>5)return 0;o.multiply(p.projectionMatrixInverse);for(let g=0;g<4;g++)if(d.set(g&1?1:-1,g&2?1:-1,-1).applyMatrix4(o),(d.z-b)*w<.1||(d.sub(f),d.z*w>=0)||(d.multiplyScalar((b-.4*w-f.z)/d.z).add(f),!(d.x>t.x[0]+.6&&d.x<t.x[1]-.6&&d.y>-.35&&d.y<3.3)))return 0;return w}function l(p){p?.visible&&(p.visible=!1,u.push(p))}function m(p,w){if(!p.visible||p.castShadow||!p.geometry.boundingBox)return;let b=A.get(p);b||(p.updateWorldMatrix(!0,!1),b=p.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,p.matrixWorld)),A.set(p,b)),(w>0?b.max.z<t.z[1]-1.5:b.min.z>t.z[0]+1.5)&&l(p)}function h(p,w,b,g,E){let B=c(p);if(B){if(l(w),E){o.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse).multiply(e.matrixWorld),s.setFromProjectionMatrix(o);let r=t.z[B>0?1:0],x=(y,I)=>{!y.visible||!y.geometry.boundingBox||(i.copy(a.local(y,I)),B>0?i.min.z=Math.max(i.min.z,r-.45):i.max.z=Math.min(i.max.z,r+.45),(i.isEmpty()||!s.intersectsBox(i))&&a.omit(y))};for(let{mesh:y,drift:I}of E)x(y,I);for(let y of b)x(y.mesh,1.05);for(let y of g)for(let I of y.meshes)x(I,1.05);return}for(let r of b)m(r.mesh,B);for(let r of g)for(let x of r.meshes)m(x,B)}}function v(){for(a.end();u.length;)u.pop().visible=!0}return{covered:c,begin:h,end:v}}var Gx="6.0.21",Ux="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function Ep(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var Sp=typeof window>"u";function Wx(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),a=n?parseInt(n[1],10):void 0,s=o?parseInt(o[1],10):void 0;return a!==void 0&&s!==void 0?a>=7&&s>a?s:a:a??s}var fr=(()=>{if(Sp)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),a=t==="iPad"||t==="MacIntel"&&n>0,s=/android/i.test(e),i=Wx(e,o||a);return{isIpad:a,isMobile:s||o||a,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:i}})(),bp=34962;function Ox(e,t,n){if(!n)return[t];let o="801621810",a="8016218135",s="80162181161",i=fr?.isIpad?[["a7",s,12],["a8",a,15],["a8x",a,15],["a9",a,15],["a9x",a,15],["a10",a,15],["a10x",a,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",s,12],["a8",a,12],["a9",a,15],["a10",a,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(fr?.iOSVersion!==void 0&&fr.iOSVersion>=14)){let f=Yx(e);if(f==="80162181255")i=i.filter(([,,d])=>d>=14);else{let d=i.filter(([,u])=>u===f);d.length&&(i=d)}}return i=Kx(i,fr?.iOSVersion,!!fr?.isIpad),i.map(([f])=>`apple ${f} gpu`)}var qx=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function Vx(e,t){let n=qx.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function Kx(e,t,n){if(!t)return e;let o=Vx(t,n);return o?e.filter(([a])=>{if(a.startsWith("m"))return!0;let s=/^a(\d+)/.exec(a);return s?parseInt(s[1],10)>=o:!0}):e}function Yx(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let a=e.createBuffer();e.bindBuffer(bp,a),e.bufferData(bp,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let s=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(s,3,5126,!1,0,0),e.enableVertexAttribArray(s),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let i=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,i),e.deleteProgram(o),e.deleteBuffer(a),i.join("")}function jx(e,t,n){return t==="apple gpu"?Ox(e,t,n):[t]}function fi(e){"@babel/helpers - typeof";return fi=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},fi(e)}function Jx(e,t){if(fi(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(fi(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Xx(e){var t=Jx(e,"string");return fi(t)=="symbol"?t:t+""}function $x(e,t,n){return(t=Xx(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var Bp=class extends Error{constructor(...e){super(...e),$x(this,"name","OutdatedBenchmarksError")}};function Zx(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var Z0=[],Ip=[];function e5(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,a=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(a-1);)o--,a--;let s=0;for(;s<o&&e.charCodeAt(s)===t.charCodeAt(s);)s++;if(o-=s,a-=s,o===0)return a;let i,f=0,d,u,A=0,c=0;for(;A<o;)Ip[A]=e.charCodeAt(s+A),Z0[A]=++A;for(;c<a;)for(i=t.charCodeAt(s+c),d=c++,f=c,A=0;A<o;A++)u=i===Ip[A]?d:d+1,d=Z0[A],f=Z0[A]=d>f?u>f?f+1:u:u>d?d+1:u;return f}function t5(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function o5(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function n5(e){return e!=null}var Mp=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:a=!1,benchmarksURL:s=`https://unpkg.com/@pmndrs/detect-gpu@${Gx}/dist/benchmarks`}={})=>{let i={},f=!1;if(Sp)return{tier:0,type:"SSR"};let{isIpad:d=!!fr?.isIpad,isMobile:u=!!fr?.isMobile,screenSize:A=window.screen,loadBenchmarks:c=async r=>{let[x,...y]=await fetch(`${s}/${r}`).then(I=>I.json());if(parseInt(x.split(".")[0],10)<4)throw new Bp("Detect GPU benchmark data is out of date. Please update to version 4x");return y}}=n,{renderer:l}=n,m=r=>{let x=u?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let y of x)if(r.includes(y))return y};async function h(r){let x=m(r);if(!x)return;let y=`${u?"m":"d"}-${x}${d?"-ipad":""}.json`,I=i[y]=i[y]??c(y),S;try{S=await I}catch(G){if(G instanceof Bp)throw G;f=!0;return}let Q=Zx(r),T=S.filter(([,G])=>G===Q);T.length||(T=S.filter(([G])=>G.includes(r)));let M=T.length;if(M===0)return;let k=t5(r),[C,,,,R]=M>1?T.map(G=>[G,e5(k,G[2])]).sort(([,G],[,H])=>G-H)[0][0]:T[0],_=Number.MAX_VALUE,L,{devicePixelRatio:F}=window,z=A.width*F*A.height*F;for(let G of R){let[H,P]=G,N=H*P,W=Math.abs(z-N);W<_&&(_=W,L=G)}if(!L)return;let[,,D,U]=L;return[_,D,C,U]}let v=(r,x,y,I,S)=>({device:S,fps:I,gpu:y,isMobile:u,tier:r,type:x}),p,w="";if(l)l=Ep(l),p=[l];else{let r=o||o5(fr?.isSafari12,a);if(!r)return v(0,"WEBGL_UNSUPPORTED");let x=fr?.isFirefox?null:r.getExtension("WEBGL_debug_renderer_info");if(l=x?r.getParameter(x.UNMASKED_RENDERER_WEBGL):r.getParameter(r.RENDERER),!l)return v(1,"FALLBACK");w=l,l=Ep(l),p=jx(r,l,u)}if(!u&&l==="apple gpu")return v(Cp(60,t),"BENCHMARK","apple m-series",60);let b=(await Promise.all(p.map(h))).filter(n5).sort(([r=Number.MAX_VALUE,x],[y=Number.MAX_VALUE,I])=>r===y?x-I:r-y);if(!b.length){let r=l.replace(/,/g,""),x=Ux.find(y=>r.includes(y));return x?v(0,"BLOCKLISTED",x):f?v(1,"BENCHMARK_FETCH_FAILED",`${l} (${w})`):v(1,"FALLBACK",`${l} (${w})`)}let[,g,E,B]=b[0];return g===-1?v(0,"BLOCKLISTED",E,g,B):v(Cp(g,u?e:t),"BENCHMARK",E,g,B)};function Cp(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var ef=5e4,Qp=e=>e.isInterleavedBufferAttribute?e.data:e,tf=e=>{let t=e.getWorldScale(new J);return Math.max(t.x,t.y,t.z)||1};function Rp(e,t){let n=new Set;for(let a of t){for(let s of Object.values(a.geometry.attributes))n.add(Qp(s));a.geometry.index&&n.add(a.geometry.index)}let o=[];return e.traverse(a=>{a.isMesh&&a.geometry&&Object.values(a.geometry.attributes).some(s=>n.has(Qp(s)))&&o.push(a)}),o}function kp(e,t,{workerUrl:n,ratio:o=.2,error:a=.03,far:s=null,farOnly:i=[],keep:f=new Set}){return new Promise((d,u)=>{let A;try{A=new Worker(n,{type:"module"})}catch(p){u(p);return}let c=[],l=performance.now(),m=0,h=(p,w,b,g)=>{let E=p.geometry,B=E.index,r=E.attributes.position;if(!B||!B.array||!r||E.groups.length)return;let x=r.count,y=new Float32Array(x*3);for(let S=0;S<x;S++)y[S*3]=r.getX(S),y[S*3+1]=r.getY(S),y[S*3+2]=r.getZ(S);let I=new Uint32Array(B.array);c.push({id:m,o:p,level:w,before:I.length/3,n:x}),A.postMessage({id:m++,index:I,positions:y,target:Math.max(3,Math.floor(I.length*b/3)*3),error:g/tf(p),lock:w==="near"},[I.buffer,y.buffer])};for(let p of e)h(p,"near",p.userData.lightenRatio||o,p.userData.lightenError||a),s&&h(p,"far",s.ratio,s.error);if(s)for(let p of i)h(p,"far",s.ratio,s.error);if(!c.length){A.terminate(),d([]);return}let v=new Map;A.onerror=p=>{A.terminate(),u(p.error||new Error(p.message))},A.onmessage=({data:{id:p,index:w}})=>{if(v.set(p,w),v.size<c.length)return;A.terminate();for(let E of t)E.geometry.dispose();let b=new Map;for(let E of c){let B=v.get(E.id),r=new He(E.n<=65536?new Uint16Array(B):B,1),x=E.o.userData.lod||(E.o.userData.lod={near:E.o.geometry.index,far:null,on:"near"});E.level==="near"?(E.o.geometry.setIndex(r),x.near=r):x.far=r;let y=b.get(E.o)||b.set(E.o,[E.o.name,E.before,E.before,E.before]).get(E.o);y[E.level==="near"?2:3]=B.length/3}for(let E of t)f.has(E.geometry)||_a(E,new Set);let g=[...b.values()];g.forEach(E=>E.push(Math.round(performance.now()-l))),d(g)}})}function Tp(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,a=new Float32Array(o*3);for(let s=0;s<o;s++)a[s*3]=n.getX(s),a[s*3+1]=n.getY(s),a[s*3+2]=n.getZ(s);return{o:t,positions:a,index:new Uint32Array(t.geometry.index.array),n:o,scale:tf(t)}})}function Dp(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:a=null}){return new Promise((s,i)=>{let f;try{f=new Worker(t,{type:"module"})}catch(l){i(l);return}let d=performance.now(),u=new Map,A=[];for(let l of e)if(l.before=l.index.length/3,A.push({j:l,ratio:n,error:o}),a)for(let m of a.errors)A.push({j:l,ratio:0,error:m,fine:!0});let c=A.length;if(!c){f.terminate(),s([]);return}f.onerror=l=>{f.terminate(),i(l.error||new Error(l.message))},f.onmessage=({data:{id:l,index:m}})=>{let{j:h,error:v,fine:p}=A[l],w=new He(h.n<=65536?new Uint16Array(m):m,1),b=u.get(h)||u.set(h,[h.o.name,h.before,0]).get(h),g=h.o.userData.lod||(h.o.userData.lod={near:h.o.geometry.index,far:null,on:"near"});if(p?((b.fine||={})[v]=m.length/3,m.length<g.near.count/2&&((g.fine||=[]).push({error:v,index:w}),g.fine.sort((E,B)=>E.error-B.error))):(g.far=w,b[2]=m.length/3),--c===0){if(f.terminate(),a)for(let{o:B}of e){let{near:r,fine:x}=B.userData.lod;x&&a5(B,a.moving.includes(B)?x.at(-1).index:r)}let E=[...u.values()];E.forEach(B=>B.push(Math.round(performance.now()-d))),s(E)}},A.forEach(({j:l,ratio:m,error:h},v)=>{let p=A[v+1]?.j!==l,w=p?l.index:l.index.slice(),b=p?l.positions:l.positions.slice();f.postMessage({id:v,index:w,positions:b,target:Math.max(3,Math.floor(l.before*m)*3),error:h/l.scale,lock:!1},[w.buffer,b.buffer]),p&&(l.index=l.positions=null)})})}var r5=e=>{let t=e.getWorldScale(new J),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function of(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,a=s=>{let i=new Float32Array(o*s.itemSize);for(let f=0,d=0;f<o;f++)for(let u=0;u<s.itemSize;u++)i[d++]=s.getComponent(f,u);return i};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:a(n.attributes.position),scale:tf(t),stretch:r5(t),attributes:Object.keys(n.attributes).filter(s=>s!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(s)).map(s=>({name:s,size:n.attributes[s].itemSize,array:a(n.attributes[s])}))}})}function nf(e,t=3e3,n=()=>!1){let o=new Map,a=[];return e.traverse(s=>{s.isMesh&&o.set(s.geometry,(o.get(s.geometry)||0)+1)}),e.traverse(s=>{let i=s.geometry;!s.isMesh||!s.frustumCulled||/grass/.test(s.name)||s.isSkinnedMesh||s.isInstancedMesh||s.isBatchedMesh||i.isInstancedBufferGeometry||Array.isArray(s.material)||!i.index||(s.userData.lod?.near||i.index).count<t*3||i.groups.length||i.morphAttributes.position||i.drawRange.start||i.drawRange.count!==1/0||s.onBeforeRender!==ka.prototype.onBeforeRender||o.get(i)>1||i.userData.dynamic||s.userData.dynamic||s.userData.lod?.fine||Object.values(i.attributes).some(f=>f.isInstancedBufferAttribute||f.usage===Bi)||n(s)||a.push(s)}),a}function zp(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((a,s)=>{if(!e.length){a([]);return}let i;try{i=new Worker(t,{type:"module"})}catch(c){s(c);return}let f=[],d=performance.now(),u=0,A=()=>{let{o:c,index:l,positions:m,attributes:h,scale:v,stretch:p}=e[u];i.postMessage({mesh:{index:l,positions:m,attributes:h,scale:v,stretch:p,errors:n,keep:c.userData.keepThin??.5}})};i.onerror=c=>{i.terminate(),s(c.error||new Error(c.message))},i.onmessage=({data:c})=>{let l=e[u],m=l.o.userData.lod||={near:l.o.geometry.index,far:null,on:"near"},h=m.near.count,v=[l.o.name,l.index.length/3,h/3];c.forEach((p,w)=>{p.length>h/1.5||(h=p.length,v.push(h/3),(m.fine||=[]).push({error:n[w],index:new He(l.n<=65536?new Uint16Array(p):p,1)}))}),f.push(v),o(l),l.index=l.positions=l.attributes=null,++u<e.length?A():(i.terminate(),f.ms=Math.round(performance.now()-d),a(f))},A()})}function a5(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function ua({at:e=80,back:t=65}){let n=[],o=new J,a=new J;function s(l){l.geometry.boundingSphere||l.geometry.computeBoundingSphere(),n.push(l)}let i=!1;function f(l){i=!1;for(let m of n){let h=m.userData.lod;if(!h||!h.far)continue;o.copy(m.geometry.boundingSphere.center).applyMatrix4(m.matrixWorld),m.getWorldScale(a);let v=o.distanceTo(l.position)-m.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z);h.on==="near"&&v>e?(m.geometry.setIndex(h.far),h.on="far",i=!0):h.on==="far"&&v<t&&(m.geometry.setIndex(h.near),h.on="near",i=!0)}}function d(l){return f(l),i}function u(){for(let l of n){let m=l.userData.lod;m&&m.far&&m.on==="near"&&l.geometry.setIndex(m.far)}}function A(){for(let l of n){let m=l.userData.lod;if(m&&m.far&&m.on==="near"){let h=m.drawn||m.near;l.geometry.index!==h&&l.geometry.setIndex(h)}}}function c(l,m,h=1/3){for(let v of n){let p=v.userData.lod;if(!p.fine)continue;o.copy(v.geometry.boundingSphere.center).applyMatrix4(v.matrixWorld),v.getWorldScale(a);let w=o.distanceTo(l.position)-v.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z),b=p.on==="far"?p.far:p.near;for(let{error:g,index:E}of p.fine)E.count<b.count&&w>(p.drawn===E?.9:1)*g*m/h&&(b=E);p.drawn=b,v.geometry.index!==b&&v.geometry.setIndex(b)}}return{add:s,update:d,meshes:n,mirror:u,main:A,eye:c}}var hr=typeof WebAssembly=="object"&&Ml.supported,ya=hr?Ml:_o;hr||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var Hn="v664",pn="v399",jp,s5=new Promise(e=>{jp=e}),ht=new URLSearchParams(location.search).has("dev");ht&&document.body.classList.add("dev");var Jp=Promise.resolve(Ld).then(I1),$e=new URLSearchParams(location.search),ba=matchMedia("(hover: none) and (pointer: coarse)").matches,ut={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0,treePrune:Vc.includes($e.get("treeprune"))?$e.get("treeprune"):Zm};window.KNOBS=ut;ut.slim=_A;var je=(()=>{try{return new hA({powerPreference:ba?"high-performance":"default",antialias:$e.has("aa"),preserveDrawingBuffer:$e.has("capture")})}catch(e){throw ir("This browser could not start WebGL 2 for the island."),e}})(),{WORLD_URL:Xp,GLB_URL:$p,GLB_ABS:uf,GLB_BYTES:Fp,MEADOW_URL:i5,MEADOW_ABS:Zp,MEADOW_SOURCE:Bf,MEADOW_REST_URL:c5,MEADOW_REST_ABS:e2}=jA($e,ht,ba&&hr);window.WORLD_URL=Xp;RA(je,{size:ba?512:1024});var ul=gp({onReport:Pd,onEnd:()=>{yn.readyAt||(yn.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),Bc?1800:300)}}),l5=performance.now(),t2=(async()=>{let e=Bc?await Gd(uf,Hn,Fp):null;return Ni({url:$p,abs:uf,blob:e,size:Fp,cache:!Xp&&!ht&&!e?"background":!1},(t,n)=>ro({type:"progress",loaded:t,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),ir("The island could not load."),null));Fh(je);je.shadowMap.enabled=!0;je.shadowMap.type=Pf;var ur=!ba&&!$e.get("tier")&&!$e.has("capture")?await Mp({glContext:je.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,If=!!(ur&&ur.type==="BENCHMARK"&&ur.tier<=1),f5=If||!hr;hr||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");ur&&console.info(`gpu: ${ur.gpu||"?"} rank ${ur.tier} (${ur.type})${ur.fps?" (~"+ur.fps+" fps in the table)":""}${If?" - the light tier":""}`);var o2=!1,En=_m({renderer:je,q:$e,touchFirst:ba,dev:ht,knobs:ut,mirrorTarget:()=>Nn&&Nn.getRenderTarget(),onDprChange:()=>{o2&&xn.resize()},light:f5,hooks:{samples:e=>{let t=xn.samples;return xn.setSamples(e),t},kuwHalf:e=>{let t=xn.kuwaharaHalf;return xn.setKuwaharaHalf(e),t},bladeNear:e=>{let t=fl.value;return fl.value=e,Rl({near:e,far:Df.value,from:gi.value.x,to:gi.value.y,feet:zf.value}),t}}}),qe=En.memory,yn=En.TIER;window.TIER=yn;window.applyDpr=En.applyDpr;Object.assign(je.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});je.setDrawingBufferSize(innerWidth,innerHeight,En.fitDpr(En.dpr));addEventListener("resize",En.requestResize);je.toneMapping=Kf;je.outputColorSpace=mo;document.getElementById("app").appendChild(je.domElement);var Xe=new Ta;$e.has("noorder")||Bh(Je,je,Xe);var df=null,Oo=bh(),A5=dh(Xe,rn,ut,e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:gf?.from(e.position)?gf:null},()=>pf,Oo,e=>ut.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>df?.from(e.position)?df:null);Xe.background=new ft("#8b95ab");Xe.fog=new mA("#98a0b2",900,3400);var n2={value:null},dl={value:new J(.84,.242,.485).normalize()},Cf={value:1},wa=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+Hn)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);let t=await e.arrayBuffer(),o=new DataView(t).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o)).replace(/\0+$/,"")),s=(d,u)=>{let A=new Int16Array(t,u,d.count),c=new Float32Array(d.count);for(let l=0;l<d.count;l++)c[l]=A[l]/a.scale;return{N:d.N,x0:d.x0,z0:d.z0,cw:d.cw,ch:d.ch,h:c}},i=4+o,f=i+a.island.count*2;return{island:s(a.island,i),ground:s(a.ground,f),profile:a.profile}}).catch(e=>{throw ir("The island could not load."),e});df=Sh(wa.island);var va={...wa.profile,originalGround:wa.ground},Ro=Xu?td(wa.island,.02,{trunk:ia.trunk_base_world}):null,r2=va.offsets[xe.nodes.house],Ve={state:"idle",pending:!1,door:null,load:()=>{}},Xt={value:1};for(let e of Object.values(bc.views))for(let t of["eye","target"])e[t][1]+=r2;var xa=[],hl={value:new qn().load("./interior-warm.webp?v="+pn)};qe&&(hl.value.userData.halved=!0);xa.push(hl.value);hl.value.colorSpace=mo;var ml=$e.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,u5=!qe&&(!ml||ht||$e.has("capture")),dr=R1({scene:Xe,build:pn,phone:qe&&!(ht&&$e.get("phonesky")==="0"),visibleSun:dl,visibleSunOn:Cf,billow:u5,still:ml,halve:e=>{qe?Hi(e,1024):ht&&$e.get("sky")==="half"&&Hi(e,1024)}});xa.push(dr.panoTex);dr.billowTex&&xa.push(dr.billowTex);n2.value=dr.panoTex;window.SKY=dr;var a2=up({canvas:je.domElement}),{camera:Ke,controls:Sf,heroFov:s2,HORIZON:d5,applyHorizon:i2,LOOKAT:Mf,setCamMode:c2,restoreHero:Qf,restoreDefault:l2}=a2,Rf=e=>(...t)=>(Ea.release(),e(...t));window.LOOKAT=Rf(Mf);window.restoreHero=Rf(Qf);window.restoreDefault=Rf(l2);var{COLLIDE:yo,groundY:lo,registerBox:Hp,registerLine:h5,buildGroundGrid:m5,collideCamera:f2}=Dm({camera:Ke,grid:wa.island}),kf=np({groundY:lo});window.COLLIDE=yo;window.groundY=lo;var wn=zm({camera:Ke,controls:Sf,groundY:lo,locked:()=>Ve.pending,canvas:je.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),turnEl:document.getElementById("turn"),collideCamera:e=>{Ea.holds()||f2(e)},fov0:s2(innerWidth/innerHeight),touchFirst:ba,onHeroKey:()=>{Ea.release(),Qf()}});a2.bindFly(wn);var{FLY:bn,MOVE:hf,fly:A2,walk:u2}=wn;await new Promise(e=>setTimeout(e,0));var xs=$1({scene:Xe,camera:Ke,groundY:lo,still:ml,lightTier:qe});window.LIFE=xs;await new Promise(e=>setTimeout(e,0));var ll=tu({scene:Xe,camera:Ke,groundY:lo,obstacles:yo,still:ml,visitsAllowed:()=>!window.HOUSE_WALK?.walking&&!so?.busy&&ul.state==="done"});window.SONGBIRD=ll;window.MOVE=hf;var Ea=yp({camera:Ke,canvas:je.domElement,FLY:bn,groundY:lo,trunk:()=>yo.trunk,moving:()=>wn.KEYS.w||wn.KEYS.a||wn.KEYS.s||wn.KEYS.d||!!(hf.f||hf.r),enabled:()=>ul.state==="done"&&bn.on&&!Ve.pending,onChange:e=>document.body.classList.toggle("seated",e)});ht&&(window.OPENING=ul,window.SEAT=Ea);var ha=[],mi=[],on=[],mf,pf=[],gf=null,$c=null,vs=ua({at:38,back:32}),vf=ua({at:54,back:51}),d2=ua(qe?{at:45,back:40}:{at:90,back:80}),Ln=qe&&hr&&!$e.has("fulldetail")?[]:null,Ai=qe&&hr&&!$e.has("fulldetail"),ma=!qe&&hr&&!(ht&&$e.get("mirrorlod")==="0")?[]:null,p5=[.003,.01],xf=ma?ua({at:1/0,back:-1/0}):null,Tf=qe&&!$e.has("fullmeadow"),Fn=[],Nn=null,pi=null,h2=tc(2.45,va),{WIND:ko,Wind:bs,Grass:vn,Cloth:Et}=pp({islandTop:h2,clothWorkerUrl:new URL("./cloth-worker.js?v="+Hn,import.meta.url).href,syncCloth:$e.has("syncCloth"),field:qe?[96,48]:[160,80]}),m2=$m({wind:()=>bs,collide:yo,treeDrop:va.offsets[xe.nodes.tree],names:xe.substrings,build:pn});await m2.ready();var{Tree:kt,TREE_VOLUME:Zc,CROWN:pa,LEAF_CUTOUT:rf,LEAF_SHAPE_DECL:af,BARK_DECL:g5,BARK_SHAPE:v5,BARK_GIRTH:x5,LEAF_SHAPE:Np,bleedLeafAtlas:Pp,judgeTwigs:y5}=m2,w5=fetch("./tree-prune.bin?v="+pn).then(e=>e.ok?e.arrayBuffer():null).then(e=>e?ep(e):null).catch(e=>(console.warn("tree-prune.bin did not load; the crown keeps its pasted shoots",e),null)),Gp={value:new ft(.269,.1863,.1262)},Es=null,mn=Dh(qe?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),Df={value:qe?.06:.25},gi={value:new Fe(qe?6:5,qe?60:38)},fl={value:qe?.3:1},p2={value:qe?2.04:1e3},zf={value:qe?.46:0};Rl({near:fl.value,far:Df.value,from:gi.value.x,to:gi.value.y,feet:zf.value});var al=qe?zh({near:.6,far:.3,from:40,to:90}):null,Ar=qe?ua({at:80,back:65}):null,sl=qe?ua({at:1/0,back:-1/0}):null,ui=null;window.CROWN=pa;var zr={level:{value:.02}};th(Jp,zr.level);var el=new pt,Lt=dl,Ft={map:{value:null},matrix:{value:new tt},size:{value:new Fe(2048,2048)},on:{value:0},lite:{value:qe&&!$e.has("fulldetail")&&!(ht&&$e.get("shlite")==="0")?1:0}},g2={value:0},Al={value:1},_f={value:qe?.35:.25},vi={c:{value:new J},h:{value:new J(1,1,1)}},Lf=Yh(je,vi,{pairs:qe?7:10,reach:qe?4.2:5.4,thick:qe,sync:$e.has("capture")});$e.get("sward")==="0"&&(_t.on=!1);ht&&(window.SWARD_AT=Lf);var gn={c:{value:new vt(0,0,1,0)},half:{value:new Fe(0,0)},hc:{value:new vt(0,0,1,0)},hh:{value:new Fe(0,0)}};function E5(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],a=e.x+1.75,s=e.z+4.387,i=a*n[0]+s*n[1],f=a*o[0]+s*o[1],d=t.max.y-t.min.y,u=Math.min(1,Math.max(0,(e.y-t.min.y)/d)),A=(g,E,B)=>{let r=Math.min(1,Math.max(0,(B-g)/(E-g)));return r*r*(3-2*r)},c=i/6.87,l=f/4.63,m=g=>Math.min(1.2,Math.max(-1.2,g)),h=-.16*(1-c*c)*A(.45,1,u)+.045*Math.sin(c*5.1+1.3)*A(.4,.62,u),v=.055*u*(.6+.4*Math.sin(c*2.3+.7))*m(l),p=.04*u*(.6+.4*Math.sin(l*2.9+2.1))*m(c),w=o[0]*v+n[0]*p+.018*Math.sin(e.y*1.7+i*.9)*u,b=o[1]*v+n[1]*p+.018*Math.sin(e.y*1.3+f*1.1)*u;return new J(w,h,b)}var b5={value:Rr.points.slice(0,-1).map((e,t)=>new vt(...e,...Rr.points[t+1]))},B5=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${Vs}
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
  const float ISLAND_TOP = ${h2.toFixed(2)};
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
`,Up=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW;
`,I5=`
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
  #endif`,C5="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function da(e,t,n=!1,o=[1,1,1],a=!1,s=!1,i=!1,f=null){let[d,u,A]=o.map(c=>c.toFixed(4));t==="tree"&&f&&(e.defines=Object.assign(e.defines||{},{[f.__define]:""})),e.onBeforeCompile=c=>{if((t==="blade"||t==="tree")&&(c.uniforms.uGardenBrush=Ao()),c.uniforms.uWt=ko.t,t==="blade"&&(c.uniforms.uWindMean=ko.spd,c.uniforms.uGustDir=ko.gust,c.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+c.vertexShader),t==="tree"&&f)for(let[l,m]of Object.entries(f))l!=="__define"&&(c.uniforms[l]=m);c.uniforms.uMirror=g2,c.uniforms.uLod=Al,c.uniforms.uLodFar=Df,c.uniforms.uLodNear=fl,c.uniforms.uLodFeet=zf,c.uniforms.uLodRamp=gi,c.uniforms.uWidenMax=p2,c.uniforms.uMirrorKeep=_f,c.uniforms.uMirrorScale=LA,c.uniforms.uStepC=gn.c,c.uniforms.uStepHalf=gn.half,c.uniforms.uHouseC=gn.hc,c.uniforms.uHouseHalf=gn.hh,Ro&&(t==="blade"||t==="petal")&&(Object.assign(c.uniforms,Ro.uniforms),c.vertexShader=qs+ra+c.vertexShader,c.fragmentShader=qs+ra+c.fragmentShader),t==="tree"&&(c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(c.vertexShader=Cu+c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(c.vertexShader=ou+c.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*branchRotation(_bmeta,.55)*branchRotation(_smeta,.85)*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(c.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+c.vertexShader),t==="petal"&&n&&(c.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+c.vertexShader),t==="petal"&&s&&(c.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+c.fragmentShader.replace("#include <map_fragment>",""),c.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+c.vertexShader,c.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+c.vertexShader),t==="blade"&&a&&(c.vertexShader=`#define HAS_PHASE
#ifndef SWARD
attribute float _phase;
#endif
`+c.vertexShader),t==="blade"&&s&&i?(c.vertexShader=`#define HAS_ROOT
#define ROOT_REL
#ifndef SWARD
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#endif
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+c.vertexShader,c.uniforms.uRootC=vi.c,c.uniforms.uRootH=vi.h,c.vertexShader=c.vertexShader.replace("attribute float _height;",`#ifndef SWARD
attribute vec4 _height4;
#endif
#define _height (_height4.x)`).replace("#include <color_vertex>",`#ifdef SWARD
 swardPoint();
 vColor = swTint;
#else
#include <color_vertex>
#endif`),c.vertexShader=`#define SWARD_SCALE vec3(${d}, ${u}, ${A})
`+Vh+c.vertexShader,c.uniforms.uSward=_t.uniform):t==="blade"&&s&&(c.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+c.vertexShader),c.uniforms.uGrassLean=vn.uLean,c.uniforms.uGrassFlut=vn.uFlut,c.uniforms.uGrassTex=vn.uTex,c.uniforms.uGrassMin=vn.uMin,c.uniforms.uGrassSize=vn.uSize,c.uniforms.uTrunk=kt.uTrunk,c.uniforms.uBranch=kt.uBranch,c.uniforms.uTreeBase=kt.uBase,c.uniforms.uTreeH=kt.uHeight,c.uniforms.uFlutter=kt.uFlutter,c.uniforms.uTreeC=kt.uCentre,c.uniforms.uTreeW=kt.uWidth,c.uniforms.uLeafScale=mn.uniforms.uLeafScale,c.uniforms.uShMatrix=Ft.matrix,c.uniforms.uShMap=Ft.map,c.uniforms.uShSize=Ft.size,c.uniforms.uShOn=Ft.on,c.uniforms.uShLite=Ft.lite,(t==="blade"||t==="petal")&&(Object.assign(c.uniforms,kf.uniforms),c.vertexShader=`#define HAS_PART
`+rp()+c.vertexShader),t==="blade"&&(c.uniforms.uBladeSun=Lt,c.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+Up+c.vertexShader,c.fragmentShader=Up+`uniform vec3 uBladeSun;
`+c.fragmentShader),t!=="tree"&&(c.uniforms.uRearEntry=b5,c.uniforms.uRearEntryBounds={value:new vt(Math.min(...Rr.points.map(l=>l[0]))-.6,Math.min(...Rr.points.map(l=>l[1]))-.6,Math.max(...Rr.points.map(l=>l[0]))+.6,Math.max(...Rr.points.map(l=>l[1]))+.6)},c.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="petal"&&Ro?`
        #ifdef LOOK_GROUND
        vec2 rootDelta=vEntryRest-uTreeFoot;
        if(dot(rootDelta,rootDelta)<2.62) discard;
        if(groundMask(vEntryRest).r>.004 && footTraffic(vEntryRest).g>.128) discard;
        #endif
        #ifdef LOOK_LAWN


        if(fract(sin(dot(floor(vEntryRest*8.),vec2(12.99,78.23)))*43758.55) < .64*smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest))) discard;
        #endif
        `:""}
        ${t==="petal"?`${ZA}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),c.fragmentShader=No+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${I5}
         ${C5}
         `:""} { float msh = meadowShadow(); diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); }`)),c.vertexShader=B5+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${d}, ${u}, ${A}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${u};
        #endif
        transformed += _root3 / vec3(${d}, ${u}, ${A});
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
                   transformed+=right*(sign(uv.x-.5)*halfWidth)/vec3(${d},${u},${A});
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
                 vec2 dsp = dspW / vec2(${d}, ${A});`:`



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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${Ql[0].toFixed(1)}, ${Ql[1].toFixed(1)}, lodDist)), uLod);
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
                 transformed.x += fromRoot.x / ${d};
                 transformed.z += fromRoot.y / ${A};
                 #ifdef ROOT_REL
                 ${Kh}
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
                 vec2 dsp = dspW / vec2(${d}, ${A});`}
             transformed.x += dsp.x;
             transformed.z += dsp.y;`}
        vShCoord = uShMatrix * vec4((modelMatrix * vec4(transformed, 1.0)).xyz + vec3(shDab.x, 0., shDab.y), 1.0);
        #ifdef BLADE_NEAR
        vBladeW = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vBladeSide = float(gl_VertexID & 1);
        vBladeNear = uMirror < 0.5 ? 1.0 - smoothstep(2.8, 6.4, distance(cameraPosition, vBladeW)) : 0.0;
        #endif
      }`)},(t==="blade"||t==="petal"&&s)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}function S5(e,t,n){let o=e.geometry,a=o.attributes._height,s=o.attributes.position;if(a&&!o.userData.bladeRestBaked){let f=e.matrixWorld.elements,d=s.count,u=[];for(let v=0;v<8;v++){let p=t[v],w=t[v+1];u.push(p&&w?[p[0],p[1],w[0],w[1]]:[0,0,0,0])}let A=(v,p,w)=>{let b=Math.min(Math.max((w-v)/(p-v),0),1);return b*b*(3-2*b)},c=1/n.y,l=performance.now(),m=s.array,h=a.array;for(let v=0;v<d;v++){let p=m[v*3],w=m[v*3+1],b=m[v*3+2],g=f[0]*p+f[4]*w+f[8]*b+f[12],E=f[2]*p+f[6]*w+f[10]*b+f[14],B=Math.min(Math.max(h[v],0),1),r=1e3;for(let[R,_,L,F]of u){let z=L-R,D=F-_,U=Math.min(Math.max(((g-R)*z+(E-_)*D)/Math.max(z*z+D*D,1e-5),0),1),G=g-(R+U*z),H=E-(_+U*D);r=Math.min(r,Math.hypot(G,H))}let x=1-A(.3,1.05,r),y=B*.72*.78*x;B*=1-.78*x;let I=g+1.75014,S=E+4.38657,Q=I*.6436-S*.7654,T=-I*.7654-S*.6436,M=Math.max(Math.abs(Q)-6.45,0),k=Math.max(Math.abs(T)-4.26,0),C=1-A(.25,2.4,Math.hypot(M,k));y+=B*.72*.43*C,B*=1-.43*C,m[v*3+1]=w-y*c,h[v]=B}s.needsUpdate=!0,a.needsUpdate=!0,o.userData.bladeRestBaked=!0,console.info(`blades: rest-pose corridor + foundation baked into ${d} verts in ${(performance.now()-l).toFixed(0)} ms`)}for(let f of["normal","uv","_flower_flex"])o.attributes[f]&&o.deleteAttribute(f);let i=o.attributes.color;if(i&&i.array instanceof Float32Array){let f=new Uint8Array(i.count*i.itemSize);for(let d=0;d<f.length;d++)f[d]=Math.round(Math.min(Math.max(i.array[d],0),1)*255);o.setAttribute("color",new He(f,i.itemSize,!0))}}function M5(e){let t=e.geometry.userData.bladeChunks,n=e.geometry.index;if(!t||t.length<2||!n)return[e];let o=e.geometry,a=o.attributes.position,s=n.array,i=new J,f=t.map(u=>{let A=new at;for(let[l,m]of Object.entries(o.attributes))A.setAttribute(l,m);A.setIndex(new He(s.subarray(u.start,u.start+u.count),1));let c=new pt;if(o.userData.meadowRepack&&u.min&&u.max)c.min.set(...u.min).divide(e.scale),c.max.set(...u.max).divide(e.scale);else for(let l=u.start;l<u.start+u.count;l++)c.expandByPoint(i.fromBufferAttribute(a,s[l]));return A.boundingBox=c,A.boundingSphere=c.getBoundingSphere(new Ot),A.userData=o.userData,A});e.geometry=f[0],o.setIndex(null);for(let u of Object.keys(o.attributes))o.deleteAttribute(u);let d=[e];for(let u=1;u<f.length;u++){let A=new Ie(f[u],e.material);A.name=e.name+"_c"+u,A.userData=e.userData,A.castShadow=e.castShadow,A.receiveShadow=e.receiveShadow,e.parent.add(A),A.position.copy(e.position),A.quaternion.copy(e.quaternion),A.scale.copy(e.scale),ha.push(A),d.push(A)}return console.info(`blades: split into ${f.length} frustum-culled chunks`),d}async function Wp(e){let t=performance.now(),n=await Hd(e,tn);return ht&&(Ye.bake=Ye.bake||[]).push([e.name,Math.round(performance.now()-t)]),n}var xi=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));ya.useWorkers?.(xi);var yf=1,Q5=()=>{yf++===0&&ya.useWorkers?.(xi);let e=!0;return()=>{e&&--yf===0&&ya.useWorkers?.(0),e=!1}},v2=new MessageChannel,x2=[];v2.port1.onmessage=()=>x2.shift()();var hn=()=>new Promise(e=>{x2.push(e),v2.port2.postMessage(0)}),wf=0,tn=async e=>{performance.now()-wf<4||(e&&ro(e),await hn(),wf=performance.now())},Ye={t0:l5};if(ht){let e=(t,n,o)=>{let a=t[n];a&&(t[n]=function(...s){let i=performance.now();Ye[o+"First"]||(Ye[o+"First"]=i),Ye[o+"N"]=(Ye[o+"N"]||0)+1;let f=a.apply(this,s);return f&&f.then?f.then(d=>(Ye[o+"Last"]=performance.now(),d)):f})};e(ya,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var ys=new zi().setMeshoptDecoder(ya),ga=/island_world_phone/.test($p)?new fa().setWorkerLimit(xi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(je):null;ga&&(ys.setKTX2Loader(ga),ga.init());var $t=$e.get("fish")!=="0"?Iu({scene:Xe,time:ko.t,light:e=>fn(e,Lt,Ft,Xt)}):null;$t&&on.push($t.group);var Ef=[],sf=[],so=null,il=await t2;t2=null;ro({type:"stage",stage:"decoding"});Ye.fetched=performance.now();var R5=ht&&$e.has("meadowrest")&&!Bf&&!Tf,y2=()=>Promise.all([Ni({url:i5,abs:Zp,cache:"background"},()=>{}),R5?Ni({url:c5,abs:e2,cache:"background"},()=>{}):null]);async function Op([e,t],n){Ye.meadowFetched=performance.now();let o={rest:t,twins:t?0:Tf?z0:65536,workerUrl:new URL("./meadow-worker.js?v="+Hn,import.meta.url).href,workers:n},a=Bf?ys:new zi().register(s=>o.plugin=new Gc(s,o));try{let s=await a.parseAsync(e,"./");return o.plugin&&(Ye.meadowDecode=Math.round(o.plugin.ms)),Ye.meadowParsed=performance.now(),s}finally{o.rest=null}}var tl,ws=il&&y2();ws&&ws.catch(()=>{});il&&ys.parse(il,"./",async e=>{il=null,Ye.parsed=performance.now(),!Bf&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!$e.has("interior")&&!navigator.connection?.saveData&&(tl=ws.then(r=>Op(r,1)),tl.catch(()=>{}),ws=null),await s5,ro({type:"stage",stage:"building",frac:0}),await hn();let t=e.scene;e=null,nu(t,Je,va);let n=t.getObjectByName(xe.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,a=new Map;{let r=[];t.traverse(x=>{x.isMesh&&x.userData.lodOf!==void 0&&r.push(x)});for(let x of r){let y=a.get(x.userData.lodOf)||{};y[x.userData.lodLevel]=x.geometry.index,a.set(x.userData.lodOf,y),x.removeFromParent()}r.length&&console.info(`phone levels: ${a.size} meshes baked in the file - no simplifier`)}let s=r=>{let x=r;for(;x.parent;)x=x.parent;return x},i=async r=>{if(!r.isMesh)return;let x=r.geometry.userData&&r.geometry.userData.quant;if(x&&!r.geometry.userData.dequantized){r.geometry.userData.dequantized=!0;let N=performance.now();for(let[V,O]of Object.entries(x)){let Y=performance.now(),te=V==="POSITION"?"position":V==="TEXCOORD_0"?"uv":V.startsWith("TEXCOORD_")?"uv"+V.slice(9):V.toLowerCase(),ee=r.geometry.attributes[te];if(!ee)continue;let ae=ee.isInterleavedBufferAttribute?ee.data.array:ee.array;if(!(ae instanceof Int16Array))continue;if(Wm.has(V)){r.geometry.setAttribute(te+"q",ee),r.geometry.deleteAttribute(te),(r.geometry.userData.quantGpu=r.geometry.userData.quantGpu||{})[te]={c:O.c.slice(),h:O.h.slice()};continue}let oe=ee.itemSize,Z=ee.count,$=new Float32Array(Z*oe),me=ee.isInterleavedBufferAttribute?ee.data.stride:oe,he=ee.isInterleavedBufferAttribute?ee.offset:0,ue=O.c,ge=O.h.map(le=>le/32767);for(let le=0;le<Z;le+=16384){le&&await tn();let Me=Math.min(Z,le+16384);for(let De=le,ke=he+le*me;De<Me;De++,ke+=me)for(let se=0;se<oe;se++){let pe=ae[ke+se];$[De*oe+se]=ue[se]+ge[se]*(pe<-32767?-32767:pe)}}r.geometry.setAttribute(te,new He($,oe)),ht&&(Ye.dequantDetail=Ye.dequantDetail||[]).push([r.name,V,+(performance.now()-Y).toFixed(1),ee.isInterleavedBufferAttribute?"IL":"BA"])}let W=r.material?.name;if(W===xe.materials.houseRoofBoards&&zu(r.geometry.attributes.position),W===xe.materials.houseRoofBoards&&(Sd(r.geometry),Cd(r.geometry)),(W===xe.materials.houseRoofBoards||W===xe.materials.houseRoofEdgeTrim||W?.startsWith(xe.prefixes.housePlaster))&&Id(r.geometry.attributes.position),W?.startsWith(xe.prefixes.housePlaster)){let V=_d(r.geometry);ht&&V&&(Ye.posts=V),zd(r.geometry,He)}let q=performance.now();r.geometry.boundingBox=null,r.geometry.boundingSphere=null,r.geometry.attributes._tree_id||r.geometry.computeBoundingSphere(),ht&&(Ye.dequant=Ye.dequant||[]).push([r.name,Math.round(performance.now()-N),"sphere",Math.round(performance.now()-q)])}if(r.geometry.attributes._tree_id&&await Om(r.geometry,s(r),tn),r.name.startsWith(xe.prefixes.treeTable)){r.visible=!1;return}if(r.name.includes(xe.substrings.clothes)){let N=r.geometry.attributes.normal;if(N&&!(N.array instanceof Float32Array)){let W=new Float32Array(N.count*3);for(let q=0;q<N.count;q++)for(let V=0;V<3;V++)W[q*3+V]=N.getComponent(q,V);r.geometry.setAttribute("normal",new He(W,3))}}if(r.name.includes(xe.substrings.bench)){r.position.set(26.8,r.position.y,-2.3),r.updateWorldMatrix(!0,!1),r.geometry.dispose();let N=r.matrixWorld.elements,W=r.scale;r.geometry=Qu(W,qe,(q,V)=>lo(N[0]*q/W.x+N[8]*V/W.z+N[12],N[2]*q/W.x+N[10]*V/W.z+N[14])-N[13])}r.name.includes(xe.substrings.clothes)&&lh(r,lo),r.material?.name===xe.materials.pier&&(r.geometry.dispose(),r.geometry=ih(qe)),r.material?.name===xe.materials.boat&&(r.geometry.dispose(),r.geometry=Zd(qe));let y=r.material,I=y&&(y.emissiveMap||y.map)||null;I&&(I.colorSpace=mo,r.userData.uniformPlaster=!!y?.name?.startsWith(xe.prefixes.housePlaster),y?.name?.startsWith(xe.prefixes.housePart)&&(I.anisotropy=Math.min(8,je.capabilities.getMaxAnisotropy()))),oo.has("warp")&&y?.name?.startsWith(xe.prefixes.housePart)&&(r.userData.houseWarp=!0,r.updateWorldMatrix(!0,!1),r.geometry.boundingBox||r.geometry.computeBoundingBox(),el.union(r.geometry.boundingBox.clone().applyMatrix4(r.matrixWorld))),r.geometry.attributes.color_1&&(r.geometry.setAttribute("color",r.geometry.attributes.color_1),r.geometry.deleteAttribute("color_1"));let S=!!r.geometry.attributes.color,Q=!!y?.name?.includes(xe.substrings.bark),T=!!y?.name?.includes(xe.substrings.leaf),M=!!y?.name?.endsWith(xe.substrings.oil)&&(Q||T);M&&T&&!oo.has("tree")&&(I=ru());let k=T,C=!k&&y&&y.name&&y.name.includes(xe.substrings.petal);if(r.name===xe.nodes.water){pi=Um({renderer:je,camera:Ke,scene:Xe,memoryTier:qe,time:ko.t,shadow:Ft,boatWaterline:Jp,sun:Lt,dev:ht&&$e.get("wdev")?$e.get("wdev").split(","):[],ground:Ro,mirror:{MIRROR:g2,MIRROR_KEEP:_f,LOD:Al,knobs:ut,applyBladeLod:kl,skip:Fn,leaf:mn,holdFrame:()=>(bf&1)===1,lods:Ar||xf}}),Nn=pi.mesh,xs.setRipples(pi.ripples),r.visible=!1;return}let R=new it({map:I,vertexColors:k||Q?S:S&&!I,side:lt,fog:!0});R.name=y?.name||"",y?.name===xe.materials.pier&&ch(R,zr.level),y?.name===xe.materials.housePaintRetint&&R.color.setRGB(.86,.82,.76),y?.userData.tint&&R.color.setRGB(...y.userData.tint),y?.name===xe.materials.houseRearDoor&&R.color.setRGB(4.5,2.9,1.9);let _=y?.name===xe.materials.housePaintRetint||y?.name===xe.materials.houseRearDoor;if((_||y?.name?.startsWith(xe.prefixes.houseWindow)&&r.geometry.attributes.position.count===4)&&(r.geometry.boundingBox||r.geometry.computeBoundingBox(),Pu(r.geometry.boundingBox,_)),y?.name===xe.materials.houseRearDoor){let N=r.geometry.attributes.uv;for(let W=0;W<N.count;W++)N.setX(W,1-N.getX(W));N.needsUpdate=!0}if(_&&Vu(R,Vn[y.name===xe.materials.houseRearDoor?1:0]),(y?.name===xe.materials.boat||y?.name===xe.materials.rope)&&nh(R,r,y.name===xe.materials.rope),!I&&!S&&y&&R.color.copy(y.emissive&&y.emissive.getHex()?y.emissive:y.color),(C||k)&&(r.renderOrder=1),k&&(r.userData.treeCards=!0),Q&&(r.userData.treeBark=!0),k&&(R.alphaTest=.5,R.transparent=!1,S||console.warn("tree cards: no COLOR_0 in the GLB - the per-card tint is missing (re-run scripts/export_web.sh)"),I||console.warn("tree cards: no atlas texture in the GLB")),y?.name?.startsWith(xe.prefixes.houseWindow)){r.geometry.boundingBox||r.geometry.computeBoundingBox();let N=b1(r.geometry.boundingBox);r.geometry.attributes.position.count>4&&(R.polygonOffset=!0,R.polygonOffsetFactor=1,R.polygonOffsetUnits=0),R.onBeforeCompile=W=>{W.uniforms.uWindowSky=n2,W.uniforms.uSkyShift=dr.shift,W.uniforms.uSkyNear=dr.near,W.uniforms.uVisibleSun=dl,W.uniforms.uVisibleSunOn=Cf;let q=bc.materials[y.name]||{reflection:1,blur:1};W.uniforms.uGlazing={value:new Fe(q.reflection,q.blur)},W.uniforms.uRoomPaint=hl,W.uniforms.uDrape={value:N},W.uniforms.uRoomSettings={value:new Fe(q.interior||0,q.roomVariation||0)},W.uniforms.uBlindOpening={value:q.blindOpening||0},W.uniforms.uFrontDaylight={value:q.frontDaylight||0},W.uniforms.uRoomSun=Lt,W.uniforms.uFrontGlazing={value:q.frontGlazing||0},W.uniforms.uSideCurtains={value:q.sideCurtains||0},W.uniforms.uGlazingLift={value:q.lift||0},W.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+W.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),W.fragmentShader=ji+Pl+Gl+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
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







            vec3 dir=-eye, p0=vec3((2.*xr-1.)/1.6,(2.*yUp-1.)/1.6,0.);
            vec3 dIn=vec3(dot(dir,acrossW)/(1.6*.425),dir.y/(1.6*.575),max(dot(eye,n),.05)/2.6);

            vec3 tb=(1.-sign(dIn)*p0)/max(abs(dIn),vec3(.00001)); float tHit=min(min(tb.x,tb.y),1./dIn.z);
            vec3 hit=p0+dIn*tHit;
            vec2 sc=1./(1.+hit.z*(1./vec2(.86,.60)-1.));
            vec2 roomUv=vec2(.43+hit.x*sc.x*(hit.x>0.?.57:.43),.75+hit.y*sc.y*(hit.y>0.?.25:.75));
            vec3 roomC=texture2D(uRoomPaint,clamp(roomUv,vec2(.01),vec2(.99))).rgb*(.32+.14*wid);


            float openSky=(1.-.54*hit.z)*(.46+.54*yUp);
            float spill=max(0.,facing)*(1.-max(jamb,lintel))*(1.-.68*hit.z);
            roomC *= 1.22+.45*openSky+.33*spill;
            roomC += vec3(.041,.053,.063)*openSky+vec3(.062,.044,.023)*spill*(1.-yUp);
            ${B1}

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
          #include <opaque_fragment>`)},R.customProgramCacheKey=()=>"painted-window-glass-v368b"}r.userData.uniformPlaster&&bd(R,Je,d0,Lt,Ft,No,Xt);let L=!!y?.name?.startsWith(xe.prefixes.houseChimney),F=!!y?.name?.startsWith(xe.prefixes.houseFlashing);(L||F)&&Yu(R,Je,Lt,Ft,No,Xt,F);let z=r.name.includes(xe.substrings.bench);z&&ku(R,Lt,Ft,No,Xt);let D=!!y?.name?.startsWith(xe.prefixes.houseGarden);if(D&&lc(R,Lt,Ft,No,Xt,null,y.name===xe.materials.doorStep),y?.name?.startsWith(xe.materials.houseSillFlowers)&&(r.visible=!1),r.material=R,r.userData.basic=R,r.userData.oilTree=M,r.userData.keepPainted=D||z||L||F||r.userData.uniformPlaster||S&&!I||C||!M&&(Q||T),ha.push(r),rd(r.name,y?.name)){if(r.castShadow=!(qe&&(Q||r.name.includes(xe.substrings.clothes))),r.receiveShadow=!0,qe&&(Q||r.name.includes(xe.substrings.clothes))&&Fn.push(r),qe&&Q&&(r.userData.lightenRatio=.1,r.userData.lightenError=.06),qe&&r.name.includes(xe.substrings.clothes)&&(r.userData.lightenRatio=.3),r.name.includes(xe.substrings.house)?(Hp(r,yo.pad,"house"),Ea.addOccluder(r)):r.name.includes(xe.substrings.bench)&&Hp(r,1.9),r.name.includes(xe.substrings.bench)){let N=new J(1,0,0).transformDirection(r.matrixWorld),W=new J(0,0,1).transformDirection(r.matrixWorld),q=r.geometry.boundingBox.getCenter(new J).applyMatrix4(r.matrixWorld),V=r.geometry.attributes.position,O=new J,Y=-1e9;for(let ee=0;ee<V.count;ee++)Y=Math.max(Y,O.fromBufferAttribute(V,ee).applyMatrix4(r.matrixWorld).y);let te=new Map;for(let ee=0;ee<V.count;ee++){if(O.fromBufferAttribute(V,ee).applyMatrix4(r.matrixWorld),O.y<Y-.12)continue;let ae=O.clone().sub(q).dot(N),oe=Math.round(ae/.05),Z=te.get(oe);(!Z||O.y>Z.y)&&te.set(oe,{a:oe*.05,y:O.y,f:O.clone().sub(q).dot(W)})}ll.setPerch({c:q,along:N,front:W,bins:[...te.values()].sort((ee,ae)=>ee.a-ae.a)})}else r.name.includes(xe.substrings.clothes)&&h5(r,1.8);r.name.includes(xe.substrings.bench)&&Ea.addBench(r)}else r.receiveShadow=!0;if(M&&T&&(r.receiveShadow=!0),r.name===xe.nodes.meadow||r.parent?.name===xe.nodes.meadow){let Re=function(de,Ne){let Pe=1/0,nt=1/0,Oe=1/0,mt=-1/0,dt=-1/0,Pt=-1/0;for(let At=de*3;At<Ne*3;At+=3){let ct=ze[At],wo=ze[At+1],Kt=ze[At+2];Pe=Math.min(Pe,ct),nt=Math.min(nt,wo),Oe=Math.min(Oe,Kt),mt=Math.max(mt,ct),dt=Math.max(dt,wo),Pt=Math.max(Pt,Kt)}return{min:[Pe,nt,Oe],max:[mt,dt,Pt]}},N=s(r).getObjectByName(xe.nodes.meadowTable),W=N&&(N.geometry||N.children[0]?.geometry);if(!W){console.warn("meadow repack: no WEB_meadow_table");return}let q=r.geometry,V=q.userData||{};ro({type:"stage",stage:"expanding"});let O=V.patterns||[],Y={root:W.attributes.position,col:W.attributes.color||null,ph:W.attributes._phase,cnt:W.attributes._count,pat:W.attributes._pattern},te=!!q.attributes.color,ee=Y.root.count,ae=q.attributes.position.count,oe=performance.now();N.updateWorldMatrix(!0,!1);let Z=(N.geometry?N:N.children[0]).matrixWorld,$=new J,me=O.map(de=>de.length/3),he=O.map(de=>de.join()===_i?zA:de),ue=id(q,r.scale,o,Ro,$t?.footprint),ge=Tf,{fileStart:le,bph:Me,capacity:De}=await fm(Y.cnt,Y.ph,ge,tn),ke=new Int16Array(De*4),se=te?null:new Uint8Array(De*3),pe=new Uint16Array(De),re=0,ie=O.map(de=>Uh(Math.max(...de)+1,de,_i)),Ce=[],Se=[],Be=new Uint32Array(ee+1),ze=new Float32Array(ee*3);for(let de=0;de<ee;de++){(de&16383)===0&&de&&await tn({type:"stage",stage:"expanding",frac:.6*de/ee});let Ne=Math.round(Y.root.getX(de)*32767),Pe=Math.round(Y.root.getY(de)*32767),nt=Math.round(Y.root.getZ(de)*32767);$.set(Ne,Pe,nt).divideScalar(32767).applyMatrix4(Z),ze[de*3]=$.x,ze[de*3+1]=$.y,ze[de*3+2]=$.z;let Oe=le[de+1]-le[de],mt=Me[de];if(Be[de]=re,Me[de]=mt===65535?0:mt,ge&&Me[de]>=z0)continue;let dt=ue($.x,$.y,$.z,le[de],Oe,Me[de]/65535),Pt=dt?Oe:ge?0:Oe&1;if(!Pt)continue;let At=dt?sd($.x,$.y,$.z,o,lo,q.attributes.position,le[de],r.scale):0,ct=Pe+Math.round(At*(32767/Z.elements[5]));dt&&ie[Y.pat.getX(de)]&&(Ce.push(re),Se.push(Oe),Wh(q.attributes.position,le[de],Oe,$.y,lo($.x,$.z),r.scale));let wo=Gh(dt,Oe===8&&O[Y.pat.getX(de)]?.join()===_i);for(let Kt=0;Kt<Pt;Kt++){let ho=(re+Kt)*4;ke[ho]=Ne,ke[ho+1]=ct,ke[ho+2]=nt,ke[ho+3]=wo,pe[re+Kt]=mt}if(se){let Kt=Math.round(Y.col.getX(de)*255),ho=Math.round(Y.col.getY(de)*255),_r=Math.round(Y.col.getZ(de)*255);for(let qo=0;qo<Pt;qo++)se[(re+qo)*3]=Kt,se[(re+qo)*3+1]=ho,se[(re+qo)*3+2]=_r}re+=Pt}Be[ee]=re,le[ee]!==ae&&console.warn("meadow repack: vertex count mismatch",le[ee],ae);let ne=de=>Be[de+1]>Be[de]&&ke[Be[de]*4+3]!==0;{let de=new J,Ne=new eo,Pe=new J;Z.decompose(de,Ne,Pe),Math.abs(Ne.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),vi.c.value.copy(de),vi.h.value.copy(Pe)}q.attributes._height&&!q.attributes._height4&&(q.setAttribute("_height4",q.attributes._height),q.deleteAttribute("_height"));let ve={},Ae=de=>{let Ne=de.isInterleavedBufferAttribute?de.data.array:de.array,Pe=de.itemSize,nt=de.isInterleavedBufferAttribute?de.data.stride:Pe,Oe=de.isInterleavedBufferAttribute?de.offset:0,mt=new Ne.constructor(re*Pe);for(let dt=0;dt<ee;dt++){let Pt=Be[dt+1]-Be[dt];if(!Pt)continue;let At=Be[dt]*Pe,ct=le[dt]*nt+Oe;for(let wo=0;wo<Pt;wo++,At+=Pe,ct+=nt)for(let Kt=0;Kt<Pe;Kt++)mt[At+Kt]=Ne[ct+Kt]}return new He(mt,Pe,de.normalized)},Qe=await Am(q.attributes,Be,le,tn,!ge);if(Qe)ve.position=Qe.position,Oh(Qe.position.array,Ce,Se);else for(let[de,Ne]of Object.entries(q.attributes))ve[de]=re<ae?Ae(Ne):Ne;ge&&await tn(),ve._root3q=new He(ke.subarray(0,re*4),4,!0),ve._phase=new He(pe.subarray(0,re),1,!0),se&&(ve.color=new He(se.subarray(0,re*3),3,!0));let K=(de,Ne,Pe)=>de.isInterleavedBufferAttribute?new On(de.data,de.itemSize,de.offset+Ne*de.data.stride,de.normalized):new He(de.array.subarray(Ne*de.itemSize,Pe*de.itemSize),de.itemSize,de.normalized),fe=W.userData||{},be=fh(ve,Be,r.scale,Z,p2.value,ut),Te=fe.bladeChunks&&fe.bladeChunks.length?fe.bladeChunks:[{bladeStart:0,bladeCount:ee}],ot=[];for(let de=0;de<Te.length;de++){let Ne=Te[de],Pe=Ne.bladeStart+Ne.bladeCount,{min:nt,max:Oe}=Re(Ne.bladeStart,Pe),mt=Ne.max?[0,1,2].map(ct=>Math.max(Ne.max[ct]-Oe[ct],nt[ct]-Ne.min[ct],0)):[1,1,1],dt=Math.ceil(Ne.bladeCount/4),Pt=ge?Be:le,At=Ne.bladeStart;for(;At<Pe;){let ct=At,wo=0;for(;ct<Pe&&ct-At<dt;){let bt=Pt[ct+1]-Pt[ct];if(wo+bt>65535)break;wo+=bt,ct++}ct===At&&(ct=At+1);let Kt=1048576,ho=be(At,ct),{tileOf:_r}=ho,qo=new Float64Array(ct-At),Eo=0,Bn=0,mr=0;for(let bt=At;bt<ct;bt++)ne(bt)&&(qo[Eo++]=(_r[bt-At]*65536+Me[bt])*Kt+(bt-At),Bn+=me[Y.pat.getX(bt)]||0,mr+=he[Y.pat.getX(bt)]?.length||0);qo.subarray(0,Eo).sort();let Ba=new Uint16Array(Bn*3+mr),Ia=new Float32Array(Eo),Ca=new Uint32Array(Eo),yi=new Uint32Array(Eo),Bs=Bn*3,Is=Be[At],Pn=Be[ct],Cs=0,Sa=0,Ss=Bs;ho.first=new Uint32Array(ho.groups[0].length+1).fill(Eo),delete ho.tileOf;for(let bt=0;bt<Eo;bt++){let j=At+qo[bt]%Kt,X=Me[j];for(;Sa<=_r[j-At];)ho.first[Sa++]=bt;let ce=O[Y.pat.getX(j)],we=Be[j]-Is;for(let Le=0;Le<ce.length;Le++)Ba[Cs++]=we+ce[Le];Ia[bt]=Math.fround(X/65535),Ca[bt]=Cs;let Ee=he[Y.pat.getX(j)];for(let Le=0;Le<Ee.length;Le++)Ba[Ss++]=we+Ee[Le];yi[bt]=Ss}let{min:wi,max:Ei}=Re(At,ct);for(let bt=0;bt<3;bt++)wi[bt]-=mt[bt],Ei[bt]+=mt[bt];ot.push({vA:Is,vB:Pn,index:Ba,min:wi,max:Ei,lodR1:Ia,lodEnd:Ca,slimEnd:yi,whole:Bs,cells:ho}),At=ct}await tn({type:"stage",stage:"expanding",frac:.6+.4*(de+1)/Te.length})}N.removeFromParent(),W.dispose(),Ye.meadow=performance.now(),console.info(`meadow repack: ${ee} blades, ${re+" of "+ae+(ge?" verts (phone: half the blades)":" verts")}, ${O.length} patterns, ${ot.length} sub-chunks (uint16) expanded in ${(performance.now()-oe).toFixed(0)} ms`),r.updateWorldMatrix(!0,!1);let Ue=new J;r.matrixWorld.decompose(new J,new eo,Ue),R.vertexColors=!0,R.needsUpdate=!0,da(R,"blade",!0,Ue.toArray(),!0,!0,!0);let et=[];ot.forEach((de,Ne)=>{let Pe=new at;for(let[mt,dt]of Object.entries(ve))Pe.setAttribute(mt,K(dt,de.vA,de.vB));Qe&&Qe.paint(Pe,de.vA,de.vB),Pe.setIndex(new He(de.index,1)),de.index=null;let nt=new pt;nt.min.set(...de.min).divide(r.scale),nt.max.set(...de.max).divide(r.scale),Pe.boundingBox=nt,Pe.boundingSphere=nt.getBoundingSphere(new Ot),Pe.userData=q.userData;let Oe;Ne===0?(Oe=r,r.geometry=Pe):(Oe=new Ie(Pe,r.material),Oe.name=r.name+"_c"+Ne,Oe.userData=r.userData,Oe.castShadow=r.castShadow,Oe.receiveShadow=r.receiveShadow,r.parent.add(Oe),Oe.position.copy(r.position),Oe.quaternion.copy(r.quaternion),Oe.scale.copy(r.scale),ha.push(Oe)),et.push(Oe),rn.push({mesh:Oe,c:de})}),q.dispose(),console.info(`blades: ${et.length} frustum-culled sub-chunks`),r.userData.keepPainted=!0,r.userData.shadowRole={material:y?.name,cast:!1,receive:!0,response:"meadow"};return}if(r.name===xe.nodes.meadowTable||r.parent?.name===xe.nodes.meadowTable){r.visible=!1;return}let U=(y?.name||"").startsWith(xe.prefixes.housePart);if(S&&!I&&!D&&!U){r.updateWorldMatrix(!0,!1);let N=new J;r.matrixWorld.decompose(new J,new eo,N),S5(r,Rr.points,N),da(R,"blade",!!r.geometry.attributes._height,N.toArray(),!!r.geometry.attributes._phase,!!r.geometry.attributes._root),r.geometry.attributes._root||console.warn("meadow: no _root attribute - blade LOD inactive (run scripts/optimize_glb.sh)"),M5(r),r.geometry.attributes._phase||console.warn("meadow: no _phase attribute in the GLB - blades fall back to a patch-scale pseudo-random (re-export for per-blade wind)")}else if(C){r.updateWorldMatrix(!0,!1);let N=new J;r.matrixWorld.decompose(new J,new eo,N);let W=await $A(r,tn);if(W){if(R.map=null,R.transparent=!1,da(R,"petal",!0,N.toArray(),!1,!0),al){let V=r.geometry.attributes._flower_root;al.attach(r,O=>{let Y=Math.sin(V.getX(O)*12.9898+V.getZ(O)*78.233)*43758.5453;return Y-Math.floor(Y)})}r.castShadow=!1;let q=XA(r,W,!!al);q&&(mi.push(q),ha.push(...q.meshes)),qe&&Fn.push(r,...q?.meshes||[])}else R.alphaTest=.5,R.forceSinglePass=!0}else if(r.parent&&r.parent.name===xe.nodes.island&&I&&!C){if(Ro){let N=ld(r,o,wa.island,zr.level.value);fn(N.material,Lt,Ft,Xt,{leafy:!0}),Xe.add(N),on.push(N)}$t&&$t.sampleGround(r),yo.grid||setTimeout(()=>{yo.grid||m5(r)},1500)}else if(r.name===xe.nodes.tree||Q){let N=await Wp(r);kt.init(N),Ef.push(r);{let V=r.geometry.attributes.position,O=N.min.y+.04*(N.max.y-N.min.y),Y=0,te=0,ee=0;for(let ae=0;ae<V.count;ae++)V.getY(ae)<=O&&(Y+=V.getX(ae),te+=V.getZ(ae),ee++);yo.trunk={x:ee?Y/ee:kt.cx,z:ee?te/ee:kt.cz,r:2.2,top:kt.base+.55*kt.height},console.log(`tree: root (${yo.trunk.x.toFixed(2)}, ${yo.trunk.z.toFixed(2)}) from ${ee} verts, crown centre (${kt.cx.toFixed(2)}, ${kt.cz.toFixed(2)}), ${kt.height.toFixed(1)} m tall`)}let W=K0(r.geometry);da(R,"tree",!1,[1,1,1],!1,!1,!1,W);let q=new Wr({depthPacking:Ur,side:lt});if(da(q,"tree",!1,[1,1,1],!1,!1,!1,W),q.customProgramCacheKey=()=>"wood-depth-v166",Q&&en(r.geometry,"_sroot")){let V=(O,Y)=>{let te=O.onBeforeCompile;O.onBeforeCompile=ee=>{te&&te(ee),ee.uniforms.uCrownMask=pa.mask,ee.uniforms.uCrownBox=pa.box,ee.uniforms.uLeafKeep=mn.uniforms.uLeafKeep,ee.uniforms.uBarkFlat=Gp,ee.vertexShader=af+g5+ee.vertexShader.replace("#include <project_vertex>",v5+x5+"#include <project_vertex>"),Y&&(ee.fragmentShader=`uniform vec3 uBarkFlat; varying float vGirth;
`+Jm+ee.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`+Xm))}};V(R,!0),V(q,!1),q.customProgramCacheKey=()=>"wood-depth-v346"}r.customDepthMaterial=q}else if(k){let N=await Wp(r);kt.init(N),Ef.push(r);let W=K0(r.geometry);da(R,"tree",en(r.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,W),M&&T&&Pp(I);let q=R.onBeforeCompile;if(R.onBeforeCompile=V=>{if(q&&q(V),M){V.uniforms.uOilSun=Lt,V.uniforms.uOilLive=Xt,V.uniforms.uCanopyC=Zc.centers,V.uniforms.uCanopyR=Zc.radii,V.uniforms.uCanopyRight=Zc.right,V.uniforms.uCanopyDepth=Zc.depth;let O=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
`,te=en(r.geometry,"_leaf_pivot")?Np:"";te&&(V.uniforms.uCrownMask=pa.mask,V.uniforms.uCrownBox=pa.box,V.uniforms.uLeafKeep=mn.uniforms.uLeafKeep);let ee=en(r.geometry,"_leaf_seed");V.vertexShader=Y+(te?af:"")+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed;
`+V.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`${te}
             vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${en(r.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${ee?"_leaf_seed":"0.5"};
             #include <project_vertex>`),V.fragmentShader=No+O+au+`uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed; varying float vLightBias;
            `+V.fragmentShader.replace("#include <map_fragment>",rf).replace("#include <opaque_fragment>",`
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
#endif`)},M){let V=new Wr({depthPacking:Ur,map:I,alphaTest:.5,side:lt});da(V,"tree",en(r.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,W);let O=V.onBeforeCompile;V.onBeforeCompile=Y=>{O(Y),en(r.geometry,"_leaf_pivot")&&(Y.uniforms.uCrownMask=pa.mask,Y.uniforms.uCrownBox=pa.box,Y.uniforms.uLeafKeep=mn.uniforms.uLeafKeep,Y.vertexShader=af+Y.vertexShader.replace("#include <project_vertex>",Np+`
#include <project_vertex>`)),Y.fragmentShader=Y.fragmentShader.replace("#include <map_fragment>",rf)},V.customProgramCacheKey=()=>"leaf-depth-v223-"+r.name,r.customDepthMaterial=V}R.customProgramCacheKey=()=>"treecards-"+r.name,console.log(`tree cards: ${r.geometry.attributes.position.count} verts, tint ${S?"COLOR_0":"none"}, canopy ${kt.height.toFixed(1)} m x ${kt.uWidth.value.toFixed(1)} m`)}else r.name.includes(xe.substrings.clothes)&&(r.userData.shadowDynamic=!0,h1(R),Et.pending=r);let G=S&&!I&&!D&&!(y?.name||"").startsWith(xe.prefixes.housePart)||C,H=r.userData.uniformPlaster||L||F||z||D||k||G;H||fn(R,Lt,Ft,Xt,{wind:r.name===xe.nodes.tree||Q,turf:r.parent?.name===xe.nodes.island,glass:!!y?.name?.startsWith(xe.prefixes.houseWindow),roof:y?.name===xe.materials.roofPaint1||y?.name===xe.materials.roofPaint2,bark:Q,soft:r.name.includes(xe.substrings.clothes),stiff:qe&&r.name.includes(xe.substrings.clothes),skim:y?.name===xe.materials.boat||y?.name===xe.materials.pier,trim:y?.name===xe.materials.houseRoofEdgeTrim,houseCentre:new J(...d0.center),ground:r.parent?.name===xe.nodes.island?Ro:null,bank:{level:zr.level,time:ko.t}}),r.userData.keepPainted=!0,r.userData.shadowRole={material:y?.name,cast:r.castShadow,receive:r.receiveShadow,response:k?"translucent canopy":G?"meadow":H?"authored sun/fill":"shared sun/fill"};let P=r.geometry.userData.lod&&a.get(r.geometry.userData.lod.id);P&&Ar?P.near?r.userData.lodPending={near:P.near,far:P.far||null}:P.far&&(r.userData.lod={near:r.geometry.index,far:P.far,on:"near"},Ar.add(r)):Ln&&!P&&!G&&!k&&!C&&r.geometry.index&&r.geometry.index.count>=ef*3&&Ln.push(r),ma&&!G&&!k&&!C&&r.geometry.index&&r.geometry.index.count>=ef*3&&ma.push(r)},f=[];t.traverse(r=>{r.isMesh&&f.push(r)});let d=[],u=performance.now();for(let r=0;r<f.length;r++){let x=f[r];performance.now()-u>4&&(ro({type:"stage",stage:"building",frac:r/f.length}),await hn(),u=performance.now()),wf=performance.now();let y=performance.now();await i(x),ht&&d.push([x.name,Math.round(performance.now()-y)])}ht&&(Ye.visits=d.sort((r,x)=>x[1]-r[1]).slice(0,8)),Ye.visited=performance.now(),Xe.add(t),on.push(t),Ve.doors=(()=>{let r=t.getObjectByName(xe.nodes.house);return r?Vn.map(x=>r.localToWorld(new J(...x.at))):[]})(),n&&(Ve.view=wp(n,xt)),Ve.door=Ve.doors[0]||null;{let r=t.getObjectByName(xe.nodes.house);if(r){r.updateWorldMatrix(!0,!1);let x=r.matrixWorld.clone().invert(),y=new J;xs.setKeepOut((I,S)=>(y.set(I,r.matrixWorld.elements[13],S).applyMatrix4(x),y.x>-5.3&&y.x<8.32&&y.z>-8.18&&y.z<1.16))}}let A,c=!1;Ve.prefetch=()=>{if(c||$e.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;c=!0;let r=YA(Ai);A=caches.open("isola-world").then(async x=>{if(await x.match(r))return null;let y=await fetch(r,{priority:"low"});if(!y.ok)return null;let I=0,S=Ai?2264648:1977836,T=await(y.body&&typeof TransformStream=="function"?new Response(y.body.pipeThrough(new TransformStream({transform(M,k){I+=M.byteLength,Ve.state==="loading"&&(Ve.progress=Math.max(Ve.progress||0,.55*Math.min(I/S,1))),k.enqueue(M)}}))):y).blob();return T.size!==(Ai?2264648:1977836)?null:(x.put(r,new Response(T)).catch(()=>{}),T)}).catch(()=>null),A.then(()=>setTimeout(()=>{A=null},15e3))},Ve.load=async()=>{if(Ve.state!=="idle"||$e.has("nohouse"))return;Ve.state="loading",Ve.t0=performance.now();let r=Ve.T={};Ve.progress=0;let x=A;A=null;let y,I=ys;try{if(y=Q5(),Ai){let Q=new fa().setWorkerLimit(xi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(je);I=new zi().setMeshoptDecoder(ya).setKTX2Loader(Q)}let{loadInterior:S}=await import("./interior-PA4TE5PS.js");await S({approaching:x,yieldTask:hn,THREE:Je,scene:Xe,loader:I,phone:Ai,still:Oo,levelsWorker:$e.has("nolevels")?null:new URL("./simplify-worker.js?v="+Hn,import.meta.url).href,onProgress:Q=>{Ve.T===r&&Ve.state==="loading"&&(Ve.progress=Math.max(Ve.progress,Q))},root:t,collide:yo,memoryTier:qe,marks:r,lookat:Mf,pose:$e.get("interior"),renderer:je,camera:Ke,fly:bn,clipAlso:[xe.nodes.meadow,xe.nodes.island],roof:{box:el,names:xe}}),Ve.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-Ve.t0)} ms`),Ve.pending&&(Or().show("100%",null),window.HOUSE_WALK.enter())}catch(S){Ve.state="failed",Or().hide(),console.error("the house failed to load",S)}finally{Ve.pending&&(Ve.pending=!1,wn.releaseMovement()),y?.(),I!==ys&&I.ktx2Loader.dispose()}},$e.has("interior")&&Ve.load();let l=()=>{--yf===0&&ya.useWorkers?.(0),ga&&ga.dispose()},m=async()=>{let r=y=>ro({type:"stage",stage:"warming",frac:y}),x;for(let y=0;y<2;y++)try{r(.035),x=await(tl||(ws||y2()).then(I=>Op(I,xi)));break}catch(I){console.warn("meadow load",I),await Promise.allSettled([Pi(Zp),Pi(e2)])}finally{tl=ws=null}if(l(),!x){Hh("The meadow could not load.");return}{r(.09);let y=x.scene;x=null,y.userData.terrainProfile!==va.version&&console.warn("meadow: terrain profile "+y.userData.terrainProfile+" vs the core's "+va.version);let I=[];y.traverse(S=>{S.isMesh&&I.push(S)});for(let S of I)await tn(),await i(S);if(r(.19),$t&&$t.clearMeadow(y,FA),_a(y,new Set),rn.length&&!$e.has("capture")){y.updateMatrixWorld(!0);let S=rn[0].mesh,Q=[...HA(),Lf.material(S.material)].filter(T=>T!==S.material).map(T=>UA(S,T));await Tl(Je,je,Xe,y,Q,"meadow",null,T=>r(.19+.19*T)).catch(T=>console.warn("meadow staging",T))}Xe.add(y),on.push(y),Ye.meadowReady=performance.now(),JA().then(S=>{S&&console.info(`cache: ${S} old world file${S>1?"s":""} removed`)})}};{let r=await w5,x=null,y=null;if(t.traverse(I=>{I.isMesh&&I.userData.treeBark&&I.geometry.attributes._tree_id&&(x=I),I.isMesh&&I.userData.treeCards&&I.geometry.index&&en(I.geometry,"_leaf_pivot")&&(y=I)}),x&&r&&tp(r,Aa(x.geometry),y&&Aa(y.geometry)))if(Gp.value.setRGB(...r.flat),qm(x.geometry,Float32Array.from(r.girth,I=>I>=255?1:I/1e3)),x.geometry.userData.pruned===(qe?"phone":"full")){if(Ye.treePrune={mode:"baked"},y){let I=V0(y.geometry,"_leaf_seed");mn.attach(y,S=>I.getX(S),!0)}}else{let I=T=>y5(t,mn.keep,r,T==="off"?null:M=>{let k=r.unitOf1[M];return k!==65535&&(r.flags[k]&(T==="all"?1:2))!==0},tn),S=new Map;for(let T of ht?Vc:[ut.treePrune])await hn(),S.set(T,await I(T));await hn(),Es=op({data:r,bark:x,leaf:y,leafLod:mn,leafRows:y&&Aa(y.geometry),judge:T=>S.get(T),keepFull:ht});let Q=Es.apply(ut.treePrune);Ye.treePrune=Q,console.info(`crown (${Q.mode}): ${Q.shootsDropped} of ${Q.shoots} shoots out (${Q.judged} judged bare or outside), bark ${Q.bark[0]} -> ${Q.bark[1]} tris${Q.barkFar?`, its far level ${Q.barkFar[0]} -> ${Q.barkFar[1]}`:""}, leaves ${Q.leaf?Q.leaf[0]+" -> "+Q.leaf[1]:"-"} tris (drawn ${Q.leavesDrawn}) in ${Q.ms} ms`)}else if(x&&console.warn("tree-prune.bin does not fit this world file; the crown is drawn whole"),y){let I=V0(y.geometry,"_leaf_seed");mn.attach(y,S=>I.getX(S))}if(ht&&(window.CROWN_PRUNE=Es),x&&!x.castShadow){let I=y1(x.geometry.attributes.position,ia.trunk_base_world,10.5);I&&(Xe.add(I),Fn.push(I))}}Ye.twigs=performance.now(),await hn();let h=eu(t,xe);if(h){if(oo.has("warp"))for(let r of h.spots)r.add(E5(r,el));ll.setRoof(h.spots,h.yaw)}t.traverse(r=>{r.isMesh&&r.material?.name===xe.materials.chimneyFlue&&r.material.color.setHex(1971729)});{let r=t.getObjectByName(xe.nodes.house),x=null;if(t.traverse(y=>{y.isMesh&&y.material?.name===xe.materials.doorStep&&(x=y)}),r){r.updateWorldMatrix(!0,!1);let y,I,S=[];r.traverse(D=>{D.material?.name?.startsWith(xe.prefixes.houseWindow)&&D.geometry.attributes.position.count===4&&S.push(D),D.material?.name===xe.materials.houseRearDoor&&(y=D),D.material?.name===xe.materials.housePaintRetint&&(I=D)}),vh(t,xe,r);let Q=c1(),T=$c=l1(),M=new xr().setFromMatrix4(r.matrixWorld).invert();for(let D of[Q,T])lc(D.material,Lt,Ft,No,Xt,null,D===T),D.userData.houseWarp=!0,D.castShadow=!0,D.userData.keepPainted=!0,r.add(D),vs.add(D);Q.geometry.boundingSphere.radius+=.09,Q.customDepthMaterial=new Wr({depthPacking:Ur,side:lt});for(let D of[Q.material,Q.customDepthMaterial])Hu(D,vn,ko.t,M);Md(Je,y,D=>fn(D,Lt,Ft,Xt),I,r,S),r.traverse(D=>{if(D.userData.doorHardware===void 0)return;Mc(D.geometry);let{broad:U}=D.userData,G=D.geometry.index?.array;delete D.userData.broad,U&&G&&sl&&(D.userData.lod={near:D.geometry.index,far:null,on:"near",fine:[{error:.004,index:new He(Uint16Array.from(U,H=>G[H]),1)}]},sl.add(D))});let{w:k,d:C}=Dn,R=r.localToWorld(new J(Dn.x,0,Dn.z)),_=new J(1,0,0).transformDirection(r.matrixWorld),L=new J(0,0,1).transformDirection(r.matrixWorld),F=new Fe(_.x,_.z).normalize();gn.c.value.set(R.x,R.z,F.x,F.y),gn.half.value.set(k/2+.06,C/2+.06),Ro&&(Ro.uniforms.uStoneFrame.value.copy(gn.c.value),Ro.uniforms.uStoneHalf.value.set(k/2,C/2));let z=r.localToWorld(new J((xt.x[0]+xt.x[1])/2,0,(xt.z[0]+xt.z[1])/2));if(gn.hc.value.set(z.x,z.z,F.x,F.y),gn.hh.value.set((xt.x[1]-xt.x[0])/2-.42,(xt.z[1]-xt.z[0])/2-.42),Ro&&(Ro.uniforms.uHomeFrame.value.copy(gn.hc.value),Ro.uniforms.uHomeHalf.value.copy(gn.hh.value)),x){x.updateWorldMatrix(!0,!1);let D=x.geometry.index?x.geometry.toNonIndexed():x.geometry.clone(),U=r.matrixWorld.clone().invert().multiply(x.matrixWorld),G=D.attributes.position,H=new J,P=new J,N=[],W=-1e9,q=1e9;for(let O=0;O<G.count;O+=3){let Y=0,te=0;for(let ae=0;ae<3;ae++)H.fromBufferAttribute(G,O+ae).applyMatrix4(U),Y+=H.x/3,te+=H.z/3;if(!(Y>1.3&&Y<3.16&&te>.62&&te<1.56)){N.push(O);continue}for(let ae=0;ae<3;ae++)P.fromBufferAttribute(G,O+ae).applyMatrix4(x.matrixWorld),W=Math.max(W,P.y),q=Math.min(q,P.y)}if(W>-1e8){let O=new at;for(let[oe,Z]of Object.entries(D.attributes)){let $=new Z.array.constructor(N.length*3*Z.itemSize);N.forEach((me,he)=>$.set(Z.array.subarray(me*Z.itemSize,(me+3)*Z.itemSize),he*3*Z.itemSize)),O.setAttribute(oe,new He($,Z.itemSize,Z.normalized))}x.geometry.dispose(),x.geometry=O,q-=.23;let Y=W-q,te=_u(k,Y,C);te.applyMatrix4(new tt().makeBasis(_,new J(0,1,0),L).setPosition(R.x,q+Y/2,R.z)),te.applyMatrix4(x.matrixWorld.clone().invert());let ee=x.material.clone();lc(ee,Lt,Ft,No,Xt),Lu(ee);let ae=new Ie(te,ee);ae.name="IQ_door_step_stone",ae.castShadow=x.castShadow,ae.receiveShadow=x.receiveShadow,ae.userData={...x.userData},ae.position.copy(x.position),ae.quaternion.copy(x.quaternion),ae.scale.copy(x.scale),x.parent.add(ae)}let V=Vn.find(O=>O.tint&&O.frame===xe.materials.doorStep);if(V){let O=x.geometry.index?x.geometry.toNonIndexed():x.geometry,Y=O.attributes.position,te=r.matrixWorld.clone().invert().multiply(x.matrixWorld),ee=new J,ae=[],oe=[];for(let Z=0;Z<Y.count;Z+=3){let $=0,me=0,he=0,ue=1e9;for(let le=0;le<3;le++)ee.fromBufferAttribute(Y,Z+le).applyMatrix4(te),$+=ee.x/3,me+=ee.y/3,he+=ee.z/3,ue=Math.min(ue,ee.y);($>V.x[0]-.08&&$<V.x[1]+.08&&he>V.hinge[1]-.105&&he<V.hinge[1]+.035&&ue>V.y[0]-.025&&me>V.y[0]+.01?oe:ae).push(Z)}if(oe.length){let Z=ge=>{let le=new at;for(let[Me,De]of Object.entries(O.attributes)){let ke=new De.array.constructor(ge.length*3*De.itemSize);ge.forEach((se,pe)=>ke.set(De.array.subarray(se*De.itemSize,(se+3)*De.itemSize),pe*3*De.itemSize)),le.setAttribute(Me,new He(ke,De.itemSize,De.normalized))}return le},$=Z(ae),me=Z(oe);for(let ge of[$,me])ge.computeBoundingSphere(),ge.computeBoundingBox();O!==x.geometry&&O.dispose(),x.geometry.dispose(),x.geometry=$;let he=x.material.clone();he.onBeforeCompile=x.material.onBeforeCompile,he.customProgramCacheKey=x.material.customProgramCacheKey,he.color.multiply(new ft(...V.tint)),he.name=x.material.name+"_frame";let ue=new Ie(me,he);ue.name="IQ_rear_door_frame",ue.castShadow=x.castShadow,ue.receiveShadow=x.receiveShadow,ue.userData={...x.userData},ue.position.copy(x.position),ue.quaternion.copy(x.quaternion),ue.scale.copy(x.scale),x.parent.add(ue),Mc(me)}}Mc(x.geometry)}}}console.info("shadow-audit-v166 "+JSON.stringify(ha.map(r=>({name:r.name,...r.userData.shadowRole,movingDepth:!!r.customDepthMaterial}))));{let r=t.getObjectByName(xe.nodes.island),x=new pt().setFromObject(r||t);vn.init(x)}if(window.S=Xe,window.RENDERER=je,window.CAM=Ke,window.CTRL=Sf,window.PHYS={Wind:bs,Grass:vn,Tree:kt,Cloth:Et,Part:kf},B2(!0),Ye.halve0=performance.now(),qe){let r=[];Dl(Xe,x=>r.push(x),xa);for(let x of r)Hi(x,1024)&&await tn()}Ye.halve=performance.now();let v=Ln&&Ln.length?Rp(Xe,Ln):[],p=ma&&ma.length?Tp(ma):null,w=r=>!!r.material?.name?.includes(xe.substrings.bark),b=r=>!!r.userData.sashRanges||(r.name===xe.nodes.island||r.parent?.name===xe.nodes.island)&&!r.userData.lod?.far||!!r.geometry.attributes._leaf_pivot||!!r.geometry.attributes._root3q||r===Et.mesh||r===Et.pending;if(Ar&&hr&&!$e.has("fulldetail")){ui=of(nf(Xe,1500,b));for(let{o:r}of ui)(w(r)||r.name===xe.nodes.island||r.parent?.name===xe.nodes.island)&&(r.userData.keepThin=0)}mf=PA(ha,xe),pf=[...mf,...mi.flatMap(r=>r.meshes).map(r=>({mesh:r,drift:.95}))],$c&&($c.geometry.computeBoundingBox(),pf.push({mesh:$c,drift:.35}));{let r=t.getObjectByName(xe.nodes.house);r&&(r.updateWorldMatrix(!0,!1),gf=ks(r.matrixWorld))}Xe.traverse(r=>{let x=Rc(r,xe);x&&Oo.add(r,x)});let g=_a(Xe,new Set([(Et.mesh||Et.pending)&&(Et.mesh||Et.pending).geometry,...v.map(r=>r.geometry)]));if(console.info(`memory: ${(g/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Ye.release=performance.now(),oo.has("warp")){let r=el,x={uHB0:{value:r.min.clone()},uHB1:{value:r.max.clone()}},y=S=>{Object.assign(S.uniforms,x);let Q=/uniform mat4 uShMatrix/.test(S.vertexShader)&&/vShCoord\s*=/.test(S.vertexShader);S.vertexShader=`uniform vec3 uHB0, uHB1;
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
          #include <project_vertex>`)},I=S=>{if(S.userData.warped)return;S.userData.warped=!0;let Q=S.onBeforeCompile,T=S.customProgramCacheKey.bind(S);S.onBeforeCompile=(M,k)=>{Q&&Q(M,k),y(M)},S.customProgramCacheKey=()=>T()+"-warp",S.needsUpdate=!0};Xe.traverse(S=>{if(!(!S.isMesh||!S.userData.houseWarp)){for(let Q of Array.isArray(S.material)?S.material:[S.material])I(Q);S.castShadow&&(S.customDepthMaterial?I(S.customDepthMaterial):(S.customDepthMaterial=new Wr({depthPacking:Ur}),I(S.customDepthMaterial),S.userData.shadowStatic=!0))}})}let E=ha.find(r=>r.userData.treeBark)?.material.map,B=s1(ia.trunk_base_world,lo,E);if(fn(B.material,Lt,Ft,Xt,{bark:!0}),B.castShadow=!0,B.userData.shadowStatic=!0,Xe.add(B),on.push(B),Oo.add(B,.05),vs.add(B),Ro&&oo.has("grass")){let r=fd(lo,vn,o,$t?.footprint,wa.island);fn(r.material,Lt,Ft,Xt,{leafy:!0}),Xe.add(r),on.push(r),Oo.add(r,Rc(r,xe));let x=o&&hd(lo,vn,o,qe);x&&(fn(x.material,Lt,Ft,Xt,{turf:!0}),Xe.add(x),on.push(x),d2.add(x),Oo.add(x,Rc(x,xe)));{let y=Dd(lo,zr.level.value,(I,S,Q)=>Ks(I,S,o,$t?.footprint)<Q,qe);fn(y.material,Lt,Ft,Xt),Xe.add(y),on.push(y),Oo.add(y,.05),qe&&Fn.push(y)}{let y=j1(lo,{level:zr.level,time:ko.t},qe);fn(y.material,Lt,Ft,Xt,{leafy:!0}),Xe.add(y),on.push(y),y.userData.lod={near:y.geometry.index,far:new He(new y.geometry.index.array.constructor(0),1),on:"near"},vf.add(y),Fn.push(y);let I=J1(lo,{level:zr.level},qe);I.userData.lod={near:I.geometry.index,far:y.userData.lod.far,on:"near"},Xe.add(I),on.push(I),vf.add(I),Fn.push(I)}}if(oo.has("tree")){let[r,x,y,I]=await Promise.all([fetch("./tree-grown.bin?v="+pn).then(R=>R.arrayBuffer()).then(wd),fetch("./tree-masses.json?v="+pn).then(R=>R.json()),fetch("./tree-paint-value.json?v="+pn).then(R=>R.json()),new qn().loadAsync("./tree-paint-value.png?v="+pn)]);I.colorSpace=vr,I.minFilter=Ut,I.generateMipmaps=!1;let S=ia.trunk_base_world,Q=r.cutY,T=null,M=null;if(Xe.traverse(R=>{if(R.userData.treeCards&&(T=T||R.material.map,R.visible=!1,R.castShadow=!1),R.userData.treeBark){M=M||R.material.map;let _=R.material,L=_.onBeforeCompile,F=_.customProgramCacheKey.bind(_);_.onBeforeCompile=(z,D)=>{L&&L(z,D),z.vertexShader=`varying float vCutY;
`+z.vertexShader.replace("#include <project_vertex>",`vCutY = (modelMatrix * vec4(transformed, 1.0)).y;
#include <project_vertex>`),z.fragmentShader=`varying float vCutY;
`+z.fragmentShader.replace("void main() {",`void main() {
 if (vCutY > `+Q.toFixed(3)+") discard;")},_.customProgramCacheKey=()=>F()+"-cut",_.needsUpdate=!0,R.castShadow=!1}}),!T){T=ga?await ga.loadAsync("./tree-leaf-atlas.ktx2?v="+pn):await new qn().loadAsync("./tree-leaf-atlas.webp?v="+pn),T.flipY=!1,T.colorSpace=mo,T.wrapS=T.wrapT=Ms,T.needsUpdate=!0,Pp(T);let[R,_]=r.treeBox;kt.init(new pt(new J(...R),new J(..._))),yo.trunk&&(yo.trunk.x=S[0],yo.trunk.z=S[2])}let k=y.base,C={tex:I,box:new vt(k[0]+y.x0,k[1]+y.y0,1/(y.x1-y.x0),1/(y.y1-y.y0))};for(let R of yd({grown:r,atlas:T,barkMap:M,leafCutout:rf,domes:x.masses,sun:Lt,shadow:Ft,shadowFrag:No,tree:kt,time:ko.t,paint:C,trunk:{cutY:Q,uv:r.run,base:S},wind:bs,sceneSun:Lt,sceneLive:Xt}))Xe.add(R)}(async()=>{ro({type:"stage",stage:"warming"});let r=Promise.resolve(null);$t&&(r=$t.build().catch(k=>(console.error("station failed",k),null)));try{await m()}catch(k){console.error("meadow",k),ir("The meadow could not load.");return}let x=await r;$t&&x&&(vs.add($t.picnic),vs.add($t.seat)),await hn();try{await xn.prepare(Xe,Ke)}catch(k){console.warn("compileAsync",k)}Ye.compiled=performance.now();let y=[];if(Dl(Xe,k=>{!k.isDataTexture&&!k.isVideoTexture&&!k.isCubeTexture&&k.version&&k.image?.width&&k.image?.height&&k.image.complete!==!1&&y.push(k)}),await OA(je,y,k=>ro({type:"stage",stage:"warming",frac:.415+.15*k})),Ye.uploaded=performance.now(),Ye.programs=await VA(je,hn),Ye.bindings=performance.now(),!$e.has("capture")){let k=f.filter(C=>C.visible&&!C.isSkinnedMesh&&!C.geometry.userData.dynamic&&!Array.isArray(C.material)&&C.geometry.attributes.position?.count>=16e3);if(k.length){let C=R=>ro({type:"stage",stage:"warming",frac:.565+.185*R});await Tl(Je,je,Xe,new Wt,k,"island",null,C).catch(R=>console.warn("island staging",R))}}Ye.staged=performance.now(),ro({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(k=>requestAnimationFrame(k));let I=performance.now();Ff(),Ye.warm=[Math.round(performance.now()-I)],ro({type:"stage",stage:"warming",frac:.94});let S=qA(je.getContext());if(Et.pending){let k=Et.pending;await Et.prepare(k,hn),Et.pending=null;let C=x1(_=>fn(_,Lt,Ft,Xt));if(Xe.add(C),on.push(C),vs.add(C),qe&&(C.castShadow=!1,Fn.push(C)),!k.castShadow){let _=w1(Et);_&&(Xe.add(_),Fn.push(_))}let R=k.userData.lodPending;if(R&&Ar){k.userData.lodPending=null;for(let _ of["near","far"])R[_]&&(R[_]=Et.line.thin(R[_]));k.userData.lod={near:R.near,far:R.far,on:"near"},k.geometry.setIndex(R.near),Ar.add(k)}}await S,ro({type:"stage",stage:"warming",frac:1}),await hn(),Ye.warmed=performance.now(),zl(Xe,je,xa),setTimeout(()=>zl(Xe,je,xa),15e3),Ye.ready=performance.now(),!$e.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let k=document.querySelector("meta[name=rooms]")?.getAttribute("content");k&&!$e.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:k,fetchPriority:"low"}))},4e3),$t&&x&&import("./host-Q6WQRV7B.js").then(({createSeat:k})=>{so=k({renderer:je,camera:Ke,scene:Xe,station:$t,sea:Nn,pano:dr.panoTex,onChange:C=>{xs.setQuiet(C),C||(Ke.fov=bn.fov0,Ke.updateProjectionMatrix(),wn.releaseMovement(),wn.syncFromCamera())}}),ht&&(window.FISHSEAT=so),so&&$e.get("fish")==="seat"&&so.sit()}).catch(k=>console.warn("the fishing seat did not load",k)),$t&&ht&&(window.STATION=$t);let Q=(k,C)=>Math.round(Ye[C]-Ye[k]);console.info(`load: fetch ${Q("t0","fetched")} ms, parse ${Q("fetched","parsed")} ms, build ${Q("parsed","visited")} ms, finish ${Q("visited","ready")} ms (warm-up included)`),window.T_LOAD=Ye;let T=document.getElementById("loading");if(T.style.opacity=0,setTimeout(()=>T.remove(),700),ro({type:"ready"}),E2.ready(),Ar&&!$e.has("fulldetail")&&uh(Xe),ul.ready(),ht&&$e.get("off")){let k=new Set($e.get("off").split(","));if(k.has("post")&&b2(!1),k.has("mirror")&&(ut.noMirror=!0),k.has("shadow")&&(je.shadowMap.enabled=!1),k.has("meadow"))for(let{mesh:C}of rn)C.visible=!1;k.has("tree")&&Xe.traverse(C=>{C.isMesh&&C.geometry.attributes._tree_id&&(C.visible=!1)}),k.has("water")&&Nn&&(Nn.visible=!1),console.info("off: "+[...k].join(", "))}if(ys.loadAsync("./fish.glb?v="+pn).then(k=>{let C=null;k.scene.traverse(R=>{R.isMesh&&!C&&(C=R)}),C&&xs.leap.setModel(C)}).catch(k=>console.warn("fish.glb did not load; no fish leaps",k)),p){for(let k of p)Oo.has(k.o)&&(k.corners=k.positions.slice());Ye.lightenPending=!0,Dp(p,{workerUrl:new URL("./simplify-worker.js?v="+Hn,import.meta.url).href,ratio:.04,error:.4,fine:{errors:p5,moving:ma.filter(k=>k.customDepthMaterial?.customProgramCacheKey?.()==="wood-depth-v346"||k===Et.mesh||k===Et.pending)}}).then(k=>{Ye.mirrorFar=k;for(let C of p)C.o.userData.lod&&xf.add(C.o),C.corners&&(Oo.levelsOf(C.o,C.corners),C.corners=null);console.info("mirror levels (desktop): "+k.map(C=>`${C[0]} ${C[1]} -> ${C[2]}`).join("; ")+` in ${k[0]?k[0][3]:0} ms`)},k=>console.warn("mirror levels failed; the mirror keeps every triangle",k)).finally(()=>{Ye.lightenPending=!1})}let M=()=>{if(!ui)return;let k=nf(Xe,1500,R=>b(R)||ui.some(_=>_.o===R)).filter(R=>R.geometry.attributes.position.array),C=Et.mesh?.userData.lod?[Et.mesh]:[];zp([...ui,...of([...k,...C])],{workerUrl:new URL("./simplify-worker.js?v="+Hn,import.meta.url).href,each:R=>{R.o.userData.lod.fine&&sl.add(R.o),Oo.has(R.o)&&Oo.levelsOf(R.o,R.positions)}}).then(R=>{Ye.eyeLevels=R,console.info("eye levels (phone): "+R.map(_=>_.join(" ")).join("; ")+` in ${R.ms} ms`)},R=>console.warn("no eye levels; the near ones stay",R))};if(Ln?.length||M(),Ln&&Ln.length){Ye.lightenPending=!0;let k=(Et.mesh||Et.pending)&&(Et.mesh||Et.pending).geometry;kp(Ln,v,{workerUrl:new URL("./simplify-worker.js?v="+Hn,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([k])}).then(C=>{Ye.lightened=C;for(let R of Ln)R.userData.lod&&(Ar.add(R),Oo.levelsOf(R));console.info("lightened (phone): "+C.map(R=>`${R[0]} ${R[1]} -> ${R[2]} near / ${R[3]} far tris`).join("; ")+` in ${C[0]?C[0][4]:0} ms`)},C=>{console.warn("lightening failed; the phone keeps every triangle",C),_a(Xe,new Set([(Et.mesh||Et.pending)&&(Et.mesh||Et.pending).geometry]))}).finally(()=>{Ye.lightenPending=!1,Ye.lighten=performance.now(),M()})}if(yn.readyAt||(yn.readyAt=performance.now()),qe){let k=new po,C=new tt,R=new Ot;Et.seen=()=>{let _=Et.mesh;return!_||_.castShadow||!_.visible?!!_&&_.castShadow:(_.geometry.boundingSphere||_.geometry.computeBoundingSphere(),R.copy(_.geometry.boundingSphere).applyMatrix4(_.matrixWorld),R.radius+=1,C.multiplyMatrices(Ke.projectionMatrix,Ke.matrixWorldInverse),k.setFromProjectionMatrix(C),k.intersectsSphere(R))}}$e.get("tier")==="phone"&&En.wholeLadder()})()},e=>{Pi(uf),console.error("island_world.glb failed to parse",e),ir("The island could not load.")});var w2=!0,xn=Fm({renderer:je,samples:ht&&+$e.get("msaa")||(qe&&!If?4:2),halfKuwahara:!1});o2=!0;WA(xn.target);ht&&(window.POST=xn);var E2=Tm({renderer:je,scene:Xe,extraTextures:xa,build:Hn,overlay:$e.has("stats"),tier:()=>({memory:qe,touch:document.body.classList.contains("touch"),applied:yn.applied,ladderOn:yn.on}),load:()=>Ye,targets:()=>{let e=je.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...xn.targets()),Nn){let n=Nn.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return di.light&&di.light.shadow.map&&t.push({name:"shadow",w:di.light.shadow.mapSize.x,h:di.light.shadow.mapSize.y,bpp:8}),cl.cache&&t.push({name:"shadow cache",w:cl.cache.width,h:cl.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(ko.on=!1);l2();function b2(e){w2=e}var{SUN:di,placeSun:k5,setLiveLight:B2,updateShadowMapSize:T5,updateShadowUniforms:D5}=ap({scene:Xe,oilSun:Lt,plasterLive:Xt,visibleSunOn:Cf,shadow:Ft,knobs:ut}),cl=sp({renderer:je,light:di.light,knobs:ut});ht&&(window.SHADOW_CACHE=cl);{let e=je.shadowMap,t=e.render,n=kt,o=new Fe,a=n.uBranch.value.map(()=>new Fe);e.render=function(...s){if(!(qe&&ut.shadowHold&&ut.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,s);let i=n.uFlutter.value,f=[wt.heave.value,wt.roll.value,wt.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((d,u)=>{a[u].copy(d),d.set(0,0)}),n.uFlutter.value=0,wt.heave.value=wt.roll.value=wt.pitch.value=0;try{return t.apply(this,s)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((d,u)=>d.copy(a[u])),n.uFlutter.value=i,[wt.heave.value,wt.roll.value,wt.pitch.value]=f}}}if(ht){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:J,MathUtils:Qt,camera:Ke,FLY:bn,setCamMode:c2,restoreHero:Qf,LOOKAT:Mf,HOME_DROP:r2,postMat:xn.material,Wind:bs,WIND:ko,placeSun:k5,HORIZON:d5,applyHorizon:i2,COLLIDE:yo,groundY:lo,windowVariants:bc,TERRAIN_PROFILE:va,setPainterly:b2,setLiveLight:B2,VISIBLE_SUN:dl,BUILD:Hn})}var z5=document.getElementById("fps"),cf=0,lf=performance.now(),hi=performance.now(),ps=0,ol=0,gs=ba;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{hi=performance.now()},{passive:!0});var qp=0,ff=performance.now(),Af=new J;function I2(){if(!Ve.door||Ve.state==="ready"||Ve.pending||$e.has("nohouse"))return;Ke.getWorldDirection(Af);let e=!1;for(let t of Ve.doors){let n=t.x-Ke.position.x,o=t.z-Ke.position.z,a=Math.hypot(n,o);a>30||Math.abs(Ke.position.y-t.y)>3||(Ve.state==="idle"&&a<20&&Ve.prefetch(),a<4.5&&n*Af.x+o*Af.z>.35*a&&(e=!0))}Ve.byDoor=e,e?Or().show(Ve.state==="failed"?"try again":MA.in,()=>{bn.on||c2("fly"),wn.releaseMovement(),Ve.pending=!0,Or().show("0%",null),Ve.state==="failed"&&(Ve.state="idle"),Ve.load()}):Or().hide()}var nl=KA(je.getContext()),Vp={position:new J,rotation:new eo,projection:new tt,w:0,h:0,remember(){this.position.copy(Ke.position),this.rotation.copy(Ke.quaternion),this.projection.copy(Ke.projectionMatrix),this.w=je.domElement.width,this.h=je.domElement.height},unchanged(){return this.w===je.domElement.width&&this.h===je.domElement.height&&this.position.distanceToSquared(Ke.position)<1e-8&&1-Math.abs(this.rotation.dot(Ke.quaternion))<1e-10&&this.projection.equals(Ke.projectionMatrix)}};je.setAnimationLoop(e=>{if(!Ye.ready)return;let t=nl.ready(),n=performance.now(),o=Ve.pending&&Ve.state==="loading";if(o&&(Or().show(Math.min(99,Math.round(100*Ve.progress))+"%",null),(!t||!En.resizePending)&&Vp.unchanged()&&(nl.slow||Ve.view?.covered(Ke)))){ol=ps=0,ff=n;return}wn.active()&&(hi=n);let a=!(so&&so.busy)&&n-hi>(gs?2e4:2e3),s=ut.dragFps!==!1&&n-hi<400,f=a&&window.HOUSE_WALK?.cat?.inAction()?gs?1e3/30:1e3/60:gs?1e3/20:1e3/30,d=o?1e3/12:a?f:gs&&!s?1e3/30:0;if(ht&&(window.__rest={idle:a,minInterval:d,sinceInput:Math.round(n-hi),touch:gs}),e>0||(e=n),d||(ps=0),d){if(e<ps-4)return;ps=e-ps>d?e+d:ps+d}let u=performance.now(),A=ol?e-ol:u-ff;ol=e;let c=A/1e3,l=Math.min(c,a?1/15:1/30),m=Math.min(c,.1);yn.on&&yn.readyAt&&u-yn.readyAt>3e3&&!a&&!o&&En.tierStep(A,u,gs?40:20),yn.readyAt&&E2.frame(A),ff=u,ko.on&&(qp+=l,bs.step(l),vn.step(l),kt.step(l),Et.step(l)),ko.t.value=qp,dr.update(m),xs.update(m),ll.update(m),t&&C2(),so&&so.busy?so.tick(m):(bn.on?A2(m):u2(m),I2(),Ea.tick(m)),kf.update(Ke.position,u/1e3),u-lf>=500&&(z5.textContent=`${Math.round(cf*1e3/(u-lf))} fps \xB7 wind ${bs.U.toFixed(1)} m/s`,cf=0,lf=u),!bn.on&&!(so&&so.busy)&&(Sf.update(),f2(null)),so&&so.near(Ke.position),t&&(cf++,Ff(e),Ve.state==="loading"||Ve.state==="idle"&&Ve.byDoor?(Vp.remember(),nl.submitted()):nl.clear())});var rl=!0,Kp=-1,Yp=0,bf=0;function C2(){En.resizeForFrame()&&(Ke.aspect=innerWidth/innerHeight,bn.fov0=s2(Ke.aspect),so?.busy||(Ke.fov=bn.fov0),i2())}function Ff(e=performance.now()){En.resizePending&&C2(),window.HOUSE_WALK?.cat?.advance(e),Es&&ut.treePrune!==Es.mode&&Es.apply(ut.treePrune),bf++;let t=.5*je.domElement.height*Math.abs(Ke.projectionMatrix.elements[5]),n=mn.update(Math.hypot(Ke.position.x-kt.cx,Ke.position.z-kt.cz),t);if(mn.main(),qe){al.update(Ke);let f=Ar.update(Ke),d=performance.now();(ut.shadowHold&&ut.shadowEveryFrame!==!0?f||Math.abs(n-Kp)>.05||d-Yp>4e3:ut.shadowEveryFrame!==!1||(bf&1)===1)&&(rl=!0,Kp=n,Yp=d),je.shadowMap.autoUpdate=!1,je.shadowMap.needsUpdate=rl,rl=!1}vs.update(Ke)&&(rl=!0),ut.eyeLevel!==!1&&(xf||sl)?.eye(Ke,t,ut.eyePx),d2.update(Ke),vf.update(Ke);for(let f of mi)f.update(Ke);pi&&pi.updateCamera(Ke,zr.level,so?.busy,so&&$t.SEAT),T5(),D5(),oh(ko.t.value),Al.value=ut.lodOff?0:1,ut.mirrorKeep!==void 0&&(_f.value=ut.mirrorKeep),kl(Ke,1,Al.value>=.5,ut.lodRangeOff),Lf.update(Ke);let o=window.HOUSE_WALK,a=(o?o.byClosedWall:Ve.byDoor)&&ut.doorView!==!1&&Ve.view,s=ut.roomView!==!1&&o?.windows,i=so?.seated&&!qe&&je.shadowMap.autoUpdate&&ut.bankShadows!==!1&&ip(Ke,Lt.value,kt);try{if(i)for(let d of Ef)d.castShadow&&(sf.push(d),d.castShadow=!1);let f=ut.sightLines===!1?null:mf;a&&a.begin(Ke,Nn,rn,mi,f),s&&s.begin(Ke,o.doors,je.shadowMap,on,Nn,rn,mi,ut.roomInMirror?null:Fn,ut.roomRanges!==!1,f,Ve.view,ut.storeys!==!1?o.storeys:null),w2?xn.render(Xe,Ke,ut):je.render(Xe,Ke)}finally{for(;sf.length;)sf.pop().castShadow=!0;A5(),s&&s.end(),a&&a.end()}}window.RENDER_ONCE=Ff;ht&&(window.BODIES=Oo);window.STEP=e=>{bn.on?A2(e):u2(e),I2()};window.HOUSE=Ve;jp();
