import{$ as kA,C as Zo,D as m0,E as p0,F as Ii,G as wA,H as EA,I as Ci,J as bA,K as BA,L as IA,M as g0,N as CA,O as SA,P as Si,R as MA,W as QA,Y as RA,_ as v0,a as xe,aa as TA,b as It,ba as DA,c as Nr,ca as zA,d as mA,ea as Ra,f as bo,fa as x0,ga as Mi,h as Vo,ha as y0,i as Ao,ia as _A,j as xn,ja as LA,ka as Qi,la as FA,ma as Ri,n as Ei,o as yn,p as pA,q as bi,r as gA,s as vA,t as hr,u as Ma,v as Qa,w as Pn,x as xt,y as yA,z as Pr}from"./chunk-BWW4SR7O.js";import{a as Bi,b as h0,c as xA}from"./chunk-ODVZUPLM.js";import{$ as jf,A as Ro,Aa as Zf,Ab as Nn,B as Ia,Ba as Ft,Bb as AA,C as lr,Ca as pi,D as Ff,Da as gi,E as Hf,Ea as ko,Eb as uA,F as Nf,Fa as To,G as Pf,Gb as dA,H as Gf,Ha as eA,I as Uf,Ia as vi,J as Wf,Ja as Hr,Jb as u0,K as Of,Ka as Yt,Kb as hA,L as c0,La as tA,Lb as d0,M as qf,Ma as oA,Mb as Je,Na as Sa,Oa as nA,Pa as Hn,S as Fr,T as fr,Ta as qo,U as mo,V as Vf,W as Kf,X as Yf,Xa as rA,Ya as aA,Z as hi,_ as l0,a as zr,aa as Qt,ab as sA,b as _r,ba as Le,bb as f0,c as Mf,ca as Ar,cb as iA,d as Qf,db as cA,eb as xi,f as i0,fa as vt,fb as lA,g as lt,ga as ur,h as Rf,ha as Jf,hb as yi,i as kf,ia as $t,ib as Wt,j as Tf,ja as Y,jb as A0,k as Df,ka as pt,l as zf,la as Zt,m as _f,ma as mi,n as ys,na as nt,nb as dr,o as Ln,pa as Ca,q as Fn,qa as ft,sa as it,t as Ut,ta as Xf,ua as Ue,v as di,va as $f,w as fo,wa as ze,x as Lf,xa as at,y as Lr,ya as Ie,yb as fA,z as $o,zb as wi}from"./chunk-TTEOL5T4.js";import"./chunk-WOT6VMZA.js";function HA(e,t,n=!0){let o=e.geometry,s=o.attributes._flower_root,c=o.index;if(!s||!c)return null;let a=[],A=[],d=new Map,h=o.attributes.position,f=new Y;for(let w=0;w<c.count;w+=3){let B=c.getX(w),g=Math.floor(s.getX(B)/12)*128+Math.floor(s.getZ(B)/12),E=d.get(g);E||(E={box:new pt,indices:[],ordinal:[],far:[],starts:[]},d.set(g,E));let b=t?.get(B);if(b){for(let r=0;r<b.length;r+=3)A.push(w),E.starts.push(w);E.far.push(...b),a.push(...b)}E.ordinal.push(w);for(let r=w;r<w+3;r++){let v=c.getX(r);E.box.expandByPoint(f.fromBufferAttribute(h,v)),E.indices.push(v)}}if(d.size<2)return null;let i=a.length?Uint32Array.from(A):null;i&&o.setIndex(new Ue(new c.array.constructor(a),1));let l=e.matrixWorld.getMaxScaleOnAxis(),m=[];for(let[w,B]of d){let g=new at;for(let[I,C]of Object.entries(o.attributes))g.setAttribute(I,C);let E=B.indices.length,b=new c.array.constructor(E+B.far.length);b.set(B.indices),b.set(B.far,E),g.setIndex(new Ue(b,1)),g.setDrawRange(0,E),g.boundingBox=B.box,g.boundingSphere=B.box.getBoundingSphere(new Zt);let r=B.box.clone().applyMatrix4(e.matrixWorld).getSize(f);g.boundingSphere.radius=(r.length()*.5+.52)/l;let v=new Ie(g,e.material);v.name=e.name+"_field_"+w,v.position.copy(e.position),v.quaternion.copy(e.quaternion),v.scale.copy(e.scale),v.updateMatrix(),v.matrixAutoUpdate=!1,v.customDepthMaterial=e.customDepthMaterial,v.castShadow=e.castShadow,v.receiveShadow=e.receiveShadow,v.renderOrder=e.renderOrder,v.userData=e.userData,e.parent.add(v);let y=B.box.clone().applyMatrix4(e.matrixWorld);m.push({mesh:v,ordinal:Uint32Array.from(B.ordinal),offset:E,region:y,far:B.starts.length?Uint32Array.from(B.starts):null,small:!1})}o.boundingSphere||o.computeBoundingSphere();let u=o.boundingSphere.clone().applyMatrix4(e.matrixWorld);function x(w,B){let g=0,E=w.length;for(;g<E;){let b=g+E>>>1;w[b]<B?g=b+1:E=b}return g*3}function p(w){let B=n?o.drawRange.count:1/0,g=w.position.distanceTo(u.center)>u.radius+21;e.visible=g,g&&i&&o.setDrawRange(0,x(i,B));for(let E of m){let{mesh:b,ordinal:r,offset:v,region:y,far:I}=E;if(g){E.small=!!I,b.visible=!1;continue}E.small=I&&y.distanceToPoint(w.position)>(n?E.small?10:13:E.small?15:19);let C=x(E.small?I:r,B);b.geometry.setDrawRange(E.small?v:0,C),b.visible=C!==0}}return{meshes:m.map(w=>w.mesh),update:p}}var ws=2*Math.PI,{sin:en,cos:ka}=Math,Gr=e=>e-Math.floor(e),Ta=e=>Math.min(1,Math.max(0,e));function A2(e){let t=atob(e),n=new Uint8Array(t.length);for(let c=0;c<t.length;c++)n[c]=t.charCodeAt(c);let o=new Float32Array(n.buffer),s=[];for(let c=0;c<o.length;c+=8)s.push({x:o[c],y:o[c+1],z:o[c+2],n:o[c+3],dx:o[c+4],h:o[c+5],dz:o[c+6],yellow:o[c+7]<0?void 0:o[c+7]>0});return s}async function NA(e,t){let n=e.geometry;if(!n.userData.plants)return!1;let o=new Map,s=A2(n.userData.plants),c=new Y,a=e.matrixWorld.clone().invert(),A=s.length*86,d=new Float32Array(A*3),h=new Float32Array(A*3),f=new Uint16Array(A*2),i=new Uint16Array(A),l=new Uint8Array(A),m=new Uint8Array(A),u=new Uint8Array(A),x=new Uint32Array(s.length*3*80),p=0,w=0,B=0;function g(b,r,v){x[w++]=b,x[w++]=r,x[w++]=v}for(let b of s){let re=function(oe,ve,Ae,Me,q,fe,be,Re){let Qe=p++;return c.set(oe,ve,Ae).applyMatrix4(a),d[Qe*3]=c.x,d[Qe*3+1]=c.y,d[Qe*3+2]=c.z,h[Qe*3]=r,h[Qe*3+1]=v,h[Qe*3+2]=y,f[2*Qe]=Math.round(65535*Ta(fe)),f[2*Qe+1]=Math.round(65535*Ta(be)),i[Qe]=Math.round(65535*Ta(Me)),l[Qe]=q,u[Qe]=H,m[Qe]=Math.round(255*Ta(Re/1.5)),Qe},Z=function(oe,ve,Ae,Me,q){let fe=re(oe,ve,Ae,Me,0,0,q,.74);re(oe,ve,Ae,Me,0,1,q,1.08),$>=0&&(g($,$+1,fe),g(fe,$+1,fe+1)),(q===0||q===.61||q===.95||q===1)&&te.push(fe),$=fe},me=function(oe,ve,Ae,Me,q,fe,be,Re){let Qe=ka(oe),tt=en(oe),Ge=ve*Qe-Ae*tt,et=ve*tt+Ae*Qe,de=Ge*ue+Me*le;return re(j+P*(T*de-M*et),O+P*(Me*ue-Ge*le),X+P*(M*de+T*et),1,q,fe,be,Re)};B&&!(B%32)&&await t(),B++;let{x:r,y:v,z:y}=b,I=Gr(en(21.92*r+43.17*y)*31415.926),C=Gr(I*23.47),Q=Gr(I*137.16),R=Gr(I*317.13)*ws,T=ka(R),M=en(R),S=en(1.13*r+.62*y)*en(.84*y-.45*r),k=I<.1+.15*Math.max(0,S)?3:I>.96+.1*Math.min(0,S)?4:b.yellow??C>.5?2:1,_=k===4,L=k===2,F=k===3,D=b.n&&b.h/b.n>.13&&b.h/b.n<.65,N=(D?b.h/b.n:.32+.1*C)*(.96+.28*(Q-.42)+.068*S+(_?.19:L?-.04:F?-.08:0)),P=(.046+.018*C)*Ta(N*3.8+.14)*(_?.66:F?.77:L?.87:1),H=Math.round(255*Ta(N*2.45)),G=D?Math.min(.76,.57*N/Math.max(.001,Math.hypot(b.dx,b.dz)/b.n)):0,U=D?b.dx*G/b.n:.07*T,W=D?b.dz*G/b.n:.07*M,V=(_?.07:.022)+.012*C,j=r+U+T*V,O=v+N,X=y+W+M*V,ee=p,ce=[],te=[];o.set(ee,ce);let $=-1;for(let oe of[0,.32,.61,.82]){let ve=oe*oe,Ae=oe*(1.16-.16*oe),Me=_?.028*ve:V*ve,q=r+U*Ae+T*Me,fe=v+oe*N,be=y+W*Ae+M*Me;if(Z(q,fe,be,ve,oe),oe===0||oe>.7)continue;let Re=R+(oe<.5?2.56:-.42)+Q*.8,Qe=ka(Re),tt=en(Re),Ge=(oe<.5?.096:.072)*(.71+.49*C),et=(mt,ut,Nt,At)=>re(q+(Qe*mt-tt*ut)*Ge,fe+Nt*Ge,be+(tt*mt+Qe*ut)*Ge,ve,6,.5+ut*1.98,mt,At),de=et(0,0,0,.67),He=et(.51,-.24,.37,.87),Ne=et(.52,0,.31,1.18),ot=et(.55,.22,.4,.74),Oe=et(1,0,.73+Q*.19,1.21);ce.push(de,He,Oe,de,Oe,ot),g(de,He,Ne),g(de,Ne,ot),g(He,Oe,Ne),g(Ne,Oe,ot)}_&&(Z(j-.073*T,O+.002,X-.073*M,.86,.91),Z(j-.046*T,O+.026,X-.046*M,.96,.95),Z(j-.022*T,O+.014,X-.022*M,.995,.98)),Z(j,O,X,1,1);for(let oe=1;oe<te.length;oe++){let ve=te[oe-1],Ae=te[oe];ce.push(ve,ve+1,Ae,Ae,ve+1,Ae+1)}let pe=_?1.85+.28*C:.108+.5*Gr(I*52.1),ue=ka(pe),le=en(pe),he=me(0,0,0,-.145,7,.5,0,.68),Te=p;for(let oe=0;oe<5;oe++)me(oe*ws/5,.306,0,.066,7,oe/4,1,.89+.19*en(oe*3+R));for(let oe=0;oe<5;oe++)g(he,Te+oe,Te+(oe+1)%5);let Fe=_||L||F?5:8,ke=_?1.25:L?.71:F?.28:.31+.12*Q,se=me(0,0,0,0,k,.5,0,.73),ge=[];for(let oe=0;oe<Fe;oe++){let ve=I*ws+ws*oe/Fe,Ae=.91+.167*Gr(I*27+9.13*oe),Me=(F?.335:_?.548:L?.5:.271)*Ae,q=ke*(.77+.47*Gr(oe*4.31+17*I)),fe=.99+.161*ka(ve+R-.45)+.103*en(oe*71.3+I),be=(He,Ne,ot,Oe)=>me(ve,He*Ae,Ne*Me,ot,k,.5+.5*Ne,He,Oe*fe),Re=be(.43,-.89,.39*q,.85),Qe=be(.45,.91,.42*q,.98),tt=be(.748,-1,.8*q+.09,1.12),Ge=be(.787,.98,.82*q+.073,.96),et=be(.96,-.491,q+.032,1.18),de=be(1,.4,.906*q,1.02);if(ge.push(tt,de),L||_){let He=be(.591,0,.34*q,.81);g(se,Re,He),g(se,He,Qe),g(Re,tt,He),g(tt,et,He),g(He,et,de),g(He,de,Ge),g(He,Ge,Qe)}else g(se,Re,Qe),g(Re,tt,et),g(Re,et,Qe),g(Qe,et,de),g(Qe,de,Ge)}for(let oe=0;oe<ge.length;oe++)ce.push(se,ge[oe],ge[(oe+1)%ge.length]);let ne=me(0,0,0,0,5,.5,.5,.48),ae=me(0,0,0,_?.53:L?.302:.244,5,.5,.5,1.19),Ce=p,Se=_?5:L?6:8,Be=_?.107:L?.163:.193+.022*C,De=_?.344:L?.192:.122;for(let oe=0;oe<Se;oe++){let ve=ws*oe/Se;me(ve,Be,0,De+.025*(oe%2),5,.5+.5*ka(ve),.5+.5*en(ve),.89+.137*en(ve))}for(let oe=0;oe<Se;oe++){let ve=Ce+oe,Ae=Ce+(oe+1)%Se;g(ae,ve,Ae),g(ne,Ae,ve)}}if(p>A||w>x.length)throw Error("Flower field exceeded its bounds");let E=(b,r,v,y=!1)=>n.setAttribute(b,new Ue(r.subarray(0,p*v),v,y));return E("position",d,3),E("_flower_root",h,3),E("uv",f,2,!0),E("_flower_flex",i,1,!0),E("flowerForm",l,1),E("flowerWind",u,1,!0),E("flowerTone",m,1,!0),n.deleteAttribute("normal"),n.setIndex(new Ue(p<=65535?Uint16Array.from(x.subarray(0,w)):x.subarray(0,w),1)),n.computeBoundingBox(),n.computeBoundingSphere(),o}var PA=`



  vec2 ft=clamp(vFlowerUV,0.,1.);
  float tone=clamp(vFlowerTone,0.,1.5);
  float type=vFlowerForm;
  float vein=abs(ft.x-.5)*2.;
  float fade=1.-smoothstep(2.,8.,length(cameraPosition.xz-vEntryRest));
  vec3 body;
  float within=1.;
  if(type<.5){
    body=mix(vec3(.058,.132,.032),vec3(.188,.299,.064),ft.y);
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
`;var{cos:ki,sin:Da,abs:GA,PI:u2}=Math,Gn=-1.921;function UA(e,t,n){function A(f,i,l,m,u,x,p=.004){let w=xe(...f),B=xe(...i).sub(w),g=B.length();B.normalize();let E=(GA(B.y)>.92?xe(0,0,1):xe(0,1,0)).cross(B).normalize(),b=B.clone().cross(E),r=l/2,v=m/2,y=p,I=[[-r,-v+y],[-r+y,-v],[r-y,-v],[r,-v+y],[r,v-y],[r-y,v],[-r+y,v],[-r,v-y]],C=Da(8*x)*.246,Q=ki(7*x)*.726,R=(M,S)=>{let[k,_]=I[S%8],L=w.clone().addScaledVector(B,g*M).addScaledVector(E,k).addScaledVector(b,_),F=L.z<.798?.63:1,D=.53+.29*(1+_/v)+.18*GA(k)/r+.06*ki(x);return t(L,u,F*D,g*(M-.5)+C,Q+.73*_+.64*k,-42,x)},T=e.mark().vertex;for(let M=0;M<8;M++)R(0,M),R(1,M);for(let M=0;M<8;M++){let S=T+M*2,k=T+(M+1)%8*2;e.face(S,k,S+1,k+1,!1),M>0&&M<7&&(e.face(T,k,S,void 0,!1),e.face(T+1,S+1,k+1,void 0,!1))}for(let M=0;M<16;M+=4){let S=T+M,k=T+(M+4)%16;e.farFace(S,k,S+1,k+1)}e.farFace(T,T+12,T+4,T+8),e.farFace(T+1,T+5,T+13,T+9)}function d(f,i,l,m){e.grid(3,8,(u,x)=>{let p=It*u,w=m*(1-.93*x*x*x),B=xe(f+w*ki(p),i+w*Da(p),l+m*(1.71*x-1.56*x*x)-.001);t(B,x===1?5650464:x>0?13215074:5390387,.95+.31*Da(p))},!1)}let h=Gn;for(let f of[-1,1]){let i=h+f*.322;A([i,.239,.746],[i,.436,.746],.049,.093,6571570,2),A([i,.386,.738],[i,.386,1.062],.062,.034,7557691,5),A([i,.267,.77],[i,.379,.997],.041,.036,7557691,6),d(i,.252,.793,.007)}A([h-.482,.413,.888],[h+.482,.413,.888],.328,.028,7557691,4),A([h-.478,.504,.769],[h+.478,.504,.769],.031,.153,6571570,1);for(let f of[-1,1]){let i=h+f*.474;A([i,.497,.747],[i,.497,1.023],.036,.177,8476727,f+4),A([i,.59,.74],[i,.59,1.028],.058,.03,9727815,f+7)}A([h-.492,.459,1.038],[h+.492,.459,1.038],.038,.084,8476727,3),A([h-.492,.544,1.038],[h+.492,.544,1.038],.038,.084,8476727,6),A([h-.5,.421,1.042],[h+.5,.421,1.042],.049,.021,6767919,8),A([h-.512,.59,1.043],[h+.512,.59,1.043],.058,.03,9727815,7);for(let f of[-1,1])for(let i of[.461,.536])d(h+f*.466,i,1.057,.006);e.grid(5,21,(f,i)=>{let l=.562+.008*Da(u2*i)+.004*Da(27*f+4*i)+.003*ki(28*i+f),m=xe(h+(f-.5)*.932,l,1.026-.247*i);t(m,n(4732704,6309936,i),.64+.18*Da(13*f+6*i),2*f-1,i,-85,0)},[3,2])}var{cos:st,sin:We,abs:Ti,PI:po}=Math,d2=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],w0=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],h2=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function za(e,t,n,o){return s=>{let c=1-s;return e.clone().multiplyScalar(c*c*c).addScaledVector(t,3*c*c*s).addScaledVector(n,3*c*s*s).addScaledVector(o,s*s*s)}}function WA(e,t=[]){let n=[],o=new ft,s=new ft,c=[{vertex:0,near:0,far:0}],a=(g,E,b)=>o.set(g).lerp(s.set(E),b),A=xe(0,0,0),d=0,h=0;function f(g,E,b=1,r=0,v=0,y=0,I=0){let C=e.point(A.set(g.x+d,g.y-h,g.z),E,b);return n.push(Math.round(127*r),Math.round(127*v),y,Math.round(125*We(I*19.3))),C}function i(g,E,b,r,v){let y,I,C;e.grid(r,4,(Q,R,T)=>{if(!T){y=g(R);let _=g(R+.001).sub(g(R-.001)).normalize();I=_.clone().cross(xe(1,0,.47)).normalize(),C=_.cross(I)}let M=It*Q,S=E+(b-E)*R,k=y.clone().addScaledVector(I,S*st(M)).addScaledVector(C,S*We(M));f(k,a(4608817,9349972,R),.86+.26*st(M+.5),2*Q-1,R,0,v)},[1,r>7?4:3])}function l(g,E,b,r,v,y,I=!1){let C=st(E),Q=We(E),R=.59*We(y*7),T=We(y*3.4)>.26,M=I?T?5276754:9675598:T?7379288:10990417,S=I?4:b>.105?7:5,k=I?2:4;e.grid(S,k,(_,L)=>{let F=2*_-1,D=Ti(F),z=We(po*(.005+.99*L)),N=.96+.046*We(L*27+y)+.043*We(L*35+F),P=I?1+.13*We(11*L+y)+.086*st(7*L):1,H=r*P*z**(I?.62:.86)*(.54+.97*L)*F*N,G=L*b,U=.218*b*We(y*4)*L*L,W=R+.53*We(y*6+.7)*L+.128*We(7*L+y),V=H*st(W)+U,j=v*L+b*(.26*We(L*po*.97)-.095*L*L)+H*We(W)+r*z*(.163*D+.132*We(L*8+y)*F),O=g.clone().add(xe(C*G-Q*V,j,Q*G+C*V));O.z=Math.max(.818,O.z);let X=T?1129520:1327920,re=(.192+.73*L)*(.93+.15*We(y)),ee=.61+.28*L+.23*st(E),ce=(I?.98:1.06)*ee*(1-.22*F+.14*D+.09*We(L*7+y))*(.58+.51*Math.min(1,Math.max(0,(O.y-.54)*6.9)));f(O,a(X,M,re),ce,F,L,42,y)},[k,Math.ceil(S/2)])}function m(g,E,b){let[r,v,y,I,C,Q,R,T,M,S]=g,k=S>1,_=xe(Gn+r,v,y),L=xe(I,C,Q).normalize(),F=xe(0,1,0).cross(L).normalize(),D=L.clone().cross(F),z=O=>F.clone().multiplyScalar(st(O)).addScaledVector(D,We(O)),N=(O,X,re)=>_.clone().addScaledVector(L,R*X).addScaledVector(z(O),R*re),P=b*3.81,H=E.clone().lerp(_,.43).add(xe(.03*We(b),.024,-.019*st(b*4))),G=za(E,H,N(0,-1.06,0),_);i(G,.0039,.0027,8,b);let U=Math.atan2(y-E.z,Gn+r-E.x);for(let O=0;O<(k?1:3);O++){let X=.229+O*.176+.026*We(b),re=.096+.021*st(b*7+O)-.017*O,ee=U+(O%2?1:-1)*(1.14+.45*st(b+O));l(G(X),ee,re,re*(.298-.022*O),.034-.005*O+.022*st(b*6+O),b+2.16*O)}for(let O=0;O<5;O++){let X=P+O*It/5,re=z(X-po/2);e.grid(4,2,(ee,ce)=>{let te=2*ee-1,$=-.195+.255*ce+(k?.56*ce*ce:-.082*ce*ce),Z=.036+(k?.388:.516)*We(ce*1.78),pe=N(X,$,Z).addScaledVector(re,R*.15*te*(.04+We(ce*po)));f(pe,a(3167288,9083457,ce),ee===.5?1.14:.81,te,ce,0,X)},!1)}let[W,V,j]=d2[T];for(let O=0;O<M;O++){let X=P+2.49*O,re=P+O*It/M+.078*st(X*6),ee=z(re-po/2),ce=z(re),te=.973+.064*st(X*3),$=(k?.317:We(po/M)*.99)*(.94+.14*We(X*7)),Z=S+.11*We(X*4)+.103*(O%2),pe=.129*st(X*5);e.grid(k?4:8,k?4:8,(ue,le)=>{let me=2*ue-1,he=Ti(me),Te=me*me,Fe=$*(.049+We(po*(.009+.958*le))**.59)*(.61+.798*le),ke=le*le*le,se=.045*(1-he)**3,ge=.021*st(me*6+X)+.011*We(me*14+X*4)-se,ne=.038+te*le+ke*(ge-.044*Te),ae=.012+le*(.14+Z*le)+ke*(pe+.063*We(me*6+X)-.19)+Te*Fe*(.33+.14*st(X))+.119*Fe*me*(We(X*8)+.61)+.011*le*We(9*me+X*3);k&&(ne=.032+.38*We(2.55*le),ae=.012+le*1.04-.079*ke*Te);let Ce=_.clone().addScaledVector(ce,R*ne).addScaledVector(ee,R*Fe*me).addScaledVector(L,R*ae),Se=le<.5?a(W,V,Math.min(1,2.3*le)):a(V,j,2*le-1),Be=(.86+.052*le+.081*st(re))*(.96+.129*me+.087*st(2*po*me+X)*le-.172*he**4);f(Ce,Se,Be,me,le,85,X)},k?[2,2]:[4,3])}if(k){e.grid(3,8,(O,X)=>{let re=N(O*It,.788+.279*X,.245*st(po*.5*X));f(re,a(W,V,X),.69+.26*X)},[2,3]);return}e.grid(4,12,(O,X)=>{let re=O*It,ee=N(re,.026+.172*We(po*.5*X),.186*st(po*.5*X));f(ee,a(9782044,T===0?16761134:16230950,X),.76+.42*X+.12*We(re),2*O-1,X,127,P)},[3,2]);for(let O=0;O<15;O++){let X=P+O*It/15+.066*We(O*7),re=.029+.008*st(X*8),ee=N(X,.145+.044*We(X*7),.234+.035*st(X*7+P)),ce=N(X,.032,.14),te=z(X-po/2),$=ee.clone().addScaledVector(L,R*.034),Z=ee.clone().addScaledVector(L,-R*.034),pe=f(ce.clone().addScaledVector(te,-R*.013),11883814),ue=f(ce.clone().addScaledVector(te,R*.013),11883814),le=f(ee.clone().addScaledVector(te,-R*.013),16766055),me=f(ee.clone().addScaledVector(te,R*.013),16766055);e.face(pe,ue,le,me,!1);let he=f($,16772225,1.34),Te=f(Z,12938258),Fe=O%3===1?16759848:16765510;for(let ke=0;ke<4;ke++)f(ee.clone().addScaledVector(z(X+ke*po/2),re*R),Fe,.98+.14*We(X+ke));for(let ke=0;ke<4;ke++){let se=Te+1+ke,ge=Te+1+(ke+1)%4;e.face(se,ge,he,void 0,!1),e.face(ge,se,Te,void 0,!1)}}}function u(g,E,b){let[r,v,y]=E,I=Math.atan2(y,r),C=xe(g.x+r,v,g.z+y),Q=za(g,g.clone().add(xe(.065*r,.104,.017)),C.clone().add(xe(-.36*r,.027,-.26*y)),C);i(Q,.004,.0021,5,b);for(let R=0;R<6;R++){let T=R*2.4+b,M=R>>1,S=.387+.227*M+.037*(R%2),k=.113+.023*st(T)-.009*M,_=.052-.011*M+.038*We(4*T),L=I+(R%2?1:-1)*(.765+.481*st(T)+.26*M)+.298*We(b);l(Q(S),L,k,k*(.287+.059*st(3*T)),_,T)}l(C,I+.132*We(b),.097+.028*We(b*8),.03,.016+.027*st(b),b)}function x(g){for(let{x:b,z:r,seed:v,shoots:y,heads:I,buds:C}of g){c.push(e.mark());let Q=xe(Gn+b,.541,r),R=za(Q,xe(Q.x,.584,r+.011),xe(Q.x-.025*We(v),.617,r),xe(Q.x+.025*st(v),.655,r+.026));i(R,.0061,.0042,5,v);for(let T=0;T<y.length;T++){let M=v+T*.896,S=Q.clone().add(xe(.043*st(M*3),0,.048*We(M)));u(S,y[T],M)}for(let T=0;T<C.length;T++)m([...C[T],5,1.18],R(.46+T*.16),v+2.35+T);for(let T=0;T<I.length;T++)m(I[T],R(.52+.148*T),v+.91*T)}for(let b=0;b<8;b++){let r=b*2.48+(g===w0?.9:1.8),v=xe(Gn-.397+.112*b,.548,.969+.019*We(r)),y=v.clone().add(xe(.026*st(r),.097+.025*We(r*23),.051)),I=za(v,v.clone().add(xe(0,.059,.01)),y.clone().add(xe(.021,0,-.03)),y);i(I,.0029,.0023,4,r);for(let C=0;C<5;C++){let Q=r+C*2.379;l(I(.641+.089*C),1.57+2.49*st(Q),.096+.022*We(Q),.032,.017+.013*st(Q*3),Q,!0)}}c.push(e.mark());let E=g===w0?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[b,r,v,y]of E){let I=xe(Gn+b,.548,.951),C=xe(I.x+.332*v,.623,1.094),Q=za(I,I.clone().add(xe(.014,.151,.061)),C.clone().add(xe(-.005,.046,0)),C),R=xe(I.x+v,r,1.104+.021*st(y)),T=za(C,C.clone().add(xe(.017,.48*(r-.623),.021)),R.clone().add(xe(.035*We(y),.031,.013)),R);i(Q,.003,.0026,6,y),i(T,.0026,.0013,6,y);for(let S=0;S<3;S++){let k=y+2.4*S;l(Q(.31+.189*S),1.57+We(k),.094+.019*We(k),.033,.006+.026*st(k),k)}let M=Math.ceil((.66-r)*29);for(let S=0;S<=M;S++){let k=S/M,_=T(k),L=y+3.71*S,F=(.054+.014*st(L))*(1-.32*k),D=S===M?.21*We(L):(S%2?1:-1)*(.794+.35*We(L)),z=-.143+.63*st(L*3);e.grid(5,4,(N,P)=>{let H=2*N-1,G=H*.413*F*We(po*(.005+.99*P))**.66*(1.36-.767*P),U=F*P-.29*Ti(G),W=xe(_.x+We(D)*U+st(D)*G,_.y-st(D)*U+We(D)*G,_.z+.28*F*We(po*P)+.24*Ti(G)+z*G+.25*U),j=S>=M-2?10795347:st(L)>.49?7442767:6133577;f(W,a(1654311,j,.36+.63*P),.834-.197*H+.127*We(L*7),H,P,42,L)},[4,3])}}UA(e,f,a)}x(w0),d=5.838-Gn,h=.043,x(h2);let p=e.finish("Kitchen wildflowers"),w=p.geometry,B=new Int8Array(4*w.attributes.position.count);B.set(n,c[1].vertex*4);for(let g=0;g<t.length;g+=5)B.set([Math.round(127*t[g+1]),Math.round(127*Math.min(1,t[g+2])),t[g+3],Math.round(125*We(t[g+4]*19.3))],t[g]*4);return w.setAttribute("floret",new $f(B,4,!0)),m2(p,c,e.mark()),p}function m2(e,t,n){let o=e.geometry,s=o.attributes.position,c=xe(0,0,0),a=new nt,A=new ko;for(let E=0;E<t.length;E++){let b=t[E],r=(t[E+1]??n).vertex;b.box=new pt;for(let v=b.vertex;v<r;v++)b.box.expandByPoint(c.fromBufferAttribute(s,v));b.box.expandByScalar(.195)}let d=null;e.onBeforeShadow=()=>{let E=e.userData.lod;E.near===o.index&&!o.drawRange.start&&o.drawRange.count===1/0&&(d=o.index,o.setIndex(E.far))},e.onAfterShadow=()=>{d&&o.setIndex(d),d=null};let{near:h,far:f}=e.userData.lod,i=t[1].near-t[1].far,l=new Ue(new h.array.constructor(f.count+i),1);l.array.set(h.array.subarray(0,t[1].near)),l.array.set(f.array.subarray(t[1].far),t[1].near);for(let E of[...t,n])E.mixed=E.far?E.far+i:0;let m=xe(Gn,.705,.924),u=xe(5.838,.662,.924),x=xe(0,0,0),p=!1,w=!1,B=xe(4.666,1.216,-8.097),g=(E,b)=>c.copy(E).applyMatrix4(e.matrixWorld).distanceToSquared(x)>b*b;e.onBeforeRender=(E,b,r)=>{if(o.drawRange.start||o.drawRange.count!==1/0||r.isArrayCamera||o.index!==h&&o.index!==f)return;let v=o.index===h?"near":"far";x.setFromMatrixPosition(r.matrixWorld),v==="near"&&g(m,6)&&g(u,6)&&(v=g(B,6)?"far":"mixed",o.setIndex(v==="far"?f:l),w=!0),a.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse).multiply(e.matrixWorld),A.setFromProjectionMatrix(a);let y=0,I=t.length;for(;y<I&&!A.intersectsBox(t[y].box);)y++;for(;I>y+1&&!A.intersectsBox(t[I-1].box);)I--;if(!y&&I===t.length)return;let C=(t[y]??n)[v];o.setDrawRange(C,(t[I]??n)[v]-C),p=!0},e.onAfterRender=()=>{w&&o.setIndex(h),w=!1,p&&o.setDrawRange(0,1/0),p=!1}}function OA(e){e.uniforms.uGardenBrush=Ao(),e.uniforms.uTimber=bo(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=xn+Vo+`varying vec4 vFloret;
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
    }`)}var{sin:Pe,cos:Rt,pow:qA,PI:Ur}=Math,Es={x:1.466,y:2.511,z:-8.026,pitch:.36};function KA([e,,t],n,o=null){let s=Nr({lod:!0}),c=[];[[-.19,2.44,1.52,.41,.23,-.56],[.78,2.17,1.22,.34,-.12,.44],[1.53,2.66,1.66,.43,.24,-.56],[2.44,2.04,1.27,.4,-.14,.55],[3.26,1.94,1.49,.34,.19,-.61],[4.13,2.55,1.63,.44,-.22,.48],[4.84,1.85,1.12,.29,.11,-.68],[5.43,2.21,1.3,.37,-.15,.5]].forEach(([d,h,f,i,l,m],u)=>{function x(g){let E=.135+h*g,b=l*(Pe(5*g)*g+.24*Pe(10*g));return xe(e+.156*(1-g)**5+E*Rt(d)-b*Pe(d),0,t+E*Pe(d)+b*Rt(d))}function p(g,E,b,r,v){s.grid(v?12:25,v?10:22,(y,I)=>{let C=2*y-1,Q=g(I),R=Pe(15*I+u*13)*Pe(Ur*I),T=Pe(12*y+.6*Pe(5*I+u)+u)*(1-C*C),M=C*b*(1.12-I*.8)*(1+.07*R);Q.x-=M*Pe(E),Q.z+=M*Rt(E);let S=qA(1-I,v?1.7:5.2),k=qA(Math.max(0,1-C*C),.92),_=r*(.8*S+.17*(1-I))+.04*R,L=k*(_+.098)*(1+.055*T)-.086-.19*I**3;Q.y=n(Q.x,Q.z)+L;let F=L<.084+.035*T+.041*R&&I>.29,D=.94+.084*T+.055*Pe(49*y+u+3*I)+.083*R,z=o?F?14014367:16775662:F?9602121:8807239;s.point(Q,z,D*(.72+.32*k+.043*C)),c.push(.02+.067*u+y*b*.59+.009*Pe(7*I+u),.05+.89*I-.017*T)})}p(x,d,i,f,!1);let w=x(.3+.047*Pe(17*u)),B=d+m;u%2===0&&p(g=>w.clone().add(xe(Rt(B)*1.29*g+l*Pe(7*g)*g,0,Pe(B)*1.29*g+.08*Pe(5*g))),B,.178,.287,!0)});let A=s.finish("Exposed tree roots");return o&&(A.geometry.setAttribute("uv",new ze(c,2)),A.material.map=o),A}var p2=[.12,.42,.68,.88,.99,1,.86,.4],g2=[.1,.42,.74,.93,.97,.78,.46,.02];function YA(e,t,n,o,s,c,a,A,d,h=!1){let f=h?p2:g2,i=f.length-1;e.grid(i,4,(l,m,u,x)=>{let p=2*l-1,w=Math.abs(p),B=h?0:.05*Pe(m*23+d)+.04*Pe(m*37+p*2),g=f[x]*(1+B*w),E=m*m*m,b=h?m+E*(.05*w-.075*(1-w)**2+.02*Pe(p*7+d)):m-.03*w*m,r=h?(.52*p*p*g+m*m)*.64+E*(.1*Pe(p*4+d)-.16*w*w)+.06*Pe(d*3)*p:(.3*w*g+m*m)*.64+.1*w*Pe(m*15+d+p*2)*g,v=n.clone().addScaledVector(o,b).addScaledVector(s,p*g).addScaledVector(c,r);t(e.point(v,E0(a,A,m),(h?.98+.05*p:1.04-.09*p-.05*w)*(.78+.3*m)),p,m,h?85:42,d)},[4,h?5:4])}var v2=new ft,x2=new ft,E0=(e,t,n)=>v2.set(e).lerp(x2.set(t),Math.min(1,n*1.55)),VA=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function y2(e,t,n,o,s,c,a,A,d,h){e.grid(VA.length-1,2,(f,i,l,m)=>{let[u,x]=VA[m],p=2*f-1,w=l===1?Math.max(0,u):u,B=.2*Pe(Ur*Math.max(0,u))-.17*u*u,g=n.clone().addScaledVector(s,a*w).addScaledVector(o,a*x*p).addScaledVector(c,a*(B-.24*x*Math.abs(p)));t(e.point(g,E0(A,d,.18+.62*x*Math.abs(p)+.3*Math.max(0,u)),(l===1?1.26:.88+.14*p)*(.86+.12*Rt(h*5))),p,Math.max(0,u),42,h)},[2,3])}function w2(e,t,n,o,s,c,a,A=5){let d=o.clone().normalize(),h=xe(0,1,0).cross(d).normalize(),f=d.clone().cross(h);for(let l=0;l<A;l++){let m=It*l/A+a,u=s*(A===5?.54:.31),x=h.clone().multiplyScalar(Rt(m)).addScaledVector(f,Pe(m)).multiplyScalar(s*(1+.13*Pe(l*13+a))),p=f.clone().multiplyScalar(Rt(m)*u).addScaledVector(h,-Pe(m)*u);YA(e,t,n,x,p,d.clone().multiplyScalar(s*(.39+.26*Rt(5*l+a))),...c,a+l*2.4,!0)}let i=(l,m,u)=>n.clone().addScaledVector(d,s*m).addScaledVector(h,s*u*Rt(l)).addScaledVector(f,s*u*Pe(l));e.grid(3,8,(l,m)=>{let u=l*It;t(e.point(i(u,.02+.17*Pe(Ur*.5*m),.19*Rt(Ur*.5*m)),E0(10115614,15905340,m),.78+.36*m+.1*Pe(u)),2*l-1,m,127,a)},[2,3]);for(let l=0;l<11;l++){let m=l*It/11+a,u=.17+.05*Pe(l*7),x=.27+.04*Rt(l*5+a),p=e.point(i(m,u-.03,x-.045),14257954,.9),w=e.point(i(m-.13,u+.02,x),16764764,1),B=e.point(i(m+.13,u+.02,x),15773754,1),g=e.point(i(m,u+.05,x+.045),16770442,1.1);e.face(p,w,B,g,!1)}}function jA(){let e=Nr({lod:!0}),t=[],n=(c,a,A,d,h)=>t.push(c,a,A,d,h),o=[14268539,16773589],s=[12546915,15314325];for(let[c,a,A,d,h]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let f=xe(c,1.137,-8.051+.034*Pe(d));for(let i=0;i<18;i++){let l=d+i*2.4,m=.095+.07*(.5+.5*Pe(i*4+d)),u=xe(m*Pe(l)+A*.5,a*(.48+.48*Rt(i*3.7))+.055,m*Rt(l)-.042),x=f.clone().addScaledVector(u,.31);e.tube(f,x,.0038,.0024,6844732,4,!1);let p=.029+.012*(.5+.5*Pe(i*2.3+d));YA(e,n,x,u,xe(p*Rt(l),.012*Pe(i),-p*Pe(l)),xe(.002,-.105,-.029),i%3?4807993:4875079,i%3?9281112:9218677,l)}for(let i of h){let l=f.clone().add(xe(A*.36+.055*Rt(i),.141,-.06+.033*Pe(i))),m=l.clone().add(xe(.073*Pe(i)+A,a+.053*Rt(4*i),-.084+.063*Rt(i)));e.tube(f,l,.004,.003,7963731,5,!1),e.tube(l,m,.003,.002,9543773,5,!1),mA(e,l,i,.017,.054,.083,5598023,10200425,.019);let u=d===3||d===5||d===7||d===15;w2(e,n,m,xe(.72*Pe(i),.61+.44*Pe(3*i),-.87),.037+.011*Rt(7*i),u?s:o,i,u?5:8)}}for(let[c,a,A,d]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let h=i=>xe(c+A*i+.024*Pe(i*6+c*4),1.205+.035*Pe(Ur*Math.min(1,i*5))-a*i,-8.185-.095*Math.min(1,i*5)-.012*Pe(i*7+c*9)),f=h(0);for(let i=1;i<=d;i++){let l=i/d,m=h(l),u=i*2.4+c*31,x=i%2?1:-1;e.tube(f,m,.0034-.0016*l,.0032-.0018*l,7039551,4,!1);let p=(.066-.026*l)*(1+.16*Pe(u)),w=x*(.62+.34*Pe(u*1.7))*(1-.45*(i===d)),B=xe(Rt(w),-Pe(w),.16*Pe(u*2.3)).normalize(),g=xe(.25*x*Rt(u),.34+.16*Pe(u*3),-1).normalize(),E=g.clone().cross(B).normalize();E.y>0&&E.negate();let b=m.clone().addScaledVector(B,x*(.026-.012*l)).add(xe(0,.006,-.012-.006*Pe(u)));y2(e,n,b,B,E,g,p,l>.8?6586943:i%2?2902581:4088640,l>.8?11846760:i%2?6061385:9415004,u),f=m}}return WA(e,t)}function JA(){let e=Nr({lod:!0}),t=5260085,n=8743241;function o(f,i,l,m,u,x,p,w=0){let B=[];for(let E of[-1,1])for(let b of[-1,1])for(let r of[-1,1]){let v=b*u*.5,y=r*x*.5;B.push(xe(f+E*m*.5,i+v*Rt(w)-y*Pe(w),l+y*Rt(w)+v*Pe(w)))}function g(E,b,r,v,y){let I=e.point(B[E],p,y),C=e.point(B[b],p,y);e.face(I,C,e.point(B[r],p,y),e.point(B[v],p,y))}g(0,2,4,6,1),g(1,5,3,7,.68),g(0,1,2,3,.61),g(4,6,5,7,.84),g(2,3,6,7,1.23),g(0,4,1,5,.45)}let s=[8685940,8292471,8555900,7898229,8884603];for(let f of[4.6655,-1.6345])for(let i of[-1,1]){let l=f+i*.857,m=2.815+.011*Pe(6*l);for(let u=0;u<5;u++){let x=u*13+l,p=l+(u-2)*.099,w=m+.009*Rt(x*4),B=1.277+.012*Pe(x*7);o(p,w+B*.5,-7.854,.097,B,.061,s[(u+(i===1?2:0))%5]);for(let g=0;g<7;g++){let E=p+.043*Pe(7*g+x),b=w+(g%2?1.276:0),r=(g%2?-1:1)*(.062+.057*Pe(3*g+x)),v=-7.8856,y=e.point(xe(E-.008,b,v),11442037),I=e.point(xe(E+.006,b,v),11836280);e.face(y,I,e.point(xe(E+.003,b+r,v),9011560))}}for(let u of[.19,1.071]){let x=m+u;o(l,x,-7.901,.5,.079,.039,7633766),o(l,x+.038,-7.926,.5,.009,.009,10921346),o(l-i*.117,x,-7.926,.31,.028,.011,t),e.tube(xe(l-i*.267,x-.038,-7.92),xe(l-i*.267,x+.038,-7.92),.014,.014,t,7);for(let p of[0,.19])e.blob(l-i*p,x,-7.935,.01,.01,.005,10059869,0,4)}}let c=Es.x;for(let f of[-1,1]){let i=c+.643*f;o(i,2.33,-7.837,.063,.394,.081,6902584),o(i,2.449,-8.046,.058,.062,.47,8020550,-Es.pitch),o(i,2.321,-8.036,.064,.063,.428,n,.56)}for(let f=0;f<10;f++){let i=c+(f-4.5)*.165,l=.011*Rt(f*1.35)-.016*Pe(f*Ur/9);o(i,Es.y+l*.4,Es.z,.163,.044,.598+.016*Pe(f*3),[8744275,9599835,9008734][f%3],-Es.pitch)}o(c,2.373,-8.289,1.683,.079,.054,7757896),o(c,2.417,-8.302,1.695,.019,.058,10127725);let a=2.377,A=-8.098,d={x:a,z:A,plate:e.mark().vertex};o(a,2.027,-7.824,.105,.239,.064,t),d.arm=e.mark().vertex,o(a,2.082,-7.962,.032,.034,.341,t),e.tube(xe(a,2.08,A),xe(a,1.961,A),.012,.012,t),d.hood=e.mark().vertex,e.tube(xe(a,1.89,A),xe(a,1.993,A),.167,.029,6969410,8),d.glass=e.mark().vertex,e.tube(xe(a,1.626,A),xe(a,1.895,A),.096,.126,14797206,8),d.cage=e.mark().vertex;for(let f=0;f<8;f++){let i=f*Ur/4;e.tube(xe(a+.096*Rt(i),1.627,A+.096*Pe(i)),xe(a+.126*Rt(i),1.89,A+.126*Pe(i)),.009,.009,t,5)}d.foot=e.mark().vertex,e.tube(xe(a,1.581,A),xe(a,1.645,A),.048,.119,t,8),d.end=e.mark().vertex;let h=e.finish("Weathered shutters, rain board and lantern");return h.material.userData.lantern=d,h}var Di=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],XA=[3.215,3.375],E2=.112;var wn=e=>e.toFixed(4),$A=({foot:e,lean:t})=>`vec2(${wn(e[0])}, ${wn(e[2])}) + vec2(${wn(t[0])}, ${wn(t[1])}) * (p.y - ${wn(e[1])})`,ZA=`
uniform sampler2D uTimber;
vec3 linePosts(vec3 c, vec3 calm, vec3 p, float near) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${$A(Di[1])} : ${$A(Di[0])}); float r = length(d), up = p.y - (second > .5 ? ${wn(Di[1].ground)} : ${wn(Di[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${wn(E2)} || p.y > 3.62) return c;

  vec2 t = vec2(-d.y, d.x) / max(dot(d, d), .0004) / 6.2831853, gx = vec2(dx.y, dot(t, dx.xz)), gy = vec2(dy.y, dot(t, dy.xz)), q = vec2(p.y + second * 3.7, turn);
  float round_ = turn + .5, inLash = step(${wn(XA[0])}, p.y) * step(p.y, ${wn(XA[1])}) * smoothstep(.081, .085, r);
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
`;var zi=1e-4,Un=48;function e1(e,t,n=[]){let o=new Int16Array(e*4);for(let a=0;a<e;a++)o[a*4+3]=1;let s=new Int8Array(e).fill(-1),c=new Uint32Array(e);return t.forEach(({ids:a},A)=>a.forEach((d,h)=>{s[d]=A,c[d]=h})),t.forEach(({ids:a,at:A},d)=>{let h=a.map(A),f=0,i=0;for(let[r,v]of h)f=Math.max(f,r),i=Math.max(i,v);let l=new Float32Array(Un).fill(-1),m=new Float32Array(Un).fill(9),u=new Float32Array(Un).fill(-9),x=(r,v)=>Math.min(Un-1,Math.max(0,Math.floor(r/v*Un))),p=(r,v)=>{let y=x(r,f),I=x(v,i);l[y]=Math.max(l[y],v),m[I]=Math.min(m[I],r),u[I]=Math.max(u[I],r)};for(let[r,v]of h)p(r,v);for(let r=0;r<n.length;r++){let v=n[r],y=n[r%3===2?r-2:r+1];if(v>y||s[v]!==d||s[y]!==d)continue;let[I,C]=h[c[v]],[Q,R]=h[c[y]],T=Math.ceil(2*Un*Math.max(Math.abs(Q-I)/f,Math.abs(R-C)/i));for(let M=1;M<T;M++)p(I+(Q-I)*M/T,C+(R-C)*M/T)}let w=r=>r.map((v,y)=>{let I=[r[y-1],v,r[y+1]].filter(C=>C!==void 0&&Math.abs(C-v)<.03);return I.reduce((C,Q)=>C+Q,0)/I.length}),B=w(l),g=w(m),E=w(u),b=(r,v,y)=>{let I=Math.min(Un-1,Math.max(0,v/y*Un-.5)),C=Math.floor(I),Q=Math.min(Un-1,C+1);return Math.abs(r[C]-r[Q])>.05?r[x(v,y)]:r[C]+(r[Q]-r[C])*(I-C)};h.forEach(([r,v],y)=>{let I=Math.max(0,Math.min(b(B,r,f)-v,r-b(g,v,i),b(E,v,i)-r)),C=a[y]*4;o[C]=r/zi,o[C+1]=v/zi,o[C+2]=I/zi,o[C+3]=d+2})}),o}var b2=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${ZA}
vec3 washed(vec3 c, vec3 calm, vec4 q) {
  float near = 1. - smoothstep(9., 18., 1. / gl_FragCoord.w); if (near <= 0.) return c; if (q.w < 1.5) return linePosts(c, calm, q.xyz, near);
  vec2 p = q.xy; float hem = q.z, own = floor(q.w + .5), px = max(length(fwidth(p)), .00005), shirt = own < 3.5 || own > 5.5 && own < 6.5 ? 1. : 0.;
  vec3 k = mix(c, calm, .72);
  if (own < 2.5) k.gb = min(k.gb, k.r * vec2(.74, .13)); else if (own > 5.5 && own < 6.5) k.gb = min(k.gb, k.r * vec2(.36, .32));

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
`;function t1(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,s)=>{t?.call(e,o,s),o.uniforms.uTimber=bo(),o.vertexShader=`attribute vec4 aCloth; attribute vec4 aDye; varying highp vec4 vCloth; varying vec4 vDye;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${zi}, aCloth.w); vDye = vec4(aDye.rgb * aDye.rgb, aDye.a);`),o.fragmentShader=`varying highp vec4 vCloth; varying vec4 vDye;
`+b2+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(mix(vDye.rgb, diffuseColor.rgb, vDye.a), mix(vDye.rgb, diffuse * texture2D(map, vMapUv, 2.).rgb, vDye.a), vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:Wr,cos:_a,PI:r1,min:Or,max:qr,abs:La,hypot:b0,asin:B2,floor:I2}=Math,B0=r1*2,Fa=(e,t,n)=>{let o=Or(1,qr(0,(n-e)/(t-e)));return o*o*(3-2*o)},eo={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},C2=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],_i=e=>{let t=Or(21.9999,qr(0,(e+2.75)/.25)),n=I2(t),o=t-n,s=h=>C2[Or(22,qr(0,h))],[c,a,A,d]=[s(n-1),s(n),s(n+1),s(n+2)];return a+.5*o*(A-c+o*(2*c-5*a+4*A-d+o*(3*(a-A)+d-c)))},mr=[[.6,.57,.49],[.68,.62,.52]],I0=[[-2.43,.05,.03,[.609,.4,.052],[.6,.375,.048]],[-2.076,-.07,-.02,[.599,.405,.07],[.56,.35,.04]],[-1.765,.04,.05,...mr],[-1.256,-.09,.02,...mr],[-.844,.06,-.04,...mr],[-.378,-.03,.03,...mr],[-.187,.08,.02,...mr],[.529,-.05,-.04,...mr],[.859,.03,.04,[.349,.101,.094],[.539,.169,.141]],[1.162,-.08,-.02,[.389,.111,.109],[.557,.182,.148]],[1.467,.07,.03,...mr],[2.023,.02,-.05,...mr],[2.212,-.06,.03,[.68,.6,.47],[.8,.71,.55]]],Wn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},S2=(e,t,n)=>{let o=e-eo.mid[0],s=n-eo.mid[1],c=o*eo.along[0]+s*eo.along[1];return[c,o*eo.across[0]+s*eo.across[1]-eo.off,t-_i(c)]},Li=(e,t,n)=>[eo.mid[0]+e*eo.along[0]+(t+eo.off)*eo.across[0],n+_i(e),eo.mid[1]+e*eo.along[1]+(t+eo.off)*eo.across[1]];function a1(e,t){let n=e.attributes.position,o=n.count,s=new Uint8Array(o),c=new Uint8Array(o*4).fill(255),a=[];for(let A=0;A<o;A++){let[d,h,f]=S2(n.getX(A),n.getY(A),n.getZ(A));if(La(d)>2.6||f<-.2||f>.075||La(h)>.11)continue;let i=I0[0];for(let g of I0)La(g[0]-d)<La(i[0]-d)&&(i=g);let l=La(d-i[0]),m=t(A),u=d>2.262||d<-2.475,x=(!m||u)&&b0(h,f)<(u?.024:.0175),p=!m&&l<.034&&f>.004;if(x||p){s[A]=1;let g=Or(1,.0028/qr(1e-4,b0(h,f))),E=l<(u?.3:.17)?i[0]+Math.sign(d-i[0])*Or(l,.016):d;n.setXYZ(A,...Li(E,h*g,f*g))}else{let g=(1-Fa(.013,.062,l))*(1-Fa(-.08,-.165,f));if(g>0){let E=qr(-Wn.nip,Or(Wn.nip,h*.16));n.setXYZ(A,...Li(d,h+(E-h)*g,f))}}!m&&l<(La(d)>2.45?.07:.3)&&a.push(A);let w=qr((1-Fa(.03,.046,l))*(1-Fa(-.078,-.112,f)),s[A]?1:1-Fa(.018,.03,b0(h,f)));if(w<=0||l>.3)continue;let B=i[h>0?3:4];for(let g=0;g<3;g++)c[A*4+g]=255*Math.sqrt(B[g]);c[A*4+3]=255*(1-w)}return e.setAttribute("aDye",new Ue(c,4,!0)),n.needsUpdate=!0,{strays:a,gone:s,thin:A=>{let d=A.array,h=[];for(let f=0;f<d.length;f+=3)s[d[f]]&&s[d[f+1]]&&s[d[f+2]]||h.push(d[f],d[f+1],d[f+2]);return new Ue(new d.constructor(h),1)}}}var o1=0,n1=1,M2=2,Q2=3;function R2(){let e=Ei(),t=Wn.r,n=a=>{let A=a?14:6;I0.forEach(([f,i,l],m)=>{e.id=m;let u=1+.05*Wr(m*5.1),x=_a(i),p=Wr(i),w=_a(l),B=Wr(l);e.shift=([b,r,v])=>{let y=b*x-v*p,I=b*p+v*x;return Li(f+y,r*w-I*B,r*B+I*w+_i(f)-_i(f+y))};let g=Wn.head*u,E=a?[[g,1e-4],[g-6e-4,.004],[g-.0024,.0073],[g-.0054,.0094],[g-.0086,.0098],[g-.0118,.0088],[g-.0142,.007],[g-.0162,.0064],[g-.0184,.0067],[g-.022,.008],[.019,t],[.015,t],[Wn.crotch,t]]:[[g,1e-4],[g-.004,.0088],[g-.01,.0096],[g-.016,.0064],[Wn.crotch,t]];e.net(E.length-1,A,(b,r,v,y)=>{let[I,C]=E[y],Q=b*B0;e.put([C*_a(Q),C*Wr(Q),I],b,I,o1)}),a&&e.net(3,A,(b,r,v,y)=>{let I=b*B0,C=t+[2e-4,.001,.001,2e-4][y];e.put([C*_a(I),C*Wr(I),[.0108,.011,.0182,.0184][y]],b,y/3,M2)});for(let b of[-1,1]){let r=a?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],v=(y,I)=>{let C=Wn.crotch+(Wn.foot*u-Wn.crotch)*y,Q=t*(1-.1*y)*(y>.9?Math.sqrt(qr(.1,1-((y-.9)/.108)**2)):1),R=.004+.003*Fa(.55,1,y),T=B2(Or(.94,.003/Q)),M=T+(r1-2*T)*I;return[Q*_a(M),b*(R+Q*Wr(M)-.003),C]};e.net(r.length-1,a?10:4,(y,I,C,Q)=>e.put(v(r[Q],y),.5+b*(.05+.4*y),v(r[Q],y)[2],o1)),e.net(r.length-1,1,(y,I,C,Q)=>e.put(v(r[Q],y),y,v(r[Q],y)[2],n1)),a&&e.net(1,10,(y,I)=>{let C=v(1,y),Q=v(1,.5);e.put(I?[0,(C[1]+Q[1])/2,C[2]-8e-4]:C,y,I,n1)})}}),e.shift=f=>f,e.id=20;let d=a?150:40,h=a?9:4;e.net(d,h,(f,i)=>{let l=eo.end*(2*i-1),m=f*B0;e.put(Li(l,eo.r*_a(m),eo.r*Wr(m)),f,l,Q2)})};n(!0);let o=e.index.length;n(!1);let s=e.mesh("","",null,"","").geometry,c=s.index.array;return{geometry:s,near:new Ue(c.slice(0,o),1),far:new Ue(c.slice(o),1)}}var k2=`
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
`;function s1(e){let{geometry:t,near:n,far:o}=R2(),s=new it({side:lt,fog:!0});t.setIndex(n),t.computeBoundingSphere(),s.name="line-pegs",e(s);let c=s.onBeforeCompile,a=s.customProgramCacheKey.bind(s);s.onBeforeCompile=(d,h)=>{c.call(s,d,h),d.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),d.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+k2+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},s.customProgramCacheKey=()=>a()+"|line-pegs";let A=new Ie(t,s);return A.name="The line and its pegs",A.castShadow=!0,A.receiveShadow=!1,A.userData.keepPainted=!0,A.userData.lod={near:n,far:o,on:"near"},A}var Fi=.5,pr=8;function T2(e,t,n){let[o,s,c]=t,a=Array.from({length:Math.ceil((n-s)/Fi)},()=>[]);for(let i=0;i<e.count;i++){let l=e.getY(i);if(l<=s||l>=n)continue;let m=e.getX(i),u=e.getZ(i);Math.hypot(m-o,u-c)<4&&a[Math.floor((l-s)/Fi)]?.push(m,u)}let A=[],d=o,h=c,f=1;return a.forEach((i,l)=>{for(let m=0;m<4;m++){let u=[];for(let w=0;w<i.length;w+=2)Math.hypot(i[w]-d,i[w+1]-h)<f*1.45+.08&&u.push(i[w],i[w+1]);if(u.length<16)return;let x=w=>{let B=u.filter((g,E)=>E%2===w).sort((g,E)=>g-E);return(B[Math.floor(B.length*.03)]+B[Math.floor(B.length*.97)])/2};d=x(0),h=x(1);let p=[];for(let w=0;w<u.length;w+=2)p.push(Math.hypot(u[w]-d,u[w+1]-h));f=p.sort((w,B)=>w-B)[p.length>>1]}A.push([d,s+(l+.5)*Fi,h,f])}),A}function i1(e,t,n){let o=T2(e,t,n);if(o.length<4)return null;let[s,c]=[o[0],o[o.length-1]];o.unshift([s[0],s[1]-1,s[2],s[3]*1.15]),o.push([c[0],c[1]+Fi,c[2],c[3]*.8]);let a=[],A=[];return o.forEach(([d,h,f,i],l)=>{for(let m=0;m<pr;m++){let u=m/pr*Math.PI*2;if(a.push(d+i*Math.cos(u),h,f+i*Math.sin(u)),!l)continue;let x=(l-1)*pr+m,p=(l-1)*pr+(m+1)%pr;A.push(x,x+pr,p,p,x+pr,p+pr)}}),l1("Trunk shade",a,A)}function c1({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],s=new Set;for(let{patch:h,binding:f}of e){let{nx:i,ny:l}=h,m=n.length/3,u=new Set;for(let{id:x,keys:p,blend:w}of f)s.add(x),w>.3&&u.add(p[0]);n.push(...h.rest);for(let x=0;x<l-1;x++)for(let p=0;p<i-1;p++){let w=x*i+p;u.has(w)&&o.push(m+w,m+w+i,m+w+1,m+w+1,m+w+i,m+w+i+1)}}let c=t.length/3,a=[[],[]],A=1/0,d=-1/0;for(let h=0;h<c;h++)A=Math.min(A,t[h*3]),d=Math.max(d,t[h*3]);for(let h=0;h<c;h++){let f=t[h*3];!s.has(h)&&(f-A<.16||d-f<.16)&&a[f-A<.16?0:1].push(h)}for(let h of a){if(h.length<8)continue;let f=B=>{let g=h.map(E=>t[E*3+B]).sort((E,b)=>E-b);return[g[Math.floor(g.length*.05)],g[Math.floor(g.length*.95)],g[0],g[g.length-1]]},[i,l]=f(0),[,,m,u]=f(1),[x,p]=f(2),w=n.length/3;for(let B of[m,u])n.push(i,B,x,l,B,x,l,B,p,i,B,p);for(let B=0;B<4;B++){let g=(B+1)%4;o.push(w+B,w+B+4,w+g,w+g,w+B+4,w+g+4)}o.push(w+4,w+7,w+5,w+5,w+7,w+6)}return l1("Laundry shade",n,o)}function l1(e,t,n){let o=new at;o.setAttribute("position",new ze(t,3)),o.setIndex(n);let s=new Ie(o,new it({colorWrite:!1,depthWrite:!1,side:lt}));return s.name=e,s.castShadow=!0,s.userData.shadowStatic=!0,s}function f1(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var A1=`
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
`;var zo={};zo.supported=!0;zo.ready=Promise.resolve();function Do(e){if(!e)throw new Error("Assertion failed")}function Hi(e){return(e&1)!==0?~(e>>>1):e>>>1}zo.decodeVertexBuffer=(e,t,n,o,s)=>{Do(o[0]===160||o[0]===161);let c=o[0]&15,a=Math.min(8192/n&-16,256),A=new Uint8Array(a*n),d=c===0?n:n+n/4,h=o.length-d,f=o.slice(h,h+n),i=c===0?null:o.slice(h+n,h+d),l=1,m=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let x=0;x<t;x+=a){let p=Math.min(t-x,a),w=(p+15&-16)>>>4,B=(w+3&-4)>>>2,g=l;l+=c===0?0:n/4,A.fill(0);for(let E=0;E<n;E++){let b=E*p,r=c===0?0:o[g+(E>>>2)]>>>((E&3)<<1)&3;if(r===2)continue;if(r===3){A.set(o.subarray(l,l+p),b),l+=p;continue}let v=l;l+=B;for(let y=0;y<w;y++){let I=o[v+(y>>>2)]>>>((y&3)<<1)&3,C=m[c===0?0:r+1][I],Q=b+(y<<4);if(C!==0)if(C===1){let R=l;l+=2;for(let T=0;T<16;T++){let M=T&7,S=o[R+(T>>>3)]>>>M&1;S===1&&(S=o[l++]),A[Q+T]=S}}else if(C===2){let R=l;l+=4;for(let T=0;T<16;T++){let M=6-((T&3)<<1),S=o[R+(T>>>2)]>>>M&3;S===3&&(S=o[l++]),A[Q+T]=S}}else if(C===4){let R=l;l+=8;for(let T=0;T<16;T++){let M=4-((T&1)<<2),S=o[R+(T>>>1)]>>>M&15;S===15&&(S=o[l++]),A[Q+T]=S}}else A.set(o.subarray(l,l+16),Q),l+=16}}for(let E=0;E<p;E++){let b=x+E;for(let r=0;r<n;r+=4){let v=c===0?0:i[r>>>2]&3;if(Do(v!==3),v===0)for(let y=r;y<r+4;y++){let I=Hi(A[y*p+E]),C=f[y]+I&255,Q=b*n+y;e[Q]=f[y]=C}else if(v===1)for(let y=r;y<r+4;y+=2){let I=Hi(A[y*p+E]+(A[(y+1)*p+E]<<8)),C=f[y]+(f[y+1]<<8);C=C+I&65535;let Q=b*n+y;e[Q]=f[y]=C&255,e[Q+1]=f[y+1]=C>>>8}else if(v===2){let y=r,I=A[y*p+E]+(A[(y+1)*p+E]<<8)+(A[(y+2)*p+E]<<16)+(A[(y+3)*p+E]<<24),C=f[y]+(f[y+1]<<8)+(f[y+2]<<16)+(f[y+3]<<24),Q=i[r>>>2]>>>4;C=C^(I>>>Q|I<<32-Q);let R=b*n+y;e[R]=f[y]=C&255,e[R+1]=f[y+1]=C>>>8&255,e[R+2]=f[y+2]=C>>>16&255,e[R+3]=f[y+3]=C>>>24}}}}let u=Math.max(d,c===0?32:24);if(Do(l==o.length-u),s==="OCTAHEDRAL"){Do(n===4||n===8);let x=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer),p=n===4?127:32767;for(let w=0;w<4*t;w+=4){let B=x[w+0],g=x[w+1],E=x[w+2];B/=E,g/=E;let b=1-Math.abs(B)-Math.abs(g),r=Math.max(-b,0);B-=B>=0?r:-r,g-=g>=0?r:-r;let v=p/Math.hypot(B,g,b);x[w+0]=Math.round(B*v),x[w+1]=Math.round(g*v),x[w+2]=Math.round(b*v)}}else if(s==="QUATERNION"){Do(n===8);let x=new Int16Array(e.buffer);for(let p=0;p<4*t;p+=4){let w=x[p+3],B=w&3,g=Math.SQRT1_2/(w|3),E=x[p+0]*g,b=x[p+1]*g,r=x[p+2]*g,v=Math.sqrt(Math.max(0,1-E**2-b**2-r**2));x[p+(B+1)%4]=Math.round(E*32767),x[p+(B+2)%4]=Math.round(b*32767),x[p+(B+3)%4]=Math.round(r*32767),x[p+(B+0)%4]=Math.round(v*32767)}}else if(s==="EXPONENTIAL"){Do((n&3)===0);let x=new Int32Array(e.buffer),p=new Float32Array(e.buffer);for(let w=0;w<n*t/4;w++){let B=x[w],g=B>>24,E=B<<8>>8;p[w]=2**g*E}}else if(s==="COLOR"){Do(n===4||n===8);let x=(1<<n*2)-1,p=n===4?new Uint8Array(e.buffer):new Uint16Array(e.buffer,0,t*4),w=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer,0,t*4);for(let B=0;B<t*4;B+=4){let g=p[B+0],E=w[B+1],b=w[B+2],r=p[B+3],y=(1<<31-Math.clz32(r)+1)-1,I=g+E-b,C=g+b,Q=g-E-b,R=r&y>>1;R=R<<1|R&1;let T=x/y;p[B+0]=Math.round(I*T),p[B+1]=Math.round(C*T),p[B+2]=Math.round(Q*T),p[B+3]=Math.round(R*T)}}};function Ot(e,t){for(let n=e.length-1;n>0;n--)e[n]=e[n-1];e[0]=t}zo.decodeIndexBuffer=(e,t,n,o)=>{Do(o[0]===225),Do(t%3===0),Do(n===2||n===4);let s;n===2?s=new Uint16Array(e.buffer):s=new Uint32Array(e.buffer);let c=t/3,a=1,A=a+c,d=o.length-16;function h(){let p=0;for(let w=0;;w+=7){let B=o[A++];if(p|=(B&127)<<w,B<128)return p}}let f=0,i=0,l=new Uint32Array(32),m=new Uint32Array(16);function u(p){return i+=Hi(p)}let x=0;for(let p=0;p<c;p++){let w=o[a++],B=w>>>4,g=w&15;if(B<15){let E=l[(B<<1)+0],b=l[(B<<1)+1],r=-1;if(g===0)r=f++,Ot(m,r);else if(g<13)r=m[g];else if(g===13)r=--i,Ot(m,r);else if(g===14)r=++i,Ot(m,r);else if(g===15){let v=h();r=u(v),Ot(m,r)}Ot(l,b),Ot(l,r),Ot(l,r),Ot(l,E),s[x++]=E,s[x++]=b,s[x++]=r}else{let E=-1,b=-1,r=-1;if(g<14){let v=o[d+g],y=v>>>4,I=v&15;E=f++,y===0?b=f++:b=m[y-1],I===0?r=f++:r=m[I-1],Ot(m,E),y===0&&Ot(m,b),I===0&&Ot(m,r)}else{let v=o[A++];v===0&&(f=0);let y=v>>>4,I=v&15;g===14?E=f++:E=u(h()),y===0?b=f++:y===15?b=u(h()):b=m[y-1],I===0?r=f++:I===15?r=u(h()):r=m[I-1],Ot(m,E),(y===0||y===15)&&Ot(m,b),(I===0||I===15)&&Ot(m,r)}Ot(l,E),Ot(l,b),Ot(l,b),Ot(l,r),Ot(l,r),Ot(l,E),s[x++]=E,s[x++]=b,s[x++]=r}}};zo.decodeIndexSequence=(e,t,n,o)=>{Do(o[0]===209),Do(n===2||n===4);let s;n===2?s=new Uint16Array(e.buffer):s=new Uint32Array(e.buffer);let c=1;function a(){let d=0;for(let h=0;;h+=7){let f=o[c++];if(d|=(f&127)<<h,f<128)return d}}let A=new Uint32Array(2);for(let d=0;d<t;d++){let h=a(),f=h&1,i=Hi(h>>>1);s[d]=A[f]+=i}};zo.decodeGltfBuffer=(e,t,n,o,s,c)=>{let a={ATTRIBUTES:zo.decodeVertexBuffer,TRIANGLES:zo.decodeIndexBuffer,INDICES:zo.decodeIndexSequence};Do(a[s]!==void 0),a[s](e,t,n,o,c)};zo.decodeGltfBufferAsync=(e,t,n,o,s)=>{let c=new Uint8Array(e*t);return zo.decodeGltfBuffer(c,e,t,n,o,s),Promise.resolve(c)};function u1(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!D2(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function D2(e,t){return t.every((n,o)=>{let s=t[(o+1)%t.length];return(s[0]-n[0])*(e[1]-n[1])-(s[1]-n[1])*(e[0]-n[0])>=-1e-7})}var d1=`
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
`;var Ni=`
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
`;var bs={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var _2=1.5,h1=[378,137],m1=[.85,.15],L2=2.35,F2=[31,47,71],Pi=e=>e.toFixed(5),H2="float skyRate(float v){ float r = "+Pi(bs.rateStops[0][1])+`;
`+bs.rateStops.slice(1).map(([e,t],n)=>{let[o]=bs.rateStops[n];return` r = mix(r, ${Pi(t)}, clamp((v - ${Pi(o)}) / ${Pi(e-o)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,C0=`uniform float uSkyShift, uSkyNear;
`+H2+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,S0=`vec3 skyJoin(vec3 c, vec2 p){
  float u = fract(p.x), v = p.y;
  float left = (1. - smoothstep(.394, .420, u)) * smoothstep(.29, .40, u) * smoothstep(.36, .42, v) * mix(.6, 1., smoothstep(.48, .57, v)) * (1. - smoothstep(.61, .72, v));
  float right = smoothstep(.630, .654, u) * (1. - smoothstep(.65, .76, u)) * smoothstep(.30, .525, v) * clamp((.655 - v) / .11, 0., 1.);
  float air = smoothstep(.05, .25, c.b - c.r);
  return c * (1. - air * (left * vec3(.10, .19, .21) + right * vec3(.48, .33, .25)));
}
`,Gi=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],p1=e=>`vec3(${[e>>16,e>>8&255,e&255].map(t=>t.toFixed(1)).join(",")})`,N2=`uniform sampler2D uAirTile; uniform float uAirDrift; uniform vec3 uVisibleSun; varying vec3 vDomeDirection;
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
`,P2=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${p1(Gi[0][1])};
  ${Gi.slice(1).map(([e,t],n)=>`c = mix(c, ${p1(t)}, clamp((t - ${Gi[n][0].toFixed(2)}) / ${(e-Gi[n][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`;function g1({scene:e,build:t,phone:n=!1,halve:o,visibleSun:s,visibleSunOn:c,billow:a=!0,still:A=!1}){let d=new Ie(new dr(2900,48,32),new it({side:i0,fog:!1,depthWrite:!1}));d.material.defines={USE_UV:""};let h={value:0};d.material.onBeforeCompile=M=>{M.uniforms.uAirTile=yn.air,M.uniforms.uAirDrift=h,M.uniforms.uVisibleSun=s,M.vertexShader=`varying vec3 vDomeDirection;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),M.fragmentShader=N2+P2+M.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);`)},d.material.customProgramCacheKey=()=>"sky-dome",d.renderOrder=2,e.add(d);let f=new Nn().load((n?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+t,M=>{o&&!n&&o(M)});n&&(f.userData.halved=!0),f.colorSpace=mo,f.wrapS=ys;let i={value:0},l={value:0},m={value:new Y},u=null;a&&(u=new Nn().load("./sky_billow.png?v="+t),u.wrapS=ys,u.wrapT=Ln,u.minFilter=Ut,u.generateMipmaps=!1);let x=2500,p=Math.tan(28.74*Math.PI/180),w=Math.tan(-12.196*Math.PI/180),B=x*.747*(p-w),g=new it({map:f,side:i0,fog:!1,depthWrite:!1,transparent:!0});g.onBeforeCompile=M=>{M.uniforms.uVisibleSun=s,M.uniforms.uVisibleSunOn=c,M.uniforms.uSkyShift=i,M.uniforms.uSkyNear=l,u&&(M.uniforms.uSkyBillow=m,M.uniforms.uSkyBillowMap={value:u}),M.vertexShader=`varying vec3 vSkyDirection;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),M.fragmentShader=Ni+`varying vec3 vSkyDirection;
`+C0+S0+(u?`#define SKY_BILLOW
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
       diffuseColor.a *= smoothstep(0.02, 0.16, vMapUv.y);   // bottom seam too`)};let E=new Ie(new Wt(x,x,B,96,1,!0),g);E.position.y=x*.747*w+B/2,E.renderOrder=-2,E.onBeforeRender=(M,S,k)=>{let _=k.matrixWorld.elements;l.value=1-Qt.smoothstep(Math.hypot(_[12]-14,_[14]),45,100)},e.add(E);let b=d.geometry.index.array,r=d.geometry.parameters.widthSegments*6,v=13.5*r,y=b.slice(v,v+2*r);b.copyWithin(v,v+2*r),b.set(y.subarray(r),b.length-2*r),b.set(y.subarray(0,r),b.length-r),d.material.onBeforeRender=(M,S,k,_)=>{let L=k.matrixWorld.elements,F=0;if(f.version&&E.visible&&g.visible&&g.opacity===1&&E.layers.test(k.layers)&&k.isPerspectiveCamera&&k.near<5&&L[12]**2+L[14]**2<1e6&&L[13]>-100&&L[13]<500){let D=k.projectionMatrix.elements;F=L[13]<0||D[2]||D[6]?1:2}_.setDrawRange(0,_.index.count-r*F)};let I=0,C=Math.PI*2,Q=L2*bs.billowPeak/Math.sqrt(1.5);function R(M){I=M;let S=m1[0]*Math.sin(C*I/h1[0])+m1[1]*Math.sin(C*I/h1[1]);i.value=_2/360*S,h.value=I/9e3,m.value.set(...F2.map(k=>Q*Math.sin(C*I/k)))}function T(M){A||R(I+M)}return{panoTex:f,billowTex:u,dome:d,band:E,shift:i,near:l,update:T,setTime:R,get t(){return I}}}var On=.02,Ha=9.8,v1=new Y(.84,.24,.485).normalize(),G2=`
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
  }`,U2=`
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
  }`,x1=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,W2=`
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
  }`,O2=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying float vV;
  ${x1}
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
  }`,q2=`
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
  }`,V2=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,K2=`
  uniform float uAge, uOpacity; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,Y2=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,j2=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${x1}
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
  }`;function y1({scene:e,camera:t,rand:n=Math.random}){let o=(te,$)=>te+($-te)*n(),s=0,c=[0,1,2].map(()=>{let te={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uMap:{value:null},uSun:{value:v1},uSea:{value:On},uWet:{value:1}},$=new Ie(new at,new Ft({uniforms:te,vertexShader:G2,fragmentShader:U2,side:lt,fog:!1}));return $.visible=!1,$.frustumCulled=!1,e.add($),{mesh:$,u:te,leap:null}}),a=c[0].mesh,A=!1;function d(te){te.material.map&&(te.material.map.colorSpace=mo);for(let $ of c)$.mesh.geometry=te.geometry,$.u.uMap.value=te.material.map;A=!0}let h=new Wt(1,1,1,48,8,!0),f=Array.from({length:6},()=>{let te={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:v1},uC:{value:new Y}},$=new Ie(h,new Ft({uniforms:te,vertexShader:W2,fragmentShader:O2,transparent:!0,depthWrite:!1,side:lt,fog:!1}));return $.visible=!1,$.frustumCulled=!1,e.add($),{mesh:$,u:te,t0:-1e9,life:1}}),i=new yi(.5,40).rotateX(-Math.PI/2),l=Array.from({length:6},()=>{let te={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new Y}},$=new Ie(i,new Ft({uniforms:te,vertexShader:Y2,fragmentShader:j2,transparent:!0,depthWrite:!1,fog:!1}));return $.visible=!1,$.frustumCulled=!1,$.renderOrder=-1,e.add($),{mesh:$,u:te,t0:-1e9,life:1,r:.5}}),m=new To(1,1),u=Array.from({length:8},()=>{let te={uAge:{value:0},uOpacity:{value:.2}},$=new Ie(m,new Ft({uniforms:te,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:K2,transparent:!0,depthWrite:!1,fog:!1}));return $.visible=!1,$.frustumCulled=!1,e.add($),{mesh:$,u:te,t0:-1e9,life:1.3,p:new Y,size:.4}}),x=160,p=new at,w=new Float32Array(x*12),B=[];for(let te=0;te<x;te++){w.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],te*12);let $=te*4;B.push($,$+1,$+2,$,$+2,$+3)}p.setAttribute("position",new Ue(w,3)),p.setIndex(B),p.userData.dynamic=!0;let g=new Ue(new Float32Array(x*12),3),E=new Ue(new Float32Array(x*12),3),b=new Ue(new Float32Array(x*4).fill(-1e9),1),r=new Ue(new Float32Array(x*4),1);p.setAttribute("aP0",g),p.setAttribute("aV0",E),p.setAttribute("aT0",b),p.setAttribute("aSize",r);let v={uT:{value:0},uPx:{value:.001},uSea:{value:On}},y=new Ie(p,new Ft({uniforms:v,vertexShader:q2,fragmentShader:V2,transparent:!0,depthWrite:!1,side:lt,fog:!1}));y.frustumCulled=!1,y.visible=!1,e.add(y);let I=0,C=-1;function Q(te,$,Z,pe=s){let ue=I;I=(I+1)%x;for(let le=ue*4;le<ue*4+4;le++)g.setXYZ(le,te.x,te.y,te.z),E.setXYZ(le,$.x,$.y,$.z),b.setX(le,pe),r.setX(le,Z);g.needsUpdate=E.needsUpdate=b.needsUpdate=r.needsUpdate=!0,C=Math.max(C,pe+1.7)}let R=null,T=0,M=[-1e9,-1e9,-1e9,-1e9];function S(te){R=te}let k=te=>te.reduce(($,Z)=>s-Z.t0>Z.life?Z:s-$.t0>s-Z.t0?$:Z,te[0]),_=new Y,L=new Y;function F(te,$,Z,pe,ue=0){let le=Z?1+.6*ue:.45,me=Z?.8:.4,he=k(f);he.t0=s,he.life=me,he.mesh.position.set(te,On-.01,$),he.mesh.visible=!0,he.u.uR0.value=Z?.08:.04,he.u.uR1.value=Z?.15*le:.08,he.u.uH.value=Z?o(.4,.52)*le:o(.22,.3),he.u.uSeed.value=n(),he.u.uC.value.set(te,On,$);let Te=k(l);Te.t0=s,Te.life=Z?3.2:2,Te.r=Z?.55*le:.3,Te.mesh.position.set(te,On+.004,$),Te.mesh.visible=!0,Te.u.uSeed.value=n(),Te.u.uC.value.set(te,On,$);let Fe=Math.round(Z?o(22,34)*Math.min(le,1.4):o(8,12)),ke=he.u.uR1.value;for(let se=0;se<Fe;se++){let ge=o(0,Math.PI*2),ne=o(55,80)*Math.PI/180,ae=Z?o(1.5,3):o(1.1,2.2);_.set(te+Math.cos(ge)*ke*.8,On+o(.02,.12),$+Math.sin(ge)*ke*.8),L.set(Math.cos(ge)*Math.cos(ne)*ae+pe.x*.15,Math.sin(ne)*ae,Math.sin(ge)*Math.cos(ne)*ae+pe.z*.15),Q(_,L,o(.015,.03),s+(Z?.06:0)+o(0,.05))}if(Z)for(let se=0;se<3;se++){let ge=k(u);ge.t0=s+.05*se,ge.life=o(1,1.5),ge.size=o(.35,.6)*le,ge.p.set(te+o(-.15,.15),On+o(.1,.25),$+o(-.15,.15)),ge.u.uOpacity.value=o(.05,.1)}if(R){let se=T;T=(T+1)%4,R[se].set(te,$,0,Z?1:.6),M[se]=s}}let D=new $t,z=new $t,N=new nt,P=new Y(0,1,0),H=new Y(0,0,1),G=new Y,U=new Y,W=new Y;function V(te,$,Z=o(0,Math.PI*2)){let pe=A&&c.find(Ce=>!Ce.leap);if(!pe)return!1;let ue=o(.5,.66),le=o(.4,.75),me=.55*ue,he=le+me,Te=Math.sqrt(2*he/Ha),Fe=2*Te,ke=Ha*Te,se=o(1.7,2.6),ge=se/Fe,ne=(ke-Math.sqrt(ke*ke-2*Ha*me))/Ha,ae=n()<.55?o(.6,1):o(0,.3);return pe.leap={t0:s,L:ue,dur:Fe,vy:ke,vh:ge,dir:new Y(Math.cos(Z),0,Math.sin(Z)),x0:te,z0:$,depth:me,tOut:ne,tIn:Fe-ne,roll:(n()<.5?-1:1)*(.15+.75*ae),slap:ae,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},pe.mesh.scale.setScalar(ue),pe.mesh.visible=!0,!0}let j=[];function O(te){if(!A)return!1;let $=s,Z=o(0,Math.PI*2),pe=null;for(let ue of te){let le=ue===pe;pe=ue,le||(Z=o(0,Math.PI*2)),j.push({at:$,x:ue.x+(le?o(-1.6,1.6):0),z:ue.z+(le?o(-1.6,1.6):0),a:Z+o(-.5,.5)}),$+=le?o(.25,1.1):o(.4,2.2)}return!0}function X(te,$,Z){return Z.set(te.x0+te.dir.x*te.vh*$,On-te.depth+te.vy*$-.5*Ha*$*$,te.z0+te.dir.z*te.vh*$)}function re(te,$){let Z=te.leap,pe=s-Z.t0,ue=te.u;if(pe>Z.dur+.25){te.leap=null,te.mesh.visible=!1;return}X(Z,pe,te.mesh.position);let le=Math.max(0,pe-.05);U.set(Z.dir.x*Z.vh,Z.vy-Ha*le,Z.dir.z*Z.vh),N.lookAt(U,G,P),D.setFromRotationMatrix(N);let me=Math.min(1,Math.max(0,(pe-Z.tOut)/Math.max(Z.tIn-Z.tOut,.01)));D.multiply(z.setFromAxisAngle(H,Z.roll*(me*me*(3-2*me)))),te.mesh.quaternion.copy(D);let he=pe-Z.tOut,Te=pe<Z.tOut?1:Math.exp(-Math.max(0,he)/.12);Z.phase+=$*(pe<Z.tOut?8:5)*6.2832,ue.uPhase.value=Z.phase,ue.uAmp.value=.1*Te+.012,ue.uFlex.value=Z.kick*.5*(.15*ee(.55,.95,me)-.1*Math.exp(-Math.max(0,he)/.1)*(pe>Z.tOut?1:0)),he>0&&he<.22&&n()<Math.min(1,$*50)&&(te.mesh.localToWorld(W.set(0,0,-.42)),Q(W,U.clone().multiplyScalar(.5).add(L.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),Z.crossed===0&&pe>=Z.tOut&&(Z.crossed=1,X(Z,Z.tOut,_),F(_.x,_.z,!1,U)),Z.crossed===1&&pe>=Z.tIn&&(Z.crossed=2,X(Z,Z.tIn,_),F(_.x,_.z,!0,U,Z.slap))}function ee(te,$,Z){let pe=Math.min(1,Math.max(0,(Z-te)/($-te)));return pe*pe*(3-2*pe)}function ce(te){s+=te;for(let $=j.length-1;$>=0;$--)if(s>=j[$].at){let Z=j.splice($,1)[0];V(Z.x,Z.z,Z.a)}for(let $ of c)$.leap&&re($,te);for(let $ of f){let Z=(s-$.t0)/$.life;$.mesh.visible=Z>=0&&Z<=1,$.mesh.visible&&($.u.uAge.value=Z)}for(let $ of l){let Z=(s-$.t0)/$.life;$.mesh.visible=Z>=0&&Z<=1,$.mesh.visible&&($.u.uAge.value=Z,$.mesh.scale.setScalar(2*$.r*(.45+.55*(1-Math.pow(1-Math.min(1,Z*3),2)))))}for(let $ of u){let Z=(s-$.t0)/$.life;$.mesh.visible=Z>=0&&Z<=1,$.mesh.visible&&($.u.uAge.value=Z,$.mesh.position.copy($.p).y+=.12*Z*$.life,$.mesh.quaternion.copy(t.quaternion),$.mesh.scale.setScalar($.size*(.7+.6*Z)))}if(y.visible=s<C,v.uT.value=s,y.visible&&(v.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),R)for(let $=0;$<4;$++){let Z=s-M[$];Z>4.5?R[$].w=0:R[$].z=Z}}return{fish:a,fishes:c.map(te=>te.mesh),setModel:d,setRipples:S,start:V,school:O,update:ce,splash:F,parts:{crowns:f,foams:l,mists:u,drops:y},get active(){return j.length>0||c.some(te=>te.leap)},get ready(){return A}}}var{sin:Na,cos:Bs,PI:Pa,min:Vr,max:Kr,hypot:J2,abs:b1}=Math,M0=2*Pa,X2=(e,t,n)=>e+(t-e)*n;var Bo=6,Ga=7,w1=[.9,1.02,1.08,1.04,.92,.66],$2=.088,E1={full:[0,3,1,4,0,2,5,Bo,Bo,Bo,Bo,Bo,Ga,Ga],light:[0,3,1,4,2,Bo,Bo,Bo,Ga,Ga]},Z2=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],eg=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],tg=(e,t)=>{let n=e.length-1,o=Vr(n-1e-6,Kr(0,t*n)),s=Math.floor(o),c=o-s,a=A=>e[Kr(0,Vr(n,A))];return[0,1].map(A=>{let d=a(s-1)[A],h=a(s)[A],f=a(s+1)[A],i=a(s+2)[A];return .5*(2*h+(f-d)*c+(2*d-5*h+4*f-i)*c*c+(3*h-d-3*f+i)*c*c*c)})};function og(e,t,n){let o=tg(t?eg:Z2,n),s=(A,d)=>Kr(0,1-b1(n-A)/d),c=Kr(0,Vr(1,(o[0]-.35)/.3)),a=1;return e===1&&(a+=t?.13*s(.5,.09):.1*s(.34,.07)-.05*s(.46,.12)),e>=2&&e<=4&&(a+=c*(t?.022*Bs(n*M0*11)+(e===2?0:.1*s(.5,.06)):.016*Bs(n*M0*14)+.055*s(.41,.05)-.045*s(.56,.1))),e===5&&(a-=t?.05:.03*s(.4,.2)),[o[0]*a,o[1]*a]}function ng(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(a,A,d,h,f)=>(a.pos.push(...A),a.nor.push(...d),a.part.push(...h),a.ink.push(...f),a.pos.length/3-1);e.forEach((a,A)=>{let d=A*7%10/10,h=(i,l)=>i.forEach(([m,u,x,p,w],B)=>{let g=i[Kr(0,B-1)],E=i[Vr(i.length-1,B+1)],b=-(E[1]-g[1])/(b1(E[0]-g[0])+1e-6);for(let r=0;r<l;r++){let v=r/l*M0,y=J2(1,b),I=o(t,[u*Bs(v),p+x*Na(v),m],[Bs(v)/y,Na(v)/y,b/y],[A,0,d,a],w);if(B){let C=I-l,Q=I-r+(r+1)%l;t.index.push(C,Q-l,I,Q-l,Q,I)}}}),f=(i,l,m)=>i.forEach((u,x)=>{let p=o(t,[u[0]-l,u[1],u[2]],[0,1,0],[A,0,d,a],m);o(t,[u[0]+l,u[1]+l,u[2]],[0,1,0],[A,0,d,a],m),x&&t.index.push(p-2,p-1,p,p-1,p+1,p)});if(a<6){let i=$2*w1[a],l=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][a],m=l.map(x=>x*.42),u=w1[a];h([[-.03,3e-4,3e-4,0,m],[-.0285,.0026,.0024,0,m],[-.024,.0033,.003,0,m],[-.0205,.0024,.0024,0,m],[-.016,.0044,.0044,4e-4,l],[-.008,.0054,.0052,6e-4,l],[-.001,.004,.004,0,l],[.004,.0032,.0031,0,m],[.014,.0036,.0034,-4e-4,m],[.026,.0026,.0025,-.0012,m],[.035,4e-4,4e-4,-.002,m]].map(([x,p,w,B,g])=>[x*u,p*u,w*u,B*u,g]),8);for(let x of[-1,1]){f([[x*.0014,.002,-.0275],[x*.007,.006,-.0385],[x*.012,.0085,-.048]].map(p=>p.map(w=>w*u)),42e-5*u,[.1,.075,.055]),f([[x*.0118,.0084,-.0476],[x*.013,.009,-.05]].map(p=>p.map(w=>w*u)),.0011*u,[.16,.1,.05]);for(let p of[-.016,-.009,-.003])f([[x*.003,-.003,p],[x*.009,-.004,p-.003],[x*.012,-.013,p-.001]].map(w=>w.map(B=>B*u)),4e-4*u,[.08,.06,.045])}for(let x of[-1,1])for(let p of[1,0]){let B=[.34,.72,1],g=p?5e-4:-.0085,E=o(t,[x*.0028*u,.0016,g*u],[0,1,0],[A,x*(1+p),0,a],[0,0,0]),b=B.map(r=>Array.from({length:27},(v,y)=>{let[I,C]=og(a,p,y/26).map(R=>R*r),Q=.055*Na(Vr(1,I)*Pa)+(p?0:.01);return o(t,[x*(.0028*u+I*i),.0016+Q*i,g*u-C*i],[-x*.16*Bs(Vr(1,I)*Pa),1,0],[A,x*(1+p),r,a],[I,C,y/26])}));for(let r=0;r<26;r++){t.index.push(E,b[0][r],b[0][r+1]);for(let v of[0,1])t.index.push(b[v][r],b[v+1][r],b[v][r+1],b[v][r+1],b[v+1][r],b[v+1][r+1])}}}else if(a===Bo){let i=[.016,.014,.013],l=[.62,.37,.03],m=[.72,.68,.58];h([[-.018,3e-4,3e-4,-.001,i],[-.0172,.0034,.0032,-.001,i],[-.0135,.0043,.0042,-6e-4,i],[-.0112,.004,.004,0,l],[-.0085,.0068,.0066,8e-4,l],[-.0062,.0077,.0075,.001,i],[-.001,.0076,.0074,8e-4,i],[.0015,.0066,.0064,4e-4,l],[.004,.008,.0076,2e-4,l],[.0058,.0085,.0081,0,i],[.011,.0084,.0079,-8e-4,i],[.0128,.0078,.0074,-.0012,m],[.0168,.0052,.005,-.0024,m],[.019,4e-4,4e-4,-.0032,m]],10);for(let u of[-1,1]){f([[u*.0012,.0016,-.0168],[u*.0036,.0052,-.0205],[u*.0052,.0034,-.0238]],45e-5,i),[-.008,-.004,.001].forEach((x,p)=>f([[u*.0045,-.004,x],[u*.0085,-.0075,x+.001+.002*p],[u*.0075,-.0125,x+.003+.003*p]],p===2?.0013:7e-4,p===2?[.42,.22,.02]:i));for(let x of[0,1])s(A,u,x,x?.0125:.0185,x?.0052:.0068,[u*.0052,.0062,x?-.001:-.004],a,.28)}}else{let i=[.1,.3,.06],l=[.02,.2,.52],m=[.012,.022,.03],u=[.03,.16,.12],x=[[-.033,4e-4,4e-4,0,u],[-.032,.0048,.0036,0,u],[-.0285,.0062,.0046,0,u],[-.025,.005,.004,0,u],[-.0238,.0022,.0022,0,m],[-.0215,.0046,.0048,2e-4,i],[-.014,.0062,.0068,8e-4,i],[-.007,.0052,.0056,4e-4,i],[-.003,.0034,.0034,0,m]];for(let p=0;p<=18;p++){let w=p/18;x.push([w*.078,X2(.0032,.0021,w**.6)*(1+.22*Kr(0,w-.8)*5),.0024,-.0016*Na(w*Pa*.9)-.004*w*w,p%2?l:p%4?[.016,.11,.3]:m])}x.push([.08,3e-4,3e-4,-.004,m]),h(x,8);for(let p of[-1,1]){f([[p*.001,-.004,.078],[p*.0026,-.0042,.0865]],9e-4,m);for(let w of[0,1])s(A,p,w,.064,w?.0185:.015,[p*.003,.0062,w?-.005:-.015],a,w?-.1:.1)}}});function s(a,A,d,h,f,i,l,m){let u=l===Bo?7:12,x=-1;for(let p=0;p<=u;p++){let w=p/u,B=f*(l===Bo?Na(Pa*(.08+.88*w))**.7:Vr(1,.22+3.2*w)**.7*(1-Kr(0,(w-.72)/.28)**2.2)**.5*(d?1-.25*w:.78+.22*w)),g=-m*h*w,E=[.38,-.62].map(b=>o(n,[i[0]+A*w*h,i[1]+.04*h*Na(w*Pa),i[2]+g-b*B],[0,1,0],[a,A*(1+d),w,l],[w*h,b*B,b>0?0:1]));x>=0&&n.index.push(x,x+1,E[0],x+1,E[1],E[0]),x=E[0]}}let c=a=>{let A=new at;for(let[d,h,f]of[["position",3,a.pos],["normal",3,a.nor],["part",4,a.part],["ink",3,a.ink]])A.setAttribute(d,new ze(f,h));return A.setIndex(a.index),A.boundingSphere=new Zt(new Y,1e4),A};return{solid:c(t),clear:c(n)}}var rg=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,B1=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,ag=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,sg=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${B1}
${ag}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),ig=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${B1}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function I1({scene:e,phone:t=!1}){let n=t?E1.light:E1.full,o=n.length,s=Array.from({length:o},()=>new vt),c=Array.from({length:o},()=>new vt),a={value:0},{solid:A,clear:d}=ng(n),h={flyAt:{value:s},flyHow:{value:c},flyClock:a},f=(x,p,w)=>{let B=new Ie(x,new Ft({uniforms:h,vertexShader:rg(o),fragmentShader:p,side:lt,fog:!1,...w}));return B.frustumCulled=!1,B.visible=!1,B.matrixAutoUpdate=!1,e.add(B),B},i=f(A,sg,{}),l=f(d,ig,{transparent:!0,depthWrite:!1});i.name="insects",l.name="insect_wings",l.renderOrder=3;let m=x=>n.flatMap((p,w)=>(x==="butterfly"?p<6:p===x)?[w]:[]);function u(x,p,w,B,g,E,b,r,v=1){s[x].set(p,w,B,g),c[x].set(E,b,r,v)}return{mesh:i,wings:l,roll:n,of:m,pose:u,at:s,how:c,clock:a,held:!1,away:x=>{c[x].w=0},show(){i.visible=c.some(x=>x.w>0),l.visible=n.some((x,p)=>x>=Bo&&c[p].w>0)}}}var cg=e=>Math.min(1,Math.max(0,e));function En(e){let t=cg(e);return t*t*(3-2*t)}function C1(e,t,n,o,s=.02){let c=n-s;if(!e||c<-.05||c>.055)return n;let a=(t-e.x0)/e.cw-.5,A=(o-e.z0)/e.ch-.5,d=Math.floor(a),h=Math.floor(A),f=e.N;if(d<2||d>=f-3||h<2||h>=f-3)return n;let i=a-d,l=A-h,m=0;for(let x=0,p=d-2+f*(h-2);x<6;x++,p+=f){let w=x===0?1-l:x===1?4-3*l:x===2?6-2*l:x===3?4+2*l:x===4?1+3*l:l,B=e.h;m+=w*((1-i)*B[p]+(4-3*i)*B[p+1]+(6-2*i)*B[p+2]+(4+2*i)*B[p+3]+(1+3*i)*B[p+4]+i*B[p+5])}let u=m/256-n;return n+Math.max(-.011,Math.min(.011,u))*En((.054-c)/.035)*En((c+.05)/.031)*En((.036-Math.abs(u))/.02)}function Ui(e,t){let n=Math.sqrt(Math.min((e-10.75)**2+(t-15.08)**2,(e+8.9)**2+(t+18.1)**2)),o=.57*Math.sin(.63*e+.42*t)+.43*Math.sin(1.37*t-.89*e+1.6);return 1-En((n-1.16)/1.81)*(1-.68*En((o-.22)/.69))}function S1(e,t){let n=En((t-13.55)/1.67),o=10.6-.29*En((t-11.45)/2.75)+.06*n;return Math.abs(e-o)-(.27+.13*n)}function M1(e,t){return Math.max(11.85-t,t-15.66,S1(e,t))}function Q1(e,t){return En((t-11.65)/1.3)*En((15.7-t)/.45)*(1-En(S1(e,t)/.31))}function R1(e){return .02+.0027*Math.sin(.89*e)+.00125*Math.sin(1.53*e+.52)+55e-5*Math.sin(.49*e+2.2)}var gt={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},Q0=`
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
`,R0=Q0+`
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
`,k1=`
${R0}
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
  if(q.y>11.65 && q.y<15.7 && q.x>9. && q.x<12.){


    vec2 tr=footTraffic(q);
    float worn=smoothstep(.075,.57,dot(tr,vec2(.84,.16))+.36*tr.x*erosion);
    vec3 damp=mix(wet,sand,.24)*light+vec3(.148,.122,.077)*pebble.b;
    vec3 trail=mix(damp,c,smoothstep(-.03,.65,inset+.31*erosion));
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
`;var{sin:_o,cos:gr,PI:T0,min:lg,max:fg,abs:D0,hypot:T1,sqrt:z1}=Math,Ua=2*T0,Ag=(e,t,n)=>e+(t-e)*n,Wi=[36,52],bn=.02,z0=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],ug=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],dg=(e,t)=>{let n=e-gt.centre[0],o=t-gt.centre[1];return D0(n*gt.axis[0]+o*gt.axis[1])<5.5&&D0(o*gt.axis[0]-n*gt.axis[1])<2.4},D1=[-.72,-.17];function _1(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let s of z0){let c=[];for(let a=0;a<9e3&&c.length<s.pads;a++){let A=n()*Ua,d=s.r*z1(n()),h=s.at[0]+gr(A)*d*1.25,f=s.at[1]+_o(A)*d,i=n()*Ua,l=n(),m=e(h,f);if(m==null||m<D1[0]||m>D1[1]||ug.some(([x,p,w])=>T1(h-x,f-p)<w)||dg(h,f))continue;let u=.085+.085*l**1.3;c.some(x=>T1(x[0]-h,x[2]-f)<.98*(x[3]+u))||c.push([h,m,f,u,i,l])}o.push(...c)}return{pads:o}}function L1(e,{level:t,time:n},o=!1){let s=_1(e).pads,c=[],a=[],A=[],d=[],h=o?16:22,f=(x,p,w)=>(c.push(...x),a.push(p[0],p[1]),A.push(...w),c.length/3-1);for(let[x,,p,w,B,g]of s){let E=g>.82?.02:.004,b=[0,.5,.86,1],r=c.length/3;b.forEach((v,y)=>{for(let I=0;I<=h;I++){let C=B+.2+(Ua-.4)*I/h,Q=1+.03*_o(C*5+g*30)+.02*_o(C*9),R=w*v*(y?Q:0),T=y?1:0;f([x+gr(C)*R*T,bn+.007+E*v**4*(1+.5*_o(C*3+g*9))+.0025*v*v*_o(C*4+g*20),p+_o(C)*R*T],[x,p],[g*.9,(C-B)/Ua,v])}});for(let v=0;v<b.length-1;v++)for(let y=0;y<h;y++){let I=r+v*(h+1)+y;v&&d.push(I,I+1,I+h+1),d.push(I+1,I+h+2,I+h+1)}}let i=s.filter((x,p)=>p%4===1&&x[5]<.8);i.forEach(([x,,p,w,B,g],E)=>{let b=B+3,r=x+gr(b)*w*1.05,v=p+_o(b)*w*1.05,y=.07+.02*(g*7.3%1),I=E%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([Q,R,T,M,S],k)=>{for(let _=0;_<Q;_++){let L=B+(_+k*.37)/Q*Ua,F=y*R,D=Ag(1.35,T,I),z=gr(L),N=_o(L),P=c.length/3;for(let H=0;H<=3;H++)for(let G=-1;G<=1;G++){let U=H/3,W=M/.024*.3*y*_o(T0*lg(1,.12+U*.8))**.8*(H===3?.1:1)*G,V=F*_o(D)*U+F*.22*U*U-F*.16*(1-D0(G))*_o(T0*U);f([r+z*(F*gr(D)*U+.006)-N*W,bn+.012+.004*k+V,v+N*(F*gr(D)*U+.006)+z*W],[x,p],[S+g*.9,G,U])}for(let H=0;H<3;H++)for(let G=0;G<2;G++){let U=P+H*3+G;d.push(U,U+1,U+3,U+1,U+4,U+3)}}}),I===1)for(let Q=0;Q<14;Q++){let R=Q*2.4,T=.004+.016*z1(Q/14),M=gr(R),S=_o(R),k=bn+.03+.014*(1-Q/20),_=c.length/3;f([r+M*T*.5-S*.002,bn+.018,v+S*T*.5+M*.002],[x,p],[3,0,0]),f([r+M*T*.5+S*.002,bn+.018,v+S*T*.5-M*.002],[x,p],[3,0,0]),f([r+M*T*1.3,k,v+S*T*1.3],[x,p],[3,0,1]),d.push(_,_+1,_+2)}});let l=new at;l.setAttribute("position",new ze(c,3)),l.setAttribute("floats",new ze(a,2)),l.setAttribute("made",new ze(A,3)),l.setIndex(d),l.computeVertexNormals();{let x=l.attributes.normal;for(let p=0;p<x.count;p++)x.getY(p)<0&&x.setXYZ(p,-x.getX(p),-x.getY(p),-x.getZ(p))}let m=new it({side:lt});m.name="water_lilies",m.customProgramCacheKey=()=>"water-lilies",m.onBeforeCompile=x=>{Object.assign(x.uniforms,{lilyLevel:t,lilyTime:n}),x.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+x.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${bn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(bn-.05).toFixed(3)}, floats.y), smoothstep(${Wi[0].toFixed(1)}, ${Wi[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),x.fragmentShader=`varying vec3 vLily;
`+x.fragmentShader.replace("#include <color_fragment>",hg)};let u=new Ie(l,m);return u.name="water_lilies",u.userData.pads=s.length,u.userData.flowers=i.length,l.computeBoundingSphere(),u}var k0={toward:[-.866,-.5],run:1.02};function F1(e,{level:t},n=!1){let o=n?9:14,s=[],c=[],a=[];for(let[f,,i,l,m]of _1(e).pads){let u=fg(.03,bn-e(f,i)),x=u*k0.run;for(let[p,w,B,g,E,b]of[[-.012,-.008,1.02,1.2,0,.34],[k0.toward[0]*x,k0.toward[1]*x,.84,1.1+.35*u,u/1.33,.52*Math.exp(-u*.9)]]){let r=s.length/3,v=f+p,y=i+w,I=(C,Q,R)=>{s.push(v+gr(Q)*l*C,bn+.0035,y+_o(Q)*l*C),c.push(E,R)};I(0,0,b);for(let[C,Q]of[[B*.82,b],[B*g,0]])for(let R=0;R<o;R++)I(C,m+R/o*Ua,Q);for(let C=0;C<o;C++){let Q=r+1+C,R=r+1+(C+1)%o;a.push(r,R,Q,Q,R,Q+o,R,R+o,Q+o)}}}let A=new at;A.setAttribute("position",new ze(s,3)),A.setAttribute("shade",new ze(c,2)),A.setIndex(a),A.computeBoundingSphere();let d=new Ft({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:lt,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${bn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Wi[0]*.7).toFixed(1)}, ${Wi[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),h=new Ie(A,d);return h.name="lily_shade",h.renderOrder=2,h}var hg=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var qn=.02,_0=new Y(14,0,0),Wa={c:new Y(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function H1(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Oa=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function Oi(e,t={},{side:n=lt,blending:o=Rf}={}){return new Ft({uniforms:{uColor:{value:new ft},uColor2:{value:new ft},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function N1({scene:e,camera:t,groundY:n,still:o=!1,lightTier:s=!1,seed:c=Math.random()*1e9|0}){let a=H1(c),A=(K,J)=>K+(J-K)*a(),d=0,h=new Y,f=new Y;function i(K,J,ie=.7){t.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6&&h.set(0,0,-1),h.normalize();let ye=Math.atan2(h.x,h.z)+(a()-.5)*ie,Ee=A(K,J);return new Y(t.position.x+Math.sin(ye)*Ee,0,t.position.z+Math.cos(ye)*Ee)}let l=I1({scene:e,phone:s}),m=l.of("butterfly").map(K=>({id:K,ph:a()*10,pos:new Y,vel:new Y,goal:null,rest:0,h:.85,yaw:a()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),u=[],x={x0:-14,x1:38,z0:-20,z1:18},p=()=>!1;function w(K,J,ie){for(let ye=0;ye<30;ye++){let Ee=K?new Y(K.x+A(-ie,ie),0,K.z+A(-ie,ie)):new Y(A(x.x0,x.x1),0,A(x.z0,x.z1));if(!(K&&Math.hypot(Ee.x-K.x,Ee.z-K.z)<J)&&n(Ee.x,Ee.z)>.25&&!p(Ee.x,Ee.z))return Ee}return null}let B=!1,g=!1,E=A(15,35);function b(K){let J=m[0],ie=K?new Y(K.x,0,K.z):w(i(5,8,.3),0,1.5);return ie?(J.pos.set(ie.x,n(ie.x,ie.z)+J.h,ie.z),J.goal=w(ie,1,3),g=!0,!0):!1}let r=(K,J)=>(K[0]-J[0])**2+(K[1]-J[1])**2+(K[2]-J[2])**2;function v(K,J){let ie=u.filter(ye=>ye[3]>1&&!m.some(Ee=>Ee!==K&&Ee.perch&&r(Ee.perch,ye)<.06));return ie.length?(K.perch=J||ie[Math.floor(a()*ie.length)],K.sat=0,K.stay=A(9,26),!0):!1}function y(K,J,ie,ye){let Ee=K.perch,_e=f.set(Ee[0]-K.pos.x,0,Ee[2]-K.pos.z),$e=_e.length(),Tt=Ee[1]+.012;if(K.sat){K.sat+=J,K.pos.lerp(f.set(Ee[0],Tt,Ee[2]),Math.min(1,J*5));let Mt=.16+1.3*Oa(-.1,.75,Math.sin(ie*.55)+.35*Math.sin(ie*1.9));K.open+=(Mt-K.open)*Math.min(1,J*3.2),(K.sat>K.stay||t.position.distanceToSquared(K.pos)<.12)&&(K.perch=null,K.rest=0,K.goal=w(K.pos,2,6)||w()||K.goal,K.vel.set(0,0,.6))}else{let Mt=Math.min(1.1,.25+$e*.9),wo=Math.atan2(_e.z,_e.x)+Math.min(1,$e)*(.8*Math.sin(ie*.9)+.5*Math.sin(ie*2.3));K.vel.lerp(f.set(Math.cos(wo)*Mt,0,Math.sin(wo)*Mt),Math.min(1,J*4)),$e<.25?(K.pos.x+=(Ee[0]-K.pos.x)*Math.min(1,J*3.5),K.pos.z+=(Ee[2]-K.pos.z)*Math.min(1,J*3.5)):K.pos.addScaledVector(K.vel,J);let Dt=Tt+Math.min(.7,$e*.6)+.06*Math.sin(ie*3.1)*Math.min(1,$e);K.pos.y+=(Dt-K.pos.y)*Math.min(1,J*3),K.vel.lengthSq()>1e-4&&$e>.12&&(K.yaw=Math.atan2(-K.vel.x,-K.vel.z)),K.open=.22+1.02*(.5+.5*Math.sin(ie*24)),$e<.02&&Math.abs(Tt-K.pos.y)<.02&&(K.sat=.001)}l.pose(K.id,K.pos.x,K.pos.y,K.pos.z,K.yaw,.03*Math.sin(ie*1.3),K.sat?.22:.1,K.open,ye)}let I=l.of(Bo).map(K=>({id:K,from:null,to:null,t0:0,fly:1,hold:1,ph:a()*9,yaw:0}));function C(K){let J=K.to||u[Math.floor(a()*u.length)],ie=null;for(let ye=0;ye<14;ye++){let Ee=u[Math.floor(a()*u.length)],_e=r(Ee,J);_e>.004&&!I.some($e=>$e.to===Ee)&&(!ie||_e<r(ie,J)&&a()<.85)&&(ie=Ee)}K.from=J,K.to=ie||J,K.t0=d,K.fly=.7+Math.sqrt(r(K.from,K.to))/.85,K.hold=A(1.2,5)}function Q(){if(!u.length||o&&!R){I.forEach(K=>l.away(K.id));return}for(let K of I){(!K.to||d-K.t0>K.fly+K.hold)&&C(K);let J=Math.min(1,(d-K.t0)/K.fly),ie=Oa(0,1,J),ye=Math.sin(J*Math.PI),Ee=d*1.7+K.ph,_e=[0,1,2].map(Mt=>K.to[Mt]-K.from[Mt]),$e=J>=1,Tt=$e?.9*Math.sin(Ee*.8):0;if(J<.85&&_e[0]*_e[0]+_e[2]*_e[2]>1e-4){let Mt=Math.atan2(-_e[0],-_e[2]);K.yaw+=Math.atan2(Math.sin(Mt-K.yaw),Math.cos(Mt-K.yaw))*.12}l.pose(K.id,K.from[0]+_e[0]*ie+.05*ye*Math.sin(Ee*3.1),K.from[1]+_e[1]*ie+.012+ye*(.07+.05*Math.sin(Ee*2.3)),K.from[2]+_e[2]*ie+.05*ye*Math.cos(Ee*2.7),K.yaw+Tt,.1*ye*Math.sin(Ee*3.1),$e?.35+.08*Math.sin(Ee*4):-.12,$e?0:1)}}let R=!1;function T(K){if(B||(B=!0,m.forEach(J=>{let ie=w();ie&&(J.pos.set(ie.x,n(ie.x,ie.z)+.85,ie.z),J.goal=w(ie,2,8))})),o&&!g){m.forEach(J=>l.away(J.id));return}if(!o&&d>=E){let J=m[Math.floor(a()*m.length)],ie=w(i(4,9,.5),0,1.5);ie&&(J.goal=ie),E=d+A(30,70)}m.forEach((J,ie)=>{if(!J.goal)return;let ye=d+J.ph,Ee=!o||J===m[0]||J.stay>1e5?1:0;if(J.perch){y(J,K,ye,Ee);return}let _e=f.set(J.goal.x-J.pos.x,0,J.goal.z-J.pos.z),$e=_e.length();if($e<.6&&(J.rest+=K,J.rest>A(.5,3))){if(u.length&&a()<.3&&v(J))return;J.goal=a()<.75?w(J.pos,2,7)||J.goal:w()||J.goal,J.rest=0}let Tt=Math.atan2(_e.z,_e.x)+1.1*Math.sin(ye*.9)+.6*Math.sin(ye*2.3+ie),Mt=($e<.6?.35:1.1)*(.75+.35*Math.sin(ye*3.1));if(J.vel.lerp(new Y(Math.cos(Tt)*Mt,0,Math.sin(Tt)*Mt),Math.min(1,K*3)),p(J.pos.x,J.pos.z)){let Vt=w();Vt&&(J.pos.set(Vt.x,n(Vt.x,Vt.z)+J.h,Vt.z),J.goal=w(Vt,2,8)||Vt)}else p(J.pos.x+J.vel.x*K,J.pos.z+J.vel.z*K)?(J.vel.multiplyScalar(-.6),J.goal=w(J.pos,2,7)||w()||J.goal):J.pos.addScaledVector(J.vel,K);p(J.goal.x,J.goal.z)&&(J.goal=w(J.pos,2,7)||w()||J.goal);let wo=Math.sin(ye*24)*(Math.sin(ye*.7+ie)>-.55?1:.12),Dt=n(J.pos.x,J.pos.z);!(Dt>.1)&&J.goal&&(J.goal=w(J.pos,0,4)||w()),J.pos.y+=(Math.max(Dt,.02)+J.h+.3*Math.sin(ye*.8+ie)+.08*wo-J.pos.y)*Math.min(1,K*4),J.vel.lengthSq()>1e-6&&(J.yaw=Math.atan2(-J.vel.x,-J.vel.z)),J.open=.22+1.02*(.5+.5*wo),l.pose(J.id,J.pos.x,J.pos.y,J.pos.z,J.yaw,.15*Math.sin(ye*1.7),.12,J.open,Ee)})}let M=l.of(Ga).map(K=>({id:K,pos:new Y,yaw:0,from:new Y,to:new Y,t0:0,hold:0})),S=null,k=A(8,18);function _(){t.getWorldDirection(h);let K=z0.filter(({at:[J,ie]})=>{let ye=J-t.position.x,Ee=ie-t.position.z,_e=Math.hypot(ye,Ee);return _e>2&&_e<24&&(ye*h.x+Ee*h.z)/_e>.3});if(K.length){let{at:[J,ie]}=K[Math.floor(a()*K.length)];return new Y(J,qn,ie)}for(let J=0;J<24;J++){let ie=i(3,16,1.1),ye=n(ie.x,ie.z);if(ye>-.25&&ye<.18)return ie.y=Math.max(ye,qn),ie}return null}function L(K){let J=K||_();if(!J)return!1;let ie=a()<.6?1:2;return S={t0:d,dur:A(26,48),c:J,n:ie},M.forEach((ye,Ee)=>{ye.from.set(J.x+A(-1,1),J.y+A(.9,1.4),J.z+A(-1,1)),ye.to.copy(ye.from),ye.t0=d,ye.hold=A(.6,2),ye.pos.copy(ye.from),Ee>=ie&&l.away(ye.id)}),!0}function F(){if(!S){!o&&d>=k&&!L()&&(k=d+10);return}let K=d-S.t0;if(K>S.dur){S=null,M.forEach(J=>l.away(J.id)),k=d+A(14,40);return}M.forEach((J,ie)=>{if(ie>=S.n)return;let ye=(d-J.t0)/.45;if(ye>=1&&d-J.t0>.45+J.hold){J.from.copy(J.pos);let Tt=S.c;J.to.set(Tt.x+A(-2.2,2.2),0,Tt.z+A(-2.2,2.2)),J.to.y=Math.max(n(J.to.x,J.to.z),qn)+A(.85,1.5),K>S.dur-2&&(J.to.y+=6),J.t0=d,J.hold=A(.5,2.2)}let Ee=Oa(0,1,Math.min(1,ye));J.pos.lerpVectors(J.from,J.to,Ee),J.pos.y+=.02*Math.sin(d*7+ie);let _e=J.to.clone().sub(J.from);if(_e.lengthSq()>1e-6){let Tt=Math.atan2(-_e.x,-_e.z);J.yaw+=Math.atan2(Math.sin(Tt-J.yaw),Math.cos(Tt-J.yaw))*.2}let $e=ye>0&&ye<1?Math.sin(ye*Math.PI):0;l.pose(J.id,J.pos.x,J.pos.y,J.pos.z,J.yaw,.12*Math.sin(d*2.1+ie)*(1-$e),-.3*$e,1,Math.max(0,Math.min(1,K/.8,(S.dur-K)/.8)))})}let D=y1({scene:e,camera:t,rand:a}),z=A(4,7),N=new ko,P=new nt,H=new Y(10,qn+.4,0),G=(K,J)=>{let ie=n(K,J);return ie===0||ie<-.2},U=[0,1,2,3,4,5,6,7].map(K=>[7*Math.cos(K*Math.PI/4),7*Math.sin(K*Math.PI/4)]),W=[10.75,15.08],V=K=>G(K.x,K.z)&&Math.hypot(K.x-W[0],K.z-W[1])>20&&U.every(([J,ie])=>n(K.x+J,K.z+ie)<.05),j=K=>[0,1,2,3,4,5,6,7].some(J=>{let ie=J*Math.PI/4;return[11,16,21].some(ye=>n(K.x+Math.cos(ie)*ye,K.z+Math.sin(ie)*ye)>.05)});function O(){for(let K=0;K<80;K++){let J=new Y(A(-40,62),qn+.4,A(-38,48)),ie=J.distanceTo(t.position);if(N.containsPoint(J)&&ie>8&&ie<H.distanceTo(t.position)+4&&V(J)&&j(J))return J}for(let K=0;K<24;K++){let J=i(12,40,.8);if(V(J))return J}return null}function X(K){t.updateMatrixWorld(),P.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),N.setFromProjectionMatrix(P);let J=K||O();if(!J)return!1;let ie=a()<.35?1:a()<.55?2:3,ye=[J];for(let Ee=1;Ee<ie;Ee++)ye.push(a()<.45?ye[Ee-1]:O()||ye[Ee-1]);return D.school(ye)}let re=!1;function ee(K){if(re=K,K)for(let J of[...D.fishes,...Object.values(D.parts).flat().map(ie=>ie.mesh)])J&&(J.visible=!1)}function ce(K){re||(D.update(K),!D.active&&!o&&d>=z&&(z=d+(X()?A(12,22):2)))}let te=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,$=Array.from({length:5},()=>{let K=Oi(te),J=new Ie(new To(.13,.21),K);return J.visible=!1,e.add(J),{l:J,m:K,st:null}}),Z=A(4,10);function pe(K){let J=$.find(_e=>!_e.st);if(!J)return;let ie=A(0,Math.PI*2),ye=Wa.r*Math.sqrt(a()),Ee=K||new Y(Wa.c.x+Math.cos(ie)*ye,A(Wa.y0,Wa.y1),Wa.c.z+Math.sin(ie)*ye);J.st={t0:d,p0:Ee.clone(),fall:A(.55,.85),sway:A(.25,.5),per:A(1.3,2.2),ph:A(0,6),spin:A(2,5),drift:new Le(A(.15,.45),A(-.15,.15)),landed:-1},J.m.uniforms.uColor.value.set(a()<.6?"#7d9a3c":a()<.5?"#b7a640":"#a7863a"),J.l.visible=!0,J.l.position.copy(Ee)}function ue(){!o&&d>=Z&&(t.position.distanceTo(Wa.c)<70&&pe(),Z=d+A(6,16)),$.forEach(K=>{let J=K.st;if(!J)return;let ie=d-J.t0;if(J.landed<0){let ye=J.p0.y-J.fall*ie,Ee=J.p0.x+J.drift.x*ie+J.sway*Math.sin(ie*6.283/J.per+J.ph),_e=J.p0.z+J.drift.y*ie+J.sway*.6*Math.cos(ie*6.283/J.per+J.ph),$e=n(Ee,_e)+.03;K.l.position.set(Ee,Math.max(ye,$e),_e),K.l.rotation.set(ie*J.spin,ie*J.spin*.7+J.ph,.9*Math.sin(ie*6.283/J.per+J.ph)),ye<=$e&&(J.landed=d,K.l.rotation.set(-Math.PI/2+A(-.3,.3),0,A(0,6)))}else{let ye=(d-J.landed)/6;K.m.uniforms.uAlpha.value=1-Oa(.5,1,ye),ye>1&&(K.st=null,K.l.visible=!1,K.m.uniforms.uAlpha.value=1)}})}let le=1.45;function me(){let K=[],J=[],ie=[],ye=[],Ee=[],_e=rt=>new ft(rt),$e=_e("#f3f4f2"),Tt=_e("#a4adb5"),Mt=_e("#e9bd3c"),wo=_e("#1c1c1c");function Dt(rt,Pt,Eo,Xt){return K.push(rt[0],rt[1],rt[2]),J.push(Pt.r,Pt.g,Pt.b),ie.push(Eo),ye.push(Xt[0],Xt[1],Xt[2]),K.length/3-1}function so(rt,Pt,Eo,Xt,Kt,cr,vn=12,Tr=10,n0=0){let i2=K.length/3;for(let Dr=0;Dr<=Tr;Dr++){let ba=Dr/Tr*Math.PI,_n=Math.cos(ba),Ba=Math.sin(ba);for(let r0=0;r0<=vn;r0++){let Cf=r0/vn*Math.PI*2,a0=Ba*Math.cos(Cf),s0=Ba*Math.sin(Cf),c2=typeof cr=="function"?cr(a0,s0,_n):cr,Sf=1-n0*Math.max(0,-_n);Dt([a0*Xt*Sf,Pt+s0*Kt*Sf,rt+_n*Eo],c2,-9,[a0/Xt,s0/Kt,_n/Eo].map((l2,t5,f2)=>l2/Math.hypot(...f2)))}}for(let Dr=0;Dr<Tr;Dr++)for(let ba=0;ba<vn;ba++){let _n=i2+Dr*(vn+1)+ba,Ba=_n+vn+1;Ee.push(_n,Ba,_n+1,_n+1,Ba,Ba+1)}}so(0,0,.26,.062,.06,(rt,Pt)=>Pt>.35&&Math.abs(rt)<.85?Tt:$e,12,10,.45),so(.265,.04,.06,.042,.045,(rt,Pt,Eo)=>Eo>.2&&Pt>.25&&Math.abs(rt)>.55&&Math.abs(rt)<.85?wo:$e,8,6),so(.345,.03,.05,.012,.016,Mt,6,5);{let rt=K.length/3,Pt=[0,1,0];Dt([0,.012,-.18],$e,-9,Pt),Dt([-.065,.006,-.33],$e,-9,Pt),Dt([.065,.006,-.33],$e,-9,Pt),Dt([0,.006,-.315],$e,-9,Pt),Ee.push(rt,rt+1,rt+3,rt,rt+3,rt+2)}let Vt=le/2,Oo=.36,o0=rt=>rt<Oo?.06+.04*rt/Oo:.1-.62*(rt-Oo),s2=rt=>rt<Oo?-.12+.005*rt/Oo:-.115-.3*(rt-Oo);for(let rt of[1,-1]){let Pt=K.length/3,Eo=14;for(let Xt=0;Xt<=Eo;Xt++){let Kt=.05+(Vt-.05)*Xt/Eo,cr=o0(Kt),vn=s2(Kt),Tr=Math.max(0,(Kt-(Vt-.16))/.16),n0=vn+(cr-vn)*Math.pow(Tr,1.5)*.92;Dt([rt*Kt,.03,cr],$e,rt*Kt,[0,1,0]),Dt([rt*Kt,.03,n0],$e,rt*Kt,[0,1,0])}for(let Xt=0;Xt<Eo;Xt++){let Kt=Pt+2*Xt;Ee.push(Kt,Kt+1,Kt+2,Kt+1,Kt+3,Kt+2)}}for(let rt=0;rt<Ee.length;rt+=3){let[Pt,Eo,Xt]=[Ee[rt],Ee[rt+1],Ee[rt+2]];if(ie[Pt]===-9)continue;let Kt=K[Eo*3]-K[Pt*3],cr=K[Eo*3+2]-K[Pt*3+2],vn=K[Xt*3]-K[Pt*3],Tr=K[Xt*3+2]-K[Pt*3+2];cr*vn-Kt*Tr<0&&(Ee[rt+1]=Xt,Ee[rt+2]=Eo)}let kr=new at;return kr.setAttribute("position",new ze(K,3)),kr.setAttribute("color",new ze(J,3)),kr.setAttribute("span",new ze(ie,1)),kr.setAttribute("normal",new ze(ye,3)),kr.setIndex(Ee),kr.boundingSphere=new Zt(new Y,1),kr}let he=`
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
    }`,Fe=me(),ke=5,se=new Ft({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new Y(.84,.24,.485).normalize()}},vertexShader:he,fragmentShader:Te,side:lt,fog:!1}),ge=new Yt;ge.visible=!1,e.add(ge);let ne=Array.from({length:ke},()=>{let K=se.clone(),J=new Ie(Fe,K);return J.frustumCulled=!1,ge.add(J),{g:J,m:K,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:a()*6.28}}),ae=null,Ce=A(6,12),Se=new Y,Be=new Y,De=new Y,oe=new Y,ve=new Y,Ae=new Y,Me=new nt,q=new Y(0,1,0),fe=new $t,be=new Y(0,0,1);function Re(){t.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6&&h.set(0,0,-1),h.normalize();let K=_0.clone().sub(t.position).setY(0);K.lengthSq()<1&&K.copy(h),K.normalize();let J=new Y(-K.z,0,K.x),ie=_0.clone().addScaledVector(K,A(80,110)).addScaledVector(J,A(-5,15)).setY(0),ye=a()<.35,Ee=_0.clone().addScaledVector(J,ye?A(2,16):A(24,34)).addScaledVector(K,A(-8,8)).setY(0),_e=2+Math.floor(a()*(ke-2)),$e=ie.distanceTo(Ee),Tt=J.clone().multiplyScalar(.12).addScaledVector(K,-1).normalize(),Mt=A(3.4,4.4),wo=A(5,9);ae={t0:d,n:_e,from:ie,mid:Ee,L1:$e,on:Tt,speed:Mt,hold:wo,h0:A(12,16),h1:A(9,13),dur:wo+3+($e+60)/Mt},ne.forEach((Dt,so)=>{Dt.g.visible=so<_e,Dt.r=A(5,10),Dt.w=(a()<.75?1:-1)*A(6.5,8.5)/Dt.r,Dt.ph=A(0,6.28),Dt.y=A(-2,2),Dt.bout=d+A(0,6),Dt.boutLen=A(1.6,3.2),Dt.off=[A(-6,6),A(-6,6)]}),ge.visible=!0}function Qe(K,J,ie){let ye=J-ae.hold,Ee=.3*J+(ye<=0?0:ye<6?ae.speed*ye*ye/12:ae.speed*(ye-3)),_e=Ee<ae.L1?ae.from.clone().lerp(ae.mid,Ee/ae.L1):ae.mid.clone().addScaledVector(ae.on,Ee-ae.L1),$e=Math.min(1,Ee/ae.L1),Tt=ae.h0+(ae.h1-ae.h0)*$e*$e*(3-2*$e),Mt=K.ph+K.w*J;return ie.set(_e.x+K.off[0]+K.r*Math.cos(Mt),Tt+K.y+.8*Math.sin(J*.4+K.ph),_e.z+K.off[1]+K.r*Math.sin(Mt))}function tt(){if(!ae)if(!o&&d>=Ce)Re();else return;let K=d-ae.t0;if(K>ae.dur){ae=null,ge.visible=!1,Ce=d+A(25,50);return}for(let J=0;J<ae.n;J++){let ie=ne[J];Qe(ie,K,ie.g.position),Qe(ie,K-.1,Se),Qe(ie,K+.1,Be),Ae.subVectors(Be,Se).multiplyScalar(5),De.copy(Be).add(Se).addScaledVector(ie.g.position,-2).multiplyScalar(100),Me.lookAt(Ae,ve,q),ie.g.quaternion.setFromRotationMatrix(Me),oe.setFromMatrixColumn(Me,0),ie.g.quaternion.multiply(fe.setFromAxisAngle(be,-Math.atan2(De.dot(oe),9.8))),ie.g.scale.setScalar(Math.min(1.5,Math.max(1,ie.g.position.distanceTo(t.position)/90))),d>ie.bout+ie.boutLen&&(ie.bout=d+A(3,9),ie.boutLen=A(1.4,3));let ye=Oa(ie.bout,ie.bout+.3,d)*(1-Oa(ie.bout+ie.boutLen-.3,ie.bout+ie.boutLen,d)),Ee=(d-ie.bout)*2.6*6.283+ie.flapPh,_e=Math.sin(Ee);ie.m.uniforms.uArm.value=.13+.03*Math.sin(d*.7+J)+ye*.48*_e,ie.m.uniforms.uHand.value=-.22+ye*(.3*Math.sin(Ee-.7)-.05)}}let Ge=new Yt,et=new Ft({uniforms:{uSun:{value:new Y(.84,.24,.48).normalize()}},vertexShader:"varying vec3 vN, vV; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 uSun; varying vec3 vN, vV;
      void main(){ vec3 n = normalize(vN); float f = pow(1. - abs(dot(n, vV)), 2.);
        float spec = pow(max(dot(reflect(-uSun, n), vV), 0.), 40.);
        vec3 c = mix(vec3(.18, .36, .26), vec3(.55, .78, .62), f) + vec3(1., .97, .9) * spec * 1.4;
        gl_FragColor = vec4(c, .55 + .4 * f + spec);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1}),de=new Ie(new Wt(.038,.04,.17,14,1,!1),et),He=new Ie(new Wt(.016,.038,.045,14,1,!0),et);He.position.y=.1075;let Ne=new Ie(new Wt(.015,.016,.05,12,1,!0),et);Ne.position.y=.155;let ot=new Ie(new Wt(.0135,.0125,.03,10),new it({color:"#9a7350"}));ot.position.y=.185;let Oe=new Ie(new Wt(.018,.018,.12,10),new it({color:"#e8dcc0"}));Oe.position.y=0;let mt=new Ie(new Wt(.0195,.0195,.008,10),new it({color:"#a8423a"})),ut=new Yt;ut.add(Oe,mt,de,He,Ne,ot),ut.rotation.z=Math.PI/2-.12,Ge.add(ut);let At=Oi(`
    vec2 q = abs(p - .5) * 2.;
    float s = max(1. - smoothstep(.0, .08, q.y) * 1. - q.x, 0.) + max(1. - smoothstep(.0, .08, q.x) - q.y, 0.);
    o.a = clamp(s + (1. - smoothstep(.0, .35, length(q))) * .8, 0., 1.);
    o.rgb = vec3(1., .98, .9);`,{},{blending:kf}),ct=new Ie(new To(.4,.4),At);ct.visible=!1,Ge.scale.setScalar(2.6),e.add(Ge,ct),Ge.visible=!1;let xo=0,qt=`
    vec2 q = (p - .5) * 2.; float r = length(q * vec2(1., 2.6));
    float body = 1. - smoothstep(.30, .46, r);
    o.a = body * .34 * uAlpha; o.rgb = vec3(.10, .20, .17);`,ho=`
    vec2 q = (p - .5) * 2.; float r = length(q), an = atan(q.y, q.x);
    float rr = r + .006 * sin(an * 3. + uColor2.r * 30.) + .004 * sin(an * 5. - uColor2.r * 11.);
    float crest = exp(-pow((rr - .80) / .03, 2.)), trough = exp(-pow((rr - .73) / .04, 2.));
    o.a = (crest * .15 + trough * .12) * uAlpha * (1. - smoothstep(.92, 1., r));
    o.rgb = mix(vec3(.24, .31, .35), vec3(.86, .90, .92), crest / max(crest + trough, .001));`,Rr=[0,1].map(()=>{let K=Oi(ho);K.uniforms.uColor2.value.setRGB(a(),0,0);let J=new Ie(new To(1,1).rotateX(-Math.PI/2),K);return J.visible=!1,e.add(J),{r:J,m:K}}),Wo=Oi(qt),yo=new Ie(new To(2.2,2.2).rotateX(-Math.PI/2),Wo);yo.visible=!1,e.add(yo);let gn=null,ir=0,xa=A(5,10),ya=[-1e9,-1e9],wa=[new Le,new Le];function fi(K){gn=K,D.setRipples(K)}let ps=new Y(35,qn,23);function gs(K){if(o||(xo+=K),o&&!Ge.userData.shown){Ge.visible=!1,ct.visible=!1,yo.visible=!1,Rr.forEach(so=>{so.r.visible=!1});return}let J=xo*.004,ie=ps.x+2*Math.sin(J*6.283)+.6*Math.sin(J*17.1),ye=ps.z+1.2*Math.sin(J*12.566+.7)+.4*Math.cos(J*23.3),Ee=2*6.283*Math.cos(J*6.283),_e=1.2*12.566*Math.cos(J*12.566+.7);Ge.visible=!0;let $e=2*Math.PI/5.2,Tt=2*Math.PI/2.3,Mt=2*Math.PI/3.7;if(Ge.position.set(ie,qn+.005+.01*Math.sin(d*$e)+.003*Math.sin(d*Tt+1),ye),Ge.rotation.set(.012*Math.sin(d*$e+1.4),Math.atan2(-_e,Ee)+.6*Math.sin(d*.05),.03*Math.sin(d*Mt+.5)),yo.visible=!0,yo.position.set(ie,qn+.006,ye),yo.rotation.y=Ge.rotation.y,Wo.uniforms.uAlpha.value=1,d>=xa&&(ir=1-ir,ya[ir]=d,xa=d+A(7,14),wa[ir].set(ie,ye),gn&&gn[4+ir].set(ie,ye,.5,.25)),gn)for(let so of[0,1]){let Vt=d-ya[so];Vt>4?gn[4+so].w=0:gn[4+so].z=.5+Vt}for(let so of[0,1]){let Vt=d-ya[so],Oo=Rr[so];if(Oo.r.visible=Vt>=0&&Vt<4,Oo.r.visible){let o0=.45+.42*Vt;Oo.r.position.set(wa[so].x,qn+.005,wa[so].y),Oo.r.scale.setScalar(o0/.8*2),Oo.m.uniforms.uAlpha.value=.6*Math.min(1,Vt*3)*(1-Vt/4)}}let wo=Math.max(0,Math.sin(d*.9))**24,Dt=t.position.distanceTo(Ge.position);ct.visible=wo>.02&&Dt<160,ct.visible&&(ct.position.copy(Ge.position).y+=.13,ct.quaternion.copy(t.quaternion),ct.scale.setScalar((.6+.4*wo)*Math.max(1,Dt/25)),At.uniforms.uAlpha.value=wo)}let zn=null,vs=!1;function Ea(){let K=t.position,J=(!o||vs)&&!re&&K.x>6&&K.x<39&&K.y<9&&Math.abs(K.z)<18;if(!zn&&J){let ie=H1(361),ye=[];for(let _e=0;_e<(s?44:92);_e++){let $e=12+17*ie(),Tt=15*ie()-8,Mt=n($e,Tt);Mt>.2&&ye.push($e,Mt+.33,Tt)}if(!ye.length)return;let Ee=new at;Ee.setAttribute("position",new ze(ye,3)),Ee.computeBoundingSphere(),Ee.boundingSphere.radius+=2.5,zn=new sA(Ee,new Ft({uniforms:{seconds:{value:d}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),zn.name="meadow_seeds",e.add(zn)}zn&&(zn.visible=J,zn.material.uniforms.seconds.value=d)}function xs(K){l.held||(l.clock.value=d%512,T(K),Q(),F(),l.show())}function Ai(K){o||(d+=K),Ea(),xs(K),ce(o?0:K),ue(),tt(),gs(K)}function ui(K,J){K==="seeds"?(vs=!0,Ea()):K==="butterflies"?b(J&&new Y(...J)):K==="bees"?R=!0:K==="settle"?m.forEach((ie,ye)=>{let Ee=u.filter(_e=>_e[3]>1)[ye*9+3];Ee&&(g=!0,ie.goal=new Y(...Ee),ie.pos.set(Ee[0],Ee[1]+.012,Ee[2]),ie.yaw=ye*2.1,v(ie,Ee),ie.sat=.001,ie.stay=1e6,ie.pos.y=Ee[1])}):K==="dragonflies"?L(J&&new Y(...J)):K==="fish"?X(J&&new Y(...J)):K==="leaf"?pe(J&&new Y(...J)):K==="flock"?Re():K==="bottle"&&(Ge.userData.shown=!0,J&&(xo=J[0]*250))}function bt(K){d+=K,Ea(),xs(K),ce(K),ue(),tt(),gs(0)}return{update:Ai,show:ui,step:bt,setRipples:fi,setQuiet:ee,setKeepOut(K){p=K},setPerches(K){u=K},insects:l,get t(){return d},leap:D,parts:{flies:m,darters:M,bees:I,fish:D.fish,leaves:$,flock:ge,bottle:Ge},get bottleAt(){return Ge.position.toArray().map(K=>+K.toFixed(2))}}}function L0(e,t){if(!t)return!1;let{x:n,y:o,z:s}=e.position,c=t(n,s);return c>.04&&o-c>.8&&o-c<4.4}var Is=new Y;function mg(e,t,n){let{x:o,y:s,z:c}=e;if(s<Math.max(.04,n(o,c))+.68)return!1;if(!t)return!0;let a=t.trunk;if(a&&Math.hypot(o-a.x,c-a.z)<(s>a.top-3?6.8:a.r+.35))return!1;for(let A of t.lines){let d=A.bx-A.ax,h=A.bz-A.az,f=Qt.clamp(((o-A.ax)*d+(c-A.az)*h)/(d*d+h*h||1),0,1);if(Math.hypot(o-A.ax-d*f,c-A.az-h*f)<A.r+.35)return!1}for(let{inv:A,bb:d}of t.boxes)if(Is.copy(e).applyMatrix4(A),Is.x>d.min.x&&Is.x<d.max.x&&Is.z>d.min.z&&Is.z<d.max.z)return!1;return!0}function P1(e,t,n,o,s){if(!L0(e,t))return null;let c=e.position,a=e.getWorldDirection(new Y);if(Math.abs(a.y)>.78)return null;let A=Qt.clamp(a.y*2.6,-.66,.52);a.setY(0).normalize();let d=new Y(-a.z,0,a.x),h=[[-9,9,2.2],[-4,6,.82],[-1.4,4,.18],[.32,3.2,-.15],[2.45,1.7,.13],[3,-.4,.69],[1.7,-2.6,.94],[-1.6,-2.8,.51],[-3,.2,-.04],[-2.3,2.6,-.4],[.15,3.8,.03],[2.5,4.6,.88],[5.7,6.5,2.1],[13,15,4.6]],f=[[-8,.5,2.1],[-5,3.4,.85],...h.slice(2,12),[5.4,4.6,2.1],[9,1,3.8]],i=[[-6,8,1.7],[-2.3,5.2,.54],[0,3.3,-.08],[2.8,3.5,.21],[3.6,5,.91],[2.4,6.4,.69],[.15,5.6,-.4],[-2.8,5.2,.15],[-8,10,3.3]];for(let l of[h,f,i])for(let m of[o,-o]){let u=l.map(([E,b,r])=>c.clone().addScaledVector(a,b*s).addScaledVector(d,E*m*s).setY(c.y+A+r)),x=new lA(u),p=x.getLength(),w=Math.ceil(p/.22),B=!0,g=new Y;for(let E=0;E<=w;E++)if(x.getPointAt(E/w,g),g.distanceTo(c)<2.25||!mg(g,n,t)){B=!1;break}if(B)return{curve:x,length:p,kind:l===i?"skim":"orbit"}}return null}function G1(e,t){let n=[],o=[],s=new Y,c=l=>.6436*(l.x+1.75)-.7654*(l.z+4.387),a=-1/0;if(e.traverse(l=>{if(!l.isMesh||!l.geometry.attributes.position?.array)return;let m=l.material?.name||"";if(m===t.materials.roofPaint1||m===t.materials.roofPaint2){l.updateWorldMatrix(!0,!1);let u=l.geometry.attributes.position,x=l.matrixWorld,p=x.elements,w=p[1]===0&&p[9]===0;if(n.push({p:u,world:x,upright:w}),w)for(let B=0;B<u.count;B++)a=Math.max(a,u.getY(B)*p[5]+p[13]);else for(let B=0;B<u.count;B++)a=Math.max(a,s.fromBufferAttribute(u,B).applyMatrix4(x).y)}else m.startsWith(t.prefixes.houseChimney)&&(l.updateWorldMatrix(!0,!1),o.push(c(new pt().setFromObject(l).getCenter(s))))}),!Number.isFinite(a))return null;let A=[],d=[],h=a-.08,f=1/0,i=-1/0;for(let{p:l,world:m,upright:u}of n){let x=m.elements;for(let p=0;p<l.count;p++){if(u&&l.getY(p)*x[5]+x[13]<=h||(s.fromBufferAttribute(l,p).applyMatrix4(m),s.y<=h))continue;let w=c(s);A.push({x:s.x,y:s.y,z:s.z,a:w}),f=Math.min(f,w),i=Math.max(i,w)}}for(let l=f+.8;l<=i-.8;l+=.3){if(o.some(p=>Math.abs(p-l)<1))continue;let m=new Y,u=0,x=-1/0;for(let p of A)Math.abs(p.a-l)>=.06||(m.add(p),x=Math.max(x,p.y),u++);u&&d.push(m.divideScalar(u).setY(x))}return{spots:d,yaw:Math.atan2(.7654,.6436)}}var pg=new Y(.84,.24,.485).normalize(),Yr=1.9,Bn=(e,t,n)=>e+(t-e)*n,Ct=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)},gg=`varying vec3 vN, vL, vW; varying vec2 vUv;
  void main(){ vL = position; vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,vg=`uniform vec3 uKey, uCol, uCol2; uniform int uMode; uniform float uBlink; varying vec3 vN, vL, vW; varying vec2 vUv;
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
  }`;function Vn(e,t=0,n=e){return new Ft({uniforms:{uKey:{value:pg},uCol:{value:new ft(e)},uCol2:{value:new ft(n)},uMode:{value:t},uBlink:{value:0}},vertexShader:gg,fragmentShader:vg,side:lt})}function xg(){let e=[[0,-10,0,15],[9,-12,4,25],[16,-13,11,33],[23,-14,20,37],[29,-16,30,39],[35,-18,40,40],[41,-20,50,40],[47,-22,61,39],[53,-23,73,38],[59,-24,85,35],[65,-24,97,32],[72,-23,109,28],[79,-21,121,22],[88,-18,129,15],[97,-14,133,8],[106,-9,127,0],[113,-5,113,-5]],t=[0,.065,.22,.44,.68,.86,1,.86,.68,.44,.22,.065],n=[],o=[],s=[],c=t.length;for(let A=0;A<e.length-1;A++){let d=e[A],h=e[A+1],f=h[2]-d[2],i=h[3]-d[3],l=Math.hypot(f,i);for(let m of[0,.21,.54,.82,1]){let u=d[0]+m*(h[0]-d[0]),x=d[1]+m*(h[1]-d[1]),p=Math.sin(m*Math.PI),w=Ct(6,14,A),B=(1-p)*(.75+3.5*w),g=d[2]+m*f+B*i/l,E=d[3]+m*i-B*f/l,b=Math.min(1,(A+m)/2,(16-A-m)/1.5);for(let r=0;r<c;r++){let v=t[r],y=r<=c/2,I=Math.sin(Math.PI*v),C=(y?1:-1)*5.2*Math.sqrt(I)*(1-v)**2,Q=4.4*I+C+p*(.58+w*.41)*v,R=3.2*Math.sin(u*.042)-.034*u,T=Ct(.82,1,v)*(.5-m)*(.04+.21*w),M=n.length/3;if(n.push((u+(g-u)*v+f*T)*.001,(R+b*Q)*.001,(x+(E-x)*v+i*T)*.001),o.push(A+m,v),m>0){let S=r===c-1?M-r:M+1;s.push(M-c,S-c,M,M,S-c,S)}}}}let a=new at;return a.setAttribute("position",new ze(n,3)),a.setAttribute("uv",new ze(o,2)),a.setIndex(s),a.computeVertexNormals(),a.boundingSphere=new Zt(new Y,.16),a}var yg=`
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
  }`;function wg(){let e=new To(1,1,16,5),t=e.attributes.position,n=e.attributes.uv;for(let o=0;o<t.count;o++){let s=2*n.getX(o)-1,c=n.getY(o),a=.051+.009*Math.abs(s)-.002*Math.cos(8*Math.PI*s);t.setXYZ(o,s*(.011+.011*c),.004*s*s-.003*c*(1-c),c*a)}return e.computeVertexNormals(),e}function Eg(){let e=[],t=[],n=[];for(let s of[-1,1])for(let c=0;c<=20;c++){let a=c/20,A=Math.sqrt(1-(2*a-1)**2)*(1.22-.71*a);for(let d=0;d<=10;d++){let h=d/5-1,f=-.032+.105*a,i=h*A*.68+.21-.24*a,l=Math.max(.035*Math.sqrt(Math.max(0,1-(f/.062)**2)),.028-.021*a*a)+.0048*A*(1-h*h);e.push(s*l*Math.cos(i),l*Math.sin(i),f),t.push(a,d/10);let m=t.length/2-1;c&&d&&n.push(m-12,m-1,m,m-12,m,m-11)}}let o=new at;return o.setAttribute("position",new ze(e,3)),o.setAttribute("uv",new ze(t,2)),o.setIndex(n),o.computeVertexNormals(),o}function U1({scene:e,camera:t,groundY:n,obstacles:o,visitsAllowed:s=()=>!0,still:c=!1,seed:a=Math.random()*1e9|0}){let A=a>>>0,d=()=>{A=A+1831565813>>>0;let ne=A;return ne=Math.imul(ne^ne>>>15,ne|1),ne^=ne+Math.imul(ne^ne>>>7,ne|61),((ne^ne>>>14)>>>0)/4294967296},h=(ne,ae)=>ne+(ae-ne)*d(),f="#f4b410",i="#ffe39b",l=new Yt,m=new Yt,u=new Yt,x=new Yt;l.add(m);let p=new Ie(new dr(1,28,20),Vn(f,1,i));p.scale.set(.034,.034,.062),m.add(p),m.position.set(0,.05,0),u.position.set(0,.028,-.048),m.add(u);let w=new Ie(new dr(1,24,18),Vn(f,2));w.scale.set(.028,.027,.03),u.add(w);let B=new Ie(new A0(.0095,.02,16),Vn("#e9ab88",6));B.rotation.x=-Math.PI/2,B.position.set(0,-.003,-.036),u.add(B);let g=[];for(let ne of[-1,1]){let ae=new Ie(new dr(.0063,18,14),Vn("#0b0908",5));ae.position.set(ne*.0205,.004,-.0148),u.add(ae),g.push(ae)}let E=new Ie(Eg(),Vn(f,7));m.add(E);let b=xg(),r=Vn(f,3),v=new vt;r.uniforms.uPose={value:v},r.vertexShader=yg;let y=[-1,1].map(ne=>{let ae=new Ie(b,r);return ae.position.set(ne*.016,.011,-.015),ae.scale.x=ne,m.add(ae),ae});x.position.set(0,.008,.05),m.add(x),x.add(new Ie(wg(),Vn("#111",4)));let I=Vn("#a98478"),C=new Wt(.0013,.0022,1,6).translate(0,.5,0).rotateX(-Math.PI/2),Q=Vn("#2a2220"),R=[-1,1].map(ne=>{let ae=new Ie(new Wt(.0024,.0028,.032,6),I);ae.position.set(ne*.012,.016,.002),l.add(ae);for(let[Ce,Se]of[[-.42,.017],[0,.02],[.42,.017],[Math.PI,.013]]){let Be=new Ie(C,I);Be.scale.set(1,1,Se),Be.position.set(0,-.0145,0),Be.rotation.set(0,Ce+ne*.08,0,"YXZ");let De=new Ie(new A0(.0011,.004,5).rotateX(-Math.PI/2-.35),Q);De.position.set(0,-2e-4,-1),De.scale.set(1,1,1/Se),Be.add(De),ae.add(Be)}return ae});l.scale.setScalar(Yr),l.visible=!1,e.add(l);function T(ne,ae,Ce=0){let Se=ae*ne,Be=Ct(-.28,.92,Ce)*ne;v.set(ne,Se,(-.13-.46*Ce-.17*ae)*ne,Be);for(let De of y)De.visible=ne>.002;E.scale.x=1-.32*Ct(.04,.61,ne),E.visible=ne<.65}let M=null,S=[],k=0;function _(ne){M={...ne,p:ne.c.clone()}}function L(ne,ae){S=ne.map(Ce=>Ce.clone().setY(Ce.y+F)),k=ae}let F=(.0022-.0015)*Yr+3e-4;function D(ne){let ae=M.bins.reduce((Se,Be)=>Math.abs(Be.a-ne)<Math.abs(Se.a-ne)?Be:Se,M.bins[0]),Ce=Math.max(...M.bins.filter(Se=>Math.abs(Se.a-ae.a)<=.07).map(Se=>Se.y));return M.c.clone().addScaledVector(M.along,ae.a).addScaledVector(M.front,ae.f).setY(Ce+F)}let z=()=>{let ne=M.bins.map(ae=>ae.a);return[Math.min(...ne)+.15,Math.max(...ne)-.15]},N=0,P="away",H={},G=h(18,35),U=!1,W=new Y,V=new Y,j=(ne,ae,Ce,Se,Be)=>Be.set(0,0,0).addScaledVector(ne,(1-Se)*(1-Se)).addScaledVector(ae,2*Se*(1-Se)).addScaledVector(Ce,Se*Se),O=()=>Math.atan2(-M.front.x,-M.front.z);function X(ne,ae,Ce,Se,Be){let De=ae.clone().lerp(ne,.45);De.y=Math.max(ae.y,ne.y)+1,P="in",H={t0:N,fromYaw:H.yaw,look:H.look,tilt:H.tilt,dur:Be,from:ne.clone(),ctrl:De,spot:ae,yaw:Ce,where:Se,crouch:Se==="roof"?.22:0},l.visible=!0}function re(){if(!M)return!1;let[ne,ae]=z(),Ce=D(h(ne,ae)),Se=M.front.clone().applyAxisAngle(new Y(0,1,0),h(-1.2,1.2)),Be=Ce.clone().addScaledVector(Se,h(14,20));return Be.y+=h(3,6),X(Be,Ce,O()+h(-.6,.6),"bench",h(2.6,3.4)),!0}function ee(ne,ae,Ce){P="perch",H={t0:N,dur:Ce==="roof"?h(120,240):h(9,16),spot:ne.clone(),yaw:ae,where:Ce,hop:null,nextAct:N+h(.4,1),look:0,lookTo:0,tailK:0,tilt:0,tiltTo:0}}function ce(){let ne=S[Math.floor(d()*S.length)].clone();X(H.spot,ne,k+(d()<.5?0:Math.PI)+h(-.4,.4),"roof",h(2.4,3))}function te(){let ne=H.spot.clone().sub(t.position).setY(0).normalize().applyAxisAngle(new Y(0,1,0),h(-.8,.8)),ae=H.spot.clone().addScaledVector(ne,h(24,32));ae.y+=h(5,9);let Ce=H.spot.clone().lerp(ae,.35);Ce.y=H.spot.y+.6,P="out",H={t0:N,fromYaw:H.yaw,look:H.look,tilt:H.tilt,dur:h(2.8,3.6),from:H.spot.clone(),ctrl:Ce,to:ae,crouch:.22}}function $(ne){let ae=ne/H.crouch;m.rotation.z=0;let Se=Math.atan2(H.from.x-H.ctrl.x,H.from.z-H.ctrl.z)-H.fromYaw;l.rotation.y=H.fromYaw+Math.atan2(Math.sin(Se),Math.cos(Se))*Ct(0,1,ae),l.position.copy(H.from);for(let Be of R)Be.visible=!0;l.position.y-=.02*Math.sin(ae*Math.PI),m.rotation.set(.42-.35*ae,0,0),u.rotation.set(-.38*(1-ae),H.look*(1-ae),H.tilt*(1-ae)),x.rotation.set(-.05+.1*ae,0,0),T(.55*ae,.65*ae)}function Z(ne,ae,Ce,Se){let Be=(ne+.12)%.62,De=ne*Math.PI*2*5/.62+.82,oe=Ct(0,.12,Be)*(1-Ct(.414,.55,Be)),ve=H.crouch?1-Ct(0,.065,ne):0,Ae=Se?Ct(.825,.91,ae):0,Me=Se?Ct(.94,1,ae):0,q=(ne-.825*H.dur)*30,fe=Bn(Bn(Math.sin(De),.65,ve),.56+.43*Math.sin(q),Ae),be=Bn(Math.cos(De),.43*Math.cos(q),Ae)*(1-ve),Re=Bn(Bn(oe,.55,ve),1,Ae)*(1-Me),Qe=P==="visit"?Ct(.18,.235,ae)*(1-Ct(.28,.335,ae)):0;T(Bn(Re,.94,Qe),Bn(fe,.21,Qe),be*(1-Qe));let tt=.05*Math.sin(2*Math.PI*Be/.62-.78);if(l.position.y+=tt*(1-Ae)*Ct(0,.1,ne),Ce.lengthSq()>1e-10&&(l.rotation.y=Math.atan2(-Ce.x,-Ce.z)),Ae){let et=H.yaw-l.rotation.y;l.rotation.y+=Math.atan2(Math.sin(et),Math.cos(et))*Ct(.845,.984,ae)}let Ge=Bn(.05-.13*(1-oe),.86-.44*Me,Ae);m.rotation.set(Ge,0,0),x.rotation.set(Bn(.05,.33-.38*Me,Ae),0,0),x.scale.x=1+.43*Ae*(1-Me);for(let et of R)et.visible=Se&&ae>.902;u.rotation.set((-.65+.27*Me)*Ae,0,0)}let pe=7,ue=0,le=new Y,me=new Y,he=new Y;function Te(){let ne=P1(t,n,o,d()<.5?1:-1,h(.93,1.13));return ne?(P="visit",H={...ne,t0:N,dur:ne.length/h(4.7,5.7),dodge:0},l.visible=!0,!0):!1}function Fe(ne,ae){let Ce=Math.min(1,ne/H.dur),Se=H.curve,Be=Ce+.034*Math.sin(4*Math.PI*Ce);Se.getPointAt(Be,l.position),Se.getPointAt(Math.max(0,Be-.018),le),Se.getPointAt(Math.min(1,Be+.018),me),V.subVectors(me,le).normalize(),le.subVectors(l.position,le).normalize(),me.sub(l.position).normalize();let De=Qt.clamp(2.3*(le.z*me.x-le.x*me.z),-.8,.8),oe=Math.hypot(t.position.x-l.position.x,t.position.z-l.position.z),ve=(1-Ct(.9,2.3,oe))*Math.max(0,t.position.y+1.7-l.position.y);H.dodge+=(Math.min(2.6,ve)-H.dodge)*(1-Math.exp(-ae*9)),l.position.y+=H.dodge,Z(ne,Ce,V,!1);let Ae=De*Ct(0,.08,Ce)*(1-Ct(.88,1,Ce));m.rotation.z=Ae,m.rotation.x+=Math.asin(Qt.clamp(V.y,-.65,.65))*.81,x.rotation.y=.27*Ae,x.scale.x=1+.42*Math.abs(Ae);let Me=(1-Ct(3,6,oe))*Ct(0,.7,ne);he.subVectors(t.position,l.position).normalize(),u.rotation.y=.76*Me*(V.z*he.x-V.x*he.z),u.rotation.z=-Ae*.71,u.rotation.x=-.22*V.y+Me*.33*he.y,l.scale.setScalar(Yr*Ct(0,.075,Ce)*(1-Ct(.9,1,Ce))),Ce>=1&&(l.visible=!1,l.scale.setScalar(Yr),P="away",G=N+h(8,17),pe=N+h(50,90))}function ke(ne){if(c||(N+=ne),c&&!U){l.visible=!1;return}if(P==="away"){if(!c&&M&&N>=pe&&N>=ue&&s()&&(ue=N+3,Te())){Fe(0,0);return}!c&&N>=G&&!re()&&(G=N+10);return}let ae=N-H.t0,Ce=(ae+.13*Math.sin(.83*ae))%4.7,Se=P==="perch"?Ct(2.33,2.4,Ce)*(1-Ct(2.4,2.51,Ce)):0;w.material.uniforms.uBlink.value=Se;for(let Be of g)Be.scale.y=1-.85*Se;if(P==="visit"){Fe(ae,ne);return}if(P==="in"){if(ae<H.crouch){$(ae);return}let Be=Math.min(1,(ae-H.crouch)/H.dur),De=1-Math.pow(1-Be,1.6);j(H.from,H.ctrl,H.spot,De,W),j(H.from,H.ctrl,H.spot,Math.min(1,De+.02),V),V.sub(W),l.position.copy(W),Z(ae-H.crouch,Be,V,!0),Be>=1&&ee(H.spot,H.yaw,H.where);return}if(P==="perch"){if(x.scale.x=1,R.forEach(Ae=>{Ae.visible=!0}),N>=H.nextAct){let Ae=d();if(Ae<.45)H.lookTo=h(-1,1);else if(Ae<.62)H.tiltTo=h(-.45,.45);else if(Ae<.85&&!H.hop)if(H.where==="bench"){let Me=H.spot.clone().sub(M.c).dot(M.along)+h(.1,.22)*(d()<.5?-1:1),[q,fe]=z();Me>q&&Me<fe&&(H.hop={t0:N,from:H.spot.clone(),to:D(Me),turn:d()<.3?Math.PI*(d()<.5?1:-1)*.5:0})}else H.hop={t0:N,from:H.spot.clone(),to:H.spot.clone(),turn:Math.PI*(d()<.5?1:-1)*h(.3,1)};else H.tailK=1;H.nextAct=N+h(.35,1.4)}H.look+=(H.lookTo-H.look)*Math.min(1,ne*14),H.tilt+=(H.tiltTo-H.tilt)*Math.min(1,ne*10),H.tailK=Math.max(0,H.tailK-ne*5);let Be=0,De=0;if(H.hop){let Ae=(N-H.hop.t0)/.24;Ae>=1?(H.spot.copy(H.hop.to),H.yaw+=H.hop.turn,H.hop=null):(l.position.lerpVectors(H.hop.from,H.hop.to,Ae),Be=.05*Math.sin(Ae*Math.PI),De=.35*Math.sin(Ae*Math.PI),l.rotation.y=H.yaw+H.hop.turn*Ae)}if(H.hop||(l.position.copy(H.spot),l.rotation.y=H.yaw),l.position.y+=Be,m.position.y=.05+.003*Math.sin(N*2.2),T(De,.3*De),m.rotation.set(.42+.03*Math.sin(N*2.2),0,0),u.rotation.set(-.38+.05*Math.sin(N*1.3),H.look,H.tilt),x.rotation.set(-.05-.45*Math.sin(H.tailK*Math.PI),0,0),!H.hop){let Ae=ae%8.4,Me=(tt,Ge)=>1-Ct(0,Ge,Math.abs(Ae-tt)),q=Me(1.28,.19)+.81*Me(1.69,.16),fe=Ct(1.9,2.24,Ae)*(1-Ct(3.23,3.61,Ae)),be=Me(5.28,.45),Re=fe*(1-Ct(3,14,t.position.distanceTo(H.spot)));he.subVectors(t.position,l.position).normalize();let Qe=Math.atan2(-he.x,-he.z)-H.yaw;m.rotation.x-=.91*q,m.position.y-=.01*q,u.rotation.x-=.36*q,u.rotation.y=Bn(u.rotation.y,Qt.clamp(Math.atan2(Math.sin(Qe),Math.cos(Qe)),-1,1),Re),u.rotation.z+=.32*fe,x.rotation.x-=.31*q,m.rotation.z=.095*be*Math.sin(Ae*41),be&&T(be*(.27+.095*Math.sin(Ae*38)),.44)}let oe=t.position.distanceTo(H.spot)<(H.where==="roof"?9:3.2),ve=H.where==="roof"&&ae>14&&N>pe&&s()&&L0(t,n);!c&&!H.hop&&(ae>H.dur||oe||ve)&&(H.where==="bench"&&S.length?ce():te());return}if(P==="out"){if(ae<H.crouch){$(ae);return}let Be=Math.min(1,(ae-H.crouch)/H.dur),De=Math.pow(Be,1.3);j(H.from,H.ctrl,H.to,De,W),j(H.from,H.ctrl,H.to,Math.min(1,De+.02),V),V.sub(W),l.position.copy(W),Z(ae-H.crouch,Be,V,!1),l.scale.setScalar(Yr*Math.min(1,(1-Be)*6)),Be>=1&&(P="away",l.visible=!1,l.scale.setScalar(Yr),G=N+h(45,110),ue=N+5)}}function se(ne="perch",ae=0){if(U=!0,l.visible=!0,l.scale.setScalar(Yr),ne==="visit")return Te()?(H.t0=N-ae*H.dur,ke(0),!0):(l.visible=!1,P="away",!1);M&&(ne==="in"?(re(),H.t0=N-ae*H.dur):ne==="roof"&&S.length?(ee(S[Math.floor(S.length/2)],k,"roof"),H.dur=1e9):ne==="toroof"?(ee(D(0),O()-.5,"bench"),ce(),H.t0=N-ae*(H.dur+H.crouch)):(ee(D(0),O()-.5,"bench"),H.dur=1e9),ke(0))}function ge(ne){N+=ne,ke(0)}return{update:ke,show:se,step:ge,setPerch:_,setRoof:L,root:l,get state(){return P},get where(){return P==="away"?void 0:H.where||H.kind},get roofSpots(){return S}}}var W1=`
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
`;function qi(e,t){let[n,o]=t.transition,s=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*s*s*(3-2*s))}function bg(e,t,n){let o=n.originalGround,s=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),c=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),a=Math.min(o.N-2,Math.floor(s)),A=Math.min(o.N-2,Math.floor(c)),d=s-a,h=c-A,f=o.h[A*o.N+a],i=o.h[A*o.N+a+1],l=o.h[(A+1)*o.N+a],m=o.h[(A+1)*o.N+a+1];return(f+(i-f)*d)*(1-h)+(l+(m-l)*d)*h}function O1(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[c,a]of Object.entries(n.offsets)){let A=e.getObjectByName(c);if(!A)throw Error("Missing grounded landmark: "+c);let d=new t.Vector3(0,a,0);if(A.parent){let h=A.parent.matrixWorld.clone().invert();d.applyMatrix3(new t.Matrix3().setFromMatrix4(h))}A.position.add(d),c==="WEB_HM_tree_og"&&A.traverse(h=>{if(h.isMesh)for(let f of["_broot","_sroot","_leaf_pivot"]){let i=h.geometry.attributes[f];if(i){for(let l=0;l<i.count;l++)i.setY(l,i.getY(l)+a);i.needsUpdate=!0}}})}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let s=new t.Vector3;o.traverse(c=>{if(!c.isMesh)return;let a=c.material.name==="WEB_island_mat",A=c.matrixWorld.clone().invert(),d=c.geometry.attributes.position;for(let h=0;h<d.count;h++){if(s.fromBufferAttribute(d,h).applyMatrix4(c.matrixWorld),a)s.y=qi(s.y,n);else{let f=bg(s.x,s.z,n);s.y+=qi(f,n)-f}s.applyMatrix4(A),d.setXYZ(h,s.x,s.y,s.z)}d.needsUpdate=!0,a&&c.geometry.computeVertexNormals(),c.geometry.computeBoundingBox(),c.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function q1(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let n=366,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function s(A,d,h,f,i,l){t.beginPath(),t.moveTo(A,d),t.lineTo(h,f),t.lineWidth=i,t.strokeStyle=l,t.stroke()}function c(A,d,h,f,i){let l=Math.hypot(h-A,f-d),m=(o()-.5)*i*.79;t.save(),t.translate(A,d),t.rotate(Math.atan2(f-d,h-A));let u=p=>m*4*p*(1-p),x=47+o()*24;for(let p of[-1,1]){let w=p<0?1.21:.85,B=i*(.84+.26*o()),g=r=>B*Math.pow(Math.sin(Math.PI*r),.69)*(1.19-.46*r);t.beginPath(),t.moveTo(0,0);for(let r=1;r<=20;r++){let v=r/20;t.lineTo(v*l,u(v)+p*g(v)*(r%2?.91+o()*.075:1))}t.quadraticCurveTo(l*.5,m*2,-1,0);let E=t.createLinearGradient(0,0,l,0),b=(r,v,y)=>"rgb("+x*w*r+","+x*w*v+","+x*w*y+")";E.addColorStop(0,b(1.34,1.96,1.05)),E.addColorStop(.56,b(1.9,2.36,1.09)),E.addColorStop(1,b(2.55,2.78,1.23)),t.fillStyle=E,t.fill(),t.save(),t.clip();for(let r=0;r<17;r++){let v=o()*.8,y=p*i*o()*.8;s(v*l,u(v)+y,(v+.25)*l,u(v+.25)+y+p*i*.4,.8+o()*5,r%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let r=1;r<5;r++){let v=r*.15;t.beginPath(),t.moveTo(v*l,u(v)),t.quadraticCurveTo((v+.073)*l,u(v)+p*g(v)*.65,(v+.26)*l,u(v+.26)+p*g(v+.26)),t.lineWidth=.93,t.strokeStyle=p>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(l*.5,m*2,l*.88,u(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let A=0;A<16;A++){t.save(),t.translate(A%4*192,Math.floor(A/4)*192);let d=(o()-.5)*29,h=A%3===0?2:3,f=i=>96+d*Math.sin((186-i)*.018);for(let i=186;i>83;i-=4)s(f(i),i,f(i-4),i-4,2.9,"#826533");for(let i=0;i<h;i++)for(let l of[-1,1]){let m=163-65*i/(h-1)-o()*16;c(f(m),m,96+l*(70+o()*14-10*i),m-18-o()*30-10*i,15+o()*8)}c(f(87),87,67+o()*58,7+o()*9,18+o()*8),t.restore()}let a=new xi(e);return a.anisotropy=2,a.flipY=!1,a.colorSpace=mo,a.userData.bled=!0,a}var V1=`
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
`;var{sin:qa,cos:Va,PI:F0,abs:K1,max:Cs,sqrt:Y1}=Math,Bg=2*F0,H0=(e,t=.04)=>.5*(e+Y1(e*e+t));function Vi({lobes:e,deep:t,lean:n=0,off:o,big:s}){let c=s?[0,1,2,3].map(a=>{let A=e[0]+a*1.62+.5*qa(e[1]+a*2),d=a?.16+.34*K1(qa(e[2]+a*1.7)):.93,h=Y1(1-d*d);return[h*Va(A),d,h*qa(A),(a?.84:.93)+.08*qa(e[1]*3+a*2.3)]}):[];return(a,A)=>{let d=Va(A),h=qa(A),f=s?.86:.92,i=Cs(0,d)**f,l=1+t[0]*.7*Va(2*a+e[0])+.5*t[1]*Va(3*a+e[1]+h)+(s?t[2]*.5*Va(5*a+e[2]+2*h):0),m=i*Va(a)*l+o[0]*.6*Cs(0,h)*(1-Cs(0,h)**3),u=Math.sign(h)*K1(h)**f,x=i*qa(a)*l+o[1]*.6*Cs(0,h)*(1-Cs(0,h)**3);for(let[p,w,B,g]of c){let E=H0(m*p+u*w+x*B-g)*.8;m-=p*E,u-=w*E,x-=B*E}return[m,u*(1+n*m*.55),x]}}function Ki(e,t,n,o,s,c,a=1){let A=(f,i,l)=>s(...e(f,i),l);for(let f=0;f<n;f++)for(let i=0;i<t;i++)A((i+f%2*.5)/t*Bg,-.34+(F0/2+.34)*(f/n)**a,f);A(0,F0/2,n);for(let f=0;f+1<n;f++)for(let i=0;i<t;i++){let l=(i+1)%t,m=o+f*t;f%2?c.push(m+i,m+t+i,m+t+l,m+i,m+t+l,m+l):c.push(m+i,m+t+i,m+l,m+l,m+t+i,m+t+l)}let d=o+(n-1)*t,h=o+n*t;for(let f=0;f<t;f++)c.push(d+f,h,d+(f+1)%t)}var Ka=`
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
`;var Ig=(e,t,n)=>Math.max(t,Math.min(n,e)),Yi=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function j1(e,t,n,o,[s,c,a],A,d,h){let f=Math.max(s,a),i=f>.23?26:f>.1?16:8,l=f>.23?9:f>.1?6:4,m=[];for(let p=0;p<6;p++){let w=It*(p+.7*Yi(d,p))/5,B=p===5?.95:.08+.5*Yi(d,p+11),g=Math.sqrt(1-B*B);m.push([xe(g*Math.cos(w),B,g*Math.sin(w)),p===5?.76+.1*Yi(d,31):.74+.16*Yi(d,p+23)+.36*(B-.08)])}let u=xe(0,0,0);return{start:e.grid(l,i,(p,w)=>{let B=-p*It,g=-.52+w*(Math.PI/2+.52);u.set(Math.cos(g)*Math.cos(B),Math.sin(g),Math.cos(g)*Math.sin(B)),u.multiplyScalar(1+.045*Math.sin(2*B+d)+.03*Math.sin(3*B+2.3*d));for(let[b,r]of m)u.addScaledVector(b,-.86*H0(u.dot(b)-r,.024));let E=xe(t+u.x*s,n+u.y*c,o+u.z*a);e.point(E,A,.58+.42*Ig(h(E)/(.05+.24*f),0,1))}),cols:i,rows:l}}function J1(e,t){let n=e.attributes.normal,o=xe(0,0,0),s=xe(0,0,0),c=a=>{o.set(0,0,0);for(let A of a)o.add(s.fromBufferAttribute(n,A));o.normalize();for(let A of a)n.setXYZ(A,o.x,o.y,o.z)};for(let{start:a,cols:A,rows:d}of t){for(let h=0;h<d;h++)c([a+h*(A+1),a+h*(A+1)+A]);c(Array.from({length:A+1},(h,f)=>a+d*(A+1)+f))}}var X1=xn+`varying float vStone; uniform float bankTime;
`+Ka,$1=e=>`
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
  }`,Z1=`
  if(vStone>.5){
    vec3 sn=normalize(vSceneNormal);
    float sun=sceneFacing(sn,sceneKey)*sceneVisibility;

    outgoingLight*=mix(vec3(.70,.76,.90),vec3(1.26,1.15,.98),smoothstep(.06,.72,.74*sun+.34*max(sn.y,0.)));
  }`;function eu(e,t,n,o,s){let c=Nr(),a=[],A=661,d=()=>(A=A*16807%2147483647)/2147483647,h=(p,w)=>t(e.x+p,e.z+w);function f(p,w,B){let g=h(p,w)-B*.18,E=[11377027,8685185,7240060,12431511,7895157,9668989],b=B*(.8+.6*d()),r=E[Math.floor(d()*6)];a.push(j1(c,p,g,w,[B*1.15,B*.76,b],r,a.length,v=>v.y-h(v.x,v.z)))}for(let p of[-1,1]){for(let w=0;w<72;w++){let B=p*(.54+d()**.65*4.3),g=1.55+d()*2.2-.07*B*B,E=(.045+d()**3*.42)*Math.min(1,Math.abs(B)*.68),b=h(g,B)-n;w%3===0&&b<.05&&b>-.22&&f(g,B,E)}A=p<0?1887925979:1140348009}for(let p=0;p<48;p++){let w=-1.5+d()*3.6,B=(d()-.5)*1.6,g=.024+d()*.052;(w>-.45||B>.06)&&w>1.6&&h(w,B)-n<.05&&f(w,B,g)}let i=c.finish("East bank");J1(i.geometry,a),i.position.set(e.x,0,e.z);let l=i.material;o(l);let m=l.onBeforeCompile,u=l.customProgramCacheKey.bind(l),x=new Float32Array(i.geometry.attributes.position.count);return a.forEach(({start:p,cols:w,rows:B},g)=>x.fill(-1-g/256,p,p+(B+1)*(w+1))),i.geometry.setAttribute("laid",new Ue(x,1)),l.onBeforeCompile=(p,w)=>{m.call(l,p,w),p.uniforms.bankTime=s,p.uniforms.uGardenBrush=Ao(),p.fragmentShader=p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
      ${$1(n)}`),p.fragmentShader=X1+p.fragmentShader,p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`
      ${Z1}
      float haze=smoothstep(32.,78.,distance(cameraPosition,vSceneWorld));
      outgoingLight=mix(outgoingLight,min(outgoingLight,vStone>.5?vec3(.150,.134,.130):vec3(.32,.33,.19)),haze);
      #include <opaque_fragment>`),p.vertexShader=`attribute float laid; varying float vStone;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vStone=max(0.,-laid);
      `)},l.customProgramCacheKey=()=>u()+"-stones",i}var Cg=`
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
`,Ko={f:-1.21,r:-.865,halfF:.568,halfR:.824};function tu(e,t,n,o){let s=Nr({lod:!0}),{sin:c,cos:a,hypot:A}=Math,d=(D,z)=>t(e.x+D,e.z+z),h=[-1.435,-.37],f=[-.94,-.3],i=(D,z)=>d(D,z)+.024+.004*c(25*D+10*z)+.005*c(16*z-9*D)+.003*a(39*z+D);function l(D,z){let N=Ko.f+Ko.halfF*(2*z-1)+.03*(2*D-1)+.014*c(D*13+z*4),P=Ko.r+Ko.halfR*(2*D-1)-.03*(2*z-1)+.012*c(17*z+D*3);return xe(N,i(N,P),P)}let m=[];s.grid(24,36,(D,z)=>{let N=l(D,z),P=N.x,H=N.z,G=(W,V,j)=>Math.max(0,Math.min(1,(j-A(P-W,H-V))/(.39*j))),U=.48*G(...h,.29)+.54*G(...f,.117)+.47*G(n.kit.f,n.kit.r-.095,.37)+.6*G(-1.405,-.89,.187);s.point(N,16048049,(1-U)*(.91+.07*c(24*P+H*12)+.04*c(22*H-5*P))),m.push(D,z)});for(let D of[0,1])for(let z=0;z<49;z++){let N=l((z+.5)/49,D),P=(2*D-1)*(.043+.013*c(z*17));s.grid(2,1,(H,G)=>{let U=N.x+G*P,W=N.z+(H-.5)*.017+.01*c(z)*G;s.point(xe(U,i(U,W)-.012*G,W),z%3?14796439:12878945,1-.23*G)})}function u(D,z){let N=-.103+.62*D+.017*c(z*5.2+D*3),P=(z-.5)*4.14+.053*a(D*12),H=Math.max(0,Math.abs(P)-1.57),G=.008*c(25*D+z*4)+.004*a(53*D-z*9),U=.253+.117*N*N+G,W=.272+.148*N*N+G,V=c(Math.max(-1.57,Math.min(1.57,P)))*(U+.034*H),j=n.log.axisY+W*a(P)+N*Math.tan(n.log.pitch);return xe(V,j,N)}let x=[],p=s.grid(36,32,(D,z,N,P)=>{let H=Math.min(P,36-P),G=Math.min(N,32-N),U=H===2||G===2?16771253:H===4?14722638:G<2||H<2?3761253:5344144;s.point(u(D,z),U,.81+.18*a((z-.5)*4.14)+.096*c(D*25+4*z)+.048*a(D*76))});for(let D=0;D<=36;D++)for(let z=0;z<=32;z++)x[p+D*33+z]=[z/32-3,D/36];for(let D of[0,1])for(let z=0;z<30;z++){let N=u((z+.5)/30,D);s.grid(2,1,(P,H)=>{s.point(N.clone().add(xe(.008*H*a(z),-H*(.041+.01*c(z*5)),.012*(P-.5)+.008*c(z)*H)),z%3?15125917:8432293,.88-.2*H)})}let[w,B]=h,g=i(w,B),E=(d(w+.18,B)-d(w-.18,B))/.36,b=(d(w,B+.18)-d(w,B-.18))/.36;function r(D,z,N){let P=z*a(D),H=z*1.065*c(D);return xe(w+P,g+N+P*E+H*b,B+H)}s.grid(16,40,(D,z,N,P)=>{let H=It*D,G=.233*z*(1+.029*c(3*H)+.016*a(5*H)),U=.016+z*z*(.023+.019*c(2*H+.6)+.017*c(H*3));s.point(r(H,G,U),P===16?13080658:15779444,(P%2?.84:1)*(.88+.08*c(11*H)+.13*z)),x[s.mark().vertex-1]=[.233*z-9,1.2*D]});let v=[[.119,.019],[.12,.032],[.116,.064],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],y=0;s.grid(v.length-1,36,(D,z,N,P)=>{let[H,G]=v[P],U=-It*D;!N&&P&&(y+=A(H-v[P-1][0],G-v[P-1][1]));let W=s.point(r(U,H*(1+.027*c(3*U)),G+.003*a(2*U)),P===1||P===2?9913399:15251816,.89+.085*c(U*19)+.08*a(U*5)+.1*z);P>2&&(x[W]=[y-8.7,1.2*D])});for(let D of[-1,1])s.grid(7,2,(z,N)=>{let P=2.53+D*N*.42;s.point(r(P,.115+.021*(z-.5)+.062*N,.061-.017*N+.009*c(5*N)),11227201,.9+.17*c(N*4))});let[I,C]=f,Q=i(I,C)-.003,R=[[.046,0],[.054,.009],[.06,.108],[.062,.111],[.061,.116],[.056,.116],[.055,.094],[.052,.091],[0,.091]];s.grid(R.length-1,24,(D,z,N,P)=>{let[H,G]=R[P],U=-It*D;s.point(xe(I+H*a(U),Q+G,C+H*c(U)),P>=7?9783584:P>=3&&P<=5?3431268:16773072,P<7?.94+.13*a(U)+.06*c(U):.72+.3*a(U))}),s.grid(12,7,(D,z)=>{let N=z*3.6-.24,P=D*It,H=.037+.009*a(P);s.point(xe(I+.009*c(P),Q+.057+H*a(N),C+.054+H*c(N)),16771013,.86+.16*a(P))}),Sg(s,n),Mg(s,n.kit,i,x);let T=-1.405,M=-.89;Qg(s,T,i(T,M)-.003,M);let S=s.finish("Tea on the fishing bank");S.position.set(e.x,0,e.z),S.castShadow=!0;let k=new Float32Array(S.geometry.attributes.position.count*2).fill(-1);k.set(m),x.forEach((D,z)=>k.set(D,2*z)),S.geometry.setAttribute("blanket",new Ue(k,2));let _=S.material;o(_);let L=_.onBeforeCompile,F=_.customProgramCacheKey.bind(_);return _.onBeforeCompile=(D,z)=>{L.call(_,D,z),D.uniforms.uTimber=bo(),D.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket;
`+D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket;`),D.fragmentShader=`varying vec2 vBlanket;
`+Vo+Cg+D.fragmentShader.replace("#include <color_fragment>",`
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
      }`)},_.customProgramCacheKey=()=>F()+"-blanket",S}function Sg(e,{net:t,log:n}){let{sin:o,cos:s}=Math,c=xe(s(t.up),o(t.up),0),a=xe(0,o(n.pitch),s(n.pitch));a.addScaledVector(c,-a.dot(c)).normalize();let A=c.clone().cross(a),d=xe(t.butt.f,t.butt.y,t.butt.r),h=l=>d.clone().addScaledVector(c,l);e.tube(d,h(t.handle+.045),.017,.012,9791547),e.tube(d,h(.23),.021,.02,6636586);for(let l of[.01,.215,.87,.925,.952])e.tube(h(l),h(l+.012),.022,.022,14265703);let f=t.hoop*.5,i=h(t.handle+f);e.grid(48,8,(l,m,u,x)=>{let p=It*m,w=It*l,B=f+.014*s(w),g=i.clone().addScaledVector(c,B*s(p)).addScaledVector(a,B*o(p)).addScaledVector(A,.014*o(w));e.point(g,x%4===0?15057795:10843200,.87+.21*o(w)+.08*s(3*w))});for(let l of[-1,1])for(let m=0;m<14;m++){let u=(m-6.5)/7,x=Math.sqrt(1-u*u);e.grid(16,1,(p,w)=>{let B=(2*w-1)*x,g=u+(p-.5)*.014,E=.218*(1-B*B-u*u),b=i.clone().addScaledVector(c,f*.7071*(B+g)).addScaledVector(a,f*.7071*(B-g)*l);b.y-=E,e.point(b,l===1?12098153:8874570,.94-.9*E)})}}function Mg(e,t,n,o){let{sin:s,cos:c}=Math,a=t.yaw+.27,A=t.f+.012,d=t.r-.095,h=n(A,d),f=(p,w,B)=>{let g=p*c(a)-B*s(a),E=p*s(a)+B*c(a);return xe(A+g,h+w+g*Math.tan(t.tiltF)+E*Math.tan(t.tiltR),d+E)},i=0;function l(p,w,B,g,E,b,r,v=0){let y=[],I=[g,E,b],C=I.indexOf(Math.max(g,E,b)),Q=r!==m&&++i;for(let R of[-.5,.5])for(let T of[-.5,.5])for(let M of[-.5,.5])y.push(f(p+R*g*c(v)-T*E*s(v),w+T*E*c(v)+R*g*s(v),B+M*b));for(let[R,T,M,S,k]of[[0,1,2,3,.82],[4,6,5,7,1],[0,2,4,6,.86],[1,5,3,7,1.05],[2,3,6,7,1.19],[0,4,1,5,.64]])e.face(...[R,T,M,S].map(_=>{let L=e.point(y[_],r,k),F=[_&4?.5:-.5,_&2?.5:-.5,_&1?.5:-.5].map((D,z)=>D*I[z]);return Q&&(o[L]=[F[C]-20-i*.37%5,F[0]+F[1]+F[2]-F[C]+i*.119]),L}))}let m=13542229,u=9852985,x=14064221;l(0,.078,0,.302,.16,.51,7357482),l(0,.164,0,.296,.013,.494,5321250);for(let p of[-1,1]){for(let w=0;w<3;w++)l(.15*p,.038+w*.07,0,.022,.068,.52,[9918519,11627583,11100219][w]);l(.15*p,.217,0,.025,.012,.524,x),l(0,.114,.255*p,.3,.212,.023,u),l(0,.217,.255*p,.3,.014,.025,x),l(.191,.362,p*.249,.041,.298,.028,x,-.23),l(-.163,.105,p*.218,.008,.193,.027,5850170);for(let w of[.038,.165])e.tube(f(-.166,w,p*.218),f(-.172,w,p*.218),.006,.006,m,6);l(.145,.22,.175*p,.038,.025,.056,m)}l(.202,.362,0,.024,.3,.518,u,-.23),l(.221,.508,0,.052,.02,.52,x,-.23),l(-.17,.169,0,.018,.061,.052,m),l(-.182,.173,0,.012,.023,.031,7755321),l(-.012,.2,.018,.276,.058,.013,x);for(let[p,w,B]of[[-.05,-.15,6585974],[.064,-.077,11765842]])for(let[g,E,b,r]of[[.171,.012,.059,x],[.183,.068,.048,B],[.251,.01,.059,x],[.261,.002,.013,5714463]])e.tube(f(p,g,w),f(p,g+E,w),b,b,r,12);for(let p=0;p<3;p++){let w=p*.075-.075;e.tube(f(w,.199,.056),f(w,.199,.216),.006,.006,x,5),e.tube(f(w,.199,.081),f(w,.199,.135),.009,.031,16178867),e.tube(f(w,.199,.135),f(w,.199,.173),.031,.008,p===1?14719551:12273200)}}function Qg(e,t,n,o){let{sin:s,cos:c}=Math,a=15785138,A=3693920,d=7619623,h=[[.09,0,A],[.117,.01,A],[.132,.036,a],[.139,.107,a],[.125,.172,a],[.096,.197,a],[.102,.201,A],[.101,.21,A],[.09,.216,a],[.062,.23,a],[0,.235,a]];e.grid(h.length-1,28,(f,i,l,m)=>{let[u,x,p]=h[m],w=-f*It;e.point(xe(t+u*c(w),n+x,o+u*s(w)),p,.91+.16*c(w)+.07*s(2*w))}),e.tube(xe(t,n+.228,o),xe(t,n+.256,o),.015,.019,d),e.blob(t,n+.261,o,.035,.015,.035,d),e.grid(12,12,(f,i)=>{let l=f*It,m=.052-.032*i+.006*i**12;e.point(xe(t-.091-.144*i+.69*m*s(l),n+.073+.13*i-.021*s(It*i)+.73*m*s(l),o+m*c(l)),i>.95?A:a,.92+.14*s(l))}),e.tube(xe(t-.235,n+.203,o),xe(t-.237,n+.205,o),.019,.019,3944484),e.grid(28,8,(f,i)=>{let l=Math.PI*i,m=It*f,u=i>.33&&i<.67,x=u?.017:.006;e.point(xe(t+c(m)*x,n+.15+(.209+x*s(m))*s(l),o+(.132+x*s(m))*c(l)),u?d:A,.91+.22*s(m))})}var uo={log:{len:1.44,r:.24,axisUp:.27,sink:.05},creel:{w:.5,d:.47},kit:{w:.62,d:.8},net:{hoop:.52,handle:.95,handleR:.014,rests:.62},rod:{len:2.6,butt:.12,rest:.62,hang:.32}},tn={creel:{f:-.05,r:-(uo.log.len/2+.4),yaw:.5},kit:{f:-1.05,r:-1.05,yaw:-.55}},N0=(e,t,n)=>Math.max(t,Math.min(n,e));function ou(e,t,n,o,s,c,a=.09){let A=Math.cos(o),d=Math.sin(o),h=[];for(let[x,p]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let w=x*c/2,B=p*s/2;h.push({lf:w,lr:B,g:e(t+w*A-B*d,n+w*d+B*A)})}let f=(h[1].g+h[2].g-(h[0].g+h[3].g))/(2*c),i=(h[2].g+h[3].g-(h[0].g+h[1].g))/(2*s),l=N0(Math.atan(f),-a,a),m=N0(Math.atan(i),-a,a),u=-1/0;for(let x of h)u=Math.max(u,x.g-(x.lf*Math.tan(l)+x.lr*Math.tan(m)));return{f:t,r:n,y:u,yaw:o,tiltF:l,tiltR:m}}function nu(e,t=.02){let n=uo.log,o={},s=(i,l)=>{let m=-1/0;for(let u=0;u<=8;u++){let x=i+(l-i)*u/8;m=Math.max(m,e(0,x))}return m},c=s(-n.len/2,0),a=s(0,n.len/2),A=c+n.axisUp-n.sink,d=a+n.axisUp-n.sink,h=Math.atan2(d-A,n.len/2),f=(A+d)/2;o.log={f:0,r:0,y:f-n.axisUp,pitch:h,axisY:f},o.seat={f:0,r:0,y:f+n.r},o.creel=ou(e,tn.creel.f,tn.creel.r,tn.creel.yaw,uo.creel.w,uo.creel.d),o.kit=ou(e,tn.kit.f,tn.kit.r,tn.kit.yaw,uo.kit.w,uo.kit.d);{let i=uo.net,l=-(n.len/2-i.hoop/2+.13),m=n.r+i.handleR,u=i.rests,x=Math.hypot(u,m),p=u,w=e(-p,l),B=f-w;for(let r=0;r<6;r++)p=Math.sqrt(Math.max(.01,x*x-B*B)),w=e(-p,l),B=f-w;let g=Math.atan2(B,p),E=Math.asin(N0(m/x,-1,1)),b=g+E;o.net={butt:{f:-p,r:l,y:w},up:b,toward:1,hoop:i.hoop,handle:i.handle,reach:u,contact:{f:-p+u*Math.cos(b),y:w+u*Math.sin(b)}}}{let i=uo.rod,l=.62,m={f:.35,r:l},u={f:1.4,r:l+.28},x=e(m.f,m.r),p=e(u.f,u.r),w={f:m.f-.05,r:m.r-.01,y:x+i.butt},B={f:u.f,r:u.r,y:p+i.rest},g=Math.hypot(B.f-w.f,B.r-w.r),E=B.y-w.y,b=Math.atan2(E,g),r=Math.atan2(B.r-w.r,B.f-w.f),v=Math.hypot(g,E)/i.len,y=C=>{let Q=C*i.len,R=Math.max(0,C-v),T=.06*R*R/(1-v)**2;return{f:w.f+Math.cos(b)*Math.cos(r)*Q,r:w.r+Math.cos(b)*Math.sin(r)*Q,y:w.y+Math.sin(b)*Q-T}};o.rod={butt:w,pitch:b,az:r,atRest:v,len:i.len,at:y,tip:y(1)},o.rests=[m,u].map((C,Q)=>{let R=Math.hypot(C.f-w.f,C.r-w.r)/Math.cos(b)/i.len,T=y(R),M=Q?p:x;return{f:T.f,r:T.r,g:M,u:R,h:T.y-M-(Q?.0105:.0155)}});let I=o.rod.tip;o.float={f:I.f,r:I.r,y:I.y-i.hang},o.line={pts:[I,{f:I.f,r:I.r,y:o.float.y+.14}]}}return o}var{sin:Bt,cos:io,PI:Io,min:Ms,max:Jr,abs:Qs}=Math,Yo=Io*2,In=(e,t,n)=>new Y(e,t,n),Ss=(e,t,n)=>e+(t-e)*n,jr=(e,t,n)=>{let o=Ms(1,Jr(0,(n-e)/(t-e)));return o*o*(3-2*o)},ru=0,au=1,ji=3,P0=4,Rg=5,su=6,G0=7,xr=uo.log.len/2,kg=uo.log.r,Tg=e=>-xr+.03+.014*Bt(2*e+.6)+.008*Bt(5*e+2),Dg=e=>xr-.026+.01*Bt(4*e)+.006*Bt(9*e+1);function iu(e,t){let n=Jr(0,io(t)),o=Jr(0,-io(t)),s=Jr(0,e),c=jr(2.35,2.05,Qs(t))*jr(-.2,-.12,e)*jr(.62,.56,e),a=1-.75*c,A=Jr(jr(-.012,.012,Tg(t)-e),jr(-.012,.012,e-Dg(t)));return kg+.01*s+.08*s*s+.014*n*jr(-.45,-.1,e)+.024*o*o-.01*A-.009*c*jr(.35,.9,Qs(t))+a*(.005*Bt(3*t+1.3+e*2.1)+.003*Bt(5*t-e*3.4)+(1-A)*.005*Bt(t*23+2.2*Bt(e*7+t*2))*(.4+.6*Bt(e*11+t*5)**2))}var U0={r:.24,rim:.375,lid:.05,stakes:28,rows:29},vr=e=>{let t=e/U0.rim;return Ss(.176,.214,t)+.064*Bt(Io*Ms(1,t**.8))**.9-.006};function zg(e){let t=Ei(),n=e.log.pitch,o=In(0,Bt(n),io(n)),s=In(0,io(n),-Bt(n)),c=In(0,e.log.axisY,0),a=(g,E,b)=>{let r=c.clone().addScaledVector(o,g).addScaledVector(s,b*io(E));return r.x+=b*Bt(E),[r.x,r.y,r.z]},A=e.creel,d=In(io(A.yaw),Math.tan(A.tiltF),Bt(A.yaw)).normalize(),h=In(-Bt(A.yaw),Math.tan(A.tiltR),io(A.yaw)).normalize(),f=h.clone().cross(d).normalize(),i=d.clone().cross(f).normalize(),l=i.clone().cross(f),m=(g,E,b)=>{let r=In(A.f,A.y,A.r).addScaledVector(i,E*io(g)).addScaledVector(f,b).addScaledVector(l,E*Bt(g));return[r.x,r.y,r.z]},u=Math.atan2(-l.x*.85-l.z*-.3,-i.x*.85-i.z*-.3),x=g=>{let E=(Q,R,T)=>{let M=t.count;return t.net(Q,R,T),M};t.id=0,E(g?40:8,g?68:16,(Q,R)=>{let T=Ss(-xr,xr,R),M=Q*Yo-Io;t.put(a(T,M,iu(T,M)),T,M,ru)});for(let Q of[-1,1])t.id=Q<0?0:1,t.net(g?3:1,g?48:16,(R,T)=>{let M=R*Yo*-Q-Io,S=iu(Q*xr,M)*T;t.put(a(Q*(xr+.0012*(1-T)*Bt(M*3)),M,S),S*Bt(M),S*io(M),au)});{let Q=[-.34,2.36,.19],R=In(...a(-.42,2.36,.6)).sub(In(...a(...Q))).normalize(),T=a(...Q),M=g?16:6;t.id=2,t.turned(T,[R.x,R.y,R.z],[[0,.06],[.045,.05],[.07,.041],[.11,.037],[.15,.036]],ru,M,S=>1+.05*Bt(3*S+1)),t.id=3,t.turned(T,[R.x,R.y,R.z],[[.15,.036],[.1515,.018],[.151,2e-4]],au+.5,M)}let{rim:v,stakes:y,rows:I}=U0;t.id=0,t.net(g?6:3,g?28:12,(Q,R)=>{let T=Ss(.004,v,R);t.put(m(-Q*Yo,vr(T)-.0085,T),Q,R,g?Rg:ji+.5)});let C=Q=>v+.01+U0.lid*(1-(Q/.222)**2);if(!g)t.net(3,12,(Q,R)=>{let T=.226*(1-R);t.put(m(-Q*Yo,T,C(T)),Q,R,ji+.5)});else{let Q=(v-.016)/I,R=2,T=2,M=(_,L,F,D,z,N)=>{t.id=_,t.net(R,D,(P,H)=>{let G=P*Yo,U=io(Io*(y*P+_)),W=(H-.5)*Io,[V,j,O,X]=F,re=N*U;t.put(m(-G,V(j)+(O?re+.0052*io(W):z*Bt(W)*.5),j+(O?Bt(W)*z*.56:0)+(O?0:re+.005*io(W))),P*V(j)*Yo,H,ji+.49*(.5+.5*U))})};for(let _=0;_<I;_++)M(_,0,[vr,.01+Q*(_+.5),1,0],y*T,Q,.0042);for(let _=0;_<y;_++){let L=-_/y*Yo;t.id=_,t.cord(Array.from({length:6},(F,D)=>{let z=.004+(v-.004)*D/5;return m(L,vr(z),z)}),.004,P0,4)}for(let[_,L,F,D]of[[vr(v)-.001,v+.001,.0068,15],[.224,v+.014,.0056,14]])for(let z=0;z<3;z++)t.id=40+z,t.cord(Array.from({length:73},(N,P)=>{let H=P/72*Yo,G=H*D+z*Yo/3;return m(-H,_+F*.72*io(G),L+F*.72*Bt(G))}),F*.78,P0,3);for(let _=0;_<12;_++){let L=.216-_*.0172;t.id=60+_,t.net(2,y*T,(F,D)=>{let z=F*Yo,N=io(Io*(y*F+_)),P=(D-.5)*Io,H=Jr(.002,L+Bt(P)*.0098);t.put(m(-z,H,C(L)+.0034*N*Ms(1,L/.06)+.0046*io(P)+(L-H)*.3),F*L*Yo,D,ji+.49*(.5+.5*N))})}for(let _=0;_<2;_++)t.id=80+_,t.cord(Array.from({length:33},(L,F)=>{let D=F/32,z=.01+.056*Bt(Io*D)**.62,N=(D-.5)*.17,P=D*26+_*Io,H=u+Io/2,G=.0052*io(P),U=C(Qs(N))-.008+z+.0052*Bt(P);return m(H+Math.atan2(G,N),Math.hypot(N,G),U)}),.0052,P0,5);let S=(_,L,F,D)=>{t.id=D;let z=_.length-1,N=0,P=_.map(H=>In(...H));t.net(z,5,(H,G,U,W)=>{let V=P[Ms(z,W+1)].clone().sub(P[Jr(0,W-1)]).normalize(),j=In(A.f,A.y+.2,A.r),O=P[W].clone().sub(j);O.addScaledVector(V,-O.dot(V)).normalize();let X=V.clone().cross(O);!U&&W&&(N+=P[W].distanceTo(P[W-1]));let[re,ee]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][U],ce=P[W].clone().addScaledVector(X,re*L).addScaledVector(O,ee);t.put([ce.x,ce.y,ce.z],N,re,F)})},k=[];for(let _=0;_<=26;_++){let L=Ss(-.222,.222,_/26);k.push(m(L<0?u+Io:u,Qs(L),C(Qs(L))+.0105))}for(let _ of[-.017,0,.02,.045,.073,.099,.121]){let L=v-_;k.push(m(u,vr(Ms(L,v))+(_<.005?.015:.0118)+(_>.11?.003:0),L))}S(k,.0135,su,0);{let _=v-.063,L=vr(_)+.015,F=.0205/L,D=[[-F,-.0125],[F,-.0125],[F,.0125],[-F,.0125],[-F,-.0125]];t.id=0,t.cord(D.map(([z,N])=>m(u+z,L,_+N)),.0021,G0,6),t.cord([[-F*.1,.0125],[0,0],[F*.05,-.014]].map(([z,N])=>m(u+z,L+.0022,_+N)),.0014,G0,5)}S(Array.from({length:41},(_,L)=>{let F=L/40,D=u+Ss(-1.62,1.5,F),z=v-.017-.225*Bt(Io*F)**.75-.018*F;return m(D,vr(z)+.011+.006*Bt(Io*F),z)}),.0125,su,1);for(let[_,L]of[[u-1.62,v-.017],[u+1.5,v-.035]])t.id=1,t.cord(Array.from({length:17},(F,D)=>{let z=D/16*Yo;return m(_+io(z)*.0165/.22,vr(L)+.0125,L+Bt(z)*.0165)}),.0023,G0,6)}};x(!0);let p=t.index.length;x(!1);let w=t.mesh("","",null,"","").geometry,B=w.index.array;return{geometry:w,near:new Ue(B.slice(0,p),1),far:new Ue(B.slice(p),1)}}function cu(e,t,n){let{geometry:o,near:s,far:c}=zg(t),a=new it({side:lt,fog:!0});o.setIndex(s),a.name="log-and-creel",n(a);let A=a.onBeforeCompile,d=a.customProgramCacheKey.bind(a);a.onBeforeCompile=(f,i)=>{A.call(a,f,i),f.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCamp = vec4(made, own); vCampAt = position; vCampN = normal;`),f.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+_g+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},a.customProgramCacheKey=()=>d()+"|log-and-creel";let h=new Ie(o,a);return h.name="The log and the creel",h.position.set(e.x,0,e.z),h.castShadow=!0,h.receiveShadow=!1,h.userData.lod={near:s,far:c,on:"near"},h}var _g=`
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
    float to = -${(xr-.03).toFixed(3)} + .014 * sin(2. * a + .6) + .008 * sin(5. * a + 2.), from_ = ${(xr-.026).toFixed(3)} + .010 * sin(4. * a) + .006 * sin(9. * a + 1.), edge = max(to - x, x - from_) + ragged * .35; if (stub > .5) edge = -.2;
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
`;var St={x:42.45,z:-12.6},Cn={x0:St.x-4.5,x1:St.x+9.5,z0:St.z-12,z1:St.z+12},lu=uo.log.len/2,on={f:.42,r:.32,w:.28},W0={f:2.6,r:.15,w:.45},Rs=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,Lg=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${St.x.toFixed(3)}, ${St.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-lu).toFixed(3)}), vec2(0.0, ${lu.toFixed(3)})) - ${(uo.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${Rs(tn.creel)}), dKit = length(q - ${Rs(tn.kit)});
  float dPath = stationSeg(q, vec2(${on.f}, 0.0), vec2(${W0.f}, ${W0.r})) - ${W0.w};
  vec2 rug = abs(q - ${Rs(Ko)}) - vec2(${Ko.halfF}, ${Ko.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${on.f}, ${-on.r}), vec2(${on.f}, ${on.r})) - ${on.w},
              min(dRug,min(dCreel - ${(uo.creel.w/2+.02).toFixed(3)}, dKit - ${(uo.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,O0=(e,t,n,o,s,c)=>{let a=s-n,A=c-o,d=Math.max(0,Math.min(1,((e-n)*a+(t-o)*A)/(a*a+A*A)));return Math.hypot(e-n-a*d,t-o-A*d)};function Fg(e,t){let n=O0(e,t,on.f,-on.r,on.f,on.r)-on.w,o=O0(e,t,-.21,.55,2.3,-.09)-.18,s=O0(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,s)+.08)/.5)))}var Hg="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",fu="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",Au="// STATION_ROOT_SCALE";function uu({scene:e,light:t,water:n=.02,time:o={value:0}}){let s=(E,b,r)=>new Y(St.x+E,b,St.z+r),c=[],A=Math.ceil((Cn.x1-Cn.x0)/.5),d=Math.ceil((Cn.z1-Cn.z0)/.5),h=Array.from({length:A*d},()=>[]),f=(E,b)=>[Math.floor((E-Cn.x0)/.5),Math.floor((b-Cn.z0)/.5)];function i(E){let b=E.geometry.attributes.position,r=E.geometry.index;if(!b)return;E.updateWorldMatrix(!0,!1);let v=[new Y,new Y,new Y],y=r?r.count:b.count;for(let I=0;I<y;I+=3){for(let F=0;F<3;F++)v[F].fromBufferAttribute(b,r?r.getX(I+F):I+F).applyMatrix4(E.matrixWorld);let C=Math.min(v[0].x,v[1].x,v[2].x),Q=Math.max(v[0].x,v[1].x,v[2].x),R=Math.min(v[0].z,v[1].z,v[2].z),T=Math.max(v[0].z,v[1].z,v[2].z);if(Q<Cn.x0||C>Cn.x1||T<Cn.z0||R>Cn.z1)continue;let M=c.length;c.push(v.map(F=>[F.x,F.y,F.z]));let[S,k]=f(C,R),[_,L]=f(Q,T);for(let F=Math.max(0,S);F<=Math.min(A-1,_);F++)for(let D=Math.max(0,k);D<=Math.min(d-1,L);D++)h[D*A+F].push(M)}}function l(E,b,r=!1){let[v,y]=f(E,b);if(v<0||y<0||v>=A||y>=d)return r?n:null;let I=-1/0,C=1/0,Q=n;for(let R of h[y*A+v]){let[T,M,S]=c[R],k=(M[2]-S[2])*(T[0]-S[0])+(S[0]-M[0])*(T[2]-S[2]);if(Math.abs(k)>1e-12){let _=((M[2]-S[2])*(E-S[0])+(S[0]-M[0])*(b-S[2]))/k,L=((S[2]-T[2])*(E-S[0])+(T[0]-S[0])*(b-S[2]))/k,F=1-_-L;_>=-1e-6&&L>=-1e-6&&F>=-1e-6&&(I=Math.max(I,_*T[1]+L*M[1]+F*S[1]))}if(r)for(let _ of c[R]){let L=(_[0]-E)**2+(_[2]-b)**2;L<C&&(C=L,Q=_[1])}}return I>-1/0?I:r?Q:null}let m=(E,b)=>l(E,b,!0),u=(E,b=16777215)=>{let r=new it({map:E,color:b,side:lt,fog:!0});return t(r),r},x=(E,b)=>{let r=[],v=[],y=[],I=[],C=new Y,Q=new Ar;for(let S of b)S.updateMatrixWorld(!0),S.traverse(k=>{if(!k.isMesh)return;let{position:_,normal:L}=k.geometry.attributes,F=r.length/3,D=k.material.color;Q.getNormalMatrix(k.matrixWorld);for(let z=0;z<_.count;z++)r.push(...C.fromBufferAttribute(_,z).applyMatrix4(k.matrixWorld)),v.push(...C.fromBufferAttribute(L,z).applyMatrix3(Q).normalize()),y.push(D.r,D.g,D.b);for(let z of k.geometry.index.array)I.push(F+z);k.geometry.dispose()});let R=new at;R.setIndex(I),R.setAttribute("position",new ze(r,3)),R.setAttribute("normal",new ze(v,3)),R.setAttribute("color",new ze(y,3));let T=u(null);T.vertexColors=!0;let M=new Ie(R,T);return M.name=E,M},p=new Yt;p.name="fishing_station";async function w(){if(!c.length)return console.warn("station: no turf sampled round the seat"),null;let E=nu((F,D)=>m(St.x+F,St.z+D),n);p.add(g.seat=cu(St,E,t));let b=xA({material:F=>new it({...F,fog:!0}),light:t});b.draw((F,D)=>{let z=E.rod.at(F);return D.set(St.x+z.f,z.y,St.z+z.r)});let r=new Yt,v=new it({color:7230779}),y=E.rod.az,I=new Y(-Math.sin(y),0,Math.cos(y));for(let F of E.rests){let D=s(F.f,F.g+F.h,F.r),z=new Ie(new Wt(.011,.014,F.h+.1,6),v);z.position.copy(D).add(new Y(0,-(F.h+.1)/2,0)),r.add(z);for(let N of[-1,1]){let P=new Y(0,1,0).addScaledVector(I,N*.75).normalize(),H=new Ie(new Wt(.006,.009,.07,5),v);H.position.copy(D).addScaledVector(P,.035),H.quaternion.setFromUnitVectors(new Y(0,1,0),P),r.add(H)}}let C=new aA(new at().setFromPoints(E.line.pts.map(F=>s(F.f,F.y,F.r))),new rA({color:15920868,transparent:!0,opacity:.8,fog:!0})),Q=new Yt,R=new Ie(new dr(1,18,12),new it({color:16052195}));R.scale.set(.03,.065,.03),R.position.y=0;let T=new Ie(new Wt(.006,.009,.075,8),new it({color:14704687}));T.position.y=.1,Q.add(R,T),Q.position.copy(s(E.float.f,E.float.y,E.float.r));let M=b.group.children[0];b.group.remove(M);let S=x("rod_fittings",[b.group,Q]),k=x("rod_rests",[r]);for(let F of[M,S,k])F.castShadow=!0;M.frustumCulled=!0,p.add(M,S,k,C),g.resting=[M,S,C];let _=[],L=[];for(let F of c){let D=F.map(z=>Fg(z[0]-St.x,z[2]-St.z));if(!(Math.max(...D)<.01&&!F.some(z=>Math.abs(z[0]-St.x)<2.2&&Math.abs(z[2]-St.z)<2.1)))for(let z=0;z<3;z++)_.push(F[z][0],F[z][1]+.012,F[z][2]),L.push(D[z])}if(_.length){let F=new at;F.setAttribute("position",new ze(_,3)),F.setAttribute("aWorn",new ze(L,1)),F.computeVertexNormals();let D=new it({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(D);let z=D.onBeforeCompile,N=D.customProgramCacheKey.bind(D);D.onBeforeCompile=(H,G)=>{z.call(D,H,G),H.vertexShader=`attribute float aWorn; varying float vWorn; varying vec2 vWornXZ;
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
            vec2 matEdge = max(abs(q-${Rs(Ko)}) - vec2(${Ko.halfF},${Ko.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${Rs(tn.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact);`)},D.customProgramCacheKey=()=>N()+"|worn";let P=new Ie(F,D);P.renderOrder=1,p.add(P)}return g.picnic=tu(St,m,E,t),p.add(eu(St,m,n,t,o),g.picnic),e.add(p),g.picnic.updateWorldMatrix(!0,!1),g.layout=E,console.info(`station: seat ${E.seat.y.toFixed(2)} m (${(E.seat.y-m(St.x,St.z)).toFixed(2)} over the turf), log pitched ${(E.log.pitch*57.3).toFixed(1)} deg, net at ${(E.net.up*57.3).toFixed(0)} deg, rod ${(E.rod.pitch*57.3).toFixed(0)} deg, ${c.length} turf triangles`),E}function B(E,b=()=>null){let r=0,v=(I,C)=>{if(!I||I.userData.station)return;I.userData.station=!0;let Q=I.onBeforeCompile,R=I.customProgramCacheKey.bind(I);I.onBeforeCompile=(T,M)=>{Q.call(I,T,M);for(let[S,k]of C){if(!T.vertexShader.includes(S)){console.warn("station: meadow anchor missing in",I.name||I.type,S);continue}T.vertexShader=T.vertexShader.replace(S,S+k)}T.vertexShader=Lg+T.vertexShader,C[0][0]===Au&&T.fragmentShader?.includes("vEntryRest")&&(T.fragmentShader=T.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${St.x}, ${St.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},I.customProgramCacheKey=()=>R()+"|station",I.needsUpdate=!0,r++},y=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return E.traverse(I=>{if(!I.isMesh)return;let C=I.material?.name||"";if(/blade/i.test(C))for(let Q of[I.material,b(I.material)])v(Q,[[Au,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[Hg," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(C)&&(v(I.material,[[fu,y]]),v(I.customDepthMaterial,[[fu,y]]))}),r}let g={sampleGround:i,build:w,clearMeadow:B,ground:m,turfAt:l,group:p,layout:null,resting:[],SEAT:St,footprint:{...St,rug:Ko,creel:tn.creel}};return g}var du=`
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
`;var{sin:hu,cos:q0,tan:Ng,abs:Pg,min:Ji,max:Gg}=Math,zt=(e,t,n)=>new Y(e,t,n),Ya=.3176,Xi=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),mu=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Kn={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},yr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},jt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Yn={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},Ug=90,Wg=hr;function pu(e=zt(1,1,1),t=!1,n=()=>jt.foot){let{piece:o,bolt:s,mesh:c}=Ma(e,t,Ug),a=zt(1,0,0),A=zt(0,q0(Ya),-hu(Ya));Xi.forEach((i,l)=>o(1+l,zt(-i.l+.004*l,i.y,i.z),zt(i.l-.003*l,i.y,i.z),zt(0,0,1),i.w,i.t,{r:.014,rows:26,dark:(m,u,x,p)=>{let w=p>.3?l<2:p<-.3?l>0:!1,B=(u+i.t)/(2*i.t);return(w?1-.72*Ji(1,B*1.8):1)*(u>0?.72:1)}})),mu.forEach((i,l)=>o(4+l,zt(-i.l,i.y,i.z),zt(i.l,i.y,i.z),A,i.w,i.t,{r:.014,rows:l?26:46,dark:(m,u,x,p)=>p<-.3&&l<2?.62:p>.3&&l>0?.8:1}));for(let i of[-1,1]){let l=Ng(Ya),m=u=>zt(i*Kn.x,u,Kn.z0-l*1.013*u);o(i>0?7:8,m(Kn.y[0]),m(Kn.y[1]),a,Kn.w,Kn.t,{rows:14,r:.013,dark:(u,x,p,w,B)=>((Kn.y[0]+Kn.y[1])/2+p*q0(Ya)<-.1?.72:1)*(B<-.3||B>.3?1:.94)}),o(i>0?9:10,zt(i*yr.x,yr.y,yr.z[0]),zt(i*yr.x,yr.y,yr.z[1]),a,yr.w,yr.t,{rows:8,dark:()=>.62}),jt.z.forEach(([u,x],p)=>{let w=b=>zt(i*jt.x,b,u+x*(jt.from-b)),B=()=>{let b=jt.foot;for(let r=0;r<4;r++)b=Gg(jt.foot-.6,Ji(jt.foot,n(i*jt.x,u+x*(jt.from-b))-.05));return b},g=B(),E=w(jt.top).distanceTo(w(g))/2;o(11+p*2+(i>0?0:1),w(jt.top),w(g),a,jt.w,jt.t,{rows:8,r:.013,dark:(b,r,v)=>.66+.34*Ji(1,(v+E)/.1)})}),o(i>0?15:16,zt(i*Yn.x,Yn.y,Yn.z[0]),zt(i*Yn.x,Yn.y,Yn.z[1]),a,Yn.w,Yn.t,{rows:7,r:.01,caps:[0,0],dark:(u,x,p)=>.7+.3*Ji(1,(.2875-Pg(p)-.055)/.05)})}let d=0,h=zt(0,hu(Ya),q0(Ya));for(let i of[-1,1]){for(let[l,m]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let u of m)s(zt(i*(.872+.006*Wg(d)),Xi[l].y+Xi[l].t-4e-4,Xi[l].z+u),zt(0,1,0),d++);mu.forEach((l,m)=>{for(let u of m<2?[-.055,.055]:[0])s(zt(i*Kn.x,l.y,l.z).addScaledVector(A,u).addScaledVector(h,l.t-4e-4),h,d++)});for(let l of[-.288])for(let[m,u]of jt.z)s(zt(i*(jt.x+jt.w-4e-4),l,m+u*(jt.from-l)),zt(i,0,0),d++);for(let l of[-.119,.426])s(zt(i*(jt.x+jt.w-4e-4),Yn.y,l),zt(i,0,0),d++)}let f=c();return f.computeBoundingSphere(),f.boundingBox=new pt(zt(-1.081,-.841,-.567),zt(1.08,.839,.564)).applyMatrix4(new nt().makeScale(1/e.x,1/e.y,1/e.z)),f}var gu=Qa+`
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
`;function vu(e,t,n,o,s){e.onBeforeCompile=c=>{Object.assign(c.uniforms,{uBenchSun:t,uBenchLive:s,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),c.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),c.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+gu+o+c.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-v480"}function $i(e,t,n){let{x:o,z:s,plate:c,arm:a,hood:A,glass:d,cage:h,foot:f,end:i}=t;e.userData.lantern=t;let l=e.onBeforeCompile,m=e.customProgramCacheKey.bind(e),u="-lantern-"+JSON.stringify(t),x=Math.tan(Math.PI/(n?6:8)).toFixed(7);e.customProgramCacheKey=()=>m()+u,e.onBeforeCompile=(p,w)=>{l(p,w),p.uniforms.uGardenBrush=Ao(),p.vertexShader=`varying vec4 vLantern;
`+p.vertexShader.replace("#include <project_vertex>",`
      vLantern=vec4(0.);
      if(gl_VertexID>=${c} && gl_VertexID<${i}){
        float part=gl_VertexID<${a}?1.:gl_VertexID<${A}?2.:gl_VertexID<${d}?3.:
                   gl_VertexID<${h}?4.:gl_VertexID<${f}?5.:6.;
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
        outgoingLight=mix(outgoingLight,paint,1.-smoothstep(6.,15.,length(vLantern.xyz)));
      }
      #include <opaque_fragment>`)}}var{abs:Xr,sin:ja,cos:xu,pow:yu,max:ks}=Math;function wu(e){let t=0;for(let n=0;n<e.count;n++){if(Xr(e.getY(n))>.002)continue;let o=e.getX(n),s=e.getZ(n),c=xt.x[o<0?0:1],a=xt.z[s<0?0:1];Xr(o-c)>.17||Xr(s-a)>.13||(e.setX(n,c+(o<0?.082:-.082)),e.setZ(n,a+(s<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function Eu(e,t,n){let a=[],A=[],d=[];function h(u,x,p,w,B){let g=u*e*.5,E=x*n*.5,b=Xr(g),r=Xr(E),v=.082,y=ks(0,b-e*.5+v),I=ks(0,r-n*.5+v),C=1-v/ks(v,Math.sqrt(y*y+I*I)),Q=Math.exp(-10*(g-.034)*(g-.034)),R=yu(ks(0,x),6),T=(N,P)=>ks(0,1-Xr(g-N)/P),M=R*(.023*T(-.49,.094)+.012*T(-.254,.042)+.027*T(.49,.061)+.009*T(.394,.092)),S=.0029*ja(17*g+7*E)+.002*ja(4*g-22*E+.7),k=yu(Xr(u),6),_=t*.5-w+S-.007*Q-.003*R-M*B,L=.0023*xu(32*g+3*E)+.003*ja(12*g+7*E),F=g-u*(p+y*C)-u*k*(.006+.008*xu(14*E)+.002*ja(19*E+_*74)),D=E-x*(p+I*C)-R*(.006+.01*Q+L+M*B*.69);a.push(F,_,D);let z=(.94+.027*ja(16*g+3*x)+.034*ja(3*g-8*E)+Q*.106)*(1-.27*M/.024)*(1+.092*B);return A.push(.52*z,.437*z,.32*z),a.length/3-1}for(let u=0;u<=16;u++)for(let x=0;x<=36;x++){let p=h(2*x/36-1,2*u/16-1,.034,0,0);!x||!u||(x===1&&u===1||x===36&&u===16?d.push(p-37-1,p-1,p,p-37-1,p,p-37):d.push(p-37-1,p-1,p-37,p-37,p-1,p))}let f=[];for(let u=0;u<36;u++)f.push(u);for(let u=0;u<16;u++)f.push(u*37+36);for(let u=36;u>0;u--)f.push(592+u);for(let u=16;u>0;u--)f.push(u*37);let i=f;for(let[u,x,p]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let w=f.map(B=>h(2*(B%37)/36-1,2*Math.floor(B/37)/16-1,u,x,p));for(let B=0;B<w.length;B++){let g=(B+1)%w.length;d.push(i[B],i[g],w[B],i[g],w[g],w[B])}i=w}let l=h(0,0,0,t,0);for(let u=0;u<i.length;u++)d.push(i[u],i[(u+1)%i.length],l);let m=new at;return m.setAttribute("position",new ze(a,3)),m.setAttribute("color",new ze(A,3)),m.setIndex(d),m.computeVertexNormals(),m}function bu(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=Ao(),o.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var Bu=`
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
}`;var Og=`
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
}`,qg=`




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
}`;function Zi(e,t,n,o,s,c=null,a=!1){let A=a&&e.userData?.lantern;e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uGardenSun:t,uGardenLive:s,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a&&(d.uniforms.uTimber=bo(),d.vertexShader=`varying vec3 vPlank;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),d.fragmentShader=Vo+Bu+qg+Og+`varying vec3 vPlank;
`+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vPlank.z< -7.766&&vPlank.z> -8.72&&abs(vPlank.x-1.466)<.951&&vPlank.y<.254){
          diffuseColor.rgb=stepOak(vPlank,diffuseColor.rgb);
        }else if(vPlank.z < -7.5 && vPlank.y>.26${A?" && vLantern.w<.5":""}){
          vec2 cut, along=rearGrain(vPlank,cut);
          #ifdef USE_MAP
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))diffuseColor.rgb=wornOak(diffuseColor.rgb,texture2D(map,vMapUv,3.1).rgb*diffuse,vMapUv,vPlank,vGardenNormal);
          else
          #endif
          diffuseColor.rgb=timberFinish(diffuseColor.rgb,along,cut.x)*cut.y;
        }`)),a&&(d.uniforms.uGardenBrush=Ao()),c&&(d.uniforms.uSillFlowerDetail={value:c},d.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      ${c?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v537-"+!!c+"-"+a,A&&$i(e,A,!1)}var Vg=`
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
`;function Iu(e,t,n,o){let s=e.onBeforeCompile,c=e.customProgramCacheKey.bind(e);e.onBeforeCompile=a=>{s(a),e.isMeshDepthMaterial||OA(a),Object.assign(a.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:n,uSillWorldToLocal:{value:o}}),a.vertexShader=Vg+a.vertexShader,a.vertexShader=a.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),a.vertexShader=a.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>c()+"-sill-wind-v369g"}var Kg=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp","tree"],Yg=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),jg=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookon")||"").split(",").filter(Boolean):[]),Jg=new Set(["tree"]),to=new Set(Kg.filter(e=>!Yg.has(e)&&(!Jg.has(e)||jg.has(e)))),Cu=[...to].map(e=>{let t="LOOK_"+e.toUpperCase();return`#ifndef ${t}
#define ${t}
#endif
`}).join("");var $r=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }


float hwNear(){
  float d=1./gl_FragCoord.w;
  return .104*(1.-smoothstep(60.,65.,d))+.77*(1.-smoothstep(9.,44.,d));
}
`,wr=16,nn={rect:{value:Array.from({length:wr},()=>new vt(0,0,-1,-1))},wall:{value:new Float32Array(wr).fill(-9)},kind:{value:new Float32Array(wr)},n:0};function Su(e,t=!1,n=-3.52,o=1.47){if(nn.n>=wr)return;let s=e.max.x-e.min.x,c=e.max.z-e.min.z,a=nn.n++;c<s?(nn.rect.value[a].set(e.min.x,e.min.y,e.max.x,e.max.y),nn.wall.value[a]=e.min.z>n?0:1):(nn.rect.value[a].set(-e.max.z,e.min.y,-e.min.z,e.max.y),nn.wall.value[a]=e.min.x<o?2:3),nn.kind.value[a]=t?1:0}var Mu=`uniform vec4 uHwOpen[${wr}]; uniform float uHwOpenWall[${wr}], uHwOpenKind[${wr}];
`,Qu=`{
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
    for(int i=0;i<${wr};i++){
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
}`,Ru=`{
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
}`,ku=`{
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
}`,Tu=`{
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
}`,Xg=`
vec3 oiledPlank(vec3 c,float mean,vec2 p,float id,float fine){
  float art=clamp(dot(c,vec3(.2126,.7152,.0722))/mean,.30,1.45), shift=17.*id;
  float sway=.010*sin(p.y*2.3+id*1.9)+.006*hwNoise(vec2(p.y*3.1,id*5.));
  float figure=hwNoise(vec2((p.x+sway)*46.+shift,p.y*.9+id*3.)), pores=hwNoise(vec2((p.x+sway)*620.+shift,p.y*9.)), wash=hwNoise(vec2(p.x*9.+shift,p.y*1.7+id));
  vec3 oak=mix(vec3(.300,.098,.022),vec3(.640,.270,.072),clamp(.62+.30*(figure-.5)+.26*(wash-.5)+.26*(hwNoise(vec2(id*7.3,2.1))-.5),0.,1.));
  oak*=1.-.12*fine*smoothstep(.62,.92,pores);
  return oak*1.4*mix(1.,art,.34);
}
`,$g=`{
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
}`;function Du(e,t){let n=new Le(t.x[1]-t.x[0],t.side*(t.y[1]-t.y[0]));e.onBeforeCompile=o=>{o.uniforms.uTimber=bo(),o.uniforms.uDoorSize={value:n},o.vertexShader=`varying vec3 vDoorEye;
`+o.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 fromLeaf=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
      vDoorEye=vec3(dot(fromLeaf,normalize(modelMatrix[0].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[1].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[2].xyz)));`),o.fragmentShader=`varying vec3 vDoorEye; uniform vec2 uDoorSize;
`+Vo+$r+Xg+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+$g)},e.customProgramCacheKey=()=>"door-light-v469"}var zu=to.has("house");function _u(e,t,n,o,s,c,a=!1){let A=d=>new t.Color(...d.map(h=>h/255)).convertSRGBToLinear();e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uChimneySun:n,uChimneyLive:c,uChimneyLit:{value:A(a?[103,106,98]:zu?[152,120,92]:[169,155,128])},uChimneyShade:{value:A(a?[43,47,43]:zu?[54,41,26]:[49,54,45])},uChimneyMedian:{value:A(a?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),d.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),d.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+$r+s+d.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${a?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${a?"":Tu}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"weathered-chimney-v568-plain-"+a}var Lo=.05,jn=800,Ja=720,Xa=-12,Ts=-20,{smoothstep:Lu}=Qt;function Ds(e,t){return(t===2?.1:.16)*Math.sin(.38*e+t*2.1)+.05*Math.sin(e*1.05+.7)}function zs(e,t){return t===1?.34+.07*Math.sin(e*.5+1):t===2?.68+.09*Math.sin(.45*e+2):.52+.1*Math.sin(.42*e+.4)}function Fu(e){let t=367,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=new Float32Array(jn*Ja*2);function s(h,f,i,l,m){let u=(h-Xa)/Lo-.5,x=(f-Ts)/Lo-.5;for(let p=Math.max(0,Math.ceil(x-11));p<=Math.min(Ja-1,x+11);p++)for(let w=Math.max(0,Math.ceil(u-11));w<=Math.min(jn-1,u+11);w++){let B=(w-u)*Lo,g=(p-x)*Lo,E=B*i+g*l,b=g*i-B*l,r=1-E*E*20-b*b*64,v=1-E*E*3.45-b*b*5.4,y=2*(p*jn+w);r>0&&(o[y]+=m*r*r),v>0&&(o[y+1]+=m*v*v)}}for(let[h,f]of e.entries()){let i=0,l=f.slice(1).map(([x,p],w)=>{let[B,g]=f[w],E=x-B,b=p-g,r=Math.hypot(E,b);return i+=r,{x:B,z:g,u:E/r,v:b/r,start:i-r,end:i}}),m=[132,48,138][h],u=[4.3,3.1,1.35][h];for(let x=0;x<m;x++){let p=x%9===0,w=(n()+n()+n()-1.5)*.78+(p?(x%2?1:-1)*1.13:0),B=6.283*n(),g=.51+.21*n(),E=x%2?1:-1,b=0,r=i-n()**2*u;for(let v=n()*g;v<r;v+=g+.11*(n()-.5)){for(;v>l[b].end;)b++;let y=l[b],I=v-y.start,C=h===1?0:1-Lu(v,.15,2.2),Q=zs(v,h)+.3*C,R=w+.19*Math.sin(B+v*1.12)+.13*(n()-.5),T=Ds(v,h)+Q*R+E*(.068+.042*n()),M=y.x+I*y.u-T*y.v,S=y.z+I*y.v+T*y.u;s(M,S,y.u,y.v,(p?.72:1)*(1-Lu(v,r-.85,r))),E=-E}}}let c=new Uint8Array(o.length);for(let h=0;h<o.length;h+=2)o[h+1]&&(c[h]=Math.round(255*(1-Math.exp(-.154*o[h]))),c[h+1]=Math.round(255*(1-Math.exp(-.027*o[h+1]))));for(let h=Math.floor((11-Ts)/Lo);h<Ja;h++){let f=Ts+(h+.5)*Lo;for(let i=Math.floor((9-Xa)/Lo);i<(12-Xa)/Lo;i++){let l=Xa+(i+.5)*Lo,m=Q1(l,f);if(!m)continue;let u=2*(h*jn+i);c[u]=Math.max(c[u],Math.round(255*.73*m)),c[u+1]=Math.max(c[u+1],Math.round(255*.84*Math.sqrt(m)))}}o=null;let a=new qo(c,jn,Ja,lr);a.minFilter=a.magFilter=Ut,a.needsUpdate=!0;let A=new vt(Xa,Ts,Lo*jn,Lo*Ja);function d(h,f,i=0){let l=(h-Xa)/Lo-.5,m=(f-Ts)/Lo-.5,u=Math.floor(l),x=Math.floor(m);if(u<0||x<0||u>=jn-1||x>=Ja-1)return 0;let p=(x*jn+u)*2+i,w=p+2*jn;return((c[p]*(1-l+u)+c[p+2]*(l-u))*(1-m+x)+(c[w]*(1-l+u)+c[w+2]*(l-u))*(m-x))/255}return{texture:a,frame:A,sample:d}}var Hu=to.has("ground"),Nu=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],Pu=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],Gu=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function Zg(e,{N:t,x0:n,z0:o,cw:s,ch:c}){let A=7.839999999999999;for(let d of[Nu,Gu,Pu])for(let h=1;h<d.length;h++){let[f,i]=d[h-1],[l,m]=d[h],u=l-f,x=m-i,p=u*u+x*x,w=Math.max(0,Math.floor((Math.min(f,l)-2.8-n)/s)),B=Math.min(t-1,Math.ceil((Math.max(f,l)+2.8-n)/s)),g=Math.max(0,Math.floor((Math.min(i,m)-2.8-o)/c)),E=Math.min(t-1,Math.ceil((Math.max(i,m)+2.8-o)/c));for(let b=g;b<=E;b++){let r=o+b*c-i;for(let v=w;v<=B;v++){let y=n+v*s-f,I=Math.max(0,Math.min(1,(y*u+r*x)/p)),C=y-I*u,Q=r-I*x,R=C*C+Q*Q;if(R>=A)continue;let T=(b*t+v)*4;e[T]=Math.max(e[T],Math.round(255*(1-$a(1.6,2.8,Math.sqrt(R)))))}}}}var $a=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function e3(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function V0(e,t,n,o=0,s=0){let{N:c,x0:a,z0:A,cw:d,ch:h}=e;function f(u,x,p,w){let B=new Int32Array(c),g=new Float64Array(c),E=Math.floor(u*p+w);for(let b=0;b<c;b++){let r=(u+b*x)*p+w,v=Math.floor(r),y=r-v;B[b]=v-E,g[b]=y*y*(3-2*y)}return{first:E,index:B,weight:g,n:B[c-1]+2}}let i=f(a,d,t,o),l=f(A,h,n,s),m=new Float64Array(i.n*l.n);for(let u=0;u<l.n;u++)for(let x=0;x<i.n;x++)m[x+u*i.n]=e3(i.first+x,l.first+u);return(u,x)=>{let p=i.index[u]+l.index[x]*i.n,w=i.weight[u],B=l.weight[x],g=m[p]*(1-w)+m[p+1]*w,E=m[p+i.n]*(1-w)+m[p+i.n+1]*w;return g*(1-B)+E*B}}function t3({N:e,cw:t,ch:n,h:o},s,c,a){let A=(t+n)*.25,d=Math.max(t,n);for(let h=0,f=0;h<e;h++)for(let i=0;i<e;i++,f++){let l=a[f]-c[f],m=Math.abs(l),u=l-Math.sign(l)*Math.min(A,m*.5);if(m<2*d&&i>0&&i<e-1&&h>0&&h<e-1){let x=(o[f+1]-o[f-1])/(2*t),p=(o[f+e]-o[f-e])/(2*n),w=Math.sqrt(x*x+p*p);if(w>.001){let B=Math.max(-m,Math.min(m,(s-o[f])/w));u+=(B-u)*(1-$a(d,2*d,m))}}a[f]=Math.max(-8,Math.min(8,u))}return a}function Uu(e,t=.02,n={}){let{N:o,x0:s,z0:c,cw:a,ch:A,h:d}=e,h=Math.hypot(a,A),f=b=>{let r=new Float32Array(o*o);for(let v=0;v<o*o;v++)r[v]=b(v)?1e9:0;for(let v=0;v<o;v++)for(let y=0;y<o;y++){let I=v*o+y;if(!r[I])continue;let C=r[I];y>0&&(C=Math.min(C,r[I-1]+a)),v>0&&(C=Math.min(C,r[I-o]+A),y>0&&(C=Math.min(C,r[I-o-1]+h)),y<o-1&&(C=Math.min(C,r[I-o+1]+h))),r[I]=C}for(let v=o-1;v>=0;v--)for(let y=o-1;y>=0;y--){let I=v*o+y;if(!r[I])continue;let C=r[I];y<o-1&&(C=Math.min(C,r[I+1]+a)),v<o-1&&(C=Math.min(C,r[I+o]+A),y<o-1&&(C=Math.min(C,r[I+o+1]+h)),y>0&&(C=Math.min(C,r[I+o-1]+h))),r[I]=C}return r},i=f(b=>d[b]>t),l=f(b=>!(d[b]>t)),m=t3(e,t,i,l),u=new Uint8Array(o*o*4);Zg(u,e);let x=V0(e,.075,.15,1.3,2.1),p=V0(e,.17,.3,5,9),w=to.has("band")?V0(e,.3,.3):null;for(let b=0;b<o;b++)for(let r=0;r<o;r++){let v=b*o+r,y=s+r*a,I=c+b*A,C=Math.max(r-1,0),Q=Math.min(r+1,o-1),R=Math.max(b-1,0),T=Math.min(b+1,o-1),M=(d[b*o+Q]-d[b*o+C])/((Q-C)*a),S=(d[T*o+r]-d[R*o+r])/((T-R)*A),k=Math.sqrt(M*M+1+S*S),_=(-M*.84+.242-S*.485)/k,L=Math.min(Math.max(1+.85*(_/.242-1),.75),1.3),F=.62*(x(r,b)-.5)+.38*(p(r,b)-.5);if(F=Math.tanh(4*F)*.5,L*=1+.3*F,w){let W=Math.hypot(15.3,5.4),V=((y-11.5)*15.3+(I- -7.7)*5.4)/(W*W),j=-5.4/W,O=15.3/W,X=(y-11.5)*j+(I- -7.7)*O+2.5*(w(r,b)-.5),re=$a(-1,1.5,X)*(1-$a(4,14,X))*$a(-.1,.1,V)*(1-$a(.92,1.12,V));L*=1-.52*re}let D=Math.min(1,Math.max(0,.5+(L-1)/.84));u[v*4+1]=Math.round(Math.min(i[v]/6,1)*255),u[v*4+2]=Math.round(D*255),u[v*4+3]=Math.round((.5+m[v]/16)*255)}let B=new qo(u,o,o,Ro,fo);B.magFilter=Ut,B.minFilter=Ut,B.generateMipmaps=!1,B.wrapS=B.wrapT=Ln,B.flipY=!1,B.needsUpdate=!0;let g=new vt(s-.5*a,c-.5*A,o*a,o*A),E=Fu([ec,tc,oc]);return{tex:B,wear:E,uniforms:{uBedTile:yn.bed,uTread:{value:E.texture},uTreadFrame:{value:E.frame},uTreeFoot:{value:new Le(n.trunk?.[0]??-1e3,n.trunk?.[2]??-1e3)},uStoneFrame:{value:new vt},uStoneHalf:{value:new Le},uHomeFrame:{value:new vt},uHomeHalf:{value:new Le},uGround:{value:B},uGroundBox:{value:g}}}}function K0(e){let t=[];for(let n=0;n+1<e.length;n++){let o=e[Math.max(n-1,0)],s=e[n],c=e[n+1],a=e[Math.min(n+2,e.length-1)],A=Math.max(1,Math.ceil(Math.hypot(c[0]-s[0],c[1]-s[1])/.8));for(let d=0;d<A;d++){let h=d/A,f=h*h,i=f*h;t.push([0,1].map(l=>.5*(2*s[l]+(-o[l]+c[l])*h+(2*o[l]-5*s[l]+4*c[l]-a[l])*f+(-o[l]+3*s[l]-3*c[l]+a[l])*i)))}}return t.push(e[e.length-1]),t}var Y0=e=>e.slice(1).reduce((t,n,o)=>t+Math.hypot(n[0]-e[o][0],n[1]-e[o][1]),0),ec=K0(Nu),tc=K0(Gu),oc=K0(Pu),Ky=Y0(ec),Yy=Y0(tc),jy=Y0(oc),_s=Cu,Zr=xn+`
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
  float soil=pathEarth(tr,high);
  float pressure=dot(tr,vec2(.7,.3));
  float broken=(crumbs.r-.5)*.88+(crumbs.g-.5)*.46+.39*(nap-.5);
  float middle=4.*soil*(1.-soil);


  soil=clamp(soil+middle*broken+.53*middle*(wash.b-crumbs.b),0.,1.);
  soil=mix(soil,smoothstep(.34,.66,soil+.22*(crumbs.g-.5)),.75*nearDirt);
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
  e=mix(e,mix(turf,e,.74),1.-dust);


  vec3 sprouts=mix(c*vec3(.66,.84,.65),vec3(.45,.478,.098),crumbs.g);
  e=mix(e,sprouts,tuft*(1.-dust)*mix(.79,.26,nearDirt));
  e*=1.-.23*middle*smoothstep(.33,.83,bank+.23*broken);


  if(nearDirt>.01){
    vec2 ray=vec2(.866,.500);


    vec2 q=xz+.10*vec2(gpNoise(xz*4.3),gpNoise(xz*4.3+17.));
    float line=max(.018,footprint*2.2), skin=dirtSkin(q)+.20*(dust-.5)+.10*(crumbs.r-.5)+.07*(crumbs.g-.5), worn=smoothstep(.50-line,.50+line,skin), hollow=1.-smoothstep(.335-line,.335+line,skin);
    vec3 laid=mix(vec3(.600,.375,.180),vec3(.795,.530,.258),worn)*(1.-.15*hollow)*(.90+.20*wash.r+.12*(crumbs.g-.5));
    laid*=1.+clamp(5.5*(dirtSkin(q-ray*.022)-dirtSkin(q+ray*.022)),-.13,.13)*(1.-smoothstep(.0,.16,abs(skin-.50)));
    e=mix(e,laid,.80*nearDirt*smoothstep(.25,.75,soil));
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
`;var Fo={half:55,near:200,far:700},Wu={tan:.012,max:.5},nc=e=>e.toFixed(4),Ls="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",Ho=_s+xn+`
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
 float shK=4096./uShSize.x,texM=${nc(2*Fo.half)}/uShSize.x,rFar=${nc(Wu.max)}/texM;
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


 float w=mix(dmin,dz/n,.25)*${nc(Fo.far-Fo.near)}*${nc(Wu.tan)}/texM;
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
`,o3=`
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
`;function rn(e,t,n,o,{wind:s=!1,turf:c=!1,glass:a=!1,roof:A=!1,bark:d=!1,soft:h=!1,stiff:f=!1,skim:i=!1,trim:l=!1,leafy:m=!1,houseCentre:u=null,bank:x=null,ground:p=null}={}){let w=!!e.userData.glints,B=e.onBeforeCompile,g=e.customProgramCacheKey.bind(e);e.onBeforeCompile=E=>{B(E),(c||d||l)&&(E.uniforms.uGardenBrush=Ao()),A&&(E.uniforms.uLimeTile=yn.lime),E.vertexShader=E.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(E.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),l&&(E.uniforms.uHouseCentre={value:u},E.uniforms.uTimber=bo()),c&&p&&Object.assign(E.uniforms,p.uniforms),c&&p&&x&&Object.assign(E.uniforms,{uSea:x.level,uBankTime:x.time});let b=c&&p&&!s;E.vertexShader=(b?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+Ls+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(A?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(s?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+E.vertexShader.replace("#include <project_vertex>",`${A?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${s?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${A?".012":i?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${f?"+uSceneSun*.9":""},1.);`}
   ${b?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(f||i)&&(E.vertexShader=`uniform vec3 uSceneSun;
`+E.vertexShader),d&&(E.vertexShader=`varying vec3 vWoodRest;
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWoodRest=position;`),E.fragmentShader=`varying vec3 vWoodRest;
`+o3+E.fragmentShader);let r=c&&p?`uniform mat4 uShMatrix;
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
`:"",y=`
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${c||d||m||w?"":`shFaces=${A?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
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
      outgoingLight+=rim*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); }`:h?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;
      outgoingLight *= mix(1.,(.80+.28*f)*mix(.86,1.,smoothstep(0.,.85,f)),uSceneLive); }`:m?`{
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
   ${A?`{


    float distRoof=length(cameraPosition-vSceneWorld);
    float roofFar=smoothstep(17.,78.,distRoof);
    float u=vRoofLocal.x, v=vRoofLocal.y*1.56;
    float facingRoof=sceneFacing(vSceneNormal,sceneKey);
    float oldLight=sceneSurfaceLight(facingRoof,sceneVisibility);
    float face=sceneFacing(vSlopeNormal,sceneKey);
    float planeLight=sceneSurfaceLight(face,sceneVisibility);


    float planarShare=mix(.22,.99,roofFar)*uSceneLive;
    outgoingLight*=mix(1.,planeLight/max(oldLight,.01),planarShare);
    ${to.has("house")?Ru:"outgoingLight*=1.-.22*roofFar*(1.-smoothstep(.0,.13,fract(v/.95)));"}

    ${ku}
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
  `,I=a?"vec2 q = vGlassUv;":"#include <opaque_fragment>";E.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(l?Vo+" uniform vec3 uHouseCentre;":"")+(A?" varying vec3 vRoofLocal, vSlopeNormal;"+$r+bi+gA:"")+`
`+Ho+(c&&p?Zr:"")+(c&&p&&x?k1:"")+r+v+E.fragmentShader.replace(I,y+I)},e.customProgramCacheKey=()=>g()+"-scene-light-v414-"+(A?"hw-":"")+(f?"stiff-":"")+(i?"skim-":"")+(m?"leafy-":"")+(w?"glints-":"")+[s,c,a,A,d,h,l,!!p,!!(c&&p&&x)].join("-"),e.needsUpdate=!0}function Ou(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var{abs:Za,min:oo,max:ea,sqrt:qu}=Math,Er={x:2.229,z:1.014,w:1.4,d:.62},rc=Er;function Co(e,t,n,o){let s=ea(Za(e)-n,0),c=ea(Za(t)-o,0);return qu(s*s+c*c)}function n3(e,t){let{x:[n,o],z:[s,c]}=xt,a=Co(e-(n+o)*.5,t-(s+c)*.5,(o-n)*.5,(c-s)*.5),A=Co(e-rc.x,t-rc.z,rc.w*.5+.045,rc.d*.5+.048),d=Co(e-1.466,t+8.19,.94,.54),h=.048+Co(e-1.466,t+8.708,1.036,.298),f=oo(Za(e+1.921),Za(e-5.838)),i=.074+Co(f,t-.927,.524,.208);return oo(a,A,d,h,i)}function Fs(e,t,n,o){if(!o||e<-9||e>-2||n<-11||n>-5)return 0;let s=o[0]*e+o[8]*n+o[12]-1.466,c=o[2]*e+o[10]*n+o[14]+8.38,a=oo(1,Co(s,c,1.04,.485)/.53);return oo(0,.026-(t+o[13]))*(1-a*a*(3-2*a))}function Vu(e,t,n,o,s,c,a,A){if(t>=.6)return Fs(e,t,n,o);let d=s(e,n);if(d>=.25)return 0;let h=d-t,f=oo(1,(.25-d)/.1),i=f*f*(3-2*f);if(c){let l=1-.54*i;for(let m=a;m<a+2;m++){let u=c.getX(m),x=c.getZ(m),p=c.getY(m);(u*A.x)**2+(x*A.z)**2>.11**2||c.setXYZ(m,u*l,p+oo(0,-.016/A.y-p)*i,x*l)}}return(h-ea(.012,oo(.023,h)))*i}function Hs(e,t,n,o){let s=1/0;if(n&&e>-16&&e<14&&t>-19&&t<14&&(s=n3(n[0]*e+n[8]*t+n[12],n[2]*e+n[10]*t+n[14])),t>6&&t<22&&e>4&&e<17&&(s=oo(s,.96*ea(0,M1(e,t)))),t<-10&&e<0&&e>-17){let c=e+7.86,a=t+19.78;s=oo(s,Co(.849*c+.529*a,.529*c-.849*a,.622,2.778))}if(e>18&&e<35&&t>-10&&t<6){let c=e-26.71,a=t+2.185,A=Za(.788*c+.6157*a),d=Za(.6157*c-.788*a);s=oo(s,Co(A-.882,d-.338,.112,.111),.249+Co(A,d,.954,.37))}if(e>2&&e<21&&t>-15&&t<0&&(s=oo(s,Co(e-8.956,t+8.255,.109,.105),Co(e-14.102,t+7.162,.109,.105))),o&&e>34){let c=e-o.x,a=t-o.z;s=oo(s,Co(c,a,.27,.75),Co(c-o.rug.f,a-o.rug.r,o.rug.halfF+.03,o.rug.halfR+.03),Co(c-o.creel.f,a-o.creel.r,.34,.34))}return s}function j0(e,t){return .5+.31*Math.sin(2.32*e+2.83*t+.41*Math.sin(1.1*t-.3*e))+.19*Math.sin(4.17*e-5.16*t)}function Ku(e,t,n,o,s){let c=e.attributes.position,a=e.attributes._height??e.attributes._height4,A=o?.tex?.image,d=o?.uniforms.uGroundBox.value,h=A?.data,f=A?.width,i=A?.height,l=t.x,m=t.z;return(u,x,p,w,B,g=0)=>{let E=Hs(u,p,n,s),b=1/0;if(h&&x<.6){let T=(u-d.x)*f/d.z-1,M=(p-d.y)*i/d.w-1,S=Math.floor(T),k=Math.floor(M),_=T-S,L=M-k;if(S>=0&&S<f-1&&k>=0&&k<i-1){let F=4*(S+k*f)+3,D=F+4*f,z=h[F]+(h[F+4]-h[F])*_,N=h[D]+(h[D+4]-h[D])*_,P=8-(z+(N-z)*L)*(16/255);if(P<2.3){if(P<.044)return 0;let H=Ui(u,p),G=j0(u,p),U=.075+.403*H-(.6-.36*H)*G,W=P-U;if(W<.133)return 0;E=oo(E,W*(.85+.15*oo(1,W/.75))),b=.22+.205*G+.54*P}else E=oo(E,P)}}if(E<.035)return 0;if(E>5.84||(E-.39)*g>.68)return 32767;let r=0,v=0;for(let T=w;T<w+B;T++){let M=c.getX(T)*l,S=c.getZ(T)*m;r=ea(r,M*M+S*S),v=ea(v,a.getX(T))}let y=qu(r),I=.367*v,C=E-.022,Q=y+I,R=C<Q?C/Q:(C-I)/ea(1e-4,y);return b<1/0&&(v>b&&(R=oo(R,b/v)),v*oo(1,R)<.115)||R<.081?0:oo(32767,Math.floor(R*(32767/8)))}}var{smoothstep:ta}=Qt,ac=[];for(let[e,t]of[ec,tc,oc].entries()){let n=0;for(let o=1;o<t.length;o++){let[s,c]=t[o-1],a=t[o][0]-s,A=t[o][1]-c,d=Math.hypot(a,A);ac.push({x:s,z:c,along:n,route:e,len:d,u:a/d,v:A/d}),n+=d}}function Yu(e,t){let n=t===1?1:ta(e,1.14,2.4),o=t===0?ta(e,13,16):t===1?ta(e,14,16):ta(e,10,12);return n*(1-o)}function r3(e,t){let n=2,o,s,c;for(let i of ac){let l=e-i.x,m=t-i.z;if(Math.abs(l)>2||Math.abs(m)>2)continue;let u=l*i.u+m*i.v,x=m*i.u-l*i.v,p=Math.max(0,Math.min(u,i.len)),w=(u-p)**2+x*x;w>=n||(n=w,o=i,s=p,c=x)}if(!o)return 0;let a=o.route,A=o.along+s,d=Math.abs((c<0?-1:1)*Math.sqrt(n)-Ds(A,a))/zs(A,a),h=1-ta(d,.22,1.13),f=ta(d,.75,1.16)*(1-ta(d,1.16,1.86));return Yu(A,a)*(-.072*h+f*(.023+.012*Math.sin(A*4.3)))}function a3(e,t,n,o){e.updateWorldMatrix(!0,!1);let s=e.geometry,c=s.attributes.position,a=s.index.array,A=e.matrixWorld,d=new Y(0,1,0).transformDirection(A),h=new Y().setFromMatrixScale(A);if(d.y<.999)throw Error("Expected upright island");let f=new Float32Array(c.count*3),i=new Uint8Array(c.count),l=new Y,m=new Map;for(let u=0;u<c.count;u++){if(l.fromBufferAttribute(c,u).applyMatrix4(A),l.y<.09&&l.y>-.04){let x=C1(n,l.x,l.y,l.z,o);x!==l.y&&(c.setY(u,c.getY(u)+(x-l.y)/h.y),l.y=x)}if(l.x>-12&&l.x<28&&l.z>-19&&l.z<16&&l.y>.14){let x=r3(l.x,l.z)+Fs(l.x,l.y,l.z,t);x!==0&&(c.setY(u,c.getY(u)+x/h.y),l.y+=x,i[u]=1)}n&&l.y<.17&&l.y>-.058&&(l.z>13&&l.z<18&&l.x>8&&l.x<14||l.z<-16&&l.z>-21&&l.x>-11&&l.x<-6)&&(i[u]=1),l.toArray(f,u*3)}c.needsUpdate=!0;for(let u=0;u<a.length;u+=3){if(!(i[a[u]]||i[a[u+1]]||i[a[u+2]]))continue;let x=3*a[u],p=3*a[u+1],w=3*a[u+2],B=f[x],g=f[x+2],E=f[p]-B,b=f[p+2]-g,r=f[w]-B,v=f[w+2]-g,y=E*v-b*r;if(Math.abs(y)<1e-7)continue;let I={i:x,j:p,l:w,x:B,z:g,u:E,v:b,a:r,b:v,det:y};for(let C=Math.floor(B+Math.min(0,E,r));C<=B+Math.max(0,E,r);C++)for(let Q=Math.floor(g+Math.min(0,b,v));Q<=g+Math.max(0,b,v);Q++){let R=128*C+Q;m.has(R)||m.set(R,[]),m.get(R).push(I)}}return(u,x)=>{for(let p of m.get(Math.floor(u)*128+Math.floor(x))||[]){let w=u-p.x,B=x-p.z,g=(w*p.b-B*p.a)/p.det,E=(B*p.u-w*p.v)/p.det;if(g>=-1e-5&&E>=-1e-5&&g+E<=1.00001){let b=f[p.i+1],r=f[p.j+1]-b,v=f[p.l+1]-b;return{y:b+g*r+E*v,sx:(r*p.b-v*p.v)/p.det,sz:(v*p.u-r*p.a)/p.det}}}}}function ju(e,t,n,o){let s=a3(e,t,n,o),c=1366,a=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,A=[],d=[],h=[],f=[],i=[],l=new ft,m=0;function u(y,I,C,Q,R,T,M){let S=s(y,I);if(!S||Math.abs(S.sx)+Math.abs(S.sz)>.65)return;l.set(M);let k=Math.cos(R),_=Math.sin(R);for(let U=0,W=1+5*(C>.12?9:6);U<W;U++)a();let L=Math.imul(Math.round(y*991),73856093)^Math.imul(Math.round(I*991),19349663)|1,F=()=>(L=Math.imul(L,1664525)+1013904223>>>0)/4294967296,D=C>.12,z=D?22:C>=.049?13:7,N=D?6:C>=.049?4:2,P=A.length/3,H=++m*.618034%1,G=Vi({lobes:[F()*6.28,F()*6.28,F()*6.28],deep:[.05+.09*F(),.03+.05*F(),.04*F()],lean:(F()-.5)*.5,off:[(F()-.5)*.3,(F()-.5)*.3],big:D});Ki(G,z,N,P,(U,W,V,j)=>{let O=k*C*U-_*Q*V,X=_*C*U+k*Q*V,re=S.y+S.sx*O+S.sz*X,ee=j===0?s(y+O,I+X):null;A.push(y+O,ee?Math.min(ee.y,re)-.012-.05*C:re+T*W,I+X),d.push(l.r,l.g,l.b),f.push(C),i.push(H,W)},h)}let x=[11310198,12493958,12034437,9865077,14401427,11702640];for(let y of ac){let I=a()*y.len,C=y.along+I,Q=y.route;if(Yu(C,Q)<.78||a()<.25)continue;let R=a()<.5?-1:1,T=Ds(C,Q)+R*zs(C,Q)*(.62+a()*.51),M=y.x+y.u*I-y.v*T,S=y.z+y.v*I+y.u*T,k=Math.atan2(y.v,y.u),_=a()<.39?.122+a()*.1:.052+a()*.05;u(M,S,_,_*(.51+.31*a()),k+a()*2-1,.01+.11*_,x[Math.floor(a()*5)])}let p=h.length,w=A.length/3,B=0;if(n){let C=function(Q,R,T,M,S,k){let _=Math.cos(T),L=Math.sin(T);for(let F=0;F<S;F++){let D=F?M*(.09+.49*a()**2):M,z=F?(a()-.5)*k:0,N=F?(a()-.5)*(.34+.65*D):0,P=Q+_*z-L*N,H=R+L*z+_*N,G=s(P,H);if(!G||G.y<o-.23*D||G.y>o+.04||I.some(([V,j,O])=>(P-V)**2+(H-j)**2<(.88*(D+O))**2))continue;I.push([P,H,D]);let U=.002+D*(.21+.24*a()),W=y[Math.floor(a()*y.length)];u(P,H,D,D*(.55+.33*a()),T+.9*(a()-.5),U,W)}};c=941;let y=[8552050,9073496,6643286,9535601,11244652,12692878],I=[];C(9.49,15.72,-.89,.108,18,1.37),C(10.1,15.43,-.76,.037,10,.79),C(11.73,14.64,.34,.065,13,1),C(12.45,15.28,.79,.15,17,1.32),C(12.01,15.11,.66,.048,8,.66),C(-9.76,-17.37,-.7,.106,12,.92),C(-8.09,-18.62,-.58,.096,13,1.17),c=409,B=h.length;for(let Q of ac){if(Q.route===1)continue;let R=Q.route===0?13.6:10.2,T=zs(Q.along,Q.route);if(!(Q.along<R))for(let M=0;M<2;M++){let S=a()*Q.len,k=M%2?1:-1,_=a()<.34,L=_?.085+.1*a():.026+.045*a(),F=Ds(Q.along+S,Q.route)+k*T*(.66+.42*a()),D=Q.x+Q.u*S-Q.v*F,z=Q.z+Q.v*S+Q.u*F,N=s(D,z);if(!(!N||N.y<o+.012||I.some(([P,H,G])=>(D-P)**2+(z-H)**2<(L+G)**2))){I.push([D,z,L]),u(D,z,L,L*(.55+.3*a()),a()*6,.01+.17*L,x[Math.floor(a()*5)]);for(let P=0;P<1+(_?1:0);P++){let H=6.28*a(),G=L*1.3+.22*a(),U=.01+.022*a();u(D+G*Math.cos(H),z+G*Math.sin(H),U,U*(.55+.4*a()),a()*5,.005+.3*U,x[Math.floor(a()*6)])}}}}}let g=new at;g.setAttribute("position",new ze(A,3)),g.setAttribute("color",new ze(d,3)),g.setAttribute("girth",new ze(f,1)),g.setAttribute("worn",new ze(i,2)),g.setIndex(h),g.computeVertexNormals();let E=new Ie(g,new it({vertexColors:!0,side:lt}));E.name="path_shale",E.userData.shingleTriangles=(h.length-p)/3,E.userData.landingTriangles=B?(h.length-B)/3:0;let b=h.length>p;b&&(E.onBeforeRender=(y,I,C)=>{let{x:Q,y:R,z:T}=C.position,M=(Q-11)**2+(T-15)**2+R*R<36**2||(Q+9)**2+(T+18)**2+R*R<36**2;g.setDrawRange(0,M?h.length:p)});let r=b?`
    if(gl_VertexID>=${w}){
      vec3 offset=position-cameraPosition;
      transformed.y-=.112*smoothstep(400.,1024.,dot(offset,offset));
    }`:"",v=E.material;return v.customProgramCacheKey=()=>"worn-path-"+w,v.onBeforeCompile=y=>{y.uniforms.uGardenBrush=Ao(),y.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn,vWornAt,vWornN;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      ${r}
      vWorn=vec3(worn,girth);vWornAt=position;vWornN=normal;`),y.fragmentShader=xn+`varying vec3 vWorn,vWornAt,vWornN;
`+Ka+y.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec4 wash=texture2D(uGardenBrush,(vWornAt.xz+vWornAt.y*vec2(.83,.67))*1.8);
      vec3 rock=wornStone(diffuseColor.rgb,vWornAt,normalize(vWornN),cameraPosition,vWorn,${Number.isFinite(o)?o.toFixed(4):"-99."});

      float dust=(1.-smoothstep(-.02,.42,vWorn.y+.5*(wash.r-.5)))*smoothstep(.02,.07,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."}));
      rock=mix(rock,vec3(.52,.37,.19)*(.7+.5*wash.g),.62*dust);

      diffuseColor.rgb=mix(rock,rock*vec3(1.42,1.30,1.10)+vec3(.030,.024,.014),smoothstep(.10,.40,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."})));

      { float v=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),up=smoothstep(.10,.40,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."})),k=clamp(.46/max(v,.02),1.,5.);
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(v)*vec3(1.16,1.,.76),.45)*k,.74*up); }`)},E}function Ju(e,t,n,o,s){let c=[],a=[],A=[],d=[],h=[-1,1],f=2477,i=()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296;function l(m,u){let x=Ui(m,u),p=j0(m,u);if(x>.46||i()+.92*x>1.13*p-.28||Hs(m,u,n,o)<.63)return;let w=e(m-.18,u)-e(m+.18,u),B=e(m,u-.18)-e(m,u+.18),g=Math.atan2(B,w),E=g+.8*(i()-.5),b=Math.cos(g),r=Math.sin(g),v=.62+.25*p+.36*i(),y=new ft(6260064),I=new ft(13752944).lerp(new ft(10009956),i());for(let C=0;C<4;C++){let Q=E+(C-1.5)*.69+.46*(i()-.5),R=Math.cos(Q),T=Math.sin(Q),M=(i()-.5)*.11,S=.039+.043*(C%2),k=m-b*S-r*M,_=u-r*S+b*M,L=e(k,_)-.017,F=v*(.094+.097*i()),D=v*(.154+.184*i()),z=v*(.009+.007*i()),N=(.95+.2*i())*F,P=Math.min(.57,Math.sqrt(2.2*N)),H=I.clone().multiplyScalar(.85+.32*i()),G=y.clone().lerp(H,.26),U=y.clone().lerp(H,.61),W=c.length/3,V=C%2?.6:-.6,j=(O,X,re,ee,ce)=>{let te=re+V*O*(1-ce)*.28;c.push(k+R*O-T*te,L+X+V*re,_+T*O+R*te);let $=re<0?.89:1.06;a.push(ee.r*$,ee.g*$,ee.b),A.push(k,L,_,ce*P)};for(let O of h)j(0,0,O*z*.12,y,0);for(let O of h)j(.23*D,.41*F,O*z*.89,G,.33);for(let O of h)j(.56*D,.755*F,O*z*.53,U,.66);j(D,N,0,H,1);for(let O=W;O<W+4;O+=2)d.push(O,O+2,O+1,O+1,O+2,O+3);d.push(W+4,W+6,W+5)}}if(s){let{N:m,x0:u,z0:x,cw:p,ch:w,h:B}=s,g=.0225;for(let E=0;E<m-1;E++)for(let b=0;b<m-1;b++){let r=b+m*E,v=B[r],y=B[r+1],I=B[r+m],C=u+(b+.5)*p,Q=x+(E+.5)*w;v<g!=y<g&&l(C+p*(g-v)/(y-v),Q),v<g!=I<g&&l(C,Q+w*(g-v)/(I-v))}}return J0(c,a,A,d,t,"path_grass")}function J0(e,t,n,o,s,c,a=null){let A=new at;A.setAttribute("position",new ze(e,3)),A.setAttribute("color",new ze(t,3)),A.setAttribute("baseAndT",new ze(n,4)),A.setIndex(o);let d=new Float32Array(e.length);for(let i=1;i<d.length;i+=3)d[i]=1;A.setAttribute("normal",new Ue(d,3));let h=new it({side:lt,vertexColors:!0});h.customProgramCacheKey=()=>a?"verge-near":"verge",h.onBeforeCompile=i=>{i.fragmentShader&&(i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);`)),Object.assign(i.uniforms,{field:s.uTex,fieldMin:s.uMin,fieldSize:s.uSize,lean:s.uLean}),i.vertexShader=`attribute vec4 baseAndT;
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
${a?`      transformed=mix(transformed,base,smoothstep(${a[0].toFixed(1)},${a[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let f=new Ie(A,h);return f.name=c,f}var{min:Z0,max:s3,abs:sc,sin:X0,cos:$0,sqrt:i3,PI:c3}=Math;function l3(e,t){return sc(e-Er.x)<Er.w/2+.12&&t>0||sc(e-1.466)<1.16&&t<-7?0:t>0&&Z0(sc(e+1.921),sc(e-5.838))<.62?.55:1}function Xu(e,t,n,o=!1){let s=[],c=[],a=[],A=[],d=new nt().fromArray(n).invert(),h=4127,f=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296,i=new Y,l=new Y,m=[new ft(4550730),new ft(9682278)],u=[new ft(6717498),new ft(12898406)],x=[new ft(9075524),new ft(15519882)];function p(v,y,I,C,Q,R,T,M,[S,k],_){let L=s.length/3,F=-Q,D=C,z=.86+.28*f(),N=(P,H)=>{let G=M*P*P,U=T*H*(P<.01?.45:1),W=S.clone().lerp(k,P**1.2);s.push(v+C*G+F*U,y+R*P*(1-.13*P*M/R),I+Q*G+D*U);let V=z*(H<0?.9:1.05)*(.62+.38*Z0(1,P*2.4));c.push(W.r*V,W.g*V,W.b*V),a.push(v,y,I,P*_)};N(0,-1),N(0,1),N(.42,-1),N(.42,1),N(.78,-.62),N(.78,.62),N(1,0);for(let P=L;P<L+4;P+=2)A.push(P,P+2,P+1,P+1,P+2,P+3);A.push(L+4,L+6,L+5)}let{x:[w,B],z:[g,E]}=xt;for(let[v,y,I,C,Q,R,T]of[[w,E,1,0,0,1,B-w],[w,g,1,0,0,-1,B-w],[w,g,0,1,-1,0,E-g],[B,g,0,1,1,0,E-g]])for(let M=-.04;M<T+.04;M+=.06+.085*f()){let S=.5+.5*X0(M*2.1+v*3+y)*$0(M*.83+y*2+1),k=.015+.1*f()*f(),_=v+I*M+Q*k,L=y+C*M+R*k,F=l3(_,L),D=f(),z=f()<.13,N=f()<.1,P=f();if(!F||D>.34+.8*S)continue;i.set(_,0,L).applyMatrix4(d);let H=e(i.x,i.z)+Fs(i.x,e(i.x,i.z),i.z,n)-.03,G=F*(.17+.32*S*(.45+.55*f())),U=o?3:z?4:5;for(let W=0;W<U;W++){let V=((W+.5)/U-.5)*c3*.92+(f()-.5)*.35,j=Q*$0(V)+I*X0(V),O=R*$0(V)+C*X0(V);l.set(j,0,O).transformDirection(d);let X=N&&W===1,re=G*(X?1.45:.62+.55*f())*(z?.62:1),ee=X?.0045:z?.03+.014*f():.014+.013*f();p(i.x+(f()-.5)*.05*l.z,H,i.z-(f()-.5)*.05*l.x,l.x,l.z,re,ee*(o?1.35:1),re*(X?.22:z?.95:.34+.5*f()),X?x:P+.3*f()>.58?u:m,Z0(.42,i3(s3(.02,re))*.62))}}let b=J0(s,c,a,A,t,"wall_grass"),r=b.geometry.index;return b.userData.lod={near:r,far:new Ue(new r.array.constructor(0),1),on:"near"},b}var $u=1,Zu=e=>e.toArray?e.toArray():e,f3=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],ic=e=>{let t=Math.hypot(e[0],e[1],e[2]);return[e[0]/t,e[1]/t,e[2]/t]},ed=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],el=(e,t)=>e[t].kids.reduce((n,o)=>e[o].r>e[n].r?o:n,e[t].kids[0]);function A3(e,t,n){return el(e,t)===n?Math.min(e[t].r,e[n].r*1.25):e[n].r*1.08}function td(e,t,n,o){let s=(A,d)=>ic(f3(Zu(e[d].p),Zu(e[A].p))),c=s(t,n);if(o===0&&e[t].parent>=0&&el(e,t)===n){let A=s(e[t].parent,t);c=ic([c[0]+A[0],c[1]+A[1],c[2]+A[2]])}if(o===1&&e[n].kids.length){let A=s(n,el(e,n));c=ic([c[0]+A[0],c[1]+A[1],c[2]+A[2]])}let a=ic(ed(c,Math.abs(c[1])<.95?[0,1,0]:[1,0,0]));return{t:c,u:a,w:ed(c,a)}}var od=e=>{let t=Math.sin(e*12.9898+4.1)*43758.5453;return .05+.95*(t-Math.floor(t))},cc=`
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
}`;function nd({grown:e,atlas:t,barkMap:n,leafCutout:o,domes:s,sun:c,shadow:a,shadowFrag:A,tree:d,time:h,paint:f,trunk:i,wind:l,sceneSun:m,sceneLive:u}){let{nodes:x,L:p}=e,w=new Y(0,1,0),B=c.value.clone().normalize().lerp(new Y(.92,.6,-.1).normalize(),.45).normalize(),g=(se,ge)=>{let ne=se.clone().normalize(),ae=new Y().crossVectors(Math.abs(ne.y)<.95?w:new Y(1,0,0),ne).normalize(),Ce=new Y().crossVectors(ne,ae),Se=new Map,Be=De=>Math.floor(De.dot(ae)/ge)*4096+Math.floor(De.dot(Ce)/ge);for(let De of p){let oe=Be(De.c),ve=De.c.dot(ne),Ae=Se.get(oe);(Ae===void 0||ve>Ae)&&Se.set(oe,ve)}return De=>{let oe=0,ve=0,Ae=Math.floor(De.dot(ae)/ge),Me=Math.floor(De.dot(Ce)/ge);for(let q=-1;q<=1;q++)for(let fe=-1;fe<=1;fe++){let be=Se.get((Ae+q)*4096+Me+fe);if(be!==void 0){let Re=q||fe?.5:1;oe+=be*Re,ve+=Re}}return ve?Math.max(0,oe/ve-De.dot(ne)):0}},E=g(B,.35),b=g(new Y(.1,1,.05),.45),r=s.map(se=>({c:new Y(...se.c),r:new Y(...se.r)})),v=se=>{let ge=-1e9,ne=w.clone();for(let ae of r){let Ce=se.clone().sub(ae.c).divide(ae.r),Se=1-Ce.length();Se>ge&&(ge=Se,ne=Ce.divide(ae.r).normalize())}return ne},y=se=>Object.assign(se.uniforms,{uSunG:{value:B},uTrunkSway:d.uTrunk,uTreeBase:d.uBase,uTreeHeight:d.uHeight,uGTime:h,uWindDir:{value:l.dir},uWindAdv:{get value(){return l.adv}},uRock:d.uFlutter,uPaintV:{value:f.tex},uPaintBox:{value:f.box},uShMatrix:a.matrix,uShMap:a.map,uShSize:a.size,uShOn:a.on,uShLite:a.lite}),I=[],C=[],Q=[],R=[],T=[],M=[],S=[],k=[],_=[];p.forEach((se,ge)=>{let ne=new Y().crossVectors(se.n,se.t).normalize(),ae=se.s*.4,Ce=se.s*.55,Se=Math.exp(-.5*E(se.c)),Be=Math.exp(-.42*b(se.c)),De=v(se.c),oe=x[se.k].p,ve=od(se.k),Ae=se.cell%4/4,Me=(se.cell/4|0)/4,q=.01,fe=ge*4;for(let[be,Re,Qe,tt]of[[-1,-.15,0,0],[1,-.15,1,0],[1,1.85,1,1],[-1,1.85,0,1]])I.push(se.c.x+ne.x*be*ae+se.t.x*Re*Ce,se.c.y+ne.y*be*ae+se.t.y*Re*Ce,se.c.z+ne.z*be*ae+se.t.z*Re*Ce),C.push(Ae+q+Qe*(.25-2*q),Me+q+(1-tt)*(.25-2*q)),Q.push(Se,Be),R.push(se.c.x,se.c.y,se.c.z),T.push(se.seed),M.push(se.n.x,se.n.y,se.n.z),S.push(De.x,De.y,De.z),k.push(oe.x,oe.y,oe.z,ve);_.push(fe,fe+1,fe+2,fe,fe+2,fe+3)});let L=new at;L.setAttribute("position",new ze(I,3)),L.setAttribute("uv",new ze(C,2)),L.setAttribute("aLight",new ze(Q,2)),L.setAttribute("aLeaf",new ze(R,3)),L.setAttribute("aSeed",new ze(T,1)),L.setAttribute("aLeafN",new ze(M,3)),L.setAttribute("aHull",new ze(S,3)),L.setAttribute("aClus",new ze(k,4)),L.setIndex(_),L.computeBoundingSphere();let F=new it({map:t,alphaTest:.5,side:lt});F.onBeforeCompile=se=>{y(se),se.vertexShader=`attribute vec2 aLight; attribute vec3 aLeaf; attribute float aSeed; attribute vec3 aLeafN; attribute vec3 aHull; attribute vec4 aClus;
      uniform vec3 uSunG; uniform mat4 uShMatrix; uniform sampler2D uPaintV; uniform vec4 uPaintBox;
      varying vec4 vShCoord; varying float vLit, vSky, vGlow, vUnder, vSeed, vPaint, vPW, vClus, vFar;
${cc}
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
`+A+se.fragmentShader.replace("#include <map_fragment>",o).replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},F.customProgramCacheKey=()=>"grown-leaves-2";let D=new Ie(L,F);D.name="GrownLeaves",D.castShadow=!0,D.renderOrder=1;let z=(se,ge)=>{let ne=new Hr({depthPacking:Fr});return ne.onBeforeCompile=ae=>{y(ae),ae.vertexShader=se(ae.vertexShader)},ne.customProgramCacheKey=()=>ge,ne};D.customDepthMaterial=z(se=>`attribute vec3 aLeaf; attribute float aSeed; attribute vec4 aClus;
${cc}
`+se.replace("#include <project_vertex>",`
      { float h = clamp((aLeaf.y - uTreeBase) / max(uTreeHeight, 1.0), 0.0, 1.0);
        vec3 rel = transformed - aLeaf; float f = .10 * sin(uGTime * 3.1 + aSeed * 37.) * h;
        vec3 q = aLeaf + rel + vec3(0., f * rel.x, f * rel.z * .5);
        q = aClus.xyz + rockAbout(q - aClus.xyz, aClus.xyz, aClus.w);
        transformed = q + trunkShift(aLeaf.y); }
      #include <project_vertex>`),"grown-leaves-depth-v2");let N=[],P=[],H=[],G=[],U=[],W=[],V=[],j=[],O=new Float32Array(x.length);for(let se=1;se<x.length;se++)O[se]=O[x[se].parent]+x[se].p.distanceTo(x[x[se].parent].p);let X=i.uv.v0+i.uv.dv*(x[0].p.y-i.cutY),re=i.uv.dv,ee=i.uv.u0+.5,ce=new Int32Array(x.length).fill(-1);for(let se=e.hangFrom;se<x.length;se++){let ge=se;for(;ge>=e.hangFrom;)ge=x[ge].parent;ce[se]=ge}let te=(se,ge)=>[Math.exp(-.5*E(se)),Math.exp(-.42*b(se)),ge],$=(se,ge,ne,ae,Ce,Se,Be)=>{let[De,oe]=te(se,ne);for(let ve=0;ve<=ae;ve++){let Ae=ve/ae*Math.PI*2,Me=[0,1,2].map(q=>ge.u[q]*Math.cos(Ae)+ge.w[q]*Math.sin(Ae));Be.push(N.length/3),N.push(se.x+Me[0]*ne,se.y+Me[1]*ne,se.z+Me[2]*ne),P.push(...Me),H.push(ee+$u*ve/ae,Ce),G.push(ee+$u*ve/ae,Ce),U.push(0),W.push(De,oe,ne),V.push(...Se)}};for(let se=1;se<x.length;se++){let ge=x[se],ne=ge.parent,ae=x[ne];if(ge.p.distanceTo(ae.p)<1e-4)continue;let Ce=A3(x,ne,se),Se=Math.max(Ce,ge.r),Be=Se>.15?16:Se>.08?12:Se>.03?6:4,De=[],oe=[],ve=ce[se]>=0?[x[ce[se]].p.x,x[ce[se]].p.y,x[ce[se]].p.z,od(ce[se])]:[0,0,0,0];$(ae.p,td(x,ne,se,0),Ce,Be,X+re*O[ne],ve,De),$(ge.p,td(x,ne,se,1),ge.kids.length?ge.r:ge.r*.12,Be,X+re*O[se],ve,oe);for(let Ae=0;Ae<Be;Ae++)j.push(De[Ae],oe[Ae],De[Ae+1],De[Ae+1],oe[Ae],oe[Ae+1])}let Z=e.junction,pe=N.length/3;if(Z){let se=new Y;for(let ge=0;ge<Z.count;ge++){se.fromArray(Z.P,ge*3);let[ne,ae]=te(se,.25);N.push(Z.P[ge*3],Z.P[ge*3+1],Z.P[ge*3+2]),P.push(Z.N[ge*3],Z.N[ge*3+1],Z.N[ge*3+2]),H.push(Z.UV[ge*2],Z.UV[ge*2+1]),G.push(Z.UV2[ge*2],Z.UV2[ge*2+1]),U.push(Z.W[ge]),W.push(ne,ae,.25),V.push(0,0,0,0)}for(let ge of Z.I)j.push(pe+ge)}let ue=new at;ue.setAttribute("position",new ze(N,3)),ue.setAttribute("normal",new ze(P,3)),ue.setAttribute("uv",new ze(H,2)),ue.setAttribute("aUv2",new ze(G,2)),ue.setAttribute("aBlend",new ze(U,1)),ue.setAttribute("aLight",new ze(W,3)),ue.setAttribute("aRock",new ze(V,4)),ue.setIndex(j),ue.computeBoundingSphere();let le=new it({map:n||Object.assign(new qo(new Uint8Array([140,110,80,255]),1,1),{needsUpdate:!0})});le.onBeforeCompile=se=>{y(se),Object.assign(se.uniforms,{uSceneSun:m,uSceneLive:u,uForkY:{value:x[0].p.y}}),se.vertexShader=`attribute vec3 aLight; attribute vec2 aUv2; attribute float aBlend; attribute vec4 aRock; uniform mat4 uShMatrix;
      varying vec4 vShCoord; varying float vSunB, vSkyB, vBlend, vGirth; varying vec3 vNB, vWB; varying vec2 vUv2;
${cc}
`+se.vertexShader.replace("#include <project_vertex>",`
      { vec3 P0 = transformed;
        if (aRock.w > 0.) transformed = aRock.xyz + rockAbout(transformed - aRock.xyz, aRock.xyz, aRock.w);
        transformed += trunkShift(P0.y);
        vNB = normalize(normal); vWB = P0; vSunB = aLight.x; vSkyB = aLight.y; vGirth = aLight.z; vUv2 = aUv2; vBlend = aBlend; vShCoord = uShMatrix * vec4(transformed, 1.); }
      #include <project_vertex>`),se.fragmentShader=`uniform vec3 uSunG, uSceneSun; uniform float uSceneLive, uForkY; varying float vSunB, vSkyB, vBlend, vGirth; varying vec3 vNB, vWB; varying vec2 vUv2;
`+A+se.fragmentShader.replace("#include <map_fragment>","vec3 barkTex = mix(texture2D(map, vMapUv).rgb, texture2D(map, vUv2).rgb, vBlend);").replace("#include <opaque_fragment>",`
      float shadow = meadowShadow();
      vec3 key = normalize(mix(vec3(.840, .242, .485), uSceneSun, uSceneLive));
      float fs = sceneFacing(vNB, key) * mix(1., shadow, uSceneLive);
      vec3 trunkLook = barkTex * vec3(.94, .94, .91) * mix(1., (.40 + .72 * fs) * sceneShadowContrast(fs), uSceneLive);
      float f = smoothstep(-.1, .7, dot(normalize(vNB), uSunG)) * vSunB * mix(1., shadow, .6);
      vec3 crownLook = (mix(vec3(.050, .044, .040), vec3(.30, .24, .17), f) + vec3(.02, .03, .045) * vSkyB)
                     * clamp(.95 + .30 * (dot(barkTex, vec3(.2126, .7152, .0722)) / .20 - 1.), .70, 1.25);
      outgoingLight = mix(trunkLook, crownLook, max(smoothstep(uForkY + .3, uForkY + 1.8, vWB.y), 1. - smoothstep(.04, .09, vGirth)));
      #include <opaque_fragment>`)},le.customProgramCacheKey=()=>"grown-bark-2";let me=new Ie(ue,le);me.name="GrownBark",me.castShadow=!0,me.customDepthMaterial=z(se=>`attribute vec4 aRock;
${cc}
`+se.replace("#include <project_vertex>",`
      { vec3 P0 = transformed;
        if (aRock.w > 0.) transformed = aRock.xyz + rockAbout(transformed - aRock.xyz, aRock.xyz, aRock.w);
        transformed += trunkShift(P0.y); }
      #include <project_vertex>`),"grown-bark-depth-v2");let he=new Wt(.27,.42,1,10,1,!0),[Te,Fe]=[new Y(...i.base),x[0].p],ke=new Ie(he,new it({colorWrite:!1,depthWrite:!1}));ke.position.copy(Te).lerp(Fe,.5),ke.scale.set(1,Te.distanceTo(Fe),1),ke.quaternion.setFromUnitVectors(w,Fe.clone().sub(Te).normalize()),ke.castShadow=!0,ke.name="GrownTrunkShadow";for(let se of[me,D,ke])se.userData.shadowDynamic=!0;return console.info(`tree: grown, ${x.length} nodes (${x.length-e.hangFrom} hanging), ${p.length} leaves, ${j.length/3} bark triangles (${Z?Z.I.length/3:0} the fork's)`),[me,D,ke]}var u3=843534932,d3=80,h3=20,m3=18,p3=18;function rd(e){let t=new DataView(e);if(t.getUint32(0,!0)!==u3)throw new Error("tree-grown.bin: not a grown tree (TRG2)");let n=t.getUint32(4,!0),o=t.getUint32(8,!0),s=[0,1,2].map(m=>t.getFloat32(12+m*4,!0)),c=m=>t.getFloat32(40+m*4,!0),a=t.getUint32(32,!0),A=t.getUint32(36,!0),d={cutY:t.getFloat32(24,!0),hangFrom:t.getUint32(28,!0),run:{u0:c(0),v0:c(1),dv:c(2)},treeBox:[[c(3),c(4),c(5)],[c(6),c(7),c(8)]],nodes:[],L:[],junction:null},{nodes:h,L:f}=d,i=d3;for(let m=0;m<n;m++,i+=h3){let u={p:new Y(t.getFloat32(i,!0),t.getFloat32(i+4,!0),t.getFloat32(i+8,!0)),r:t.getFloat32(i+12,!0),parent:t.getInt32(i+16,!0),kids:[]};h.push(u),u.parent>=0&&h[u.parent].kids.push(m)}let l=m=>t.getInt8(i+m)/127;for(let m=0;m<o;m++,i+=m3)f.push({c:new Y(s[0]+t.getInt16(i,!0)/1e3,s[1]+t.getInt16(i+2,!0)/1e3,s[2]+t.getInt16(i+4,!0)/1e3),n:new Y(l(6),l(7),l(8)).normalize(),t:new Y(l(9),l(10),l(11)).normalize(),s:.1+t.getUint8(i+12)/255*.4,cell:t.getUint8(i+13),seed:t.getUint8(i+14)/255,k:t.getUint16(i+16,!0)});if(a){let m=d.junction={count:a,P:new Float32Array(a*3),N:new Float32Array(a*3),UV:new Float32Array(a*2),UV2:new Float32Array(a*2),W:new Float32Array(a),I:new Uint16Array(A)};for(let u=0;u<a;u++,i+=p3){for(let x=0;x<3;x++)m.P[u*3+x]=s[x]+t.getInt16(i+x*2,!0)/1e3,m.N[u*3+x]=t.getInt8(i+6+x)/127;m.W[u]=t.getUint8(i+9)/255;for(let x=0;x<2;x++)m.UV[u*2+x]=t.getInt16(i+10+x*2,!0)/2048,m.UV2[u*2+x]=t.getInt16(i+14+x*2,!0)/2048}for(let u=0;u<A;u++,i+=2)m.I[u]=t.getUint16(i,!0)}return d.origin=s,d}var oa={x0:21.507,x1:37.507000000000005,y0:3.114,y1:21.114,trunk_base_world:[29.507,1.114,-3.097],painted_crown_extent_m:{dx:[-3.4000000000000004,6.9],dy:[4.3,15.2]},reference_trunk_base_px:[3013,1060],px_per_m:30.624,note:"V223: keep-probability of a leaf by its drawn (x, y) in the world; the painting crown relative to its own trunk base, placed on ours (scripts/crown_mask.py)"};var v3=to.has("house"),ad={front:4.24,rear:4.28};function sd(e,t,n,o,s,c,a){let A=h=>new t.Color(...h.map(f=>f/255)).convertSRGBToLinear(),d={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:A(n.lit_srgb)},uFrontLit:{value:A(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:A(n.shade_srgb)},uRearShade:{value:A(n.rear_shade_srgb)},uPlasterMedian:{value:A(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:A([127,128,110])},uPlasterSun:o,uPlasterLive:a,uLimeTile:yn.lime,uShMatrix:s.matrix,uShMap:s.map,uShSize:s.size,uShOn:s.on,uShLite:s.lite,uHwOpen:nn.rect,uHwOpenWall:nn.wall,uHwOpenKind:nn.kind};e.onBeforeCompile=h=>{Object.assign(h.uniforms,d),h.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
      varying vec3 vPlasterWorld; varying vec3 vPlasterNormal; varying vec3 vPlasterLocal; varying float vWallAxis;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vPlasterWorld=(modelMatrix*vec4(position,1.0)).xyz;
      vPlasterLocal=vec3(position.x,-position.z,position.y);





      vWallAxis=abs(normal.x)>abs(normal.z) ? 1. : 0.;
      vQuietSide=(abs(normal.x)>.75 && position.x<uWearBounds.x+.10) ? 1. : 0.;
      vec3 wallNormal=abs(normal.x)>abs(normal.z) ? vec3(sign(normal.x),0.,0.) : vec3(0.,0.,sign(normal.z));
      if(abs(normal.y)>.9) wallNormal=vec3(0.,sign(normal.y),0.);
      vPlasterNormal=inverseTransformDirection(normalize(normalMatrix*wallNormal),viewMatrix);
      vec3 radial=vec3(vPlasterWorld.x-uPlasterCenter.x,0.,vPlasterWorld.z-uPlasterCenter.z);
      if(dot(vPlasterNormal,radial)<0.)vPlasterNormal=-vPlasterNormal;
      vShCoord=uShMatrix*vec4(vPlasterWorld,1.0);   // (the house's bend is added after this, web/src/main.js)`),h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP


      vec4 paint=plasterPaint(map,vMapUv); float run=max(uGablePaint,step(.5,vWallAxis)*(1.-smoothstep(22.,42.,1./gl_FragCoord.w)));
      if(run>0.) paint.rgb=mix(paint.rgb,mix(texture2D(map,vMapUv,6.+2.5*uGablePaint).rgb,paint.rgb,.20),run);
      diffuseColor*=paint;
      #endif`),h.fragmentShader=`
      vec4 plasterPaint(sampler2D pigmentMap,vec2 uv){


        return texture2D(pigmentMap,uv);
      }
      uniform mat4 uShMatrix; vec4 plasterSh;
      uniform vec3 uPlasterCenter,uFrontLit,uPlasterLit,uPlasterShade,uRearShade,uPlasterMedian,uPlasterSun;
      uniform float uPlasterLive,uSideTextureStrength,uGablePaint; uniform vec3 uGableMedian; varying float vQuietSide; uniform vec4 uWearBounds; varying vec3 vPlasterWorld,vPlasterNormal,vPlasterLocal; varying float vWallAxis;
`+bi+$r+Mu+c.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+h.fragmentShader.replace("#include <opaque_fragment>",`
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

      ${Qu}


      { vec4 B=uWearBounds; vec2 span=B.zw-B.xy; float west=step(q.x,.5*(B.x+B.z));


        vec2 mid_=.5*(B.xy+B.zw), walk=q, in_=max(vec2(0.),vec2(.30)-(.5*span-abs(q-mid_)));
        if(min(in_.x,in_.y)>0.){ vec2 turned=.60*atan(in_,in_.yx)/1.570796; walk+=sign(q-mid_)*(wall>.5?vec2(0.,turned.y-in_.y):vec2(turned.x-in_.x,0.)); }
        float round_=wall>.5?mix(walk.y-B.y,span.y+span.x+B.w-walk.y,west):mix(walk.x-B.z,span.y+B.z-walk.x,behind);
        round_*=43.2/(2.*(span.x+span.y));
        vec2 rake=vec2(dot(key,vec3(n.z,0.,-n.x)),key.y);
        outgoingLight*=limeRelief(vec2(round_,vPlasterLocal.z),rake,light); }


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z));
      ${v3?`{


        float far=smoothstep(30.,55.,max(1./gl_FragCoord.w,60.));


        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${ad.rear},${ad.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var x3={z:.958,top:4.55},y3={z:.99,top:4.538};function id({v:e,tri:t,rod:n,grain:o,mark:s}){let c=Pn[0],a=(c.x[0]+c.x[1])/2,A=9794382,d=7096885,h=5850422,f=12161886,i=(p,w,B,g,E)=>{t(p,w,B,E),t(p,B,g,E)};function l(p,w,B,g,E,b,r,v,y,I,C=!1){let Q=M=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([S,k])=>{let _=S*E/2,L=k*b/2,F=p(w+_,B+L,g+M);return F.uv=C?[L+B,_+w+M,.8]:[_+w,L+B+M,.8],F}),R=Q(0),T=Q(r);o(M=>M.uv),i(...T,v),i(...R.slice().reverse(),y);for(let M=0;M<4;M++){let S=(M+1)%4;i(R[M],R[S],T[S],T[M],M===2?I:y)}o(null)}function m(p,w){let B=-6.91+.558*w,g=4.218,E=.683*w,b=(R,T=0)=>{let M=.043-T;return[p(B-M,g+T,R),p(B+M,g+T,R),p(B+M,g+.144,R),p(B-M,g+.144,R)]},r=b(.01),v=b(.244),y=b(.25,.005);for(let R of[0,1,3]){let T=(R+1)%4;o(M=>[M.z+E,(R?M.y:M.x)+.59*E,.8]),i(r[R],r[T],v[T],v[R],d),i(v[R],v[T],y[T],y[R],A)}let I=.33*Math.sin(w*2.64);o(R=>{let T=R.x-a-B,M=T/.038+I;return[E+1.6*T,.37*E+.87*(R.y-g)-.016*M*M,.9]});let C=y[0],Q=y[3];for(let R=1;R<=4;R++){let T=y[0].clone().lerp(y[1],R/4),M=y[3].clone().lerp(y[2],R/4);i(C,T,M,Q,A),C=T,Q=M}o(null)}function u(){let p=(r,v,y)=>e(a+r,v,c.hinge[1]+y),B={x:a+-1.11,z:c.hinge[1]+.235,plate:s()};l(p,-1.11,1.58,.031,.094,.224,.052,h,4470061,f),B.arm=s(),n(p(-1.11,1.65,.054),p(-1.11,1.7,.235),.015,h),n(p(-1.11,1.7,.235),p(-1.11,1.636,.235),.012,f);let g=(r,v,y)=>p(-1.11+y*Math.cos(r*Math.PI/3),v,.235+y*Math.sin(r*Math.PI/3)),E=[[1.274,.005],[1.315,.083],[1.335,.094],[1.55,.115],[1.568,.141],[1.636,.034],[1.656,.023]];function b(r,v){for(let y=r;y<v;y++){let[I,C]=E[y],[Q,R]=E[y+1];for(let T=0;T<6;T++)i(g(T,I,C),g(T,Q,R),g(T+1,Q,R),g(T+1,I,C),[h,f,T%2?16764800:16770722,h,7823428,f][y])}}B.hood=s(),b(3,6),B.glass=s(),b(2,3),B.cage=s();for(let r=0;r<6;r++)n(g(r,1.33,.095),g(r,1.556,.122),.007,h);B.foot=s(),b(0,2),B.end=s();for(let r=0;r<23;r++)m(p,r);return x(e,x3),B}function x(p,{z:w,top:B}){let g=-5.355,E=0;for(;g<8.285;){let b=Math.min(.36+.13*(.5+.5*Math.sin(E*2.39)),8.285-g),r=B+.006*Math.sin(E*1.73),v=.004*Math.sin(E*3.1+.6);l(p,g+b/2,(r+B-.08)/2,w-.03+v,b+.001,r-B+.08,.03,[10324588,10982517,9732452][E%3],8219731,11574396),g+=b,E++}l(p,1.465,B-.041,w-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:u,rear:()=>x((p,w,B)=>e(2.93-p,w,-7.025-B),y3)}}function cd(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),s=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>s&&o>4.3&&e.setY(t,s)}}var Jn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},es={v:.508,height:.056,run:.42};function ld(e){let{position:t,uv:n}=e.attributes,o=e.index,s=new Set,c=new Set;for(let A=0;A<o.count;A+=3){let d=[o.getX(A),o.getX(A+1),o.getX(A+2)],h=d.every(f=>(t.getX(f)<-4.95||t.getX(f)>7.87)&&t.getY(f)>4.3&&n.getY(f)>.74&&n.getY(f)<.775);d.forEach(f=>(h?s:c).add(f))}let a=0;for(let A of s)if(!c.has(A)){let d=t.getX(A),h=t.getY(A),f=t.getZ(A),i=h+.8167*Math.abs(f+3.5125)-8.057,l=Math.min(1,Math.max(0,d<0?-4.98-d:d-7.91)/.4);n.setXY(A,f*es.run,es.v+es.height*Math.min(1,Math.max(0,l>.9?.5+i*3.2:l*.5))),a++}return{count:a,shared:s.size-a}}function fd(e){let{position:t,uv:n}=e.attributes,o=e.index,s=l=>{let m=t.getX(l),u=t.getY(l),x=t.getZ(l);return(m<Jn.x[0]||m>Jn.x[1])&&u>Jn.y[0]&&u<Jn.y[1]&&x>Jn.z[0]&&x<Jn.z[1]},c=l=>t.getX(l)>7.89&&t.getY(l)>.004&&t.getY(l)<.09&&t.getZ(l)>-5.85&&t.getZ(l)<-4.57,a=l=>t.getX(l)>7.88&&t.getX(l)<7.915&&t.getZ(l)>.705&&t.getZ(l)<.74&&t.getY(l)>3.9&&t.getY(l)<4.74,A=new Set,d=new Set,h=0,f=0;for(let l=0;l<o.count;l+=3){let m=[o.getX(l),o.getX(l+1),o.getX(l+2)];if(m.every(c)){for(let x=1;x<3;x++)o.setX(l+x,m[0]);h++}if(m.every(a)){for(let x=1;x<3;x++)o.setX(l+x,m[0]);f++}let u=m.every(s)?A:d;m.forEach(x=>u.add(x))}let i=0;for(let l of A)if(!d.has(l)){let m=t.getX(l),u=t.getY(l),x=t.getZ(l);n.setXY(l,(m+x)*es.run,es.v+es.height*(u-Jn.y[0])/(Jn.y[1]-Jn.y[0])),i++}return{count:i,shared:A.size-i,planks:h,ribbons:f}}function Ad(e,t,n,o,s,c=[]){let a=(b,r,v)=>new e.Vector3(b,r,v),A=[],d=[],h=[],f=[],i=null,l;function m(b,r,v,y){let I=new e.Color(y);for(let C of[b,r,v]){C.formNormal&&f.push([A.length/3,C.formNormal]),A.push(C.x,C.y,C.z);let Q=C.formTint||I;d.push(Q.r,Q.g,Q.b),i?h.push(...i(C)):h.push(0,0,0)}}function u(b,r,v,y){let I=r.clone().sub(b).normalize(),C=I.clone().cross(Math.abs(I.z)<.9?a(0,0,1):a(0,1,0)).normalize(),Q=I.clone().cross(C),R=T=>C.clone().multiplyScalar(v*Math.cos(T*Math.PI/3)).addScaledVector(Q,v*Math.sin(T*Math.PI/3));for(let T=0;T<6;T++){let M=R(T),S=R(T+1),k=b.clone().add(M),_=r.clone().add(M),L=b.clone().add(S),F=r.clone().add(S);m(k,L,_,y),m(L,F,_,y),m(r,_,F,y)}}function x(b,r){let v=new e.BufferGeometry;v.setAttribute("position",new e.Float32BufferAttribute(A,3)),v.setAttribute("color",new e.Float32BufferAttribute(d,3)),v.computeVertexNormals(),v.computeBoundingBox(),v.computeBoundingSphere();for(let[C,Q]of f)v.attributes.normal.setXYZ(C,Q.x,Q.y,Q.z);f.length=0;let y=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});if(b===s&&(v.setAttribute("mill",new e.Float32BufferAttribute(h,3)),y.customProgramCacheKey=()=>"painted-sills",y.onBeforeCompile=C=>{C.uniforms.uTimber=bo(),C.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),C.fragmentShader=Vo+`varying vec3 vMill;
`+C.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          ${l?"if(vLantern.w<.5) ":""}diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)}),b!==s&&(y.userData.glints=!0),n(y),b===s&&l&&$i(y,l,!0),b!==s){let C=y.onBeforeCompile,Q=y.customProgramCacheKey.bind(y);y.onBeforeCompile=(R,T)=>{C(R,T),R.fragmentShader=R.fragmentShader.replace("#include <opaque_fragment>",`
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
          #include <opaque_fragment>`)},y.customProgramCacheKey=()=>Q()+"-lever-catch"}let I=new e.Mesh(v,y);return I.name=r,I.userData.doorHardware=b!==s,I.userData.houseWarp=!0,I.userData.keepPainted=!0,I.receiveShadow=!0,b.add(I),A.length=d.length=h.length=0,I}for(let[b,r]of[o,t].entries()){if(!r)continue;let v=Pn[b],y=v.x[1]-v.x[0],I=v.y[1]-v.y[0],C=(Q,R,T)=>a(v.x[0]+y*Q,v.y[1]-I*R,T);for(let Q of[!1,!0]){let F=function(N,P){let H;N.forEach(([G,U,W,V,j],O)=>{let X=N[Math.max(0,O-1)],re=N[Math.min(N.length-1,O+1)],ee=Math.atan2(X[0]-re[0],re[2]-X[2]),ce=a(re[0]-X[0],re[1]-X[1],R*(re[2]-X[2])),te=(re[3]-X[3])/Math.max(1e-4,ce.length());ce.normalize();let $=[],Z=Q?12947025:12883546;function pe(ue){let le=Math.max(0,Math.cos(ue-1.07));return new e.Color(Z).multiplyScalar(j*(.6+.31*Math.sin(ue)+.66*le**16+.26*Math.cos(3*ue+.5)**8))}for(let ue=0;ue<P;ue++){let le=ue*2*Math.PI/P,me=V*Math.cos(le),he=V*Math.sin(le),Te=a(_.x+G+me*Math.cos(ee),_.y+U+he,T+R*(W+me*Math.sin(ee)));if(O>=9){let Fe=a(Math.cos(le)*Math.cos(ee),Math.sin(le),R*Math.cos(le)*Math.sin(ee));Te.formNormal=Fe.addScaledVector(ce,-Fe.dot(ce)-te).normalize(),Te.formTint=pe(le)}$.push(Te)}if(H)for(let ue=0;ue<P;ue++){let le=(ue+1)%P,me=O>9?Z:pe((ue+.5)*2*Math.PI/P);V>0&&m(H[ue],$[ue],$[le],me),m(H[ue],$[le],H[le],me)}H=$})},R=Q?-v.side:v.side,T=Q?v.inner:v.hinge[1],M=(N,P,H)=>C(N,P,T+R*H),S=Q?9856308:10975296,k=Q?4599331:6899249,_=M(.823,.454,0),L=(N,P,H)=>{let[G,U]=[[-1,-.81],[-.68,-1],[.68,-1],[1,-.81],[1,.81],[.68,1],[-.68,1],[-1,.81]][N%8];return a(_.x+G*(.023-P),_.y+U*(.074-P)-.009,T+R*H)};for(let N=0;N<8;N++){let P=L(N,0,.001),H=L(N+1,0,.001),G=L(N,.003,.005),U=L(N+1,.003,.005);m(P,H,G,S),m(G,H,U,N<3?k:S),m(G,U,M(.823,.454,.005),k)}F([[0,0,0,.032,.32],[0,0,.006,.032,.37],[0,0,.009,.029,1.24],[0,0,.01,.026,.57],[0,0,.012,.025,1.15],[0,0,.014,.019,.68],[0,0,.017,.016,.45],[0,0,.021,.017,1.16],[0,0,.023,.013,.69],[0,0,.046,.012,.74],[-.003,0,.054,.012,.86],[-.009,.001,.061,.012,1],[-.018,.002,.064,.011,.87],[-.026,.003,.065,.013,1.22],[-.029,.003,.065,.013,.59],[-.034,.003,.065,.011,.86],[-.06,.001,.065,.012,1.08],[-.088,-.005,.065,.014,1],[-.106,-.007,.064,.014,.91],[-.117,-.006,.061,.013,.79],[-.124,-.004,.056,.011,1.1],[-.128,-.003,.05,.008,.79],[-.129,-.003,.046,0,.47]],24);for(let N of[.454-.052/I,.454+.069/I])u(M(.823,N,0),M(.823,N,.008),.005,S),u(M(.82,N-6e-4,.0082),M(.826,N+6e-4,.0082),72e-5,k);let D=.454+.044/I;u(M(.823,D,.005),M(.823,D,.006),.0058,2431252),m(M(.823,D,.006),M(.818,D+.007,.006),M(.828,D+.007,.006),2431252);let z=[M(.5,.151,.009),M(.555,.198,.009),M(.5,.245,.009),M(.445,.198,.009)];for(let N=0;N<4;N++)u(z[N],z[(N+1)%4],.008,N<2?k:S)}for(let Q of[.17,.83]){let R=(M,S,k)=>C(M,Q+S/I,v.hinge[1]+v.side*k),T=[[.011,-.034],[.083,-.034],[.235,-.014],[.253,-.024],[.284,0],[.253,.024],[.235,.014],[.083,.034],[.011,.034]];for(let M=0;M<T.length;M++){let S=T[M],k=T[(M+1)%T.length];m(R(.063,0,.017),R(...S,.014),R(...k,.014),M<4?6047028:5455405),m(R(...S,0),R(...k,0),R(...k,.014),3155234),m(R(...S,0),R(...k,.014),R(...S,.014),M<4?9729101:3155234)}for(let M of[.061,.137,.25]){u(R(M,0,.014),R(M,0,.019),.011,5322530),u(R(M,0,.019),R(M,0,.023),.009,11700563),u(R(M,0,.023),R(M,0,.024),.0068,14858102);let S=.0028*Math.sin(38*M);u(R(M-.004,-S,.0241),R(M+.004,S,.0241),96e-5,5255716)}u(R(.018,-.059,.016),R(.018,.059,.016),.015,4469796)}x(r,v.id+"_lever")}let p=b=>{let r=b.geometry.boundingBox;return r.max.x-r.min.x<r.max.z-r.min.z?"gable":r.min.z>-3.52?"front":"rear"},w=0;function B(b,r,v,{door:y,pair:I,wall:C,underEave:Q,sunk:R=0}){let T=r/2,M=v/2,S=y?.092:.066,k=[4601385,11045210,7760717,11835493,5589042];function _(z,N,P,H,G,U,W,V=k){let j=G/2,O=Math.min(.011,j*.42),X=[[-j,U],[-j,W-O],[-j+O,W],[j-O,W],[j,W-O],[j,U]],re=++w*.381;function ee($){return X.map(([Z,pe])=>{let ue=z?b(N+Z,P+$,pe):b(N+$,P+Z,pe);return ue.boardUV=[$+re,Z+pe*.46+re*.37,1],ue})}let ce=ee((z?-1:1)*H/2),te=ee((z?1:-1)*H/2);i=$=>$.boardUV;for(let $=0;$<5;$++)m(ce[$],ce[$+1],te[$],V[$]),m(te[$],ce[$+1],te[$+1],V[$]),$>0&&$<5&&(m(ce[0],ce[$],ce[$+1],6047541),m(te[0],te[$],te[$+1],7559744));i=null}let L=[3615524,7821113,5325358,8874305,4272676],F=T+(y?.006:-.025),D=2*(F+S);for(let z of[-1,1]){let N=z*(F+S/2);_(!0,N,0,v,S,-.028,.053-R),_(!0,z*(F+.008),0,v,.016,.049,.067,L);for(let P of[M-.072,.082-M])u(b(N,P,.05),b(N,P,.058),.007,5193004)}if(Q)C==="front"?(_(!1,0,M+.028,D,.056,-.026,.065),w+=2,_(!1,0,M+.064,D+.056,.022,.008,.094,L)):(w+=3,_(!1,0,M+.069,D+.104,.022,.008,.118,L));else{if(_(!1,0,M+.031,D,.062,-.026,.064),_(!1,0,M+.069,D+.044,.018,-.019,.077,L),_(!1,0,M+.095,D+.106,.034,-.025,y?.16:.108),I&&_(!0,0,0,v,.082,-.012,.063),y||I)return;_(!1,0,M+.117,D+.119,.013,.008,.116,L)}for(let z of[-M*.685,M*.67]){let N=F-.011;u(b(N,z-.042,.071),b(N,z+.042,.071),.012,5784622),u(b(N,z+.028,.071),b(N,z+.043,.071),.013,12095838)}if(C==="front"){_(!1,0,-M-.026,D,.055,-.026,.053);return}_(!1,0,-M-.063,D-.071,.072,-.032,.054,L),_(!1,0,-M-.015,D+.102,.049,-.036,.157),_(!1,0,-M-.047,D+.067,.017,.021,.135,L);for(let z of[-1,1]){let N=z*(T-.053),P=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],H=W=>P.map(([V,j])=>b(N+W*.025,V-M,j)),G=H(-1),U=H(1);for(let W=1;W<G.length;W++)m(G[W-1],U[W-1],G[W],5323305),m(U[W],U[W-1],G[W],6769974),W>1&&(m(G[0],G[W-1],G[W],5654063),m(U[0],U[W-1],U[W],8480330))}}let g=id({v:a,tri:m,rod:u,grain:b=>{i=b},mark:()=>A.length/3}),E={};for(let b of[...c].sort((r,v)=>p(r).localeCompare(p(v)))){let k=function(L,F,D,z,N){let P=D*.5,H=[[-z,-.003],[-z,N-.005],[-z*.65,N],[z*.65,N],[z,N-.005],[z,-.003]],G=H.map(([V,j])=>L?S(F+V,-P,j):S(-P,F+V,j)),U=H.map(([V,j])=>L?S(F+V,P,j):S(P,F+V,j)),W=L?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let V=0;V<5;V++)m(G[V],G[V+1],U[V],W[V]),m(U[V],G[V+1],U[V+1],W[V])},r=p(b),v=E[r]??={start:A.length/3,count:0};if(!v.count&&(r==="front"&&o||r==="rear"&&t)){r==="front"?l=g.porch():g.rear();let L=Pn[r==="front"?0:1];B((F,D,z)=>a((L.x[0]+L.x[1])/2+L.side*F,(L.y[0]+L.y[1])/2+D,L.hinge[1]+L.side*z),L.x[1]-L.x[0],L.y[1]-L.y[0],{door:!0,sunk:r==="rear"?.035:0})}let y=b.geometry.boundingBox,I=y.getCenter(a()),C=y.getSize(a()),Q=C.z>C.x,R=Q?a(Math.sign(I.x-1.47),0,0):a(0,0,Math.sign(I.z+3.52)),T=a(0,1,0).cross(R),M=Math.max(C.x,C.z),S=(L,F,D)=>I.clone().addScaledVector(T,L).addScaledVector(R,D).setY(I.y+F);u(S(-.038,.005,.036),S(.022,.005,.036),.009,6705206),u(S(.018,.005,.036),S(.03,.028,.04),.01,11962696),k(!0,0,.94*C.y,.016*M,.026),k(!1,0,.91*M,.009*C.y,.02);for(let L of[-1,1])k(!0,L*.452*M,.94*C.y,.012*M,.022),k(!1,L*.462*C.y,.92*M,.008*C.y,.023);r==="rear"&&I.y<2.4&&I.x>3?I.x<4.666&&B((L,F,D)=>S(L-M*.5,F,D),2*M,C.y,{pair:!0}):B(S,M,C.y,{wall:r,underEave:!Q&&I.y>2.4}),v.count=A.length/3-v.start}A.length&&(x(s,"window_beads").userData.sashRanges=E)}var{sin:Ns,cos:tl,PI:w3,hypot:hd,abs:ud,min:E3,max:md,floor:lc}=Math,ts=2*w3,os=[10,-1],fc={near:320,far:520,last:46},b3=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],dd=[12890517,11904138,13812648,11117204,12558983,10724766,11776938,11575175],B3=[28,14,7],I3=(e,t,n)=>{let o=E3(1,md(0,(n-e)/(t-e)));return o*o*(3-2*o)};function C3(e,t){if(b3.some(([s,c,a])=>hd(e-s,t-c)<a))return 0;let n=e-gt.centre[0],o=t-gt.centre[1];return ud(n*gt.axis[0]+o*gt.axis[1])<3.4&&ud(o*gt.axis[0]-n*gt.axis[1])<.95?0:I3(-.42,.55,.62*Ns(.41*e+.57*t+1.1)+.38*Ns(1.13*t-.74*e+2.3))}function pd(e,t,n=()=>!1,o=!1,s=()=>!1){let c=4580,a=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,A=[],d=[],h=[],f=[],i=[],l=new Map,m=new ft,u=(v,y)=>lc(v)*512+lc(y),x=(v,y,I)=>{for(let C=-1;C<=1;C++)for(let Q=-1;Q<=1;Q++)for(let[R,T,M]of l.get(u(v+C,y+Q))||[])if(hd(v-R,y-T)<.86*(I+M))return!0;return!1},p=0,w=0,B=0;function g(v,y,I){let C=e(v,y);if(C==null||C<t-.055-.3*I||C>t+.075||n(v,y,I)||x(v,y,I))return!1;let Q=u(v,y);l.has(Q)||l.set(Q,[]),l.get(Q).push([v,y,I]);let R=I>.14,T=B3[R?0:I>.045?1:2]-(o&&I>.045?R?6:2:0),M=R?o?6:9:I>.045?3:2,S=a()*ts,k=.6+.34*a(),_=I*(R?.36+.3*a():.34+.3*a()),L=[a()*ts,a()*ts,a()*ts],F=[.04+.08*a(),.03+.05*a(),.05*a()],D=(a()-.5)*.7,z=[(a()-.5)*.34,(a()-.5)*.34],N=tl(S),P=Ns(S),H=A.length/3,G=m.set(dd[lc(a()*dd.length)]).multiplyScalar(.82+.3*a()).toArray(),U=(p+B)*.618034%1;return s(v,y,I)?(B++,!0):(Ki(Vi({lobes:L,deep:F,lean:D,off:z,big:R}),T,M,H,(W,V,j)=>{let O=I*W,X=I*k*j;A.push(v+N*O-P*X,C+_*V,y+P*O+N*X),d.push(...G),h.push(I),f.push(U,V)},i,R?1:.9),p++,I>.14&&w++,!0)}let E=null;for(let v=0;v<ts;){let y=tl(v),I=Ns(v),C=E===null?12:md(12,E-3),Q=C;for(;Q<60;){let F=e(os[0]+y*Q,os[1]+I*Q);if(F==null||F<t)break;C=Q,Q+=.4}if(Q>=60){v+=.02,E=null;continue}for(let F=0;F<7;F++){let D=(C+Q)/2,z=e(os[0]+y*D,os[1]+I*D);z!=null&&z>=t?C=D:Q=D}E=C;let R=os[0]+y*C,T=os[1]+I*C,M=C3(R,T),S=.3+.34*a();if(v+=S/C,a()>.72*M)continue;let k=(F,D)=>[R-I*F+y*D,T+y*F+I*D],_=a();if(M>.3&&_<.12){let F=.15+.19*a()**1.5,D=k(0,.1+.55*a());if(g(...D,F))for(let z=0;z<3;z++){let N=a()*ts,P=.03+.07*a()**2;g(D[0]+tl(N)*(F+P)*1.02,D[1]+Ns(N)*(F+P)*1.02,P)}}let L=lc((o?.5:1)*(1+3.4*M));for(let F=0;F<L;F++)g(...k((a()-.5)*.9,-.32+1.15*(a()+a())/2),(o?.03:.018)+.1*a()**2.4)}let b=new at;for(let[v,y,I]of[["position",A,3],["color",d,3],["girth",h,1],["worn",f,2]])b.setAttribute(v,new ze(y,I));b.setIndex(i),b.computeVertexNormals();let r=new Ie(b,new it({vertexColors:!0}));return r.name="shore_stones",r.userData.stones=p,r.userData.boulders=w,S3(r.material,t),r}function S3(e,t){e.customProgramCacheKey=()=>"worn-stones",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn, vWornAt, vWornN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vWorn = vec3(worn, girth); vWornAt = position; vWornN = normal;
      { float away = distance(position, cameraPosition); transformed.y -= (girth * .95 + .03) * smoothstep(${fc.near}., ${fc.far}., away * max(1. / girth, ${(fc.far/fc.last).toFixed(2)})); }`),n.fragmentShader=`varying vec3 vWorn, vWornAt, vWornN;
`+Ka+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = wornStone(vColor.rgb, vWornAt, normalize(vWornN), cameraPosition, vWorn, ${t.toFixed(4)});`)}}function gd(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let s=new Map,c=[],a=new Int32Array(o.count);for(let g=0;g<o.count;g++){let E=[o.getX(g),o.getY(g),o.getZ(g)],b=E.map(r=>Math.round(r*1e4)).join();s.has(b)||(s.set(b,c.length),c.push(E)),a[g]=s.get(b)}let A=c.length,d=(g,E)=>g<E?g*A+E:E*A+g,h=new Map;for(let g=0;g<n.count;g+=3)for(let E=0;E<3;E++){let b=a[n.getX(g+E)],r=a[n.getX(g+(E+1)%3)];b!==r&&h.set(d(b,r),(h.get(d(b,r))||0)+1)}let f=[...h].filter(([,g])=>g===1).map(([g])=>[Math.floor(g/A),g%A]),i=[...new Set(f.flat())],l=new Map;for(let[g,E]of f){let b=c[g],r=c[E].map((I,C)=>I-b[C]),v=Math.hypot(...r);if(v<2*.004)continue;let y=[];for(let I of i){let C=[c[I][0]-b[0],c[I][1]-b[1],c[I][2]-b[2]],Q=(C[0]*r[0]+C[1]*r[1]+C[2]*r[2])/v/v;Q*v<.004||(1-Q)*v<.004||Math.hypot(C[0]-Q*r[0],C[1]-Q*r[1],C[2]-Q*r[2])<.001&&y.push(I)}y.length&&l.set(d(g,E),y)}if(!l.size)return 0;let m=[],u=[...a],x=[],p=g=>c[u[g]],w=g=>{for(let E=0;E<3;E++){let b=g[E],r=g[(E+1)%3],v=g[(E+2)%3],y=p(b),I=p(r),C=l.get(d(u[b],u[r]))||l.get(g.cut?.[E]);if(!C)continue;let Q=I.map((z,N)=>z-y[N]),R=Q[0]**2+Q[1]**2+Q[2]**2,T=z=>((c[z][0]-y[0])*Q[0]+(c[z][1]-y[1])*Q[1]+(c[z][2]-y[2])*Q[2])/R,M=C.map(z=>[T(z),z]).filter(([z])=>z>1e-4&&z<1-1e-4).sort((z,N)=>z[0]-N[0]);if(!M.length)continue;let[S,k]=M[M.length>>1],_=o.count+m.length,L=g.cut?.[E]??d(u[b],u[r]);m.push([b,r,S]),u.push(k);let F=[b,_,v],D=[_,r,v];F.cut=[L,void 0,g.cut?.[(E+2)%3]],D.cut=[L,g.cut?.[(E+1)%3],void 0],w(F),w(D);return}x.push(g[0],g[1],g[2])};for(let g=0;g<n.count;g+=3)w([n.getX(g),n.getX(g+1),n.getX(g+2)]);let B=o.count+m.length;for(let[g,E]of Object.entries(e.attributes)){let b=E.itemSize,r=new t(new E.array.constructor(B*b),b,E.normalized);for(let v=0;v<o.count;v++)for(let y=0;y<b;y++)r.setComponent(v,y,E.getComponent(v,y));m.forEach(([v,y,I],C)=>{let Q=o.count+C;for(let R=0;R<b;R++)r.setComponent(Q,R,g==="position"?c[u[Q]][R]:r.getComponent(v,R)*(1-I)+r.getComponent(y,R)*I)}),e.setAttribute(g,r)}return e.setIndex(new t(new(B>65535?Uint32Array:Uint16Array)(x),1)),m.length}function vd(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,s=Int32Array.from({length:n.count},(f,i)=>i),c=f=>{for(;s[f]!==f;)f=s[f]=s[s[f]];return f};for(let f=0;f<n.count;f++){let i=[n.getX(f),n.getY(f),n.getZ(f)].map(l=>Math.round(l*1e3)).join();o.has(i)?s[c(f)]=c(o.get(i)):o.set(i,f)}for(let f=0;f<t.count;f+=3){let i=c(t.getX(f));s[c(t.getX(f+1))]=i,s[c(t.getX(f+2))]=i}let a=new Map;for(let f=0;f<t.count;f+=3){let i=c(t.getX(f)),l=a.get(i)||a.set(i,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(i);l.n++;for(let m=0;m<3;m++){let u=t.getX(f+m);[n.getX(u),n.getY(u),n.getZ(u)].forEach((x,p)=>{l.lo[p]=Math.min(l.lo[p],x),l.hi[p]=Math.max(l.hi[p],x)})}}let A=f=>{let i=a.get(f),[l,m,u]=i.hi.map((x,p)=>x-i.lo[p]);return i.n<=24&&l<.4&&u<.4&&l>.1&&u>.1&&m>4},d=[];for(let f=0;f<t.count;f+=3)A(c(t.getX(f)))||d.push(t.getX(f),t.getX(f+1),t.getX(f+2));let h=(t.count-d.length)/3;return h&&e.setIndex(new t.constructor(new t.array.constructor(d),1)),h}var xd={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var ol={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var Ac={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var br={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var we={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_",treeTable:"WEB_tree_table_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};function nl(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),yd(e)}function yd(e){return(e.parent?e.parent.matrixWorld.clone().invert():new nt).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new pt().setFromObject(e)}async function wd(e,t){let n=e.geometry,{position:o,normal:s,tangent:c}=n.attributes;if(!o||Object.keys(n.morphAttributes).length)return nl(e);e.updateWorldMatrix(!0,!1);let a=e.matrixWorld,A=new Ar().getNormalMatrix(a),d=new Y,h=new pt;for(let f=0;f<o.count;f++)f%8192||await t(),d.fromBufferAttribute(o,f).applyMatrix4(a),o.setXYZ(f,d.x,d.y,d.z),h.expandByPoint(d.fromBufferAttribute(o,f));o.needsUpdate=!0;for(let f of[s,c])if(f){for(let i=0;i<f.count;i++)i%8192||await t(),d.fromBufferAttribute(f,i),f===s?d.applyNormalMatrix(A):d.transformDirection(a),f.setXYZ(i,d.x,d.y,d.z);f.needsUpdate=!0}return n.boundingBox=h,n.boundingSphere=h.getBoundingSphere(new Zt),yd(e)}var uc=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Ed=[],bd=e=>{Ed.push(e)},no=e=>{for(let t of Ed)t(e);uc&&window.parent.postMessage({isola:"v1",...e},location.origin)},D3={opening:!1};function Bd(e,t,n){return new Promise(o=>{let s=null,c=!1,a=()=>{clearTimeout(A),removeEventListener("message",d),o(s)},A=setTimeout(()=>{c||a()},2500);function d(h){h.origin!==location.origin||!h.data||(h.data.isola==="ack"?(c=!0,D3.opening=!!h.data.opening):h.data.isola==="go"&&(h.data.world instanceof Blob&&(s=h.data.world),a()))}addEventListener("message",d),no({type:"hello",glb:e,build:t,bytes:n})})}function Id(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let s=Array.from({length:32},()=>new Y),c=new Uint8Array(32),a=new Y,A=new Ue(new Float32Array(o.count*3),3);for(let u=0;u<o.count;u++){let x=Math.round(31*o.getX(u));if(x<0||x>31)return null;o.getY(u)<.99&&(s[x].add(a.fromBufferAttribute(n,u).applyMatrix4(e.matrixWorld)),c[x]++)}if(c.some(u=>u!==8))return null;let d=new Y(.006,0,.06),h=new Float32Array(32),f=new Y,i=0,l=0,m=0;for(let u=0;u<s.length;u++){let x=Math.max(0,(u-2)/29),p=4*x*(1-x);s[u].multiplyScalar(1/c[u]).addScaledVector(d,Qt.smoothstep(x,.9,1)),u&&(a.subVectors(s[u],s[u-1]),h[u]=h[u-1]+a.length(),a.normalize(),f.addScaledVector(a,x-l),i+=a.y*(p-m)),l=x,m=p}if(Math.abs(i)<.01)return null;for(let u=0;u<o.count;u++){let x=Math.round(31*o.getX(u));A.setXYZ(u,Math.max(0,(x-2)/29),h[x],o.getY(u))}return t.setAttribute("cord",A),{eye:s[2],sag:f.divideScalar(i),tie:d}}var Cd=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,Sd=`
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
`;var{sin:ns,cos:dc,PI:Ps,abs:jo,min:ro,max:Ht,hypot:Gs,floor:al,sign:z3}=Math,yt=(e,t,n)=>new Y(e,t,n),Md={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},_3=1,L3=2,Qd=3,F3=4,Rd=5,H3=6,kd=7,Td=8,Dd=9,zd=10,N3=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],P3={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},rs=e=>e<=0?0:e>=12?13:e+.5,G3=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],_d=(e,t,n,o,s)=>t+.5*s*(n-e+s*(2*e-5*t+4*n-o+s*(3*(t-n)+o-e))),Ws=(e,t)=>{if(e<0){let o=Ws(0,t),s=Ws(1,t);return o.map((c,a)=>2*c-s[a])}if(e>12){let o=Ws(12,t),s=Ws(11,t);return o.map((c,a)=>2*c-s[a])}if(e===0||e===12){let o=P3[e?1:-1][t];return[o[0],.0175,o[1]]}let n=N3[jo(e-6)][t];return[G3[e],n[0],n[1]]},U3=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>Ws(o-1,t))),an=(e,t)=>{let n=ro(12.99999,Ht(0,t*13)),o=ro(11,Ht(0,n<1.5?0:al(n-.5))),s=rs(o),c=rs(o+1),a=c-s,A=(n-s)/a,d=U3[e],h=(f,i)=>{let l=f?rs(f)-rs(f-1):1.5,m=f<12?rs(f+1)-rs(f):1.5,u=(d[f+1][i]-d[f][i])/l,x=(d[f+2][i]-d[f+1][i])/m;return(u*m+x*l)/(l+m)};return[0,1,2].map(f=>{let i=d[o+1][f],l=d[o+2][f],m=h(o,f)*a,u=h(o+1,f)*a,x=A*A,p=x*A;return(2*p-3*x+1)*i+(p-2*x+A)*m+(3*x-2*p)*l+(p-x)*u})},W3=(e,t)=>e<0?an(0,t).map((n,o)=>2*n-an(1,t)[o]):e>6?an(6,t).map((n,o)=>2*n-an(5,t)[o]):an(e,t),Xn=(e,t)=>{let n=ro(5,al(t)),o=t-n,s=[-1,0,1,2].map(c=>W3(n+c,e));return[0,1,2].map(c=>_d(s[0][c],s[1][c],s[2][c],s[3][c],o))},Os=(e,t)=>{let o=Xn(Ht(0,e-.004),t),s=Xn(ro(1,e+.004),t),c=Xn(e,Ht(0,t-.05)),a=Xn(e,ro(6,t+.05)),A=yt(s[0]-o[0],s[2]-o[2],s[1]-o[1]);return yt(a[0]-c[0],a[2]-c[2],a[1]-c[1]).cross(A).normalize().multiplyScalar(-1)},rl=e=>{let t=0,n=1;for(let o=0;o<24;o++){let s=(t+n)/2;an(4,s)[0]<e?t=s:n=s}return(t+n)/2},na=.027,hc=(e,t,n=na)=>{let o=Xn(e,t),s=Os(e,t);return yt(o[0]-s.x*n,o[2]-s.y*n,Ht(.004,o[1]-s.z*n))},Us=e=>{let t=0,n=1;for(let o=0;o<24;o++){let s=(t+n)/2;an(6,s)[0]<e?t=s:n=s}return an(6,(t+n)/2)},So={x:.48,w:.05,y:.058,t:.0175};function Ld(e=!1){let{put:t,index:n,mesh:o}=Ma(yt(1,1,1),e,900),[s,c]=Md.c,[a,A]=Md.axis,d=(B,g)=>g?yt(B.x*a-B.z*A,B.y,B.x*A+B.z*a):yt(s+B.x*a-B.z*A,.02+B.y,c+B.x*A+B.z*a),h=(B,g,E,b,r)=>r?n.push(B,E,g,B,b,E):n.push(B,g,E,B,E,b),f=(B,g)=>B*20+g,i=(B,g,E=0)=>{let b=Ht(0,ro(1,(Us(Ht(-1.2,ro(1.2,B)))[2]-g)/.2)),r=g<So.y-.01?.3*Ht(0,1-Ht(0,jo(jo(B)-So.x)-So.w)/.07):0,v=.26*Ht(0,ro(1,(jo(B)-.8)/.25));return Ht(.25,1-.38*b-r-v*(.4+.6*b))},l=e?26:46,m=.0062;for(let B of[1,-1])for(let g=0;g<6;g++)for(let E of[0,1]){let b=e?[0,.5,1]:[0,.33,.67,1],r=[],v=E?[...b.map(y=>[y,-na-m*.8*(1-y),0]),[1,-na-m*.8,1]]:[[0,-.001,1],[0,m-.0014,1],...b.map(y=>[y+(y?0:.02),m*(1-y),0])];for(let[y,I,C]of v){let Q=[];for(let R=0;R<=l;R++){let T=R/l,M=T,S=ro(6,g+y),k=Xn(M,S),_=Os(M,S),L=ro(1,ro(M,1-M)*14),F=E?I:I*L,D=yt(k[0]+_.x*F,k[2]+_.y*F,Ht(E?.003:0,k[1]+_.z*F)),z=yt(0,1,0).addScaledVector(_,-_.y).normalize(),N=E?C?z.clone():_.clone().multiplyScalar(-1):C?z.clone().multiplyScalar(-1).addScaledVector(_,.35):_.clone();N.normalize(),D.z*=B,N.z*=B;let P=k[0],H=(y-.5)*2,G=Gs(...an(g+1,M).map((U,W)=>U-an(g,M)[W]))/2;Q.push(t(d(D),d(N,1),[P,H*G,C?1:0,f(E?L3:_3,g+(B<0?6:0))],[G,1,1.2,E?i(P,k[2])*(C?.62:1):C?.5:1]))}r.push(Q)}for(let y=0;y+1<r.length;y++){if(!E&&y===1)continue;let I=E&&y===r.length-2?B>0:B>0!=!!E;for(let C=0;C<l;C++)h(r[y][C],r[y+1][C],r[y+1][C+1],r[y][C+1],I)}}function u(B,g,E,b,r,{r:v=.004,caps:y=[1,1],shade:I=()=>1,h:C=null}={}){let Q=e?1:2,R=4*(Q+1),T=[],M=[];for(let D=0;D<=g;D++)M.push(E(D/g));let S=0,k=M.map(([D,z],N)=>{let P=M[Ht(0,N-1)][0],H=M[ro(g,N+1)][0],G=H.clone().sub(P).normalize(),U=z.clone().addScaledVector(G,-z.dot(G)).normalize();return[D,G,U,G.clone().cross(U)]}),_=M.reduce((D,z,N)=>D+(N?z[0].distanceTo(M[N-1][0]):0),0),L=(D,z)=>{let[N,P,H,G]=k[D],[U,W]=C?C(D/g):[b,r],V=[],j=ro(v,U*.8,W*.8),O=z?j*.45:0;for(let X=0;X<4;X++)for(let re=0;re<=Q;re++){let ee=(X+re/Q)*Ps/2,ce=[1,-1,-1,1][X],te=[1,1,-1,-1][X],$=dc(ee),Z=ns(ee),pe=ce*(U-j-O)+$*j,ue=te*(W-j-O)+Z*j,le=N.clone().addScaledVector(H,pe).addScaledVector(G,ue),me=H.clone().multiplyScalar($).addScaledVector(G,Z).addScaledVector(P,z*.8).normalize();V.push(t(d(le),d(me,1),[S-_/2,pe,ue,B],[U,W,_/2,I(le,me)]))}return V},F=ro(.0035,_/g*.3);for(let D=0;D<=g;D++)if(D&&(S+=M[D][0].distanceTo(M[D-1][0])),D===0&&y[0])T.push(L(0,-1)),k[0][0]=k[0][0].clone().addScaledVector(k[0][1],F),T.push(L(0,0));else if(D===g&&y[1]){let z=k[g][0].clone();k[g][0]=z.clone().addScaledVector(k[g][1],-F),T.push(L(g,0)),k[g][0]=z,T.push(L(g,1))}else T.push(L(D,0));for(let D=0;D+1<T.length;D++)for(let z=0;z<R;z++)h(T[D][z],T[D][(z+1)%R],T[D+1][(z+1)%R],T[D+1][z]);for(let D of[0,1])if(y[D]){let z=T[D?T.length-1:0],[N,P]=k[D?g:0],H=P.clone().multiplyScalar(D?1:-1),G=t(d(N),d(H,1),[(D?1:-1)*_/2,0,0,B],[b,r,_/2,I(N,H)]);for(let U=0;U<R;U++)D?n.push(G,z[U],z[(U+1)%R]):n.push(G,z[(U+1)%R],z[U])}}let x=yt(0,0,1),p=yt(0,1,0);{let B=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],g=B.length-1,E=v=>{let y=ro(g-1e-6,v*g),I=al(y),C=y-I,Q=T=>B[Ht(0,ro(g,T))];return[0,1].map(T=>_d(Q(I-1)[T],Q(I)[T],Q(I+1)[T],Q(I+2)[T],C))},b=v=>.026+.012*Ht(0,ro(1,(jo(v)-.8)/.3)),r=v=>{let y=E(Ht(0,v-.01)),I=E(ro(1,v+.01)),C=Gs(I[0]-y[0],I[1]-y[1]);return[-(I[1]-y[1])/C,(I[0]-y[0])/C]};u(f(kd,0),e?40:70,v=>{let y=E(v),I=r(v),C=b(y[0]);return[yt(y[0]+I[0]*C,y[1]+I[1]*C,0),x]},.0175,.03,{r:.006,h:v=>[.0175+.002*Ht(0,jo(v-.5)*2-.93)/.07,b(E(v)[0])]});for(let v of[1,-1])u(f(kd,v>0?1:2),9,y=>{let I=v>0?1:0,C=y*5.9+.05,Q=Xn(I,C);return[yt(Q[0]-v*(.04-.006*y),Q[2]+.012*(1-y),0),x]},.023,.016,{r:.004,shade:y=>i(y.x,y.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((B,g)=>{let E=rl(B);u(f(Qd,g),e?18:30,b=>{let r=b*2-1,v=jo(r)*5.88,y=hc(E,v,na+.0085);if(v<.9){let I=hc(E,.9,na+.0085);y.y=Ht(y.y,I.y)}return y.z*=z3(r)||1,jo(r)<.02&&(y.z=0),[y,yt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:b=>i(b.x,b.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([B,g],E)=>{let b=r=>-.0585+.078*r*r+.002*ns(E*2.1);u(f(F3,E),e?6:12,r=>{let v=(r*2-1)*g;return[yt(v+.008*ns(E*3),b(v),B*(1-.1*(v/g)**2)),x]},.048,.0065,{r:.0035,shade:(r,v)=>i(r.x,r.y+.03)*(v.y<-.3?.5:1)*(1-.22*Ht(0,(jo(r.z)-.2)/.06))})});for(let B of[1,-1])u(f(Qd,B>0?10:11),e?10:18,g=>{let E=(g*2-1)*.74,b=rl(E),r=3,v=6;for(let I=0;I<18;I++){let C=(r+v)/2;Xn(b,C)[2]<.029?r=C:v=C}let y=hc(b,r,na+.021);return y.y=.029,y.z*=B,[y,p]},.0125,.0065,{r:.003,shade:g=>i(g.x,g.y)});for(let B of[1,-1]){let g=rl(B*So.x),E=4,b=6;for(let v=0;v<18;v++){let y=(E+b)/2;Xn(g,y)[2]<So.y?E=y:b=y}let r=hc(g,E,na+.004).z;u(f(Td,B>0?1:0),12,v=>[yt(B*So.x,So.y+.003*dc((v-.5)*Ps),(v*2-1)*r),yt(1,0,0)],So.w,So.t,{r:.006,shade:(v,y)=>(y.y<-.3?.42:1)*(1-.34*Ht(0,(jo(v.z)-.28)/.13))});for(let v of[1,-1]){let y=Us(B*So.x);u(f(Td,2+(B>0?2:0)+(v>0?1:0)),6,I=>{let C=I*Ps/2,Q=y[2]-So.y-.012;return[yt(B*So.x,So.y+So.t+.004+Q*(1-dc(C))*.92,v*(r-.004-.07*(1-ns(C))+.01*I)),yt(1,0,0)]},.0095,.009,{r:.003,h:I=>[.0095,.007+.009*ns(I*Ps)],shade:()=>.86})}}for(let B of[1,-1]){let g=(E,b,r)=>{let v=E,y=an(6,v),I=Os(v,5.9),C=Gs(I.x,I.z)||1,Q=yt(I.x/C,0,I.z/C);return yt(y[0]+Q.x*b,y[2]+r,Ht(.012,y[1]+Q.z*b)*B)};u(f(Rd,B>0?0:1),e?30:54,E=>{let b=Os(E,5.9),r=Gs(b.x,b.z)||1;return[g(E,-.0145,.0275),yt(b.x/r,.12,B*b.z/r)]},.0295,.0265,{r:.007,shade:(E,b)=>{let r=b.z*B<-.3;return b.y<-.4?.5:r?.74:1}}),u(f(H3,B>0?0:1),e?30:54,E=>{let b=Os(E,5.8),r=Gs(b.x,b.z)||1;return[g(E,.0065,-.0165),yt(0,1,0).addScaledVector(yt(b.x/r,0,B*b.z/r),-.12)]},.0125,.0085,{r:.006,shade:(E,b)=>b.y<-.4?.72:1})}for(let[B,g,E]of[[1,.945,1.225],[-1,.93,1.262]]){let b=e?5:9,r=e?4:8,v=C=>Ht(.003,Us(B*C)[1]-.03),y=(C,Q)=>Us(B*C)[2]+.03+.008*(1-Q*Q),I=[];for(let C=0;C<=b;C++){let Q=g+(E-g)*C/b,R=[];for(let T=0;T<=r;T++){let M=T/r*2-1,S=C===0?.035*(1-M*M):.035*(1-M*M)*(1-C/b)**2;R.push(t(d(yt(B*(Q+S),y(Q,M),M*v(Q))),d(yt(0,1,.06*M).normalize(),1),[B*(Q+S),M*v(Q),0,f(Dd,B>0?0:1)],[v(Q),1,1.3,1-.3*Ht(0,jo(M)-.72)/.28]))}I.push(R)}for(let C=0;C<b;C++)for(let Q=0;Q<r;Q++)h(I[C][Q],I[C][Q+1],I[C+1][Q+1],I[C+1][Q],B<0);u(f(Dd,B>0?2:3),e?6:12,C=>{let Q=C*2-1;return[yt(B*(g+.035*(1-Q*Q)),y(g,Q)-.01,Q*(v(g)+.006)),p]},.0125,.007,{r:.004,shade:(C,Q)=>Q.y<-.3?.5:.95})}for(let B of[1,-1]){let E=Us(.15),b=E[2]+.054,r=B*(E[1]-.016);u(f(Rd,B>0?2:3),4,y=>[yt(.15+(y-.5)*.17,b+.0045,r),x],.023,.0085,{r:.005});let v=y=>{let I=(y-.5)*1.36*Ps;return yt(.15+.024*ns(I)*(1+.1*jo(y-.5)*2),b+.052-.03*dc(I),r)};u(f(zd,0),e?9:16,y=>[v(y),x],.0052,.0046,{r:.0044}),u(f(zd,1),2,y=>[yt(.15,b+.008+.016*y,r),x],.0064,.0064,{r:.006})}return o()}var Fd=`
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
`;var wt={c:{value:new Y(0,.02,0)},axis:{value:new Le(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function Hd(e,t={value:.02}){wt.level=t,e.then(n=>{wt.c.value.set(n.center[0],.02,n.center[1]);let o=0,s=[1,0];for(let c of n.polygon)for(let a of n.polygon){let A=a[0]-c[0],d=a[1]-c[1],h=A*A+d*d;h>o&&(o=h,s=[A,d])}wt.axis.value.set(s[0],s[1]).normalize(),wt.ready=!0}).catch(()=>{})}var as=e=>2*Math.PI/e;function Nd(e,t=wt.level.value){wt.heave.value=t-.02+.02*Math.sin(e*as(4.3))+.008*Math.sin(e*as(3.1)+1.3),wt.roll.value=.021*Math.sin(e*as(4.7)+.7)+.009*Math.sin(e*as(3.3)),wt.pitch.value=.012*Math.sin(e*as(3.9)+2)+.005*Math.sin(e*as(5)+.4)}function Pd(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&Id(t),s={value:t.matrixWorld.clone().invert()},c=e.onBeforeCompile;e.onBeforeCompile=a=>{c&&c.call(e,a),Object.assign(a.uniforms,{uBoatC:wt.c,uBoatAxis:wt.axis,uBoatHeave:wt.heave,uBoatRoll:wt.roll,uBoatPitch:wt.pitch,uBoatInv:s}),o&&Object.assign(a.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||(a.uniforms.uBoatSea=wt.level);let A=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";a.vertexShader=A+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?Cd:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),a.fragmentShader=A+(n?"":Qa+Fd)+a.fragmentShader.replace("#include <opaque_fragment>",(o?Sd:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-"+(o?"mooring":n?"rope":"hull-v482")}var{sin:$n,cos:mc,PI:O3,abs:qs,min:Gd,max:Ud}=Math,Sn=(e,t,n)=>new Y(e,t,n),sl=O3*2,er={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Mn={t:.335,w:.083,y:[.118,.283]},Zn={t:.372,w:.078,y:[.34,.418]},Br={r:.086,top:.876,foot:-1.25},ra={r:.097,top:.868,tie:.735},il={s:.092,t:.052,foot:-1.15},No={s:.128,w:.04,y:[.04,.116],t:.7},Wd=200,cl=150,ll=100,q3=()=>{let e=[],[t,n]=er.s,o=29,s=t,c=Array.from({length:o},(d,h)=>.15+.062*hr(h+3)),a=Array.from({length:o-1},(d,h)=>.007+.01*hr(h+71)),A=(n-t-a.reduce((d,h)=>d+h,0))/c.reduce((d,h)=>d+h,0);return c.forEach((d,h)=>{e.push({s:s+d*A/2,w:d*A/2,k:h}),s+=d*A+(a[h]||0)}),e};function Od(e=!1){let{piece:t,bolt:n,put:o,index:s,mesh:c}=Ma(Sn(1,1,1),e,Wd),[a,A]=gt.centre,[d,h]=gt.axis,f=Sn(d,0,h),i=Sn(-h,0,d),l=Sn(0,1,0),m=(g,E,b)=>Sn(a+d*g-h*E,b,A+h*g+d*E),u=1;for(let g of[-1,1])t(u++,m(er.s[0]+.035,g*Mn.t,(Mn.y[0]+Mn.y[1])/2),m(er.s[1]-.04,g*Mn.t,(Mn.y[0]+Mn.y[1])/2),l,(Mn.y[1]-Mn.y[0])/2,Mn.w,{rows:14,r:.012,dark:(E,b)=>E>.02?.62:b*g>0?.8:.92});u=10;for(let{s:g,w:E,k:b}of q3()){let r=I=>hr(b*7+I)-.5,v=er.top-er.thick/2+.004*r(1),y=er.t;t(u++,m(g+.006*r(2),-y+.02*r(3),v+.003*r(4)),m(g-.006*r(2),y+.02*r(5),v-.003*r(4)),f,E,er.thick/2,{rows:9,r:.009,dark:(I,C,Q,R)=>qs(Q)>y-.014?.5:(qs(R)>.5?.5:1)*(C>0?.55:1)*(1-.3*Ud(0,Gd(1,(qs(Q)-.25)/.05)))})}u=50;for(let g of[-1,1]){let E=g<0?.42:-.36,b=(Zn.y[0]+Zn.y[1])/2;for(let[r,v]of[[er.s[0]-.012,E-.004],[E+.004,er.s[1]+.012]]){let y=hr(u*3)-.5;t(u++,m(r,g*Zn.t+.006*y,b),m(v,g*Zn.t-.006*y,b+.003*y),i,Zn.w,(Zn.y[1]-Zn.y[0])/2,{rows:16,r:.013,dark:(C,Q)=>Q>.01?.66:1});let I=Math.round((v-r)/.85);for(let C=0;C<I;C++)n(m(r+(v-r)*(C+.5)/I+.05*(hr(u*5+C)-.5),g*Zn.t,Zn.y[1]-6e-4),l,u*9+C-450)}}u=60;for(let g of[-1,1])for(let E of[-1,1])t(u++,m(g*gt.end[0],E*gt.end[1],il.foot),m(g*gt.end[0],E*gt.end[1],Mn.y[0]+.004),f,il.s,il.t,{rows:6,r:.012,dark:(b,r,v)=>v>.52?.62:1});for(let g of[-1,1])t(u++,m(g*No.s,-No.t-.012*g,(No.y[0]+No.y[1])/2),m(g*No.s,No.t-.01*g,(No.y[0]+No.y[1])/2),f,No.w,(No.y[1]-No.y[0])/2,{rows:9,r:.01,dark:(E,b,r)=>qs(r)<.44?.52:1});let x=60;for(let g of[-1,1])for(let E of[-1,1])n(m(g*(No.s+No.w-4e-4),E*gt.middle,.078),f.clone().multiplyScalar(g),x++);u=ll;let p=[[.01,-.006],[-.008,.01]];[-1,1].forEach((g,E)=>t(u++,m(0,g*gt.middle,Br.foot),m(p[E][0],g*gt.middle+p[E][1],Br.top-.02*E),f,Br.r,Br.r,{round:!0,taper:.045,rows:14,r:.014,dark:(b,r,v)=>{let y=(Br.foot+Br.top)/2+v;return y<.42&&y>.1&&r*g<0?.74:1}}));let[w,B]=gt.mooring;t(u++,m(w,B,Br.foot),m(w-.004,B+.006,ra.top),f,ra.r,ra.r,{round:!0,taper:.03,rows:14,r:.016,dark:(g,E,b)=>{let r=(Br.foot+ra.top)/2+b;return qs(r-ra.tie+.03)<.075?.66:1}});{let E=e?40:76,b=e?5:8,r=ra.r*.985+.0135*.82,v=2.62,y=Math.atan2(.48-B,2.645-w),I=[],C=0,Q=null,R=null;for(let S=0;S<=E;S++){let k=S/E,_=y-k*v*sl,L=Sn(w+mc(_)*(r+.004*$n(k*40)),B+$n(_)*(r+.004*$n(k*40)),ra.tie-.003-k*v*.0135*1.92+.004*$n(_*2+1));I.push(L)}{let S=I[E],k=y-v*sl,_=Sn(mc(k),$n(k),0),L=Sn($n(k),-mc(k),0);for(let F=1;F<=10;F++){let D=F/10;I.push(S.clone().addScaledVector(_,.016*$n(D*2.4)).addScaledVector(L,.04*$n(D*1.6)).add(Sn(0,0,-.19*D*(.45+.55*D))))}}let T=[];I.forEach((S,k)=>{let _=m(S.x,S.y,S.z),L=I[Gd(k+1,I.length-1)],F=I[Ud(k-1,0)],D=m(L.x,L.y,L.z).sub(m(F.x,F.y,F.z)).normalize(),z=Sn(0,0,0);R=(R||l.clone()).addScaledVector(D,-(R||l).dot(D)).normalize(),z.crossVectors(D,R),Q&&(C+=_.distanceTo(Q)),Q=_;let N=k===I.length-1,P=k>I.length-3?1.22:1;for(let H=0;H<b;H++){let G=H/b*sl,U=R.clone().multiplyScalar(mc(G)).addScaledVector(z,$n(G));T.push(o(_.clone().addScaledVector(U,.0135*(N?.55:P)),U,[C,G,0,cl],[.0135,.0135,1,k<E?.86:1]))}});for(let S=0;S+1<I.length;S++)for(let k=0;k<b;k++){let _=T[S*b+k],L=T[S*b+(k+1)%b],F=T[(S+1)*b+k],D=T[(S+1)*b+(k+1)%b];s.push(_,L,F,L,D,F)}let M=(I.length-1)*b;for(let S=1;S+1<b;S++)s.push(T[M],T[M+S+1],T[M+S])}return c()}var V3=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${Wd-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.170,.165,.150),vec3(.150,.074,.034),.75*rust); return c*(1.-.66*rim);
  }
  if(id>${cl-.5}&&id<${cl+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${ll-.5}&&id<${ll+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
`;function qd(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),o.uniforms.uPierSea=t,o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+Q0+Qa+V3+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-v481"}function Vd(e,t){let{geometry:n}=e,{position:o,normal:s}=n.attributes;e.updateWorldMatrix(!0,!1);let c=e.matrixWorld.elements;if(Math.abs(c[1])+Math.abs(c[9])+Math.abs(c[4])+Math.abs(c[6])>.001||c[5]<=0)return;let a=1.538,A=.31,d=a+A,h=0;for(let f=0;f<o.count;f++){let i=o.getY(f)*c[5]+c[13];if(i>d||i<a-.002)continue;let l=o.getX(f)*c[0]+o.getZ(f)*c[8]+c[12],m=o.getX(f)*c[2]+o.getZ(f)*c[10]+c[14],u=a-t(l,m)+.045;if(!(u<=0||u>.61)){if(o.setY(f,o.getY(f)-u*(d-i)/(A*c[5])),s){let x=s.getX(f),p=s.getY(f)/(1+u/A),w=s.getZ(f),B=1/Math.max(1e-4,Math.sqrt(x*x+p*p+w*w));s.setXYZ(f,x*B,p*B,w*B)}h++}}return h&&(o.needsUpdate=!0,s&&(s.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),h}function Kd(e,t,n,o,s,c){let a=e.position,A=e._root3q,d=o.elements,h=a.array,f=A.array;if(!(h instanceof Int16Array&&a.normalized&&f instanceof Int16Array))return()=>null;let i=a.isInterleavedBufferAttribute?a.data.stride:a.itemSize,l=a.offset||0,m=n.x/32767,u=n.y/32767,x=n.z/32767,p=d[0]/32767,w=d[5]/32767,B=d[10]/32767,g=s<=2.04?[2.04]:[1,4,8];function E(b,r,v,y,I,C,Q){for(let R=b;R<r;R++){let T=t[R],M=t[R+1];if(T===M)continue;let S=f[T*4+3]*(8/32767);if(!S)continue;let k=d[12]+f[T*4]*p,_=d[13]+f[T*4+1]*w,L=d[14]+f[T*4+2]*B,F=(f[4*T]+32768>>11)*32+(f[4*T+2]+32768>>11),D=v[F];if(!D){D=new Float64Array(2+g.length*4);for(let V=0;V<D.length;V+=2)D[V]=1/0,D[V+1]=-1/0;v[F]=D,D.number=y.push(D)-1}Q[R-b]=D.number,I[0]=Math.min(I[0],k),I[2]=Math.min(I[2],L),C[0]=Math.max(C[0],k),C[2]=Math.max(C[2],L);let z=0,N=0,P=0,H=0,G=0,U=0;for(let V=T*i+l,j=M*i+l;V<j;V+=i){let O=h[V],X=h[V+2];z=Math.min(z,O),N=Math.max(N,O),P=Math.min(P,X),H=Math.max(H,X);let re=h[V+1];G=Math.min(G,re),U=Math.max(U,re)}let W=u*Math.min(1,S);D[0]=Math.min(D[0],_+G*W),D[1]=Math.max(D[1],_+U*W);for(let V=0;V<g.length;V++){let j=Math.min(S,g[V]),O=2+V*4;D[O]=Math.min(D[O],k+z*m*j),D[O+1]=Math.max(D[O+1],k+N*m*j),D[O+2]=Math.min(D[O+2],L+P*x*j),D[O+3]=Math.max(D[O+3],L+H*x*j)}}}return(b,r)=>{let v=[],y=g.map(()=>[]),I=[1/0,0,1/0],C=[-1/0,0,-1/0],Q=new Uint16Array(r-b);E(b,r,[],v,I,C,Q);for(let R of v)for(let T=0;T<g.length;T++){let M=new pt,S=2+T*4;M.min.set(R[S]-.39,R[0]-.19,R[S+2]-.39),M.max.set(R[S+1]+.39,R[1]+.02,R[S+3]+.39),y[T].push(M)}return{min:I,max:C,groups:y,knobs:c,tileOf:Q}}}function Yd(e,t,n,o=()=>null,s=()=>[],c=null,a=()=>null,A=()=>null){let d=new nt,h=new ko,f=[],i=new nt,l=new ko,m=new Y,u=new Le,x=0,p=Si(new nt);function w(){for(;f.length;)f.pop().isolaOccluded=!1}function B(r,v=!1){if(c)for(let y of c.bodies)y.mesh.isolaRanges=!v&&r>0&&y.shown?.[r-1]||null;for(let y of t)y.mesh.isolaRanges=r>0&&y.runs?.[r-1]?.live?y.runs[r-1]:null}let g=e.onBeforeRender,E=e.onAfterShadows,b=e.onAfterRender;return e.onBeforeRender=function(r,v,y){g.apply(this,arguments),x++;let I=n.bladeView!==!1&&!n.lodRangeOff&&y.isPerspectiveCamera&&!y.isArrayCamera;I&&h.setFromProjectionMatrix(d.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse));let C=I&&n.houseHides!==!1?o(y):null,Q=I&&n.bankHides!==!1?A(y):null,R=Q?C?{hides:S=>Q.hides(S)||C.hides(S)}:Q:C,T=I&&c?a(y):null;for(let S of t){let{mesh:k,c:_,width:L}=S;if(!_.cells)continue;let F=(S.runs||=[])[x-1]||={starts:new Int32Array(_.cells.first.length),counts:new Int32Array(_.cells.first.length),count:0,live:!1};F.live=!n.lodRangeOff,!(!F.live||!k.visible||k.isolaOccluded)&&(CA(S,_.cells.groups[L],I&&k.frustumCulled?h:null,k.frustumCulled?R:null,F),!F.count&&I&&k.frustumCulled&&(k.isolaOccluded=!0,f.push(k)))}let M=null;if(c)for(let S of c.bodies){let{mesh:k}=S,_=S.shown||=[];I&&S.frame&&S.frame!==M&&(M=S.frame,l.setFromProjectionMatrix(i.copy(S.frame).invert().premultiply(d)),r?.getDrawingBufferSize&&n.roomLevels!==!1?(m.setFromMatrixPosition(y.matrixWorld).applyMatrix4(S.frame),m.grain=MA/(.5*y.projectionMatrix.elements[5]*r.getDrawingBufferSize(u).y)):m.grain=0);let L=I&&n.bodyRuns!==!1&&k.visible&&!k.isolaOccluded?c.pass(S,x-1,S.frame?l:h,S.indoors?T:S.house&&C?.solid?n.houseSelf===!1?null:C.self||null:C,S.frame?m:null):null;_[x-1]=L,L&&!L.count&&!k.children.length&&(k.isolaOccluded=!0,f.push(k))}if(C?.solid)for(let{mesh:S,drift:k}of s())S.visible&&!S.isolaOccluded&&S.geometry.boundingBox&&C.hides(p.local(S,k))&&(S.isolaOccluded=!0,f.push(S));B(x,!0)},e.onAfterShadows=function(){w(),B(x),E&&E.apply(this,arguments)},e.onAfterRender=function(){b&&b.apply(this,arguments),x=Math.max(0,x-1),B(x)},()=>{w(),x=0,B(0)}}var K3=.35,Y3=.7,Vs={top:7.75,fall:.812,ridge:-3.52};function j3(e=0){let t=K3+e,[n,o]=xt.x,[s,c]=xt.z,a=Math.SQRT1_2,A=Math.hypot(1,Vs.fall),d=[[1,0,0,o-t],[-1,0,0,-n-t],[0,0,1,c-t],[0,0,-1,-s-t],[0,-1,0,-.05]];for(let h of[1,-1])for(let f of[1,-1]){let i=h>0?o-t:n+t,l=f>0?c-t:s+t;d.push([h*a,0,f*a,a*(h*i+f*l-Y3)])}for(let h of[1,-1])d.push([0,1/A,h*Vs.fall/A,(Vs.top-1.3*e+h*Vs.fall*Vs.ridge)/A]);return d}var J3=.55;function fl(e,t=0){let n=t?null:fl(e,J3),o=new Ar().setFromMatrix4(e),s=new Y().setFromMatrixPosition(e),c=new Y,a=j3(t).map(([w,B,g,E])=>(c.set(w,B,g).applyMatrix3(o),[c.x,c.y,c.z,E+c.dot(s)])),A=a.length,d=new Float64Array(A),h=Float64Array.from(a.flat()),f=e.clone().invert(),i=0,l=0,m=0;function u(w){if(c.copy(w).applyMatrix4(f),c.x>xt.x[0]-.1&&c.x<xt.x[1]+.1&&c.z>xt.z[0]-.1&&c.z<xt.z[1]+.1)return!1;n?.from(w),i=w.x,l=w.y,m=w.z;for(let B=0;B<A;B++)d[B]=a[B][0]*i+a[B][1]*l+a[B][2]*m-a[B][3];return!0}function x(w,B,g){let E=0,b=1;for(let r=0,v=0;r<A;r++,v+=4){let y=d[r],I=h[v]*w+h[v+1]*B+h[v+2]*g-h[v+3];if(y>0){if(I>=0)return!1;let C=y/(y-I);C>E&&(E=C)}else if(I>0){let C=y/(y-I);C<b&&(b=C)}if(E>=b)return!1}return!0}function p({min:w,max:B}){if(!x((w.x+B.x)/2,(w.y+B.y)/2,(w.z+B.z)/2))return!1;for(let g=0;g<8;g++)if(!x(g&1?B.x:w.x,g&2?B.y:w.y,g&4?B.z:w.z))return!1;return!0}return{from:u,hides:p,through:x,solid:!0,self:n}}var Ks=-3.52,jd=.812,pc=.28,X3=.015,{abs:$3,floor:Jd,max:Z3,min:Xd,round:$d}=Math;function ev(e){let t=xt.x[0]+.12,n=xt.x[1]-.12,o=Xd(Ks-xt.z[0],xt.z[1]-Ks)-.12,s=$d((n-t)/pc),c=$d((o-.06)/pc),a=new Y,A=[],d=[],h=[0,1].map(()=>new Float32Array((s+1)*(c+1)).fill(1/0));for(let[f,i]of e)for(let l=0;l<f.count;l++){a.fromBufferAttribute(f,l).applyMatrix4(i);let m=$3(a.z-Ks),u=Jd((a.x-t)/pc),x=Jd((m-.06)/pc),p=a.y+jd*m,w=h[a.z>Ks?1:0];for(let B of[u,u+1])for(let g of[x,x+1])B>=0&&B<=s&&g>=0&&g<=c&&(w[g*(s+1)+B]=Xd(w[g*(s+1)+B],p))}return h.forEach((f,i)=>{let l=A.length/3,m=0;for(let u of f)u<1/0&&(m=Z3(m,u));if(m)for(let u=0;u<=c;u++)for(let x=0;x<=s;x++){let p=f[u*(s+1)+x],w=.06+(o-.06)*u/c;if(A.push(t+(n-t)*x/s,(p<1/0?p:m-.25)-jd*w-X3,Ks+(i?w:-w)),x&&u){let B=l+u*(s+1)+x;d.push(B,B-1,B-s-1,B-1,B-s-2,B-s-1)}}}),{pos:A,index:d}}function Zd(e,t,n){let o=new nt().copy(n.matrixWorld).invert(),s=[];e.traverse(h=>{let f=h.material?.name,i=h.isMesh&&h.geometry.attributes.position;i&&(f===t.materials.roofPaint1||f===t.materials.roofPaint2)&&(i.array||i.data?.array)&&(h.updateWorldMatrix(!0,!1),s.push([i,o.clone().multiply(h.matrixWorld)]))});let{pos:c,index:a}=ev(s);if(!a.length)return null;let A=new at;A.setAttribute("position",new ze(c,3)),A.setAttribute("normal",new ze(c.map((h,f)=>f%3===1?1:0),3)),A.setIndex(a);let d=new Ie(A,new it({color:3809557,side:lt}));return d.name="The boards under the tiles",d.userData.houseWarp=d.userData.keepPainted=!0,n.add(d),d}var Al=128,nh=2400,eh=2;function tv(e,t=nh){let n=e.geometry,o=n?.attributes.position,s=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(s)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var ov=new nt;function th(e,t,n,o=e.geometry.attributes.position,s=null){let c=(s?ov.multiplyMatrices(s,e.matrixWorld):e.matrixWorld).elements,a=t?t.length:o.count,A=o.isInterleavedBufferAttribute?o.data.array:o.array,d=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,h=o.offset||0,f=o.normalized?A instanceof Int16Array?1/32767:A instanceof Uint16Array?1/65535:A instanceof Int8Array?1/127:1/255:1,i=[];for(let l=0;l<a;l+=Al*3){let m=new pt,{min:u,max:x}=m;for(let p=l,w=Math.min(a,l+Al*3);p<w;p++){let B=(t?t[p]:p)*d+h,g=A[B]*f,E=A[B+1]*f,b=A[B+2]*f,r=c[0]*g+c[4]*E+c[8]*b+c[12],v=c[1]*g+c[5]*E+c[9]*b+c[13],y=c[2]*g+c[6]*E+c[10]*b+c[14];r<u.x&&(u.x=r),r>x.x&&(x.x=r),v<u.y&&(u.y=v),v>x.y&&(x.y=v),y<u.z&&(u.z=y),y>x.z&&(x.z=y)}i.push(m.expandByScalar(n))}return i}function rh(){let e=[],t=new WeakSet,n=[],o={};function s(h,f=.02,i=!1){if(t.has(h)||!tv(h,i?1:nh))return null;t.add(h),h.updateWorldMatrix(!0,!1);let l=h.geometry,m=new Map,u=h.matrixWorld.clone(),x=i?.isMatrix4?n.find(w=>w.equals(i))||n[n.push(i.clone())-1]:null;for(let w of new Set([l.index,h.userData.lod?.near,h.userData.lod?.far,...(h.userData.lod?.fine||[]).map(B=>B.index)])){if(w===void 0||w&&!w.array)continue;let B=th(h,w?w.array:null,f,void 0,x),g=new pt;for(let E of B)g.union(E),x&&(E.room=!0,E.slack=Math.max(0,f-.02));m.set(w||o,{boxes:B,all:g,bytes:w?w.array.BYTES_PER_ELEMENT:1,count:w?w.count:l.attributes.position.count})}let p={mesh:h,g:l,at:u,levels:m,runs:[],stray:f,indoors:!!i,frame:x,house:!!h.userData.houseWarp,own:h.onBeforeRender!==Ca.prototype.onBeforeRender,most:Math.max(...[...m.values()].map(w=>w.boxes.length))};return e.push(p),p}function c(h,f=null){let i=e.find(x=>x.mesh===h),l=h.userData.lod,m=h.geometry.attributes.position;if(!i||!l||!i.at.equals(h.matrixWorld))return;let u=f?{array:f,itemSize:3,count:f.length/3}:m;if(u.isInterleavedBufferAttribute?u.data.array:u.array){for(let x of[l.near,l.far,...(l.fine||[]).map(p=>p.index)])if(x?.array&&!i.levels.has(x)){let p=th(h,x.array,i.stray,u,i.frame),w=new pt;for(let B of p)w.union(B),i.frame&&(B.room=!0,B.slack=Math.max(0,i.stray-.02));i.levels.set(x,{boxes:p,all:w,bytes:x.array.BYTES_PER_ELEMENT,count:x.count}),p.length>i.most&&(i.most=p.length,i.runs.length=0)}}}function a(h,f,{whole:i,ranges:l,boxes:m,levels:u},x){let p=e.find(g=>g.mesh===h);if(!p||!p.frame||p.own||!p.levels.has(h.geometry.index))return!1;let w=[],B=new pt;for(let g=0;g<m.length;g+=6){let E=new pt;E.min.fromArray(m,g),E.max.fromArray(m,g+3),E.expandByScalar(p.stray),E.room=!0,E.slack=Math.max(0,p.stray-.02),w.push(E),B.union(E)}return p.levels.set(f,{boxes:w,all:B,bytes:f.array.BYTES_PER_ELEMENT,count:i,ranges:l,levels:u,errors:x}),w.length>p.most&&(p.most=w.length,p.runs.length=0),h.geometry.setIndex(f),h.geometry.setDrawRange(0,i),!0}let A={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function d(h,f,i,l,m=null){let{mesh:u,g:x,at:p}=h,w=u.geometry===x?h.levels.get(x.index||o):null;if(!w||!u.frustumCulled||!p.equals(u.matrixWorld))return null;let{boxes:B,bytes:g,count:E}=w,b=h.runs[f]||={starts:new Int32Array(h.most),counts:new Int32Array(h.most),count:0,drawn:0};if(b.count=b.drawn=0,!i.intersectsBox(w.all))return b;if(h.own)return B.some(R=>i.intersectsBox(R)&&!(l&&l.hides(R)))?null:A;if(w.ranges){let{ranges:R,levels:T,errors:M}=w,S=0,k=-1;for(let _=0;_<B.length;_++){let L=B[_];if(!i.intersectsBox(L)||l&&l.hides(L))continue;let F=0;if(m){let N=Math.max(L.min.x-m.x,0,m.x-L.max.x),P=Math.max(L.min.y-m.y,0,m.y-L.max.y),H=Math.max(L.min.z-m.z,0,m.z-L.max.z),G=Math.sqrt(N*N+P*P+H*H)*m.grain;for(;F<M.length&&M[F]<=G;)F++}let D=R[(_*T+F)*2],z=R[(_*T+F)*2+1];z&&(D===k?b.counts[S-1]+=z:(b.starts[S]=D*g,b.counts[S++]=z),k=D+z,b.drawn+=z)}return b.count=S,b}let r=Math.max(0,x.drawRange.start),v=Math.min(E,r+x.drawRange.count),y=Al*3,I=0,C=-eh-2,Q=0;for(let R=Math.floor(r/y),T=Math.min(B.length,Math.ceil(v/y));R<T;R++){if(!i.intersectsBox(B[R])||l&&l.hides(B[R]))continue;let M=Math.max(r,R*y),S=Math.min(v,(R+1)*y);I&&R-C<=eh+1?b.counts[I-1]+=S-Q:(b.starts[I]=M*g,b.counts[I++]=S-M),C=R,Q=S}b.count=I;for(let R=0;R<I;R++)b.drawn+=b.counts[R];return b}return{add:s,has:h=>e.some(f=>f.mesh===h),levelsOf:c,graded:a,pass:d,bodies:e}}var oh={"Kitchen wildflowers":.6,path_shale:.3,"East bank":.05,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function gc(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(oh[e.name])return oh[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.32:n===t.materials.pier||n==="WEB_island_mat"?.15:0}var nv=(e,t,n)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)+2*n;function ah(e,t,n){let o=new e.Vector3,s=new e.Vector3,c=new Map,a=n.onBeforeRender;n.onBeforeRender=function(h,f,i,l){a.call(this,h,f,i,l),o.setFromMatrixPosition(i.matrixWorld),c.clear()};let A=h=>{let f=c.get(h);if(f===void 0){let i=h.boundingSphere||h.geometry.boundingSphere;f=i?nv(o,s.copy(i.center).applyMatrix4(h.matrixWorld),i.radius*h.matrixWorld.getMaxScaleOnAxis()):1/0,c.set(h,f)}return f},d=(h,f)=>{if(h.groupOrder!==f.groupOrder)return h.groupOrder-f.groupOrder;if(h.renderOrder!==f.renderOrder)return h.renderOrder-f.renderOrder;let i=A(h.object),l=A(f.object);return i===l?h.material.id-f.material.id||h.id-f.id:i<l?-1:1};return t.setOpaqueSort(d),d}var{abs:vc,atan2:xc,ceil:sh,cos:ul,floor:Ys,max:ss,min:rv,PI:dl,sin:hl,sqrt:ih}=Math,yc=(e,t)=>ih(e*e+t*t),Po=300,Ir=.5,av=84,js=sh(av/Ir),sv=.06,iv=.1,ml=.06;function ch(e,t=.02){let{N:n,x0:o,z0:s,cw:c,ch:a,h:A}=e,d=new Float32Array(Po*js),h=new Float32Array(Po),f=NaN,i=0,l=0,m=0,u=2*dl/Po,x=0,p=!0,w=(E,b)=>{let r=Ys((E-o)/c-.5),v=Ys((b-s)/a-.5);if(r<0||v<0||r>=n-1||v>=n-1)return-9;let y=v*n+r;return rv(A[y],A[y+1],A[y+n],A[y+n+1])};function B(E){if(!(E.y<t-.2))return!1;if(vc(E.x-f)+vc(E.y-i)+vc(E.z-l)<ml)return!0;f=E.x,i=E.y,l=E.z;let b=o+n*c,r=s+n*a;if(x=Ys(yc(ss(o-f,0,f-b),ss(s-l,0,l-r))/Ir)*Ir,p=x<4,m=-dl,u=2*dl/Po,!p){let v=xc((s+r)/2-l,(o+b)/2-f),y=ul(v),I=hl(v),C=0;for(let Q of[o-f,b-f])for(let R of[s-l,r-l])C=ss(C,vc(xc(y*R-I*Q,y*Q+I*R)));m=v-C,u=2*C/(Po-1)}for(let v=0;v<Po;v++){let y=ul(m+v*u),I=hl(m+v*u),C=-1/0,Q=!0;h[v]=0;for(let R=0,T=v*js;R<js;R++,T++){let M=w(f+y*(x+(R+.5)*Ir),l+I*(x+(R+.5)*Ir));M<t+sv?(C=-1/0,Q=!1):(C=ss(C,(M-iv-i)/(x+(R+1)*Ir)),Q&&p&&(h[v]=x+(R+1)*Ir)),d[T]=C}}return!0}function g({min:E,max:b}){let r=ss(E.x-f,0,f-b.x),v=ss(E.z-l,0,l-b.z),y=yc(r,v)-ml,I=Ys((y-x)/Ir)-2;if(I<0||I>=js)return!1;let C=(E.x+b.x)/2-f,Q=(E.z+b.z)/2-l,R=xc(Q,C),T=yc(b.x-E.x,b.z-E.z)/2,M=yc(C,Q);if(M<2*T)return!1;let S=T/ih(M*M-T*T),k=M+T,_=(b.y-i+ml)/y,L=p?R-m:xc(hl(R-m-u*Po/2),ul(R-m-u*Po/2))+u*Po/2,F=Ys((L-S)/u)-1,D=sh((L+S)/u)+1;if(!p&&(F<0||D>=Po))return!1;for(let z=F;z<=D;z++){let N=(z%Po+Po)%Po;if(!(d[N*js+I]>_)||h[N]&&k>h[N]-1)return!1}return!0}return{from:B,hides:g}}var lh=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],cv=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],lv=[7,4,9,9,4,11,4,0,11,11,0,13],wc=[lh,cv,lv];function fh(e,t){let n=0,o=e.length*16;for(;n<o;){let s=n+o>>1;e[s>>4]>t?o=s:n=s+1}return n*3}function Ah(e,t,n){let o=e.index.array,s=o.length/48;if(!s||s>65536||!Number.isInteger(s))return null;let c=new Uint32Array(s),a=new Float32Array(s);for(let l=0;l<s;l++){let m=l*48,u=o[m];for(let p=1;p<48;p++)if(o[m+p]!==u+lh[p])return null;let x=Math.min(4095,Math.max(0,t(u)*4096|0));c[l]=x<<16|l}c.sort();for(let l=0;l<s;l++)a[l]=t(o[(c[l]&65535)*48]);let A=fh(a,n),d=A/48,h=[],f=0;for(let l of wc)h.push(f),f+=d*l.length;let i=new o.constructor(f);for(let l=0;l<d;l++){let m=o[(c[l]&65535)*48];wc.forEach((u,x)=>{for(let p=0;p<u.length;p++)i[h[x]+l*u.length+p]=m+u[p]})}return e.setIndex(new e.index.constructor(i,1)),{split:A,seeds:a,at:h}}function pl(e,{split:t,seeds:n,at:o},s,c,a){let A=fh(n,s)/48,d=a?2:Math.min(2,Math.floor(c)),h=wc[d].length,f=d<2&&A*48===t?Math.floor(A*(c-d)):0;e.setDrawRange(o[d]+f*h,(A-f)*h+(f?f*wc[d+1].length:0))}function uh(e,t){let n=e.index.array,o=n.length/3,s=new Float32Array(o);for(let f=0;f<o;f++)s[f]=t(n[f*3]);let c=4096,a=new Uint32Array(c+1),A=f=>Math.min(c-1,Math.max(0,f*c|0));for(let f=0;f<o;f++)a[A(s[f])+1]++;for(let f=0;f<c;f++)a[f+1]+=a[f];let d=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),h=new Float32Array(o);for(let f=0;f<o;f++){let i=a[A(s[f])]++;d[i*3]=n[f*3],d[i*3+1]=n[f*3+1],d[i*3+2]=n[f*3+2],h[i]=s[f]}return e.setIndex(new Ue(d,1)),h}var dh=(e,t)=>{let n=0,o=e.length;for(;n<o;){let s=n+o>>1;e[s]>t?o=s:n=s+1}return n*3},is=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function hh({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:s=null}){let c={uLeafKeep:{value:e},uLeafScale:{value:n}},a=null,A=null,d=e,h=n,f=null,i=0;function l(x,p,w=!1){let B=x.geometry.index.count;if(f=w?Ah(x.geometry,p,e):null,A=f?null:uh(x.geometry,p),a=x,m(d,h),f){let g=null,E=x.geometry;x.onBeforeShadow=()=>{g={...E.drawRange},pl(E,f,d,1,!0)},x.onAfterShadow=()=>{g&&E.setDrawRange(g.start,g.count),g=null}}console.info(`leaf cards: ${B/3} triangles sorted by seed; the main pass draws ${(x.geometry.drawRange.count/B*100).toFixed(0)} %`)}function m(x,p,w=!1){c.uLeafKeep.value=x,c.uLeafScale.value=p,f?pl(a.geometry,f,x,i,w):a&&a.geometry.setDrawRange(0,dh(A,x))}function u(x,p=0){if(i=s?is(10,17,x)+is(18,30,x):is(Math.max(10,.017*p),Math.max(18,.034*p),x)+is(Math.max(28,.049*p),Math.max(52,.096*p),x),s){let w=is(s.from,s.to,x);d=e+(s.keep-e)*w,h=Math.min(Math.sqrt(.76/d),n)}return d}return{uniforms:c,attach:l,update:u,main:()=>m(d,h),mirror:()=>m(Math.min(t,d*(t/e)),s?h:o,!0),keep:e}}function mh({near:e=1,far:t=.3,from:n=40,to:o=90}){let s=[];function c(A,d){let h=uh(A.geometry,d);A.geometry.computeBoundingSphere(),s.push({o:A,seeds:h})}function a(A){for(let{o:d,seeds:h}of s){let f=d.geometry.boundingSphere.center.clone().applyMatrix4(d.matrixWorld),i=Math.hypot(A.position.x-f.x,A.position.z-f.z)-d.geometry.boundingSphere.radius*d.getWorldScale(new Y).x;d.geometry.setDrawRange(0,dh(h,e+(t-e)*is(n,o,i)))}}return{attach:c,update:a}}var ph=!1;function tr(e){ph||(ph=!0,no({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function gh(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function vh(e){addEventListener("error",()=>{gh()&&tr("The island could not load.")}),addEventListener("unhandledrejection",()=>{gh()&&tr("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),tr("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function xh(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}var Gt={uniform:{value:new Y(0,0,-1)},reach:5.4,step:.6,on:!0,sync:!1},fv=Gt.step.toFixed(2),Av=10,gl=8,Qn=36,Cr=12,uv=e=>e!==0&&(e&1)===0,yh=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,wh=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function Eh(e,t,n,o,s,c){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let a=o+Math.min(e.getY(t),e.getY(t+1))*c.y-s;if(!(a>.05&&a<.8))return 0;for(let A=t;A<t+2;A++)e.setY(A,e.getY(A)-(a+.02)/c.y);return a}function bh(e,t,n){let o=s=>Math.max(-32767,Math.min(32767,Math.round(s)));for(let s=0;s<t.length;s++){let c=3*(t[s]+n[s]-2),a=c+3,A=c-6,d=c-3,h=0,f=0;for(let l=0;l<3;l++){let m=e[c+l]+e[a+l]-e[A+l]-e[d+l],u=e[a+l]-e[c+l];h+=m*m/4,f+=u*u}let i=Math.min(.8,.9*Math.sqrt(f)/Math.max(1,Math.sqrt(h)));for(let l=0;l<3;l++){let m=(e[c+l]+e[a+l])/2,u=m+i*(m-(e[A+l]+e[d+l])/2),x=.03*(e[a+l]-e[c+l]);e[c+l]=o(u-x),e[a+l]=o(u+x)}}}function dv(e,t,n,o){let s=n.length/4,c=0,a=i=>{for(let l=0;l<s;)uv(n[l*4+3])?((e[(l+6)*3+1]||e[(l+7)*3+1])&&i(l),l+=gl):l++};a(()=>c++);let A=new Int16Array(c*Qn),d=new Uint8Array(c*Cr),h=new Float32Array(c),f=0;return a(i=>{let l=f*Qn,m=f*Cr;for(let u=i;u<i+gl;u++)A[l++]=e[u*3],A[l++]=e[u*3+1],A[l++]=e[u*3+2],A[l++]=u-i&1?u-i===1?o[i]-32768:0:Math.round(t[u*4+3]*32767/255);for(let u=0;u<4;u++)A[l++]=n[i*4+u];for(let u=i;u<i+gl;u+=2)for(let x=0;x<3;x++)d[m++]=t[u*4+x]+t[u*4+4+x]+1>>1;h[f++]=o[i]/65535}),{count:c,shape:A,tint:d,own:h}}var Bh="swA swB swC swD swE swF swG swH".split(" "),Ih=`
  uniform vec3 uSward;
  #ifdef SWARD
  uniform vec3 uRootC, uRootH; attribute vec4 _root3q;
  attribute vec4 ${Bh.join(", ")}, swT0, swT1, swT2;
  vec3 swPos, swTint; vec4 _height4; float _phase;
  #define position swPos


  void swardPoint() {
    float t = float(gl_VertexID >> 1) / float(SWARD), u = 1. - t, at = 3. * t, off = distance(cameraPosition.xz, uRootC.xz + uRootH.xz * _root3q.xz), far = sqrt(max(uSward.z, .01)) - ${fv}, away = smoothstep(.66 * far, far, off);
    vec4 soft = vec4(u * u * u, 3. * u * u * t, 3. * u * t * t, t * t * t), hard = max(1. - abs(vec4(0., 1., 2., 3.) - at), 0.), w = mix(soft, hard, away);
    bool other = (gl_VertexID & 1) == 1;
    vec3 a = swA.xyz, b = swC.xyz, c = swE.xyz, d = swG.xyz, a1 = swB.xyz, b1 = swD.xyz, c1 = swF.xyz, d1 = swH.xyz;
    vec3 spine = .5 * mat4x3(a + a1, b + b1, c + c1, d + d1) * w, half_ = .5 * mat4x3(a1 - a, b1 - b, c1 - c, d1 - d) * w * mix(1.22 * mix(.30, 1., smoothstep(0., .30, t)), 1., away);
    swPos = (spine + (other ? half_ : -half_)) * mix(1., 1. - smoothstep(.45 * far, .98 * far, off), step(.5, swD.w));
    _height4 = vec4(dot(vec4(swA.w, swC.w, swE.w, swG.w), w)); _phase = (swB.w * 32767. + 32768.) / 65535.;
    swTint = mat4x3(swT0.rgb, vec3(swT0.a, swT1.rg), vec3(swT1.ba, swT2.r), swT2.gba) * w;
  }
  #endif
`,Ch=`
  #ifdef BLADE_NEAR
  { vec2 off = _root - uSward.xy; bool here = dot(off, off) < uSward.z && mod(floor(_root3q.w * 32767. + .5), 2.) < .5 && uMirror < .5;
    #ifdef SWARD
    here = !here;
    #endif
    if (here) transformed.xyz = vec3(0., -1.0e4, 0.); }
  #endif
`;function hv(e,t,n,o){let s=l=>{let m=Math.sin(n*917.3+l*78.2)*43758.5;return m-Math.floor(m)},c=1.5*(s(1)-.5),a=Math.cos(c)*(.78+.18*s(2)),A=Math.sin(c)*(.78+.18*s(2)),d=6.2832*s(3),h=.08+.11*s(4),f=.74+.24*s(5);for(let l=t;l<t+32;l+=4){let m=e[l],u=e[l+2];e[l]=a*m+A*u,e[l+1]*=f,e[l+2]=a*u-A*m}e[t+15]=32767;let i=(l,m)=>{e[t+l]=Math.max(-32767,Math.min(32767,e[t+l]+m/o[l-32]))};i(32,h*Math.cos(d)),i(33,-.012),i(34,h*Math.sin(d))}function Sh(e,t,{pairs:n=10,reach:o=Gt.reach,thick:s=!1,sync:c=!1}={}){Gt.reach=o,Gt.sync=c;let a=e.getContext(),A=new nt,d=new Map,h=new Le(1e6,1e6),f=null,i=null,l=0,m=1,u,x,p=!0,w=0;function B(v){let y=new dA,I=[];l=v;for(let C=2;C<n*2;C+=2)I.push(C-2,C-1,C,C-1,C+1,C);y.setIndex(I),y.setAttribute("position",new Ue(new Float32Array(n*6),3)),u=new u0(new Int16Array(v*Qn),Qn),x=new u0(new Uint8Array(v*Cr),Cr);for(let C of[u,x])C.setUsage(hi);Bh.forEach((C,Q)=>y.setAttribute(C,new Hn(u,4,Q*4,!0))),y.setAttribute("_root3q",new Hn(u,4,32,!0));for(let C=0;C<3;C++)y.setAttribute("swT"+C,new Hn(x,4,C*4,!0));return y.instanceCount=0,y.boundingSphere=new Zt,y}function g(v){return i||(i=v.clone(),i.onBeforeCompile=v.onBeforeCompile,Object.hasOwn(v,"customProgramCacheKey")&&(i.customProgramCacheKey=v.customProgramCacheKey),i.defines={...v.defines,SWARD:n-1},i.name=(v.name||"blade")+" sward",i)}function E(v){let y=v.mesh.geometry,I=y.attributes,C=I.position.count,Q=[I.position,I.color,I._root3q,I._phase].map(_=>e.isolaAttributes.get(_)?.buffer);if(Q.some(_=>!_))return null;let R=[C*6,C*4,C*8,C*2],T=R.reduce((_,L)=>_+L),M=a.createBuffer(),S=0;a.bindBuffer(a.COPY_WRITE_BUFFER,M),a.bufferData(a.COPY_WRITE_BUFFER,T,a.STREAM_READ),Q.forEach((_,L)=>{a.bindBuffer(a.COPY_READ_BUFFER,_),a.copyBufferSubData(a.COPY_READ_BUFFER,a.COPY_WRITE_BUFFER,0,S,R[L]),S+=R[L]}),a.bindBuffer(a.COPY_READ_BUFFER,null),a.bindBuffer(a.COPY_WRITE_BUFFER,null);let k=Gt.sync?null:a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0);return a.flush(),{buffer:M,wait:k,n:C,total:T,seen:w,blades:null}}function b(v){if(v.blades)return!0;if(v.wait){let C=a.clientWaitSync(v.wait,0,0);if(C!==a.ALREADY_SIGNALED&&C!==a.CONDITION_SATISFIED)return!1;a.deleteSync(v.wait)}let y=new ArrayBuffer(v.total),I=v.n;return a.bindBuffer(a.COPY_READ_BUFFER,v.buffer),a.getBufferSubData(a.COPY_READ_BUFFER,0,new Uint8Array(y)),a.bindBuffer(a.COPY_READ_BUFFER,null),a.deleteBuffer(v.buffer),v.buffer=v.wait=null,v.blades=dv(new Int16Array(y,0,I*3),new Uint8Array(y,I*6,I*4),new Int16Array(y,I*10,I*4),new Uint16Array(y,I*18,I)),p=!0,!0}function r(v,y,I){let C=t.c.value,Q=t.h.value,R=[Q.x/32767,Q.y/32767,Q.z/32767],T=Gt.reach*Gt.reach,M=Array.from({length:Math.ceil(Gt.reach*3)},()=>[]),S=0,k=0;I.forEach(({blades:_},L)=>{for(let F=0;F<_.count;F++){let D=F*Qn+32,z=C.x+R[0]*_.shape[D]-v,N=C.z+R[2]*_.shape[D+2]-y,P=z*z+N*N;if(P>=T)continue;let H=Math.sqrt(P);_.own[F]<=Math.max(Ci(Math.max(0,H-1)),Ci(H),Ci(H+1))+1e-4&&(M[Math.floor(H*3)].push(L*65536+F),S+=s?2:1)}}),S>l&&(f.geometry.dispose(),f.geometry=B(Math.ceil(S*1.35)));for(let _ of M)for(let L of _){let F=I[L>>>16].blades,D=L&65535;for(let z=0;z<=+s;z++)u.array.set(F.shape.subarray(D*Qn,(D+1)*Qn),k*Qn),x.array.set(F.tint.subarray(D*Cr,(D+1)*Cr),k*Cr),z&&hv(u.array,k*Qn,F.own[D],R),k++}for(let[_,L]of[[u,Qn],[x,Cr]])_.clearUpdateRanges(),_.addUpdateRange(0,S*L),_.needsUpdate=!0;f.geometry.instanceCount=S,h.set(v,y),p=!1}return{get mesh(){return f},held:d,state:Gt,material:g,update(v){let y=Gt.uniform.value,I=Zo[0];if(!I?.near||!I.mesh.parent)return;f||(f=new Ie(B(1024),g(I.near)),f.name="near_sward",f.renderOrder=-1,f.castShadow=!1,f.matrixAutoUpdate=!1,f.raycast=()=>{},I.mesh.parent.add(f),f.matrix.copy(I.mesh.matrix),f.updateMatrixWorld(!0),A.copy(f.matrixWorld).invert(),m=f.matrixWorld.getMaxScaleOnAxis()),f.material.clippingPlanes!==I.near.clippingPlanes&&(f.material.clippingPlanes=I.near.clippingPlanes,f.material.clipIntersection=I.near.clipIntersection,f.material.needsUpdate=!0),w++;let{x:C,y:Q,z:R}=v.position,T=Gt.reach+Gt.step,M=[],S=Gt.on,k=!1;if(Gt.on)for(let F of Zo){let{min:D,max:z}=F.c,N=Math.max(D[0]-C,0,C-z[0]),P=Math.max(D[1]-Q,0,Q-z[1]),H=Math.max(D[2]-R,0,R-z[2]);if(N*N+P*P+H*H>T*T)continue;k=!0;let G=d.get(F);if(!G){if(G=E(F),!G){S=!1;continue}d.set(F,G)}G.seen=w,b(G)?M.push(G):S=!1}let _=Math.hypot(C-h.x,R-h.y);if(S&&k&&(p||_>Gt.step)){r(C,R,M);for(let[F,D]of d)d.size>Av&&D.seen!==w&&D.blades&&d.delete(F)}let L=Gt.on&&k&&Math.hypot(C-h.x,R-h.y)<1.2&&f.geometry.instanceCount>0;y.set(h.x,h.y,L?Gt.reach*Gt.reach:-1),f.visible=L,L&&(f.geometry.boundingSphere.center.set(h.x,Q-1.5,h.y).applyMatrix4(A),f.geometry.boundingSphere.radius=(Gt.reach+4)/m)}}}var mv=2.823529411764706,pv=2,gv=130,vl=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function Mh(e,t,n=0,o=65536){let{nb:s,cnt:c,pat:a,root:A,phase:d,pos:h,hf:f,col:i}=e,l=new Uint32Array(s+1),m=new Map,u=new Map;for(let b=0;b<s;b++)l[b+1]=l[b]+c[b];let x=b=>a[b]*16+c[b],p=(b,r)=>(b+512)*1024+r+512,w=b=>[A[b*3]*1,A[b*3+2]*.68];for(let b=0;b<s;b++)if(d[b]<t){let[r,v]=w(b),y=p(Math.floor(r/256),Math.floor(v/256)),I=m.get(y);I||m.set(y,I=[]),I.push(b),I=u.get(x(b)),I||u.set(x(b),I=[]),I.push(b)}let B=new Float32Array(s);for(let b=0;b<s;b++)if(d[b]<t){let r=255;for(let v=l[b];v<l[b+1];v++)r=Math.min(r,f[v*4]);B[b]=r*mv}let g=(b,r,v)=>{let y=A[b*3+1]*.033,I=Math.floor(r/256),C=Math.floor(v/256),Q=0,R=0;for(let T=I-1;T<=I+1;T++)for(let M=C-1;M<=C+1;M++)for(let S of m.get(p(T,M))||[]){if(B[S]>600)continue;let k=A[S*3]*1-r,_=A[S*3+2]*.68-v,L=1/(k*k+_*_+900);Q+=L*(A[S*3+1]*.033-B[S]),R+=L}return R?y-Q/R:0},E=0;for(let b=0;b<s;b++){if(d[b]<t||d[b]>=o)continue;let[r,v]=w(b),y=vl(n+b),I=vl(n+b+1540483477),C=y*6.283185307179586,Q=380+380*I,R=r+Q*Math.cos(C),T=v+Q*Math.sin(C),M=x(b),S=-1,k=1/0,_=Math.floor(R/256),L=Math.floor(T/256),F=g(b,r,v);if(F>gv)continue;for(let U=0;U<=3&&(U-1)*256<k;U++)for(let W=_-U;W<=_+U;W++)for(let V=L-U;V<=L+U;V++)if(Math.max(Math.abs(W-_),Math.abs(V-L))===U)for(let j of m.get(p(W,V))||[]){if(x(j)!==M)continue;let O=Math.hypot(A[j*3]*1-R,A[j*3+2]*.68-T)+pv*Math.abs(B[j]-F);O<k&&(k=O,S=j)}if(S<0){let U=u.get(M);if(!U)continue;S=U[Math.floor(I*U.length)]}let D=(vl(n+b+461845907)-.5)*.9,z=Math.cos(D),N=Math.sin(D),P=l[b]*4,H=l[S]*4,G=c[b]*4;for(let U=0;U<G;U+=4){let W=h[H+U],V=h[H+U+2];h[P+U]=Math.round(z*W+N*V),h[P+U+1]=h[H+U+1],h[P+U+2]=Math.round(z*V-N*W),f[P+U]=f[H+U],i[P+U]=i[H+U],i[P+U+1]=i[H+U+1],i[P+U+2]=i[H+U+2]}E++}return E}var El="ISOLA_meadow_codec",vv=843271497,yl=11,Ec=1<<yl,Qh=1<<23,bc=64,wl=bc+88,xv=0,yv=1,wv=11,Ev=12,bv=13,Bv=14,Iv=24,Dh=32,zh=Dh+128,_h=zh+64,Lh=_h+48,Rh=Lh+8;var kh=e=>e>>>1^-(e&1),Cv=255/720,Fh=8192,bl=32768,Sv=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function Bc(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function Cc(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function Ic(e,t,n,o,s){let c=Cc(e,t,n,s),a=n-.5-c*o,A=n+.5-c*o,d=a>e[t]?a:e[t],h=A<e[t+1]?A:e[t+1];return d<h?(e[t]=d,e[t+1]=h,!0):(e[t]=a,e[t+1]=A,!1)}var Mv=(e,t)=>e>>t&1&&e>>t+1===0;function xl(e,t,n,o,s,c,a){let A=new Float64Array(2),d=!1;for(let h=0;h<n;h++){if(Mv(a,h))continue;if(!d){Bc(A,0,e[(t+h)*4+o]),d=!0;continue}let f=e[(t+h)*4+o],i=Cc(A,0,f,c),l=Math.round(i*s+A[0]),m=Math.round(i*s+A[1]);if(f!==l&&(f!==m||m===l)||!Ic(A,0,f,s,c))return 0}return 1}function Qv(e,t,n){let o=255;for(let c=0;c<n;c++)e[(t+c)*4]<o&&(o=e[(t+c)*4]);let s=0;for(let c=0;c<n;c++)e[(t+c)*4]===o&&(s|=1<<c);return s}function Rv(e,t,n,o){let{nb:s,cnt:c,pat:a,root:A}=n,d=0,h=0,f=0;for(let l=0;l<s;l++){let m=c[l]=e.res(xv,8,c[l]);a[l]=e.res(yv+(m<9?m:9),0,a[l]),d=A[l*3]=e.res(wv,d,A[l*3]),h=A[l*3+1]=e.res(Ev,h,A[l*3+1]),f=A[l*3+2]=e.res(bv,f,A[l*3+2])}let i=new Uint32Array(s+1);for(let l=0;l<s;l++)i[l+1]=i[l]+c[l];Th(e,n,o,i,!0),t&&Th(t,n,o,i,!1)}function Th(e,t,n,o,s){let{nb:c,cnt:a,pat:A,phase:d,pos:h,hf:f,col:i}=t,l=e.enc,m=n.w,u=n.cw,x=n.cs,p=[n.step[0],n.step[2],n.step[1]],w=p.map(C=>1/C),B=new Float64Array(24),g=new Float64Array(32),E=new Float64Array(6),b=new Float64Array(3),r=[];for(let C of Object.keys(m)){let Q=new Float64Array(256);m[C].forEach((R,T)=>{R&&R.forEach((M,S)=>M.forEach((k,_)=>{Q[(T*4+S)*8+_]=k}))}),r[C]=Q}let v=128,y=128,I=128;for(let C=0;C<c;C++){if(d[C]<Fh!==s)continue;let Q=o[C],R=a[C],T=A[C],M=T===0&&R===8?0:1,S=r[T],k=u[T],_=e.res(Bv+(R<9?R:9),3,l?Qv(f,Q,R):0),L=e.res(Iv+M,5,l?xl(h,Q,R,0,p[0],w[0],_)|xl(h,Q,R,1,p[1],w[1],_)<<1|xl(h,Q,R,2,p[2],w[2],_)<<2:0),F=0,D=0,z=0,N=!1;for(let G=0;G<R;G++){let U=(Q+G)*4,W=_>>G&1,V=W&&_>>G+1===0,j=Dh+(M*8+(G<7?G:7))*8;if(V)h[U]=e.res(j+6,-F,h[U]),h[U+2]=e.res(j+6,-z,h[U+2]),h[U+1]=e.res(j+6,-D,h[U+1]);else{if(G===0)b[0]=0,b[1]=0,b[2]=0;else if(S){let ee=B[0],ce=B[1],te=B[2],$=G*32;for(let Z=1;Z<G;Z++){let pe=g[Z*4],ue=g[Z*4+1],le=g[Z*4+2],me=S[$+Z-1],he=S[$+8+Z-1];ee+=me*pe-he*le,te+=me*le+he*pe,ce+=S[$+16+Z-1]*ue+S[$+24+Z-1]*g[Z*4+3]}b[0]=ee,b[1]=ce,b[2]=te}else b[0]=B[(G-1)*3],b[1]=B[(G-1)*3+1],b[2]=B[(G-1)*3+2];for(let ee=0;ee<3;ee++){let ce=U+ee;if(N&&L>>ee&1){let te=p[ee],$=e.res(j+3+ee,Cc(E,ee*2,b[ee],w[ee]),l?Cc(E,ee*2,h[ce],w[ee]):0),Z=$*te+E[ee*2],pe=$*te+E[ee*2+1],ue=Math.round(Z),le=Math.round(pe);if(ue===le)h[ce]=ue;else{let me=(ue+.5-Z)/(pe-Z),he=me<0?0:me>=1?7:Math.floor(me*8);h[ce]=ue+e.res(Lh+he,0,h[ce]-ue)}}else h[ce]=e.res(j+ee,Math.round(b[ee]),h[ce])}}let O=h[U],X=h[U+1],re=h[U+2];if(B[G*3]=O,B[G*3+1]=X,B[G*3+2]=re,G){let ee=O-B[0],ce=re-B[2];g[G*4]=ee,g[G*4+1]=X-B[1],g[G*4+2]=ce,g[G*4+3]=Math.sqrt(ee*ee+ce*ce)}W&&(F+=O,D+=X,z+=re),!V&&(N?(L&1&&Ic(E,0,O,p[0],w[0]),L&2&&Ic(E,2,X,p[1],w[1]),L&4&&Ic(E,4,re,p[2],w[2])):(Bc(E,0,O),Bc(E,2,X),Bc(E,4,re),N=!0))}let P=-1;for(let G=0;G<R;G++){let U=(Q+G)*4,W=_>>G&1,V=zh+(M*8+(G<7?G:7))*4,j;if(W&&P>=0)j=e.res(V,P,f[U]);else{let O=-1,X=-1;for(let ee=G-1;ee>=0;ee--){let ce=f[(Q+ee)*4];if(ce>0&&ce<255){O=ee;break}X<0&&(X=ee)}let re=O>=0?1:2;if(O<0&&(O=X),O>=0){let ee=Math.round(f[(Q+O)*4]+Cv*(B[G*3+1]-B[O*3+1]));ee=ee<0?0:ee>255?255:ee,j=e.res(V+re,ee,f[U])}else j=e.res(V+3,0,f[U])}f[U]=j,W&&P<0&&(P=j)}let H=Q*4;for(let G=0;G<R;G++){let U=(Q+G)*4,W=M*8+(G<7?G:7),V=_h+W*3,j=k&&k[G],O,X,re;if(G===0)O=y,X=v,re=I;else if(j){let pe=i[H],ue=i[H+1],le=i[H+2],me=j[0],he=j[1],Te=j[2];X=pe+me[G-1],O=ue+he[G-1],re=le+Te[G-1];for(let Fe=1;Fe<G;Fe++){let ke=H+Fe*4;X+=me[Fe-1]*(i[ke]-pe),O+=he[Fe-1]*(i[ke+1]-ue),re+=Te[Fe-1]*(i[ke+2]-le)}}else X=i[U-4],O=i[U-3],re=i[U-2];let ee=e.res(V+1,Math.round(O),i[U+1]),ce=ee-O,te=x[W],$=e.res(V,Math.round(X+te[0]*ce),i[U]),Z=e.res(V+2,Math.round(re+te[1]*ce),i[U+2]);i[U]=$,i[U+1]=ee,i[U+2]=Z,G===0&&(v=$,y=ee,I=Z)}}}function Hh(e){let t=0,n=()=>{let a=0,A=0,d;do d=e[t++],a+=(d&127)*2**A,A+=7;while(d&128);return a},o=new Uint32Array(Rh*wl),s=new Uint8Array(Rh*Ec),c=n();for(let a=0;a<c;a++){let A=n(),d=n(),h=0,f=0;for(let i=0;i<d;i++){h+=n();let l=n();o[A*wl+h]=l|f<<16,s.fill(h,A*Ec+f,A*Ec+f+l),f+=l}}return{fc:o,lut:s}}var Sc=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,s=o&Ec-1,c=this.lut[t<<yl|s],a=this.fc[t*wl+c];if(o=(a&65535)*(o>>>yl)+s-(a>>>16),o<Qh){let h=this.buf;do o=(o<<8|h[this.p++])>>>0;while(o<Qh)}if(this.x=o,c<bc)return n+kh(c);let A=c-bc,d=A>>2;return n+kh(((4|A&3)<<d|this.raw(d))+bc-4)}};function Nh(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==vv)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),s=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return s.body=8+o,s}function kv(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function Ph(e,t,n,o,s,c=!1){let a=kv(n.nb,n.nv);for(let A=0;A<n.nb;A++)a.phase[A]=Sv(n.b0+A);return Rv(new Sc(e,o.rans,o.bits),s?new Sc(e,s.rans,s.bits):null,a,t),c&&!s&&Mh(a,Fh,n.b0,c===!0?65536:c),Tv(a)}var Gh={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function Tv(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),s=new Uint8Array(t*4),c=new Uint8Array(t*4);for(let a=0;a<t;a++)n[a*4]=e.root[a*3],n[a*4+1]=e.root[a*3+1],n[a*4+2]=e.root[a*3+2],o[a*2]=e.phase[a],s[a*4]=e.cnt[a],c[a*4]=e.pat[a];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:s.buffer,pattern:c.buffer}}function Bl(e,t,n,o){let s=t instanceof Uint8Array?t:new Uint8Array(t),c=e.body+e.tablesLength+o.a,a={rans:s.subarray(c,c+o.aRans),bits:s.subarray(c+o.aRans,c+o.aRans+o.aBits)},A=null;if(n){let d=n instanceof Uint8Array?n:new Uint8Array(n);A={rans:d.subarray(o.b,o.b+o.bRans),bits:d.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a,b:A}}function Il(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}function Dv(e){let t={},n=[];for(let[o,[s,c,a]]of Object.entries(Gh)){let A=s*c,d=a==="b",h=new Uint8Array((d?e.nb:e.nv)*A);n.push({name:o,dst:h,stride:A,blade:d}),t[o]=h.buffer}return{views:t,put(o,s){let c=e.segments[o];for(let{name:a,dst:A,stride:d,blade:h}of n)A.set(new Uint8Array(s[a]),(h?c.b0:c.v0)*d)}}}var Uh=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function zv(e,t,{workerUrl:n,workers:o=4,twins:s=!1}={}){let c=Nh(e),a=c.segments,A=Math.min(a.length,o),d=Dv(c),h=async()=>{let i=Hh(Il(c,e));for(let[l,m]of a.entries()){await new Promise(p=>setTimeout(p,0));let{a:u,b:x}=Bl(c,e,t,m);d.put(l,Ph(i,c.params,m,u,x,s))}return{header:c,views:d.views}};if(!n||A<1||typeof Worker>"u")return h();let f=[];try{await new Promise((i,l)=>{let m=0,u=0,x=p=>{if(m>=a.length)return;let w=m++,{a:B,b:g}=Bl(c,e,t,a[w]),E={i:w,seg:a[w],params:c.params,twins:s,a:Uh(B),b:Uh(g)};p.tables||(E.tables=Il(c,e).slice(),p.tables=!0),p.postMessage(E,[E.a.rans.buffer,E.a.bits.buffer,...E.b?[E.b.rans.buffer,E.b.bits.buffer]:[],...E.tables?[E.tables.buffer]:[]])};for(let p=0;p<A;p++){let w=new Worker(n,{type:"module"});w.onmessage=({data:B})=>{if(B.error){l(new Error("meadow worker: "+B.error));return}try{d.put(B.i,B.views)}catch(g){l(g);return}++u===a.length?i():x(w)},w.onerror=B=>l(B.error||new Error("meadow worker: "+(B.message||"failed to start"))),f.push(w),x(w)}})}catch(i){return console.warn("meadow: decoding on the main thread ("+i.message+")"),h()}finally{for(let i of f)i.terminate()}return{header:c,views:d.views}}var Mc=class{constructor(t,n){this.name=El,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[El];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let s=performance.now();return zv(o,this.opts.rest,this.opts).then(c=>(this.ms=performance.now()-s,c))})),this.decoded.then(o=>o.views[n.stream])):null}};async function Wh(e,t,n,o){let s=new Uint32Array(e.count+1),c=new Uint16Array(e.count),a=0;for(let A=0;A<e.count;A++){A&&!(A&16383)&&await o();let d=e.getX(A);s[A+1]=s[A]+d,c[A]=Math.round(t.getX(A)*65535),(!n||c[A]<32768||c[A]===65535)&&(a+=d)}return{fileStart:s,bph:c,capacity:a}}async function Oh(e,t,n,o,s=!1){let c=e.position,a=e.color,A=e._height4;if(Object.keys(e).length!==3||!c?.normalized||!a?.normalized||!A?.normalized||c.itemSize!==3||a.itemSize!==3||A.itemSize!==4||c.data?.stride!==4||a.data?.stride!==4||c.offset||a.offset||A.isInterleavedBufferAttribute||c.count!==a.count||c.count!==A.count||!(c.array instanceof Int16Array&&a.array instanceof Uint8Array&&A.array instanceof Uint8Array))return null;let d=c.array,h=a.array,f=A.array,i=t.length-1,l=t[i],m=s||l===c.count,u=m?d:new Int16Array(3*l),x=m?h:new Uint8Array(4*l);function p(w,B){let g=3*t[w],E=4*t[w];for(let b=w;b<B;b++){let r=4*t[b+1];for(let v=4*n[b];E<r;v+=4)u[g++]=d[v],u[g++]=d[v+1],u[g++]=d[v+2],x[E++]=h[v],x[E++]=h[v+1],x[E++]=h[v+2],x[E++]=f[v]}}for(let w=0;w<i;w+=8192)w&&await o(),p(w,Math.min(w+8192,i));return{position:new Ue(u.subarray(0,3*l),3,!0),paint(w,B,g){let E=new nA(x.subarray(4*B,4*g),4);w.setAttribute("color",new Hn(E,3,0,!0)),w.setAttribute("_height4",new Hn(E,1,3,!0))}}}var _v=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:o,msg:s,transfer:c}=this.queue.shift();this.workersResolve[e]=o,this.workers[e].postMessage(s,c)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let o=this._getIdleWorker();o!==-1?(this._initWorker(o),this.workerStatus|=1<<o,this.workersResolve[o]=n,this.workers[o].postMessage(e,t)):this.queue.push({resolve:n,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},Lv=0,qh=2,Fv=1,Vh=2,Hv=0,Nv=1,Pv=10,Gv=0,jh=9,Jh=15,Xh=16,$h=22,Zh=37,em=43,tm=76,om=83,nm=97,rm=100,am=103,sm=109,im=165,cm=166,Uv=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},Js=class{constructor(e,t,n,o){this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=o,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,o=0;for(;this._dataView.getUint8(this._offset)!==t&&o<e;)o++,this._offset++;return o<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,o)}},Hw=new Uint8Array([0]),go=[171,75,84,88,32,50,48,187,13,10,26,10];function Kh(e){return typeof TextDecoder<"u"?new TextDecoder().decode(e):Buffer.from(e).toString("utf8")}function Wv(e){let t=new Uint8Array(e.buffer,e.byteOffset,go.length);if(t[0]!==go[0]||t[1]!==go[1]||t[2]!==go[2]||t[3]!==go[3]||t[4]!==go[4]||t[5]!==go[5]||t[6]!==go[6]||t[7]!==go[7]||t[8]!==go[8]||t[9]!==go[9]||t[10]!==go[10]||t[11]!==go[11])throw new Error("Missing KTX 2.0 identifier.");let n=new Uv,o=17*Uint32Array.BYTES_PER_ELEMENT,s=new Js(e,go.length,o,!0);n.vkFormat=s._nextUint32(),n.typeSize=s._nextUint32(),n.pixelWidth=s._nextUint32(),n.pixelHeight=s._nextUint32(),n.pixelDepth=s._nextUint32(),n.layerCount=s._nextUint32(),n.faceCount=s._nextUint32();let c=s._nextUint32();n.supercompressionScheme=s._nextUint32();let a=s._nextUint32(),A=s._nextUint32(),d=s._nextUint32(),h=s._nextUint32(),f=s._nextUint64(),i=s._nextUint64(),l=new Js(e,go.length+o,3*c*8,!0);for(let _=0;_<c;_++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+l._nextUint64(),l._nextUint64()),uncompressedByteLength:l._nextUint64()});let m=new Js(e,a,A,!0),u={vendorId:m._skip(4)._nextUint16(),descriptorType:m._nextUint16(),versionNumber:m._nextUint16(),descriptorBlockSize:m._nextUint16(),colorModel:m._nextUint8(),colorPrimaries:m._nextUint8(),transferFunction:m._nextUint8(),flags:m._nextUint8(),texelBlockDimension:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],bytesPlane:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],samples:[]},x=(u.descriptorBlockSize/4-6)/4;for(let _=0;_<x;_++){let L={bitOffset:m._nextUint16(),bitLength:m._nextUint8(),channelType:m._nextUint8(),samplePosition:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&L.channelType?(L.sampleLower=m._nextInt32(),L.sampleUpper=m._nextInt32()):(L.sampleLower=m._nextUint32(),L.sampleUpper=m._nextUint32()),u.samples[_]=L}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(u);let p=new Js(e,d,h,!0);for(;p._offset<h;){let _=p._nextUint32(),L=p._scan(_),F=Kh(L),D=p._scan(_-L.byteLength);n.keyValue[F]=F.match(/^ktx/i)?Kh(D):D,p._offset%4&&p._skip(4-p._offset%4)}if(i<=0)return n;let w=new Js(e,f,i,!0),B=w._nextUint16(),g=w._nextUint16(),E=w._nextUint32(),b=w._nextUint32(),r=w._nextUint32(),v=w._nextUint32(),y=[];for(let _=0;_<c;_++)y.push({imageFlags:w._nextUint32(),rgbSliceByteOffset:w._nextUint32(),rgbSliceByteLength:w._nextUint32(),alphaSliceByteOffset:w._nextUint32(),alphaSliceByteLength:w._nextUint32()});let I=f+w._offset,C=I+E,Q=C+b,R=Q+r,T=new Uint8Array(e.buffer,e.byteOffset+I,E),M=new Uint8Array(e.buffer,e.byteOffset+C,b),S=new Uint8Array(e.buffer,e.byteOffset+Q,r),k=new Uint8Array(e.buffer,e.byteOffset+R,v);return n.globalData={endpointCount:B,selectorCount:g,imageDescs:y,endpointsData:T,selectorsData:M,tablesData:S,extendedData:k},n}var Cl,or,Dl,Sl={env:{emscripten_notify_memory_growth:function(e){Dl=new Uint8Array(or.exports.memory.buffer)}}},Ov=class{init(){return Cl||(Cl=typeof fetch<"u"?fetch("data:application/wasm;base64,"+Yh).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,Sl)).then(this._init):WebAssembly.instantiate(Buffer.from(Yh,"base64"),Sl).then(this._init),Cl)}_init(e){or=e.instance,Sl.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!or)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,o=or.exports.malloc(n);Dl.set(e,o),t=t||Number(or.exports.ZSTD_findDecompressedSize(o,n));let s=or.exports.malloc(t),c=or.exports.ZSTD_decompress(s,t,o,n),a=Dl.slice(s,s+c);return or.exports.free(o),or.exports.free(s),a}},Yh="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",Ml=new WeakMap,Ql=0,Rl,aa=class Xs extends fA{constructor(t){super(t),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new _v,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return this.workerConfig={astcSupported:await t.hasFeatureAsync("texture-compression-astc"),etc1Supported:await t.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await t.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await t.hasFeatureAsync("texture-compression-bc"),bptcSupported:await t.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await t.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-bc"),bptcSupported:t.hasFeature("texture-compression-bptc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let t=new wi(this.manager);t.setPath(this.transcoderPath),t.setWithCredentials(this.withCredentials);let n=t.loadAsync("basis_transcoder.js"),o=new wi(this.manager);o.setPath(this.transcoderPath),o.setResponseType("arraybuffer"),o.setWithCredentials(this.withCredentials);let s=o.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([n,s]).then(([c,a])=>{let A=Xs.BasisWorker.toString(),d=["/* constants */","let _EngineFormat = "+JSON.stringify(Xs.EngineFormat),"let _TranscoderFormat = "+JSON.stringify(Xs.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(Xs.BasisFormat),"/* basis_transcoder.js */",c,"/* worker */",A.substring(A.indexOf("{")+1,A.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([d])),this.transcoderBinary=a,this.workerPool.setWorkerCreator(()=>{let h=new Worker(this.workerSourceURL),f=this.transcoderBinary.slice(0);return h.postMessage({type:"init",config:this.workerConfig,transcoderBinary:f},[f]),h})}),Ql>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Ql++}return this.transcoderPending}load(t,n,o,s){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let c=new wi(this.manager);c.setResponseType("arraybuffer"),c.setWithCredentials(this.withCredentials),c.load(t,a=>{if(Ml.has(a))return Ml.get(a).promise.then(n).catch(s);this._createTexture(a).then(A=>n?n(A):null).catch(s)},o,s)}_createTextureFrom(t,n){let{faces:o,width:s,height:c,format:a,type:A,error:d,dfdFlags:h}=t;if(A==="error")return Promise.reject(d);let f;if(n.faceCount===6)f=new cA(o,a,fo);else{let i=o[0].mipmaps;f=n.layerCount>1?new iA(i,s,c,n.layerCount,a,fo):new f0(i,s,c,a,fo)}return f.minFilter=o[0].mipmaps.length===1?Ut:di,f.magFilter=Ut,f.generateMipmaps=!1,f.needsUpdate=!0,f.colorSpace=lm(n),f.premultiplyAlpha=!!(h&Fv),f}async _createTexture(t,n={}){let o=Wv(new Uint8Array(t));if(o.vkFormat!==Gv)return Vv(o);let s=n,c=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:s},[t])).then(a=>this._createTextureFrom(a.data,o));return Ml.set(t,{promise:c}),c}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Ql--,this}};aa.BasisFormat={ETC1S:0,UASTC_4x4:1};aa.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16};aa.EngineFormat={RGBAFormat:Ro,RGBA_ASTC_4x4_Format:Of,RGBA_BPTC_Format:qf,RGBA_ETC2_EAC_Format:Wf,RGBA_PVRTC_4BPPV1_Format:Pf,RGBA_S3TC_DXT5_Format:Hf,RGB_ETC1_Format:Gf,RGB_ETC2_Format:Uf,RGB_PVRTC_4BPPV1_Format:Nf,RGBA_S3TC_DXT1_Format:Ff};aa.BasisWorker=function(){let e,t,n,o=_EngineFormat,s=_TranscoderFormat,c=_BasisFormat;self.addEventListener("message",function(u){let x=u.data;switch(x.type){case"init":e=x.config,a(x.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:p,buffers:w,width:B,height:g,hasAlpha:E,format:b,dfdFlags:r}=A(x.buffer);self.postMessage({type:"transcode",id:x.id,faces:p,width:B,height:g,hasAlpha:E,format:b,dfdFlags:r},w)}catch(p){console.error(p),self.postMessage({type:"error",id:x.id,error:p.message})}});break}});function a(u){t=new Promise(x=>{n={wasmBinary:u,onRuntimeInitialized:x},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function A(u){let x=new n.KTX2File(new Uint8Array(u));function p(){x.close(),x.delete()}if(!x.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let w=x.isUASTC()?c.UASTC_4x4:c.ETC1S,B=x.getWidth(),g=x.getHeight(),E=x.getLayers()||1,b=x.getLevels(),r=x.getFaces(),v=x.getHasAlpha(),y=x.getDFDFlags(),{transcoderFormat:I,engineFormat:C}=i(w,B,g,v);if(!B||!g||!b)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!x.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");let Q=[],R=[];for(let T=0;T<r;T++){let M=[];for(let S=0;S<b;S++){let k=[],_,L;for(let D=0;D<E;D++){let z=x.getImageLevelInfo(S,D,T);T===0&&S===0&&D===0&&(z.origWidth%4!==0||z.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),b>1?(_=z.origWidth,L=z.origHeight):(_=z.width,L=z.height);let N=new Uint8Array(x.getImageTranscodedSizeInBytes(S,D,0,I));if(!x.transcodeImage(N,S,D,T,I,0,-1,-1))throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");k.push(N)}let F=m(k);M.push({data:F,width:_,height:L}),R.push(F.buffer)}Q.push({mipmaps:M,width:B,height:g,format:C})}return p(),{faces:Q,buffers:R,width:B,height:g,hasAlpha:v,format:C,dfdFlags:y}}let d=[{if:"astcSupported",basisFormat:[c.UASTC_4x4],transcoderFormat:[s.ASTC_4x4,s.ASTC_4x4],engineFormat:[o.RGBA_ASTC_4x4_Format,o.RGBA_ASTC_4x4_Format],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[c.ETC1S,c.UASTC_4x4],transcoderFormat:[s.BC7_M5,s.BC7_M5],engineFormat:[o.RGBA_BPTC_Format,o.RGBA_BPTC_Format],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[c.ETC1S,c.UASTC_4x4],transcoderFormat:[s.BC1,s.BC3],engineFormat:[o.RGBA_S3TC_DXT1_Format,o.RGBA_S3TC_DXT5_Format],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[c.ETC1S,c.UASTC_4x4],transcoderFormat:[s.ETC1,s.ETC2],engineFormat:[o.RGB_ETC2_Format,o.RGBA_ETC2_EAC_Format],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[c.ETC1S,c.UASTC_4x4],transcoderFormat:[s.ETC1],engineFormat:[o.RGB_ETC1_Format],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[c.ETC1S,c.UASTC_4x4],transcoderFormat:[s.PVRTC1_4_RGB,s.PVRTC1_4_RGBA],engineFormat:[o.RGB_PVRTC_4BPPV1_Format,o.RGBA_PVRTC_4BPPV1_Format],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0}],h=d.sort(function(u,x){return u.priorityETC1S-x.priorityETC1S}),f=d.sort(function(u,x){return u.priorityUASTC-x.priorityUASTC});function i(u,x,p,w){let B,g,E=u===c.ETC1S?h:f;for(let b=0;b<E.length;b++){let r=E[b];if(e[r.if]&&r.basisFormat.includes(u)&&!(w&&r.transcoderFormat.length<2)&&!(r.needsPowerOfTwo&&!(l(x)&&l(p))))return B=r.transcoderFormat[w?1:0],g=r.engineFormat[w?1:0],{transcoderFormat:B,engineFormat:g}}return console.warn("THREE.KTX2Loader: No suitable compressed texture format found. Decoding to RGBA32."),B=s.RGBA32,g=o.RGBAFormat,{transcoderFormat:B,engineFormat:g}}function l(u){return u<=2?!0:(u&u-1)===0&&u!==0}function m(u){if(u.length===1)return u[0];let x=0;for(let B=0;B<u.length;B++){let g=u[B];x+=g.byteLength}let p=new Uint8Array(x),w=0;for(let B=0;B<u.length;B++){let g=u[B];p.set(g,w),w+=g.byteLength}return p}};var qv=new Set([Ro,lr,Ia]),kl={[sm]:Ro,[nm]:Ro,[Zh]:Ro,[em]:Ro,[am]:lr,[om]:lr,[Xh]:lr,[$h]:lr,[rm]:Ia,[tm]:Ia,[Jh]:Ia,[jh]:Ia,[cm]:c0,[im]:c0},Tl={[sm]:Lr,[nm]:$o,[Zh]:fo,[em]:fo,[am]:Lr,[om]:$o,[Xh]:fo,[$h]:fo,[rm]:Lr,[tm]:$o,[Jh]:fo,[jh]:fo,[cm]:fo,[im]:fo};async function Vv(e){let{vkFormat:t}=e;if(kl[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let n;e.supercompressionScheme===qh&&(Rl||(Rl=new Promise(async c=>{let a=new Ov;await a.init(),c(a)})),n=await Rl);let o=[];for(let c=0;c<e.levels.length;c++){let a=Math.max(1,e.pixelWidth>>c),A=Math.max(1,e.pixelHeight>>c),d=e.pixelDepth?Math.max(1,e.pixelDepth>>c):0,h=e.levels[c],f;if(e.supercompressionScheme===Lv)f=h.levelData;else if(e.supercompressionScheme===qh)f=n.decode(h.levelData,h.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let i;Tl[t]===Lr?i=new Float32Array(f.buffer,f.byteOffset,f.byteLength/Float32Array.BYTES_PER_ELEMENT):Tl[t]===$o?i=new Uint16Array(f.buffer,f.byteOffset,f.byteLength/Uint16Array.BYTES_PER_ELEMENT):i=f,o.push({data:i,width:a,height:A,depth:d})}let s;if(qv.has(kl[t]))s=e.pixelDepth===0?new qo(o[0].data,e.pixelWidth,e.pixelHeight):new Jf(o[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");s=new f0(o,e.pixelWidth,e.pixelHeight)}return s.mipmaps=o,s.type=Tl[t],s.format=kl[t],s.colorSpace=lm(e),s.needsUpdate=!0,Promise.resolve(s)}function lm(e){let t=e.dataFormatDescriptor[0];return t.colorPrimaries===Nv?t.transferFunction===Vh?mo:Vf:t.colorPrimaries===Pv?t.transferFunction===Vh?Kf:Yf:t.colorPrimaries===Hv?fr:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),fr)}var Sr=e=>+(e/1048576).toFixed(1),Qc="isola-visit";function fm(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function Kv(e){let t=new Set,n=0,o={};return e.traverse(s=>{if(!s.isMesh||!s.geometry)return;let c=s.geometry,a=0;for(let d of Object.values(c.attributes)){let h=d.isInterleavedBufferAttribute?d.data:d;t.has(h)||(t.add(h),a+=(d.isInterleavedBufferAttribute?h.stride*h.count:d.count*d.itemSize)*fm(d))}c.index&&!t.has(c.index)&&(t.add(c.index),a+=c.index.count*fm(c.index)),n+=a;let A=s.name.replace(/_c\d+(_c\d+)?$/,"")||s.material&&s.material.name||"?";o[A]=(o[A]||0)+a}),{bytes:n,by:o}}function Yv(e,t=[]){let n=new Set,o=0,s=[],c=a=>{if(!a||!a.isTexture||a.isRenderTargetTexture||n.has(a)||!a.image)return;n.add(a);let A=a.image,d=A.width||0,h=A.height||0;if(!d||!h)return;let f=d*h*(a.isCompressedTexture?1:4)*(a.generateMipmaps||a.isCompressedTexture&&a.mipmaps&&a.mipmaps.length>1?4/3:1);o+=f,s.push({name:a.name||(A.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:d,h,mb:Sr(f)})};e.traverse(a=>{let A=a.material?[].concat(a.material):[];for(let d of A){for(let h of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])c(d[h]);if(d.uniforms)for(let h of Object.values(d.uniforms))c(h&&h.value)}});for(let a of t)c(a);return s.sort((a,A)=>A.mb-a.mb),{bytes:o,list:s}}function Am(e){let{renderer:t,scene:n}=e,o=[],s=!1,c=null;try{let f=localStorage.getItem(Qc);(f==="loading"||f==="ready")&&(c="died while "+f),localStorage.setItem(Qc,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(Qc,"left")}catch{}});let a=null,A=-1e9,d=(f=!0)=>{let i=performance.now();(f||!a||i-A>1e4)&&(a={geo:Kv(n),tex:Yv(n,e.extraTextures||[])},A=i);let{geo:l,tex:m}=a,u=(e.targets?e.targets():[]).map(r=>({...r,mb:Sr(r.w*r.h*r.bpp)})),x=+u.reduce((r,v)=>r+v.mb,0).toFixed(1),p=o.slice().sort((r,v)=>r-v),w=p.length?{median:+p[p.length>>1].toFixed(1),p90:+p[Math.floor(p.length*.9)].toFixed(1),n:p.length}:null,B=performance.memory?Sr(performance.memory.usedJSHeapSize):null,g=e.load?e.load():{},E=r=>g[r]===void 0?null:Math.round(g[r]-g.t0),b=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[b.width,b.height],css:[innerWidth,innerHeight],geometryMB:Sr(l.bytes),geometryBy:Object.fromEntries(Object.entries(l.by).sort((r,v)=>v[1]-r[1]).slice(0,12).map(([r,v])=>[r,Sr(v)])),texturesMB:Sr(m.bytes),textures:m.list.slice(0,12),targetsMB:x,targets:u,totalMB:+(Sr(l.bytes)+Sr(m.bytes)+x+(B||0)).toFixed(0),heapMB:B,frame:w,programs:(t.info.programs||[]).length,load:{fetched:E("fetched"),parsed:E("parsed"),meadow:E("meadow"),visited:E("visited"),ready:E("ready"),meadowFetched:E("meadowFetched"),meadowReady:E("meadowReady")},ready:s,lastVisit:c}};window.STATS=()=>d(!0);let h=null;if(e.overlay){h=document.createElement("pre"),h.id="stats",h.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(h);let f=()=>{let i=d(!1),l=i.tier||{};h.textContent=[`${i.build}  ${l.memory?"phone tier":"desktop tier"}${l.touch?" touch":""}  dpr ${i.dpr}  ${i.canvas[0]}x${i.canvas[1]}`,`gpu  geo ${i.geometryMB} + tex ${i.texturesMB} + targets ${i.targetsMB}${i.heapMB!=null?" + heap "+i.heapMB:""} = ${i.totalMB} MB`,`frame ${i.frame?i.frame.median+" ms (p90 "+i.frame.p90+")":"-"}  programs ${i.programs}${l.applied&&l.applied.length?"  ladder "+JSON.stringify(l.applied):""}`,`load  fetch ${i.load.fetched}  parse ${i.load.parsed}  build ${i.load.visited}  ready ${i.load.ready} ms  meadow ${i.load.meadowReady} ms`,i.lastVisit?`last visit: ${i.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(f,1e3),setTimeout(f,100)}return{frame(f){f>0&&f<500&&(o.push(f),o.length>240&&o.shift())},ready(){s=!0;try{localStorage.setItem(Qc,"ready")}catch{}},snapshot:d}}function um({camera:e,grid:t,eye:n=1.8,pad:o=1.3}){let s={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o};function c(m){let x=m.geometry.attributes.position;m.updateWorldMatrix(!0,!1);let p=new Y,w=new pt().setFromObject(m),B={N:112,x0:w.min.x,z0:w.min.z,cw:(w.max.x-w.min.x)/112,ch:(w.max.z-w.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let g=0;g<x.count;g++){p.fromBufferAttribute(x,g).applyMatrix4(m.matrixWorld);let E=Math.min(111,Math.max(0,Math.floor((p.x-B.x0)/B.cw))),r=Math.min(111,Math.max(0,Math.floor((p.z-B.z0)/B.ch)))*112+E;p.y>B.h[r]&&(B.h[r]=p.y)}for(let g=0;g<6;g++){let E=B.h.slice();for(let b=0;b<112;b++)for(let r=0;r<112;r++){let v=b*112+r;if(E[v]>-1e8)continue;let y=-1e9;for(let[I,C]of[[1,0],[-1,0],[0,1],[0,-1]]){let Q=r+I,R=b+C;if(Q<0||R<0||Q>=112||R>=112)continue;let T=E[R*112+Q];T>y&&(y=T)}y>-1e8&&(B.h[v]=y)}}for(let g=0;g<12544;g++)B.h[g]<-1e8&&(B.h[g]=0);s.grid=B}function a(m,u){let x=s.grid;if(!x)return 0;let p=(m-x.x0)/x.cw-.5,w=(u-x.z0)/x.ch-.5;if(p<-1||w<-1||p>x.N||w>x.N)return 0;let B=Math.min(x.N-2,Math.max(0,Math.floor(p))),g=Math.min(x.N-2,Math.max(0,Math.floor(w))),E=Math.min(1,Math.max(0,p-B)),b=Math.min(1,Math.max(0,w-g)),r=x.h,v=x.N,y=r[g*v+B]*(1-E)+r[g*v+B+1]*E,I=r[(g+1)*v+B]*(1-E)+r[(g+1)*v+B+1]*E;return y*(1-b)+I*b}let A=new Y,d=new Y;function h(m,u,x){m.updateWorldMatrix(!0,!1),m.geometry.computeBoundingBox();let p=new Y;m.matrixWorld.decompose(new Y,new $t,p);let w=m.geometry.boundingBox.clone();w.min.x-=u/p.x,w.max.x+=u/p.x,w.min.y-=u/p.y,w.max.y+=u/p.y,w.min.z-=u/p.z,w.max.z+=u/p.z,s.boxes.push({mat:m.matrixWorld.clone(),inv:m.matrixWorld.clone().invert(),bb:w,tag:x})}function f(m,u){m.updateWorldMatrix(!0,!1);let x=m.geometry.attributes.position,p=new Y,w=[],B=0,g=0,E=-1e9;for(let T=0;T<x.count;T+=Math.max(1,Math.floor(x.count/2e3)))p.fromBufferAttribute(x,T).applyMatrix4(m.matrixWorld),w.push([p.x,p.z]),B+=p.x,g+=p.z,E=Math.max(E,p.y);B/=w.length,g/=w.length;let b=0,r=0,v=0;for(let[T,M]of w)b+=(T-B)**2,r+=(T-B)*(M-g),v+=(M-g)**2;let y=.5*Math.atan2(2*r,b-v),I=Math.cos(y),C=Math.sin(y),Q=1e9,R=-1e9;for(let[T,M]of w){let S=(T-B)*I+(M-g)*C;Q=Math.min(Q,S),R=Math.max(R,S)}s.lines.push({ax:B+I*Q,az:g+C*Q,bx:B+I*R,bz:g+C*R,r:u,top:E+u})}function i(m,u){let x=m.dot(u);x<0&&m.addScaledVector(u,-x)}function l(m){let u=e.position;for(let w of s.boxes){if(A.copy(u).applyMatrix4(w.inv),!w.bb.containsPoint(A))continue;let B=[A.x-w.bb.min.x,w.bb.max.x-A.x,1/0,w.bb.max.y-A.y,A.z-w.bb.min.z,w.bb.max.z-A.z],g=0;for(let E=1;E<6;E++)B[E]<B[g]&&(g=E);g===0?A.x=w.bb.min.x:g===1?A.x=w.bb.max.x:g===3?A.y=w.bb.max.y:g===4?A.z=w.bb.min.z:A.z=w.bb.max.z,u.copy(A.applyMatrix4(w.mat)),m&&(d.set(g===0?-1:g===1?1:0,g===3?1:0,g===4?-1:g===5?1:0).transformDirection(w.mat),i(m,d))}for(let w of s.lines){if(u.y>w.top)continue;let B=w.bx-w.ax,g=w.bz-w.az,E=B*B+g*g||1,b=Math.min(1,Math.max(0,((u.x-w.ax)*B+(u.z-w.az)*g)/E)),r=u.x-(w.ax+b*B),v=u.z-(w.az+b*g),y=Math.hypot(r,v);if(y<w.r){let I=w.r/Math.max(y,1e-4);u.x=w.ax+b*B+r*I,u.z=w.az+b*g+v*I,m&&y>1e-4&&i(m,d.set(r/y,0,v/y))}}let x=s.trunk;if(x&&u.y<x.top){let w=u.x-x.x,B=u.z-x.z,g=Math.hypot(w,B);if(g<x.r){let E=x.r/Math.max(g,1e-4);u.x=x.x+w*E,u.z=x.z+B*E,m&&g>1e-4&&i(m,d.set(w/g,0,B/g))}}let p=Math.max(1.2,a(u.x,u.z)+s.eye);u.y<p&&(u.y=p,m&&m.y<0&&(m.y=0))}return{COLLIDE:s,groundY:a,registerBox:h,registerLine:f,buildGroundGrid:c,collideCamera:l}}function dm({camera:e,controls:t,canvas:n,hud:o,stickEl:s,turnEl:c,collideCamera:a,fov0:A,touchFirst:d,onHeroKey:h,groundY:f=null,locked:i=()=>!1}){let l=o,m=0,u={on:!0,vel:new Y,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:A};function x(){let L=new Y;e.getWorldDirection(L),u.pitch=Math.asin(Qt.clamp(L.y,-1,1)),u.yaw=Math.atan2(-L.x,-L.z),u.roll=0,u.vel.set(0,0,0),u.lookX=u.lookY=0}let p={f:0,r:0},w=!1;function B(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),w=!0,l.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let g=L=>{L.pointerId===u.dragId&&(u.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",L=>{if(!(i()||!u.on||L.button>1)&&(L.pointerType==="touch"&&B(),!u.drag)){u.drag=!0,u.dragId=L.pointerId,u.lastX=L.clientX,u.lastY=L.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(L.pointerId)}catch{}}}),addEventListener("pointermove",L=>{if(i()||!u.on||!u.drag||L.pointerId!==u.dragId)return;let F=L.pointerType==="touch"?.003:.0016,D=z=>Math.max(-150,Math.min(150,z));u.lookX-=D(L.clientX-u.lastX)*F,u.lookY-=D(L.clientY-u.lastY)*F,u.lastX=L.clientX,u.lastY=L.clientY}),addEventListener("pointerup",g),addEventListener("pointercancel",g),n.addEventListener("lostpointercapture",g),n.addEventListener("contextmenu",L=>{L.preventDefault(),u.drag&&g({pointerId:u.dragId})});let E=s.querySelector(".knob"),b={id:-1,cx:0,cy:0,R:40};function r(L){let F=L.clientX-b.cx,D=L.clientY-b.cy,z=Math.hypot(F,D),N=Math.min(z/b.R,1),P=z>0?F/z:0,H=z>0?D/z:0,G=N<.12?0:(N-.12)/.88;p.r=P*G,p.f=-H*G,E.style.transform=`translate(${(P*N*b.R).toFixed(1)}px, ${(H*N*b.R).toFixed(1)}px)`}function v(L){L&&L.pointerId!==b.id||(b.id=-1,p.f=p.r=0,s.classList.remove("live"),E.style.transform="")}s.addEventListener("pointerdown",L=>{if(i()||b.id>=0)return;B();let F=s.getBoundingClientRect();b.cx=F.left+F.width/2,b.cy=F.top+F.height/2,b.id=L.pointerId,s.classList.add("live");try{s.setPointerCapture(L.pointerId)}catch{}r(L),L.preventDefault()}),s.addEventListener("pointermove",L=>{L.pointerId===b.id&&r(L)}),s.addEventListener("pointerup",v),s.addEventListener("pointercancel",v),s.addEventListener("lostpointercapture",v),d&&B();function y(L){if(i())return;let D=L>0&&Math.abs(u.lookX)+Math.abs(u.lookY)<1e-7&&!_()?1:1-Math.exp(-L*14),z=u.lookX*D,N=u.lookY*D;u.lookX-=z,u.lookY-=N,u.yaw+=z,u.pitch=Qt.clamp(u.pitch+N,-1.25,1.25);let P=u.yaw,H=u.pitch,G=Math.cos(H),U=u.ground&&u.ground.update(e.position,L),W=!!(U&&U.walk),V=W?T.set(-Math.sin(P),0,-Math.cos(P)):T.set(-Math.sin(P)*G,Math.sin(H),-Math.cos(P)*G),j=M.set(Math.cos(P),0,-Math.sin(P)),O=S.set(0,0,0);Q.w&&O.add(V),Q.s&&O.sub(V),Q.d&&O.add(j),Q.a&&O.sub(j),(p.f||p.r)&&O.addScaledVector(V,p.f).addScaledVector(j,p.r);let X=O.lengthSq()>0,re=f?f(e.position.x,e.position.z):0,ee=re>.15?1-Math.min(1,Math.max(0,(e.position.y-re-6)/14)):0,ce=U?U.speed:18,te=ce+(Math.min(ce,9)-ce)*ee;if(X){let Z=O.length();O.multiplyScalar(te*Math.min(Z,1)/Z)}let $=X?4:6;if(X&&(m+=L,m>=.65&&l.classList.add("used")),u.vel.lerp(O,1-Math.exp(-L*$)),!X&&u.vel.lengthSq()<1e-4&&u.vel.set(0,0,0),e.position.addScaledVector(u.vel,L),W)u.ground.constrain(e.position,u.vel,L);else{e.position.y<1.2&&(e.position.y=1.2,u.vel.y<0&&(u.vel.y=0));let Z=e.position.x-14.5,pe=e.position.z,ue=Math.hypot(Z,pe);ue>300&&(e.position.x=14.5+Z*300/ue,e.position.z=pe*300/ue)}u.roll=0,e.rotation.set(H,P,0,"YXZ"),W||a(u.vel),t.target.copy(e.position).addScaledVector(V,60)}let I=new Set(["w","a","s","d"]);function C(L){return L instanceof Element&&!!L.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",L=>{if(i()||L.repeat||L.isComposing||L.metaKey||L.ctrlKey||L.altKey||C(L.target))return;let F=L.key.toLowerCase();if(F==="h"){u.ground?.guiding||h();return}I.has(F)&&(Q[F]=!0,l.querySelector(`[data-key="${F}"]`).classList.add("held"),L.preventDefault())}),addEventListener("keyup",L=>{let F=L.key.toLowerCase();I.has(F)&&(Q[F]=!1,l.querySelector(`[data-key="${F}"]`).classList.remove("held"))});let Q={w:!1,a:!1,s:!1,d:!1};function R(){for(let L in Q)Q[L]=!1;l.querySelectorAll(".held").forEach(L=>L.classList.remove("held")),u.drag=!1,document.body.classList.remove("dragging"),u.lookX=u.lookY=0,u.vel.set(0,0,0),v()}addEventListener("blur",R),addEventListener("focusin",L=>{C(L.target)&&R()}),addEventListener("visibilitychange",()=>{document.hidden&&R()});let T=new Y,M=new Y,S=new Y;function k(L){if(i()||!(Q.w||Q.a||Q.s||Q.d)||(e.getWorldDirection(T),T.y=0,T.lengthSq()<1e-6))return;T.normalize(),M.set(-T.z,0,T.x);let F=Math.max(t.getDistance(),8)*.2*L;S.set(0,0,0),Q.w&&S.addScaledVector(T,F),Q.s&&S.addScaledVector(T,-F),Q.d&&S.addScaledVector(M,F),Q.a&&S.addScaledVector(M,-F),e.position.add(S),t.target.add(S);let D=t.target.x-14.5,z=t.target.z,N=Math.hypot(D,z);if(N>260){let P=260/N,H=new Y(D*(P-1),0,z*(P-1));t.target.add(H),e.position.add(H)}}function _(){return Q.w||Q.a||Q.s||Q.d||!!(p.f||p.r)||u.drag||u.vel.lengthSq()>1e-4||Math.abs(u.lookX)+Math.abs(u.lookY)>1e-4}return{FLY:u,MOVE:p,KEYS:Q,syncFromCamera:x,fly:y,walk:k,releaseMovement:R,enableTouch:B,active:_,get touchActive(){return w}}}function hm({renderer:e,q:t,touchFirst:n,dev:o,knobs:s,mirrorTarget:c,onDprChange:a,light:A=!1,hooks:d={}}){let h=n||t.get("tier")==="phone"||A;h&&(s.shadow=2048),o&&t.get("shadow")&&(s.shadow=+t.get("shadow"));let f=S=>Math.min(S,A?1:h?1.5:2),i=f(devicePixelRatio),l=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||i,i)):i,m=l(),u=h?2e6:42e5,x=S=>{let k=innerWidth*innerHeight*S*S;return k>u?S*Math.sqrt(u/k):S},p={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:h?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},w=1/0;function B(){e.setDrawingBufferSize(innerWidth,innerHeight,x(m)),a()}function g(S){m=S,B()}let E,b=!1;function r(){clearTimeout(E),b=!1,E=setTimeout(()=>{b=innerWidth>0&&innerHeight>0},100)}function v(){return b?(b=!1,B(),!0):!1}function y(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{i=f(devicePixelRatio),m=Math.min(l(),w),r(),y()},{once:!0})}y();function I(S){let k=[];if(S.dpr!==void 0){if(S.dpr>=m)return null;let _=w;w=S.dpr,g(Math.min(m,w)),k.push(()=>{w=_,g(Math.min(l(),w))})}if(S.mirror){let _=c();if(!_)return null;let L=_.width;_.setSize(S.mirror,S.mirror),k.push(()=>_.setSize(L,L))}if(S.shadow){let _=s.shadow;s.shadow=Math.min(s.shadow||4096,S.shadow),k.push(()=>{s.shadow=_})}if(S.mirrorHalf){let _=s.mirrorHalf;s.mirrorHalf=!0,k.push(()=>{s.mirrorHalf=_})}if(S.shadowHold){let _=s.shadowHold;s.shadowHold=!0,k.push(()=>{s.shadowHold=_})}if(S.kuwHalf&&d.kuwHalf){let _=d.kuwHalf(!0);k.push(()=>d.kuwHalf(_))}if(S.samples!==void 0&&d.samples){let _=d.samples(S.samples);k.push(()=>d.samples(_))}if(S.bladeNear!==void 0&&d.bladeNear){let _=d.bladeNear(S.bladeNear);k.push(()=>d.bladeNear(_))}return p.applied.push(S),console.info("tier: "+JSON.stringify(S)+" (late frames)"),()=>{for(let _ of k)_();p.applied.splice(p.applied.lastIndexOf(S),1),console.info("tier: back from "+JSON.stringify(S))}}let C=2e3,Q=1e4;function R(S){return S.sort((k,_)=>k-_),S[Math.floor(S.length*.1)]}if(p.on&&typeof requestAnimationFrame=="function"){let S=[],k=0,_=performance.now(),L=F=>{let D=F-_;_=F,D>0&&D<200&&(S.push(D),k+=D),k>=C&&S.length>=30&&(p.period=Math.min(p.period,R(S)),S.length=0,k=0),!p.readyAt&&performance.now()-p.t0<6e4&&requestAnimationFrame(L)};requestAnimationFrame(F=>{_=F,requestAnimationFrame(L)})}function T(S,k,_=20){if(S>=200||(p.dts.push(S),p.span+=S,p.span<C||p.dts.length<30))return;let L=p.dts;p.dts=[],p.span=0,p.period=Math.min(p.period,R(L));let F=Math.max(1.5*p.period,_),D=0;for(let N of L)N>F&&D++;if(p.late=D/L.length,p.late>.2){if(p.calm=0,k-p.lastDown<4e3&&p.lastStepUp<p.lastDown)return;for(;p.step<p.ladder.length;){let N=p.step++,P=I(p.ladder[N]);if(P){p.undo.push({i:N,undo:P}),p.lastDown=k;break}}return}p.calm=p.late<.02?p.calm+C:0;let z=p.undo[p.undo.length-1];p.calm<Q||!z||(p.ups[z.i]||0)>=2||(p.undo.pop(),z.undo(),p.step=z.i,p.ups[z.i]=(p.ups[z.i]||0)+1,p.calm=0,p.lastStepUp=k)}return{memory:h,light:A,TIER:p,get dpr(){return m},fitDpr:x,applyDpr:g,tierApply:I,tierStep:T,wholeLadder:()=>{for(let S of p.ladder)I(S);p.step=p.ladder.length},requestResize:r,resizeForFrame:v,get resizePending(){return b}}}function mm(e){let n=new Uint8Array(131072),o=30263;function s(i,l){let m=new Float32Array(i*l);for(let u=0;u<m.length;u++)o=Math.imul(o,1664525)+1013904223>>>0,m[u]=o/4294967296-.5;return(u,x)=>{let p=u*i/256,w=x*l/256,B=Math.floor(p),g=Math.floor(w),E=p-B,b=w-g,r=v=>m[v*i+B]*(1-E)+m[v*i+(B+1)%i]*E;return r(g)*(1-b)+r((g+1)%l)*b}}let c=s(256,256),a=s(108,132),A=s(36,95),d=s(21,18),h=i=>Math.min(255,Math.max(0,Math.round(127.5+255*i)));for(let i=0;i<256;i++)for(let l=0;l<256;l++){let m=2*(i*256+l),u=A(l,i);n[m]=h(.54*c(l,i)+.67*a(l,i)+.38*u),n[m+1]=h(1.08*d(l,i)+.46*u)}let f=new e.DataTexture(n,256,256,e.RGFormat);return f.wrapS=f.wrapT=e.RepeatWrapping,f.minFilter=f.magFilter=e.LinearFilter,f.needsUpdate=!0,f}function pm({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new ur(2,2,{minFilter:Ut,magFilter:Ut,colorSpace:mo,samples:t});o.depthTexture=new vi(2,2),o.depthTexture.type=Lf;let s=new Sa,c=new eA(-1,1,1,-1,0,1),a=new Ft({uniforms:{tPaper:{value:mm(Je)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uFast:{value:0},uRes:{value:new Le(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});s.add(new Ie(new To(2,2),a));let A=n,d,h;function f(){let r=A?Ut:Fn,v={type:$o,minFilter:r,magFilter:r,depthBuffer:!1,generateMipmaps:!1};d?.dispose(),h?.dispose(),d=new ur(2,2,{...v,minFilter:Fn,magFilter:Fn}),h=new ur(2,2,v)}f();let i=new Ft({glslVersion:l0,uniforms:{tA:{value:null},uStep:{value:new Le}},vertexShader:`varying vec2 vUv;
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
      }`}),l=new Ft({glslVersion:l0,uniforms:{tA:{value:null},uStep:{value:new Le}},vertexShader:i.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),m=new Sa,u=new Sa;m.add(new Ie(new To(2,2),i)),u.add(new Ie(new To(2,2),l));let x=(()=>{let r=e.getContext();return!!(r.getExtension("EXT_color_buffer_float")||r.getExtension("EXT_color_buffer_half_float"))})();x||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function p(){let r=e.getPixelRatio(),v=Math.floor(innerWidth*r),y=Math.floor(innerHeight*r);o.setSize(v,y);let I=A?.5:1;d.setSize(Math.ceil(v*I),Math.ceil(y*I)),h.setSize(d.width,d.height),a.uniforms.tDepth.value=o.depthTexture,a.uniforms.uRes.value.set(v,y)}p();function w(r,v,y){a.uniforms.uNear.value=v.near,a.uniforms.uFar.value=v.far,e.setRenderTarget(o),e.render(r,v);let I=x&&!y.kuwLoop&&a.uniforms.uRadius.value===4&&a.uniforms.uMix.value>.001;if(I){let C=i.uniforms;C.tA.value=o.texture,C.uStep.value.set(1/o.width,0),e.setRenderTarget(d),e.render(m,c),l.uniforms.tA.value=d.texture,l.uniforms.uStep.value.set(0,1/d.height),e.setRenderTarget(h),e.render(u,c),a.uniforms.tBox.value=h.texture}a.uniforms.uFast.value=I?1:0,e.setRenderTarget(null),e.render(s,c)}async function B(r,v){let y=e.getRenderTarget();try{e.setRenderTarget(o);let I=e.compileAsync(r,v),C=x&&Promise.all([m,u].map(R=>e.compileAsync(R,c)));e.setRenderTarget(null);let Q=e.compileAsync(s,c);await Promise.all([I,C,Q])}finally{e.setRenderTarget(y)}}function g(r){o.samples!==r&&(o.samples=r,o.dispose())}function E(r){A!==!!r&&(A=!!r,f(),p())}return{material:a,resize:p,render:w,prepare:B,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:d.width,h:d.height,bpp:16}],setSamples:g,setKuwaharaHalf:E,get kuwaharaHalf(){return A},get samples(){return o.samples},get target(){return o}}}function Rc(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function gm(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),s=Math.max(n.y-t.z,0,t.z-n.y-n.w),c=Math.hypot(o,s);return c<=8?1:1-Rc(8,32,c)*(1-Rc(.06,.16,(t.y-.02)/c))}function vm(e,t,n,o){let s=e?.tex?.image,c=e?.uniforms?.uGroundBox?.value;if(!s?.data||!c||t.y>10||t.y<.5)return n;let{width:a,height:A,data:d}=s,h=(t.x-c.x)*a/c.z-1,f=(t.z-c.y)*A/c.w-1;if(!(h>=-.5&&f>=-.5&&h<a-1&&f<A-1))return n;let i=Math.max(0,h),l=Math.max(0,f),m=Math.floor(i),u=Math.floor(l),x=i-m,p=l-u,w=4*(m+u*a)+3,B=w+4*a,g=d[w]+(d[w+4]-d[w])*x,E=d[B]+(d[B+4]-d[B])*x,b=8-(g+(E-g)*p)*(16/255),r=Rc(2.9,6.3,b)*(1-Rc(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*r}var $s=class e extends Ie{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new pi;let o=this,s=n.color!==void 0?new ft(n.color):new ft(8355711),c=n.textureWidth||512,a=n.textureHeight||512,A=n.clipBias||0,d=n.shader||e.ReflectorShader,h=n.multisample!==void 0?n.multisample:4,f=new gi,i=new Y,l=new Y,m=new Y,u=new nt,x=new Y(0,0,-1),p=new vt,w=new Y,B=new Y,g=new vt,E=new nt,b=new nt,r=this.camera,v=new ur(c,a,{samples:h,type:$o}),y=new nt;this.projectionInverse=y,n.soft&&(v.texture.generateMipmaps=!0,v.texture.minFilter=di,v.depthTexture=new vi(c,a));let I=new Ft({name:d.name!==void 0?d.name:"unspecified",uniforms:Zf.clone(d.uniforms),fragmentShader:d.fragmentShader,vertexShader:d.vertexShader});I.uniforms.tDiffuse.value=v.texture,I.uniforms.color.value=s,I.uniforms.textureMatrix.value=E,this.material=I,this.onBeforeRender=function(C,Q,R){if(o.holdAll&&!o.holdDirection||(l.setFromMatrixPosition(o.matrixWorld),m.setFromMatrixPosition(R.matrixWorld),u.extractRotation(o.matrixWorld),i.set(0,0,1),i.applyMatrix4(u),w.subVectors(l,m),w.dot(i)>0))return;if(w.reflect(i).negate(),w.add(l),u.extractRotation(R.matrixWorld),x.set(0,0,-1),x.applyMatrix4(u),x.add(m),B.subVectors(l,x),B.reflect(i).negate(),B.add(l),r.position.copy(w),o.holdAll){r.updateMatrixWorld(),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(b),E.multiply(r.matrixWorldInverse),E.multiply(o.matrixWorld);return}if(r.up.set(0,1,0),r.up.applyMatrix4(u),r.up.reflect(i),r.lookAt(B),r.far=R.far,r.updateMatrixWorld(),r.projectionMatrix.copy(R.projectionMatrix),r.projectionMatrix.elements[8]*=-1,o.margin>1){let L=r.projectionMatrix.elements,F=o.margin;L[0]/=F,L[5]/=F,L[8]/=F,L[9]/=F}{let L=r.projectionMatrix.elements,F=L[14]/(L[10]-1),D=6e4;L[10]=-(D+F)/(D-F),L[14]=-2*D*F/(D-F)}b.copy(r.projectionMatrix),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(r.projectionMatrix),E.multiply(r.matrixWorldInverse),E.multiply(o.matrixWorld),f.setFromNormalAndCoplanarPoint(i,l),f.applyMatrix4(r.matrixWorldInverse),p.set(f.normal.x,f.normal.y,f.normal.z,f.constant);let T=r.projectionMatrix;if(g.x=(Math.sign(p.x)+T.elements[8])/T.elements[0],g.y=(Math.sign(p.y)+T.elements[9])/T.elements[5],g.z=-1,g.w=(1+T.elements[10])/T.elements[14],p.multiplyScalar(2/p.dot(g)),T.elements[2]=p.x,T.elements[6]=p.y,T.elements[10]=p.z+1-A,T.elements[14]=p.w,o.holdTexture)return;y.copy(T).invert(),o.visible=!1;let M=C.getRenderTarget(),S=C.xr.enabled,k=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(v),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(Q,r),C.xr.enabled=S,C.shadowMap.autoUpdate=k,C.setRenderTarget(M);let _=R.viewport;_!==void 0&&C.state.viewport(_),o.visible=!0},this.getRenderTarget=function(){return v},this.dispose=function(){v.dispose(),o.material.dispose()}}};$s.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function xm(e){let t=null,n=!1,o=!1,s=!1,c=0,a=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(A){return A||(o=s=!1,c=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(s=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),s},begin(A){t||A<c||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(a,t),c=A+(s?75:240)))},end(){n&&(e.endQuery(a),n=!1)}}}function ym(e,t,n,o,s=!1){return e&&n>=0&&n<(t?330:s?125:o?63:32)}function wm({renderer:e,camera:t,scene:n,memoryTier:o,time:s,shadow:c,boatWaterline:a,sun:A,dev:d=[],ground:h=null,mirror:{MIRROR:f,MIRROR_KEEP:i,LOD:l,knobs:m,applyBladeLod:u,skip:x=[],leaf:p=null,holdFrame:w=null,lods:B=null}}){let g=new $s(new yi(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});g.margin=o?1.12:1;{let k=e.getContext();!k.getExtension("EXT_color_buffer_float")&&!k.getExtension("EXT_color_buffer_half_float")&&(g.getRenderTarget().texture.type=fo)}g.rotation.x=-Math.PI/2,g.position.set(14.5,.02,0);let E=g.material;E.uniforms.uTime=s,Object.assign(E.uniforms,{uShMatrix:c.matrix,uShMap:c.map,uShSize:c.size,uShOn:c.on,uShLite:c.lite}),E.uniforms.uBoatPointCount={value:0},E.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new Y)},E.uniforms.uBoatCenter={value:new Le},a.then(k=>{jv(k).forEach((_,L)=>E.uniforms.uBoatPlanes.value[L].set(..._)),E.uniforms.uBoatCenter.value.set(...k.center),E.uniforms.uBoatPointCount.value=k.polygon.length}).catch(k=>console.error(k));let b=g.getRenderTarget(),r=xm(e.getContext()),v=-1/0;Object.assign(E.uniforms,{tMirrorDepth:{value:b.depthTexture},uMirrorProjInv:{value:g.projectionInverse},uMirrorRad:{value:new Le(1,1)},uMirrorSize:{value:new Le(b.width,b.height)},uSoft:{value:new Le(.008,1)}}),E.uniforms.uSun=A;let y=Array.from({length:6},()=>new vt(0,0,0,0));E.uniforms.uRip={value:y},E.uniforms.uGlitter={value:new vt(.1,.35,.1,.6)},Object.assign(E.uniforms,{uBoatAxis:wt.axis,uBoatHeave:wt.heave,uBoatRoll:wt.roll,uBoatPitch:wt.pitch}),E.uniforms.uCamF={value:new Le(0,-1)},E.uniforms.uVfov={value:Qt.degToRad(t.fov)},E.uniforms.uCamPitch={value:0},h&&Object.assign(E.uniforms,h.uniforms,{uBedTile:yn.bed}),o&&(E.defines=Object.assign(E.defines||{},{CHEAP_WATER:""}));for(let k of d)E.defines=Object.assign(E.defines||{},{["WDEV_"+k.toUpperCase()]:""});g.updateMatrixWorld(!0),E.uniforms.uSeaWorldInverse={value:g.matrixWorld.clone().invert()},E.polygonOffset=!1,h&&(E.blending=Tf,E.blendSrcAlpha=Df,E.blendDstAlpha=zf),E.vertexShader=`
    uniform mat4 uShMatrix; varying vec4 vShCoord;
    varying vec4 vWaterShadow;
    ${h?"uniform vec4 uGroundBox; uniform vec2 uShSize;":""}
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
      ${h?`



      vec2 halfGrid=.5*uGroundBox.zw, mid=uGroundBox.xy+halfGrid;
      vec2 centre=(uShMatrix*vec4(mid.x,15.,mid.y,1.)).xy;
      vec2 radius=abs(uShMatrix[0].xy)*halfGrid.x+abs(uShMatrix[2].xy)*halfGrid.y+abs(uShMatrix[1].xy)*17.;
      radius+=vec2(1.52/${(2*Fo.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,E.fragmentShader=`
    ${Ho}
    ${h?`#define WATER_GROUND
`+Zr+vA:""}
    ${d1}
    ${R0}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${Ls}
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
          const float BOX = ${(2*Fo.half).toFixed(1)};
          float rM = mix(0.06, 1.3, smoothstep(0.4, 9.0, shoreM));
          vec2 bend = (vec2(vnoise(vWorld.xz * 0.8 + uTime * 0.30), vnoise(vWorld.zx * 0.8 - uTime * 0.26 + 5.1)) - 0.5) * (0.24 / BOX);
          vec2 stray = shadeWander(vWorld.xz); bend += stray.x * uShMatrix[0].xy + stray.y * uShMatrix[2].xy;
          float a0 = 6.2831853 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          int n = uShLite > 0.5 ? 5 : 12; float sum = 0.0;
          for (int i = 0; i < 12; i++) {
            if (i >= n) break;
            float r = sqrt((float(i) + 0.5) / float(n)), a = a0 + float(i) * 2.39996323;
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
    }`;{let k=g.onBeforeRender,_=new ko,L=new nt,F=[];g.drawMirror=function(...z){if(m.noMirror)return;let N=m.mirrorHoldMode!=="texture";g.holdAll=C&&N,g.holdDirection=m.mirrorHoldMode==="direction",g.holdTexture=C&&!N;let P=()=>{k.apply(this,z);let U=g.camera.projectionMatrix.elements;E.uniforms.uMirrorRad.value.set(U[0]/2,U[5]/2),E.uniforms.uMirrorSize.value.set(b.width,b.height)};if(C){(!g.holdAll||g.holdDirection)&&P();return}Q.copy(t.matrixWorld),R.copy(t.projectionMatrix),v=performance.now(),B&&B.mirror(),f.value=1;let H=i.value;m.mirrorKeep===void 0&&(i.value=vm(h,t.position,H,o));let G=m.mirrorKeep===void 0?gm(h,t.position):0;u(t,i.value,l.value>=.5,m.lodRangeOff,!0,G),p&&p.mirror();for(let U of x)F.push(U.visible),U.visible=!1;try{P()}finally{f.value=0,i.value=H;for(let U=x.length-1;U>=0;U--)x[U].visible=F.pop();p&&p.main(),B&&B.main(),u(t,1,l.value>=.5,m.lodRangeOff)}};let D=n.onAfterShadows;n.onAfterShadows=function(z,N,P){D&&D.apply(this,arguments),!(P!==t||!g.visible)&&(L.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),_.setFromProjectionMatrix(L),(!g.frustumCulled||_.intersectsObject(g))&&g.drawMirror(z,N,P))},g.onBeforeRender=function(z,N,P){P===t&&r.begin(performance.now())},g.onAfterRender=function(z,N,P){P===t&&r.end()}}g.renderOrder=1,n.add(g);let I=new Y,C=!1,Q=new nt,R=new nt,T=()=>m.mirrorHold!==void 0&&m.mirrorHold!==null?!!m.mirrorHold:(m.mirrorHalf!==void 0?m.mirrorHalf:o)&&!m.mirrorEveryFrame&&!!(w?w():(M++&1)===1),M=0;function S(k,_,L=!1,F=null){let D=F?Math.hypot(k.position.x-F.x,k.position.z-F.z):1/0,z=L?0:Qt.smoothstep(D,3.2,6.4);_.value=g.position.y=.02+z*(R1(E.uniforms.uTime.value)-.02),g.updateMatrixWorld(),E.uniforms.uSeaWorldInverse.value.copy(g.matrixWorld).invert(),k.updateWorldMatrix(!0,!1);let N=Q.equals(k.matrixWorld)&&R.equals(k.projectionMatrix),P=r.update(N),H=performance.now()-v;m.mirrorHold!=null||m.mirrorEveryFrame||m.mirrorHalf===!1?C=T()&&(m.mirrorHold!=null||N):C=ym(N,P,H,o,T()),!(C&&m.mirrorHoldMode!=="texture")&&(k.getWorldDirection(I),g.material.uniforms.uCamPitch.value=Math.min(Math.max(-I.y,0),1),g.material.uniforms.uVfov.value=Qt.degToRad(k.fov),I.y=0,I.lengthSq()>1e-6&&(I.normalize(),g.material.uniforms.uCamF.value.set(I.x,I.z)))}return{mesh:g,updateCamera:S,ripples:y}}function jv({polygon:e,center:t}){return e.map(([n,o],s)=>{let[c,a]=e[(s+1)%e.length],A=Math.hypot(c-n,a-o);if(!A)return[0,0,1];let d=(a-o)/A,h=(n-c)/A;return[d,h,d*(n-t[0])+h*(o-t[1])]})}var Em=new Set(["_BROOT","_BMETA","_SROOT","_SMETA","_LEAF_PIVOT","_LEAF_AXIS","_LEAF_SEED"]),zl={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Jo=(e,t)=>!!(e.attributes[t]||e.attributes[t+"q"]||e.userData.treeRows&&t in zl);function _l(e,t){let n=e.attributes[t];if(n)return n;let o=e.userData.treeRows;if(o&&t in zl){let A=zl[t],d=o.rows,h=o.ids,f=(i,l)=>d[h.getX(i)*20+A+l];return{count:h.count,getX:i=>f(i,0),getY:i=>f(i,1),getZ:i=>f(i,2)}}let s=e.attributes[t+"q"],c=e.userData.quantGpu&&e.userData.quantGpu[t];if(!s||!c)return null;let a=(A,d)=>c.c[d]+c.h[d]*s.getComponent(A,d);return{count:s.count,getX:A=>a(A,0),getY:A=>a(A,1),getZ:A=>a(A,2)}}var kc=new Map;async function bm(e,t,n){let o=e.userData.treeTable,s=e.attributes._tree_id;if(!o||!s)return;let c=kc.get(o);if(!c){let a=t.getObjectByName(o),A=a&&(a.geometry||a.children[0]?.geometry);if(!A){console.warn("tree table missing: "+o);return}let d=p=>{let w=p==="_BROOT"?"position":p.toLowerCase(),B=A.attributes[w]||A.attributes[w+"q"],g=A.userData.quant&&A.userData.quant[p==="_BROOT"?"POSITION":p]||A.userData.quantGpu&&A.userData.quantGpu[w],E=B.isInterleavedBufferAttribute?B.data.array:B.array,b=E instanceof Int16Array;return{count:B.count,n:B.itemSize,get:(r,v)=>b?g.c[v]+g.h[v]*B.getComponent(r,v):B.getComponent(r,v)}},h=["_BROOT","_BMETA","_SROOT","_SMETA","_LEAF_PIVOT","_LEAF_AXIS","_LEAF_SEED"].map(d),f=h[0].count,i=new Float32Array(f*20);for(let p=0;p<f;p++){n&&!(p%2048)&&await n();let w=p*20;for(let B of h)for(let g=0;g<B.n;g++)i[w++]=B.get(p,g)}let l=1024,m=Math.ceil(f*5/l),u=new Float32Array(l*m*4);u.set(i.subarray(0,Math.min(i.length,l*m*4)));let x=new qo(u,l,m,Ro,Lr);x.magFilter=x.minFilter=Fn,x.needsUpdate=!0,c={rows:i,tex:x,n:f,uniforms:{uTreeTab:{value:x},uTreeTabW:{value:l}}},kc.set(o,c),a.visible=!1,a.removeFromParent(),console.info(`tree table ${o}: ${f} records, ${l}x${m} float texels`)}e.userData.treeRows={rows:c.rows,ids:s}}function Bm(e,t){let n=e.userData.treeRows&&kc.get(e.userData.treeTable);if(!n||t.length!==n.n)return!1;let o=n.tex.image.data;for(let s=0;s<n.n;s++)n.rows[s*20+19]=t[s],s*20+19<o.length&&(o[s*20+19]=t[s]);return n.tex.needsUpdate=!0,!0}var sa=e=>e.userData.treeRows?e.userData.treeRows.rows:null;function Ll(e){if(e.userData.treeRows)return{__define:"TREE_TAB",...kc.get(e.userData.treeTable).uniforms};let t=e.userData.quantGpu;if(!t)return null;let n={},o={_broot:"Broot",_bmeta:"Bmeta",_sroot:"Sroot",_smeta:"Smeta",_leaf_pivot:"LeafPivot",_leaf_axis:"LeafAxis",_leaf_seed:"LeafSeed"};for(let[s,c]of Object.entries(o)){let a=t[s];a&&(n["u"+c+"C"]={value:a.c.length===1?a.c[0]:new Y(...a.c)},n["u"+c+"H"]={value:a.h.length===1?a.h[0]:new Y(...a.h)})}return{__define:"TREE_Q",...n}}var Tc=.008333333333333333,Fl=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function Im(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function Sm(){return{remainder:0,trunk:Im(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>Im(.53+.3*Fl(t),.3+.12*Fl(t+9),.95+.35*Fl(t+3),2.2))}}function Cm(e,t,n,o){let s=Math.hypot(...t),c=e.drag*s/(1+s*s/36),a=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let A=0;A<2;A++)e.a[A]=c*t[A]-a*e.d[A]-2*e.damping*e.w*e.v[A]-.24*(n?.[A]||0),e.v[A]+=e.a[A]*o,e.d[A]+=e.v[A]*o}function Mm(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=Tc;)Cm(e.trunk,n,null,Tc),e.branches.forEach((s,c)=>Cm(s,o[c],e.trunk.a,Tc)),e.remainder-=Tc}var Zs={centers:[[32.04795687668068,15.272394050647152,-2.9930031889886366],[34.04525666965455,13.5469589159488,-2.909783447090909],[30.50718275067227,12.511697835129787,-3.0572012755954545],[28.50988295769841,10.096088646552094,-3.140421017493182],[32.33328541853409,9.751001619612424,-2.9811146544318183],[31.534365501344546,7.737993962464345,-3.0144025511909094]],radii:[[1.4495844681818182,1.8945277778987915,2.2],[1.5729533590909088,1.3044289618319547,2.2],[3.1150644954545457,1.5218337888039473,2.9000000000000004],[2.251482259090909,1.925585610323362,2.9000000000000004],[2.8066422681818177,2.1740482697199246,2.9000000000000004],[.801897790909091,1.0870241348599623,1.2000000000000002]],right:[.999133,0,.04163],depth:[.04163,0,-.999133]};var Qm=`varying vec3 vSnag;
float snagHash(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453); }
float snagNoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(snagHash(i),snagHash(i+vec2(1.,0.)),f.x),mix(snagHash(i+vec2(0.,1.)),snagHash(i+vec2(1.,1.)),f.x),f.y); }
`,Rm=`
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
`;function km({wind:e,collide:t,treeDrop:n,names:o,build:s}){let c=null,a={base:3,height:17,cx:24,cz:3,tmp:new Le,bbox:null,dynamics:Sm(),uTrunk:{value:new Le},uBranch:{value:Array.from({length:6},()=>new Le)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Le},uWidth:{value:12},init(w){this.bbox?this.bbox.union(w):this.bbox=w.clone(),w=this.bbox,this.base=w.min.y,this.height=w.max.y-w.min.y,this.cx=(w.min.x+w.max.x)/2,this.cz=(w.min.z+w.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(w.max.x-w.min.x,w.max.z-w.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(w){let B=e();B.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let g=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let E=Array.from({length:6},(b,r)=>{let v=r*2.39996323;return B.at(this.cx+Math.cos(v)*this.uWidth.value*.3,this.base+this.height*(.42+r*.095),this.cz+Math.sin(v)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});Mm(this.dynamics,w,g,E),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((b,r)=>b.fromArray(this.dynamics.branches[r].d))}},A={centers:{value:Zs.centers.map(w=>new Y(w[0],w[1]+n,w[2]))},radii:{value:Zs.radii.map(w=>new Y(...w))},right:{value:new Y(...Zs.right)},depth:{value:new Y(...Zs.depth)}},d=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function h(w){if(w&&w.isCompressedTexture){w.userData.bled=!0;return}if(!w||!w.image||w.userData.bled)return;let B=performance.now(),g=w.image.width,E=w.image.height,b=document.createElement("canvas");b.width=g,b.height=E;let r=b.getContext("2d",{willReadFrequently:!0});r.drawImage(w.image,0,0);let v=r.getImageData(0,0,g,E),y=v.data,I=g*E,C=new Float32Array(I),Q=0,R=0,T=0,M=0;for(let F=0;F<I;F++){let D=y[F*4],z=y[F*4+1],N=y[F*4+2],P=(Math.max(D,z,N)-Math.min(D,z,N))/255,H=Math.min(Math.max((P-.05)/.07,0),1),G=H*H*(3-2*H);C[F]=G,G>.95&&(Q+=D,R+=z,T+=N,M++)}let S=Q/Math.max(M,1),k=R/Math.max(M,1),_=T/Math.max(M,1),L=228;for(let F=0;F<I;F++){let D=C[F],z=F*4;if(D<.5)y[z]=S,y[z+1]=k,y[z+2]=_;else if(D<1)for(let N=0;N<3;N++)y[z+N]=Math.min(255,Math.max(0,(y[z+N]-(1-D)*L)/D));y[z+3]=Math.round(D*255)}r.putImageData(v,0,0),w.image=b,w.needsUpdate=!0,w.userData.bled=!0,console.info(`leaf atlas: ${M} leaf texels of ${I}, backdrop -> (${S|0},${k|0},${_|0}), ${(performance.now()-B).toFixed(0)} ms`)}let f={mask:{value:null},box:{value:new vt(0,0,1,1)}};{let w=oa;f.box.value.set(w.x0,w.y0,1/(w.x1-w.x0),1/(w.y1-w.y0)),c=new Promise((B,g)=>new Nn().load("./tree-crown-mask.png?v="+s,E=>{E.minFilter=Ut,E.magFilter=Ut,E.generateMipmaps=!1,E.wrapS=Ln,E.wrapT=Ln,E.colorSpace=fr,B(E)},void 0,g)).catch(B=>{console.warn("tree-crown-mask.png did not load; the crown keeps every leaf",B);let g=document.createElement("canvas");g.width=g.height=1;let E=g.getContext("2d");E.fillStyle="rgb(255,128,0)",E.fillRect(0,0,1,1);let b=new xi(g);return b.colorSpace=fr,b})}let i=`uniform sampler2D uCrownMask; uniform vec4 uCrownBox; uniform float uLeafKeep; varying float vLightBias;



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
`,u=`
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
    }`;async function p(w,B,g,E=null,b=null){let r=null,v=null;if(w.traverse(oe=>{if(!oe.isMesh)return;let ve=oe.material?.name||"";ve.includes(o.bark)&&Jo(oe.geometry,"_sroot")?r=oe:ve.includes(o.leaf)&&Jo(oe.geometry,"_leaf_pivot")&&(v=oe)}),!r||!v||!f.mask.value||!g)return null;let y=sa(r.geometry),I=sa(v.geometry);if(!y||!I)return null;let C=performance.now(),Q=f.mask.value.image,R=Q.width,T=Q.height,M=document.createElement("canvas");M.width=R,M.height=T;let S=M.getContext("2d",{willReadFrequently:!0});S.drawImage(Q,0,0);let k=S.getImageData(0,0,R,T).data,_=f.box.value,L=a.uCentre.value,F=oe=>Math.min(Math.max(oe,0),1),D=(oe,ve)=>{let Ae=F((oe-_.x)*_.z),Me=F((ve-_.y)*_.w),q=Math.min(R-1,Math.floor(Ae*R)),fe=Math.min(T-1,Math.floor((1-Me)*T));return k[(fe*R+q)*4]/255},z=(oe,ve)=>{let Ae=F((oe-_.x)*_.z)*R-.5,Me=(1-F((ve-_.y)*_.w))*T-.5,q=Math.floor(Ae),fe=Math.floor(Me),be=Ae-q,Re=Me-fe,Qe=(tt,Ge)=>k[(Math.min(T-1,Math.max(0,Ge))*R+Math.min(R-1,Math.max(0,tt)))*4]/255;return(Qe(q,fe)*(1-be)+Qe(q+1,fe)*be)*(1-Re)+(Qe(q,fe+1)*(1-be)+Qe(q+1,fe+1)*be)*Re},N=(oe,ve,Ae)=>{let Me=F((Ae-oe)/(ve-oe));return Me*Me*(3-2*Me)},P=oe=>oe+(oe-L.x)*.18,H=(oe,ve)=>{let Ae=ve-L.y,Me=1-N(-2,.5,oe-L.x);return ve+(Ae*.18+Ae*.35*Me)},G=.25,U=2,W=_.x-1,V=_.y-1,j=L.y-8,O=Math.ceil(18/G),X=Math.ceil(20/G),re=Math.ceil(16/G),ee=new Uint8Array(O*X*re),ce=new Uint8Array(ee.length),te=v.geometry.attributes._tree_id,$=new Uint32Array(g.n1);for(let oe=0;oe<te.count;oe+=3)$[te.getX(oe)]++;let Z=new Uint32Array(g.nu),pe=0;for(let oe=0;oe<$.length;oe++){if(b&&!(oe%2048)&&await b(),!$[oe]||E&&E(oe))continue;let ve=oe*20,Ae=I[ve+18];if(Ae>B)continue;let Me=I[ve+12],q=I[ve+13],fe=P(Me);if(Ae>B*N(.1,.35,D(fe,q)))continue;let be=g.unitOf1[oe],Re=H(Me,I[ve+14]);be===65535?pe+=$[oe]:Z[be]+=$[oe];let Qe=Math.floor((fe-W)/G),tt=Math.floor((q-V)/G),Ge=Math.floor((Re-j)/G);if(Qe>=0&&tt>=0&&Ge>=0&&Qe<O&&tt<X&&Ge<re){let et=(Ge*X+tt)*O+Qe;if(ce[et])continue;ce[et]=1}for(let et=-U;et<=U;et++)for(let de=-U;de<=U;de++)for(let He=-U;He<=U;He++){if(et*et+de*de+He*He>U*U+1)continue;let Ne=Qe+et,ot=tt+de,Oe=Ge+He;Ne<0||ot<0||Oe<0||Ne>=O||ot>=X||Oe>=re||(ee[(Oe*X+ot)*O+Ne]|=et*et+de*de+He*He<2?3:1)}}let ue=r.geometry.attributes.position,le=r.geometry.attributes._tree_id,me=ue.count,he=new Float32Array(g.nu*3),Te=new Int16Array(g.nu).fill(-1);for(let oe=0;oe<me;oe++){let ve=le.getX(oe),Ae=g.unitOf0[ve];Ae===65535||g.girth[ve]<=Te[Ae]||(Te[Ae]=g.girth[ve],he[Ae*3]=ue.getX(oe),he[Ae*3+1]=ue.getY(oe),he[Ae*3+2]=ue.getZ(oe))}let Fe=(oe,ve,Ae,Me,q)=>{let fe=Math.abs(y[oe+6])>1;return Math.hypot(Ae-(fe?y[oe+6]:he[ve*3]),Me-(fe?y[oe+7]:he[ve*3+1]),q-(fe?y[oe+8]:he[ve*3+2]))},ke=new Float32Array(me),se=new Float32Array(g.nu),ge=new Uint32Array(g.nu),ne=new Uint32Array(g.nu),ae=new Uint8Array(g.nu),Ce=new Uint8Array(g.nu),Se=_.y+4.5;for(let oe=0;oe<me;oe++){b&&oe%8192===0&&await b();let ve=le.getX(oe),Ae=g.unitOf0[ve];if(Ae===65535)continue;let Me=ve*20,q=y[Me+11]>=.5;ge[Ae]++,Ce[Ae]||(Ce[Ae]=1,q&&y[Me+7]>Se&&z(y[Me+6],y[Me+7])<.4&&(ae[Ae]=1));let fe=ue.getX(oe),be=ue.getY(oe),Re=ue.getZ(oe);if(be<Se)continue;let Qe=P(fe),tt=H(fe,Re),Ge=Math.floor((Qe-W)/G),et=Math.floor((be-V)/G),de=Math.floor((tt-j)/G),He=Ge>=0&&et>=0&&de>=0&&Ge<O&&et<X&&de<re,Ne=He?ee[(de*X+et)*O+Ge]:0,ot=!Ne,Oe=ke[oe]=Fe(Me,Ae,fe,be,Re);if(Ne>1&&Oe>se[Ae]&&(se[Ae]=Oe),D(Qe,be)<.45){ne[Ae]++;continue}q&&ot&&ne[Ae]++}let Be=new Float32Array(g.nu),De=new Uint32Array(g.nu).fill(4294967295);for(let oe=0;oe<g.n0;oe++)g.unitOf0[oe]!==65535&&(De[g.unitOf0[oe]]=oe*20);for(let oe=0;oe<g.nu;oe++){let ve=De[oe],Ae=g.parent[oe]===65535?4294967295:De[g.parent[oe]];ve!==4294967295&&Ae!==4294967295&&(Be[oe]=Fe(Ae,g.parent[oe],y[ve+6],y[ve+7],y[ve+8]))}return{total:ge,out:ne,rootOut:ae,far:ke,leafy:se,on:Be,drawn:Z,drawnNone:pe,ms:Math.round(performance.now()-C)}}return{Tree:a,TREE_VOLUME:A,CROWN:f,LEAF_CUTOUT:d,LEAF_SHAPE_DECL:i,BARK_DECL:l,BARK_SHAPE:u,LEAF_SHAPE:x,bleedLeafAtlas:h,judgeTwigs:p,BARK_GIRTH:m,ready:()=>c.then(w=>{f.mask.value=w})}}var Go={NONE:65535,ALL:1,CROSS:2,SECONDARY:4,THICK:8},Dc=["all","cross","off"],Tm="cross",Xv=1314017364,$v=288;function Dm(e){let t=new DataView(e);if(t.getUint32(0,!0)!==Xv)throw new Error("tree-prune.bin: not a prune file");let n=t.getUint32(8,!0),o=t.getUint32(12,!0),s=t.getUint32(16,!0),c=[0,1,2].map(m=>t.getFloat32(20+4*m,!0)),a=[0,1].map(m=>Array.from({length:8},(u,x)=>{let p=32+m*128+x*16;return[t.getUint32(p,!0),t.getFloat32(p+4,!0),t.getFloat32(p+8,!0),t.getFloat32(p+12,!0)]})),A=$v,d=m=>{let u=new Uint16Array(e,A,m);return A+=2*m,u},h=d(n),f=d(o),i=d(s),l=new Uint8Array(e,A,s);return A+=s,{n0:n,n1:o,nu:s,flat:c,samples:a,unitOf0:h,unitOf1:f,parent:i,flags:l,girth:new Uint8Array(e,A,n)}}function zm(e,t,n){return!e||!t||!n||t.length!==e.n0*20||n.length!==e.n1*20?!1:[t,n].every((o,s)=>e.samples[s].every(([c,a,A,d])=>Math.abs(o[c*20+6]-a)<.002&&Math.abs(o[c*20+7]-A)<.002&&Math.abs(o[c*20+8]-d)<.002))}function Zv(e,t,n,o=.5,s=5){let c=t==="all"?Go.ALL:t==="cross"?Go.CROSS:0,a=new Uint8Array(e.nu),A=h=>!!n&&(n.rootOut[h]||n.total[h]>0&&n.out[h]>o*n.total[h])&&(!n.drawn||n.drawn[h]<=s);for(let h=0;h<e.nu;h++)e.flags[h]&Go.SECONDARY||(a[h]=e.flags[h]&c||A(h)?1:0);let d=new Uint8Array(e.nu);for(let h=0;h<e.nu;h++)!(e.flags[h]&Go.SECONDARY)&&!a[h]&&e.parent[h]!==Go.NONE&&(d[e.parent[h]]=1);for(let h=0;h<e.nu;h++)e.flags[h]&Go.SECONDARY&&(a[h]=A(h)&&!d[h]?1:0);return a}function ex(e,t,n,o=.3,s=25){if(!t?.far)return n;for(let c=0;c<e.nu;c++){let a=e.parent[c];!n[c]&&a!==Go.NONE&&t.drawn[c]<=s&&t.on[c]>t.leafy[a]+o&&(n[c]=1)}return n}function tx(e,t,n,o){if(!t?.far)return null;let{far:s,on:c}=t,a=Float32Array.from(t.leafy),A=new Uint8Array(s.length);for(let d=0;d<e.nu;d++){let h=e.parent[d];!n[d]&&h!==Go.NONE&&t.leafy[d]>0&&c[d]>a[h]&&(a[h]=c[d])}for(let d=0;d<A.length;d++){let h=e.unitOf0[o[d]];h!==Go.NONE&&s[d]>a[h]+.05&&(A[d]=1)}return A}function Hl(e,t,n,o,s=null){let c=e,a=new c.constructor(c.length),A=0,d=f=>{let i=n[t[f]];return i!==Go.NONE&&o[i]===1},h=f=>s!==null&&s[c[f]]+s[c[f+1]]+s[c[f+2]]>0;for(let f=0;f<c.length;f+=3)!d(c[f])&&!d(c[f+1])&&!d(c[f+2])&&!h(f)&&(a[A++]=c[f],a[A++]=c[f+1],a[A++]=c[f+2]);return a.slice(0,A)}function _m({data:e,bark:t,leaf:n,leafLod:o,leafRows:s,judge:c=()=>null,keepFull:a=!1}){let A=E=>{if(!E.isInterleavedBufferAttribute)return E.array;let b=new E.data.array.constructor(E.count);for(let r=0;r<E.count;r++)b[r]=E.getX(r);return b},d=A(t.geometry.attributes._tree_id),h=n?A(n.geometry.attributes._tree_id):null,f=t.userData.lod,i=t.geometry.index.constructor,l={near:(f?f.near:t.geometry.index).array,far:f&&f.far?f.far.array:null,leaf:n?n.geometry.index.array:null},m={bark:l.near.length/3,barkFar:l.far?l.far.length/3:0,leaf:l.leaf?l.leaf.length/3:0},u=null,x={},p=new Map,w=E=>p.has(E)?p.get(E):p.set(E,c(E)).get(E),B=E=>s[h[E]*20+18];if(a)for(let E of Dc)w(E);function g(E){if(E===u||!l)return x;let b=performance.now();u=E;let r=w(E),v=ex(e,r,Zv(e,E,r)),y=E==="all"?Go.ALL:E==="cross"?Go.CROSS:0,I=tx(e,r,v,d),C=new i(Hl(l.near,d,e.unitOf0,v,I),1),Q=t.userData.lod;Q?(Q.near=C,l.far&&(Q.far=new i(Hl(l.far,d,e.unitOf0,v,I),1)),t.geometry.setIndex(Q.on==="far"&&Q.far?Q.far:Q.near)):t.geometry.setIndex(C);let R=0;n&&(n.geometry.setIndex(new n.geometry.index.constructor(Hl(l.leaf,h,e.unitOf1,v),1)),R=n.geometry.index.count/3,o&&o.attach(n,B,!0));let T=p.get("off")||r,M=T?T.drawnNone:0,S=M;if(T)for(let D=0;D<e.nu;D++)M+=T.drawn[D],v[D]||(S+=T.drawn[D]);let k=0,_=0,L=0,F=0;for(let D=0;D<e.nu;D++){if(e.flags[D]&Go.SECONDARY){F+=v[D];continue}k++,_+=v[D],v[D]&&!(e.flags[D]&y)&&L++}return Object.assign(x,{mode:E,shoots:k,shootsDropped:_,judged:L,secondariesDropped:F,bark:[m.bark,C.count/3],barkFar:Q&&l.far?[m.barkFar,Q.far.count/3]:null,leaf:n?[m.leaf,R]:null,leavesDrawn:T?+(S/Math.max(M,1)).toFixed(3):null,ms:Math.round(performance.now()-b),judgeMs:r?r.ms:0}),a||(l=null),x}return{apply:g,get mode(){return u},out:x,stats:E=>p.get(E)||null}}var zc=8;function Lm({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let s=Array.from({length:zc},()=>new vt(0,0,-1e4,0)),c={uPart:{value:s},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new vt(1,1,-1,-1)}},a=-1e9,A=NaN,d=NaN,h=()=>{for(let i of s)i.set(0,0,-1e4,0);a=-1e9};function f(i,l){if(c.uPartNow.value=l,Math.hypot(i.x-A,i.z-d)>2.5&&h(),A=i.x,d=i.z,i.y-e(i.x,i.z)>2.6)s[0].w=0;else{if(l-a>t&&s[0].w>0&&Math.hypot(i.x-s[1].x,i.z-s[1].y)>.05){for(let u=zc-1;u>1;u--)s[u].copy(s[u-1]);s[1].set(i.x,i.z,l,1),a=l}s[0].set(i.x,i.z,l,1)}let m=c.uPartBox.value;m.set(1e9,1e9,-1e9,-1e9);for(let u of s)u.w>0&&l-u.z<o&&(m.x=Math.min(m.x,u.x-n),m.y=Math.min(m.y,u.y-n),m.z=Math.max(m.z,u.x+n),m.w=Math.max(m.w,u.y+n))}return{uniforms:c,update:f,clear:h,on:c.uPartOn}}var Fm=(e=.7,t=1.5)=>`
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
`;function Hm({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:s,knobs:c}){let a=new Yt,A={base:new Y(-.84,-.242,-.485).normalize(),light:null,t:.5};{let l=new uA("#ffedd2",.55);l.castShadow=!0,l.shadow.mapSize.set(4096,4096);let m=l.shadow.camera;m.left=-Fo.half,m.right=Fo.half,m.top=Fo.half,m.bottom=-Fo.half,m.near=Fo.near,m.far=Fo.far,l.shadow.bias=-8e-5,l.shadow.normalBias=.055;let u=new Ca;u.position.set(8,2,0),a.add(u),l.target=u,a.add(l),a.add(new AA("#f4f2e8","#aeb492",.45)),A.light=l,d(.5)}function d(l){A.t=l;let m=(l-.5)*Math.PI*.85,u=A.base.clone().applyAxisAngle(new Y(0,1,0),m);t.value.copy(u).negate(),A.light.position.copy(u.multiplyScalar(-420)).add(A.light.target.position)}function h(l){n.value=l?1:0,o.value=l?1:0,l?e.add(a):e.remove(a)}function f(){if(!A.light)return;let l=c.shadow||4096;if(l!==A.light.shadow.mapSize.x){A.light.shadow.mapSize.set(l,l),A.light.shadow.map&&(A.light.shadow.map.dispose(),A.light.shadow.map=null);let m=4096/l;A.light.shadow.bias=-8e-5*m,A.light.shadow.normalBias=.055*m}}function i(){A.light&&(A.light.shadow.map&&(s.map.value=A.light.shadow.map.texture,s.matrix.value.copy(A.light.shadow.matrix),s.size.value.copy(A.light.shadow.mapSize)),s.on.value=a.parent===e&&A.light.shadow.map?1:0)}return{SUN:A,sunRig:a,placeSun:d,setLiveLight:h,updateShadowMapSize:f,updateShadowUniforms:i}}var _c=e=>e.userData.castIndex||e.geometry.index;function Nm({renderer:e,light:t,knobs:n}){let o=e.shadowMap,s=o.render,c=e.getContext(),a=new Yt,A=new WeakSet,d=new WeakMap,h=[],f=[],i=[],l=[],m=[],u=[],x=null,p=!0,w=[],B=new Zt,g=new Y,E=new nt,b=new Y,r=!0,v=null,y=2,I=.1,C=3;function Q(G,U,W,V,j=!1){let O=G.geometry;if(!O||G.isInstancedMesh||G.isBatchedMesh||G.isSkinnedMesh||G.morphTargetInfluences||(!O.boundingSphere&&O.attributes.position?.array&&O.computeBoundingSphere(),!O.boundingSphere||!isFinite(O.boundingSphere.radius)||!U.camera.isOrthographicCamera))return null;B.copy(O.boundingSphere).applyMatrix4(G.matrixWorld);let X=U.camera,re=W*X.zoom/(X.right-X.left),ee=V*X.zoom/(X.top-X.bottom),ce=O.attributes._flower_root&&O.attributes.flowerWind?.normalized,te=ce||j&&!G.customDepthMaterial?.52:y+I*B.radius,$,Z;if((ce||j)&&O.boundingBox&&!O.boundingBox.isEmpty()){E.multiplyMatrices(U.matrix,G.matrixWorld);let he=E.elements;O.boundingBox.getCenter(g).applyMatrix4(E),O.boundingBox.getSize(b).multiplyScalar(.5),$=(Math.abs(he[0])*b.x+Math.abs(he[4])*b.y+Math.abs(he[8])*b.z)*W+te*re,Z=(Math.abs(he[1])*b.x+Math.abs(he[5])*b.y+Math.abs(he[9])*b.z)*V+te*ee}else g.copy(B.center).applyMatrix4(U.matrix),$=(B.radius+te)*re,Z=(B.radius+te)*ee;let pe=Math.max(0,Math.floor(g.x*W-$)-C),ue=Math.min(W,Math.ceil(g.x*W+$)+C),le=Math.max(0,Math.floor(g.y*V-Z)-C),me=Math.min(V,Math.ceil(g.y*V+Z)+C);return isFinite(pe+le+ue+me)?ue>pe&&me>le?[pe,le,ue,me]:[0,0,0,0]:null}let R=G=>(G[2]-G[0])*(G[3]-G[1]);function T(G,U){G[0]=Math.min(G[0],U[0]),G[1]=Math.min(G[1],U[1]),G[2]=Math.max(G[2],U[2]),G[3]=Math.max(G[3],U[3])}function M(G,U){if(!w.length)return 0;if(w.length===1)return R(w[0])/(G*U);let W=w[0].slice(),V=0;for(let j of w)T(W,j),V+=R(j);return w.length>1&&R(W)<=V&&(w.length=1,w[0]=W,V=R(W)),V/(G*U)}let S={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},k=()=>{},_=G=>!!(G.userData.shadowDynamic||G.customDepthMaterial&&!G.userData.shadowStatic||G.isSkinnedMesh||G.morphTargetInfluences||A.has(G));function L(G){h.length=f.length=l.length=m.length=0;let U=t.shadow;m.push(U.mapSize.x,U.mapSize.y);for(let W of U.matrix.elements)m.push(W);G.traverseVisible(W=>{if(!W.castShadow||!(W.isMesh||W.isLine||W.isPoints))return;let V=d.get(W);if(V&&!A.has(W)&&!W.matrixWorld.equals(V.matrix)&&A.add(W),_(W)){l.push(W);return}h.push(W);let j=W.geometry,O=Array.isArray(W.material)?W.material:[W.material];V&&V.index!==_c(W)&&f.push(W),m.push(W,j,j.drawRange.start,j.drawRange.count,W.frustumCulled,W.customDepthMaterial);for(let X of O)m.push(X,X.visible,X.side,X.shadowSide,X.alphaTest,X.map,X.alphaMap)}),S.staticCasters=h.length,S.dynamicCasters=l.length}let F=G=>G.isMesh&&!G.isInstancedMesh&&!G.isBatchedMesh&&!Array.isArray(G.material)&&!G.material.displacementMap&&(!G.customDepthMaterial||G.customDepthMaterial.userData.warped);function D(G,U,W){let V=null;for(let j of f){let O=j.userData.lod,X=d.get(j).index,re=_c(j);if(!F(j)||!O||!O.far||!(X===O.far&&re===O.near||X===O.near&&re===O.far))return null;let ee=Q(j,G,U,W,!0);if(!ee||!R(ee))return null;V?T(V,ee):V=ee}return V&&R(V)<.5*U*W?V:null}let z=()=>{if(m.length!==u.length)return!0;for(let G=0;G<m.length;G++)if(m[G]!==u[G])return!0;return!1},N=(G,U)=>{let W=new ur(G,U,{minFilter:Fn,magFilter:Fn});return W.texture.name="sun.shadowCache",W},P=(G,U)=>{let W=e.info.render,V=W.triangles,j=W.calls;G(),U.tris=W.triangles-V,U.calls=W.calls-j};return o.render=function(G,U,W){let V=n.shadowCache===!1||this.type===Qf;if(V&&x&&(x.dispose(),x=null,u.length=0),V||!this.enabled||!this.autoUpdate&&!this.needsUpdate||G.length!==1||G[0]!==t)return s.call(this,G,U,W);let j=t.shadow,O=j.mapSize.x,X=j.mapSize.y,re=e.getRenderTarget(),ee=e.getActiveCubeFace(),ce=e.getActiveMipmapLevel();if(j.map||(j.map=N(O,X),j.map.texture.name=t.name+".shadowMap",j.camera.updateProjectionMatrix()),j.updateMatrices(t),(!x||x.width!==O||x.height!==X)&&(x&&x.dispose(),x=N(O,X),p=!0,S.reason="size"),L(U),z()&&(p=!0,S.reason=S.reason||"casters"),p||f.length){let le=p||n.shadowPartial===!1?null:D(j,O,X);if(le){let[he,Te,Fe,ke]=le;x.scissor.set(he,Te,Fe-he,ke-Te),x.scissorTest=!0;for(let se of h){let ge=F(se)&&Q(se,j,O,X,!0);ge&&(ge[0]>=Fe||ge[1]>=ke||ge[2]<=he||ge[3]<=Te)&&i.push(se)}}let me=j.map;j.map=x;for(let he of l)he.castShadow=!1;for(let he of i)he.castShadow=!1;try{this.needsUpdate=!0,P(()=>s.call(this,G,U,W),S.build)}finally{for(let he of l)he.castShadow=!0;for(let he of i)he.castShadow=!0;i.length=0,j.map=me,x.scissorTest=!1}for(let he of h){let Te=d.get(he);Te?(Te.matrix.copy(he.matrixWorld),Te.index=_c(he)):d.set(he,{matrix:he.matrixWorld.clone(),index:_c(he)})}u.length=0;for(let he of m)u.push(he);p=!1,S.builds++,S.builtAt=performance.now(),S.lastReason=S.reason||"indices",S.reason="",le?w.push(le):r=!0}let te=r||n.shadowPartial===!1||j.map!==v?1:M(O,X),$=te>.5;v=j.map,S.copied=$?1:te,e.setRenderTarget(j.map);let Z=e.properties,pe=e.state;if(pe.setScissorTest(!1),pe.bindFramebuffer(c.READ_FRAMEBUFFER,Z.get(x).__webglFramebuffer),pe.bindFramebuffer(c.DRAW_FRAMEBUFFER,Z.get(j.map).__webglFramebuffer),$)c.blitFramebuffer(0,0,O,X,0,0,O,X,c.COLOR_BUFFER_BIT|c.DEPTH_BUFFER_BIT,c.NEAREST);else for(let le of w)c.blitFramebuffer(le[0],le[1],le[2],le[3],le[0],le[1],le[2],le[3],c.COLOR_BUFFER_BIT|c.DEPTH_BUFFER_BIT,c.NEAREST);pe.bindFramebuffer(c.READ_FRAMEBUFFER,null),pe.bindFramebuffer(c.DRAW_FRAMEBUFFER,null),w.length=0,r=!1;for(let le of l){let me=Q(le,j,O,X);if(!me){r=!0;break}R(me)&&w.push(me)}a.children=l;let ue=e.clear;e.clear=k;try{this.needsUpdate=!0,P(()=>s.call(this,G,a,W),S.frame)}finally{e.clear=ue,a.children=[]}e.setRenderTarget(re,ee,ce),this.needsUpdate=!1},{stats:S,invalidate:(G="invalidate")=>{p=!0,S.reason=G},get cache(){return x}}}function Pm(e,t,n){if(!n.bbox||t.x<=0||!e.isPerspectiveCamera)return!1;let o=e.projectionMatrix.elements;if(!(o[0]>0&&o[5]>0)||o[1]||o[4])return!1;e.updateWorldMatrix(!0,!1);let s=e.matrixWorld.elements,c=s[0]/o[0],a=s[4]/o[5];if(!(-s[8]+c*o[8]+a*o[9]>Math.abs(c)+Math.abs(a)))return!1;let d=0;for(let f of n.uBranch.value)d=Math.max(d,f.length());let h=5+2*n.uTrunk.value.length()+4*d;return s[12]>n.bbox.max.x+h}var Gm={type:"change"},Nl={type:"start"},Um={type:"end"},Lc=new mi,Wm=new gi,ox=Math.cos(70*Qt.DEG2RAD),Fc=class extends jf{constructor(t,n){super(),this.object=t,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new Y,this.cursor=new Y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zr.ROTATE,MIDDLE:zr.DOLLY,RIGHT:zr.PAN},this.touches={ONE:_r.ROTATE,TWO:_r.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return A.phi},this.getAzimuthalAngle=function(){return A.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(q){q.addEventListener("keydown",ne),this._domElementKeyEvents=q},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",ne),this._domElementKeyEvents=null},this.saveState=function(){o.target0.copy(o.target),o.position0.copy(o.object.position),o.zoom0=o.object.zoom},this.reset=function(){o.target.copy(o.target0),o.object.position.copy(o.position0),o.object.zoom=o.zoom0,o.object.updateProjectionMatrix(),o.dispatchEvent(Gm),o.update(),c=s.NONE},this.update=(function(){let q=new Y,fe=new $t().setFromUnitVectors(t.up,new Y(0,1,0)),be=fe.clone().invert(),Re=new Y,Qe=new $t,tt=new Y,Ge=2*Math.PI;return function(de=null){let He=o.object.position;q.copy(He).sub(o.target),q.applyQuaternion(fe),A.setFromVector3(q),o.autoRotate&&c===s.NONE&&R(C(de)),o.enableDamping?(A.theta+=d.theta*o.dampingFactor,A.phi+=d.phi*o.dampingFactor):(A.theta+=d.theta,A.phi+=d.phi);let Ne=o.minAzimuthAngle,ot=o.maxAzimuthAngle;isFinite(Ne)&&isFinite(ot)&&(Ne<-Math.PI?Ne+=Ge:Ne>Math.PI&&(Ne-=Ge),ot<-Math.PI?ot+=Ge:ot>Math.PI&&(ot-=Ge),Ne<=ot?A.theta=Math.max(Ne,Math.min(ot,A.theta)):A.theta=A.theta>(Ne+ot)/2?Math.max(Ne,A.theta):Math.min(ot,A.theta)),A.phi=Math.max(o.minPolarAngle,Math.min(o.maxPolarAngle,A.phi)),A.makeSafe(),o.enableDamping===!0?o.target.addScaledVector(f,o.dampingFactor):o.target.add(f),o.target.sub(o.cursor),o.target.clampLength(o.minTargetRadius,o.maxTargetRadius),o.target.add(o.cursor);let Oe=!1;if(o.zoomToCursor&&r||o.object.isOrthographicCamera)A.radius=D(A.radius);else{let mt=A.radius;A.radius=D(A.radius*h),Oe=mt!=A.radius}if(q.setFromSpherical(A),q.applyQuaternion(be),He.copy(o.target).add(q),o.object.lookAt(o.target),o.enableDamping===!0?(d.theta*=1-o.dampingFactor,d.phi*=1-o.dampingFactor,f.multiplyScalar(1-o.dampingFactor)):(d.set(0,0,0),f.set(0,0,0)),o.zoomToCursor&&r){let mt=null;if(o.object.isPerspectiveCamera){let ut=q.length();mt=D(ut*h);let Nt=ut-mt;o.object.position.addScaledVector(E,Nt),o.object.updateMatrixWorld(),Oe=!!Nt}else if(o.object.isOrthographicCamera){let ut=new Y(b.x,b.y,0);ut.unproject(o.object);let Nt=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/h)),o.object.updateProjectionMatrix(),Oe=Nt!==o.object.zoom;let At=new Y(b.x,b.y,0);At.unproject(o.object),o.object.position.sub(At).add(ut),o.object.updateMatrixWorld(),mt=q.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),o.zoomToCursor=!1;mt!==null&&(this.screenSpacePanning?o.target.set(0,0,-1).transformDirection(o.object.matrix).multiplyScalar(mt).add(o.object.position):(Lc.origin.copy(o.object.position),Lc.direction.set(0,0,-1).transformDirection(o.object.matrix),Math.abs(o.object.up.dot(Lc.direction))<ox?t.lookAt(o.target):(Wm.setFromNormalAndCoplanarPoint(o.object.up,o.target),Lc.intersectPlane(Wm,o.target))))}else if(o.object.isOrthographicCamera){let mt=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/h)),mt!==o.object.zoom&&(o.object.updateProjectionMatrix(),Oe=!0)}return h=1,r=!1,Oe||Re.distanceToSquared(o.object.position)>a||8*(1-Qe.dot(o.object.quaternion))>a||tt.distanceToSquared(o.target)>a?(o.dispatchEvent(Gm),Re.copy(o.object.position),Qe.copy(o.object.quaternion),tt.copy(o.target),!0):!1}})(),this.dispose=function(){o.domElement.removeEventListener("contextmenu",Se),o.domElement.removeEventListener("pointerdown",ue),o.domElement.removeEventListener("pointercancel",me),o.domElement.removeEventListener("wheel",Fe),o.domElement.removeEventListener("pointermove",le),o.domElement.removeEventListener("pointerup",me),o.domElement.getRootNode().removeEventListener("keydown",se,{capture:!0}),o._domElementKeyEvents!==null&&(o._domElementKeyEvents.removeEventListener("keydown",ne),o._domElementKeyEvents=null)};let o=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},c=s.NONE,a=1e-6,A=new d0,d=new d0,h=1,f=new Y,i=new Le,l=new Le,m=new Le,u=new Le,x=new Le,p=new Le,w=new Le,B=new Le,g=new Le,E=new Y,b=new Le,r=!1,v=[],y={},I=!1;function C(q){return q!==null?2*Math.PI/60*o.autoRotateSpeed*q:2*Math.PI/60/60*o.autoRotateSpeed}function Q(q){let fe=Math.abs(q*.01);return Math.pow(.95,o.zoomSpeed*fe)}function R(q){d.theta-=q}function T(q){d.phi-=q}let M=(function(){let q=new Y;return function(be,Re){q.setFromMatrixColumn(Re,0),q.multiplyScalar(-be),f.add(q)}})(),S=(function(){let q=new Y;return function(be,Re){o.screenSpacePanning===!0?q.setFromMatrixColumn(Re,1):(q.setFromMatrixColumn(Re,0),q.crossVectors(o.object.up,q)),q.multiplyScalar(be),f.add(q)}})(),k=(function(){let q=new Y;return function(be,Re){let Qe=o.domElement;if(o.object.isPerspectiveCamera){let tt=o.object.position;q.copy(tt).sub(o.target);let Ge=q.length();Ge*=Math.tan(o.object.fov/2*Math.PI/180),M(2*be*Ge/Qe.clientHeight,o.object.matrix),S(2*Re*Ge/Qe.clientHeight,o.object.matrix)}else o.object.isOrthographicCamera?(M(be*(o.object.right-o.object.left)/o.object.zoom/Qe.clientWidth,o.object.matrix),S(Re*(o.object.top-o.object.bottom)/o.object.zoom/Qe.clientHeight,o.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),o.enablePan=!1)}})();function _(q){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?h/=q:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function L(q){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?h*=q:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function F(q,fe){if(!o.zoomToCursor)return;r=!0;let be=o.domElement.getBoundingClientRect(),Re=q-be.left,Qe=fe-be.top,tt=be.width,Ge=be.height;b.x=Re/tt*2-1,b.y=-(Qe/Ge)*2+1,E.set(b.x,b.y,1).unproject(o.object).sub(o.object.position).normalize()}function D(q){return Math.max(o.minDistance,Math.min(o.maxDistance,q))}function z(q){i.set(q.clientX,q.clientY)}function N(q){F(q.clientX,q.clientX),w.set(q.clientX,q.clientY)}function P(q){u.set(q.clientX,q.clientY)}function H(q){l.set(q.clientX,q.clientY),m.subVectors(l,i).multiplyScalar(o.rotateSpeed);let fe=o.domElement;R(2*Math.PI*m.x/fe.clientHeight),T(2*Math.PI*m.y/fe.clientHeight),i.copy(l),o.update()}function G(q){B.set(q.clientX,q.clientY),g.subVectors(B,w),g.y>0?_(Q(g.y)):g.y<0&&L(Q(g.y)),w.copy(B),o.update()}function U(q){x.set(q.clientX,q.clientY),p.subVectors(x,u).multiplyScalar(o.panSpeed),k(p.x,p.y),u.copy(x),o.update()}function W(q){F(q.clientX,q.clientY),q.deltaY<0?L(Q(q.deltaY)):q.deltaY>0&&_(Q(q.deltaY)),o.update()}function V(q){let fe=!1;switch(q.code){case o.keys.UP:q.ctrlKey||q.metaKey||q.shiftKey?T(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):k(0,o.keyPanSpeed),fe=!0;break;case o.keys.BOTTOM:q.ctrlKey||q.metaKey||q.shiftKey?T(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):k(0,-o.keyPanSpeed),fe=!0;break;case o.keys.LEFT:q.ctrlKey||q.metaKey||q.shiftKey?R(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):k(o.keyPanSpeed,0),fe=!0;break;case o.keys.RIGHT:q.ctrlKey||q.metaKey||q.shiftKey?R(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):k(-o.keyPanSpeed,0),fe=!0;break}fe&&(q.preventDefault(),o.update())}function j(q){if(v.length===1)i.set(q.pageX,q.pageY);else{let fe=Ae(q),be=.5*(q.pageX+fe.x),Re=.5*(q.pageY+fe.y);i.set(be,Re)}}function O(q){if(v.length===1)u.set(q.pageX,q.pageY);else{let fe=Ae(q),be=.5*(q.pageX+fe.x),Re=.5*(q.pageY+fe.y);u.set(be,Re)}}function X(q){let fe=Ae(q),be=q.pageX-fe.x,Re=q.pageY-fe.y,Qe=Math.sqrt(be*be+Re*Re);w.set(0,Qe)}function re(q){o.enableZoom&&X(q),o.enablePan&&O(q)}function ee(q){o.enableZoom&&X(q),o.enableRotate&&j(q)}function ce(q){if(v.length==1)l.set(q.pageX,q.pageY);else{let be=Ae(q),Re=.5*(q.pageX+be.x),Qe=.5*(q.pageY+be.y);l.set(Re,Qe)}m.subVectors(l,i).multiplyScalar(o.rotateSpeed);let fe=o.domElement;R(2*Math.PI*m.x/fe.clientHeight),T(2*Math.PI*m.y/fe.clientHeight),i.copy(l)}function te(q){if(v.length===1)x.set(q.pageX,q.pageY);else{let fe=Ae(q),be=.5*(q.pageX+fe.x),Re=.5*(q.pageY+fe.y);x.set(be,Re)}p.subVectors(x,u).multiplyScalar(o.panSpeed),k(p.x,p.y),u.copy(x)}function $(q){let fe=Ae(q),be=q.pageX-fe.x,Re=q.pageY-fe.y,Qe=Math.sqrt(be*be+Re*Re);B.set(0,Qe),g.set(0,Math.pow(B.y/w.y,o.zoomSpeed)),_(g.y),w.copy(B);let tt=(q.pageX+fe.x)*.5,Ge=(q.pageY+fe.y)*.5;F(tt,Ge)}function Z(q){o.enableZoom&&$(q),o.enablePan&&te(q)}function pe(q){o.enableZoom&&$(q),o.enableRotate&&ce(q)}function ue(q){o.enabled!==!1&&(v.length===0&&(o.domElement.setPointerCapture(q.pointerId),o.domElement.addEventListener("pointermove",le),o.domElement.addEventListener("pointerup",me)),!oe(q)&&(Be(q),q.pointerType==="touch"?ae(q):he(q)))}function le(q){o.enabled!==!1&&(q.pointerType==="touch"?Ce(q):Te(q))}function me(q){switch(De(q),v.length){case 0:o.domElement.releasePointerCapture(q.pointerId),o.domElement.removeEventListener("pointermove",le),o.domElement.removeEventListener("pointerup",me),o.dispatchEvent(Um),c=s.NONE;break;case 1:let fe=v[0],be=y[fe];ae({pointerId:fe,pageX:be.x,pageY:be.y});break}}function he(q){let fe;switch(q.button){case 0:fe=o.mouseButtons.LEFT;break;case 1:fe=o.mouseButtons.MIDDLE;break;case 2:fe=o.mouseButtons.RIGHT;break;default:fe=-1}switch(fe){case zr.DOLLY:if(o.enableZoom===!1)return;N(q),c=s.DOLLY;break;case zr.ROTATE:if(q.ctrlKey||q.metaKey||q.shiftKey){if(o.enablePan===!1)return;P(q),c=s.PAN}else{if(o.enableRotate===!1)return;z(q),c=s.ROTATE}break;case zr.PAN:if(q.ctrlKey||q.metaKey||q.shiftKey){if(o.enableRotate===!1)return;z(q),c=s.ROTATE}else{if(o.enablePan===!1)return;P(q),c=s.PAN}break;default:c=s.NONE}c!==s.NONE&&o.dispatchEvent(Nl)}function Te(q){switch(c){case s.ROTATE:if(o.enableRotate===!1)return;H(q);break;case s.DOLLY:if(o.enableZoom===!1)return;G(q);break;case s.PAN:if(o.enablePan===!1)return;U(q);break}}function Fe(q){o.enabled===!1||o.enableZoom===!1||c!==s.NONE||(q.preventDefault(),o.dispatchEvent(Nl),W(ke(q)),o.dispatchEvent(Um))}function ke(q){let fe=q.deltaMode,be={clientX:q.clientX,clientY:q.clientY,deltaY:q.deltaY};switch(fe){case 1:be.deltaY*=16;break;case 2:be.deltaY*=100;break}return q.ctrlKey&&!I&&(be.deltaY*=10),be}function se(q){q.key==="Control"&&(I=!0,o.domElement.getRootNode().addEventListener("keyup",ge,{passive:!0,capture:!0}))}function ge(q){q.key==="Control"&&(I=!1,o.domElement.getRootNode().removeEventListener("keyup",ge,{passive:!0,capture:!0}))}function ne(q){o.enabled===!1||o.enablePan===!1||V(q)}function ae(q){switch(ve(q),v.length){case 1:switch(o.touches.ONE){case _r.ROTATE:if(o.enableRotate===!1)return;j(q),c=s.TOUCH_ROTATE;break;case _r.PAN:if(o.enablePan===!1)return;O(q),c=s.TOUCH_PAN;break;default:c=s.NONE}break;case 2:switch(o.touches.TWO){case _r.DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;re(q),c=s.TOUCH_DOLLY_PAN;break;case _r.DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;ee(q),c=s.TOUCH_DOLLY_ROTATE;break;default:c=s.NONE}break;default:c=s.NONE}c!==s.NONE&&o.dispatchEvent(Nl)}function Ce(q){switch(ve(q),c){case s.TOUCH_ROTATE:if(o.enableRotate===!1)return;ce(q),o.update();break;case s.TOUCH_PAN:if(o.enablePan===!1)return;te(q),o.update();break;case s.TOUCH_DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;Z(q),o.update();break;case s.TOUCH_DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;pe(q),o.update();break;default:c=s.NONE}}function Se(q){o.enabled!==!1&&q.preventDefault()}function Be(q){v.push(q.pointerId)}function De(q){delete y[q.pointerId];for(let fe=0;fe<v.length;fe++)if(v[fe]==q.pointerId){v.splice(fe,1);return}}function oe(q){for(let fe=0;fe<v.length;fe++)if(v[fe]==q.pointerId)return!0;return!1}function ve(q){let fe=y[q.pointerId];fe===void 0&&(fe=new Le,y[q.pointerId]=fe),fe.set(q.pageX,q.pageY)}function Ae(q){let fe=q.pointerId===v[0]?v[1]:v[0];return y[fe]}o.domElement.addEventListener("contextmenu",Se),o.domElement.addEventListener("pointerdown",ue),o.domElement.addEventListener("pointercancel",me),o.domElement.addEventListener("wheel",Fe,{passive:!1}),o.domElement.getRootNode().addEventListener("keydown",se,{passive:!0,capture:!0}),this.update()}};var nx=18/36;function Hc(e){return 2*Math.atan(nx/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(Hc(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Pl=-.135;function rx(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(Pl+t*(-.2068-Pl))*n}var Om=.122,SE={w:3840,h:1600,ax:3840*(.5-Pl),ay:1600*(.5+Om)};function qm({canvas:e}){let t=new pi(Hc(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:Om};function o(){t.setViewOffset(innerWidth,innerHeight,rx(innerWidth/innerHeight)*innerWidth,-n.shift*innerHeight,innerWidth,innerHeight)}o();let s=new Y(3,4.45,120),c=new Y(8,4.45,0);t.position.copy(s);let a=new Fc(t,e);a.target.copy(c),a.enableDamping=!0,a.dampingFactor=.06,a.minDistance=6,a.maxDistance=320,a.maxPolarAngle=Math.PI*.495;let A=null,d=()=>{};function h(x){A=x.FLY,d=()=>x.syncFromCamera()}function f(x,p,w,B,g,E){return t.position.set(x,p,w),t.lookAt(B,g,E),d(),{eye:t.position.toArray(),yaw:A.yaw,pitch:A.pitch}}function i(x){if(A.on=x==="fly",A.on)a.update(),d(),a.enabled=!1;else{let w=new Y;t.getWorldDirection(w),a.target.copy(t.position).addScaledVector(w,60),t.rotation.z=0,t.fov=A.fov0,o(),a.enabled=!0,a.update()}let p=document.getElementById("c-cam");p&&p.value!==x&&(p.value=x)}function l(){a.enabled=!1,t.position.copy(s),a.target.copy(c),t.up.set(0,1,0),t.lookAt(c),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=A.fov0=Hc(t.aspect),o(),t.updateProjectionMatrix(),A.on=!0,d();let x=document.getElementById("c-cam");x&&(x.value="fly")}let m=1.33;function u(){l(),t.position.lerpVectors(c,s,m),a.target.copy(c)}return{camera:t,controls:a,heroFov:Hc,HORIZON:n,applyHorizon:o,HERO_POS:s,HERO_TARGET:c,DEFAULT_PULLBACK:m,LOOKAT:f,setCamMode:i,restoreHero:l,restoreDefault:u,bindFly:h}}var Nc=class{constructor({nx:t,ny:n,positions:o,pins:s}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let a of s)this.inv[a]=0;this.pins=s,this.constraints=[],this.accumulator=0,this.time=0;let c=(a,A,d)=>{let h=Math.hypot(...[0,1,2].map(f=>o[a*3+f]-o[A*3+f]));this.constraints.push({a,b:A,length:h,compliance:d,lambda:0})};for(let a=0;a<n;a++)for(let A=0;A<t;A++){let d=a*t+A;A+1<t&&c(d,d+1,1e-8),a+1<n&&c(d,d+t,1e-8),A+1<t&&a+1<n&&(c(d,d+t+1,5e-8),c(d+1,d+t,5e-8)),A+2<t&&c(d,d+2,2e-4),a+2<n&&c(d,d+2*t,2e-4)}this.tethers=[];for(let a=0;a<this.inv.length;a++){let A=s[0],d=1/0;for(let h of s){let f=Math.hypot(...[0,1,2].map(i=>o[a*3+i]-o[h*3+i]));f<d&&(d=f,A=h)}this.tethers.push({pin:A,length:d*1.015})}}step(t,n,o=-1/0){let s=.008333333333333333;for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=s;)this.substep(s,n,o),this.accumulator-=s}substep(t,n,o){let{x:s,previous:c,velocity:a,inv:A,rest:d}=this;c.set(s),this.time+=t;for(let h=0;h<A.length;h++){let f=h*3;if(!A[h]){for(let G=0;G<3;G++)s[f+G]=d[f+G],a[f+G]=0;continue}let i=Math.floor(h/this.nx),l=h%this.nx,m=(h-(l>0?1:0))*3,u=(h+(l+1<this.nx?1:0))*3,x=(h-(i>0?this.nx:0))*3,p=(h+(i+1<this.ny?this.nx:0))*3,w=c[u]-c[m],B=c[u+1]-c[m+1],g=c[u+2]-c[m+2],E=c[p]-c[x],b=c[p+1]-c[x+1],r=c[p+2]-c[x+2],v=B*r-g*b,y=g*E-w*r,I=w*b-B*E,C=Math.hypot(v,y,I)||1;v/=C,y/=C,I/=C;let Q=n(c[f],c[f+1],c[f+2]),R=Q[0]-a[f],T=-a[f+1],M=Q[1]-a[f+2],S=R*v+T*y+M*I,k=Math.max(0,Math.min(1,(3.5-Math.hypot(...Q))/1.5)),_=1+3*k*k*(3-2*k),L=Math.hypot(...Q),F=d[f]*.72+d[f+2]*.61,D=k*Math.min(1.3,L*1.35)*(.72*Math.sin(this.time*2.6+F+d[f+1]*.65)+.28*Math.sin(this.time*4.3+F*1.7-d[f+1]*1.2)),z=S+D,N=Math.max(-28,Math.min(28,1.05*_*z*Math.abs(z))),P=(.06+.18*Math.min(10,Math.hypot(R,T,M)))*(1+1.8*k),H=[N*v+P*(R-S*v),N*y+P*(T-S*y)-9.81,N*I+P*(M-S*I)];for(let G=0;G<3;G++)a[f+G]=(a[f+G]+H[G]*t)*Math.exp(-.7*t),s[f+G]+=a[f+G]*t}for(let h of this.constraints)h.lambda=0;for(let h=0;h<28;h++){for(let f of this.constraints){let i=f.a*3,l=f.b*3,m=A[f.a],u=A[f.b];if(m+u===0)continue;let x=s[l]-s[i],p=s[l+1]-s[i+1],w=s[l+2]-s[i+2],B=Math.hypot(x,p,w)||1e-9,g=f.compliance/(t*t),E=(-(B-f.length)-g*f.lambda)/(m+u+g);f.lambda+=E;let b=E/B;s[i]-=m*b*x,s[i+1]-=m*b*p,s[i+2]-=m*b*w,s[l]+=u*b*x,s[l+1]+=u*b*p,s[l+2]+=u*b*w}for(let f=0;f<A.length;f++)if(A[f]){let i=f*3,{pin:l,length:m}=this.tethers[f],u=l*3,x=s[i]-d[u],p=s[i+1]-d[u+1],w=s[i+2]-d[u+2],B=Math.hypot(x,p,w);if(B>m){let g=m/B;s[i]=d[u]+x*g,s[i+1]=d[u+1]+p*g,s[i+2]=d[u+2]+w*g}s[i+1]=Math.max(s[i+1],o)}}for(let h=0;h<A.length;h++)if(A[h])for(let f=0;f<3;f++){let i=h*3+f;a[i]=(s[i]-c[i])/t}}maxStretch(){return Math.max(...this.constraints.filter(t=>t.compliance<1e-6).map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function ax(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),s=new Int32Array(4*o.length),c=new Float64Array(s.length),a=new Float64Array(o.length);for(let A=0;A<o.length;A++){let d=n[A];o[A]=d.id,a[A]=d.blend,s.set(d.keys,A*4),c.set(d.weights,A*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:s,weights:c,blend:a}})}var sx=1/30;function Vm(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let s=this.bind(o);for(;!s.next().done;);},async prepare(o,s){let c=this.bind(o),a=performance.now();for(;!c.next().done;)performance.now()-a<4||(await s(),a=performance.now())},*bind(o){let s=o.geometry,c=s.attributes.position,a=Float32Array.from(c.array),A=c.count;o.updateWorldMatrix(!0,!1);for(let S=0;S<A;S++)a[S*3+1]=-c.getZ(S),a[S*3+2]=c.getY(S);let d=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),h=new e.Vector3(1,0,0).transformDirection(d),f=new e.Vector3(h.z,0,-h.x),i=S=>.208+.12*S*S,l=new Uint8Array(A),m=Int32Array.from({length:A},(S,k)=>k),u=S=>{for(;m[S]!==S;)m[S]=m[m[S]],S=m[S];return S},x=(S,k)=>{l[S]&&l[k]&&(m[u(S)]=u(k))},p=new Map;for(let S=0;S<A;S++){S%2048||(yield);let k=a[S*3],_=a[S*3+2];if(l[S]=Math.abs(k)<.858&&_<i(k)-.012,!l[S])continue;let L=k>.704?1:0,F=Math.round(k*1e4),D=Math.round(a[S*3+1]*1e4),z=Math.round(_*1e4),N=Math.abs(F)<5e4&&Math.abs(D)<5e4&&Math.abs(z)<5e4?(((F+5e4)*100001+(D+5e4))*100001+(z+5e4))*2+L:`${F},${D},${z},${L}`;p.has(N)?x(S,p.get(N)):p.set(N,S)}let w=s.index?.array||Uint32Array.from({length:A},(S,k)=>k);for(let S=0;S<w.length;S+=3)for(let k=0;k<3;k++){!k&&!(S%6144)&&(yield);let _=w[S+k],L=w[S+(k+1)%3];a[_*3]>.704==a[L*3]>.704&&x(_,L)}let B=new Map;for(let S=0;S<A;S++){if(S%4096||(yield),!l[S])continue;let k=u(S);B.has(k)||B.set(k,[]),B.get(k).push(S)}let g=[...B.values()].filter(S=>S.length>150),E=.004,b=.003,r=new Map,v=new Uint8Array(A),y=(S,k,_)=>Math.abs(S)<5e4&&Math.abs(k)<5e4&&Math.abs(_)<5e4?((S+5e4)*100001+(k+5e4))*100001+(_+5e4):`${S},${k},${_}`,I=0;for(let S=0;S<g.length;S++)for(let k of g[S]){I++%1024||(yield),v[k]=1;let _=y(Math.floor(a[k*3]/E),Math.floor(a[k*3+1]/E),Math.floor(a[k*3+2]/E));r.has(_)||r.set(_,[]),r.get(_).push({id:k,garment:S})}for(let S=0;S<A;S++)if(l[S]&&!v[S]){I++%384||(yield);let k=a[S*3],_=a[S*3+1],L=a[S*3+2],F=Math.floor(k/E),D=Math.floor(_/E),z=Math.floor(L/E),N=-1,P=b*b;for(let H=-1;H<=1;H++)for(let G=-1;G<=1;G++)for(let U=-1;U<=1;U++)for(let W of r.get(y(F+H,D+G,z+U))||[]){let V=W.id*3,j=k-a[V],O=_-a[V+1],X=L-a[V+2],re=j*j+O*O+X*X;re<P&&(P=re,N=W.garment)}N>=0&&g[N].push(S)}yield,nl(o),s.computeBoundingSphere(),o.boundingSphere=s.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let C=new Int8Array(A).fill(-1);g.forEach((S,k)=>{for(let _ of S)C[_]=k});let Q=this.line=a1(s,S=>C[S]>=0);s.index&&s.setIndex(Q.thin(s.index)),this.position=s.attributes.position,this.normal=s.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let R=[];for(let S of g){let k=1/0,_=-1/0,L=1/0;for(let W of S)k=Math.min(k,a[W*3]),_=Math.max(_,a[W*3]),L=Math.min(L,a[W*3+2]);let F=d.getMaxScaleOnAxis(),D=(_-k)*F,z=Math.max(5,Math.ceil(D/.09)+1),N=Math.max(5,Math.ceil((i((k+_)/2)-L)*F/.09)+1),P=[],H=new e.Vector3;for(let W=0;W<N;W++)for(let V=0;V<z;V++){let j=k+(_-k)*V/(z-1),O=W/(N-1);H.set(j,0,i(j)+(L-i(j))*O).applyMatrix4(d),P.push(...H.toArray())}let G=new Nc({nx:z,ny:N,positions:P,pins:[0,z-1]}),U=[];for(let W of S){I++%1024||(yield);let V=a[W*3],j=a[W*3+2],O=Math.max(0,Math.min(z-1.00001,(V-k)/(_-k)*(z-1))),X=Math.max(0,Math.min(N-1.00001,(i(V)-j)/(i(V)-L)*(N-1))),re=Math.floor(O),ee=Math.floor(X),ce=O-re,te=X-ee,$=[ee*z+re,ee*z+re+1,(ee+1)*z+re,(ee+1)*z+re+1],Z=[(1-ce)*(1-te),ce*(1-te),(1-ce)*te,ce*te],pe=(i(V)-j)*F,ue=Math.min(1,Math.max(0,(pe-.03)/.09));U.push({id:W,keys:$,weights:Z,blend:ue})}this.garments.push({patch:G,binding:U,normal:f}),R.push({ids:S,w:(_-k)*F,x:(k+_)/2,at:W=>[(a[W*3]-k)*F,(i(a[W*3])-a[W*3+2])*F]})}yield;let T=e1(A,R.sort((S,k)=>S.x-k.x),s.index?.array),M=R.map(S=>{let k=Math.ceil(S.w*100)+1,_=new Float64Array(k),L=new Uint16Array(k);for(let F of S.ids)if(T[F*4+1]<900){let z=Math.min(k-1,Math.floor(T[F*4]/100));_[z]+=T[F*4+2],L[z]++}return F=>{let D=F*100-.5,z=Math.floor(D),N=P=>{for(let H=0;H<9;H++)for(let G of[P-H,P+H])if(G>=0&&G<k&&L[G])return _[G]/L[G];return 0};return N(z)+(N(z+1)-N(z))*(D-z)}});for(let S of Q.strays){let k=-1,_=null,L=.1;R.forEach((F,D)=>{let z=F.at(S),N=Math.max(-z[0],z[0]-F.w,0);(N<L||N===L&&k>=0&&F.w<R[k].w)&&(L=N,k=D,_=[Math.min(F.w,Math.max(0,z[0])),Math.max(0,z[1])])}),k>=0&&(T[S*4]=_[0]*1e4,T[S*4+1]=_[1]*1e4,T[S*4+2]=M[k](_[0]),T[S*4+3]=k+2)}s.setAttribute("aCloth",new e.BufferAttribute(T,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((S,k)=>S+k.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let s;try{s=new Worker(o.url,{type:"module"})}catch(f){console.warn("cloth worker unavailable, solving on the main thread",f);return}let c=this.mesh.geometry,a=c.index?Int32Array.from(c.index.array):Int32Array.from({length:this.position.count},(f,i)=>i);s.onmessage=f=>{let i=f.data;if(i.type==="ready"){this.affected=i.affected,this.normal.array.set(i.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(i.type==="result"){let l=new Float32Array(i.data),m=this.affected.length*6;if(!this.to)this.from=new Float32Array(m),this.to=new Float32Array(m),this.from.set(l);else{let p=this.from,w=this.to,B=this.alpha;for(let g=0;g<m;g++)p[g]+=(w[g]-p[g])*B}let u=performance.now(),x=this.lastResultAt?(u-this.lastResultAt)/1e3:0;this.lastResultAt=u,this.to.set(l),this.alpha=0,this.blendDt=Math.max(i.dt||0,Math.min(x,.25),.001),this.buffer=i.data,this.inFlight=!1,this.lastMaxStretch=i.maxStretch}},s.onerror=f=>{console.warn("cloth worker failed, solving on the main thread",f.message||f),this.worker=null,this.workerReady=!1,this.inFlight=!1};let A=Float32Array.from(this.rest),d=ax(this),h=[a.buffer,A.buffer];for(let f of d)h.push(f.keys.buffer,f.weights.buffer,f.blend.buffer,f.ids.buffer);s.postMessage({type:"init",rest:A,index:a,garments:d,dir:o.dir,top:o.top},h),this.worker=s,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){if(this.pendingDt=Math.min(this.pendingDt+o,sx),this.workerReady&&!this.inFlight){let[a,A]=this.cfg.state(),d=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:a,adv:A,buffer:d},d?[d]:[]),this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),this.seen&&!this.seen())return;let a=this.from,A=this.to,d=this.alpha,h=this.position.array,f=this.normal.array,i=this.affected;for(let l=0;l<i.length;l++){let m=i[l]*3,u=l*6;h[m]=a[u]+(A[u]-a[u])*d,h[m+1]=a[u+1]+(A[u+1]-a[u+1])*d,h[m+2]=a[u+2]+(A[u+2]-a[u+2])*d;let x=a[u+3]+(A[u+3]-a[u+3])*d,p=a[u+4]+(A[u+4]-a[u+4])*d,w=a[u+5]+(A[u+5]-a[u+5])*d,B=Math.sqrt(x*x+p*p+w*w)||1;f[m]=x/B,f[m+1]=p/B,f[m+2]=w/B}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let s=this.position.array,c=this.normal.array;for(let{patch:a,binding:A}of this.garments){a.step(o,t);for(let{id:d,keys:h,weights:f,blend:i}of A)for(let l=0;l<3;l++){let m=0;for(let u=0;u<4;u++)m+=(a.x[h[u]*3+l]-a.rest[h[u]*3+l])*f[u];s[d*3+l]=this.rest[d*3+l]+m*i,c[d*3+l]=this.restNormal[d*3+l]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals()}}}function Km({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let s={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new Y(.9207,.3903,0)}},c=e;function a(w,B){let g=Math.sin(w*127.1+B*311.7)*43758.5453;return g-Math.floor(g)}let A=new Float64Array(256*6).fill(NaN);function d(w,B,g){A[w]=B,A[w+1]=g,A[w+2]=a(B,g),A[w+3]=a(B+1,g),A[w+4]=a(B,g+1),A[w+5]=a(B+1,g+1)}function h(w,B){let g=Math.floor(w),E=Math.floor(B),b=w-g,r=B-E;b=b*b*(3-2*b),r=r*r*(3-2*r);let v=((E&15)*16+(g&15))*6;(A[v]!==g||A[v+1]!==E)&&d(v,g,E);let y=A[v+2],I=A[v+3],C=A[v+4],Q=A[v+5];return(y*(1-b)+I*b)*(1-r)+(C*(1-b)+Q*b)*r}let f=Xf.toHalfFloat;function i(){let w=0,B=0;for(;w===0;)w=Math.random();for(;B===0;)B=Math.random();return Math.sqrt(-2*Math.log(w))*Math.cos(2*Math.PI*B)}let l={x:NaN,y:NaN,z:NaN},m={dir:new Le(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(w){let g=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*w+g*Math.sqrt(w)*i(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*w,s.spd.value=this.U,s.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(w,B,g,E){return l.x=w,l.y=B,l.z=g,this.atPoint(l,E)},atPoint({x:w,y:B,z:g},E){let b=this.dir,r=w*b.x+g*b.y-this.adv,v=-w*b.y+g*b.x,y=h(r*.04,v*.1),I=h(r*.17+7.3,v*.24-3.1),C=.45+1*y+.35*(I-.5),Q=.55+.45*Math.min(Math.max((B-c+.4)/5,0),1),R=this.U*C*Q,T=(I-.5)*.45,M=Math.cos(T),S=Math.sin(T);return E.x=R*(b.x*M-b.y*S),E.y=R*(b.x*S+b.y*M),E}},u={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,tmp:new Le,uMin:{value:new Le},uSize:{value:new Le(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(w){this.box=w;let B=this.W*this.H;this.d=new Float32Array(B*2),this.v=new Float32Array(B*2),this.w0=new Float32Array(B);for(let g=0;g<this.H;g++)for(let E=0;E<this.W;E++)this.w0[g*this.W+E]=2*Math.PI*(1.15+.09*(h(E*.11,g*.13)-.5));this.data=new Uint16Array(B*4),this.tex=new qo(this.data,this.W,this.H,Ro,$o),this.tex.minFilter=this.tex.magFilter=Ut,this.tex.wrapS=this.tex.wrapT=Ln,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(w.min.x,w.min.z),this.uSize.value.set(w.max.x-w.min.x,w.max.z-w.min.z)},step(w){if(!this.box)return;let{W:B,H:g,d:E,v:b,w0:r,data:v,tmp:y}=this,I=this.uSize.value.x/B,C=this.uSize.value.y/g,Q=this.uMin.value.x,R=this.uMin.value.y,T=.38,M=.7,S=.16,k=3;l.y=c+.4;for(let _=0;_<g;_++){l.z=R+(_+.5)*C;for(let L=0;L<B;L++){let F=_*B+L,D=F*2;l.x=Q+(L+.5)*I,m.atPoint(l,y);let z=Math.sqrt(y.x*y.x+y.y*y.y),N=r[F],P=L>0?D-2:D,H=L<B-1?D+2:D,G=_>0?D-2*B:D,U=_<g-1?D+2*B:D,W=E[P]+E[H]+E[G]+E[U]-4*E[D],V=E[P+1]+E[H+1]+E[G+1]+E[U+1]-4*E[D+1],j=M*z*y.x-N*N*E[D]-2*T*N*b[D]+k*W,O=M*z*y.y-N*N*E[D+1]-2*T*N*b[D+1]+k*V;b[D]+=j*w,b[D+1]+=O*w,E[D]+=b[D]*w,E[D+1]+=b[D+1]*w;let X=Math.sqrt(E[D]*E[D]+E[D+1]*E[D+1]);X>S&&(E[D]*=S/X,E[D+1]*=S/X),v[F*4]=f(E[D]),v[F*4+1]=f(E[D+1]),v[F*4+2]=f(z)}}this.tex.needsUpdate=!0}},x=new Le,p=Vm(Je,(w,B,g)=>(m.at(w,B,g,x),[x.x,x.y]),n?null:{url:t,dir:m.dir.toArray(),top:c,state:()=>[m.U,m.adv]});return{WIND:s,Wind:m,Grass:u,Cloth:p}}function Ym({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),s=n&&n.querySelector(".pct"),c=-1,a=0,A=0,d=0,h="loading",f=m=>{if(!Number.isFinite(m))return;a=Math.max(a,Math.min(1,m));let u=a===1?100:Math.min(99,Math.round(a*100));u!==c&&(c=u,n?.report?.(u),o&&(o.style.transform="scaleX("+u/100+")"),s&&(s.textContent=u+"%"),n&&n.setAttribute("aria-valuenow",String(u)))},i=m=>{Number.isFinite(m)&&(A=Math.max(A,m),f(A))},l=m=>{clearInterval(d),d=setInterval(()=>{if(a>=m-5e-4){clearInterval(d);return}f(Math.max(A,a+(m-a)*.08))},120)};return f(.02),e(m=>{if(m.type==="progress"&&m.total)i(.02+.43*Math.min(1,m.loaded/m.total));else if(m.type==="stage"){let u={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[m.stage];u&&typeof m.frac=="number"?(clearInterval(d),i(u[0]+(u[1]-u[0])*Math.min(1,m.frac))):u&&(i(u[0]),l(m.stage==="warming"?.855:u[1]))}else m.type==="ready"&&(clearInterval(d),i(1))}),addEventListener("message",m=>{m.origin!==location.origin||m.source!==window.parent||!m.data||h==="done"||m.data.isola==="progress"&&typeof m.data.f=="number"&&i(Math.min(.99,m.data.f))}),{ready(){h!=="done"&&(h="done",clearInterval(d),t())},get state(){return h}}}var ix=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),jm=e=>Math.atan2(Math.sin(e),Math.cos(e)),Jm=1.9;function Xm({camera:e,canvas:t,FLY:n,moving:o,groundY:s,trunk:c,onChange:a,enabled:A}){let d={eye:.62,yawOff:null,pitch:.035},h=()=>{if(d.yawOff!==null)return d.yawOff;let z=Math.min(1,Math.max(0,(innerWidth/innerHeight-1)/1.4));return-2.65+.3*z*z*(3-2*z)},f=null,i=[],l="free",m=null,u=new hA,x=new Le,p=new Y;function w(z){z.updateWorldMatrix(!0,!1);let N=z.geometry;N.boundingBox||N.computeBoundingBox();let P=N.boundingBox.clone(),H=N.attributes.position,G=-1/0,U=new Y,W=(P.max.x-P.min.x)*.2,V=(P.min.z+P.max.z)/2;if(H&&H.array)for(let re=0;re<H.count;re++)U.fromBufferAttribute(H,re),Math.abs(U.x)<W&&U.z>V&&U.y>G&&(G=U.y);Number.isFinite(G)||(G=P.min.y+(P.max.y-P.min.y)*.4);let j=z.matrixWorld.clone(),O=new Y(0,G,V+(P.max.z-V)*.15).applyMatrix4(j),X=new Y().setFromMatrixColumn(j,2);X.y=0,X.normalize(),f={mat:j,inv:j.clone().invert(),bb:P,seat:O,fwd:X}}function B(z,N=0){z.updateWorldMatrix(!0,!1);let P=z.geometry;P.boundingBox||P.computeBoundingBox();let H=P.boundingBox.clone();N&&H.expandByScalar(-N),i.push({inv:z.matrixWorld.clone().invert(),bb:H})}let g=new Y,E=new Y,b=new pt,r=new mi,v=new Y;function y(z,N,P,H,G){if(g.copy(P.origin).applyMatrix4(z),E.copy(P.direction).transformDirection(z),b.copy(N),H){let U=new Y().setFromMatrixColumn(G,0).length(),W=new Y().setFromMatrixColumn(G,1).length(),V=new Y().setFromMatrixColumn(G,2).length();b.min.x-=H/U,b.max.x+=H/U,b.min.y-=H/W,b.max.y+=H/W,b.min.z-=H/V,b.max.z+=H/V}return r.set(g,E),r.intersectBox(b,v)?v.applyMatrix4(z.clone().invert()).distanceTo(P.origin):1/0}function I(z,N,P){if(!f||!A())return!1;let H=t.getBoundingClientRect();x.set((z-H.left)/H.width*2-1,-((N-H.top)/H.height)*2+1),e.updateMatrixWorld(),u.setFromCamera(x,e);let G=u.ray,U=f.seat.distanceTo(G.origin),W=H.height/2/Math.tan(e.fov*Math.PI/360),V=Math.max(.05,(P?14:4)*U/W),j=y(f.inv,f.bb,G,V,f.mat);if(!Number.isFinite(j))return!1;for(let O of i)if(y(O.inv,O.bb,G,0,null)<j-.3)return!1;if(c()){let O=c(),X=G.origin.x-O.x,re=G.origin.z-O.z,ee=G.direction.x,ce=G.direction.z,te=ee*ee+ce*ce,$=2*(X*ee+re*ce),Z=X*X+re*re-.6*.6,pe=$*$-4*te*Z;if(te>1e-9&&pe>0){let ue=(-$-Math.sqrt(pe))/(2*te);if(ue>0&&ue<j-.3&&G.origin.y+G.direction.y*ue<O.top)return!1}}return!0}function C(){return{pos:f.seat.clone().add(p.set(0,d.eye,0)),yaw:jm(Math.atan2(-f.fwd.x,-f.fwd.z)+h()),pitch:d.pitch}}function Q(){let z=p.set(-Math.sin(n.yaw),0,-Math.cos(n.yaw)),N=f.seat.clone().applyMatrix4(f.inv),P=z.clone().transformDirection(f.inv),H=new Y;f.mat.decompose(new Y,new $t,H);let G=1/0;for(let V of["x","z"])Math.abs(P[V])>1e-6&&(G=Math.min(G,((P[V]>0?f.bb.max[V]+Jm/H[V]:f.bb.min[V]-Jm/H[V])-N[V])/P[V]));let U=N.addScaledVector(P,G).applyMatrix4(f.mat).addScaledVector(z,.35),W=c();if(W){let V=U.x-W.x,j=U.z-W.z,O=Math.hypot(V,j);if(O<W.r+.2){let X=(W.r+.2)/Math.max(O,.001);U.x=W.x+V*X,U.z=W.z+j*X}}return U.y=Math.max(1.2,s(U.x,U.z)+1.8),{pos:U,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}function R(z,N,P){m={from:{pos:e.position.clone(),yaw:n.yaw,pitch:n.pitch},to:z,t:0,T:N,next:P,lift:P==="seated"?Math.min(3,e.position.distanceTo(z.pos)*.06):0}}function T(z){if(!f||l==="in"||l==="seated")return;let N=C(),P=e.position.distanceTo(N.pos);l="in",a(!0),R(N,z?0:Math.min(4.2,1.5+P/45),"seated"),z&&S(0)}function M(){l!=="seated"&&l!=="in"||(l="out",a(!1),R(Q(),1,"free"))}function S(z){if(l!=="free"){if((l==="seated"||l==="in")&&o()&&M(),n.vel.set(0,0,0),m){m.t+=z;let N=m.T>0?ix(m.t/m.T):1,P=m.from,H=m.to;e.position.lerpVectors(P.pos,H.pos,N),e.position.y+=m.lift*Math.sin(Math.PI*N),n.yaw=P.yaw+jm(H.yaw-P.yaw)*N,n.pitch=P.pitch+(H.pitch-P.pitch)*N,n.lookX=n.lookY=0,e.rotation.set(n.pitch,n.yaw,0,"YXZ"),N>=1&&(l=m.next,m=null);return}l==="seated"&&(e.position.copy(C().pos),n.pitch=Math.max(-.2,Math.min(.55,n.pitch)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let k=null,_=0,L=0,F=!1;t.addEventListener("pointerdown",z=>{z.isPrimary&&z.button===0&&(k={id:z.pointerId,x:z.clientX,y:z.clientY,t:performance.now()})}),addEventListener("pointerup",z=>{let N=k;if(k=null,!N||z.pointerId!==N.id)return;let P=z.pointerType!=="mouse",H=P?12:6;Math.hypot(z.clientX-N.x,z.clientY-N.y)>H||performance.now()-N.t>600||l==="free"&&I(z.clientX,z.clientY,P)&&T(!1)}),t.addEventListener("pointermove",z=>{if(z.pointerType!=="mouse"||z.buttons){F&&D(!1);return}let N=z.clientX,P=z.clientY,H=()=>{_=performance.now(),D(l==="free"&&I(N,P,!1))};clearTimeout(L),performance.now()-_>60?H():L=setTimeout(H,60)}),t.addEventListener("pointerleave",()=>D(!1));function D(z){z!==F&&(F=z,document.body.classList.toggle("over-bench",z))}return{addBench:w,addOccluder:B,tick:S,sit:T,stand:M,holds:()=>l!=="free",release(){l!=="free"&&(l="free",m=null,a(!1))},get state(){return l},get info(){return f&&{seat:f.seat.toArray(),fwd:f.fwd.toArray(),ground:s(f.seat.x,f.seat.z)}},LOOK:d}}function $m(e,t){let n=e.matrixWorld.clone().invert(),o=new nt,s=Si(n),c=new ko,a=new pt,A=new Y,d=new Y,h=[],f=new WeakMap;function i(p){if(!p.isPerspectiveCamera||p.isArrayCamera||!e.visible)return 0;p.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,p.matrixWorld),A.setFromMatrixPosition(o);let w=A.z>t.z[1]?1:A.z<t.z[0]?-1:0;if(!w||A.y<.2||A.y>3.2)return 0;let B=t.z[w>0?1:0];if(Math.abs(A.z-B)>5)return 0;o.multiply(p.projectionMatrixInverse);for(let g=0;g<4;g++)if(d.set(g&1?1:-1,g&2?1:-1,-1).applyMatrix4(o),(d.z-B)*w<.1||(d.sub(A),d.z*w>=0)||(d.multiplyScalar((B-.4*w-A.z)/d.z).add(A),!(d.x>t.x[0]+.6&&d.x<t.x[1]-.6&&d.y>-.35&&d.y<3.3)))return 0;return w}function l(p){p?.visible&&(p.visible=!1,h.push(p))}function m(p,w){if(!p.visible||p.castShadow||!p.geometry.boundingBox)return;let B=f.get(p);B||(p.updateWorldMatrix(!0,!1),B=p.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,p.matrixWorld)),f.set(p,B)),(w>0?B.max.z<t.z[1]-1.5:B.min.z>t.z[0]+1.5)&&l(p)}function u(p,w,B,g,E){let b=i(p);if(b){if(l(w),E){o.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse).multiply(e.matrixWorld),c.setFromProjectionMatrix(o);let r=t.z[b>0?1:0],v=(y,I)=>{!y.visible||!y.geometry.boundingBox||(a.copy(s.local(y,I)),b>0?a.min.z=Math.max(a.min.z,r-.45):a.max.z=Math.min(a.max.z,r+.45),(a.isEmpty()||!c.intersectsBox(a))&&s.omit(y))};for(let{mesh:y,drift:I}of E)v(y,I);for(let y of B)v(y.mesh,1.05);for(let y of g)for(let I of y.meshes)v(I,1.05);return}for(let r of B)m(r.mesh,b);for(let r of g)for(let v of r.meshes)m(v,b)}}function x(){for(s.end();h.length;)h.pop().visible=!0}return{covered:i,begin:u,end:x}}var cx="6.0.21",lx="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function Zm(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var rp=typeof window>"u";function fx(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),s=n?parseInt(n[1],10):void 0,c=o?parseInt(o[1],10):void 0;return s!==void 0&&c!==void 0?s>=7&&c>s?c:s:s??c}var nr=(()=>{if(rp)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),s=t==="iPad"||t==="MacIntel"&&n>0,c=/android/i.test(e),a=fx(e,o||s);return{isIpad:s,isMobile:c||o||s,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:a}})(),ep=34962;function Ax(e,t,n){if(!n)return[t];let o="801621810",s="8016218135",c="80162181161",a=nr?.isIpad?[["a7",c,12],["a8",s,15],["a8x",s,15],["a9",s,15],["a9x",s,15],["a10",s,15],["a10x",s,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",c,12],["a8",s,12],["a9",s,15],["a10",s,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(nr?.iOSVersion!==void 0&&nr.iOSVersion>=14)){let A=mx(e);if(A==="80162181255")a=a.filter(([,,d])=>d>=14);else{let d=a.filter(([,h])=>h===A);d.length&&(a=d)}}return a=hx(a,nr?.iOSVersion,!!nr?.isIpad),a.map(([A])=>`apple ${A} gpu`)}var ux=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function dx(e,t){let n=ux.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function hx(e,t,n){if(!t)return e;let o=dx(t,n);return o?e.filter(([s])=>{if(s.startsWith("m"))return!0;let c=/^a(\d+)/.exec(s);return c?parseInt(c[1],10)>=o:!0}):e}function mx(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let s=e.createBuffer();e.bindBuffer(ep,s),e.bufferData(ep,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let c=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(c,3,5126,!1,0,0),e.enableVertexAttribArray(c),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let a=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,a),e.deleteProgram(o),e.deleteBuffer(s),a.join("")}function px(e,t,n){return t==="apple gpu"?Ax(e,t,n):[t]}function ei(e){"@babel/helpers - typeof";return ei=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},ei(e)}function gx(e,t){if(ei(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(ei(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function vx(e){var t=gx(e,"string");return ei(t)=="symbol"?t:t+""}function xx(e,t,n){return(t=vx(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var tp=class extends Error{constructor(...e){super(...e),xx(this,"name","OutdatedBenchmarksError")}};function yx(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var Gl=[],op=[];function wx(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,s=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(s-1);)o--,s--;let c=0;for(;c<o&&e.charCodeAt(c)===t.charCodeAt(c);)c++;if(o-=c,s-=c,o===0)return s;let a,A=0,d,h,f=0,i=0;for(;f<o;)op[f]=e.charCodeAt(c+f),Gl[f]=++f;for(;i<s;)for(a=t.charCodeAt(c+i),d=i++,A=i,f=0;f<o;f++)h=a===op[f]?d:d+1,d=Gl[f],A=Gl[f]=d>A?h>A?A+1:h:h>d?d+1:h;return A}function Ex(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function bx(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function Bx(e){return e!=null}var ap=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:s=!1,benchmarksURL:c=`https://unpkg.com/@pmndrs/detect-gpu@${cx}/dist/benchmarks`}={})=>{let a={},A=!1;if(rp)return{tier:0,type:"SSR"};let{isIpad:d=!!nr?.isIpad,isMobile:h=!!nr?.isMobile,screenSize:f=window.screen,loadBenchmarks:i=async r=>{let[v,...y]=await fetch(`${c}/${r}`).then(I=>I.json());if(parseInt(v.split(".")[0],10)<4)throw new tp("Detect GPU benchmark data is out of date. Please update to version 4x");return y}}=n,{renderer:l}=n,m=r=>{let v=h?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let y of v)if(r.includes(y))return y};async function u(r){let v=m(r);if(!v)return;let y=`${h?"m":"d"}-${v}${d?"-ipad":""}.json`,I=a[y]=a[y]??i(y),C;try{C=await I}catch(P){if(P instanceof tp)throw P;A=!0;return}let Q=yx(r),R=C.filter(([,P])=>P===Q);R.length||(R=C.filter(([P])=>P.includes(r)));let T=R.length;if(T===0)return;let M=Ex(r),[S,,,,k]=T>1?R.map(P=>[P,wx(M,P[2])]).sort(([,P],[,H])=>P-H)[0][0]:R[0],_=Number.MAX_VALUE,L,{devicePixelRatio:F}=window,D=f.width*F*f.height*F;for(let P of k){let[H,G]=P,U=H*G,W=Math.abs(D-U);W<_&&(_=W,L=P)}if(!L)return;let[,,z,N]=L;return[_,z,S,N]}let x=(r,v,y,I,C)=>({device:C,fps:I,gpu:y,isMobile:h,tier:r,type:v}),p,w="";if(l)l=Zm(l),p=[l];else{let r=o||bx(nr?.isSafari12,s);if(!r)return x(0,"WEBGL_UNSUPPORTED");let v=nr?.isFirefox?null:r.getExtension("WEBGL_debug_renderer_info");if(l=v?r.getParameter(v.UNMASKED_RENDERER_WEBGL):r.getParameter(r.RENDERER),!l)return x(1,"FALLBACK");w=l,l=Zm(l),p=px(r,l,h)}if(!h&&l==="apple gpu")return x(np(60,t),"BENCHMARK","apple m-series",60);let B=(await Promise.all(p.map(u))).filter(Bx).sort(([r=Number.MAX_VALUE,v],[y=Number.MAX_VALUE,I])=>r===y?v-I:r-y);if(!B.length){let r=l.replace(/,/g,""),v=lx.find(y=>r.includes(y));return v?x(0,"BLOCKLISTED",v):A?x(1,"BENCHMARK_FETCH_FAILED",`${l} (${w})`):x(1,"FALLBACK",`${l} (${w})`)}let[,g,E,b]=B[0];return g===-1?x(0,"BLOCKLISTED",E,g,b):x(np(g,h?e:t),"BENCHMARK",E,g,b)};function np(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var Ul=5e4,sp=e=>e.isInterleavedBufferAttribute?e.data:e,Wl=e=>{let t=e.getWorldScale(new Y);return Math.max(t.x,t.y,t.z)||1};function ip(e,t){let n=new Set;for(let s of t){for(let c of Object.values(s.geometry.attributes))n.add(sp(c));s.geometry.index&&n.add(s.geometry.index)}let o=[];return e.traverse(s=>{s.isMesh&&s.geometry&&Object.values(s.geometry.attributes).some(c=>n.has(sp(c)))&&o.push(s)}),o}function cp(e,t,{workerUrl:n,ratio:o=.2,error:s=.03,far:c=null,farOnly:a=[],keep:A=new Set}){return new Promise((d,h)=>{let f;try{f=new Worker(n,{type:"module"})}catch(p){h(p);return}let i=[],l=performance.now(),m=0,u=(p,w,B,g)=>{let E=p.geometry,b=E.index,r=E.attributes.position;if(!b||!b.array||!r||E.groups.length)return;let v=r.count,y=new Float32Array(v*3);for(let C=0;C<v;C++)y[C*3]=r.getX(C),y[C*3+1]=r.getY(C),y[C*3+2]=r.getZ(C);let I=new Uint32Array(b.array);i.push({id:m,o:p,level:w,before:I.length/3,n:v}),f.postMessage({id:m++,index:I,positions:y,target:Math.max(3,Math.floor(I.length*B/3)*3),error:g/Wl(p),lock:w==="near"},[I.buffer,y.buffer])};for(let p of e)u(p,"near",p.userData.lightenRatio||o,p.userData.lightenError||s),c&&u(p,"far",c.ratio,c.error);if(c)for(let p of a)u(p,"far",c.ratio,c.error);if(!i.length){f.terminate(),d([]);return}let x=new Map;f.onerror=p=>{f.terminate(),h(p.error||new Error(p.message))},f.onmessage=({data:{id:p,index:w}})=>{if(x.set(p,w),x.size<i.length)return;f.terminate();for(let E of t)E.geometry.dispose();let B=new Map;for(let E of i){let b=x.get(E.id),r=new Ue(E.n<=65536?new Uint16Array(b):b,1),v=E.o.userData.lod||(E.o.userData.lod={near:E.o.geometry.index,far:null,on:"near"});E.level==="near"?(E.o.geometry.setIndex(r),v.near=r):v.far=r;let y=B.get(E.o)||B.set(E.o,[E.o.name,E.before,E.before,E.before]).get(E.o);y[E.level==="near"?2:3]=b.length/3}for(let E of t)A.has(E.geometry)||Ra(E,new Set);let g=[...B.values()];g.forEach(E=>E.push(Math.round(performance.now()-l))),d(g)}})}function lp(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,s=new Float32Array(o*3);for(let c=0;c<o;c++)s[c*3]=n.getX(c),s[c*3+1]=n.getY(c),s[c*3+2]=n.getZ(c);return{o:t,positions:s,index:new Uint32Array(t.geometry.index.array),n:o,scale:Wl(t)}})}function fp(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:s=null}){return new Promise((c,a)=>{let A;try{A=new Worker(t,{type:"module"})}catch(l){a(l);return}let d=performance.now(),h=new Map,f=[];for(let l of e)if(l.before=l.index.length/3,f.push({j:l,ratio:n,error:o}),s)for(let m of s.errors)f.push({j:l,ratio:0,error:m,fine:!0});let i=f.length;if(!i){A.terminate(),c([]);return}A.onerror=l=>{A.terminate(),a(l.error||new Error(l.message))},A.onmessage=({data:{id:l,index:m}})=>{let{j:u,error:x,fine:p}=f[l],w=new Ue(u.n<=65536?new Uint16Array(m):m,1),B=h.get(u)||h.set(u,[u.o.name,u.before,0]).get(u),g=u.o.userData.lod||(u.o.userData.lod={near:u.o.geometry.index,far:null,on:"near"});if(p?((B.fine||={})[x]=m.length/3,m.length<g.near.count/2&&((g.fine||=[]).push({error:x,index:w}),g.fine.sort((E,b)=>E.error-b.error))):(g.far=w,B[2]=m.length/3),--i===0){if(A.terminate(),s)for(let{o:b}of e){let{near:r,fine:v}=b.userData.lod;v&&Ix(b,s.moving.includes(b)?v.at(-1).index:r)}let E=[...h.values()];E.forEach(b=>b.push(Math.round(performance.now()-d))),c(E)}},f.forEach(({j:l,ratio:m,error:u},x)=>{let p=f[x+1]?.j!==l,w=p?l.index:l.index.slice(),B=p?l.positions:l.positions.slice();A.postMessage({id:x,index:w,positions:B,target:Math.max(3,Math.floor(l.before*m)*3),error:u/l.scale,lock:!1},[w.buffer,B.buffer]),p&&(l.index=l.positions=null)})})}function Ol(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,s=c=>{let a=new Float32Array(o*c.itemSize);for(let A=0,d=0;A<o;A++)for(let h=0;h<c.itemSize;h++)a[d++]=c.getComponent(A,h);return a};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:s(n.attributes.position),scale:Wl(t),attributes:Object.keys(n.attributes).filter(c=>c!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(c)).map(c=>({name:c,size:n.attributes[c].itemSize,array:s(n.attributes[c])}))}})}function ql(e,t=3e3,n=()=>!1){let o=new Map,s=[];return e.traverse(c=>{c.isMesh&&o.set(c.geometry,(o.get(c.geometry)||0)+1)}),e.traverse(c=>{let a=c.geometry;!c.isMesh||!c.frustumCulled||/grass/.test(c.name)||c.isSkinnedMesh||c.isInstancedMesh||c.isBatchedMesh||a.isInstancedBufferGeometry||Array.isArray(c.material)||!a.index||(c.userData.lod?.near||a.index).count<t*3||a.groups.length||a.morphAttributes.position||a.drawRange.start||a.drawRange.count!==1/0||c.onBeforeRender!==Ca.prototype.onBeforeRender||o.get(a)>1||a.userData.dynamic||c.userData.dynamic||c.userData.lod?.fine||Object.values(a.attributes).some(A=>A.isInstancedBufferAttribute||A.usage===hi)||n(c)||s.push(c)}),s}function Ap(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((s,c)=>{if(!e.length){s([]);return}let a;try{a=new Worker(t,{type:"module"})}catch(i){c(i);return}let A=[],d=performance.now(),h=0,f=()=>{let{o:i,index:l,positions:m,attributes:u,scale:x}=e[h];a.postMessage({mesh:{index:l,positions:m,attributes:u,scale:x,errors:n,keep:i.userData.keepThin??.5}})};a.onerror=i=>{a.terminate(),c(i.error||new Error(i.message))},a.onmessage=({data:i})=>{let l=e[h],m=l.o.userData.lod||={near:l.o.geometry.index,far:null,on:"near"},u=m.near.count,x=[l.o.name,l.index.length/3,u/3];i.forEach((p,w)=>{p.length>u/1.5||(u=p.length,x.push(u/3),(m.fine||=[]).push({error:n[w],index:new Ue(l.n<=65536?new Uint16Array(p):p,1)}))}),A.push(x),o(l),l.index=l.positions=l.attributes=null,++h<e.length?f():(a.terminate(),A.ms=Math.round(performance.now()-d),s(A))},f()})}function Ix(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function ia({at:e=80,back:t=65}){let n=[],o=new Y,s=new Y;function c(l){l.geometry.boundingSphere||l.geometry.computeBoundingSphere(),n.push(l)}let a=!1;function A(l){a=!1;for(let m of n){let u=m.userData.lod;if(!u||!u.far)continue;o.copy(m.geometry.boundingSphere.center).applyMatrix4(m.matrixWorld),m.getWorldScale(s);let x=o.distanceTo(l.position)-m.geometry.boundingSphere.radius*Math.max(s.x,s.y,s.z);u.on==="near"&&x>e?(m.geometry.setIndex(u.far),u.on="far",a=!0):u.on==="far"&&x<t&&(m.geometry.setIndex(u.near),u.on="near",a=!0)}}function d(l){return A(l),a}function h(){for(let l of n){let m=l.userData.lod;m&&m.far&&m.on==="near"&&l.geometry.setIndex(m.far)}}function f(){for(let l of n){let m=l.userData.lod;if(m&&m.far&&m.on==="near"){let u=m.drawn||m.near;l.geometry.index!==u&&l.geometry.setIndex(u)}}}function i(l,m,u=1/3){for(let x of n){let p=x.userData.lod;if(!p.fine)continue;o.copy(x.geometry.boundingSphere.center).applyMatrix4(x.matrixWorld),x.getWorldScale(s);let w=o.distanceTo(l.position)-x.geometry.boundingSphere.radius*Math.max(s.x,s.y,s.z),B=p.on==="far"?p.far:p.near;for(let{error:g,index:E}of p.fine)E.count<B.count&&w>(p.drawn===E?.9:1)*g*m/u&&(B=E);p.drawn=B,x.geometry.index!==B&&x.geometry.setIndex(B)}}return{add:c,update:d,meshes:n,mirror:h,main:f,eye:i}}var sr=typeof WebAssembly=="object"&&h0.supported,ma=sr?h0:zo;sr||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var Tn="v626",ln="v399",Cp,Cx=new Promise(e=>{Cp=e}),ht=new URLSearchParams(location.search).has("dev");ht&&document.body.classList.add("dev");var Sp=Promise.resolve(xd).then(u1),Ze=new URLSearchParams(location.search),va=matchMedia("(hover: none) and (pointer: coarse)").matches,dt={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0,treePrune:Dc.includes(Ze.get("treeprune"))?Ze.get("treeprune"):Tm};window.KNOBS=dt;dt.slim=EA;var je=(()=>{try{return new tA({powerPreference:va?"high-performance":"default",antialias:Ze.has("aa"),preserveDrawingBuffer:Ze.has("capture")})}catch(e){throw tr("This browser could not start WebGL 2 for the island."),e}})(),{WORLD_URL:Mp,GLB_URL:Qp,GLB_ABS:Zl,GLB_BYTES:hp,MEADOW_URL:Sx,MEADOW_ABS:Rp,MEADOW_SOURCE:uf,MEADOW_REST_URL:Mx,MEADOW_REST_ABS:kp}=LA(Ze,ht,va&&sr);window.WORLD_URL=Mp;pA(je,{size:va?512:1024});var $c=Ym({onReport:bd,onEnd:()=>{dn.readyAt||(dn.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),uc?1800:300)}}),Qx=performance.now(),Tp=(async()=>{let e=uc?await Bd(Zl,Tn,hp):null;return Qi({url:Qp,abs:Zl,blob:e,size:hp,cache:!Mp&&!ht&&!e?"background":!1},(t,n)=>no({type:"progress",loaded:t,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),tr("The island could not load."),null));vh(je);je.shadowMap.enabled=!0;je.shadowMap.type=Mf;var rr=!va&&!Ze.get("tier")&&!Ze.has("capture")?await ap({glContext:je.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,df=!!(rr&&rr.type==="BENCHMARK"&&rr.tier<=1),Rx=df||!sr;sr||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");rr&&console.info(`gpu: ${rr.gpu||"?"} rank ${rr.tier} (${rr.type})${rr.fps?" (~"+rr.fps+" fps in the table)":""}${df?" - the light tier":""}`);var Dp=!1,mn=hm({renderer:je,q:Ze,touchFirst:va,dev:ht,knobs:dt,mirrorTarget:()=>Dn&&Dn.getRenderTarget(),onDprChange:()=>{Dp&&un.resize()},light:Rx,hooks:{samples:e=>{let t=un.samples;return un.setSamples(e),t},kuwHalf:e=>{let t=un.kuwaharaHalf;return un.setKuwaharaHalf(e),t},bladeNear:e=>{let t=Jc.value;return Jc.value=e,p0({near:e,far:wf.value,from:ii.value.x,to:ii.value.y,feet:Ef.value}),t}}}),qe=mn.memory,dn=mn.TIER;window.TIER=dn;window.applyDpr=mn.applyDpr;Object.assign(je.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});je.setDrawingBufferSize(innerWidth,innerHeight,mn.fitDpr(mn.dpr));addEventListener("resize",mn.requestResize);je.toneMapping=_f;je.outputColorSpace=mo;document.getElementById("app").appendChild(je.domElement);var Xe=new Sa;Ze.has("noorder")||ah(Je,je,Xe);var ef=null,Uo=rh(),kx=Yd(Xe,Zo,dt,e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:rf?.from(e.position)?rf:null},()=>Op,Uo,e=>dt.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>ef?.from(e.position)?ef:null);Xe.background=new ft("#8b95ab");Xe.fog=new oA("#98a0b2",900,3400);var zp={value:null},Zc={value:new Y(.84,.242,.485).normalize()},hf={value:1},pa=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+Tn)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);let t=await e.arrayBuffer(),o=new DataView(t).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o)).replace(/\0+$/,"")),c=(d,h)=>{let f=new Int16Array(t,h,d.count),i=new Float32Array(d.count);for(let l=0;l<d.count;l++)i[l]=f[l]/s.scale;return{N:d.N,x0:d.x0,z0:d.z0,cw:d.cw,ch:d.ch,h:i}},a=4+o,A=a+s.island.count*2;return{island:c(s.island,a),ground:c(s.ground,A),profile:s.profile}}).catch(e=>{throw tr("The island could not load."),e});ef=ch(pa.island);var da={...pa.profile,originalGround:pa.ground},Mo=Hu?Uu(pa.island,.02,{trunk:oa.trunk_base_world}):null,_p=da.offsets[we.nodes.house],Ve={state:"idle",pending:!1,door:null,load:()=>{}},Jt={value:1};for(let e of Object.values(Ac.views))for(let t of["eye","target"])e[t][1]+=_p;var ha=[],e0={value:new Nn().load("./interior-warm.webp?v="+ln)};qe&&(e0.value.userData.halved=!0);ha.push(e0.value);e0.value.colorSpace=mo;var t0=Ze.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,Tx=!qe&&(!t0||ht||Ze.has("capture")),ar=g1({scene:Xe,build:ln,phone:qe&&!(ht&&Ze.get("phonesky")==="0"),visibleSun:Zc,visibleSunOn:hf,billow:Tx,still:t0,halve:e=>{qe?Mi(e,1024):ht&&Ze.get("sky")==="half"&&Mi(e,1024)}});ha.push(ar.panoTex);ar.billowTex&&ha.push(ar.billowTex);zp.value=ar.panoTex;window.SKY=ar;var Lp=qm({canvas:je.domElement}),{camera:Ke,controls:mf,heroFov:Fp,HORIZON:Dx,applyHorizon:Hp,LOOKAT:pf,setCamMode:Np,restoreHero:gf,restoreDefault:Pp}=Lp,vf=e=>(...t)=>(ga.release(),e(...t));window.LOOKAT=vf(pf);window.restoreHero=vf(gf);window.restoreDefault=vf(Pp);var{COLLIDE:vo,groundY:lo,registerBox:mp,registerLine:zx,buildGroundGrid:_x,collideCamera:Gp}=um({camera:Ke,grid:pa.island}),xf=Lm({groundY:lo});window.COLLIDE=vo;window.groundY=lo;var hn=dm({camera:Ke,controls:mf,groundY:lo,locked:()=>Ve.pending,canvas:je.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),turnEl:document.getElementById("turn"),collideCamera:e=>{ga.holds()||Gp(e)},fov0:Fp(innerWidth/innerHeight),touchFirst:va,onHeroKey:()=>{ga.release(),gf()}});Lp.bindFly(hn);var{FLY:pn,MOVE:tf,fly:Up,walk:Wp}=hn;await new Promise(e=>setTimeout(e,0));var As=N1({scene:Xe,camera:Ke,groundY:lo,still:t0,lightTier:qe});window.LIFE=As;await new Promise(e=>setTimeout(e,0));var jc=U1({scene:Xe,camera:Ke,groundY:lo,obstacles:vo,still:t0,visitsAllowed:()=>!window.HOUSE_WALK?.walking&&!ao?.busy&&$c.state==="done"});window.SONGBIRD=jc;window.MOVE=tf;var ga=Xm({camera:Ke,canvas:je.domElement,FLY:pn,groundY:lo,trunk:()=>vo.trunk,moving:()=>hn.KEYS.w||hn.KEYS.a||hn.KEYS.s||hn.KEYS.d||!!(tf.f||tf.r),enabled:()=>$c.state==="done"&&pn.on&&!Ve.pending,onChange:e=>document.body.classList.toggle("seated",e)});ht&&(window.OPENING=$c,window.SEAT=ga);var la=[],ai=[],of=[],nf,Op=[],rf=null,fs=ia({at:38,back:32}),af=ia({at:54,back:51}),qp=ia(qe?{at:45,back:40}:{at:90,back:80}),Rn=qe&&sr&&!Ze.has("fulldetail")?[]:null,ti=qe&&sr&&!Ze.has("fulldetail"),fa=!qe&&sr&&!(ht&&Ze.get("mirrorlod")==="0")?[]:null,Lx=[.003,.01],sf=fa?ia({at:1/0,back:-1/0}):null,yf=qe&&!Ze.has("fullmeadow"),kn=[],Dn=null,si=null,Vp=qi(2.45,da),{WIND:Qo,Wind:ms,Grass:An,Cloth:Et}=Km({islandTop:Vp,clothWorkerUrl:new URL("./cloth-worker.js?v="+Tn,import.meta.url).href,syncCloth:Ze.has("syncCloth"),field:qe?[96,48]:[160,80]}),Kp=km({wind:()=>ms,collide:vo,treeDrop:da.offsets[we.nodes.tree],names:we.substrings,build:ln});await Kp.ready();var{Tree:kt,TREE_VOLUME:Pc,CROWN:Aa,LEAF_CUTOUT:Vl,LEAF_SHAPE_DECL:Kl,BARK_DECL:Fx,BARK_SHAPE:Hx,BARK_GIRTH:Nx,LEAF_SHAPE:pp,bleedLeafAtlas:gp,judgeTwigs:Px}=Kp,Gx=fetch("./tree-prune.bin?v="+ln).then(e=>e.ok?e.arrayBuffer():null).then(e=>e?Dm(e):null).catch(e=>(console.warn("tree-prune.bin did not load; the crown keeps its pasted shoots",e),null)),vp={value:new ft(.269,.1863,.1262)},hs=null,cn=hh(qe?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),wf={value:qe?.06:.25},ii={value:new Le(qe?6:5,qe?60:38)},Jc={value:qe?.3:1},Yp={value:qe?2.04:1e3},Ef={value:qe?.46:0};p0({near:Jc.value,far:wf.value,from:ii.value.x,to:ii.value.y,feet:Ef.value});var Vc=qe?mh({near:.6,far:.3,from:40,to:90}):null,Mr=qe?ia({at:80,back:65}):null,jp=qe?ia({at:1/0,back:-1/0}):null,oi=null;window.CROWN=Aa;var Qr={level:{value:.02}};Hd(Sp,Qr.level);var Gc=new pt,_t=Zc,Lt={map:{value:null},matrix:{value:new nt},size:{value:new Le(2048,2048)},on:{value:0},lite:{value:qe&&!Ze.has("fulldetail")&&!(ht&&Ze.get("shlite")==="0")?1:0}},Jp={value:0},Xc={value:1},bf={value:qe?.35:.25},ci={c:{value:new Y},h:{value:new Y(1,1,1)}},Bf=Sh(je,ci,{pairs:qe?7:10,reach:qe?4.2:5.4,thick:qe,sync:Ze.has("capture")});Ze.get("sward")==="0"&&(Gt.on=!1);ht&&(window.SWARD_AT=Bf);var fn={c:{value:new vt(0,0,1,0)},half:{value:new Le(0,0)},hc:{value:new vt(0,0,1,0)},hh:{value:new Le(0,0)}};function Ux(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],s=e.x+1.75,c=e.z+4.387,a=s*n[0]+c*n[1],A=s*o[0]+c*o[1],d=t.max.y-t.min.y,h=Math.min(1,Math.max(0,(e.y-t.min.y)/d)),f=(g,E,b)=>{let r=Math.min(1,Math.max(0,(b-g)/(E-g)));return r*r*(3-2*r)},i=a/6.87,l=A/4.63,m=g=>Math.min(1.2,Math.max(-1.2,g)),u=-.16*(1-i*i)*f(.45,1,h)+.045*Math.sin(i*5.1+1.3)*f(.4,.62,h),x=.055*h*(.6+.4*Math.sin(i*2.3+.7))*m(l),p=.04*h*(.6+.4*Math.sin(l*2.9+2.1))*m(i),w=o[0]*x+n[0]*p+.018*Math.sin(e.y*1.7+a*.9)*h,B=o[1]*x+n[1]*p+.018*Math.sin(e.y*1.3+A*1.1)*h;return new Y(w,u,B)}var Wx={value:br.points.slice(0,-1).map((e,t)=>new vt(...e,...br.points[t+1]))},Ox=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${Ls}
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
  const float ISLAND_TOP = ${Vp.toFixed(2)};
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
`,xp=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW;
`,qx=`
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
  #endif`,Vx="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function ca(e,t,n=!1,o=[1,1,1],s=!1,c=!1,a=!1,A=null){let[d,h,f]=o.map(i=>i.toFixed(4));t==="tree"&&A&&(e.defines=Object.assign(e.defines||{},{[A.__define]:""})),e.onBeforeCompile=i=>{if((t==="blade"||t==="tree")&&(i.uniforms.uGardenBrush=Ao()),i.uniforms.uWt=Qo.t,t==="blade"&&(i.uniforms.uWindMean=Qo.spd,i.uniforms.uGustDir=Qo.gust,i.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+i.vertexShader),t==="tree"&&A)for(let[l,m]of Object.entries(A))l!=="__define"&&(i.uniforms[l]=m);i.uniforms.uMirror=Jp,i.uniforms.uLod=Xc,i.uniforms.uLodFar=wf,i.uniforms.uLodNear=Jc,i.uniforms.uLodFeet=Ef,i.uniforms.uLodRamp=ii,i.uniforms.uWidenMax=Yp,i.uniforms.uMirrorKeep=bf,i.uniforms.uMirrorScale=bA,i.uniforms.uStepC=fn.c,i.uniforms.uStepHalf=fn.half,i.uniforms.uHouseC=fn.hc,i.uniforms.uHouseHalf=fn.hh,Mo&&(t==="blade"||t==="petal")&&(Object.assign(i.uniforms,Mo.uniforms),i.vertexShader=_s+Zr+i.vertexShader,i.fragmentShader=_s+Zr+i.fragmentShader),t==="tree"&&(i.vertexShader=i.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(i.vertexShader=du+i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(i.vertexShader=W1+i.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*branchRotation(_bmeta,.55)*branchRotation(_smeta,.85)*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(i.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+i.vertexShader),t==="petal"&&n&&(i.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+i.vertexShader),t==="petal"&&c&&(i.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+i.fragmentShader.replace("#include <map_fragment>",""),i.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+i.vertexShader,i.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+i.vertexShader),t==="blade"&&s&&(i.vertexShader=`#define HAS_PHASE
#ifndef SWARD
attribute float _phase;
#endif
`+i.vertexShader),t==="blade"&&c&&a?(i.vertexShader=`#define HAS_ROOT
#define ROOT_REL
#ifndef SWARD
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#endif
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+i.vertexShader,i.uniforms.uRootC=ci.c,i.uniforms.uRootH=ci.h,i.vertexShader=i.vertexShader.replace("attribute float _height;",`#ifndef SWARD
attribute vec4 _height4;
#endif
#define _height (_height4.x)`).replace("#include <color_vertex>",`#ifdef SWARD
 swardPoint();
 vColor = swTint;
#else
#include <color_vertex>
#endif`),i.vertexShader=Ih+i.vertexShader,i.uniforms.uSward=Gt.uniform):t==="blade"&&c&&(i.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+i.vertexShader),i.uniforms.uGrassLean=An.uLean,i.uniforms.uGrassFlut=An.uFlut,i.uniforms.uGrassTex=An.uTex,i.uniforms.uGrassMin=An.uMin,i.uniforms.uGrassSize=An.uSize,i.uniforms.uTrunk=kt.uTrunk,i.uniforms.uBranch=kt.uBranch,i.uniforms.uTreeBase=kt.uBase,i.uniforms.uTreeH=kt.uHeight,i.uniforms.uFlutter=kt.uFlutter,i.uniforms.uTreeC=kt.uCentre,i.uniforms.uTreeW=kt.uWidth,i.uniforms.uLeafScale=cn.uniforms.uLeafScale,i.uniforms.uShMatrix=Lt.matrix,i.uniforms.uShMap=Lt.map,i.uniforms.uShSize=Lt.size,i.uniforms.uShOn=Lt.on,i.uniforms.uShLite=Lt.lite,(t==="blade"||t==="petal")&&(Object.assign(i.uniforms,xf.uniforms),i.vertexShader=`#define HAS_PART
`+Fm()+i.vertexShader),t==="blade"&&(i.uniforms.uBladeSun=_t,i.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+xp+i.vertexShader,i.fragmentShader=xp+`uniform vec3 uBladeSun;
`+i.fragmentShader),t!=="tree"&&(i.uniforms.uRearEntry=Wx,i.uniforms.uRearEntryBounds={value:new vt(Math.min(...br.points.map(l=>l[0]))-.6,Math.min(...br.points.map(l=>l[1]))-.6,Math.max(...br.points.map(l=>l[0]))+.6,Math.max(...br.points.map(l=>l[1]))+.6)},i.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="petal"&&Mo?`
        #ifdef LOOK_GROUND
        vec2 rootDelta=vEntryRest-uTreeFoot;
        if(dot(rootDelta,rootDelta)<2.62) discard;
        if(groundMask(vEntryRest).r>.004 && footTraffic(vEntryRest).g>.128) discard;
        #endif
        #ifdef LOOK_LAWN


        if(fract(sin(dot(floor(vEntryRest*8.),vec2(12.99,78.23)))*43758.55) < .64*smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest))) discard;
        #endif
        `:""}
        ${t==="petal"?`${PA}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),i.fragmentShader=Ho+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${qx}
         ${Vx}
         `:""} { float msh = meadowShadow(); diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); }`)),i.vertexShader=Ox+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${d}, ${h}, ${f}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${h};
        #endif
        transformed += _root3 / vec3(${d}, ${h}, ${f});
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
                   vec3 right=vec3(viewMatrix[0].x,viewMatrix[1].x,viewMatrix[2].x);
                   transformed+=right*(sign(uv.x-.5)*halfWidth)/vec3(${d},${h},${f});
                 }
                 dspW+=vec2(cos(seed*6.28),sin(seed*6.28))*.017;


                 float curve = 4.*flex*(1.-flex);
                 dspW *= flex;
                 dspW += vec2(cos(seed*6.28),sin(seed*6.28))*(.009+.013*variation)*curve;
                 #ifdef HAS_FLOWER_ROOT
                 dspW*=flowerWind;
                 #endif
                 #endif
                 transformed.y -= 0.6 * dot(dspW,dspW) / ${h};
                 vec2 dsp = dspW / vec2(${d}, ${f});`:`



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
                 transformed.y-=hf*.72*.78*compressed/${h};
                 hf*=1.-.78*compressed;

                 vec2 homeDelta=wpos.xz-vec2(-1.75014,-4.38657);
                 vec2 homeLocal=vec2(dot(homeDelta,vec2(.6436,-.7654)),dot(homeDelta,vec2(-.7654,-.6436)));
                 vec2 outside=max(abs(homeLocal)-vec2(6.45,4.26),vec2(0.));
                 float foundation=1.-smoothstep(.25,2.4,length(outside));
                 transformed.y-=hf*.72*.43*foundation/${h};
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${m0[0].toFixed(1)}, ${m0[1].toFixed(1)}, lodDist)), uLod);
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
                 transformed.z += fromRoot.y / ${f};
                 #ifdef ROOT_REL
                 ${Ch}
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
                 transformed.y -= (hgt - sqrt(max(hgt * hgt - dot(dspW, dspW), 0.0))) / ${h};
                 vec2 dsp = dspW / vec2(${d}, ${f});`}
             transformed.x += dsp.x;
             transformed.z += dsp.y;`}
        vShCoord = uShMatrix * vec4((modelMatrix * vec4(transformed, 1.0)).xyz + vec3(shDab.x, 0., shDab.y), 1.0);
        #ifdef BLADE_NEAR
        vBladeW = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vBladeSide = float(gl_VertexID & 1);
        vBladeNear = uMirror < 0.5 ? 1.0 - smoothstep(2.8, 6.4, distance(cameraPosition, vBladeW)) : 0.0;
        #endif
      }`)},(t==="blade"||t==="petal"&&c)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}function Kx(e,t,n){let o=e.geometry,s=o.attributes._height,c=o.attributes.position;if(s&&!o.userData.bladeRestBaked){let A=e.matrixWorld.elements,d=c.count,h=[];for(let x=0;x<8;x++){let p=t[x],w=t[x+1];h.push(p&&w?[p[0],p[1],w[0],w[1]]:[0,0,0,0])}let f=(x,p,w)=>{let B=Math.min(Math.max((w-x)/(p-x),0),1);return B*B*(3-2*B)},i=1/n.y,l=performance.now(),m=c.array,u=s.array;for(let x=0;x<d;x++){let p=m[x*3],w=m[x*3+1],B=m[x*3+2],g=A[0]*p+A[4]*w+A[8]*B+A[12],E=A[2]*p+A[6]*w+A[10]*B+A[14],b=Math.min(Math.max(u[x],0),1),r=1e3;for(let[k,_,L,F]of h){let D=L-k,z=F-_,N=Math.min(Math.max(((g-k)*D+(E-_)*z)/Math.max(D*D+z*z,1e-5),0),1),P=g-(k+N*D),H=E-(_+N*z);r=Math.min(r,Math.hypot(P,H))}let v=1-f(.3,1.05,r),y=b*.72*.78*v;b*=1-.78*v;let I=g+1.75014,C=E+4.38657,Q=I*.6436-C*.7654,R=-I*.7654-C*.6436,T=Math.max(Math.abs(Q)-6.45,0),M=Math.max(Math.abs(R)-4.26,0),S=1-f(.25,2.4,Math.hypot(T,M));y+=b*.72*.43*S,b*=1-.43*S,m[x*3+1]=w-y*i,u[x]=b}c.needsUpdate=!0,s.needsUpdate=!0,o.userData.bladeRestBaked=!0,console.info(`blades: rest-pose corridor + foundation baked into ${d} verts in ${(performance.now()-l).toFixed(0)} ms`)}for(let A of["normal","uv","_flower_flex"])o.attributes[A]&&o.deleteAttribute(A);let a=o.attributes.color;if(a&&a.array instanceof Float32Array){let A=new Uint8Array(a.count*a.itemSize);for(let d=0;d<A.length;d++)A[d]=Math.round(Math.min(Math.max(a.array[d],0),1)*255);o.setAttribute("color",new Ue(A,a.itemSize,!0))}}function Yx(e){let t=e.geometry.userData.bladeChunks,n=e.geometry.index;if(!t||t.length<2||!n)return[e];let o=e.geometry,s=o.attributes.position,c=n.array,a=new Y,A=t.map(h=>{let f=new at;for(let[l,m]of Object.entries(o.attributes))f.setAttribute(l,m);f.setIndex(new Ue(c.subarray(h.start,h.start+h.count),1));let i=new pt;if(o.userData.meadowRepack&&h.min&&h.max)i.min.set(...h.min).divide(e.scale),i.max.set(...h.max).divide(e.scale);else for(let l=h.start;l<h.start+h.count;l++)i.expandByPoint(a.fromBufferAttribute(s,c[l]));return f.boundingBox=i,f.boundingSphere=i.getBoundingSphere(new Zt),f.userData=o.userData,f});e.geometry=A[0],o.setIndex(null);for(let h of Object.keys(o.attributes))o.deleteAttribute(h);let d=[e];for(let h=1;h<A.length;h++){let f=new Ie(A[h],e.material);f.name=e.name+"_c"+h,f.userData=e.userData,f.castShadow=e.castShadow,f.receiveShadow=e.receiveShadow,e.parent.add(f),f.position.copy(e.position),f.quaternion.copy(e.quaternion),f.scale.copy(e.scale),la.push(f),d.push(f)}return console.info(`blades: split into ${A.length} frustum-culled chunks`),d}async function yp(e){let t=performance.now(),n=await wd(e,Xo);return ht&&(Ye.bake=Ye.bake||[]).push([e.name,Math.round(performance.now()-t)]),n}var li=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));ma.useWorkers?.(li);var cf=1,jx=()=>{cf++===0&&ma.useWorkers?.(li);let e=!0;return()=>{e&&--cf===0&&ma.useWorkers?.(0),e=!1}},Xp=new MessageChannel,$p=[];Xp.port1.onmessage=()=>$p.shift()();var sn=()=>new Promise(e=>{$p.push(e),Xp.port2.postMessage(0)}),lf=0,Xo=async e=>{performance.now()-lf<4||(e&&no(e),await sn(),lf=performance.now())},Ye={t0:Qx};if(ht){let e=(t,n,o)=>{let s=t[n];s&&(t[n]=function(...c){let a=performance.now();Ye[o+"First"]||(Ye[o+"First"]=a),Ye[o+"N"]=(Ye[o+"N"]||0)+1;let A=s.apply(this,c);return A&&A.then?A.then(d=>(Ye[o+"Last"]=performance.now(),d)):A})};e(ma,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var us=new Bi().setMeshoptDecoder(ma),ua=/island_world_phone/.test(Qp)?new aa().setWorkerLimit(li).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(je):null;ua&&(us.setKTX2Loader(ua),ua.init());var co=Ze.get("fish")!=="0"?uu({scene:Xe,time:Qo.t,light:e=>rn(e,_t,Lt,Jt)}):null,ff=[],Yl=[],ao=null,Kc=await Tp;Tp=null;no({type:"stage",stage:"decoding"});Ye.fetched=performance.now();var Jx=ht&&Ze.has("meadowrest")&&!uf&&!yf,Zp=()=>Promise.all([Qi({url:Sx,abs:Rp,cache:"background"},()=>{}),Jx?Qi({url:Mx,abs:kp,cache:"background"},()=>{}):null]);async function wp([e,t],n){Ye.meadowFetched=performance.now();let o={rest:t,twins:t?0:yf?bl:65536,workerUrl:new URL("./meadow-worker.js?v="+Tn,import.meta.url).href,workers:n},s=uf?us:new Bi().register(c=>o.plugin=new Mc(c,o));try{let c=await s.parseAsync(e,"./");return o.plugin&&(Ye.meadowDecode=Math.round(o.plugin.ms)),Ye.meadowParsed=performance.now(),c}finally{o.rest=null}}var Uc,ds=Kc&&Zp();ds&&ds.catch(()=>{});Kc&&us.parse(Kc,"./",async e=>{Kc=null,Ye.parsed=performance.now(),!uf&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Ze.has("interior")&&!navigator.connection?.saveData&&(Uc=ds.then(r=>wp(r,1)),Uc.catch(()=>{}),ds=null),await Cx,no({type:"stage",stage:"building",frac:0}),await sn();let t=e.scene;e=null,O1(t,Je,da);let n=t.getObjectByName(we.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,s=new Map;{let r=[];t.traverse(v=>{v.isMesh&&v.userData.lodOf!==void 0&&r.push(v)});for(let v of r){let y=s.get(v.userData.lodOf)||{};y[v.userData.lodLevel]=v.geometry.index,s.set(v.userData.lodOf,y),v.removeFromParent()}r.length&&console.info(`phone levels: ${s.size} meshes baked in the file - no simplifier`)}let c=r=>{let v=r;for(;v.parent;)v=v.parent;return v},a=async r=>{if(!r.isMesh)return;let v=r.geometry.userData&&r.geometry.userData.quant;if(v&&!r.geometry.userData.dequantized){r.geometry.userData.dequantized=!0;let U=performance.now();for(let[j,O]of Object.entries(v)){let X=performance.now(),re=j==="POSITION"?"position":j==="TEXCOORD_0"?"uv":j.startsWith("TEXCOORD_")?"uv"+j.slice(9):j.toLowerCase(),ee=r.geometry.attributes[re];if(!ee)continue;let ce=ee.isInterleavedBufferAttribute?ee.data.array:ee.array;if(!(ce instanceof Int16Array))continue;if(Em.has(j)){r.geometry.setAttribute(re+"q",ee),r.geometry.deleteAttribute(re),(r.geometry.userData.quantGpu=r.geometry.userData.quantGpu||{})[re]={c:O.c.slice(),h:O.h.slice()};continue}let te=ee.itemSize,$=ee.count,Z=new Float32Array($*te),pe=ee.isInterleavedBufferAttribute?ee.data.stride:te,ue=ee.isInterleavedBufferAttribute?ee.offset:0,le=O.c,me=O.h.map(he=>he/32767);for(let he=0;he<$;he+=16384){he&&await Xo();let Te=Math.min($,he+16384);for(let Fe=he,ke=ue+he*pe;Fe<Te;Fe++,ke+=pe)for(let se=0;se<te;se++){let ge=ce[ke+se];Z[Fe*te+se]=le[se]+me[se]*(ge<-32767?-32767:ge)}}r.geometry.setAttribute(re,new Ue(Z,te)),ht&&(Ye.dequantDetail=Ye.dequantDetail||[]).push([r.name,j,+(performance.now()-X).toFixed(1),ee.isInterleavedBufferAttribute?"IL":"BA"])}let W=r.material?.name;if(W===we.materials.houseRoofBoards&&wu(r.geometry.attributes.position),W===we.materials.houseRoofBoards&&(fd(r.geometry),ld(r.geometry)),(W===we.materials.houseRoofBoards||W===we.materials.houseRoofEdgeTrim||W?.startsWith(we.prefixes.housePlaster))&&cd(r.geometry.attributes.position),W?.startsWith(we.prefixes.housePlaster)){let j=vd(r.geometry);ht&&j&&(Ye.posts=j),gd(r.geometry,Ue)}let V=performance.now();r.geometry.boundingBox=null,r.geometry.boundingSphere=null,r.geometry.attributes._tree_id||r.geometry.computeBoundingSphere(),ht&&(Ye.dequant=Ye.dequant||[]).push([r.name,Math.round(performance.now()-U),"sphere",Math.round(performance.now()-V)])}if(r.geometry.attributes._tree_id&&await bm(r.geometry,c(r),Xo),r.name.startsWith(we.prefixes.treeTable)){r.visible=!1;return}if(r.name.includes(we.substrings.clothes)){let U=r.geometry.attributes.normal;if(U&&!(U.array instanceof Float32Array)){let W=new Float32Array(U.count*3);for(let V=0;V<U.count;V++)for(let j=0;j<3;j++)W[V*3+j]=U.getComponent(V,j);r.geometry.setAttribute("normal",new Ue(W,3))}}if(r.name.includes(we.substrings.bench)){r.position.set(26.8,r.position.y,-2.3),r.updateWorldMatrix(!0,!1),r.geometry.dispose();let U=r.matrixWorld.elements,W=r.scale;r.geometry=pu(W,qe,(V,j)=>lo(U[0]*V/W.x+U[8]*j/W.z+U[12],U[2]*V/W.x+U[10]*j/W.z+U[14])-U[13])}r.name.includes(we.substrings.clothes)&&Vd(r,lo),r.material?.name===we.materials.pier&&(r.geometry.dispose(),r.geometry=Od(qe)),r.material?.name===we.materials.boat&&(r.geometry.dispose(),r.geometry=Ld(qe));let y=r.material,I=y&&(y.emissiveMap||y.map)||null;I&&(I.colorSpace=mo,r.userData.uniformPlaster=!!y?.name?.startsWith(we.prefixes.housePlaster),y?.name?.startsWith(we.prefixes.housePart)&&(I.anisotropy=Math.min(8,je.capabilities.getMaxAnisotropy()))),to.has("warp")&&y?.name?.startsWith(we.prefixes.housePart)&&(r.userData.houseWarp=!0,r.updateWorldMatrix(!0,!1),r.geometry.boundingBox||r.geometry.computeBoundingBox(),Gc.union(r.geometry.boundingBox.clone().applyMatrix4(r.matrixWorld))),r.geometry.attributes.color_1&&(r.geometry.setAttribute("color",r.geometry.attributes.color_1),r.geometry.deleteAttribute("color_1"));let C=!!r.geometry.attributes.color,Q=!!y?.name?.includes(we.substrings.bark),R=!!y?.name?.includes(we.substrings.leaf),T=!!y?.name?.endsWith(we.substrings.oil)&&(Q||R);T&&R&&!to.has("tree")&&(I=q1());let M=R,S=!M&&y&&y.name&&y.name.includes(we.substrings.petal);if(r.name===we.nodes.water){si=wm({renderer:je,camera:Ke,scene:Xe,memoryTier:qe,time:Qo.t,shadow:Lt,boatWaterline:Sp,sun:_t,dev:ht&&Ze.get("wdev")?Ze.get("wdev").split(","):[],ground:Mo,mirror:{MIRROR:Jp,MIRROR_KEEP:bf,LOD:Xc,knobs:dt,applyBladeLod:g0,skip:kn,leaf:cn,holdFrame:()=>(Af&1)===1,lods:Mr||sf}}),Dn=si.mesh,As.setRipples(si.ripples),r.visible=!1;return}let k=new it({map:I,vertexColors:M||Q?C:C&&!I,side:lt,fog:!0});k.name=y?.name||"",y?.name===we.materials.pier&&qd(k,Qr.level),y?.name===we.materials.housePaintRetint&&k.color.setRGB(.86,.82,.76),y?.userData.tint&&k.color.setRGB(...y.userData.tint),y?.name===we.materials.houseRearDoor&&k.color.setRGB(4.5,2.9,1.9);let _=y?.name===we.materials.housePaintRetint||y?.name===we.materials.houseRearDoor;if((_||y?.name?.startsWith(we.prefixes.houseWindow)&&r.geometry.attributes.position.count===4)&&(r.geometry.boundingBox||r.geometry.computeBoundingBox(),Su(r.geometry.boundingBox,_)),y?.name===we.materials.houseRearDoor){let U=r.geometry.attributes.uv;for(let W=0;W<U.count;W++)U.setX(W,1-U.getX(W));U.needsUpdate=!0}if(_&&Du(k,Pn[y.name===we.materials.houseRearDoor?1:0]),(y?.name===we.materials.boat||y?.name===we.materials.rope)&&Pd(k,r,y.name===we.materials.rope),!I&&!C&&y&&k.color.copy(y.emissive&&y.emissive.getHex()?y.emissive:y.color),(S||M)&&(r.renderOrder=1),M&&(r.userData.treeCards=!0),Q&&(r.userData.treeBark=!0),M&&(k.alphaTest=.5,k.transparent=!1,C||console.warn("tree cards: no COLOR_0 in the GLB - the per-card tint is missing (re-run scripts/export_web.sh)"),I||console.warn("tree cards: no atlas texture in the GLB")),y?.name?.startsWith(we.prefixes.houseWindow)){r.geometry.boundingBox||r.geometry.computeBoundingBox();let U=f1(r.geometry.boundingBox);r.geometry.attributes.position.count>4&&(k.polygonOffset=!0,k.polygonOffsetFactor=1,k.polygonOffsetUnits=0),k.onBeforeCompile=W=>{W.uniforms.uWindowSky=zp,W.uniforms.uSkyShift=ar.shift,W.uniforms.uSkyNear=ar.near,W.uniforms.uVisibleSun=Zc,W.uniforms.uVisibleSunOn=hf;let V=Ac.materials[y.name]||{reflection:1,blur:1};W.uniforms.uGlazing={value:new Le(V.reflection,V.blur)},W.uniforms.uRoomPaint=e0,W.uniforms.uDrape={value:U},W.uniforms.uRoomSettings={value:new Le(V.interior||0,V.roomVariation||0)},W.uniforms.uBlindOpening={value:V.blindOpening||0},W.uniforms.uFrontDaylight={value:V.frontDaylight||0},W.uniforms.uRoomSun=_t,W.uniforms.uFrontGlazing={value:V.frontGlazing||0},W.uniforms.uSideCurtains={value:V.sideCurtains||0},W.uniforms.uGlazingLift={value:V.lift||0},W.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+W.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),W.fragmentShader=Ni+C0+S0+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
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
          ${to.has("house")?`{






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
            ${A1}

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
          #include <opaque_fragment>`)},k.customProgramCacheKey=()=>"painted-window-glass-v368b"}r.userData.uniformPlaster&&sd(k,Je,ol,_t,Lt,Ho,Jt);let L=!!y?.name?.startsWith(we.prefixes.houseChimney),F=!!y?.name?.startsWith(we.prefixes.houseFlashing);(L||F)&&_u(k,Je,_t,Lt,Ho,Jt,F);let D=r.name.includes(we.substrings.bench);D&&vu(k,_t,Lt,Ho,Jt);let z=!!y?.name?.startsWith(we.prefixes.houseGarden);if(z&&Zi(k,_t,Lt,Ho,Jt,null,y.name===we.materials.doorStep),y?.name?.startsWith(we.materials.houseSillFlowers)&&(r.visible=!1),r.material=k,r.userData.basic=k,r.userData.oilTree=T,r.userData.keepPainted=z||D||L||F||r.userData.uniformPlaster||C&&!I||S||!T&&(Q||R),la.push(r),Ou(r.name,y?.name)){if(r.castShadow=!(qe&&(Q||r.name.includes(we.substrings.clothes))),r.receiveShadow=!0,qe&&(Q||r.name.includes(we.substrings.clothes))&&kn.push(r),qe&&Q&&(r.userData.lightenRatio=.1,r.userData.lightenError=.06),qe&&r.name.includes(we.substrings.clothes)&&(r.userData.lightenRatio=.3),r.name.includes(we.substrings.house)?(mp(r,vo.pad,"house"),ga.addOccluder(r)):r.name.includes(we.substrings.bench)&&mp(r,1.9),r.name.includes(we.substrings.bench)){let U=new Y(1,0,0).transformDirection(r.matrixWorld),W=new Y(0,0,1).transformDirection(r.matrixWorld),V=r.geometry.boundingBox.getCenter(new Y).applyMatrix4(r.matrixWorld),j=r.geometry.attributes.position,O=new Y,X=-1e9;for(let ee=0;ee<j.count;ee++)X=Math.max(X,O.fromBufferAttribute(j,ee).applyMatrix4(r.matrixWorld).y);let re=new Map;for(let ee=0;ee<j.count;ee++){if(O.fromBufferAttribute(j,ee).applyMatrix4(r.matrixWorld),O.y<X-.12)continue;let ce=O.clone().sub(V).dot(U),te=Math.round(ce/.05),$=re.get(te);(!$||O.y>$.y)&&re.set(te,{a:te*.05,y:O.y,f:O.clone().sub(V).dot(W)})}jc.setPerch({c:V,along:U,front:W,bins:[...re.values()].sort((ee,ce)=>ee.a-ce.a)})}else r.name.includes(we.substrings.clothes)&&zx(r,1.8);r.name.includes(we.substrings.bench)&&ga.addBench(r)}else r.receiveShadow=!0;if(T&&R&&(r.receiveShadow=!0),r.name===we.nodes.meadow||r.parent?.name===we.nodes.meadow){let Qe=function(de,He){let Ne=1/0,ot=1/0,Oe=1/0,mt=-1/0,ut=-1/0,Nt=-1/0;for(let At=de*3;At<He*3;At+=3){let ct=De[At],xo=De[At+1],qt=De[At+2];Ne=Math.min(Ne,ct),ot=Math.min(ot,xo),Oe=Math.min(Oe,qt),mt=Math.max(mt,ct),ut=Math.max(ut,xo),Nt=Math.max(Nt,qt)}return{min:[Ne,ot,Oe],max:[mt,ut,Nt]}},U=c(r).getObjectByName(we.nodes.meadowTable),W=U&&(U.geometry||U.children[0]?.geometry);if(!W){console.warn("meadow repack: no WEB_meadow_table");return}let V=r.geometry,j=V.userData||{};no({type:"stage",stage:"expanding"});let O=j.patterns||[],X={root:W.attributes.position,col:W.attributes.color||null,ph:W.attributes._phase,cnt:W.attributes._count,pat:W.attributes._pattern},re=!!V.attributes.color,ee=X.root.count,ce=V.attributes.position.count,te=performance.now();U.updateWorldMatrix(!0,!1);let $=(U.geometry?U:U.children[0]).matrixWorld,Z=new Y,pe=O.map(de=>de.length/3),ue=O.map(de=>de.join()===Ii?wA:de),le=Ku(V,r.scale,o,Mo,co?.footprint),me=yf,{fileStart:he,bph:Te,capacity:Fe}=await Wh(X.cnt,X.ph,me,Xo),ke=new Int16Array(Fe*4),se=re?null:new Uint8Array(Fe*3),ge=new Uint16Array(Fe),ne=0,ae=O.map(de=>wh(Math.max(...de)+1,de,Ii)),Ce=[],Se=[],Be=new Uint32Array(ee+1),De=new Float32Array(ee*3);for(let de=0;de<ee;de++){(de&16383)===0&&de&&await Xo({type:"stage",stage:"expanding",frac:.6*de/ee});let He=Math.round(X.root.getX(de)*32767),Ne=Math.round(X.root.getY(de)*32767),ot=Math.round(X.root.getZ(de)*32767);Z.set(He,Ne,ot).divideScalar(32767).applyMatrix4($),De[de*3]=Z.x,De[de*3+1]=Z.y,De[de*3+2]=Z.z;let Oe=he[de+1]-he[de],mt=Te[de];if(Be[de]=ne,Te[de]=mt===65535?0:mt,me&&Te[de]>=bl)continue;let ut=le(Z.x,Z.y,Z.z,he[de],Oe,Te[de]/65535),Nt=ut?Oe:me?0:Oe&1;if(!Nt)continue;let At=ut?Vu(Z.x,Z.y,Z.z,o,lo,V.attributes.position,he[de],r.scale):0,ct=Ne+Math.round(At*(32767/$.elements[5]));ut&&ae[X.pat.getX(de)]&&(Ce.push(ne),Se.push(Oe),Eh(V.attributes.position,he[de],Oe,Z.y,lo(Z.x,Z.z),r.scale));let xo=yh(ut,Oe===8&&O[X.pat.getX(de)]?.join()===Ii);for(let qt=0;qt<Nt;qt++){let ho=(ne+qt)*4;ke[ho]=He,ke[ho+1]=ct,ke[ho+2]=ot,ke[ho+3]=xo,ge[ne+qt]=mt}if(se){let qt=Math.round(X.col.getX(de)*255),ho=Math.round(X.col.getY(de)*255),Rr=Math.round(X.col.getZ(de)*255);for(let Wo=0;Wo<Nt;Wo++)se[(ne+Wo)*3]=qt,se[(ne+Wo)*3+1]=ho,se[(ne+Wo)*3+2]=Rr}ne+=Nt}Be[ee]=ne,he[ee]!==ce&&console.warn("meadow repack: vertex count mismatch",he[ee],ce);let oe=de=>Be[de+1]>Be[de]&&ke[Be[de]*4+3]!==0;{let de=new Y,He=new $t,Ne=new Y;$.decompose(de,He,Ne),Math.abs(He.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),ci.c.value.copy(de),ci.h.value.copy(Ne)}V.attributes._height&&!V.attributes._height4&&(V.setAttribute("_height4",V.attributes._height),V.deleteAttribute("_height"));let ve={},Ae=de=>{let He=de.isInterleavedBufferAttribute?de.data.array:de.array,Ne=de.itemSize,ot=de.isInterleavedBufferAttribute?de.data.stride:Ne,Oe=de.isInterleavedBufferAttribute?de.offset:0,mt=new He.constructor(ne*Ne);for(let ut=0;ut<ee;ut++){let Nt=Be[ut+1]-Be[ut];if(!Nt)continue;let At=Be[ut]*Ne,ct=he[ut]*ot+Oe;for(let xo=0;xo<Nt;xo++,At+=Ne,ct+=ot)for(let qt=0;qt<Ne;qt++)mt[At+qt]=He[ct+qt]}return new Ue(mt,Ne,de.normalized)},Me=await Oh(V.attributes,Be,he,Xo,!me);if(Me)ve.position=Me.position,bh(Me.position.array,Ce,Se);else for(let[de,He]of Object.entries(V.attributes))ve[de]=ne<ce?Ae(He):He;me&&await Xo(),ve._root3q=new Ue(ke.subarray(0,ne*4),4,!0),ve._phase=new Ue(ge.subarray(0,ne),1,!0),se&&(ve.color=new Ue(se.subarray(0,ne*3),3,!0));let q=(de,He,Ne)=>de.isInterleavedBufferAttribute?new Hn(de.data,de.itemSize,de.offset+He*de.data.stride,de.normalized):new Ue(de.array.subarray(He*de.itemSize,Ne*de.itemSize),de.itemSize,de.normalized),fe=W.userData||{},be=Kd(ve,Be,r.scale,$,Yp.value,dt),Re=fe.bladeChunks&&fe.bladeChunks.length?fe.bladeChunks:[{bladeStart:0,bladeCount:ee}],tt=[];for(let de=0;de<Re.length;de++){let He=Re[de],Ne=He.bladeStart+He.bladeCount,{min:ot,max:Oe}=Qe(He.bladeStart,Ne),mt=He.max?[0,1,2].map(ct=>Math.max(He.max[ct]-Oe[ct],ot[ct]-He.min[ct],0)):[1,1,1],ut=Math.ceil(He.bladeCount/4),Nt=me?Be:he,At=He.bladeStart;for(;At<Ne;){let ct=At,xo=0;for(;ct<Ne&&ct-At<ut;){let bt=Nt[ct+1]-Nt[ct];if(xo+bt>65535)break;xo+=bt,ct++}ct===At&&(ct=At+1);let qt=1048576,ho=be(At,ct),{tileOf:Rr}=ho,Wo=new Float64Array(ct-At),yo=0,gn=0,ir=0;for(let bt=At;bt<ct;bt++)oe(bt)&&(Wo[yo++]=(Rr[bt-At]*65536+Te[bt])*qt+(bt-At),gn+=pe[X.pat.getX(bt)]||0,ir+=ue[X.pat.getX(bt)]?.length||0);Wo.subarray(0,yo).sort();let xa=new Uint16Array(gn*3+ir),ya=new Float32Array(yo),wa=new Uint32Array(yo),fi=new Uint32Array(yo),ps=gn*3,gs=Be[At],zn=Be[ct],vs=0,Ea=0,xs=ps;ho.first=new Uint32Array(ho.groups[0].length+1).fill(yo),delete ho.tileOf;for(let bt=0;bt<yo;bt++){let K=At+Wo[bt]%qt,J=Te[K];for(;Ea<=Rr[K-At];)ho.first[Ea++]=bt;let ie=O[X.pat.getX(K)],ye=Be[K]-gs;for(let _e=0;_e<ie.length;_e++)xa[vs++]=ye+ie[_e];ya[bt]=Math.fround(J/65535),wa[bt]=vs;let Ee=ue[X.pat.getX(K)];for(let _e=0;_e<Ee.length;_e++)xa[xs++]=ye+Ee[_e];fi[bt]=xs}let{min:Ai,max:ui}=Qe(At,ct);for(let bt=0;bt<3;bt++)Ai[bt]-=mt[bt],ui[bt]+=mt[bt];tt.push({vA:gs,vB:zn,index:xa,min:Ai,max:ui,lodR1:ya,lodEnd:wa,slimEnd:fi,whole:ps,cells:ho}),At=ct}await Xo({type:"stage",stage:"expanding",frac:.6+.4*(de+1)/Re.length})}U.removeFromParent(),W.dispose(),Ye.meadow=performance.now(),console.info(`meadow repack: ${ee} blades, ${ne+" of "+ce+(me?" verts (phone: half the blades)":" verts")}, ${O.length} patterns, ${tt.length} sub-chunks (uint16) expanded in ${(performance.now()-te).toFixed(0)} ms`),r.updateWorldMatrix(!0,!1);let Ge=new Y;r.matrixWorld.decompose(new Y,new $t,Ge),k.vertexColors=!0,k.needsUpdate=!0,ca(k,"blade",!0,Ge.toArray(),!0,!0,!0);let et=[];tt.forEach((de,He)=>{let Ne=new at;for(let[mt,ut]of Object.entries(ve))Ne.setAttribute(mt,q(ut,de.vA,de.vB));Me&&Me.paint(Ne,de.vA,de.vB),Ne.setIndex(new Ue(de.index,1)),de.index=null;let ot=new pt;ot.min.set(...de.min).divide(r.scale),ot.max.set(...de.max).divide(r.scale),Ne.boundingBox=ot,Ne.boundingSphere=ot.getBoundingSphere(new Zt),Ne.userData=V.userData;let Oe;He===0?(Oe=r,r.geometry=Ne):(Oe=new Ie(Ne,r.material),Oe.name=r.name+"_c"+He,Oe.userData=r.userData,Oe.castShadow=r.castShadow,Oe.receiveShadow=r.receiveShadow,r.parent.add(Oe),Oe.position.copy(r.position),Oe.quaternion.copy(r.quaternion),Oe.scale.copy(r.scale),la.push(Oe)),et.push(Oe),Zo.push({mesh:Oe,c:de})}),V.dispose(),console.info(`blades: ${et.length} frustum-culled sub-chunks`),r.userData.keepPainted=!0,r.userData.shadowRole={material:y?.name,cast:!1,receive:!0,response:"meadow"};return}if(r.name===we.nodes.meadowTable||r.parent?.name===we.nodes.meadowTable){r.visible=!1;return}let N=(y?.name||"").startsWith(we.prefixes.housePart);if(C&&!I&&!z&&!N){r.updateWorldMatrix(!0,!1);let U=new Y;r.matrixWorld.decompose(new Y,new $t,U),Kx(r,br.points,U),ca(k,"blade",!!r.geometry.attributes._height,U.toArray(),!!r.geometry.attributes._phase,!!r.geometry.attributes._root),r.geometry.attributes._root||console.warn("meadow: no _root attribute - blade LOD inactive (run scripts/optimize_glb.sh)"),Yx(r),r.geometry.attributes._phase||console.warn("meadow: no _phase attribute in the GLB - blades fall back to a patch-scale pseudo-random (re-export for per-blade wind)")}else if(S){r.updateWorldMatrix(!0,!1);let U=new Y;r.matrixWorld.decompose(new Y,new $t,U);let W=await NA(r,Xo);if(W){if(k.map=null,k.transparent=!1,ca(k,"petal",!0,U.toArray(),!1,!0),Vc){let j=r.geometry.attributes._flower_root;Vc.attach(r,O=>{let X=Math.sin(j.getX(O)*12.9898+j.getZ(O)*78.233)*43758.5453;return X-Math.floor(X)})}r.castShadow=!1;let V=HA(r,W,!!Vc);V&&(ai.push(V),la.push(...V.meshes)),qe&&kn.push(r,...V?.meshes||[])}else k.alphaTest=.5,k.forceSinglePass=!0}else if(r.parent&&r.parent.name===we.nodes.island&&I&&!S){if(Mo){let U=ju(r,o,pa.island,Qr.level.value);rn(U.material,_t,Lt,Jt,{leafy:!0}),Xe.add(U)}co&&co.sampleGround(r),vo.grid||setTimeout(()=>{vo.grid||_x(r)},1500)}else if(r.name===we.nodes.tree||Q){let U=await yp(r);kt.init(U),ff.push(r);{let j=r.geometry.attributes.position,O=U.min.y+.04*(U.max.y-U.min.y),X=0,re=0,ee=0;for(let ce=0;ce<j.count;ce++)j.getY(ce)<=O&&(X+=j.getX(ce),re+=j.getZ(ce),ee++);vo.trunk={x:ee?X/ee:kt.cx,z:ee?re/ee:kt.cz,r:2.2,top:kt.base+.55*kt.height},console.log(`tree: root (${vo.trunk.x.toFixed(2)}, ${vo.trunk.z.toFixed(2)}) from ${ee} verts, crown centre (${kt.cx.toFixed(2)}, ${kt.cz.toFixed(2)}), ${kt.height.toFixed(1)} m tall`)}let W=Ll(r.geometry);ca(k,"tree",!1,[1,1,1],!1,!1,!1,W);let V=new Hr({depthPacking:Fr,side:lt});if(ca(V,"tree",!1,[1,1,1],!1,!1,!1,W),V.customProgramCacheKey=()=>"wood-depth-v166",Q&&Jo(r.geometry,"_sroot")){let j=(O,X)=>{let re=O.onBeforeCompile;O.onBeforeCompile=ee=>{re&&re(ee),ee.uniforms.uCrownMask=Aa.mask,ee.uniforms.uCrownBox=Aa.box,ee.uniforms.uLeafKeep=cn.uniforms.uLeafKeep,ee.uniforms.uBarkFlat=vp,ee.vertexShader=Kl+Fx+ee.vertexShader.replace("#include <project_vertex>",Hx+Nx+"#include <project_vertex>"),X&&(ee.fragmentShader=`uniform vec3 uBarkFlat; varying float vGirth;
`+Qm+ee.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`+Rm))}};j(k,!0),j(V,!1),V.customProgramCacheKey=()=>"wood-depth-v346"}r.customDepthMaterial=V}else if(M){let U=await yp(r);kt.init(U),ff.push(r);let W=Ll(r.geometry);ca(k,"tree",Jo(r.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,W),T&&R&&gp(I);let V=k.onBeforeCompile;if(k.onBeforeCompile=j=>{if(V&&V(j),T){j.uniforms.uOilSun=_t,j.uniforms.uOilLive=Jt,j.uniforms.uCanopyC=Pc.centers,j.uniforms.uCanopyR=Pc.radii,j.uniforms.uCanopyRight=Pc.right,j.uniforms.uCanopyDepth=Pc.depth;let O=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
            `,X=`uniform vec3 uOilSun; uniform float uOilLive;
`,re=Jo(r.geometry,"_leaf_pivot")?pp:"";re&&(j.uniforms.uCrownMask=Aa.mask,j.uniforms.uCrownBox=Aa.box,j.uniforms.uLeafKeep=cn.uniforms.uLeafKeep);let ee=Jo(r.geometry,"_leaf_seed");j.vertexShader=X+(re?Kl:"")+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed;
`+j.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`${re}
             vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${Jo(r.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${ee?"_leaf_seed":"0.5"};
             #include <project_vertex>`),j.fragmentShader=Ho+O+V1+`uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed; varying float vLightBias;
            `+j.fragmentShader.replace("#include <map_fragment>",Vl).replace("#include <opaque_fragment>",`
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
              #include <opaque_fragment>`)}j.fragmentShader=j.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},T){let j=new Hr({depthPacking:Fr,map:I,alphaTest:.5,side:lt});ca(j,"tree",Jo(r.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,W);let O=j.onBeforeCompile;j.onBeforeCompile=X=>{O(X),Jo(r.geometry,"_leaf_pivot")&&(X.uniforms.uCrownMask=Aa.mask,X.uniforms.uCrownBox=Aa.box,X.uniforms.uLeafKeep=cn.uniforms.uLeafKeep,X.vertexShader=Kl+X.vertexShader.replace("#include <project_vertex>",pp+`
#include <project_vertex>`)),X.fragmentShader=X.fragmentShader.replace("#include <map_fragment>",Vl)},j.customProgramCacheKey=()=>"leaf-depth-v223-"+r.name,r.customDepthMaterial=j}k.customProgramCacheKey=()=>"treecards-"+r.name,console.log(`tree cards: ${r.geometry.attributes.position.count} verts, tint ${C?"COLOR_0":"none"}, canopy ${kt.height.toFixed(1)} m x ${kt.uWidth.value.toFixed(1)} m`)}else r.name.includes(we.substrings.clothes)&&(r.userData.shadowDynamic=!0,t1(k),Et.pending=r);let P=C&&!I&&!z&&!(y?.name||"").startsWith(we.prefixes.housePart)||S,H=r.userData.uniformPlaster||L||F||D||z||M||P;H||rn(k,_t,Lt,Jt,{wind:r.name===we.nodes.tree||Q,turf:r.parent?.name===we.nodes.island,glass:!!y?.name?.startsWith(we.prefixes.houseWindow),roof:y?.name===we.materials.roofPaint1||y?.name===we.materials.roofPaint2,bark:Q,soft:r.name.includes(we.substrings.clothes),stiff:qe&&r.name.includes(we.substrings.clothes),skim:y?.name===we.materials.boat||y?.name===we.materials.pier,trim:y?.name===we.materials.houseRoofEdgeTrim,houseCentre:new Y(...ol.center),ground:r.parent?.name===we.nodes.island?Mo:null,bank:{level:Qr.level,time:Qo.t}}),r.userData.keepPainted=!0,r.userData.shadowRole={material:y?.name,cast:r.castShadow,receive:r.receiveShadow,response:M?"translucent canopy":P?"meadow":H?"authored sun/fill":"shared sun/fill"};let G=r.geometry.userData.lod&&s.get(r.geometry.userData.lod.id);G&&Mr?G.near?r.userData.lodPending={near:G.near,far:G.far||null}:G.far&&(r.userData.lod={near:r.geometry.index,far:G.far,on:"near"},Mr.add(r)):Rn&&!G&&!P&&!M&&!S&&r.geometry.index&&r.geometry.index.count>=Ul*3&&Rn.push(r),fa&&!P&&!M&&!S&&r.geometry.index&&r.geometry.index.count>=Ul*3&&fa.push(r)},A=[];t.traverse(r=>{r.isMesh&&A.push(r)});let d=[],h=performance.now();for(let r=0;r<A.length;r++){let v=A[r];performance.now()-h>4&&(no({type:"stage",stage:"building",frac:r/A.length}),await sn(),h=performance.now()),lf=performance.now();let y=performance.now();await a(v),ht&&d.push([v.name,Math.round(performance.now()-y)])}ht&&(Ye.visits=d.sort((r,v)=>v[1]-r[1]).slice(0,8)),Ye.visited=performance.now(),Xe.add(t),of.push(t),Ve.doors=(()=>{let r=t.getObjectByName(we.nodes.house);return r?Pn.map(v=>r.localToWorld(new Y(...v.at))):[]})(),n&&(Ve.view=$m(n,xt)),Ve.door=Ve.doors[0]||null;{let r=t.getObjectByName(we.nodes.house);if(r){r.updateWorldMatrix(!0,!1);let v=r.matrixWorld.clone().invert(),y=new Y;As.setKeepOut((I,C)=>(y.set(I,r.matrixWorld.elements[13],C).applyMatrix4(v),y.x>-5.3&&y.x<8.32&&y.z>-8.18&&y.z<1.16))}}let f,i=!1;Ve.prefetch=()=>{if(i||Ze.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;i=!0;let r=_A(ti);f=caches.open("isola-world").then(async v=>{if(await v.match(r))return null;let y=await fetch(r,{priority:"low"});if(!y.ok)return null;let I=0,C=ti?2462296:2175484,R=await(y.body&&typeof TransformStream=="function"?new Response(y.body.pipeThrough(new TransformStream({transform(T,M){I+=T.byteLength,Ve.state==="loading"&&(Ve.progress=Math.max(Ve.progress||0,.55*Math.min(I/C,1))),M.enqueue(T)}}))):y).blob();return R.size!==(ti?2462296:2175484)?null:(v.put(r,new Response(R)).catch(()=>{}),R)}).catch(()=>null),f.then(()=>setTimeout(()=>{f=null},15e3))},Ve.load=async()=>{if(Ve.state!=="idle"||Ze.has("nohouse"))return;Ve.state="loading",Ve.t0=performance.now();let r=Ve.T={};Ve.progress=0;let v=f;f=null;let y,I=us;try{if(y=jx(),ti){let Q=new aa().setWorkerLimit(li).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(je);I=new Bi().setMeshoptDecoder(ma).setKTX2Loader(Q)}let{loadInterior:C}=await import("./interior-Q3ZSZ7U5.js");await C({approaching:v,yieldTask:sn,THREE:Je,scene:Xe,loader:I,phone:ti,still:Uo,levelsWorker:Ze.has("nolevels")?null:new URL("./simplify-worker.js?v="+Tn,import.meta.url).href,onProgress:Q=>{Ve.T===r&&Ve.state==="loading"&&(Ve.progress=Math.max(Ve.progress,Q))},root:t,collide:vo,memoryTier:qe,marks:r,lookat:pf,pose:Ze.get("interior"),renderer:je,camera:Ke,fly:pn,clipAlso:[we.nodes.meadow,we.nodes.island],roof:{box:Gc,names:we}}),Ve.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-Ve.t0)} ms`),Ve.pending&&(Pr().show("100%",null),window.HOUSE_WALK.enter())}catch(C){Ve.state="failed",Pr().hide(),console.error("the house failed to load",C)}finally{Ve.pending&&(Ve.pending=!1,hn.releaseMovement()),y?.(),I!==us&&I.ktx2Loader.dispose()}},Ze.has("interior")&&Ve.load();let l=()=>{--cf===0&&ma.useWorkers?.(0),ua&&ua.dispose()},m=async()=>{let r=y=>no({type:"stage",stage:"warming",frac:y}),v;for(let y=0;y<2;y++)try{r(.035),v=await(Uc||(ds||Zp()).then(I=>wp(I,li)));break}catch(I){console.warn("meadow load",I),await Promise.allSettled([Ri(Rp),Ri(kp)])}finally{Uc=ds=null}if(l(),!v){xh("The meadow could not load.");return}{r(.09);let y=v.scene;v=null,y.userData.terrainProfile!==da.version&&console.warn("meadow: terrain profile "+y.userData.terrainProfile+" vs the core's "+da.version);let I=[];y.traverse(C=>{C.isMesh&&I.push(C)});for(let C of I)await Xo(),await a(C);if(r(.19),co&&co.clearMeadow(y,BA),Ra(y,new Set),Zo.length&&!Ze.has("capture")){y.updateMatrixWorld(!0);let C=Zo[0].mesh,Q=[...IA(),Bf.material(C.material)].filter(R=>R!==C.material).map(R=>QA(C,R));await v0(Je,je,Xe,y,Q,"meadow",null,R=>r(.19+.19*R)).catch(R=>console.warn("meadow staging",R))}Xe.add(y),of.push(y),Ye.meadowReady=performance.now(),FA().then(C=>{C&&console.info(`cache: ${C} old world file${C>1?"s":""} removed`)})}};{let r=await Gx,v=null,y=null;if(t.traverse(I=>{I.isMesh&&I.userData.treeBark&&I.geometry.attributes._tree_id&&(v=I),I.isMesh&&I.userData.treeCards&&I.geometry.index&&Jo(I.geometry,"_leaf_pivot")&&(y=I)}),v&&r&&zm(r,sa(v.geometry),y&&sa(y.geometry)))if(vp.value.setRGB(...r.flat),Bm(v.geometry,Float32Array.from(r.girth,I=>I>=255?1:I/1e3)),v.geometry.userData.pruned===(qe?"phone":"full")){if(Ye.treePrune={mode:"baked"},y){let I=_l(y.geometry,"_leaf_seed");cn.attach(y,C=>I.getX(C),!0)}}else{let I=R=>Px(t,cn.keep,r,R==="off"?null:T=>{let M=r.unitOf1[T];return M!==65535&&(r.flags[M]&(R==="all"?1:2))!==0},Xo),C=new Map;for(let R of ht?Dc:[dt.treePrune])await sn(),C.set(R,await I(R));await sn(),hs=_m({data:r,bark:v,leaf:y,leafLod:cn,leafRows:y&&sa(y.geometry),judge:R=>C.get(R),keepFull:ht});let Q=hs.apply(dt.treePrune);Ye.treePrune=Q,console.info(`crown (${Q.mode}): ${Q.shootsDropped} of ${Q.shoots} shoots out (${Q.judged} judged bare or outside), bark ${Q.bark[0]} -> ${Q.bark[1]} tris${Q.barkFar?`, its far level ${Q.barkFar[0]} -> ${Q.barkFar[1]}`:""}, leaves ${Q.leaf?Q.leaf[0]+" -> "+Q.leaf[1]:"-"} tris (drawn ${Q.leavesDrawn}) in ${Q.ms} ms`)}else if(v&&console.warn("tree-prune.bin does not fit this world file; the crown is drawn whole"),y){let I=_l(y.geometry,"_leaf_seed");cn.attach(y,C=>I.getX(C))}if(ht&&(window.CROWN_PRUNE=hs),v&&!v.castShadow){let I=i1(v.geometry.attributes.position,oa.trunk_base_world,10.5);I&&(Xe.add(I),kn.push(I))}}Ye.twigs=performance.now(),await sn();let u=G1(t,we);if(u){if(to.has("warp"))for(let r of u.spots)r.add(Ux(r,Gc));jc.setRoof(u.spots,u.yaw)}t.traverse(r=>{r.isMesh&&r.material?.name===we.materials.chimneyFlue&&r.material.color.setHex(1971729)});{let r=t.getObjectByName(we.nodes.house),v=null;if(t.traverse(y=>{y.isMesh&&y.material?.name===we.materials.doorStep&&(v=y)}),r){r.updateWorldMatrix(!0,!1);let y,I,C=[];r.traverse(z=>{z.material?.name?.startsWith(we.prefixes.houseWindow)&&z.geometry.attributes.position.count===4&&C.push(z),z.material?.name===we.materials.houseRearDoor&&(y=z),z.material?.name===we.materials.housePaintRetint&&(I=z)}),Zd(t,we,r);let Q=jA(),R=JA(),T=new Ar().setFromMatrix4(r.matrixWorld).invert();for(let z of[Q,R])Zi(z.material,_t,Lt,Ho,Jt,null,z===R),z.userData.houseWarp=!0,z.castShadow=!0,z.userData.keepPainted=!0,r.add(z),fs.add(z);Q.geometry.boundingSphere.radius+=.09,Q.customDepthMaterial=new Hr({depthPacking:Fr,side:lt});for(let z of[Q.material,Q.customDepthMaterial])Iu(z,An,Qo.t,T);Ad(Je,y,z=>rn(z,_t,Lt,Jt),I,r,C);let{w:M,d:S}=Er,k=r.localToWorld(new Y(Er.x,0,Er.z)),_=new Y(1,0,0).transformDirection(r.matrixWorld),L=new Y(0,0,1).transformDirection(r.matrixWorld),F=new Le(_.x,_.z).normalize();fn.c.value.set(k.x,k.z,F.x,F.y),fn.half.value.set(M/2+.06,S/2+.06),Mo&&(Mo.uniforms.uStoneFrame.value.copy(fn.c.value),Mo.uniforms.uStoneHalf.value.set(M/2,S/2));let D=r.localToWorld(new Y((xt.x[0]+xt.x[1])/2,0,(xt.z[0]+xt.z[1])/2));if(fn.hc.value.set(D.x,D.z,F.x,F.y),fn.hh.value.set((xt.x[1]-xt.x[0])/2-.42,(xt.z[1]-xt.z[0])/2-.42),Mo&&(Mo.uniforms.uHomeFrame.value.copy(fn.hc.value),Mo.uniforms.uHomeHalf.value.copy(fn.hh.value)),v){v.updateWorldMatrix(!0,!1);let z=v.geometry.index?v.geometry.toNonIndexed():v.geometry.clone(),N=r.matrixWorld.clone().invert().multiply(v.matrixWorld),P=z.attributes.position,H=new Y,G=new Y,U=[],W=-1e9,V=1e9;for(let O=0;O<P.count;O+=3){let X=0,re=0;for(let ce=0;ce<3;ce++)H.fromBufferAttribute(P,O+ce).applyMatrix4(N),X+=H.x/3,re+=H.z/3;if(!(X>1.3&&X<3.16&&re>.62&&re<1.56)){U.push(O);continue}for(let ce=0;ce<3;ce++)G.fromBufferAttribute(P,O+ce).applyMatrix4(v.matrixWorld),W=Math.max(W,G.y),V=Math.min(V,G.y)}if(W>-1e8){let O=new at;for(let[te,$]of Object.entries(z.attributes)){let Z=new $.array.constructor(U.length*3*$.itemSize);U.forEach((pe,ue)=>Z.set($.array.subarray(pe*$.itemSize,(pe+3)*$.itemSize),ue*3*$.itemSize)),O.setAttribute(te,new Ue(Z,$.itemSize,$.normalized))}v.geometry.dispose(),v.geometry=O,V-=.23;let X=W-V,re=Eu(M,X,S);re.applyMatrix4(new nt().makeBasis(_,new Y(0,1,0),L).setPosition(k.x,V+X/2,k.z)),re.applyMatrix4(v.matrixWorld.clone().invert());let ee=v.material.clone();Zi(ee,_t,Lt,Ho,Jt),bu(ee);let ce=new Ie(re,ee);ce.name="IQ_door_step_stone",ce.castShadow=v.castShadow,ce.receiveShadow=v.receiveShadow,ce.userData={...v.userData},ce.position.copy(v.position),ce.quaternion.copy(v.quaternion),ce.scale.copy(v.scale),v.parent.add(ce)}let j=Pn.find(O=>O.tint&&O.frame===we.materials.doorStep);if(j){let O=v.geometry.index?v.geometry.toNonIndexed():v.geometry,X=O.attributes.position,re=r.matrixWorld.clone().invert().multiply(v.matrixWorld),ee=new Y,ce=[],te=[];for(let $=0;$<X.count;$+=3){let Z=0,pe=0,ue=0,le=1e9;for(let he=0;he<3;he++)ee.fromBufferAttribute(X,$+he).applyMatrix4(re),Z+=ee.x/3,pe+=ee.y/3,ue+=ee.z/3,le=Math.min(le,ee.y);(Z>j.x[0]-.08&&Z<j.x[1]+.08&&ue>j.hinge[1]-.105&&ue<j.hinge[1]+.035&&le>j.y[0]-.025&&pe>j.y[0]+.01?te:ce).push($)}if(te.length){let $=me=>{let he=new at;for(let[Te,Fe]of Object.entries(O.attributes)){let ke=new Fe.array.constructor(me.length*3*Fe.itemSize);me.forEach((se,ge)=>ke.set(Fe.array.subarray(se*Fe.itemSize,(se+3)*Fe.itemSize),ge*3*Fe.itemSize)),he.setAttribute(Te,new Ue(ke,Fe.itemSize,Fe.normalized))}return he},Z=$(ce),pe=$(te);for(let me of[Z,pe])me.computeBoundingSphere(),me.computeBoundingBox();O!==v.geometry&&O.dispose(),v.geometry.dispose(),v.geometry=Z;let ue=v.material.clone();ue.onBeforeCompile=v.material.onBeforeCompile,ue.customProgramCacheKey=v.material.customProgramCacheKey,ue.color.multiply(new ft(...j.tint)),ue.name=v.material.name+"_frame";let le=new Ie(pe,ue);le.name="IQ_rear_door_frame",le.castShadow=v.castShadow,le.receiveShadow=v.receiveShadow,le.userData={...v.userData},le.position.copy(v.position),le.quaternion.copy(v.quaternion),le.scale.copy(v.scale),v.parent.add(le)}}}}}console.info("shadow-audit-v166 "+JSON.stringify(la.map(r=>({name:r.name,...r.userData.shadowRole,movingDepth:!!r.customDepthMaterial}))));{let r=t.getObjectByName(we.nodes.island),v=new pt().setFromObject(r||t);An.init(v)}if(window.S=Xe,window.RENDERER=je,window.CAM=Ke,window.CTRL=mf,window.PHYS={Wind:ms,Grass:An,Tree:kt,Cloth:Et,Part:xf},n2(!0),Ye.halve0=performance.now(),qe){let r=[];x0(Xe,v=>r.push(v),ha);for(let v of r)Mi(v,1024)&&await Xo()}Ye.halve=performance.now();let x=Rn&&Rn.length?ip(Xe,Rn):[],p=fa&&fa.length?lp(fa):null,w=r=>!!r.material?.name?.includes(we.substrings.bark),B=r=>r.name===we.nodes.island||r.parent?.name===we.nodes.island||!!r.geometry.attributes._leaf_pivot||!!r.geometry.attributes._root3q||r===Et.mesh||r===Et.pending;if(Mr&&sr&&!Ze.has("fulldetail")){oi=Ol(ql(Xe,3e3,B));for(let{o:r}of oi)w(r)&&(r.userData.keepThin=0)}nf=SA(la,we),Op=[...nf,...ai.flatMap(r=>r.meshes).map(r=>({mesh:r,drift:.95}))];{let r=t.getObjectByName(we.nodes.house);r&&(r.updateWorldMatrix(!0,!1),rf=fl(r.matrixWorld))}Xe.traverse(r=>{let v=gc(r,we);v&&Uo.add(r,v)});let g=Ra(Xe,new Set([(Et.mesh||Et.pending)&&(Et.mesh||Et.pending).geometry,...x.map(r=>r.geometry)]));if(console.info(`memory: ${(g/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Ye.release=performance.now(),to.has("warp")){let r=Gc,v={uHB0:{value:r.min.clone()},uHB1:{value:r.max.clone()}},y=C=>{Object.assign(C.uniforms,v);let Q=/uniform mat4 uShMatrix/.test(C.vertexShader)&&/vShCoord\s*=/.test(C.vertexShader);C.vertexShader=`uniform vec3 uHB0, uHB1;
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
          #include <project_vertex>`)},I=C=>{if(C.userData.warped)return;C.userData.warped=!0;let Q=C.onBeforeCompile,R=C.customProgramCacheKey.bind(C);C.onBeforeCompile=(T,M)=>{Q&&Q(T,M),y(T)},C.customProgramCacheKey=()=>R()+"-warp",C.needsUpdate=!0};Xe.traverse(C=>{if(!(!C.isMesh||!C.userData.houseWarp)){for(let Q of Array.isArray(C.material)?C.material:[C.material])I(Q);C.castShadow&&(C.customDepthMaterial?I(C.customDepthMaterial):(C.customDepthMaterial=new Hr({depthPacking:Fr}),I(C.customDepthMaterial),C.userData.shadowStatic=!0))}})}let E=la.find(r=>r.userData.treeBark)?.material.map,b=KA(oa.trunk_base_world,lo,E);if(rn(b.material,_t,Lt,Jt,{bark:!0}),b.castShadow=!0,b.userData.shadowStatic=!0,Xe.add(b),Uo.add(b,.05),fs.add(b),Mo&&to.has("grass")){let r=Ju(lo,An,o,co?.footprint,pa.island);rn(r.material,_t,Lt,Jt,{leafy:!0}),Xe.add(r),Uo.add(r,gc(r,we));let v=o&&Xu(lo,An,o,qe);v&&(rn(v.material,_t,Lt,Jt,{turf:!0}),Xe.add(v),qp.add(v),Uo.add(v,gc(v,we)));{let y=pd(lo,Qr.level.value,(I,C,Q)=>Hs(I,C,o,co?.footprint)<Q,qe);rn(y.material,_t,Lt,Jt),Xe.add(y),Uo.add(y,.05),qe&&kn.push(y)}{let y=L1(lo,{level:Qr.level,time:Qo.t},qe);rn(y.material,_t,Lt,Jt,{leafy:!0}),Xe.add(y),y.userData.lod={near:y.geometry.index,far:new Ue(new y.geometry.index.array.constructor(0),1),on:"near"},af.add(y),kn.push(y);let I=F1(lo,{level:Qr.level},qe);I.userData.lod={near:I.geometry.index,far:y.userData.lod.far,on:"near"},Xe.add(I),af.add(I),kn.push(I)}}if(to.has("tree")){let[r,v,y,I]=await Promise.all([fetch("./tree-grown.bin?v="+ln).then(k=>k.arrayBuffer()).then(rd),fetch("./tree-masses.json?v="+ln).then(k=>k.json()),fetch("./tree-paint-value.json?v="+ln).then(k=>k.json()),new Nn().loadAsync("./tree-paint-value.png?v="+ln)]);I.colorSpace=fr,I.minFilter=Ut,I.generateMipmaps=!1;let C=oa.trunk_base_world,Q=r.cutY,R=null,T=null;if(Xe.traverse(k=>{if(k.userData.treeCards&&(R=R||k.material.map,k.visible=!1,k.castShadow=!1),k.userData.treeBark){T=T||k.material.map;let _=k.material,L=_.onBeforeCompile,F=_.customProgramCacheKey.bind(_);_.onBeforeCompile=(D,z)=>{L&&L(D,z),D.vertexShader=`varying float vCutY;
`+D.vertexShader.replace("#include <project_vertex>",`vCutY = (modelMatrix * vec4(transformed, 1.0)).y;
#include <project_vertex>`),D.fragmentShader=`varying float vCutY;
`+D.fragmentShader.replace("void main() {",`void main() {
 if (vCutY > `+Q.toFixed(3)+") discard;")},_.customProgramCacheKey=()=>F()+"-cut",_.needsUpdate=!0,k.castShadow=!1}}),!R){R=ua?await ua.loadAsync("./tree-leaf-atlas.ktx2?v="+ln):await new Nn().loadAsync("./tree-leaf-atlas.webp?v="+ln),R.flipY=!1,R.colorSpace=mo,R.wrapS=R.wrapT=ys,R.needsUpdate=!0,gp(R);let[k,_]=r.treeBox;kt.init(new pt(new Y(...k),new Y(..._))),vo.trunk&&(vo.trunk.x=C[0],vo.trunk.z=C[2])}let M=y.base,S={tex:I,box:new vt(M[0]+y.x0,M[1]+y.y0,1/(y.x1-y.x0),1/(y.y1-y.y0))};for(let k of nd({grown:r,atlas:R,barkMap:T,leafCutout:Vl,domes:v.masses,sun:_t,shadow:Lt,shadowFrag:Ho,tree:kt,time:Qo.t,paint:S,trunk:{cutY:Q,uv:r.run,base:C},wind:ms,sceneSun:_t,sceneLive:Jt}))Xe.add(k)}(async()=>{no({type:"stage",stage:"warming"});let r=Promise.resolve(null);co&&(r=co.build().catch(M=>(console.error("station failed",M),null)));try{await m()}catch(M){console.error("meadow",M),tr("The meadow could not load.");return}let v=await r;co&&v&&(fs.add(co.picnic),fs.add(co.seat)),await sn();try{await un.prepare(Xe,Ke)}catch(M){console.warn("compileAsync",M)}Ye.compiled=performance.now();let y=[];if(x0(Xe,M=>{!M.isDataTexture&&!M.isVideoTexture&&!M.isCubeTexture&&M.version&&M.image?.width&&M.image?.height&&M.image.complete!==!1&&y.push(M)}),await kA(je,y,M=>no({type:"stage",stage:"warming",frac:.415+.15*M})),Ye.uploaded=performance.now(),Ye.programs=await DA(je,sn),Ye.bindings=performance.now(),!Ze.has("capture")){let M=A.filter(S=>S.visible&&!S.isSkinnedMesh&&!S.geometry.userData.dynamic&&!Array.isArray(S.material)&&S.geometry.attributes.position?.count>=16e3);if(M.length){let S=k=>no({type:"stage",stage:"warming",frac:.565+.185*k});await v0(Je,je,Xe,new Yt,M,"island",null,S).catch(k=>console.warn("island staging",k))}}Ye.staged=performance.now(),no({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(M=>requestAnimationFrame(M));let I=performance.now();If(),Ye.warm=[Math.round(performance.now()-I)],no({type:"stage",stage:"warming",frac:.94});let C=TA(je.getContext());if(Et.pending){let M=Et.pending;await Et.prepare(M,sn),Et.pending=null;let S=s1(_=>rn(_,_t,Lt,Jt));if(Xe.add(S),fs.add(S),qe&&(S.castShadow=!1,kn.push(S)),!M.castShadow){let _=c1(Et);_&&(Xe.add(_),kn.push(_))}let k=M.userData.lodPending;if(k&&Mr){M.userData.lodPending=null;for(let _ of["near","far"])k[_]&&(k[_]=Et.line.thin(k[_]));M.userData.lod={near:k.near,far:k.far,on:"near"},M.geometry.setIndex(k.near),Mr.add(M)}}await C,no({type:"stage",stage:"warming",frac:1}),await sn(),Ye.warmed=performance.now(),y0(Xe,je,ha),setTimeout(()=>y0(Xe,je,ha),15e3),Ye.ready=performance.now(),!Ze.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let M=document.querySelector("meta[name=rooms]")?.getAttribute("content");M&&!Ze.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:M,fetchPriority:"low"}))},4e3),co&&v&&import("./host-USDTMHKU.js").then(({createSeat:M})=>{ao=M({renderer:je,camera:Ke,scene:Xe,station:co,sea:Dn,pano:ar.panoTex,onChange:S=>{As.setQuiet(S),S||(Ke.fov=pn.fov0,Ke.updateProjectionMatrix(),hn.releaseMovement(),hn.syncFromCamera())}}),ht&&(window.FISHSEAT=ao),ao&&Ze.get("fish")==="seat"&&ao.sit()}).catch(M=>console.warn("the fishing seat did not load",M)),co&&ht&&(window.STATION=co);let Q=(M,S)=>Math.round(Ye[S]-Ye[M]);console.info(`load: fetch ${Q("t0","fetched")} ms, parse ${Q("fetched","parsed")} ms, build ${Q("parsed","visited")} ms, finish ${Q("visited","ready")} ms (warm-up included)`),window.T_LOAD=Ye;let R=document.getElementById("loading");if(R.style.opacity=0,setTimeout(()=>R.remove(),700),no({type:"ready"}),t2.ready(),$c.ready(),ht&&Ze.get("off")){let M=new Set(Ze.get("off").split(","));if(M.has("post")&&o2(!1),M.has("mirror")&&(dt.noMirror=!0),M.has("shadow")&&(je.shadowMap.enabled=!1),M.has("meadow"))for(let{mesh:S}of Zo)S.visible=!1;M.has("tree")&&Xe.traverse(S=>{S.isMesh&&S.geometry.attributes._tree_id&&(S.visible=!1)}),M.has("water")&&Dn&&(Dn.visible=!1),console.info("off: "+[...M].join(", "))}if(us.loadAsync("./fish.glb?v="+ln).then(M=>{let S=null;M.scene.traverse(k=>{k.isMesh&&!S&&(S=k)}),S&&As.leap.setModel(S)}).catch(M=>console.warn("fish.glb did not load; no fish leaps",M)),p){for(let M of p)Uo.has(M.o)&&(M.corners=M.positions.slice());Ye.lightenPending=!0,fp(p,{workerUrl:new URL("./simplify-worker.js?v="+Tn,import.meta.url).href,ratio:.04,error:.4,fine:{errors:Lx,moving:fa.filter(M=>M.customDepthMaterial?.customProgramCacheKey?.()==="wood-depth-v346"||M===Et.mesh||M===Et.pending)}}).then(M=>{Ye.mirrorFar=M;for(let S of p)S.o.userData.lod&&sf.add(S.o),S.corners&&(Uo.levelsOf(S.o,S.corners),S.corners=null);console.info("mirror levels (desktop): "+M.map(S=>`${S[0]} ${S[1]} -> ${S[2]}`).join("; ")+` in ${M[0]?M[0][3]:0} ms`)},M=>console.warn("mirror levels failed; the mirror keeps every triangle",M)).finally(()=>{Ye.lightenPending=!1})}let T=()=>{if(!oi)return;let M=ql(Xe,3e3,k=>B(k)||oi.some(_=>_.o===k)).filter(k=>k.geometry.attributes.position.array),S=Et.mesh?.userData.lod?[Et.mesh]:[];Ap([...oi,...Ol([...M,...S])],{workerUrl:new URL("./simplify-worker.js?v="+Tn,import.meta.url).href,each:k=>{k.o.userData.lod.fine&&jp.add(k.o),Uo.has(k.o)&&Uo.levelsOf(k.o,k.positions)}}).then(k=>{Ye.eyeLevels=k,console.info("eye levels (phone): "+k.map(_=>_.join(" ")).join("; ")+` in ${k.ms} ms`)},k=>console.warn("no eye levels; the near ones stay",k))};if(Rn?.length||T(),Rn&&Rn.length){Ye.lightenPending=!0;let M=(Et.mesh||Et.pending)&&(Et.mesh||Et.pending).geometry;cp(Rn,x,{workerUrl:new URL("./simplify-worker.js?v="+Tn,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([M])}).then(S=>{Ye.lightened=S;for(let k of Rn)k.userData.lod&&(Mr.add(k),Uo.levelsOf(k));console.info("lightened (phone): "+S.map(k=>`${k[0]} ${k[1]} -> ${k[2]} near / ${k[3]} far tris`).join("; ")+` in ${S[0]?S[0][4]:0} ms`)},S=>{console.warn("lightening failed; the phone keeps every triangle",S),Ra(Xe,new Set([(Et.mesh||Et.pending)&&(Et.mesh||Et.pending).geometry]))}).finally(()=>{Ye.lightenPending=!1,Ye.lighten=performance.now(),T()})}if(dn.readyAt||(dn.readyAt=performance.now()),qe){let M=new ko,S=new nt,k=new Zt;Et.seen=()=>{let _=Et.mesh;return!_||_.castShadow||!_.visible?!!_&&_.castShadow:(_.geometry.boundingSphere||_.geometry.computeBoundingSphere(),k.copy(_.geometry.boundingSphere).applyMatrix4(_.matrixWorld),k.radius+=1,S.multiplyMatrices(Ke.projectionMatrix,Ke.matrixWorldInverse),M.setFromProjectionMatrix(S),M.intersectsSphere(k))}}Ze.get("tier")==="phone"&&mn.wholeLadder()})()},e=>{Ri(Zl),console.error("island_world.glb failed to parse",e),tr("The island could not load.")});var e2=!0,un=pm({renderer:je,samples:ht&&+Ze.get("msaa")||(qe&&!df?4:2),halfKuwahara:!1});Dp=!0;RA(un.target);ht&&(window.POST=un);var t2=Am({renderer:je,scene:Xe,extraTextures:ha,build:Tn,overlay:Ze.has("stats"),tier:()=>({memory:qe,touch:document.body.classList.contains("touch"),applied:dn.applied,ladderOn:dn.on}),load:()=>Ye,targets:()=>{let e=je.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...un.targets()),Dn){let n=Dn.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return ni.light&&ni.light.shadow.map&&t.push({name:"shadow",w:ni.light.shadow.mapSize.x,h:ni.light.shadow.mapSize.y,bpp:8}),Yc.cache&&t.push({name:"shadow cache",w:Yc.cache.width,h:Yc.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(Qo.on=!1);Pp();function o2(e){e2=e}var{SUN:ni,placeSun:Xx,setLiveLight:n2,updateShadowMapSize:$x,updateShadowUniforms:Zx}=Hm({scene:Xe,oilSun:_t,plasterLive:Jt,visibleSunOn:hf,shadow:Lt,knobs:dt}),Yc=Nm({renderer:je,light:ni.light,knobs:dt});ht&&(window.SHADOW_CACHE=Yc);{let e=je.shadowMap,t=e.render,n=kt,o=new Le,s=n.uBranch.value.map(()=>new Le);e.render=function(...c){if(!(qe&&dt.shadowHold&&dt.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,c);let a=n.uFlutter.value,A=[wt.heave.value,wt.roll.value,wt.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((d,h)=>{s[h].copy(d),d.set(0,0)}),n.uFlutter.value=0,wt.heave.value=wt.roll.value=wt.pitch.value=0;try{return t.apply(this,c)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((d,h)=>d.copy(s[h])),n.uFlutter.value=a,[wt.heave.value,wt.roll.value,wt.pitch.value]=A}}}if(ht){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:Y,MathUtils:Qt,camera:Ke,FLY:pn,setCamMode:Np,restoreHero:gf,LOOKAT:pf,HOME_DROP:_p,postMat:un.material,Wind:ms,WIND:Qo,placeSun:Xx,HORIZON:Dx,applyHorizon:Hp,COLLIDE:vo,groundY:lo,windowVariants:Ac,TERRAIN_PROFILE:da,setPainterly:o2,setLiveLight:n2,VISIBLE_SUN:Zc,BUILD:Tn})}var e5=document.getElementById("fps"),jl=0,Jl=performance.now(),ri=performance.now(),cs=0,Wc=0,ls=va;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{ri=performance.now()},{passive:!0});var Ep=0,Xl=performance.now(),$l=new Y;function r2(){if(!Ve.door||Ve.state==="ready"||Ve.pending||Ze.has("nohouse"))return;Ke.getWorldDirection($l);let e=!1;for(let t of Ve.doors){let n=t.x-Ke.position.x,o=t.z-Ke.position.z,s=Math.hypot(n,o);s>30||Math.abs(Ke.position.y-t.y)>3||(Ve.state==="idle"&&s<20&&Ve.prefetch(),s<4.5&&n*$l.x+o*$l.z>.35*s&&(e=!0))}Ve.byDoor=e,e?Pr().show(Ve.state==="failed"?"try again":yA.in,()=>{pn.on||Np("fly"),hn.releaseMovement(),Ve.pending=!0,Pr().show("0%",null),Ve.state==="failed"&&(Ve.state="idle"),Ve.load()}):Pr().hide()}var Oc=zA(je.getContext()),bp={position:new Y,rotation:new $t,projection:new nt,w:0,h:0,remember(){this.position.copy(Ke.position),this.rotation.copy(Ke.quaternion),this.projection.copy(Ke.projectionMatrix),this.w=je.domElement.width,this.h=je.domElement.height},unchanged(){return this.w===je.domElement.width&&this.h===je.domElement.height&&this.position.distanceToSquared(Ke.position)<1e-8&&1-Math.abs(this.rotation.dot(Ke.quaternion))<1e-10&&this.projection.equals(Ke.projectionMatrix)}};je.setAnimationLoop(e=>{if(!Ye.ready)return;let t=Oc.ready(),n=performance.now(),o=Ve.pending&&Ve.state==="loading";if(o&&(Pr().show(Math.min(99,Math.round(100*Ve.progress))+"%",null),(!t||!mn.resizePending)&&bp.unchanged()&&(Oc.slow||Ve.view?.covered(Ke)))){Wc=cs=0,Xl=n;return}hn.active()&&(ri=n);let s=!(ao&&ao.busy)&&n-ri>(ls?2e4:2e3),c=dt.dragFps!==!1&&n-ri<400,A=s&&window.HOUSE_WALK?.cat?.inAction()?ls?1e3/30:1e3/60:ls?1e3/20:1e3/30,d=o?1e3/12:s?A:ls&&!c?1e3/30:0;if(ht&&(window.__rest={idle:s,minInterval:d,sinceInput:Math.round(n-ri),touch:ls}),e>0||(e=n),d||(cs=0),d){if(e<cs-4)return;cs=e-cs>d?e+d:cs+d}let h=performance.now(),f=Wc?e-Wc:h-Xl;Wc=e;let i=f/1e3,l=Math.min(i,s?1/15:1/30),m=Math.min(i,.1);dn.on&&dn.readyAt&&h-dn.readyAt>3e3&&!s&&!o&&mn.tierStep(f,h,ls?40:20),dn.readyAt&&t2.frame(f),Xl=h,Qo.on&&(Ep+=l,ms.step(l),An.step(l),kt.step(l),Et.step(l)),Qo.t.value=Ep,ar.update(m),As.update(m),jc.update(m),t&&a2(),ao&&ao.busy?ao.tick(m):(pn.on?Up(m):Wp(m),r2(),ga.tick(m)),xf.update(Ke.position,h/1e3),h-Jl>=500&&(e5.textContent=`${Math.round(jl*1e3/(h-Jl))} fps \xB7 wind ${ms.U.toFixed(1)} m/s`,jl=0,Jl=h),!pn.on&&!(ao&&ao.busy)&&(mf.update(),Gp(null)),ao&&ao.near(Ke.position),t&&(jl++,If(e),Ve.state==="loading"||Ve.state==="idle"&&Ve.byDoor?(bp.remember(),Oc.submitted()):Oc.clear())});var qc=!0,Bp=-1,Ip=0,Af=0;function a2(){mn.resizeForFrame()&&(Ke.aspect=innerWidth/innerHeight,pn.fov0=Fp(Ke.aspect),ao?.busy||(Ke.fov=pn.fov0),Hp())}function If(e=performance.now()){mn.resizePending&&a2(),window.HOUSE_WALK?.cat?.advance(e),hs&&dt.treePrune!==hs.mode&&hs.apply(dt.treePrune),Af++;let t=.5*je.domElement.height*Math.abs(Ke.projectionMatrix.elements[5]),n=cn.update(Math.hypot(Ke.position.x-kt.cx,Ke.position.z-kt.cz),t);if(cn.main(),qe){Vc.update(Ke);let A=Mr.update(Ke),d=performance.now();(dt.shadowHold&&dt.shadowEveryFrame!==!0?A||Math.abs(n-Bp)>.05||d-Ip>4e3:dt.shadowEveryFrame!==!1||(Af&1)===1)&&(qc=!0,Bp=n,Ip=d),je.shadowMap.autoUpdate=!1,je.shadowMap.needsUpdate=qc,qc=!1}fs.update(Ke)&&(qc=!0),dt.eyeLevel!==!1&&(sf||jp)?.eye(Ke,t,dt.eyePx),qp.update(Ke),af.update(Ke);for(let A of ai)A.update(Ke);si&&si.updateCamera(Ke,Qr.level,ao?.busy,ao&&co.SEAT),$x(),Zx(),Nd(Qo.t.value),Xc.value=dt.lodOff?0:1,dt.mirrorKeep!==void 0&&(bf.value=dt.mirrorKeep),g0(Ke,1,Xc.value>=.5,dt.lodRangeOff),Bf.update(Ke);let o=window.HOUSE_WALK,s=(o?o.byClosedWall:Ve.byDoor)&&dt.doorView!==!1&&Ve.view,c=dt.roomView!==!1&&o?.windows,a=ao?.seated&&!qe&&je.shadowMap.autoUpdate&&dt.bankShadows!==!1&&Pm(Ke,_t.value,kt);try{if(a)for(let d of ff)d.castShadow&&(Yl.push(d),d.castShadow=!1);let A=dt.sightLines===!1?null:nf;s&&s.begin(Ke,Dn,Zo,ai,A),c&&c.begin(Ke,o.doors,je.shadowMap,of,Dn,Zo,ai,dt.roomInMirror?null:kn,dt.roomRanges!==!1,A,Ve.view),e2?un.render(Xe,Ke,dt):je.render(Xe,Ke)}finally{for(;Yl.length;)Yl.pop().castShadow=!0;kx(),c&&c.end(),s&&s.end()}}window.RENDER_ONCE=If;ht&&(window.BODIES=Uo);window.STEP=e=>{pn.on?Up(e):Wp(e),r2()};window.HOUSE=Ve;Cp();
