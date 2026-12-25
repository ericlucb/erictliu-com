import{$ as DA,C as en,D as p0,E as g0,F as Ci,G as bA,H as BA,I as Si,J as IA,K as CA,L as SA,M as v0,N as MA,O as QA,P as Mi,R as RA,W as kA,Y as TA,_ as x0,a as xe,aa as zA,b as It,ba as _A,c as Pr,ca as LA,d as gA,ea as ka,f as Bo,fa as y0,ga as Qi,h as Ko,ha as w0,i as Ao,ia as FA,j as yn,ja as HA,ka as Ri,la as NA,ma as ki,n as bi,o as wn,p as vA,q as Bi,r as xA,s as yA,t as pr,u as Qa,v as Ra,w as Un,x as xt,y as EA,z as Gr}from"./chunk-MASPVRAE.js";import{a as Ii,b as m0,c as wA}from"./chunk-ODVZUPLM.js";import{$ as Xf,A as ko,Aa as tA,Ab as Gn,B as Ca,Ba as Ft,Bb as dA,C as Ar,Ca as gi,D as Nf,Da as vi,E as Pf,Ea as To,Eb as hA,F as Gf,Fa as Do,G as Uf,Gb as mA,H as Wf,Ha as oA,I as Of,Ia as xi,J as qf,Ja as Nr,Jb as d0,K as Vf,Ka as Yt,Kb as pA,L as l0,La as nA,Lb as h0,M as Kf,Ma as rA,Mb as Je,Na as Ma,Oa as aA,Pa as Pn,S as Hr,T as ur,Ta as Vo,U as mo,V as Yf,W as jf,X as Jf,Xa as sA,Ya as iA,Z as mi,_ as f0,a as _r,aa as Qt,ab as cA,b as Lr,ba as Le,bb as A0,c as Rf,ca as dr,cb as lA,d as kf,db as fA,eb as yi,f as c0,fa as vt,fb as AA,g as lt,ga as hr,h as Tf,ha as $f,hb as wi,i as Df,ia as $t,ib as Wt,j as zf,ja as j,jb as u0,k as _f,ka as pt,l as Lf,la as Zt,m as Ff,ma as pi,n as ws,na as nt,nb as mr,o as Hn,pa as Sa,q as Nn,qa as ft,sa as it,t as Ut,ta as Zf,ua as Ue,v as hi,va as eA,w as fo,wa as ze,x as Hf,xa as at,y as Fr,ya as Ie,yb as uA,z as Zo,zb as Ei}from"./chunk-TTEOL5T4.js";import"./chunk-WOT6VMZA.js";function PA(e,t,n=!0){let o=e.geometry,s=o.attributes._flower_root,c=o.index;if(!s||!c)return null;let a=[],f=[],d=new Map,u=o.attributes.position,A=new j;for(let w=0;w<c.count;w+=3){let B=c.getX(w),v=Math.floor(s.getX(B)/12)*128+Math.floor(s.getZ(B)/12),E=d.get(v);E||(E={box:new pt,indices:[],ordinal:[],far:[],starts:[]},d.set(v,E));let b=t?.get(B);if(b){for(let r=0;r<b.length;r+=3)f.push(w),E.starts.push(w);E.far.push(...b),a.push(...b)}E.ordinal.push(w);for(let r=w;r<w+3;r++){let p=c.getX(r);E.box.expandByPoint(A.fromBufferAttribute(u,p)),E.indices.push(p)}}if(d.size<2)return null;let i=a.length?Uint32Array.from(f):null;i&&o.setIndex(new Ue(new c.array.constructor(a),1));let l=e.matrixWorld.getMaxScaleOnAxis(),m=[];for(let[w,B]of d){let v=new at;for(let[I,C]of Object.entries(o.attributes))v.setAttribute(I,C);let E=B.indices.length,b=new c.array.constructor(E+B.far.length);b.set(B.indices),b.set(B.far,E),v.setIndex(new Ue(b,1)),v.setDrawRange(0,E),v.boundingBox=B.box,v.boundingSphere=B.box.getBoundingSphere(new Zt);let r=B.box.clone().applyMatrix4(e.matrixWorld).getSize(A);v.boundingSphere.radius=(r.length()*.5+.52)/l;let p=new Ie(v,e.material);p.name=e.name+"_field_"+w,p.position.copy(e.position),p.quaternion.copy(e.quaternion),p.scale.copy(e.scale),p.updateMatrix(),p.matrixAutoUpdate=!1,p.customDepthMaterial=e.customDepthMaterial,p.castShadow=e.castShadow,p.receiveShadow=e.receiveShadow,p.renderOrder=e.renderOrder,p.userData=e.userData,e.parent.add(p);let y=B.box.clone().applyMatrix4(e.matrixWorld);m.push({mesh:p,ordinal:Uint32Array.from(B.ordinal),offset:E,region:y,far:B.starts.length?Uint32Array.from(B.starts):null,small:!1})}o.boundingSphere||o.computeBoundingSphere();let h=o.boundingSphere.clone().applyMatrix4(e.matrixWorld);function x(w,B){let v=0,E=w.length;for(;v<E;){let b=v+E>>>1;w[b]<B?v=b+1:E=b}return v*3}function g(w){let B=n?o.drawRange.count:1/0,v=w.position.distanceTo(h.center)>h.radius+21;e.visible=v,v&&i&&o.setDrawRange(0,x(i,B));for(let E of m){let{mesh:b,ordinal:r,offset:p,region:y,far:I}=E;if(v){E.small=!!I,b.visible=!1;continue}E.small=I&&y.distanceToPoint(w.position)>(n?E.small?10:13:E.small?15:19);let C=x(E.small?I:r,B);b.geometry.setDrawRange(E.small?p:0,C),b.visible=C!==0}}return{meshes:m.map(w=>w.mesh),update:g}}var Es=2*Math.PI,{sin:tn,cos:Ta}=Math,Ur=e=>e-Math.floor(e),Da=e=>Math.min(1,Math.max(0,e));function d2(e){let t=atob(e),n=new Uint8Array(t.length);for(let c=0;c<t.length;c++)n[c]=t.charCodeAt(c);let o=new Float32Array(n.buffer),s=[];for(let c=0;c<o.length;c+=8)s.push({x:o[c],y:o[c+1],z:o[c+2],n:o[c+3],dx:o[c+4],h:o[c+5],dz:o[c+6],yellow:o[c+7]<0?void 0:o[c+7]>0});return s}async function GA(e,t){let n=e.geometry;if(!n.userData.plants)return!1;let o=new Map,s=d2(n.userData.plants),c=new j,a=e.matrixWorld.clone().invert(),f=s.length*86,d=new Float32Array(f*3),u=new Float32Array(f*3),A=new Uint16Array(f*2),i=new Uint16Array(f),l=new Uint8Array(f),m=new Uint8Array(f),h=new Uint8Array(f),x=new Uint32Array(s.length*3*80),g=0,w=0,B=0;function v(b,r,p){x[w++]=b,x[w++]=r,x[w++]=p}for(let b of s){let oe=function(ne,ve,Ae,Me,V,fe,be,Re){let Qe=g++;return c.set(ne,ve,Ae).applyMatrix4(a),d[Qe*3]=c.x,d[Qe*3+1]=c.y,d[Qe*3+2]=c.z,u[Qe*3]=r,u[Qe*3+1]=p,u[Qe*3+2]=y,A[2*Qe]=Math.round(65535*Da(fe)),A[2*Qe+1]=Math.round(65535*Da(be)),i[Qe]=Math.round(65535*Da(Me)),l[Qe]=V,h[Qe]=H,m[Qe]=Math.round(255*Da(Re/1.5)),Qe},Z=function(ne,ve,Ae,Me,V){let fe=oe(ne,ve,Ae,Me,0,0,V,.74);oe(ne,ve,Ae,Me,0,1,V,1.08),$>=0&&(v($,$+1,fe),v(fe,$+1,fe+1)),(V===0||V===.61||V===.95||V===1)&&te.push(fe),$=fe},pe=function(ne,ve,Ae,Me,V,fe,be,Re){let Qe=Ta(ne),tt=tn(ne),Ge=ve*Qe-Ae*tt,et=ve*tt+Ae*Qe,de=Ge*ue+Me*le;return oe(K+P*(T*de-M*et),O+P*(Me*ue-Ge*le),X+P*(M*de+T*et),1,V,fe,be,Re)};B&&!(B%32)&&await t(),B++;let{x:r,y:p,z:y}=b,I=Ur(tn(21.92*r+43.17*y)*31415.926),C=Ur(I*23.47),Q=Ur(I*137.16),R=Ur(I*317.13)*Es,T=Ta(R),M=tn(R),S=tn(1.13*r+.62*y)*tn(.84*y-.45*r),k=I<.1+.15*Math.max(0,S)?3:I>.96+.1*Math.min(0,S)?4:b.yellow??C>.5?2:1,_=k===4,L=k===2,F=k===3,D=b.n&&b.h/b.n>.13&&b.h/b.n<.65,N=(D?b.h/b.n:.32+.1*C)*(.96+.28*(Q-.42)+.068*S+(_?.19:L?-.04:F?-.08:0)),P=(.046+.018*C)*Da(N*3.8+.14)*(_?.66:F?.77:L?.87:1),H=Math.round(255*Da(N*2.45)),U=D?Math.min(.76,.57*N/Math.max(.001,Math.hypot(b.dx,b.dz)/b.n)):0,G=D?b.dx*U/b.n:.07*T,W=D?b.dz*U/b.n:.07*M,q=(_?.07:.022)+.012*C,K=r+G+T*q,O=p+N,X=y+W+M*q,ee=g,ae=[],te=[];o.set(ee,ae);let $=-1;for(let ne of[0,.32,.61,.82]){let ve=ne*ne,Ae=ne*(1.16-.16*ne),Me=_?.028*ve:q*ve,V=r+G*Ae+T*Me,fe=p+ne*N,be=y+W*Ae+M*Me;if(Z(V,fe,be,ve,ne),ne===0||ne>.7)continue;let Re=R+(ne<.5?2.56:-.42)+Q*.8,Qe=Ta(Re),tt=tn(Re),Ge=(ne<.5?.096:.072)*(.71+.49*C),et=(mt,ut,Nt,At)=>oe(V+(Qe*mt-tt*ut)*Ge,fe+Nt*Ge,be+(tt*mt+Qe*ut)*Ge,ve,6,.5+ut*1.98,mt,At),de=et(0,0,0,.67),He=et(.51,-.24,.37,.87),Ne=et(.52,0,.31,1.18),ot=et(.55,.22,.4,.74),Oe=et(1,0,.73+Q*.19,1.21);ae.push(de,He,Oe,de,Oe,ot),v(de,He,Ne),v(de,Ne,ot),v(He,Oe,Ne),v(Ne,Oe,ot)}_&&(Z(K-.073*T,O+.002,X-.073*M,.86,.91),Z(K-.046*T,O+.026,X-.046*M,.96,.95),Z(K-.022*T,O+.014,X-.022*M,.995,.98)),Z(K,O,X,1,1);for(let ne=1;ne<te.length;ne++){let ve=te[ne-1],Ae=te[ne];ae.push(ve,ve+1,Ae,Ae,ve+1,Ae+1)}let me=_?1.85+.28*C:.108+.5*Ur(I*52.1),ue=Ta(me),le=tn(me),he=pe(0,0,0,-.145,7,.5,0,.68),Te=g;for(let ne=0;ne<5;ne++)pe(ne*Es/5,.306,0,.066,7,ne/4,1,.89+.19*tn(ne*3+R));for(let ne=0;ne<5;ne++)v(he,Te+ne,Te+(ne+1)%5);let Fe=_||L||F?5:8,ke=_?1.25:L?.71:F?.28:.31+.12*Q,ie=pe(0,0,0,0,k,.5,0,.73),ge=[];for(let ne=0;ne<Fe;ne++){let ve=I*Es+Es*ne/Fe,Ae=.91+.167*Ur(I*27+9.13*ne),Me=(F?.335:_?.548:L?.5:.271)*Ae,V=ke*(.77+.47*Ur(ne*4.31+17*I)),fe=.99+.161*Ta(ve+R-.45)+.103*tn(ne*71.3+I),be=(He,Ne,ot,Oe)=>pe(ve,He*Ae,Ne*Me,ot,k,.5+.5*Ne,He,Oe*fe),Re=be(.43,-.89,.39*V,.85),Qe=be(.45,.91,.42*V,.98),tt=be(.748,-1,.8*V+.09,1.12),Ge=be(.787,.98,.82*V+.073,.96),et=be(.96,-.491,V+.032,1.18),de=be(1,.4,.906*V,1.02);if(ge.push(tt,de),L||_){let He=be(.591,0,.34*V,.81);v(ie,Re,He),v(ie,He,Qe),v(Re,tt,He),v(tt,et,He),v(He,et,de),v(He,de,Ge),v(He,Ge,Qe)}else v(ie,Re,Qe),v(Re,tt,et),v(Re,et,Qe),v(Qe,et,de),v(Qe,de,Ge)}for(let ne=0;ne<ge.length;ne++)ae.push(ie,ge[ne],ge[(ne+1)%ge.length]);let re=pe(0,0,0,0,5,.5,.5,.48),se=pe(0,0,0,_?.53:L?.302:.244,5,.5,.5,1.19),Ce=g,Se=_?5:L?6:8,Be=_?.107:L?.163:.193+.022*C,De=_?.344:L?.192:.122;for(let ne=0;ne<Se;ne++){let ve=Es*ne/Se;pe(ve,Be,0,De+.025*(ne%2),5,.5+.5*Ta(ve),.5+.5*tn(ve),.89+.137*tn(ve))}for(let ne=0;ne<Se;ne++){let ve=Ce+ne,Ae=Ce+(ne+1)%Se;v(se,ve,Ae),v(re,Ae,ve)}}if(g>f||w>x.length)throw Error("Flower field exceeded its bounds");let E=(b,r,p,y=!1)=>n.setAttribute(b,new Ue(r.subarray(0,g*p),p,y));return E("position",d,3),E("_flower_root",u,3),E("uv",A,2,!0),E("_flower_flex",i,1,!0),E("flowerForm",l,1),E("flowerWind",h,1,!0),E("flowerTone",m,1,!0),n.deleteAttribute("normal"),n.setIndex(new Ue(g<=65535?Uint16Array.from(x.subarray(0,w)):x.subarray(0,w),1)),n.computeBoundingBox(),n.computeBoundingSphere(),o}var UA=`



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
`;var{cos:Ti,sin:za,abs:WA,PI:h2}=Math,Wn=-1.921;function OA(e,t,n){function f(A,i,l,m,h,x,g=.004){let w=xe(...A),B=xe(...i).sub(w),v=B.length();B.normalize();let E=(WA(B.y)>.92?xe(0,0,1):xe(0,1,0)).cross(B).normalize(),b=B.clone().cross(E),r=l/2,p=m/2,y=g,I=[[-r,-p+y],[-r+y,-p],[r-y,-p],[r,-p+y],[r,p-y],[r-y,p],[-r+y,p],[-r,p-y]],C=za(8*x)*.246,Q=Ti(7*x)*.726,R=(M,S)=>{let[k,_]=I[S%8],L=w.clone().addScaledVector(B,v*M).addScaledVector(E,k).addScaledVector(b,_),F=L.z<.798?.63:1,D=.53+.29*(1+_/p)+.18*WA(k)/r+.06*Ti(x);return t(L,h,F*D,v*(M-.5)+C,Q+.73*_+.64*k,-42,x)},T=e.mark().vertex;for(let M=0;M<8;M++)R(0,M),R(1,M);for(let M=0;M<8;M++){let S=T+M*2,k=T+(M+1)%8*2;e.face(S,k,S+1,k+1,!1),M>0&&M<7&&(e.face(T,k,S,void 0,!1),e.face(T+1,S+1,k+1,void 0,!1))}for(let M=0;M<16;M+=4){let S=T+M,k=T+(M+4)%16;e.farFace(S,k,S+1,k+1)}e.farFace(T,T+12,T+4,T+8),e.farFace(T+1,T+5,T+13,T+9)}function d(A,i,l,m){e.grid(3,8,(h,x)=>{let g=It*h,w=m*(1-.93*x*x*x),B=xe(A+w*Ti(g),i+w*za(g),l+m*(1.71*x-1.56*x*x)-.001);t(B,x===1?5650464:x>0?13215074:5390387,.95+.31*za(g))},!1)}let u=Wn;for(let A of[-1,1]){let i=u+A*.322;f([i,.239,.746],[i,.436,.746],.049,.093,6571570,2),f([i,.386,.738],[i,.386,1.062],.062,.034,7557691,5),f([i,.267,.77],[i,.379,.997],.041,.036,7557691,6),d(i,.252,.793,.007)}f([u-.482,.413,.888],[u+.482,.413,.888],.328,.028,7557691,4),f([u-.478,.504,.769],[u+.478,.504,.769],.031,.153,6571570,1);for(let A of[-1,1]){let i=u+A*.474;f([i,.497,.747],[i,.497,1.023],.036,.177,8476727,A+4),f([i,.59,.74],[i,.59,1.028],.058,.03,9727815,A+7)}f([u-.492,.459,1.038],[u+.492,.459,1.038],.038,.084,8476727,3),f([u-.492,.544,1.038],[u+.492,.544,1.038],.038,.084,8476727,6),f([u-.5,.421,1.042],[u+.5,.421,1.042],.049,.021,6767919,8),f([u-.512,.59,1.043],[u+.512,.59,1.043],.058,.03,9727815,7);for(let A of[-1,1])for(let i of[.461,.536])d(u+A*.466,i,1.057,.006);e.grid(5,21,(A,i)=>{let l=.562+.008*za(h2*i)+.004*za(27*A+4*i)+.003*Ti(28*i+A),m=xe(u+(A-.5)*.932,l,1.026-.247*i);t(m,n(4732704,6309936,i),.64+.18*za(13*A+6*i),2*A-1,i,-85,0)},[3,2])}var{cos:st,sin:We,abs:Di,PI:po}=Math,m2=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],E0=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],p2=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function _a(e,t,n,o){return s=>{let c=1-s;return e.clone().multiplyScalar(c*c*c).addScaledVector(t,3*c*c*s).addScaledVector(n,3*c*s*s).addScaledVector(o,s*s*s)}}function qA(e,t=[]){let n=[],o=new ft,s=new ft,c=[{vertex:0,near:0,far:0}],a=(v,E,b)=>o.set(v).lerp(s.set(E),b),f=xe(0,0,0),d=0,u=0;function A(v,E,b=1,r=0,p=0,y=0,I=0){let C=e.point(f.set(v.x+d,v.y-u,v.z),E,b);return n.push(Math.round(127*r),Math.round(127*p),y,Math.round(125*We(I*19.3))),C}function i(v,E,b,r,p){let y,I,C;e.grid(r,4,(Q,R,T)=>{if(!T){y=v(R);let _=v(R+.001).sub(v(R-.001)).normalize();I=_.clone().cross(xe(1,0,.47)).normalize(),C=_.cross(I)}let M=It*Q,S=E+(b-E)*R,k=y.clone().addScaledVector(I,S*st(M)).addScaledVector(C,S*We(M));A(k,a(4608817,9349972,R),.86+.26*st(M+.5),2*Q-1,R,0,p)},[1,r>7?4:3])}function l(v,E,b,r,p,y,I=!1){let C=st(E),Q=We(E),R=.59*We(y*7),T=We(y*3.4)>.26,M=I?T?5276754:9675598:T?7379288:10990417,S=I?4:b>.105?7:5,k=I?2:4;e.grid(S,k,(_,L)=>{let F=2*_-1,D=Di(F),z=We(po*(.005+.99*L)),N=.96+.046*We(L*27+y)+.043*We(L*35+F),P=I?1+.13*We(11*L+y)+.086*st(7*L):1,H=r*P*z**(I?.62:.86)*(.54+.97*L)*F*N,U=L*b,G=.218*b*We(y*4)*L*L,W=R+.53*We(y*6+.7)*L+.128*We(7*L+y),q=H*st(W)+G,K=p*L+b*(.26*We(L*po*.97)-.095*L*L)+H*We(W)+r*z*(.163*D+.132*We(L*8+y)*F),O=v.clone().add(xe(C*U-Q*q,K,Q*U+C*q));O.z=Math.max(.818,O.z);let X=T?1129520:1327920,oe=(.192+.73*L)*(.93+.15*We(y)),ee=.61+.28*L+.23*st(E),ae=(I?.98:1.06)*ee*(1-.22*F+.14*D+.09*We(L*7+y))*(.58+.51*Math.min(1,Math.max(0,(O.y-.54)*6.9)));A(O,a(X,M,oe),ae,F,L,42,y)},[k,Math.ceil(S/2)])}function m(v,E,b){let[r,p,y,I,C,Q,R,T,M,S]=v,k=S>1,_=xe(Wn+r,p,y),L=xe(I,C,Q).normalize(),F=xe(0,1,0).cross(L).normalize(),D=L.clone().cross(F),z=O=>F.clone().multiplyScalar(st(O)).addScaledVector(D,We(O)),N=(O,X,oe)=>_.clone().addScaledVector(L,R*X).addScaledVector(z(O),R*oe),P=b*3.81,H=E.clone().lerp(_,.43).add(xe(.03*We(b),.024,-.019*st(b*4))),U=_a(E,H,N(0,-1.06,0),_);i(U,.0039,.0027,8,b);let G=Math.atan2(y-E.z,Wn+r-E.x);for(let O=0;O<(k?1:3);O++){let X=.229+O*.176+.026*We(b),oe=.096+.021*st(b*7+O)-.017*O,ee=G+(O%2?1:-1)*(1.14+.45*st(b+O));l(U(X),ee,oe,oe*(.298-.022*O),.034-.005*O+.022*st(b*6+O),b+2.16*O)}for(let O=0;O<5;O++){let X=P+O*It/5,oe=z(X-po/2);e.grid(4,2,(ee,ae)=>{let te=2*ee-1,$=-.195+.255*ae+(k?.56*ae*ae:-.082*ae*ae),Z=.036+(k?.388:.516)*We(ae*1.78),me=N(X,$,Z).addScaledVector(oe,R*.15*te*(.04+We(ae*po)));A(me,a(3167288,9083457,ae),ee===.5?1.14:.81,te,ae,0,X)},!1)}let[W,q,K]=m2[T];for(let O=0;O<M;O++){let X=P+2.49*O,oe=P+O*It/M+.078*st(X*6),ee=z(oe-po/2),ae=z(oe),te=.973+.064*st(X*3),$=(k?.317:We(po/M)*.99)*(.94+.14*We(X*7)),Z=S+.11*We(X*4)+.103*(O%2),me=.129*st(X*5);e.grid(k?4:8,k?4:8,(ue,le)=>{let pe=2*ue-1,he=Di(pe),Te=pe*pe,Fe=$*(.049+We(po*(.009+.958*le))**.59)*(.61+.798*le),ke=le*le*le,ie=.045*(1-he)**3,ge=.021*st(pe*6+X)+.011*We(pe*14+X*4)-ie,re=.038+te*le+ke*(ge-.044*Te),se=.012+le*(.14+Z*le)+ke*(me+.063*We(pe*6+X)-.19)+Te*Fe*(.33+.14*st(X))+.119*Fe*pe*(We(X*8)+.61)+.011*le*We(9*pe+X*3);k&&(re=.032+.38*We(2.55*le),se=.012+le*1.04-.079*ke*Te);let Ce=_.clone().addScaledVector(ae,R*re).addScaledVector(ee,R*Fe*pe).addScaledVector(L,R*se),Se=le<.5?a(W,q,Math.min(1,2.3*le)):a(q,K,2*le-1),Be=(.86+.052*le+.081*st(oe))*(.96+.129*pe+.087*st(2*po*pe+X)*le-.172*he**4);A(Ce,Se,Be,pe,le,85,X)},k?[2,2]:[4,3])}if(k){e.grid(3,8,(O,X)=>{let oe=N(O*It,.788+.279*X,.245*st(po*.5*X));A(oe,a(W,q,X),.69+.26*X)},[2,3]);return}e.grid(4,12,(O,X)=>{let oe=O*It,ee=N(oe,.026+.172*We(po*.5*X),.186*st(po*.5*X));A(ee,a(9782044,T===0?16761134:16230950,X),.76+.42*X+.12*We(oe),2*O-1,X,127,P)},[3,2]);for(let O=0;O<15;O++){let X=P+O*It/15+.066*We(O*7),oe=.029+.008*st(X*8),ee=N(X,.145+.044*We(X*7),.234+.035*st(X*7+P)),ae=N(X,.032,.14),te=z(X-po/2),$=ee.clone().addScaledVector(L,R*.034),Z=ee.clone().addScaledVector(L,-R*.034),me=A(ae.clone().addScaledVector(te,-R*.013),11883814),ue=A(ae.clone().addScaledVector(te,R*.013),11883814),le=A(ee.clone().addScaledVector(te,-R*.013),16766055),pe=A(ee.clone().addScaledVector(te,R*.013),16766055);e.face(me,ue,le,pe,!1);let he=A($,16772225,1.34),Te=A(Z,12938258),Fe=O%3===1?16759848:16765510;for(let ke=0;ke<4;ke++)A(ee.clone().addScaledVector(z(X+ke*po/2),oe*R),Fe,.98+.14*We(X+ke));for(let ke=0;ke<4;ke++){let ie=Te+1+ke,ge=Te+1+(ke+1)%4;e.face(ie,ge,he,void 0,!1),e.face(ge,ie,Te,void 0,!1)}}}function h(v,E,b){let[r,p,y]=E,I=Math.atan2(y,r),C=xe(v.x+r,p,v.z+y),Q=_a(v,v.clone().add(xe(.065*r,.104,.017)),C.clone().add(xe(-.36*r,.027,-.26*y)),C);i(Q,.004,.0021,5,b);for(let R=0;R<6;R++){let T=R*2.4+b,M=R>>1,S=.387+.227*M+.037*(R%2),k=.113+.023*st(T)-.009*M,_=.052-.011*M+.038*We(4*T),L=I+(R%2?1:-1)*(.765+.481*st(T)+.26*M)+.298*We(b);l(Q(S),L,k,k*(.287+.059*st(3*T)),_,T)}l(C,I+.132*We(b),.097+.028*We(b*8),.03,.016+.027*st(b),b)}function x(v){for(let{x:b,z:r,seed:p,shoots:y,heads:I,buds:C}of v){c.push(e.mark());let Q=xe(Wn+b,.541,r),R=_a(Q,xe(Q.x,.584,r+.011),xe(Q.x-.025*We(p),.617,r),xe(Q.x+.025*st(p),.655,r+.026));i(R,.0061,.0042,5,p);for(let T=0;T<y.length;T++){let M=p+T*.896,S=Q.clone().add(xe(.043*st(M*3),0,.048*We(M)));h(S,y[T],M)}for(let T=0;T<C.length;T++)m([...C[T],5,1.18],R(.46+T*.16),p+2.35+T);for(let T=0;T<I.length;T++)m(I[T],R(.52+.148*T),p+.91*T)}for(let b=0;b<8;b++){let r=b*2.48+(v===E0?.9:1.8),p=xe(Wn-.397+.112*b,.548,.969+.019*We(r)),y=p.clone().add(xe(.026*st(r),.097+.025*We(r*23),.051)),I=_a(p,p.clone().add(xe(0,.059,.01)),y.clone().add(xe(.021,0,-.03)),y);i(I,.0029,.0023,4,r);for(let C=0;C<5;C++){let Q=r+C*2.379;l(I(.641+.089*C),1.57+2.49*st(Q),.096+.022*We(Q),.032,.017+.013*st(Q*3),Q,!0)}}c.push(e.mark());let E=v===E0?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[b,r,p,y]of E){let I=xe(Wn+b,.548,.951),C=xe(I.x+.332*p,.623,1.094),Q=_a(I,I.clone().add(xe(.014,.151,.061)),C.clone().add(xe(-.005,.046,0)),C),R=xe(I.x+p,r,1.104+.021*st(y)),T=_a(C,C.clone().add(xe(.017,.48*(r-.623),.021)),R.clone().add(xe(.035*We(y),.031,.013)),R);i(Q,.003,.0026,6,y),i(T,.0026,.0013,6,y);for(let S=0;S<3;S++){let k=y+2.4*S;l(Q(.31+.189*S),1.57+We(k),.094+.019*We(k),.033,.006+.026*st(k),k)}let M=Math.ceil((.66-r)*29);for(let S=0;S<=M;S++){let k=S/M,_=T(k),L=y+3.71*S,F=(.054+.014*st(L))*(1-.32*k),D=S===M?.21*We(L):(S%2?1:-1)*(.794+.35*We(L)),z=-.143+.63*st(L*3);e.grid(5,4,(N,P)=>{let H=2*N-1,U=H*.413*F*We(po*(.005+.99*P))**.66*(1.36-.767*P),G=F*P-.29*Di(U),W=xe(_.x+We(D)*G+st(D)*U,_.y-st(D)*G+We(D)*U,_.z+.28*F*We(po*P)+.24*Di(U)+z*U+.25*G),K=S>=M-2?10795347:st(L)>.49?7442767:6133577;A(W,a(1654311,K,.36+.63*P),.834-.197*H+.127*We(L*7),H,P,42,L)},[4,3])}}OA(e,A,a)}x(E0),d=5.838-Wn,u=.043,x(p2);let g=e.finish("Kitchen wildflowers"),w=g.geometry,B=new Int8Array(4*w.attributes.position.count);B.set(n,c[1].vertex*4);for(let v=0;v<t.length;v+=5)B.set([Math.round(127*t[v+1]),Math.round(127*Math.min(1,t[v+2])),t[v+3],Math.round(125*We(t[v+4]*19.3))],t[v]*4);return w.setAttribute("floret",new eA(B,4,!0)),g2(g,c,e.mark()),g}function g2(e,t,n){let o=e.geometry,s=o.attributes.position,c=xe(0,0,0),a=new nt,f=new To;for(let E=0;E<t.length;E++){let b=t[E],r=(t[E+1]??n).vertex;b.box=new pt;for(let p=b.vertex;p<r;p++)b.box.expandByPoint(c.fromBufferAttribute(s,p));b.box.expandByScalar(.195)}let d=null;e.onBeforeShadow=()=>{let E=e.userData.lod;E.near===o.index&&!o.drawRange.start&&o.drawRange.count===1/0&&(d=o.index,o.setIndex(E.far))},e.onAfterShadow=()=>{d&&o.setIndex(d),d=null};let{near:u,far:A}=e.userData.lod,i=t[1].near-t[1].far,l=new Ue(new u.array.constructor(A.count+i),1);l.array.set(u.array.subarray(0,t[1].near)),l.array.set(A.array.subarray(t[1].far),t[1].near);for(let E of[...t,n])E.mixed=E.far?E.far+i:0;let m=xe(Wn,.705,.924),h=xe(5.838,.662,.924),x=xe(0,0,0),g=!1,w=!1,B=xe(4.666,1.216,-8.097),v=(E,b)=>c.copy(E).applyMatrix4(e.matrixWorld).distanceToSquared(x)>b*b;e.onBeforeRender=(E,b,r)=>{if(o.drawRange.start||o.drawRange.count!==1/0||r.isArrayCamera||o.index!==u&&o.index!==A)return;let p=o.index===u?"near":"far";x.setFromMatrixPosition(r.matrixWorld),p==="near"&&v(m,6)&&v(h,6)&&(p=v(B,6)?"far":"mixed",o.setIndex(p==="far"?A:l),w=!0),a.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse).multiply(e.matrixWorld),f.setFromProjectionMatrix(a);let y=0,I=t.length;for(;y<I&&!f.intersectsBox(t[y].box);)y++;for(;I>y+1&&!f.intersectsBox(t[I-1].box);)I--;if(!y&&I===t.length)return;let C=(t[y]??n)[p];o.setDrawRange(C,(t[I]??n)[p]-C),g=!0},e.onAfterRender=()=>{w&&o.setIndex(u),w=!1,g&&o.setDrawRange(0,1/0),g=!1}}function VA(e){e.uniforms.uGardenBrush=Ao(),e.uniforms.uTimber=Bo(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=yn+Ko+`varying vec4 vFloret;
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
    }`)}var{sin:Pe,cos:Rt,pow:KA,PI:Wr}=Math,bs={x:1.466,y:2.511,z:-8.026,pitch:.36};function jA([e,,t],n,o=null){let s=Pr({lod:!0}),c=[];[[-.19,2.44,1.52,.41,.23,-.56],[.78,2.17,1.22,.34,-.12,.44],[1.53,2.66,1.66,.43,.24,-.56],[2.44,2.04,1.27,.4,-.14,.55],[3.26,1.94,1.49,.34,.19,-.61],[4.13,2.55,1.63,.44,-.22,.48],[4.84,1.85,1.12,.29,.11,-.68],[5.43,2.21,1.3,.37,-.15,.5]].forEach(([d,u,A,i,l,m],h)=>{function x(v){let E=.135+u*v,b=l*(Pe(5*v)*v+.24*Pe(10*v));return xe(e+.156*(1-v)**5+E*Rt(d)-b*Pe(d),0,t+E*Pe(d)+b*Rt(d))}function g(v,E,b,r,p){s.grid(p?12:25,p?10:22,(y,I)=>{let C=2*y-1,Q=v(I),R=Pe(15*I+h*13)*Pe(Wr*I),T=Pe(12*y+.6*Pe(5*I+h)+h)*(1-C*C),M=C*b*(1.12-I*.8)*(1+.07*R);Q.x-=M*Pe(E),Q.z+=M*Rt(E);let S=KA(1-I,p?1.7:5.2),k=KA(Math.max(0,1-C*C),.92),_=r*(.8*S+.17*(1-I))+.04*R,L=k*(_+.098)*(1+.055*T)-.086-.19*I**3;Q.y=n(Q.x,Q.z)+L;let F=L<.084+.035*T+.041*R&&I>.29,D=.94+.084*T+.055*Pe(49*y+h+3*I)+.083*R,z=o?F?14014367:16775662:F?9602121:8807239;s.point(Q,z,D*(.72+.32*k+.043*C)),c.push(.02+.067*h+y*b*.59+.009*Pe(7*I+h),.05+.89*I-.017*T)})}g(x,d,i,A,!1);let w=x(.3+.047*Pe(17*h)),B=d+m;h%2===0&&g(v=>w.clone().add(xe(Rt(B)*1.29*v+l*Pe(7*v)*v,0,Pe(B)*1.29*v+.08*Pe(5*v))),B,.178,.287,!0)});let f=s.finish("Exposed tree roots");return o&&(f.geometry.setAttribute("uv",new ze(c,2)),f.material.map=o),f}var v2=[.12,.42,.68,.88,.99,1,.86,.4],x2=[.1,.42,.74,.93,.97,.78,.46,.02];function JA(e,t,n,o,s,c,a,f,d,u=!1){let A=u?v2:x2,i=A.length-1;e.grid(i,4,(l,m,h,x)=>{let g=2*l-1,w=Math.abs(g),B=u?0:.05*Pe(m*23+d)+.04*Pe(m*37+g*2),v=A[x]*(1+B*w),E=m*m*m,b=u?m+E*(.05*w-.075*(1-w)**2+.02*Pe(g*7+d)):m-.03*w*m,r=u?(.52*g*g*v+m*m)*.64+E*(.1*Pe(g*4+d)-.16*w*w)+.06*Pe(d*3)*g:(.3*w*v+m*m)*.64+.1*w*Pe(m*15+d+g*2)*v,p=n.clone().addScaledVector(o,b).addScaledVector(s,g*v).addScaledVector(c,r);t(e.point(p,b0(a,f,m),(u?.98+.05*g:1.04-.09*g-.05*w)*(.78+.3*m)),g,m,u?85:42,d)},[4,u?5:4])}var y2=new ft,w2=new ft,b0=(e,t,n)=>y2.set(e).lerp(w2.set(t),Math.min(1,n*1.55)),YA=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function E2(e,t,n,o,s,c,a,f,d,u){e.grid(YA.length-1,2,(A,i,l,m)=>{let[h,x]=YA[m],g=2*A-1,w=l===1?Math.max(0,h):h,B=.2*Pe(Wr*Math.max(0,h))-.17*h*h,v=n.clone().addScaledVector(s,a*w).addScaledVector(o,a*x*g).addScaledVector(c,a*(B-.24*x*Math.abs(g)));t(e.point(v,b0(f,d,.18+.62*x*Math.abs(g)+.3*Math.max(0,h)),(l===1?1.26:.88+.14*g)*(.86+.12*Rt(u*5))),g,Math.max(0,h),42,u)},[2,3])}function b2(e,t,n,o,s,c,a,f=5){let d=o.clone().normalize(),u=xe(0,1,0).cross(d).normalize(),A=d.clone().cross(u);for(let l=0;l<f;l++){let m=It*l/f+a,h=s*(f===5?.54:.31),x=u.clone().multiplyScalar(Rt(m)).addScaledVector(A,Pe(m)).multiplyScalar(s*(1+.13*Pe(l*13+a))),g=A.clone().multiplyScalar(Rt(m)*h).addScaledVector(u,-Pe(m)*h);JA(e,t,n,x,g,d.clone().multiplyScalar(s*(.39+.26*Rt(5*l+a))),...c,a+l*2.4,!0)}let i=(l,m,h)=>n.clone().addScaledVector(d,s*m).addScaledVector(u,s*h*Rt(l)).addScaledVector(A,s*h*Pe(l));e.grid(3,8,(l,m)=>{let h=l*It;t(e.point(i(h,.02+.17*Pe(Wr*.5*m),.19*Rt(Wr*.5*m)),b0(10115614,15905340,m),.78+.36*m+.1*Pe(h)),2*l-1,m,127,a)},[2,3]);for(let l=0;l<11;l++){let m=l*It/11+a,h=.17+.05*Pe(l*7),x=.27+.04*Rt(l*5+a),g=e.point(i(m,h-.03,x-.045),14257954,.9),w=e.point(i(m-.13,h+.02,x),16764764,1),B=e.point(i(m+.13,h+.02,x),15773754,1),v=e.point(i(m,h+.05,x+.045),16770442,1.1);e.face(g,w,B,v,!1)}}function XA(){let e=Pr({lod:!0}),t=[],n=(c,a,f,d,u)=>t.push(c,a,f,d,u),o=[14268539,16773589],s=[12546915,15314325];for(let[c,a,f,d,u]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let A=xe(c,1.137,-8.051+.034*Pe(d));for(let i=0;i<18;i++){let l=d+i*2.4,m=.095+.07*(.5+.5*Pe(i*4+d)),h=xe(m*Pe(l)+f*.5,a*(.48+.48*Rt(i*3.7))+.055,m*Rt(l)-.042),x=A.clone().addScaledVector(h,.31);e.tube(A,x,.0038,.0024,6844732,4,!1);let g=.029+.012*(.5+.5*Pe(i*2.3+d));JA(e,n,x,h,xe(g*Rt(l),.012*Pe(i),-g*Pe(l)),xe(.002,-.105,-.029),i%3?4807993:4875079,i%3?9281112:9218677,l)}for(let i of u){let l=A.clone().add(xe(f*.36+.055*Rt(i),.141,-.06+.033*Pe(i))),m=l.clone().add(xe(.073*Pe(i)+f,a+.053*Rt(4*i),-.084+.063*Rt(i)));e.tube(A,l,.004,.003,7963731,5,!1),e.tube(l,m,.003,.002,9543773,5,!1),gA(e,l,i,.017,.054,.083,5598023,10200425,.019);let h=d===3||d===5||d===7||d===15;b2(e,n,m,xe(.72*Pe(i),.61+.44*Pe(3*i),-.87),.037+.011*Rt(7*i),h?s:o,i,h?5:8)}}for(let[c,a,f,d]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let u=i=>xe(c+f*i+.024*Pe(i*6+c*4),1.205+.035*Pe(Wr*Math.min(1,i*5))-a*i,-8.185-.095*Math.min(1,i*5)-.012*Pe(i*7+c*9)),A=u(0);for(let i=1;i<=d;i++){let l=i/d,m=u(l),h=i*2.4+c*31,x=i%2?1:-1;e.tube(A,m,.0034-.0016*l,.0032-.0018*l,7039551,4,!1);let g=(.066-.026*l)*(1+.16*Pe(h)),w=x*(.62+.34*Pe(h*1.7))*(1-.45*(i===d)),B=xe(Rt(w),-Pe(w),.16*Pe(h*2.3)).normalize(),v=xe(.25*x*Rt(h),.34+.16*Pe(h*3),-1).normalize(),E=v.clone().cross(B).normalize();E.y>0&&E.negate();let b=m.clone().addScaledVector(B,x*(.026-.012*l)).add(xe(0,.006,-.012-.006*Pe(h)));E2(e,n,b,B,E,v,g,l>.8?6586943:i%2?2902581:4088640,l>.8?11846760:i%2?6061385:9415004,h),A=m}}return qA(e,t)}function $A(){let e=Pr({lod:!0}),t=5260085,n=8743241;function o(A,i,l,m,h,x,g,w=0){let B=[];for(let E of[-1,1])for(let b of[-1,1])for(let r of[-1,1]){let p=b*h*.5,y=r*x*.5;B.push(xe(A+E*m*.5,i+p*Rt(w)-y*Pe(w),l+y*Rt(w)+p*Pe(w)))}function v(E,b,r,p,y){let I=e.point(B[E],g,y),C=e.point(B[b],g,y);e.face(I,C,e.point(B[r],g,y),e.point(B[p],g,y))}v(0,2,4,6,1),v(1,5,3,7,.68),v(0,1,2,3,.61),v(4,6,5,7,.84),v(2,3,6,7,1.23),v(0,4,1,5,.45)}let s=[8685940,8292471,8555900,7898229,8884603];for(let A of[4.6655,-1.6345])for(let i of[-1,1]){let l=A+i*.857,m=2.815+.011*Pe(6*l);for(let h=0;h<5;h++){let x=h*13+l,g=l+(h-2)*.099,w=m+.009*Rt(x*4),B=1.277+.012*Pe(x*7);o(g,w+B*.5,-7.854,.097,B,.061,s[(h+(i===1?2:0))%5]);for(let v=0;v<7;v++){let E=g+.043*Pe(7*v+x),b=w+(v%2?1.276:0),r=(v%2?-1:1)*(.062+.057*Pe(3*v+x)),p=-7.8856,y=e.point(xe(E-.008,b,p),11442037),I=e.point(xe(E+.006,b,p),11836280);e.face(y,I,e.point(xe(E+.003,b+r,p),9011560))}}for(let h of[.19,1.071]){let x=m+h;o(l,x,-7.901,.5,.079,.039,7633766),o(l,x+.038,-7.926,.5,.009,.009,10921346),o(l-i*.117,x,-7.926,.31,.028,.011,t),e.tube(xe(l-i*.267,x-.038,-7.92),xe(l-i*.267,x+.038,-7.92),.014,.014,t,7);for(let g of[0,.19])e.blob(l-i*g,x,-7.935,.01,.01,.005,10059869,0,4)}}let c=bs.x;for(let A of[-1,1]){let i=c+.643*A;o(i,2.33,-7.837,.063,.394,.081,6902584),o(i,2.449,-8.046,.058,.062,.47,8020550,-bs.pitch),o(i,2.321,-8.036,.064,.063,.428,n,.56)}for(let A=0;A<10;A++){let i=c+(A-4.5)*.165,l=.011*Rt(A*1.35)-.016*Pe(A*Wr/9);o(i,bs.y+l*.4,bs.z,.163,.044,.598+.016*Pe(A*3),[8744275,9599835,9008734][A%3],-bs.pitch)}o(c,2.373,-8.289,1.683,.079,.054,7757896),o(c,2.417,-8.302,1.695,.019,.058,10127725);let a=2.377,f=-8.098,d={x:a,z:f,plate:e.mark().vertex};o(a,2.027,-7.824,.105,.239,.064,t),d.arm=e.mark().vertex,o(a,2.082,-7.962,.032,.034,.341,t),e.tube(xe(a,2.08,f),xe(a,1.961,f),.012,.012,t),d.hood=e.mark().vertex,e.tube(xe(a,1.89,f),xe(a,1.993,f),.167,.029,6969410,8),d.glass=e.mark().vertex,e.tube(xe(a,1.626,f),xe(a,1.895,f),.096,.126,14797206,8),d.cage=e.mark().vertex;for(let A=0;A<8;A++){let i=A*Wr/4;e.tube(xe(a+.096*Rt(i),1.627,f+.096*Pe(i)),xe(a+.126*Rt(i),1.89,f+.126*Pe(i)),.009,.009,t,5)}d.foot=e.mark().vertex,e.tube(xe(a,1.581,f),xe(a,1.645,f),.048,.119,t,8),d.end=e.mark().vertex;let u=e.finish("Weathered shutters, rain board and lantern");return u.material.userData.lantern=d,u}var zi=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],ZA=[3.215,3.375],B2=.112;var En=e=>e.toFixed(4),e1=({foot:e,lean:t})=>`vec2(${En(e[0])}, ${En(e[2])}) + vec2(${En(t[0])}, ${En(t[1])}) * (p.y - ${En(e[1])})`,t1=`
uniform sampler2D uTimber;
vec3 linePosts(vec3 c, vec3 calm, vec3 p, float near) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${e1(zi[1])} : ${e1(zi[0])}); float r = length(d), up = p.y - (second > .5 ? ${En(zi[1].ground)} : ${En(zi[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${En(B2)} || p.y > 3.62) return c;

  vec2 t = vec2(-d.y, d.x) / max(dot(d, d), .0004) / 6.2831853, gx = vec2(dx.y, dot(t, dx.xz)), gy = vec2(dy.y, dot(t, dy.xz)), q = vec2(p.y + second * 3.7, turn);
  float round_ = turn + .5, inLash = step(${En(ZA[0])}, p.y) * step(p.y, ${En(ZA[1])}) * smoothstep(.081, .085, r);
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
`;var _i=1e-4,On=48;function o1(e,t,n=[]){let o=new Int16Array(e*4);for(let a=0;a<e;a++)o[a*4+3]=1;let s=new Int8Array(e).fill(-1),c=new Uint32Array(e);return t.forEach(({ids:a},f)=>a.forEach((d,u)=>{s[d]=f,c[d]=u})),t.forEach(({ids:a,at:f},d)=>{let u=a.map(f),A=0,i=0;for(let[r,p]of u)A=Math.max(A,r),i=Math.max(i,p);let l=new Float32Array(On).fill(-1),m=new Float32Array(On).fill(9),h=new Float32Array(On).fill(-9),x=(r,p)=>Math.min(On-1,Math.max(0,Math.floor(r/p*On))),g=(r,p)=>{let y=x(r,A),I=x(p,i);l[y]=Math.max(l[y],p),m[I]=Math.min(m[I],r),h[I]=Math.max(h[I],r)};for(let[r,p]of u)g(r,p);for(let r=0;r<n.length;r++){let p=n[r],y=n[r%3===2?r-2:r+1];if(p>y||s[p]!==d||s[y]!==d)continue;let[I,C]=u[c[p]],[Q,R]=u[c[y]],T=Math.ceil(2*On*Math.max(Math.abs(Q-I)/A,Math.abs(R-C)/i));for(let M=1;M<T;M++)g(I+(Q-I)*M/T,C+(R-C)*M/T)}let w=r=>r.map((p,y)=>{let I=[r[y-1],p,r[y+1]].filter(C=>C!==void 0&&Math.abs(C-p)<.03);return I.reduce((C,Q)=>C+Q,0)/I.length}),B=w(l),v=w(m),E=w(h),b=(r,p,y)=>{let I=Math.min(On-1,Math.max(0,p/y*On-.5)),C=Math.floor(I),Q=Math.min(On-1,C+1);return Math.abs(r[C]-r[Q])>.05?r[x(p,y)]:r[C]+(r[Q]-r[C])*(I-C)};u.forEach(([r,p],y)=>{let I=Math.max(0,Math.min(b(B,r,A)-p,r-b(v,p,i),b(E,p,i)-r)),C=a[y]*4;o[C]=r/_i,o[C+1]=p/_i,o[C+2]=I/_i,o[C+3]=d+2})}),o}var I2=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${t1}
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
`;function n1(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,s)=>{t?.call(e,o,s),o.uniforms.uTimber=Bo(),o.vertexShader=`attribute vec4 aCloth; attribute vec4 aDye; varying highp vec4 vCloth; varying vec4 vDye;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${_i}, aCloth.w); vDye = vec4(aDye.rgb * aDye.rgb, aDye.a);`),o.fragmentShader=`varying highp vec4 vCloth; varying vec4 vDye;
`+I2+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(mix(vDye.rgb, diffuseColor.rgb, vDye.a), mix(vDye.rgb, diffuse * texture2D(map, vMapUv, 2.).rgb, vDye.a), vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:Or,cos:La,PI:s1,min:qr,max:Vr,abs:Fa,hypot:B0,asin:C2,floor:S2}=Math,I0=s1*2,Ha=(e,t,n)=>{let o=qr(1,Vr(0,(n-e)/(t-e)));return o*o*(3-2*o)},eo={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},M2=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],Li=e=>{let t=qr(21.9999,Vr(0,(e+2.75)/.25)),n=S2(t),o=t-n,s=u=>M2[qr(22,Vr(0,u))],[c,a,f,d]=[s(n-1),s(n),s(n+1),s(n+2)];return a+.5*o*(f-c+o*(2*c-5*a+4*f-d+o*(3*(a-f)+d-c)))},gr=[[.6,.57,.49],[.68,.62,.52]],C0=[[-2.43,.05,.03,[.609,.4,.052],[.6,.375,.048]],[-2.076,-.07,-.02,[.599,.405,.07],[.56,.35,.04]],[-1.765,.04,.05,...gr],[-1.256,-.09,.02,...gr],[-.844,.06,-.04,...gr],[-.378,-.03,.03,...gr],[-.187,.08,.02,...gr],[.529,-.05,-.04,...gr],[.859,.03,.04,[.349,.101,.094],[.539,.169,.141]],[1.162,-.08,-.02,[.389,.111,.109],[.557,.182,.148]],[1.467,.07,.03,...gr],[2.023,.02,-.05,...gr],[2.212,-.06,.03,[.68,.6,.47],[.8,.71,.55]]],qn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},Q2=(e,t,n)=>{let o=e-eo.mid[0],s=n-eo.mid[1],c=o*eo.along[0]+s*eo.along[1];return[c,o*eo.across[0]+s*eo.across[1]-eo.off,t-Li(c)]},Fi=(e,t,n)=>[eo.mid[0]+e*eo.along[0]+(t+eo.off)*eo.across[0],n+Li(e),eo.mid[1]+e*eo.along[1]+(t+eo.off)*eo.across[1]];function i1(e,t){let n=e.attributes.position,o=n.count,s=new Uint8Array(o),c=new Uint8Array(o*4).fill(255),a=[];for(let f=0;f<o;f++){let[d,u,A]=Q2(n.getX(f),n.getY(f),n.getZ(f));if(Fa(d)>2.6||A<-.2||A>.075||Fa(u)>.11)continue;let i=C0[0];for(let v of C0)Fa(v[0]-d)<Fa(i[0]-d)&&(i=v);let l=Fa(d-i[0]),m=t(f),h=d>2.262||d<-2.475,x=(!m||h)&&B0(u,A)<(h?.024:.0175),g=!m&&l<.034&&A>.004;if(x||g){s[f]=1;let v=qr(1,.0028/Vr(1e-4,B0(u,A))),E=l<(h?.3:.17)?i[0]+Math.sign(d-i[0])*qr(l,.016):d;n.setXYZ(f,...Fi(E,u*v,A*v))}else{let v=(1-Ha(.013,.062,l))*(1-Ha(-.08,-.165,A));if(v>0){let E=Vr(-qn.nip,qr(qn.nip,u*.16));n.setXYZ(f,...Fi(d,u+(E-u)*v,A))}}!m&&l<(Fa(d)>2.45?.07:.3)&&a.push(f);let w=Vr((1-Ha(.03,.046,l))*(1-Ha(-.078,-.112,A)),s[f]?1:1-Ha(.018,.03,B0(u,A)));if(w<=0||l>.3)continue;let B=i[u>0?3:4];for(let v=0;v<3;v++)c[f*4+v]=255*Math.sqrt(B[v]);c[f*4+3]=255*(1-w)}return e.setAttribute("aDye",new Ue(c,4,!0)),n.needsUpdate=!0,{strays:a,gone:s,thin:f=>{let d=f.array,u=[];for(let A=0;A<d.length;A+=3)s[d[A]]&&s[d[A+1]]&&s[d[A+2]]||u.push(d[A],d[A+1],d[A+2]);return new Ue(new d.constructor(u),1)}}}var r1=0,a1=1,R2=2,k2=3;function T2(){let e=bi(),t=qn.r,n=a=>{let f=a?14:6;C0.forEach(([A,i,l],m)=>{e.id=m;let h=1+.05*Or(m*5.1),x=La(i),g=Or(i),w=La(l),B=Or(l);e.shift=([b,r,p])=>{let y=b*x-p*g,I=b*g+p*x;return Fi(A+y,r*w-I*B,r*B+I*w+Li(A)-Li(A+y))};let v=qn.head*h,E=a?[[v,1e-4],[v-6e-4,.004],[v-.0024,.0073],[v-.0054,.0094],[v-.0086,.0098],[v-.0118,.0088],[v-.0142,.007],[v-.0162,.0064],[v-.0184,.0067],[v-.022,.008],[.019,t],[.015,t],[qn.crotch,t]]:[[v,1e-4],[v-.004,.0088],[v-.01,.0096],[v-.016,.0064],[qn.crotch,t]];e.net(E.length-1,f,(b,r,p,y)=>{let[I,C]=E[y],Q=b*I0;e.put([C*La(Q),C*Or(Q),I],b,I,r1)}),a&&e.net(3,f,(b,r,p,y)=>{let I=b*I0,C=t+[2e-4,.001,.001,2e-4][y];e.put([C*La(I),C*Or(I),[.0108,.011,.0182,.0184][y]],b,y/3,R2)});for(let b of[-1,1]){let r=a?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],p=(y,I)=>{let C=qn.crotch+(qn.foot*h-qn.crotch)*y,Q=t*(1-.1*y)*(y>.9?Math.sqrt(Vr(.1,1-((y-.9)/.108)**2)):1),R=.004+.003*Ha(.55,1,y),T=C2(qr(.94,.003/Q)),M=T+(s1-2*T)*I;return[Q*La(M),b*(R+Q*Or(M)-.003),C]};e.net(r.length-1,a?10:4,(y,I,C,Q)=>e.put(p(r[Q],y),.5+b*(.05+.4*y),p(r[Q],y)[2],r1)),e.net(r.length-1,1,(y,I,C,Q)=>e.put(p(r[Q],y),y,p(r[Q],y)[2],a1)),a&&e.net(1,10,(y,I)=>{let C=p(1,y),Q=p(1,.5);e.put(I?[0,(C[1]+Q[1])/2,C[2]-8e-4]:C,y,I,a1)})}}),e.shift=A=>A,e.id=20;let d=a?150:40,u=a?9:4;e.net(d,u,(A,i)=>{let l=eo.end*(2*i-1),m=A*I0;e.put(Fi(l,eo.r*La(m),eo.r*Or(m)),A,l,k2)})};n(!0);let o=e.index.length;n(!1);let s=e.mesh("","",null,"","").geometry,c=s.index.array;return{geometry:s,near:new Ue(c.slice(0,o),1),far:new Ue(c.slice(o),1)}}var D2=`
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
`;function c1(e){let{geometry:t,near:n,far:o}=T2(),s=new it({side:lt,fog:!0});t.setIndex(n),t.computeBoundingSphere(),s.name="line-pegs",e(s);let c=s.onBeforeCompile,a=s.customProgramCacheKey.bind(s);s.onBeforeCompile=(d,u)=>{c.call(s,d,u),d.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),d.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+D2+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},s.customProgramCacheKey=()=>a()+"|line-pegs";let f=new Ie(t,s);return f.name="The line and its pegs",f.castShadow=!0,f.receiveShadow=!1,f.userData.keepPainted=!0,f.userData.lod={near:n,far:o,on:"near"},f}var Hi=.5,vr=8;function z2(e,t,n){let[o,s,c]=t,a=Array.from({length:Math.ceil((n-s)/Hi)},()=>[]);for(let i=0;i<e.count;i++){let l=e.getY(i);if(l<=s||l>=n)continue;let m=e.getX(i),h=e.getZ(i);Math.hypot(m-o,h-c)<4&&a[Math.floor((l-s)/Hi)]?.push(m,h)}let f=[],d=o,u=c,A=1;return a.forEach((i,l)=>{for(let m=0;m<4;m++){let h=[];for(let w=0;w<i.length;w+=2)Math.hypot(i[w]-d,i[w+1]-u)<A*1.45+.08&&h.push(i[w],i[w+1]);if(h.length<16)return;let x=w=>{let B=h.filter((v,E)=>E%2===w).sort((v,E)=>v-E);return(B[Math.floor(B.length*.03)]+B[Math.floor(B.length*.97)])/2};d=x(0),u=x(1);let g=[];for(let w=0;w<h.length;w+=2)g.push(Math.hypot(h[w]-d,h[w+1]-u));A=g.sort((w,B)=>w-B)[g.length>>1]}f.push([d,s+(l+.5)*Hi,u,A])}),f}function l1(e,t,n){let o=z2(e,t,n);if(o.length<4)return null;let[s,c]=[o[0],o[o.length-1]];o.unshift([s[0],s[1]-1,s[2],s[3]*1.15]),o.push([c[0],c[1]+Hi,c[2],c[3]*.8]);let a=[],f=[];return o.forEach(([d,u,A,i],l)=>{for(let m=0;m<vr;m++){let h=m/vr*Math.PI*2;if(a.push(d+i*Math.cos(h),u,A+i*Math.sin(h)),!l)continue;let x=(l-1)*vr+m,g=(l-1)*vr+(m+1)%vr;f.push(x,x+vr,g,g,x+vr,g+vr)}}),A1("Trunk shade",a,f)}function f1({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],s=new Set;for(let{patch:u,binding:A}of e){let{nx:i,ny:l}=u,m=n.length/3,h=new Set;for(let{id:x,keys:g,blend:w}of A)s.add(x),w>.3&&h.add(g[0]);n.push(...u.rest);for(let x=0;x<l-1;x++)for(let g=0;g<i-1;g++){let w=x*i+g;h.has(w)&&o.push(m+w,m+w+i,m+w+1,m+w+1,m+w+i,m+w+i+1)}}let c=t.length/3,a=[[],[]],f=1/0,d=-1/0;for(let u=0;u<c;u++)f=Math.min(f,t[u*3]),d=Math.max(d,t[u*3]);for(let u=0;u<c;u++){let A=t[u*3];!s.has(u)&&(A-f<.16||d-A<.16)&&a[A-f<.16?0:1].push(u)}for(let u of a){if(u.length<8)continue;let A=B=>{let v=u.map(E=>t[E*3+B]).sort((E,b)=>E-b);return[v[Math.floor(v.length*.05)],v[Math.floor(v.length*.95)],v[0],v[v.length-1]]},[i,l]=A(0),[,,m,h]=A(1),[x,g]=A(2),w=n.length/3;for(let B of[m,h])n.push(i,B,x,l,B,x,l,B,g,i,B,g);for(let B=0;B<4;B++){let v=(B+1)%4;o.push(w+B,w+B+4,w+v,w+v,w+B+4,w+v+4)}o.push(w+4,w+7,w+5,w+5,w+7,w+6)}return A1("Laundry shade",n,o)}function A1(e,t,n){let o=new at;o.setAttribute("position",new ze(t,3)),o.setIndex(n);let s=new Ie(o,new it({colorWrite:!1,depthWrite:!1,side:lt}));return s.name=e,s.castShadow=!0,s.userData.shadowStatic=!0,s}function u1(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var d1=`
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
`;var _o={};_o.supported=!0;_o.ready=Promise.resolve();function zo(e){if(!e)throw new Error("Assertion failed")}function Ni(e){return(e&1)!==0?~(e>>>1):e>>>1}_o.decodeVertexBuffer=(e,t,n,o,s)=>{zo(o[0]===160||o[0]===161);let c=o[0]&15,a=Math.min(8192/n&-16,256),f=new Uint8Array(a*n),d=c===0?n:n+n/4,u=o.length-d,A=o.slice(u,u+n),i=c===0?null:o.slice(u+n,u+d),l=1,m=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let x=0;x<t;x+=a){let g=Math.min(t-x,a),w=(g+15&-16)>>>4,B=(w+3&-4)>>>2,v=l;l+=c===0?0:n/4,f.fill(0);for(let E=0;E<n;E++){let b=E*g,r=c===0?0:o[v+(E>>>2)]>>>((E&3)<<1)&3;if(r===2)continue;if(r===3){f.set(o.subarray(l,l+g),b),l+=g;continue}let p=l;l+=B;for(let y=0;y<w;y++){let I=o[p+(y>>>2)]>>>((y&3)<<1)&3,C=m[c===0?0:r+1][I],Q=b+(y<<4);if(C!==0)if(C===1){let R=l;l+=2;for(let T=0;T<16;T++){let M=T&7,S=o[R+(T>>>3)]>>>M&1;S===1&&(S=o[l++]),f[Q+T]=S}}else if(C===2){let R=l;l+=4;for(let T=0;T<16;T++){let M=6-((T&3)<<1),S=o[R+(T>>>2)]>>>M&3;S===3&&(S=o[l++]),f[Q+T]=S}}else if(C===4){let R=l;l+=8;for(let T=0;T<16;T++){let M=4-((T&1)<<2),S=o[R+(T>>>1)]>>>M&15;S===15&&(S=o[l++]),f[Q+T]=S}}else f.set(o.subarray(l,l+16),Q),l+=16}}for(let E=0;E<g;E++){let b=x+E;for(let r=0;r<n;r+=4){let p=c===0?0:i[r>>>2]&3;if(zo(p!==3),p===0)for(let y=r;y<r+4;y++){let I=Ni(f[y*g+E]),C=A[y]+I&255,Q=b*n+y;e[Q]=A[y]=C}else if(p===1)for(let y=r;y<r+4;y+=2){let I=Ni(f[y*g+E]+(f[(y+1)*g+E]<<8)),C=A[y]+(A[y+1]<<8);C=C+I&65535;let Q=b*n+y;e[Q]=A[y]=C&255,e[Q+1]=A[y+1]=C>>>8}else if(p===2){let y=r,I=f[y*g+E]+(f[(y+1)*g+E]<<8)+(f[(y+2)*g+E]<<16)+(f[(y+3)*g+E]<<24),C=A[y]+(A[y+1]<<8)+(A[y+2]<<16)+(A[y+3]<<24),Q=i[r>>>2]>>>4;C=C^(I>>>Q|I<<32-Q);let R=b*n+y;e[R]=A[y]=C&255,e[R+1]=A[y+1]=C>>>8&255,e[R+2]=A[y+2]=C>>>16&255,e[R+3]=A[y+3]=C>>>24}}}}let h=Math.max(d,c===0?32:24);if(zo(l==o.length-h),s==="OCTAHEDRAL"){zo(n===4||n===8);let x=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer),g=n===4?127:32767;for(let w=0;w<4*t;w+=4){let B=x[w+0],v=x[w+1],E=x[w+2];B/=E,v/=E;let b=1-Math.abs(B)-Math.abs(v),r=Math.max(-b,0);B-=B>=0?r:-r,v-=v>=0?r:-r;let p=g/Math.hypot(B,v,b);x[w+0]=Math.round(B*p),x[w+1]=Math.round(v*p),x[w+2]=Math.round(b*p)}}else if(s==="QUATERNION"){zo(n===8);let x=new Int16Array(e.buffer);for(let g=0;g<4*t;g+=4){let w=x[g+3],B=w&3,v=Math.SQRT1_2/(w|3),E=x[g+0]*v,b=x[g+1]*v,r=x[g+2]*v,p=Math.sqrt(Math.max(0,1-E**2-b**2-r**2));x[g+(B+1)%4]=Math.round(E*32767),x[g+(B+2)%4]=Math.round(b*32767),x[g+(B+3)%4]=Math.round(r*32767),x[g+(B+0)%4]=Math.round(p*32767)}}else if(s==="EXPONENTIAL"){zo((n&3)===0);let x=new Int32Array(e.buffer),g=new Float32Array(e.buffer);for(let w=0;w<n*t/4;w++){let B=x[w],v=B>>24,E=B<<8>>8;g[w]=2**v*E}}else if(s==="COLOR"){zo(n===4||n===8);let x=(1<<n*2)-1,g=n===4?new Uint8Array(e.buffer):new Uint16Array(e.buffer,0,t*4),w=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer,0,t*4);for(let B=0;B<t*4;B+=4){let v=g[B+0],E=w[B+1],b=w[B+2],r=g[B+3],y=(1<<31-Math.clz32(r)+1)-1,I=v+E-b,C=v+b,Q=v-E-b,R=r&y>>1;R=R<<1|R&1;let T=x/y;g[B+0]=Math.round(I*T),g[B+1]=Math.round(C*T),g[B+2]=Math.round(Q*T),g[B+3]=Math.round(R*T)}}};function Ot(e,t){for(let n=e.length-1;n>0;n--)e[n]=e[n-1];e[0]=t}_o.decodeIndexBuffer=(e,t,n,o)=>{zo(o[0]===225),zo(t%3===0),zo(n===2||n===4);let s;n===2?s=new Uint16Array(e.buffer):s=new Uint32Array(e.buffer);let c=t/3,a=1,f=a+c,d=o.length-16;function u(){let g=0;for(let w=0;;w+=7){let B=o[f++];if(g|=(B&127)<<w,B<128)return g}}let A=0,i=0,l=new Uint32Array(32),m=new Uint32Array(16);function h(g){return i+=Ni(g)}let x=0;for(let g=0;g<c;g++){let w=o[a++],B=w>>>4,v=w&15;if(B<15){let E=l[(B<<1)+0],b=l[(B<<1)+1],r=-1;if(v===0)r=A++,Ot(m,r);else if(v<13)r=m[v];else if(v===13)r=--i,Ot(m,r);else if(v===14)r=++i,Ot(m,r);else if(v===15){let p=u();r=h(p),Ot(m,r)}Ot(l,b),Ot(l,r),Ot(l,r),Ot(l,E),s[x++]=E,s[x++]=b,s[x++]=r}else{let E=-1,b=-1,r=-1;if(v<14){let p=o[d+v],y=p>>>4,I=p&15;E=A++,y===0?b=A++:b=m[y-1],I===0?r=A++:r=m[I-1],Ot(m,E),y===0&&Ot(m,b),I===0&&Ot(m,r)}else{let p=o[f++];p===0&&(A=0);let y=p>>>4,I=p&15;v===14?E=A++:E=h(u()),y===0?b=A++:y===15?b=h(u()):b=m[y-1],I===0?r=A++:I===15?r=h(u()):r=m[I-1],Ot(m,E),(y===0||y===15)&&Ot(m,b),(I===0||I===15)&&Ot(m,r)}Ot(l,E),Ot(l,b),Ot(l,b),Ot(l,r),Ot(l,r),Ot(l,E),s[x++]=E,s[x++]=b,s[x++]=r}}};_o.decodeIndexSequence=(e,t,n,o)=>{zo(o[0]===209),zo(n===2||n===4);let s;n===2?s=new Uint16Array(e.buffer):s=new Uint32Array(e.buffer);let c=1;function a(){let d=0;for(let u=0;;u+=7){let A=o[c++];if(d|=(A&127)<<u,A<128)return d}}let f=new Uint32Array(2);for(let d=0;d<t;d++){let u=a(),A=u&1,i=Ni(u>>>1);s[d]=f[A]+=i}};_o.decodeGltfBuffer=(e,t,n,o,s,c)=>{let a={ATTRIBUTES:_o.decodeVertexBuffer,TRIANGLES:_o.decodeIndexBuffer,INDICES:_o.decodeIndexSequence};zo(a[s]!==void 0),a[s](e,t,n,o,c)};_o.decodeGltfBufferAsync=(e,t,n,o,s)=>{let c=new Uint8Array(e*t);return _o.decodeGltfBuffer(c,e,t,n,o,s),Promise.resolve(c)};function h1(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!_2(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function _2(e,t){return t.every((n,o)=>{let s=t[(o+1)%t.length];return(s[0]-n[0])*(e[1]-n[1])-(s[1]-n[1])*(e[0]-n[0])>=-1e-7})}var m1=`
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
`;var Pi=`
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
`;var Bs={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var F2=1.5,p1=[378,137],g1=[.85,.15],H2=2.35,N2=[31,47,71],Gi=e=>e.toFixed(5),P2="float skyRate(float v){ float r = "+Gi(Bs.rateStops[0][1])+`;
`+Bs.rateStops.slice(1).map(([e,t],n)=>{let[o]=Bs.rateStops[n];return` r = mix(r, ${Gi(t)}, clamp((v - ${Gi(o)}) / ${Gi(e-o)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,S0=`uniform float uSkyShift, uSkyNear;
`+P2+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,M0=`vec3 skyJoin(vec3 c, vec2 p){
  float u = fract(p.x), v = p.y;
  float left = (1. - smoothstep(.394, .420, u)) * smoothstep(.29, .40, u) * smoothstep(.36, .42, v) * mix(.6, 1., smoothstep(.48, .57, v)) * (1. - smoothstep(.61, .72, v));
  float right = smoothstep(.630, .654, u) * (1. - smoothstep(.65, .76, u)) * smoothstep(.30, .525, v) * clamp((.655 - v) / .11, 0., 1.);
  float air = smoothstep(.05, .25, c.b - c.r);
  return c * (1. - air * (left * vec3(.10, .19, .21) + right * vec3(.48, .33, .25)));
}
`,Ui=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],v1=e=>`vec3(${[e>>16,e>>8&255,e&255].map(t=>t.toFixed(1)).join(",")})`,G2=`uniform sampler2D uAirTile; uniform float uAirDrift; uniform vec3 uVisibleSun; varying vec3 vDomeDirection;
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
`,U2=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${v1(Ui[0][1])};
  ${Ui.slice(1).map(([e,t],n)=>`c = mix(c, ${v1(t)}, clamp((t - ${Ui[n][0].toFixed(2)}) / ${(e-Ui[n][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`;function x1({scene:e,build:t,phone:n=!1,halve:o,visibleSun:s,visibleSunOn:c,billow:a=!0,still:f=!1}){let d=new Ie(new mr(2900,48,32),new it({side:c0,fog:!1,depthWrite:!1}));d.material.defines={USE_UV:""};let u={value:0};d.material.onBeforeCompile=M=>{M.uniforms.uAirTile=wn.air,M.uniforms.uAirDrift=u,M.uniforms.uVisibleSun=s,M.vertexShader=`varying vec3 vDomeDirection;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),M.fragmentShader=G2+U2+M.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);`)},d.material.customProgramCacheKey=()=>"sky-dome",d.renderOrder=2,e.add(d);let A=new Gn().load((n?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+t,M=>{o&&!n&&o(M)});n&&(A.userData.halved=!0),A.colorSpace=mo,A.wrapS=ws;let i={value:0},l={value:0},m={value:new j},h=null;a&&(h=new Gn().load("./sky_billow.png?v="+t),h.wrapS=ws,h.wrapT=Hn,h.minFilter=Ut,h.generateMipmaps=!1);let x=2500,g=Math.tan(28.74*Math.PI/180),w=Math.tan(-12.196*Math.PI/180),B=x*.747*(g-w),v=new it({map:A,side:c0,fog:!1,depthWrite:!1,transparent:!0});v.onBeforeCompile=M=>{M.uniforms.uVisibleSun=s,M.uniforms.uVisibleSunOn=c,M.uniforms.uSkyShift=i,M.uniforms.uSkyNear=l,h&&(M.uniforms.uSkyBillow=m,M.uniforms.uSkyBillowMap={value:h}),M.vertexShader=`varying vec3 vSkyDirection;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),M.fragmentShader=Pi+`varying vec3 vSkyDirection;
`+S0+M0+(h?`#define SKY_BILLOW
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
       diffuseColor.a *= smoothstep(0.02, 0.16, vMapUv.y);   // bottom seam too`)};let E=new Ie(new Wt(x,x,B,96,1,!0),v);E.position.y=x*.747*w+B/2,E.renderOrder=-2,E.onBeforeRender=(M,S,k)=>{let _=k.matrixWorld.elements;l.value=1-Qt.smoothstep(Math.hypot(_[12]-14,_[14]),45,100)},e.add(E);let b=d.geometry.index.array,r=d.geometry.parameters.widthSegments*6,p=13.5*r,y=b.slice(p,p+2*r);b.copyWithin(p,p+2*r),b.set(y.subarray(r),b.length-2*r),b.set(y.subarray(0,r),b.length-r),d.material.onBeforeRender=(M,S,k,_)=>{let L=k.matrixWorld.elements,F=0;if(A.version&&E.visible&&v.visible&&v.opacity===1&&E.layers.test(k.layers)&&k.isPerspectiveCamera&&k.near<5&&L[12]**2+L[14]**2<1e6&&L[13]>-100&&L[13]<500){let D=k.projectionMatrix.elements;F=L[13]<0||D[2]||D[6]?1:2}_.setDrawRange(0,_.index.count-r*F)};let I=0,C=Math.PI*2,Q=H2*Bs.billowPeak/Math.sqrt(1.5);function R(M){I=M;let S=g1[0]*Math.sin(C*I/p1[0])+g1[1]*Math.sin(C*I/p1[1]);i.value=F2/360*S,u.value=I/9e3,m.value.set(...N2.map(k=>Q*Math.sin(C*I/k)))}function T(M){f||R(I+M)}return{panoTex:A,billowTex:h,dome:d,band:E,shift:i,near:l,update:T,setTime:R,get t(){return I}}}var Vn=.02,Na=9.8,y1=new j(.84,.24,.485).normalize(),W2=`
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
  }`,O2=`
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
  }`,w1=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,q2=`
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
  }`,V2=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying float vV;
  ${w1}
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
  }`,K2=`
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
  }`,Y2=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,j2=`
  uniform float uAge, uOpacity; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,J2=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,X2=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${w1}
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
  }`;function E1({scene:e,camera:t,rand:n=Math.random}){let o=(te,$)=>te+($-te)*n(),s=0,c=[0,1,2].map(()=>{let te={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uMap:{value:null},uSun:{value:y1},uSea:{value:Vn},uWet:{value:1}},$=new Ie(new at,new Ft({uniforms:te,vertexShader:W2,fragmentShader:O2,side:lt,fog:!1}));return $.visible=!1,$.frustumCulled=!1,e.add($),{mesh:$,u:te,leap:null}}),a=c[0].mesh,f=!1;function d(te){te.material.map&&(te.material.map.colorSpace=mo);for(let $ of c)$.mesh.geometry=te.geometry,$.u.uMap.value=te.material.map;f=!0}let u=new Wt(1,1,1,48,8,!0),A=Array.from({length:6},()=>{let te={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:y1},uC:{value:new j}},$=new Ie(u,new Ft({uniforms:te,vertexShader:q2,fragmentShader:V2,transparent:!0,depthWrite:!1,side:lt,fog:!1}));return $.visible=!1,$.frustumCulled=!1,e.add($),{mesh:$,u:te,t0:-1e9,life:1}}),i=new wi(.5,40).rotateX(-Math.PI/2),l=Array.from({length:6},()=>{let te={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new j}},$=new Ie(i,new Ft({uniforms:te,vertexShader:J2,fragmentShader:X2,transparent:!0,depthWrite:!1,fog:!1}));return $.visible=!1,$.frustumCulled=!1,$.renderOrder=-1,e.add($),{mesh:$,u:te,t0:-1e9,life:1,r:.5}}),m=new Do(1,1),h=Array.from({length:8},()=>{let te={uAge:{value:0},uOpacity:{value:.2}},$=new Ie(m,new Ft({uniforms:te,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:j2,transparent:!0,depthWrite:!1,fog:!1}));return $.visible=!1,$.frustumCulled=!1,e.add($),{mesh:$,u:te,t0:-1e9,life:1.3,p:new j,size:.4}}),x=160,g=new at,w=new Float32Array(x*12),B=[];for(let te=0;te<x;te++){w.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],te*12);let $=te*4;B.push($,$+1,$+2,$,$+2,$+3)}g.setAttribute("position",new Ue(w,3)),g.setIndex(B),g.userData.dynamic=!0;let v=new Ue(new Float32Array(x*12),3),E=new Ue(new Float32Array(x*12),3),b=new Ue(new Float32Array(x*4).fill(-1e9),1),r=new Ue(new Float32Array(x*4),1);g.setAttribute("aP0",v),g.setAttribute("aV0",E),g.setAttribute("aT0",b),g.setAttribute("aSize",r);let p={uT:{value:0},uPx:{value:.001},uSea:{value:Vn}},y=new Ie(g,new Ft({uniforms:p,vertexShader:K2,fragmentShader:Y2,transparent:!0,depthWrite:!1,side:lt,fog:!1}));y.frustumCulled=!1,y.visible=!1,e.add(y);let I=0,C=-1;function Q(te,$,Z,me=s){let ue=I;I=(I+1)%x;for(let le=ue*4;le<ue*4+4;le++)v.setXYZ(le,te.x,te.y,te.z),E.setXYZ(le,$.x,$.y,$.z),b.setX(le,me),r.setX(le,Z);v.needsUpdate=E.needsUpdate=b.needsUpdate=r.needsUpdate=!0,C=Math.max(C,me+1.7)}let R=null,T=0,M=[-1e9,-1e9,-1e9,-1e9];function S(te){R=te}let k=te=>te.reduce(($,Z)=>s-Z.t0>Z.life?Z:s-$.t0>s-Z.t0?$:Z,te[0]),_=new j,L=new j;function F(te,$,Z,me,ue=0){let le=Z?1+.6*ue:.45,pe=Z?.8:.4,he=k(A);he.t0=s,he.life=pe,he.mesh.position.set(te,Vn-.01,$),he.mesh.visible=!0,he.u.uR0.value=Z?.08:.04,he.u.uR1.value=Z?.15*le:.08,he.u.uH.value=Z?o(.4,.52)*le:o(.22,.3),he.u.uSeed.value=n(),he.u.uC.value.set(te,Vn,$);let Te=k(l);Te.t0=s,Te.life=Z?3.2:2,Te.r=Z?.55*le:.3,Te.mesh.position.set(te,Vn+.004,$),Te.mesh.visible=!0,Te.u.uSeed.value=n(),Te.u.uC.value.set(te,Vn,$);let Fe=Math.round(Z?o(22,34)*Math.min(le,1.4):o(8,12)),ke=he.u.uR1.value;for(let ie=0;ie<Fe;ie++){let ge=o(0,Math.PI*2),re=o(55,80)*Math.PI/180,se=Z?o(1.5,3):o(1.1,2.2);_.set(te+Math.cos(ge)*ke*.8,Vn+o(.02,.12),$+Math.sin(ge)*ke*.8),L.set(Math.cos(ge)*Math.cos(re)*se+me.x*.15,Math.sin(re)*se,Math.sin(ge)*Math.cos(re)*se+me.z*.15),Q(_,L,o(.015,.03),s+(Z?.06:0)+o(0,.05))}if(Z)for(let ie=0;ie<3;ie++){let ge=k(h);ge.t0=s+.05*ie,ge.life=o(1,1.5),ge.size=o(.35,.6)*le,ge.p.set(te+o(-.15,.15),Vn+o(.1,.25),$+o(-.15,.15)),ge.u.uOpacity.value=o(.05,.1)}if(R){let ie=T;T=(T+1)%4,R[ie].set(te,$,0,Z?1:.6),M[ie]=s}}let D=new $t,z=new $t,N=new nt,P=new j(0,1,0),H=new j(0,0,1),U=new j,G=new j,W=new j;function q(te,$,Z=o(0,Math.PI*2)){let me=f&&c.find(Ce=>!Ce.leap);if(!me)return!1;let ue=o(.5,.66),le=o(.4,.75),pe=.55*ue,he=le+pe,Te=Math.sqrt(2*he/Na),Fe=2*Te,ke=Na*Te,ie=o(1.7,2.6),ge=ie/Fe,re=(ke-Math.sqrt(ke*ke-2*Na*pe))/Na,se=n()<.55?o(.6,1):o(0,.3);return me.leap={t0:s,L:ue,dur:Fe,vy:ke,vh:ge,dir:new j(Math.cos(Z),0,Math.sin(Z)),x0:te,z0:$,depth:pe,tOut:re,tIn:Fe-re,roll:(n()<.5?-1:1)*(.15+.75*se),slap:se,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},me.mesh.scale.setScalar(ue),me.mesh.visible=!0,!0}let K=[];function O(te){if(!f)return!1;let $=s,Z=o(0,Math.PI*2),me=null;for(let ue of te){let le=ue===me;me=ue,le||(Z=o(0,Math.PI*2)),K.push({at:$,x:ue.x+(le?o(-1.6,1.6):0),z:ue.z+(le?o(-1.6,1.6):0),a:Z+o(-.5,.5)}),$+=le?o(.25,1.1):o(.4,2.2)}return!0}function X(te,$,Z){return Z.set(te.x0+te.dir.x*te.vh*$,Vn-te.depth+te.vy*$-.5*Na*$*$,te.z0+te.dir.z*te.vh*$)}function oe(te,$){let Z=te.leap,me=s-Z.t0,ue=te.u;if(me>Z.dur+.25){te.leap=null,te.mesh.visible=!1;return}X(Z,me,te.mesh.position);let le=Math.max(0,me-.05);G.set(Z.dir.x*Z.vh,Z.vy-Na*le,Z.dir.z*Z.vh),N.lookAt(G,U,P),D.setFromRotationMatrix(N);let pe=Math.min(1,Math.max(0,(me-Z.tOut)/Math.max(Z.tIn-Z.tOut,.01)));D.multiply(z.setFromAxisAngle(H,Z.roll*(pe*pe*(3-2*pe)))),te.mesh.quaternion.copy(D);let he=me-Z.tOut,Te=me<Z.tOut?1:Math.exp(-Math.max(0,he)/.12);Z.phase+=$*(me<Z.tOut?8:5)*6.2832,ue.uPhase.value=Z.phase,ue.uAmp.value=.1*Te+.012,ue.uFlex.value=Z.kick*.5*(.15*ee(.55,.95,pe)-.1*Math.exp(-Math.max(0,he)/.1)*(me>Z.tOut?1:0)),he>0&&he<.22&&n()<Math.min(1,$*50)&&(te.mesh.localToWorld(W.set(0,0,-.42)),Q(W,G.clone().multiplyScalar(.5).add(L.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),Z.crossed===0&&me>=Z.tOut&&(Z.crossed=1,X(Z,Z.tOut,_),F(_.x,_.z,!1,G)),Z.crossed===1&&me>=Z.tIn&&(Z.crossed=2,X(Z,Z.tIn,_),F(_.x,_.z,!0,G,Z.slap))}function ee(te,$,Z){let me=Math.min(1,Math.max(0,(Z-te)/($-te)));return me*me*(3-2*me)}function ae(te){s+=te;for(let $=K.length-1;$>=0;$--)if(s>=K[$].at){let Z=K.splice($,1)[0];q(Z.x,Z.z,Z.a)}for(let $ of c)$.leap&&oe($,te);for(let $ of A){let Z=(s-$.t0)/$.life;$.mesh.visible=Z>=0&&Z<=1,$.mesh.visible&&($.u.uAge.value=Z)}for(let $ of l){let Z=(s-$.t0)/$.life;$.mesh.visible=Z>=0&&Z<=1,$.mesh.visible&&($.u.uAge.value=Z,$.mesh.scale.setScalar(2*$.r*(.45+.55*(1-Math.pow(1-Math.min(1,Z*3),2)))))}for(let $ of h){let Z=(s-$.t0)/$.life;$.mesh.visible=Z>=0&&Z<=1,$.mesh.visible&&($.u.uAge.value=Z,$.mesh.position.copy($.p).y+=.12*Z*$.life,$.mesh.quaternion.copy(t.quaternion),$.mesh.scale.setScalar($.size*(.7+.6*Z)))}if(y.visible=s<C,p.uT.value=s,y.visible&&(p.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),R)for(let $=0;$<4;$++){let Z=s-M[$];Z>4.5?R[$].w=0:R[$].z=Z}}return{fish:a,fishes:c.map(te=>te.mesh),setModel:d,setRipples:S,start:q,school:O,update:ae,splash:F,parts:{crowns:A,foams:l,mists:h,drops:y},get active(){return K.length>0||c.some(te=>te.leap)},get ready(){return f}}}var{sin:Pa,cos:Is,PI:Ga,min:Kr,max:Yr,hypot:$2,abs:I1}=Math,Q0=2*Ga,Z2=(e,t,n)=>e+(t-e)*n;var Io=6,Ua=7,b1=[.9,1.02,1.08,1.04,.92,.66],eg=.088,B1={full:[0,3,1,4,0,2,5,Io,Io,Io,Io,Io,Ua,Ua],light:[0,3,1,4,2,Io,Io,Io,Ua,Ua]},tg=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],og=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],ng=(e,t)=>{let n=e.length-1,o=Kr(n-1e-6,Yr(0,t*n)),s=Math.floor(o),c=o-s,a=f=>e[Yr(0,Kr(n,f))];return[0,1].map(f=>{let d=a(s-1)[f],u=a(s)[f],A=a(s+1)[f],i=a(s+2)[f];return .5*(2*u+(A-d)*c+(2*d-5*u+4*A-i)*c*c+(3*u-d-3*A+i)*c*c*c)})};function rg(e,t,n){let o=ng(t?og:tg,n),s=(f,d)=>Yr(0,1-I1(n-f)/d),c=Yr(0,Kr(1,(o[0]-.35)/.3)),a=1;return e===1&&(a+=t?.13*s(.5,.09):.1*s(.34,.07)-.05*s(.46,.12)),e>=2&&e<=4&&(a+=c*(t?.022*Is(n*Q0*11)+(e===2?0:.1*s(.5,.06)):.016*Is(n*Q0*14)+.055*s(.41,.05)-.045*s(.56,.1))),e===5&&(a-=t?.05:.03*s(.4,.2)),[o[0]*a,o[1]*a]}function ag(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(a,f,d,u,A)=>(a.pos.push(...f),a.nor.push(...d),a.part.push(...u),a.ink.push(...A),a.pos.length/3-1);e.forEach((a,f)=>{let d=f*7%10/10,u=(i,l)=>i.forEach(([m,h,x,g,w],B)=>{let v=i[Yr(0,B-1)],E=i[Kr(i.length-1,B+1)],b=-(E[1]-v[1])/(I1(E[0]-v[0])+1e-6);for(let r=0;r<l;r++){let p=r/l*Q0,y=$2(1,b),I=o(t,[h*Is(p),g+x*Pa(p),m],[Is(p)/y,Pa(p)/y,b/y],[f,0,d,a],w);if(B){let C=I-l,Q=I-r+(r+1)%l;t.index.push(C,Q-l,I,Q-l,Q,I)}}}),A=(i,l,m)=>i.forEach((h,x)=>{let g=o(t,[h[0]-l,h[1],h[2]],[0,1,0],[f,0,d,a],m);o(t,[h[0]+l,h[1]+l,h[2]],[0,1,0],[f,0,d,a],m),x&&t.index.push(g-2,g-1,g,g-1,g+1,g)});if(a<6){let i=eg*b1[a],l=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][a],m=l.map(x=>x*.42),h=b1[a];u([[-.03,3e-4,3e-4,0,m],[-.0285,.0026,.0024,0,m],[-.024,.0033,.003,0,m],[-.0205,.0024,.0024,0,m],[-.016,.0044,.0044,4e-4,l],[-.008,.0054,.0052,6e-4,l],[-.001,.004,.004,0,l],[.004,.0032,.0031,0,m],[.014,.0036,.0034,-4e-4,m],[.026,.0026,.0025,-.0012,m],[.035,4e-4,4e-4,-.002,m]].map(([x,g,w,B,v])=>[x*h,g*h,w*h,B*h,v]),8);for(let x of[-1,1]){A([[x*.0014,.002,-.0275],[x*.007,.006,-.0385],[x*.012,.0085,-.048]].map(g=>g.map(w=>w*h)),42e-5*h,[.1,.075,.055]),A([[x*.0118,.0084,-.0476],[x*.013,.009,-.05]].map(g=>g.map(w=>w*h)),.0011*h,[.16,.1,.05]);for(let g of[-.016,-.009,-.003])A([[x*.003,-.003,g],[x*.009,-.004,g-.003],[x*.012,-.013,g-.001]].map(w=>w.map(B=>B*h)),4e-4*h,[.08,.06,.045])}for(let x of[-1,1])for(let g of[1,0]){let B=[.34,.72,1],v=g?5e-4:-.0085,E=o(t,[x*.0028*h,.0016,v*h],[0,1,0],[f,x*(1+g),0,a],[0,0,0]),b=B.map(r=>Array.from({length:27},(p,y)=>{let[I,C]=rg(a,g,y/26).map(R=>R*r),Q=.055*Pa(Kr(1,I)*Ga)+(g?0:.01);return o(t,[x*(.0028*h+I*i),.0016+Q*i,v*h-C*i],[-x*.16*Is(Kr(1,I)*Ga),1,0],[f,x*(1+g),r,a],[I,C,y/26])}));for(let r=0;r<26;r++){t.index.push(E,b[0][r],b[0][r+1]);for(let p of[0,1])t.index.push(b[p][r],b[p+1][r],b[p][r+1],b[p][r+1],b[p+1][r],b[p+1][r+1])}}}else if(a===Io){let i=[.016,.014,.013],l=[.62,.37,.03],m=[.72,.68,.58];u([[-.018,3e-4,3e-4,-.001,i],[-.0172,.0034,.0032,-.001,i],[-.0135,.0043,.0042,-6e-4,i],[-.0112,.004,.004,0,l],[-.0085,.0068,.0066,8e-4,l],[-.0062,.0077,.0075,.001,i],[-.001,.0076,.0074,8e-4,i],[.0015,.0066,.0064,4e-4,l],[.004,.008,.0076,2e-4,l],[.0058,.0085,.0081,0,i],[.011,.0084,.0079,-8e-4,i],[.0128,.0078,.0074,-.0012,m],[.0168,.0052,.005,-.0024,m],[.019,4e-4,4e-4,-.0032,m]],10);for(let h of[-1,1]){A([[h*.0012,.0016,-.0168],[h*.0036,.0052,-.0205],[h*.0052,.0034,-.0238]],45e-5,i),[-.008,-.004,.001].forEach((x,g)=>A([[h*.0045,-.004,x],[h*.0085,-.0075,x+.001+.002*g],[h*.0075,-.0125,x+.003+.003*g]],g===2?.0013:7e-4,g===2?[.42,.22,.02]:i));for(let x of[0,1])s(f,h,x,x?.0125:.0185,x?.0052:.0068,[h*.0052,.0062,x?-.001:-.004],a,.28)}}else{let i=[.1,.3,.06],l=[.02,.2,.52],m=[.012,.022,.03],h=[.03,.16,.12],x=[[-.033,4e-4,4e-4,0,h],[-.032,.0048,.0036,0,h],[-.0285,.0062,.0046,0,h],[-.025,.005,.004,0,h],[-.0238,.0022,.0022,0,m],[-.0215,.0046,.0048,2e-4,i],[-.014,.0062,.0068,8e-4,i],[-.007,.0052,.0056,4e-4,i],[-.003,.0034,.0034,0,m]];for(let g=0;g<=18;g++){let w=g/18;x.push([w*.078,Z2(.0032,.0021,w**.6)*(1+.22*Yr(0,w-.8)*5),.0024,-.0016*Pa(w*Ga*.9)-.004*w*w,g%2?l:g%4?[.016,.11,.3]:m])}x.push([.08,3e-4,3e-4,-.004,m]),u(x,8);for(let g of[-1,1]){A([[g*.001,-.004,.078],[g*.0026,-.0042,.0865]],9e-4,m);for(let w of[0,1])s(f,g,w,.064,w?.0185:.015,[g*.003,.0062,w?-.005:-.015],a,w?-.1:.1)}}});function s(a,f,d,u,A,i,l,m){let h=l===Io?7:12,x=-1;for(let g=0;g<=h;g++){let w=g/h,B=A*(l===Io?Pa(Ga*(.08+.88*w))**.7:Kr(1,.22+3.2*w)**.7*(1-Yr(0,(w-.72)/.28)**2.2)**.5*(d?1-.25*w:.78+.22*w)),v=-m*u*w,E=[.38,-.62].map(b=>o(n,[i[0]+f*w*u,i[1]+.04*u*Pa(w*Ga),i[2]+v-b*B],[0,1,0],[a,f*(1+d),w,l],[w*u,b*B,b>0?0:1]));x>=0&&n.index.push(x,x+1,E[0],x+1,E[1],E[0]),x=E[0]}}let c=a=>{let f=new at;for(let[d,u,A]of[["position",3,a.pos],["normal",3,a.nor],["part",4,a.part],["ink",3,a.ink]])f.setAttribute(d,new ze(A,u));return f.setIndex(a.index),f.boundingSphere=new Zt(new j,1e4),f};return{solid:c(t),clear:c(n)}}var sg=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,C1=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,ig=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,cg=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${C1}
${ig}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),lg=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${C1}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function S1({scene:e,phone:t=!1}){let n=t?B1.light:B1.full,o=n.length,s=Array.from({length:o},()=>new vt),c=Array.from({length:o},()=>new vt),a={value:0},{solid:f,clear:d}=ag(n),u={flyAt:{value:s},flyHow:{value:c},flyClock:a},A=(x,g,w)=>{let B=new Ie(x,new Ft({uniforms:u,vertexShader:sg(o),fragmentShader:g,side:lt,fog:!1,...w}));return B.frustumCulled=!1,B.visible=!1,B.matrixAutoUpdate=!1,e.add(B),B},i=A(f,cg,{}),l=A(d,lg,{transparent:!0,depthWrite:!1});i.name="insects",l.name="insect_wings",l.renderOrder=3;let m=x=>n.flatMap((g,w)=>(x==="butterfly"?g<6:g===x)?[w]:[]);function h(x,g,w,B,v,E,b,r,p=1){s[x].set(g,w,B,v),c[x].set(E,b,r,p)}return{mesh:i,wings:l,roll:n,of:m,pose:h,at:s,how:c,clock:a,held:!1,away:x=>{c[x].w=0},show(){i.visible=c.some(x=>x.w>0),l.visible=n.some((x,g)=>x>=Io&&c[g].w>0)}}}var fg=e=>Math.min(1,Math.max(0,e));function bn(e){let t=fg(e);return t*t*(3-2*t)}function M1(e,t,n,o,s=.02){let c=n-s;if(!e||c<-.05||c>.055)return n;let a=(t-e.x0)/e.cw-.5,f=(o-e.z0)/e.ch-.5,d=Math.floor(a),u=Math.floor(f),A=e.N;if(d<2||d>=A-3||u<2||u>=A-3)return n;let i=a-d,l=f-u,m=0;for(let x=0,g=d-2+A*(u-2);x<6;x++,g+=A){let w=x===0?1-l:x===1?4-3*l:x===2?6-2*l:x===3?4+2*l:x===4?1+3*l:l,B=e.h;m+=w*((1-i)*B[g]+(4-3*i)*B[g+1]+(6-2*i)*B[g+2]+(4+2*i)*B[g+3]+(1+3*i)*B[g+4]+i*B[g+5])}let h=m/256-n;return n+Math.max(-.011,Math.min(.011,h))*bn((.054-c)/.035)*bn((c+.05)/.031)*bn((.036-Math.abs(h))/.02)}function Wi(e,t){let n=Math.sqrt(Math.min((e-10.75)**2+(t-15.08)**2,(e+8.9)**2+(t+18.1)**2)),o=.57*Math.sin(.63*e+.42*t)+.43*Math.sin(1.37*t-.89*e+1.6);return 1-bn((n-1.16)/1.81)*(1-.68*bn((o-.22)/.69))}function Q1(e,t){let n=bn((t-13.55)/1.67),o=10.6-.29*bn((t-11.45)/2.75)+.06*n;return Math.abs(e-o)-(.27+.13*n)}function R1(e,t){return Math.max(11.85-t,t-15.66,Q1(e,t))}function k1(e,t){return bn((t-11.65)/1.3)*bn((15.7-t)/.45)*(1-bn(Q1(e,t)/.31))}function T1(e){return .02+.0027*Math.sin(.89*e)+.00125*Math.sin(1.53*e+.52)+55e-5*Math.sin(.49*e+2.2)}var gt={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},R0=`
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
`,k0=R0+`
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
`,D1=`
${k0}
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
`;var{sin:Lo,cos:xr,PI:D0,min:Ag,max:ug,abs:z0,hypot:z1,sqrt:L1}=Math,Wa=2*D0,dg=(e,t,n)=>e+(t-e)*n,Oi=[36,52],Bn=.02,_0=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],hg=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],mg=(e,t)=>{let n=e-gt.centre[0],o=t-gt.centre[1];return z0(n*gt.axis[0]+o*gt.axis[1])<5.5&&z0(o*gt.axis[0]-n*gt.axis[1])<2.4},_1=[-.72,-.17];function F1(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let s of _0){let c=[];for(let a=0;a<9e3&&c.length<s.pads;a++){let f=n()*Wa,d=s.r*L1(n()),u=s.at[0]+xr(f)*d*1.25,A=s.at[1]+Lo(f)*d,i=n()*Wa,l=n(),m=e(u,A);if(m==null||m<_1[0]||m>_1[1]||hg.some(([x,g,w])=>z1(u-x,A-g)<w)||mg(u,A))continue;let h=.085+.085*l**1.3;c.some(x=>z1(x[0]-u,x[2]-A)<.98*(x[3]+h))||c.push([u,m,A,h,i,l])}o.push(...c)}return{pads:o}}function H1(e,{level:t,time:n},o=!1){let s=F1(e).pads,c=[],a=[],f=[],d=[],u=o?16:22,A=(x,g,w)=>(c.push(...x),a.push(g[0],g[1]),f.push(...w),c.length/3-1);for(let[x,,g,w,B,v]of s){let E=v>.82?.02:.004,b=[0,.5,.86,1],r=c.length/3;b.forEach((p,y)=>{for(let I=0;I<=u;I++){let C=B+.2+(Wa-.4)*I/u,Q=1+.03*Lo(C*5+v*30)+.02*Lo(C*9),R=w*p*(y?Q:0),T=y?1:0;A([x+xr(C)*R*T,Bn+.007+E*p**4*(1+.5*Lo(C*3+v*9))+.0025*p*p*Lo(C*4+v*20),g+Lo(C)*R*T],[x,g],[v*.9,(C-B)/Wa,p])}});for(let p=0;p<b.length-1;p++)for(let y=0;y<u;y++){let I=r+p*(u+1)+y;p&&d.push(I,I+1,I+u+1),d.push(I+1,I+u+2,I+u+1)}}let i=s.filter((x,g)=>g%4===1&&x[5]<.8);i.forEach(([x,,g,w,B,v],E)=>{let b=B+3,r=x+xr(b)*w*1.05,p=g+Lo(b)*w*1.05,y=.07+.02*(v*7.3%1),I=E%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([Q,R,T,M,S],k)=>{for(let _=0;_<Q;_++){let L=B+(_+k*.37)/Q*Wa,F=y*R,D=dg(1.35,T,I),z=xr(L),N=Lo(L),P=c.length/3;for(let H=0;H<=3;H++)for(let U=-1;U<=1;U++){let G=H/3,W=M/.024*.3*y*Lo(D0*Ag(1,.12+G*.8))**.8*(H===3?.1:1)*U,q=F*Lo(D)*G+F*.22*G*G-F*.16*(1-z0(U))*Lo(D0*G);A([r+z*(F*xr(D)*G+.006)-N*W,Bn+.012+.004*k+q,p+N*(F*xr(D)*G+.006)+z*W],[x,g],[S+v*.9,U,G])}for(let H=0;H<3;H++)for(let U=0;U<2;U++){let G=P+H*3+U;d.push(G,G+1,G+3,G+1,G+4,G+3)}}}),I===1)for(let Q=0;Q<14;Q++){let R=Q*2.4,T=.004+.016*L1(Q/14),M=xr(R),S=Lo(R),k=Bn+.03+.014*(1-Q/20),_=c.length/3;A([r+M*T*.5-S*.002,Bn+.018,p+S*T*.5+M*.002],[x,g],[3,0,0]),A([r+M*T*.5+S*.002,Bn+.018,p+S*T*.5-M*.002],[x,g],[3,0,0]),A([r+M*T*1.3,k,p+S*T*1.3],[x,g],[3,0,1]),d.push(_,_+1,_+2)}});let l=new at;l.setAttribute("position",new ze(c,3)),l.setAttribute("floats",new ze(a,2)),l.setAttribute("made",new ze(f,3)),l.setIndex(d),l.computeVertexNormals();{let x=l.attributes.normal;for(let g=0;g<x.count;g++)x.getY(g)<0&&x.setXYZ(g,-x.getX(g),-x.getY(g),-x.getZ(g))}let m=new it({side:lt});m.name="water_lilies",m.customProgramCacheKey=()=>"water-lilies",m.onBeforeCompile=x=>{Object.assign(x.uniforms,{lilyLevel:t,lilyTime:n}),x.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+x.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${Bn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(Bn-.05).toFixed(3)}, floats.y), smoothstep(${Oi[0].toFixed(1)}, ${Oi[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),x.fragmentShader=`varying vec3 vLily;
`+x.fragmentShader.replace("#include <color_fragment>",pg)};let h=new Ie(l,m);return h.name="water_lilies",h.userData.pads=s.length,h.userData.flowers=i.length,l.computeBoundingSphere(),h}var T0={toward:[-.866,-.5],run:1.02};function N1(e,{level:t},n=!1){let o=n?9:14,s=[],c=[],a=[];for(let[A,,i,l,m]of F1(e).pads){let h=ug(.03,Bn-e(A,i)),x=h*T0.run;for(let[g,w,B,v,E,b]of[[-.012,-.008,1.02,1.2,0,.34],[T0.toward[0]*x,T0.toward[1]*x,.84,1.1+.35*h,h/1.33,.52*Math.exp(-h*.9)]]){let r=s.length/3,p=A+g,y=i+w,I=(C,Q,R)=>{s.push(p+xr(Q)*l*C,Bn+.0035,y+Lo(Q)*l*C),c.push(E,R)};I(0,0,b);for(let[C,Q]of[[B*.82,b],[B*v,0]])for(let R=0;R<o;R++)I(C,m+R/o*Wa,Q);for(let C=0;C<o;C++){let Q=r+1+C,R=r+1+(C+1)%o;a.push(r,R,Q,Q,R,Q+o,R,R+o,Q+o)}}}let f=new at;f.setAttribute("position",new ze(s,3)),f.setAttribute("shade",new ze(c,2)),f.setIndex(a),f.computeBoundingSphere();let d=new Ft({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:lt,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${Bn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Oi[0]*.7).toFixed(1)}, ${Oi[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),u=new Ie(f,d);return u.name="lily_shade",u.renderOrder=2,u}var pg=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var Kn=.02,L0=new j(14,0,0),Oa={c:new j(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function P1(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var qa=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function qi(e,t={},{side:n=lt,blending:o=Tf}={}){return new Ft({uniforms:{uColor:{value:new ft},uColor2:{value:new ft},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function G1({scene:e,camera:t,groundY:n,still:o=!1,lightTier:s=!1,seed:c=Math.random()*1e9|0}){let a=P1(c),f=(Y,J)=>Y+(J-Y)*a(),d=0,u=new j,A=new j;function i(Y,J,ce=.7){t.getWorldDirection(u),u.y=0,u.lengthSq()<1e-6&&u.set(0,0,-1),u.normalize();let ye=Math.atan2(u.x,u.z)+(a()-.5)*ce,Ee=f(Y,J);return new j(t.position.x+Math.sin(ye)*Ee,0,t.position.z+Math.cos(ye)*Ee)}let l=S1({scene:e,phone:s}),m=l.of("butterfly").map(Y=>({id:Y,ph:a()*10,pos:new j,vel:new j,goal:null,rest:0,h:.85,yaw:a()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),h=[],x={x0:-14,x1:38,z0:-20,z1:18},g=()=>!1;function w(Y,J,ce){for(let ye=0;ye<30;ye++){let Ee=Y?new j(Y.x+f(-ce,ce),0,Y.z+f(-ce,ce)):new j(f(x.x0,x.x1),0,f(x.z0,x.z1));if(!(Y&&Math.hypot(Ee.x-Y.x,Ee.z-Y.z)<J)&&n(Ee.x,Ee.z)>.25&&!g(Ee.x,Ee.z))return Ee}return null}let B=!1,v=!1,E=f(15,35);function b(Y){let J=m[0],ce=Y?new j(Y.x,0,Y.z):w(i(5,8,.3),0,1.5);return ce?(J.pos.set(ce.x,n(ce.x,ce.z)+J.h,ce.z),J.goal=w(ce,1,3),v=!0,!0):!1}let r=(Y,J)=>(Y[0]-J[0])**2+(Y[1]-J[1])**2+(Y[2]-J[2])**2;function p(Y,J){let ce=h.filter(ye=>ye[3]>1&&!m.some(Ee=>Ee!==Y&&Ee.perch&&r(Ee.perch,ye)<.06));return ce.length?(Y.perch=J||ce[Math.floor(a()*ce.length)],Y.sat=0,Y.stay=f(9,26),!0):!1}function y(Y,J,ce,ye){let Ee=Y.perch,_e=A.set(Ee[0]-Y.pos.x,0,Ee[2]-Y.pos.z),$e=_e.length(),Tt=Ee[1]+.012;if(Y.sat){Y.sat+=J,Y.pos.lerp(A.set(Ee[0],Tt,Ee[2]),Math.min(1,J*5));let Mt=.16+1.3*qa(-.1,.75,Math.sin(ce*.55)+.35*Math.sin(ce*1.9));Y.open+=(Mt-Y.open)*Math.min(1,J*3.2),(Y.sat>Y.stay||t.position.distanceToSquared(Y.pos)<.12)&&(Y.perch=null,Y.rest=0,Y.goal=w(Y.pos,2,6)||w()||Y.goal,Y.vel.set(0,0,.6))}else{let Mt=Math.min(1.1,.25+$e*.9),Eo=Math.atan2(_e.z,_e.x)+Math.min(1,$e)*(.8*Math.sin(ce*.9)+.5*Math.sin(ce*2.3));Y.vel.lerp(A.set(Math.cos(Eo)*Mt,0,Math.sin(Eo)*Mt),Math.min(1,J*4)),$e<.25?(Y.pos.x+=(Ee[0]-Y.pos.x)*Math.min(1,J*3.5),Y.pos.z+=(Ee[2]-Y.pos.z)*Math.min(1,J*3.5)):Y.pos.addScaledVector(Y.vel,J);let Dt=Tt+Math.min(.7,$e*.6)+.06*Math.sin(ce*3.1)*Math.min(1,$e);Y.pos.y+=(Dt-Y.pos.y)*Math.min(1,J*3),Y.vel.lengthSq()>1e-4&&$e>.12&&(Y.yaw=Math.atan2(-Y.vel.x,-Y.vel.z)),Y.open=.22+1.02*(.5+.5*Math.sin(ce*24)),$e<.02&&Math.abs(Tt-Y.pos.y)<.02&&(Y.sat=.001)}l.pose(Y.id,Y.pos.x,Y.pos.y,Y.pos.z,Y.yaw,.03*Math.sin(ce*1.3),Y.sat?.22:.1,Y.open,ye)}let I=l.of(Io).map(Y=>({id:Y,from:null,to:null,t0:0,fly:1,hold:1,ph:a()*9,yaw:0}));function C(Y){let J=Y.to||h[Math.floor(a()*h.length)],ce=null;for(let ye=0;ye<14;ye++){let Ee=h[Math.floor(a()*h.length)],_e=r(Ee,J);_e>.004&&!I.some($e=>$e.to===Ee)&&(!ce||_e<r(ce,J)&&a()<.85)&&(ce=Ee)}Y.from=J,Y.to=ce||J,Y.t0=d,Y.fly=.7+Math.sqrt(r(Y.from,Y.to))/.85,Y.hold=f(1.2,5)}function Q(){if(!h.length||o&&!R){I.forEach(Y=>l.away(Y.id));return}for(let Y of I){(!Y.to||d-Y.t0>Y.fly+Y.hold)&&C(Y);let J=Math.min(1,(d-Y.t0)/Y.fly),ce=qa(0,1,J),ye=Math.sin(J*Math.PI),Ee=d*1.7+Y.ph,_e=[0,1,2].map(Mt=>Y.to[Mt]-Y.from[Mt]),$e=J>=1,Tt=$e?.9*Math.sin(Ee*.8):0;if(J<.85&&_e[0]*_e[0]+_e[2]*_e[2]>1e-4){let Mt=Math.atan2(-_e[0],-_e[2]);Y.yaw+=Math.atan2(Math.sin(Mt-Y.yaw),Math.cos(Mt-Y.yaw))*.12}l.pose(Y.id,Y.from[0]+_e[0]*ce+.05*ye*Math.sin(Ee*3.1),Y.from[1]+_e[1]*ce+.012+ye*(.07+.05*Math.sin(Ee*2.3)),Y.from[2]+_e[2]*ce+.05*ye*Math.cos(Ee*2.7),Y.yaw+Tt,.1*ye*Math.sin(Ee*3.1),$e?.35+.08*Math.sin(Ee*4):-.12,$e?0:1)}}let R=!1;function T(Y){if(B||(B=!0,m.forEach(J=>{let ce=w();ce&&(J.pos.set(ce.x,n(ce.x,ce.z)+.85,ce.z),J.goal=w(ce,2,8))})),o&&!v){m.forEach(J=>l.away(J.id));return}if(!o&&d>=E){let J=m[Math.floor(a()*m.length)],ce=w(i(4,9,.5),0,1.5);ce&&(J.goal=ce),E=d+f(30,70)}m.forEach((J,ce)=>{if(!J.goal)return;let ye=d+J.ph,Ee=!o||J===m[0]||J.stay>1e5?1:0;if(J.perch){y(J,Y,ye,Ee);return}let _e=A.set(J.goal.x-J.pos.x,0,J.goal.z-J.pos.z),$e=_e.length();if($e<.6&&(J.rest+=Y,J.rest>f(.5,3))){if(h.length&&a()<.3&&p(J))return;J.goal=a()<.75?w(J.pos,2,7)||J.goal:w()||J.goal,J.rest=0}let Tt=Math.atan2(_e.z,_e.x)+1.1*Math.sin(ye*.9)+.6*Math.sin(ye*2.3+ce),Mt=($e<.6?.35:1.1)*(.75+.35*Math.sin(ye*3.1));if(J.vel.lerp(new j(Math.cos(Tt)*Mt,0,Math.sin(Tt)*Mt),Math.min(1,Y*3)),g(J.pos.x,J.pos.z)){let Vt=w();Vt&&(J.pos.set(Vt.x,n(Vt.x,Vt.z)+J.h,Vt.z),J.goal=w(Vt,2,8)||Vt)}else g(J.pos.x+J.vel.x*Y,J.pos.z+J.vel.z*Y)?(J.vel.multiplyScalar(-.6),J.goal=w(J.pos,2,7)||w()||J.goal):J.pos.addScaledVector(J.vel,Y);g(J.goal.x,J.goal.z)&&(J.goal=w(J.pos,2,7)||w()||J.goal);let Eo=Math.sin(ye*24)*(Math.sin(ye*.7+ce)>-.55?1:.12),Dt=n(J.pos.x,J.pos.z);!(Dt>.1)&&J.goal&&(J.goal=w(J.pos,0,4)||w()),J.pos.y+=(Math.max(Dt,.02)+J.h+.3*Math.sin(ye*.8+ce)+.08*Eo-J.pos.y)*Math.min(1,Y*4),J.vel.lengthSq()>1e-6&&(J.yaw=Math.atan2(-J.vel.x,-J.vel.z)),J.open=.22+1.02*(.5+.5*Eo),l.pose(J.id,J.pos.x,J.pos.y,J.pos.z,J.yaw,.15*Math.sin(ye*1.7),.12,J.open,Ee)})}let M=l.of(Ua).map(Y=>({id:Y,pos:new j,yaw:0,from:new j,to:new j,t0:0,hold:0})),S=null,k=f(8,18);function _(){t.getWorldDirection(u);let Y=_0.filter(({at:[J,ce]})=>{let ye=J-t.position.x,Ee=ce-t.position.z,_e=Math.hypot(ye,Ee);return _e>2&&_e<24&&(ye*u.x+Ee*u.z)/_e>.3});if(Y.length){let{at:[J,ce]}=Y[Math.floor(a()*Y.length)];return new j(J,Kn,ce)}for(let J=0;J<24;J++){let ce=i(3,16,1.1),ye=n(ce.x,ce.z);if(ye>-.25&&ye<.18)return ce.y=Math.max(ye,Kn),ce}return null}function L(Y){let J=Y||_();if(!J)return!1;let ce=a()<.6?1:2;return S={t0:d,dur:f(26,48),c:J,n:ce},M.forEach((ye,Ee)=>{ye.from.set(J.x+f(-1,1),J.y+f(.9,1.4),J.z+f(-1,1)),ye.to.copy(ye.from),ye.t0=d,ye.hold=f(.6,2),ye.pos.copy(ye.from),Ee>=ce&&l.away(ye.id)}),!0}function F(){if(!S){!o&&d>=k&&!L()&&(k=d+10);return}let Y=d-S.t0;if(Y>S.dur){S=null,M.forEach(J=>l.away(J.id)),k=d+f(14,40);return}M.forEach((J,ce)=>{if(ce>=S.n)return;let ye=(d-J.t0)/.45;if(ye>=1&&d-J.t0>.45+J.hold){J.from.copy(J.pos);let Tt=S.c;J.to.set(Tt.x+f(-2.2,2.2),0,Tt.z+f(-2.2,2.2)),J.to.y=Math.max(n(J.to.x,J.to.z),Kn)+f(.85,1.5),Y>S.dur-2&&(J.to.y+=6),J.t0=d,J.hold=f(.5,2.2)}let Ee=qa(0,1,Math.min(1,ye));J.pos.lerpVectors(J.from,J.to,Ee),J.pos.y+=.02*Math.sin(d*7+ce);let _e=J.to.clone().sub(J.from);if(_e.lengthSq()>1e-6){let Tt=Math.atan2(-_e.x,-_e.z);J.yaw+=Math.atan2(Math.sin(Tt-J.yaw),Math.cos(Tt-J.yaw))*.2}let $e=ye>0&&ye<1?Math.sin(ye*Math.PI):0;l.pose(J.id,J.pos.x,J.pos.y,J.pos.z,J.yaw,.12*Math.sin(d*2.1+ce)*(1-$e),-.3*$e,1,Math.max(0,Math.min(1,Y/.8,(S.dur-Y)/.8)))})}let D=E1({scene:e,camera:t,rand:a}),z=f(4,7),N=new To,P=new nt,H=new j(10,Kn+.4,0),U=(Y,J)=>{let ce=n(Y,J);return ce===0||ce<-.2},G=[0,1,2,3,4,5,6,7].map(Y=>[7*Math.cos(Y*Math.PI/4),7*Math.sin(Y*Math.PI/4)]),W=[10.75,15.08],q=Y=>U(Y.x,Y.z)&&Math.hypot(Y.x-W[0],Y.z-W[1])>20&&G.every(([J,ce])=>n(Y.x+J,Y.z+ce)<.05),K=Y=>[0,1,2,3,4,5,6,7].some(J=>{let ce=J*Math.PI/4;return[11,16,21].some(ye=>n(Y.x+Math.cos(ce)*ye,Y.z+Math.sin(ce)*ye)>.05)});function O(){for(let Y=0;Y<80;Y++){let J=new j(f(-40,62),Kn+.4,f(-38,48)),ce=J.distanceTo(t.position);if(N.containsPoint(J)&&ce>8&&ce<H.distanceTo(t.position)+4&&q(J)&&K(J))return J}for(let Y=0;Y<24;Y++){let J=i(12,40,.8);if(q(J))return J}return null}function X(Y){t.updateMatrixWorld(),P.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),N.setFromProjectionMatrix(P);let J=Y||O();if(!J)return!1;let ce=a()<.35?1:a()<.55?2:3,ye=[J];for(let Ee=1;Ee<ce;Ee++)ye.push(a()<.45?ye[Ee-1]:O()||ye[Ee-1]);return D.school(ye)}let oe=!1;function ee(Y){if(oe=Y,Y)for(let J of[...D.fishes,...Object.values(D.parts).flat().map(ce=>ce.mesh)])J&&(J.visible=!1)}function ae(Y){oe||(D.update(Y),!D.active&&!o&&d>=z&&(z=d+(X()?f(12,22):2)))}let te=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,$=Array.from({length:5},()=>{let Y=qi(te),J=new Ie(new Do(.13,.21),Y);return J.visible=!1,e.add(J),{l:J,m:Y,st:null}}),Z=f(4,10);function me(Y){let J=$.find(_e=>!_e.st);if(!J)return;let ce=f(0,Math.PI*2),ye=Oa.r*Math.sqrt(a()),Ee=Y||new j(Oa.c.x+Math.cos(ce)*ye,f(Oa.y0,Oa.y1),Oa.c.z+Math.sin(ce)*ye);J.st={t0:d,p0:Ee.clone(),fall:f(.55,.85),sway:f(.25,.5),per:f(1.3,2.2),ph:f(0,6),spin:f(2,5),drift:new Le(f(.15,.45),f(-.15,.15)),landed:-1},J.m.uniforms.uColor.value.set(a()<.6?"#7d9a3c":a()<.5?"#b7a640":"#a7863a"),J.l.visible=!0,J.l.position.copy(Ee)}function ue(){!o&&d>=Z&&(t.position.distanceTo(Oa.c)<70&&me(),Z=d+f(6,16)),$.forEach(Y=>{let J=Y.st;if(!J)return;let ce=d-J.t0;if(J.landed<0){let ye=J.p0.y-J.fall*ce,Ee=J.p0.x+J.drift.x*ce+J.sway*Math.sin(ce*6.283/J.per+J.ph),_e=J.p0.z+J.drift.y*ce+J.sway*.6*Math.cos(ce*6.283/J.per+J.ph),$e=n(Ee,_e)+.03;Y.l.position.set(Ee,Math.max(ye,$e),_e),Y.l.rotation.set(ce*J.spin,ce*J.spin*.7+J.ph,.9*Math.sin(ce*6.283/J.per+J.ph)),ye<=$e&&(J.landed=d,Y.l.rotation.set(-Math.PI/2+f(-.3,.3),0,f(0,6)))}else{let ye=(d-J.landed)/6;Y.m.uniforms.uAlpha.value=1-qa(.5,1,ye),ye>1&&(Y.st=null,Y.l.visible=!1,Y.m.uniforms.uAlpha.value=1)}})}let le=1.45;function pe(){let Y=[],J=[],ce=[],ye=[],Ee=[],_e=rt=>new ft(rt),$e=_e("#f3f4f2"),Tt=_e("#a4adb5"),Mt=_e("#e9bd3c"),Eo=_e("#1c1c1c");function Dt(rt,Pt,bo,Xt){return Y.push(rt[0],rt[1],rt[2]),J.push(Pt.r,Pt.g,Pt.b),ce.push(bo),ye.push(Xt[0],Xt[1],Xt[2]),Y.length/3-1}function so(rt,Pt,bo,Xt,Kt,fr,xn=12,Dr=10,r0=0){let l2=Y.length/3;for(let zr=0;zr<=Dr;zr++){let Ba=zr/Dr*Math.PI,Fn=Math.cos(Ba),Ia=Math.sin(Ba);for(let a0=0;a0<=xn;a0++){let Mf=a0/xn*Math.PI*2,s0=Ia*Math.cos(Mf),i0=Ia*Math.sin(Mf),f2=typeof fr=="function"?fr(s0,i0,Fn):fr,Qf=1-r0*Math.max(0,-Fn);Dt([s0*Xt*Qf,Pt+i0*Kt*Qf,rt+Fn*bo],f2,-9,[s0/Xt,i0/Kt,Fn/bo].map((A2,i5,u2)=>A2/Math.hypot(...u2)))}}for(let zr=0;zr<Dr;zr++)for(let Ba=0;Ba<xn;Ba++){let Fn=l2+zr*(xn+1)+Ba,Ia=Fn+xn+1;Ee.push(Fn,Ia,Fn+1,Fn+1,Ia,Ia+1)}}so(0,0,.26,.062,.06,(rt,Pt)=>Pt>.35&&Math.abs(rt)<.85?Tt:$e,12,10,.45),so(.265,.04,.06,.042,.045,(rt,Pt,bo)=>bo>.2&&Pt>.25&&Math.abs(rt)>.55&&Math.abs(rt)<.85?Eo:$e,8,6),so(.345,.03,.05,.012,.016,Mt,6,5);{let rt=Y.length/3,Pt=[0,1,0];Dt([0,.012,-.18],$e,-9,Pt),Dt([-.065,.006,-.33],$e,-9,Pt),Dt([.065,.006,-.33],$e,-9,Pt),Dt([0,.006,-.315],$e,-9,Pt),Ee.push(rt,rt+1,rt+3,rt,rt+3,rt+2)}let Vt=le/2,qo=.36,n0=rt=>rt<qo?.06+.04*rt/qo:.1-.62*(rt-qo),c2=rt=>rt<qo?-.12+.005*rt/qo:-.115-.3*(rt-qo);for(let rt of[1,-1]){let Pt=Y.length/3,bo=14;for(let Xt=0;Xt<=bo;Xt++){let Kt=.05+(Vt-.05)*Xt/bo,fr=n0(Kt),xn=c2(Kt),Dr=Math.max(0,(Kt-(Vt-.16))/.16),r0=xn+(fr-xn)*Math.pow(Dr,1.5)*.92;Dt([rt*Kt,.03,fr],$e,rt*Kt,[0,1,0]),Dt([rt*Kt,.03,r0],$e,rt*Kt,[0,1,0])}for(let Xt=0;Xt<bo;Xt++){let Kt=Pt+2*Xt;Ee.push(Kt,Kt+1,Kt+2,Kt+1,Kt+3,Kt+2)}}for(let rt=0;rt<Ee.length;rt+=3){let[Pt,bo,Xt]=[Ee[rt],Ee[rt+1],Ee[rt+2]];if(ce[Pt]===-9)continue;let Kt=Y[bo*3]-Y[Pt*3],fr=Y[bo*3+2]-Y[Pt*3+2],xn=Y[Xt*3]-Y[Pt*3],Dr=Y[Xt*3+2]-Y[Pt*3+2];fr*xn-Kt*Dr<0&&(Ee[rt+1]=Xt,Ee[rt+2]=bo)}let Tr=new at;return Tr.setAttribute("position",new ze(Y,3)),Tr.setAttribute("color",new ze(J,3)),Tr.setAttribute("span",new ze(ce,1)),Tr.setAttribute("normal",new ze(ye,3)),Tr.setIndex(Ee),Tr.boundingSphere=new Zt(new j,1),Tr}let he=`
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
    }`,Fe=pe(),ke=5,ie=new Ft({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new j(.84,.24,.485).normalize()}},vertexShader:he,fragmentShader:Te,side:lt,fog:!1}),ge=new Yt;ge.visible=!1,e.add(ge);let re=Array.from({length:ke},()=>{let Y=ie.clone(),J=new Ie(Fe,Y);return J.frustumCulled=!1,ge.add(J),{g:J,m:Y,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:a()*6.28}}),se=null,Ce=f(6,12),Se=new j,Be=new j,De=new j,ne=new j,ve=new j,Ae=new j,Me=new nt,V=new j(0,1,0),fe=new $t,be=new j(0,0,1);function Re(){t.getWorldDirection(u),u.y=0,u.lengthSq()<1e-6&&u.set(0,0,-1),u.normalize();let Y=L0.clone().sub(t.position).setY(0);Y.lengthSq()<1&&Y.copy(u),Y.normalize();let J=new j(-Y.z,0,Y.x),ce=L0.clone().addScaledVector(Y,f(80,110)).addScaledVector(J,f(-5,15)).setY(0),ye=a()<.35,Ee=L0.clone().addScaledVector(J,ye?f(2,16):f(24,34)).addScaledVector(Y,f(-8,8)).setY(0),_e=2+Math.floor(a()*(ke-2)),$e=ce.distanceTo(Ee),Tt=J.clone().multiplyScalar(.12).addScaledVector(Y,-1).normalize(),Mt=f(3.4,4.4),Eo=f(5,9);se={t0:d,n:_e,from:ce,mid:Ee,L1:$e,on:Tt,speed:Mt,hold:Eo,h0:f(12,16),h1:f(9,13),dur:Eo+3+($e+60)/Mt},re.forEach((Dt,so)=>{Dt.g.visible=so<_e,Dt.r=f(5,10),Dt.w=(a()<.75?1:-1)*f(6.5,8.5)/Dt.r,Dt.ph=f(0,6.28),Dt.y=f(-2,2),Dt.bout=d+f(0,6),Dt.boutLen=f(1.6,3.2),Dt.off=[f(-6,6),f(-6,6)]}),ge.visible=!0}function Qe(Y,J,ce){let ye=J-se.hold,Ee=.3*J+(ye<=0?0:ye<6?se.speed*ye*ye/12:se.speed*(ye-3)),_e=Ee<se.L1?se.from.clone().lerp(se.mid,Ee/se.L1):se.mid.clone().addScaledVector(se.on,Ee-se.L1),$e=Math.min(1,Ee/se.L1),Tt=se.h0+(se.h1-se.h0)*$e*$e*(3-2*$e),Mt=Y.ph+Y.w*J;return ce.set(_e.x+Y.off[0]+Y.r*Math.cos(Mt),Tt+Y.y+.8*Math.sin(J*.4+Y.ph),_e.z+Y.off[1]+Y.r*Math.sin(Mt))}function tt(){if(!se)if(!o&&d>=Ce)Re();else return;let Y=d-se.t0;if(Y>se.dur){se=null,ge.visible=!1,Ce=d+f(25,50);return}for(let J=0;J<se.n;J++){let ce=re[J];Qe(ce,Y,ce.g.position),Qe(ce,Y-.1,Se),Qe(ce,Y+.1,Be),Ae.subVectors(Be,Se).multiplyScalar(5),De.copy(Be).add(Se).addScaledVector(ce.g.position,-2).multiplyScalar(100),Me.lookAt(Ae,ve,V),ce.g.quaternion.setFromRotationMatrix(Me),ne.setFromMatrixColumn(Me,0),ce.g.quaternion.multiply(fe.setFromAxisAngle(be,-Math.atan2(De.dot(ne),9.8))),ce.g.scale.setScalar(Math.min(1.5,Math.max(1,ce.g.position.distanceTo(t.position)/90))),d>ce.bout+ce.boutLen&&(ce.bout=d+f(3,9),ce.boutLen=f(1.4,3));let ye=qa(ce.bout,ce.bout+.3,d)*(1-qa(ce.bout+ce.boutLen-.3,ce.bout+ce.boutLen,d)),Ee=(d-ce.bout)*2.6*6.283+ce.flapPh,_e=Math.sin(Ee);ce.m.uniforms.uArm.value=.13+.03*Math.sin(d*.7+J)+ye*.48*_e,ce.m.uniforms.uHand.value=-.22+ye*(.3*Math.sin(Ee-.7)-.05)}}let Ge=new Yt,et=new Ft({uniforms:{uSun:{value:new j(.84,.24,.48).normalize()}},vertexShader:"varying vec3 vN, vV; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 uSun; varying vec3 vN, vV;
      void main(){ vec3 n = normalize(vN); float f = pow(1. - abs(dot(n, vV)), 2.);
        float spec = pow(max(dot(reflect(-uSun, n), vV), 0.), 40.);
        vec3 c = mix(vec3(.18, .36, .26), vec3(.55, .78, .62), f) + vec3(1., .97, .9) * spec * 1.4;
        gl_FragColor = vec4(c, .55 + .4 * f + spec);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1}),de=new Ie(new Wt(.038,.04,.17,14,1,!1),et),He=new Ie(new Wt(.016,.038,.045,14,1,!0),et);He.position.y=.1075;let Ne=new Ie(new Wt(.015,.016,.05,12,1,!0),et);Ne.position.y=.155;let ot=new Ie(new Wt(.0135,.0125,.03,10),new it({color:"#9a7350"}));ot.position.y=.185;let Oe=new Ie(new Wt(.018,.018,.12,10),new it({color:"#e8dcc0"}));Oe.position.y=0;let mt=new Ie(new Wt(.0195,.0195,.008,10),new it({color:"#a8423a"})),ut=new Yt;ut.add(Oe,mt,de,He,Ne,ot),ut.rotation.z=Math.PI/2-.12,Ge.add(ut);let At=qi(`
    vec2 q = abs(p - .5) * 2.;
    float s = max(1. - smoothstep(.0, .08, q.y) * 1. - q.x, 0.) + max(1. - smoothstep(.0, .08, q.x) - q.y, 0.);
    o.a = clamp(s + (1. - smoothstep(.0, .35, length(q))) * .8, 0., 1.);
    o.rgb = vec3(1., .98, .9);`,{},{blending:Df}),ct=new Ie(new Do(.4,.4),At);ct.visible=!1,Ge.scale.setScalar(2.6),e.add(Ge,ct),Ge.visible=!1;let yo=0,qt=`
    vec2 q = (p - .5) * 2.; float r = length(q * vec2(1., 2.6));
    float body = 1. - smoothstep(.30, .46, r);
    o.a = body * .34 * uAlpha; o.rgb = vec3(.10, .20, .17);`,ho=`
    vec2 q = (p - .5) * 2.; float r = length(q), an = atan(q.y, q.x);
    float rr = r + .006 * sin(an * 3. + uColor2.r * 30.) + .004 * sin(an * 5. - uColor2.r * 11.);
    float crest = exp(-pow((rr - .80) / .03, 2.)), trough = exp(-pow((rr - .73) / .04, 2.));
    o.a = (crest * .15 + trough * .12) * uAlpha * (1. - smoothstep(.92, 1., r));
    o.rgb = mix(vec3(.24, .31, .35), vec3(.86, .90, .92), crest / max(crest + trough, .001));`,kr=[0,1].map(()=>{let Y=qi(ho);Y.uniforms.uColor2.value.setRGB(a(),0,0);let J=new Ie(new Do(1,1).rotateX(-Math.PI/2),Y);return J.visible=!1,e.add(J),{r:J,m:Y}}),Oo=qi(qt),wo=new Ie(new Do(2.2,2.2).rotateX(-Math.PI/2),Oo);wo.visible=!1,e.add(wo);let vn=null,lr=0,ya=f(5,10),wa=[-1e9,-1e9],Ea=[new Le,new Le];function Ai(Y){vn=Y,D.setRipples(Y)}let gs=new j(35,Kn,23);function vs(Y){if(o||(yo+=Y),o&&!Ge.userData.shown){Ge.visible=!1,ct.visible=!1,wo.visible=!1,kr.forEach(so=>{so.r.visible=!1});return}let J=yo*.004,ce=gs.x+2*Math.sin(J*6.283)+.6*Math.sin(J*17.1),ye=gs.z+1.2*Math.sin(J*12.566+.7)+.4*Math.cos(J*23.3),Ee=2*6.283*Math.cos(J*6.283),_e=1.2*12.566*Math.cos(J*12.566+.7);Ge.visible=!0;let $e=2*Math.PI/5.2,Tt=2*Math.PI/2.3,Mt=2*Math.PI/3.7;if(Ge.position.set(ce,Kn+.005+.01*Math.sin(d*$e)+.003*Math.sin(d*Tt+1),ye),Ge.rotation.set(.012*Math.sin(d*$e+1.4),Math.atan2(-_e,Ee)+.6*Math.sin(d*.05),.03*Math.sin(d*Mt+.5)),wo.visible=!0,wo.position.set(ce,Kn+.006,ye),wo.rotation.y=Ge.rotation.y,Oo.uniforms.uAlpha.value=1,d>=ya&&(lr=1-lr,wa[lr]=d,ya=d+f(7,14),Ea[lr].set(ce,ye),vn&&vn[4+lr].set(ce,ye,.5,.25)),vn)for(let so of[0,1]){let Vt=d-wa[so];Vt>4?vn[4+so].w=0:vn[4+so].z=.5+Vt}for(let so of[0,1]){let Vt=d-wa[so],qo=kr[so];if(qo.r.visible=Vt>=0&&Vt<4,qo.r.visible){let n0=.45+.42*Vt;qo.r.position.set(Ea[so].x,Kn+.005,Ea[so].y),qo.r.scale.setScalar(n0/.8*2),qo.m.uniforms.uAlpha.value=.6*Math.min(1,Vt*3)*(1-Vt/4)}}let Eo=Math.max(0,Math.sin(d*.9))**24,Dt=t.position.distanceTo(Ge.position);ct.visible=Eo>.02&&Dt<160,ct.visible&&(ct.position.copy(Ge.position).y+=.13,ct.quaternion.copy(t.quaternion),ct.scale.setScalar((.6+.4*Eo)*Math.max(1,Dt/25)),At.uniforms.uAlpha.value=Eo)}let Ln=null,xs=!1;function ba(){let Y=t.position,J=(!o||xs)&&!oe&&Y.x>6&&Y.x<39&&Y.y<9&&Math.abs(Y.z)<18;if(!Ln&&J){let ce=P1(361),ye=[];for(let _e=0;_e<(s?44:92);_e++){let $e=12+17*ce(),Tt=15*ce()-8,Mt=n($e,Tt);Mt>.2&&ye.push($e,Mt+.33,Tt)}if(!ye.length)return;let Ee=new at;Ee.setAttribute("position",new ze(ye,3)),Ee.computeBoundingSphere(),Ee.boundingSphere.radius+=2.5,Ln=new cA(Ee,new Ft({uniforms:{seconds:{value:d}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),Ln.name="meadow_seeds",e.add(Ln)}Ln&&(Ln.visible=J,Ln.material.uniforms.seconds.value=d)}function ys(Y){l.held||(l.clock.value=d%512,T(Y),Q(),F(),l.show())}function ui(Y){o||(d+=Y),ba(),ys(Y),ae(o?0:Y),ue(),tt(),vs(Y)}function di(Y,J){Y==="seeds"?(xs=!0,ba()):Y==="butterflies"?b(J&&new j(...J)):Y==="bees"?R=!0:Y==="settle"?m.forEach((ce,ye)=>{let Ee=h.filter(_e=>_e[3]>1)[ye*9+3];Ee&&(v=!0,ce.goal=new j(...Ee),ce.pos.set(Ee[0],Ee[1]+.012,Ee[2]),ce.yaw=ye*2.1,p(ce,Ee),ce.sat=.001,ce.stay=1e6,ce.pos.y=Ee[1])}):Y==="dragonflies"?L(J&&new j(...J)):Y==="fish"?X(J&&new j(...J)):Y==="leaf"?me(J&&new j(...J)):Y==="flock"?Re():Y==="bottle"&&(Ge.userData.shown=!0,J&&(yo=J[0]*250))}function bt(Y){d+=Y,ba(),ys(Y),ae(Y),ue(),tt(),vs(0)}return{update:ui,show:di,step:bt,setRipples:Ai,setQuiet:ee,setKeepOut(Y){g=Y},setPerches(Y){h=Y},insects:l,get t(){return d},leap:D,parts:{flies:m,darters:M,bees:I,fish:D.fish,leaves:$,flock:ge,bottle:Ge},get bottleAt(){return Ge.position.toArray().map(Y=>+Y.toFixed(2))}}}function F0(e,t){if(!t)return!1;let{x:n,y:o,z:s}=e.position,c=t(n,s);return c>.04&&o-c>.8&&o-c<4.4}var Cs=new j;function gg(e,t,n){let{x:o,y:s,z:c}=e;if(s<Math.max(.04,n(o,c))+.68)return!1;if(!t)return!0;let a=t.trunk;if(a&&Math.hypot(o-a.x,c-a.z)<(s>a.top-3?6.8:a.r+.35))return!1;for(let f of t.lines){let d=f.bx-f.ax,u=f.bz-f.az,A=Qt.clamp(((o-f.ax)*d+(c-f.az)*u)/(d*d+u*u||1),0,1);if(Math.hypot(o-f.ax-d*A,c-f.az-u*A)<f.r+.35)return!1}for(let{inv:f,bb:d}of t.boxes)if(Cs.copy(e).applyMatrix4(f),Cs.x>d.min.x&&Cs.x<d.max.x&&Cs.z>d.min.z&&Cs.z<d.max.z)return!1;return!0}function U1(e,t,n,o,s){if(!F0(e,t))return null;let c=e.position,a=e.getWorldDirection(new j);if(Math.abs(a.y)>.78)return null;let f=Qt.clamp(a.y*2.6,-.66,.52);a.setY(0).normalize();let d=new j(-a.z,0,a.x),u=[[-9,9,2.2],[-4,6,.82],[-1.4,4,.18],[.32,3.2,-.15],[2.45,1.7,.13],[3,-.4,.69],[1.7,-2.6,.94],[-1.6,-2.8,.51],[-3,.2,-.04],[-2.3,2.6,-.4],[.15,3.8,.03],[2.5,4.6,.88],[5.7,6.5,2.1],[13,15,4.6]],A=[[-8,.5,2.1],[-5,3.4,.85],...u.slice(2,12),[5.4,4.6,2.1],[9,1,3.8]],i=[[-6,8,1.7],[-2.3,5.2,.54],[0,3.3,-.08],[2.8,3.5,.21],[3.6,5,.91],[2.4,6.4,.69],[.15,5.6,-.4],[-2.8,5.2,.15],[-8,10,3.3]];for(let l of[u,A,i])for(let m of[o,-o]){let h=l.map(([E,b,r])=>c.clone().addScaledVector(a,b*s).addScaledVector(d,E*m*s).setY(c.y+f+r)),x=new AA(h),g=x.getLength(),w=Math.ceil(g/.22),B=!0,v=new j;for(let E=0;E<=w;E++)if(x.getPointAt(E/w,v),v.distanceTo(c)<2.25||!gg(v,n,t)){B=!1;break}if(B)return{curve:x,length:g,kind:l===i?"skim":"orbit"}}return null}function W1(e,t){let n=[],o=[],s=new j,c=l=>.6436*(l.x+1.75)-.7654*(l.z+4.387),a=-1/0;if(e.traverse(l=>{if(!l.isMesh||!l.geometry.attributes.position?.array)return;let m=l.material?.name||"";if(m===t.materials.roofPaint1||m===t.materials.roofPaint2){l.updateWorldMatrix(!0,!1);let h=l.geometry.attributes.position,x=l.matrixWorld,g=x.elements,w=g[1]===0&&g[9]===0;if(n.push({p:h,world:x,upright:w}),w)for(let B=0;B<h.count;B++)a=Math.max(a,h.getY(B)*g[5]+g[13]);else for(let B=0;B<h.count;B++)a=Math.max(a,s.fromBufferAttribute(h,B).applyMatrix4(x).y)}else m.startsWith(t.prefixes.houseChimney)&&(l.updateWorldMatrix(!0,!1),o.push(c(new pt().setFromObject(l).getCenter(s))))}),!Number.isFinite(a))return null;let f=[],d=[],u=a-.08,A=1/0,i=-1/0;for(let{p:l,world:m,upright:h}of n){let x=m.elements;for(let g=0;g<l.count;g++){if(h&&l.getY(g)*x[5]+x[13]<=u||(s.fromBufferAttribute(l,g).applyMatrix4(m),s.y<=u))continue;let w=c(s);f.push({x:s.x,y:s.y,z:s.z,a:w}),A=Math.min(A,w),i=Math.max(i,w)}}for(let l=A+.8;l<=i-.8;l+=.3){if(o.some(g=>Math.abs(g-l)<1))continue;let m=new j,h=0,x=-1/0;for(let g of f)Math.abs(g.a-l)>=.06||(m.add(g),x=Math.max(x,g.y),h++);h&&d.push(m.divideScalar(h).setY(x))}return{spots:d,yaw:Math.atan2(.7654,.6436)}}var vg=new j(.84,.24,.485).normalize(),jr=1.9,In=(e,t,n)=>e+(t-e)*n,Ct=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)},xg=`varying vec3 vN, vL, vW; varying vec2 vUv;
  void main(){ vL = position; vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,yg=`uniform vec3 uKey, uCol, uCol2; uniform int uMode; uniform float uBlink; varying vec3 vN, vL, vW; varying vec2 vUv;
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
  }`;function Yn(e,t=0,n=e){return new Ft({uniforms:{uKey:{value:vg},uCol:{value:new ft(e)},uCol2:{value:new ft(n)},uMode:{value:t},uBlink:{value:0}},vertexShader:xg,fragmentShader:yg,side:lt})}function wg(){let e=[[0,-10,0,15],[9,-12,4,25],[16,-13,11,33],[23,-14,20,37],[29,-16,30,39],[35,-18,40,40],[41,-20,50,40],[47,-22,61,39],[53,-23,73,38],[59,-24,85,35],[65,-24,97,32],[72,-23,109,28],[79,-21,121,22],[88,-18,129,15],[97,-14,133,8],[106,-9,127,0],[113,-5,113,-5]],t=[0,.065,.22,.44,.68,.86,1,.86,.68,.44,.22,.065],n=[],o=[],s=[],c=t.length;for(let f=0;f<e.length-1;f++){let d=e[f],u=e[f+1],A=u[2]-d[2],i=u[3]-d[3],l=Math.hypot(A,i);for(let m of[0,.21,.54,.82,1]){let h=d[0]+m*(u[0]-d[0]),x=d[1]+m*(u[1]-d[1]),g=Math.sin(m*Math.PI),w=Ct(6,14,f),B=(1-g)*(.75+3.5*w),v=d[2]+m*A+B*i/l,E=d[3]+m*i-B*A/l,b=Math.min(1,(f+m)/2,(16-f-m)/1.5);for(let r=0;r<c;r++){let p=t[r],y=r<=c/2,I=Math.sin(Math.PI*p),C=(y?1:-1)*5.2*Math.sqrt(I)*(1-p)**2,Q=4.4*I+C+g*(.58+w*.41)*p,R=3.2*Math.sin(h*.042)-.034*h,T=Ct(.82,1,p)*(.5-m)*(.04+.21*w),M=n.length/3;if(n.push((h+(v-h)*p+A*T)*.001,(R+b*Q)*.001,(x+(E-x)*p+i*T)*.001),o.push(f+m,p),m>0){let S=r===c-1?M-r:M+1;s.push(M-c,S-c,M,M,S-c,S)}}}}let a=new at;return a.setAttribute("position",new ze(n,3)),a.setAttribute("uv",new ze(o,2)),a.setIndex(s),a.computeVertexNormals(),a.boundingSphere=new Zt(new j,.16),a}var Eg=`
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
  }`;function bg(){let e=new Do(1,1,16,5),t=e.attributes.position,n=e.attributes.uv;for(let o=0;o<t.count;o++){let s=2*n.getX(o)-1,c=n.getY(o),a=.051+.009*Math.abs(s)-.002*Math.cos(8*Math.PI*s);t.setXYZ(o,s*(.011+.011*c),.004*s*s-.003*c*(1-c),c*a)}return e.computeVertexNormals(),e}function Bg(){let e=[],t=[],n=[];for(let s of[-1,1])for(let c=0;c<=20;c++){let a=c/20,f=Math.sqrt(1-(2*a-1)**2)*(1.22-.71*a);for(let d=0;d<=10;d++){let u=d/5-1,A=-.032+.105*a,i=u*f*.68+.21-.24*a,l=Math.max(.035*Math.sqrt(Math.max(0,1-(A/.062)**2)),.028-.021*a*a)+.0048*f*(1-u*u);e.push(s*l*Math.cos(i),l*Math.sin(i),A),t.push(a,d/10);let m=t.length/2-1;c&&d&&n.push(m-12,m-1,m,m-12,m,m-11)}}let o=new at;return o.setAttribute("position",new ze(e,3)),o.setAttribute("uv",new ze(t,2)),o.setIndex(n),o.computeVertexNormals(),o}function O1({scene:e,camera:t,groundY:n,obstacles:o,visitsAllowed:s=()=>!0,still:c=!1,seed:a=Math.random()*1e9|0}){let f=a>>>0,d=()=>{f=f+1831565813>>>0;let re=f;return re=Math.imul(re^re>>>15,re|1),re^=re+Math.imul(re^re>>>7,re|61),((re^re>>>14)>>>0)/4294967296},u=(re,se)=>re+(se-re)*d(),A="#f4b410",i="#ffe39b",l=new Yt,m=new Yt,h=new Yt,x=new Yt;l.add(m);let g=new Ie(new mr(1,28,20),Yn(A,1,i));g.scale.set(.034,.034,.062),m.add(g),m.position.set(0,.05,0),h.position.set(0,.028,-.048),m.add(h);let w=new Ie(new mr(1,24,18),Yn(A,2));w.scale.set(.028,.027,.03),h.add(w);let B=new Ie(new u0(.0095,.02,16),Yn("#e9ab88",6));B.rotation.x=-Math.PI/2,B.position.set(0,-.003,-.036),h.add(B);let v=[];for(let re of[-1,1]){let se=new Ie(new mr(.0063,18,14),Yn("#0b0908",5));se.position.set(re*.0205,.004,-.0148),h.add(se),v.push(se)}let E=new Ie(Bg(),Yn(A,7));m.add(E);let b=wg(),r=Yn(A,3),p=new vt;r.uniforms.uPose={value:p},r.vertexShader=Eg;let y=[-1,1].map(re=>{let se=new Ie(b,r);return se.position.set(re*.016,.011,-.015),se.scale.x=re,m.add(se),se});x.position.set(0,.008,.05),m.add(x),x.add(new Ie(bg(),Yn("#111",4)));let I=Yn("#a98478"),C=new Wt(.0013,.0022,1,6).translate(0,.5,0).rotateX(-Math.PI/2),Q=Yn("#2a2220"),R=[-1,1].map(re=>{let se=new Ie(new Wt(.0024,.0028,.032,6),I);se.position.set(re*.012,.016,.002),l.add(se);for(let[Ce,Se]of[[-.42,.017],[0,.02],[.42,.017],[Math.PI,.013]]){let Be=new Ie(C,I);Be.scale.set(1,1,Se),Be.position.set(0,-.0145,0),Be.rotation.set(0,Ce+re*.08,0,"YXZ");let De=new Ie(new u0(.0011,.004,5).rotateX(-Math.PI/2-.35),Q);De.position.set(0,-2e-4,-1),De.scale.set(1,1,1/Se),Be.add(De),se.add(Be)}return se});l.scale.setScalar(jr),l.visible=!1,e.add(l);function T(re,se,Ce=0){let Se=se*re,Be=Ct(-.28,.92,Ce)*re;p.set(re,Se,(-.13-.46*Ce-.17*se)*re,Be);for(let De of y)De.visible=re>.002;E.scale.x=1-.32*Ct(.04,.61,re),E.visible=re<.65}let M=null,S=[],k=0;function _(re){M={...re,p:re.c.clone()}}function L(re,se){S=re.map(Ce=>Ce.clone().setY(Ce.y+F)),k=se}let F=(.0022-.0015)*jr+3e-4;function D(re){let se=M.bins.reduce((Se,Be)=>Math.abs(Be.a-re)<Math.abs(Se.a-re)?Be:Se,M.bins[0]),Ce=Math.max(...M.bins.filter(Se=>Math.abs(Se.a-se.a)<=.07).map(Se=>Se.y));return M.c.clone().addScaledVector(M.along,se.a).addScaledVector(M.front,se.f).setY(Ce+F)}let z=()=>{let re=M.bins.map(se=>se.a);return[Math.min(...re)+.15,Math.max(...re)-.15]},N=0,P="away",H={},U=u(18,35),G=!1,W=new j,q=new j,K=(re,se,Ce,Se,Be)=>Be.set(0,0,0).addScaledVector(re,(1-Se)*(1-Se)).addScaledVector(se,2*Se*(1-Se)).addScaledVector(Ce,Se*Se),O=()=>Math.atan2(-M.front.x,-M.front.z);function X(re,se,Ce,Se,Be){let De=se.clone().lerp(re,.45);De.y=Math.max(se.y,re.y)+1,P="in",H={t0:N,fromYaw:H.yaw,look:H.look,tilt:H.tilt,dur:Be,from:re.clone(),ctrl:De,spot:se,yaw:Ce,where:Se,crouch:Se==="roof"?.22:0},l.visible=!0}function oe(){if(!M)return!1;let[re,se]=z(),Ce=D(u(re,se)),Se=M.front.clone().applyAxisAngle(new j(0,1,0),u(-1.2,1.2)),Be=Ce.clone().addScaledVector(Se,u(14,20));return Be.y+=u(3,6),X(Be,Ce,O()+u(-.6,.6),"bench",u(2.6,3.4)),!0}function ee(re,se,Ce){P="perch",H={t0:N,dur:Ce==="roof"?u(120,240):u(9,16),spot:re.clone(),yaw:se,where:Ce,hop:null,nextAct:N+u(.4,1),look:0,lookTo:0,tailK:0,tilt:0,tiltTo:0}}function ae(){let re=S[Math.floor(d()*S.length)].clone();X(H.spot,re,k+(d()<.5?0:Math.PI)+u(-.4,.4),"roof",u(2.4,3))}function te(){let re=H.spot.clone().sub(t.position).setY(0).normalize().applyAxisAngle(new j(0,1,0),u(-.8,.8)),se=H.spot.clone().addScaledVector(re,u(24,32));se.y+=u(5,9);let Ce=H.spot.clone().lerp(se,.35);Ce.y=H.spot.y+.6,P="out",H={t0:N,fromYaw:H.yaw,look:H.look,tilt:H.tilt,dur:u(2.8,3.6),from:H.spot.clone(),ctrl:Ce,to:se,crouch:.22}}function $(re){let se=re/H.crouch;m.rotation.z=0;let Se=Math.atan2(H.from.x-H.ctrl.x,H.from.z-H.ctrl.z)-H.fromYaw;l.rotation.y=H.fromYaw+Math.atan2(Math.sin(Se),Math.cos(Se))*Ct(0,1,se),l.position.copy(H.from);for(let Be of R)Be.visible=!0;l.position.y-=.02*Math.sin(se*Math.PI),m.rotation.set(.42-.35*se,0,0),h.rotation.set(-.38*(1-se),H.look*(1-se),H.tilt*(1-se)),x.rotation.set(-.05+.1*se,0,0),T(.55*se,.65*se)}function Z(re,se,Ce,Se){let Be=(re+.12)%.62,De=re*Math.PI*2*5/.62+.82,ne=Ct(0,.12,Be)*(1-Ct(.414,.55,Be)),ve=H.crouch?1-Ct(0,.065,re):0,Ae=Se?Ct(.825,.91,se):0,Me=Se?Ct(.94,1,se):0,V=(re-.825*H.dur)*30,fe=In(In(Math.sin(De),.65,ve),.56+.43*Math.sin(V),Ae),be=In(Math.cos(De),.43*Math.cos(V),Ae)*(1-ve),Re=In(In(ne,.55,ve),1,Ae)*(1-Me),Qe=P==="visit"?Ct(.18,.235,se)*(1-Ct(.28,.335,se)):0;T(In(Re,.94,Qe),In(fe,.21,Qe),be*(1-Qe));let tt=.05*Math.sin(2*Math.PI*Be/.62-.78);if(l.position.y+=tt*(1-Ae)*Ct(0,.1,re),Ce.lengthSq()>1e-10&&(l.rotation.y=Math.atan2(-Ce.x,-Ce.z)),Ae){let et=H.yaw-l.rotation.y;l.rotation.y+=Math.atan2(Math.sin(et),Math.cos(et))*Ct(.845,.984,se)}let Ge=In(.05-.13*(1-ne),.86-.44*Me,Ae);m.rotation.set(Ge,0,0),x.rotation.set(In(.05,.33-.38*Me,Ae),0,0),x.scale.x=1+.43*Ae*(1-Me);for(let et of R)et.visible=Se&&se>.902;h.rotation.set((-.65+.27*Me)*Ae,0,0)}let me=7,ue=0,le=new j,pe=new j,he=new j;function Te(){let re=U1(t,n,o,d()<.5?1:-1,u(.93,1.13));return re?(P="visit",H={...re,t0:N,dur:re.length/u(4.7,5.7),dodge:0},l.visible=!0,!0):!1}function Fe(re,se){let Ce=Math.min(1,re/H.dur),Se=H.curve,Be=Ce+.034*Math.sin(4*Math.PI*Ce);Se.getPointAt(Be,l.position),Se.getPointAt(Math.max(0,Be-.018),le),Se.getPointAt(Math.min(1,Be+.018),pe),q.subVectors(pe,le).normalize(),le.subVectors(l.position,le).normalize(),pe.sub(l.position).normalize();let De=Qt.clamp(2.3*(le.z*pe.x-le.x*pe.z),-.8,.8),ne=Math.hypot(t.position.x-l.position.x,t.position.z-l.position.z),ve=(1-Ct(.9,2.3,ne))*Math.max(0,t.position.y+1.7-l.position.y);H.dodge+=(Math.min(2.6,ve)-H.dodge)*(1-Math.exp(-se*9)),l.position.y+=H.dodge,Z(re,Ce,q,!1);let Ae=De*Ct(0,.08,Ce)*(1-Ct(.88,1,Ce));m.rotation.z=Ae,m.rotation.x+=Math.asin(Qt.clamp(q.y,-.65,.65))*.81,x.rotation.y=.27*Ae,x.scale.x=1+.42*Math.abs(Ae);let Me=(1-Ct(3,6,ne))*Ct(0,.7,re);he.subVectors(t.position,l.position).normalize(),h.rotation.y=.76*Me*(q.z*he.x-q.x*he.z),h.rotation.z=-Ae*.71,h.rotation.x=-.22*q.y+Me*.33*he.y,l.scale.setScalar(jr*Ct(0,.075,Ce)*(1-Ct(.9,1,Ce))),Ce>=1&&(l.visible=!1,l.scale.setScalar(jr),P="away",U=N+u(8,17),me=N+u(50,90))}function ke(re){if(c||(N+=re),c&&!G){l.visible=!1;return}if(P==="away"){if(!c&&M&&N>=me&&N>=ue&&s()&&(ue=N+3,Te())){Fe(0,0);return}!c&&N>=U&&!oe()&&(U=N+10);return}let se=N-H.t0,Ce=(se+.13*Math.sin(.83*se))%4.7,Se=P==="perch"?Ct(2.33,2.4,Ce)*(1-Ct(2.4,2.51,Ce)):0;w.material.uniforms.uBlink.value=Se;for(let Be of v)Be.scale.y=1-.85*Se;if(P==="visit"){Fe(se,re);return}if(P==="in"){if(se<H.crouch){$(se);return}let Be=Math.min(1,(se-H.crouch)/H.dur),De=1-Math.pow(1-Be,1.6);K(H.from,H.ctrl,H.spot,De,W),K(H.from,H.ctrl,H.spot,Math.min(1,De+.02),q),q.sub(W),l.position.copy(W),Z(se-H.crouch,Be,q,!0),Be>=1&&ee(H.spot,H.yaw,H.where);return}if(P==="perch"){if(x.scale.x=1,R.forEach(Ae=>{Ae.visible=!0}),N>=H.nextAct){let Ae=d();if(Ae<.45)H.lookTo=u(-1,1);else if(Ae<.62)H.tiltTo=u(-.45,.45);else if(Ae<.85&&!H.hop)if(H.where==="bench"){let Me=H.spot.clone().sub(M.c).dot(M.along)+u(.1,.22)*(d()<.5?-1:1),[V,fe]=z();Me>V&&Me<fe&&(H.hop={t0:N,from:H.spot.clone(),to:D(Me),turn:d()<.3?Math.PI*(d()<.5?1:-1)*.5:0})}else H.hop={t0:N,from:H.spot.clone(),to:H.spot.clone(),turn:Math.PI*(d()<.5?1:-1)*u(.3,1)};else H.tailK=1;H.nextAct=N+u(.35,1.4)}H.look+=(H.lookTo-H.look)*Math.min(1,re*14),H.tilt+=(H.tiltTo-H.tilt)*Math.min(1,re*10),H.tailK=Math.max(0,H.tailK-re*5);let Be=0,De=0;if(H.hop){let Ae=(N-H.hop.t0)/.24;Ae>=1?(H.spot.copy(H.hop.to),H.yaw+=H.hop.turn,H.hop=null):(l.position.lerpVectors(H.hop.from,H.hop.to,Ae),Be=.05*Math.sin(Ae*Math.PI),De=.35*Math.sin(Ae*Math.PI),l.rotation.y=H.yaw+H.hop.turn*Ae)}if(H.hop||(l.position.copy(H.spot),l.rotation.y=H.yaw),l.position.y+=Be,m.position.y=.05+.003*Math.sin(N*2.2),T(De,.3*De),m.rotation.set(.42+.03*Math.sin(N*2.2),0,0),h.rotation.set(-.38+.05*Math.sin(N*1.3),H.look,H.tilt),x.rotation.set(-.05-.45*Math.sin(H.tailK*Math.PI),0,0),!H.hop){let Ae=se%8.4,Me=(tt,Ge)=>1-Ct(0,Ge,Math.abs(Ae-tt)),V=Me(1.28,.19)+.81*Me(1.69,.16),fe=Ct(1.9,2.24,Ae)*(1-Ct(3.23,3.61,Ae)),be=Me(5.28,.45),Re=fe*(1-Ct(3,14,t.position.distanceTo(H.spot)));he.subVectors(t.position,l.position).normalize();let Qe=Math.atan2(-he.x,-he.z)-H.yaw;m.rotation.x-=.91*V,m.position.y-=.01*V,h.rotation.x-=.36*V,h.rotation.y=In(h.rotation.y,Qt.clamp(Math.atan2(Math.sin(Qe),Math.cos(Qe)),-1,1),Re),h.rotation.z+=.32*fe,x.rotation.x-=.31*V,m.rotation.z=.095*be*Math.sin(Ae*41),be&&T(be*(.27+.095*Math.sin(Ae*38)),.44)}let ne=t.position.distanceTo(H.spot)<(H.where==="roof"?9:3.2),ve=H.where==="roof"&&se>14&&N>me&&s()&&F0(t,n);!c&&!H.hop&&(se>H.dur||ne||ve)&&(H.where==="bench"&&S.length?ae():te());return}if(P==="out"){if(se<H.crouch){$(se);return}let Be=Math.min(1,(se-H.crouch)/H.dur),De=Math.pow(Be,1.3);K(H.from,H.ctrl,H.to,De,W),K(H.from,H.ctrl,H.to,Math.min(1,De+.02),q),q.sub(W),l.position.copy(W),Z(se-H.crouch,Be,q,!1),l.scale.setScalar(jr*Math.min(1,(1-Be)*6)),Be>=1&&(P="away",l.visible=!1,l.scale.setScalar(jr),U=N+u(45,110),ue=N+5)}}function ie(re="perch",se=0){if(G=!0,l.visible=!0,l.scale.setScalar(jr),re==="visit")return Te()?(H.t0=N-se*H.dur,ke(0),!0):(l.visible=!1,P="away",!1);M&&(re==="in"?(oe(),H.t0=N-se*H.dur):re==="roof"&&S.length?(ee(S[Math.floor(S.length/2)],k,"roof"),H.dur=1e9):re==="toroof"?(ee(D(0),O()-.5,"bench"),ae(),H.t0=N-se*(H.dur+H.crouch)):(ee(D(0),O()-.5,"bench"),H.dur=1e9),ke(0))}function ge(re){N+=re,ke(0)}return{update:ke,show:ie,step:ge,setPerch:_,setRoof:L,root:l,get state(){return P},get where(){return P==="away"?void 0:H.where||H.kind},get roofSpots(){return S}}}var q1=`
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
`;function Vi(e,t){let[n,o]=t.transition,s=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*s*s*(3-2*s))}function Ig(e,t,n){let o=n.originalGround,s=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),c=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),a=Math.min(o.N-2,Math.floor(s)),f=Math.min(o.N-2,Math.floor(c)),d=s-a,u=c-f,A=o.h[f*o.N+a],i=o.h[f*o.N+a+1],l=o.h[(f+1)*o.N+a],m=o.h[(f+1)*o.N+a+1];return(A+(i-A)*d)*(1-u)+(l+(m-l)*d)*u}function V1(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[c,a]of Object.entries(n.offsets)){let f=e.getObjectByName(c);if(!f)throw Error("Missing grounded landmark: "+c);let d=new t.Vector3(0,a,0);if(f.parent){let u=f.parent.matrixWorld.clone().invert();d.applyMatrix3(new t.Matrix3().setFromMatrix4(u))}f.position.add(d),c==="WEB_HM_tree_og"&&f.traverse(u=>{if(u.isMesh)for(let A of["_broot","_sroot","_leaf_pivot"]){let i=u.geometry.attributes[A];if(i){for(let l=0;l<i.count;l++)i.setY(l,i.getY(l)+a);i.needsUpdate=!0}}})}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let s=new t.Vector3;o.traverse(c=>{if(!c.isMesh)return;let a=c.material.name==="WEB_island_mat",f=c.matrixWorld.clone().invert(),d=c.geometry.attributes.position;for(let u=0;u<d.count;u++){if(s.fromBufferAttribute(d,u).applyMatrix4(c.matrixWorld),a)s.y=Vi(s.y,n);else{let A=Ig(s.x,s.z,n);s.y+=Vi(A,n)-A}s.applyMatrix4(f),d.setXYZ(u,s.x,s.y,s.z)}d.needsUpdate=!0,a&&c.geometry.computeVertexNormals(),c.geometry.computeBoundingBox(),c.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function K1(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let n=366,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function s(f,d,u,A,i,l){t.beginPath(),t.moveTo(f,d),t.lineTo(u,A),t.lineWidth=i,t.strokeStyle=l,t.stroke()}function c(f,d,u,A,i){let l=Math.hypot(u-f,A-d),m=(o()-.5)*i*.79;t.save(),t.translate(f,d),t.rotate(Math.atan2(A-d,u-f));let h=g=>m*4*g*(1-g),x=47+o()*24;for(let g of[-1,1]){let w=g<0?1.21:.85,B=i*(.84+.26*o()),v=r=>B*Math.pow(Math.sin(Math.PI*r),.69)*(1.19-.46*r);t.beginPath(),t.moveTo(0,0);for(let r=1;r<=20;r++){let p=r/20;t.lineTo(p*l,h(p)+g*v(p)*(r%2?.91+o()*.075:1))}t.quadraticCurveTo(l*.5,m*2,-1,0);let E=t.createLinearGradient(0,0,l,0),b=(r,p,y)=>"rgb("+x*w*r+","+x*w*p+","+x*w*y+")";E.addColorStop(0,b(1.34,1.96,1.05)),E.addColorStop(.56,b(1.9,2.36,1.09)),E.addColorStop(1,b(2.55,2.78,1.23)),t.fillStyle=E,t.fill(),t.save(),t.clip();for(let r=0;r<17;r++){let p=o()*.8,y=g*i*o()*.8;s(p*l,h(p)+y,(p+.25)*l,h(p+.25)+y+g*i*.4,.8+o()*5,r%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let r=1;r<5;r++){let p=r*.15;t.beginPath(),t.moveTo(p*l,h(p)),t.quadraticCurveTo((p+.073)*l,h(p)+g*v(p)*.65,(p+.26)*l,h(p+.26)+g*v(p+.26)),t.lineWidth=.93,t.strokeStyle=g>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(l*.5,m*2,l*.88,h(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let f=0;f<16;f++){t.save(),t.translate(f%4*192,Math.floor(f/4)*192);let d=(o()-.5)*29,u=f%3===0?2:3,A=i=>96+d*Math.sin((186-i)*.018);for(let i=186;i>83;i-=4)s(A(i),i,A(i-4),i-4,2.9,"#826533");for(let i=0;i<u;i++)for(let l of[-1,1]){let m=163-65*i/(u-1)-o()*16;c(A(m),m,96+l*(70+o()*14-10*i),m-18-o()*30-10*i,15+o()*8)}c(A(87),87,67+o()*58,7+o()*9,18+o()*8),t.restore()}let a=new yi(e);return a.anisotropy=2,a.flipY=!1,a.colorSpace=mo,a.userData.bled=!0,a}var Y1=`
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
`;var{sin:Va,cos:Ka,PI:H0,abs:j1,max:Ss,sqrt:J1}=Math,Cg=2*H0,N0=(e,t=.04)=>.5*(e+J1(e*e+t));function Ki({lobes:e,deep:t,lean:n=0,off:o,big:s}){let c=s?[0,1,2,3].map(a=>{let f=e[0]+a*1.62+.5*Va(e[1]+a*2),d=a?.16+.34*j1(Va(e[2]+a*1.7)):.93,u=J1(1-d*d);return[u*Ka(f),d,u*Va(f),(a?.84:.93)+.08*Va(e[1]*3+a*2.3)]}):[];return(a,f)=>{let d=Ka(f),u=Va(f),A=s?.86:.92,i=Ss(0,d)**A,l=1+t[0]*.7*Ka(2*a+e[0])+.5*t[1]*Ka(3*a+e[1]+u)+(s?t[2]*.5*Ka(5*a+e[2]+2*u):0),m=i*Ka(a)*l+o[0]*.6*Ss(0,u)*(1-Ss(0,u)**3),h=Math.sign(u)*j1(u)**A,x=i*Va(a)*l+o[1]*.6*Ss(0,u)*(1-Ss(0,u)**3);for(let[g,w,B,v]of c){let E=N0(m*g+h*w+x*B-v)*.8;m-=g*E,h-=w*E,x-=B*E}return[m,h*(1+n*m*.55),x]}}function Yi(e,t,n,o,s,c,a=1){let f=(A,i,l)=>s(...e(A,i),l);for(let A=0;A<n;A++)for(let i=0;i<t;i++)f((i+A%2*.5)/t*Cg,-.34+(H0/2+.34)*(A/n)**a,A);f(0,H0/2,n);for(let A=0;A+1<n;A++)for(let i=0;i<t;i++){let l=(i+1)%t,m=o+A*t;A%2?c.push(m+i,m+t+i,m+t+l,m+i,m+t+l,m+l):c.push(m+i,m+t+i,m+l,m+l,m+t+i,m+t+l)}let d=o+(n-1)*t,u=o+n*t;for(let A=0;A<t;A++)c.push(d+A,u,d+(A+1)%t)}var Ya=`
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
`;var Sg=(e,t,n)=>Math.max(t,Math.min(n,e)),ji=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function X1(e,t,n,o,[s,c,a],f,d,u){let A=Math.max(s,a),i=A>.23?26:A>.1?16:8,l=A>.23?9:A>.1?6:4,m=[];for(let g=0;g<6;g++){let w=It*(g+.7*ji(d,g))/5,B=g===5?.95:.08+.5*ji(d,g+11),v=Math.sqrt(1-B*B);m.push([xe(v*Math.cos(w),B,v*Math.sin(w)),g===5?.76+.1*ji(d,31):.74+.16*ji(d,g+23)+.36*(B-.08)])}let h=xe(0,0,0);return{start:e.grid(l,i,(g,w)=>{let B=-g*It,v=-.52+w*(Math.PI/2+.52);h.set(Math.cos(v)*Math.cos(B),Math.sin(v),Math.cos(v)*Math.sin(B)),h.multiplyScalar(1+.045*Math.sin(2*B+d)+.03*Math.sin(3*B+2.3*d));for(let[b,r]of m)h.addScaledVector(b,-.86*N0(h.dot(b)-r,.024));let E=xe(t+h.x*s,n+h.y*c,o+h.z*a);e.point(E,f,.58+.42*Sg(u(E)/(.05+.24*A),0,1))}),cols:i,rows:l}}function $1(e,t){let n=e.attributes.normal,o=xe(0,0,0),s=xe(0,0,0),c=a=>{o.set(0,0,0);for(let f of a)o.add(s.fromBufferAttribute(n,f));o.normalize();for(let f of a)n.setXYZ(f,o.x,o.y,o.z)};for(let{start:a,cols:f,rows:d}of t){for(let u=0;u<d;u++)c([a+u*(f+1),a+u*(f+1)+f]);c(Array.from({length:f+1},(u,A)=>a+d*(f+1)+A))}}var Z1=yn+`varying float vStone; uniform float bankTime;
`+Ya,eu=e=>`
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
  }`,tu=`
  if(vStone>.5){
    vec3 sn=normalize(vSceneNormal);
    float sun=sceneFacing(sn,sceneKey)*sceneVisibility;

    outgoingLight*=mix(vec3(.70,.76,.90),vec3(1.26,1.15,.98),smoothstep(.06,.72,.74*sun+.34*max(sn.y,0.)));
  }`;function ou(e,t,n,o,s){let c=Pr(),a=[],f=661,d=()=>(f=f*16807%2147483647)/2147483647,u=(g,w)=>t(e.x+g,e.z+w);function A(g,w,B){let v=u(g,w)-B*.18,E=[11377027,8685185,7240060,12431511,7895157,9668989],b=B*(.8+.6*d()),r=E[Math.floor(d()*6)];a.push(X1(c,g,v,w,[B*1.15,B*.76,b],r,a.length,p=>p.y-u(p.x,p.z)))}for(let g of[-1,1]){for(let w=0;w<72;w++){let B=g*(.54+d()**.65*4.3),v=1.55+d()*2.2-.07*B*B,E=(.045+d()**3*.42)*Math.min(1,Math.abs(B)*.68),b=u(v,B)-n;w%3===0&&b<.05&&b>-.22&&A(v,B,E)}f=g<0?1887925979:1140348009}for(let g=0;g<48;g++){let w=-1.5+d()*3.6,B=(d()-.5)*1.6,v=.024+d()*.052;(w>-.45||B>.06)&&w>1.6&&u(w,B)-n<.05&&A(w,B,v)}let i=c.finish("East bank");$1(i.geometry,a),i.position.set(e.x,0,e.z);let l=i.material;o(l);let m=l.onBeforeCompile,h=l.customProgramCacheKey.bind(l),x=new Float32Array(i.geometry.attributes.position.count);return a.forEach(({start:g,cols:w,rows:B},v)=>x.fill(-1-v/256,g,g+(B+1)*(w+1))),i.geometry.setAttribute("laid",new Ue(x,1)),l.onBeforeCompile=(g,w)=>{m.call(l,g,w),g.uniforms.bankTime=s,g.uniforms.uGardenBrush=Ao(),g.fragmentShader=g.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
      ${eu(n)}`),g.fragmentShader=Z1+g.fragmentShader,g.fragmentShader=g.fragmentShader.replace("#include <opaque_fragment>",`
      ${tu}
      float haze=smoothstep(32.,78.,distance(cameraPosition,vSceneWorld));
      outgoingLight=mix(outgoingLight,min(outgoingLight,vStone>.5?vec3(.150,.134,.130):vec3(.32,.33,.19)),haze);
      #include <opaque_fragment>`),g.vertexShader=`attribute float laid; varying float vStone;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vStone=max(0.,-laid);
      `)},l.customProgramCacheKey=()=>h()+"-stones",i}var Mg=`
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
`,Yo={f:-1.21,r:-.865,halfF:.568,halfR:.824};function nu(e,t,n,o){let s=Pr({lod:!0}),{sin:c,cos:a,hypot:f}=Math,d=(D,z)=>t(e.x+D,e.z+z),u=[-1.435,-.37],A=[-.94,-.3],i=(D,z)=>d(D,z)+.024+.004*c(25*D+10*z)+.005*c(16*z-9*D)+.003*a(39*z+D);function l(D,z){let N=Yo.f+Yo.halfF*(2*z-1)+.03*(2*D-1)+.014*c(D*13+z*4),P=Yo.r+Yo.halfR*(2*D-1)-.03*(2*z-1)+.012*c(17*z+D*3);return xe(N,i(N,P),P)}let m=[];s.grid(24,36,(D,z)=>{let N=l(D,z),P=N.x,H=N.z,U=(W,q,K)=>Math.max(0,Math.min(1,(K-f(P-W,H-q))/(.39*K))),G=.48*U(...u,.29)+.54*U(...A,.117)+.47*U(n.kit.f,n.kit.r-.095,.37)+.6*U(-1.405,-.89,.187);s.point(N,16048049,(1-G)*(.91+.07*c(24*P+H*12)+.04*c(22*H-5*P))),m.push(D,z)});for(let D of[0,1])for(let z=0;z<49;z++){let N=l((z+.5)/49,D),P=(2*D-1)*(.043+.013*c(z*17));s.grid(2,1,(H,U)=>{let G=N.x+U*P,W=N.z+(H-.5)*.017+.01*c(z)*U;s.point(xe(G,i(G,W)-.012*U,W),z%3?14796439:12878945,1-.23*U)})}function h(D,z){let N=-.103+.62*D+.017*c(z*5.2+D*3),P=(z-.5)*4.14+.053*a(D*12),H=Math.max(0,Math.abs(P)-1.57),U=.008*c(25*D+z*4)+.004*a(53*D-z*9),G=.253+.117*N*N+U,W=.272+.148*N*N+U,q=c(Math.max(-1.57,Math.min(1.57,P)))*(G+.034*H),K=n.log.axisY+W*a(P)+N*Math.tan(n.log.pitch);return xe(q,K,N)}let x=[],g=s.grid(36,32,(D,z,N,P)=>{let H=Math.min(P,36-P),U=Math.min(N,32-N),G=H===2||U===2?16771253:H===4?14722638:U<2||H<2?3761253:5344144;s.point(h(D,z),G,.81+.18*a((z-.5)*4.14)+.096*c(D*25+4*z)+.048*a(D*76))});for(let D=0;D<=36;D++)for(let z=0;z<=32;z++)x[g+D*33+z]=[z/32-3,D/36];for(let D of[0,1])for(let z=0;z<30;z++){let N=h((z+.5)/30,D);s.grid(2,1,(P,H)=>{s.point(N.clone().add(xe(.008*H*a(z),-H*(.041+.01*c(z*5)),.012*(P-.5)+.008*c(z)*H)),z%3?15125917:8432293,.88-.2*H)})}let[w,B]=u,v=i(w,B),E=(d(w+.18,B)-d(w-.18,B))/.36,b=(d(w,B+.18)-d(w,B-.18))/.36;function r(D,z,N){let P=z*a(D),H=z*1.065*c(D);return xe(w+P,v+N+P*E+H*b,B+H)}s.grid(16,40,(D,z,N,P)=>{let H=It*D,U=.233*z*(1+.029*c(3*H)+.016*a(5*H)),G=.016+z*z*(.023+.019*c(2*H+.6)+.017*c(H*3));s.point(r(H,U,G),P===16?13080658:15779444,(P%2?.84:1)*(.88+.08*c(11*H)+.13*z)),x[s.mark().vertex-1]=[.233*z-9,1.2*D]});let p=[[.119,.019],[.12,.032],[.116,.064],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],y=0;s.grid(p.length-1,36,(D,z,N,P)=>{let[H,U]=p[P],G=-It*D;!N&&P&&(y+=f(H-p[P-1][0],U-p[P-1][1]));let W=s.point(r(G,H*(1+.027*c(3*G)),U+.003*a(2*G)),P===1||P===2?9913399:15251816,.89+.085*c(G*19)+.08*a(G*5)+.1*z);P>2&&(x[W]=[y-8.7,1.2*D])});for(let D of[-1,1])s.grid(7,2,(z,N)=>{let P=2.53+D*N*.42;s.point(r(P,.115+.021*(z-.5)+.062*N,.061-.017*N+.009*c(5*N)),11227201,.9+.17*c(N*4))});let[I,C]=A,Q=i(I,C)-.003,R=[[.046,0],[.054,.009],[.06,.108],[.062,.111],[.061,.116],[.056,.116],[.055,.094],[.052,.091],[0,.091]];s.grid(R.length-1,24,(D,z,N,P)=>{let[H,U]=R[P],G=-It*D;s.point(xe(I+H*a(G),Q+U,C+H*c(G)),P>=7?9783584:P>=3&&P<=5?3431268:16773072,P<7?.94+.13*a(G)+.06*c(G):.72+.3*a(G))}),s.grid(12,7,(D,z)=>{let N=z*3.6-.24,P=D*It,H=.037+.009*a(P);s.point(xe(I+.009*c(P),Q+.057+H*a(N),C+.054+H*c(N)),16771013,.86+.16*a(P))}),Qg(s,n),Rg(s,n.kit,i,x);let T=-1.405,M=-.89;kg(s,T,i(T,M)-.003,M);let S=s.finish("Tea on the fishing bank");S.position.set(e.x,0,e.z),S.castShadow=!0;let k=new Float32Array(S.geometry.attributes.position.count*2).fill(-1);k.set(m),x.forEach((D,z)=>k.set(D,2*z)),S.geometry.setAttribute("blanket",new Ue(k,2));let _=S.material;o(_);let L=_.onBeforeCompile,F=_.customProgramCacheKey.bind(_);return _.onBeforeCompile=(D,z)=>{L.call(_,D,z),D.uniforms.uTimber=Bo(),D.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket;
`+D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket;`),D.fragmentShader=`varying vec2 vBlanket;
`+Ko+Mg+D.fragmentShader.replace("#include <color_fragment>",`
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
      }`)},_.customProgramCacheKey=()=>F()+"-blanket",S}function Qg(e,{net:t,log:n}){let{sin:o,cos:s}=Math,c=xe(s(t.up),o(t.up),0),a=xe(0,o(n.pitch),s(n.pitch));a.addScaledVector(c,-a.dot(c)).normalize();let f=c.clone().cross(a),d=xe(t.butt.f,t.butt.y,t.butt.r),u=l=>d.clone().addScaledVector(c,l);e.tube(d,u(t.handle+.045),.017,.012,9791547),e.tube(d,u(.23),.021,.02,6636586);for(let l of[.01,.215,.87,.925,.952])e.tube(u(l),u(l+.012),.022,.022,14265703);let A=t.hoop*.5,i=u(t.handle+A);e.grid(48,8,(l,m,h,x)=>{let g=It*m,w=It*l,B=A+.014*s(w),v=i.clone().addScaledVector(c,B*s(g)).addScaledVector(a,B*o(g)).addScaledVector(f,.014*o(w));e.point(v,x%4===0?15057795:10843200,.87+.21*o(w)+.08*s(3*w))});for(let l of[-1,1])for(let m=0;m<14;m++){let h=(m-6.5)/7,x=Math.sqrt(1-h*h);e.grid(16,1,(g,w)=>{let B=(2*w-1)*x,v=h+(g-.5)*.014,E=.218*(1-B*B-h*h),b=i.clone().addScaledVector(c,A*.7071*(B+v)).addScaledVector(a,A*.7071*(B-v)*l);b.y-=E,e.point(b,l===1?12098153:8874570,.94-.9*E)})}}function Rg(e,t,n,o){let{sin:s,cos:c}=Math,a=t.yaw+.27,f=t.f+.012,d=t.r-.095,u=n(f,d),A=(g,w,B)=>{let v=g*c(a)-B*s(a),E=g*s(a)+B*c(a);return xe(f+v,u+w+v*Math.tan(t.tiltF)+E*Math.tan(t.tiltR),d+E)},i=0;function l(g,w,B,v,E,b,r,p=0){let y=[],I=[v,E,b],C=I.indexOf(Math.max(v,E,b)),Q=r!==m&&++i;for(let R of[-.5,.5])for(let T of[-.5,.5])for(let M of[-.5,.5])y.push(A(g+R*v*c(p)-T*E*s(p),w+T*E*c(p)+R*v*s(p),B+M*b));for(let[R,T,M,S,k]of[[0,1,2,3,.82],[4,6,5,7,1],[0,2,4,6,.86],[1,5,3,7,1.05],[2,3,6,7,1.19],[0,4,1,5,.64]])e.face(...[R,T,M,S].map(_=>{let L=e.point(y[_],r,k),F=[_&4?.5:-.5,_&2?.5:-.5,_&1?.5:-.5].map((D,z)=>D*I[z]);return Q&&(o[L]=[F[C]-20-i*.37%5,F[0]+F[1]+F[2]-F[C]+i*.119]),L}))}let m=13542229,h=9852985,x=14064221;l(0,.078,0,.302,.16,.51,7357482),l(0,.164,0,.296,.013,.494,5321250);for(let g of[-1,1]){for(let w=0;w<3;w++)l(.15*g,.038+w*.07,0,.022,.068,.52,[9918519,11627583,11100219][w]);l(.15*g,.217,0,.025,.012,.524,x),l(0,.114,.255*g,.3,.212,.023,h),l(0,.217,.255*g,.3,.014,.025,x),l(.191,.362,g*.249,.041,.298,.028,x,-.23),l(-.163,.105,g*.218,.008,.193,.027,5850170);for(let w of[.038,.165])e.tube(A(-.166,w,g*.218),A(-.172,w,g*.218),.006,.006,m,6);l(.145,.22,.175*g,.038,.025,.056,m)}l(.202,.362,0,.024,.3,.518,h,-.23),l(.221,.508,0,.052,.02,.52,x,-.23),l(-.17,.169,0,.018,.061,.052,m),l(-.182,.173,0,.012,.023,.031,7755321),l(-.012,.2,.018,.276,.058,.013,x);for(let[g,w,B]of[[-.05,-.15,6585974],[.064,-.077,11765842]])for(let[v,E,b,r]of[[.171,.012,.059,x],[.183,.068,.048,B],[.251,.01,.059,x],[.261,.002,.013,5714463]])e.tube(A(g,v,w),A(g,v+E,w),b,b,r,12);for(let g=0;g<3;g++){let w=g*.075-.075;e.tube(A(w,.199,.056),A(w,.199,.216),.006,.006,x,5),e.tube(A(w,.199,.081),A(w,.199,.135),.009,.031,16178867),e.tube(A(w,.199,.135),A(w,.199,.173),.031,.008,g===1?14719551:12273200)}}function kg(e,t,n,o){let{sin:s,cos:c}=Math,a=15785138,f=3693920,d=7619623,u=[[.09,0,f],[.117,.01,f],[.132,.036,a],[.139,.107,a],[.125,.172,a],[.096,.197,a],[.102,.201,f],[.101,.21,f],[.09,.216,a],[.062,.23,a],[0,.235,a]];e.grid(u.length-1,28,(A,i,l,m)=>{let[h,x,g]=u[m],w=-A*It;e.point(xe(t+h*c(w),n+x,o+h*s(w)),g,.91+.16*c(w)+.07*s(2*w))}),e.tube(xe(t,n+.228,o),xe(t,n+.256,o),.015,.019,d),e.blob(t,n+.261,o,.035,.015,.035,d),e.grid(12,12,(A,i)=>{let l=A*It,m=.052-.032*i+.006*i**12;e.point(xe(t-.091-.144*i+.69*m*s(l),n+.073+.13*i-.021*s(It*i)+.73*m*s(l),o+m*c(l)),i>.95?f:a,.92+.14*s(l))}),e.tube(xe(t-.235,n+.203,o),xe(t-.237,n+.205,o),.019,.019,3944484),e.grid(28,8,(A,i)=>{let l=Math.PI*i,m=It*A,h=i>.33&&i<.67,x=h?.017:.006;e.point(xe(t+c(m)*x,n+.15+(.209+x*s(m))*s(l),o+(.132+x*s(m))*c(l)),h?d:f,.91+.22*s(m))})}var uo={log:{len:1.44,r:.24,axisUp:.27,sink:.05},creel:{w:.5,d:.47},kit:{w:.62,d:.8},net:{hoop:.52,handle:.95,handleR:.014,rests:.62},rod:{len:2.6,butt:.12,rest:.62,hang:.32}},on={creel:{f:-.05,r:-(uo.log.len/2+.4),yaw:.5},kit:{f:-1.05,r:-1.05,yaw:-.55}},P0=(e,t,n)=>Math.max(t,Math.min(n,e));function ru(e,t,n,o,s,c,a=.09){let f=Math.cos(o),d=Math.sin(o),u=[];for(let[x,g]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let w=x*c/2,B=g*s/2;u.push({lf:w,lr:B,g:e(t+w*f-B*d,n+w*d+B*f)})}let A=(u[1].g+u[2].g-(u[0].g+u[3].g))/(2*c),i=(u[2].g+u[3].g-(u[0].g+u[1].g))/(2*s),l=P0(Math.atan(A),-a,a),m=P0(Math.atan(i),-a,a),h=-1/0;for(let x of u)h=Math.max(h,x.g-(x.lf*Math.tan(l)+x.lr*Math.tan(m)));return{f:t,r:n,y:h,yaw:o,tiltF:l,tiltR:m}}function au(e,t=.02){let n=uo.log,o={},s=(i,l)=>{let m=-1/0;for(let h=0;h<=8;h++){let x=i+(l-i)*h/8;m=Math.max(m,e(0,x))}return m},c=s(-n.len/2,0),a=s(0,n.len/2),f=c+n.axisUp-n.sink,d=a+n.axisUp-n.sink,u=Math.atan2(d-f,n.len/2),A=(f+d)/2;o.log={f:0,r:0,y:A-n.axisUp,pitch:u,axisY:A},o.seat={f:0,r:0,y:A+n.r},o.creel=ru(e,on.creel.f,on.creel.r,on.creel.yaw,uo.creel.w,uo.creel.d),o.kit=ru(e,on.kit.f,on.kit.r,on.kit.yaw,uo.kit.w,uo.kit.d);{let i=uo.net,l=-(n.len/2-i.hoop/2+.13),m=n.r+i.handleR,h=i.rests,x=Math.hypot(h,m),g=h,w=e(-g,l),B=A-w;for(let r=0;r<6;r++)g=Math.sqrt(Math.max(.01,x*x-B*B)),w=e(-g,l),B=A-w;let v=Math.atan2(B,g),E=Math.asin(P0(m/x,-1,1)),b=v+E;o.net={butt:{f:-g,r:l,y:w},up:b,toward:1,hoop:i.hoop,handle:i.handle,reach:h,contact:{f:-g+h*Math.cos(b),y:w+h*Math.sin(b)}}}{let i=uo.rod,l=.62,m={f:.35,r:l},h={f:1.4,r:l+.28},x=e(m.f,m.r),g=e(h.f,h.r),w={f:m.f-.05,r:m.r-.01,y:x+i.butt},B={f:h.f,r:h.r,y:g+i.rest},v=Math.hypot(B.f-w.f,B.r-w.r),E=B.y-w.y,b=Math.atan2(E,v),r=Math.atan2(B.r-w.r,B.f-w.f),p=Math.hypot(v,E)/i.len,y=C=>{let Q=C*i.len,R=Math.max(0,C-p),T=.06*R*R/(1-p)**2;return{f:w.f+Math.cos(b)*Math.cos(r)*Q,r:w.r+Math.cos(b)*Math.sin(r)*Q,y:w.y+Math.sin(b)*Q-T}};o.rod={butt:w,pitch:b,az:r,atRest:p,len:i.len,at:y,tip:y(1)},o.rests=[m,h].map((C,Q)=>{let R=Math.hypot(C.f-w.f,C.r-w.r)/Math.cos(b)/i.len,T=y(R),M=Q?g:x;return{f:T.f,r:T.r,g:M,u:R,h:T.y-M-(Q?.0105:.0155)}});let I=o.rod.tip;o.float={f:I.f,r:I.r,y:I.y-i.hang},o.line={pts:[I,{f:I.f,r:I.r,y:o.float.y+.14}]}}return o}var{sin:Bt,cos:io,PI:Co,min:Qs,max:Xr,abs:Rs}=Math,jo=Co*2,Cn=(e,t,n)=>new j(e,t,n),Ms=(e,t,n)=>e+(t-e)*n,Jr=(e,t,n)=>{let o=Qs(1,Xr(0,(n-e)/(t-e)));return o*o*(3-2*o)},su=0,iu=1,Ji=3,G0=4,Tg=5,cu=6,U0=7,wr=uo.log.len/2,Dg=uo.log.r,zg=e=>-wr+.03+.014*Bt(2*e+.6)+.008*Bt(5*e+2),_g=e=>wr-.026+.01*Bt(4*e)+.006*Bt(9*e+1);function lu(e,t){let n=Xr(0,io(t)),o=Xr(0,-io(t)),s=Xr(0,e),c=Jr(2.35,2.05,Rs(t))*Jr(-.2,-.12,e)*Jr(.62,.56,e),a=1-.75*c,f=Xr(Jr(-.012,.012,zg(t)-e),Jr(-.012,.012,e-_g(t)));return Dg+.01*s+.08*s*s+.014*n*Jr(-.45,-.1,e)+.024*o*o-.01*f-.009*c*Jr(.35,.9,Rs(t))+a*(.005*Bt(3*t+1.3+e*2.1)+.003*Bt(5*t-e*3.4)+(1-f)*.005*Bt(t*23+2.2*Bt(e*7+t*2))*(.4+.6*Bt(e*11+t*5)**2))}var W0={r:.24,rim:.375,lid:.05,stakes:28,rows:29},yr=e=>{let t=e/W0.rim;return Ms(.176,.214,t)+.064*Bt(Co*Qs(1,t**.8))**.9-.006};function Lg(e){let t=bi(),n=e.log.pitch,o=Cn(0,Bt(n),io(n)),s=Cn(0,io(n),-Bt(n)),c=Cn(0,e.log.axisY,0),a=(v,E,b)=>{let r=c.clone().addScaledVector(o,v).addScaledVector(s,b*io(E));return r.x+=b*Bt(E),[r.x,r.y,r.z]},f=e.creel,d=Cn(io(f.yaw),Math.tan(f.tiltF),Bt(f.yaw)).normalize(),u=Cn(-Bt(f.yaw),Math.tan(f.tiltR),io(f.yaw)).normalize(),A=u.clone().cross(d).normalize(),i=d.clone().cross(A).normalize(),l=i.clone().cross(A),m=(v,E,b)=>{let r=Cn(f.f,f.y,f.r).addScaledVector(i,E*io(v)).addScaledVector(A,b).addScaledVector(l,E*Bt(v));return[r.x,r.y,r.z]},h=Math.atan2(-l.x*.85-l.z*-.3,-i.x*.85-i.z*-.3),x=v=>{let E=(Q,R,T)=>{let M=t.count;return t.net(Q,R,T),M};t.id=0,E(v?40:8,v?68:16,(Q,R)=>{let T=Ms(-wr,wr,R),M=Q*jo-Co;t.put(a(T,M,lu(T,M)),T,M,su)});for(let Q of[-1,1])t.id=Q<0?0:1,t.net(v?3:1,v?48:16,(R,T)=>{let M=R*jo*-Q-Co,S=lu(Q*wr,M)*T;t.put(a(Q*(wr+.0012*(1-T)*Bt(M*3)),M,S),S*Bt(M),S*io(M),iu)});{let Q=[-.34,2.36,.19],R=Cn(...a(-.42,2.36,.6)).sub(Cn(...a(...Q))).normalize(),T=a(...Q),M=v?16:6;t.id=2,t.turned(T,[R.x,R.y,R.z],[[0,.06],[.045,.05],[.07,.041],[.11,.037],[.15,.036]],su,M,S=>1+.05*Bt(3*S+1)),t.id=3,t.turned(T,[R.x,R.y,R.z],[[.15,.036],[.1515,.018],[.151,2e-4]],iu+.5,M)}let{rim:p,stakes:y,rows:I}=W0;t.id=0,t.net(v?6:3,v?28:12,(Q,R)=>{let T=Ms(.004,p,R);t.put(m(-Q*jo,yr(T)-.0085,T),Q,R,v?Tg:Ji+.5)});let C=Q=>p+.01+W0.lid*(1-(Q/.222)**2);if(!v)t.net(3,12,(Q,R)=>{let T=.226*(1-R);t.put(m(-Q*jo,T,C(T)),Q,R,Ji+.5)});else{let Q=(p-.016)/I,R=2,T=2,M=(_,L,F,D,z,N)=>{t.id=_,t.net(R,D,(P,H)=>{let U=P*jo,G=io(Co*(y*P+_)),W=(H-.5)*Co,[q,K,O,X]=F,oe=N*G;t.put(m(-U,q(K)+(O?oe+.0052*io(W):z*Bt(W)*.5),K+(O?Bt(W)*z*.56:0)+(O?0:oe+.005*io(W))),P*q(K)*jo,H,Ji+.49*(.5+.5*G))})};for(let _=0;_<I;_++)M(_,0,[yr,.01+Q*(_+.5),1,0],y*T,Q,.0042);for(let _=0;_<y;_++){let L=-_/y*jo;t.id=_,t.cord(Array.from({length:6},(F,D)=>{let z=.004+(p-.004)*D/5;return m(L,yr(z),z)}),.004,G0,4)}for(let[_,L,F,D]of[[yr(p)-.001,p+.001,.0068,15],[.224,p+.014,.0056,14]])for(let z=0;z<3;z++)t.id=40+z,t.cord(Array.from({length:73},(N,P)=>{let H=P/72*jo,U=H*D+z*jo/3;return m(-H,_+F*.72*io(U),L+F*.72*Bt(U))}),F*.78,G0,3);for(let _=0;_<12;_++){let L=.216-_*.0172;t.id=60+_,t.net(2,y*T,(F,D)=>{let z=F*jo,N=io(Co*(y*F+_)),P=(D-.5)*Co,H=Xr(.002,L+Bt(P)*.0098);t.put(m(-z,H,C(L)+.0034*N*Qs(1,L/.06)+.0046*io(P)+(L-H)*.3),F*L*jo,D,Ji+.49*(.5+.5*N))})}for(let _=0;_<2;_++)t.id=80+_,t.cord(Array.from({length:33},(L,F)=>{let D=F/32,z=.01+.056*Bt(Co*D)**.62,N=(D-.5)*.17,P=D*26+_*Co,H=h+Co/2,U=.0052*io(P),G=C(Rs(N))-.008+z+.0052*Bt(P);return m(H+Math.atan2(U,N),Math.hypot(N,U),G)}),.0052,G0,5);let S=(_,L,F,D)=>{t.id=D;let z=_.length-1,N=0,P=_.map(H=>Cn(...H));t.net(z,5,(H,U,G,W)=>{let q=P[Qs(z,W+1)].clone().sub(P[Xr(0,W-1)]).normalize(),K=Cn(f.f,f.y+.2,f.r),O=P[W].clone().sub(K);O.addScaledVector(q,-O.dot(q)).normalize();let X=q.clone().cross(O);!G&&W&&(N+=P[W].distanceTo(P[W-1]));let[oe,ee]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][G],ae=P[W].clone().addScaledVector(X,oe*L).addScaledVector(O,ee);t.put([ae.x,ae.y,ae.z],N,oe,F)})},k=[];for(let _=0;_<=26;_++){let L=Ms(-.222,.222,_/26);k.push(m(L<0?h+Co:h,Rs(L),C(Rs(L))+.0105))}for(let _ of[-.017,0,.02,.045,.073,.099,.121]){let L=p-_;k.push(m(h,yr(Qs(L,p))+(_<.005?.015:.0118)+(_>.11?.003:0),L))}S(k,.0135,cu,0);{let _=p-.063,L=yr(_)+.015,F=.0205/L,D=[[-F,-.0125],[F,-.0125],[F,.0125],[-F,.0125],[-F,-.0125]];t.id=0,t.cord(D.map(([z,N])=>m(h+z,L,_+N)),.0021,U0,6),t.cord([[-F*.1,.0125],[0,0],[F*.05,-.014]].map(([z,N])=>m(h+z,L+.0022,_+N)),.0014,U0,5)}S(Array.from({length:41},(_,L)=>{let F=L/40,D=h+Ms(-1.62,1.5,F),z=p-.017-.225*Bt(Co*F)**.75-.018*F;return m(D,yr(z)+.011+.006*Bt(Co*F),z)}),.0125,cu,1);for(let[_,L]of[[h-1.62,p-.017],[h+1.5,p-.035]])t.id=1,t.cord(Array.from({length:17},(F,D)=>{let z=D/16*jo;return m(_+io(z)*.0165/.22,yr(L)+.0125,L+Bt(z)*.0165)}),.0023,U0,6)}};x(!0);let g=t.index.length;x(!1);let w=t.mesh("","",null,"","").geometry,B=w.index.array;return{geometry:w,near:new Ue(B.slice(0,g),1),far:new Ue(B.slice(g),1)}}function fu(e,t,n){let{geometry:o,near:s,far:c}=Lg(t),a=new it({side:lt,fog:!0});o.setIndex(s),a.name="log-and-creel",n(a);let f=a.onBeforeCompile,d=a.customProgramCacheKey.bind(a);a.onBeforeCompile=(A,i)=>{f.call(a,A,i),A.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCamp = vec4(made, own); vCampAt = position; vCampN = normal;`),A.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+Fg+A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},a.customProgramCacheKey=()=>d()+"|log-and-creel";let u=new Ie(o,a);return u.name="The log and the creel",u.position.set(e.x,0,e.z),u.castShadow=!0,u.receiveShadow=!1,u.userData.lod={near:s,far:c,on:"near"},u}var Fg=`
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
    float to = -${(wr-.03).toFixed(3)} + .014 * sin(2. * a + .6) + .008 * sin(5. * a + 2.), from_ = ${(wr-.026).toFixed(3)} + .010 * sin(4. * a) + .006 * sin(9. * a + 1.), edge = max(to - x, x - from_) + ragged * .35; if (stub > .5) edge = -.2;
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
`;var St={x:42.45,z:-12.6},Sn={x0:St.x-4.5,x1:St.x+9.5,z0:St.z-12,z1:St.z+12},Au=uo.log.len/2,nn={f:.42,r:.32,w:.28},O0={f:2.6,r:.15,w:.45},ks=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,Hg=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${St.x.toFixed(3)}, ${St.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-Au).toFixed(3)}), vec2(0.0, ${Au.toFixed(3)})) - ${(uo.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${ks(on.creel)}), dKit = length(q - ${ks(on.kit)});
  float dPath = stationSeg(q, vec2(${nn.f}, 0.0), vec2(${O0.f}, ${O0.r})) - ${O0.w};
  vec2 rug = abs(q - ${ks(Yo)}) - vec2(${Yo.halfF}, ${Yo.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${nn.f}, ${-nn.r}), vec2(${nn.f}, ${nn.r})) - ${nn.w},
              min(dRug,min(dCreel - ${(uo.creel.w/2+.02).toFixed(3)}, dKit - ${(uo.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,q0=(e,t,n,o,s,c)=>{let a=s-n,f=c-o,d=Math.max(0,Math.min(1,((e-n)*a+(t-o)*f)/(a*a+f*f)));return Math.hypot(e-n-a*d,t-o-f*d)};function Ng(e,t){let n=q0(e,t,nn.f,-nn.r,nn.f,nn.r)-nn.w,o=q0(e,t,-.21,.55,2.3,-.09)-.18,s=q0(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,s)+.08)/.5)))}var Pg="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",uu="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",du="// STATION_ROOT_SCALE";function hu({scene:e,light:t,water:n=.02,time:o={value:0}}){let s=(E,b,r)=>new j(St.x+E,b,St.z+r),c=[],f=Math.ceil((Sn.x1-Sn.x0)/.5),d=Math.ceil((Sn.z1-Sn.z0)/.5),u=Array.from({length:f*d},()=>[]),A=(E,b)=>[Math.floor((E-Sn.x0)/.5),Math.floor((b-Sn.z0)/.5)];function i(E){let b=E.geometry.attributes.position,r=E.geometry.index;if(!b)return;E.updateWorldMatrix(!0,!1);let p=[new j,new j,new j],y=r?r.count:b.count;for(let I=0;I<y;I+=3){for(let F=0;F<3;F++)p[F].fromBufferAttribute(b,r?r.getX(I+F):I+F).applyMatrix4(E.matrixWorld);let C=Math.min(p[0].x,p[1].x,p[2].x),Q=Math.max(p[0].x,p[1].x,p[2].x),R=Math.min(p[0].z,p[1].z,p[2].z),T=Math.max(p[0].z,p[1].z,p[2].z);if(Q<Sn.x0||C>Sn.x1||T<Sn.z0||R>Sn.z1)continue;let M=c.length;c.push(p.map(F=>[F.x,F.y,F.z]));let[S,k]=A(C,R),[_,L]=A(Q,T);for(let F=Math.max(0,S);F<=Math.min(f-1,_);F++)for(let D=Math.max(0,k);D<=Math.min(d-1,L);D++)u[D*f+F].push(M)}}function l(E,b,r=!1){let[p,y]=A(E,b);if(p<0||y<0||p>=f||y>=d)return r?n:null;let I=-1/0,C=1/0,Q=n;for(let R of u[y*f+p]){let[T,M,S]=c[R],k=(M[2]-S[2])*(T[0]-S[0])+(S[0]-M[0])*(T[2]-S[2]);if(Math.abs(k)>1e-12){let _=((M[2]-S[2])*(E-S[0])+(S[0]-M[0])*(b-S[2]))/k,L=((S[2]-T[2])*(E-S[0])+(T[0]-S[0])*(b-S[2]))/k,F=1-_-L;_>=-1e-6&&L>=-1e-6&&F>=-1e-6&&(I=Math.max(I,_*T[1]+L*M[1]+F*S[1]))}if(r)for(let _ of c[R]){let L=(_[0]-E)**2+(_[2]-b)**2;L<C&&(C=L,Q=_[1])}}return I>-1/0?I:r?Q:null}let m=(E,b)=>l(E,b,!0),h=(E,b=16777215)=>{let r=new it({map:E,color:b,side:lt,fog:!0});return t(r),r},x=(E,b)=>{let r=[],p=[],y=[],I=[],C=new j,Q=new dr;for(let S of b)S.updateMatrixWorld(!0),S.traverse(k=>{if(!k.isMesh)return;let{position:_,normal:L}=k.geometry.attributes,F=r.length/3,D=k.material.color;Q.getNormalMatrix(k.matrixWorld);for(let z=0;z<_.count;z++)r.push(...C.fromBufferAttribute(_,z).applyMatrix4(k.matrixWorld)),p.push(...C.fromBufferAttribute(L,z).applyMatrix3(Q).normalize()),y.push(D.r,D.g,D.b);for(let z of k.geometry.index.array)I.push(F+z);k.geometry.dispose()});let R=new at;R.setIndex(I),R.setAttribute("position",new ze(r,3)),R.setAttribute("normal",new ze(p,3)),R.setAttribute("color",new ze(y,3));let T=h(null);T.vertexColors=!0;let M=new Ie(R,T);return M.name=E,M},g=new Yt;g.name="fishing_station";async function w(){if(!c.length)return console.warn("station: no turf sampled round the seat"),null;let E=au((F,D)=>m(St.x+F,St.z+D),n);g.add(v.seat=fu(St,E,t));let b=wA({material:F=>new it({...F,fog:!0}),light:t});b.draw((F,D)=>{let z=E.rod.at(F);return D.set(St.x+z.f,z.y,St.z+z.r)});let r=new Yt,p=new it({color:7230779}),y=E.rod.az,I=new j(-Math.sin(y),0,Math.cos(y));for(let F of E.rests){let D=s(F.f,F.g+F.h,F.r),z=new Ie(new Wt(.011,.014,F.h+.1,6),p);z.position.copy(D).add(new j(0,-(F.h+.1)/2,0)),r.add(z);for(let N of[-1,1]){let P=new j(0,1,0).addScaledVector(I,N*.75).normalize(),H=new Ie(new Wt(.006,.009,.07,5),p);H.position.copy(D).addScaledVector(P,.035),H.quaternion.setFromUnitVectors(new j(0,1,0),P),r.add(H)}}let C=new iA(new at().setFromPoints(E.line.pts.map(F=>s(F.f,F.y,F.r))),new sA({color:15920868,transparent:!0,opacity:.8,fog:!0})),Q=new Yt,R=new Ie(new mr(1,18,12),new it({color:16052195}));R.scale.set(.03,.065,.03),R.position.y=0;let T=new Ie(new Wt(.006,.009,.075,8),new it({color:14704687}));T.position.y=.1,Q.add(R,T),Q.position.copy(s(E.float.f,E.float.y,E.float.r));let M=b.group.children[0];b.group.remove(M);let S=x("rod_fittings",[b.group,Q]),k=x("rod_rests",[r]);for(let F of[M,S,k])F.castShadow=!0;M.frustumCulled=!0,g.add(M,S,k,C),v.resting=[M,S,C];let _=[],L=[];for(let F of c){let D=F.map(z=>Ng(z[0]-St.x,z[2]-St.z));if(!(Math.max(...D)<.01&&!F.some(z=>Math.abs(z[0]-St.x)<2.2&&Math.abs(z[2]-St.z)<2.1)))for(let z=0;z<3;z++)_.push(F[z][0],F[z][1]+.012,F[z][2]),L.push(D[z])}if(_.length){let F=new at;F.setAttribute("position",new ze(_,3)),F.setAttribute("aWorn",new ze(L,1)),F.computeVertexNormals();let D=new it({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(D);let z=D.onBeforeCompile,N=D.customProgramCacheKey.bind(D);D.onBeforeCompile=(H,U)=>{z.call(D,H,U),H.vertexShader=`attribute float aWorn; varying float vWorn; varying vec2 vWornXZ;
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
            vec2 matEdge = max(abs(q-${ks(Yo)}) - vec2(${Yo.halfF},${Yo.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${ks(on.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact);`)},D.customProgramCacheKey=()=>N()+"|worn";let P=new Ie(F,D);P.renderOrder=1,g.add(P)}return v.picnic=nu(St,m,E,t),g.add(ou(St,m,n,t,o),v.picnic),e.add(g),v.picnic.updateWorldMatrix(!0,!1),v.layout=E,console.info(`station: seat ${E.seat.y.toFixed(2)} m (${(E.seat.y-m(St.x,St.z)).toFixed(2)} over the turf), log pitched ${(E.log.pitch*57.3).toFixed(1)} deg, net at ${(E.net.up*57.3).toFixed(0)} deg, rod ${(E.rod.pitch*57.3).toFixed(0)} deg, ${c.length} turf triangles`),E}function B(E,b=()=>null){let r=0,p=(I,C)=>{if(!I||I.userData.station)return;I.userData.station=!0;let Q=I.onBeforeCompile,R=I.customProgramCacheKey.bind(I);I.onBeforeCompile=(T,M)=>{Q.call(I,T,M);for(let[S,k]of C){if(!T.vertexShader.includes(S)){console.warn("station: meadow anchor missing in",I.name||I.type,S);continue}T.vertexShader=T.vertexShader.replace(S,S+k)}T.vertexShader=Hg+T.vertexShader,C[0][0]===du&&T.fragmentShader?.includes("vEntryRest")&&(T.fragmentShader=T.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${St.x}, ${St.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},I.customProgramCacheKey=()=>R()+"|station",I.needsUpdate=!0,r++},y=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return E.traverse(I=>{if(!I.isMesh)return;let C=I.material?.name||"";if(/blade/i.test(C))for(let Q of[I.material,b(I.material)])p(Q,[[du,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[Pg," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(C)&&(p(I.material,[[uu,y]]),p(I.customDepthMaterial,[[uu,y]]))}),r}let v={sampleGround:i,build:w,clearMeadow:B,ground:m,turfAt:l,group:g,layout:null,resting:[],SEAT:St,footprint:{...St,rug:Yo,creel:on.creel}};return v}var mu=`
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
`;var{sin:pu,cos:V0,tan:Gg,abs:Ug,min:Xi,max:Wg}=Math,zt=(e,t,n)=>new j(e,t,n),ja=.3176,$i=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),gu=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),jn={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},Er={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},jt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Jn={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},Og=90,qg=pr;function vu(e=zt(1,1,1),t=!1,n=()=>jt.foot){let{piece:o,bolt:s,mesh:c}=Qa(e,t,Og),a=zt(1,0,0),f=zt(0,V0(ja),-pu(ja));$i.forEach((i,l)=>o(1+l,zt(-i.l+.004*l,i.y,i.z),zt(i.l-.003*l,i.y,i.z),zt(0,0,1),i.w,i.t,{r:.014,rows:26,dark:(m,h,x,g)=>{let w=g>.3?l<2:g<-.3?l>0:!1,B=(h+i.t)/(2*i.t);return(w?1-.72*Xi(1,B*1.8):1)*(h>0?.72:1)}})),gu.forEach((i,l)=>o(4+l,zt(-i.l,i.y,i.z),zt(i.l,i.y,i.z),f,i.w,i.t,{r:.014,rows:l?26:46,dark:(m,h,x,g)=>g<-.3&&l<2?.62:g>.3&&l>0?.8:1}));for(let i of[-1,1]){let l=Gg(ja),m=h=>zt(i*jn.x,h,jn.z0-l*1.013*h);o(i>0?7:8,m(jn.y[0]),m(jn.y[1]),a,jn.w,jn.t,{rows:14,r:.013,dark:(h,x,g,w,B)=>((jn.y[0]+jn.y[1])/2+g*V0(ja)<-.1?.72:1)*(B<-.3||B>.3?1:.94)}),o(i>0?9:10,zt(i*Er.x,Er.y,Er.z[0]),zt(i*Er.x,Er.y,Er.z[1]),a,Er.w,Er.t,{rows:8,dark:()=>.62}),jt.z.forEach(([h,x],g)=>{let w=b=>zt(i*jt.x,b,h+x*(jt.from-b)),B=()=>{let b=jt.foot;for(let r=0;r<4;r++)b=Wg(jt.foot-.6,Xi(jt.foot,n(i*jt.x,h+x*(jt.from-b))-.05));return b},v=B(),E=w(jt.top).distanceTo(w(v))/2;o(11+g*2+(i>0?0:1),w(jt.top),w(v),a,jt.w,jt.t,{rows:8,r:.013,dark:(b,r,p)=>.66+.34*Xi(1,(p+E)/.1)})}),o(i>0?15:16,zt(i*Jn.x,Jn.y,Jn.z[0]),zt(i*Jn.x,Jn.y,Jn.z[1]),a,Jn.w,Jn.t,{rows:7,r:.01,caps:[0,0],dark:(h,x,g)=>.7+.3*Xi(1,(.2875-Ug(g)-.055)/.05)})}let d=0,u=zt(0,pu(ja),V0(ja));for(let i of[-1,1]){for(let[l,m]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let h of m)s(zt(i*(.872+.006*qg(d)),$i[l].y+$i[l].t-4e-4,$i[l].z+h),zt(0,1,0),d++);gu.forEach((l,m)=>{for(let h of m<2?[-.055,.055]:[0])s(zt(i*jn.x,l.y,l.z).addScaledVector(f,h).addScaledVector(u,l.t-4e-4),u,d++)});for(let l of[-.288])for(let[m,h]of jt.z)s(zt(i*(jt.x+jt.w-4e-4),l,m+h*(jt.from-l)),zt(i,0,0),d++);for(let l of[-.119,.426])s(zt(i*(jt.x+jt.w-4e-4),Jn.y,l),zt(i,0,0),d++)}let A=c();return A.computeBoundingSphere(),A.boundingBox=new pt(zt(-1.081,-.841,-.567),zt(1.08,.839,.564)).applyMatrix4(new nt().makeScale(1/e.x,1/e.y,1/e.z)),A}var xu=Ra+`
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
`;function yu(e,t,n,o,s){e.onBeforeCompile=c=>{Object.assign(c.uniforms,{uBenchSun:t,uBenchLive:s,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),c.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),c.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+xu+o+c.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-v480"}function Zi(e,t,n){let{x:o,z:s,plate:c,arm:a,hood:f,glass:d,cage:u,foot:A,end:i}=t;e.userData.lantern=t;let l=e.onBeforeCompile,m=e.customProgramCacheKey.bind(e),h="-lantern-"+JSON.stringify(t),x=Math.tan(Math.PI/(n?6:8)).toFixed(7);e.customProgramCacheKey=()=>m()+h,e.onBeforeCompile=(g,w)=>{l(g,w),g.uniforms.uGardenBrush=Ao(),g.vertexShader=`varying vec4 vLantern;
`+g.vertexShader.replace("#include <project_vertex>",`
      vLantern=vec4(0.);
      if(gl_VertexID>=${c} && gl_VertexID<${i}){
        float part=gl_VertexID<${a}?1.:gl_VertexID<${f}?2.:gl_VertexID<${d}?3.:
                   gl_VertexID<${u}?4.:gl_VertexID<${A}?5.:6.;
        vec3 eye=cameraPosition-${n?"vSceneWorld":"gardenWorld"};
        vLantern=vec4(eye*mat3(modelMatrix),part);
        ${n?"vMill=position;":""}
      }
      #include <project_vertex>`),g.fragmentShader=`varying vec4 vLantern;
`+g.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)}}var{abs:$r,sin:Ja,cos:wu,pow:Eu,max:Ts}=Math;function bu(e){let t=0;for(let n=0;n<e.count;n++){if($r(e.getY(n))>.002)continue;let o=e.getX(n),s=e.getZ(n),c=xt.x[o<0?0:1],a=xt.z[s<0?0:1];$r(o-c)>.17||$r(s-a)>.13||(e.setX(n,c+(o<0?.082:-.082)),e.setZ(n,a+(s<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function Bu(e,t,n){let a=[],f=[],d=[];function u(h,x,g,w,B){let v=h*e*.5,E=x*n*.5,b=$r(v),r=$r(E),p=.082,y=Ts(0,b-e*.5+p),I=Ts(0,r-n*.5+p),C=1-p/Ts(p,Math.sqrt(y*y+I*I)),Q=Math.exp(-10*(v-.034)*(v-.034)),R=Eu(Ts(0,x),6),T=(N,P)=>Ts(0,1-$r(v-N)/P),M=R*(.023*T(-.49,.094)+.012*T(-.254,.042)+.027*T(.49,.061)+.009*T(.394,.092)),S=.0029*Ja(17*v+7*E)+.002*Ja(4*v-22*E+.7),k=Eu($r(h),6),_=t*.5-w+S-.007*Q-.003*R-M*B,L=.0023*wu(32*v+3*E)+.003*Ja(12*v+7*E),F=v-h*(g+y*C)-h*k*(.006+.008*wu(14*E)+.002*Ja(19*E+_*74)),D=E-x*(g+I*C)-R*(.006+.01*Q+L+M*B*.69);a.push(F,_,D);let z=(.94+.027*Ja(16*v+3*x)+.034*Ja(3*v-8*E)+Q*.106)*(1-.27*M/.024)*(1+.092*B);return f.push(.52*z,.437*z,.32*z),a.length/3-1}for(let h=0;h<=16;h++)for(let x=0;x<=36;x++){let g=u(2*x/36-1,2*h/16-1,.034,0,0);!x||!h||(x===1&&h===1||x===36&&h===16?d.push(g-37-1,g-1,g,g-37-1,g,g-37):d.push(g-37-1,g-1,g-37,g-37,g-1,g))}let A=[];for(let h=0;h<36;h++)A.push(h);for(let h=0;h<16;h++)A.push(h*37+36);for(let h=36;h>0;h--)A.push(592+h);for(let h=16;h>0;h--)A.push(h*37);let i=A;for(let[h,x,g]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let w=A.map(B=>u(2*(B%37)/36-1,2*Math.floor(B/37)/16-1,h,x,g));for(let B=0;B<w.length;B++){let v=(B+1)%w.length;d.push(i[B],i[v],w[B],i[v],w[v],w[B])}i=w}let l=u(0,0,0,t,0);for(let h=0;h<i.length;h++)d.push(i[h],i[(h+1)%i.length],l);let m=new at;return m.setAttribute("position",new ze(a,3)),m.setAttribute("color",new ze(f,3)),m.setIndex(d),m.computeVertexNormals(),m}function Iu(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=Ao(),o.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var Cu=`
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
}`;var Vg=`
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
}`,Kg=`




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
}`;function ec(e,t,n,o,s,c=null,a=!1){let f=a&&e.userData?.lantern;e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uGardenSun:t,uGardenLive:s,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a&&(d.uniforms.uTimber=Bo(),d.vertexShader=`varying vec3 vPlank;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),d.fragmentShader=Ko+Cu+Kg+Vg+`varying vec3 vPlank;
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v537-"+!!c+"-"+a,f&&Zi(e,f,!1)}var Yg=`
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
`;function Su(e,t,n,o){let s=e.onBeforeCompile,c=e.customProgramCacheKey.bind(e);e.onBeforeCompile=a=>{s(a),e.isMeshDepthMaterial||VA(a),Object.assign(a.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:n,uSillWorldToLocal:{value:o}}),a.vertexShader=Yg+a.vertexShader,a.vertexShader=a.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),a.vertexShader=a.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>c()+"-sill-wind-v369g"}var jg=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp","tree"],Jg=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),Xg=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookon")||"").split(",").filter(Boolean):[]),$g=new Set(["tree"]),to=new Set(jg.filter(e=>!Jg.has(e)&&(!$g.has(e)||Xg.has(e)))),Mu=[...to].map(e=>{let t="LOOK_"+e.toUpperCase();return`#ifndef ${t}
#define ${t}
#endif
`}).join("");var Zr=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }


float hwNear(){
  float d=1./gl_FragCoord.w;
  return .104*(1.-smoothstep(60.,65.,d))+.77*(1.-smoothstep(9.,44.,d));
}
`,br=16,rn={rect:{value:Array.from({length:br},()=>new vt(0,0,-1,-1))},wall:{value:new Float32Array(br).fill(-9)},kind:{value:new Float32Array(br)},n:0};function Qu(e,t=!1,n=-3.52,o=1.47){if(rn.n>=br)return;let s=e.max.x-e.min.x,c=e.max.z-e.min.z,a=rn.n++;c<s?(rn.rect.value[a].set(e.min.x,e.min.y,e.max.x,e.max.y),rn.wall.value[a]=e.min.z>n?0:1):(rn.rect.value[a].set(-e.max.z,e.min.y,-e.min.z,e.max.y),rn.wall.value[a]=e.min.x<o?2:3),rn.kind.value[a]=t?1:0}var Ru=`uniform vec4 uHwOpen[${br}]; uniform float uHwOpenWall[${br}], uHwOpenKind[${br}];
`,ku=`{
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
    for(int i=0;i<${br};i++){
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
}`,Tu=`{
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
}`,Du=`{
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
}`,zu=`{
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
}`,Zg=`
vec3 oiledPlank(vec3 c,float mean,vec2 p,float id,float fine){
  float art=clamp(dot(c,vec3(.2126,.7152,.0722))/mean,.30,1.45), shift=17.*id;
  float sway=.010*sin(p.y*2.3+id*1.9)+.006*hwNoise(vec2(p.y*3.1,id*5.));
  float figure=hwNoise(vec2((p.x+sway)*46.+shift,p.y*.9+id*3.)), pores=hwNoise(vec2((p.x+sway)*620.+shift,p.y*9.)), wash=hwNoise(vec2(p.x*9.+shift,p.y*1.7+id));
  vec3 oak=mix(vec3(.300,.098,.022),vec3(.640,.270,.072),clamp(.62+.30*(figure-.5)+.26*(wash-.5)+.26*(hwNoise(vec2(id*7.3,2.1))-.5),0.,1.));
  oak*=1.-.12*fine*smoothstep(.62,.92,pores);
  return oak*1.4*mix(1.,art,.34);
}
`,e3=`{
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
}`;function _u(e,t){let n=new Le(t.x[1]-t.x[0],t.side*(t.y[1]-t.y[0]));e.onBeforeCompile=o=>{o.uniforms.uTimber=Bo(),o.uniforms.uDoorSize={value:n},o.vertexShader=`varying vec3 vDoorEye;
`+o.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 fromLeaf=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
      vDoorEye=vec3(dot(fromLeaf,normalize(modelMatrix[0].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[1].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[2].xyz)));`),o.fragmentShader=`varying vec3 vDoorEye; uniform vec2 uDoorSize;
`+Ko+Zr+Zg+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+e3)},e.customProgramCacheKey=()=>"door-light-v469"}var Lu=to.has("house");function Fu(e,t,n,o,s,c,a=!1){let f=d=>new t.Color(...d.map(u=>u/255)).convertSRGBToLinear();e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uChimneySun:n,uChimneyLive:c,uChimneyLit:{value:f(a?[103,106,98]:Lu?[152,120,92]:[169,155,128])},uChimneyShade:{value:f(a?[43,47,43]:Lu?[54,41,26]:[49,54,45])},uChimneyMedian:{value:f(a?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),d.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),d.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+Zr+s+d.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${a?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${a?"":zu}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"weathered-chimney-v568-plain-"+a}var Fo=.05,Xn=800,Xa=720,$a=-12,Ds=-20,{smoothstep:Hu}=Qt;function zs(e,t){return(t===2?.1:.16)*Math.sin(.38*e+t*2.1)+.05*Math.sin(e*1.05+.7)}function _s(e,t){return t===1?.34+.07*Math.sin(e*.5+1):t===2?.68+.09*Math.sin(.45*e+2):.52+.1*Math.sin(.42*e+.4)}function Nu(e){let t=367,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=new Float32Array(Xn*Xa*2);function s(u,A,i,l,m){let h=(u-$a)/Fo-.5,x=(A-Ds)/Fo-.5;for(let g=Math.max(0,Math.ceil(x-11));g<=Math.min(Xa-1,x+11);g++)for(let w=Math.max(0,Math.ceil(h-11));w<=Math.min(Xn-1,h+11);w++){let B=(w-h)*Fo,v=(g-x)*Fo,E=B*i+v*l,b=v*i-B*l,r=1-E*E*20-b*b*64,p=1-E*E*3.45-b*b*5.4,y=2*(g*Xn+w);r>0&&(o[y]+=m*r*r),p>0&&(o[y+1]+=m*p*p)}}for(let[u,A]of e.entries()){let i=0,l=A.slice(1).map(([x,g],w)=>{let[B,v]=A[w],E=x-B,b=g-v,r=Math.hypot(E,b);return i+=r,{x:B,z:v,u:E/r,v:b/r,start:i-r,end:i}}),m=[132,48,138][u],h=[4.3,3.1,1.35][u];for(let x=0;x<m;x++){let g=x%9===0,w=(n()+n()+n()-1.5)*.78+(g?(x%2?1:-1)*1.13:0),B=6.283*n(),v=.51+.21*n(),E=x%2?1:-1,b=0,r=i-n()**2*h;for(let p=n()*v;p<r;p+=v+.11*(n()-.5)){for(;p>l[b].end;)b++;let y=l[b],I=p-y.start,C=u===1?0:1-Hu(p,.15,2.2),Q=_s(p,u)+.3*C,R=w+.19*Math.sin(B+p*1.12)+.13*(n()-.5),T=zs(p,u)+Q*R+E*(.068+.042*n()),M=y.x+I*y.u-T*y.v,S=y.z+I*y.v+T*y.u;s(M,S,y.u,y.v,(g?.72:1)*(1-Hu(p,r-.85,r))),E=-E}}}let c=new Uint8Array(o.length);for(let u=0;u<o.length;u+=2)o[u+1]&&(c[u]=Math.round(255*(1-Math.exp(-.154*o[u]))),c[u+1]=Math.round(255*(1-Math.exp(-.027*o[u+1]))));for(let u=Math.floor((11-Ds)/Fo);u<Xa;u++){let A=Ds+(u+.5)*Fo;for(let i=Math.floor((9-$a)/Fo);i<(12-$a)/Fo;i++){let l=$a+(i+.5)*Fo,m=k1(l,A);if(!m)continue;let h=2*(u*Xn+i);c[h]=Math.max(c[h],Math.round(255*.73*m)),c[h+1]=Math.max(c[h+1],Math.round(255*.84*Math.sqrt(m)))}}o=null;let a=new Vo(c,Xn,Xa,Ar);a.minFilter=a.magFilter=Ut,a.needsUpdate=!0;let f=new vt($a,Ds,Fo*Xn,Fo*Xa);function d(u,A,i=0){let l=(u-$a)/Fo-.5,m=(A-Ds)/Fo-.5,h=Math.floor(l),x=Math.floor(m);if(h<0||x<0||h>=Xn-1||x>=Xa-1)return 0;let g=(x*Xn+h)*2+i,w=g+2*Xn;return((c[g]*(1-l+h)+c[g+2]*(l-h))*(1-m+x)+(c[w]*(1-l+h)+c[w+2]*(l-h))*(m-x))/255}return{texture:a,frame:f,sample:d}}var Pu=to.has("ground"),Gu=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],Uu=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],Wu=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function t3(e,{N:t,x0:n,z0:o,cw:s,ch:c}){let f=7.839999999999999;for(let d of[Gu,Wu,Uu])for(let u=1;u<d.length;u++){let[A,i]=d[u-1],[l,m]=d[u],h=l-A,x=m-i,g=h*h+x*x,w=Math.max(0,Math.floor((Math.min(A,l)-2.8-n)/s)),B=Math.min(t-1,Math.ceil((Math.max(A,l)+2.8-n)/s)),v=Math.max(0,Math.floor((Math.min(i,m)-2.8-o)/c)),E=Math.min(t-1,Math.ceil((Math.max(i,m)+2.8-o)/c));for(let b=v;b<=E;b++){let r=o+b*c-i;for(let p=w;p<=B;p++){let y=n+p*s-A,I=Math.max(0,Math.min(1,(y*h+r*x)/g)),C=y-I*h,Q=r-I*x,R=C*C+Q*Q;if(R>=f)continue;let T=(b*t+p)*4;e[T]=Math.max(e[T],Math.round(255*(1-Za(1.6,2.8,Math.sqrt(R)))))}}}}var Za=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function o3(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function K0(e,t,n,o=0,s=0){let{N:c,x0:a,z0:f,cw:d,ch:u}=e;function A(h,x,g,w){let B=new Int32Array(c),v=new Float64Array(c),E=Math.floor(h*g+w);for(let b=0;b<c;b++){let r=(h+b*x)*g+w,p=Math.floor(r),y=r-p;B[b]=p-E,v[b]=y*y*(3-2*y)}return{first:E,index:B,weight:v,n:B[c-1]+2}}let i=A(a,d,t,o),l=A(f,u,n,s),m=new Float64Array(i.n*l.n);for(let h=0;h<l.n;h++)for(let x=0;x<i.n;x++)m[x+h*i.n]=o3(i.first+x,l.first+h);return(h,x)=>{let g=i.index[h]+l.index[x]*i.n,w=i.weight[h],B=l.weight[x],v=m[g]*(1-w)+m[g+1]*w,E=m[g+i.n]*(1-w)+m[g+i.n+1]*w;return v*(1-B)+E*B}}function n3({N:e,cw:t,ch:n,h:o},s,c,a){let f=(t+n)*.25,d=Math.max(t,n);for(let u=0,A=0;u<e;u++)for(let i=0;i<e;i++,A++){let l=a[A]-c[A],m=Math.abs(l),h=l-Math.sign(l)*Math.min(f,m*.5);if(m<2*d&&i>0&&i<e-1&&u>0&&u<e-1){let x=(o[A+1]-o[A-1])/(2*t),g=(o[A+e]-o[A-e])/(2*n),w=Math.sqrt(x*x+g*g);if(w>.001){let B=Math.max(-m,Math.min(m,(s-o[A])/w));h+=(B-h)*(1-Za(d,2*d,m))}}a[A]=Math.max(-8,Math.min(8,h))}return a}function Ou(e,t=.02,n={}){let{N:o,x0:s,z0:c,cw:a,ch:f,h:d}=e,u=Math.hypot(a,f),A=b=>{let r=new Float32Array(o*o);for(let p=0;p<o*o;p++)r[p]=b(p)?1e9:0;for(let p=0;p<o;p++)for(let y=0;y<o;y++){let I=p*o+y;if(!r[I])continue;let C=r[I];y>0&&(C=Math.min(C,r[I-1]+a)),p>0&&(C=Math.min(C,r[I-o]+f),y>0&&(C=Math.min(C,r[I-o-1]+u)),y<o-1&&(C=Math.min(C,r[I-o+1]+u))),r[I]=C}for(let p=o-1;p>=0;p--)for(let y=o-1;y>=0;y--){let I=p*o+y;if(!r[I])continue;let C=r[I];y<o-1&&(C=Math.min(C,r[I+1]+a)),p<o-1&&(C=Math.min(C,r[I+o]+f),y<o-1&&(C=Math.min(C,r[I+o+1]+u)),y>0&&(C=Math.min(C,r[I+o-1]+u))),r[I]=C}return r},i=A(b=>d[b]>t),l=A(b=>!(d[b]>t)),m=n3(e,t,i,l),h=new Uint8Array(o*o*4);t3(h,e);let x=K0(e,.075,.15,1.3,2.1),g=K0(e,.17,.3,5,9),w=to.has("band")?K0(e,.3,.3):null;for(let b=0;b<o;b++)for(let r=0;r<o;r++){let p=b*o+r,y=s+r*a,I=c+b*f,C=Math.max(r-1,0),Q=Math.min(r+1,o-1),R=Math.max(b-1,0),T=Math.min(b+1,o-1),M=(d[b*o+Q]-d[b*o+C])/((Q-C)*a),S=(d[T*o+r]-d[R*o+r])/((T-R)*f),k=Math.sqrt(M*M+1+S*S),_=(-M*.84+.242-S*.485)/k,L=Math.min(Math.max(1+.85*(_/.242-1),.75),1.3),F=.62*(x(r,b)-.5)+.38*(g(r,b)-.5);if(F=Math.tanh(4*F)*.5,L*=1+.3*F,w){let W=Math.hypot(15.3,5.4),q=((y-11.5)*15.3+(I- -7.7)*5.4)/(W*W),K=-5.4/W,O=15.3/W,X=(y-11.5)*K+(I- -7.7)*O+2.5*(w(r,b)-.5),oe=Za(-1,1.5,X)*(1-Za(4,14,X))*Za(-.1,.1,q)*(1-Za(.92,1.12,q));L*=1-.52*oe}let D=Math.min(1,Math.max(0,.5+(L-1)/.84));h[p*4+1]=Math.round(Math.min(i[p]/6,1)*255),h[p*4+2]=Math.round(D*255),h[p*4+3]=Math.round((.5+m[p]/16)*255)}let B=new Vo(h,o,o,ko,fo);B.magFilter=Ut,B.minFilter=Ut,B.generateMipmaps=!1,B.wrapS=B.wrapT=Hn,B.flipY=!1,B.needsUpdate=!0;let v=new vt(s-.5*a,c-.5*f,o*a,o*f),E=Nu([tc,oc,nc]);return{tex:B,wear:E,uniforms:{uBedTile:wn.bed,uTread:{value:E.texture},uTreadFrame:{value:E.frame},uTreeFoot:{value:new Le(n.trunk?.[0]??-1e3,n.trunk?.[2]??-1e3)},uStoneFrame:{value:new vt},uStoneHalf:{value:new Le},uHomeFrame:{value:new vt},uHomeHalf:{value:new Le},uGround:{value:B},uGroundBox:{value:v}}}}function Y0(e){let t=[];for(let n=0;n+1<e.length;n++){let o=e[Math.max(n-1,0)],s=e[n],c=e[n+1],a=e[Math.min(n+2,e.length-1)],f=Math.max(1,Math.ceil(Math.hypot(c[0]-s[0],c[1]-s[1])/.8));for(let d=0;d<f;d++){let u=d/f,A=u*u,i=A*u;t.push([0,1].map(l=>.5*(2*s[l]+(-o[l]+c[l])*u+(2*o[l]-5*s[l]+4*c[l]-a[l])*A+(-o[l]+3*s[l]-3*c[l]+a[l])*i)))}}return t.push(e[e.length-1]),t}var j0=e=>e.slice(1).reduce((t,n,o)=>t+Math.hypot(n[0]-e[o][0],n[1]-e[o][1]),0),tc=Y0(Gu),oc=Y0(Wu),nc=Y0(Uu),Zy=j0(tc),e4=j0(oc),t4=j0(nc),Ls=Mu,ea=yn+`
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
`;var Ho={half:55,near:200,far:700},qu={tan:.012,max:.5},rc=e=>e.toFixed(4),Fs="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",No=Ls+yn+`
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
 float shK=4096./uShSize.x,texM=${rc(2*Ho.half)}/uShSize.x,rFar=${rc(qu.max)}/texM;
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


 float w=mix(dmin,dz/n,.25)*${rc(Ho.far-Ho.near)}*${rc(qu.tan)}/texM;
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
`,r3=`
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
`;function an(e,t,n,o,{wind:s=!1,turf:c=!1,glass:a=!1,roof:f=!1,bark:d=!1,soft:u=!1,stiff:A=!1,skim:i=!1,trim:l=!1,leafy:m=!1,houseCentre:h=null,bank:x=null,ground:g=null}={}){let w=!!e.userData.glints,B=e.onBeforeCompile,v=e.customProgramCacheKey.bind(e);e.onBeforeCompile=E=>{B(E),(c||d||l)&&(E.uniforms.uGardenBrush=Ao()),f&&(E.uniforms.uLimeTile=wn.lime),E.vertexShader=E.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(E.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),l&&(E.uniforms.uHouseCentre={value:h},E.uniforms.uTimber=Bo()),c&&g&&Object.assign(E.uniforms,g.uniforms),c&&g&&x&&Object.assign(E.uniforms,{uSea:x.level,uBankTime:x.time});let b=c&&g&&!s;E.vertexShader=(b?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+Fs+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(f?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(s?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+E.vertexShader.replace("#include <project_vertex>",`${f?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${s?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${f?".012":i?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${A?"+uSceneSun*.9":""},1.);`}
   ${b?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(A||i)&&(E.vertexShader=`uniform vec3 uSceneSun;
`+E.vertexShader),d&&(E.vertexShader=`varying vec3 vWoodRest;
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWoodRest=position;`),E.fragmentShader=`varying vec3 vWoodRest;
`+r3+E.fragmentShader);let r=c&&g?`uniform mat4 uShMatrix;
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
`:"",p=i?`uniform mat4 uShMatrix;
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
   ${c||d||m||w?"":`shFaces=${f?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   float sceneVisibility=mix(1.,${c&&g?"apronShadow(vSceneGround)":i?"timberShadow()":"meadowShadow()"},uSceneLive);
   ${c?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${c&&g?"outgoingLight=gardenContact(groundDirt(groundPaint(outgoingLight,vSceneGround),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${c&&g&&x?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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
    ${to.has("house")?Tu:"outgoingLight*=1.-.22*roofFar*(1.-smoothstep(.0,.13,fract(v/.95)));"}

    ${Du}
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
  `,I=a?"vec2 q = vGlassUv;":"#include <opaque_fragment>";E.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(l?Ko+" uniform vec3 uHouseCentre;":"")+(f?" varying vec3 vRoofLocal, vSlopeNormal;"+Zr+Bi+xA:"")+`
`+No+(c&&g?ea:"")+(c&&g&&x?D1:"")+r+p+E.fragmentShader.replace(I,y+I)},e.customProgramCacheKey=()=>v()+"-scene-light-v414-"+(f?"hw-":"")+(A?"stiff-":"")+(i?"skim-":"")+(m?"leafy-":"")+(w?"glints-":"")+[s,c,a,f,d,u,l,!!g,!!(c&&g&&x)].join("-"),e.needsUpdate=!0}function Vu(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var{abs:es,min:oo,max:ta,sqrt:Ku}=Math,Br={x:2.229,z:1.014,w:1.4,d:.62},ac=Br;function So(e,t,n,o){let s=ta(es(e)-n,0),c=ta(es(t)-o,0);return Ku(s*s+c*c)}function a3(e,t){let{x:[n,o],z:[s,c]}=xt,a=So(e-(n+o)*.5,t-(s+c)*.5,(o-n)*.5,(c-s)*.5),f=So(e-ac.x,t-ac.z,ac.w*.5+.045,ac.d*.5+.048),d=So(e-1.466,t+8.19,.94,.54),u=.048+So(e-1.466,t+8.708,1.036,.298),A=oo(es(e+1.921),es(e-5.838)),i=.074+So(A,t-.927,.524,.208);return oo(a,f,d,u,i)}function Hs(e,t,n,o){if(!o||e<-9||e>-2||n<-11||n>-5)return 0;let s=o[0]*e+o[8]*n+o[12]-1.466,c=o[2]*e+o[10]*n+o[14]+8.38,a=oo(1,So(s,c,1.04,.485)/.53);return oo(0,.026-(t+o[13]))*(1-a*a*(3-2*a))}function Yu(e,t,n,o,s,c,a,f){if(t>=.6)return Hs(e,t,n,o);let d=s(e,n);if(d>=.25)return 0;let u=d-t,A=oo(1,(.25-d)/.1),i=A*A*(3-2*A);if(c){let l=1-.54*i;for(let m=a;m<a+2;m++){let h=c.getX(m),x=c.getZ(m),g=c.getY(m);(h*f.x)**2+(x*f.z)**2>.11**2||c.setXYZ(m,h*l,g+oo(0,-.016/f.y-g)*i,x*l)}}return(u-ta(.012,oo(.023,u)))*i}function Ns(e,t,n,o){let s=1/0;if(n&&e>-16&&e<14&&t>-19&&t<14&&(s=a3(n[0]*e+n[8]*t+n[12],n[2]*e+n[10]*t+n[14])),t>6&&t<22&&e>4&&e<17&&(s=oo(s,.96*ta(0,R1(e,t)))),t<-10&&e<0&&e>-17){let c=e+7.86,a=t+19.78;s=oo(s,So(.849*c+.529*a,.529*c-.849*a,.622,2.778))}if(e>18&&e<35&&t>-10&&t<6){let c=e-26.71,a=t+2.185,f=es(.788*c+.6157*a),d=es(.6157*c-.788*a);s=oo(s,So(f-.882,d-.338,.112,.111),.249+So(f,d,.954,.37))}if(e>2&&e<21&&t>-15&&t<0&&(s=oo(s,So(e-8.956,t+8.255,.109,.105),So(e-14.102,t+7.162,.109,.105))),o&&e>34){let c=e-o.x,a=t-o.z;s=oo(s,So(c,a,.27,.75),So(c-o.rug.f,a-o.rug.r,o.rug.halfF+.03,o.rug.halfR+.03),So(c-o.creel.f,a-o.creel.r,.34,.34))}return s}function J0(e,t){return .5+.31*Math.sin(2.32*e+2.83*t+.41*Math.sin(1.1*t-.3*e))+.19*Math.sin(4.17*e-5.16*t)}function ju(e,t,n,o,s){let c=e.attributes.position,a=e.attributes._height??e.attributes._height4,f=o?.tex?.image,d=o?.uniforms.uGroundBox.value,u=f?.data,A=f?.width,i=f?.height,l=t.x,m=t.z;return(h,x,g,w,B,v=0)=>{let E=Ns(h,g,n,s),b=1/0;if(u&&x<.6){let T=(h-d.x)*A/d.z-1,M=(g-d.y)*i/d.w-1,S=Math.floor(T),k=Math.floor(M),_=T-S,L=M-k;if(S>=0&&S<A-1&&k>=0&&k<i-1){let F=4*(S+k*A)+3,D=F+4*A,z=u[F]+(u[F+4]-u[F])*_,N=u[D]+(u[D+4]-u[D])*_,P=8-(z+(N-z)*L)*(16/255);if(P<2.3){if(P<.044)return 0;let H=Wi(h,g),U=J0(h,g),G=.075+.403*H-(.6-.36*H)*U,W=P-G;if(W<.133)return 0;E=oo(E,W*(.85+.15*oo(1,W/.75))),b=.22+.205*U+.54*P}else E=oo(E,P)}}if(E<.035)return 0;if(E>5.84||(E-.39)*v>.68)return 32767;let r=0,p=0;for(let T=w;T<w+B;T++){let M=c.getX(T)*l,S=c.getZ(T)*m;r=ta(r,M*M+S*S),p=ta(p,a.getX(T))}let y=Ku(r),I=.367*p,C=E-.022,Q=y+I,R=C<Q?C/Q:(C-I)/ta(1e-4,y);return b<1/0&&(p>b&&(R=oo(R,b/p)),p*oo(1,R)<.115)||R<.081?0:oo(32767,Math.floor(R*(32767/8)))}}var{smoothstep:oa}=Qt,sc=[];for(let[e,t]of[tc,oc,nc].entries()){let n=0;for(let o=1;o<t.length;o++){let[s,c]=t[o-1],a=t[o][0]-s,f=t[o][1]-c,d=Math.hypot(a,f);sc.push({x:s,z:c,along:n,route:e,len:d,u:a/d,v:f/d}),n+=d}}function Ju(e,t){let n=t===1?1:oa(e,1.14,2.4),o=t===0?oa(e,13,16):t===1?oa(e,14,16):oa(e,10,12);return n*(1-o)}function s3(e,t){let n=2,o,s,c;for(let i of sc){let l=e-i.x,m=t-i.z;if(Math.abs(l)>2||Math.abs(m)>2)continue;let h=l*i.u+m*i.v,x=m*i.u-l*i.v,g=Math.max(0,Math.min(h,i.len)),w=(h-g)**2+x*x;w>=n||(n=w,o=i,s=g,c=x)}if(!o)return 0;let a=o.route,f=o.along+s,d=Math.abs((c<0?-1:1)*Math.sqrt(n)-zs(f,a))/_s(f,a),u=1-oa(d,.22,1.13),A=oa(d,.75,1.16)*(1-oa(d,1.16,1.86));return Ju(f,a)*(-.072*u+A*(.023+.012*Math.sin(f*4.3)))}function i3(e,t,n,o){e.updateWorldMatrix(!0,!1);let s=e.geometry,c=s.attributes.position,a=s.index.array,f=e.matrixWorld,d=new j(0,1,0).transformDirection(f),u=new j().setFromMatrixScale(f);if(d.y<.999)throw Error("Expected upright island");let A=new Float32Array(c.count*3),i=new Uint8Array(c.count),l=new j,m=new Map;for(let h=0;h<c.count;h++){if(l.fromBufferAttribute(c,h).applyMatrix4(f),l.y<.09&&l.y>-.04){let x=M1(n,l.x,l.y,l.z,o);x!==l.y&&(c.setY(h,c.getY(h)+(x-l.y)/u.y),l.y=x)}if(l.x>-12&&l.x<28&&l.z>-19&&l.z<16&&l.y>.14){let x=s3(l.x,l.z)+Hs(l.x,l.y,l.z,t);x!==0&&(c.setY(h,c.getY(h)+x/u.y),l.y+=x,i[h]=1)}n&&l.y<.17&&l.y>-.058&&(l.z>13&&l.z<18&&l.x>8&&l.x<14||l.z<-16&&l.z>-21&&l.x>-11&&l.x<-6)&&(i[h]=1),l.toArray(A,h*3)}c.needsUpdate=!0;for(let h=0;h<a.length;h+=3){if(!(i[a[h]]||i[a[h+1]]||i[a[h+2]]))continue;let x=3*a[h],g=3*a[h+1],w=3*a[h+2],B=A[x],v=A[x+2],E=A[g]-B,b=A[g+2]-v,r=A[w]-B,p=A[w+2]-v,y=E*p-b*r;if(Math.abs(y)<1e-7)continue;let I={i:x,j:g,l:w,x:B,z:v,u:E,v:b,a:r,b:p,det:y};for(let C=Math.floor(B+Math.min(0,E,r));C<=B+Math.max(0,E,r);C++)for(let Q=Math.floor(v+Math.min(0,b,p));Q<=v+Math.max(0,b,p);Q++){let R=128*C+Q;m.has(R)||m.set(R,[]),m.get(R).push(I)}}return(h,x)=>{for(let g of m.get(Math.floor(h)*128+Math.floor(x))||[]){let w=h-g.x,B=x-g.z,v=(w*g.b-B*g.a)/g.det,E=(B*g.u-w*g.v)/g.det;if(v>=-1e-5&&E>=-1e-5&&v+E<=1.00001){let b=A[g.i+1],r=A[g.j+1]-b,p=A[g.l+1]-b;return{y:b+v*r+E*p,sx:(r*g.b-p*g.v)/g.det,sz:(p*g.u-r*g.a)/g.det}}}}}function c3([e,t,n],o){let s=Math.atan2(n,e),c=1+.075*Math.cos(3*s+o)+.035*Math.cos(5*s+2.3*o);return[e*c,t>0?t**.34*(1+.1*Math.sin(2.1*e+o)*Math.cos(1.7*n-o)):t,n*c]}function Xu(e,t,n,o){let s=i3(e,t,n,o),c=1366,a=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,f=[],d=[],u=[],A=[],i=[],l=new ft,m=0;function h(y,I,C,Q,R,T,M,S=!1){let k=s(y,I);if(!k||Math.abs(k.sx)+Math.abs(k.sz)>.65)return;l.set(M);let _=Math.cos(R),L=Math.sin(R);for(let q=0,K=1+5*(C>.12?9:6);q<K;q++)a();let F=Math.imul(Math.round(y*991),73856093)^Math.imul(Math.round(I*991),19349663)|1,D=()=>(F=Math.imul(F,1664525)+1013904223>>>0)/4294967296,z=C>.12,N=z?22:C>=.049?13:7,P=z?6:C>=.049?4:2,H=f.length/3,U=++m*.618034%1,G=Ki({lobes:[D()*6.28,D()*6.28,D()*6.28],deep:[.05+.09*D(),.03+.05*D(),.04*D()],lean:(D()-.5)*.5,off:[(D()-.5)*.3,(D()-.5)*.3],big:z}),W=6.28*U;Yi(S?(q,K)=>c3(G(q,K),W):G,N,P,H,(q,K,O,X)=>{let oe=_*C*q-L*Q*O,ee=L*C*q+_*Q*O,ae=k.y+k.sx*oe+k.sz*ee,te=X===0?s(y+oe,I+ee):null;f.push(y+oe,te?Math.min(te.y,ae)-.012-.05*C:ae+T*K,I+ee),d.push(l.r,l.g,l.b),A.push(S?-C:C),i.push(U,S?1-Math.max(0,Math.cos(-.34+(Math.PI/2+.34)*(X/P)**.62)):K)},u,S?.62:1)}let x=[11310198,12493958,12034437,9865077,14401427,11702640];for(let y of sc){let I=a()*y.len,C=y.along+I,Q=y.route;if(Ju(C,Q)<.78||a()<.25)continue;let R=a()<.5?-1:1,T=zs(C,Q)+R*_s(C,Q)*(.62+a()*.51),M=y.x+y.u*I-y.v*T,S=y.z+y.v*I+y.u*T,k=Math.atan2(y.v,y.u),_=a()<.39?.122+a()*.1:.052+a()*.05;h(M,S,_*1.12,_*(.8+.26*a()),k+a()*2-1,.009+.055*_,x[Math.floor(a()*5)],!0)}let g=u.length,w=f.length/3,B=0;if(n){let C=function(Q,R,T,M,S,k){let _=Math.cos(T),L=Math.sin(T);for(let F=0;F<S;F++){let D=F?M*(.09+.49*a()**2):M,z=F?(a()-.5)*k:0,N=F?(a()-.5)*(.34+.65*D):0,P=Q+_*z-L*N,H=R+L*z+_*N,U=s(P,H);if(!U||U.y<o-.23*D||U.y>o+.04||I.some(([q,K,O])=>(P-q)**2+(H-K)**2<(.88*(D+O))**2))continue;I.push([P,H,D]);let G=.002+D*(.21+.24*a()),W=y[Math.floor(a()*y.length)];h(P,H,D,D*(.55+.33*a()),T+.9*(a()-.5),G,W)}};c=941;let y=[8552050,9073496,6643286,9535601,11244652,12692878],I=[];C(9.49,15.72,-.89,.108,18,1.37),C(10.1,15.43,-.76,.037,10,.79),C(11.73,14.64,.34,.065,13,1),C(12.45,15.28,.79,.15,17,1.32),C(12.01,15.11,.66,.048,8,.66),C(-9.76,-17.37,-.7,.106,12,.92),C(-8.09,-18.62,-.58,.096,13,1.17),c=409,B=u.length;for(let Q of sc){if(Q.route===1)continue;let R=Q.route===0?13.6:10.2,T=_s(Q.along,Q.route);if(!(Q.along<R))for(let M=0;M<2;M++){let S=a()*Q.len,k=M%2?1:-1,_=a()<.34,L=_?.085+.1*a():.026+.045*a(),F=zs(Q.along+S,Q.route)+k*T*(.66+.42*a()),D=Q.x+Q.u*S-Q.v*F,z=Q.z+Q.v*S+Q.u*F,N=s(D,z);if(!(!N||N.y<o+.012||I.some(([P,H,U])=>(D-P)**2+(z-H)**2<(L+U)**2))){I.push([D,z,L]),h(D,z,L,L*(.55+.3*a()),a()*6,.01+.17*L,x[Math.floor(a()*5)]);for(let P=0;P<1+(_?1:0);P++){let H=6.28*a(),U=L*1.3+.22*a(),G=.01+.022*a();h(D+U*Math.cos(H),z+U*Math.sin(H),G,G*(.55+.4*a()),a()*5,.005+.3*G,x[Math.floor(a()*6)])}}}}}let v=new at;v.setAttribute("position",new ze(f,3)),v.setAttribute("color",new ze(d,3)),v.setAttribute("girth",new ze(A,1)),v.setAttribute("worn",new ze(i,2)),v.setIndex(u),v.computeVertexNormals();let E=new Ie(v,new it({vertexColors:!0,side:lt}));E.name="path_shale",E.userData.shingleTriangles=(u.length-g)/3,E.userData.landingTriangles=B?(u.length-B)/3:0;let b=u.length>g;b&&(E.onBeforeRender=(y,I,C)=>{let{x:Q,y:R,z:T}=C.position,M=(Q-11)**2+(T-15)**2+R*R<36**2||(Q+9)**2+(T+18)**2+R*R<36**2;v.setDrawRange(0,M?u.length:g)});let r=b?`
    if(gl_VertexID>=${w}){
      vec3 offset=position-cameraPosition;
      transformed.y-=.112*smoothstep(400.,1024.,dot(offset,offset));
    }`:"",p=E.material;return p.customProgramCacheKey=()=>"worn-path-"+w,p.onBeforeCompile=y=>{y.uniforms.uGardenBrush=Ao(),y.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn,vWornAt,vWornN;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      ${r}
      vWorn=vec3(worn,girth);vWornAt=position;vWornN=normal;`),y.fragmentShader=yn+`varying vec3 vWorn,vWornAt,vWornN;
`+Ya+y.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(v)*vec3(1.16,1.,.76),.45)*k,.74*up); }`)},E}function $u(e,t,n,o,s){let c=[],a=[],f=[],d=[],u=[-1,1],A=2477,i=()=>(A=Math.imul(A,1664525)+1013904223>>>0)/4294967296;function l(m,h){let x=Wi(m,h),g=J0(m,h);if(x>.46||i()+.92*x>1.13*g-.28||Ns(m,h,n,o)<.63)return;let w=e(m-.18,h)-e(m+.18,h),B=e(m,h-.18)-e(m,h+.18),v=Math.atan2(B,w),E=v+.8*(i()-.5),b=Math.cos(v),r=Math.sin(v),p=.62+.25*g+.36*i(),y=new ft(6260064),I=new ft(13752944).lerp(new ft(10009956),i());for(let C=0;C<4;C++){let Q=E+(C-1.5)*.69+.46*(i()-.5),R=Math.cos(Q),T=Math.sin(Q),M=(i()-.5)*.11,S=.039+.043*(C%2),k=m-b*S-r*M,_=h-r*S+b*M,L=e(k,_)-.017,F=p*(.094+.097*i()),D=p*(.154+.184*i()),z=p*(.009+.007*i()),N=(.95+.2*i())*F,P=Math.min(.57,Math.sqrt(2.2*N)),H=I.clone().multiplyScalar(.85+.32*i()),U=y.clone().lerp(H,.26),G=y.clone().lerp(H,.61),W=c.length/3,q=C%2?.6:-.6,K=(O,X,oe,ee,ae)=>{let te=oe+q*O*(1-ae)*.28;c.push(k+R*O-T*te,L+X+q*oe,_+T*O+R*te);let $=oe<0?.89:1.06;a.push(ee.r*$,ee.g*$,ee.b),f.push(k,L,_,ae*P)};for(let O of u)K(0,0,O*z*.12,y,0);for(let O of u)K(.23*D,.41*F,O*z*.89,U,.33);for(let O of u)K(.56*D,.755*F,O*z*.53,G,.66);K(D,N,0,H,1);for(let O=W;O<W+4;O+=2)d.push(O,O+2,O+1,O+1,O+2,O+3);d.push(W+4,W+6,W+5)}}if(s){let{N:m,x0:h,z0:x,cw:g,ch:w,h:B}=s,v=.0225;for(let E=0;E<m-1;E++)for(let b=0;b<m-1;b++){let r=b+m*E,p=B[r],y=B[r+1],I=B[r+m],C=h+(b+.5)*g,Q=x+(E+.5)*w;p<v!=y<v&&l(C+g*(v-p)/(y-p),Q),p<v!=I<v&&l(C,Q+w*(v-p)/(I-p))}}return X0(c,a,f,d,t,"path_grass")}function X0(e,t,n,o,s,c,a=null){let f=new at;f.setAttribute("position",new ze(e,3)),f.setAttribute("color",new ze(t,3)),f.setAttribute("baseAndT",new ze(n,4)),f.setIndex(o);let d=new Float32Array(e.length);for(let i=1;i<d.length;i+=3)d[i]=1;f.setAttribute("normal",new Ue(d,3));let u=new it({side:lt,vertexColors:!0});u.customProgramCacheKey=()=>a?"verge-near":"verge",u.onBeforeCompile=i=>{i.fragmentShader&&(i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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

    `)};let A=new Ie(f,u);return A.name=c,A}var{min:el,max:l3,abs:ic,sin:$0,cos:Z0,sqrt:f3,PI:A3}=Math;function u3(e,t){return ic(e-Br.x)<Br.w/2+.12&&t>0||ic(e-1.466)<1.16&&t<-7?0:t>0&&el(ic(e+1.921),ic(e-5.838))<.62?.55:1}function Zu(e,t,n,o=!1){let s=[],c=[],a=[],f=[],d=new nt().fromArray(n).invert(),u=4127,A=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,i=new j,l=new j,m=[new ft(4550730),new ft(9682278)],h=[new ft(6717498),new ft(12898406)],x=[new ft(9075524),new ft(15519882)];function g(p,y,I,C,Q,R,T,M,[S,k],_){let L=s.length/3,F=-Q,D=C,z=.86+.28*A(),N=(P,H)=>{let U=M*P*P,G=T*H*(P<.01?.45:1),W=S.clone().lerp(k,P**1.2);s.push(p+C*U+F*G,y+R*P*(1-.13*P*M/R),I+Q*U+D*G);let q=z*(H<0?.9:1.05)*(.62+.38*el(1,P*2.4));c.push(W.r*q,W.g*q,W.b*q),a.push(p,y,I,P*_)};N(0,-1),N(0,1),N(.42,-1),N(.42,1),N(.78,-.62),N(.78,.62),N(1,0);for(let P=L;P<L+4;P+=2)f.push(P,P+2,P+1,P+1,P+2,P+3);f.push(L+4,L+6,L+5)}let{x:[w,B],z:[v,E]}=xt;for(let[p,y,I,C,Q,R,T]of[[w,E,1,0,0,1,B-w],[w,v,1,0,0,-1,B-w],[w,v,0,1,-1,0,E-v],[B,v,0,1,1,0,E-v]])for(let M=-.04;M<T+.04;M+=.06+.085*A()){let S=.5+.5*$0(M*2.1+p*3+y)*Z0(M*.83+y*2+1),k=.015+.1*A()*A(),_=p+I*M+Q*k,L=y+C*M+R*k,F=u3(_,L),D=A(),z=A()<.13,N=A()<.1,P=A();if(!F||D>.34+.8*S)continue;i.set(_,0,L).applyMatrix4(d);let H=e(i.x,i.z)+Hs(i.x,e(i.x,i.z),i.z,n)-.03,U=F*(.17+.32*S*(.45+.55*A())),G=o?3:z?4:5;for(let W=0;W<G;W++){let q=((W+.5)/G-.5)*A3*.92+(A()-.5)*.35,K=Q*Z0(q)+I*$0(q),O=R*Z0(q)+C*$0(q);l.set(K,0,O).transformDirection(d);let X=N&&W===1,oe=U*(X?1.45:.62+.55*A())*(z?.62:1),ee=X?.0045:z?.03+.014*A():.014+.013*A();g(i.x+(A()-.5)*.05*l.z,H,i.z-(A()-.5)*.05*l.x,l.x,l.z,oe,ee*(o?1.35:1),oe*(X?.22:z?.95:.34+.5*A()),X?x:P+.3*A()>.58?h:m,el(.42,f3(l3(.02,oe))*.62))}}let b=X0(s,c,a,f,t,"wall_grass"),r=b.geometry.index;return b.userData.lod={near:r,far:new Ue(new r.array.constructor(0),1),on:"near"},b}var ed=1,td=e=>e.toArray?e.toArray():e,d3=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],cc=e=>{let t=Math.hypot(e[0],e[1],e[2]);return[e[0]/t,e[1]/t,e[2]/t]},od=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],tl=(e,t)=>e[t].kids.reduce((n,o)=>e[o].r>e[n].r?o:n,e[t].kids[0]);function h3(e,t,n){return tl(e,t)===n?Math.min(e[t].r,e[n].r*1.25):e[n].r*1.08}function nd(e,t,n,o){let s=(f,d)=>cc(d3(td(e[d].p),td(e[f].p))),c=s(t,n);if(o===0&&e[t].parent>=0&&tl(e,t)===n){let f=s(e[t].parent,t);c=cc([c[0]+f[0],c[1]+f[1],c[2]+f[2]])}if(o===1&&e[n].kids.length){let f=s(n,tl(e,n));c=cc([c[0]+f[0],c[1]+f[1],c[2]+f[2]])}let a=cc(od(c,Math.abs(c[1])<.95?[0,1,0]:[1,0,0]));return{t:c,u:a,w:od(c,a)}}var rd=e=>{let t=Math.sin(e*12.9898+4.1)*43758.5453;return .05+.95*(t-Math.floor(t))},lc=`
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
}`;function ad({grown:e,atlas:t,barkMap:n,leafCutout:o,domes:s,sun:c,shadow:a,shadowFrag:f,tree:d,time:u,paint:A,trunk:i,wind:l,sceneSun:m,sceneLive:h}){let{nodes:x,L:g}=e,w=new j(0,1,0),B=c.value.clone().normalize().lerp(new j(.92,.6,-.1).normalize(),.45).normalize(),v=(ie,ge)=>{let re=ie.clone().normalize(),se=new j().crossVectors(Math.abs(re.y)<.95?w:new j(1,0,0),re).normalize(),Ce=new j().crossVectors(re,se),Se=new Map,Be=De=>Math.floor(De.dot(se)/ge)*4096+Math.floor(De.dot(Ce)/ge);for(let De of g){let ne=Be(De.c),ve=De.c.dot(re),Ae=Se.get(ne);(Ae===void 0||ve>Ae)&&Se.set(ne,ve)}return De=>{let ne=0,ve=0,Ae=Math.floor(De.dot(se)/ge),Me=Math.floor(De.dot(Ce)/ge);for(let V=-1;V<=1;V++)for(let fe=-1;fe<=1;fe++){let be=Se.get((Ae+V)*4096+Me+fe);if(be!==void 0){let Re=V||fe?.5:1;ne+=be*Re,ve+=Re}}return ve?Math.max(0,ne/ve-De.dot(re)):0}},E=v(B,.35),b=v(new j(.1,1,.05),.45),r=s.map(ie=>({c:new j(...ie.c),r:new j(...ie.r)})),p=ie=>{let ge=-1e9,re=w.clone();for(let se of r){let Ce=ie.clone().sub(se.c).divide(se.r),Se=1-Ce.length();Se>ge&&(ge=Se,re=Ce.divide(se.r).normalize())}return re},y=ie=>Object.assign(ie.uniforms,{uSunG:{value:B},uTrunkSway:d.uTrunk,uTreeBase:d.uBase,uTreeHeight:d.uHeight,uGTime:u,uWindDir:{value:l.dir},uWindAdv:{get value(){return l.adv}},uRock:d.uFlutter,uPaintV:{value:A.tex},uPaintBox:{value:A.box},uShMatrix:a.matrix,uShMap:a.map,uShSize:a.size,uShOn:a.on,uShLite:a.lite}),I=[],C=[],Q=[],R=[],T=[],M=[],S=[],k=[],_=[];g.forEach((ie,ge)=>{let re=new j().crossVectors(ie.n,ie.t).normalize(),se=ie.s*.4,Ce=ie.s*.55,Se=Math.exp(-.5*E(ie.c)),Be=Math.exp(-.42*b(ie.c)),De=p(ie.c),ne=x[ie.k].p,ve=rd(ie.k),Ae=ie.cell%4/4,Me=(ie.cell/4|0)/4,V=.01,fe=ge*4;for(let[be,Re,Qe,tt]of[[-1,-.15,0,0],[1,-.15,1,0],[1,1.85,1,1],[-1,1.85,0,1]])I.push(ie.c.x+re.x*be*se+ie.t.x*Re*Ce,ie.c.y+re.y*be*se+ie.t.y*Re*Ce,ie.c.z+re.z*be*se+ie.t.z*Re*Ce),C.push(Ae+V+Qe*(.25-2*V),Me+V+(1-tt)*(.25-2*V)),Q.push(Se,Be),R.push(ie.c.x,ie.c.y,ie.c.z),T.push(ie.seed),M.push(ie.n.x,ie.n.y,ie.n.z),S.push(De.x,De.y,De.z),k.push(ne.x,ne.y,ne.z,ve);_.push(fe,fe+1,fe+2,fe,fe+2,fe+3)});let L=new at;L.setAttribute("position",new ze(I,3)),L.setAttribute("uv",new ze(C,2)),L.setAttribute("aLight",new ze(Q,2)),L.setAttribute("aLeaf",new ze(R,3)),L.setAttribute("aSeed",new ze(T,1)),L.setAttribute("aLeafN",new ze(M,3)),L.setAttribute("aHull",new ze(S,3)),L.setAttribute("aClus",new ze(k,4)),L.setIndex(_),L.computeBoundingSphere();let F=new it({map:t,alphaTest:.5,side:lt});F.onBeforeCompile=ie=>{y(ie),ie.vertexShader=`attribute vec2 aLight; attribute vec3 aLeaf; attribute float aSeed; attribute vec3 aLeafN; attribute vec3 aHull; attribute vec4 aClus;
      uniform vec3 uSunG; uniform mat4 uShMatrix; uniform sampler2D uPaintV; uniform vec4 uPaintBox;
      varying vec4 vShCoord; varying float vLit, vSky, vGlow, vUnder, vSeed, vPaint, vPW, vClus, vFar;
${lc}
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
      #include <opaque_fragment>`)},F.customProgramCacheKey=()=>"grown-leaves-2";let D=new Ie(L,F);D.name="GrownLeaves",D.castShadow=!0,D.renderOrder=1;let z=(ie,ge)=>{let re=new Nr({depthPacking:Hr});return re.onBeforeCompile=se=>{y(se),se.vertexShader=ie(se.vertexShader)},re.customProgramCacheKey=()=>ge,re};D.customDepthMaterial=z(ie=>`attribute vec3 aLeaf; attribute float aSeed; attribute vec4 aClus;
${lc}
`+ie.replace("#include <project_vertex>",`
      { float h = clamp((aLeaf.y - uTreeBase) / max(uTreeHeight, 1.0), 0.0, 1.0);
        vec3 rel = transformed - aLeaf; float f = .10 * sin(uGTime * 3.1 + aSeed * 37.) * h;
        vec3 q = aLeaf + rel + vec3(0., f * rel.x, f * rel.z * .5);
        q = aClus.xyz + rockAbout(q - aClus.xyz, aClus.xyz, aClus.w);
        transformed = q + trunkShift(aLeaf.y); }
      #include <project_vertex>`),"grown-leaves-depth-v2");let N=[],P=[],H=[],U=[],G=[],W=[],q=[],K=[],O=new Float32Array(x.length);for(let ie=1;ie<x.length;ie++)O[ie]=O[x[ie].parent]+x[ie].p.distanceTo(x[x[ie].parent].p);let X=i.uv.v0+i.uv.dv*(x[0].p.y-i.cutY),oe=i.uv.dv,ee=i.uv.u0+.5,ae=new Int32Array(x.length).fill(-1);for(let ie=e.hangFrom;ie<x.length;ie++){let ge=ie;for(;ge>=e.hangFrom;)ge=x[ge].parent;ae[ie]=ge}let te=(ie,ge)=>[Math.exp(-.5*E(ie)),Math.exp(-.42*b(ie)),ge],$=(ie,ge,re,se,Ce,Se,Be)=>{let[De,ne]=te(ie,re);for(let ve=0;ve<=se;ve++){let Ae=ve/se*Math.PI*2,Me=[0,1,2].map(V=>ge.u[V]*Math.cos(Ae)+ge.w[V]*Math.sin(Ae));Be.push(N.length/3),N.push(ie.x+Me[0]*re,ie.y+Me[1]*re,ie.z+Me[2]*re),P.push(...Me),H.push(ee+ed*ve/se,Ce),U.push(ee+ed*ve/se,Ce),G.push(0),W.push(De,ne,re),q.push(...Se)}};for(let ie=1;ie<x.length;ie++){let ge=x[ie],re=ge.parent,se=x[re];if(ge.p.distanceTo(se.p)<1e-4)continue;let Ce=h3(x,re,ie),Se=Math.max(Ce,ge.r),Be=Se>.15?16:Se>.08?12:Se>.03?6:4,De=[],ne=[],ve=ae[ie]>=0?[x[ae[ie]].p.x,x[ae[ie]].p.y,x[ae[ie]].p.z,rd(ae[ie])]:[0,0,0,0];$(se.p,nd(x,re,ie,0),Ce,Be,X+oe*O[re],ve,De),$(ge.p,nd(x,re,ie,1),ge.kids.length?ge.r:ge.r*.12,Be,X+oe*O[ie],ve,ne);for(let Ae=0;Ae<Be;Ae++)K.push(De[Ae],ne[Ae],De[Ae+1],De[Ae+1],ne[Ae],ne[Ae+1])}let Z=e.junction,me=N.length/3;if(Z){let ie=new j;for(let ge=0;ge<Z.count;ge++){ie.fromArray(Z.P,ge*3);let[re,se]=te(ie,.25);N.push(Z.P[ge*3],Z.P[ge*3+1],Z.P[ge*3+2]),P.push(Z.N[ge*3],Z.N[ge*3+1],Z.N[ge*3+2]),H.push(Z.UV[ge*2],Z.UV[ge*2+1]),U.push(Z.UV2[ge*2],Z.UV2[ge*2+1]),G.push(Z.W[ge]),W.push(re,se,.25),q.push(0,0,0,0)}for(let ge of Z.I)K.push(me+ge)}let ue=new at;ue.setAttribute("position",new ze(N,3)),ue.setAttribute("normal",new ze(P,3)),ue.setAttribute("uv",new ze(H,2)),ue.setAttribute("aUv2",new ze(U,2)),ue.setAttribute("aBlend",new ze(G,1)),ue.setAttribute("aLight",new ze(W,3)),ue.setAttribute("aRock",new ze(q,4)),ue.setIndex(K),ue.computeBoundingSphere();let le=new it({map:n||Object.assign(new Vo(new Uint8Array([140,110,80,255]),1,1),{needsUpdate:!0})});le.onBeforeCompile=ie=>{y(ie),Object.assign(ie.uniforms,{uSceneSun:m,uSceneLive:h,uForkY:{value:x[0].p.y}}),ie.vertexShader=`attribute vec3 aLight; attribute vec2 aUv2; attribute float aBlend; attribute vec4 aRock; uniform mat4 uShMatrix;
      varying vec4 vShCoord; varying float vSunB, vSkyB, vBlend, vGirth; varying vec3 vNB, vWB; varying vec2 vUv2;
${lc}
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
      #include <opaque_fragment>`)},le.customProgramCacheKey=()=>"grown-bark-2";let pe=new Ie(ue,le);pe.name="GrownBark",pe.castShadow=!0,pe.customDepthMaterial=z(ie=>`attribute vec4 aRock;
${lc}
`+ie.replace("#include <project_vertex>",`
      { vec3 P0 = transformed;
        if (aRock.w > 0.) transformed = aRock.xyz + rockAbout(transformed - aRock.xyz, aRock.xyz, aRock.w);
        transformed += trunkShift(P0.y); }
      #include <project_vertex>`),"grown-bark-depth-v2");let he=new Wt(.27,.42,1,10,1,!0),[Te,Fe]=[new j(...i.base),x[0].p],ke=new Ie(he,new it({colorWrite:!1,depthWrite:!1}));ke.position.copy(Te).lerp(Fe,.5),ke.scale.set(1,Te.distanceTo(Fe),1),ke.quaternion.setFromUnitVectors(w,Fe.clone().sub(Te).normalize()),ke.castShadow=!0,ke.name="GrownTrunkShadow";for(let ie of[pe,D,ke])ie.userData.shadowDynamic=!0;return console.info(`tree: grown, ${x.length} nodes (${x.length-e.hangFrom} hanging), ${g.length} leaves, ${K.length/3} bark triangles (${Z?Z.I.length/3:0} the fork's)`),[pe,D,ke]}var m3=843534932,p3=80,g3=20,v3=18,x3=18;function sd(e){let t=new DataView(e);if(t.getUint32(0,!0)!==m3)throw new Error("tree-grown.bin: not a grown tree (TRG2)");let n=t.getUint32(4,!0),o=t.getUint32(8,!0),s=[0,1,2].map(m=>t.getFloat32(12+m*4,!0)),c=m=>t.getFloat32(40+m*4,!0),a=t.getUint32(32,!0),f=t.getUint32(36,!0),d={cutY:t.getFloat32(24,!0),hangFrom:t.getUint32(28,!0),run:{u0:c(0),v0:c(1),dv:c(2)},treeBox:[[c(3),c(4),c(5)],[c(6),c(7),c(8)]],nodes:[],L:[],junction:null},{nodes:u,L:A}=d,i=p3;for(let m=0;m<n;m++,i+=g3){let h={p:new j(t.getFloat32(i,!0),t.getFloat32(i+4,!0),t.getFloat32(i+8,!0)),r:t.getFloat32(i+12,!0),parent:t.getInt32(i+16,!0),kids:[]};u.push(h),h.parent>=0&&u[h.parent].kids.push(m)}let l=m=>t.getInt8(i+m)/127;for(let m=0;m<o;m++,i+=v3)A.push({c:new j(s[0]+t.getInt16(i,!0)/1e3,s[1]+t.getInt16(i+2,!0)/1e3,s[2]+t.getInt16(i+4,!0)/1e3),n:new j(l(6),l(7),l(8)).normalize(),t:new j(l(9),l(10),l(11)).normalize(),s:.1+t.getUint8(i+12)/255*.4,cell:t.getUint8(i+13),seed:t.getUint8(i+14)/255,k:t.getUint16(i+16,!0)});if(a){let m=d.junction={count:a,P:new Float32Array(a*3),N:new Float32Array(a*3),UV:new Float32Array(a*2),UV2:new Float32Array(a*2),W:new Float32Array(a),I:new Uint16Array(f)};for(let h=0;h<a;h++,i+=x3){for(let x=0;x<3;x++)m.P[h*3+x]=s[x]+t.getInt16(i+x*2,!0)/1e3,m.N[h*3+x]=t.getInt8(i+6+x)/127;m.W[h]=t.getUint8(i+9)/255;for(let x=0;x<2;x++)m.UV[h*2+x]=t.getInt16(i+10+x*2,!0)/2048,m.UV2[h*2+x]=t.getInt16(i+14+x*2,!0)/2048}for(let h=0;h<f;h++,i+=2)m.I[h]=t.getUint16(i,!0)}return d.origin=s,d}var na={x0:21.507,x1:37.507000000000005,y0:3.114,y1:21.114,trunk_base_world:[29.507,1.114,-3.097],painted_crown_extent_m:{dx:[-3.4000000000000004,6.9],dy:[4.3,15.2]},reference_trunk_base_px:[3013,1060],px_per_m:30.624,note:"V223: keep-probability of a leaf by its drawn (x, y) in the world; the painting crown relative to its own trunk base, placed on ours (scripts/crown_mask.py)"};var w3=to.has("house"),id={front:4.24,rear:4.28};function cd(e,t,n,o,s,c,a){let f=u=>new t.Color(...u.map(A=>A/255)).convertSRGBToLinear(),d={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:f(n.lit_srgb)},uFrontLit:{value:f(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:f(n.shade_srgb)},uRearShade:{value:f(n.rear_shade_srgb)},uPlasterMedian:{value:f(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:f([127,128,110])},uPlasterSun:o,uPlasterLive:a,uLimeTile:wn.lime,uShMatrix:s.matrix,uShMap:s.map,uShSize:s.size,uShOn:s.on,uShLite:s.lite,uHwOpen:rn.rect,uHwOpenWall:rn.wall,uHwOpenKind:rn.kind};e.onBeforeCompile=u=>{Object.assign(u.uniforms,d),u.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+Bi+Zr+Ru+c.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+u.fragmentShader.replace("#include <opaque_fragment>",`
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

      ${ku}


      { vec4 B=uWearBounds; vec2 span=B.zw-B.xy; float west=step(q.x,.5*(B.x+B.z));


        vec2 mid_=.5*(B.xy+B.zw), walk=q, in_=max(vec2(0.),vec2(.30)-(.5*span-abs(q-mid_)));
        if(min(in_.x,in_.y)>0.){ vec2 turned=.60*atan(in_,in_.yx)/1.570796; walk+=sign(q-mid_)*(wall>.5?vec2(0.,turned.y-in_.y):vec2(turned.x-in_.x,0.)); }
        float round_=wall>.5?mix(walk.y-B.y,span.y+span.x+B.w-walk.y,west):mix(walk.x-B.z,span.y+B.z-walk.x,behind);
        round_*=43.2/(2.*(span.x+span.y));
        vec2 rake=vec2(dot(key,vec3(n.z,0.,-n.x)),key.y);
        outgoingLight*=limeRelief(vec2(round_,vPlasterLocal.z),rake,light); }


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z));
      ${w3?`{


        float far=smoothstep(30.,55.,max(1./gl_FragCoord.w,60.));


        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${id.rear},${id.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var E3={z:.958,top:4.55},b3={z:.99,top:4.538};function ld({v:e,tri:t,rod:n,grain:o,mark:s}){let c=Un[0],a=(c.x[0]+c.x[1])/2,f=9794382,d=7096885,u=5850422,A=12161886,i=(g,w,B,v,E)=>{t(g,w,B,E),t(g,B,v,E)};function l(g,w,B,v,E,b,r,p,y,I,C=!1){let Q=M=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([S,k])=>{let _=S*E/2,L=k*b/2,F=g(w+_,B+L,v+M);return F.uv=C?[L+B,_+w+M,.8]:[_+w,L+B+M,.8],F}),R=Q(0),T=Q(r);o(M=>M.uv),i(...T,p),i(...R.slice().reverse(),y);for(let M=0;M<4;M++){let S=(M+1)%4;i(R[M],R[S],T[S],T[M],M===2?I:y)}o(null)}function m(g,w){let B=-6.91+.558*w,v=4.218,E=.683*w,b=(R,T=0)=>{let M=.043-T;return[g(B-M,v+T,R),g(B+M,v+T,R),g(B+M,v+.144,R),g(B-M,v+.144,R)]},r=b(.01),p=b(.244),y=b(.25,.005);for(let R of[0,1,3]){let T=(R+1)%4;o(M=>[M.z+E,(R?M.y:M.x)+.59*E,.8]),i(r[R],r[T],p[T],p[R],d),i(p[R],p[T],y[T],y[R],f)}let I=.33*Math.sin(w*2.64);o(R=>{let T=R.x-a-B,M=T/.038+I;return[E+1.6*T,.37*E+.87*(R.y-v)-.016*M*M,.9]});let C=y[0],Q=y[3];for(let R=1;R<=4;R++){let T=y[0].clone().lerp(y[1],R/4),M=y[3].clone().lerp(y[2],R/4);i(C,T,M,Q,f),C=T,Q=M}o(null)}function h(){let g=(r,p,y)=>e(a+r,p,c.hinge[1]+y),B={x:a+-1.11,z:c.hinge[1]+.235,plate:s()};l(g,-1.11,1.58,.031,.094,.224,.052,u,4470061,A),B.arm=s(),n(g(-1.11,1.65,.054),g(-1.11,1.7,.235),.015,u),n(g(-1.11,1.7,.235),g(-1.11,1.636,.235),.012,A);let v=(r,p,y)=>g(-1.11+y*Math.cos(r*Math.PI/3),p,.235+y*Math.sin(r*Math.PI/3)),E=[[1.274,.005],[1.315,.083],[1.335,.094],[1.55,.115],[1.568,.141],[1.636,.034],[1.656,.023]];function b(r,p){for(let y=r;y<p;y++){let[I,C]=E[y],[Q,R]=E[y+1];for(let T=0;T<6;T++)i(v(T,I,C),v(T,Q,R),v(T+1,Q,R),v(T+1,I,C),[u,A,T%2?16764800:16770722,u,7823428,A][y])}}B.hood=s(),b(3,6),B.glass=s(),b(2,3),B.cage=s();for(let r=0;r<6;r++)n(v(r,1.33,.095),v(r,1.556,.122),.007,u);B.foot=s(),b(0,2),B.end=s();for(let r=0;r<23;r++)m(g,r);return x(e,E3),B}function x(g,{z:w,top:B}){let v=-5.355,E=0;for(;v<8.285;){let b=Math.min(.36+.13*(.5+.5*Math.sin(E*2.39)),8.285-v),r=B+.006*Math.sin(E*1.73),p=.004*Math.sin(E*3.1+.6);l(g,v+b/2,(r+B-.08)/2,w-.03+p,b+.001,r-B+.08,.03,[10324588,10982517,9732452][E%3],8219731,11574396),v+=b,E++}l(g,1.465,B-.041,w-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:h,rear:()=>x((g,w,B)=>e(2.93-g,w,-7.025-B),b3)}}function fd(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),s=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>s&&o>4.3&&e.setY(t,s)}}var $n={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},ts={v:.508,height:.056,run:.42};function Ad(e){let{position:t,uv:n}=e.attributes,o=e.index,s=new Set,c=new Set;for(let f=0;f<o.count;f+=3){let d=[o.getX(f),o.getX(f+1),o.getX(f+2)],u=d.every(A=>(t.getX(A)<-4.95||t.getX(A)>7.87)&&t.getY(A)>4.3&&n.getY(A)>.74&&n.getY(A)<.775);d.forEach(A=>(u?s:c).add(A))}let a=0;for(let f of s)if(!c.has(f)){let d=t.getX(f),u=t.getY(f),A=t.getZ(f),i=u+.8167*Math.abs(A+3.5125)-8.057,l=Math.min(1,Math.max(0,d<0?-4.98-d:d-7.91)/.4);n.setXY(f,A*ts.run,ts.v+ts.height*Math.min(1,Math.max(0,l>.9?.5+i*3.2:l*.5))),a++}return{count:a,shared:s.size-a}}function ud(e){let{position:t,uv:n}=e.attributes,o=e.index,s=l=>{let m=t.getX(l),h=t.getY(l),x=t.getZ(l);return(m<$n.x[0]||m>$n.x[1])&&h>$n.y[0]&&h<$n.y[1]&&x>$n.z[0]&&x<$n.z[1]},c=l=>t.getX(l)>7.89&&t.getY(l)>.004&&t.getY(l)<.09&&t.getZ(l)>-5.85&&t.getZ(l)<-4.57,a=l=>t.getX(l)>7.88&&t.getX(l)<7.915&&t.getZ(l)>.705&&t.getZ(l)<.74&&t.getY(l)>3.9&&t.getY(l)<4.74,f=new Set,d=new Set,u=0,A=0;for(let l=0;l<o.count;l+=3){let m=[o.getX(l),o.getX(l+1),o.getX(l+2)];if(m.every(c)){for(let x=1;x<3;x++)o.setX(l+x,m[0]);u++}if(m.every(a)){for(let x=1;x<3;x++)o.setX(l+x,m[0]);A++}let h=m.every(s)?f:d;m.forEach(x=>h.add(x))}let i=0;for(let l of f)if(!d.has(l)){let m=t.getX(l),h=t.getY(l),x=t.getZ(l);n.setXY(l,(m+x)*ts.run,ts.v+ts.height*(h-$n.y[0])/($n.y[1]-$n.y[0])),i++}return{count:i,shared:f.size-i,planks:u,ribbons:A}}function dd(e,t,n,o,s,c=[]){let a=(b,r,p)=>new e.Vector3(b,r,p),f=[],d=[],u=[],A=[],i=null,l;function m(b,r,p,y){let I=new e.Color(y);for(let C of[b,r,p]){C.formNormal&&A.push([f.length/3,C.formNormal]),f.push(C.x,C.y,C.z);let Q=C.formTint||I;d.push(Q.r,Q.g,Q.b),i?u.push(...i(C)):u.push(0,0,0)}}function h(b,r,p,y){let I=r.clone().sub(b).normalize(),C=I.clone().cross(Math.abs(I.z)<.9?a(0,0,1):a(0,1,0)).normalize(),Q=I.clone().cross(C),R=T=>C.clone().multiplyScalar(p*Math.cos(T*Math.PI/3)).addScaledVector(Q,p*Math.sin(T*Math.PI/3));for(let T=0;T<6;T++){let M=R(T),S=R(T+1),k=b.clone().add(M),_=r.clone().add(M),L=b.clone().add(S),F=r.clone().add(S);m(k,L,_,y),m(L,F,_,y),m(r,_,F,y)}}function x(b,r){let p=new e.BufferGeometry;p.setAttribute("position",new e.Float32BufferAttribute(f,3)),p.setAttribute("color",new e.Float32BufferAttribute(d,3)),p.computeVertexNormals(),p.computeBoundingBox(),p.computeBoundingSphere();for(let[C,Q]of A)p.attributes.normal.setXYZ(C,Q.x,Q.y,Q.z);A.length=0;let y=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});if(b===s&&(p.setAttribute("mill",new e.Float32BufferAttribute(u,3)),y.customProgramCacheKey=()=>"painted-sills",y.onBeforeCompile=C=>{C.uniforms.uTimber=Bo(),C.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),C.fragmentShader=Ko+`varying vec3 vMill;
`+C.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          ${l?"if(vLantern.w<.5) ":""}diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)}),b!==s&&(y.userData.glints=!0),n(y),b===s&&l&&Zi(y,l,!0),b!==s){let C=y.onBeforeCompile,Q=y.customProgramCacheKey.bind(y);y.onBeforeCompile=(R,T)=>{C(R,T),R.fragmentShader=R.fragmentShader.replace("#include <opaque_fragment>",`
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
          #include <opaque_fragment>`)},y.customProgramCacheKey=()=>Q()+"-lever-catch"}let I=new e.Mesh(p,y);return I.name=r,I.userData.doorHardware=b!==s,I.userData.houseWarp=!0,I.userData.keepPainted=!0,I.receiveShadow=!0,b.add(I),f.length=d.length=u.length=0,I}for(let[b,r]of[o,t].entries()){if(!r)continue;let p=Un[b],y=p.x[1]-p.x[0],I=p.y[1]-p.y[0],C=(Q,R,T)=>a(p.x[0]+y*Q,p.y[1]-I*R,T);for(let Q of[!1,!0]){let F=function(N,P){let H;N.forEach(([U,G,W,q,K],O)=>{let X=N[Math.max(0,O-1)],oe=N[Math.min(N.length-1,O+1)],ee=Math.atan2(X[0]-oe[0],oe[2]-X[2]),ae=a(oe[0]-X[0],oe[1]-X[1],R*(oe[2]-X[2])),te=(oe[3]-X[3])/Math.max(1e-4,ae.length());ae.normalize();let $=[],Z=Q?12947025:12883546;function me(ue){let le=Math.max(0,Math.cos(ue-1.07));return new e.Color(Z).multiplyScalar(K*(.6+.31*Math.sin(ue)+.66*le**16+.26*Math.cos(3*ue+.5)**8))}for(let ue=0;ue<P;ue++){let le=ue*2*Math.PI/P,pe=q*Math.cos(le),he=q*Math.sin(le),Te=a(_.x+U+pe*Math.cos(ee),_.y+G+he,T+R*(W+pe*Math.sin(ee)));if(O>=9){let Fe=a(Math.cos(le)*Math.cos(ee),Math.sin(le),R*Math.cos(le)*Math.sin(ee));Te.formNormal=Fe.addScaledVector(ae,-Fe.dot(ae)-te).normalize(),Te.formTint=me(le)}$.push(Te)}if(H)for(let ue=0;ue<P;ue++){let le=(ue+1)%P,pe=O>9?Z:me((ue+.5)*2*Math.PI/P);q>0&&m(H[ue],$[ue],$[le],pe),m(H[ue],$[le],H[le],pe)}H=$})},R=Q?-p.side:p.side,T=Q?p.inner:p.hinge[1],M=(N,P,H)=>C(N,P,T+R*H),S=Q?9856308:10975296,k=Q?4599331:6899249,_=M(.823,.454,0),L=(N,P,H)=>{let[U,G]=[[-1,-.81],[-.68,-1],[.68,-1],[1,-.81],[1,.81],[.68,1],[-.68,1],[-1,.81]][N%8];return a(_.x+U*(.023-P),_.y+G*(.074-P)-.009,T+R*H)};for(let N=0;N<8;N++){let P=L(N,0,.001),H=L(N+1,0,.001),U=L(N,.003,.005),G=L(N+1,.003,.005);m(P,H,U,S),m(U,H,G,N<3?k:S),m(U,G,M(.823,.454,.005),k)}F([[0,0,0,.032,.32],[0,0,.006,.032,.37],[0,0,.009,.029,1.24],[0,0,.01,.026,.57],[0,0,.012,.025,1.15],[0,0,.014,.019,.68],[0,0,.017,.016,.45],[0,0,.021,.017,1.16],[0,0,.023,.013,.69],[0,0,.046,.012,.74],[-.003,0,.054,.012,.86],[-.009,.001,.061,.012,1],[-.018,.002,.064,.011,.87],[-.026,.003,.065,.013,1.22],[-.029,.003,.065,.013,.59],[-.034,.003,.065,.011,.86],[-.06,.001,.065,.012,1.08],[-.088,-.005,.065,.014,1],[-.106,-.007,.064,.014,.91],[-.117,-.006,.061,.013,.79],[-.124,-.004,.056,.011,1.1],[-.128,-.003,.05,.008,.79],[-.129,-.003,.046,0,.47]],24);for(let N of[.454-.052/I,.454+.069/I])h(M(.823,N,0),M(.823,N,.008),.005,S),h(M(.82,N-6e-4,.0082),M(.826,N+6e-4,.0082),72e-5,k);let D=.454+.044/I;h(M(.823,D,.005),M(.823,D,.006),.0058,2431252),m(M(.823,D,.006),M(.818,D+.007,.006),M(.828,D+.007,.006),2431252);let z=[M(.5,.151,.009),M(.555,.198,.009),M(.5,.245,.009),M(.445,.198,.009)];for(let N=0;N<4;N++)h(z[N],z[(N+1)%4],.008,N<2?k:S)}for(let Q of[.17,.83]){let R=(M,S,k)=>C(M,Q+S/I,p.hinge[1]+p.side*k),T=[[.011,-.034],[.083,-.034],[.235,-.014],[.253,-.024],[.284,0],[.253,.024],[.235,.014],[.083,.034],[.011,.034]];for(let M=0;M<T.length;M++){let S=T[M],k=T[(M+1)%T.length];m(R(.063,0,.017),R(...S,.014),R(...k,.014),M<4?6047028:5455405),m(R(...S,0),R(...k,0),R(...k,.014),3155234),m(R(...S,0),R(...k,.014),R(...S,.014),M<4?9729101:3155234)}for(let M of[.061,.137,.25]){h(R(M,0,.014),R(M,0,.019),.011,5322530),h(R(M,0,.019),R(M,0,.023),.009,11700563),h(R(M,0,.023),R(M,0,.024),.0068,14858102);let S=.0028*Math.sin(38*M);h(R(M-.004,-S,.0241),R(M+.004,S,.0241),96e-5,5255716)}h(R(.018,-.059,.016),R(.018,.059,.016),.015,4469796)}x(r,p.id+"_lever")}let g=b=>{let r=b.geometry.boundingBox;return r.max.x-r.min.x<r.max.z-r.min.z?"gable":r.min.z>-3.52?"front":"rear"},w=0;function B(b,r,p,{door:y,pair:I,wall:C,underEave:Q,sunk:R=0}){let T=r/2,M=p/2,S=y?.092:.066,k=[4601385,11045210,7760717,11835493,5589042];function _(z,N,P,H,U,G,W,q=k){let K=U/2,O=Math.min(.011,K*.42),X=[[-K,G],[-K,W-O],[-K+O,W],[K-O,W],[K,W-O],[K,G]],oe=++w*.381;function ee($){return X.map(([Z,me])=>{let ue=z?b(N+Z,P+$,me):b(N+$,P+Z,me);return ue.boardUV=[$+oe,Z+me*.46+oe*.37,1],ue})}let ae=ee((z?-1:1)*H/2),te=ee((z?1:-1)*H/2);i=$=>$.boardUV;for(let $=0;$<5;$++)m(ae[$],ae[$+1],te[$],q[$]),m(te[$],ae[$+1],te[$+1],q[$]),$>0&&$<5&&(m(ae[0],ae[$],ae[$+1],6047541),m(te[0],te[$],te[$+1],7559744));i=null}let L=[3615524,7821113,5325358,8874305,4272676],F=T+(y?.006:-.025),D=2*(F+S);for(let z of[-1,1]){let N=z*(F+S/2);_(!0,N,0,p,S,-.028,.053-R),_(!0,z*(F+.008),0,p,.016,.049,.067,L);for(let P of[M-.072,.082-M])h(b(N,P,.05),b(N,P,.058),.007,5193004)}if(Q)C==="front"?(_(!1,0,M+.028,D,.056,-.026,.065),w+=2,_(!1,0,M+.064,D+.056,.022,.008,.094,L)):(w+=3,_(!1,0,M+.069,D+.104,.022,.008,.118,L));else{if(_(!1,0,M+.031,D,.062,-.026,.064),_(!1,0,M+.069,D+.044,.018,-.019,.077,L),_(!1,0,M+.095,D+.106,.034,-.025,y?.16:.108),I&&_(!0,0,0,p,.082,-.012,.063),y||I)return;_(!1,0,M+.117,D+.119,.013,.008,.116,L)}for(let z of[-M*.685,M*.67]){let N=F-.011;h(b(N,z-.042,.071),b(N,z+.042,.071),.012,5784622),h(b(N,z+.028,.071),b(N,z+.043,.071),.013,12095838)}if(C==="front"){_(!1,0,-M-.026,D,.055,-.026,.053);return}_(!1,0,-M-.063,D-.071,.072,-.032,.054,L),_(!1,0,-M-.015,D+.102,.049,-.036,.157),_(!1,0,-M-.047,D+.067,.017,.021,.135,L);for(let z of[-1,1]){let N=z*(T-.053),P=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],H=W=>P.map(([q,K])=>b(N+W*.025,q-M,K)),U=H(-1),G=H(1);for(let W=1;W<U.length;W++)m(U[W-1],G[W-1],U[W],5323305),m(G[W],G[W-1],U[W],6769974),W>1&&(m(U[0],U[W-1],U[W],5654063),m(G[0],G[W-1],G[W],8480330))}}let v=ld({v:a,tri:m,rod:h,grain:b=>{i=b},mark:()=>f.length/3}),E={};for(let b of[...c].sort((r,p)=>g(r).localeCompare(g(p)))){let k=function(L,F,D,z,N){let P=D*.5,H=[[-z,-.003],[-z,N-.005],[-z*.65,N],[z*.65,N],[z,N-.005],[z,-.003]],U=H.map(([q,K])=>L?S(F+q,-P,K):S(-P,F+q,K)),G=H.map(([q,K])=>L?S(F+q,P,K):S(P,F+q,K)),W=L?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let q=0;q<5;q++)m(U[q],U[q+1],G[q],W[q]),m(G[q],U[q+1],G[q+1],W[q])},r=g(b),p=E[r]??={start:f.length/3,count:0};if(!p.count&&(r==="front"&&o||r==="rear"&&t)){r==="front"?l=v.porch():v.rear();let L=Un[r==="front"?0:1];B((F,D,z)=>a((L.x[0]+L.x[1])/2+L.side*F,(L.y[0]+L.y[1])/2+D,L.hinge[1]+L.side*z),L.x[1]-L.x[0],L.y[1]-L.y[0],{door:!0,sunk:r==="rear"?.035:0})}let y=b.geometry.boundingBox,I=y.getCenter(a()),C=y.getSize(a()),Q=C.z>C.x,R=Q?a(Math.sign(I.x-1.47),0,0):a(0,0,Math.sign(I.z+3.52)),T=a(0,1,0).cross(R),M=Math.max(C.x,C.z),S=(L,F,D)=>I.clone().addScaledVector(T,L).addScaledVector(R,D).setY(I.y+F);h(S(-.038,.005,.036),S(.022,.005,.036),.009,6705206),h(S(.018,.005,.036),S(.03,.028,.04),.01,11962696),k(!0,0,.94*C.y,.016*M,.026),k(!1,0,.91*M,.009*C.y,.02);for(let L of[-1,1])k(!0,L*.452*M,.94*C.y,.012*M,.022),k(!1,L*.462*C.y,.92*M,.008*C.y,.023);r==="rear"&&I.y<2.4&&I.x>3?I.x<4.666&&B((L,F,D)=>S(L-M*.5,F,D),2*M,C.y,{pair:!0}):B(S,M,C.y,{wall:r,underEave:!Q&&I.y>2.4}),p.count=f.length/3-p.start}f.length&&(x(s,"window_beads").userData.sashRanges=E)}var{sin:Ps,cos:ol,PI:B3,hypot:pd,abs:hd,min:I3,max:gd,floor:fc}=Math,os=2*B3,ns=[10,-1],Ac={near:320,far:520,last:46},C3=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],md=[12890517,11904138,13812648,11117204,12558983,10724766,11776938,11575175],S3=[28,14,7],M3=(e,t,n)=>{let o=I3(1,gd(0,(n-e)/(t-e)));return o*o*(3-2*o)};function Q3(e,t){if(C3.some(([s,c,a])=>pd(e-s,t-c)<a))return 0;let n=e-gt.centre[0],o=t-gt.centre[1];return hd(n*gt.axis[0]+o*gt.axis[1])<3.4&&hd(o*gt.axis[0]-n*gt.axis[1])<.95?0:M3(-.42,.55,.62*Ps(.41*e+.57*t+1.1)+.38*Ps(1.13*t-.74*e+2.3))}function vd(e,t,n=()=>!1,o=!1,s=()=>!1){let c=4580,a=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,f=[],d=[],u=[],A=[],i=[],l=new Map,m=new ft,h=(p,y)=>fc(p)*512+fc(y),x=(p,y,I)=>{for(let C=-1;C<=1;C++)for(let Q=-1;Q<=1;Q++)for(let[R,T,M]of l.get(h(p+C,y+Q))||[])if(pd(p-R,y-T)<.86*(I+M))return!0;return!1},g=0,w=0,B=0;function v(p,y,I){let C=e(p,y);if(C==null||C<t-.055-.3*I||C>t+.075||n(p,y,I)||x(p,y,I))return!1;let Q=h(p,y);l.has(Q)||l.set(Q,[]),l.get(Q).push([p,y,I]);let R=I>.14,T=S3[R?0:I>.045?1:2]-(o&&I>.045?R?6:2:0),M=R?o?6:9:I>.045?3:2,S=a()*os,k=.6+.34*a(),_=I*(R?.36+.3*a():.34+.3*a()),L=[a()*os,a()*os,a()*os],F=[.04+.08*a(),.03+.05*a(),.05*a()],D=(a()-.5)*.7,z=[(a()-.5)*.34,(a()-.5)*.34],N=ol(S),P=Ps(S),H=f.length/3,U=m.set(md[fc(a()*md.length)]).multiplyScalar(.82+.3*a()).toArray(),G=(g+B)*.618034%1;return s(p,y,I)?(B++,!0):(Yi(Ki({lobes:L,deep:F,lean:D,off:z,big:R}),T,M,H,(W,q,K)=>{let O=I*W,X=I*k*K;f.push(p+N*O-P*X,C+_*q,y+P*O+N*X),d.push(...U),u.push(I),A.push(G,q)},i,R?1:.9),g++,I>.14&&w++,!0)}let E=null;for(let p=0;p<os;){let y=ol(p),I=Ps(p),C=E===null?12:gd(12,E-3),Q=C;for(;Q<60;){let F=e(ns[0]+y*Q,ns[1]+I*Q);if(F==null||F<t)break;C=Q,Q+=.4}if(Q>=60){p+=.02,E=null;continue}for(let F=0;F<7;F++){let D=(C+Q)/2,z=e(ns[0]+y*D,ns[1]+I*D);z!=null&&z>=t?C=D:Q=D}E=C;let R=ns[0]+y*C,T=ns[1]+I*C,M=Q3(R,T),S=.3+.34*a();if(p+=S/C,a()>.72*M)continue;let k=(F,D)=>[R-I*F+y*D,T+y*F+I*D],_=a();if(M>.3&&_<.12){let F=.15+.19*a()**1.5,D=k(0,.1+.55*a());if(v(...D,F))for(let z=0;z<3;z++){let N=a()*os,P=.03+.07*a()**2;v(D[0]+ol(N)*(F+P)*1.02,D[1]+Ps(N)*(F+P)*1.02,P)}}let L=fc((o?.5:1)*(1+3.4*M));for(let F=0;F<L;F++)v(...k((a()-.5)*.9,-.32+1.15*(a()+a())/2),(o?.03:.018)+.1*a()**2.4)}let b=new at;for(let[p,y,I]of[["position",f,3],["color",d,3],["girth",u,1],["worn",A,2]])b.setAttribute(p,new ze(y,I));b.setIndex(i),b.computeVertexNormals();let r=new Ie(b,new it({vertexColors:!0}));return r.name="shore_stones",r.userData.stones=g,r.userData.boulders=w,R3(r.material,t),r}function R3(e,t){e.customProgramCacheKey=()=>"worn-stones",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn, vWornAt, vWornN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vWorn = vec3(worn, girth); vWornAt = position; vWornN = normal;
      { float away = distance(position, cameraPosition); transformed.y -= (girth * .95 + .03) * smoothstep(${Ac.near}., ${Ac.far}., away * max(1. / girth, ${(Ac.far/Ac.last).toFixed(2)})); }`),n.fragmentShader=`varying vec3 vWorn, vWornAt, vWornN;
`+Ya+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = wornStone(vColor.rgb, vWornAt, normalize(vWornN), cameraPosition, vWorn, ${t.toFixed(4)});`)}}function xd(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let s=new Map,c=[],a=new Int32Array(o.count);for(let v=0;v<o.count;v++){let E=[o.getX(v),o.getY(v),o.getZ(v)],b=E.map(r=>Math.round(r*1e4)).join();s.has(b)||(s.set(b,c.length),c.push(E)),a[v]=s.get(b)}let f=c.length,d=(v,E)=>v<E?v*f+E:E*f+v,u=new Map;for(let v=0;v<n.count;v+=3)for(let E=0;E<3;E++){let b=a[n.getX(v+E)],r=a[n.getX(v+(E+1)%3)];b!==r&&u.set(d(b,r),(u.get(d(b,r))||0)+1)}let A=[...u].filter(([,v])=>v===1).map(([v])=>[Math.floor(v/f),v%f]),i=[...new Set(A.flat())],l=new Map;for(let[v,E]of A){let b=c[v],r=c[E].map((I,C)=>I-b[C]),p=Math.hypot(...r);if(p<2*.004)continue;let y=[];for(let I of i){let C=[c[I][0]-b[0],c[I][1]-b[1],c[I][2]-b[2]],Q=(C[0]*r[0]+C[1]*r[1]+C[2]*r[2])/p/p;Q*p<.004||(1-Q)*p<.004||Math.hypot(C[0]-Q*r[0],C[1]-Q*r[1],C[2]-Q*r[2])<.001&&y.push(I)}y.length&&l.set(d(v,E),y)}if(!l.size)return 0;let m=[],h=[...a],x=[],g=v=>c[h[v]],w=v=>{for(let E=0;E<3;E++){let b=v[E],r=v[(E+1)%3],p=v[(E+2)%3],y=g(b),I=g(r),C=l.get(d(h[b],h[r]))||l.get(v.cut?.[E]);if(!C)continue;let Q=I.map((z,N)=>z-y[N]),R=Q[0]**2+Q[1]**2+Q[2]**2,T=z=>((c[z][0]-y[0])*Q[0]+(c[z][1]-y[1])*Q[1]+(c[z][2]-y[2])*Q[2])/R,M=C.map(z=>[T(z),z]).filter(([z])=>z>1e-4&&z<1-1e-4).sort((z,N)=>z[0]-N[0]);if(!M.length)continue;let[S,k]=M[M.length>>1],_=o.count+m.length,L=v.cut?.[E]??d(h[b],h[r]);m.push([b,r,S]),h.push(k);let F=[b,_,p],D=[_,r,p];F.cut=[L,void 0,v.cut?.[(E+2)%3]],D.cut=[L,v.cut?.[(E+1)%3],void 0],w(F),w(D);return}x.push(v[0],v[1],v[2])};for(let v=0;v<n.count;v+=3)w([n.getX(v),n.getX(v+1),n.getX(v+2)]);let B=o.count+m.length;for(let[v,E]of Object.entries(e.attributes)){let b=E.itemSize,r=new t(new E.array.constructor(B*b),b,E.normalized);for(let p=0;p<o.count;p++)for(let y=0;y<b;y++)r.setComponent(p,y,E.getComponent(p,y));m.forEach(([p,y,I],C)=>{let Q=o.count+C;for(let R=0;R<b;R++)r.setComponent(Q,R,v==="position"?c[h[Q]][R]:r.getComponent(p,R)*(1-I)+r.getComponent(y,R)*I)}),e.setAttribute(v,r)}return e.setIndex(new t(new(B>65535?Uint32Array:Uint16Array)(x),1)),m.length}function yd(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,s=Int32Array.from({length:n.count},(A,i)=>i),c=A=>{for(;s[A]!==A;)A=s[A]=s[s[A]];return A};for(let A=0;A<n.count;A++){let i=[n.getX(A),n.getY(A),n.getZ(A)].map(l=>Math.round(l*1e3)).join();o.has(i)?s[c(A)]=c(o.get(i)):o.set(i,A)}for(let A=0;A<t.count;A+=3){let i=c(t.getX(A));s[c(t.getX(A+1))]=i,s[c(t.getX(A+2))]=i}let a=new Map;for(let A=0;A<t.count;A+=3){let i=c(t.getX(A)),l=a.get(i)||a.set(i,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(i);l.n++;for(let m=0;m<3;m++){let h=t.getX(A+m);[n.getX(h),n.getY(h),n.getZ(h)].forEach((x,g)=>{l.lo[g]=Math.min(l.lo[g],x),l.hi[g]=Math.max(l.hi[g],x)})}}let f=A=>{let i=a.get(A),[l,m,h]=i.hi.map((x,g)=>x-i.lo[g]);return i.n<=24&&l<.4&&h<.4&&l>.1&&h>.1&&m>4},d=[];for(let A=0;A<t.count;A+=3)f(c(t.getX(A)))||d.push(t.getX(A),t.getX(A+1),t.getX(A+2));let u=(t.count-d.length)/3;return u&&e.setIndex(new t.constructor(new t.array.constructor(d),1)),u}var wd={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var nl={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var uc={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Ir={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var we={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_",treeTable:"WEB_tree_table_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};function rl(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),Ed(e)}function Ed(e){return(e.parent?e.parent.matrixWorld.clone().invert():new nt).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new pt().setFromObject(e)}async function bd(e,t){let n=e.geometry,{position:o,normal:s,tangent:c}=n.attributes;if(!o||Object.keys(n.morphAttributes).length)return rl(e);e.updateWorldMatrix(!0,!1);let a=e.matrixWorld,f=new dr().getNormalMatrix(a),d=new j,u=new pt;for(let A=0;A<o.count;A++)A%8192||await t(),d.fromBufferAttribute(o,A).applyMatrix4(a),o.setXYZ(A,d.x,d.y,d.z),u.expandByPoint(d.fromBufferAttribute(o,A));o.needsUpdate=!0;for(let A of[s,c])if(A){for(let i=0;i<A.count;i++)i%8192||await t(),d.fromBufferAttribute(A,i),A===s?d.applyNormalMatrix(f):d.transformDirection(a),A.setXYZ(i,d.x,d.y,d.z);A.needsUpdate=!0}return n.boundingBox=u,n.boundingSphere=u.getBoundingSphere(new Zt),Ed(e)}var dc=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Bd=[],Id=e=>{Bd.push(e)},no=e=>{for(let t of Bd)t(e);dc&&window.parent.postMessage({isola:"v1",...e},location.origin)},L3={opening:!1};function Cd(e,t,n){return new Promise(o=>{let s=null,c=!1,a=()=>{clearTimeout(f),removeEventListener("message",d),o(s)},f=setTimeout(()=>{c||a()},2500);function d(u){u.origin!==location.origin||!u.data||(u.data.isola==="ack"?(c=!0,L3.opening=!!u.data.opening):u.data.isola==="go"&&(u.data.world instanceof Blob&&(s=u.data.world),a()))}addEventListener("message",d),no({type:"hello",glb:e,build:t,bytes:n})})}function Sd(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let s=Array.from({length:32},()=>new j),c=new Uint8Array(32),a=new j,f=new Ue(new Float32Array(o.count*3),3);for(let h=0;h<o.count;h++){let x=Math.round(31*o.getX(h));if(x<0||x>31)return null;o.getY(h)<.99&&(s[x].add(a.fromBufferAttribute(n,h).applyMatrix4(e.matrixWorld)),c[x]++)}if(c.some(h=>h!==8))return null;let d=new j(.006,0,.06),u=new Float32Array(32),A=new j,i=0,l=0,m=0;for(let h=0;h<s.length;h++){let x=Math.max(0,(h-2)/29),g=4*x*(1-x);s[h].multiplyScalar(1/c[h]).addScaledVector(d,Qt.smoothstep(x,.9,1)),h&&(a.subVectors(s[h],s[h-1]),u[h]=u[h-1]+a.length(),a.normalize(),A.addScaledVector(a,x-l),i+=a.y*(g-m)),l=x,m=g}if(Math.abs(i)<.01)return null;for(let h=0;h<o.count;h++){let x=Math.round(31*o.getX(h));f.setXYZ(h,Math.max(0,(x-2)/29),u[x],o.getY(h))}return t.setAttribute("cord",f),{eye:s[2],sag:A.divideScalar(i),tie:d}}var Md=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,Qd=`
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
`;var{sin:rs,cos:hc,PI:Gs,abs:Jo,min:ro,max:Ht,hypot:Us,floor:sl,sign:F3}=Math,yt=(e,t,n)=>new j(e,t,n),Rd={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},H3=1,N3=2,kd=3,P3=4,Td=5,G3=6,Dd=7,zd=8,_d=9,Ld=10,U3=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],W3={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},as=e=>e<=0?0:e>=12?13:e+.5,O3=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],Fd=(e,t,n,o,s)=>t+.5*s*(n-e+s*(2*e-5*t+4*n-o+s*(3*(t-n)+o-e))),Os=(e,t)=>{if(e<0){let o=Os(0,t),s=Os(1,t);return o.map((c,a)=>2*c-s[a])}if(e>12){let o=Os(12,t),s=Os(11,t);return o.map((c,a)=>2*c-s[a])}if(e===0||e===12){let o=W3[e?1:-1][t];return[o[0],.0175,o[1]]}let n=U3[Jo(e-6)][t];return[O3[e],n[0],n[1]]},q3=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>Os(o-1,t))),sn=(e,t)=>{let n=ro(12.99999,Ht(0,t*13)),o=ro(11,Ht(0,n<1.5?0:sl(n-.5))),s=as(o),c=as(o+1),a=c-s,f=(n-s)/a,d=q3[e],u=(A,i)=>{let l=A?as(A)-as(A-1):1.5,m=A<12?as(A+1)-as(A):1.5,h=(d[A+1][i]-d[A][i])/l,x=(d[A+2][i]-d[A+1][i])/m;return(h*m+x*l)/(l+m)};return[0,1,2].map(A=>{let i=d[o+1][A],l=d[o+2][A],m=u(o,A)*a,h=u(o+1,A)*a,x=f*f,g=x*f;return(2*g-3*x+1)*i+(g-2*x+f)*m+(3*x-2*g)*l+(g-x)*h})},V3=(e,t)=>e<0?sn(0,t).map((n,o)=>2*n-sn(1,t)[o]):e>6?sn(6,t).map((n,o)=>2*n-sn(5,t)[o]):sn(e,t),Zn=(e,t)=>{let n=ro(5,sl(t)),o=t-n,s=[-1,0,1,2].map(c=>V3(n+c,e));return[0,1,2].map(c=>Fd(s[0][c],s[1][c],s[2][c],s[3][c],o))},qs=(e,t)=>{let o=Zn(Ht(0,e-.004),t),s=Zn(ro(1,e+.004),t),c=Zn(e,Ht(0,t-.05)),a=Zn(e,ro(6,t+.05)),f=yt(s[0]-o[0],s[2]-o[2],s[1]-o[1]);return yt(a[0]-c[0],a[2]-c[2],a[1]-c[1]).cross(f).normalize().multiplyScalar(-1)},al=e=>{let t=0,n=1;for(let o=0;o<24;o++){let s=(t+n)/2;sn(4,s)[0]<e?t=s:n=s}return(t+n)/2},ra=.027,mc=(e,t,n=ra)=>{let o=Zn(e,t),s=qs(e,t);return yt(o[0]-s.x*n,o[2]-s.y*n,Ht(.004,o[1]-s.z*n))},Ws=e=>{let t=0,n=1;for(let o=0;o<24;o++){let s=(t+n)/2;sn(6,s)[0]<e?t=s:n=s}return sn(6,(t+n)/2)},Mo={x:.48,w:.05,y:.058,t:.0175};function Hd(e=!1){let{put:t,index:n,mesh:o}=Qa(yt(1,1,1),e,900),[s,c]=Rd.c,[a,f]=Rd.axis,d=(B,v)=>v?yt(B.x*a-B.z*f,B.y,B.x*f+B.z*a):yt(s+B.x*a-B.z*f,.02+B.y,c+B.x*f+B.z*a),u=(B,v,E,b,r)=>r?n.push(B,E,v,B,b,E):n.push(B,v,E,B,E,b),A=(B,v)=>B*20+v,i=(B,v,E=0)=>{let b=Ht(0,ro(1,(Ws(Ht(-1.2,ro(1.2,B)))[2]-v)/.2)),r=v<Mo.y-.01?.3*Ht(0,1-Ht(0,Jo(Jo(B)-Mo.x)-Mo.w)/.07):0,p=.26*Ht(0,ro(1,(Jo(B)-.8)/.25));return Ht(.25,1-.38*b-r-p*(.4+.6*b))},l=e?26:46,m=.0062;for(let B of[1,-1])for(let v=0;v<6;v++)for(let E of[0,1]){let b=e?[0,.5,1]:[0,.33,.67,1],r=[],p=E?[...b.map(y=>[y,-ra-m*.8*(1-y),0]),[1,-ra-m*.8,1]]:[[0,-.001,1],[0,m-.0014,1],...b.map(y=>[y+(y?0:.02),m*(1-y),0])];for(let[y,I,C]of p){let Q=[];for(let R=0;R<=l;R++){let T=R/l,M=T,S=ro(6,v+y),k=Zn(M,S),_=qs(M,S),L=ro(1,ro(M,1-M)*14),F=E?I:I*L,D=yt(k[0]+_.x*F,k[2]+_.y*F,Ht(E?.003:0,k[1]+_.z*F)),z=yt(0,1,0).addScaledVector(_,-_.y).normalize(),N=E?C?z.clone():_.clone().multiplyScalar(-1):C?z.clone().multiplyScalar(-1).addScaledVector(_,.35):_.clone();N.normalize(),D.z*=B,N.z*=B;let P=k[0],H=(y-.5)*2,U=Us(...sn(v+1,M).map((G,W)=>G-sn(v,M)[W]))/2;Q.push(t(d(D),d(N,1),[P,H*U,C?1:0,A(E?N3:H3,v+(B<0?6:0))],[U,1,1.2,E?i(P,k[2])*(C?.62:1):C?.5:1]))}r.push(Q)}for(let y=0;y+1<r.length;y++){if(!E&&y===1)continue;let I=E&&y===r.length-2?B>0:B>0!=!!E;for(let C=0;C<l;C++)u(r[y][C],r[y+1][C],r[y+1][C+1],r[y][C+1],I)}}function h(B,v,E,b,r,{r:p=.004,caps:y=[1,1],shade:I=()=>1,h:C=null}={}){let Q=e?1:2,R=4*(Q+1),T=[],M=[];for(let D=0;D<=v;D++)M.push(E(D/v));let S=0,k=M.map(([D,z],N)=>{let P=M[Ht(0,N-1)][0],H=M[ro(v,N+1)][0],U=H.clone().sub(P).normalize(),G=z.clone().addScaledVector(U,-z.dot(U)).normalize();return[D,U,G,U.clone().cross(G)]}),_=M.reduce((D,z,N)=>D+(N?z[0].distanceTo(M[N-1][0]):0),0),L=(D,z)=>{let[N,P,H,U]=k[D],[G,W]=C?C(D/v):[b,r],q=[],K=ro(p,G*.8,W*.8),O=z?K*.45:0;for(let X=0;X<4;X++)for(let oe=0;oe<=Q;oe++){let ee=(X+oe/Q)*Gs/2,ae=[1,-1,-1,1][X],te=[1,1,-1,-1][X],$=hc(ee),Z=rs(ee),me=ae*(G-K-O)+$*K,ue=te*(W-K-O)+Z*K,le=N.clone().addScaledVector(H,me).addScaledVector(U,ue),pe=H.clone().multiplyScalar($).addScaledVector(U,Z).addScaledVector(P,z*.8).normalize();q.push(t(d(le),d(pe,1),[S-_/2,me,ue,B],[G,W,_/2,I(le,pe)]))}return q},F=ro(.0035,_/v*.3);for(let D=0;D<=v;D++)if(D&&(S+=M[D][0].distanceTo(M[D-1][0])),D===0&&y[0])T.push(L(0,-1)),k[0][0]=k[0][0].clone().addScaledVector(k[0][1],F),T.push(L(0,0));else if(D===v&&y[1]){let z=k[v][0].clone();k[v][0]=z.clone().addScaledVector(k[v][1],-F),T.push(L(v,0)),k[v][0]=z,T.push(L(v,1))}else T.push(L(D,0));for(let D=0;D+1<T.length;D++)for(let z=0;z<R;z++)u(T[D][z],T[D][(z+1)%R],T[D+1][(z+1)%R],T[D+1][z]);for(let D of[0,1])if(y[D]){let z=T[D?T.length-1:0],[N,P]=k[D?v:0],H=P.clone().multiplyScalar(D?1:-1),U=t(d(N),d(H,1),[(D?1:-1)*_/2,0,0,B],[b,r,_/2,I(N,H)]);for(let G=0;G<R;G++)D?n.push(U,z[G],z[(G+1)%R]):n.push(U,z[(G+1)%R],z[G])}}let x=yt(0,0,1),g=yt(0,1,0);{let B=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],v=B.length-1,E=p=>{let y=ro(v-1e-6,p*v),I=sl(y),C=y-I,Q=T=>B[Ht(0,ro(v,T))];return[0,1].map(T=>Fd(Q(I-1)[T],Q(I)[T],Q(I+1)[T],Q(I+2)[T],C))},b=p=>.026+.012*Ht(0,ro(1,(Jo(p)-.8)/.3)),r=p=>{let y=E(Ht(0,p-.01)),I=E(ro(1,p+.01)),C=Us(I[0]-y[0],I[1]-y[1]);return[-(I[1]-y[1])/C,(I[0]-y[0])/C]};h(A(Dd,0),e?40:70,p=>{let y=E(p),I=r(p),C=b(y[0]);return[yt(y[0]+I[0]*C,y[1]+I[1]*C,0),x]},.0175,.03,{r:.006,h:p=>[.0175+.002*Ht(0,Jo(p-.5)*2-.93)/.07,b(E(p)[0])]});for(let p of[1,-1])h(A(Dd,p>0?1:2),9,y=>{let I=p>0?1:0,C=y*5.9+.05,Q=Zn(I,C);return[yt(Q[0]-p*(.04-.006*y),Q[2]+.012*(1-y),0),x]},.023,.016,{r:.004,shade:y=>i(y.x,y.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((B,v)=>{let E=al(B);h(A(kd,v),e?18:30,b=>{let r=b*2-1,p=Jo(r)*5.88,y=mc(E,p,ra+.0085);if(p<.9){let I=mc(E,.9,ra+.0085);y.y=Ht(y.y,I.y)}return y.z*=F3(r)||1,Jo(r)<.02&&(y.z=0),[y,yt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:b=>i(b.x,b.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([B,v],E)=>{let b=r=>-.0585+.078*r*r+.002*rs(E*2.1);h(A(P3,E),e?6:12,r=>{let p=(r*2-1)*v;return[yt(p+.008*rs(E*3),b(p),B*(1-.1*(p/v)**2)),x]},.048,.0065,{r:.0035,shade:(r,p)=>i(r.x,r.y+.03)*(p.y<-.3?.5:1)*(1-.22*Ht(0,(Jo(r.z)-.2)/.06))})});for(let B of[1,-1])h(A(kd,B>0?10:11),e?10:18,v=>{let E=(v*2-1)*.74,b=al(E),r=3,p=6;for(let I=0;I<18;I++){let C=(r+p)/2;Zn(b,C)[2]<.029?r=C:p=C}let y=mc(b,r,ra+.021);return y.y=.029,y.z*=B,[y,g]},.0125,.0065,{r:.003,shade:v=>i(v.x,v.y)});for(let B of[1,-1]){let v=al(B*Mo.x),E=4,b=6;for(let p=0;p<18;p++){let y=(E+b)/2;Zn(v,y)[2]<Mo.y?E=y:b=y}let r=mc(v,E,ra+.004).z;h(A(zd,B>0?1:0),12,p=>[yt(B*Mo.x,Mo.y+.003*hc((p-.5)*Gs),(p*2-1)*r),yt(1,0,0)],Mo.w,Mo.t,{r:.006,shade:(p,y)=>(y.y<-.3?.42:1)*(1-.34*Ht(0,(Jo(p.z)-.28)/.13))});for(let p of[1,-1]){let y=Ws(B*Mo.x);h(A(zd,2+(B>0?2:0)+(p>0?1:0)),6,I=>{let C=I*Gs/2,Q=y[2]-Mo.y-.012;return[yt(B*Mo.x,Mo.y+Mo.t+.004+Q*(1-hc(C))*.92,p*(r-.004-.07*(1-rs(C))+.01*I)),yt(1,0,0)]},.0095,.009,{r:.003,h:I=>[.0095,.007+.009*rs(I*Gs)],shade:()=>.86})}}for(let B of[1,-1]){let v=(E,b,r)=>{let p=E,y=sn(6,p),I=qs(p,5.9),C=Us(I.x,I.z)||1,Q=yt(I.x/C,0,I.z/C);return yt(y[0]+Q.x*b,y[2]+r,Ht(.012,y[1]+Q.z*b)*B)};h(A(Td,B>0?0:1),e?30:54,E=>{let b=qs(E,5.9),r=Us(b.x,b.z)||1;return[v(E,-.0145,.0275),yt(b.x/r,.12,B*b.z/r)]},.0295,.0265,{r:.007,shade:(E,b)=>{let r=b.z*B<-.3;return b.y<-.4?.5:r?.74:1}}),h(A(G3,B>0?0:1),e?30:54,E=>{let b=qs(E,5.8),r=Us(b.x,b.z)||1;return[v(E,.0065,-.0165),yt(0,1,0).addScaledVector(yt(b.x/r,0,B*b.z/r),-.12)]},.0125,.0085,{r:.006,shade:(E,b)=>b.y<-.4?.72:1})}for(let[B,v,E]of[[1,.945,1.225],[-1,.93,1.262]]){let b=e?5:9,r=e?4:8,p=C=>Ht(.003,Ws(B*C)[1]-.03),y=(C,Q)=>Ws(B*C)[2]+.03+.008*(1-Q*Q),I=[];for(let C=0;C<=b;C++){let Q=v+(E-v)*C/b,R=[];for(let T=0;T<=r;T++){let M=T/r*2-1,S=C===0?.035*(1-M*M):.035*(1-M*M)*(1-C/b)**2;R.push(t(d(yt(B*(Q+S),y(Q,M),M*p(Q))),d(yt(0,1,.06*M).normalize(),1),[B*(Q+S),M*p(Q),0,A(_d,B>0?0:1)],[p(Q),1,1.3,1-.3*Ht(0,Jo(M)-.72)/.28]))}I.push(R)}for(let C=0;C<b;C++)for(let Q=0;Q<r;Q++)u(I[C][Q],I[C][Q+1],I[C+1][Q+1],I[C+1][Q],B<0);h(A(_d,B>0?2:3),e?6:12,C=>{let Q=C*2-1;return[yt(B*(v+.035*(1-Q*Q)),y(v,Q)-.01,Q*(p(v)+.006)),g]},.0125,.007,{r:.004,shade:(C,Q)=>Q.y<-.3?.5:.95})}for(let B of[1,-1]){let E=Ws(.15),b=E[2]+.054,r=B*(E[1]-.016);h(A(Td,B>0?2:3),4,y=>[yt(.15+(y-.5)*.17,b+.0045,r),x],.023,.0085,{r:.005});let p=y=>{let I=(y-.5)*1.36*Gs;return yt(.15+.024*rs(I)*(1+.1*Jo(y-.5)*2),b+.052-.03*hc(I),r)};h(A(Ld,0),e?9:16,y=>[p(y),x],.0052,.0046,{r:.0044}),h(A(Ld,1),2,y=>[yt(.15,b+.008+.016*y,r),x],.0064,.0064,{r:.006})}return o()}var Nd=`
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
`;var wt={c:{value:new j(0,.02,0)},axis:{value:new Le(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function Pd(e,t={value:.02}){wt.level=t,e.then(n=>{wt.c.value.set(n.center[0],.02,n.center[1]);let o=0,s=[1,0];for(let c of n.polygon)for(let a of n.polygon){let f=a[0]-c[0],d=a[1]-c[1],u=f*f+d*d;u>o&&(o=u,s=[f,d])}wt.axis.value.set(s[0],s[1]).normalize(),wt.ready=!0}).catch(()=>{})}var ss=e=>2*Math.PI/e;function Gd(e,t=wt.level.value){wt.heave.value=t-.02+.02*Math.sin(e*ss(4.3))+.008*Math.sin(e*ss(3.1)+1.3),wt.roll.value=.021*Math.sin(e*ss(4.7)+.7)+.009*Math.sin(e*ss(3.3)),wt.pitch.value=.012*Math.sin(e*ss(3.9)+2)+.005*Math.sin(e*ss(5)+.4)}function Ud(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&Sd(t),s={value:t.matrixWorld.clone().invert()},c=e.onBeforeCompile;e.onBeforeCompile=a=>{c&&c.call(e,a),Object.assign(a.uniforms,{uBoatC:wt.c,uBoatAxis:wt.axis,uBoatHeave:wt.heave,uBoatRoll:wt.roll,uBoatPitch:wt.pitch,uBoatInv:s}),o&&Object.assign(a.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||(a.uniforms.uBoatSea=wt.level);let f=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";a.vertexShader=f+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?Md:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),a.fragmentShader=f+(n?"":Ra+Nd)+a.fragmentShader.replace("#include <opaque_fragment>",(o?Qd:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-"+(o?"mooring":n?"rope":"hull-v482")}var{sin:er,cos:pc,PI:K3,abs:Vs,min:Wd,max:Od}=Math,Mn=(e,t,n)=>new j(e,t,n),il=K3*2,or={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Qn={t:.335,w:.083,y:[.118,.283]},tr={t:.372,w:.078,y:[.34,.418]},Cr={r:.086,top:.876,foot:-1.25},aa={r:.097,top:.868,tie:.735},cl={s:.092,t:.052,foot:-1.15},Po={s:.128,w:.04,y:[.04,.116],t:.7},qd=200,ll=150,fl=100,Y3=()=>{let e=[],[t,n]=or.s,o=29,s=t,c=Array.from({length:o},(d,u)=>.15+.062*pr(u+3)),a=Array.from({length:o-1},(d,u)=>.007+.01*pr(u+71)),f=(n-t-a.reduce((d,u)=>d+u,0))/c.reduce((d,u)=>d+u,0);return c.forEach((d,u)=>{e.push({s:s+d*f/2,w:d*f/2,k:u}),s+=d*f+(a[u]||0)}),e};function Vd(e=!1){let{piece:t,bolt:n,put:o,index:s,mesh:c}=Qa(Mn(1,1,1),e,qd),[a,f]=gt.centre,[d,u]=gt.axis,A=Mn(d,0,u),i=Mn(-u,0,d),l=Mn(0,1,0),m=(v,E,b)=>Mn(a+d*v-u*E,b,f+u*v+d*E),h=1;for(let v of[-1,1])t(h++,m(or.s[0]+.035,v*Qn.t,(Qn.y[0]+Qn.y[1])/2),m(or.s[1]-.04,v*Qn.t,(Qn.y[0]+Qn.y[1])/2),l,(Qn.y[1]-Qn.y[0])/2,Qn.w,{rows:14,r:.012,dark:(E,b)=>E>.02?.62:b*v>0?.8:.92});h=10;for(let{s:v,w:E,k:b}of Y3()){let r=I=>pr(b*7+I)-.5,p=or.top-or.thick/2+.004*r(1),y=or.t;t(h++,m(v+.006*r(2),-y+.02*r(3),p+.003*r(4)),m(v-.006*r(2),y+.02*r(5),p-.003*r(4)),A,E,or.thick/2,{rows:9,r:.009,dark:(I,C,Q,R)=>Vs(Q)>y-.014?.5:(Vs(R)>.5?.5:1)*(C>0?.55:1)*(1-.3*Od(0,Wd(1,(Vs(Q)-.25)/.05)))})}h=50;for(let v of[-1,1]){let E=v<0?.42:-.36,b=(tr.y[0]+tr.y[1])/2;for(let[r,p]of[[or.s[0]-.012,E-.004],[E+.004,or.s[1]+.012]]){let y=pr(h*3)-.5;t(h++,m(r,v*tr.t+.006*y,b),m(p,v*tr.t-.006*y,b+.003*y),i,tr.w,(tr.y[1]-tr.y[0])/2,{rows:16,r:.013,dark:(C,Q)=>Q>.01?.66:1});let I=Math.round((p-r)/.85);for(let C=0;C<I;C++)n(m(r+(p-r)*(C+.5)/I+.05*(pr(h*5+C)-.5),v*tr.t,tr.y[1]-6e-4),l,h*9+C-450)}}h=60;for(let v of[-1,1])for(let E of[-1,1])t(h++,m(v*gt.end[0],E*gt.end[1],cl.foot),m(v*gt.end[0],E*gt.end[1],Qn.y[0]+.004),A,cl.s,cl.t,{rows:6,r:.012,dark:(b,r,p)=>p>.52?.62:1});for(let v of[-1,1])t(h++,m(v*Po.s,-Po.t-.012*v,(Po.y[0]+Po.y[1])/2),m(v*Po.s,Po.t-.01*v,(Po.y[0]+Po.y[1])/2),A,Po.w,(Po.y[1]-Po.y[0])/2,{rows:9,r:.01,dark:(E,b,r)=>Vs(r)<.44?.52:1});let x=60;for(let v of[-1,1])for(let E of[-1,1])n(m(v*(Po.s+Po.w-4e-4),E*gt.middle,.078),A.clone().multiplyScalar(v),x++);h=fl;let g=[[.01,-.006],[-.008,.01]];[-1,1].forEach((v,E)=>t(h++,m(0,v*gt.middle,Cr.foot),m(g[E][0],v*gt.middle+g[E][1],Cr.top-.02*E),A,Cr.r,Cr.r,{round:!0,taper:.045,rows:14,r:.014,dark:(b,r,p)=>{let y=(Cr.foot+Cr.top)/2+p;return y<.42&&y>.1&&r*v<0?.74:1}}));let[w,B]=gt.mooring;t(h++,m(w,B,Cr.foot),m(w-.004,B+.006,aa.top),A,aa.r,aa.r,{round:!0,taper:.03,rows:14,r:.016,dark:(v,E,b)=>{let r=(Cr.foot+aa.top)/2+b;return Vs(r-aa.tie+.03)<.075?.66:1}});{let E=e?40:76,b=e?5:8,r=aa.r*.985+.0135*.82,p=2.62,y=Math.atan2(.48-B,2.645-w),I=[],C=0,Q=null,R=null;for(let S=0;S<=E;S++){let k=S/E,_=y-k*p*il,L=Mn(w+pc(_)*(r+.004*er(k*40)),B+er(_)*(r+.004*er(k*40)),aa.tie-.003-k*p*.0135*1.92+.004*er(_*2+1));I.push(L)}{let S=I[E],k=y-p*il,_=Mn(pc(k),er(k),0),L=Mn(er(k),-pc(k),0);for(let F=1;F<=10;F++){let D=F/10;I.push(S.clone().addScaledVector(_,.016*er(D*2.4)).addScaledVector(L,.04*er(D*1.6)).add(Mn(0,0,-.19*D*(.45+.55*D))))}}let T=[];I.forEach((S,k)=>{let _=m(S.x,S.y,S.z),L=I[Wd(k+1,I.length-1)],F=I[Od(k-1,0)],D=m(L.x,L.y,L.z).sub(m(F.x,F.y,F.z)).normalize(),z=Mn(0,0,0);R=(R||l.clone()).addScaledVector(D,-(R||l).dot(D)).normalize(),z.crossVectors(D,R),Q&&(C+=_.distanceTo(Q)),Q=_;let N=k===I.length-1,P=k>I.length-3?1.22:1;for(let H=0;H<b;H++){let U=H/b*il,G=R.clone().multiplyScalar(pc(U)).addScaledVector(z,er(U));T.push(o(_.clone().addScaledVector(G,.0135*(N?.55:P)),G,[C,U,0,ll],[.0135,.0135,1,k<E?.86:1]))}});for(let S=0;S+1<I.length;S++)for(let k=0;k<b;k++){let _=T[S*b+k],L=T[S*b+(k+1)%b],F=T[(S+1)*b+k],D=T[(S+1)*b+(k+1)%b];s.push(_,L,F,L,D,F)}let M=(I.length-1)*b;for(let S=1;S+1<b;S++)s.push(T[M],T[M+S+1],T[M+S])}return c()}var j3=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${qd-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.170,.165,.150),vec3(.150,.074,.034),.75*rust); return c*(1.-.66*rim);
  }
  if(id>${ll-.5}&&id<${ll+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${fl-.5}&&id<${fl+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
`;function Kd(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),o.uniforms.uPierSea=t,o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+R0+Ra+j3+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-v481"}function Yd(e,t){let{geometry:n}=e,{position:o,normal:s}=n.attributes;e.updateWorldMatrix(!0,!1);let c=e.matrixWorld.elements;if(Math.abs(c[1])+Math.abs(c[9])+Math.abs(c[4])+Math.abs(c[6])>.001||c[5]<=0)return;let a=1.538,f=.31,d=a+f,u=0;for(let A=0;A<o.count;A++){let i=o.getY(A)*c[5]+c[13];if(i>d||i<a-.002)continue;let l=o.getX(A)*c[0]+o.getZ(A)*c[8]+c[12],m=o.getX(A)*c[2]+o.getZ(A)*c[10]+c[14],h=a-t(l,m)+.045;if(!(h<=0||h>.61)){if(o.setY(A,o.getY(A)-h*(d-i)/(f*c[5])),s){let x=s.getX(A),g=s.getY(A)/(1+h/f),w=s.getZ(A),B=1/Math.max(1e-4,Math.sqrt(x*x+g*g+w*w));s.setXYZ(A,x*B,g*B,w*B)}u++}}return u&&(o.needsUpdate=!0,s&&(s.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),u}function jd(e,t,n,o,s,c){let a=e.position,f=e._root3q,d=o.elements,u=a.array,A=f.array;if(!(u instanceof Int16Array&&a.normalized&&A instanceof Int16Array))return()=>null;let i=a.isInterleavedBufferAttribute?a.data.stride:a.itemSize,l=a.offset||0,m=n.x/32767,h=n.y/32767,x=n.z/32767,g=d[0]/32767,w=d[5]/32767,B=d[10]/32767,v=s<=2.04?[2.04]:[1,4,8];function E(b,r,p,y,I,C,Q){for(let R=b;R<r;R++){let T=t[R],M=t[R+1];if(T===M)continue;let S=A[T*4+3]*(8/32767);if(!S)continue;let k=d[12]+A[T*4]*g,_=d[13]+A[T*4+1]*w,L=d[14]+A[T*4+2]*B,F=(A[4*T]+32768>>11)*32+(A[4*T+2]+32768>>11),D=p[F];if(!D){D=new Float64Array(2+v.length*4);for(let q=0;q<D.length;q+=2)D[q]=1/0,D[q+1]=-1/0;p[F]=D,D.number=y.push(D)-1}Q[R-b]=D.number,I[0]=Math.min(I[0],k),I[2]=Math.min(I[2],L),C[0]=Math.max(C[0],k),C[2]=Math.max(C[2],L);let z=0,N=0,P=0,H=0,U=0,G=0;for(let q=T*i+l,K=M*i+l;q<K;q+=i){let O=u[q],X=u[q+2];z=Math.min(z,O),N=Math.max(N,O),P=Math.min(P,X),H=Math.max(H,X);let oe=u[q+1];U=Math.min(U,oe),G=Math.max(G,oe)}let W=h*Math.min(1,S);D[0]=Math.min(D[0],_+U*W),D[1]=Math.max(D[1],_+G*W);for(let q=0;q<v.length;q++){let K=Math.min(S,v[q]),O=2+q*4;D[O]=Math.min(D[O],k+z*m*K),D[O+1]=Math.max(D[O+1],k+N*m*K),D[O+2]=Math.min(D[O+2],L+P*x*K),D[O+3]=Math.max(D[O+3],L+H*x*K)}}}return(b,r)=>{let p=[],y=v.map(()=>[]),I=[1/0,0,1/0],C=[-1/0,0,-1/0],Q=new Uint16Array(r-b);E(b,r,[],p,I,C,Q);for(let R of p)for(let T=0;T<v.length;T++){let M=new pt,S=2+T*4;M.min.set(R[S]-.39,R[0]-.19,R[S+2]-.39),M.max.set(R[S+1]+.39,R[1]+.02,R[S+3]+.39),y[T].push(M)}return{min:I,max:C,groups:y,knobs:c,tileOf:Q}}}function Jd(e,t,n,o=()=>null,s=()=>[],c=null,a=()=>null,f=()=>null){let d=new nt,u=new To,A=[],i=new nt,l=new To,m=new j,h=new Le,x=0,g=Mi(new nt);function w(){for(;A.length;)A.pop().isolaOccluded=!1}function B(r,p=!1){if(c)for(let y of c.bodies)y.mesh.isolaRanges=!p&&r>0&&y.shown?.[r-1]||null;for(let y of t)y.mesh.isolaRanges=r>0&&y.runs?.[r-1]?.live?y.runs[r-1]:null}let v=e.onBeforeRender,E=e.onAfterShadows,b=e.onAfterRender;return e.onBeforeRender=function(r,p,y){v.apply(this,arguments),x++;let I=n.bladeView!==!1&&!n.lodRangeOff&&y.isPerspectiveCamera&&!y.isArrayCamera;I&&u.setFromProjectionMatrix(d.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse));let C=I&&n.houseHides!==!1?o(y):null,Q=I&&n.bankHides!==!1?f(y):null,R=Q?C?{hides:S=>Q.hides(S)||C.hides(S)}:Q:C,T=I&&c?a(y):null;for(let S of t){let{mesh:k,c:_,width:L}=S;if(!_.cells)continue;let F=(S.runs||=[])[x-1]||={starts:new Int32Array(_.cells.first.length),counts:new Int32Array(_.cells.first.length),count:0,live:!1};F.live=!n.lodRangeOff,!(!F.live||!k.visible||k.isolaOccluded)&&(MA(S,_.cells.groups[L],I&&k.frustumCulled?u:null,k.frustumCulled?R:null,F),!F.count&&I&&k.frustumCulled&&(k.isolaOccluded=!0,A.push(k)))}let M=null;if(c)for(let S of c.bodies){let{mesh:k}=S,_=S.shown||=[];I&&S.frame&&S.frame!==M&&(M=S.frame,l.setFromProjectionMatrix(i.copy(S.frame).invert().premultiply(d)),r?.getDrawingBufferSize&&n.roomLevels!==!1?(m.setFromMatrixPosition(y.matrixWorld).applyMatrix4(S.frame),m.grain=RA/(.5*y.projectionMatrix.elements[5]*r.getDrawingBufferSize(h).y)):m.grain=0);let L=I&&n.bodyRuns!==!1&&k.visible&&!k.isolaOccluded?c.pass(S,x-1,S.frame?l:u,S.indoors?T:S.house&&C?.solid?n.houseSelf===!1?null:C.self||null:C,S.frame?m:null):null;_[x-1]=L,L&&!L.count&&!k.children.length&&(k.isolaOccluded=!0,A.push(k))}if(C?.solid)for(let{mesh:S,drift:k}of s())S.visible&&!S.isolaOccluded&&S.geometry.boundingBox&&C.hides(g.local(S,k))&&(S.isolaOccluded=!0,A.push(S));B(x,!0)},e.onAfterShadows=function(){w(),B(x),E&&E.apply(this,arguments)},e.onAfterRender=function(){b&&b.apply(this,arguments),x=Math.max(0,x-1),B(x)},()=>{w(),x=0,B(0)}}var J3=.35,X3=.7,Ks={top:7.75,fall:.812,ridge:-3.52};function $3(e=0){let t=J3+e,[n,o]=xt.x,[s,c]=xt.z,a=Math.SQRT1_2,f=Math.hypot(1,Ks.fall),d=[[1,0,0,o-t],[-1,0,0,-n-t],[0,0,1,c-t],[0,0,-1,-s-t],[0,-1,0,-.05]];for(let u of[1,-1])for(let A of[1,-1]){let i=u>0?o-t:n+t,l=A>0?c-t:s+t;d.push([u*a,0,A*a,a*(u*i+A*l-X3)])}for(let u of[1,-1])d.push([0,1/f,u*Ks.fall/f,(Ks.top-1.3*e+u*Ks.fall*Ks.ridge)/f]);return d}var Z3=.55;function Al(e,t=0){let n=t?null:Al(e,Z3),o=new dr().setFromMatrix4(e),s=new j().setFromMatrixPosition(e),c=new j,a=$3(t).map(([w,B,v,E])=>(c.set(w,B,v).applyMatrix3(o),[c.x,c.y,c.z,E+c.dot(s)])),f=a.length,d=new Float64Array(f),u=Float64Array.from(a.flat()),A=e.clone().invert(),i=0,l=0,m=0;function h(w){if(c.copy(w).applyMatrix4(A),c.x>xt.x[0]-.1&&c.x<xt.x[1]+.1&&c.z>xt.z[0]-.1&&c.z<xt.z[1]+.1)return!1;n?.from(w),i=w.x,l=w.y,m=w.z;for(let B=0;B<f;B++)d[B]=a[B][0]*i+a[B][1]*l+a[B][2]*m-a[B][3];return!0}function x(w,B,v){let E=0,b=1;for(let r=0,p=0;r<f;r++,p+=4){let y=d[r],I=u[p]*w+u[p+1]*B+u[p+2]*v-u[p+3];if(y>0){if(I>=0)return!1;let C=y/(y-I);C>E&&(E=C)}else if(I>0){let C=y/(y-I);C<b&&(b=C)}if(E>=b)return!1}return!0}function g({min:w,max:B}){if(!x((w.x+B.x)/2,(w.y+B.y)/2,(w.z+B.z)/2))return!1;for(let v=0;v<8;v++)if(!x(v&1?B.x:w.x,v&2?B.y:w.y,v&4?B.z:w.z))return!1;return!0}return{from:h,hides:g,through:x,solid:!0,self:n}}var Ys=-3.52,Xd=.812,gc=.28,ev=.015,{abs:tv,floor:$d,max:ov,min:Zd,round:eh}=Math;function nv(e){let t=xt.x[0]+.12,n=xt.x[1]-.12,o=Zd(Ys-xt.z[0],xt.z[1]-Ys)-.12,s=eh((n-t)/gc),c=eh((o-.06)/gc),a=new j,f=[],d=[],u=[0,1].map(()=>new Float32Array((s+1)*(c+1)).fill(1/0));for(let[A,i]of e)for(let l=0;l<A.count;l++){a.fromBufferAttribute(A,l).applyMatrix4(i);let m=tv(a.z-Ys),h=$d((a.x-t)/gc),x=$d((m-.06)/gc),g=a.y+Xd*m,w=u[a.z>Ys?1:0];for(let B of[h,h+1])for(let v of[x,x+1])B>=0&&B<=s&&v>=0&&v<=c&&(w[v*(s+1)+B]=Zd(w[v*(s+1)+B],g))}return u.forEach((A,i)=>{let l=f.length/3,m=0;for(let h of A)h<1/0&&(m=ov(m,h));if(m)for(let h=0;h<=c;h++)for(let x=0;x<=s;x++){let g=A[h*(s+1)+x],w=.06+(o-.06)*h/c;if(f.push(t+(n-t)*x/s,(g<1/0?g:m-.25)-Xd*w-ev,Ys+(i?w:-w)),x&&h){let B=l+h*(s+1)+x;d.push(B,B-1,B-s-1,B-1,B-s-2,B-s-1)}}}),{pos:f,index:d}}function th(e,t,n){let o=new nt().copy(n.matrixWorld).invert(),s=[];e.traverse(u=>{let A=u.material?.name,i=u.isMesh&&u.geometry.attributes.position;i&&(A===t.materials.roofPaint1||A===t.materials.roofPaint2)&&(i.array||i.data?.array)&&(u.updateWorldMatrix(!0,!1),s.push([i,o.clone().multiply(u.matrixWorld)]))});let{pos:c,index:a}=nv(s);if(!a.length)return null;let f=new at;f.setAttribute("position",new ze(c,3)),f.setAttribute("normal",new ze(c.map((u,A)=>A%3===1?1:0),3)),f.setIndex(a);let d=new Ie(f,new it({color:3809557,side:lt}));return d.name="The boards under the tiles",d.userData.houseWarp=d.userData.keepPainted=!0,n.add(d),d}var ul=128,ah=2400,oh=2;function rv(e,t=ah){let n=e.geometry,o=n?.attributes.position,s=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(s)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var av=new nt;function nh(e,t,n,o=e.geometry.attributes.position,s=null){let c=(s?av.multiplyMatrices(s,e.matrixWorld):e.matrixWorld).elements,a=t?t.length:o.count,f=o.isInterleavedBufferAttribute?o.data.array:o.array,d=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,u=o.offset||0,A=o.normalized?f instanceof Int16Array?1/32767:f instanceof Uint16Array?1/65535:f instanceof Int8Array?1/127:1/255:1,i=[];for(let l=0;l<a;l+=ul*3){let m=new pt,{min:h,max:x}=m;for(let g=l,w=Math.min(a,l+ul*3);g<w;g++){let B=(t?t[g]:g)*d+u,v=f[B]*A,E=f[B+1]*A,b=f[B+2]*A,r=c[0]*v+c[4]*E+c[8]*b+c[12],p=c[1]*v+c[5]*E+c[9]*b+c[13],y=c[2]*v+c[6]*E+c[10]*b+c[14];r<h.x&&(h.x=r),r>x.x&&(x.x=r),p<h.y&&(h.y=p),p>x.y&&(x.y=p),y<h.z&&(h.z=y),y>x.z&&(x.z=y)}i.push(m.expandByScalar(n))}return i}function sh(){let e=[],t=new WeakSet,n=[],o={};function s(u,A=.02,i=!1){if(t.has(u)||!rv(u,i?1:ah))return null;t.add(u),u.updateWorldMatrix(!0,!1);let l=u.geometry,m=new Map,h=u.matrixWorld.clone(),x=i?.isMatrix4?n.find(w=>w.equals(i))||n[n.push(i.clone())-1]:null;for(let w of new Set([l.index,u.userData.lod?.near,u.userData.lod?.far,...(u.userData.lod?.fine||[]).map(B=>B.index)])){if(w===void 0||w&&!w.array)continue;let B=nh(u,w?w.array:null,A,void 0,x),v=new pt;for(let E of B)v.union(E),x&&(E.room=!0,E.slack=Math.max(0,A-.02));m.set(w||o,{boxes:B,all:v,bytes:w?w.array.BYTES_PER_ELEMENT:1,count:w?w.count:l.attributes.position.count})}let g={mesh:u,g:l,at:h,levels:m,runs:[],stray:A,indoors:!!i,frame:x,house:!!u.userData.houseWarp,own:u.onBeforeRender!==Sa.prototype.onBeforeRender,most:Math.max(...[...m.values()].map(w=>w.boxes.length))};return e.push(g),g}function c(u,A=null){let i=e.find(x=>x.mesh===u),l=u.userData.lod,m=u.geometry.attributes.position;if(!i||!l||!i.at.equals(u.matrixWorld))return;let h=A?{array:A,itemSize:3,count:A.length/3}:m;if(h.isInterleavedBufferAttribute?h.data.array:h.array){for(let x of[l.near,l.far,...(l.fine||[]).map(g=>g.index)])if(x?.array&&!i.levels.has(x)){let g=nh(u,x.array,i.stray,h,i.frame),w=new pt;for(let B of g)w.union(B),i.frame&&(B.room=!0,B.slack=Math.max(0,i.stray-.02));i.levels.set(x,{boxes:g,all:w,bytes:x.array.BYTES_PER_ELEMENT,count:x.count}),g.length>i.most&&(i.most=g.length,i.runs.length=0)}}}function a(u,A,{whole:i,ranges:l,boxes:m,levels:h},x){let g=e.find(v=>v.mesh===u);if(!g||!g.frame||g.own||!g.levels.has(u.geometry.index))return!1;let w=[],B=new pt;for(let v=0;v<m.length;v+=6){let E=new pt;E.min.fromArray(m,v),E.max.fromArray(m,v+3),E.expandByScalar(g.stray),E.room=!0,E.slack=Math.max(0,g.stray-.02),w.push(E),B.union(E)}return g.levels.set(A,{boxes:w,all:B,bytes:A.array.BYTES_PER_ELEMENT,count:i,ranges:l,levels:h,errors:x}),w.length>g.most&&(g.most=w.length,g.runs.length=0),u.geometry.setIndex(A),u.geometry.setDrawRange(0,i),!0}let f={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function d(u,A,i,l,m=null){let{mesh:h,g:x,at:g}=u,w=h.geometry===x?u.levels.get(x.index||o):null;if(!w||!h.frustumCulled||!g.equals(h.matrixWorld))return null;let{boxes:B,bytes:v,count:E}=w,b=u.runs[A]||={starts:new Int32Array(u.most),counts:new Int32Array(u.most),count:0,drawn:0};if(b.count=b.drawn=0,!i.intersectsBox(w.all))return b;if(u.own)return B.some(R=>i.intersectsBox(R)&&!(l&&l.hides(R)))?null:f;if(w.ranges){let{ranges:R,levels:T,errors:M}=w,S=0,k=-1;for(let _=0;_<B.length;_++){let L=B[_];if(!i.intersectsBox(L)||l&&l.hides(L))continue;let F=0;if(m){let N=Math.max(L.min.x-m.x,0,m.x-L.max.x),P=Math.max(L.min.y-m.y,0,m.y-L.max.y),H=Math.max(L.min.z-m.z,0,m.z-L.max.z),U=Math.sqrt(N*N+P*P+H*H)*m.grain;for(;F<M.length&&M[F]<=U;)F++}let D=R[(_*T+F)*2],z=R[(_*T+F)*2+1];z&&(D===k?b.counts[S-1]+=z:(b.starts[S]=D*v,b.counts[S++]=z),k=D+z,b.drawn+=z)}return b.count=S,b}let r=Math.max(0,x.drawRange.start),p=Math.min(E,r+x.drawRange.count),y=ul*3,I=0,C=-oh-2,Q=0;for(let R=Math.floor(r/y),T=Math.min(B.length,Math.ceil(p/y));R<T;R++){if(!i.intersectsBox(B[R])||l&&l.hides(B[R]))continue;let M=Math.max(r,R*y),S=Math.min(p,(R+1)*y);I&&R-C<=oh+1?b.counts[I-1]+=S-Q:(b.starts[I]=M*v,b.counts[I++]=S-M),C=R,Q=S}b.count=I;for(let R=0;R<I;R++)b.drawn+=b.counts[R];return b}return{add:s,has:u=>e.some(A=>A.mesh===u),levelsOf:c,graded:a,pass:d,bodies:e}}var rh={"Kitchen wildflowers":.6,path_shale:.3,"East bank":.05,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function vc(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(rh[e.name])return rh[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.32:n===t.materials.pier||n==="WEB_island_mat"?.15:0}var sv=(e,t,n)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)+2*n;function ih(e,t,n){let o=new e.Vector3,s=new e.Vector3,c=new Map,a=n.onBeforeRender;n.onBeforeRender=function(u,A,i,l){a.call(this,u,A,i,l),o.setFromMatrixPosition(i.matrixWorld),c.clear()};let f=u=>{let A=c.get(u);if(A===void 0){let i=u.boundingSphere||u.geometry.boundingSphere;A=i?sv(o,s.copy(i.center).applyMatrix4(u.matrixWorld),i.radius*u.matrixWorld.getMaxScaleOnAxis()):1/0,c.set(u,A)}return A},d=(u,A)=>{if(u.groupOrder!==A.groupOrder)return u.groupOrder-A.groupOrder;if(u.renderOrder!==A.renderOrder)return u.renderOrder-A.renderOrder;let i=f(u.object),l=f(A.object);return i===l?u.material.id-A.material.id||u.id-A.id:i<l?-1:1};return t.setOpaqueSort(d),d}var{abs:xc,atan2:yc,ceil:ch,cos:dl,floor:js,max:is,min:iv,PI:hl,sin:ml,sqrt:lh}=Math,wc=(e,t)=>lh(e*e+t*t),Go=300,Sr=.5,cv=84,Js=ch(cv/Sr),lv=.06,fv=.1,pl=.06;function fh(e,t=.02){let{N:n,x0:o,z0:s,cw:c,ch:a,h:f}=e,d=new Float32Array(Go*Js),u=new Float32Array(Go),A=NaN,i=0,l=0,m=0,h=2*hl/Go,x=0,g=!0,w=(E,b)=>{let r=js((E-o)/c-.5),p=js((b-s)/a-.5);if(r<0||p<0||r>=n-1||p>=n-1)return-9;let y=p*n+r;return iv(f[y],f[y+1],f[y+n],f[y+n+1])};function B(E){if(!(E.y<t-.2))return!1;if(xc(E.x-A)+xc(E.y-i)+xc(E.z-l)<pl)return!0;A=E.x,i=E.y,l=E.z;let b=o+n*c,r=s+n*a;if(x=js(wc(is(o-A,0,A-b),is(s-l,0,l-r))/Sr)*Sr,g=x<4,m=-hl,h=2*hl/Go,!g){let p=yc((s+r)/2-l,(o+b)/2-A),y=dl(p),I=ml(p),C=0;for(let Q of[o-A,b-A])for(let R of[s-l,r-l])C=is(C,xc(yc(y*R-I*Q,y*Q+I*R)));m=p-C,h=2*C/(Go-1)}for(let p=0;p<Go;p++){let y=dl(m+p*h),I=ml(m+p*h),C=-1/0,Q=!0;u[p]=0;for(let R=0,T=p*Js;R<Js;R++,T++){let M=w(A+y*(x+(R+.5)*Sr),l+I*(x+(R+.5)*Sr));M<t+lv?(C=-1/0,Q=!1):(C=is(C,(M-fv-i)/(x+(R+1)*Sr)),Q&&g&&(u[p]=x+(R+1)*Sr)),d[T]=C}}return!0}function v({min:E,max:b}){let r=is(E.x-A,0,A-b.x),p=is(E.z-l,0,l-b.z),y=wc(r,p)-pl,I=js((y-x)/Sr)-2;if(I<0||I>=Js)return!1;let C=(E.x+b.x)/2-A,Q=(E.z+b.z)/2-l,R=yc(Q,C),T=wc(b.x-E.x,b.z-E.z)/2,M=wc(C,Q);if(M<2*T)return!1;let S=T/lh(M*M-T*T),k=M+T,_=(b.y-i+pl)/y,L=g?R-m:yc(ml(R-m-h*Go/2),dl(R-m-h*Go/2))+h*Go/2,F=js((L-S)/h)-1,D=ch((L+S)/h)+1;if(!g&&(F<0||D>=Go))return!1;for(let z=F;z<=D;z++){let N=(z%Go+Go)%Go;if(!(d[N*Js+I]>_)||u[N]&&k>u[N]-1)return!1}return!0}return{from:B,hides:v}}var Ah=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],Av=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],uv=[7,4,9,9,4,11,4,0,11,11,0,13],Ec=[Ah,Av,uv];function uh(e,t){let n=0,o=e.length*16;for(;n<o;){let s=n+o>>1;e[s>>4]>t?o=s:n=s+1}return n*3}function dh(e,t,n){let o=e.index.array,s=o.length/48;if(!s||s>65536||!Number.isInteger(s))return null;let c=new Uint32Array(s),a=new Float32Array(s);for(let l=0;l<s;l++){let m=l*48,h=o[m];for(let g=1;g<48;g++)if(o[m+g]!==h+Ah[g])return null;let x=Math.min(4095,Math.max(0,t(h)*4096|0));c[l]=x<<16|l}c.sort();for(let l=0;l<s;l++)a[l]=t(o[(c[l]&65535)*48]);let f=uh(a,n),d=f/48,u=[],A=0;for(let l of Ec)u.push(A),A+=d*l.length;let i=new o.constructor(A);for(let l=0;l<d;l++){let m=o[(c[l]&65535)*48];Ec.forEach((h,x)=>{for(let g=0;g<h.length;g++)i[u[x]+l*h.length+g]=m+h[g]})}return e.setIndex(new e.index.constructor(i,1)),{split:f,seeds:a,at:u}}function gl(e,{split:t,seeds:n,at:o},s,c,a){let f=uh(n,s)/48,d=a?2:Math.min(2,Math.floor(c)),u=Ec[d].length,A=d<2&&f*48===t?Math.floor(f*(c-d)):0;e.setDrawRange(o[d]+A*u,(f-A)*u+(A?A*Ec[d+1].length:0))}function hh(e,t){let n=e.index.array,o=n.length/3,s=new Float32Array(o);for(let A=0;A<o;A++)s[A]=t(n[A*3]);let c=4096,a=new Uint32Array(c+1),f=A=>Math.min(c-1,Math.max(0,A*c|0));for(let A=0;A<o;A++)a[f(s[A])+1]++;for(let A=0;A<c;A++)a[A+1]+=a[A];let d=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),u=new Float32Array(o);for(let A=0;A<o;A++){let i=a[f(s[A])]++;d[i*3]=n[A*3],d[i*3+1]=n[A*3+1],d[i*3+2]=n[A*3+2],u[i]=s[A]}return e.setIndex(new Ue(d,1)),u}var mh=(e,t)=>{let n=0,o=e.length;for(;n<o;){let s=n+o>>1;e[s]>t?o=s:n=s+1}return n*3},cs=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function ph({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:s=null}){let c={uLeafKeep:{value:e},uLeafScale:{value:n}},a=null,f=null,d=e,u=n,A=null,i=0;function l(x,g,w=!1){let B=x.geometry.index.count;if(A=w?dh(x.geometry,g,e):null,f=A?null:hh(x.geometry,g),a=x,m(d,u),A){let v=null,E=x.geometry;x.onBeforeShadow=()=>{v={...E.drawRange},gl(E,A,d,1,!0)},x.onAfterShadow=()=>{v&&E.setDrawRange(v.start,v.count),v=null}}console.info(`leaf cards: ${B/3} triangles sorted by seed; the main pass draws ${(x.geometry.drawRange.count/B*100).toFixed(0)} %`)}function m(x,g,w=!1){c.uLeafKeep.value=x,c.uLeafScale.value=g,A?gl(a.geometry,A,x,i,w):a&&a.geometry.setDrawRange(0,mh(f,x))}function h(x,g=0){if(i=s?cs(10,17,x)+cs(18,30,x):cs(Math.max(10,.017*g),Math.max(18,.034*g),x)+cs(Math.max(28,.049*g),Math.max(52,.096*g),x),s){let w=cs(s.from,s.to,x);d=e+(s.keep-e)*w,u=Math.min(Math.sqrt(.76/d),n)}return d}return{uniforms:c,attach:l,update:h,main:()=>m(d,u),mirror:()=>m(Math.min(t,d*(t/e)),s?u:o,!0),keep:e}}function gh({near:e=1,far:t=.3,from:n=40,to:o=90}){let s=[];function c(f,d){let u=hh(f.geometry,d);f.geometry.computeBoundingSphere(),s.push({o:f,seeds:u})}function a(f){for(let{o:d,seeds:u}of s){let A=d.geometry.boundingSphere.center.clone().applyMatrix4(d.matrixWorld),i=Math.hypot(f.position.x-A.x,f.position.z-A.z)-d.geometry.boundingSphere.radius*d.getWorldScale(new j).x;d.geometry.setDrawRange(0,mh(u,e+(t-e)*cs(n,o,i)))}}return{attach:c,update:a}}var vh=!1;function nr(e){vh||(vh=!0,no({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function xh(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function yh(e){addEventListener("error",()=>{xh()&&nr("The island could not load.")}),addEventListener("unhandledrejection",()=>{xh()&&nr("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),nr("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function wh(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}var Gt={uniform:{value:new j(0,0,-1)},reach:5.4,step:.6,on:!0,sync:!1},dv=Gt.step.toFixed(2),hv=10,vl=8,Rn=36,kn=12,mv=e=>e!==0&&(e&1)===0,Eh=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,bh=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function Bh(e,t,n,o,s,c){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let a=o+Math.min(e.getY(t),e.getY(t+1))*c.y-s;if(!(a>.05&&a<.8))return 0;for(let f=t;f<t+2;f++)e.setY(f,e.getY(f)-(a+.02)/c.y);return a}function Ih(e,t,n){let o=s=>Math.max(-32767,Math.min(32767,Math.round(s)));for(let s=0;s<t.length;s++){let c=3*(t[s]+n[s]-2),a=c+3,f=c-6,d=c-3,u=0,A=0;for(let l=0;l<3;l++){let m=e[c+l]+e[a+l]-e[f+l]-e[d+l],h=e[a+l]-e[c+l];u+=m*m/4,A+=h*h}let i=Math.min(.8,.9*Math.sqrt(A)/Math.max(1,Math.sqrt(u)));for(let l=0;l<3;l++){let m=(e[c+l]+e[a+l])/2,h=m+i*(m-(e[f+l]+e[d+l])/2),x=.03*(e[a+l]-e[c+l]);e[c+l]=o(h-x),e[a+l]=o(h+x)}}}function pv(e,t,n,o){let s=n.length/4,c=0,a=i=>{for(let l=0;l<s;)mv(n[l*4+3])?((e[(l+6)*3+1]||e[(l+7)*3+1])&&i(l),l+=vl):l++};a(()=>c++);let f=new Int16Array(c*Rn),d=new Uint8Array(c*kn),u=new Float32Array(c),A=0;return a(i=>{let l=A*Rn,m=A*kn;for(let h=i;h<i+vl;h++)f[l++]=e[h*3],f[l++]=e[h*3+1],f[l++]=e[h*3+2],f[l++]=h-i&1?h-i===1?o[i]-32768:0:Math.round(t[h*4+3]*32767/255);for(let h=0;h<4;h++)f[l++]=n[i*4+h];for(let h=i;h<i+vl;h+=2)for(let x=0;x<3;x++)d[m++]=t[h*4+x]+t[h*4+4+x]+1>>1;u[A++]=o[i]/65535}),{count:c,shape:f,tint:d,own:u}}var Ch="swA swB swC swD swE swF swG swH".split(" "),Sh=`
  uniform vec3 uSward;
  #ifdef SWARD
  uniform vec3 uRootC, uRootH; attribute vec4 _root3q;
  attribute vec4 ${Ch.join(", ")}, swT0, swT1, swT2;
  vec3 swPos, swTint; vec4 _height4; float _phase;
  #define position swPos


  void swardPoint() {
    float t = float(gl_VertexID >> 1) / float(SWARD), u = 1. - t, at = 3. * t, off = distance(cameraPosition.xz, uRootC.xz + uRootH.xz * _root3q.xz), far = sqrt(max(uSward.z, .01)) - ${dv}, away = smoothstep(.66 * far, far, off);
    vec4 soft = vec4(u * u * u, 3. * u * u * t, 3. * u * t * t, t * t * t), hard = max(1. - abs(vec4(0., 1., 2., 3.) - at), 0.), w = mix(soft, hard, away);
    bool other = (gl_VertexID & 1) == 1;
    vec3 a = swA.xyz, b = swC.xyz, c = swE.xyz, d = swG.xyz, a1 = swB.xyz, b1 = swD.xyz, c1 = swF.xyz, d1 = swH.xyz;
    vec3 spine = .5 * mat4x3(a + a1, b + b1, c + c1, d + d1) * w, half_ = .5 * mat4x3(a1 - a, b1 - b, c1 - c, d1 - d) * w * mix(1.22 * mix(.30, 1., smoothstep(0., .30, t)), 1., away);
    swPos = (spine + (other ? half_ : -half_)) * mix(1., 1. - smoothstep(.45 * far, .98 * far, off), step(.5, swD.w));
    _height4 = vec4(dot(vec4(swA.w, swC.w, swE.w, swG.w), w)); _phase = (swB.w * 32767. + 32768.) / 65535.;
    swTint = mat4x3(swT0.rgb, vec3(swT0.a, swT1.rg), vec3(swT1.ba, swT2.r), swT2.gba) * w;
  }
  #endif
`,Mh=`
  #ifdef BLADE_NEAR
  { vec2 off = _root - uSward.xy; bool here = dot(off, off) < uSward.z && mod(floor(_root3q.w * 32767. + .5), 2.) < .5 && uMirror < .5;
    #ifdef SWARD
    here = !here;
    #endif
    if (here) transformed.xyz = vec3(0., -1.0e4, 0.); }
  #endif
`;function gv(e,t,n,o){let s=l=>{let m=Math.sin(n*917.3+l*78.2)*43758.5;return m-Math.floor(m)},c=1.5*(s(1)-.5),a=Math.cos(c)*(.78+.18*s(2)),f=Math.sin(c)*(.78+.18*s(2)),d=6.2832*s(3),u=.08+.11*s(4),A=.74+.24*s(5);for(let l=t;l<t+32;l+=4){let m=e[l],h=e[l+2];e[l]=a*m+f*h,e[l+1]*=A,e[l+2]=a*h-f*m}e[t+15]=32767;let i=(l,m)=>{e[t+l]=Math.max(-32767,Math.min(32767,e[t+l]+m/o[l-32]))};i(32,u*Math.cos(d)),i(33,-.012),i(34,u*Math.sin(d))}function vv(e,t,n){let o=.8+.09*(n*13.7%1);for(let s=t;s<t+kn;s++)e[s]=Math.round(e[s]*(s%3===(t+2)%3?Math.min(1,o+.07):o))}function Qh(e,t,{pairs:n=10,reach:o=Gt.reach,thick:s=!1,sync:c=!1}={}){Gt.reach=o,Gt.sync=c;let a=e.getContext(),f=new nt,d=new Map,u=new Le(1e6,1e6),A=null,i=null,l=0,m=1,h,x,g=!0,w=0;function B(p){let y=new mA,I=[];l=p;for(let C=2;C<n*2;C+=2)I.push(C-2,C-1,C,C-1,C+1,C);y.setIndex(I),y.setAttribute("position",new Ue(new Float32Array(n*6),3)),h=new d0(new Int16Array(p*Rn),Rn),x=new d0(new Uint8Array(p*kn),kn);for(let C of[h,x])C.setUsage(mi);Ch.forEach((C,Q)=>y.setAttribute(C,new Pn(h,4,Q*4,!0))),y.setAttribute("_root3q",new Pn(h,4,32,!0));for(let C=0;C<3;C++)y.setAttribute("swT"+C,new Pn(x,4,C*4,!0));return y.instanceCount=0,y.boundingSphere=new Zt,y}function v(p){return i||(i=p.clone(),i.onBeforeCompile=p.onBeforeCompile,Object.hasOwn(p,"customProgramCacheKey")&&(i.customProgramCacheKey=p.customProgramCacheKey),i.defines={...p.defines,SWARD:n-1},i.name=(p.name||"blade")+" sward",i)}function E(p){let y=p.mesh.geometry,I=y.attributes,C=I.position.count,Q=[I.position,I.color,I._root3q,I._phase].map(_=>e.isolaAttributes.get(_)?.buffer);if(Q.some(_=>!_))return null;let R=[C*6,C*4,C*8,C*2],T=R.reduce((_,L)=>_+L),M=a.createBuffer(),S=0;a.bindBuffer(a.COPY_WRITE_BUFFER,M),a.bufferData(a.COPY_WRITE_BUFFER,T,a.STREAM_READ),Q.forEach((_,L)=>{a.bindBuffer(a.COPY_READ_BUFFER,_),a.copyBufferSubData(a.COPY_READ_BUFFER,a.COPY_WRITE_BUFFER,0,S,R[L]),S+=R[L]}),a.bindBuffer(a.COPY_READ_BUFFER,null),a.bindBuffer(a.COPY_WRITE_BUFFER,null);let k=Gt.sync?null:a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0);return a.flush(),{buffer:M,wait:k,n:C,total:T,seen:w,blades:null}}function b(p){if(p.blades)return!0;if(p.wait){let C=a.clientWaitSync(p.wait,0,0);if(C!==a.ALREADY_SIGNALED&&C!==a.CONDITION_SATISFIED)return!1;a.deleteSync(p.wait)}let y=new ArrayBuffer(p.total),I=p.n;return a.bindBuffer(a.COPY_READ_BUFFER,p.buffer),a.getBufferSubData(a.COPY_READ_BUFFER,0,new Uint8Array(y)),a.bindBuffer(a.COPY_READ_BUFFER,null),a.deleteBuffer(p.buffer),p.buffer=p.wait=null,p.blades=pv(new Int16Array(y,0,I*3),new Uint8Array(y,I*6,I*4),new Int16Array(y,I*10,I*4),new Uint16Array(y,I*18,I)),g=!0,!0}function r(p,y,I){let C=t.c.value,Q=t.h.value,R=[Q.x/32767,Q.y/32767,Q.z/32767],T=Gt.reach*Gt.reach,M=Array.from({length:Math.ceil(Gt.reach*3)},()=>[]),S=0,k=0;I.forEach(({blades:_},L)=>{for(let F=0;F<_.count;F++){let D=F*Rn+32,z=C.x+R[0]*_.shape[D]-p,N=C.z+R[2]*_.shape[D+2]-y,P=z*z+N*N;if(P>=T)continue;let H=Math.sqrt(P);_.own[F]<=Math.max(Si(Math.max(0,H-1)),Si(H),Si(H+1))+1e-4&&(M[Math.floor(H*3)].push(L*65536+F),S+=s?2:1)}}),S>l&&(A.geometry.dispose(),A.geometry=B(Math.ceil(S*1.35)));for(let _ of M)for(let L of _){let F=I[L>>>16].blades,D=L&65535;for(let z=0;z<=+s;z++)h.array.set(F.shape.subarray(D*Rn,(D+1)*Rn),k*Rn),x.array.set(F.tint.subarray(D*kn,(D+1)*kn),k*kn),z&&(gv(h.array,k*Rn,F.own[D],R),vv(x.array,k*kn,F.own[D])),k++}for(let[_,L]of[[h,Rn],[x,kn]])_.clearUpdateRanges(),_.addUpdateRange(0,S*L),_.needsUpdate=!0;A.geometry.instanceCount=S,u.set(p,y),g=!1}return{get mesh(){return A},held:d,state:Gt,material:v,update(p){let y=Gt.uniform.value,I=en[0];if(!I?.near||!I.mesh.parent)return;A||(A=new Ie(B(1024),v(I.near)),A.name="near_sward",A.renderOrder=-1,A.castShadow=!1,A.matrixAutoUpdate=!1,A.raycast=()=>{},I.mesh.parent.add(A),A.matrix.copy(I.mesh.matrix),A.updateMatrixWorld(!0),f.copy(A.matrixWorld).invert(),m=A.matrixWorld.getMaxScaleOnAxis()),A.material.clippingPlanes!==I.near.clippingPlanes&&(A.material.clippingPlanes=I.near.clippingPlanes,A.material.clipIntersection=I.near.clipIntersection,A.material.needsUpdate=!0),w++;let{x:C,y:Q,z:R}=p.position,T=Gt.reach+Gt.step,M=[],S=Gt.on,k=!1;if(Gt.on)for(let F of en){let{min:D,max:z}=F.c,N=Math.max(D[0]-C,0,C-z[0]),P=Math.max(D[1]-Q,0,Q-z[1]),H=Math.max(D[2]-R,0,R-z[2]);if(N*N+P*P+H*H>T*T)continue;k=!0;let U=d.get(F);if(!U){if(U=E(F),!U){S=!1;continue}d.set(F,U)}U.seen=w,b(U)?M.push(U):S=!1}let _=Math.hypot(C-u.x,R-u.y);if(S&&k&&(g||_>Gt.step)){r(C,R,M);for(let[F,D]of d)d.size>hv&&D.seen!==w&&D.blades&&d.delete(F)}let L=Gt.on&&k&&Math.hypot(C-u.x,R-u.y)<1.2&&A.geometry.instanceCount>0;y.set(u.x,u.y,L?Gt.reach*Gt.reach:-1),A.visible=L,L&&(A.geometry.boundingSphere.center.set(u.x,Q-1.5,u.y).applyMatrix4(f),A.geometry.boundingSphere.radius=(Gt.reach+4)/m)}}}var xv=2.823529411764706,yv=2,wv=130,xl=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function Rh(e,t,n=0,o=65536){let{nb:s,cnt:c,pat:a,root:f,phase:d,pos:u,hf:A,col:i}=e,l=new Uint32Array(s+1),m=new Map,h=new Map;for(let b=0;b<s;b++)l[b+1]=l[b]+c[b];let x=b=>a[b]*16+c[b],g=(b,r)=>(b+512)*1024+r+512,w=b=>[f[b*3]*1,f[b*3+2]*.68];for(let b=0;b<s;b++)if(d[b]<t){let[r,p]=w(b),y=g(Math.floor(r/256),Math.floor(p/256)),I=m.get(y);I||m.set(y,I=[]),I.push(b),I=h.get(x(b)),I||h.set(x(b),I=[]),I.push(b)}let B=new Float32Array(s);for(let b=0;b<s;b++)if(d[b]<t){let r=255;for(let p=l[b];p<l[b+1];p++)r=Math.min(r,A[p*4]);B[b]=r*xv}let v=(b,r,p)=>{let y=f[b*3+1]*.033,I=Math.floor(r/256),C=Math.floor(p/256),Q=0,R=0;for(let T=I-1;T<=I+1;T++)for(let M=C-1;M<=C+1;M++)for(let S of m.get(g(T,M))||[]){if(B[S]>600)continue;let k=f[S*3]*1-r,_=f[S*3+2]*.68-p,L=1/(k*k+_*_+900);Q+=L*(f[S*3+1]*.033-B[S]),R+=L}return R?y-Q/R:0},E=0;for(let b=0;b<s;b++){if(d[b]<t||d[b]>=o)continue;let[r,p]=w(b),y=xl(n+b),I=xl(n+b+1540483477),C=y*6.283185307179586,Q=380+380*I,R=r+Q*Math.cos(C),T=p+Q*Math.sin(C),M=x(b),S=-1,k=1/0,_=Math.floor(R/256),L=Math.floor(T/256),F=v(b,r,p);if(F>wv)continue;for(let G=0;G<=3&&(G-1)*256<k;G++)for(let W=_-G;W<=_+G;W++)for(let q=L-G;q<=L+G;q++)if(Math.max(Math.abs(W-_),Math.abs(q-L))===G)for(let K of m.get(g(W,q))||[]){if(x(K)!==M)continue;let O=Math.hypot(f[K*3]*1-R,f[K*3+2]*.68-T)+yv*Math.abs(B[K]-F);O<k&&(k=O,S=K)}if(S<0){let G=h.get(M);if(!G)continue;S=G[Math.floor(I*G.length)]}let D=(xl(n+b+461845907)-.5)*.9,z=Math.cos(D),N=Math.sin(D),P=l[b]*4,H=l[S]*4,U=c[b]*4;for(let G=0;G<U;G+=4){let W=u[H+G],q=u[H+G+2];u[P+G]=Math.round(z*W+N*q),u[P+G+1]=u[H+G+1],u[P+G+2]=Math.round(z*q-N*W),A[P+G]=A[H+G],i[P+G]=i[H+G],i[P+G+1]=i[H+G+1],i[P+G+2]=i[H+G+2]}E++}return E}var bl="ISOLA_meadow_codec",Ev=843271497,wl=11,bc=1<<wl,kh=1<<23,Bc=64,El=Bc+88,bv=0,Bv=1,Iv=11,Cv=12,Sv=13,Mv=14,Qv=24,_h=32,Lh=_h+128,Fh=Lh+64,Hh=Fh+48,Th=Hh+8;var Dh=e=>e>>>1^-(e&1),Rv=255/720,Nh=8192,Bl=32768,kv=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function Ic(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function Sc(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function Cc(e,t,n,o,s){let c=Sc(e,t,n,s),a=n-.5-c*o,f=n+.5-c*o,d=a>e[t]?a:e[t],u=f<e[t+1]?f:e[t+1];return d<u?(e[t]=d,e[t+1]=u,!0):(e[t]=a,e[t+1]=f,!1)}var Tv=(e,t)=>e>>t&1&&e>>t+1===0;function yl(e,t,n,o,s,c,a){let f=new Float64Array(2),d=!1;for(let u=0;u<n;u++){if(Tv(a,u))continue;if(!d){Ic(f,0,e[(t+u)*4+o]),d=!0;continue}let A=e[(t+u)*4+o],i=Sc(f,0,A,c),l=Math.round(i*s+f[0]),m=Math.round(i*s+f[1]);if(A!==l&&(A!==m||m===l)||!Cc(f,0,A,s,c))return 0}return 1}function Dv(e,t,n){let o=255;for(let c=0;c<n;c++)e[(t+c)*4]<o&&(o=e[(t+c)*4]);let s=0;for(let c=0;c<n;c++)e[(t+c)*4]===o&&(s|=1<<c);return s}function zv(e,t,n,o){let{nb:s,cnt:c,pat:a,root:f}=n,d=0,u=0,A=0;for(let l=0;l<s;l++){let m=c[l]=e.res(bv,8,c[l]);a[l]=e.res(Bv+(m<9?m:9),0,a[l]),d=f[l*3]=e.res(Iv,d,f[l*3]),u=f[l*3+1]=e.res(Cv,u,f[l*3+1]),A=f[l*3+2]=e.res(Sv,A,f[l*3+2])}let i=new Uint32Array(s+1);for(let l=0;l<s;l++)i[l+1]=i[l]+c[l];zh(e,n,o,i,!0),t&&zh(t,n,o,i,!1)}function zh(e,t,n,o,s){let{nb:c,cnt:a,pat:f,phase:d,pos:u,hf:A,col:i}=t,l=e.enc,m=n.w,h=n.cw,x=n.cs,g=[n.step[0],n.step[2],n.step[1]],w=g.map(C=>1/C),B=new Float64Array(24),v=new Float64Array(32),E=new Float64Array(6),b=new Float64Array(3),r=[];for(let C of Object.keys(m)){let Q=new Float64Array(256);m[C].forEach((R,T)=>{R&&R.forEach((M,S)=>M.forEach((k,_)=>{Q[(T*4+S)*8+_]=k}))}),r[C]=Q}let p=128,y=128,I=128;for(let C=0;C<c;C++){if(d[C]<Nh!==s)continue;let Q=o[C],R=a[C],T=f[C],M=T===0&&R===8?0:1,S=r[T],k=h[T],_=e.res(Mv+(R<9?R:9),3,l?Dv(A,Q,R):0),L=e.res(Qv+M,5,l?yl(u,Q,R,0,g[0],w[0],_)|yl(u,Q,R,1,g[1],w[1],_)<<1|yl(u,Q,R,2,g[2],w[2],_)<<2:0),F=0,D=0,z=0,N=!1;for(let U=0;U<R;U++){let G=(Q+U)*4,W=_>>U&1,q=W&&_>>U+1===0,K=_h+(M*8+(U<7?U:7))*8;if(q)u[G]=e.res(K+6,-F,u[G]),u[G+2]=e.res(K+6,-z,u[G+2]),u[G+1]=e.res(K+6,-D,u[G+1]);else{if(U===0)b[0]=0,b[1]=0,b[2]=0;else if(S){let ee=B[0],ae=B[1],te=B[2],$=U*32;for(let Z=1;Z<U;Z++){let me=v[Z*4],ue=v[Z*4+1],le=v[Z*4+2],pe=S[$+Z-1],he=S[$+8+Z-1];ee+=pe*me-he*le,te+=pe*le+he*me,ae+=S[$+16+Z-1]*ue+S[$+24+Z-1]*v[Z*4+3]}b[0]=ee,b[1]=ae,b[2]=te}else b[0]=B[(U-1)*3],b[1]=B[(U-1)*3+1],b[2]=B[(U-1)*3+2];for(let ee=0;ee<3;ee++){let ae=G+ee;if(N&&L>>ee&1){let te=g[ee],$=e.res(K+3+ee,Sc(E,ee*2,b[ee],w[ee]),l?Sc(E,ee*2,u[ae],w[ee]):0),Z=$*te+E[ee*2],me=$*te+E[ee*2+1],ue=Math.round(Z),le=Math.round(me);if(ue===le)u[ae]=ue;else{let pe=(ue+.5-Z)/(me-Z),he=pe<0?0:pe>=1?7:Math.floor(pe*8);u[ae]=ue+e.res(Hh+he,0,u[ae]-ue)}}else u[ae]=e.res(K+ee,Math.round(b[ee]),u[ae])}}let O=u[G],X=u[G+1],oe=u[G+2];if(B[U*3]=O,B[U*3+1]=X,B[U*3+2]=oe,U){let ee=O-B[0],ae=oe-B[2];v[U*4]=ee,v[U*4+1]=X-B[1],v[U*4+2]=ae,v[U*4+3]=Math.sqrt(ee*ee+ae*ae)}W&&(F+=O,D+=X,z+=oe),!q&&(N?(L&1&&Cc(E,0,O,g[0],w[0]),L&2&&Cc(E,2,X,g[1],w[1]),L&4&&Cc(E,4,oe,g[2],w[2])):(Ic(E,0,O),Ic(E,2,X),Ic(E,4,oe),N=!0))}let P=-1;for(let U=0;U<R;U++){let G=(Q+U)*4,W=_>>U&1,q=Lh+(M*8+(U<7?U:7))*4,K;if(W&&P>=0)K=e.res(q,P,A[G]);else{let O=-1,X=-1;for(let ee=U-1;ee>=0;ee--){let ae=A[(Q+ee)*4];if(ae>0&&ae<255){O=ee;break}X<0&&(X=ee)}let oe=O>=0?1:2;if(O<0&&(O=X),O>=0){let ee=Math.round(A[(Q+O)*4]+Rv*(B[U*3+1]-B[O*3+1]));ee=ee<0?0:ee>255?255:ee,K=e.res(q+oe,ee,A[G])}else K=e.res(q+3,0,A[G])}A[G]=K,W&&P<0&&(P=K)}let H=Q*4;for(let U=0;U<R;U++){let G=(Q+U)*4,W=M*8+(U<7?U:7),q=Fh+W*3,K=k&&k[U],O,X,oe;if(U===0)O=y,X=p,oe=I;else if(K){let me=i[H],ue=i[H+1],le=i[H+2],pe=K[0],he=K[1],Te=K[2];X=me+pe[U-1],O=ue+he[U-1],oe=le+Te[U-1];for(let Fe=1;Fe<U;Fe++){let ke=H+Fe*4;X+=pe[Fe-1]*(i[ke]-me),O+=he[Fe-1]*(i[ke+1]-ue),oe+=Te[Fe-1]*(i[ke+2]-le)}}else X=i[G-4],O=i[G-3],oe=i[G-2];let ee=e.res(q+1,Math.round(O),i[G+1]),ae=ee-O,te=x[W],$=e.res(q,Math.round(X+te[0]*ae),i[G]),Z=e.res(q+2,Math.round(oe+te[1]*ae),i[G+2]);i[G]=$,i[G+1]=ee,i[G+2]=Z,U===0&&(p=$,y=ee,I=Z)}}}function Ph(e){let t=0,n=()=>{let a=0,f=0,d;do d=e[t++],a+=(d&127)*2**f,f+=7;while(d&128);return a},o=new Uint32Array(Th*El),s=new Uint8Array(Th*bc),c=n();for(let a=0;a<c;a++){let f=n(),d=n(),u=0,A=0;for(let i=0;i<d;i++){u+=n();let l=n();o[f*El+u]=l|A<<16,s.fill(u,f*bc+A,f*bc+A+l),A+=l}}return{fc:o,lut:s}}var Mc=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,s=o&bc-1,c=this.lut[t<<wl|s],a=this.fc[t*El+c];if(o=(a&65535)*(o>>>wl)+s-(a>>>16),o<kh){let u=this.buf;do o=(o<<8|u[this.p++])>>>0;while(o<kh)}if(this.x=o,c<Bc)return n+Dh(c);let f=c-Bc,d=f>>2;return n+Dh(((4|f&3)<<d|this.raw(d))+Bc-4)}};function Gh(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==Ev)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),s=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return s.body=8+o,s}function _v(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function Uh(e,t,n,o,s,c=!1){let a=_v(n.nb,n.nv);for(let f=0;f<n.nb;f++)a.phase[f]=kv(n.b0+f);return zv(new Mc(e,o.rans,o.bits),s?new Mc(e,s.rans,s.bits):null,a,t),c&&!s&&Rh(a,Nh,n.b0,c===!0?65536:c),Lv(a)}var Wh={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function Lv(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),s=new Uint8Array(t*4),c=new Uint8Array(t*4);for(let a=0;a<t;a++)n[a*4]=e.root[a*3],n[a*4+1]=e.root[a*3+1],n[a*4+2]=e.root[a*3+2],o[a*2]=e.phase[a],s[a*4]=e.cnt[a],c[a*4]=e.pat[a];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:s.buffer,pattern:c.buffer}}function Il(e,t,n,o){let s=t instanceof Uint8Array?t:new Uint8Array(t),c=e.body+e.tablesLength+o.a,a={rans:s.subarray(c,c+o.aRans),bits:s.subarray(c+o.aRans,c+o.aRans+o.aBits)},f=null;if(n){let d=n instanceof Uint8Array?n:new Uint8Array(n);f={rans:d.subarray(o.b,o.b+o.bRans),bits:d.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a,b:f}}function Cl(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}function Fv(e){let t={},n=[];for(let[o,[s,c,a]]of Object.entries(Wh)){let f=s*c,d=a==="b",u=new Uint8Array((d?e.nb:e.nv)*f);n.push({name:o,dst:u,stride:f,blade:d}),t[o]=u.buffer}return{views:t,put(o,s){let c=e.segments[o];for(let{name:a,dst:f,stride:d,blade:u}of n)f.set(new Uint8Array(s[a]),(u?c.b0:c.v0)*d)}}}var Oh=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function Hv(e,t,{workerUrl:n,workers:o=4,twins:s=!1}={}){let c=Gh(e),a=c.segments,f=Math.min(a.length,o),d=Fv(c),u=async()=>{let i=Ph(Cl(c,e));for(let[l,m]of a.entries()){await new Promise(g=>setTimeout(g,0));let{a:h,b:x}=Il(c,e,t,m);d.put(l,Uh(i,c.params,m,h,x,s))}return{header:c,views:d.views}};if(!n||f<1||typeof Worker>"u")return u();let A=[];try{await new Promise((i,l)=>{let m=0,h=0,x=g=>{if(m>=a.length)return;let w=m++,{a:B,b:v}=Il(c,e,t,a[w]),E={i:w,seg:a[w],params:c.params,twins:s,a:Oh(B),b:Oh(v)};g.tables||(E.tables=Cl(c,e).slice(),g.tables=!0),g.postMessage(E,[E.a.rans.buffer,E.a.bits.buffer,...E.b?[E.b.rans.buffer,E.b.bits.buffer]:[],...E.tables?[E.tables.buffer]:[]])};for(let g=0;g<f;g++){let w=new Worker(n,{type:"module"});w.onmessage=({data:B})=>{if(B.error){l(new Error("meadow worker: "+B.error));return}try{d.put(B.i,B.views)}catch(v){l(v);return}++h===a.length?i():x(w)},w.onerror=B=>l(B.error||new Error("meadow worker: "+(B.message||"failed to start"))),A.push(w),x(w)}})}catch(i){return console.warn("meadow: decoding on the main thread ("+i.message+")"),u()}finally{for(let i of A)i.terminate()}return{header:c,views:d.views}}var Qc=class{constructor(t,n){this.name=bl,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[bl];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let s=performance.now();return Hv(o,this.opts.rest,this.opts).then(c=>(this.ms=performance.now()-s,c))})),this.decoded.then(o=>o.views[n.stream])):null}};async function qh(e,t,n,o){let s=new Uint32Array(e.count+1),c=new Uint16Array(e.count),a=0;for(let f=0;f<e.count;f++){f&&!(f&16383)&&await o();let d=e.getX(f);s[f+1]=s[f]+d,c[f]=Math.round(t.getX(f)*65535),(!n||c[f]<32768||c[f]===65535)&&(a+=d)}return{fileStart:s,bph:c,capacity:a}}async function Vh(e,t,n,o,s=!1){let c=e.position,a=e.color,f=e._height4;if(Object.keys(e).length!==3||!c?.normalized||!a?.normalized||!f?.normalized||c.itemSize!==3||a.itemSize!==3||f.itemSize!==4||c.data?.stride!==4||a.data?.stride!==4||c.offset||a.offset||f.isInterleavedBufferAttribute||c.count!==a.count||c.count!==f.count||!(c.array instanceof Int16Array&&a.array instanceof Uint8Array&&f.array instanceof Uint8Array))return null;let d=c.array,u=a.array,A=f.array,i=t.length-1,l=t[i],m=s||l===c.count,h=m?d:new Int16Array(3*l),x=m?u:new Uint8Array(4*l);function g(w,B){let v=3*t[w],E=4*t[w];for(let b=w;b<B;b++){let r=4*t[b+1];for(let p=4*n[b];E<r;p+=4)h[v++]=d[p],h[v++]=d[p+1],h[v++]=d[p+2],x[E++]=u[p],x[E++]=u[p+1],x[E++]=u[p+2],x[E++]=A[p]}}for(let w=0;w<i;w+=8192)w&&await o(),g(w,Math.min(w+8192,i));return{position:new Ue(h.subarray(0,3*l),3,!0),paint(w,B,v){let E=new aA(x.subarray(4*B,4*v),4);w.setAttribute("color",new Pn(E,3,0,!0)),w.setAttribute("_height4",new Pn(E,1,3,!0))}}}var Nv=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:o,msg:s,transfer:c}=this.queue.shift();this.workersResolve[e]=o,this.workers[e].postMessage(s,c)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let o=this._getIdleWorker();o!==-1?(this._initWorker(o),this.workerStatus|=1<<o,this.workersResolve[o]=n,this.workers[o].postMessage(e,t)):this.queue.push({resolve:n,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},Pv=0,Kh=2,Gv=1,Yh=2,Uv=0,Wv=1,Ov=10,qv=0,Xh=9,$h=15,Zh=16,em=22,tm=37,om=43,nm=76,rm=83,am=97,sm=100,im=103,cm=109,lm=165,fm=166,Vv=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},Xs=class{constructor(e,t,n,o){this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=o,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,o=0;for(;this._dataView.getUint8(this._offset)!==t&&o<e;)o++,this._offset++;return o<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,o)}},Ow=new Uint8Array([0]),go=[171,75,84,88,32,50,48,187,13,10,26,10];function jh(e){return typeof TextDecoder<"u"?new TextDecoder().decode(e):Buffer.from(e).toString("utf8")}function Kv(e){let t=new Uint8Array(e.buffer,e.byteOffset,go.length);if(t[0]!==go[0]||t[1]!==go[1]||t[2]!==go[2]||t[3]!==go[3]||t[4]!==go[4]||t[5]!==go[5]||t[6]!==go[6]||t[7]!==go[7]||t[8]!==go[8]||t[9]!==go[9]||t[10]!==go[10]||t[11]!==go[11])throw new Error("Missing KTX 2.0 identifier.");let n=new Vv,o=17*Uint32Array.BYTES_PER_ELEMENT,s=new Xs(e,go.length,o,!0);n.vkFormat=s._nextUint32(),n.typeSize=s._nextUint32(),n.pixelWidth=s._nextUint32(),n.pixelHeight=s._nextUint32(),n.pixelDepth=s._nextUint32(),n.layerCount=s._nextUint32(),n.faceCount=s._nextUint32();let c=s._nextUint32();n.supercompressionScheme=s._nextUint32();let a=s._nextUint32(),f=s._nextUint32(),d=s._nextUint32(),u=s._nextUint32(),A=s._nextUint64(),i=s._nextUint64(),l=new Xs(e,go.length+o,3*c*8,!0);for(let _=0;_<c;_++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+l._nextUint64(),l._nextUint64()),uncompressedByteLength:l._nextUint64()});let m=new Xs(e,a,f,!0),h={vendorId:m._skip(4)._nextUint16(),descriptorType:m._nextUint16(),versionNumber:m._nextUint16(),descriptorBlockSize:m._nextUint16(),colorModel:m._nextUint8(),colorPrimaries:m._nextUint8(),transferFunction:m._nextUint8(),flags:m._nextUint8(),texelBlockDimension:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],bytesPlane:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],samples:[]},x=(h.descriptorBlockSize/4-6)/4;for(let _=0;_<x;_++){let L={bitOffset:m._nextUint16(),bitLength:m._nextUint8(),channelType:m._nextUint8(),samplePosition:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&L.channelType?(L.sampleLower=m._nextInt32(),L.sampleUpper=m._nextInt32()):(L.sampleLower=m._nextUint32(),L.sampleUpper=m._nextUint32()),h.samples[_]=L}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(h);let g=new Xs(e,d,u,!0);for(;g._offset<u;){let _=g._nextUint32(),L=g._scan(_),F=jh(L),D=g._scan(_-L.byteLength);n.keyValue[F]=F.match(/^ktx/i)?jh(D):D,g._offset%4&&g._skip(4-g._offset%4)}if(i<=0)return n;let w=new Xs(e,A,i,!0),B=w._nextUint16(),v=w._nextUint16(),E=w._nextUint32(),b=w._nextUint32(),r=w._nextUint32(),p=w._nextUint32(),y=[];for(let _=0;_<c;_++)y.push({imageFlags:w._nextUint32(),rgbSliceByteOffset:w._nextUint32(),rgbSliceByteLength:w._nextUint32(),alphaSliceByteOffset:w._nextUint32(),alphaSliceByteLength:w._nextUint32()});let I=A+w._offset,C=I+E,Q=C+b,R=Q+r,T=new Uint8Array(e.buffer,e.byteOffset+I,E),M=new Uint8Array(e.buffer,e.byteOffset+C,b),S=new Uint8Array(e.buffer,e.byteOffset+Q,r),k=new Uint8Array(e.buffer,e.byteOffset+R,p);return n.globalData={endpointCount:B,selectorCount:v,imageDescs:y,endpointsData:T,selectorsData:M,tablesData:S,extendedData:k},n}var Sl,rr,zl,Ml={env:{emscripten_notify_memory_growth:function(e){zl=new Uint8Array(rr.exports.memory.buffer)}}},Yv=class{init(){return Sl||(Sl=typeof fetch<"u"?fetch("data:application/wasm;base64,"+Jh).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,Ml)).then(this._init):WebAssembly.instantiate(Buffer.from(Jh,"base64"),Ml).then(this._init),Sl)}_init(e){rr=e.instance,Ml.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!rr)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,o=rr.exports.malloc(n);zl.set(e,o),t=t||Number(rr.exports.ZSTD_findDecompressedSize(o,n));let s=rr.exports.malloc(t),c=rr.exports.ZSTD_decompress(s,t,o,n),a=zl.slice(s,s+c);return rr.exports.free(o),rr.exports.free(s),a}},Jh="AGFzbQEAAAABpQEVYAF/AX9gAn9/AGADf39/AX9gBX9/f39/AX9gAX8AYAJ/fwF/YAR/f39/AX9gA39/fwBgBn9/f39/fwF/YAd/f39/f39/AX9gAn9/AX5gAn5+AX5gAABgBX9/f39/AGAGf39/f39/AGAIf39/f39/f38AYAl/f39/f39/f38AYAABf2AIf39/f39/f38Bf2ANf39/f39/f39/f39/fwF/YAF/AX4CJwEDZW52H2Vtc2NyaXB0ZW5fbm90aWZ5X21lbW9yeV9ncm93dGgABANpaAEFAAAFAgEFCwACAQABAgIFBQcAAwABDgsBAQcAEhMHAAUBDAQEAAANBwQCAgYCBAgDAwMDBgEACQkHBgICAAYGAgQUBwYGAwIGAAMCAQgBBwUGCgoEEQAEBAEIAwgDBQgDEA8IAAcABAUBcAECAgUEAQCAAgYJAX8BQaCgwAILB2AHBm1lbW9yeQIABm1hbGxvYwAoBGZyZWUAJgxaU1REX2lzRXJyb3IAaBlaU1REX2ZpbmREZWNvbXByZXNzZWRTaXplAFQPWlNURF9kZWNvbXByZXNzAEoGX3N0YXJ0ACQJBwEAQQELASQKussBaA8AIAAgACgCBCABajYCBAsZACAAKAIAIAAoAgRBH3F0QQAgAWtBH3F2CwgAIABBiH9LC34BBH9BAyEBIAAoAgQiA0EgTQRAIAAoAggiASAAKAIQTwRAIAAQDQ8LIAAoAgwiAiABRgRAQQFBAiADQSBJGw8LIAAgASABIAJrIANBA3YiBCABIARrIAJJIgEbIgJrIgQ2AgggACADIAJBA3RrNgIEIAAgBCgAADYCAAsgAQsUAQF/IAAgARACIQIgACABEAEgAgv3AQECfyACRQRAIABCADcCACAAQQA2AhAgAEIANwIIQbh/DwsgACABNgIMIAAgAUEEajYCECACQQRPBEAgACABIAJqIgFBfGoiAzYCCCAAIAMoAAA2AgAgAUF/ai0AACIBBEAgAEEIIAEQFGs2AgQgAg8LIABBADYCBEF/DwsgACABNgIIIAAgAS0AACIDNgIAIAJBfmoiBEEBTQRAIARBAWtFBEAgACABLQACQRB0IANyIgM2AgALIAAgAS0AAUEIdCADajYCAAsgASACakF/ai0AACIBRQRAIABBADYCBEFsDwsgAEEoIAEQFCACQQN0ams2AgQgAgsWACAAIAEpAAA3AAAgACABKQAINwAICy8BAX8gAUECdEGgHWooAgAgACgCAEEgIAEgACgCBGprQR9xdnEhAiAAIAEQASACCyEAIAFCz9bTvtLHq9lCfiAAfEIfiUKHla+vmLbem55/fgsdAQF/IAAoAgggACgCDEYEfyAAKAIEQSBGBUEACwuCBAEDfyACQYDAAE8EQCAAIAEgAhBnIAAPCyAAIAJqIQMCQCAAIAFzQQNxRQRAAkAgAkEBSARAIAAhAgwBCyAAQQNxRQRAIAAhAgwBCyAAIQIDQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADTw0BIAJBA3ENAAsLAkAgA0F8cSIEQcAASQ0AIAIgBEFAaiIFSw0AA0AgAiABKAIANgIAIAIgASgCBDYCBCACIAEoAgg2AgggAiABKAIMNgIMIAIgASgCEDYCECACIAEoAhQ2AhQgAiABKAIYNgIYIAIgASgCHDYCHCACIAEoAiA2AiAgAiABKAIkNgIkIAIgASgCKDYCKCACIAEoAiw2AiwgAiABKAIwNgIwIAIgASgCNDYCNCACIAEoAjg2AjggAiABKAI8NgI8IAFBQGshASACQUBrIgIgBU0NAAsLIAIgBE8NAQNAIAIgASgCADYCACABQQRqIQEgAkEEaiICIARJDQALDAELIANBBEkEQCAAIQIMAQsgA0F8aiIEIABJBEAgACECDAELIAAhAgNAIAIgAS0AADoAACACIAEtAAE6AAEgAiABLQACOgACIAIgAS0AAzoAAyABQQRqIQEgAkEEaiICIARNDQALCyACIANJBEADQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADRw0ACwsgAAsMACAAIAEpAAA3AAALQQECfyAAKAIIIgEgACgCEEkEQEEDDwsgACAAKAIEIgJBB3E2AgQgACABIAJBA3ZrIgE2AgggACABKAAANgIAQQALDAAgACABKAIANgAAC/cCAQJ/AkAgACABRg0AAkAgASACaiAASwRAIAAgAmoiBCABSw0BCyAAIAEgAhALDwsgACABc0EDcSEDAkACQCAAIAFJBEAgAwRAIAAhAwwDCyAAQQNxRQRAIAAhAwwCCyAAIQMDQCACRQ0EIAMgAS0AADoAACABQQFqIQEgAkF/aiECIANBAWoiA0EDcQ0ACwwBCwJAIAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEEdCAAbiECCyAAQQh2IgEgAkEYbCIAQYwIaigCAGwgAEGICGooAgBqIgJBA3YgAmogAEGACGooAgAgAEGECGooAgAgAWxqSQs3ACAAIAMgBCAFQYAQEDMiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQMgVBuH8LC78DAQN/IwBBIGsiBSQAIAVBCGogAiADEAYiAhADRQRAIAAgAWoiB0F9aiEGIAUgBBAOIARBBGohAiAFLQACIQMDQEEAIAAgBkkgBUEIahAEGwRAIAAgAiAFQQhqIAMQAkECdGoiBC8BADsAACAFQQhqIAQtAAIQASAAIAQtAANqIgQgAiAFQQhqIAMQAkECdGoiAC8BADsAACAFQQhqIAAtAAIQASAEIAAtAANqIQAMAQUgB0F+aiEEA0AgBUEIahAEIAAgBEtyRQRAIAAgAiAFQQhqIAMQAkECdGoiBi8BADsAACAFQQhqIAYtAAIQASAAIAYtAANqIQAMAQsLA0AgACAES0UEQCAAIAIgBUEIaiADEAJBAnRqIgYvAQA7AAAgBUEIaiAGLQACEAEgACAGLQADaiEADAELCwJAIAAgB08NACAAIAIgBUEIaiADEAIiA0ECdGoiAC0AADoAACAALQADQQFGBEAgBUEIaiAALQACEAEMAQsgBSgCDEEfSw0AIAVBCGogAiADQQJ0ai0AAhABIAUoAgxBIUkNACAFQSA2AgwLIAFBbCAFQQhqEAobIQILCwsgBUEgaiQAIAILkgIBBH8jAEFAaiIJJAAgCSADQTQQCyEDAkAgBEECSA0AIAMgBEECdGooAgAhCSADQTxqIAgQIyADQQE6AD8gAyACOgA+QQAhBCADKAI8IQoDQCAEIAlGDQEgACAEQQJ0aiAKNgEAIARBAWohBAwAAAsAC0EAIQkDQCAGIAlGRQRAIAMgBSAJQQF0aiIKLQABIgtBAnRqIgwoAgAhBCADQTxqIAotAABBCHQgCGpB//8DcRAjIANBAjoAPyADIAcgC2siCiACajoAPiAEQQEgASAKa3RqIQogAygCPCELA0AgACAEQQJ0aiALNgEAIARBAWoiBCAKSQ0ACyAMIAo2AgAgCUEBaiEJDAELCyADQUBrJAALowIBCX8jAEHQAGsiCSQAIAlBEGogBUE0EAsaIAcgBmshDyAHIAFrIRADQAJAIAMgCkcEQEEBIAEgByACIApBAXRqIgYtAAEiDGsiCGsiC3QhDSAGLQAAIQ4gCUEQaiAMQQJ0aiIMKAIAIQYgCyAPTwRAIAAgBkECdGogCyAIIAUgCEE0bGogCCAQaiIIQQEgCEEBShsiCCACIAQgCEECdGooAgAiCEEBdGogAyAIayAHIA4QYyAGIA1qIQgMAgsgCUEMaiAOECMgCUEBOgAPIAkgCDoADiAGIA1qIQggCSgCDCELA0AgBiAITw0CIAAgBkECdGogCzYBACAGQQFqIQYMAAALAAsgCUHQAGokAA8LIAwgCDYCACAKQQFqIQoMAAALAAs0ACAAIAMgBCAFEDYiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQNAVBuH8LCyMAIAA/AEEQdGtB//8DakEQdkAAQX9GBEBBAA8LQQAQAEEBCzsBAX8gAgRAA0AgACABIAJBgCAgAkGAIEkbIgMQCyEAIAFBgCBqIQEgAEGAIGohACACIANrIgINAAsLCwYAIAAQAwsLqBUJAEGICAsNAQAAAAEAAAACAAAAAgBBoAgLswYBAAAAAQAAAAIAAAACAAAAJgAAAIIAAAAhBQAASgAAAGcIAAAmAAAAwAEAAIAAAABJBQAASgAAAL4IAAApAAAALAIAAIAAAABJBQAASgAAAL4IAAAvAAAAygIAAIAAAACKBQAASgAAAIQJAAA1AAAAcwMAAIAAAACdBQAASgAAAKAJAAA9AAAAgQMAAIAAAADrBQAASwAAAD4KAABEAAAAngMAAIAAAABNBgAASwAAAKoKAABLAAAAswMAAIAAAADBBgAATQAAAB8NAABNAAAAUwQAAIAAAAAjCAAAUQAAAKYPAABUAAAAmQQAAIAAAABLCQAAVwAAALESAABYAAAA2gQAAIAAAABvCQAAXQAAACMUAABUAAAARQUAAIAAAABUCgAAagAAAIwUAABqAAAArwUAAIAAAAB2CQAAfAAAAE4QAAB8AAAA0gIAAIAAAABjBwAAkQAAAJAHAACSAAAAAAAAAAEAAAABAAAABQAAAA0AAAAdAAAAPQAAAH0AAAD9AAAA/QEAAP0DAAD9BwAA/Q8AAP0fAAD9PwAA/X8AAP3/AAD9/wEA/f8DAP3/BwD9/w8A/f8fAP3/PwD9/38A/f//AP3//wH9//8D/f//B/3//w/9//8f/f//P/3//38AAAAAAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABEAAAASAAAAEwAAABQAAAAVAAAAFgAAABcAAAAYAAAAGQAAABoAAAAbAAAAHAAAAB0AAAAeAAAAHwAAAAMAAAAEAAAABQAAAAYAAAAHAAAACAAAAAkAAAAKAAAACwAAAAwAAAANAAAADgAAAA8AAAAQAAAAEQAAABIAAAATAAAAFAAAABUAAAAWAAAAFwAAABgAAAAZAAAAGgAAABsAAAAcAAAAHQAAAB4AAAAfAAAAIAAAACEAAAAiAAAAIwAAACUAAAAnAAAAKQAAACsAAAAvAAAAMwAAADsAAABDAAAAUwAAAGMAAACDAAAAAwEAAAMCAAADBAAAAwgAAAMQAAADIAAAA0AAAAOAAAADAAEAQeAPC1EBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAEAAAABQAAAAcAAAAIAAAACQAAAAoAAAALAAAADAAAAA0AAAAOAAAADwAAABAAQcQQC4sBAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABIAAAAUAAAAFgAAABgAAAAcAAAAIAAAACgAAAAwAAAAQAAAAIAAAAAAAQAAAAIAAAAEAAAACAAAABAAAAAgAAAAQAAAAIAAAAAAAQBBkBIL5gQBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAAAEAAAAEAAAACAAAAAAAAAABAAEBBgAAAAAAAAQAAAAAEAAABAAAAAAgAAAFAQAAAAAAAAUDAAAAAAAABQQAAAAAAAAFBgAAAAAAAAUHAAAAAAAABQkAAAAAAAAFCgAAAAAAAAUMAAAAAAAABg4AAAAAAAEFEAAAAAAAAQUUAAAAAAABBRYAAAAAAAIFHAAAAAAAAwUgAAAAAAAEBTAAAAAgAAYFQAAAAAAABwWAAAAAAAAIBgABAAAAAAoGAAQAAAAADAYAEAAAIAAABAAAAAAAAAAEAQAAAAAAAAUCAAAAIAAABQQAAAAAAAAFBQAAACAAAAUHAAAAAAAABQgAAAAgAAAFCgAAAAAAAAULAAAAAAAABg0AAAAgAAEFEAAAAAAAAQUSAAAAIAABBRYAAAAAAAIFGAAAACAAAwUgAAAAAAADBSgAAAAAAAYEQAAAABAABgRAAAAAIAAHBYAAAAAAAAkGAAIAAAAACwYACAAAMAAABAAAAAAQAAAEAQAAACAAAAUCAAAAIAAABQMAAAAgAAAFBQAAACAAAAUGAAAAIAAABQgAAAAgAAAFCQAAACAAAAULAAAAIAAABQwAAAAAAAAGDwAAACAAAQUSAAAAIAABBRQAAAAgAAIFGAAAACAAAgUcAAAAIAADBSgAAAAgAAQFMAAAAAAAEAYAAAEAAAAPBgCAAAAAAA4GAEAAAAAADQYAIABBgBcLhwIBAAEBBQAAAAAAAAUAAAAAAAAGBD0AAAAAAAkF/QEAAAAADwX9fwAAAAAVBf3/HwAAAAMFBQAAAAAABwR9AAAAAAAMBf0PAAAAABIF/f8DAAAAFwX9/38AAAAFBR0AAAAAAAgE/QAAAAAADgX9PwAAAAAUBf3/DwAAAAIFAQAAABAABwR9AAAAAAALBf0HAAAAABEF/f8BAAAAFgX9/z8AAAAEBQ0AAAAQAAgE/QAAAAAADQX9HwAAAAATBf3/BwAAAAEFAQAAABAABgQ9AAAAAAAKBf0DAAAAABAF/f8AAAAAHAX9//8PAAAbBf3//wcAABoF/f//AwAAGQX9//8BAAAYBf3//wBBkBkLhgQBAAEBBgAAAAAAAAYDAAAAAAAABAQAAAAgAAAFBQAAAAAAAAUGAAAAAAAABQgAAAAAAAAFCQAAAAAAAAULAAAAAAAABg0AAAAAAAAGEAAAAAAAAAYTAAAAAAAABhYAAAAAAAAGGQAAAAAAAAYcAAAAAAAABh8AAAAAAAAGIgAAAAAAAQYlAAAAAAABBikAAAAAAAIGLwAAAAAAAwY7AAAAAAAEBlMAAAAAAAcGgwAAAAAACQYDAgAAEAAABAQAAAAAAAAEBQAAACAAAAUGAAAAAAAABQcAAAAgAAAFCQAAAAAAAAUKAAAAAAAABgwAAAAAAAAGDwAAAAAAAAYSAAAAAAAABhUAAAAAAAAGGAAAAAAAAAYbAAAAAAAABh4AAAAAAAAGIQAAAAAAAQYjAAAAAAABBicAAAAAAAIGKwAAAAAAAwYzAAAAAAAEBkMAAAAAAAUGYwAAAAAACAYDAQAAIAAABAQAAAAwAAAEBAAAABAAAAQFAAAAIAAABQcAAAAgAAAFCAAAACAAAAUKAAAAIAAABQsAAAAAAAAGDgAAAAAAAAYRAAAAAAAABhQAAAAAAAAGFwAAAAAAAAYaAAAAAAAABh0AAAAAAAAGIAAAAAAAEAYDAAEAAAAPBgOAAAAAAA4GA0AAAAAADQYDIAAAAAAMBgMQAAAAAAsGAwgAAAAACgYDBABBpB0L2QEBAAAAAwAAAAcAAAAPAAAAHwAAAD8AAAB/AAAA/wAAAP8BAAD/AwAA/wcAAP8PAAD/HwAA/z8AAP9/AAD//wAA//8BAP//AwD//wcA//8PAP//HwD//z8A//9/AP///wD///8B////A////wf///8P////H////z////9/AAAAAAEAAAACAAAABAAAAAAAAAACAAAABAAAAAgAAAAAAAAAAQAAAAIAAAABAAAABAAAAAQAAAAEAAAABAAAAAgAAAAIAAAACAAAAAcAAAAIAAAACQAAAAoAAAALAEGgIAsDwBBQ",Ql=new WeakMap,Rl=0,kl,sa=class $s extends uA{constructor(t){super(t),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Nv,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return this.workerConfig={astcSupported:await t.hasFeatureAsync("texture-compression-astc"),etc1Supported:await t.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await t.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await t.hasFeatureAsync("texture-compression-bc"),bptcSupported:await t.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await t.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-bc"),bptcSupported:t.hasFeature("texture-compression-bptc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let t=new Ei(this.manager);t.setPath(this.transcoderPath),t.setWithCredentials(this.withCredentials);let n=t.loadAsync("basis_transcoder.js"),o=new Ei(this.manager);o.setPath(this.transcoderPath),o.setResponseType("arraybuffer"),o.setWithCredentials(this.withCredentials);let s=o.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([n,s]).then(([c,a])=>{let f=$s.BasisWorker.toString(),d=["/* constants */","let _EngineFormat = "+JSON.stringify($s.EngineFormat),"let _TranscoderFormat = "+JSON.stringify($s.TranscoderFormat),"let _BasisFormat = "+JSON.stringify($s.BasisFormat),"/* basis_transcoder.js */",c,"/* worker */",f.substring(f.indexOf("{")+1,f.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([d])),this.transcoderBinary=a,this.workerPool.setWorkerCreator(()=>{let u=new Worker(this.workerSourceURL),A=this.transcoderBinary.slice(0);return u.postMessage({type:"init",config:this.workerConfig,transcoderBinary:A},[A]),u})}),Rl>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Rl++}return this.transcoderPending}load(t,n,o,s){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let c=new Ei(this.manager);c.setResponseType("arraybuffer"),c.setWithCredentials(this.withCredentials),c.load(t,a=>{if(Ql.has(a))return Ql.get(a).promise.then(n).catch(s);this._createTexture(a).then(f=>n?n(f):null).catch(s)},o,s)}_createTextureFrom(t,n){let{faces:o,width:s,height:c,format:a,type:f,error:d,dfdFlags:u}=t;if(f==="error")return Promise.reject(d);let A;if(n.faceCount===6)A=new fA(o,a,fo);else{let i=o[0].mipmaps;A=n.layerCount>1?new lA(i,s,c,n.layerCount,a,fo):new A0(i,s,c,a,fo)}return A.minFilter=o[0].mipmaps.length===1?Ut:hi,A.magFilter=Ut,A.generateMipmaps=!1,A.needsUpdate=!0,A.colorSpace=Am(n),A.premultiplyAlpha=!!(u&Gv),A}async _createTexture(t,n={}){let o=Kv(new Uint8Array(t));if(o.vkFormat!==qv)return Jv(o);let s=n,c=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:s},[t])).then(a=>this._createTextureFrom(a.data,o));return Ql.set(t,{promise:c}),c}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Rl--,this}};sa.BasisFormat={ETC1S:0,UASTC_4x4:1};sa.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16};sa.EngineFormat={RGBAFormat:ko,RGBA_ASTC_4x4_Format:Vf,RGBA_BPTC_Format:Kf,RGBA_ETC2_EAC_Format:qf,RGBA_PVRTC_4BPPV1_Format:Uf,RGBA_S3TC_DXT5_Format:Pf,RGB_ETC1_Format:Wf,RGB_ETC2_Format:Of,RGB_PVRTC_4BPPV1_Format:Gf,RGBA_S3TC_DXT1_Format:Nf};sa.BasisWorker=function(){let e,t,n,o=_EngineFormat,s=_TranscoderFormat,c=_BasisFormat;self.addEventListener("message",function(h){let x=h.data;switch(x.type){case"init":e=x.config,a(x.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:g,buffers:w,width:B,height:v,hasAlpha:E,format:b,dfdFlags:r}=f(x.buffer);self.postMessage({type:"transcode",id:x.id,faces:g,width:B,height:v,hasAlpha:E,format:b,dfdFlags:r},w)}catch(g){console.error(g),self.postMessage({type:"error",id:x.id,error:g.message})}});break}});function a(h){t=new Promise(x=>{n={wasmBinary:h,onRuntimeInitialized:x},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function f(h){let x=new n.KTX2File(new Uint8Array(h));function g(){x.close(),x.delete()}if(!x.isValid())throw g(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let w=x.isUASTC()?c.UASTC_4x4:c.ETC1S,B=x.getWidth(),v=x.getHeight(),E=x.getLayers()||1,b=x.getLevels(),r=x.getFaces(),p=x.getHasAlpha(),y=x.getDFDFlags(),{transcoderFormat:I,engineFormat:C}=i(w,B,v,p);if(!B||!v||!b)throw g(),new Error("THREE.KTX2Loader:	Invalid texture");if(!x.startTranscoding())throw g(),new Error("THREE.KTX2Loader: .startTranscoding failed");let Q=[],R=[];for(let T=0;T<r;T++){let M=[];for(let S=0;S<b;S++){let k=[],_,L;for(let D=0;D<E;D++){let z=x.getImageLevelInfo(S,D,T);T===0&&S===0&&D===0&&(z.origWidth%4!==0||z.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),b>1?(_=z.origWidth,L=z.origHeight):(_=z.width,L=z.height);let N=new Uint8Array(x.getImageTranscodedSizeInBytes(S,D,0,I));if(!x.transcodeImage(N,S,D,T,I,0,-1,-1))throw g(),new Error("THREE.KTX2Loader: .transcodeImage failed.");k.push(N)}let F=m(k);M.push({data:F,width:_,height:L}),R.push(F.buffer)}Q.push({mipmaps:M,width:B,height:v,format:C})}return g(),{faces:Q,buffers:R,width:B,height:v,hasAlpha:p,format:C,dfdFlags:y}}let d=[{if:"astcSupported",basisFormat:[c.UASTC_4x4],transcoderFormat:[s.ASTC_4x4,s.ASTC_4x4],engineFormat:[o.RGBA_ASTC_4x4_Format,o.RGBA_ASTC_4x4_Format],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[c.ETC1S,c.UASTC_4x4],transcoderFormat:[s.BC7_M5,s.BC7_M5],engineFormat:[o.RGBA_BPTC_Format,o.RGBA_BPTC_Format],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[c.ETC1S,c.UASTC_4x4],transcoderFormat:[s.BC1,s.BC3],engineFormat:[o.RGBA_S3TC_DXT1_Format,o.RGBA_S3TC_DXT5_Format],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[c.ETC1S,c.UASTC_4x4],transcoderFormat:[s.ETC1,s.ETC2],engineFormat:[o.RGB_ETC2_Format,o.RGBA_ETC2_EAC_Format],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[c.ETC1S,c.UASTC_4x4],transcoderFormat:[s.ETC1],engineFormat:[o.RGB_ETC1_Format],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[c.ETC1S,c.UASTC_4x4],transcoderFormat:[s.PVRTC1_4_RGB,s.PVRTC1_4_RGBA],engineFormat:[o.RGB_PVRTC_4BPPV1_Format,o.RGBA_PVRTC_4BPPV1_Format],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0}],u=d.sort(function(h,x){return h.priorityETC1S-x.priorityETC1S}),A=d.sort(function(h,x){return h.priorityUASTC-x.priorityUASTC});function i(h,x,g,w){let B,v,E=h===c.ETC1S?u:A;for(let b=0;b<E.length;b++){let r=E[b];if(e[r.if]&&r.basisFormat.includes(h)&&!(w&&r.transcoderFormat.length<2)&&!(r.needsPowerOfTwo&&!(l(x)&&l(g))))return B=r.transcoderFormat[w?1:0],v=r.engineFormat[w?1:0],{transcoderFormat:B,engineFormat:v}}return console.warn("THREE.KTX2Loader: No suitable compressed texture format found. Decoding to RGBA32."),B=s.RGBA32,v=o.RGBAFormat,{transcoderFormat:B,engineFormat:v}}function l(h){return h<=2?!0:(h&h-1)===0&&h!==0}function m(h){if(h.length===1)return h[0];let x=0;for(let B=0;B<h.length;B++){let v=h[B];x+=v.byteLength}let g=new Uint8Array(x),w=0;for(let B=0;B<h.length;B++){let v=h[B];g.set(v,w),w+=v.byteLength}return g}};var jv=new Set([ko,Ar,Ca]),Tl={[cm]:ko,[am]:ko,[tm]:ko,[om]:ko,[im]:Ar,[rm]:Ar,[Zh]:Ar,[em]:Ar,[sm]:Ca,[nm]:Ca,[$h]:Ca,[Xh]:Ca,[fm]:l0,[lm]:l0},Dl={[cm]:Fr,[am]:Zo,[tm]:fo,[om]:fo,[im]:Fr,[rm]:Zo,[Zh]:fo,[em]:fo,[sm]:Fr,[nm]:Zo,[$h]:fo,[Xh]:fo,[fm]:fo,[lm]:fo};async function Jv(e){let{vkFormat:t}=e;if(Tl[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let n;e.supercompressionScheme===Kh&&(kl||(kl=new Promise(async c=>{let a=new Yv;await a.init(),c(a)})),n=await kl);let o=[];for(let c=0;c<e.levels.length;c++){let a=Math.max(1,e.pixelWidth>>c),f=Math.max(1,e.pixelHeight>>c),d=e.pixelDepth?Math.max(1,e.pixelDepth>>c):0,u=e.levels[c],A;if(e.supercompressionScheme===Pv)A=u.levelData;else if(e.supercompressionScheme===Kh)A=n.decode(u.levelData,u.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let i;Dl[t]===Fr?i=new Float32Array(A.buffer,A.byteOffset,A.byteLength/Float32Array.BYTES_PER_ELEMENT):Dl[t]===Zo?i=new Uint16Array(A.buffer,A.byteOffset,A.byteLength/Uint16Array.BYTES_PER_ELEMENT):i=A,o.push({data:i,width:a,height:f,depth:d})}let s;if(jv.has(Tl[t]))s=e.pixelDepth===0?new Vo(o[0].data,e.pixelWidth,e.pixelHeight):new $f(o[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");s=new A0(o,e.pixelWidth,e.pixelHeight)}return s.mipmaps=o,s.type=Dl[t],s.format=Tl[t],s.colorSpace=Am(e),s.needsUpdate=!0,Promise.resolve(s)}function Am(e){let t=e.dataFormatDescriptor[0];return t.colorPrimaries===Wv?t.transferFunction===Yh?mo:Yf:t.colorPrimaries===Ov?t.transferFunction===Yh?jf:Jf:t.colorPrimaries===Uv?ur:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),ur)}var Mr=e=>+(e/1048576).toFixed(1),Rc="isola-visit";function um(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function Xv(e){let t=new Set,n=0,o={};return e.traverse(s=>{if(!s.isMesh||!s.geometry)return;let c=s.geometry,a=0;for(let d of Object.values(c.attributes)){let u=d.isInterleavedBufferAttribute?d.data:d;t.has(u)||(t.add(u),a+=(d.isInterleavedBufferAttribute?u.stride*u.count:d.count*d.itemSize)*um(d))}c.index&&!t.has(c.index)&&(t.add(c.index),a+=c.index.count*um(c.index)),n+=a;let f=s.name.replace(/_c\d+(_c\d+)?$/,"")||s.material&&s.material.name||"?";o[f]=(o[f]||0)+a}),{bytes:n,by:o}}function $v(e,t=[]){let n=new Set,o=0,s=[],c=a=>{if(!a||!a.isTexture||a.isRenderTargetTexture||n.has(a)||!a.image)return;n.add(a);let f=a.image,d=f.width||0,u=f.height||0;if(!d||!u)return;let A=d*u*(a.isCompressedTexture?1:4)*(a.generateMipmaps||a.isCompressedTexture&&a.mipmaps&&a.mipmaps.length>1?4/3:1);o+=A,s.push({name:a.name||(f.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:d,h:u,mb:Mr(A)})};e.traverse(a=>{let f=a.material?[].concat(a.material):[];for(let d of f){for(let u of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])c(d[u]);if(d.uniforms)for(let u of Object.values(d.uniforms))c(u&&u.value)}});for(let a of t)c(a);return s.sort((a,f)=>f.mb-a.mb),{bytes:o,list:s}}function dm(e){let{renderer:t,scene:n}=e,o=[],s=!1,c=null;try{let A=localStorage.getItem(Rc);(A==="loading"||A==="ready")&&(c="died while "+A),localStorage.setItem(Rc,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(Rc,"left")}catch{}});let a=null,f=-1e9,d=(A=!0)=>{let i=performance.now();(A||!a||i-f>1e4)&&(a={geo:Xv(n),tex:$v(n,e.extraTextures||[])},f=i);let{geo:l,tex:m}=a,h=(e.targets?e.targets():[]).map(r=>({...r,mb:Mr(r.w*r.h*r.bpp)})),x=+h.reduce((r,p)=>r+p.mb,0).toFixed(1),g=o.slice().sort((r,p)=>r-p),w=g.length?{median:+g[g.length>>1].toFixed(1),p90:+g[Math.floor(g.length*.9)].toFixed(1),n:g.length}:null,B=performance.memory?Mr(performance.memory.usedJSHeapSize):null,v=e.load?e.load():{},E=r=>v[r]===void 0?null:Math.round(v[r]-v.t0),b=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[b.width,b.height],css:[innerWidth,innerHeight],geometryMB:Mr(l.bytes),geometryBy:Object.fromEntries(Object.entries(l.by).sort((r,p)=>p[1]-r[1]).slice(0,12).map(([r,p])=>[r,Mr(p)])),texturesMB:Mr(m.bytes),textures:m.list.slice(0,12),targetsMB:x,targets:h,totalMB:+(Mr(l.bytes)+Mr(m.bytes)+x+(B||0)).toFixed(0),heapMB:B,frame:w,programs:(t.info.programs||[]).length,load:{fetched:E("fetched"),parsed:E("parsed"),meadow:E("meadow"),visited:E("visited"),ready:E("ready"),meadowFetched:E("meadowFetched"),meadowReady:E("meadowReady")},ready:s,lastVisit:c}};window.STATS=()=>d(!0);let u=null;if(e.overlay){u=document.createElement("pre"),u.id="stats",u.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(u);let A=()=>{let i=d(!1),l=i.tier||{};u.textContent=[`${i.build}  ${l.memory?"phone tier":"desktop tier"}${l.touch?" touch":""}  dpr ${i.dpr}  ${i.canvas[0]}x${i.canvas[1]}`,`gpu  geo ${i.geometryMB} + tex ${i.texturesMB} + targets ${i.targetsMB}${i.heapMB!=null?" + heap "+i.heapMB:""} = ${i.totalMB} MB`,`frame ${i.frame?i.frame.median+" ms (p90 "+i.frame.p90+")":"-"}  programs ${i.programs}${l.applied&&l.applied.length?"  ladder "+JSON.stringify(l.applied):""}`,`load  fetch ${i.load.fetched}  parse ${i.load.parsed}  build ${i.load.visited}  ready ${i.load.ready} ms  meadow ${i.load.meadowReady} ms`,i.lastVisit?`last visit: ${i.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(A,1e3),setTimeout(A,100)}return{frame(A){A>0&&A<500&&(o.push(A),o.length>240&&o.shift())},ready(){s=!0;try{localStorage.setItem(Rc,"ready")}catch{}},snapshot:d}}function hm({camera:e,grid:t,eye:n=1.8,pad:o=1.3}){let s={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o};function c(m){let x=m.geometry.attributes.position;m.updateWorldMatrix(!0,!1);let g=new j,w=new pt().setFromObject(m),B={N:112,x0:w.min.x,z0:w.min.z,cw:(w.max.x-w.min.x)/112,ch:(w.max.z-w.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let v=0;v<x.count;v++){g.fromBufferAttribute(x,v).applyMatrix4(m.matrixWorld);let E=Math.min(111,Math.max(0,Math.floor((g.x-B.x0)/B.cw))),r=Math.min(111,Math.max(0,Math.floor((g.z-B.z0)/B.ch)))*112+E;g.y>B.h[r]&&(B.h[r]=g.y)}for(let v=0;v<6;v++){let E=B.h.slice();for(let b=0;b<112;b++)for(let r=0;r<112;r++){let p=b*112+r;if(E[p]>-1e8)continue;let y=-1e9;for(let[I,C]of[[1,0],[-1,0],[0,1],[0,-1]]){let Q=r+I,R=b+C;if(Q<0||R<0||Q>=112||R>=112)continue;let T=E[R*112+Q];T>y&&(y=T)}y>-1e8&&(B.h[p]=y)}}for(let v=0;v<12544;v++)B.h[v]<-1e8&&(B.h[v]=0);s.grid=B}function a(m,h){let x=s.grid;if(!x)return 0;let g=(m-x.x0)/x.cw-.5,w=(h-x.z0)/x.ch-.5;if(g<-1||w<-1||g>x.N||w>x.N)return 0;let B=Math.min(x.N-2,Math.max(0,Math.floor(g))),v=Math.min(x.N-2,Math.max(0,Math.floor(w))),E=Math.min(1,Math.max(0,g-B)),b=Math.min(1,Math.max(0,w-v)),r=x.h,p=x.N,y=r[v*p+B]*(1-E)+r[v*p+B+1]*E,I=r[(v+1)*p+B]*(1-E)+r[(v+1)*p+B+1]*E;return y*(1-b)+I*b}let f=new j,d=new j;function u(m,h,x){m.updateWorldMatrix(!0,!1),m.geometry.computeBoundingBox();let g=new j;m.matrixWorld.decompose(new j,new $t,g);let w=m.geometry.boundingBox.clone();w.min.x-=h/g.x,w.max.x+=h/g.x,w.min.y-=h/g.y,w.max.y+=h/g.y,w.min.z-=h/g.z,w.max.z+=h/g.z,s.boxes.push({mat:m.matrixWorld.clone(),inv:m.matrixWorld.clone().invert(),bb:w,tag:x})}function A(m,h){m.updateWorldMatrix(!0,!1);let x=m.geometry.attributes.position,g=new j,w=[],B=0,v=0,E=-1e9;for(let T=0;T<x.count;T+=Math.max(1,Math.floor(x.count/2e3)))g.fromBufferAttribute(x,T).applyMatrix4(m.matrixWorld),w.push([g.x,g.z]),B+=g.x,v+=g.z,E=Math.max(E,g.y);B/=w.length,v/=w.length;let b=0,r=0,p=0;for(let[T,M]of w)b+=(T-B)**2,r+=(T-B)*(M-v),p+=(M-v)**2;let y=.5*Math.atan2(2*r,b-p),I=Math.cos(y),C=Math.sin(y),Q=1e9,R=-1e9;for(let[T,M]of w){let S=(T-B)*I+(M-v)*C;Q=Math.min(Q,S),R=Math.max(R,S)}s.lines.push({ax:B+I*Q,az:v+C*Q,bx:B+I*R,bz:v+C*R,r:h,top:E+h})}function i(m,h){let x=m.dot(h);x<0&&m.addScaledVector(h,-x)}function l(m){let h=e.position;for(let w of s.boxes){if(f.copy(h).applyMatrix4(w.inv),!w.bb.containsPoint(f))continue;let B=[f.x-w.bb.min.x,w.bb.max.x-f.x,1/0,w.bb.max.y-f.y,f.z-w.bb.min.z,w.bb.max.z-f.z],v=0;for(let E=1;E<6;E++)B[E]<B[v]&&(v=E);v===0?f.x=w.bb.min.x:v===1?f.x=w.bb.max.x:v===3?f.y=w.bb.max.y:v===4?f.z=w.bb.min.z:f.z=w.bb.max.z,h.copy(f.applyMatrix4(w.mat)),m&&(d.set(v===0?-1:v===1?1:0,v===3?1:0,v===4?-1:v===5?1:0).transformDirection(w.mat),i(m,d))}for(let w of s.lines){if(h.y>w.top)continue;let B=w.bx-w.ax,v=w.bz-w.az,E=B*B+v*v||1,b=Math.min(1,Math.max(0,((h.x-w.ax)*B+(h.z-w.az)*v)/E)),r=h.x-(w.ax+b*B),p=h.z-(w.az+b*v),y=Math.hypot(r,p);if(y<w.r){let I=w.r/Math.max(y,1e-4);h.x=w.ax+b*B+r*I,h.z=w.az+b*v+p*I,m&&y>1e-4&&i(m,d.set(r/y,0,p/y))}}let x=s.trunk;if(x&&h.y<x.top){let w=h.x-x.x,B=h.z-x.z,v=Math.hypot(w,B);if(v<x.r){let E=x.r/Math.max(v,1e-4);h.x=x.x+w*E,h.z=x.z+B*E,m&&v>1e-4&&i(m,d.set(w/v,0,B/v))}}let g=Math.max(1.2,a(h.x,h.z)+s.eye);h.y<g&&(h.y=g,m&&m.y<0&&(m.y=0))}return{COLLIDE:s,groundY:a,registerBox:u,registerLine:A,buildGroundGrid:c,collideCamera:l}}function mm({camera:e,controls:t,canvas:n,hud:o,stickEl:s,turnEl:c,collideCamera:a,fov0:f,touchFirst:d,onHeroKey:u,groundY:A=null,locked:i=()=>!1}){let l=o,m=0,h={on:!0,vel:new j,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:f};function x(){let L=new j;e.getWorldDirection(L),h.pitch=Math.asin(Qt.clamp(L.y,-1,1)),h.yaw=Math.atan2(-L.x,-L.z),h.roll=0,h.vel.set(0,0,0),h.lookX=h.lookY=0}let g={f:0,r:0},w=!1;function B(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),w=!0,l.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let v=L=>{L.pointerId===h.dragId&&(h.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",L=>{if(!(i()||!h.on||L.button>1)&&(L.pointerType==="touch"&&B(),!h.drag)){h.drag=!0,h.dragId=L.pointerId,h.lastX=L.clientX,h.lastY=L.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(L.pointerId)}catch{}}}),addEventListener("pointermove",L=>{if(i()||!h.on||!h.drag||L.pointerId!==h.dragId)return;let F=L.pointerType==="touch"?.003:.0016,D=z=>Math.max(-150,Math.min(150,z));h.lookX-=D(L.clientX-h.lastX)*F,h.lookY-=D(L.clientY-h.lastY)*F,h.lastX=L.clientX,h.lastY=L.clientY}),addEventListener("pointerup",v),addEventListener("pointercancel",v),n.addEventListener("lostpointercapture",v),n.addEventListener("contextmenu",L=>{L.preventDefault(),h.drag&&v({pointerId:h.dragId})});let E=s.querySelector(".knob"),b={id:-1,cx:0,cy:0,R:40};function r(L){let F=L.clientX-b.cx,D=L.clientY-b.cy,z=Math.hypot(F,D),N=Math.min(z/b.R,1),P=z>0?F/z:0,H=z>0?D/z:0,U=N<.12?0:(N-.12)/.88;g.r=P*U,g.f=-H*U,E.style.transform=`translate(${(P*N*b.R).toFixed(1)}px, ${(H*N*b.R).toFixed(1)}px)`}function p(L){L&&L.pointerId!==b.id||(b.id=-1,g.f=g.r=0,s.classList.remove("live"),E.style.transform="")}s.addEventListener("pointerdown",L=>{if(i()||b.id>=0)return;B();let F=s.getBoundingClientRect();b.cx=F.left+F.width/2,b.cy=F.top+F.height/2,b.id=L.pointerId,s.classList.add("live");try{s.setPointerCapture(L.pointerId)}catch{}r(L),L.preventDefault()}),s.addEventListener("pointermove",L=>{L.pointerId===b.id&&r(L)}),s.addEventListener("pointerup",p),s.addEventListener("pointercancel",p),s.addEventListener("lostpointercapture",p),d&&B();function y(L){if(i())return;let D=L>0&&Math.abs(h.lookX)+Math.abs(h.lookY)<1e-7&&!_()?1:1-Math.exp(-L*14),z=h.lookX*D,N=h.lookY*D;h.lookX-=z,h.lookY-=N,h.yaw+=z,h.pitch=Qt.clamp(h.pitch+N,-1.25,1.25);let P=h.yaw,H=h.pitch,U=Math.cos(H),G=h.ground&&h.ground.update(e.position,L),W=!!(G&&G.walk),q=W?T.set(-Math.sin(P),0,-Math.cos(P)):T.set(-Math.sin(P)*U,Math.sin(H),-Math.cos(P)*U),K=M.set(Math.cos(P),0,-Math.sin(P)),O=S.set(0,0,0);Q.w&&O.add(q),Q.s&&O.sub(q),Q.d&&O.add(K),Q.a&&O.sub(K),(g.f||g.r)&&O.addScaledVector(q,g.f).addScaledVector(K,g.r);let X=O.lengthSq()>0,oe=A?A(e.position.x,e.position.z):0,ee=oe>.15?1-Math.min(1,Math.max(0,(e.position.y-oe-6)/14)):0,ae=G?G.speed:18,te=ae+(Math.min(ae,9)-ae)*ee;if(X){let Z=O.length();O.multiplyScalar(te*Math.min(Z,1)/Z)}let $=X?4:6;if(X&&(m+=L,m>=.65&&l.classList.add("used")),h.vel.lerp(O,1-Math.exp(-L*$)),!X&&h.vel.lengthSq()<1e-4&&h.vel.set(0,0,0),e.position.addScaledVector(h.vel,L),W)h.ground.constrain(e.position,h.vel,L);else{e.position.y<1.2&&(e.position.y=1.2,h.vel.y<0&&(h.vel.y=0));let Z=e.position.x-14.5,me=e.position.z,ue=Math.hypot(Z,me);ue>300&&(e.position.x=14.5+Z*300/ue,e.position.z=me*300/ue)}h.roll=0,e.rotation.set(H,P,0,"YXZ"),W||a(h.vel),t.target.copy(e.position).addScaledVector(q,60)}let I=new Set(["w","a","s","d"]);function C(L){return L instanceof Element&&!!L.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",L=>{if(i()||L.repeat||L.isComposing||L.metaKey||L.ctrlKey||L.altKey||C(L.target))return;let F=L.key.toLowerCase();if(F==="h"){h.ground?.guiding||u();return}I.has(F)&&(Q[F]=!0,l.querySelector(`[data-key="${F}"]`).classList.add("held"),L.preventDefault())}),addEventListener("keyup",L=>{let F=L.key.toLowerCase();I.has(F)&&(Q[F]=!1,l.querySelector(`[data-key="${F}"]`).classList.remove("held"))});let Q={w:!1,a:!1,s:!1,d:!1};function R(){for(let L in Q)Q[L]=!1;l.querySelectorAll(".held").forEach(L=>L.classList.remove("held")),h.drag=!1,document.body.classList.remove("dragging"),h.lookX=h.lookY=0,h.vel.set(0,0,0),p()}addEventListener("blur",R),addEventListener("focusin",L=>{C(L.target)&&R()}),addEventListener("visibilitychange",()=>{document.hidden&&R()});let T=new j,M=new j,S=new j;function k(L){if(i()||!(Q.w||Q.a||Q.s||Q.d)||(e.getWorldDirection(T),T.y=0,T.lengthSq()<1e-6))return;T.normalize(),M.set(-T.z,0,T.x);let F=Math.max(t.getDistance(),8)*.2*L;S.set(0,0,0),Q.w&&S.addScaledVector(T,F),Q.s&&S.addScaledVector(T,-F),Q.d&&S.addScaledVector(M,F),Q.a&&S.addScaledVector(M,-F),e.position.add(S),t.target.add(S);let D=t.target.x-14.5,z=t.target.z,N=Math.hypot(D,z);if(N>260){let P=260/N,H=new j(D*(P-1),0,z*(P-1));t.target.add(H),e.position.add(H)}}function _(){return Q.w||Q.a||Q.s||Q.d||!!(g.f||g.r)||h.drag||h.vel.lengthSq()>1e-4||Math.abs(h.lookX)+Math.abs(h.lookY)>1e-4}return{FLY:h,MOVE:g,KEYS:Q,syncFromCamera:x,fly:y,walk:k,releaseMovement:R,enableTouch:B,active:_,get touchActive(){return w}}}function pm({renderer:e,q:t,touchFirst:n,dev:o,knobs:s,mirrorTarget:c,onDprChange:a,light:f=!1,hooks:d={}}){let u=n||t.get("tier")==="phone"||f;u&&(s.shadow=2048),o&&t.get("shadow")&&(s.shadow=+t.get("shadow"));let A=S=>Math.min(S,f?1:u?1.5:2),i=A(devicePixelRatio),l=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||i,i)):i,m=l(),h=u?2e6:42e5,x=S=>{let k=innerWidth*innerHeight*S*S;return k>h?S*Math.sqrt(h/k):S},g={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:u?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},w=1/0;function B(){e.setDrawingBufferSize(innerWidth,innerHeight,x(m)),a()}function v(S){m=S,B()}let E,b=!1;function r(){clearTimeout(E),b=!1,E=setTimeout(()=>{b=innerWidth>0&&innerHeight>0},100)}function p(){return b?(b=!1,B(),!0):!1}function y(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{i=A(devicePixelRatio),m=Math.min(l(),w),r(),y()},{once:!0})}y();function I(S){let k=[];if(S.dpr!==void 0){if(S.dpr>=m)return null;let _=w;w=S.dpr,v(Math.min(m,w)),k.push(()=>{w=_,v(Math.min(l(),w))})}if(S.mirror){let _=c();if(!_)return null;let L=_.width;_.setSize(S.mirror,S.mirror),k.push(()=>_.setSize(L,L))}if(S.shadow){let _=s.shadow;s.shadow=Math.min(s.shadow||4096,S.shadow),k.push(()=>{s.shadow=_})}if(S.mirrorHalf){let _=s.mirrorHalf;s.mirrorHalf=!0,k.push(()=>{s.mirrorHalf=_})}if(S.shadowHold){let _=s.shadowHold;s.shadowHold=!0,k.push(()=>{s.shadowHold=_})}if(S.kuwHalf&&d.kuwHalf){let _=d.kuwHalf(!0);k.push(()=>d.kuwHalf(_))}if(S.samples!==void 0&&d.samples){let _=d.samples(S.samples);k.push(()=>d.samples(_))}if(S.bladeNear!==void 0&&d.bladeNear){let _=d.bladeNear(S.bladeNear);k.push(()=>d.bladeNear(_))}return g.applied.push(S),console.info("tier: "+JSON.stringify(S)+" (late frames)"),()=>{for(let _ of k)_();g.applied.splice(g.applied.lastIndexOf(S),1),console.info("tier: back from "+JSON.stringify(S))}}let C=2e3,Q=1e4;function R(S){return S.sort((k,_)=>k-_),S[Math.floor(S.length*.1)]}if(g.on&&typeof requestAnimationFrame=="function"){let S=[],k=0,_=performance.now(),L=F=>{let D=F-_;_=F,D>0&&D<200&&(S.push(D),k+=D),k>=C&&S.length>=30&&(g.period=Math.min(g.period,R(S)),S.length=0,k=0),!g.readyAt&&performance.now()-g.t0<6e4&&requestAnimationFrame(L)};requestAnimationFrame(F=>{_=F,requestAnimationFrame(L)})}function T(S,k,_=20){if(S>=200||(g.dts.push(S),g.span+=S,g.span<C||g.dts.length<30))return;let L=g.dts;g.dts=[],g.span=0,g.period=Math.min(g.period,R(L));let F=Math.max(1.5*g.period,_),D=0;for(let N of L)N>F&&D++;if(g.late=D/L.length,g.late>.2){if(g.calm=0,k-g.lastDown<4e3&&g.lastStepUp<g.lastDown)return;for(;g.step<g.ladder.length;){let N=g.step++,P=I(g.ladder[N]);if(P){g.undo.push({i:N,undo:P}),g.lastDown=k;break}}return}g.calm=g.late<.02?g.calm+C:0;let z=g.undo[g.undo.length-1];g.calm<Q||!z||(g.ups[z.i]||0)>=2||(g.undo.pop(),z.undo(),g.step=z.i,g.ups[z.i]=(g.ups[z.i]||0)+1,g.calm=0,g.lastStepUp=k)}return{memory:u,light:f,TIER:g,get dpr(){return m},fitDpr:x,applyDpr:v,tierApply:I,tierStep:T,wholeLadder:()=>{for(let S of g.ladder)I(S);g.step=g.ladder.length},requestResize:r,resizeForFrame:p,get resizePending(){return b}}}function gm(e){let n=new Uint8Array(131072),o=30263;function s(i,l){let m=new Float32Array(i*l);for(let h=0;h<m.length;h++)o=Math.imul(o,1664525)+1013904223>>>0,m[h]=o/4294967296-.5;return(h,x)=>{let g=h*i/256,w=x*l/256,B=Math.floor(g),v=Math.floor(w),E=g-B,b=w-v,r=p=>m[p*i+B]*(1-E)+m[p*i+(B+1)%i]*E;return r(v)*(1-b)+r((v+1)%l)*b}}let c=s(256,256),a=s(108,132),f=s(36,95),d=s(21,18),u=i=>Math.min(255,Math.max(0,Math.round(127.5+255*i)));for(let i=0;i<256;i++)for(let l=0;l<256;l++){let m=2*(i*256+l),h=f(l,i);n[m]=u(.54*c(l,i)+.67*a(l,i)+.38*h),n[m+1]=u(1.08*d(l,i)+.46*h)}let A=new e.DataTexture(n,256,256,e.RGFormat);return A.wrapS=A.wrapT=e.RepeatWrapping,A.minFilter=A.magFilter=e.LinearFilter,A.needsUpdate=!0,A}function vm({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new hr(2,2,{minFilter:Ut,magFilter:Ut,colorSpace:mo,samples:t});o.depthTexture=new xi(2,2),o.depthTexture.type=Hf;let s=new Ma,c=new oA(-1,1,1,-1,0,1),a=new Ft({uniforms:{tPaper:{value:gm(Je)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uFast:{value:0},uRes:{value:new Le(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});s.add(new Ie(new Do(2,2),a));let f=n,d,u;function A(){let r=f?Ut:Nn,p={type:Zo,minFilter:r,magFilter:r,depthBuffer:!1,generateMipmaps:!1};d?.dispose(),u?.dispose(),d=new hr(2,2,{...p,minFilter:Nn,magFilter:Nn}),u=new hr(2,2,p)}A();let i=new Ft({glslVersion:f0,uniforms:{tA:{value:null},uStep:{value:new Le}},vertexShader:`varying vec2 vUv;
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
      }`}),l=new Ft({glslVersion:f0,uniforms:{tA:{value:null},uStep:{value:new Le}},vertexShader:i.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),m=new Ma,h=new Ma;m.add(new Ie(new Do(2,2),i)),h.add(new Ie(new Do(2,2),l));let x=(()=>{let r=e.getContext();return!!(r.getExtension("EXT_color_buffer_float")||r.getExtension("EXT_color_buffer_half_float"))})();x||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function g(){let r=e.getPixelRatio(),p=Math.floor(innerWidth*r),y=Math.floor(innerHeight*r);o.setSize(p,y);let I=f?.5:1;d.setSize(Math.ceil(p*I),Math.ceil(y*I)),u.setSize(d.width,d.height),a.uniforms.tDepth.value=o.depthTexture,a.uniforms.uRes.value.set(p,y)}g();function w(r,p,y){a.uniforms.uNear.value=p.near,a.uniforms.uFar.value=p.far,e.setRenderTarget(o),e.render(r,p);let I=x&&!y.kuwLoop&&a.uniforms.uRadius.value===4&&a.uniforms.uMix.value>.001;if(I){let C=i.uniforms;C.tA.value=o.texture,C.uStep.value.set(1/o.width,0),e.setRenderTarget(d),e.render(m,c),l.uniforms.tA.value=d.texture,l.uniforms.uStep.value.set(0,1/d.height),e.setRenderTarget(u),e.render(h,c),a.uniforms.tBox.value=u.texture}a.uniforms.uFast.value=I?1:0,e.setRenderTarget(null),e.render(s,c)}async function B(r,p){let y=e.getRenderTarget();try{e.setRenderTarget(o);let I=e.compileAsync(r,p),C=x&&Promise.all([m,h].map(R=>e.compileAsync(R,c)));e.setRenderTarget(null);let Q=e.compileAsync(s,c);await Promise.all([I,C,Q])}finally{e.setRenderTarget(y)}}function v(r){o.samples!==r&&(o.samples=r,o.dispose())}function E(r){f!==!!r&&(f=!!r,A(),g())}return{material:a,resize:g,render:w,prepare:B,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:d.width,h:d.height,bpp:16}],setSamples:v,setKuwaharaHalf:E,get kuwaharaHalf(){return f},get samples(){return o.samples},get target(){return o}}}function kc(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function xm(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),s=Math.max(n.y-t.z,0,t.z-n.y-n.w),c=Math.hypot(o,s);return c<=8?1:1-kc(8,32,c)*(1-kc(.06,.16,(t.y-.02)/c))}function ym(e,t,n,o){let s=e?.tex?.image,c=e?.uniforms?.uGroundBox?.value;if(!s?.data||!c||t.y>10||t.y<.5)return n;let{width:a,height:f,data:d}=s,u=(t.x-c.x)*a/c.z-1,A=(t.z-c.y)*f/c.w-1;if(!(u>=-.5&&A>=-.5&&u<a-1&&A<f-1))return n;let i=Math.max(0,u),l=Math.max(0,A),m=Math.floor(i),h=Math.floor(l),x=i-m,g=l-h,w=4*(m+h*a)+3,B=w+4*a,v=d[w]+(d[w+4]-d[w])*x,E=d[B]+(d[B+4]-d[B])*x,b=8-(v+(E-v)*g)*(16/255),r=kc(2.9,6.3,b)*(1-kc(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*r}var Zs=class e extends Ie{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new gi;let o=this,s=n.color!==void 0?new ft(n.color):new ft(8355711),c=n.textureWidth||512,a=n.textureHeight||512,f=n.clipBias||0,d=n.shader||e.ReflectorShader,u=n.multisample!==void 0?n.multisample:4,A=new vi,i=new j,l=new j,m=new j,h=new nt,x=new j(0,0,-1),g=new vt,w=new j,B=new j,v=new vt,E=new nt,b=new nt,r=this.camera,p=new hr(c,a,{samples:u,type:Zo}),y=new nt;this.projectionInverse=y,n.soft&&(p.texture.generateMipmaps=!0,p.texture.minFilter=hi,p.depthTexture=new xi(c,a));let I=new Ft({name:d.name!==void 0?d.name:"unspecified",uniforms:tA.clone(d.uniforms),fragmentShader:d.fragmentShader,vertexShader:d.vertexShader});I.uniforms.tDiffuse.value=p.texture,I.uniforms.color.value=s,I.uniforms.textureMatrix.value=E,this.material=I,this.onBeforeRender=function(C,Q,R){if(o.holdAll&&!o.holdDirection||(l.setFromMatrixPosition(o.matrixWorld),m.setFromMatrixPosition(R.matrixWorld),h.extractRotation(o.matrixWorld),i.set(0,0,1),i.applyMatrix4(h),w.subVectors(l,m),w.dot(i)>0))return;if(w.reflect(i).negate(),w.add(l),h.extractRotation(R.matrixWorld),x.set(0,0,-1),x.applyMatrix4(h),x.add(m),B.subVectors(l,x),B.reflect(i).negate(),B.add(l),r.position.copy(w),o.holdAll){r.updateMatrixWorld(),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(b),E.multiply(r.matrixWorldInverse),E.multiply(o.matrixWorld);return}if(r.up.set(0,1,0),r.up.applyMatrix4(h),r.up.reflect(i),r.lookAt(B),r.far=R.far,r.updateMatrixWorld(),r.projectionMatrix.copy(R.projectionMatrix),r.projectionMatrix.elements[8]*=-1,o.margin>1){let L=r.projectionMatrix.elements,F=o.margin;L[0]/=F,L[5]/=F,L[8]/=F,L[9]/=F}{let L=r.projectionMatrix.elements,F=L[14]/(L[10]-1),D=6e4;L[10]=-(D+F)/(D-F),L[14]=-2*D*F/(D-F)}b.copy(r.projectionMatrix),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(r.projectionMatrix),E.multiply(r.matrixWorldInverse),E.multiply(o.matrixWorld),A.setFromNormalAndCoplanarPoint(i,l),A.applyMatrix4(r.matrixWorldInverse),g.set(A.normal.x,A.normal.y,A.normal.z,A.constant);let T=r.projectionMatrix;if(v.x=(Math.sign(g.x)+T.elements[8])/T.elements[0],v.y=(Math.sign(g.y)+T.elements[9])/T.elements[5],v.z=-1,v.w=(1+T.elements[10])/T.elements[14],g.multiplyScalar(2/g.dot(v)),T.elements[2]=g.x,T.elements[6]=g.y,T.elements[10]=g.z+1-f,T.elements[14]=g.w,o.holdTexture)return;y.copy(T).invert(),o.visible=!1;let M=C.getRenderTarget(),S=C.xr.enabled,k=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(p),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(Q,r),C.xr.enabled=S,C.shadowMap.autoUpdate=k,C.setRenderTarget(M);let _=R.viewport;_!==void 0&&C.state.viewport(_),o.visible=!0},this.getRenderTarget=function(){return p},this.dispose=function(){p.dispose(),o.material.dispose()}}};Zs.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function wm(e){let t=null,n=!1,o=!1,s=!1,c=0,a=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(f){return f||(o=s=!1,c=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(s=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),s},begin(f){t||f<c||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(a,t),c=f+(s?75:240)))},end(){n&&(e.endQuery(a),n=!1)}}}function Em(e,t,n,o,s=!1){return e&&n>=0&&n<(t?330:s?125:o?63:32)}function bm({renderer:e,camera:t,scene:n,memoryTier:o,time:s,shadow:c,boatWaterline:a,sun:f,dev:d=[],ground:u=null,mirror:{MIRROR:A,MIRROR_KEEP:i,LOD:l,knobs:m,applyBladeLod:h,skip:x=[],leaf:g=null,holdFrame:w=null,lods:B=null}}){let v=new Zs(new wi(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});v.margin=o?1.12:1;{let k=e.getContext();!k.getExtension("EXT_color_buffer_float")&&!k.getExtension("EXT_color_buffer_half_float")&&(v.getRenderTarget().texture.type=fo)}v.rotation.x=-Math.PI/2,v.position.set(14.5,.02,0);let E=v.material;E.uniforms.uTime=s,Object.assign(E.uniforms,{uShMatrix:c.matrix,uShMap:c.map,uShSize:c.size,uShOn:c.on,uShLite:c.lite}),E.uniforms.uBoatPointCount={value:0},E.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new j)},E.uniforms.uBoatCenter={value:new Le},a.then(k=>{Zv(k).forEach((_,L)=>E.uniforms.uBoatPlanes.value[L].set(..._)),E.uniforms.uBoatCenter.value.set(...k.center),E.uniforms.uBoatPointCount.value=k.polygon.length}).catch(k=>console.error(k));let b=v.getRenderTarget(),r=wm(e.getContext()),p=-1/0;Object.assign(E.uniforms,{tMirrorDepth:{value:b.depthTexture},uMirrorProjInv:{value:v.projectionInverse},uMirrorRad:{value:new Le(1,1)},uMirrorSize:{value:new Le(b.width,b.height)},uSoft:{value:new Le(.008,1)}}),E.uniforms.uSun=f;let y=Array.from({length:6},()=>new vt(0,0,0,0));E.uniforms.uRip={value:y},E.uniforms.uGlitter={value:new vt(.1,.35,.1,.6)},Object.assign(E.uniforms,{uBoatAxis:wt.axis,uBoatHeave:wt.heave,uBoatRoll:wt.roll,uBoatPitch:wt.pitch}),E.uniforms.uCamF={value:new Le(0,-1)},E.uniforms.uVfov={value:Qt.degToRad(t.fov)},E.uniforms.uCamPitch={value:0},u&&Object.assign(E.uniforms,u.uniforms,{uBedTile:wn.bed}),o&&(E.defines=Object.assign(E.defines||{},{CHEAP_WATER:""}));for(let k of d)E.defines=Object.assign(E.defines||{},{["WDEV_"+k.toUpperCase()]:""});v.updateMatrixWorld(!0),E.uniforms.uSeaWorldInverse={value:v.matrixWorld.clone().invert()},E.polygonOffset=!1,u&&(E.blending=zf,E.blendSrcAlpha=_f,E.blendDstAlpha=Lf),E.vertexShader=`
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
`+ea+yA:""}
    ${m1}
    ${k0}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${Fs}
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
    }`;{let k=v.onBeforeRender,_=new To,L=new nt,F=[];v.drawMirror=function(...z){if(m.noMirror)return;let N=m.mirrorHoldMode!=="texture";v.holdAll=C&&N,v.holdDirection=m.mirrorHoldMode==="direction",v.holdTexture=C&&!N;let P=()=>{k.apply(this,z);let G=v.camera.projectionMatrix.elements;E.uniforms.uMirrorRad.value.set(G[0]/2,G[5]/2),E.uniforms.uMirrorSize.value.set(b.width,b.height)};if(C){(!v.holdAll||v.holdDirection)&&P();return}Q.copy(t.matrixWorld),R.copy(t.projectionMatrix),p=performance.now(),B&&B.mirror(),A.value=1;let H=i.value;m.mirrorKeep===void 0&&(i.value=ym(u,t.position,H,o));let U=m.mirrorKeep===void 0?xm(u,t.position):0;h(t,i.value,l.value>=.5,m.lodRangeOff,!0,U),g&&g.mirror();for(let G of x)F.push(G.visible),G.visible=!1;try{P()}finally{A.value=0,i.value=H;for(let G=x.length-1;G>=0;G--)x[G].visible=F.pop();g&&g.main(),B&&B.main(),h(t,1,l.value>=.5,m.lodRangeOff)}};let D=n.onAfterShadows;n.onAfterShadows=function(z,N,P){D&&D.apply(this,arguments),!(P!==t||!v.visible)&&(L.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),_.setFromProjectionMatrix(L),(!v.frustumCulled||_.intersectsObject(v))&&v.drawMirror(z,N,P))},v.onBeforeRender=function(z,N,P){P===t&&r.begin(performance.now())},v.onAfterRender=function(z,N,P){P===t&&r.end()}}v.renderOrder=1,n.add(v);let I=new j,C=!1,Q=new nt,R=new nt,T=()=>m.mirrorHold!==void 0&&m.mirrorHold!==null?!!m.mirrorHold:(m.mirrorHalf!==void 0?m.mirrorHalf:o)&&!m.mirrorEveryFrame&&!!(w?w():(M++&1)===1),M=0;function S(k,_,L=!1,F=null){let D=F?Math.hypot(k.position.x-F.x,k.position.z-F.z):1/0,z=L?0:Qt.smoothstep(D,3.2,6.4);_.value=v.position.y=.02+z*(T1(E.uniforms.uTime.value)-.02),v.updateMatrixWorld(),E.uniforms.uSeaWorldInverse.value.copy(v.matrixWorld).invert(),k.updateWorldMatrix(!0,!1);let N=Q.equals(k.matrixWorld)&&R.equals(k.projectionMatrix),P=r.update(N),H=performance.now()-p;m.mirrorHold!=null||m.mirrorEveryFrame||m.mirrorHalf===!1?C=T()&&(m.mirrorHold!=null||N):C=Em(N,P,H,o,T()),!(C&&m.mirrorHoldMode!=="texture")&&(k.getWorldDirection(I),v.material.uniforms.uCamPitch.value=Math.min(Math.max(-I.y,0),1),v.material.uniforms.uVfov.value=Qt.degToRad(k.fov),I.y=0,I.lengthSq()>1e-6&&(I.normalize(),v.material.uniforms.uCamF.value.set(I.x,I.z)))}return{mesh:v,updateCamera:S,ripples:y}}function Zv({polygon:e,center:t}){return e.map(([n,o],s)=>{let[c,a]=e[(s+1)%e.length],f=Math.hypot(c-n,a-o);if(!f)return[0,0,1];let d=(a-o)/f,u=(n-c)/f;return[d,u,d*(n-t[0])+u*(o-t[1])]})}var Bm=new Set(["_BROOT","_BMETA","_SROOT","_SMETA","_LEAF_PIVOT","_LEAF_AXIS","_LEAF_SEED"]),_l={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Xo=(e,t)=>!!(e.attributes[t]||e.attributes[t+"q"]||e.userData.treeRows&&t in _l);function Ll(e,t){let n=e.attributes[t];if(n)return n;let o=e.userData.treeRows;if(o&&t in _l){let f=_l[t],d=o.rows,u=o.ids,A=(i,l)=>d[u.getX(i)*20+f+l];return{count:u.count,getX:i=>A(i,0),getY:i=>A(i,1),getZ:i=>A(i,2)}}let s=e.attributes[t+"q"],c=e.userData.quantGpu&&e.userData.quantGpu[t];if(!s||!c)return null;let a=(f,d)=>c.c[d]+c.h[d]*s.getComponent(f,d);return{count:s.count,getX:f=>a(f,0),getY:f=>a(f,1),getZ:f=>a(f,2)}}var Tc=new Map;async function Im(e,t,n){let o=e.userData.treeTable,s=e.attributes._tree_id;if(!o||!s)return;let c=Tc.get(o);if(!c){let a=t.getObjectByName(o),f=a&&(a.geometry||a.children[0]?.geometry);if(!f){console.warn("tree table missing: "+o);return}let d=g=>{let w=g==="_BROOT"?"position":g.toLowerCase(),B=f.attributes[w]||f.attributes[w+"q"],v=f.userData.quant&&f.userData.quant[g==="_BROOT"?"POSITION":g]||f.userData.quantGpu&&f.userData.quantGpu[w],E=B.isInterleavedBufferAttribute?B.data.array:B.array,b=E instanceof Int16Array;return{count:B.count,n:B.itemSize,get:(r,p)=>b?v.c[p]+v.h[p]*B.getComponent(r,p):B.getComponent(r,p)}},u=["_BROOT","_BMETA","_SROOT","_SMETA","_LEAF_PIVOT","_LEAF_AXIS","_LEAF_SEED"].map(d),A=u[0].count,i=new Float32Array(A*20);for(let g=0;g<A;g++){n&&!(g%2048)&&await n();let w=g*20;for(let B of u)for(let v=0;v<B.n;v++)i[w++]=B.get(g,v)}let l=1024,m=Math.ceil(A*5/l),h=new Float32Array(l*m*4);h.set(i.subarray(0,Math.min(i.length,l*m*4)));let x=new Vo(h,l,m,ko,Fr);x.magFilter=x.minFilter=Nn,x.needsUpdate=!0,c={rows:i,tex:x,n:A,uniforms:{uTreeTab:{value:x},uTreeTabW:{value:l}}},Tc.set(o,c),a.visible=!1,a.removeFromParent(),console.info(`tree table ${o}: ${A} records, ${l}x${m} float texels`)}e.userData.treeRows={rows:c.rows,ids:s}}function Cm(e,t){let n=e.userData.treeRows&&Tc.get(e.userData.treeTable);if(!n||t.length!==n.n)return!1;let o=n.tex.image.data;for(let s=0;s<n.n;s++)n.rows[s*20+19]=t[s],s*20+19<o.length&&(o[s*20+19]=t[s]);return n.tex.needsUpdate=!0,!0}var ia=e=>e.userData.treeRows?e.userData.treeRows.rows:null;function Fl(e){if(e.userData.treeRows)return{__define:"TREE_TAB",...Tc.get(e.userData.treeTable).uniforms};let t=e.userData.quantGpu;if(!t)return null;let n={},o={_broot:"Broot",_bmeta:"Bmeta",_sroot:"Sroot",_smeta:"Smeta",_leaf_pivot:"LeafPivot",_leaf_axis:"LeafAxis",_leaf_seed:"LeafSeed"};for(let[s,c]of Object.entries(o)){let a=t[s];a&&(n["u"+c+"C"]={value:a.c.length===1?a.c[0]:new j(...a.c)},n["u"+c+"H"]={value:a.h.length===1?a.h[0]:new j(...a.h)})}return{__define:"TREE_Q",...n}}var Dc=.008333333333333333,Hl=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function Sm(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function Qm(){return{remainder:0,trunk:Sm(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>Sm(.53+.3*Hl(t),.3+.12*Hl(t+9),.95+.35*Hl(t+3),2.2))}}function Mm(e,t,n,o){let s=Math.hypot(...t),c=e.drag*s/(1+s*s/36),a=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let f=0;f<2;f++)e.a[f]=c*t[f]-a*e.d[f]-2*e.damping*e.w*e.v[f]-.24*(n?.[f]||0),e.v[f]+=e.a[f]*o,e.d[f]+=e.v[f]*o}function Rm(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=Dc;)Mm(e.trunk,n,null,Dc),e.branches.forEach((s,c)=>Mm(s,o[c],e.trunk.a,Dc)),e.remainder-=Dc}var ei={centers:[[32.04795687668068,15.272394050647152,-2.9930031889886366],[34.04525666965455,13.5469589159488,-2.909783447090909],[30.50718275067227,12.511697835129787,-3.0572012755954545],[28.50988295769841,10.096088646552094,-3.140421017493182],[32.33328541853409,9.751001619612424,-2.9811146544318183],[31.534365501344546,7.737993962464345,-3.0144025511909094]],radii:[[1.4495844681818182,1.8945277778987915,2.2],[1.5729533590909088,1.3044289618319547,2.2],[3.1150644954545457,1.5218337888039473,2.9000000000000004],[2.251482259090909,1.925585610323362,2.9000000000000004],[2.8066422681818177,2.1740482697199246,2.9000000000000004],[.801897790909091,1.0870241348599623,1.2000000000000002]],right:[.999133,0,.04163],depth:[.04163,0,-.999133]};var km=`varying vec3 vSnag;
float snagHash(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453); }
float snagNoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(snagHash(i),snagHash(i+vec2(1.,0.)),f.x),mix(snagHash(i+vec2(0.,1.)),snagHash(i+vec2(1.,1.)),f.x),f.y); }
`,Tm=`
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
`;function Dm({wind:e,collide:t,treeDrop:n,names:o,build:s}){let c=null,a={base:3,height:17,cx:24,cz:3,tmp:new Le,bbox:null,dynamics:Qm(),uTrunk:{value:new Le},uBranch:{value:Array.from({length:6},()=>new Le)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Le},uWidth:{value:12},init(w){this.bbox?this.bbox.union(w):this.bbox=w.clone(),w=this.bbox,this.base=w.min.y,this.height=w.max.y-w.min.y,this.cx=(w.min.x+w.max.x)/2,this.cz=(w.min.z+w.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(w.max.x-w.min.x,w.max.z-w.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(w){let B=e();B.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let v=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let E=Array.from({length:6},(b,r)=>{let p=r*2.39996323;return B.at(this.cx+Math.cos(p)*this.uWidth.value*.3,this.base+this.height*(.42+r*.095),this.cz+Math.sin(p)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});Rm(this.dynamics,w,v,E),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((b,r)=>b.fromArray(this.dynamics.branches[r].d))}},f={centers:{value:ei.centers.map(w=>new j(w[0],w[1]+n,w[2]))},radii:{value:ei.radii.map(w=>new j(...w))},right:{value:new j(...ei.right)},depth:{value:new j(...ei.depth)}},d=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function u(w){if(w&&w.isCompressedTexture){w.userData.bled=!0;return}if(!w||!w.image||w.userData.bled)return;let B=performance.now(),v=w.image.width,E=w.image.height,b=document.createElement("canvas");b.width=v,b.height=E;let r=b.getContext("2d",{willReadFrequently:!0});r.drawImage(w.image,0,0);let p=r.getImageData(0,0,v,E),y=p.data,I=v*E,C=new Float32Array(I),Q=0,R=0,T=0,M=0;for(let F=0;F<I;F++){let D=y[F*4],z=y[F*4+1],N=y[F*4+2],P=(Math.max(D,z,N)-Math.min(D,z,N))/255,H=Math.min(Math.max((P-.05)/.07,0),1),U=H*H*(3-2*H);C[F]=U,U>.95&&(Q+=D,R+=z,T+=N,M++)}let S=Q/Math.max(M,1),k=R/Math.max(M,1),_=T/Math.max(M,1),L=228;for(let F=0;F<I;F++){let D=C[F],z=F*4;if(D<.5)y[z]=S,y[z+1]=k,y[z+2]=_;else if(D<1)for(let N=0;N<3;N++)y[z+N]=Math.min(255,Math.max(0,(y[z+N]-(1-D)*L)/D));y[z+3]=Math.round(D*255)}r.putImageData(p,0,0),w.image=b,w.needsUpdate=!0,w.userData.bled=!0,console.info(`leaf atlas: ${M} leaf texels of ${I}, backdrop -> (${S|0},${k|0},${_|0}), ${(performance.now()-B).toFixed(0)} ms`)}let A={mask:{value:null},box:{value:new vt(0,0,1,1)}};{let w=na;A.box.value.set(w.x0,w.y0,1/(w.x1-w.x0),1/(w.y1-w.y0)),c=new Promise((B,v)=>new Gn().load("./tree-crown-mask.png?v="+s,E=>{E.minFilter=Ut,E.magFilter=Ut,E.generateMipmaps=!1,E.wrapS=Hn,E.wrapT=Hn,E.colorSpace=ur,B(E)},void 0,v)).catch(B=>{console.warn("tree-crown-mask.png did not load; the crown keeps every leaf",B);let v=document.createElement("canvas");v.width=v.height=1;let E=v.getContext("2d");E.fillStyle="rgb(255,128,0)",E.fillRect(0,0,1,1);let b=new yi(v);return b.colorSpace=ur,b})}let i=`uniform sampler2D uCrownMask; uniform vec4 uCrownBox; uniform float uLeafKeep; varying float vLightBias;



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
    }`;async function g(w,B,v,E=null,b=null){let r=null,p=null;if(w.traverse(ne=>{if(!ne.isMesh)return;let ve=ne.material?.name||"";ve.includes(o.bark)&&Xo(ne.geometry,"_sroot")?r=ne:ve.includes(o.leaf)&&Xo(ne.geometry,"_leaf_pivot")&&(p=ne)}),!r||!p||!A.mask.value||!v)return null;let y=ia(r.geometry),I=ia(p.geometry);if(!y||!I)return null;let C=performance.now(),Q=A.mask.value.image,R=Q.width,T=Q.height,M=document.createElement("canvas");M.width=R,M.height=T;let S=M.getContext("2d",{willReadFrequently:!0});S.drawImage(Q,0,0);let k=S.getImageData(0,0,R,T).data,_=A.box.value,L=a.uCentre.value,F=ne=>Math.min(Math.max(ne,0),1),D=(ne,ve)=>{let Ae=F((ne-_.x)*_.z),Me=F((ve-_.y)*_.w),V=Math.min(R-1,Math.floor(Ae*R)),fe=Math.min(T-1,Math.floor((1-Me)*T));return k[(fe*R+V)*4]/255},z=(ne,ve)=>{let Ae=F((ne-_.x)*_.z)*R-.5,Me=(1-F((ve-_.y)*_.w))*T-.5,V=Math.floor(Ae),fe=Math.floor(Me),be=Ae-V,Re=Me-fe,Qe=(tt,Ge)=>k[(Math.min(T-1,Math.max(0,Ge))*R+Math.min(R-1,Math.max(0,tt)))*4]/255;return(Qe(V,fe)*(1-be)+Qe(V+1,fe)*be)*(1-Re)+(Qe(V,fe+1)*(1-be)+Qe(V+1,fe+1)*be)*Re},N=(ne,ve,Ae)=>{let Me=F((Ae-ne)/(ve-ne));return Me*Me*(3-2*Me)},P=ne=>ne+(ne-L.x)*.18,H=(ne,ve)=>{let Ae=ve-L.y,Me=1-N(-2,.5,ne-L.x);return ve+(Ae*.18+Ae*.35*Me)},U=.25,G=2,W=_.x-1,q=_.y-1,K=L.y-8,O=Math.ceil(18/U),X=Math.ceil(20/U),oe=Math.ceil(16/U),ee=new Uint8Array(O*X*oe),ae=new Uint8Array(ee.length),te=p.geometry.attributes._tree_id,$=new Uint32Array(v.n1);for(let ne=0;ne<te.count;ne+=3)$[te.getX(ne)]++;let Z=new Uint32Array(v.nu),me=0;for(let ne=0;ne<$.length;ne++){if(b&&!(ne%2048)&&await b(),!$[ne]||E&&E(ne))continue;let ve=ne*20,Ae=I[ve+18];if(Ae>B)continue;let Me=I[ve+12],V=I[ve+13],fe=P(Me);if(Ae>B*N(.1,.35,D(fe,V)))continue;let be=v.unitOf1[ne],Re=H(Me,I[ve+14]);be===65535?me+=$[ne]:Z[be]+=$[ne];let Qe=Math.floor((fe-W)/U),tt=Math.floor((V-q)/U),Ge=Math.floor((Re-K)/U);if(Qe>=0&&tt>=0&&Ge>=0&&Qe<O&&tt<X&&Ge<oe){let et=(Ge*X+tt)*O+Qe;if(ae[et])continue;ae[et]=1}for(let et=-G;et<=G;et++)for(let de=-G;de<=G;de++)for(let He=-G;He<=G;He++){if(et*et+de*de+He*He>G*G+1)continue;let Ne=Qe+et,ot=tt+de,Oe=Ge+He;Ne<0||ot<0||Oe<0||Ne>=O||ot>=X||Oe>=oe||(ee[(Oe*X+ot)*O+Ne]|=et*et+de*de+He*He<2?3:1)}}let ue=r.geometry.attributes.position,le=r.geometry.attributes._tree_id,pe=ue.count,he=new Float32Array(v.nu*3),Te=new Int16Array(v.nu).fill(-1);for(let ne=0;ne<pe;ne++){let ve=le.getX(ne),Ae=v.unitOf0[ve];Ae===65535||v.girth[ve]<=Te[Ae]||(Te[Ae]=v.girth[ve],he[Ae*3]=ue.getX(ne),he[Ae*3+1]=ue.getY(ne),he[Ae*3+2]=ue.getZ(ne))}let Fe=(ne,ve,Ae,Me,V)=>{let fe=Math.abs(y[ne+6])>1;return Math.hypot(Ae-(fe?y[ne+6]:he[ve*3]),Me-(fe?y[ne+7]:he[ve*3+1]),V-(fe?y[ne+8]:he[ve*3+2]))},ke=new Float32Array(pe),ie=new Float32Array(v.nu),ge=new Uint32Array(v.nu),re=new Uint32Array(v.nu),se=new Uint8Array(v.nu),Ce=new Uint8Array(v.nu),Se=_.y+4.5;for(let ne=0;ne<pe;ne++){b&&ne%8192===0&&await b();let ve=le.getX(ne),Ae=v.unitOf0[ve];if(Ae===65535)continue;let Me=ve*20,V=y[Me+11]>=.5;ge[Ae]++,Ce[Ae]||(Ce[Ae]=1,V&&y[Me+7]>Se&&z(y[Me+6],y[Me+7])<.4&&(se[Ae]=1));let fe=ue.getX(ne),be=ue.getY(ne),Re=ue.getZ(ne);if(be<Se)continue;let Qe=P(fe),tt=H(fe,Re),Ge=Math.floor((Qe-W)/U),et=Math.floor((be-q)/U),de=Math.floor((tt-K)/U),He=Ge>=0&&et>=0&&de>=0&&Ge<O&&et<X&&de<oe,Ne=He?ee[(de*X+et)*O+Ge]:0,ot=!Ne,Oe=ke[ne]=Fe(Me,Ae,fe,be,Re);if(Ne>1&&Oe>ie[Ae]&&(ie[Ae]=Oe),D(Qe,be)<.45){re[Ae]++;continue}V&&ot&&re[Ae]++}let Be=new Float32Array(v.nu),De=new Uint32Array(v.nu).fill(4294967295);for(let ne=0;ne<v.n0;ne++)v.unitOf0[ne]!==65535&&(De[v.unitOf0[ne]]=ne*20);for(let ne=0;ne<v.nu;ne++){let ve=De[ne],Ae=v.parent[ne]===65535?4294967295:De[v.parent[ne]];ve!==4294967295&&Ae!==4294967295&&(Be[ne]=Fe(Ae,v.parent[ne],y[ve+6],y[ve+7],y[ve+8]))}return{total:ge,out:re,rootOut:se,far:ke,leafy:ie,on:Be,drawn:Z,drawnNone:me,ms:Math.round(performance.now()-C)}}return{Tree:a,TREE_VOLUME:f,CROWN:A,LEAF_CUTOUT:d,LEAF_SHAPE_DECL:i,BARK_DECL:l,BARK_SHAPE:h,LEAF_SHAPE:x,bleedLeafAtlas:u,judgeTwigs:g,BARK_GIRTH:m,ready:()=>c.then(w=>{A.mask.value=w})}}var Uo={NONE:65535,ALL:1,CROSS:2,SECONDARY:4,THICK:8},zc=["all","cross","off"],zm="cross",tx=1314017364,ox=288;function _m(e){let t=new DataView(e);if(t.getUint32(0,!0)!==tx)throw new Error("tree-prune.bin: not a prune file");let n=t.getUint32(8,!0),o=t.getUint32(12,!0),s=t.getUint32(16,!0),c=[0,1,2].map(m=>t.getFloat32(20+4*m,!0)),a=[0,1].map(m=>Array.from({length:8},(h,x)=>{let g=32+m*128+x*16;return[t.getUint32(g,!0),t.getFloat32(g+4,!0),t.getFloat32(g+8,!0),t.getFloat32(g+12,!0)]})),f=ox,d=m=>{let h=new Uint16Array(e,f,m);return f+=2*m,h},u=d(n),A=d(o),i=d(s),l=new Uint8Array(e,f,s);return f+=s,{n0:n,n1:o,nu:s,flat:c,samples:a,unitOf0:u,unitOf1:A,parent:i,flags:l,girth:new Uint8Array(e,f,n)}}function Lm(e,t,n){return!e||!t||!n||t.length!==e.n0*20||n.length!==e.n1*20?!1:[t,n].every((o,s)=>e.samples[s].every(([c,a,f,d])=>Math.abs(o[c*20+6]-a)<.002&&Math.abs(o[c*20+7]-f)<.002&&Math.abs(o[c*20+8]-d)<.002))}function nx(e,t,n,o=.5,s=5){let c=t==="all"?Uo.ALL:t==="cross"?Uo.CROSS:0,a=new Uint8Array(e.nu),f=u=>!!n&&(n.rootOut[u]||n.total[u]>0&&n.out[u]>o*n.total[u])&&(!n.drawn||n.drawn[u]<=s);for(let u=0;u<e.nu;u++)e.flags[u]&Uo.SECONDARY||(a[u]=e.flags[u]&c||f(u)?1:0);let d=new Uint8Array(e.nu);for(let u=0;u<e.nu;u++)!(e.flags[u]&Uo.SECONDARY)&&!a[u]&&e.parent[u]!==Uo.NONE&&(d[e.parent[u]]=1);for(let u=0;u<e.nu;u++)e.flags[u]&Uo.SECONDARY&&(a[u]=f(u)&&!d[u]?1:0);return a}function rx(e,t,n,o=.3,s=25){if(!t?.far)return n;for(let c=0;c<e.nu;c++){let a=e.parent[c];!n[c]&&a!==Uo.NONE&&t.drawn[c]<=s&&t.on[c]>t.leafy[a]+o&&(n[c]=1)}return n}function ax(e,t,n,o){if(!t?.far)return null;let{far:s,on:c}=t,a=Float32Array.from(t.leafy),f=new Uint8Array(s.length);for(let d=0;d<e.nu;d++){let u=e.parent[d];!n[d]&&u!==Uo.NONE&&t.leafy[d]>0&&c[d]>a[u]&&(a[u]=c[d])}for(let d=0;d<f.length;d++){let u=e.unitOf0[o[d]];u!==Uo.NONE&&s[d]>a[u]+.05&&(f[d]=1)}return f}function Nl(e,t,n,o,s=null){let c=e,a=new c.constructor(c.length),f=0,d=A=>{let i=n[t[A]];return i!==Uo.NONE&&o[i]===1},u=A=>s!==null&&s[c[A]]+s[c[A+1]]+s[c[A+2]]>0;for(let A=0;A<c.length;A+=3)!d(c[A])&&!d(c[A+1])&&!d(c[A+2])&&!u(A)&&(a[f++]=c[A],a[f++]=c[A+1],a[f++]=c[A+2]);return a.slice(0,f)}function Fm({data:e,bark:t,leaf:n,leafLod:o,leafRows:s,judge:c=()=>null,keepFull:a=!1}){let f=E=>{if(!E.isInterleavedBufferAttribute)return E.array;let b=new E.data.array.constructor(E.count);for(let r=0;r<E.count;r++)b[r]=E.getX(r);return b},d=f(t.geometry.attributes._tree_id),u=n?f(n.geometry.attributes._tree_id):null,A=t.userData.lod,i=t.geometry.index.constructor,l={near:(A?A.near:t.geometry.index).array,far:A&&A.far?A.far.array:null,leaf:n?n.geometry.index.array:null},m={bark:l.near.length/3,barkFar:l.far?l.far.length/3:0,leaf:l.leaf?l.leaf.length/3:0},h=null,x={},g=new Map,w=E=>g.has(E)?g.get(E):g.set(E,c(E)).get(E),B=E=>s[u[E]*20+18];if(a)for(let E of zc)w(E);function v(E){if(E===h||!l)return x;let b=performance.now();h=E;let r=w(E),p=rx(e,r,nx(e,E,r)),y=E==="all"?Uo.ALL:E==="cross"?Uo.CROSS:0,I=ax(e,r,p,d),C=new i(Nl(l.near,d,e.unitOf0,p,I),1),Q=t.userData.lod;Q?(Q.near=C,l.far&&(Q.far=new i(Nl(l.far,d,e.unitOf0,p,I),1)),t.geometry.setIndex(Q.on==="far"&&Q.far?Q.far:Q.near)):t.geometry.setIndex(C);let R=0;n&&(n.geometry.setIndex(new n.geometry.index.constructor(Nl(l.leaf,u,e.unitOf1,p),1)),R=n.geometry.index.count/3,o&&o.attach(n,B,!0));let T=g.get("off")||r,M=T?T.drawnNone:0,S=M;if(T)for(let D=0;D<e.nu;D++)M+=T.drawn[D],p[D]||(S+=T.drawn[D]);let k=0,_=0,L=0,F=0;for(let D=0;D<e.nu;D++){if(e.flags[D]&Uo.SECONDARY){F+=p[D];continue}k++,_+=p[D],p[D]&&!(e.flags[D]&y)&&L++}return Object.assign(x,{mode:E,shoots:k,shootsDropped:_,judged:L,secondariesDropped:F,bark:[m.bark,C.count/3],barkFar:Q&&l.far?[m.barkFar,Q.far.count/3]:null,leaf:n?[m.leaf,R]:null,leavesDrawn:T?+(S/Math.max(M,1)).toFixed(3):null,ms:Math.round(performance.now()-b),judgeMs:r?r.ms:0}),a||(l=null),x}return{apply:v,get mode(){return h},out:x,stats:E=>g.get(E)||null}}var _c=8;function Hm({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let s=Array.from({length:_c},()=>new vt(0,0,-1e4,0)),c={uPart:{value:s},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new vt(1,1,-1,-1)}},a=-1e9,f=NaN,d=NaN,u=()=>{for(let i of s)i.set(0,0,-1e4,0);a=-1e9};function A(i,l){if(c.uPartNow.value=l,Math.hypot(i.x-f,i.z-d)>2.5&&u(),f=i.x,d=i.z,i.y-e(i.x,i.z)>2.6)s[0].w=0;else{if(l-a>t&&s[0].w>0&&Math.hypot(i.x-s[1].x,i.z-s[1].y)>.05){for(let h=_c-1;h>1;h--)s[h].copy(s[h-1]);s[1].set(i.x,i.z,l,1),a=l}s[0].set(i.x,i.z,l,1)}let m=c.uPartBox.value;m.set(1e9,1e9,-1e9,-1e9);for(let h of s)h.w>0&&l-h.z<o&&(m.x=Math.min(m.x,h.x-n),m.y=Math.min(m.y,h.y-n),m.z=Math.max(m.z,h.x+n),m.w=Math.max(m.w,h.y+n))}return{uniforms:c,update:A,clear:u,on:c.uPartOn}}var Nm=(e=.7,t=1.5)=>`
uniform vec4 uPart[${_c}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${_c-1}; i++) {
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
`;function Pm({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:s,knobs:c}){let a=new Yt,f={base:new j(-.84,-.242,-.485).normalize(),light:null,t:.5};{let l=new hA("#ffedd2",.55);l.castShadow=!0,l.shadow.mapSize.set(4096,4096);let m=l.shadow.camera;m.left=-Ho.half,m.right=Ho.half,m.top=Ho.half,m.bottom=-Ho.half,m.near=Ho.near,m.far=Ho.far,l.shadow.bias=-8e-5,l.shadow.normalBias=.055;let h=new Sa;h.position.set(8,2,0),a.add(h),l.target=h,a.add(l),a.add(new dA("#f4f2e8","#aeb492",.45)),f.light=l,d(.5)}function d(l){f.t=l;let m=(l-.5)*Math.PI*.85,h=f.base.clone().applyAxisAngle(new j(0,1,0),m);t.value.copy(h).negate(),f.light.position.copy(h.multiplyScalar(-420)).add(f.light.target.position)}function u(l){n.value=l?1:0,o.value=l?1:0,l?e.add(a):e.remove(a)}function A(){if(!f.light)return;let l=c.shadow||4096;if(l!==f.light.shadow.mapSize.x){f.light.shadow.mapSize.set(l,l),f.light.shadow.map&&(f.light.shadow.map.dispose(),f.light.shadow.map=null);let m=4096/l;f.light.shadow.bias=-8e-5*m,f.light.shadow.normalBias=.055*m}}function i(){f.light&&(f.light.shadow.map&&(s.map.value=f.light.shadow.map.texture,s.matrix.value.copy(f.light.shadow.matrix),s.size.value.copy(f.light.shadow.mapSize)),s.on.value=a.parent===e&&f.light.shadow.map?1:0)}return{SUN:f,sunRig:a,placeSun:d,setLiveLight:u,updateShadowMapSize:A,updateShadowUniforms:i}}var Lc=e=>e.userData.castIndex||e.geometry.index;function Gm({renderer:e,light:t,knobs:n}){let o=e.shadowMap,s=o.render,c=e.getContext(),a=new Yt,f=new WeakSet,d=new WeakMap,u=[],A=[],i=[],l=[],m=[],h=[],x=null,g=!0,w=[],B=new Zt,v=new j,E=new nt,b=new j,r=!0,p=null,y=2,I=.1,C=3;function Q(U,G,W,q,K=!1){let O=U.geometry;if(!O||U.isInstancedMesh||U.isBatchedMesh||U.isSkinnedMesh||U.morphTargetInfluences||(!O.boundingSphere&&O.attributes.position?.array&&O.computeBoundingSphere(),!O.boundingSphere||!isFinite(O.boundingSphere.radius)||!G.camera.isOrthographicCamera))return null;B.copy(O.boundingSphere).applyMatrix4(U.matrixWorld);let X=G.camera,oe=W*X.zoom/(X.right-X.left),ee=q*X.zoom/(X.top-X.bottom),ae=O.attributes._flower_root&&O.attributes.flowerWind?.normalized,te=ae||K&&!U.customDepthMaterial?.52:y+I*B.radius,$,Z;if((ae||K)&&O.boundingBox&&!O.boundingBox.isEmpty()){E.multiplyMatrices(G.matrix,U.matrixWorld);let he=E.elements;O.boundingBox.getCenter(v).applyMatrix4(E),O.boundingBox.getSize(b).multiplyScalar(.5),$=(Math.abs(he[0])*b.x+Math.abs(he[4])*b.y+Math.abs(he[8])*b.z)*W+te*oe,Z=(Math.abs(he[1])*b.x+Math.abs(he[5])*b.y+Math.abs(he[9])*b.z)*q+te*ee}else v.copy(B.center).applyMatrix4(G.matrix),$=(B.radius+te)*oe,Z=(B.radius+te)*ee;let me=Math.max(0,Math.floor(v.x*W-$)-C),ue=Math.min(W,Math.ceil(v.x*W+$)+C),le=Math.max(0,Math.floor(v.y*q-Z)-C),pe=Math.min(q,Math.ceil(v.y*q+Z)+C);return isFinite(me+le+ue+pe)?ue>me&&pe>le?[me,le,ue,pe]:[0,0,0,0]:null}let R=U=>(U[2]-U[0])*(U[3]-U[1]);function T(U,G){U[0]=Math.min(U[0],G[0]),U[1]=Math.min(U[1],G[1]),U[2]=Math.max(U[2],G[2]),U[3]=Math.max(U[3],G[3])}function M(U,G){if(!w.length)return 0;if(w.length===1)return R(w[0])/(U*G);let W=w[0].slice(),q=0;for(let K of w)T(W,K),q+=R(K);return w.length>1&&R(W)<=q&&(w.length=1,w[0]=W,q=R(W)),q/(U*G)}let S={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},k=()=>{},_=U=>!!(U.userData.shadowDynamic||U.customDepthMaterial&&!U.userData.shadowStatic||U.isSkinnedMesh||U.morphTargetInfluences||f.has(U));function L(U){u.length=A.length=l.length=m.length=0;let G=t.shadow;m.push(G.mapSize.x,G.mapSize.y);for(let W of G.matrix.elements)m.push(W);U.traverseVisible(W=>{if(!W.castShadow||!(W.isMesh||W.isLine||W.isPoints))return;let q=d.get(W);if(q&&!f.has(W)&&!W.matrixWorld.equals(q.matrix)&&f.add(W),_(W)){l.push(W);return}u.push(W);let K=W.geometry,O=Array.isArray(W.material)?W.material:[W.material];q&&q.index!==Lc(W)&&A.push(W),m.push(W,K,K.drawRange.start,K.drawRange.count,W.frustumCulled,W.customDepthMaterial);for(let X of O)m.push(X,X.visible,X.side,X.shadowSide,X.alphaTest,X.map,X.alphaMap)}),S.staticCasters=u.length,S.dynamicCasters=l.length}let F=U=>U.isMesh&&!U.isInstancedMesh&&!U.isBatchedMesh&&!Array.isArray(U.material)&&!U.material.displacementMap&&(!U.customDepthMaterial||U.customDepthMaterial.userData.warped);function D(U,G,W){let q=null;for(let K of A){let O=K.userData.lod,X=d.get(K).index,oe=Lc(K);if(!F(K)||!O||!O.far||!(X===O.far&&oe===O.near||X===O.near&&oe===O.far))return null;let ee=Q(K,U,G,W,!0);if(!ee||!R(ee))return null;q?T(q,ee):q=ee}return q&&R(q)<.5*G*W?q:null}let z=()=>{if(m.length!==h.length)return!0;for(let U=0;U<m.length;U++)if(m[U]!==h[U])return!0;return!1},N=(U,G)=>{let W=new hr(U,G,{minFilter:Nn,magFilter:Nn});return W.texture.name="sun.shadowCache",W},P=(U,G)=>{let W=e.info.render,q=W.triangles,K=W.calls;U(),G.tris=W.triangles-q,G.calls=W.calls-K};return o.render=function(U,G,W){let q=n.shadowCache===!1||this.type===kf;if(q&&x&&(x.dispose(),x=null,h.length=0),q||!this.enabled||!this.autoUpdate&&!this.needsUpdate||U.length!==1||U[0]!==t)return s.call(this,U,G,W);let K=t.shadow,O=K.mapSize.x,X=K.mapSize.y,oe=e.getRenderTarget(),ee=e.getActiveCubeFace(),ae=e.getActiveMipmapLevel();if(K.map||(K.map=N(O,X),K.map.texture.name=t.name+".shadowMap",K.camera.updateProjectionMatrix()),K.updateMatrices(t),(!x||x.width!==O||x.height!==X)&&(x&&x.dispose(),x=N(O,X),g=!0,S.reason="size"),L(G),z()&&(g=!0,S.reason=S.reason||"casters"),g||A.length){let le=g||n.shadowPartial===!1?null:D(K,O,X);if(le){let[he,Te,Fe,ke]=le;x.scissor.set(he,Te,Fe-he,ke-Te),x.scissorTest=!0;for(let ie of u){let ge=F(ie)&&Q(ie,K,O,X,!0);ge&&(ge[0]>=Fe||ge[1]>=ke||ge[2]<=he||ge[3]<=Te)&&i.push(ie)}}let pe=K.map;K.map=x;for(let he of l)he.castShadow=!1;for(let he of i)he.castShadow=!1;try{this.needsUpdate=!0,P(()=>s.call(this,U,G,W),S.build)}finally{for(let he of l)he.castShadow=!0;for(let he of i)he.castShadow=!0;i.length=0,K.map=pe,x.scissorTest=!1}for(let he of u){let Te=d.get(he);Te?(Te.matrix.copy(he.matrixWorld),Te.index=Lc(he)):d.set(he,{matrix:he.matrixWorld.clone(),index:Lc(he)})}h.length=0;for(let he of m)h.push(he);g=!1,S.builds++,S.builtAt=performance.now(),S.lastReason=S.reason||"indices",S.reason="",le?w.push(le):r=!0}let te=r||n.shadowPartial===!1||K.map!==p?1:M(O,X),$=te>.5;p=K.map,S.copied=$?1:te,e.setRenderTarget(K.map);let Z=e.properties,me=e.state;if(me.setScissorTest(!1),me.bindFramebuffer(c.READ_FRAMEBUFFER,Z.get(x).__webglFramebuffer),me.bindFramebuffer(c.DRAW_FRAMEBUFFER,Z.get(K.map).__webglFramebuffer),$)c.blitFramebuffer(0,0,O,X,0,0,O,X,c.COLOR_BUFFER_BIT|c.DEPTH_BUFFER_BIT,c.NEAREST);else for(let le of w)c.blitFramebuffer(le[0],le[1],le[2],le[3],le[0],le[1],le[2],le[3],c.COLOR_BUFFER_BIT|c.DEPTH_BUFFER_BIT,c.NEAREST);me.bindFramebuffer(c.READ_FRAMEBUFFER,null),me.bindFramebuffer(c.DRAW_FRAMEBUFFER,null),w.length=0,r=!1;for(let le of l){let pe=Q(le,K,O,X);if(!pe){r=!0;break}R(pe)&&w.push(pe)}a.children=l;let ue=e.clear;e.clear=k;try{this.needsUpdate=!0,P(()=>s.call(this,U,a,W),S.frame)}finally{e.clear=ue,a.children=[]}e.setRenderTarget(oe,ee,ae),this.needsUpdate=!1},{stats:S,invalidate:(U="invalidate")=>{g=!0,S.reason=U},get cache(){return x}}}function Um(e,t,n){if(!n.bbox||t.x<=0||!e.isPerspectiveCamera)return!1;let o=e.projectionMatrix.elements;if(!(o[0]>0&&o[5]>0)||o[1]||o[4])return!1;e.updateWorldMatrix(!0,!1);let s=e.matrixWorld.elements,c=s[0]/o[0],a=s[4]/o[5];if(!(-s[8]+c*o[8]+a*o[9]>Math.abs(c)+Math.abs(a)))return!1;let d=0;for(let A of n.uBranch.value)d=Math.max(d,A.length());let u=5+2*n.uTrunk.value.length()+4*d;return s[12]>n.bbox.max.x+u}var Wm={type:"change"},Pl={type:"start"},Om={type:"end"},Fc=new pi,qm=new vi,sx=Math.cos(70*Qt.DEG2RAD),Hc=class extends Xf{constructor(t,n){super(),this.object=t,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_r.ROTATE,MIDDLE:_r.DOLLY,RIGHT:_r.PAN},this.touches={ONE:Lr.ROTATE,TWO:Lr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return f.phi},this.getAzimuthalAngle=function(){return f.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(V){V.addEventListener("keydown",re),this._domElementKeyEvents=V},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",re),this._domElementKeyEvents=null},this.saveState=function(){o.target0.copy(o.target),o.position0.copy(o.object.position),o.zoom0=o.object.zoom},this.reset=function(){o.target.copy(o.target0),o.object.position.copy(o.position0),o.object.zoom=o.zoom0,o.object.updateProjectionMatrix(),o.dispatchEvent(Wm),o.update(),c=s.NONE},this.update=(function(){let V=new j,fe=new $t().setFromUnitVectors(t.up,new j(0,1,0)),be=fe.clone().invert(),Re=new j,Qe=new $t,tt=new j,Ge=2*Math.PI;return function(de=null){let He=o.object.position;V.copy(He).sub(o.target),V.applyQuaternion(fe),f.setFromVector3(V),o.autoRotate&&c===s.NONE&&R(C(de)),o.enableDamping?(f.theta+=d.theta*o.dampingFactor,f.phi+=d.phi*o.dampingFactor):(f.theta+=d.theta,f.phi+=d.phi);let Ne=o.minAzimuthAngle,ot=o.maxAzimuthAngle;isFinite(Ne)&&isFinite(ot)&&(Ne<-Math.PI?Ne+=Ge:Ne>Math.PI&&(Ne-=Ge),ot<-Math.PI?ot+=Ge:ot>Math.PI&&(ot-=Ge),Ne<=ot?f.theta=Math.max(Ne,Math.min(ot,f.theta)):f.theta=f.theta>(Ne+ot)/2?Math.max(Ne,f.theta):Math.min(ot,f.theta)),f.phi=Math.max(o.minPolarAngle,Math.min(o.maxPolarAngle,f.phi)),f.makeSafe(),o.enableDamping===!0?o.target.addScaledVector(A,o.dampingFactor):o.target.add(A),o.target.sub(o.cursor),o.target.clampLength(o.minTargetRadius,o.maxTargetRadius),o.target.add(o.cursor);let Oe=!1;if(o.zoomToCursor&&r||o.object.isOrthographicCamera)f.radius=D(f.radius);else{let mt=f.radius;f.radius=D(f.radius*u),Oe=mt!=f.radius}if(V.setFromSpherical(f),V.applyQuaternion(be),He.copy(o.target).add(V),o.object.lookAt(o.target),o.enableDamping===!0?(d.theta*=1-o.dampingFactor,d.phi*=1-o.dampingFactor,A.multiplyScalar(1-o.dampingFactor)):(d.set(0,0,0),A.set(0,0,0)),o.zoomToCursor&&r){let mt=null;if(o.object.isPerspectiveCamera){let ut=V.length();mt=D(ut*u);let Nt=ut-mt;o.object.position.addScaledVector(E,Nt),o.object.updateMatrixWorld(),Oe=!!Nt}else if(o.object.isOrthographicCamera){let ut=new j(b.x,b.y,0);ut.unproject(o.object);let Nt=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),o.object.updateProjectionMatrix(),Oe=Nt!==o.object.zoom;let At=new j(b.x,b.y,0);At.unproject(o.object),o.object.position.sub(At).add(ut),o.object.updateMatrixWorld(),mt=V.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),o.zoomToCursor=!1;mt!==null&&(this.screenSpacePanning?o.target.set(0,0,-1).transformDirection(o.object.matrix).multiplyScalar(mt).add(o.object.position):(Fc.origin.copy(o.object.position),Fc.direction.set(0,0,-1).transformDirection(o.object.matrix),Math.abs(o.object.up.dot(Fc.direction))<sx?t.lookAt(o.target):(qm.setFromNormalAndCoplanarPoint(o.object.up,o.target),Fc.intersectPlane(qm,o.target))))}else if(o.object.isOrthographicCamera){let mt=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),mt!==o.object.zoom&&(o.object.updateProjectionMatrix(),Oe=!0)}return u=1,r=!1,Oe||Re.distanceToSquared(o.object.position)>a||8*(1-Qe.dot(o.object.quaternion))>a||tt.distanceToSquared(o.target)>a?(o.dispatchEvent(Wm),Re.copy(o.object.position),Qe.copy(o.object.quaternion),tt.copy(o.target),!0):!1}})(),this.dispose=function(){o.domElement.removeEventListener("contextmenu",Se),o.domElement.removeEventListener("pointerdown",ue),o.domElement.removeEventListener("pointercancel",pe),o.domElement.removeEventListener("wheel",Fe),o.domElement.removeEventListener("pointermove",le),o.domElement.removeEventListener("pointerup",pe),o.domElement.getRootNode().removeEventListener("keydown",ie,{capture:!0}),o._domElementKeyEvents!==null&&(o._domElementKeyEvents.removeEventListener("keydown",re),o._domElementKeyEvents=null)};let o=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},c=s.NONE,a=1e-6,f=new h0,d=new h0,u=1,A=new j,i=new Le,l=new Le,m=new Le,h=new Le,x=new Le,g=new Le,w=new Le,B=new Le,v=new Le,E=new j,b=new Le,r=!1,p=[],y={},I=!1;function C(V){return V!==null?2*Math.PI/60*o.autoRotateSpeed*V:2*Math.PI/60/60*o.autoRotateSpeed}function Q(V){let fe=Math.abs(V*.01);return Math.pow(.95,o.zoomSpeed*fe)}function R(V){d.theta-=V}function T(V){d.phi-=V}let M=(function(){let V=new j;return function(be,Re){V.setFromMatrixColumn(Re,0),V.multiplyScalar(-be),A.add(V)}})(),S=(function(){let V=new j;return function(be,Re){o.screenSpacePanning===!0?V.setFromMatrixColumn(Re,1):(V.setFromMatrixColumn(Re,0),V.crossVectors(o.object.up,V)),V.multiplyScalar(be),A.add(V)}})(),k=(function(){let V=new j;return function(be,Re){let Qe=o.domElement;if(o.object.isPerspectiveCamera){let tt=o.object.position;V.copy(tt).sub(o.target);let Ge=V.length();Ge*=Math.tan(o.object.fov/2*Math.PI/180),M(2*be*Ge/Qe.clientHeight,o.object.matrix),S(2*Re*Ge/Qe.clientHeight,o.object.matrix)}else o.object.isOrthographicCamera?(M(be*(o.object.right-o.object.left)/o.object.zoom/Qe.clientWidth,o.object.matrix),S(Re*(o.object.top-o.object.bottom)/o.object.zoom/Qe.clientHeight,o.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),o.enablePan=!1)}})();function _(V){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u/=V:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function L(V){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u*=V:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function F(V,fe){if(!o.zoomToCursor)return;r=!0;let be=o.domElement.getBoundingClientRect(),Re=V-be.left,Qe=fe-be.top,tt=be.width,Ge=be.height;b.x=Re/tt*2-1,b.y=-(Qe/Ge)*2+1,E.set(b.x,b.y,1).unproject(o.object).sub(o.object.position).normalize()}function D(V){return Math.max(o.minDistance,Math.min(o.maxDistance,V))}function z(V){i.set(V.clientX,V.clientY)}function N(V){F(V.clientX,V.clientX),w.set(V.clientX,V.clientY)}function P(V){h.set(V.clientX,V.clientY)}function H(V){l.set(V.clientX,V.clientY),m.subVectors(l,i).multiplyScalar(o.rotateSpeed);let fe=o.domElement;R(2*Math.PI*m.x/fe.clientHeight),T(2*Math.PI*m.y/fe.clientHeight),i.copy(l),o.update()}function U(V){B.set(V.clientX,V.clientY),v.subVectors(B,w),v.y>0?_(Q(v.y)):v.y<0&&L(Q(v.y)),w.copy(B),o.update()}function G(V){x.set(V.clientX,V.clientY),g.subVectors(x,h).multiplyScalar(o.panSpeed),k(g.x,g.y),h.copy(x),o.update()}function W(V){F(V.clientX,V.clientY),V.deltaY<0?L(Q(V.deltaY)):V.deltaY>0&&_(Q(V.deltaY)),o.update()}function q(V){let fe=!1;switch(V.code){case o.keys.UP:V.ctrlKey||V.metaKey||V.shiftKey?T(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):k(0,o.keyPanSpeed),fe=!0;break;case o.keys.BOTTOM:V.ctrlKey||V.metaKey||V.shiftKey?T(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):k(0,-o.keyPanSpeed),fe=!0;break;case o.keys.LEFT:V.ctrlKey||V.metaKey||V.shiftKey?R(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):k(o.keyPanSpeed,0),fe=!0;break;case o.keys.RIGHT:V.ctrlKey||V.metaKey||V.shiftKey?R(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):k(-o.keyPanSpeed,0),fe=!0;break}fe&&(V.preventDefault(),o.update())}function K(V){if(p.length===1)i.set(V.pageX,V.pageY);else{let fe=Ae(V),be=.5*(V.pageX+fe.x),Re=.5*(V.pageY+fe.y);i.set(be,Re)}}function O(V){if(p.length===1)h.set(V.pageX,V.pageY);else{let fe=Ae(V),be=.5*(V.pageX+fe.x),Re=.5*(V.pageY+fe.y);h.set(be,Re)}}function X(V){let fe=Ae(V),be=V.pageX-fe.x,Re=V.pageY-fe.y,Qe=Math.sqrt(be*be+Re*Re);w.set(0,Qe)}function oe(V){o.enableZoom&&X(V),o.enablePan&&O(V)}function ee(V){o.enableZoom&&X(V),o.enableRotate&&K(V)}function ae(V){if(p.length==1)l.set(V.pageX,V.pageY);else{let be=Ae(V),Re=.5*(V.pageX+be.x),Qe=.5*(V.pageY+be.y);l.set(Re,Qe)}m.subVectors(l,i).multiplyScalar(o.rotateSpeed);let fe=o.domElement;R(2*Math.PI*m.x/fe.clientHeight),T(2*Math.PI*m.y/fe.clientHeight),i.copy(l)}function te(V){if(p.length===1)x.set(V.pageX,V.pageY);else{let fe=Ae(V),be=.5*(V.pageX+fe.x),Re=.5*(V.pageY+fe.y);x.set(be,Re)}g.subVectors(x,h).multiplyScalar(o.panSpeed),k(g.x,g.y),h.copy(x)}function $(V){let fe=Ae(V),be=V.pageX-fe.x,Re=V.pageY-fe.y,Qe=Math.sqrt(be*be+Re*Re);B.set(0,Qe),v.set(0,Math.pow(B.y/w.y,o.zoomSpeed)),_(v.y),w.copy(B);let tt=(V.pageX+fe.x)*.5,Ge=(V.pageY+fe.y)*.5;F(tt,Ge)}function Z(V){o.enableZoom&&$(V),o.enablePan&&te(V)}function me(V){o.enableZoom&&$(V),o.enableRotate&&ae(V)}function ue(V){o.enabled!==!1&&(p.length===0&&(o.domElement.setPointerCapture(V.pointerId),o.domElement.addEventListener("pointermove",le),o.domElement.addEventListener("pointerup",pe)),!ne(V)&&(Be(V),V.pointerType==="touch"?se(V):he(V)))}function le(V){o.enabled!==!1&&(V.pointerType==="touch"?Ce(V):Te(V))}function pe(V){switch(De(V),p.length){case 0:o.domElement.releasePointerCapture(V.pointerId),o.domElement.removeEventListener("pointermove",le),o.domElement.removeEventListener("pointerup",pe),o.dispatchEvent(Om),c=s.NONE;break;case 1:let fe=p[0],be=y[fe];se({pointerId:fe,pageX:be.x,pageY:be.y});break}}function he(V){let fe;switch(V.button){case 0:fe=o.mouseButtons.LEFT;break;case 1:fe=o.mouseButtons.MIDDLE;break;case 2:fe=o.mouseButtons.RIGHT;break;default:fe=-1}switch(fe){case _r.DOLLY:if(o.enableZoom===!1)return;N(V),c=s.DOLLY;break;case _r.ROTATE:if(V.ctrlKey||V.metaKey||V.shiftKey){if(o.enablePan===!1)return;P(V),c=s.PAN}else{if(o.enableRotate===!1)return;z(V),c=s.ROTATE}break;case _r.PAN:if(V.ctrlKey||V.metaKey||V.shiftKey){if(o.enableRotate===!1)return;z(V),c=s.ROTATE}else{if(o.enablePan===!1)return;P(V),c=s.PAN}break;default:c=s.NONE}c!==s.NONE&&o.dispatchEvent(Pl)}function Te(V){switch(c){case s.ROTATE:if(o.enableRotate===!1)return;H(V);break;case s.DOLLY:if(o.enableZoom===!1)return;U(V);break;case s.PAN:if(o.enablePan===!1)return;G(V);break}}function Fe(V){o.enabled===!1||o.enableZoom===!1||c!==s.NONE||(V.preventDefault(),o.dispatchEvent(Pl),W(ke(V)),o.dispatchEvent(Om))}function ke(V){let fe=V.deltaMode,be={clientX:V.clientX,clientY:V.clientY,deltaY:V.deltaY};switch(fe){case 1:be.deltaY*=16;break;case 2:be.deltaY*=100;break}return V.ctrlKey&&!I&&(be.deltaY*=10),be}function ie(V){V.key==="Control"&&(I=!0,o.domElement.getRootNode().addEventListener("keyup",ge,{passive:!0,capture:!0}))}function ge(V){V.key==="Control"&&(I=!1,o.domElement.getRootNode().removeEventListener("keyup",ge,{passive:!0,capture:!0}))}function re(V){o.enabled===!1||o.enablePan===!1||q(V)}function se(V){switch(ve(V),p.length){case 1:switch(o.touches.ONE){case Lr.ROTATE:if(o.enableRotate===!1)return;K(V),c=s.TOUCH_ROTATE;break;case Lr.PAN:if(o.enablePan===!1)return;O(V),c=s.TOUCH_PAN;break;default:c=s.NONE}break;case 2:switch(o.touches.TWO){case Lr.DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;oe(V),c=s.TOUCH_DOLLY_PAN;break;case Lr.DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;ee(V),c=s.TOUCH_DOLLY_ROTATE;break;default:c=s.NONE}break;default:c=s.NONE}c!==s.NONE&&o.dispatchEvent(Pl)}function Ce(V){switch(ve(V),c){case s.TOUCH_ROTATE:if(o.enableRotate===!1)return;ae(V),o.update();break;case s.TOUCH_PAN:if(o.enablePan===!1)return;te(V),o.update();break;case s.TOUCH_DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;Z(V),o.update();break;case s.TOUCH_DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;me(V),o.update();break;default:c=s.NONE}}function Se(V){o.enabled!==!1&&V.preventDefault()}function Be(V){p.push(V.pointerId)}function De(V){delete y[V.pointerId];for(let fe=0;fe<p.length;fe++)if(p[fe]==V.pointerId){p.splice(fe,1);return}}function ne(V){for(let fe=0;fe<p.length;fe++)if(p[fe]==V.pointerId)return!0;return!1}function ve(V){let fe=y[V.pointerId];fe===void 0&&(fe=new Le,y[V.pointerId]=fe),fe.set(V.pageX,V.pageY)}function Ae(V){let fe=V.pointerId===p[0]?p[1]:p[0];return y[fe]}o.domElement.addEventListener("contextmenu",Se),o.domElement.addEventListener("pointerdown",ue),o.domElement.addEventListener("pointercancel",pe),o.domElement.addEventListener("wheel",Fe,{passive:!1}),o.domElement.getRootNode().addEventListener("keydown",ie,{passive:!0,capture:!0}),this.update()}};var ix=18/36;function Nc(e){return 2*Math.atan(ix/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(Nc(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Gl=-.135;function cx(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(Gl+t*(-.2068-Gl))*n}var Vm=.122,DE={w:3840,h:1600,ax:3840*(.5-Gl),ay:1600*(.5+Vm)};function Km({canvas:e}){let t=new gi(Nc(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:Vm};function o(){t.setViewOffset(innerWidth,innerHeight,cx(innerWidth/innerHeight)*innerWidth,-n.shift*innerHeight,innerWidth,innerHeight)}o();let s=new j(3,4.45,120),c=new j(8,4.45,0);t.position.copy(s);let a=new Hc(t,e);a.target.copy(c),a.enableDamping=!0,a.dampingFactor=.06,a.minDistance=6,a.maxDistance=320,a.maxPolarAngle=Math.PI*.495;let f=null,d=()=>{};function u(x){f=x.FLY,d=()=>x.syncFromCamera()}function A(x,g,w,B,v,E){return t.position.set(x,g,w),t.lookAt(B,v,E),d(),{eye:t.position.toArray(),yaw:f.yaw,pitch:f.pitch}}function i(x){if(f.on=x==="fly",f.on)a.update(),d(),a.enabled=!1;else{let w=new j;t.getWorldDirection(w),a.target.copy(t.position).addScaledVector(w,60),t.rotation.z=0,t.fov=f.fov0,o(),a.enabled=!0,a.update()}let g=document.getElementById("c-cam");g&&g.value!==x&&(g.value=x)}function l(){a.enabled=!1,t.position.copy(s),a.target.copy(c),t.up.set(0,1,0),t.lookAt(c),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=f.fov0=Nc(t.aspect),o(),t.updateProjectionMatrix(),f.on=!0,d();let x=document.getElementById("c-cam");x&&(x.value="fly")}let m=1.33;function h(){l(),t.position.lerpVectors(c,s,m),a.target.copy(c)}return{camera:t,controls:a,heroFov:Nc,HORIZON:n,applyHorizon:o,HERO_POS:s,HERO_TARGET:c,DEFAULT_PULLBACK:m,LOOKAT:A,setCamMode:i,restoreHero:l,restoreDefault:h,bindFly:u}}var vo=.008333333333333333,lx=vo*vo,Ul=Math.exp(-.7*vo),fx=28,Pc=class{constructor({nx:t,ny:n,positions:o,pins:s}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let u of s)this.inv[u]=0;this.pins=s;let c=[];this.accumulator=0,this.time=0;let a=(u,A,i)=>{let l=Math.hypot(...[0,1,2].map(m=>o[u*3+m]-o[A*3+m]));c.push({a:u,b:A,length:l,compliance:i})};for(let u=0;u<n;u++)for(let A=0;A<t;A++){let i=u*t+A;A+1<t&&a(i,i+1,1e-8),u+1<n&&a(i,i+t,1e-8),A+1<t&&u+1<n&&(a(i,i+t+1,5e-8),a(i+1,i+t,5e-8)),A+2<t&&a(i,i+2,2e-4),u+2<n&&a(i,i+2*t,2e-4)}let f=c.filter(u=>this.inv[u.a]+this.inv[u.b]>0),d=f.length;this.ends=new Int32Array(d*2),this.length=new Float64Array(d),this.alpha=new Float64Array(d),this.lambda=new Float64Array(d),this.share=new Float64Array(d),this.give=new Float64Array(d*2),f.forEach((u,A)=>{this.give[A*2]=this.inv[u.a],this.give[A*2+1]=this.inv[u.b],this.ends[A*2]=u.a*3,this.ends[A*2+1]=u.b*3,this.length[A]=u.length,this.alpha[A]=u.compliance/lx,this.share[A]=1/(this.inv[u.a]+this.inv[u.b]+this.alpha[A])}),this.taut=c.filter(u=>u.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let u=0;u<this.inv.length;u++){let A=s[0],i=1/0;for(let l of s){let m=Math.hypot(...[0,1,2].map(h=>o[u*3+h]-o[l*3+h]));m<i&&(i=m,A=l)}this.tetherPin[u]=A*3,this.tetherLength[u]=i*1.015}}step(t,n,o=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=vo;)this.substep(n,o),this.accumulator-=vo}substep(t,n){let{x:o,previous:s,velocity:c,inv:a,rest:f,nx:d,ny:u}=this,A=a.length;s.set(o),this.time+=vo;let i=this.time*2.6,l=this.time*4.3;for(let r=0,p=0,y=0;r<A;r++,++y===d&&(y=0,p++)){let I=r*3;if(!a[r]){o[I]=f[I],o[I+1]=f[I+1],o[I+2]=f[I+2],c[I]=c[I+1]=c[I+2]=0;continue}let C=y>0?I-3:I,Q=y+1<d?I+3:I,R=p>0?I-3*d:I,T=p+1<u?I+3*d:I,M=s[Q]-s[C],S=s[Q+1]-s[C+1],k=s[Q+2]-s[C+2],_=s[T]-s[R],L=s[T+1]-s[R+1],F=s[T+2]-s[R+2],D=S*F-k*L,z=k*_-M*F,N=M*L-S*_,P=Math.sqrt(D*D+z*z+N*N)||1;D/=P,z/=P,N/=P;let H=t(s[I],s[I+1],s[I+2]),U=H[0],G=H[1],W=U-c[I],q=-c[I+1],K=G-c[I+2],O=W*D+q*z+K*N,X=Math.sqrt(U*U+G*G),oe=Math.max(0,Math.min(1,(3.5-X)/1.5)),ee=1+3*oe*oe*(3-2*oe),ae=f[I]*.72+f[I+2]*.61,te=oe*Math.min(1.3,X*1.35)*(.72*Math.sin(i+ae+f[I+1]*.65)+.28*Math.sin(l+ae*1.7-f[I+1]*1.2)),$=O+te,Z=Math.max(-28,Math.min(28,1.05*ee*$*Math.abs($))),me=(.06+.18*Math.min(10,Math.sqrt(W*W+q*q+K*K)))*(1+1.8*oe);c[I]=(c[I]+(Z*D+me*(W-O*D))*vo)*Ul,c[I+1]=(c[I+1]+(Z*z+me*(q-O*z)-9.81)*vo)*Ul,c[I+2]=(c[I+2]+(Z*N+me*(K-O*N))*vo)*Ul,o[I]+=c[I]*vo,o[I+1]+=c[I+1]*vo,o[I+2]+=c[I+2]*vo}let{ends:m,give:h,length:x,alpha:g,lambda:w,share:B,tetherPin:v,tetherLength:E}=this,b=x.length;w.fill(0);for(let r=0;r<fx;r++){for(let p=0;p<b;p++){let y=m[p*2],I=m[p*2+1],C=o[I]-o[y],Q=o[I+1]-o[y+1],R=o[I+2]-o[y+2],T=Math.sqrt(C*C+Q*Q+R*R)||1e-9,M=(x[p]-T-g[p]*w[p])*B[p];w[p]+=M;let S=M/T,k=h[p*2]*S,_=h[p*2+1]*S;o[y]-=k*C,o[y+1]-=k*Q,o[y+2]-=k*R,o[I]+=_*C,o[I+1]+=_*Q,o[I+2]+=_*R}for(let p=0;p<A;p++)if(a[p]){let y=p*3,I=v[p],C=E[p],Q=o[y]-f[I],R=o[y+1]-f[I+1],T=o[y+2]-f[I+2],M=Q*Q+R*R+T*T;if(M>C*C){let S=C/Math.sqrt(M);o[y]=f[I]+Q*S,o[y+1]=f[I+1]+R*S,o[y+2]=f[I+2]+T*S}o[y+1]<n&&(o[y+1]=n)}}for(let r=0;r<A;r++)if(a[r]){let p=r*3;c[p]=(o[p]-s[p])/vo,c[p+1]=(o[p+1]-s[p+1])/vo,c[p+2]=(o[p+2]-s[p+2])/vo}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function Ax(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),s=new Int32Array(4*o.length),c=new Float64Array(s.length),a=new Float64Array(o.length);for(let f=0;f<o.length;f++){let d=n[f];o[f]=d.id,a[f]=d.blend,s.set(d.keys,f*4),c.set(d.weights,f*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:s,weights:c,blend:a}})}var ux=1/30;function Ym(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let s=this.bind(o);for(;!s.next().done;);},async prepare(o,s){let c=this.bind(o),a=performance.now();for(;!c.next().done;)performance.now()-a<4||(await s(),a=performance.now())},*bind(o){let s=o.geometry,c=s.attributes.position,a=Float32Array.from(c.array),f=c.count;o.updateWorldMatrix(!0,!1);for(let S=0;S<f;S++)a[S*3+1]=-c.getZ(S),a[S*3+2]=c.getY(S);let d=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),u=new e.Vector3(1,0,0).transformDirection(d),A=new e.Vector3(u.z,0,-u.x),i=S=>.208+.12*S*S,l=new Uint8Array(f),m=Int32Array.from({length:f},(S,k)=>k),h=S=>{for(;m[S]!==S;)m[S]=m[m[S]],S=m[S];return S},x=(S,k)=>{l[S]&&l[k]&&(m[h(S)]=h(k))},g=new Map;for(let S=0;S<f;S++){S%2048||(yield);let k=a[S*3],_=a[S*3+2];if(l[S]=Math.abs(k)<.858&&_<i(k)-.012,!l[S])continue;let L=k>.704?1:0,F=Math.round(k*1e4),D=Math.round(a[S*3+1]*1e4),z=Math.round(_*1e4),N=Math.abs(F)<5e4&&Math.abs(D)<5e4&&Math.abs(z)<5e4?(((F+5e4)*100001+(D+5e4))*100001+(z+5e4))*2+L:`${F},${D},${z},${L}`;g.has(N)?x(S,g.get(N)):g.set(N,S)}let w=s.index?.array||Uint32Array.from({length:f},(S,k)=>k);for(let S=0;S<w.length;S+=3)for(let k=0;k<3;k++){!k&&!(S%6144)&&(yield);let _=w[S+k],L=w[S+(k+1)%3];a[_*3]>.704==a[L*3]>.704&&x(_,L)}let B=new Map;for(let S=0;S<f;S++){if(S%4096||(yield),!l[S])continue;let k=h(S);B.has(k)||B.set(k,[]),B.get(k).push(S)}let v=[...B.values()].filter(S=>S.length>150),E=.004,b=.003,r=new Map,p=new Uint8Array(f),y=(S,k,_)=>Math.abs(S)<5e4&&Math.abs(k)<5e4&&Math.abs(_)<5e4?((S+5e4)*100001+(k+5e4))*100001+(_+5e4):`${S},${k},${_}`,I=0;for(let S=0;S<v.length;S++)for(let k of v[S]){I++%1024||(yield),p[k]=1;let _=y(Math.floor(a[k*3]/E),Math.floor(a[k*3+1]/E),Math.floor(a[k*3+2]/E));r.has(_)||r.set(_,[]),r.get(_).push({id:k,garment:S})}for(let S=0;S<f;S++)if(l[S]&&!p[S]){I++%384||(yield);let k=a[S*3],_=a[S*3+1],L=a[S*3+2],F=Math.floor(k/E),D=Math.floor(_/E),z=Math.floor(L/E),N=-1,P=b*b;for(let H=-1;H<=1;H++)for(let U=-1;U<=1;U++)for(let G=-1;G<=1;G++)for(let W of r.get(y(F+H,D+U,z+G))||[]){let q=W.id*3,K=k-a[q],O=_-a[q+1],X=L-a[q+2],oe=K*K+O*O+X*X;oe<P&&(P=oe,N=W.garment)}N>=0&&v[N].push(S)}yield,rl(o),s.computeBoundingSphere(),o.boundingSphere=s.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let C=new Int8Array(f).fill(-1);v.forEach((S,k)=>{for(let _ of S)C[_]=k});let Q=this.line=i1(s,S=>C[S]>=0);s.index&&s.setIndex(Q.thin(s.index)),this.position=s.attributes.position,this.normal=s.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let R=[];for(let S of v){let k=1/0,_=-1/0,L=1/0;for(let W of S)k=Math.min(k,a[W*3]),_=Math.max(_,a[W*3]),L=Math.min(L,a[W*3+2]);let F=d.getMaxScaleOnAxis(),D=(_-k)*F,z=Math.max(5,Math.ceil(D/.09)+1),N=Math.max(5,Math.ceil((i((k+_)/2)-L)*F/.09)+1),P=[],H=new e.Vector3;for(let W=0;W<N;W++)for(let q=0;q<z;q++){let K=k+(_-k)*q/(z-1),O=W/(N-1);H.set(K,0,i(K)+(L-i(K))*O).applyMatrix4(d),P.push(...H.toArray())}let U=new Pc({nx:z,ny:N,positions:P,pins:[0,z-1]}),G=[];for(let W of S){I++%1024||(yield);let q=a[W*3],K=a[W*3+2],O=Math.max(0,Math.min(z-1.00001,(q-k)/(_-k)*(z-1))),X=Math.max(0,Math.min(N-1.00001,(i(q)-K)/(i(q)-L)*(N-1))),oe=Math.floor(O),ee=Math.floor(X),ae=O-oe,te=X-ee,$=[ee*z+oe,ee*z+oe+1,(ee+1)*z+oe,(ee+1)*z+oe+1],Z=[(1-ae)*(1-te),ae*(1-te),(1-ae)*te,ae*te],me=(i(q)-K)*F,ue=Math.min(1,Math.max(0,(me-.03)/.09));G.push({id:W,keys:$,weights:Z,blend:ue})}this.garments.push({patch:U,binding:G,normal:A}),R.push({ids:S,w:(_-k)*F,x:(k+_)/2,at:W=>[(a[W*3]-k)*F,(i(a[W*3])-a[W*3+2])*F]})}yield;let T=o1(f,R.sort((S,k)=>S.x-k.x),s.index?.array),M=R.map(S=>{let k=Math.ceil(S.w*100)+1,_=new Float64Array(k),L=new Uint16Array(k);for(let F of S.ids)if(T[F*4+1]<900){let z=Math.min(k-1,Math.floor(T[F*4]/100));_[z]+=T[F*4+2],L[z]++}return F=>{let D=F*100-.5,z=Math.floor(D),N=P=>{for(let H=0;H<9;H++)for(let U of[P-H,P+H])if(U>=0&&U<k&&L[U])return _[U]/L[U];return 0};return N(z)+(N(z+1)-N(z))*(D-z)}});for(let S of Q.strays){let k=-1,_=null,L=.1;R.forEach((F,D)=>{let z=F.at(S),N=Math.max(-z[0],z[0]-F.w,0);(N<L||N===L&&k>=0&&F.w<R[k].w)&&(L=N,k=D,_=[Math.min(F.w,Math.max(0,z[0])),Math.max(0,z[1])])}),k>=0&&(T[S*4]=_[0]*1e4,T[S*4+1]=_[1]*1e4,T[S*4+2]=M[k](_[0]),T[S*4+3]=k+2)}s.setAttribute("aCloth",new e.BufferAttribute(T,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((S,k)=>S+k.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let s;try{s=new Worker(o.url,{type:"module"})}catch(A){console.warn("cloth worker unavailable, solving on the main thread",A);return}let c=this.mesh.geometry,a=c.index?Int32Array.from(c.index.array):Int32Array.from({length:this.position.count},(A,i)=>i);s.onmessage=A=>{let i=A.data;if(i.type==="ready"){this.affected=i.affected,this.normal.array.set(i.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(i.type==="result"){let l=new Float32Array(i.data),m=this.affected.length*6;if(!this.to)this.from=new Float32Array(m),this.to=new Float32Array(m),this.from.set(l);else{let g=this.from,w=this.to,B=this.alpha;for(let v=0;v<m;v++)g[v]+=(w[v]-g[v])*B}let h=performance.now(),x=this.lastResultAt?(h-this.lastResultAt)/1e3:0;this.lastResultAt=h,this.to.set(l),this.alpha=0,this.blendDt=Math.max(i.dt||0,Math.min(x,.25),.001),this.buffer=i.data,this.inFlight=!1,this.lastMaxStretch=i.maxStretch}},s.onerror=A=>{console.warn("cloth worker failed, solving on the main thread",A.message||A),this.worker=null,this.workerReady=!1,this.inFlight=!1};let f=Float32Array.from(this.rest),d=Ax(this),u=[a.buffer,f.buffer];for(let A of d)u.push(A.keys.buffer,A.weights.buffer,A.blend.buffer,A.ids.buffer);s.postMessage({type:"init",rest:f,index:a,garments:d,dir:o.dir,top:o.top},u),this.worker=s,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+o,ux);let a=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(a&&this.ran>8)){let[f,d]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:f,adv:d,buffer:u},u?[u]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),a)return;let f=this.from,d=this.to,u=this.alpha,A=this.position.array,i=this.normal.array,l=this.affected;for(let m=0;m<l.length;m++){let h=l[m]*3,x=m*6;A[h]=f[x]+(d[x]-f[x])*u,A[h+1]=f[x+1]+(d[x+1]-f[x+1])*u,A[h+2]=f[x+2]+(d[x+2]-f[x+2])*u;let g=f[x+3]+(d[x+3]-f[x+3])*u,w=f[x+4]+(d[x+4]-f[x+4])*u,B=f[x+5]+(d[x+5]-f[x+5])*u,v=Math.sqrt(g*g+w*w+B*B)||1;i[h]=g/v,i[h+1]=w/v,i[h+2]=B/v}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let s=this.position.array,c=this.normal.array;for(let{patch:a,binding:f}of this.garments){a.step(o,t);for(let{id:d,keys:u,weights:A,blend:i}of f)for(let l=0;l<3;l++){let m=0;for(let h=0;h<4;h++)m+=(a.x[u[h]*3+l]-a.rest[u[h]*3+l])*A[h];s[d*3+l]=this.rest[d*3+l]+m*i,c[d*3+l]=this.restNormal[d*3+l]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals()}}}function jm({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let s={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new j(.9207,.3903,0)}},c=e;function a(w,B){let v=Math.sin(w*127.1+B*311.7)*43758.5453;return v-Math.floor(v)}let f=new Float64Array(256*6).fill(NaN);function d(w,B,v){f[w]=B,f[w+1]=v,f[w+2]=a(B,v),f[w+3]=a(B+1,v),f[w+4]=a(B,v+1),f[w+5]=a(B+1,v+1)}function u(w,B){let v=Math.floor(w),E=Math.floor(B),b=w-v,r=B-E;b=b*b*(3-2*b),r=r*r*(3-2*r);let p=((E&15)*16+(v&15))*6;(f[p]!==v||f[p+1]!==E)&&d(p,v,E);let y=f[p+2],I=f[p+3],C=f[p+4],Q=f[p+5];return(y*(1-b)+I*b)*(1-r)+(C*(1-b)+Q*b)*r}let A=Zf.toHalfFloat;function i(){let w=0,B=0;for(;w===0;)w=Math.random();for(;B===0;)B=Math.random();return Math.sqrt(-2*Math.log(w))*Math.cos(2*Math.PI*B)}let l={x:NaN,y:NaN,z:NaN},m={dir:new Le(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(w){let v=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*w+v*Math.sqrt(w)*i(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*w,s.spd.value=this.U,s.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(w,B,v,E){return l.x=w,l.y=B,l.z=v,this.atPoint(l,E)},atPoint({x:w,y:B,z:v},E){let b=this.dir,r=w*b.x+v*b.y-this.adv,p=-w*b.y+v*b.x,y=u(r*.04,p*.1),I=u(r*.17+7.3,p*.24-3.1),C=.45+1*y+.35*(I-.5),Q=.55+.45*Math.min(Math.max((B-c+.4)/5,0),1),R=this.U*C*Q,T=(I-.5)*.45,M=Math.cos(T),S=Math.sin(T);return E.x=R*(b.x*M-b.y*S),E.y=R*(b.x*S+b.y*M),E}},h={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,tmp:new Le,uMin:{value:new Le},uSize:{value:new Le(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(w){this.box=w;let B=this.W*this.H;this.d=new Float32Array(B*2),this.v=new Float32Array(B*2),this.w0=new Float32Array(B);for(let v=0;v<this.H;v++)for(let E=0;E<this.W;E++)this.w0[v*this.W+E]=2*Math.PI*(1.15+.09*(u(E*.11,v*.13)-.5));this.data=new Uint16Array(B*4),this.tex=new Vo(this.data,this.W,this.H,ko,Zo),this.tex.minFilter=this.tex.magFilter=Ut,this.tex.wrapS=this.tex.wrapT=Hn,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(w.min.x,w.min.z),this.uSize.value.set(w.max.x-w.min.x,w.max.z-w.min.z)},step(w){if(!this.box)return;let{W:B,H:v,d:E,v:b,w0:r,data:p,tmp:y}=this,I=this.uSize.value.x/B,C=this.uSize.value.y/v,Q=this.uMin.value.x,R=this.uMin.value.y,T=.38,M=.7,S=.16,k=3;l.y=c+.4;for(let _=0;_<v;_++){l.z=R+(_+.5)*C;for(let L=0;L<B;L++){let F=_*B+L,D=F*2;l.x=Q+(L+.5)*I,m.atPoint(l,y);let z=Math.sqrt(y.x*y.x+y.y*y.y),N=r[F],P=L>0?D-2:D,H=L<B-1?D+2:D,U=_>0?D-2*B:D,G=_<v-1?D+2*B:D,W=E[P]+E[H]+E[U]+E[G]-4*E[D],q=E[P+1]+E[H+1]+E[U+1]+E[G+1]-4*E[D+1],K=M*z*y.x-N*N*E[D]-2*T*N*b[D]+k*W,O=M*z*y.y-N*N*E[D+1]-2*T*N*b[D+1]+k*q;b[D]+=K*w,b[D+1]+=O*w,E[D]+=b[D]*w,E[D+1]+=b[D+1]*w;let X=Math.sqrt(E[D]*E[D]+E[D+1]*E[D+1]);X>S&&(E[D]*=S/X,E[D+1]*=S/X),p[F*4]=A(E[D]),p[F*4+1]=A(E[D+1]),p[F*4+2]=A(z)}}this.tex.needsUpdate=!0}},x=new Le,g=Ym(Je,(w,B,v)=>(m.at(w,B,v,x),[x.x,x.y]),n?null:{url:t,dir:m.dir.toArray(),top:c,state:()=>[m.U,m.adv]});return{WIND:s,Wind:m,Grass:h,Cloth:g}}function Jm({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),s=n&&n.querySelector(".pct"),c=-1,a=0,f=0,d=0,u="loading",A=m=>{if(!Number.isFinite(m))return;a=Math.max(a,Math.min(1,m));let h=a===1?100:Math.min(99,Math.round(a*100));h!==c&&(c=h,n?.report?.(h),o&&(o.style.transform="scaleX("+h/100+")"),s&&(s.textContent=h+"%"),n&&n.setAttribute("aria-valuenow",String(h)))},i=m=>{Number.isFinite(m)&&(f=Math.max(f,m),A(f))},l=m=>{clearInterval(d),d=setInterval(()=>{if(a>=m-5e-4){clearInterval(d);return}A(Math.max(f,a+(m-a)*.08))},120)};return A(.02),e(m=>{if(m.type==="progress"&&m.total)i(.02+.43*Math.min(1,m.loaded/m.total));else if(m.type==="stage"){let h={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[m.stage];h&&typeof m.frac=="number"?(clearInterval(d),i(h[0]+(h[1]-h[0])*Math.min(1,m.frac))):h&&(i(h[0]),l(m.stage==="warming"?.855:h[1]))}else m.type==="ready"&&(clearInterval(d),i(1))}),addEventListener("message",m=>{m.origin!==location.origin||m.source!==window.parent||!m.data||u==="done"||m.data.isola==="progress"&&typeof m.data.f=="number"&&i(Math.min(.99,m.data.f))}),{ready(){u!=="done"&&(u="done",clearInterval(d),t())},get state(){return u}}}var dx=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),Xm=e=>Math.atan2(Math.sin(e),Math.cos(e)),$m=1.9;function Zm({camera:e,canvas:t,FLY:n,moving:o,groundY:s,trunk:c,onChange:a,enabled:f}){let d={eye:.62,yawOff:null,pitch:.035},u=()=>{if(d.yawOff!==null)return d.yawOff;let z=Math.min(1,Math.max(0,(innerWidth/innerHeight-1)/1.4));return-2.65+.3*z*z*(3-2*z)},A=null,i=[],l="free",m=null,h=new pA,x=new Le,g=new j;function w(z){z.updateWorldMatrix(!0,!1);let N=z.geometry;N.boundingBox||N.computeBoundingBox();let P=N.boundingBox.clone(),H=N.attributes.position,U=-1/0,G=new j,W=(P.max.x-P.min.x)*.2,q=(P.min.z+P.max.z)/2;if(H&&H.array)for(let oe=0;oe<H.count;oe++)G.fromBufferAttribute(H,oe),Math.abs(G.x)<W&&G.z>q&&G.y>U&&(U=G.y);Number.isFinite(U)||(U=P.min.y+(P.max.y-P.min.y)*.4);let K=z.matrixWorld.clone(),O=new j(0,U,q+(P.max.z-q)*.15).applyMatrix4(K),X=new j().setFromMatrixColumn(K,2);X.y=0,X.normalize(),A={mat:K,inv:K.clone().invert(),bb:P,seat:O,fwd:X}}function B(z,N=0){z.updateWorldMatrix(!0,!1);let P=z.geometry;P.boundingBox||P.computeBoundingBox();let H=P.boundingBox.clone();N&&H.expandByScalar(-N),i.push({inv:z.matrixWorld.clone().invert(),bb:H})}let v=new j,E=new j,b=new pt,r=new pi,p=new j;function y(z,N,P,H,U){if(v.copy(P.origin).applyMatrix4(z),E.copy(P.direction).transformDirection(z),b.copy(N),H){let G=new j().setFromMatrixColumn(U,0).length(),W=new j().setFromMatrixColumn(U,1).length(),q=new j().setFromMatrixColumn(U,2).length();b.min.x-=H/G,b.max.x+=H/G,b.min.y-=H/W,b.max.y+=H/W,b.min.z-=H/q,b.max.z+=H/q}return r.set(v,E),r.intersectBox(b,p)?p.applyMatrix4(z.clone().invert()).distanceTo(P.origin):1/0}function I(z,N,P){if(!A||!f())return!1;let H=t.getBoundingClientRect();x.set((z-H.left)/H.width*2-1,-((N-H.top)/H.height)*2+1),e.updateMatrixWorld(),h.setFromCamera(x,e);let U=h.ray,G=A.seat.distanceTo(U.origin),W=H.height/2/Math.tan(e.fov*Math.PI/360),q=Math.max(.05,(P?14:4)*G/W),K=y(A.inv,A.bb,U,q,A.mat);if(!Number.isFinite(K))return!1;for(let O of i)if(y(O.inv,O.bb,U,0,null)<K-.3)return!1;if(c()){let O=c(),X=U.origin.x-O.x,oe=U.origin.z-O.z,ee=U.direction.x,ae=U.direction.z,te=ee*ee+ae*ae,$=2*(X*ee+oe*ae),Z=X*X+oe*oe-.6*.6,me=$*$-4*te*Z;if(te>1e-9&&me>0){let ue=(-$-Math.sqrt(me))/(2*te);if(ue>0&&ue<K-.3&&U.origin.y+U.direction.y*ue<O.top)return!1}}return!0}function C(){return{pos:A.seat.clone().add(g.set(0,d.eye,0)),yaw:Xm(Math.atan2(-A.fwd.x,-A.fwd.z)+u()),pitch:d.pitch}}function Q(){let z=g.set(-Math.sin(n.yaw),0,-Math.cos(n.yaw)),N=A.seat.clone().applyMatrix4(A.inv),P=z.clone().transformDirection(A.inv),H=new j;A.mat.decompose(new j,new $t,H);let U=1/0;for(let q of["x","z"])Math.abs(P[q])>1e-6&&(U=Math.min(U,((P[q]>0?A.bb.max[q]+$m/H[q]:A.bb.min[q]-$m/H[q])-N[q])/P[q]));let G=N.addScaledVector(P,U).applyMatrix4(A.mat).addScaledVector(z,.35),W=c();if(W){let q=G.x-W.x,K=G.z-W.z,O=Math.hypot(q,K);if(O<W.r+.2){let X=(W.r+.2)/Math.max(O,.001);G.x=W.x+q*X,G.z=W.z+K*X}}return G.y=Math.max(1.2,s(G.x,G.z)+1.8),{pos:G,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}function R(z,N,P){m={from:{pos:e.position.clone(),yaw:n.yaw,pitch:n.pitch},to:z,t:0,T:N,next:P,lift:P==="seated"?Math.min(3,e.position.distanceTo(z.pos)*.06):0}}function T(z){if(!A||l==="in"||l==="seated")return;let N=C(),P=e.position.distanceTo(N.pos);l="in",a(!0),R(N,z?0:Math.min(4.2,1.5+P/45),"seated"),z&&S(0)}function M(){l!=="seated"&&l!=="in"||(l="out",a(!1),R(Q(),1,"free"))}function S(z){if(l!=="free"){if((l==="seated"||l==="in")&&o()&&M(),n.vel.set(0,0,0),m){m.t+=z;let N=m.T>0?dx(m.t/m.T):1,P=m.from,H=m.to;e.position.lerpVectors(P.pos,H.pos,N),e.position.y+=m.lift*Math.sin(Math.PI*N),n.yaw=P.yaw+Xm(H.yaw-P.yaw)*N,n.pitch=P.pitch+(H.pitch-P.pitch)*N,n.lookX=n.lookY=0,e.rotation.set(n.pitch,n.yaw,0,"YXZ"),N>=1&&(l=m.next,m=null);return}l==="seated"&&(e.position.copy(C().pos),n.pitch=Math.max(-.2,Math.min(.55,n.pitch)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let k=null,_=0,L=0,F=!1;t.addEventListener("pointerdown",z=>{z.isPrimary&&z.button===0&&(k={id:z.pointerId,x:z.clientX,y:z.clientY,t:performance.now()})}),addEventListener("pointerup",z=>{let N=k;if(k=null,!N||z.pointerId!==N.id)return;let P=z.pointerType!=="mouse",H=P?12:6;Math.hypot(z.clientX-N.x,z.clientY-N.y)>H||performance.now()-N.t>600||l==="free"&&I(z.clientX,z.clientY,P)&&T(!1)}),t.addEventListener("pointermove",z=>{if(z.pointerType!=="mouse"||z.buttons){F&&D(!1);return}let N=z.clientX,P=z.clientY,H=()=>{_=performance.now(),D(l==="free"&&I(N,P,!1))};clearTimeout(L),performance.now()-_>60?H():L=setTimeout(H,60)}),t.addEventListener("pointerleave",()=>D(!1));function D(z){z!==F&&(F=z,document.body.classList.toggle("over-bench",z))}return{addBench:w,addOccluder:B,tick:S,sit:T,stand:M,holds:()=>l!=="free",release(){l!=="free"&&(l="free",m=null,a(!1))},get state(){return l},get info(){return A&&{seat:A.seat.toArray(),fwd:A.fwd.toArray(),ground:s(A.seat.x,A.seat.z)}},LOOK:d}}function ep(e,t){let n=e.matrixWorld.clone().invert(),o=new nt,s=Mi(n),c=new To,a=new pt,f=new j,d=new j,u=[],A=new WeakMap;function i(g){if(!g.isPerspectiveCamera||g.isArrayCamera||!e.visible)return 0;g.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,g.matrixWorld),f.setFromMatrixPosition(o);let w=f.z>t.z[1]?1:f.z<t.z[0]?-1:0;if(!w||f.y<.2||f.y>3.2)return 0;let B=t.z[w>0?1:0];if(Math.abs(f.z-B)>5)return 0;o.multiply(g.projectionMatrixInverse);for(let v=0;v<4;v++)if(d.set(v&1?1:-1,v&2?1:-1,-1).applyMatrix4(o),(d.z-B)*w<.1||(d.sub(f),d.z*w>=0)||(d.multiplyScalar((B-.4*w-f.z)/d.z).add(f),!(d.x>t.x[0]+.6&&d.x<t.x[1]-.6&&d.y>-.35&&d.y<3.3)))return 0;return w}function l(g){g?.visible&&(g.visible=!1,u.push(g))}function m(g,w){if(!g.visible||g.castShadow||!g.geometry.boundingBox)return;let B=A.get(g);B||(g.updateWorldMatrix(!0,!1),B=g.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,g.matrixWorld)),A.set(g,B)),(w>0?B.max.z<t.z[1]-1.5:B.min.z>t.z[0]+1.5)&&l(g)}function h(g,w,B,v,E){let b=i(g);if(b){if(l(w),E){o.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse).multiply(e.matrixWorld),c.setFromProjectionMatrix(o);let r=t.z[b>0?1:0],p=(y,I)=>{!y.visible||!y.geometry.boundingBox||(a.copy(s.local(y,I)),b>0?a.min.z=Math.max(a.min.z,r-.45):a.max.z=Math.min(a.max.z,r+.45),(a.isEmpty()||!c.intersectsBox(a))&&s.omit(y))};for(let{mesh:y,drift:I}of E)p(y,I);for(let y of B)p(y.mesh,1.05);for(let y of v)for(let I of y.meshes)p(I,1.05);return}for(let r of B)m(r.mesh,b);for(let r of v)for(let p of r.meshes)m(p,b)}}function x(){for(s.end();u.length;)u.pop().visible=!0}return{covered:i,begin:h,end:x}}var hx="6.0.21",mx="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function tp(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var sp=typeof window>"u";function px(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),s=n?parseInt(n[1],10):void 0,c=o?parseInt(o[1],10):void 0;return s!==void 0&&c!==void 0?s>=7&&c>s?c:s:s??c}var ar=(()=>{if(sp)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),s=t==="iPad"||t==="MacIntel"&&n>0,c=/android/i.test(e),a=px(e,o||s);return{isIpad:s,isMobile:c||o||s,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:a}})(),op=34962;function gx(e,t,n){if(!n)return[t];let o="801621810",s="8016218135",c="80162181161",a=ar?.isIpad?[["a7",c,12],["a8",s,15],["a8x",s,15],["a9",s,15],["a9x",s,15],["a10",s,15],["a10x",s,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",c,12],["a8",s,12],["a9",s,15],["a10",s,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(ar?.iOSVersion!==void 0&&ar.iOSVersion>=14)){let f=wx(e);if(f==="80162181255")a=a.filter(([,,d])=>d>=14);else{let d=a.filter(([,u])=>u===f);d.length&&(a=d)}}return a=yx(a,ar?.iOSVersion,!!ar?.isIpad),a.map(([f])=>`apple ${f} gpu`)}var vx=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function xx(e,t){let n=vx.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function yx(e,t,n){if(!t)return e;let o=xx(t,n);return o?e.filter(([s])=>{if(s.startsWith("m"))return!0;let c=/^a(\d+)/.exec(s);return c?parseInt(c[1],10)>=o:!0}):e}function wx(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let s=e.createBuffer();e.bindBuffer(op,s),e.bufferData(op,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let c=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(c,3,5126,!1,0,0),e.enableVertexAttribArray(c),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let a=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,a),e.deleteProgram(o),e.deleteBuffer(s),a.join("")}function Ex(e,t,n){return t==="apple gpu"?gx(e,t,n):[t]}function ti(e){"@babel/helpers - typeof";return ti=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},ti(e)}function bx(e,t){if(ti(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(ti(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Bx(e){var t=bx(e,"string");return ti(t)=="symbol"?t:t+""}function Ix(e,t,n){return(t=Bx(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var np=class extends Error{constructor(...e){super(...e),Ix(this,"name","OutdatedBenchmarksError")}};function Cx(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var Wl=[],rp=[];function Sx(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,s=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(s-1);)o--,s--;let c=0;for(;c<o&&e.charCodeAt(c)===t.charCodeAt(c);)c++;if(o-=c,s-=c,o===0)return s;let a,f=0,d,u,A=0,i=0;for(;A<o;)rp[A]=e.charCodeAt(c+A),Wl[A]=++A;for(;i<s;)for(a=t.charCodeAt(c+i),d=i++,f=i,A=0;A<o;A++)u=a===rp[A]?d:d+1,d=Wl[A],f=Wl[A]=d>f?u>f?f+1:u:u>d?d+1:u;return f}function Mx(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function Qx(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function Rx(e){return e!=null}var ip=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:s=!1,benchmarksURL:c=`https://unpkg.com/@pmndrs/detect-gpu@${hx}/dist/benchmarks`}={})=>{let a={},f=!1;if(sp)return{tier:0,type:"SSR"};let{isIpad:d=!!ar?.isIpad,isMobile:u=!!ar?.isMobile,screenSize:A=window.screen,loadBenchmarks:i=async r=>{let[p,...y]=await fetch(`${c}/${r}`).then(I=>I.json());if(parseInt(p.split(".")[0],10)<4)throw new np("Detect GPU benchmark data is out of date. Please update to version 4x");return y}}=n,{renderer:l}=n,m=r=>{let p=u?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let y of p)if(r.includes(y))return y};async function h(r){let p=m(r);if(!p)return;let y=`${u?"m":"d"}-${p}${d?"-ipad":""}.json`,I=a[y]=a[y]??i(y),C;try{C=await I}catch(P){if(P instanceof np)throw P;f=!0;return}let Q=Cx(r),R=C.filter(([,P])=>P===Q);R.length||(R=C.filter(([P])=>P.includes(r)));let T=R.length;if(T===0)return;let M=Mx(r),[S,,,,k]=T>1?R.map(P=>[P,Sx(M,P[2])]).sort(([,P],[,H])=>P-H)[0][0]:R[0],_=Number.MAX_VALUE,L,{devicePixelRatio:F}=window,D=A.width*F*A.height*F;for(let P of k){let[H,U]=P,G=H*U,W=Math.abs(D-G);W<_&&(_=W,L=P)}if(!L)return;let[,,z,N]=L;return[_,z,S,N]}let x=(r,p,y,I,C)=>({device:C,fps:I,gpu:y,isMobile:u,tier:r,type:p}),g,w="";if(l)l=tp(l),g=[l];else{let r=o||Qx(ar?.isSafari12,s);if(!r)return x(0,"WEBGL_UNSUPPORTED");let p=ar?.isFirefox?null:r.getExtension("WEBGL_debug_renderer_info");if(l=p?r.getParameter(p.UNMASKED_RENDERER_WEBGL):r.getParameter(r.RENDERER),!l)return x(1,"FALLBACK");w=l,l=tp(l),g=Ex(r,l,u)}if(!u&&l==="apple gpu")return x(ap(60,t),"BENCHMARK","apple m-series",60);let B=(await Promise.all(g.map(h))).filter(Rx).sort(([r=Number.MAX_VALUE,p],[y=Number.MAX_VALUE,I])=>r===y?p-I:r-y);if(!B.length){let r=l.replace(/,/g,""),p=mx.find(y=>r.includes(y));return p?x(0,"BLOCKLISTED",p):f?x(1,"BENCHMARK_FETCH_FAILED",`${l} (${w})`):x(1,"FALLBACK",`${l} (${w})`)}let[,v,E,b]=B[0];return v===-1?x(0,"BLOCKLISTED",E,v,b):x(ap(v,u?e:t),"BENCHMARK",E,v,b)};function ap(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var Ol=5e4,cp=e=>e.isInterleavedBufferAttribute?e.data:e,ql=e=>{let t=e.getWorldScale(new j);return Math.max(t.x,t.y,t.z)||1};function lp(e,t){let n=new Set;for(let s of t){for(let c of Object.values(s.geometry.attributes))n.add(cp(c));s.geometry.index&&n.add(s.geometry.index)}let o=[];return e.traverse(s=>{s.isMesh&&s.geometry&&Object.values(s.geometry.attributes).some(c=>n.has(cp(c)))&&o.push(s)}),o}function fp(e,t,{workerUrl:n,ratio:o=.2,error:s=.03,far:c=null,farOnly:a=[],keep:f=new Set}){return new Promise((d,u)=>{let A;try{A=new Worker(n,{type:"module"})}catch(g){u(g);return}let i=[],l=performance.now(),m=0,h=(g,w,B,v)=>{let E=g.geometry,b=E.index,r=E.attributes.position;if(!b||!b.array||!r||E.groups.length)return;let p=r.count,y=new Float32Array(p*3);for(let C=0;C<p;C++)y[C*3]=r.getX(C),y[C*3+1]=r.getY(C),y[C*3+2]=r.getZ(C);let I=new Uint32Array(b.array);i.push({id:m,o:g,level:w,before:I.length/3,n:p}),A.postMessage({id:m++,index:I,positions:y,target:Math.max(3,Math.floor(I.length*B/3)*3),error:v/ql(g),lock:w==="near"},[I.buffer,y.buffer])};for(let g of e)h(g,"near",g.userData.lightenRatio||o,g.userData.lightenError||s),c&&h(g,"far",c.ratio,c.error);if(c)for(let g of a)h(g,"far",c.ratio,c.error);if(!i.length){A.terminate(),d([]);return}let x=new Map;A.onerror=g=>{A.terminate(),u(g.error||new Error(g.message))},A.onmessage=({data:{id:g,index:w}})=>{if(x.set(g,w),x.size<i.length)return;A.terminate();for(let E of t)E.geometry.dispose();let B=new Map;for(let E of i){let b=x.get(E.id),r=new Ue(E.n<=65536?new Uint16Array(b):b,1),p=E.o.userData.lod||(E.o.userData.lod={near:E.o.geometry.index,far:null,on:"near"});E.level==="near"?(E.o.geometry.setIndex(r),p.near=r):p.far=r;let y=B.get(E.o)||B.set(E.o,[E.o.name,E.before,E.before,E.before]).get(E.o);y[E.level==="near"?2:3]=b.length/3}for(let E of t)f.has(E.geometry)||ka(E,new Set);let v=[...B.values()];v.forEach(E=>E.push(Math.round(performance.now()-l))),d(v)}})}function Ap(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,s=new Float32Array(o*3);for(let c=0;c<o;c++)s[c*3]=n.getX(c),s[c*3+1]=n.getY(c),s[c*3+2]=n.getZ(c);return{o:t,positions:s,index:new Uint32Array(t.geometry.index.array),n:o,scale:ql(t)}})}function up(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:s=null}){return new Promise((c,a)=>{let f;try{f=new Worker(t,{type:"module"})}catch(l){a(l);return}let d=performance.now(),u=new Map,A=[];for(let l of e)if(l.before=l.index.length/3,A.push({j:l,ratio:n,error:o}),s)for(let m of s.errors)A.push({j:l,ratio:0,error:m,fine:!0});let i=A.length;if(!i){f.terminate(),c([]);return}f.onerror=l=>{f.terminate(),a(l.error||new Error(l.message))},f.onmessage=({data:{id:l,index:m}})=>{let{j:h,error:x,fine:g}=A[l],w=new Ue(h.n<=65536?new Uint16Array(m):m,1),B=u.get(h)||u.set(h,[h.o.name,h.before,0]).get(h),v=h.o.userData.lod||(h.o.userData.lod={near:h.o.geometry.index,far:null,on:"near"});if(g?((B.fine||={})[x]=m.length/3,m.length<v.near.count/2&&((v.fine||=[]).push({error:x,index:w}),v.fine.sort((E,b)=>E.error-b.error))):(v.far=w,B[2]=m.length/3),--i===0){if(f.terminate(),s)for(let{o:b}of e){let{near:r,fine:p}=b.userData.lod;p&&kx(b,s.moving.includes(b)?p.at(-1).index:r)}let E=[...u.values()];E.forEach(b=>b.push(Math.round(performance.now()-d))),c(E)}},A.forEach(({j:l,ratio:m,error:h},x)=>{let g=A[x+1]?.j!==l,w=g?l.index:l.index.slice(),B=g?l.positions:l.positions.slice();f.postMessage({id:x,index:w,positions:B,target:Math.max(3,Math.floor(l.before*m)*3),error:h/l.scale,lock:!1},[w.buffer,B.buffer]),g&&(l.index=l.positions=null)})})}function Vl(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,s=c=>{let a=new Float32Array(o*c.itemSize);for(let f=0,d=0;f<o;f++)for(let u=0;u<c.itemSize;u++)a[d++]=c.getComponent(f,u);return a};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:s(n.attributes.position),scale:ql(t),attributes:Object.keys(n.attributes).filter(c=>c!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(c)).map(c=>({name:c,size:n.attributes[c].itemSize,array:s(n.attributes[c])}))}})}function Kl(e,t=3e3,n=()=>!1){let o=new Map,s=[];return e.traverse(c=>{c.isMesh&&o.set(c.geometry,(o.get(c.geometry)||0)+1)}),e.traverse(c=>{let a=c.geometry;!c.isMesh||!c.frustumCulled||/grass/.test(c.name)||c.isSkinnedMesh||c.isInstancedMesh||c.isBatchedMesh||a.isInstancedBufferGeometry||Array.isArray(c.material)||!a.index||(c.userData.lod?.near||a.index).count<t*3||a.groups.length||a.morphAttributes.position||a.drawRange.start||a.drawRange.count!==1/0||c.onBeforeRender!==Sa.prototype.onBeforeRender||o.get(a)>1||a.userData.dynamic||c.userData.dynamic||c.userData.lod?.fine||Object.values(a.attributes).some(f=>f.isInstancedBufferAttribute||f.usage===mi)||n(c)||s.push(c)}),s}function dp(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((s,c)=>{if(!e.length){s([]);return}let a;try{a=new Worker(t,{type:"module"})}catch(i){c(i);return}let f=[],d=performance.now(),u=0,A=()=>{let{o:i,index:l,positions:m,attributes:h,scale:x}=e[u];a.postMessage({mesh:{index:l,positions:m,attributes:h,scale:x,errors:n,keep:i.userData.keepThin??.5}})};a.onerror=i=>{a.terminate(),c(i.error||new Error(i.message))},a.onmessage=({data:i})=>{let l=e[u],m=l.o.userData.lod||={near:l.o.geometry.index,far:null,on:"near"},h=m.near.count,x=[l.o.name,l.index.length/3,h/3];i.forEach((g,w)=>{g.length>h/1.5||(h=g.length,x.push(h/3),(m.fine||=[]).push({error:n[w],index:new Ue(l.n<=65536?new Uint16Array(g):g,1)}))}),f.push(x),o(l),l.index=l.positions=l.attributes=null,++u<e.length?A():(a.terminate(),f.ms=Math.round(performance.now()-d),s(f))},A()})}function kx(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function ca({at:e=80,back:t=65}){let n=[],o=new j,s=new j;function c(l){l.geometry.boundingSphere||l.geometry.computeBoundingSphere(),n.push(l)}let a=!1;function f(l){a=!1;for(let m of n){let h=m.userData.lod;if(!h||!h.far)continue;o.copy(m.geometry.boundingSphere.center).applyMatrix4(m.matrixWorld),m.getWorldScale(s);let x=o.distanceTo(l.position)-m.geometry.boundingSphere.radius*Math.max(s.x,s.y,s.z);h.on==="near"&&x>e?(m.geometry.setIndex(h.far),h.on="far",a=!0):h.on==="far"&&x<t&&(m.geometry.setIndex(h.near),h.on="near",a=!0)}}function d(l){return f(l),a}function u(){for(let l of n){let m=l.userData.lod;m&&m.far&&m.on==="near"&&l.geometry.setIndex(m.far)}}function A(){for(let l of n){let m=l.userData.lod;if(m&&m.far&&m.on==="near"){let h=m.drawn||m.near;l.geometry.index!==h&&l.geometry.setIndex(h)}}}function i(l,m,h=1/3){for(let x of n){let g=x.userData.lod;if(!g.fine)continue;o.copy(x.geometry.boundingSphere.center).applyMatrix4(x.matrixWorld),x.getWorldScale(s);let w=o.distanceTo(l.position)-x.geometry.boundingSphere.radius*Math.max(s.x,s.y,s.z),B=g.on==="far"?g.far:g.near;for(let{error:v,index:E}of g.fine)E.count<B.count&&w>(g.drawn===E?.9:1)*v*m/h&&(B=E);g.drawn=B,x.geometry.index!==B&&x.geometry.setIndex(B)}}return{add:c,update:d,meshes:n,mirror:u,main:A,eye:i}}var cr=typeof WebAssembly=="object"&&m0.supported,pa=cr?m0:_o;cr||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var zn="v633",fn="v399",Mp,Tx=new Promise(e=>{Mp=e}),ht=new URLSearchParams(location.search).has("dev");ht&&document.body.classList.add("dev");var Qp=Promise.resolve(wd).then(h1),Ze=new URLSearchParams(location.search),xa=matchMedia("(hover: none) and (pointer: coarse)").matches,dt={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0,treePrune:zc.includes(Ze.get("treeprune"))?Ze.get("treeprune"):zm};window.KNOBS=dt;dt.slim=BA;var je=(()=>{try{return new nA({powerPreference:xa?"high-performance":"default",antialias:Ze.has("aa"),preserveDrawingBuffer:Ze.has("capture")})}catch(e){throw nr("This browser could not start WebGL 2 for the island."),e}})(),{WORLD_URL:Rp,GLB_URL:kp,GLB_ABS:tf,GLB_BYTES:pp,MEADOW_URL:Dx,MEADOW_ABS:Tp,MEADOW_SOURCE:hf,MEADOW_REST_URL:zx,MEADOW_REST_ABS:Dp}=HA(Ze,ht,xa&&cr);window.WORLD_URL=Rp;vA(je,{size:xa?512:1024});var Zc=Jm({onReport:Id,onEnd:()=>{hn.readyAt||(hn.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),dc?1800:300)}}),_x=performance.now(),zp=(async()=>{let e=dc?await Cd(tf,zn,pp):null;return Ri({url:kp,abs:tf,blob:e,size:pp,cache:!Rp&&!ht&&!e?"background":!1},(t,n)=>no({type:"progress",loaded:t,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),nr("The island could not load."),null));yh(je);je.shadowMap.enabled=!0;je.shadowMap.type=Rf;var sr=!xa&&!Ze.get("tier")&&!Ze.has("capture")?await ip({glContext:je.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,mf=!!(sr&&sr.type==="BENCHMARK"&&sr.tier<=1),Lx=mf||!cr;cr||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");sr&&console.info(`gpu: ${sr.gpu||"?"} rank ${sr.tier} (${sr.type})${sr.fps?" (~"+sr.fps+" fps in the table)":""}${mf?" - the light tier":""}`);var _p=!1,pn=pm({renderer:je,q:Ze,touchFirst:xa,dev:ht,knobs:dt,mirrorTarget:()=>_n&&_n.getRenderTarget(),onDprChange:()=>{_p&&dn.resize()},light:Lx,hooks:{samples:e=>{let t=dn.samples;return dn.setSamples(e),t},kuwHalf:e=>{let t=dn.kuwaharaHalf;return dn.setKuwaharaHalf(e),t},bladeNear:e=>{let t=Xc.value;return Xc.value=e,g0({near:e,far:bf.value,from:ci.value.x,to:ci.value.y,feet:Bf.value}),t}}}),qe=pn.memory,hn=pn.TIER;window.TIER=hn;window.applyDpr=pn.applyDpr;Object.assign(je.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});je.setDrawingBufferSize(innerWidth,innerHeight,pn.fitDpr(pn.dpr));addEventListener("resize",pn.requestResize);je.toneMapping=Ff;je.outputColorSpace=mo;document.getElementById("app").appendChild(je.domElement);var Xe=new Ma;Ze.has("noorder")||ih(Je,je,Xe);var of=null,Wo=sh(),Fx=Jd(Xe,en,dt,e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:sf?.from(e.position)?sf:null},()=>Vp,Wo,e=>dt.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>of?.from(e.position)?of:null);Xe.background=new ft("#8b95ab");Xe.fog=new rA("#98a0b2",900,3400);var Lp={value:null},e0={value:new j(.84,.242,.485).normalize()},pf={value:1},ga=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+zn)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);let t=await e.arrayBuffer(),o=new DataView(t).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o)).replace(/\0+$/,"")),c=(d,u)=>{let A=new Int16Array(t,u,d.count),i=new Float32Array(d.count);for(let l=0;l<d.count;l++)i[l]=A[l]/s.scale;return{N:d.N,x0:d.x0,z0:d.z0,cw:d.cw,ch:d.ch,h:i}},a=4+o,f=a+s.island.count*2;return{island:c(s.island,a),ground:c(s.ground,f),profile:s.profile}}).catch(e=>{throw nr("The island could not load."),e});of=fh(ga.island);var ha={...ga.profile,originalGround:ga.ground},Qo=Pu?Ou(ga.island,.02,{trunk:na.trunk_base_world}):null,Fp=ha.offsets[we.nodes.house],Ve={state:"idle",pending:!1,door:null,load:()=>{}},Jt={value:1};for(let e of Object.values(uc.views))for(let t of["eye","target"])e[t][1]+=Fp;var ma=[],t0={value:new Gn().load("./interior-warm.webp?v="+fn)};qe&&(t0.value.userData.halved=!0);ma.push(t0.value);t0.value.colorSpace=mo;var o0=Ze.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,Hx=!qe&&(!o0||ht||Ze.has("capture")),ir=x1({scene:Xe,build:fn,phone:qe&&!(ht&&Ze.get("phonesky")==="0"),visibleSun:e0,visibleSunOn:pf,billow:Hx,still:o0,halve:e=>{qe?Qi(e,1024):ht&&Ze.get("sky")==="half"&&Qi(e,1024)}});ma.push(ir.panoTex);ir.billowTex&&ma.push(ir.billowTex);Lp.value=ir.panoTex;window.SKY=ir;var Hp=Km({canvas:je.domElement}),{camera:Ke,controls:gf,heroFov:Np,HORIZON:Nx,applyHorizon:Pp,LOOKAT:vf,setCamMode:Gp,restoreHero:xf,restoreDefault:Up}=Hp,yf=e=>(...t)=>(va.release(),e(...t));window.LOOKAT=yf(vf);window.restoreHero=yf(xf);window.restoreDefault=yf(Up);var{COLLIDE:xo,groundY:lo,registerBox:gp,registerLine:Px,buildGroundGrid:Gx,collideCamera:Wp}=hm({camera:Ke,grid:ga.island}),wf=Hm({groundY:lo});window.COLLIDE=xo;window.groundY=lo;var mn=mm({camera:Ke,controls:gf,groundY:lo,locked:()=>Ve.pending,canvas:je.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),turnEl:document.getElementById("turn"),collideCamera:e=>{va.holds()||Wp(e)},fov0:Np(innerWidth/innerHeight),touchFirst:xa,onHeroKey:()=>{va.release(),xf()}});Hp.bindFly(mn);var{FLY:gn,MOVE:nf,fly:Op,walk:qp}=mn;await new Promise(e=>setTimeout(e,0));var us=G1({scene:Xe,camera:Ke,groundY:lo,still:o0,lightTier:qe});window.LIFE=us;await new Promise(e=>setTimeout(e,0));var Jc=O1({scene:Xe,camera:Ke,groundY:lo,obstacles:xo,still:o0,visitsAllowed:()=>!window.HOUSE_WALK?.walking&&!ao?.busy&&Zc.state==="done"});window.SONGBIRD=Jc;window.MOVE=nf;var va=Zm({camera:Ke,canvas:je.domElement,FLY:gn,groundY:lo,trunk:()=>xo.trunk,moving:()=>mn.KEYS.w||mn.KEYS.a||mn.KEYS.s||mn.KEYS.d||!!(nf.f||nf.r),enabled:()=>Zc.state==="done"&&gn.on&&!Ve.pending,onChange:e=>document.body.classList.toggle("seated",e)});ht&&(window.OPENING=Zc,window.SEAT=va);var fa=[],si=[],rf=[],af,Vp=[],sf=null,As=ca({at:38,back:32}),cf=ca({at:54,back:51}),Kp=ca(qe?{at:45,back:40}:{at:90,back:80}),Tn=qe&&cr&&!Ze.has("fulldetail")?[]:null,oi=qe&&cr&&!Ze.has("fulldetail"),Aa=!qe&&cr&&!(ht&&Ze.get("mirrorlod")==="0")?[]:null,Ux=[.003,.01],lf=Aa?ca({at:1/0,back:-1/0}):null,Ef=qe&&!Ze.has("fullmeadow"),Dn=[],_n=null,ii=null,Yp=Vi(2.45,ha),{WIND:Ro,Wind:ps,Grass:un,Cloth:Et}=jm({islandTop:Yp,clothWorkerUrl:new URL("./cloth-worker.js?v="+zn,import.meta.url).href,syncCloth:Ze.has("syncCloth"),field:qe?[96,48]:[160,80]}),jp=Dm({wind:()=>ps,collide:xo,treeDrop:ha.offsets[we.nodes.tree],names:we.substrings,build:fn});await jp.ready();var{Tree:kt,TREE_VOLUME:Gc,CROWN:ua,LEAF_CUTOUT:Yl,LEAF_SHAPE_DECL:jl,BARK_DECL:Wx,BARK_SHAPE:Ox,BARK_GIRTH:qx,LEAF_SHAPE:vp,bleedLeafAtlas:xp,judgeTwigs:Vx}=jp,Kx=fetch("./tree-prune.bin?v="+fn).then(e=>e.ok?e.arrayBuffer():null).then(e=>e?_m(e):null).catch(e=>(console.warn("tree-prune.bin did not load; the crown keeps its pasted shoots",e),null)),yp={value:new ft(.269,.1863,.1262)},ms=null,ln=ph(qe?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),bf={value:qe?.06:.25},ci={value:new Le(qe?6:5,qe?60:38)},Xc={value:qe?.3:1},Jp={value:qe?2.04:1e3},Bf={value:qe?.46:0};g0({near:Xc.value,far:bf.value,from:ci.value.x,to:ci.value.y,feet:Bf.value});var Kc=qe?gh({near:.6,far:.3,from:40,to:90}):null,Qr=qe?ca({at:80,back:65}):null,Xp=qe?ca({at:1/0,back:-1/0}):null,ni=null;window.CROWN=ua;var Rr={level:{value:.02}};Pd(Qp,Rr.level);var Uc=new pt,_t=e0,Lt={map:{value:null},matrix:{value:new nt},size:{value:new Le(2048,2048)},on:{value:0},lite:{value:qe&&!Ze.has("fulldetail")&&!(ht&&Ze.get("shlite")==="0")?1:0}},$p={value:0},$c={value:1},If={value:qe?.35:.25},li={c:{value:new j},h:{value:new j(1,1,1)}},Cf=Qh(je,li,{pairs:qe?7:10,reach:qe?4.2:5.4,thick:qe,sync:Ze.has("capture")});Ze.get("sward")==="0"&&(Gt.on=!1);ht&&(window.SWARD_AT=Cf);var An={c:{value:new vt(0,0,1,0)},half:{value:new Le(0,0)},hc:{value:new vt(0,0,1,0)},hh:{value:new Le(0,0)}};function Yx(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],s=e.x+1.75,c=e.z+4.387,a=s*n[0]+c*n[1],f=s*o[0]+c*o[1],d=t.max.y-t.min.y,u=Math.min(1,Math.max(0,(e.y-t.min.y)/d)),A=(v,E,b)=>{let r=Math.min(1,Math.max(0,(b-v)/(E-v)));return r*r*(3-2*r)},i=a/6.87,l=f/4.63,m=v=>Math.min(1.2,Math.max(-1.2,v)),h=-.16*(1-i*i)*A(.45,1,u)+.045*Math.sin(i*5.1+1.3)*A(.4,.62,u),x=.055*u*(.6+.4*Math.sin(i*2.3+.7))*m(l),g=.04*u*(.6+.4*Math.sin(l*2.9+2.1))*m(i),w=o[0]*x+n[0]*g+.018*Math.sin(e.y*1.7+a*.9)*u,B=o[1]*x+n[1]*g+.018*Math.sin(e.y*1.3+f*1.1)*u;return new j(w,h,B)}var jx={value:Ir.points.slice(0,-1).map((e,t)=>new vt(...e,...Ir.points[t+1]))},Jx=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${Fs}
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
  const float ISLAND_TOP = ${Yp.toFixed(2)};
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
`,wp=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW;
`,Xx=`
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
  #endif`,$x="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function la(e,t,n=!1,o=[1,1,1],s=!1,c=!1,a=!1,f=null){let[d,u,A]=o.map(i=>i.toFixed(4));t==="tree"&&f&&(e.defines=Object.assign(e.defines||{},{[f.__define]:""})),e.onBeforeCompile=i=>{if((t==="blade"||t==="tree")&&(i.uniforms.uGardenBrush=Ao()),i.uniforms.uWt=Ro.t,t==="blade"&&(i.uniforms.uWindMean=Ro.spd,i.uniforms.uGustDir=Ro.gust,i.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+i.vertexShader),t==="tree"&&f)for(let[l,m]of Object.entries(f))l!=="__define"&&(i.uniforms[l]=m);i.uniforms.uMirror=$p,i.uniforms.uLod=$c,i.uniforms.uLodFar=bf,i.uniforms.uLodNear=Xc,i.uniforms.uLodFeet=Bf,i.uniforms.uLodRamp=ci,i.uniforms.uWidenMax=Jp,i.uniforms.uMirrorKeep=If,i.uniforms.uMirrorScale=IA,i.uniforms.uStepC=An.c,i.uniforms.uStepHalf=An.half,i.uniforms.uHouseC=An.hc,i.uniforms.uHouseHalf=An.hh,Qo&&(t==="blade"||t==="petal")&&(Object.assign(i.uniforms,Qo.uniforms),i.vertexShader=Ls+ea+i.vertexShader,i.fragmentShader=Ls+ea+i.fragmentShader),t==="tree"&&(i.vertexShader=i.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(i.vertexShader=mu+i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(i.vertexShader=q1+i.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*branchRotation(_bmeta,.55)*branchRotation(_smeta,.85)*objectNormal;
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
`+i.vertexShader,i.uniforms.uRootC=li.c,i.uniforms.uRootH=li.h,i.vertexShader=i.vertexShader.replace("attribute float _height;",`#ifndef SWARD
attribute vec4 _height4;
#endif
#define _height (_height4.x)`).replace("#include <color_vertex>",`#ifdef SWARD
 swardPoint();
 vColor = swTint;
#else
#include <color_vertex>
#endif`),i.vertexShader=Sh+i.vertexShader,i.uniforms.uSward=Gt.uniform):t==="blade"&&c&&(i.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+i.vertexShader),i.uniforms.uGrassLean=un.uLean,i.uniforms.uGrassFlut=un.uFlut,i.uniforms.uGrassTex=un.uTex,i.uniforms.uGrassMin=un.uMin,i.uniforms.uGrassSize=un.uSize,i.uniforms.uTrunk=kt.uTrunk,i.uniforms.uBranch=kt.uBranch,i.uniforms.uTreeBase=kt.uBase,i.uniforms.uTreeH=kt.uHeight,i.uniforms.uFlutter=kt.uFlutter,i.uniforms.uTreeC=kt.uCentre,i.uniforms.uTreeW=kt.uWidth,i.uniforms.uLeafScale=ln.uniforms.uLeafScale,i.uniforms.uShMatrix=Lt.matrix,i.uniforms.uShMap=Lt.map,i.uniforms.uShSize=Lt.size,i.uniforms.uShOn=Lt.on,i.uniforms.uShLite=Lt.lite,(t==="blade"||t==="petal")&&(Object.assign(i.uniforms,wf.uniforms),i.vertexShader=`#define HAS_PART
`+Nm()+i.vertexShader),t==="blade"&&(i.uniforms.uBladeSun=_t,i.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+wp+i.vertexShader,i.fragmentShader=wp+`uniform vec3 uBladeSun;
`+i.fragmentShader),t!=="tree"&&(i.uniforms.uRearEntry=jx,i.uniforms.uRearEntryBounds={value:new vt(Math.min(...Ir.points.map(l=>l[0]))-.6,Math.min(...Ir.points.map(l=>l[1]))-.6,Math.max(...Ir.points.map(l=>l[0]))+.6,Math.max(...Ir.points.map(l=>l[1]))+.6)},i.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="petal"&&Qo?`
        #ifdef LOOK_GROUND
        vec2 rootDelta=vEntryRest-uTreeFoot;
        if(dot(rootDelta,rootDelta)<2.62) discard;
        if(groundMask(vEntryRest).r>.004 && footTraffic(vEntryRest).g>.128) discard;
        #endif
        #ifdef LOOK_LAWN


        if(fract(sin(dot(floor(vEntryRest*8.),vec2(12.99,78.23)))*43758.55) < .64*smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest))) discard;
        #endif
        `:""}
        ${t==="petal"?`${UA}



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
         ${Xx}
         ${$x}
         `:""} { float msh = meadowShadow(); diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); }`)),i.vertexShader=Jx+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${p0[0].toFixed(1)}, ${p0[1].toFixed(1)}, lodDist)), uLod);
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
                 ${Mh}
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
      }`)},(t==="blade"||t==="petal"&&c)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}function Zx(e,t,n){let o=e.geometry,s=o.attributes._height,c=o.attributes.position;if(s&&!o.userData.bladeRestBaked){let f=e.matrixWorld.elements,d=c.count,u=[];for(let x=0;x<8;x++){let g=t[x],w=t[x+1];u.push(g&&w?[g[0],g[1],w[0],w[1]]:[0,0,0,0])}let A=(x,g,w)=>{let B=Math.min(Math.max((w-x)/(g-x),0),1);return B*B*(3-2*B)},i=1/n.y,l=performance.now(),m=c.array,h=s.array;for(let x=0;x<d;x++){let g=m[x*3],w=m[x*3+1],B=m[x*3+2],v=f[0]*g+f[4]*w+f[8]*B+f[12],E=f[2]*g+f[6]*w+f[10]*B+f[14],b=Math.min(Math.max(h[x],0),1),r=1e3;for(let[k,_,L,F]of u){let D=L-k,z=F-_,N=Math.min(Math.max(((v-k)*D+(E-_)*z)/Math.max(D*D+z*z,1e-5),0),1),P=v-(k+N*D),H=E-(_+N*z);r=Math.min(r,Math.hypot(P,H))}let p=1-A(.3,1.05,r),y=b*.72*.78*p;b*=1-.78*p;let I=v+1.75014,C=E+4.38657,Q=I*.6436-C*.7654,R=-I*.7654-C*.6436,T=Math.max(Math.abs(Q)-6.45,0),M=Math.max(Math.abs(R)-4.26,0),S=1-A(.25,2.4,Math.hypot(T,M));y+=b*.72*.43*S,b*=1-.43*S,m[x*3+1]=w-y*i,h[x]=b}c.needsUpdate=!0,s.needsUpdate=!0,o.userData.bladeRestBaked=!0,console.info(`blades: rest-pose corridor + foundation baked into ${d} verts in ${(performance.now()-l).toFixed(0)} ms`)}for(let f of["normal","uv","_flower_flex"])o.attributes[f]&&o.deleteAttribute(f);let a=o.attributes.color;if(a&&a.array instanceof Float32Array){let f=new Uint8Array(a.count*a.itemSize);for(let d=0;d<f.length;d++)f[d]=Math.round(Math.min(Math.max(a.array[d],0),1)*255);o.setAttribute("color",new Ue(f,a.itemSize,!0))}}function e5(e){let t=e.geometry.userData.bladeChunks,n=e.geometry.index;if(!t||t.length<2||!n)return[e];let o=e.geometry,s=o.attributes.position,c=n.array,a=new j,f=t.map(u=>{let A=new at;for(let[l,m]of Object.entries(o.attributes))A.setAttribute(l,m);A.setIndex(new Ue(c.subarray(u.start,u.start+u.count),1));let i=new pt;if(o.userData.meadowRepack&&u.min&&u.max)i.min.set(...u.min).divide(e.scale),i.max.set(...u.max).divide(e.scale);else for(let l=u.start;l<u.start+u.count;l++)i.expandByPoint(a.fromBufferAttribute(s,c[l]));return A.boundingBox=i,A.boundingSphere=i.getBoundingSphere(new Zt),A.userData=o.userData,A});e.geometry=f[0],o.setIndex(null);for(let u of Object.keys(o.attributes))o.deleteAttribute(u);let d=[e];for(let u=1;u<f.length;u++){let A=new Ie(f[u],e.material);A.name=e.name+"_c"+u,A.userData=e.userData,A.castShadow=e.castShadow,A.receiveShadow=e.receiveShadow,e.parent.add(A),A.position.copy(e.position),A.quaternion.copy(e.quaternion),A.scale.copy(e.scale),fa.push(A),d.push(A)}return console.info(`blades: split into ${f.length} frustum-culled chunks`),d}async function Ep(e){let t=performance.now(),n=await bd(e,$o);return ht&&(Ye.bake=Ye.bake||[]).push([e.name,Math.round(performance.now()-t)]),n}var fi=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));pa.useWorkers?.(fi);var ff=1,t5=()=>{ff++===0&&pa.useWorkers?.(fi);let e=!0;return()=>{e&&--ff===0&&pa.useWorkers?.(0),e=!1}},Zp=new MessageChannel,e2=[];Zp.port1.onmessage=()=>e2.shift()();var cn=()=>new Promise(e=>{e2.push(e),Zp.port2.postMessage(0)}),Af=0,$o=async e=>{performance.now()-Af<4||(e&&no(e),await cn(),Af=performance.now())},Ye={t0:_x};if(ht){let e=(t,n,o)=>{let s=t[n];s&&(t[n]=function(...c){let a=performance.now();Ye[o+"First"]||(Ye[o+"First"]=a),Ye[o+"N"]=(Ye[o+"N"]||0)+1;let f=s.apply(this,c);return f&&f.then?f.then(d=>(Ye[o+"Last"]=performance.now(),d)):f})};e(pa,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var ds=new Ii().setMeshoptDecoder(pa),da=/island_world_phone/.test(kp)?new sa().setWorkerLimit(fi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(je):null;da&&(ds.setKTX2Loader(da),da.init());var co=Ze.get("fish")!=="0"?hu({scene:Xe,time:Ro.t,light:e=>an(e,_t,Lt,Jt)}):null,uf=[],Jl=[],ao=null,Yc=await zp;zp=null;no({type:"stage",stage:"decoding"});Ye.fetched=performance.now();var o5=ht&&Ze.has("meadowrest")&&!hf&&!Ef,t2=()=>Promise.all([Ri({url:Dx,abs:Tp,cache:"background"},()=>{}),o5?Ri({url:zx,abs:Dp,cache:"background"},()=>{}):null]);async function bp([e,t],n){Ye.meadowFetched=performance.now();let o={rest:t,twins:t?0:Ef?Bl:65536,workerUrl:new URL("./meadow-worker.js?v="+zn,import.meta.url).href,workers:n},s=hf?ds:new Ii().register(c=>o.plugin=new Qc(c,o));try{let c=await s.parseAsync(e,"./");return o.plugin&&(Ye.meadowDecode=Math.round(o.plugin.ms)),Ye.meadowParsed=performance.now(),c}finally{o.rest=null}}var Wc,hs=Yc&&t2();hs&&hs.catch(()=>{});Yc&&ds.parse(Yc,"./",async e=>{Yc=null,Ye.parsed=performance.now(),!hf&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Ze.has("interior")&&!navigator.connection?.saveData&&(Wc=hs.then(r=>bp(r,1)),Wc.catch(()=>{}),hs=null),await Tx,no({type:"stage",stage:"building",frac:0}),await cn();let t=e.scene;e=null,V1(t,Je,ha);let n=t.getObjectByName(we.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,s=new Map;{let r=[];t.traverse(p=>{p.isMesh&&p.userData.lodOf!==void 0&&r.push(p)});for(let p of r){let y=s.get(p.userData.lodOf)||{};y[p.userData.lodLevel]=p.geometry.index,s.set(p.userData.lodOf,y),p.removeFromParent()}r.length&&console.info(`phone levels: ${s.size} meshes baked in the file - no simplifier`)}let c=r=>{let p=r;for(;p.parent;)p=p.parent;return p},a=async r=>{if(!r.isMesh)return;let p=r.geometry.userData&&r.geometry.userData.quant;if(p&&!r.geometry.userData.dequantized){r.geometry.userData.dequantized=!0;let G=performance.now();for(let[K,O]of Object.entries(p)){let X=performance.now(),oe=K==="POSITION"?"position":K==="TEXCOORD_0"?"uv":K.startsWith("TEXCOORD_")?"uv"+K.slice(9):K.toLowerCase(),ee=r.geometry.attributes[oe];if(!ee)continue;let ae=ee.isInterleavedBufferAttribute?ee.data.array:ee.array;if(!(ae instanceof Int16Array))continue;if(Bm.has(K)){r.geometry.setAttribute(oe+"q",ee),r.geometry.deleteAttribute(oe),(r.geometry.userData.quantGpu=r.geometry.userData.quantGpu||{})[oe]={c:O.c.slice(),h:O.h.slice()};continue}let te=ee.itemSize,$=ee.count,Z=new Float32Array($*te),me=ee.isInterleavedBufferAttribute?ee.data.stride:te,ue=ee.isInterleavedBufferAttribute?ee.offset:0,le=O.c,pe=O.h.map(he=>he/32767);for(let he=0;he<$;he+=16384){he&&await $o();let Te=Math.min($,he+16384);for(let Fe=he,ke=ue+he*me;Fe<Te;Fe++,ke+=me)for(let ie=0;ie<te;ie++){let ge=ae[ke+ie];Z[Fe*te+ie]=le[ie]+pe[ie]*(ge<-32767?-32767:ge)}}r.geometry.setAttribute(oe,new Ue(Z,te)),ht&&(Ye.dequantDetail=Ye.dequantDetail||[]).push([r.name,K,+(performance.now()-X).toFixed(1),ee.isInterleavedBufferAttribute?"IL":"BA"])}let W=r.material?.name;if(W===we.materials.houseRoofBoards&&bu(r.geometry.attributes.position),W===we.materials.houseRoofBoards&&(ud(r.geometry),Ad(r.geometry)),(W===we.materials.houseRoofBoards||W===we.materials.houseRoofEdgeTrim||W?.startsWith(we.prefixes.housePlaster))&&fd(r.geometry.attributes.position),W?.startsWith(we.prefixes.housePlaster)){let K=yd(r.geometry);ht&&K&&(Ye.posts=K),xd(r.geometry,Ue)}let q=performance.now();r.geometry.boundingBox=null,r.geometry.boundingSphere=null,r.geometry.attributes._tree_id||r.geometry.computeBoundingSphere(),ht&&(Ye.dequant=Ye.dequant||[]).push([r.name,Math.round(performance.now()-G),"sphere",Math.round(performance.now()-q)])}if(r.geometry.attributes._tree_id&&await Im(r.geometry,c(r),$o),r.name.startsWith(we.prefixes.treeTable)){r.visible=!1;return}if(r.name.includes(we.substrings.clothes)){let G=r.geometry.attributes.normal;if(G&&!(G.array instanceof Float32Array)){let W=new Float32Array(G.count*3);for(let q=0;q<G.count;q++)for(let K=0;K<3;K++)W[q*3+K]=G.getComponent(q,K);r.geometry.setAttribute("normal",new Ue(W,3))}}if(r.name.includes(we.substrings.bench)){r.position.set(26.8,r.position.y,-2.3),r.updateWorldMatrix(!0,!1),r.geometry.dispose();let G=r.matrixWorld.elements,W=r.scale;r.geometry=vu(W,qe,(q,K)=>lo(G[0]*q/W.x+G[8]*K/W.z+G[12],G[2]*q/W.x+G[10]*K/W.z+G[14])-G[13])}r.name.includes(we.substrings.clothes)&&Yd(r,lo),r.material?.name===we.materials.pier&&(r.geometry.dispose(),r.geometry=Vd(qe)),r.material?.name===we.materials.boat&&(r.geometry.dispose(),r.geometry=Hd(qe));let y=r.material,I=y&&(y.emissiveMap||y.map)||null;I&&(I.colorSpace=mo,r.userData.uniformPlaster=!!y?.name?.startsWith(we.prefixes.housePlaster),y?.name?.startsWith(we.prefixes.housePart)&&(I.anisotropy=Math.min(8,je.capabilities.getMaxAnisotropy()))),to.has("warp")&&y?.name?.startsWith(we.prefixes.housePart)&&(r.userData.houseWarp=!0,r.updateWorldMatrix(!0,!1),r.geometry.boundingBox||r.geometry.computeBoundingBox(),Uc.union(r.geometry.boundingBox.clone().applyMatrix4(r.matrixWorld))),r.geometry.attributes.color_1&&(r.geometry.setAttribute("color",r.geometry.attributes.color_1),r.geometry.deleteAttribute("color_1"));let C=!!r.geometry.attributes.color,Q=!!y?.name?.includes(we.substrings.bark),R=!!y?.name?.includes(we.substrings.leaf),T=!!y?.name?.endsWith(we.substrings.oil)&&(Q||R);T&&R&&!to.has("tree")&&(I=K1());let M=R,S=!M&&y&&y.name&&y.name.includes(we.substrings.petal);if(r.name===we.nodes.water){ii=bm({renderer:je,camera:Ke,scene:Xe,memoryTier:qe,time:Ro.t,shadow:Lt,boatWaterline:Qp,sun:_t,dev:ht&&Ze.get("wdev")?Ze.get("wdev").split(","):[],ground:Qo,mirror:{MIRROR:$p,MIRROR_KEEP:If,LOD:$c,knobs:dt,applyBladeLod:v0,skip:Dn,leaf:ln,holdFrame:()=>(df&1)===1,lods:Qr||lf}}),_n=ii.mesh,us.setRipples(ii.ripples),r.visible=!1;return}let k=new it({map:I,vertexColors:M||Q?C:C&&!I,side:lt,fog:!0});k.name=y?.name||"",y?.name===we.materials.pier&&Kd(k,Rr.level),y?.name===we.materials.housePaintRetint&&k.color.setRGB(.86,.82,.76),y?.userData.tint&&k.color.setRGB(...y.userData.tint),y?.name===we.materials.houseRearDoor&&k.color.setRGB(4.5,2.9,1.9);let _=y?.name===we.materials.housePaintRetint||y?.name===we.materials.houseRearDoor;if((_||y?.name?.startsWith(we.prefixes.houseWindow)&&r.geometry.attributes.position.count===4)&&(r.geometry.boundingBox||r.geometry.computeBoundingBox(),Qu(r.geometry.boundingBox,_)),y?.name===we.materials.houseRearDoor){let G=r.geometry.attributes.uv;for(let W=0;W<G.count;W++)G.setX(W,1-G.getX(W));G.needsUpdate=!0}if(_&&_u(k,Un[y.name===we.materials.houseRearDoor?1:0]),(y?.name===we.materials.boat||y?.name===we.materials.rope)&&Ud(k,r,y.name===we.materials.rope),!I&&!C&&y&&k.color.copy(y.emissive&&y.emissive.getHex()?y.emissive:y.color),(S||M)&&(r.renderOrder=1),M&&(r.userData.treeCards=!0),Q&&(r.userData.treeBark=!0),M&&(k.alphaTest=.5,k.transparent=!1,C||console.warn("tree cards: no COLOR_0 in the GLB - the per-card tint is missing (re-run scripts/export_web.sh)"),I||console.warn("tree cards: no atlas texture in the GLB")),y?.name?.startsWith(we.prefixes.houseWindow)){r.geometry.boundingBox||r.geometry.computeBoundingBox();let G=u1(r.geometry.boundingBox);r.geometry.attributes.position.count>4&&(k.polygonOffset=!0,k.polygonOffsetFactor=1,k.polygonOffsetUnits=0),k.onBeforeCompile=W=>{W.uniforms.uWindowSky=Lp,W.uniforms.uSkyShift=ir.shift,W.uniforms.uSkyNear=ir.near,W.uniforms.uVisibleSun=e0,W.uniforms.uVisibleSunOn=pf;let q=uc.materials[y.name]||{reflection:1,blur:1};W.uniforms.uGlazing={value:new Le(q.reflection,q.blur)},W.uniforms.uRoomPaint=t0,W.uniforms.uDrape={value:G},W.uniforms.uRoomSettings={value:new Le(q.interior||0,q.roomVariation||0)},W.uniforms.uBlindOpening={value:q.blindOpening||0},W.uniforms.uFrontDaylight={value:q.frontDaylight||0},W.uniforms.uRoomSun=_t,W.uniforms.uFrontGlazing={value:q.frontGlazing||0},W.uniforms.uSideCurtains={value:q.sideCurtains||0},W.uniforms.uGlazingLift={value:q.lift||0},W.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+W.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),W.fragmentShader=Pi+S0+M0+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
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
            ${d1}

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
          #include <opaque_fragment>`)},k.customProgramCacheKey=()=>"painted-window-glass-v368b"}r.userData.uniformPlaster&&cd(k,Je,nl,_t,Lt,No,Jt);let L=!!y?.name?.startsWith(we.prefixes.houseChimney),F=!!y?.name?.startsWith(we.prefixes.houseFlashing);(L||F)&&Fu(k,Je,_t,Lt,No,Jt,F);let D=r.name.includes(we.substrings.bench);D&&yu(k,_t,Lt,No,Jt);let z=!!y?.name?.startsWith(we.prefixes.houseGarden);if(z&&ec(k,_t,Lt,No,Jt,null,y.name===we.materials.doorStep),y?.name?.startsWith(we.materials.houseSillFlowers)&&(r.visible=!1),r.material=k,r.userData.basic=k,r.userData.oilTree=T,r.userData.keepPainted=z||D||L||F||r.userData.uniformPlaster||C&&!I||S||!T&&(Q||R),fa.push(r),Vu(r.name,y?.name)){if(r.castShadow=!(qe&&(Q||r.name.includes(we.substrings.clothes))),r.receiveShadow=!0,qe&&(Q||r.name.includes(we.substrings.clothes))&&Dn.push(r),qe&&Q&&(r.userData.lightenRatio=.1,r.userData.lightenError=.06),qe&&r.name.includes(we.substrings.clothes)&&(r.userData.lightenRatio=.3),r.name.includes(we.substrings.house)?(gp(r,xo.pad,"house"),va.addOccluder(r)):r.name.includes(we.substrings.bench)&&gp(r,1.9),r.name.includes(we.substrings.bench)){let G=new j(1,0,0).transformDirection(r.matrixWorld),W=new j(0,0,1).transformDirection(r.matrixWorld),q=r.geometry.boundingBox.getCenter(new j).applyMatrix4(r.matrixWorld),K=r.geometry.attributes.position,O=new j,X=-1e9;for(let ee=0;ee<K.count;ee++)X=Math.max(X,O.fromBufferAttribute(K,ee).applyMatrix4(r.matrixWorld).y);let oe=new Map;for(let ee=0;ee<K.count;ee++){if(O.fromBufferAttribute(K,ee).applyMatrix4(r.matrixWorld),O.y<X-.12)continue;let ae=O.clone().sub(q).dot(G),te=Math.round(ae/.05),$=oe.get(te);(!$||O.y>$.y)&&oe.set(te,{a:te*.05,y:O.y,f:O.clone().sub(q).dot(W)})}Jc.setPerch({c:q,along:G,front:W,bins:[...oe.values()].sort((ee,ae)=>ee.a-ae.a)})}else r.name.includes(we.substrings.clothes)&&Px(r,1.8);r.name.includes(we.substrings.bench)&&va.addBench(r)}else r.receiveShadow=!0;if(T&&R&&(r.receiveShadow=!0),r.name===we.nodes.meadow||r.parent?.name===we.nodes.meadow){let Qe=function(de,He){let Ne=1/0,ot=1/0,Oe=1/0,mt=-1/0,ut=-1/0,Nt=-1/0;for(let At=de*3;At<He*3;At+=3){let ct=De[At],yo=De[At+1],qt=De[At+2];Ne=Math.min(Ne,ct),ot=Math.min(ot,yo),Oe=Math.min(Oe,qt),mt=Math.max(mt,ct),ut=Math.max(ut,yo),Nt=Math.max(Nt,qt)}return{min:[Ne,ot,Oe],max:[mt,ut,Nt]}},G=c(r).getObjectByName(we.nodes.meadowTable),W=G&&(G.geometry||G.children[0]?.geometry);if(!W){console.warn("meadow repack: no WEB_meadow_table");return}let q=r.geometry,K=q.userData||{};no({type:"stage",stage:"expanding"});let O=K.patterns||[],X={root:W.attributes.position,col:W.attributes.color||null,ph:W.attributes._phase,cnt:W.attributes._count,pat:W.attributes._pattern},oe=!!q.attributes.color,ee=X.root.count,ae=q.attributes.position.count,te=performance.now();G.updateWorldMatrix(!0,!1);let $=(G.geometry?G:G.children[0]).matrixWorld,Z=new j,me=O.map(de=>de.length/3),ue=O.map(de=>de.join()===Ci?bA:de),le=ju(q,r.scale,o,Qo,co?.footprint),pe=Ef,{fileStart:he,bph:Te,capacity:Fe}=await qh(X.cnt,X.ph,pe,$o),ke=new Int16Array(Fe*4),ie=oe?null:new Uint8Array(Fe*3),ge=new Uint16Array(Fe),re=0,se=O.map(de=>bh(Math.max(...de)+1,de,Ci)),Ce=[],Se=[],Be=new Uint32Array(ee+1),De=new Float32Array(ee*3);for(let de=0;de<ee;de++){(de&16383)===0&&de&&await $o({type:"stage",stage:"expanding",frac:.6*de/ee});let He=Math.round(X.root.getX(de)*32767),Ne=Math.round(X.root.getY(de)*32767),ot=Math.round(X.root.getZ(de)*32767);Z.set(He,Ne,ot).divideScalar(32767).applyMatrix4($),De[de*3]=Z.x,De[de*3+1]=Z.y,De[de*3+2]=Z.z;let Oe=he[de+1]-he[de],mt=Te[de];if(Be[de]=re,Te[de]=mt===65535?0:mt,pe&&Te[de]>=Bl)continue;let ut=le(Z.x,Z.y,Z.z,he[de],Oe,Te[de]/65535),Nt=ut?Oe:pe?0:Oe&1;if(!Nt)continue;let At=ut?Yu(Z.x,Z.y,Z.z,o,lo,q.attributes.position,he[de],r.scale):0,ct=Ne+Math.round(At*(32767/$.elements[5]));ut&&se[X.pat.getX(de)]&&(Ce.push(re),Se.push(Oe),Bh(q.attributes.position,he[de],Oe,Z.y,lo(Z.x,Z.z),r.scale));let yo=Eh(ut,Oe===8&&O[X.pat.getX(de)]?.join()===Ci);for(let qt=0;qt<Nt;qt++){let ho=(re+qt)*4;ke[ho]=He,ke[ho+1]=ct,ke[ho+2]=ot,ke[ho+3]=yo,ge[re+qt]=mt}if(ie){let qt=Math.round(X.col.getX(de)*255),ho=Math.round(X.col.getY(de)*255),kr=Math.round(X.col.getZ(de)*255);for(let Oo=0;Oo<Nt;Oo++)ie[(re+Oo)*3]=qt,ie[(re+Oo)*3+1]=ho,ie[(re+Oo)*3+2]=kr}re+=Nt}Be[ee]=re,he[ee]!==ae&&console.warn("meadow repack: vertex count mismatch",he[ee],ae);let ne=de=>Be[de+1]>Be[de]&&ke[Be[de]*4+3]!==0;{let de=new j,He=new $t,Ne=new j;$.decompose(de,He,Ne),Math.abs(He.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),li.c.value.copy(de),li.h.value.copy(Ne)}q.attributes._height&&!q.attributes._height4&&(q.setAttribute("_height4",q.attributes._height),q.deleteAttribute("_height"));let ve={},Ae=de=>{let He=de.isInterleavedBufferAttribute?de.data.array:de.array,Ne=de.itemSize,ot=de.isInterleavedBufferAttribute?de.data.stride:Ne,Oe=de.isInterleavedBufferAttribute?de.offset:0,mt=new He.constructor(re*Ne);for(let ut=0;ut<ee;ut++){let Nt=Be[ut+1]-Be[ut];if(!Nt)continue;let At=Be[ut]*Ne,ct=he[ut]*ot+Oe;for(let yo=0;yo<Nt;yo++,At+=Ne,ct+=ot)for(let qt=0;qt<Ne;qt++)mt[At+qt]=He[ct+qt]}return new Ue(mt,Ne,de.normalized)},Me=await Vh(q.attributes,Be,he,$o,!pe);if(Me)ve.position=Me.position,Ih(Me.position.array,Ce,Se);else for(let[de,He]of Object.entries(q.attributes))ve[de]=re<ae?Ae(He):He;pe&&await $o(),ve._root3q=new Ue(ke.subarray(0,re*4),4,!0),ve._phase=new Ue(ge.subarray(0,re),1,!0),ie&&(ve.color=new Ue(ie.subarray(0,re*3),3,!0));let V=(de,He,Ne)=>de.isInterleavedBufferAttribute?new Pn(de.data,de.itemSize,de.offset+He*de.data.stride,de.normalized):new Ue(de.array.subarray(He*de.itemSize,Ne*de.itemSize),de.itemSize,de.normalized),fe=W.userData||{},be=jd(ve,Be,r.scale,$,Jp.value,dt),Re=fe.bladeChunks&&fe.bladeChunks.length?fe.bladeChunks:[{bladeStart:0,bladeCount:ee}],tt=[];for(let de=0;de<Re.length;de++){let He=Re[de],Ne=He.bladeStart+He.bladeCount,{min:ot,max:Oe}=Qe(He.bladeStart,Ne),mt=He.max?[0,1,2].map(ct=>Math.max(He.max[ct]-Oe[ct],ot[ct]-He.min[ct],0)):[1,1,1],ut=Math.ceil(He.bladeCount/4),Nt=pe?Be:he,At=He.bladeStart;for(;At<Ne;){let ct=At,yo=0;for(;ct<Ne&&ct-At<ut;){let bt=Nt[ct+1]-Nt[ct];if(yo+bt>65535)break;yo+=bt,ct++}ct===At&&(ct=At+1);let qt=1048576,ho=be(At,ct),{tileOf:kr}=ho,Oo=new Float64Array(ct-At),wo=0,vn=0,lr=0;for(let bt=At;bt<ct;bt++)ne(bt)&&(Oo[wo++]=(kr[bt-At]*65536+Te[bt])*qt+(bt-At),vn+=me[X.pat.getX(bt)]||0,lr+=ue[X.pat.getX(bt)]?.length||0);Oo.subarray(0,wo).sort();let ya=new Uint16Array(vn*3+lr),wa=new Float32Array(wo),Ea=new Uint32Array(wo),Ai=new Uint32Array(wo),gs=vn*3,vs=Be[At],Ln=Be[ct],xs=0,ba=0,ys=gs;ho.first=new Uint32Array(ho.groups[0].length+1).fill(wo),delete ho.tileOf;for(let bt=0;bt<wo;bt++){let Y=At+Oo[bt]%qt,J=Te[Y];for(;ba<=kr[Y-At];)ho.first[ba++]=bt;let ce=O[X.pat.getX(Y)],ye=Be[Y]-vs;for(let _e=0;_e<ce.length;_e++)ya[xs++]=ye+ce[_e];wa[bt]=Math.fround(J/65535),Ea[bt]=xs;let Ee=ue[X.pat.getX(Y)];for(let _e=0;_e<Ee.length;_e++)ya[ys++]=ye+Ee[_e];Ai[bt]=ys}let{min:ui,max:di}=Qe(At,ct);for(let bt=0;bt<3;bt++)ui[bt]-=mt[bt],di[bt]+=mt[bt];tt.push({vA:vs,vB:Ln,index:ya,min:ui,max:di,lodR1:wa,lodEnd:Ea,slimEnd:Ai,whole:gs,cells:ho}),At=ct}await $o({type:"stage",stage:"expanding",frac:.6+.4*(de+1)/Re.length})}G.removeFromParent(),W.dispose(),Ye.meadow=performance.now(),console.info(`meadow repack: ${ee} blades, ${re+" of "+ae+(pe?" verts (phone: half the blades)":" verts")}, ${O.length} patterns, ${tt.length} sub-chunks (uint16) expanded in ${(performance.now()-te).toFixed(0)} ms`),r.updateWorldMatrix(!0,!1);let Ge=new j;r.matrixWorld.decompose(new j,new $t,Ge),k.vertexColors=!0,k.needsUpdate=!0,la(k,"blade",!0,Ge.toArray(),!0,!0,!0);let et=[];tt.forEach((de,He)=>{let Ne=new at;for(let[mt,ut]of Object.entries(ve))Ne.setAttribute(mt,V(ut,de.vA,de.vB));Me&&Me.paint(Ne,de.vA,de.vB),Ne.setIndex(new Ue(de.index,1)),de.index=null;let ot=new pt;ot.min.set(...de.min).divide(r.scale),ot.max.set(...de.max).divide(r.scale),Ne.boundingBox=ot,Ne.boundingSphere=ot.getBoundingSphere(new Zt),Ne.userData=q.userData;let Oe;He===0?(Oe=r,r.geometry=Ne):(Oe=new Ie(Ne,r.material),Oe.name=r.name+"_c"+He,Oe.userData=r.userData,Oe.castShadow=r.castShadow,Oe.receiveShadow=r.receiveShadow,r.parent.add(Oe),Oe.position.copy(r.position),Oe.quaternion.copy(r.quaternion),Oe.scale.copy(r.scale),fa.push(Oe)),et.push(Oe),en.push({mesh:Oe,c:de})}),q.dispose(),console.info(`blades: ${et.length} frustum-culled sub-chunks`),r.userData.keepPainted=!0,r.userData.shadowRole={material:y?.name,cast:!1,receive:!0,response:"meadow"};return}if(r.name===we.nodes.meadowTable||r.parent?.name===we.nodes.meadowTable){r.visible=!1;return}let N=(y?.name||"").startsWith(we.prefixes.housePart);if(C&&!I&&!z&&!N){r.updateWorldMatrix(!0,!1);let G=new j;r.matrixWorld.decompose(new j,new $t,G),Zx(r,Ir.points,G),la(k,"blade",!!r.geometry.attributes._height,G.toArray(),!!r.geometry.attributes._phase,!!r.geometry.attributes._root),r.geometry.attributes._root||console.warn("meadow: no _root attribute - blade LOD inactive (run scripts/optimize_glb.sh)"),e5(r),r.geometry.attributes._phase||console.warn("meadow: no _phase attribute in the GLB - blades fall back to a patch-scale pseudo-random (re-export for per-blade wind)")}else if(S){r.updateWorldMatrix(!0,!1);let G=new j;r.matrixWorld.decompose(new j,new $t,G);let W=await GA(r,$o);if(W){if(k.map=null,k.transparent=!1,la(k,"petal",!0,G.toArray(),!1,!0),Kc){let K=r.geometry.attributes._flower_root;Kc.attach(r,O=>{let X=Math.sin(K.getX(O)*12.9898+K.getZ(O)*78.233)*43758.5453;return X-Math.floor(X)})}r.castShadow=!1;let q=PA(r,W,!!Kc);q&&(si.push(q),fa.push(...q.meshes)),qe&&Dn.push(r,...q?.meshes||[])}else k.alphaTest=.5,k.forceSinglePass=!0}else if(r.parent&&r.parent.name===we.nodes.island&&I&&!S){if(Qo){let G=Xu(r,o,ga.island,Rr.level.value);an(G.material,_t,Lt,Jt,{leafy:!0}),Xe.add(G)}co&&co.sampleGround(r),xo.grid||setTimeout(()=>{xo.grid||Gx(r)},1500)}else if(r.name===we.nodes.tree||Q){let G=await Ep(r);kt.init(G),uf.push(r);{let K=r.geometry.attributes.position,O=G.min.y+.04*(G.max.y-G.min.y),X=0,oe=0,ee=0;for(let ae=0;ae<K.count;ae++)K.getY(ae)<=O&&(X+=K.getX(ae),oe+=K.getZ(ae),ee++);xo.trunk={x:ee?X/ee:kt.cx,z:ee?oe/ee:kt.cz,r:2.2,top:kt.base+.55*kt.height},console.log(`tree: root (${xo.trunk.x.toFixed(2)}, ${xo.trunk.z.toFixed(2)}) from ${ee} verts, crown centre (${kt.cx.toFixed(2)}, ${kt.cz.toFixed(2)}), ${kt.height.toFixed(1)} m tall`)}let W=Fl(r.geometry);la(k,"tree",!1,[1,1,1],!1,!1,!1,W);let q=new Nr({depthPacking:Hr,side:lt});if(la(q,"tree",!1,[1,1,1],!1,!1,!1,W),q.customProgramCacheKey=()=>"wood-depth-v166",Q&&Xo(r.geometry,"_sroot")){let K=(O,X)=>{let oe=O.onBeforeCompile;O.onBeforeCompile=ee=>{oe&&oe(ee),ee.uniforms.uCrownMask=ua.mask,ee.uniforms.uCrownBox=ua.box,ee.uniforms.uLeafKeep=ln.uniforms.uLeafKeep,ee.uniforms.uBarkFlat=yp,ee.vertexShader=jl+Wx+ee.vertexShader.replace("#include <project_vertex>",Ox+qx+"#include <project_vertex>"),X&&(ee.fragmentShader=`uniform vec3 uBarkFlat; varying float vGirth;
`+km+ee.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`+Tm))}};K(k,!0),K(q,!1),q.customProgramCacheKey=()=>"wood-depth-v346"}r.customDepthMaterial=q}else if(M){let G=await Ep(r);kt.init(G),uf.push(r);let W=Fl(r.geometry);la(k,"tree",Xo(r.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,W),T&&R&&xp(I);let q=k.onBeforeCompile;if(k.onBeforeCompile=K=>{if(q&&q(K),T){K.uniforms.uOilSun=_t,K.uniforms.uOilLive=Jt,K.uniforms.uCanopyC=Gc.centers,K.uniforms.uCanopyR=Gc.radii,K.uniforms.uCanopyRight=Gc.right,K.uniforms.uCanopyDepth=Gc.depth;let O=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
`,oe=Xo(r.geometry,"_leaf_pivot")?vp:"";oe&&(K.uniforms.uCrownMask=ua.mask,K.uniforms.uCrownBox=ua.box,K.uniforms.uLeafKeep=ln.uniforms.uLeafKeep);let ee=Xo(r.geometry,"_leaf_seed");K.vertexShader=X+(oe?jl:"")+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed;
`+K.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`${oe}
             vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${Xo(r.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${ee?"_leaf_seed":"0.5"};
             #include <project_vertex>`),K.fragmentShader=No+O+Y1+`uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed; varying float vLightBias;
            `+K.fragmentShader.replace("#include <map_fragment>",Yl).replace("#include <opaque_fragment>",`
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
              #include <opaque_fragment>`)}K.fragmentShader=K.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},T){let K=new Nr({depthPacking:Hr,map:I,alphaTest:.5,side:lt});la(K,"tree",Xo(r.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,W);let O=K.onBeforeCompile;K.onBeforeCompile=X=>{O(X),Xo(r.geometry,"_leaf_pivot")&&(X.uniforms.uCrownMask=ua.mask,X.uniforms.uCrownBox=ua.box,X.uniforms.uLeafKeep=ln.uniforms.uLeafKeep,X.vertexShader=jl+X.vertexShader.replace("#include <project_vertex>",vp+`
#include <project_vertex>`)),X.fragmentShader=X.fragmentShader.replace("#include <map_fragment>",Yl)},K.customProgramCacheKey=()=>"leaf-depth-v223-"+r.name,r.customDepthMaterial=K}k.customProgramCacheKey=()=>"treecards-"+r.name,console.log(`tree cards: ${r.geometry.attributes.position.count} verts, tint ${C?"COLOR_0":"none"}, canopy ${kt.height.toFixed(1)} m x ${kt.uWidth.value.toFixed(1)} m`)}else r.name.includes(we.substrings.clothes)&&(r.userData.shadowDynamic=!0,n1(k),Et.pending=r);let P=C&&!I&&!z&&!(y?.name||"").startsWith(we.prefixes.housePart)||S,H=r.userData.uniformPlaster||L||F||D||z||M||P;H||an(k,_t,Lt,Jt,{wind:r.name===we.nodes.tree||Q,turf:r.parent?.name===we.nodes.island,glass:!!y?.name?.startsWith(we.prefixes.houseWindow),roof:y?.name===we.materials.roofPaint1||y?.name===we.materials.roofPaint2,bark:Q,soft:r.name.includes(we.substrings.clothes),stiff:qe&&r.name.includes(we.substrings.clothes),skim:y?.name===we.materials.boat||y?.name===we.materials.pier,trim:y?.name===we.materials.houseRoofEdgeTrim,houseCentre:new j(...nl.center),ground:r.parent?.name===we.nodes.island?Qo:null,bank:{level:Rr.level,time:Ro.t}}),r.userData.keepPainted=!0,r.userData.shadowRole={material:y?.name,cast:r.castShadow,receive:r.receiveShadow,response:M?"translucent canopy":P?"meadow":H?"authored sun/fill":"shared sun/fill"};let U=r.geometry.userData.lod&&s.get(r.geometry.userData.lod.id);U&&Qr?U.near?r.userData.lodPending={near:U.near,far:U.far||null}:U.far&&(r.userData.lod={near:r.geometry.index,far:U.far,on:"near"},Qr.add(r)):Tn&&!U&&!P&&!M&&!S&&r.geometry.index&&r.geometry.index.count>=Ol*3&&Tn.push(r),Aa&&!P&&!M&&!S&&r.geometry.index&&r.geometry.index.count>=Ol*3&&Aa.push(r)},f=[];t.traverse(r=>{r.isMesh&&f.push(r)});let d=[],u=performance.now();for(let r=0;r<f.length;r++){let p=f[r];performance.now()-u>4&&(no({type:"stage",stage:"building",frac:r/f.length}),await cn(),u=performance.now()),Af=performance.now();let y=performance.now();await a(p),ht&&d.push([p.name,Math.round(performance.now()-y)])}ht&&(Ye.visits=d.sort((r,p)=>p[1]-r[1]).slice(0,8)),Ye.visited=performance.now(),Xe.add(t),rf.push(t),Ve.doors=(()=>{let r=t.getObjectByName(we.nodes.house);return r?Un.map(p=>r.localToWorld(new j(...p.at))):[]})(),n&&(Ve.view=ep(n,xt)),Ve.door=Ve.doors[0]||null;{let r=t.getObjectByName(we.nodes.house);if(r){r.updateWorldMatrix(!0,!1);let p=r.matrixWorld.clone().invert(),y=new j;us.setKeepOut((I,C)=>(y.set(I,r.matrixWorld.elements[13],C).applyMatrix4(p),y.x>-5.3&&y.x<8.32&&y.z>-8.18&&y.z<1.16))}}let A,i=!1;Ve.prefetch=()=>{if(i||Ze.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;i=!0;let r=FA(oi);A=caches.open("isola-world").then(async p=>{if(await p.match(r))return null;let y=await fetch(r,{priority:"low"});if(!y.ok)return null;let I=0,C=oi?2462296:2175484,R=await(y.body&&typeof TransformStream=="function"?new Response(y.body.pipeThrough(new TransformStream({transform(T,M){I+=T.byteLength,Ve.state==="loading"&&(Ve.progress=Math.max(Ve.progress||0,.55*Math.min(I/C,1))),M.enqueue(T)}}))):y).blob();return R.size!==(oi?2462296:2175484)?null:(p.put(r,new Response(R)).catch(()=>{}),R)}).catch(()=>null),A.then(()=>setTimeout(()=>{A=null},15e3))},Ve.load=async()=>{if(Ve.state!=="idle"||Ze.has("nohouse"))return;Ve.state="loading",Ve.t0=performance.now();let r=Ve.T={};Ve.progress=0;let p=A;A=null;let y,I=ds;try{if(y=t5(),oi){let Q=new sa().setWorkerLimit(fi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(je);I=new Ii().setMeshoptDecoder(pa).setKTX2Loader(Q)}let{loadInterior:C}=await import("./interior-LANKVKFY.js");await C({approaching:p,yieldTask:cn,THREE:Je,scene:Xe,loader:I,phone:oi,still:Wo,levelsWorker:Ze.has("nolevels")?null:new URL("./simplify-worker.js?v="+zn,import.meta.url).href,onProgress:Q=>{Ve.T===r&&Ve.state==="loading"&&(Ve.progress=Math.max(Ve.progress,Q))},root:t,collide:xo,memoryTier:qe,marks:r,lookat:vf,pose:Ze.get("interior"),renderer:je,camera:Ke,fly:gn,clipAlso:[we.nodes.meadow,we.nodes.island],roof:{box:Uc,names:we}}),Ve.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-Ve.t0)} ms`),Ve.pending&&(Gr().show("100%",null),window.HOUSE_WALK.enter())}catch(C){Ve.state="failed",Gr().hide(),console.error("the house failed to load",C)}finally{Ve.pending&&(Ve.pending=!1,mn.releaseMovement()),y?.(),I!==ds&&I.ktx2Loader.dispose()}},Ze.has("interior")&&Ve.load();let l=()=>{--ff===0&&pa.useWorkers?.(0),da&&da.dispose()},m=async()=>{let r=y=>no({type:"stage",stage:"warming",frac:y}),p;for(let y=0;y<2;y++)try{r(.035),p=await(Wc||(hs||t2()).then(I=>bp(I,fi)));break}catch(I){console.warn("meadow load",I),await Promise.allSettled([ki(Tp),ki(Dp)])}finally{Wc=hs=null}if(l(),!p){wh("The meadow could not load.");return}{r(.09);let y=p.scene;p=null,y.userData.terrainProfile!==ha.version&&console.warn("meadow: terrain profile "+y.userData.terrainProfile+" vs the core's "+ha.version);let I=[];y.traverse(C=>{C.isMesh&&I.push(C)});for(let C of I)await $o(),await a(C);if(r(.19),co&&co.clearMeadow(y,CA),ka(y,new Set),en.length&&!Ze.has("capture")){y.updateMatrixWorld(!0);let C=en[0].mesh,Q=[...SA(),Cf.material(C.material)].filter(R=>R!==C.material).map(R=>kA(C,R));await x0(Je,je,Xe,y,Q,"meadow",null,R=>r(.19+.19*R)).catch(R=>console.warn("meadow staging",R))}Xe.add(y),rf.push(y),Ye.meadowReady=performance.now(),NA().then(C=>{C&&console.info(`cache: ${C} old world file${C>1?"s":""} removed`)})}};{let r=await Kx,p=null,y=null;if(t.traverse(I=>{I.isMesh&&I.userData.treeBark&&I.geometry.attributes._tree_id&&(p=I),I.isMesh&&I.userData.treeCards&&I.geometry.index&&Xo(I.geometry,"_leaf_pivot")&&(y=I)}),p&&r&&Lm(r,ia(p.geometry),y&&ia(y.geometry)))if(yp.value.setRGB(...r.flat),Cm(p.geometry,Float32Array.from(r.girth,I=>I>=255?1:I/1e3)),p.geometry.userData.pruned===(qe?"phone":"full")){if(Ye.treePrune={mode:"baked"},y){let I=Ll(y.geometry,"_leaf_seed");ln.attach(y,C=>I.getX(C),!0)}}else{let I=R=>Vx(t,ln.keep,r,R==="off"?null:T=>{let M=r.unitOf1[T];return M!==65535&&(r.flags[M]&(R==="all"?1:2))!==0},$o),C=new Map;for(let R of ht?zc:[dt.treePrune])await cn(),C.set(R,await I(R));await cn(),ms=Fm({data:r,bark:p,leaf:y,leafLod:ln,leafRows:y&&ia(y.geometry),judge:R=>C.get(R),keepFull:ht});let Q=ms.apply(dt.treePrune);Ye.treePrune=Q,console.info(`crown (${Q.mode}): ${Q.shootsDropped} of ${Q.shoots} shoots out (${Q.judged} judged bare or outside), bark ${Q.bark[0]} -> ${Q.bark[1]} tris${Q.barkFar?`, its far level ${Q.barkFar[0]} -> ${Q.barkFar[1]}`:""}, leaves ${Q.leaf?Q.leaf[0]+" -> "+Q.leaf[1]:"-"} tris (drawn ${Q.leavesDrawn}) in ${Q.ms} ms`)}else if(p&&console.warn("tree-prune.bin does not fit this world file; the crown is drawn whole"),y){let I=Ll(y.geometry,"_leaf_seed");ln.attach(y,C=>I.getX(C))}if(ht&&(window.CROWN_PRUNE=ms),p&&!p.castShadow){let I=l1(p.geometry.attributes.position,na.trunk_base_world,10.5);I&&(Xe.add(I),Dn.push(I))}}Ye.twigs=performance.now(),await cn();let h=W1(t,we);if(h){if(to.has("warp"))for(let r of h.spots)r.add(Yx(r,Uc));Jc.setRoof(h.spots,h.yaw)}t.traverse(r=>{r.isMesh&&r.material?.name===we.materials.chimneyFlue&&r.material.color.setHex(1971729)});{let r=t.getObjectByName(we.nodes.house),p=null;if(t.traverse(y=>{y.isMesh&&y.material?.name===we.materials.doorStep&&(p=y)}),r){r.updateWorldMatrix(!0,!1);let y,I,C=[];r.traverse(z=>{z.material?.name?.startsWith(we.prefixes.houseWindow)&&z.geometry.attributes.position.count===4&&C.push(z),z.material?.name===we.materials.houseRearDoor&&(y=z),z.material?.name===we.materials.housePaintRetint&&(I=z)}),th(t,we,r);let Q=XA(),R=$A(),T=new dr().setFromMatrix4(r.matrixWorld).invert();for(let z of[Q,R])ec(z.material,_t,Lt,No,Jt,null,z===R),z.userData.houseWarp=!0,z.castShadow=!0,z.userData.keepPainted=!0,r.add(z),As.add(z);Q.geometry.boundingSphere.radius+=.09,Q.customDepthMaterial=new Nr({depthPacking:Hr,side:lt});for(let z of[Q.material,Q.customDepthMaterial])Su(z,un,Ro.t,T);dd(Je,y,z=>an(z,_t,Lt,Jt),I,r,C);let{w:M,d:S}=Br,k=r.localToWorld(new j(Br.x,0,Br.z)),_=new j(1,0,0).transformDirection(r.matrixWorld),L=new j(0,0,1).transformDirection(r.matrixWorld),F=new Le(_.x,_.z).normalize();An.c.value.set(k.x,k.z,F.x,F.y),An.half.value.set(M/2+.06,S/2+.06),Qo&&(Qo.uniforms.uStoneFrame.value.copy(An.c.value),Qo.uniforms.uStoneHalf.value.set(M/2,S/2));let D=r.localToWorld(new j((xt.x[0]+xt.x[1])/2,0,(xt.z[0]+xt.z[1])/2));if(An.hc.value.set(D.x,D.z,F.x,F.y),An.hh.value.set((xt.x[1]-xt.x[0])/2-.42,(xt.z[1]-xt.z[0])/2-.42),Qo&&(Qo.uniforms.uHomeFrame.value.copy(An.hc.value),Qo.uniforms.uHomeHalf.value.copy(An.hh.value)),p){p.updateWorldMatrix(!0,!1);let z=p.geometry.index?p.geometry.toNonIndexed():p.geometry.clone(),N=r.matrixWorld.clone().invert().multiply(p.matrixWorld),P=z.attributes.position,H=new j,U=new j,G=[],W=-1e9,q=1e9;for(let O=0;O<P.count;O+=3){let X=0,oe=0;for(let ae=0;ae<3;ae++)H.fromBufferAttribute(P,O+ae).applyMatrix4(N),X+=H.x/3,oe+=H.z/3;if(!(X>1.3&&X<3.16&&oe>.62&&oe<1.56)){G.push(O);continue}for(let ae=0;ae<3;ae++)U.fromBufferAttribute(P,O+ae).applyMatrix4(p.matrixWorld),W=Math.max(W,U.y),q=Math.min(q,U.y)}if(W>-1e8){let O=new at;for(let[te,$]of Object.entries(z.attributes)){let Z=new $.array.constructor(G.length*3*$.itemSize);G.forEach((me,ue)=>Z.set($.array.subarray(me*$.itemSize,(me+3)*$.itemSize),ue*3*$.itemSize)),O.setAttribute(te,new Ue(Z,$.itemSize,$.normalized))}p.geometry.dispose(),p.geometry=O,q-=.23;let X=W-q,oe=Bu(M,X,S);oe.applyMatrix4(new nt().makeBasis(_,new j(0,1,0),L).setPosition(k.x,q+X/2,k.z)),oe.applyMatrix4(p.matrixWorld.clone().invert());let ee=p.material.clone();ec(ee,_t,Lt,No,Jt),Iu(ee);let ae=new Ie(oe,ee);ae.name="IQ_door_step_stone",ae.castShadow=p.castShadow,ae.receiveShadow=p.receiveShadow,ae.userData={...p.userData},ae.position.copy(p.position),ae.quaternion.copy(p.quaternion),ae.scale.copy(p.scale),p.parent.add(ae)}let K=Un.find(O=>O.tint&&O.frame===we.materials.doorStep);if(K){let O=p.geometry.index?p.geometry.toNonIndexed():p.geometry,X=O.attributes.position,oe=r.matrixWorld.clone().invert().multiply(p.matrixWorld),ee=new j,ae=[],te=[];for(let $=0;$<X.count;$+=3){let Z=0,me=0,ue=0,le=1e9;for(let he=0;he<3;he++)ee.fromBufferAttribute(X,$+he).applyMatrix4(oe),Z+=ee.x/3,me+=ee.y/3,ue+=ee.z/3,le=Math.min(le,ee.y);(Z>K.x[0]-.08&&Z<K.x[1]+.08&&ue>K.hinge[1]-.105&&ue<K.hinge[1]+.035&&le>K.y[0]-.025&&me>K.y[0]+.01?te:ae).push($)}if(te.length){let $=pe=>{let he=new at;for(let[Te,Fe]of Object.entries(O.attributes)){let ke=new Fe.array.constructor(pe.length*3*Fe.itemSize);pe.forEach((ie,ge)=>ke.set(Fe.array.subarray(ie*Fe.itemSize,(ie+3)*Fe.itemSize),ge*3*Fe.itemSize)),he.setAttribute(Te,new Ue(ke,Fe.itemSize,Fe.normalized))}return he},Z=$(ae),me=$(te);for(let pe of[Z,me])pe.computeBoundingSphere(),pe.computeBoundingBox();O!==p.geometry&&O.dispose(),p.geometry.dispose(),p.geometry=Z;let ue=p.material.clone();ue.onBeforeCompile=p.material.onBeforeCompile,ue.customProgramCacheKey=p.material.customProgramCacheKey,ue.color.multiply(new ft(...K.tint)),ue.name=p.material.name+"_frame";let le=new Ie(me,ue);le.name="IQ_rear_door_frame",le.castShadow=p.castShadow,le.receiveShadow=p.receiveShadow,le.userData={...p.userData},le.position.copy(p.position),le.quaternion.copy(p.quaternion),le.scale.copy(p.scale),p.parent.add(le)}}}}}console.info("shadow-audit-v166 "+JSON.stringify(fa.map(r=>({name:r.name,...r.userData.shadowRole,movingDepth:!!r.customDepthMaterial}))));{let r=t.getObjectByName(we.nodes.island),p=new pt().setFromObject(r||t);un.init(p)}if(window.S=Xe,window.RENDERER=je,window.CAM=Ke,window.CTRL=gf,window.PHYS={Wind:ps,Grass:un,Tree:kt,Cloth:Et,Part:wf},a2(!0),Ye.halve0=performance.now(),qe){let r=[];y0(Xe,p=>r.push(p),ma);for(let p of r)Qi(p,1024)&&await $o()}Ye.halve=performance.now();let x=Tn&&Tn.length?lp(Xe,Tn):[],g=Aa&&Aa.length?Ap(Aa):null,w=r=>!!r.material?.name?.includes(we.substrings.bark),B=r=>r.name===we.nodes.island||r.parent?.name===we.nodes.island||!!r.geometry.attributes._leaf_pivot||!!r.geometry.attributes._root3q||r===Et.mesh||r===Et.pending;if(Qr&&cr&&!Ze.has("fulldetail")){ni=Vl(Kl(Xe,3e3,B));for(let{o:r}of ni)w(r)&&(r.userData.keepThin=0)}af=QA(fa,we),Vp=[...af,...si.flatMap(r=>r.meshes).map(r=>({mesh:r,drift:.95}))];{let r=t.getObjectByName(we.nodes.house);r&&(r.updateWorldMatrix(!0,!1),sf=Al(r.matrixWorld))}Xe.traverse(r=>{let p=vc(r,we);p&&Wo.add(r,p)});let v=ka(Xe,new Set([(Et.mesh||Et.pending)&&(Et.mesh||Et.pending).geometry,...x.map(r=>r.geometry)]));if(console.info(`memory: ${(v/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Ye.release=performance.now(),to.has("warp")){let r=Uc,p={uHB0:{value:r.min.clone()},uHB1:{value:r.max.clone()}},y=C=>{Object.assign(C.uniforms,p);let Q=/uniform mat4 uShMatrix/.test(C.vertexShader)&&/vShCoord\s*=/.test(C.vertexShader);C.vertexShader=`uniform vec3 uHB0, uHB1;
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
          #include <project_vertex>`)},I=C=>{if(C.userData.warped)return;C.userData.warped=!0;let Q=C.onBeforeCompile,R=C.customProgramCacheKey.bind(C);C.onBeforeCompile=(T,M)=>{Q&&Q(T,M),y(T)},C.customProgramCacheKey=()=>R()+"-warp",C.needsUpdate=!0};Xe.traverse(C=>{if(!(!C.isMesh||!C.userData.houseWarp)){for(let Q of Array.isArray(C.material)?C.material:[C.material])I(Q);C.castShadow&&(C.customDepthMaterial?I(C.customDepthMaterial):(C.customDepthMaterial=new Nr({depthPacking:Hr}),I(C.customDepthMaterial),C.userData.shadowStatic=!0))}})}let E=fa.find(r=>r.userData.treeBark)?.material.map,b=jA(na.trunk_base_world,lo,E);if(an(b.material,_t,Lt,Jt,{bark:!0}),b.castShadow=!0,b.userData.shadowStatic=!0,Xe.add(b),Wo.add(b,.05),As.add(b),Qo&&to.has("grass")){let r=$u(lo,un,o,co?.footprint,ga.island);an(r.material,_t,Lt,Jt,{leafy:!0}),Xe.add(r),Wo.add(r,vc(r,we));let p=o&&Zu(lo,un,o,qe);p&&(an(p.material,_t,Lt,Jt,{turf:!0}),Xe.add(p),Kp.add(p),Wo.add(p,vc(p,we)));{let y=vd(lo,Rr.level.value,(I,C,Q)=>Ns(I,C,o,co?.footprint)<Q,qe);an(y.material,_t,Lt,Jt),Xe.add(y),Wo.add(y,.05),qe&&Dn.push(y)}{let y=H1(lo,{level:Rr.level,time:Ro.t},qe);an(y.material,_t,Lt,Jt,{leafy:!0}),Xe.add(y),y.userData.lod={near:y.geometry.index,far:new Ue(new y.geometry.index.array.constructor(0),1),on:"near"},cf.add(y),Dn.push(y);let I=N1(lo,{level:Rr.level},qe);I.userData.lod={near:I.geometry.index,far:y.userData.lod.far,on:"near"},Xe.add(I),cf.add(I),Dn.push(I)}}if(to.has("tree")){let[r,p,y,I]=await Promise.all([fetch("./tree-grown.bin?v="+fn).then(k=>k.arrayBuffer()).then(sd),fetch("./tree-masses.json?v="+fn).then(k=>k.json()),fetch("./tree-paint-value.json?v="+fn).then(k=>k.json()),new Gn().loadAsync("./tree-paint-value.png?v="+fn)]);I.colorSpace=ur,I.minFilter=Ut,I.generateMipmaps=!1;let C=na.trunk_base_world,Q=r.cutY,R=null,T=null;if(Xe.traverse(k=>{if(k.userData.treeCards&&(R=R||k.material.map,k.visible=!1,k.castShadow=!1),k.userData.treeBark){T=T||k.material.map;let _=k.material,L=_.onBeforeCompile,F=_.customProgramCacheKey.bind(_);_.onBeforeCompile=(D,z)=>{L&&L(D,z),D.vertexShader=`varying float vCutY;
`+D.vertexShader.replace("#include <project_vertex>",`vCutY = (modelMatrix * vec4(transformed, 1.0)).y;
#include <project_vertex>`),D.fragmentShader=`varying float vCutY;
`+D.fragmentShader.replace("void main() {",`void main() {
 if (vCutY > `+Q.toFixed(3)+") discard;")},_.customProgramCacheKey=()=>F()+"-cut",_.needsUpdate=!0,k.castShadow=!1}}),!R){R=da?await da.loadAsync("./tree-leaf-atlas.ktx2?v="+fn):await new Gn().loadAsync("./tree-leaf-atlas.webp?v="+fn),R.flipY=!1,R.colorSpace=mo,R.wrapS=R.wrapT=ws,R.needsUpdate=!0,xp(R);let[k,_]=r.treeBox;kt.init(new pt(new j(...k),new j(..._))),xo.trunk&&(xo.trunk.x=C[0],xo.trunk.z=C[2])}let M=y.base,S={tex:I,box:new vt(M[0]+y.x0,M[1]+y.y0,1/(y.x1-y.x0),1/(y.y1-y.y0))};for(let k of ad({grown:r,atlas:R,barkMap:T,leafCutout:Yl,domes:p.masses,sun:_t,shadow:Lt,shadowFrag:No,tree:kt,time:Ro.t,paint:S,trunk:{cutY:Q,uv:r.run,base:C},wind:ps,sceneSun:_t,sceneLive:Jt}))Xe.add(k)}(async()=>{no({type:"stage",stage:"warming"});let r=Promise.resolve(null);co&&(r=co.build().catch(M=>(console.error("station failed",M),null)));try{await m()}catch(M){console.error("meadow",M),nr("The meadow could not load.");return}let p=await r;co&&p&&(As.add(co.picnic),As.add(co.seat)),await cn();try{await dn.prepare(Xe,Ke)}catch(M){console.warn("compileAsync",M)}Ye.compiled=performance.now();let y=[];if(y0(Xe,M=>{!M.isDataTexture&&!M.isVideoTexture&&!M.isCubeTexture&&M.version&&M.image?.width&&M.image?.height&&M.image.complete!==!1&&y.push(M)}),await DA(je,y,M=>no({type:"stage",stage:"warming",frac:.415+.15*M})),Ye.uploaded=performance.now(),Ye.programs=await _A(je,cn),Ye.bindings=performance.now(),!Ze.has("capture")){let M=f.filter(S=>S.visible&&!S.isSkinnedMesh&&!S.geometry.userData.dynamic&&!Array.isArray(S.material)&&S.geometry.attributes.position?.count>=16e3);if(M.length){let S=k=>no({type:"stage",stage:"warming",frac:.565+.185*k});await x0(Je,je,Xe,new Yt,M,"island",null,S).catch(k=>console.warn("island staging",k))}}Ye.staged=performance.now(),no({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(M=>requestAnimationFrame(M));let I=performance.now();Sf(),Ye.warm=[Math.round(performance.now()-I)],no({type:"stage",stage:"warming",frac:.94});let C=zA(je.getContext());if(Et.pending){let M=Et.pending;await Et.prepare(M,cn),Et.pending=null;let S=c1(_=>an(_,_t,Lt,Jt));if(Xe.add(S),As.add(S),qe&&(S.castShadow=!1,Dn.push(S)),!M.castShadow){let _=f1(Et);_&&(Xe.add(_),Dn.push(_))}let k=M.userData.lodPending;if(k&&Qr){M.userData.lodPending=null;for(let _ of["near","far"])k[_]&&(k[_]=Et.line.thin(k[_]));M.userData.lod={near:k.near,far:k.far,on:"near"},M.geometry.setIndex(k.near),Qr.add(M)}}await C,no({type:"stage",stage:"warming",frac:1}),await cn(),Ye.warmed=performance.now(),w0(Xe,je,ma),setTimeout(()=>w0(Xe,je,ma),15e3),Ye.ready=performance.now(),!Ze.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let M=document.querySelector("meta[name=rooms]")?.getAttribute("content");M&&!Ze.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:M,fetchPriority:"low"}))},4e3),co&&p&&import("./host-USDTMHKU.js").then(({createSeat:M})=>{ao=M({renderer:je,camera:Ke,scene:Xe,station:co,sea:_n,pano:ir.panoTex,onChange:S=>{us.setQuiet(S),S||(Ke.fov=gn.fov0,Ke.updateProjectionMatrix(),mn.releaseMovement(),mn.syncFromCamera())}}),ht&&(window.FISHSEAT=ao),ao&&Ze.get("fish")==="seat"&&ao.sit()}).catch(M=>console.warn("the fishing seat did not load",M)),co&&ht&&(window.STATION=co);let Q=(M,S)=>Math.round(Ye[S]-Ye[M]);console.info(`load: fetch ${Q("t0","fetched")} ms, parse ${Q("fetched","parsed")} ms, build ${Q("parsed","visited")} ms, finish ${Q("visited","ready")} ms (warm-up included)`),window.T_LOAD=Ye;let R=document.getElementById("loading");if(R.style.opacity=0,setTimeout(()=>R.remove(),700),no({type:"ready"}),n2.ready(),Zc.ready(),ht&&Ze.get("off")){let M=new Set(Ze.get("off").split(","));if(M.has("post")&&r2(!1),M.has("mirror")&&(dt.noMirror=!0),M.has("shadow")&&(je.shadowMap.enabled=!1),M.has("meadow"))for(let{mesh:S}of en)S.visible=!1;M.has("tree")&&Xe.traverse(S=>{S.isMesh&&S.geometry.attributes._tree_id&&(S.visible=!1)}),M.has("water")&&_n&&(_n.visible=!1),console.info("off: "+[...M].join(", "))}if(ds.loadAsync("./fish.glb?v="+fn).then(M=>{let S=null;M.scene.traverse(k=>{k.isMesh&&!S&&(S=k)}),S&&us.leap.setModel(S)}).catch(M=>console.warn("fish.glb did not load; no fish leaps",M)),g){for(let M of g)Wo.has(M.o)&&(M.corners=M.positions.slice());Ye.lightenPending=!0,up(g,{workerUrl:new URL("./simplify-worker.js?v="+zn,import.meta.url).href,ratio:.04,error:.4,fine:{errors:Ux,moving:Aa.filter(M=>M.customDepthMaterial?.customProgramCacheKey?.()==="wood-depth-v346"||M===Et.mesh||M===Et.pending)}}).then(M=>{Ye.mirrorFar=M;for(let S of g)S.o.userData.lod&&lf.add(S.o),S.corners&&(Wo.levelsOf(S.o,S.corners),S.corners=null);console.info("mirror levels (desktop): "+M.map(S=>`${S[0]} ${S[1]} -> ${S[2]}`).join("; ")+` in ${M[0]?M[0][3]:0} ms`)},M=>console.warn("mirror levels failed; the mirror keeps every triangle",M)).finally(()=>{Ye.lightenPending=!1})}let T=()=>{if(!ni)return;let M=Kl(Xe,3e3,k=>B(k)||ni.some(_=>_.o===k)).filter(k=>k.geometry.attributes.position.array),S=Et.mesh?.userData.lod?[Et.mesh]:[];dp([...ni,...Vl([...M,...S])],{workerUrl:new URL("./simplify-worker.js?v="+zn,import.meta.url).href,each:k=>{k.o.userData.lod.fine&&Xp.add(k.o),Wo.has(k.o)&&Wo.levelsOf(k.o,k.positions)}}).then(k=>{Ye.eyeLevels=k,console.info("eye levels (phone): "+k.map(_=>_.join(" ")).join("; ")+` in ${k.ms} ms`)},k=>console.warn("no eye levels; the near ones stay",k))};if(Tn?.length||T(),Tn&&Tn.length){Ye.lightenPending=!0;let M=(Et.mesh||Et.pending)&&(Et.mesh||Et.pending).geometry;fp(Tn,x,{workerUrl:new URL("./simplify-worker.js?v="+zn,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([M])}).then(S=>{Ye.lightened=S;for(let k of Tn)k.userData.lod&&(Qr.add(k),Wo.levelsOf(k));console.info("lightened (phone): "+S.map(k=>`${k[0]} ${k[1]} -> ${k[2]} near / ${k[3]} far tris`).join("; ")+` in ${S[0]?S[0][4]:0} ms`)},S=>{console.warn("lightening failed; the phone keeps every triangle",S),ka(Xe,new Set([(Et.mesh||Et.pending)&&(Et.mesh||Et.pending).geometry]))}).finally(()=>{Ye.lightenPending=!1,Ye.lighten=performance.now(),T()})}if(hn.readyAt||(hn.readyAt=performance.now()),qe){let M=new To,S=new nt,k=new Zt;Et.seen=()=>{let _=Et.mesh;return!_||_.castShadow||!_.visible?!!_&&_.castShadow:(_.geometry.boundingSphere||_.geometry.computeBoundingSphere(),k.copy(_.geometry.boundingSphere).applyMatrix4(_.matrixWorld),k.radius+=1,S.multiplyMatrices(Ke.projectionMatrix,Ke.matrixWorldInverse),M.setFromProjectionMatrix(S),M.intersectsSphere(k))}}Ze.get("tier")==="phone"&&pn.wholeLadder()})()},e=>{ki(tf),console.error("island_world.glb failed to parse",e),nr("The island could not load.")});var o2=!0,dn=vm({renderer:je,samples:ht&&+Ze.get("msaa")||(qe&&!mf?4:2),halfKuwahara:!1});_p=!0;TA(dn.target);ht&&(window.POST=dn);var n2=dm({renderer:je,scene:Xe,extraTextures:ma,build:zn,overlay:Ze.has("stats"),tier:()=>({memory:qe,touch:document.body.classList.contains("touch"),applied:hn.applied,ladderOn:hn.on}),load:()=>Ye,targets:()=>{let e=je.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...dn.targets()),_n){let n=_n.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return ri.light&&ri.light.shadow.map&&t.push({name:"shadow",w:ri.light.shadow.mapSize.x,h:ri.light.shadow.mapSize.y,bpp:8}),jc.cache&&t.push({name:"shadow cache",w:jc.cache.width,h:jc.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(Ro.on=!1);Up();function r2(e){o2=e}var{SUN:ri,placeSun:n5,setLiveLight:a2,updateShadowMapSize:r5,updateShadowUniforms:a5}=Pm({scene:Xe,oilSun:_t,plasterLive:Jt,visibleSunOn:pf,shadow:Lt,knobs:dt}),jc=Gm({renderer:je,light:ri.light,knobs:dt});ht&&(window.SHADOW_CACHE=jc);{let e=je.shadowMap,t=e.render,n=kt,o=new Le,s=n.uBranch.value.map(()=>new Le);e.render=function(...c){if(!(qe&&dt.shadowHold&&dt.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,c);let a=n.uFlutter.value,f=[wt.heave.value,wt.roll.value,wt.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((d,u)=>{s[u].copy(d),d.set(0,0)}),n.uFlutter.value=0,wt.heave.value=wt.roll.value=wt.pitch.value=0;try{return t.apply(this,c)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((d,u)=>d.copy(s[u])),n.uFlutter.value=a,[wt.heave.value,wt.roll.value,wt.pitch.value]=f}}}if(ht){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:j,MathUtils:Qt,camera:Ke,FLY:gn,setCamMode:Gp,restoreHero:xf,LOOKAT:vf,HOME_DROP:Fp,postMat:dn.material,Wind:ps,WIND:Ro,placeSun:n5,HORIZON:Nx,applyHorizon:Pp,COLLIDE:xo,groundY:lo,windowVariants:uc,TERRAIN_PROFILE:ha,setPainterly:r2,setLiveLight:a2,VISIBLE_SUN:e0,BUILD:zn})}var s5=document.getElementById("fps"),Xl=0,$l=performance.now(),ai=performance.now(),ls=0,Oc=0,fs=xa;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{ai=performance.now()},{passive:!0});var Bp=0,Zl=performance.now(),ef=new j;function s2(){if(!Ve.door||Ve.state==="ready"||Ve.pending||Ze.has("nohouse"))return;Ke.getWorldDirection(ef);let e=!1;for(let t of Ve.doors){let n=t.x-Ke.position.x,o=t.z-Ke.position.z,s=Math.hypot(n,o);s>30||Math.abs(Ke.position.y-t.y)>3||(Ve.state==="idle"&&s<20&&Ve.prefetch(),s<4.5&&n*ef.x+o*ef.z>.35*s&&(e=!0))}Ve.byDoor=e,e?Gr().show(Ve.state==="failed"?"try again":EA.in,()=>{gn.on||Gp("fly"),mn.releaseMovement(),Ve.pending=!0,Gr().show("0%",null),Ve.state==="failed"&&(Ve.state="idle"),Ve.load()}):Gr().hide()}var qc=LA(je.getContext()),Ip={position:new j,rotation:new $t,projection:new nt,w:0,h:0,remember(){this.position.copy(Ke.position),this.rotation.copy(Ke.quaternion),this.projection.copy(Ke.projectionMatrix),this.w=je.domElement.width,this.h=je.domElement.height},unchanged(){return this.w===je.domElement.width&&this.h===je.domElement.height&&this.position.distanceToSquared(Ke.position)<1e-8&&1-Math.abs(this.rotation.dot(Ke.quaternion))<1e-10&&this.projection.equals(Ke.projectionMatrix)}};je.setAnimationLoop(e=>{if(!Ye.ready)return;let t=qc.ready(),n=performance.now(),o=Ve.pending&&Ve.state==="loading";if(o&&(Gr().show(Math.min(99,Math.round(100*Ve.progress))+"%",null),(!t||!pn.resizePending)&&Ip.unchanged()&&(qc.slow||Ve.view?.covered(Ke)))){Oc=ls=0,Zl=n;return}mn.active()&&(ai=n);let s=!(ao&&ao.busy)&&n-ai>(fs?2e4:2e3),c=dt.dragFps!==!1&&n-ai<400,f=s&&window.HOUSE_WALK?.cat?.inAction()?fs?1e3/30:1e3/60:fs?1e3/20:1e3/30,d=o?1e3/12:s?f:fs&&!c?1e3/30:0;if(ht&&(window.__rest={idle:s,minInterval:d,sinceInput:Math.round(n-ai),touch:fs}),e>0||(e=n),d||(ls=0),d){if(e<ls-4)return;ls=e-ls>d?e+d:ls+d}let u=performance.now(),A=Oc?e-Oc:u-Zl;Oc=e;let i=A/1e3,l=Math.min(i,s?1/15:1/30),m=Math.min(i,.1);hn.on&&hn.readyAt&&u-hn.readyAt>3e3&&!s&&!o&&pn.tierStep(A,u,fs?40:20),hn.readyAt&&n2.frame(A),Zl=u,Ro.on&&(Bp+=l,ps.step(l),un.step(l),kt.step(l),Et.step(l)),Ro.t.value=Bp,ir.update(m),us.update(m),Jc.update(m),t&&i2(),ao&&ao.busy?ao.tick(m):(gn.on?Op(m):qp(m),s2(),va.tick(m)),wf.update(Ke.position,u/1e3),u-$l>=500&&(s5.textContent=`${Math.round(Xl*1e3/(u-$l))} fps \xB7 wind ${ps.U.toFixed(1)} m/s`,Xl=0,$l=u),!gn.on&&!(ao&&ao.busy)&&(gf.update(),Wp(null)),ao&&ao.near(Ke.position),t&&(Xl++,Sf(e),Ve.state==="loading"||Ve.state==="idle"&&Ve.byDoor?(Ip.remember(),qc.submitted()):qc.clear())});var Vc=!0,Cp=-1,Sp=0,df=0;function i2(){pn.resizeForFrame()&&(Ke.aspect=innerWidth/innerHeight,gn.fov0=Np(Ke.aspect),ao?.busy||(Ke.fov=gn.fov0),Pp())}function Sf(e=performance.now()){pn.resizePending&&i2(),window.HOUSE_WALK?.cat?.advance(e),ms&&dt.treePrune!==ms.mode&&ms.apply(dt.treePrune),df++;let t=.5*je.domElement.height*Math.abs(Ke.projectionMatrix.elements[5]),n=ln.update(Math.hypot(Ke.position.x-kt.cx,Ke.position.z-kt.cz),t);if(ln.main(),qe){Kc.update(Ke);let f=Qr.update(Ke),d=performance.now();(dt.shadowHold&&dt.shadowEveryFrame!==!0?f||Math.abs(n-Cp)>.05||d-Sp>4e3:dt.shadowEveryFrame!==!1||(df&1)===1)&&(Vc=!0,Cp=n,Sp=d),je.shadowMap.autoUpdate=!1,je.shadowMap.needsUpdate=Vc,Vc=!1}As.update(Ke)&&(Vc=!0),dt.eyeLevel!==!1&&(lf||Xp)?.eye(Ke,t,dt.eyePx),Kp.update(Ke),cf.update(Ke);for(let f of si)f.update(Ke);ii&&ii.updateCamera(Ke,Rr.level,ao?.busy,ao&&co.SEAT),r5(),a5(),Gd(Ro.t.value),$c.value=dt.lodOff?0:1,dt.mirrorKeep!==void 0&&(If.value=dt.mirrorKeep),v0(Ke,1,$c.value>=.5,dt.lodRangeOff),Cf.update(Ke);let o=window.HOUSE_WALK,s=(o?o.byClosedWall:Ve.byDoor)&&dt.doorView!==!1&&Ve.view,c=dt.roomView!==!1&&o?.windows,a=ao?.seated&&!qe&&je.shadowMap.autoUpdate&&dt.bankShadows!==!1&&Um(Ke,_t.value,kt);try{if(a)for(let d of uf)d.castShadow&&(Jl.push(d),d.castShadow=!1);let f=dt.sightLines===!1?null:af;s&&s.begin(Ke,_n,en,si,f),c&&c.begin(Ke,o.doors,je.shadowMap,rf,_n,en,si,dt.roomInMirror?null:Dn,dt.roomRanges!==!1,f,Ve.view),o2?dn.render(Xe,Ke,dt):je.render(Xe,Ke)}finally{for(;Jl.length;)Jl.pop().castShadow=!0;Fx(),c&&c.end(),s&&s.end()}}window.RENDER_ONCE=Sf;ht&&(window.BODIES=Wo);window.STEP=e=>{gn.on?Op(e):qp(e),s2()};window.HOUSE=Ve;Mp();
