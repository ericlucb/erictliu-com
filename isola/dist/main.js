import{$ as S0,C as nn,D as B0,E as I0,F as Ti,G as MA,H as QA,I as Di,J as RA,K as kA,L as TA,M as C0,N as DA,O as zA,P as zi,S as _A,X as LA,Z as FA,a as xe,aa as HA,b as It,ba as NA,c as Or,ca as PA,d as EA,da as GA,f as Io,fa as _a,ga as M0,h as Yo,ha as _i,i as Ao,ia as Q0,j as In,ja as UA,ka as WA,la as Li,ma as OA,n as Qi,na as Fi,o as Cn,p as bA,q as Ri,r as BA,s as IA,t as wr,u as Da,v as za,w as Vn,x as xt,y as SA,z as qr}from"./chunk-QYUHA6E2.js";import{a as ki,b as b0,c as CA}from"./chunk-OKURIBEI.js";import{$ as tA,A as To,Ab as Mi,B as Ra,Ba as sA,Bb as qn,C as pr,Ca as Ht,Cb as vA,D as Wf,Da as bi,E as Of,Ea as Bi,F as qf,Fa as po,Fb as xA,G as Vf,Ga as Do,H as Kf,Hb as yA,I as Yf,Ia as iA,J as jf,Ja as Ii,K as Jf,Ka as Wr,Kb as w0,L as g0,La as Wt,Lb as wA,M as Xf,Ma as cA,Mb as E0,Na as lA,Nb as Je,Oa as Ta,Pa as fA,Qa as On,S as Ur,T as gr,U as mo,Ua as Ko,V as $f,W as Zf,X as eA,Ya as AA,Z as wi,Za as uA,_ as v0,a as Nr,aa as Qt,b as Pr,ba as Le,bb as dA,c as zf,ca as vr,cb as x0,d as _f,db as hA,eb as mA,f as p0,fa as vt,fb as Ci,g as lt,ga as xr,gb as pA,h as Lf,ha as oA,i as Ff,ia as Zt,ib as Si,j as Hf,ja as J,jb as Ot,k as Nf,ka as pt,kb as y0,l as Pf,la as eo,m as Gf,ma as Ei,n as Ms,na as nt,o as Un,ob as yr,pa as ka,q as Wn,qa as ft,sa as it,t as Ut,ta as nA,ua as Ue,v as yi,va as rA,w as fo,wa as aA,x as Uf,xa as ze,y as Gr,ya as at,z as on,za as Ie,zb as gA}from"./chunk-URGGDP5H.js";import"./chunk-WOT6VMZA.js";function qA(e,t,n=!0){let o=e.geometry,a=o.attributes._flower_root,c=o.index;if(!a||!c)return null;let s=[],f=[],d=new Map,u=o.attributes.position,A=new J;for(let y=0;y<c.count;y+=3){let B=c.getX(y),g=Math.floor(a.getX(B)/12)*128+Math.floor(a.getZ(B)/12),E=d.get(g);E||(E={box:new pt,indices:[],ordinal:[],far:[],starts:[]},d.set(g,E));let b=t?.get(B);if(b){for(let r=0;r<b.length;r+=3)f.push(y),E.starts.push(y);E.far.push(...b),s.push(...b)}E.ordinal.push(y);for(let r=y;r<y+3;r++){let v=c.getX(r);E.box.expandByPoint(A.fromBufferAttribute(u,v)),E.indices.push(v)}}if(d.size<2)return null;let i=s.length?Uint32Array.from(f):null;i&&o.setIndex(new Ue(new c.array.constructor(s),1));let l=e.matrixWorld.getMaxScaleOnAxis(),m=[];for(let[y,B]of d){let g=new at;for(let[I,C]of Object.entries(o.attributes))g.setAttribute(I,C);let E=B.indices.length,b=new c.array.constructor(E+B.far.length);b.set(B.indices),b.set(B.far,E),g.setIndex(new Ue(b,1)),g.setDrawRange(0,E),g.boundingBox=B.box,g.boundingSphere=B.box.getBoundingSphere(new eo);let r=B.box.clone().applyMatrix4(e.matrixWorld).getSize(A);g.boundingSphere.radius=(r.length()*.5+.52)/l;let v=new Ie(g,e.material);v.name=e.name+"_field_"+y,v.position.copy(e.position),v.quaternion.copy(e.quaternion),v.scale.copy(e.scale),v.updateMatrix(),v.matrixAutoUpdate=!1,v.customDepthMaterial=e.customDepthMaterial,v.castShadow=e.castShadow,v.receiveShadow=e.receiveShadow,v.renderOrder=e.renderOrder,v.userData=e.userData,e.parent.add(v);let w=B.box.clone().applyMatrix4(e.matrixWorld);m.push({mesh:v,ordinal:Uint32Array.from(B.ordinal),offset:E,region:w,far:B.starts.length?Uint32Array.from(B.starts):null,small:!1})}o.boundingSphere||o.computeBoundingSphere();let h=o.boundingSphere.clone().applyMatrix4(e.matrixWorld);function x(y,B){let g=0,E=y.length;for(;g<E;){let b=g+E>>>1;y[b]<B?g=b+1:E=b}return g*3}function p(y){let B=n?o.drawRange.count:1/0,g=y.position.distanceTo(h.center)>h.radius+21;e.visible=g,g&&i&&o.setDrawRange(0,x(i,B));for(let E of m){let{mesh:b,ordinal:r,offset:v,region:w,far:I}=E;if(g){E.small=!!I,b.visible=!1;continue}E.small=I&&w.distanceToPoint(y.position)>(n?E.small?10:13:E.small?15:19);let C=x(E.small?I:r,B);b.geometry.setDrawRange(E.small?v:0,C),b.visible=C!==0}}return{meshes:m.map(y=>y.mesh),update:p}}var Qs=2*Math.PI,{sin:rn,cos:La}=Math,Vr=e=>e-Math.floor(e),Fa=e=>Math.min(1,Math.max(0,e));function b2(e){let t=atob(e),n=new Uint8Array(t.length);for(let c=0;c<t.length;c++)n[c]=t.charCodeAt(c);let o=new Float32Array(n.buffer),a=[];for(let c=0;c<o.length;c+=8)a.push({x:o[c],y:o[c+1],z:o[c+2],n:o[c+3],dx:o[c+4],h:o[c+5],dz:o[c+6],yellow:o[c+7]<0?void 0:o[c+7]>0});return a}async function VA(e,t){let n=e.geometry;if(!n.userData.plants)return!1;let o=new Map,a=b2(n.userData.plants),c=new J,s=e.matrixWorld.clone().invert(),f=a.length*86,d=new Float32Array(f*3),u=new Float32Array(f*3),A=new Uint16Array(f*2),i=new Uint16Array(f),l=new Uint8Array(f),m=new Uint8Array(f),h=new Uint8Array(f),x=new Uint32Array(a.length*3*80),p=0,y=0,B=0;function g(b,r,v){x[y++]=b,x[y++]=r,x[y++]=v}for(let b of a){let te=function(ne,ve,Ae,Me,K,fe,be,Re){let Qe=p++;return c.set(ne,ve,Ae).applyMatrix4(s),d[Qe*3]=c.x,d[Qe*3+1]=c.y,d[Qe*3+2]=c.z,u[Qe*3]=r,u[Qe*3+1]=v,u[Qe*3+2]=w,A[2*Qe]=Math.round(65535*Fa(fe)),A[2*Qe+1]=Math.round(65535*Fa(be)),i[Qe]=Math.round(65535*Fa(Me)),l[Qe]=K,h[Qe]=H,m[Qe]=Math.round(255*Fa(Re/1.5)),Qe},Z=function(ne,ve,Ae,Me,K){let fe=te(ne,ve,Ae,Me,0,0,K,.74);te(ne,ve,Ae,Me,0,1,K,1.08),$>=0&&(g($,$+1,fe),g(fe,$+1,fe+1)),(K===0||K===.61||K===.95||K===1)&&oe.push(fe),$=fe},pe=function(ne,ve,Ae,Me,K,fe,be,Re){let Qe=La(ne),tt=rn(ne),Ge=ve*Qe-Ae*tt,et=ve*tt+Ae*Qe,de=Ge*ue+Me*le;return te(V+U*(R*de-M*et),O+U*(Me*ue-Ge*le),Y+U*(M*de+R*et),1,K,fe,be,Re)};B&&!(B%32)&&await t(),B++;let{x:r,y:v,z:w}=b,I=Vr(rn(21.92*r+43.17*w)*31415.926),C=Vr(I*23.47),Q=Vr(I*137.16),k=Vr(I*317.13)*Qs,R=La(k),M=rn(k),S=rn(1.13*r+.62*w)*rn(.84*w-.45*r),T=I<.1+.15*Math.max(0,S)?3:I>.96+.1*Math.min(0,S)?4:b.yellow??C>.5?2:1,z=T===4,L=T===2,F=T===3,D=b.n&&b.h/b.n>.13&&b.h/b.n<.65,G=(D?b.h/b.n:.32+.1*C)*(.96+.28*(Q-.42)+.068*S+(z?.19:L?-.04:F?-.08:0)),U=(.046+.018*C)*Fa(G*3.8+.14)*(z?.66:F?.77:L?.87:1),H=Math.round(255*Fa(G*2.45)),N=D?Math.min(.76,.57*G/Math.max(.001,Math.hypot(b.dx,b.dz)/b.n)):0,P=D?b.dx*N/b.n:.07*R,W=D?b.dz*N/b.n:.07*M,q=(z?.07:.022)+.012*C,V=r+P+R*q,O=v+G,Y=w+W+M*q,ee=p,ae=[],oe=[];o.set(ee,ae);let $=-1;for(let ne of[0,.32,.61,.82]){let ve=ne*ne,Ae=ne*(1.16-.16*ne),Me=z?.028*ve:q*ve,K=r+P*Ae+R*Me,fe=v+ne*G,be=w+W*Ae+M*Me;if(Z(K,fe,be,ve,ne),ne===0||ne>.7)continue;let Re=k+(ne<.5?2.56:-.42)+Q*.8,Qe=La(Re),tt=rn(Re),Ge=(ne<.5?.096:.072)*(.71+.49*C),et=(mt,dt,Pt,At)=>te(K+(Qe*mt-tt*dt)*Ge,fe+Pt*Ge,be+(tt*mt+Qe*dt)*Ge,ve,6,.5+dt*1.98,mt,At),de=et(0,0,0,.67),He=et(.51,-.24,.37,.87),Ne=et(.52,0,.31,1.18),ot=et(.55,.22,.4,.74),Oe=et(1,0,.73+Q*.19,1.21);ae.push(de,He,Oe,de,Oe,ot),g(de,He,Ne),g(de,Ne,ot),g(He,Oe,Ne),g(Ne,Oe,ot)}z&&(Z(V-.073*R,O+.002,Y-.073*M,.86,.91),Z(V-.046*R,O+.026,Y-.046*M,.96,.95),Z(V-.022*R,O+.014,Y-.022*M,.995,.98)),Z(V,O,Y,1,1);for(let ne=1;ne<oe.length;ne++){let ve=oe[ne-1],Ae=oe[ne];ae.push(ve,ve+1,Ae,Ae,ve+1,Ae+1)}let me=z?1.85+.28*C:.108+.5*Vr(I*52.1),ue=La(me),le=rn(me),he=pe(0,0,0,-.145,7,.5,0,.68),Te=p;for(let ne=0;ne<5;ne++)pe(ne*Qs/5,.306,0,.066,7,ne/4,1,.89+.19*rn(ne*3+k));for(let ne=0;ne<5;ne++)g(he,Te+ne,Te+(ne+1)%5);let Fe=z||L||F?5:8,ke=z?1.25:L?.71:F?.28:.31+.12*Q,ie=pe(0,0,0,0,T,.5,0,.73),ge=[];for(let ne=0;ne<Fe;ne++){let ve=I*Qs+Qs*ne/Fe,Ae=.91+.167*Vr(I*27+9.13*ne),Me=(F?.335:z?.548:L?.5:.271)*Ae,K=ke*(.77+.47*Vr(ne*4.31+17*I)),fe=.99+.161*La(ve+k-.45)+.103*rn(ne*71.3+I),be=(He,Ne,ot,Oe)=>pe(ve,He*Ae,Ne*Me,ot,T,.5+.5*Ne,He,Oe*fe),Re=be(.43,-.89,.39*K,.85),Qe=be(.45,.91,.42*K,.98),tt=be(.748,-1,.8*K+.09,1.12),Ge=be(.787,.98,.82*K+.073,.96),et=be(.96,-.491,K+.032,1.18),de=be(1,.4,.906*K,1.02);if(ge.push(tt,de),L||z){let He=be(.591,0,.34*K,.81);g(ie,Re,He),g(ie,He,Qe),g(Re,tt,He),g(tt,et,He),g(He,et,de),g(He,de,Ge),g(He,Ge,Qe)}else g(ie,Re,Qe),g(Re,tt,et),g(Re,et,Qe),g(Qe,et,de),g(Qe,de,Ge)}for(let ne=0;ne<ge.length;ne++)ae.push(ie,ge[ne],ge[(ne+1)%ge.length]);let re=pe(0,0,0,0,5,.5,.5,.48),se=pe(0,0,0,z?.53:L?.302:.244,5,.5,.5,1.19),Ce=p,Se=z?5:L?6:8,Be=z?.107:L?.163:.193+.022*C,De=z?.344:L?.192:.122;for(let ne=0;ne<Se;ne++){let ve=Qs*ne/Se;pe(ve,Be,0,De+.025*(ne%2),5,.5+.5*La(ve),.5+.5*rn(ve),.89+.137*rn(ve))}for(let ne=0;ne<Se;ne++){let ve=Ce+ne,Ae=Ce+(ne+1)%Se;g(se,ve,Ae),g(re,Ae,ve)}}if(p>f||y>x.length)throw Error("Flower field exceeded its bounds");let E=(b,r,v,w=!1)=>n.setAttribute(b,new Ue(r.subarray(0,p*v),v,w));return E("position",d,3),E("_flower_root",u,3),E("uv",A,2,!0),E("_flower_flex",i,1,!0),E("flowerForm",l,1),E("flowerWind",h,1,!0),E("flowerTone",m,1,!0),n.deleteAttribute("normal"),n.setIndex(new Ue(p<=65535?Uint16Array.from(x.subarray(0,y)):x.subarray(0,y),1)),n.computeBoundingBox(),n.computeBoundingSphere(),o}var KA=`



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
`;var{cos:Hi,sin:Ha,abs:YA,PI:B2}=Math,Kn=-1.921;function jA(e,t,n){function f(A,i,l,m,h,x,p=.004){let y=xe(...A),B=xe(...i).sub(y),g=B.length();B.normalize();let E=(YA(B.y)>.92?xe(0,0,1):xe(0,1,0)).cross(B).normalize(),b=B.clone().cross(E),r=l/2,v=m/2,w=p,I=[[-r,-v+w],[-r+w,-v],[r-w,-v],[r,-v+w],[r,v-w],[r-w,v],[-r+w,v],[-r,v-w]],C=Ha(8*x)*.246,Q=Hi(7*x)*.726,k=(M,S)=>{let[T,z]=I[S%8],L=y.clone().addScaledVector(B,g*M).addScaledVector(E,T).addScaledVector(b,z),F=L.z<.798?.63:1,D=.53+.29*(1+z/v)+.18*YA(T)/r+.06*Hi(x);return t(L,h,F*D,g*(M-.5)+C,Q+.73*z+.64*T,-42,x)},R=e.mark().vertex;for(let M=0;M<8;M++)k(0,M),k(1,M);for(let M=0;M<8;M++){let S=R+M*2,T=R+(M+1)%8*2;e.face(S,T,S+1,T+1,!1),M>0&&M<7&&(e.face(R,T,S,void 0,!1),e.face(R+1,S+1,T+1,void 0,!1))}for(let M=0;M<16;M+=4){let S=R+M,T=R+(M+4)%16;e.farFace(S,T,S+1,T+1)}e.farFace(R,R+12,R+4,R+8),e.farFace(R+1,R+5,R+13,R+9)}function d(A,i,l,m){e.grid(3,8,(h,x)=>{let p=It*h,y=m*(1-.93*x*x*x),B=xe(A+y*Hi(p),i+y*Ha(p),l+m*(1.71*x-1.56*x*x)-.001);t(B,x===1?5650464:x>0?13215074:5390387,.95+.31*Ha(p))},!1)}let u=Kn;for(let A of[-1,1]){let i=u+A*.322;f([i,.239,.746],[i,.436,.746],.049,.093,6571570,2),f([i,.386,.738],[i,.386,1.062],.062,.034,7557691,5),f([i,.267,.77],[i,.379,.997],.041,.036,7557691,6),d(i,.252,.793,.007)}f([u-.482,.413,.888],[u+.482,.413,.888],.328,.028,7557691,4),f([u-.478,.504,.769],[u+.478,.504,.769],.031,.153,6571570,1);for(let A of[-1,1]){let i=u+A*.474;f([i,.497,.747],[i,.497,1.023],.036,.177,8476727,A+4),f([i,.59,.74],[i,.59,1.028],.058,.03,9727815,A+7)}f([u-.492,.459,1.038],[u+.492,.459,1.038],.038,.084,8476727,3),f([u-.492,.544,1.038],[u+.492,.544,1.038],.038,.084,8476727,6),f([u-.5,.421,1.042],[u+.5,.421,1.042],.049,.021,6767919,8),f([u-.512,.59,1.043],[u+.512,.59,1.043],.058,.03,9727815,7);for(let A of[-1,1])for(let i of[.461,.536])d(u+A*.466,i,1.057,.006);e.grid(5,21,(A,i)=>{let l=.562+.008*Ha(B2*i)+.004*Ha(27*A+4*i)+.003*Hi(28*i+A),m=xe(u+(A-.5)*.932,l,1.026-.247*i);t(m,n(4732704,6309936,i),.64+.18*Ha(13*A+6*i),2*A-1,i,-85,0)},[3,2])}var{cos:st,sin:We,abs:Ni,PI:go}=Math,I2=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],R0=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],C2=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function Na(e,t,n,o){return a=>{let c=1-a;return e.clone().multiplyScalar(c*c*c).addScaledVector(t,3*c*c*a).addScaledVector(n,3*c*a*a).addScaledVector(o,a*a*a)}}function JA(e,t=[]){let n=[],o=new ft,a=new ft,c=[{vertex:0,near:0,far:0}],s=(g,E,b)=>o.set(g).lerp(a.set(E),b),f=xe(0,0,0),d=0,u=0;function A(g,E,b=1,r=0,v=0,w=0,I=0){let C=e.point(f.set(g.x+d,g.y-u,g.z),E,b);return n.push(Math.round(127*r),Math.round(127*v),w,Math.round(125*We(I*19.3))),C}function i(g,E,b,r,v){let w,I,C;e.grid(r,4,(Q,k,R)=>{if(!R){w=g(k);let z=g(k+.001).sub(g(k-.001)).normalize();I=z.clone().cross(xe(1,0,.47)).normalize(),C=z.cross(I)}let M=It*Q,S=E+(b-E)*k,T=w.clone().addScaledVector(I,S*st(M)).addScaledVector(C,S*We(M));A(T,s(4608817,9349972,k),.86+.26*st(M+.5),2*Q-1,k,0,v)},[1,r>7?4:3])}function l(g,E,b,r,v,w,I=!1){let C=st(E),Q=We(E),k=.59*We(w*7),R=We(w*3.4)>.26,M=I?R?5276754:9675598:R?7379288:10990417,S=I?4:b>.105?7:5,T=I?2:4;e.grid(S,T,(z,L)=>{let F=2*z-1,D=Ni(F),_=We(go*(.005+.99*L)),G=.96+.046*We(L*27+w)+.043*We(L*35+F),U=I?1+.13*We(11*L+w)+.086*st(7*L):1,H=r*U*_**(I?.62:.86)*(.54+.97*L)*F*G,N=L*b,P=.218*b*We(w*4)*L*L,W=k+.53*We(w*6+.7)*L+.128*We(7*L+w),q=H*st(W)+P,V=v*L+b*(.26*We(L*go*.97)-.095*L*L)+H*We(W)+r*_*(.163*D+.132*We(L*8+w)*F),O=g.clone().add(xe(C*N-Q*q,V,Q*N+C*q));O.z=Math.max(.818,O.z);let Y=R?1129520:1327920,te=(.192+.73*L)*(.93+.15*We(w)),ee=.61+.28*L+.23*st(E),ae=(I?.98:1.06)*ee*(1-.22*F+.14*D+.09*We(L*7+w))*(.58+.51*Math.min(1,Math.max(0,(O.y-.54)*6.9)));A(O,s(Y,M,te),ae,F,L,42,w)},[T,Math.ceil(S/2)])}function m(g,E,b){let[r,v,w,I,C,Q,k,R,M,S]=g,T=S>1,z=xe(Kn+r,v,w),L=xe(I,C,Q).normalize(),F=xe(0,1,0).cross(L).normalize(),D=L.clone().cross(F),_=O=>F.clone().multiplyScalar(st(O)).addScaledVector(D,We(O)),G=(O,Y,te)=>z.clone().addScaledVector(L,k*Y).addScaledVector(_(O),k*te),U=b*3.81,H=E.clone().lerp(z,.43).add(xe(.03*We(b),.024,-.019*st(b*4))),N=Na(E,H,G(0,-1.06,0),z);i(N,.0039,.0027,8,b);let P=Math.atan2(w-E.z,Kn+r-E.x);for(let O=0;O<(T?1:3);O++){let Y=.229+O*.176+.026*We(b),te=.096+.021*st(b*7+O)-.017*O,ee=P+(O%2?1:-1)*(1.14+.45*st(b+O));l(N(Y),ee,te,te*(.298-.022*O),.034-.005*O+.022*st(b*6+O),b+2.16*O)}for(let O=0;O<5;O++){let Y=U+O*It/5,te=_(Y-go/2);e.grid(4,2,(ee,ae)=>{let oe=2*ee-1,$=-.195+.255*ae+(T?.56*ae*ae:-.082*ae*ae),Z=.036+(T?.388:.516)*We(ae*1.78),me=G(Y,$,Z).addScaledVector(te,k*.15*oe*(.04+We(ae*go)));A(me,s(3167288,9083457,ae),ee===.5?1.14:.81,oe,ae,0,Y)},!1)}let[W,q,V]=I2[R];for(let O=0;O<M;O++){let Y=U+2.49*O,te=U+O*It/M+.078*st(Y*6),ee=_(te-go/2),ae=_(te),oe=.973+.064*st(Y*3),$=(T?.317:We(go/M)*.99)*(.94+.14*We(Y*7)),Z=S+.11*We(Y*4)+.103*(O%2),me=.129*st(Y*5);e.grid(T?4:8,T?4:8,(ue,le)=>{let pe=2*ue-1,he=Ni(pe),Te=pe*pe,Fe=$*(.049+We(go*(.009+.958*le))**.59)*(.61+.798*le),ke=le*le*le,ie=.045*(1-he)**3,ge=.021*st(pe*6+Y)+.011*We(pe*14+Y*4)-ie,re=.038+oe*le+ke*(ge-.044*Te),se=.012+le*(.14+Z*le)+ke*(me+.063*We(pe*6+Y)-.19)+Te*Fe*(.33+.14*st(Y))+.119*Fe*pe*(We(Y*8)+.61)+.011*le*We(9*pe+Y*3);T&&(re=.032+.38*We(2.55*le),se=.012+le*1.04-.079*ke*Te);let Ce=z.clone().addScaledVector(ae,k*re).addScaledVector(ee,k*Fe*pe).addScaledVector(L,k*se),Se=le<.5?s(W,q,Math.min(1,2.3*le)):s(q,V,2*le-1),Be=(.86+.052*le+.081*st(te))*(.96+.129*pe+.087*st(2*go*pe+Y)*le-.172*he**4);A(Ce,Se,Be,pe,le,85,Y)},T?[2,2]:[4,3])}if(T){e.grid(3,8,(O,Y)=>{let te=G(O*It,.788+.279*Y,.245*st(go*.5*Y));A(te,s(W,q,Y),.69+.26*Y)},[2,3]);return}e.grid(4,12,(O,Y)=>{let te=O*It,ee=G(te,.026+.172*We(go*.5*Y),.186*st(go*.5*Y));A(ee,s(9782044,R===0?16761134:16230950,Y),.76+.42*Y+.12*We(te),2*O-1,Y,127,U)},[3,2]);for(let O=0;O<15;O++){let Y=U+O*It/15+.066*We(O*7),te=.029+.008*st(Y*8),ee=G(Y,.145+.044*We(Y*7),.234+.035*st(Y*7+U)),ae=G(Y,.032,.14),oe=_(Y-go/2),$=ee.clone().addScaledVector(L,k*.034),Z=ee.clone().addScaledVector(L,-k*.034),me=A(ae.clone().addScaledVector(oe,-k*.013),11883814),ue=A(ae.clone().addScaledVector(oe,k*.013),11883814),le=A(ee.clone().addScaledVector(oe,-k*.013),16766055),pe=A(ee.clone().addScaledVector(oe,k*.013),16766055);e.face(me,ue,le,pe,!1);let he=A($,16772225,1.34),Te=A(Z,12938258),Fe=O%3===1?16759848:16765510;for(let ke=0;ke<4;ke++)A(ee.clone().addScaledVector(_(Y+ke*go/2),te*k),Fe,.98+.14*We(Y+ke));for(let ke=0;ke<4;ke++){let ie=Te+1+ke,ge=Te+1+(ke+1)%4;e.face(ie,ge,he,void 0,!1),e.face(ge,ie,Te,void 0,!1)}}}function h(g,E,b){let[r,v,w]=E,I=Math.atan2(w,r),C=xe(g.x+r,v,g.z+w),Q=Na(g,g.clone().add(xe(.065*r,.104,.017)),C.clone().add(xe(-.36*r,.027,-.26*w)),C);i(Q,.004,.0021,5,b);for(let k=0;k<6;k++){let R=k*2.4+b,M=k>>1,S=.387+.227*M+.037*(k%2),T=.113+.023*st(R)-.009*M,z=.052-.011*M+.038*We(4*R),L=I+(k%2?1:-1)*(.765+.481*st(R)+.26*M)+.298*We(b);l(Q(S),L,T,T*(.287+.059*st(3*R)),z,R)}l(C,I+.132*We(b),.097+.028*We(b*8),.03,.016+.027*st(b),b)}function x(g){for(let{x:b,z:r,seed:v,shoots:w,heads:I,buds:C}of g){c.push(e.mark());let Q=xe(Kn+b,.541,r),k=Na(Q,xe(Q.x,.584,r+.011),xe(Q.x-.025*We(v),.617,r),xe(Q.x+.025*st(v),.655,r+.026));i(k,.0061,.0042,5,v);for(let R=0;R<w.length;R++){let M=v+R*.896,S=Q.clone().add(xe(.043*st(M*3),0,.048*We(M)));h(S,w[R],M)}for(let R=0;R<C.length;R++)m([...C[R],5,1.18],k(.46+R*.16),v+2.35+R);for(let R=0;R<I.length;R++)m(I[R],k(.52+.148*R),v+.91*R)}for(let b=0;b<8;b++){let r=b*2.48+(g===R0?.9:1.8),v=xe(Kn-.397+.112*b,.548,.969+.019*We(r)),w=v.clone().add(xe(.026*st(r),.097+.025*We(r*23),.051)),I=Na(v,v.clone().add(xe(0,.059,.01)),w.clone().add(xe(.021,0,-.03)),w);i(I,.0029,.0023,4,r);for(let C=0;C<5;C++){let Q=r+C*2.379;l(I(.641+.089*C),1.57+2.49*st(Q),.096+.022*We(Q),.032,.017+.013*st(Q*3),Q,!0)}}c.push(e.mark());let E=g===R0?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[b,r,v,w]of E){let I=xe(Kn+b,.548,.951),C=xe(I.x+.332*v,.623,1.094),Q=Na(I,I.clone().add(xe(.014,.151,.061)),C.clone().add(xe(-.005,.046,0)),C),k=xe(I.x+v,r,1.104+.021*st(w)),R=Na(C,C.clone().add(xe(.017,.48*(r-.623),.021)),k.clone().add(xe(.035*We(w),.031,.013)),k);i(Q,.003,.0026,6,w),i(R,.0026,.0013,6,w);for(let S=0;S<3;S++){let T=w+2.4*S;l(Q(.31+.189*S),1.57+We(T),.094+.019*We(T),.033,.006+.026*st(T),T)}let M=Math.ceil((.66-r)*29);for(let S=0;S<=M;S++){let T=S/M,z=R(T),L=w+3.71*S,F=(.054+.014*st(L))*(1-.32*T),D=S===M?.21*We(L):(S%2?1:-1)*(.794+.35*We(L)),_=-.143+.63*st(L*3);e.grid(5,4,(G,U)=>{let H=2*G-1,N=H*.413*F*We(go*(.005+.99*U))**.66*(1.36-.767*U),P=F*U-.29*Ni(N),W=xe(z.x+We(D)*P+st(D)*N,z.y-st(D)*P+We(D)*N,z.z+.28*F*We(go*U)+.24*Ni(N)+_*N+.25*P),V=S>=M-2?10795347:st(L)>.49?7442767:6133577;A(W,s(1654311,V,.36+.63*U),.834-.197*H+.127*We(L*7),H,U,42,L)},[4,3])}}jA(e,A,s)}x(R0),d=5.838-Kn,u=.043,x(C2);let p=e.finish("Kitchen wildflowers"),y=p.geometry,B=new Int8Array(4*y.attributes.position.count);B.set(n,c[1].vertex*4);for(let g=0;g<t.length;g+=5)B.set([Math.round(127*t[g+1]),Math.round(127*Math.min(1,t[g+2])),t[g+3],Math.round(125*We(t[g+4]*19.3))],t[g]*4);return y.setAttribute("floret",new rA(B,4,!0)),S2(p,c,e.mark()),p}function S2(e,t,n){let o=e.geometry,a=o.attributes.position,c=xe(0,0,0),s=new nt,f=new po;for(let E=0;E<t.length;E++){let b=t[E],r=(t[E+1]??n).vertex;b.box=new pt;for(let v=b.vertex;v<r;v++)b.box.expandByPoint(c.fromBufferAttribute(a,v));b.box.expandByScalar(.195)}let d=null;e.onBeforeShadow=()=>{let E=e.userData.lod;E.near===o.index&&!o.drawRange.start&&o.drawRange.count===1/0&&(d=o.index,o.setIndex(E.far))},e.onAfterShadow=()=>{d&&o.setIndex(d),d=null};let{near:u,far:A}=e.userData.lod,i=t[1].near-t[1].far,l=new Ue(new u.array.constructor(A.count+i),1);l.array.set(u.array.subarray(0,t[1].near)),l.array.set(A.array.subarray(t[1].far),t[1].near);for(let E of[...t,n])E.mixed=E.far?E.far+i:0;let m=xe(Kn,.705,.924),h=xe(5.838,.662,.924),x=xe(0,0,0),p=!1,y=!1,B=xe(4.666,1.216,-8.097),g=(E,b)=>c.copy(E).applyMatrix4(e.matrixWorld).distanceToSquared(x)>b*b;e.onBeforeRender=(E,b,r)=>{if(o.drawRange.start||o.drawRange.count!==1/0||r.isArrayCamera||o.index!==u&&o.index!==A)return;let v=o.index===u?"near":"far";x.setFromMatrixPosition(r.matrixWorld),v==="near"&&g(m,6)&&g(h,6)&&(v=g(B,6)?"far":"mixed",o.setIndex(v==="far"?A:l),y=!0),s.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse).multiply(e.matrixWorld),f.setFromProjectionMatrix(s);let w=0,I=t.length;for(;w<I&&!f.intersectsBox(t[w].box);)w++;for(;I>w+1&&!f.intersectsBox(t[I-1].box);)I--;if(!w&&I===t.length)return;let C=(t[w]??n)[v];o.setDrawRange(C,(t[I]??n)[v]-C),p=!0},e.onAfterRender=()=>{y&&o.setIndex(u),y=!1,p&&o.setDrawRange(0,1/0),p=!1}}function XA(e){e.uniforms.uGardenBrush=Ao(),e.uniforms.uTimber=Io(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=In+Yo+`varying vec4 vFloret;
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
    }`)}var{sin:Pe,cos:Rt,pow:$A,PI:Kr}=Math,Rs={x:1.466,y:2.511,z:-8.026,pitch:.36};function e1([e,,t],n,o=null){let a=Or({lod:!0}),c=[];[[-.19,2.44,1.52,.41,.23,-.56],[.78,2.17,1.22,.34,-.12,.44],[1.53,2.66,1.66,.43,.24,-.56],[2.44,2.04,1.27,.4,-.14,.55],[3.26,1.94,1.49,.34,.19,-.61],[4.13,2.55,1.63,.44,-.22,.48],[4.84,1.85,1.12,.29,.11,-.68],[5.43,2.21,1.3,.37,-.15,.5]].forEach(([d,u,A,i,l,m],h)=>{function x(g){let E=.135+u*g,b=l*(Pe(5*g)*g+.24*Pe(10*g));return xe(e+.156*(1-g)**5+E*Rt(d)-b*Pe(d),0,t+E*Pe(d)+b*Rt(d))}function p(g,E,b,r,v){a.grid(v?12:25,v?10:22,(w,I)=>{let C=2*w-1,Q=g(I),k=Pe(15*I+h*13)*Pe(Kr*I),R=Pe(12*w+.6*Pe(5*I+h)+h)*(1-C*C),M=C*b*(1.12-I*.8)*(1+.07*k);Q.x-=M*Pe(E),Q.z+=M*Rt(E);let S=$A(1-I,v?1.7:5.2),T=$A(Math.max(0,1-C*C),.92),z=r*(.8*S+.17*(1-I))+.04*k,L=T*(z+.098)*(1+.055*R)-.086-.19*I**3;Q.y=n(Q.x,Q.z)+L;let F=L<.084+.035*R+.041*k&&I>.29,D=.94+.084*R+.055*Pe(49*w+h+3*I)+.083*k,_=o?F?14014367:16775662:F?9602121:8807239;a.point(Q,_,D*(.72+.32*T+.043*C)),c.push(.02+.067*h+w*b*.59+.009*Pe(7*I+h),.05+.89*I-.017*R)})}p(x,d,i,A,!1);let y=x(.3+.047*Pe(17*h)),B=d+m;h%2===0&&p(g=>y.clone().add(xe(Rt(B)*1.29*g+l*Pe(7*g)*g,0,Pe(B)*1.29*g+.08*Pe(5*g))),B,.178,.287,!0)});let f=a.finish("Exposed tree roots");return o&&(f.geometry.setAttribute("uv",new ze(c,2)),f.material.map=o),f}var M2=[.12,.42,.68,.88,.99,1,.86,.4],Q2=[.1,.42,.74,.93,.97,.78,.46,.02];function t1(e,t,n,o,a,c,s,f,d,u=!1){let A=u?M2:Q2,i=A.length-1;e.grid(i,4,(l,m,h,x)=>{let p=2*l-1,y=Math.abs(p),B=u?0:.05*Pe(m*23+d)+.04*Pe(m*37+p*2),g=A[x]*(1+B*y),E=m*m*m,b=u?m+E*(.05*y-.075*(1-y)**2+.02*Pe(p*7+d)):m-.03*y*m,r=u?(.52*p*p*g+m*m)*.64+E*(.1*Pe(p*4+d)-.16*y*y)+.06*Pe(d*3)*p:(.3*y*g+m*m)*.64+.1*y*Pe(m*15+d+p*2)*g,v=n.clone().addScaledVector(o,b).addScaledVector(a,p*g).addScaledVector(c,r);t(e.point(v,k0(s,f,m),(u?.98+.05*p:1.04-.09*p-.05*y)*(.78+.3*m)),p,m,u?85:42,d)},[4,u?5:4])}var R2=new ft,k2=new ft,k0=(e,t,n)=>R2.set(e).lerp(k2.set(t),Math.min(1,n*1.55)),ZA=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function T2(e,t,n,o,a,c,s,f,d,u){e.grid(ZA.length-1,2,(A,i,l,m)=>{let[h,x]=ZA[m],p=2*A-1,y=l===1?Math.max(0,h):h,B=.2*Pe(Kr*Math.max(0,h))-.17*h*h,g=n.clone().addScaledVector(a,s*y).addScaledVector(o,s*x*p).addScaledVector(c,s*(B-.24*x*Math.abs(p)));t(e.point(g,k0(f,d,.18+.62*x*Math.abs(p)+.3*Math.max(0,h)),(l===1?1.26:.88+.14*p)*(.86+.12*Rt(u*5))),p,Math.max(0,h),42,u)},[2,3])}function D2(e,t,n,o,a,c,s,f=5){let d=o.clone().normalize(),u=xe(0,1,0).cross(d).normalize(),A=d.clone().cross(u);for(let l=0;l<f;l++){let m=It*l/f+s,h=a*(f===5?.54:.31),x=u.clone().multiplyScalar(Rt(m)).addScaledVector(A,Pe(m)).multiplyScalar(a*(1+.13*Pe(l*13+s))),p=A.clone().multiplyScalar(Rt(m)*h).addScaledVector(u,-Pe(m)*h);t1(e,t,n,x,p,d.clone().multiplyScalar(a*(.39+.26*Rt(5*l+s))),...c,s+l*2.4,!0)}let i=(l,m,h)=>n.clone().addScaledVector(d,a*m).addScaledVector(u,a*h*Rt(l)).addScaledVector(A,a*h*Pe(l));e.grid(3,8,(l,m)=>{let h=l*It;t(e.point(i(h,.02+.17*Pe(Kr*.5*m),.19*Rt(Kr*.5*m)),k0(10115614,15905340,m),.78+.36*m+.1*Pe(h)),2*l-1,m,127,s)},[2,3]);for(let l=0;l<11;l++){let m=l*It/11+s,h=.17+.05*Pe(l*7),x=.27+.04*Rt(l*5+s),p=e.point(i(m,h-.03,x-.045),14257954,.9),y=e.point(i(m-.13,h+.02,x),16764764,1),B=e.point(i(m+.13,h+.02,x),15773754,1),g=e.point(i(m,h+.05,x+.045),16770442,1.1);e.face(p,y,B,g,!1)}}function o1(){let e=Or({lod:!0}),t=[],n=(c,s,f,d,u)=>t.push(c,s,f,d,u),o=[14268539,16773589],a=[12546915,15314325];for(let[c,s,f,d,u]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let A=xe(c,1.137,-8.051+.034*Pe(d));for(let i=0;i<18;i++){let l=d+i*2.4,m=.095+.07*(.5+.5*Pe(i*4+d)),h=xe(m*Pe(l)+f*.5,s*(.48+.48*Rt(i*3.7))+.055,m*Rt(l)-.042),x=A.clone().addScaledVector(h,.31);e.tube(A,x,.0038,.0024,6844732,4,!1);let p=.029+.012*(.5+.5*Pe(i*2.3+d));t1(e,n,x,h,xe(p*Rt(l),.012*Pe(i),-p*Pe(l)),xe(.002,-.105,-.029),i%3?4807993:4875079,i%3?9281112:9218677,l)}for(let i of u){let l=A.clone().add(xe(f*.36+.055*Rt(i),.141,-.06+.033*Pe(i))),m=l.clone().add(xe(.073*Pe(i)+f,s+.053*Rt(4*i),-.084+.063*Rt(i)));e.tube(A,l,.004,.003,7963731,5,!1),e.tube(l,m,.003,.002,9543773,5,!1),EA(e,l,i,.017,.054,.083,5598023,10200425,.019);let h=d===3||d===5||d===7||d===15;D2(e,n,m,xe(.72*Pe(i),.61+.44*Pe(3*i),-.87),.037+.011*Rt(7*i),h?a:o,i,h?5:8)}}for(let[c,s,f,d]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let u=i=>xe(c+f*i+.024*Pe(i*6+c*4),1.205+.035*Pe(Kr*Math.min(1,i*5))-s*i,-8.185-.095*Math.min(1,i*5)-.012*Pe(i*7+c*9)),A=u(0);for(let i=1;i<=d;i++){let l=i/d,m=u(l),h=i*2.4+c*31,x=i%2?1:-1;e.tube(A,m,.0034-.0016*l,.0032-.0018*l,7039551,4,!1);let p=(.066-.026*l)*(1+.16*Pe(h)),y=x*(.62+.34*Pe(h*1.7))*(1-.45*(i===d)),B=xe(Rt(y),-Pe(y),.16*Pe(h*2.3)).normalize(),g=xe(.25*x*Rt(h),.34+.16*Pe(h*3),-1).normalize(),E=g.clone().cross(B).normalize();E.y>0&&E.negate();let b=m.clone().addScaledVector(B,x*(.026-.012*l)).add(xe(0,.006,-.012-.006*Pe(h)));T2(e,n,b,B,E,g,p,l>.8?6586943:i%2?2902581:4088640,l>.8?11846760:i%2?6061385:9415004,h),A=m}}return JA(e,t)}function n1(){let e=Or({lod:!0}),t=5260085,n=8743241;function o(A,i,l,m,h,x,p,y=0){let B=[];for(let E of[-1,1])for(let b of[-1,1])for(let r of[-1,1]){let v=b*h*.5,w=r*x*.5;B.push(xe(A+E*m*.5,i+v*Rt(y)-w*Pe(y),l+w*Rt(y)+v*Pe(y)))}function g(E,b,r,v,w){let I=e.point(B[E],p,w),C=e.point(B[b],p,w);e.face(I,C,e.point(B[r],p,w),e.point(B[v],p,w))}g(0,2,4,6,1),g(1,5,3,7,.68),g(0,1,2,3,.61),g(4,6,5,7,.84),g(2,3,6,7,1.23),g(0,4,1,5,.45)}let a=[8685940,8292471,8555900,7898229,8884603];for(let A of[4.6655,-1.6345])for(let i of[-1,1]){let l=A+i*.857,m=2.815+.011*Pe(6*l);for(let h=0;h<5;h++){let x=h*13+l,p=l+(h-2)*.099,y=m+.009*Rt(x*4),B=1.277+.012*Pe(x*7);o(p,y+B*.5,-7.854,.097,B,.061,a[(h+(i===1?2:0))%5]);for(let g=0;g<7;g++){let E=p+.043*Pe(7*g+x),b=y+(g%2?1.276:0),r=(g%2?-1:1)*(.062+.057*Pe(3*g+x)),v=-7.8856,w=e.point(xe(E-.008,b,v),11442037),I=e.point(xe(E+.006,b,v),11836280);e.face(w,I,e.point(xe(E+.003,b+r,v),9011560))}}for(let h of[.19,1.071]){let x=m+h;o(l,x,-7.901,.5,.079,.039,7633766),o(l,x+.038,-7.926,.5,.009,.009,10921346),o(l-i*.117,x,-7.926,.31,.028,.011,t),e.tube(xe(l-i*.267,x-.038,-7.92),xe(l-i*.267,x+.038,-7.92),.014,.014,t,7);for(let p of[0,.19])e.blob(l-i*p,x,-7.935,.01,.01,.005,10059869,0,4)}}let c=Rs.x;for(let A of[-1,1]){let i=c+.643*A;o(i,2.33,-7.837,.063,.394,.081,6902584),o(i,2.449,-8.046,.058,.062,.47,8020550,-Rs.pitch),o(i,2.321,-8.036,.064,.063,.428,n,.56)}for(let A=0;A<10;A++){let i=c+(A-4.5)*.165,l=.011*Rt(A*1.35)-.016*Pe(A*Kr/9);o(i,Rs.y+l*.4,Rs.z,.163,.044,.598+.016*Pe(A*3),[8744275,9599835,9008734][A%3],-Rs.pitch)}o(c,2.373,-8.289,1.683,.079,.054,7757896),o(c,2.417,-8.302,1.695,.019,.058,10127725);let s=2.377,f=-8.098,d={x:s,z:f,plate:e.mark().vertex};o(s,2.027,-7.824,.105,.239,.064,t),d.arm=e.mark().vertex,o(s,2.082,-7.962,.032,.034,.341,t),e.tube(xe(s,2.08,f),xe(s,1.961,f),.012,.012,t),d.hood=e.mark().vertex,e.tube(xe(s,1.89,f),xe(s,1.993,f),.167,.029,6969410,8),d.glass=e.mark().vertex,e.tube(xe(s,1.626,f),xe(s,1.895,f),.096,.126,14797206,8),d.cage=e.mark().vertex;for(let A=0;A<8;A++){let i=A*Kr/4;e.tube(xe(s+.096*Rt(i),1.627,f+.096*Pe(i)),xe(s+.126*Rt(i),1.89,f+.126*Pe(i)),.009,.009,t,5)}d.foot=e.mark().vertex,e.tube(xe(s,1.581,f),xe(s,1.645,f),.048,.119,t,8),d.end=e.mark().vertex;let u=e.finish("Weathered shutters, rain board and lantern");return u.material.userData.lantern=d,u}var Pi=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],r1=[3.215,3.375],z2=.112;var Sn=e=>e.toFixed(4),a1=({foot:e,lean:t})=>`vec2(${Sn(e[0])}, ${Sn(e[2])}) + vec2(${Sn(t[0])}, ${Sn(t[1])}) * (p.y - ${Sn(e[1])})`,s1=`
uniform sampler2D uTimber;
vec3 linePosts(vec3 c, vec3 calm, vec3 p, float near) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${a1(Pi[1])} : ${a1(Pi[0])}); float r = length(d), up = p.y - (second > .5 ? ${Sn(Pi[1].ground)} : ${Sn(Pi[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${Sn(z2)} || p.y > 3.62) return c;

  vec2 t = vec2(-d.y, d.x) / max(dot(d, d), .0004) / 6.2831853, gx = vec2(dx.y, dot(t, dx.xz)), gy = vec2(dy.y, dot(t, dy.xz)), q = vec2(p.y + second * 3.7, turn);
  float round_ = turn + .5, inLash = step(${Sn(r1[0])}, p.y) * step(p.y, ${Sn(r1[1])}) * smoothstep(.081, .085, r);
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
`;var Gi=1e-4,Yn=48;function i1(e,t,n=[]){let o=new Int16Array(e*4);for(let s=0;s<e;s++)o[s*4+3]=1;let a=new Int8Array(e).fill(-1),c=new Uint32Array(e);return t.forEach(({ids:s},f)=>s.forEach((d,u)=>{a[d]=f,c[d]=u})),t.forEach(({ids:s,at:f},d)=>{let u=s.map(f),A=0,i=0;for(let[r,v]of u)A=Math.max(A,r),i=Math.max(i,v);let l=new Float32Array(Yn).fill(-1),m=new Float32Array(Yn).fill(9),h=new Float32Array(Yn).fill(-9),x=(r,v)=>Math.min(Yn-1,Math.max(0,Math.floor(r/v*Yn))),p=(r,v)=>{let w=x(r,A),I=x(v,i);l[w]=Math.max(l[w],v),m[I]=Math.min(m[I],r),h[I]=Math.max(h[I],r)};for(let[r,v]of u)p(r,v);for(let r=0;r<n.length;r++){let v=n[r],w=n[r%3===2?r-2:r+1];if(v>w||a[v]!==d||a[w]!==d)continue;let[I,C]=u[c[v]],[Q,k]=u[c[w]],R=Math.ceil(2*Yn*Math.max(Math.abs(Q-I)/A,Math.abs(k-C)/i));for(let M=1;M<R;M++)p(I+(Q-I)*M/R,C+(k-C)*M/R)}let y=r=>r.map((v,w)=>{let I=[r[w-1],v,r[w+1]].filter(C=>C!==void 0&&Math.abs(C-v)<.03);return I.reduce((C,Q)=>C+Q,0)/I.length}),B=y(l),g=y(m),E=y(h),b=(r,v,w)=>{let I=Math.min(Yn-1,Math.max(0,v/w*Yn-.5)),C=Math.floor(I),Q=Math.min(Yn-1,C+1);return Math.abs(r[C]-r[Q])>.05?r[x(v,w)]:r[C]+(r[Q]-r[C])*(I-C)};u.forEach(([r,v],w)=>{let I=Math.max(0,Math.min(b(B,r,A)-v,r-b(g,v,i),b(E,v,i)-r)),C=s[w]*4;o[C]=r/Gi,o[C+1]=v/Gi,o[C+2]=I/Gi,o[C+3]=d+2})}),o}var _2=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${s1}
vec3 washed(vec3 c, vec3 calm, vec4 q) {
  float near = 1. - smoothstep(9., 18., 1. / gl_FragCoord.w); if (near <= 0.) return c; if (q.w < 1.5) return linePosts(c, calm, q.xyz, near);
  vec2 p = q.xy; float hem = q.z, own = floor(q.w + .5), px = max(length(fwidth(p)), .00005), shirt = own < 3.5 || own > 5.5 && own < 6.5 ? 1. : 0.;
  vec3 k = mix(c, calm, .72);
  if (own < 2.5) k.gb = min(k.gb, k.r * vec2(.74, .13)); else if (own > 5.5 && own < 6.5) k.gb = min(k.gb, k.r * vec2(.36, .32));


  if (own > 2.5 && (own < 5.5 || own > 6.5)) {
    float light = dot(mix(k, calm, .75), vec3(.30, .59, .11)), wash = wNoise(p * 5.5 + own * 7.) * .65 + wNoise(p * 13. + own) * .35;
    vec3 white = mix(vec3(.965, .995, 1.045), vec3(1.030, 1.000, .925), smoothstep(.42, .86, light + .22 * (wash - .5)));
    k = mix(k, light * white * (1. + .035 * (wash - .5)), .86);
  }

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
`;function c1(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,a)=>{t?.call(e,o,a),o.uniforms.uTimber=Io(),o.vertexShader=`attribute vec4 aCloth; attribute vec4 aDye; varying highp vec4 vCloth; varying vec4 vDye;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${Gi}, aCloth.w); vDye = vec4(aDye.rgb * aDye.rgb, aDye.a);`),o.fragmentShader=`varying highp vec4 vCloth; varying vec4 vDye;
`+_2+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(mix(vDye.rgb, diffuseColor.rgb, vDye.a), mix(vDye.rgb, diffuse * texture2D(map, vMapUv, 2.).rgb, vDye.a), vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:Yr,cos:Pa,PI:A1,min:jr,max:Jr,abs:Ga,hypot:T0,asin:L2,floor:F2}=Math,D0=A1*2,Ua=(e,t,n)=>{let o=jr(1,Jr(0,(n-e)/(t-e)));return o*o*(3-2*o)},to={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},H2=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],Ui=e=>{let t=jr(21.9999,Jr(0,(e+2.75)/.25)),n=F2(t),o=t-n,a=u=>H2[jr(22,Jr(0,u))],[c,s,f,d]=[a(n-1),a(n),a(n+1),a(n+2)];return s+.5*o*(f-c+o*(2*c-5*s+4*f-d+o*(3*(s-f)+d-c)))},Er=[[.6,.57,.49],[.68,.62,.52]],z0=[[-2.43,.05,.03,[.609,.4,.052],[.6,.375,.048]],[-2.076,-.07,-.02,[.599,.405,.07],[.56,.35,.04]],[-1.765,.04,.05,...Er],[-1.256,-.09,.02,...Er],[-.844,.06,-.04,...Er],[-.378,-.03,.03,...Er],[-.187,.08,.02,...Er],[.529,-.05,-.04,...Er],[.859,.03,.04,[.349,.101,.094],[.539,.169,.141]],[1.162,-.08,-.02,[.389,.111,.109],[.557,.182,.148]],[1.467,.07,.03,...Er],[2.023,.02,-.05,...Er],[2.212,-.06,.03,[.68,.6,.47],[.8,.71,.55]]],jn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},N2=(e,t,n)=>{let o=e-to.mid[0],a=n-to.mid[1],c=o*to.along[0]+a*to.along[1];return[c,o*to.across[0]+a*to.across[1]-to.off,t-Ui(c)]},Wi=(e,t,n)=>[to.mid[0]+e*to.along[0]+(t+to.off)*to.across[0],n+Ui(e),to.mid[1]+e*to.along[1]+(t+to.off)*to.across[1]];function u1(e,t){let n=e.attributes.position,o=n.count,a=new Uint8Array(o),c=new Uint8Array(o*4).fill(255),s=[];for(let f=0;f<o;f++){let[d,u,A]=N2(n.getX(f),n.getY(f),n.getZ(f));if(Ga(d)>2.6||A<-.2||A>.075||Ga(u)>.11)continue;let i=z0[0];for(let g of z0)Ga(g[0]-d)<Ga(i[0]-d)&&(i=g);let l=Ga(d-i[0]),m=t(f),h=d>2.262||d<-2.475,x=(!m||h)&&T0(u,A)<(h?.024:.0175),p=!m&&l<.034&&A>.004;if(x||p){a[f]=1;let g=jr(1,.0028/Jr(1e-4,T0(u,A))),E=l<(h?.3:.17)?i[0]+Math.sign(d-i[0])*jr(l,.016):d;n.setXYZ(f,...Wi(E,u*g,A*g))}else{let g=(1-Ua(.013,.062,l))*(1-Ua(-.08,-.165,A));if(g>0){let E=Jr(-jn.nip,jr(jn.nip,u*.16));n.setXYZ(f,...Wi(d,u+(E-u)*g,A))}}!m&&l<(Ga(d)>2.45?.07:.3)&&s.push(f);let y=Jr((1-Ua(.03,.046,l))*(1-Ua(-.078,-.112,A)),a[f]?1:1-Ua(.018,.03,T0(u,A)));if(y<=0||l>.3)continue;let B=i[u>0?3:4];for(let g=0;g<3;g++)c[f*4+g]=255*Math.sqrt(B[g]);c[f*4+3]=255*(1-y)}return e.setAttribute("aDye",new Ue(c,4,!0)),n.needsUpdate=!0,{strays:s,gone:a,thin:f=>{let d=f.array,u=[];for(let A=0;A<d.length;A+=3)a[d[A]]&&a[d[A+1]]&&a[d[A+2]]||u.push(d[A],d[A+1],d[A+2]);return new Ue(new d.constructor(u),1)}}}var l1=0,f1=1,P2=2,G2=3;function U2(){let e=Qi(),t=jn.r,n=s=>{let f=s?14:6;z0.forEach(([A,i,l],m)=>{e.id=m;let h=1+.05*Yr(m*5.1),x=Pa(i),p=Yr(i),y=Pa(l),B=Yr(l);e.shift=([b,r,v])=>{let w=b*x-v*p,I=b*p+v*x;return Wi(A+w,r*y-I*B,r*B+I*y+Ui(A)-Ui(A+w))};let g=jn.head*h,E=s?[[g,1e-4],[g-6e-4,.004],[g-.0024,.0073],[g-.0054,.0094],[g-.0086,.0098],[g-.0118,.0088],[g-.0142,.007],[g-.0162,.0064],[g-.0184,.0067],[g-.022,.008],[.019,t],[.015,t],[jn.crotch,t]]:[[g,1e-4],[g-.004,.0088],[g-.01,.0096],[g-.016,.0064],[jn.crotch,t]];e.net(E.length-1,f,(b,r,v,w)=>{let[I,C]=E[w],Q=b*D0;e.put([C*Pa(Q),C*Yr(Q),I],b,I,l1)}),s&&e.net(3,f,(b,r,v,w)=>{let I=b*D0,C=t+[2e-4,.001,.001,2e-4][w];e.put([C*Pa(I),C*Yr(I),[.0108,.011,.0182,.0184][w]],b,w/3,P2)});for(let b of[-1,1]){let r=s?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],v=(w,I)=>{let C=jn.crotch+(jn.foot*h-jn.crotch)*w,Q=t*(1-.1*w)*(w>.9?Math.sqrt(Jr(.1,1-((w-.9)/.108)**2)):1),k=.004+.003*Ua(.55,1,w),R=L2(jr(.94,.003/Q)),M=R+(A1-2*R)*I;return[Q*Pa(M),b*(k+Q*Yr(M)-.003),C]};e.net(r.length-1,s?10:4,(w,I,C,Q)=>e.put(v(r[Q],w),.5+b*(.05+.4*w),v(r[Q],w)[2],l1)),e.net(r.length-1,1,(w,I,C,Q)=>e.put(v(r[Q],w),w,v(r[Q],w)[2],f1)),s&&e.net(1,10,(w,I)=>{let C=v(1,w),Q=v(1,.5);e.put(I?[0,(C[1]+Q[1])/2,C[2]-8e-4]:C,w,I,f1)})}}),e.shift=A=>A,e.id=20;let d=s?150:40,u=s?9:4;e.net(d,u,(A,i)=>{let l=to.end*(2*i-1),m=A*D0;e.put(Wi(l,to.r*Pa(m),to.r*Yr(m)),A,l,G2)})};n(!0);let o=e.index.length;n(!1);let a=e.mesh("","",null,"","").geometry,c=a.index.array;return{geometry:a,near:new Ue(c.slice(0,o),1),far:new Ue(c.slice(o),1)}}var W2=`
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
`;function d1(e){let{geometry:t,near:n,far:o}=U2(),a=new it({side:lt,fog:!0});t.setIndex(n),t.computeBoundingSphere(),a.name="line-pegs",e(a);let c=a.onBeforeCompile,s=a.customProgramCacheKey.bind(a);a.onBeforeCompile=(d,u)=>{c.call(a,d,u),d.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),d.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+W2+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},a.customProgramCacheKey=()=>s()+"|line-pegs";let f=new Ie(t,a);return f.name="The line and its pegs",f.castShadow=!0,f.receiveShadow=!1,f.userData.keepPainted=!0,f.userData.lod={near:n,far:o,on:"near"},f}var Oi=.5,br=8;function O2(e,t,n){let[o,a,c]=t,s=Array.from({length:Math.ceil((n-a)/Oi)},()=>[]);for(let i=0;i<e.count;i++){let l=e.getY(i);if(l<=a||l>=n)continue;let m=e.getX(i),h=e.getZ(i);Math.hypot(m-o,h-c)<4&&s[Math.floor((l-a)/Oi)]?.push(m,h)}let f=[],d=o,u=c,A=1;return s.forEach((i,l)=>{for(let m=0;m<4;m++){let h=[];for(let y=0;y<i.length;y+=2)Math.hypot(i[y]-d,i[y+1]-u)<A*1.45+.08&&h.push(i[y],i[y+1]);if(h.length<16)return;let x=y=>{let B=h.filter((g,E)=>E%2===y).sort((g,E)=>g-E);return(B[Math.floor(B.length*.03)]+B[Math.floor(B.length*.97)])/2};d=x(0),u=x(1);let p=[];for(let y=0;y<h.length;y+=2)p.push(Math.hypot(h[y]-d,h[y+1]-u));A=p.sort((y,B)=>y-B)[p.length>>1]}f.push([d,a+(l+.5)*Oi,u,A])}),f}function h1(e,t,n){let o=O2(e,t,n);if(o.length<4)return null;let[a,c]=[o[0],o[o.length-1]];o.unshift([a[0],a[1]-1,a[2],a[3]*1.15]),o.push([c[0],c[1]+Oi,c[2],c[3]*.8]);let s=[],f=[];return o.forEach(([d,u,A,i],l)=>{for(let m=0;m<br;m++){let h=m/br*Math.PI*2;if(s.push(d+i*Math.cos(h),u,A+i*Math.sin(h)),!l)continue;let x=(l-1)*br+m,p=(l-1)*br+(m+1)%br;f.push(x,x+br,p,p,x+br,p+br)}}),p1("Trunk shade",s,f)}function m1({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],a=new Set;for(let{patch:u,binding:A}of e){let{nx:i,ny:l}=u,m=n.length/3,h=new Set;for(let{id:x,keys:p,blend:y}of A)a.add(x),y>.3&&h.add(p[0]);n.push(...u.rest);for(let x=0;x<l-1;x++)for(let p=0;p<i-1;p++){let y=x*i+p;h.has(y)&&o.push(m+y,m+y+i,m+y+1,m+y+1,m+y+i,m+y+i+1)}}let c=t.length/3,s=[[],[]],f=1/0,d=-1/0;for(let u=0;u<c;u++)f=Math.min(f,t[u*3]),d=Math.max(d,t[u*3]);for(let u=0;u<c;u++){let A=t[u*3];!a.has(u)&&(A-f<.16||d-A<.16)&&s[A-f<.16?0:1].push(u)}for(let u of s){if(u.length<8)continue;let A=B=>{let g=u.map(E=>t[E*3+B]).sort((E,b)=>E-b);return[g[Math.floor(g.length*.05)],g[Math.floor(g.length*.95)],g[0],g[g.length-1]]},[i,l]=A(0),[,,m,h]=A(1),[x,p]=A(2),y=n.length/3;for(let B of[m,h])n.push(i,B,x,l,B,x,l,B,p,i,B,p);for(let B=0;B<4;B++){let g=(B+1)%4;o.push(y+B,y+B+4,y+g,y+g,y+B+4,y+g+4)}o.push(y+4,y+7,y+5,y+5,y+7,y+6)}return p1("Laundry shade",n,o)}function p1(e,t,n){let o=new at;o.setAttribute("position",new ze(t,3)),o.setIndex(n);let a=new Ie(o,new it({colorWrite:!1,depthWrite:!1,side:lt}));return a.name=e,a.castShadow=!0,a.userData.shadowStatic=!0,a}function g1(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var v1=`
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
`;var _o={};_o.supported=!0;_o.ready=Promise.resolve();function zo(e){if(!e)throw new Error("Assertion failed")}function qi(e){return(e&1)!==0?~(e>>>1):e>>>1}_o.decodeVertexBuffer=(e,t,n,o,a)=>{zo(o[0]===160||o[0]===161);let c=o[0]&15,s=Math.min(8192/n&-16,256),f=new Uint8Array(s*n),d=c===0?n:n+n/4,u=o.length-d,A=o.slice(u,u+n),i=c===0?null:o.slice(u+n,u+d),l=1,m=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let x=0;x<t;x+=s){let p=Math.min(t-x,s),y=(p+15&-16)>>>4,B=(y+3&-4)>>>2,g=l;l+=c===0?0:n/4,f.fill(0);for(let E=0;E<n;E++){let b=E*p,r=c===0?0:o[g+(E>>>2)]>>>((E&3)<<1)&3;if(r===2)continue;if(r===3){f.set(o.subarray(l,l+p),b),l+=p;continue}let v=l;l+=B;for(let w=0;w<y;w++){let I=o[v+(w>>>2)]>>>((w&3)<<1)&3,C=m[c===0?0:r+1][I],Q=b+(w<<4);if(C!==0)if(C===1){let k=l;l+=2;for(let R=0;R<16;R++){let M=R&7,S=o[k+(R>>>3)]>>>M&1;S===1&&(S=o[l++]),f[Q+R]=S}}else if(C===2){let k=l;l+=4;for(let R=0;R<16;R++){let M=6-((R&3)<<1),S=o[k+(R>>>2)]>>>M&3;S===3&&(S=o[l++]),f[Q+R]=S}}else if(C===4){let k=l;l+=8;for(let R=0;R<16;R++){let M=4-((R&1)<<2),S=o[k+(R>>>1)]>>>M&15;S===15&&(S=o[l++]),f[Q+R]=S}}else f.set(o.subarray(l,l+16),Q),l+=16}}for(let E=0;E<p;E++){let b=x+E;for(let r=0;r<n;r+=4){let v=c===0?0:i[r>>>2]&3;if(zo(v!==3),v===0)for(let w=r;w<r+4;w++){let I=qi(f[w*p+E]),C=A[w]+I&255,Q=b*n+w;e[Q]=A[w]=C}else if(v===1)for(let w=r;w<r+4;w+=2){let I=qi(f[w*p+E]+(f[(w+1)*p+E]<<8)),C=A[w]+(A[w+1]<<8);C=C+I&65535;let Q=b*n+w;e[Q]=A[w]=C&255,e[Q+1]=A[w+1]=C>>>8}else if(v===2){let w=r,I=f[w*p+E]+(f[(w+1)*p+E]<<8)+(f[(w+2)*p+E]<<16)+(f[(w+3)*p+E]<<24),C=A[w]+(A[w+1]<<8)+(A[w+2]<<16)+(A[w+3]<<24),Q=i[r>>>2]>>>4;C=C^(I>>>Q|I<<32-Q);let k=b*n+w;e[k]=A[w]=C&255,e[k+1]=A[w+1]=C>>>8&255,e[k+2]=A[w+2]=C>>>16&255,e[k+3]=A[w+3]=C>>>24}}}}let h=Math.max(d,c===0?32:24);if(zo(l==o.length-h),a==="OCTAHEDRAL"){zo(n===4||n===8);let x=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer),p=n===4?127:32767;for(let y=0;y<4*t;y+=4){let B=x[y+0],g=x[y+1],E=x[y+2];B/=E,g/=E;let b=1-Math.abs(B)-Math.abs(g),r=Math.max(-b,0);B-=B>=0?r:-r,g-=g>=0?r:-r;let v=p/Math.hypot(B,g,b);x[y+0]=Math.round(B*v),x[y+1]=Math.round(g*v),x[y+2]=Math.round(b*v)}}else if(a==="QUATERNION"){zo(n===8);let x=new Int16Array(e.buffer);for(let p=0;p<4*t;p+=4){let y=x[p+3],B=y&3,g=Math.SQRT1_2/(y|3),E=x[p+0]*g,b=x[p+1]*g,r=x[p+2]*g,v=Math.sqrt(Math.max(0,1-E**2-b**2-r**2));x[p+(B+1)%4]=Math.round(E*32767),x[p+(B+2)%4]=Math.round(b*32767),x[p+(B+3)%4]=Math.round(r*32767),x[p+(B+0)%4]=Math.round(v*32767)}}else if(a==="EXPONENTIAL"){zo((n&3)===0);let x=new Int32Array(e.buffer),p=new Float32Array(e.buffer);for(let y=0;y<n*t/4;y++){let B=x[y],g=B>>24,E=B<<8>>8;p[y]=2**g*E}}else if(a==="COLOR"){zo(n===4||n===8);let x=(1<<n*2)-1,p=n===4?new Uint8Array(e.buffer):new Uint16Array(e.buffer,0,t*4),y=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer,0,t*4);for(let B=0;B<t*4;B+=4){let g=p[B+0],E=y[B+1],b=y[B+2],r=p[B+3],w=(1<<31-Math.clz32(r)+1)-1,I=g+E-b,C=g+b,Q=g-E-b,k=r&w>>1;k=k<<1|k&1;let R=x/w;p[B+0]=Math.round(I*R),p[B+1]=Math.round(C*R),p[B+2]=Math.round(Q*R),p[B+3]=Math.round(k*R)}}};function qt(e,t){for(let n=e.length-1;n>0;n--)e[n]=e[n-1];e[0]=t}_o.decodeIndexBuffer=(e,t,n,o)=>{zo(o[0]===225),zo(t%3===0),zo(n===2||n===4);let a;n===2?a=new Uint16Array(e.buffer):a=new Uint32Array(e.buffer);let c=t/3,s=1,f=s+c,d=o.length-16;function u(){let p=0;for(let y=0;;y+=7){let B=o[f++];if(p|=(B&127)<<y,B<128)return p}}let A=0,i=0,l=new Uint32Array(32),m=new Uint32Array(16);function h(p){return i+=qi(p)}let x=0;for(let p=0;p<c;p++){let y=o[s++],B=y>>>4,g=y&15;if(B<15){let E=l[(B<<1)+0],b=l[(B<<1)+1],r=-1;if(g===0)r=A++,qt(m,r);else if(g<13)r=m[g];else if(g===13)r=--i,qt(m,r);else if(g===14)r=++i,qt(m,r);else if(g===15){let v=u();r=h(v),qt(m,r)}qt(l,b),qt(l,r),qt(l,r),qt(l,E),a[x++]=E,a[x++]=b,a[x++]=r}else{let E=-1,b=-1,r=-1;if(g<14){let v=o[d+g],w=v>>>4,I=v&15;E=A++,w===0?b=A++:b=m[w-1],I===0?r=A++:r=m[I-1],qt(m,E),w===0&&qt(m,b),I===0&&qt(m,r)}else{let v=o[f++];v===0&&(A=0);let w=v>>>4,I=v&15;g===14?E=A++:E=h(u()),w===0?b=A++:w===15?b=h(u()):b=m[w-1],I===0?r=A++:I===15?r=h(u()):r=m[I-1],qt(m,E),(w===0||w===15)&&qt(m,b),(I===0||I===15)&&qt(m,r)}qt(l,E),qt(l,b),qt(l,b),qt(l,r),qt(l,r),qt(l,E),a[x++]=E,a[x++]=b,a[x++]=r}}};_o.decodeIndexSequence=(e,t,n,o)=>{zo(o[0]===209),zo(n===2||n===4);let a;n===2?a=new Uint16Array(e.buffer):a=new Uint32Array(e.buffer);let c=1;function s(){let d=0;for(let u=0;;u+=7){let A=o[c++];if(d|=(A&127)<<u,A<128)return d}}let f=new Uint32Array(2);for(let d=0;d<t;d++){let u=s(),A=u&1,i=qi(u>>>1);a[d]=f[A]+=i}};_o.decodeGltfBuffer=(e,t,n,o,a,c)=>{let s={ATTRIBUTES:_o.decodeVertexBuffer,TRIANGLES:_o.decodeIndexBuffer,INDICES:_o.decodeIndexSequence};zo(s[a]!==void 0),s[a](e,t,n,o,c)};_o.decodeGltfBufferAsync=(e,t,n,o,a)=>{let c=new Uint8Array(e*t);return _o.decodeGltfBuffer(c,e,t,n,o,a),Promise.resolve(c)};function x1(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!q2(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function q2(e,t){return t.every((n,o)=>{let a=t[(o+1)%t.length];return(a[0]-n[0])*(e[1]-n[1])-(a[1]-n[1])*(e[0]-n[0])>=-1e-7})}var y1=`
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
`;var Vi=`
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
`;var ks={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var K2=1.5,w1=[378,137],E1=[.85,.15],Y2=2.35,j2=[31,47,71],Ki=e=>e.toFixed(5),J2="float skyRate(float v){ float r = "+Ki(ks.rateStops[0][1])+`;
`+ks.rateStops.slice(1).map(([e,t],n)=>{let[o]=ks.rateStops[n];return` r = mix(r, ${Ki(t)}, clamp((v - ${Ki(o)}) / ${Ki(e-o)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,_0=`uniform float uSkyShift, uSkyNear;
`+J2+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,L0=`vec3 skyJoin(vec3 c, vec2 p){
  float u = fract(p.x), v = p.y;
  float left = (1. - smoothstep(.394, .420, u)) * smoothstep(.29, .40, u) * smoothstep(.36, .42, v) * mix(.6, 1., smoothstep(.48, .57, v)) * (1. - smoothstep(.61, .72, v));
  float right = smoothstep(.630, .654, u) * (1. - smoothstep(.65, .76, u)) * smoothstep(.30, .525, v) * clamp((.655 - v) / .11, 0., 1.);
  float air = smoothstep(.05, .25, c.b - c.r);
  return c * (1. - air * (left * vec3(.10, .19, .21) + right * vec3(.48, .33, .25)));
}
`,Yi=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],b1=e=>`vec3(${[e>>16,e>>8&255,e&255].map(t=>t.toFixed(1)).join(",")})`,X2=`uniform sampler2D uAirTile; uniform float uAirDrift; uniform vec3 uVisibleSun; varying vec3 vDomeDirection;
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
`,$2=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${b1(Yi[0][1])};
  ${Yi.slice(1).map(([e,t],n)=>`c = mix(c, ${b1(t)}, clamp((t - ${Yi[n][0].toFixed(2)}) / ${(e-Yi[n][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`;function B1({scene:e,build:t,phone:n=!1,halve:o,visibleSun:a,visibleSunOn:c,billow:s=!0,still:f=!1}){let d=new Ie(new yr(2900,48,32),new it({side:p0,fog:!1,depthWrite:!1}));d.material.defines={USE_UV:""};let u={value:0};d.material.onBeforeCompile=M=>{M.uniforms.uAirTile=Cn.air,M.uniforms.uAirDrift=u,M.uniforms.uVisibleSun=a,M.vertexShader=`varying vec3 vDomeDirection;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),M.fragmentShader=X2+$2+M.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);`)},d.material.customProgramCacheKey=()=>"sky-dome",d.renderOrder=2,e.add(d);let A=new qn().load((n?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+t,M=>{o&&!n&&o(M)});n&&(A.userData.halved=!0),A.colorSpace=mo,A.wrapS=Ms;let i={value:0},l={value:0},m={value:new J},h=null;s&&(h=new qn().load("./sky_billow.png?v="+t),h.wrapS=Ms,h.wrapT=Un,h.minFilter=Ut,h.generateMipmaps=!1);let x=2500,p=Math.tan(28.74*Math.PI/180),y=Math.tan(-12.196*Math.PI/180),B=x*.747*(p-y),g=new it({map:A,side:p0,fog:!1,depthWrite:!1,transparent:!0});g.onBeforeCompile=M=>{M.uniforms.uVisibleSun=a,M.uniforms.uVisibleSunOn=c,M.uniforms.uSkyShift=i,M.uniforms.uSkyNear=l,h&&(M.uniforms.uSkyBillow=m,M.uniforms.uSkyBillowMap={value:h}),M.vertexShader=`varying vec3 vSkyDirection;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),M.fragmentShader=Vi+`varying vec3 vSkyDirection;
`+_0+L0+(h?`#define SKY_BILLOW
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
       diffuseColor.a *= 1.0 - smoothstep(0.72, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, 0.16, vMapUv.y);   // bottom seam too`)};let E=new Ie(new Ot(x,x,B,96,1,!0),g);E.position.y=x*.747*y+B/2,E.renderOrder=-2,E.onBeforeRender=(M,S,T)=>{let z=T.matrixWorld.elements;l.value=1-Qt.smoothstep(Math.hypot(z[12]-14,z[14]),45,100)},e.add(E);let b=d.geometry.index.array,r=d.geometry.parameters.widthSegments*6,v=13.5*r,w=b.slice(v,v+2*r);b.copyWithin(v,v+2*r),b.set(w.subarray(r),b.length-2*r),b.set(w.subarray(0,r),b.length-r),d.material.onBeforeRender=(M,S,T,z)=>{let L=T.matrixWorld.elements,F=0;if(A.version&&E.visible&&g.visible&&g.opacity===1&&E.layers.test(T.layers)&&T.isPerspectiveCamera&&T.near<5&&L[12]**2+L[14]**2<1e6&&L[13]>-100&&L[13]<500){let D=T.projectionMatrix.elements;F=L[13]<0||D[2]||D[6]?1:2}z.setDrawRange(0,z.index.count-r*F)};let I=0,C=Math.PI*2,Q=Y2*ks.billowPeak/Math.sqrt(1.5);function k(M){I=M;let S=E1[0]*Math.sin(C*I/w1[0])+E1[1]*Math.sin(C*I/w1[1]);i.value=K2/360*S,u.value=I/9e3,m.value.set(...j2.map(T=>Q*Math.sin(C*I/T)))}function R(M){f||k(I+M)}return{panoTex:A,billowTex:h,dome:d,band:E,shift:i,near:l,update:R,setTime:k,get t(){return I}}}var Jn=.02,Wa=9.8,I1=new J(.84,.24,.485).normalize(),Z2=`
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
  }`,eg=`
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
  }`,C1=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,tg=`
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
  }`,og=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying float vV;
  ${C1}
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
  }`,ng=`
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
  }`,rg=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,ag=`
  uniform float uAge, uOpacity; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,sg=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,ig=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${C1}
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
  }`;function S1({scene:e,camera:t,rand:n=Math.random}){let o=(oe,$)=>oe+($-oe)*n(),a=0,c=[0,1,2].map(()=>{let oe={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uMap:{value:null},uSun:{value:I1},uSea:{value:Jn},uWet:{value:1}},$=new Ie(new at,new Ht({uniforms:oe,vertexShader:Z2,fragmentShader:eg,side:lt,fog:!1}));return $.visible=!1,$.frustumCulled=!1,e.add($),{mesh:$,u:oe,leap:null}}),s=c[0].mesh,f=!1;function d(oe){oe.material.map&&(oe.material.map.colorSpace=mo);for(let $ of c)$.mesh.geometry=oe.geometry,$.u.uMap.value=oe.material.map;f=!0}let u=new Ot(1,1,1,48,8,!0),A=Array.from({length:6},()=>{let oe={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:I1},uC:{value:new J}},$=new Ie(u,new Ht({uniforms:oe,vertexShader:tg,fragmentShader:og,transparent:!0,depthWrite:!1,side:lt,fog:!1}));return $.visible=!1,$.frustumCulled=!1,e.add($),{mesh:$,u:oe,t0:-1e9,life:1}}),i=new Si(.5,40).rotateX(-Math.PI/2),l=Array.from({length:6},()=>{let oe={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new J}},$=new Ie(i,new Ht({uniforms:oe,vertexShader:sg,fragmentShader:ig,transparent:!0,depthWrite:!1,fog:!1}));return $.visible=!1,$.frustumCulled=!1,$.renderOrder=-1,e.add($),{mesh:$,u:oe,t0:-1e9,life:1,r:.5}}),m=new Do(1,1),h=Array.from({length:8},()=>{let oe={uAge:{value:0},uOpacity:{value:.2}},$=new Ie(m,new Ht({uniforms:oe,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:ag,transparent:!0,depthWrite:!1,fog:!1}));return $.visible=!1,$.frustumCulled=!1,e.add($),{mesh:$,u:oe,t0:-1e9,life:1.3,p:new J,size:.4}}),x=160,p=new at,y=new Float32Array(x*12),B=[];for(let oe=0;oe<x;oe++){y.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],oe*12);let $=oe*4;B.push($,$+1,$+2,$,$+2,$+3)}p.setAttribute("position",new Ue(y,3)),p.setIndex(B),p.userData.dynamic=!0;let g=new Ue(new Float32Array(x*12),3),E=new Ue(new Float32Array(x*12),3),b=new Ue(new Float32Array(x*4).fill(-1e9),1),r=new Ue(new Float32Array(x*4),1);p.setAttribute("aP0",g),p.setAttribute("aV0",E),p.setAttribute("aT0",b),p.setAttribute("aSize",r);let v={uT:{value:0},uPx:{value:.001},uSea:{value:Jn}},w=new Ie(p,new Ht({uniforms:v,vertexShader:ng,fragmentShader:rg,transparent:!0,depthWrite:!1,side:lt,fog:!1}));w.frustumCulled=!1,w.visible=!1,e.add(w);let I=0,C=-1;function Q(oe,$,Z,me=a){let ue=I;I=(I+1)%x;for(let le=ue*4;le<ue*4+4;le++)g.setXYZ(le,oe.x,oe.y,oe.z),E.setXYZ(le,$.x,$.y,$.z),b.setX(le,me),r.setX(le,Z);g.needsUpdate=E.needsUpdate=b.needsUpdate=r.needsUpdate=!0,C=Math.max(C,me+1.7)}let k=null,R=0,M=[-1e9,-1e9,-1e9,-1e9];function S(oe){k=oe}let T=oe=>oe.reduce(($,Z)=>a-Z.t0>Z.life?Z:a-$.t0>a-Z.t0?$:Z,oe[0]),z=new J,L=new J;function F(oe,$,Z,me,ue=0){let le=Z?1+.6*ue:.45,pe=Z?.8:.4,he=T(A);he.t0=a,he.life=pe,he.mesh.position.set(oe,Jn-.01,$),he.mesh.visible=!0,he.u.uR0.value=Z?.08:.04,he.u.uR1.value=Z?.15*le:.08,he.u.uH.value=Z?o(.4,.52)*le:o(.22,.3),he.u.uSeed.value=n(),he.u.uC.value.set(oe,Jn,$);let Te=T(l);Te.t0=a,Te.life=Z?3.2:2,Te.r=Z?.55*le:.3,Te.mesh.position.set(oe,Jn+.004,$),Te.mesh.visible=!0,Te.u.uSeed.value=n(),Te.u.uC.value.set(oe,Jn,$);let Fe=Math.round(Z?o(22,34)*Math.min(le,1.4):o(8,12)),ke=he.u.uR1.value;for(let ie=0;ie<Fe;ie++){let ge=o(0,Math.PI*2),re=o(55,80)*Math.PI/180,se=Z?o(1.5,3):o(1.1,2.2);z.set(oe+Math.cos(ge)*ke*.8,Jn+o(.02,.12),$+Math.sin(ge)*ke*.8),L.set(Math.cos(ge)*Math.cos(re)*se+me.x*.15,Math.sin(re)*se,Math.sin(ge)*Math.cos(re)*se+me.z*.15),Q(z,L,o(.015,.03),a+(Z?.06:0)+o(0,.05))}if(Z)for(let ie=0;ie<3;ie++){let ge=T(h);ge.t0=a+.05*ie,ge.life=o(1,1.5),ge.size=o(.35,.6)*le,ge.p.set(oe+o(-.15,.15),Jn+o(.1,.25),$+o(-.15,.15)),ge.u.uOpacity.value=o(.05,.1)}if(k){let ie=R;R=(R+1)%4,k[ie].set(oe,$,0,Z?1:.6),M[ie]=a}}let D=new Zt,_=new Zt,G=new nt,U=new J(0,1,0),H=new J(0,0,1),N=new J,P=new J,W=new J;function q(oe,$,Z=o(0,Math.PI*2)){let me=f&&c.find(Ce=>!Ce.leap);if(!me)return!1;let ue=o(.5,.66),le=o(.4,.75),pe=.55*ue,he=le+pe,Te=Math.sqrt(2*he/Wa),Fe=2*Te,ke=Wa*Te,ie=o(1.7,2.6),ge=ie/Fe,re=(ke-Math.sqrt(ke*ke-2*Wa*pe))/Wa,se=n()<.55?o(.6,1):o(0,.3);return me.leap={t0:a,L:ue,dur:Fe,vy:ke,vh:ge,dir:new J(Math.cos(Z),0,Math.sin(Z)),x0:oe,z0:$,depth:pe,tOut:re,tIn:Fe-re,roll:(n()<.5?-1:1)*(.15+.75*se),slap:se,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},me.mesh.scale.setScalar(ue),me.mesh.visible=!0,!0}let V=[];function O(oe){if(!f)return!1;let $=a,Z=o(0,Math.PI*2),me=null;for(let ue of oe){let le=ue===me;me=ue,le||(Z=o(0,Math.PI*2)),V.push({at:$,x:ue.x+(le?o(-1.6,1.6):0),z:ue.z+(le?o(-1.6,1.6):0),a:Z+o(-.5,.5)}),$+=le?o(.25,1.1):o(.4,2.2)}return!0}function Y(oe,$,Z){return Z.set(oe.x0+oe.dir.x*oe.vh*$,Jn-oe.depth+oe.vy*$-.5*Wa*$*$,oe.z0+oe.dir.z*oe.vh*$)}function te(oe,$){let Z=oe.leap,me=a-Z.t0,ue=oe.u;if(me>Z.dur+.25){oe.leap=null,oe.mesh.visible=!1;return}Y(Z,me,oe.mesh.position);let le=Math.max(0,me-.05);P.set(Z.dir.x*Z.vh,Z.vy-Wa*le,Z.dir.z*Z.vh),G.lookAt(P,N,U),D.setFromRotationMatrix(G);let pe=Math.min(1,Math.max(0,(me-Z.tOut)/Math.max(Z.tIn-Z.tOut,.01)));D.multiply(_.setFromAxisAngle(H,Z.roll*(pe*pe*(3-2*pe)))),oe.mesh.quaternion.copy(D);let he=me-Z.tOut,Te=me<Z.tOut?1:Math.exp(-Math.max(0,he)/.12);Z.phase+=$*(me<Z.tOut?8:5)*6.2832,ue.uPhase.value=Z.phase,ue.uAmp.value=.1*Te+.012,ue.uFlex.value=Z.kick*.5*(.15*ee(.55,.95,pe)-.1*Math.exp(-Math.max(0,he)/.1)*(me>Z.tOut?1:0)),he>0&&he<.22&&n()<Math.min(1,$*50)&&(oe.mesh.localToWorld(W.set(0,0,-.42)),Q(W,P.clone().multiplyScalar(.5).add(L.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),Z.crossed===0&&me>=Z.tOut&&(Z.crossed=1,Y(Z,Z.tOut,z),F(z.x,z.z,!1,P)),Z.crossed===1&&me>=Z.tIn&&(Z.crossed=2,Y(Z,Z.tIn,z),F(z.x,z.z,!0,P,Z.slap))}function ee(oe,$,Z){let me=Math.min(1,Math.max(0,(Z-oe)/($-oe)));return me*me*(3-2*me)}function ae(oe){a+=oe;for(let $=V.length-1;$>=0;$--)if(a>=V[$].at){let Z=V.splice($,1)[0];q(Z.x,Z.z,Z.a)}for(let $ of c)$.leap&&te($,oe);for(let $ of A){let Z=(a-$.t0)/$.life;$.mesh.visible=Z>=0&&Z<=1,$.mesh.visible&&($.u.uAge.value=Z)}for(let $ of l){let Z=(a-$.t0)/$.life;$.mesh.visible=Z>=0&&Z<=1,$.mesh.visible&&($.u.uAge.value=Z,$.mesh.scale.setScalar(2*$.r*(.45+.55*(1-Math.pow(1-Math.min(1,Z*3),2)))))}for(let $ of h){let Z=(a-$.t0)/$.life;$.mesh.visible=Z>=0&&Z<=1,$.mesh.visible&&($.u.uAge.value=Z,$.mesh.position.copy($.p).y+=.12*Z*$.life,$.mesh.quaternion.copy(t.quaternion),$.mesh.scale.setScalar($.size*(.7+.6*Z)))}if(w.visible=a<C,v.uT.value=a,w.visible&&(v.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),k)for(let $=0;$<4;$++){let Z=a-M[$];Z>4.5?k[$].w=0:k[$].z=Z}}return{fish:s,fishes:c.map(oe=>oe.mesh),setModel:d,setRipples:S,start:q,school:O,update:ae,splash:F,parts:{crowns:A,foams:l,mists:h,drops:w},get active(){return V.length>0||c.some(oe=>oe.leap)},get ready(){return f}}}var{sin:Oa,cos:Ts,PI:qa,min:Xr,max:$r,hypot:cg,abs:R1}=Math,F0=2*qa,lg=(e,t,n)=>e+(t-e)*n;var Co=6,Va=7,M1=[.9,1.02,1.08,1.04,.92,.66],fg=.088,Q1={full:[0,3,1,4,0,2,5,Co,Co,Co,Co,Co,Va,Va],light:[0,3,1,4,2,Co,Co,Co,Va,Va]},Ag=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],ug=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],dg=(e,t)=>{let n=e.length-1,o=Xr(n-1e-6,$r(0,t*n)),a=Math.floor(o),c=o-a,s=f=>e[$r(0,Xr(n,f))];return[0,1].map(f=>{let d=s(a-1)[f],u=s(a)[f],A=s(a+1)[f],i=s(a+2)[f];return .5*(2*u+(A-d)*c+(2*d-5*u+4*A-i)*c*c+(3*u-d-3*A+i)*c*c*c)})};function hg(e,t,n){let o=dg(t?ug:Ag,n),a=(f,d)=>$r(0,1-R1(n-f)/d),c=$r(0,Xr(1,(o[0]-.35)/.3)),s=1;return e===1&&(s+=t?.13*a(.5,.09):.1*a(.34,.07)-.05*a(.46,.12)),e>=2&&e<=4&&(s+=c*(t?.022*Ts(n*F0*11)+(e===2?0:.1*a(.5,.06)):.016*Ts(n*F0*14)+.055*a(.41,.05)-.045*a(.56,.1))),e===5&&(s-=t?.05:.03*a(.4,.2)),[o[0]*s,o[1]*s]}function mg(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(s,f,d,u,A)=>(s.pos.push(...f),s.nor.push(...d),s.part.push(...u),s.ink.push(...A),s.pos.length/3-1);e.forEach((s,f)=>{let d=f*7%10/10,u=(i,l)=>i.forEach(([m,h,x,p,y],B)=>{let g=i[$r(0,B-1)],E=i[Xr(i.length-1,B+1)],b=-(E[1]-g[1])/(R1(E[0]-g[0])+1e-6);for(let r=0;r<l;r++){let v=r/l*F0,w=cg(1,b),I=o(t,[h*Ts(v),p+x*Oa(v),m],[Ts(v)/w,Oa(v)/w,b/w],[f,0,d,s],y);if(B){let C=I-l,Q=I-r+(r+1)%l;t.index.push(C,Q-l,I,Q-l,Q,I)}}}),A=(i,l,m)=>i.forEach((h,x)=>{let p=o(t,[h[0]-l,h[1],h[2]],[0,1,0],[f,0,d,s],m);o(t,[h[0]+l,h[1]+l,h[2]],[0,1,0],[f,0,d,s],m),x&&t.index.push(p-2,p-1,p,p-1,p+1,p)});if(s<6){let i=fg*M1[s],l=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][s],m=l.map(x=>x*.42),h=M1[s];u([[-.03,3e-4,3e-4,0,m],[-.0285,.0026,.0024,0,m],[-.024,.0033,.003,0,m],[-.0205,.0024,.0024,0,m],[-.016,.0044,.0044,4e-4,l],[-.008,.0054,.0052,6e-4,l],[-.001,.004,.004,0,l],[.004,.0032,.0031,0,m],[.014,.0036,.0034,-4e-4,m],[.026,.0026,.0025,-.0012,m],[.035,4e-4,4e-4,-.002,m]].map(([x,p,y,B,g])=>[x*h,p*h,y*h,B*h,g]),8);for(let x of[-1,1]){A([[x*.0014,.002,-.0275],[x*.007,.006,-.0385],[x*.012,.0085,-.048]].map(p=>p.map(y=>y*h)),42e-5*h,[.1,.075,.055]),A([[x*.0118,.0084,-.0476],[x*.013,.009,-.05]].map(p=>p.map(y=>y*h)),.0011*h,[.16,.1,.05]);for(let p of[-.016,-.009,-.003])A([[x*.003,-.003,p],[x*.009,-.004,p-.003],[x*.012,-.013,p-.001]].map(y=>y.map(B=>B*h)),4e-4*h,[.08,.06,.045])}for(let x of[-1,1])for(let p of[1,0]){let B=[.34,.72,1],g=p?5e-4:-.0085,E=o(t,[x*.0028*h,.0016,g*h],[0,1,0],[f,x*(1+p),0,s],[0,0,0]),b=B.map(r=>Array.from({length:27},(v,w)=>{let[I,C]=hg(s,p,w/26).map(k=>k*r),Q=.055*Oa(Xr(1,I)*qa)+(p?0:.01);return o(t,[x*(.0028*h+I*i),.0016+Q*i,g*h-C*i],[-x*.16*Ts(Xr(1,I)*qa),1,0],[f,x*(1+p),r,s],[I,C,w/26])}));for(let r=0;r<26;r++){t.index.push(E,b[0][r],b[0][r+1]);for(let v of[0,1])t.index.push(b[v][r],b[v+1][r],b[v][r+1],b[v][r+1],b[v+1][r],b[v+1][r+1])}}}else if(s===Co){let i=[.016,.014,.013],l=[.62,.37,.03],m=[.72,.68,.58];u([[-.018,3e-4,3e-4,-.001,i],[-.0172,.0034,.0032,-.001,i],[-.0135,.0043,.0042,-6e-4,i],[-.0112,.004,.004,0,l],[-.0085,.0068,.0066,8e-4,l],[-.0062,.0077,.0075,.001,i],[-.001,.0076,.0074,8e-4,i],[.0015,.0066,.0064,4e-4,l],[.004,.008,.0076,2e-4,l],[.0058,.0085,.0081,0,i],[.011,.0084,.0079,-8e-4,i],[.0128,.0078,.0074,-.0012,m],[.0168,.0052,.005,-.0024,m],[.019,4e-4,4e-4,-.0032,m]],10);for(let h of[-1,1]){A([[h*.0012,.0016,-.0168],[h*.0036,.0052,-.0205],[h*.0052,.0034,-.0238]],45e-5,i),[-.008,-.004,.001].forEach((x,p)=>A([[h*.0045,-.004,x],[h*.0085,-.0075,x+.001+.002*p],[h*.0075,-.0125,x+.003+.003*p]],p===2?.0013:7e-4,p===2?[.42,.22,.02]:i));for(let x of[0,1])a(f,h,x,x?.0125:.0185,x?.0052:.0068,[h*.0052,.0062,x?-.001:-.004],s,.28)}}else{let i=[.1,.3,.06],l=[.02,.2,.52],m=[.012,.022,.03],h=[.03,.16,.12],x=[[-.033,4e-4,4e-4,0,h],[-.032,.0048,.0036,0,h],[-.0285,.0062,.0046,0,h],[-.025,.005,.004,0,h],[-.0238,.0022,.0022,0,m],[-.0215,.0046,.0048,2e-4,i],[-.014,.0062,.0068,8e-4,i],[-.007,.0052,.0056,4e-4,i],[-.003,.0034,.0034,0,m]];for(let p=0;p<=18;p++){let y=p/18;x.push([y*.078,lg(.0032,.0021,y**.6)*(1+.22*$r(0,y-.8)*5),.0024,-.0016*Oa(y*qa*.9)-.004*y*y,p%2?l:p%4?[.016,.11,.3]:m])}x.push([.08,3e-4,3e-4,-.004,m]),u(x,8);for(let p of[-1,1]){A([[p*.001,-.004,.078],[p*.0026,-.0042,.0865]],9e-4,m);for(let y of[0,1])a(f,p,y,.064,y?.0185:.015,[p*.003,.0062,y?-.005:-.015],s,y?-.1:.1)}}});function a(s,f,d,u,A,i,l,m){let h=l===Co?7:12,x=-1;for(let p=0;p<=h;p++){let y=p/h,B=A*(l===Co?Oa(qa*(.08+.88*y))**.7:Xr(1,.22+3.2*y)**.7*(1-$r(0,(y-.72)/.28)**2.2)**.5*(d?1-.25*y:.78+.22*y)),g=-m*u*y,E=[.38,-.62].map(b=>o(n,[i[0]+f*y*u,i[1]+.04*u*Oa(y*qa),i[2]+g-b*B],[0,1,0],[s,f*(1+d),y,l],[y*u,b*B,b>0?0:1]));x>=0&&n.index.push(x,x+1,E[0],x+1,E[1],E[0]),x=E[0]}}let c=s=>{let f=new at;for(let[d,u,A]of[["position",3,s.pos],["normal",3,s.nor],["part",4,s.part],["ink",3,s.ink]])f.setAttribute(d,new ze(A,u));return f.setIndex(s.index),f.boundingSphere=new eo(new J,1e4),f};return{solid:c(t),clear:c(n)}}var pg=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,k1=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,gg=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,vg=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${k1}
${gg}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),xg=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${k1}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function T1({scene:e,phone:t=!1}){let n=t?Q1.light:Q1.full,o=n.length,a=Array.from({length:o},()=>new vt),c=Array.from({length:o},()=>new vt),s={value:0},{solid:f,clear:d}=mg(n),u={flyAt:{value:a},flyHow:{value:c},flyClock:s},A=(x,p,y)=>{let B=new Ie(x,new Ht({uniforms:u,vertexShader:pg(o),fragmentShader:p,side:lt,fog:!1,...y}));return B.frustumCulled=!1,B.visible=!1,B.matrixAutoUpdate=!1,e.add(B),B},i=A(f,vg,{}),l=A(d,xg,{transparent:!0,depthWrite:!1});i.name="insects",l.name="insect_wings",l.renderOrder=3;let m=x=>n.flatMap((p,y)=>(x==="butterfly"?p<6:p===x)?[y]:[]);function h(x,p,y,B,g,E,b,r,v=1){a[x].set(p,y,B,g),c[x].set(E,b,r,v)}return{mesh:i,wings:l,roll:n,of:m,pose:h,at:a,how:c,clock:s,held:!1,away:x=>{c[x].w=0},show(){i.visible=c.some(x=>x.w>0),l.visible=n.some((x,p)=>x>=Co&&c[p].w>0)}}}var yg=e=>Math.min(1,Math.max(0,e));function Mn(e){let t=yg(e);return t*t*(3-2*t)}function D1(e,t,n,o,a=.02){let c=n-a;if(!e||c<-.05||c>.055)return n;let s=(t-e.x0)/e.cw-.5,f=(o-e.z0)/e.ch-.5,d=Math.floor(s),u=Math.floor(f),A=e.N;if(d<2||d>=A-3||u<2||u>=A-3)return n;let i=s-d,l=f-u,m=0;for(let x=0,p=d-2+A*(u-2);x<6;x++,p+=A){let y=x===0?1-l:x===1?4-3*l:x===2?6-2*l:x===3?4+2*l:x===4?1+3*l:l,B=e.h;m+=y*((1-i)*B[p]+(4-3*i)*B[p+1]+(6-2*i)*B[p+2]+(4+2*i)*B[p+3]+(1+3*i)*B[p+4]+i*B[p+5])}let h=m/256-n;return n+Math.max(-.011,Math.min(.011,h))*Mn((.054-c)/.035)*Mn((c+.05)/.031)*Mn((.036-Math.abs(h))/.02)}function ji(e,t){let n=Math.sqrt(Math.min((e-10.75)**2+(t-15.08)**2,(e+8.9)**2+(t+18.1)**2)),o=.57*Math.sin(.63*e+.42*t)+.43*Math.sin(1.37*t-.89*e+1.6);return 1-Mn((n-1.16)/1.81)*(1-.68*Mn((o-.22)/.69))}function z1(e,t){let n=Mn((t-13.55)/1.67),o=10.6-.29*Mn((t-11.45)/2.75)+.06*n;return Math.abs(e-o)-(.27+.13*n)}function _1(e,t){return Math.max(11.85-t,t-15.66,z1(e,t))}function L1(e,t){return Mn((t-11.65)/1.3)*Mn((15.7-t)/.45)*(1-Mn(z1(e,t)/.31))}function F1(e){return .02+.0027*Math.sin(.89*e)+.00125*Math.sin(1.53*e+.52)+55e-5*Math.sin(.49*e+2.2)}var gt={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},H0=`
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
`,N0=H0+`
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
`,H1=`
${N0}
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
    float sward=smoothstep(.40,.60,grass*smoothstep(.14,.70,inset)+.16*(pebble.g-.5)+.10*(gpNoise(q*7.)-.5));
    shore=mix(shore,mix(beach,turf,sward),calm);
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
`;var{sin:Lo,cos:Br,PI:G0,min:wg,max:Eg,abs:U0,hypot:N1,sqrt:G1}=Math,Ka=2*G0,bg=(e,t,n)=>e+(t-e)*n,Ji=[36,52],Qn=.02,W0=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],Bg=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],Ig=(e,t)=>{let n=e-gt.centre[0],o=t-gt.centre[1];return U0(n*gt.axis[0]+o*gt.axis[1])<5.5&&U0(o*gt.axis[0]-n*gt.axis[1])<2.4},P1=[-.72,-.17];function U1(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let a of W0){let c=[];for(let s=0;s<9e3&&c.length<a.pads;s++){let f=n()*Ka,d=a.r*G1(n()),u=a.at[0]+Br(f)*d*1.25,A=a.at[1]+Lo(f)*d,i=n()*Ka,l=n(),m=e(u,A);if(m==null||m<P1[0]||m>P1[1]||Bg.some(([x,p,y])=>N1(u-x,A-p)<y)||Ig(u,A))continue;let h=.085+.085*l**1.3;c.some(x=>N1(x[0]-u,x[2]-A)<.98*(x[3]+h))||c.push([u,m,A,h,i,l])}o.push(...c)}return{pads:o}}function W1(e,{level:t,time:n},o=!1){let a=U1(e).pads,c=[],s=[],f=[],d=[],u=o?16:22,A=(x,p,y)=>(c.push(...x),s.push(p[0],p[1]),f.push(...y),c.length/3-1);for(let[x,,p,y,B,g]of a){let E=g>.82?.02:.004,b=[0,.5,.86,1],r=c.length/3;b.forEach((v,w)=>{for(let I=0;I<=u;I++){let C=B+.2+(Ka-.4)*I/u,Q=1+.03*Lo(C*5+g*30)+.02*Lo(C*9),k=y*v*(w?Q:0),R=w?1:0;A([x+Br(C)*k*R,Qn+.007+E*v**4*(1+.5*Lo(C*3+g*9))+.0025*v*v*Lo(C*4+g*20),p+Lo(C)*k*R],[x,p],[g*.9,(C-B)/Ka,v])}});for(let v=0;v<b.length-1;v++)for(let w=0;w<u;w++){let I=r+v*(u+1)+w;v&&d.push(I,I+1,I+u+1),d.push(I+1,I+u+2,I+u+1)}}let i=a.filter((x,p)=>p%4===1&&x[5]<.8);i.forEach(([x,,p,y,B,g],E)=>{let b=B+3,r=x+Br(b)*y*1.05,v=p+Lo(b)*y*1.05,w=.07+.02*(g*7.3%1),I=E%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([Q,k,R,M,S],T)=>{for(let z=0;z<Q;z++){let L=B+(z+T*.37)/Q*Ka,F=w*k,D=bg(1.35,R,I),_=Br(L),G=Lo(L),U=c.length/3;for(let H=0;H<=3;H++)for(let N=-1;N<=1;N++){let P=H/3,W=M/.024*.3*w*Lo(G0*wg(1,.12+P*.8))**.8*(H===3?.1:1)*N,q=F*Lo(D)*P+F*.22*P*P-F*.16*(1-U0(N))*Lo(G0*P);A([r+_*(F*Br(D)*P+.006)-G*W,Qn+.012+.004*T+q,v+G*(F*Br(D)*P+.006)+_*W],[x,p],[S+g*.9,N,P])}for(let H=0;H<3;H++)for(let N=0;N<2;N++){let P=U+H*3+N;d.push(P,P+1,P+3,P+1,P+4,P+3)}}}),I===1)for(let Q=0;Q<14;Q++){let k=Q*2.4,R=.004+.016*G1(Q/14),M=Br(k),S=Lo(k),T=Qn+.03+.014*(1-Q/20),z=c.length/3;A([r+M*R*.5-S*.002,Qn+.018,v+S*R*.5+M*.002],[x,p],[3,0,0]),A([r+M*R*.5+S*.002,Qn+.018,v+S*R*.5-M*.002],[x,p],[3,0,0]),A([r+M*R*1.3,T,v+S*R*1.3],[x,p],[3,0,1]),d.push(z,z+1,z+2)}});let l=new at;l.setAttribute("position",new ze(c,3)),l.setAttribute("floats",new ze(s,2)),l.setAttribute("made",new ze(f,3)),l.setIndex(d),l.computeVertexNormals();{let x=l.attributes.normal;for(let p=0;p<x.count;p++)x.getY(p)<0&&x.setXYZ(p,-x.getX(p),-x.getY(p),-x.getZ(p))}let m=new it({side:lt});m.name="water_lilies",m.customProgramCacheKey=()=>"water-lilies",m.onBeforeCompile=x=>{Object.assign(x.uniforms,{lilyLevel:t,lilyTime:n}),x.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+x.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${Qn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(Qn-.05).toFixed(3)}, floats.y), smoothstep(${Ji[0].toFixed(1)}, ${Ji[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),x.fragmentShader=`varying vec3 vLily;
`+x.fragmentShader.replace("#include <color_fragment>",Cg)};let h=new Ie(l,m);return h.name="water_lilies",h.userData.pads=a.length,h.userData.flowers=i.length,l.computeBoundingSphere(),h}var P0={toward:[-.866,-.5],run:1.02};function O1(e,{level:t},n=!1){let o=n?9:14,a=[],c=[],s=[];for(let[A,,i,l,m]of U1(e).pads){let h=Eg(.03,Qn-e(A,i)),x=h*P0.run;for(let[p,y,B,g,E,b]of[[-.012,-.008,1.02,1.2,0,.34],[P0.toward[0]*x,P0.toward[1]*x,.84,1.1+.35*h,h/1.33,.52*Math.exp(-h*.9)]]){let r=a.length/3,v=A+p,w=i+y,I=(C,Q,k)=>{a.push(v+Br(Q)*l*C,Qn+.0035,w+Lo(Q)*l*C),c.push(E,k)};I(0,0,b);for(let[C,Q]of[[B*.82,b],[B*g,0]])for(let k=0;k<o;k++)I(C,m+k/o*Ka,Q);for(let C=0;C<o;C++){let Q=r+1+C,k=r+1+(C+1)%o;s.push(r,k,Q,Q,k,Q+o,k,k+o,Q+o)}}}let f=new at;f.setAttribute("position",new ze(a,3)),f.setAttribute("shade",new ze(c,2)),f.setIndex(s),f.computeBoundingSphere();let d=new Ht({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:lt,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${Qn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Ji[0]*.7).toFixed(1)}, ${Ji[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),u=new Ie(f,d);return u.name="lily_shade",u.renderOrder=2,u}var Cg=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var Xn=.02,O0=new J(14,0,0),Ya={c:new J(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function q1(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var ja=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function Xi(e,t={},{side:n=lt,blending:o=Lf}={}){return new Ht({uniforms:{uColor:{value:new ft},uColor2:{value:new ft},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function V1({scene:e,camera:t,groundY:n,still:o=!1,lightTier:a=!1,seed:c=Math.random()*1e9|0}){let s=q1(c),f=(j,X)=>j+(X-j)*s(),d=0,u=new J,A=new J;function i(j,X,ce=.7){t.getWorldDirection(u),u.y=0,u.lengthSq()<1e-6&&u.set(0,0,-1),u.normalize();let ye=Math.atan2(u.x,u.z)+(s()-.5)*ce,Ee=f(j,X);return new J(t.position.x+Math.sin(ye)*Ee,0,t.position.z+Math.cos(ye)*Ee)}let l=T1({scene:e,phone:a}),m=l.of("butterfly").map(j=>({id:j,ph:s()*10,pos:new J,vel:new J,goal:null,rest:0,h:.85,yaw:s()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),h=[],x={x0:-14,x1:38,z0:-20,z1:18},p=()=>!1;function y(j,X,ce){for(let ye=0;ye<30;ye++){let Ee=j?new J(j.x+f(-ce,ce),0,j.z+f(-ce,ce)):new J(f(x.x0,x.x1),0,f(x.z0,x.z1));if(!(j&&Math.hypot(Ee.x-j.x,Ee.z-j.z)<X)&&n(Ee.x,Ee.z)>.25&&!p(Ee.x,Ee.z))return Ee}return null}let B=!1,g=!1,E=f(15,35);function b(j){let X=m[0],ce=j?new J(j.x,0,j.z):y(i(5,8,.3),0,1.5);return ce?(X.pos.set(ce.x,n(ce.x,ce.z)+X.h,ce.z),X.goal=y(ce,1,3),g=!0,!0):!1}let r=(j,X)=>(j[0]-X[0])**2+(j[1]-X[1])**2+(j[2]-X[2])**2;function v(j,X){let ce=h.filter(ye=>ye[3]>1&&!m.some(Ee=>Ee!==j&&Ee.perch&&r(Ee.perch,ye)<.06));return ce.length?(j.perch=X||ce[Math.floor(s()*ce.length)],j.sat=0,j.stay=f(9,26),!0):!1}function w(j,X,ce,ye){let Ee=j.perch,_e=A.set(Ee[0]-j.pos.x,0,Ee[2]-j.pos.z),$e=_e.length(),Tt=Ee[1]+.012;if(j.sat){j.sat+=X,j.pos.lerp(A.set(Ee[0],Tt,Ee[2]),Math.min(1,X*5));let Mt=.16+1.3*ja(-.1,.75,Math.sin(ce*.55)+.35*Math.sin(ce*1.9));j.open+=(Mt-j.open)*Math.min(1,X*3.2),(j.sat>j.stay||t.position.distanceToSquared(j.pos)<.12)&&(j.perch=null,j.rest=0,j.goal=y(j.pos,2,6)||y()||j.goal,j.vel.set(0,0,.6))}else{let Mt=Math.min(1.1,.25+$e*.9),bo=Math.atan2(_e.z,_e.x)+Math.min(1,$e)*(.8*Math.sin(ce*.9)+.5*Math.sin(ce*2.3));j.vel.lerp(A.set(Math.cos(bo)*Mt,0,Math.sin(bo)*Mt),Math.min(1,X*4)),$e<.25?(j.pos.x+=(Ee[0]-j.pos.x)*Math.min(1,X*3.5),j.pos.z+=(Ee[2]-j.pos.z)*Math.min(1,X*3.5)):j.pos.addScaledVector(j.vel,X);let Dt=Tt+Math.min(.7,$e*.6)+.06*Math.sin(ce*3.1)*Math.min(1,$e);j.pos.y+=(Dt-j.pos.y)*Math.min(1,X*3),j.vel.lengthSq()>1e-4&&$e>.12&&(j.yaw=Math.atan2(-j.vel.x,-j.vel.z)),j.open=.22+1.02*(.5+.5*Math.sin(ce*24)),$e<.02&&Math.abs(Tt-j.pos.y)<.02&&(j.sat=.001)}l.pose(j.id,j.pos.x,j.pos.y,j.pos.z,j.yaw,.03*Math.sin(ce*1.3),j.sat?.22:.1,j.open,ye)}let I=l.of(Co).map(j=>({id:j,from:null,to:null,t0:0,fly:1,hold:1,ph:s()*9,yaw:0}));function C(j){let X=j.to||h[Math.floor(s()*h.length)],ce=null;for(let ye=0;ye<14;ye++){let Ee=h[Math.floor(s()*h.length)],_e=r(Ee,X);_e>.004&&!I.some($e=>$e.to===Ee)&&(!ce||_e<r(ce,X)&&s()<.85)&&(ce=Ee)}j.from=X,j.to=ce||X,j.t0=d,j.fly=.7+Math.sqrt(r(j.from,j.to))/.85,j.hold=f(1.2,5)}function Q(){if(!h.length||o&&!k){I.forEach(j=>l.away(j.id));return}for(let j of I){(!j.to||d-j.t0>j.fly+j.hold)&&C(j);let X=Math.min(1,(d-j.t0)/j.fly),ce=ja(0,1,X),ye=Math.sin(X*Math.PI),Ee=d*1.7+j.ph,_e=[0,1,2].map(Mt=>j.to[Mt]-j.from[Mt]),$e=X>=1,Tt=$e?.9*Math.sin(Ee*.8):0;if(X<.85&&_e[0]*_e[0]+_e[2]*_e[2]>1e-4){let Mt=Math.atan2(-_e[0],-_e[2]);j.yaw+=Math.atan2(Math.sin(Mt-j.yaw),Math.cos(Mt-j.yaw))*.12}l.pose(j.id,j.from[0]+_e[0]*ce+.05*ye*Math.sin(Ee*3.1),j.from[1]+_e[1]*ce+.012+ye*(.07+.05*Math.sin(Ee*2.3)),j.from[2]+_e[2]*ce+.05*ye*Math.cos(Ee*2.7),j.yaw+Tt,.1*ye*Math.sin(Ee*3.1),$e?.35+.08*Math.sin(Ee*4):-.12,$e?0:1)}}let k=!1;function R(j){if(B||(B=!0,m.forEach(X=>{let ce=y();ce&&(X.pos.set(ce.x,n(ce.x,ce.z)+.85,ce.z),X.goal=y(ce,2,8))})),o&&!g){m.forEach(X=>l.away(X.id));return}if(!o&&d>=E){let X=m[Math.floor(s()*m.length)],ce=y(i(4,9,.5),0,1.5);ce&&(X.goal=ce),E=d+f(30,70)}m.forEach((X,ce)=>{if(!X.goal)return;let ye=d+X.ph,Ee=!o||X===m[0]||X.stay>1e5?1:0;if(X.perch){w(X,j,ye,Ee);return}let _e=A.set(X.goal.x-X.pos.x,0,X.goal.z-X.pos.z),$e=_e.length();if($e<.6&&(X.rest+=j,X.rest>f(.5,3))){if(h.length&&s()<.3&&v(X))return;X.goal=s()<.75?y(X.pos,2,7)||X.goal:y()||X.goal,X.rest=0}let Tt=Math.atan2(_e.z,_e.x)+1.1*Math.sin(ye*.9)+.6*Math.sin(ye*2.3+ce),Mt=($e<.6?.35:1.1)*(.75+.35*Math.sin(ye*3.1));if(X.vel.lerp(new J(Math.cos(Tt)*Mt,0,Math.sin(Tt)*Mt),Math.min(1,j*3)),p(X.pos.x,X.pos.z)){let Kt=y();Kt&&(X.pos.set(Kt.x,n(Kt.x,Kt.z)+X.h,Kt.z),X.goal=y(Kt,2,8)||Kt)}else p(X.pos.x+X.vel.x*j,X.pos.z+X.vel.z*j)?(X.vel.multiplyScalar(-.6),X.goal=y(X.pos,2,7)||y()||X.goal):X.pos.addScaledVector(X.vel,j);p(X.goal.x,X.goal.z)&&(X.goal=y(X.pos,2,7)||y()||X.goal);let bo=Math.sin(ye*24)*(Math.sin(ye*.7+ce)>-.55?1:.12),Dt=n(X.pos.x,X.pos.z);!(Dt>.1)&&X.goal&&(X.goal=y(X.pos,0,4)||y()),X.pos.y+=(Math.max(Dt,.02)+X.h+.3*Math.sin(ye*.8+ce)+.08*bo-X.pos.y)*Math.min(1,j*4),X.vel.lengthSq()>1e-6&&(X.yaw=Math.atan2(-X.vel.x,-X.vel.z)),X.open=.22+1.02*(.5+.5*bo),l.pose(X.id,X.pos.x,X.pos.y,X.pos.z,X.yaw,.15*Math.sin(ye*1.7),.12,X.open,Ee)})}let M=l.of(Va).map(j=>({id:j,pos:new J,yaw:0,from:new J,to:new J,t0:0,hold:0})),S=null,T=f(8,18);function z(){t.getWorldDirection(u);let j=W0.filter(({at:[X,ce]})=>{let ye=X-t.position.x,Ee=ce-t.position.z,_e=Math.hypot(ye,Ee);return _e>2&&_e<24&&(ye*u.x+Ee*u.z)/_e>.3});if(j.length){let{at:[X,ce]}=j[Math.floor(s()*j.length)];return new J(X,Xn,ce)}for(let X=0;X<24;X++){let ce=i(3,16,1.1),ye=n(ce.x,ce.z);if(ye>-.25&&ye<.18)return ce.y=Math.max(ye,Xn),ce}return null}function L(j){let X=j||z();if(!X)return!1;let ce=s()<.6?1:2;return S={t0:d,dur:f(26,48),c:X,n:ce},M.forEach((ye,Ee)=>{ye.from.set(X.x+f(-1,1),X.y+f(.9,1.4),X.z+f(-1,1)),ye.to.copy(ye.from),ye.t0=d,ye.hold=f(.6,2),ye.pos.copy(ye.from),Ee>=ce&&l.away(ye.id)}),!0}function F(){if(!S){!o&&d>=T&&!L()&&(T=d+10);return}let j=d-S.t0;if(j>S.dur){S=null,M.forEach(X=>l.away(X.id)),T=d+f(14,40);return}M.forEach((X,ce)=>{if(ce>=S.n)return;let ye=(d-X.t0)/.45;if(ye>=1&&d-X.t0>.45+X.hold){X.from.copy(X.pos);let Tt=S.c;X.to.set(Tt.x+f(-2.2,2.2),0,Tt.z+f(-2.2,2.2)),X.to.y=Math.max(n(X.to.x,X.to.z),Xn)+f(.85,1.5),j>S.dur-2&&(X.to.y+=6),X.t0=d,X.hold=f(.5,2.2)}let Ee=ja(0,1,Math.min(1,ye));X.pos.lerpVectors(X.from,X.to,Ee),X.pos.y+=.02*Math.sin(d*7+ce);let _e=X.to.clone().sub(X.from);if(_e.lengthSq()>1e-6){let Tt=Math.atan2(-_e.x,-_e.z);X.yaw+=Math.atan2(Math.sin(Tt-X.yaw),Math.cos(Tt-X.yaw))*.2}let $e=ye>0&&ye<1?Math.sin(ye*Math.PI):0;l.pose(X.id,X.pos.x,X.pos.y,X.pos.z,X.yaw,.12*Math.sin(d*2.1+ce)*(1-$e),-.3*$e,1,Math.max(0,Math.min(1,j/.8,(S.dur-j)/.8)))})}let D=S1({scene:e,camera:t,rand:s}),_=f(4,7),G=new po,U=new nt,H=new J(10,Xn+.4,0),N=(j,X)=>{let ce=n(j,X);return ce===0||ce<-.2},P=[0,1,2,3,4,5,6,7].map(j=>[7*Math.cos(j*Math.PI/4),7*Math.sin(j*Math.PI/4)]),W=[10.75,15.08],q=j=>N(j.x,j.z)&&Math.hypot(j.x-W[0],j.z-W[1])>20&&P.every(([X,ce])=>n(j.x+X,j.z+ce)<.05),V=j=>[0,1,2,3,4,5,6,7].some(X=>{let ce=X*Math.PI/4;return[11,16,21].some(ye=>n(j.x+Math.cos(ce)*ye,j.z+Math.sin(ce)*ye)>.05)});function O(){for(let j=0;j<80;j++){let X=new J(f(-40,62),Xn+.4,f(-38,48)),ce=X.distanceTo(t.position);if(G.containsPoint(X)&&ce>8&&ce<H.distanceTo(t.position)+4&&q(X)&&V(X))return X}for(let j=0;j<24;j++){let X=i(12,40,.8);if(q(X))return X}return null}function Y(j){t.updateMatrixWorld(),U.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),G.setFromProjectionMatrix(U);let X=j||O();if(!X)return!1;let ce=s()<.35?1:s()<.55?2:3,ye=[X];for(let Ee=1;Ee<ce;Ee++)ye.push(s()<.45?ye[Ee-1]:O()||ye[Ee-1]);return D.school(ye)}let te=!1;function ee(j){if(te=j,j)for(let X of[...D.fishes,...Object.values(D.parts).flat().map(ce=>ce.mesh)])X&&(X.visible=!1)}function ae(j){te||(D.update(j),!D.active&&!o&&d>=_&&(_=d+(Y()?f(12,22):2)))}let oe=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,$=Array.from({length:5},()=>{let j=Xi(oe),X=new Ie(new Do(.13,.21),j);return X.visible=!1,e.add(X),{l:X,m:j,st:null}}),Z=f(4,10);function me(j){let X=$.find(_e=>!_e.st);if(!X)return;let ce=f(0,Math.PI*2),ye=Ya.r*Math.sqrt(s()),Ee=j||new J(Ya.c.x+Math.cos(ce)*ye,f(Ya.y0,Ya.y1),Ya.c.z+Math.sin(ce)*ye);X.st={t0:d,p0:Ee.clone(),fall:f(.55,.85),sway:f(.25,.5),per:f(1.3,2.2),ph:f(0,6),spin:f(2,5),drift:new Le(f(.15,.45),f(-.15,.15)),landed:-1},X.m.uniforms.uColor.value.set(s()<.6?"#7d9a3c":s()<.5?"#b7a640":"#a7863a"),X.l.visible=!0,X.l.position.copy(Ee)}function ue(){!o&&d>=Z&&(t.position.distanceTo(Ya.c)<70&&me(),Z=d+f(6,16)),$.forEach(j=>{let X=j.st;if(!X)return;let ce=d-X.t0;if(X.landed<0){let ye=X.p0.y-X.fall*ce,Ee=X.p0.x+X.drift.x*ce+X.sway*Math.sin(ce*6.283/X.per+X.ph),_e=X.p0.z+X.drift.y*ce+X.sway*.6*Math.cos(ce*6.283/X.per+X.ph),$e=n(Ee,_e)+.03;j.l.position.set(Ee,Math.max(ye,$e),_e),j.l.rotation.set(ce*X.spin,ce*X.spin*.7+X.ph,.9*Math.sin(ce*6.283/X.per+X.ph)),ye<=$e&&(X.landed=d,j.l.rotation.set(-Math.PI/2+f(-.3,.3),0,f(0,6)))}else{let ye=(d-X.landed)/6;j.m.uniforms.uAlpha.value=1-ja(.5,1,ye),ye>1&&(j.st=null,j.l.visible=!1,j.m.uniforms.uAlpha.value=1)}})}let le=1.45;function pe(){let j=[],X=[],ce=[],ye=[],Ee=[],_e=rt=>new ft(rt),$e=_e("#f3f4f2"),Tt=_e("#a4adb5"),Mt=_e("#e9bd3c"),bo=_e("#1c1c1c");function Dt(rt,Gt,Bo,$t){return j.push(rt[0],rt[1],rt[2]),X.push(Gt.r,Gt.g,Gt.b),ce.push(Bo),ye.push($t[0],$t[1],$t[2]),j.length/3-1}function io(rt,Gt,Bo,$t,Yt,mr,Bn=12,Fr=10,u0=0){let x2=j.length/3;for(let Hr=0;Hr<=Fr;Hr++){let Ma=Hr/Fr*Math.PI,Gn=Math.cos(Ma),Qa=Math.sin(Ma);for(let d0=0;d0<=Bn;d0++){let Tf=d0/Bn*Math.PI*2,h0=Qa*Math.cos(Tf),m0=Qa*Math.sin(Tf),y2=typeof mr=="function"?mr(h0,m0,Gn):mr,Df=1-u0*Math.max(0,-Gn);Dt([h0*$t*Df,Gt+m0*Yt*Df,rt+Gn*Bo],y2,-9,[h0/$t,m0/Yt,Gn/Bo].map((w2,b5,E2)=>w2/Math.hypot(...E2)))}}for(let Hr=0;Hr<Fr;Hr++)for(let Ma=0;Ma<Bn;Ma++){let Gn=x2+Hr*(Bn+1)+Ma,Qa=Gn+Bn+1;Ee.push(Gn,Qa,Gn+1,Gn+1,Qa,Qa+1)}}io(0,0,.26,.062,.06,(rt,Gt)=>Gt>.35&&Math.abs(rt)<.85?Tt:$e,12,10,.45),io(.265,.04,.06,.042,.045,(rt,Gt,Bo)=>Bo>.2&&Gt>.25&&Math.abs(rt)>.55&&Math.abs(rt)<.85?bo:$e,8,6),io(.345,.03,.05,.012,.016,Mt,6,5);{let rt=j.length/3,Gt=[0,1,0];Dt([0,.012,-.18],$e,-9,Gt),Dt([-.065,.006,-.33],$e,-9,Gt),Dt([.065,.006,-.33],$e,-9,Gt),Dt([0,.006,-.315],$e,-9,Gt),Ee.push(rt,rt+1,rt+3,rt,rt+3,rt+2)}let Kt=le/2,Vo=.36,A0=rt=>rt<Vo?.06+.04*rt/Vo:.1-.62*(rt-Vo),v2=rt=>rt<Vo?-.12+.005*rt/Vo:-.115-.3*(rt-Vo);for(let rt of[1,-1]){let Gt=j.length/3,Bo=14;for(let $t=0;$t<=Bo;$t++){let Yt=.05+(Kt-.05)*$t/Bo,mr=A0(Yt),Bn=v2(Yt),Fr=Math.max(0,(Yt-(Kt-.16))/.16),u0=Bn+(mr-Bn)*Math.pow(Fr,1.5)*.92;Dt([rt*Yt,.03,mr],$e,rt*Yt,[0,1,0]),Dt([rt*Yt,.03,u0],$e,rt*Yt,[0,1,0])}for(let $t=0;$t<Bo;$t++){let Yt=Gt+2*$t;Ee.push(Yt,Yt+1,Yt+2,Yt+1,Yt+3,Yt+2)}}for(let rt=0;rt<Ee.length;rt+=3){let[Gt,Bo,$t]=[Ee[rt],Ee[rt+1],Ee[rt+2]];if(ce[Gt]===-9)continue;let Yt=j[Bo*3]-j[Gt*3],mr=j[Bo*3+2]-j[Gt*3+2],Bn=j[$t*3]-j[Gt*3],Fr=j[$t*3+2]-j[Gt*3+2];mr*Bn-Yt*Fr<0&&(Ee[rt+1]=$t,Ee[rt+2]=Bo)}let Lr=new at;return Lr.setAttribute("position",new ze(j,3)),Lr.setAttribute("color",new ze(X,3)),Lr.setAttribute("span",new ze(ce,1)),Lr.setAttribute("normal",new ze(ye,3)),Lr.setIndex(Ee),Lr.boundingSphere=new eo(new J,1),Lr}let he=`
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
        vWing = 1.; vSpan = s / ${(le/2).toFixed(3)};
        float zl = s < WRIST ? 0.06 + 0.04 * s / WRIST : 0.10 - 0.62 * (s - WRIST);
        float zt = s < WRIST ? -0.12 + 0.005 * s / WRIST : -0.115 - 0.30 * (s - WRIST);
        vChord = clamp((zl - p.z) / max(zl - zt, 0.01), 0., 1.);
      }
      vN = normalize(mat3(modelMatrix) * n);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }`,Te=`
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
    }`,Fe=pe(),ke=5,ie=new Ht({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new J(.84,.24,.485).normalize()}},vertexShader:he,fragmentShader:Te,side:lt,fog:!1}),ge=new Wt;ge.visible=!1,e.add(ge);let re=Array.from({length:ke},()=>{let j=ie.clone(),X=new Ie(Fe,j);return X.frustumCulled=!1,ge.add(X),{g:X,m:j,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:s()*6.28}}),se=null,Ce=f(6,12),Se=new J,Be=new J,De=new J,ne=new J,ve=new J,Ae=new J,Me=new nt,K=new J(0,1,0),fe=new Zt,be=new J(0,0,1);function Re(){t.getWorldDirection(u),u.y=0,u.lengthSq()<1e-6&&u.set(0,0,-1),u.normalize();let j=O0.clone().sub(t.position).setY(0);j.lengthSq()<1&&j.copy(u),j.normalize();let X=new J(-j.z,0,j.x),ce=O0.clone().addScaledVector(j,f(80,110)).addScaledVector(X,f(-5,15)).setY(0),ye=s()<.35,Ee=O0.clone().addScaledVector(X,ye?f(2,16):f(24,34)).addScaledVector(j,f(-8,8)).setY(0),_e=2+Math.floor(s()*(ke-2)),$e=ce.distanceTo(Ee),Tt=X.clone().multiplyScalar(.12).addScaledVector(j,-1).normalize(),Mt=f(3.4,4.4),bo=f(5,9);se={t0:d,n:_e,from:ce,mid:Ee,L1:$e,on:Tt,speed:Mt,hold:bo,h0:f(12,16),h1:f(9,13),dur:bo+3+($e+60)/Mt},re.forEach((Dt,io)=>{Dt.g.visible=io<_e,Dt.r=f(5,10),Dt.w=(s()<.75?1:-1)*f(6.5,8.5)/Dt.r,Dt.ph=f(0,6.28),Dt.y=f(-2,2),Dt.bout=d+f(0,6),Dt.boutLen=f(1.6,3.2),Dt.off=[f(-6,6),f(-6,6)]}),ge.visible=!0}function Qe(j,X,ce){let ye=X-se.hold,Ee=.3*X+(ye<=0?0:ye<6?se.speed*ye*ye/12:se.speed*(ye-3)),_e=Ee<se.L1?se.from.clone().lerp(se.mid,Ee/se.L1):se.mid.clone().addScaledVector(se.on,Ee-se.L1),$e=Math.min(1,Ee/se.L1),Tt=se.h0+(se.h1-se.h0)*$e*$e*(3-2*$e),Mt=j.ph+j.w*X;return ce.set(_e.x+j.off[0]+j.r*Math.cos(Mt),Tt+j.y+.8*Math.sin(X*.4+j.ph),_e.z+j.off[1]+j.r*Math.sin(Mt))}function tt(){if(!se)if(!o&&d>=Ce)Re();else return;let j=d-se.t0;if(j>se.dur){se=null,ge.visible=!1,Ce=d+f(25,50);return}for(let X=0;X<se.n;X++){let ce=re[X];Qe(ce,j,ce.g.position),Qe(ce,j-.1,Se),Qe(ce,j+.1,Be),Ae.subVectors(Be,Se).multiplyScalar(5),De.copy(Be).add(Se).addScaledVector(ce.g.position,-2).multiplyScalar(100),Me.lookAt(Ae,ve,K),ce.g.quaternion.setFromRotationMatrix(Me),ne.setFromMatrixColumn(Me,0),ce.g.quaternion.multiply(fe.setFromAxisAngle(be,-Math.atan2(De.dot(ne),9.8))),ce.g.scale.setScalar(Math.min(1.5,Math.max(1,ce.g.position.distanceTo(t.position)/90))),d>ce.bout+ce.boutLen&&(ce.bout=d+f(3,9),ce.boutLen=f(1.4,3));let ye=ja(ce.bout,ce.bout+.3,d)*(1-ja(ce.bout+ce.boutLen-.3,ce.bout+ce.boutLen,d)),Ee=(d-ce.bout)*2.6*6.283+ce.flapPh,_e=Math.sin(Ee);ce.m.uniforms.uArm.value=.13+.03*Math.sin(d*.7+X)+ye*.48*_e,ce.m.uniforms.uHand.value=-.22+ye*(.3*Math.sin(Ee-.7)-.05)}}let Ge=new Wt,et=new Ht({uniforms:{uSun:{value:new J(.84,.24,.48).normalize()}},vertexShader:"varying vec3 vN, vV; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 uSun; varying vec3 vN, vV;
      void main(){ vec3 n = normalize(vN); float f = pow(1. - abs(dot(n, vV)), 2.);
        float spec = pow(max(dot(reflect(-uSun, n), vV), 0.), 40.);
        vec3 c = mix(vec3(.18, .36, .26), vec3(.55, .78, .62), f) + vec3(1., .97, .9) * spec * 1.4;
        gl_FragColor = vec4(c, .55 + .4 * f + spec);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1}),de=new Ie(new Ot(.038,.04,.17,14,1,!1),et),He=new Ie(new Ot(.016,.038,.045,14,1,!0),et);He.position.y=.1075;let Ne=new Ie(new Ot(.015,.016,.05,12,1,!0),et);Ne.position.y=.155;let ot=new Ie(new Ot(.0135,.0125,.03,10),new it({color:"#9a7350"}));ot.position.y=.185;let Oe=new Ie(new Ot(.018,.018,.12,10),new it({color:"#e8dcc0"}));Oe.position.y=0;let mt=new Ie(new Ot(.0195,.0195,.008,10),new it({color:"#a8423a"})),dt=new Wt;dt.add(Oe,mt,de,He,Ne,ot),dt.rotation.z=Math.PI/2-.12,Ge.add(dt);let At=Xi(`
    vec2 q = abs(p - .5) * 2.;
    float s = max(1. - smoothstep(.0, .08, q.y) * 1. - q.x, 0.) + max(1. - smoothstep(.0, .08, q.x) - q.y, 0.);
    o.a = clamp(s + (1. - smoothstep(.0, .35, length(q))) * .8, 0., 1.);
    o.rgb = vec3(1., .98, .9);`,{},{blending:Ff}),ct=new Ie(new Do(.4,.4),At);ct.visible=!1,Ge.scale.setScalar(2.6),e.add(Ge,ct),Ge.visible=!1;let wo=0,Vt=`
    vec2 q = (p - .5) * 2.; float r = length(q * vec2(1., 2.6));
    float body = 1. - smoothstep(.30, .46, r);
    o.a = body * .34 * uAlpha; o.rgb = vec3(.10, .20, .17);`,ho=`
    vec2 q = (p - .5) * 2.; float r = length(q), an = atan(q.y, q.x);
    float rr = r + .006 * sin(an * 3. + uColor2.r * 30.) + .004 * sin(an * 5. - uColor2.r * 11.);
    float crest = exp(-pow((rr - .80) / .03, 2.)), trough = exp(-pow((rr - .73) / .04, 2.));
    o.a = (crest * .15 + trough * .12) * uAlpha * (1. - smoothstep(.92, 1., r));
    o.rgb = mix(vec3(.24, .31, .35), vec3(.86, .90, .92), crest / max(crest + trough, .001));`,_r=[0,1].map(()=>{let j=Xi(ho);j.uniforms.uColor2.value.setRGB(s(),0,0);let X=new Ie(new Do(1,1).rotateX(-Math.PI/2),j);return X.visible=!1,e.add(X),{r:X,m:j}}),qo=Xi(Vt),Eo=new Ie(new Do(2.2,2.2).rotateX(-Math.PI/2),qo);Eo.visible=!1,e.add(Eo);let bn=null,hr=0,Ba=f(5,10),Ia=[-1e9,-1e9],Ca=[new Le,new Le];function gi(j){bn=j,D.setRipples(j)}let Bs=new J(35,Xn,23);function Is(j){if(o||(wo+=j),o&&!Ge.userData.shown){Ge.visible=!1,ct.visible=!1,Eo.visible=!1,_r.forEach(io=>{io.r.visible=!1});return}let X=wo*.004,ce=Bs.x+2*Math.sin(X*6.283)+.6*Math.sin(X*17.1),ye=Bs.z+1.2*Math.sin(X*12.566+.7)+.4*Math.cos(X*23.3),Ee=2*6.283*Math.cos(X*6.283),_e=1.2*12.566*Math.cos(X*12.566+.7);Ge.visible=!0;let $e=2*Math.PI/5.2,Tt=2*Math.PI/2.3,Mt=2*Math.PI/3.7;if(Ge.position.set(ce,Xn+.005+.01*Math.sin(d*$e)+.003*Math.sin(d*Tt+1),ye),Ge.rotation.set(.012*Math.sin(d*$e+1.4),Math.atan2(-_e,Ee)+.6*Math.sin(d*.05),.03*Math.sin(d*Mt+.5)),Eo.visible=!0,Eo.position.set(ce,Xn+.006,ye),Eo.rotation.y=Ge.rotation.y,qo.uniforms.uAlpha.value=1,d>=Ba&&(hr=1-hr,Ia[hr]=d,Ba=d+f(7,14),Ca[hr].set(ce,ye),bn&&bn[4+hr].set(ce,ye,.5,.25)),bn)for(let io of[0,1]){let Kt=d-Ia[io];Kt>4?bn[4+io].w=0:bn[4+io].z=.5+Kt}for(let io of[0,1]){let Kt=d-Ia[io],Vo=_r[io];if(Vo.r.visible=Kt>=0&&Kt<4,Vo.r.visible){let A0=.45+.42*Kt;Vo.r.position.set(Ca[io].x,Xn+.005,Ca[io].y),Vo.r.scale.setScalar(A0/.8*2),Vo.m.uniforms.uAlpha.value=.6*Math.min(1,Kt*3)*(1-Kt/4)}}let bo=Math.max(0,Math.sin(d*.9))**24,Dt=t.position.distanceTo(Ge.position);ct.visible=bo>.02&&Dt<160,ct.visible&&(ct.position.copy(Ge.position).y+=.13,ct.quaternion.copy(t.quaternion),ct.scale.setScalar((.6+.4*bo)*Math.max(1,Dt/25)),At.uniforms.uAlpha.value=bo)}let Pn=null,Cs=!1;function Sa(){let j=t.position,X=(!o||Cs)&&!te&&j.x>6&&j.x<39&&j.y<9&&Math.abs(j.z)<18;if(!Pn&&X){let ce=q1(361),ye=[];for(let _e=0;_e<(a?44:92);_e++){let $e=12+17*ce(),Tt=15*ce()-8,Mt=n($e,Tt);Mt>.2&&ye.push($e,Mt+.33,Tt)}if(!ye.length)return;let Ee=new at;Ee.setAttribute("position",new ze(ye,3)),Ee.computeBoundingSphere(),Ee.boundingSphere.radius+=2.5,Pn=new dA(Ee,new Ht({uniforms:{seconds:{value:d}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),Pn.name="meadow_seeds",e.add(Pn)}Pn&&(Pn.visible=X,Pn.material.uniforms.seconds.value=d)}function Ss(j){l.held||(l.clock.value=d%512,R(j),Q(),F(),l.show())}function vi(j){o||(d+=j),Sa(),Ss(j),ae(o?0:j),ue(),tt(),Is(j)}function xi(j,X){j==="seeds"?(Cs=!0,Sa()):j==="butterflies"?b(X&&new J(...X)):j==="bees"?k=!0:j==="settle"?m.forEach((ce,ye)=>{let Ee=h.filter(_e=>_e[3]>1)[ye*9+3];Ee&&(g=!0,ce.goal=new J(...Ee),ce.pos.set(Ee[0],Ee[1]+.012,Ee[2]),ce.yaw=ye*2.1,v(ce,Ee),ce.sat=.001,ce.stay=1e6,ce.pos.y=Ee[1])}):j==="dragonflies"?L(X&&new J(...X)):j==="fish"?Y(X&&new J(...X)):j==="leaf"?me(X&&new J(...X)):j==="flock"?Re():j==="bottle"&&(Ge.userData.shown=!0,X&&(wo=X[0]*250))}function bt(j){d+=j,Sa(),Ss(j),ae(j),ue(),tt(),Is(0)}return{update:vi,show:xi,step:bt,setRipples:gi,setQuiet:ee,setKeepOut(j){p=j},setPerches(j){h=j},insects:l,get t(){return d},leap:D,parts:{flies:m,darters:M,bees:I,fish:D.fish,leaves:$,flock:ge,bottle:Ge},get bottleAt(){return Ge.position.toArray().map(j=>+j.toFixed(2))}}}function q0(e,t){if(!t)return!1;let{x:n,y:o,z:a}=e.position,c=t(n,a);return c>.04&&o-c>.8&&o-c<4.4}var Ds=new J;function Sg(e,t,n){let{x:o,y:a,z:c}=e;if(a<Math.max(.04,n(o,c))+.68)return!1;if(!t)return!0;let s=t.trunk;if(s&&Math.hypot(o-s.x,c-s.z)<(a>s.top-3?6.8:s.r+.35))return!1;for(let f of t.lines){let d=f.bx-f.ax,u=f.bz-f.az,A=Qt.clamp(((o-f.ax)*d+(c-f.az)*u)/(d*d+u*u||1),0,1);if(Math.hypot(o-f.ax-d*A,c-f.az-u*A)<f.r+.35)return!1}for(let{inv:f,bb:d}of t.boxes)if(Ds.copy(e).applyMatrix4(f),Ds.x>d.min.x&&Ds.x<d.max.x&&Ds.z>d.min.z&&Ds.z<d.max.z)return!1;return!0}function K1(e,t,n,o,a){if(!q0(e,t))return null;let c=e.position,s=e.getWorldDirection(new J);if(Math.abs(s.y)>.78)return null;let f=Qt.clamp(s.y*2.6,-.66,.52);s.setY(0).normalize();let d=new J(-s.z,0,s.x),u=[[-9,9,2.2],[-4,6,.82],[-1.4,4,.18],[.32,3.2,-.15],[2.45,1.7,.13],[3,-.4,.69],[1.7,-2.6,.94],[-1.6,-2.8,.51],[-3,.2,-.04],[-2.3,2.6,-.4],[.15,3.8,.03],[2.5,4.6,.88],[5.7,6.5,2.1],[13,15,4.6]],A=[[-8,.5,2.1],[-5,3.4,.85],...u.slice(2,12),[5.4,4.6,2.1],[9,1,3.8]],i=[[-6,8,1.7],[-2.3,5.2,.54],[0,3.3,-.08],[2.8,3.5,.21],[3.6,5,.91],[2.4,6.4,.69],[.15,5.6,-.4],[-2.8,5.2,.15],[-8,10,3.3]];for(let l of[u,A,i])for(let m of[o,-o]){let h=l.map(([E,b,r])=>c.clone().addScaledVector(s,b*a).addScaledVector(d,E*m*a).setY(c.y+f+r)),x=new pA(h),p=x.getLength(),y=Math.ceil(p/.22),B=!0,g=new J;for(let E=0;E<=y;E++)if(x.getPointAt(E/y,g),g.distanceTo(c)<2.25||!Sg(g,n,t)){B=!1;break}if(B)return{curve:x,length:p,kind:l===i?"skim":"orbit"}}return null}function Y1(e,t){let n=[],o=[],a=new J,c=l=>.6436*(l.x+1.75)-.7654*(l.z+4.387),s=-1/0;if(e.traverse(l=>{if(!l.isMesh||!l.geometry.attributes.position?.array)return;let m=l.material?.name||"";if(m===t.materials.roofPaint1||m===t.materials.roofPaint2){l.updateWorldMatrix(!0,!1);let h=l.geometry.attributes.position,x=l.matrixWorld,p=x.elements,y=p[1]===0&&p[9]===0;if(n.push({p:h,world:x,upright:y}),y)for(let B=0;B<h.count;B++)s=Math.max(s,h.getY(B)*p[5]+p[13]);else for(let B=0;B<h.count;B++)s=Math.max(s,a.fromBufferAttribute(h,B).applyMatrix4(x).y)}else m.startsWith(t.prefixes.houseChimney)&&(l.updateWorldMatrix(!0,!1),o.push(c(new pt().setFromObject(l).getCenter(a))))}),!Number.isFinite(s))return null;let f=[],d=[],u=s-.08,A=1/0,i=-1/0;for(let{p:l,world:m,upright:h}of n){let x=m.elements;for(let p=0;p<l.count;p++){if(h&&l.getY(p)*x[5]+x[13]<=u||(a.fromBufferAttribute(l,p).applyMatrix4(m),a.y<=u))continue;let y=c(a);f.push({x:a.x,y:a.y,z:a.z,a:y}),A=Math.min(A,y),i=Math.max(i,y)}}for(let l=A+.8;l<=i-.8;l+=.3){if(o.some(p=>Math.abs(p-l)<1))continue;let m=new J,h=0,x=-1/0;for(let p of f)Math.abs(p.a-l)>=.06||(m.add(p),x=Math.max(x,p.y),h++);h&&d.push(m.divideScalar(h).setY(x))}return{spots:d,yaw:Math.atan2(.7654,.6436)}}var Mg=new J(.84,.24,.485).normalize(),Zr=1.9,Rn=(e,t,n)=>e+(t-e)*n,Ct=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)},Qg=`varying vec3 vN, vL, vW; varying vec2 vUv;
  void main(){ vL = position; vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,Rg=`uniform vec3 uKey, uCol, uCol2; uniform int uMode; uniform float uBlink; varying vec3 vN, vL, vW; varying vec2 vUv;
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
  }`;function $n(e,t=0,n=e){return new Ht({uniforms:{uKey:{value:Mg},uCol:{value:new ft(e)},uCol2:{value:new ft(n)},uMode:{value:t},uBlink:{value:0}},vertexShader:Qg,fragmentShader:Rg,side:lt})}function kg(){let e=[[0,-10,0,15],[9,-12,4,25],[16,-13,11,33],[23,-14,20,37],[29,-16,30,39],[35,-18,40,40],[41,-20,50,40],[47,-22,61,39],[53,-23,73,38],[59,-24,85,35],[65,-24,97,32],[72,-23,109,28],[79,-21,121,22],[88,-18,129,15],[97,-14,133,8],[106,-9,127,0],[113,-5,113,-5]],t=[0,.065,.22,.44,.68,.86,1,.86,.68,.44,.22,.065],n=[],o=[],a=[],c=t.length;for(let f=0;f<e.length-1;f++){let d=e[f],u=e[f+1],A=u[2]-d[2],i=u[3]-d[3],l=Math.hypot(A,i);for(let m of[0,.21,.54,.82,1]){let h=d[0]+m*(u[0]-d[0]),x=d[1]+m*(u[1]-d[1]),p=Math.sin(m*Math.PI),y=Ct(6,14,f),B=(1-p)*(.75+3.5*y),g=d[2]+m*A+B*i/l,E=d[3]+m*i-B*A/l,b=Math.min(1,(f+m)/2,(16-f-m)/1.5);for(let r=0;r<c;r++){let v=t[r],w=r<=c/2,I=Math.sin(Math.PI*v),C=(w?1:-1)*5.2*Math.sqrt(I)*(1-v)**2,Q=4.4*I+C+p*(.58+y*.41)*v,k=3.2*Math.sin(h*.042)-.034*h,R=Ct(.82,1,v)*(.5-m)*(.04+.21*y),M=n.length/3;if(n.push((h+(g-h)*v+A*R)*.001,(k+b*Q)*.001,(x+(E-x)*v+i*R)*.001),o.push(f+m,v),m>0){let S=r===c-1?M-r:M+1;a.push(M-c,S-c,M,M,S-c,S)}}}}let s=new at;return s.setAttribute("position",new ze(n,3)),s.setAttribute("uv",new ze(o,2)),s.setIndex(a),s.computeVertexNormals(),s.boundingSphere=new eo(new J,.16),s}var Tg=`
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
  }`;function Dg(){let e=new Do(1,1,16,5),t=e.attributes.position,n=e.attributes.uv;for(let o=0;o<t.count;o++){let a=2*n.getX(o)-1,c=n.getY(o),s=.051+.009*Math.abs(a)-.002*Math.cos(8*Math.PI*a);t.setXYZ(o,a*(.011+.011*c),.004*a*a-.003*c*(1-c),c*s)}return e.computeVertexNormals(),e}function zg(){let e=[],t=[],n=[];for(let a of[-1,1])for(let c=0;c<=20;c++){let s=c/20,f=Math.sqrt(1-(2*s-1)**2)*(1.22-.71*s);for(let d=0;d<=10;d++){let u=d/5-1,A=-.032+.105*s,i=u*f*.68+.21-.24*s,l=Math.max(.035*Math.sqrt(Math.max(0,1-(A/.062)**2)),.028-.021*s*s)+.0048*f*(1-u*u);e.push(a*l*Math.cos(i),l*Math.sin(i),A),t.push(s,d/10);let m=t.length/2-1;c&&d&&n.push(m-12,m-1,m,m-12,m,m-11)}}let o=new at;return o.setAttribute("position",new ze(e,3)),o.setAttribute("uv",new ze(t,2)),o.setIndex(n),o.computeVertexNormals(),o}function j1({scene:e,camera:t,groundY:n,obstacles:o,visitsAllowed:a=()=>!0,still:c=!1,seed:s=Math.random()*1e9|0}){let f=s>>>0,d=()=>{f=f+1831565813>>>0;let re=f;return re=Math.imul(re^re>>>15,re|1),re^=re+Math.imul(re^re>>>7,re|61),((re^re>>>14)>>>0)/4294967296},u=(re,se)=>re+(se-re)*d(),A="#f4b410",i="#ffe39b",l=new Wt,m=new Wt,h=new Wt,x=new Wt;l.add(m);let p=new Ie(new yr(1,28,20),$n(A,1,i));p.scale.set(.034,.034,.062),m.add(p),m.position.set(0,.05,0),h.position.set(0,.028,-.048),m.add(h);let y=new Ie(new yr(1,24,18),$n(A,2));y.scale.set(.028,.027,.03),h.add(y);let B=new Ie(new y0(.0095,.02,16),$n("#e9ab88",6));B.rotation.x=-Math.PI/2,B.position.set(0,-.003,-.036),h.add(B);let g=[];for(let re of[-1,1]){let se=new Ie(new yr(.0063,18,14),$n("#0b0908",5));se.position.set(re*.0205,.004,-.0148),h.add(se),g.push(se)}let E=new Ie(zg(),$n(A,7));m.add(E);let b=kg(),r=$n(A,3),v=new vt;r.uniforms.uPose={value:v},r.vertexShader=Tg;let w=[-1,1].map(re=>{let se=new Ie(b,r);return se.position.set(re*.016,.011,-.015),se.scale.x=re,m.add(se),se});x.position.set(0,.008,.05),m.add(x),x.add(new Ie(Dg(),$n("#111",4)));let I=$n("#a98478"),C=new Ot(.0013,.0022,1,6).translate(0,.5,0).rotateX(-Math.PI/2),Q=$n("#2a2220"),k=[-1,1].map(re=>{let se=new Ie(new Ot(.0024,.0028,.032,6),I);se.position.set(re*.012,.016,.002),l.add(se);for(let[Ce,Se]of[[-.42,.017],[0,.02],[.42,.017],[Math.PI,.013]]){let Be=new Ie(C,I);Be.scale.set(1,1,Se),Be.position.set(0,-.0145,0),Be.rotation.set(0,Ce+re*.08,0,"YXZ");let De=new Ie(new y0(.0011,.004,5).rotateX(-Math.PI/2-.35),Q);De.position.set(0,-2e-4,-1),De.scale.set(1,1,1/Se),Be.add(De),se.add(Be)}return se});l.scale.setScalar(Zr),l.visible=!1,e.add(l);function R(re,se,Ce=0){let Se=se*re,Be=Ct(-.28,.92,Ce)*re;v.set(re,Se,(-.13-.46*Ce-.17*se)*re,Be);for(let De of w)De.visible=re>.002;E.scale.x=1-.32*Ct(.04,.61,re),E.visible=re<.65}let M=null,S=[],T=0;function z(re){M={...re,p:re.c.clone()}}function L(re,se){S=re.map(Ce=>Ce.clone().setY(Ce.y+F)),T=se}let F=(.0022-.0015)*Zr+3e-4;function D(re){let se=M.bins.reduce((Se,Be)=>Math.abs(Be.a-re)<Math.abs(Se.a-re)?Be:Se,M.bins[0]),Ce=Math.max(...M.bins.filter(Se=>Math.abs(Se.a-se.a)<=.07).map(Se=>Se.y));return M.c.clone().addScaledVector(M.along,se.a).addScaledVector(M.front,se.f).setY(Ce+F)}let _=()=>{let re=M.bins.map(se=>se.a);return[Math.min(...re)+.15,Math.max(...re)-.15]},G=0,U="away",H={},N=u(18,35),P=!1,W=new J,q=new J,V=(re,se,Ce,Se,Be)=>Be.set(0,0,0).addScaledVector(re,(1-Se)*(1-Se)).addScaledVector(se,2*Se*(1-Se)).addScaledVector(Ce,Se*Se),O=()=>Math.atan2(-M.front.x,-M.front.z);function Y(re,se,Ce,Se,Be){let De=se.clone().lerp(re,.45);De.y=Math.max(se.y,re.y)+1,U="in",H={t0:G,fromYaw:H.yaw,look:H.look,tilt:H.tilt,dur:Be,from:re.clone(),ctrl:De,spot:se,yaw:Ce,where:Se,crouch:Se==="roof"?.22:0},l.visible=!0}function te(){if(!M)return!1;let[re,se]=_(),Ce=D(u(re,se)),Se=M.front.clone().applyAxisAngle(new J(0,1,0),u(-1.2,1.2)),Be=Ce.clone().addScaledVector(Se,u(14,20));return Be.y+=u(3,6),Y(Be,Ce,O()+u(-.6,.6),"bench",u(2.6,3.4)),!0}function ee(re,se,Ce){U="perch",H={t0:G,dur:Ce==="roof"?u(120,240):u(9,16),spot:re.clone(),yaw:se,where:Ce,hop:null,nextAct:G+u(.4,1),look:0,lookTo:0,tailK:0,tilt:0,tiltTo:0}}function ae(){let re=S[Math.floor(d()*S.length)].clone();Y(H.spot,re,T+(d()<.5?0:Math.PI)+u(-.4,.4),"roof",u(2.4,3))}function oe(){let re=H.spot.clone().sub(t.position).setY(0).normalize().applyAxisAngle(new J(0,1,0),u(-.8,.8)),se=H.spot.clone().addScaledVector(re,u(24,32));se.y+=u(5,9);let Ce=H.spot.clone().lerp(se,.35);Ce.y=H.spot.y+.6,U="out",H={t0:G,fromYaw:H.yaw,look:H.look,tilt:H.tilt,dur:u(2.8,3.6),from:H.spot.clone(),ctrl:Ce,to:se,crouch:.22}}function $(re){let se=re/H.crouch;m.rotation.z=0;let Se=Math.atan2(H.from.x-H.ctrl.x,H.from.z-H.ctrl.z)-H.fromYaw;l.rotation.y=H.fromYaw+Math.atan2(Math.sin(Se),Math.cos(Se))*Ct(0,1,se),l.position.copy(H.from);for(let Be of k)Be.visible=!0;l.position.y-=.02*Math.sin(se*Math.PI),m.rotation.set(.42-.35*se,0,0),h.rotation.set(-.38*(1-se),H.look*(1-se),H.tilt*(1-se)),x.rotation.set(-.05+.1*se,0,0),R(.55*se,.65*se)}function Z(re,se,Ce,Se){let Be=(re+.12)%.62,De=re*Math.PI*2*5/.62+.82,ne=Ct(0,.12,Be)*(1-Ct(.414,.55,Be)),ve=H.crouch?1-Ct(0,.065,re):0,Ae=Se?Ct(.825,.91,se):0,Me=Se?Ct(.94,1,se):0,K=(re-.825*H.dur)*30,fe=Rn(Rn(Math.sin(De),.65,ve),.56+.43*Math.sin(K),Ae),be=Rn(Math.cos(De),.43*Math.cos(K),Ae)*(1-ve),Re=Rn(Rn(ne,.55,ve),1,Ae)*(1-Me),Qe=U==="visit"?Ct(.18,.235,se)*(1-Ct(.28,.335,se)):0;R(Rn(Re,.94,Qe),Rn(fe,.21,Qe),be*(1-Qe));let tt=.05*Math.sin(2*Math.PI*Be/.62-.78);if(l.position.y+=tt*(1-Ae)*Ct(0,.1,re),Ce.lengthSq()>1e-10&&(l.rotation.y=Math.atan2(-Ce.x,-Ce.z)),Ae){let et=H.yaw-l.rotation.y;l.rotation.y+=Math.atan2(Math.sin(et),Math.cos(et))*Ct(.845,.984,se)}let Ge=Rn(.05-.13*(1-ne),.86-.44*Me,Ae);m.rotation.set(Ge,0,0),x.rotation.set(Rn(.05,.33-.38*Me,Ae),0,0),x.scale.x=1+.43*Ae*(1-Me);for(let et of k)et.visible=Se&&se>.902;h.rotation.set((-.65+.27*Me)*Ae,0,0)}let me=7,ue=0,le=new J,pe=new J,he=new J;function Te(){let re=K1(t,n,o,d()<.5?1:-1,u(.93,1.13));return re?(U="visit",H={...re,t0:G,dur:re.length/u(4.7,5.7),dodge:0},l.visible=!0,!0):!1}function Fe(re,se){let Ce=Math.min(1,re/H.dur),Se=H.curve,Be=Ce+.034*Math.sin(4*Math.PI*Ce);Se.getPointAt(Be,l.position),Se.getPointAt(Math.max(0,Be-.018),le),Se.getPointAt(Math.min(1,Be+.018),pe),q.subVectors(pe,le).normalize(),le.subVectors(l.position,le).normalize(),pe.sub(l.position).normalize();let De=Qt.clamp(2.3*(le.z*pe.x-le.x*pe.z),-.8,.8),ne=Math.hypot(t.position.x-l.position.x,t.position.z-l.position.z),ve=(1-Ct(.9,2.3,ne))*Math.max(0,t.position.y+1.7-l.position.y);H.dodge+=(Math.min(2.6,ve)-H.dodge)*(1-Math.exp(-se*9)),l.position.y+=H.dodge,Z(re,Ce,q,!1);let Ae=De*Ct(0,.08,Ce)*(1-Ct(.88,1,Ce));m.rotation.z=Ae,m.rotation.x+=Math.asin(Qt.clamp(q.y,-.65,.65))*.81,x.rotation.y=.27*Ae,x.scale.x=1+.42*Math.abs(Ae);let Me=(1-Ct(3,6,ne))*Ct(0,.7,re);he.subVectors(t.position,l.position).normalize(),h.rotation.y=.76*Me*(q.z*he.x-q.x*he.z),h.rotation.z=-Ae*.71,h.rotation.x=-.22*q.y+Me*.33*he.y,l.scale.setScalar(Zr*Ct(0,.075,Ce)*(1-Ct(.9,1,Ce))),Ce>=1&&(l.visible=!1,l.scale.setScalar(Zr),U="away",N=G+u(8,17),me=G+u(50,90))}function ke(re){if(c||(G+=re),c&&!P){l.visible=!1;return}if(U==="away"){if(!c&&M&&G>=me&&G>=ue&&a()&&(ue=G+3,Te())){Fe(0,0);return}!c&&G>=N&&!te()&&(N=G+10);return}let se=G-H.t0,Ce=(se+.13*Math.sin(.83*se))%4.7,Se=U==="perch"?Ct(2.33,2.4,Ce)*(1-Ct(2.4,2.51,Ce)):0;y.material.uniforms.uBlink.value=Se;for(let Be of g)Be.scale.y=1-.85*Se;if(U==="visit"){Fe(se,re);return}if(U==="in"){if(se<H.crouch){$(se);return}let Be=Math.min(1,(se-H.crouch)/H.dur),De=1-Math.pow(1-Be,1.6);V(H.from,H.ctrl,H.spot,De,W),V(H.from,H.ctrl,H.spot,Math.min(1,De+.02),q),q.sub(W),l.position.copy(W),Z(se-H.crouch,Be,q,!0),Be>=1&&ee(H.spot,H.yaw,H.where);return}if(U==="perch"){if(x.scale.x=1,k.forEach(Ae=>{Ae.visible=!0}),G>=H.nextAct){let Ae=d();if(Ae<.45)H.lookTo=u(-1,1);else if(Ae<.62)H.tiltTo=u(-.45,.45);else if(Ae<.85&&!H.hop)if(H.where==="bench"){let Me=H.spot.clone().sub(M.c).dot(M.along)+u(.1,.22)*(d()<.5?-1:1),[K,fe]=_();Me>K&&Me<fe&&(H.hop={t0:G,from:H.spot.clone(),to:D(Me),turn:d()<.3?Math.PI*(d()<.5?1:-1)*.5:0})}else H.hop={t0:G,from:H.spot.clone(),to:H.spot.clone(),turn:Math.PI*(d()<.5?1:-1)*u(.3,1)};else H.tailK=1;H.nextAct=G+u(.35,1.4)}H.look+=(H.lookTo-H.look)*Math.min(1,re*14),H.tilt+=(H.tiltTo-H.tilt)*Math.min(1,re*10),H.tailK=Math.max(0,H.tailK-re*5);let Be=0,De=0;if(H.hop){let Ae=(G-H.hop.t0)/.24;Ae>=1?(H.spot.copy(H.hop.to),H.yaw+=H.hop.turn,H.hop=null):(l.position.lerpVectors(H.hop.from,H.hop.to,Ae),Be=.05*Math.sin(Ae*Math.PI),De=.35*Math.sin(Ae*Math.PI),l.rotation.y=H.yaw+H.hop.turn*Ae)}if(H.hop||(l.position.copy(H.spot),l.rotation.y=H.yaw),l.position.y+=Be,m.position.y=.05+.003*Math.sin(G*2.2),R(De,.3*De),m.rotation.set(.42+.03*Math.sin(G*2.2),0,0),h.rotation.set(-.38+.05*Math.sin(G*1.3),H.look,H.tilt),x.rotation.set(-.05-.45*Math.sin(H.tailK*Math.PI),0,0),!H.hop){let Ae=se%8.4,Me=(tt,Ge)=>1-Ct(0,Ge,Math.abs(Ae-tt)),K=Me(1.28,.19)+.81*Me(1.69,.16),fe=Ct(1.9,2.24,Ae)*(1-Ct(3.23,3.61,Ae)),be=Me(5.28,.45),Re=fe*(1-Ct(3,14,t.position.distanceTo(H.spot)));he.subVectors(t.position,l.position).normalize();let Qe=Math.atan2(-he.x,-he.z)-H.yaw;m.rotation.x-=.91*K,m.position.y-=.01*K,h.rotation.x-=.36*K,h.rotation.y=Rn(h.rotation.y,Qt.clamp(Math.atan2(Math.sin(Qe),Math.cos(Qe)),-1,1),Re),h.rotation.z+=.32*fe,x.rotation.x-=.31*K,m.rotation.z=.095*be*Math.sin(Ae*41),be&&R(be*(.27+.095*Math.sin(Ae*38)),.44)}let ne=t.position.distanceTo(H.spot)<(H.where==="roof"?9:3.2),ve=H.where==="roof"&&se>14&&G>me&&a()&&q0(t,n);!c&&!H.hop&&(se>H.dur||ne||ve)&&(H.where==="bench"&&S.length?ae():oe());return}if(U==="out"){if(se<H.crouch){$(se);return}let Be=Math.min(1,(se-H.crouch)/H.dur),De=Math.pow(Be,1.3);V(H.from,H.ctrl,H.to,De,W),V(H.from,H.ctrl,H.to,Math.min(1,De+.02),q),q.sub(W),l.position.copy(W),Z(se-H.crouch,Be,q,!1),l.scale.setScalar(Zr*Math.min(1,(1-Be)*6)),Be>=1&&(U="away",l.visible=!1,l.scale.setScalar(Zr),N=G+u(45,110),ue=G+5)}}function ie(re="perch",se=0){if(P=!0,l.visible=!0,l.scale.setScalar(Zr),re==="visit")return Te()?(H.t0=G-se*H.dur,ke(0),!0):(l.visible=!1,U="away",!1);M&&(re==="in"?(te(),H.t0=G-se*H.dur):re==="roof"&&S.length?(ee(S[Math.floor(S.length/2)],T,"roof"),H.dur=1e9):re==="toroof"?(ee(D(0),O()-.5,"bench"),ae(),H.t0=G-se*(H.dur+H.crouch)):(ee(D(0),O()-.5,"bench"),H.dur=1e9),ke(0))}function ge(re){G+=re,ke(0)}return{update:ke,show:ie,step:ge,setPerch:z,setRoof:L,root:l,get state(){return U},get where(){return U==="away"?void 0:H.where||H.kind},get roofSpots(){return S}}}var J1=`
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
`;function $i(e,t){let[n,o]=t.transition,a=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*a*a*(3-2*a))}function _g(e,t,n){let o=n.originalGround,a=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),c=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),s=Math.min(o.N-2,Math.floor(a)),f=Math.min(o.N-2,Math.floor(c)),d=a-s,u=c-f,A=o.h[f*o.N+s],i=o.h[f*o.N+s+1],l=o.h[(f+1)*o.N+s],m=o.h[(f+1)*o.N+s+1];return(A+(i-A)*d)*(1-u)+(l+(m-l)*d)*u}function X1(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[c,s]of Object.entries(n.offsets)){let f=e.getObjectByName(c);if(!f)throw Error("Missing grounded landmark: "+c);let d=new t.Vector3(0,s,0);if(f.parent){let u=f.parent.matrixWorld.clone().invert();d.applyMatrix3(new t.Matrix3().setFromMatrix4(u))}f.position.add(d),c==="WEB_HM_tree_og"&&f.traverse(u=>{if(u.isMesh)for(let A of["_broot","_sroot","_leaf_pivot"]){let i=u.geometry.attributes[A];if(i){for(let l=0;l<i.count;l++)i.setY(l,i.getY(l)+s);i.needsUpdate=!0}}})}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let a=new t.Vector3;o.traverse(c=>{if(!c.isMesh)return;let s=c.material.name==="WEB_island_mat",f=c.matrixWorld.clone().invert(),d=c.geometry.attributes.position;for(let u=0;u<d.count;u++){if(a.fromBufferAttribute(d,u).applyMatrix4(c.matrixWorld),s)a.y=$i(a.y,n);else{let A=_g(a.x,a.z,n);a.y+=$i(A,n)-A}a.applyMatrix4(f),d.setXYZ(u,a.x,a.y,a.z)}d.needsUpdate=!0,s&&c.geometry.computeVertexNormals(),c.geometry.computeBoundingBox(),c.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function $1(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let n=366,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function a(f,d,u,A,i,l){t.beginPath(),t.moveTo(f,d),t.lineTo(u,A),t.lineWidth=i,t.strokeStyle=l,t.stroke()}function c(f,d,u,A,i){let l=Math.hypot(u-f,A-d),m=(o()-.5)*i*.79;t.save(),t.translate(f,d),t.rotate(Math.atan2(A-d,u-f));let h=p=>m*4*p*(1-p),x=47+o()*24;for(let p of[-1,1]){let y=p<0?1.21:.85,B=i*(.84+.26*o()),g=r=>B*Math.pow(Math.sin(Math.PI*r),.69)*(1.19-.46*r);t.beginPath(),t.moveTo(0,0);for(let r=1;r<=20;r++){let v=r/20;t.lineTo(v*l,h(v)+p*g(v)*(r%2?.91+o()*.075:1))}t.quadraticCurveTo(l*.5,m*2,-1,0);let E=t.createLinearGradient(0,0,l,0),b=(r,v,w)=>"rgb("+x*y*r+","+x*y*v+","+x*y*w+")";E.addColorStop(0,b(1.34,1.96,1.05)),E.addColorStop(.56,b(1.9,2.36,1.09)),E.addColorStop(1,b(2.55,2.78,1.23)),t.fillStyle=E,t.fill(),t.save(),t.clip();for(let r=0;r<17;r++){let v=o()*.8,w=p*i*o()*.8;a(v*l,h(v)+w,(v+.25)*l,h(v+.25)+w+p*i*.4,.8+o()*5,r%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let r=1;r<5;r++){let v=r*.15;t.beginPath(),t.moveTo(v*l,h(v)),t.quadraticCurveTo((v+.073)*l,h(v)+p*g(v)*.65,(v+.26)*l,h(v+.26)+p*g(v+.26)),t.lineWidth=.93,t.strokeStyle=p>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(l*.5,m*2,l*.88,h(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let f=0;f<16;f++){t.save(),t.translate(f%4*192,Math.floor(f/4)*192);let d=(o()-.5)*29,u=f%3===0?2:3,A=i=>96+d*Math.sin((186-i)*.018);for(let i=186;i>83;i-=4)a(A(i),i,A(i-4),i-4,2.9,"#826533");for(let i=0;i<u;i++)for(let l of[-1,1]){let m=163-65*i/(u-1)-o()*16;c(A(m),m,96+l*(70+o()*14-10*i),m-18-o()*30-10*i,15+o()*8)}c(A(87),87,67+o()*58,7+o()*9,18+o()*8),t.restore()}let s=new Ci(e);return s.anisotropy=2,s.flipY=!1,s.colorSpace=mo,s.userData.bled=!0,s}var Z1=`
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
`;var{sin:Ja,cos:Xa,PI:V0,abs:eu,max:zs,sqrt:tu}=Math,Lg=2*V0,K0=(e,t=.04)=>.5*(e+tu(e*e+t));function Zi({lobes:e,deep:t,lean:n=0,off:o,big:a}){let c=a?[0,1,2,3].map(s=>{let f=e[0]+s*1.62+.5*Ja(e[1]+s*2),d=s?.16+.34*eu(Ja(e[2]+s*1.7)):.93,u=tu(1-d*d);return[u*Xa(f),d,u*Ja(f),(s?.84:.93)+.08*Ja(e[1]*3+s*2.3)]}):[];return(s,f)=>{let d=Xa(f),u=Ja(f),A=a?.86:.92,i=zs(0,d)**A,l=1+t[0]*.7*Xa(2*s+e[0])+.5*t[1]*Xa(3*s+e[1]+u)+(a?t[2]*.5*Xa(5*s+e[2]+2*u):0),m=i*Xa(s)*l+o[0]*.6*zs(0,u)*(1-zs(0,u)**3),h=Math.sign(u)*eu(u)**A,x=i*Ja(s)*l+o[1]*.6*zs(0,u)*(1-zs(0,u)**3);for(let[p,y,B,g]of c){let E=K0(m*p+h*y+x*B-g)*.8;m-=p*E,h-=y*E,x-=B*E}return[m,h*(1+n*m*.55),x]}}function ec(e,t,n,o,a,c,s=1){let f=(A,i,l)=>a(...e(A,i),l);for(let A=0;A<n;A++)for(let i=0;i<t;i++)f((i+A%2*.5)/t*Lg,-.34+(V0/2+.34)*(A/n)**s,A);f(0,V0/2,n);for(let A=0;A+1<n;A++)for(let i=0;i<t;i++){let l=(i+1)%t,m=o+A*t;A%2?c.push(m+i,m+t+i,m+t+l,m+i,m+t+l,m+l):c.push(m+i,m+t+i,m+l,m+l,m+t+i,m+t+l)}let d=o+(n-1)*t,u=o+n*t;for(let A=0;A<t;A++)c.push(d+A,u,d+(A+1)%t)}var $a=`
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
`;var Fg=(e,t,n)=>Math.max(t,Math.min(n,e)),tc=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function ou(e,t,n,o,[a,c,s],f,d,u){let A=Math.max(a,s),i=A>.23?26:A>.1?16:8,l=A>.23?9:A>.1?6:4,m=[];for(let p=0;p<6;p++){let y=It*(p+.7*tc(d,p))/5,B=p===5?.95:.08+.5*tc(d,p+11),g=Math.sqrt(1-B*B);m.push([xe(g*Math.cos(y),B,g*Math.sin(y)),p===5?.76+.1*tc(d,31):.74+.16*tc(d,p+23)+.36*(B-.08)])}let h=xe(0,0,0);return{start:e.grid(l,i,(p,y)=>{let B=-p*It,g=-.52+y*(Math.PI/2+.52);h.set(Math.cos(g)*Math.cos(B),Math.sin(g),Math.cos(g)*Math.sin(B)),h.multiplyScalar(1+.045*Math.sin(2*B+d)+.03*Math.sin(3*B+2.3*d));for(let[b,r]of m)h.addScaledVector(b,-.86*K0(h.dot(b)-r,.024));let E=xe(t+h.x*a,n+h.y*c,o+h.z*s);e.point(E,f,.58+.42*Fg(u(E)/(.05+.24*A),0,1))}),cols:i,rows:l}}function nu(e,t){let n=e.attributes.normal,o=xe(0,0,0),a=xe(0,0,0),c=s=>{o.set(0,0,0);for(let f of s)o.add(a.fromBufferAttribute(n,f));o.normalize();for(let f of s)n.setXYZ(f,o.x,o.y,o.z)};for(let{start:s,cols:f,rows:d}of t){for(let u=0;u<d;u++)c([s+u*(f+1),s+u*(f+1)+f]);c(Array.from({length:f+1},(u,A)=>s+d*(f+1)+A))}}var ru=In+`varying float vStone; uniform float bankTime;
`+$a,au=e=>`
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
  }`,su=`
  if(vStone>.5){
    vec3 sn=normalize(vSceneNormal);
    float sun=sceneFacing(sn,sceneKey)*sceneVisibility;

    outgoingLight*=mix(vec3(.70,.76,.90),vec3(1.26,1.15,.98),smoothstep(.06,.72,.74*sun+.34*max(sn.y,0.)));
  }`;function iu(e,t,n,o,a){let c=Or(),s=[],f=661,d=()=>(f=f*16807%2147483647)/2147483647,u=(p,y)=>t(e.x+p,e.z+y);function A(p,y,B){let g=u(p,y)-B*.18,E=[11377027,8685185,7240060,12431511,7895157,9668989],b=B*(.8+.6*d()),r=E[Math.floor(d()*6)];s.push(ou(c,p,g,y,[B*1.15,B*.76,b],r,s.length,v=>v.y-u(v.x,v.z)))}for(let p of[-1,1]){for(let y=0;y<72;y++){let B=p*(.54+d()**.65*4.3),g=1.55+d()*2.2-.07*B*B,E=(.045+d()**3*.42)*Math.min(1,Math.abs(B)*.68),b=u(g,B)-n;y%3===0&&b<.05&&b>-.22&&A(g,B,E)}f=p<0?1887925979:1140348009}for(let p=0;p<48;p++){let y=-1.5+d()*3.6,B=(d()-.5)*1.6,g=.024+d()*.052;(y>-.45||B>.06)&&y>1.6&&u(y,B)-n<.05&&A(y,B,g)}let i=c.finish("East bank");nu(i.geometry,s),i.position.set(e.x,0,e.z);let l=i.material;o(l);let m=l.onBeforeCompile,h=l.customProgramCacheKey.bind(l),x=new Float32Array(i.geometry.attributes.position.count);return s.forEach(({start:p,cols:y,rows:B},g)=>x.fill(-1-g/256,p,p+(B+1)*(y+1))),i.geometry.setAttribute("laid",new Ue(x,1)),l.onBeforeCompile=(p,y)=>{m.call(l,p,y),p.uniforms.bankTime=a,p.uniforms.uGardenBrush=Ao(),p.fragmentShader=p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
      ${au(n)}`),p.fragmentShader=ru+p.fragmentShader,p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`
      ${su}
      float haze=smoothstep(32.,78.,distance(cameraPosition,vSceneWorld));
      outgoingLight=mix(outgoingLight,min(outgoingLight,vStone>.5?vec3(.150,.134,.130):vec3(.32,.33,.19)),haze);
      #include <opaque_fragment>`),p.vertexShader=`attribute float laid; varying float vStone;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vStone=max(0.,-laid);
      `)},l.customProgramCacheKey=()=>h()+"-stones",i}var Hg=`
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
`,jo={f:-1.21,r:-.865,halfF:.568,halfR:.824};function cu(e,t,n,o){let a=Or({lod:!0}),{sin:c,cos:s,hypot:f}=Math,d=(D,_)=>t(e.x+D,e.z+_),u=[-1.435,-.37],A=[-.94,-.3],i=(D,_)=>d(D,_)+.024+.004*c(25*D+10*_)+.005*c(16*_-9*D)+.003*s(39*_+D);function l(D,_){let G=jo.f+jo.halfF*(2*_-1)+.03*(2*D-1)+.014*c(D*13+_*4),U=jo.r+jo.halfR*(2*D-1)-.03*(2*_-1)+.012*c(17*_+D*3);return xe(G,i(G,U),U)}let m=[];a.grid(24,36,(D,_)=>{let G=l(D,_),U=G.x,H=G.z,N=(W,q,V)=>Math.max(0,Math.min(1,(V-f(U-W,H-q))/(.39*V))),P=.48*N(...u,.29)+.54*N(...A,.117)+.47*N(n.kit.f,n.kit.r-.095,.37)+.6*N(-1.405,-.89,.187);a.point(G,16048049,(1-P)*(.91+.07*c(24*U+H*12)+.04*c(22*H-5*U))),m.push(D,_)});for(let D of[0,1])for(let _=0;_<49;_++){let G=l((_+.5)/49,D),U=(2*D-1)*(.043+.013*c(_*17));a.grid(2,1,(H,N)=>{let P=G.x+N*U,W=G.z+(H-.5)*.017+.01*c(_)*N;a.point(xe(P,i(P,W)-.012*N,W),_%3?14796439:12878945,1-.23*N)})}function h(D,_){let G=-.103+.62*D+.017*c(_*5.2+D*3),U=(_-.5)*4.14+.053*s(D*12),H=Math.max(0,Math.abs(U)-1.57),N=.008*c(25*D+_*4)+.004*s(53*D-_*9),P=.253+.117*G*G+N,W=.272+.148*G*G+N,q=c(Math.max(-1.57,Math.min(1.57,U)))*(P+.034*H),V=n.log.axisY+W*s(U)+G*Math.tan(n.log.pitch);return xe(q,V,G)}let x=[],p=a.grid(36,32,(D,_,G,U)=>{let H=Math.min(U,36-U),N=Math.min(G,32-G),P=H===2||N===2?16771253:H===4?14722638:N<2||H<2?3761253:5344144;a.point(h(D,_),P,.81+.18*s((_-.5)*4.14)+.096*c(D*25+4*_)+.048*s(D*76))});for(let D=0;D<=36;D++)for(let _=0;_<=32;_++)x[p+D*33+_]=[_/32-3,D/36];for(let D of[0,1])for(let _=0;_<30;_++){let G=h((_+.5)/30,D);a.grid(2,1,(U,H)=>{a.point(G.clone().add(xe(.008*H*s(_),-H*(.041+.01*c(_*5)),.012*(U-.5)+.008*c(_)*H)),_%3?15125917:8432293,.88-.2*H)})}let[y,B]=u,g=i(y,B),E=(d(y+.18,B)-d(y-.18,B))/.36,b=(d(y,B+.18)-d(y,B-.18))/.36;function r(D,_,G){let U=_*s(D),H=_*1.065*c(D);return xe(y+U,g+G+U*E+H*b,B+H)}a.grid(16,40,(D,_,G,U)=>{let H=It*D,N=.233*_*(1+.029*c(3*H)+.016*s(5*H)),P=.016+_*_*(.023+.019*c(2*H+.6)+.017*c(H*3));a.point(r(H,N,P),U===16?13080658:15779444,(U%2?.84:1)*(.88+.08*c(11*H)+.13*_)),x[a.mark().vertex-1]=[.233*_-9,1.2*D]});let v=[[.119,.019],[.12,.032],[.116,.064],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],w=0;a.grid(v.length-1,36,(D,_,G,U)=>{let[H,N]=v[U],P=-It*D;!G&&U&&(w+=f(H-v[U-1][0],N-v[U-1][1]));let W=a.point(r(P,H*(1+.027*c(3*P)),N+.003*s(2*P)),U===1||U===2?9913399:15251816,.89+.085*c(P*19)+.08*s(P*5)+.1*_);U>2&&(x[W]=[w-8.7,1.2*D])});for(let D of[-1,1])a.grid(7,2,(_,G)=>{let U=2.53+D*G*.42;a.point(r(U,.115+.021*(_-.5)+.062*G,.061-.017*G+.009*c(5*G)),11227201,.9+.17*c(G*4))});let[I,C]=A,Q=i(I,C)-.003,k=[[.046,0],[.054,.009],[.06,.108],[.062,.111],[.061,.116],[.056,.116],[.055,.094],[.052,.091],[0,.091]];a.grid(k.length-1,24,(D,_,G,U)=>{let[H,N]=k[U],P=-It*D;a.point(xe(I+H*s(P),Q+N,C+H*c(P)),U>=7?9783584:U>=3&&U<=5?3431268:16773072,U<7?.94+.13*s(P)+.06*c(P):.72+.3*s(P))}),a.grid(12,7,(D,_)=>{let G=_*3.6-.24,U=D*It,H=.037+.009*s(U);a.point(xe(I+.009*c(U),Q+.057+H*s(G),C+.054+H*c(G)),16771013,.86+.16*s(U))}),Ng(a,n),Pg(a,n.kit,i,x);let R=-1.405,M=-.89;Gg(a,R,i(R,M)-.003,M);let S=a.finish("Tea on the fishing bank");S.position.set(e.x,0,e.z),S.castShadow=!0;let T=new Float32Array(S.geometry.attributes.position.count*2).fill(-1);T.set(m),x.forEach((D,_)=>T.set(D,2*_)),S.geometry.setAttribute("blanket",new Ue(T,2));let z=S.material;o(z);let L=z.onBeforeCompile,F=z.customProgramCacheKey.bind(z);return z.onBeforeCompile=(D,_)=>{L.call(z,D,_),D.uniforms.uTimber=Io(),D.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket;
`+D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket;`),D.fragmentShader=`varying vec2 vBlanket;
`+Yo+Hg+D.fragmentShader.replace("#include <color_fragment>",`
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
      }`)},z.customProgramCacheKey=()=>F()+"-blanket",S}function Ng(e,{net:t,log:n}){let{sin:o,cos:a}=Math,c=xe(a(t.up),o(t.up),0),s=xe(0,o(n.pitch),a(n.pitch));s.addScaledVector(c,-s.dot(c)).normalize();let f=c.clone().cross(s),d=xe(t.butt.f,t.butt.y,t.butt.r),u=l=>d.clone().addScaledVector(c,l);e.tube(d,u(t.handle+.045),.017,.012,9791547),e.tube(d,u(.23),.021,.02,6636586);for(let l of[.01,.215,.87,.925,.952])e.tube(u(l),u(l+.012),.022,.022,14265703);let A=t.hoop*.5,i=u(t.handle+A);e.grid(48,8,(l,m,h,x)=>{let p=It*m,y=It*l,B=A+.014*a(y),g=i.clone().addScaledVector(c,B*a(p)).addScaledVector(s,B*o(p)).addScaledVector(f,.014*o(y));e.point(g,x%4===0?15057795:10843200,.87+.21*o(y)+.08*a(3*y))});for(let l of[-1,1])for(let m=0;m<14;m++){let h=(m-6.5)/7,x=Math.sqrt(1-h*h);e.grid(16,1,(p,y)=>{let B=(2*y-1)*x,g=h+(p-.5)*.014,E=.218*(1-B*B-h*h),b=i.clone().addScaledVector(c,A*.7071*(B+g)).addScaledVector(s,A*.7071*(B-g)*l);b.y-=E,e.point(b,l===1?12098153:8874570,.94-.9*E)})}}function Pg(e,t,n,o){let{sin:a,cos:c}=Math,s=t.yaw+.27,f=t.f+.012,d=t.r-.095,u=n(f,d),A=(p,y,B)=>{let g=p*c(s)-B*a(s),E=p*a(s)+B*c(s);return xe(f+g,u+y+g*Math.tan(t.tiltF)+E*Math.tan(t.tiltR),d+E)},i=0;function l(p,y,B,g,E,b,r,v=0){let w=[],I=[g,E,b],C=I.indexOf(Math.max(g,E,b)),Q=r!==m&&++i;for(let k of[-.5,.5])for(let R of[-.5,.5])for(let M of[-.5,.5])w.push(A(p+k*g*c(v)-R*E*a(v),y+R*E*c(v)+k*g*a(v),B+M*b));for(let[k,R,M,S,T]of[[0,1,2,3,.82],[4,6,5,7,1],[0,2,4,6,.86],[1,5,3,7,1.05],[2,3,6,7,1.19],[0,4,1,5,.64]])e.face(...[k,R,M,S].map(z=>{let L=e.point(w[z],r,T),F=[z&4?.5:-.5,z&2?.5:-.5,z&1?.5:-.5].map((D,_)=>D*I[_]);return Q&&(o[L]=[F[C]-20-i*.37%5,F[0]+F[1]+F[2]-F[C]+i*.119]),L}))}let m=13542229,h=9852985,x=14064221;l(0,.078,0,.302,.16,.51,7357482),l(0,.164,0,.296,.013,.494,5321250);for(let p of[-1,1]){for(let y=0;y<3;y++)l(.15*p,.038+y*.07,0,.022,.068,.52,[9918519,11627583,11100219][y]);l(.15*p,.217,0,.025,.012,.524,x),l(0,.114,.255*p,.3,.212,.023,h),l(0,.217,.255*p,.3,.014,.025,x),l(.191,.362,p*.249,.041,.298,.028,x,-.23),l(-.163,.105,p*.218,.008,.193,.027,5850170);for(let y of[.038,.165])e.tube(A(-.166,y,p*.218),A(-.172,y,p*.218),.006,.006,m,6);l(.145,.22,.175*p,.038,.025,.056,m)}l(.202,.362,0,.024,.3,.518,h,-.23),l(.221,.508,0,.052,.02,.52,x,-.23),l(-.17,.169,0,.018,.061,.052,m),l(-.182,.173,0,.012,.023,.031,7755321),l(-.012,.2,.018,.276,.058,.013,x);for(let[p,y,B]of[[-.05,-.15,6585974],[.064,-.077,11765842]])for(let[g,E,b,r]of[[.171,.012,.059,x],[.183,.068,.048,B],[.251,.01,.059,x],[.261,.002,.013,5714463]])e.tube(A(p,g,y),A(p,g+E,y),b,b,r,12);for(let p=0;p<3;p++){let y=p*.075-.075;e.tube(A(y,.199,.056),A(y,.199,.216),.006,.006,x,5),e.tube(A(y,.199,.081),A(y,.199,.135),.009,.031,16178867),e.tube(A(y,.199,.135),A(y,.199,.173),.031,.008,p===1?14719551:12273200)}}function Gg(e,t,n,o){let{sin:a,cos:c}=Math,s=15785138,f=3693920,d=7619623,u=[[.09,0,f],[.117,.01,f],[.132,.036,s],[.139,.107,s],[.125,.172,s],[.096,.197,s],[.102,.201,f],[.101,.21,f],[.09,.216,s],[.062,.23,s],[0,.235,s]];e.grid(u.length-1,28,(A,i,l,m)=>{let[h,x,p]=u[m],y=-A*It;e.point(xe(t+h*c(y),n+x,o+h*a(y)),p,.91+.16*c(y)+.07*a(2*y))}),e.tube(xe(t,n+.228,o),xe(t,n+.256,o),.015,.019,d),e.blob(t,n+.261,o,.035,.015,.035,d),e.grid(12,12,(A,i)=>{let l=A*It,m=.052-.032*i+.006*i**12;e.point(xe(t-.091-.144*i+.69*m*a(l),n+.073+.13*i-.021*a(It*i)+.73*m*a(l),o+m*c(l)),i>.95?f:s,.92+.14*a(l))}),e.tube(xe(t-.235,n+.203,o),xe(t-.237,n+.205,o),.019,.019,3944484),e.grid(28,8,(A,i)=>{let l=Math.PI*i,m=It*A,h=i>.33&&i<.67,x=h?.017:.006;e.point(xe(t+c(m)*x,n+.15+(.209+x*a(m))*a(l),o+(.132+x*a(m))*c(l)),h?d:f,.91+.22*a(m))})}var uo={log:{len:1.44,r:.24,axisUp:.27,sink:.05},creel:{w:.5,d:.47},kit:{w:.62,d:.8},net:{hoop:.52,handle:.95,handleR:.014,rests:.62},rod:{len:2.6,butt:.12,rest:.62,hang:.32}},an={creel:{f:-.05,r:-(uo.log.len/2+.4),yaw:.5},kit:{f:-1.05,r:-1.05,yaw:-.55}},Y0=(e,t,n)=>Math.max(t,Math.min(n,e));function lu(e,t,n,o,a,c,s=.09){let f=Math.cos(o),d=Math.sin(o),u=[];for(let[x,p]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let y=x*c/2,B=p*a/2;u.push({lf:y,lr:B,g:e(t+y*f-B*d,n+y*d+B*f)})}let A=(u[1].g+u[2].g-(u[0].g+u[3].g))/(2*c),i=(u[2].g+u[3].g-(u[0].g+u[1].g))/(2*a),l=Y0(Math.atan(A),-s,s),m=Y0(Math.atan(i),-s,s),h=-1/0;for(let x of u)h=Math.max(h,x.g-(x.lf*Math.tan(l)+x.lr*Math.tan(m)));return{f:t,r:n,y:h,yaw:o,tiltF:l,tiltR:m}}function fu(e,t=.02){let n=uo.log,o={},a=(i,l)=>{let m=-1/0;for(let h=0;h<=8;h++){let x=i+(l-i)*h/8;m=Math.max(m,e(0,x))}return m},c=a(-n.len/2,0),s=a(0,n.len/2),f=c+n.axisUp-n.sink,d=s+n.axisUp-n.sink,u=Math.atan2(d-f,n.len/2),A=(f+d)/2;o.log={f:0,r:0,y:A-n.axisUp,pitch:u,axisY:A},o.seat={f:0,r:0,y:A+n.r},o.creel=lu(e,an.creel.f,an.creel.r,an.creel.yaw,uo.creel.w,uo.creel.d),o.kit=lu(e,an.kit.f,an.kit.r,an.kit.yaw,uo.kit.w,uo.kit.d);{let i=uo.net,l=-(n.len/2-i.hoop/2+.13),m=n.r+i.handleR,h=i.rests,x=Math.hypot(h,m),p=h,y=e(-p,l),B=A-y;for(let r=0;r<6;r++)p=Math.sqrt(Math.max(.01,x*x-B*B)),y=e(-p,l),B=A-y;let g=Math.atan2(B,p),E=Math.asin(Y0(m/x,-1,1)),b=g+E;o.net={butt:{f:-p,r:l,y},up:b,toward:1,hoop:i.hoop,handle:i.handle,reach:h,contact:{f:-p+h*Math.cos(b),y:y+h*Math.sin(b)}}}{let i=uo.rod,l=.62,m={f:.35,r:l},h={f:1.4,r:l+.28},x=e(m.f,m.r),p=e(h.f,h.r),y={f:m.f-.05,r:m.r-.01,y:x+i.butt},B={f:h.f,r:h.r,y:p+i.rest},g=Math.hypot(B.f-y.f,B.r-y.r),E=B.y-y.y,b=Math.atan2(E,g),r=Math.atan2(B.r-y.r,B.f-y.f),v=Math.hypot(g,E)/i.len,w=C=>{let Q=C*i.len,k=Math.max(0,C-v),R=.06*k*k/(1-v)**2;return{f:y.f+Math.cos(b)*Math.cos(r)*Q,r:y.r+Math.cos(b)*Math.sin(r)*Q,y:y.y+Math.sin(b)*Q-R}};o.rod={butt:y,pitch:b,az:r,atRest:v,len:i.len,at:w,tip:w(1)},o.rests=[m,h].map((C,Q)=>{let k=Math.hypot(C.f-y.f,C.r-y.r)/Math.cos(b)/i.len,R=w(k),M=Q?p:x;return{f:R.f,r:R.r,g:M,u:k,h:R.y-M-(Q?.0105:.0155)}});let I=o.rod.tip;o.float={f:I.f,r:I.r,y:I.y-i.hang},o.line={pts:[I,{f:I.f,r:I.r,y:o.float.y+.14}]}}return o}var{sin:Bt,cos:co,PI:So,min:Ls,max:ta,abs:Fs}=Math,Jo=So*2,kn=(e,t,n)=>new J(e,t,n),_s=(e,t,n)=>e+(t-e)*n,ea=(e,t,n)=>{let o=Ls(1,ta(0,(n-e)/(t-e)));return o*o*(3-2*o)},Au=0,uu=1,oc=3,j0=4,Ug=5,du=6,J0=7,Cr=uo.log.len/2,Wg=uo.log.r,Og=e=>-Cr+.03+.014*Bt(2*e+.6)+.008*Bt(5*e+2),qg=e=>Cr-.026+.01*Bt(4*e)+.006*Bt(9*e+1);function hu(e,t){let n=ta(0,co(t)),o=ta(0,-co(t)),a=ta(0,e),c=ea(2.35,2.05,Fs(t))*ea(-.2,-.12,e)*ea(.62,.56,e),s=1-.75*c,f=ta(ea(-.012,.012,Og(t)-e),ea(-.012,.012,e-qg(t)));return Wg+.01*a+.08*a*a+.014*n*ea(-.45,-.1,e)+.024*o*o-.01*f-.009*c*ea(.35,.9,Fs(t))+s*(.005*Bt(3*t+1.3+e*2.1)+.003*Bt(5*t-e*3.4)+(1-f)*.005*Bt(t*23+2.2*Bt(e*7+t*2))*(.4+.6*Bt(e*11+t*5)**2))}var X0={r:.24,rim:.375,lid:.05,stakes:28,rows:29},Ir=e=>{let t=e/X0.rim;return _s(.176,.214,t)+.064*Bt(So*Ls(1,t**.8))**.9-.006};function Vg(e){let t=Qi(),n=e.log.pitch,o=kn(0,Bt(n),co(n)),a=kn(0,co(n),-Bt(n)),c=kn(0,e.log.axisY,0),s=(g,E,b)=>{let r=c.clone().addScaledVector(o,g).addScaledVector(a,b*co(E));return r.x+=b*Bt(E),[r.x,r.y,r.z]},f=e.creel,d=kn(co(f.yaw),Math.tan(f.tiltF),Bt(f.yaw)).normalize(),u=kn(-Bt(f.yaw),Math.tan(f.tiltR),co(f.yaw)).normalize(),A=u.clone().cross(d).normalize(),i=d.clone().cross(A).normalize(),l=i.clone().cross(A),m=(g,E,b)=>{let r=kn(f.f,f.y,f.r).addScaledVector(i,E*co(g)).addScaledVector(A,b).addScaledVector(l,E*Bt(g));return[r.x,r.y,r.z]},h=Math.atan2(-l.x*.85-l.z*-.3,-i.x*.85-i.z*-.3),x=g=>{let E=(Q,k,R)=>{let M=t.count;return t.net(Q,k,R),M};t.id=0,E(g?40:8,g?68:16,(Q,k)=>{let R=_s(-Cr,Cr,k),M=Q*Jo-So;t.put(s(R,M,hu(R,M)),R,M,Au)});for(let Q of[-1,1])t.id=Q<0?0:1,t.net(g?3:1,g?48:16,(k,R)=>{let M=k*Jo*-Q-So,S=hu(Q*Cr,M)*R;t.put(s(Q*(Cr+.0012*(1-R)*Bt(M*3)),M,S),S*Bt(M),S*co(M),uu)});{let Q=[-.34,2.36,.19],k=kn(...s(-.42,2.36,.6)).sub(kn(...s(...Q))).normalize(),R=s(...Q),M=g?16:6;t.id=2,t.turned(R,[k.x,k.y,k.z],[[0,.06],[.045,.05],[.07,.041],[.11,.037],[.15,.036]],Au,M,S=>1+.05*Bt(3*S+1)),t.id=3,t.turned(R,[k.x,k.y,k.z],[[.15,.036],[.1515,.018],[.151,2e-4]],uu+.5,M)}let{rim:v,stakes:w,rows:I}=X0;t.id=0,t.net(g?6:3,g?28:12,(Q,k)=>{let R=_s(.004,v,k);t.put(m(-Q*Jo,Ir(R)-.0085,R),Q,k,g?Ug:oc+.5)});let C=Q=>v+.01+X0.lid*(1-(Q/.222)**2);if(!g)t.net(3,12,(Q,k)=>{let R=.226*(1-k);t.put(m(-Q*Jo,R,C(R)),Q,k,oc+.5)});else{let Q=(v-.016)/I,k=2,R=2,M=(z,L,F,D,_,G)=>{t.id=z,t.net(k,D,(U,H)=>{let N=U*Jo,P=co(So*(w*U+z)),W=(H-.5)*So,[q,V,O,Y]=F,te=G*P;t.put(m(-N,q(V)+(O?te+.0052*co(W):_*Bt(W)*.5),V+(O?Bt(W)*_*.56:0)+(O?0:te+.005*co(W))),U*q(V)*Jo,H,oc+.49*(.5+.5*P))})};for(let z=0;z<I;z++)M(z,0,[Ir,.01+Q*(z+.5),1,0],w*R,Q,.0042);for(let z=0;z<w;z++){let L=-z/w*Jo;t.id=z,t.cord(Array.from({length:6},(F,D)=>{let _=.004+(v-.004)*D/5;return m(L,Ir(_),_)}),.004,j0,4)}for(let[z,L,F,D]of[[Ir(v)-.001,v+.001,.0068,15],[.224,v+.014,.0056,14]])for(let _=0;_<3;_++)t.id=40+_,t.cord(Array.from({length:73},(G,U)=>{let H=U/72*Jo,N=H*D+_*Jo/3;return m(-H,z+F*.72*co(N),L+F*.72*Bt(N))}),F*.78,j0,3);for(let z=0;z<12;z++){let L=.216-z*.0172;t.id=60+z,t.net(2,w*R,(F,D)=>{let _=F*Jo,G=co(So*(w*F+z)),U=(D-.5)*So,H=ta(.002,L+Bt(U)*.0098);t.put(m(-_,H,C(L)+.0034*G*Ls(1,L/.06)+.0046*co(U)+(L-H)*.3),F*L*Jo,D,oc+.49*(.5+.5*G))})}for(let z=0;z<2;z++)t.id=80+z,t.cord(Array.from({length:33},(L,F)=>{let D=F/32,_=.01+.056*Bt(So*D)**.62,G=(D-.5)*.17,U=D*26+z*So,H=h+So/2,N=.0052*co(U),P=C(Fs(G))-.008+_+.0052*Bt(U);return m(H+Math.atan2(N,G),Math.hypot(G,N),P)}),.0052,j0,5);let S=(z,L,F,D)=>{t.id=D;let _=z.length-1,G=0,U=z.map(H=>kn(...H));t.net(_,5,(H,N,P,W)=>{let q=U[Ls(_,W+1)].clone().sub(U[ta(0,W-1)]).normalize(),V=kn(f.f,f.y+.2,f.r),O=U[W].clone().sub(V);O.addScaledVector(q,-O.dot(q)).normalize();let Y=q.clone().cross(O);!P&&W&&(G+=U[W].distanceTo(U[W-1]));let[te,ee]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][P],ae=U[W].clone().addScaledVector(Y,te*L).addScaledVector(O,ee);t.put([ae.x,ae.y,ae.z],G,te,F)})},T=[];for(let z=0;z<=26;z++){let L=_s(-.222,.222,z/26);T.push(m(L<0?h+So:h,Fs(L),C(Fs(L))+.0105))}for(let z of[-.017,0,.02,.045,.073,.099,.121]){let L=v-z;T.push(m(h,Ir(Ls(L,v))+(z<.005?.015:.0118)+(z>.11?.003:0),L))}S(T,.0135,du,0);{let z=v-.063,L=Ir(z)+.015,F=.0205/L,D=[[-F,-.0125],[F,-.0125],[F,.0125],[-F,.0125],[-F,-.0125]];t.id=0,t.cord(D.map(([_,G])=>m(h+_,L,z+G)),.0021,J0,6),t.cord([[-F*.1,.0125],[0,0],[F*.05,-.014]].map(([_,G])=>m(h+_,L+.0022,z+G)),.0014,J0,5)}S(Array.from({length:41},(z,L)=>{let F=L/40,D=h+_s(-1.62,1.5,F),_=v-.017-.225*Bt(So*F)**.75-.018*F;return m(D,Ir(_)+.011+.006*Bt(So*F),_)}),.0125,du,1);for(let[z,L]of[[h-1.62,v-.017],[h+1.5,v-.035]])t.id=1,t.cord(Array.from({length:17},(F,D)=>{let _=D/16*Jo;return m(z+co(_)*.0165/.22,Ir(L)+.0125,L+Bt(_)*.0165)}),.0023,J0,6)}};x(!0);let p=t.index.length;x(!1);let y=t.mesh("","",null,"","").geometry,B=y.index.array;return{geometry:y,near:new Ue(B.slice(0,p),1),far:new Ue(B.slice(p),1)}}function mu(e,t,n){let{geometry:o,near:a,far:c}=Vg(t),s=new it({side:lt,fog:!0});o.setIndex(a),s.name="log-and-creel",n(s);let f=s.onBeforeCompile,d=s.customProgramCacheKey.bind(s);s.onBeforeCompile=(A,i)=>{f.call(s,A,i),A.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCamp = vec4(made, own); vCampAt = position; vCampN = normal;`),A.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+Kg+A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},s.customProgramCacheKey=()=>d()+"|log-and-creel";let u=new Ie(o,s);return u.name="The log and the creel",u.position.set(e.x,0,e.z),u.castShadow=!0,u.receiveShadow=!1,u.userData.lod={near:a,far:c,on:"near"},u}var Kg=`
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
    float to = -${(Cr-.03).toFixed(3)} + .014 * sin(2. * a + .6) + .008 * sin(5. * a + 2.), from_ = ${(Cr-.026).toFixed(3)} + .010 * sin(4. * a) + .006 * sin(9. * a + 1.), edge = max(to - x, x - from_) + ragged * .35; if (stub > .5) edge = -.2;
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
`;var St={x:42.45,z:-12.6},Tn={x0:St.x-4.5,x1:St.x+9.5,z0:St.z-12,z1:St.z+12},pu=uo.log.len/2,sn={f:.42,r:.32,w:.28},$0={f:2.6,r:.15,w:.45},Hs=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,Yg=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${St.x.toFixed(3)}, ${St.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-pu).toFixed(3)}), vec2(0.0, ${pu.toFixed(3)})) - ${(uo.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${Hs(an.creel)}), dKit = length(q - ${Hs(an.kit)});
  float dPath = stationSeg(q, vec2(${sn.f}, 0.0), vec2(${$0.f}, ${$0.r})) - ${$0.w};
  vec2 rug = abs(q - ${Hs(jo)}) - vec2(${jo.halfF}, ${jo.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${sn.f}, ${-sn.r}), vec2(${sn.f}, ${sn.r})) - ${sn.w},
              min(dRug,min(dCreel - ${(uo.creel.w/2+.02).toFixed(3)}, dKit - ${(uo.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,Z0=(e,t,n,o,a,c)=>{let s=a-n,f=c-o,d=Math.max(0,Math.min(1,((e-n)*s+(t-o)*f)/(s*s+f*f)));return Math.hypot(e-n-s*d,t-o-f*d)};function jg(e,t){let n=Z0(e,t,sn.f,-sn.r,sn.f,sn.r)-sn.w,o=Z0(e,t,-.21,.55,2.3,-.09)-.18,a=Z0(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,a)+.08)/.5)))}var Jg="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",gu="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",vu="// STATION_ROOT_SCALE";function xu({scene:e,light:t,water:n=.02,time:o={value:0}}){let a=(E,b,r)=>new J(St.x+E,b,St.z+r),c=[],f=Math.ceil((Tn.x1-Tn.x0)/.5),d=Math.ceil((Tn.z1-Tn.z0)/.5),u=Array.from({length:f*d},()=>[]),A=(E,b)=>[Math.floor((E-Tn.x0)/.5),Math.floor((b-Tn.z0)/.5)];function i(E){let b=E.geometry.attributes.position,r=E.geometry.index;if(!b)return;E.updateWorldMatrix(!0,!1);let v=[new J,new J,new J],w=r?r.count:b.count;for(let I=0;I<w;I+=3){for(let F=0;F<3;F++)v[F].fromBufferAttribute(b,r?r.getX(I+F):I+F).applyMatrix4(E.matrixWorld);let C=Math.min(v[0].x,v[1].x,v[2].x),Q=Math.max(v[0].x,v[1].x,v[2].x),k=Math.min(v[0].z,v[1].z,v[2].z),R=Math.max(v[0].z,v[1].z,v[2].z);if(Q<Tn.x0||C>Tn.x1||R<Tn.z0||k>Tn.z1)continue;let M=c.length;c.push(v.map(F=>[F.x,F.y,F.z]));let[S,T]=A(C,k),[z,L]=A(Q,R);for(let F=Math.max(0,S);F<=Math.min(f-1,z);F++)for(let D=Math.max(0,T);D<=Math.min(d-1,L);D++)u[D*f+F].push(M)}}function l(E,b,r=!1){let[v,w]=A(E,b);if(v<0||w<0||v>=f||w>=d)return r?n:null;let I=-1/0,C=1/0,Q=n;for(let k of u[w*f+v]){let[R,M,S]=c[k],T=(M[2]-S[2])*(R[0]-S[0])+(S[0]-M[0])*(R[2]-S[2]);if(Math.abs(T)>1e-12){let z=((M[2]-S[2])*(E-S[0])+(S[0]-M[0])*(b-S[2]))/T,L=((S[2]-R[2])*(E-S[0])+(R[0]-S[0])*(b-S[2]))/T,F=1-z-L;z>=-1e-6&&L>=-1e-6&&F>=-1e-6&&(I=Math.max(I,z*R[1]+L*M[1]+F*S[1]))}if(r)for(let z of c[k]){let L=(z[0]-E)**2+(z[2]-b)**2;L<C&&(C=L,Q=z[1])}}return I>-1/0?I:r?Q:null}let m=(E,b)=>l(E,b,!0),h=(E,b=16777215)=>{let r=new it({map:E,color:b,side:lt,fog:!0});return t(r),r},x=(E,b)=>{let r=[],v=[],w=[],I=[],C=new J,Q=new vr;for(let S of b)S.updateMatrixWorld(!0),S.traverse(T=>{if(!T.isMesh)return;let{position:z,normal:L}=T.geometry.attributes,F=r.length/3,D=T.material.color;Q.getNormalMatrix(T.matrixWorld);for(let _=0;_<z.count;_++)r.push(...C.fromBufferAttribute(z,_).applyMatrix4(T.matrixWorld)),v.push(...C.fromBufferAttribute(L,_).applyMatrix3(Q).normalize()),w.push(D.r,D.g,D.b);for(let _ of T.geometry.index.array)I.push(F+_);T.geometry.dispose()});let k=new at;k.setIndex(I),k.setAttribute("position",new ze(r,3)),k.setAttribute("normal",new ze(v,3)),k.setAttribute("color",new ze(w,3));let R=h(null);R.vertexColors=!0;let M=new Ie(k,R);return M.name=E,M},p=new Wt;p.name="fishing_station";async function y(){if(!c.length)return console.warn("station: no turf sampled round the seat"),null;let E=fu((F,D)=>m(St.x+F,St.z+D),n);p.add(g.seat=mu(St,E,t));let b=CA({material:F=>new it({...F,fog:!0}),light:t});b.draw((F,D)=>{let _=E.rod.at(F);return D.set(St.x+_.f,_.y,St.z+_.r)});let r=new Wt,v=new it({color:7230779}),w=E.rod.az,I=new J(-Math.sin(w),0,Math.cos(w));for(let F of E.rests){let D=a(F.f,F.g+F.h,F.r),_=new Ie(new Ot(.011,.014,F.h+.1,6),v);_.position.copy(D).add(new J(0,-(F.h+.1)/2,0)),r.add(_);for(let G of[-1,1]){let U=new J(0,1,0).addScaledVector(I,G*.75).normalize(),H=new Ie(new Ot(.006,.009,.07,5),v);H.position.copy(D).addScaledVector(U,.035),H.quaternion.setFromUnitVectors(new J(0,1,0),U),r.add(H)}}let C=new uA(new at().setFromPoints(E.line.pts.map(F=>a(F.f,F.y,F.r))),new AA({color:15920868,transparent:!0,opacity:.8,fog:!0})),Q=new Wt,k=new Ie(new yr(1,18,12),new it({color:16052195}));k.scale.set(.03,.065,.03),k.position.y=0;let R=new Ie(new Ot(.006,.009,.075,8),new it({color:14704687}));R.position.y=.1,Q.add(k,R),Q.position.copy(a(E.float.f,E.float.y,E.float.r));let M=b.group.children[0];b.group.remove(M);let S=x("rod_fittings",[b.group,Q]),T=x("rod_rests",[r]);for(let F of[M,S,T])F.castShadow=!0;M.frustumCulled=!0,p.add(M,S,T,C),g.resting=[M,S,C];let z=[],L=[];for(let F of c){let D=F.map(_=>jg(_[0]-St.x,_[2]-St.z));if(!(Math.max(...D)<.01&&!F.some(_=>Math.abs(_[0]-St.x)<2.2&&Math.abs(_[2]-St.z)<2.1)))for(let _=0;_<3;_++)z.push(F[_][0],F[_][1]+.012,F[_][2]),L.push(D[_])}if(z.length){let F=new at;F.setAttribute("position",new ze(z,3)),F.setAttribute("aWorn",new ze(L,1)),F.computeVertexNormals();let D=new it({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(D);let _=D.onBeforeCompile,G=D.customProgramCacheKey.bind(D);D.onBeforeCompile=(H,N)=>{_.call(D,H,N),H.vertexShader=`attribute float aWorn; varying float vWorn; varying vec2 vWornXZ;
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
            vec2 matEdge = max(abs(q-${Hs(jo)}) - vec2(${jo.halfF},${jo.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${Hs(an.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact);`)},D.customProgramCacheKey=()=>G()+"|worn";let U=new Ie(F,D);U.renderOrder=1,p.add(U)}return g.picnic=cu(St,m,E,t),p.add(iu(St,m,n,t,o),g.picnic),e.add(p),g.picnic.updateWorldMatrix(!0,!1),g.layout=E,console.info(`station: seat ${E.seat.y.toFixed(2)} m (${(E.seat.y-m(St.x,St.z)).toFixed(2)} over the turf), log pitched ${(E.log.pitch*57.3).toFixed(1)} deg, net at ${(E.net.up*57.3).toFixed(0)} deg, rod ${(E.rod.pitch*57.3).toFixed(0)} deg, ${c.length} turf triangles`),E}function B(E,b=()=>null){let r=0,v=(I,C)=>{if(!I||I.userData.station)return;I.userData.station=!0;let Q=I.onBeforeCompile,k=I.customProgramCacheKey.bind(I);I.onBeforeCompile=(R,M)=>{Q.call(I,R,M);for(let[S,T]of C){if(!R.vertexShader.includes(S)){console.warn("station: meadow anchor missing in",I.name||I.type,S);continue}R.vertexShader=R.vertexShader.replace(S,S+T)}R.vertexShader=Yg+R.vertexShader,C[0][0]===vu&&R.fragmentShader?.includes("vEntryRest")&&(R.fragmentShader=R.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${St.x}, ${St.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},I.customProgramCacheKey=()=>k()+"|station",I.needsUpdate=!0,r++},w=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return E.traverse(I=>{if(!I.isMesh)return;let C=I.material?.name||"";if(/blade/i.test(C))for(let Q of[I.material,b(I.material)])v(Q,[[vu,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[Jg," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(C)&&(v(I.material,[[gu,w]]),v(I.customDepthMaterial,[[gu,w]]))}),r}let g={sampleGround:i,build:y,clearMeadow:B,ground:m,turfAt:l,group:p,layout:null,resting:[],SEAT:St,footprint:{...St,rug:jo,creel:an.creel}};return g}var yu=`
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
`;var{sin:wu,cos:el,tan:Xg,abs:$g,min:nc,max:Zg}=Math,zt=(e,t,n)=>new J(e,t,n),Za=.3176,rc=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),Eu=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Zn={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},Sr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},jt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},er={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},e3=90,t3=wr;function bu(e=zt(1,1,1),t=!1,n=()=>jt.foot){let{piece:o,bolt:a,mesh:c}=Da(e,t,e3),s=zt(1,0,0),f=zt(0,el(Za),-wu(Za));rc.forEach((i,l)=>o(1+l,zt(-i.l+.004*l,i.y,i.z),zt(i.l-.003*l,i.y,i.z),zt(0,0,1),i.w,i.t,{r:.014,rows:26,dark:(m,h,x,p)=>{let y=p>.3?l<2:p<-.3?l>0:!1,B=(h+i.t)/(2*i.t);return(y?1-.72*nc(1,B*1.8):1)*(h>0?.72:1)}})),Eu.forEach((i,l)=>o(4+l,zt(-i.l,i.y,i.z),zt(i.l,i.y,i.z),f,i.w,i.t,{r:.014,rows:l?26:46,dark:(m,h,x,p)=>p<-.3&&l<2?.62:p>.3&&l>0?.8:1}));for(let i of[-1,1]){let l=Xg(Za),m=h=>zt(i*Zn.x,h,Zn.z0-l*1.013*h);o(i>0?7:8,m(Zn.y[0]),m(Zn.y[1]),s,Zn.w,Zn.t,{rows:14,r:.013,dark:(h,x,p,y,B)=>((Zn.y[0]+Zn.y[1])/2+p*el(Za)<-.1?.72:1)*(B<-.3||B>.3?1:.94)}),o(i>0?9:10,zt(i*Sr.x,Sr.y,Sr.z[0]),zt(i*Sr.x,Sr.y,Sr.z[1]),s,Sr.w,Sr.t,{rows:8,dark:()=>.62}),jt.z.forEach(([h,x],p)=>{let y=b=>zt(i*jt.x,b,h+x*(jt.from-b)),B=()=>{let b=jt.foot;for(let r=0;r<4;r++)b=Zg(jt.foot-.6,nc(jt.foot,n(i*jt.x,h+x*(jt.from-b))-.05));return b},g=B(),E=y(jt.top).distanceTo(y(g))/2;o(11+p*2+(i>0?0:1),y(jt.top),y(g),s,jt.w,jt.t,{rows:8,r:.013,dark:(b,r,v)=>.66+.34*nc(1,(v+E)/.1)})}),o(i>0?15:16,zt(i*er.x,er.y,er.z[0]),zt(i*er.x,er.y,er.z[1]),s,er.w,er.t,{rows:7,r:.01,caps:[0,0],dark:(h,x,p)=>.7+.3*nc(1,(.2875-$g(p)-.055)/.05)})}let d=0,u=zt(0,wu(Za),el(Za));for(let i of[-1,1]){for(let[l,m]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let h of m)a(zt(i*(.872+.006*t3(d)),rc[l].y+rc[l].t-4e-4,rc[l].z+h),zt(0,1,0),d++);Eu.forEach((l,m)=>{for(let h of m<2?[-.055,.055]:[0])a(zt(i*Zn.x,l.y,l.z).addScaledVector(f,h).addScaledVector(u,l.t-4e-4),u,d++)});for(let l of[-.288])for(let[m,h]of jt.z)a(zt(i*(jt.x+jt.w-4e-4),l,m+h*(jt.from-l)),zt(i,0,0),d++);for(let l of[-.119,.426])a(zt(i*(jt.x+jt.w-4e-4),er.y,l),zt(i,0,0),d++)}let A=c();return A.computeBoundingSphere(),A.boundingBox=new pt(zt(-1.081,-.841,-.567),zt(1.08,.839,.564)).applyMatrix4(new nt().makeScale(1/e.x,1/e.y,1/e.z)),A}var Bu=za+`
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
`;function Iu(e,t,n,o,a){e.onBeforeCompile=c=>{Object.assign(c.uniforms,{uBenchSun:t,uBenchLive:a,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),c.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),c.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Bu+o+c.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-v480"}function ac(e,t,n){let{x:o,z:a,plate:c,arm:s,hood:f,glass:d,cage:u,foot:A,end:i}=t;e.userData.lantern=t;let l=e.onBeforeCompile,m=e.customProgramCacheKey.bind(e),h="-lantern-v647-"+JSON.stringify(t),x=Math.tan(Math.PI/(n?6:8)).toFixed(7);e.customProgramCacheKey=()=>m()+h,e.onBeforeCompile=(p,y)=>{l(p,y),p.uniforms.uGardenBrush=Ao(),p.vertexShader=`varying vec4 vLantern;
`+p.vertexShader.replace("#include <project_vertex>",`
      vLantern=vec4(0.);
      if(gl_VertexID>=${c} && gl_VertexID<${i}){
        float part=gl_VertexID<${s}?1.:gl_VertexID<${f}?2.:gl_VertexID<${d}?3.:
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

        float halfWidth=abs(dot(axis,p.xz))*${x};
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
      #include <opaque_fragment>`)}}var o3=[2.377,1.745,-8.098],n3=e=>e.toFixed(3),es=`
vec3 porchLight(vec3 p,vec3 n,float away){
  vec3 to=vec3(${o3.map(n3).join(",")})-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away));
}
`;var{abs:oa,sin:ts,cos:Cu,pow:Su,max:Ns}=Math;function Mu(e){let t=0;for(let n=0;n<e.count;n++){if(oa(e.getY(n))>.002)continue;let o=e.getX(n),a=e.getZ(n),c=xt.x[o<0?0:1],s=xt.z[a<0?0:1];oa(o-c)>.17||oa(a-s)>.13||(e.setX(n,c+(o<0?.082:-.082)),e.setZ(n,s+(a<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function Qu(e,t,n){let s=[],f=[],d=[];function u(h,x,p,y,B){let g=h*e*.5,E=x*n*.5,b=oa(g),r=oa(E),v=.082,w=Ns(0,b-e*.5+v),I=Ns(0,r-n*.5+v),C=1-v/Ns(v,Math.sqrt(w*w+I*I)),Q=Math.exp(-10*(g-.034)*(g-.034)),k=Su(Ns(0,x),6),R=(G,U)=>Ns(0,1-oa(g-G)/U),M=k*(.023*R(-.49,.094)+.012*R(-.254,.042)+.027*R(.49,.061)+.009*R(.394,.092)),S=.0029*ts(17*g+7*E)+.002*ts(4*g-22*E+.7),T=Su(oa(h),6),z=t*.5-y+S-.007*Q-.003*k-M*B,L=.0023*Cu(32*g+3*E)+.003*ts(12*g+7*E),F=g-h*(p+w*C)-h*T*(.006+.008*Cu(14*E)+.002*ts(19*E+z*74)),D=E-x*(p+I*C)-k*(.006+.01*Q+L+M*B*.69);s.push(F,z,D);let _=(.94+.027*ts(16*g+3*x)+.034*ts(3*g-8*E)+Q*.106)*(1-.27*M/.024)*(1+.092*B);return f.push(.52*_,.437*_,.32*_),s.length/3-1}for(let h=0;h<=16;h++)for(let x=0;x<=36;x++){let p=u(2*x/36-1,2*h/16-1,.034,0,0);!x||!h||(x===1&&h===1||x===36&&h===16?d.push(p-37-1,p-1,p,p-37-1,p,p-37):d.push(p-37-1,p-1,p-37,p-37,p-1,p))}let A=[];for(let h=0;h<36;h++)A.push(h);for(let h=0;h<16;h++)A.push(h*37+36);for(let h=36;h>0;h--)A.push(592+h);for(let h=16;h>0;h--)A.push(h*37);let i=A;for(let[h,x,p]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let y=A.map(B=>u(2*(B%37)/36-1,2*Math.floor(B/37)/16-1,h,x,p));for(let B=0;B<y.length;B++){let g=(B+1)%y.length;d.push(i[B],i[g],y[B],i[g],y[g],y[B])}i=y}let l=u(0,0,0,t,0);for(let h=0;h<i.length;h++)d.push(i[h],i[(h+1)%i.length],l);let m=new at;return m.setAttribute("position",new ze(s,3)),m.setAttribute("color",new ze(f,3)),m.setIndex(d),m.computeVertexNormals(),m}function Ru(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=Ao(),o.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var ku=`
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
}`;var r3=`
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
}`,a3=`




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
}`;function sc(e,t,n,o,a,c=null,s=!1){let f=s&&e.userData?.lantern;e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uGardenSun:t,uGardenLive:a,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s&&(d.uniforms.uTimber=Io(),d.vertexShader=`varying vec3 vPlank;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),d.fragmentShader=`uniform mat4 modelMatrix;
`+es+Yo+ku+a3+r3+`varying vec3 vPlank;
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
        }`)),s&&(d.uniforms.uGardenBrush=Ao()),c&&(d.uniforms.uSillFlowerDetail={value:c},d.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      ${s?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${c?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!c+"-"+s,f&&ac(e,f,!1)}var s3=`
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
`;function Tu(e,t,n,o){let a=e.onBeforeCompile,c=e.customProgramCacheKey.bind(e);e.onBeforeCompile=s=>{a(s),e.isMeshDepthMaterial||XA(s),Object.assign(s.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:n,uSillWorldToLocal:{value:o}}),s.vertexShader=s3+s.vertexShader,s.vertexShader=s.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),s.vertexShader=s.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>c()+"-sill-wind-v369g"}var i3=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp","tree"],c3=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),l3=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookon")||"").split(",").filter(Boolean):[]),f3=new Set(["tree"]),oo=new Set(i3.filter(e=>!c3.has(e)&&(!f3.has(e)||l3.has(e)))),Du=[...oo].map(e=>{let t="LOOK_"+e.toUpperCase();return`#ifndef ${t}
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
`,Mr=16,cn={rect:{value:Array.from({length:Mr},()=>new vt(0,0,-1,-1))},wall:{value:new Float32Array(Mr).fill(-9)},kind:{value:new Float32Array(Mr)},n:0};function zu(e,t=!1,n=-3.52,o=1.47){if(cn.n>=Mr)return;let a=e.max.x-e.min.x,c=e.max.z-e.min.z,s=cn.n++;c<a?(cn.rect.value[s].set(e.min.x,e.min.y,e.max.x,e.max.y),cn.wall.value[s]=e.min.z>n?0:1):(cn.rect.value[s].set(-e.max.z,e.min.y,-e.min.z,e.max.y),cn.wall.value[s]=e.min.x<o?2:3),cn.kind.value[s]=t?1:0}var _u=`uniform vec4 uHwOpen[${Mr}]; uniform float uHwOpenWall[${Mr}], uHwOpenKind[${Mr}];
`,Lu=`{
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
    for(int i=0;i<${Mr};i++){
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
}`,Fu=`{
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
}`,Hu=`{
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
}`,Nu=`{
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
}`,A3=`
vec3 oiledPlank(vec3 c,float mean,vec2 p,float id,float fine){
  float art=clamp(dot(c,vec3(.2126,.7152,.0722))/mean,.30,1.45), shift=17.*id;
  float sway=.010*sin(p.y*2.3+id*1.9)+.006*hwNoise(vec2(p.y*3.1,id*5.));
  float figure=hwNoise(vec2((p.x+sway)*46.+shift,p.y*.9+id*3.)), pores=hwNoise(vec2((p.x+sway)*620.+shift,p.y*9.)), wash=hwNoise(vec2(p.x*9.+shift,p.y*1.7+id));
  vec3 oak=mix(vec3(.300,.098,.022),vec3(.640,.270,.072),clamp(.62+.30*(figure-.5)+.26*(wash-.5)+.26*(hwNoise(vec2(id*7.3,2.1))-.5),0.,1.));
  oak*=1.-.12*fine*smoothstep(.62,.92,pores);
  return oak*1.4*mix(1.,art,.34);
}
`,u3=`{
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
}`;function Pu(e,t){let n=new Le(t.x[1]-t.x[0],t.side*(t.y[1]-t.y[0])),o=`
  if(vDoorEye.z*uDoorSize.y>0.)diffuseColor.rgb*=1.+3.4*porchLight(vec3(${t.x[0].toFixed(3)}+vMapUv.x*uDoorSize.x,${t.y[1].toFixed(3)}-vMapUv.y*abs(uDoorSize.y),-7.700),vec3(0.,0.,-1.),1./gl_FragCoord.w);`;e.onBeforeCompile=a=>{a.uniforms.uTimber=Io(),a.uniforms.uDoorSize={value:n},a.vertexShader=`varying vec3 vDoorEye;
`+a.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 fromLeaf=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
      vDoorEye=vec3(dot(fromLeaf,normalize(modelMatrix[0].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[1].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[2].xyz)));`),a.fragmentShader=`varying vec3 vDoorEye; uniform vec2 uDoorSize;
`+(t.side<0?es:"")+Yo+na+A3+a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+u3+(t.side<0?o:""))},e.customProgramCacheKey=()=>"door-light-v647-"+t.side}var Gu=oo.has("house");function Uu(e,t,n,o,a,c,s=!1){let f=d=>new t.Color(...d.map(u=>u/255)).convertSRGBToLinear();e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uChimneySun:n,uChimneyLive:c,uChimneyLit:{value:f(s?[103,106,98]:Gu?[152,120,92]:[169,155,128])},uChimneyShade:{value:f(s?[43,47,43]:Gu?[54,41,26]:[49,54,45])},uChimneyMedian:{value:f(s?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),d.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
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
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${s?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${s?"":Nu}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"weathered-chimney-v568-plain-"+s}var Fo=.05,tr=800,os=720,ns=-12,Ps=-20,{smoothstep:Wu}=Qt;function Gs(e,t){return(t===2?.1:.16)*Math.sin(.38*e+t*2.1)+.05*Math.sin(e*1.05+.7)}function Us(e,t){return t===1?.34+.07*Math.sin(e*.5+1):t===2?.68+.09*Math.sin(.45*e+2):.52+.1*Math.sin(.42*e+.4)}function Ou(e){let t=367,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=new Float32Array(tr*os*2);function a(u,A,i,l,m){let h=(u-ns)/Fo-.5,x=(A-Ps)/Fo-.5;for(let p=Math.max(0,Math.ceil(x-11));p<=Math.min(os-1,x+11);p++)for(let y=Math.max(0,Math.ceil(h-11));y<=Math.min(tr-1,h+11);y++){let B=(y-h)*Fo,g=(p-x)*Fo,E=B*i+g*l,b=g*i-B*l,r=1-E*E*20-b*b*64,v=1-E*E*3.45-b*b*5.4,w=2*(p*tr+y);r>0&&(o[w]+=m*r*r),v>0&&(o[w+1]+=m*v*v)}}for(let[u,A]of e.entries()){let i=0,l=A.slice(1).map(([x,p],y)=>{let[B,g]=A[y],E=x-B,b=p-g,r=Math.hypot(E,b);return i+=r,{x:B,z:g,u:E/r,v:b/r,start:i-r,end:i}}),m=[132,48,138][u],h=[4.3,3.1,1.35][u];for(let x=0;x<m;x++){let p=x%9===0,y=(n()+n()+n()-1.5)*.78+(p?(x%2?1:-1)*1.13:0),B=6.283*n(),g=.51+.21*n(),E=x%2?1:-1,b=0,r=i-n()**2*h;for(let v=n()*g;v<r;v+=g+.11*(n()-.5)){for(;v>l[b].end;)b++;let w=l[b],I=v-w.start,C=u===1?0:1-Wu(v,.15,2.2),Q=Us(v,u)+.3*C,k=y+.19*Math.sin(B+v*1.12)+.13*(n()-.5),R=Gs(v,u)+Q*k+E*(.068+.042*n()),M=w.x+I*w.u-R*w.v,S=w.z+I*w.v+R*w.u;a(M,S,w.u,w.v,(p?.72:1)*(1-Wu(v,r-.85,r))),E=-E}}}let c=new Uint8Array(o.length);for(let u=0;u<o.length;u+=2)o[u+1]&&(c[u]=Math.round(255*(1-Math.exp(-.154*o[u]))),c[u+1]=Math.round(255*(1-Math.exp(-.027*o[u+1]))));for(let u=Math.floor((11-Ps)/Fo);u<os;u++){let A=Ps+(u+.5)*Fo;for(let i=Math.floor((9-ns)/Fo);i<(12-ns)/Fo;i++){let l=ns+(i+.5)*Fo,m=L1(l,A);if(!m)continue;let h=2*(u*tr+i);c[h]=Math.max(c[h],Math.round(255*.73*m)),c[h+1]=Math.max(c[h+1],Math.round(255*.84*Math.sqrt(m)))}}o=null;let s=new Ko(c,tr,os,pr);s.minFilter=s.magFilter=Ut,s.needsUpdate=!0;let f=new vt(ns,Ps,Fo*tr,Fo*os);function d(u,A,i=0){let l=(u-ns)/Fo-.5,m=(A-Ps)/Fo-.5,h=Math.floor(l),x=Math.floor(m);if(h<0||x<0||h>=tr-1||x>=os-1)return 0;let p=(x*tr+h)*2+i,y=p+2*tr;return((c[p]*(1-l+h)+c[p+2]*(l-h))*(1-m+x)+(c[y]*(1-l+h)+c[y+2]*(l-h))*(m-x))/255}return{texture:s,frame:f,sample:d}}var qu=oo.has("ground"),Vu=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],Ku=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],Yu=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function d3(e,{N:t,x0:n,z0:o,cw:a,ch:c}){let f=7.839999999999999;for(let d of[Vu,Yu,Ku])for(let u=1;u<d.length;u++){let[A,i]=d[u-1],[l,m]=d[u],h=l-A,x=m-i,p=h*h+x*x,y=Math.max(0,Math.floor((Math.min(A,l)-2.8-n)/a)),B=Math.min(t-1,Math.ceil((Math.max(A,l)+2.8-n)/a)),g=Math.max(0,Math.floor((Math.min(i,m)-2.8-o)/c)),E=Math.min(t-1,Math.ceil((Math.max(i,m)+2.8-o)/c));for(let b=g;b<=E;b++){let r=o+b*c-i;for(let v=y;v<=B;v++){let w=n+v*a-A,I=Math.max(0,Math.min(1,(w*h+r*x)/p)),C=w-I*h,Q=r-I*x,k=C*C+Q*Q;if(k>=f)continue;let R=(b*t+v)*4;e[R]=Math.max(e[R],Math.round(255*(1-rs(1.6,2.8,Math.sqrt(k)))))}}}}var rs=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function h3(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function tl(e,t,n,o=0,a=0){let{N:c,x0:s,z0:f,cw:d,ch:u}=e;function A(h,x,p,y){let B=new Int32Array(c),g=new Float64Array(c),E=Math.floor(h*p+y);for(let b=0;b<c;b++){let r=(h+b*x)*p+y,v=Math.floor(r),w=r-v;B[b]=v-E,g[b]=w*w*(3-2*w)}return{first:E,index:B,weight:g,n:B[c-1]+2}}let i=A(s,d,t,o),l=A(f,u,n,a),m=new Float64Array(i.n*l.n);for(let h=0;h<l.n;h++)for(let x=0;x<i.n;x++)m[x+h*i.n]=h3(i.first+x,l.first+h);return(h,x)=>{let p=i.index[h]+l.index[x]*i.n,y=i.weight[h],B=l.weight[x],g=m[p]*(1-y)+m[p+1]*y,E=m[p+i.n]*(1-y)+m[p+i.n+1]*y;return g*(1-B)+E*B}}function m3({N:e,cw:t,ch:n,h:o},a,c,s){let f=(t+n)*.25,d=Math.max(t,n);for(let u=0,A=0;u<e;u++)for(let i=0;i<e;i++,A++){let l=s[A]-c[A],m=Math.abs(l),h=l-Math.sign(l)*Math.min(f,m*.5);if(m<2*d&&i>0&&i<e-1&&u>0&&u<e-1){let x=(o[A+1]-o[A-1])/(2*t),p=(o[A+e]-o[A-e])/(2*n),y=Math.sqrt(x*x+p*p);if(y>.001){let B=Math.max(-m,Math.min(m,(a-o[A])/y));h+=(B-h)*(1-rs(d,2*d,m))}}s[A]=Math.max(-8,Math.min(8,h))}return s}function ju(e,t=.02,n={}){let{N:o,x0:a,z0:c,cw:s,ch:f,h:d}=e,u=Math.hypot(s,f),A=b=>{let r=new Float32Array(o*o);for(let v=0;v<o*o;v++)r[v]=b(v)?1e9:0;for(let v=0;v<o;v++)for(let w=0;w<o;w++){let I=v*o+w;if(!r[I])continue;let C=r[I];w>0&&(C=Math.min(C,r[I-1]+s)),v>0&&(C=Math.min(C,r[I-o]+f),w>0&&(C=Math.min(C,r[I-o-1]+u)),w<o-1&&(C=Math.min(C,r[I-o+1]+u))),r[I]=C}for(let v=o-1;v>=0;v--)for(let w=o-1;w>=0;w--){let I=v*o+w;if(!r[I])continue;let C=r[I];w<o-1&&(C=Math.min(C,r[I+1]+s)),v<o-1&&(C=Math.min(C,r[I+o]+f),w<o-1&&(C=Math.min(C,r[I+o+1]+u)),w>0&&(C=Math.min(C,r[I+o-1]+u))),r[I]=C}return r},i=A(b=>d[b]>t),l=A(b=>!(d[b]>t)),m=m3(e,t,i,l),h=new Uint8Array(o*o*4);d3(h,e);let x=tl(e,.075,.15,1.3,2.1),p=tl(e,.17,.3,5,9),y=oo.has("band")?tl(e,.3,.3):null;for(let b=0;b<o;b++)for(let r=0;r<o;r++){let v=b*o+r,w=a+r*s,I=c+b*f,C=Math.max(r-1,0),Q=Math.min(r+1,o-1),k=Math.max(b-1,0),R=Math.min(b+1,o-1),M=(d[b*o+Q]-d[b*o+C])/((Q-C)*s),S=(d[R*o+r]-d[k*o+r])/((R-k)*f),T=Math.sqrt(M*M+1+S*S),z=(-M*.84+.242-S*.485)/T,L=Math.min(Math.max(1+.85*(z/.242-1),.75),1.3),F=.62*(x(r,b)-.5)+.38*(p(r,b)-.5);if(F=Math.tanh(4*F)*.5,L*=1+.3*F,y){let W=Math.hypot(15.3,5.4),q=((w-11.5)*15.3+(I- -7.7)*5.4)/(W*W),V=-5.4/W,O=15.3/W,Y=(w-11.5)*V+(I- -7.7)*O+2.5*(y(r,b)-.5),te=rs(-1,1.5,Y)*(1-rs(4,14,Y))*rs(-.1,.1,q)*(1-rs(.92,1.12,q));L*=1-.52*te}let D=Math.min(1,Math.max(0,.5+(L-1)/.84));h[v*4+1]=Math.round(Math.min(i[v]/6,1)*255),h[v*4+2]=Math.round(D*255),h[v*4+3]=Math.round((.5+m[v]/16)*255)}let B=new Ko(h,o,o,To,fo);B.magFilter=Ut,B.minFilter=Ut,B.generateMipmaps=!1,B.wrapS=B.wrapT=Un,B.flipY=!1,B.needsUpdate=!0;let g=new vt(a-.5*s,c-.5*f,o*s,o*f),E=Ou([ic,cc,lc]);return{tex:B,wear:E,uniforms:{uBedTile:Cn.bed,uTread:{value:E.texture},uTreadFrame:{value:E.frame},uTreeFoot:{value:new Le(n.trunk?.[0]??-1e3,n.trunk?.[2]??-1e3)},uStoneFrame:{value:new vt},uStoneHalf:{value:new Le},uHomeFrame:{value:new vt},uHomeHalf:{value:new Le},uGround:{value:B},uGroundBox:{value:g}}}}function ol(e){let t=[];for(let n=0;n+1<e.length;n++){let o=e[Math.max(n-1,0)],a=e[n],c=e[n+1],s=e[Math.min(n+2,e.length-1)],f=Math.max(1,Math.ceil(Math.hypot(c[0]-a[0],c[1]-a[1])/.8));for(let d=0;d<f;d++){let u=d/f,A=u*u,i=A*u;t.push([0,1].map(l=>.5*(2*a[l]+(-o[l]+c[l])*u+(2*o[l]-5*a[l]+4*c[l]-s[l])*A+(-o[l]+3*a[l]-3*c[l]+s[l])*i)))}}return t.push(e[e.length-1]),t}var nl=e=>e.slice(1).reduce((t,n,o)=>t+Math.hypot(n[0]-e[o][0],n[1]-e[o][1]),0),ic=ol(Vu),cc=ol(Yu),lc=ol(Ku),v4=nl(ic),x4=nl(cc),y4=nl(lc),Ws=Du,ra=In+`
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
`;var Ho={half:55,near:200,far:700},Ju={tan:.012,max:.5},fc=e=>e.toFixed(4),Os="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",No=Ws+In+`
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
 float shK=4096./uShSize.x,texM=${fc(2*Ho.half)}/uShSize.x,rFar=${fc(Ju.max)}/texM;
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


 float w=mix(dmin,dz/n,.25)*${fc(Ho.far-Ho.near)}*${fc(Ju.tan)}/texM;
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
`,p3=`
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
`;function ln(e,t,n,o,{wind:a=!1,turf:c=!1,glass:s=!1,roof:f=!1,bark:d=!1,soft:u=!1,stiff:A=!1,skim:i=!1,trim:l=!1,leafy:m=!1,houseCentre:h=null,bank:x=null,ground:p=null}={}){let y=!!e.userData.glints,B=e.onBeforeCompile,g=e.customProgramCacheKey.bind(e);e.onBeforeCompile=E=>{B(E),(c||d||l)&&(E.uniforms.uGardenBrush=Ao()),f&&(E.uniforms.uLimeTile=Cn.lime),E.vertexShader=E.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(E.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),l&&(E.uniforms.uHouseCentre={value:h},E.uniforms.uTimber=Io()),c&&p&&Object.assign(E.uniforms,p.uniforms),c&&p&&x&&Object.assign(E.uniforms,{uSea:x.level,uBankTime:x.time});let b=c&&p&&!a;E.vertexShader=(b?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+Os+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(f?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(a?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+E.vertexShader.replace("#include <project_vertex>",`${f?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${a?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${f?".012":i?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${A?"+uSceneSun*.9":""},1.);`}
   ${b?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(A||i)&&(E.vertexShader=`uniform vec3 uSceneSun;
`+E.vertexShader),d&&(E.vertexShader=`varying vec3 vWoodRest;
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWoodRest=position;`),E.fragmentShader=`varying vec3 vWoodRest;
`+p3+E.fragmentShader);let r=c&&p?`uniform mat4 uShMatrix;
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
`:"",v=i?`uniform mat4 uShMatrix;
  float timberShadow(){
    if(uShOn<.5||shFaces<=0.)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    vec2 slope=abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.);
    return scenePcf(c,slope,1.6);
  }
`:"",w=`
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${c||d||m||y?"":`shFaces=${f?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   float sceneVisibility=mix(1.,${c&&p?"apronShadow(vSceneGround)":i?"timberShadow()":"meadowShadow()"},uSceneLive);
   ${c?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${c&&p?"outgoingLight=gardenContact(groundDirt(groundPaint(outgoingLight,vSceneGround),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${c&&p&&x?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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

      vec3 look=vSceneWorld-cameraPosition; float away=length(look); look/=away; vec3 toEye=normalize(vSceneNormal); if(dot(toEye,look)>0.)toEye=-toEye;
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*(1.-smoothstep(16.,40.,away))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:m?`{
      float up=sceneFacing(vSceneNormal,sceneKey);
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      vec3 look=vSceneWorld-cameraPosition; float away=length(look), against=max(0.,dot(look/away,sceneKey));
      float through=against*against*against*sceneVisibility*(1.-smoothstep(9.,26.,away));
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22)),uSceneLive); }`:`outgoingLight *= mix(1.,${c?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${c?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);`}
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
    ${oo.has("house")?Fu:"outgoingLight*=1.-.22*roofFar*(1.-smoothstep(.0,.13,fract(v/.95)));"}

    ${Hu}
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
  `,I=s?"vec2 q = vGlassUv;":"#include <opaque_fragment>";E.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(l?Yo+" uniform vec3 uHouseCentre;":"")+(f?" varying vec3 vRoofLocal, vSlopeNormal;"+na+Ri+BA:"")+`
`+No+(c&&p?ra:"")+(c&&p&&x?H1:"")+r+v+E.fragmentShader.replace(I,w+I)},e.customProgramCacheKey=()=>g()+"-scene-light-v645-"+(f?"hw-":"")+(A?"stiff-":"")+(i?"skim-":"")+(m?"leafy-":"")+(y?"glints-":"")+[a,c,s,f,d,u,l,!!p,!!(c&&p&&x)].join("-"),e.needsUpdate=!0}function Xu(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var{abs:as,min:no,max:aa,sqrt:$u}=Math,Dn={x:2.229,z:1.014,w:1.4,d:.62},Ac=Dn;function Mo(e,t,n,o){let a=aa(as(e)-n,0),c=aa(as(t)-o,0);return $u(a*a+c*c)}function g3(e,t){let{x:[n,o],z:[a,c]}=xt,s=Mo(e-(n+o)*.5,t-(a+c)*.5,(o-n)*.5,(c-a)*.5),f=Mo(e-Ac.x,t-Ac.z,Ac.w*.5+.045,Ac.d*.5+.048),d=Mo(e-1.466,t+8.19,.94,.54),u=.048+Mo(e-1.466,t+8.708,1.036,.298),A=no(as(e+1.921),as(e-5.838)),i=.074+Mo(A,t-.927,.524,.208);return no(s,f,d,u,i)}function ss(e,t,n,o){if(!o||e<-9||e>-2||n<-11||n>-5)return 0;let a=o[0]*e+o[8]*n+o[12]-1.466,c=o[2]*e+o[10]*n+o[14]+8.38,s=no(1,Mo(a,c,1.04,.485)/.53);return no(0,.026-(t+o[13]))*(1-s*s*(3-2*s))}function Zu(e,t,n,o,a,c,s,f){if(t>=.6)return ss(e,t,n,o);let d=a(e,n);if(d>=.25)return 0;let u=d-t,A=no(1,(.25-d)/.1),i=A*A*(3-2*A);if(c){let l=1-.54*i;for(let m=s;m<s+2;m++){let h=c.getX(m),x=c.getZ(m),p=c.getY(m);(h*f.x)**2+(x*f.z)**2>.11**2||c.setXYZ(m,h*l,p+no(0,-.016/f.y-p)*i,x*l)}}return(u-aa(.012,no(.023,u)))*i}function qs(e,t,n,o){let a=1/0;if(n&&e>-16&&e<14&&t>-19&&t<14&&(a=g3(n[0]*e+n[8]*t+n[12],n[2]*e+n[10]*t+n[14])),t>6&&t<22&&e>4&&e<17&&(a=no(a,.96*aa(0,_1(e,t)))),t<-10&&e<0&&e>-17){let c=e+7.86,s=t+19.78;a=no(a,Mo(.849*c+.529*s,.529*c-.849*s,.622,2.778))}if(e>18&&e<35&&t>-10&&t<6){let c=e-26.71,s=t+2.185,f=as(.788*c+.6157*s),d=as(.6157*c-.788*s);a=no(a,Mo(f-.882,d-.338,.112,.111),.249+Mo(f,d,.954,.37))}if(e>2&&e<21&&t>-15&&t<0&&(a=no(a,Mo(e-8.956,t+8.255,.109,.105),Mo(e-14.102,t+7.162,.109,.105))),o&&e>34){let c=e-o.x,s=t-o.z;a=no(a,Mo(c,s,.27,.75),Mo(c-o.rug.f,s-o.rug.r,o.rug.halfF+.03,o.rug.halfR+.03),Mo(c-o.creel.f,s-o.creel.r,.34,.34))}return a}function rl(e,t){return .5+.31*Math.sin(2.32*e+2.83*t+.41*Math.sin(1.1*t-.3*e))+.19*Math.sin(4.17*e-5.16*t)}function ed(e,t,n,o,a){let c=e.attributes.position,s=e.attributes._height??e.attributes._height4,f=o?.tex?.image,d=o?.uniforms.uGroundBox.value,u=f?.data,A=f?.width,i=f?.height,l=t.x,m=t.z;return(h,x,p,y,B,g=0)=>{let E=qs(h,p,n,a),b=1/0;if(u&&x<.6){let R=(h-d.x)*A/d.z-1,M=(p-d.y)*i/d.w-1,S=Math.floor(R),T=Math.floor(M),z=R-S,L=M-T;if(S>=0&&S<A-1&&T>=0&&T<i-1){let F=4*(S+T*A)+3,D=F+4*A,_=u[F]+(u[F+4]-u[F])*z,G=u[D]+(u[D+4]-u[D])*z,U=8-(_+(G-_)*L)*(16/255);if(U<2.3){if(U<.044)return 0;let H=ji(h,p),N=rl(h,p),P=.075+.403*H-(.6-.36*H)*N,W=U-P;if(W<.133)return 0;E=no(E,W*(.85+.15*no(1,W/.75))),b=.22+.205*N+.54*U}else E=no(E,U)}}if(E<.035)return 0;if(E>5.84||(E-.39)*g>.68)return 32767;let r=0,v=0;for(let R=y;R<y+B;R++){let M=c.getX(R)*l,S=c.getZ(R)*m;r=aa(r,M*M+S*S),v=aa(v,s.getX(R))}let w=$u(r),I=.367*v,C=E-.022,Q=w+I,k=C<Q?C/Q:(C-I)/aa(1e-4,w);return b<1/0&&(v>b&&(k=no(k,b/v)),v*no(1,k)<.115)||k<.081?0:no(32767,Math.floor(k*(32767/8)))}}var{smoothstep:sa}=Qt,uc=[];for(let[e,t]of[ic,cc,lc].entries()){let n=0;for(let o=1;o<t.length;o++){let[a,c]=t[o-1],s=t[o][0]-a,f=t[o][1]-c,d=Math.hypot(s,f);uc.push({x:a,z:c,along:n,route:e,len:d,u:s/d,v:f/d}),n+=d}}function td(e,t){let n=t===1?1:sa(e,1.14,2.4),o=t===0?sa(e,13,16):t===1?sa(e,14,16):sa(e,10,12);return n*(1-o)}function v3(e,t){let n=2,o,a,c;for(let i of uc){let l=e-i.x,m=t-i.z;if(Math.abs(l)>2||Math.abs(m)>2)continue;let h=l*i.u+m*i.v,x=m*i.u-l*i.v,p=Math.max(0,Math.min(h,i.len)),y=(h-p)**2+x*x;y>=n||(n=y,o=i,a=p,c=x)}if(!o)return 0;let s=o.route,f=o.along+a,d=Math.abs((c<0?-1:1)*Math.sqrt(n)-Gs(f,s))/Us(f,s),u=1-sa(d,.22,1.13),A=sa(d,.75,1.16)*(1-sa(d,1.16,1.86));return td(f,s)*(-.072*u+A*(.023+.012*Math.sin(f*4.3)))}function x3(e,t,n,o){e.updateWorldMatrix(!0,!1);let a=e.geometry,c=a.attributes.position,s=a.index.array,f=e.matrixWorld,d=new J(0,1,0).transformDirection(f),u=new J().setFromMatrixScale(f);if(d.y<.999)throw Error("Expected upright island");let A=new Float32Array(c.count*3),i=new Uint8Array(c.count),l=new J,m=new Map;for(let h=0;h<c.count;h++){if(l.fromBufferAttribute(c,h).applyMatrix4(f),l.y<.09&&l.y>-.04){let x=D1(n,l.x,l.y,l.z,o);x!==l.y&&(c.setY(h,c.getY(h)+(x-l.y)/u.y),l.y=x)}if(l.x>-12&&l.x<28&&l.z>-19&&l.z<16&&l.y>.14){let x=v3(l.x,l.z)+ss(l.x,l.y,l.z,t);x!==0&&(c.setY(h,c.getY(h)+x/u.y),l.y+=x,i[h]=1)}n&&l.y<.17&&l.y>-.058&&(l.z>13&&l.z<18&&l.x>8&&l.x<14||l.z<-16&&l.z>-21&&l.x>-11&&l.x<-6)&&(i[h]=1),l.toArray(A,h*3)}c.needsUpdate=!0;for(let h=0;h<s.length;h+=3){if(!(i[s[h]]||i[s[h+1]]||i[s[h+2]]))continue;let x=3*s[h],p=3*s[h+1],y=3*s[h+2],B=A[x],g=A[x+2],E=A[p]-B,b=A[p+2]-g,r=A[y]-B,v=A[y+2]-g,w=E*v-b*r;if(Math.abs(w)<1e-7)continue;let I={i:x,j:p,l:y,x:B,z:g,u:E,v:b,a:r,b:v,det:w};for(let C=Math.floor(B+Math.min(0,E,r));C<=B+Math.max(0,E,r);C++)for(let Q=Math.floor(g+Math.min(0,b,v));Q<=g+Math.max(0,b,v);Q++){let k=128*C+Q;m.has(k)||m.set(k,[]),m.get(k).push(I)}}return(h,x)=>{for(let p of m.get(Math.floor(h)*128+Math.floor(x))||[]){let y=h-p.x,B=x-p.z,g=(y*p.b-B*p.a)/p.det,E=(B*p.u-y*p.v)/p.det;if(g>=-1e-5&&E>=-1e-5&&g+E<=1.00001){let b=A[p.i+1],r=A[p.j+1]-b,v=A[p.l+1]-b;return{y:b+g*r+E*v,sx:(r*p.b-v*p.v)/p.det,sz:(v*p.u-r*p.a)/p.det}}}}}function y3([e,t,n],o){let a=Math.atan2(n,e),c=1+.075*Math.cos(3*a+o)+.035*Math.cos(5*a+2.3*o);return[e*c,t>0?t**.34*(1+.1*Math.sin(2.1*e+o)*Math.cos(1.7*n-o)):t,n*c]}function od(e,t,n,o){let a=x3(e,t,n,o),c=1366,s=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,f=[],d=[],u=[],A=[],i=[],l=new ft,m=0;function h(w,I,C,Q,k,R,M,S=!1){let T=a(w,I);if(!T||Math.abs(T.sx)+Math.abs(T.sz)>.65)return;l.set(M);let z=Math.cos(k),L=Math.sin(k);for(let q=0,V=1+5*(C>.12?9:6);q<V;q++)s();let F=Math.imul(Math.round(w*991),73856093)^Math.imul(Math.round(I*991),19349663)|1,D=()=>(F=Math.imul(F,1664525)+1013904223>>>0)/4294967296,_=C>.12,G=_?22:C>=.049?13:7,U=_?6:C>=.049?4:2,H=f.length/3,N=++m*.618034%1,P=Zi({lobes:[D()*6.28,D()*6.28,D()*6.28],deep:[.05+.09*D(),.03+.05*D(),.04*D()],lean:(D()-.5)*.5,off:[(D()-.5)*.3,(D()-.5)*.3],big:_}),W=6.28*N;ec(S?(q,V)=>y3(P(q,V),W):P,G,U,H,(q,V,O,Y)=>{let te=z*C*q-L*Q*O,ee=L*C*q+z*Q*O,ae=T.y+T.sx*te+T.sz*ee,oe=Y===0?a(w+te,I+ee):null;f.push(w+te,oe?Math.min(oe.y,ae)-.012-.05*C:ae+R*V,I+ee),d.push(l.r,l.g,l.b),A.push(S?-C:C),i.push(N,S?1-Math.max(0,Math.cos(-.34+(Math.PI/2+.34)*(Y/U)**.62)):V)},u,S?.62:1)}let x=[11310198,12493958,12034437,9865077,14401427,11702640];for(let w of uc){let I=s()*w.len,C=w.along+I,Q=w.route;if(td(C,Q)<.78||s()<.25)continue;let k=s()<.5?-1:1,R=Gs(C,Q)+k*Us(C,Q)*(.62+s()*.51),M=w.x+w.u*I-w.v*R,S=w.z+w.v*I+w.u*R,T=Math.atan2(w.v,w.u),z=s()<.39?.122+s()*.1:.052+s()*.05;h(M,S,z*1.12,z*(.8+.26*s()),T+s()*2-1,.009+.055*z,x[Math.floor(s()*5)],!0)}let p=u.length,y=f.length/3,B=0;if(n){let C=function(Q,k,R,M,S,T){let z=Math.cos(R),L=Math.sin(R);for(let F=0;F<S;F++){let D=F?M*(.09+.49*s()**2):M,_=F?(s()-.5)*T:0,G=F?(s()-.5)*(.34+.65*D):0,U=Q+z*_-L*G,H=k+L*_+z*G,N=a(U,H);if(!N||N.y<o-.23*D||N.y>o+.04||I.some(([q,V,O])=>(U-q)**2+(H-V)**2<(.88*(D+O))**2))continue;I.push([U,H,D]);let P=.002+D*(.21+.24*s()),W=w[Math.floor(s()*w.length)];h(U,H,D,D*(.55+.33*s()),R+.9*(s()-.5),P,W)}};c=941;let w=[8552050,9073496,6643286,9535601,11244652,12692878],I=[];C(9.49,15.72,-.89,.108,18,1.37),C(10.1,15.43,-.76,.037,10,.79),C(11.73,14.64,.34,.065,13,1),C(12.45,15.28,.79,.15,17,1.32),C(12.01,15.11,.66,.048,8,.66),C(-9.76,-17.37,-.7,.106,12,.92),C(-8.09,-18.62,-.58,.096,13,1.17),c=409,B=u.length;for(let Q of uc){if(Q.route===1)continue;let k=Q.route===0?13.6:10.2,R=Us(Q.along,Q.route);if(!(Q.along<k))for(let M=0;M<2;M++){let S=s()*Q.len,T=M%2?1:-1,z=s()<.34,L=z?.085+.1*s():.026+.045*s(),F=Gs(Q.along+S,Q.route)+T*R*(.66+.42*s()),D=Q.x+Q.u*S-Q.v*F,_=Q.z+Q.v*S+Q.u*F,G=a(D,_);if(!(!G||G.y<o+.012||I.some(([U,H,N])=>(D-U)**2+(_-H)**2<(L+N)**2))){I.push([D,_,L]),h(D,_,L,L*(.55+.3*s()),s()*6,.01+.17*L,x[Math.floor(s()*5)]);for(let U=0;U<1+(z?1:0);U++){let H=6.28*s(),N=L*1.3+.22*s(),P=.01+.022*s();h(D+N*Math.cos(H),_+N*Math.sin(H),P,P*(.55+.4*s()),s()*5,.005+.3*P,x[Math.floor(s()*6)])}}}}}let g=new at;g.setAttribute("position",new ze(f,3)),g.setAttribute("color",new ze(d,3)),g.setAttribute("girth",new ze(A,1)),g.setAttribute("worn",new ze(i,2)),g.setIndex(u),g.computeVertexNormals();let E=new Ie(g,new it({vertexColors:!0,side:lt}));E.name="path_shale",E.userData.shingleTriangles=(u.length-p)/3,E.userData.landingTriangles=B?(u.length-B)/3:0;let b=u.length>p;b&&(E.userData.early=!0,E.onBeforeRender=(w,I,C)=>{let{x:Q,y:k,z:R}=C.position,M=(Q-11)**2+(R-15)**2+k*k<36**2||(Q+9)**2+(R+18)**2+k*k<36**2;g.setDrawRange(0,M?u.length:p)});let r=b?`
    if(gl_VertexID>=${y}){
      vec3 offset=position-cameraPosition;
      transformed.y-=.112*smoothstep(400.,1024.,dot(offset,offset));
    }`:"",v=E.material;return v.customProgramCacheKey=()=>"worn-path-"+y,v.onBeforeCompile=w=>{w.uniforms.uGardenBrush=Ao(),w.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn,vWornAt,vWornN;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      ${r}
      vWorn=vec3(worn,girth);vWornAt=position;vWornN=normal;`),w.fragmentShader=In+`varying vec3 vWorn,vWornAt,vWornN;
`+$a+w.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(v)*vec3(1.16,1.,.76),.45)*k,.74*up); }`)},E}function nd(e,t,n,o,a){let c=[],s=[],f=[],d=[],u=[-1,1],A=2477,i=()=>(A=Math.imul(A,1664525)+1013904223>>>0)/4294967296;function l(m,h){let x=ji(m,h),p=rl(m,h);if(x>.46||i()+.92*x>1.13*p-.28||qs(m,h,n,o)<.63)return;let y=e(m-.18,h)-e(m+.18,h),B=e(m,h-.18)-e(m,h+.18),g=Math.atan2(B,y),E=g+.8*(i()-.5),b=Math.cos(g),r=Math.sin(g),v=.62+.25*p+.36*i(),w=new ft(6260064),I=new ft(13752944).lerp(new ft(10009956),i());for(let C=0;C<4;C++){let Q=E+(C-1.5)*.69+.46*(i()-.5),k=Math.cos(Q),R=Math.sin(Q),M=(i()-.5)*.11,S=.039+.043*(C%2),T=m-b*S-r*M,z=h-r*S+b*M,L=e(T,z)-.017,F=v*(.094+.097*i()),D=v*(.154+.184*i()),_=v*(.009+.007*i()),G=(.95+.2*i())*F,U=Math.min(.57,Math.sqrt(2.2*G)),H=I.clone().multiplyScalar(.85+.32*i()),N=w.clone().lerp(H,.26),P=w.clone().lerp(H,.61),W=c.length/3,q=C%2?.6:-.6,V=(O,Y,te,ee,ae)=>{let oe=te+q*O*(1-ae)*.28;c.push(T+k*O-R*oe,L+Y+q*te,z+R*O+k*oe);let $=te<0?.89:1.06;s.push(ee.r*$,ee.g*$,ee.b),f.push(T,L,z,ae*U)};for(let O of u)V(0,0,O*_*.12,w,0);for(let O of u)V(.23*D,.41*F,O*_*.89,N,.33);for(let O of u)V(.56*D,.755*F,O*_*.53,P,.66);V(D,G,0,H,1);for(let O=W;O<W+4;O+=2)d.push(O,O+2,O+1,O+1,O+2,O+3);d.push(W+4,W+6,W+5)}}if(a){let{N:m,x0:h,z0:x,cw:p,ch:y,h:B}=a,g=.0225;for(let E=0;E<m-1;E++)for(let b=0;b<m-1;b++){let r=b+m*E,v=B[r],w=B[r+1],I=B[r+m],C=h+(b+.5)*p,Q=x+(E+.5)*y;v<g!=w<g&&l(C+p*(g-v)/(w-v),Q),v<g!=I<g&&l(C,Q+y*(g-v)/(I-v))}}return al(c,s,f,d,t,"path_grass")}function al(e,t,n,o,a,c,s=null){let f=new at;f.setAttribute("position",new ze(e,3)),f.setAttribute("color",new ze(t,3)),f.setAttribute("baseAndT",new ze(n,4)),f.setIndex(o);let d=new Float32Array(e.length);for(let i=1;i<d.length;i+=3)d[i]=1;f.setAttribute("normal",new Ue(d,3));let u=new it({side:lt,vertexColors:!0});u.customProgramCacheKey=()=>s?"verge-near":"verge",u.onBeforeCompile=i=>{i.fragmentShader&&(i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
${s?`      transformed=mix(transformed,base,smoothstep(${s[0].toFixed(1)},${s[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let A=new Ie(f,u);return A.name=c,A}var{min:mc,max:w3,abs:is,sin:dc,cos:hc,sqrt:rd,PI:ad}=Math,E3=.62;function sd(e,t){return is(e-Dn.x)<Dn.w/2+.2&&t>0||is(e-1.466)<1.16&&t<-7?0:t>0&&mc(is(e+1.921),is(e-5.838))<.62?.55:1}function id(e,t,n,o=!1){let a=[],c=[],s=[],f=[],d=new nt().fromArray(n).invert(),u=4127,A=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,i=new J,l=new J,m=[new ft(6063680),new ft(10011234)],h=[new ft(7310652),new ft(11979872)],x=[new ft(9075524),new ft(15519882)];function p(v,w,I,C,Q,k,R,M,[S,T],z){let L=a.length/3,F=-Q,D=C,_=.86+.28*A(),G=(N,P)=>{let W=M*N*N,q=R*P*(N<.01?.45:1),V=S.clone().lerp(T,N**1.2);a.push(v+C*W+F*q,w+k*N*(1-.13*N*M/k),I+Q*W+D*q);let O=_*(P<0?.9:1.05)*(.78+.22*mc(1,N*2.4));c.push(V.r*O,V.g*O,V.b*O),s.push(v,w,I,N*z)},U=o?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[N,P]of U)G(N,-P),G(N,P);G(1,0);let H=L+U.length*2-2;for(let N=L;N<H;N+=2)f.push(N,N+2,N+1,N+1,N+2,N+3);f.push(H,H+2,H+1)}let{x:[y,B],z:[g,E]}=xt;for(let[v,w,I,C,Q,k,R]of[[y,E,1,0,0,1,B-y],[y,g,1,0,0,-1,B-y],[y,g,0,1,-1,0,E-g],[B,g,0,1,1,0,E-g]])for(let M=-.04;M<R+.04;M+=.06+.085*A()){let S=.5+.5*dc(M*2.1+v*3+w)*hc(M*.83+w*2+1),T=.015+.1*A()*A(),z=v+I*M+Q*T,L=w+C*M+k*T,F=sd(z,L),D=A()>.34+.8*S,_=A()<.13,G=A()<.1,U=A();if(!F)continue;i.set(z,0,L).applyMatrix4(d);let H=e(i.x,i.z)+ss(i.x,e(i.x,i.z),i.z,n)-.03,N=D?.1+.07*A():F*(.17+.28*S*(.45+.55*A())),P=o||D?3:_?4:5;for(let W=0;W<P;W++){let q=((W+.5)/P-.5)*ad*.92+(A()-.5)*.35,V=Q*hc(q)+I*dc(q),O=k*hc(q)+C*dc(q);l.set(V,0,O).transformDirection(d);let Y=G&&W===1,te=N*(Y?1.45:.62+.55*A())*(_?.62:1),ee=Y?.0045:_?.03+.014*A():.014+.013*A();p(i.x+(A()-.5)*.05*l.z,H,i.z-(A()-.5)*.05*l.x,l.x,l.z,te,ee*(o?1.35:1),te*(Y?.22:_?.95:.34+.5*A()),Y?x:U+.3*A()>.58?h:m,mc(.42,rd(w3(.02,te))*.62))}}for(let[v,w,I,C,Q,k,R]of[[y,E,1,0,0,1,B-y],[y,g,1,0,0,-1,B-y],[y,g,0,1,-1,0,E-g],[B,g,0,1,1,0,E-g]]){let M=Math.round(R*(o?30:34));for(let S=0;S<M;S++){let T=-.5+(R+1)*A(),z=.1+E3*A(),L=v+I*T+Q*z,F=w+C*T+k*z,D=2*ad*A(),_=A(),G=A(),U=A();if(!sd(L,F)||k>0&&is(L-Dn.x)<Dn.w/2+.4+.5*z||k<0&&is(L-1.466)<1.3)continue;i.set(L,0,F).applyMatrix4(d);let H=e(i.x,i.z),N=H+ss(i.x,H,i.z,n)-.03,P=(.13+.17*G)*(.7+.55*z);l.set(hc(D),0,dc(D)),p(i.x,N,i.z,l.x,l.z,P,(.015+.014*G)*(o?1.4:1),P*(.25+.45*U),_>.55?h:m,mc(.42,rd(P)*.62))}}let b=al(a,c,s,f,t,"wall_grass"),r=b.geometry.index;return b.userData.lod={near:r,far:new Ue(new r.array.constructor(0),1),on:"near"},b}var cd=1,ld=e=>e.toArray?e.toArray():e,b3=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],pc=e=>{let t=Math.hypot(e[0],e[1],e[2]);return[e[0]/t,e[1]/t,e[2]/t]},fd=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],sl=(e,t)=>e[t].kids.reduce((n,o)=>e[o].r>e[n].r?o:n,e[t].kids[0]);function B3(e,t,n){return sl(e,t)===n?Math.min(e[t].r,e[n].r*1.25):e[n].r*1.08}function Ad(e,t,n,o){let a=(f,d)=>pc(b3(ld(e[d].p),ld(e[f].p))),c=a(t,n);if(o===0&&e[t].parent>=0&&sl(e,t)===n){let f=a(e[t].parent,t);c=pc([c[0]+f[0],c[1]+f[1],c[2]+f[2]])}if(o===1&&e[n].kids.length){let f=a(n,sl(e,n));c=pc([c[0]+f[0],c[1]+f[1],c[2]+f[2]])}let s=pc(fd(c,Math.abs(c[1])<.95?[0,1,0]:[1,0,0]));return{t:c,u:s,w:fd(c,s)}}var ud=e=>{let t=Math.sin(e*12.9898+4.1)*43758.5453;return .05+.95*(t-Math.floor(t))},gc=`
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
}`;function dd({grown:e,atlas:t,barkMap:n,leafCutout:o,domes:a,sun:c,shadow:s,shadowFrag:f,tree:d,time:u,paint:A,trunk:i,wind:l,sceneSun:m,sceneLive:h}){let{nodes:x,L:p}=e,y=new J(0,1,0),B=c.value.clone().normalize().lerp(new J(.92,.6,-.1).normalize(),.45).normalize(),g=(ie,ge)=>{let re=ie.clone().normalize(),se=new J().crossVectors(Math.abs(re.y)<.95?y:new J(1,0,0),re).normalize(),Ce=new J().crossVectors(re,se),Se=new Map,Be=De=>Math.floor(De.dot(se)/ge)*4096+Math.floor(De.dot(Ce)/ge);for(let De of p){let ne=Be(De.c),ve=De.c.dot(re),Ae=Se.get(ne);(Ae===void 0||ve>Ae)&&Se.set(ne,ve)}return De=>{let ne=0,ve=0,Ae=Math.floor(De.dot(se)/ge),Me=Math.floor(De.dot(Ce)/ge);for(let K=-1;K<=1;K++)for(let fe=-1;fe<=1;fe++){let be=Se.get((Ae+K)*4096+Me+fe);if(be!==void 0){let Re=K||fe?.5:1;ne+=be*Re,ve+=Re}}return ve?Math.max(0,ne/ve-De.dot(re)):0}},E=g(B,.35),b=g(new J(.1,1,.05),.45),r=a.map(ie=>({c:new J(...ie.c),r:new J(...ie.r)})),v=ie=>{let ge=-1e9,re=y.clone();for(let se of r){let Ce=ie.clone().sub(se.c).divide(se.r),Se=1-Ce.length();Se>ge&&(ge=Se,re=Ce.divide(se.r).normalize())}return re},w=ie=>Object.assign(ie.uniforms,{uSunG:{value:B},uTrunkSway:d.uTrunk,uTreeBase:d.uBase,uTreeHeight:d.uHeight,uGTime:u,uWindDir:{value:l.dir},uWindAdv:{get value(){return l.adv}},uRock:d.uFlutter,uPaintV:{value:A.tex},uPaintBox:{value:A.box},uShMatrix:s.matrix,uShMap:s.map,uShSize:s.size,uShOn:s.on,uShLite:s.lite}),I=[],C=[],Q=[],k=[],R=[],M=[],S=[],T=[],z=[];p.forEach((ie,ge)=>{let re=new J().crossVectors(ie.n,ie.t).normalize(),se=ie.s*.4,Ce=ie.s*.55,Se=Math.exp(-.5*E(ie.c)),Be=Math.exp(-.42*b(ie.c)),De=v(ie.c),ne=x[ie.k].p,ve=ud(ie.k),Ae=ie.cell%4/4,Me=(ie.cell/4|0)/4,K=.01,fe=ge*4;for(let[be,Re,Qe,tt]of[[-1,-.15,0,0],[1,-.15,1,0],[1,1.85,1,1],[-1,1.85,0,1]])I.push(ie.c.x+re.x*be*se+ie.t.x*Re*Ce,ie.c.y+re.y*be*se+ie.t.y*Re*Ce,ie.c.z+re.z*be*se+ie.t.z*Re*Ce),C.push(Ae+K+Qe*(.25-2*K),Me+K+(1-tt)*(.25-2*K)),Q.push(Se,Be),k.push(ie.c.x,ie.c.y,ie.c.z),R.push(ie.seed),M.push(ie.n.x,ie.n.y,ie.n.z),S.push(De.x,De.y,De.z),T.push(ne.x,ne.y,ne.z,ve);z.push(fe,fe+1,fe+2,fe,fe+2,fe+3)});let L=new at;L.setAttribute("position",new ze(I,3)),L.setAttribute("uv",new ze(C,2)),L.setAttribute("aLight",new ze(Q,2)),L.setAttribute("aLeaf",new ze(k,3)),L.setAttribute("aSeed",new ze(R,1)),L.setAttribute("aLeafN",new ze(M,3)),L.setAttribute("aHull",new ze(S,3)),L.setAttribute("aClus",new ze(T,4)),L.setIndex(z),L.computeBoundingSphere();let F=new it({map:t,alphaTest:.5,side:lt});F.onBeforeCompile=ie=>{w(ie),ie.vertexShader=`attribute vec2 aLight; attribute vec3 aLeaf; attribute float aSeed; attribute vec3 aLeafN; attribute vec3 aHull; attribute vec4 aClus;
      uniform vec3 uSunG; uniform mat4 uShMatrix; uniform sampler2D uPaintV; uniform vec4 uPaintBox;
      varying vec4 vShCoord; varying float vLit, vSky, vGlow, vUnder, vSeed, vPaint, vPW, vClus, vFar;
${gc}
`+ie.vertexShader.replace("#include <project_vertex>",`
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
      #include <project_vertex>`),ie.fragmentShader=`varying float vLit, vSky, vGlow, vUnder, vSeed, vPaint, vPW, vClus, vFar;
`+f+ie.fragmentShader.replace("#include <map_fragment>",o).replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},F.customProgramCacheKey=()=>"grown-leaves-2";let D=new Ie(L,F);D.name="GrownLeaves",D.castShadow=!0,D.renderOrder=1;let _=(ie,ge)=>{let re=new Wr({depthPacking:Ur});return re.onBeforeCompile=se=>{w(se),se.vertexShader=ie(se.vertexShader)},re.customProgramCacheKey=()=>ge,re};D.customDepthMaterial=_(ie=>`attribute vec3 aLeaf; attribute float aSeed; attribute vec4 aClus;
${gc}
`+ie.replace("#include <project_vertex>",`
      { float h = clamp((aLeaf.y - uTreeBase) / max(uTreeHeight, 1.0), 0.0, 1.0);
        vec3 rel = transformed - aLeaf; float f = .10 * sin(uGTime * 3.1 + aSeed * 37.) * h;
        vec3 q = aLeaf + rel + vec3(0., f * rel.x, f * rel.z * .5);
        q = aClus.xyz + rockAbout(q - aClus.xyz, aClus.xyz, aClus.w);
        transformed = q + trunkShift(aLeaf.y); }
      #include <project_vertex>`),"grown-leaves-depth-v2");let G=[],U=[],H=[],N=[],P=[],W=[],q=[],V=[],O=new Float32Array(x.length);for(let ie=1;ie<x.length;ie++)O[ie]=O[x[ie].parent]+x[ie].p.distanceTo(x[x[ie].parent].p);let Y=i.uv.v0+i.uv.dv*(x[0].p.y-i.cutY),te=i.uv.dv,ee=i.uv.u0+.5,ae=new Int32Array(x.length).fill(-1);for(let ie=e.hangFrom;ie<x.length;ie++){let ge=ie;for(;ge>=e.hangFrom;)ge=x[ge].parent;ae[ie]=ge}let oe=(ie,ge)=>[Math.exp(-.5*E(ie)),Math.exp(-.42*b(ie)),ge],$=(ie,ge,re,se,Ce,Se,Be)=>{let[De,ne]=oe(ie,re);for(let ve=0;ve<=se;ve++){let Ae=ve/se*Math.PI*2,Me=[0,1,2].map(K=>ge.u[K]*Math.cos(Ae)+ge.w[K]*Math.sin(Ae));Be.push(G.length/3),G.push(ie.x+Me[0]*re,ie.y+Me[1]*re,ie.z+Me[2]*re),U.push(...Me),H.push(ee+cd*ve/se,Ce),N.push(ee+cd*ve/se,Ce),P.push(0),W.push(De,ne,re),q.push(...Se)}};for(let ie=1;ie<x.length;ie++){let ge=x[ie],re=ge.parent,se=x[re];if(ge.p.distanceTo(se.p)<1e-4)continue;let Ce=B3(x,re,ie),Se=Math.max(Ce,ge.r),Be=Se>.15?16:Se>.08?12:Se>.03?6:4,De=[],ne=[],ve=ae[ie]>=0?[x[ae[ie]].p.x,x[ae[ie]].p.y,x[ae[ie]].p.z,ud(ae[ie])]:[0,0,0,0];$(se.p,Ad(x,re,ie,0),Ce,Be,Y+te*O[re],ve,De),$(ge.p,Ad(x,re,ie,1),ge.kids.length?ge.r:ge.r*.12,Be,Y+te*O[ie],ve,ne);for(let Ae=0;Ae<Be;Ae++)V.push(De[Ae],ne[Ae],De[Ae+1],De[Ae+1],ne[Ae],ne[Ae+1])}let Z=e.junction,me=G.length/3;if(Z){let ie=new J;for(let ge=0;ge<Z.count;ge++){ie.fromArray(Z.P,ge*3);let[re,se]=oe(ie,.25);G.push(Z.P[ge*3],Z.P[ge*3+1],Z.P[ge*3+2]),U.push(Z.N[ge*3],Z.N[ge*3+1],Z.N[ge*3+2]),H.push(Z.UV[ge*2],Z.UV[ge*2+1]),N.push(Z.UV2[ge*2],Z.UV2[ge*2+1]),P.push(Z.W[ge]),W.push(re,se,.25),q.push(0,0,0,0)}for(let ge of Z.I)V.push(me+ge)}let ue=new at;ue.setAttribute("position",new ze(G,3)),ue.setAttribute("normal",new ze(U,3)),ue.setAttribute("uv",new ze(H,2)),ue.setAttribute("aUv2",new ze(N,2)),ue.setAttribute("aBlend",new ze(P,1)),ue.setAttribute("aLight",new ze(W,3)),ue.setAttribute("aRock",new ze(q,4)),ue.setIndex(V),ue.computeBoundingSphere();let le=new it({map:n||Object.assign(new Ko(new Uint8Array([140,110,80,255]),1,1),{needsUpdate:!0})});le.onBeforeCompile=ie=>{w(ie),Object.assign(ie.uniforms,{uSceneSun:m,uSceneLive:h,uForkY:{value:x[0].p.y}}),ie.vertexShader=`attribute vec3 aLight; attribute vec2 aUv2; attribute float aBlend; attribute vec4 aRock; uniform mat4 uShMatrix;
      varying vec4 vShCoord; varying float vSunB, vSkyB, vBlend, vGirth; varying vec3 vNB, vWB; varying vec2 vUv2;
${gc}
`+ie.vertexShader.replace("#include <project_vertex>",`
      { vec3 P0 = transformed;
        if (aRock.w > 0.) transformed = aRock.xyz + rockAbout(transformed - aRock.xyz, aRock.xyz, aRock.w);
        transformed += trunkShift(P0.y);
        vNB = normalize(normal); vWB = P0; vSunB = aLight.x; vSkyB = aLight.y; vGirth = aLight.z; vUv2 = aUv2; vBlend = aBlend; vShCoord = uShMatrix * vec4(transformed, 1.); }
      #include <project_vertex>`),ie.fragmentShader=`uniform vec3 uSunG, uSceneSun; uniform float uSceneLive, uForkY; varying float vSunB, vSkyB, vBlend, vGirth; varying vec3 vNB, vWB; varying vec2 vUv2;
`+f+ie.fragmentShader.replace("#include <map_fragment>","vec3 barkTex = mix(texture2D(map, vMapUv).rgb, texture2D(map, vUv2).rgb, vBlend);").replace("#include <opaque_fragment>",`
      float shadow = meadowShadow();
      vec3 key = normalize(mix(vec3(.840, .242, .485), uSceneSun, uSceneLive));
      float fs = sceneFacing(vNB, key) * mix(1., shadow, uSceneLive);
      vec3 trunkLook = barkTex * vec3(.94, .94, .91) * mix(1., (.40 + .72 * fs) * sceneShadowContrast(fs), uSceneLive);
      float f = smoothstep(-.1, .7, dot(normalize(vNB), uSunG)) * vSunB * mix(1., shadow, .6);
      vec3 crownLook = (mix(vec3(.050, .044, .040), vec3(.30, .24, .17), f) + vec3(.02, .03, .045) * vSkyB)
                     * clamp(.95 + .30 * (dot(barkTex, vec3(.2126, .7152, .0722)) / .20 - 1.), .70, 1.25);
      outgoingLight = mix(trunkLook, crownLook, max(smoothstep(uForkY + .3, uForkY + 1.8, vWB.y), 1. - smoothstep(.04, .09, vGirth)));
      #include <opaque_fragment>`)},le.customProgramCacheKey=()=>"grown-bark-2";let pe=new Ie(ue,le);pe.name="GrownBark",pe.castShadow=!0,pe.customDepthMaterial=_(ie=>`attribute vec4 aRock;
${gc}
`+ie.replace("#include <project_vertex>",`
      { vec3 P0 = transformed;
        if (aRock.w > 0.) transformed = aRock.xyz + rockAbout(transformed - aRock.xyz, aRock.xyz, aRock.w);
        transformed += trunkShift(P0.y); }
      #include <project_vertex>`),"grown-bark-depth-v2");let he=new Ot(.27,.42,1,10,1,!0),[Te,Fe]=[new J(...i.base),x[0].p],ke=new Ie(he,new it({colorWrite:!1,depthWrite:!1}));ke.position.copy(Te).lerp(Fe,.5),ke.scale.set(1,Te.distanceTo(Fe),1),ke.quaternion.setFromUnitVectors(y,Fe.clone().sub(Te).normalize()),ke.castShadow=!0,ke.name="GrownTrunkShadow";for(let ie of[pe,D,ke])ie.userData.shadowDynamic=!0;return console.info(`tree: grown, ${x.length} nodes (${x.length-e.hangFrom} hanging), ${p.length} leaves, ${V.length/3} bark triangles (${Z?Z.I.length/3:0} the fork's)`),[pe,D,ke]}var I3=843534932,C3=80,S3=20,M3=18,Q3=18;function hd(e){let t=new DataView(e);if(t.getUint32(0,!0)!==I3)throw new Error("tree-grown.bin: not a grown tree (TRG2)");let n=t.getUint32(4,!0),o=t.getUint32(8,!0),a=[0,1,2].map(m=>t.getFloat32(12+m*4,!0)),c=m=>t.getFloat32(40+m*4,!0),s=t.getUint32(32,!0),f=t.getUint32(36,!0),d={cutY:t.getFloat32(24,!0),hangFrom:t.getUint32(28,!0),run:{u0:c(0),v0:c(1),dv:c(2)},treeBox:[[c(3),c(4),c(5)],[c(6),c(7),c(8)]],nodes:[],L:[],junction:null},{nodes:u,L:A}=d,i=C3;for(let m=0;m<n;m++,i+=S3){let h={p:new J(t.getFloat32(i,!0),t.getFloat32(i+4,!0),t.getFloat32(i+8,!0)),r:t.getFloat32(i+12,!0),parent:t.getInt32(i+16,!0),kids:[]};u.push(h),h.parent>=0&&u[h.parent].kids.push(m)}let l=m=>t.getInt8(i+m)/127;for(let m=0;m<o;m++,i+=M3)A.push({c:new J(a[0]+t.getInt16(i,!0)/1e3,a[1]+t.getInt16(i+2,!0)/1e3,a[2]+t.getInt16(i+4,!0)/1e3),n:new J(l(6),l(7),l(8)).normalize(),t:new J(l(9),l(10),l(11)).normalize(),s:.1+t.getUint8(i+12)/255*.4,cell:t.getUint8(i+13),seed:t.getUint8(i+14)/255,k:t.getUint16(i+16,!0)});if(s){let m=d.junction={count:s,P:new Float32Array(s*3),N:new Float32Array(s*3),UV:new Float32Array(s*2),UV2:new Float32Array(s*2),W:new Float32Array(s),I:new Uint16Array(f)};for(let h=0;h<s;h++,i+=Q3){for(let x=0;x<3;x++)m.P[h*3+x]=a[x]+t.getInt16(i+x*2,!0)/1e3,m.N[h*3+x]=t.getInt8(i+6+x)/127;m.W[h]=t.getUint8(i+9)/255;for(let x=0;x<2;x++)m.UV[h*2+x]=t.getInt16(i+10+x*2,!0)/2048,m.UV2[h*2+x]=t.getInt16(i+14+x*2,!0)/2048}for(let h=0;h<f;h++,i+=2)m.I[h]=t.getUint16(i,!0)}return d.origin=a,d}var ia={x0:21.507,x1:37.507000000000005,y0:3.114,y1:21.114,trunk_base_world:[29.507,1.114,-3.097],painted_crown_extent_m:{dx:[-3.4000000000000004,6.9],dy:[4.3,15.2]},reference_trunk_base_px:[3013,1060],px_per_m:30.624,note:"V223: keep-probability of a leaf by its drawn (x, y) in the world; the painting crown relative to its own trunk base, placed on ours (scripts/crown_mask.py)"};var k3=oo.has("house"),md={front:4.24,rear:4.28};function pd(e,t,n,o,a,c,s){let f=u=>new t.Color(...u.map(A=>A/255)).convertSRGBToLinear(),d={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:f(n.lit_srgb)},uFrontLit:{value:f(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:f(n.shade_srgb)},uRearShade:{value:f(n.rear_shade_srgb)},uPlasterMedian:{value:f(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:f([127,128,110])},uPlasterSun:o,uPlasterLive:s,uLimeTile:Cn.lime,uShMatrix:a.matrix,uShMap:a.map,uShSize:a.size,uShOn:a.on,uShLite:a.lite,uHwOpen:cn.rect,uHwOpenWall:cn.wall,uHwOpenKind:cn.kind};e.onBeforeCompile=u=>{Object.assign(u.uniforms,d),u.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+Ri+na+_u+es+c.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+u.fragmentShader.replace("#include <opaque_fragment>",`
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

      ${Lu}
      outgoingLight+=porchLight(vec3(q.x,vPlasterLocal.z,-vPlasterLocal.y),vec3(0.,0.,-1.),1./gl_FragCoord.w)*(behind*(1.-wall)*(1.-.8*light))*vec3(.60,.54,.46)*mix(vec3(1.),pigment,.5);


      { vec4 B=uWearBounds; vec2 span=B.zw-B.xy; float west=step(q.x,.5*(B.x+B.z));


        vec2 mid_=.5*(B.xy+B.zw), walk=q, in_=max(vec2(0.),vec2(.30)-(.5*span-abs(q-mid_)));
        if(min(in_.x,in_.y)>0.){ vec2 turned=.60*atan(in_,in_.yx)/1.570796; walk+=sign(q-mid_)*(wall>.5?vec2(0.,turned.y-in_.y):vec2(turned.x-in_.x,0.)); }
        float round_=wall>.5?mix(walk.y-B.y,span.y+span.x+B.w-walk.y,west):mix(walk.x-B.z,span.y+B.z-walk.x,behind);
        round_*=43.2/(2.*(span.x+span.y));
        vec2 rake=vec2(dot(key,vec3(n.z,0.,-n.x)),key.y);
        outgoingLight*=limeRelief(vec2(round_,vPlasterLocal.z),rake,light); }


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z));
      ${k3?`{


        float far=smoothstep(30.,55.,max(1./gl_FragCoord.w,60.));


        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${md.rear},${md.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var T3={z:.958,top:4.55},D3={z:.99,top:4.538};function gd({v:e,tri:t,rod:n,grain:o,mark:a}){let c=Vn[0],s=(c.x[0]+c.x[1])/2,f=9794382,d=7096885,u=5850422,A=12161886,i=(p,y,B,g,E)=>{t(p,y,B,E),t(p,B,g,E)};function l(p,y,B,g,E,b,r,v,w,I,C=!1){let Q=M=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([S,T])=>{let z=S*E/2,L=T*b/2,F=p(y+z,B+L,g+M);return F.uv=C?[L+B,z+y+M,.8]:[z+y,L+B+M,.8],F}),k=Q(0),R=Q(r);o(M=>M.uv),i(...R,v),i(...k.slice().reverse(),w);for(let M=0;M<4;M++){let S=(M+1)%4;i(k[M],k[S],R[S],R[M],M===2?I:w)}o(null)}function m(p,y){let B=-6.91+.558*y,g=4.218,E=.683*y,b=(k,R=0)=>{let M=.043-R;return[p(B-M,g+R,k),p(B+M,g+R,k),p(B+M,g+.144,k),p(B-M,g+.144,k)]},r=b(.01),v=b(.244),w=b(.25,.005);for(let k of[0,1,3]){let R=(k+1)%4;o(M=>[M.z+E,(k?M.y:M.x)+.59*E,.8]),i(r[k],r[R],v[R],v[k],d),i(v[k],v[R],w[R],w[k],f)}let I=.33*Math.sin(y*2.64);o(k=>{let R=k.x-s-B,M=R/.038+I;return[E+1.6*R,.37*E+.87*(k.y-g)-.016*M*M,.9]});let C=w[0],Q=w[3];for(let k=1;k<=4;k++){let R=w[0].clone().lerp(w[1],k/4),M=w[3].clone().lerp(w[2],k/4);i(C,R,M,Q,f),C=R,Q=M}o(null)}function h(){let p=(r,v,w)=>e(s+r,v,c.hinge[1]+w),B={x:s+-1.11,z:c.hinge[1]+.235,plate:a()};l(p,-1.11,1.58,.031,.094,.224,.052,u,4470061,A),B.arm=a(),n(p(-1.11,1.65,.054),p(-1.11,1.7,.235),.015,u),n(p(-1.11,1.7,.235),p(-1.11,1.636,.235),.012,A);let g=(r,v,w)=>p(-1.11+w*Math.cos(r*Math.PI/3),v,.235+w*Math.sin(r*Math.PI/3)),E=[[1.274,.005],[1.315,.083],[1.335,.094],[1.55,.115],[1.568,.141],[1.636,.034],[1.656,.023]];function b(r,v){for(let w=r;w<v;w++){let[I,C]=E[w],[Q,k]=E[w+1];for(let R=0;R<6;R++)i(g(R,I,C),g(R,Q,k),g(R+1,Q,k),g(R+1,I,C),[u,A,R%2?16764800:16770722,u,7823428,A][w])}}B.hood=a(),b(3,6),B.glass=a(),b(2,3),B.cage=a();for(let r=0;r<6;r++)n(g(r,1.33,.095),g(r,1.556,.122),.007,u);B.foot=a(),b(0,2),B.end=a();for(let r=0;r<23;r++)m(p,r);return x(e,T3),B}function x(p,{z:y,top:B}){let g=-5.355,E=0;for(;g<8.285;){let b=Math.min(.36+.13*(.5+.5*Math.sin(E*2.39)),8.285-g),r=B+.006*Math.sin(E*1.73),v=.004*Math.sin(E*3.1+.6);l(p,g+b/2,(r+B-.08)/2,y-.03+v,b+.001,r-B+.08,.03,[10324588,10982517,9732452][E%3],8219731,11574396),g+=b,E++}l(p,1.465,B-.041,y-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:h,rear:()=>x((p,y,B)=>e(2.93-p,y,-7.025-B),D3)}}function vd(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),a=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>a&&o>4.3&&e.setY(t,a)}}var or={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},cs={v:.508,height:.056,run:.42};function xd(e){let{position:t,uv:n}=e.attributes,o=e.index,a=new Set,c=new Set;for(let f=0;f<o.count;f+=3){let d=[o.getX(f),o.getX(f+1),o.getX(f+2)],u=d.every(A=>(t.getX(A)<-4.95||t.getX(A)>7.87)&&t.getY(A)>4.3&&n.getY(A)>.74&&n.getY(A)<.775);d.forEach(A=>(u?a:c).add(A))}let s=0;for(let f of a)if(!c.has(f)){let d=t.getX(f),u=t.getY(f),A=t.getZ(f),i=u+.8167*Math.abs(A+3.5125)-8.057,l=Math.min(1,Math.max(0,d<0?-4.98-d:d-7.91)/.4);n.setXY(f,A*cs.run,cs.v+cs.height*Math.min(1,Math.max(0,l>.9?.5+i*3.2:l*.5))),s++}return{count:s,shared:a.size-s}}function yd(e){let{position:t,uv:n}=e.attributes,o=e.index,a=l=>{let m=t.getX(l),h=t.getY(l),x=t.getZ(l);return(m<or.x[0]||m>or.x[1])&&h>or.y[0]&&h<or.y[1]&&x>or.z[0]&&x<or.z[1]},c=l=>t.getX(l)>7.89&&t.getY(l)>.004&&t.getY(l)<.09&&t.getZ(l)>-5.85&&t.getZ(l)<-4.57,s=l=>t.getX(l)>7.88&&t.getX(l)<7.915&&t.getZ(l)>.705&&t.getZ(l)<.74&&t.getY(l)>3.9&&t.getY(l)<4.74,f=new Set,d=new Set,u=0,A=0;for(let l=0;l<o.count;l+=3){let m=[o.getX(l),o.getX(l+1),o.getX(l+2)];if(m.every(c)){for(let x=1;x<3;x++)o.setX(l+x,m[0]);u++}if(m.every(s)){for(let x=1;x<3;x++)o.setX(l+x,m[0]);A++}let h=m.every(a)?f:d;m.forEach(x=>h.add(x))}let i=0;for(let l of f)if(!d.has(l)){let m=t.getX(l),h=t.getY(l),x=t.getZ(l);n.setXY(l,(m+x)*cs.run,cs.v+cs.height*(h-or.y[0])/(or.y[1]-or.y[0])),i++}return{count:i,shared:f.size-i,planks:u,ribbons:A}}function wd(e,t,n,o,a,c=[]){let s=(b,r,v)=>new e.Vector3(b,r,v),f=[],d=[],u=[],A=[],i=null,l;function m(b,r,v,w){let I=new e.Color(w);for(let C of[b,r,v]){C.formNormal&&A.push([f.length/3,C.formNormal]),f.push(C.x,C.y,C.z);let Q=C.formTint||I;d.push(Q.r,Q.g,Q.b),i?u.push(...i(C)):u.push(0,0,0)}}function h(b,r,v,w){let I=r.clone().sub(b).normalize(),C=I.clone().cross(Math.abs(I.z)<.9?s(0,0,1):s(0,1,0)).normalize(),Q=I.clone().cross(C),k=R=>C.clone().multiplyScalar(v*Math.cos(R*Math.PI/3)).addScaledVector(Q,v*Math.sin(R*Math.PI/3));for(let R=0;R<6;R++){let M=k(R),S=k(R+1),T=b.clone().add(M),z=r.clone().add(M),L=b.clone().add(S),F=r.clone().add(S);m(T,L,z,w),m(L,F,z,w),m(r,z,F,w)}}function x(b,r){let v=new e.BufferGeometry;v.setAttribute("position",new e.Float32BufferAttribute(f,3)),v.setAttribute("color",new e.Float32BufferAttribute(d,3)),v.computeVertexNormals(),v.computeBoundingBox(),v.computeBoundingSphere();for(let[C,Q]of A)v.attributes.normal.setXYZ(C,Q.x,Q.y,Q.z);A.length=0;let w=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});if(b===a&&(v.setAttribute("mill",new e.Float32BufferAttribute(u,3)),w.customProgramCacheKey=()=>"painted-sills",w.onBeforeCompile=C=>{C.uniforms.uTimber=Io(),C.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),C.fragmentShader=Yo+`varying vec3 vMill;
`+C.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          ${l?"if(vLantern.w<.5) ":""}diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)}),b!==a&&(w.userData.glints=!0),n(w),b===a&&l&&ac(w,l,!0),b!==a){let C=w.onBeforeCompile,Q=w.customProgramCacheKey.bind(w);w.onBeforeCompile=(k,R)=>{C(k,R),k.fragmentShader=k.fragmentShader.replace("#include <opaque_fragment>",`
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
          #include <opaque_fragment>`)},w.customProgramCacheKey=()=>Q()+"-lever-catch"}let I=new e.Mesh(v,w);return I.name=r,I.userData.doorHardware=b!==a,I.userData.houseWarp=!0,I.userData.keepPainted=!0,I.receiveShadow=!0,b.add(I),f.length=d.length=u.length=0,I}for(let[b,r]of[o,t].entries()){if(!r)continue;let v=Vn[b],w=v.x[1]-v.x[0],I=v.y[1]-v.y[0],C=(Q,k,R)=>s(v.x[0]+w*Q,v.y[1]-I*k,R);for(let Q of[!1,!0]){let F=function(G,U){let H;G.forEach(([N,P,W,q,V],O)=>{let Y=G[Math.max(0,O-1)],te=G[Math.min(G.length-1,O+1)],ee=Math.atan2(Y[0]-te[0],te[2]-Y[2]),ae=s(te[0]-Y[0],te[1]-Y[1],k*(te[2]-Y[2])),oe=(te[3]-Y[3])/Math.max(1e-4,ae.length());ae.normalize();let $=[],Z=Q?12947025:12883546;function me(ue){let le=Math.max(0,Math.cos(ue-1.07));return new e.Color(Z).multiplyScalar(V*(.6+.31*Math.sin(ue)+.66*le**16+.26*Math.cos(3*ue+.5)**8))}for(let ue=0;ue<U;ue++){let le=ue*2*Math.PI/U,pe=q*Math.cos(le),he=q*Math.sin(le),Te=s(z.x+N+pe*Math.cos(ee),z.y+P+he,R+k*(W+pe*Math.sin(ee)));if(O>=9){let Fe=s(Math.cos(le)*Math.cos(ee),Math.sin(le),k*Math.cos(le)*Math.sin(ee));Te.formNormal=Fe.addScaledVector(ae,-Fe.dot(ae)-oe).normalize(),Te.formTint=me(le)}$.push(Te)}if(H)for(let ue=0;ue<U;ue++){let le=(ue+1)%U,pe=O>9?Z:me((ue+.5)*2*Math.PI/U);q>0&&m(H[ue],$[ue],$[le],pe),m(H[ue],$[le],H[le],pe)}H=$})},k=Q?-v.side:v.side,R=Q?v.inner:v.hinge[1],M=(G,U,H)=>C(G,U,R+k*H),S=Q?9856308:10975296,T=Q?4599331:6899249,z=M(.823,.454,0),L=(G,U,H)=>{let[N,P]=[[-1,-.81],[-.68,-1],[.68,-1],[1,-.81],[1,.81],[.68,1],[-.68,1],[-1,.81]][G%8];return s(z.x+N*(.023-U),z.y+P*(.074-U)-.009,R+k*H)};for(let G=0;G<8;G++){let U=L(G,0,.001),H=L(G+1,0,.001),N=L(G,.003,.005),P=L(G+1,.003,.005);m(U,H,N,S),m(N,H,P,G<3?T:S),m(N,P,M(.823,.454,.005),T)}F([[0,0,0,.032,.32],[0,0,.006,.032,.37],[0,0,.009,.029,1.24],[0,0,.01,.026,.57],[0,0,.012,.025,1.15],[0,0,.014,.019,.68],[0,0,.017,.016,.45],[0,0,.021,.017,1.16],[0,0,.023,.013,.69],[0,0,.046,.012,.74],[-.003,0,.054,.012,.86],[-.009,.001,.061,.012,1],[-.018,.002,.064,.011,.87],[-.026,.003,.065,.013,1.22],[-.029,.003,.065,.013,.59],[-.034,.003,.065,.011,.86],[-.06,.001,.065,.012,1.08],[-.088,-.005,.065,.014,1],[-.106,-.007,.064,.014,.91],[-.117,-.006,.061,.013,.79],[-.124,-.004,.056,.011,1.1],[-.128,-.003,.05,.008,.79],[-.129,-.003,.046,0,.47]],24);for(let G of[.454-.052/I,.454+.069/I])h(M(.823,G,0),M(.823,G,.008),.005,S),h(M(.82,G-6e-4,.0082),M(.826,G+6e-4,.0082),72e-5,T);let D=.454+.044/I;h(M(.823,D,.005),M(.823,D,.006),.0058,2431252),m(M(.823,D,.006),M(.818,D+.007,.006),M(.828,D+.007,.006),2431252);let _=[M(.5,.151,.009),M(.555,.198,.009),M(.5,.245,.009),M(.445,.198,.009)];for(let G=0;G<4;G++)h(_[G],_[(G+1)%4],.008,G<2?T:S)}for(let Q of[.17,.83]){let k=(M,S,T)=>C(M,Q+S/I,v.hinge[1]+v.side*T),R=[[.011,-.034],[.083,-.034],[.235,-.014],[.253,-.024],[.284,0],[.253,.024],[.235,.014],[.083,.034],[.011,.034]];for(let M=0;M<R.length;M++){let S=R[M],T=R[(M+1)%R.length];m(k(.063,0,.017),k(...S,.014),k(...T,.014),M<4?6047028:5455405),m(k(...S,0),k(...T,0),k(...T,.014),3155234),m(k(...S,0),k(...T,.014),k(...S,.014),M<4?9729101:3155234)}for(let M of[.061,.137,.25]){h(k(M,0,.014),k(M,0,.019),.011,5322530),h(k(M,0,.019),k(M,0,.023),.009,11700563),h(k(M,0,.023),k(M,0,.024),.0068,14858102);let S=.0028*Math.sin(38*M);h(k(M-.004,-S,.0241),k(M+.004,S,.0241),96e-5,5255716)}h(k(.018,-.059,.016),k(.018,.059,.016),.015,4469796)}x(r,v.id+"_lever")}let p=b=>{let r=b.geometry.boundingBox;return r.max.x-r.min.x<r.max.z-r.min.z?"gable":r.min.z>-3.52?"front":"rear"},y=0;function B(b,r,v,{door:w,pair:I,wall:C,underEave:Q,sunk:k=0}){let R=r/2,M=v/2,S=w?.092:.066,T=[4601385,11045210,7760717,11835493,5589042];function z(_,G,U,H,N,P,W,q=T){let V=N/2,O=Math.min(.011,V*.42),Y=[[-V,P],[-V,W-O],[-V+O,W],[V-O,W],[V,W-O],[V,P]],te=++y*.381;function ee($){return Y.map(([Z,me])=>{let ue=_?b(G+Z,U+$,me):b(G+$,U+Z,me);return ue.boardUV=[$+te,Z+me*.46+te*.37,1],ue})}let ae=ee((_?-1:1)*H/2),oe=ee((_?1:-1)*H/2);i=$=>$.boardUV;for(let $=0;$<5;$++)m(ae[$],ae[$+1],oe[$],q[$]),m(oe[$],ae[$+1],oe[$+1],q[$]),$>0&&$<5&&(m(ae[0],ae[$],ae[$+1],6047541),m(oe[0],oe[$],oe[$+1],7559744));i=null}let L=[3615524,7821113,5325358,8874305,4272676],F=R+(w?.006:-.025),D=2*(F+S);for(let _ of[-1,1]){let G=_*(F+S/2);z(!0,G,0,v,S,-.028,.053-k),z(!0,_*(F+.008),0,v,.016,.049,.067,L);for(let U of[M-.072,.082-M])h(b(G,U,.05),b(G,U,.058),.007,5193004)}if(Q)C==="front"?(z(!1,0,M+.028,D,.056,-.026,.065),y+=2,z(!1,0,M+.064,D+.056,.022,.008,.094,L)):(y+=3,z(!1,0,M+.069,D+.104,.022,.008,.118,L));else{if(z(!1,0,M+.031,D,.062,-.026,.064),z(!1,0,M+.069,D+.044,.018,-.019,.077,L),z(!1,0,M+.095,D+.106,.034,-.025,w?.16:.108),I&&z(!0,0,0,v,.082,-.012,.063),w||I)return;z(!1,0,M+.117,D+.119,.013,.008,.116,L)}for(let _ of[-M*.685,M*.67]){let G=F-.011;h(b(G,_-.042,.071),b(G,_+.042,.071),.012,5784622),h(b(G,_+.028,.071),b(G,_+.043,.071),.013,12095838)}if(C==="front"){z(!1,0,-M-.026,D,.055,-.026,.053);return}z(!1,0,-M-.063,D-.071,.072,-.032,.054,L),z(!1,0,-M-.015,D+.102,.049,-.036,.157),z(!1,0,-M-.047,D+.067,.017,.021,.135,L);for(let _ of[-1,1]){let G=_*(R-.053),U=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],H=W=>U.map(([q,V])=>b(G+W*.025,q-M,V)),N=H(-1),P=H(1);for(let W=1;W<N.length;W++)m(N[W-1],P[W-1],N[W],5323305),m(P[W],P[W-1],N[W],6769974),W>1&&(m(N[0],N[W-1],N[W],5654063),m(P[0],P[W-1],P[W],8480330))}}let g=gd({v:s,tri:m,rod:h,grain:b=>{i=b},mark:()=>f.length/3}),E={};for(let b of[...c].sort((r,v)=>p(r).localeCompare(p(v)))){let T=function(L,F,D,_,G){let U=D*.5,H=[[-_,-.003],[-_,G-.005],[-_*.65,G],[_*.65,G],[_,G-.005],[_,-.003]],N=H.map(([q,V])=>L?S(F+q,-U,V):S(-U,F+q,V)),P=H.map(([q,V])=>L?S(F+q,U,V):S(U,F+q,V)),W=L?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let q=0;q<5;q++)m(N[q],N[q+1],P[q],W[q]),m(P[q],N[q+1],P[q+1],W[q])},r=p(b),v=E[r]??={start:f.length/3,count:0};if(!v.count&&(r==="front"&&o||r==="rear"&&t)){r==="front"?l=g.porch():g.rear();let L=Vn[r==="front"?0:1];B((F,D,_)=>s((L.x[0]+L.x[1])/2+L.side*F,(L.y[0]+L.y[1])/2+D,L.hinge[1]+L.side*_),L.x[1]-L.x[0],L.y[1]-L.y[0],{door:!0,sunk:r==="rear"?.035:0})}let w=b.geometry.boundingBox,I=w.getCenter(s()),C=w.getSize(s()),Q=C.z>C.x,k=Q?s(Math.sign(I.x-1.47),0,0):s(0,0,Math.sign(I.z+3.52)),R=s(0,1,0).cross(k),M=Math.max(C.x,C.z),S=(L,F,D)=>I.clone().addScaledVector(R,L).addScaledVector(k,D).setY(I.y+F);h(S(-.038,.005,.036),S(.022,.005,.036),.009,6705206),h(S(.018,.005,.036),S(.03,.028,.04),.01,11962696),T(!0,0,.94*C.y,.016*M,.026),T(!1,0,.91*M,.009*C.y,.02);for(let L of[-1,1])T(!0,L*.452*M,.94*C.y,.012*M,.022),T(!1,L*.462*C.y,.92*M,.008*C.y,.023);r==="rear"&&I.y<2.4&&I.x>3?I.x<4.666&&B((L,F,D)=>S(L-M*.5,F,D),2*M,C.y,{pair:!0}):B(S,M,C.y,{wall:r,underEave:!Q&&I.y>2.4}),v.count=f.length/3-v.start}f.length&&(x(a,"window_beads").userData.sashRanges=E)}var{sin:Vs,cos:il,PI:z3,hypot:Bd,abs:Ed,min:_3,max:Id,floor:vc}=Math,ls=2*z3,fs=[10,-1],xc={near:320,far:520,last:46},L3=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],bd=[12890517,11904138,13812648,11117204,12558983,10724766,11776938,11575175],F3=[28,14,7],H3=(e,t,n)=>{let o=_3(1,Id(0,(n-e)/(t-e)));return o*o*(3-2*o)};function N3(e,t){if(L3.some(([a,c,s])=>Bd(e-a,t-c)<s))return 0;let n=e-gt.centre[0],o=t-gt.centre[1];return Ed(n*gt.axis[0]+o*gt.axis[1])<3.4&&Ed(o*gt.axis[0]-n*gt.axis[1])<.95?0:H3(-.42,.55,.62*Vs(.41*e+.57*t+1.1)+.38*Vs(1.13*t-.74*e+2.3))}function Cd(e,t,n=()=>!1,o=!1,a=()=>!1){let c=4580,s=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,f=[],d=[],u=[],A=[],i=[],l=new Map,m=new ft,h=(v,w)=>vc(v)*512+vc(w),x=(v,w,I)=>{for(let C=-1;C<=1;C++)for(let Q=-1;Q<=1;Q++)for(let[k,R,M]of l.get(h(v+C,w+Q))||[])if(Bd(v-k,w-R)<.86*(I+M))return!0;return!1},p=0,y=0,B=0;function g(v,w,I){let C=e(v,w);if(C==null||C<t-.055-.3*I||C>t+.075||n(v,w,I)||x(v,w,I))return!1;let Q=h(v,w);l.has(Q)||l.set(Q,[]),l.get(Q).push([v,w,I]);let k=I>.14,R=F3[k?0:I>.045?1:2]-(o&&I>.045?k?6:2:0),M=k?o?6:9:I>.045?3:2,S=s()*ls,T=.6+.34*s(),z=I*(k?.36+.3*s():.34+.3*s()),L=[s()*ls,s()*ls,s()*ls],F=[.04+.08*s(),.03+.05*s(),.05*s()],D=(s()-.5)*.7,_=[(s()-.5)*.34,(s()-.5)*.34],G=il(S),U=Vs(S),H=f.length/3,N=m.set(bd[vc(s()*bd.length)]).multiplyScalar(.82+.3*s()).toArray(),P=(p+B)*.618034%1;return a(v,w,I)?(B++,!0):(ec(Zi({lobes:L,deep:F,lean:D,off:_,big:k}),R,M,H,(W,q,V)=>{let O=I*W,Y=I*T*V;f.push(v+G*O-U*Y,C+z*q,w+U*O+G*Y),d.push(...N),u.push(I),A.push(P,q)},i,k?1:.9),p++,I>.14&&y++,!0)}let E=null;for(let v=0;v<ls;){let w=il(v),I=Vs(v),C=E===null?12:Id(12,E-3),Q=C;for(;Q<60;){let F=e(fs[0]+w*Q,fs[1]+I*Q);if(F==null||F<t)break;C=Q,Q+=.4}if(Q>=60){v+=.02,E=null;continue}for(let F=0;F<7;F++){let D=(C+Q)/2,_=e(fs[0]+w*D,fs[1]+I*D);_!=null&&_>=t?C=D:Q=D}E=C;let k=fs[0]+w*C,R=fs[1]+I*C,M=N3(k,R),S=.3+.34*s();if(v+=S/C,s()>.72*M)continue;let T=(F,D)=>[k-I*F+w*D,R+w*F+I*D],z=s();if(M>.3&&z<.12){let F=.15+.19*s()**1.5,D=T(0,.1+.55*s());if(g(...D,F))for(let _=0;_<3;_++){let G=s()*ls,U=.03+.07*s()**2;g(D[0]+il(G)*(F+U)*1.02,D[1]+Vs(G)*(F+U)*1.02,U)}}let L=vc((o?.5:1)*(1+3.4*M));for(let F=0;F<L;F++)g(...T((s()-.5)*.9,-.32+1.15*(s()+s())/2),(o?.03:.018)+.1*s()**2.4)}let b=new at;for(let[v,w,I]of[["position",f,3],["color",d,3],["girth",u,1],["worn",A,2]])b.setAttribute(v,new ze(w,I));b.setIndex(i),b.computeVertexNormals();let r=new Ie(b,new it({vertexColors:!0}));return r.name="shore_stones",r.userData.stones=p,r.userData.boulders=y,P3(r.material,t),r}function P3(e,t){e.customProgramCacheKey=()=>"worn-stones",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn, vWornAt, vWornN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vWorn = vec3(worn, girth); vWornAt = position; vWornN = normal;
      { float away = distance(position, cameraPosition); transformed.y -= (girth * .95 + .03) * smoothstep(${xc.near}., ${xc.far}., away * max(1. / girth, ${(xc.far/xc.last).toFixed(2)})); }`),n.fragmentShader=`varying vec3 vWorn, vWornAt, vWornN;
`+$a+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = wornStone(vColor.rgb, vWornAt, normalize(vWornN), cameraPosition, vWorn, ${t.toFixed(4)});`)}}function Sd(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let a=new Map,c=[],s=new Int32Array(o.count);for(let g=0;g<o.count;g++){let E=[o.getX(g),o.getY(g),o.getZ(g)],b=E.map(r=>Math.round(r*1e4)).join();a.has(b)||(a.set(b,c.length),c.push(E)),s[g]=a.get(b)}let f=c.length,d=(g,E)=>g<E?g*f+E:E*f+g,u=new Map;for(let g=0;g<n.count;g+=3)for(let E=0;E<3;E++){let b=s[n.getX(g+E)],r=s[n.getX(g+(E+1)%3)];b!==r&&u.set(d(b,r),(u.get(d(b,r))||0)+1)}let A=[...u].filter(([,g])=>g===1).map(([g])=>[Math.floor(g/f),g%f]),i=[...new Set(A.flat())],l=new Map;for(let[g,E]of A){let b=c[g],r=c[E].map((I,C)=>I-b[C]),v=Math.hypot(...r);if(v<2*.004)continue;let w=[];for(let I of i){let C=[c[I][0]-b[0],c[I][1]-b[1],c[I][2]-b[2]],Q=(C[0]*r[0]+C[1]*r[1]+C[2]*r[2])/v/v;Q*v<.004||(1-Q)*v<.004||Math.hypot(C[0]-Q*r[0],C[1]-Q*r[1],C[2]-Q*r[2])<.001&&w.push(I)}w.length&&l.set(d(g,E),w)}if(!l.size)return 0;let m=[],h=[...s],x=[],p=g=>c[h[g]],y=g=>{for(let E=0;E<3;E++){let b=g[E],r=g[(E+1)%3],v=g[(E+2)%3],w=p(b),I=p(r),C=l.get(d(h[b],h[r]))||l.get(g.cut?.[E]);if(!C)continue;let Q=I.map((_,G)=>_-w[G]),k=Q[0]**2+Q[1]**2+Q[2]**2,R=_=>((c[_][0]-w[0])*Q[0]+(c[_][1]-w[1])*Q[1]+(c[_][2]-w[2])*Q[2])/k,M=C.map(_=>[R(_),_]).filter(([_])=>_>1e-4&&_<1-1e-4).sort((_,G)=>_[0]-G[0]);if(!M.length)continue;let[S,T]=M[M.length>>1],z=o.count+m.length,L=g.cut?.[E]??d(h[b],h[r]);m.push([b,r,S]),h.push(T);let F=[b,z,v],D=[z,r,v];F.cut=[L,void 0,g.cut?.[(E+2)%3]],D.cut=[L,g.cut?.[(E+1)%3],void 0],y(F),y(D);return}x.push(g[0],g[1],g[2])};for(let g=0;g<n.count;g+=3)y([n.getX(g),n.getX(g+1),n.getX(g+2)]);let B=o.count+m.length;for(let[g,E]of Object.entries(e.attributes)){let b=E.itemSize,r=new t(new E.array.constructor(B*b),b,E.normalized);for(let v=0;v<o.count;v++)for(let w=0;w<b;w++)r.setComponent(v,w,E.getComponent(v,w));m.forEach(([v,w,I],C)=>{let Q=o.count+C;for(let k=0;k<b;k++)r.setComponent(Q,k,g==="position"?c[h[Q]][k]:r.getComponent(v,k)*(1-I)+r.getComponent(w,k)*I)}),e.setAttribute(g,r)}return e.setIndex(new t(new(B>65535?Uint32Array:Uint16Array)(x),1)),m.length}function Md(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,a=Int32Array.from({length:n.count},(A,i)=>i),c=A=>{for(;a[A]!==A;)A=a[A]=a[a[A]];return A};for(let A=0;A<n.count;A++){let i=[n.getX(A),n.getY(A),n.getZ(A)].map(l=>Math.round(l*1e3)).join();o.has(i)?a[c(A)]=c(o.get(i)):o.set(i,A)}for(let A=0;A<t.count;A+=3){let i=c(t.getX(A));a[c(t.getX(A+1))]=i,a[c(t.getX(A+2))]=i}let s=new Map;for(let A=0;A<t.count;A+=3){let i=c(t.getX(A)),l=s.get(i)||s.set(i,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(i);l.n++;for(let m=0;m<3;m++){let h=t.getX(A+m);[n.getX(h),n.getY(h),n.getZ(h)].forEach((x,p)=>{l.lo[p]=Math.min(l.lo[p],x),l.hi[p]=Math.max(l.hi[p],x)})}}let f=A=>{let i=s.get(A),[l,m,h]=i.hi.map((x,p)=>x-i.lo[p]);return i.n<=24&&l<.4&&h<.4&&l>.1&&h>.1&&m>4},d=[];for(let A=0;A<t.count;A+=3)f(c(t.getX(A)))||d.push(t.getX(A),t.getX(A+1),t.getX(A+2));let u=(t.count-d.length)/3;return u&&e.setIndex(new t.constructor(new t.array.constructor(d),1)),u}var Qd={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var cl={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var yc={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Qr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var we={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_",treeTable:"WEB_tree_table_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};function ll(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),Rd(e)}function Rd(e){return(e.parent?e.parent.matrixWorld.clone().invert():new nt).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new pt().setFromObject(e)}async function kd(e,t){let n=e.geometry,{position:o,normal:a,tangent:c}=n.attributes;if(!o||Object.keys(n.morphAttributes).length)return ll(e);e.updateWorldMatrix(!0,!1);let s=e.matrixWorld,f=new vr().getNormalMatrix(s),d=new J,u=new pt;for(let A=0;A<o.count;A++)A%8192||await t(),d.fromBufferAttribute(o,A).applyMatrix4(s),o.setXYZ(A,d.x,d.y,d.z),u.expandByPoint(d.fromBufferAttribute(o,A));o.needsUpdate=!0;for(let A of[a,c])if(A){for(let i=0;i<A.count;i++)i%8192||await t(),d.fromBufferAttribute(A,i),A===a?d.applyNormalMatrix(f):d.transformDirection(s),A.setXYZ(i,d.x,d.y,d.z);A.needsUpdate=!0}return n.boundingBox=u,n.boundingSphere=u.getBoundingSphere(new eo),Rd(e)}var wc=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Td=[],Dd=e=>{Td.push(e)},ro=e=>{for(let t of Td)t(e);wc&&window.parent.postMessage({isola:"v1",...e},location.origin)},V3={opening:!1};function zd(e,t,n){return new Promise(o=>{let a=null,c=!1,s=()=>{clearTimeout(f),removeEventListener("message",d),o(a)},f=setTimeout(()=>{c||s()},2500);function d(u){u.origin!==location.origin||!u.data||(u.data.isola==="ack"?(c=!0,V3.opening=!!u.data.opening):u.data.isola==="go"&&(u.data.world instanceof Blob&&(a=u.data.world),s()))}addEventListener("message",d),ro({type:"hello",glb:e,build:t,bytes:n})})}function _d(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let a=Array.from({length:32},()=>new J),c=new Uint8Array(32),s=new J,f=new Ue(new Float32Array(o.count*3),3);for(let h=0;h<o.count;h++){let x=Math.round(31*o.getX(h));if(x<0||x>31)return null;o.getY(h)<.99&&(a[x].add(s.fromBufferAttribute(n,h).applyMatrix4(e.matrixWorld)),c[x]++)}if(c.some(h=>h!==8))return null;let d=new J(.006,0,.06),u=new Float32Array(32),A=new J,i=0,l=0,m=0;for(let h=0;h<a.length;h++){let x=Math.max(0,(h-2)/29),p=4*x*(1-x);a[h].multiplyScalar(1/c[h]).addScaledVector(d,Qt.smoothstep(x,.9,1)),h&&(s.subVectors(a[h],a[h-1]),u[h]=u[h-1]+s.length(),s.normalize(),A.addScaledVector(s,x-l),i+=s.y*(p-m)),l=x,m=p}if(Math.abs(i)<.01)return null;for(let h=0;h<o.count;h++){let x=Math.round(31*o.getX(h));f.setXYZ(h,Math.max(0,(x-2)/29),u[x],o.getY(h))}return t.setAttribute("cord",f),{eye:a[2],sag:A.divideScalar(i),tie:d}}var Ld=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,Fd=`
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
`;var{sin:As,cos:Ec,PI:Ks,abs:Xo,min:ao,max:Nt,hypot:Ys,floor:Al,sign:K3}=Math,yt=(e,t,n)=>new J(e,t,n),Hd={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},Y3=1,j3=2,Nd=3,J3=4,Pd=5,X3=6,Gd=7,Ud=8,Wd=9,Od=10,$3=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],Z3={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},us=e=>e<=0?0:e>=12?13:e+.5,ev=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],qd=(e,t,n,o,a)=>t+.5*a*(n-e+a*(2*e-5*t+4*n-o+a*(3*(t-n)+o-e))),Js=(e,t)=>{if(e<0){let o=Js(0,t),a=Js(1,t);return o.map((c,s)=>2*c-a[s])}if(e>12){let o=Js(12,t),a=Js(11,t);return o.map((c,s)=>2*c-a[s])}if(e===0||e===12){let o=Z3[e?1:-1][t];return[o[0],.0175,o[1]]}let n=$3[Xo(e-6)][t];return[ev[e],n[0],n[1]]},tv=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>Js(o-1,t))),fn=(e,t)=>{let n=ao(12.99999,Nt(0,t*13)),o=ao(11,Nt(0,n<1.5?0:Al(n-.5))),a=us(o),c=us(o+1),s=c-a,f=(n-a)/s,d=tv[e],u=(A,i)=>{let l=A?us(A)-us(A-1):1.5,m=A<12?us(A+1)-us(A):1.5,h=(d[A+1][i]-d[A][i])/l,x=(d[A+2][i]-d[A+1][i])/m;return(h*m+x*l)/(l+m)};return[0,1,2].map(A=>{let i=d[o+1][A],l=d[o+2][A],m=u(o,A)*s,h=u(o+1,A)*s,x=f*f,p=x*f;return(2*p-3*x+1)*i+(p-2*x+f)*m+(3*x-2*p)*l+(p-x)*h})},ov=(e,t)=>e<0?fn(0,t).map((n,o)=>2*n-fn(1,t)[o]):e>6?fn(6,t).map((n,o)=>2*n-fn(5,t)[o]):fn(e,t),nr=(e,t)=>{let n=ao(5,Al(t)),o=t-n,a=[-1,0,1,2].map(c=>ov(n+c,e));return[0,1,2].map(c=>qd(a[0][c],a[1][c],a[2][c],a[3][c],o))},Xs=(e,t)=>{let o=nr(Nt(0,e-.004),t),a=nr(ao(1,e+.004),t),c=nr(e,Nt(0,t-.05)),s=nr(e,ao(6,t+.05)),f=yt(a[0]-o[0],a[2]-o[2],a[1]-o[1]);return yt(s[0]-c[0],s[2]-c[2],s[1]-c[1]).cross(f).normalize().multiplyScalar(-1)},fl=e=>{let t=0,n=1;for(let o=0;o<24;o++){let a=(t+n)/2;fn(4,a)[0]<e?t=a:n=a}return(t+n)/2},ca=.027,bc=(e,t,n=ca)=>{let o=nr(e,t),a=Xs(e,t);return yt(o[0]-a.x*n,o[2]-a.y*n,Nt(.004,o[1]-a.z*n))},js=e=>{let t=0,n=1;for(let o=0;o<24;o++){let a=(t+n)/2;fn(6,a)[0]<e?t=a:n=a}return fn(6,(t+n)/2)},Qo={x:.48,w:.05,y:.058,t:.0175};function Vd(e=!1){let{put:t,index:n,mesh:o}=Da(yt(1,1,1),e,900),[a,c]=Hd.c,[s,f]=Hd.axis,d=(B,g)=>g?yt(B.x*s-B.z*f,B.y,B.x*f+B.z*s):yt(a+B.x*s-B.z*f,.02+B.y,c+B.x*f+B.z*s),u=(B,g,E,b,r)=>r?n.push(B,E,g,B,b,E):n.push(B,g,E,B,E,b),A=(B,g)=>B*20+g,i=(B,g,E=0)=>{let b=Nt(0,ao(1,(js(Nt(-1.2,ao(1.2,B)))[2]-g)/.2)),r=g<Qo.y-.01?.3*Nt(0,1-Nt(0,Xo(Xo(B)-Qo.x)-Qo.w)/.07):0,v=.26*Nt(0,ao(1,(Xo(B)-.8)/.25));return Nt(.25,1-.38*b-r-v*(.4+.6*b))},l=e?26:46,m=.0062;for(let B of[1,-1])for(let g=0;g<6;g++)for(let E of[0,1]){let b=e?[0,.5,1]:[0,.33,.67,1],r=[],v=E?[...b.map(w=>[w,-ca-m*.8*(1-w),0]),[1,-ca-m*.8,1]]:[[0,-.001,1],[0,m-.0014,1],...b.map(w=>[w+(w?0:.02),m*(1-w),0])];for(let[w,I,C]of v){let Q=[];for(let k=0;k<=l;k++){let R=k/l,M=R,S=ao(6,g+w),T=nr(M,S),z=Xs(M,S),L=ao(1,ao(M,1-M)*14),F=E?I:I*L,D=yt(T[0]+z.x*F,T[2]+z.y*F,Nt(E?.003:0,T[1]+z.z*F)),_=yt(0,1,0).addScaledVector(z,-z.y).normalize(),G=E?C?_.clone():z.clone().multiplyScalar(-1):C?_.clone().multiplyScalar(-1).addScaledVector(z,.35):z.clone();G.normalize(),D.z*=B,G.z*=B;let U=T[0],H=(w-.5)*2,N=Ys(...fn(g+1,M).map((P,W)=>P-fn(g,M)[W]))/2;Q.push(t(d(D),d(G,1),[U,H*N,C?1:0,A(E?j3:Y3,g+(B<0?6:0))],[N,1,1.2,E?i(U,T[2])*(C?.62:1):C?.5:1]))}r.push(Q)}for(let w=0;w+1<r.length;w++){if(!E&&w===1)continue;let I=E&&w===r.length-2?B>0:B>0!=!!E;for(let C=0;C<l;C++)u(r[w][C],r[w+1][C],r[w+1][C+1],r[w][C+1],I)}}function h(B,g,E,b,r,{r:v=.004,caps:w=[1,1],shade:I=()=>1,h:C=null}={}){let Q=e?1:2,k=4*(Q+1),R=[],M=[];for(let D=0;D<=g;D++)M.push(E(D/g));let S=0,T=M.map(([D,_],G)=>{let U=M[Nt(0,G-1)][0],H=M[ao(g,G+1)][0],N=H.clone().sub(U).normalize(),P=_.clone().addScaledVector(N,-_.dot(N)).normalize();return[D,N,P,N.clone().cross(P)]}),z=M.reduce((D,_,G)=>D+(G?_[0].distanceTo(M[G-1][0]):0),0),L=(D,_)=>{let[G,U,H,N]=T[D],[P,W]=C?C(D/g):[b,r],q=[],V=ao(v,P*.8,W*.8),O=_?V*.45:0;for(let Y=0;Y<4;Y++)for(let te=0;te<=Q;te++){let ee=(Y+te/Q)*Ks/2,ae=[1,-1,-1,1][Y],oe=[1,1,-1,-1][Y],$=Ec(ee),Z=As(ee),me=ae*(P-V-O)+$*V,ue=oe*(W-V-O)+Z*V,le=G.clone().addScaledVector(H,me).addScaledVector(N,ue),pe=H.clone().multiplyScalar($).addScaledVector(N,Z).addScaledVector(U,_*.8).normalize();q.push(t(d(le),d(pe,1),[S-z/2,me,ue,B],[P,W,z/2,I(le,pe)]))}return q},F=ao(.0035,z/g*.3);for(let D=0;D<=g;D++)if(D&&(S+=M[D][0].distanceTo(M[D-1][0])),D===0&&w[0])R.push(L(0,-1)),T[0][0]=T[0][0].clone().addScaledVector(T[0][1],F),R.push(L(0,0));else if(D===g&&w[1]){let _=T[g][0].clone();T[g][0]=_.clone().addScaledVector(T[g][1],-F),R.push(L(g,0)),T[g][0]=_,R.push(L(g,1))}else R.push(L(D,0));for(let D=0;D+1<R.length;D++)for(let _=0;_<k;_++)u(R[D][_],R[D][(_+1)%k],R[D+1][(_+1)%k],R[D+1][_]);for(let D of[0,1])if(w[D]){let _=R[D?R.length-1:0],[G,U]=T[D?g:0],H=U.clone().multiplyScalar(D?1:-1),N=t(d(G),d(H,1),[(D?1:-1)*z/2,0,0,B],[b,r,z/2,I(G,H)]);for(let P=0;P<k;P++)D?n.push(N,_[P],_[(P+1)%k]):n.push(N,_[(P+1)%k],_[P])}}let x=yt(0,0,1),p=yt(0,1,0);{let B=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],g=B.length-1,E=v=>{let w=ao(g-1e-6,v*g),I=Al(w),C=w-I,Q=R=>B[Nt(0,ao(g,R))];return[0,1].map(R=>qd(Q(I-1)[R],Q(I)[R],Q(I+1)[R],Q(I+2)[R],C))},b=v=>.026+.012*Nt(0,ao(1,(Xo(v)-.8)/.3)),r=v=>{let w=E(Nt(0,v-.01)),I=E(ao(1,v+.01)),C=Ys(I[0]-w[0],I[1]-w[1]);return[-(I[1]-w[1])/C,(I[0]-w[0])/C]};h(A(Gd,0),e?40:70,v=>{let w=E(v),I=r(v),C=b(w[0]);return[yt(w[0]+I[0]*C,w[1]+I[1]*C,0),x]},.0175,.03,{r:.006,h:v=>[.0175+.002*Nt(0,Xo(v-.5)*2-.93)/.07,b(E(v)[0])]});for(let v of[1,-1])h(A(Gd,v>0?1:2),9,w=>{let I=v>0?1:0,C=w*5.9+.05,Q=nr(I,C);return[yt(Q[0]-v*(.04-.006*w),Q[2]+.012*(1-w),0),x]},.023,.016,{r:.004,shade:w=>i(w.x,w.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((B,g)=>{let E=fl(B);h(A(Nd,g),e?18:30,b=>{let r=b*2-1,v=Xo(r)*5.88,w=bc(E,v,ca+.0085);if(v<.9){let I=bc(E,.9,ca+.0085);w.y=Nt(w.y,I.y)}return w.z*=K3(r)||1,Xo(r)<.02&&(w.z=0),[w,yt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:b=>i(b.x,b.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([B,g],E)=>{let b=r=>-.0585+.078*r*r+.002*As(E*2.1);h(A(J3,E),e?6:12,r=>{let v=(r*2-1)*g;return[yt(v+.008*As(E*3),b(v),B*(1-.1*(v/g)**2)),x]},.048,.0065,{r:.0035,shade:(r,v)=>i(r.x,r.y+.03)*(v.y<-.3?.5:1)*(1-.22*Nt(0,(Xo(r.z)-.2)/.06))})});for(let B of[1,-1])h(A(Nd,B>0?10:11),e?10:18,g=>{let E=(g*2-1)*.74,b=fl(E),r=3,v=6;for(let I=0;I<18;I++){let C=(r+v)/2;nr(b,C)[2]<.029?r=C:v=C}let w=bc(b,r,ca+.021);return w.y=.029,w.z*=B,[w,p]},.0125,.0065,{r:.003,shade:g=>i(g.x,g.y)});for(let B of[1,-1]){let g=fl(B*Qo.x),E=4,b=6;for(let v=0;v<18;v++){let w=(E+b)/2;nr(g,w)[2]<Qo.y?E=w:b=w}let r=bc(g,E,ca+.004).z;h(A(Ud,B>0?1:0),12,v=>[yt(B*Qo.x,Qo.y+.003*Ec((v-.5)*Ks),(v*2-1)*r),yt(1,0,0)],Qo.w,Qo.t,{r:.006,shade:(v,w)=>(w.y<-.3?.42:1)*(1-.34*Nt(0,(Xo(v.z)-.28)/.13))});for(let v of[1,-1]){let w=js(B*Qo.x);h(A(Ud,2+(B>0?2:0)+(v>0?1:0)),6,I=>{let C=I*Ks/2,Q=w[2]-Qo.y-.012;return[yt(B*Qo.x,Qo.y+Qo.t+.004+Q*(1-Ec(C))*.92,v*(r-.004-.07*(1-As(C))+.01*I)),yt(1,0,0)]},.0095,.009,{r:.003,h:I=>[.0095,.007+.009*As(I*Ks)],shade:()=>.86})}}for(let B of[1,-1]){let g=(E,b,r)=>{let v=E,w=fn(6,v),I=Xs(v,5.9),C=Ys(I.x,I.z)||1,Q=yt(I.x/C,0,I.z/C);return yt(w[0]+Q.x*b,w[2]+r,Nt(.012,w[1]+Q.z*b)*B)};h(A(Pd,B>0?0:1),e?30:54,E=>{let b=Xs(E,5.9),r=Ys(b.x,b.z)||1;return[g(E,-.0145,.0275),yt(b.x/r,.12,B*b.z/r)]},.0295,.0265,{r:.007,shade:(E,b)=>{let r=b.z*B<-.3;return b.y<-.4?.5:r?.74:1}}),h(A(X3,B>0?0:1),e?30:54,E=>{let b=Xs(E,5.8),r=Ys(b.x,b.z)||1;return[g(E,.0065,-.0165),yt(0,1,0).addScaledVector(yt(b.x/r,0,B*b.z/r),-.12)]},.0125,.0085,{r:.006,shade:(E,b)=>b.y<-.4?.72:1})}for(let[B,g,E]of[[1,.945,1.225],[-1,.93,1.262]]){let b=e?5:9,r=e?4:8,v=C=>Nt(.003,js(B*C)[1]-.03),w=(C,Q)=>js(B*C)[2]+.03+.008*(1-Q*Q),I=[];for(let C=0;C<=b;C++){let Q=g+(E-g)*C/b,k=[];for(let R=0;R<=r;R++){let M=R/r*2-1,S=C===0?.035*(1-M*M):.035*(1-M*M)*(1-C/b)**2;k.push(t(d(yt(B*(Q+S),w(Q,M),M*v(Q))),d(yt(0,1,.06*M).normalize(),1),[B*(Q+S),M*v(Q),0,A(Wd,B>0?0:1)],[v(Q),1,1.3,1-.3*Nt(0,Xo(M)-.72)/.28]))}I.push(k)}for(let C=0;C<b;C++)for(let Q=0;Q<r;Q++)u(I[C][Q],I[C][Q+1],I[C+1][Q+1],I[C+1][Q],B<0);h(A(Wd,B>0?2:3),e?6:12,C=>{let Q=C*2-1;return[yt(B*(g+.035*(1-Q*Q)),w(g,Q)-.01,Q*(v(g)+.006)),p]},.0125,.007,{r:.004,shade:(C,Q)=>Q.y<-.3?.5:.95})}for(let B of[1,-1]){let E=js(.15),b=E[2]+.054,r=B*(E[1]-.016);h(A(Pd,B>0?2:3),4,w=>[yt(.15+(w-.5)*.17,b+.0045,r),x],.023,.0085,{r:.005});let v=w=>{let I=(w-.5)*1.36*Ks;return yt(.15+.024*As(I)*(1+.1*Xo(w-.5)*2),b+.052-.03*Ec(I),r)};h(A(Od,0),e?9:16,w=>[v(w),x],.0052,.0046,{r:.0044}),h(A(Od,1),2,w=>[yt(.15,b+.008+.016*w,r),x],.0064,.0064,{r:.006})}return o()}var Kd=`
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
`;var wt={c:{value:new J(0,.02,0)},axis:{value:new Le(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function Yd(e,t={value:.02}){wt.level=t,e.then(n=>{wt.c.value.set(n.center[0],.02,n.center[1]);let o=0,a=[1,0];for(let c of n.polygon)for(let s of n.polygon){let f=s[0]-c[0],d=s[1]-c[1],u=f*f+d*d;u>o&&(o=u,a=[f,d])}wt.axis.value.set(a[0],a[1]).normalize(),wt.ready=!0}).catch(()=>{})}var ds=e=>2*Math.PI/e;function jd(e,t=wt.level.value){wt.heave.value=t-.02+.02*Math.sin(e*ds(4.3))+.008*Math.sin(e*ds(3.1)+1.3),wt.roll.value=.021*Math.sin(e*ds(4.7)+.7)+.009*Math.sin(e*ds(3.3)),wt.pitch.value=.012*Math.sin(e*ds(3.9)+2)+.005*Math.sin(e*ds(5)+.4)}function Jd(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&_d(t),a={value:t.matrixWorld.clone().invert()},c=e.onBeforeCompile;e.onBeforeCompile=s=>{c&&c.call(e,s),Object.assign(s.uniforms,{uBoatC:wt.c,uBoatAxis:wt.axis,uBoatHeave:wt.heave,uBoatRoll:wt.roll,uBoatPitch:wt.pitch,uBoatInv:a}),o&&Object.assign(s.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||(s.uniforms.uBoatSea=wt.level);let f=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";s.vertexShader=f+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?Ld:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),s.fragmentShader=f+(n?"":za+Kd)+s.fragmentShader.replace("#include <opaque_fragment>",(o?Fd:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-"+(o?"mooring":n?"rope":"hull-v482")}var{sin:rr,cos:Bc,PI:nv,abs:$s,min:Xd,max:$d}=Math,zn=(e,t,n)=>new J(e,t,n),ul=nv*2,sr={s:[-2.735,2.7],t:.446,top:.342,thick:.058},_n={t:.335,w:.083,y:[.118,.283]},ar={t:.372,w:.078,y:[.34,.418]},Rr={r:.086,top:.876,foot:-1.25},la={r:.097,top:.868,tie:.735},dl={s:.092,t:.052,foot:-1.15},Po={s:.128,w:.04,y:[.04,.116],t:.7},Zd=200,hl=150,ml=100,rv=()=>{let e=[],[t,n]=sr.s,o=29,a=t,c=Array.from({length:o},(d,u)=>.15+.062*wr(u+3)),s=Array.from({length:o-1},(d,u)=>.007+.01*wr(u+71)),f=(n-t-s.reduce((d,u)=>d+u,0))/c.reduce((d,u)=>d+u,0);return c.forEach((d,u)=>{e.push({s:a+d*f/2,w:d*f/2,k:u}),a+=d*f+(s[u]||0)}),e};function eh(e=!1){let{piece:t,bolt:n,put:o,index:a,mesh:c}=Da(zn(1,1,1),e,Zd),[s,f]=gt.centre,[d,u]=gt.axis,A=zn(d,0,u),i=zn(-u,0,d),l=zn(0,1,0),m=(g,E,b)=>zn(s+d*g-u*E,b,f+u*g+d*E),h=1;for(let g of[-1,1])t(h++,m(sr.s[0]+.035,g*_n.t,(_n.y[0]+_n.y[1])/2),m(sr.s[1]-.04,g*_n.t,(_n.y[0]+_n.y[1])/2),l,(_n.y[1]-_n.y[0])/2,_n.w,{rows:14,r:.012,dark:(E,b)=>E>.02?.62:b*g>0?.8:.92});h=10;for(let{s:g,w:E,k:b}of rv()){let r=I=>wr(b*7+I)-.5,v=sr.top-sr.thick/2+.004*r(1),w=sr.t;t(h++,m(g+.006*r(2),-w+.02*r(3),v+.003*r(4)),m(g-.006*r(2),w+.02*r(5),v-.003*r(4)),A,E,sr.thick/2,{rows:9,r:.009,dark:(I,C,Q,k)=>$s(Q)>w-.014?.5:($s(k)>.5?.5:1)*(C>0?.55:1)*(1-.3*$d(0,Xd(1,($s(Q)-.25)/.05)))})}h=50;for(let g of[-1,1]){let E=g<0?.42:-.36,b=(ar.y[0]+ar.y[1])/2;for(let[r,v]of[[sr.s[0]-.012,E-.004],[E+.004,sr.s[1]+.012]]){let w=wr(h*3)-.5;t(h++,m(r,g*ar.t+.006*w,b),m(v,g*ar.t-.006*w,b+.003*w),i,ar.w,(ar.y[1]-ar.y[0])/2,{rows:16,r:.013,dark:(C,Q)=>Q>.01?.66:1});let I=Math.round((v-r)/.85);for(let C=0;C<I;C++)n(m(r+(v-r)*(C+.5)/I+.05*(wr(h*5+C)-.5),g*ar.t,ar.y[1]-6e-4),l,h*9+C-450)}}h=60;for(let g of[-1,1])for(let E of[-1,1])t(h++,m(g*gt.end[0],E*gt.end[1],dl.foot),m(g*gt.end[0],E*gt.end[1],_n.y[0]+.004),A,dl.s,dl.t,{rows:6,r:.012,dark:(b,r,v)=>v>.52?.62:1});for(let g of[-1,1])t(h++,m(g*Po.s,-Po.t-.012*g,(Po.y[0]+Po.y[1])/2),m(g*Po.s,Po.t-.01*g,(Po.y[0]+Po.y[1])/2),A,Po.w,(Po.y[1]-Po.y[0])/2,{rows:9,r:.01,dark:(E,b,r)=>$s(r)<.44?.52:1});let x=60;for(let g of[-1,1])for(let E of[-1,1])n(m(g*(Po.s+Po.w-4e-4),E*gt.middle,.078),A.clone().multiplyScalar(g),x++);h=ml;let p=[[.01,-.006],[-.008,.01]];[-1,1].forEach((g,E)=>t(h++,m(0,g*gt.middle,Rr.foot),m(p[E][0],g*gt.middle+p[E][1],Rr.top-.02*E),A,Rr.r,Rr.r,{round:!0,taper:.045,rows:14,r:.014,dark:(b,r,v)=>{let w=(Rr.foot+Rr.top)/2+v;return w<.42&&w>.1&&r*g<0?.74:1}}));let[y,B]=gt.mooring;t(h++,m(y,B,Rr.foot),m(y-.004,B+.006,la.top),A,la.r,la.r,{round:!0,taper:.03,rows:14,r:.016,dark:(g,E,b)=>{let r=(Rr.foot+la.top)/2+b;return $s(r-la.tie+.03)<.075?.66:1}});{let E=e?40:76,b=e?5:8,r=la.r*.985+.0135*.82,v=2.62,w=Math.atan2(.48-B,2.645-y),I=[],C=0,Q=null,k=null;for(let S=0;S<=E;S++){let T=S/E,z=w-T*v*ul,L=zn(y+Bc(z)*(r+.004*rr(T*40)),B+rr(z)*(r+.004*rr(T*40)),la.tie-.003-T*v*.0135*1.92+.004*rr(z*2+1));I.push(L)}{let S=I[E],T=w-v*ul,z=zn(Bc(T),rr(T),0),L=zn(rr(T),-Bc(T),0);for(let F=1;F<=10;F++){let D=F/10;I.push(S.clone().addScaledVector(z,.016*rr(D*2.4)).addScaledVector(L,.04*rr(D*1.6)).add(zn(0,0,-.19*D*(.45+.55*D))))}}let R=[];I.forEach((S,T)=>{let z=m(S.x,S.y,S.z),L=I[Xd(T+1,I.length-1)],F=I[$d(T-1,0)],D=m(L.x,L.y,L.z).sub(m(F.x,F.y,F.z)).normalize(),_=zn(0,0,0);k=(k||l.clone()).addScaledVector(D,-(k||l).dot(D)).normalize(),_.crossVectors(D,k),Q&&(C+=z.distanceTo(Q)),Q=z;let G=T===I.length-1,U=T>I.length-3?1.22:1;for(let H=0;H<b;H++){let N=H/b*ul,P=k.clone().multiplyScalar(Bc(N)).addScaledVector(_,rr(N));R.push(o(z.clone().addScaledVector(P,.0135*(G?.55:U)),P,[C,N,0,hl],[.0135,.0135,1,T<E?.86:1]))}});for(let S=0;S+1<I.length;S++)for(let T=0;T<b;T++){let z=R[S*b+T],L=R[S*b+(T+1)%b],F=R[(S+1)*b+T],D=R[(S+1)*b+(T+1)%b];a.push(z,L,F,L,D,F)}let M=(I.length-1)*b;for(let S=1;S+1<b;S++)a.push(R[M],R[M+S+1],R[M+S])}return c()}var av=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${Zd-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.170,.165,.150),vec3(.150,.074,.034),.75*rust); return c*(1.-.66*rim);
  }
  if(id>${hl-.5}&&id<${hl+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${ml-.5}&&id<${ml+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
`;function th(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),o.uniforms.uPierSea=t,o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+H0+za+av+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-v481"}function oh(e,t){let{geometry:n}=e,{position:o,normal:a}=n.attributes;e.updateWorldMatrix(!0,!1);let c=e.matrixWorld.elements;if(Math.abs(c[1])+Math.abs(c[9])+Math.abs(c[4])+Math.abs(c[6])>.001||c[5]<=0)return;let s=1.538,f=.31,d=s+f,u=0;for(let A=0;A<o.count;A++){let i=o.getY(A)*c[5]+c[13];if(i>d||i<s-.002)continue;let l=o.getX(A)*c[0]+o.getZ(A)*c[8]+c[12],m=o.getX(A)*c[2]+o.getZ(A)*c[10]+c[14],h=s-t(l,m)+.045;if(!(h<=0||h>.61)){if(o.setY(A,o.getY(A)-h*(d-i)/(f*c[5])),a){let x=a.getX(A),p=a.getY(A)/(1+h/f),y=a.getZ(A),B=1/Math.max(1e-4,Math.sqrt(x*x+p*p+y*y));a.setXYZ(A,x*B,p*B,y*B)}u++}}return u&&(o.needsUpdate=!0,a&&(a.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),u}function nh(e,t,n,o,a,c){let s=e.position,f=e._root3q,d=o.elements,u=s.array,A=f.array;if(!(u instanceof Int16Array&&s.normalized&&A instanceof Int16Array))return()=>null;let i=s.isInterleavedBufferAttribute?s.data.stride:s.itemSize,l=s.offset||0,m=n.x/32767,h=n.y/32767,x=n.z/32767,p=d[0]/32767,y=d[5]/32767,B=d[10]/32767,g=a<=2.04?[2.04]:[1,4,8];function E(b,r,v,w,I,C,Q){for(let k=b;k<r;k++){let R=t[k],M=t[k+1];if(R===M)continue;let S=A[R*4+3]*(8/32767);if(!S)continue;let T=d[12]+A[R*4]*p,z=d[13]+A[R*4+1]*y,L=d[14]+A[R*4+2]*B,F=(A[4*R]+32768>>11)*32+(A[4*R+2]+32768>>11),D=v[F];if(!D){D=new Float64Array(2+g.length*4);for(let q=0;q<D.length;q+=2)D[q]=1/0,D[q+1]=-1/0;v[F]=D,D.number=w.push(D)-1}Q[k-b]=D.number,I[0]=Math.min(I[0],T),I[2]=Math.min(I[2],L),C[0]=Math.max(C[0],T),C[2]=Math.max(C[2],L);let _=0,G=0,U=0,H=0,N=0,P=0;for(let q=R*i+l,V=M*i+l;q<V;q+=i){let O=u[q],Y=u[q+2];_=Math.min(_,O),G=Math.max(G,O),U=Math.min(U,Y),H=Math.max(H,Y);let te=u[q+1];N=Math.min(N,te),P=Math.max(P,te)}let W=h*Math.min(1,S);D[0]=Math.min(D[0],z+N*W),D[1]=Math.max(D[1],z+P*W);for(let q=0;q<g.length;q++){let V=Math.min(S,g[q]),O=2+q*4;D[O]=Math.min(D[O],T+_*m*V),D[O+1]=Math.max(D[O+1],T+G*m*V),D[O+2]=Math.min(D[O+2],L+U*x*V),D[O+3]=Math.max(D[O+3],L+H*x*V)}}}return(b,r)=>{let v=[],w=g.map(()=>[]),I=[1/0,0,1/0],C=[-1/0,0,-1/0],Q=new Uint16Array(r-b);E(b,r,[],v,I,C,Q);for(let k of v)for(let R=0;R<g.length;R++){let M=new pt,S=2+R*4;M.min.set(k[S]-.39,k[0]-.19,k[S+2]-.39),M.max.set(k[S+1]+.39,k[1]+.02,k[S+3]+.39),w[R].push(M)}return{min:I,max:C,groups:w,knobs:c,tileOf:Q}}}function rh(e,t,n,o=()=>null,a=()=>[],c=null,s=()=>null,f=()=>null){let d=new nt,u=new po,A=[],i=new nt,l=new po,m=new J,h=new Le,x=0,p=zi(new nt);function y(){for(;A.length;)A.pop().isolaOccluded=!1}function B(r,v=!1){if(c)for(let w of c.bodies)w.mesh.isolaRanges=!v&&r>0&&w.shown?.[r-1]||null;for(let w of t)w.mesh.isolaRanges=r>0&&w.runs?.[r-1]?.live?w.runs[r-1]:null}let g=e.onBeforeRender,E=e.onAfterShadows,b=e.onAfterRender;return e.onBeforeRender=function(r,v,w){g.apply(this,arguments),x++;let I=n.bladeView!==!1&&!n.lodRangeOff&&w.isPerspectiveCamera&&!w.isArrayCamera;I&&u.setFromProjectionMatrix(d.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse));let C=I&&n.houseHides!==!1?o(w):null,Q=I&&n.bankHides!==!1?f(w):null,k=Q?C?{hides:S=>Q.hides(S)||C.hides(S)}:Q:C,R=I&&c?s(w):null;for(let S of t){let{mesh:T,c:z,width:L}=S;if(!z.cells)continue;let F=(S.runs||=[])[x-1]||={starts:new Int32Array(z.cells.first.length),counts:new Int32Array(z.cells.first.length),count:0,live:!1};F.live=!n.lodRangeOff,!(!F.live||!T.visible||T.isolaOccluded)&&(DA(S,z.cells.groups[L],I&&T.frustumCulled?u:null,T.frustumCulled?k:null,F),!F.count&&I&&T.frustumCulled&&(T.isolaOccluded=!0,A.push(T)))}let M=null;if(c)for(let S of c.bodies){let{mesh:T}=S,z=S.shown||=[];I&&S.frame&&S.frame!==M&&(M=S.frame,l.setFromProjectionMatrix(i.copy(S.frame).invert().premultiply(d)),r?.getDrawingBufferSize&&n.roomLevels!==!1?(m.setFromMatrixPosition(w.matrixWorld).applyMatrix4(S.frame),m.grain=_A.px/(.5*w.projectionMatrix.elements[5]*r.getDrawingBufferSize(h).y)):m.grain=0),I&&T.userData.early&&T.visible&&T.onBeforeRender(r,v,w);let L=I&&n.bodyRuns!==!1&&T.visible&&!T.isolaOccluded?c.pass(S,x-1,S.frame?l:u,S.indoors?R:S.house&&C?.solid?n.houseSelf===!1?null:C.self||null:C,S.frame?m:null):null;z[x-1]=L,L&&!L.count&&!T.children.length&&(T.isolaOccluded=!0,A.push(T))}if(C?.solid)for(let{mesh:S,drift:T}of a())S.visible&&!S.isolaOccluded&&S.geometry.boundingBox&&C.hides(p.local(S,T))&&(S.isolaOccluded=!0,A.push(S));B(x,!0)},e.onAfterShadows=function(){y(),B(x),E&&E.apply(this,arguments)},e.onAfterRender=function(){b&&b.apply(this,arguments),x=Math.max(0,x-1),B(x)},()=>{y(),x=0,B(0)}}var sv=.35,iv=.7,Zs={top:7.75,fall:.812,ridge:-3.52};function cv(e=0){let t=sv+e,[n,o]=xt.x,[a,c]=xt.z,s=Math.SQRT1_2,f=Math.hypot(1,Zs.fall),d=[[1,0,0,o-t],[-1,0,0,-n-t],[0,0,1,c-t],[0,0,-1,-a-t],[0,-1,0,-.05]];for(let u of[1,-1])for(let A of[1,-1]){let i=u>0?o-t:n+t,l=A>0?c-t:a+t;d.push([u*s,0,A*s,s*(u*i+A*l-iv)])}for(let u of[1,-1])d.push([0,1/f,u*Zs.fall/f,(Zs.top-1.3*e+u*Zs.fall*Zs.ridge)/f]);return d}var lv=.55;function pl(e,t=0){let n=t?null:pl(e,lv),o=new vr().setFromMatrix4(e),a=new J().setFromMatrixPosition(e),c=new J,s=cv(t).map(([y,B,g,E])=>(c.set(y,B,g).applyMatrix3(o),[c.x,c.y,c.z,E+c.dot(a)])),f=s.length,d=new Float64Array(f),u=Float64Array.from(s.flat()),A=e.clone().invert(),i=0,l=0,m=0;function h(y){if(c.copy(y).applyMatrix4(A),c.x>xt.x[0]-.1&&c.x<xt.x[1]+.1&&c.z>xt.z[0]-.1&&c.z<xt.z[1]+.1)return!1;n?.from(y),i=y.x,l=y.y,m=y.z;for(let B=0;B<f;B++)d[B]=s[B][0]*i+s[B][1]*l+s[B][2]*m-s[B][3];return!0}function x(y,B,g){let E=0,b=1;for(let r=0,v=0;r<f;r++,v+=4){let w=d[r],I=u[v]*y+u[v+1]*B+u[v+2]*g-u[v+3];if(w>0){if(I>=0)return!1;let C=w/(w-I);C>E&&(E=C)}else if(I>0){let C=w/(w-I);C<b&&(b=C)}if(E>=b)return!1}return!0}function p({min:y,max:B}){if(!x((y.x+B.x)/2,(y.y+B.y)/2,(y.z+B.z)/2))return!1;for(let g=0;g<8;g++)if(!x(g&1?B.x:y.x,g&2?B.y:y.y,g&4?B.z:y.z))return!1;return!0}return{from:h,hides:p,through:x,solid:!0,self:n}}var ei=-3.52,ah=.812,Ic=.28,fv=.015,{abs:Av,floor:sh,max:uv,min:ih,round:ch}=Math;function dv(e){let t=xt.x[0]+.12,n=xt.x[1]-.12,o=ih(ei-xt.z[0],xt.z[1]-ei)-.12,a=ch((n-t)/Ic),c=ch((o-.06)/Ic),s=new J,f=[],d=[],u=[0,1].map(()=>new Float32Array((a+1)*(c+1)).fill(1/0));for(let[A,i]of e)for(let l=0;l<A.count;l++){s.fromBufferAttribute(A,l).applyMatrix4(i);let m=Av(s.z-ei),h=sh((s.x-t)/Ic),x=sh((m-.06)/Ic),p=s.y+ah*m,y=u[s.z>ei?1:0];for(let B of[h,h+1])for(let g of[x,x+1])B>=0&&B<=a&&g>=0&&g<=c&&(y[g*(a+1)+B]=ih(y[g*(a+1)+B],p))}return u.forEach((A,i)=>{let l=f.length/3,m=0;for(let h of A)h<1/0&&(m=uv(m,h));if(m)for(let h=0;h<=c;h++)for(let x=0;x<=a;x++){let p=A[h*(a+1)+x],y=.06+(o-.06)*h/c;if(f.push(t+(n-t)*x/a,(p<1/0?p:m-.25)-ah*y-fv,ei+(i?y:-y)),x&&h){let B=l+h*(a+1)+x;d.push(B,B-1,B-a-1,B-1,B-a-2,B-a-1)}}}),{pos:f,index:d}}function lh(e,t,n){let o=new nt().copy(n.matrixWorld).invert(),a=[];e.traverse(u=>{let A=u.material?.name,i=u.isMesh&&u.geometry.attributes.position;i&&(A===t.materials.roofPaint1||A===t.materials.roofPaint2)&&(i.array||i.data?.array)&&(u.updateWorldMatrix(!0,!1),a.push([i,o.clone().multiply(u.matrixWorld)]))});let{pos:c,index:s}=dv(a);if(!s.length)return null;let f=new at;f.setAttribute("position",new ze(c,3)),f.setAttribute("normal",new ze(c.map((u,A)=>A%3===1?1:0),3)),f.setIndex(s);let d=new Ie(f,new it({color:3809557,side:lt}));return d.name="The boards under the tiles",d.userData.houseWarp=d.userData.keepPainted=!0,n.add(d),d}var gl=128,dh=2400,fh=2;function hv(e,t=dh){let n=e.geometry,o=n?.attributes.position,a=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(a)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var mv=new nt;function Ah(e,t,n,o=e.geometry.attributes.position,a=null){let c=(a?mv.multiplyMatrices(a,e.matrixWorld):e.matrixWorld).elements,s=t?t.length:o.count,f=o.isInterleavedBufferAttribute?o.data.array:o.array,d=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,u=o.offset||0,A=o.normalized?f instanceof Int16Array?1/32767:f instanceof Uint16Array?1/65535:f instanceof Int8Array?1/127:1/255:1,i=[];for(let l=0;l<s;l+=gl*3){let m=new pt,{min:h,max:x}=m;for(let p=l,y=Math.min(s,l+gl*3);p<y;p++){let B=(t?t[p]:p)*d+u,g=f[B]*A,E=f[B+1]*A,b=f[B+2]*A,r=c[0]*g+c[4]*E+c[8]*b+c[12],v=c[1]*g+c[5]*E+c[9]*b+c[13],w=c[2]*g+c[6]*E+c[10]*b+c[14];r<h.x&&(h.x=r),r>x.x&&(x.x=r),v<h.y&&(h.y=v),v>x.y&&(x.y=v),w<h.z&&(h.z=w),w>x.z&&(x.z=w)}i.push(m.expandByScalar(n))}return i}function hh(){let e=[],t=new WeakSet,n=[],o={};function a(u,A=.02,i=!1){if(t.has(u)||!hv(u,i?1:dh))return null;t.add(u),u.updateWorldMatrix(!0,!1);let l=u.geometry,m=new Map,h=u.matrixWorld.clone(),x=i?.isMatrix4?n.find(y=>y.equals(i))||n[n.push(i.clone())-1]:null;for(let y of new Set([l.index,u.userData.lod?.near,u.userData.lod?.far,...(u.userData.lod?.fine||[]).map(B=>B.index)])){if(y===void 0||y&&!y.array)continue;let B=Ah(u,y?y.array:null,A,void 0,x),g=new pt;for(let E of B)g.union(E),x&&(E.room=!0,E.slack=Math.max(0,A-.02));m.set(y||o,{boxes:B,all:g,bytes:y?y.array.BYTES_PER_ELEMENT:1,count:y?y.count:l.attributes.position.count})}let p={mesh:u,g:l,at:h,levels:m,runs:[],stray:A,indoors:!!i,frame:x,house:!!u.userData.houseWarp,own:u.onBeforeRender!==ka.prototype.onBeforeRender&&!u.userData.early,most:Math.max(...[...m.values()].map(y=>y.boxes.length))};return e.push(p),p}function c(u,A=null){let i=e.find(x=>x.mesh===u),l=u.userData.lod,m=u.geometry.attributes.position;if(!i||!l||!i.at.equals(u.matrixWorld))return;let h=A?{array:A,itemSize:3,count:A.length/3}:m;if(h.isInterleavedBufferAttribute?h.data.array:h.array){for(let x of[l.near,l.far,...(l.fine||[]).map(p=>p.index)])if(x?.array&&!i.levels.has(x)){let p=Ah(u,x.array,i.stray,h,i.frame),y=new pt;for(let B of p)y.union(B),i.frame&&(B.room=!0,B.slack=Math.max(0,i.stray-.02));i.levels.set(x,{boxes:p,all:y,bytes:x.array.BYTES_PER_ELEMENT,count:x.count}),p.length>i.most&&(i.most=p.length,i.runs.length=0)}}}function s(u,A,{whole:i,ranges:l,boxes:m,levels:h},x){let p=e.find(g=>g.mesh===u);if(!p||!p.frame||p.own||!p.levels.has(u.geometry.index))return!1;let y=[],B=new pt;for(let g=0;g<m.length;g+=6){let E=new pt;E.min.fromArray(m,g),E.max.fromArray(m,g+3),E.expandByScalar(p.stray),E.room=!0,E.slack=Math.max(0,p.stray-.02),y.push(E),B.union(E)}return p.levels.set(A,{boxes:y,all:B,bytes:A.array.BYTES_PER_ELEMENT,count:i,ranges:l,levels:h,errors:x}),y.length>p.most&&(p.most=y.length,p.runs.length=0),u.geometry.setIndex(A),u.geometry.setDrawRange(0,i),!0}let f={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function d(u,A,i,l,m=null){let{mesh:h,g:x,at:p}=u,y=h.geometry===x?u.levels.get(x.index||o):null;if(!y||!h.frustumCulled||!p.equals(h.matrixWorld))return null;let{boxes:B,bytes:g,count:E}=y,b=u.runs[A]||={starts:new Int32Array(u.most),counts:new Int32Array(u.most),count:0,drawn:0};if(b.count=b.drawn=0,!i.intersectsBox(y.all))return b;if(u.own)return B.some(k=>i.intersectsBox(k)&&!(l&&l.hides(k)))?null:f;if(y.ranges){let{ranges:k,levels:R,errors:M}=y,S=0,T=-1;for(let z=0;z<B.length;z++){let L=B[z];if(!i.intersectsBox(L)||l&&l.hides(L))continue;let F=0;if(m){let G=Math.max(L.min.x-m.x,0,m.x-L.max.x),U=Math.max(L.min.y-m.y,0,m.y-L.max.y),H=Math.max(L.min.z-m.z,0,m.z-L.max.z),N=Math.sqrt(G*G+U*U+H*H)*m.grain;for(;F<M.length&&M[F]<=N;)F++}let D=k[(z*R+F)*2],_=k[(z*R+F)*2+1];_&&(D===T?b.counts[S-1]+=_:(b.starts[S]=D*g,b.counts[S++]=_),T=D+_,b.drawn+=_)}return b.count=S,b}let r=Math.max(0,x.drawRange.start),v=Math.min(E,r+x.drawRange.count),w=gl*3,I=0,C=-fh-2,Q=0;for(let k=Math.floor(r/w),R=Math.min(B.length,Math.ceil(v/w));k<R;k++){if(!i.intersectsBox(B[k])||l&&l.hides(B[k]))continue;let M=Math.max(r,k*w),S=Math.min(v,(k+1)*w);I&&k-C<=fh+1?b.counts[I-1]+=S-Q:(b.starts[I]=M*g,b.counts[I++]=S-M),C=k,Q=S}b.count=I;for(let k=0;k<I;k++)b.drawn+=b.counts[k];return b}return{add:a,has:u=>e.some(A=>A.mesh===u),levelsOf:c,graded:s,pass:d,bodies:e}}var uh={"Kitchen wildflowers":.6,path_shale:.3,"East bank":.05,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Cc(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(uh[e.name])return uh[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.32:n===t.materials.pier||n==="WEB_island_mat"?.15:0}var pv=(e,t,n)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)+2*n;function mh(e,t,n){let o=new e.Vector3,a=new e.Vector3,c=new Map,s=n.onBeforeRender;n.onBeforeRender=function(u,A,i,l){s.call(this,u,A,i,l),o.setFromMatrixPosition(i.matrixWorld),c.clear()};let f=u=>{let A=c.get(u);if(A===void 0){let i=u.boundingSphere||u.geometry.boundingSphere;A=i?pv(o,a.copy(i.center).applyMatrix4(u.matrixWorld),i.radius*u.matrixWorld.getMaxScaleOnAxis()):1/0,c.set(u,A)}return A},d=(u,A)=>{if(u.groupOrder!==A.groupOrder)return u.groupOrder-A.groupOrder;if(u.renderOrder!==A.renderOrder)return u.renderOrder-A.renderOrder;let i=f(u.object),l=f(A.object);return i===l?u.material.id-A.material.id||u.id-A.id:i<l?-1:1};return t.setOpaqueSort(d),d}var{abs:Sc,atan2:Mc,ceil:ph,cos:vl,floor:ti,max:hs,min:gv,PI:xl,sin:yl,sqrt:gh}=Math,Qc=(e,t)=>gh(e*e+t*t),Go=300,kr=.5,vv=84,oi=ph(vv/kr),xv=.06,yv=.1,wl=.06;function vh(e,t=.02){let{N:n,x0:o,z0:a,cw:c,ch:s,h:f}=e,d=new Float32Array(Go*oi),u=new Float32Array(Go),A=NaN,i=0,l=0,m=0,h=2*xl/Go,x=0,p=!0,y=(E,b)=>{let r=ti((E-o)/c-.5),v=ti((b-a)/s-.5);if(r<0||v<0||r>=n-1||v>=n-1)return-9;let w=v*n+r;return gv(f[w],f[w+1],f[w+n],f[w+n+1])};function B(E){if(!(E.y<t-.2))return!1;if(Sc(E.x-A)+Sc(E.y-i)+Sc(E.z-l)<wl)return!0;A=E.x,i=E.y,l=E.z;let b=o+n*c,r=a+n*s;if(x=ti(Qc(hs(o-A,0,A-b),hs(a-l,0,l-r))/kr)*kr,p=x<4,m=-xl,h=2*xl/Go,!p){let v=Mc((a+r)/2-l,(o+b)/2-A),w=vl(v),I=yl(v),C=0;for(let Q of[o-A,b-A])for(let k of[a-l,r-l])C=hs(C,Sc(Mc(w*k-I*Q,w*Q+I*k)));m=v-C,h=2*C/(Go-1)}for(let v=0;v<Go;v++){let w=vl(m+v*h),I=yl(m+v*h),C=-1/0,Q=!0;u[v]=0;for(let k=0,R=v*oi;k<oi;k++,R++){let M=y(A+w*(x+(k+.5)*kr),l+I*(x+(k+.5)*kr));M<t+xv?(C=-1/0,Q=!1):(C=hs(C,(M-yv-i)/(x+(k+1)*kr)),Q&&p&&(u[v]=x+(k+1)*kr)),d[R]=C}}return!0}function g({min:E,max:b}){let r=hs(E.x-A,0,A-b.x),v=hs(E.z-l,0,l-b.z),w=Qc(r,v)-wl,I=ti((w-x)/kr)-2;if(I<0||I>=oi)return!1;let C=(E.x+b.x)/2-A,Q=(E.z+b.z)/2-l,k=Mc(Q,C),R=Qc(b.x-E.x,b.z-E.z)/2,M=Qc(C,Q);if(M<2*R)return!1;let S=R/gh(M*M-R*R),T=M+R,z=(b.y-i+wl)/w,L=p?k-m:Mc(yl(k-m-h*Go/2),vl(k-m-h*Go/2))+h*Go/2,F=ti((L-S)/h)-1,D=ph((L+S)/h)+1;if(!p&&(F<0||D>=Go))return!1;for(let _=F;_<=D;_++){let G=(_%Go+Go)%Go;if(!(d[G*oi+I]>z)||u[G]&&T>u[G]-1)return!1}return!0}return{from:B,hides:g}}var xh=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],wv=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],Ev=[7,4,9,9,4,11,4,0,11,11,0,13],Rc=[xh,wv,Ev];function yh(e,t){let n=0,o=e.length*16;for(;n<o;){let a=n+o>>1;e[a>>4]>t?o=a:n=a+1}return n*3}function wh(e,t,n){let o=e.index.array,a=o.length/48;if(!a||a>65536||!Number.isInteger(a))return null;let c=new Uint32Array(a),s=new Float32Array(a);for(let l=0;l<a;l++){let m=l*48,h=o[m];for(let p=1;p<48;p++)if(o[m+p]!==h+xh[p])return null;let x=Math.min(4095,Math.max(0,t(h)*4096|0));c[l]=x<<16|l}c.sort();for(let l=0;l<a;l++)s[l]=t(o[(c[l]&65535)*48]);let f=yh(s,n),d=f/48,u=[],A=0;for(let l of Rc)u.push(A),A+=d*l.length;let i=new o.constructor(A);for(let l=0;l<d;l++){let m=o[(c[l]&65535)*48];Rc.forEach((h,x)=>{for(let p=0;p<h.length;p++)i[u[x]+l*h.length+p]=m+h[p]})}return e.setIndex(new e.index.constructor(i,1)),{split:f,seeds:s,at:u}}function El(e,{split:t,seeds:n,at:o},a,c,s){let f=yh(n,a)/48,d=s?2:Math.min(2,Math.floor(c)),u=Rc[d].length,A=d<2&&f*48===t?Math.floor(f*(c-d)):0;e.setDrawRange(o[d]+A*u,(f-A)*u+(A?A*Rc[d+1].length:0))}function Eh(e,t){let n=e.index.array,o=n.length/3,a=new Float32Array(o);for(let A=0;A<o;A++)a[A]=t(n[A*3]);let c=4096,s=new Uint32Array(c+1),f=A=>Math.min(c-1,Math.max(0,A*c|0));for(let A=0;A<o;A++)s[f(a[A])+1]++;for(let A=0;A<c;A++)s[A+1]+=s[A];let d=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),u=new Float32Array(o);for(let A=0;A<o;A++){let i=s[f(a[A])]++;d[i*3]=n[A*3],d[i*3+1]=n[A*3+1],d[i*3+2]=n[A*3+2],u[i]=a[A]}return e.setIndex(new Ue(d,1)),u}var bh=(e,t)=>{let n=0,o=e.length;for(;n<o;){let a=n+o>>1;e[a]>t?o=a:n=a+1}return n*3},ms=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function Bh({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:a=null}){let c={uLeafKeep:{value:e},uLeafScale:{value:n}},s=null,f=null,d=e,u=n,A=null,i=0;function l(x,p,y=!1){let B=x.geometry.index.count;if(A=y?wh(x.geometry,p,e):null,f=A?null:Eh(x.geometry,p),s=x,m(d,u),A){let g=null,E=x.geometry;x.onBeforeShadow=()=>{g={...E.drawRange},El(E,A,d,1,!0)},x.onAfterShadow=()=>{g&&E.setDrawRange(g.start,g.count),g=null}}console.info(`leaf cards: ${B/3} triangles sorted by seed; the main pass draws ${(x.geometry.drawRange.count/B*100).toFixed(0)} %`)}function m(x,p,y=!1){c.uLeafKeep.value=x,c.uLeafScale.value=p,A?El(s.geometry,A,x,i,y):s&&s.geometry.setDrawRange(0,bh(f,x))}function h(x,p=0){if(i=a?ms(10,17,x)+ms(18,30,x):ms(Math.max(10,.017*p),Math.max(18,.034*p),x)+ms(Math.max(28,.049*p),Math.max(52,.096*p),x),a){let y=ms(a.from,a.to,x);d=e+(a.keep-e)*y,u=Math.min(Math.sqrt(.76/d),n)}return d}return{uniforms:c,attach:l,update:h,main:()=>m(d,u),mirror:()=>m(Math.min(t,d*(t/e)),a?u:o,!0),keep:e}}function Ih({near:e=1,far:t=.3,from:n=40,to:o=90}){let a=[];function c(f,d){let u=Eh(f.geometry,d);f.geometry.computeBoundingSphere(),a.push({o:f,seeds:u})}function s(f){for(let{o:d,seeds:u}of a){let A=d.geometry.boundingSphere.center.clone().applyMatrix4(d.matrixWorld),i=Math.hypot(f.position.x-A.x,f.position.z-A.z)-d.geometry.boundingSphere.radius*d.getWorldScale(new J).x;d.geometry.setDrawRange(0,bh(u,e+(t-e)*ms(n,o,i)))}}return{attach:c,update:s}}var Ch=!1;function ir(e){Ch||(Ch=!0,ro({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function Sh(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function Mh(e){addEventListener("error",()=>{Sh()&&ir("The island could not load.")}),addEventListener("unhandledrejection",()=>{Sh()&&ir("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),ir("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function Qh(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}var _t={uniform:{value:new J(0,0,-1)},reach:5.4,step:.6,on:!0,sync:!1,whole:!1},bv=_t.step.toFixed(2),Bv=10,bl=8,$o=36,An=12,Iv=e=>e!==0&&(e&1)===0,Th=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,Dh=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function zh(e,t,n,o,a,c){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let s=o+Math.min(e.getY(t),e.getY(t+1))*c.y-a;if(!(s>.05&&s<.8))return 0;for(let f=t;f<t+2;f++)e.setY(f,e.getY(f)-(s+.02)/c.y);return s}function _h(e,t,n){let o=a=>Math.max(-32767,Math.min(32767,Math.round(a)));for(let a=0;a<t.length;a++){let c=3*(t[a]+n[a]-2),s=c+3,f=c-6,d=c-3,u=0,A=0;for(let l=0;l<3;l++){let m=e[c+l]+e[s+l]-e[f+l]-e[d+l],h=e[s+l]-e[c+l];u+=m*m/4,A+=h*h}let i=Math.min(.8,.9*Math.sqrt(A)/Math.max(1,Math.sqrt(u)));for(let l=0;l<3;l++){let m=(e[c+l]+e[s+l])/2,h=m+i*(m-(e[f+l]+e[d+l])/2),x=.03*(e[s+l]-e[c+l]);e[c+l]=o(h-x),e[s+l]=o(h+x)}}}function Cv(e,t,n,o){let a=n.length/4,c=0,s=i=>{for(let l=0;l<a;)Iv(n[l*4+3])?((e[(l+6)*3+1]||e[(l+7)*3+1])&&i(l),l+=bl):l++};s(()=>c++);let f=new Int16Array(c*$o),d=new Uint8Array(c*An),u=new Float32Array(c),A=0;return s(i=>{let l=A*$o,m=A*An;for(let h=i;h<i+bl;h++)f[l++]=e[h*3],f[l++]=e[h*3+1],f[l++]=e[h*3+2],f[l++]=h-i&1?h-i===1?o[i]-32768:0:Math.round(t[h*4+3]*32767/255);for(let h=0;h<4;h++)f[l++]=n[i*4+h];for(let h=i;h<i+bl;h+=2)for(let x=0;x<3;x++)d[m++]=t[h*4+x]+t[h*4+4+x]+1>>1;u[A++]=o[i]/65535}),{count:c,shape:f,tint:d,own:u}}var Lh="swA swB swC swD swE swF swG swH".split(" "),Fh=`
  uniform vec3 uSward;
  #ifdef SWARD
  uniform vec3 uRootC, uRootH; attribute vec4 _root3q;
  attribute vec4 ${Lh.join(", ")}, swT0, swT1, swT2;
  vec3 swPos, swTint; vec4 _height4; float _phase;
  #define position swPos


  void swardPoint() {
    float t = float(gl_VertexID >> 1) / float(SWARD), u = 1. - t, at = 3. * t, off = distance(cameraPosition.xz, uRootC.xz + uRootH.xz * _root3q.xz), far = sqrt(max(uSward.z, .01)) - ${bv}, away = smoothstep(.66 * far, far, off);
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
`,Hh=`
  #ifdef BLADE_NEAR
  { vec2 off = _root - uSward.xy; bool here = dot(off, off) < uSward.z && mod(floor(_root3q.w * 32767. + .5), 2.) < .5 && uMirror < .5;
    #ifdef SWARD
    here = !here;
    #endif
    if (here) transformed.xyz = vec3(0., -1.0e4, 0.); }
  #endif
`;function Sv(e,t,n,o){let a=l=>{let m=Math.sin(n*917.3+l*78.2)*43758.5;return m-Math.floor(m)},c=1.5*(a(1)-.5),s=Math.cos(c)*(.78+.18*a(2)),f=Math.sin(c)*(.78+.18*a(2)),d=6.2832*a(3),u=.08+.11*a(4),A=.74+.24*a(5);for(let l=t;l<t+32;l+=4){let m=e[l],h=e[l+2];e[l]=s*m+f*h,e[l+1]*=A,e[l+2]=s*h-f*m}e[t+15]=32767;let i=(l,m)=>{e[t+l]=Math.max(-32767,Math.min(32767,e[t+l]+m/o[l-32]))};i(32,u*Math.cos(d)),i(33,-.012),i(34,u*Math.sin(d))}function Mv(e,t,n){let o=.8+.09*(n*13.7%1);for(let a=t;a<t+An;a++)e[a]=Math.round(e[a]*(a%3===(t+2)%3?Math.min(1,o+.07):o))}var Rh=3,un=12,Uo=1.2,Qv=.9,Rv=(e,t)=>e*e+t*t<Uo*Uo?0:1+Math.min(un-1,Math.floor((Math.atan2(t,e)/Math.PI+1)*un/2)),cr=[2,3],kv=e=>e<cr[0]?0:e<cr[1]?1:2,kh=(e,t)=>e<0?0:e===0?Uo:e>cr.length?t:cr[e-1],Tv=(e,t,n=Uo)=>[e,e+1].flatMap(o=>{let a=(o*2/un-1)*Math.PI;return[n*Math.cos(Math.PI/un),t/Math.cos(Math.PI/un)].map(c=>[c*Math.cos(a),c*Math.sin(a)])}),Dv=[[-Uo,-Uo],[-Uo,Uo],[Uo,-Uo],[Uo,Uo]];function zv(e,t,n,o,a,c,s,f=Uo){let d=t<0?Dv:Tv(t,a,f);return e.every(({normal:u,constant:A})=>d.some(([i,l])=>u.x*(n+i)+u.z*(o+l)+Math.max(u.y*c,u.y*s)+A>-Qv))}function Nh(e,t,{pairs:n=10,reach:o=_t.reach,thick:a=!1,sync:c=!1}={}){_t.reach=o,_t.sync=c;let s=e.getContext(),f=new nt,d=new po,u=new Map,A=new Le(1e6,1e6),i=null,l=null,m=0,h=[],x=[],p=[],y,B,g=!0,E=0,b=0,r=[];function v(R){let M=[],S=new Ue(new Float32Array(n*6),3);m=R;for(let z=2;z<n*2;z+=2)M.push(z-2,z-1,z,z-1,z+1,z);y=new w0(new Int16Array(R*$o),$o),B=new w0(new Uint8Array(R*An),An);for(let z of[y,B])z.setUsage(wi);let T=new aA(M,1);return Array.from({length:un+1},()=>Array.from({length:cr.length+1},()=>{let z=new yA;return z.setIndex(T),z.setAttribute("position",S),z.boundingSphere=new eo,w(z,0,0),z}))}function w(R,M,S){let T=M*$o,z=M*An;R.instanceCount=S,R.userData.from=M,R.userData.filled=b,Lh.forEach((L,F)=>R.setAttribute(L,new On(y,4,T+F*4,!0))),R.setAttribute("_root3q",new On(y,4,T+32,!0));for(let L=0;L<3;L++)R.setAttribute("swT"+L,new On(B,4,z+L*4,!0))}function I(R){return l||(l=R.clone(),l.onBeforeCompile=R.onBeforeCompile,Object.hasOwn(R,"customProgramCacheKey")&&(l.customProgramCacheKey=R.customProgramCacheKey),l.defines={...R.defines,SWARD:n-1},l.name=(R.name||"blade")+" sward",l)}function C(R){let M=R.mesh.geometry,S=M.attributes,T=S.position.count,z=[S.position,S.color,S._root3q,S._phase].map(U=>e.isolaAttributes.get(U)?.buffer);if(z.some(U=>!U))return null;let L=[T*6,T*4,T*8,T*2],F=L.reduce((U,H)=>U+H),D=s.createBuffer(),_=0;s.bindBuffer(s.COPY_WRITE_BUFFER,D),s.bufferData(s.COPY_WRITE_BUFFER,F,s.STREAM_READ),z.forEach((U,H)=>{s.bindBuffer(s.COPY_READ_BUFFER,U),s.copyBufferSubData(s.COPY_READ_BUFFER,s.COPY_WRITE_BUFFER,0,_,L[H]),_+=L[H]}),s.bindBuffer(s.COPY_READ_BUFFER,null),s.bindBuffer(s.COPY_WRITE_BUFFER,null);let G=_t.sync?null:s.fenceSync(s.SYNC_GPU_COMMANDS_COMPLETE,0);return s.flush(),{buffer:D,wait:G,n:T,total:F,seen:E,blades:null}}function Q(R){if(R.blades)return!0;if(R.wait){let T=s.clientWaitSync(R.wait,0,0);if(T!==s.ALREADY_SIGNALED&&T!==s.CONDITION_SATISFIED)return!1;s.deleteSync(R.wait)}let M=new ArrayBuffer(R.total),S=R.n;return s.bindBuffer(s.COPY_READ_BUFFER,R.buffer),s.getBufferSubData(s.COPY_READ_BUFFER,0,new Uint8Array(M)),s.bindBuffer(s.COPY_READ_BUFFER,null),s.deleteBuffer(R.buffer),R.buffer=R.wait=null,R.blades=Cv(new Int16Array(M,0,S*3),new Uint8Array(M,S*6,S*4),new Int16Array(M,S*10,S*4),new Uint16Array(M,S*18,S)),g=!0,!0}function k(R,M,S){let T=t.c.value,z=t.h.value,L=[z.x/32767,z.y/32767,z.z/32767],F=_t.reach*_t.reach,D=Math.ceil(_t.reach*3),_=Array.from({length:(un+1)*D},()=>[]),G=0,U=0;if(S.forEach(({blades:N},P)=>{for(let W=0;W<N.count;W++){let q=W*$o+32,V=T.x+L[0]*N.shape[q]-R,O=T.z+L[2]*N.shape[q+2]-M,Y=V*V+O*O;if(Y>=F)continue;let te=Math.sqrt(Y);N.own[W]<=Math.max(Di(Math.max(0,te-1)),Di(te),Di(te+1))+1e-4&&(_[Rv(V,O)*D+Math.floor(te*3)].push(P*65536+W),G+=a?2:1)}}),G>m){for(let N of r.flat())N.dispose();r=v(Math.ceil(G*1.35)),i.children.forEach((N,P)=>{N.geometry=r[P][0]})}let H=cr.length+1;b++,p=Array((un+1)*H+1).fill(0),h=Array((un+1)*H).fill(1e9),x=Array((un+1)*H).fill(-1e9);for(let N=0;N<_.length;N++){let P=N%D,W=Math.floor(N/D)*H+kv((P+.5)/3);(P===0||P===cr[0]*3||P===cr[1]*3)&&(p[W]=U);for(let q of _[N]){let V=S[q>>>16].blades,O=q&65535,Y=T.y+L[1]*V.shape[O*$o+33];Y<h[W]&&(h[W]=Y),Y>x[W]&&(x[W]=Y);for(let te=0;te<=+a;te++)y.array.set(V.shape.subarray(O*$o,(O+1)*$o),U*$o),B.array.set(V.tint.subarray(O*An,(O+1)*An),U*An),te&&(Sv(y.array,U*$o,V.own[O],L),Mv(B.array,U*An,V.own[O])),U++}}for(let[N,P]of[[y,$o],[B,An]])N.clearUpdateRanges(),N.addUpdateRange(0,G*P),N.needsUpdate=!0;p[(un+1)*H]=G,A.set(R,M),g=!1}return{get mesh(){return i},held:u,state:_t,material:I,update(R){let M=_t.uniform.value,S=nn[0];if(!S?.near||!S.mesh.parent)return;if(!i){i=new Wt,i.name="near_sward",i.matrixAutoUpdate=!1,i.matrix.copy(S.mesh.matrix),S.mesh.parent.add(i),r=v(1024);for(let[N]of r){let P=new Ie(N,I(S.near));P.name="near_sward",P.renderOrder=-1,P.castShadow=P.frustumCulled=P.matrixAutoUpdate=!1,P.raycast=()=>{},P.layers.set(Rh),i.add(P)}i.updateMatrixWorld(!0)}l.clippingPlanes!==S.near.clippingPlanes&&(l.clippingPlanes=S.near.clippingPlanes,l.clipIntersection=S.near.clipIntersection,l.needsUpdate=!0),E++;let{x:T,y:z,z:L}=R.position,F=_t.reach+_t.step,D=[],_=_t.on,G=!1;if(_t.on)for(let N of nn){let{min:P,max:W}=N.c,q=Math.max(P[0]-T,0,T-W[0]),V=Math.max(P[1]-z,0,z-W[1]),O=Math.max(P[2]-L,0,L-W[2]);if(q*q+V*V+O*O>F*F)continue;G=!0;let Y=u.get(N);if(!Y){if(Y=C(N),!Y){_=!1;continue}u.set(N,Y)}Y.seen=E,Q(Y)?D.push(Y):_=!1}let U=Math.hypot(T-A.x,L-A.y);if(_&&G&&(g||U>_t.step)){k(T,L,D);for(let[N,P]of u)u.size>Bv&&P.seen!==E&&P.blades&&u.delete(N)}let H=_t.on&&G&&Math.hypot(T-A.x,L-A.y)<1.2&&p.at(-1)>0;if(M.set(A.x,A.y,H?_t.reach*_t.reach:-1),i.visible=H,H){R.layers.enable(Rh),R.updateMatrixWorld(),d.setFromProjectionMatrix(f.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse));let N=cr.length+1;i.children.forEach((P,W)=>{let q=-1,V=0;for(let ee=0,ae=W*N;ee<N;ee++,ae++)p[ae+1]>p[ae]&&(_t.whole||zv(d.planes,W-1,A.x,A.y,kh(ee+1,_t.reach),h[ae]-.05,x[ae],kh(ee,_t.reach)))&&(q<0&&(q=ee),V=ee);if(P.visible=q>=0,!P.visible)return;let O=r[W][q],Y=p[W*N+q],te=p[W*N+V+1]-Y;(O.userData.from!==Y||O.userData.filled!==b)&&w(O,Y,te),O.instanceCount=te,P.geometry=O})}}}}var _v=2.823529411764706,Lv=2,Fv=130,Bl=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function Ph(e,t,n=0,o=65536){let{nb:a,cnt:c,pat:s,root:f,phase:d,pos:u,hf:A,col:i}=e,l=new Uint32Array(a+1),m=new Map,h=new Map;for(let b=0;b<a;b++)l[b+1]=l[b]+c[b];let x=b=>s[b]*16+c[b],p=(b,r)=>(b+512)*1024+r+512,y=b=>[f[b*3]*1,f[b*3+2]*.68];for(let b=0;b<a;b++)if(d[b]<t){let[r,v]=y(b),w=p(Math.floor(r/256),Math.floor(v/256)),I=m.get(w);I||m.set(w,I=[]),I.push(b),I=h.get(x(b)),I||h.set(x(b),I=[]),I.push(b)}let B=new Float32Array(a);for(let b=0;b<a;b++)if(d[b]<t){let r=255;for(let v=l[b];v<l[b+1];v++)r=Math.min(r,A[v*4]);B[b]=r*_v}let g=(b,r,v)=>{let w=f[b*3+1]*.033,I=Math.floor(r/256),C=Math.floor(v/256),Q=0,k=0;for(let R=I-1;R<=I+1;R++)for(let M=C-1;M<=C+1;M++)for(let S of m.get(p(R,M))||[]){if(B[S]>600)continue;let T=f[S*3]*1-r,z=f[S*3+2]*.68-v,L=1/(T*T+z*z+900);Q+=L*(f[S*3+1]*.033-B[S]),k+=L}return k?w-Q/k:0},E=0;for(let b=0;b<a;b++){if(d[b]<t||d[b]>=o)continue;let[r,v]=y(b),w=Bl(n+b),I=Bl(n+b+1540483477),C=w*6.283185307179586,Q=380+380*I,k=r+Q*Math.cos(C),R=v+Q*Math.sin(C),M=x(b),S=-1,T=1/0,z=Math.floor(k/256),L=Math.floor(R/256),F=g(b,r,v);if(F>Fv)continue;for(let P=0;P<=3&&(P-1)*256<T;P++)for(let W=z-P;W<=z+P;W++)for(let q=L-P;q<=L+P;q++)if(Math.max(Math.abs(W-z),Math.abs(q-L))===P)for(let V of m.get(p(W,q))||[]){if(x(V)!==M)continue;let O=Math.hypot(f[V*3]*1-k,f[V*3+2]*.68-R)+Lv*Math.abs(B[V]-F);O<T&&(T=O,S=V)}if(S<0){let P=h.get(M);if(!P)continue;S=P[Math.floor(I*P.length)]}let D=(Bl(n+b+461845907)-.5)*.9,_=Math.cos(D),G=Math.sin(D),U=l[b]*4,H=l[S]*4,N=c[b]*4;for(let P=0;P<N;P+=4){let W=u[H+P],q=u[H+P+2];u[U+P]=Math.round(_*W+G*q),u[U+P+1]=u[H+P+1],u[U+P+2]=Math.round(_*q-G*W),A[U+P]=A[H+P],i[U+P]=i[H+P],i[U+P+1]=i[H+P+1],i[U+P+2]=i[H+P+2]}E++}return E}var Ml="ISOLA_meadow_codec",Hv=843271497,Cl=11,kc=1<<Cl,Gh=1<<23,Tc=64,Sl=Tc+88,Nv=0,Pv=1,Gv=11,Uv=12,Wv=13,Ov=14,qv=24,qh=32,Vh=qh+128,Kh=Vh+64,Yh=Kh+48,Uh=Yh+8;var Wh=e=>e>>>1^-(e&1),Vv=255/720,jh=8192,Ql=32768,Kv=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function Dc(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function _c(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function zc(e,t,n,o,a){let c=_c(e,t,n,a),s=n-.5-c*o,f=n+.5-c*o,d=s>e[t]?s:e[t],u=f<e[t+1]?f:e[t+1];return d<u?(e[t]=d,e[t+1]=u,!0):(e[t]=s,e[t+1]=f,!1)}var Yv=(e,t)=>e>>t&1&&e>>t+1===0;function Il(e,t,n,o,a,c,s){let f=new Float64Array(2),d=!1;for(let u=0;u<n;u++){if(Yv(s,u))continue;if(!d){Dc(f,0,e[(t+u)*4+o]),d=!0;continue}let A=e[(t+u)*4+o],i=_c(f,0,A,c),l=Math.round(i*a+f[0]),m=Math.round(i*a+f[1]);if(A!==l&&(A!==m||m===l)||!zc(f,0,A,a,c))return 0}return 1}function jv(e,t,n){let o=255;for(let c=0;c<n;c++)e[(t+c)*4]<o&&(o=e[(t+c)*4]);let a=0;for(let c=0;c<n;c++)e[(t+c)*4]===o&&(a|=1<<c);return a}function Jv(e,t,n,o){let{nb:a,cnt:c,pat:s,root:f}=n,d=0,u=0,A=0;for(let l=0;l<a;l++){let m=c[l]=e.res(Nv,8,c[l]);s[l]=e.res(Pv+(m<9?m:9),0,s[l]),d=f[l*3]=e.res(Gv,d,f[l*3]),u=f[l*3+1]=e.res(Uv,u,f[l*3+1]),A=f[l*3+2]=e.res(Wv,A,f[l*3+2])}let i=new Uint32Array(a+1);for(let l=0;l<a;l++)i[l+1]=i[l]+c[l];Oh(e,n,o,i,!0),t&&Oh(t,n,o,i,!1)}function Oh(e,t,n,o,a){let{nb:c,cnt:s,pat:f,phase:d,pos:u,hf:A,col:i}=t,l=e.enc,m=n.w,h=n.cw,x=n.cs,p=[n.step[0],n.step[2],n.step[1]],y=p.map(C=>1/C),B=new Float64Array(24),g=new Float64Array(32),E=new Float64Array(6),b=new Float64Array(3),r=[];for(let C of Object.keys(m)){let Q=new Float64Array(256);m[C].forEach((k,R)=>{k&&k.forEach((M,S)=>M.forEach((T,z)=>{Q[(R*4+S)*8+z]=T}))}),r[C]=Q}let v=128,w=128,I=128;for(let C=0;C<c;C++){if(d[C]<jh!==a)continue;let Q=o[C],k=s[C],R=f[C],M=R===0&&k===8?0:1,S=r[R],T=h[R],z=e.res(Ov+(k<9?k:9),3,l?jv(A,Q,k):0),L=e.res(qv+M,5,l?Il(u,Q,k,0,p[0],y[0],z)|Il(u,Q,k,1,p[1],y[1],z)<<1|Il(u,Q,k,2,p[2],y[2],z)<<2:0),F=0,D=0,_=0,G=!1;for(let N=0;N<k;N++){let P=(Q+N)*4,W=z>>N&1,q=W&&z>>N+1===0,V=qh+(M*8+(N<7?N:7))*8;if(q)u[P]=e.res(V+6,-F,u[P]),u[P+2]=e.res(V+6,-_,u[P+2]),u[P+1]=e.res(V+6,-D,u[P+1]);else{if(N===0)b[0]=0,b[1]=0,b[2]=0;else if(S){let ee=B[0],ae=B[1],oe=B[2],$=N*32;for(let Z=1;Z<N;Z++){let me=g[Z*4],ue=g[Z*4+1],le=g[Z*4+2],pe=S[$+Z-1],he=S[$+8+Z-1];ee+=pe*me-he*le,oe+=pe*le+he*me,ae+=S[$+16+Z-1]*ue+S[$+24+Z-1]*g[Z*4+3]}b[0]=ee,b[1]=ae,b[2]=oe}else b[0]=B[(N-1)*3],b[1]=B[(N-1)*3+1],b[2]=B[(N-1)*3+2];for(let ee=0;ee<3;ee++){let ae=P+ee;if(G&&L>>ee&1){let oe=p[ee],$=e.res(V+3+ee,_c(E,ee*2,b[ee],y[ee]),l?_c(E,ee*2,u[ae],y[ee]):0),Z=$*oe+E[ee*2],me=$*oe+E[ee*2+1],ue=Math.round(Z),le=Math.round(me);if(ue===le)u[ae]=ue;else{let pe=(ue+.5-Z)/(me-Z),he=pe<0?0:pe>=1?7:Math.floor(pe*8);u[ae]=ue+e.res(Yh+he,0,u[ae]-ue)}}else u[ae]=e.res(V+ee,Math.round(b[ee]),u[ae])}}let O=u[P],Y=u[P+1],te=u[P+2];if(B[N*3]=O,B[N*3+1]=Y,B[N*3+2]=te,N){let ee=O-B[0],ae=te-B[2];g[N*4]=ee,g[N*4+1]=Y-B[1],g[N*4+2]=ae,g[N*4+3]=Math.sqrt(ee*ee+ae*ae)}W&&(F+=O,D+=Y,_+=te),!q&&(G?(L&1&&zc(E,0,O,p[0],y[0]),L&2&&zc(E,2,Y,p[1],y[1]),L&4&&zc(E,4,te,p[2],y[2])):(Dc(E,0,O),Dc(E,2,Y),Dc(E,4,te),G=!0))}let U=-1;for(let N=0;N<k;N++){let P=(Q+N)*4,W=z>>N&1,q=Vh+(M*8+(N<7?N:7))*4,V;if(W&&U>=0)V=e.res(q,U,A[P]);else{let O=-1,Y=-1;for(let ee=N-1;ee>=0;ee--){let ae=A[(Q+ee)*4];if(ae>0&&ae<255){O=ee;break}Y<0&&(Y=ee)}let te=O>=0?1:2;if(O<0&&(O=Y),O>=0){let ee=Math.round(A[(Q+O)*4]+Vv*(B[N*3+1]-B[O*3+1]));ee=ee<0?0:ee>255?255:ee,V=e.res(q+te,ee,A[P])}else V=e.res(q+3,0,A[P])}A[P]=V,W&&U<0&&(U=V)}let H=Q*4;for(let N=0;N<k;N++){let P=(Q+N)*4,W=M*8+(N<7?N:7),q=Kh+W*3,V=T&&T[N],O,Y,te;if(N===0)O=w,Y=v,te=I;else if(V){let me=i[H],ue=i[H+1],le=i[H+2],pe=V[0],he=V[1],Te=V[2];Y=me+pe[N-1],O=ue+he[N-1],te=le+Te[N-1];for(let Fe=1;Fe<N;Fe++){let ke=H+Fe*4;Y+=pe[Fe-1]*(i[ke]-me),O+=he[Fe-1]*(i[ke+1]-ue),te+=Te[Fe-1]*(i[ke+2]-le)}}else Y=i[P-4],O=i[P-3],te=i[P-2];let ee=e.res(q+1,Math.round(O),i[P+1]),ae=ee-O,oe=x[W],$=e.res(q,Math.round(Y+oe[0]*ae),i[P]),Z=e.res(q+2,Math.round(te+oe[1]*ae),i[P+2]);i[P]=$,i[P+1]=ee,i[P+2]=Z,N===0&&(v=$,w=ee,I=Z)}}}function Jh(e){let t=0,n=()=>{let s=0,f=0,d;do d=e[t++],s+=(d&127)*2**f,f+=7;while(d&128);return s},o=new Uint32Array(Uh*Sl),a=new Uint8Array(Uh*kc),c=n();for(let s=0;s<c;s++){let f=n(),d=n(),u=0,A=0;for(let i=0;i<d;i++){u+=n();let l=n();o[f*Sl+u]=l|A<<16,a.fill(u,f*kc+A,f*kc+A+l),A+=l}}return{fc:o,lut:a}}var Lc=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,a=o&kc-1,c=this.lut[t<<Cl|a],s=this.fc[t*Sl+c];if(o=(s&65535)*(o>>>Cl)+a-(s>>>16),o<Gh){let u=this.buf;do o=(o<<8|u[this.p++])>>>0;while(o<Gh)}if(this.x=o,c<Tc)return n+Wh(c);let f=c-Tc,d=f>>2;return n+Wh(((4|f&3)<<d|this.raw(d))+Tc-4)}};function Xh(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==Hv)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),a=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return a.body=8+o,a}function Xv(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function $h(e,t,n,o,a,c=!1){let s=Xv(n.nb,n.nv);for(let f=0;f<n.nb;f++)s.phase[f]=Kv(n.b0+f);return Jv(new Lc(e,o.rans,o.bits),a?new Lc(e,a.rans,a.bits):null,s,t),c&&!a&&Ph(s,jh,n.b0,c===!0?65536:c),$v(s)}var Zh={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function $v(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),a=new Uint8Array(t*4),c=new Uint8Array(t*4);for(let s=0;s<t;s++)n[s*4]=e.root[s*3],n[s*4+1]=e.root[s*3+1],n[s*4+2]=e.root[s*3+2],o[s*2]=e.phase[s],a[s*4]=e.cnt[s],c[s*4]=e.pat[s];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:a.buffer,pattern:c.buffer}}function Rl(e,t,n,o){let a=t instanceof Uint8Array?t:new Uint8Array(t),c=e.body+e.tablesLength+o.a,s={rans:a.subarray(c,c+o.aRans),bits:a.subarray(c+o.aRans,c+o.aRans+o.aBits)},f=null;if(n){let d=n instanceof Uint8Array?n:new Uint8Array(n);f={rans:d.subarray(o.b,o.b+o.bRans),bits:d.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a:s,b:f}}function kl(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}function Zv(e){let t={},n=[];for(let[o,[a,c,s]]of Object.entries(Zh)){let f=a*c,d=s==="b",u=new Uint8Array((d?e.nb:e.nv)*f);n.push({name:o,dst:u,stride:f,blade:d}),t[o]=u.buffer}return{views:t,put(o,a){let c=e.segments[o];for(let{name:s,dst:f,stride:d,blade:u}of n)f.set(new Uint8Array(a[s]),(u?c.b0:c.v0)*d)}}}var em=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function ex(e,t,{workerUrl:n,workers:o=4,twins:a=!1}={}){let c=Xh(e),s=c.segments,f=Math.min(s.length,o),d=Zv(c),u=async()=>{let i=Jh(kl(c,e));for(let[l,m]of s.entries()){await new Promise(p=>setTimeout(p,0));let{a:h,b:x}=Rl(c,e,t,m);d.put(l,$h(i,c.params,m,h,x,a))}return{header:c,views:d.views}};if(!n||f<1||typeof Worker>"u")return u();let A=[];try{await new Promise((i,l)=>{let m=0,h=0,x=p=>{if(m>=s.length)return;let y=m++,{a:B,b:g}=Rl(c,e,t,s[y]),E={i:y,seg:s[y],params:c.params,twins:a,a:em(B),b:em(g)};p.tables||(E.tables=kl(c,e).slice(),p.tables=!0),p.postMessage(E,[E.a.rans.buffer,E.a.bits.buffer,...E.b?[E.b.rans.buffer,E.b.bits.buffer]:[],...E.tables?[E.tables.buffer]:[]])};for(let p=0;p<f;p++){let y=new Worker(n,{type:"module"});y.onmessage=({data:B})=>{if(B.error){l(new Error("meadow worker: "+B.error));return}try{d.put(B.i,B.views)}catch(g){l(g);return}++h===s.length?i():x(y)},y.onerror=B=>l(B.error||new Error("meadow worker: "+(B.message||"failed to start"))),A.push(y),x(y)}})}catch(i){return console.warn("meadow: decoding on the main thread ("+i.message+")"),u()}finally{for(let i of A)i.terminate()}return{header:c,views:d.views}}var Fc=class{constructor(t,n){this.name=Ml,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[Ml];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let a=performance.now();return ex(o,this.opts.rest,this.opts).then(c=>(this.ms=performance.now()-a,c))})),this.decoded.then(o=>o.views[n.stream])):null}};async function tm(e,t,n,o){let a=new Uint32Array(e.count+1),c=new Uint16Array(e.count),s=0;for(let f=0;f<e.count;f++){f&&!(f&16383)&&await o();let d=e.getX(f);a[f+1]=a[f]+d,c[f]=Math.round(t.getX(f)*65535),(!n||c[f]<32768||c[f]===65535)&&(s+=d)}return{fileStart:a,bph:c,capacity:s}}async function om(e,t,n,o,a=!1){let c=e.position,s=e.color,f=e._height4;if(Object.keys(e).length!==3||!c?.normalized||!s?.normalized||!f?.normalized||c.itemSize!==3||s.itemSize!==3||f.itemSize!==4||c.data?.stride!==4||s.data?.stride!==4||c.offset||s.offset||f.isInterleavedBufferAttribute||c.count!==s.count||c.count!==f.count||!(c.array instanceof Int16Array&&s.array instanceof Uint8Array&&f.array instanceof Uint8Array))return null;let d=c.array,u=s.array,A=f.array,i=t.length-1,l=t[i],m=a||l===c.count,h=m?d:new Int16Array(3*l),x=m?u:new Uint8Array(4*l);function p(y,B){let g=3*t[y],E=4*t[y];for(let b=y;b<B;b++){let r=4*t[b+1];for(let v=4*n[b];E<r;v+=4)h[g++]=d[v],h[g++]=d[v+1],h[g++]=d[v+2],x[E++]=u[v],x[E++]=u[v+1],x[E++]=u[v+2],x[E++]=A[v]}}for(let y=0;y<i;y+=8192)y&&await o(),p(y,Math.min(y+8192,i));return{position:new Ue(h.subarray(0,3*l),3,!0),paint(y,B,g){let E=new fA(x.subarray(4*B,4*g),4);y.setAttribute("color",new On(E,3,0,!0)),y.setAttribute("_height4",new On(E,1,3,!0))}}}var tx=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:o,msg:a,transfer:c}=this.queue.shift();this.workersResolve[e]=o,this.workers[e].postMessage(a,c)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let o=this._getIdleWorker();o!==-1?(this._initWorker(o),this.workerStatus|=1<<o,this.workersResolve[o]=n,this.workers[o].postMessage(e,t)):this.queue.push({resolve:n,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},ox=0,nm=2,nx=1,rm=2,rx=0,ax=1,sx=10,ix=0,im=9,cm=15,lm=16,fm=22,Am=37,um=43,dm=76,hm=83,mm=97,pm=100,gm=103,vm=109,xm=165,ym=166,cx=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},ni=class{constructor(e,t,n,o){this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=o,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,o=0;for(;this._dataView.getUint8(this._offset)!==t&&o<e;)o++,this._offset++;return o<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,o)}},fE=new Uint8Array([0]),vo=[171,75,84,88,32,50,48,187,13,10,26,10];function am(e){return typeof TextDecoder<"u"?new TextDecoder().decode(e):Buffer.from(e).toString("utf8")}function lx(e){let t=new Uint8Array(e.buffer,e.byteOffset,vo.length);if(t[0]!==vo[0]||t[1]!==vo[1]||t[2]!==vo[2]||t[3]!==vo[3]||t[4]!==vo[4]||t[5]!==vo[5]||t[6]!==vo[6]||t[7]!==vo[7]||t[8]!==vo[8]||t[9]!==vo[9]||t[10]!==vo[10]||t[11]!==vo[11])throw new Error("Missing KTX 2.0 identifier.");let n=new cx,o=17*Uint32Array.BYTES_PER_ELEMENT,a=new ni(e,vo.length,o,!0);n.vkFormat=a._nextUint32(),n.typeSize=a._nextUint32(),n.pixelWidth=a._nextUint32(),n.pixelHeight=a._nextUint32(),n.pixelDepth=a._nextUint32(),n.layerCount=a._nextUint32(),n.faceCount=a._nextUint32();let c=a._nextUint32();n.supercompressionScheme=a._nextUint32();let s=a._nextUint32(),f=a._nextUint32(),d=a._nextUint32(),u=a._nextUint32(),A=a._nextUint64(),i=a._nextUint64(),l=new ni(e,vo.length+o,3*c*8,!0);for(let z=0;z<c;z++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+l._nextUint64(),l._nextUint64()),uncompressedByteLength:l._nextUint64()});let m=new ni(e,s,f,!0),h={vendorId:m._skip(4)._nextUint16(),descriptorType:m._nextUint16(),versionNumber:m._nextUint16(),descriptorBlockSize:m._nextUint16(),colorModel:m._nextUint8(),colorPrimaries:m._nextUint8(),transferFunction:m._nextUint8(),flags:m._nextUint8(),texelBlockDimension:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],bytesPlane:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],samples:[]},x=(h.descriptorBlockSize/4-6)/4;for(let z=0;z<x;z++){let L={bitOffset:m._nextUint16(),bitLength:m._nextUint8(),channelType:m._nextUint8(),samplePosition:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&L.channelType?(L.sampleLower=m._nextInt32(),L.sampleUpper=m._nextInt32()):(L.sampleLower=m._nextUint32(),L.sampleUpper=m._nextUint32()),h.samples[z]=L}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(h);let p=new ni(e,d,u,!0);for(;p._offset<u;){let z=p._nextUint32(),L=p._scan(z),F=am(L),D=p._scan(z-L.byteLength);n.keyValue[F]=F.match(/^ktx/i)?am(D):D,p._offset%4&&p._skip(4-p._offset%4)}if(i<=0)return n;let y=new ni(e,A,i,!0),B=y._nextUint16(),g=y._nextUint16(),E=y._nextUint32(),b=y._nextUint32(),r=y._nextUint32(),v=y._nextUint32(),w=[];for(let z=0;z<c;z++)w.push({imageFlags:y._nextUint32(),rgbSliceByteOffset:y._nextUint32(),rgbSliceByteLength:y._nextUint32(),alphaSliceByteOffset:y._nextUint32(),alphaSliceByteLength:y._nextUint32()});let I=A+y._offset,C=I+E,Q=C+b,k=Q+r,R=new Uint8Array(e.buffer,e.byteOffset+I,E),M=new Uint8Array(e.buffer,e.byteOffset+C,b),S=new Uint8Array(e.buffer,e.byteOffset+Q,r),T=new Uint8Array(e.buffer,e.byteOffset+k,v);return n.globalData={endpointCount:B,selectorCount:g,imageDescs:w,endpointsData:R,selectorsData:M,tablesData:S,extendedData:T},n}var Tl,lr,Nl,Dl={env:{emscripten_notify_memory_growth:function(e){Nl=new Uint8Array(lr.exports.memory.buffer)}}},fx=class{init(){return Tl||(Tl=typeof fetch<"u"?fetch("data:application/wasm;base64,"+sm).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,Dl)).then(this._init):WebAssembly.instantiate(Buffer.from(sm,"base64"),Dl).then(this._init),Tl)}_init(e){lr=e.instance,Dl.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!lr)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,o=lr.exports.malloc(n);Nl.set(e,o),t=t||Number(lr.exports.ZSTD_findDecompressedSize(o,n));let a=lr.exports.malloc(t),c=lr.exports.ZSTD_decompress(a,t,o,n),s=Nl.slice(a,a+c);return lr.exports.free(o),lr.exports.free(a),s}},sm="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigCACACaiAAQQZ2IgFBAnRBsB5qKAIAaiAAQSBxIgBFaiABRSAAQQV2cWoFQbh/CwsdACAAKAKQ4gEQWiAAQQA2AqDiASAAQgA3A5DiAQu1AwEFfyMAQZACayIKJABBuH8hBgJAIAVFDQAgBCwAACIIQf8BcSEHAkAgCEF/TARAIAdBgn9qQQF2IgggBU8NAkFsIQYgB0GBf2oiBUGAAk8NAiAEQQFqIQdBACEGA0AgBiAFTwRAIAUhBiAIIQcMAwUgACAGaiAHIAZBAXZqIgQtAABBBHY6AAAgACAGQQFyaiAELQAAQQ9xOgAAIAZBAmohBgwBCwAACwALIAcgBU8NASAAIARBAWogByAKEFMiBhADDQELIAYhBEEAIQYgAUEAQTQQECEJQQAhBQNAIAQgBkcEQCAAIAZqIggtAAAiAUELSwRAQWwhBgwDBSAJIAFBAnRqIgEgASgCAEEBajYCACAGQQFqIQZBASAILQAAdEEBdSAFaiEFDAILAAsLQWwhBiAFRQ0AIAUQFEEBaiIBQQxLDQAgAyABNgIAQQFBASABdCAFayIDEBQiAXQgA0cNACAAIARqIAFBAWoiADoAACAJIABBAnRqIgAgACgCAEEBajYCACAJKAIEIgBBAkkgAEEBcXINACACIARBAWo2AgAgB0EBaiEGCyAKQZACaiQAIAYLxhEBDH8jAEHwAGsiBSQAQWwhCwJAIANBCkkNACACLwAAIQogAi8AAiEJIAIvAAQhByAFQQhqIAQQDgJAIAMgByAJIApqakEGaiIMSQ0AIAUtAAohCCAFQdgAaiACQQZqIgIgChAGIgsQAw0BIAVBQGsgAiAKaiICIAkQBiILEAMNASAFQShqIAIgCWoiAiAHEAYiCxADDQEgBUEQaiACIAdqIAMgDGsQBiILEAMNASAAIAFqIg9BfWohECAEQQRqIQZBASELIAAgAUEDakECdiIDaiIMIANqIgIgA2oiDiEDIAIhBCAMIQcDQCALIAMgEElxBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgCS0AAyELIAcgBiAFQUBrIAgQAkECdGoiCS8BADsAACAFQUBrIAktAAIQASAJLQADIQogBCAGIAVBKGogCBACQQJ0aiIJLwEAOwAAIAVBKGogCS0AAhABIAktAAMhCSADIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgDS0AAyENIAAgC2oiCyAGIAVB2ABqIAgQAkECdGoiAC8BADsAACAFQdgAaiAALQACEAEgAC0AAyEAIAcgCmoiCiAGIAVBQGsgCBACQQJ0aiIHLwEAOwAAIAVBQGsgBy0AAhABIActAAMhByAEIAlqIgkgBiAFQShqIAgQAkECdGoiBC8BADsAACAFQShqIAQtAAIQASAELQADIQQgAyANaiIDIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgACALaiEAIAcgCmohByAEIAlqIQQgAyANLQADaiEDIAVB2ABqEA0gBUFAaxANciAFQShqEA1yIAVBEGoQDXJFIQsMAQsLIAQgDksgByACS3INAEFsIQsgACAMSw0BIAxBfWohCQNAQQAgACAJSSAFQdgAahAEGwRAIAAgBiAFQdgAaiAIEAJBAnRqIgovAQA7AAAgBUHYAGogCi0AAhABIAAgCi0AA2oiACAGIAVB2ABqIAgQAkECdGoiCi8BADsAACAFQdgAaiAKLQACEAEgACAKLQADaiEADAEFIAxBfmohCgNAIAVB2ABqEAQgACAKS3JFBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgACAJLQADaiEADAELCwNAIAAgCk0EQCAAIAYgBUHYAGogCBACQQJ0aiIJLwEAOwAAIAVB2ABqIAktAAIQASAAIAktAANqIQAMAQsLAkAgACAMTw0AIAAgBiAFQdgAaiAIEAIiAEECdGoiDC0AADoAACAMLQADQQFGBEAgBUHYAGogDC0AAhABDAELIAUoAlxBH0sNACAFQdgAaiAGIABBAnRqLQACEAEgBSgCXEEhSQ0AIAVBIDYCXAsgAkF9aiEMA0BBACAHIAxJIAVBQGsQBBsEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiIAIAYgBUFAayAIEAJBAnRqIgcvAQA7AAAgBUFAayAHLQACEAEgACAHLQADaiEHDAEFIAJBfmohDANAIAVBQGsQBCAHIAxLckUEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwNAIAcgDE0EQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwJAIAcgAk8NACAHIAYgBUFAayAIEAIiAEECdGoiAi0AADoAACACLQADQQFGBEAgBUFAayACLQACEAEMAQsgBSgCREEfSw0AIAVBQGsgBiAAQQJ0ai0AAhABIAUoAkRBIUkNACAFQSA2AkQLIA5BfWohAgNAQQAgBCACSSAFQShqEAQbBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2oiACAGIAVBKGogCBACQQJ0aiIELwEAOwAAIAVBKGogBC0AAhABIAAgBC0AA2ohBAwBBSAOQX5qIQIDQCAFQShqEAQgBCACS3JFBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsDQCAEIAJNBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsCQCAEIA5PDQAgBCAGIAVBKGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBKGogAi0AAhABDAELIAUoAixBH0sNACAFQShqIAYgAEECdGotAAIQASAFKAIsQSFJDQAgBUEgNgIsCwNAQQAgAyAQSSAFQRBqEAQbBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2oiACAGIAVBEGogCBACQQJ0aiICLwEAOwAAIAVBEGogAi0AAhABIAAgAi0AA2ohAwwBBSAPQX5qIQIDQCAFQRBqEAQgAyACS3JFBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsDQCADIAJNBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsCQCADIA9PDQAgAyAGIAVBEGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBEGogAi0AAhABDAELIAUoAhRBH0sNACAFQRBqIAYgAEECdGotAAIQASAFKAIUQSFJDQAgBUEgNgIUCyABQWwgBUHYAGoQCiAFQUBrEApxIAVBKGoQCnEgBUEQahAKcRshCwwJCwAACwALAAALAAsAAAsACwAACwALQWwhCwsgBUHwAGokACALC7UEAQ5/IwBBEGsiBiQAIAZBBGogABAOQVQhBQJAIARB3AtJDQAgBi0ABCEHIANB8ARqQQBB7AAQECEIIAdBDEsNACADQdwJaiIJIAggBkEIaiAGQQxqIAEgAhAxIhAQA0UEQCAGKAIMIgQgB0sNASADQdwFaiEPIANBpAVqIREgAEEEaiESIANBqAVqIQEgBCEFA0AgBSICQX9qIQUgCCACQQJ0aigCAEUNAAsgAkEBaiEOQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgASALaiAKNgIAIAVBAWohBSAKIAxqIQoMAQsLIAEgCjYCAEEAIQUgBigCCCELA0AgBSALRkUEQCABIAUgCWotAAAiDEECdGoiDSANKAIAIg1BAWo2AgAgDyANQQF0aiINIAw6AAEgDSAFOgAAIAVBAWohBQwBCwtBACEBIANBADYCqAUgBEF/cyAHaiEJQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgAyALaiABNgIAIAwgBSAJanQgAWohASAFQQFqIQUMAQsLIAcgBEEBaiIBIAJrIgRrQQFqIQgDQEEBIQUgBCAIT0UEQANAIAUgDk9FBEAgBUECdCIJIAMgBEE0bGpqIAMgCWooAgAgBHY2AgAgBUEBaiEFDAELCyAEQQFqIQQMAQsLIBIgByAPIAogESADIAIgARBkIAZBAToABSAGIAc6AAYgACAGKAIENgIACyAQIQULIAZBEGokACAFC8ENAQt/IwBB8ABrIgUkAEFsIQkCQCADQQpJDQAgAi8AACEKIAIvAAIhDCACLwAEIQYgBUEIaiAEEA4CQCADIAYgCiAMampBBmoiDUkNACAFLQAKIQcgBUHYAGogAkEGaiICIAoQBiIJEAMNASAFQUBrIAIgCmoiAiAMEAYiCRADDQEgBUEoaiACIAxqIgIgBhAGIgkQAw0BIAVBEGogAiAGaiADIA1rEAYiCRADDQEgACABaiIOQX1qIQ8gBEEEaiEGQQEhCSAAIAFBA2pBAnYiAmoiCiACaiIMIAJqIg0hAyAMIQQgCiECA0AgCSADIA9JcQRAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAACAGIAVBQGsgBxACQQF0aiIILQAAIQsgBUFAayAILQABEAEgAiALOgAAIAYgBUEoaiAHEAJBAXRqIggtAAAhCyAFQShqIAgtAAEQASAEIAs6AAAgBiAFQRBqIAcQAkEBdGoiCC0AACELIAVBEGogCC0AARABIAMgCzoAACAGIAVB2ABqIAcQAkEBdGoiCC0AACELIAVB2ABqIAgtAAEQASAAIAs6AAEgBiAFQUBrIAcQAkEBdGoiCC0AACELIAVBQGsgCC0AARABIAIgCzoAASAGIAVBKGogBxACQQF0aiIILQAAIQsgBUEoaiAILQABEAEgBCALOgABIAYgBUEQaiAHEAJBAXRqIggtAAAhCyAFQRBqIAgtAAEQASADIAs6AAEgA0ECaiEDIARBAmohBCACQQJqIQIgAEECaiEAIAkgBUHYAGoQDUVxIAVBQGsQDUVxIAVBKGoQDUVxIAVBEGoQDUVxIQkMAQsLIAQgDUsgAiAMS3INAEFsIQkgACAKSw0BIApBfWohCQNAIAVB2ABqEAQgACAJT3JFBEAgBiAFQdgAaiAHEAJBAXRqIggtAAAhCyAFQdgAaiAILQABEAEgACALOgAAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAASAAQQJqIQAMAQsLA0AgBUHYAGoQBCAAIApPckUEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCwNAIAAgCkkEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCyAMQX1qIQADQCAFQUBrEAQgAiAAT3JFBEAgBiAFQUBrIAcQAkEBdGoiCi0AACEJIAVBQGsgCi0AARABIAIgCToAACAGIAVBQGsgBxACQQF0aiIKLQAAIQkgBUFAayAKLQABEAEgAiAJOgABIAJBAmohAgwBCwsDQCAFQUBrEAQgAiAMT3JFBEAgBiAFQUBrIAcQAkEBdGoiAC0AACEKIAVBQGsgAC0AARABIAIgCjoAACACQQFqIQIMAQsLA0AgAiAMSQRAIAYgBUFAayAHEAJBAXRqIgAtAAAhCiAFQUBrIAAtAAEQASACIAo6AAAgAkEBaiECDAELCyANQX1qIQADQCAFQShqEAQgBCAAT3JFBEAgBiAFQShqIAcQAkEBdGoiAi0AACEKIAVBKGogAi0AARABIAQgCjoAACAGIAVBKGogBxACQQF0aiICLQAAIQogBUEoaiACLQABEAEgBCAKOgABIARBAmohBAwBCwsDQCAFQShqEAQgBCANT3JFBEAgBiAFQShqIAcQAkEBdGoiAC0AACECIAVBKGogAC0AARABIAQgAjoAACAEQQFqIQQMAQsLA0AgBCANSQRAIAYgBUEoaiAHEAJBAXRqIgAtAAAhAiAFQShqIAAtAAEQASAEIAI6AAAgBEEBaiEEDAELCwNAIAVBEGoQBCADIA9PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIAYgBUEQaiAHEAJBAXRqIgAtAAAhAiAFQRBqIAAtAAEQASADIAI6AAEgA0ECaiEDDAELCwNAIAVBEGoQBCADIA5PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIANBAWohAwwBCwsDQCADIA5JBEAgBiAFQRBqIAcQAkEBdGoiAC0AACECIAVBEGogAC0AARABIAMgAjoAACADQQFqIQMMAQsLIAFBbCAFQdgAahAKIAVBQGsQCnEgBUEoahAKcSAFQRBqEApxGyEJDAELQWwhCQsgBUHwAGokACAJC8oCAQR/IwBBIGsiBSQAIAUgBBAOIAUtAAIhByAFQQhqIAIgAxAGIgIQA0UEQCAEQQRqIQIgACABaiIDQX1qIQQDQCAFQQhqEAQgACAET3JFBEAgAiAFQQhqIAcQAkEBdGoiBi0AACEIIAVBCGogBi0AARABIAAgCDoAACACIAVBCGogBxACQQF0aiIGLQAAIQggBUEIaiAGLQABEAEgACAIOgABIABBAmohAAwBCwsDQCAFQQhqEAQgACADT3JFBEAgAiAFQQhqIAcQAkEBdGoiBC0AACEGIAVBCGogBC0AARABIAAgBjoAACAAQQFqIQAMAQsLA0AgACADT0UEQCACIAVBCGogBxACQQF0aiIELQAAIQYgBUEIaiAELQABEAEgACAGOgAAIABBAWohAAwBCwsgAUFsIAVBCGoQChshAgsgBUEgaiQAIAILtgMBCX8jAEEQayIGJAAgBkEANgIMIAZBADYCCEFUIQQCQAJAIANBQGsiDCADIAZBCGogBkEMaiABIAIQMSICEAMNACAGQQRqIAAQDiAGKAIMIgcgBi0ABEEBaksNASAAQQRqIQogBkEAOgAFIAYgBzoABiAAIAYoAgQ2AgAgB0EBaiEJQQEhBANAIAQgCUkEQCADIARBAnRqIgEoAgAhACABIAU2AgAgACAEQX9qdCAFaiEFIARBAWohBAwBCwsgB0EBaiEHQQAhBSAGKAIIIQkDQCAFIAlGDQEgAyAFIAxqLQAAIgRBAnRqIgBBASAEdEEBdSILIAAoAgAiAWoiADYCACAHIARrIQhBACEEAkAgC0EDTQRAA0AgBCALRg0CIAogASAEakEBdGoiACAIOgABIAAgBToAACAEQQFqIQQMAAALAAsDQCABIABPDQEgCiABQQF0aiIEIAg6AAEgBCAFOgAAIAQgCDoAAyAEIAU6AAIgBCAIOgAFIAQgBToABCAEIAg6AAcgBCAFOgAGIAFBBGohAQwAAAsACyAFQQFqIQUMAAALAAsgAiEECyAGQRBqJAAgBAutAQECfwJAQYQgKAIAIABHIAAoAgBBAXYiAyABa0F4aiICQXhxQQhHcgR/IAIFIAMQJ0UNASACQQhqC0EQSQ0AIAAgACgCACICQQFxIAAgAWpBD2pBeHEiASAAa0EBdHI2AgAgASAANgIEIAEgASgCAEEBcSAAIAJBAXZqIAFrIgJBAXRyNgIAQYQgIAEgAkH/////B3FqQQRqQYQgKAIAIABGGyABNgIAIAEQJQsLygIBBX8CQAJAAkAgAEEIIABBCEsbZ0EfcyAAaUEBR2oiAUEESSAAIAF2cg0AIAFBAnRB/B5qKAIAIgJFDQADQCACQXhqIgMoAgBBAXZBeGoiBSAATwRAIAIgBUEIIAVBCEsbZ0Efc0ECdEGAH2oiASgCAEYEQCABIAIoAgQ2AgALDAMLIARBHksNASAEQQFqIQQgAigCBCICDQALC0EAIQMgAUEgTw0BA0AgAUECdEGAH2ooAgAiAkUEQCABQR5LIQIgAUEBaiEBIAJFDQEMAwsLIAIgAkF4aiIDKAIAQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgBGBEAgASACKAIENgIACwsgAigCACIBBEAgASACKAIENgIECyACKAIEIgEEQCABIAIoAgA2AgALIAMgAygCAEEBcjYCACADIAAQNwsgAwvhCwINfwV+IwBB8ABrIgckACAHIAAoAvDhASIINgJcIAEgAmohDSAIIAAoAoDiAWohDwJAAkAgBUUEQCABIQQMAQsgACgCxOABIRAgACgCwOABIREgACgCvOABIQ4gAEEBNgKM4QFBACEIA0AgCEEDRwRAIAcgCEECdCICaiAAIAJqQazQAWooAgA2AkQgCEEBaiEIDAELC0FsIQwgB0EYaiADIAQQBhADDQEgB0EsaiAHQRhqIAAoAgAQEyAHQTRqIAdBGGogACgCCBATIAdBPGogB0EYaiAAKAIEEBMgDUFgaiESIAEhBEEAIQwDQCAHKAIwIAcoAixBA3RqKQIAIhRCEIinQf8BcSEIIAcoAkAgBygCPEEDdGopAgAiFUIQiKdB/wFxIQsgBygCOCAHKAI0QQN0aikCACIWQiCIpyEJIBVCIIghFyAUQiCIpyECAkAgFkIQiKdB/wFxIgNBAk8EQAJAIAZFIANBGUlyRQRAIAkgB0EYaiADQSAgBygCHGsiCiAKIANLGyIKEAUgAyAKayIDdGohCSAHQRhqEAQaIANFDQEgB0EYaiADEAUgCWohCQwBCyAHQRhqIAMQBSAJaiEJIAdBGGoQBBoLIAcpAkQhGCAHIAk2AkQgByAYNwNIDAELAkAgA0UEQCACBEAgBygCRCEJDAMLIAcoAkghCQwBCwJAAkAgB0EYakEBEAUgCSACRWpqIgNBA0YEQCAHKAJEQX9qIgMgA0VqIQkMAQsgA0ECdCAHaigCRCIJIAlFaiEJIANBAUYNAQsgByAHKAJINgJMCwsgByAHKAJENgJIIAcgCTYCRAsgF6chAyALBEAgB0EYaiALEAUgA2ohAwsgCCALakEUTwRAIAdBGGoQBBoLIAgEQCAHQRhqIAgQBSACaiECCyAHQRhqEAQaIAcgB0EYaiAUQhiIp0H/AXEQCCAUp0H//wNxajYCLCAHIAdBGGogFUIYiKdB/wFxEAggFadB//8DcWo2AjwgB0EYahAEGiAHIAdBGGogFkIYiKdB/wFxEAggFqdB//8DcWo2AjQgByACNgJgIAcoAlwhCiAHIAk2AmggByADNgJkAkACQAJAIAQgAiADaiILaiASSw0AIAIgCmoiEyAPSw0AIA0gBGsgC0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",zl=new WeakMap,_l=0,Ll,fa=class ri extends gA{constructor(t){super(t),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new tx,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return this.workerConfig={astcSupported:await t.hasFeatureAsync("texture-compression-astc"),etc1Supported:await t.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await t.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await t.hasFeatureAsync("texture-compression-bc"),bptcSupported:await t.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await t.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-bc"),bptcSupported:t.hasFeature("texture-compression-bptc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let t=new Mi(this.manager);t.setPath(this.transcoderPath),t.setWithCredentials(this.withCredentials);let n=t.loadAsync("basis_transcoder.js"),o=new Mi(this.manager);o.setPath(this.transcoderPath),o.setResponseType("arraybuffer"),o.setWithCredentials(this.withCredentials);let a=o.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([n,a]).then(([c,s])=>{let f=ri.BasisWorker.toString(),d=["/* constants */","let _EngineFormat = "+JSON.stringify(ri.EngineFormat),"let _TranscoderFormat = "+JSON.stringify(ri.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(ri.BasisFormat),"/* basis_transcoder.js */",c,"/* worker */",f.substring(f.indexOf("{")+1,f.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([d])),this.transcoderBinary=s,this.workerPool.setWorkerCreator(()=>{let u=new Worker(this.workerSourceURL),A=this.transcoderBinary.slice(0);return u.postMessage({type:"init",config:this.workerConfig,transcoderBinary:A},[A]),u})}),_l>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),_l++}return this.transcoderPending}load(t,n,o,a){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let c=new Mi(this.manager);c.setResponseType("arraybuffer"),c.setWithCredentials(this.withCredentials),c.load(t,s=>{if(zl.has(s))return zl.get(s).promise.then(n).catch(a);this._createTexture(s).then(f=>n?n(f):null).catch(a)},o,a)}_createTextureFrom(t,n){let{faces:o,width:a,height:c,format:s,type:f,error:d,dfdFlags:u}=t;if(f==="error")return Promise.reject(d);let A;if(n.faceCount===6)A=new mA(o,s,fo);else{let i=o[0].mipmaps;A=n.layerCount>1?new hA(i,a,c,n.layerCount,s,fo):new x0(i,a,c,s,fo)}return A.minFilter=o[0].mipmaps.length===1?Ut:yi,A.magFilter=Ut,A.generateMipmaps=!1,A.needsUpdate=!0,A.colorSpace=wm(n),A.premultiplyAlpha=!!(u&nx),A}async _createTexture(t,n={}){let o=lx(new Uint8Array(t));if(o.vkFormat!==ix)return ux(o);let a=n,c=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:a},[t])).then(s=>this._createTextureFrom(s.data,o));return zl.set(t,{promise:c}),c}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),_l--,this}};fa.BasisFormat={ETC1S:0,UASTC_4x4:1};fa.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16};fa.EngineFormat={RGBAFormat:To,RGBA_ASTC_4x4_Format:Jf,RGBA_BPTC_Format:Xf,RGBA_ETC2_EAC_Format:jf,RGBA_PVRTC_4BPPV1_Format:Vf,RGBA_S3TC_DXT5_Format:Of,RGB_ETC1_Format:Kf,RGB_ETC2_Format:Yf,RGB_PVRTC_4BPPV1_Format:qf,RGBA_S3TC_DXT1_Format:Wf};fa.BasisWorker=function(){let e,t,n,o=_EngineFormat,a=_TranscoderFormat,c=_BasisFormat;self.addEventListener("message",function(h){let x=h.data;switch(x.type){case"init":e=x.config,s(x.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:p,buffers:y,width:B,height:g,hasAlpha:E,format:b,dfdFlags:r}=f(x.buffer);self.postMessage({type:"transcode",id:x.id,faces:p,width:B,height:g,hasAlpha:E,format:b,dfdFlags:r},y)}catch(p){console.error(p),self.postMessage({type:"error",id:x.id,error:p.message})}});break}});function s(h){t=new Promise(x=>{n={wasmBinary:h,onRuntimeInitialized:x},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function f(h){let x=new n.KTX2File(new Uint8Array(h));function p(){x.close(),x.delete()}if(!x.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let y=x.isUASTC()?c.UASTC_4x4:c.ETC1S,B=x.getWidth(),g=x.getHeight(),E=x.getLayers()||1,b=x.getLevels(),r=x.getFaces(),v=x.getHasAlpha(),w=x.getDFDFlags(),{transcoderFormat:I,engineFormat:C}=i(y,B,g,v);if(!B||!g||!b)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!x.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");let Q=[],k=[];for(let R=0;R<r;R++){let M=[];for(let S=0;S<b;S++){let T=[],z,L;for(let D=0;D<E;D++){let _=x.getImageLevelInfo(S,D,R);R===0&&S===0&&D===0&&(_.origWidth%4!==0||_.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),b>1?(z=_.origWidth,L=_.origHeight):(z=_.width,L=_.height);let G=new Uint8Array(x.getImageTranscodedSizeInBytes(S,D,0,I));if(!x.transcodeImage(G,S,D,R,I,0,-1,-1))throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");T.push(G)}let F=m(T);M.push({data:F,width:z,height:L}),k.push(F.buffer)}Q.push({mipmaps:M,width:B,height:g,format:C})}return p(),{faces:Q,buffers:k,width:B,height:g,hasAlpha:v,format:C,dfdFlags:w}}let d=[{if:"astcSupported",basisFormat:[c.UASTC_4x4],transcoderFormat:[a.ASTC_4x4,a.ASTC_4x4],engineFormat:[o.RGBA_ASTC_4x4_Format,o.RGBA_ASTC_4x4_Format],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[c.ETC1S,c.UASTC_4x4],transcoderFormat:[a.BC7_M5,a.BC7_M5],engineFormat:[o.RGBA_BPTC_Format,o.RGBA_BPTC_Format],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[c.ETC1S,c.UASTC_4x4],transcoderFormat:[a.BC1,a.BC3],engineFormat:[o.RGBA_S3TC_DXT1_Format,o.RGBA_S3TC_DXT5_Format],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[c.ETC1S,c.UASTC_4x4],transcoderFormat:[a.ETC1,a.ETC2],engineFormat:[o.RGB_ETC2_Format,o.RGBA_ETC2_EAC_Format],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[c.ETC1S,c.UASTC_4x4],transcoderFormat:[a.ETC1],engineFormat:[o.RGB_ETC1_Format],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[c.ETC1S,c.UASTC_4x4],transcoderFormat:[a.PVRTC1_4_RGB,a.PVRTC1_4_RGBA],engineFormat:[o.RGB_PVRTC_4BPPV1_Format,o.RGBA_PVRTC_4BPPV1_Format],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0}],u=d.sort(function(h,x){return h.priorityETC1S-x.priorityETC1S}),A=d.sort(function(h,x){return h.priorityUASTC-x.priorityUASTC});function i(h,x,p,y){let B,g,E=h===c.ETC1S?u:A;for(let b=0;b<E.length;b++){let r=E[b];if(e[r.if]&&r.basisFormat.includes(h)&&!(y&&r.transcoderFormat.length<2)&&!(r.needsPowerOfTwo&&!(l(x)&&l(p))))return B=r.transcoderFormat[y?1:0],g=r.engineFormat[y?1:0],{transcoderFormat:B,engineFormat:g}}return console.warn("THREE.KTX2Loader: No suitable compressed texture format found. Decoding to RGBA32."),B=a.RGBA32,g=o.RGBAFormat,{transcoderFormat:B,engineFormat:g}}function l(h){return h<=2?!0:(h&h-1)===0&&h!==0}function m(h){if(h.length===1)return h[0];let x=0;for(let B=0;B<h.length;B++){let g=h[B];x+=g.byteLength}let p=new Uint8Array(x),y=0;for(let B=0;B<h.length;B++){let g=h[B];p.set(g,y),y+=g.byteLength}return p}};var Ax=new Set([To,pr,Ra]),Fl={[vm]:To,[mm]:To,[Am]:To,[um]:To,[gm]:pr,[hm]:pr,[lm]:pr,[fm]:pr,[pm]:Ra,[dm]:Ra,[cm]:Ra,[im]:Ra,[ym]:g0,[xm]:g0},Hl={[vm]:Gr,[mm]:on,[Am]:fo,[um]:fo,[gm]:Gr,[hm]:on,[lm]:fo,[fm]:fo,[pm]:Gr,[dm]:on,[cm]:fo,[im]:fo,[ym]:fo,[xm]:fo};async function ux(e){let{vkFormat:t}=e;if(Fl[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let n;e.supercompressionScheme===nm&&(Ll||(Ll=new Promise(async c=>{let s=new fx;await s.init(),c(s)})),n=await Ll);let o=[];for(let c=0;c<e.levels.length;c++){let s=Math.max(1,e.pixelWidth>>c),f=Math.max(1,e.pixelHeight>>c),d=e.pixelDepth?Math.max(1,e.pixelDepth>>c):0,u=e.levels[c],A;if(e.supercompressionScheme===ox)A=u.levelData;else if(e.supercompressionScheme===nm)A=n.decode(u.levelData,u.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let i;Hl[t]===Gr?i=new Float32Array(A.buffer,A.byteOffset,A.byteLength/Float32Array.BYTES_PER_ELEMENT):Hl[t]===on?i=new Uint16Array(A.buffer,A.byteOffset,A.byteLength/Uint16Array.BYTES_PER_ELEMENT):i=A,o.push({data:i,width:s,height:f,depth:d})}let a;if(Ax.has(Fl[t]))a=e.pixelDepth===0?new Ko(o[0].data,e.pixelWidth,e.pixelHeight):new oA(o[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");a=new x0(o,e.pixelWidth,e.pixelHeight)}return a.mipmaps=o,a.type=Hl[t],a.format=Fl[t],a.colorSpace=wm(e),a.needsUpdate=!0,Promise.resolve(a)}function wm(e){let t=e.dataFormatDescriptor[0];return t.colorPrimaries===ax?t.transferFunction===rm?mo:$f:t.colorPrimaries===sx?t.transferFunction===rm?Zf:eA:t.colorPrimaries===rx?gr:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),gr)}var Tr=e=>+(e/1048576).toFixed(1),Hc="isola-visit";function Em(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function dx(e){let t=new Set,n=0,o={};return e.traverse(a=>{if(!a.isMesh||!a.geometry)return;let c=a.geometry,s=0;for(let d of Object.values(c.attributes)){let u=d.isInterleavedBufferAttribute?d.data:d;t.has(u)||(t.add(u),s+=(d.isInterleavedBufferAttribute?u.stride*u.count:d.count*d.itemSize)*Em(d))}c.index&&!t.has(c.index)&&(t.add(c.index),s+=c.index.count*Em(c.index)),n+=s;let f=a.name.replace(/_c\d+(_c\d+)?$/,"")||a.material&&a.material.name||"?";o[f]=(o[f]||0)+s}),{bytes:n,by:o}}function hx(e,t=[]){let n=new Set,o=0,a=[],c=s=>{if(!s||!s.isTexture||s.isRenderTargetTexture||n.has(s)||!s.image)return;n.add(s);let f=s.image,d=f.width||0,u=f.height||0;if(!d||!u)return;let A=d*u*(s.isCompressedTexture?1:4)*(s.generateMipmaps||s.isCompressedTexture&&s.mipmaps&&s.mipmaps.length>1?4/3:1);o+=A,a.push({name:s.name||(f.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:d,h:u,mb:Tr(A)})};e.traverse(s=>{let f=s.material?[].concat(s.material):[];for(let d of f){for(let u of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])c(d[u]);if(d.uniforms)for(let u of Object.values(d.uniforms))c(u&&u.value)}});for(let s of t)c(s);return a.sort((s,f)=>f.mb-s.mb),{bytes:o,list:a}}function bm(e){let{renderer:t,scene:n}=e,o=[],a=!1,c=null;try{let A=localStorage.getItem(Hc);(A==="loading"||A==="ready")&&(c="died while "+A),localStorage.setItem(Hc,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(Hc,"left")}catch{}});let s=null,f=-1e9,d=(A=!0)=>{let i=performance.now();(A||!s||i-f>1e4)&&(s={geo:dx(n),tex:hx(n,e.extraTextures||[])},f=i);let{geo:l,tex:m}=s,h=(e.targets?e.targets():[]).map(r=>({...r,mb:Tr(r.w*r.h*r.bpp)})),x=+h.reduce((r,v)=>r+v.mb,0).toFixed(1),p=o.slice().sort((r,v)=>r-v),y=p.length?{median:+p[p.length>>1].toFixed(1),p90:+p[Math.floor(p.length*.9)].toFixed(1),n:p.length}:null,B=performance.memory?Tr(performance.memory.usedJSHeapSize):null,g=e.load?e.load():{},E=r=>g[r]===void 0?null:Math.round(g[r]-g.t0),b=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[b.width,b.height],css:[innerWidth,innerHeight],geometryMB:Tr(l.bytes),geometryBy:Object.fromEntries(Object.entries(l.by).sort((r,v)=>v[1]-r[1]).slice(0,12).map(([r,v])=>[r,Tr(v)])),texturesMB:Tr(m.bytes),textures:m.list.slice(0,12),targetsMB:x,targets:h,totalMB:+(Tr(l.bytes)+Tr(m.bytes)+x+(B||0)).toFixed(0),heapMB:B,frame:y,programs:(t.info.programs||[]).length,load:{fetched:E("fetched"),parsed:E("parsed"),meadow:E("meadow"),visited:E("visited"),ready:E("ready"),meadowFetched:E("meadowFetched"),meadowReady:E("meadowReady")},ready:a,lastVisit:c}};window.STATS=()=>d(!0);let u=null;if(e.overlay){u=document.createElement("pre"),u.id="stats",u.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(u);let A=()=>{let i=d(!1),l=i.tier||{};u.textContent=[`${i.build}  ${l.memory?"phone tier":"desktop tier"}${l.touch?" touch":""}  dpr ${i.dpr}  ${i.canvas[0]}x${i.canvas[1]}`,`gpu  geo ${i.geometryMB} + tex ${i.texturesMB} + targets ${i.targetsMB}${i.heapMB!=null?" + heap "+i.heapMB:""} = ${i.totalMB} MB`,`frame ${i.frame?i.frame.median+" ms (p90 "+i.frame.p90+")":"-"}  programs ${i.programs}${l.applied&&l.applied.length?"  ladder "+JSON.stringify(l.applied):""}`,`load  fetch ${i.load.fetched}  parse ${i.load.parsed}  build ${i.load.visited}  ready ${i.load.ready} ms  meadow ${i.load.meadowReady} ms`,i.lastVisit?`last visit: ${i.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(A,1e3),setTimeout(A,100)}return{frame(A){A>0&&A<500&&(o.push(A),o.length>240&&o.shift())},ready(){a=!0;try{localStorage.setItem(Hc,"ready")}catch{}},snapshot:d}}function Bm({camera:e,grid:t,eye:n=1.8,pad:o=1.3}){let a={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o};function c(m){let x=m.geometry.attributes.position;m.updateWorldMatrix(!0,!1);let p=new J,y=new pt().setFromObject(m),B={N:112,x0:y.min.x,z0:y.min.z,cw:(y.max.x-y.min.x)/112,ch:(y.max.z-y.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let g=0;g<x.count;g++){p.fromBufferAttribute(x,g).applyMatrix4(m.matrixWorld);let E=Math.min(111,Math.max(0,Math.floor((p.x-B.x0)/B.cw))),r=Math.min(111,Math.max(0,Math.floor((p.z-B.z0)/B.ch)))*112+E;p.y>B.h[r]&&(B.h[r]=p.y)}for(let g=0;g<6;g++){let E=B.h.slice();for(let b=0;b<112;b++)for(let r=0;r<112;r++){let v=b*112+r;if(E[v]>-1e8)continue;let w=-1e9;for(let[I,C]of[[1,0],[-1,0],[0,1],[0,-1]]){let Q=r+I,k=b+C;if(Q<0||k<0||Q>=112||k>=112)continue;let R=E[k*112+Q];R>w&&(w=R)}w>-1e8&&(B.h[v]=w)}}for(let g=0;g<12544;g++)B.h[g]<-1e8&&(B.h[g]=0);a.grid=B}function s(m,h){let x=a.grid;if(!x)return 0;let p=(m-x.x0)/x.cw-.5,y=(h-x.z0)/x.ch-.5;if(p<-1||y<-1||p>x.N||y>x.N)return 0;let B=Math.min(x.N-2,Math.max(0,Math.floor(p))),g=Math.min(x.N-2,Math.max(0,Math.floor(y))),E=Math.min(1,Math.max(0,p-B)),b=Math.min(1,Math.max(0,y-g)),r=x.h,v=x.N,w=r[g*v+B]*(1-E)+r[g*v+B+1]*E,I=r[(g+1)*v+B]*(1-E)+r[(g+1)*v+B+1]*E;return w*(1-b)+I*b}let f=new J,d=new J;function u(m,h,x){m.updateWorldMatrix(!0,!1),m.geometry.computeBoundingBox();let p=new J;m.matrixWorld.decompose(new J,new Zt,p);let y=m.geometry.boundingBox.clone();y.min.x-=h/p.x,y.max.x+=h/p.x,y.min.y-=h/p.y,y.max.y+=h/p.y,y.min.z-=h/p.z,y.max.z+=h/p.z,a.boxes.push({mat:m.matrixWorld.clone(),inv:m.matrixWorld.clone().invert(),bb:y,tag:x})}function A(m,h){m.updateWorldMatrix(!0,!1);let x=m.geometry.attributes.position,p=new J,y=[],B=0,g=0,E=-1e9;for(let R=0;R<x.count;R+=Math.max(1,Math.floor(x.count/2e3)))p.fromBufferAttribute(x,R).applyMatrix4(m.matrixWorld),y.push([p.x,p.z]),B+=p.x,g+=p.z,E=Math.max(E,p.y);B/=y.length,g/=y.length;let b=0,r=0,v=0;for(let[R,M]of y)b+=(R-B)**2,r+=(R-B)*(M-g),v+=(M-g)**2;let w=.5*Math.atan2(2*r,b-v),I=Math.cos(w),C=Math.sin(w),Q=1e9,k=-1e9;for(let[R,M]of y){let S=(R-B)*I+(M-g)*C;Q=Math.min(Q,S),k=Math.max(k,S)}a.lines.push({ax:B+I*Q,az:g+C*Q,bx:B+I*k,bz:g+C*k,r:h,top:E+h})}function i(m,h){let x=m.dot(h);x<0&&m.addScaledVector(h,-x)}function l(m){let h=e.position;for(let y of a.boxes){if(f.copy(h).applyMatrix4(y.inv),!y.bb.containsPoint(f))continue;let B=[f.x-y.bb.min.x,y.bb.max.x-f.x,1/0,y.bb.max.y-f.y,f.z-y.bb.min.z,y.bb.max.z-f.z],g=0;for(let E=1;E<6;E++)B[E]<B[g]&&(g=E);g===0?f.x=y.bb.min.x:g===1?f.x=y.bb.max.x:g===3?f.y=y.bb.max.y:g===4?f.z=y.bb.min.z:f.z=y.bb.max.z,h.copy(f.applyMatrix4(y.mat)),m&&(d.set(g===0?-1:g===1?1:0,g===3?1:0,g===4?-1:g===5?1:0).transformDirection(y.mat),i(m,d))}for(let y of a.lines){if(h.y>y.top)continue;let B=y.bx-y.ax,g=y.bz-y.az,E=B*B+g*g||1,b=Math.min(1,Math.max(0,((h.x-y.ax)*B+(h.z-y.az)*g)/E)),r=h.x-(y.ax+b*B),v=h.z-(y.az+b*g),w=Math.hypot(r,v);if(w<y.r){let I=y.r/Math.max(w,1e-4);h.x=y.ax+b*B+r*I,h.z=y.az+b*g+v*I,m&&w>1e-4&&i(m,d.set(r/w,0,v/w))}}let x=a.trunk;if(x&&h.y<x.top){let y=h.x-x.x,B=h.z-x.z,g=Math.hypot(y,B);if(g<x.r){let E=x.r/Math.max(g,1e-4);h.x=x.x+y*E,h.z=x.z+B*E,m&&g>1e-4&&i(m,d.set(y/g,0,B/g))}}let p=Math.max(1.2,s(h.x,h.z)+a.eye);h.y<p&&(h.y=p,m&&m.y<0&&(m.y=0))}return{COLLIDE:a,groundY:s,registerBox:u,registerLine:A,buildGroundGrid:c,collideCamera:l}}function Im({camera:e,controls:t,canvas:n,hud:o,stickEl:a,turnEl:c,collideCamera:s,fov0:f,touchFirst:d,onHeroKey:u,groundY:A=null,locked:i=()=>!1}){let l=o,m=0,h={on:!0,vel:new J,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:f};function x(){let L=new J;e.getWorldDirection(L),h.pitch=Math.asin(Qt.clamp(L.y,-1,1)),h.yaw=Math.atan2(-L.x,-L.z),h.roll=0,h.vel.set(0,0,0),h.lookX=h.lookY=0}let p={f:0,r:0},y=!1;function B(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),y=!0,l.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let g=L=>{L.pointerId===h.dragId&&(h.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",L=>{if(!(i()||!h.on||L.button>1)&&(L.pointerType==="touch"&&B(),!h.drag)){h.drag=!0,h.dragId=L.pointerId,h.lastX=L.clientX,h.lastY=L.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(L.pointerId)}catch{}}}),addEventListener("pointermove",L=>{if(i()||!h.on||!h.drag||L.pointerId!==h.dragId)return;let F=L.pointerType==="touch"?.003:.0016,D=_=>Math.max(-150,Math.min(150,_));h.lookX-=D(L.clientX-h.lastX)*F,h.lookY-=D(L.clientY-h.lastY)*F,h.lastX=L.clientX,h.lastY=L.clientY}),addEventListener("pointerup",g),addEventListener("pointercancel",g),n.addEventListener("lostpointercapture",g),n.addEventListener("contextmenu",L=>{L.preventDefault(),h.drag&&g({pointerId:h.dragId})});let E=a.querySelector(".knob"),b={id:-1,cx:0,cy:0,R:40};function r(L){let F=L.clientX-b.cx,D=L.clientY-b.cy,_=Math.hypot(F,D),G=Math.min(_/b.R,1),U=_>0?F/_:0,H=_>0?D/_:0,N=G<.12?0:(G-.12)/.88;p.r=U*N,p.f=-H*N,E.style.transform=`translate(${(U*G*b.R).toFixed(1)}px, ${(H*G*b.R).toFixed(1)}px)`}function v(L){L&&L.pointerId!==b.id||(b.id=-1,p.f=p.r=0,a.classList.remove("live"),E.style.transform="")}a.addEventListener("pointerdown",L=>{if(i()||b.id>=0)return;B();let F=a.getBoundingClientRect();b.cx=F.left+F.width/2,b.cy=F.top+F.height/2,b.id=L.pointerId,a.classList.add("live");try{a.setPointerCapture(L.pointerId)}catch{}r(L),L.preventDefault()}),a.addEventListener("pointermove",L=>{L.pointerId===b.id&&r(L)}),a.addEventListener("pointerup",v),a.addEventListener("pointercancel",v),a.addEventListener("lostpointercapture",v),d&&B();function w(L){if(i())return;let D=L>0&&Math.abs(h.lookX)+Math.abs(h.lookY)<1e-7&&!z()?1:1-Math.exp(-L*14),_=h.lookX*D,G=h.lookY*D;h.lookX-=_,h.lookY-=G,h.yaw+=_,h.pitch=Qt.clamp(h.pitch+G,-1.25,1.25);let U=h.yaw,H=h.pitch,N=Math.cos(H),P=h.ground&&h.ground.update(e.position,L),W=!!(P&&P.walk),q=W?R.set(-Math.sin(U),0,-Math.cos(U)):R.set(-Math.sin(U)*N,Math.sin(H),-Math.cos(U)*N),V=M.set(Math.cos(U),0,-Math.sin(U)),O=S.set(0,0,0);Q.w&&O.add(q),Q.s&&O.sub(q),Q.d&&O.add(V),Q.a&&O.sub(V),(p.f||p.r)&&O.addScaledVector(q,p.f).addScaledVector(V,p.r);let Y=O.lengthSq()>0,te=A?A(e.position.x,e.position.z):0,ee=te>.15?1-Math.min(1,Math.max(0,(e.position.y-te-6)/14)):0,ae=P?P.speed:18,oe=ae+(Math.min(ae,9)-ae)*ee;if(Y){let Z=O.length();O.multiplyScalar(oe*Math.min(Z,1)/Z)}let $=Y?4:6;if(Y&&(m+=L,m>=.65&&l.classList.add("used")),h.vel.lerp(O,1-Math.exp(-L*$)),!Y&&h.vel.lengthSq()<1e-4&&h.vel.set(0,0,0),e.position.addScaledVector(h.vel,L),W)h.ground.constrain(e.position,h.vel,L);else{e.position.y<1.2&&(e.position.y=1.2,h.vel.y<0&&(h.vel.y=0));let Z=e.position.x-14.5,me=e.position.z,ue=Math.hypot(Z,me);ue>300&&(e.position.x=14.5+Z*300/ue,e.position.z=me*300/ue)}h.roll=0,e.rotation.set(H,U,0,"YXZ"),W||s(h.vel),t.target.copy(e.position).addScaledVector(q,60)}let I=new Set(["w","a","s","d"]);function C(L){return L instanceof Element&&!!L.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",L=>{if(i()||L.repeat||L.isComposing||L.metaKey||L.ctrlKey||L.altKey||C(L.target))return;let F=L.key.toLowerCase();if(F==="h"){h.ground?.guiding||u();return}I.has(F)&&(Q[F]=!0,l.querySelector(`[data-key="${F}"]`).classList.add("held"),L.preventDefault())}),addEventListener("keyup",L=>{let F=L.key.toLowerCase();I.has(F)&&(Q[F]=!1,l.querySelector(`[data-key="${F}"]`).classList.remove("held"))});let Q={w:!1,a:!1,s:!1,d:!1};function k(){for(let L in Q)Q[L]=!1;l.querySelectorAll(".held").forEach(L=>L.classList.remove("held")),h.drag=!1,document.body.classList.remove("dragging"),h.lookX=h.lookY=0,h.vel.set(0,0,0),v()}addEventListener("blur",k),addEventListener("focusin",L=>{C(L.target)&&k()}),addEventListener("visibilitychange",()=>{document.hidden&&k()});let R=new J,M=new J,S=new J;function T(L){if(i()||!(Q.w||Q.a||Q.s||Q.d)||(e.getWorldDirection(R),R.y=0,R.lengthSq()<1e-6))return;R.normalize(),M.set(-R.z,0,R.x);let F=Math.max(t.getDistance(),8)*.2*L;S.set(0,0,0),Q.w&&S.addScaledVector(R,F),Q.s&&S.addScaledVector(R,-F),Q.d&&S.addScaledVector(M,F),Q.a&&S.addScaledVector(M,-F),e.position.add(S),t.target.add(S);let D=t.target.x-14.5,_=t.target.z,G=Math.hypot(D,_);if(G>260){let U=260/G,H=new J(D*(U-1),0,_*(U-1));t.target.add(H),e.position.add(H)}}function z(){return Q.w||Q.a||Q.s||Q.d||!!(p.f||p.r)||h.drag||h.vel.lengthSq()>1e-4||Math.abs(h.lookX)+Math.abs(h.lookY)>1e-4}return{FLY:h,MOVE:p,KEYS:Q,syncFromCamera:x,fly:w,walk:T,releaseMovement:k,enableTouch:B,active:z,get touchActive(){return y}}}function Cm({renderer:e,q:t,touchFirst:n,dev:o,knobs:a,mirrorTarget:c,onDprChange:s,light:f=!1,hooks:d={}}){let u=n||t.get("tier")==="phone"||f;u&&(a.shadow=2048),o&&t.get("shadow")&&(a.shadow=+t.get("shadow"));let A=S=>Math.min(S,f?1:u?1.5:2),i=A(devicePixelRatio),l=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||i,i)):i,m=l(),h=u?2e6:42e5,x=S=>{let T=innerWidth*innerHeight*S*S;return T>h?S*Math.sqrt(h/T):S},p={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:u?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},y=1/0;function B(){e.setDrawingBufferSize(innerWidth,innerHeight,x(m)),s()}function g(S){m=S,B()}let E,b=!1;function r(){clearTimeout(E),b=!1,E=setTimeout(()=>{b=innerWidth>0&&innerHeight>0},100)}function v(){return b?(b=!1,B(),!0):!1}function w(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{i=A(devicePixelRatio),m=Math.min(l(),y),r(),w()},{once:!0})}w();function I(S){let T=[];if(S.dpr!==void 0){if(S.dpr>=m)return null;let z=y;y=S.dpr,g(Math.min(m,y)),T.push(()=>{y=z,g(Math.min(l(),y))})}if(S.mirror){let z=c();if(!z)return null;let L=z.width;z.setSize(S.mirror,S.mirror),T.push(()=>z.setSize(L,L))}if(S.shadow){let z=a.shadow;a.shadow=Math.min(a.shadow||4096,S.shadow),T.push(()=>{a.shadow=z})}if(S.mirrorHalf){let z=a.mirrorHalf;a.mirrorHalf=!0,T.push(()=>{a.mirrorHalf=z})}if(S.shadowHold){let z=a.shadowHold;a.shadowHold=!0,T.push(()=>{a.shadowHold=z})}if(S.kuwHalf&&d.kuwHalf){let z=d.kuwHalf(!0);T.push(()=>d.kuwHalf(z))}if(S.samples!==void 0&&d.samples){let z=d.samples(S.samples);T.push(()=>d.samples(z))}if(S.bladeNear!==void 0&&d.bladeNear){let z=d.bladeNear(S.bladeNear);T.push(()=>d.bladeNear(z))}return p.applied.push(S),console.info("tier: "+JSON.stringify(S)+" (late frames)"),()=>{for(let z of T)z();p.applied.splice(p.applied.lastIndexOf(S),1),console.info("tier: back from "+JSON.stringify(S))}}let C=2e3,Q=1e4;function k(S){return S.sort((T,z)=>T-z),S[Math.floor(S.length*.1)]}if(p.on&&typeof requestAnimationFrame=="function"){let S=[],T=0,z=performance.now(),L=F=>{let D=F-z;z=F,D>0&&D<200&&(S.push(D),T+=D),T>=C&&S.length>=30&&(p.period=Math.min(p.period,k(S)),S.length=0,T=0),!p.readyAt&&performance.now()-p.t0<6e4&&requestAnimationFrame(L)};requestAnimationFrame(F=>{z=F,requestAnimationFrame(L)})}function R(S,T,z=20){if(S>=200||(p.dts.push(S),p.span+=S,p.span<C||p.dts.length<30))return;let L=p.dts;p.dts=[],p.span=0,p.period=Math.min(p.period,k(L));let F=Math.max(1.5*p.period,z),D=0;for(let G of L)G>F&&D++;if(p.late=D/L.length,p.late>.2){if(p.calm=0,T-p.lastDown<4e3&&p.lastStepUp<p.lastDown)return;for(;p.step<p.ladder.length;){let G=p.step++,U=I(p.ladder[G]);if(U){p.undo.push({i:G,undo:U}),p.lastDown=T;break}}return}p.calm=p.late<.02?p.calm+C:0;let _=p.undo[p.undo.length-1];p.calm<Q||!_||(p.ups[_.i]||0)>=2||(p.undo.pop(),_.undo(),p.step=_.i,p.ups[_.i]=(p.ups[_.i]||0)+1,p.calm=0,p.lastStepUp=T)}return{memory:u,light:f,TIER:p,get dpr(){return m},fitDpr:x,applyDpr:g,tierApply:I,tierStep:R,wholeLadder:()=>{for(let S of p.ladder)I(S);p.step=p.ladder.length},requestResize:r,resizeForFrame:v,get resizePending(){return b}}}function Sm(e){let n=new Uint8Array(131072),o=30263;function a(i,l){let m=new Float32Array(i*l);for(let h=0;h<m.length;h++)o=Math.imul(o,1664525)+1013904223>>>0,m[h]=o/4294967296-.5;return(h,x)=>{let p=h*i/256,y=x*l/256,B=Math.floor(p),g=Math.floor(y),E=p-B,b=y-g,r=v=>m[v*i+B]*(1-E)+m[v*i+(B+1)%i]*E;return r(g)*(1-b)+r((g+1)%l)*b}}let c=a(256,256),s=a(108,132),f=a(36,95),d=a(21,18),u=i=>Math.min(255,Math.max(0,Math.round(127.5+255*i)));for(let i=0;i<256;i++)for(let l=0;l<256;l++){let m=2*(i*256+l),h=f(l,i);n[m]=u(.54*c(l,i)+.67*s(l,i)+.38*h),n[m+1]=u(1.08*d(l,i)+.46*h)}let A=new e.DataTexture(n,256,256,e.RGFormat);return A.wrapS=A.wrapT=e.RepeatWrapping,A.minFilter=A.magFilter=e.LinearFilter,A.needsUpdate=!0,A}function Mm({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new xr(2,2,{minFilter:Ut,magFilter:Ut,colorSpace:mo,samples:t});o.depthTexture=new Ii(2,2),o.depthTexture.type=Uf;let a=new Ta,c=new iA(-1,1,1,-1,0,1),s=new Ht({uniforms:{tPaper:{value:Sm(Je)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uFast:{value:0},uRes:{value:new Le(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});a.add(new Ie(new Do(2,2),s));let f=n,d,u;function A(){let r=f?Ut:Wn,v={type:on,minFilter:r,magFilter:r,depthBuffer:!1,generateMipmaps:!1};d?.dispose(),u?.dispose(),d=new xr(2,2,{...v,minFilter:Wn,magFilter:Wn}),u=new xr(2,2,v)}A();let i=new Ht({glslVersion:v0,uniforms:{tA:{value:null},uStep:{value:new Le}},vertexShader:`varying vec2 vUv;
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
      }`}),l=new Ht({glslVersion:v0,uniforms:{tA:{value:null},uStep:{value:new Le}},vertexShader:i.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),m=new Ta,h=new Ta;m.add(new Ie(new Do(2,2),i)),h.add(new Ie(new Do(2,2),l));let x=(()=>{let r=e.getContext();return!!(r.getExtension("EXT_color_buffer_float")||r.getExtension("EXT_color_buffer_half_float"))})();x||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function p(){let r=e.getPixelRatio(),v=Math.floor(innerWidth*r),w=Math.floor(innerHeight*r);o.setSize(v,w);let I=f?.5:1;d.setSize(Math.ceil(v*I),Math.ceil(w*I)),u.setSize(d.width,d.height),s.uniforms.tDepth.value=o.depthTexture,s.uniforms.uRes.value.set(v,w)}p();function y(r,v,w){s.uniforms.uNear.value=v.near,s.uniforms.uFar.value=v.far,e.setRenderTarget(o),e.render(r,v);let I=x&&!w.kuwLoop&&s.uniforms.uRadius.value===4&&s.uniforms.uMix.value>.001;if(I){let C=i.uniforms;C.tA.value=o.texture,C.uStep.value.set(1/o.width,0),e.setRenderTarget(d),e.render(m,c),l.uniforms.tA.value=d.texture,l.uniforms.uStep.value.set(0,1/d.height),e.setRenderTarget(u),e.render(h,c),s.uniforms.tBox.value=u.texture}s.uniforms.uFast.value=I?1:0,e.setRenderTarget(null),e.render(a,c)}async function B(r,v){let w=e.getRenderTarget();try{e.setRenderTarget(o);let I=e.compileAsync(r,v),C=x&&Promise.all([m,h].map(k=>e.compileAsync(k,c)));e.setRenderTarget(null);let Q=e.compileAsync(a,c);await Promise.all([I,C,Q])}finally{e.setRenderTarget(w)}}function g(r){o.samples!==r&&(o.samples=r,o.dispose())}function E(r){f!==!!r&&(f=!!r,A(),p())}return{material:s,resize:p,render:y,prepare:B,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:d.width,h:d.height,bpp:16}],setSamples:g,setKuwaharaHalf:E,get kuwaharaHalf(){return f},get samples(){return o.samples},get target(){return o}}}function Nc(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function Qm(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),a=Math.max(n.y-t.z,0,t.z-n.y-n.w),c=Math.hypot(o,a);return c<=8?1:1-Nc(8,32,c)*(1-Nc(.06,.16,(t.y-.02)/c))}function Rm(e,t,n,o){let a=e?.tex?.image,c=e?.uniforms?.uGroundBox?.value;if(!a?.data||!c||t.y>10||t.y<.5)return n;let{width:s,height:f,data:d}=a,u=(t.x-c.x)*s/c.z-1,A=(t.z-c.y)*f/c.w-1;if(!(u>=-.5&&A>=-.5&&u<s-1&&A<f-1))return n;let i=Math.max(0,u),l=Math.max(0,A),m=Math.floor(i),h=Math.floor(l),x=i-m,p=l-h,y=4*(m+h*s)+3,B=y+4*s,g=d[y]+(d[y+4]-d[y])*x,E=d[B]+(d[B+4]-d[B])*x,b=8-(g+(E-g)*p)*(16/255),r=Nc(2.9,6.3,b)*(1-Nc(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*r}var ai=class e extends Ie{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new bi;let o=this,a=n.color!==void 0?new ft(n.color):new ft(8355711),c=n.textureWidth||512,s=n.textureHeight||512,f=n.clipBias||0,d=n.shader||e.ReflectorShader,u=n.multisample!==void 0?n.multisample:4,A=new Bi,i=new J,l=new J,m=new J,h=new nt,x=new J(0,0,-1),p=new vt,y=new J,B=new J,g=new vt,E=new nt,b=new nt,r=this.camera,v=new xr(c,s,{samples:u,type:on}),w=new nt;this.projectionInverse=w,n.soft&&(v.texture.generateMipmaps=!0,v.texture.minFilter=yi,v.depthTexture=new Ii(c,s));let I=new Ht({name:d.name!==void 0?d.name:"unspecified",uniforms:sA.clone(d.uniforms),fragmentShader:d.fragmentShader,vertexShader:d.vertexShader});I.uniforms.tDiffuse.value=v.texture,I.uniforms.color.value=a,I.uniforms.textureMatrix.value=E,this.material=I,this.onBeforeRender=function(C,Q,k){if(o.holdAll&&!o.holdDirection||(l.setFromMatrixPosition(o.matrixWorld),m.setFromMatrixPosition(k.matrixWorld),h.extractRotation(o.matrixWorld),i.set(0,0,1),i.applyMatrix4(h),y.subVectors(l,m),y.dot(i)>0))return;if(y.reflect(i).negate(),y.add(l),h.extractRotation(k.matrixWorld),x.set(0,0,-1),x.applyMatrix4(h),x.add(m),B.subVectors(l,x),B.reflect(i).negate(),B.add(l),r.position.copy(y),o.holdAll){r.updateMatrixWorld(),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(b),E.multiply(r.matrixWorldInverse),E.multiply(o.matrixWorld);return}if(r.up.set(0,1,0),r.up.applyMatrix4(h),r.up.reflect(i),r.lookAt(B),r.far=k.far,r.updateMatrixWorld(),r.projectionMatrix.copy(k.projectionMatrix),r.projectionMatrix.elements[8]*=-1,o.margin>1){let L=r.projectionMatrix.elements,F=o.margin;L[0]/=F,L[5]/=F,L[8]/=F,L[9]/=F}{let L=r.projectionMatrix.elements,F=L[14]/(L[10]-1),D=6e4;L[10]=-(D+F)/(D-F),L[14]=-2*D*F/(D-F)}b.copy(r.projectionMatrix),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(r.projectionMatrix),E.multiply(r.matrixWorldInverse),E.multiply(o.matrixWorld),A.setFromNormalAndCoplanarPoint(i,l),A.applyMatrix4(r.matrixWorldInverse),p.set(A.normal.x,A.normal.y,A.normal.z,A.constant);let R=r.projectionMatrix;if(g.x=(Math.sign(p.x)+R.elements[8])/R.elements[0],g.y=(Math.sign(p.y)+R.elements[9])/R.elements[5],g.z=-1,g.w=(1+R.elements[10])/R.elements[14],p.multiplyScalar(2/p.dot(g)),R.elements[2]=p.x,R.elements[6]=p.y,R.elements[10]=p.z+1-f,R.elements[14]=p.w,o.holdTexture)return;w.copy(R).invert(),o.visible=!1;let M=C.getRenderTarget(),S=C.xr.enabled,T=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(v),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(Q,r),C.xr.enabled=S,C.shadowMap.autoUpdate=T,C.setRenderTarget(M);let z=k.viewport;z!==void 0&&C.state.viewport(z),o.visible=!0},this.getRenderTarget=function(){return v},this.dispose=function(){v.dispose(),o.material.dispose()}}};ai.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function km(e){let t=null,n=!1,o=!1,a=!1,c=0,s=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(f){return f||(o=a=!1,c=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(a=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),a},begin(f){t||f<c||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(s,t),c=f+(a?75:240)))},end(){n&&(e.endQuery(s),n=!1)}}}function Tm(e,t,n,o,a=!1){return e&&n>=0&&n<(t?330:a?125:o?63:32)}function Dm({renderer:e,camera:t,scene:n,memoryTier:o,time:a,shadow:c,boatWaterline:s,sun:f,dev:d=[],ground:u=null,mirror:{MIRROR:A,MIRROR_KEEP:i,LOD:l,knobs:m,applyBladeLod:h,skip:x=[],leaf:p=null,holdFrame:y=null,lods:B=null}}){let g=new ai(new Si(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});g.margin=o?1.12:1;{let T=e.getContext();!T.getExtension("EXT_color_buffer_float")&&!T.getExtension("EXT_color_buffer_half_float")&&(g.getRenderTarget().texture.type=fo)}g.rotation.x=-Math.PI/2,g.position.set(14.5,.02,0);let E=g.material;E.uniforms.uTime=a,Object.assign(E.uniforms,{uShMatrix:c.matrix,uShMap:c.map,uShSize:c.size,uShOn:c.on,uShLite:c.lite}),E.uniforms.uBoatPointCount={value:0},E.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new J)},E.uniforms.uBoatCenter={value:new Le},s.then(T=>{mx(T).forEach((z,L)=>E.uniforms.uBoatPlanes.value[L].set(...z)),E.uniforms.uBoatCenter.value.set(...T.center),E.uniforms.uBoatPointCount.value=T.polygon.length}).catch(T=>console.error(T));let b=g.getRenderTarget(),r=km(e.getContext()),v=-1/0;Object.assign(E.uniforms,{tMirrorDepth:{value:b.depthTexture},uMirrorProjInv:{value:g.projectionInverse},uMirrorRad:{value:new Le(1,1)},uMirrorSize:{value:new Le(b.width,b.height)},uSoft:{value:new Le(.008,1)}}),E.uniforms.uSun=f;let w=Array.from({length:6},()=>new vt(0,0,0,0));E.uniforms.uRip={value:w},E.uniforms.uGlitter={value:new vt(.1,.35,.1,.6)},Object.assign(E.uniforms,{uBoatAxis:wt.axis,uBoatHeave:wt.heave,uBoatRoll:wt.roll,uBoatPitch:wt.pitch}),E.uniforms.uCamF={value:new Le(0,-1)},E.uniforms.uVfov={value:Qt.degToRad(t.fov)},E.uniforms.uCamPitch={value:0},u&&Object.assign(E.uniforms,u.uniforms,{uBedTile:Cn.bed}),o&&(E.defines=Object.assign(E.defines||{},{CHEAP_WATER:""}));for(let T of d)E.defines=Object.assign(E.defines||{},{["WDEV_"+T.toUpperCase()]:""});g.updateMatrixWorld(!0),E.uniforms.uSeaWorldInverse={value:g.matrixWorld.clone().invert()},E.polygonOffset=!1,u&&(E.blending=Hf,E.blendSrcAlpha=Nf,E.blendDstAlpha=Pf),E.vertexShader=`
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
`+ra+IA:""}
    ${y1}
    ${N0}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${Os}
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
    }`;{let T=g.onBeforeRender,z=new po,L=new nt,F=[];g.drawMirror=function(..._){if(m.noMirror)return;let G=m.mirrorHoldMode!=="texture";g.holdAll=C&&G,g.holdDirection=m.mirrorHoldMode==="direction",g.holdTexture=C&&!G;let U=()=>{T.apply(this,_);let P=g.camera.projectionMatrix.elements;E.uniforms.uMirrorRad.value.set(P[0]/2,P[5]/2),E.uniforms.uMirrorSize.value.set(b.width,b.height)};if(C){(!g.holdAll||g.holdDirection)&&U();return}Q.copy(t.matrixWorld),k.copy(t.projectionMatrix),v=performance.now(),B&&B.mirror(),A.value=1;let H=i.value;m.mirrorKeep===void 0&&(i.value=Rm(u,t.position,H,o));let N=m.mirrorKeep===void 0?Qm(u,t.position):0;h(t,i.value,l.value>=.5,m.lodRangeOff,!0,N),p&&p.mirror();for(let P of x)F.push(P.visible),P.visible=!1;try{U()}finally{A.value=0,i.value=H;for(let P=x.length-1;P>=0;P--)x[P].visible=F.pop();p&&p.main(),B&&B.main(),h(t,1,l.value>=.5,m.lodRangeOff)}};let D=n.onAfterShadows;n.onAfterShadows=function(_,G,U){D&&D.apply(this,arguments),!(U!==t||!g.visible)&&(L.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),z.setFromProjectionMatrix(L),(!g.frustumCulled||z.intersectsObject(g))&&g.drawMirror(_,G,U))},g.onBeforeRender=function(_,G,U){U===t&&r.begin(performance.now())},g.onAfterRender=function(_,G,U){U===t&&r.end()}}g.renderOrder=1,n.add(g);let I=new J,C=!1,Q=new nt,k=new nt,R=()=>m.mirrorHold!==void 0&&m.mirrorHold!==null?!!m.mirrorHold:(m.mirrorHalf!==void 0?m.mirrorHalf:o)&&!m.mirrorEveryFrame&&!!(y?y():(M++&1)===1),M=0;function S(T,z,L=!1,F=null){let D=F?Math.hypot(T.position.x-F.x,T.position.z-F.z):1/0,_=L?0:Qt.smoothstep(D,3.2,6.4);z.value=g.position.y=.02+_*(F1(E.uniforms.uTime.value)-.02),g.updateMatrixWorld(),E.uniforms.uSeaWorldInverse.value.copy(g.matrixWorld).invert(),T.updateWorldMatrix(!0,!1);let G=Q.equals(T.matrixWorld)&&k.equals(T.projectionMatrix),U=r.update(G),H=performance.now()-v;m.mirrorHold!=null||m.mirrorEveryFrame||m.mirrorHalf===!1?C=R()&&(m.mirrorHold!=null||G):C=Tm(G,U,H,o,R()),!(C&&m.mirrorHoldMode!=="texture")&&(T.getWorldDirection(I),g.material.uniforms.uCamPitch.value=Math.min(Math.max(-I.y,0),1),g.material.uniforms.uVfov.value=Qt.degToRad(T.fov),I.y=0,I.lengthSq()>1e-6&&(I.normalize(),g.material.uniforms.uCamF.value.set(I.x,I.z)))}return{mesh:g,updateCamera:S,ripples:w}}function mx({polygon:e,center:t}){return e.map(([n,o],a)=>{let[c,s]=e[(a+1)%e.length],f=Math.hypot(c-n,s-o);if(!f)return[0,0,1];let d=(s-o)/f,u=(n-c)/f;return[d,u,d*(n-t[0])+u*(o-t[1])]})}var zm=new Set(["_BROOT","_BMETA","_SROOT","_SMETA","_LEAF_PIVOT","_LEAF_AXIS","_LEAF_SEED"]),Pl={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Zo=(e,t)=>!!(e.attributes[t]||e.attributes[t+"q"]||e.userData.treeRows&&t in Pl);function Gl(e,t){let n=e.attributes[t];if(n)return n;let o=e.userData.treeRows;if(o&&t in Pl){let f=Pl[t],d=o.rows,u=o.ids,A=(i,l)=>d[u.getX(i)*20+f+l];return{count:u.count,getX:i=>A(i,0),getY:i=>A(i,1),getZ:i=>A(i,2)}}let a=e.attributes[t+"q"],c=e.userData.quantGpu&&e.userData.quantGpu[t];if(!a||!c)return null;let s=(f,d)=>c.c[d]+c.h[d]*a.getComponent(f,d);return{count:a.count,getX:f=>s(f,0),getY:f=>s(f,1),getZ:f=>s(f,2)}}var Pc=new Map;async function _m(e,t,n){let o=e.userData.treeTable,a=e.attributes._tree_id;if(!o||!a)return;let c=Pc.get(o);if(!c){let s=t.getObjectByName(o),f=s&&(s.geometry||s.children[0]?.geometry);if(!f){console.warn("tree table missing: "+o);return}let d=p=>{let y=p==="_BROOT"?"position":p.toLowerCase(),B=f.attributes[y]||f.attributes[y+"q"],g=f.userData.quant&&f.userData.quant[p==="_BROOT"?"POSITION":p]||f.userData.quantGpu&&f.userData.quantGpu[y],E=B.isInterleavedBufferAttribute?B.data.array:B.array,b=E instanceof Int16Array;return{count:B.count,n:B.itemSize,get:(r,v)=>b?g.c[v]+g.h[v]*B.getComponent(r,v):B.getComponent(r,v)}},u=["_BROOT","_BMETA","_SROOT","_SMETA","_LEAF_PIVOT","_LEAF_AXIS","_LEAF_SEED"].map(d),A=u[0].count,i=new Float32Array(A*20);for(let p=0;p<A;p++){n&&!(p%2048)&&await n();let y=p*20;for(let B of u)for(let g=0;g<B.n;g++)i[y++]=B.get(p,g)}let l=1024,m=Math.ceil(A*5/l),h=new Float32Array(l*m*4);h.set(i.subarray(0,Math.min(i.length,l*m*4)));let x=new Ko(h,l,m,To,Gr);x.magFilter=x.minFilter=Wn,x.needsUpdate=!0,c={rows:i,tex:x,n:A,uniforms:{uTreeTab:{value:x},uTreeTabW:{value:l}}},Pc.set(o,c),s.visible=!1,s.removeFromParent(),console.info(`tree table ${o}: ${A} records, ${l}x${m} float texels`)}e.userData.treeRows={rows:c.rows,ids:a}}function Lm(e,t){let n=e.userData.treeRows&&Pc.get(e.userData.treeTable);if(!n||t.length!==n.n)return!1;let o=n.tex.image.data;for(let a=0;a<n.n;a++)n.rows[a*20+19]=t[a],a*20+19<o.length&&(o[a*20+19]=t[a]);return n.tex.needsUpdate=!0,!0}var Aa=e=>e.userData.treeRows?e.userData.treeRows.rows:null;function Ul(e){if(e.userData.treeRows)return{__define:"TREE_TAB",...Pc.get(e.userData.treeTable).uniforms};let t=e.userData.quantGpu;if(!t)return null;let n={},o={_broot:"Broot",_bmeta:"Bmeta",_sroot:"Sroot",_smeta:"Smeta",_leaf_pivot:"LeafPivot",_leaf_axis:"LeafAxis",_leaf_seed:"LeafSeed"};for(let[a,c]of Object.entries(o)){let s=t[a];s&&(n["u"+c+"C"]={value:s.c.length===1?s.c[0]:new J(...s.c)},n["u"+c+"H"]={value:s.h.length===1?s.h[0]:new J(...s.h)})}return{__define:"TREE_Q",...n}}var Gc=.008333333333333333,Wl=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function Fm(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function Nm(){return{remainder:0,trunk:Fm(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>Fm(.53+.3*Wl(t),.3+.12*Wl(t+9),.95+.35*Wl(t+3),2.2))}}function Hm(e,t,n,o){let a=Math.hypot(...t),c=e.drag*a/(1+a*a/36),s=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let f=0;f<2;f++)e.a[f]=c*t[f]-s*e.d[f]-2*e.damping*e.w*e.v[f]-.24*(n?.[f]||0),e.v[f]+=e.a[f]*o,e.d[f]+=e.v[f]*o}function Pm(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=Gc;)Hm(e.trunk,n,null,Gc),e.branches.forEach((a,c)=>Hm(a,o[c],e.trunk.a,Gc)),e.remainder-=Gc}var si={centers:[[32.04795687668068,15.272394050647152,-2.9930031889886366],[34.04525666965455,13.5469589159488,-2.909783447090909],[30.50718275067227,12.511697835129787,-3.0572012755954545],[28.50988295769841,10.096088646552094,-3.140421017493182],[32.33328541853409,9.751001619612424,-2.9811146544318183],[31.534365501344546,7.737993962464345,-3.0144025511909094]],radii:[[1.4495844681818182,1.8945277778987915,2.2],[1.5729533590909088,1.3044289618319547,2.2],[3.1150644954545457,1.5218337888039473,2.9000000000000004],[2.251482259090909,1.925585610323362,2.9000000000000004],[2.8066422681818177,2.1740482697199246,2.9000000000000004],[.801897790909091,1.0870241348599623,1.2000000000000002]],right:[.999133,0,.04163],depth:[.04163,0,-.999133]};var Gm=`varying vec3 vSnag;
float snagHash(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453); }
float snagNoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(snagHash(i),snagHash(i+vec2(1.,0.)),f.x),mix(snagHash(i+vec2(0.,1.)),snagHash(i+vec2(1.,1.)),f.x),f.y); }
`,Um=`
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
`;function Wm({wind:e,collide:t,treeDrop:n,names:o,build:a}){let c=null,s={base:3,height:17,cx:24,cz:3,tmp:new Le,bbox:null,dynamics:Nm(),uTrunk:{value:new Le},uBranch:{value:Array.from({length:6},()=>new Le)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Le},uWidth:{value:12},init(y){this.bbox?this.bbox.union(y):this.bbox=y.clone(),y=this.bbox,this.base=y.min.y,this.height=y.max.y-y.min.y,this.cx=(y.min.x+y.max.x)/2,this.cz=(y.min.z+y.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(y.max.x-y.min.x,y.max.z-y.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(y){let B=e();B.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let g=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let E=Array.from({length:6},(b,r)=>{let v=r*2.39996323;return B.at(this.cx+Math.cos(v)*this.uWidth.value*.3,this.base+this.height*(.42+r*.095),this.cz+Math.sin(v)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});Pm(this.dynamics,y,g,E),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((b,r)=>b.fromArray(this.dynamics.branches[r].d))}},f={centers:{value:si.centers.map(y=>new J(y[0],y[1]+n,y[2]))},radii:{value:si.radii.map(y=>new J(...y))},right:{value:new J(...si.right)},depth:{value:new J(...si.depth)}},d=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function u(y){if(y&&y.isCompressedTexture){y.userData.bled=!0;return}if(!y||!y.image||y.userData.bled)return;let B=performance.now(),g=y.image.width,E=y.image.height,b=document.createElement("canvas");b.width=g,b.height=E;let r=b.getContext("2d",{willReadFrequently:!0});r.drawImage(y.image,0,0);let v=r.getImageData(0,0,g,E),w=v.data,I=g*E,C=new Float32Array(I),Q=0,k=0,R=0,M=0;for(let F=0;F<I;F++){let D=w[F*4],_=w[F*4+1],G=w[F*4+2],U=(Math.max(D,_,G)-Math.min(D,_,G))/255,H=Math.min(Math.max((U-.05)/.07,0),1),N=H*H*(3-2*H);C[F]=N,N>.95&&(Q+=D,k+=_,R+=G,M++)}let S=Q/Math.max(M,1),T=k/Math.max(M,1),z=R/Math.max(M,1),L=228;for(let F=0;F<I;F++){let D=C[F],_=F*4;if(D<.5)w[_]=S,w[_+1]=T,w[_+2]=z;else if(D<1)for(let G=0;G<3;G++)w[_+G]=Math.min(255,Math.max(0,(w[_+G]-(1-D)*L)/D));w[_+3]=Math.round(D*255)}r.putImageData(v,0,0),y.image=b,y.needsUpdate=!0,y.userData.bled=!0,console.info(`leaf atlas: ${M} leaf texels of ${I}, backdrop -> (${S|0},${T|0},${z|0}), ${(performance.now()-B).toFixed(0)} ms`)}let A={mask:{value:null},box:{value:new vt(0,0,1,1)}};{let y=ia;A.box.value.set(y.x0,y.y0,1/(y.x1-y.x0),1/(y.y1-y.y0)),c=new Promise((B,g)=>new qn().load("./tree-crown-mask.png?v="+a,E=>{E.minFilter=Ut,E.magFilter=Ut,E.generateMipmaps=!1,E.wrapS=Un,E.wrapT=Un,E.colorSpace=gr,B(E)},void 0,g)).catch(B=>{console.warn("tree-crown-mask.png did not load; the crown keeps every leaf",B);let g=document.createElement("canvas");g.width=g.height=1;let E=g.getContext("2d");E.fillStyle="rgb(255,128,0)",E.fillRect(0,0,1,1);let b=new Ci(g);return b.colorSpace=gr,b})}let i=`uniform sampler2D uCrownMask; uniform vec4 uCrownBox; uniform float uLeafKeep; varying float vLightBias;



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
    transformed+=limbCurve(position+vec3(shift.x,0.,shift.y));`,x=`
    {
      vec3 drawn = _leaf_pivot; drawn.xz += crownSpread(drawn.xz, uTreeC);
      vec2 cm = clamp((drawn.xy - uCrownBox.xy) * uCrownBox.zw, 0.0, 1.0);



      vec4 cmask = texture2D(uCrownMask, cm);
      float crown = smoothstep(0.10, 0.35, cmask.r);
      vLightBias = cmask.g - 0.5;
      if (_leaf_seed > uLeafKeep * crown) transformed = vec3(0.0, -1.0e4, 0.0);
      transformed.xz+=drawn.xz-_leaf_pivot.xz;
      transformed+=limbCurve(drawn);
    }`;async function p(y,B,g,E=null,b=null){let r=null,v=null;if(y.traverse(ne=>{if(!ne.isMesh)return;let ve=ne.material?.name||"";ve.includes(o.bark)&&Zo(ne.geometry,"_sroot")?r=ne:ve.includes(o.leaf)&&Zo(ne.geometry,"_leaf_pivot")&&(v=ne)}),!r||!v||!A.mask.value||!g)return null;let w=Aa(r.geometry),I=Aa(v.geometry);if(!w||!I)return null;let C=performance.now(),Q=A.mask.value.image,k=Q.width,R=Q.height,M=document.createElement("canvas");M.width=k,M.height=R;let S=M.getContext("2d",{willReadFrequently:!0});S.drawImage(Q,0,0);let T=S.getImageData(0,0,k,R).data,z=A.box.value,L=s.uCentre.value,F=ne=>Math.min(Math.max(ne,0),1),D=(ne,ve)=>{let Ae=F((ne-z.x)*z.z),Me=F((ve-z.y)*z.w),K=Math.min(k-1,Math.floor(Ae*k)),fe=Math.min(R-1,Math.floor((1-Me)*R));return T[(fe*k+K)*4]/255},_=(ne,ve)=>{let Ae=F((ne-z.x)*z.z)*k-.5,Me=(1-F((ve-z.y)*z.w))*R-.5,K=Math.floor(Ae),fe=Math.floor(Me),be=Ae-K,Re=Me-fe,Qe=(tt,Ge)=>T[(Math.min(R-1,Math.max(0,Ge))*k+Math.min(k-1,Math.max(0,tt)))*4]/255;return(Qe(K,fe)*(1-be)+Qe(K+1,fe)*be)*(1-Re)+(Qe(K,fe+1)*(1-be)+Qe(K+1,fe+1)*be)*Re},G=(ne,ve,Ae)=>{let Me=F((Ae-ne)/(ve-ne));return Me*Me*(3-2*Me)},U=ne=>ne+(ne-L.x)*.18,H=(ne,ve)=>{let Ae=ve-L.y,Me=1-G(-2,.5,ne-L.x);return ve+(Ae*.18+Ae*.35*Me)},N=.25,P=2,W=z.x-1,q=z.y-1,V=L.y-8,O=Math.ceil(18/N),Y=Math.ceil(20/N),te=Math.ceil(16/N),ee=new Uint8Array(O*Y*te),ae=new Uint8Array(ee.length),oe=v.geometry.attributes._tree_id,$=new Uint32Array(g.n1);for(let ne=0;ne<oe.count;ne+=3)$[oe.getX(ne)]++;let Z=new Uint32Array(g.nu),me=0;for(let ne=0;ne<$.length;ne++){if(b&&!(ne%2048)&&await b(),!$[ne]||E&&E(ne))continue;let ve=ne*20,Ae=I[ve+18];if(Ae>B)continue;let Me=I[ve+12],K=I[ve+13],fe=U(Me);if(Ae>B*G(.1,.35,D(fe,K)))continue;let be=g.unitOf1[ne],Re=H(Me,I[ve+14]);be===65535?me+=$[ne]:Z[be]+=$[ne];let Qe=Math.floor((fe-W)/N),tt=Math.floor((K-q)/N),Ge=Math.floor((Re-V)/N);if(Qe>=0&&tt>=0&&Ge>=0&&Qe<O&&tt<Y&&Ge<te){let et=(Ge*Y+tt)*O+Qe;if(ae[et])continue;ae[et]=1}for(let et=-P;et<=P;et++)for(let de=-P;de<=P;de++)for(let He=-P;He<=P;He++){if(et*et+de*de+He*He>P*P+1)continue;let Ne=Qe+et,ot=tt+de,Oe=Ge+He;Ne<0||ot<0||Oe<0||Ne>=O||ot>=Y||Oe>=te||(ee[(Oe*Y+ot)*O+Ne]|=et*et+de*de+He*He<2?3:1)}}let ue=r.geometry.attributes.position,le=r.geometry.attributes._tree_id,pe=ue.count,he=new Float32Array(g.nu*3),Te=new Int16Array(g.nu).fill(-1);for(let ne=0;ne<pe;ne++){let ve=le.getX(ne),Ae=g.unitOf0[ve];Ae===65535||g.girth[ve]<=Te[Ae]||(Te[Ae]=g.girth[ve],he[Ae*3]=ue.getX(ne),he[Ae*3+1]=ue.getY(ne),he[Ae*3+2]=ue.getZ(ne))}let Fe=(ne,ve,Ae,Me,K)=>{let fe=Math.abs(w[ne+6])>1;return Math.hypot(Ae-(fe?w[ne+6]:he[ve*3]),Me-(fe?w[ne+7]:he[ve*3+1]),K-(fe?w[ne+8]:he[ve*3+2]))},ke=new Float32Array(pe),ie=new Float32Array(g.nu),ge=new Uint32Array(g.nu),re=new Uint32Array(g.nu),se=new Uint8Array(g.nu),Ce=new Uint8Array(g.nu),Se=z.y+4.5;for(let ne=0;ne<pe;ne++){b&&ne%8192===0&&await b();let ve=le.getX(ne),Ae=g.unitOf0[ve];if(Ae===65535)continue;let Me=ve*20,K=w[Me+11]>=.5;ge[Ae]++,Ce[Ae]||(Ce[Ae]=1,K&&w[Me+7]>Se&&_(w[Me+6],w[Me+7])<.4&&(se[Ae]=1));let fe=ue.getX(ne),be=ue.getY(ne),Re=ue.getZ(ne);if(be<Se)continue;let Qe=U(fe),tt=H(fe,Re),Ge=Math.floor((Qe-W)/N),et=Math.floor((be-q)/N),de=Math.floor((tt-V)/N),He=Ge>=0&&et>=0&&de>=0&&Ge<O&&et<Y&&de<te,Ne=He?ee[(de*Y+et)*O+Ge]:0,ot=!Ne,Oe=ke[ne]=Fe(Me,Ae,fe,be,Re);if(Ne>1&&Oe>ie[Ae]&&(ie[Ae]=Oe),D(Qe,be)<.45){re[Ae]++;continue}K&&ot&&re[Ae]++}let Be=new Float32Array(g.nu),De=new Uint32Array(g.nu).fill(4294967295);for(let ne=0;ne<g.n0;ne++)g.unitOf0[ne]!==65535&&(De[g.unitOf0[ne]]=ne*20);for(let ne=0;ne<g.nu;ne++){let ve=De[ne],Ae=g.parent[ne]===65535?4294967295:De[g.parent[ne]];ve!==4294967295&&Ae!==4294967295&&(Be[ne]=Fe(Ae,g.parent[ne],w[ve+6],w[ve+7],w[ve+8]))}return{total:ge,out:re,rootOut:se,far:ke,leafy:ie,on:Be,drawn:Z,drawnNone:me,ms:Math.round(performance.now()-C)}}return{Tree:s,TREE_VOLUME:f,CROWN:A,LEAF_CUTOUT:d,LEAF_SHAPE_DECL:i,BARK_DECL:l,BARK_SHAPE:h,LEAF_SHAPE:x,bleedLeafAtlas:u,judgeTwigs:p,BARK_GIRTH:m,ready:()=>c.then(y=>{A.mask.value=y})}}var Wo={NONE:65535,ALL:1,CROSS:2,SECONDARY:4,THICK:8},Uc=["all","cross","off"],Om="cross",gx=1314017364,vx=288;function qm(e){let t=new DataView(e);if(t.getUint32(0,!0)!==gx)throw new Error("tree-prune.bin: not a prune file");let n=t.getUint32(8,!0),o=t.getUint32(12,!0),a=t.getUint32(16,!0),c=[0,1,2].map(m=>t.getFloat32(20+4*m,!0)),s=[0,1].map(m=>Array.from({length:8},(h,x)=>{let p=32+m*128+x*16;return[t.getUint32(p,!0),t.getFloat32(p+4,!0),t.getFloat32(p+8,!0),t.getFloat32(p+12,!0)]})),f=vx,d=m=>{let h=new Uint16Array(e,f,m);return f+=2*m,h},u=d(n),A=d(o),i=d(a),l=new Uint8Array(e,f,a);return f+=a,{n0:n,n1:o,nu:a,flat:c,samples:s,unitOf0:u,unitOf1:A,parent:i,flags:l,girth:new Uint8Array(e,f,n)}}function Vm(e,t,n){return!e||!t||!n||t.length!==e.n0*20||n.length!==e.n1*20?!1:[t,n].every((o,a)=>e.samples[a].every(([c,s,f,d])=>Math.abs(o[c*20+6]-s)<.002&&Math.abs(o[c*20+7]-f)<.002&&Math.abs(o[c*20+8]-d)<.002))}function xx(e,t,n,o=.5,a=5){let c=t==="all"?Wo.ALL:t==="cross"?Wo.CROSS:0,s=new Uint8Array(e.nu),f=u=>!!n&&(n.rootOut[u]||n.total[u]>0&&n.out[u]>o*n.total[u])&&(!n.drawn||n.drawn[u]<=a);for(let u=0;u<e.nu;u++)e.flags[u]&Wo.SECONDARY||(s[u]=e.flags[u]&c||f(u)?1:0);let d=new Uint8Array(e.nu);for(let u=0;u<e.nu;u++)!(e.flags[u]&Wo.SECONDARY)&&!s[u]&&e.parent[u]!==Wo.NONE&&(d[e.parent[u]]=1);for(let u=0;u<e.nu;u++)e.flags[u]&Wo.SECONDARY&&(s[u]=f(u)&&!d[u]?1:0);return s}function yx(e,t,n,o=.3,a=25){if(!t?.far)return n;for(let c=0;c<e.nu;c++){let s=e.parent[c];!n[c]&&s!==Wo.NONE&&t.drawn[c]<=a&&t.on[c]>t.leafy[s]+o&&(n[c]=1)}return n}function wx(e,t,n,o){if(!t?.far)return null;let{far:a,on:c}=t,s=Float32Array.from(t.leafy),f=new Uint8Array(a.length);for(let d=0;d<e.nu;d++){let u=e.parent[d];!n[d]&&u!==Wo.NONE&&t.leafy[d]>0&&c[d]>s[u]&&(s[u]=c[d])}for(let d=0;d<f.length;d++){let u=e.unitOf0[o[d]];u!==Wo.NONE&&a[d]>s[u]+.05&&(f[d]=1)}return f}function Ol(e,t,n,o,a=null){let c=e,s=new c.constructor(c.length),f=0,d=A=>{let i=n[t[A]];return i!==Wo.NONE&&o[i]===1},u=A=>a!==null&&a[c[A]]+a[c[A+1]]+a[c[A+2]]>0;for(let A=0;A<c.length;A+=3)!d(c[A])&&!d(c[A+1])&&!d(c[A+2])&&!u(A)&&(s[f++]=c[A],s[f++]=c[A+1],s[f++]=c[A+2]);return s.slice(0,f)}function Km({data:e,bark:t,leaf:n,leafLod:o,leafRows:a,judge:c=()=>null,keepFull:s=!1}){let f=E=>{if(!E.isInterleavedBufferAttribute)return E.array;let b=new E.data.array.constructor(E.count);for(let r=0;r<E.count;r++)b[r]=E.getX(r);return b},d=f(t.geometry.attributes._tree_id),u=n?f(n.geometry.attributes._tree_id):null,A=t.userData.lod,i=t.geometry.index.constructor,l={near:(A?A.near:t.geometry.index).array,far:A&&A.far?A.far.array:null,leaf:n?n.geometry.index.array:null},m={bark:l.near.length/3,barkFar:l.far?l.far.length/3:0,leaf:l.leaf?l.leaf.length/3:0},h=null,x={},p=new Map,y=E=>p.has(E)?p.get(E):p.set(E,c(E)).get(E),B=E=>a[u[E]*20+18];if(s)for(let E of Uc)y(E);function g(E){if(E===h||!l)return x;let b=performance.now();h=E;let r=y(E),v=yx(e,r,xx(e,E,r)),w=E==="all"?Wo.ALL:E==="cross"?Wo.CROSS:0,I=wx(e,r,v,d),C=new i(Ol(l.near,d,e.unitOf0,v,I),1),Q=t.userData.lod;Q?(Q.near=C,l.far&&(Q.far=new i(Ol(l.far,d,e.unitOf0,v,I),1)),t.geometry.setIndex(Q.on==="far"&&Q.far?Q.far:Q.near)):t.geometry.setIndex(C);let k=0;n&&(n.geometry.setIndex(new n.geometry.index.constructor(Ol(l.leaf,u,e.unitOf1,v),1)),k=n.geometry.index.count/3,o&&o.attach(n,B,!0));let R=p.get("off")||r,M=R?R.drawnNone:0,S=M;if(R)for(let D=0;D<e.nu;D++)M+=R.drawn[D],v[D]||(S+=R.drawn[D]);let T=0,z=0,L=0,F=0;for(let D=0;D<e.nu;D++){if(e.flags[D]&Wo.SECONDARY){F+=v[D];continue}T++,z+=v[D],v[D]&&!(e.flags[D]&w)&&L++}return Object.assign(x,{mode:E,shoots:T,shootsDropped:z,judged:L,secondariesDropped:F,bark:[m.bark,C.count/3],barkFar:Q&&l.far?[m.barkFar,Q.far.count/3]:null,leaf:n?[m.leaf,k]:null,leavesDrawn:R?+(S/Math.max(M,1)).toFixed(3):null,ms:Math.round(performance.now()-b),judgeMs:r?r.ms:0}),s||(l=null),x}return{apply:g,get mode(){return h},out:x,stats:E=>p.get(E)||null}}var Wc=8;function Ym({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let a=Array.from({length:Wc},()=>new vt(0,0,-1e4,0)),c={uPart:{value:a},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new vt(1,1,-1,-1)}},s=-1e9,f=NaN,d=NaN,u=()=>{for(let i of a)i.set(0,0,-1e4,0);s=-1e9};function A(i,l){if(c.uPartNow.value=l,Math.hypot(i.x-f,i.z-d)>2.5&&u(),f=i.x,d=i.z,i.y-e(i.x,i.z)>2.6)a[0].w=0;else{if(l-s>t&&a[0].w>0&&Math.hypot(i.x-a[1].x,i.z-a[1].y)>.05){for(let h=Wc-1;h>1;h--)a[h].copy(a[h-1]);a[1].set(i.x,i.z,l,1),s=l}a[0].set(i.x,i.z,l,1)}let m=c.uPartBox.value;m.set(1e9,1e9,-1e9,-1e9);for(let h of a)h.w>0&&l-h.z<o&&(m.x=Math.min(m.x,h.x-n),m.y=Math.min(m.y,h.y-n),m.z=Math.max(m.z,h.x+n),m.w=Math.max(m.w,h.y+n))}return{uniforms:c,update:A,clear:u,on:c.uPartOn}}var jm=(e=.7,t=1.5)=>`
uniform vec4 uPart[${Wc}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${Wc-1}; i++) {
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
`;function Jm({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:a,knobs:c}){let s=new Wt,f={base:new J(-.84,-.242,-.485).normalize(),light:null,t:.5};{let l=new xA("#ffedd2",.55);l.castShadow=!0,l.shadow.mapSize.set(4096,4096);let m=l.shadow.camera;m.left=-Ho.half,m.right=Ho.half,m.top=Ho.half,m.bottom=-Ho.half,m.near=Ho.near,m.far=Ho.far,l.shadow.bias=-8e-5,l.shadow.normalBias=.055;let h=new ka;h.position.set(8,2,0),s.add(h),l.target=h,s.add(l),s.add(new vA("#f4f2e8","#aeb492",.45)),f.light=l,d(.5)}function d(l){f.t=l;let m=(l-.5)*Math.PI*.85,h=f.base.clone().applyAxisAngle(new J(0,1,0),m);t.value.copy(h).negate(),f.light.position.copy(h.multiplyScalar(-420)).add(f.light.target.position)}function u(l){n.value=l?1:0,o.value=l?1:0,l?e.add(s):e.remove(s)}function A(){if(!f.light)return;let l=c.shadow||4096;if(l!==f.light.shadow.mapSize.x){f.light.shadow.mapSize.set(l,l),f.light.shadow.map&&(f.light.shadow.map.dispose(),f.light.shadow.map=null);let m=4096/l;f.light.shadow.bias=-8e-5*m,f.light.shadow.normalBias=.055*m}}function i(){f.light&&(f.light.shadow.map&&(a.map.value=f.light.shadow.map.texture,a.matrix.value.copy(f.light.shadow.matrix),a.size.value.copy(f.light.shadow.mapSize)),a.on.value=s.parent===e&&f.light.shadow.map?1:0)}return{SUN:f,sunRig:s,placeSun:d,setLiveLight:u,updateShadowMapSize:A,updateShadowUniforms:i}}var Oc=e=>e.userData.castIndex||e.geometry.index;function Xm({renderer:e,light:t,knobs:n}){let o=e.shadowMap,a=o.render,c=e.getContext(),s=new Wt,f=new WeakSet,d=new WeakMap,u=[],A=[],i=[],l=[],m=[],h=[],x=null,p=!0,y=[],B=new eo,g=new J,E=new nt,b=new J,r=!0,v=null,w=2,I=.1,C=3;function Q(N,P,W,q,V=!1){let O=N.geometry;if(!O||N.isInstancedMesh||N.isBatchedMesh||N.isSkinnedMesh||N.morphTargetInfluences||(!O.boundingSphere&&O.attributes.position?.array&&O.computeBoundingSphere(),!O.boundingSphere||!isFinite(O.boundingSphere.radius)||!P.camera.isOrthographicCamera))return null;B.copy(O.boundingSphere).applyMatrix4(N.matrixWorld);let Y=P.camera,te=W*Y.zoom/(Y.right-Y.left),ee=q*Y.zoom/(Y.top-Y.bottom),ae=O.attributes._flower_root&&O.attributes.flowerWind?.normalized,oe=ae||V&&!N.customDepthMaterial?.52:w+I*B.radius,$,Z;if((ae||V)&&O.boundingBox&&!O.boundingBox.isEmpty()){E.multiplyMatrices(P.matrix,N.matrixWorld);let he=E.elements;O.boundingBox.getCenter(g).applyMatrix4(E),O.boundingBox.getSize(b).multiplyScalar(.5),$=(Math.abs(he[0])*b.x+Math.abs(he[4])*b.y+Math.abs(he[8])*b.z)*W+oe*te,Z=(Math.abs(he[1])*b.x+Math.abs(he[5])*b.y+Math.abs(he[9])*b.z)*q+oe*ee}else g.copy(B.center).applyMatrix4(P.matrix),$=(B.radius+oe)*te,Z=(B.radius+oe)*ee;let me=Math.max(0,Math.floor(g.x*W-$)-C),ue=Math.min(W,Math.ceil(g.x*W+$)+C),le=Math.max(0,Math.floor(g.y*q-Z)-C),pe=Math.min(q,Math.ceil(g.y*q+Z)+C);return isFinite(me+le+ue+pe)?ue>me&&pe>le?[me,le,ue,pe]:[0,0,0,0]:null}let k=N=>(N[2]-N[0])*(N[3]-N[1]);function R(N,P){N[0]=Math.min(N[0],P[0]),N[1]=Math.min(N[1],P[1]),N[2]=Math.max(N[2],P[2]),N[3]=Math.max(N[3],P[3])}function M(N,P){if(!y.length)return 0;if(y.length===1)return k(y[0])/(N*P);let W=y[0].slice(),q=0;for(let V of y)R(W,V),q+=k(V);return y.length>1&&k(W)<=q&&(y.length=1,y[0]=W,q=k(W)),q/(N*P)}let S={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},T=()=>{},z=N=>!!(N.userData.shadowDynamic||N.customDepthMaterial&&!N.userData.shadowStatic||N.isSkinnedMesh||N.morphTargetInfluences||f.has(N));function L(N){u.length=A.length=l.length=m.length=0;let P=t.shadow;m.push(P.mapSize.x,P.mapSize.y);for(let W of P.matrix.elements)m.push(W);N.traverseVisible(W=>{if(!W.castShadow||!(W.isMesh||W.isLine||W.isPoints))return;let q=d.get(W);if(q&&!f.has(W)&&!W.matrixWorld.equals(q.matrix)&&f.add(W),z(W)){l.push(W);return}u.push(W);let V=W.geometry,O=Array.isArray(W.material)?W.material:[W.material];q&&q.index!==Oc(W)&&A.push(W),m.push(W,V,V.drawRange.start,V.drawRange.count,W.frustumCulled,W.customDepthMaterial);for(let Y of O)m.push(Y,Y.visible,Y.side,Y.shadowSide,Y.alphaTest,Y.map,Y.alphaMap)}),S.staticCasters=u.length,S.dynamicCasters=l.length}let F=N=>N.isMesh&&!N.isInstancedMesh&&!N.isBatchedMesh&&!Array.isArray(N.material)&&!N.material.displacementMap&&(!N.customDepthMaterial||N.customDepthMaterial.userData.warped);function D(N,P,W){let q=null;for(let V of A){let O=V.userData.lod,Y=d.get(V).index,te=Oc(V);if(!F(V)||!O||!O.far||!(Y===O.far&&te===O.near||Y===O.near&&te===O.far))return null;let ee=Q(V,N,P,W,!0);if(!ee||!k(ee))return null;q?R(q,ee):q=ee}return q&&k(q)<.5*P*W?q:null}let _=()=>{if(m.length!==h.length)return!0;for(let N=0;N<m.length;N++)if(m[N]!==h[N])return!0;return!1},G=(N,P)=>{let W=new xr(N,P,{minFilter:Wn,magFilter:Wn});return W.texture.name="sun.shadowCache",W},U=(N,P)=>{let W=e.info.render,q=W.triangles,V=W.calls;N(),P.tris=W.triangles-q,P.calls=W.calls-V};return o.render=function(N,P,W){let q=n.shadowCache===!1||this.type===_f;if(q&&x&&(x.dispose(),x=null,h.length=0),q||!this.enabled||!this.autoUpdate&&!this.needsUpdate||N.length!==1||N[0]!==t)return a.call(this,N,P,W);let V=t.shadow,O=V.mapSize.x,Y=V.mapSize.y,te=e.getRenderTarget(),ee=e.getActiveCubeFace(),ae=e.getActiveMipmapLevel();if(V.map||(V.map=G(O,Y),V.map.texture.name=t.name+".shadowMap",V.camera.updateProjectionMatrix()),V.updateMatrices(t),(!x||x.width!==O||x.height!==Y)&&(x&&x.dispose(),x=G(O,Y),p=!0,S.reason="size"),L(P),_()&&(p=!0,S.reason=S.reason||"casters"),p||A.length){let le=p||n.shadowPartial===!1?null:D(V,O,Y);if(le){let[he,Te,Fe,ke]=le;x.scissor.set(he,Te,Fe-he,ke-Te),x.scissorTest=!0;for(let ie of u){let ge=F(ie)&&Q(ie,V,O,Y,!0);ge&&(ge[0]>=Fe||ge[1]>=ke||ge[2]<=he||ge[3]<=Te)&&i.push(ie)}}let pe=V.map;V.map=x;for(let he of l)he.castShadow=!1;for(let he of i)he.castShadow=!1;try{this.needsUpdate=!0,U(()=>a.call(this,N,P,W),S.build)}finally{for(let he of l)he.castShadow=!0;for(let he of i)he.castShadow=!0;i.length=0,V.map=pe,x.scissorTest=!1}for(let he of u){let Te=d.get(he);Te?(Te.matrix.copy(he.matrixWorld),Te.index=Oc(he)):d.set(he,{matrix:he.matrixWorld.clone(),index:Oc(he)})}h.length=0;for(let he of m)h.push(he);p=!1,S.builds++,S.builtAt=performance.now(),S.lastReason=S.reason||"indices",S.reason="",le?y.push(le):r=!0}let oe=r||n.shadowPartial===!1||V.map!==v?1:M(O,Y),$=oe>.5;v=V.map,S.copied=$?1:oe,e.setRenderTarget(V.map);let Z=e.properties,me=e.state;if(me.setScissorTest(!1),me.bindFramebuffer(c.READ_FRAMEBUFFER,Z.get(x).__webglFramebuffer),me.bindFramebuffer(c.DRAW_FRAMEBUFFER,Z.get(V.map).__webglFramebuffer),$)c.blitFramebuffer(0,0,O,Y,0,0,O,Y,c.COLOR_BUFFER_BIT|c.DEPTH_BUFFER_BIT,c.NEAREST);else for(let le of y)c.blitFramebuffer(le[0],le[1],le[2],le[3],le[0],le[1],le[2],le[3],c.COLOR_BUFFER_BIT|c.DEPTH_BUFFER_BIT,c.NEAREST);me.bindFramebuffer(c.READ_FRAMEBUFFER,null),me.bindFramebuffer(c.DRAW_FRAMEBUFFER,null),y.length=0,r=!1;for(let le of l){let pe=Q(le,V,O,Y);if(!pe){r=!0;break}k(pe)&&y.push(pe)}s.children=l;let ue=e.clear;e.clear=T;try{this.needsUpdate=!0,U(()=>a.call(this,N,s,W),S.frame)}finally{e.clear=ue,s.children=[]}e.setRenderTarget(te,ee,ae),this.needsUpdate=!1},{stats:S,invalidate:(N="invalidate")=>{p=!0,S.reason=N},get cache(){return x}}}function $m(e,t,n){if(!n.bbox||t.x<=0||!e.isPerspectiveCamera)return!1;let o=e.projectionMatrix.elements;if(!(o[0]>0&&o[5]>0)||o[1]||o[4])return!1;e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements,c=a[0]/o[0],s=a[4]/o[5];if(!(-a[8]+c*o[8]+s*o[9]>Math.abs(c)+Math.abs(s)))return!1;let d=0;for(let A of n.uBranch.value)d=Math.max(d,A.length());let u=5+2*n.uTrunk.value.length()+4*d;return a[12]>n.bbox.max.x+u}var Zm={type:"change"},ql={type:"start"},ep={type:"end"},qc=new Ei,tp=new Bi,Ex=Math.cos(70*Qt.DEG2RAD),Vc=class extends tA{constructor(t,n){super(),this.object=t,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new J,this.cursor=new J,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Nr.ROTATE,MIDDLE:Nr.DOLLY,RIGHT:Nr.PAN},this.touches={ONE:Pr.ROTATE,TWO:Pr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return f.phi},this.getAzimuthalAngle=function(){return f.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(K){K.addEventListener("keydown",re),this._domElementKeyEvents=K},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",re),this._domElementKeyEvents=null},this.saveState=function(){o.target0.copy(o.target),o.position0.copy(o.object.position),o.zoom0=o.object.zoom},this.reset=function(){o.target.copy(o.target0),o.object.position.copy(o.position0),o.object.zoom=o.zoom0,o.object.updateProjectionMatrix(),o.dispatchEvent(Zm),o.update(),c=a.NONE},this.update=(function(){let K=new J,fe=new Zt().setFromUnitVectors(t.up,new J(0,1,0)),be=fe.clone().invert(),Re=new J,Qe=new Zt,tt=new J,Ge=2*Math.PI;return function(de=null){let He=o.object.position;K.copy(He).sub(o.target),K.applyQuaternion(fe),f.setFromVector3(K),o.autoRotate&&c===a.NONE&&k(C(de)),o.enableDamping?(f.theta+=d.theta*o.dampingFactor,f.phi+=d.phi*o.dampingFactor):(f.theta+=d.theta,f.phi+=d.phi);let Ne=o.minAzimuthAngle,ot=o.maxAzimuthAngle;isFinite(Ne)&&isFinite(ot)&&(Ne<-Math.PI?Ne+=Ge:Ne>Math.PI&&(Ne-=Ge),ot<-Math.PI?ot+=Ge:ot>Math.PI&&(ot-=Ge),Ne<=ot?f.theta=Math.max(Ne,Math.min(ot,f.theta)):f.theta=f.theta>(Ne+ot)/2?Math.max(Ne,f.theta):Math.min(ot,f.theta)),f.phi=Math.max(o.minPolarAngle,Math.min(o.maxPolarAngle,f.phi)),f.makeSafe(),o.enableDamping===!0?o.target.addScaledVector(A,o.dampingFactor):o.target.add(A),o.target.sub(o.cursor),o.target.clampLength(o.minTargetRadius,o.maxTargetRadius),o.target.add(o.cursor);let Oe=!1;if(o.zoomToCursor&&r||o.object.isOrthographicCamera)f.radius=D(f.radius);else{let mt=f.radius;f.radius=D(f.radius*u),Oe=mt!=f.radius}if(K.setFromSpherical(f),K.applyQuaternion(be),He.copy(o.target).add(K),o.object.lookAt(o.target),o.enableDamping===!0?(d.theta*=1-o.dampingFactor,d.phi*=1-o.dampingFactor,A.multiplyScalar(1-o.dampingFactor)):(d.set(0,0,0),A.set(0,0,0)),o.zoomToCursor&&r){let mt=null;if(o.object.isPerspectiveCamera){let dt=K.length();mt=D(dt*u);let Pt=dt-mt;o.object.position.addScaledVector(E,Pt),o.object.updateMatrixWorld(),Oe=!!Pt}else if(o.object.isOrthographicCamera){let dt=new J(b.x,b.y,0);dt.unproject(o.object);let Pt=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),o.object.updateProjectionMatrix(),Oe=Pt!==o.object.zoom;let At=new J(b.x,b.y,0);At.unproject(o.object),o.object.position.sub(At).add(dt),o.object.updateMatrixWorld(),mt=K.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),o.zoomToCursor=!1;mt!==null&&(this.screenSpacePanning?o.target.set(0,0,-1).transformDirection(o.object.matrix).multiplyScalar(mt).add(o.object.position):(qc.origin.copy(o.object.position),qc.direction.set(0,0,-1).transformDirection(o.object.matrix),Math.abs(o.object.up.dot(qc.direction))<Ex?t.lookAt(o.target):(tp.setFromNormalAndCoplanarPoint(o.object.up,o.target),qc.intersectPlane(tp,o.target))))}else if(o.object.isOrthographicCamera){let mt=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),mt!==o.object.zoom&&(o.object.updateProjectionMatrix(),Oe=!0)}return u=1,r=!1,Oe||Re.distanceToSquared(o.object.position)>s||8*(1-Qe.dot(o.object.quaternion))>s||tt.distanceToSquared(o.target)>s?(o.dispatchEvent(Zm),Re.copy(o.object.position),Qe.copy(o.object.quaternion),tt.copy(o.target),!0):!1}})(),this.dispose=function(){o.domElement.removeEventListener("contextmenu",Se),o.domElement.removeEventListener("pointerdown",ue),o.domElement.removeEventListener("pointercancel",pe),o.domElement.removeEventListener("wheel",Fe),o.domElement.removeEventListener("pointermove",le),o.domElement.removeEventListener("pointerup",pe),o.domElement.getRootNode().removeEventListener("keydown",ie,{capture:!0}),o._domElementKeyEvents!==null&&(o._domElementKeyEvents.removeEventListener("keydown",re),o._domElementKeyEvents=null)};let o=this,a={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},c=a.NONE,s=1e-6,f=new E0,d=new E0,u=1,A=new J,i=new Le,l=new Le,m=new Le,h=new Le,x=new Le,p=new Le,y=new Le,B=new Le,g=new Le,E=new J,b=new Le,r=!1,v=[],w={},I=!1;function C(K){return K!==null?2*Math.PI/60*o.autoRotateSpeed*K:2*Math.PI/60/60*o.autoRotateSpeed}function Q(K){let fe=Math.abs(K*.01);return Math.pow(.95,o.zoomSpeed*fe)}function k(K){d.theta-=K}function R(K){d.phi-=K}let M=(function(){let K=new J;return function(be,Re){K.setFromMatrixColumn(Re,0),K.multiplyScalar(-be),A.add(K)}})(),S=(function(){let K=new J;return function(be,Re){o.screenSpacePanning===!0?K.setFromMatrixColumn(Re,1):(K.setFromMatrixColumn(Re,0),K.crossVectors(o.object.up,K)),K.multiplyScalar(be),A.add(K)}})(),T=(function(){let K=new J;return function(be,Re){let Qe=o.domElement;if(o.object.isPerspectiveCamera){let tt=o.object.position;K.copy(tt).sub(o.target);let Ge=K.length();Ge*=Math.tan(o.object.fov/2*Math.PI/180),M(2*be*Ge/Qe.clientHeight,o.object.matrix),S(2*Re*Ge/Qe.clientHeight,o.object.matrix)}else o.object.isOrthographicCamera?(M(be*(o.object.right-o.object.left)/o.object.zoom/Qe.clientWidth,o.object.matrix),S(Re*(o.object.top-o.object.bottom)/o.object.zoom/Qe.clientHeight,o.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),o.enablePan=!1)}})();function z(K){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u/=K:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function L(K){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u*=K:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function F(K,fe){if(!o.zoomToCursor)return;r=!0;let be=o.domElement.getBoundingClientRect(),Re=K-be.left,Qe=fe-be.top,tt=be.width,Ge=be.height;b.x=Re/tt*2-1,b.y=-(Qe/Ge)*2+1,E.set(b.x,b.y,1).unproject(o.object).sub(o.object.position).normalize()}function D(K){return Math.max(o.minDistance,Math.min(o.maxDistance,K))}function _(K){i.set(K.clientX,K.clientY)}function G(K){F(K.clientX,K.clientX),y.set(K.clientX,K.clientY)}function U(K){h.set(K.clientX,K.clientY)}function H(K){l.set(K.clientX,K.clientY),m.subVectors(l,i).multiplyScalar(o.rotateSpeed);let fe=o.domElement;k(2*Math.PI*m.x/fe.clientHeight),R(2*Math.PI*m.y/fe.clientHeight),i.copy(l),o.update()}function N(K){B.set(K.clientX,K.clientY),g.subVectors(B,y),g.y>0?z(Q(g.y)):g.y<0&&L(Q(g.y)),y.copy(B),o.update()}function P(K){x.set(K.clientX,K.clientY),p.subVectors(x,h).multiplyScalar(o.panSpeed),T(p.x,p.y),h.copy(x),o.update()}function W(K){F(K.clientX,K.clientY),K.deltaY<0?L(Q(K.deltaY)):K.deltaY>0&&z(Q(K.deltaY)),o.update()}function q(K){let fe=!1;switch(K.code){case o.keys.UP:K.ctrlKey||K.metaKey||K.shiftKey?R(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):T(0,o.keyPanSpeed),fe=!0;break;case o.keys.BOTTOM:K.ctrlKey||K.metaKey||K.shiftKey?R(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):T(0,-o.keyPanSpeed),fe=!0;break;case o.keys.LEFT:K.ctrlKey||K.metaKey||K.shiftKey?k(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):T(o.keyPanSpeed,0),fe=!0;break;case o.keys.RIGHT:K.ctrlKey||K.metaKey||K.shiftKey?k(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):T(-o.keyPanSpeed,0),fe=!0;break}fe&&(K.preventDefault(),o.update())}function V(K){if(v.length===1)i.set(K.pageX,K.pageY);else{let fe=Ae(K),be=.5*(K.pageX+fe.x),Re=.5*(K.pageY+fe.y);i.set(be,Re)}}function O(K){if(v.length===1)h.set(K.pageX,K.pageY);else{let fe=Ae(K),be=.5*(K.pageX+fe.x),Re=.5*(K.pageY+fe.y);h.set(be,Re)}}function Y(K){let fe=Ae(K),be=K.pageX-fe.x,Re=K.pageY-fe.y,Qe=Math.sqrt(be*be+Re*Re);y.set(0,Qe)}function te(K){o.enableZoom&&Y(K),o.enablePan&&O(K)}function ee(K){o.enableZoom&&Y(K),o.enableRotate&&V(K)}function ae(K){if(v.length==1)l.set(K.pageX,K.pageY);else{let be=Ae(K),Re=.5*(K.pageX+be.x),Qe=.5*(K.pageY+be.y);l.set(Re,Qe)}m.subVectors(l,i).multiplyScalar(o.rotateSpeed);let fe=o.domElement;k(2*Math.PI*m.x/fe.clientHeight),R(2*Math.PI*m.y/fe.clientHeight),i.copy(l)}function oe(K){if(v.length===1)x.set(K.pageX,K.pageY);else{let fe=Ae(K),be=.5*(K.pageX+fe.x),Re=.5*(K.pageY+fe.y);x.set(be,Re)}p.subVectors(x,h).multiplyScalar(o.panSpeed),T(p.x,p.y),h.copy(x)}function $(K){let fe=Ae(K),be=K.pageX-fe.x,Re=K.pageY-fe.y,Qe=Math.sqrt(be*be+Re*Re);B.set(0,Qe),g.set(0,Math.pow(B.y/y.y,o.zoomSpeed)),z(g.y),y.copy(B);let tt=(K.pageX+fe.x)*.5,Ge=(K.pageY+fe.y)*.5;F(tt,Ge)}function Z(K){o.enableZoom&&$(K),o.enablePan&&oe(K)}function me(K){o.enableZoom&&$(K),o.enableRotate&&ae(K)}function ue(K){o.enabled!==!1&&(v.length===0&&(o.domElement.setPointerCapture(K.pointerId),o.domElement.addEventListener("pointermove",le),o.domElement.addEventListener("pointerup",pe)),!ne(K)&&(Be(K),K.pointerType==="touch"?se(K):he(K)))}function le(K){o.enabled!==!1&&(K.pointerType==="touch"?Ce(K):Te(K))}function pe(K){switch(De(K),v.length){case 0:o.domElement.releasePointerCapture(K.pointerId),o.domElement.removeEventListener("pointermove",le),o.domElement.removeEventListener("pointerup",pe),o.dispatchEvent(ep),c=a.NONE;break;case 1:let fe=v[0],be=w[fe];se({pointerId:fe,pageX:be.x,pageY:be.y});break}}function he(K){let fe;switch(K.button){case 0:fe=o.mouseButtons.LEFT;break;case 1:fe=o.mouseButtons.MIDDLE;break;case 2:fe=o.mouseButtons.RIGHT;break;default:fe=-1}switch(fe){case Nr.DOLLY:if(o.enableZoom===!1)return;G(K),c=a.DOLLY;break;case Nr.ROTATE:if(K.ctrlKey||K.metaKey||K.shiftKey){if(o.enablePan===!1)return;U(K),c=a.PAN}else{if(o.enableRotate===!1)return;_(K),c=a.ROTATE}break;case Nr.PAN:if(K.ctrlKey||K.metaKey||K.shiftKey){if(o.enableRotate===!1)return;_(K),c=a.ROTATE}else{if(o.enablePan===!1)return;U(K),c=a.PAN}break;default:c=a.NONE}c!==a.NONE&&o.dispatchEvent(ql)}function Te(K){switch(c){case a.ROTATE:if(o.enableRotate===!1)return;H(K);break;case a.DOLLY:if(o.enableZoom===!1)return;N(K);break;case a.PAN:if(o.enablePan===!1)return;P(K);break}}function Fe(K){o.enabled===!1||o.enableZoom===!1||c!==a.NONE||(K.preventDefault(),o.dispatchEvent(ql),W(ke(K)),o.dispatchEvent(ep))}function ke(K){let fe=K.deltaMode,be={clientX:K.clientX,clientY:K.clientY,deltaY:K.deltaY};switch(fe){case 1:be.deltaY*=16;break;case 2:be.deltaY*=100;break}return K.ctrlKey&&!I&&(be.deltaY*=10),be}function ie(K){K.key==="Control"&&(I=!0,o.domElement.getRootNode().addEventListener("keyup",ge,{passive:!0,capture:!0}))}function ge(K){K.key==="Control"&&(I=!1,o.domElement.getRootNode().removeEventListener("keyup",ge,{passive:!0,capture:!0}))}function re(K){o.enabled===!1||o.enablePan===!1||q(K)}function se(K){switch(ve(K),v.length){case 1:switch(o.touches.ONE){case Pr.ROTATE:if(o.enableRotate===!1)return;V(K),c=a.TOUCH_ROTATE;break;case Pr.PAN:if(o.enablePan===!1)return;O(K),c=a.TOUCH_PAN;break;default:c=a.NONE}break;case 2:switch(o.touches.TWO){case Pr.DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;te(K),c=a.TOUCH_DOLLY_PAN;break;case Pr.DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;ee(K),c=a.TOUCH_DOLLY_ROTATE;break;default:c=a.NONE}break;default:c=a.NONE}c!==a.NONE&&o.dispatchEvent(ql)}function Ce(K){switch(ve(K),c){case a.TOUCH_ROTATE:if(o.enableRotate===!1)return;ae(K),o.update();break;case a.TOUCH_PAN:if(o.enablePan===!1)return;oe(K),o.update();break;case a.TOUCH_DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;Z(K),o.update();break;case a.TOUCH_DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;me(K),o.update();break;default:c=a.NONE}}function Se(K){o.enabled!==!1&&K.preventDefault()}function Be(K){v.push(K.pointerId)}function De(K){delete w[K.pointerId];for(let fe=0;fe<v.length;fe++)if(v[fe]==K.pointerId){v.splice(fe,1);return}}function ne(K){for(let fe=0;fe<v.length;fe++)if(v[fe]==K.pointerId)return!0;return!1}function ve(K){let fe=w[K.pointerId];fe===void 0&&(fe=new Le,w[K.pointerId]=fe),fe.set(K.pageX,K.pageY)}function Ae(K){let fe=K.pointerId===v[0]?v[1]:v[0];return w[fe]}o.domElement.addEventListener("contextmenu",Se),o.domElement.addEventListener("pointerdown",ue),o.domElement.addEventListener("pointercancel",pe),o.domElement.addEventListener("wheel",Fe,{passive:!1}),o.domElement.getRootNode().addEventListener("keydown",ie,{passive:!0,capture:!0}),this.update()}};var bx=18/36;function Kc(e){return 2*Math.atan(bx/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(Kc(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Vl=-.135;function Bx(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(Vl+t*(-.2068-Vl))*n}var op=.122,ZE={w:3840,h:1600,ax:3840*(.5-Vl),ay:1600*(.5+op)};function np({canvas:e}){let t=new bi(Kc(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:op};function o(){t.setViewOffset(innerWidth,innerHeight,Bx(innerWidth/innerHeight)*innerWidth,-n.shift*innerHeight,innerWidth,innerHeight)}o();let a=new J(3,4.45,120),c=new J(8,4.45,0);t.position.copy(a);let s=new Vc(t,e);s.target.copy(c),s.enableDamping=!0,s.dampingFactor=.06,s.minDistance=6,s.maxDistance=320,s.maxPolarAngle=Math.PI*.495;let f=null,d=()=>{};function u(x){f=x.FLY,d=()=>x.syncFromCamera()}function A(x,p,y,B,g,E){return t.position.set(x,p,y),t.lookAt(B,g,E),d(),{eye:t.position.toArray(),yaw:f.yaw,pitch:f.pitch}}function i(x){if(f.on=x==="fly",f.on)s.update(),d(),s.enabled=!1;else{let y=new J;t.getWorldDirection(y),s.target.copy(t.position).addScaledVector(y,60),t.rotation.z=0,t.fov=f.fov0,o(),s.enabled=!0,s.update()}let p=document.getElementById("c-cam");p&&p.value!==x&&(p.value=x)}function l(){s.enabled=!1,t.position.copy(a),s.target.copy(c),t.up.set(0,1,0),t.lookAt(c),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=f.fov0=Kc(t.aspect),o(),t.updateProjectionMatrix(),f.on=!0,d();let x=document.getElementById("c-cam");x&&(x.value="fly")}let m=1.33;function h(){l(),t.position.lerpVectors(c,a,m),s.target.copy(c)}return{camera:t,controls:s,heroFov:Kc,HORIZON:n,applyHorizon:o,HERO_POS:a,HERO_TARGET:c,DEFAULT_PULLBACK:m,LOOKAT:A,setCamMode:i,restoreHero:l,restoreDefault:h,bindFly:u}}var xo=.008333333333333333,Ix=xo*xo,Kl=Math.exp(-.7*xo),Cx=28,Yc=class{constructor({nx:t,ny:n,positions:o,pins:a}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let u of a)this.inv[u]=0;this.pins=a;let c=[];this.accumulator=0,this.time=0;let s=(u,A,i)=>{let l=Math.hypot(...[0,1,2].map(m=>o[u*3+m]-o[A*3+m]));c.push({a:u,b:A,length:l,compliance:i})};for(let u=0;u<n;u++)for(let A=0;A<t;A++){let i=u*t+A;A+1<t&&s(i,i+1,1e-8),u+1<n&&s(i,i+t,1e-8),A+1<t&&u+1<n&&(s(i,i+t+1,5e-8),s(i+1,i+t,5e-8)),A+2<t&&s(i,i+2,2e-4),u+2<n&&s(i,i+2*t,2e-4)}let f=c.filter(u=>this.inv[u.a]+this.inv[u.b]>0),d=f.length;this.ends=new Int32Array(d*2),this.length=new Float64Array(d),this.alpha=new Float64Array(d),this.lambda=new Float64Array(d),this.share=new Float64Array(d),this.give=new Float64Array(d*2),f.forEach((u,A)=>{this.give[A*2]=this.inv[u.a],this.give[A*2+1]=this.inv[u.b],this.ends[A*2]=u.a*3,this.ends[A*2+1]=u.b*3,this.length[A]=u.length,this.alpha[A]=u.compliance/Ix,this.share[A]=1/(this.inv[u.a]+this.inv[u.b]+this.alpha[A])}),this.taut=c.filter(u=>u.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let u=0;u<this.inv.length;u++){let A=a[0],i=1/0;for(let l of a){let m=Math.hypot(...[0,1,2].map(h=>o[u*3+h]-o[l*3+h]));m<i&&(i=m,A=l)}this.tetherPin[u]=A*3,this.tetherLength[u]=i*1.015}}step(t,n,o=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=xo;)this.substep(n,o),this.accumulator-=xo}substep(t,n){let{x:o,previous:a,velocity:c,inv:s,rest:f,nx:d,ny:u}=this,A=s.length;a.set(o),this.time+=xo;let i=this.time*2.6,l=this.time*4.3;for(let r=0,v=0,w=0;r<A;r++,++w===d&&(w=0,v++)){let I=r*3;if(!s[r]){o[I]=f[I],o[I+1]=f[I+1],o[I+2]=f[I+2],c[I]=c[I+1]=c[I+2]=0;continue}let C=w>0?I-3:I,Q=w+1<d?I+3:I,k=v>0?I-3*d:I,R=v+1<u?I+3*d:I,M=a[Q]-a[C],S=a[Q+1]-a[C+1],T=a[Q+2]-a[C+2],z=a[R]-a[k],L=a[R+1]-a[k+1],F=a[R+2]-a[k+2],D=S*F-T*L,_=T*z-M*F,G=M*L-S*z,U=Math.sqrt(D*D+_*_+G*G)||1;D/=U,_/=U,G/=U;let H=t(a[I],a[I+1],a[I+2]),N=H[0],P=H[1],W=N-c[I],q=-c[I+1],V=P-c[I+2],O=W*D+q*_+V*G,Y=Math.sqrt(N*N+P*P),te=Math.max(0,Math.min(1,(3.5-Y)/1.5)),ee=1+3*te*te*(3-2*te),ae=f[I]*.72+f[I+2]*.61,oe=te*Math.min(1.3,Y*1.35)*(.72*Math.sin(i+ae+f[I+1]*.65)+.28*Math.sin(l+ae*1.7-f[I+1]*1.2)),$=O+oe,Z=Math.max(-28,Math.min(28,1.05*ee*$*Math.abs($))),me=(.06+.18*Math.min(10,Math.sqrt(W*W+q*q+V*V)))*(1+1.8*te);c[I]=(c[I]+(Z*D+me*(W-O*D))*xo)*Kl,c[I+1]=(c[I+1]+(Z*_+me*(q-O*_)-9.81)*xo)*Kl,c[I+2]=(c[I+2]+(Z*G+me*(V-O*G))*xo)*Kl,o[I]+=c[I]*xo,o[I+1]+=c[I+1]*xo,o[I+2]+=c[I+2]*xo}let{ends:m,give:h,length:x,alpha:p,lambda:y,share:B,tetherPin:g,tetherLength:E}=this,b=x.length;y.fill(0);for(let r=0;r<Cx;r++){for(let v=0;v<b;v++){let w=m[v*2],I=m[v*2+1],C=o[I]-o[w],Q=o[I+1]-o[w+1],k=o[I+2]-o[w+2],R=Math.sqrt(C*C+Q*Q+k*k)||1e-9,M=(x[v]-R-p[v]*y[v])*B[v];y[v]+=M;let S=M/R,T=h[v*2]*S,z=h[v*2+1]*S;o[w]-=T*C,o[w+1]-=T*Q,o[w+2]-=T*k,o[I]+=z*C,o[I+1]+=z*Q,o[I+2]+=z*k}for(let v=0;v<A;v++)if(s[v]){let w=v*3,I=g[v],C=E[v],Q=o[w]-f[I],k=o[w+1]-f[I+1],R=o[w+2]-f[I+2],M=Q*Q+k*k+R*R;if(M>C*C){let S=C/Math.sqrt(M);o[w]=f[I]+Q*S,o[w+1]=f[I+1]+k*S,o[w+2]=f[I+2]+R*S}o[w+1]<n&&(o[w+1]=n)}}for(let r=0;r<A;r++)if(s[r]){let v=r*3;c[v]=(o[v]-a[v])/xo,c[v+1]=(o[v+1]-a[v+1])/xo,c[v+2]=(o[v+2]-a[v+2])/xo}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function Sx(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),a=new Int32Array(4*o.length),c=new Float64Array(a.length),s=new Float64Array(o.length);for(let f=0;f<o.length;f++){let d=n[f];o[f]=d.id,s[f]=d.blend,a.set(d.keys,f*4),c.set(d.weights,f*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:a,weights:c,blend:s}})}var Mx=1/30;function rp(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let a=this.bind(o);for(;!a.next().done;);},async prepare(o,a){let c=this.bind(o),s=performance.now();for(;!c.next().done;)performance.now()-s<4||(await a(),s=performance.now())},*bind(o){let a=o.geometry,c=a.attributes.position,s=Float32Array.from(c.array),f=c.count;o.updateWorldMatrix(!0,!1);for(let S=0;S<f;S++)s[S*3+1]=-c.getZ(S),s[S*3+2]=c.getY(S);let d=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),u=new e.Vector3(1,0,0).transformDirection(d),A=new e.Vector3(u.z,0,-u.x),i=S=>.208+.12*S*S,l=new Uint8Array(f),m=Int32Array.from({length:f},(S,T)=>T),h=S=>{for(;m[S]!==S;)m[S]=m[m[S]],S=m[S];return S},x=(S,T)=>{l[S]&&l[T]&&(m[h(S)]=h(T))},p=new Map;for(let S=0;S<f;S++){S%2048||(yield);let T=s[S*3],z=s[S*3+2];if(l[S]=Math.abs(T)<.858&&z<i(T)-.012,!l[S])continue;let L=T>.704?1:0,F=Math.round(T*1e4),D=Math.round(s[S*3+1]*1e4),_=Math.round(z*1e4),G=Math.abs(F)<5e4&&Math.abs(D)<5e4&&Math.abs(_)<5e4?(((F+5e4)*100001+(D+5e4))*100001+(_+5e4))*2+L:`${F},${D},${_},${L}`;p.has(G)?x(S,p.get(G)):p.set(G,S)}let y=a.index?.array||Uint32Array.from({length:f},(S,T)=>T);for(let S=0;S<y.length;S+=3)for(let T=0;T<3;T++){!T&&!(S%6144)&&(yield);let z=y[S+T],L=y[S+(T+1)%3];s[z*3]>.704==s[L*3]>.704&&x(z,L)}let B=new Map;for(let S=0;S<f;S++){if(S%4096||(yield),!l[S])continue;let T=h(S);B.has(T)||B.set(T,[]),B.get(T).push(S)}let g=[...B.values()].filter(S=>S.length>150),E=.004,b=.003,r=new Map,v=new Uint8Array(f),w=(S,T,z)=>Math.abs(S)<5e4&&Math.abs(T)<5e4&&Math.abs(z)<5e4?((S+5e4)*100001+(T+5e4))*100001+(z+5e4):`${S},${T},${z}`,I=0;for(let S=0;S<g.length;S++)for(let T of g[S]){I++%1024||(yield),v[T]=1;let z=w(Math.floor(s[T*3]/E),Math.floor(s[T*3+1]/E),Math.floor(s[T*3+2]/E));r.has(z)||r.set(z,[]),r.get(z).push({id:T,garment:S})}for(let S=0;S<f;S++)if(l[S]&&!v[S]){I++%384||(yield);let T=s[S*3],z=s[S*3+1],L=s[S*3+2],F=Math.floor(T/E),D=Math.floor(z/E),_=Math.floor(L/E),G=-1,U=b*b;for(let H=-1;H<=1;H++)for(let N=-1;N<=1;N++)for(let P=-1;P<=1;P++)for(let W of r.get(w(F+H,D+N,_+P))||[]){let q=W.id*3,V=T-s[q],O=z-s[q+1],Y=L-s[q+2],te=V*V+O*O+Y*Y;te<U&&(U=te,G=W.garment)}G>=0&&g[G].push(S)}yield,ll(o),a.computeBoundingSphere(),o.boundingSphere=a.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let C=new Int8Array(f).fill(-1);g.forEach((S,T)=>{for(let z of S)C[z]=T});let Q=this.line=u1(a,S=>C[S]>=0);a.index&&a.setIndex(Q.thin(a.index)),this.position=a.attributes.position,this.normal=a.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let k=[];for(let S of g){let T=1/0,z=-1/0,L=1/0;for(let W of S)T=Math.min(T,s[W*3]),z=Math.max(z,s[W*3]),L=Math.min(L,s[W*3+2]);let F=d.getMaxScaleOnAxis(),D=(z-T)*F,_=Math.max(5,Math.ceil(D/.09)+1),G=Math.max(5,Math.ceil((i((T+z)/2)-L)*F/.09)+1),U=[],H=new e.Vector3;for(let W=0;W<G;W++)for(let q=0;q<_;q++){let V=T+(z-T)*q/(_-1),O=W/(G-1);H.set(V,0,i(V)+(L-i(V))*O).applyMatrix4(d),U.push(...H.toArray())}let N=new Yc({nx:_,ny:G,positions:U,pins:[0,_-1]}),P=[];for(let W of S){I++%1024||(yield);let q=s[W*3],V=s[W*3+2],O=Math.max(0,Math.min(_-1.00001,(q-T)/(z-T)*(_-1))),Y=Math.max(0,Math.min(G-1.00001,(i(q)-V)/(i(q)-L)*(G-1))),te=Math.floor(O),ee=Math.floor(Y),ae=O-te,oe=Y-ee,$=[ee*_+te,ee*_+te+1,(ee+1)*_+te,(ee+1)*_+te+1],Z=[(1-ae)*(1-oe),ae*(1-oe),(1-ae)*oe,ae*oe],me=(i(q)-V)*F,ue=Math.min(1,Math.max(0,(me-.03)/.09));P.push({id:W,keys:$,weights:Z,blend:ue})}this.garments.push({patch:N,binding:P,normal:A}),k.push({ids:S,w:(z-T)*F,x:(T+z)/2,at:W=>[(s[W*3]-T)*F,(i(s[W*3])-s[W*3+2])*F]})}yield;let R=i1(f,k.sort((S,T)=>S.x-T.x),a.index?.array),M=k.map(S=>{let T=Math.ceil(S.w*100)+1,z=new Float64Array(T),L=new Uint16Array(T);for(let F of S.ids)if(R[F*4+1]<900){let _=Math.min(T-1,Math.floor(R[F*4]/100));z[_]+=R[F*4+2],L[_]++}return F=>{let D=F*100-.5,_=Math.floor(D),G=U=>{for(let H=0;H<9;H++)for(let N of[U-H,U+H])if(N>=0&&N<T&&L[N])return z[N]/L[N];return 0};return G(_)+(G(_+1)-G(_))*(D-_)}});for(let S of Q.strays){let T=-1,z=null,L=.1;k.forEach((F,D)=>{let _=F.at(S),G=Math.max(-_[0],_[0]-F.w,0);(G<L||G===L&&T>=0&&F.w<k[T].w)&&(L=G,T=D,z=[Math.min(F.w,Math.max(0,_[0])),Math.max(0,_[1])])}),T>=0&&(R[S*4]=z[0]*1e4,R[S*4+1]=z[1]*1e4,R[S*4+2]=M[T](z[0]),R[S*4+3]=T+2)}a.setAttribute("aCloth",new e.BufferAttribute(R,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((S,T)=>S+T.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let a;try{a=new Worker(o.url,{type:"module"})}catch(A){console.warn("cloth worker unavailable, solving on the main thread",A);return}let c=this.mesh.geometry,s=c.index?Int32Array.from(c.index.array):Int32Array.from({length:this.position.count},(A,i)=>i);a.onmessage=A=>{let i=A.data;if(i.type==="ready"){this.affected=i.affected,this.normal.array.set(i.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(i.type==="result"){let l=new Float32Array(i.data),m=this.affected.length*6;if(!this.to)this.from=new Float32Array(m),this.to=new Float32Array(m),this.from.set(l);else{let p=this.from,y=this.to,B=this.alpha;for(let g=0;g<m;g++)p[g]+=(y[g]-p[g])*B}let h=performance.now(),x=this.lastResultAt?(h-this.lastResultAt)/1e3:0;this.lastResultAt=h,this.to.set(l),this.alpha=0,this.blendDt=Math.max(i.dt||0,Math.min(x,.25),.001),this.buffer=i.data,this.inFlight=!1,this.lastMaxStretch=i.maxStretch}},a.onerror=A=>{console.warn("cloth worker failed, solving on the main thread",A.message||A),this.worker=null,this.workerReady=!1,this.inFlight=!1};let f=Float32Array.from(this.rest),d=Sx(this),u=[s.buffer,f.buffer];for(let A of d)u.push(A.keys.buffer,A.weights.buffer,A.blend.buffer,A.ids.buffer);a.postMessage({type:"init",rest:f,index:s,garments:d,dir:o.dir,top:o.top},u),this.worker=a,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+o,Mx);let s=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(s&&this.ran>8)){let[f,d]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:f,adv:d,buffer:u},u?[u]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),s)return;let f=this.from,d=this.to,u=this.alpha,A=this.position.array,i=this.normal.array,l=this.affected;for(let m=0;m<l.length;m++){let h=l[m]*3,x=m*6;A[h]=f[x]+(d[x]-f[x])*u,A[h+1]=f[x+1]+(d[x+1]-f[x+1])*u,A[h+2]=f[x+2]+(d[x+2]-f[x+2])*u;let p=f[x+3]+(d[x+3]-f[x+3])*u,y=f[x+4]+(d[x+4]-f[x+4])*u,B=f[x+5]+(d[x+5]-f[x+5])*u,g=Math.sqrt(p*p+y*y+B*B)||1;i[h]=p/g,i[h+1]=y/g,i[h+2]=B/g}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let a=this.position.array,c=this.normal.array;for(let{patch:s,binding:f}of this.garments){s.step(o,t);for(let{id:d,keys:u,weights:A,blend:i}of f)for(let l=0;l<3;l++){let m=0;for(let h=0;h<4;h++)m+=(s.x[u[h]*3+l]-s.rest[u[h]*3+l])*A[h];a[d*3+l]=this.rest[d*3+l]+m*i,c[d*3+l]=this.restNormal[d*3+l]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals()}}}function ap({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let a={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new J(.9207,.3903,0)}},c=e;function s(y,B){let g=Math.sin(y*127.1+B*311.7)*43758.5453;return g-Math.floor(g)}let f=new Float64Array(256*6).fill(NaN);function d(y,B,g){f[y]=B,f[y+1]=g,f[y+2]=s(B,g),f[y+3]=s(B+1,g),f[y+4]=s(B,g+1),f[y+5]=s(B+1,g+1)}function u(y,B){let g=Math.floor(y),E=Math.floor(B),b=y-g,r=B-E;b=b*b*(3-2*b),r=r*r*(3-2*r);let v=((E&15)*16+(g&15))*6;(f[v]!==g||f[v+1]!==E)&&d(v,g,E);let w=f[v+2],I=f[v+3],C=f[v+4],Q=f[v+5];return(w*(1-b)+I*b)*(1-r)+(C*(1-b)+Q*b)*r}let A=nA.toHalfFloat;function i(){let y=0,B=0;for(;y===0;)y=Math.random();for(;B===0;)B=Math.random();return Math.sqrt(-2*Math.log(y))*Math.cos(2*Math.PI*B)}let l={x:NaN,y:NaN,z:NaN},m={dir:new Le(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(y){let g=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*y+g*Math.sqrt(y)*i(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*y,a.spd.value=this.U,a.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(y,B,g,E){return l.x=y,l.y=B,l.z=g,this.atPoint(l,E)},atPoint({x:y,y:B,z:g},E){let b=this.dir,r=y*b.x+g*b.y-this.adv,v=-y*b.y+g*b.x,w=u(r*.04,v*.1),I=u(r*.17+7.3,v*.24-3.1),C=.45+1*w+.35*(I-.5),Q=.55+.45*Math.min(Math.max((B-c+.4)/5,0),1),k=this.U*C*Q,R=(I-.5)*.45,M=Math.cos(R),S=Math.sin(R);return E.x=k*(b.x*M-b.y*S),E.y=k*(b.x*S+b.y*M),E}},h={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,tmp:new Le,uMin:{value:new Le},uSize:{value:new Le(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(y){this.box=y;let B=this.W*this.H;this.d=new Float32Array(B*2),this.v=new Float32Array(B*2),this.w0=new Float32Array(B);for(let g=0;g<this.H;g++)for(let E=0;E<this.W;E++)this.w0[g*this.W+E]=2*Math.PI*(1.15+.09*(u(E*.11,g*.13)-.5));this.data=new Uint16Array(B*4),this.tex=new Ko(this.data,this.W,this.H,To,on),this.tex.minFilter=this.tex.magFilter=Ut,this.tex.wrapS=this.tex.wrapT=Un,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(y.min.x,y.min.z),this.uSize.value.set(y.max.x-y.min.x,y.max.z-y.min.z)},step(y){if(!this.box)return;let{W:B,H:g,d:E,v:b,w0:r,data:v,tmp:w}=this,I=this.uSize.value.x/B,C=this.uSize.value.y/g,Q=this.uMin.value.x,k=this.uMin.value.y,R=.38,M=.7,S=.16,T=3;l.y=c+.4;for(let z=0;z<g;z++){l.z=k+(z+.5)*C;for(let L=0;L<B;L++){let F=z*B+L,D=F*2;l.x=Q+(L+.5)*I,m.atPoint(l,w);let _=Math.sqrt(w.x*w.x+w.y*w.y),G=r[F],U=L>0?D-2:D,H=L<B-1?D+2:D,N=z>0?D-2*B:D,P=z<g-1?D+2*B:D,W=E[U]+E[H]+E[N]+E[P]-4*E[D],q=E[U+1]+E[H+1]+E[N+1]+E[P+1]-4*E[D+1],V=M*_*w.x-G*G*E[D]-2*R*G*b[D]+T*W,O=M*_*w.y-G*G*E[D+1]-2*R*G*b[D+1]+T*q;b[D]+=V*y,b[D+1]+=O*y,E[D]+=b[D]*y,E[D+1]+=b[D+1]*y;let Y=Math.sqrt(E[D]*E[D]+E[D+1]*E[D+1]);Y>S&&(E[D]*=S/Y,E[D+1]*=S/Y),v[F*4]=A(E[D]),v[F*4+1]=A(E[D+1]),v[F*4+2]=A(_)}}this.tex.needsUpdate=!0}},x=new Le,p=rp(Je,(y,B,g)=>(m.at(y,B,g,x),[x.x,x.y]),n?null:{url:t,dir:m.dir.toArray(),top:c,state:()=>[m.U,m.adv]});return{WIND:a,Wind:m,Grass:h,Cloth:p}}function sp({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),a=n&&n.querySelector(".pct"),c=-1,s=0,f=0,d=0,u="loading",A=m=>{if(!Number.isFinite(m))return;s=Math.max(s,Math.min(1,m));let h=s===1?100:Math.min(99,Math.round(s*100));h!==c&&(c=h,n?.report?.(h),o&&(o.style.transform="scaleX("+h/100+")"),a&&(a.textContent=h+"%"),n&&n.setAttribute("aria-valuenow",String(h)))},i=m=>{Number.isFinite(m)&&(f=Math.max(f,m),A(f))},l=m=>{clearInterval(d),d=setInterval(()=>{if(s>=m-5e-4){clearInterval(d);return}A(Math.max(f,s+(m-s)*.08))},120)};return A(.02),e(m=>{if(m.type==="progress"&&m.total)i(.02+.43*Math.min(1,m.loaded/m.total));else if(m.type==="stage"){let h={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[m.stage];h&&typeof m.frac=="number"?(clearInterval(d),i(h[0]+(h[1]-h[0])*Math.min(1,m.frac))):h&&(i(h[0]),l(m.stage==="warming"?.855:h[1]))}else m.type==="ready"&&(clearInterval(d),i(1))}),addEventListener("message",m=>{m.origin!==location.origin||m.source!==window.parent||!m.data||u==="done"||m.data.isola==="progress"&&typeof m.data.f=="number"&&i(Math.min(.99,m.data.f))}),{ready(){u!=="done"&&(u="done",clearInterval(d),t())},get state(){return u}}}var Qx=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),ip=e=>Math.atan2(Math.sin(e),Math.cos(e)),cp=1.9;function lp({camera:e,canvas:t,FLY:n,moving:o,groundY:a,trunk:c,onChange:s,enabled:f}){let d={eye:.62,yawOff:null,pitch:.035},u=()=>{if(d.yawOff!==null)return d.yawOff;let _=Math.min(1,Math.max(0,(innerWidth/innerHeight-1)/1.4));return-2.65+.3*_*_*(3-2*_)},A=null,i=[],l="free",m=null,h=new wA,x=new Le,p=new J;function y(_){_.updateWorldMatrix(!0,!1);let G=_.geometry;G.boundingBox||G.computeBoundingBox();let U=G.boundingBox.clone(),H=G.attributes.position,N=-1/0,P=new J,W=(U.max.x-U.min.x)*.2,q=(U.min.z+U.max.z)/2;if(H&&H.array)for(let te=0;te<H.count;te++)P.fromBufferAttribute(H,te),Math.abs(P.x)<W&&P.z>q&&P.y>N&&(N=P.y);Number.isFinite(N)||(N=U.min.y+(U.max.y-U.min.y)*.4);let V=_.matrixWorld.clone(),O=new J(0,N,q+(U.max.z-q)*.15).applyMatrix4(V),Y=new J().setFromMatrixColumn(V,2);Y.y=0,Y.normalize(),A={mat:V,inv:V.clone().invert(),bb:U,seat:O,fwd:Y}}function B(_,G=0){_.updateWorldMatrix(!0,!1);let U=_.geometry;U.boundingBox||U.computeBoundingBox();let H=U.boundingBox.clone();G&&H.expandByScalar(-G),i.push({inv:_.matrixWorld.clone().invert(),bb:H})}let g=new J,E=new J,b=new pt,r=new Ei,v=new J;function w(_,G,U,H,N){if(g.copy(U.origin).applyMatrix4(_),E.copy(U.direction).transformDirection(_),b.copy(G),H){let P=new J().setFromMatrixColumn(N,0).length(),W=new J().setFromMatrixColumn(N,1).length(),q=new J().setFromMatrixColumn(N,2).length();b.min.x-=H/P,b.max.x+=H/P,b.min.y-=H/W,b.max.y+=H/W,b.min.z-=H/q,b.max.z+=H/q}return r.set(g,E),r.intersectBox(b,v)?v.applyMatrix4(_.clone().invert()).distanceTo(U.origin):1/0}function I(_,G,U){if(!A||!f())return!1;let H=t.getBoundingClientRect();x.set((_-H.left)/H.width*2-1,-((G-H.top)/H.height)*2+1),e.updateMatrixWorld(),h.setFromCamera(x,e);let N=h.ray,P=A.seat.distanceTo(N.origin),W=H.height/2/Math.tan(e.fov*Math.PI/360),q=Math.max(.05,(U?14:4)*P/W),V=w(A.inv,A.bb,N,q,A.mat);if(!Number.isFinite(V))return!1;for(let O of i)if(w(O.inv,O.bb,N,0,null)<V-.3)return!1;if(c()){let O=c(),Y=N.origin.x-O.x,te=N.origin.z-O.z,ee=N.direction.x,ae=N.direction.z,oe=ee*ee+ae*ae,$=2*(Y*ee+te*ae),Z=Y*Y+te*te-.6*.6,me=$*$-4*oe*Z;if(oe>1e-9&&me>0){let ue=(-$-Math.sqrt(me))/(2*oe);if(ue>0&&ue<V-.3&&N.origin.y+N.direction.y*ue<O.top)return!1}}return!0}function C(){return{pos:A.seat.clone().add(p.set(0,d.eye,0)),yaw:ip(Math.atan2(-A.fwd.x,-A.fwd.z)+u()),pitch:d.pitch}}function Q(){let _=p.set(-Math.sin(n.yaw),0,-Math.cos(n.yaw)),G=A.seat.clone().applyMatrix4(A.inv),U=_.clone().transformDirection(A.inv),H=new J;A.mat.decompose(new J,new Zt,H);let N=1/0;for(let q of["x","z"])Math.abs(U[q])>1e-6&&(N=Math.min(N,((U[q]>0?A.bb.max[q]+cp/H[q]:A.bb.min[q]-cp/H[q])-G[q])/U[q]));let P=G.addScaledVector(U,N).applyMatrix4(A.mat).addScaledVector(_,.35),W=c();if(W){let q=P.x-W.x,V=P.z-W.z,O=Math.hypot(q,V);if(O<W.r+.2){let Y=(W.r+.2)/Math.max(O,.001);P.x=W.x+q*Y,P.z=W.z+V*Y}}return P.y=Math.max(1.2,a(P.x,P.z)+1.8),{pos:P,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}function k(_,G,U){m={from:{pos:e.position.clone(),yaw:n.yaw,pitch:n.pitch},to:_,t:0,T:G,next:U,lift:U==="seated"?Math.min(3,e.position.distanceTo(_.pos)*.06):0}}function R(_){if(!A||l==="in"||l==="seated")return;let G=C(),U=e.position.distanceTo(G.pos);l="in",s(!0),k(G,_?0:Math.min(4.2,1.5+U/45),"seated"),_&&S(0)}function M(){l!=="seated"&&l!=="in"||(l="out",s(!1),k(Q(),1,"free"))}function S(_){if(l!=="free"){if((l==="seated"||l==="in")&&o()&&M(),n.vel.set(0,0,0),m){m.t+=_;let G=m.T>0?Qx(m.t/m.T):1,U=m.from,H=m.to;e.position.lerpVectors(U.pos,H.pos,G),e.position.y+=m.lift*Math.sin(Math.PI*G),n.yaw=U.yaw+ip(H.yaw-U.yaw)*G,n.pitch=U.pitch+(H.pitch-U.pitch)*G,n.lookX=n.lookY=0,e.rotation.set(n.pitch,n.yaw,0,"YXZ"),G>=1&&(l=m.next,m=null);return}l==="seated"&&(e.position.copy(C().pos),n.pitch=Math.max(-.2,Math.min(.55,n.pitch)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let T=null,z=0,L=0,F=!1;t.addEventListener("pointerdown",_=>{_.isPrimary&&_.button===0&&(T={id:_.pointerId,x:_.clientX,y:_.clientY,t:performance.now()})}),addEventListener("pointerup",_=>{let G=T;if(T=null,!G||_.pointerId!==G.id)return;let U=_.pointerType!=="mouse",H=U?12:6;Math.hypot(_.clientX-G.x,_.clientY-G.y)>H||performance.now()-G.t>600||l==="free"&&I(_.clientX,_.clientY,U)&&R(!1)}),t.addEventListener("pointermove",_=>{if(_.pointerType!=="mouse"||_.buttons){F&&D(!1);return}let G=_.clientX,U=_.clientY,H=()=>{z=performance.now(),D(l==="free"&&I(G,U,!1))};clearTimeout(L),performance.now()-z>60?H():L=setTimeout(H,60)}),t.addEventListener("pointerleave",()=>D(!1));function D(_){_!==F&&(F=_,document.body.classList.toggle("over-bench",_))}return{addBench:y,addOccluder:B,tick:S,sit:R,stand:M,holds:()=>l!=="free",release(){l!=="free"&&(l="free",m=null,s(!1))},get state(){return l},get info(){return A&&{seat:A.seat.toArray(),fwd:A.fwd.toArray(),ground:a(A.seat.x,A.seat.z)}},LOOK:d}}function fp(e,t){let n=e.matrixWorld.clone().invert(),o=new nt,a=zi(n),c=new po,s=new pt,f=new J,d=new J,u=[],A=new WeakMap;function i(p){if(!p.isPerspectiveCamera||p.isArrayCamera||!e.visible)return 0;p.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,p.matrixWorld),f.setFromMatrixPosition(o);let y=f.z>t.z[1]?1:f.z<t.z[0]?-1:0;if(!y||f.y<.2||f.y>3.2)return 0;let B=t.z[y>0?1:0];if(Math.abs(f.z-B)>5)return 0;o.multiply(p.projectionMatrixInverse);for(let g=0;g<4;g++)if(d.set(g&1?1:-1,g&2?1:-1,-1).applyMatrix4(o),(d.z-B)*y<.1||(d.sub(f),d.z*y>=0)||(d.multiplyScalar((B-.4*y-f.z)/d.z).add(f),!(d.x>t.x[0]+.6&&d.x<t.x[1]-.6&&d.y>-.35&&d.y<3.3)))return 0;return y}function l(p){p?.visible&&(p.visible=!1,u.push(p))}function m(p,y){if(!p.visible||p.castShadow||!p.geometry.boundingBox)return;let B=A.get(p);B||(p.updateWorldMatrix(!0,!1),B=p.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,p.matrixWorld)),A.set(p,B)),(y>0?B.max.z<t.z[1]-1.5:B.min.z>t.z[0]+1.5)&&l(p)}function h(p,y,B,g,E){let b=i(p);if(b){if(l(y),E){o.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse).multiply(e.matrixWorld),c.setFromProjectionMatrix(o);let r=t.z[b>0?1:0],v=(w,I)=>{!w.visible||!w.geometry.boundingBox||(s.copy(a.local(w,I)),b>0?s.min.z=Math.max(s.min.z,r-.45):s.max.z=Math.min(s.max.z,r+.45),(s.isEmpty()||!c.intersectsBox(s))&&a.omit(w))};for(let{mesh:w,drift:I}of E)v(w,I);for(let w of B)v(w.mesh,1.05);for(let w of g)for(let I of w.meshes)v(I,1.05);return}for(let r of B)m(r.mesh,b);for(let r of g)for(let v of r.meshes)m(v,b)}}function x(){for(a.end();u.length;)u.pop().visible=!0}return{covered:i,begin:h,end:x}}var Rx="6.0.21",kx="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function Ap(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var pp=typeof window>"u";function Tx(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),a=n?parseInt(n[1],10):void 0,c=o?parseInt(o[1],10):void 0;return a!==void 0&&c!==void 0?a>=7&&c>a?c:a:a??c}var fr=(()=>{if(pp)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),a=t==="iPad"||t==="MacIntel"&&n>0,c=/android/i.test(e),s=Tx(e,o||a);return{isIpad:a,isMobile:c||o||a,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:s}})(),up=34962;function Dx(e,t,n){if(!n)return[t];let o="801621810",a="8016218135",c="80162181161",s=fr?.isIpad?[["a7",c,12],["a8",a,15],["a8x",a,15],["a9",a,15],["a9x",a,15],["a10",a,15],["a10x",a,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",c,12],["a8",a,12],["a9",a,15],["a10",a,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(fr?.iOSVersion!==void 0&&fr.iOSVersion>=14)){let f=Fx(e);if(f==="80162181255")s=s.filter(([,,d])=>d>=14);else{let d=s.filter(([,u])=>u===f);d.length&&(s=d)}}return s=Lx(s,fr?.iOSVersion,!!fr?.isIpad),s.map(([f])=>`apple ${f} gpu`)}var zx=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function _x(e,t){let n=zx.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function Lx(e,t,n){if(!t)return e;let o=_x(t,n);return o?e.filter(([a])=>{if(a.startsWith("m"))return!0;let c=/^a(\d+)/.exec(a);return c?parseInt(c[1],10)>=o:!0}):e}function Fx(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let a=e.createBuffer();e.bindBuffer(up,a),e.bufferData(up,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let c=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(c,3,5126,!1,0,0),e.enableVertexAttribArray(c),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let s=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,s),e.deleteProgram(o),e.deleteBuffer(a),s.join("")}function Hx(e,t,n){return t==="apple gpu"?Dx(e,t,n):[t]}function ii(e){"@babel/helpers - typeof";return ii=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},ii(e)}function Nx(e,t){if(ii(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(ii(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Px(e){var t=Nx(e,"string");return ii(t)=="symbol"?t:t+""}function Gx(e,t,n){return(t=Px(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var dp=class extends Error{constructor(...e){super(...e),Gx(this,"name","OutdatedBenchmarksError")}};function Ux(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var Yl=[],hp=[];function Wx(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,a=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(a-1);)o--,a--;let c=0;for(;c<o&&e.charCodeAt(c)===t.charCodeAt(c);)c++;if(o-=c,a-=c,o===0)return a;let s,f=0,d,u,A=0,i=0;for(;A<o;)hp[A]=e.charCodeAt(c+A),Yl[A]=++A;for(;i<a;)for(s=t.charCodeAt(c+i),d=i++,f=i,A=0;A<o;A++)u=s===hp[A]?d:d+1,d=Yl[A],f=Yl[A]=d>f?u>f?f+1:u:u>d?d+1:u;return f}function Ox(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function qx(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function Vx(e){return e!=null}var gp=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:a=!1,benchmarksURL:c=`https://unpkg.com/@pmndrs/detect-gpu@${Rx}/dist/benchmarks`}={})=>{let s={},f=!1;if(pp)return{tier:0,type:"SSR"};let{isIpad:d=!!fr?.isIpad,isMobile:u=!!fr?.isMobile,screenSize:A=window.screen,loadBenchmarks:i=async r=>{let[v,...w]=await fetch(`${c}/${r}`).then(I=>I.json());if(parseInt(v.split(".")[0],10)<4)throw new dp("Detect GPU benchmark data is out of date. Please update to version 4x");return w}}=n,{renderer:l}=n,m=r=>{let v=u?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let w of v)if(r.includes(w))return w};async function h(r){let v=m(r);if(!v)return;let w=`${u?"m":"d"}-${v}${d?"-ipad":""}.json`,I=s[w]=s[w]??i(w),C;try{C=await I}catch(U){if(U instanceof dp)throw U;f=!0;return}let Q=Ux(r),k=C.filter(([,U])=>U===Q);k.length||(k=C.filter(([U])=>U.includes(r)));let R=k.length;if(R===0)return;let M=Ox(r),[S,,,,T]=R>1?k.map(U=>[U,Wx(M,U[2])]).sort(([,U],[,H])=>U-H)[0][0]:k[0],z=Number.MAX_VALUE,L,{devicePixelRatio:F}=window,D=A.width*F*A.height*F;for(let U of T){let[H,N]=U,P=H*N,W=Math.abs(D-P);W<z&&(z=W,L=U)}if(!L)return;let[,,_,G]=L;return[z,_,S,G]}let x=(r,v,w,I,C)=>({device:C,fps:I,gpu:w,isMobile:u,tier:r,type:v}),p,y="";if(l)l=Ap(l),p=[l];else{let r=o||qx(fr?.isSafari12,a);if(!r)return x(0,"WEBGL_UNSUPPORTED");let v=fr?.isFirefox?null:r.getExtension("WEBGL_debug_renderer_info");if(l=v?r.getParameter(v.UNMASKED_RENDERER_WEBGL):r.getParameter(r.RENDERER),!l)return x(1,"FALLBACK");y=l,l=Ap(l),p=Hx(r,l,u)}if(!u&&l==="apple gpu")return x(mp(60,t),"BENCHMARK","apple m-series",60);let B=(await Promise.all(p.map(h))).filter(Vx).sort(([r=Number.MAX_VALUE,v],[w=Number.MAX_VALUE,I])=>r===w?v-I:r-w);if(!B.length){let r=l.replace(/,/g,""),v=kx.find(w=>r.includes(w));return v?x(0,"BLOCKLISTED",v):f?x(1,"BENCHMARK_FETCH_FAILED",`${l} (${y})`):x(1,"FALLBACK",`${l} (${y})`)}let[,g,E,b]=B[0];return g===-1?x(0,"BLOCKLISTED",E,g,b):x(mp(g,u?e:t),"BENCHMARK",E,g,b)};function mp(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var jl=5e4,vp=e=>e.isInterleavedBufferAttribute?e.data:e,Jl=e=>{let t=e.getWorldScale(new J);return Math.max(t.x,t.y,t.z)||1};function xp(e,t){let n=new Set;for(let a of t){for(let c of Object.values(a.geometry.attributes))n.add(vp(c));a.geometry.index&&n.add(a.geometry.index)}let o=[];return e.traverse(a=>{a.isMesh&&a.geometry&&Object.values(a.geometry.attributes).some(c=>n.has(vp(c)))&&o.push(a)}),o}function yp(e,t,{workerUrl:n,ratio:o=.2,error:a=.03,far:c=null,farOnly:s=[],keep:f=new Set}){return new Promise((d,u)=>{let A;try{A=new Worker(n,{type:"module"})}catch(p){u(p);return}let i=[],l=performance.now(),m=0,h=(p,y,B,g)=>{let E=p.geometry,b=E.index,r=E.attributes.position;if(!b||!b.array||!r||E.groups.length)return;let v=r.count,w=new Float32Array(v*3);for(let C=0;C<v;C++)w[C*3]=r.getX(C),w[C*3+1]=r.getY(C),w[C*3+2]=r.getZ(C);let I=new Uint32Array(b.array);i.push({id:m,o:p,level:y,before:I.length/3,n:v}),A.postMessage({id:m++,index:I,positions:w,target:Math.max(3,Math.floor(I.length*B/3)*3),error:g/Jl(p),lock:y==="near"},[I.buffer,w.buffer])};for(let p of e)h(p,"near",p.userData.lightenRatio||o,p.userData.lightenError||a),c&&h(p,"far",c.ratio,c.error);if(c)for(let p of s)h(p,"far",c.ratio,c.error);if(!i.length){A.terminate(),d([]);return}let x=new Map;A.onerror=p=>{A.terminate(),u(p.error||new Error(p.message))},A.onmessage=({data:{id:p,index:y}})=>{if(x.set(p,y),x.size<i.length)return;A.terminate();for(let E of t)E.geometry.dispose();let B=new Map;for(let E of i){let b=x.get(E.id),r=new Ue(E.n<=65536?new Uint16Array(b):b,1),v=E.o.userData.lod||(E.o.userData.lod={near:E.o.geometry.index,far:null,on:"near"});E.level==="near"?(E.o.geometry.setIndex(r),v.near=r):v.far=r;let w=B.get(E.o)||B.set(E.o,[E.o.name,E.before,E.before,E.before]).get(E.o);w[E.level==="near"?2:3]=b.length/3}for(let E of t)f.has(E.geometry)||_a(E,new Set);let g=[...B.values()];g.forEach(E=>E.push(Math.round(performance.now()-l))),d(g)}})}function wp(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,a=new Float32Array(o*3);for(let c=0;c<o;c++)a[c*3]=n.getX(c),a[c*3+1]=n.getY(c),a[c*3+2]=n.getZ(c);return{o:t,positions:a,index:new Uint32Array(t.geometry.index.array),n:o,scale:Jl(t)}})}function Ep(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:a=null}){return new Promise((c,s)=>{let f;try{f=new Worker(t,{type:"module"})}catch(l){s(l);return}let d=performance.now(),u=new Map,A=[];for(let l of e)if(l.before=l.index.length/3,A.push({j:l,ratio:n,error:o}),a)for(let m of a.errors)A.push({j:l,ratio:0,error:m,fine:!0});let i=A.length;if(!i){f.terminate(),c([]);return}f.onerror=l=>{f.terminate(),s(l.error||new Error(l.message))},f.onmessage=({data:{id:l,index:m}})=>{let{j:h,error:x,fine:p}=A[l],y=new Ue(h.n<=65536?new Uint16Array(m):m,1),B=u.get(h)||u.set(h,[h.o.name,h.before,0]).get(h),g=h.o.userData.lod||(h.o.userData.lod={near:h.o.geometry.index,far:null,on:"near"});if(p?((B.fine||={})[x]=m.length/3,m.length<g.near.count/2&&((g.fine||=[]).push({error:x,index:y}),g.fine.sort((E,b)=>E.error-b.error))):(g.far=y,B[2]=m.length/3),--i===0){if(f.terminate(),a)for(let{o:b}of e){let{near:r,fine:v}=b.userData.lod;v&&Kx(b,a.moving.includes(b)?v.at(-1).index:r)}let E=[...u.values()];E.forEach(b=>b.push(Math.round(performance.now()-d))),c(E)}},A.forEach(({j:l,ratio:m,error:h},x)=>{let p=A[x+1]?.j!==l,y=p?l.index:l.index.slice(),B=p?l.positions:l.positions.slice();f.postMessage({id:x,index:y,positions:B,target:Math.max(3,Math.floor(l.before*m)*3),error:h/l.scale,lock:!1},[y.buffer,B.buffer]),p&&(l.index=l.positions=null)})})}function Xl(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,a=c=>{let s=new Float32Array(o*c.itemSize);for(let f=0,d=0;f<o;f++)for(let u=0;u<c.itemSize;u++)s[d++]=c.getComponent(f,u);return s};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:a(n.attributes.position),scale:Jl(t),attributes:Object.keys(n.attributes).filter(c=>c!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(c)).map(c=>({name:c,size:n.attributes[c].itemSize,array:a(n.attributes[c])}))}})}function $l(e,t=3e3,n=()=>!1){let o=new Map,a=[];return e.traverse(c=>{c.isMesh&&o.set(c.geometry,(o.get(c.geometry)||0)+1)}),e.traverse(c=>{let s=c.geometry;!c.isMesh||!c.frustumCulled||/grass/.test(c.name)||c.isSkinnedMesh||c.isInstancedMesh||c.isBatchedMesh||s.isInstancedBufferGeometry||Array.isArray(c.material)||!s.index||(c.userData.lod?.near||s.index).count<t*3||s.groups.length||s.morphAttributes.position||s.drawRange.start||s.drawRange.count!==1/0||c.onBeforeRender!==ka.prototype.onBeforeRender||o.get(s)>1||s.userData.dynamic||c.userData.dynamic||c.userData.lod?.fine||Object.values(s.attributes).some(f=>f.isInstancedBufferAttribute||f.usage===wi)||n(c)||a.push(c)}),a}function bp(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((a,c)=>{if(!e.length){a([]);return}let s;try{s=new Worker(t,{type:"module"})}catch(i){c(i);return}let f=[],d=performance.now(),u=0,A=()=>{let{o:i,index:l,positions:m,attributes:h,scale:x}=e[u];s.postMessage({mesh:{index:l,positions:m,attributes:h,scale:x,errors:n,keep:i.userData.keepThin??.5}})};s.onerror=i=>{s.terminate(),c(i.error||new Error(i.message))},s.onmessage=({data:i})=>{let l=e[u],m=l.o.userData.lod||={near:l.o.geometry.index,far:null,on:"near"},h=m.near.count,x=[l.o.name,l.index.length/3,h/3];i.forEach((p,y)=>{p.length>h/1.5||(h=p.length,x.push(h/3),(m.fine||=[]).push({error:n[y],index:new Ue(l.n<=65536?new Uint16Array(p):p,1)}))}),f.push(x),o(l),l.index=l.positions=l.attributes=null,++u<e.length?A():(s.terminate(),f.ms=Math.round(performance.now()-d),a(f))},A()})}function Kx(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function ua({at:e=80,back:t=65}){let n=[],o=new J,a=new J;function c(l){l.geometry.boundingSphere||l.geometry.computeBoundingSphere(),n.push(l)}let s=!1;function f(l){s=!1;for(let m of n){let h=m.userData.lod;if(!h||!h.far)continue;o.copy(m.geometry.boundingSphere.center).applyMatrix4(m.matrixWorld),m.getWorldScale(a);let x=o.distanceTo(l.position)-m.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z);h.on==="near"&&x>e?(m.geometry.setIndex(h.far),h.on="far",s=!0):h.on==="far"&&x<t&&(m.geometry.setIndex(h.near),h.on="near",s=!0)}}function d(l){return f(l),s}function u(){for(let l of n){let m=l.userData.lod;m&&m.far&&m.on==="near"&&l.geometry.setIndex(m.far)}}function A(){for(let l of n){let m=l.userData.lod;if(m&&m.far&&m.on==="near"){let h=m.drawn||m.near;l.geometry.index!==h&&l.geometry.setIndex(h)}}}function i(l,m,h=1/3){for(let x of n){let p=x.userData.lod;if(!p.fine)continue;o.copy(x.geometry.boundingSphere.center).applyMatrix4(x.matrixWorld),x.getWorldScale(a);let y=o.distanceTo(l.position)-x.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z),B=p.on==="far"?p.far:p.near;for(let{error:g,index:E}of p.fine)E.count<B.count&&y>(p.drawn===E?.9:1)*g*m/h&&(B=E);p.drawn=B,x.geometry.index!==B&&x.geometry.setIndex(B)}}return{add:c,update:d,meshes:n,mirror:u,main:A,eye:i}}var dr=typeof WebAssembly=="object"&&b0.supported,ya=dr?b0:_o;dr||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var Hn="v651",mn="v399",Hp,Yx=new Promise(e=>{Hp=e}),ht=new URLSearchParams(location.search).has("dev");ht&&document.body.classList.add("dev");var Np=Promise.resolve(Qd).then(x1),Ze=new URLSearchParams(location.search),ba=matchMedia("(hover: none) and (pointer: coarse)").matches,ut={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0,treePrune:Uc.includes(Ze.get("treeprune"))?Ze.get("treeprune"):Om};window.KNOBS=ut;ut.slim=QA;var je=(()=>{try{return new cA({powerPreference:ba?"high-performance":"default",antialias:Ze.has("aa"),preserveDrawingBuffer:Ze.has("capture")})}catch(e){throw ir("This browser could not start WebGL 2 for the island."),e}})(),{WORLD_URL:Pp,GLB_URL:Gp,GLB_ABS:sf,GLB_BYTES:Cp,MEADOW_URL:jx,MEADOW_ABS:Up,MEADOW_SOURCE:vf,MEADOW_REST_URL:Jx,MEADOW_REST_ABS:Wp}=WA(Ze,ht,ba&&dr);window.WORLD_URL=Pp;bA(je,{size:ba?512:1024});var i0=sp({onReport:Dd,onEnd:()=>{xn.readyAt||(xn.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),wc?1800:300)}}),Xx=performance.now(),Op=(async()=>{let e=wc?await zd(sf,Hn,Cp):null;return Li({url:Gp,abs:sf,blob:e,size:Cp,cache:!Pp&&!ht&&!e?"background":!1},(t,n)=>ro({type:"progress",loaded:t,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),ir("The island could not load."),null));Mh(je);je.shadowMap.enabled=!0;je.shadowMap.type=zf;var Ar=!ba&&!Ze.get("tier")&&!Ze.has("capture")?await gp({glContext:je.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,xf=!!(Ar&&Ar.type==="BENCHMARK"&&Ar.tier<=1),$x=xf||!dr;dr||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");Ar&&console.info(`gpu: ${Ar.gpu||"?"} rank ${Ar.tier} (${Ar.type})${Ar.fps?" (~"+Ar.fps+" fps in the table)":""}${xf?" - the light tier":""}`);var qp=!1,wn=Cm({renderer:je,q:Ze,touchFirst:ba,dev:ht,knobs:ut,mirrorTarget:()=>Nn&&Nn.getRenderTarget(),onDprChange:()=>{qp&&vn.resize()},light:$x,hooks:{samples:e=>{let t=vn.samples;return vn.setSamples(e),t},kuwHalf:e=>{let t=vn.kuwaharaHalf;return vn.setKuwaharaHalf(e),t},bladeNear:e=>{let t=a0.value;return a0.value=e,I0({near:e,far:Sf.value,from:hi.value.x,to:hi.value.y,feet:Mf.value}),t}}}),qe=wn.memory,xn=wn.TIER;window.TIER=xn;window.applyDpr=wn.applyDpr;Object.assign(je.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});je.setDrawingBufferSize(innerWidth,innerHeight,wn.fitDpr(wn.dpr));addEventListener("resize",wn.requestResize);je.toneMapping=Gf;je.outputColorSpace=mo;document.getElementById("app").appendChild(je.domElement);var Xe=new Ta;Ze.has("noorder")||mh(Je,je,Xe);var cf=null,Oo=hh(),Zx=rh(Xe,nn,ut,e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:Af?.from(e.position)?Af:null},()=>o2,Oo,e=>ut.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>cf?.from(e.position)?cf:null);Xe.background=new ft("#8b95ab");Xe.fog=new lA("#98a0b2",900,3400);var Vp={value:null},c0={value:new J(.84,.242,.485).normalize()},yf={value:1},wa=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+Hn)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);let t=await e.arrayBuffer(),o=new DataView(t).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o)).replace(/\0+$/,"")),c=(d,u)=>{let A=new Int16Array(t,u,d.count),i=new Float32Array(d.count);for(let l=0;l<d.count;l++)i[l]=A[l]/a.scale;return{N:d.N,x0:d.x0,z0:d.z0,cw:d.cw,ch:d.ch,h:i}},s=4+o,f=s+a.island.count*2;return{island:c(a.island,s),ground:c(a.ground,f),profile:a.profile}}).catch(e=>{throw ir("The island could not load."),e});cf=vh(wa.island);var va={...wa.profile,originalGround:wa.ground},Ro=qu?ju(wa.island,.02,{trunk:ia.trunk_base_world}):null,Kp=va.offsets[we.nodes.house],Ve={state:"idle",pending:!1,door:null,load:()=>{}},Jt={value:1};for(let e of Object.values(yc.views))for(let t of["eye","target"])e[t][1]+=Kp;var xa=[],l0={value:new qn().load("./interior-warm.webp?v="+mn)};qe&&(l0.value.userData.halved=!0);xa.push(l0.value);l0.value.colorSpace=mo;var f0=Ze.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,e5=!qe&&(!f0||ht||Ze.has("capture")),ur=B1({scene:Xe,build:mn,phone:qe&&!(ht&&Ze.get("phonesky")==="0"),visibleSun:c0,visibleSunOn:yf,billow:e5,still:f0,halve:e=>{qe?_i(e,1024):ht&&Ze.get("sky")==="half"&&_i(e,1024)}});xa.push(ur.panoTex);ur.billowTex&&xa.push(ur.billowTex);Vp.value=ur.panoTex;window.SKY=ur;var Yp=np({canvas:je.domElement}),{camera:Ke,controls:wf,heroFov:jp,HORIZON:t5,applyHorizon:Jp,LOOKAT:Ef,setCamMode:Xp,restoreHero:bf,restoreDefault:$p}=Yp,Bf=e=>(...t)=>(Ea.release(),e(...t));window.LOOKAT=Bf(Ef);window.restoreHero=Bf(bf);window.restoreDefault=Bf($p);var{COLLIDE:yo,groundY:lo,registerBox:Sp,registerLine:o5,buildGroundGrid:n5,collideCamera:Zp}=Bm({camera:Ke,grid:wa.island}),If=Ym({groundY:lo});window.COLLIDE=yo;window.groundY=lo;var yn=Im({camera:Ke,controls:wf,groundY:lo,locked:()=>Ve.pending,canvas:je.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),turnEl:document.getElementById("turn"),collideCamera:e=>{Ea.holds()||Zp(e)},fov0:jp(innerWidth/innerHeight),touchFirst:ba,onHeroKey:()=>{Ea.release(),bf()}});Yp.bindFly(yn);var{FLY:En,MOVE:lf,fly:e2,walk:t2}=yn;await new Promise(e=>setTimeout(e,0));var xs=V1({scene:Xe,camera:Ke,groundY:lo,still:f0,lightTier:qe});window.LIFE=xs;await new Promise(e=>setTimeout(e,0));var r0=j1({scene:Xe,camera:Ke,groundY:lo,obstacles:yo,still:f0,visitsAllowed:()=>!window.HOUSE_WALK?.walking&&!so?.busy&&i0.state==="done"});window.SONGBIRD=r0;window.MOVE=lf;var Ea=lp({camera:Ke,canvas:je.domElement,FLY:En,groundY:lo,trunk:()=>yo.trunk,moving:()=>yn.KEYS.w||yn.KEYS.a||yn.KEYS.s||yn.KEYS.d||!!(lf.f||lf.r),enabled:()=>i0.state==="done"&&En.on&&!Ve.pending,onChange:e=>document.body.classList.toggle("seated",e)});ht&&(window.OPENING=i0,window.SEAT=Ea);var ha=[],ui=[],tn=[],ff,o2=[],Af=null,vs=ua({at:38,back:32}),uf=ua({at:54,back:51}),n2=ua(qe?{at:45,back:40}:{at:90,back:80}),Ln=qe&&dr&&!Ze.has("fulldetail")?[]:null,ci=qe&&dr&&!Ze.has("fulldetail"),ma=!qe&&dr&&!(ht&&Ze.get("mirrorlod")==="0")?[]:null,r5=[.003,.01],df=ma?ua({at:1/0,back:-1/0}):null,Cf=qe&&!Ze.has("fullmeadow"),Fn=[],Nn=null,di=null,r2=$i(2.45,va),{WIND:ko,Wind:bs,Grass:gn,Cloth:Et}=ap({islandTop:r2,clothWorkerUrl:new URL("./cloth-worker.js?v="+Hn,import.meta.url).href,syncCloth:Ze.has("syncCloth"),field:qe?[96,48]:[160,80]}),a2=Wm({wind:()=>bs,collide:yo,treeDrop:va.offsets[we.nodes.tree],names:we.substrings,build:mn});await a2.ready();var{Tree:kt,TREE_VOLUME:jc,CROWN:pa,LEAF_CUTOUT:Zl,LEAF_SHAPE_DECL:ef,BARK_DECL:a5,BARK_SHAPE:s5,BARK_GIRTH:i5,LEAF_SHAPE:Mp,bleedLeafAtlas:Qp,judgeTwigs:c5}=a2,l5=fetch("./tree-prune.bin?v="+mn).then(e=>e.ok?e.arrayBuffer():null).then(e=>e?qm(e):null).catch(e=>(console.warn("tree-prune.bin did not load; the crown keeps its pasted shoots",e),null)),Rp={value:new ft(.269,.1863,.1262)},Es=null,hn=Bh(qe?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),Sf={value:qe?.06:.25},hi={value:new Le(qe?6:5,qe?60:38)},a0={value:qe?.3:1},s2={value:qe?2.04:1e3},Mf={value:qe?.46:0};I0({near:a0.value,far:Sf.value,from:hi.value.x,to:hi.value.y,feet:Mf.value});var t0=qe?Ih({near:.6,far:.3,from:40,to:90}):null,Dr=qe?ua({at:80,back:65}):null,i2=qe?ua({at:1/0,back:-1/0}):null,li=null;window.CROWN=pa;var zr={level:{value:.02}};Yd(Np,zr.level);var Jc=new pt,Lt=c0,Ft={map:{value:null},matrix:{value:new nt},size:{value:new Le(2048,2048)},on:{value:0},lite:{value:qe&&!Ze.has("fulldetail")&&!(ht&&Ze.get("shlite")==="0")?1:0}},c2={value:0},s0={value:1},Qf={value:qe?.35:.25},mi={c:{value:new J},h:{value:new J(1,1,1)}},Rf=Nh(je,mi,{pairs:qe?7:10,reach:qe?4.2:5.4,thick:qe,sync:Ze.has("capture")});Ze.get("sward")==="0"&&(_t.on=!1);ht&&(window.SWARD_AT=Rf);var pn={c:{value:new vt(0,0,1,0)},half:{value:new Le(0,0)},hc:{value:new vt(0,0,1,0)},hh:{value:new Le(0,0)}};function f5(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],a=e.x+1.75,c=e.z+4.387,s=a*n[0]+c*n[1],f=a*o[0]+c*o[1],d=t.max.y-t.min.y,u=Math.min(1,Math.max(0,(e.y-t.min.y)/d)),A=(g,E,b)=>{let r=Math.min(1,Math.max(0,(b-g)/(E-g)));return r*r*(3-2*r)},i=s/6.87,l=f/4.63,m=g=>Math.min(1.2,Math.max(-1.2,g)),h=-.16*(1-i*i)*A(.45,1,u)+.045*Math.sin(i*5.1+1.3)*A(.4,.62,u),x=.055*u*(.6+.4*Math.sin(i*2.3+.7))*m(l),p=.04*u*(.6+.4*Math.sin(l*2.9+2.1))*m(i),y=o[0]*x+n[0]*p+.018*Math.sin(e.y*1.7+s*.9)*u,B=o[1]*x+n[1]*p+.018*Math.sin(e.y*1.3+f*1.1)*u;return new J(y,h,B)}var A5={value:Qr.points.slice(0,-1).map((e,t)=>new vt(...e,...Qr.points[t+1]))},u5=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${Os}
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
  const float ISLAND_TOP = ${r2.toFixed(2)};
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
`,kp=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW;
`,d5=`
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
  #endif`,h5="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function da(e,t,n=!1,o=[1,1,1],a=!1,c=!1,s=!1,f=null){let[d,u,A]=o.map(i=>i.toFixed(4));t==="tree"&&f&&(e.defines=Object.assign(e.defines||{},{[f.__define]:""})),e.onBeforeCompile=i=>{if((t==="blade"||t==="tree")&&(i.uniforms.uGardenBrush=Ao()),i.uniforms.uWt=ko.t,t==="blade"&&(i.uniforms.uWindMean=ko.spd,i.uniforms.uGustDir=ko.gust,i.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+i.vertexShader),t==="tree"&&f)for(let[l,m]of Object.entries(f))l!=="__define"&&(i.uniforms[l]=m);i.uniforms.uMirror=c2,i.uniforms.uLod=s0,i.uniforms.uLodFar=Sf,i.uniforms.uLodNear=a0,i.uniforms.uLodFeet=Mf,i.uniforms.uLodRamp=hi,i.uniforms.uWidenMax=s2,i.uniforms.uMirrorKeep=Qf,i.uniforms.uMirrorScale=RA,i.uniforms.uStepC=pn.c,i.uniforms.uStepHalf=pn.half,i.uniforms.uHouseC=pn.hc,i.uniforms.uHouseHalf=pn.hh,Ro&&(t==="blade"||t==="petal")&&(Object.assign(i.uniforms,Ro.uniforms),i.vertexShader=Ws+ra+i.vertexShader,i.fragmentShader=Ws+ra+i.fragmentShader),t==="tree"&&(i.vertexShader=i.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(i.vertexShader=yu+i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(i.vertexShader=J1+i.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*branchRotation(_bmeta,.55)*branchRotation(_smeta,.85)*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(i.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+i.vertexShader),t==="petal"&&n&&(i.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+i.vertexShader),t==="petal"&&c&&(i.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+i.fragmentShader.replace("#include <map_fragment>",""),i.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+i.vertexShader,i.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+i.vertexShader),t==="blade"&&a&&(i.vertexShader=`#define HAS_PHASE
#ifndef SWARD
attribute float _phase;
#endif
`+i.vertexShader),t==="blade"&&c&&s?(i.vertexShader=`#define HAS_ROOT
#define ROOT_REL
#ifndef SWARD
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#endif
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+i.vertexShader,i.uniforms.uRootC=mi.c,i.uniforms.uRootH=mi.h,i.vertexShader=i.vertexShader.replace("attribute float _height;",`#ifndef SWARD
attribute vec4 _height4;
#endif
#define _height (_height4.x)`).replace("#include <color_vertex>",`#ifdef SWARD
 swardPoint();
 vColor = swTint;
#else
#include <color_vertex>
#endif`),i.vertexShader=`#define SWARD_SCALE vec3(${d}, ${u}, ${A})
`+Fh+i.vertexShader,i.uniforms.uSward=_t.uniform):t==="blade"&&c&&(i.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+i.vertexShader),i.uniforms.uGrassLean=gn.uLean,i.uniforms.uGrassFlut=gn.uFlut,i.uniforms.uGrassTex=gn.uTex,i.uniforms.uGrassMin=gn.uMin,i.uniforms.uGrassSize=gn.uSize,i.uniforms.uTrunk=kt.uTrunk,i.uniforms.uBranch=kt.uBranch,i.uniforms.uTreeBase=kt.uBase,i.uniforms.uTreeH=kt.uHeight,i.uniforms.uFlutter=kt.uFlutter,i.uniforms.uTreeC=kt.uCentre,i.uniforms.uTreeW=kt.uWidth,i.uniforms.uLeafScale=hn.uniforms.uLeafScale,i.uniforms.uShMatrix=Ft.matrix,i.uniforms.uShMap=Ft.map,i.uniforms.uShSize=Ft.size,i.uniforms.uShOn=Ft.on,i.uniforms.uShLite=Ft.lite,(t==="blade"||t==="petal")&&(Object.assign(i.uniforms,If.uniforms),i.vertexShader=`#define HAS_PART
`+jm()+i.vertexShader),t==="blade"&&(i.uniforms.uBladeSun=Lt,i.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+kp+i.vertexShader,i.fragmentShader=kp+`uniform vec3 uBladeSun;
`+i.fragmentShader),t!=="tree"&&(i.uniforms.uRearEntry=A5,i.uniforms.uRearEntryBounds={value:new vt(Math.min(...Qr.points.map(l=>l[0]))-.6,Math.min(...Qr.points.map(l=>l[1]))-.6,Math.max(...Qr.points.map(l=>l[0]))+.6,Math.max(...Qr.points.map(l=>l[1]))+.6)},i.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="petal"?`${KA}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),i.fragmentShader=No+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${d5}
         ${h5}
         `:""} { float msh = meadowShadow(); diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); }`)),i.vertexShader=u5+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${B0[0].toFixed(1)}, ${B0[1].toFixed(1)}, lodDist)), uLod);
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
                 ${Hh}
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
      }`)},(t==="blade"||t==="petal"&&c)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}function m5(e,t,n){let o=e.geometry,a=o.attributes._height,c=o.attributes.position;if(a&&!o.userData.bladeRestBaked){let f=e.matrixWorld.elements,d=c.count,u=[];for(let x=0;x<8;x++){let p=t[x],y=t[x+1];u.push(p&&y?[p[0],p[1],y[0],y[1]]:[0,0,0,0])}let A=(x,p,y)=>{let B=Math.min(Math.max((y-x)/(p-x),0),1);return B*B*(3-2*B)},i=1/n.y,l=performance.now(),m=c.array,h=a.array;for(let x=0;x<d;x++){let p=m[x*3],y=m[x*3+1],B=m[x*3+2],g=f[0]*p+f[4]*y+f[8]*B+f[12],E=f[2]*p+f[6]*y+f[10]*B+f[14],b=Math.min(Math.max(h[x],0),1),r=1e3;for(let[T,z,L,F]of u){let D=L-T,_=F-z,G=Math.min(Math.max(((g-T)*D+(E-z)*_)/Math.max(D*D+_*_,1e-5),0),1),U=g-(T+G*D),H=E-(z+G*_);r=Math.min(r,Math.hypot(U,H))}let v=1-A(.3,1.05,r),w=b*.72*.78*v;b*=1-.78*v;let I=g+1.75014,C=E+4.38657,Q=I*.6436-C*.7654,k=-I*.7654-C*.6436,R=Math.max(Math.abs(Q)-6.45,0),M=Math.max(Math.abs(k)-4.26,0),S=1-A(.25,2.4,Math.hypot(R,M));w+=b*.72*.43*S,b*=1-.43*S,m[x*3+1]=y-w*i,h[x]=b}c.needsUpdate=!0,a.needsUpdate=!0,o.userData.bladeRestBaked=!0,console.info(`blades: rest-pose corridor + foundation baked into ${d} verts in ${(performance.now()-l).toFixed(0)} ms`)}for(let f of["normal","uv","_flower_flex"])o.attributes[f]&&o.deleteAttribute(f);let s=o.attributes.color;if(s&&s.array instanceof Float32Array){let f=new Uint8Array(s.count*s.itemSize);for(let d=0;d<f.length;d++)f[d]=Math.round(Math.min(Math.max(s.array[d],0),1)*255);o.setAttribute("color",new Ue(f,s.itemSize,!0))}}function p5(e){let t=e.geometry.userData.bladeChunks,n=e.geometry.index;if(!t||t.length<2||!n)return[e];let o=e.geometry,a=o.attributes.position,c=n.array,s=new J,f=t.map(u=>{let A=new at;for(let[l,m]of Object.entries(o.attributes))A.setAttribute(l,m);A.setIndex(new Ue(c.subarray(u.start,u.start+u.count),1));let i=new pt;if(o.userData.meadowRepack&&u.min&&u.max)i.min.set(...u.min).divide(e.scale),i.max.set(...u.max).divide(e.scale);else for(let l=u.start;l<u.start+u.count;l++)i.expandByPoint(s.fromBufferAttribute(a,c[l]));return A.boundingBox=i,A.boundingSphere=i.getBoundingSphere(new eo),A.userData=o.userData,A});e.geometry=f[0],o.setIndex(null);for(let u of Object.keys(o.attributes))o.deleteAttribute(u);let d=[e];for(let u=1;u<f.length;u++){let A=new Ie(f[u],e.material);A.name=e.name+"_c"+u,A.userData=e.userData,A.castShadow=e.castShadow,A.receiveShadow=e.receiveShadow,e.parent.add(A),A.position.copy(e.position),A.quaternion.copy(e.quaternion),A.scale.copy(e.scale),ha.push(A),d.push(A)}return console.info(`blades: split into ${f.length} frustum-culled chunks`),d}async function Tp(e){let t=performance.now(),n=await kd(e,en);return ht&&(Ye.bake=Ye.bake||[]).push([e.name,Math.round(performance.now()-t)]),n}var pi=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));ya.useWorkers?.(pi);var hf=1,g5=()=>{hf++===0&&ya.useWorkers?.(pi);let e=!0;return()=>{e&&--hf===0&&ya.useWorkers?.(0),e=!1}},l2=new MessageChannel,f2=[];l2.port1.onmessage=()=>f2.shift()();var dn=()=>new Promise(e=>{f2.push(e),l2.port2.postMessage(0)}),mf=0,en=async e=>{performance.now()-mf<4||(e&&ro(e),await dn(),mf=performance.now())},Ye={t0:Xx};if(ht){let e=(t,n,o)=>{let a=t[n];a&&(t[n]=function(...c){let s=performance.now();Ye[o+"First"]||(Ye[o+"First"]=s),Ye[o+"N"]=(Ye[o+"N"]||0)+1;let f=a.apply(this,c);return f&&f.then?f.then(d=>(Ye[o+"Last"]=performance.now(),d)):f})};e(ya,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var ys=new ki().setMeshoptDecoder(ya),ga=/island_world_phone/.test(Gp)?new fa().setWorkerLimit(pi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(je):null;ga&&(ys.setKTX2Loader(ga),ga.init());var Xt=Ze.get("fish")!=="0"?xu({scene:Xe,time:ko.t,light:e=>ln(e,Lt,Ft,Jt)}):null;Xt&&tn.push(Xt.group);var pf=[],tf=[],so=null,o0=await Op;Op=null;ro({type:"stage",stage:"decoding"});Ye.fetched=performance.now();var v5=ht&&Ze.has("meadowrest")&&!vf&&!Cf,A2=()=>Promise.all([Li({url:jx,abs:Up,cache:"background"},()=>{}),v5?Li({url:Jx,abs:Wp,cache:"background"},()=>{}):null]);async function Dp([e,t],n){Ye.meadowFetched=performance.now();let o={rest:t,twins:t?0:Cf?Ql:65536,workerUrl:new URL("./meadow-worker.js?v="+Hn,import.meta.url).href,workers:n},a=vf?ys:new ki().register(c=>o.plugin=new Fc(c,o));try{let c=await a.parseAsync(e,"./");return o.plugin&&(Ye.meadowDecode=Math.round(o.plugin.ms)),Ye.meadowParsed=performance.now(),c}finally{o.rest=null}}var Xc,ws=o0&&A2();ws&&ws.catch(()=>{});o0&&ys.parse(o0,"./",async e=>{o0=null,Ye.parsed=performance.now(),!vf&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Ze.has("interior")&&!navigator.connection?.saveData&&(Xc=ws.then(r=>Dp(r,1)),Xc.catch(()=>{}),ws=null),await Yx,ro({type:"stage",stage:"building",frac:0}),await dn();let t=e.scene;e=null,X1(t,Je,va);let n=t.getObjectByName(we.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,a=new Map;{let r=[];t.traverse(v=>{v.isMesh&&v.userData.lodOf!==void 0&&r.push(v)});for(let v of r){let w=a.get(v.userData.lodOf)||{};w[v.userData.lodLevel]=v.geometry.index,a.set(v.userData.lodOf,w),v.removeFromParent()}r.length&&console.info(`phone levels: ${a.size} meshes baked in the file - no simplifier`)}let c=r=>{let v=r;for(;v.parent;)v=v.parent;return v},s=async r=>{if(!r.isMesh)return;let v=r.geometry.userData&&r.geometry.userData.quant;if(v&&!r.geometry.userData.dequantized){r.geometry.userData.dequantized=!0;let P=performance.now();for(let[V,O]of Object.entries(v)){let Y=performance.now(),te=V==="POSITION"?"position":V==="TEXCOORD_0"?"uv":V.startsWith("TEXCOORD_")?"uv"+V.slice(9):V.toLowerCase(),ee=r.geometry.attributes[te];if(!ee)continue;let ae=ee.isInterleavedBufferAttribute?ee.data.array:ee.array;if(!(ae instanceof Int16Array))continue;if(zm.has(V)){r.geometry.setAttribute(te+"q",ee),r.geometry.deleteAttribute(te),(r.geometry.userData.quantGpu=r.geometry.userData.quantGpu||{})[te]={c:O.c.slice(),h:O.h.slice()};continue}let oe=ee.itemSize,$=ee.count,Z=new Float32Array($*oe),me=ee.isInterleavedBufferAttribute?ee.data.stride:oe,ue=ee.isInterleavedBufferAttribute?ee.offset:0,le=O.c,pe=O.h.map(he=>he/32767);for(let he=0;he<$;he+=16384){he&&await en();let Te=Math.min($,he+16384);for(let Fe=he,ke=ue+he*me;Fe<Te;Fe++,ke+=me)for(let ie=0;ie<oe;ie++){let ge=ae[ke+ie];Z[Fe*oe+ie]=le[ie]+pe[ie]*(ge<-32767?-32767:ge)}}r.geometry.setAttribute(te,new Ue(Z,oe)),ht&&(Ye.dequantDetail=Ye.dequantDetail||[]).push([r.name,V,+(performance.now()-Y).toFixed(1),ee.isInterleavedBufferAttribute?"IL":"BA"])}let W=r.material?.name;if(W===we.materials.houseRoofBoards&&Mu(r.geometry.attributes.position),W===we.materials.houseRoofBoards&&(yd(r.geometry),xd(r.geometry)),(W===we.materials.houseRoofBoards||W===we.materials.houseRoofEdgeTrim||W?.startsWith(we.prefixes.housePlaster))&&vd(r.geometry.attributes.position),W?.startsWith(we.prefixes.housePlaster)){let V=Md(r.geometry);ht&&V&&(Ye.posts=V),Sd(r.geometry,Ue)}let q=performance.now();r.geometry.boundingBox=null,r.geometry.boundingSphere=null,r.geometry.attributes._tree_id||r.geometry.computeBoundingSphere(),ht&&(Ye.dequant=Ye.dequant||[]).push([r.name,Math.round(performance.now()-P),"sphere",Math.round(performance.now()-q)])}if(r.geometry.attributes._tree_id&&await _m(r.geometry,c(r),en),r.name.startsWith(we.prefixes.treeTable)){r.visible=!1;return}if(r.name.includes(we.substrings.clothes)){let P=r.geometry.attributes.normal;if(P&&!(P.array instanceof Float32Array)){let W=new Float32Array(P.count*3);for(let q=0;q<P.count;q++)for(let V=0;V<3;V++)W[q*3+V]=P.getComponent(q,V);r.geometry.setAttribute("normal",new Ue(W,3))}}if(r.name.includes(we.substrings.bench)){r.position.set(26.8,r.position.y,-2.3),r.updateWorldMatrix(!0,!1),r.geometry.dispose();let P=r.matrixWorld.elements,W=r.scale;r.geometry=bu(W,qe,(q,V)=>lo(P[0]*q/W.x+P[8]*V/W.z+P[12],P[2]*q/W.x+P[10]*V/W.z+P[14])-P[13])}r.name.includes(we.substrings.clothes)&&oh(r,lo),r.material?.name===we.materials.pier&&(r.geometry.dispose(),r.geometry=eh(qe)),r.material?.name===we.materials.boat&&(r.geometry.dispose(),r.geometry=Vd(qe));let w=r.material,I=w&&(w.emissiveMap||w.map)||null;I&&(I.colorSpace=mo,r.userData.uniformPlaster=!!w?.name?.startsWith(we.prefixes.housePlaster),w?.name?.startsWith(we.prefixes.housePart)&&(I.anisotropy=Math.min(8,je.capabilities.getMaxAnisotropy()))),oo.has("warp")&&w?.name?.startsWith(we.prefixes.housePart)&&(r.userData.houseWarp=!0,r.updateWorldMatrix(!0,!1),r.geometry.boundingBox||r.geometry.computeBoundingBox(),Jc.union(r.geometry.boundingBox.clone().applyMatrix4(r.matrixWorld))),r.geometry.attributes.color_1&&(r.geometry.setAttribute("color",r.geometry.attributes.color_1),r.geometry.deleteAttribute("color_1"));let C=!!r.geometry.attributes.color,Q=!!w?.name?.includes(we.substrings.bark),k=!!w?.name?.includes(we.substrings.leaf),R=!!w?.name?.endsWith(we.substrings.oil)&&(Q||k);R&&k&&!oo.has("tree")&&(I=$1());let M=k,S=!M&&w&&w.name&&w.name.includes(we.substrings.petal);if(r.name===we.nodes.water){di=Dm({renderer:je,camera:Ke,scene:Xe,memoryTier:qe,time:ko.t,shadow:Ft,boatWaterline:Np,sun:Lt,dev:ht&&Ze.get("wdev")?Ze.get("wdev").split(","):[],ground:Ro,mirror:{MIRROR:c2,MIRROR_KEEP:Qf,LOD:s0,knobs:ut,applyBladeLod:C0,skip:Fn,leaf:hn,holdFrame:()=>(gf&1)===1,lods:Dr||df}}),Nn=di.mesh,xs.setRipples(di.ripples),r.visible=!1;return}let T=new it({map:I,vertexColors:M||Q?C:C&&!I,side:lt,fog:!0});T.name=w?.name||"",w?.name===we.materials.pier&&th(T,zr.level),w?.name===we.materials.housePaintRetint&&T.color.setRGB(.86,.82,.76),w?.userData.tint&&T.color.setRGB(...w.userData.tint),w?.name===we.materials.houseRearDoor&&T.color.setRGB(4.5,2.9,1.9);let z=w?.name===we.materials.housePaintRetint||w?.name===we.materials.houseRearDoor;if((z||w?.name?.startsWith(we.prefixes.houseWindow)&&r.geometry.attributes.position.count===4)&&(r.geometry.boundingBox||r.geometry.computeBoundingBox(),zu(r.geometry.boundingBox,z)),w?.name===we.materials.houseRearDoor){let P=r.geometry.attributes.uv;for(let W=0;W<P.count;W++)P.setX(W,1-P.getX(W));P.needsUpdate=!0}if(z&&Pu(T,Vn[w.name===we.materials.houseRearDoor?1:0]),(w?.name===we.materials.boat||w?.name===we.materials.rope)&&Jd(T,r,w.name===we.materials.rope),!I&&!C&&w&&T.color.copy(w.emissive&&w.emissive.getHex()?w.emissive:w.color),(S||M)&&(r.renderOrder=1),M&&(r.userData.treeCards=!0),Q&&(r.userData.treeBark=!0),M&&(T.alphaTest=.5,T.transparent=!1,C||console.warn("tree cards: no COLOR_0 in the GLB - the per-card tint is missing (re-run scripts/export_web.sh)"),I||console.warn("tree cards: no atlas texture in the GLB")),w?.name?.startsWith(we.prefixes.houseWindow)){r.geometry.boundingBox||r.geometry.computeBoundingBox();let P=g1(r.geometry.boundingBox);r.geometry.attributes.position.count>4&&(T.polygonOffset=!0,T.polygonOffsetFactor=1,T.polygonOffsetUnits=0),T.onBeforeCompile=W=>{W.uniforms.uWindowSky=Vp,W.uniforms.uSkyShift=ur.shift,W.uniforms.uSkyNear=ur.near,W.uniforms.uVisibleSun=c0,W.uniforms.uVisibleSunOn=yf;let q=yc.materials[w.name]||{reflection:1,blur:1};W.uniforms.uGlazing={value:new Le(q.reflection,q.blur)},W.uniforms.uRoomPaint=l0,W.uniforms.uDrape={value:P},W.uniforms.uRoomSettings={value:new Le(q.interior||0,q.roomVariation||0)},W.uniforms.uBlindOpening={value:q.blindOpening||0},W.uniforms.uFrontDaylight={value:q.frontDaylight||0},W.uniforms.uRoomSun=Lt,W.uniforms.uFrontGlazing={value:q.frontGlazing||0},W.uniforms.uSideCurtains={value:q.sideCurtains||0},W.uniforms.uGlazingLift={value:q.lift||0},W.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+W.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),W.fragmentShader=Vi+_0+L0+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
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
            ${v1}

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
          #include <opaque_fragment>`)},T.customProgramCacheKey=()=>"painted-window-glass-v368b"}r.userData.uniformPlaster&&pd(T,Je,cl,Lt,Ft,No,Jt);let L=!!w?.name?.startsWith(we.prefixes.houseChimney),F=!!w?.name?.startsWith(we.prefixes.houseFlashing);(L||F)&&Uu(T,Je,Lt,Ft,No,Jt,F);let D=r.name.includes(we.substrings.bench);D&&Iu(T,Lt,Ft,No,Jt);let _=!!w?.name?.startsWith(we.prefixes.houseGarden);if(_&&sc(T,Lt,Ft,No,Jt,null,w.name===we.materials.doorStep),w?.name?.startsWith(we.materials.houseSillFlowers)&&(r.visible=!1),r.material=T,r.userData.basic=T,r.userData.oilTree=R,r.userData.keepPainted=_||D||L||F||r.userData.uniformPlaster||C&&!I||S||!R&&(Q||k),ha.push(r),Xu(r.name,w?.name)){if(r.castShadow=!(qe&&(Q||r.name.includes(we.substrings.clothes))),r.receiveShadow=!0,qe&&(Q||r.name.includes(we.substrings.clothes))&&Fn.push(r),qe&&Q&&(r.userData.lightenRatio=.1,r.userData.lightenError=.06),qe&&r.name.includes(we.substrings.clothes)&&(r.userData.lightenRatio=.3),r.name.includes(we.substrings.house)?(Sp(r,yo.pad,"house"),Ea.addOccluder(r)):r.name.includes(we.substrings.bench)&&Sp(r,1.9),r.name.includes(we.substrings.bench)){let P=new J(1,0,0).transformDirection(r.matrixWorld),W=new J(0,0,1).transformDirection(r.matrixWorld),q=r.geometry.boundingBox.getCenter(new J).applyMatrix4(r.matrixWorld),V=r.geometry.attributes.position,O=new J,Y=-1e9;for(let ee=0;ee<V.count;ee++)Y=Math.max(Y,O.fromBufferAttribute(V,ee).applyMatrix4(r.matrixWorld).y);let te=new Map;for(let ee=0;ee<V.count;ee++){if(O.fromBufferAttribute(V,ee).applyMatrix4(r.matrixWorld),O.y<Y-.12)continue;let ae=O.clone().sub(q).dot(P),oe=Math.round(ae/.05),$=te.get(oe);(!$||O.y>$.y)&&te.set(oe,{a:oe*.05,y:O.y,f:O.clone().sub(q).dot(W)})}r0.setPerch({c:q,along:P,front:W,bins:[...te.values()].sort((ee,ae)=>ee.a-ae.a)})}else r.name.includes(we.substrings.clothes)&&o5(r,1.8);r.name.includes(we.substrings.bench)&&Ea.addBench(r)}else r.receiveShadow=!0;if(R&&k&&(r.receiveShadow=!0),r.name===we.nodes.meadow||r.parent?.name===we.nodes.meadow){let Qe=function(de,He){let Ne=1/0,ot=1/0,Oe=1/0,mt=-1/0,dt=-1/0,Pt=-1/0;for(let At=de*3;At<He*3;At+=3){let ct=De[At],wo=De[At+1],Vt=De[At+2];Ne=Math.min(Ne,ct),ot=Math.min(ot,wo),Oe=Math.min(Oe,Vt),mt=Math.max(mt,ct),dt=Math.max(dt,wo),Pt=Math.max(Pt,Vt)}return{min:[Ne,ot,Oe],max:[mt,dt,Pt]}},P=c(r).getObjectByName(we.nodes.meadowTable),W=P&&(P.geometry||P.children[0]?.geometry);if(!W){console.warn("meadow repack: no WEB_meadow_table");return}let q=r.geometry,V=q.userData||{};ro({type:"stage",stage:"expanding"});let O=V.patterns||[],Y={root:W.attributes.position,col:W.attributes.color||null,ph:W.attributes._phase,cnt:W.attributes._count,pat:W.attributes._pattern},te=!!q.attributes.color,ee=Y.root.count,ae=q.attributes.position.count,oe=performance.now();P.updateWorldMatrix(!0,!1);let $=(P.geometry?P:P.children[0]).matrixWorld,Z=new J,me=O.map(de=>de.length/3),ue=O.map(de=>de.join()===Ti?MA:de),le=ed(q,r.scale,o,Ro,Xt?.footprint),pe=Cf,{fileStart:he,bph:Te,capacity:Fe}=await tm(Y.cnt,Y.ph,pe,en),ke=new Int16Array(Fe*4),ie=te?null:new Uint8Array(Fe*3),ge=new Uint16Array(Fe),re=0,se=O.map(de=>Dh(Math.max(...de)+1,de,Ti)),Ce=[],Se=[],Be=new Uint32Array(ee+1),De=new Float32Array(ee*3);for(let de=0;de<ee;de++){(de&16383)===0&&de&&await en({type:"stage",stage:"expanding",frac:.6*de/ee});let He=Math.round(Y.root.getX(de)*32767),Ne=Math.round(Y.root.getY(de)*32767),ot=Math.round(Y.root.getZ(de)*32767);Z.set(He,Ne,ot).divideScalar(32767).applyMatrix4($),De[de*3]=Z.x,De[de*3+1]=Z.y,De[de*3+2]=Z.z;let Oe=he[de+1]-he[de],mt=Te[de];if(Be[de]=re,Te[de]=mt===65535?0:mt,pe&&Te[de]>=Ql)continue;let dt=le(Z.x,Z.y,Z.z,he[de],Oe,Te[de]/65535),Pt=dt?Oe:pe?0:Oe&1;if(!Pt)continue;let At=dt?Zu(Z.x,Z.y,Z.z,o,lo,q.attributes.position,he[de],r.scale):0,ct=Ne+Math.round(At*(32767/$.elements[5]));dt&&se[Y.pat.getX(de)]&&(Ce.push(re),Se.push(Oe),zh(q.attributes.position,he[de],Oe,Z.y,lo(Z.x,Z.z),r.scale));let wo=Th(dt,Oe===8&&O[Y.pat.getX(de)]?.join()===Ti);for(let Vt=0;Vt<Pt;Vt++){let ho=(re+Vt)*4;ke[ho]=He,ke[ho+1]=ct,ke[ho+2]=ot,ke[ho+3]=wo,ge[re+Vt]=mt}if(ie){let Vt=Math.round(Y.col.getX(de)*255),ho=Math.round(Y.col.getY(de)*255),_r=Math.round(Y.col.getZ(de)*255);for(let qo=0;qo<Pt;qo++)ie[(re+qo)*3]=Vt,ie[(re+qo)*3+1]=ho,ie[(re+qo)*3+2]=_r}re+=Pt}Be[ee]=re,he[ee]!==ae&&console.warn("meadow repack: vertex count mismatch",he[ee],ae);let ne=de=>Be[de+1]>Be[de]&&ke[Be[de]*4+3]!==0;{let de=new J,He=new Zt,Ne=new J;$.decompose(de,He,Ne),Math.abs(He.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),mi.c.value.copy(de),mi.h.value.copy(Ne)}q.attributes._height&&!q.attributes._height4&&(q.setAttribute("_height4",q.attributes._height),q.deleteAttribute("_height"));let ve={},Ae=de=>{let He=de.isInterleavedBufferAttribute?de.data.array:de.array,Ne=de.itemSize,ot=de.isInterleavedBufferAttribute?de.data.stride:Ne,Oe=de.isInterleavedBufferAttribute?de.offset:0,mt=new He.constructor(re*Ne);for(let dt=0;dt<ee;dt++){let Pt=Be[dt+1]-Be[dt];if(!Pt)continue;let At=Be[dt]*Ne,ct=he[dt]*ot+Oe;for(let wo=0;wo<Pt;wo++,At+=Ne,ct+=ot)for(let Vt=0;Vt<Ne;Vt++)mt[At+Vt]=He[ct+Vt]}return new Ue(mt,Ne,de.normalized)},Me=await om(q.attributes,Be,he,en,!pe);if(Me)ve.position=Me.position,_h(Me.position.array,Ce,Se);else for(let[de,He]of Object.entries(q.attributes))ve[de]=re<ae?Ae(He):He;pe&&await en(),ve._root3q=new Ue(ke.subarray(0,re*4),4,!0),ve._phase=new Ue(ge.subarray(0,re),1,!0),ie&&(ve.color=new Ue(ie.subarray(0,re*3),3,!0));let K=(de,He,Ne)=>de.isInterleavedBufferAttribute?new On(de.data,de.itemSize,de.offset+He*de.data.stride,de.normalized):new Ue(de.array.subarray(He*de.itemSize,Ne*de.itemSize),de.itemSize,de.normalized),fe=W.userData||{},be=nh(ve,Be,r.scale,$,s2.value,ut),Re=fe.bladeChunks&&fe.bladeChunks.length?fe.bladeChunks:[{bladeStart:0,bladeCount:ee}],tt=[];for(let de=0;de<Re.length;de++){let He=Re[de],Ne=He.bladeStart+He.bladeCount,{min:ot,max:Oe}=Qe(He.bladeStart,Ne),mt=He.max?[0,1,2].map(ct=>Math.max(He.max[ct]-Oe[ct],ot[ct]-He.min[ct],0)):[1,1,1],dt=Math.ceil(He.bladeCount/4),Pt=pe?Be:he,At=He.bladeStart;for(;At<Ne;){let ct=At,wo=0;for(;ct<Ne&&ct-At<dt;){let bt=Pt[ct+1]-Pt[ct];if(wo+bt>65535)break;wo+=bt,ct++}ct===At&&(ct=At+1);let Vt=1048576,ho=be(At,ct),{tileOf:_r}=ho,qo=new Float64Array(ct-At),Eo=0,bn=0,hr=0;for(let bt=At;bt<ct;bt++)ne(bt)&&(qo[Eo++]=(_r[bt-At]*65536+Te[bt])*Vt+(bt-At),bn+=me[Y.pat.getX(bt)]||0,hr+=ue[Y.pat.getX(bt)]?.length||0);qo.subarray(0,Eo).sort();let Ba=new Uint16Array(bn*3+hr),Ia=new Float32Array(Eo),Ca=new Uint32Array(Eo),gi=new Uint32Array(Eo),Bs=bn*3,Is=Be[At],Pn=Be[ct],Cs=0,Sa=0,Ss=Bs;ho.first=new Uint32Array(ho.groups[0].length+1).fill(Eo),delete ho.tileOf;for(let bt=0;bt<Eo;bt++){let j=At+qo[bt]%Vt,X=Te[j];for(;Sa<=_r[j-At];)ho.first[Sa++]=bt;let ce=O[Y.pat.getX(j)],ye=Be[j]-Is;for(let _e=0;_e<ce.length;_e++)Ba[Cs++]=ye+ce[_e];Ia[bt]=Math.fround(X/65535),Ca[bt]=Cs;let Ee=ue[Y.pat.getX(j)];for(let _e=0;_e<Ee.length;_e++)Ba[Ss++]=ye+Ee[_e];gi[bt]=Ss}let{min:vi,max:xi}=Qe(At,ct);for(let bt=0;bt<3;bt++)vi[bt]-=mt[bt],xi[bt]+=mt[bt];tt.push({vA:Is,vB:Pn,index:Ba,min:vi,max:xi,lodR1:Ia,lodEnd:Ca,slimEnd:gi,whole:Bs,cells:ho}),At=ct}await en({type:"stage",stage:"expanding",frac:.6+.4*(de+1)/Re.length})}P.removeFromParent(),W.dispose(),Ye.meadow=performance.now(),console.info(`meadow repack: ${ee} blades, ${re+" of "+ae+(pe?" verts (phone: half the blades)":" verts")}, ${O.length} patterns, ${tt.length} sub-chunks (uint16) expanded in ${(performance.now()-oe).toFixed(0)} ms`),r.updateWorldMatrix(!0,!1);let Ge=new J;r.matrixWorld.decompose(new J,new Zt,Ge),T.vertexColors=!0,T.needsUpdate=!0,da(T,"blade",!0,Ge.toArray(),!0,!0,!0);let et=[];tt.forEach((de,He)=>{let Ne=new at;for(let[mt,dt]of Object.entries(ve))Ne.setAttribute(mt,K(dt,de.vA,de.vB));Me&&Me.paint(Ne,de.vA,de.vB),Ne.setIndex(new Ue(de.index,1)),de.index=null;let ot=new pt;ot.min.set(...de.min).divide(r.scale),ot.max.set(...de.max).divide(r.scale),Ne.boundingBox=ot,Ne.boundingSphere=ot.getBoundingSphere(new eo),Ne.userData=q.userData;let Oe;He===0?(Oe=r,r.geometry=Ne):(Oe=new Ie(Ne,r.material),Oe.name=r.name+"_c"+He,Oe.userData=r.userData,Oe.castShadow=r.castShadow,Oe.receiveShadow=r.receiveShadow,r.parent.add(Oe),Oe.position.copy(r.position),Oe.quaternion.copy(r.quaternion),Oe.scale.copy(r.scale),ha.push(Oe)),et.push(Oe),nn.push({mesh:Oe,c:de})}),q.dispose(),console.info(`blades: ${et.length} frustum-culled sub-chunks`),r.userData.keepPainted=!0,r.userData.shadowRole={material:w?.name,cast:!1,receive:!0,response:"meadow"};return}if(r.name===we.nodes.meadowTable||r.parent?.name===we.nodes.meadowTable){r.visible=!1;return}let G=(w?.name||"").startsWith(we.prefixes.housePart);if(C&&!I&&!_&&!G){r.updateWorldMatrix(!0,!1);let P=new J;r.matrixWorld.decompose(new J,new Zt,P),m5(r,Qr.points,P),da(T,"blade",!!r.geometry.attributes._height,P.toArray(),!!r.geometry.attributes._phase,!!r.geometry.attributes._root),r.geometry.attributes._root||console.warn("meadow: no _root attribute - blade LOD inactive (run scripts/optimize_glb.sh)"),p5(r),r.geometry.attributes._phase||console.warn("meadow: no _phase attribute in the GLB - blades fall back to a patch-scale pseudo-random (re-export for per-blade wind)")}else if(S){r.updateWorldMatrix(!0,!1);let P=new J;r.matrixWorld.decompose(new J,new Zt,P);let W=await VA(r,en);if(W){if(T.map=null,T.transparent=!1,da(T,"petal",!0,P.toArray(),!1,!0),t0){let V=r.geometry.attributes._flower_root;t0.attach(r,O=>{let Y=Math.sin(V.getX(O)*12.9898+V.getZ(O)*78.233)*43758.5453;return Y-Math.floor(Y)})}r.castShadow=!1;let q=qA(r,W,!!t0);q&&(ui.push(q),ha.push(...q.meshes)),qe&&Fn.push(r,...q?.meshes||[])}else T.alphaTest=.5,T.forceSinglePass=!0}else if(r.parent&&r.parent.name===we.nodes.island&&I&&!S){if(Ro){let P=od(r,o,wa.island,zr.level.value);ln(P.material,Lt,Ft,Jt,{leafy:!0}),Xe.add(P),tn.push(P)}Xt&&Xt.sampleGround(r),yo.grid||setTimeout(()=>{yo.grid||n5(r)},1500)}else if(r.name===we.nodes.tree||Q){let P=await Tp(r);kt.init(P),pf.push(r);{let V=r.geometry.attributes.position,O=P.min.y+.04*(P.max.y-P.min.y),Y=0,te=0,ee=0;for(let ae=0;ae<V.count;ae++)V.getY(ae)<=O&&(Y+=V.getX(ae),te+=V.getZ(ae),ee++);yo.trunk={x:ee?Y/ee:kt.cx,z:ee?te/ee:kt.cz,r:2.2,top:kt.base+.55*kt.height},console.log(`tree: root (${yo.trunk.x.toFixed(2)}, ${yo.trunk.z.toFixed(2)}) from ${ee} verts, crown centre (${kt.cx.toFixed(2)}, ${kt.cz.toFixed(2)}), ${kt.height.toFixed(1)} m tall`)}let W=Ul(r.geometry);da(T,"tree",!1,[1,1,1],!1,!1,!1,W);let q=new Wr({depthPacking:Ur,side:lt});if(da(q,"tree",!1,[1,1,1],!1,!1,!1,W),q.customProgramCacheKey=()=>"wood-depth-v166",Q&&Zo(r.geometry,"_sroot")){let V=(O,Y)=>{let te=O.onBeforeCompile;O.onBeforeCompile=ee=>{te&&te(ee),ee.uniforms.uCrownMask=pa.mask,ee.uniforms.uCrownBox=pa.box,ee.uniforms.uLeafKeep=hn.uniforms.uLeafKeep,ee.uniforms.uBarkFlat=Rp,ee.vertexShader=ef+a5+ee.vertexShader.replace("#include <project_vertex>",s5+i5+"#include <project_vertex>"),Y&&(ee.fragmentShader=`uniform vec3 uBarkFlat; varying float vGirth;
`+Gm+ee.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`+Um))}};V(T,!0),V(q,!1),q.customProgramCacheKey=()=>"wood-depth-v346"}r.customDepthMaterial=q}else if(M){let P=await Tp(r);kt.init(P),pf.push(r);let W=Ul(r.geometry);da(T,"tree",Zo(r.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,W),R&&k&&Qp(I);let q=T.onBeforeCompile;if(T.onBeforeCompile=V=>{if(q&&q(V),R){V.uniforms.uOilSun=Lt,V.uniforms.uOilLive=Jt,V.uniforms.uCanopyC=jc.centers,V.uniforms.uCanopyR=jc.radii,V.uniforms.uCanopyRight=jc.right,V.uniforms.uCanopyDepth=jc.depth;let O=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
`,te=Zo(r.geometry,"_leaf_pivot")?Mp:"";te&&(V.uniforms.uCrownMask=pa.mask,V.uniforms.uCrownBox=pa.box,V.uniforms.uLeafKeep=hn.uniforms.uLeafKeep);let ee=Zo(r.geometry,"_leaf_seed");V.vertexShader=Y+(te?ef:"")+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed;
`+V.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`${te}
             vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${Zo(r.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${ee?"_leaf_seed":"0.5"};
             #include <project_vertex>`),V.fragmentShader=No+O+Z1+`uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed; varying float vLightBias;
            `+V.fragmentShader.replace("#include <map_fragment>",Zl).replace("#include <opaque_fragment>",`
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
#endif`)},R){let V=new Wr({depthPacking:Ur,map:I,alphaTest:.5,side:lt});da(V,"tree",Zo(r.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,W);let O=V.onBeforeCompile;V.onBeforeCompile=Y=>{O(Y),Zo(r.geometry,"_leaf_pivot")&&(Y.uniforms.uCrownMask=pa.mask,Y.uniforms.uCrownBox=pa.box,Y.uniforms.uLeafKeep=hn.uniforms.uLeafKeep,Y.vertexShader=ef+Y.vertexShader.replace("#include <project_vertex>",Mp+`
#include <project_vertex>`)),Y.fragmentShader=Y.fragmentShader.replace("#include <map_fragment>",Zl)},V.customProgramCacheKey=()=>"leaf-depth-v223-"+r.name,r.customDepthMaterial=V}T.customProgramCacheKey=()=>"treecards-"+r.name,console.log(`tree cards: ${r.geometry.attributes.position.count} verts, tint ${C?"COLOR_0":"none"}, canopy ${kt.height.toFixed(1)} m x ${kt.uWidth.value.toFixed(1)} m`)}else r.name.includes(we.substrings.clothes)&&(r.userData.shadowDynamic=!0,c1(T),Et.pending=r);let U=C&&!I&&!_&&!(w?.name||"").startsWith(we.prefixes.housePart)||S,H=r.userData.uniformPlaster||L||F||D||_||M||U;H||ln(T,Lt,Ft,Jt,{wind:r.name===we.nodes.tree||Q,turf:r.parent?.name===we.nodes.island,glass:!!w?.name?.startsWith(we.prefixes.houseWindow),roof:w?.name===we.materials.roofPaint1||w?.name===we.materials.roofPaint2,bark:Q,soft:r.name.includes(we.substrings.clothes),stiff:qe&&r.name.includes(we.substrings.clothes),skim:w?.name===we.materials.boat||w?.name===we.materials.pier,trim:w?.name===we.materials.houseRoofEdgeTrim,houseCentre:new J(...cl.center),ground:r.parent?.name===we.nodes.island?Ro:null,bank:{level:zr.level,time:ko.t}}),r.userData.keepPainted=!0,r.userData.shadowRole={material:w?.name,cast:r.castShadow,receive:r.receiveShadow,response:M?"translucent canopy":U?"meadow":H?"authored sun/fill":"shared sun/fill"};let N=r.geometry.userData.lod&&a.get(r.geometry.userData.lod.id);N&&Dr?N.near?r.userData.lodPending={near:N.near,far:N.far||null}:N.far&&(r.userData.lod={near:r.geometry.index,far:N.far,on:"near"},Dr.add(r)):Ln&&!N&&!U&&!M&&!S&&r.geometry.index&&r.geometry.index.count>=jl*3&&Ln.push(r),ma&&!U&&!M&&!S&&r.geometry.index&&r.geometry.index.count>=jl*3&&ma.push(r)},f=[];t.traverse(r=>{r.isMesh&&f.push(r)});let d=[],u=performance.now();for(let r=0;r<f.length;r++){let v=f[r];performance.now()-u>4&&(ro({type:"stage",stage:"building",frac:r/f.length}),await dn(),u=performance.now()),mf=performance.now();let w=performance.now();await s(v),ht&&d.push([v.name,Math.round(performance.now()-w)])}ht&&(Ye.visits=d.sort((r,v)=>v[1]-r[1]).slice(0,8)),Ye.visited=performance.now(),Xe.add(t),tn.push(t),Ve.doors=(()=>{let r=t.getObjectByName(we.nodes.house);return r?Vn.map(v=>r.localToWorld(new J(...v.at))):[]})(),n&&(Ve.view=fp(n,xt)),Ve.door=Ve.doors[0]||null;{let r=t.getObjectByName(we.nodes.house);if(r){r.updateWorldMatrix(!0,!1);let v=r.matrixWorld.clone().invert(),w=new J;xs.setKeepOut((I,C)=>(w.set(I,r.matrixWorld.elements[13],C).applyMatrix4(v),w.x>-5.3&&w.x<8.32&&w.z>-8.18&&w.z<1.16))}}let A,i=!1;Ve.prefetch=()=>{if(i||Ze.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;i=!0;let r=UA(ci);A=caches.open("isola-world").then(async v=>{if(await v.match(r))return null;let w=await fetch(r,{priority:"low"});if(!w.ok)return null;let I=0,C=ci?2461604:2174792,k=await(w.body&&typeof TransformStream=="function"?new Response(w.body.pipeThrough(new TransformStream({transform(R,M){I+=R.byteLength,Ve.state==="loading"&&(Ve.progress=Math.max(Ve.progress||0,.55*Math.min(I/C,1))),M.enqueue(R)}}))):w).blob();return k.size!==(ci?2461604:2174792)?null:(v.put(r,new Response(k)).catch(()=>{}),k)}).catch(()=>null),A.then(()=>setTimeout(()=>{A=null},15e3))},Ve.load=async()=>{if(Ve.state!=="idle"||Ze.has("nohouse"))return;Ve.state="loading",Ve.t0=performance.now();let r=Ve.T={};Ve.progress=0;let v=A;A=null;let w,I=ys;try{if(w=g5(),ci){let Q=new fa().setWorkerLimit(pi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(je);I=new ki().setMeshoptDecoder(ya).setKTX2Loader(Q)}let{loadInterior:C}=await import("./interior-OCZ5VTXG.js");await C({approaching:v,yieldTask:dn,THREE:Je,scene:Xe,loader:I,phone:ci,still:Oo,levelsWorker:Ze.has("nolevels")?null:new URL("./simplify-worker.js?v="+Hn,import.meta.url).href,onProgress:Q=>{Ve.T===r&&Ve.state==="loading"&&(Ve.progress=Math.max(Ve.progress,Q))},root:t,collide:yo,memoryTier:qe,marks:r,lookat:Ef,pose:Ze.get("interior"),renderer:je,camera:Ke,fly:En,clipAlso:[we.nodes.meadow,we.nodes.island],roof:{box:Jc,names:we}}),Ve.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-Ve.t0)} ms`),Ve.pending&&(qr().show("100%",null),window.HOUSE_WALK.enter())}catch(C){Ve.state="failed",qr().hide(),console.error("the house failed to load",C)}finally{Ve.pending&&(Ve.pending=!1,yn.releaseMovement()),w?.(),I!==ys&&I.ktx2Loader.dispose()}},Ze.has("interior")&&Ve.load();let l=()=>{--hf===0&&ya.useWorkers?.(0),ga&&ga.dispose()},m=async()=>{let r=w=>ro({type:"stage",stage:"warming",frac:w}),v;for(let w=0;w<2;w++)try{r(.035),v=await(Xc||(ws||A2()).then(I=>Dp(I,pi)));break}catch(I){console.warn("meadow load",I),await Promise.allSettled([Fi(Up),Fi(Wp)])}finally{Xc=ws=null}if(l(),!v){Qh("The meadow could not load.");return}{r(.09);let w=v.scene;v=null,w.userData.terrainProfile!==va.version&&console.warn("meadow: terrain profile "+w.userData.terrainProfile+" vs the core's "+va.version);let I=[];w.traverse(C=>{C.isMesh&&I.push(C)});for(let C of I)await en(),await s(C);if(r(.19),Xt&&Xt.clearMeadow(w,kA),_a(w,new Set),nn.length&&!Ze.has("capture")){w.updateMatrixWorld(!0);let C=nn[0].mesh,Q=[...TA(),Rf.material(C.material)].filter(k=>k!==C.material).map(k=>LA(C,k));await S0(Je,je,Xe,w,Q,"meadow",null,k=>r(.19+.19*k)).catch(k=>console.warn("meadow staging",k))}Xe.add(w),tn.push(w),Ye.meadowReady=performance.now(),OA().then(C=>{C&&console.info(`cache: ${C} old world file${C>1?"s":""} removed`)})}};{let r=await l5,v=null,w=null;if(t.traverse(I=>{I.isMesh&&I.userData.treeBark&&I.geometry.attributes._tree_id&&(v=I),I.isMesh&&I.userData.treeCards&&I.geometry.index&&Zo(I.geometry,"_leaf_pivot")&&(w=I)}),v&&r&&Vm(r,Aa(v.geometry),w&&Aa(w.geometry)))if(Rp.value.setRGB(...r.flat),Lm(v.geometry,Float32Array.from(r.girth,I=>I>=255?1:I/1e3)),v.geometry.userData.pruned===(qe?"phone":"full")){if(Ye.treePrune={mode:"baked"},w){let I=Gl(w.geometry,"_leaf_seed");hn.attach(w,C=>I.getX(C),!0)}}else{let I=k=>c5(t,hn.keep,r,k==="off"?null:R=>{let M=r.unitOf1[R];return M!==65535&&(r.flags[M]&(k==="all"?1:2))!==0},en),C=new Map;for(let k of ht?Uc:[ut.treePrune])await dn(),C.set(k,await I(k));await dn(),Es=Km({data:r,bark:v,leaf:w,leafLod:hn,leafRows:w&&Aa(w.geometry),judge:k=>C.get(k),keepFull:ht});let Q=Es.apply(ut.treePrune);Ye.treePrune=Q,console.info(`crown (${Q.mode}): ${Q.shootsDropped} of ${Q.shoots} shoots out (${Q.judged} judged bare or outside), bark ${Q.bark[0]} -> ${Q.bark[1]} tris${Q.barkFar?`, its far level ${Q.barkFar[0]} -> ${Q.barkFar[1]}`:""}, leaves ${Q.leaf?Q.leaf[0]+" -> "+Q.leaf[1]:"-"} tris (drawn ${Q.leavesDrawn}) in ${Q.ms} ms`)}else if(v&&console.warn("tree-prune.bin does not fit this world file; the crown is drawn whole"),w){let I=Gl(w.geometry,"_leaf_seed");hn.attach(w,C=>I.getX(C))}if(ht&&(window.CROWN_PRUNE=Es),v&&!v.castShadow){let I=h1(v.geometry.attributes.position,ia.trunk_base_world,10.5);I&&(Xe.add(I),Fn.push(I))}}Ye.twigs=performance.now(),await dn();let h=Y1(t,we);if(h){if(oo.has("warp"))for(let r of h.spots)r.add(f5(r,Jc));r0.setRoof(h.spots,h.yaw)}t.traverse(r=>{r.isMesh&&r.material?.name===we.materials.chimneyFlue&&r.material.color.setHex(1971729)});{let r=t.getObjectByName(we.nodes.house),v=null;if(t.traverse(w=>{w.isMesh&&w.material?.name===we.materials.doorStep&&(v=w)}),r){r.updateWorldMatrix(!0,!1);let w,I,C=[];r.traverse(_=>{_.material?.name?.startsWith(we.prefixes.houseWindow)&&_.geometry.attributes.position.count===4&&C.push(_),_.material?.name===we.materials.houseRearDoor&&(w=_),_.material?.name===we.materials.housePaintRetint&&(I=_)}),lh(t,we,r);let Q=o1(),k=n1(),R=new vr().setFromMatrix4(r.matrixWorld).invert();for(let _ of[Q,k])sc(_.material,Lt,Ft,No,Jt,null,_===k),_.userData.houseWarp=!0,_.castShadow=!0,_.userData.keepPainted=!0,r.add(_),vs.add(_);Q.geometry.boundingSphere.radius+=.09,Q.customDepthMaterial=new Wr({depthPacking:Ur,side:lt});for(let _ of[Q.material,Q.customDepthMaterial])Tu(_,gn,ko.t,R);wd(Je,w,_=>ln(_,Lt,Ft,Jt),I,r,C);let{w:M,d:S}=Dn,T=r.localToWorld(new J(Dn.x,0,Dn.z)),z=new J(1,0,0).transformDirection(r.matrixWorld),L=new J(0,0,1).transformDirection(r.matrixWorld),F=new Le(z.x,z.z).normalize();pn.c.value.set(T.x,T.z,F.x,F.y),pn.half.value.set(M/2+.06,S/2+.06),Ro&&(Ro.uniforms.uStoneFrame.value.copy(pn.c.value),Ro.uniforms.uStoneHalf.value.set(M/2,S/2));let D=r.localToWorld(new J((xt.x[0]+xt.x[1])/2,0,(xt.z[0]+xt.z[1])/2));if(pn.hc.value.set(D.x,D.z,F.x,F.y),pn.hh.value.set((xt.x[1]-xt.x[0])/2-.42,(xt.z[1]-xt.z[0])/2-.42),Ro&&(Ro.uniforms.uHomeFrame.value.copy(pn.hc.value),Ro.uniforms.uHomeHalf.value.copy(pn.hh.value)),v){v.updateWorldMatrix(!0,!1);let _=v.geometry.index?v.geometry.toNonIndexed():v.geometry.clone(),G=r.matrixWorld.clone().invert().multiply(v.matrixWorld),U=_.attributes.position,H=new J,N=new J,P=[],W=-1e9,q=1e9;for(let O=0;O<U.count;O+=3){let Y=0,te=0;for(let ae=0;ae<3;ae++)H.fromBufferAttribute(U,O+ae).applyMatrix4(G),Y+=H.x/3,te+=H.z/3;if(!(Y>1.3&&Y<3.16&&te>.62&&te<1.56)){P.push(O);continue}for(let ae=0;ae<3;ae++)N.fromBufferAttribute(U,O+ae).applyMatrix4(v.matrixWorld),W=Math.max(W,N.y),q=Math.min(q,N.y)}if(W>-1e8){let O=new at;for(let[oe,$]of Object.entries(_.attributes)){let Z=new $.array.constructor(P.length*3*$.itemSize);P.forEach((me,ue)=>Z.set($.array.subarray(me*$.itemSize,(me+3)*$.itemSize),ue*3*$.itemSize)),O.setAttribute(oe,new Ue(Z,$.itemSize,$.normalized))}v.geometry.dispose(),v.geometry=O,q-=.23;let Y=W-q,te=Qu(M,Y,S);te.applyMatrix4(new nt().makeBasis(z,new J(0,1,0),L).setPosition(T.x,q+Y/2,T.z)),te.applyMatrix4(v.matrixWorld.clone().invert());let ee=v.material.clone();sc(ee,Lt,Ft,No,Jt),Ru(ee);let ae=new Ie(te,ee);ae.name="IQ_door_step_stone",ae.castShadow=v.castShadow,ae.receiveShadow=v.receiveShadow,ae.userData={...v.userData},ae.position.copy(v.position),ae.quaternion.copy(v.quaternion),ae.scale.copy(v.scale),v.parent.add(ae)}let V=Vn.find(O=>O.tint&&O.frame===we.materials.doorStep);if(V){let O=v.geometry.index?v.geometry.toNonIndexed():v.geometry,Y=O.attributes.position,te=r.matrixWorld.clone().invert().multiply(v.matrixWorld),ee=new J,ae=[],oe=[];for(let $=0;$<Y.count;$+=3){let Z=0,me=0,ue=0,le=1e9;for(let he=0;he<3;he++)ee.fromBufferAttribute(Y,$+he).applyMatrix4(te),Z+=ee.x/3,me+=ee.y/3,ue+=ee.z/3,le=Math.min(le,ee.y);(Z>V.x[0]-.08&&Z<V.x[1]+.08&&ue>V.hinge[1]-.105&&ue<V.hinge[1]+.035&&le>V.y[0]-.025&&me>V.y[0]+.01?oe:ae).push($)}if(oe.length){let $=pe=>{let he=new at;for(let[Te,Fe]of Object.entries(O.attributes)){let ke=new Fe.array.constructor(pe.length*3*Fe.itemSize);pe.forEach((ie,ge)=>ke.set(Fe.array.subarray(ie*Fe.itemSize,(ie+3)*Fe.itemSize),ge*3*Fe.itemSize)),he.setAttribute(Te,new Ue(ke,Fe.itemSize,Fe.normalized))}return he},Z=$(ae),me=$(oe);for(let pe of[Z,me])pe.computeBoundingSphere(),pe.computeBoundingBox();O!==v.geometry&&O.dispose(),v.geometry.dispose(),v.geometry=Z;let ue=v.material.clone();ue.onBeforeCompile=v.material.onBeforeCompile,ue.customProgramCacheKey=v.material.customProgramCacheKey,ue.color.multiply(new ft(...V.tint)),ue.name=v.material.name+"_frame";let le=new Ie(me,ue);le.name="IQ_rear_door_frame",le.castShadow=v.castShadow,le.receiveShadow=v.receiveShadow,le.userData={...v.userData},le.position.copy(v.position),le.quaternion.copy(v.quaternion),le.scale.copy(v.scale),v.parent.add(le)}}}}}console.info("shadow-audit-v166 "+JSON.stringify(ha.map(r=>({name:r.name,...r.userData.shadowRole,movingDepth:!!r.customDepthMaterial}))));{let r=t.getObjectByName(we.nodes.island),v=new pt().setFromObject(r||t);gn.init(v)}if(window.S=Xe,window.RENDERER=je,window.CAM=Ke,window.CTRL=wf,window.PHYS={Wind:bs,Grass:gn,Tree:kt,Cloth:Et,Part:If},m2(!0),Ye.halve0=performance.now(),qe){let r=[];M0(Xe,v=>r.push(v),xa);for(let v of r)_i(v,1024)&&await en()}Ye.halve=performance.now();let x=Ln&&Ln.length?xp(Xe,Ln):[],p=ma&&ma.length?wp(ma):null,y=r=>!!r.material?.name?.includes(we.substrings.bark),B=r=>r.name===we.nodes.island||r.parent?.name===we.nodes.island||!!r.geometry.attributes._leaf_pivot||!!r.geometry.attributes._root3q||r===Et.mesh||r===Et.pending;if(Dr&&dr&&!Ze.has("fulldetail")){li=Xl($l(Xe,3e3,B));for(let{o:r}of li)y(r)&&(r.userData.keepThin=0)}ff=zA(ha,we),o2=[...ff,...ui.flatMap(r=>r.meshes).map(r=>({mesh:r,drift:.95}))];{let r=t.getObjectByName(we.nodes.house);r&&(r.updateWorldMatrix(!0,!1),Af=pl(r.matrixWorld))}Xe.traverse(r=>{let v=Cc(r,we);v&&Oo.add(r,v)});let g=_a(Xe,new Set([(Et.mesh||Et.pending)&&(Et.mesh||Et.pending).geometry,...x.map(r=>r.geometry)]));if(console.info(`memory: ${(g/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Ye.release=performance.now(),oo.has("warp")){let r=Jc,v={uHB0:{value:r.min.clone()},uHB1:{value:r.max.clone()}},w=C=>{Object.assign(C.uniforms,v);let Q=/uniform mat4 uShMatrix/.test(C.vertexShader)&&/vShCoord\s*=/.test(C.vertexShader);C.vertexShader=`uniform vec3 uHB0, uHB1;
`+C.vertexShader.replace("#include <project_vertex>",`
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
          #include <project_vertex>`)},I=C=>{if(C.userData.warped)return;C.userData.warped=!0;let Q=C.onBeforeCompile,k=C.customProgramCacheKey.bind(C);C.onBeforeCompile=(R,M)=>{Q&&Q(R,M),w(R)},C.customProgramCacheKey=()=>k()+"-warp",C.needsUpdate=!0};Xe.traverse(C=>{if(!(!C.isMesh||!C.userData.houseWarp)){for(let Q of Array.isArray(C.material)?C.material:[C.material])I(Q);C.castShadow&&(C.customDepthMaterial?I(C.customDepthMaterial):(C.customDepthMaterial=new Wr({depthPacking:Ur}),I(C.customDepthMaterial),C.userData.shadowStatic=!0))}})}let E=ha.find(r=>r.userData.treeBark)?.material.map,b=e1(ia.trunk_base_world,lo,E);if(ln(b.material,Lt,Ft,Jt,{bark:!0}),b.castShadow=!0,b.userData.shadowStatic=!0,Xe.add(b),tn.push(b),Oo.add(b,.05),vs.add(b),Ro&&oo.has("grass")){let r=nd(lo,gn,o,Xt?.footprint,wa.island);ln(r.material,Lt,Ft,Jt,{leafy:!0}),Xe.add(r),tn.push(r),Oo.add(r,Cc(r,we));let v=o&&id(lo,gn,o,qe);v&&(ln(v.material,Lt,Ft,Jt,{turf:!0}),Xe.add(v),tn.push(v),n2.add(v),Oo.add(v,Cc(v,we)));{let w=Cd(lo,zr.level.value,(I,C,Q)=>qs(I,C,o,Xt?.footprint)<Q,qe);ln(w.material,Lt,Ft,Jt),Xe.add(w),tn.push(w),Oo.add(w,.05),qe&&Fn.push(w)}{let w=W1(lo,{level:zr.level,time:ko.t},qe);ln(w.material,Lt,Ft,Jt,{leafy:!0}),Xe.add(w),tn.push(w),w.userData.lod={near:w.geometry.index,far:new Ue(new w.geometry.index.array.constructor(0),1),on:"near"},uf.add(w),Fn.push(w);let I=O1(lo,{level:zr.level},qe);I.userData.lod={near:I.geometry.index,far:w.userData.lod.far,on:"near"},Xe.add(I),tn.push(I),uf.add(I),Fn.push(I)}}if(oo.has("tree")){let[r,v,w,I]=await Promise.all([fetch("./tree-grown.bin?v="+mn).then(T=>T.arrayBuffer()).then(hd),fetch("./tree-masses.json?v="+mn).then(T=>T.json()),fetch("./tree-paint-value.json?v="+mn).then(T=>T.json()),new qn().loadAsync("./tree-paint-value.png?v="+mn)]);I.colorSpace=gr,I.minFilter=Ut,I.generateMipmaps=!1;let C=ia.trunk_base_world,Q=r.cutY,k=null,R=null;if(Xe.traverse(T=>{if(T.userData.treeCards&&(k=k||T.material.map,T.visible=!1,T.castShadow=!1),T.userData.treeBark){R=R||T.material.map;let z=T.material,L=z.onBeforeCompile,F=z.customProgramCacheKey.bind(z);z.onBeforeCompile=(D,_)=>{L&&L(D,_),D.vertexShader=`varying float vCutY;
`+D.vertexShader.replace("#include <project_vertex>",`vCutY = (modelMatrix * vec4(transformed, 1.0)).y;
#include <project_vertex>`),D.fragmentShader=`varying float vCutY;
`+D.fragmentShader.replace("void main() {",`void main() {
 if (vCutY > `+Q.toFixed(3)+") discard;")},z.customProgramCacheKey=()=>F()+"-cut",z.needsUpdate=!0,T.castShadow=!1}}),!k){k=ga?await ga.loadAsync("./tree-leaf-atlas.ktx2?v="+mn):await new qn().loadAsync("./tree-leaf-atlas.webp?v="+mn),k.flipY=!1,k.colorSpace=mo,k.wrapS=k.wrapT=Ms,k.needsUpdate=!0,Qp(k);let[T,z]=r.treeBox;kt.init(new pt(new J(...T),new J(...z))),yo.trunk&&(yo.trunk.x=C[0],yo.trunk.z=C[2])}let M=w.base,S={tex:I,box:new vt(M[0]+w.x0,M[1]+w.y0,1/(w.x1-w.x0),1/(w.y1-w.y0))};for(let T of dd({grown:r,atlas:k,barkMap:R,leafCutout:Zl,domes:v.masses,sun:Lt,shadow:Ft,shadowFrag:No,tree:kt,time:ko.t,paint:S,trunk:{cutY:Q,uv:r.run,base:C},wind:bs,sceneSun:Lt,sceneLive:Jt}))Xe.add(T)}(async()=>{ro({type:"stage",stage:"warming"});let r=Promise.resolve(null);Xt&&(r=Xt.build().catch(M=>(console.error("station failed",M),null)));try{await m()}catch(M){console.error("meadow",M),ir("The meadow could not load.");return}let v=await r;Xt&&v&&(vs.add(Xt.picnic),vs.add(Xt.seat)),await dn();try{await vn.prepare(Xe,Ke)}catch(M){console.warn("compileAsync",M)}Ye.compiled=performance.now();let w=[];if(M0(Xe,M=>{!M.isDataTexture&&!M.isVideoTexture&&!M.isCubeTexture&&M.version&&M.image?.width&&M.image?.height&&M.image.complete!==!1&&w.push(M)}),await HA(je,w,M=>ro({type:"stage",stage:"warming",frac:.415+.15*M})),Ye.uploaded=performance.now(),Ye.programs=await PA(je,dn),Ye.bindings=performance.now(),!Ze.has("capture")){let M=f.filter(S=>S.visible&&!S.isSkinnedMesh&&!S.geometry.userData.dynamic&&!Array.isArray(S.material)&&S.geometry.attributes.position?.count>=16e3);if(M.length){let S=T=>ro({type:"stage",stage:"warming",frac:.565+.185*T});await S0(Je,je,Xe,new Wt,M,"island",null,S).catch(T=>console.warn("island staging",T))}}Ye.staged=performance.now(),ro({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(M=>requestAnimationFrame(M));let I=performance.now();kf(),Ye.warm=[Math.round(performance.now()-I)],ro({type:"stage",stage:"warming",frac:.94});let C=NA(je.getContext());if(Et.pending){let M=Et.pending;await Et.prepare(M,dn),Et.pending=null;let S=d1(z=>ln(z,Lt,Ft,Jt));if(Xe.add(S),tn.push(S),vs.add(S),qe&&(S.castShadow=!1,Fn.push(S)),!M.castShadow){let z=m1(Et);z&&(Xe.add(z),Fn.push(z))}let T=M.userData.lodPending;if(T&&Dr){M.userData.lodPending=null;for(let z of["near","far"])T[z]&&(T[z]=Et.line.thin(T[z]));M.userData.lod={near:T.near,far:T.far,on:"near"},M.geometry.setIndex(T.near),Dr.add(M)}}await C,ro({type:"stage",stage:"warming",frac:1}),await dn(),Ye.warmed=performance.now(),Q0(Xe,je,xa),setTimeout(()=>Q0(Xe,je,xa),15e3),Ye.ready=performance.now(),!Ze.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let M=document.querySelector("meta[name=rooms]")?.getAttribute("content");M&&!Ze.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:M,fetchPriority:"low"}))},4e3),Xt&&v&&import("./host-Q6WQRV7B.js").then(({createSeat:M})=>{so=M({renderer:je,camera:Ke,scene:Xe,station:Xt,sea:Nn,pano:ur.panoTex,onChange:S=>{xs.setQuiet(S),S||(Ke.fov=En.fov0,Ke.updateProjectionMatrix(),yn.releaseMovement(),yn.syncFromCamera())}}),ht&&(window.FISHSEAT=so),so&&Ze.get("fish")==="seat"&&so.sit()}).catch(M=>console.warn("the fishing seat did not load",M)),Xt&&ht&&(window.STATION=Xt);let Q=(M,S)=>Math.round(Ye[S]-Ye[M]);console.info(`load: fetch ${Q("t0","fetched")} ms, parse ${Q("fetched","parsed")} ms, build ${Q("parsed","visited")} ms, finish ${Q("visited","ready")} ms (warm-up included)`),window.T_LOAD=Ye;let k=document.getElementById("loading");if(k.style.opacity=0,setTimeout(()=>k.remove(),700),ro({type:"ready"}),d2.ready(),i0.ready(),ht&&Ze.get("off")){let M=new Set(Ze.get("off").split(","));if(M.has("post")&&h2(!1),M.has("mirror")&&(ut.noMirror=!0),M.has("shadow")&&(je.shadowMap.enabled=!1),M.has("meadow"))for(let{mesh:S}of nn)S.visible=!1;M.has("tree")&&Xe.traverse(S=>{S.isMesh&&S.geometry.attributes._tree_id&&(S.visible=!1)}),M.has("water")&&Nn&&(Nn.visible=!1),console.info("off: "+[...M].join(", "))}if(ys.loadAsync("./fish.glb?v="+mn).then(M=>{let S=null;M.scene.traverse(T=>{T.isMesh&&!S&&(S=T)}),S&&xs.leap.setModel(S)}).catch(M=>console.warn("fish.glb did not load; no fish leaps",M)),p){for(let M of p)Oo.has(M.o)&&(M.corners=M.positions.slice());Ye.lightenPending=!0,Ep(p,{workerUrl:new URL("./simplify-worker.js?v="+Hn,import.meta.url).href,ratio:.04,error:.4,fine:{errors:r5,moving:ma.filter(M=>M.customDepthMaterial?.customProgramCacheKey?.()==="wood-depth-v346"||M===Et.mesh||M===Et.pending)}}).then(M=>{Ye.mirrorFar=M;for(let S of p)S.o.userData.lod&&df.add(S.o),S.corners&&(Oo.levelsOf(S.o,S.corners),S.corners=null);console.info("mirror levels (desktop): "+M.map(S=>`${S[0]} ${S[1]} -> ${S[2]}`).join("; ")+` in ${M[0]?M[0][3]:0} ms`)},M=>console.warn("mirror levels failed; the mirror keeps every triangle",M)).finally(()=>{Ye.lightenPending=!1})}let R=()=>{if(!li)return;let M=$l(Xe,3e3,T=>B(T)||li.some(z=>z.o===T)).filter(T=>T.geometry.attributes.position.array),S=Et.mesh?.userData.lod?[Et.mesh]:[];bp([...li,...Xl([...M,...S])],{workerUrl:new URL("./simplify-worker.js?v="+Hn,import.meta.url).href,each:T=>{T.o.userData.lod.fine&&i2.add(T.o),Oo.has(T.o)&&Oo.levelsOf(T.o,T.positions)}}).then(T=>{Ye.eyeLevels=T,console.info("eye levels (phone): "+T.map(z=>z.join(" ")).join("; ")+` in ${T.ms} ms`)},T=>console.warn("no eye levels; the near ones stay",T))};if(Ln?.length||R(),Ln&&Ln.length){Ye.lightenPending=!0;let M=(Et.mesh||Et.pending)&&(Et.mesh||Et.pending).geometry;yp(Ln,x,{workerUrl:new URL("./simplify-worker.js?v="+Hn,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([M])}).then(S=>{Ye.lightened=S;for(let T of Ln)T.userData.lod&&(Dr.add(T),Oo.levelsOf(T));console.info("lightened (phone): "+S.map(T=>`${T[0]} ${T[1]} -> ${T[2]} near / ${T[3]} far tris`).join("; ")+` in ${S[0]?S[0][4]:0} ms`)},S=>{console.warn("lightening failed; the phone keeps every triangle",S),_a(Xe,new Set([(Et.mesh||Et.pending)&&(Et.mesh||Et.pending).geometry]))}).finally(()=>{Ye.lightenPending=!1,Ye.lighten=performance.now(),R()})}if(xn.readyAt||(xn.readyAt=performance.now()),qe){let M=new po,S=new nt,T=new eo;Et.seen=()=>{let z=Et.mesh;return!z||z.castShadow||!z.visible?!!z&&z.castShadow:(z.geometry.boundingSphere||z.geometry.computeBoundingSphere(),T.copy(z.geometry.boundingSphere).applyMatrix4(z.matrixWorld),T.radius+=1,S.multiplyMatrices(Ke.projectionMatrix,Ke.matrixWorldInverse),M.setFromProjectionMatrix(S),M.intersectsSphere(T))}}Ze.get("tier")==="phone"&&wn.wholeLadder()})()},e=>{Fi(sf),console.error("island_world.glb failed to parse",e),ir("The island could not load.")});var u2=!0,vn=Mm({renderer:je,samples:ht&&+Ze.get("msaa")||(qe&&!xf?4:2),halfKuwahara:!1});qp=!0;FA(vn.target);ht&&(window.POST=vn);var d2=bm({renderer:je,scene:Xe,extraTextures:xa,build:Hn,overlay:Ze.has("stats"),tier:()=>({memory:qe,touch:document.body.classList.contains("touch"),applied:xn.applied,ladderOn:xn.on}),load:()=>Ye,targets:()=>{let e=je.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...vn.targets()),Nn){let n=Nn.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return fi.light&&fi.light.shadow.map&&t.push({name:"shadow",w:fi.light.shadow.mapSize.x,h:fi.light.shadow.mapSize.y,bpp:8}),n0.cache&&t.push({name:"shadow cache",w:n0.cache.width,h:n0.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(ko.on=!1);$p();function h2(e){u2=e}var{SUN:fi,placeSun:x5,setLiveLight:m2,updateShadowMapSize:y5,updateShadowUniforms:w5}=Jm({scene:Xe,oilSun:Lt,plasterLive:Jt,visibleSunOn:yf,shadow:Ft,knobs:ut}),n0=Xm({renderer:je,light:fi.light,knobs:ut});ht&&(window.SHADOW_CACHE=n0);{let e=je.shadowMap,t=e.render,n=kt,o=new Le,a=n.uBranch.value.map(()=>new Le);e.render=function(...c){if(!(qe&&ut.shadowHold&&ut.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,c);let s=n.uFlutter.value,f=[wt.heave.value,wt.roll.value,wt.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((d,u)=>{a[u].copy(d),d.set(0,0)}),n.uFlutter.value=0,wt.heave.value=wt.roll.value=wt.pitch.value=0;try{return t.apply(this,c)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((d,u)=>d.copy(a[u])),n.uFlutter.value=s,[wt.heave.value,wt.roll.value,wt.pitch.value]=f}}}if(ht){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:J,MathUtils:Qt,camera:Ke,FLY:En,setCamMode:Xp,restoreHero:bf,LOOKAT:Ef,HOME_DROP:Kp,postMat:vn.material,Wind:bs,WIND:ko,placeSun:x5,HORIZON:t5,applyHorizon:Jp,COLLIDE:yo,groundY:lo,windowVariants:yc,TERRAIN_PROFILE:va,setPainterly:h2,setLiveLight:m2,VISIBLE_SUN:c0,BUILD:Hn})}var E5=document.getElementById("fps"),of=0,nf=performance.now(),Ai=performance.now(),ps=0,$c=0,gs=ba;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Ai=performance.now()},{passive:!0});var zp=0,rf=performance.now(),af=new J;function p2(){if(!Ve.door||Ve.state==="ready"||Ve.pending||Ze.has("nohouse"))return;Ke.getWorldDirection(af);let e=!1;for(let t of Ve.doors){let n=t.x-Ke.position.x,o=t.z-Ke.position.z,a=Math.hypot(n,o);a>30||Math.abs(Ke.position.y-t.y)>3||(Ve.state==="idle"&&a<20&&Ve.prefetch(),a<4.5&&n*af.x+o*af.z>.35*a&&(e=!0))}Ve.byDoor=e,e?qr().show(Ve.state==="failed"?"try again":SA.in,()=>{En.on||Xp("fly"),yn.releaseMovement(),Ve.pending=!0,qr().show("0%",null),Ve.state==="failed"&&(Ve.state="idle"),Ve.load()}):qr().hide()}var Zc=GA(je.getContext()),_p={position:new J,rotation:new Zt,projection:new nt,w:0,h:0,remember(){this.position.copy(Ke.position),this.rotation.copy(Ke.quaternion),this.projection.copy(Ke.projectionMatrix),this.w=je.domElement.width,this.h=je.domElement.height},unchanged(){return this.w===je.domElement.width&&this.h===je.domElement.height&&this.position.distanceToSquared(Ke.position)<1e-8&&1-Math.abs(this.rotation.dot(Ke.quaternion))<1e-10&&this.projection.equals(Ke.projectionMatrix)}};je.setAnimationLoop(e=>{if(!Ye.ready)return;let t=Zc.ready(),n=performance.now(),o=Ve.pending&&Ve.state==="loading";if(o&&(qr().show(Math.min(99,Math.round(100*Ve.progress))+"%",null),(!t||!wn.resizePending)&&_p.unchanged()&&(Zc.slow||Ve.view?.covered(Ke)))){$c=ps=0,rf=n;return}yn.active()&&(Ai=n);let a=!(so&&so.busy)&&n-Ai>(gs?2e4:2e3),c=ut.dragFps!==!1&&n-Ai<400,f=a&&window.HOUSE_WALK?.cat?.inAction()?gs?1e3/30:1e3/60:gs?1e3/20:1e3/30,d=o?1e3/12:a?f:gs&&!c?1e3/30:0;if(ht&&(window.__rest={idle:a,minInterval:d,sinceInput:Math.round(n-Ai),touch:gs}),e>0||(e=n),d||(ps=0),d){if(e<ps-4)return;ps=e-ps>d?e+d:ps+d}let u=performance.now(),A=$c?e-$c:u-rf;$c=e;let i=A/1e3,l=Math.min(i,a?1/15:1/30),m=Math.min(i,.1);xn.on&&xn.readyAt&&u-xn.readyAt>3e3&&!a&&!o&&wn.tierStep(A,u,gs?40:20),xn.readyAt&&d2.frame(A),rf=u,ko.on&&(zp+=l,bs.step(l),gn.step(l),kt.step(l),Et.step(l)),ko.t.value=zp,ur.update(m),xs.update(m),r0.update(m),t&&g2(),so&&so.busy?so.tick(m):(En.on?e2(m):t2(m),p2(),Ea.tick(m)),If.update(Ke.position,u/1e3),u-nf>=500&&(E5.textContent=`${Math.round(of*1e3/(u-nf))} fps \xB7 wind ${bs.U.toFixed(1)} m/s`,of=0,nf=u),!En.on&&!(so&&so.busy)&&(wf.update(),Zp(null)),so&&so.near(Ke.position),t&&(of++,kf(e),Ve.state==="loading"||Ve.state==="idle"&&Ve.byDoor?(_p.remember(),Zc.submitted()):Zc.clear())});var e0=!0,Lp=-1,Fp=0,gf=0;function g2(){wn.resizeForFrame()&&(Ke.aspect=innerWidth/innerHeight,En.fov0=jp(Ke.aspect),so?.busy||(Ke.fov=En.fov0),Jp())}function kf(e=performance.now()){wn.resizePending&&g2(),window.HOUSE_WALK?.cat?.advance(e),Es&&ut.treePrune!==Es.mode&&Es.apply(ut.treePrune),gf++;let t=.5*je.domElement.height*Math.abs(Ke.projectionMatrix.elements[5]),n=hn.update(Math.hypot(Ke.position.x-kt.cx,Ke.position.z-kt.cz),t);if(hn.main(),qe){t0.update(Ke);let f=Dr.update(Ke),d=performance.now();(ut.shadowHold&&ut.shadowEveryFrame!==!0?f||Math.abs(n-Lp)>.05||d-Fp>4e3:ut.shadowEveryFrame!==!1||(gf&1)===1)&&(e0=!0,Lp=n,Fp=d),je.shadowMap.autoUpdate=!1,je.shadowMap.needsUpdate=e0,e0=!1}vs.update(Ke)&&(e0=!0),ut.eyeLevel!==!1&&(df||i2)?.eye(Ke,t,ut.eyePx),n2.update(Ke),uf.update(Ke);for(let f of ui)f.update(Ke);di&&di.updateCamera(Ke,zr.level,so?.busy,so&&Xt.SEAT),y5(),w5(),jd(ko.t.value),s0.value=ut.lodOff?0:1,ut.mirrorKeep!==void 0&&(Qf.value=ut.mirrorKeep),C0(Ke,1,s0.value>=.5,ut.lodRangeOff),Rf.update(Ke);let o=window.HOUSE_WALK,a=(o?o.byClosedWall:Ve.byDoor)&&ut.doorView!==!1&&Ve.view,c=ut.roomView!==!1&&o?.windows,s=so?.seated&&!qe&&je.shadowMap.autoUpdate&&ut.bankShadows!==!1&&$m(Ke,Lt.value,kt);try{if(s)for(let d of pf)d.castShadow&&(tf.push(d),d.castShadow=!1);let f=ut.sightLines===!1?null:ff;a&&a.begin(Ke,Nn,nn,ui,f),c&&c.begin(Ke,o.doors,je.shadowMap,tn,Nn,nn,ui,ut.roomInMirror?null:Fn,ut.roomRanges!==!1,f,Ve.view,ut.storeys!==!1?o.storeys:null),u2?vn.render(Xe,Ke,ut):je.render(Xe,Ke)}finally{for(;tf.length;)tf.pop().castShadow=!0;Zx(),c&&c.end(),a&&a.end()}}window.RENDER_ONCE=kf;ht&&(window.BODIES=Oo);window.STEP=e=>{En.on?e2(e):t2(e),p2()};window.HOUSE=Ve;Hp();
